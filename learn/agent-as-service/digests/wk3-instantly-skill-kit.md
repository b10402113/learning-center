---
source: sources/agent-as-service/20261221/supplement/4-Wk3 - Finding Your First Client/4-3️⃣ Cold Outreach/resources/instantly-skill-kit.md
source_type: text
source_lines: 576
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- RoboLabs knowledge file for an AI agent using Instantly.ai to send cold email at scale: campaigns, lead import, warmup, deliverability, automated follow-ups, and analytics.
- Workflow: set up sending domains/accounts, warm up 2–4 weeks, import leads (Apollo/CSV/API), create campaign, activate and monitor, follow up automatically; deliverability is everything.
- Plans: Growth $47/mo (5,000 emails/mo, 1,000 contacts), Hypergrowth $97/mo (100,000 emails, 25,000 contacts, webhooks), Light Speed $358/mo (500,000+ emails, 100,000+ contacts); all have unlimited accounts and warmup; API key via env `INSTANTLY_API_KEY` or official MCP URL.
- Domain/email setup: never send from primary business domain; buy variations (start 2–3, scale 5–10); real-sounding names; every sending domain needs SPF, DKIM, DMARC plus a custom tracking domain (CNAME); warmup ramp Week 1 5–10/day, Week 2 20–40/day, Week 3–4 40–50/day, minimum 2 weeks (4 safer), keep warmup on, 80%+ inbox placement target.
- Lead import: Apollo field map; CSV standard columns; bulk API up to 1,000 leads/call (`/leads/bulk`); clean list (verify emails, remove duplicates/catch-alls/blocked, keep bounce rate near zero and under 2%).
- Campaigns: recommended 3 steps (initial value-first opener, bump 3–5 days later, break-up 7–10 days later); settings daily_limit 30–50/inbox, stop_on_reply true, text_only true, link_tracking false, open_tracking true, schedule 9am–5pm Mon–Fri; personalization variables; A/B test with 100+ sends per variant.
- Monitoring: targets open rate 50%+ (danger <30%), reply rate 5%+ (danger <1%), bounce <2% (pause >5%), spam complaints <0.1% (danger >0.3%); pause on triggers; analyze campaign/daily/step/account metrics.
- Sending/compliance: 30–50 emails/inbox/day, rotate inboxes, send business hours, consistent volume; avoid HTML, multiple links/images, shorteners, shared tracking domain, spikes, trigger words; include unsubscribe; 2025+ bulk sender rules (>5,000 Gmail/day) and CAN-SPAM/GDPR/Australia Spam Act.
- Account management & API: account health actions, block lists, agent prompts; webhooks and Zapier/Make/n8n integrations; API v2 only (V1 deprecated Jan 19, 2026), endpoints, 100 req/sec & 6,000 req/min limits, bulk lead and campaign JSON formats, error codes; safe-limit quick reference.

# L2 detail

- `#L1-L5` — Title, RoboLabs attribution, and purpose: teach an AI agent Instantly.ai for cold email campaigns, warmup, deliverability, and sequences.
- `#L6-L19` — "What This Is": agent capabilities (create/manage campaigns, import leads, monitor deliverability/warmup, automate follow-ups, track metrics, advise domain setup, pause underperforming campaigns) and how to load the file.
- `#L20-L35` — The six-step Instantly workflow and the key insight that deliverability is everything because the best email is worthless in spam.
- `#L36-L47` — Account creation, plan choice (Growth $47/mo entry point for API), creating API key under Settings > Integrations > API Keys with scopes or `all:all`.
- `#L48-L75` — Plan comparison table, unlimited email accounts/warmup selling point, agent connection via `INSTANTLY_API_KEY` env var or official MCP server URL.
- `#L76-L99` — Domain setup: never use primary business domain; buy variation domains; how many domains by stage (2–3 starting, 5–10 scaling, 20–40 aggressive); math of 3 accounts/domain × 40 emails/day.
- `#L100-L123` — Email accounts: use real-sounding names not roles; provider choices; mandatory SPF, DKIM, DMARC records explained; custom tracking domain CNAME; sample prompts.
- `#L124-L146` — Warmup explained with schedule table (Week 1 5–10/day, Week 2 20–40, Week 3–4 40–50), rules (min 2 weeks, 4 safer, never disable, 70/30 split for new accounts, 80%+ primary inbox) and prompts.
- `#L147-L168` — Importing leads from Apollo: field mapping table and prompts.
- `#L169-L195` — CSV import standard columns, bulk add API (`POST /leads/bulk`, up to 1,000 leads, campaign_id or list_id) and pre-import list hygiene (verify, dedupe, remove catch-all, block list, keep bounce under 2%).
- `#L196-L209` — Campaign structure: 3-step sequence (initial value-first, follow-up bump 3–5 days, break-up 7–10 days); more than 3–4 steps rarely helps.
- `#L210-L225` — Recommended campaign settings table and natural-language prompts for configuring campaigns.
- `#L226-L286` — Writing emails: Email 1 rules/example, Email 2 follow-up rules/example, Email 3 break-up rules/example, merge fields/custom variables, and personalization lift.
- `#L287-L296` — A/B testing subject lines, opening lines, and CTAs; run at least 100 sends per variant.
- `#L297-L313` — Key metrics table (open, reply, bounce, spam complaints) with targets, danger zones, and fixes, plus example prompts.
- `#L314-L337` — When to pause (bounce >2%, complaints >0.1%, sudden open drop, flagged account), prompts, and analytics API capability table (campaign/daily/step/account).
- `#L338-L362` — Sending best practices: 30–50 emails/inbox/day including warmup, scale by adding inboxes, automatic rotation, business-hours schedule, consistency; spam-trigger table with fixes.
- `#L363-L379` — Compliance: Gmail/Yahoo/Microsoft 2025+ bulk sender rules (5,000+/day, complaints <0.3%, bounces <2%, unsubscribe within 2 days, SPF/DKIM/DMARC, RFC 8058 one-click), plus CAN-SPAM, GDPR, Australia Spam Act.
- `#L380-L411` — Managing email accounts: account-health actions table (list, enable/disable warmup, pause, check vitals) with prompts; block list management for competitors, clients, opt-outs.
- `#L412-L470` — Ready-to-use agent prompts for setup, campaign creation, Apollo import, performance checks, deliverability troubleshooting, scaling; webhooks event table (Hypergrowth+); Zapier/Make/n8n integrations and common automations.
- `#L471-L559` — API reference: base URL `https://api.instantly.ai/api/v2`, Bearer auth, docs/OpenAPI links, V1 deprecated Jan 19 2026, endpoint table, rate limits (100 req/s, 6,000 req/min, 1,000 leads/request, 429), bulk lead JSON, campaign creation JSON (sequences first element only), error codes.
- `#L560-L576` — Safe-limits quick reference table (emails/inbox, warmup period, bounce, spam complaints, follow-up steps, links, domains for 500 emails/day) and RoboLabs closing attribution.
