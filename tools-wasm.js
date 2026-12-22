/* ============================================================================
   FreeToolsPro — tools-wasm.js
   13 pro tools. Heavy WASM/AI libraries load ONLY when their tool is opened.
   ============================================================================ */
'use strict';

const WASM_I18N = {
  en: {
    'nav.pdfRedact': 'PDF Redact', 'nav.pdfAnnotate': 'PDF Annotate', 'nav.pdfCompare': 'PDF Compare',
    'nav.pdfBates': 'Bates Stamp', 'nav.bgRemove': 'BG Remover', 'nav.upscaler': 'Upscaler',
    'nav.passportSheet': 'Passport Sheet', 'nav.vectorTrace': 'Vector Trace', 'nav.videoCompress': 'Video / GIF',
    'nav.audioCut': 'Audio Cutter', 'nav.resume': 'Resume Builder', 'nav.bulkCodes': 'Bulk Codes', 'nav.schemaGen': 'SEO Schema',
    'pdr.title': 'Redact / Blackout PDF Text', 'pdr.desc': 'Draw black boxes over sensitive details and flatten pages so text cannot be recovered.',
    'pdr.page': 'Page', 'pdr.apply': 'Apply & Export PDF',
    'pda.title': 'PDF Form Filler & Annotator', 'pda.desc': 'Click anywhere to add text, a checkmark or today’s date, then export.',
    'pda.page': 'Page', 'pda.type': 'Annotation', 'pda.text': 'Text', 'pda.check': 'Checkmark ✓', 'pda.date': "Today's date",
    'pda.textValue': 'Text value', 'pda.size': 'Font size', 'pda.hint': 'Click on the page to place an annotation.', 'pda.save': 'Save Annotated PDF',
    'pdc.title': 'Compare Two PDFs', 'pdc.desc': 'Extract text from both files and highlight added and removed text.',
    'pdc.original': 'Original PDF', 'pdc.revised': 'Revised PDF',
    'pdb.title': 'Bates Numbering & Headers', 'pdb.desc': 'Stamp sequential document numbers plus header and footer on every page.',
    'pdb.prefix': 'Prefix', 'pdb.start': 'Start number', 'pdb.header': 'Header text', 'pdb.footer': 'Footer text', 'pdb.apply': 'Stamp PDF',
    'bgr.title': 'AI Background Remover', 'bgr.desc': 'Remove backgrounds locally with on-device AI, or a smart color fallback.',
    'bgr.action': 'Remove Background', 'bgr.fallback': 'AI model unavailable here — smart color fallback used instead.',
    'ups.title': 'Photo Upscaler & Sharpener', 'ups.desc': 'Upscale 2x or 4x with bicubic resampling and unsharp masking.',
    'ups.factor': 'Scale', 'ups.sharpen': 'Sharpen', 'ups.format': 'Format', 'ups.apply': 'Upscale Image',
    'ps.title': 'Bulk Passport Photo Sheet', 'ps.desc': 'Crop one photo and print 8–32 copies on A4 or 4×6 at 300 DPI.',
    'ps.photoSize': 'Photo size', 'ps.paper': 'Paper', 'ps.count': 'Copies', 'ps.guides': 'Cut guides', 'ps.on': 'On', 'ps.off': 'Off',
    'ps.build': 'Build Sheet',
    'vt.title': 'Vector Tracer — Image to SVG', 'vt.desc': 'Trace logos and sketches into crisp scalable SVG, locally.',
    'vt.colors': 'Colors', 'vt.smooth': 'Smoothing', 'vt.trace': 'Trace to SVG', 'vt.downloadSvg': 'Download SVG',
    'vt.unavailable': 'Vector tracer could not load — check your connection.',
    'vc.title': 'Video Compressor & GIF Converter', 'vc.desc': 'Compress video or make a GIF in your browser with ffmpeg.wasm.',
    'vc.mode': 'Mode', 'vc.compress': 'Compress MP4', 'vc.gif': 'Convert to GIF', 'vc.crf': 'Compression quality',
    'vc.drop': 'Drop a video', 'vc.action': 'Process Video', 'vc.unsupported': 'ffmpeg.wasm needs a desktop browser with WebAssembly support.',
    'ac.title': 'Audio Cutter & Ringtone Maker', 'ac.desc': 'Trim audio by dragging waveform handles, add fades and export WAV.',
    'ac.drop': 'Drop an audio file', 'ac.start': 'Start', 'ac.end': 'End', 'ac.fadeIn': 'Fade in', 'ac.fadeOut': 'Fade out', 'ac.export': 'Export WAV',
    'rs.title': 'ATS Resume / CV Builder', 'rs.desc': 'Fill in your details, pick a clean ATS-safe template and export a PDF.',
    'rs.template': 'Template', 'rs.modern': 'Modern', 'rs.classic': 'Classic', 'rs.minimal': 'Minimal', 'rs.name': 'Full name',
    'rs.contact': 'Contact', 'rs.summary': 'Summary', 'rs.experience': 'Work experience', 'rs.education': 'Education',
    'rs.skills': 'Skills', 'rs.languages': 'Languages', 'rs.preview': 'Live preview',
    'bc.title': 'Bulk QR & Barcode Generator', 'bc.desc': 'Generate dozens of labeled codes from a list and download a ZIP.',
    'bc.type': 'Type', 'bc.input': 'One value per line', 'bc.upload': 'Or upload .csv / .txt', 'bc.generate': 'Generate All',
    'sg.title': 'Schema & SEO Meta Generator', 'sg.desc': 'Create JSON-LD structured data and Open Graph meta tags.',
    'sg.type': 'Schema type', 'sg.name': 'Name / title', 'sg.url': 'URL', 'sg.descField': 'Description', 'sg.image': 'Image URL',
    'sg.generate': 'Generate', 'sg.jsonld': 'JSON-LD', 'sg.metaTags': 'Meta tags', 'sg.copyJson': 'Copy JSON-LD', 'sg.copyMeta': 'Copy Meta Tags',
    'wasm.loading': 'Loading engine…', 'wasm.ready': 'Ready', 'wasm.done': 'Done',
  },

  ur: {
    'nav.pdfRedact': 'PDF چھپانا', 'nav.pdfAnnotate': 'PDF نوٹ', 'nav.pdfCompare': 'PDF موازنہ',
    'nav.pdfBates': 'نمبر لگانا', 'nav.bgRemove': 'پس منظر ہٹانا', 'nav.upscaler': 'بڑا کرنا',
    'nav.passportSheet': 'پاسپورٹ شیٹ', 'nav.vectorTrace': 'ویکٹر ٹریس', 'nav.videoCompress': 'ویڈیو / GIF',
    'nav.audioCut': 'آڈیو کاٹنا', 'nav.resume': 'CV بنانا', 'nav.bulkCodes': 'بچ کوڈ', 'nav.schemaGen': 'SEO اسکیما',
    'pdr.title': 'PDF متن چھپانا', 'pdr.desc': 'حساس معلومات پر سیاہ خانے کھینچیں تاکہ متن واپس نہ آ سکے۔', 'pdr.page': 'صفحہ', 'pdr.apply': 'لاگو کر کے محفوظ کریں',
    'pda.title': 'PDF فارم بھرنا اور نوٹ', 'pda.desc': 'صفحے پر کسی بھی جگہ متن، نشان یا تاریخ لگائیں۔',
    'pda.page': 'صفحہ', 'pda.type': 'نوٹ کی قسم', 'pda.text': 'متن', 'pda.check': 'نشان ✓', 'pda.date': 'آج کی تاریخ',
    'pda.textValue': 'متن', 'pda.size': 'فونٹ سائز', 'pda.hint': 'نوٹ لگانے کے لیے صفحے پر کلک کریں۔', 'pda.save': 'PDF محفوظ کریں',
    'pdc.title': 'دو PDF کا موازنہ', 'pdc.desc': 'دونوں فائلوں کا متن نکالیں اور فرق نمایاں کریں۔', 'pdc.original': 'اصل PDF', 'pdc.revised': 'ترمیم شدہ PDF',
    'pdb.title': 'بیٹس نمبرنگ اور ہیڈر', 'pdb.desc': 'ہر صفحے پر ترتیب وار نمبر، ہیڈر اور فوٹر لگائیں۔',
    'pdb.prefix': 'پریفکس', 'pdb.start': 'شروعاتی نمبر', 'pdb.header': 'ہیڈر متن', 'pdb.footer': 'فوٹر متن', 'pdb.apply': 'نمبر لگائیں',
    'bgr.title': 'AI پس منظر ہٹانا', 'bgr.desc': 'ڈیوائس پر AI سے یا سمارٹ رنگ فallback سے پس منظر ہٹائیں۔',
    'bgr.action': 'پس منظر ہٹائیں', 'bgr.fallback': 'یہاں AI ماڈل دستیاب نہیں — سمارٹ فلیٹ بیک گراؤنڈ استعمال ہوا۔',
    'ups.title': 'فوٹو بڑا کرنا اور تیز کرنا', 'ups.desc': '2x یا 4x بڑا کریں، بائیکیوبک اور ان شارپ ماسک کے ساتھ۔',
    'ups.factor': 'تناسب', 'ups.sharpen': 'تیز کرنا', 'ups.format': 'فارمیٹ', 'ups.apply': 'تصویر بڑی کریں',
    'ps.title': 'پاسپورٹ فوٹو شیٹ', 'ps.desc': 'ایک تصویر کاٹ کر A4 یا 4×6 پر 8–32 کاپیاں چھاپیں۔',
    'ps.photoSize': 'تصویر کا سائز', 'ps.paper': 'کاغذ', 'ps.count': 'کاپیاں', 'ps.guides': 'کٹ لکیریں', 'ps.on': 'آن', 'ps.off': 'آف', 'ps.build': 'شیٹ بنائیں',
    'vt.title': 'ویکٹر ٹریس — SVG', 'vt.desc': 'لوگو اور اسکیچ کو قابلِ توسیع SVG میں بدلیں۔',
    'vt.colors': 'رنگ', 'vt.smooth': 'ہمواری', 'vt.trace': 'SVG بنائیں', 'vt.downloadSvg': 'SVG ڈاؤن لوڈ', 'vt.unavailable': 'ویکٹر ٹریسر لوڈ نہیں ہو سکا۔',
    'vc.title': 'ویڈیو کمپریس اور GIF', 'vc.desc': 'ffmpeg.wasm سے ویڈیو کمپریس کریں یا GIF بنائیں۔',
    'vc.mode': 'موڈ', 'vc.compress': 'MP4 کمپریس', 'vc.gif': 'GIF بنائیں', 'vc.crf': 'کمپریشن کوالٹی', 'vc.drop': 'ویڈیو چھوڑیں',
    'vc.action': 'ویڈیو پر عمل', 'vc.unsupported': 'ffmpeg.wasm کے لیے ڈیسک ٹاپ براؤزر اور WebAssembly چاہیے۔',
    'ac.title': 'آڈیو کاٹنا اور رنگ ٹون', 'ac.desc': 'ویو فارم پر ہینڈل کھینچ کر آڈیو کاٹیں، فیڈ شامل کریں۔',
    'ac.drop': 'آڈیو فائل چھوڑیں', 'ac.start': 'شروع', 'ac.end': 'آخر', 'ac.fadeIn': 'فیڈ اِن', 'ac.fadeOut': 'فیڈ آؤٹ', 'ac.export': 'WAV محفوظ کریں',
    'rs.title': 'ATS ریزیومیو بنانا', 'rs.desc': 'تفصیلات بھریں، ATS-محفوظ ٹیمپلیٹ چنیں اور PDF محفوظ کریں۔',
    'rs.template': 'ٹیمپلیٹ', 'rs.modern': 'جدید', 'rs.classic': 'کلاسیکی', 'rs.minimal': 'سادہ', 'rs.name': 'مکمل نام',
    'rs.contact': 'رابطہ', 'rs.summary': 'خلاصہ', 'rs.experience': 'کام کا تجربہ', 'rs.education': 'تعلیم', 'rs.skills': 'مہارتیں', 'rs.languages': 'زبانیں', 'rs.preview': 'لائیو پریویو',
    'bc.title': 'بچ QR اور بارکوڈ', 'bc.desc': 'فہرست سے درجنوں کوڈ بنائیں اور ZIP محفوظ کریں۔',
    'bc.type': 'قسم', 'bc.input': 'ایک لائن میں ایک قدر', 'bc.upload': 'یا .csv / .txt اپلوڈ', 'bc.generate': 'سب بنائیں',
    'sg.title': 'اسکیما اور SEO میٹا', 'sg.desc': 'JSON-LD اور Open Graph ٹیگز بنائیں۔',
    'sg.type': 'اسکیما قسم', 'sg.name': 'نام / عنوان', 'sg.url': 'لنک', 'sg.descField': 'تفصیل', 'sg.image': 'تصویر کا لنک',
    'sg.generate': 'بنائیں', 'sg.jsonld': 'JSON-LD', 'sg.metaTags': 'میٹا ٹیگز', 'sg.copyJson': 'JSON-LD کاپی', 'sg.copyMeta': 'میٹا کاپی',
    'wasm.loading': 'انجن لوڈ ہو رہا ہے…', 'wasm.ready': 'تیار', 'wasm.done': 'مکمل',
  },

  ar: {
    'nav.pdfRedact': 'حجب PDF', 'nav.pdfAnnotate': 'تعليقات PDF', 'nav.pdfCompare': 'مقارنة PDF',
    'nav.pdfBates': 'ترقيم باتس', 'nav.bgRemove': 'إزالة الخلفية', 'nav.upscaler': 'تكبير الصورة',
    'nav.passportSheet': 'صور جواز السفر', 'nav.vectorTrace': 'تحويل إلى متجه', 'nav.videoCompress': 'فيديو / GIF',
    'nav.audioCut': 'قص الصوت', 'nav.resume': 'بناء السيرة', 'nav.bulkCodes': 'رموز جماعية', 'nav.schemaGen': 'مخطط SEO',
    'pdr.title': 'حجب نصوص PDF', 'pdr.desc': 'ارسم مربعات سوداء على البيانات الحساسة وادمج الصفحات حتى لا يمكن استرجاع النص.',
    'pdr.page': 'الصفحة', 'pdr.apply': 'تطبيق وتصدير PDF',
    'pda.title': 'ملء PDF والتعليقات', 'pda.desc': 'انقر في أي مكان لإضافة نص أو علامة أو تاريخ ثم صدّر الملف.',
    'pda.page': 'الصفحة', 'pda.type': 'نوع التعليق', 'pda.text': 'نص', 'pda.check': 'علامة ✓', 'pda.date': 'تاريخ اليوم',
    'pda.textValue': 'النص', 'pda.size': 'حجم الخط', 'pda.hint': 'انقر على الصفحة لإضافة تعليق.', 'pda.save': 'حفظ PDF المعلّق',
    'pdc.title': 'مقارنة ملفين PDF', 'pdc.desc': 'استخرج نص الملفين وأظهر الإضافات والحذوفات.', 'pdc.original': 'PDF الأصلي', 'pdc.revised': 'PDF المعدّل',
    'pdb.title': 'ترقيم باتس والرؤوس', 'pdb.desc': 'اطبع أرقاماً متسلسلة مع ترويسة وتذييل على كل صفحة.',
    'pdb.prefix': 'البادئة', 'pdb.start': 'رقم البداية', 'pdb.header': 'نص الترويسة', 'pdb.footer': 'نص التذييل', 'pdb.apply': 'ختم PDF',
    'bgr.title': 'إزالة الخلفية بالذكاء الاصطناعي', 'bgr.desc': 'أزل الخلفية محلياً بالذكاء الاصطناعي أو بالبديل اللوني.',
    'bgr.action': 'إزالة الخلفية', 'bgr.fallback': 'نموذج الذكاء الاصطناعي غير متاح — تم استخدام البديل اللوني.',
    'ups.title': 'تكبير الصورة والشحذ', 'ups.desc': 'كبّر 2x أو 4x مع إعادة أخذ العينات والشحذ.',
    'ups.factor': 'المقياس', 'ups.sharpen': 'الشحذ', 'ups.format': 'الصيغة', 'ups.apply': 'تكبير الصورة',
    'ps.title': 'جدول صور جواز السفر', 'ps.desc': 'اقطع صورة واحدة واطبع 8 إلى 32 نسخة على A4 أو 4×6.',
    'ps.photoSize': 'حجم الصورة', 'ps.paper': 'الورق', 'ps.count': 'النسخ', 'ps.guides': 'خطوط القص', 'ps.on': 'مفعّل', 'ps.off': 'متوقف', 'ps.build': 'إنشاء الجدول',
    'vt.title': 'التحويل إلى متجه SVG', 'vt.desc': 'حوّل الشعارات والرسومات إلى SVG قابل للتحجيم محلياً.',
    'vt.colors': 'الألوان', 'vt.smooth': 'التنعيم', 'vt.trace': 'تحويل إلى SVG', 'vt.downloadSvg': 'تنزيل SVG', 'vt.unavailable': 'تعذر تحميل أداة التتبع.',
    'vc.title': 'ضغط الفيديو وتحويل GIF', 'vc.desc': 'اضغط الفيديو أو أنشئ GIF في متصفحك باستخدام ffmpeg.wasm.',
    'vc.mode': 'الوضع', 'vc.compress': 'ضغط MP4', 'vc.gif': 'تحويل إلى GIF', 'vc.crf': 'جودة الضغط', 'vc.drop': 'أفلت فيديو',
    'vc.action': 'معالجة الفيديو', 'vc.unsupported': 'ffmpeg.wasm يحتاج متصفح مكتب يدعم WebAssembly.',
    'ac.title': 'قص الصوت وصنع النغمة', 'ac.desc': 'قص الصوت بسحب مقابض الموجة وأضف تلاشياً وصدّر WAV.',
    'ac.drop': 'أفلت ملف صوت', 'ac.start': 'البداية', 'ac.end': 'النهاية', 'ac.fadeIn': 'تلاشي الدخول', 'ac.fadeOut': 'تلاشي الخروج', 'ac.export': 'تصدير WAV',
    'rs.title': 'بناء سيرة ذاتية ATS', 'rs.desc': 'أدخل بياناتك واختر قالباً آمناً لـ ATS وصدّر PDF.',
    'rs.template': 'القالب', 'rs.modern': 'حديث', 'rs.classic': 'كلاسيكي', 'rs.minimal': 'بسيط', 'rs.name': 'الاسم الكامل',
    'rs.contact': 'بيانات الاتصال', 'rs.summary': 'الملخص', 'rs.experience': 'الخبرة العملية', 'rs.education': 'التعليم', 'rs.skills': 'المهارات', 'rs.languages': 'اللغات', 'rs.preview': 'معاينة مباشرة',
    'bc.title': 'مولّد QR والباركود الجماعي', 'bc.desc': 'ولّد العشرات من الرموز من قائمة وصدّرها في ZIP.',
    'bc.type': 'النوع', 'bc.input': 'قيمة واحدة في كل سطر', 'bc.upload': 'أو ارفع .csv / .txt', 'bc.generate': 'توليد الكل',
    'sg.title': 'مولّد المخطط ووسوم SEO', 'sg.desc': 'أنشئ JSON-LD ووسوم Open Graph.',
    'sg.type': 'نوع المخطط', 'sg.name': 'الاسم / العنوان', 'sg.url': 'الرابط', 'sg.descField': 'الوصف', 'sg.image': 'رابط الصورة',
    'sg.generate': 'توليد', 'sg.jsonld': 'JSON-LD', 'sg.metaTags': 'وسوم الميتا', 'sg.copyJson': 'نسخ JSON-LD', 'sg.copyMeta': 'نسخ الوسوم',
    'wasm.loading': 'جارٍ تحميل المحرك…', 'wasm.ready': 'جاهز', 'wasm.done': 'تم',
  },

  hi: {
    'nav.pdfRedact': 'PDF छुपाएँ', 'nav.pdfAnnotate': 'PDF टिप्पणी', 'nav.pdfCompare': 'PDF तुलना',
    'nav.pdfBates': 'बेट्स नंबर', 'nav.bgRemove': 'बैकग्राउंड हटाएँ', 'nav.upscaler': 'अपस्केलर',
    'nav.passportSheet': 'पासपोर्ट शीट', 'nav.vectorTrace': 'वेक्टर ट्रेस', 'nav.videoCompress': 'वीडियो / GIF',
    'nav.audioCut': 'ऑडियो कट', 'nav.resume': 'रीज्यूमे', 'nav.bulkCodes': 'बल्क कोड', 'nav.schemaGen': 'SEO स्कीमा',
    'pdr.title': 'PDF टेक्स्ट ब्लैकआउट', 'pdr.desc': 'संवेदनशील जानकारी पर काले बॉक्स खींचें ताकि टेक्स्ट वापस न आ सके।',
    'pdr.page': 'पृष्ठ', 'pdr.apply': 'लागू करें और निर्यात करें',
    'pda.title': 'PDF फ़ॉर्म भरें और टिप्पणी', 'pda.desc': 'पृष्ठ पर कहीं भी टेक्स्ट, निशान या तारीख जोड़ें।',
    'pda.page': 'पृष्ठ', 'pda.type': 'टिप्पणी प्रकार', 'pda.text': 'टेक्स्ट', 'pda.check': 'निशान ✓', 'pda.date': 'आज की तारीख',
    'pda.textValue': 'टेक्स्ट मान', 'pda.size': 'फ़ॉन्ट आकार', 'pda.hint': 'टिप्पणी जोड़ने के लिए पृष्ठ पर क्लिक करें।', 'pda.save': 'PDF सहेजें',
    'pdc.title': 'दो PDF की तुलना', 'pdc.desc': 'दोनों फ़ाइलों का टेक्स्ट निकालें और अंतर दिखाएँ।', 'pdc.original': 'मूल PDF', 'pdc.revised': 'संशोधित PDF',
    'pdb.title': 'बेट्स नंबरिंग और हेडर', 'pdb.desc': 'हर पृष्ठ पर क्रमांक, हेडर और फ़ुटर लगाएँ।',
    'pdb.prefix': 'प्रifix', 'pdb.start': 'प्रारंभिक संख्या', 'pdb.header': 'हेडर टेक्स्ट', 'pdb.footer': 'फ़ुटर टेक्स्ट', 'pdb.apply': 'PDF स्टैंप करें',
    'bgr.title': 'AI बैकग्राउंड रिमूवर', 'bgr.desc': 'डिवाइस पर AI से या स्मार्ट कलर फ़ॉलबैक से बैकग्राउंड हटाएँ।',
    'bgr.action': 'बैकग्राउंड हटाएँ', 'bgr.fallback': 'यहाँ AI मॉडल उपलब्ध नहीं — स्मार्ट फ़ॉलबैक इस्तेमाल हुआ।',
    'ups.title': 'फ़ोटो अपस्केलर और शार्पनर', 'ups.desc': '2x या 4x बायक्यूबिक रिसैंपलिंग और अनशार्प मास्क से बढ़ाएँ।',
    'ups.factor': 'स्केल', 'ups.sharpen': 'शार्पनेस', 'ups.format': 'फ़ॉर्मैट', 'ups.apply': 'इमेज बढ़ाएँ',
    'ps.title': 'बल्क पासपोर्ट फ़ोटो शीट', 'ps.desc': 'एक फ़ोटो को A4 या 4×6 पर 8–32 प्रतियों में छापें।',
    'ps.photoSize': 'फ़ोटो आकार', 'ps.paper': 'कागज़', 'ps.count': 'प्रतियाँ', 'ps.guides': 'कट गाइड', 'ps.on': 'चालू', 'ps.off': 'बंद', 'ps.build': 'शीट बनाएँ',
    'vt.title': 'वेक्टर ट्रेस — SVG', 'vt.desc': 'लोगो और स्केच को स्केल करने योग्य SVG में बदलें।',
    'vt.colors': 'रंग', 'vt.smooth': 'स्मूथिंग', 'vt.trace': 'SVG बनाएँ', 'vt.downloadSvg': 'SVG डाउनलोड', 'vt.unavailable': 'वेक्टर ट्रेसर लोड नहीं हो सका।',
    'vc.title': 'वीडियो कंप्रेसर और GIF', 'vc.desc': 'ffmpeg.wasm से वीडियो कंप्रेस करें या GIF बनाएँ।',
    'vc.mode': 'मोड', 'vc.compress': 'MP4 कंप्रेस', 'vc.gif': 'GIF बनाएँ', 'vc.crf': 'कंप्रेशन गुणवत्ता', 'vc.drop': 'वीडियो छोड़ें',
    'vc.action': 'वीडियो प्रोसेस', 'vc.unsupported': 'ffmpeg.wasm के लिए WebAssembly सपोर्ट वाला डेस्कटॉप ब्राउज़र चाहिए।',
    'ac.title': 'ऑडियो कट और रिंगटोन', 'ac.desc': 'वेवफ़ॉर्म हैंडल खींचकर ऑडियो काटें, फ़ेड जोड़ें और WAV निर्यात करें।',
    'ac.drop': 'ऑडियो फ़ाइल छोड़ें', 'ac.start': 'शुरुआत', 'ac.end': 'अंत', 'ac.fadeIn': 'फ़ेड इन', 'ac.fadeOut': 'फ़ेड आउट', 'ac.export': 'WAV निर्यात',
    'rs.title': 'ATS रेज्यूमे बिल्डर', 'rs.desc': 'विवरण भरें, ATS-सुरक्षित टेम्पलेट चुनें और PDF निकालें।',
    'rs.template': 'टेम्पलेट', 'rs.modern': 'मॉडर्न', 'rs.classic': 'क्लासिक', 'rs.minimal': 'मिनिमल', 'rs.name': 'पूरा नाम',
    'rs.contact': 'संपर्क', 'rs.summary': 'सारांश', 'rs.experience': 'कार्य अनुभव', 'rs.education': 'शिक्षा', 'rs.skills': 'कौशल', 'rs.languages': 'भाषाएँ', 'rs.preview': 'लाइव प्रीव्यू',
    'bc.title': 'बल्क QR और बारकोड', 'bc.desc': 'सूची से दर्जनों कोड बनाएँ और ZIP में डाउनलोड करें।',
    'bc.type': 'प्रकार', 'bc.input': 'एक पंक्ति में एक मान', 'bc.upload': 'या .csv / .txt अपलोड', 'bc.generate': 'सभी बनाएँ',
    'sg.title': 'स्कीमा और SEO मेटा', 'sg.desc': 'JSON-LD और Open Graph टैग बनाएँ।',
    'sg.type': 'स्कीमा प्रकार', 'sg.name': 'नाम / शीर्षक', 'sg.url': 'URL', 'sg.descField': 'विवरण', 'sg.image': 'छवि URL',
    'sg.generate': 'बनाएँ', 'sg.jsonld': 'JSON-LD', 'sg.metaTags': 'मेटा टैग', 'sg.copyJson': 'JSON-LD कॉपी', 'sg.copyMeta': 'मेटा कॉपी',
    'wasm.loading': 'इंजन लोड हो रहा है…', 'wasm.ready': 'तैयार', 'wasm.done': 'पूर्ण',
  },
};
Object.keys(WASM_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], WASM_I18N[l]); });
const wSet = (o, key, value) => { const el = o.root.querySelector('[data-' + key + ']'); if (el) el.textContent = value; };

