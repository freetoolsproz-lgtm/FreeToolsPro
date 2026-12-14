# FreeToolsPro — Private Client-Side Toolkit (100+ tools + PWA)

A flagship, 100% client-side toolkit. **Nothing is uploaded** — no backend, no paid APIs. Installable as a PWA and usable offline.

## Files

| File | Purpose |
|---|---|
| `index.html` | SEO/OG tags, JSON-LD, 37 tool panels, favorites bar, command palette, FAQ |
| `standalone.html` | Entire app (CSS + 4 JS files) inlined in one file |
| `style.css` | Tokens, light/dark, RTL, all component styles |
| `app.js` | i18n, routing, finder, favorites, command palette, PWA registration, core 6 tools |
| `tools-extra.js` | 10 image/PDF/utility tools + lazy libs |
| `tools-daily.js` | 11 text/calculator/security/media tools (native APIs) |
| `tools-pro.js` | 10 creator/business/developer tools |
| `tools-more.js` | 20 image/PDF/text/calculator/developer tools |
| `tools-wasm.js` | 13 pro WASM/AI/document tools (lazy-loaded engines) |
| `tools-new.js` | 10 EMI/GST/SIP, calculator, WhatsApp and creator tools |
| `tools-form.js` | 9 form/document/business/creator/calculator tools (exam photo, biodata, agreement, land, construction, gold, safe-zone, calendar) |
| `ui-premium.js` | Featured/popular/recent sections, sorting, quick search, scroll reveal |
| `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` | Installable offline PWA assets |
| `vendor/` | Local library fallbacks |

## Shell upgrades

- **Favorites:** star on every tool tab, persisted in `localStorage`, with a dedicated chips bar at the top for one-click access.
- **Command Palette:** `Ctrl/⌘ + K` or click the search bar → modal search across every tool and category, with keyboard navigation.
- **Category auto-open:** clicking any pill filters sub-tabs **and immediately opens the first tool** with the correct active tab and `#tool-slug`. Verified for all six pills including Developer Tools.
- **PWA:** manifest + service worker caches the shell, local vendor libs and CDN fallbacks for offline use. Serve over HTTP(S) (not `file://`) to install.

## Premium tool library

The homepage shows category cards, instant search and only eight featured/popular tools instead of the full list. Each category opens its own page with 8 tools and a functional Load More; the complete 70-tool library lives behind "View all tools". Favorites and Recently Used sections are persisted in localStorage.

## SaaS redesign v2

Premium purple/indigo/blue glassmorphism, animated ambient background, two-column hero with CSS PDF artwork and floating tool chips, Explore Tools + a real in-browser demo (generates and converts a sample image), large Most-Used cards, promo banner with laptop artwork, connected How-it-works steps, testimonials, privacy/security section and a full footer. All 70 tools, routing, search, favorites, command palette, PWA and lazy WASM engines are preserved.

## Ultra Premium redesign

Royal purple / deep indigo / electric blue gradients, glassmorphic surfaces, layered depth, animated ambient orbs, gradient animated headline, premium card hover/active micro-interactions, shimmer progress bars, scroll reveal, polished drop zones, premium security section and a full multi-column footer. Every tool workspace inherits the redesign.

Homepage adds Featured, Popular and Recently-used tool strips, quick-search chips, functional A–Z / Z–A / category sorting, favorites, command palette and a privacy/security section.

## Performance optimizations (measured)

| Optimization | Effect |
|---|---|
| Removed broken duplicate `tool-library.js` (threw `SyntaxError: pageLimit already declared`) | 0 script errors, one less request |
| Deferred the four heavy CDN libs (pdf-lib, pdf.js, JSZip, Lucide) | HTML parses and first paint before ~1.3 MB of libraries finish |
| Preconnect to cdnjs / unpkg / jsdelivr / Google Fonts | Faster library + font handshake |
| Icon rescans coalesced to one per animation frame and skipped when idle | 20 rescans per 20 list renders → ~1 (bench: −100%) |
| Cached per-language search index instead of re-joining 4 dictionaries per keystroke | Search stays instant |
| Routing touches only the outgoing panel/tab + cached card refs | 100 route switches: **8.7 s → 2.2 s (−75%)** |
| Language switch re-renders only tools that hold files/results and forces one rebuild | 4 language switches: **574 ms → 267 ms (−53%)** |
| Incremental file-list rendering (status/meta updated in place during batch jobs) | 30-image batches no longer rebuild the list 30× |
| Serialized thumbnail decoding | Avoids decoding 30 large images at once on phones |
| `content-visibility: auto` on below-fold sections, `contain` on cards | Less initial layout/paint work |
| Backdrop blur removed from 70 tool cards (kept on sticky bars) | Lower mobile GPU cost while scrolling |
| Smaller/dimmer orbs and slower dropzone animation on phones | Lighter mobile animation |
| Revoked stale blob URLs, destroyed pdf.js documents, closed AudioContexts | Fewer memory leaks in repeated use |

