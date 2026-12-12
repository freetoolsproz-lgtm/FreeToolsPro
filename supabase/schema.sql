-- ===========================================================================
-- FreeToolsPro — Supabase schema for the analytics backend
-- Tables: visitors, page_visits, tool_usage, admin_users, admin_activity
-- RLS: public can insert tracking rows (anon); reads require admin role.
-- ===========================================================================

create extension if not exists "pgcrypto";

-- Admin accounts (email must exist in Supabase Auth too)
create table if not exists public.admin_users (
  email text primary key,
  role text not null default 'admin' check (role = 'admin')
);

-- One row per unique visitor (identified by session id stored in the browser)
create table if not exists public.visitors (
  id uuid primary key default gen_random_uuid(),
  country text not null default 'Unknown',
  city text not null default 'Unknown',
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

-- Every tracked page view (route change / initial load)
create table if not exists public.page_visits (
  id uuid default gen_random_uuid(),
  visitor_id uuid references public.visitors(id) on delete cascade,
  country text not null default 'Unknown',
  city text not null default 'Unknown',
  path text not null default '/',
  source text not null default 'direct',
  created_at timestamptz not null default now()
);

-- Every tracked tool usage (tool slug)
create table if not exists public.tool_usage (
  id uuid default gen_random_uuid(),
  tool text not null,
  created_at timestamptz not null default now()
);

-- Admin actions (login, logout, profile update, password change)
create table if not exists public.admin_activity (
  id uuid default gen_random_uuid(),
  admin_email text not null,
  action text not null,
  created_at timestamptz not null default now()
);

-- Helper: is the current Supabase auth user an admin?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users u
    join auth.users a on a.email = u.email
    where a.email = auth.uid()::text
  );
$$;

-- RLS
alter table public.visitors enable row level security;
alter table public.page_visits enable row level security;
alter table public.tool_usage enable row level security;
alter table public.admin_activity enable row level security;
alter table public.admin_users enable row level security;

-- Public tracking inserts (anon key is used by the tracking script).
create policy "anon can insert visitors"
  on public.visitors for insert to anon with check (true);
create policy "anon can insert page_visits"
  on public.page_visits for insert to anon with check (true);
create policy "anon can insert tool_usage"
  on public.tool_usage for insert to anon with check (true);

-- Admin-only reads (is_admin() checks the auth.uid() of the caller).
create policy "admin can select visitors"
  on public.visitors for select using (public.is_admin());
create policy "admin can select page_visits"
  on public.page_visits for select using (public.is_admin());
create policy "admin can select tool_usage"
  on public.tool_usage for select using (public.is_admin());
create policy "admin can select admin_activity"
  on public.admin_activity for select using (public.is_admin());
create policy "admin can insert admin_activity"
  on public.admin_activity for insert to authenticated using (public.is_admin());
create policy "admin can select admin_users"
  on public.admin_users for select using (public.is_admin());
