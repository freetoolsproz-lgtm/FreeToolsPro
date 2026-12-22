/* ============================================================================
   FreeToolsPro — app.js
   Fully client-side image & PDF toolkit. No network requests for file data.

   Structure:
     1. i18n dictionaries (EN / UR / AR / HI)
     2. Generic helpers (bytes, download, canvas, image decoding, toasts)
     3. ToolApp framework (drop zone, file queue, reordering, progress, results)
     4. Six process functions (the actual converters)
     5. Theme, language, hash routing, bootstrap
   ============================================================================ */

'use strict';

/* ==========================================================================
   1. TRANSLATIONS
   Every visible string lives here. `t(key)` falls back to English.
   ========================================================================== */
const I18N = {
  en: {
    'app.name': 'FreeToolsPro', 'app.sub': 'Work Smarter, Not Harder.',
    'header.privacy': '100% Private — Files never leave your device.',
    'hero.title': 'All Your Image & PDF Tools. One Place. Zero Uploads.', 'hero.l1': 'Work Smarter,', 'hero.l2': 'Not Harder.', 'hero.l3': '150+ free online tools, right in your browser.', 'hero.l4': 'Zero Uploads.', 'hero.explore': 'Explore Tools', 'hero.demo': 'Watch Demo',
    'hero.sub': 'Convert, compress, resize, merge and edit files right in your browser. Fast, secure and completely free.',
    'hero.b1': 'No sign-up', 'hero.b2': 'No watermarks', 'hero.b3': 'Unlimited & free',
    'nav.converter': 'Convert', 'nav.compressor': 'Compress', 'nav.resizer': 'Resize',
    'nav.imagetopdf': 'Images → PDF', 'nav.mergepdf': 'Merge PDF', 'nav.splitpdf': 'Split / PDF→Img',
    'common.dropTitle': 'Drag & drop files here', 'common.dropSub': 'or click to browse',
    'common.dropHint': 'Everything stays on your device', 'common.zip': 'Download All (ZIP)',
    'common.pasteHint': 'You can also paste an image (Ctrl/⌘ + V)', 'common.clear': 'Clear', 'common.download': 'Download', 'common.remove': 'Remove',
    'common.up': 'Move up', 'common.down': 'Move down',
    'status.queued': 'Queued', 'status.working': 'Working', 'status.done': 'Done', 'status.error': 'Error',
    'out.empty': 'Your results will appear here', 'out.title': 'Results',
    'out.saved': 'saved', 'out.stripped': 'metadata stripped', 'out.pages': 'pages',
    'conv.title': 'Image Format Converter', 'conv.desc': 'Convert JPG, PNG, BMP or WebP to WebP, PNG or JPG locally.',
    'conv.format': 'Output format', 'conv.quality': 'Quality', 'conv.action': 'Convert Images',
    'comp.title': 'Smart Image Compressor', 'comp.desc': 'Compress up to 30 images by quality or a target KB size. Aspect ratio preserved.',
    'comp.mode': 'Compression mode', 'comp.modeQuality': 'By quality', 'comp.modeSize': 'By target size',
    'comp.quality': 'Quality', 'comp.target': 'Target size (KB)',
    'comp.targetHint': 'We auto-tune quality & scale to get as close as possible.',
    'comp.maxWidth': 'Max width (0 = original)', 'comp.action': 'Compress Images',
    'res.title': 'Image Resizer & Metadata Stripper', 'res.desc': 'Resize by presets or custom size. EXIF/GPS metadata is stripped automatically.',
    'res.mode': 'Resize mode', 'res.preset': 'Preset', 'res.custom': 'Custom',
    'res.width': 'Width (px)', 'res.height': 'Height (px)', 'res.lock': 'Lock aspect ratio (uses source image)',
    'res.fit': 'Fit mode', 'res.fitCover': 'Cover — crop to fill', 'res.fitContain': 'Contain — fit inside',
    'res.fitStretch': 'Stretch — exact size', 'res.action': 'Resize & Strip Metadata',
    'i2p.title': 'Images to PDF', 'i2p.desc': 'Combine images into one PDF. Reorder them, then choose page size and margin.',
    'i2p.pageSize': 'Page size', 'i2p.a4': 'A4 (210×297 mm)', 'i2p.fit': 'Fit to image',
    'i2p.margin': 'Margin (mm)', 'i2p.reorderHint': 'Use the ↑ ↓ buttons to reorder pages before creating the PDF.',
    'i2p.action': 'Create PDF',
    'merge.title': 'Merge PDF', 'merge.desc': 'Combine multiple PDFs into one document. Drag or use arrows to reorder.',
    'merge.reorderHint': 'Files are merged in the order shown. Use ↑ ↓ to change it.', 'merge.action': 'Merge PDFs',
    'split.title': 'Split / Extract PDF & PDF to Image', 'split.desc': 'Extract page ranges into a new PDF, or render pages to JPG/WebP images.',
    'split.mode': 'Mode', 'split.extract': 'Extract pages', 'split.toImages': 'PDF to images',
    'split.range': 'Page range', 'split.rangeHint': 'Use commas and hyphens: 1-3, 5, 8-10. Leave blank for all pages.',
    'split.imgFormat': 'Image format', 'split.scale': 'Render scale (2 = 144 DPI)', 'split.action': 'Process PDF',
    'how.kicker': 'Simple by design', 'how.title': 'How it works', 'how.sub': 'Four steps. No uploads. No waiting.',
    'how.s1t': 'Choose a Tool', 'how.s1d': 'Select the tool you need to get started.',
    'how.s2t': 'Select Your File', 'how.s2d': 'Add your file or paste it here.',
    'how.s3t': 'Process Instantly', 'how.s3d': 'Get the result in seconds, right in your browser.',
    'how.s4t': 'Download Result', 'how.s4d': 'Save your file instantly.',
    'faq.kicker': 'Good to know', 'faq.title': 'Frequently asked questions', 'faq.sub': 'Everything you might be wondering about.',
    'faq.q1': 'Are my files uploaded anywhere?', 'faq.a1': 'No. Every conversion runs inside your browser using JavaScript. Your files are never sent to a server, so they stay on your device.',
    'faq.q2': 'Does it work offline?', 'faq.a2': 'After the page and its libraries have loaded once, yes — all processing is local. A local copy of the libraries is bundled for extra reliability.',
    'faq.q3': 'Is there a file size or count limit?', 'faq.a3': 'There is no upload limit because there is no upload. Very large files use your device memory, so batches are kept reasonable (30 images at a time).',
    'faq.q4': 'What image formats are supported?', 'faq.a4': 'Input supports JPG, PNG, BMP, WebP and GIF (via canvas). Output options are WebP, PNG and JPG.',
    'faq.q5': 'Is EXIF / GPS metadata removed?', 'faq.a5': 'Yes. The Resizer redraws each image on a canvas, which strips all embedded metadata including location data.',
    'faq.q6': 'Is it really free?', 'faq.a6': 'Yes — completely free, with no sign-up and no watermarks. You can deploy this page as a static site anywhere.',
    'footer.privacyLine': 'Private by design. Files never leave your device.', 'footer.rights': '© 2026 FreeToolsPro. Built for privacy.',
    'error.noFiles': 'Add some files first.', 'error.unsupported': 'Unsupported file type skipped.',
    'error.tooMany': 'Maximum file limit reached.', 'error.generic': 'Something went wrong. Please try again.', 'error.libs': 'Some libraries could not be loaded. Check your connection.', 'error.exifrLib': 'Metadata reader unavailable.', 'error.qrLib': 'QR library unavailable.', 'error.ocrLib': 'OCR engine unavailable.', 'error.encryptLib': 'PDF encryption library unavailable.', 'error.pdfLibs': 'PDF libraries unavailable.',
    'error.badRange': 'That page range is invalid.', 'error.noPages': 'No pages matched that range.',
    'toast.done': 'Done — results ready', 'toast.zipping': 'Building ZIP…', 'toast.zipDone': 'ZIP downloaded', 'fav.title': 'Favorites', 'fav.pin': 'Pin / unpin tool', 'fav.added': 'Tool pinned', 'fav.removed': 'Tool unpinned', 'find.dev': 'Developer Tools', 'find.allSub': 'Every tool in one place', 'find.imageToolsSub': 'Edit, design & brand', 'find.pdfToolsSub': 'Merge, sign & secure', 'find.textCalcSub': 'Write, count & calculate', 'find.dailySub': 'Everyday browser tools', 'find.devSub': 'Code, data & SEO', 'palette.title': 'Jump to a tool', 'palette.placeholder': 'Search all tools, categories and actions...', 'palette.results': 'tools', 'palette.empty': 'No tools found.', 'palette.hint': 'Use ↑ ↓ to navigate, Enter to open, Esc to close', 'palette.close': 'Close', 'grid.kicker': 'Tool library', 'grid.title': 'Everything you need, one tap away', 'grid.tools': 'tools', 'grid.back': 'All tools', 'lib.allTools': 'All tools', 'lib.viewAll': 'View all tools', 'lib.loadMore': 'Load more tools', 'lib.categoriesKicker': 'Browse by category', 'lib.categoriesTitle': 'Find the right tool in seconds', 'cmp.enable': 'Before / After comparison', 'cmp.color': 'Divider color', 'cmp.before': 'BEFORE', 'cmp.after': 'AFTER', 'cmp.hint': 'Drag the line to compare',
  },

  ur: {
    'app.name': 'FreeToolsPro', 'app.sub': 'سمارٹ کام کریں، سخت نہیں۔',
    'header.privacy': '100% نجی — آپ کی فائل کبھی آپ کے آلے سے نہیں جاتی۔',
    'hero.title': 'آپ کے تمام تصویر اور پی ڈی ایف ٹولز۔ ایک جگہ۔ بغیر اپلوڈ۔', 'hero.l1': 'smart تر کام کریں،', 'hero.l2': 'سخت نہیں۔', 'hero.l3': '150+ مفت آن لائن ٹولز، براہِ راست آپ کے براؤزر میں۔', 'hero.l4': 'بغیر اپلوڈ۔', 'hero.explore': 'ٹولز دیکھیں', 'hero.demo': 'ڈیمو دیکھیں',
    'hero.sub': 'تصاویر اور فائلوں کو اپنے براؤزر میں ہی بدلیں، سکیڑیں، ری سائز کریں، ملایں اور الگ کریں۔ کچھ بھی سرور پر نہیں بھیجا جاتا۔',
    'hero.b1': 'بغیر سائن اپ', 'hero.b2': 'بغیر واٹر مارک', 'hero.b3': 'لامحدت اور مفت',
    'nav.converter': 'تبدیل کریں', 'nav.compressor': 'کمپریس', 'nav.resizer': 'ری سائز',
    'nav.imagetopdf': 'تصاویر → پی ڈی ایف', 'nav.mergepdf': 'پی ڈی ایف ملائیں', 'nav.splitpdf': 'الگ کریں / تصویر',
    'common.dropTitle': 'فائلیں یہاں چھوڑیں', 'common.dropSub': 'یا براؤز کرنے کے لیے کلک کریں',
    'common.dropHint': 'سب کچھ آپ کے آلے پر رہتا ہے', 'common.zip': 'سب ZIP میں ڈاؤن لوڈ کریں',
    'common.pasteHint': 'آپ تصویر پیسٹ بھی کر سکتے ہیں (Ctrl/⌘ + V)', 'common.clear': 'صاف کریں', 'common.download': 'ڈاؤن لوڈ', 'common.remove': 'ہٹائیں',
    'common.up': 'اوپر لے جائیں', 'common.down': 'نیچے لے جائیں',
    'status.queued': 'قطار میں', 'status.working': 'جاری ہے', 'status.done': 'مکمل', 'status.error': 'خرابی',
    'out.empty': 'آپ کے نتائج یہاں ظاہر ہوں گے', 'out.title': 'نتائج',
    'out.saved': 'بچایا گیا', 'out.stripped': 'میٹا ڈیٹا ہٹایا گیا', 'out.pages': 'صفحات',
    'conv.title': 'تصویر فارمیٹ کنورٹر', 'conv.desc': 'JPG، PNG، BMP یا WebP کو مقامی طور پر WebP، PNG یا JPG میں بدلیں۔',
    'conv.format': 'آؤٹ پٹ فارمیٹ', 'conv.quality': 'کوالٹی', 'conv.action': 'تصاویر تبدیل کریں',
    'comp.title': 'سمارٹ اميج کمپریسر', 'comp.desc': '30 تک تصاویر کو کوالٹی یا KB سائز کے مطابق کمپریس کریں۔ تناسب برقرار رہتا ہے۔',
    'comp.mode': 'کمپریشن موڈ', 'comp.modeQuality': 'کوالٹی کے حساب', 'comp.modeSize': 'سائز کے حساب',
    'comp.quality': 'کوالٹی', 'comp.target': 'ہدف سائز (KB)',
    'comp.targetHint': 'ہم کوالٹی اور سائز خودکار ایڈجسٹ کرتے ہیں۔',
    'comp.maxWidth': 'زیادہ سے زیادہ چوڑائی (0 = اصل)', 'comp.action': 'تصاویر کمپریس کریں',
    'res.title': 'تصویر ری سائز اور میٹا ڈیٹا ہٹانا', 'res.desc': 'پری سیٹ یا حسبِ سائز ری سائز کریں۔ EXIF/GPS میٹا ڈیٹا خودکار ہٹایا جاتا ہے۔',
    'res.mode': 'ری سائز موڈ', 'res.preset': 'پری سیٹ', 'res.custom': 'حسبِ سائز',
    'res.width': 'چوڑائی (px)', 'res.height': 'اونچائی (px)', 'res.lock': 'تناسب بند کریں (اصل تصویر سے)',
    'res.fit': 'فٹ موڈ', 'res.fitCover': 'کاور — کاٹ کر بھریں', 'res.fitContain': 'کنٹین — اندر فٹ کریں',
    'res.fitStretch': 'اسٹریچ — بالکل سائز', 'res.action': 'ری سائز اور میٹا ڈیٹا ہٹائیں',
    'i2p.title': 'تصاویر سے پی ڈی ایف', 'i2p.desc': 'کئی تصاویر کو ایک پی ڈی ایف میں ملائیں۔ ترتیب بدلیں، صفحہ سائز اور حاشیہ چنیں۔',
    'i2p.pageSize': 'صفحہ سائز', 'i2p.a4': 'A4 (210×297 mm)', 'i2p.fit': 'تصویر کے مطابق',
    'i2p.margin': 'حاشیہ (mm)', 'i2p.reorderHint': 'پی ڈی ایف بنانے سے پہلے ↑ ↓ بٹنوں سے صفحات کی ترتیب بدلیں۔',
    'i2p.action': 'پی ڈی ایف بنائیں',
    'merge.title': 'پی ڈی ایف ملائیں', 'merge.desc': 'کئی پی ڈی ایف کو ایک دستاویز میں ملائیں۔ ترتیب بدلنے کے لیے گھسیٹیں یا تیر استعمال کریں۔',
    'merge.reorderHint': 'فائلیں دکھائی گئی ترتیب میں ملیں گی۔ بدلنے کے لیے ↑ ↓ استعمال کریں۔', 'merge.action': 'پی ڈی ایف ملائیں',
    'split.title': 'پی ڈی ایف الگ کریں / تصویر بنائیں', 'split.desc': 'صفحات کی حد نکال کر نیا پی ڈی ایف بنائیں، یا صفحات کو JPG/WebP تصاویر میں بدلیں۔',
    'split.mode': 'موڈ', 'split.extract': 'صفحات نکالیں', 'split.toImages': 'پی ڈی ایف سے تصاویر',
    'split.range': 'صفحات کی حد', 'split.rangeHint': 'کاما اور ہائفن استعمال کریں: 1-3، 5، 8-10۔ سب کے لیے خالی چھوڑیں۔',
    'split.imgFormat': 'تصویر فارمیٹ', 'split.scale': 'رینڈر اسکیل (2 = 144 DPI)', 'split.action': 'پی ڈی ایف پر عمل کریں',
    'how.kicker': 'سادہ ڈیزائن', 'how.title': 'یہ کیسے کام کرتا ہے', 'how.sub': 'چار قدم۔ بغیر اپلوڈ۔ بغیر انتظار۔',
    'how.s1t': 'ٹول چنیں', 'how.s1d': 'اوپر والے ٹیبز سے مطلوبہ کنورٹر چنیں۔',
    'how.s2t': 'فائلیں چھوڑیں', 'how.s2d': 'فائلیں گھسیٹ کر لائیں یا براؤز کریں۔ جتنی چاہیں شامل کریں۔',
    'how.s3t': 'آپشنز طے کریں', 'how.s3d': 'فارمیٹ، کوالٹی، سائز یا صفحات کی حد چنیں۔',
    'how.s4t': 'فوراً ڈاؤن لوڈ', 'how.s4d': 'ہر فائل الگ یا سب ایک ZIP میں محفوظ کریں۔',
    'faq.kicker': 'جاننے کے لیے', 'faq.title': 'عام سوالات اور جوابات', 'faq.sub': 'سب کچھ جو آپ سوچ سکتے ہیں۔',
    'faq.q1': 'کیا میری فائلیں کہیں اپلوڈ ہوتی ہیں؟', 'faq.a1': 'نہیں۔ ہر تبدیلی آپ کے براؤزر میں جاوا اسکرپٹ سے ہوتی ہے۔ فائلیں کبھی سرور پر نہیں جاتیں۔',
    'faq.q2': 'کیا یہ آف لائن کام کرتا ہے؟', 'faq.a2': 'ایک بار صفحہ اور لائبریریاں لوڈ ہونے کے بعد، ہاں — تمام عمل مقامی ہے۔ اضافی بھروسے کے لیے لائبریریوں کی مقامی کاپی بھی شامل ہے۔',
    'faq.q3': 'کیا فائل سائز یا تعداد کی حد ہے؟', 'faq.a3': 'اپلوڈ ہی نہیں تو حد بھی نہیں۔ بڑی فائلوں کے لیے آلے کی میموری استعمال ہوتی ہے، اس لیے ایک بار میں 30 تصاویر رکھی گئی ہیں۔',
    'faq.q4': 'کس تصویری فارمیٹس کی حمایت ہے؟', 'faq.a4': 'ان پٹ JPG، PNG، BMP، WebP اور GIF کو سپورٹ کرتا ہے۔ آؤٹ پٹ WebP، PNG اور JPG ہیں۔',
    'faq.q5': 'کیا EXIF / GPS میٹا ڈیٹا ہٹایا جاتا ہے؟', 'faq.a5': 'ہاں۔ ری سائزر ہر تصویر کو کینوس پر دوبارہ کھینچتا ہے، جس سے مقام سمیت تمام میٹا ڈیٹا چلا جاتا ہے۔',
    'faq.q6': 'کیا یہ واقعی مفت ہے؟', 'faq.a6': 'ہاں — مکمل مفت، بغیر سائن اپ اور بغیر واٹر مارک۔ آپ اس صفحے کو کسی بھی جگہ اسٹیٹک سائٹ کے طور پر چلا سکتے ہیں۔',
    'footer.privacyLine': 'نجی ہونے کے لیے ڈیزائن۔ فائلیں آلے سے نہیں جاتیں۔', 'footer.rights': '© 2026 FreeToolsPro۔ پرائیویسی کے لیے بنایا گیا۔',
    'error.noFiles': 'پہلے کچھ فائلیں شامل کریں۔', 'error.unsupported': 'غیر معاون فائل چھوڑ دی گئی۔',
    'error.tooMany': 'زیادہ سے زیادہ فائلوں کی حد پہنچ گئی۔', 'error.generic': 'کچھ غلط ہو گیا۔ براہِ کرم دوبارہ کوشش کریں۔', 'error.libs': 'کچھ لائبریریاں لوڈ نہیں ہوئیں۔ اپنا کنکشن چیک کریں۔', 'error.exifrLib': 'میٹا ڈیٹا ریڈر دستیاب نہیں۔', 'error.qrLib': 'QR لائبریری دستیاب نہیں۔', 'error.ocrLib': 'OCR انجن دستیاب نہیں۔', 'error.encryptLib': 'PDF انکرپشن لائبریری دستیاب نہیں۔', 'error.pdfLibs': 'PDF لائبریریاں دستیاب نہیں۔',
    'error.badRange': 'صفحات کی یہ حد درست نہیں۔', 'error.noPages': 'اس حد سے کوئی صفحہ نہیں ملا۔',
    'toast.done': 'مکمل — نتائج تیار ہیں', 'toast.zipping': 'ZIP بنایا جا رہا ہے…', 'toast.zipDone': 'ZIP ڈاؤن لوڈ ہو گیا', 'fav.title': 'پسندیدہ', 'fav.pin': 'ٹول پن کریں / ہٹائیں', 'fav.added': 'ٹول پن کیا گیا', 'fav.removed': 'ٹول پن سے ہٹایا گیا', 'find.dev': 'ڈویلپر ٹولز', 'find.allSub': 'تمام ٹولز ایک جگہ', 'find.imageToolsSub': 'تبدیلی، ڈیزائن اور برانڈنگ', 'find.pdfToolsSub': 'ملانا، سائن اور تحفظ', 'find.textCalcSub': 'لکھنا، شمار اور حساب', 'find.dailySub': 'روزمرہ براؤزر ٹولز', 'find.devSub': 'کوڈ، ڈیٹا اور SEO', 'palette.title': 'ٹول پر جائیں', 'palette.placeholder': 'تمام ٹولز اور کیٹیگریز تلاش کریں...', 'palette.results': 'ٹولز', 'palette.empty': 'کوئی ٹول نہیں ملا۔', 'palette.hint': '↑ ↓ سے منتقل، Enter سے کھولیں، Esc سے بند کریں', 'palette.close': 'بند کریں', 'grid.kicker': 'ٹول لائبریری', 'grid.title': 'سب کچھ ایک ٹیپ کے فاصلے پر', 'grid.tools': 'ٹولز', 'grid.back': 'تمام ٹولز', 'lib.allTools': 'تمام ٹولز', 'lib.viewAll': 'تمام ٹولز دیکھیں', 'lib.loadMore': 'مزید ٹولز دیکھیں', 'lib.categoriesKicker': 'قسم کے مطابق دیکھیں', 'lib.categoriesTitle': 'درست ٹول پلیٹ میں تلاش کریں', 'cmp.enable': 'پہلے / بعد کا موازنہ', 'cmp.color': 'لکیر کا رنگ', 'cmp.before': 'پہلے', 'cmp.after': 'بعد', 'cmp.hint': 'موازنے کے لیے لکیر کھینچیں',
  },

  ar: {
    'app.name': 'FreeToolsPro', 'app.sub': 'اعمل بذكاء، لا بجهد.',
    'header.privacy': 'خاصية 100% — ملفاتك لا تغادر جهازك أبداً.',
    'hero.title': 'كل أدوات الصور و PDF لديك. مكان واحد. بلا رفع.', 'hero.l1': 'اعمل بذكاء،', 'hero.l2': 'الصور و PDF لديك.', 'hero.l3': 'مكان واحد.', 'hero.l4': 'بلا رفع.', 'hero.explore': 'استكشف الأدوات', 'hero.demo': 'شاهد العرض',
    'hero.sub': 'حوّل واضغط وغيّر الحجم وادمج وقسّم الملفات داخل متصفحك. لا يُرسل أي شيء إلى خادم.',
    'hero.b1': 'بلا تسجيل', 'hero.b2': 'بلا علامات مائية', 'hero.b3': 'مجاني بلا حدود',
    'nav.converter': 'تحويل', 'nav.compressor': 'ضغط', 'nav.resizer': 'تغيير الحجم',
    'nav.imagetopdf': 'صور → PDF', 'nav.mergepdf': 'دمج PDF', 'nav.splitpdf': 'تقسيم / صور',
    'common.dropTitle': 'اسحب الملفات وأفلتها هنا', 'common.dropSub': 'أو انقر للتصفح',
    'common.dropHint': 'كل شيء يبقى على جهازك', 'common.zip': 'تنزيل الكل (ZIP)',
    'common.pasteHint': 'يمكنك أيضاً لصق صورة (Ctrl/⌘ + V)', 'common.clear': 'مسح', 'common.download': 'تنزيل', 'common.remove': 'إزالة',
    'common.up': 'تحريك لأعلى', 'common.down': 'تحريك لأسفل',
    'status.queued': 'في الانتظار', 'status.working': 'جارٍ المعالجة', 'status.done': 'تم', 'status.error': 'خطأ',
    'out.empty': 'ستظهر نتائجك هنا', 'out.title': 'النتائج',
    'out.saved': 'تم توفيره', 'out.stripped': 'تمت إزالة البيانات الوصفية', 'out.pages': 'صفحات',
    'conv.title': 'محول صيغ الصور', 'conv.desc': 'حوّل JPG و PNG و BMP و WebP إلى WebP أو PNG أو JPG محلياً.',
    'conv.format': 'صيغة الإخراج', 'conv.quality': 'الجودة', 'conv.action': 'تحويل الصور',
    'comp.title': 'ضاغط الصور الذكي', 'comp.desc': 'اضغط حتى 30 صورة حسب الجودة أو حجم KB المستهدف. النسبة محفوظة.',
    'comp.mode': 'وضع الضغط', 'comp.modeQuality': 'حسب الجودة', 'comp.modeSize': 'حسب الحجم',
    'comp.quality': 'الجودة', 'comp.target': 'الحجم المستهدف (KB)',
    'comp.targetHint': 'نضبط الجودة والحجم تلقائياً للاقتراب من الهدف.',
    'comp.maxWidth': 'أقصى عرض (0 = الأصلي)', 'comp.action': 'ضغط الصور',
    'res.title': 'تغيير حجم الصورة وإزالة البيانات الوصفية', 'res.desc': 'غيّر الحجم بإعدادات مسبقة أو مخصصة. تُزال بيانات EXIF/GPS تلقائياً.',
    'res.mode': 'وضع تغيير الحجم', 'res.preset': 'إعداد مسبق', 'res.custom': 'مخصص',
    'res.width': 'العرض (px)', 'res.height': 'الارتفاع (px)', 'res.lock': 'تثبيت النسبة (من الصورة الأصلية)',
    'res.fit': 'وضع الملاءمة', 'res.fitCover': 'ملء — قص للملء', 'res.fitContain': 'احتواء — ملاءمة بالداخل',
    'res.fitStretch': 'تمديد — حجم محدد', 'res.action': 'تغيير الحجم وإزالة البيانات',
    'i2p.title': 'صور إلى PDF', 'i2p.desc': 'اجمع صوراً في ملف PDF واحد. رتّبها ثم اختر حجم الصفحة والهامش.',
    'i2p.pageSize': 'حجم الصفحة', 'i2p.a4': 'A4 (210×297 mm)', 'i2p.fit': 'حسب الصورة',
    'i2p.margin': 'الهامش (mm)', 'i2p.reorderHint': 'استخدم ↑ ↓ لترتيب الصفحات قبل إنشاء PDF.',
    'i2p.action': 'إنشاء PDF',
    'merge.title': 'دمج PDF', 'merge.desc': 'ادمج عدة ملفات PDF في مستند واحد. أعد الترتيب بالسحب أو الأسهم.',
    'merge.reorderHint': 'تُدمج الملفات بالترتيب المعروض. استخدم ↑ ↓ للتغيير.', 'merge.action': 'دمج ملفات PDF',
    'split.title': 'تقسيم/استخراج PDF و PDF إلى صور', 'split.desc': 'استخرج نطاق صفحات في PDF جديد، أو حوّل الصفحات إلى صور JPG/WebP.',
    'split.mode': 'الوضع', 'split.extract': 'استخراج الصفحات', 'split.toImages': 'PDF إلى صور',
    'split.range': 'نطاق الصفحات', 'split.rangeHint': 'استخدم الفواصل والشرطات: 1-3، 5، 8-10. اتركه فارغاً لكل الصفحات.',
    'split.imgFormat': 'صيغة الصورة', 'split.scale': 'مقياس العرض (2 = 144 DPI)', 'split.action': 'معالجة PDF',
    'how.kicker': 'بسيط بالتصميم', 'how.title': 'كيف يعمل', 'how.sub': 'أربع خطوات. بلا رفع. بلا انتظار.',
    'how.s1t': 'اختر أداة', 'how.s1d': 'اختر المحول الذي تحتاجه من علامات التبويب.',
    'how.s2t': 'أفلت ملفاتك', 'how.s2d': 'اسحب الملفات أو تصفح. أضف ما تحتاجه.',
    'how.s3t': 'اضبط الخيارات', 'how.s3d': 'اختر الصيغة والجودة والحجم أو نطاق الصفحات.',
    'how.s4t': 'نزّل فوراً', 'how.s4d': 'احفظ كل ملف أو خذها كلها في ZIP واحد.',
    'faq.kicker': 'معلومات مفيدة', 'faq.title': 'الأسئلة الشائعة', 'faq.sub': 'كل ما قد تسأل عنه.',
    'faq.q1': 'هل تُرفع ملفاتي إلى مكان ما؟', 'faq.a1': 'لا. كل تحويل يع داخل متصفحك باستخدام JavaScript. لا تُرسل ملفاتك إلى أي خادم.',
    'faq.q2': 'هل يعمل دون اتصال؟', 'faq.a2': 'بعد تحميل الصفحة ومكتباتها مرة واحدة، نعم — كل المعالجة محلية. نسخة محلية من المكتبات مضمّنة لزيادة الموثوقية.',
    'faq.q3': 'هل يوجد حد لحجم أو عدد الملفات؟', 'faq.a3': 'لا يوجد حد رفع لأنه لا يوجد رفع. الملفات الكبيرة تستخدم ذاكرة جهازك، لذا حُددت الدفعات بـ 30 صورة.',
    'faq.q4': 'ما صيغ الصور المدعومة؟', 'faq.a4': 'الإدخال يدعم JPG و PNG و BMP و WebP و GIF. الإخراج WebP و PNG و JPG.',
    'faq.q5': 'هل تُزال بيانات EXIF/GPS؟', 'faq.a5': 'نعم. يعيد مُغيّر الحجم رسم كل صورة على لوح رسم، مما يزيل كل البيانات المضمنة بما فيها الموقع.',
    'faq.q6': 'هل هو مجاني فعلاً؟', 'faq.a6': 'نعم — مجاني تماماً، بلا تسجيل وبلا علامات مائية. يمكنك نشر الصفحة كموقع ثابت في أي مكان.',
    'footer.privacyLine': 'مصمم للخصوصية. ملفاتك لا تغادر جهازك.', 'footer.rights': '© 2026 FreeToolsPro. صُنع من أجل الخصوصية.',
    'error.noFiles': 'أضف بعض الملفات أولاً.', 'error.unsupported': 'تم تخطي ملف غير مدعوم.',
    'error.tooMany': 'تم بلوغ الحد الأقصى للملفات.', 'error.generic': 'حدث خطأ. يرجى المحاولة مرة أخرى.', 'error.libs': 'تعذر تحميل بعض المكتبات. تحقق من اتصالك.', 'error.exifrLib': 'قارئ البيانات الوصفية غير متاح.', 'error.qrLib': 'مكتبة QR غير متاحة.', 'error.ocrLib': 'محرك OCR غير متاح.', 'error.encryptLib': 'مكتبة تشفير PDF غير متاحة.', 'error.pdfLibs': 'مكتبات PDF غير متاحة.',
    'error.badRange': 'نطاق الصفحات غير صالح.', 'error.noPages': 'لم يتم العثور على صفحات في هذا النطاق.',
    'toast.done': 'تم — النتائج جاهزة', 'toast.zipping': 'جارٍ إنشاء ZIP…', 'toast.zipDone': 'تم تنزيل ZIP', 'fav.title': 'المفضلة', 'fav.pin': 'تثبيت الأداة / إلغاؤها', 'fav.added': 'تم تثبيت الأداة', 'fav.removed': 'تم إلغاء التثبيت', 'find.dev': 'أدوات المطورين', 'find.allSub': 'كل الأدوات في مكان واحد', 'find.imageToolsSub': 'تعديل وتصميم وعلامات تجارية', 'find.pdfToolsSub': 'دمج وتوقيع وحماية', 'find.textCalcSub': 'كتابة وعدّ وحسابات', 'find.dailySub': 'أدوات المتصفح اليومية', 'find.devSub': 'أكواد وبيانات وSEO', 'palette.title': 'انتقل إلى أداة', 'palette.placeholder': 'ابحث في كل الأدوات والفئات...', 'palette.results': 'أدوات', 'palette.empty': 'لا توجد أدوات مطابقة.', 'palette.hint': '↑ ↓ للتنقل، Enter للفتح، Esc للإغلاق', 'palette.close': 'إغلاق', 'grid.kicker': 'مكتبة الأدوات', 'grid.title': 'كل ما تحتاجه بضغطة واحدة', 'grid.tools': 'أدوات', 'grid.back': 'كل الأدوات', 'lib.allTools': 'كل الأدوات', 'lib.viewAll': 'عرض كل الأدوات', 'lib.loadMore': 'تحميل المزيد', 'lib.categoriesKicker': 'تصفح حسب الفئة', 'lib.categoriesTitle': 'اعثر على الأداة المناسبة بسرعة', 'cmp.enable': 'مقارنة قبل/بعد', 'cmp.color': 'لون الخط الفاصل', 'cmp.before': 'قبل', 'cmp.after': 'بعد', 'cmp.hint': 'اسحب الخط للمقارنة',
  },

  hi: {
    'app.name': 'FreeToolsPro', 'app.sub': 'स्मार्ट काम करें, कठिन नहीं।',
    'header.privacy': '100% निजी — आपकी फ़ाइलें कभी आपके डिवाइस से नहीं जातीं।',
    'hero.title': 'आपके सभी इमेज और PDF टूल। एक जगह। बिना अपलोड।', 'hero.l1': 'आपके सभी', 'hero.l2': 'इमेज और PDF टूल।', 'hero.l3': 'एक जगह।', 'hero.l4': 'बिना अपलोड।', 'hero.explore': 'टूल्स देखें', 'hero.demo': 'डेमो देखें',
    'hero.sub': ' फ़ाइलों को अपने ब्राउज़र में ही बदलें, compress करें, resize करें, मर्ज और स्प्लिट करें। कुछ भी सर्वर पर नहीं भेजा जाता।',
    'hero.b1': 'बिना साइन-अप', 'hero.b2': 'बिना वॉटरमार्क', 'hero.b3': 'असीमित और मुफ़्त',
    'nav.converter': 'कन्वर्ट', 'nav.compressor': 'कंप्रेस', 'nav.resizer': 'रीसाइज़',
    'nav.imagetopdf': 'इमेज → PDF', 'nav.mergepdf': 'PDF मर्ज', 'nav.splitpdf': 'स्प्लिट / इमेज',
    'common.dropTitle': 'फ़ाइलें यहाँ छोड़ें', 'common.dropSub': 'या ब्राउज़ करने के लिए क्लिक करें',
    'common.dropHint': 'सब कुछ आपके डिवाइस पर रहता है', 'common.zip': 'सभी ZIP में डाउनलोड करें',
    'common.pasteHint': 'आप इमेज पेस्ट भी कर सकते हैं (Ctrl/⌘ + V)', 'common.clear': 'साफ़ करें', 'common.download': 'डाउनलोड', 'common.remove': 'हटाएँ',
    'common.up': 'ऊपर ले जाएँ', 'common.down': 'नीचे ले जाएँ',
    'status.queued': 'कतार में', 'status.working': 'चल रहा है', 'status.done': 'पूर्ण', 'status.error': 'त्रुटि',
    'out.empty': 'आपके परिणाम यहाँ दिखेंगे', 'out.title': 'परिणाम',
    'out.saved': 'बचाया गया', 'out.stripped': 'मेटाडेटा हटाया गया', 'out.pages': 'पृष्ठ',
    'conv.title': 'इमेज फ़ॉर्मैट कन्वर्टर', 'conv.desc': 'JPG, PNG, BMP या WebP को स्थानीय रूप से WebP, PNG या JPG में बदलें।',
    'conv.format': 'आउटपुट फ़ॉर्मैट', 'conv.quality': 'गुणवत्ता', 'conv.action': 'इमेज बदलें',
    'comp.title': 'स्मार्ट इमेज कंप्रेसर', 'comp.desc': '30 तक इमेज को गुणवत्ता या KB आकार के अनुसार compress करें। अनुपात बना रहता है।',
    'comp.mode': 'कंप्रेशन मोड', 'comp.modeQuality': 'गुणवत्ता अनुसार', 'comp.modeSize': 'आकार अनुसार',
    'comp.quality': 'गुणवत्ता', 'comp.target': 'लक्ष्य आकार (KB)',
    'comp.targetHint': 'हम गुणवत्ता और आकार स्वतः समायोजित करते हैं।',
    'comp.maxWidth': 'अधिकतम चौड़ाई (0 = मूल)', 'comp.action': 'इमेज compress करें',
    'res.title': 'इमेज रीसाइज़ और मेटाडेटा हटाना', 'res.desc': 'प्रीसेट या कस्टम आकार में रीसाइज़ करें। EXIF/GPS मेटाडेटा स्वतः हटाया जाता है।',
    'res.mode': 'रीसाइज़ मोड', 'res.preset': 'प्रीसेट', 'res.custom': 'कस्टम',
    'res.width': 'चौड़ाई (px)', 'res.height': 'ऊँचाई (px)', 'res.lock': 'अनुपात लॉक करें (मूल इमेज से)',
    'res.fit': 'फ़िट मोड', 'res.fitCover': 'कवर — काटकर भरें', 'res.fitContain': 'कंटेन — अंदर फ़िट करें',
    'res.fitStretch': 'स्ट्रेच — ठीक आकार', 'res.action': 'रीसाइज़ और मेटाडेटा हटाएँ',
    'i2p.title': 'इमेज से PDF', 'i2p.desc': 'कई इमेज को एक PDF में मिलाएँ। क्रम बदलें, फिर पृष्ठ आकार और मार्जिन चुनें।',
    'i2p.pageSize': 'पृष्ठ आकार', 'i2p.a4': 'A4 (210×297 mm)', 'i2p.fit': 'इमेज के अनुसार',
    'i2p.margin': 'मार्जिन (mm)', 'i2p.reorderHint': 'PDF बनाने से पहले ↑ ↓ बटन से पृष्ठों का क्रम बदलें।',
    'i2p.action': 'PDF बनाएँ',
    'merge.title': 'PDF मर्ज करें', 'merge.desc': 'कई PDF को एक दस्तावेज़ में मिलाएँ। क्रम बदलने के लिए खींचें या तीर-use करें।',
    'merge.reorderHint': 'फ़ाइलें दिखाए गए क्रम में मिलेंगी। बदलने के लिए ↑ ↓ use करें।', 'merge.action': 'PDF मर्ज करें',
    'split.title': 'PDF स्प्लिट / निकालें और PDF से इमेज', 'split.desc': 'पृष्ठों की सीमा निकालकर नया PDF बनाएँ, या पृष्ठों को JPG/WebP इमेज में बदलें।',
    'split.mode': 'मोड', 'split.extract': 'पृष्ठ निकालें', 'split.toImages': 'PDF से इमेज',
    'split.range': 'पृष्ठ सीमा', 'split.rangeHint': 'कॉमा और हाइफ़न use करें: 1-3, 5, 8-10। सभी के लिए खाली छोड़ें।',
    'split.imgFormat': 'इमेज फ़ॉर्मैट', 'split.scale': 'रेंडर स्केल (2 = 144 DPI)', 'split.action': 'PDF प्रोसेस करें',
    'how.kicker': 'सरल डिज़ाइन', 'how.title': 'यह कैसे काम करता है', 'how.sub': 'चार चरण। बिना अपलोड। बिना इंतज़ार।',
    'how.s1t': 'टूल चुनें', 'how.s1d': 'ऊपर के टैब से अपना कन्वर्टर चुनें।',
    'how.s2t': 'फ़ाइलें छोड़ें', 'how.s2d': 'फ़ाइलें खींचकर लाएँ या ब्राउज़ करें। जितनी चाहें जोड़ें।',
    'how.s3t': 'विकल्प सेट करें', 'how.s3d': 'फ़ॉर्मैट, गुणवत्ता, आकार या पृष्ठ सीमा चुनें।',
    'how.s4t': 'तुरंत डाउनलोड', 'how.s4d': 'हर फ़ाइल अलग या सभी एक ZIP में सेव करें।',
    'faq.kicker': 'जानना उपयोगी', 'faq.title': 'अक्सर पूछे जाने वाले प्रश्न', 'faq.sub': 'वह सब जो आप सोच सकते हैं।',
    'faq.q1': 'क्या मेरी फ़ाइलें कहीं अपलोड होती हैं?', 'faq.a1': 'नहीं। हर रूपांतरण JavaScript से आपके ब्राउज़र के अंदर होता है। फ़ाइलें कभी सर्वर पर नहीं जातीं।',
    'faq.q2': 'क्या यह ऑफ़लाइन काम करता है?', 'faq.a2': 'एक बार पेज और लाइब्रेरी लोड हो जाने पर, हाँ — सभी प्रोसेसिंग स्थानीय है। विश्वसनीयता के लिए लाइब्रेरी की स्थानीय कॉपी भी शामिल है।',
    'faq.q3': 'क्या फ़ाइल आकार या संख्या की सीमा है?', 'faq.a3': 'अपलोड ही नहीं तो सीमा भी नहीं। बड़ी फ़ाइलें आपके डिवाइस की मेमोरी use करती हैं, इसलिए एक बार 30 इमेज रखी गई हैं।',
    'faq.q4': 'कौन-कौन से इमेज फ़ॉर्मैट समर्थित हैं?', 'faq.a4': 'इनपुट JPG, PNG, BMP, WebP और GIF को सपोर्ट करता है। आउटपुट WebP, PNG और JPG हैं।',
    'faq.q5': 'क्या EXIF / GPS मेटाडेटा हटाया जाता है?', 'faq.a5': 'हाँ। रीसाइज़र हर इमेज को कैनवास पर दोबारा खींचता है, जिससे स्थान सहित सभी मेटाडेटा हट जाता है।',
    'faq.q6': 'क्या यह सच में मुफ़्त है?', 'faq.a6': 'हाँ — पूरी तरह मुफ़्त, बिना साइन-अप और बिना वॉटरमार्क। आप इस पेज को कहीं भी स्टैटिक साइट के रूप में चला सकते हैं।',
    'footer.privacyLine': 'गोपनीयता के लिए डिज़ाइन। फ़ाइलें डिवाइस से नहीं जातीं।', 'footer.rights': '© 2026 FreeToolsPro। गोपनीयता के लिए बनाया गया।',
    'error.noFiles': 'पहले कुछ फ़ाइलें जोड़ें।', 'error.unsupported': 'असमर्थित फ़ाइल छोड़ दी गई।',
    'error.tooMany': 'अधिकतम फ़ाइल सीमा पहुँच गई।', 'error.generic': 'कुछ गलत हो गया। कृपया फिर से कोशिश करें।', 'error.libs': 'कुछ लाइब्रेरी लोड नहीं हुईं। अपना कनेक्शन जाँचें।', 'error.exifrLib': 'मेटाडेटा रीडर उपलब्ध नहीं है।', 'error.qrLib': 'QR लाइब्रेरी उपलब्ध नहीं है।', 'error.ocrLib': 'OCR इंजन उपलब्ध नहीं है।', 'error.encryptLib': 'PDF एन्क्रिप्शन लाइब्रेरी उपलब्ध नहीं है।', 'error.pdfLibs': 'PDF लाइब्रेरी उपलब्ध नहीं हैं।',
    'error.badRange': 'यह पृष्ठ सीमा मान्य नहीं है।', 'error.noPages': ' इस सीमा में कोई पृष्ठ नहीं मिला।',
    'toast.done': 'पूर्ण — परिणाम तैयार हैं', 'toast.zipping': 'ZIP बनाया जा रहा है…', 'toast.zipDone': 'ZIP डाउनलोड हो गया', 'fav.title': 'पसंदीदा', 'fav.pin': 'टूल पिन करें / हटाएँ', 'fav.added': 'टूल पिन किया गया', 'fav.removed': 'टूल पिन से हटाया गया', 'find.dev': 'डेवलपर टूल्स', 'find.allSub': 'सभी टूल एक जगह', 'find.imageToolsSub': 'एडिट, डिज़ाइन और ब्रांडिंग', 'find.pdfToolsSub': 'मर्ज, साइन और सुरक्षा', 'find.textCalcSub': 'लेखन, गिनती और गणना', 'find.dailySub': 'रोज़मर्रा के ब्राउज़र टूल्स', 'find.devSub': 'कोड, डेटा और SEO', 'palette.title': 'टूल पर जाएँ', 'palette.placeholder': 'सभी टूल और श्रेणियाँ खोजें...', 'palette.results': 'टूल्स', 'palette.empty': 'कोई टूल नहीं मिला।', 'palette.hint': '↑ ↓ से नेविगेट, Enter से खोलें, Esc से बंद करें', 'palette.close': 'बंद करें', 'grid.kicker': 'टूल लाइब्रेरी', 'grid.title': 'सब कुछ एक टैप की दूरी पर', 'grid.tools': 'टूल्स', 'grid.back': 'सभी टूल्स', 'lib.allTools': 'सभी टूल्स', 'lib.viewAll': 'सभी टूल्स देखें', 'lib.loadMore': 'और टूल्स लोड करें', 'lib.categoriesKicker': 'श्रेणी अनुसार देखें', 'lib.categoriesTitle': 'सही टूल तुरंत खोजें', 'cmp.enable': 'पहले / बाद तुलना', 'cmp.color': 'रेखा का रंग', 'cmp.before': 'पहले', 'cmp.after': 'बाद', 'cmp.hint': 'तुलना के लिए रेखा खींचें',
  },
};

