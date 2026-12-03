---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/10-Volume F - Taste and Design/5-Module F5 -
  -tweak/5-Module_F5_-_-tweak.en.txt
source_type: text
source_lines: 31
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Module F5 addresses tweaking a final design: sending every small visual change as a chat prompt is token-heavy and unreliable because agents don't grasp visual taste.
- The `/tweak` skill injects an in-page slider panel (request at least 15 sliders) to drag-adjust text size, label size, and more, with slider count adjustable for complex builds.
- It adds inline edit mode (click text to rewrite, e.g. "FAQ, the questions everyone actually asks," "honest pricing upfront") and a remove button to delete elements (e.g. FAQ question four or six).
- "Copy all" copies a prompt that bakes every slider, text, and removal change back into the final front-end design in seconds.
- Principle: for late-stage visual tweaking, use `/tweak` instead of repeated prompts.

# L2 detail

- `#L1-L5` — Real client builds need exact wording and element removal; chat-based agentic platforms force prompts for every small line or size change, which is wasteful.
- `#L6-L10` — Prompting all feedback is token-heavy and agents often don't know visual taste; solution is the `/tweak` skill.
- `#L11-L16` — Request a `/tweak` panel with at least 15 sliders; drag to resize text and labels, and add more/specific sliders for complex builds.
- `#L17-L20` — Play with sliders to reach the desired look; edit mode lets you click and rewrite text in place (e.g. start a heading with "FAQ").
- `#L21-L25` — Change copy directly on the page (e.g. "honest metrics" to "honest pricing upfront"); the remove button lets you point at and delete elements like FAQ questions four and six.
- `#L26-L31` — "Copy all" copies a prompt to bake all changes; the final design reflects larger text and the new headline, avoiding repeated prompts for visual taste.
