#!/usr/bin/env node
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { runPolish, runPolishDraft, runPolishNode } from "../src/polish-article.mjs";

const usage = `Usage:
  node scripts/polish-article.mjs node  --subject <s> --node <n> [--step <id> ...] [--copy] [--force] [--compare-humanize] [--instruction <text>] [--max-chars <n>] [--root <dir>]
  node scripts/polish-article.mjs run   --subject <s> --node <n> [--step <id>] [--force] [--max-parallel <n>] [--instruction <text>] [--root <dir>]
  node scripts/polish-article.mjs draft --subject <s> --node <n> --step <id> [--instruction <text>] [--copy] [--root <dir>]

node   edits prepared articles in one pass per batch: continuity, terminology,
       tone, short sentences and natural Taiwanese prose. Structural failures get at most one repair
       with the same prompt and tone. Long sentences are warnings only; they do
       not trigger another model call. Unrepaired structural damage
       blocks the node from publishing; current published articles are retained.
       Every request, response, retry and validation result is saved under
       learn/<s>/output/<n>/polish-runs/<run>/; the report contains its path.
       Existing polish.md files are skipped unless --force is given.
       --copy copies originals without editing or model calls.
       --max-chars splits large nodes at step boundaries (default 180000).
       --context-off excludes neighbouring excerpts.
       --compare-humanize is an experiment: save a second rewrite separately
       in the run's comparison/ folder, without replacing polish.md.

run    polishes every published step of one node, one call per step, skips steps
       whose record still matches the article hash unless --force is given,
       validates each result against the structural backup, retries a failed
       validation once, then writes the article and the image plan's heading/prompt
       back and records the article sha256. A changed article drops its
       <step>.quiz.json so the quiz can be regenerated.

draft  legacy repair: polishes one step's unpublished original article and its
       image plan in the publisher job folder, keeping every anchor verbatim.

--copy (node and draft) skips the text model: it validates the plan, copies
       original.md to polish.md unchanged, and reports status "copied".`;

async function main() {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    options: {
      subject: { type: "string" },
      node: { type: "string" },
      step: { type: "string", multiple: true },
      force: { type: "boolean", default: false },
      "max-parallel": { type: "string" },
      "max-chars": { type: "string" },
      instruction: { type: "string" },
      copy: { type: "boolean", default: false },
      "compare-humanize": { type: "boolean", default: false },
      "context-off": { type: "boolean", default: false },
      root: { type: "string" },
      help: { type: "boolean", default: false },
    },
    allowPositionals: true,
  });

  const mode = positionals[0];
  if (values.help || !["node", "run", "draft"].includes(mode)) {
    console.log(usage);
    if (!values.help) process.exitCode = 2;
    return;
  }
  for (const key of ["subject", "node"]) {
    if (!values[key]) throw new Error(`--${key} is required\n\n${usage}`);
  }
  if (mode === "draft" && !(values.step ?? []).length) {
    throw new Error(`--step is required for draft\n\n${usage}`);
  }
  if (mode === "run" && values.copy) {
    throw new Error(`--copy only applies to node and draft\n\n${usage}`);
  }

  const root = resolve(values.root || process.cwd());
  const report =
    mode === "node"
      ? await runPolishNode({
          root,
          subject: values.subject,
          node: values.node,
          steps: values.step ?? null,
          force: values.force,
          copy: values.copy,
          instruction: values.instruction ?? null,
          maxChars: values["max-chars"] ?? null,
          context: !values["context-off"],
          compareHumanize: values["compare-humanize"],
        })
      : mode === "draft"
        ? await runPolishDraft({
            root,
            subject: values.subject,
            node: values.node,
            step: values.step[0],
            instruction: values.instruction ?? null,
            copy: values.copy,
          })
        : await runPolish({
            root,
            subject: values.subject,
            node: values.node,
            step: (values.step ?? [])[0] ?? null,
            force: values.force,
            maxParallel: Number(values["max-parallel"] ?? 3),
            instruction: values.instruction ?? null,
          });

  console.log(JSON.stringify(report, null, 2));
  if (report.warning) console.error(`warning: ${report.warning}`);
  if (report.warn) console.error(`warning: ${report.warn}`);
  const failed = mode === "draft" ? report.status === "failed" : (report.failed ?? []).length > 0;
  if (failed) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error?.message ?? error);
  process.exitCode = 1;
});
