---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/6-Volume C - Memory/5-Module C5 - Memory MD
  explained/5-Module_C5_-_Memory_MD_explained.en.txt
source_type: text
source_lines: 17
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Claude Code has two memory levels: `CLAUDE.md` (the employee handbook, read whole each session) and `MEMORY.md` (long-term memory).
- `MEMORY.md` is a short index, only about 75 lines, that points to separate markdown memory artifacts instead of loading them all at once.
- Memory artifacts are indexed hierarchically: `MEMORY.md` points to files like `memory-feedback.md`, which in turn point to individual note files.
- Each artifact file has a name, a description, and a body that Claude Code reads only when it deems it relevant to the task (e.g. `feedback-audience-non-technical.md` when co-creating content).

# L2 detail

- `#L1-L4` — Long-term memory lives in `MEMORY.md`; Claude Code has two memory levels: `CLAUDE.md` (employee handbook, read fully each session) and `MEMORY.md`; `MEMORY.md` is essentially a short list.
- `#L5-L8` — `MEMORY.md` is a reference file pointing to accumulated memory artifacts; it is only about 75 lines and acts as an index pointing to different markdown memory files rather than loading all memories into one long file.
- `#L9-L14` — Hierarchy example: `memory-feedback.md` points to feedback markdown files, such as the feedback that co-created content examples should be as non-technical as possible; `feedback-audience-non-technical.md` is a text file with a name, description, and body.
- `#L15-L17` — Claude Code reads an artifact when it deems it necessary, e.g. while working on a relevant content piece; `MEMORY.md` is just an index that lets Claude Code search the file cabinet and find relevant past artifacts to assist better.
