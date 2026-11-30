import assert from "node:assert/strict";
import { execFile, execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { promisify } from "node:util";

const CLI = resolve("src/article-cli.mjs");
const execFileAsync = promisify(execFile);

function write(root, relative, content) {
  const file = join(root, relative);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "article-cli-fixture-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  write(root, "prompts/article.txt", "# System\n\nWrite the article.\n");
  write(root, "sources/test/notes.txt", `${Array.from({ length: 20 }, (_, i) => `line ${i + 1}`).join("\n")}\n`);
  write(root, "learn/test/nodes/n1.md", `---
id: n1
title: "Node One"
subject: test
tier: 1
order: 1
status: confirmed
goal: "Explain one thing."
prerequisites: []
steps:
  - id: s1
    title: "Step One"
    purpose: "First step."
    sources:
      - "[[sources/test/notes.txt#L1-L10]]"
  - id: s2
    title: "Step Two"
    purpose: "Second step."
    sources:
      - "[[sources/test/notes.txt#L11-L20]]"
created: 2026-10-22
updated: 2026-10-22
---

# Node One

## Lesson

A short lesson.

## Steps

1. [Step One](n1/s1.md)
2. [Step Two](n1/s2.md)
`);
  write(root, "learn/test/nodes/n1/s1.md", "# Step One\n\nExisting body.\n");
  write(root, "learn/test/nodes/n1/s2.md", "# Step Two\n");
  const sections = [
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
  write(
    root,
    "prompts/tones/gary-chen.md",
    `---
author: Gary Chen
slug: gary-chen
aliases:
  - Gary
source: test
updated: 2026-11-30
---

${sections}`,
  );
  return root;
}

function prepareReport(root, extra = []) {
  return JSON.parse(
    execFileSync(
      process.execPath,
      [CLI, "prepare", "--subject", "test", "--node", "n1", "--root", root, ...extra],
      { encoding: "utf8" },
    ),
  );
}

function nodeFrontmatter(root) {
  return readFileSync(join(root, "learn/test/nodes/n1.md"), "utf8");
}

test("prepare asks publishers for markers only and reports skipped steps without image state", (t) => {
  const root = fixture(t);
  const report = JSON.parse(
    execFileSync(
      process.execPath,
      [CLI, "prepare", "--subject", "test", "--node", "n1", "--root", root],
      { encoding: "utf8" },
    ),
  );
  assert.equal(report.steps.length, 1);
  const [step] = report.steps;
  assert.equal(step.id, "s2");
  assert.equal(report.nodeFile, join(root, "learn/test/nodes/n1.md"));
  assert.equal(report.teachingPlan, join(root, "learn/test/output/n1/teaching-plan.md"));
  assert.match(step.composeCommand, /article-cli\.mjs compose/);
  assert.match(step.markCommand, /article-cli\.mjs mark/);
  assert.equal(step.polishCommand, undefined);
  assert.equal(step.titleCommand, undefined);
  assert.equal(report.polishNodeCommand, "node scripts/polish-article.mjs node --subject test --node n1");
  assert.equal(step.material, "learn/test/output/n1/s2/material.json");
  assert.equal(step.original, "learn/test/output/n1/s2/original.md");
  assert.equal(step.polish, "learn/test/output/n1/s2/polish.md");
  assert.equal(step.plan, "learn/test/nodes/n1/s2.plan.json");
  assert.deepEqual(report.skipped, [
    {
      id: "s1",
      title: "Step One",
      purpose: "First step.",
      status: "skipped",
      path: "learn/test/nodes/n1/s1.md",
      article: join(root, "learn/test/nodes/n1/s1.md"),
    },
  ]);
});

test("prepare --skip-polish asks for a node-level copy instead of a polish call", (t) => {
  const root = fixture(t);
  const report = JSON.parse(
    execFileSync(
      process.execPath,
      [CLI, "prepare", "--subject", "test", "--node", "n1", "--skip-polish", "--root", root],
      { encoding: "utf8" },
    ),
  );
  assert.equal(report.polishNodeCommand, "node scripts/polish-article.mjs node --subject test --node n1 --copy");
  const [step] = report.steps;
  assert.match(step.composeCommand, /article-cli\.mjs compose/);
  assert.equal(step.polishCommand, undefined);
});

test("render accepts --step and --max-parallel and skips a step with no plan", (t) => {
  const root = fixture(t);
  const run = spawnSync(
    process.execPath,
    [
      CLI,
      "render",
      "--subject",
      "test",
      "--node",
      "n1",
      "--step",
      "s1",
      "--max-parallel",
      "3",
      "--root",
      root,
    ],
    { encoding: "utf8" },
  );
  const report = JSON.parse(run.stdout);
  assert.equal(report.mode, "render");
  assert.equal(report.steps.length, 1);
  assert.equal(report.steps[0].id, "s1");
  assert.equal(report.steps[0].status, "no-plan");
});

test("prepare --force clears stale run metadata and the original but keeps the plan", (t) => {
  const root = fixture(t);
  write(root, "learn/test/output/n1/s1/original.md", "# Old\n");
  write(root, "learn/test/output/n1/s1/polish.md", "# Old\n");
  write(root, "learn/test/output/n1/s1/result.json", "{}");
  write(root, "learn/test/output/n1/s1/compose.json", "{}");
  write(root, "learn/test/nodes/n1/s1.plan.json", "[]");
  execFileSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--step", "s1", "--force", "--root", root],
    { encoding: "utf8" },
  );
  assert.equal(existsSync(join(root, "learn/test/output/n1/s1/original.md")), false);
  assert.equal(existsSync(join(root, "learn/test/output/n1/s1/polish.md")), false);
  assert.equal(existsSync(join(root, "learn/test/output/n1/s1/result.json")), false);
  assert.equal(existsSync(join(root, "learn/test/output/n1/s1/compose.json")), false);
  assert.equal(existsSync(join(root, "learn/test/output/n1/s1/material.json")), true);
  assert.equal(existsSync(join(root, "learn/test/nodes/n1/s1.plan.json")), true);
});

test("prepare clears a stale polish.md so the node polish cannot skip a re-composed step", (t) => {
  const root = fixture(t);
  write(root, "learn/test/output/n1/s2/polish.md", "# Stale\n");
  execFileSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--step", "s2", "--root", root],
    { encoding: "utf8" },
  );
  assert.equal(existsSync(join(root, "learn/test/output/n1/s2/polish.md")), false);
  assert.equal(existsSync(join(root, "learn/test/output/n1/s2/material.json")), true);
});

