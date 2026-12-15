-- ===========================================================================
-- FreeToolsPro — WordPress-style CMS migration (Phase 9)
-- Run ONCE in Supabase Dashboard > SQL Editor. Safe to re-run: tables use
-- IF NOT EXISTS, policies are dropped-then-recreated, grants are idempotent.
-- Requires the base schema (RUN_THIS_IN_SUPABASE.sql grants incl.) to have
-- been applied first: it uses public.is_admin() from the base schema.
-- ===========================================================================

alter table public.blog_posts add column if not exists author_email text not null default '';
alter table public.resources add column if not exists author_email text not null default '';

-- ---------------------------------------------------------------------------
-- Roles: super_admin = row in admin_users (existing is_admin()); everyone
-- else gets their role from user_roles (default 'viewer' when no row).
-- ---------------------------------------------------------------------------
create table if not exists public.user_roles (
  email text primary key,
  role text not null default 'viewer' check (role in ('super_admin','administrator','editor','author','viewer')),
  created_by text not null default '',
  updated_at timestamptz not null default now()
);

create or replace function public.auth_email()
returns text language sql stable security definer set search_path = public as $$
  select email from auth.users where id = auth.uid();
$$;

create or replace function public.current_role()
returns text language sql stable security definer set search_path = public as $$
  select case
    when public.is_admin() then 'super_admin'
    else coalesce((select r.role from public.user_roles r where r.email = public.auth_email()), 'viewer')
  end;
$$;

create or replace function public.can_access_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (select 1 from public.user_roles r where r.email = public.auth_email());
$$;

create or replace function public.can_manage_content()
returns boolean language sql stable security definer set search_path = public as $$
  select public.current_role() in ('super_admin','administrator','editor');
$$;

create or replace function public.can_manage_settings()
returns boolean language sql stable security definer set search_path = public as $$
  select public.current_role() in ('super_admin','administrator');
$$;

