# Phase 9 Admin Panel — Verification & Setup Guide (2026-12-16)

_Verification only. No code, database, credentials or deployment was changed by this task. This file is local only — it was NOT committed or pushed, so no deploy was triggered._

## A. Verification results

| Check | Result |
|---|---|
| `admin/index.html` loads | 200 locally; all 13 referenced JS/CSS files exist, 0 missing |
| All admin JS syntax | OK: app, charts, supabase-client, vendor, blog-admin, resources-admin, ai-admin, admin-extras, cms-shell, cms-content, cms-system, settings-admin, dashboard-extras |
| 22 admin views ↔ 22 `data-nav` controls | matched |
| Supabase config | `supabase-config.js` has real project URL + publishable key (no service-role key anywhere; secret scan 0) |
| Auth flow | `signInWithPassword` → `checkAdminEmail()` on `admin_users` → session restore via DB check; no undeployed edge function in the active path; UMD factory normalized to client instance; 15s fetch timeout; password change re-auth + feedback |
| `RUN_THIS_CMS.sql` | complete: 7 tables, 25 policies (25 drop-if-exists pairs), 5 role helpers, 7 grants, `media` bucket; no invalid `FOR INSERT ... USING` |
| `schema.sql` | 17 tables, 46 policy drop/create pairs, both buckets; idempotent |
| Live Supabase tables | 200 for all CMS tables; `admin_users`/`user_roles`/`feedback_reviews` 42501 for anon = correct RLS design |
| Section → table mapping | all 12 checked sections point to real tables (tool_settings, cms_settings, cms_pages, media_library, user_roles, seo_overrides, feedback_reviews, page_visits, blog_posts, resources, ai_tools_config) |
| Site verify suite / linkcheck | 0 failures / 0 broken links |
| Public secrets | 0 |
| Console leftovers | only `console.warn`/`console.error` for genuine error paths (5 lines); no debug `console.log` |
| Sitemap / robots | 233 URLs / 63 disallow rules |

### Settings effect — honest status
- **Effective on public site:** theme/accent color, font, card radius, default theme, reduce-motion, lazy-images, hero title/description/show, hero search, section visibility + order, blog/resources/trust toggles, featured/popular tool lists, tool flags (related/FAQ/copy-reset), enabled languages + default language, maintenance mode, footer contact email, meta title/description/canonical/robots, header/footer menu links (these last four via `app.js` + `site-settings.js`).
- **Saved but config-only / not applied to live HTML:** 24 fields — `site_name`, `tagline`, `github_url`, `x_url`, `facebook_url`, `instagram_url`, `logo_url`, `favicon_url`, `timezone`, `header_style`, `footer_columns`, `blog_enabled` (blog nav hidden only), `blog_per_page`, `blog_seo_title`, `featured_posts`, `ads_*` (stored in `cms_settings` but live ads come from `ads_settings` + commented snippets), `sitemap_url`, `og_image`, `rtl_languages`, `translation_note`, `admin_note`, `cache_assets`, `defer_scripts`, `tool_default_enabled`.
- `primary_color` is read by `site-settings.js` but never written by the admin form (dead branch; `theme_color` is the live field).
- **Conclusion:** "every setting affects the live site" is only partially true. Fixing the 24 fields would be a code change and was explicitly out of scope for this verification task.

## B. Why the live site is still an older build

Evidence:
- `freetoolspro.app` headers: `server: cloudflare`, `cf-cache-status: DYNAMIC` — served through Cloudflare.
- `freetoolspro.app/supabase-config.js` returns `YOUR_SUPABASE_PROJECT_REF` (old placeholder); `github.io/FreeToolsPro/supabase-config.js` returns the real URL.
- `freetoolspro.app/site-settings.js`, `/tool-ui.css`, `/admin/js/cms-shell.js`, `/admin/js/vendor/supabase.min.js` → **404** (files do not exist in the live snapshot).
- Live `index.html` references `app.js?v=20261214i` (old) vs repo `20261216b`; live hero is "Work Smarter. Faster. All Your…" (old) vs repo "Work Smarter, Not Harder".
- Live `admin/` loads only 4 scripts and has 0 CMS markers.
- GitHub `main` = `169ca335`, and `.github/workflows/pages.yml` shows a **successful** deployment for that exact SHA (run `49737102551`). GitHub Pages at `freetoolsproz-lgtm.github.io/FreeToolsPro/` serves the current files.