/* New tools (Phase: PDF/Word, MP3, Currency, SciCalc, QR, Speed, Tax, Photo Editor) */
Object.assign(I18N.en, { 'nav.pdf-to-word': 'PDF to Word', 'pdf-to-word.title': 'PDF to Word', 'nav.word-to-pdf': 'Word to PDF', 'word-to-pdf.title': 'Word to PDF', 'nav.pdf-to-jpg': 'PDF to JPG', 'pdf-to-jpg.title': 'PDF to JPG', 'nav.mp4-to-mp3': 'MP4 to MP3', 'mp4-to-mp3.title': 'MP4 to MP3', 'nav.currency-converter': 'Currency', 'currency-converter.title': 'Currency', 'nav.scientific-calculator': 'Sci Calculator', 'scientific-calculator.title': 'Sci Calculator', 'nav.qr-scanner': 'QR Scanner', 'qr-scanner.title': 'QR Scanner', 'nav.speed-test': 'Speed Test', 'speed-test.title': 'Speed Test', 'nav.income-tax': 'Income Tax', 'income-tax.title': 'Income Tax', 'nav.photo-editor': 'Photo Editor', 'photo-editor.title': 'Photo Editor', 'pdf-to-word.desc': 'Convert PDF pages into an editable DOCX document right in your browser.', 'pdf-to-word.out': 'DOCX download', 'word-to-pdf.desc': 'Convert DOCX and DOC documents into PDF files with text preserved.', 'word-to-pdf.out': 'PDF download', 'pdf-to-jpg.desc': 'Render every PDF page as a high-quality JPG or PNG image.', 'pdf-to-jpg.out': 'Images download', 'mp4-to-mp3.desc': 'Extract the audio track from a video and download a genuine MP3 file.', 'mp4-to-mp3.out': 'MP3 download', 'currency-converter.desc': 'Live exchange rates for 160+ world currencies, updated daily.', 'currency-converter.out': 'Converted amount', 'scientific-calculator.desc': 'Trigonometry, logarithms, powers, roots, percentages and brackets.', 'scientific-calculator.out': 'Result', 'qr-scanner.desc': 'Scan QR codes with your camera or an uploaded image, safely as text.', 'qr-scanner.out': 'Decoded content', 'speed-test.desc': 'Measure loading speed and lab Core Web Vitals with PageSpeed data.', 'speed-test.out': 'Status', 'income-tax.desc': 'Estimate income tax with current official slabs for India and the USA.', 'income-tax.out': 'Estimated tax', 'photo-editor.desc': 'Crop, rotate, flip, adjust brightness and contrast, add text, export.', 'photo-editor.out': 'Status' });
Object.assign(I18N.hi, { 'nav.pdf-to-word': 'PDF to Word', 'pdf-to-word.title': 'پی ڈی ایف سے ورڈ', 'pdf-to-word.desc': 'PDF کو قابلِ تدوین DOCX دستاویز میں تبدیل کریں — مکمل براؤزر میں۔', 'pdf-to-word.out': 'DOCX ڈاؤن لوڈ', 'nav.word-to-pdf': 'Word to PDF', 'word-to-pdf.title': 'ورڈ سے پی ڈی ایف', 'word-to-pdf.desc': 'DOCX اور DOC دستاویزات کو PDF میں تبدیل کریں، متن برقرار رکھتے ہوئے۔', 'word-to-pdf.out': 'PDF ڈاؤن لوڈ', 'nav.pdf-to-jpg': 'PDF to JPG', 'pdf-to-jpg.title': 'پی ڈی ایف سے تصویریں', 'pdf-to-jpg.desc': 'PDF کے ہر صفحے کو اعلیٰ کوالٹی JPG یا PNG تصویر میں بدلیں۔', 'pdf-to-jpg.out': 'تصاویر ڈاؤن لوڈ', 'nav.mp4-to-mp3': 'MP4 to MP3', 'mp4-to-mp3.title': 'ایم پی 4 سے ایم پی 3', 'mp4-to-mp3.desc': 'ویڈیو سے آڈیو نکال کر حقیقی MP3 فائل ڈاؤن لوڈ کریں۔', 'mp4-to-mp3.out': 'MP3 ڈاؤن لوڈ', 'nav.currency-converter': 'Currency', 'currency-converter.title': 'کرنسی کنورٹر', 'currency-converter.desc': '160 سے زیادہ عالمی کرنسیوں کے لائیو ریٹس۔', 'currency-converter.out': 'بدلی ہوئی رقم', 'nav.scientific-calculator': 'Sci Calculator', 'scientific-calculator.title': 'سائنسی کیلکولیٹر', 'scientific-calculator.desc': 'ٹرائگ، لاگ، طاقت، جذر، فیصد اور بریکٹس — کی بورڈ سپورٹ کے ساتھ۔', 'scientific-calculator.out': 'نتیجہ', 'nav.qr-scanner': 'QR Scanner', 'qr-scanner.title': 'کیو آر سکینر', 'qr-scanner.desc': 'کیمرے یا تصویر سے QR کوڈ سکین کریں — نتیجہ محفوظ متن کی صورت میں دکھاتا ہے۔', 'qr-scanner.out': 'ڈی کوڈ شدہ مواد', 'nav.speed-test': 'Speed Test', 'speed-test.title': 'سپیڈ ٹیسٹ', 'speed-test.desc': 'Google PageSpeed کے لیب ڈیٹا سے لوڈنگ سپیڈ اور Core Web Vitals ناپیں۔', 'speed-test.out': 'حالت', 'nav.income-tax': 'Income Tax', 'income-tax.title': 'انکم ٹیکس', 'income-tax.desc': 'انڈیا اور امریکہ کے موجودہ سرکاری سلیبز سے انکم ٹیکس کا اندازہ لگائیں۔', 'income-tax.out': 'اندازاً ٹیکس', 'nav.photo-editor': 'Photo Editor', 'photo-editor.title': 'فوٹو ایڈیٹر', 'photo-editor.desc': 'کراپ، گھمانا، فلپ، برائٹنس، کنٹراسٹ، فلٹرز اور متن — اعلیٰ کوالٹی ایکسپورٹ۔', 'photo-editor.out': 'حالت' });
Object.assign(I18N.ur, { 'nav.pdf-to-word': 'PDF to Word', 'pdf-to-word.title': 'پی ڈی ایف سے ورڈ', 'pdf-to-word.desc': 'PDF کو قابلِ تدوین DOCX دستاویز میں تبدیل کریں — مکمل براؤزر میں۔', 'pdf-to-word.out': 'DOCX ڈاؤن لوڈ', 'nav.word-to-pdf': 'Word to PDF', 'word-to-pdf.title': 'ورڈ سے پی ڈی ایف', 'word-to-pdf.desc': 'DOCX اور DOC دستاویزات کو PDF میں تبدیل کریں، متن برقرار رکھتے ہوئے۔', 'word-to-pdf.out': 'PDF ڈاؤن لوڈ', 'nav.pdf-to-jpg': 'PDF to JPG', 'pdf-to-jpg.title': 'پی ڈی ایف سے تصویریں', 'pdf-to-jpg.desc': 'PDF کے ہر صفحے کو اعلیٰ کوالٹی JPG یا PNG تصویر میں بدلیں۔', 'pdf-to-jpg.out': 'تصاویر ڈاؤن لوڈ', 'nav.mp4-to-mp3': 'MP4 to MP3', 'mp4-to-mp3.title': 'ایم پی 4 سے ایم پی 3', 'mp4-to-mp3.desc': 'ویڈیو سے آڈیو نکال کر حقیقی MP3 فائل ڈاؤن لوڈ کریں۔', 'mp4-to-mp3.out': 'MP3 ڈاؤن لوڈ', 'nav.currency-converter': 'Currency', 'currency-converter.title': 'کرنسی کنورٹر', 'currency-converter.desc': '160 سے زیادہ عالمی کرنسیوں کے لائیو ریٹس۔', 'currency-converter.out': 'بدلی ہوئی رقم', 'nav.scientific-calculator': 'Sci Calculator', 'scientific-calculator.title': 'سائنسی کیلکولیٹر', 'scientific-calculator.desc': 'ٹرائگ، لاگ، طاقت، جذر، فیصد اور بریکٹس — کی بورڈ سپورٹ کے ساتھ۔', 'scientific-calculator.out': 'نتیجہ', 'nav.qr-scanner': 'QR Scanner', 'qr-scanner.title': 'کیو آر سکینر', 'qr-scanner.desc': 'کیمرے یا تصویر سے QR کوڈ سکین کریں — نتیجہ محفوظ متن کی صورت میں دکھاتا ہے۔', 'qr-scanner.out': 'ڈی کوڈ شدہ مواد', 'nav.speed-test': 'Speed Test', 'speed-test.title': 'سپیڈ ٹیسٹ', 'speed-test.desc': 'Google PageSpeed کے لیب ڈیٹا سے لوڈنگ سپیڈ اور Core Web Vitals ناپیں۔', 'speed-test.out': 'حالت', 'nav.income-tax': 'Income Tax', 'income-tax.title': 'انکم ٹیکس', 'income-tax.desc': 'انڈیا اور امریکہ کے موجودہ سرکاری سلیبز سے انکم ٹیکس کا اندازہ لگائیں۔', 'income-tax.out': 'اندازاً ٹیکس', 'nav.photo-editor': 'Photo Editor', 'photo-editor.title': 'فوٹو ایڈیٹر', 'photo-editor.desc': 'کراپ، گھمانا، فلپ، برائٹنس، کنٹراسٹ، فلٹرز اور متن — اعلیٰ کوالٹی ایکسپورٹ۔', 'photo-editor.out': 'حالت' });
Object.assign(I18N.ar, { 'nav.pdf-to-word': 'PDF to Word', 'pdf-to-word.title': 'PDF إلى Word', 'pdf-to-word.desc': 'حوّل PDF إلى مستند DOCX قابل للتحرير بالكامل داخل متصفحك.', 'pdf-to-word.out': 'تنزيل DOCX', 'nav.word-to-pdf': 'Word to PDF', 'word-to-pdf.title': 'Word إلى PDF', 'word-to-pdf.desc': 'حوّل مستندات DOCX وDOC إلى PDF مع الحفاظ على النص.', 'word-to-pdf.out': 'تنزيل PDF', 'nav.pdf-to-jpg': 'PDF to JPG', 'pdf-to-jpg.title': 'PDF إلى صور', 'pdf-to-jpg.desc': 'حوّل كل صفحة PDF إلى صورة JPG أو PNG عالية الجودة.', 'pdf-to-jpg.out': 'تنزيل الصور', 'nav.mp4-to-mp3': 'MP4 to MP3', 'mp4-to-mp3.title': 'MP4 إلى MP3', 'mp4-to-mp3.desc': 'استخرج الصوت من الفيديو ونزّل ملف MP3 حقيقي.', 'mp4-to-mp3.out': 'تنزيل MP3', 'nav.currency-converter': 'Currency', 'currency-converter.title': 'محول العملات', 'currency-converter.desc': 'أسعار صرف حية لأكثر من 160 عملة عالمية، محدثة يومياً.', 'currency-converter.out': 'المبلغ المحول', 'nav.scientific-calculator': 'Sci Calculator', 'scientific-calculator.title': 'آلة حاسبة علمية', 'scientific-calculator.desc': 'دوال مثلثية ولوغاريتمات وقوى وجذور ونسب مئوية وأقواس — مع دعم لوحة المفاتيح.', 'scientific-calculator.out': 'النتيجة', 'nav.qr-scanner': 'QR Scanner', 'qr-scanner.title': 'قارئ QR', 'qr-scanner.desc': 'امسح رموز QR بالكاميرا أو من صورة — يعرض المحتوى كنص آمن.', 'qr-scanner.out': 'المحتوى المفكوك', 'nav.speed-test': 'Speed Test', 'speed-test.title': 'اختبار السرعة', 'speed-test.desc': 'قِس سرعة التحميل ومؤشرات Core Web Vitals من بيانات PageSpeed.', 'speed-test.out': 'الحالة', 'nav.income-tax': 'Income Tax', 'income-tax.title': 'ضريبة الدخل', 'income-tax.desc': 'قدّر ضريبة الدخل باستخدام الشرائح الرسمية الحالية للهند وأمريكا.', 'income-tax.out': 'الضريبة المقدرة', 'nav.photo-editor': 'Photo Editor', 'photo-editor.title': 'محرر الصور', 'photo-editor.desc': 'قص وتدوير وقلب وسطوع وتباين وفلاتر ونص — تصدير بجودة عالية.', 'photo-editor.out': 'الحالة' });
/* AI tools (writing/summarize/translate/grammar/rewrite/image/logo/resume) */
Object.assign(I18N.en, { 'nav.ai-writing-assistant': 'AI Writing', 'ai-writing-assistant.title': 'AI Writing Assistant', 'ai-writing-assistant.desc': 'Guided drafts for emails, letters and paragraphs — generated locally in your browser.', 'ai-writing-assistant.out': 'Draft ready', 'nav.ai-summarizer': 'AI Summarizer', 'ai-summarizer.title': 'AI Text Summarizer', 'ai-summarizer.desc': 'Summarize long text into key sentences with an on-device extractive summarizer.', 'ai-summarizer.out': 'Summary ready', 'nav.ai-translator': 'AI Translator', 'ai-translator.title': 'AI Translator', 'ai-translator.desc': 'Translate between English, Urdu, Hindi, Arabic and more with live machine translation.', 'ai-translator.out': 'Translation ready', 'nav.ai-grammar-checker': 'AI Grammar', 'ai-grammar-checker.title': 'AI Grammar Checker', 'ai-grammar-checker.desc': 'Rule-based grammar and punctuation checks with corrected text — instant and private.', 'ai-grammar-checker.out': 'Check complete', 'nav.ai-content-rewriter': 'AI Rewriter', 'ai-content-rewriter.title': 'AI Content Rewriter', 'ai-content-rewriter.desc': 'Rewrite text in formal, simple or synonym-swapped style, entirely on your device.', 'ai-content-rewriter.out': 'Rewrite ready', 'nav.ai-image-generator': 'AI Image Gen', 'ai-image-generator.title': 'AI Image Generator', 'ai-image-generator.desc': 'Generate images from a text prompt with a free AI image service, then download.', 'ai-image-generator.out': 'Image result', 'nav.ai-logo-generator': 'AI Logo Maker', 'ai-logo-generator.title': 'AI Logo Generator', 'ai-logo-generator.desc': 'Generate designed logo marks from your brand name — download as PNG or SVG.', 'ai-logo-generator.out': 'Logo ready', 'nav.ai-resume-assistant': 'AI Resume', 'ai-resume-assistant.title': 'AI Resume Assistant', 'ai-resume-assistant.desc': 'Score your resume against a job description and find missing keywords locally.', 'ai-resume-assistant.out': 'Analysis complete' });
Object.assign(I18N.hi, { 'nav.ai-writing-assistant': 'AI Writing', 'ai-writing-assistant.title': 'AI تحریری معاون', 'ai-writing-assistant.desc': 'ای میل، خطوط اور پیراگراف کے لیے تیار ڈرافٹ — مقامی طور پر بنائے جاتے ہیں۔', 'ai-writing-assistant.out': 'ڈرافٹ تیار', 'nav.ai-summarizer': 'AI Summarizer', 'ai-summarizer.title': 'AI خلاصہ ساز', 'ai-summarizer.desc': 'لمبے متن کو اہم جملوں میں خلاصہ کریں — براؤزر میں ہی چلتا ہے۔', 'ai-summarizer.out': 'خلاصہ تیار', 'nav.ai-translator': 'AI Translator', 'ai-translator.title': 'AI مترجم', 'ai-translator.desc': 'انگریزی، اردو، ہندی، عربی اور مزید کے درمیان لائیو ترجمہ۔', 'ai-translator.out': 'ترجمہ تیار', 'nav.ai-grammar-checker': 'AI Grammar', 'ai-grammar-checker.title': 'AI گرامر چیکر', 'ai-grammar-checker.desc': 'اصلاح شدہ متن کے ساتھ گرامر اور وقفہ چیک — فوری اور نجی۔', 'ai-grammar-checker.out': 'چیک مکمل', 'nav.ai-content-rewriter': 'AI Rewriter', 'ai-content-rewriter.title': 'AI دوبارہ تحریر', 'ai-content-rewriter.desc': 'رسمی، سادہ یا مترادف انداز میں متن دوبارہ لکھیں — مکمل آپ کے آلے پر۔', 'ai-content-rewriter.out': 'دوبارہ تحریر تیار', 'nav.ai-image-generator': 'AI Image Gen', 'ai-image-generator.title': 'AI تصویر جنریٹر', 'ai-image-generator.desc': 'مفت AI سروس سے متن سے تصویر بنائیں اور ڈاؤن لوڈ کریں۔', 'ai-image-generator.out': 'تصویر نتیجہ', 'nav.ai-logo-generator': 'AI Logo Maker', 'ai-logo-generator.title': 'AI لوگو جنریٹر', 'ai-logo-generator.desc': 'اپنے برانڈ نام سے ڈیزائن کردہ لوگو بنائیں — PNG یا SVG ڈاؤن لوڈ کریں۔', 'ai-logo-generator.out': 'لوگو تیار', 'nav.ai-resume-assistant': 'AI Resume', 'ai-resume-assistant.title': 'AI ریزیومے معاون', 'ai-resume-assistant.desc': 'اپنے ریزیومے کا ملازمت کی تفصیل سے سکور اور گم شدہ مطلوبہ الفاظ معلوم کریں۔', 'ai-resume-assistant.out': 'تجزیہ مکمل' });
Object.assign(I18N.ur, { 'nav.ai-writing-assistant': 'AI Writing', 'ai-writing-assistant.title': 'AI تحریری معاون', 'ai-writing-assistant.desc': 'ای میل، خطوط اور پیراگراف کے لیے تیار ڈرافٹ — مقامی طور پر بنائے جاتے ہیں۔', 'ai-writing-assistant.out': 'ڈرافٹ تیار', 'nav.ai-summarizer': 'AI Summarizer', 'ai-summarizer.title': 'AI خلاصہ ساز', 'ai-summarizer.desc': 'لمبے متن کو اہم جملوں میں خلاصہ کریں — براؤزر میں ہی چلتا ہے۔', 'ai-summarizer.out': 'خلاصہ تیار', 'nav.ai-translator': 'AI Translator', 'ai-translator.title': 'AI مترجم', 'ai-translator.desc': 'انگریزی، اردو، ہندی، عربی اور مزید کے درمیان لائیو ترجمہ۔', 'ai-translator.out': 'ترجمہ تیار', 'nav.ai-grammar-checker': 'AI Grammar', 'ai-grammar-checker.title': 'AI گرامر چیکر', 'ai-grammar-checker.desc': 'اصلاح شدہ متن کے ساتھ گرامر اور وقفہ چیک — فوری اور نجی۔', 'ai-grammar-checker.out': 'چیک مکمل', 'nav.ai-content-rewriter': 'AI Rewriter', 'ai-content-rewriter.title': 'AI دوبارہ تحریر', 'ai-content-rewriter.desc': 'رسمی، سادہ یا مترادف انداز میں متن دوبارہ لکھیں — مکمل آپ کے آلے پر۔', 'ai-content-rewriter.out': 'دوبارہ تحریر تیار', 'nav.ai-image-generator': 'AI Image Gen', 'ai-image-generator.title': 'AI تصویر جنریٹر', 'ai-image-generator.desc': 'مفت AI سروس سے متن سے تصویر بنائیں اور ڈاؤن لوڈ کریں۔', 'ai-image-generator.out': 'تصویر نتیجہ', 'nav.ai-logo-generator': 'AI Logo Maker', 'ai-logo-generator.title': 'AI لوگو جنریٹر', 'ai-logo-generator.desc': 'اپنے برانڈ نام سے ڈیزائن کردہ لوگو بنائیں — PNG یا SVG ڈاؤن لوڈ کریں۔', 'ai-logo-generator.out': 'لوگو تیار', 'nav.ai-resume-assistant': 'AI Resume', 'ai-resume-assistant.title': 'AI ریزیومے معاون', 'ai-resume-assistant.desc': 'اپنے ریزیومے کا ملازمت کی تفصیل سے سکور اور گم شدہ مطلوبہ الفاظ معلوم کریں۔', 'ai-resume-assistant.out': 'تجزیہ مکمل' });
Object.assign(I18N.ar, { 'nav.ai-writing-assistant': 'AI Writing', 'ai-writing-assistant.title': 'مساعد الكتابة الذكية', 'ai-writing-assistant.desc': 'مسودات منظمة للبريد والرسائل والفقرات — تُنشأ محلياً في متصفحك.', 'ai-writing-assistant.out': 'المسودة جاهزة', 'nav.ai-summarizer': 'AI Summarizer', 'ai-summarizer.title': 'ملخص النص بالذكاء الاصطناعي', 'ai-summarizer.desc': 'لخّص النصوص الطويلة إلى جمل مفتاحية — يعمل بالكامل في متصفحك.', 'ai-summarizer.out': 'الملخص جاهز', 'nav.ai-translator': 'AI Translator', 'ai-translator.title': 'مترجم الذكاء الاصطناعي', 'ai-translator.desc': 'ترجم بين الإنجليزية والأردية والهندية والعربية وأكثر بترجمة آلية حية.', 'ai-translator.out': 'الترجمة جاهزة', 'nav.ai-grammar-checker': 'AI Grammar', 'ai-grammar-checker.title': 'مدقق قواعد الذكاء الاصطناعي', 'ai-grammar-checker.desc': 'فحص القواعد وعلامات الترقيم مع نص مصحح — فوري وخاص.', 'ai-grammar-checker.out': 'اكتمل الفحص', 'nav.ai-content-rewriter': 'AI Rewriter', 'ai-content-rewriter.title': 'إعادة صياغة المحتوى', 'ai-content-rewriter.desc': 'أعد صياغة النص بأسلوب رسمي أو بسيط أو بتبديل المرادفات — على جهازك بالكامل.', 'ai-content-rewriter.out': 'إعادة الصياغة جاهزة', 'nav.ai-image-generator': 'AI Image Gen', 'ai-image-generator.title': 'مولّد صور الذكاء الاصطناعي', 'ai-image-generator.desc': 'أنشئ صوراً من وصف نصي بخدمة صور ذكاء اصطناعي مجانية ثم نزّلها.', 'ai-image-generator.out': 'نتيجة الصورة', 'nav.ai-logo-generator': 'AI Logo Maker', 'ai-logo-generator.title': 'مولّد شعارات الذكاء الاصطناعي', 'ai-logo-generator.desc': 'أنشئ شعارات مصممة من اسم علامتك — نزّلها PNG أو SVG.', 'ai-logo-generator.out': 'الشعار جاهز', 'nav.ai-resume-assistant': 'AI Resume', 'ai-resume-assistant.title': 'مساعد السيرة الذاتية', 'ai-resume-assistant.desc': 'قيّم سيرتك مقابل وصف الوظيفة واكتشف الكلمات المفتاحية الناقصة محلياً.', 'ai-resume-assistant.out': 'اكتمل التحليل' });
/* Smart search labels */
Object.assign(I18N.en, { 'smart.categories': 'Categories', 'smart.blog': 'Blog', 'smart.resources': 'Free Resources', 'smart.recent': 'Recent searches' });
Object.assign(I18N.hi, { 'smart.categories': 'श्रेणियाँ', 'smart.blog': 'ब्लॉग', 'smart.resources': 'मुफ़्त संसाधन', 'smart.recent': 'हाल की खोजें' });
Object.assign(I18N.ur, { 'smart.categories': 'زمرے', 'smart.blog': 'بلاگ', 'smart.resources': 'مفت وسائل', 'smart.recent': 'حالیہ تلاشیں' });
Object.assign(I18N.ar, { 'smart.categories': 'الفئات', 'smart.blog': 'المدونة', 'smart.resources': 'الموارد المجانية', 'smart.recent': 'عمليات بحث سابقة' });

