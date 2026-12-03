---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/5-Volume B - Skills/5-Module B5 - How many Skills is too
  many-/5-Module_B5_-_How_many_Skills_is_too_many-.en.txt
source_type: text
source_lines: 29
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- How many skills is too many: as long as it doesn't confuse you or Claude, it's most likely fine.
- Skills are easy to audit because Claude Code can do it itself — they are all text files, code, and assets it can parse quickly.
- Copy an audit prompt to list overlapping or mergeable skills and get suggestions on which to keep, cut, or combine; cleanup can take less than 30 minutes.
- On the Pro plan with more limited tokens, cleaning up skills may be worthwhile; type `/context` on a fresh session to see how many tokens are preloaded.
- Example: any message consumes about 27,000 tokens; ~180 skills consume about 13,700 tokens, minuscule against Opus 4.8's 1-million-token context window.
- `/usage` (Account and usage) shows the weekly rate limit — the demo is at 6% on the Max plan; after a test the total is about 28,000 tokens, and if the ticker doesn't move, skills aren't materially affecting limits.

# L2 detail

- `#L1-L4` — Too many skills is most likely fine as long as it doesn't confuse you or Claude; auditing is easy because skills are text files Claude Code can parse.
- `#L5-L8` — A copy-paste audit prompt lists overlapping or mergeable skills and suggests keep/cut/combine; cleanup can take under 30 minutes.
- `#L9-L12` — On the Pro plan with limited tokens, cleanup may be worth it; type `/context` on a fresh session to see preloaded tokens.
- `#L13-L16` — Any message consumes about 27,000 tokens; ~180 skills consume about 13,700 tokens, minuscule against Opus 4.8's 1-million-token context.
- `#L17-L22` — `/usage` under Account and usage shows the weekly rate limit (demo at 6% on Max); a test loads the pre-injected ~27,000 tokens for about 28,000 total.
- `#L23-L26` — If the usage ticker doesn't budge, skills aren't materially affecting plan limits; 27,000 tokens is not that big overall.
- `#L27-L29` — Closing challenge: save a skill and make a few yourself, automating workflows by having Claude Code save each task as a skill.
