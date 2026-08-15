# PayamakYar — Roadmap & Remaining Work

_Maintained by the master-agent. Status: `[ ]` todo · `[~]` in progress · `[x]` done._
_Last updated: 2026-08-15 (rebuilt from feature research — see `docs/FEATURES.md`)._

**MVP milestone = Phases 0–7.** At that point a connected Instagram shop can have
customer product-DMs auto-answered from its catalog, with non-product DMs flagged
for the owner. Phases 8–10 are enhancements & launch.

---

## Phase 0 — Foundations
- [ ] Choose monorepo tooling (npm workspaces) — master-agent
- [ ] Scaffold `apps/api` (NestJS) — backend-agent
- [ ] Scaffold `apps/web` (React + Vite + Tailwind) — frontend-agent
- [ ] Root `.env.example` + gitignore secrets — backend-agent
- [ ] Decide fate of legacy React Native code (owner question) — master-agent

## Phase 1 — Data model (PostgreSQL)
- [ ] Prisma setup + `DATABASE_URL` — database-agent
- [ ] users, shops — database-agent
- [ ] ig_accounts (encrypted tokens) — database-agent
- [ ] categories, products — database-agent
- [ ] conversations, messages — database-agent
- [ ] ai_settings (enabled, persona, language, rules) — database-agent
- [ ] audit_log (AI answers) — database-agent
- [ ] Seed script — database-agent

## Phase 2 — Auth & shop onboarding
- [ ] JWT register/login — backend-agent
- [ ] Shop profile CRUD — backend-agent
- [ ] Auth UI (login/register) — frontend-agent
- [ ] Multi-tenant isolation guards — backend-agent + security-agent

## Phase 3 — Catalog management
- [ ] Category CRUD API — backend-agent
- [ ] Product CRUD API (images, stock, attributes) — backend-agent
- [ ] Category + product management UI — frontend-agent
- [ ] Product search/filter — backend-agent + frontend-agent

## Phase 4 — AI configuration
- [ ] ai_settings API (enable, persona, language, "products-only" rule, hours) — backend-agent
- [ ] AI management panel UI — frontend-agent

## Phase 5 — AI answering engine
- [ ] OpenAI service behind provider-agnostic interface — backend-agent
- [ ] Intent classifier: product-question vs other — backend-agent
- [ ] Catalog retrieval/grounding for answers — backend-agent
- [ ] Confidence threshold → escalate to human — backend-agent
- [ ] Prompt-injection guardrails — backend-agent + security-agent
- [ ] Audit-log every AI answer — backend-agent

## Phase 6 — Instagram integration
- [ ] Meta app + OAuth connect flow — backend-agent
- [ ] Instagram connect UI — frontend-agent
- [ ] Webhook verify + receive DMs — backend-agent
- [ ] 24h-window tracking + human-agent tag — backend-agent
- [ ] Outbound send queue (rate limits 200/hr, 2/s) — backend-agent
- [ ] Enforce per-shop AI rules on live DMs — backend-agent

## Phase 7 — Inbox & conversation dashboard
- [ ] Conversation list + thread view — frontend-agent
- [ ] Flagged / needs-human queue — frontend-agent + backend-agent
- [ ] Manual reply + pause-AI-per-conversation (human handoff) — backend + frontend

## Phase 8 — Enhancements (V2)
- [ ] Comment-to-DM automation + keyword triggers — backend + frontend
- [ ] FAQ / knowledge base entries — backend + frontend
- [ ] Draft/suggest mode — backend + frontend
- [ ] Product variants + CSV import — database + backend + frontend
- [ ] Language auto-detect + multi-turn memory — backend-agent

## Phase 9 — Security & testing
- [ ] Auth/authz + tenant-isolation audit — security-agent
- [ ] Secrets + webhook signature verification review — security-agent
- [ ] Prompt-injection red-team — security-agent
- [ ] `npm audit` + dependency review — security-agent

## Phase 10 — Analytics, launch & deploy
- [ ] Usage/cost + automation-rate analytics — backend + frontend
- [ ] Meta app review submission — master-agent
- [ ] Deployment plan (DB, API, web, queue) — master-agent
- [ ] End-to-end DM flow test — master-agent

## Open questions for the owner
- Keep, remove, or repurpose the legacy React Native app?
- Primary language of the assistant / dashboard (Persian, English, both)?
- Do you already have a Meta developer account + Instagram Business account?
- Auto-reply fully automatic from day one, or start in draft/suggest mode?