Object.assign(I18N.hi, { 'hero.l1': 'स्मार्ट काम करें,', 'hero.l2': 'कठिन नहीं।', 'hero.l3': '150+ मुफ़्त ऑनलाइन टूल, सीधे आपके ब्राउज़र में।' });
Object.assign(I18N.ur, { 'hero.l1': 'سمارٹ کام کریں،', 'hero.l2': 'سخت محنت نہیں۔', 'hero.l3': '150+ مفت آن لائن ٹولز، براہِ راست آپ کے براؤزر میں۔' });
Object.assign(I18N.ar, { 'hero.l1': 'اعمل بذكاء،', 'hero.l2': 'لا بجهد.', 'hero.l3': 'أكثر من 150 أداة مجانية على الإنترنت، مباشرة في متصفحك.' });
Object.assign(I18N.en, { 'navx.home': "Home",'navx.tools': "All Tools",'navx.ai': "AI Tools",'navx.blog': "Blog",'navx.resources': "Free Resources",'navx.about': "About",'navx.contact': "Contact",'navx.more': "More",'navx.resmenu': "Resources menu",'navx.templates': "Free Templates",'navx.resume': "Resume Templates",'navx.invoice': "Invoice Templates",'navx.presentation': "Presentation Templates",'navx.fonts': "Free Fonts",'navx.icons': "Free Icons",'navx.certificates': "Certificates",'navx.calendars': "Calendars",'navx.allTools': "Explore All Tools",'navx.allAI': "Explore AI Tools",'navx.allBlog': "Read All Blog Articles",'navx.allRes': "Browse All Free Resources",'navx.allTemplates': "Explore All Templates" });
Object.assign(I18N.hi, { 'navx.home': "होम",'navx.tools': "सभी टूल्स",'navx.ai': "AI टूल्स",'navx.blog': "ब्लॉग",'navx.resources': "मुफ़्त संसाधन",'navx.about': "परिचय",'navx.contact': "संपर्क",'navx.more': "अधिक",'navx.resmenu': "संसाधन मेन्यू",'navx.templates': "मुफ़्त टेम्पलेट",'navx.resume': "रिज्यूमे टेम्पलेट",'navx.invoice': "इनवॉइस टेम्पलेट",'navx.presentation': "प्रेजेंटेशन टेम्पलेट",'navx.fonts': "मुफ़्त फ़ॉन्ट",'navx.icons': "मुफ़्त आइकन",'navx.certificates': "प्रमाणपत्र",'navx.calendars': "कैलेंडर",'navx.allTools': "सभी टूल्स देखें",'navx.allAI': "सभी AI टूल्स देखें",'navx.allBlog': "सभी ब्लॉग पढ़ें",'navx.allRes': "सभी संसाधन देखें",'navx.allTemplates': "सभी टेम्पलेट देखें" });
Object.assign(I18N.ur, { 'navx.home': "ہوم",'navx.tools': "تمام ٹولز",'navx.ai': "AI ٹولز",'navx.blog': "بلاگ",'navx.resources': "مفت وسائل",'navx.about': "تعارف",'navx.contact': "رابطہ",'navx.more': "مزید",'navx.resmenu': "وسائل کا مینو",'navx.templates': "مفت ٹیمپلیٹس",'navx.resume': "ریزیومے ٹیمپلیٹ",'navx.invoice': "انوائس ٹیمپلیٹ",'navx.presentation': "پریزنٹیشن ٹیمپلیٹ",'navx.fonts': "مفت فونٹس",'navx.icons': "مفت آئیکنز",'navx.certificates': "سرٹیفیکیٹس",'navx.calendars': "کیلنڈرز",'navx.allTools': "تمام ٹولز دیکھیں",'navx.allAI': "تمام AI ٹولز دیکھیں",'navx.allBlog': "تمام بلاگ پڑھیں",'navx.allRes': "تمام وسائل دیکھیں",'navx.allTemplates': "تمام ٹیمپلیٹس دیکھیں" });
Object.assign(I18N.ar, { 'navx.home': "الرئيسية",'navx.tools': "كل الأدوات",'navx.ai': "أدوات الذكاء الاصطناعي",'navx.blog': "المدونة",'navx.resources': "الموارد المجانية",'navx.about': "حول",'navx.contact': "اتصل بنا",'navx.more': "المزيد",'navx.resmenu': "قائمة الموارد",'navx.templates': "قوالب مجانية",'navx.resume': "قوالب السيرة الذاتية",'navx.invoice': "قوالب الفواتير",'navx.presentation': "قوالب العروض",'navx.fonts': "خطوط مجانية",'navx.icons': "أيقونات مجانية",'navx.certificates': "شهادات",'navx.calendars': "تقويمات",'navx.allTools': "استكشف كل الأدوات",'navx.allAI': "استكشف أدوات الذكاء الاصطناعي",'navx.allBlog': "اقرأ كل المقالات",'navx.allRes': "تصفح كل الموارد",'navx.allTemplates': "استكشف كل القوالب" });
let currentLang = 'en';
/* Nested tool pages live at /tools/<slug>/ : shared assets are two levels up. */
const PF_TOOL_SLUG = (document.body && document.body.dataset && document.body.dataset.toolPage) || '';
window.PF_ROOT = PF_TOOL_SLUG ? '../../' : '';
const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;

/* Mobile bottom-navigation strings (merged into the main dictionaries). */
const BN_I18N = {
  en: { 'find.searchAll': 'Search all tools', 'bn.home': 'Home', 'bn.tools': 'All Tools', 'bn.categories': 'Categories', 'bn.search': 'Search', 'bn.searchPlaceholder': 'Search all tools…', 'bn.noResults': 'No tools found', 'bn.close': 'Close', 'bn.nav': 'Mobile navigation' },
  hi: { 'find.searchAll': 'सभी टूल्स खोजें', 'bn.home': 'होम', 'bn.tools': 'सभी टूल्स', 'bn.categories': 'श्रेणियाँ', 'bn.search': 'खोजें', 'bn.searchPlaceholder': 'सभी टूल्स खोजें…', 'bn.noResults': 'कोई टूल नहीं मिला', 'bn.close': 'बंद करें', 'bn.nav': 'मोबाइल नेविगेशन' },
  ur: { 'find.searchAll': 'تمام ٹولز تلاش کریں', 'bn.home': 'ہوم', 'bn.tools': 'تمام ٹولز', 'bn.categories': 'زمرے', 'bn.search': 'تلاش', 'bn.searchPlaceholder': 'تمام ٹولز تلاش کریں…', 'bn.noResults': 'کوئی ٹول نہیں ملا', 'bn.close': 'بند کریں', 'bn.nav': 'موبائل نیویگیشن' },
  ar: { 'find.searchAll': 'ابحث في كل الأدوات', 'bn.home': 'الرئيسية', 'bn.tools': 'كل الأدوات', 'bn.categories': 'الفئات', 'bn.search': 'بحث', 'bn.searchPlaceholder': 'ابحث في كل الأدوات…', 'bn.noResults': 'لا توجد أدوات', 'bn.close': 'إغلاق', 'bn.nav': 'التنقل للجوال' },
};
Object.keys(BN_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], BN_I18N[l]); });

/* Homepage intro / why-choose / legal footer strings. */
const HOME_I18N = {
  en: { 'home.introTitle': 'What is FreeToolsPro?', 'home.introText': 'FreeToolsPro is a collection of 100+ free online tools for images, PDFs, video and audio, finance, education, text, design, documents, developers and everyday tasks. Every tool runs entirely in your browser, so your files never leave your device - no uploads, no sign-up and no watermarks.', 'home.whyPrivateT': '100% Private', 'home.whyPrivateD': 'Files are processed on your device and never uploaded to a server.', 'home.whyFastT': 'Fast & Free', 'home.whyFastD': 'No account, no payment and no waiting - results appear instantly.', 'home.whyMobileT': 'Works Everywhere', 'home.whyMobileD': 'Designed for phones, tablets and desktop browsers.', 'footer.privacyPolicy': 'Privacy Policy', 'footer.aboutUs': 'About Us', 'footer.contactUs': 'Contact Us', 'footer.terms': 'Terms of Service', 'footer.toolDescriptions': 'Tool Description', 'footer.disclaimer': 'Disclaimer' },
  hi: { 'home.introTitle': 'FreeToolsPro کیا ہے؟', 'home.introText': 'FreeToolsPro 100+ مفت آن لائن ٹولز کا مجموعہ ہے - تصاویر، PDF، ویڈیو اور آڈیو، فنانس، تعلیم، متن، ڈیزائن، دستاویزات، ڈویلپر اور روزمرہ کاموں کے لیے۔ ہر ٹول مکمل طور پر آپ کے براؤزر میں چلتا ہے، اس لیے آپ کی فائلیں کبھی آپ کے آلے سے باہر نہیں جاتیں - کوئی اپلوڈ، کوئی سائن اپ اور کوئی واٹر مارک نہیں۔', 'home.whyPrivateT': '100% نجی', 'home.whyPrivateD': 'فائلیں آپ کے آلے پر پروسیس ہوتی ہیں اور سرور پر اپلوڈ نہیں ہوتیں۔', 'home.whyFastT': 'تیز اور مفت', 'home.whyFastD': 'نہ اکاؤنٹ، نہ ادائیگی اور نہ انتظار - نتیجہ فوراً ملتا ہے۔', 'home.whyMobileT': 'ہر جگہ کام کرتا ہے', 'home.whyMobileD': 'فون، ٹیبلٹ اور ڈیسک ٹاپ براؤزر کے لیے ڈیزائن کیا گیا۔', 'footer.privacyPolicy': 'پرائیویسی پالیسی', 'footer.aboutUs': 'ہمارے بارے میں', 'footer.contactUs': 'ہم سے رابطہ', 'footer.terms': 'شرائط و ضوابط', 'footer.toolDescriptions': 'ٹولز کی تفصیل', 'footer.disclaimer': 'وضاحت' },
  ur: { 'home.introTitle': 'FreeToolsPro کیا ہے؟', 'home.introText': 'FreeToolsPro 100+ مفت آن لائن ٹولز کا مجموعہ ہے - تصاویر، PDF، ویڈیو اور آڈیو، فنانس، تعلیم، متن، ڈیزائن، دستاویزات، ڈویلپر اور روزمرہ کاموں کے لیے۔ ہر ٹول مکمل طور پر آپ کے براؤزر میں چلتا ہے، اس لیے آپ کی فائلیں کبھی آپ کے آلے سے باہر نہیں جاتیں - کوئی اپلوڈ، کوئی سائن اپ اور کوئی واٹر مارک نہیں۔', 'home.whyPrivateT': '100% نجی', 'home.whyPrivateD': 'فائلیں آپ کے آلے پر پروسیس ہوتی ہیں اور سرور پر اپلوڈ نہیں ہوتیں۔', 'home.whyFastT': 'تیز اور مفت', 'home.whyFastD': 'نہ اکاؤنٹ، نہ ادائیگی اور نہ انتظار - نتیجہ فوراً ملتا ہے۔', 'home.whyMobileT': 'ہر جگہ کام کرتا ہے', 'home.whyMobileD': 'فون، ٹیبلٹ اور ڈیسک ٹاپ براؤزر کے لیے ڈیزائن کیا گیا۔', 'footer.privacyPolicy': 'پرائیویسی پالیسی', 'footer.aboutUs': 'ہمارے بارے میں', 'footer.contactUs': 'ہم سے رابطہ', 'footer.terms': 'شرائط و ضوابط', 'footer.toolDescriptions': 'ٹولز کی تفصیل', 'footer.disclaimer': 'وضاحت' },
  ar: { 'home.introTitle': 'ما هو FreeToolsPro؟', 'home.introText': 'FreeToolsPro مجموعة من أكثر من 100 أداة مجانية للصور وملفات PDF والفيديو والصوت والحسابات والتعليم والنصوص والتصميم والمستندات والمطورين والمهام اليومية. تعمل كل أداة بالكامل في متصفحك، لذا لا تغادر ملفاتك جهازك أبداً - بلا رفع وبلا تسجيل وبلا علامات مائية.', 'home.whyPrivateT': 'خاصة 100%', 'home.whyPrivateD': 'تُعالج الملفات على جهازك ولا تُرفع إلى أي خادم.', 'home.whyFastT': 'سريعة ومجانية', 'home.whyFastD': 'بلا حساب وبلا دفع وبلا انتظار - النتائج فورية.', 'home.whyMobileT': 'تعمل في كل مكان', 'home.whyMobileD': 'مصممة للهواتف والأجهزة اللوحية ومتصفحات الحاسوب.', 'footer.privacyPolicy': 'سياسة الخصوصية', 'footer.aboutUs': 'من نحن', 'footer.contactUs': 'اتصل بنا', 'footer.terms': 'شروط الخدمة', 'footer.toolDescriptions': 'أوصاف الأدوات', 'footer.disclaimer': 'إخلاء المسؤولية' },
};
Object.keys(HOME_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], HOME_I18N[l]); });