Startup in the jsdom benchmark improved ~6%; the larger wins are routing, language switching, icon scanning and parse-blocking library loads.

## Flagship UI

- **No horizontal sliding:** the old tab strip is a hidden data source. All tools render as a responsive card grid (2 columns mobile, 3 tablet, 4–5 desktop) with colorful icon badges, crisp titles and one-line subtitles.
- **One-tap open:** clicking a card highlights it and smooth-scrolls to its workspace; a back button and prev/next quick-switch bar keep navigation fast on mobile.
- **Category auto-open preserved:** clicking a pill filters the grid **and** immediately opens the first tool of that category.
- Premium slate/obsidian palette, glassmorphic header, gradient accents, rounded-2xl surfaces, hover-lift micro-interactions, polished inputs and animated dashed drop zones with file-type badges.
- Compact hero keeps the full grid above the fold on phones.

## Before / After comparison slider

Photo edit tools (Image Filters, Flip/Rotate, Redact and Cropper) include a draggable divider: the original image sits behind, the edited image is revealed in front, and sliders update the "after" layer live. The divider can be dragged with touch or mouse, and its color is customizable. Available in all four languages.

## Tools by category (89)

- **Image Tools (16):** the above 11 plus filters/enhancer, flip/rotate/mirror, favicon/icon ZIP generator, collage maker, and blur/pixelate redactor.
- **PDF Tools (14):** merge, split/extract, PDF→image, PDF compressor, rotate/reorder, watermark/numbers, protect/unlock, signature pad, invoice, markdown→PDF, metadata editor, reverse pages, grayscale converter, HTML table→CSV.
- **Text & Calculators (14):** the above 6 plus fancy Unicode text, text-to-speech, speech-to-text, lorem ipsum, number-to-words, BMI, tip splitter, and aspect/DPI calculator.
- **Daily Utilities (7):** password generator, URL/UTM, voice recorder, screen recorder, stopwatch/timer/world clock, QR, OCR.
- **Developer Tools (7):** JSON/CSV, regex tester, JWT + hashes, CSS gradient/shadow generator, code minifier/beautifier, Base64/Morse, Schema/Meta generator.

## Pro tools (13, lazy-loaded engines)

PDF redaction (flatten), annotation, side-by-side compare, Bates stamping · AI background removal (IMG.LY via esm.sh, smart color fallback), 2x/4x upscaler with sharpening, passport photo sheets, SVG vector tracing · ffmpeg.wasm video compressor/GIF converter, audio trimmer with waveform and fades · ATS resume builder, bulk QR/barcode ZIP, JSON-LD SEO generator.

Heavy engines are injected only when the tool is opened, with an in-panel progress bar and graceful fallback notices on unsupported devices.

Every processor is local: Canvas, pdf-lib, pdf.js, JSZip, Tesseract.js, exifr, qrcode, Web Crypto, MediaRecorder, getDisplayMedia, Intl and AudioContext.

## Languages / RTL

EN / UR / AR / HI with `dir="rtl"` for Urdu and Arabic. Codes, URLs, numbers, dates, Base64 and HEX/RGB stay `dir="ltr"`. All titles, labels, buttons, placeholders and error strings are translated.

## Admin Dashboard (Supabase analytics + auth)

A separate, WordPress-style admin lives at `/admin` (see `admin/index.html`).
It is noindex and fully separate from the public site in design and
navigation. Access requires a Supabase Auth session whose user is listed in
the `admin_users` table (server-side authorization via the
`require-admin` edge function).

Setup: see [ADMIN_SETUP.md](ADMIN_SETUP.md). Tracking on the public site is
provided by `supabase-config.js` + `analytics.js` (page views, tool usage,
unique visitors with country/city only).

## Deploy

Static folder → Cloudflare Pages (build command empty, output `/`). Replace placeholder `canonical`/`og:url` before going live.

## Verification

| Suite | Result |
|---|---|
| Core tools + finder + i18n/RTL + category auto-open | 51/51 |
| Image/PDF/QR/OCR tools | 17/17 |
| Text/calculator/security/media tools | 31/31 |
| Creator/business/developer tools + favorites + palette | 27/27 |
| Responsive card grid + one-tap workspace navigation | 16/16 |
| 20 new image/PDF/text/dev tools | 32/32 |
| Before/after comparison slider | 13/13 |
| 13 pro WASM/AI tools | 20/20 |
| Premium redesign sections + interactions | 15/15 |
| Category library views, pagination, search handoff | 30/30 |
| Per-tool audit (all 100+ opened individually) | 100+ |
| Standalone single-file boot | pass |
| Translation coverage (823 HTML keys + 85 dynamic keys) | 0 missing |
| Translation coverage (596 HTML keys + 78 dynamic keys) | 0 missing |
| Console errors / warnings | 0 |
| Placeholders translated in 4 languages | 24/24 |

## License

MIT — free to use, modify and deploy.