test("mark inserts <!--image:N--> markers from the plan into original.md", (t) => {
  const root = fixture(t);
  write(root, "learn/test/output/n1/s2/original.md", "# Step Two\n\n第一段。\n\n第二段。\n");
  write(
    root,
    "learn/test/nodes/n1/s2.plan.json",
    JSON.stringify([
      { heading: "", prompt: "概念示意一" },
      { heading: "", prompt: "概念示意二" },
    ]),
  );
  const run = spawnSync(
    process.execPath,
    [CLI, "mark", "--subject", "test", "--node", "n1", "--step", "s2", "--root", root],
    { encoding: "utf8" },
  );
  const report = JSON.parse(run.stdout);
  assert.equal(report.mode, "mark");
  assert.equal(report.steps[0].status, "marked");
  assert.equal(report.steps[0].markers, 2);
  const body = readFileSync(join(root, "learn/test/output/n1/s2/original.md"), "utf8");
  assert.match(body, /<!--image:1-->/);
  assert.match(body, /<!--image:2-->/);
});

test("mark fails when original.md is missing", (t) => {
  const root = fixture(t);
  const run = spawnSync(
    process.execPath,
    [CLI, "mark", "--subject", "test", "--node", "n1", "--step", "s2", "--root", root],
    { encoding: "utf8" },
  );
  const report = JSON.parse(run.stdout);
  assert.equal(report.steps[0].status, "failed");
  assert.match(report.steps[0].error, /run compose first/);
});

