import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { runPolishNode } from "../src/polish-article.mjs";
import { publishArticles } from "./publish-article.mjs";
import { runChecks } from "./verify.mjs";

process.env.TEXT_API_KEY = "test-key-0123456789abcdef";
process.env.TEXT_MODEL = "test-model";

const CLI = resolve("src/article-cli.mjs");

const ARTICLE = `# Step One

這是一段奇怪的文字。

<!--image:1-->

請參考 [文件](https://example.com)。
`;

function write(root, relative, content) {
  const file = join(root, relative);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function read(root, relative) {
  return readFileSync(join(root, relative), "utf8");
}

function toneFile() {
  return `---
author: Gary Chen
slug: gary-chen
aliases:
  - Gary
source: test
updated: 2026-11-30
---

用「你」直接跟讀者說話。
`;
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "regression-tone-humanize-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const lines = Array.from({ length: 20 }, (_, index) => `source line ${index + 1}`).join("\n");
  write(root, "sources/test/notes.txt", `${lines}\n`);
  write(
    root,
    "learn/test/digests/notes.md",
    `---
source: sources/test/notes.txt
source_type: text
source_lines: 20
status: absorbed
absorbed_at: 2026-10-22
---

# L1 overview

- Notes for the fixture.

# L2 detail

- \`#L1-L10\` — first half
- \`#L11-L20\` — second half
`,
  );
  write(
    root,
    "learn/test/ROADMAP.md",
    `---
subject: test
status: confirmed
created: 2026-10-22
---

# Test

## Nodes

### Tier 1 — Basics

1. **[Node One](nodes/n1.md)**
`,
  );
  write(
    root,
    "learn/test/nodes/n1.md",
    `---
id: n1
title: "Node One"
subject: test
tier: 1
order: 1
status: confirmed
goal: "Do one thing."
digests:
  - notes.md
prerequisites: []
steps:
  - id: s1
    title: "Step One"
    purpose: "Explain one thing."
    sources:
      - "[[sources/test/notes.txt#L1-L10]]"
created: 2026-10-22
updated: 2026-10-22
---

# Node One

## Lesson

A short lesson.

## Steps

1. [Step One](n1/s1.md)
`,
  );
  write(root, "learn/test/nodes/n1/s1.md", "# Step One\n");
  write(root, "prompts/tones/gary-chen.md", toneFile());
  write(root, "prompts/article.txt", "# System\n\nWrite the article.\n");
  return root;
}

function prepareCli(root, extra = []) {
  return JSON.parse(
    execFileSync(
      process.execPath,
      [CLI, "prepare", "--subject", "test", "--node", "n1", "--root", root, ...extra],
      { encoding: "utf8" },
    ),
  );
}

/**
 * Stand in for the publisher: write the curated original plus its image plan.
 * The compose/mark steps throw away the plan; only the original and plan the
 * node polish later reads matter for this regression.
 */
function simulatePublisher(root) {
  write(root, "learn/test/output/n1/s1/original.md", ARTICLE);
  write(
    root,
    "learn/test/nodes/n1/s1.plan.json",
    JSON.stringify([{ heading: "第一節", prompt: "說明第一個概念" }], null, 2) + "\n",
  );
}

function polishFetch() {
  const calls = [];
  const fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    const user = body.messages.find((message) => message.role === "user").content;
    calls.push(user);
    const out = [];
    const planRe = /<<<PLAN: (.+?)>>>\s*\n([\s\S]*?)\n\s*<<<END-PLAN>>>/g;
    let match;
    while ((match = planRe.exec(user))) out.push(`<<<PLAN: ${match[1]}>>>\n${match[2]}\n<<<END-PLAN>>>`);
    const stepRe = /<<<STEP: (.+?)>>>\s*\n([\s\S]*?)\n\s*<<<END-STEP>>>/g;
    while ((match = stepRe.exec(user))) {
      const edited = match[2].replace("奇怪的", "不順的");
      out.push(`<<<STEP: ${match[1]}>>>\n${edited}\n<<<END-STEP>>>`);
    }
    const content = out.join("\n\n");
    return {
      ok: true,
      status: 200,
      json: async () => ({ choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }] }),
    };
  };
  return { fetch, calls };
}

test("a fresh node publishes with a tone and a single polish call", async (t) => {
  const root = fixture(t);

  const prepared = prepareCli(root, ["--tone", "gary-chen"]);
  assert.equal(prepared.status, "prepared");
  assert.equal(prepared.tone, "gary-chen");
  assert.equal(prepared.humanize, false);
  assert.match(read(root, "learn/test/nodes/n1.md"), /^tone: gary-chen$/m);

  simulatePublisher(root);
  const { fetch, calls } = polishFetch();
  const polish = await runPolishNode({ root, subject: "test", node: "n1", fetchImpl: fetch });
  assert.equal(calls.length, 1);
  assert.match(calls[0], /<<<TONE>>>\s+用「你」直接跟讀者說話。\s+<<<END-TONE>>>/);
  assert.equal(polish.steps[0].status, "polished");
  assert.equal(polish.passes, 1);
  assert.match(polish.steps[0].article, /polish\.md$/);

  const published = await publishArticles({ root, subject: "test", node: "n1" });
  assert.equal(published.steps[0].status, "published");
  assert.match(read(root, "learn/test/nodes/n1/s1.md"), /不順的文字/);
  assert.match(read(root, "learn/test/nodes/n1/s1.md"), /<!--image:1-->/);

  const verify = runChecks({ root, subject: "test" });
  assert.equal(verify.pass, true, JSON.stringify(verify.failures, null, 2));
});

test("the deprecated --no-humanize flag still publishes through single-pass polish", async (t) => {
  const root = fixture(t);

  const prepared = prepareCli(root, ["--no-humanize"]);
  assert.equal(prepared.humanize, false);
  assert.doesNotMatch(read(root, "learn/test/nodes/n1.md"), /^humanize:/m);

  simulatePublisher(root);
  const { fetch, calls } = polishFetch();
  const polish = await runPolishNode({ root, subject: "test", node: "n1", fetchImpl: fetch });
  assert.equal(calls.length, 1);
  assert.equal(polish.humanize, false);

  const published = await publishArticles({ root, subject: "test", node: "n1" });
  assert.equal(published.steps[0].status, "published");
  assert.match(read(root, "learn/test/nodes/n1/s1.md"), /不順的文字/);
  const verify = runChecks({ root, subject: "test" });
  assert.equal(verify.pass, true, JSON.stringify(verify.failures, null, 2));
});