/* ---------- lazy heavy loader with in-panel progress ---------- */
function wProgress(o, pct, label) {
  const wrap = o.root.querySelector('[data-heavy-progress]');
  if (!wrap) return;
  wrap.hidden = false;
  const bar = wrap.querySelector('[data-heavy-bar]'), txt = wrap.querySelector('[data-heavy-text]');
  if (bar) bar.style.width = Math.max(0, Math.min(100, pct)) + '%';
  if (txt) txt.textContent = label || '';
  if (pct >= 100) setTimeout(() => { wrap.hidden = true; }, 900);
}
async function wLoad(name, o) {
  wProgress(o, 10, t('wasm.loading'));
  await loadLazy(name);
  wProgress(o, 100, t('wasm.ready'));
  return window[{ jsbarcode: 'JsBarcode', imagetracer: 'ImageTracer', ffmpeg: 'FFmpegWASM', ffutil: 'FFmpegUtil' }[name]];
}

/* ---------- 1. PDF REDACT ---------- */
async function setupPdfRedact(o) {
  let bytes = null, pdf = null, boxes = {}, current = 1;
  const render = async () => {
    if (!pdf) return;
    const page = await pdf.getPage(current);
    const vp = page.getViewport({ scale: 1.4 });
    const c = o.root.querySelector('[data-pdr-canvas]');
    c.width = vp.width; c.height = vp.height;
    await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#000';
    (boxes[current] || []).forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));
    o.root.querySelector('[data-pdr-preview]').hidden = false;
  };
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => {
    const f = input.files && input.files[0]; if (!f) return;
    bytes = new Uint8Array(await f.arrayBuffer());
    pdf = await pdfjsLib.getDocument({ data: bytes.slice() }).promise;
    boxes = {}; current = 1; o.opt('pdrPage').value = '1'; o.opt('pdrPage').max = String(pdf.numPages);
    o.items = [{ file: f }]; await render();
  });
  o.opt('pdrPage').addEventListener('input', async () => { current = Math.max(1, Math.min(pdf ? pdf.numPages : 1, +o.val('pdrPage') || 1)); await render(); });
  const c = o.root.querySelector('[data-pdr-canvas]');
  let drag = null;
  const pt = (e) => { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * c.width / r.width, y: (e.clientY - r.top) * c.height / r.height }; };
  c.addEventListener('pointerdown', (e) => { e.preventDefault(); drag = pt(e); (boxes[current] = boxes[current] || []).push({ x: drag.x, y: drag.y, w: 0, h: 0 }); });
  c.addEventListener('pointermove', (e) => { if (!drag) return; const p = pt(e), b = boxes[current].slice(-1)[0]; b.w = p.x - drag.x; b.h = p.y - drag.y; render(); });
  window.addEventListener('pointerup', () => { drag = null; });
  o.root.querySelector('[data-pdr-undo]').addEventListener('click', () => { if (boxes[current]) boxes[current].pop(); render(); });
  o.root.querySelector('[data-pdr-clearboxes]').addEventListener('click', () => { boxes[current] = []; render(); });
  o.process = async () => {
    if (!pdf) throw new Error(t('error.noFiles'));
    const src = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
    const out = await PDFLib.PDFDocument.create();
    for (let p = 1; p <= src.getPageCount(); p++) {
      if (!(boxes[p] && boxes[p].length)) { const [pg] = await out.copyPages(src, [p - 1]); out.addPage(pg); continue; }
      const page = await pdf.getPage(p), vp = page.getViewport({ scale: 2 });
      const cv = makeCanvas(vp.width, vp.height, '#ffffff');
      await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      const ctx = cv.getContext('2d'); ctx.fillStyle = '#000';
      const s = vp.width / (page.getViewport({ scale: 1.4 }).width);
      boxes[p].forEach((b) => ctx.fillRect(b.x * s, b.y * s, b.w * s, b.h * s));
      const blob = await canvasToBlob(cv, 'image/jpeg', 0.9);
      const img = await out.embedJpg(new Uint8Array(await blob.arrayBuffer()));
      const np = out.addPage([vp.width, vp.height]); np.drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
    }
    const saved = await out.save();
    downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'redacted.pdf');
    toast(t('toast.done'), 'ok'); return [];
  };
  o.clear = function () { pdf = null; bytes = null; boxes = {}; };
}

