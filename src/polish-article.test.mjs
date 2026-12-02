import assert from "node:assert/strict";
import { existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import {
  numberDrift,
  parseNodeReply,
  protectAnchors,
  protectArticle,
  runPolish,
  runPolishDraft,
  runPolishNode,
  sha256,
  splitNodeBatches,
  validatePolishedArticle,
} from "./polish-article.mjs";

process.env.TEXT_API_KEY = "test-key-0123456789abcdef";
process.env.TEXT_MODEL = "test-model";

function write(root, relative, content) {
  const file = join(root, relative);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

const ARTICLE = `# First step

這是一段奇怪的文字。

<!--image:1-->

<!-- source: sources/demo/a.txt#L1-L2 -->

\`\`\`ts
const a = 1;
\`\`\`

請參考 [文件](https://example.com)。
`;

function articlePath(root, step = "one") {
  return join(root, "learn/demo/nodes/alpha", `${step}.md`);
}

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "polish-article-"));
  write(
    root,
    "learn/demo/nodes/alpha.md",
    `---
id: alpha
title: "Alpha"
subject: demo
tier: 1
order: 1
status: written
goal: "Test node."
prerequisites: []
steps:
  - id: one
    title: "First step"
    purpose: "Explain the first thing."
    sources:
      - "[[sources/demo/a.txt#L1-L2]]"
created: 2026-10-22
updated: 2026-10-22
---

# Alpha
`,
  );
  write(root, "learn/demo/nodes/alpha/one.md", ARTICLE);
  write(root, "learn/demo/nodes/alpha/one.plan.json", "[]\n");
  write(root, "learn/demo/nodes/alpha/one.quiz.json", '{"quiz-generated":true,"questions":[]}\n');
  return root;
}

function fetchEcho(transform = (text) => text) {
  const calls = [];
  const fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    const user = body.messages.find((message) => message.role === "user").content;
    calls.push(user);
    return {
      ok: true,
      status: 200,
      json: async () => ({
        id: "resp_1",
        choices: [{ message: { role: "assistant", content: transform(user) }, finish_reason: "stop" }],
      }),
    };
  };
  return { fetch, calls };
}

test("protectArticle masks structure and restores it unchanged", () => {
  const { text, restore } = protectArticle(ARTICLE);
  assert.ok(text.includes("{{POLISH_KEEP_0}}"));
  assert.ok(!text.includes("<!--image:1-->"));
  assert.ok(!text.includes("const a = 1;"));
  assert.ok(!text.includes("[文件](https://example.com)"));
  assert.equal(restore(text), ARTICLE);
  assert.doesNotThrow(() => validatePolishedArticle({ original: ARTICLE, next: restore(text) }));
});

test("protectArticle keeps display math out of the polish prompt", () => {
  const article = `# Step

前言。

$$
P(A \\mid B) = \\frac{P(B \\mid A)P(A)}{P(B)}
$$

結論。
`;
  const { text, restore } = protectArticle(article);

  assert.ok(!text.includes("\\frac"));
  assert.equal(restore(text), article);
  assert.doesNotThrow(() => validatePolishedArticle({ original: article, next: restore(text) }));

  const changed = restore(text).replace("P(A", "P(B");
  assert.throws(
    () => validatePolishedArticle({ original: article, next: changed }),
    /formula block/,
  );
});

test("a provenance comment whose path contains a space is still protected", () => {
  const article = `# Step

前言。

<!-- source: sources/demo/The Agentic Handbook.2.part.txt#L1-L3 -->

\`\`\`ts
const a = 1;
\`\`\`
`;
  const { text, restore } = protectArticle(article);

  assert.ok(!text.includes("<!-- source:"), "a source comment with a space in its path must be masked");
  assert.equal(restore(text), article);

  const dropped = restore(text).replace(/^<!-- source:.*-->\n\n/m, "");
  assert.throws(
    () => validatePolishedArticle({ original: article, next: dropped }),
    /provenance/,
  );
});

test("changes the prose, keeps the structure, and records the hash", async () => {
  const root = fixture();
  const { fetch } = fetchEcho((text) => text.replace("奇怪的", "不順的"));
  const report = await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: fetch });

  assert.equal(report.steps.length, 1);
  assert.equal(report.steps[0].status, "polished");
  assert.equal(report.steps[0].changed, true);
  const article = readFileSync(articlePath(root), "utf8");
  assert.match(article, /不順的文字/);
  assert.match(article, /<!--image:1-->/);
  assert.match(article, /const a = 1;/);
  assert.match(article, /^# First step$/m);
  assert.equal(existsSync(join(root, "learn/demo/nodes/alpha/one.quiz.json")), false);

  const record = JSON.parse(readFileSync(join(root, "learn/demo/output/polished/alpha/one.json"), "utf8"));
  assert.equal(record.article_sha256, sha256(article));
  assert.equal(record.changed, true);
  assert.equal(record.model, "test-model");
});

test("a second run skips a step whose record still matches", async () => {
  const root = fixture();
  const first = fetchEcho((text) => text.replace("奇怪的", "不順的"));
  await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: first.fetch });

  const second = fetchEcho(() => {
    throw new Error("model should not be called");
  });
  const report = await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: second.fetch });
  assert.equal(report.skipped.length, 1);
  assert.equal(report.skipped[0].status, "skipped-record");
  assert.equal(second.calls.length, 0);
});

