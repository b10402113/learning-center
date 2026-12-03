---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/3-Volume A - Setup and Fundamentals/4-Module A4 - The Context
  Window/4-Module_A4_-_The_Context_Window.en.txt
source_type: text
source_lines: 39
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- The context window is like a digital employee's desk that fills with tokens as you talk; once the token limit is reached the session is full.
- In Claude Code, Opus has a 1 million token context window; a short prompt might be ~5 input tokens and a reply ~200 tokens, and the session fills as these accumulate.
- When full, older content is summarized via compaction; `/compact` manually summarizes the whole conversation (it refuses when there is too little to compact).
- Context rot means a longer session gets "perceivably dumber" from dead ends, stale details and old errors; a 1M-token context is compared to about seven Harry Potter books.
- `/compact` is useful when rot appears, but models now often self-compact as the window fills.
- `/context` shows how much of the window is used; only user/assistant messages are the purple area, and a fresh session already consumes ~20,000–25,000+ tokens from the fixed system prompt, system tools, memory files and skills.
- The window is large and growing, so it is not the biggest blocker for most users.

# L2 detail

- `#L1-L9` — Desk analogy for the context window, session-full behavior, and the 1M-token Opus window with example input/reply token sizes.
- `#L10-L16` — Compaction when full, invoking `/compact`, and a refusal when there is too little to compact versus squeezing a landing-page session.
- `#L17-L28` — Context rot: dead ends, stale details, old errors; the seven-Harry-Potter-books comparison and the chapter 2 vs chapter 10 search analogy; letting sessions self-compact.
- `#L29-L39` — `/context` breakdown, the pre-consumed system prompt/tools/memory/skills (~20,000–25,000 tokens), and the note that context size is not the main blocker.
