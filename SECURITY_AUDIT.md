# Security Audit

_Scope: static site (no server-side file storage). Tags: [INSPECTED] code-verified · [UNVERIFIED] needs live runtime confirmation._

## Positive findings
- **No server-side file handling:** all uploads are processed locally in the browser (File API / canvas / WASM). Nothing is uploaded to FreeToolsPro servers. [INSPECTED]
- **Upload validation present:** file inputs use `accept` restrictions + runtime checks (`isImage`/`isPdf` MIME-or-extension tests, framework filters with user-visible rejection toasts). [INSPECTED]
- **No secret keys in client code:** Supabase references use the publishable/anon key only; the string `service_role` does not appear in scanned client files. PageSpeed and other external APIs are called without embedded secrets (keyless). [INSPECTED]
- **QR scanner output safety:** decoded content is inserted via `textContent`; only `http(s)://` results become links (with `rel="noopener noreferrer"`), scheme-like payloads (`javascript:` etc.) are shown as inert text with a warning. [INSPECTED]
- **Output escaping:** tool-generated HTML interpolates user text through the shared `esc()` helper (invoice, markdown preview escapes raw HTML first, schema generator escapes meta values). [TESTED in prior phases]
- **Privacy disclosures:** Privacy Policy documents local processing, cookies (incl. `DART`, Clarity `_clck/_clsk`), third-party vendors and opt-outs. [INSPECTED]
- **Admin surface:** `/admin/` is `noindex` and excluded in robots.txt; admin app authenticates via Supabase sign-in. [INSPECTED]

## Gaps / risks
1. **No CSP or security headers** (no `_headers` file; Cloudflare Pages defaults). A tailored CSP is feasible (allowlist of the CDNs/APIs actually used) — roadmap Phase 2. [INSPECTED]
2. **No Subresource Integrity** on any CDN script (0/18 with `integrity=`). Combined with #1, a compromised CDN could inject code. Tailwind Play CDN cannot be SRI-pinned; others can. [INSPECTED]
3. **MIME-type validation is spoofable** (`f.type` regex OR filename extension). Impact is limited because processing is client-side: a renamed malicious file affects only the user's own browser session (parser bugs in pdf.js/FFmpeg WASM are the realistic risk surface, accepted for this architecture). [INSPECTED]
4. **Analytics geo lookup** (`analytics.js`) sends visitor IP to ipapi.co by design; disclosed generically under analytics in the Privacy Policy. [INSPECTED]
5. **Speed Test sends the tested URL to Google** (PageSpeed API) — inherent to the feature; no key embedded. [INSPECTED]
6. **Clarity session replay** runs sitewide with Microsoft's default masking; Privacy Policy now discloses collection + opt-out (DNT / block clarity.ms). [INSPECTED]
7. **Admin URL is public** (protection is authentication, not obscurity) — correct as long as Supabase RLS policies on the backing tables are locked down; RLS verification is [UNVERIFIED] from static code alone (needs dashboard check).

## Recommendations (roadmap)
- Add `_headers` with CSP + `X-Content-Type-Options: nosniff` + `Referrer-Policy` (test CSP in report-only first).
- Add SRI hashes for pinned CDN libs (pdf-lib, pdf.js vendor is local already; lucide/jszip CDNs).
- Confirm Supabase RLS policies deny anonymous writes except the intended analytics insert path.
- Longer term: compile Tailwind locally (removes the largest third-party runtime script).
