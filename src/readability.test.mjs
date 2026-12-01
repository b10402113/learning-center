import test from "node:test";
import assert from "node:assert/strict";
import { longSentences, sentenceLength } from "./readability.mjs";

test("counts Chinese characters and English words, excluding punctuation and URLs", () => {
  assert.equal(sentenceLength("讓 Agent 做 code review。"), 5);
  assert.equal(sentenceLength("看 https://example.com/a 。"), 1);
});

test("checks complete sentences and list prose, excluding code, math and headings", () => {
  const long = "長".repeat(31);
  const article = `# ${long}\n\n短句。${long}。\n\n- ${long}。\n\n\`\`\`js\n${long}\n\`\`\`\n\n$$\n${long}\n$$\n`;
  const warnings = longSentences(article);
  assert.equal(warnings.length, 2);
  assert.deepEqual(warnings.map(w => w.length), [31, 31]);
});

test("a wrapped sentence is counted across lines without combining separate list items", () => {
  assert.equal(longSentences(`${"字".repeat(20)}\n${"字".repeat(15)}。`).length, 1);
  assert.equal(longSentences(`- ${"字".repeat(20)}\n- ${"字".repeat(20)}`).length, 0);
});

test("URLs do not swallow following Chinese prose or Markdown link labels", () => {
  const text = '請看 [文件](https://example.com)，' + '長'.repeat(40) + '。';
  assert.equal(longSentences(text).length, 1);
  assert.equal(longSentences(text)[0].text, text);
  assert.equal(longSentences('參考 https://example.com。' + '長'.repeat(31) + '。')[0].length, 31);
});


test("warning ranges address the exact original sentence across wrapped lines", () => {
  const text = `# Step\n\n- ${"字".repeat(20)}\n  ${"字".repeat(15)}。\n`;
  const warning = longSentences(text)[0];
  assert.equal(text.slice(warning.start, warning.end), warning.text);
  assert.equal(warning.length, 35);
});
