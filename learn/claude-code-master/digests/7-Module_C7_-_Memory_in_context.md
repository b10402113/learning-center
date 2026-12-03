---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/6-Volume C - Memory/7-Module C7 - Memory in
  context/7-Module_C7_-_Memory_in_context.en.txt
source_type: text
source_lines: 11
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Both `CLAUDE.md` and `MEMORY.md` are pre-injected every session as soon as you send a prompt.
- Use `/context` to see how many tokens the memory files consume; the green memory-files layer shows the combined `CLAUDE.md` + `MEMORY.md` size.
- There is no fixed size rule; the example of 8,100 tokens is healthy, but exceeding about 50,000 tokens from memory files is worth auditing, especially on the Pro Plan.
- The system prompt and system tools are pre-coded by Anthropic (the Claude Code harness) and not changeable, while memory files and skill descriptions are user-malleable and the place to reclaim tokens.

# L2 detail

- `#L1-L3` — Both memory layers are loaded every session: `CLAUDE.md` and `MEMORY.md` are always pre-injected when you start a session or chat and begin prompting; `/context` shows token consumption, with the green memory-files layer giving the combined size.
- `#L4-L7` — An 8,100-token memory footprint is healthy; there is no hard rule on size because work differs, but memory files exceeding roughly 50,000 tokens warrant an audit to avoid hoarding tokens, especially on the Pro Plan.
- `#L8-L11` — System prompt and system tools are pre-coded by Anthropic as part of the Claude Code harness and cannot be changed, but memory files and skill descriptions are user-malleable, so they are the lever for managing tokens better.