test("compose rejects material without curated text before calling the model", (t) => {
  const root = fixture(t);
  write(
    root,
    "learn/test/output/n1/s2/material.json",
    JSON.stringify({
      subject: "test",
      node: "n1",
      step: "s2",
      title: "Step Two",
      purpose: "Second step.",
      sources: [{ path: "sources/test/notes.txt", locator: "#L11-L20" }],
    }),
  );
  const run = spawnSync(
    process.execPath,
    [CLI, "compose", "--subject", "test", "--node", "n1", "--step", "s2", "--root", root],
    { encoding: "utf8" },
  );
  const report = JSON.parse(run.stdout);
  assert.equal(report.steps[0].status, "failed");
  assert.match(report.steps[0].error, /no curated text/);
});

test("compose replaces code placeholders with verbatim code and provenance", async (t) => {
  const root = fixture(t);
  write(root, "sources/test/loop.mjs", "export function loop() { return 1; }\n");
  write(
    root,
    "learn/test/output/n1/s2/material.json",
    JSON.stringify({
      subject: "test",
      node: "n1",
      step: "s2",
      title: "Step Two",
      purpose: "Second step.",
      sources: [
        {
          path: "sources/test/loop.mjs",
          locator: "#L1-L1",
          type: "code",
          language: "javascript",
          text: "export function loop() { return 1; }",
        },
      ],
    }),
  );

  let calls = 0;
  const server = createServer((request, response) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      calls += 1;
      const payload = JSON.parse(JSON.parse(body).messages.at(-1).content);
      assert.equal(payload.sources[0].placeholder, "{{ARTICLE_CODE_1}}");
      response.setHeader("content-type", "application/json");
      response.end(
        JSON.stringify({
          choices: [
            {
              message: {
                role: "assistant",
                content: "# Step Two\n\nBefore.\n\n{{ARTICLE_CODE_1}}\n\nAfter.\n",
              },
              finish_reason: "stop",
            },
          ],
        }),
      );
    });
  });
  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  t.after(() => new Promise((resolveClose) => server.close(resolveClose)));
  const { port } = server.address();

  const { stdout } = await execFileAsync(
    process.execPath,
    [CLI, "compose", "--subject", "test", "--node", "n1", "--step", "s2", "--root", root],
    {
      env: {
        ...process.env,
        TEXT_API_KEY: "test-key",
        TEXT_BASE_URL: `http://127.0.0.1:${port}/v1`,
        TEXT_MODEL: "test-model",
      },
    },
  );
  const report = JSON.parse(stdout);
  assert.equal(report.steps[0].status, "composed");
  assert.equal(calls, 1);

  const original = readFileSync(join(root, "learn/test/output/n1/s2/original.md"), "utf8");
  assert.match(original, /<!-- source: sources\/test\/loop\.mjs#L1-L1 -->/);
  assert.match(original, /```javascript\nexport function loop\(\) \{ return 1; \}\n```/);
  assert.doesNotMatch(original, /\{\{ARTICLE_CODE/);

  const compose = JSON.parse(readFileSync(join(root, "learn/test/output/n1/s2/compose.json"), "utf8"));
  assert.equal(compose.model, "test-model");
  assert.match(compose.composed_at, /^\d{4}-\d{2}-\d{2}T/);
});

test("compose keeps a salvageable draft when the model drops every placeholder", async (t) => {
  const root = fixture(t);
  write(root, "sources/test/loop.mjs", "export function loop() { return 1; }\n");
  write(
    root,
    "learn/test/output/n1/s2/material.json",
    JSON.stringify({
      subject: "test",
      node: "n1",
      step: "s2",
      title: "Step Two",
      purpose: "Second step.",
      sources: [
        {
          path: "sources/test/loop.mjs",
          locator: "#L1-L1",
          type: "code",
          language: "javascript",
          text: "export function loop() { return 1; }",
        },
      ],
    }),
  );

  const calls = [];
  const server = createServer((request, response) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      const payload = JSON.parse(JSON.parse(body).messages.at(-1).content);
      calls.push(payload);
      response.setHeader("content-type", "application/json");
      response.end(
        JSON.stringify({
          choices: [
            {
              message: { role: "assistant", content: "# Step Two\n\nBefore.\n\nAfter.\n" },
              finish_reason: "stop",
            },
          ],
        }),
      );
    });
  });
  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  t.after(() => new Promise((resolveClose) => server.close(resolveClose)));
  const { port } = server.address();

  const { stdout } = await execFileAsync(
    process.execPath,
    [CLI, "compose", "--subject", "test", "--node", "n1", "--step", "s2", "--root", root],
    {
      env: {
        ...process.env,
        TEXT_API_KEY: "test-key",
        TEXT_BASE_URL: `http://127.0.0.1:${port}/v1`,
        TEXT_MODEL: "test-model",
      },
    },
  );
  const report = JSON.parse(stdout);
  assert.equal(report.steps[0].status, "draft");
  assert.equal(report.steps[0].retries, 2);
  assert.equal(report.steps[0].missing.length, 1);
  assert.equal(report.steps[0].missing[0].placeholder, "{{ARTICLE_CODE_1}}");
  assert.equal(calls.length, 3);
  assert.equal(calls[1].retry.missing_placeholders[0], "{{ARTICLE_CODE_1}}");
  assert.match(calls[1].retry.draft, /Before\./);

  const original = readFileSync(join(root, "learn/test/output/n1/s2/original.md"), "utf8");
  assert.match(original, /# Step Two/);
  assert.match(original, /Before\./);
  assert.doesNotMatch(original, /\{\{ARTICLE_CODE/);

  const compose = JSON.parse(readFileSync(join(root, "learn/test/output/n1/s2/compose.json"), "utf8"));
  assert.equal(compose.status, "draft");
  assert.equal(compose.missing[0].placeholder, "{{ARTICLE_CODE_1}}");
});

test("compose asks the model to fix an unprovenanced fence before falling back", async (t) => {
  const root = fixture(t);
  write(root, "sources/test/loop.mjs", "export function loop() { return 1; }\n");
  write(
    root,
    "learn/test/output/n1/s2/material.json",
    JSON.stringify({
      subject: "test",
      node: "n1",
      step: "s2",
      purpose: "Second step.",
      sources: [{ path: "sources/test/notes.txt", locator: "#L11-L20", type: "article", text: "Prose." }],
    }),
  );

  const calls = [];
  const server = createServer((request, response) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      const payload = JSON.parse(JSON.parse(body).messages.at(-1).content);
      calls.push(payload);
      const content =
        calls.length === 1
          ? "# Step Two\n\n先重設：\n\n```bash\nnpm run reset\n```\n"
          : "# Step Two\n\n先重設：\n\n<!-- derived -->\n\n```bash\nnpm run reset\n```\n";
      response.setHeader("content-type", "application/json");
      response.end(
        JSON.stringify({
          choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }],
        }),
      );
    });
  });
  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  t.after(() => new Promise((resolveClose) => server.close(resolveClose)));
  const { port } = server.address();

  const { stdout } = await execFileAsync(
    process.execPath,
    [CLI, "compose", "--subject", "test", "--node", "n1", "--step", "s2", "--root", root],
    {
      env: {
        ...process.env,
        TEXT_API_KEY: "test-key",
        TEXT_BASE_URL: `http://127.0.0.1:${port}/v1`,
        TEXT_MODEL: "test-model",
      },
    },
  );
  const report = JSON.parse(stdout);
  assert.equal(report.steps[0].status, "composed");
  assert.equal(report.steps[0].retries, 1);
  assert.equal(calls.length, 2);
  assert.match(calls[1].retry.previous_error, /provenance/);

  const original = readFileSync(join(root, "learn/test/output/n1/s2/original.md"), "utf8");
  assert.match(original, /<!-- derived -->\n\n```bash\nnpm run reset\n```/);
});