test("a broken result retries once, then fails without touching the article", async () => {
  const root = fixture();
  const before = readFileSync(articlePath(root), "utf8");
  const { fetch, calls } = fetchEcho((text) => text.replace(/\{\{POLISH_KEEP_\d+\}\}/g, ""));
  const report = await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: fetch });

  assert.equal(calls.length, 2);
  assert.equal(report.failed.length, 1);
  assert.equal(report.failed[0].status, "failed");
  assert.match(report.failed[0].error, /H1|marker|code/i);
  assert.equal(readFileSync(articlePath(root), "utf8"), before);
  assert.equal(existsSync(join(root, "learn/demo/output/polished/alpha/one.json")), false);
});

test("an API failure records the step as failed instead of throwing", async () => {
  const root = fixture();
  const before = readFileSync(articlePath(root), "utf8");
  const fetch = async () => ({
    ok: false,
    status: 401,
    json: async () => ({ error: { message: "invalid api key" } }),
  });
  const report = await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: fetch });
  assert.equal(report.failed.length, 1);
  assert.match(report.failed[0].error, /401/);
  assert.equal(readFileSync(articlePath(root), "utf8"), before);
});

test("steps without a plan or without markers are skipped", async () => {
  const root = fixture();
  rmSync(join(root, "learn/demo/nodes/alpha/one.plan.json"));
  const { fetch, calls } = fetchEcho();
  const report = await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: fetch });
  assert.equal(report.skipped[0].status, "skipped-no-plan");
  assert.equal(calls.length, 0);

  write(root, "learn/demo/nodes/alpha/one.plan.json", "[]\n");
  write(root, "learn/demo/nodes/alpha/one.md", "# First step\n\n沒有圖片標記的段落。\n");
  const second = await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: fetch });
  assert.equal(second.skipped[0].status, "skipped-not-published");
});

function draftFixture() {
  const root = mkdtempSync(join(tmpdir(), "polish-draft-"));
  write(
    root,
    "learn/demo/nodes/beta.md",
    `---
id: beta
title: "Beta"
subject: demo
tier: 1
order: 2
status: confirmed
goal: "Test draft polish."
prerequisites: []
steps:
  - id: two
    purpose: "Explain the second thing."
    sources:
      - "[[sources/demo/a.txt#L1-L2]]"
created: 2026-10-22
updated: 2026-10-22
---

# Beta
`,
  );
  write(
    root,
    "learn/demo/output/beta/two/original.md",
    `# Draft title

這是一段奇怪的文字。

<!--image:1-->

<!-- source: sources/demo/a.txt#L1-L2 -->

\`\`\`ts
const b = 2;
\`\`\`
`,
  );
  write(
    root,
    "learn/demo/nodes/beta/two.plan.json",
    JSON.stringify(
      [
        {
          heading: "第一節",
          prompt: "說明第二個概念",
        },
      ],
      null,
      2,
    ) + "\n",
  );
  return root;
}

function fetchRoute({ article, plan }) {
  const calls = [];
  const fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    const system = body.messages.find((message) => message.role === "system").content;
    const user = body.messages.find((message) => message.role === "user").content;
    calls.push({ system, user });
    const content = system.includes("配圖清單") ? plan(user) : article(user);
    return {
      ok: true,
      status: 200,
      json: async () => ({
        id: "resp_draft",
        choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }],
      }),
    };
  };
  return { fetch, calls };
}

test("protectAnchors masks each anchor and restores it verbatim", () => {
  const plan = [{ anchor: "這是一段需要保留的句子。" }];
  const { text, restore } = protectAnchors(ARTICLE.replace("奇怪的文字。", "奇怪的文字。這是一段需要保留的句子。"), plan);
  assert.ok(text.includes("{{POLISH_ANCHOR_0}}"));
  assert.ok(!text.includes("這是一段需要保留的句子。"));
  assert.match(restore(text), /這是一段需要保留的句子。/);
});

test("draft mode writes polish.md and leaves the original untouched", async () => {
  const root = draftFixture();
  const originalPath = join(root, "learn/demo/output/beta/two/original.md");
  const beforeOriginal = readFileSync(originalPath, "utf8");
  const { fetch, calls } = fetchRoute({
    article: (text) => text.replace("奇怪的", "不順的"),
    plan: (text) => {
      const items = JSON.parse(text);
      return JSON.stringify(
        items.map((item) => ({
          heading: `${item.heading}（潤飾）`,
          prompt: `${item.prompt}（潤飾）`,
        })),
      );
    },
  });

  const report = await runPolishDraft({ root, subject: "demo", node: "beta", step: "two", fetchImpl: fetch });

  assert.equal(report.status, "polished");
  assert.equal(report.changed, true);
  assert.match(report.article, /polish\.md$/);
  assert.equal(calls.length, 2);
  assert.equal(readFileSync(originalPath, "utf8"), beforeOriginal);

  const article = readFileSync(
    join(root, "learn/demo/output/beta/two/polish.md"),
    "utf8",
  );
  assert.match(article, /不順的文字/);
  assert.match(article, /<!--image:1-->/);
  assert.match(article, /const b = 2;/);

  const plan = JSON.parse(
    readFileSync(join(root, "learn/demo/nodes/beta/two.plan.json"), "utf8"),
  );
  assert.equal(plan.length, 1);
  assert.equal(plan[0].anchor, undefined);
  assert.equal(plan[0].heading, "第一節（潤飾）");
  assert.equal(plan[0].prompt, "說明第二個概念（潤飾）");
});

