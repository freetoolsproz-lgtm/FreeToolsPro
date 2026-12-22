/* ============================================================================
   FreeToolsPro — tools-pro.js
   Creator, Business/Document and Developer tools. 100% client-side.
   ============================================================================ */

'use strict';

const PRO_I18N = {
  en: {
    'nav.mockup': 'Mockup', 'nav.quote': 'Quote Card', 'nav.batchWm': 'Batch Watermark', 'nav.palette': 'Palette',
    'nav.signature': 'Signature', 'nav.invoice': 'Invoice', 'nav.markdown': 'Markdown',
    'nav.json': 'JSON / CSV', 'nav.regex': 'Regex Tester', 'nav.jwtHash': 'JWT / Hash',
    'mk.title': 'Device Mockup Generator', 'mk.desc': 'Wrap a screenshot in a realistic phone or laptop frame with your own background.',
    'mk.device': 'Device', 'mk.phone': 'Smartphone', 'mk.laptop': 'Laptop', 'mk.bgStyle': 'Background',
    'mk.gradient': 'Gradient', 'mk.solid': 'Solid', 'mk.color1': 'Color 1', 'mk.color2': 'Color 2',
    'mk.padding': 'Padding', 'mk.radius': 'Corner radius', 'mk.shadow': 'Shadow', 'mk.shadowOn': 'Enable shadow', 'mk.action': 'Generate Mockup',
    'quote.title': 'Quote & Post Card Maker', 'quote.desc': 'Design a square or story card with your own colors, font and author.',
    'quote.text': 'Quote', 'quote.author': 'Author', 'quote.handle': 'Handle', 'quote.handlePlaceholder': '@yourhandle',
    'quote.size': 'Size', 'quote.square': '1:1 Square', 'quote.story': '9:16 Story', 'quote.font': 'Font',
    'quote.direction': 'Text direction', 'quote.auto': 'Auto', 'quote.ltr': 'LTR', 'quote.rtl': 'RTL', 'quote.align': 'Alignment', 'quote.left': 'Left', 'quote.center': 'Center', 'quote.right': 'Right', 'quote.logo': 'Logo overlay (optional)',
    'quote.textColor': 'Text color', 'quote.generate': 'Generate Card', 'quote.download': 'Download PNG',
    'bw.title': 'Batch Image Watermark & Branding', 'bw.desc': 'Stamp up to 25 images with text or a logo — locally, with ZIP export.',
    'bw.text': 'Watermark text', 'bw.textPlaceholder': '© Your Brand', 'bw.logo': 'Logo (optional)',
    'bw.position': 'Position', 'bw.center': 'Center', 'bw.tl': 'Top left', 'bw.tr': 'Top right',
    'bw.bl': 'Bottom left', 'bw.br': 'Bottom right', 'bw.tile': 'Tiled', 'bw.scale': 'Scale',
    'bw.rotation': 'Rotation', 'bw.format': 'Output format', 'bw.action': 'Apply Watermark',
    'pal.title': 'Image Color Palette Extractor', 'pal.desc': 'Find the six dominant colors in any image and copy their HEX or RGB values.',
    'pal.action': 'Extract Palette',
    'sig.title': 'Digital Signature Pad & PDF Signer', 'sig.desc': 'Draw your signature with touch or mouse, export transparent PNG, or sign a PDF.',
    'sig.penColor': 'Pen color', 'sig.thickness': 'Thickness', 'sig.clearPad': 'Clear pad', 'sig.downloadPng': 'Download PNG',
    'sig.signPdf': 'Sign a PDF', 'sig.choosePdf': 'Choose a PDF', 'sig.page': 'Page', 'sig.x': 'X position',
    'sig.y': 'Y position', 'sig.scale': 'Size', 'sig.apply': 'Sign PDF',
    'inv.title': 'Invoice & Receipt Generator', 'inv.desc': 'Create a clean, itemized PDF invoice with tax, discount and currency.',
    'inv.business': 'Business / freelancer', 'inv.businessPlaceholder': 'Your Studio', 'inv.client': 'Client',
    'inv.clientPlaceholder': 'Client Name', 'inv.number': 'Invoice #', 'inv.date': 'Date', 'inv.currency': 'Currency',
    'inv.tax': 'Tax (%)', 'inv.discount': 'Discount (%)', 'inv.items': 'Items', 'inv.addItem': 'Add item',
    'inv.download': 'Download PDF', 'inv.subtotal': 'Subtotal', 'inv.taxLabel': 'Tax', 'inv.discountLabel': 'Discount',
    'inv.total': 'Total', 'inv.delete': 'Remove',
    'md.title': 'Markdown Notes to PDF & HTML', 'md.desc': 'Write notes with a live preview, then export clean HTML or a formatted PDF.',
    'md.list': 'List', 'md.code': 'Code', 'md.link': 'Link', 'md.quote': 'Quote', 'md.editor': 'Markdown', 'md.preview': 'Preview',
    'md.downloadHtml': 'Download HTML', 'md.downloadPdf': 'Download PDF', 'md.copy': 'Copy',
    'js.title': 'JSON Formatter, Validator & CSV Converter', 'js.desc': 'Beautify, minify and validate JSON, or convert to and from CSV — with line errors.',
    'js.input': 'Input', 'js.format': 'Format', 'js.minify': 'Minify', 'js.toCsv': 'JSON → CSV',
    'js.fromCsv': 'CSV → JSON', 'js.output': 'Output', 'js.copy': 'Copy', 'js.download': 'Download',
    'js.clear': 'Clear', 'js.done': 'Done',
    'rx.title': 'Regex Tester & Live Highlighter', 'rx.desc': 'Test a pattern with flags and see every match highlighted instantly.',
    'rx.pattern': 'Pattern', 'rx.flags': 'Flags', 'rx.text': 'Test text', 'rx.highlighted': 'Highlighted',
    'rx.matches': 'matches', 'rx.invalid': 'Invalid regular expression',
    'jwt.title': 'JWT Decoder & Crypto Hash Generator', 'jwt.desc': 'Decode tokens and generate SHA hashes locally — nothing is sent to a server.',
    'jwt.token': 'JWT token', 'jwt.decode': 'Decode', 'jwt.decoded': 'Decoded', 'jwt.hashInput': 'Text to hash',
    'jwt.hashOutput': 'Hashes', 'jwt.privacy': 'Client-side only — never sent to a server.', 'jwt.invalid': 'Invalid JWT token.',
    'jwt.copyHash': 'Click a hash to copy it',
  },

  ur: {
    'nav.mockup': 'مک اپ', 'nav.quote': 'اقتباس کارڈ', 'nav.batchWm': 'بیچ واٹر مارک', 'nav.palette': 'رنگوں کا مجموعہ',
    'nav.signature': 'دستخط', 'nav.invoice': 'انوائس', 'nav.markdown': 'مارک ڈاؤن',
    'nav.json': 'JSON / CSV', 'nav.regex': 'ریجیکس ٹیسٹ', 'nav.jwtHash': 'JWT / ہیش',
    'mk.title': 'ڈیوائس مک اپ جنریٹر', 'mk.desc': 'اسکرین شاٹ کو فون یا لیپ ٹاپ کے خوبصورت فریم میں اپنے پس منظر کے ساتھ رکھیں۔',
    'mk.device': 'ڈیوائس', 'mk.phone': 'سمارٹ فون', 'mk.laptop': 'لیپ ٹاپ', 'mk.bgStyle': 'پس منظر',
    'mk.gradient': 'گریڈینٹ', 'mk.solid': 'سادہ رنگ', 'mk.color1': 'رنگ 1', 'mk.color2': 'رنگ 2',
    'mk.padding': 'پیڈنگ', 'mk.radius': 'گولائی', 'mk.shadow': 'سایہ', 'mk.shadowOn': 'سایہ آن کریں', 'mk.action': 'مک اپ بنائیں',
    'quote.title': 'اقتباس اور پوسٹ کارڈ', 'quote.desc': 'اپنے رنگوں، فونٹ اور مصنف کے ساتھ مربع یا اسٹوری کارڈ ڈیزائن کریں۔',
    'quote.text': 'اقتباس', 'quote.author': 'مصنف', 'quote.handle': 'ہینڈل', 'quote.handlePlaceholder': '@آپ_کا_نام',
    'quote.size': 'سائز', 'quote.square': '1:1 مربع', 'quote.story': '9:16 اسٹوری', 'quote.font': 'فونٹ',
    'quote.direction': 'متن کی سمت', 'quote.auto': 'خودکار', 'quote.ltr': 'بائیں سے دائیں', 'quote.rtl': 'دائیں سے بائیں', 'quote.align': 'صف بندی', 'quote.left': 'بائیں', 'quote.center': 'درمیان', 'quote.right': 'دائیں', 'quote.logo': 'لوگو (اختیاری)',
    'quote.textColor': 'متن کا رنگ', 'quote.generate': 'کارڈ بنائیں', 'quote.download': 'PNG ڈاؤن لوڈ',
    'bw.title': 'بیچ اميج واٹر مارک', 'bw.desc': '25 تک تصاویر پر متن یا لوگو لگائیں — مقامی طور پر، ZIP کے ساتھ۔',
    'bw.text': 'واٹر مارک متن', 'bw.textPlaceholder': '© آپ کا برانڈ', 'bw.logo': 'لوگو (اختیاری)',
    'bw.position': 'جگہ', 'bw.center': 'درمیان', 'bw.tl': 'اوپر بائیں', 'bw.tr': 'اوپر دائیں',
    'bw.bl': 'نیچے بائیں', 'bw.br': 'نیچے دائیں', 'bw.tile': 'پھیلا ہوا', 'bw.scale': 'سائز',
    'bw.rotation': 'گھماؤ', 'bw.format': 'آؤٹ پٹ فارمیٹ', 'bw.action': 'واٹر مارک لگائیں',
    'pal.title': 'تصویر کے رنگ نکالنے والا', 'pal.desc': 'کسی بھی تصویر کے چھ نمایاں رنگ معلوم کریں اور HEX یا RGB کاپی کریں۔',
    'pal.action': 'رنگ نکالیں',
    'sig.title': 'ڈیجیٹل دستخط اور PDF سائنر', 'sig.desc': 'ٹچ یا ماؤس سے دستخط کھینچیں، شفاف PNG محفوظ کریں یا PDF پر دستخط کریں۔',
    'sig.penColor': 'قلم کا رنگ', 'sig.thickness': 'موٹائی', 'sig.clearPad': 'پیڈ صاف کریں', 'sig.downloadPng': 'PNG ڈاؤن لوڈ',
    'sig.signPdf': 'PDF پر دستخط', 'sig.choosePdf': 'PDF منتخب کریں', 'sig.page': 'صفحہ', 'sig.x': 'X جگہ',
    'sig.y': 'Y جگہ', 'sig.scale': 'سائز', 'sig.apply': 'دستخط کریں',
    'inv.title': 'انوائس اور رسید بنانے والا', 'inv.desc': 'ٹیکس، ڈسکاؤنٹ اور کرنسی کے ساتھ صاف PDF انوائس بنائیں۔',
    'inv.business': 'کاروبار / فری لانسر', 'inv.businessPlaceholder': 'آپ کا اسٹوڈیو', 'inv.client': 'کلائنٹ',
    'inv.clientPlaceholder': 'کلائنٹ کا نام', 'inv.number': 'انوائس نمبر', 'inv.date': 'تاریخ', 'inv.currency': 'کرنسی',
    'inv.tax': 'ٹیکس (%)', 'inv.discount': 'ڈسکاؤنٹ (%)', 'inv.items': 'اشیاء', 'inv.addItem': 'شِق شامل کریں',
    'inv.download': 'PDF ڈاؤن لوڈ', 'inv.subtotal': 'ذیلی کل', 'inv.taxLabel': 'ٹیکس', 'inv.discountLabel': 'ڈسکاؤنٹ',
    'inv.total': 'کل', 'inv.delete': 'ہٹائیں',
    'md.title': 'مارک ڈاؤن نوٹس سے PDF اور HTML', 'md.desc': 'لائیو پریویو کے ساتھ نوٹ لکھیں، پھر صاف HTML یا PDF محفوظ کریں۔',
    'md.list': 'فہرست', 'md.code': 'کوڈ', 'md.link': 'لنک', 'md.quote': 'اقتباس', 'md.editor': 'مارک ڈاؤن', 'md.preview': 'پریویو',
    'md.downloadHtml': 'HTML ڈاؤن لوڈ', 'md.downloadPdf': 'PDF ڈاؤن لوڈ', 'md.copy': 'کاپی',
    'js.title': 'JSON فارمیٹر، والیڈیٹر اور CSV کنورٹر', 'js.desc': 'JSON کو خوبصورت اور چھوٹا کریں، CSV میں بدلیں — لائن کی غلطیوں کے ساتھ۔',
    'js.input': 'ان پٹ', 'js.format': 'فارمیٹ', 'js.minify': 'چھوٹا کریں', 'js.toCsv': 'JSON → CSV',
    'js.fromCsv': 'CSV → JSON', 'js.output': 'آؤٹ پٹ', 'js.copy': 'کاپی', 'js.download': 'ڈاؤن لوڈ',
    'js.clear': 'صاف کریں', 'js.done': 'مکمل',
    'rx.title': 'ریجیکس ٹیسٹر اور لائیو ہائی لائٹ', 'rx.desc': 'فلیگس کے ساتھ پیٹرن آزمائیں اور ہر میچ فوراً دیکھیں۔',
    'rx.pattern': 'پیٹرن', 'rx.flags': 'فلیگس', 'rx.text': 'ٹیسٹ متن', 'rx.highlighted': 'نمایاں',
    'rx.matches': 'میچز', 'rx.invalid': 'غلط ریگولر ایکسپریشن',
    'jwt.title': 'JWT ڈیکوڈر اور کریپٹو ہیش', 'jwt.desc': 'ٹوکن ڈیکوڈ کریں اور SHA ہیش مقامی طور پر بنائیں — کچھ سرور پر نہیں جاتا۔',
    'jwt.token': 'JWT ٹوکن', 'jwt.decode': 'ڈیکوڈ کریں', 'jwt.decoded': 'ڈیکوڈ شدہ', 'jwt.hashInput': 'ہیش کرنے کا متن',
    'jwt.hashOutput': 'ہیشز', 'jwt.privacy': 'صرف کلائنٹ سائیڈ — کبھی سرور پر نہیں بھیجا جاتا۔', 'jwt.invalid': 'غلط JWT ٹوکن۔',
    'jwt.copyHash': 'کاپی کرنے کے لیے ہیش پر کلک کریں',
  },

  ar: {
    'nav.mockup': 'موكاب', 'nav.quote': 'بطاقة اقتباس', 'nav.batchWm': 'علامة جماعية', 'nav.palette': 'لوحة الألوان',
    'nav.signature': 'توقيع', 'nav.invoice': 'فاتورة', 'nav.markdown': 'ماركداون',
    'nav.json': 'JSON / CSV', 'nav.regex': 'مختبر Regex', 'nav.jwtHash': 'JWT / تجزئة',
    'mk.title': 'مولّد قوالب الأجهزة', 'mk.desc': 'ضع لقطة الشاشة داخل إطار هاتف أو حاسوب واقعي مع خلفيتك الخاصة.',
    'mk.device': 'الجهاز', 'mk.phone': 'هاتف ذكي', 'mk.laptop': 'حاسوب محمول', 'mk.bgStyle': 'الخلفية',
    'mk.gradient': 'تدرّج', 'mk.solid': 'لون ثابت', 'mk.color1': 'اللون 1', 'mk.color2': 'اللون 2',
    'mk.padding': 'الحاشية', 'mk.radius': 'الاستدارة', 'mk.shadow': 'الظل', 'mk.shadowOn': 'تفعيل الظل', 'mk.action': 'إنشاء القالب',
    'quote.title': 'صانع بطاقات الاقتباس', 'quote.desc': 'صمّم بطاقة مربعة أو عمودية بألوانك وخطك ومؤلفك.',
    'quote.text': 'الاقتباس', 'quote.author': 'المؤلف', 'quote.handle': 'المعرّف', 'quote.handlePlaceholder': '@yourhandle',
    'quote.size': 'الحجم', 'quote.square': '1:1 مربع', 'quote.story': '9:16 عمودي', 'quote.font': 'الخط',
    'quote.direction': 'اتجاه النص', 'quote.auto': 'تلقائي', 'quote.ltr': 'من اليسار', 'quote.rtl': 'من اليمين', 'quote.align': 'المحاذاة', 'quote.left': 'يسار', 'quote.center': 'وسط', 'quote.right': 'يمين', 'quote.logo': 'شعار (اختياري)',
    'quote.textColor': 'لون النص', 'quote.generate': 'إنشاء البطاقة', 'quote.download': 'تنزيل PNG',
    'bw.title': 'علامة مائية جماعية', 'bw.desc': 'ضع علامة نصية أو شعار على حتى 25 صورة محلياً مع تصدير ZIP.',
    'bw.text': 'نص العلامة', 'bw.textPlaceholder': '© علامتك التجارية', 'bw.logo': 'شعار (اختياري)',
    'bw.position': 'الموضع', 'bw.center': 'الوسط', 'bw.tl': 'أعلى يسار', 'bw.tr': 'أعلى يمين',
    'bw.bl': 'أسفل يسار', 'bw.br': 'أسفل يمين', 'bw.tile': 'متكرر', 'bw.scale': 'الحجم',
    'bw.rotation': 'الدوران', 'bw.format': 'صيغة الإخراج', 'bw.action': 'تطبيق العلامة',
    'pal.title': 'مستخرج لوحة ألوان الصورة', 'pal.desc': 'استخرج ستة ألوان بارزة من أي صورة وانسخ قيم HEX و RGB.',
    'pal.action': 'استخراج الألوان',
    'sig.title': 'لوحة التوقيع وتوقيع PDF', 'sig.desc': 'ارسم توقيعك بباللمس أو الفأرة، نزّله كـ PNG شفاف، أو وقّع ملف PDF.',
    'sig.penColor': 'لون القلم', 'sig.thickness': 'السماكة', 'sig.clearPad': 'مسح اللوحة', 'sig.downloadPng': 'تنزيل PNG',
    'sig.signPdf': 'توقيع ملف PDF', 'sig.choosePdf': 'اختر PDF', 'sig.page': 'الصفحة', 'sig.x': 'موضع X',
    'sig.y': 'موضع Y', 'sig.scale': 'الحجم', 'sig.apply': 'توقيع',
    'inv.title': 'مولّد الفواتير والإيصالات', 'inv.desc': 'أنشئ فاتورة PDF مرتبة مع الضريبة والخصم والعملة.',
    'inv.business': 'الشركة / المستقل', 'inv.businessPlaceholder': 'استوديوك', 'inv.client': 'العميل',
    'inv.clientPlaceholder': 'اسم العميل', 'inv.number': 'رقم الفاتورة', 'inv.date': 'التاريخ', 'inv.currency': 'العملة',
    'inv.tax': 'الضريبة (%)', 'inv.discount': 'الخصم (%)', 'inv.items': 'البنود', 'inv.addItem': 'إضافة بند',
    'inv.download': 'تنزيل PDF', 'inv.subtotal': 'المجموع الفرعي', 'inv.taxLabel': 'الضريبة', 'inv.discountLabel': 'الخصم',
    'inv.total': 'الإجمالي', 'inv.delete': 'إزالة',
    'md.title': 'ملاحظات ماركداون إلى PDF و HTML', 'md.desc': 'اكتب ملاحظاتك مع معاينة مباشرة، ثم صدّر HTML أو PDF مرتباً.',
    'md.list': 'قائمة', 'md.code': 'كود', 'md.link': 'رابط', 'md.quote': 'اقتباس', 'md.editor': 'ماركداون', 'md.preview': 'معاينة',
    'md.downloadHtml': 'تنزيل HTML', 'md.downloadPdf': 'تنزيل PDF', 'md.copy': 'نسخ',
    'js.title': 'منسّق JSON والمحقق ومحول CSV', 'js.desc': 'جمّل وصغّر JSON وتحقق منه، أو حوّله إلى CSV والعكس مع أرقام الأسطر.',
    'js.input': 'الإدخال', 'js.format': 'تنسيق', 'js.minify': 'تصغير', 'js.toCsv': 'JSON → CSV',
    'js.fromCsv': 'CSV → JSON', 'js.output': 'الإخراج', 'js.copy': 'نسخ', 'js.download': 'تنزيل',
    'js.clear': 'مسح', 'js.done': 'تم',
    'rx.title': 'مختبر Regex والتلوين المباشر', 'rx.desc': 'اختبر نمطاً مع الأعلام وشاهد كل تطابق مُلوّناً فوراً.',
    'rx.pattern': 'النمط', 'rx.flags': 'الأعلام', 'rx.text': 'نص الاختبار', 'rx.highlighted': 'المُلوّن',
    'rx.matches': 'تطابقات', 'rx.invalid': 'تعبير نمطي غير صالح',
    'jwt.title': 'مفكّك JWT ومولّد تجزئات التشفير', 'jwt.desc': 'فكّك الرموز وولّد تجزئات SHA محلياً — لا يُرسل أي شيء إلى خادم.',
    'jwt.token': 'رمز JWT', 'jwt.decode': 'فكّ', 'jwt.decoded': 'المفكّك', 'jwt.hashInput': 'نص للتجزئة',
    'jwt.hashOutput': 'التجزئات', 'jwt.privacy': 'على جهازك فقط — لا يُرسل أبداً إلى خادم.', 'jwt.invalid': 'رمز JWT غير صالح.',
    'jwt.copyHash': 'انقر على أي تجزئة لنسخها',
  },

  hi: {
    'nav.mockup': 'मॉकअप', 'nav.quote': 'कोट कार्ड', 'nav.batchWm': 'बैच वॉटरमार्क', 'nav.palette': 'रंग पैलेट',
    'nav.signature': 'हस्ताक्षर', 'nav.invoice': 'इनवॉइस', 'nav.markdown': 'मार्कडाउन',
    'nav.json': 'JSON / CSV', 'nav.regex': 'रेगेक्स टेस्ट', 'nav.jwtHash': 'JWT / हैश',
    'mk.title': 'डिवाइस मॉकअप जेनरेटर', 'mk.desc': 'स्क्रीनशॉट को अपने बैकग्राउंड के साथ यथार्थ फ़ोन या लैपटॉप फ्रेम में डालें।',
    'mk.device': 'डिवाइस', 'mk.phone': 'स्मार्टफ़ोन', 'mk.laptop': 'लैपटॉप', 'mk.bgStyle': 'बैकग्राउंड',
    'mk.gradient': 'ग्रेडिएंट', 'mk.solid': 'सॉलिड रंग', 'mk.color1': 'रंग 1', 'mk.color2': 'रंग 2',
    'mk.padding': 'पैडिंग', 'mk.radius': 'गोलाई', 'mk.shadow': 'शैडो', 'mk.shadowOn': 'शैडो चालू करें', 'mk.action': 'मॉकअप बनाएँ',
    'quote.title': 'कोट और पोस्ट कार्ड मेकर', 'quote.desc': 'अपने रंगों, फ़ॉन्ट और लेखक के साथ वर्ग या स्टोरी कार्ड डिज़ाइन करें।',
    'quote.text': 'कोट', 'quote.author': 'लेखक', 'quote.handle': 'हैंडल', 'quote.handlePlaceholder': '@आपका_नाम',
    'quote.size': 'आकार', 'quote.square': '1:1 वर्ग', 'quote.story': '9:16 स्टोरी', 'quote.font': 'फ़ॉन्ट',
    'quote.direction': 'टेक्स्ट दिशा', 'quote.auto': 'स्वतः', 'quote.ltr': 'LTR', 'quote.rtl': 'RTL', 'quote.align': 'संरेखण', 'quote.left': 'बाएँ', 'quote.center': 'बीच में', 'quote.right': 'दाएँ', 'quote.logo': 'लोगो (वैकल्पिक)',
    'quote.textColor': 'टेक्स्ट रंग', 'quote.generate': 'कार्ड बनाएँ', 'quote.download': 'PNG डाउनलोड',
    'bw.title': 'बैच इमेज वॉटरमार्क', 'bw.desc': '25 तक इमेज पर टेक्स्ट या लोगो लगाएँ — locally, ZIP के साथ।',
    'bw.text': 'वॉटरमार्क टेक्स्ट', 'bw.textPlaceholder': '© आपका ब्रांड', 'bw.logo': 'लोगो (वैकल्पिक)',
    'bw.position': 'स्थान', 'bw.center': 'बीच में', 'bw.tl': 'ऊपर बाएँ', 'bw.tr': 'ऊपर दाएँ',
    'bw.bl': 'नीचे बाएँ', 'bw.br': 'नीचे दाएँ', 'bw.tile': 'पूरे में', 'bw.scale': 'आकार',
    'bw.rotation': 'घुमाव', 'bw.format': 'आउटपुट फ़ॉर्मैट', 'bw.action': 'वॉटरमार्क लगाएँ',
    'pal.title': 'इमेज कलर पैलेट एक्सट्रैक्टर', 'pal.desc': 'किसी भी इमेज के छह मुख्य रंग निकालें और HEX/RGB कॉपी करें।',
    'pal.action': 'रंग निकालें',
    'sig.title': 'डिजिटल हस्ताक्षर और PDF साइनर', 'sig.desc': 'टच या माउस से हस्ताक्षर बनाएँ, पारदर्शी PNG सहेजें या PDF पर हस्ताक्षर करें।',
    'sig.penColor': 'पेन रंग', 'sig.thickness': 'मोटाई', 'sig.clearPad': 'पैड साफ़ करें', 'sig.downloadPng': 'PNG डाउनलोड',
    'sig.signPdf': 'PDF पर हस्ताक्षर', 'sig.choosePdf': 'PDF चुनें', 'sig.page': 'पृष्ठ', 'sig.x': 'X स्थान',
    'sig.y': 'Y स्थान', 'sig.scale': 'आकार', 'sig.apply': 'हस्ताक्षर करें',
    'inv.title': 'इनवॉइस और रसीद जेनरेटर', 'inv.desc': 'टैक्स, छूट और करंसी के साथ साफ़ PDF इनवॉइस बनाएँ।',
    'inv.business': 'व्यवसाय / फ्रीलांसर', 'inv.businessPlaceholder': 'आपका स्टूडियो', 'inv.client': 'ग्राहक',
    'inv.clientPlaceholder': 'ग्राहक का नाम', 'inv.number': 'इनवॉइस #', 'inv.date': 'तारीख', 'inv.currency': 'करंसी',
    'inv.tax': 'टैक्स (%)', 'inv.discount': 'छूट (%)', 'inv.items': 'आइटम', 'inv.addItem': 'आइटम जोड़ें',
    'inv.download': 'PDF डाउनलोड', 'inv.subtotal': 'उप-योग', 'inv.taxLabel': 'टैक्स', 'inv.discountLabel': 'छूट',
    'inv.total': 'कुल', 'inv.delete': 'हटाएँ',
    'md.title': 'मार्कडाउन नोट्स से PDF और HTML', 'md.desc': 'लाइव प्रीव्यू के साथ नोट लिखें, फिर साफ़ HTML या PDF सहेजें।',
    'md.list': 'सूची', 'md.code': 'कोड', 'md.link': 'लिंक', 'md.quote': 'उद्धरण', 'md.editor': 'मार्कडाउन', 'md.preview': 'प्रीव्यू',
    'md.downloadHtml': 'HTML डाउनलोड', 'md.downloadPdf': 'PDF डाउनलोड', 'md.copy': 'कॉपी',
    'js.title': 'JSON फ़ॉर्मैटर, वैलिडेटर और CSV कन्वर्टर', 'js.desc': 'JSON को सजाएँ, छोटा करें, CSV में बदलें — लाइन त्रुटियों के साथ।',
    'js.input': 'इनपुट', 'js.format': 'फ़ॉर्मैट', 'js.minify': 'छोटा करें', 'js.toCsv': 'JSON → CSV',
    'js.fromCsv': 'CSV → JSON', 'js.output': 'आउटपुट', 'js.copy': 'कॉपी', 'js.download': 'डाउनलोड',
    'js.clear': 'साफ़ करें', 'js.done': 'पूर्ण',
    'rx.title': 'रेगेक्स टेस्टर और लाइव हाइलाइट', 'rx.desc': 'फ़्लैग्स के साथ पैटर्न टेस्ट करें और हर मैच तुरंत देखें।',
    'rx.pattern': 'पैटर्न', 'rx.flags': 'फ़्लैग्स', 'rx.text': 'टेस्ट टेक्स्ट', 'rx.highlighted': 'हाइलाइटेड',
    'rx.matches': 'मैच', 'rx.invalid': 'अमान्य रेगुलर एक्सप्रेशन',
    'jwt.title': 'JWT डिकोडर और क्रिप्टो हैश', 'jwt.desc': 'टोकन डिकोड करें और SHA हैश locally बनाएँ — कुछ भी सर्वर पर नहीं जाता।',
    'jwt.token': 'JWT टोकन', 'jwt.decode': 'डिकोड', 'jwt.decoded': 'डिकोड किया गया', 'jwt.hashInput': 'हैश करने का टेक्स्ट',
    'jwt.hashOutput': 'हैश', 'jwt.privacy': 'केवल क्लाइंट-साइड — कभी सर्वर पर नहीं भेजा जाता।', 'jwt.invalid': 'अमान्य JWT टोकन।',
    'jwt.copyHash': 'कॉपी करने के लिए हैश पर क्लिक करें',
  },
};

