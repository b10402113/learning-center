# Node polish protocol

The active article pipeline uses **single-pass polish** with one complete editing call per batch. It combines continuity, terminology, voice, natural Taiwanese prose and Markdown readability. Size splitting and structural repairs can add calls.

## Inputs and voice

`prepare` writes material pointers. Publishers curate the sources, run compose, write a 1–5 item image plan, then run mark. Node polish reads those marked `original.md` files and the plans. Only prepared steps are editable; published neighbours are read-only context.

`tone: <slug>` loads `prompts/tones/<slug>.md`. If `prompts/examples/<slug>.md` exists, it is included as a frozen voice example: rhythm and explanation only, never new facts. Gary's example is frozen from `trust-ladder-and-sandbox/trust-ladder-and-afk.md`.

Polish may reorganize paragraphs inside one step to explain the material clearly. It preserves all facts, conditions, examples and course coverage. H1, code (including inline commands), provenance, formulas, image markers/lines, quizzes and link targets stay protected and retain their order; factual numeric values are checked and reported but not hard-failed. Legacy image-plan `anchor` prose is not protected; a successful node polish removes these obsolete fields from the plans.

## Readability

Use sentence lengths and breaks that fit the meaning and sound natural in Taiwanese Mandarin. Use selective **bold** for key judgments and conditions. Use Markdown tables for comparisons and lookups with shared columns, numbered lists for ordered steps, and descriptive subheadings to break up longer explanations. Pick the format that makes the material easier to scan while preserving the substance and protected structures.

## Validation and repair

- A structurally damaged step receives at most one repair using the same node prompt, tone and voice example, starting from the original.
- Numeric drift (a digit value the polish dropped or added) is reported as `numberWarnings` for editorial review. Structural validation determines whether a step needs repair.
- Unrepaired structural damage marks the node failed. No candidate or plan is replaced for that node; publish is blocked by `output/<node>/polish-state.json`, including with `--force`. Other nodes continue. Existing published articles remain intact.
- Successful editing writes each `polish.md`, updates the image plan and node title, and invalidates changed articles' quizzes. `publish` then writes the step articles and verifies them.

## Debug records

Every executed node polish creates a distinct ignored directory:

```text
learn/<subject>/output/<node>/polish-runs/<timestamp>-<unique>/
  node.md, tone.md, example.md
  input/<step>.md, input/<step>.plan.json
  polish-<unique>/
    request.json
    attempt-1.request.json
    attempt-1.response.txt (or .json for injected test clients)
    attempt-1.status.json, attempt-1.error.json (when applicable)
    output.md, manifest.json, validation.json
  repair-<unique>/...                 # only when needed
  output/<step>.md, output/<step>.plan.json
  report.json
```

The request contains actual system/user messages, model and generation parameters. Manifests retain usage, attempt count, timing and errors. HTTP retries retain separate responses. Authorization headers and environment files are not recorded. Later runs do not overwrite earlier directories. `prepare --force` and successful publish keep these histories; explicit reset-nodes still deletes generated output.

The report exposes `passes: 1`, `run`, actual `textRequests`, batches, attempts, per-step warnings and failures. `humanize: false` is a compatibility result meaning there is no automatic second call. Legacy node `humanize` metadata and prepare `--humanize`/`--no-humanize` flags have no effect and do not regenerate prose; the CLI warns for these deprecated flags. `--skip-humanize` remains removed.

## Comparison experiment

`node scripts/polish-article.mjs node --subject <s> --node <n> --force --compare-humanize` explicitly adds the old humanizer rewrite for comparison. Requests and per-step outputs are saved under that run's `comparison-*` and `comparison/` paths. The comparison never replaces `polish.md`, plans or published articles. Its failures are reported separately. The normal article and batch commands do not pass this option.

The comparison reports sentences over 30 units, counting each Han character and English word as one unit. Sentence length in the main polish is an editorial judgment.

`--copy` makes no model call and copies originals unchanged, with a warning that readability and tone were not applied. Legacy `draft` and `run` repair modes retain their existing behavior; use `node` for the shared voice and readability rules.
