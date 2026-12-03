---
source: "sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-\U0001F381 BONUS- Second Brain System/9-\U0001F381_BONUS-_Second_Brain_System.en.txt"
source_type: text
source_lines: 125
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- After ARMS is set up, this optional bonus builds a second brain system; the author used Fable 5, and because access may be costly, the whole system and visual are importable by sending them to an agent.
- The visual maps four layers: blue apps (connected via MCP, API, or CLI), yellow routines (scheduled tasks), memory (35,466 files with relationships), and center skills — showing more integration power but also more trust/risk (e.g., full HubSpot control could send campaigns).
- The author argues graph views like Obsidian are often decorative; the value test is whether retrieval is faster and cheaper. The visual is ~30% of the value; the other 70% is day-to-day work.
- A live test compares two Claude Code sessions: the second-brain one answered in ~30,000 tokens vs ~50,000 for default Claude Code (~40% savings), readable via `/context` (pre-injected system/tools/memory/skills are fixed; the purple message area varies).
- `brain.js` is deterministic retrieval code: it strips filler keywords (e.g., "which TTS voice did we use" → "TTS voice"), scores indexed/reference-map candidate sources without reading them, opens the highest-scoring file, drills to the relevant section, follows pointers, then hands the answer to the LLM.
- Guiding principles came from the `/last 30 days` deep-research skill by Matt Van Horn and open-source memory projects: QMD (query my docs, from Shopify's Toby), Gary Tan's Gbrain, and YC-funded graphify; `/go` slash goals enforce no-lag interaction and sub-10-second load.

# L2 detail

- `#L1-L10` — After the ARMS framework (skills, memory, routines, applications), the optional lesson builds a second brain; the author used Fable 5, provides an importable template/visual for those without it, and stresses learning the principles because every workspace differs.
- `#L11-L22` — Overview of the Fable-built second brain: business, content, personal/community departments; a critique of Obsidian-style graph views as often "just for show"; this visual also shows relative file counts per department and the whole agentic OS.
- `#L23-L37` — Blue applications layer: connected apps via MCP, API, or CLI (Google Calendar, Google Drive identified); a frequently used app missing from the circle is a plug-in opportunity; more nodes mean more power but also more trust and risk (HubSpot controlling email/campaigns); disconnect unused apps.
- `#L38-L46` — Yellow routines layer: scheduled background tasks; many routines mean many automations and saved time, but forgotten or unneeded ones should be retired; the Hermes agent runs the daily log skill, openable directly from the view.
- `#L47-L54` — Memory layer: ~35,466 files mapped with relationships; it can replace Finder/File Explorer for known filenames, open files directly, and shows assets such as a 5x5 grid of profile photos.
- `#L55-L65` — Skills layer, called the most important/useful: one view shows all skills and their connected files/routines; useful for showing a client how their agentic OS and second brain are organized; folders can be expanded in place; this communicates better than a raw folder tree.
- `#L66-L72` — The visualization is only ~30% of value; the other 70% is daily work. The test: does the system retrieve faster and at lower token cost? If it slows you down or costs more, it is not worth building.
- `#L73-L85` — Speed/token test with two Claude Code sessions (one with the second brain, one default): the second brain answers first while the default uses tools like Grep/Glob; `/context` shows pre-injected system prompts, tools, memory files, and skills as fixed, while the purple message area is session work; ~30,000 vs ~50,000 tokens (~40% savings), and Fable ran further verification tests.
- `#L86-L102` — Because workspaces differ, the principles matter most; the design uses `brain.js` (JavaScript) at retrieval start: strip filler, use many indexes/reference maps to score possible sources without reading, open the most likely markdown file, check whether the answer is in a specific section, follow pointers, and only then let the LLM answer — all deterministic code to avoid irrelevant reads.
- `#L103-L112` — Two guiding inputs: the `/last 30 days` skill by Matt Van Horn (co-founder of Lyft) deep-researches best practices across Reddit, Twitter, YouTube, Hacker News, and more, then scans the workspace; plus a list of known open-source memory projects to hand to Fable.
- `#L113-L125` — Projects to feed Fable: QMD (query my docs, from Shopify founder Toby, semantic search for memory), Gary Tan's (Y Combinator CEO) Gbrain, and YC-funded graphify (smarter file/folder connections); `/go` slash goals check layout changes for lag and keep reload under 10 seconds; Fable 5's non-usage-based pricing makes this a good time to upgrade the second brain.