Object.keys(PRO_I18N).forEach((lang) => { if (I18N[lang]) Object.assign(I18N[lang], PRO_I18N[lang]); });

/* -------------------------- Shared helpers -------------------------------- */
function proTool(id) {
  const root = document.getElementById('panel-' + id);
  if (!root) return null;
  const o = {
    cfg: { id }, root, items: [],
    opt(n) { return root.querySelector('[data-opt="' + n + '"]'); },
    val(n) { const e = this.opt(n); return e ? (e.type === 'checkbox' ? e.checked : e.value) : ''; },
    segValue(n) { const s = root.querySelector('[data-seg="' + n + '"]'); const b = s && s.querySelector('.seg-btn.active'); return b ? b.dataset.value : ''; },
    renderList() {}, renderOutput() {}, updateButtons() {}, addFiles() {}, clear() {},
  };
  root.querySelectorAll('[data-seg]').forEach((seg) => {
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('.seg-btn'); if (!b) return;
      seg.querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
    }, true);
  });
  root.querySelectorAll('input[type=range]').forEach((r) => {
    const label = root.querySelector('[data-val="' + r.dataset.opt + '"]');
    const suffix = { mkPad: '', mkRadius: '', mkShadow: '', sigX: '', sigY: '', sigWidth: '', sigScale: '%', bwRot: '°' }[r.dataset.opt];
    const update = () => { if (label) label.textContent = r.value + (suffix === undefined ? '%' : suffix); };
    r.addEventListener('input', update); update();
  });
  // Native file input wiring (these tools don't use ToolApp's queue).
  const fileInput = root.querySelector('[data-dropzone] input[type=file]');
  if (fileInput) {
    fileInput.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      fileInput.value = '';
      if (!f) return;
      const item = { id: 'p' + Date.now() + Math.random().toString(36).slice(2, 6), file: f, status: 'queued' };
      o.items = [item];
      if (o.prepareThumb) o.prepareThumb(item);
      o.renderList();
    });
  }
  o.run = async function () {
    if (!o.process || o.busy) return;
    o.busy = true;
    const btn = root.querySelector('[data-process]');
    if (btn) btn.disabled = true;
    try { await o.process(o); toast(t('toast.done'), 'ok'); }
    catch (e) { toast(t('error.generic') + ': ' + (e.message || ''), 'err'); }
    finally { o.busy = false; if (btn) btn.disabled = false; }
  };
  const procBtn = root.querySelector('[data-process]');
  if (procBtn) procBtn.addEventListener('click', () => o.run());
  const clearBtn = root.querySelector('[data-clear]');
  if (clearBtn) clearBtn.addEventListener('click', () => { if (o.clear) o.clear(); });
  tools.push(o);
  return o;
}
/** pdf-lib standard fonts are Latin-only: avoid crashes on other scripts. */
const pSafe = (s) => String(s === null || s === undefined ? '' : s).replace(/[^\x20-\x7E]/g, '?');
function pSet(o, key, value) { const el = o.root.querySelector('[data-' + key + ']'); if (el) el.textContent = value; }
function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); return; }
  ctx.beginPath();
  ctx.moveTo(x + rr, y); ctx.lineTo(x + w - rr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr); ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr); ctx.quadraticCurveTo(x, y, x + rr, y); ctx.closePath();
}
function drawCover(ctx, img, x, y, w, h) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

