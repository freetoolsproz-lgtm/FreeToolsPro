import os, re, json, html, textwrap
ROOT=os.path.dirname(os.path.abspath(__file__))
DOM='https://freetoolspro.app'
about=open(os.path.join(ROOT,'about.html'),encoding='utf-8').read()
head_tpl=re.search(r'<!DOCTYPE html>[\s\S]*?</style>', about).group(0)
foot_tpl=re.search(r'<footer class="site-foot">[\s\S]*?</footer>', about).group(0)
head_open=re.search(r'<header class="site-head">[\s\S]*?</header>', about).group(0)
EXTRA='''
  .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:14px}
  .tcard{display:block;padding:14px 16px;border-radius:14px;background:var(--bg);border:1px solid var(--border);text-decoration:none;color:var(--text)}
  .tcard:hover{border-color:var(--primary)}
  .tcard strong{display:block;font-size:15px;margin-bottom:3px}
  .tcard span{font-size:13px;color:var(--muted)}
  .feat-img{width:100%;border-radius:16px;margin:14px 0}
  .toc{background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:14px 18px;margin:14px 0}
  .toc ol{margin:6px 0 6px 18px;padding:0}
  .share{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
  .share a,.share button{padding:8px 14px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text);text-decoration:none;font-weight:600;font-size:13px;cursor:pointer}
  .byline{font-size:13px;color:var(--muted);margin-top:8px}
  .chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
  .chip{padding:6px 12px;border-radius:999px;background:var(--primary-soft);color:var(--primary);text-decoration:none;font-weight:600;font-size:13px}
  .pager{display:flex;gap:10px;margin-top:20px}
  .pager a{padding:9px 16px;border-radius:999px;border:1px solid var(--border);text-decoration:none;font-weight:700}
'''
from urllib.parse import quote as _uq
def shares_quote(s): return _uq(s, safe='')
CATS={'technology':'Technology','ai-tutorials':'AI Tutorials','pdf-tutorials':'PDF Tutorials','image-editing':'Image Editing','video-editing':'Video Editing','seo-guides':'SEO Guides','online-tools-tutorials':'Online Tools Tutorials','tips-and-tricks':'Tips and Tricks'}
ARTICLES=[
 dict(slug='how-to-compress-pdf-without-losing-quality',title='How to Compress a PDF Without Losing Quality',cat='pdf-tutorials',tags=['PDF','Compression','Email'],date='2026-12-01',updated='2026-12-10',featured=True,popular=1,tools=['pdf-compress','compress-kb'],
  desc='Compress PDF files smaller for email and uploads while keeping text and images readable — a practical guide with free browser tools.',
  body='''<p>Large PDFs are the number one reason uploads fail, emails bounce and forms reject attachments. The good news: most PDFs can shrink by 50–90% without any visible loss, if you compress the right way.</p><h2 id="why">Why PDFs get so big</h2><p>PDFs balloon because of one simple reason: embedded images. A phone photo dropped into a document at full resolution can be several megabytes, even though email and forms only need a fraction of that size. Text itself is tiny — compressing images inside the PDF is what saves space.</p><h2 id="steps">Step-by-step: compress a PDF in your browser</h2><ol><li>Open the <a href="../../tools/pdf-compress/">PDF Compressor</a>.</li><li>Drop your PDF in — it never leaves your device.</li><li>Press process and download the smaller file.</li><li>Open the result and check text sharpness before sharing.</li></ol><h2 id="tips">Tips to keep quality high</h2><ul><li>Start with medium compression; re-compress only if the size is still too large.</li><li>If the PDF is mostly photos, image compression matters more than anything else.</li><li>For print, keep a master copy uncompressed and archive the small version only for sharing.</li></ul>''',
  faqs=[('Will compression hurt text quality?','No — text is stored as text, not pictures, so it stays crisp at any size. Only embedded images change.'),('How small can a PDF get?','A text-heavy PDF often shrinks from megabytes to a few hundred kilobytes. Photo-heavy scans shrink less unless you accept lower image resolution.'),('Is it safe to compress sensitive PDFs online?','With FreeToolsPro nothing is uploaded: compression runs locally in your browser tab, so confidential documents stay on your device.')]),
 dict(slug='merge-pdf-files-online-guide',title='Merge PDF Files Online – Free Guide',cat='pdf-tutorials',tags=['PDF','Merge'],date='2026-12-03',updated='2026-12-03',popular=2,tools=['merge-pdf','split-pdf','pdf-organize'],
  desc='Merge multiple PDFs into one document in seconds — works for assignments, invoices and e-books, right in your browser.',
  body='''<p>Assignments, invoices, e-books, scanned chapters — modern work lives in many small PDFs. Merging them into one file makes sharing, printing and archiving far simpler.</p><h2 id="steps">Step-by-step: merge PDFs for free</h2><ol><li>Open the <a href="../../tools/merge-pdf/">Merge PDF</a> tool.</li><li>Add your PDFs in the order you want them.</li><li>Drag to reorder pages or files if needed.</li><li>Process and download the single merged PDF.</li></ol><h2 id="before">Before you merge</h2><ul><li>Remove pages you do not need first with <a href="../../tools/pdf-organize/">Organize PDF</a>.</li><li>Rotate sideways pages so the merged file reads consistently.</li><li>Compress the result if it will be emailed.</li></ul>''',
  faqs=[('Can I merge only some pages from each PDF?','Yes — split out the pages you need with Split PDF, then merge the extracts.'),('Does merging reduce quality?','No. Merging copies pages losslessly; the combined file is the sum of its parts.'),('Is there a file limit?','Processing is local, so limits depend on your device memory. Very large merges are best split into batches.')]),
 dict(slug='ocr-image-to-text-guide',title='OCR: Image to Text Guide',cat='ai-tutorials',tags=['OCR','Text','AI'],date='2026-12-05',updated='2026-12-08',popular=4,tools=['ocr','pdf-to-word','word-counter'],
  desc='Extract real, editable text from photos and scans with OCR — for notes, documents and quick copying, all in your browser.',
  body='''<p>Printed documents, screenshots, handwritten notes — OCR (optical character recognition) turns pictures of text into text you can search, edit and paste anywhere.</p><h2 id="steps">Step-by-step: image to text</h2><ol><li>Open the <a href="../../tools/ocr/">Image to Text (OCR)</a> tool.</li><li>Upload a clear photo or scan of the document.</li><li>Wait for recognition, then copy or download the text.</li></ol><h2 id="inputs">Taking better OCR inputs</h2><ul><li>Photograph straight-on with even lighting; avoid shadows across the page.</li><li>Higher resolution helps small print — 200 DPI or more is a good target.</li><li>For PDFs, extract text directly with <a href="../../tools/pdf-to-word/">PDF to Word</a> when the PDF already contains a text layer.</li></ul>''',
  faqs=[('Does OCR work with handwritten text?','Printed text is recognized most reliably. Neat handwriting often works too, but results vary by script and clarity.'),('Which languages are supported?','Common scripts including English, Hindi and Urdu are recognized best with clear print.'),('Is my document uploaded anywhere?','No. OCR runs locally in your browser; your images never leave your device. You can also count words in the result with the Word Counter.')]),
 dict(slug='reduce-image-size-for-email',title='How to Reduce Image Size for Email and Forms',cat='image-editing',tags=['Images','Compression','Email'],date='2026-12-02',updated='2026-12-02',tools=['compressor','compress-kb','resizer'],
  desc='Shrink photos to exact KB targets for email attachments, job forms and portals — without installing anything.',
  body='''<p>Email attachments cap out around 10–25 MB, and many college/job portals demand images under 100 KB or an exact size like 50 KB. Resizing smartly gets you under the limit without turning photos to mush.</p><h2 id="steps">Step-by-step: compress to an exact KB</h2><ol><li>Open <a href="../../tools/compress-kb/">Compress to KB</a>.</li><li>Pick the target size (50 KB, 100 KB, 200 KB…).</li><li>Download the resized image and attach it.</li></ol><h2 id="which">Choosing the right tool</h2><ul><li>Exact-KB portals: use Compress to KB.</li><li>General shrinking: the <a href="../../tools/compressor/">Image Compressor</a> balances size and quality.</li><li>Known pixel dimensions needed: use <a href="../../tools/resizer/">Resize Image</a> first, then compress.</li></ul>''',
  faqs=[('Why do forms demand such small images?','Portals store lakhs of applications; small files keep their servers fast and cheap.'),('Will my photo look bad at 50 KB?','At passport-photo dimensions, a well-compressed JPEG at 50 KB still looks sharp — most bytes in phone photos are wasted resolution.'),('What format should I submit?','JPG for photos, PNG only when sharp edges or transparency matter.')]),
 dict(slug='ai-background-remover-guide',title='AI Background Remover Guide',cat='ai-tutorials',tags=['AI','Images','Ecommerce'],date='2026-12-09',updated='2026-12-09',featured=True,popular=3,tools=['bg-remove','photo-editor'],
  desc='Remove image backgrounds automatically with AI — perfect for product photos, profile pictures and thumbnails, free in your browser.',
  body='''<p>A busy background can ruin an otherwise great photo. AI background removal separates the subject from its scene in one click — ideal for shop listings, resumes and social posts.</p><h2 id="steps">Step-by-step: remove a background</h2><ol><li>Open the <a href="../../tools/bg-remove/">Background Remover</a>.</li><li>Upload a clear photo with one clear subject.</li><li>Download the transparent PNG when ready.</li></ol><h2 id="tips">Getting clean edges</h2><ul><li>Good contrast between subject and background gives the cleanest cut-out.</li><li>Avoid hair-fine details against busy backgrounds when possible.</li><li>Swap in a plain color or your own backdrop afterwards in the <a href="../../tools/photo-editor/">Photo Editor</a>.</li></ul>''',
  faqs=[('Do I need to create an account?','No. FreeToolsPro tools run in your browser with no sign-up and no watermark.'),('What happens to my photo?','It is processed locally on your device and never uploaded.'),('What format do I get?','A transparent PNG you can place on any background or product listing.')]),
 dict(slug='photo-editor-complete-guide',title='Photo Editor Complete Guide',cat='image-editing',tags=['Images','Editing','Tutorial'],date='2026-12-12',updated='2026-12-14',featured=True,trending=True,popular=5,tools=['photo-editor','cropper','filters'],
  desc='Crop, rotate, flip, adjust brightness and contrast, add text and export high-quality images — a complete photo editor guide.',
  body='''<p>Most photo fixes need five operations: crop tighter, straighten rotation, balance light, add polish, and export at the right size. Our <a href="../../tools/photo-editor/">Advanced Photo Editor</a> does all of them in one place.</p><h2 id="workflow">A reliable editing workflow</h2><ol><li><strong>Crop first.</strong> Set a ratio (1:1, 4:3, 16:9) or keep the original framing.</li><li><strong>Straighten.</strong> Rotate in 90° steps and flip if the photo is mirrored.</li><li><strong>Light.</strong> Raise brightness slowly; use contrast to add depth without harshness.</li><li><strong>Color.</strong> Saturation boosts life; presets like Vivid or Sepia finish the look.</li><li><strong>Text last.</strong> Add captions after adjustments so they stay crisp.</li></ol><h2 id="export">Exporting at the right quality</h2><p>PNG keeps every pixel (best for screenshots and graphics); JPG at 92% quality is plenty for photos and much smaller. Use the width field when a platform demands exact pixels — for larger single-purpose edits, the dedicated <a href="../../tools/cropper/">Cropper</a> and <a href="../../tools/filters/">Filters</a> tools still exist.</p>''',
  faqs=[('Does editing reduce quality?','Exports are generated from your original resolution. JPG quality is set high (92%) by default.'),('Can I undo an adjustment?','Reset restores all settings to neutral in one click.'),('Is my photo uploaded?','Never — editing happens on a local canvas in your browser.')]),
 dict(slug='website-speed-test-explained',title='Website Speed Test: What the Scores Mean',cat='seo-guides',tags=['SEO','Performance','Core Web Vitals'],date='2026-12-11',updated='2026-12-11',trending=True,tools=['speed-test','schema-gen'],
  desc='Understand PageSpeed scores, LCP, CLS and Core Web Vitals — and how to test any website speed for free, no sign-up.',
  body='''<p>Search engines rank fast sites higher, and visitors leave slow ones. A lab speed test measures how a page performs on a simulated phone network — here is how to read the numbers honestly.</p><h2 id="scores">The four scores</h2><ul><li><strong>Performance</strong> — loading and interactivity (the headline number).</li><li><strong>Accessibility</strong> — labels, contrast, focus order for keyboard and screen-reader users.</li><li><strong>Best Practices</strong> — modern, safe web habits.</li><li><strong>SEO</strong> — crawlability basics like meta tags and mobile-friendliness.</li></ul><h2 id="vitals">Core Web Vitals in brief</h2><p><strong>LCP</strong> (Largest Contentful Paint) should be under 2.5s; <strong>CLS</strong> (layout shift) under 0.1; <strong>INP</strong> under 200ms. Lab tests approximate these on a mid-range phone with throttled 4G.</p><h2 id="steps">Run your own test</h2><ol><li>Open the <a href="../../tools/speed-test/">Website Speed Test</a>.</li><li>Enter any URL and pick Mobile or Desktop.</li><li>Read the four scores and the metric list below them.</li></ol><p>Fresh audits of your own pages point at the fixes that matter most (usually oversized images or render-blocking scripts). Pair the results with valid structured data from the <a href="../../tools/schema-gen/">Schema Generator</a>.</p>''',
  faqs=[('Why did my test fail with a quota message?','Google limits keyless PageSpeed queries. Wait a few minutes and retry, or add a free API key in the tool code.'),('Is a lab score the same as real-user data?','No — lab tests are simulated. Field data from real visitors can differ; treat lab scores as a fix-list, not a verdict.'),('What score should I aim for?','90+ performance is excellent; 50–89 is workable; below 50 usually means big images or heavy scripts to trim.')]),
 dict(slug='pdf-to-word-vs-pdf-to-jpg',title='PDF to Word vs PDF to JPG',cat='pdf-tutorials',tags=['PDF','Word','Images'],date='2026-12-13',updated='2026-12-13',trending=True,tools=['pdf-to-word','pdf-to-jpg','ocr'],
  desc='Editable text or pictures? Compare PDF to Word and PDF to JPG — when to use each, what survives conversion, and privacy notes.',
  body='''<p>Both conversions start from the same PDF, but they serve opposite goals: <strong>Word</strong> keeps text editable; <strong>JPG/PNG</strong> freezes pages as pictures. Picking right saves a redo.</p><h2 id="word">Choose PDF to Word when…</h2><ul><li>You need to edit, translate or reformat the text.</li><li>The PDF has a real text layer (most born-digital PDFs do).</li><li>You plan to reuse paragraphs in new documents.</li></ul><p>Use the <a href="../../tools/pdf-to-word/">PDF to Word Converter</a> — pages become paragraphs you can edit in Word or Google Docs.</p><h2 id="jpg">Choose PDF to JPG/PNG when…</h2><ul><li>You need thumbnails, previews or slides.</li><li>The PDF is scanned images with no text layer.</li><li>Layout must look pixel-identical (forms, certificates).</li></ul><p>Use the <a href="../../tools/pdf-to-jpg/">PDF to JPG/PNG Converter</a> for crisp per-page images (ZIP when multi-page).</p><h2 id="both">When you need both</h2><p>Convert to images first if you need visuals, and to Word if you need the words — or run OCR (<a href="../../tools/ocr/">Image to Text</a>) on the JPGs when the PDF has no text layer at all.</p>''',
  faqs=[('Does PDF to Word keep images?','This converter focuses on text; embedded images are not carried into the DOCX. Use PDF to JPG when visuals matter.'),('Can I convert a scanned PDF to Word?','Scans have no text layer. Convert pages to images first, then OCR them.'),('Are my files uploaded?','No — both converters run locally in your browser.')]),
 dict(slug='mp4-to-mp3-quality-guide',title='MP4 to MP3: Extract Audio Guide',cat='video-editing',tags=['Video','Audio','MP3'],date='2026-12-06',updated='2026-12-06',tools=['mp4-to-mp3','audio-cut'],
  desc='Turn MP4 and other videos into genuine MP3 files: bitrate guide, format facts and privacy notes for audio extraction.',
  body='''<p>Extracting audio from video is perfect for lectures, interviews and music practice files. The trick is choosing an MP3 bitrate that matches the source — higher numbers are not always better.</p><h2 id="steps">Step-by-step: MP4 to MP3</h2><ol><li>Open the <a href="../../tools/mp4-to-mp3/">MP4 to MP3 Converter</a>.</li><li>Choose your video file and bitrate.</li><li>Download the MP3 — it is a real audio/mpeg file, playable everywhere.</li></ol><h2 id="bitrate">Bitrate guide</h2><ul><li><strong>128 kbps</strong> — speech and podcasts; smallest files.</li><li><strong>192 kbps</strong> — the sweet spot for music and lectures.</li><li><strong>320 kbps</strong> — maximum quality; only worth it when the source is high quality.</li></ul><p>Need to trim the result? <a href="../../tools/audio-cut/">Audio Cutter</a> opens the MP3 or recording next.</p>''',
  faqs=[('Is the MP3 genuine or renamed?','Genuine. Audio is decoded and re-encoded as MP3 frames — verified by file signature.'),('Can I convert long videos?','Yes, but longer files take longer and more memory. Shorter clips convert fastest.'),('Is my video uploaded?','No — decoding and encoding happen locally in your browser.')]),
 dict(slug='qr-scanner-safely',title='QR Scanner Safety: Scan Codes Without Risk',cat='technology',tags=['QR','Security','Mobile'],date='2026-12-04',updated='2026-12-04',tools=['qr-scanner','qr-generator'],
  desc='How QR scanners work, why camera scanning is safer than mystery links, and how to inspect a code before opening it.',
  body='''<p>QR codes are everywhere — payments, menus, Wi-Fi, posters. The code itself is harmless; the risk is what it points to. A safe scanner shows you the destination before you tap.</p><h2 id="steps">Step-by-step: scan safely</h2><ol><li>Open the <a href="../../tools/qr-scanner/">QR Code Scanner</a>.</li><li>Start the camera (or upload a screenshot/photo of the code).</li><li>Read the decoded text first — only open links you recognize.</li></ol><h2 id="checks">30-second safety checks</h2><ul><li>Unexpected domains or shortened URLs deserve suspicion.</li><li>Payment codes: verify the payee name inside your bank/UPI app before confirming.</li><li>Codes that demand downloads or logins are red flags.</li></ul><p>Our scanner displays content as plain text (links open only for http/https, with proper opener protection), and generating your own codes is just as easy with the <a href="../../tools/qr-generator/">QR Generator</a>.</p>''',
  faqs=[('Does the scanner upload my photo?','No — decoding runs locally with the jsQR library in your browser.'),('Why did the camera not start?','Camera needs permission and a secure (HTTPS) page. You can also upload an image of the code instead.'),('Can a QR code contain text only?','Yes — plain text, Wi-Fi details, contact cards and links are all common payloads.')]),
 dict(slug='income-tax-calculator-india-guide',title='Income Tax Calculator India Guide',cat='tips-and-tricks',tags=['Finance','Tax','India'],date='2026-12-08',updated='2026-12-08',popular=6,tools=['income-tax','emi-calculator'],
  desc='How India\'s new-regime slabs, standard deduction and Section 87A rebate work — and how to estimate your tax in seconds.',
  body='''<p>India\'s new regime taxes income in slabs, grants a ₹75,000 standard deduction to salaried taxpayers, and — since FY 2025-26 — effectively zeroes tax up to ₹12 lakh of taxable income via the Section 87A rebate. Here is the math, step by step.</p><h2 id="slabs">FY 2025-26 new-regime slabs</h2><ul><li>₹0–4 lakh: nil</li><li>₹4–8 lakh: 5%</li><li>₹8–12 lakh: 10%</li><li>₹12–16 lakh: 15%</li><li>₹16–20 lakh: 20%</li><li>₹20–24 lakh: 25%</li><li>Above ₹24 lakh: 30%</li></ul><h2 id="steps">Estimate your tax</h2><ol><li>Open the <a href="../../tools/income-tax/">Income Tax Calculator</a>.</li><li>Select India, enter annual income and any extra deductions.</li><li>Tick “salaried” for the standard deduction if it applies.</li><li>Read the payable tax (with 4% cess) and the slab breakdown.</li></ol><h2 id="rebate">The 87A rebate in plain words</h2><p>If taxable income is up to ₹12 lakh, tax is rebated up to ₹60,000 — so many middle incomes pay zero tax before cess. It does not apply to special-rate incomes like some capital gains, which is why the calculator labels itself an estimate, not advice. Planning a loan alongside? Check affordability with the <a href="../../tools/emi-calculator/">EMI Calculator</a>.</p>''',
  faqs=[('Is this the old or new regime?','This tool implements the new regime (default) for FY 2025-26.'),('What is standard deduction?','Salaried taxpayers subtract Rs 75,000 from gross income before slab tax, on top of other deductions you declare.'),('Can I rely on it for filing?','No — it is an estimator. File with the official utility or a CA for accuracy.')]),
 dict(slug='scientific-calculator-trig-guide',title='Scientific Calculator Trig Guide',cat='online-tools-tutorials',tags=['Calculator','Math','Study'],date='2026-12-07',updated='2026-12-07',tools=['scientific-calculator','unit-converter'],
  desc='Degrees vs radians, sin/cos/tan, logs and powers explained simply — with a free scientific calculator that supports keyboard input.',
  body='''<p>Scientific calculators look intimidating until you know three ideas: angle mode, function order, and brackets. Master those and every button makes sense.</p><h2 id="degrees">Degrees vs radians</h2><p>Trigonometry measures angles. <strong>Degrees</strong> are the everyday unit (360° in a circle) — school problems usually want this mode. <strong>Radians</strong> are the calculus unit (2π in a circle). Our <a href="../../tools/scientific-calculator/">Scientific Calculator</a> has a Degrees/Radians toggle; check it before blaming your answer.</p><h2 id="order">Order of operations</h2><ol><li>Brackets first: <code>(2+3)*4 = 20</code>.</li><li>Powers next: <code>2^10 = 1024</code>.</li><li>Then × ÷, then + −.</li><li>Percent and factorial apply to the number just before them: <code>50% = 0.5</code>, <code>5! = 120</code>.</li></ol><h2 id="try">Try it</h2><p>Type <code>sin(30)</code> in Degrees — you should get 0.5. Switch to Radians and <code>sin(pi/2)</code> gives 1. Logs come in two flavors: <code>log</code> is base-10 (log(100)=2) and <code>ln</code> is natural (ln(e)=1). For everyday conversions afterwards, the <a href="../../tools/unit-converter/">Unit Converter</a> handles the rest.</p>''',
  faqs=[('Does it support keyboard input?','Yes — type the expression and press Enter, or use the on-screen keys.'),('Why is sin(30) wrong in radians?','In radian mode 30 means 30 radians. Switch to Degrees for school-style questions.'),('Can it do implicit multiplication?','Yes — 2(3+4) and 2pi evaluate correctly.')]),
]
ARTICLES.append({'slug': 'how-to-watermark-pdf-files', 'title': 'How to Watermark PDF Files for Free', 'cat': 'pdf-tutorials', 'tags': ['PDF', 'Watermark', 'Step-by-Step'], 'date': '2026-12-16', 'updated': '2026-12-16', 'featured': False, 'popular': 0, 'trending': False, 'tools': ['pdf-watermark'], 'desc': 'Add a diagonal watermark and page numbers to a PDF for free in the browser — private, no upload, one file at a time, step by step.', 'body': '<p>You get a PDF from a client with a request: add a diagonal watermark and page numbers. Then another PDF from a colleague asks for the same thing.</p>\n<p>Neither file needs to leave your device. The PDF Watermark &amp; Page Numbers tool does both jobs on one file, in the browser, without installing anything.</p>\n<h2 id="quick">Quick reference</h2>\n<p>The tool exposes a small set of real options. The watermark is drawn rotated, roughly across the middle of every page.</p>\n<table>\n<thead><tr><th>Setting</th><th>Options</th><th>Default</th></tr></thead>\n<tbody>\n<tr><td>Watermark text</td><td>Any text; leave empty to skip the watermark</td><td>CONFIDENTIAL</td></tr>\n<tr><td>Opacity</td><td>Slider, 5% to 100%</td><td>30%</td></tr>\n<tr><td>Color</td><td>Any color pick</td><td>#e11d48</td></tr>\n<tr><td>Font size</td><td>Number, 8 to 200 pt</td><td>50 pt</td></tr>\n<tr><td>Page numbers</td><td>Turn on to add Page N of M labels</td><td>Off</td></tr>\n<tr><td>Page number position</td><td>Bottom center or bottom right</td><td>Bottom center</td></tr>\n</tbody>\n</table>\n<h2 id="steps">Step-by-step: watermark a PDF</h2>\n<ol>\n<li>Open the <a href="../../tools/pdf-watermark/">PDF Watermark &amp; Page Numbers</a> tool.</li>\n<li>Drop your PDF in the dropzone. The tool takes only one PDF per run, so process multiple files one at a time.</li>\n<li>Type the watermark text, for example <b>CONFIDENTIAL</b>. Leave the field empty if you only want page numbers.</li>\n<li>Set opacity, color and font size. Start with the defaults (30%, #e11d48, 50) and adjust only if the result is too faint or too small.</li>\n<li>Turn on <b>Add page numbers</b> if the file needs an audit trail, and pick bottom center or bottom right.</li>\n<li>Process the file and download the result. The output keeps the original name with <code>-watermarked.pdf</code> appended.</li>\n</ol>\n<h2 id="tips">Pro tips and common mistakes</h2>\n<ul>\n<li>Start with the defaults. 30% opacity and size 50 look fine on most documents; raise opacity only if the text is too faint.</li>\n<li>Font size is limited to 8 to 200 pt; pick a value inside that range.</li>\n<li>Blank watermark text is not a bug. It means no watermark, and only page numbers are added.</li>\n<li>The same watermark is drawn on every page. If you need different marks per page, edit the PDF between runs.</li>\n<li>Open the downloaded file before sending it. Confirm the watermark and the page numbers are visible.</li>\n</ul>\n<h2 id="privacy">Privacy note</h2>\n<p>The tool runs entirely in your browser tab: your PDF is read, stamped and saved locally. Nothing is sent to a server, no account is needed, and the file only exists on your device until you download the result. That also makes it a safe choice for contracts and reports with confidential details.</p>\n<h2 id="faqs">FAQs</h2>\n<p><strong>Can I watermark more than one PDF at once?</strong> No. The tool accepts only one PDF per run, so process each file separately; the downloaded file keeps the original name with <code>-watermarked.pdf</code> appended.</p>\n<p><strong>Does the watermark change the PDF\'s content?</strong> No. Existing pages, text and images stay the same. The watermark adds a rotated copy of the watermark text on every page, and optional page numbers.</p>\n<p><strong>Where do the page numbers go?</strong> They read Page N of M, for example Page 3 of 12, and sit near the bottom: bottom center or bottom right, as set in the tool.</p>\n<p><strong>Will the file still open in other PDF readers?</strong> Yes. The output is a standard PDF, so Adobe Reader and other viewers open it normally.</p>', 'faqs': [['Can I watermark more than one PDF at once?', 'No. The tool accepts only one PDF per run, so process each file separately; the downloaded file keeps the original name with -watermarked.pdf appended.'], ["Does the watermark change the PDF's content?", 'No. Existing pages, text and images stay the same. The watermark adds a rotated copy of the watermark text on every page, and optional page numbers.'], ['Where do the page numbers go?', 'They read Page N of M, for example Page 3 of 12, and sit near the bottom: bottom center or bottom right, as set in the tool.'], ['Will the file still open in other PDF readers?', 'Yes. The output is a standard PDF, so Adobe Reader and other viewers open it normally.']]})
ARTICLES.append({'slug': 'how-to-protect-pdf-with-password', 'title': 'How to Protect a PDF with a Password', 'cat': 'pdf-tutorials', 'tags': ['PDF', 'Password', 'Security'], 'date': '2026-12-16', 'updated': '2026-12-16', 'featured': False, 'popular': 0, 'trending': False, 'tools': ['pdf-password'], 'desc': 'Password-protect a PDF or unlock one you already have the password for — free, private, one file at a time, step by step.', 'body': '<p>Some PDFs should not be opened by anyone: contracts, invoices, reports with client details. Without a password, anyone who gets the file can open it and copy the text.</p>\n<p>You do not need Adobe Acrobat or a paid subscription. The Password Protect / Unlock PDF tool does both jobs in the browser: lock a PDF with a password, or unlock one you already own.</p>\n<h2 id="quick">Quick reference</h2>\n<p>The tool has two modes. Pick the one that matches your task:</p>\n<table>\n<thead><tr><th>Task</th><th>Mode</th><th>What you enter</th><th>Output file</th></tr></thead>\n<tbody>\n<tr><td>Lock a PDF</td><td>Protect</td><td>Any password (required)</td><td>name-protected.pdf</td></tr>\n<tr><td>Unlock a PDF</td><td>Unlock</td><td>The correct password</td><td>name-unlocked.pdf</td></tr>\n</tbody>\n</table>\n<h2 id="steps">Step-by-step: protect or unlock a PDF</h2>\n<ol>\n<li>Open the <a href="../../tools/pdf-password/">Password Protect / Unlock PDF</a> tool.</li>\n<li>Choose <b>Protect</b> to lock a file, or <b>Unlock</b> to open one you already have the password for.</li>\n<li>Enter a password in the Password field. The tool refuses to run if the field is empty.</li>\n<li>Drop your PDF in the dropzone.</li>\n<li>Process the file and download the result. The output keeps the original name with <code>-protected.pdf</code> or <code>-unlocked.pdf</code> appended.</li>\n</ol>\n<figure class="blog-visual">\n  <img src="../../blog/images/how-to-protect-pdf-with-password-step-1.png" alt="Mockup of the Password Protect / Unlock PDF tool: Mode set to Protect, a password field, a dropzone for a PDF, and a Process button." loading="lazy" />\n  <figcaption>The tool panel: choose Protect or Unlock, type the password, drop the PDF, then press Process.</figcaption>\n</figure>\n<h2 id="modes">Protect vs unlock</h2>\n<p>Protecting encrypts the file. The tool sets both the user password and the owner password to the one you enter, and saves as <code>name-protected.pdf</code>.</p>\n<p>Unlocking rebuilds the pages into a new PDF without the password and saves as <code>name-unlocked.pdf</code>.</p>\n<figure class="blog-visual">\n  <img src="../../blog/images/how-to-protect-pdf-with-password-before-after.png" alt="Left: an unprotected PDF that anyone can open. Right: the same PDF protected with a password." loading="lazy" />\n  <figcaption>Before: an unprotected PDF can be opened by anyone. After: the same file protected with a password.</figcaption>\n</figure>\n<h2 id="mistakes">Common mistakes</h2>\n<ul>\n<li>Leaving the password empty. The tool refuses to run.</li>\n<li>Typing the wrong password in Unlock mode. The tool shows an error and produces no file.</li>\n<li>Trying to unlock a file that was never protected. The tool reports an error because there is nothing to unlock.</li>\n<li>Assuming the output keeps the original name. It gets <code>-protected.pdf</code> or <code>-unlocked.pdf</code> appended.</li>\n</ul>\n<figure class="blog-visual">\n  <img src="../../blog/images/how-to-protect-pdf-with-password-mistake.png" alt="Left: a wrong password with a red cross. Right: the correct password with a green check." loading="lazy" />\n  <figcaption>Wrong password: the tool refuses and shows an error. Correct password: the PDF unlocks.</figcaption>\n</figure>\n<h2 id="cheatsheet">Quick cheat sheet</h2>\n<p>Keep this open when you forget the details:</p>\n<figure class="blog-visual">\n  <img src="../../blog/images/how-to-protect-pdf-with-password-cheatsheet.png" alt="Cheat sheet: Protect needs a password and outputs name-protected.pdf; Unlock needs the exact password and outputs name-unlocked.pdf." loading="lazy" />\n  <figcaption>Protect needs a password; unlock needs the exact password. Outputs get -protected.pdf or -unlocked.pdf appended.</figcaption>\n</figure>\n<h2 id="privacy">Privacy note</h2>\n<p>The tool runs entirely in your browser tab: your PDF is read, encrypted or rebuilt, and saved locally. Nothing is sent to a server, no account is needed, and the file only exists on your device until you download the result.</p>\n<h2 id="faqs">FAQs</h2>\n<p><strong>Can I protect a PDF with an empty password?</strong> No. The tool refuses to run; it asks for a password first. An empty password is treated as missing.</p>\n<p><strong>What happens when I unlock a PDF with the wrong password?</strong> The tool shows an error and does not produce a file. Re-enter the correct password; if the PDF is unreadable, the tool also reports an error.</p>\n<p><strong>Where do I find the output file?</strong> The output keeps the original name with <code>-protected.pdf</code> or <code>-unlocked.pdf</code> appended. Open the folder you downloaded to it in.</p>\n<p><strong>Does the unlocked PDF keep my content?</strong> Yes. Unlocking rebuilds the pages into a new PDF, so the text and images are still there. The pages are re-rendered, but the visible content is unchanged.</p>', 'faqs': [['Can I protect a PDF with an empty password?', 'No. The tool refuses to run; it asks for a password first. An empty password is treated as missing.'], ['What happens when I unlock a PDF with the wrong password?', 'The tool shows an error and does not produce a file. Re-enter the correct password; if the PDF is unreadable, the tool also reports an error.'], ['Where do I find the output file?', 'The output keeps the original name with -protected.pdf or -unlocked.pdf appended. Open the folder you downloaded to it in.'], ['Does the unlocked PDF keep my content?', 'Yes. Unlocking rebuilds the pages into a new PDF, so the text and images are still there. The pages are re-rendered, but the visible content is unchanged.']]})
print('articles defined:',len(ARTICLES))

