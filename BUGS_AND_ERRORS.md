# Bugs and Errors

_Tags: [INSPECTED] found by audit · [TESTED] reproduced/executed · [UNVERIFIED] cannot confirm without browser/device. Severity: Critical/High/Medium/Low/Info. "Fixed" items were repaired and retested in earlier phases and remain listed for traceability._

## Open issues

### B-01 — Speed Test blocked by PageSpeed keyless quota [TESTED]
- **Severity:** Medium (single tool) · **Status:** OPEN (external)
- Keyless PSI API returns HTTP 429 (shared quota exhausted, reproduced via curl + Node fetch). Tool handles it with an honest error message; no fake scores are shown.
- **Fix path:** add a free Google Cloud API key (`key` param) in `setupSpeedTest` (tools-45.js). Until then the tool works only when quota allows.

### B-02 — No Content-Security-Policy / security headers [INSPECTED]
- **Severity:** Medium · **Status:** OPEN
- No `_headers` file and no CSP meta anywhere. Cloudflare Pages default headers only. A tailored CSP must allow: cdn.tailwindcss.com, cdnjs (pdf-lib/pdf.js/jszip), unpkg/jsdelivr (lucide, lamejs, jsQR, heic2any, ffmpeg), www.clarity.ms, api.frankfurter.app, open.er-api.com, www.googleapis.com (PSI), ipapi.co, Supabase REST host.

### B-03 — CDN scripts without Subresource Integrity [INSPECTED]
- **Severity:** Medium · **Status:** OPEN
- 0 of 18 homepage script tags carry `integrity=`. Tailwind Play CDN also cannot be SRI-pinned reliably (it is a runtime generator). Supply-chain risk if a CDN is compromised.

### B-04 — Tailwind Play CDN is render-blocking by design [INSPECTED]
- **Severity:** Low-Medium (performance) · **Status:** OPEN (architectural tradeoff)
- `<script src="https://cdn.tailwindcss.com">` has no defer/async (required for runtime utility generation). Removing it would require compiling Tailwind to a static stylesheet (roadmap item).

### B-05 — Dead code: uncalled setup functions [INSPECTED]
- **Severity:** Low · **Status:** OPEN (cleanup)
- `setupPdfGray` (tools-more.js) — superseded by tools-45 `setupPdfToGray`; never called.
- `setupImageMeta` (tools-45.js) — targets removed `image-metadata-editor` panel; never called.
- `popular-section` toggle in `setView()` (app.js) references a non-existent DOM id (null-safe, harmless).

### B-06 — 10 newest tools have no language mirror pages [INSPECTED]
- **Severity:** Low (SEO) · **Status:** OPEN
- pdf-to-word, word-to-pdf, pdf-to-jpg, mp4-to-mp3, currency-converter, scientific-calculator, qr-scanner, speed-test, income-tax, photo-editor exist only as `/tools/<slug>/`. Their hreflang is self-referencing (valid), but hi/ur/ar dedicated pages (and their search presence) are missing. Panel UI strings ARE localized.

### B-07 — XML formatter output is minified, not pretty-printed [INSPECTED]
- **Severity:** Low · **Status:** OPEN (behavioral)
- `L_xmlfmt` returns `XMLSerializer` compact output. Invalid XML correctly returns `—` (fixed). Pretty-indent formatting would be an enhancement.

### B-08 — SQL formatter breaks on semicolons inside string literals [TESTED]
- **Severity:** Low · **Status:** OPEN (documented limitation)
- Naive `split(';')` formatter. Normal statements format correctly (terminators preserved since fix); `SELECT ';'` style inputs will split incorrectly. No crash.

### B-09 — Console errors & live click-paths unverified [UNVERIFIED]
- **Severity:** Info (process) · **Status:** OPEN (environment)
- Static syntax is clean (14/14 JS files pass `node --check`) and no missing assets exist. Browser console errors, camera/mic permission flows, and canvas rendering could not be live-executed in this environment (desktop browser disconnected). Requires device QA pass.

### B-10 — Favicon corners are opaque black [INSPECTED]
- **Severity:** Info · **Status:** OPEN (by design fidelity)
- Provided logo PNG has opaque black corners (alpha 255). Favicons reproduce the logo exactly as instructed. If transparent corners are preferred, re-export the logo with transparency and the set can be regenerated in minutes.

### B-11 — UA parser is regex-basic [TESTED]
- **Severity:** Info · **Status:** OPEN (known limitation)
- Handles Chrome/Edge/Firefox/Safari + Windows/macOS/iOS/Android/Linux correctly for common UAs (executed tests pass). Exotic UAs (bots, embedded webviews) fall back to Unknown/simplified labels.

## Fixed in earlier phases (regression-verified, do not regress)
- Fancy-text surrogate-pair corruption → code-point indexing. [TESTED]
- pdf-meta `getKeywords()` string `.join` crash → type guard. [TESTED]
- num-words negatives → empty output; missing Trillion/Desi scales → fixed. [TESTED]
- Calendar Hijri tabular/Intl 2-day round-trip mismatch → aligned inverse. [TESTED]
- Break-even `floor` undercount → `ceil`. [TESTED]
- Compound-interest double `/12` (rate 12× too small) → fixed. [TESTED]
- 7 silent `console.error` catches (image converters) → user error toasts. [INSPECTED]
- UA parser Edge-undetected + iOS→macOS → priority fix. [TESTED]
- SQL formatter stripping semicolons → preserved. [TESTED]
- XML formatter returning `parsererror` markup → `—`. [INSPECTED]
- pdf-to-grayscale performing no grayscale conversion → pixel loop added. [TESTED math]
- image-to-excel fake success with no file → real CSV download. [INSPECTED]
- duplicate-text-finder counting blank lines → filtered. [TESTED]
- pdf-to-word trailing page break (blank last page) → break only between pages. [INSPECTED]
- 372 lang pages carrying placeholder GA id `G-XXXXXXXXXX` → snippet removed. [TESTED count 0]
- 130 tool titles exceeding 60 chars → shortened template (<60 verified). [TESTED]
- Homepage missing WebSite schema + 174-char description → added/fixed. [TESTED]
