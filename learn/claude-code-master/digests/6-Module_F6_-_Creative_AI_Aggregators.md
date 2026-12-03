---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI
  Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt
source_type: text
source_lines: 45
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Module F6 covers generating images and videos for builds via the `/generate` skill, which connects Claude to file.ai (a pay-as-you-go aggregator) instead of Higgsfield's CLI/MCP.
- file.ai advantages: pay-as-you-go with top-ups as low as $5, no monthly subscription/credit rollover issues, automatic top-up (e.g. every $10), and access to more models (Seedance, Veo, Nano Banana).
- Alternatives: key.ai (cheapest but high demand, less reliable), Way speed as a fallback with some niche models; together they cover nearly all generative models (images, video, music, sound effects).
- Demo: for a text-heavy "four things done improperly" section, prompt for four grayscale images with a red highlight palette, use the align skill to answer style questions (technical blueprint), approve cost, and generate with GPT image two.
- Iteration is expected: the first wireframe images were too small, so they were regenerated with option A using Nano Banana tool light; you must see images to judge them.

# L2 detail

- `#L1-L6` — Images/videos are a big part of visual appeal; the `/generate` skill generates them in Claude; all design-system images/videos (including a Japanese-themed site video) came from `/generate`.
- `#L7-L11` — `/generate` connects to file.ai, preferred over Higgsfield's CLI/MCP because Higgsfield needs a monthly subscription and credits don't roll over, and it is just a wrapper.
- `#L12-L16` — file.ai offers pay-as-you-go model access, top-ups from about $5, current credits of $4, and automatic top-up every $10, making it cheaper overall.
- `#L17-L19` — file.ai gives access to more models; Higgsfield's popularity is largely marketing; direct access to Seedance, Veo, Nano Banana is the benefit.
- `#L20-L26` — key.ai is used for being cheapest but gets heavy demand and is less reliable; Way speed is a good fallback with some niche models; these three cover almost all generative models (images, video, music, sound effects).
- `#L27-L34` — Identify the text-heavy "four things done improperly" section, copy its name, and prompt for four visual engaging images matching the design system, grayscale with red highlight, for the four elements.
- `#L35-L38` — Invoke the align skill to confirm the image prompt; answer questions (choose B technical blueprint illustrations, layout beside), review the cost notice, approve, and use GPT image two.
- `#L39-L45` — Images are applied back to the site; would enlarge them for taste reasons; the first wireframes were too small, so they were regenerated with option A using Nano Banana tool light; you must see generated images to judge.
