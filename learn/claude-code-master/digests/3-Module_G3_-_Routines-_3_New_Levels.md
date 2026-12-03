---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/11-Volume G - Agentic OS/3-Module G3 - Routines- 3 New
  Levels/3-Module_G3_-_Routines-_3_New_Levels.en.txt
source_type: text
source_lines: 49
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Routines are tasks Claude runs on a schedule; the three levels are (1) active vs. passive routines, (2) capped routines, and (3) a routine that suggests new routines.
- Active routines produce an output to review (e.g., a daily inbox digest delivered over Telegram); passive routines stay quiet and only ping you when something is worth flagging (e.g., a weekly brand watch scanning for unapproved use of the RoboNuggets brand).
- Unchecked active routines do not scale: 50 routines would mean 50 outputs to review weekly or daily, so passive routines should be the default for most checks.
- Capping controls cost: a routine tab sorted by weekly tokens exposes the expensive ones, and asking Claude to cap a spend, e.g., from 18 million tokens / $10 per week down to $4, trims the fat.
- A meta-routine runs every Friday morning, reviews sessions for repeated manual jobs, and proposes new routines through the localhost "Rubric Recos" micro app, which supports cart, checkout, and copy-to-agent.

# L2 detail

- `#L1-L6` — Routines defined as scheduled Claude tasks; level one is the active vs. passive distinction, with active routines producing reviewable output and passive routines only interrupting when something worth flagging appears.
- `#L7-L10` — Active example: a daily inbox digest reads email and sends a digest over Telegram; it is active because it always hands back an output.
- `#L11-L18` — Passive example: a weekly "brand watch" checks the internet for sites/domains using the RoboNuggets brand without approval and alerts only on a hit; the warning is that 50 always-output routines create 50 things to review.
- `#L19-L23` — Creative passive routines: a scout for relevant domain names/TLDs that pings when a good one is available, and machine maintenance that flags old files or slowing applications; this ends level one and introduces capped routines.
- `#L24-L36` — Level two, capped routines: every scheduled task costs plan usage or API credits and expensive ones get lost; a routine tab shows weekly tasks sorted by token spend, and you ask Claude to optimize — e.g., cap a routine from 18 million tokens or $10/week to $4/week.
- `#L37-L49` — Level three, a routine that suggests routines: best routines are hand-done jobs you fail to notice repeating; a Friday-morning task reviews past sessions and proposes routines in the browser-based, localhost Rubric Recos app, where the author adds ideas to a cart, checks out, and sends the list to Claude, closing a weekly self-improvement cycle.
