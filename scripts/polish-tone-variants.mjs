#!/usr/bin/env node
/**
 * One-off helper (does not touch the core pipeline).
 *
 * Runs the node-polish prompt over each step's immutable original.md with a
 * chosen tone and writes the prose to a test folder as polish_<tone>.md,
 * leaving output/<node>/<step>/polish.md, the plan, the title and the quiz
 * untouched.
 *
 * Usage:
 *   node scripts/polish-tone-variants.mjs --subject <s> --node <n> \
 *     [--tone <slug> ...] [--out <dir>] [--force]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { hasArticleBody, readNode } from "../src/article.mjs";
import { jobFiles, normalizeStepPlan, readJson } from "../src/article-agent-bridge.mjs";
import {
  buildNodePayload,
  numberDrift,
  parseNodeReply,
  protectArticle,
  validatePolishedArticle,
} from "../src/polish-article.mjs";
import { polishArticle } from "../src/polish.mjs";
import { loadToneRule } from "../src/tone.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PROTECT_NOTE =
  "文中出現 {{POLISH_KEEP_N}} 或 {{POLISH_ANCHOR_N}} 這種標記時，原樣保留在原本位置，不要改寫、刪除、複製或移動。";

function tokensIntact(text, tokens) {
  for (let index = 0; index < tokens.length; index += 1) {
    const token = `{{POLISH_KEEP_${index}}}`;
    if (String(text).split(token).length !== 2) {
      throw new Error("polish lost or duplicated protected content");
    }
  }
}

function withTrailingNewline(original, text) {
  const body = String(text).replace(/\s+$/, "");
  return /\n$/.test(original) || original === "" ? `${body}\n` : body;
}

async function polishStep({ node, entry, original, plan, toneRule, example, traceDir }) {
  const masked = protectArticle(original, { maskHeading: false });
  const payload = buildNodePayload({
    node,
    editableEntries: [entry],
    plans: { [entry.id]: plan },
    protectedTexts: { [entry.id]: masked.text },
    contexts: {},
    tone: toneRule,
    example,
  });
  const reply = await polishArticle(
    {
      articleText: payload,
      promptFile: "prompts/polish-node.txt",
      instruction: PROTECT_NOTE,
      save: false,
      traceDir,
    },
    ROOT,
  );
  const parsed = parseNodeReply(reply.text);
  const raw = parsed.steps.get(entry.id);
  if (!raw) throw new Error("the model did not return this step");
  if (parsed.unterminated.includes(entry.id)) throw new Error("reply block is not terminated");
  tokensIntact(raw, masked.tokens);
  const next = withTrailingNewline(original, masked.restore(raw));
  validatePolishedArticle({ original, next });
  return { next, numberDrift: numberDrift(original, next) };
}

async function main() {
  const { values } = parseArgs({
    options: {
      subject: { type: "string" },
      node: { type: "string" },
      tone: { type: "string", multiple: true },
      out: { type: "string" },
      force: { type: "boolean", default: false },
    },
  });
  const subject = values.subject;
  const nodeId = values.node;
  if (!subject || !nodeId) throw new Error("--subject and --node are required");
  const tones = values.tone?.length ? values.tone : ["gary-chen", "papaya", "dan-koe"];

  const node = readNode(ROOT, subject, nodeId);
  const steps = (node.steps ?? []).filter((entry) => {
    const files = jobFiles(ROOT, { subject, node: nodeId, step: entry.id });
    if (!existsSync(files.original)) return false;
    return hasArticleBody(readFileSync(files.original, "utf8"));
  });
  if (!steps.length) throw new Error(`node ${nodeId} has no original.md with a body`);

  const testDir = resolve(values.out ?? join(ROOT, "learn", subject, "output", nodeId, "test"));
  const traceBase = join(testDir, "runs");
  const report = { subject, node: nodeId, output: relative(ROOT, testDir), tones: {}, failed: [] };
  const combined = {};

  for (const tone of tones) {
    const toneRule = loadToneRule(ROOT, tone);
    const exampleFile = join(ROOT, "prompts", "examples", `${tone}.md`);
    const example = existsSync(exampleFile) ? readFileSync(exampleFile, "utf8") : null;
    const rows = [];
    combined[tone] = [];
    for (const entry of steps) {
      const files = jobFiles(ROOT, { subject, node: nodeId, step: entry.id });
      const original = readFileSync(files.original, "utf8");
      const plan = normalizeStepPlan(readJson(files.plan)).map(({ anchor, ...item }) => item);
      const outFile = join(testDir, entry.id, `polish_${tone}.md`);
      if (!values.force && existsSync(outFile)) {
        rows.push({ id: entry.id, status: "skipped-existing", path: relative(ROOT, outFile) });
        combined[tone].push(readFileSync(outFile, "utf8"));
        continue;
      }
      const traceDir = join(traceBase, tone, entry.id);
      mkdirSync(traceDir, { recursive: true });
      try {
        let result;
        try {
          result = await polishStep({ node, entry, original, plan, toneRule, example, traceDir });
        } catch (error) {
          const repair = `${error.message}。保留完整內容，使用相同的語氣與編輯規則。`;
          const masked = protectArticle(original, { maskHeading: false });
          const payload = buildNodePayload({
            node,
            editableEntries: [entry],
            plans: { [entry.id]: plan },
            protectedTexts: { [entry.id]: masked.text },
            contexts: {},
            tone: toneRule,
            example,
          });
          const reply = await polishArticle(
            {
              articleText: payload,
              promptFile: "prompts/polish-node.txt",
              instruction: [PROTECT_NOTE, repair].join("\n\n"),
              save: false,
              traceDir: join(traceDir, "repair"),
            },
            ROOT,
          );
          const parsed = parseNodeReply(reply.text);
          const raw = parsed.steps.get(entry.id);
          if (!raw) throw new Error("repair returned no step");
          tokensIntact(raw, masked.tokens);
          const next = withTrailingNewline(original, masked.restore(raw));
          validatePolishedArticle({ original, next });
          result = { next, numberDrift: numberDrift(original, next), rescued: true };
        }
        mkdirSync(dirname(outFile), { recursive: true });
        writeFileSync(outFile, result.next);
        combined[tone].push(result.next);
        rows.push({
          id: entry.id,
          status: "polished",
          changed: result.next !== original,
          ...(result.numberDrift ? { numberDrift: result.numberDrift } : {}),
          ...(result.rescued ? { rescued: true } : {}),
          path: relative(ROOT, outFile),
        });
        console.log(`[${tone}] ${entry.id} -> ${relative(ROOT, outFile)}`);
      } catch (error) {
        report.failed.push({ tone, id: entry.id, error: error.message });
        rows.push({ id: entry.id, status: "failed", error: error.message });
      }
    }
    report.tones[tone] = rows;
    if (combined[tone].length === steps.length) {
      const combinedFile = join(testDir, `polish_${tone}.md`);
      writeFileSync(combinedFile, combined[tone].join("\n\n---\n\n"));
      console.log(`[${tone}] combined -> ${relative(ROOT, combinedFile)}`);
    }
  }

  writeFileSync(join(testDir, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));
  if (report.failed.length) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error?.message ?? error);
  process.exitCode = 1;
});
