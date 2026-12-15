# Implementation Roadmap

_Scope note: this is a plan only. Phase 1 (this audit) implemented no features. Items reference bug IDs from BUGS_AND_ERRORS.md. Effort/risk are qualitative engineering estimates._

## Phase A — Quick wins (low risk, no architecture change)
1. **Cloudflare `_headers`** with CSP (report-only first, then enforce), `X-Content-Type-Options`, `Referrer-Policy`, cache rules for versioned assets. _(B-02)_
2. **SRI hashes** for pinned CDN scripts (pdf.js/jszip/lucide/heic2any/lamejs/jsQR). _(B-03)_
3. **Dead-code cleanup:** remove uncalled `setupPdfGray` (tools-more) and `setupImageMeta` (tools-45), remove dead `popular-section` toggle. Verify with full regression after. _(B-05)_
4. **PageSpeed API key:** add free key in `setupSpeedTest` (tools-45.js) → unblocks the speed-test tool. _(B-01)_
5. **XML formatter pretty-print** (indent) — small, isolated change. _(B-07)_

## Phase B — Completeness (contained additions)
6. **Language mirror pages for the 10 newest tools** (en/hi/ur/ar): generate via existing clone/localize tooling, extend hreflang sets to full 5-link blocks, re-verify sitemap unchanged (mirrors are not in sitemap today — decide whether to add; currently mirrors are unlisted by design). _(B-06)_
7. **Social sharing:** Web Share API + copy-link buttons on tool pages (reuse toast/copy helpers). No new deps.
8. **Trending Tools section:** aggregate existing Supabase analytics events into a ranked home section (needs a `trending` aggregate read path; reuse admin data). Falls back to curated list when data is thin.

## Phase C — Structural (plan carefully, regression-heavy)
9. **Category landing pages** (`/categories/<slug>/`): static, unique intros, tool grids, ItemList JSON-LD; add to sitemap + footer/home links. Decide against duplicate-content controls (unique intro copy per category).
10. **Tailwind build migration:** replace Play CDN with compiled static CSS (kills B-04 + enables SRI/CSP tightening). Requires visual regression pass.
11. **Shell slimming:** lazy-load panels instead of 142 inline panels in index.html (348 KB → much smaller first paint). Highest risk; do behind the full regression suite.

## Phase D — Content platforms (product decisions first)
12. **Blog system:** static generator + templates (no CMS backend needed initially), internal linking to tools.
13. **Free Resources Library:** downloadable templates/guides tied to related tools (drive-by traffic + tool funnels).
14. **AI Tools directory:** category page variant; initially re-group existing AI-adjacent tools.

## Verification protocol for every phase
- Re-run: full verify suite, linkcheck, `node --check` on all JS, per-tool logic tests for touched tools, and the complete-tool regression sweep before any merge to `main`.
