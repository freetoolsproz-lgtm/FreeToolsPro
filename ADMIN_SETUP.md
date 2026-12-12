# FreeToolsPro Admin — setup instructions

The admin dashboard lives at `/admin` (see `admin/index.html`). It is fully
separate from the public site in design and navigation. Access requires a
Supabase Auth session whose user is listed in the `admin_users` table.

## 1. Create a Supabase project

1. Go to https://supabase.com/dashboard and create a new project.
2. Note the project URL and the **anon** public key (Settings → API).

## 2. Configure the frontend

Edit the root `supabase-config.js` and replace the placeholders:

```js
window.SUPABASE_URL = 'https://<project-ref>.supabase.co';
window.SUPABASE_ANON_KEY = '<anon-key>';
```

The anon key is public by design (Supabase design). **Never** put the service
role key in any frontend file.

## 3. Deploy the database schema

Run the SQL in `supabase/schema.sql` in the Supabase SQL editor (or via
`supabase db push`). It creates:

- `visitors`, `page_visits`, `tool_usage`, `admin_activity`, `admin_users`
- the `is_admin()` helper and RLS policies (public may insert tracking rows;
  reads require the admin role)

## 4. Create the admin user

In Supabase Auth, create a user (e.g. `admin@freetoolspro.com` / a strong
password). Then insert a row into `admin_users`:

```sql
insert into public.admin_users (email) values ('admin@freetoolspro.com');
```

## 5. Deploy the edge function (server-side authorization)

The admin login calls `POST /functions/v1/require-admin`, which verifies the
caller's Supabase JWT **and** checks the admin role. Deploy with the Supabase
CLI:

```bash
supabase functions deploy require-admin
supabase secrets set SUPABASE_URL=... SUPABASE_ANON_KEY=... SUPABASE_SERVICE_ROLE_KEY=...
```

The service role key is only used inside the edge function (never shipped to
the browser).

## 6. Tracking (already wired)

- `supabase-config.js` + `analytics.js` are loaded by the public `index.html`.
  On load / route change a `page_visits` row is inserted; on tab/card clicks a
  `tool_usage` row is inserted; a `visitors` row is created once per browser
  session (country/city are looked up from the public IP service and fall
  back to "Unknown" offline).
- The service worker cache list includes the new files.

## 7. Site structure

- Public site: `/` (index.html, style.css, app.js, tools-*.js, ...).
- Admin: `/admin` (index.html, css/style.css, js/supabase-client.js,
  js/charts.js, js/app.js).
- No cross-navigation between the two; the admin is noindex.

## Admin features

- Login (Supabase Auth + edge-function role check)
- Dashboard: total / today / week / month visitors, live active (5 min)
- Charts: visitors line (14 days), tool usage bar (14 days), top tools
- Locations: top countries, top cities
- Tool usage table + top tools
- Reports: date-range filter with CSV / PDF export
- Activity: admin actions, recent page visits and tool usage
- Profile: view email, change password, log out
- Light / dark theme, responsive (mobile, tablet, desktop)
