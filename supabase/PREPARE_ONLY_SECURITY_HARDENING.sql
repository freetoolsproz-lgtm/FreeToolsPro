-- ===========================================================================
-- FREE TOOLSPRO — PREPARED ONLY. DO NOT RUN WITHOUT OWNER REVIEW/APPROVAL.
-- File: supabase/PREPARE_ONLY_SECURITY_HARDENING.sql (2026-12-16)
--
-- Purpose: remove an unnecessary anon SELECT grant on the three analytics
-- tables. The public tracking script (analytics.js) only INSERTS rows; the
-- admin dashboard reads them with the authenticated (admin) role. Removing
-- the anon SELECT grant reduces the anonymous surface without touching any
-- data, policies or admin access. This is idempotent and reversible.
--
-- Pre-flight evidence:
--   live anon SELECT on visitors/page_visits/tool_usage returns [] because
--   RLS has no anon SELECT policy (so no data is exposed today).
--   admin_users / user_roles / feedback_reviews correctly return 42501.
-- ===========================================================================

-- 1) Revoke the unused anon SELECT privilege. INSERT stays intact so the
--    public tracking script keeps working.
revoke select on public.visitors from anon;
revoke select on public.page_visits from anon;
revoke select on public.tool_usage from anon;

-- 2) Make the intent explicit and idempotent (re-assert INSERT only).
grant insert on public.visitors to anon;
grant insert on public.page_visits to anon;
grant insert on public.tool_usage to anon;

-- 3) Explicitly confirm no anon privileges on sensitive tables (idempotent;
--    these grants were never given, so this is a no-op on a correct project).
revoke all on public.admin_users from anon;
revoke all on public.user_roles from anon;
revoke all on public.feedback_reviews from anon;

-- 4) Authenticated role keeps read access for the admin dashboard.
grant select on public.visitors to authenticated;
grant select on public.page_visits to authenticated;
grant select on public.tool_usage to authenticated;

-- Verification after running (expected):
--   anon GET /rest/v1/visitors        -> 42501 / 401 (denied)
--   anon POST /rest/v1/page_visits    -> 201 (tracking keeps working)
--   anon GET /rest/v1/cms_settings    -> 200 (public config stays readable)
--   admin GET /rest/v1/visitors       -> 200 with JWT (dashboard works)

-- ROLLBACK (only if the owner decides to restore previous grants):
-- grant select on public.visitors, public.page_visits, public.tool_usage to anon;