/* -------------------------- 1. DEVICE MOCKUP ------------------------------ */
function setupMockup(o) {
  const canvas = o.root.querySelector('[data-mockup-canvas]');
  const preview = o.root.querySelector('[data-mockup-preview]');
  const dl = o.root.querySelector('[data-mockup-download]');
  let img = null;
  o.prepareThumb = async function (item) {
    try {
      img = await loadImageFromFile(item.file);
      item.status = 'done';
      if (this.run) this.run(); // generate automatically when a screenshot is added
    } catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; preview.hidden = true; dl.hidden = true; baseClear(); };

  o.process = async () => {
    if (!img) throw new Error(t('error.noFiles'));
    const W = 1200, H = 900, pad = +o.val('mkPad') || 0;
    const radius = +o.val('mkRadius') || 0, shadow = o.val('mkShadowOn') ? (+o.val('mkShadow') || 0) : 0;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (o.val('mkBg') === 'gradient') {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, o.val('mkC1')); g.addColorStop(1, o.val('mkC2')); ctx.fillStyle = g;
    } else ctx.fillStyle = o.val('mkC1');
    ctx.fillRect(0, 0, W, H);
    ctx.shadowColor = 'rgba(0,0,0,' + (shadow / 100 * 0.7).toFixed(2) + ')';
    ctx.shadowBlur = shadow; ctx.shadowOffsetY = shadow / 4;
    if (o.val('mkDevice') === 'phone') {
      const fw = 360 + pad * 2, fh = 680 + pad * 2, x = (W - fw) / 2, y = (H - fh) / 2;
      roundRect(ctx, x, y, fw, fh, radius + 18); ctx.fillStyle = '#0b1020'; ctx.fill();
      ctx.shadowColor = 'transparent';
      const i = 16;
      ctx.save(); roundRect(ctx, x + i, y + i, fw - 2 * i, fh - 2 * i, Math.max(0, radius)); ctx.clip();
      drawCover(ctx, img, x + i, y + i, fw - 2 * i, fh - 2 * i); ctx.restore();
      ctx.fillStyle = '#0b1020'; roundRect(ctx, x + fw / 2 - 42, y + 8, 84, 16, 8); ctx.fill();
    } else {
      const fw = 840 + pad * 2, fh = 500 + pad, x = (W - fw) / 2, y = (H - fh) / 2 - 24;
      roundRect(ctx, x, y, fw, fh, radius); ctx.fillStyle = '#0b1020'; ctx.fill();
      ctx.shadowColor = 'transparent';
      const i = 14;
      ctx.save(); roundRect(ctx, x + i, y + i, fw - 2 * i, fh - 2 * i, Math.max(0, radius - i)); ctx.clip();
      drawCover(ctx, img, x + i, y + i, fw - 2 * i, fh - 2 * i); ctx.restore();
      ctx.fillStyle = '#cbd5e1'; roundRect(ctx, x - 60, y + fh, fw + 120, 24, 8); ctx.fill();
    }
    preview.hidden = false; dl.hidden = false;
    return [];
  };
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'device-mockup.png'));
}