test("compose adds derived provenance itself when the model never fixes the fence", async (t) => {
  const root = fixture(t);
  write(
    root,
    "learn/test/output/n1/s2/material.json",
    JSON.stringify({
      subject: "test",
      node: "n1",
      step: "s2",
      purpose: "Second step.",
      sources: [{ path: "sources/test/notes.txt", locator: "#L11-L20", type: "article", text: "Prose." }],
    }),
  );

  const server = createServer((request, response) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      response.setHeader("content-type", "application/json");
      response.end(
        JSON.stringify({
          choices: [
            {
              message: { role: "assistant", content: "# Step Two\n\n指令：\n\n```bash\nnpm run reset\n```\n" },
              finish_reason: "stop",
            },
          ],
        }),
      );
    });
  });
  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  t.after(() => new Promise((resolveClose) => server.close(resolveClose)));
  const { port } = server.address();

  const { stdout } = await execFileAsync(
    process.execPath,
    [CLI, "compose", "--subject", "test", "--node", "n1", "--step", "s2", "--root", root],
    {
      env: {
        ...process.env,
        TEXT_API_KEY: "test-key",
        TEXT_BASE_URL: `http://127.0.0.1:${port}/v1`,
        TEXT_MODEL: "test-model",
      },
    },
  );
  const report = JSON.parse(stdout);
  assert.equal(report.steps[0].status, "composed");
  assert.equal(report.steps[0].provenanceAdded, 1);

  const original = readFileSync(join(root, "learn/test/output/n1/s2/original.md"), "utf8");
  assert.match(original, /<!-- derived -->\n\n```bash\nnpm run reset\n```/);

  const compose = JSON.parse(readFileSync(join(root, "learn/test/output/n1/s2/compose.json"), "utf8"));
  assert.equal(compose.status, "composed");
  assert.equal(compose.provenance_added, 1);
});

