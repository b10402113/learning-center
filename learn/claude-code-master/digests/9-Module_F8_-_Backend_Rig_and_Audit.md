---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and
  Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt
source_type: text
source_lines: 53
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Module F8 is phase two of the Craft framework, "rigging" the back end: the core functionality behind the front end (restaurant front-of-house vs kitchen analogy).
- For the agency landing page, core functionality is simple: the "Book a call" contact form must email a declared address; an unrigged form does nothing.
- Workflow: ask Claude to research and give three options to wire the contact form to j@robonuggets.com; it recommends Resend, connected via an API key (full permission, e.g. "Agency X").
- After connecting, submitting the form shows "Thanks, your message is in" and delivers an email from onboarding@resend.dev.
- Phase three is self-audit: prompt Claude to test all buttons and interactive elements, invoking the free Playwright tool (via CLI or MCP server) to control the browser, click, and submit the form live, then summarize findings and fixes.

# L2 detail

- `#L1-L9` — Take the local front-end design to the web; phase two "rigging" connects the back end, the core functionality, explained via restaurant front-of-house vs kitchen.
- `#L10-L14` — For an agency landing page, core functionality is simple: clicking "Book a call" and submitting the form should email the declared address; unrigged, it does nothing.
- `#L15-L20` — Same process for simple or complex builds: ask Claude to set up the contact form to send to j@robonuggets.com and research three options.
- `#L21-L26` — Offload option research to Claude, decide how to wire email sending; it recommends Resend, which will be connected; sign up at resend.com.
- `#L27-L31` — Connect via an API key at resend.com: create one, name it "Agency X," grant full permission, copy and send to Claude to set it up; test submission shows "Thanks, your message is in" and email arrives from onboarding@resend.dev.
- `#L32-L39` — Phase three: audit the agent's work by prompting Claude to test all buttons and interactive elements and the email-sending form, opening the browser live for the demo.
- `#L40-L45` — Claude invokes Playwright, a free browser-control tool for testing/scripting, connected via CLI or MCP server; resources are in the prompt below; it opens the browser and tests elements.
- `#L46-L53` — It tests all interactive elements and confirms buttons work, saving manual effort, and returns a findings/fixes summary; recap: identify core functionality, wire needed services, self-audit before deploying.