/* -------------------------- 2. QUOTE CARD --------------------------------- */
function setupQuote(o) {
  const canvas = o.root.querySelector('[data-quote-canvas]');
  const preview = o.root.querySelector('[data-quote-preview]');
  const dl = o.root.querySelector('[data-quote-download]');
  const gen = async () => {
    const story = o.val('qSize') === 'story';
    const W = 1080, H = story ? 1920 : 1080;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const bgInput = o.opt('qBg');
    let bgImg = null;
    if (bgInput && bgInput.files && bgInput.files[0]) {
      try { bgImg = await loadImageFromFile(bgInput.files[0]); } catch (e) { bgImg = null; }
    }
    if (bgImg) {
      drawCover(ctx, bgImg, 0, 0, W, H);
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(0, 0, W, H);
    } else {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, o.val('qC1')); g.addColorStop(1, o.val('qC2'));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.beginPath(); ctx.arc(W * 0.85, H * 0.18, W * 0.28, 0, Math.PI * 2); ctx.fill();
    }
    const font = o.val('qFont') || 'Inter';
    let dir = o.val('qDir');
    if (dir === 'auto') dir = /Urdu|Amiri/.test(font) ? 'rtl' : 'ltr';
    ctx.direction = dir;
    const align = o.val('qAlign') || 'left';
    const tx = align === 'center' ? W / 2 : align === 'right' ? W - 90 : 90;
    ctx.textAlign = align === 'center' ? 'center' : align === 'right' ? 'right' : 'left';
    ctx.fillStyle = 'rgba(255,255,255,.22)';
    ctx.font = 'bold 220px serif';
    ctx.fillText('“', align === 'center' ? W / 2 : align === 'right' ? W - 70 : 70, H * 0.28);
    ctx.fillStyle = o.val('qTC');
    const size = story ? 74 : 64;
    ctx.font = '600 ' + size + 'px "' + font + '", sans-serif';
    const text = o.val('qText') || '';
    const words = text.split(/\s+/);
    const lines = []; let line = '';
    const maxW = W - 180;
    words.forEach((word) => {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = word; }
      else line = test;
    });
    if (line) lines.push(line);
    const lh = size * 1.5;
    let y = H / 2 - (lines.length * lh) / 2 + lh / 2;
    ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4;
    lines.forEach((ln) => { ctx.fillText(ln, tx, y); y += lh; });
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.font = '700 40px "' + font + '", sans-serif';
    ctx.fillStyle = o.val('qTC');
    const author = o.val('qAuthor') || '', handle = o.val('qHandle') || '';
    ctx.fillText(author, tx, H - 150);
    ctx.font = '400 30px Inter, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    ctx.fillText(handle, tx, H - 100);
    const logoInput = o.opt('qLogo');
    if (logoInput && logoInput.files && logoInput.files[0]) {
      try {
        const logo = await loadImageFromFile(logoInput.files[0]);
        const lw = 160, lh = lw * (logo.naturalHeight / logo.naturalWidth);
        ctx.drawImage(logo, align === 'right' || dir === 'rtl' ? 80 : W - 80 - lw, 60, lw, lh);
      } catch (e) { /* optional overlay */ }
    }
    preview.hidden = false; dl.hidden = false;
  };
  o.root.querySelector('[data-quote-gen]').addEventListener('click', gen);
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'quote-card.png'));
}

