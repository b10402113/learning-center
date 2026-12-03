---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/8-Volume E - Apps/3-Module E3 - Using
  CLIs/3-Module_E3_-_Using_CLIs.en.txt
source_type: text
source_lines: 23
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- A CLI (command line interface) works by the agent typing specific commands and getting clean, lean responses; e.g. YTDLP returns the last three videos of a channel from one command.
- Setup is easy: you can ask Claude Code to find a CLI (e.g. the Google Workspace CLI), but it is almost always cheaper to paste the exact GitHub repository link to save research tokens.
- Installing the Google Workspace CLI from its GitHub repo installs the package and runs an authorization flow that opens the browser to log in, connecting Gmail/Google Workspace to Claude Code.
- That grants maximum control: read and draft emails, and crucially mark/read emails as read — something the Gmail MCP connector cannot do.
- Knowing CLIs, APIs, and MCPs together gives flexibility; combined with routines and skills, you can automate real work, and you can even build your own CLIs (next module).

# L2 detail

- `#L1-L6` — Defines a CLI: the agent types commands that do specific things; YTDLP example retrieves a channel's last three videos with a clean, lean response.
- `#L7-L12` — Setup: asking Claude Code to find a CLI works but costs tokens; better to provide the exact GitHub link (Google Workspace CLI lives on GitHub) and ask Claude Code to set it up.
- `#L13-L18` — First-time install runs the package install then an authorization flow that opens the browser; after login, Gmail/Google Workspace connects, enabling read, draft, and mark-as-read — capabilities the MCP lacked.
- `#L19-L23` — Conclusion: knowing CLIs, APIs, and MCPs gives optionality; routines plus skills let you automate work using your apps; the final benefit is building your own CLIs.
