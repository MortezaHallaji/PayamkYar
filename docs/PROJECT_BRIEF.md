# PayamakYar — Project Brief

**Every sub-agent MUST read this file before starting work.**

## What we are building
PayamakYar is an **AI assistant for online shops**. The ultimate purpose is to
**automatically answer Instagram Direct Messages** from customers about a shop's
products, correctly and in the shop's voice.

The shop owner configures everything through an **admin panel**, then the AI
handles incoming customer DMs on Instagram.

## Core user stories
1. As a shop owner, I can sign up / log in to the panel.
2. I can create **categories** and add **products** (name, description, price,
   images, stock, attributes) under them.
3. I can **connect my Instagram account** so the assistant can read/reply to DMs.
4. I can **manage the AI**: enable/disable it, set its tone/persona, and set
   rules — e.g. "only auto-answer DMs that ask about products; leave everything
   else for me."
5. Incoming Instagram DMs are classified; product questions are answered
   automatically using the shop's product catalog; other DMs are flagged for the
   owner.
6. I can review a **conversation/message history** and see what the AI answered.

## Confirmed tech stack (do not change without asking the owner)
- **Database:** PostgreSQL.
- **Backend/API:** Node.js + **NestJS** (TypeScript). ORM: Prisma (preferred) or
  TypeORM. REST API. Handles Instagram webhooks + OpenAI calls.
- **Admin panel:** **Separate web dashboard** — React + **Tailwind CSS**
  (Vite). This is the primary frontend.
- **AI provider:** **OpenAI API** (chat completions / responses). Keep the AI
  layer behind a small interface so the model can be swapped later.
- The existing **React Native** code in the repo root is legacy scaffold; the
  active product is the web dashboard + API. Do not delete RN files without the
  owner's confirmation.

## Proposed repository layout (master-agent may refine)
```
/apps
  /api      NestJS backend (owned by backend-agent)
  /web      React + Tailwind admin dashboard (owned by frontend-agent)
/prisma     or /apps/api/prisma — schema & migrations (owned by database-agent)
/docs       specs, architecture, this brief
/logs       dated work logs (all agents write here — see below)
```

## External integrations
- **Instagram Graph API** (Messaging / Instagram Messaging via Meta) for reading
  and sending DMs + webhooks. Requires a Meta app, page/IG business account,
  and webhook verification. Secrets go in env vars, never in code.
- **OpenAI API** — key in env var `OPENAI_API_KEY`.

## Non-negotiable rules for every agent
1. **Read this brief and your own agent `.md` file first.**
2. **Log every unit of work** — see `logs/README.md` for the exact format.
3. **Never commit secrets.** Use `.env` + `.env.example`.
4. **Stay in your lane.** If work belongs to another agent, note it in your log
   and tell the master-agent instead of doing it yourself.
5. When unsure about scope or requirements, **ask a question** rather than guess.
