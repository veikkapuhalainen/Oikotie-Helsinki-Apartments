-- Oikotie-Haku initial schema
-- Run once via: supabase db push  (or paste into Supabase SQL editor)
--
-- Tables:
--   profiles                 mirror of auth.users, populated by trigger
--   favorites                per-user favorited Oikotie listings + notes
--   favorite_price_history   append-only price snapshots for favorites
--   saved_searches           per-user named filter sets + email-alert toggle
--   alerted_listings         dedup guard: a listing is emailed at most
--                            once per saved search

set search_path = public, extensions;

------------------------------------------------------------------------
-- profiles
------------------------------------------------------------------------
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles: select own" on public.profiles;
create policy "profiles: select own"
  on public.profiles for select
  using (id = auth.uid());

drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own"
  on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid());

-- Auto-create a profiles row whenever a new auth user is inserted.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

------------------------------------------------------------------------
-- favorites
------------------------------------------------------------------------
create table if not exists public.favorites (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references auth.users(id) on delete cascade,
  listing_id        text not null,
  listing_snapshot  jsonb not null default '{}'::jsonb,
  notes             text default '',
  removed_at        timestamptz,
  created_at        timestamptz not null default now(),
  unique (user_id, listing_id)
);

create index if not exists favorites_user_idx on public.favorites (user_id);
create index if not exists favorites_listing_idx on public.favorites (listing_id);

alter table public.favorites enable row level security;

drop policy if exists "favorites: own row select" on public.favorites;
create policy "favorites: own row select"
  on public.favorites for select
  using (user_id = auth.uid());

drop policy if exists "favorites: own row insert" on public.favorites;
create policy "favorites: own row insert"
  on public.favorites for insert
  with check (user_id = auth.uid());

drop policy if exists "favorites: own row update" on public.favorites;
create policy "favorites: own row update"
  on public.favorites for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "favorites: own row delete" on public.favorites;
create policy "favorites: own row delete"
  on public.favorites for delete
  using (user_id = auth.uid());

------------------------------------------------------------------------
-- favorite_price_history
------------------------------------------------------------------------
create table if not exists public.favorite_price_history (
  id            uuid primary key default gen_random_uuid(),
  favorite_id   uuid not null references public.favorites(id) on delete cascade,
  price         integer,
  price_per_sqm integer,
  checked_at    timestamptz not null default now()
);

create index if not exists price_history_favorite_idx
  on public.favorite_price_history (favorite_id, checked_at desc);

alter table public.favorite_price_history enable row level security;

drop policy if exists "price_history: select via favorite owner" on public.favorite_price_history;
create policy "price_history: select via favorite owner"
  on public.favorite_price_history for select
  using (
    exists (
      select 1 from public.favorites f
      where f.id = favorite_price_history.favorite_id
        and f.user_id = auth.uid()
    )
  );

-- Writes go through the service role from the cron; no user-facing insert policy.

------------------------------------------------------------------------
-- saved_searches
------------------------------------------------------------------------
create table if not exists public.saved_searches (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users(id) on delete cascade,
  name             text not null,
  filters          jsonb not null default '{}'::jsonb,
  email_alerts     boolean not null default true,
  last_alerted_at  timestamptz,
  created_at       timestamptz not null default now()
);

create index if not exists saved_searches_user_idx on public.saved_searches (user_id);

alter table public.saved_searches enable row level security;

drop policy if exists "saved_searches: own row select" on public.saved_searches;
create policy "saved_searches: own row select"
  on public.saved_searches for select
  using (user_id = auth.uid());

drop policy if exists "saved_searches: own row insert" on public.saved_searches;
create policy "saved_searches: own row insert"
  on public.saved_searches for insert
  with check (user_id = auth.uid());

drop policy if exists "saved_searches: own row update" on public.saved_searches;
create policy "saved_searches: own row update"
  on public.saved_searches for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "saved_searches: own row delete" on public.saved_searches;
create policy "saved_searches: own row delete"
  on public.saved_searches for delete
  using (user_id = auth.uid());

------------------------------------------------------------------------
-- alerted_listings  (dedup guard for the daily digest)
------------------------------------------------------------------------
create table if not exists public.alerted_listings (
  saved_search_id uuid not null references public.saved_searches(id) on delete cascade,
  listing_id      text not null,
  alerted_at      timestamptz not null default now(),
  primary key (saved_search_id, listing_id)
);

alter table public.alerted_listings enable row level security;

drop policy if exists "alerted_listings: select via search owner" on public.alerted_listings;
create policy "alerted_listings: select via search owner"
  on public.alerted_listings for select
  using (
    exists (
      select 1 from public.saved_searches s
      where s.id = alerted_listings.saved_search_id
        and s.user_id = auth.uid()
    )
  );

-- Writes go through the service role from the cron; no user-facing insert policy.
