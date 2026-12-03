---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/5-Volume B - Skills/1-Module B1 - Skills
  Explained/1-Module_B1_-_Skills_Explained.en.txt
source_type: text
source_lines: 37
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
supplements:
  - robo-style.md#L46-L181
absorbed_at: '2026-12-03'
---

# L1 overview

- Skills are the most useful Claude Code feature, used daily, and the fastest way to feel the power of agentic coding platforms.
- A skill is a recipe card the agent keeps: a Markdown text file with a description at the top and a body of instructions followed when invoked.
- Skills live by default in the `.cloud` folder; the `/robo` skill created the slides shown, and every skill in the demo workspace was written by the agent, not by hand.
- The description is added to every request and lets the agent decide when to load the skill; the body is loaded only when the skill is invoked (the long `/robo` body is design-focused).
- Only a small snippet is preloaded per skill: name, description, and trigger phrases — not the full body — even with ~180 skills in the workspace.
- Three ways to invoke a skill: say its name, type `/` plus the name, or let Claude pick it; invoking `/robo` reads its `skill.md`, injects the whole context, and builds the slide.

# L2 detail

- `#L1-L2` — Skills are presented as the most useful Claude Code feature, used daily and the fastest way to feel agentic coding power.
- `#L3-L4` — A skill is defined as a recipe card the agent keeps: a written document it follows when it needs to do a job.
- `#L5-L6` — A skill is simply a Markdown text file with a description at the top and a body of instructions for when the skill is invoked.
- `#L7-L10` — The slides shown were created by the `/robo` skill; skills live by default in the `.cloud` folder that Claude Code creates.
- `#L11-L12` — All demo skills were agent-created; the `robo` folder's `skill.md` is the recipe card with a name and description.
- `#L13-L16` — Hovering shows the description is added to every request for the agent to decide when to load the skill; the body loads only on invocation, and `robo` is long because it is for design.
- `#L17-L22` — A test prompt for a fresh session shows preloaded memory files versus ~180 skills listed by only name, description and triggers.
- `#L23-L26` — Only the name, description, and trigger phrases are preloaded across all skills; the `/robo` example confirms it sees just the name and description.
- `#L27-L30` — Skills can be invoked three ways: saying the skill name, typing `/` and the name, or letting Claude choose based on the job.
- `#L31-L37` — Typing `/` lists commands and skills; typing `robo` invokes it, reads `skill.md`, injects the full design-system context, and builds the requested slide.
