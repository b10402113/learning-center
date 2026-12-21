---
source: sources/agent-as-service/20261221/supplement/4-Wk3 - Finding Your First Client/4-3️⃣ Cold Outreach/resources/apollo-skill-kit.md
source_type: text
source_lines: 340
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- RoboLabs knowledge file for using Apollo.io (275M+ B2B contacts) via an AI agent: search leads, enrich emails, export for outreach tools like Instantly.
- Workflow: define target (industry, role, size, location), search companies and people free, enrich only qualified prospects (1 credit/email, 8/phone), export CSV or push to email tool — searching is free, revealing emails costs credits.
- Free plan: 100 data credits/month (1,200/year), 10 export credits/month, 5 mobile credits, 2 active sequences, 600 API calls/day (~50/min), ~250 emails/day, Gmail only; paid starts at $49/mo Basic (5,000 credits/year, unlimited sequences).
- Lead finding: company filters (industry/keywords, employee count, location, revenue, 1,500+ technologies) via /mixed_companies/search; people filters (job title, seniority, location, email status, up to 1,000 domains) via /mixed_people/api_search; employee range format is `"5,20"` not `"5-20"`.
- Enrichment via /people/match or bulk /people/bulk_match (up to 10/request); conserve credits: filter aggressively, only verified emails, cache, bulk, credits charged even for bad data, monthly expirations.
- Export: CSV (10/month free) or map fields to Instantly (email, names, title→custom_variables.title, organization_name→company_name, linkedin_url, city); also Smartlead, Lemlist, HubSpot/Salesforce, Google Sheets.
- Contacts/sequences: set `run_dedupe: true` when creating contacts; sequence safety flags skip no-email, unverified, and already-in-campaign contacts.
- Compliance/safety: CAN-SPAM, GDPR, Australia Spam Act; separate outreach domains with SPF/DKIM/DMARC and 2–4 weeks warmup; send only to verified/likely_to_engage; bounce >5% triggers spam filters, >10% risks blacklisting.
- Pricing and API reference: plans $0/$49/$79/$119 with credits/exports; overage $0.20/credit; endpoints, auth header `x-api-key`, rate limits, pagination max 50,000 records.

# L2 detail

- `#L1-L5` — Title, RoboLabs attribution, and purpose: teach an AI agent Apollo.io for finding/enriching B2B leads and exporting contacts.
- `#L6-L19` — "What This Is": agent capabilities (search 275M+ contacts, enrich, build/export lists, advise credits, manage sequences via API, format for Instantly) and how to load the file.
- `#L20-L32` — The Apollo workflow (define target, free company/people searches, enrich qualified contacts, export) and the key insight that searching is free and enriching costs credits.
- `#L33-L45` — Getting started: account creation, no credit card free plan, creating API key under Settings > Integrations > API, "Set as master key" for sequences.
- `#L46-L58` — Free plan limits table and note that paid plans start at $49/month with 5,000 credits/year and unlimited sequences.
- `#L59-L75` — Connecting an agent: APOLLO_API_KEY environment variable and optional Apollo MCP server install (`@thevgergroup/apollo-io-mcp`).
- `#L76-L94` — Step 1 define target: questions on industry, title, size, location, credit budget; good vs bad target examples.
- `#L95-L112` — Step 2 company search filters table, API endpoint `/mixed_companies/search`, and sample prompts.
- `#L113-L137` — Step 3 people search filters (title, seniority, location, email status, domains), endpoint `/mixed_people/api_search`, free but no emails returned; `"5,20"` employee range quirk; prompts.
- `#L138-L170` — Step 4 enrichment: costs (1 credit/email, 8/phone), returned fields, `/people/match` and `/people/bulk_match` endpoints, prompts, and six credit-conservation tips.
- `#L171-L183` — Exporting to CSV: 10 exports/month free, UI steps, API export option.
- `#L184-L212` — Exporting to Instantly: Apollo-to-Instantly field mapping table, prompts, and compatibility with Smartlead, Lemlist, HubSpot/Salesforce, Google Sheets.
- `#L213-L223` — Creating contacts with `run_dedupe: true` (Apollo doesn't auto-deduplicate) and `/contacts` endpoint.
- `#L224-L239` — Adding contacts to Apollo sequences: endpoint, free-plan 2 sequences, and safety flags (`sequence_no_email`, `sequence_unverified_email`, `sequence_active_in_other_campaigns` = `do_not_add`), prompts.
- `#L240-L263` — Compliance & safety: CAN-SPAM, GDPR, Australia Spam Act; domain safety (separate domains, SPF/DKIM/DMARC, 2–4 weeks warmup); data quality bounce thresholds (5%/10%) and secondary verification services.
- `#L264-L285` — Ready-to-use agent prompts for building lists, researching a company, enriching existing domains, checking credits, and setting up a sequence.
- `#L286-L298` — Pricing quick reference table (Free/Basic/Professional/Organization), credit costs, overage, and beginner recommendation.
- `#L299-L337` — API reference: base URL, `x-api-key` auth, docs link, endpoint table with credit costs, rate limits by plan, and pagination capped at 50,000 records (100/page × 500 pages).
- `#L338-L340` — Closing attribution: built by RoboLabs from Apollo.io API docs, MCP guides, and B2B prospecting best practices (2025–2026).
