---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/7-Volume D - Routines/4-Tip - Model use to save
  tokens/4-Tip_-_Model_use_to_save_tokens.en.txt
source_type: text
source_lines: 5
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Because routines run on a regular schedule, be mindful of which model they use to save tokens.
- For a lightweight routine such as a daily reminder, edit the routine and change the model from the default (usually Opus, the most expensive) to Haiku, Anthropic's cheapest model.
- Clicking save goes a long way toward saving tokens and avoiding hitting usage limits early as more routines are added.

# L2 detail

- `#L1-L5` — Scheduled routines warrant model care: for a simple daily reminder, edit the routine and switch from the default Opus (most expensive) to Haiku (cheapest Anthropic model), then save to save tokens and avoid early usage limits.