/* ---------- 2. PDF ANNOTATOR ---------- */
async function setupPdfAnnotate(o) {
  let bytes = null, pdf = null, annotations = {}, current = 1;
  const render = async () => {
    if (!pdf) return;
    const page = await pdf.getPage(current), vp = page.getViewport({ scale: 1.4 });
    const c = o.root.querySelector('[data-pda-canvas]'); c.width = vp.width; c.height = vp.height;
    await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    const ctx = c.getContext('2d');
    (annotations[current] || []).forEach((a) => {
      ctx.fillStyle = a.color; ctx.font = 'bold ' + Math.round(a.size * 1.4) + 'px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(a.text, a.x, a.y);
    });
    o.root.querySelector('[data-pda-preview]').hidden = false;
  };
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => {
    const f = input.files && input.files[0]; if (!f) return;
    bytes = new Uint8Array(await f.arrayBuffer()); pdf = await pdfjsLib.getDocument({ data: bytes.slice() }).promise;
    annotations = {}; current = 1; o.opt('pdaPage').max = String(pdf.numPages); o.items = [{ file: f }]; await render();
  });
  o.opt('pdaPage').addEventListener('input', async () => { current = Math.max(1, Math.min(pdf ? pdf.numPages : 1, +o.val('pdaPage') || 1)); await render(); });
  const c = o.root.querySelector('[data-pda-canvas]');
  c.addEventListener('pointerdown', (e) => {
    if (!pdf) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height;
    const type = o.val('pdaType');
    let value = o.val('pdaValue');
    if (type === 'date') value = new Date().toISOString().slice(0, 10);
    if (type === 'check') value = '✓';
    (annotations[current] = annotations[current] || []).push({ x, y, text: value, size: +o.val('pdaSize') || 14, color: o.val('pdaColor') });
    render();
  });
  o.root.querySelector('[data-pda-undo]').addEventListener('click', () => { if (annotations[current]) annotations[current].pop(); render(); });
  o.process = async () => {
    if (!pdf) throw new Error(t('error.noFiles'));
    const doc = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
    const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
    pagesLoop: for (let p = 1; p <= doc.getPageCount(); p++) {
      const list = annotations[p] || []; if (!list.length) continue;
      const page = doc.getPage(p - 1), W = page.getWidth(), H = page.getHeight();
      list.forEach((a) => {
        let text = a.text;
        if (text === '✓') {
          const s = a.size * 1.5, x = a.x * W, y = a.y * H;
          page.drawLine({ start: { x, y }, end: { x: x + s * .35, y: y - s * .4 }, thickness: 2, color: PDFLib.rgb(0.05, 0.6, 0.2) });
          page.drawLine({ start: { x: x + s * .35, y: y - s * .4 }, end: { x: x + s, y: y + s * .5 }, thickness: 2, color: PDFLib.rgb(0.05, 0.6, 0.2) });
          return;
        }
        const safe = String(text || '').replace(/[^\x20-\x7E]/g, '?');
        page.drawText(safe, { x: a.x * W * 0.98, y: a.y * H * 0.98, size: a.size, font, color: PDFLib.rgb(0.8, 0.1, 0.25) });
      });
    }
    const saved = await doc.save();
    downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'annotated.pdf');
    toast(t('toast.done'), 'ok'); return [];
  };
  o.clear = function () { pdf = null; bytes = null; annotations = {}; };
}