/* Category labels for the 10-category layout (merged into the dictionaries). */
const CAT_I18N = {
  en: { 'find.mediaTools': 'Video & Audio', 'find.mediaToolsSub': 'Record, edit & convert', 'find.financeTools': 'Finance & Business', 'find.financeToolsSub': 'Money & calculators', 'find.eduTools': 'Student & Education', 'find.eduToolsSub': 'School & study', 'find.designTools': 'Design & Social Media', 'find.designToolsSub': 'Create & share', 'find.docsTools': 'Documents & Office', 'find.docsToolsSub': 'Files & paperwork', 'find.textCalc': 'Text & Writing', 'find.dev': 'Developer & SEO' },
  hi: { 'find.mediaTools': 'वीडियो और ऑडियो', 'find.mediaToolsSub': 'रिकॉर्ड, एडिट और कन्वर्ट', 'find.financeTools': 'फ़ाइनेंस और बिज़नेस', 'find.financeToolsSub': 'पैसे और कैलकुलेटर', 'find.eduTools': 'छात्र और शिक्षा', 'find.eduToolsSub': 'स्कूल और पढ़ाई', 'find.designTools': 'डिज़ाइन और सोशल मीडिया', 'find.designToolsSub': 'क्रिएट और शेयर', 'find.docsTools': 'डाक्यूमेंट्स और ऑफ़िस', 'find.docsToolsSub': 'फ़ाइलें और दस्तावेज़', 'find.textCalc': 'टेक्स्ट और लेखन', 'find.dev': 'डेवलपर और SEO' },
  ur: { 'find.mediaTools': 'ویڈیو اور آڈیو', 'find.mediaToolsSub': 'ریکارڈ، ایڈٹ اور کنورٹ', 'find.financeTools': 'فنانس اور بزنس', 'find.financeToolsSub': 'پیسے اور کیلکولیٹر', 'find.eduTools': 'طالب علم اور تعلیم', 'find.eduToolsSub': 'اسکول اور پڑھائی', 'find.designTools': 'ڈیزائن اور سوشل میڈیا', 'find.designToolsSub': 'بنائیں اور شیئر کریں', 'find.docsTools': 'دستاویزات اور آفس', 'find.docsToolsSub': 'فائلیں اور دستاویزات', 'find.textCalc': 'متن اور تحریر', 'find.dev': 'ڈویلپر اور SEO' },
  ar: { 'find.mediaTools': 'الفيديو والصوت', 'find.mediaToolsSub': 'تسجيل وتحرير وتحويل', 'find.financeTools': 'المالية والأعمال', 'find.financeToolsSub': 'المال والحاسبات', 'find.eduTools': 'الطلاب والتعليم', 'find.eduToolsSub': 'المدرسة والدراسة', 'find.designTools': 'التصميم والتواصل الاجتماعي', 'find.designToolsSub': 'أنشئ وشارك', 'find.docsTools': 'المستندات والمكتب', 'find.docsToolsSub': 'الملفات والوثائق', 'find.textCalc': 'النص والكتابة', 'find.dev': 'المطور وSEO' },
};
Object.keys(CAT_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], CAT_I18N[l]); });

/* Canonical Title Case names for every tool. */
const TOOL_DISPLAY_NAMES = {
  'converter': 'Image Format Converter',
  'compressor': 'Smart Image Compressor',
  'compress-kb': 'Exact Target KB Compressor',
  'resizer': 'Image Resizer',
  'cropper': 'Image Cropper',
  'bg-remove': 'Background Remover',
  'upscaler': 'Image Upscaler',
  'filters': 'Image Filters',
  'flip-rotate': 'Flip & Rotate Image',
  'collage': 'Collage Maker',
  'redact': 'Image Redact / Blur',
  'batch-watermark': 'Batch Watermark',
  'image-color-replacement': 'Image Color Replacement',
  'image-dpi-changer': 'Image DPI Changer',
  'aspect-dpi': 'Aspect Ratio & DPI Calculator',
  'svg-to-png': 'SVG to PNG',
  'webp-to-png': 'WebP to PNG',
  'heic-to-jpg': 'HEIC to JPG',
  'vector-trace': 'Vector Tracer',
  'base64-color': 'Image to Base64',
  'image-to-excel': 'Image to Excel',
  'exif-viewer': 'EXIF & Metadata Editor',
  'passport-sheet': 'Passport Photo Sheet',
  'exam-photo': 'Exam Photo Resizer',
  'photo-name-date': 'Photo with Name & Date',
  'image-to-pdf': 'Images to PDF',
  'merge-pdf': 'Merge PDF',
  'split-pdf': 'Split / PDF to Image',
  'pdf-compress': 'PDF Compressor',
  'pdf-organize': 'Rotate & Reorder PDF Pages',
  'pdf-watermark': 'PDF Watermark & Page Numbers',
  'pdf-password': 'Protect / Unlock PDF',
  'pdf-meta': 'PDF Metadata Editor',
  'pdf-reverse': 'Reverse PDF Pages',
  'pdf-to-grayscale': 'PDF to Grayscale',
  'pdf-redact': 'PDF Redact',
  'pdf-annotate': 'PDF Annotate',
  'pdf-compare': 'PDF Compare',
  'pdf-bates': 'PDF Bates Numbering',
  'table-csv': 'PDF Table to CSV',
  'ocr': 'OCR (Image to Text)',
  'screen-recorder': 'Screen & Camera Recorder',
  'video-compress': 'Video Compressor',
  'voice-recorder': 'Voice Recorder',
  'audio-cut': 'Audio Cutter',
  'tts': 'Text to Speech (TTS)',
  'stt': 'Speech to Text (STT)',
  'emi-calculator': 'EMI Calculator',
  'gst-calculator': 'GST Calculator',
  'sip-calculator': 'SIP Calculator',
  'compound-interest': 'Compound Interest Calculator',
  'loan-payoff': 'Loan Payoff Calculator',
  'percent-calculator': 'Percentage Calculator',
  'discount': 'Discount Calculator',
  'profit-margin': 'Profit Margin Calculator',
  'break-even': 'Break-Even Calculator',
  'markup': 'Markup Calculator',
  'salary': 'Salary Calculator',
  'overtime-pay': 'Overtime Pay Calculator',
  'freelance-hourly-rate': 'Freelance Hourly Rate Calculator',
  'electricity-bill': 'Electricity Bill Calculator',
  'tip-split': 'Tip Split Calculator',
  'cgpa-to-percent': 'CGPA to Percentage',
  'gpa-calculator': 'GPA Calculator',
  'marks-percentage': 'Marks Percentage Calculator',
  'exam-grade-calculator': 'Exam Grade Calculator',
  'attendance-calculator': 'Attendance Calculator',
  'study-hours-calculator': 'Study Hours Calculator',
  'final-exam-marks': 'Final Exam Marks Calculator',
  'class-rank-calculator': 'Class Rank Calculator',
  'word-counter': 'Word & Character Counter',
  'case-converter': 'Case Converter & Text Cleaner',
  'text-diff': 'Text Difference Checker',
  'duplicate-text-finder': 'Duplicate Text Finder',
  'line-break-remover': 'Line Break Remover',
  'reading-time-calculator': 'Reading Time Calculator',
  'word-frequency-counter': 'Word Frequency Counter',
  'list-cleaner': 'List Cleaner',
  'fancy-text': 'Fancy Text Generator',
  'lorem': 'Lorem Ipsum Generator',
  'num-words': 'Number to Words',
  'typing-test': 'Typing Speed Test',
  'notepad': 'Online Notepad',
  'markdown-pdf': 'Markdown Editor',
  'base64-morse': 'Base64 & Morse Converter',
  'device-mockup': 'Device Mockup Generator',
  'quote-card': 'Quote Card Maker',
  'meme-generator': 'Meme Generator',
  'circle-dp': 'Circle DP Maker',
  'palette-extractor': 'Color Palette Generator',
  'color-picker': 'Color Picker',
  'favicon': 'Favicon Generator',
  'reels-safe-zone': 'Reels Safe Zone Checker',
  'youtube-thumbnail-resizer': 'YouTube Thumbnail Resizer',
  'social-media-image-size-checker': 'Social Media Image Size Checker',
  'instagram-caption-formatter': 'Instagram Caption Formatter',
  'hashtag-counter': 'Hashtag Counter',
  'whatsapp-direct': 'WhatsApp Direct Link',
  'resume': 'Resume Builder',
  'biodata-maker': 'Biodata Maker',
  'invoice-generator': 'Invoice Generator',
  'agreement-generator': 'Agreement Generator',
  'signature-pad': 'Digital Signature Pad',
  'qr-generator': 'QR Code Generator',
  'bulk-codes': 'Bulk QR & Barcode Generator',
  'json-tools': 'JSON / CSV Converter',
  'xml-formatter': 'XML Formatter',
  'sql-formatter': 'SQL Formatter',
  'code-format': 'Code Formatter',
  'html-entity-encoder': 'HTML Entity Encoder',
  'regex-tester': 'Regex Tester',
  'jwt-hash': 'JWT & Hash Generator',
  'css-gen': 'CSS Generator',
  'schema-gen': 'Schema Markup Generator',
  'cron-generator': 'Cron Expression Generator',
  'unix-timestamp': 'Unix Timestamp Converter',
  'url-encoder': 'URL Encoder & UTM Builder',
  'password-generator': 'Strong Password Generator',
  'dns-lookup': 'DNS Lookup',
  'ip-lookup': 'IP Lookup',
  'user-agent-parser': 'User Agent Parser',
  'robots-txt-generator': 'Robots.txt Generator',
  'htaccess-generator': '.htaccess Generator',
  'land-converter': 'Land Unit Converter',
  'construction-calc': 'Construction Calculator',
  'gold-calc': 'Gold Price Calculator',
  'age-date': 'Age & Date Difference Calculator',
  'calendar-converter': 'Calendar Converter',
  'time-tools': 'Stopwatch / Timer & World Clock',
  'time-zone-meeting-planner': 'Time Zone Meeting Planner',
  'unit-converter': 'All-in-One Unit Converter',
  'bmi': 'BMI Calculator',
};
function applyToolDisplayNames() {
  // Re-apply after every tools-*.js dictionary merge so late files cannot
  // restore an old category label.
  Object.keys(CAT_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], CAT_I18N[l]); });
  document.querySelectorAll('.tab-btn[data-route]').forEach((b) => {
    const name = TOOL_DISPLAY_NAMES[b.dataset.route];
    const label = b.querySelector('[data-i18n]');
    const key = label && label.dataset.i18n;
    if (!name || !key) return;
    Object.keys(I18N).forEach((l) => {
      const cur = I18N[l][key];
      // Keep real translations; replace raw slugs/missing values.
      if (!cur || /^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(cur)) I18N[l][key] = name;
    });
    I18N.en[key] = name;
  });
}

/* ==========================================================================
   2. GENERIC HELPERS
   ========================================================================== */

/** Human-readable byte size. */
function fmtBytes(b) {
  if (b === null || b === undefined) return '—';
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
  return (b / (1024 * 1024)).toFixed(2) + ' MB';
}

const uid = () => Math.random().toString(36).slice(2, 10);
const baseOf = (n) => String(n).replace(/\.[^.]+$/, '');
const extOf = (n) => (String(n).split('.').pop() || '').toLowerCase();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Trigger a browser download from a Blob (no server involved). */
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** Decode a File into an HTMLImageElement (browser applies EXIF orientation). */
function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Image decode failed')); };
    img.src = url;
  });
}

/** Canvas -> Blob promise. `type` is a mime string, `quality` is 0..1. */
function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Encoding failed'))), type, quality);
  });
}

/** Create a canvas, optionally painting a solid background (needed for JPG). */
function makeCanvas(w, h, bg) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  if (bg) { const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); }
  return c;
}

/** Compute the source rectangle mapping for cover/contain/stretch fitting. */
function fitRect(sw, sh, dw, dh, mode) {
  if (mode === 'stretch') return { x: 0, y: 0, w: dw, h: dh };
  const scale = mode === 'cover' ? Math.max(dw / sw, dh / sh) : Math.min(dw / sw, dh / sh);
  const w = sw * scale, h = sh * scale;
  return { x: (dw - w) / 2, y: (dh - h) / 2, w, h };
}

/** Convert a File into bytes pdf-lib can embed (PNG kept as PNG, others -> JPG). */
async function imageEmbedInput(file) {
  if (file.type === 'image/png') {
    const img = await loadImageFromFile(file);
    const bytes = new Uint8Array(await file.arrayBuffer());
    return { bytes, type: 'png', width: img.naturalWidth, height: img.naturalHeight };
  }
  const img = await loadImageFromFile(file);
  const c = makeCanvas(img.naturalWidth, img.naturalHeight, '#ffffff');
  c.getContext('2d').drawImage(img, 0, 0);
  const blob = await canvasToBlob(c, 'image/jpeg', 0.92);
  return { bytes: new Uint8Array(await blob.arrayBuffer()), type: 'jpg', width: img.naturalWidth, height: img.naturalHeight };
}

/** Parse "1-3,5,8-10" into sorted zero-based page indices. Blank = all pages. */
function parsePageRange(str, total) {
  if (!str || !str.trim()) return Array.from({ length: total }, (_, i) => i);
  const out = new Set();
  str.split(',').map((s) => s.trim()).filter(Boolean).forEach((part) => {
    if (part.includes('-')) {
      const [a, b] = part.split('-').map((s) => parseInt(s, 10));
      if (!isNaN(a) && !isNaN(b)) {
        const lo = Math.max(1, Math.min(a, b)), hi = Math.min(total, Math.max(a, b));
        for (let i = lo; i <= hi; i++) out.add(i - 1);
      }
    } else {
      const n = parseInt(part, 10);
      if (!isNaN(n) && n >= 1 && n <= total) out.add(n - 1);
    }
  });
  return [...out].sort((a, b) => a - b);
}

/** Lightweight toast notification. */
function toast(message, kind = 'info') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast ' + (kind === 'ok' ? 'ok' : kind === 'err' ? 'err' : 'info');
  const icon = kind === 'ok' ? 'circle-check' : kind === 'err' ? 'circle-alert' : 'info';
  el.innerHTML = '<i data-lucide="' + icon + '"></i><span></span>';
  el.querySelector('span').textContent = message;
  root.appendChild(el);
  if (window.lucide) lucide.createIcons();
  setTimeout(() => {
    el.style.transition = 'opacity .25s, transform .25s';
    el.style.opacity = '0'; el.style.transform = 'translateY(6px)';
    setTimeout(() => el.remove(), 260);
  }, 3400);
}

/** Load a script tag (used only for local library fallback). */
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });
}

/** Ensure all required libraries exist; fall back to bundled local copies. */
async function ensureLibraries() {
  const localPdfjs = !window.pdfjsLib;
  const fallbacks = [
    ['PDFLib', 'vendor/pdf-lib.min.js'],
    ['pdfjsLib', 'vendor/pdf.min.js'],
    ['JSZip', 'vendor/jszip.min.js'],
    ['lucide', 'vendor/lucide.min.js'],
  ];
  for (const [global, path] of fallbacks) {
    if (!window[global]) {
      try { await loadScript(path); }
      catch (e) { console.warn('FreeToolsPro: failed to load fallback', path); }
    }
  }
  if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = localPdfjs
      ? 'vendor/pdf.worker.min.js'
      : 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }
  if (!window.PDFLib || !window.pdfjsLib || !window.JSZip) {
    toast(t('error.libs'), 'err');
  }
}

/* ---- Icon rescan throttle: lucide scans the whole document per call, so
   coalesce repeated requests into one animation frame and skip when idle. */
let _iconPending = false;
function refreshIcons() {
  if (_iconPending || !window.lucide) return;
  _iconPending = true;
  const run = () => {
    _iconPending = false;
    if (!window.lucide) return;
    if (document.querySelector('i[data-lucide]')) window.lucide.createIcons();
  };
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run); else run();
}

/* ==========================================================================
   3. ToolApp FRAMEWORK
   Handles drag & drop, the file queue, reordering, statuses, progress and
   rendering results. Each tool supplies its own `process()` function.
   ========================================================================== */
class ToolApp {
  constructor(cfg) {
    this.cfg = cfg;
    this.root = document.getElementById('panel-' + cfg.id);
    this.items = [];
    this.results = [];
    this.busy = false;
    this.zone = this.root.querySelector('[data-dropzone]');
    this.fileInput = this.zone ? this.zone.querySelector('input[type=file]') : null;
    this.listEl = this.root.querySelector('[data-filelist]');
    this.outEl = this.root.querySelector('[data-output]');
    this.prog = this.root.querySelector('[data-progress]');
    this.pbar = this.root.querySelector('[data-pbar]');
    this.ptext = this.root.querySelector('[data-ptext]');
    this.processBtn = this.root.querySelector('[data-process]');
    this.zipBtn = this.root.querySelector('[data-zip]');
    this.clearBtn = this.root.querySelector('[data-clear]');
    this.custom = this.root.querySelector('[data-custom]');
    this.bind();
  }

  /* ---- DOM lookups ---- */
  opt(name) { return this.root.querySelector('[data-opt="' + name + '"]'); }
  val(name) { const el = this.opt(name); return el ? (el.type === 'checkbox' ? el.checked : el.value) : ''; }
  segValue(name) {
    const seg = this.root.querySelector('[data-seg="' + name + '"]');
    const b = seg && seg.querySelector('.seg-btn.active');
    return b ? b.dataset.value : '';
  }

  /* ---- Event wiring ---- */
  bind() {
    const z = this.zone;
    // No programmatic .click() here: the drop zone is a <label> and its input
    // is visually hidden but rendered, so taps open the picker natively.
    if (this.fileInput) {
      this.fileInput.addEventListener('change', () => {
        this.addFiles(this.fileInput.files);
        this.fileInput.value = '';
      });
    }
    if (z) {
      ['dragenter', 'dragover'].forEach((ev) => z.addEventListener(ev, (e) => {
        e.preventDefault(); e.stopPropagation(); z.classList.add('dragover');
      }));
      ['dragleave', 'drop'].forEach((ev) => z.addEventListener(ev, (e) => {
        e.preventDefault(); e.stopPropagation(); z.classList.remove('dragover');
      }));
      z.addEventListener('drop', (e) => this.addFiles(e.dataTransfer.files));
    }

    this.processBtn.addEventListener('click', () => this.run());
    this.clearBtn.addEventListener('click', () => this.clear());
    if (this.zipBtn) this.zipBtn.addEventListener('click', () => this.downloadZip());

    // Segmented buttons: toggle active class, then reveal matching fields.
    this.root.querySelectorAll('[data-seg]').forEach((seg) => {
      seg.addEventListener('click', (e) => {
        const b = e.target.closest('.seg-btn');
        if (!b) return;
        seg.querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        this.syncSegments();
      });
    });

    // Live slider value labels.
    this.root.querySelectorAll('input[type=range]').forEach((r) => {
      const label = this.root.querySelector('[data-val="' + r.dataset.opt + '"]');
      const plain = ['pwLen', 'mkPad', 'mkRadius', 'mkShadow', 'sigX', 'sigY', 'sigWidth'];
      const suffix = r.dataset.opt === 'bwRot' ? '°' : (plain.includes(r.dataset.opt) ? '' : '%');
      const update = () => { if (label) label.textContent = r.value + suffix; };
      r.addEventListener('input', update); update();
    });

    // Resizer: keep aspect ratio when width changes and lock is on.
    if (this.cfg.id === 'resizer') {
      const w = this.opt('width'), h = this.opt('height'), lock = this.opt('lock');
      w.addEventListener('input', () => {
        if (!lock.checked || !this.items.length || !this.items[0].dims) return;
        const d = this.items[0].dims;
        h.value = Math.max(1, Math.round(+w.value * (d.h / d.w)));
      });
    }
  }

  /** Reveal/hide fields according to the active segmented button values. */
  syncSegments() {
    const active = new Set([...this.root.querySelectorAll('[data-seg] .seg-btn.active')].map((b) => b.dataset.value));
    this.root.querySelectorAll('[data-show]').forEach((el) => { el.hidden = !active.has(el.dataset.show); });
    if (this.cfg.id === 'split-pdf' && this.zipBtn) {
      this.zipBtn.hidden = this.segValue('splitMode') !== 'images';
    }
    this.updateButtons();
  }

  /* ---- File queue ---- */
  addFiles(fileList) {
    const files = [...fileList];
    if (!files.length || this.busy) return;

    if (this.cfg.max === 1) this.items.forEach((it) => this.revokeItem(it));
    if (this.cfg.max === 1) this.items = [];

    const accepted = files.filter((f) => !this.cfg.accept || this.cfg.accept(f));
    const rejected = files.length - accepted.length;
    if (rejected) toast(t('error.unsupported') + ' (' + rejected + ')', 'err');

    const room = this.cfg.max - this.items.length;
    if (room <= 0) { toast(t('error.tooMany'), 'err'); return; }
    const take = accepted.slice(0, room);
    if (accepted.length > room) toast(t('error.tooMany'), 'err');

    take.forEach((f) => {
      const item = { id: uid(), file: f, status: 'queued', dims: null, thumb: null, error: null };
      this.items.push(item);
      // Decode one file at a time: decoding many large images in parallel can
      // exhaust memory and freeze low-end phones.
      this._thumbChain = (this._thumbChain || Promise.resolve())
        .then(() => this.prepareThumb(item)).catch(() => {});
    });
    this.renderList();
  }

  /** Preload image files for dimensions + thumbnail (also warms the decoder). */
  async prepareThumb(item) {
    if (this.cfg.thumbType !== 'image') return;
    try {
      const img = await loadImageFromFile(item.file);
      item.dims = { w: img.naturalWidth, h: img.naturalHeight };
      item.thumb = URL.createObjectURL(item.file);
    } catch (e) {
      item.status = 'error'; item.error = t('error.generic');
    }
    this.renderList();
  }

  revokeItem(item) { if (item.thumb) URL.revokeObjectURL(item.thumb); }
  revokeResults() { this.results.forEach((r) => { if (r._url) URL.revokeObjectURL(r._url); }); }

  remove(id) {
    if (this.busy) return;
    const i = this.items.findIndex((x) => x.id === id);
    if (i < 0) return;
    this.revokeItem(this.items[i]);
    this.items.splice(i, 1);
    this.renderList();
  }

  move(id, dir) {
    if (this.busy || !this.cfg.reorder) return;
    const i = this.items.findIndex((x) => x.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= this.items.length) return;
    [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
    this.renderList();
  }

  clear() {
    if (this.busy) return;
    this.items.forEach((it) => this.revokeItem(it));
    this.items = [];
    this.revokeResults();
    this.results = [];
    this.prog.hidden = true;
    this.renderList();
    this.renderOutput();
  }

  /* ---- Rendering ---- */
  rowMeta(it) {
    return (it.dims ? it.dims.w + '×' + it.dims.h + ' · ' : '') + fmtBytes(it.file.size)
      + (it.error ? ' · <span style="color:var(--danger)">' + esc(it.error) + '</span>' : '');
  }

  renderList(force) {
    const list = this.listEl;
    // Fast path: same rows in the same order -> update status/meta in place
    // instead of rebuilding the whole list (big win while batch jobs run).
    const sameShape = !force && list.children.length === this.items.length
      && this.items.every((it, idx) => list.children[idx].dataset.id === it.id);
    if (sameShape && this.items.length) {
      this.items.forEach((it, idx) => {
        const row = list.children[idx];
        const st = row.querySelector('.file-status');
        if (st) {
          const cls = { queued: 'st-queued', working: 'st-working', done: 'st-done', error: 'st-error' }[it.status] || 'st-queued';
          st.className = 'file-status ' + cls;
          st.textContent = t('status.' + it.status);
        }
        const meta = row.querySelector('.file-meta');
        if (meta) meta.innerHTML = this.rowMeta(it);
      });
      this.updateButtons();
      return;
    }
    list.innerHTML = '';
    this.items.forEach((it, idx) => {
      const row = document.createElement('div');
      row.className = 'file-row' + (this.cfg.reorder ? ' reorderable' : '');
      row.dataset.id = it.id;
      if (this.cfg.reorder) { row.draggable = true; row.dataset.index = String(idx); }

      const thumb = it.thumb
        ? '<img class="file-thumb" src="' + it.thumb + '" alt="">'
        : '<span class="file-thumb"><i data-lucide="file-text"></i></span>';
      const meta = this.rowMeta(it);
      const stClass = { queued: 'st-queued', working: 'st-working', done: 'st-done', error: 'st-error' }[it.status] || 'st-queued';

      const controls = [];
      if (this.cfg.reorder) {
        controls.push('<button class="row-btn" data-move="' + idx + '" data-dir="-1" ' + (idx === 0 ? 'disabled' : '') + ' title="' + t('common.up') + '"><i data-lucide="chevron-up"></i></button>');
        controls.push('<button class="row-btn" data-move="' + idx + '" data-dir="1" ' + (idx === this.items.length - 1 ? 'disabled' : '') + ' title="' + t('common.down') + '"><i data-lucide="chevron-down"></i></button>');
      }
      controls.push('<button class="row-btn danger" data-remove="' + idx + '" title="' + t('common.remove') + '"><i data-lucide="x"></i></button>');

      row.innerHTML = thumb
        + '<div class="file-info"><div class="file-name" title="' + esc(it.file.name) + '">' + esc(it.file.name) + '</div>'
        + '<div class="file-meta">' + meta + '</div></div>'
        + '<span class="file-status ' + stClass + '">' + t('status.' + it.status) + '</span>'
        + controls.join('');
      list.appendChild(row);
    });

    // Row buttons
    list.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => this.remove(this.items[+b.dataset.remove].id)));
    list.querySelectorAll('[data-move]').forEach((b) => b.addEventListener('click', () => this.move(this.items[+b.dataset.move].id, +b.dataset.dir)));

    // Drag-to-reorder (HTML5 DnD, pointer-friendly fallback is the arrow buttons).
    if (this.cfg.reorder) {
      let dragging = null;
      list.querySelectorAll('.file-row').forEach((row) => {
        row.addEventListener('dragstart', () => { dragging = row; row.classList.add('dragging'); });
        row.addEventListener('dragend', () => { row.classList.remove('dragging'); dragging = null; });
        row.addEventListener('dragover', (e) => { e.preventDefault(); row.classList.add('drag-over'); });
        row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
        row.addEventListener('drop', (e) => {
          e.preventDefault(); row.classList.remove('drag-over');
          if (!dragging || dragging === row) return;
          const from = +dragging.dataset.index, to = +row.dataset.index;
          const [moved] = this.items.splice(from, 1);
          this.items.splice(to, 0, moved);
          this.renderList();
        });
      });
    }
    refreshIcons();
    this.updateButtons();
  }

  renderOutput() {
    const out = this.outEl;
    out.innerHTML = '';
    if (!this.results.length) {
      out.innerHTML = '<div class="output-empty"><i data-lucide="sparkles" class="h-5 w-5"></i><span>' + t('out.empty') + '</span></div>';
    } else {
      const head = document.createElement('div');
      head.className = 'output-head';
      head.innerHTML = '<h3>' + t('out.title') + ' (' + this.results.length + ')</h3>';
      const grid = document.createElement('div');
      grid.className = 'result-grid';
      this.results.forEach((r) => {
        const card = document.createElement('div');
        card.className = 'result-card';
        const thumb = r.image
          ? (r._url ? '<img class="result-thumb" src="' + r._url + '" alt="">' : '<span class="result-thumb"><i data-lucide="image"></i></span>')
          : '<span class="result-thumb"><i data-lucide="file-text"></i></span>';
        card.innerHTML = thumb
          + '<div class="result-body"><div class="result-name" title="' + esc(r.name) + '">' + esc(r.name) + '</div>'
          + '<div class="result-meta">' + r.meta + '</div></div>'
          + '<button class="result-dl" title="' + t('common.download') + '"><i data-lucide="download"></i></button>';
        card.querySelector('.result-dl').addEventListener('click', () => downloadBlob(r.blob, r.name));
        grid.appendChild(card);
      });
      out.append(head, grid);
    }
    if (window.lucide) lucide.createIcons();
    this.updateButtons();
  }

  setProgress(done, total) {
    this.prog.hidden = false;
    this.pbar.style.width = (total ? Math.round((done / total) * 100) : 0) + '%';
    this.ptext.textContent = done + ' / ' + total;
  }

  updateButtons() {
    this.processBtn.disabled = this.busy;
    this.clearBtn.disabled = this.busy;
    if (this.zipBtn) this.zipBtn.disabled = this.busy || !this.results.length;
  }

  /* ---- Run / download ---- */
  async run() {
    if (this.busy) return;
    if (!this.items.length) { toast(t('error.noFiles'), 'err'); return; }
    this.busy = true;
    this.results = [];
    this.revokeResults();
    this.renderOutput();
    this.updateButtons();
    this.setProgress(0, this.items.length);
    try {
      const results = await this.cfg.process(this, this.items);
      this.results = (results || []).filter(Boolean);
      this.results.forEach((r) => { if (r.image && r.blob) r._url = URL.createObjectURL(r.blob); });
      this.renderOutput();
      toast(t('toast.done') + ' (' + this.results.length + ')', 'ok');
    } catch (e) {
      console.error('[FreeToolsPro]', e);
      toast(t('error.generic') + ': ' + (e && e.message ? e.message : ''), 'err');
    } finally {
      this.busy = false;
      this.prog.hidden = true;
      this.renderList();
      this.updateButtons();
    }
  }

  async downloadZip() {
    if (!window.JSZip || !this.results.length) return;
    toast(t('toast.zipping'), 'info');
    try {
      const zip = new JSZip();
      const used = new Set();
      this.results.forEach((r) => {
        let name = r.name, i = 1;
        while (used.has(name)) { name = baseOf(r.name) + '-' + (i++) + '.' + extOf(r.name); }
        used.add(name);
        zip.file(name, r.blob);
      });
      const blob = await zip.generateAsync({ type: 'blob' });
      downloadBlob(blob, this.cfg.id + '-results.zip');
      toast(t('toast.zipDone'), 'ok');
    } catch (e) {
      console.error('[FreeToolsPro zip]', e);
      toast(t('error.generic'), 'err');
    }
  }
}