/* -------------------------- 3. BATCH WATERMARK ---------------------------- */
async function procBatchWatermark(tool, items) {
  const logoInput = tool.opt('bwLogo');
  let logo = null;
  if (logoInput && logoInput.files && logoInput.files[0]) logo = await loadImageFromFile(logoInput.files[0]);
  const text = tool.val('bwText') || '';
  const pos = tool.val('bwPos'), alpha = (+tool.val('bwOp') || 35) / 100;
  const scale = (+tool.val('bwScale') || 18) / 100;
  const rot = ((+tool.val('bwRot') || 0) * Math.PI) / 180;
  const color = tool.val('bwColor') || '#ffffff';
  const fmt = tool.val('bwFormat'), mime = fmt === 'png' ? 'image/png' : 'image/jpeg';
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    try {
      it.status = 'working'; tool.renderList(); tool.setProgress(i, items.length);
      const img = await loadImageFromFile(it.file);
      const c = makeCanvas(img.naturalWidth, img.naturalHeight, fmt === 'jpeg' ? '#ffffff' : null);
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const mark = (x, y) => {
        ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot);
        if (logo) {
          const w = img.naturalWidth * scale, h = w * (logo.naturalHeight / logo.naturalWidth);
          ctx.drawImage(logo, -w / 2, -h / 2, w, h);
        } else if (text) {
          const fs = Math.max(16, img.naturalWidth * scale * 0.12);
          ctx.font = '700 ' + fs + 'px Inter, sans-serif'; ctx.fillStyle = color; ctx.textAlign = 'center';
          ctx.fillText(text, 0, fs / 3);
        }
        ctx.restore();
      };
      const W = c.width, H = c.height;
      if (pos === 'tile') {
        for (let yy = 0; yy < H; yy += H / 4) for (let xx = 0; xx < W; xx += W / 4) mark(xx, yy);
      } else {
        const x = pos === 'tl' || pos === 'bl' ? W * 0.18 : pos === 'tr' || pos === 'br' ? W * 0.82 : W / 2;
        const y = pos === 'tl' || pos === 'tr' ? H * 0.16 : pos === 'bl' || pos === 'br' ? H * 0.86 : H / 2;
        mark(x, y);
      }
      const blob = await canvasToBlob(c, mime, 0.92);
      out.push(exResult(blob, baseOf(it.file.name) + '-wm.' + (fmt === 'png' ? 'png' : 'jpg'), fmtBytes(blob.size), true));
      it.status = 'done';
    } catch (e) { it.status = 'error'; it.error = e.message || t('error.generic'); }
    tool.renderList();
  }
  tool.setProgress(items.length, items.length);
  return out;
}

