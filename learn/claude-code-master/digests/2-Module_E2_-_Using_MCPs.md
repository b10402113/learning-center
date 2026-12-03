---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/8-Volume E - Apps/2-Module E2 - Using
  MCPs/2-Module_E2_-_Using_MCPs.en.txt
source_type: text
source_lines: 43
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Connecting an app via MCP is simple: ask Claude to find and connect an MCP, but doing so triggers research that costs more tokens than pasting the MCP server's direct URL.
- Example: the HiggsField MCP server is added by giving its URL to Claude Code, then verified with `/mcp` or the MCP servers panel in the VS Code extension.
- Once connected, the third-party tool is usable inside a Claude Code session; e.g. asking to generate an image via the `/robo design` skill and choosing GPT image 2, confirming credit usage and seeing the result in HiggsField.
- MCP benefits: connectors are more official and appear in the Claude desktop app's "customize → connectors" UI (also under claude.ai "connectors"); this matters for Claude Design, where connected apps like HiggsField can generate images/videos inside one chat window (e.g. adding a title slide image).
- MCP drawbacks: limited capabilities — the out-of-the-box Gmail connector can read and (with approval) write email but cannot mark emails as read, so unread-only automations are impossible; for Gmail the Google Workspace CLI is preferred.

# L2 detail

- `#L1-L6` — Setup basics: ask Claude to find and connect an MCP (e.g. Higgs-Field); it researches and returns steps, but this costs more tokens than supplying the direct MCP server URL.
- `#L7-L14` — Walkthrough: paste the HiggsField MCP URL, verify via `/mcp` or the VS Code MCP servers panel, use `/robo design` to generate an image with GPT image 2, confirm credits, and see the generated image in HiggsField.
- `#L15-L19` — Transition to benefits and drawbacks; first benefit is that MCP connections feel more official.
- `#L20-L24` — Claude desktop app: "customize → connectors" (equivalent to MCP) shows connectors with icons; custom connectors can be added by entering a name (e.g. Higgsfield) and the MCP server URL, with duplicate URLs rejected.
- `#L25-L32` — Why HiggsField was connected to the desktop app: Claude Design (under co-work or chat) surfaces connected apps under the profile photo's connectors, letting one chat window generate slides/prototypes and add HiggsField-generated images (e.g. a title slide made from one prompt plus a second prompt for the image).
- `#L33-L38` — Drawbacks: some connectors have capability limits; the Gmail connector's tool permissions allow reading and, with adjustable approval, writing emails but not marking them as read.
- `#L39-L43` — Concrete limitation: an automation that parses only unread emails and then marks them read so only fresh mail is processed next day cannot be built on the Gmail MCP; hence the Google Workspace CLI is used for Gmail, previewed next.
