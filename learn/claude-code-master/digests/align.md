---
source: >-
  sources/claude-code-master/20261203/supplement/The Claude Code
  Masterclass/5-Volume B - Skills/2-Module B2 - Creating Good
  Skills/resources/align
source_type: codebase
source_lines: 160
language: Markdown
file_count: 3
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- A tiny "friction-on-purpose" skill (`align`) that makes the agent stop and ask a handful of numbered questions to lock direction before spending effort.
- The course uses it as the model of a well-scoped skill: one job, a capped process (≤5 questions, one round only), and a clear "do not trigger on your own" boundary.
- Install is "copy `.claude/skills/align/` into your project"; use is `/align` or `/align [task]`.

# L2 detail

- `#L1-L38` — README.md — what the skill is, what's inside, install steps, usage (`/align` alone vs `/align [task]`), and why it works (≤5 load-bearing questions, at least one, one round, priority order scope > format > audience > constraints > nice-to-haves); CC BY 4.0.
- `#L39-L141` — .claude/skills/align/SKILL.md — the skill body: frontmatter name/description/triggers; when to use and the "do not invoke silently" rule; the four-step process (identify target, generate ≤5 numbered questions with A/B/C options, wait one round, restate and proceed); what NOT to do; single-task scope; a worked launch-email example.
- `#L142-L160` — LICENSE — CC BY 4.0 terms for reuse with attribution.
