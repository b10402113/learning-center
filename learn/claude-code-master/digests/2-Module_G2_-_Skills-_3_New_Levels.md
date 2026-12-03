---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/11-Volume G - Agentic OS/2-Module G2 - Skills- 3 New
  Levels/2-Module_G2_-_Skills-_3_New_Levels.en.txt
source_type: text
source_lines: 113
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Skills are saved instructions Claude follows when called; the three levels are (1) knowing your skill types, (2) model routing each skill to the right model to save money/time, and (3) designing skills that self-improve.
- Three skill types: database skills hold knowledge (e.g., `/tone` for voice, `/thumb` for thumbnail references) and risk overfitting, countered by mandatory wildcards such as 8 reference-based titles plus 2 wildcards, with a `/wildcard` shortcut; artifact skills produce HTML-based deliverables (e.g., `/robo`, a design system tied to an HTML brand book) with an artifacts inbox; self-triggered skills run outside chat, enabled by `claude -p` (Claude-Hyphen-P) sending a background prompt.
- Model routing: cheap/clear-cut skills run on Haiku (e.g., `/grammar`), and the classification model Jeff routes prompts at up to 200x faster and 400x cheaper than frontier models; the author's workspace logged 4,451 routings at 0.6 seconds each for 18 cents total, with 4 in 10 sent to Haiku.
- Self-improving skills: the Rubric Editor captures timestamped, located comments; a toggle appends instructions so feedback also teaches `/cut` and `/animate`, a simple form of reinforcement learning.

# L2 detail

- `#L1-L3` — Skills defined as saved instructions; level one is knowing the skill types, which vary by work but can be organized into recurring patterns.
- `#L4-L16` — Database skills: skills as knowledge holders, illustrated by `/tone` storing the author's writing principles and examples, and `/thumb` storing thumbnail references and file paths with a visual artifact; use one when you repeatedly produce or reference the same output type.
- `#L17-L26` — Overfitting risk: references can stop the agent from producing fresh ideas; fix with default wildcards, e.g., 8 titles from references plus 2 wildcards, and later promote good wildcards into the database.
- `#L27-L35` — Wildcard examples for thumbnails and video animation styles, plus a dedicated `/wildcard` shortcut skill that defines what "generate wildcards" means for other skills.
- `#L36-L54` — Artifact skills: chat is a poor fit for infographics, slide decks, and PDFs, so build them as HTML; `/robo` is both artifact skill and design system, uses an HTML brand book for colors/fonts, avoids "vibe coded sloppy looks," and an artifacts inbox makes old outputs searchable without spending tokens.
- `#L55-L68` — Self-triggered skills: `/cleanup` runs when the machine slows from temporary files; you can choose model and effort; Claude-Hyphen-P (`claude -p`) triggers a skill with a background prompt, and the skill returns a short report.
- `#L69-L90` — Level two, model routing: beginners forget skills and run them on over-powered models; `/grammar` only checks spelling so it runs on Haiku; Jeff is a fast classification model that decides routing, cited at 200x faster and 400x cheaper, with 4,451 routings at 0.6s and 18 cents total, 4 in 10 to Haiku.
- `#L91-L96` — A dashboard of top-used skills exposes token drain; `/anime` is the author's heaviest skill because video generation is token-intensive, so such lists reveal what to optimize.
- `#L97-L113` — Level three, self-improving skills: the Rubric Editor collects timestamped, located comments; copying them and sending them to Claude, with a toggle teaching `/cut` and `/animate`, makes each feedback loop improve the skills, described as a simple version of the reinforcement learning top labs use.
