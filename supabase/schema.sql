-- Topdeck — Supabase Postgres Schema & Row Level Security (Idempotent)
-- Run this entire script in the Supabase SQL Editor (Project -> SQL Editor -> New query).
-- Creates per-user cloud storage for schemaVersion 2 decks (including snapshot history)
-- and user preferences (saved ZIP code + Buy/Local "owned" card map).

-- 1. Shared updated_at trigger function
create or replace function public.topdeck_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

-- 2. Per-user decks table (stores full schemaVersion 2 deck payload + history)
create table if not exists public.topdeck_decks (
  user_id uuid not null references auth.users(id) on delete cascade,
  deck_id text not null,
  name text not null,
  format text not null,
  schema_version integer not null default 2,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, deck_id)
);

create index if not exists topdeck_decks_user_updated_idx
  on public.topdeck_decks (user_id, updated_at desc);

drop trigger if exists trg_topdeck_decks_updated_at on public.topdeck_decks;
create trigger trg_topdeck_decks_updated_at
  before update on public.topdeck_decks
  for each row
  execute function public.topdeck_set_updated_at();

-- 3. Per-user preferences table (ZIP code + Have/Need owned cards map)
create table if not exists public.topdeck_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  zip text,
  owned jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_topdeck_preferences_updated_at on public.topdeck_preferences;
create trigger trg_topdeck_preferences_updated_at
  before update on public.topdeck_preferences
  for each row
  execute function public.topdeck_set_updated_at();

-- 4. Lock down table privileges & enable strict Row Level Security (RLS)
revoke all on public.topdeck_decks, public.topdeck_preferences from anon;
grant select, insert, update, delete
  on public.topdeck_decks, public.topdeck_preferences
  to authenticated;

alter table public.topdeck_decks enable row level security;
alter table public.topdeck_preferences enable row level security;

-- 5. RLS Policies for public.topdeck_decks (owner-only via auth.uid() = user_id)
drop policy if exists "topdeck_decks_select_own" on public.topdeck_decks;
create policy "topdeck_decks_select_own"
  on public.topdeck_decks
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "topdeck_decks_insert_own" on public.topdeck_decks;
create policy "topdeck_decks_insert_own"
  on public.topdeck_decks
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "topdeck_decks_update_own" on public.topdeck_decks;
create policy "topdeck_decks_update_own"
  on public.topdeck_decks
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "topdeck_decks_delete_own" on public.topdeck_decks;
create policy "topdeck_decks_delete_own"
  on public.topdeck_decks
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- 6. RLS Policies for public.topdeck_preferences (owner-only via auth.uid() = user_id)
drop policy if exists "topdeck_preferences_select_own" on public.topdeck_preferences;
create policy "topdeck_preferences_select_own"
  on public.topdeck_preferences
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "topdeck_preferences_insert_own" on public.topdeck_preferences;
create policy "topdeck_preferences_insert_own"
  on public.topdeck_preferences
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "topdeck_preferences_update_own" on public.topdeck_preferences;
create policy "topdeck_preferences_update_own"
  on public.topdeck_preferences
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "topdeck_preferences_delete_own" on public.topdeck_preferences;
create policy "topdeck_preferences_delete_own"
  on public.topdeck_preferences
  for delete
  to authenticated
  using (auth.uid() = user_id);
