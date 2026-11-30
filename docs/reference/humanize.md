# Humanize pass

The "remove AI flavor" step is no longer a separate pipeline phase. It is the
**second pass** of the node polish that `/article` (and `/batch-nodes`) run.

## What runs

`scripts/polish-article.mjs node` sends the whole node through the text model
twice:

- **Pass 1** — continuity, de-duplication, shared terminology, plan polish, tone.
  It is the node polish described in AGENTS.md under "Article, humanize, and
  image generation".
- **Pass 2 (humanize)** — reads `.opencode/skills/zh-tw-humanizer/SKILL.md`,
  appends it to the `prompts/humanize-node.txt` system prompt, and rewrites the
  pass-1 articles in the embedded mode for a technical/teaching doc at light
  intensity. When the node has a `tone`, that voice calibrates the result but
  never overrides a hard guard.

Pass 2 only writes `polish.md`. It never touches the image plan. A changed
article drops its `<step>.quiz.json`.

## Turning it off

`humanize` is a node setting. Absent means **on**. `humanize: false` turns pass 2
off.

- `article-cli prepare --no-humanize` writes `humanize: false`.
- `article-cli prepare --humanize` removes it.
- Omitting both keeps the current value.
- The old `--skip-humanize` flag is gone; passing it fails fast with a pointer
  to `--no-humanize`. There is no separate Humanize phase to skip any more.

Tone and humanize share the same node state rules:

- A written node is skipped unless `--force`.
- A partly written node whose setting is unchanged only prepares the missing
  steps.
- A partly written node whose tone **or** humanize changes regenerates every
  step so one node never mixes settings.
- `--skip-polish` copies the original unchanged, so neither the tone nor the
  humanize pass is applied; prepare and the node polish warn.

## Failure handling

Pass 2 batches by the same character ceiling as pass 1. A step whose reply fails
validation is rescued once with a single-step call; if that also fails the
pass-1 prose is kept and the step is reported `humanizeFallback: true`, so a
half-edited file is never written. If the humanizer guide is missing, pass 2 is
skipped and the report carries `humanizeSkippedReason`.

## Precedence

```text
hard guards (H1, code, provenance, markers, image lines, links, quiz,
facts/numbers/quotes, no new content, no moved paragraphs)
  > tone voice
  > humanize style
  > neutral editing
```

## Legacy repair

`scripts/humanize-article.mjs` (`prepare` / `apply`) is **legacy**. It is no
longer called by any pipeline and exists only to repair an already-published
article by hand. Its usage string says so.
