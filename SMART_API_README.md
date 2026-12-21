# FreeToolsPro — Smart API Management System (FREE-FIRST)

Additive system on branch `smart-api-manager`. It does **not** change any existing tool, URL, layout or deployment workflow.

## Architecture

```
Website (existing static pages)
   └─ api-manager.js  (frontend router: local-first, cache, debounce, honest errors)
        └─ /api/ai/*  ──► Cloudflare Pages Function: functions/api/ai/[action].js
                      + _routes.json (only /api/* invokes Functions)
                              ├─ validation / timeout / rate-limit / CORS
                              ├─ central provider registry
                              │     ├─ Gemini adapter  (key from Cloudflare Secret)
                              │     ├─ Groq adapter    (key from Cloudflare Secret)
                              │     └─ Workers AI adapter (Account ID + API Token Secrets; REST API)
                              ├─ dynamic model discovery (account's real models)
                              ├─ retry (max 2, exponential backoff, 429/5xx only)
                              ├─ compatible provider fallback
                              └─ usage counters (optional KV) + admin-only metrics
```

## Files added

| File | Purpose |
|---|---|
| `functions/api/ai/[action].js` | Cloudflare Pages Function — `POST /api/ai/generate`, `GET /api/ai/health`, `GET /api/ai/metrics` (dynamic route) |
| `_routes.json` | `include: ["/api/*"]` — static pages/files never invoke Functions; preserves free static hosting |
| `api-manager.js` | Frontend client `window.FreeToolsAPI.callAI(task, input, opts)` — no keys, honest failures |
| `admin/api-monitor.html` | Admin-only usage page — uses existing Supabase sign-in + server-side email allowlist. Not linked publicly |
| `tests/smart-api.test.js` | 19 mocked Node tests (success, 429 retry, 5xx fallback, key-less, validation, CORS, admin allowlist, health, KV privacy) |
| `CLOUDFLARE_WAF_SETUP.md` | Verified Free-plan WAF facts + exact rate-limiting rule |
| `CLOUDFLARE_MOBILE_SETUP.md` | Phone-friendly Cloudflare dashboard steps |

No existing source file was edited. `main` was untouched.

## FREE-FIRST behaviour

- All 150 existing tools stay as they are. The existing "AI" tools are local implementations (extractive summarizer, rule-based grammar, dictionary rewriter, guided template writer, keyword resume analyzer) and **never** call this API.
- No provider key is configured by default. `/api/ai/generate` then returns `NO_PROVIDER` (HTTP 503) — no fake output, no silent success.
- Provider keys are read only from Cloudflare Pages environment/Secrets, never from frontend JS.
- Models are discovered from each provider account at runtime (`GEMINI_MODEL` / `GROQ_MODEL` / `WORKERS_AI_MODEL` override if set). No deprecated model name is hardcoded. Workers AI uses the official `GET /accounts/{id}/ai/models/search` + `POST /accounts/{id}/ai/run/{model}` REST endpoints; token is sent as Bearer header only, never stored in code or responses.
- Fallback order: **Gemini → Groq → Cloudflare Workers AI**; each provider has its own timeout, bounded retry (max 2) and response validation. Workers AI free allocation (10,000 neurons/day on the Free Workers plan) is respected by the app-level rate limit; check your account quota in the dashboard — no paid dependency is added.
- Per-IP best-effort limit: 20 requests / minute (per isolate, not a distributed guarantee). Edge protection: see `CLOUDFLARE_WAF_SETUP.md` — on Free, 1 rule, path-only, 4 requests/10s is the closest safe rule; verify in your dashboard, never assume availability.

## Cloudflare configuration (owner action)

In **Cloudflare Pages → project → Settings → Environment variables** add Secrets (Production and Preview as needed):

| Secret | Required | Meaning |
|---|---|---|
| `GEMINI_API_KEY` | no | Google AI Studio key with Generative Language API enabled |
| `GROQ_API_KEY` | no | Groq console API key |
| `CLOUDFLARE_ACCOUNT_ID` | no | Cloudflare Account ID for Workers AI REST API |
| `CLOUDFLARE_API_TOKEN` | no | Workers AI API token (needs Workers AI Read/Edit or Metadata Read) |
| `WORKERS_AI_MODEL` | no | Optional exact model ID (e.g. `@cf/meta/llama-3.1-8b-instruct`); otherwise discovered from the account |
| `GEMINI_MODEL` | no | Optional exact model id from your account (else auto-discovered) |
| `GROQ_MODEL` | no | Optional exact model id from your account (else auto-discovered) |
| `ADMIN_EMAILS` | no | Comma-separated admin emails (default: `freetoolsproz@gmail.com`) |
| `SUPABASE_URL` / `SUPABASE_ANON_KEY` | no | Optional; public defaults already in code |
| `API_USAGE` (KV binding) | no | Optional free-tier KV namespace for persistent counters |

Deploy from `main` (or this branch) via the existing GitHub → Cloudflare Pages connection. The Pages Functions directory is detected automatically. **No `wrangler.toml` is required** for dashboard-configured Pages.

