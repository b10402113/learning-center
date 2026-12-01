---
name: polish-article
disable-model-invocation: true
description: 對整個 node 做單輪潤稿：連貫、去重、語氣、短句與去 AI 味一起完成，保留完整除錯紀錄；run/draft 是舊版修復模式。
---

Use `/polish-article node <subject>/<node> [--step <id> ...] [--copy] [--force]` for the shared article/batch flow. Read `docs/reference/node-polish.md` before executing it. No subagent is needed.

```bash
node scripts/polish-article.mjs node --subject <subject> --node <node> [--step <id> ...] [--copy] [--force] [--max-chars <n>] [--context-off]
```

It performs single-pass polish, one model call per batch. Only steps with originals and plans are editable; published neighbours are read-only. Existing candidates are skipped unless forced. The prompt permits reordering explanations within a step, while protecting code, H1, provenance, formulas, figures and links.

Only structural failures trigger one repair with the same tone, example and prompt. Long sentences are warnings only and never trigger another editing call. Structural failure blocks the node from publishing; successful candidate files and plans are committed only when all editable steps pass. Never publish copied-through originals as an error fallback.

Inspect `failed`, `warnings`, `attempts`, `passes: 1` and `run`. Requests, raw responses, snapshots, validation and results live under `output/<node>/polish-runs/<run>/report.json` and adjacent files. Surface this path and warnings. `--copy` calls no model and reports that editing/tone were skipped.

`--compare-humanize` is an explicit experiment. It saves the old second rewrite separately in the run directory; never use it in normal article/batch generation, and never replace the candidate with its comparison output. Legacy `humanize` metadata does not enable it.

Legacy repairs retain their original behavior:

```bash
node scripts/polish-article.mjs run --subject <subject> --node <node> [--step <id>] [--force] [--max-parallel <n>] [--instruction <text>]
node scripts/polish-article.mjs draft --subject <subject> --node <node> --step <id> [--copy]
```

`run` edits published steps individually, using hashes to skip unchanged content. It is neutral and warns when a node has a tone. Use `node` for the shared voice and readability rules. Finish with verify and a per-step outcome report.
