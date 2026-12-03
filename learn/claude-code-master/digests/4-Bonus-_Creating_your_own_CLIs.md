---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/8-Volume E - Apps/4-Bonus- Creating your own
  CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt
source_type: text
source_lines: 129
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Custom CLIs let Claude automate any app even without a public API: e.g. connecting Claude Code to School.com posts, or a Telegram agent adding a meal to MyFitnessPal.
- The open-source "Printing Press" toolkit (printingpress.dev) creates best-in-class CLIs from anything; community CLIs already exist for Google Photos, Google Ads, Mercury, Kalshi, and Domino's (order pizza).
- Three connection avenues: CLIs, APIs, and MCPs. APIs return verbose JSON (extra info = more tokens); MCPs preload every tool's description into the context window each session, filling it before you prompt.
- CLIs are the most token-light because they return only the specific ask, so the instructor first checks for a CLI; the catch is they must exist, which Printing Press solves.
- Printing Press is a toolkit/skill that prints a token-efficient Go CLI plus a Claude Code skill, an open-class skill, and optionally an MCP server.
- Five-step workflow: (1) capture actions with Chrome DevTools recording saved as a HAR (HTTP archive) file; (2+) Claude Code reads the HAR, picks real API calls, drops trackers/noise, groups endpoints by topic, and generates the CLI and skill; optionally build a local SQLite mirror of selected data to avoid IP blocks, token/bandwidth cost, and latency.
- Invoke the new CLI via its slash command or natural language, include it in scheduled routines, and drive it from other agents (e.g. Telegram); the MyFitnessPal CLI took about 15 minutes to set up.

# L2 detail

- `#L1-L9` — Hook: Claude can automate apps without public APIs — School.com posts queried in Claude Code, and a Telegram Claude agent adding a meal to MyFitnessPal via custom CLIs; Printing Press makes this easy, with community CLIs for Google Photos, Google Ads, Mercury, Kalshi, and Domino's.
- `#L10-L19` — Why this matters: agents must connect to external tools to do real work; three avenues are CLIs, APIs, and MCPs (newest), and Printing Press creates a CLI for any external tool.
- `#L20-L26` — APIs explained: the tool responds with structured JSON, often verbose with unrequested information, which costs tokens.
- `#L27-L38` — MCP explained: Anthropic's Model Context Protocol preloads all connector tool descriptions into the context window each session before prompting (giving the agent the whole menu first), filling context; hence the instructor checks for a CLI first because CLIs return only the specific ask and are most lightweight.
- `#L39-L49` — Under the hood: a CLI command returns just the result (last three YouTube videos), while verbose APIs return extra attributes; MCPs load tool descriptions (search videos, get video details, get channel info) up front; conclusion that CLIs win for broad general use, but they must exist.
- `#L50-L60` — Printing Press (printingpress.dev) is an open-source toolkit treated as agent skills; given any tool, even without a public API, it guides creating a best-in-class token-efficient Go CLI plus a Claude Code skill, an open-class skill, and optionally an MCP server; start with its GitHub repo and community library.
- `#L61-L69` — Install by sending the repo link, but personalize: an example prompt asks for the top three CLIs to print based on what Claude knows about the user, yielding suggestions like a YouTube analytics CLI, Substack, personal to-dos, and MyFitnessPal.
- `#L70-L80` — Printing Press library: browse community-printed CLIs (Notion, Slack, Linear, Fireflies AI) or, better, have Claude Code pick useful ones; the toolkit is new so the library is small; a visual view is on the website, including a Domino's pizza CLI.
- `#L81-L90` — Real power is creating your own: a MyFitnessPal CLI was built in about 15 minutes from a Claude Code session; asking Printing Press to explain itself reveals a five-step process, rendered here as HTML slides.
- `#L91-L103` — Step one (the only manual step): capture essential actions by using the site normally in Chrome DevTools — F12, Network tab, enable "Preserve log," perform the actions (e.g. adding food in MyFitnessPal), right-click, Copy → "Copy all as HAR" to produce the HTTP archive.
- `#L104-L112` — Steps two onward are handled end-to-end by Claude Code: it reads the HAR, picks out the real API calls, drops tracker/noise, groups endpoints by topic, then generates the CLI and a Claude skill from the agreed spec; a unique step bundles a local copy of relevant data.
- `#L113-L119` — Local mirror explained: instead of hitting the source (e.g. MyFitnessPal's cloud food database) repeatedly, download a selected subset into a SQLite database — avoiding IP blocks and reducing token/bandwidth cost, with caching-like speed and editable local files.
- `#L120-L129` — Use the CLI by slash command or natural language, add it to scheduled routines, and invoke it from other agents (Telegram); a future idea is passing an image to replicate Cal AI's photo-based logging; closing pitch for printingpress.dev and the RoboNuggets community.