/* -------------------------- 4. PALETTE EXTRACTOR -------------------------- */
async function procPalette(tool) {
  const f = tool.items[0] && tool.items[0].file;
  if (!f) throw new Error(t('error.noFiles'));
  const img = await loadImageFromFile(f);
  const c = makeCanvas(120, 120);
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, 120, 120);
  const d = ctx.getImageData(0, 0, 120, 120).data;
  const buckets = new Map();
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2];
    const key = ((r >> 5) << 10) | ((g >> 5) << 5) | (b >> 5);
    const cur = buckets.get(key) || { r: 0, g: 0, b: 0, n: 0 };
    cur.r += r; cur.g += g; cur.b += b; cur.n++;
    buckets.set(key, cur);
  }
  const top = [...buckets.values()].sort((a, b) => b.n - a.n).slice(0, 6).map((v) => [
    Math.round(v.r / v.n), Math.round(v.g / v.n), Math.round(v.b / v.n),
  ]);
  const grid = tool.root.querySelector('[data-palette-grid]');
  grid.innerHTML = '';
  top.forEach(([r, g, b]) => {
    const hex = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    const rgb = 'rgb(' + r + ', ' + g + ', ' + b + ')';
    const sw = document.createElement('div'); sw.className = 'swatch';
    sw.innerHTML = '<div class="swatch-color" style="background:' + hex + '"></div><code class="swatch-code">' + hex + '</code><span class="swatch-rgb">' + rgb + '</span>';
    sw.title = t('jwt.copyHash');
    sw.addEventListener('click', async () => { toast(t('toast.done'), (await exCopy(hex + '  ' + rgb)) ? 'ok' : 'err'); });
    grid.appendChild(sw);
  });
  tool.root.querySelector('[data-palette-box]').hidden = false;
  return [];
}

/* -------------------------- 5. SIGNATURE PAD ------------------------------ */
function setupSignature(o) {
  const canvas = o.root.querySelector('[data-sig-canvas]');
  const ctx = canvas.getContext('2d');
  let drawing = false, last = null;
  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
  };
  const start = (e) => {
    e.preventDefault(); drawing = true; last = point(e);
    ctx.beginPath(); ctx.moveTo(last.x, last.y);
  };
  const move = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const p = point(e);
    ctx.strokeStyle = o.val('sigColor'); ctx.lineWidth = +o.val('sigWidth') || 3;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineTo(p.x, p.y); ctx.stroke(); last = p;
  };
  const end = () => { drawing = false; ctx.closePath(); };
  canvas.addEventListener('pointerdown', start);
  canvas.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
  o.root.querySelector('[data-sig-clear]').addEventListener('click', () => ctx.clearRect(0, 0, canvas.width, canvas.height));
  o.root.querySelector('[data-sig-png]').addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'signature.png'));

  let pdfFile = null;
  o.root.querySelector('[data-sig-file]').addEventListener('change', (e) => { pdfFile = e.target.files[0] || null; });
  o.root.querySelector('[data-sig-sign]').addEventListener('click', async () => {
    if (!pdfFile) { toast(t('error.noFiles'), 'err'); return; }
    try {
      const bytes = new Uint8Array(await pdfFile.arrayBuffer());
      const doc = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
      const pageNo = Math.max(1, Math.min(doc.getPageCount(), +o.val('sigPage') || 1));
      const page = doc.getPage(pageNo - 1);
      const bin = atob(canvas.toDataURL('image/png').split(',')[1]);
      const png = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) png[i] = bin.charCodeAt(i);
      const img = await doc.embedPng(png);
      const size = (+o.val('sigScale') || 30) / 100;
      const w = page.getWidth() * size;
      const h = w * (img.height / img.width);
      const x = page.getWidth() * ((+o.val('sigX') || 40) / 100) - w / 2;
      const y = page.getHeight() * (1 - (+o.val('sigY') || 80) / 100) - h / 2;
      page.drawImage(img, { x, y, width: w, height: h });
      const saved = await doc.save();
      downloadBlob(new Blob([saved], { type: 'application/pdf' }), baseOf(pdfFile.name) + '-signed.pdf');
      toast(t('toast.done'), 'ok');
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  });
}