-- ---------------------------------------------------------------------------
-- CMS tables
-- ---------------------------------------------------------------------------
create table if not exists public.tool_settings (
  slug text primary key,
  enabled boolean not null default true,
  featured boolean not null default false,
  homepage_visible boolean not null default true,
  custom_title text not null default '',
  custom_description text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.cms_pages (
  slug text primary key,
  title text not null,
  body_html text not null default '',
  status text not null default 'draft' check (status in ('draft','published','scheduled')),
  publish_at timestamptz,
  featured boolean not null default false,
  author text not null default '',
  author_email text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists cms_pages_status_idx on public.cms_pages (status, publish_at desc);

create table if not exists public.media_library (
  id uuid primary key default gen_random_uuid(),
  file_name text not null default '',
  file_path text not null default '',
  mime_type text not null default '',
  size_bytes bigint not null default 0,
  alt_text text not null default '',
  used_in text not null default '',
  created_by text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists media_library_created_idx on public.media_library (created_at desc);

create table if not exists public.seo_overrides (
  page_key text primary key,
  meta_title text not null default '',
  meta_description text not null default '',
  canonical_url text not null default '',
  robots text not null default '',
  og_title text not null default '',
  og_description text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.feedback_reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  email text not null default '',
  subject text not null default '',
  message text not null default '',
  rating int check (rating between 1 and 5),
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  admin_reply text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists feedback_status_created_idx on public.feedback_reviews (status, created_at desc);

create table if not exists public.cms_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.user_roles enable row level security;
alter table public.tool_settings enable row level security;
alter table public.cms_pages enable row level security;
alter table public.media_library enable row level security;
alter table public.seo_overrides enable row level security;
alter table public.feedback_reviews enable row level security;
alter table public.cms_settings enable row level security;

drop policy if exists "users can read own role" on public.user_roles;
create policy "users can read own role"
  on public.user_roles for select to authenticated using (email = public.auth_email() or public.is_admin());
drop policy if exists "super can manage user roles" on public.user_roles;
create policy "super can manage user roles"
  on public.user_roles for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "super can manage admin users" on public.admin_users;
create policy "super can manage admin users"
  on public.admin_users for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public can read tool settings" on public.tool_settings;
create policy "public can read tool settings"
  on public.tool_settings for select to anon using (true);
drop policy if exists "admins can manage tool settings" on public.tool_settings;
create policy "admins can manage tool settings"
  on public.tool_settings for all to authenticated using (public.can_manage_settings()) with check (public.can_manage_settings());

drop policy if exists "public can read published pages" on public.cms_pages;
create policy "public can read published pages"
  on public.cms_pages for select to anon using (status = 'published' and (publish_at is null or publish_at <= now()));
drop policy if exists "editors can manage pages" on public.cms_pages;
create policy "editors can manage pages"
  on public.cms_pages for all to authenticated using (public.can_manage_content()) with check (public.can_manage_content());
drop policy if exists "authors can manage own pages" on public.cms_pages;
create policy "authors can manage own pages"
  on public.cms_pages for all to authenticated
  using (public.current_role() = 'author' and author_email = public.auth_email())
  with check (public.current_role() = 'author' and author_email = public.auth_email());

drop policy if exists "editors can manage blog posts" on public.blog_posts;
create policy "editors can manage blog posts"
  on public.blog_posts for all to authenticated using (public.can_manage_content()) with check (public.can_manage_content());
drop policy if exists "authors can manage own blog posts" on public.blog_posts;
create policy "authors can manage own blog posts"
  on public.blog_posts for all to authenticated
  using (public.current_role() = 'author' and author_email = public.auth_email())
  with check (public.current_role() = 'author' and author_email = public.auth_email());

drop policy if exists "editors can manage resources" on public.resources;
create policy "editors can manage resources"
  on public.resources for all to authenticated using (public.can_manage_content()) with check (public.can_manage_content());

drop policy if exists "public can read media rows" on public.media_library;
create policy "public can read media rows"
  on public.media_library for select to anon using (true);
drop policy if exists "editors can manage media" on public.media_library;
create policy "editors can manage media"
  on public.media_library for all to authenticated using (public.can_manage_content()) with check (public.can_manage_content());

drop policy if exists "public can read seo overrides" on public.seo_overrides;
create policy "public can read seo overrides"
  on public.seo_overrides for select to anon using (true);
drop policy if exists "admins can manage seo overrides" on public.seo_overrides;
create policy "admins can manage seo overrides"
  on public.seo_overrides for all to authenticated using (public.can_manage_settings()) with check (public.can_manage_settings());

drop policy if exists "public can send feedback" on public.feedback_reviews;
create policy "public can send feedback"
  on public.feedback_reviews for insert to anon with check (status = 'new');
drop policy if exists "admin users can read feedback" on public.feedback_reviews;
create policy "admin users can read feedback"
  on public.feedback_reviews for select to authenticated using (public.can_access_admin());
drop policy if exists "editors can manage feedback" on public.feedback_reviews;
create policy "editors can manage feedback"
  on public.feedback_reviews for all to authenticated using (public.can_manage_content()) with check (public.can_manage_content());

drop policy if exists "public can read cms settings" on public.cms_settings;
create policy "public can read cms settings"
  on public.cms_settings for select to anon using (true);
drop policy if exists "admins can manage cms settings" on public.cms_settings;
create policy "admins can manage cms settings"
  on public.cms_settings for all to authenticated using (public.can_manage_settings()) with check (public.can_manage_settings());

drop policy if exists "admins can update website settings" on public.website_settings;
create policy "admins can update website settings"
  on public.website_settings for all to authenticated using (public.can_manage_settings()) with check (public.can_manage_settings());
drop policy if exists "admins can update ads settings" on public.ads_settings;
create policy "admins can update ads settings"
  on public.ads_settings for all to authenticated using (public.can_manage_settings()) with check (public.can_manage_settings());
drop policy if exists "administrators can manage ai config" on public.ai_tools_config;
create policy "administrators can manage ai config"
  on public.ai_tools_config for all to authenticated using (public.current_role() = 'administrator') with check (public.current_role() = 'administrator');

-- ---------------------------------------------------------------------------
-- Media storage bucket (public read, content managers write)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
drop policy if exists "public read media files" on storage.objects;
create policy "public read media files"
  on storage.objects for select to anon using (bucket_id = 'media');
drop policy if exists "editors can manage media files" on storage.objects;
create policy "editors can manage media files"
  on storage.objects for all to authenticated using (bucket_id = 'media' and public.can_manage_content()) with check (bucket_id = 'media' and public.can_manage_content());

-- ---------------------------------------------------------------------------
-- Privileges (SQL-editor-created tables get none automatically)
-- ---------------------------------------------------------------------------
grant select on public.tool_settings, public.cms_pages, public.media_library, public.seo_overrides, public.cms_settings to anon;
grant insert on public.feedback_reviews to anon;
grant select on public.user_roles, public.tool_settings, public.cms_pages, public.media_library, public.seo_overrides, public.cms_settings, public.feedback_reviews to authenticated;
grant select, insert, update, delete on public.user_roles, public.admin_users to authenticated;
grant select, insert, update, delete on public.tool_settings, public.cms_pages, public.media_library, public.seo_overrides, public.cms_settings, public.feedback_reviews to authenticated;
grant select, insert, update, delete on public.blog_posts, public.resources to authenticated;
grant select, insert, update, delete on public.website_settings, public.ads_settings, public.ai_tools_config to authenticated;
alter table public.cms_pages add column if not exists image_path text not null default '';
