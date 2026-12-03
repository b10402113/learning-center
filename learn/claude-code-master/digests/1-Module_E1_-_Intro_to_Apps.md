---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/8-Volume E - Apps/1-Module E1 - Intro to
  Apps/1-Module_E1_-_Intro_to_Apps.en.txt
source_type: text
source_lines: 47
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Three ways to connect Claude Code to third-party apps: MCP (Model Context Protocol) connectors, APIs (application programming interfaces), and CLIs (command line interfaces); MCP was launched by Anthropic specifically for agents.
- MCP connectors consume the most tokens because every tool description (e.g. all 50 tools) is preloaded into the context window at session start under "system tools," before the first prompt.
- APIs are long-standing and flexible but often return verbose JSON that the agent must re-read entirely just to extract one field like a video title.
- CLIs are the leanest: the agent types a command (e.g. getting the title of the last three videos from a channel) and gets back only the specific answer, so they use less context and are the instructor's default.
- Knowing all three matters because a target app may lack an MCP, have a limited MCP, or need a custom CLI you build yourself.

# L2 detail

- `#L1-L5` — Motivation: automating the third-party tools used in daily work (Gmail, YouTube, calendar), and the promise of building connectors yourself when no official one exists.
- `#L6-L12` — Introduces the three connection methods: MCP connectors (Anthropic's agent-specific protocol), APIs (where API keys connect third-party apps), and the instructor's preferred CLIs.
- `#L13-L19` — Why the distinction matters: some apps have no MCP but a CLI, or a limited MCP; knowing CLIs lets you work around limits and create your own; headline point that token consumption differs among the three.
- `#L20-L24` — Token difference explained: MCP preloads all tool descriptions into the context window every session; a connector with 50 tools loads all 50 descriptions on the first prompt.
- `#L25-L32` — Demonstration in Claude Code: checking the MCP list, typing "context" shows tokens already allocated under "system tools" before any prompt; usually fine on the Max plan.
- `#L33-L40` — Under the hood: APIs return verbose JSON with more info than needed; extracting only a YouTube video's title and description requires re-reading the whole structure.
- `#L41-L47` — CLIs print just the needed result (e.g. titles of a channel's last three videos) for lean, low-context use, which is why the instructor defaults to CLIs; APIs were covered in earlier modules, so MCPs and CLIs are next.
