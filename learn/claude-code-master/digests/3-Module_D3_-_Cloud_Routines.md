---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/7-Volume D - Routines/3-Module D3 - Cloud
  Routines/3-Module_D3_-_Cloud_Routines.en.txt
source_type: text
source_lines: 45
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Cloud routines run even when your device is turned off, but have caveats.
- You create them from the Routines tab by pasting a prompt and clicking "draft routine"; Claude builds it as a cloud routine.
- The cloud session runs on an Anthropic-hosted computer that does not have your locally installed skills, so the same prompt fails to use skills like `/last 30 days` and `/robo` (output falls back to a default purple AI design).
- Anthropic initializes a private cloud container per session; it has no access to skills living on your local device.
- Fix: edit the routine to select a GitHub repository containing your skills; the author keeps a private repo for cloud routines (e.g. an uploaded newsletter skill).
- If GitHub repos are not shown, connect GitHub once via Customize → Connectors → GitHub (single sign-on).
- Trade-off summary: local runs only while the machine is awake but is easy and uses local skills; cloud runs while asleep but needs GitHub skill upload setup; a third type is deterministic pipelines with no tokens.

# L2 detail

- `#L1-L4` — Cloud routines are the next level: they still run even if your device is off, with caveats covered in this module; setup starts from the Routines tab by typing what to automate.
- `#L5-L8` — Paste the prompt and click "draft routine" (after indicating cloud), and Claude builds it as a cloud routine, mirroring the previous module's daily report on AI trends/news from the last 30 days.
- `#L9-L12` — The demo still invokes the same skills living in the local workspace; `/last 30 days` is installed on your local device.
- `#L13-L16` — The `/robo` design-system skill also lives locally; you can create the cloud routine, but when it runs it sends itself the prompt yet fails to use those skills.
- `#L17-L20` — The resulting PDF uses the default purple AI design, unlike the earlier `/robo` output, because the cloud session runs on an Anthropic-hosted computer lacking those skills.
- `#L21-L24` — The initialized session sets up a cloud container — a private "room" on Anthropic's servers for that session — which has no access to skills on your local device.
- `#L25-L28` — This is the local-vs-cloud trade-off: cloud runs with your computer off but takes more setup to use your skills; to grant access, edit the routine and select a repository.
- `#L29-L32` — Repositories are GitHub repos (folders in your GitHub account); the author set up a specific repo for cloud routines, a private GitHub folder holding skills.
- `#L33-L34` — Example: a newsletter skill is uploaded there so a cloud routine can use it; a provided prompt asks Claude Code to create the repo, and then skills can be pushed online for cloud access.
- `#L35-L38` — If GitHub repo options are missing, go once to Customize → Connectors, find GitHub, and complete the single sign-on to connect Claude to your GitHub account.
- `#L39-L42` — Recap of the two supported types: local routines run only while your machine is awake but are easy and can use any device skill; cloud routines run while your computer is asleep but need skills uploaded to GitHub and configured first.
- `#L43-L45` — A third routine/automation type requires no tokens: deterministic pipelines, covered in the next module.
