# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

> **Read this first.** This project runs **Next.js 16 / React 19 / Tailwind CSS
> v4** — newer than most training data. APIs and conventions differ from older
> Next.js. Per `AGENTS.md`, consult `node_modules/next/dist/docs/` before
> writing framework code, and heed deprecation notices.

## What this is

Marketing site for **La Compañía de Gatos**, an AI-agent automation studio. It's
a multi-page Next.js App Router site with a token-driven design system modelled
on mistral.ai, plus two API routes (a Supabase-backed contact form and an
optional Didit identity-verification flow). Both API routes are designed to
degrade gracefully — they run without their external services configured.

## Commands

```bash
npm install
npm run dev      # dev server at http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint (flat config, eslint-config-next core-web-vitals + ts)
```

There is no test suite. `npm run lint` and `npm run build` (which type-checks)
are the verification gates.

## Architecture

### Routing & pages
- App Router under `app/`. Each marketing section is its own route segment
  (`about`, `pricing`, `platforms`, `runtimes`, `orchestration`, `what-we-build`,
  `refund`, `terms`, `privacy`, `contact`, `verify`, `verify/complete`).
- `app/layout.tsx` is the global shell: loads Inter + Geist Mono fonts as CSS
  variables, sets site-wide `metadata` (title template, OpenGraph), and wraps
  every page in `<SiteHeader>` / `<SiteFooter>`. Per-page SEO is set by
  exporting a `metadata` object from the page.

### Content is data, not markup
`lib/content.ts` holds the site's copy as exported typed constants (`RUNTIMES`,
`SERVICES`, `PLATFORMS`, `STATS`, `STACK`, etc.). Pages and components map over
these arrays rather than hard-coding text. **To change site copy, edit
`lib/content.ts`** before touching JSX.

### Design system (Tailwind v4, token-driven)
- `app/globals.css` defines the whole design language via `@theme inline` CSS
  custom properties (colors like `--color-ink`, `--color-brand`, `--color-line`;
  fonts; radii) and a set of hand-written utility/component classes:
  `.container-x`, `.eyebrow`, `.display` / `.display-sm`, `.lede`, the `.btn`
  family (`.btn-primary`, `.btn-brand`, `.btn-secondary`, `.btn-on-dark`,
  `.btn-ghost-dark`), `.dotgrid`, etc.
- Tailwind v4 is wired through PostCSS (`postcss.config.mjs`, no
  `tailwind.config`). Theme tokens are consumed as Tailwind utilities (e.g.
  `text-ink`, `border-line`, `bg-bg`). **Reuse these tokens and classes** instead
  of introducing raw hex values or one-off styles. The accent yellow
  (`--color-brand`) is used sparingly by design.
- `components/ui.tsx` holds shared presentational primitives (`PageHeader`,
  `ArrowLink`, `CTABand`, `Marquee`, …). Other `components/*` are larger blocks
  (`SiteHeader`, `SiteFooter`, `ContactForm`, `VerifyPanel`, `LegalShell`,
  `Logo`).

### API routes (graceful degradation is the pattern)
- `app/api/contact/route.ts` — POST handler for the lead form. Validates
  name/email/message server-side, then either inserts into Supabase or, when
  Supabase env vars are absent, runs in **demo mode** (logs and returns success
  without persisting). Both routes set `export const runtime = "nodejs"`.
- `lib/supabase.ts` — `getSupabaseAdmin()` builds a service-role client and
  returns `null` when env vars are unset; `isSupabaseConfigured()` gates the
  demo-mode branch. The service-role key is **server-side only**.
- `app/api/verify/route.ts` — POST handler that creates a one-off Didit
  verification session. Returns `{ configured: false }` (HTTP 503) when
  `DIDIT_API_KEY` is unset. Workflow id resolution prefers `DIDIT_WORKFLOW_ID`,
  then discovers one via the Didit API, preferring the account default → a KYC
  workflow → the first available. The flow is intentionally stateless: it stores
  nothing about the user and uses a random `vendor_data` correlation id.

When adding features that depend on an external service, follow this same
pattern: detect missing config and degrade to a working no-op rather than
throwing.

### Database
`supabase/schema.sql` provisions the `leads` table. RLS is enabled and **no
public policies are defined** — inserts only work via the server-side
service-role key (which bypasses RLS). Run it in the Supabase SQL editor.

## Environment variables
- `.env.example` documents the Supabase vars: `SUPABASE_URL`,
  `SUPABASE_SERVICE_ROLE_KEY` (server-only; leave unset for demo mode).
- The verify route additionally reads `DIDIT_API_KEY` and (optionally)
  `DIDIT_WORKFLOW_ID` — not yet in `.env.example`. Unset = verification disabled.
- Local secrets go in `.env.local` (gitignored).

## Conventions
- TypeScript strict mode; import alias `@/*` maps to the repo root
  (`@/components/...`, `@/lib/...`).
- Pages and shared UI are server components by default; mark interactive
  components (`ContactForm`, `VerifyPanel`) with `"use client"`.

## Deploy
Deployed on **Vercel**. Pushing to the default branch triggers a production
deploy; `vercel --prod` deploys manually. Set the Supabase (and any Didit) env
vars in Vercel project settings.