/* ==========================================================================
   4. THE SIX PROCESS FUNCTIONS
   Each returns an array of result objects: { blob, name, meta, image }.
   `meta` is trusted HTML generated from numbers, not user file names.
   ========================================================================== */

const isImage = (f) => /^image\//.test(f.type) || /\.(jpe?g|png|bmp|webp|gif)$/i.test(f.name);
const isPdf = (f) => /pdf/i.test(f.type) || /\.pdf$/i.test(f.name);

/** 1 — Image format converter (WebP / PNG / JPG) with quality slider. */
async function procConverter(tool, items) {
  const fmt = tool.val('format');
  const q = +tool.val('quality') / 100;
  const mime = { webp: 'image/webp', png: 'image/png', jpeg: 'image/jpeg' }[fmt];
  const ext = { webp: 'webp', png: 'png', jpeg: 'jpg' }[fmt];
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    try {
      it.status = 'working'; tool.renderList(); tool.setProgress(i, items.length);
      const img = await loadImageFromFile(it.file);
      const c = makeCanvas(img.naturalWidth, img.naturalHeight, fmt === 'jpeg' ? '#ffffff' : null);
      c.getContext('2d').drawImage(img, 0, 0);
      const blob = await canvasToBlob(c, mime, q);
      const pct = it.file.size > 0 ? Math.round((1 - blob.size / it.file.size) * 100) : 0;
      const save = pct > 0 ? ' · <span class="save">' + pct + '% ' + t('out.saved') + '</span>' : '';
      out.push({ blob, name: baseOf(it.file.name) + '.' + ext, image: true,
        meta: fmtBytes(it.file.size) + ' → ' + fmtBytes(blob.size) + save });
      it.status = 'done';
    } catch (e) { it.status = 'error'; it.error = e.message || t('error.generic'); }
    tool.renderList();
  }
  tool.setProgress(items.length, items.length);
  return out;
}

/** 2 — Smart compressor: by quality, or iterative tuning toward a KB target. */
async function procCompressor(tool, items) {
  const mode = tool.segValue('mode');
  const quality = +tool.val('cquality') / 100;
  const targetKB = +tool.val('target') || 200;
  const maxW = +tool.val('maxWidth') || 0;
  const out = [];

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    try {
      it.status = 'working'; tool.renderList(); tool.setProgress(i, items.length);
      const img = await loadImageFromFile(it.file);
      let W = img.naturalWidth, H = img.naturalHeight;
      if (maxW > 0 && W > maxW) { H = Math.max(1, Math.round(H * maxW / W)); W = maxW; }

      let blob = null;
      if (mode === 'quality') {
        const c = makeCanvas(W, H, '#ffffff');
        c.getContext('2d').drawImage(img, 0, 0, W, H);
        blob = await canvasToBlob(c, 'image/jpeg', quality);
      } else {
        // Iteratively reduce quality, then scale, until under the target size.
        let scale = 1, q = 0.92;
        for (let iter = 0; iter < 30; iter++) {
          const w = Math.max(1, Math.round(W * scale)), h = Math.max(1, Math.round(H * scale));
          const c = makeCanvas(w, h, '#ffffff');
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          blob = await canvasToBlob(c, 'image/jpeg', q);
          if (blob.size <= targetKB * 1024 || (q <= 0.12 && scale <= 0.34)) break;
          if (q > 0.12) q = Math.max(0.12, q - 0.08);
          else scale = Math.max(0.34, scale * 0.86);
        }
      }
      const pct = it.file.size > 0 ? Math.round((1 - blob.size / it.file.size) * 100) : 0;
      const save = pct > 0 ? ' · <span class="save">' + pct + '% ' + t('out.saved') + '</span>' : '';
      out.push({ blob, name: baseOf(it.file.name) + '-min.jpg', image: true,
        meta: fmtBytes(it.file.size) + ' → ' + fmtBytes(blob.size) + save });
      it.status = 'done';
    } catch (e) { it.status = 'error'; it.error = e.message || t('error.generic'); }
    tool.renderList();
  }
  tool.setProgress(items.length, items.length);
  return out;
}

/** 3 — Resizer + automatic EXIF/GPS stripping via canvas redraw. */
async function procResizer(tool, items) {
  const sizeMode = tool.segValue('sizeMode');
  const fit = tool.val('fit');
  let dw, dh;
  if (sizeMode === 'preset') {
    const parts = tool.val('preset').split('x').map(Number);
    dw = parts[0]; dh = parts[1];
  } else {
    dw = +tool.val('width') || 1280;
    dh = +tool.val('height') || 720;
    if (tool.val('lock') && items[0] && items[0].dims) {
      const d = items[0].dims;
      dh = Math.max(1, Math.round(dw * (d.h / d.w)));
    }
  }
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    try {
      it.status = 'working'; tool.renderList(); tool.setProgress(i, items.length);
      const img = await loadImageFromFile(it.file);
      const original = img.naturalWidth + '×' + img.naturalHeight;
      const c = makeCanvas(dw, dh, fit === 'contain' ? '#ffffff' : null);
      const r = fitRect(img.naturalWidth, img.naturalHeight, dw, dh, fit);
      c.getContext('2d').drawImage(img, r.x, r.y, r.w, r.h);
      const png = it.file.type === 'image/png';
      const blob = await canvasToBlob(c, png ? 'image/png' : 'image/jpeg', 0.92);
      out.push({ blob, name: baseOf(it.file.name) + '-' + dw + 'x' + dh + '.' + (png ? 'png' : 'jpg'), image: true,
        meta: original + ' → ' + dw + '×' + dh + ' · ' + t('out.stripped') });
      it.status = 'done';
    } catch (e) { it.status = 'error'; it.error = e.message || t('error.generic'); }
    tool.renderList();
  }
  tool.setProgress(items.length, items.length);
  return out;
}

/** 4 — Images to PDF using pdf-lib (A4 fit or page-per-image). */
async function procImagesToPdf(tool, items) {
  if (!window.PDFLib) throw new Error(t('error.pdfLibs'));
  const doc = await PDFLib.PDFDocument.create();
  const pageSize = tool.val('pageSize');
  const margin = (+tool.val('margin') || 0) * 72 / 25.4; // mm -> points

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    try {
      it.status = 'working'; tool.renderList(); tool.setProgress(i, items.length);
      const input = await imageEmbedInput(it.file);
      const image = input.type === 'png' ? await doc.embedPng(input.bytes) : await doc.embedJpg(input.bytes);
      if (pageSize === 'fit') {
        const page = doc.addPage([input.width + 2 * margin, input.height + 2 * margin]);
        page.drawImage(image, { x: margin, y: margin, width: input.width, height: input.height });
      } else {
        const PW = 595.28, PH = 841.89; // A4 in points
        const page = doc.addPage([PW, PH]);
        const scale = Math.min((PW - 2 * margin) / input.width, (PH - 2 * margin) / input.height);
        const w = input.width * scale, h = input.height * scale;
        page.drawImage(image, { x: (PW - w) / 2, y: (PH - h) / 2, width: w, height: h });
      }
      it.status = 'done';
    } catch (e) { it.status = 'error'; it.error = e.message || t('error.generic'); }
    tool.renderList();
  }
  const bytes = await doc.save();
  tool.setProgress(items.length, items.length);
  return [{ blob: new Blob([bytes], { type: 'application/pdf' }), name: 'images-to-pdf.pdf', image: false,
    meta: items.length + ' ' + t('out.pages') + ' · ' + fmtBytes(bytes.length) }];
}

/** 5 — Merge PDFs with pdf-lib, preserving the reordered list. */
async function procMergePdf(tool, items) {
  if (!window.PDFLib) throw new Error(t('error.pdfLibs'));
  const merged = await PDFLib.PDFDocument.create();
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    try {
      it.status = 'working'; tool.renderList(); tool.setProgress(i, items.length);
      const bytes = new Uint8Array(await it.file.arrayBuffer());
      const src = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
      const pages = await merged.copyPages(src, src.getPageIndices());
      pages.forEach((p) => merged.addPage(p));
      it.status = 'done';
    } catch (e) { it.status = 'error'; it.error = e.message || t('error.generic'); }
    tool.renderList();
  }
  const bytes = await merged.save();
  tool.setProgress(items.length, items.length);
  return [{ blob: new Blob([bytes], { type: 'application/pdf' }), name: 'merged.pdf', image: false,
    meta: merged.getPageCount() + ' ' + t('out.pages') + ' · ' + fmtBytes(bytes.length) }];
}

/** 6 — Extract page ranges into a PDF, or render pages to images via pdf.js. */
async function procSplitPdf(tool, items) {
  if (!window.PDFLib || !window.pdfjsLib) throw new Error(t('error.pdfLibs'));
  const file = items[0].file;
  const bytes = new Uint8Array(await file.arrayBuffer());
  const mode = tool.segValue('splitMode');

  if (mode === 'extract') {
    items[0].status = 'working'; tool.renderList(); tool.setProgress(0, 1);
    const src = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
    const indices = parsePageRange(tool.val('range'), src.getPageCount());
    if (!indices.length) throw new Error(t('error.badRange'));
    const out = await PDFLib.PDFDocument.create();
    for (let i = 0; i < indices.length; i++) {
      const [page] = await out.copyPages(src, [indices[i]]);
      out.addPage(page);
      tool.setProgress(i + 1, indices.length);
    }
    const saved = await out.save();
    items[0].status = 'done'; tool.setProgress(indices.length, indices.length);
    return [{ blob: new Blob([saved], { type: 'application/pdf' }), name: baseOf(file.name) + '-extracted.pdf', image: false,
      meta: indices.length + ' ' + t('out.pages') + ' · ' + fmtBytes(saved.length) }];
  }

  // PDF -> images
  items[0].status = 'working'; tool.renderList();
  const pdf = await window.pdfjsLib.getDocument({ data: bytes.slice() }).promise;
  const total = pdf.numPages;
  tool.setProgress(0, total);
  const fmt = tool.val('imgFormat');
  const mime = fmt === 'webp' ? 'image/webp' : 'image/jpeg';
  const ext = fmt === 'webp' ? 'webp' : 'jpg';
  const scale = +tool.val('scale') || 2;
  const out = [];
  for (let p = 1; p <= total; p++) {
    const page = await pdf.getPage(p);
    const viewport = page.getViewport({ scale });
    const c = makeCanvas(Math.floor(viewport.width), Math.floor(viewport.height), '#ffffff');
    await page.render({ canvasContext: c.getContext('2d'), viewport }).promise;
    const blob = await canvasToBlob(c, mime, 0.92);
    out.push({ blob, name: baseOf(file.name) + '-page-' + p + '.' + ext, image: true,
      meta: c.width + '×' + c.height + ' · ' + fmtBytes(blob.size) });
    tool.setProgress(p, total);
  }
  items[0].status = 'done';
  try { if (pdf.destroy) await pdf.destroy(); } catch (e) { /* already destroyed */ }
  return out;
}

/* ==========================================================================
   5. THEME / LANGUAGE / ROUTING / BOOTSTRAP
   ========================================================================== */
const ROUTES = [
  'converter', 'compressor', 'resizer', 'image-to-pdf', 'merge-pdf', 'split-pdf',
  'compress-kb', 'cropper', 'base64-color', 'exif-viewer',
  'pdf-compress', 'pdf-organize', 'pdf-watermark', 'pdf-password',
  'qr-generator', 'ocr',
  'word-counter', 'case-converter', 'text-diff', 'age-date', 'unit-converter', 'percent-calculator',
  'password-generator', 'url-encoder', 'voice-recorder', 'screen-recorder', 'time-tools',
  'device-mockup', 'quote-card', 'batch-watermark', 'palette-extractor',
  'signature-pad', 'invoice-generator', 'markdown-pdf',
  'json-tools', 'regex-tester', 'jwt-hash',
  'filters', 'flip-rotate', 'favicon', 'collage', 'redact',
  'pdf-meta', 'pdf-reverse', 'pdf-gray', 'table-csv',
  'fancy-text', 'tts', 'stt', 'lorem', 'num-words', 'bmi', 'tip-split', 'aspect-dpi',
  'css-gen', 'code-format', 'base64-morse',
  'pdf-redact', 'pdf-annotate', 'pdf-compare', 'pdf-bates',
  'bg-remove', 'upscaler', 'passport-sheet', 'vector-trace',
  'video-compress', 'audio-cut', 'resume', 'bulk-codes', 'schema-gen',
  'emi-calculator', 'gst-calculator', 'sip-calculator', 'whatsapp-direct',
  'circle-dp', 'meme-generator', 'color-picker', 'typing-test', 'notepad', 'list-cleaner',
  'exam-photo', 'photo-name-date', 'biodata-maker', 'agreement-generator', 'land-converter',
  'construction-calc', 'gold-calc', 'reels-safe-zone', 'calendar-converter',
];
// Keep the route list in sync with the tabs actually rendered. Tools added via
// tools-*.js or new markup must never become unreachable because this
// hand-maintained list was not updated.
document.querySelectorAll('.tab-btn[data-route]').forEach((b) => {
  if (!ROUTES.includes(b.dataset.route)) ROUTES.push(b.dataset.route);
});
// Drop stale entries whose tab no longer exists (removed/merged tools).
for (let i = ROUTES.length - 1; i >= 0; i--) {
  if (!document.querySelector('.tab-btn[data-route="' + ROUTES[i] + '"]')) ROUTES.splice(i, 1);
}
// Old bookmarked IDs keep working by mapping to the tool that replaced them.
const TOOL_ALIASES = { 'pdf-gray': 'pdf-to-grayscale', 'image-metadata-editor': 'exif-viewer' };
const resolveTool = (id) => TOOL_ALIASES[id] || id;
const tools = [];

/* ---- Lazy libraries: fetched only when their tool tab is first opened ----
   Local copies are tried first; CDN URLs are the fallback. */
const LAZY_LIBS = {
  qrcode: { global: 'QRCode', local: 'vendor/qrcode.min.js', cdn: 'https://cdn.jsdelivr.net/npm/qrcode@1.5.4/build/qrcode.min.js' },
  exifr: { global: 'exifr', local: 'vendor/exifr.min.js', cdn: 'https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/full.umd.js' },
  tesseract: { global: 'Tesseract', local: '', cdn: 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js' },
  encrypt: { global: 'PDFLib', local: 'vendor/pdf-lib-encrypt.min.js', cdn: '' },
  jsbarcode: { global: 'JsBarcode', local: 'vendor/jsbarcode.min.js', cdn: 'https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js' },
  imagetracer: { global: 'ImageTracer', local: '', cdn: 'https://cdn.jsdelivr.net/npm/imagetracerjs@1.2.6/imagetracer_v1.2.6.min.js' },
  lamejs: { global: 'lamejs', local: '', cdn: 'https://cdn.jsdelivr.net/npm/lamejs@1.2.0/lame.min.js' },
  jsqr: { global: 'jsQR', local: '', cdn: 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js' },
  ffmpeg: { global: 'FFmpegWASM', local: '', cdn: 'https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.10/dist/umd/ffmpeg.js' },
  ffutil: { global: 'FFmpegUtil', local: '', cdn: 'https://cdn.jsdelivr.net/npm/@ffmpeg/util@0.12.1/dist/umd/index.js' },
};
const lazyState = {};

async function loadLazy(name) {
  const spec = LAZY_LIBS[name];
  if (!spec || lazyState[name]) return true;
  if (spec.global === 'PDFLib') {
    if (window.PDFLib && window.PDFLib.PDFDocument && window.PDFLib.PDFDocument.prototype.encrypt) { lazyState.encrypt = true; return true; }
  } else if (window[spec.global]) { lazyState[name] = true; return true; }

  const sources = [spec.local, spec.cdn].filter(Boolean);
  for (const src of sources) {
    try { await loadScript(src); lazyState[name] = true; return true; }
    catch (e) { console.warn('[FreeToolsPro] lazy lib failed:', src); }
  }
  toast(t('error.generic'), 'err');
  return false;
}

/* ---- Category filter + tool search ---- */
let activeCategory = 'all';

function toolSearchText(btn) {
  // Index each tab once per language instead of re-joining 4 dictionaries per keystroke.
  if (btn._searchText !== undefined) return btn._searchText;
  const key = btn.querySelector('[data-i18n]') && btn.querySelector('[data-i18n]').dataset.i18n;
  const translations = Object.values(I18N).map((dict) => (key && dict[key]) || '').join(' ');
  btn._searchText = ((btn.dataset.search || '') + ' ' + btn.textContent + ' ' + translations).toLowerCase();
  return btn._searchText;
}

function applyFilters() {
  pageLimit = Infinity;
  const input = document.getElementById('tool-search');
  const empty = document.getElementById('finder-empty');
  const q = (input ? input.value : '').trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const catOk = activeCategory === 'all' || b.dataset.category === activeCategory;
    const searchOk = !q || toolSearchText(b).includes(q);
    const visible = catOk && searchOk;
    b.classList.toggle('filtered-out', !visible);
    if (visible) shown++;
  });
  if (empty) empty.hidden = shown > 0;
  syncToolGrid();
  if (typeof updatePageLimit === 'function') updatePageLimit();
}

/* ======================= VISIBLE TOOL CARD GRID ============================ */
const TOOL_SUB_KEYS = {
  converter: 'conv.desc', compressor: 'comp.desc', resizer: 'res.desc',
  'image-to-pdf': 'i2p.desc', 'merge-pdf': 'merge.desc', 'split-pdf': 'split.desc',
  'compress-kb': 'kb.desc', cropper: 'crop.desc', 'base64-color': 'b64.desc', 'exif-viewer': 'exif.desc',
  'pdf-compress': 'pc.desc', 'pdf-organize': 'po.desc', 'pdf-watermark': 'pw.desc', 'pdf-password': 'pp.desc',
  'qr-generator': 'qr.desc', ocr: 'ocr.desc',
  'word-counter': 'wc.desc', 'case-converter': 'cc.desc', 'text-diff': 'diff.desc',
  'age-date': 'age.desc', 'unit-converter': 'unit.desc', 'percent-calculator': 'calc.desc',
  'password-generator': 'pwgen.desc', 'url-encoder': 'url.desc', 'voice-recorder': 'rec.desc',
  'screen-recorder': 'scr.desc', 'time-tools': 'time.desc',
  'device-mockup': 'mk.desc', 'quote-card': 'quote.desc', 'batch-watermark': 'bw.desc', 'palette-extractor': 'pal.desc',
  'signature-pad': 'sig.desc', 'invoice-generator': 'inv.desc', 'markdown-pdf': 'md.desc',
  'json-tools': 'js.desc', 'regex-tester': 'rx.desc', 'jwt-hash': 'jwt.desc',
  filters: 'flt.desc', 'flip-rotate': 'fr.desc', favicon: 'fic.desc', collage: 'col.desc', redact: 'rd.desc',
  'pdf-meta': 'pm.desc', 'pdf-reverse': 'pr.desc', 'table-csv': 'tc.desc',
  'fancy-text': 'ft.desc', tts: 'tts.desc', stt: 'stt.desc', lorem: 'lm.desc', 'num-words': 'nw.desc',
  bmi: 'bm.desc', 'tip-split': 'ts.desc', 'aspect-dpi': 'ad.desc', 'css-gen': 'cg.desc',
  'code-format': 'cf.desc', 'base64-morse': 'bcm.desc',
  'pdf-redact': 'pdr.desc', 'pdf-annotate': 'pda.desc', 'pdf-compare': 'pdc.desc', 'pdf-bates': 'pdb.desc',
  'bg-remove': 'bgr.desc', upscaler: 'ups.desc', 'passport-sheet': 'ps.desc', 'vector-trace': 'vt.desc',
  'video-compress': 'vc.desc', 'audio-cut': 'ac.desc', resume: 'rs.desc', 'bulk-codes': 'bc.desc', 'schema-gen': 'sg.desc',
  'emi-calculator': 'emi.desc', 'gst-calculator': 'gst.desc', 'sip-calculator': 'sip.desc', 'whatsapp-direct': 'wa.desc',
  'circle-dp': 'dp.desc', 'meme-generator': 'meme.desc', 'color-picker': 'cp.desc', 'typing-test': 'tt.desc', notepad: 'np.desc', 'list-cleaner': 'lc.desc',
  'exam-photo': 'ep.desc', 'photo-name-date': 'pnd.desc', 'biodata-maker': 'bd.desc', 'agreement-generator': 'ag.desc',
  'land-converter': 'la.desc', 'construction-calc': 'cn.desc', 'gold-calc': 'gc.desc', 'reels-safe-zone': 'rz.desc', 'calendar-converter': 'cv.desc',
  'cgpa-to-percent': 'cgpa-to-percent.desc', 'attendance-calculator': 'attendance-calculator.desc', 'marks-percentage': 'marks-percentage.desc',
  'gpa-calculator': 'gpa-calculator.desc', 'exam-grade-calculator': 'exam-grade-calculator.desc', 'study-hours-calculator': 'study-hours-calculator.desc',
  'final-exam-marks': 'final-exam-marks.desc', 'class-rank-calculator': 'class-rank-calculator.desc',
  'profit-margin': 'profit-margin.desc', 'break-even': 'break-even.desc', 'salary': 'salary.desc', 'overtime-pay': 'overtime-pay.desc',
  'electricity-bill': 'electricity-bill.desc', 'compound-interest': 'compound-interest.desc', 'loan-payoff': 'loan-payoff.desc',
  'discount': 'discount.desc', 'markup': 'markup.desc', 'freelance-hourly-rate': 'freelance-hourly-rate.desc',
  'svg-to-png': 'svg-to-png.desc', 'webp-to-png': 'webp-to-png.desc', 'image-color-replacement': 'image-color-replacement.desc',
  'image-dpi-changer': 'image-dpi-changer.desc', 'heic-to-jpg': 'heic-to-jpg.desc', 'pdf-to-grayscale': 'pdf-to-grayscale.desc',
  'image-to-excel': 'image-to-excel.desc',
  'cron-generator': 'cron-generator.desc', 'unix-timestamp': 'unix-timestamp.desc', 'dns-lookup': 'dns-lookup.desc', 'ip-lookup': 'ip-lookup.desc',
  'user-agent-parser': 'user-agent-parser.desc', 'robots-txt-generator': 'robots-txt-generator.desc', 'htaccess-generator': 'htaccess-generator.desc',
  'html-entity-encoder': 'html-entity-encoder.desc', 'xml-formatter': 'xml-formatter.desc', 'sql-formatter': 'sql-formatter.desc',
  'youtube-thumbnail-resizer': 'youtube-thumbnail-resizer.desc', 'social-media-image-size-checker': 'social-media-image-size-checker.desc',
  'instagram-caption-formatter': 'instagram-caption-formatter.desc', 'hashtag-counter': 'hashtag-counter.desc', 'duplicate-text-finder': 'duplicate-text-finder.desc',
  'line-break-remover': 'line-break-remover.desc', 'reading-time-calculator': 'reading-time-calculator.desc', 'word-frequency-counter': 'word-frequency-counter.desc',
  'time-zone-meeting-planner': 'time-zone-meeting-planner.desc',
  'pdf-to-word': 'pdf-to-word.desc',
  'word-to-pdf': 'word-to-pdf.desc',
  'pdf-to-jpg': 'pdf-to-jpg.desc',
  'mp4-to-mp3': 'mp4-to-mp3.desc',
  'currency-converter': 'currency-converter.desc',
  'scientific-calculator': 'scientific-calculator.desc',
  'qr-scanner': 'qr-scanner.desc',
  'speed-test': 'speed-test.desc',
  'income-tax': 'income-tax.desc',
  'photo-editor': 'photo-editor.desc',
  'ai-writing-assistant': 'ai-writing-assistant.desc',
  'ai-summarizer': 'ai-summarizer.desc',
  'ai-translator': 'ai-translator.desc',
  'ai-grammar-checker': 'ai-grammar-checker.desc',
  'ai-content-rewriter': 'ai-content-rewriter.desc',
  'ai-image-generator': 'ai-image-generator.desc',
  'ai-logo-generator': 'ai-logo-generator.desc',
  'ai-resume-assistant': 'ai-resume-assistant.desc',
};
const CARD_TONES = { image: 0, pdf: 1, text: 2, daily: 3, dev: 4 };
/* Short card titles (EN): crisp 2-3 word names for Tool Library cards.
   Full localized title stays in I18N (card tooltip, workspace, SEO, search). */
