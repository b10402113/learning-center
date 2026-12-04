#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import {
  hasArticleBody,
  markNodeWritten,
  normalizeArticleText,
  readNode,
  selectSteps,
} from "../src/article.mjs";
import {
  articleHash,
  jobFiles,
  polishedRecordPath,
  prepareFile,
  readJson,
} from "../src/article-agent-bridge.mjs";
import { runChecks } from "./verify.mjs";
import { resolveTextModel } from "../src/llm.mjs";
import { unprovenancedBlocks } from "../src/provenance.mjs";
import { setStepAttribution, setStepTitle } from "./set-step-title.mjs";

function stepAssetsDir(root, { subject, node, step }) {
  return join(root, "learn", subject, "nodes", node, `${step}-assets`);
}

function clearStepImages(root, ids) {
  const dir = stepAssetsDir(root, ids);
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    if (/^image-\d+\.webp$/i.test(name)) rmSync(join(dir, name), { force: true });
  }
}

export async function publishArticles({ root, subject, node: nodeId, step = null, force = false }) {
  const node = readNode(root, subject, nodeId);
  const entries = selectSteps(node, step);
  const prepared = new Set(readJson(prepareFile(root, subject, nodeId))?.steps ?? []);
  const stateFile = join(root, "learn", subject, "output", nodeId, "polish-state.json");
  const state = readJson(stateFile) ?? (existsSync(stateFile) ? { status: "failed", run: stateFile } : null);
  if (state && (state.status !== "completed" || !Array.isArray(state.steps))) {
    return { mode: "publish", subject, node: nodeId,
      steps: entries.map(entry => ({ id: entry.id, status: "failed", error: `node polish is ${state.status}; inspect ${state.run}/report.json and rerun polish` })),
      verify: { pass: false, failures: ["node polish has not completed successfully"] } };
  }
  const results = [];
  for (const entry of entries) {
    const files = jobFiles(root, { subject, node: nodeId, step: entry.id });
    const target = join(root, "learn", subject, "nodes", nodeId, `${entry.id}.md`);
    const shown = relative(root, target);
    if (!force && !prepared.has(entry.id)) {
      results.push({ id: entry.id, title: entry.title ?? entry.id, status: "not-prepared", path: shown });
      continue;
    }
    if (!existsSync(files.polish)) {
      results.push({
        id: entry.id,
        title: entry.title ?? entry.id,
        status: "failed",
        path: shown,
        error: "no polished article; run compose, mark, and polish first",
      });
      continue;
    }
    const article = readFileSync(files.polish, "utf8");
    if (!article.trim()) {
      results.push({ id: entry.id, title: entry.title ?? entry.id, status: "failed", path: shown, error: "polished article is empty" });
      continue;
    }
    const body = normalizeArticleText(article, entry.title ?? null);
    if (!hasArticleBody(body)) {
      results.push({ id: entry.id, title: entry.title ?? entry.id, status: "failed", path: shown, error: "polished article has no body" });
      continue;
    }
    const unprovenanced = unprovenancedBlocks(body);
    if (unprovenanced.length > 0) {
      results.push({
        id: entry.id,
        title: entry.title ?? entry.id,
        status: "failed",
        path: shown,
        error: `${unprovenanced.length} fenced code block(s) in polish.md have no provenance comment (line ${unprovenanced
          .map((block) => block.line)
          .join(", ")}); add <!-- source: sources/...#Lx-Ly --> or <!-- derived --> above each block`,
      });
      continue;
    }
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, body);
    const compose = readJson(files.compose);
    const polish = readJson(files.polishMeta);
    setStepAttribution({
      root,
      subject,
      node: nodeId,
      step: entry.id,
      author: compose?.model || resolveTextModel(),
      polish: polish?.article_sha256 === articleHash(article) && polish.model ? polish : null,
    });
    if (!entry.title) {
      const title = body.split("\n").find((line) => line.trim() !== "")?.replace(/^#\s+/, "").trim();
      if (title) setStepTitle({ root, subject, node: nodeId, step: entry.id, title });
    }
    // A forced rewrite invalidates the figures and stage artifacts from the
    // previous run. Clear them only after the new article is safely written, so
    // a failed publish leaves the old state intact.
    if (force) {
      clearStepImages(root, { subject, node: nodeId, step: entry.id });
      rmSync(files.humanized, { force: true });
      rmSync(files.humanizedPlan, { force: true });
      rmSync(polishedRecordPath(root, { subject, node: nodeId, step: entry.id }), { force: true });
      rmSync(join(root, "learn", subject, "nodes", nodeId, `${entry.id}.quiz.json`), { force: true });
    }
    results.push({ id: entry.id, title: entry.title ?? entry.id, status: "published", path: shown });
  }

  markNodeWritten(node, subject, nodeId, root);
  const verify = runChecks({ root, subject, node: nodeId });
  return {
    mode: "publish",
    subject,
    node: nodeId,
    steps: results,
    verify: { pass: verify.pass, failures: verify.failures },
  };
}

const usage = `Usage:
  node scripts/publish-article.mjs --subject <s> --node <n> [--step <id>] [--force] [--root <dir>]

Copies each prepared step's polish.md back into learn/, keeps the <!--image:N-->
markers, normalizes the H1, marks the node written, and runs verify. With --force,
a successful write also removes the step's stale image-N files (the markers are
rendered later) and its humanized stage files.`;

async function main() {
  const { values } = parseArgs({
    args: process.argv.slice(2),
    options: {
      subject: { type: "string" },
      node: { type: "string" },
      step: { type: "string" },
      force: { type: "boolean", default: false },
      root: { type: "string" },
      help: { type: "boolean", default: false },
    },
  });
  if (values.help) {
    console.log(usage);
    return;
  }
  for (const key of ["subject", "node"]) {
    if (!values[key]) throw new Error(`--${key} is required\n\n${usage}`);
  }
  const report = await publishArticles({
    root: resolve(values.root || process.cwd()),
    subject: values.subject,
    node: values.node,
    step: values.step || null,
    force: values.force,
  });
  console.log(JSON.stringify(report, null, 2));
  if (!report.verify.pass) process.exitCode = 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error?.message ?? error);
    process.exitCode = 1;
  });
}
