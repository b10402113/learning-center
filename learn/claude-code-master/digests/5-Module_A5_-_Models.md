---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/3-Volume A - Setup and Fundamentals/5-Module A5 -
  Models/5-Module_A5_-_Models.en.txt
source_type: text
source_lines: 29
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Anthropic used to have three models (Haiku, Sonnet, Opus) and has launched a fourth tier, Fable; the model can be switched freely in the command menu.
- Haiku is the least token-intensive/costly and least powerful; moving to Sonnet, Opus and Fable increases both capability and cost.
- Recommendation: on Pro, default to Sonnet to avoid rate limits; on Max, default to Opus. Try Haiku for very simple tasks if hitting limits.
- The author personally defaults to Opus but is testing Fable, and almost never uses Haiku as a default; there is no single right answer.
- Example pricing per million tokens: Fable is $10 per 1M input tokens and roughly twice Opus; Opus is ~60% more than Sonnet, which is 3x Haiku; output tokens are pricier than input.
- Subscription plans are heavily subsidized, so you do not pay these token prices directly; API prices apply to building apps outside Claude Code or to usage credits after hitting a limit.

# L2 detail

- `#L1-L6` — Four model tiers (Haiku, Sonnet, Opus, Fable), the switch menu, and cost/capability ordering.
- `#L7-L12` — Recommendations by plan (Pro→Sonnet, Max→Opus), the author's Opus default and Fable trial, and using Haiku for simple tasks when rate-limited.
- `#L13-L20` — Per-million-token pricing, input vs output token definitions, and relative costs (Fable 2x Opus, Opus ~60% over Sonnet, Sonnet 3x Haiku).
- `#L21-L29` — Subsidized subscriptions vs API pricing, usage credits under settings, and the caveat that credits are charged at API prices.