const TOOL_SHORT_TITLES = {
  'converter': 'Convert Image',
  'compressor': 'Compress Image',
  'resizer': 'Resize Image',
  'image-to-pdf': 'Image to PDF',
  'merge-pdf': 'Merge PDF',
  'split-pdf': 'Split PDF',
  'compress-kb': 'Compress to KB',
  'cropper': 'Crop Image',
  'base64-color': 'Image to Base64',
  'exif-viewer': 'EXIF Viewer',
  'pdf-compress': 'Compress PDF',
  'pdf-organize': 'Organize PDF',
  'pdf-watermark': 'PDF Watermark',
  'pdf-password': 'Lock/Unlock PDF',
  'qr-generator': 'QR Code',
  'ocr': 'Image to Text',
  'word-counter': 'Word Counter',
  'case-converter': 'Case Converter',
  'text-diff': 'Compare Text',
  'age-date': 'Age Calculator',
  'unit-converter': 'Unit Converter',
  'percent-calculator': 'Percent Calc',
  'password-generator': 'Password Maker',
  'url-encoder': 'URL / UTM',
  'voice-recorder': 'Voice Recorder',
  'screen-recorder': 'Screen Record',
  'time-tools': 'Time Tools',
  'device-mockup': 'Device Mockup',
  'quote-card': 'Quote Card',
  'batch-watermark': 'Batch Watermark',
  'palette-extractor': 'Color Palette',
  'signature-pad': 'Signature',
  'invoice-generator': 'Invoice Maker',
  'markdown-pdf': 'Markdown PDF',
  'json-tools': 'JSON / CSV',
  'regex-tester': 'Regex Tester',
  'jwt-hash': 'JWT / Hash',
  'filters': 'Photo Filters',
  'flip-rotate': 'Flip & Rotate',
  'favicon': 'Favicon',
  'collage': 'Photo Collage',
  'redact': 'Redact Image',
  'pdf-meta': 'PDF Metadata',
  'pdf-reverse': 'Reverse PDF',
  'table-csv': 'PDF to CSV',
  'fancy-text': 'Fancy Text',
  'tts': 'Text to Speech',
  'stt': 'Speech to Text',
  'lorem': 'Lorem Ipsum',
  'num-words': 'Number to Words',
  'bmi': 'BMI Calculator',
  'tip-split': 'Tip Splitter',
  'aspect-dpi': 'Resize by DPI',
  'css-gen': 'CSS Generator',
  'code-format': 'Code Formatter',
  'base64-morse': 'Base64 / Morse',
  'pdf-redact': 'Redact PDF',
  'pdf-annotate': 'Annotate PDF',
  'pdf-compare': 'Compare PDF',
  'pdf-bates': 'Bates Stamp',
  'bg-remove': 'BG Remover',
  'upscaler': 'Upscale Image',
  'passport-sheet': 'Passport Photo',
  'vector-trace': 'Vector Image',
  'video-compress': 'Compress Video',
  'audio-cut': 'Cut Audio',
  'resume': 'Resume Maker',
  'bulk-codes': 'Bulk Codes',
  'schema-gen': 'SEO Schema',
  'emi-calculator': 'EMI Calculator',
  'gst-calculator': 'GST Calculator',
  'sip-calculator': 'SIP Calculator',
  'whatsapp-direct': 'WhatsApp Chat',
  'circle-dp': 'Circle Photo',
  'meme-generator': 'Meme Maker',
  'color-picker': 'Color Picker',
  'typing-test': 'Typing Test',
  'notepad': 'Notepad',
  'list-cleaner': 'List Cleaner',
  'exam-photo': 'Exam Photo',
  'photo-name-date': 'Photo Name/Date',
  'biodata-maker': 'Biodata Maker',
  'agreement-generator': 'Agreement Maker',
  'land-converter': 'Land Converter',
  'construction-calc': 'Build Cost',
  'gold-calc': 'Gold Calculator',
  'reels-safe-zone': 'Reel Safe Zone',
  'calendar-converter': 'Calendar',
  'cgpa-to-percent': 'CGPA to Percent',
  'attendance-calculator': 'Attendance Calc',
  'marks-percentage': 'Marks Percent',
  'gpa-calculator': 'GPA Calculator',
  'exam-grade-calculator': 'Exam Grades',
  'study-hours-calculator': 'Study Hours',
  'final-exam-marks': 'Exam Marks',
  'class-rank-calculator': 'Class Rank',
  'profit-margin': 'Profit Margin',
  'break-even': 'Break-Even',
  'salary': 'Salary Calc',
  'overtime-pay': 'Overtime Pay',
  'electricity-bill': 'Electric Bill',
  'compound-interest': 'Compound Calc',
  'loan-payoff': 'Loan Payoff',
  'discount': 'Discount Calc',
  'markup': 'Markup Calc',
  'freelance-hourly-rate': 'Freelance Rate',
  'svg-to-png': 'SVG to PNG',
  'webp-to-png': 'WebP to PNG',
  'image-color-replacement': 'Replace Color',
  'image-dpi-changer': 'Change DPI',
  'heic-to-jpg': 'HEIC to JPG',
  'pdf-to-grayscale': 'PDF Grayscale',
  'image-to-excel': 'Image to Excel',
  'cron-generator': 'Cron Generator',
  'unix-timestamp': 'Unix Time',
  'dns-lookup': 'DNS Lookup',
  'ip-lookup': 'IP Lookup',
  'user-agent-parser': 'User Agent',
  'robots-txt-generator': 'Robots.txt',
  'htaccess-generator': '.htaccess Gen',
  'html-entity-encoder': 'HTML Entities',
  'xml-formatter': 'XML Formatter',
  'sql-formatter': 'SQL Formatter',
  'youtube-thumbnail-resizer': 'Thumbnail Size',
  'social-media-image-size-checker': 'Social Sizes',
  'instagram-caption-formatter': 'Insta Caption',
  'hashtag-counter': 'Hashtag Counter',
  'duplicate-text-finder': 'Find Duplicates',
  'line-break-remover': 'Fix Line Breaks',
  'reading-time-calculator': 'Reading Time',
  'word-frequency-counter': 'Word Frequency',
  'time-zone-meeting-planner': 'Meeting Planner',
  'pdf-to-word': 'PDF to Word',
  'word-to-pdf': 'Word to PDF',
  'pdf-to-jpg': 'PDF to JPG',
  'mp4-to-mp3': 'MP4 to MP3',
  'currency-converter': 'Convert Currency',
  'scientific-calculator': 'Sci Calculator',
  'qr-scanner': 'QR Scanner',
  'speed-test': 'Speed Test',
  'income-tax': 'Income Tax',
  'photo-editor': 'Photo Editor',
  'ai-writing-assistant': 'AI Writing',
  'ai-summarizer': 'AI Summarizer',
  'ai-translator': 'AI Translator',
  'ai-grammar-checker': 'AI Grammar',
  'ai-content-rewriter': 'AI Rewriter',
  'ai-image-generator': 'AI Image Gen',
  'ai-logo-generator': 'AI Logo',
  'ai-resume-assistant': 'AI Resume',
};

function buildToolGrid() {
  const grid = document.getElementById('tool-grid');
  if (!grid) return;
  grid.innerHTML = '';
  document.querySelectorAll('.tab-btn').forEach((tab) => {
    const slug = tab.dataset.route;
    const labelEl = tab.querySelector('[data-i18n]');
    const key = labelEl ? labelEl.dataset.i18n : '';
    const iconEl = tab.querySelector('i[data-lucide], svg[data-lucide]');
    const icon = (iconEl && (iconEl.dataset.lucide || (iconEl.getAttribute('class') || '').replace(/^lucide-/, ''))) || 'wrench';
    const subKey = TOOL_SUB_KEYS[slug] || key;
    const card = document.createElement('a');
    card.href = (window.PF_ROOT || '') + 'tools/' + slug + '/';
    card.className = 'tool-card';
    card.dataset.card = slug;
    card.dataset.icon = icon;
    card.innerHTML = '<span class="tool-card-icon tone-' + (CARD_TONES[tab.dataset.category] || 0) + '"><i data-lucide="' + icon + '"></i></span>'
      + '<span class="tool-card-text"><span class="tool-card-title"' + (key ? ' data-i18n="' + key + '"' : '') + '></span>'
      + '<span class="tool-card-sub" data-i18n="' + subKey + '"></span></span>'
      + '<span class="tool-card-star" data-fav="' + slug + '" role="button" tabindex="0" title="' + t('fav.pin') + '"><i data-lucide="star"></i></span>';
    const fullTitle = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || slug;
    const shortTitle = TOOL_SHORT_TITLES[slug];
    card.querySelector('.tool-card-title').textContent = (currentLang === 'en' && shortTitle) ? shortTitle : fullTitle;
    card.title = fullTitle;
    if (shortTitle && !(tab.dataset.search || '').includes(shortTitle)) tab.dataset.search = ((tab.dataset.search || '') + ' ' + shortTitle).trim();
    card.querySelector('.tool-card-sub').textContent = (I18N[currentLang] && I18N[currentLang][subKey]) || I18N.en[subKey] || '';
    // Cards are real links to /tools/<slug>/: no JS interception, so a tap
    // navigates straight to the dedicated page with no in-page tool flash.
    card.querySelector('.tool-card-star').addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); toggleFavorite(slug); });
    card.querySelector('.tool-card-star').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggleFavorite(slug); }
    });
    card._tab = tab; // cached to avoid 70 querySelector calls per sync
    grid.appendChild(card);
  });
  syncToolGrid();
}

function updateWorkspaceBar() {
  const active = document.querySelector('.tab-btn.active');
  const title = document.getElementById('workspace-title');
  if (title && active) {
    const el = active.querySelector('[data-i18n]');
    title.textContent = (el && el.textContent) || active.dataset.route;
  }
  const visible = [...document.querySelectorAll('.tab-btn')].filter((b) => !b.classList.contains('filtered-out'));
  const idx = visible.indexOf(active);
  const prev = document.getElementById('ws-prev'), next = document.getElementById('ws-next');
  if (prev) prev.disabled = idx <= 0;
  if (next) next.disabled = idx < 0 || idx >= visible.length - 1;
  return visible;
}

function syncToolGrid() {
  document.querySelectorAll('.tool-card').forEach((card) => {
    const tab = card._tab || document.querySelector('.tab-btn[data-route="' + card.dataset.card + '"]');
    if (!tab) return;
    card.classList.toggle('filtered-out', tab.classList.contains('filtered-out'));
    card.classList.toggle('active', tab.classList.contains('active'));
    const star = card.querySelector('.tool-card-star');
    if (star) star.classList.toggle('is-fav', !!tab.querySelector('.fav-star.is-fav'));
  });
  const shown = [...document.querySelectorAll('.tab-btn')].filter((b) => !b.classList.contains('filtered-out')).length;
  const count = document.getElementById('grid-count');
  if (count) count.textContent = shown + ' ' + t('grid.tools');
  updateWorkspaceBar();
}

function addDropzoneBadges() {
  document.querySelectorAll('[data-dropzone]').forEach((z) => {
    if (z.querySelector('.dz-badge')) return;
    const input = z.querySelector('input[type=file]');
    const accept = (input && input.accept) || '';
    const label = /pdf/i.test(accept) ? 'PDF' : /image/i.test(accept) ? 'JPG · PNG · WEBP' : 'ANY FILE';
    const badge = document.createElement('span');
    badge.className = 'dz-badge';
    badge.textContent = label;
    z.appendChild(badge);
  });
}

function bindWorkspaceBar() {
  document.getElementById('workspace-back')?.addEventListener('click', () => {
    if (location.pathname.endsWith('tool.html')) { location.href = 'index.html'; return; }
    if (PF_TOOL_SLUG) { location.href = (window.PF_ROOT || '') + '#/library'; return; }
    window.location.hash = returnHash || '#/';
  });
  const step = (dir) => {
    const visible = [...document.querySelectorAll('.tab-btn')].filter((b) => !b.classList.contains('filtered-out'));
    const active = document.querySelector('.tab-btn.active');
    const i = visible.indexOf(active);
    const target = visible[i + dir];
    if (target) openToolBySlug(target.dataset.route, true);
  };
  document.getElementById('ws-prev')?.addEventListener('click', () => step(-1));
  document.getElementById('ws-next')?.addEventListener('click', () => step(1));
}

/** Open the first tool of the current category/search result immediately. */
function activateFirstVisibleTool() {
  const first = [...document.querySelectorAll('.tab-btn')].find((b) => !b.classList.contains('filtered-out'));
  if (!first) return;
  const target = first.dataset.route;
  if (window.location.hash !== '#' + target) window.location.hash = target;
  route(); // also covers the case where the hash was already correct
}

function renderCategoryCounts() {
  document.querySelectorAll('#category-pills .cat-pill').forEach((pill) => {
    const cat = pill.dataset.cat;
    const n = cat === 'all'
      ? document.querySelectorAll('.tab-btn').length
      : [...document.querySelectorAll('.tab-btn')].filter((b) => b.dataset.category === cat).length;
    const el = pill.querySelector('[data-cat-count]');
    if (el) el.textContent = n + ' ' + t('grid.tools');
  });
  const lc = document.getElementById('library-count');
  if (lc) {
    const total = document.querySelectorAll('.tab-btn').length;
    const n = activeCategory === 'all' ? total : [...document.querySelectorAll('.tab-btn')].filter((b) => b.dataset.category === activeCategory).length;
    lc.textContent = n + ' ' + t('grid.tools');
  }
}

function bindFinder() {
  renderCategoryCounts();
  const input = document.getElementById('tool-search');
  const clear = document.getElementById('search-clear');
  if (input) input.addEventListener('input', () => { if (!handoffSearch(input.value)) applyFilters(); });
  const catSearch = document.getElementById('category-search');
  if (catSearch) catSearch.addEventListener('input', () => { if (input) input.value = catSearch.value; applyFilters(); });
  if (input && catSearch) input.addEventListener('input', () => { catSearch.value = input.value; });
  if (clear) clear.addEventListener('click', () => {
    if (input) { input.value = ''; input.focus(); }
    applyFilters();
  });
  document.querySelectorAll('#category-pills .cat-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.cat;
      window.location.hash = cat === 'all' ? '#/library' : '#/category/' + cat + '-tools';
    });
  });
}

/* ======================= BEFORE / AFTER COMPARISON ========================= */
function setupCompare(tool) {
  const host = tool.root.querySelector('[data-ba-host]');
  if (!host) return null;
  host.innerHTML = '<div class="ba-wrap" hidden>'
    + '<div class="ba-layer ba-before"><img data-ba-before alt="Before"></div>'
    + '<div class="ba-layer ba-after"><img data-ba-after alt="After"></div>'
    + '<div class="ba-divider" data-ba-divider><span class="ba-handle"><i data-lucide="move-horizontal"></i></span></div>'
    + '<span class="ba-label before" data-ba-label-before></span><span class="ba-label after" data-ba-label-after></span>'
    + '<span class="ba-hint" data-ba-hint></span></div>';
  const wrap = host.querySelector('.ba-wrap');
  const beforeImg = host.querySelector('[data-ba-before]');
  const afterImg = host.querySelector('[data-ba-after]');
  const divider = host.querySelector('[data-ba-divider]');
  const color = tool.opt('cmpColor'), toggle = tool.opt('cmpOn');
  host.querySelector('[data-ba-label-before]').setAttribute('data-i18n', 'cmp.before');
  host.querySelector('[data-ba-label-after]').setAttribute('data-i18n', 'cmp.after');
  host.querySelector('[data-ba-hint]').setAttribute('data-i18n', 'cmp.hint');
  let pos = 50, last = null;
  const apply = () => {
    const c = (color && color.value) || '#ffffff';
    afterImg.style.clipPath = 'inset(0 0 0 ' + pos + '%)';
    divider.style.left = pos + '%';
    divider.style.background = c;
  };
  const move = (e) => {
    const rect = wrap.getBoundingClientRect();
    if (!rect.width) return;
    pos = Math.max(0, Math.min(100, (e.clientX - rect.left) / rect.width * 100));
    apply();
  };
  wrap.addEventListener('pointerdown', (e) => { e.preventDefault(); if (wrap.setPointerCapture) wrap.setPointerCapture(e.pointerId); move(e); });
  wrap.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') move(e); });
  if (color) color.addEventListener('input', apply);
  if (toggle) toggle.addEventListener('change', () => { wrap.hidden = !toggle.checked; });
  beforeImg.addEventListener('load', () => {
    if (beforeImg.naturalWidth && beforeImg.naturalHeight) wrap.style.aspectRatio = beforeImg.naturalWidth + ' / ' + beforeImg.naturalHeight;
  });
  const revokeAfter = (nextUrl) => {
    // Blob URLs for the edited image are recreated on every slider move.
    if (last && last.afterUrl && String(last.afterUrl).startsWith('blob:') && last.afterUrl !== nextUrl) {
      try { URL.revokeObjectURL(last.afterUrl); } catch (e) { /* already gone */ }
    }
  };
  tool.compare = {
    show(beforeUrl, afterUrl) {
      revokeAfter(afterUrl);
      last = { beforeUrl, afterUrl };
      beforeImg.src = beforeUrl; afterImg.src = afterUrl;
      wrap.hidden = !!(toggle && !toggle.checked);
      apply();
    },
    update(url) { revokeAfter(url); if (last) last.afterUrl = url; afterImg.src = url; },
    hide() { wrap.hidden = true; },
    setColor(c) { if (color) { color.value = c; apply(); } },
    get url() { return last && last.afterUrl; },
  };
  apply();
  return tool.compare;
}

/* ======================= FAVORITES (pinned tools) ========================== */
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem('pf-favs') || '[]').map(resolveTool)); } catch (e) { favorites = new Set(); }

function saveFavorites() {
  try { localStorage.setItem('pf-favs', JSON.stringify([...favorites])); } catch (e) { /* storage blocked */ }
}

function openToolPage(slug) {
  openToolBySlug(slug, true);
}
function openToolBySlug(slug, keepFilter) {
  slug = resolveTool(slug);
  if (!keepFilter) {
    activeCategory = 'all';
    const input = document.getElementById('tool-search');
    if (input) input.value = '';
    document.querySelectorAll('#category-pills .cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === 'all'));
    applyFilters();
  }
  const tab = document.querySelector('.tab-btn[data-route="' + slug + '"]');
  if (tab) tab.classList.remove('filtered-out');
  const target = '#/tool/' + slug;
  if (window.location.hash !== target) window.location.hash = target;
  route();
  syncToolGrid();
}

function renderFavoritesBar() {
  const bar = document.getElementById('favorites-bar');
  if (!bar) return;
  const row = bar.querySelector('.fav-row');
  if (!row) return;
  row.innerHTML = '';
  if (!favorites.size) { bar.hidden = true; return; }
  bar.hidden = false;
  favorites.forEach((slug) => {
    const tab = document.querySelector('.tab-btn[data-route="' + slug + '"]');
    if (!tab) return;
    const labelEl = tab.querySelector('[data-i18n]');
    const label = (labelEl && labelEl.textContent) || slug;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'fav-chip';
    chip.innerHTML = '<i data-lucide="star" class="fav-chip-star"></i><span></span>';
    chip.querySelector('span').textContent = label;
    chip.addEventListener('click', () => openToolBySlug(slug));
    row.appendChild(chip);
  });
  if (window.lucide) lucide.createIcons();
}

function toggleFavorite(slug) {
  if (favorites.has(slug)) favorites.delete(slug); else favorites.add(slug);
  saveFavorites();
  document.querySelectorAll('[data-fav="' + slug + '"]').forEach((s) => s.classList.toggle('is-fav', favorites.has(slug)));
  renderFavoritesBar();
  syncToolGrid();
  toast(favorites.has(slug) ? t('fav.added') : t('fav.removed'), 'ok');
}

function initFavorites() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    if (btn.querySelector('.fav-star')) return;
    const slug = btn.dataset.route;
    const star = document.createElement('span');
    star.className = 'fav-star' + (favorites.has(slug) ? ' is-fav' : '');
    star.dataset.fav = slug;
    star.setAttribute('role', 'button');
    star.setAttribute('tabindex', '0');
    star.title = t('fav.pin');
    star.innerHTML = '<i data-lucide="star"></i>';
    star.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); toggleFavorite(slug); });
    star.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggleFavorite(slug); }
    });
    btn.appendChild(star);
  });
  renderFavoritesBar();
  syncToolGrid();
}

/* ========================= COMMAND PALETTE ================================= */
function initPalette() {
  const modal = document.getElementById('command-palette');
  if (!modal) return;
  const input = modal.querySelector('[data-palette-input]');
  const list = modal.querySelector('[data-palette-list]');
  const count = modal.querySelector('[data-palette-count]');
  let selected = -1;

  const render = () => {
    const q = (input.value || '').trim().toLowerCase();
    const matches = [...document.querySelectorAll('.tab-btn')].filter((b) => !q || toolSearchText(b).includes(q));
    list.innerHTML = '';
    matches.slice(0, 80).forEach((btn) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'palette-item';
      item.dataset.slug = btn.dataset.route;
      const labelEl = btn.querySelector('[data-i18n]');
      const cat = btn.dataset.category || 'all';
      item.innerHTML = '<span class="palette-ico"><i data-lucide="corner-down-right"></i></span>'
        + '<span class="palette-label"></span><span class="palette-cat"></span>';
      item.querySelector('.palette-label').textContent = (labelEl && labelEl.textContent) || btn.dataset.route;
      item.querySelector('.palette-cat').textContent = t('find.' + (cat === 'dev' ? 'dev' : cat === 'text' ? 'textCalc' : cat === 'daily' ? 'daily' : cat === 'image' ? 'imageTools' : cat === 'pdf' ? 'pdfTools' : 'all'));
      item.addEventListener('click', () => { close(); openToolBySlug(btn.dataset.route); });
      list.appendChild(item);
    });
    selected = -1;
    if (count) count.textContent = matches.length + ' ' + t('palette.results');
    if (!matches.length) list.innerHTML = '<div class="palette-empty">' + esc(t('palette.empty')) + '</div>';
    if (window.lucide) lucide.createIcons();
  };
  const open = () => { modal.hidden = false; input.value = ''; render(); setTimeout(() => input.focus(), 30); };
  const close = () => { modal.hidden = true; };
  const move = (dir) => {
    const items = [...list.querySelectorAll('.palette-item')];
    if (!items.length) return;
    selected = (selected + dir + items.length) % items.length;
    items.forEach((it, i) => it.classList.toggle('selected', i === selected));
    items[selected].scrollIntoView({ block: 'nearest' });
  };

  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); const items = list.querySelectorAll('.palette-item'); (items[selected] || items[0])?.click(); }
  });
  modal.addEventListener('mousedown', (e) => { if (e.target === modal || e.target.closest('[data-palette-close]')) close(); });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
    else if (e.key === 'Escape' && !modal.hidden) close();
  });
  document.querySelectorAll('[data-palette-open]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); open(); }));
  const search = document.getElementById('tool-search');
  if (search) search.addEventListener('click', (e) => { e.preventDefault(); open(); });
}

/* ============================== PWA ======================================= */
function registerPWA() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol === 'file:' || location.protocol === 'data:') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register((window.PF_ROOT || '') + 'sw.js').catch(() => { /* offline support optional */ });
  });
}

function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  localStorage.setItem('pf-theme', dark ? 'dark' : 'light');
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.setAttribute('content', dark ? '#0b1020' : '#4f46e5');
}

/* ---- Global language support: native EN/UR/AR/HI + Google Translate ---- */
const RTL_LANGS = ['ur','ar','fa','he','ps','sd','ug','yi','dv','ku','ckb','ks','bal'];
const LANG_NAMES = {
  en:'English', ur:'اردو', ar:'العربية', hi:'हिन्दी', es:'Español', fr:'Français', de:'Deutsch', it:'Italiano',
  pt:'Português', ru:'Русский', zh:'中文 (简体)', 'zh-TW':'中文 (繁體)', ja:'日本語', ko:'한국어', tr:'Türkçe',
  id:'Bahasa Indonesia', ms:'Bahasa Melayu', bn:'বাংলা', ne:'नेपाली', fa:'فارسی', ps:'پښتو', sd:'سنڌي',
  gu:'ગુજરાતી', mr:'मराठी', ta:'தமிழ்', te:'తెలుగు', kn:'ಕನ್ನಡ', ml:'മലയാളം', pa:'ਪੰਜਾਬੀ',
  th:'ไทย', vi:'Tiếng Việt', nl:'Nederlands', pl:'Polski', uk:'Українська', el:'Ελληνικά',
  sv:'Svenska', da:'Dansk', no:'Norsk', cs:'Čeština', ro:'Română', hu:'Magyar', fi:'Suomi',
  sw:'Kiswahili', am:'አማርኛ', km:'ខ្មែរ', my:'မြန်မာ', si:'සිංහල', kk:'Қазақша', uz:'Oʻzbekcha', az:'Azərbaycan', ckb:'کوردی'
};

/* ---- IP-based country language detection (manual choice always wins) ---- */
const MANUAL_LANG_KEY = 'ftp_manual_lang';
const AUTO_LANG_KEY = 'ftp_auto_lang';
const AUTO_LANG_TS = 'ftp_auto_lang_ts';
const COUNTRY_LANG = {
  IN:'hi', PK:'ur', NP:'ne', BD:'bn', LK:'si', AF:'ps', IR:'fa', SD:'sd',
  SA:'ar', AE:'ar', EG:'ar', QA:'ar', KW:'ar', OM:'ar', BH:'ar', JO:'ar', IQ:'ar', MA:'ar',
  DZ:'ar', TN:'ar', LY:'ar', YE:'ar', SY:'ar', LB:'ar', PS:'ar', MR:'ar', KM:'ar', DJ:'ar', SO:'am', ET:'am',
  FR:'fr', DE:'de', ES:'es', MX:'es', AR:'es', CO:'es', CL:'es', PE:'es', VE:'es', UY:'es', EC:'es', BO:'es', PY:'es', CR:'es', CU:'es', DO:'es', GT:'es', HN:'es', NI:'es', PA:'es', SV:'es', PR:'es',
  BR:'pt', PT:'pt', AO:'pt', MZ:'pt', CV:'pt',
  RU:'ru', BY:'ru', KZ:'kk', KG:'ru', UA:'uk',
  JP:'ja', KR:'ko', CN:'zh-CN', TW:'zh-TW', HK:'zh-TW', SG:'en', MY:'ms',
  TR:'tr', ID:'id', VN:'vi', TH:'th', IT:'it', NL:'nl',
  US:'en', GB:'en', CA:'en', AU:'en', NZ:'en', IE:'en', ZA:'en', NG:'en', KE:'en', GH:'en', PH:'en',
  PL:'pl', CZ:'cs', SK:'cs', HU:'hu', RO:'ro', GR:'el', SE:'sv', NO:'no', DK:'da', FI:'fi',
  CH:'de', AT:'de', BE:'nl', IL:'he', SI:'si', KH:'km', MM:'my', LA:'lo', MN:'mn', UZ:'uz', AZ:'az', GE:'ka', AM:'am', TZ:'sw', UG:'sw',
};

function manualLang() {
  try { return localStorage.getItem(MANUAL_LANG_KEY) || localStorage.getItem('pf-lang'); } catch (e) { return null; }
}
function cachedAutoLang() {
  try {
    const v = localStorage.getItem(AUTO_LANG_KEY);
    const ts = +localStorage.getItem(AUTO_LANG_TS) || 0;
    if (v && Date.now() - ts < 24 * 3600 * 1000) return v;
  } catch (e) { /* storage blocked */ }
  return null;
}
function saveAutoLang(code) {
  try { localStorage.setItem(AUTO_LANG_KEY, code); localStorage.setItem(AUTO_LANG_TS, String(Date.now())); } catch (e) { /* storage blocked */ }
}
function browserLangBase() {
  const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
  for (const code of list) {
    const base = String(code || '').toLowerCase().split('-')[0];
    if (base) return base;
  }
  return 'en';
}
/** Apply a language without treating it as a manual choice. */
function applyLangCode(code) {
  if (!code) return;
  if (code === 'en') { clearGoogleLang(); setLang('en', false); return; }
  applyGlobalLang(code, false);
}
function detectLang() {
  const manual = manualLang();
  if (manual) return manual;
  return cachedAutoLang() || browserLangBase();
}
function countryLookup(country) {
  if (!country) return null;
  return COUNTRY_LANG[String(country).toUpperCase()] || null;
}
function detectCountryLang() {
  if (manualLang() || cachedAutoLang()) return;
  if (typeof fetch !== 'function') return;
  if (window.__ftpCountryLookupDone) return;
  window.__ftpCountryLookupDone = true;
  const tryCountry = (country) => {
    const code = countryLookup(country);
    if (!code) return false;
    saveAutoLang(code);
    if (!manualLang()) applyLangCode(code);
    return true;
  };
  fetch('https://ipwho.is/', { cache: 'no-store' })
    .then((r) => r.json())
    .then((j) => {
      if (j && j.success !== false && tryCountry(j.country_code)) return;
      return fetch('https://get.geojs.io/v1/ip/country.json', { cache: 'no-store' })
        .then((r) => r.json())
        .then((g) => { if (g) tryCountry(g.country); });
    })
    .catch(() => {
      fetch('https://get.geojs.io/v1/ip/country.json', { cache: 'no-store' })
        .then((r) => r.json())
        .then((g) => { if (g) tryCountry(g.country); })
        .catch(() => { /* blocked: browser language stays */ });
    });
}

