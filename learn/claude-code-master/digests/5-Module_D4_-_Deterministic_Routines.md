---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic
  Routines/5-Module_D4_-_Deterministic_Routines.en.txt
source_type: text
source_lines: 61
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- The third routine type uses modal.com, works without Claude/Claude Code, and need not spend tokens per run; Claude designs and codes the automation template and uploads/deploys it to Modal, which handles scheduling.
- Demo: an "auto clipper" app runs every day at 9 p.m., checks the YouTube channel for long-form uploads, creates Shorts, and posts them to YouTube Shorts.
- Results: long-form got 1.5 million views in 90 days; Shorts reached half that, entirely from this one automation set up four months ago and untouched since, costing zero tokens per run.
- Modal apps contain functions (automation templates), similar to n8n or make.com but written in Python; the author prompted Claude to write, test, and deploy it.
- Modal's free tier gives substantial credits; light automations cost nothing (this account's usage is free).
- Deployable example: a prompt browses a subreddit, gets top posts, and emails a summary on a schedule; it checks Python and the modal package (both free), connects your account via browser, sets up email, builds and deploys on your desired schedule.
- Deployment flow: browser authorization creates an API token (systems talk to each other), Resend.com (free) sends email, and the sensitive Resend API key is locked in a Modal secret vault; the automation lives in a Python file `digest.py` and is deployed live.
- No tokens because it is a deterministic code function with no LLMs per run; Anthropic is incentivized to sell tokens, so use Modal for deterministic work.
- You can invoke LLMs inside Modal (e.g. summarize the Reddit digest) via Claude API keys or a service like OpenRouter (future module).
- Rule of thumb: if the routine needs a "brain" (an LLM), use local or cloud routines and accept token cost; if it needs no thinking, Modal is practically free.

# L2 detail

- `#L1-L4` — The third routine method works without Claude or Claude Code and need not spend tokens per run; it uses modal.com, where Claude designs and codes the automation.
- `#L5-L8` — Claude creates an automation template, uploads it into Modal, and Modal handles scheduling within its service.
- `#L9-L10` — Demo dashboard: under apps (automations) is an auto clipper routine that every day at 9 p.m. checks the YouTube channel for new long-form videos and automatically creates and posts Shorts.
- `#L11-L14` — Impact: long-form videos got 1.5 million views in the last 90 days, while Shorts already amount to half of that, driven by that one automation.
- `#L15-L18` — The automation was set up four months ago and untouched since, running in the background; it costs no tokens each run, and a separate linked lesson walks through building it.
- `#L19-L20` — Clicking the app shows it contains functions; you normally don't spend time in this dashboard because Claude did the setup; the scheduled piece is a function, an automation template.
- `#L21-L22` — It is like n8n or make.com but written in Python; the author did not write the code, only prompted Claude, handled testing, and asked it to deploy to Modal to run daily.
- `#L23-L26` — To try it, sign up at modal.com; Modal provides many free-tier credits, so light automations cost essentially nothing (the Shorts account's usage is completely free).
- `#L27-L30` — A real deployable test is provided: a prompt browses a specific subreddit, gets its top posts, and emails a summary on a regular basis.
- `#L31-L32` — The prompt checks that essential packages (Python and the modal package, both free) are installed, connects your account via a browser login, sets up your email connection, and builds the digest.
- `#L33-L36` — Once built it deploys (puts it into Modal) to run daily on your schedule, with a final step explaining possible next steps and other automations.
- `#L37-L40` — Live run: it asks which email to use, checks Python and modal packages, then opens the browser to authorize Claude Code to access your workspace.
- `#L41-L44` — Once linked it reports the API token created (how the systems communicate); email delivery uses the free service Resend.com, needing one API key, which Claude locks in a Modal secret vault because it is sensitive.
- `#L45-L46` — It builds the automation in a Python file called `digest.py` containing the code the agents understand to run end-to-end, then asks whether to deploy and reports it live.
- `#L47-L48` — The dashboard confirms the first automation running in Modal; it costs no tokens because the send-digest automation is a deterministic code function.
- `#L49-L52` — It involves no LLMs per run; this matters because automating through Claude Code routines is a capability built by Anthropic, which is incentivized for you to spend more tokens.
- `#L53-L56` — Whenever an automation can be deterministic without LLMs, Modal is the go-to; you can still use LLMs in Modal (e.g. further summarizing the Reddit digest's output).
- `#L57-L61` — Ask Claude how; it may point to Claude API keys or a service like OpenRouter (future module); rule of thumb: an automation that needs a "brain"/LLM should use local or cloud routines, which cost tokens.
- `#L61` — An automation needing no thinking/LLMs is well served by Modal because it is practically free — routines that run while you sleep.
