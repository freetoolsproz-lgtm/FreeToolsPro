# Cloudflare WAF Rate Limiting — FreeToolsPro AI API

## Critical fact (verified from Cloudflare official docs, 2026-12)

Rate Limiting Rules **exist on the Free plan**, but with strict limits:

| Capability | Free plan reality |
|---|---|
| Number of rules | **1** |
| Expression fields | **Path** and Verified Bot only (no URI, no IP, no User-Agent in expression) |
| Counting characteristic | **IP** only |
| Counting period | **10 seconds** only |
| Mitigation timeout | **10 seconds** only |
| Action | Block / Managed Challenge (subject to dashboard) |

Source: https://developers.cloudflare.com/waf/rate-limiting-rules/#availability

**Therefore an exact 20 requests/minute edge rule is NOT possible on Free.** The closest safe edge rule is **4 requests per 10 seconds per IP** (≈24/min) on `/api/*`. The application-level safeguard of **20 requests/minute** in `functions/api/ai/[action].js` remains the authoritative in-app limit. Both layers together are defense-in-depth; neither is a guarantee against distributed bots.

> Do not assume these features are on your account. Verify in the dashboard first (steps below). If the Free-plan rule is unavailable in your account, skip it — the app-level limit still works and no paid upgrade is required.

## Exact rule (Free plan compatible)

| Field | Value |
|---|---|
| Rule name | `FreeToolsPro AI API rate limit` |
| Expression | `(http.request.path contains "/api/ai/")` — *if the Free dashboard only offers Path, use `Path` contains `/api/ai/`* |
| Characteristics | `IP` |
| Rate | **4 requests / 10 seconds** |
| Mitigation timeout | **10 seconds** |
| Action | `Block` (or `Managed Challenge` if available) |

If your account/plan offers longer periods (Pro or above), use **20 requests / 60 seconds**, counting by IP, with a 60-second mitigation timeout — that matches the app-level limit exactly.

## What this protects

- `/api/ai/generate` — the only route that spends provider quota.
- `/api/ai/health` and `/api/ai/metrics` can be included in the same path rule; they are cheap and read-only.

## Verification after enabling

1. Send 5 rapid POSTs to `/api/ai/generate` from one device → the 5th should return Cloudflare **429** before reaching the Function.
2. Check `https://freetoolspro.app/api/ai/health` still returns 200 JSON (rule must not block normal browsing).
3. Confirm all static pages still load — `Settings → Runtime → Fail open` should remain enabled so a Functions quota exhaustion never takes the website down.

## Limitations to document honestly

- Cloudflare counters are **per data center** and may lag a few seconds; some excess requests can still reach the Function (official docs).
- All requests from one NAT/Wi-Fi share an IP; the app-level 20/min may affect office/campus users. Lower provider keys' own quotas accordingly.
- This is not a substitute for provider-side quota limits or Cloudflare Bot Fight Mode.