**Root cause:** the domain `freetoolspro.app` is not serving the current GitHub Pages deployment. It is fronted by a separate/stale Cloudflare deployment whose last snapshot predates Phase 9/10. GitHub-side build is current; the origin attached to the custom domain is stale. Cache is not the main issue (cache-bust query strings still returned old content/404).

**Fix (requires your authorization — NOT done here):** either redeploy the Cloudflare Pages project from `main`, or point the custom domain at the working GitHub Pages deployment (DNS + Pages custom domain), then purge cache. Details in section D.

## C. Step-by-step Supabase setup (authorization required before running)

Live DB already has all required tables/grants applied (verified). Run the following only if setting up a fresh project or after confirming something is missing. Do not paste service-role keys anywhere.

1. Supabase Dashboard → SQL Editor → New query.
2. Paste all of `supabase/schema.sql` (single file, idempotent: `create table if not exists`, `drop policy if exists`, `on conflict do nothing`). Run once. Alternatively run `supabase/RUN_THIS_IN_SUPABASE.sql` then `supabase/RUN_THIS_CMS.sql`.
3. Confirm the 17 tables and 2 buckets (`resources`, `media`) exist in Table Editor / Storage.
4. Revoke nothing. Anon must have public-read on CMS tables; writes are gated by RLS. Expected 42501 for anon on `admin_users`, `user_roles`, `feedback_reviews` — this is correct.
5. Authentication → Users → Add user: email `freetoolsproz@gmail.com`, strong password, enable Auto Confirm. (If the user exists, use Reset password; no password is stored in this repo.)
6. SQL Editor: `insert into public.admin_users (email) values ('freetoolsproz@gmail.com') on conflict (email) do nothing;` — this grants Super Admin.
7. Optional roles: `insert into public.user_roles (email, role) values ('editor@example.com','editor') on conflict (email) do update set role=excluded.role;` — roles: super_admin / administrator / editor / author / viewer.
8. Verify in REST (browser console or curl with the publishable key): `GET /rest/v1/cms_settings?select=key,value` → 200; `GET /rest/v1/admin_users` with anon → 42501 (expected).
9. Open local admin, sign in, then Admin → Website Settings → Save All Settings. On a public page, run `refreshSiteSettings()` in console if you don't want to wait for the 1-minute cache.

## D. Step-by-step deployment (authorization required before executing)

### Option 1 — Keep Cloudflare Pages as the live host (recommended if that is your setup)
1. Cloudflare Dashboard → Workers & Pages → select the project serving `freetoolspro.app`.
2. Deployments → check the latest deployment. If it is old or Failed, click **Retry** or create a new deployment from GitHub `main` (commit `169ca335`).
3. Settings → Builds & deployment: production branch must be `main`; build command **empty** (static site); output directory = repository root (`.`); root files `_headers` and `_redirects` must be included.
4. Caching → Purge Everything (after deploy succeeds).
5. Verify: `https://freetoolspro.app/supabase-config.js` must show `ixtzkiuxrmqvebmtfigj`, and `https://freetoolspro.app/site-settings.js` must return 200.

### Option 2 — Use the already-working GitHub Pages deployment
1. GitHub → repo → Settings → Pages → Custom domain: set `freetoolspro.app`; enforce HTTPS.
2. DNS at registrar/Cloudflare: CNAME `www` → `freetoolsproz-lgtm.github.io`; apex `freetoolspro.app` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (A records), or CNAME flattening if provider supports it.
3. If Cloudflare proxy is enabled (orange cloud), either disable proxy (DNS only) for GitHub Pages, or keep Cloudflare in front with the origin correctly set to GitHub Pages.
4. Note: this repo's Pages site is served under `/FreeToolsPro/`; confirm the custom domain maps to the artifact root (add a CNAME file at repo root if required by Pages).
5. Verify as in Option 1 step 5.

Until one of these is done, the live site will keep serving the old snapshot; local preview `http://localhost:8123/image-pdf-converter/admin/` already contains the new panel.

## E. Known issues (not fixed here)
1. Live site stale (section B) — the only reason the new admin/settings are not visible on the live domain.
2. 24 saved settings fields are config-only (section A) — need a follow-up code change if "every setting affects live" is required.
3. 45 PARTIAL tools need device click-through; Speed Test needs an optional PageSpeed API key (429 keyless).
4. AdSense Publisher ID is still placeholder; sitemap submission in Search Console is manual.
5. Live browser click-through not possible in this environment; auth flow was simulated at JS/HTTP level (PASS).