GitHub Pages: the workflow uploads the whole repo as a static artifact; `functions/**` and `_routes.json` are harmless static files there and `/api/*` will simply 404 (the frontend reports this honestly). This does not break the existing GitHub Pages deploy.

## Supported tasks (opt-in for future tools)

`ai-writing`, `ai-summarize`, `ai-rewrite`, `ai-grammar`, `ai-translate`, `ai-chat`, `ai-seo`, `ai-resume`.

Example integration in a *new* AI-backed feature only:

```html
<script src="/api-manager.js" defer></script>
<script>
  const r = await FreeToolsAPI.callAI('ai-summarize', text);
  if (!r.ok) showError(r.error.message);   // e.g. NO_PROVIDER
  else showResult(r.output);
</script>
```

## Security verification (done locally)

- ✅ No API key literal in frontend JS or committed files (only public Supabase URL + publishable anon key, which existed before).
- ✅ `POST`-only generate route; `OPTIONS` preflight allowed; same-origin CORS only (no wildcard + credentials).
- ✅ `/api/ai/metrics` requires a Supabase access token **and** admin email allowlist, verified server-side via Supabase `/auth/v1/user`.
- ✅ Errors are sanitized: upstream bodies, keys and stack traces are never returned.
- ✅ Existing strict CSP in `_headers` already allows `connect-src 'self'` — same-origin `/api/` needs no CSP change.
- ✅ No paid dependency added. Optional KV only (free tier).

## Testing (actually executed)

`node --test tests/smart-api.test.js` → **19/19 PASS**:
1. health hides keys
2. no keys → honest `NO_PROVIDER`
3. unknown/empty/oversized input rejected
4. Gemini success normalized, key hidden
5. 429 retried with backoff
6. Gemini 5xx → Groq fallback, `fallbackUsed` reported
7. all providers failing → error, no fake output
8. method restriction + CORS
9. metrics requires admin session
10. frontend client reports honest failure without backend
11. explicit health status (ready / local_only), no provider calls, no key leak
12. monitoring can be disabled (`DISABLE_MONITORING=true`) without breaking API
13. admin allowlist enforced server-side after Supabase token verification
14. KV snapshot holds aggregate counters only — no IP, user text, tokens or keys
15. Workers AI success validates `result.response` and hides Account ID / token
16. Workers AI invalid response rejected (no fake success)
17. Full fallback chain Gemini → Groq → Workers AI
18. Health shows all three providers without Cloudflare secrets
19. Workers AI explicit model override skips discovery call

Also: existing 150 tool routes smoke test → **150/150 opened without JS exception, 0 failures** (unchanged).

## Explicit limitations (honest reporting)

- No real browser connected (desktop app not open), so no click-through/mobile visual test was possible.
- No provider key is configured yet → live AI generation cannot be tested end-to-end; mocked provider tests cover the logic.
- `/api/ai/metrics` counters are per-isolate in memory unless optional KV is bound; numbers can reset on worker restart.
- Rate limiting is best-effort per isolate; production abuse protection should additionally use Cloudflare WAF/rate-limiting rules.
- `freetoolspro.app` (Cloudflare) still needs its own deploy + cache purge by the owner.

## Pre-production review fixes (branch only, not deployed)
- Fixed Pages routing: `functions/api/ai.js` → `functions/api/ai/[action].js` (the old path only matched `/api/ai`, not `/api/ai/generate|health|metrics`).
- Added `_routes.json` (`include: ["/api/*"]`) so the ~860 static pages do not consume Functions requests.
- Gemini key moved from URL query to `x-goog-api-key` header; image/embedding models excluded; output token headroom added for thinking models.
- Groq: `max_tokens` → `max_completion_tokens` (official docs deprecate the former); model filter widened to all chat models (gpt-oss, kimi, etc.).
- All 10 mocked tests re-run and PASS after these fixes.

## Monitoring / Supabase resilience
- `/api/ai/metrics` is **optional**. If Supabase is not configured the public defaults are used; if unreachable it returns 401/503 without affecting `/api/ai/generate` or any website tool.
- Set `DISABLE_MONITORING=true` to turn monitoring off entirely — health, generation and all static pages keep working.
- Admin allowlisting is enforced **server-side** (Supabase token verified at `/auth/v1/user`, then email checked against allowlist). Frontend values cannot bypass it.
- `API_USAGE` KV, when bound, stores only aggregate counters with bounded daily keys (max 30 days) and failure categories (rate_limited / unavailable / invalid / other). No IP addresses, user input, tokens or keys are ever stored.

## Deployment checklist

1. Review branch `smart-api-manager`; merge into `main` when satisfied.
2. Add Cloudflare Secrets above (leave unset to keep everything local/honest). Follow `CLOUDFLARE_MOBILE_SETUP.md`; WAF rule per `CLOUDFLARE_WAF_SETUP.md` only if available in your account.
3. Cloudflare rebuilds automatically on push; purge cache once.
4. Open `https://freetoolspro.app/api/ai/health` → expect `configured:false` until keys are added.
5. Sign in at `https://freetoolspro.app/admin/api-monitor.html` → usage view (backend must be deployed).
6. Keep all existing tools as-is; new AI tools must opt in via `FreeToolsAPI.callAI()`.