test("compose rejects material over the char cap before calling the model", (t) => {
  const root = fixture(t);
  write(
    root,
    "learn/test/output/n1/s2/material.json",
    JSON.stringify({
      subject: "test",
      node: "n1",
      step: "s2",
      title: "Step Two",
      purpose: "Second step.",
      sources: [{ path: "sources/test/notes.txt", locator: "#L11-L20", text: "x".repeat(50) }],
    }),
  );
  const run = spawnSync(
    process.execPath,
    [CLI, "compose", "--subject", "test", "--node", "n1", "--step", "s2", "--max-chars", "40", "--root", root],
    { encoding: "utf8" },
  );
  const report = JSON.parse(run.stdout);
  assert.equal(report.steps[0].status, "failed");
  assert.match(report.steps[0].error, /over the 40 limit/);
});

test("prepare --tone resolves an alias and writes it onto a fresh node", (t) => {
  const root = fixture(t);
  write(root, "learn/test/nodes/n1/s1.md", "# Step One\n");
  const report = prepareReport(root, ["--tone", "Gary"]);
  assert.equal(report.tone, "gary-chen");
  assert.equal(report.status, "prepared");
  assert.match(nodeFrontmatter(root), /^tone: gary-chen$/m);
  assert.deepEqual(report.steps.map((step) => step.id), ["s1", "s2"]);
});

test("prepare --tone none clears an existing tone and regenerates a partly written node", (t) => {
  const root = fixture(t);
  prepareReport(root, ["--tone", "gary-chen"]);
  write(root, "learn/test/output/n1/s2/original.md", "# Step Two\n\nDraft.\n");
  const report = prepareReport(root, ["--tone", "none"]);
  assert.equal(report.tone, null);
  assert.equal(report.status, "regenerated");
  assert.doesNotMatch(nodeFrontmatter(root), /^tone:/m);
});

test("prepare keeps the existing tone when --tone is omitted", (t) => {
  const root = fixture(t);
  prepareReport(root, ["--tone", "gary-chen"]);
  const report = prepareReport(root);
  assert.equal(report.tone, "gary-chen");
  assert.match(nodeFrontmatter(root), /^tone: gary-chen$/m);
});