/* -------------------------- 6. INVOICE GENERATOR -------------------------- */
function setupInvoice(o) {
  const SYM = { USD: '$', INR: '₹', NPR: 'रू', SAR: '﷼', AED: 'د.إ', EUR: '€' };
  const container = o.root.querySelector('[data-inv-items]');
  const totals = o.root.querySelector('[data-inv-totals]');
  const addRow = (desc = '', qty = 1, price = 0) => {
    const row = document.createElement('div'); row.className = 'invoice-row';
    row.innerHTML = '<input type="text" data-i="desc" placeholder="Description" /><input type="number" data-i="qty" min="0" step="any" /><input type="number" data-i="price" min="0" step="any" /><button class="row-btn danger" data-i="del"><i data-lucide="x"></i></button>';
    row.querySelector('[data-i="desc"]').value = desc;
    row.querySelector('[data-i="qty"]').value = qty;
    row.querySelector('[data-i="price"]').value = price;
    row.querySelector('[data-i="del"]').addEventListener('click', () => { row.remove(); calc(); });
    container.appendChild(row);
    if (window.lucide) lucide.createIcons();
    calc();
  };
  const calc = () => {
    const sym = SYM[o.val('invCurrency')] || '';
    let sub = 0;
    container.querySelectorAll('.invoice-row').forEach((r) => {
      sub += (+r.querySelector('[data-i="qty"]').value || 0) * (+r.querySelector('[data-i="price"]').value || 0);
    });
    const tax = sub * ((+o.val('invTax') || 0) / 100);
    const disc = sub * ((+o.val('invDiscount') || 0) / 100);
    const total = sub + tax - disc;
    const f = (n) => sym + ' ' + n.toFixed(2);
    totals.innerHTML = '<span>' + t('inv.subtotal') + ' <b>' + esc(f(sub)) + '</b></span><span>' + t('inv.taxLabel') + ' <b>' + esc(f(tax)) + '</b></span><span>' + t('inv.discountLabel') + ' <b>' + esc(f(disc)) + '</b></span><span class="grand">' + t('inv.total') + ' <b>' + esc(f(total)) + '</b></span>';
  };
  o.root.querySelector('[data-inv-add]').addEventListener('click', () => addRow());
  const waBtn = o.root.querySelector('[data-inv-wa]');
  if (waBtn) waBtn.addEventListener('click', () => {
    const sym = SYM[o.val('invCurrency')] || '';
    const rows = [...container.querySelectorAll('.invoice-row')].map((r) => ({
      desc: r.querySelector('[data-i="desc"]').value || '-',
      qty: +r.querySelector('[data-i="qty"]').value || 0,
      price: +r.querySelector('[data-i="price"]').value || 0,
    })).filter((r) => r.qty || r.price);
    let sub = 0; rows.forEach((r) => { sub += r.qty * r.price; });
    const tax = sub * ((+o.val('invTax') || 0) / 100);
    const disc = sub * ((+o.val('invDiscount') || 0) / 100);
    const total = sub + tax - disc;
    const W = 760, pad = 30, lineH = 34;
    const H = 260 + rows.length * lineH + 190;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.strokeRect(10, 10, W - 20, H - 20);
    ctx.fillStyle = '#111827'; ctx.textAlign = 'center';
    ctx.font = '800 30px Inter, "Noto Nastaliq Urdu", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(o.val('invBusiness') || 'My Shop', W / 2, 60);
    ctx.font = '500 16px Inter, sans-serif'; ctx.fillStyle = '#475569';
    if (o.val('invPhone')) ctx.fillText(o.val('invPhone'), W / 2, 84);
    ctx.fillText((o.val('invDate') || new Date().toISOString().slice(0, 10)), W / 2, 106);
    ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(pad, 124); ctx.lineTo(W - pad, 124); ctx.stroke();
    ctx.textAlign = 'left'; ctx.font = '600 16px Inter, sans-serif'; ctx.fillStyle = '#111827';
    ctx.fillText('Customer: ' + (o.val('invClient') || '-'), pad, 152);
    let y = 190;
    ctx.font = '700 15px Inter, sans-serif';
    ctx.fillText('Item', pad, y); ctx.textAlign = 'right';
    ctx.fillText('Qty', W - 250, y); ctx.fillText('Rate', W - 140, y); ctx.fillText('Amount', W - pad, y);
    ctx.textAlign = 'left'; ctx.font = '500 15px Inter, sans-serif';
    y += 10; ctx.strokeStyle = '#e2e8f0'; ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
    y += 26;
    rows.forEach((r) => {
      ctx.fillStyle = '#111827'; ctx.textAlign = 'left';
      ctx.fillText(r.desc.length > 34 ? r.desc.slice(0, 33) + '…' : r.desc, pad, y);
      ctx.textAlign = 'right';
      ctx.fillText(String(r.qty), W - 250, y); ctx.fillText(sym + ' ' + r.price.toFixed(2), W - 140, y); ctx.fillText(sym + ' ' + (r.qty * r.price).toFixed(2), W - pad, y);
      y += lineH;
    });
    y += 4; ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke(); y += 30;
    const line = (label, val, bold) => {
      ctx.font = (bold ? '800 19px' : '500 16px') + ' Inter, sans-serif'; ctx.fillStyle = bold ? '#111827' : '#475569';
      ctx.textAlign = 'left'; ctx.fillText(label, W - 320, y);
      ctx.textAlign = 'right'; ctx.fillText(val, W - pad, y); y += bold ? 36 : 28;
    };
    line('Subtotal', sym + ' ' + sub.toFixed(2));
    if (tax) line('Tax', sym + ' ' + tax.toFixed(2));
    if (disc) line('Discount', '-' + sym + ' ' + disc.toFixed(2));
    line('GRAND TOTAL', sym + ' ' + total.toFixed(2), true);
    ctx.textAlign = 'center'; ctx.fillStyle = '#64748b'; ctx.font = '500 15px Inter, sans-serif';
    ctx.fillText('Thank you! Please visit again.', W / 2, H - 40);
    c.toBlob((b) => downloadBlob(b, 'whatsapp-receipt.png'), 'image/png');
  });
  [o.opt('invTax'), o.opt('invDiscount'), o.opt('invCurrency')].forEach((el) => el.addEventListener('input', calc));
  container.addEventListener('input', calc);
  o.root.querySelector('[data-inv-pdf]').addEventListener('click', async () => {
    try {
      const doc = await PDFLib.PDFDocument.create();
      const font = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
      const normal = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
      const page = doc.addPage([595, 842]);
      const sym = SYM[o.val('invCurrency')] || '';
      const maybeDate = o.val('invDate') || new Date().toISOString().slice(0, 10);
      let y = 800;
      const txt = (s, x, yy, size = 12, fnt = normal, color) => page.drawText(pSafe(s), { x, y: yy, size, font: fnt, color: color || PDFLib.rgb(0.1, 0.1, 0.1) });
      txt(t('inv.title').toUpperCase(), 40, y, 22, font, PDFLib.rgb(0.31, 0.27, 0.9)); y -= 40;
      txt(o.val('invBusiness') || '-', 40, y, 14, font); y -= 20;
      txt(t('inv.client') + ': ' + (o.val('invClient') || '-'), 40, y, 12); y -= 18;
      txt(t('inv.number') + ': ' + (o.val('invNumber') || '-') + '    ' + t('inv.date') + ': ' + maybeDate, 40, y, 11); y -= 34;
      page.drawLine({ start: { x: 40, y }, end: { x: 555, y }, thickness: 1, color: PDFLib.rgb(0.8, 0.8, 0.85) }); y -= 24;
      txt(t('inv.items'), 40, y, 12, font); txt('QTY', 340, y, 12, font); txt('PRICE', 410, y, 12, font); y -= 22;
      let sub = 0;
      container.querySelectorAll('.invoice-row').forEach((r) => {
        const d = r.querySelector('[data-i="desc"]').value || '-';
        const q = +r.querySelector('[data-i="qty"]').value || 0;
        const p = +r.querySelector('[data-i="price"]').value || 0;
        sub += q * p;
        txt(d.slice(0, 48), 40, y, 11); txt(String(q), 340, y, 11); txt(sym + ' ' + p.toFixed(2), 410, y, 11);
        y -= 20;
      });
      const tax = sub * ((+o.val('invTax') || 0) / 100), disc = sub * ((+o.val('invDiscount') || 0) / 100);
      y -= 18;
      txt(t('inv.subtotal') + ': ' + sym + ' ' + sub.toFixed(2), 330, y, 11); y -= 18;
      txt(t('inv.taxLabel') + ': ' + sym + ' ' + tax.toFixed(2), 330, y, 11); y -= 18;
      txt(t('inv.discountLabel') + ': ' + sym + ' ' + disc.toFixed(2), 330, y, 11); y -= 24;
      txt(t('inv.total') + ': ' + sym + ' ' + (sub + tax - disc).toFixed(2), 330, y, 15, font, PDFLib.rgb(0.31, 0.27, 0.9));
      const saved = await doc.save();
      downloadBlob(new Blob([saved], { type: 'application/pdf' }), (o.val('invNumber') || 'invoice') + '.pdf');
      toast(t('toast.done'), 'ok');
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  });
  const today = new Date().toISOString().slice(0, 10);
  o.opt('invDate').value = today;
  addRow('Design work', 1, 100);
  calc();
}

/* -------------------------- 7. MARKDOWN TO PDF/HTML ----------------------- */
function mdInline(s) {
  return s.replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}
function mdToHtml(src) {
  const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const lines = escHtml(src).split('\n');
  let out = '', inList = false, inCode = false;
  lines.forEach((line) => {
    if (/^```/.test(line.trim())) { out += inCode ? '</pre>' : '<pre>'; inCode = !inCode; return; }
    if (inCode) { out += line + '\n'; return; }
    const h = line.match(/^(#{1,3})\s+(.*)/);
    if (h) { const n = h[1].length; out += '<h' + n + '>' + mdInline(h[2]) + '</h' + n + '>'; return; }
    const li = line.match(/^\s*[-*]\s+(.*)/);
    if (li) { if (!inList) { out += '<ul>'; inList = true; } out += '<li>' + mdInline(li[1]) + '</li>'; return; }
    if (inList) { out += '</ul>'; inList = false; }
    if (!line.trim()) { out += '<p></p>'; return; }
    out += '<p>' + mdInline(line) + '</p>';
  });
  if (inList) out += '</ul>';
  if (inCode) out += '</pre>';
  return out;
}
function setupMarkdown(o) {
  const input = o.opt('mdInput'), preview = o.root.querySelector('[data-md-preview]');
  const render = () => { preview.innerHTML = mdToHtml(input.value); };
  input.addEventListener('input', render);
  o.root.querySelectorAll('[data-md]').forEach((b) => b.addEventListener('click', () => {
    const s = input.selectionStart, e = input.selectionEnd, sel = input.value.slice(s, e);
    const pairs = {
      h1: ['# ', ''], bold: ['**' + (sel || 'bold') + '**', ''], italic: ['*' + (sel || 'italic') + '*', ''],
      list: ['- ' + (sel || 'item'), ''], quote: ['> ' + (sel || 'quote'), ''], code: ['`' + (sel || 'code') + '`', ''], link: ['[' + (sel || 'text') + '](https://)', ''],
    };
    const [ins] = pairs[b.dataset.md];
    input.value = input.value.slice(0, s) + ins + input.value.slice(e);
    input.focus(); input.setSelectionRange(s + ins.length, s + ins.length);
    render();
  }));
  o.root.querySelector('[data-md-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(input.value)) ? 'ok' : 'err'));
  o.root.querySelector('[data-md-html]').addEventListener('click', () => {
    const html = '<!doctype html><html><head><meta charset="utf-8"><title>Notes</title><style>body{font-family:system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.7}code{background:#f1f5f9;padding:2px 4px;border-radius:4px}pre{background:#f1f5f9;padding:12px;border-radius:8px;overflow:auto}a{color:#4f46e5}</style></head><body>' + mdToHtml(input.value) + '</body></html>';
    downloadBlob(new Blob([html], { type: 'text/html' }), 'notes.html');
  });
  o.root.querySelector('[data-md-pdf]').addEventListener('click', async () => {
    try {
      const doc = await PDFLib.PDFDocument.create();
      const bold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
      const normal = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
      let page = doc.addPage([595, 842]), y = 800;
      const ensure = () => { if (y < 50) { page = doc.addPage([595, 842]); y = 800; } };
      input.value.split('\n').forEach((raw) => {
        const line = pSafe(raw.replace(/[#*`]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'));
        const h = raw.match(/^(#{1,3})\s+/);
        const size = h ? 18 - h[1].length * 2 : 11;
        const fnt = h ? bold : normal;
        const chunks = line.match(/.{1,90}/g) || [''];
        chunks.forEach((ch) => { ensure(); page.drawText(ch, { x: 40, y, size, font: fnt }); y -= size + 6; });
      });
      const saved = await doc.save();
      downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'notes.pdf');
      toast(t('toast.done'), 'ok');
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  });
  render();
}