from PIL import Image, ImageDraw, ImageFont
def page(slugpath, title, desc, crumb, hero_h1, hero_lead, body_html, jsonld_extra=''):
    url=f'{DOM}/{slugpath}'
    assert len(title)<60, (slugpath,title,len(title))
    while len(desc)<140: desc+=' Works on mobile and desktop.'
    if len(desc)>160: desc=desc[:157].rsplit(' ',1)[0]+'.'
    head=head_tpl
    head=re.sub(r'<title>[^<]*</title>', f'<title>{html.escape(title)}</title>', head, count=1)
    head=re.sub(r'<meta name="description" content="[^"]*" />', f'<meta name="description" content="{html.escape(desc,quote=True)}" />', head, count=1)
    head=head.replace('https://freetoolspro.app/about.html', url)
    head=re.sub(r'<meta property="og:title" content="[^"]*" />', f'<meta property="og:title" content="{html.escape(title,quote=True)}" />', head, count=1)
    head=re.sub(r'<meta property="og:description" content="[^"]*" />', f'<meta property="og:description" content="{html.escape(desc,quote=True)}" />', head, count=1)
    head=re.sub(r'<meta property="og:url" content="[^"]*" />', f'<meta property="og:url" content="{url}" />', head, count=1)
    head=head.replace('</style>', EXTRA+'</style>',1)
    depth=slugpath.count('/')
    pre='../'*depth
    extra='\n  <script src="'+pre+'site-settings.js?v=20261216b" defer></script>\n  <link rel="stylesheet" href="'+pre+'tool-ui.css?v=20261216h" />'
    full_head=head+'\n'+f'  <link rel="alternate" hreflang="en" href="{url}" />\n  <link rel="alternate" hreflang="x-default" href="{url}" />'+extra+'\n</head>'
    depth=slugpath.count('/')
    pre='../'*depth
    hdr=head_open
    for f in ['index.html','about.html','contact.html','privacy-policy.html','terms.html','disclaimer.html']:
        hdr=hdr.replace(f'href="{f}"', f'href="{pre}{f}"')
    ft=foot_tpl
    ft=ft.replace('</nav>', f'<a href="{pre}categories/ai-tools/">AI Tools</a><a href="{pre}blog/">Blog</a><a href="{pre}resources/">Free Resources</a></nav>')
    for f in ['privacy-policy.html','about.html','contact.html','terms.html','disclaimer.html','tool-descriptions.html']:
        ft=ft.replace(f'href="{f}"', f'href="{pre}{f}"')
    bc_name, bc_url, bc_html = crumb
    board=json.dumps({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":DOM+"/"},{"@type":"ListItem","position":2,"name":bc_name,"item":bc_url}]},ensure_ascii=False)
    jld=f'<script type="application/ld+json">\n{board}\n  </script>\n'
    if jsonld_extra: jld+=jsonld_extra+'\n'
    doc=f'''{full_head}
<body>
{hdr}
<main class="page">
  <div class="crumb">{bc_html}</div>
  <div class="legal-hero"><h1>{hero_h1}</h1><p class="lead">{hero_lead}</p><p class="updated">Last updated: 15 December 2026</p></div>
  <article>
{body_html}
  </article>
</main>
{ft}
{jld}</body>
</html>
'''
    p=os.path.join(ROOT,slugpath,'index.html')
    os.makedirs(os.path.dirname(p),exist_ok=True)
    open(p,'w',encoding='utf-8').write(doc)
    return p

CAT_HUE={'technology':(37,99,235),'ai-tutorials':(124,58,237),'pdf-tutorials':(225,29,72),'image-editing':(13,148,136),'video-editing':(219,39,119),'seo-guides':(8,145,178),'online-tools-tutorials':(194,65,14),'tips-and-tricks':(5,150,105)}
def font_try(size):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/TTF/DejaVuSans-Bold.ttf']:
        if os.path.isfile(p): return ImageFont.truetype(p,size)
    try: return ImageFont.load_default(size=size)
    except Exception: return ImageFont.load_default()
def cover(slug,title,cat):
    W,H=1200,630
    c1=CAT_HUE.get(cat,(79,70,229)); c2=tuple(min(255,x+70) for x in c1)
    img=Image.new('RGB',(W,H))
    px=img.load()
    for y in range(H):
        t=y/H
        for x in range(0,W,4):
            col=tuple(int(c1[i]+(c2[i]-c1[i])*(x/W*0.6+t*0.4)) for i in range(3))
            for dx in range(4): px[x+dx,y]=col
    d=ImageDraw.Draw(img,'RGBA')
    for (cx,cy,r) in [(1050,120,210),(1020,540,140),(180,560,90)]:
        d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=(255,255,255,90),width=4)
    f1=font_try(54); f2=font_try(30)
    d.text((60,52),CATS.get(cat,cat).upper(),font=f2,fill=(255,255,255))
    words=title.split(); lines=[]; cur=''
    for w in words:
        if d.textlength((cur+' '+w).strip(),font=f1)>W-140 and cur: lines.append(cur); cur=w
        else: cur=(cur+' '+w).strip()
    if cur: lines.append(cur)
    y=150
    for ln in lines[:3]:
        d.text((60,y),ln,font=f1,fill=(255,255,255)); y+=68
    d.text((60,H-70),'FreeToolsPro Blog',font=f2,fill=(255,255,255))
    path=os.path.join(ROOT,'blog','images',slug+'.png')
    os.makedirs(os.path.dirname(path),exist_ok=True)
    img.save(path,optimize=True)
    return f'blog/images/{slug}.png'
for a in ARTICLES:
    a['image']=cover(a['slug'],a['title'],a['cat'])
    text=re.sub(r'<[^>]+>',' ',a['body']+' '+' '.join(q+' '+x for q,x in a['faqs']))
    a['reading_min']=max(1,round(len(text.split())/200))
json.dump(ARTICLES, open(os.path.join(ROOT,'blog-data.json'),'w',encoding='utf-8'), ensure_ascii=False, indent=1, default=str)
def art_card(a,pre=''):
    return f'<a class="tcard" href="{pre}{a["slug"]}/"><strong>{html.escape(a["title"])}</strong><span>{html.escape(a["desc"])}</span></a>'
def section(title,cards):
    return f'<h2>{title}</h2><div class="cards">{cards}</div>' if cards else ''
by_date=sorted(ARTICLES,key=lambda a:a['date'],reverse=True)
featured=[a for a in ARTICLES if a.get('featured')]
trending=[a for a in ARTICLES if a.get('trending')]
popular=sorted([a for a in ARTICLES if a.get('popular')],key=lambda a:a['popular'])[:6]
latest=by_date[:6]
rest=by_date[6:]
alltags={}
for a in ARTICLES:
    for t in a['tags']: alltags[t]=alltags.get(t,0)+1
tagcat={}
for a in ARTICLES:
    for t in a['tags']:
        if t not in tagcat: tagcat[t]=a['cat']
tagcloud=' '.join(f'<a class="chip" href="category/{tagcat[t]}/">{html.escape(t)} ({n})</a>' for t,n in sorted(alltags.items(), key=lambda x:-x[1])[:12])
catchips=' '.join(f'<a class="chip" href="category/{c}/">{html.escape(label)}</a>' for c,label in CATS.items())
idx_body=f'''<p>FreeToolsPro guides that pair each topic with the exact free tool that solves it — written for phones first, no fluff, no sign-up.</p>
<div class="field" style="max-width:520px"><label class="field-label">Search articles</label><input type="search" class="input" id="blog-search" placeholder="Search guides, e.g. PDF, OCR, tax…" /></div>
{section('Featured articles',''.join(art_card(a) for a in featured))}
{section('Trending now',''.join(art_card(a) for a in trending))}
{section('Popular articles',''.join(art_card(a) for a in popular))}
{section('Latest articles',''.join(art_card(a) for a in latest))}
<div class="pager"><a href="page/2/">Older articles →</a></div>
<h2>Blog categories</h2><div class="chips">{catchips}</div>
<h2>Related topics</h2><div class="chips">{tagcloud}</div>
<script>
(function(){{var inp=document.getElementById('blog-search');if(!inp)return;inp.addEventListener('input',function(){{var q=inp.value.trim().toLowerCase();document.querySelectorAll('.tcard').forEach(function(c){{c.style.display=(!q||c.textContent.toLowerCase().includes(q))?'':'none';}});}});}})();
</script>'''
page('blog/','Blog – FreeToolsPro Guides','Practical guides for PDFs, images, OCR and everyday file tasks — step-by-step tutorials using free browser tools. Read the FreeToolsPro blog today.',('Blog',f'{DOM}/blog/',f'<a href="../index.html">Home</a> › Blog'),'Blog','Guides and tutorials for working with PDFs, images and text — free, private, in your browser.',idx_body)
# pagination page 2
p2_body=section('More articles',''.join(f'<a class="tcard" href="../../{a["slug"]}/"><strong>{html.escape(a["title"])}</strong><span>{html.escape(a["desc"])}</span></a>' for a in rest))+'<div class="pager"><a href="../">← Newer articles</a></div>'
page('blog/page/2/','Blog – Older Articles | FreeToolsPro','More FreeToolsPro guides: PDF, image, AI, SEO and calculator tutorials with step-by-step instructions and free online tools. Browse older articles here.',('Blog',f'{DOM}/blog/page/2/',f'<a href="../../index.html">Home</a> › <a href="../">Blog</a> › Page 2'),'Blog – Older Articles','More guides from the FreeToolsPro blog.',p2_body)
# category pages
for cslug,label in CATS.items():
    arts=[a for a in by_date if a['cat']==cslug]
    cards=''.join(f'<a class="tcard" href="../../{a["slug"]}/"><strong>{html.escape(a["title"])}</strong><span>{html.escape(a["desc"])}</span></a>' for a in arts)
    body=f'<p>{html.escape(label)} guides on FreeToolsPro — each article pairs clear steps with the matching free tool.</p><div class="cards">{cards}</div><h2>Browse all categories</h2><p>' + ' · '.join(f'<a href="../{c}/">{html.escape(CATS[c])}</a>' for c in CATS if c!=cslug)+'</p>'
    page(f'blog/category/{cslug}/', f'{label} – FreeToolsPro Blog', f'{label} guides and tutorials from the FreeToolsPro blog: step-by-step help, practical tips and the free online tools to do it yourself, fast.',
         (label, f'{DOM}/blog/category/{cslug}/', f'<a href="../../../index.html">Home</a> › <a href="../../">Blog</a> › {html.escape(label)}'), label, f'{label} tutorials and guides from the FreeToolsPro blog.', body)
# article pages
for a in ARTICLES:
    toc_items=''.join(f'<li><a href="#{m.group(1)}">{html.escape(re.sub(r"<[^>]+>","",m.group(2)))}</a></li>' for m in re.finditer(r'<h2 id="([^"]+)">([\s\S]*?)</h2>', a['body']))
    toc=f'<div class="toc"><strong>Table of Contents</strong><ol>{toc_items}</ol></div>'
    faq_html='<h2 id="faq">Frequently Asked Questions</h2>'+''.join(f'<h3>{html.escape(q)}</h3><p>{html.escape(ans)}</p>' for q,ans in a['faqs'])
    rel_tools=''.join(f'<a class="tcard" href="../../tools/{t}/"><strong>{html.escape(t.replace("-"," ").title())}</strong><span>Free online tool — open it now.</span></a>' for t in a['tools'])
    rel_arts=[x for x in ARTICLES if x['cat']==a['cat'] and x['slug']!=a['slug']][:3]
    rel_html=''.join(f'<a class="tcard" href="../{x["slug"]}/"><strong>{html.escape(x["title"])}</strong><span>{html.escape(x["desc"])}</span></a>' for x in rel_arts)
    share_url=f'{DOM}/blog/{a["slug"]}/'
    share_txt=html.escape(a['title'],quote=True)
    share=f'''<div class="share" data-share>
<a href="https://twitter.com/intent/tweet?text={shares_quote(a['title'])}&url={shares_quote(share_url)}" target="_blank" rel="noopener">Share on X</a>
<a href="https://wa.me/?text={shares_quote(a['title']+' '+share_url)}" target="_blank" rel="noopener">WhatsApp</a>
<a href="https://www.facebook.com/sharer/sharer.php?u={shares_quote(share_url)}" target="_blank" rel="noopener">Facebook</a>
<button type="button" data-copy-link>Copy link</button>
<button type="button" data-native-share>Share…</button>
</div>
<script>
(function(){{var box=document.querySelector('[data-share]');if(!box)return;
box.querySelector('[data-copy-link]').addEventListener('click',function(){{if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){{box.querySelector('[data-copy-link]').textContent='Copied!';}});}});
box.querySelector('[data-native-share]').addEventListener('click',function(){{if(navigator.share)navigator.share({{title:document.title,url:location.href}}).catch(function(){{}});else box.querySelector('[data-copy-link]').click();}});
}})();
</script>'''
    body=f'''<p class="byline">By {a.get('author','FreeToolsPro Editorial Team')} · Published {a['date']} · Updated {a['updated']} · {a['reading_min']} min read · Category: <a href="../category/{a['cat']}/">{CATS[a['cat']]}</a></p>
<img class="feat-img" src="../../images/{a['slug']}.png" alt="{html.escape(a['title'],quote=True)}" />
{toc}
{a['body']}
{faq_html}
{share}
<h2 id="related-tools">Related Tools</h2><div class="cards">{rel_tools}</div>
<h2 id="related-articles">Related Articles</h2><div class="cards">{rel_html}</div>'''
    alog=json.dumps({"@context":"https://schema.org","@type":"Article","headline":a['title'],"description":a['desc'],"image":f"{DOM}/blog/images/{a['slug']}.png","datePublished":a['date'],"dateModified":a['updated'],"author":{"@type":"Organization","name":"FreeToolsPro Editorial Team","url":DOM+"/about.html"},"publisher":{"@type":"Organization","name":"FreeToolsPro","url":DOM+"/"},"mainEntityOfPage":share_url},ensure_ascii=False)
    faq_items=','.join('{"@type":"Question","name":'+json.dumps(q)+',"acceptedAnswer":{"@type":"Answer","text":'+json.dumps(ans)+'}}' for q,ans in a['faqs'])
    fqlog=f'<script type="application/ld+json">\n{{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{faq_items}]}}\n  </script>'
    page(f'blog/{a["slug"]}/', f"{a['title']} | FreeToolsPro", a['desc'],
         (CATS[a['cat']], f'{DOM}/blog/{a["slug"]}/', f'<a href="../../index.html">Home</a> › <a href="../">Blog</a> › {html.escape(a["title"][:40])}'),
         a['title'], a['desc'], body, f'<script type="application/ld+json">\n{alog}\n  </script>\n{fqlog}')
def shares_quote(s):
    from urllib.parse import quote as _q
    return _q(s, safe='')
print('blog system generated:', len(ARTICLES),'articles')
