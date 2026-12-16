# Complete Tool Testing Audit — FreeToolsPro (2026-12-16)

## CRITICAL LIMITATION — read first

- A real browser is **not available** in this environment: the in-app browser tool returned `[browser.disconnected]`, no Chromium/Firefox binary exists, and Playwright cannot install on Android (`Unsupported platform: android`; Linux override rejected).
- Therefore **no tool was opened, clicked, uploaded, downloaded or visually verified in a real browser today.** Any claim of real-browser PASS would be false.
- What WAS executed today: (a) full backup, (b) all available Node tool-logic suites, (c) a jsdom smoke test that loaded all 150 tool routes and opened every one without a JavaScript exception.
- Mobile/desktop visual verification, canvas rendering, camera/mic/file conversion and actual downloads remain **UNVERIFIED** and require a connected browser/device.

## Backup
- `FTP_TOOL_AUDIT_BACKUP_20261216_1803.zip` (complete source, created before any work).

## Executed today (measured)
| Check | Result |
|---|---|
| jsdom smoke: all 150 tool routes opened via `route()` | **150/150** without JS exception; 0 global errors (canvas context unavailable in jsdom, noted) |
| Node suites PASS: batch3 (31), batch9_fix (8), batch10 (24), batch12_fix (6), batch13 (19), batch14 (10), newtools2 (9), audit_exec/PDF (16) | ALL PASS |
| Other existing suites (batch2,4,5,6,7,8,9,11,12, newtools, xmlindent, ai) | FAIL lines are **superseded pre-fix replicas / incorrect expectations** documented in prior batch reports; post-fix suites above pass. They were **not** re-fixed today. |
| `audit_qr`, `audit_pdfjs` | executed; QR and pdf.js paths ran; no new code changes |
| Real browser (desktop + mobile), file uploads/downloads, canvas/camera/media | **NOT EXECUTED** — environment limitation |

## Tool-by-tool status

Legend: `Logic` = most recent executed Node evidence from earlier phases (NOT re-run in browser today). `DOM` = today's jsdom route smoke. `Browser` = every tool is NOT VERIFIED today.

| Tool | Category | Logic evidence | DOM smoke (today) | Real browser (today) |
|---|---|---|---|---|
| converter | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| compressor | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| resizer | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| image-to-pdf | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| merge-pdf | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| split-pdf | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| compress-kb | image | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| cropper | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| base64-color | image | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| exif-viewer | image | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-compress | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-organize | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-watermark | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-password | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| qr-generator | docs | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| ocr | pdf | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| word-counter | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| case-converter | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| text-diff | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| age-date | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| unit-converter | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| percent-calculator | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| password-generator | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| url-encoder | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| voice-recorder | media | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| screen-recorder | media | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| time-tools | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| device-mockup | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| quote-card | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| batch-watermark | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| palette-extractor | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| signature-pad | docs | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| invoice-generator | docs | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| markdown-pdf | text | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| json-tools | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| regex-tester | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| jwt-hash | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| filters | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| flip-rotate | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| favicon | design | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| collage | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| redact | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-meta | pdf | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-reverse | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| table-csv | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| fancy-text | text | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| tts | media | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| stt | media | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| lorem | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| num-words | text | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| bmi | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| tip-split | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| aspect-dpi | image | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| css-gen | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| code-format | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| base64-morse | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-redact | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-annotate | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-compare | pdf | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-bates | pdf | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| bg-remove | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| upscaler | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| passport-sheet | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| vector-trace | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| video-compress | media | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| audio-cut | media | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| resume | docs | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| bulk-codes | docs | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| schema-gen | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| emi-calculator | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| gst-calculator | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| sip-calculator | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| whatsapp-direct | design | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| circle-dp | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| meme-generator | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| color-picker | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| typing-test | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| notepad | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| list-cleaner | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| exam-photo | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| photo-name-date | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| biodata-maker | docs | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| agreement-generator | docs | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| land-converter | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| construction-calc | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| gold-calc | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| reels-safe-zone | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| calendar-converter | daily | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| cgpa-to-percent | education | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| attendance-calculator | education | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| marks-percentage | education | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| gpa-calculator | education | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| exam-grade-calculator | education | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| study-hours-calculator | education | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| final-exam-marks | education | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| class-rank-calculator | education | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| profit-margin | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| break-even | finance | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| salary | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| overtime-pay | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| electricity-bill | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| compound-interest | finance | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| loan-payoff | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| discount | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| markup | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| freelance-hourly-rate | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| svg-to-png | image | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| webp-to-png | image | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| image-color-replacement | image | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| image-dpi-changer | image | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| heic-to-jpg | image | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-to-grayscale | pdf | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| image-to-excel | image | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| cron-generator | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| unix-timestamp | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| dns-lookup | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| ip-lookup | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| user-agent-parser | dev | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| robots-txt-generator | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| htaccess-generator | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| html-entity-encoder | dev | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| xml-formatter | dev | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| sql-formatter | dev | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| youtube-thumbnail-resizer | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| social-media-image-size-checker | design | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| instagram-caption-formatter | design | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| hashtag-counter | design | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| duplicate-text-finder | text | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| line-break-remover | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| reading-time-calculator | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| word-frequency-counter | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| time-zone-meeting-planner | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-to-word | pdf | FIXED | PASS (opened, no JS error) | NOT VERIFIED |
| word-to-pdf | pdf | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| pdf-to-jpg | pdf | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| mp4-to-mp3 | media | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| currency-converter | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| scientific-calculator | daily | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| qr-scanner | docs | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| speed-test | dev | BLOCKED | PASS (opened, no JS error) | NOT VERIFIED |
| income-tax | finance | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| photo-editor | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| ai-writing-assistant | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| ai-summarizer | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| ai-translator | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| ai-grammar-checker | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| ai-content-rewriter | text | PASS | PASS (opened, no JS error) | NOT VERIFIED |
| ai-image-generator | image | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| ai-logo-generator | design | PARTIAL | PASS (opened, no JS error) | NOT VERIFIED |
| ai-resume-assistant | docs | PASS | PASS (opened, no JS error) | NOT VERIFIED |

## Issues found and fixes applied

- No new code defect was demonstrated by the tests that could actually be executed today; **no tool source was modified** (strict instruction: do not disturb working tools).
- Canvas-dependent rendering could not be evaluated in jsdom (`HTMLCanvasElement.getContext` not implemented), so those tools are reported as PARTIAL from earlier wiring verification and NOT VERIFIED in a browser today.

## Tools that could not be tested

- **All 150** could not be tested in a real browser (no browser available).
- Specifically blocked: canvas/image/PDF rendering, camera/mic tools, screen recording, FFmpeg/lamejs WASM paths, download validation and visual mobile/desktop layout.
- Speed Test: PageSpeed keyless quota 429 (honest error shown); needs a free API key for reliable execution.

## Owner action required

Open the local preview in a connected desktop browser and click through the tools, or re-open this OpenCode session in the desktop app so the in-app browser can be used. Only after that can any tool be honestly marked PASS/FAIL in a real browser.

