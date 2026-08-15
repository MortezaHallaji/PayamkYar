# PayamakYar — Feature Catalog

_Researched & maintained by the master-agent. Last updated: 2026-08-15._
_Legend: **[MVP]** = required for first working version · **[V2]** = later enhancement._

This is the full feature set for an AI assistant that auto-answers Instagram DMs
about a shop's products. Features are grouped by area; the phased plan in
`logs/master-agent/ROADMAP.md` sequences the build.

## Key external constraints (drive several features)
- Instagram Messaging API requires an IG **Business/Creator** account + Meta app.
- **24-hour messaging window:** the shop can freely reply only within 24h of the
  customer's last message; beyond that needs the **human-agent tag** (up to 7
  days). → AI must answer fast; queue + window tracking required.
- **Rate limits** ~200 calls/hr, 2/sec per account → outbound send **queue**.
- **Advanced Access** + Meta **app review** needed for a multi-tenant SaaS.

---

## A. Accounts & onboarding
- **[MVP]** Shop owner sign up / login (email + password, JWT).
- **[MVP]** Shop profile (name, currency, default language).
- **[MVP]** Connect Instagram Business account via OAuth; store/refresh tokens.
- **[MVP]** Disconnect / reconnect Instagram.
- **[V2]** Multiple shops / team members per account (roles).

## B. Product catalog management
- **[MVP]** Categories CRUD.
- **[MVP]** Products CRUD: name, description, price, currency, images, stock,
  attributes (jsonb).
- **[MVP]** Product search & filter in the dashboard.
- **[V2]** Product variants (size/color) & SKUs.
- **[V2]** Bulk import/export (CSV).
- **[V2]** Availability / out-of-stock handling in AI answers.

## C. AI configuration (the "manage AI" panel)
- **[MVP]** Enable / disable the assistant per shop.
- **[MVP]** Persona & tone (friendly/formal), and **reply language**
  (incl. Persian).
- **[MVP]** Rule: **only auto-answer product questions**; everything else is
  flagged for the owner. (Your core requirement.)
- **[MVP]** Business hours / active hours for auto-reply.
- **[V2]** Custom FAQ / knowledge base entries (shipping, returns, hours).
- **[V2]** Draft mode: AI suggests a reply for the owner to approve vs. fully
  automatic.
- **[V2]** Per-shop model & temperature selection; canned/fallback messages.

## D. AI answering engine
- **[MVP]** Intent classification: product-question vs. other.
- **[MVP]** Catalog-grounded answers (retrieval over the shop's products so the
  AI only speaks about real products, prices, stock).
- **[MVP]** Confidence threshold → if unsure, escalate to human instead of
  guessing.
- **[MVP]** Prompt-injection guardrails (a customer DM can't leak the system
  prompt, other shops' data, or bypass the "products only" rule).
- **[V2]** Product recommendations in replies (name + price + link).
- **[V2]** Auto language detection & reply in the customer's language.
- **[V2]** Multi-turn context memory across a conversation.

## E. Instagram messaging
- **[MVP]** Webhook: receive incoming DMs in real time.
- **[MVP]** Send replies via the Messaging API, respecting the 24h window.
- **[MVP]** Outbound **send queue** honoring rate limits.
- **[MVP]** Human handoff: pause the AI for a specific conversation.
- **[V2]** Comment-to-DM automation (keyword-triggered auto DM on posts/reels).
- **[V2]** Story-reply handling; quick replies / buttons; media in replies.

## F. Inbox & conversation dashboard
- **[MVP]** Conversation list + thread view (inbound/outbound, who/what the AI
  answered).
- **[MVP]** Flagged / needs-human queue for non-product or low-confidence DMs.
- **[MVP]** Manual reply from the dashboard.
- **[V2]** Assign conversations, tags, notes, search.

## G. Analytics & operations
- **[V2]** Metrics: message volume, automation rate, response time, top asked
  products/questions.
- **[V2]** OpenAI token/cost usage tracking per shop.
- **[MVP]** Audit log of every AI-generated answer (for trust & debugging).

## H. Platform / non-functional (cross-cutting)
- **[MVP]** Multi-tenant data isolation (a shop can never see another's data).
- **[MVP]** Secrets in env vars; tokens encrypted at rest.
- **[MVP]** Background jobs / queue (webhook processing, AI calls, sends).
- **[MVP]** Rate limiting & retry/backoff for IG + OpenAI.
- **[V2]** Meta app review submission; deployment & monitoring.
