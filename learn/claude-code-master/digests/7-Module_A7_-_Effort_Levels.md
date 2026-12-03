---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/3-Volume A - Setup and Fundamentals/7-Module A7 - Effort
  Levels/7-Module_A7_-_Effort_Levels.en.txt
source_type: text
source_lines: 43
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Effort levels live in the command menu under model: low, medium, high, extra high, max, and ultra code — six levels.
- Effort means how hard Claude thinks before acting, implemented as the reasoning token budget for planning and tool use; higher effort is slower and costlier but more likely to be sharper.
- Among low through max the difference is simply a larger or smaller reasoning token budget; Anthropic does not publish exact budgets, so the default is a matter of taste.
- Developers often default to extra high or max for deep work; for knowledge work, mid or high is usually enough.
- Demo: low effort finished while max was still building; low thought 1–2 seconds at a time vs max ~5 seconds, and low consumed 20,000 tokens vs max 27,000 (~35–40% more).
- Higher effort does not automatically improve results — low and max designs looked similar — so effort mainly buys consideration, not guaranteed quality.
- Ultra code, the sixth level, spawns a fleet of parallel agents that cross-check each other and consumes the most tokens; the author advises mid as a default and stepping up only when needed.

# L2 detail

- `#L1-L11` — The six effort levels, the definition of effort (thinking before acting), and how it maps to the reasoning token budget.
- `#L12-L16` — Low-to-max as token-budget differences, unpublished exact numbers, and typical defaults for developers vs knowledge workers.
- `#L17-L23` — Low vs max demo: completion timing and per-step thinking time (1–2s vs ~5s).
- `#L24-L35` — Effort does not guarantee better design, token comparison (20,000 vs 27,000, ~35–40% more), and mid/high being sufficient for knowledge work.
- `#L36-L43` — Ultra code spawning parallel self-checking agents, its high token cost, and the advice to default to mid and adjust upward.
