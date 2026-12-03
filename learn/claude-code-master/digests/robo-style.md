---
source: >-
  sources/claude-code-master/20261203/supplement/The Claude Code
  Masterclass/5-Volume B - Skills/1-Module B1 - Skills
  Explained/resources/robo-style
source_type: codebase
source_lines: 558
language: Markdown
file_count: 4
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- A drop-in design skill (`robo`) that teaches an agent one locked visual style: static, printed, infographic-heavy design using dot-matrix halftone art, a paper-white/black/orange palette, and only two fonts (Outfit + Doto).
- Ships as a self-documenting example the course uses to show what a "good skill" looks like: a tight trigger description, one file that is the whole style, and a brand book rendered in its own style.
- Install is "copy `.claude/skills/robo/` into your project"; use is `/robo` or natural language ("make this in robo style").

# L2 detail

- `#L1-L45` — README.md — what the skill is, what's inside, install steps into `.claude/skills/`, usage phrases, and the locked palette / two-font / dot-matrix promise; CC BY 4.0.
- `#L46-L181` — .claude/skills/robo/SKILL.md — the whole style: frontmatter name/description/triggers; locked color table and "orange discipline"; Outfit + Doto typography rules and import block; the `halftone()`/`pn()`/`inPoly()` canvas engine; eight shape recipes (sphere, hexagon, arrow, bars, wave, sunburst, hourglass, mountain); card and pixel-sprite icon specs; canvas gotchas; arrow/connector rule; what the style is NOT.
- `#L182-L539` — .claude/skills/robo/brand-book.html — the style documenting itself in its own style: color swatches, type ramp with locked weights, dot-matrix principles, live shape-recipe thumbnails, card + icon examples, and layout rules; the reference an agent matches against when building.
- `#L540-L558` — LICENSE — CC BY 4.0 terms for reuse with attribution.
