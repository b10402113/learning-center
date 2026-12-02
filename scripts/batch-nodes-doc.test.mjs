import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

for (const directory of [".agents/skills", ".opencode/skills"]) {
  test(`${directory} routes article and batch to the shared single-pass protocol`, () => {
    for (const name of ["article", "batch-nodes", "polish-article"]) {
      const text = readFileSync(`${directory}/${name}/SKILL.md`, "utf8");
      assert.match(text, /docs\/reference\/node-polish\.md/);
      assert.match(text, /single-pass polish/);
      assert.doesNotMatch(text, /two polish passes|runs both polish passes|pass 2（預設開啟/);
    }
    const batch = readFileSync(`${directory}/batch-nodes/SKILL.md`, "utf8");
    assert.match(batch, /four phases/);
    assert.match(batch, /Structural failure/);
    assert.match(batch, /-no-humanize.*deprecated/);
  });
}

test("the shared contract describes retained traces and comparison isolation", () => {
  const protocol = readFileSync("docs/reference/node-polish.md", "utf8");
  assert.match(protocol, /attempt-1\.request\.json/);
  assert.match(protocol, /comparison never replaces/);
  assert.match(protocol, /Sentence length in the main polish is an editorial judgment/);
  assert.match(readFileSync("AGENTS.md", "utf8"), /Article \(single-pass polish\) → Generate → Quiz, four phases/);
});