/* ---------- 3. PDF COMPARE ---------- */
async function setupPdfCompare(o) {
  const extract = async (file) => {
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    let out = '';
    for (let p = 1; p <= pdf.numPages; p++) { const tc = await (await pdf.getPage(p)).getTextContent(); out += tc.items.map((i) => i.str).join(' ') + '\n'; }
    return out;
  };
  o.root.querySelector('[data-pdc-run]').addEventListener('click', async () => {
    try {
      const a = o.opt('pdcA').files[0], b = o.opt('pdcB').files[0];
      if (!a || !b) throw new Error(t('error.noFiles'));
      const [ta, tb] = await Promise.all([extract(a), extract(b)]);
      const ops = dDiffOps(ta.split(/\s+/).filter(Boolean), tb.split(/\s+/).filter(Boolean));
      o.root.querySelector('[data-pdc-removed]').innerHTML = ops.filter((x) => x.t === 'del').map((x) => '<span class="del">' + esc(x.v) + '</span>').join(' ') || '<span class="diff-none">' + esc(t('diff.none')) + '</span>';
      o.root.querySelector('[data-pdc-added]').innerHTML = ops.filter((x) => x.t === 'add').map((x) => '<span class="add">' + esc(x.v) + '</span>').join(' ') || '<span class="diff-none">' + esc(t('diff.none')) + '</span>';
      o.root.querySelector('[data-pdc-out]').hidden = false;
      toast(t('toast.done'), 'ok');
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  });
}

/* ---------- 4. BATES STAMP ---------- */
async function setupPdfBates(o) {
  let bytes = null;
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => { const f = input.files && input.files[0]; if (!f) return; bytes = new Uint8Array(await f.arrayBuffer()); o.items = [{ file: f }]; toast(t('toast.done'), 'ok'); });
  o.process = async () => {
    if (!bytes) throw new Error(t('error.noFiles'));
    const doc = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
    const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
    const size = +o.val('pdbSize') || 11;
    const start = +o.val('pdbStart') || 1, prefix = o.val('pdbPrefix') || '';
    const pages = doc.getPages();
    pages.forEach((page, i) => {
      const W = page.getWidth(), H = page.getHeight();
      page.drawText(prefix + String(start + i).padStart(4, '0'), { x: W - 110, y: 20, size, font, color: PDFLib.rgb(0.1, 0.1, 0.1) });
      if (o.val('pdbHeader')) page.drawText(String(o.val('pdbHeader')).replace(/[^\x20-\x7E]/g, '?'), { x: 30, y: H - 30, size, font, color: PDFLib.rgb(0.2, 0.2, 0.2) });
      if (o.val('pdbFooter')) page.drawText(String(o.val('pdbFooter')).replace(/[^\x20-\x7E]/g, '?'), { x: 30, y: 20, size, font, color: PDFLib.rgb(0.2, 0.2, 0.2) });
    });
    const saved = await doc.save();
    downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'bates-stamped.pdf');
    toast(t('toast.done'), 'ok'); return [];
  };
  o.clear = function () { bytes = null; };
}