test("draft --copy writes polish.md as an exact copy and calls no model", async () => {
  const root = draftFixture();
  const originalPath = join(root, "learn/demo/output/beta/two/original.md");
  const planPath = join(root, "learn/demo/nodes/beta/two.plan.json");
  const beforeArticle = readFileSync(originalPath, "utf8");
  const beforePlan = readFileSync(planPath, "utf8");
  const { fetch, calls } = fetchRoute({
    article: () => {
      throw new Error("copy mode must not call the text model");
    },
    plan: () => {
      throw new Error("copy mode must not call the text model");
    },
  });

  const report = await runPolishDraft({
    root,
    subject: "demo",
    node: "beta",
    step: "two",
    copy: true,
    fetchImpl: fetch,
  });

  assert.equal(report.status, "copied");
  assert.equal(report.changed, false);
  assert.equal(calls.length, 0);
  assert.equal(readFileSync(originalPath, "utf8"), beforeArticle);
  assert.equal(readFileSync(join(root, "learn/demo/output/beta/two/polish.md"), "utf8"), beforeArticle);
  assert.equal(readFileSync(planPath, "utf8"), beforePlan);
});

test("draft --copy still rejects an invalid plan", async () => {
  const root = draftFixture();
  write(root, "learn/demo/nodes/beta/two.plan.json", "[]\n");
  const { fetch, calls } = fetchRoute({ article: () => "", plan: () => "" });

  const report = await runPolishDraft({
    root,
    subject: "demo",
    node: "beta",
    step: "two",
    copy: true,
    fetchImpl: fetch,
  });

  assert.equal(report.status, "failed");
  assert.match(report.error, /1-5 items/);
  assert.equal(calls.length, 0);
  assert.equal(existsSync(join(root, "learn/demo/output/beta/two/polish.md")), false);
});

test("draft mode falls back to a copy when the plan rewrite is invalid", async () => {
  const root = draftFixture();
  const articlePath = join(root, "learn/demo/output/beta/two/original.md");
  const planPath = join(root, "learn/demo/nodes/beta/two.plan.json");
  const beforeArticle = readFileSync(articlePath, "utf8");
  const beforePlan = readFileSync(planPath, "utf8");
  const { fetch } = fetchRoute({
    article: (text) => text.replace("奇怪的", "不順的"),
    plan: () => "not json",
  });

  const report = await runPolishDraft({ root, subject: "demo", node: "beta", step: "two", fetchImpl: fetch });

  assert.equal(report.status, "copied");
  assert.equal(report.fallback, true);
  assert.match(report.error, /JSON/i);
  assert.equal(readFileSync(articlePath, "utf8"), beforeArticle);
  assert.equal(readFileSync(join(root, "learn/demo/output/beta/two/polish.md"), "utf8"), beforeArticle);
  assert.equal(readFileSync(planPath, "utf8"), beforePlan);
});

test("draft mode falls back to a copy when the article polish request fails", async () => {
  const root = draftFixture();
  const articlePath = join(root, "learn/demo/output/beta/two/original.md");
  const beforeArticle = readFileSync(articlePath, "utf8");
  const { fetch } = fetchRoute({
    article: () => {
      throw new Error("model unavailable");
    },
    plan: () => "",
  });

  const report = await runPolishDraft({ root, subject: "demo", node: "beta", step: "two", fetchImpl: fetch });

  assert.equal(report.status, "copied");
  assert.equal(report.fallback, true);
  assert.match(report.error, /model unavailable/);
  assert.equal(readFileSync(join(root, "learn/demo/output/beta/two/polish.md"), "utf8"), beforeArticle);
});

test("published polish rewrites a valid plan's heading and prompt", async () => {
  const root = fixture();
  write(
    root,
    "learn/demo/nodes/alpha/one.plan.json",
    JSON.stringify(
      [
        {
          heading: "原本的標題",
          anchor: "這是一段奇怪的文字。",
          prompt: "說明原本的概念",
        },
      ],
      null,
      2,
    ) + "\n",
  );
  const { fetch, calls } = fetchRoute({
    article: (text) => text.replace("奇怪的", "不順的"),
    plan: (text) => {
      const items = JSON.parse(text);
      return JSON.stringify(
        items.map((item) => ({
          heading: `${item.heading}（潤飾）`,
          prompt: `${item.prompt}（潤飾）`,
        })),
      );
    },
  });

  const report = await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: fetch });

  assert.equal(report.steps.length, 1);
  assert.equal(report.steps[0].planChanged, true);
  assert.equal(calls.length, 2);
  const plan = JSON.parse(
    readFileSync(join(root, "learn/demo/nodes/alpha/one.plan.json"), "utf8"),
  );
  assert.equal(plan[0].anchor, "這是一段奇怪的文字。");
  assert.equal(plan[0].heading, "原本的標題（潤飾）");
  assert.equal(plan[0].prompt, "說明原本的概念（潤飾）");
});

