---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/11-Volume G - Agentic OS/4-Module G4 - Memory- 3 New
  Levels/4-Module_G4_-_Memory-_3_New_Levels.en.txt
source_type: text
source_lines: 107
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Memory is everything Claude knows about you and your work plus how fast and cheaply it can retrieve it; the three levels are long-term memory, short-term memory (the context window), and self-evolving memory.
- Long-term memory has three plain-text layers: `memory.md` (auto-loaded every chat, one line per memory, like a library card catalog), `claude.md` (a workspace map routing to department files like `business.md`), and database skills whose `SKILL.md` files act as routers.
- Plain text beats vector embeddings/RAG here: the author has ~420,000 files, uses no embeddings, and notes Anthropic's Boris Cherny says even their millions-of-file workspace finds plain text better than complex RAG setups.
- Short-term memory is the context window; Claude 5.5 has 1 million tokens (~the first four Harry Potter books), but fuller chats suffer "context rot" and every prompt is re-read, so compact with purpose (`/compact` plus what to keep) and watch the prompt cache.
- Prompt cache expires after ~1 hour idle: an 11h30m-idle Opus chat would re-load ~600,000 tokens (~$5); self-pinging hourly for 4 hours extends the 1-hour window, an analysis estimated ~$437 saved at API prices.
- Self-evolving memory uses `/note` (Haiku-backed backlog of fixes), `/calibrate` (saves important feedback, links related memories, fixes the owning skill), and Rubric Recos suggestions for memory.

# L2 detail

- `#L1-L4` — Memory defined as what Claude knows plus retrieval speed/cost, since files pile up and searching all of them is slow and burns usage; three levels, starting with long-term memory as everything saved in the workspace.
- `#L5-L9` — "Second brain" is a fancy term for workspace files in a folder; the author's visual map shows connected apps, routines, files by department, and center skills, all routed by the central `claude.md`; the visual is optional.
- `#L10-L18` — The visual matters mainly for AI education/demos and faster searching; the real value of any second brain is faster or cheaper retrieval; the workspace has ~420,000 files, so retrieval structure is necessary.
- `#L19-L31` — Three simple layers; layer one is `memory.md`, which Claude Code auto-loads at the start of every chat and fills with one short line per remembered item; it works like a card catalog and is linked across departments to help navigation.
- `#L32-L46` — As workspaces grow, add `claude.md`: instead of a handbook it is a map/routing file to departments; e.g., `business.md` routes to its subfiles; Claude Code also reads `agents.md`, so a central one can serve multiple tools; 5.5 models find things with plain text, no vector embeddings needed.
- `#L47-L56` — Layer three, skills: database skills such as `/name-of-business-data` point to where current information or dashboards live, and their `SKILL.md` files are routers; make the whole second brain searchable with plain text and metadata for visual assets.
- `#L57-L64` — Level two, short-term memory = context window; Claude 5.5 has 1 million tokens, about the first four Harry Potter books; two problems: "context rot" (fuller chats recall worse) and every prompt being reread.
- `#L65-L72` — Because a bloated chat costs more, compact with purpose: `/compact` plus instructions on what to keep (e.g., business decisions or templates), otherwise Claude may drop a needed detail; you can also ask Claude to encode keep-principles in `claude.md`.
- `#L73-L92` — Prompt cache keeps the chat cheap on re-read but goes cold after ~1 hour idle; an 11h30m-idle Opus chat would reload ~600,000 tokens (~$5), while a 186k-token chat idle 9 minutes stays warm for ~51 more minutes; self-pinging hourly for 4 hours extends the window, an analysis estimated ~$437 in API savings; the usage board is open-sourced in the guide.
- `#L93-L107` — Level three, self-evolving memory: correcting Claude twice means the memory system missed something; use `/note` to park fixes in a per-skill file (Haiku) and apply them when ready or near reset, `/calibrate` to save and link important feedback and fix the owning skill, and Rubric Recos, which includes a memory section for suggested improvements.
