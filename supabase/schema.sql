-- LeapAI form submissions. Run in the Supabase SQL editor.
create extension if not exists "pgcrypto";

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('early_access','partnership','funding','contact')),
  payload jsonb not null,
  privacy_consent boolean not null default false check (privacy_consent = true),
  consented_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists submissions_kind_created_idx on public.submissions (kind, created_at desc);

-- Row level security on, with no public policies: the browser can never read or write this table.
-- The Next.js API route writes with the service role key, which bypasses RLS. Never expose that key to the browser.
alter table public.submissions enable row level security;
