-- La Compañía de Gatos — leads table
-- Run this in the Supabase SQL editor (or via the CLI) to provision the
-- contact-form backend.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: lock the table down. Inserts happen server-side with the
-- service-role key (which bypasses RLS), so no public policies are needed.
alter table public.leads enable row level security;

-- Optional: an index for sorting submissions by recency.
create index if not exists leads_created_at_idx
  on public.leads (created_at desc);
