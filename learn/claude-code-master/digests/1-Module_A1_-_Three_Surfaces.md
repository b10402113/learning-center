---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/3-Volume A - Setup and Fundamentals/1-Module A1 - Three
  Surfaces/1-Module_A1_-_Three_Surfaces.en.txt
source_type: text
source_lines: 183
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Claude Code can be used through three surfaces: the Claude desktop app, the Claude Code extension for an IDE (VS Code), and the terminal; all are installed via claude.ai/downloads.
- Under the hood all three use the same Anthropic models (Opus, Sonnet, Haiku, strongest to weakest) and the same harness of code and system prompts; only the interface and extra features differ.
- The desktop app has three tabs (Chat, Claude Work, Claude Code); the transcript calls Chat least capable, Work a watered-down Claude Code, and Code the most powerful.
- A workspace is just a folder on your device; selecting it and clicking "Trust Workspace" grants Claude Code permission to read and write files there, making the folder an operating system / "second brain."
- The author's Robo workspace holds roughly 8 GB of files, images, videos and Markdown all created by Claude Code, and is not manually memorized because Opus 4.8/Sonnet parse thousands of files quickly.
- The desktop app supports concurrent sessions with "Open in split view" up to four panes, plus a routines tab (scheduled tasks) and a customize view listing skills and MCP connectors (author has ~80 skills).
- VS Code is the recommended IDE: free/open source, install the Claude Code extension, open a folder, and preview text, images and PDFs directly; sessions can be dragged and tiled, and double-clicking equalizes widths.
- The terminal view is the most intimidating but most feature-complete: typing `claude` opens it, new features like Ultra Code and commands like `/insights` ship there first, though it lacks file visibility and opens files in external apps.
- Final guidance: most people should start with the VS Code extension (familiar, flexible, integrated) and not use the terminal daily; the desktop app is least intimidating but weakest.

# L2 detail

- `#L1-L7` — Introduces the three surfaces (desktop app, IDE extension, terminal), where to download each, and that all share the same models and harness.
- `#L8-L21` — Desktop app interface and its three tabs (Chat, Work, Code), why Code is recommended, and that "code" is a historical name rather than a limit.
- `#L22-L29` — Selecting and trusting a workspace folder, and what the trust permission enables (writing/creating files such as a Hello World text file).
- `#L30-L49` — Workspace as operating system/second brain, the author's ~8 GB Robo folder, model file-parsing speed, and creating/managing sessions.
- `#L50-L71` — Running multiple sessions concurrently, split view up to four panes, and the desktop app's limitation that tabs cannot be dragged out or reordered.
- `#L72-L90` — Routines (scheduled tasks) view and the customize view for skills and MCP connectors, with the author's argument for managing skills via natural language instead.
- `#L91-L108` — Recommending an IDE/VS Code for beginners, installing the Claude Code extension, opening a folder/workspace, and ignoring VS Code's own chat window.
- `#L109-L126` — Creating a file ("Hello Robo Nuggets"), previewing files inside VS Code, dragging multiple sessions, and equalizing pane widths for concurrent agents.
- `#L127-L140` — Workspace folders mirrored in the IDE, previewing Markdown, viewing skills via the `/` slash-command list (~80 skills), and MCP servers.
- `#L141-L165` — Terminal view: launching `claude`, trusting the folder, needing terminal navigation skills, launching from VS Code's terminal, verbose output, and files opening in external apps.
- `#L166-L183` — Terminal-only/testing new features (Ultra Code), commands such as `/insights`, and the closing recap recommending the VS Code extension for most users.