function gtCode(code) {
  code = String(code || 'en').toLowerCase();
  return code === 'zh' ? 'zh-CN' : code;
}
function applyDirFor(code) {
  document.documentElement.dir = RTL_LANGS.includes(code) ? 'rtl' : 'ltr';
}
let gtLang = 'en';
function clearGoogleLang() {
  try {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + location.hostname;
  } catch (e) { /* cookies blocked */ }
  const combo = document.querySelector('.goog-te-combo');
  if (combo) { combo.value = 'en'; combo.dispatchEvent(new Event('change')); }
}
function hideGtChrome() {
  document.querySelectorAll('iframe.goog-te-banner-frame, iframe.VIpgJd-ZVi9od-ORHb-OEVmcd, .goog-te-banner-frame, .VIpgJd-ZVi9od-ORHb-OEVmcd, #goog-gt-tt, .goog-te-balloon-frame').forEach((el) => {
    el.style.setProperty('display', 'none', 'important');
    el.style.setProperty('height', '0', 'important');
  });
  const b = document.body.style;
  if (b.top) b.setProperty('top', '0', 'important');
  if (b.marginTop) b.setProperty('margin-top', '0', 'important');
  if (b.position === 'relative' || b.position === 'absolute') b.setProperty('position', 'static', 'important');
}
function watchGtChrome() {
  hideGtChrome();
  [400, 1200, 3000, 6000].forEach((ms) => setTimeout(hideGtChrome, ms));
  if (!window.__gtWatch) {
    window.__gtWatch = true;
    try {
      new MutationObserver(hideGtChrome).observe(document.body, { childList: true, attributes: true, attributeFilter: ['style'] });
    } catch (e) { /* no observer */ }
  }
}
function ensureGoogleTranslate() {
  if (!document.getElementById('google_translate_element')) return;
  if (document.getElementById('gt-script')) return;
  window.googleTranslateElementInit = function () {
    try {
      new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
    } catch (e) { return; }
    setTimeout(function () {
      const combo = document.querySelector('.goog-te-combo');
      if (combo && gtLang && gtLang !== 'en') { combo.value = gtLang; combo.dispatchEvent(new Event('change')); }
      watchGtChrome();
    }, 500);
  };
  const sc = document.createElement('script');
  sc.id = 'gt-script';
  sc.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  document.body.appendChild(sc);
}
function applyGlobalLang(code, persist) {
  code = gtCode(code);
  setLang('en', false); // base DOM in English; the widget translates every string
  document.documentElement.lang = code;
  gtLang = code;
  applyDirFor(code);
  if (persist !== false) { try { localStorage.setItem('pf-lang', code); } catch (e) { /* storage blocked */ } }
  const sel = document.getElementById('lang-more'); if (sel) sel.value = code;
  if (code === 'en') { clearGoogleLang(); return; }
  try { document.cookie = 'googtrans=/en/' + code + '; path=/'; } catch (e) { /* cookies blocked */ }
  ensureGoogleTranslate();
  const combo = document.querySelector('.goog-te-combo');
  if (combo) { combo.value = code; combo.dispatchEvent(new Event('change')); }
  watchGtChrome();
}
/** Manual pick from the switcher: saved forever and always overrides IP detection. */
function chooseLang(code) {
  if (!code) return;
  try { localStorage.setItem(MANUAL_LANG_KEY, code); } catch (e) { /* storage blocked */ }
  if (code === 'en') {
    clearGoogleLang();
    setLang('en');
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    return;
  }
  applyGlobalLang(code, true);
}
function bootLang() {
  applyLangCode(detectLang());
  detectCountryLang();
}

function setLang(lang, persist) {
  if (!I18N[lang]) return;
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = (lang === 'ur' || lang === 'ar') ? 'rtl' : 'ltr';
  // Only an explicit user choice is persisted; auto-detection re-runs next visit.
  if (persist !== false) { try { localStorage.setItem('pf-lang', lang); } catch (e) { /* storage blocked */ } }
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = I18N[lang][el.dataset.i18n];
    if (value === undefined) return;
    // Inputs/textarea expose their visible text through placeholder, not textContent.
    if (el.matches('input, textarea')) el.placeholder = value;
    else el.textContent = value;
  });
  document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  const moreSel = document.getElementById('lang-more');
  if (moreSel && I18N[lang]) moreSel.value = lang;
  document.querySelectorAll('.tab-btn').forEach((b) => { b._searchText = undefined; });
  tools.forEach((tool) => {
    if (tool.items && tool.items.length) tool.renderList(true);
    if (tool.results && tool.results.length) tool.renderOutput();
  });
  if (typeof renderFavoritesBar === 'function') renderFavoritesBar();
  if (typeof renderCategoryCounts === 'function') renderCategoryCounts();
  if (typeof renderHomeCategories === 'function') renderHomeCategories();
  if (typeof renderCategoryTitle === 'function') renderCategoryTitle();
  if (typeof syncToolGrid === 'function') syncToolGrid();
  if (typeof sortGridCards === 'function') sortGridCards();
  if (lang === 'en') document.querySelectorAll('.tool-card').forEach((c) => { const s = TOOL_SHORT_TITLES[c.dataset.card]; if (s) { const el = c.querySelector('.tool-card-title'); if (el) el.textContent = s; } });
  if (window.lucide) lucide.createIcons();
}


/* ======================= VIEW SHELL + LIBRARY VIEWS ========================= */
let pageLimit = Infinity;
let searchHandoff = null;
const CATEGORY_DEFS = [
  { key: 'image', i18n: 'find.imageTools', sub: 'find.imageToolsSub', icon: 'image' },
  { key: 'pdf', i18n: 'find.pdfTools', sub: 'find.pdfToolsSub', icon: 'file-text' },
  { key: 'media', i18n: 'find.mediaTools', sub: 'find.mediaToolsSub', icon: 'film' },
  { key: 'finance', i18n: 'find.financeTools', sub: 'find.financeToolsSub', icon: 'wallet' },
  { key: 'education', i18n: 'find.eduTools', sub: 'find.eduToolsSub', icon: 'graduation-cap' },
  { key: 'text', i18n: 'find.textCalc', sub: 'find.textCalcSub', icon: 'type' },
  { key: 'design', i18n: 'find.designTools', sub: 'find.designToolsSub', icon: 'palette' },
  { key: 'docs', i18n: 'find.docsTools', sub: 'find.docsToolsSub', icon: 'briefcase' },
  { key: 'dev', i18n: 'find.dev', sub: 'find.devSub', icon: 'code' },
  { key: 'daily', i18n: 'find.daily', sub: 'find.dailySub', icon: 'wrench' },
];

function setView(mode) {
  const on = (id, visible) => { const el = document.getElementById(id); if (el) el.hidden = !visible; };
  on('home-categories', mode === 'home');
  on('featured-section', mode === 'home');
  on('trust-strip', mode === 'home');
  on('popular-section', mode === 'home');
  on('home-ai', mode === 'home');
  on('home-resources', mode === 'home');
  on('home-trending', mode === 'home');
  on('home-added', mode === 'home');
  on('home-blog', mode === 'home');
  on('home-downloads', mode === 'home');
  on('home-templates', mode === 'home');
  on('library-bar', mode === 'category' || mode === 'all');
  on('tool-grid-section', mode === 'category' || mode === 'all');
  on('workspace', mode === 'tool');
  const rec = document.getElementById('recent-section');
  if (rec && mode !== 'home') rec.hidden = true;
  document.body.dataset.view = mode;
  if (mode === 'home' && typeof recordRecent === 'function') recordRecent();
}

