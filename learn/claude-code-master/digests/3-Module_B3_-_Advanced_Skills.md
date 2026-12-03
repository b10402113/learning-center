---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/5-Volume B - Skills/3-Module B3 - Advanced
  Skills/3-Module_B3_-_Advanced_Skills.en.txt
source_type: text
source_lines: 31
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
supplements:
  - robo-style.md#L46-L181
  - align.md#L39-L141
absorbed_at: '2026-12-03'
---

# L1 overview

- A skill is not only a Markdown file: simple skills can be two or three lines, but complex skills can bundle scripts, references, and other files.
- The `{slash} last 30 days` skill extracts information over the past 30 days across eight different sources, and its folder holds the instruction Markdown plus scripts to scrape sources and references for the brief.
- Skills are richer than a single file: the `Robo` skill folder contains a `brandbook.html` that acts as a reference for the slide and web design style.
- Artifacts should come about naturally; Claude Code can add an invocation line for an artifact such as the brandbook so it serves as a good visual-style reference.
- Skills can call other skills: the Robo skill can be edited to always invoke the `align` skill so clarifying questions come first, useful because designs and slides are token-intensive.
- The agent thinks through the problem and edits the relevant skill in real time, adding a "step zero": before any Robo work, always invoke the align skill directly.

# L2 detail

- `#L1-L2` — A skill is more than a Markdown file; simple skills can be two or three lines while complex tasks may need more than one file.
- `#L3-L4` — The `{slash} last 30 days` skill extracts the past 30 days of information across eight different sources.
- `#L5-L8` — The `last 30 days` folder has the instruction Markdown plus scripts to scrape sources and references for what the brief should look like.
- `#L9-L12` — Safe installation is covered next module; skills can be richer than Markdown, and the Robo skill folder contains a `brandbook.html`.
- `#L13-L16` — The brandbook is a reference for slide and web design style; let assets and artifacts come about naturally as the skill is built.
- `#L17-L20` — You don't need to read skills top to bottom; an invocation line for the brandbook was added automatically, and skills can call other skills.
- `#L21-L24` — Tweak Robo so it always uses the `align` skill for clarifying questions first, which matters because designs and slides are token-intensive.
- `#L25-L28` — The agent thinks and edits in real time; treat it as a verbose employee — as the manager you care about the final output, not every step of thought.
- `#L29-L31` — A "step zero" is added: before any Robo work, always invoke the align skill directly so its prompt flows naturally into the session.
