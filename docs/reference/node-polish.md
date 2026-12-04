# Node polish protocol

The active article pipeline uses **single-pass polish** with one complete editing call per batch. It combines continuity, terminology, voice, natural Taiwanese prose and Markdown readability. Size splitting and structural repairs can add calls.

## Inputs and voice

`prepare` writes material pointers. Publishers curate the sources, run compose, write a 1–5 item image plan, then run mark. Node polish reads those marked `original.md` files and the plans. Only prepared steps are editable; published neighbours are read-only context.

`tone: <slug>` loads `prompts/tones/<slug>.md`. If `prompts/examples/<slug>.md` exists, it is included as a frozen voice example: rhythm and explanation only, never new facts. Gary's example is frozen from `trust-ladder-and-sandbox/trust-ladder-and-afk.md`.

Polish may reorganize paragraphs inside one step to explain the material clearly. It preserves all facts, conditions, examples and course coverage. H1, code (including inline commands), provenance, formulas, image markers/lines, quizzes and link targets stay protected and retain their order; factual numeric values are checked and reported but not hard-failed. Legacy image-plan `anchor` prose is not protected; a successful node polish removes these obsolete fields from the plans.

## Readability

Remove formulaic phrasing and translationese in the same editing call. Use the selected voice and the surrounding prose to guide those edits.

Use sentence lengths and breaks that fit the meaning and sound natural in Taiwanese Mandarin. Use selective **bold** for key judgments and conditions. Use Markdown tables for comparisons and lookups with shared columns, numbered lists for ordered steps, and descriptive subheadings to break up longer explanations. Pick the format that makes the material easier to scan while preserving the substance and protected structures.

## Validation and repair

- A structurally damaged step receives at most one repair using the same node prompt, tone and voice example, starting from the original.
- Numeric drift (a digit value the polish dropped or added) is reported as `numberWarnings` for editorial review. Structural validation determines whether a step needs repair.
- Unrepaired structural damage marks the node failed. No candidate or plan is replaced for that node; publish is blocked by `output/<node>/polish-state.json`, including with `--force`. Other nodes continue. Existing published articles remain intact.
- Successful editing writes each `polish.md`, updates the image plan and node title, and invalidates changed articles' quizzes. `publish` then writes the step articles and verifies them.
- `polish-meta.json` records the model, applied tone, and article hash for each edited step. Publish uses the matching record to write the step's attribution. Copy mode clears the record.

`--copy` copies originals unchanged and warns that readability and tone were not applied. Use `node` for the shared voice and readability rules. Legacy `draft` and `run` remain available for polish repairs.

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

The report exposes `passes: 1`, `run`, actual `textRequests`, batches, attempts, per-step warnings and failures. The `humanize: false` field is retained for compatibility. Prepare accepts deprecated `--humanize` and `--no-humanize` flags as no-ops and prints a warning. Legacy node `humanize` metadata is ignored.
