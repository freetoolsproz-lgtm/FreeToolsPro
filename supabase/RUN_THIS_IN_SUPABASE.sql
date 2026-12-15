-- ===========================================================================
-- FreeToolsPro — RUN THIS FILE IN SUPABASE SQL EDITOR (Phase 7/8 tables)
-- Paste the WHOLE file into Supabase Dashboard > SQL Editor > New query,
-- then press Run ONCE.
--
-- SAFE TO RUN MORE THAN ONCE: every statement is idempotent
-- (tables/indexes use IF NOT EXISTS, policies are dropped-then-recreated,
--  the storage bucket insert uses ON CONFLICT DO NOTHING).
--
-- Do NOT re-run the old full schema.sql if you already had the base tables:
-- its plain CREATE POLICY statements fail with "policy already exists"
-- and stop the script before the new tables below are created.
-- This file contains ONLY the new tables, so it runs cleanly either way.
-- ===========================================================================

create extension if not exists "pgcrypto";

-- Prerequisite used by every admin policy below (created if missing).
create table if not exists public.admin_users (
  email text primary key,
  role text not null default 'admin' check (role = 'admin')
);

-- Helper: is the current Supabase auth user an admin?
-- (Fixed version: matches auth.users.id to auth.uid(). The old schema.sql
--  compared the user's EMAIL to auth.uid()::text, which never matches and
--  made every admin policy silently deny access.)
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
    where a.id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------------
-- 1) Blog posts (Admin > Blog Manager)
-- ---------------------------------------------------------------------------
create table if not exists public.blog_posts (
  slug text primary key,
  title text not null,
  description text not null default '',
  category text not null default 'tips-and-tricks',
  tags text[] not null default '{}',
  body_html text not null default '',
  faqs jsonb not null default '[]'::jsonb,
  tools text[] not null default '{}',
  image_path text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  author text not null default 'FreeToolsPro Editorial Team',
  status text not null default 'draft' check (status in ('draft','published','scheduled')),
  publish_at timestamptz,
  featured boolean not null default false,
  trending boolean not null default false,
  popular_rank int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists blog_posts_status_publish_idx on public.blog_posts (status, publish_at desc);
alter table public.blog_posts enable row level security;
drop policy if exists "public can read published due posts" on public.blog_posts;
create policy "public can read published due posts"
  on public.blog_posts for select to anon using (status = 'published' and (publish_at is null or publish_at <= now()));
drop policy if exists "admin can manage blog posts" on public.blog_posts;
create policy "admin can manage blog posts"
  on public.blog_posts for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- 2) Resources library (Admin > Resources Manager)
-- ---------------------------------------------------------------------------
create table if not exists public.resources (
  slug text primary key,
  title text not null,
  description text not null default '',
  category text not null default 'pdf-templates',
  file_name text not null default '',
  file_url text not null default '',
  format text not null default '',
  size_label text not null default '',
  license text not null default '',
  tools text[] not null default '{}',
  featured boolean not null default false,
  downloads int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists resources_category_idx on public.resources (category, featured desc);
alter table public.resources enable row level security;
drop policy if exists "public can read resources" on public.resources;
create policy "public can read resources"
  on public.resources for select to anon using (true);
drop policy if exists "admin can manage resources" on public.resources;
create policy "admin can manage resources"
  on public.resources for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- 3) AI tools configuration (Admin > AI Tools)
-- ---------------------------------------------------------------------------
create table if not exists public.ai_tools_config (
  slug text primary key,
  status text not null default 'active' check (status in ('active','maintenance','off')),
  featured boolean not null default false,
  note text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.ai_tools_config enable row level security;
drop policy if exists "public can read ai config" on public.ai_tools_config;
create policy "public can read ai config"
  on public.ai_tools_config for select to anon using (true);
drop policy if exists "admin can manage ai config" on public.ai_tools_config;
create policy "admin can manage ai config"
  on public.ai_tools_config for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- 4) Advertisement settings (Admin > Advertisements; single row id=1)
-- ---------------------------------------------------------------------------
create table if not exists public.ads_settings (
  id int primary key check (id = 1),
  publisher_id text not null default '',
  ads_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.ads_settings enable row level security;
drop policy if exists "public can read ads settings" on public.ads_settings;
create policy "public can read ads settings"
  on public.ads_settings for select to anon using (true);
drop policy if exists "admin can manage ads settings" on public.ads_settings;
create policy "admin can manage ads settings"
  on public.ads_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- 5) Website settings (Admin > Website Settings; single row id=1)
-- ---------------------------------------------------------------------------
create table if not exists public.website_settings (
  id int primary key check (id = 1),
  site_name text not null default 'FreeToolsPro',
  contact_email text not null default '',
  github_url text not null default '',
  x_url text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.website_settings enable row level security;
drop policy if exists "public can read website settings" on public.website_settings;
create policy "public can read website settings"
  on public.website_settings for select to anon using (true);
drop policy if exists "admin can manage website settings" on public.website_settings;
create policy "admin can manage website settings"
  on public.website_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- 6) Storage bucket for downloadable resource files (LAST on purpose:
--    even if storage permissions differ on a project, tables 1-5 above
--    are already created by the time this runs.)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('resources', 'resources', true)
on conflict (id) do nothing;
drop policy if exists "public read resource files" on storage.objects;
create policy "public read resource files"
  on storage.objects for select to anon using (bucket_id = 'resources');
drop policy if exists "admin write resource files" on storage.objects;
create policy "admin write resource files"
  on storage.objects for all to authenticated using (bucket_id = 'resources' and public.is_admin()) with check (bucket_id = 'resources' and public.is_admin());

-- ---------------------------------------------------------------------------
-- Privileges (REQUIRED): tables created from the SQL editor do NOT get
-- anon/authenticated grants automatically. Without these statements every
-- REST call fails with 42501 "permission denied for table ...".
-- RLS policies above still control which rows each role can see/write.
-- ---------------------------------------------------------------------------
grant select, insert on public.visitors to anon;
grant select, insert on public.page_visits to anon;
grant select, insert on public.tool_usage to anon;
grant select on public.blog_posts to anon;
grant select on public.resources to anon;
grant select on public.ai_tools_config to anon;
grant select on public.ads_settings to anon;
grant select on public.website_settings to anon;
grant select on public.visitors to authenticated;
grant select on public.page_visits to authenticated;
grant select on public.tool_usage to authenticated;
grant select, insert on public.admin_activity to authenticated;
grant select on public.admin_users to authenticated;
grant select, insert, update, delete on public.blog_posts to authenticated;
grant select, insert, update, delete on public.resources to authenticated;
grant select, insert, update, delete on public.ai_tools_config to authenticated;
grant select, insert, update, delete on public.ads_settings to authenticated;
grant select, insert, update, delete on public.website_settings to authenticated;