/* ---------- 5. BACKGROUND REMOVER ---------- */
async function setupBgRemove(o) {
  let img = null, file = null;
  o.prepareThumb = async function (item) {
    try { file = item.file; img = await loadImageFromFile(file); item.status = 'done';
      const c = o.root.querySelector('[data-bgr-canvas]');
      c.width = Math.min(900, img.naturalWidth); c.height = Math.round(c.width * img.naturalHeight / img.naturalWidth);
      const ctx = c.getContext('2d'); ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      o.root.querySelector('[data-bgr-preview]').hidden = false;
    } catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; file = null; baseClear(); };
  o.process = async () => {
    if (!img || !file) throw new Error(t('error.noFiles'));
    const c = o.root.querySelector('[data-bgr-canvas]');
    wProgress(o, 15, t('wasm.loading'));
    let removed = false, aiError = '';
    try {
      const mod = await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm');
      const fn = mod.removeBackground || (mod.default && mod.default.removeBackground);
      if (fn) {
        // Model weights come from staticimgly.com (now allowed in CSP connect-src).
        const blob = await fn(file, {
          publicPath: 'https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/',
          model: 'small', // ~44 MB quantized isnet (mobile-friendly)
          device: 'cpu',
          output: { format: 'image/png', quality: 0.9 },
          progress: (key, cur, total) => {
            if (total > 0) wProgress(o, 15 + Math.round(80 * cur / total), t('wasm.loading'));
          },
        });
        const bitmap = await createImageBitmap(blob);
        c.width = bitmap.width; c.height = bitmap.height;
        c.getContext('2d').drawImage(bitmap, 0, 0);
        o.root.querySelector('[data-bgr-preview]').classList.add('checker');
        o.root.querySelector('[data-bgr-notice]').hidden = true;
        removed = true;
      }
    } catch (e) { aiError = (e && e.message) || 'model failed to load'; console.warn('[bg-remove] AI model failed:', aiError); }
    if (!removed) {
      // Conservative plain-background fallback: flood-fill from the border,
      // stopping at strong colour edges (subject outlines / clothing texture)
      // so white subjects against white walls are not erased.
      const W = Math.min(900, img.naturalWidth), H = Math.round(W * img.naturalHeight / img.naturalWidth);
      c.width = W; c.height = H;
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, W, H);
      const d = ctx.getImageData(0, 0, W, H);
      const px = d.data, tol = 34, tol2 = tol * tol * 3, EDGE2 = 42 * 42 * 3;
      const edge = new Uint8Array(W * H);
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const i = y * W + x, p = i * 4;
          let m = 0;
          if (x + 1 < W) { const q = p + 4; const dd = (px[p]-px[q])**2 + (px[p+1]-px[q+1])**2 + (px[p+2]-px[q+2])**2; if (dd > m) m = dd; }
          if (y + 1 < H) { const q = p + W * 4; const dd = (px[p]-px[q])**2 + (px[p+1]-px[q+1])**2 + (px[p+2]-px[q+2])**2; if (dd > m) m = dd; }
          if (m > EDGE2) edge[i] = 1;
        }
      }
      const seen = new Uint8Array(W * H);
      const queue = new Int32Array(W * H * 2); let qh = 0, qt = 0;
      function push(idx, r, g, b) {
        if (seen[idx] || edge[idx]) return;
        seen[idx] = 1;
        if (qt + 1 < queue.length) { queue[qt++] = idx; queue[qt++] = (r << 16) | (g << 8) | b; }
      }
      // Seed only from plain border pixels (never from an edge).
      for (let x = 0; x < W; x++) { for (const y of [0, H - 1]) { const i = y * W + x; push(i, px[i*4], px[i*4+1], px[i*4+2]); } }
      for (let y = 1; y < H - 1; y++) { for (const x of [0, W - 1]) { const i = y * W + x; push(i, px[i*4], px[i*4+1], px[i*4+2]); } }
      while (qh < qt) {
        const idx = queue[qh++], col = queue[qh++];
        const r = (col >> 16) & 255, g = (col >> 8) & 255, b = col & 255;
        const x = idx % W, y = (idx / W) | 0;
        const dr = px[idx*4] - r, dg = px[idx*4+1] - g, db = px[idx*4+2] - b;
        if (dr*dr + dg*dg + db*db > tol2) continue;
        px[idx*4+3] = 0;
        if (x > 0 && !edge[idx - 1]) push(idx - 1, r, g, b);
        if (x < W - 1 && !edge[idx + 1]) push(idx + 1, r, g, b);
        if (y > 0 && !edge[idx - W]) push(idx - W, r, g, b);
        if (y < H - 1 && !edge[idx + W]) push(idx + W, r, g, b);
      }
      // Safety guard: if the fallback removed almost the entire image,
      // restore the original rather than destroy the user's photo.
      let cleared = 0;
      for (let i = 3; i < px.length; i += 4) if (px[i] === 0) cleared++;
      if (cleared > W * H * 0.85) ctx.drawImage(img, 0, 0, W, H);
      else ctx.putImageData(d, 0, 0);
      // No checkerboard illusion when the AI model could not run.
      o.root.querySelector('[data-bgr-preview]').classList.remove('checker');
      const note = o.root.querySelector('[data-bgr-notice]');
      note.hidden = false;
      note.textContent = t('bgr.fallback') + (aiError ? ' (' + String(aiError).slice(0, 90) + ')' : '') + ' Works best on plain backgrounds.';
    }
    wProgress(o, 100, t('wasm.done'));
    o.root.querySelector('[data-bgr-dl]').hidden = false;
    return [];
  };
  o.root.querySelector('[data-bgr-dl]').addEventListener('click', () => downloadBlob(exDataUrlToBlob(c2d(o).toDataURL('image/png')), 'no-background.png'));
}
function c2d(o) { return o.root.querySelector('[data-bgr-canvas]'); }

