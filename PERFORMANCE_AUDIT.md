# Performance Audit

_Method: file-weight measurement, script-loading audit, asset checks. Real Core Web Vitals lab data via the site's own Speed Test requires a PageSpeed API key (keyless quota exhausted during audit — see BUG B-01); numbers below are payload/network facts, not CWV field data. [INSPECTED]/[TESTED] as marked._

## Payload weights (raw → gzip)
| Asset | Raw | Gzip | Notes |
|---|---|---|---|
| index.html | 348 KB | 54 KB | Contains all 142 panels inline (shell architecture) — largest single asset, but one cacheable document |
| style.css | 130 KB | 24 KB | Single stylesheet, layered append-style file |
| app.js | 177 KB | 49 KB | Core framework + I18N (4 languages) |
| tools-45.js | 101 KB | 24 KB | Newer tool setups |
| ui-premium.js | 23 KB | 7 KB | Premium UI layer |

## Loading behavior
- **Deferred scripts:** all app/tool scripts load with `defer` (order-safe). [INSPECTED]
- **Render-blocking exceptions:** Tailwind Play CDN (sync, by design — see B-04) and `supabase-config.js` (~0.4 KB, negligible). [INSPECTED]
- **Heavy libraries are lazy:** FFmpeg WASM, lamejs, jsQR, Tesseract, heic2any, imagetracer, jsbarcode load **only when their tool opens** (verified: 0 such `<script>` tags in homepage head). [TESTED]
- **Fonts:** Google Fonts with `display=swap` + preconnects — no FOIT blocking. [INSPECTED]
- **Images:** no content raster images on tool pages (inline SVG icons); the 3 workspace preview `<img>` elements are runtime-populated. Favicon set is small (16px=0.9 KB … 512px=180 KB, the latter only fetched when needed). [INSPECTED]
- **Service worker:** precaches shell + local vendor libs; network-first for same-origin (fresh HTML on reload), cache fallback offline. CDN libs cached runtime-side. [INSPECTED]

## Processing performance (by design)
- PDF/image processing is client-side canvas/pdf.js/pdf-lib — cost scales with file size; SUSPECTED slow paths: large PDFs (page-by-page render), video-compress/MP4→MP3 on long videos (full decode in memory), OCR (Tesseract worker). Mitigations present: sequential (non-parallel) thumbnail decode, progress reporting, per-item error isolation. [INSPECTED]
- Search/filtering is in-memory over 142 tabs — instant. [TESTED in prior phases]

## Opportunities (roadmap, not implemented in this phase)
1. Compile Tailwind to static CSS at build time (removes sync CDN + runtime generation).
2. Split `index.html` shell: lazy-load panels per tool view instead of 142 inline panels (biggest structural win, highest regression risk — needs careful migration).
3. Add `Cache-Control`/immutable caching via Cloudflare `_headers` for versioned assets (already query-versioned).
4. Field CWV via Clarity/Supabase analytics once real traffic data accumulates.
