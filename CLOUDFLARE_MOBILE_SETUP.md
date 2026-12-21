# Cloudflare setup — mobile-friendly step by step

Do this only after you approve merging the `smart-api-manager` branch into `main`.

## A. Verify WAF availability first (Free plan)

1. Open the **Cloudflare** app/website → choose your account → select the **freetoolspro.app** zone.
2. Tap **Security** (or **Security & Trust**).
3. Tap **Security rules** → **Create rule** → **Rate limiting rule**.
4. If the page opens, your account has the feature. On Free you get **1 rule**, **Path-only**, **10-second** periods.
5. If you do not see it, skip WAF — the in-app 20/min limit still protects the API. No paid upgrade is needed.

Create the rule exactly as written in `CLOUDFLARE_WAF_SETUP.md`: Path contains `/api/ai/`, count by IP, **4 requests / 10 seconds**, block for 10 seconds.

## B. Add API secrets (only if you have keys)

1. Cloudflare → **Workers & Pages** → your **FreeToolsPro Pages project**.
2. **Settings** → **Environment variables**.
3. Under **Production**, tap **Add variable** → choose **Secret** (not plain text).
4. Add only the keys you actually have:
   - `GEMINI_API_KEY` — from Google AI Studio.
   - `GROQ_API_KEY` — from Groq console.
   - `CLOUDFLARE_ACCOUNT_ID` — Workers AI → Use REST API → copy Account ID.
   - `CLOUDFLARE_API_TOKEN` — Workers AI → Create a Workers AI API Token (needs Workers AI Read/Edit or Metadata Read). Copy once; it is hidden afterwards.
5. Optional secrets: `GEMINI_MODEL`, `GROQ_MODEL`, `WORKERS_AI_MODEL` (exact model ID from your account, e.g. `@cf/meta/llama-3.1-8b-instruct`), `ADMIN_EMAILS` (comma separated). If `WORKERS_AI_MODEL` is omitted, the manager discovers available text models from your account via the official Models Search API.
6. Tap **Save**. Secrets are encrypted and never shown again. Do not paste them in GitHub, chat, or any frontend file.

If you add no keys, the site still works; AI endpoints honestly return `NO_PROVIDER`. Fallback order is Gemini → Groq → Workers AI. Workers AI is included in the Free Workers plan with a daily neuron allocation; check quota in the dashboard, and never enable paid billing automatically.

## C. Optional monitoring persistence (KV)

1. Cloudflare → **Workers & Pages** → **KV** → **Create namespace** (name: `freetoolspro-api-usage`). Free tier is fine.
2. Back in your Pages project → **Settings** → **Functions** → **KV namespace bindings** → **Add binding**.
3. Variable name: **`API_USAGE`** → select the namespace → **Save**.
4. Skip this if you do not need persistent counters — monitoring still works per-isolate, and resets on worker restart.

## D. Optional: disable monitoring entirely

If Supabase is not configured and you want zero monitoring calls:
- Add Secret `DISABLE_MONITORING` = `true`.
- `/api/ai/metrics` then returns `MONITORING_DISABLED` and the website/API continue normally.

## E. Runtime safety

1. Pages project → **Settings** → **Runtime**.
2. Keep **Fail open** enabled. If Functions quota is exhausted, static pages still load; only `/api/*` fails.
3. No build command is needed. The `functions/` folder and `_routes.json` are detected automatically.

## F. Verify after deploy (from phone browser)

| URL | Expected |
|---|---|
| `https://freetoolspro.app/` | normal homepage |
| `https://freetoolspro.app/api/ai/health` | JSON with `status: "ready"` or `"local_only"`; `providers` lists gemini, groq, workersai with `configured` booleans — never key values |
| `https://freetoolspro.app/blog/` | normal blog |
| `https://freetoolspro.app/admin/api-monitor.html` | admin sign-in only |
| 5 rapid AI requests | 5th blocked by WAF (429) if rule enabled |

Purge Cloudflare cache once after deploy if the old snapshot persists (`Caching → Configuration → Purge Everything`).
