# Validate the tone

## Try it on a course paragraph

1. Pick a short, self-contained course paragraph on a topic outside the corpus. Use its original as the baseline. Rewrite it using only the candidate's rule body and the repo's polish rules for guidance.
2. Check which relevant voice choices are visible. Compare the rewrite with the baseline for facts, terminology, conditions, numbers and protected Markdown. Refine any rule that caused content drift or proved too vague, and retry the paragraph.
3. Present the baseline and revised paragraph in the reply, with a brief note on what changed. Keep the test out of the tone registry and course files.

## Check registry compatibility

From the repo root, use the helpers exported by `src/tone.mjs`.

1. Check that `validateToneText(slug, candidateText)` returns no issues and that `parseTone(candidateText).body.trim()` contains the final rules.
2. Validate against the current registry before writing. In a temporary root, copy `prompts/tones` and place the candidate there under its target filename. Check that `readToneRegistry(tempRoot)` reports no issues or collisions involving the candidate. Check that `resolveToneName(tempRoot, name)` returns the candidate slug for its slug and every alias, and that `loadToneRule(tempRoot, slug)` returns the rule body. Reserve `none` for clearing a tone via `--tone none`.
3. After registration, repeat the slug, alias and body checks against the workspace root. Correct any conflict before reporting the tone as ready.
