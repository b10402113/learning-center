import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

const BATCH = resolve(".opencode/skills/batch-nodes/SKILL.md");
const ARTICLE = resolve(".opencode/skills/article/SKILL.md");
const POLISH = resolve(".opencode/skills/polish-article/SKILL.md");
const AGENTS = resolve("AGENTS.md");

function read(file) {
  return readFileSync(file, "utf8");
}

test("batch-nodes skill documents four phases and no Humanize phase", () => {
  const text = read(BATCH);
  assert.match(text, /four phases/i);
  assert.match(text, /\/article`\s*\(two polish passes\)\s*→\s*`\/generate-images`\s*→\s*`\/quiz-gen`/);
  assert.doesNotMatch(text, /\*\*4\. \*\*Humanize\*\*|\bHumanize phase\b/);
  assert.doesNotMatch(text, /speak-human-tw/);
  assert.doesNotMatch(text, /^- `-skip-humanize`/m);
});

test("batch-nodes skill documents -no-humanize and rejects -skip-humanize", () => {
  const text = read(BATCH);
  assert.match(text, /`-no-humanize`/);
  assert.match(text, /`-skip-humanize` is removed/);
});

test("the active pipeline docs describe the humanize pass as pass 2", () => {
  for (const file of [ARTICLE, POLISH, AGENTS]) {
    const text = read(file);
    assert.match(text, /pass 2/i);
    assert.doesNotMatch(text, /speak-human-tw/);
  }
});

test("AGENTS learner pipeline no longer lists a Humanize stage", () => {
  const text = read(AGENTS);
  assert.doesNotMatch(text, /→ \/humanize-article/);
  assert.match(text, /two polish passes/);
});

test("the batch pipeline names four phases and rejects the removed flags", () => {
  const text = read(AGENTS);
  assert.match(text, /Nodes → Article \(two polish passes\) → Generate → Quiz, four phases/);
  assert.match(text, /`-skip-humanize` (is|are) removed/);
  assert.match(text, /`-no-humanize` passes `--no-humanize`/);
});

test("the active pipeline docs never present -skip-humanize as a current flag", () => {
  for (const file of [BATCH, ARTICLE, POLISH, AGENTS]) {
    const text = read(file);
    assert.doesNotMatch(text, /^- `-skip-humanize`/m, `${file} still documents -skip-humanize as a flag`);
    assert.doesNotMatch(text, /speak-human-tw/, `${file} still mentions speak-human-tw`);
  }
});