const NODE_ARTICLE = `# 第一篇

這是一段奇怪的文字。

<!--image:1-->

<!-- source: sources/demo/a.txt#L1-L2 -->

\`\`\`ts
const a = 1;
\`\`\`

請參考 [文件](https://example.com)。
`;

function toneSections() {
  return [
    "人稱與距離",
    "句子節奏",
    "轉場與段落開頭",
    "用詞與簽名詞",
    "比喻與具體化",
    "幽默與語氣",
    "禁止模仿",
  ]
    .map((name) => `## ${name}\n\n規則。\n`)
    .join("\n");
}

function nodeFixture({ publishedPolish = false, tone = null, humanize = null } = {}) {
  const root = mkdtempSync(join(tmpdir(), "polish-node-"));
  if (tone) {
    write(
      root,
      `prompts/tones/${tone}.md`,
      `---
author: Test
slug: ${tone}
aliases:
  - Test Alias
source: test
updated: 2026-11-30
---

${toneSections()}`,
    );
  }
  write(
    root,
    "learn/demo/nodes/gamma.md",
    `---
id: gamma
title: "Gamma"
subject: demo
tier: 1
order: 3
status: confirmed
${tone ? `tone: ${tone}\n` : ""}${humanize === false ? "humanize: false\n" : ""}goal: "用一個 node 測試整包潤飾。"
prerequisites: []
steps:
  - id: a
    purpose: "Explain the first thing."
    sources:
      - "[[sources/demo/a.txt#L1-L2]]"
  - id: b
    purpose: "Explain the second thing."
    sources:
      - "[[sources/demo/a.txt#L1-L2]]"
  - id: c
    purpose: "Explain the third thing."
    sources:
      - "[[sources/demo/a.txt#L1-L2]]"
created: 2026-10-22
updated: 2026-10-22
---

# Gamma

## Lesson

A short lesson.

## Steps

1. [a](gamma/a.md)
2. [b](gamma/b.md)
3. [c](gamma/c.md)
`,
  );
  const plan = JSON.stringify([{ heading: "第一節", prompt: "說明第一個概念" }], null, 2) + "\n";
  for (const step of ["a", "b"]) {
    write(root, `learn/demo/output/gamma/${step}/original.md`, NODE_ARTICLE);
    write(root, `learn/demo/nodes/gamma/${step}.plan.json`, plan);
  }
  write(root, "learn/demo/nodes/gamma/c.md", "# 第三篇\n\n已發布的鄰居文章。\n");
  if (publishedPolish) write(root, "learn/demo/output/gamma/a/polish.md", "already polished\n");
  write(root, "learn/demo/nodes/gamma/a.quiz.json", '{"quiz-generated":true,"questions":[]}\n');
  return root;
}

function polishPath(root, step) {
  return join(root, "learn/demo/output/gamma", step, "polish.md");
}

function nodeFetch({ transformArticle = (text) => text, transformPlan = (items) => items, drop = [] } = {}) {
  const calls = [];
  const fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    const system = body.messages.find((message) => message.role === "system").content;
    const user = body.messages.find((message) => message.role === "user").content;
    calls.push({ system, user });
    const out = [];
    const planRe = /<<<PLAN: (.+?)>>>\s*\n([\s\S]*?)\n\s*<<<END-PLAN>>>/g;
    let match;
    while ((match = planRe.exec(user))) {
      const items = JSON.parse(match[2]);
      out.push(`<<<PLAN: ${match[1]}>>>\n${JSON.stringify(transformPlan(items, match[1]))}\n<<<END-PLAN>>>`);
    }
    const stepRe = /<<<STEP: (.+?)>>>\s*\n([\s\S]*?)\n\s*<<<END-STEP>>>/g;
    while ((match = stepRe.exec(user))) {
      if (drop.includes(match[1]) && calls.length === 1) continue;
      out.push(`<<<STEP: ${match[1]}>>>\n${transformArticle(match[2], match[1])}\n<<<END-STEP>>>`);
    }
    const content = out.length > 0 ? out.join("\n\n") : transformArticle(user);
    return {
      ok: true,
      status: 200,
      json: async () => ({
        id: "resp_node",
        choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }],
      }),
    };
  };
  return { fetch, calls };
}

function manifestOf(user) {
  return JSON.parse(user.split("<<<NODE>>>")[1].split("<<<END-NODE>>>")[0]);
}

test("splitNodeBatches halves an oversized node at step boundaries", () => {
  const items = [
    { id: "a", chars: 100 },
    { id: "b", chars: 100 },
    { id: "c", chars: 100 },
    { id: "d", chars: 100 },
  ];
  const batches = splitNodeBatches(items, 250);
  assert.deepEqual(batches.map((batch) => batch.map((item) => item.id)), [["a", "b"], ["c", "d"]]);
  assert.equal(splitNodeBatches(items, 1000).length, 1);
  assert.deepEqual(splitNodeBatches([{ id: "a", chars: 900 }], 100).map((b) => b.length), [1]);
  const three = splitNodeBatches(
    [{ id: "a", chars: 100 }, { id: "b", chars: 100 }, { id: "c", chars: 100 }],
    250,
  );
  assert.deepEqual(three.map((batch) => batch.map((item) => item.id)), [["a", "b"], ["c"]]);
});