/* ---------- 6. UPSCALER ---------- */
async function setupUpscaler(o) {
  setupCompare(o);
  let img = null, beforeUrl = null;
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); beforeUrl = URL.createObjectURL(item.file); item.status = 'done'; }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; beforeUrl = null; if (o.compare) o.compare.hide(); baseClear(); };
  o.process = async () => {
    if (!img) throw new Error(t('error.noFiles'));
    const f = +o.val('upsFactor') || 2, W = img.naturalWidth * f, H = img.naturalHeight * f;
    const c = o.root.querySelector('[data-ups-canvas]'); c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, W, H);
    const strength = (+o.val('upsSharp') || 0) / 100;
    if (strength > 0) {
      const src = ctx.getImageData(0, 0, W, H), out = ctx.createImageData(W, H), S = src.data, D = out.data;
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const i = (y * W + x) * 4;
        for (let k = 0; k < 3; k++) {
          const blur = (S[i - 4 + k] + S[i + 4 + k] + S[i - W * 4 + k] + S[i + W * 4 + k] + S[i + k] * 4) / 8;
          D[i + k] = Math.max(0, Math.min(255, S[i + k] + strength * 2 * (S[i + k] - blur)));
        }
        D[i + 3] = 255;
      }
      ctx.putImageData(out, 0, 0);
    }
    o.root.querySelector('[data-ups-preview]').hidden = false;
    const fmt = o.val('upsFmt'), url = c.toDataURL(fmt === 'webp' ? 'image/webp' : 'image/png', 0.95);
    if (o.compare) o.compare.show(beforeUrl, url);
    o.root.querySelector('[data-ups-dl]').hidden = false;
    o._upUrl = url; o._upExt = fmt === 'webp' ? 'webp' : 'png';
    return [];
  };
  o.root.querySelector('[data-ups-dl]').addEventListener('click', () => { if (o._upUrl) downloadBlob(exDataUrlToBlob(o._upUrl), 'upscaled.' + o._upExt); });
}

/* ---------- 7. PASSPORT SHEET ---------- */
async function setupPassport(o) {
  let img = null;
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); item.status = 'done'; await render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const render = async () => {
    if (!img) return;
    const paper = o.val('psPaper') === 'a4' ? [2480, 3508] : [3000, 1800]; // 300 DPI
    const c = o.root.querySelector('[data-ps-canvas]'); c.width = paper[0]; c.height = paper[1];
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    const pw = o.val('psPhoto') === '35x45' ? 413 : 600, ph = o.val('psPhoto') === '35x45' ? 531 : 600;
    const gap = 16;
    let n = +o.val('psCount') || 8;
    let cols = Math.max(1, Math.floor((paper[0] - gap) / (pw + gap)));
    let rows = Math.max(1, Math.floor((paper[1] - gap) / (ph + gap)));
    if (o.val('psCount') === 'auto') n = cols * rows;
    else { cols = Math.ceil(Math.sqrt(n * paper[0] / paper[1])); rows = Math.ceil(n / cols); }
    const totalW = cols * pw + (cols - 1) * gap, totalH = rows * ph + (rows - 1) * gap;
    const ox = (c.width - totalW) / 2, oy = (c.height - totalH) / 2;
    for (let i = 0; i < n; i++) {
      const x = ox + (i % cols) * (pw + gap), y = oy + Math.floor(i / cols) * (ph + gap);
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, pw, ph); ctx.clip();
      drawCover(ctx, img, x, y, pw, ph); ctx.restore();
      if (o.val('psGuide') === 'on') { ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.setLineDash([8, 8]); ctx.strokeRect(x, y, pw, ph); ctx.setLineDash([]); }
      if (o.val('psBorder') === 'on') { ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, pw - 1, ph - 1); }
    }
    o.root.querySelector('[data-ps-preview]').hidden = false;
    o.root.querySelector('[data-ps-pdf]').hidden = false; o.root.querySelector('[data-ps-jpg]').hidden = false;
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; baseClear(); };
  o.process = async () => { await render(); return []; };
  o.root.querySelectorAll('[data-opt="psPhoto"],[data-opt="psPaper"],[data-opt="psCount"],[data-opt="psGuide"],[data-opt="psBorder"]').forEach((el) => el.addEventListener('input', render));
  o.root.querySelector('[data-ps-jpg]').addEventListener('click', () => downloadBlob(exDataUrlToBlob(o.root.querySelector('[data-ps-canvas]').toDataURL('image/jpeg', 0.95)), 'passport-sheet.jpg'));
  o.root.querySelector('[data-ps-pdf]').addEventListener('click', async () => {
    const canvas = o.root.querySelector('[data-ps-canvas]');
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.95);
    const dimg = await PDFLib.PDFDocument.create();
    const imgx = await dimg.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const pg = dimg.addPage([canvas.width * 0.24, canvas.height * 0.24]);
    pg.drawImage(imgx, { x: 0, y: 0, width: canvas.width * 0.24, height: canvas.height * 0.24 });
    const saved = await dimg.save();
    downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'passport-sheet.pdf');
  });
}

