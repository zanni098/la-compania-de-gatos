# La Compañía de Gatos

Marketing site for **La Compañía de Gatos** — an AI-agent automation studio that
designs, deploys, and operates fleets of AI agents that run like a company.

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**,
with a **Supabase**-backed contact form. Design inspired by
[mistral.ai](https://mistral.ai).

## Sections

- **Hero** — positioning + headline stats
- **Marquee** — the agent stack we build & orchestrate
- **What we build** — multi-runtime ops, governed orchestration, multi-platform bots, custom MCP tooling
- **Runtimes** — the five agent runtimes (OpenClaw, OpenCode, ClawCode, Hermes, Pi)
- **Orchestration** — Paperclip org chart, budgets & governance
- **Platforms** — Telegram, WhatsApp, Discord, Slack
- **Contact** — Supabase-backed lead form (`/api/contact`)

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Contact-form backend (Supabase)

The contact form posts to `app/api/contact/route.ts`. It works out of the box in
**demo mode** (validates + accepts submissions without persisting). To persist
leads to Supabase:

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL editor to create
   the `leads` table.
3. Set the following environment variables (locally in `.env.local`, and in
   Vercel project settings):

   ```
   SUPABASE_URL=https://<project-ref>.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
   ```

   The service-role key is used **server-side only** and is never exposed to the
   browser.

## Deploy

Deployed on **Vercel**. Push to the default branch to trigger a production
deploy, or run `vercel --prod`.

## Tech

- Next.js 16 · React 19
- Tailwind CSS v4
- `@supabase/supabase-js`