test("parseNodeReply reads plan and step blocks and reports duplicates", () => {
  const reply = `<<<PLAN: a>>>
[{"heading":"h","prompt":"p"}]
<<<END-PLAN>>>

<<<STEP: a>>>
# A

body
<<<END-STEP>>>

<<<STEP: a>>>
# A

dup
<<<END-STEP>>>

<<<STEP: b>>>
unterminated
`;
  const parsed = parseNodeReply(reply);
  assert.deepEqual([...parsed.plans.keys()], ["a"]);
  assert.deepEqual([...parsed.steps.keys()], ["a"]);
  assert.deepEqual(parsed.duplicates, ["a"]);
  assert.deepEqual(parsed.unterminated, ["b"]);
  assert.match(parsed.steps.get("a"), /^# A/);
});

test("the response example in the node polish prompt parses as a plan and an article", () => {
  const prompt = readFileSync(new URL("../prompts/polish-node.txt", import.meta.url), "utf8");
  const example = prompt.match(/^```text\r?\n([\s\S]+?)\r?\n```$/m)?.[1];
  assert.ok(example);

  const parsed = parseNodeReply(example);
  assert.deepEqual([...parsed.plans.keys()], ["deploy-locally"]);
  assert.deepEqual([...parsed.steps.keys()], ["deploy-locally"]);
  assert.deepEqual(JSON.parse(parsed.plans.get("deploy-locally")), [{ heading: "...", prompt: "..." }]);
  assert.match(parsed.steps.get("deploy-locally"), /^# 部署到本機\n/);
  assert.deepEqual(parsed.duplicates, []);
  assert.deepEqual(parsed.unterminated, []);
});

test("node polish rewrites every prepared step and writes titles back", async () => {
  const root = nodeFixture();
  const { fetch, calls } = nodeFetch({
    transformArticle: (text) => text.replace("奇怪的", "不順的"),
    transformPlan: (items) => items.map((item) => ({ ...item, heading: `${item.heading}（潤飾）` })),
  });

  const report = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });

  assert.equal(calls.length, 1);
  assert.equal(report.batches, 1);
  assert.equal(report.steps.length, 2);
  assert.ok(report.steps.every((step) => step.status === "polished"));
  assert.equal(readFileSync(polishPath(root, "a"), "utf8").includes("不順的文字"), true);
  assert.equal(readFileSync(polishPath(root, "b"), "utf8").includes("不順的文字"), true);
  assert.equal(readFileSync(polishPath(root, "a"), "utf8").includes("const a = 1;"), true);

  const plan = JSON.parse(readFileSync(join(root, "learn/demo/nodes/gamma/a.plan.json"), "utf8"));
  assert.equal(plan[0].heading, "第一節（潤飾）");

  assert.equal(existsSync(join(root, "learn/demo/nodes/gamma/a.quiz.json")), false);
  const nodeText = readFileSync(join(root, "learn/demo/nodes/gamma.md"), "utf8");
  assert.match(nodeText, /title: "第一篇"/);
  assert.match(nodeText, /1\. \[第一篇\]\(gamma\/a\.md\)/);

  const manifest = manifestOf(calls[0].user);
  assert.equal(manifest.steps.find((step) => step.id === "a").editable, true);
  assert.equal(manifest.steps.find((step) => step.id === "c").editable, false);
  assert.match(manifest.steps.find((step) => step.id === "c").context.head, /已發布的鄰居文章/);
  assert.equal(readFileSync(join(root, "learn/demo/nodes/gamma/c.md"), "utf8"), "# 第三篇\n\n已發布的鄰居文章。\n");
});

test("node polish rescues a single step when the batch reply drops it", async () => {
  const root = nodeFixture();
  const { fetch, calls } = nodeFetch({
    drop: ["b"],
    transformArticle: (text) => text.replace("奇怪的", "不順的"),
  });

  const report = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });

  assert.equal(calls.length, 2);
  assert.equal(report.steps.length, 2);
  const rescued = report.steps.find((step) => step.id === "b");
  assert.equal(rescued.status, "polished");
  assert.equal(rescued.rescued, true);
  assert.equal(readFileSync(polishPath(root, "b"), "utf8").includes("不順的文字"), true);
});

test("number drift is reported as a warning and does not trigger a repair", async () => {
  const root = nodeFixture();
  const { fetch, calls } = nodeFetch({
    transformArticle: (text) => `${text.replace("奇怪的", "不順的")}\n\n多花 45 分鐘。`,
  });

  const report = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });

  assert.equal(calls.length, 1);
  assert.equal(report.status, "completed");
  const row = report.steps.find((step) => step.id === "a");
  assert.equal(row.status, "polished");
  assert.deepEqual(row.numberWarnings, { missing: [], added: ["45"] });
});