/* ---------- 8. VECTOR TRACER ---------- */
async function setupVectorTrace(o) {
  let imgEl = null, svg = '';
  o.prepareThumb = async function (item) {
    try {
      const url = URL.createObjectURL(item.file);
      const img = new Image(); await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
      imgEl = url; item.status = 'done';
    } catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { imgEl = null; svg = ''; baseClear(); };
  o.process = async () => {
    if (!imgEl) throw new Error(t('error.noFiles'));
    const IT = await wLoad('imagetracer', o);
    if (!IT || !IT.imageToSVG) { o.root.querySelector('[data-vt-notice]').hidden = false; throw new Error(t('vt.unavailable')); }
    const colors = Math.max(2, +o.val('vtColors') || 8);
    const opts = { colorPrecision: 4, colors, minPathLength: 3 + (+o.val('vtSmooth') || 0) / 10 };
    svg = await new Promise((res, rej) => { try { IT.imageToSVG(imgEl, (s) => res(s), opts); } catch (e) { rej(e); } });
    const box = o.root.querySelector('[data-vt-preview]'); box.innerHTML = svg; box.hidden = false;
    o.root.querySelector('[data-vt-dl]').hidden = false;
    wProgress(o, 100, t('wasm.done'));
    return [];
  };
  o.root.querySelector('[data-vt-dl]').addEventListener('click', () => { if (svg) downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), 'traced.svg'); });
}

/* ---------- 9. VIDEO COMPRESS / GIF ---------- */
async function setupVideo(o) {
  let file = null, ff = null, result = null;
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => {
    file = input.files[0]; if (!file) return;
    o.items = [{ file }];
    const v = o.root.querySelector('[data-vc-preview]'); v.src = URL.createObjectURL(file); v.hidden = false;
  });
  const baseClear = o.clear.bind(o);
  o.clear = function () { file = null; result = null; ff = null; baseClear(); };
  const ensure = async () => {
    if (ff) return ff;
    wProgress(o, 5, t('wasm.loading'));
    const FF = await wLoad('ffmpeg', o);
    await wLoad('ffutil', o);
    if (!FF || !FF.FFmpeg) { o.root.querySelector('[data-vc-notice]').hidden = false; throw new Error(t('vc.unsupported')); }
    ff = new FF.FFmpeg();
    ff.on('log', (e) => { wProgress(o, 45, e.message.slice(0, 60)); o.root.querySelector('[data-vc-log]').textContent += e.message + '\n'; });
    await ff.load({
      coreURL: 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.js',
      wasmURL: 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.wasm',
    });
    return ff;
  };
  o.process = async () => {
    if (!file) throw new Error(t('error.noFiles'));
    const engine = await ensure();
    const util = window.FFmpegUtil;
    const data = await util.fetchFile(file);
    const mode = o.val('vcMode');
    await engine.writeFile('input.' + (file.name.split('.').pop() || 'mp4'), data);
    const ext = mode === 'gif' ? 'gif' : 'mp4';
    const args = mode === 'gif'
      ? ['-i', 'input.' + file.name.split('.').pop(), '-t', '10', '-vf', 'scale=320:-1', '-loop', '0', 'out.gif']
      : ['-i', 'input.' + file.name.split('.').pop(), '-c:v', 'libx264', '-crf', String(+o.val('vcCrf') || 28), '-preset', 'ultrafast', 'out.mp4'];
    await engine.exec(args);
    const out = await engine.readFile('out.' + ext);
    result = new Blob([out], { type: mode === 'gif' ? 'image/gif' : 'video/mp4' });
    o.root.querySelector('[data-vc-dl]').hidden = false;
    wProgress(o, 100, t('wasm.done'));
    toast(t('toast.done'), 'ok'); return [];
  };
  o.root.querySelector('[data-vc-dl]').addEventListener('click', () => { if (result) downloadBlob(result, 'output.' + (o.val('vcMode') === 'gif' ? 'gif' : 'mp4')); });
}

/* ---------- 10. AUDIO CUTTER ---------- */
async function setupAudioCut(o) {
  let ctxA = null, buffer = null, playing = null;
  const drawWave = () => {
    if (!buffer) return;
    const c = o.root.querySelector('[data-ac-wave]'), ctx = c.getContext('2d');
    const data = buffer.getChannelData(0);
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = '#818cf8'; ctx.beginPath();
    const step = Math.max(1, Math.floor(data.length / c.width));
    for (let x = 0; x < c.width; x++) {
      let max = 0; const start = x * step;
      for (let j = 0; j < step && start + j < data.length; j += 8) max = Math.max(max, Math.abs(data[start + j]));
      const h = max * c.height / 2;
      ctx.moveTo(x, c.height / 2 - h); ctx.lineTo(x, c.height / 2 + h);
    }
    ctx.stroke();
    const a = (+o.val('acStart') || 0) / 100 * c.width, b = (+o.val('acEnd') || 100) / 100 * c.width;
    ctx.fillStyle = 'rgba(2,6,23,.65)'; ctx.fillRect(0, 0, a, c.height); ctx.fillRect(b, 0, c.width - b, c.height);
    ctx.strokeStyle = '#f43f5e'; ctx.strokeRect(a, 0, b - a, c.height);
  };
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => {
    const f = input.files[0]; if (!f) return;
    try {
      if (ctxA && ctxA.close) ctxA.close().catch(() => {});
      ctxA = new (window.AudioContext || window.webkitAudioContext)();
      buffer = await ctxA.decodeAudioData(await f.arrayBuffer());
      o.items = [{ file: f }]; o.root.querySelector('[data-ac-box]').hidden = false; drawWave();
      o.root.querySelector('[data-ac-audio]').src = URL.createObjectURL(f);
      o.root.querySelector('[data-ac-audio]').hidden = false;
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  });
  o.root.querySelectorAll('[data-opt="acStart"],[data-opt="acEnd"]').forEach((el) => el.addEventListener('input', () => {
    wSet(o, 'val="' + el.dataset.opt + '"', el.value + (el.dataset.opt === 'acEnd' ? '%' : 's')); drawWave();
  }));
  o.root.querySelector('[data-ac-play]').addEventListener('click', () => {
    if (!buffer) return;
    if (playing) { playing.stop(); playing = null; }
    playing = ctxA.createBufferSource(); playing.buffer = buffer; playing.connect(ctxA.destination); playing.start();
  });
  o.root.querySelector('[data-ac-export]').addEventListener('click', () => {
    if (!buffer) return;
    const sr = buffer.sampleRate, ch = buffer.numberOfChannels;
    const s = Math.floor((+o.val('acStart') || 0) / 100 * buffer.duration * sr);
    const e = Math.floor((+o.val('acEnd') || 100) / 100 * buffer.duration * sr);
    const len = Math.max(1, e - s);
    const trimmed = ctxA.createBuffer(ch, len, sr);
    const fi = Math.floor((+o.val('acFadeIn') || 0) / 100 * len), fo = Math.floor((+o.val('acFadeOut') || 0) / 100 * len);
    for (let c = 0; c < ch; c++) {
      const src = buffer.getChannelData(c), dst = trimmed.getChannelData(c);
      for (let i = 0; i < len; i++) {
        let g = 1;
        if (fi > 0 && i < fi) g = i / fi;
        if (fo > 0 && i > len - fo) g = Math.min(g, (len - i) / fo);
        dst[i] = src[s + i] * g;
      }
    }
    downloadBlob(dEncodeWav(trimmed), 'trimmed.wav');
    toast(t('toast.done'), 'ok');
  });
}

