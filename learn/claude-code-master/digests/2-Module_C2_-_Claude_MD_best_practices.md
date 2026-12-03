---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/6-Volume C - Memory/2-Module C2 - Claude MD best
  practices/2-Module_C2_-_Claude_MD_best_practices.en.txt
source_type: text
source_lines: 39
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- `CLAUDE.md` is the employee handbook read at the start of every session and turned into instructions for the agent.
- A good `CLAUDE.md` does four things well: identity, goals, rules, and a workspace map.
- Identity need only be a few lines (e.g. an agent named "Robo" with a chief-of-staff role plus a vibe line).
- Rules cover how the agent acts and what not to touch (e.g. avoid em dashes, plain non-technical English, seek approval before paid model calls); when a rule is missing, ask Claude to edit its own `CLAUDE.md`.
- The workspace map lists business domains (content, community, product development, design, operations) and where projects live, so Claude can navigate instead of getting lost.

# L2 detail

- `#L1-L4` — `CLAUDE.md` is the employee handbook; it is likely already present, and it is read and turned into agent instructions every time you open a new chat session.
- `#L5-L10` — The four purposes: identity (who the agent is and who you are) and goals (what you want it to remember each time); an example identity is three lines, an optional agent name ("Robo"), a chief-of-staff role, and a vibe line.
- `#L11-L18` — Goals need not be detailed; Claude just needs to know what you are trying to achieve so it can advise toward the end in mind, e.g. a conversation filter asking whether each suggestion moves the needle toward those goals.
- `#L19-L26` — Rules are the real employee-handbook part: how to act, behave, and what not to touch; example writing rules avoid em dashes and use plain non-technical English, and approval rules require consent before invoking paid generative models; how you use Claude Code dictates your rules.
- `#L27-L30` — Good practice: when you think a rule is needed, ask Claude to edit its own `CLAUDE.md` and add it; the author will provide the full `CLAUDE.md` plus a prompt for self-assessing improvements against the four pillars, and a rule asking Claude to suggest `CLAUDE.md` improvements when sensible.
- `#L31-L39` — The fourth pillar: `CLAUDE.md` as a map of your workspace/second brain, listing domains (content, community, product development, design, operations) and project locations so Claude can navigate; structure matters as memory grows, and a file with identity, goals, rules, and a map is enough to go far, self-updating only when misaligned.