test("node polish blocks the whole node if structural rescue fails", async () => {
  const root = nodeFixture();
  const { fetch } = nodeFetch({ drop: ["b"], transformArticle: (text, id) => {
    if (id === "b") throw new Error("model unavailable");
    return text;
  } });
  const report = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
  assert.equal(report.status, "failed");
  assert.equal(report.failed[0].id, "b");
  assert.equal(existsSync(polishPath(root, "a")), false);
  assert.equal(existsSync(polishPath(root, "b")), false);
  assert.equal(JSON.parse(readFileSync(join(root, "learn/demo/output/gamma/polish-state.json"))).status, "failed");
});

test("node polish --copy writes polish.md unchanged and calls no model", async () => {
  const root = nodeFixture();
  const { fetch, calls } = nodeFetch({
    transformArticle: () => {
      throw new Error("copy mode must not call the text model");
    },
  });

  const report = await runPolishNode({ root, subject: "demo", node: "gamma", copy: true, fetchImpl: fetch });

  assert.equal(calls.length, 0);
  assert.equal(report.steps.length, 2);
  assert.ok(report.steps.every((step) => step.status === "copied"));
  for (const step of ["a", "b"]) {
    assert.equal(
      readFileSync(polishPath(root, step), "utf8"),
      readFileSync(join(root, `learn/demo/output/gamma/${step}/original.md`), "utf8"),
    );
  }
});

test("node polish skips an existing polish.md unless --force is given", async () => {
  const root = nodeFixture({ publishedPolish: true });
  const { fetch, calls } = nodeFetch({ transformArticle: (text) => text.replace("奇怪的", "不順的") });

  const first = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
  assert.deepEqual(first.skipped.filter((step) => step.status === "skipped-existing").map((s) => s.id), ["a"]);
  assert.equal(readFileSync(polishPath(root, "a"), "utf8"), "already polished\n");

  const second = await runPolishNode({ root, subject: "demo", node: "gamma", force: true, fetchImpl: fetch });
  assert.equal(second.steps.length, 2);
  assert.equal(calls.length, 2);
  assert.match(readFileSync(polishPath(root, "a"), "utf8"), /不順的文字/);
});

test("node polish with --step only edits the listed step", async () => {
  const root = nodeFixture();
  const { fetch, calls } = nodeFetch({ transformArticle: (text) => text.replace("奇怪的", "不順的") });

  const report = await runPolishNode({
    root,
    subject: "demo",
    node: "gamma",
    steps: ["b"],
    fetchImpl: fetch,
  });

  assert.equal(report.steps.length, 1);
  assert.equal(report.steps[0].id, "b");
  assert.equal(existsSync(polishPath(root, "a")), false);
  const manifest = manifestOf(calls[0].user);
  assert.deepEqual(manifest.steps.map((step) => step.editable), [false, true, false]);
});

test("node polish leaves a step without an original in skipped", async () => {
  const root = nodeFixture();
  const { fetch } = nodeFetch();
  const report = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
  assert.deepEqual(
    report.skipped.filter((step) => step.status === "skipped-no-original").map((s) => s.id),
    ["c"],
  );
});

test("node polish injects the node's tone rule into pass 1", async () => {
  const root = nodeFixture({ tone: "gary-chen" });
  const { fetch, calls } = nodeFetch({ transformArticle: (text) => text.replace("奇怪的", "不順的") });

  const report = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });

  assert.equal(report.tone, "gary-chen");
  assert.match(calls[0].user, /<<<TONE>>>[\s\S]*<<<END-TONE>>>/);
  assert.match(calls[0].user, /人稱與距離/);
  assert.ok(report.steps.every((step) => step.status === "polished"));
});

test("node polish leaves out the tone block for a node without a tone", async () => {
  const root = nodeFixture();
  const { fetch, calls } = nodeFetch({ transformArticle: (text) => text.replace("奇怪的", "不順的") });

  await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });

  assert.doesNotMatch(calls[0].user, /<<<TONE>>>/);
});

test("node polish --copy on a toned node warns that the tone is not applied", async () => {
  const root = nodeFixture({ tone: "gary-chen" });
  const { fetch, calls } = nodeFetch({
    transformArticle: () => {
      throw new Error("copy mode must not call the text model");
    },
  });

  const report = await runPolishNode({ root, subject: "demo", node: "gamma", copy: true, fetchImpl: fetch });

  assert.equal(calls.length, 0);
  assert.match(report.warning, /tone.*NOT applied/i);
  assert.ok(report.steps.every((step) => step.status === "copied" && step.toneSkipped === true));
});