test("prepare fails on an unknown tone before writing any original", (t) => {
  const root = fixture(t);
  const run = spawnSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--tone", "ghost", "--root", root],
    { encoding: "utf8" },
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /unknown tone/);
  assert.equal(existsSync(join(root, "learn/test/output/n1/s2/material.json")), false);
});

test("prepare skips a written node but --force regenerates it", (t) => {
  const root = fixture(t);
  write(root, "learn/test/nodes/n1/s1.md", "# Step One\n\nBody one.\n");
  write(root, "learn/test/nodes/n1/s2.md", "# Step Two\n\nBody two.\n");

  const skipped = prepareReport(root, ["--tone", "gary-chen"]);
  assert.equal(skipped.status, "skipped");
  assert.equal(skipped.steps.length, 0);
  assert.doesNotMatch(nodeFrontmatter(root), /^tone:/m);

  const forced = prepareReport(root, ["--tone", "gary-chen", "--force"]);
  assert.equal(forced.status, "regenerated");
  assert.match(nodeFrontmatter(root), /^tone: gary-chen$/m);
});

test("a tone change on a partly written node regenerates every step", (t) => {
  const root = fixture(t);
  write(root, "learn/test/output/n1/s1/original.md", "# Step One\n\nOld draft.\n");
  const report = prepareReport(root, ["--tone", "gary-chen"]);
  assert.equal(report.status, "regenerated");
  assert.equal(existsSync(join(root, "learn/test/output/n1/s1/original.md")), false);
  assert.deepEqual(report.steps.map((step) => step.id), ["s1", "s2"]);
});

test("prepare with --skip-polish warns that the tone is not applied", (t) => {
  const root = fixture(t);
  const run = spawnSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--tone", "gary-chen", "--skip-polish", "--root", root],
    { encoding: "utf8" },
  );
  const report = JSON.parse(run.stdout);
  assert.equal(report.polishNodeCommand.endsWith("--copy"), true);
  assert.match(run.stderr, /tone is NOT applied/);
});

test("prepare fails when the tone file is missing a required section", (t) => {
  const root = fixture(t);
  write(
    root,
    "prompts/tones/gary-chen.md",
    `---
author: Gary Chen
slug: gary-chen
aliases:
  - Gary
source: test
updated: 2026-11-30
---

## 人稱與距離

規則。
`,
  );
  const run = spawnSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--tone", "gary-chen", "--root", root],
    { encoding: "utf8" },
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /invalid|missing ## section/);
  assert.equal(existsSync(join(root, "learn/test/output/n1/s2/material.json")), false);
});

test("prepare fails on an alias collision", (t) => {
  const root = fixture(t);
  const sections = ["人稱與距離","句子節奏","轉場與段落開頭","用詞與簽名詞","比喻與具體化","幽默與語氣","禁止模仿"]
    .map((name) => `## ${name}\n\n規則。\n`)
    .join("\n");
  write(
    root,
    "prompts/tones/second.md",
    `---
author: Second
slug: second
aliases:
  - Gary
source: test
updated: 2026-11-30
---

${sections}`,
  );
  const run = spawnSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--tone", "Gary", "--root", root],
    { encoding: "utf8" },
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /ambiguous/);
});

test("prepare refuses a tone change on a partly written node when --step is given", (t) => {
  const root = fixture(t);
  prepareReport(root, ["--tone", "gary-chen"]);
  write(root, "learn/test/output/n1/s2/original.md", "# Step Two\n\nDraft.\n");
  const run = spawnSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--step", "s2", "--tone", "none", "--root", root],
    { encoding: "utf8" },
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /regenerates every step/);
});

