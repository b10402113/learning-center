---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/11-Volume G - Agentic OS/5-Module G5 - Apps- 3 New
  Levels/5-Module_G5_-_Apps-_3_New_Levels.en.txt
source_type: text
source_lines: 73
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Apps are external applications Claude can reach plus applications you build; the three levels are (1) connecting apps, including those with no official connector, (2) mods, and (3) micro applications.
- `/search connectors` scours the internet in a deliberate order: official connector, then an open-source CLI, then the app's API, then a community MCP — because CLIs are lightest, APIs return bulky responses, and MCPs load their full capability list into every new session.
- Mods are small add-ons that change Claude Code itself (like Chrome extensions), e.g., a usage Robo bar showing weekly/5-hour limits and prompt-cache status; the same idea extends to Chrome extensions.
- `/chromify` encodes Chrome-extension best practices; RoboCapture grabs a site element's underlying code for reverse engineering, and a right-click saver sends titles/thumbnails into a database skill without leaving YouTube.
- Micro apps move recurring big jobs out of chat: Rubric Editor for reviewing cuts, an Instagram carousel reviewer, and Generations for image/video outputs; build a reusable UI component library (as in `/robo`) to avoid rebuilding and keep team output consistent, echoing Stripe VP of design Katie Dill.

# L2 detail

- `#L1-L4` — Apps defined as external applications Claude can reach and ones you build; level one is connecting apps, and the unlock is connecting apps with no official connector by having Claude find them ("search it for me").
- `#L5-L8` — `/search connectors` was used for Adobe Premiere Pro and MyFitnessPal, neither of which has an official connector.
- `#L9-L22` — The search order: official maker connector, open-source CLI, app API, community MCP; CLIs are lightest because Claude runs one short command; APIs are heavier because responses are long; MCPs are heaviest because every session preloads each MCP's full capability list, so keep MCPs light.
- `#L23-L32` — Level two, mods: small Chrome-extension-like add-ons that change Claude Code's look and behavior; the usage Robo bar shows weekly and 5-hour limits plus prompt-cache info; more mods are covered in a linked video.
- `#L33-L47` — Mods need not be limited to Claude Code; Chrome extensions are the browser equivalent; `/chromify` holds extension best practices; RoboCapture grabs the underlying code of liked site elements; a right-click saver stores YouTube titles/thumbnails into a database skill; extensions run as code and cost no tokens; load them via Chrome developer mode.
- `#L48-L60` — Level three, micro applications for routine big jobs: once a task recurs (e.g., reviewing a full agent-cut video), a chat may not be the best interface; the author's work has moved into local apps — Rubric Editor for clip-level review/comments, a carousel reviewer for Instagram, and Generations for generated images/videos via a direct model connection.
- `#L61-L70` — Build a reusable UI component library, as in `/robo`, so Claude picks pre-built components instead of spending tokens recreating them; this also keeps teammates' apps consistent; Stripe's VP of design Katie Dill described a similar employee/agent UI library for cost efficiency and unified branding.
- `#L71-L73` — ARMS recap: this completes Apps, Routines, Memory, Skills; the companion guide below collects the prompts and resources, and the video closes with a subscribe prompt.