function renderHomeCategories() {
  const grid = document.getElementById('home-cat-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const total = document.querySelectorAll('.tab-btn').length;
  const items = [{ key: 'all', i18n: 'find.all', sub: 'find.allSub', icon: 'layout-grid' }].concat(CATEGORY_DEFS);
  items.forEach((it) => {
    const n = it.key === 'all' ? total : [...document.querySelectorAll('.tab-btn')].filter((b) => b.dataset.category === it.key).length;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'home-cat-card' + (it.key === activeCategory ? ' active' : '');
    card.innerHTML = '<span class="home-cat-ico"><i data-lucide="' + it.icon + '"></i></span>'
      + '<span class="home-cat-body"><strong data-i18n="' + it.i18n + '"></strong><small data-i18n="' + it.sub + '"></small></span>'
      + '<span class="home-cat-count"></span>';
    card.querySelector('strong').textContent = t(it.i18n);
    card.querySelector('small').textContent = t(it.sub);
    card.querySelector('.home-cat-count').textContent = n + ' ' + t('grid.tools');
    card.addEventListener('click', () => { window.location.hash = it.key === 'all' ? '#/library' : '#/category/' + it.key + '-tools'; });
    grid.appendChild(card);
  });
  if (window.lucide) lucide.createIcons();
}

function renderCategoryTitle() {
  const el = document.getElementById('library-title');
  if (!el) return;
  if (document.body.dataset.view === 'all') { el.textContent = t('lib.allTools') || t('grid.title'); return; }
  const def = CATEGORY_DEFS.find((c) => c.key === activeCategory);
  el.textContent = def ? t(def.i18n) : (t('lib.allTools') || t('grid.title'));
  const crumb = document.getElementById('library-crumb');
  if (crumb) crumb.textContent = el.textContent;
}

function renderLibrary() {
  activeCategory = 'all'; pageLimit = Infinity;
  const input = document.getElementById('tool-search');
  if (input) input.value = searchHandoff || '';
  searchHandoff = null;
  document.querySelectorAll('#category-pills .cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === 'all'));
  applyFilters(); renderCategoryTitle(); renderCategoryCounts();
  const title = document.getElementById('library-title'); if (title) title.textContent = t('lib.allTools') || t('grid.title');
  if (input && input.value) input.focus();
}

/** Typing on the homepage should immediately reveal the filtered library. */
function handoffSearch(value) {
  if (document.body.dataset.view !== 'home') return false;
  if (!String(value || '').trim()) return false;
  searchHandoff = value;
  window.location.hash = '#library';
  return true;
}

function renderCategoryPage(cat) {
  const key = normalizeCat(cat);
  if (key === 'all') return renderLibrary();
  activeCategory = key; pageLimit = Infinity;
  const input = document.getElementById('tool-search'); if (input) input.value = '';
  const catSearch = document.getElementById('category-search'); if (catSearch) catSearch.value = '';
  document.querySelectorAll('#category-pills .cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === key));
  applyFilters(); renderCategoryTitle(); renderCategoryCounts();
}

function applyLibraryView(raw) {
  const parts = String(raw || '').split('/');
  const kind = parts[0]; const cat = parts[1] || 'all';
  if (kind === 'home' || kind === '') { setView('home'); renderHomeCategories(); return; }
  if (kind === 'category') { setView('category'); renderCategoryPage(cat); return; }
  setView('all'); renderLibrary();
}

function updatePageLimit() {
  const grid = document.getElementById('tool-grid');
  const section = document.getElementById('tool-grid-section');
  // No pagination work while the grid is not on screen (e.g. typing on home).
  if (!grid || !section || section.hidden) return;
  const matching = [...grid.querySelectorAll('.tool-card')].filter((c) => !c.classList.contains('filtered-out'));
  let shown = 0;
  matching.forEach((c, i) => { const on = i < pageLimit; c.classList.toggle('page-hidden', !on); if (on) shown++; });
  [...grid.querySelectorAll('.tool-card')].forEach((c) => { if (c.classList.contains('filtered-out')) c.classList.add('page-hidden'); });
  const btn = document.getElementById('load-more');
  if (btn) btn.hidden = shown >= matching.length;
  const count = document.getElementById('load-count');
  if (count) count.textContent = shown + ' / ' + matching.length;
}

function initToolLibrary() {
  renderHomeCategories();
  document.getElementById('library-back')?.addEventListener('click', () => { window.location.hash = '#/'; });
  document.getElementById('load-more')?.addEventListener('click', () => { pageLimit += 8; updatePageLimit(); });
  document.querySelectorAll('[data-i18n="lib.viewAll"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); window.location.hash = '#library'; }));
}

/* ========================= MOBILE BOTTOM NAVIGATION ========================= */
const BN_ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
  tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  categories: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
};

/* Per-category icons for the categories sheet tiles (presentation only). */
const bnSvg = (inner) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
const BN_CAT_ICONS = {
  all: BN_ICONS.tools,
  image: bnSvg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'),
  pdf: bnSvg('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'),
  media: bnSvg('<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3Z"/>'),
  finance: bnSvg('<path d="M16 7h6v6"/><path d="M22 7l-8.5 8.5-5-5L2 17"/>'),
  education: bnSvg('<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>'),
  text: bnSvg('<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>'),
  design: bnSvg('<path d="M12 22a10 10 0 1 1 10-10c0 4.9-3.6 5-6 5h-2.3a2.7 2.7 0 0 0-1.6 4.9c-.3.1-.7.1-1.1.1Z"/><circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="10.5" r="1" fill="currentColor" stroke="none"/>'),
  docs: bnSvg('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'),
  dev: bnSvg('<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="M13.8 5l-3.6 14"/>'),
  daily: bnSvg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>'),
};
const BN_ARROW = bnSvg('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>');

function initBottomNav() {
  if (document.getElementById('bottom-nav')) return;
  const root = window.PF_ROOT || '';
  const nav = document.createElement('nav');
  nav.id = 'bottom-nav';
  nav.className = 'bottom-nav';
  nav.setAttribute('aria-label', t('bn.nav'));
  nav.innerHTML = '<a class="bn-btn" data-bn="home" href="' + root + '#/"><span class="bn-ico">' + BN_ICONS.home + '</span><span class="bn-label" data-i18n="bn.home"></span></a>'
    + '<a class="bn-btn" data-bn="tools" href="' + root + '#/library"><span class="bn-ico">' + BN_ICONS.tools + '</span><span class="bn-label" data-i18n="bn.tools"></span></a>'
    + '<button type="button" class="bn-btn" data-bn="categories" aria-haspopup="dialog" aria-expanded="false"><span class="bn-ico">' + BN_ICONS.categories + '</span><span class="bn-label" data-i18n="bn.categories"></span></button>'
    + '<button type="button" class="bn-btn" data-bn="search" aria-haspopup="dialog" aria-expanded="false"><span class="bn-ico">' + BN_ICONS.search + '</span><span class="bn-label" data-i18n="bn.search"></span></button>'
    + '<button type="button" class="bn-btn" data-bn="more" aria-haspopup="dialog" aria-expanded="false"><span class="bn-ico">' + BN_ARROW + '</span><span class="bn-label" data-i18n="navx.more"></span></button>';
  document.body.appendChild(nav);

  // ---- categories sheet ----
  const catSheet = document.createElement('div');
  catSheet.className = 'bn-sheet';
  catSheet.id = 'bn-cat-sheet';
  catSheet.innerHTML = '<div class="bn-backdrop" data-bn-close></div><div class="bn-panel" role="dialog" aria-modal="true" aria-label="' + esc(t('bn.categories')) + '"><div class="bn-grabber"></div><div class="bn-sheet-head"><span class="bn-sheet-ico">' + BN_ICONS.tools + '</span><strong data-i18n="bn.categories"></strong><button type="button" class="bn-x" data-bn-close aria-label="' + esc(t('bn.close')) + '">&times;</button></div><div class="bn-cat-list"></div></div>';
  document.body.appendChild(catSheet);
  const catList = catSheet.querySelector('.bn-cat-list');
  [...document.querySelectorAll('#category-pills .cat-pill')].forEach((pill) => {
    const cat = pill.dataset.cat;
    const strong = pill.querySelector('.cat-text strong');
    const a = document.createElement('a');
    a.className = 'bn-cat';
    a.href = root + (cat === 'all' ? '#/library' : '#/category/' + cat + '-tools');
    a.innerHTML = '<span class="bn-cat-ico">' + (BN_CAT_ICONS[cat] || BN_ICONS.tools) + '</span><span class="bn-cat-text"><span></span><span class="bn-cat-count"></span></span><span class="bn-cat-arrow">' + BN_ARROW + '</span>';
    const labelEl = a.querySelector('.bn-cat-text span');
    labelEl.textContent = strong ? strong.textContent : cat;
    if (strong && strong.dataset.i18n) labelEl.setAttribute('data-i18n', strong.dataset.i18n);
    a.dataset.cat = cat;
    catList.appendChild(a);
  });

  // ---- search sheet ----
  const searchSheet = document.createElement('div');
  searchSheet.className = 'bn-sheet';
  searchSheet.id = 'bn-search-sheet';
  searchSheet.innerHTML = '<div class="bn-backdrop" data-bn-close></div><div class="bn-panel" role="dialog" aria-modal="true" aria-label="' + esc(t('bn.search')) + '"><div class="bn-grabber"></div><div class="bn-search-box">' + BN_ICONS.search + '<input type="search" data-bn-search data-i18n="bn.searchPlaceholder" autocomplete="off" /></div><div class="bn-search-list"></div></div>';
  document.body.appendChild(searchSheet);
  const searchInput = searchSheet.querySelector('[data-bn-search]');
  const searchList = searchSheet.querySelector('.bn-search-list');

  const currentTools = () => [...document.querySelectorAll('.tab-btn')].map((b) => {
    const labelEl = b.querySelector('[data-i18n]');
    return {
      slug: b.dataset.route,
      label: (labelEl && labelEl.textContent) || b.dataset.route,
      cat: b.dataset.category || '',
      text: toolSearchText(b),
    };
  });
  const renderSearch = () => {
    const q = (searchInput.value || '').trim().toLowerCase();
    const matches = currentTools().filter((x) => !q || x.text.includes(q) || x.slug.includes(q) || x.label.toLowerCase().includes(q));
    searchList.innerHTML = '';
    matches.slice(0, 60).forEach((x) => {
      const a = document.createElement('a');
      a.className = 'bn-result';
      a.href = root + 'tools/' + x.slug + '/';
      a.innerHTML = '<span></span><small></small>';
      a.firstElementChild.textContent = x.label;
      a.querySelector('small').textContent = x.cat;
      searchList.appendChild(a);
    });
    if (!matches.length) searchList.innerHTML = '<div class="bn-empty" data-i18n="bn.noResults">' + esc(t('bn.noResults')) + '</div>';
  };
  searchInput.addEventListener('input', renderSearch);
  renderSearch();

  // ---- more sheet (all sections + resource categories) ----
  const moreSheet = document.createElement('div');
  moreSheet.className = 'bn-sheet';
  moreSheet.id = 'bn-more-sheet';
  moreSheet.innerHTML = '<div class="bn-backdrop" data-bn-close></div><div class="bn-panel" role="dialog" aria-modal="true"><div class="bn-grabber"></div><div class="bn-sheet-head"><strong data-i18n="navx.more"></strong><button type="button" class="bn-x" data-bn-close aria-label="' + esc(t('bn.close')) + '">&times;</button></div><div class="bn-more-list"></div></div>';
  document.body.appendChild(moreSheet);
  const moreList = moreSheet.querySelector('.bn-more-list');
  [
    [root + '#home', 'navx.home'], [root + '#library', 'navx.tools'],
    [root + 'categories/ai-tools/', 'navx.ai'], [root + 'blog/', 'navx.blog'],
    [root + 'resources/', 'navx.resources'], [root + '#how-it-works', 'navx.about'],
    [root + 'contact.html', 'navx.contact']
  ].forEach((p) => moreList.appendChild(navLink(p[0], p[1], 'bn-more-link')));
  const moreHead = document.createElement('div');
  moreHead.className = 'bn-more-head';
  moreHead.setAttribute('data-i18n', 'navx.resmenu');
  moreHead.textContent = t('navx.resmenu');
  moreList.appendChild(moreHead);
  RESOURCE_LINKS.forEach((p) => moreList.appendChild(navLink(root + p[1], p[0], 'bn-more-link bn-more-sub')));

  // ---- open / close / active state ----
  const sheets = { categories: catSheet, search: searchSheet, more: moreSheet };
  let activeSheet = null;
  const routeTab = () => {
    const h = window.location.hash || '';
    if (PF_TOOL_SLUG || /^#\/?(tool\/|category\/|library|all)/.test(h)) return 'tools';
    return 'home';
  };
  const setActive = (which) => {
    const target = which || routeTab();
    nav.querySelectorAll('.bn-btn').forEach((b) => {
      const on = b.dataset.bn === target;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  };
  const closeSheets = () => {
    Object.values(sheets).forEach((s) => s.classList.remove('open'));
    nav.querySelectorAll('[aria-expanded]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    document.body.classList.remove('bn-lock');
    activeSheet = null;
    setActive(null);
  };
  const syncCatCounts = () => {
    const cur = (/#\/category\/([^/?#]+)/.exec(window.location.hash || '') || [])[1] || '';
    const curKey = cur.replace(/-tools$/, '');
    catList.querySelectorAll('.bn-cat').forEach((a) => {
      const pill = document.querySelector('#category-pills .cat-pill[data-cat="' + a.dataset.cat + '"] .cat-count');
      a.querySelector('.bn-cat-count').textContent = pill ? pill.textContent : '';
      a.classList.toggle('active', !!curKey && a.dataset.cat === curKey);
    });
  };
  const openSheet = (name) => {
    const sheet = sheets[name];
    if (!sheet) return;
    closeSheets();
    if (name === 'categories') syncCatCounts();
    sheet.classList.add('open');
    document.body.classList.add('bn-lock');
    const btn = nav.querySelector('[data-bn="' + name + '"]');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    activeSheet = name;
    setActive(name);
    if (name === 'search') setTimeout(() => searchInput.focus(), 60);
  };
  nav.querySelectorAll('button[data-bn]').forEach((b) => {
    b.addEventListener('click', () => { if (activeSheet === b.dataset.bn) closeSheets(); else openSheet(b.dataset.bn); });
  });
  Object.values(sheets).forEach((s) => {
    s.querySelectorAll('[data-bn-close]').forEach((el) => el.addEventListener('click', closeSheets));
    s.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeSheets));
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && activeSheet) closeSheets(); });
  window.addEventListener('hashchange', () => { if (!activeSheet) setActive(null); });
  setActive(null);
}

/* ===================== SEARCH ALL TOOLS DROPDOWN ===================== */
const SMART_INDEX=[{"g": "__cat", "t": "Image Tools", "s": "Category · 27 tools", "h": "categories/image/"}, {"g": "__cat", "t": "PDF Tools", "s": "Category · 19 tools", "h": "categories/pdf/"}, {"g": "__cat", "t": "Video & Audio Tools", "s": "Category · 7 tools", "h": "categories/media/"}, {"g": "__cat", "t": "Finance & Business Tools", "s": "Category · 17 tools", "h": "categories/finance/"}, {"g": "__cat", "t": "Student & Education Tools", "s": "Category · 8 tools", "h": "categories/education/"}, {"g": "__cat", "t": "Text & Writing Tools", "s": "Category · 20 tools", "h": "categories/text/"}, {"g": "__cat", "t": "Design & Social Media Tools", "s": "Category · 14 tools", "h": "categories/design/"}, {"g": "__cat", "t": "Documents & Office Tools", "s": "Category · 9 tools", "h": "categories/docs/"}, {"g": "__cat", "t": "Developer & SEO Tools", "s": "Category · 19 tools", "h": "categories/dev/"}, {"g": "__cat", "t": "Daily Utility Tools", "s": "Category · 10 tools", "h": "categories/daily/"}, {"g": "__cat", "t": "AI Tools", "s": "Category · 13 AI tools", "h": "categories/ai-tools/"}, {"g": "__blog", "t": "How to Compress a PDF Without Losing Quality", "s": "Blog · Pdf Tutorials", "h": "blog/how-to-compress-pdf-without-losing-quality/"}, {"g": "__blog", "t": "Merge PDF Files Online – Free Guide", "s": "Blog · Pdf Tutorials", "h": "blog/merge-pdf-files-online-guide/"}, {"g": "__blog", "t": "OCR: Image to Text Guide", "s": "Blog · Ai Tutorials", "h": "blog/ocr-image-to-text-guide/"}, {"g": "__blog", "t": "How to Reduce Image Size for Email and Forms", "s": "Blog · Image Editing", "h": "blog/reduce-image-size-for-email/"}, {"g": "__blog", "t": "AI Background Remover Guide", "s": "Blog · Ai Tutorials", "h": "blog/ai-background-remover-guide/"}, {"g": "__blog", "t": "Photo Editor Complete Guide", "s": "Blog · Image Editing", "h": "blog/photo-editor-complete-guide/"}, {"g": "__blog", "t": "Website Speed Test: What the Scores Mean", "s": "Blog · Seo Guides", "h": "blog/website-speed-test-explained/"}, {"g": "__blog", "t": "PDF to Word vs PDF to JPG", "s": "Blog · Pdf Tutorials", "h": "blog/pdf-to-word-vs-pdf-to-jpg/"}, {"g": "__blog", "t": "MP4 to MP3: Extract Audio Guide", "s": "Blog · Video Editing", "h": "blog/mp4-to-mp3-quality-guide/"}, {"g": "__blog", "t": "QR Scanner Safety: Scan Codes Without Risk", "s": "Blog · Technology", "h": "blog/qr-scanner-safely/"}, {"g": "__blog", "t": "Income Tax Calculator India Guide", "s": "Blog · Tips And Tricks", "h": "blog/income-tax-calculator-india-guide/"}, {"g": "__blog", "t": "Scientific Calculator Trig Guide", "s": "Blog · Online Tools Tutorials", "h": "blog/scientific-calculator-trig-guide/"}, {"g": "__res", "t": "Resume Template (Printable HTML)", "s": "Resource · HTML", "h": "resources/resume-template/"}, {"g": "__res", "t": "Cover Letter Format (Text)", "s": "Resource · TXT", "h": "resources/cover-letter-format/"}, {"g": "__res", "t": "Resume Template (DOCX)", "s": "Resource · DOCX", "h": "resources/resume-template-docx/"}, {"g": "__res", "t": "Invoice Template (Printable HTML)", "s": "Resource · HTML", "h": "resources/invoice-template/"}, {"g": "__res", "t": "Invoice Template (PDF)", "s": "Resource · PDF", "h": "resources/invoice-template-pdf/"}, {"g": "__res", "t": "Invoice Template (Excel)", "s": "Resource · XLSX", "h": "resources/invoice-template-xlsx/"}, {"g": "__res", "t": "Simple Agreement Format (Text)", "s": "Resource · TXT", "h": "resources/agreement-format/"}, {"g": "__res", "t": "Service Agreement (PDF)", "s": "Resource · PDF", "h": "resources/service-agreement-pdf/"}, {"g": "__res", "t": "Letterhead Template (PDF)", "s": "Resource · PDF", "h": "resources/letterhead-template-pdf/"}, {"g": "__res", "t": "Letterhead Template (DOCX)", "s": "Resource · DOCX", "h": "resources/letterhead-template-docx/"}, {"g": "__res", "t": "Certificate Template (PDF)", "s": "Resource · PDF", "h": "resources/certificate-template/"}, {"g": "__res", "t": "Weekly Study Planner (Printable HTML)", "s": "Resource · HTML", "h": "resources/study-planner/"}, {"g": "__res", "t": "Calendar 2026 (PDF, 12 Months)", "s": "Resource · PDF", "h": "resources/calendar-2026/"}, {"g": "__res", "t": "Monthly Budget Sheet (CSV)", "s": "Resource · CSV", "h": "resources/monthly-budget-sheet/"}, {"g": "__res", "t": "Monthly Budget (Excel)", "s": "Resource · XLSX", "h": "resources/monthly-budget-xlsx/"}, {"g": "__res", "t": "Expense Tracker (Excel)", "s": "Resource · XLSX", "h": "resources/expense-tracker-xlsx/"}, {"g": "__res", "t": "Pitch Deck Template (PPTX)", "s": "Resource · PPTX", "h": "resources/pitch-deck-template/"}, {"g": "__res", "t": "Instagram Post Template (PNG)", "s": "Resource · PNG", "h": "resources/instagram-post-template/"}, {"g": "__res", "t": "Facebook Cover Template (PNG)", "s": "Resource · PNG", "h": "resources/facebook-cover-template/"}, {"g": "__res", "t": "YouTube Thumbnail Template (PNG)", "s": "Resource · PNG", "h": "resources/youtube-thumbnail-template/"}, {"g": "__res", "t": "Business Card – Modern (PNG)", "s": "Resource · PNG", "h": "resources/business-card-modern/"}, {"g": "__res", "t": "Business Card – Minimal Dark (PNG)", "s": "Resource · PNG", "h": "resources/business-card-minimal/"}, {"g": "__res", "t": "Sale Poster Template (PNG)", "s": "Resource · PNG", "h": "resources/sale-poster-template/"}, {"g": "__res", "t": "Event Poster Template (PNG)", "s": "Resource · PNG", "h": "resources/event-poster-template/"}, {"g": "__res", "t": "Wedding Invitation Template (PNG)", "s": "Resource · PNG", "h": "resources/wedding-invitation-template/"}, {"g": "__res", "t": "Birthday Card Template (PNG)", "s": "Resource · PNG", "h": "resources/birthday-card-template/"}, {"g": "__res", "t": "Free SVG Icon Pack (12 Icons, ZIP)", "s": "Resource · ZIP", "h": "resources/icon-pack-svg/"}, {"g": "__res", "t": "Urdu & Arabic Fonts Pack (ZIP)", "s": "Resource · ZIP", "h": "resources/urdu-arabic-typography-fonts/"}];
function initToolSearchDropdown() {
  const wrap = document.getElementById('tool-search-wrap');
  const input = document.getElementById('tool-search');
  if (!wrap || !input || document.getElementById('tool-search-dd')) return;

  const dd = document.createElement('div');
  dd.id = 'tool-search-dd';
  dd.className = 'tool-search-dd';
  dd.setAttribute('role', 'listbox');
  dd.hidden = true;
  wrap.appendChild(dd);

  const BOOKMARK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>';
  const catLabel = (key) => {
    const def = CATEGORY_DEFS.find((c) => c.key === key);
    return def ? t(def.i18n) : key;
  };
  let items = [];
  let hl = -1;

  const collect = () => [...document.querySelectorAll('.tab-btn[data-route]')].map((b) => {
    const slug = b.dataset.route;
    const labelEl = b.querySelector('[data-i18n]');
    const key = labelEl && labelEl.dataset.i18n;
    const subKey = TOOL_SUB_KEYS[slug];
    const dict = I18N[currentLang] || I18N.en;
    const iconSvg = b.querySelector('svg');
    return {
      slug,
      title: (labelEl && labelEl.textContent) || slug,
      desc: (subKey && (dict[subKey] || I18N.en[subKey])) || '',
      cat: b.dataset.category || 'daily',
      iconSvg: iconSvg ? iconSvg.cloneNode(true) : null,
      haystack: ((labelEl && labelEl.textContent) || slug) + ' ' + ((subKey && (dict[subKey] || I18N.en[subKey])) || '') + ' ' + catLabel(b.dataset.category) + ' ' + slug,
    };
  }).map((x) => ({ ...x, hay: x.haystack.toLowerCase(), isTool: true }))
    .concat(SMART_INDEX.map((e) => ({ slug: '__x', title: e.t, desc: e.s, cat: e.g, href: e.h, iconSvg: null, isTool: false, hay: (e.t + ' ' + e.s + ' ' + e.g).toLowerCase() })));

  const render = () => {
    items = collect();
    const q = (input.value || '').trim().toLowerCase();
    const matches = q ? items.filter((x) => x.hay.includes(q)) : items;
    dd.innerHTML = '';
    let count = 0;
    CATEGORY_DEFS.concat([{ key: '__cat', label: (window.I18N && I18N[currentLang] && I18N[currentLang]['smart.categories']) || 'Categories' }, { key: '__blog', label: (window.I18N && I18N[currentLang] && I18N[currentLang]['smart.blog']) || 'Blog' }, { key: '__res', label: (window.I18N && I18N[currentLang] && I18N[currentLang]['smart.resources']) || 'Free Resources' }]).forEach((def) => {
      const group = matches.filter((x) => x.cat === def.key);
      if (!group.length) return;
      const head = document.createElement('div');
      head.className = 'tsd-cat';
      head.textContent = def.label || catLabel(def.key);
      dd.appendChild(head);
      group.forEach((x) => {
        const row = document.createElement('div');
        row.className = 'tsd-item';
        row.dataset.slug = x.slug;
        row.setAttribute('role', 'option');
        const link = document.createElement('a');
        link.className = 'tsd-open';
        link.href = (window.PF_ROOT || '') + (x.href || 'tools/' + x.slug + '/');
        const ico = document.createElement('span');
        ico.className = 'tsd-ico';
        if (x.iconSvg) ico.appendChild(x.iconSvg); else ico.innerHTML = '<i data-lucide="wrench"></i>';
        const body = document.createElement('span');
        body.className = 'tsd-body';
        const title = document.createElement('span');
        title.className = 'tsd-title'; title.textContent = x.title;
        const desc = document.createElement('span');
        desc.className = 'tsd-desc'; desc.textContent = x.desc || catLabel(x.cat);
        body.appendChild(title); body.appendChild(desc);
        link.appendChild(ico); link.appendChild(body);
        const fav = document.createElement('button');
        fav.type = 'button';
        fav.className = 'tsd-fav' + (favorites.has(x.slug) ? ' is-fav' : '');
        fav.setAttribute('aria-label', t('fav.pin') + ': ' + x.title);
        fav.innerHTML = BOOKMARK;
        fav.firstChild.setAttribute('fill', favorites.has(x.slug) ? 'currentColor' : 'none');
        fav.addEventListener('click', (e) => {
          e.preventDefault(); e.stopPropagation();
          toggleFavorite(x.slug);
          render();
        });
        row.appendChild(link); if (x.isTool) row.appendChild(fav);
        dd.appendChild(row);
        count++;
      });
    });
    if (!count) {
      const empty = document.createElement('div');
      empty.className = 'tsd-empty';
      empty.textContent = t('bn.noResults');
      const sug = document.createElement('div'); sug.className = 'tsd-suggest';
      ['converter', 'merge-pdf', 'ocr', 'pdf-to-word'].forEach((sl) => {
        const a = document.createElement('a'); a.href = (window.PF_ROOT || '') + 'tools/' + sl + '/'; a.textContent = sl.replace(/-/g, ' '); sug.appendChild(a);
      });
      empty.appendChild(sug);
      dd.appendChild(empty);
    }
    if (!q) {
      let recs = [];
      try { recs = JSON.parse(localStorage.getItem('pf-recent-searches') || '[]'); } catch (e) { recs = []; }
      if (recs.length) {
        const bar = document.createElement('div'); bar.className = 'tsd-recents';
        const lbl = document.createElement('span'); lbl.textContent = t('smart.recent') || 'Recent searches'; lbl.style.cssText = 'font-size:12px;color:var(--muted);align-self:center'; bar.appendChild(lbl);
        recs.forEach((term) => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = term;
          b.addEventListener('click', () => { input.value = term; render(); });
          bar.appendChild(b);
        });
        dd.insertBefore(bar, dd.firstChild);
      }
    }
    hl = -1;
  };

  const rows = () => [...dd.querySelectorAll('.tsd-item')];
  const highlight = (i) => {
    const all = rows();
    if (!all.length) return;
    hl = (i + all.length) % all.length;
    all.forEach((r, k) => r.classList.toggle('hl', k === hl));
    if (all[hl].scrollIntoView) all[hl].scrollIntoView({ block: 'nearest' });
  };
  const open = () => {
    render();
    dd.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    dd.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    hl = -1;
  };

  input.addEventListener('focus', open);
  input.addEventListener('click', open);
  input.addEventListener('input', () => { if (dd.hidden) open(); else render(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (dd.hidden) open(); highlight(hl + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); highlight(hl - 1); }
    else if (e.key === 'Enter') { const qq = (input.value || '').trim(); if (qq) { try { const cur = JSON.parse(localStorage.getItem('pf-recent-searches') || '[]').filter((x) => x !== qq); cur.unshift(qq); localStorage.setItem('pf-recent-searches', JSON.stringify(cur.slice(0, 6))); } catch (e2) {} } if (!dd.hidden && hl >= 0) { e.preventDefault(); rows()[hl].querySelector('.tsd-open').click(); } }
    else if (e.key === 'Escape') { close(); input.blur(); }
  });
  document.addEventListener('pointerdown', (e) => { if (!wrap.contains(e.target)) close(); });
}

let currentToolId = null;
function showTool(id) {
  id = resolveTool(id);
  const targetTab = document.querySelector('.tab-btn[data-route="' + id + '"]');
  if (targetTab && targetTab.classList.contains('filtered-out')) {
    activeCategory = 'all';
    const input = document.getElementById('tool-search'); if (input) input.value = '';
    document.querySelectorAll('#category-pills .cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === 'all'));
    applyFilters();
  }
  // Hide every other panel, not just the previous one: on a direct URL load,
  // refresh or back/forward jump currentToolId can be stale/null while another
  // panel (the default-visible converter) is still on screen.
  document.querySelectorAll('.tool-panel').forEach((p) => { p.hidden = p.id !== 'panel-' + id; });
  const panel = document.getElementById('panel-' + id); if (panel) panel.hidden = false;
  const activeBefore = document.querySelector('.tab-btn.active');
  if (activeBefore && activeBefore !== targetTab) activeBefore.classList.remove('active');
  if (targetTab) targetTab.classList.add('active');
  currentToolId = id;
  setView('tool');
  const backSpan = document.querySelector('#workspace-back span');
  if (backSpan) {
    const m = /category\/([^\/?#]+)/.exec(returnHash || '');
    const def = m ? CATEGORY_DEFS.find((c) => c.key === normalizeCat(m[1])) : null;
    backSpan.textContent = def ? t(def.i18n) : t('grid.back');
    backSpan.removeAttribute('data-i18n');
  }
  syncToolGrid();
  // Let tool-specific widgets refresh instantly when their panel appears.
  document.dispatchEvent(new CustomEvent('pf:toolshown', { detail: { id } }));
}

function normalizeCat(raw) {
  const c = String(raw || '').toLowerCase().replace(/-tools$/, '');
  if (CATEGORY_DEFS.some((d) => d.key === c)) return c;
  return 'all';
}

let returnHash = '#/';
function route() {
  const current = window.location.hash || '#/';
  const raw = current.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  const kind = parts[0] || '';
  const arg = parts[1] || '';
  const hideAll = () => {
    document.querySelectorAll('.tool-panel').forEach((p) => { p.hidden = true; });
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    currentToolId = null;
  };
  const toolRoute = (kind === 'tool' && ROUTES.includes(resolveTool(arg))) || (kind !== 'tool' && ROUTES.includes(resolveTool(kind)));
  if (!toolRoute) returnHash = current;
  // Going home must also return to the top of the front page: without this,
  // tapping Home while scrolled down only swaps the view in place.
  const scrollHomeTop = () => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } };
  if (kind === 'home' || kind === '') { hideAll(); applyLibraryView('home'); scrollHomeTop(); return; }
  if (kind === 'library' || kind === 'view-all' || kind === 'all') {
    hideAll(); applyLibraryView('library');
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { /* no scrollTo */ }
    return;
  }
  if (kind === 'category') {
    hideAll(); applyLibraryView('category/' + arg);
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { /* no scrollTo */ }
    return;
  }
  if (kind === 'tool') {
    if (ROUTES.includes(resolveTool(arg))) { showTool(resolveTool(arg)); return; }
    hideAll(); applyLibraryView('home'); scrollHomeTop(); return;
  }
  if (ROUTES.includes(resolveTool(kind))) { showTool(resolveTool(kind)); return; }
  hideAll(); applyLibraryView('home'); scrollHomeTop();
}

const TOOL_CONFIGS = [
  { id: 'converter', accept: isImage, max: 30, thumbType: 'image', reorder: false, process: procConverter },
  { id: 'compressor', accept: isImage, max: 30, thumbType: 'image', reorder: false, process: procCompressor },
  { id: 'resizer', accept: isImage, max: 30, thumbType: 'image', reorder: false, process: procResizer },
  { id: 'image-to-pdf', accept: isImage, max: 30, thumbType: 'image', reorder: true, process: procImagesToPdf },
  { id: 'merge-pdf', accept: isPdf, max: 30, thumbType: 'pdf', reorder: true, process: procMergePdf },
  { id: 'split-pdf', accept: isPdf, max: 1, thumbType: 'pdf', reorder: false, process: procSplitPdf },
];

async function applyCmsSettings() {
  try {
    if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY || String(window.SUPABASE_URL).indexOf('YOUR_') >= 0) return;
    const base = String(window.SUPABASE_URL).replace(/\/+$/, '');
    const headers = { apikey: window.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + window.SUPABASE_ANON_KEY };
    async function fetchRows(path) {
      const ctrl = new AbortController();
      const to = setTimeout(() => ctrl.abort(), 5000);
      try {
        const r = await fetch(base + '/rest/v1/' + path, { headers, signal: ctrl.signal });
        clearTimeout(to);
        return r.ok ? await r.json() : null;
      } catch (e) { clearTimeout(to); return null; }
    }
    const results = await Promise.all([
      fetchRows('cms_settings?select=key,value'),
      fetchRows('tool_settings?select=slug,enabled&enabled=eq.false'),
      fetchRows('seo_overrides?select=page_key,meta_title,meta_description,canonical_url,robots')
    ]);
    const kv = {};
    (results[0] || []).forEach((r) => { kv[r.key] = r.value; });
    const ap = kv.appearance || {};
    if (ap.color && /^#[0-9a-f]{6}$/i.test(String(ap.color))) document.documentElement.style.setProperty('--primary', ap.color);
    if (ap.font && /^[a-zA-Z][a-zA-Z\s-]{0,40}$/.test(String(ap.font))) document.body.style.fontFamily = "'" + ap.font + "', system-ui, sans-serif";
    const secs = kv.homepage_sections || {};
    Object.keys(secs).forEach((id) => { if (secs[id] === false) { const el = document.getElementById(id); if (el) el.style.display = 'none'; } });
    const maint = kv.maintenance || {};
    if (maint.enabled && !document.getElementById('cms-maintenance')) {
      const ov = document.createElement('div');
      ov.id = 'cms-maintenance';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.94);color:#fff;display:grid;place-items:center;text-align:center;padding:24px;font-size:18px';
      ov.textContent = maint.message || 'We will be back shortly.';
      document.body.appendChild(ov);
    }
    const langs = kv.languages || {};
    if (langs.enabled) {
      Object.keys(langs.enabled).forEach((code) => {
        if (code !== 'en' && langs.enabled[code] === false) {
          document.querySelectorAll('[data-lang="' + code + '"]').forEach((b) => { b.style.display = 'none'; });
          document.querySelectorAll('#lang-more option[value="' + code + '"]').forEach((o) => { o.hidden = true; });
        }
      });
    }
    if (langs.default && I18N[langs.default] && !localStorage.getItem('pf-lang') && typeof setLang === 'function') setLang(langs.default, false);
    const disabled = new Set((results[1] || []).map((r) => r.slug));
    if (disabled.size) {
      document.querySelectorAll('.tab-btn[data-route]').forEach((b) => { if (disabled.has(b.dataset.route)) b.style.display = 'none'; });
      document.querySelectorAll('.tool-card').forEach((c) => { if (disabled.has(c.dataset.card)) c.style.display = 'none'; });
    }
    const menus = kv.menus || {};
    function appendMenuLinks(navSel, items, tag) {
      if (!items || !items.length || document.querySelector('[data-cms-menu="' + tag + '"]')) return;
      const nav = document.querySelector(navSel);
      if (!nav) return;
      items.forEach((it) => {
        const href = String((it && it.url) || '');
        if (!it || !it.label || !(/^https:\/\//.test(href) || href.charAt(0) === '/')) return;
        const a = document.createElement('a');
        a.href = href;
        a.textContent = String(it.label).slice(0, 60);
        a.setAttribute('data-cms-menu', tag);
        nav.appendChild(a);
      });
    }
    appendMenuLinks('header nav', menus.header, 'header');
    appendMenuLinks('footer nav', menus.footer, 'footer');
    const slug0 = (typeof PF_TOOL_SLUG !== 'undefined' && PF_TOOL_SLUG) ? PF_TOOL_SLUG : '';
    const pageKey = slug0 ? 'tool:' + slug0 : 'home';
    const seo = (results[2] || []).find((r) => r.page_key === pageKey);
    if (seo) {
      if (seo.meta_title) document.title = seo.meta_title;
      if (seo.meta_description) { const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', seo.meta_description); }
      if (seo.robots) { let mr = document.querySelector('meta[name="robots"]'); if (!mr) { mr = document.createElement('meta'); mr.name = 'robots'; document.head.appendChild(mr); } mr.setAttribute('content', seo.robots); }
      if (seo.canonical_url && String(seo.canonical_url).indexOf('https://freetoolspro.app/') === 0) { const canon = document.querySelector('link[rel="canonical"]'); if (canon) canon.setAttribute('href', seo.canonical_url); }
    }
  } catch (e) { /* CMS settings are additive; the site works without them. */ }
}

/* ===================== UNIFIED NAVIGATION (desktop + mobile) ===================== */
const RESOURCE_LINKS = [
  ['navx.templates', 'resources/'],
  ['navx.resume', 'resources/category/resume-templates/'],
  ['navx.invoice', 'resources/category/invoice-templates/'],
  ['navx.presentation', 'resources/category/presentation-templates/'],
  ['navx.fonts', 'resources/category/free-fonts/'],
  ['navx.icons', 'resources/category/free-icons/'],
  ['navx.certificates', 'resources/category/certificate-templates/'],
  ['navx.calendars', 'resources/category/calendar-templates/'],
];
function navLink(href, i18nKey, cls) {
  const a = document.createElement('a');
  if (cls) a.className = cls;
  a.href = href;
  a.setAttribute('data-i18n', i18nKey);
  a.textContent = t(i18nKey);
  return a;
}
function enhanceMainNav() {
  const bar = document.querySelector('.top-links');
  if (!bar || bar.dataset.navEnhanced) return;
  bar.dataset.navEnhanced = '1';
  const root = window.PF_ROOT || '';
  bar.innerHTML = '';
  bar.appendChild(navLink(root + '#home', 'navx.home', 'active'));
  bar.appendChild(navLink(root + '#library', 'navx.tools'));
  bar.appendChild(navLink(root + 'categories/ai-tools/', 'navx.ai'));
  bar.appendChild(navLink(root + 'blog/', 'navx.blog'));
  const resWrap = document.createElement('span');
  resWrap.className = 'nav-dropdown';
  resWrap.appendChild(navLink(root + 'resources/', 'navx.resources'));
  const sub = document.createElement('span');
  sub.className = 'nav-dropdown-menu';
  sub.setAttribute('role', 'menu');
  RESOURCE_LINKS.forEach((p) => sub.appendChild(navLink(root + p[1], p[0])));
  resWrap.appendChild(sub);
  bar.appendChild(resWrap);
  bar.appendChild(navLink(root + '#how-it-works', 'navx.about'));
  bar.appendChild(navLink(root + 'contact.html', 'navx.contact'));
  // Always-visible mobile quick navigation. Its styles are injected here so a
  // stale cached tool-ui.css can never render it as raw text.
  if (!document.getElementById('mq-critical-style')) {
    var st = document.createElement('style');
    st.id = 'mq-critical-style';
    st.textContent = '#mobile-quick-nav{display:none}' +
      '@media(max-width:899px){' +
      '.app-header{overflow:hidden}' +
      '.app-header>div:first-child{width:100%!important;max-width:100%!important;box-sizing:border-box!important;gap:7px!important;padding:8px 10px!important}' +
      '.app-header .brand{flex:0 1 auto!important;min-width:0!important;gap:7px!important}' +
      '.app-header .brand-mark{width:31px!important;height:31px!important;flex:0 0 auto!important}' +
      '.app-header .brand-copy{min-width:0!important;overflow:hidden!important}' +
      '.app-header .brand-name{display:block!important;max-width:130px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;font-size:13px!important}' +
      '.app-header .brand-sub{display:block!important;max-width:150px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;font-size:8px!important}' +
      '.app-header .lang-more{flex:0 0 auto!important;padding:4px 6px!important;gap:3px!important}' +
      '.app-header .lang-more select{max-width:62px!important;font-size:11px!important}' +
      '.app-header .icon-btn{flex:0 0 auto!important;width:30px!important;height:30px!important;display:grid!important;place-items:center!important;margin-inline-start:auto!important}' +
      'a{text-decoration:none!important}' +
      '#mobile-quick-nav{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:8px;overflow-x:auto;padding:10px 12px 12px;' +
      'background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--primary-soft, #eef2ff) 50%,#fff));' +
      'border-bottom:1px solid var(--border,#e5e7eb);scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
      '#mobile-quick-nav::-webkit-scrollbar{display:none}' +
      '#mobile-quick-nav .mq-link{display:inline-flex!important;align-items:center;gap:7px;flex:0 0 auto;' +
      'padding:9px 15px!important;border-radius:999px!important;border:1px solid var(--border,#e5e7eb)!important;' +
      'background:#fff!important;color:#334155!important;font-size:13.5px!important;font-weight:750!important;' +
      'text-decoration:none!important;white-space:nowrap;box-shadow:0 2px 8px rgba(16,24,40,.06);transition:.16s}' +
      '#mobile-quick-nav .mq-link svg{width:15px;height:15px;flex:none;color:var(--primary,#4f46e5)}' +
      '#mobile-quick-nav .mq-link:hover,#mobile-quick-nav .mq-link.active{' +
      'background:linear-gradient(135deg,var(--primary,#4f46e5),#2563eb)!important;color:#fff!important;' +
      'border-color:transparent!important;box-shadow:0 4px 14px rgba(79,70,229,.28)}' +
      '#mobile-quick-nav .mq-link.active svg{color:#fff}' +
      '#mobile-quick-nav .mq-link:focus-visible{outline:2px solid var(--primary,#4f46e5);outline-offset:2px}}';
    document.head.appendChild(st);
  }
  var quick = document.getElementById('mobile-quick-nav');
  if (!quick) {
    quick = document.createElement('nav');
    quick.id = 'mobile-quick-nav';
    quick.setAttribute('aria-label', t('bn.nav'));
    var MQ_ICONS = {
      'navx.home': '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z"/>',
      'navx.tools': '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
      'navx.ai': '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>',
      'navx.blog': '<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
      'navx.resources': '<path d="M4 7h16v13H4z"/><path d="M4 7l2-4h12l2 4"/><path d="M9 11h6"/>',
      'navx.about': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
      'navx.contact': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
    };
    [
      [root + '#home', 'navx.home'], [root + '#library', 'navx.tools'],
      [root + 'categories/ai-tools/', 'navx.ai'], [root + 'blog/', 'navx.blog'],
      [root + 'resources/', 'navx.resources'], [root + '#how-it-works', 'navx.about'],
      [root + 'contact.html', 'navx.contact']
    ].forEach((p) => {
      var a = navLink(p[0], p[1], 'mq-link');
      if (p[1] === 'navx.home') a.classList.add('active');
      if (MQ_ICONS[p[1]]) {
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = MQ_ICONS[p[1]];
        a.insertBefore(svg, a.firstChild);
      }
      quick.appendChild(a);
    });
    var header = document.querySelector('.app-header');
    if (header && header.parentNode) header.parentNode.insertBefore(quick, header.nextSibling);
    else document.body.insertBefore(quick, document.body.firstChild);
  }
}

async function init() {
  enhanceMainNav();
  // Theme: saved choice, else OS preference.
  const savedTheme = localStorage.getItem('pf-theme');
  setTheme(savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.getElementById('theme-toggle').addEventListener('click', () => {
    setTheme(!document.documentElement.classList.contains('dark'));
  });

  // Language switcher (native buttons + global dropdown).
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => chooseLang(b.dataset.lang)));
  const moreSel = document.getElementById('lang-more');
  if (moreSel) {
    Object.keys(LANG_NAMES).forEach((code) => {
      const op = document.createElement('option');
      op.value = code; op.textContent = LANG_NAMES[code];
      moreSel.appendChild(op);
    });
    moreSel.addEventListener('change', () => chooseLang(moreSel.value));
    moreSel.value = currentLang;
  }

  // Libraries (CDN first, local fallback handled inside).
  await ensureLibraries();

  // Build core tools, then the added tools from tools-extra.js.
  TOOL_CONFIGS.forEach((cfg) => {
    const app = new ToolApp(cfg);
    tools.push(app);
    app.syncSegments();
    app.renderList();
    app.renderOutput();
  });
  if (typeof initExtraTools === 'function') initExtraTools();
  if (typeof initDailyTools === 'function') initDailyTools();
  if (typeof initProTools === 'function') initProTools();
  if (typeof initMoreTools === 'function') initMoreTools();
  if (typeof initWasmTools === 'function') initWasmTools();
  if (typeof initNewTools === 'function') initNewTools();
  if (typeof initFormTools === 'function') initFormTools();
  // On a /tools/<slug>/ page the header links must return to the app root,
  // not just change the hash on the tool page (a refresh would reopen the tool).
  if (PF_TOOL_SLUG) {
    const root = window.PF_ROOT || '../../';
    document.querySelectorAll('header a[href="#home"], header a[href="#library"]').forEach((a) => {
      a.setAttribute('href', a.getAttribute('href') === '#library' ? root + '#/library' : root);
    });
  }
  // Deep link: a /tools/<slug>/ page opens its tool when the URL has no hash.
  // Any existing hash (home, library, category, another tool) wins, so a
  // refresh never reopens a tool the visitor already navigated away from.
  const pageSlug = resolveTool(PF_TOOL_SLUG);
  if (PF_TOOL_SLUG && ROUTES.includes(pageSlug) && !window.location.hash) {
    const tab = document.querySelector('.tab-btn[data-route="' + pageSlug + '"]');
    if (tab) tab.classList.remove('filtered-out');
    window.location.hash = '#/tool/' + pageSlug;
  }
  try {
    const toolParam = resolveTool(new URLSearchParams(location.search).get('t') || '');
    if (toolParam && ROUTES.includes(toolParam)) {
      openToolBySlug(toolParam);
      // Per-tool <title>/description so the page is not a generic duplicate.
      const tabLabel = document.querySelector('.tab-btn[data-route="' + toolParam + '"] span');
      const niceName = tabLabel && tabLabel.textContent ? tabLabel.textContent : toolParam;
      document.title = niceName + ' \u2014 FreeToolsPro';
      const md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute('content', niceName + ' \u2014 free, private, browser-based tool on FreeToolsPro. No upload, works on mobile and desktop.');
      const canon = document.querySelector('link[rel="canonical"]');
      if (canon) canon.setAttribute('href', 'https://freetoolspro.app/tool.html?t=' + encodeURIComponent(toolParam));
    }
  } catch (e) { /* no URLSearchParams */ }
  if (typeof initPremiumUI === 'function') initPremiumUI();
  if (typeof initToolLibrary === 'function') initToolLibrary();
  initBottomNav();
  initToolSearchDropdown();

  initFavorites();
  addDropzoneBadges();
  buildToolGrid();
  applyCmsSettings();
  bindWorkspaceBar();
  initPalette();
  registerPWA();
  bindFinder();
  applyFilters();

  // Apply saved language, or auto-detect the visitor's language on first visit.
  applyToolDisplayNames();
  bootLang();

  // Clipboard fallback: if the native file picker is unavailable (some
  // embedded webviews), pasting an image adds it to the active tool.
  document.addEventListener('paste', (e) => {
    const clip = e.clipboardData || window.clipboardData;
    const files = clip && clip.files ? [...clip.files].filter((f) => f && (f.size > 0 || f.name)) : [];
    if (!files.length) return;
    const active = tools.find((x) => !x.root.hidden);
    if (!active) return;
    e.preventDefault();
    active.addFiles(files);
    toast(t('toast.done') + ' (' + files.length + ')', 'ok');
  });

  // A reload of the app root must land on Home, not on a tool hash left over
  // from an earlier in-page navigation. Dedicated /tools/<slug>/ pages are the
  // supported way to deep-link a tool and are not affected (PF_TOOL_SLUG).
  if (!PF_TOOL_SLUG) {
    let navType = '';
    try {
      navType = (performance.getEntriesByType('navigation')[0] || {}).type || '';
      if (!navType && performance.navigation) navType = performance.navigation.type === 1 ? 'reload' : '';
    } catch (e) { /* performance API unavailable */ }
    const m = /^#\/?(?:tool\/)?([^/?#]+)/.exec(window.location.hash || '');
    if (navType === 'reload' && m && ROUTES.includes(m[1])) {
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) { /* history blocked */ }
    }
  }

  // Hash routing.
  document.querySelectorAll('.tab-btn').forEach((b) => b.addEventListener('click', () => { window.location.hash = b.dataset.route; }));
  window.addEventListener('hashchange', route);
  // Tapping Home while already on the home view changes no hash, so no
  // hashchange fires and the page stays scrolled down — scroll to the top.
  document.querySelectorAll('a[href="#home"], a[href="#/"]').forEach((a) => {
    a.addEventListener('click', () => {
      const h = window.location.hash || '#/';
      if (h === '#/' || h === '#home') {
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
      }
    });
  });
  if (!window.location.hash) window.location.replace('#/');
  route();
}

document.addEventListener('DOMContentLoaded', init);