/* ---------- 11. RESUME BUILDER ---------- */
function setupResume(o) {
  const render = () => {
    const box = o.root.querySelector('[data-rs-preview]');
    const tpl = o.val('rsTemplate');
    const esc2 = (s) => esc(s || '');
    const lines = (s) => esc2(s).split('\n').filter(Boolean).map((x) => '<li>' + x + '</li>').join('');
    box.innerHTML = '<div class="resume-paper tpl-' + tpl + '">'
      + '<h1>' + esc2(o.val('rsName') || 'Your Name') + '</h1><p class="resume-contact">' + esc2(o.val('rsContact')) + '</p>'
      + '<h3>' + t('rs.summary') + '</h3><p>' + esc2(o.val('rsSummary')) + '</p>'
      + '<h3>' + t('rs.experience') + '</h3><ul>' + lines(o.val('rsExp')) + '</ul>'
      + '<h3>' + t('rs.education') + '</h3><ul>' + lines(o.val('rsEdu')) + '</ul>'
      + '<h3>' + t('rs.skills') + '</h3><p>' + esc2(o.val('rsSkills')) + '</p>'
      + '<h3>' + t('rs.languages') + '</h3><p>' + esc2(o.val('rsLang')) + '</p></div>';
  };
  o.root.querySelectorAll('[data-opt^="rs"]').forEach((el) => { el.addEventListener('input', render); el.addEventListener('change', render); });
  o.root.querySelector('[data-rs-pdf]').addEventListener('click', async () => {
    try {
      const doc = await PDFLib.PDFDocument.create();
      const bold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold), norm = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
      let page = doc.addPage([595, 842]), y = 800;
      const draw = (s, size, fnt) => { const safe = String(s || '').replace(/[^\x20-\x7E]/g, '?'); (page.drawText(safe, { x: 45, y, size, font: fnt || norm, color: PDFLib.rgb(.1,.1,.1) }), y -= size + 10); if (y < 50) { page = doc.addPage([595,842]); y = 800; } };
      draw(o.val('rsName') || 'Your Name', 22, bold); draw(o.val('rsContact'), 11); y -= 8;
      [['SUMMARY', o.val('rsSummary')], ['EXPERIENCE', o.val('rsExp')], ['EDUCATION', o.val('rsEdu')], ['SKILLS', o.val('rsSkills')], ['LANGUAGES', o.val('rsLang')]].forEach(([h, v]) => {
        if (!v) return; draw(h, 12, bold);
        String(v).split('\n').filter(Boolean).forEach((ln) => { const txt = ln.replace(/^[-•]\s*/, ''); const safe = txt.replace(/[^\x20-\x7E]/g, '?'); (safe.match(/.{1,85}/g) || ['']).forEach((chunk) => draw('  ' + chunk, 10)); });
        y -= 6;
      });
      const saved = await doc.save();
      downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'resume.pdf');
      toast(t('toast.done'), 'ok');
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  });
  render();
}

/* ---------- 12. BULK QR / BARCODE ---------- */
function setupBulkCodes(o) {
  let items = [];
  const grid = o.root.querySelector('[data-bc-grid]');
  const generate = async () => {
    if (!window.JSZip) { toast(t('error.generic'), 'err'); return; }
    const type = o.val('bcType');
    const values = (o.val('bcInput') || '').split('\n').map((s) => s.trim()).filter(Boolean);
    if (!values.length) { toast(t('error.noFiles'), 'err'); return; }
    if (type === 'barcode') await wLoad('jsbarcode', o);
    else await loadLazy('qrcode');
    grid.innerHTML = ''; items = [];
    for (let i = 0; i < values.length; i++) {
      const v = values[i];
      const c = document.createElement('canvas');
      if (type === 'qr') {
        await new Promise((res, rej) => QRCode.toCanvas(c, v, { width: 300, margin: 1 }, (e) => e ? rej(e) : res()));
      } else {
        c.width = 300; c.height = 120;
        try { window.JsBarcode(c, v, { format: 'CODE128', width: 2, height: 70, displayValue: true, fontSize: 16 }); }
        catch (e) { continue; }
      }
      const url = c.toDataURL('image/png');
      items.push({ name: (type === 'qr' ? 'qr-' : 'barcode-') + String(i + 1).padStart(3, '0') + '.png', url });
      const wrap = document.createElement('div'); wrap.className = 'code-item';
      wrap.innerHTML = '<img src="' + url + '" alt=""><code dir="ltr"></code>';
      wrap.querySelector('code').textContent = v.slice(0, 30);
      grid.appendChild(wrap);
    }
    o.root.querySelector('[data-bc-zip]').disabled = false;
    toast(t('toast.done'), 'ok');
  };
  o.root.querySelector('[data-bc-gen]').addEventListener('click', () => generate().catch((e) => toast(t('error.generic') + ': ' + e.message, 'err')));
  const f = o.opt('bcFile');
  f.addEventListener('change', async () => { const file = f.files[0]; if (!file) return; const txt = await file.text(); o.opt('bcInput').value = txt.replace(/,/g, '\n').replace(/^.*\n/, ''); });
  o.root.querySelector('[data-bc-zip]').addEventListener('click', async () => {
    const zip = new JSZip();
    items.forEach((it) => zip.file(it.name, it.url.split(',')[1], { base64: true }));
    downloadBlob(await zip.generateAsync({ type: 'blob' }), 'codes.zip');
  });
}

/* ---------- 13. SCHEMA GENERATOR ---------- */
function setupSchema(o) {
  const gen = () => {
    const type = o.val('sgType'), name = o.val('sgName') || '', url = o.val('sgUrl') || '', desc = o.val('sgDesc') || '', image = o.val('sgImage') || '';
    const base = { '@context': 'https://schema.org', '@type': type, name, url, description: desc };
    if (image) base.image = image;
    if (type === 'Article') { base.headline = name; base.datePublished = new Date().toISOString().slice(0, 10); base.author = { '@type': 'Person', name: 'Author' }; }
    if (type === 'FAQPage') base.mainEntity = [{ '@type': 'Question', name: 'Question?', acceptedAnswer: { '@type': 'Answer', text: 'Answer.' } }];
    if (type === 'LocalBusiness') { base.address = { '@type': 'PostalAddress', streetAddress: 'Street', addressLocality: 'City' }; base.telephone = '+0000000000'; }
    if (type === 'Product') base.offers = { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' };
    o.root.querySelector('[data-sg-json]').value = '<script type="application/ld+json">\n' + JSON.stringify(base, null, 2) + '\n<\/script>';
    const meta = [
      '<meta name="description" content="' + esc(desc) + '">',
      '<meta property="og:type" content="website">',
      '<meta property="og:title" content="' + esc(name) + '">',
      '<meta property="og:description" content="' + esc(desc) + '">',
      '<meta property="og:url" content="' + esc(url) + '">',
      image ? '<meta property="og:image" content="' + esc(image) + '">' : '',
      '<meta name="twitter:card" content="summary_large_image">',
      '<link rel="canonical" href="' + esc(url) + '">',
    ].filter(Boolean).join('\n');
    o.root.querySelector('[data-sg-meta]').value = meta;
  };
  o.root.querySelector('[data-sg-gen]').addEventListener('click', gen);
  o.root.querySelectorAll('[data-opt^="sg"]').forEach((el) => el.addEventListener('input', gen));
  o.root.querySelectorAll('[data-sg-copy]').forEach((b) => b.addEventListener('click', async () => {
    const sel = b.dataset.sgCopy === 'json' ? '[data-sg-json]' : '[data-sg-meta]';
    toast(t('toast.done'), (await exCopy(o.root.querySelector(sel).value)) ? 'ok' : 'err');
  }));
  gen();
}

/* ============================== INIT ====================================== */
function initWasmTools() {
  setupPdfRedact(proTool('pdf-redact'));
  setupPdfAnnotate(proTool('pdf-annotate'));
  setupPdfCompare(proTool('pdf-compare'));
  setupPdfBates(proTool('pdf-bates'));
  setupBgRemove(proTool('bg-remove'));
  setupUpscaler(proTool('upscaler'));
  setupPassport(proTool('passport-sheet'));
  setupVectorTrace(proTool('vector-trace'));
  setupVideo(proTool('video-compress'));
  setupAudioCut(proTool('audio-cut'));
  setupResume(proTool('resume'));
  setupBulkCodes(proTool('bulk-codes'));
  setupSchema(proTool('schema-gen'));
}
