---
name: voice-builder
description: Build or update a learning-center polish tone from a local folder of an author's articles and transcripts. Use when the user asks to extract an author's voice into prompts/tones or create a tone for the article pipeline.
metadata:
  version: 1.0.0
  license: MIT
  upstream: https://github.com/social-media-skills/skills/tree/main/skills/voice-builder
---

# Voice Builder

Turn an author's actual work into `prompts/tones/<slug>.md`, a set of voice rules the existing node polish can apply to course articles. Read the repo's **Tone registry** contract in `AGENTS.md` and the voice rules in `docs/reference/node-polish.md`.

1. **Intake.** Use the local source folder supplied by the user. Read [the samples guide](references/samples-guide.md) to inventory and extract readable text recursively. Use the provided author name, or infer it from unambiguous bylines or speaker labels. Ask for the folder or author only if it is missing and cannot be inferred. Keep source files read-only and use the supplied corpus.
2. **Analyze.** Apply [the six-layer framework](references/analysis-framework.md) to all usable material. Trace each proposed rule to specific sample passages. Weigh recurring habits across independent works more heavily than repeated copies, one-offs and transcription artifacts. When articles and transcripts materially disagree about the target voice, show the difference and ask which register to prioritize.
3. **Draft.** Write a candidate using [the tone template](references/voice-template.md). Keep operational rules for how the author addresses the reader, paces sentences, moves between ideas and explains material. Leave author anecdotes, examples, facts, source excerpts, channel hooks, sign-offs, calls to action and section templates out of the body. Match the course language and render transferable voice traits in its natural idiom.
4. **Validate.** Follow [the course paragraph test and registry checks](references/validation.md). Before publishing, confirm the candidate preserves facts and protected content in the test and loads via the same registry as polish.
5. **Register.** Write the validated candidate to `prompts/tones/<slug>.md`. Create a new tone immediately. Obtain the user's confirmation for the specific file before replacing an existing tone unless they already authorized that replacement. The registered tone is the only saved deliverable. Leave node selection to the caller.
6. **Report.** Link the tone and give its `--tone <slug>` argument. In the reply, show the short before/after test, report the evidence coverage, and name relevant gaps, unreadable files or exclusions with reasons.

If no usable author material can be read, report what is missing and stop before writing a tone. With limited evidence, draft only the supported rules and state the limits in the reply.