test("run polish warns on a toned node and still completes", async () => {
  const root = mkdtempSync(join(tmpdir(), "polish-run-tone-"));
  write(
    root,
    "learn/demo/nodes/delta.md",
    `---
id: delta
title: "Delta"
subject: demo
tier: 1
order: 1
status: written
tone: gary-chen
goal: "Test."
prerequisites: []
steps:
  - id: one
    title: "First step"
    purpose: "Explain."
    sources:
      - "[[sources/demo/a.txt#L1-L2]]"
created: 2026-10-22
updated: 2026-10-22
---

# Delta
`,
  );
  write(root, "learn/demo/nodes/delta/one.md", ARTICLE);
  write(root, "learn/demo/nodes/delta/one.plan.json", "[]\n");
  const { fetch } = fetchEcho((text) => text);
  const report = await runPolish({ root, subject: "demo", node: "delta", maxParallel: 1, fetchImpl: fetch });
  assert.match(report.warn, /neutral polish|drops the author's voice/);
  assert.equal(report.steps.length, 1);
});

test("run polish stays quiet on a node without a tone", async () => {
  const root = fixture();
  const { fetch } = fetchEcho((text) => text);
  const report = await runPolish({ root, subject: "demo", node: "alpha", fetchImpl: fetch });
  assert.equal(report.warn, null);
});

function humanizerGuideStub(root) {
  write(root, ".opencode/skills/zh-tw-humanizer/SKILL.md", "# stub humanizer guide\n案件力度：輕。\n");
}

function twoPassFetch({ pass1 = (text) => text, pass2 = (text) => text, pass2Drop = [] } = {}) {
  const calls = [];
  const fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    const system = body.messages.find((message) => message.role === "system").content;
    const user = body.messages.find((message) => message.role === "user").content;
    const isPass2 = !user.includes("<<<PLAN:");
    calls.push({ pass: isPass2 ? 2 : 1, system, user });
    const out = [];
    if (!isPass2) {
      const planRe = /<<<PLAN: (.+?)>>>\s*\n([\s\S]*?)\n\s*<<<END-PLAN>>>/g;
      let match;
      while ((match = planRe.exec(user))) {
        out.push(`<<<PLAN: ${match[1]}>>>\n${match[2]}\n<<<END-PLAN>>>`);
      }
    }
    const stepRe = /<<<STEP: (.+?)>>>\s*\n([\s\S]*?)\n\s*<<<END-STEP>>>/g;
    let match;
    while ((match = stepRe.exec(user))) {
      if (isPass2 && pass2Drop.includes(match[1])) continue;
      const transform = isPass2 ? pass2 : pass1;
      out.push(`<<<STEP: ${match[1]}>>>\n${transform(match[2], match[1])}\n<<<END-STEP>>>`);
    }
    const content = out.length > 0 ? out.join("\n\n") : (isPass2 ? pass2(user) : pass1(user));
    return {
      ok: true,
      status: 200,
      json: async () => ({
        id: isPass2 ? "resp_humanize" : "resp_polish",
        choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }],
      }),
    };
  };
  return { fetch, calls };
}

test("node polish defaults to one call, preserving complete request and validation records", async () => {
  const root = nodeFixture();
  humanizerGuideStub(root);
  const { fetch, calls } = twoPassFetch({ pass1: text => text.replace("奇怪的", "不順的") });
  const report = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
  assert.equal(report.passes, 1);
  assert.equal(report.textRequests, 1);
  assert.equal(report.humanize, false);
  assert.deepEqual(calls.map(c => c.pass), [1]);
  const run = join(root, report.run);
  const saved = JSON.parse(readFileSync(join(run, "report.json")));
  assert.equal(saved.status, "completed");
  const requests = readdirSync(run).filter(name => name.startsWith("polish-"));
  const request = JSON.parse(readFileSync(join(run, requests[0], "request.json")));
  assert.equal(request.messages[1].content, calls[0].user);
  assert.equal(request.model, "test-model");
  assert.ok(existsSync(join(run, requests[0], "attempt-1.response.json")));
  assert.ok(existsSync(join(run, requests[0], "validation.json")));
  const second = await runPolishNode({ root, subject: "demo", node: "gamma", force: true, fetchImpl: fetch });
  assert.notEqual(second.run, report.run);
  assert.ok(existsSync(join(run, "report.json")));
});

test("legacy humanize metadata cannot enable a second pass", async () => {
  for (const humanize of [true, false]) {
    const root = nodeFixture({ humanize });
    humanizerGuideStub(root);
    const { fetch, calls } = twoPassFetch();
    await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
    assert.equal(calls.length, 1);
  }
});

test("experimental humanize comparison saves separate files without replacing the candidate", async () => {
  const root = nodeFixture({ tone: "gary-chen" });
  humanizerGuideStub(root);
  const { fetch, calls } = twoPassFetch({ pass1: text => text.replace("奇怪的", "不順的"), pass2: text => text.replace("不順的", "順暢的") });
  const report = await runPolishNode({ root, subject: "demo", node: "gamma", compareHumanize: true, fetchImpl: fetch });
  assert.deepEqual(calls.map(c => c.pass), [1, 2]);
  assert.match(readFileSync(polishPath(root, "a"), "utf8"), /不順的文字/);
  assert.match(readFileSync(join(root, report.comparison.steps[0].article), "utf8"), /順暢的文字/);
  assert.match(calls[1].user, /<<<TONE>>>/);
  assert.ok(readdirSync(join(root, report.run)).some(name => name.startsWith("comparison-request-")));
});

