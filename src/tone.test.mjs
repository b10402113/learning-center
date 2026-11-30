import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import {
  availableToneNames,
  loadToneRule,
  planNodeApply,
  readToneRegistry,
  resolveToneName,
  setNodeField,
  TONE_SECTIONS,
} from "./tone.mjs";

function write(root, relative, content) {
  const file = join(root, relative);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function toneDoc({ slug, aliases = ["Alias A"], section = null }) {
  const sections = TONE_SECTIONS.map((name) =>
    name === section ? null : `## ${name}\n\n規則。\n`,
  )
    .filter(Boolean)
    .join("\n");
  return `---
author: Test Author
slug: ${slug}
aliases:
${aliases.map((alias) => `  - ${alias}`).join("\n")}
source: test
updated: 2026-11-30
---

${sections}`;
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "tone-fixture-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  write(root, "prompts/tones/alpha.md", toneDoc({ slug: "alpha", aliases: ["Alpha One"] }));
  write(root, "prompts/tones/beta.md", toneDoc({ slug: "beta", aliases: ["Beta B"] }));
  return root;
}

test("registry lists every voice file and resolves slug and alias", (t) => {
  const root = fixture(t);
  const registry = readToneRegistry(root);
  assert.deepEqual(registry.entries.map((entry) => entry.slug), ["alpha", "beta"]);
  assert.deepEqual(availableToneNames(registry), ["alpha", "Alpha One", "beta", "Beta B"]);
  assert.equal(resolveToneName(root, "alpha"), "alpha");
  assert.equal(resolveToneName(root, "alpha one"), "alpha");
  assert.equal(resolveToneName(root, "BETA B"), "beta");
  assert.match(loadToneRule(root, "alpha"), /人稱與距離/);
});

test("an unknown name fails and lists the available names", (t) => {
  const root = fixture(t);
  assert.throws(() => resolveToneName(root, "ghost"), /unknown tone[\s\S]*alpha/);
});

test("an alias that names two authors is ambiguous; other names still resolve", (t) => {
  const root = fixture(t);
  write(root, "prompts/tones/alpha.md", toneDoc({ slug: "alpha", aliases: ["Shared"] }));
  write(root, "prompts/tones/beta.md", toneDoc({ slug: "beta", aliases: ["Shared"] }));
  assert.deepEqual(readToneRegistry(root).collisions, ["shared"]);
  assert.throws(() => resolveToneName(root, "Shared"), /ambiguous/);
  // The unrelated collision does not block resolving a different author.
  assert.equal(resolveToneName(root, "alpha"), "alpha");
  assert.equal(resolveToneName(root, "beta"), "beta");
});

test("a tone file missing a required section is a registry problem", (t) => {
  const root = fixture(t);
  write(
    root,
    "prompts/tones/alpha.md",
    toneDoc({ slug: "alpha", aliases: ["Alpha One"], section: "句子節奏" }),
  );
  const registry = readToneRegistry(root);
  const problem = registry.problems.find((item) => item.slug === "alpha");
  assert.ok(problem);
  assert.ok(problem.issues.some((issue) => issue.id === "tone-section" && /missing ## section: 句子節奏/.test(issue.message)));
});

test("a tone file whose slug does not match its filename is a problem", (t) => {
  const root = fixture(t);
  write(root, "prompts/tones/alpha.md", toneDoc({ slug: "wrong", aliases: ["Alpha One"] }));
  const problem = readToneRegistry(root).problems.find((item) => item.slug === "alpha");
  assert.ok(problem);
  assert.ok(problem.issues.some((issue) => issue.id === "tone-slug" && /does not match filename/.test(issue.message)));
});

test("an invalid tone file is reported as invalid, not unknown", (t) => {
  const root = fixture(t);
  write(root, "prompts/tones/alpha.md", toneDoc({ slug: "alpha", aliases: ["Alpha One"], section: "句子節奏" }));
  assert.throws(() => resolveToneName(root, "alpha"), /invalid[\s\S]*句子節奏/);
});

test("planNodeApply skips a written node, rebuilds on a tone change, prepares otherwise", () => {
  assert.equal(
    planNodeApply({ hasSteps: true, allStepsWritten: true, anyStepsWritten: true, currentTone: "alpha", desiredTone: "beta" }).action,
    "skip",
  );
  assert.equal(
    planNodeApply({ hasSteps: true, allStepsWritten: true, anyStepsWritten: true, currentTone: "alpha", desiredTone: undefined, force: true }).action,
    "prepare",
  );
  assert.equal(
    planNodeApply({ hasSteps: true, allStepsWritten: false, anyStepsWritten: true, currentTone: "alpha", desiredTone: "beta" }).action,
    "regenerate",
  );
  assert.equal(
    planNodeApply({ hasSteps: true, allStepsWritten: false, anyStepsWritten: true, currentTone: "alpha", desiredTone: undefined }).action,
    "prepare",
  );
  assert.equal(
    planNodeApply({ hasSteps: true, allStepsWritten: false, anyStepsWritten: false, currentTone: null, desiredTone: "alpha" }).action,
    "prepare",
  );
  assert.equal(
    planNodeApply({ hasSteps: false, allStepsWritten: false, anyStepsWritten: false, currentTone: null, desiredTone: "alpha" }).action,
    "prepare",
  );
  const cleared = planNodeApply({ hasSteps: true, allStepsWritten: false, anyStepsWritten: true, currentTone: "alpha", desiredTone: null });
  assert.equal(cleared.action, "regenerate");
  assert.equal(cleared.tone, null);
  // A tone change under --force on a written node still rebuilds every step.
  assert.equal(
    planNodeApply({ hasSteps: true, allStepsWritten: true, anyStepsWritten: true, currentTone: "alpha", desiredTone: "beta", force: true }).action,
    "regenerate",
  );
});

test("setNodeField writes and clears the tone key without touching the rest", (t) => {
  const root = mkdtempSync(join(tmpdir(), "tone-node-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  write(
    root,
    "learn/test/nodes/n1.md",
    `---
id: n1
title: "Node"
subject: test
tier: 1
order: 1
status: confirmed
goal: "Do."
prerequisites: []
steps: []
created: 2026-10-22
updated: 2026-10-22
---

# Node
`,
  );
  setNodeField(root, "test", "n1", "tone", "alpha");
  let text = readFileSync(join(root, "learn/test/nodes/n1.md"), "utf8");
  assert.match(text, /^tone: alpha$/m);
  assert.match(text, /^status: confirmed$/m);
  setNodeField(root, "test", "n1", "tone", null);
  text = readFileSync(join(root, "learn/test/nodes/n1.md"), "utf8");
  assert.doesNotMatch(text, /^tone:/m);
});

test("the three shipped voice files are valid and alias-resolvable", () => {
  const root = process.cwd();
  for (const slug of ["gary-chen", "papaya", "dan-koe"]) {
    assert.equal(resolveToneName(root, slug), slug);
  }
});

test("planNodeApply treats an absent humanize key as enabled and a false as off", () => {
  const fresh = planNodeApply({ hasSteps: true, allStepsWritten: false, anyStepsWritten: false, currentTone: null, desiredTone: undefined });
  assert.equal(fresh.humanize, true);
  const off = planNodeApply({ hasSteps: true, allStepsWritten: false, anyStepsWritten: false, currentTone: null, desiredTone: undefined, currentHumanize: false });
  assert.equal(off.humanize, false);
});

test("planNodeApply regenerates a partly written node when humanize changes", () => {
  const turnedOff = planNodeApply({
    hasSteps: true,
    allStepsWritten: false,
    anyStepsWritten: true,
    currentTone: null,
    desiredTone: undefined,
    currentHumanize: true,
    desiredHumanize: false,
  });
  assert.equal(turnedOff.action, "regenerate");
  assert.equal(turnedOff.reason, "humanize-changed");
  assert.equal(turnedOff.humanize, false);

  const turnedOn = planNodeApply({
    hasSteps: true,
    allStepsWritten: false,
    anyStepsWritten: true,
    currentTone: null,
    desiredTone: undefined,
    currentHumanize: false,
    desiredHumanize: true,
  });
  assert.equal(turnedOn.action, "regenerate");
  assert.equal(turnedOn.humanize, true);
});

test("planNodeApply combines a tone and humanize change into one reason", () => {
  const plan = planNodeApply({
    hasSteps: true,
    allStepsWritten: false,
    anyStepsWritten: true,
    currentTone: "alpha",
    desiredTone: "beta",
    currentHumanize: true,
    desiredHumanize: false,
  });
  assert.equal(plan.action, "regenerate");
  assert.equal(plan.reason, "settings-changed");
});

test("planNodeApply skips a written node unless --force, keeping both settings", () => {
  const skipped = planNodeApply({
    hasSteps: true,
    allStepsWritten: true,
    anyStepsWritten: true,
    currentTone: "alpha",
    desiredTone: "beta",
    currentHumanize: true,
    desiredHumanize: false,
  });
  assert.equal(skipped.action, "skip");
  assert.equal(skipped.tone, "alpha");
  assert.equal(skipped.humanize, true);

  const forced = planNodeApply({
    hasSteps: true,
    allStepsWritten: true,
    anyStepsWritten: true,
    currentTone: "alpha",
    desiredTone: "beta",
    currentHumanize: true,
    desiredHumanize: false,
    force: true,
  });
  assert.equal(forced.action, "regenerate");
});
