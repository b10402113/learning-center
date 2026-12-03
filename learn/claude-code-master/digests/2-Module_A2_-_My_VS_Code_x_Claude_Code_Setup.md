---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/3-Volume A - Setup and Fundamentals/2-Module A2 - My VS Code x
  Claude Code Setup/2-Module_A2_-_My_VS_Code_x_Claude_Code_Setup.en.txt
source_type: text
source_lines: 51
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- The author's preferred setup is VS Code (free, open source) plus the Claude Code extension installed from the Extensions tab (the one from Anthropic).
- After install, a Claude Code icon appears in the left sidebar; if missing, right-click the sidebar and toggle Claude Code's visibility.
- Before chatting, open a folder via the Explorer tab — for first-timers an empty folder such as "my workspace" — which becomes the workspace/second brain that fills with context, tools and outputs over the course.
- Type `/init` in a new Claude Code session to initialize: it inspects the current workspace, asks a few setup questions, and writes a `cloud.md` plus default files/folders (including a README and `.gitignore`).
- The transcript notes Claude Code is verbose, showing thinking duration and status, and uses tools like `bash` and `glob` (terminal commands) to read, analyze and move files.
- `cloud.md` is the key file Claude Code looks for at the start of every session; it is pre-injected so facts added there (e.g., name "Jay," lives in Sydney) are known in new chats.
- Opening multiple tabs lets you drag and drop windows to run and preview files concurrently, useful when operating multiple agents.

# L2 detail

- `#L1-L8` — Quick-start intro: use VS Code + Claude Code extension, install from Extensions, and toggle the sidebar icon.
- `#L9-L18` — Opening an empty folder as the workspace and how that folder evolves into a second brain holding business documents, outputs, connections and tools.
- `#L19-L31` — Running `/init`, it scanning the workspace, verbosity and status updates, and `bash`/`glob` tools for reading and moving files.
- `#L32-L40` — Accepting default setup so Claude Code creates `cloud.md`, a README and `.gitignore`, editing later easily, and revealing the folder in the OS File Explorer.
- `#L41-L51` — `cloud.md` pre-injection: adding name/location, asking Claude, getting the answer, and dragging tabs to run/preview multiple windows concurrently.