test("node polish accepts long prose and tables without sentence length warnings", async () => {
  const root = nodeFixture({ tone: "gary-chen" });
  write(root, "prompts/examples/gary-chen.md", "先踩煞車，再踩油門。");
  const long = "本機環境適合快速驗證修改，測試環境可以確認整合結果，而正式環境則能觀察實際流量與資源使用情況。";
  const table = "| 方式 | 用途 |\n| --- | --- |\n| 本機環境 | 快速驗證修改 |\n| 測試環境 | 確認整合結果 |\n| 正式環境 | 觀察實際流量與資源使用情況 |";
  const { fetch, calls } = nodeFetch({
    transformArticle: (text, id) => text.replace("這是一段奇怪的文字。", id === "a" ? long : table),
  });
  const report = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
  assert.equal(calls.length, 1);
  assert.match(calls[0].user, /<<<TONE>>>/);
  assert.ok(report.steps.every(step => step.attempts === 1 && !Object.hasOwn(step, "warnings") && !Object.hasOwn(step, "warningsBefore")));
  assert.ok(readFileSync(polishPath(root, "a"), "utf8").includes(long));
  assert.ok(readFileSync(polishPath(root, "b"), "utf8").includes(table));
  assert.equal(report.textRequests, 1);
  assert.equal(report.status, "completed");
});

test("legacy image anchors no longer freeze prose, while image markers stay protected", async () => {
  const root = nodeFixture();
  write(root, "learn/demo/nodes/gamma/a.plan.json", JSON.stringify([{ heading: "第一節", prompt: "說明", anchor: "這是一段奇怪的文字。" }]));
  const { fetch, calls } = nodeFetch({ transformArticle: text => text.replace("奇怪的", "清楚的") });
  await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
  assert.match(calls[0].user, /這是一段奇怪的文字/);
  assert.doesNotMatch(calls[0].user, /POLISH_ANCHOR/);
  assert.match(readFileSync(polishPath(root, "a"), "utf8"), /清楚的文字/);
  assert.match(readFileSync(polishPath(root, "a"), "utf8"), /<!--image:1-->/);
  assert.equal(JSON.parse(readFileSync(join(root, "learn/demo/nodes/gamma/a.plan.json")))[0].anchor, undefined);
});

test("malformed existing image plans fail the node and preserve stale candidates", async () => {
  const root = nodeFixture({ publishedPolish: true });
  write(root, "learn/demo/nodes/gamma/a.plan.json", "{bad-json");
  const { fetch } = nodeFetch();
  const report = await runPolishNode({ root, subject: "demo", node: "gamma", force: true, fetchImpl: fetch });
  assert.equal(report.status, "failed");
  assert.equal(report.failed[0].id, "a");
  assert.match(report.failed[0].error, /JSON/);
  assert.equal(readFileSync(polishPath(root, "a"), "utf8"), "already polished\n");
});

test("a partial rerun cannot clear an unresolved node failure", async () => {
  const root = nodeFixture();
  write(root, "learn/demo/output/gamma/polish-state.json", JSON.stringify({ status: "failed", steps: ["a", "b"] }));
  const { fetch } = nodeFetch();
  const report = await runPolishNode({ root, subject: "demo", node: "gamma", steps: ["a"], fetchImpl: fetch });
  assert.equal(report.status, "failed");
  assert.ok(report.failed.some(step => step.id === "b"));
  assert.equal(existsSync(polishPath(root, "a")), false);
});

test("node prompt shows the literal H1 and rejects a duplicated title", async () => {
  const root = nodeFixture();
  const { fetch, calls } = nodeFetch({ transformArticle: text => text });
  await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
  assert.match(calls[0].user, /<<<STEP: a>>>\s*# 第一篇/);
  assert.throws(() => validatePolishedArticle({ original: NODE_ARTICLE, next: NODE_ARTICLE.replace("# 第一篇", "# 第一篇\n\n# 第一篇") }), /H1 count/);
});

test("a corrupted interruption marker requires whole-node recovery, including after partial retries", async () => {
  const root = nodeFixture();
  write(root, "learn/demo/output/gamma/polish-state.json", "{bad");
  const { fetch } = nodeFetch();
  const partial = await runPolishNode({ root, subject: "demo", node: "gamma", steps: ["a"], fetchImpl: fetch });
  assert.equal(partial.status, "failed");
  const again = await runPolishNode({ root, subject: "demo", node: "gamma", steps: ["a"], fetchImpl: fetch });
  assert.equal(again.status, "failed");
  const whole = await runPolishNode({ root, subject: "demo", node: "gamma", fetchImpl: fetch });
  assert.equal(whole.status, "completed");
});

test("dropping a protected inline command is a structural failure", () => {
  const original = "# Step\n\n執行 `agent.explore`，再執行 `agent.implement`。\n";
  assert.throws(() => validatePolishedArticle({ original, next: original.replace("`agent.explore`", "探索") }), /inline code/);
});


test("dropping factual numbers is reported as drift, not rejected", () => {
  const original = "# Step\n\n分析過去 10 次實作與 20 次審查。\n";
  const next = "# Step\n\n分析過去多次執行。\n";
  assert.doesNotThrow(() => validatePolishedArticle({ original, next }));
  assert.deepEqual(numberDrift(original, next), { missing: ["10", "20"], added: [] });
  assert.equal(numberDrift(original, original), null);
});