test("batch classification: a written node skips, a fresh node prepares, a bad tone fails", (t) => {
  const root = fixture(t);
  // Written node: every step has a body.
  write(root, "learn/test/nodes/n1/s1.md", "# Step One\n\nBody one.\n");
  write(root, "learn/test/nodes/n1/s2.md", "# Step Two\n\nBody two.\n");
  const written = prepareReport(root, ["--tone", "gary-chen"]);

  // Fresh node with the same tone applied.
  const freshRoot = fixture(t);
  write(freshRoot, "learn/test/nodes/n1/s1.md", "# Step One\n");
  const fresh = prepareReport(freshRoot, ["--tone", "gary-chen"]);

  // Bad tone fails instead of preparing.
  const badRoot = fixture(t);
  const bad = spawnSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--tone", "ghost", "--root", badRoot],
    { encoding: "utf8" },
  );

  assert.equal(written.status, "skipped");
  assert.equal(fresh.status, "prepared");
  assert.notEqual(bad.status, 0);
  assert.match(bad.stderr, /unknown tone/);
});

test("a plain no-tone --force re-composes without blanking existing article bodies", (t) => {
  const root = fixture(t);
  write(root, "learn/test/nodes/n1/s1.md", "# Step One\n\nKeep me.\n");
  const report = prepareReport(root, ["--force"]);
  assert.equal(report.status, "prepared");
  assert.match(readFileSync(join(root, "learn/test/nodes/n1/s1.md"), "utf8"), /Keep me\./);
});

test("prepare reports humanize as on by default and writes false for --no-humanize", (t) => {
  const root = fixture(t);
  const fresh = prepareReport(root);
  assert.equal(fresh.humanize, true);
  assert.doesNotMatch(nodeFrontmatter(root), /^humanize:/m);

  write(root, "learn/test/output/n1/s1/original.md", "# Step One\n\nDraft.\n");
  const off = prepareReport(root, ["--no-humanize"]);
  assert.equal(off.humanize, false);
  assert.equal(off.status, "regenerated");
  assert.match(nodeFrontmatter(root), /^humanize: false$/m);
});

test("prepare --humanize clears humanize: false on a partly written node", (t) => {
  const root = fixture(t);
  prepareReport(root, ["--no-humanize"]);
  write(root, "learn/test/output/n1/s2/original.md", "# Step Two\n\nDraft.\n");
  const report = prepareReport(root, ["--humanize"]);
  assert.equal(report.humanize, true);
  assert.doesNotMatch(nodeFrontmatter(root), /^humanize:/m);
});

test("prepare keeps the humanize setting when neither flag is passed", (t) => {
  const root = fixture(t);
  prepareReport(root, ["--no-humanize"]);
  const report = prepareReport(root);
  assert.equal(report.humanize, false);
  assert.match(nodeFrontmatter(root), /^humanize: false$/m);
});

test("a humanize change on a partly written node regenerates every step", (t) => {
  const root = fixture(t);
  write(root, "learn/test/output/n1/s1/original.md", "# Step One\n\nOld draft.\n");
  const report = prepareReport(root, ["--no-humanize"]);
  assert.equal(report.status, "regenerated");
  assert.equal(existsSync(join(root, "learn/test/output/n1/s1/original.md")), false);
  assert.deepEqual(report.steps.map((step) => step.id), ["s1", "s2"]);
});

test("prepare with --skip-polish warns that humanize is not applied", (t) => {
  const root = fixture(t);
  const run = spawnSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--skip-polish", "--root", root],
    { encoding: "utf8" },
  );
  const report = JSON.parse(run.stdout);
  assert.equal(report.polishNodeCommand.endsWith("--copy"), true);
  assert.match(run.stderr, /humanize pass is NOT applied/);
});

test("the removed --skip-humanize flag fails fast and points at --no-humanize", (t) => {
  const root = fixture(t);
  const run = spawnSync(
    process.execPath,
    [CLI, "prepare", "--subject", "test", "--node", "n1", "--skip-humanize", "--root", root],
    { encoding: "utf8" },
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /--skip-humanize was removed/);
  assert.match(run.stderr, /--no-humanize/);
  assert.equal(existsSync(join(root, "learn/test/output/n1/s2/material.json")), false);
});

test("--skip-humanize fails fast even without a mode", () => {
  const run = spawnSync(process.execPath, [CLI, "--skip-humanize"], { encoding: "utf8" });
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /--skip-humanize was removed/);
});