/* -------------------------- 8. JSON / CSV --------------------------------- */
function jsonError(err, src) {
  const m = String(err.message || '').match(/position\s+(\d+)/i);
  if (!m) return String(err.message || err);
  const pos = +m[1], before = src.slice(0, pos);
  const line = before.split('\n').length, col = pos - before.lastIndexOf('\n');
  return 'Line ' + line + ', column ' + col + ': ' + err.message;
}
function csvEscape(v) { const s = String(v === null || v === undefined ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function parseCsv(text) {
  const rows = []; let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => String(x).trim()));
}
function setupJson(o) {
  const input = o.opt('jsInput'), out = o.root.querySelector('[data-js-out]'), errEl = o.root.querySelector('[data-js-error]');
  const show = (value, ext) => { out.value = value; out.dataset.ext = ext; errEl.hidden = true; };
  const fail = (msg) => { errEl.textContent = msg; errEl.hidden = false; };
  const run = (act) => {
    const src = input.value.trim();
    try {
      if (act === 'format') { show(JSON.stringify(JSON.parse(src), null, 2), 'json'); }
      else if (act === 'minify') { show(JSON.stringify(JSON.parse(src)), 'json'); }
      else if (act === 'toCsv') {
        const data = JSON.parse(src);
        const arr = Array.isArray(data) ? data : [data];
        const keys = [...new Set(arr.flatMap((x) => x && typeof x === 'object' ? Object.keys(x) : []))];
        const lines = [keys.map(csvEscape).join(',')];
        arr.forEach((obj) => lines.push(keys.map((k) => csvEscape(obj && obj[k])).join(',')));
        show(lines.join('\n'), 'csv');
      } else if (act === 'fromCsv') {
        const rows = parseCsv(src);
        if (!rows.length) throw new Error('Empty CSV');
        const head = rows[0], data = rows.slice(1).map((r) => {
          const obj = {}; head.forEach((h, i) => { obj[h] = r[i] === undefined ? '' : r[i]; }); return obj;
        });
        show(JSON.stringify(data, null, 2), 'json');
      }
      toast(t('js.done'), 'ok');
    } catch (e) { fail(jsonError(e, src)); }
  };
  o.root.querySelectorAll('[data-js]').forEach((b) => b.addEventListener('click', () => run(b.dataset.js)));
  o.root.querySelector('[data-js-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(out.value)) ? 'ok' : 'err'));
  o.root.querySelector('[data-js-download]').addEventListener('click', () => {
    if (!out.value) return;
    downloadBlob(new Blob([out.value], { type: out.dataset.ext === 'csv' ? 'text/csv' : 'application/json' }), 'data.' + (out.dataset.ext || 'json'));
  });
  o.root.querySelector('[data-js-clear]').addEventListener('click', () => { input.value = ''; out.value = ''; errEl.hidden = true; });
}

/* -------------------------- 9. REGEX TESTER -------------------------------- */
function setupRegex(o) {
  const pat = o.opt('rxPattern'), text = o.opt('rxText');
  const highlight = o.root.querySelector('[data-rx-highlight]'), countEl = o.root.querySelector('[data-rx-count]');
  const matchesEl = o.root.querySelector('[data-rx-matches]');
  const run = () => {
    const flags = (o.val('rxG') ? 'g' : '') + (o.val('rxi') ? 'i' : '') + (o.val('rxM') ? 'm' : '');
    const src = text.value || '';
    const safe = src.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    if (!pat.value) { highlight.textContent = safe; countEl.textContent = '0'; matchesEl.innerHTML = ''; return; }
    let re;
    try { re = new RegExp(pat.value, flags); }
    catch (e) { highlight.textContent = safe; countEl.textContent = t('rx.invalid'); matchesEl.innerHTML = ''; return; }
    let count = 0; const found = [];
    try {
      const r2 = new RegExp(pat.value, flags.includes('g') ? flags : flags + 'g');
      let m; while ((m = r2.exec(src)) !== null) { count++; found.push(m[0]); if (m[0] === '') r2.lastIndex++; if (count > 500) break; }
      highlight.innerHTML = safe.replace(new RegExp(pat.value, flags.includes('g') ? flags : flags), (mm) => '<mark>' + mm + '</mark>');
    } catch (e) { highlight.textContent = safe; }
    countEl.textContent = count + ' ' + t('rx.matches');
    matchesEl.innerHTML = found.slice(0, 30).map((m) => '<span>' + esc(m) + '</span>').join('');
  };
  [pat, text, o.opt('rxG'), o.opt('rxi'), o.opt('rxM')].forEach((el) => el.addEventListener('input', run));
  run();
}

/* -------------------------- 10. JWT + HASH -------------------------------- */
function setupJwt(o) {
  const decode = async () => {
    try {
      const token = (o.val('jwtToken') || '').trim();
      const parts = token.split('.');
      if (parts.length < 2) throw new Error(t('jwt.invalid'));
      const dec = (p) => {
        let s = p.replace(/-/g, '+').replace(/_/g, '/');
        while (s.length % 4) s += '=';
        const bin = atob(s);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder().decode(bytes);
      };
      const header = JSON.parse(dec(parts[0]));
      let payload = {};
      try { payload = JSON.parse(dec(parts[1])); } catch (e) { payload = { raw: dec(parts[1]) }; }
      o.root.querySelector('[data-jwt-out]').textContent = 'HEADER\n' + JSON.stringify(header, null, 2) + '\n\nPAYLOAD\n' + JSON.stringify(payload, null, 2);
    } catch (e) { o.root.querySelector('[data-jwt-out]').textContent = t('jwt.invalid'); }
  };
  o.root.querySelector('[data-jwt-decode]').addEventListener('click', decode);

  const hash = async (algo) => {
    if (!window.crypto || !window.crypto.subtle) { toast(t('error.generic'), 'err'); return; }
    const bytes = new TextEncoder().encode(o.val('hashInput') || '');
    const digest = await window.crypto.subtle.digest(algo, bytes);
    const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
    const item = document.createElement('div'); item.className = 'hash-item';
    item.innerHTML = '<b>' + algo + '</b><code></code>';
    item.querySelector('code').textContent = hex;
    item.title = t('jwt.copyHash');
    item.addEventListener('click', async () => toast(t('toast.done'), (await exCopy(hex)) ? 'ok' : 'err'));
    o.root.querySelector('[data-hash-out]').prepend(item);
  };
  o.root.querySelectorAll('[data-hash]').forEach((b) => b.addEventListener('click', () => hash(b.dataset.hash).catch((e) => toast(t('error.generic') + ': ' + e.message, 'err'))));
}

/* ============================== INIT ====================================== */
function initProTools() {
  // ToolApp-based batch tool
  const bw = new ToolApp({ id: 'batch-watermark', accept: isImage, max: 25, thumbType: 'image', process: procBatchWatermark });
  tools.push(bw); bw.syncSegments(); bw.renderList(); bw.renderOutput();

  // Custom tools
  const mk = proTool('device-mockup'); if (mk) setupMockup(mk);
  const quote = proTool('quote-card'); if (quote) setupQuote(quote);
  const pal = proTool('palette-extractor'); if (pal) {
    pal.process = procPalette;
    pal.clear = function () { this.root.querySelector('[data-palette-box]').hidden = true; this.root.querySelector('[data-palette-grid]').innerHTML = ''; };
  }
  const sig = proTool('signature-pad'); if (sig) setupSignature(sig);
  const inv = proTool('invoice-generator'); if (inv) setupInvoice(inv);
  const md = proTool('markdown-pdf'); if (md) setupMarkdown(md);
  const jt = proTool('json-tools'); if (jt) setupJson(jt);
  const rx = proTool('regex-tester'); if (rx) setupRegex(rx);
  const jwt = proTool('jwt-hash'); if (jwt) setupJwt(jwt);
}
