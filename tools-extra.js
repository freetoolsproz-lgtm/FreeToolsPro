/* ============================================================================
   FreeToolsPro — tools-extra.js
   Ten additional 100% client-side tools layered on top of app.js.
   No existing tool, style, theme or routing behaviour is modified here.
   Heavy libraries (QR, exifr, Tesseract.pdf-encrypt) are lazy-loaded on demand.
   ============================================================================ */

'use strict';

/* ------------------------- Translations (4 languages) ---------------------- */
const EXTRA_I18N = {
  en: {
    'nav.compresskb': 'Exact KB', 'nav.cropper': 'Crop', 'nav.base64color': 'Base64 / Color',
    'nav.exifviewer': 'EXIF Viewer', 'nav.pdfcompress': 'PDF Compress', 'nav.pdforganize': 'PDF Pages',
    'nav.pdfwatermark': 'Watermark', 'nav.pdfpassword': 'Protect / Unlock', 'nav.qr': 'QR Code', 'nav.ocr': 'OCR Text',
    'find.searchPlaceholder': 'Search tools: compress, PDF, QR, OCR...', 'find.all': 'All', 'find.image': 'Image',
    'find.pdf': 'PDF', 'find.utilities': 'Utilities', 'find.noResults': 'No tools match your search.',
    'kb.title': 'Exact Target KB Compressor', 'kb.desc': 'Binary-search compression lands strictly under your chosen size, without losing aspect ratio.',
    'kb.target': 'Target size (KB)', 'kb.targetHint': 'Quality and dimensions are tuned automatically until the file fits.',
    'kb.quick': 'Quick presets', 'kb.maxWidth': 'Max width (0 = original)', 'kb.format': 'Output format', 'kb.action': 'Compress to KB',
    'crop.title': 'Image Cropper & Aspect Presets', 'crop.desc': 'Drag the crop box, choose an aspect ratio, then apply. Works with touch too.',
    'crop.ratio': 'Aspect ratio', 'crop.free': 'Free', 'crop.square': '1:1 (Instagram)', 'crop.wide': '16:9 (YouTube Thumbnail)',
    'crop.tall': '9:16 (Reels / Shorts)', 'crop.passport': 'Passport Photo (35×45 mm)', 'crop.format': 'Output format', 'crop.action': 'Apply Crop',
    'b64.title': 'Image to Base64 & Color Picker', 'b64.desc': 'Get a copyable data URI, and tap any pixel to read its exact HEX and RGB color.',
    'b64.pickedColor': 'Picked color', 'b64.copyHex': 'Copy HEX', 'b64.copyRgb': 'Copy RGB',
    'b64.tapHint': 'Tap anywhere on the image to pick a color.', 'b64.dataUri': 'Base64 data URI', 'b64.copyAll': 'Copy Base64', 'b64.action': 'Generate',
    'exif.title': 'EXIF / Metadata Viewer & Cleaner', 'exif.desc': 'See camera, date, resolution and GPS tags, then download a metadata-free copy.',
    'exif.found': 'Embedded metadata', 'exif.clean': 'Download Clean Image', 'exif.action': 'View Metadata',
    'exif.none': 'No embedded metadata found.', 'exif.gps': 'GPS location',
    'pc.title': 'PDF Compressor', 'pc.desc': 'Rebuild pages at a lower resolution with pdf.js + pdf-lib. Original vs compressed size shown.',
    'pc.level': 'Compression level', 'pc.low': 'Low — best quality', 'pc.medium': 'Medium — balanced', 'pc.high': 'High — smallest', 'pc.action': 'Compress PDF',
    'po.title': 'Rotate & Reorder PDF Pages', 'po.desc': 'Rotate, delete and rearrange pages visually, then save the new PDF.',
    'po.pages': 'Pages', 'po.action': 'Save PDF', 'po.left': 'Rotate 90° left', 'po.right': 'Rotate 90° right',
    'po.flip': 'Rotate 180°', 'po.up': 'Move up', 'po.down': 'Move down', 'po.delete': 'Delete page',
    'pw.title': 'Add Watermark & Page Numbers', 'pw.desc': 'Stamp a diagonal watermark and/or automatic page numbers on every page.',
    'pw.text': 'Watermark text', 'pw.opacity': 'Opacity', 'pw.color': 'Color', 'pw.size': 'Font size',
    'pw.pageNumbers': 'Add page numbers', 'pw.position': 'Page number position', 'pw.bottomCenter': 'Bottom center',
    'pw.bottomRight': 'Bottom right', 'pw.action': 'Apply to PDF',
    'pp.title': 'Password Protect / Unlock PDF', 'pp.desc': 'Encrypt a PDF with a password, or unlock one you already know the password for.',
    'pp.mode': 'Mode', 'pp.protect': 'Protect', 'pp.unlock': 'Unlock', 'pp.password': 'Password',
    'pp.unlockHint': 'Pages are rendered and rebuilt into a new unlocked PDF.',
    'pp.action': 'Process PDF', 'pp.needPassword': 'Please enter a password.', 'pp.wrongPassword': 'Incorrect password or unreadable PDF.',
    'qr.title': 'Custom QR Code Generator', 'qr.desc': 'High-resolution QR for text, links, WhatsApp or Wi-Fi — with your own colors and logo.',
    'qr.type': 'Content type', 'qr.text': 'Text', 'qr.url': 'URL', 'qr.whatsapp': 'WhatsApp', 'qr.wifi': 'Wi-Fi',
    'qr.yourText': 'Your text', 'qr.webAddress': 'Web address', 'qr.phone': 'Phone number', 'qr.message': 'Message',
    'qr.ssid': 'Network name', 'qr.wifiPass': 'Password', 'qr.foreground': 'Foreground', 'qr.background': 'Background',
    'qr.logo': 'Center logo (optional)', 'qr.action': 'Generate QR', 'split.rangePlaceholder': 'e.g. 1-3,5,8-10', 'pw.watermarkPlaceholder': 'CONFIDENTIAL', 'qr.textPlaceholder': 'Hello world!', 'qr.urlPlaceholder': 'https://example.com', 'qr.phonePlaceholder': '923001234567', 'qr.messagePlaceholder': 'Hello', 'qr.ssidPlaceholder': 'My WiFi', 'qr.passPlaceholder': 'password', 'exif.make': 'Make', 'exif.model': 'Model', 'exif.software': 'Software', 'exif.dateTaken': 'Date taken', 'exif.createDate': 'Create date', 'exif.modifyDate': 'Modify date', 'exif.width': 'Width', 'exif.height': 'Height', 'exif.iso': 'ISO', 'exif.fNumber': 'F-number', 'exif.exposure': 'Exposure', 'exif.focalLength': 'Focal length', 'exif.lens': 'Lens', 'exif.artist': 'Artist', 'exif.copyright': 'Copyright',
    'ocr.title': 'OCR — Image to Text', 'ocr.desc': 'Extract selectable text from photos and receipts in your browser with Tesseract.js.',
    'ocr.language': 'Text language', 'ocr.eng': 'English', 'ocr.ara': 'Arabic', 'ocr.hin': 'Hindi', 'ocr.urd': 'Urdu',
    'ocr.firstLoad': 'First run downloads the language model; later runs are cached.',
    'ocr.extracted': 'Extracted text', 'ocr.copy': 'Copy Text', 'ocr.action': 'Extract Text',
  },

  ur: {
    'nav.compresskb': 'درست KB', 'nav.cropper': 'کاٹنا', 'nav.base64color': 'Base64 / رنگ',
    'nav.exifviewer': 'EXIF دیکھیں', 'nav.pdfcompress': 'PDF کمپریس', 'nav.pdforganize': 'PDF صفحات',
    'nav.pdfwatermark': 'واٹر مارک', 'nav.pdfpassword': 'محفوظ / کھولیں', 'nav.qr': 'QR کوڈ', 'nav.ocr': 'OCR متن',
    'find.searchPlaceholder': 'ٹول تلاش کریں: کمپریس، PDF، QR، OCR...', 'find.all': 'سب', 'find.image': 'تصویر',
    'find.pdf': 'PDF', 'find.utilities': 'افادیت', 'find.noResults': 'آپ کی تلاش سے کوئی ٹول نہیں ملا۔',
    'kb.title': 'درست KB کمپریسر', 'kb.desc': 'بائنری سرچ کے ذریعے فائل آپ کے مطلوبہ سائز سے نیچے آ جاتی ہے، تناسب بھی برقرار رہتا ہے۔',
    'kb.target': 'ہدف سائز (KB)', 'kb.targetHint': 'فائل فٹ ہونے تک کوالٹی اور سائز خودکار طے ہوتے ہیں۔',
    'kb.quick': 'فوری سائز', 'kb.maxWidth': 'زیادہ سے زیادہ چوڑائی (0 = اصل)', 'kb.format': 'آؤٹ پٹ فارمیٹ', 'kb.action': 'KB میں کمپریس کریں',
    'crop.title': 'تصویر کاٹنا اور تناسب', 'crop.desc': 'کاٹنے والے خانے کو گھسیٹیں، تناسب چنیں اور لاگو کریں۔ ٹچ پر بھی کام کرتا ہے۔',
    'crop.ratio': 'تناسب', 'crop.free': 'آزاد', 'crop.square': '1:1 (انسٹاگرام)', 'crop.wide': '16:9 (یوٹیوب تھمب نیل)',
    'crop.tall': '9:16 (ریلز / شارٹس)', 'crop.passport': 'پاسپورٹ تصویر (35×45 ملی میٹر)', 'crop.format': 'آؤٹ پٹ فارمیٹ', 'crop.action': 'کاٹno لاگو کریں',
    'b64.title': 'تصویر سے Base64 اور رنگ چننا', 'b64.desc': 'کاپی کرنے کے قابل data URI حاصل کریں اور تصویر کے کسی بھی حصے کو ٹیپ کر کے HEX اور RGB رنگ جانیں۔',
    'b64.pickedColor': 'منتخب رنگ', 'b64.copyHex': 'HEX کاپی', 'b64.copyRgb': 'RGB کاپی',
    'b64.tapHint': 'رنگ چننے کے لیے تصویر پر کسی بھی جگہ ٹیپ کریں۔', 'b64.dataUri': 'Base64 data URI', 'b64.copyAll': 'Base64 کاپی', 'b64.action': 'بنائیں',
    'exif.title': 'EXIF / میٹا ڈیٹا دیکھنا اور صاف کرنا', 'exif.desc': 'کیمرہ، تاریخ، ریزولوشن اور GPS دیکھیں، پھر بغیر میٹا ڈیٹا والی تصویر ڈاؤن لوڈ کریں۔',
    'exif.found': 'شامل میٹا ڈیٹا', 'exif.clean': 'صاف تصویر ڈاؤن لوڈ', 'exif.action': 'میٹا ڈیٹا دیکھیں',
    'exif.none': 'کوئی میٹا ڈیٹا نہیں ملا۔', 'exif.gps': 'GPS مقام',
    'pc.title': 'PDF کمپریسر', 'pc.desc': 'pdf.js اور pdf-lib سے صفحات کو کم ریزولوشن پر دوبارہ بنائیں۔ اصل اور کمپریس سائز دکھایا جاتا ہے۔',
    'pc.level': 'کمپریشن لیول', 'pc.low': 'کم — بہترین کوالٹی', 'pc.medium': 'درمیانہ — متوازن', 'pc.high': 'زیادہ — چھوٹا سائز', 'pc.action': 'PDF کمپریس کریں',
    'po.title': 'PDF صفحات گھمائیں اور ترتیب دیں', 'po.desc': 'صفحات کو گھمائیں، حذف کریں اور دوبارہ ترتیب دیں، پھر نیا PDF محفوظ کریں۔',
    'po.pages': 'صفحات', 'po.action': 'PDF محفوظ کریں', 'po.left': '90° بائیں گھمائیں', 'po.right': '90° دائیں گھمائیں',
    'po.flip': '180° گھمائیں', 'po.up': 'اوپر', 'po.down': 'نیچے', 'po.delete': 'صفحہ حذف کریں',
    'pw.title': 'واٹر مارک اور صفحہ نمبر', 'pw.desc': 'ہر صفحے پر ترچھا واٹر مارک اور/یا خودکار صفحہ نمبر لگائیں۔',
    'pw.text': 'واٹر مارک متن', 'pw.opacity': 'شفافیت', 'pw.color': 'رنگ', 'pw.size': 'فونٹ سائز',
    'pw.pageNumbers': 'صفحہ نمبر شامل کریں', 'pw.position': 'صفحہ نمبر کی جگہ', 'pw.bottomCenter': 'نیچے درمیان',
    'pw.bottomRight': 'نیچے دائیں', 'pw.action': 'PDF پر لاگو کریں',
    'pp.title': 'PDF پاس ورڈ سے محفوظ / کھولیں', 'pp.desc': 'PDF کو پاس ورڈ سے محفوظ کریں، یا جس پاس ورڈ کو جانتے ہیں اسے کھول کر نیا کپی محفوظ کریں۔',
    'pp.mode': 'موڈ', 'pp.protect': 'محفوظ کریں', 'pp.unlock': 'کھولیں', 'pp.password': 'پاس ورڈ',
    'pp.unlockHint': 'صفحات رینڈر ہو کر نئی غیر محفوظ PDF میں محفوظ ہو جاتے ہیں۔',
    'pp.action': 'PDF پر عمل کریں', 'pp.needPassword': 'براہِ کرم پاس ورڈ درج کریں۔', 'pp.wrongPassword': 'پاس ورڈ غلط ہے یا PDF نہیں پڑھی جا سکی۔',
    'qr.title': 'حسبِ منشا QR کوڈ', 'qr.desc': 'متن، لنک، واٹس ایپ یا وائی فائی کے لیے ہائی ریزولوشن QR — اپنے رنگوں اور لوگو کے ساتھ۔',
    'qr.type': 'مواد کی قسم', 'qr.text': 'متن', 'qr.url': 'لنک', 'qr.whatsapp': 'واٹس ایپ', 'qr.wifi': 'وائی فائی',
    'qr.yourText': 'آپ کا متن', 'qr.webAddress': 'ویب ایڈریس', 'qr.phone': 'فون نمبر', 'qr.message': 'پیغام',
    'qr.ssid': 'نیٹ ورک کا نام', 'qr.wifiPass': 'پاس ورڈ', 'qr.foreground': 'اگلا رنگ', 'qr.background': 'پس منظر',
    'qr.logo': 'درمیانی لوگو (اختیاری)', 'qr.action': 'QR بنائیں', 'split.rangePlaceholder': 'مثال: 1-3،5،8-10', 'pw.watermarkPlaceholder': 'محرم', 'qr.textPlaceholder': 'السلام علیکم!', 'qr.urlPlaceholder': 'https://example.com', 'qr.phonePlaceholder': '923001234567', 'qr.messagePlaceholder': 'السلام علیکم', 'qr.ssidPlaceholder': 'میرا وائی فائی', 'qr.passPlaceholder': 'پاس ورڈ', 'exif.make': 'سازنده', 'exif.model': 'ماڈل', 'exif.software': 'سافٹ ویئر', 'exif.dateTaken': 'تصویر کی تاریخ', 'exif.createDate': 'تخلیق کی تاریخ', 'exif.modifyDate': 'ترمیم کی تاریخ', 'exif.width': 'چوڑائی', 'exif.height': 'اونچائی', 'exif.iso': 'ISO', 'exif.fNumber': 'ایپرچر', 'exif.exposure': 'ایکسپوزر', 'exif.focalLength': 'فوکل لینتھ', 'exif.lens': 'لینز', 'exif.artist': 'فنکار', 'exif.copyright': 'کاپی رائٹ',
    'ocr.title': 'OCR — تصویر سے متن', 'ocr.desc': 'Tesseract.js سے تصاویر اور رسیدوں سے قابلِ کاپی متن نکالیں۔',
    'ocr.language': 'متن کی زبان', 'ocr.eng': 'انگریزی', 'ocr.ara': 'عربی', 'ocr.hin': 'ہندی', 'ocr.urd': 'اردو',
    'ocr.firstLoad': 'پہلی بار زبان کا ماڈل ڈاؤن لوڈ ہوتا ہے؛ بعد میں کیش سے چلتا ہے۔',
    'ocr.extracted': 'نکالا گیا متن', 'ocr.copy': 'متن کاپی کریں', 'ocr.action': 'متن نکالیں',
  },

  ar: {
    'nav.compresskb': 'حجم محدد', 'nav.cropper': 'قص', 'nav.base64color': 'Base64 / لون',
    'nav.exifviewer': 'عرض EXIF', 'nav.pdfcompress': 'ضغط PDF', 'nav.pdforganize': 'صفحات PDF',
    'nav.pdfwatermark': 'علامة مائية', 'nav.pdfpassword': 'حماية / فتح', 'nav.qr': 'رمز QR', 'nav.ocr': 'نص OCR',
    'find.searchPlaceholder': 'ابحث عن أداة: ضغط، PDF، QR، OCR...', 'find.all': 'الكل', 'find.image': 'صورة',
    'find.pdf': 'PDF', 'find.utilities': 'أدوات', 'find.noResults': 'لا توجد أدوات مطابقة لبحثك.',
    'kb.title': 'ضاغط بحجم KB محدد', 'kb.desc': 'بحث ثنائي يضغط الصورة إلى أقل من الحجم المطلوب مع الحفاظ على النسبة.',
    'kb.target': 'الحجم المستهدف (KB)', 'kb.targetHint': 'تُضبط الجودة والأبعاد تلقائياً حتى يتناسب الملف.',
    'kb.quick': 'إعدادات سريعة', 'kb.maxWidth': 'أقصى عرض (0 = الأصلي)', 'kb.format': 'صيغة الإخراج', 'kb.action': 'اضغط إلى KB',
    'crop.title': 'قص الصورة ونسب الأبعاد', 'crop.desc': 'اسحب مربع القص، اختر النسبة، ثم طبّق. يعمل باللمس أيضاً.',
    'crop.ratio': 'النسبة', 'crop.free': 'حر', 'crop.square': '1:1 (إنستغرام)', 'crop.wide': '16:9 (صورة يوتيوب)',
    'crop.tall': '9:16 (ريلز / شورتس)', 'crop.passport': 'صورة جواز سفر (35×45 مم)', 'crop.format': 'صيغة الإخراج', 'crop.action': 'تطبيق القص',
    'b64.title': 'صورة إلى Base64 وانتقاء لون', 'b64.desc': 'احصل على data URI قابل للنسخ، واضغط على أي بكسل لمعرفة لونه HEX و RGB.',
    'b64.pickedColor': 'اللون المختار', 'b64.copyHex': 'نسخ HEX', 'b64.copyRgb': 'نسخ RGB',
    'b64.tapHint': 'اضغط على أي مكان في الصورة لانتقاء اللون.', 'b64.dataUri': 'Base64 data URI', 'b64.copyAll': 'نسخ Base64', 'b64.action': 'إنشاء',
    'exif.title': 'عرض بيانات EXIF وتنظيفها', 'exif.desc': 'اعرض الكاميرا والتاريخ والدقة وبيانات GPS، ثم نزّل نسخة خالية من البيانات الوصفية.',
    'exif.found': 'البيانات المضمنة', 'exif.clean': 'تنزيل صورة نظيفة', 'exif.action': 'عرض البيانات',
    'exif.none': 'لم يتم العثور على بيانات وصفية.', 'exif.gps': 'موقع GPS',
    'pc.title': 'ضاغط PDF', 'pc.desc': 'أعد بناء الصفحات بدقة أقل باستخدام pdf.js و pdf-lib. يُعرض الحجم الأصلي والمضغوط.',
    'pc.level': 'مستوى الضغط', 'pc.low': 'منخفض — أفضل جودة', 'pc.medium': 'متوسط — متوازن', 'pc.high': 'مرتفع — أصغر حجم', 'pc.action': 'ضغط PDF',
    'po.title': 'تدوير وترتيب صفحات PDF', 'po.desc': 'أدر الصفحات واحذفها وأعد ترتيبها بصرياً، ثم احفظ PDF الجديد.',
    'po.pages': 'الصفحات', 'po.action': 'حفظ PDF', 'po.left': 'تدوير 90° يسار', 'po.right': 'تدوير 90° يمين',
    'po.flip': 'تدوير 180°', 'po.up': 'لأعلى', 'po.down': 'لأسفل', 'po.delete': 'حذف الصفحة',
    'pw.title': 'إضافة علامة مائية وأرقام صفحات', 'pw.desc': 'ضع علامة مائية مائلة و/أو أرقام صفحات تلقائية على كل صفحة.',
    'pw.text': 'نص العلامة المائية', 'pw.opacity': 'الشفافية', 'pw.color': 'اللون', 'pw.size': 'حجم الخط',
    'pw.pageNumbers': 'إضافة أرقام الصفحات', 'pw.position': 'موضع رقم الصفحة', 'pw.bottomCenter': 'أسفل الوسط',
    'pw.bottomRight': 'أسفل اليمين', 'pw.action': 'تطبيق على PDF',
    'pp.title': 'حماية PDF بكلمة مرور / فتحه', 'pp.desc': 'شفّر PDF بكلمة مرور، أو افتح ملفاً تعرف كلمة مروره واحفظ نسخة غير محمية.',
    'pp.mode': 'الوضع', 'pp.protect': 'حماية', 'pp.unlock': 'فتح', 'pp.password': 'كلمة المرور',
    'pp.unlockHint': 'تُعرض الصفحات ويُعاد بناؤها في ملف PDF جديد غير محمي.',
    'pp.action': 'معالجة PDF', 'pp.needPassword': 'يرجى إدخال كلمة مرور.', 'pp.wrongPassword': 'كلمة المرور غير صحيحة أو الملف غير مقروء.',
    'qr.title': 'مولّد رمز QR مخصص', 'qr.desc': 'رمز QR عالي الدقة لنص أو رابط أو واتساب أو Wi-Fi — بألوانك وشعارك.',
    'qr.type': 'نوع المحتوى', 'qr.text': 'نص', 'qr.url': 'رابط', 'qr.whatsapp': 'واتساب', 'qr.wifi': 'Wi-Fi',
    'qr.yourText': 'نصك', 'qr.webAddress': 'عنوان الويب', 'qr.phone': 'رقم الهاتف', 'qr.message': 'الرسالة',
    'qr.ssid': 'اسم الشبكة', 'qr.wifiPass': 'كلمة المرور', 'qr.foreground': 'اللون الأمامي', 'qr.background': 'الخلفية',
    'qr.logo': 'شعار مركزي (اختياري)', 'qr.action': 'إنشاء QR', 'split.rangePlaceholder': 'مثال: 1-3،5،8-10', 'pw.watermarkPlaceholder': 'سري', 'qr.textPlaceholder': 'مرحباً بالعالم!', 'qr.urlPlaceholder': 'https://example.com', 'qr.phonePlaceholder': '923001234567', 'qr.messagePlaceholder': 'مرحباً', 'qr.ssidPlaceholder': 'شبكتي', 'qr.passPlaceholder': 'كلمة المرور', 'exif.make': 'الشركة المصنعة', 'exif.model': 'الطراز', 'exif.software': 'البرنامج', 'exif.dateTaken': 'تاريخ التقاط الصورة', 'exif.createDate': 'تاريخ الإنشاء', 'exif.modifyDate': 'تاريخ التعديل', 'exif.width': 'العرض', 'exif.height': 'الارتفاع', 'exif.iso': 'ISO', 'exif.fNumber': 'فتحة العدسة', 'exif.exposure': 'التعريض', 'exif.focalLength': 'البعد البؤري', 'exif.lens': 'العدسة', 'exif.artist': 'المصور', 'exif.copyright': 'حقوق النشر',
    'ocr.title': 'OCR — نص من الصورة', 'ocr.desc': 'استخرج نصاً قابلاً للتحديد من الصور والإيصالات باستخدام Tesseract.js.',
    'ocr.language': 'لغة النص', 'ocr.eng': 'الإنجليزية', 'ocr.ara': 'العربية', 'ocr.hin': 'الهندية', 'ocr.urd': 'الأردية',
    'ocr.firstLoad': 'أول تشغيل ينزّل نموذج اللغة، ثم يُخزّن مؤقتاً.',
    'ocr.extracted': 'النص المستخرج', 'ocr.copy': 'نسخ النص', 'ocr.action': 'استخراج النص',
  },

  hi: {
    'nav.compresskb': 'सटीक KB', 'nav.cropper': 'क्रॉप', 'nav.base64color': 'Base64 / रंग',
    'nav.exifviewer': 'EXIF देखें', 'nav.pdfcompress': 'PDF कंप्रेस', 'nav.pdforganize': 'PDF पृष्ठ',
    'nav.pdfwatermark': 'वॉटरमार्क', 'nav.pdfpassword': 'सुरक्षा / अनलॉक', 'nav.qr': 'QR कोड', 'nav.ocr': 'OCR टेक्स्ट',
    'find.searchPlaceholder': 'टूल खोजें: compress, PDF, QR, OCR...', 'find.all': 'सभी', 'find.image': 'इमेज',
    'find.pdf': 'PDF', 'find.utilities': 'उपयोगी', 'find.noResults': 'आपकी खोज से कोई टूल नहीं मिला।',
    'kb.title': 'सटीक KB कंप्रेसर', 'kb.desc': 'बाइनरी सर्च से फ़ाइल आपके तय आकार से नीचे आती है, अनुपात भी बना रहता है।',
    'kb.target': 'लक्ष्य आकार (KB)', 'kb.targetHint': 'फ़ाइल फ़िट होने तक गुणवत्ता और आकार स्वतः तय होते हैं।',
    'kb.quick': 'त्वरित आकार', 'kb.maxWidth': 'अधिकतम चौड़ाई (0 = मूल)', 'kb.format': 'आउटपुट फ़ॉर्मैट', 'kb.action': 'KB में compress करें',
    'crop.title': 'इमेज क्रॉप और अनुपात', 'crop.desc': 'क्रॉप बॉक्स खींचें, अनुपात चुनें और लागू करें। टच पर भी काम करता है।',
    'crop.ratio': 'अनुपात', 'crop.free': 'मुक्त', 'crop.square': '1:1 (इंस्टाग्राम)', 'crop.wide': '16:9 (YouTube थंबनेल)',
    'crop.tall': '9:16 (रील्स / शॉर्ट्स)', 'crop.passport': 'पासपोर्ट फ़ोटो (35×45 मिमी)', 'crop.format': 'आउटपुट फ़ॉर्मैट', 'crop.action': 'क्रॉप लागू करें',
    'b64.title': 'इमेज से Base64 और रंग चुनना', 'b64.desc': 'कॉपी करने योग्य data URI पाएँ और इमेज के किसी भी पिक्सल का HEX और RGB रंग जानें।',
    'b64.pickedColor': 'चुना गया रंग', 'b64.copyHex': 'HEX कॉपी', 'b64.copyRgb': 'RGB कॉपी',
    'b64.tapHint': 'रंग चुनने के लिए इमेज पर कहीं भी टैप करें।', 'b64.dataUri': 'Base64 data URI', 'b64.copyAll': 'Base64 कॉपी', 'b64.action': 'बनाएँ',
    'exif.title': 'EXIF / मेटाडेटा देखना और साफ़ करना', 'exif.desc': 'कैमरा, तारीख, रिज़ॉल्यूशन और GPS देखें, फिर बिना मेटाडेटा वाली इमेज डाउनलोड करें।',
    'exif.found': 'मौजूदा मेटाडेटा', 'exif.clean': 'साफ़ इमेज डाउनलोड', 'exif.action': 'मेटाडेटा देखें',
    'exif.none': 'कोई मेटाडेटा नहीं मिला।', 'exif.gps': 'GPS स्थान',
    'pc.title': 'PDF कंप्रेसर', 'pc.desc': 'pdf.js और pdf-lib से पृष्ठों को कम रिज़ॉल्यूशन पर दोबारा बनाएँ। मूल और compress आकार दिखता है।',
    'pc.level': 'कंप्रेशन स्तर', 'pc.low': 'कम — बेस्ट गुणवत्ता', 'pc.medium': 'मध्यम — संतुलित', 'pc.high': 'ज़्यादा — सबसे छोटा', 'pc.action': 'PDF compress करें',
    'po.title': 'PDF पृष्ठ घुमाएँ और क्रम बदलें', 'po.desc': 'पृष्ठों को घुमाएँ, हटाएँ और दोबारा क्रम दें, फिर नया PDF सहेजें।',
    'po.pages': 'पृष्ठ', 'po.action': 'PDF सहेजें', 'po.left': '90° बाएँ घुमाएँ', 'po.right': '90° दाएँ घुमाएँ',
    'po.flip': '180° घुमाएँ', 'po.up': 'ऊपर', 'po.down': 'नीचे', 'po.delete': 'पृष्ठ हटाएँ',
    'pw.title': 'वॉटरमार्क और पृष्ठ संख्या', 'pw.desc': 'हर पृष्ठ पर तिरछा वॉटरमार्क और/या स्वतः पृष्ठ संख्या लगाएँ।',
    'pw.text': 'वॉटरमार्क टेक्स्ट', 'pw.opacity': 'पारदर्शिता', 'pw.color': 'रंग', 'pw.size': 'फ़ॉन्ट आकार',
    'pw.pageNumbers': 'पृष्ठ संख्या जोड़ें', 'pw.position': 'पृष्ठ संख्या की जगह', 'pw.bottomCenter': 'नीचे बीच में',
    'pw.bottomRight': 'नीचे दाएँ', 'pw.action': 'PDF पर लागू करें',
    'pp.title': 'PDF पासवर्ड से सुरक्षित / अनलॉक', 'pp.desc': 'PDF को पासवर्ड से सुरक्षित करें, या जिसका पासवर्ड जानते हैं उसे खोल कर नई कॉपी सहेजें।',
    'pp.mode': 'मोड', 'pp.protect': 'सुरक्षित करें', 'pp.unlock': 'अनलॉक', 'pp.password': 'पासवर्ड',
    'pp.unlockHint': 'पृष्ठ रेंडर होकर नए असुरक्षित PDF में सहेजे जाते हैं।',
    'pp.action': 'PDF प्रोसेस करें', 'pp.needPassword': 'कृपया पासवर्ड दर्ज करें।', 'pp.wrongPassword': 'पासवर्ड गलत है या PDF पढ़ी नहीं जा सकी।',
    'qr.title': 'कस्टम QR कोड जेनरेटर', 'qr.desc': 'टेक्स्ट, लिंक, व्हाट्सएप या Wi‑Fi के लिए हाई-रिज़ॉल्यूशन QR — अपने रंगों और लोगो के साथ।',
    'qr.type': 'सामग्री प्रकार', 'qr.text': 'टेक्स्ट', 'qr.url': 'लिंक', 'qr.whatsapp': 'व्हाट्सएप', 'qr.wifi': 'Wi‑Fi',
    'qr.yourText': 'आपका टेक्स्ट', 'qr.webAddress': 'वेब पता', 'qr.phone': 'फ़ोन नंबर', 'qr.message': 'संदेश',
    'qr.ssid': 'नेटवर्क नाम', 'qr.wifiPass': 'पासवर्ड', 'qr.foreground': 'फ़ोरग्राउंड', 'qr.background': 'बैकग्राउंड',
    'qr.logo': 'बीच का लोगो (वैकल्पिक)', 'qr.action': 'QR बनाएँ', 'split.rangePlaceholder': 'उदाहरण: 1-3,5,8-10', 'pw.watermarkPlaceholder': 'गोपनीय', 'qr.textPlaceholder': 'नमस्ते दुनिया!', 'qr.urlPlaceholder': 'https://example.com', 'qr.phonePlaceholder': '923001234567', 'qr.messagePlaceholder': 'नमस्ते', 'qr.ssidPlaceholder': 'मेरा वाईफाई', 'qr.passPlaceholder': 'पासवर्ड', 'exif.make': 'निर्माता', 'exif.model': 'मॉडल', 'exif.software': 'सॉफ़्टवेयर', 'exif.dateTaken': 'तस्वीर की तारीख', 'exif.createDate': 'निर्माण तारीख', 'exif.modifyDate': 'संशोधन तारीख', 'exif.width': 'चौड़ाई', 'exif.height': 'ऊँचाई', 'exif.iso': 'ISO', 'exif.fNumber': 'एपर्चर', 'exif.exposure': 'एक्सपोज़र', 'exif.focalLength': 'फ़ोकल लेंथ', 'exif.lens': 'लेंस', 'exif.artist': 'फ़ोटोग्राफ़र', 'exif.copyright': 'कॉपीराइट',
    'ocr.title': 'OCR — इमेज से टेक्स्ट', 'ocr.desc': 'Tesseract.js से फ़ोटो और रसीदों से चयनयोग्य टेक्स्ट निकालें।',
    'ocr.language': 'टेक्स्ट भाषा', 'ocr.eng': 'अंग्रेज़ी', 'ocr.ara': 'अरबी', 'ocr.hin': 'हिंदी', 'ocr.urd': 'उर्दू',
    'ocr.firstLoad': 'पहली बार भाषा मॉडल डाउनलोड होता है; बाद में कैश से चलता है।',
    'ocr.extracted': 'निकाला गया टेक्स्ट', 'ocr.copy': 'टेक्स्ट कॉपी', 'ocr.action': 'टेक्स्ट निकालें',
  },
};

Object.keys(EXTRA_I18N).forEach((lang) => {
  if (I18N[lang]) Object.assign(I18N[lang], EXTRA_I18N[lang]);
});

/* ------------------------- Small shared helpers ---------------------------- */
function exMakeTool(id, cfg) {
  const app = new ToolApp(Object.assign({ id }, cfg));
  tools.push(app);
  app.syncSegments();
  app.renderList();
  app.renderOutput();
  return app;
}
function exFirst(tool) { return tool.items[0] && tool.items[0].file; }
function exResult(blob, name, meta, image) { return { blob, name, meta, image: !!image }; }

async function exCopy(text) {
  try { if (navigator.clipboard) { await navigator.clipboard.writeText(text); return true; } }
  catch (e) { /* fall through */ }
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { /* ignore */ }
  ta.remove();
  return ok;
}

function exHexToRgbArray(hex) {
  const h = String(hex || '#000000').replace('#', '');
  return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0];
}

function exDataUrlToBlob(dataUrl) {
  const [head, body] = dataUrl.split(',');
  const mime = head.match(/:(.*?);/)[1];
  const bin = atob(body);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

async function exFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

/** Render every page of a pdf.js document into a fresh pdf-lib document. */
async function exRebuildPdf(pdf, onProgress, scale) {
  const doc = await PDFLib.PDFDocument.create();
  const s = scale || 2;
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const viewport = page.getViewport({ scale: s });
    const canvas = makeCanvas(Math.floor(viewport.width), Math.floor(viewport.height), '#ffffff');
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.9);
    const image = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const out = doc.addPage([viewport.width, viewport.height]);
    out.drawImage(image, { x: 0, y: 0, width: viewport.width, height: viewport.height });
    if (onProgress) onProgress(p, pdf.numPages);
  }
  return doc;
}

/* =========================== 1. EXACT KB ================================== */
async function exProcExactKb(tool, items) {
  const targetKB = Math.max(1, +tool.val('kb') || 50);
  const target = targetKB * 1024;
  const maxW = +tool.val('maxWidth') || 0;
  const fmt = tool.val('kbFormat');
  const mime = fmt === 'webp' ? 'image/webp' : 'image/jpeg';
  const ext = fmt === 'webp' ? 'webp' : 'jpg';
  const out = [];

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    try {
      it.status = 'working'; tool.renderList(); tool.setProgress(i, items.length);
      const img = await loadImageFromFile(it.file);
      let W = img.naturalWidth, H = img.naturalHeight;
      if (maxW > 0 && W > maxW) { H = Math.max(1, Math.round(H * maxW / W)); W = maxW; }
      const render = async (w, h, q) => {
        const c = makeCanvas(w, h, '#ffffff');
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        return canvasToBlob(c, mime, q);
      };
      let best = null, lo = 0.04, hi = 1;
      // Binary search on quality at full resolution.
      for (let k = 0; k < 14; k++) {
        const q = (lo + hi) / 2;
        const b = await render(W, H, q);
        if (b.size <= target) { best = b; lo = q; } else hi = q;
      }
      // If quality alone cannot reach the target, binary-search the scale.
      if (!best) {
        let slo = 0.03, shi = 1;
        for (let k = 0; k < 14; k++) {
          const s = (slo + shi) / 2;
          const w = Math.max(1, Math.round(W * s)), h = Math.max(1, Math.round(H * s));
          const b = await render(w, h, 0.72);
          if (b.size <= target) { best = b; slo = s; } else shi = s;
        }
      }
      if (!best) best = await render(Math.max(1, Math.round(W * 0.03)), Math.max(1, Math.round(H * 0.03)), 0.5);
      out.push(exResult(best, baseOf(it.file.name) + '-' + targetKB + 'kb.' + ext,
        '≤ ' + targetKB + ' KB · ' + fmtBytes(best.size), true));
      it.status = 'done';
    } catch (e) { it.status = 'error'; it.error = e.message || t('error.generic'); }
    tool.renderList();
  }
  tool.setProgress(items.length, items.length);
  return out;
}

/* =========================== 2. CROPPER ==================================== */
function exSetupCropper(tool) {
  setupCompare(tool);
  const stage = tool.custom.querySelector('[data-crop-stage]');
  const img = tool.custom.querySelector('[data-crop-img]');
  const box = tool.custom.querySelector('[data-crop-box]');
  const label = tool.custom.querySelector('[data-crop-size]');
  const st = { src: null, natW: 0, natH: 0, dw: 0, dh: 0, x: 0, y: 0, w: 0, h: 0, mode: null, start: null };
  tool.cropState = st;

  const ratio = () => {
    const v = tool.val('ratio');
    if (!v || v === 'free') return null;
    const p = v.split(':').map(Number);
    return p[0] / p[1];
  };
  const paint = () => {
    box.style.left = st.x + 'px'; box.style.top = st.y + 'px';
    box.style.width = st.w + 'px'; box.style.height = st.h + 'px';
    if (label) label.textContent = Math.round(st.w * st.natW / st.dw) + '×' + Math.round(st.h * st.natH / st.dh);
  };
  const clamp = () => {
    st.w = Math.max(24, Math.min(st.w, st.dw)); st.h = Math.max(24, Math.min(st.h, st.dh));
    const r = ratio();
    if (r) { if (st.w / st.h > r) st.w = st.h * r; else st.h = st.w / r; }
    st.w = Math.max(24, Math.min(st.w, st.dw)); st.h = Math.max(24, Math.min(st.h, st.dh));
    st.x = Math.max(0, Math.min(st.x, st.dw - st.w));
    st.y = Math.max(0, Math.min(st.y, st.dh - st.h));
    paint();
  };
  const initBox = () => {
    const r = ratio();
    if (r) {
      st.w = Math.min(st.dw * 0.9, st.dh * 0.9 * r); st.h = st.w / r;
    } else { st.w = st.dw * 0.8; st.h = st.dh * 0.8; }
    st.x = (st.dw - st.w) / 2; st.y = (st.dh - st.h) / 2;
    clamp();
  };

  tool.exCropLoad = async (file) => {
    const loadRun = async () => {
    const url = URL.createObjectURL(file);
    await new Promise((res, rej) => { img.onload = () => { URL.revokeObjectURL(url); res(); }; img.onerror = (e) => { URL.revokeObjectURL(url); rej(e); }; img.src = url; });
    st.src = img; st.natW = img.naturalWidth; st.natH = img.naturalHeight;
    if (tool.beforeUrl) URL.revokeObjectURL(tool.beforeUrl);
    tool.beforeUrl = URL.createObjectURL(file);
    const maxW = Math.min(680, (tool.root.clientWidth || 640) - 50);
    const maxH = (window.innerHeight || 800) * 0.5;
    const scale = Math.min(maxW / st.natW, maxH / st.natH, 1);
    st.dw = Math.max(1, Math.round(st.natW * scale)); st.dh = Math.max(1, Math.round(st.natH * scale));
    img.style.width = st.dw + 'px'; img.style.height = st.dh + 'px';
    stage.hidden = false;
    initBox();
    };
    st.loadPromise = loadRun();
    return st.loadPromise;
  };

  tool.prepareThumb = async function (item) {
    try { await tool.exCropLoad(item.file); item.status = 'done'; }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = tool.clear.bind(tool);
  tool.clear = function () { stage.hidden = true; st.src = null; if (tool.beforeUrl) URL.revokeObjectURL(tool.beforeUrl); tool.beforeUrl = null; if (tool.compare) tool.compare.hide(); baseClear(); };
  tool.opt('ratio').addEventListener('change', () => { if (st.src) initBox(); });

  const down = (e, mode) => {
    e.preventDefault(); e.stopPropagation();
    st.mode = mode;
    st.start = { px: e.clientX, py: e.clientY, x: st.x, y: st.y, w: st.w, h: st.h };
  };
  box.addEventListener('pointerdown', (e) => { if (!e.target.dataset.handle) down(e, 'move'); });
  box.querySelectorAll('[data-handle]').forEach((h) => h.addEventListener('pointerdown', (e) => down(e, h.dataset.handle)));
  document.addEventListener('pointermove', (e) => {
    if (!st.mode || !st.start) return;
    const dx = e.clientX - st.start.px, dy = e.clientY - st.start.py;
    if (st.mode === 'move') { st.x = st.start.x + dx; st.y = st.start.y + dy; }
    else {
      let { x, y, w, h } = st.start;
      if (st.mode.includes('n')) { y += dy; h -= dy; }
      if (st.mode.includes('s')) h += dy;
      if (st.mode.includes('w')) { x += dx; w -= dx; }
      if (st.mode.includes('e')) w += dx;
      st.x = x; st.y = y; st.w = w; st.h = h;
      const r = ratio(); if (r) st.h = st.w / r;
    }
    clamp();
  });
  document.addEventListener('pointerup', () => { st.mode = null; st.start = null; });
}

async function exProcCrop(tool) {
  const st = tool.cropState;
  // Wait for the preview image if the user clicked Apply during loading.
  if (st.loadPromise) { try { await st.loadPromise; } catch (e) { /* fall through to direct load */ } }
  if (!st.src || !st.natW) {
    const f = tool.items[0] && tool.items[0].file;
    if (!f) throw new Error(t('error.noFiles'));
    const im = await loadImageFromFile(f);
    const fmt0 = tool.val('cropFormat'), jpg0 = fmt0 === 'jpeg';
    const c0 = makeCanvas(im.naturalWidth, im.naturalHeight, jpg0 ? '#ffffff' : null);
    c0.getContext('2d').drawImage(im, 0, 0);
    const b0 = await canvasToBlob(c0, jpg0 ? 'image/jpeg' : 'image/png', 0.92);
    if (tool.compare && tool.val('cmpOn') && tool.beforeUrl) { if (tool._cmpUrl) URL.revokeObjectURL(tool._cmpUrl); tool._cmpUrl = URL.createObjectURL(b0); tool.compare.show(tool.beforeUrl, tool._cmpUrl); }
    return [exResult(b0, 'cropped-image.' + (jpg0 ? 'jpg' : 'png'), im.naturalWidth + '×' + im.naturalHeight, true)];
  }
  const sx = st.x * st.natW / st.dw, sy = st.y * st.natH / st.dh;
  const sw = st.w * st.natW / st.dw, sh = st.h * st.natH / st.dh;
  const fmt = tool.val('cropFormat'), jpg = fmt === 'jpeg';
  const c = makeCanvas(sw, sh, jpg ? '#ffffff' : null);
  c.getContext('2d').drawImage(st.src, sx, sy, sw, sh, 0, 0, sw, sh);
  const blob = await canvasToBlob(c, jpg ? 'image/jpeg' : 'image/png', 0.92);
  if (tool.compare && tool.val('cmpOn') && tool.beforeUrl) {
    if (tool._cmpUrl) URL.revokeObjectURL(tool._cmpUrl);
    tool._cmpUrl = URL.createObjectURL(blob);
    tool.compare.show(tool.beforeUrl, tool._cmpUrl);
  }
  return [exResult(blob, 'cropped-image.' + (jpg ? 'jpg' : 'png'), Math.round(sw) + '×' + Math.round(sh), true)];
}

/* ======================= 3. BASE64 + COLOR ================================= */
function exSetupB64(tool) {
  const work = tool.custom.querySelector('[data-b64-work]');
  const img = tool.custom.querySelector('[data-b64-img]');
  const text = tool.custom.querySelector('[data-b64-text]');
  const hexEl = tool.custom.querySelector('[data-hex]');
  const rgbEl = tool.custom.querySelector('[data-rgb]');
  const swatch = tool.custom.querySelector('[data-color-swatch]');

  tool.exB64Generate = async () => {
    const f = exFirst(tool);
    if (!f) return;
    const url = URL.createObjectURL(f);
    await new Promise((res, rej) => { img.onload = () => { URL.revokeObjectURL(url); res(); }; img.onerror = (e) => { URL.revokeObjectURL(url); rej(e); }; img.src = url; });
    text.value = await exFileToDataUrl(f);
    work.hidden = false;
  };
  tool.prepareThumb = async function (item) {
    try { await tool.exB64Generate(); item.status = 'done'; }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = tool.clear.bind(tool);
  tool.clear = function () { work.hidden = true; text.value = ''; tool.lastColor = null; baseClear(); };

  img.addEventListener('click', (e) => {
    const r = img.getBoundingClientRect();
    if (!img.naturalWidth || !r.width) return;
    const x = Math.max(0, Math.min(img.naturalWidth - 1, Math.floor((e.clientX - r.left) * img.naturalWidth / r.width)));
    const y = Math.max(0, Math.min(img.naturalHeight - 1, Math.floor((e.clientY - r.top) * img.naturalHeight / r.height)));
    const c = makeCanvas(img.naturalWidth, img.naturalHeight);
    const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(x, y, 1, 1).data;
    const hex = '#' + [d[0], d[1], d[2]].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    const rgb = 'rgb(' + d[0] + ', ' + d[1] + ', ' + d[2] + ')';
    hexEl.textContent = hex; rgbEl.textContent = rgb; swatch.style.background = hex;
    tool.lastColor = { hex, rgb };
  });
  tool.custom.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const k = b.dataset.copy;
    const value = k === 'hex' ? (tool.lastColor && tool.lastColor.hex) : k === 'rgb' ? (tool.lastColor && tool.lastColor.rgb) : text.value;
    if (!value) return;
    toast(t('toast.done'), (await exCopy(value)) ? 'ok' : 'err');
  }));
}

async function exProcB64(tool) {
  await tool.exB64Generate();
  return [];
}

/* ====================== 4. EXIF VIEWER / CLEANER ============================ */
function exSetupExif(tool) {
  const box = tool.custom.querySelector('[data-meta-box]');
  const grid = tool.custom.querySelector('[data-meta-grid]');
  const baseClear = tool.clear.bind(tool);
  tool.clear = function () { box.hidden = true; grid.innerHTML = ''; baseClear(); };

  tool.custom.querySelector('[data-clean]').addEventListener('click', async () => {
    const f = exFirst(tool);
    if (!f) { toast(t('error.noFiles'), 'err'); return; }
    try {
      const img = await loadImageFromFile(f);
      const c = makeCanvas(img.naturalWidth, img.naturalHeight);
      c.getContext('2d').drawImage(img, 0, 0);
      const png = f.type === 'image/png';
      const blob = await canvasToBlob(c, png ? 'image/png' : 'image/jpeg', 0.95);
      downloadBlob(blob, baseOf(f.name) + '-clean.' + (png ? 'png' : 'jpg'));
      toast(t('toast.done'), 'ok');
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  });
}

async function exProcExif(tool) {
  await loadLazy('exifr');
  if (!window.exifr) throw new Error(t('error.exifrLib'));
  const f = exFirst(tool);
  if (!f) throw new Error(t('error.noFiles'));
  const all = await exifr.parse(f, true);
  const grid = tool.custom.querySelector('[data-meta-grid]');
  grid.innerHTML = '';
  const labels = {
    Make: t('exif.make'), Model: t('exif.model'), Software: t('exif.software'),
    DateTimeOriginal: t('exif.dateTaken'), CreateDate: t('exif.createDate'),
    ModifyDate: t('exif.modifyDate'), ExifImageWidth: t('exif.width'),
    ExifImageHeight: t('exif.height'), ISO: t('exif.iso'), FNumber: t('exif.fNumber'),
    ExposureTime: t('exif.exposure'), FocalLength: t('exif.focalLength'),
    LensModel: t('exif.lens'), Artist: t('exif.artist'), Copyright: t('exif.copyright'),
  };
  let count = 0;
  const add = (label, value) => {
    if (value === undefined || value === null || value === '') return;
    const div = document.createElement('div');
    div.className = 'meta-item';
    div.innerHTML = '<span>' + esc(label) + '</span><strong>' + esc(String(value)) + '</strong>';
    grid.appendChild(div); count++;
  };
  Object.keys(labels).forEach((k) => add(labels[k], all && all[k]));
  if (all && all.gps && typeof all.gps.latitude === 'number') {
    add(t('exif.gps'), all.gps.latitude.toFixed(6) + ', ' + all.gps.longitude.toFixed(6));
  }
  if (!count) add(t('exif.none'), '—');
  tool.custom.querySelector('[data-meta-box]').hidden = false;
  return [];
}

/* ======================= 5. PDF COMPRESSOR ================================= */
async function exProcPdfCompress(tool) {
  const f = exFirst(tool);
  if (!f) throw new Error(t('error.noFiles'));
  const cfg = {
    low: { scale: 1.5, q: 0.82 }, medium: { scale: 1.2, q: 0.68 }, high: { scale: 0.9, q: 0.5 },
  }[tool.val('level')] || { scale: 1.2, q: 0.68 };
  const bytes = new Uint8Array(await f.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data: bytes.slice() }).promise;
  const doc = await PDFLib.PDFDocument.create();
  tool.setProgress(0, pdf.numPages);
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const vp = page.getViewport({ scale: cfg.scale });
    const c = makeCanvas(Math.floor(vp.width), Math.floor(vp.height), '#ffffff');
    await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    const blob = await canvasToBlob(c, 'image/jpeg', cfg.q);
    const img = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const pg = doc.addPage([vp.width, vp.height]);
    pg.drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
    tool.setProgress(p, pdf.numPages);
  }
  const saved = await doc.save();
  try { if (pdf.destroy) await pdf.destroy(); } catch (e) { /* already destroyed */ }
  return [exResult(new Blob([saved], { type: 'application/pdf' }), baseOf(f.name) + '-compressed.pdf',
    fmtBytes(f.size) + ' → ' + fmtBytes(saved.length), false)];
}

/* ==================== 6. ROTATE / REORDER PDF =============================== */
function exSetupOrganizer(tool) {
  const box = tool.custom.querySelector('[data-pages-box]');
  const grid = tool.custom.querySelector('[data-page-grid]');
  const countEl = tool.custom.querySelector('[data-page-count]');
  const state = { pdf: null, pages: [] };
  tool.pageState = state;

  const render = async (p, canvas) => {
    const vp = p.getViewport({ scale: 0.4, rotation: p.rotation || 0 });
    canvas.width = Math.floor(vp.width); canvas.height = Math.floor(vp.height);
    await p.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
  };
  const draw = async () => {
    grid.innerHTML = '';
    countEl.textContent = state.pages.length + ' ' + t('out.pages');
    for (let i = 0; i < state.pages.length; i++) {
      const item = state.pages[i];
      const card = document.createElement('div'); card.className = 'page-card';
      card.innerHTML = '<div class="page-no">#' + (i + 1) + '</div><div class="page-thumb"><canvas></canvas></div>'
        + '<div class="page-tools">'
        + '<button class="row-btn" data-act="left" title="' + t('po.left') + '"><i data-lucide="rotate-ccw"></i></button>'
        + '<button class="row-btn" data-act="right" title="' + t('po.right') + '"><i data-lucide="rotate-cw"></i></button>'
        + '<button class="row-btn" data-act="flip" title="' + t('po.flip') + '"><i data-lucide="flip-horizontal-2"></i></button>'
        + '<button class="row-btn" data-act="up" ' + (i === 0 ? 'disabled' : '') + ' title="' + t('po.up') + '"><i data-lucide="chevron-up"></i></button>'
        + '<button class="row-btn" data-act="down" ' + (i === state.pages.length - 1 ? 'disabled' : '') + ' title="' + t('po.down') + '"><i data-lucide="chevron-down"></i></button>'
        + '<button class="row-btn danger" data-act="del" title="' + t('po.delete') + '"><i data-lucide="trash-2"></i></button>'
        + '</div>';
      grid.appendChild(card);
      try { await render(item.page, card.querySelector('canvas')); } catch (e) { /* keep card */ }
      card.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
        const act = b.dataset.act;
        if (act === 'left') item.rotation = ((item.rotation || 0) + 270) % 360;
        else if (act === 'right') item.rotation = ((item.rotation || 0) + 90) % 360;
        else if (act === 'flip') item.rotation = ((item.rotation || 0) + 180) % 360;
        else if (act === 'up' && i > 0) { [state.pages[i - 1], state.pages[i]] = [item, state.pages[i - 1]]; }
        else if (act === 'down' && i < state.pages.length - 1) { [state.pages[i + 1], state.pages[i]] = [item, state.pages[i + 1]]; }
        else if (act === 'del') state.pages.splice(i, 1);
        draw();
      }));
    }
    if (window.lucide) lucide.createIcons();
  };

  tool.exPdfLoad = async (file) => {
    const bytes = new Uint8Array(await file.arrayBuffer());
    state.pdf = await pdfjsLib.getDocument({ data: bytes.slice() }).promise;
    state.pages = [];
    for (let p = 1; p <= state.pdf.numPages; p++) {
      const page = await state.pdf.getPage(p);
      state.pages.push({ page, rotation: page.rotate || 0 });
    }
    box.hidden = false;
    await draw();
  };
  tool.prepareThumb = async function (item) {
    try { await tool.exPdfLoad(item.file); item.status = 'done'; }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = tool.clear.bind(tool);
  tool.clear = function () { box.hidden = true; grid.innerHTML = ''; state.pages = []; baseClear(); };
}

async function exProcOrganize(tool, progress) {
  const state = tool.pageState;
  if (!state.pages.length) throw new Error(t('error.noFiles'));
  const doc = await PDFLib.PDFDocument.create();
  for (let i = 0; i < state.pages.length; i++) {
    const item = state.pages[i];
    const vp = item.page.getViewport({ scale: 2, rotation: item.rotation || 0 });
    const c = makeCanvas(Math.floor(vp.width), Math.floor(vp.height), '#ffffff');
    await item.page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    const blob = await canvasToBlob(c, 'image/jpeg', 0.92);
    const img = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const pg = doc.addPage([vp.width, vp.height]);
    pg.drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
    if (progress) progress(i + 1, state.pages.length);
  }
  const saved = await doc.save();
  return [exResult(new Blob([saved], { type: 'application/pdf' }), 'organized.pdf',
    state.pages.length + ' ' + t('out.pages') + ' · ' + fmtBytes(saved.length), false)];
}

/* ======================= 7. WATERMARK + NUMBERS ============================ */
async function exProcWatermark(tool) {
  const f = exFirst(tool);
  if (!f) throw new Error(t('error.noFiles'));
  const bytes = new Uint8Array(await f.arrayBuffer());
  const doc = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
  const font = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
  const text = tool.val('wmText') || '';
  const opacity = Math.max(0.05, Math.min(1, (+tool.val('wmOpacity') || 30) / 100));
  const [r, g, b] = exHexToRgbArray(tool.val('wmColor'));
  const color = PDFLib.rgb(r / 255, g / 255, b / 255);
  const size = +tool.val('wmSize') || 50;
  const angle = PDFLib.degrees ? PDFLib.degrees(45) : Math.PI / 4;
  const pages = doc.getPages(), total = pages.length;

  pages.forEach((page, i) => {
    const { width, height } = page.getSize();
    if (text.trim()) {
      const tw = font.widthOfTextAtSize(text, size);
      page.drawText(text, { x: (width - tw) / 2, y: height / 2, size, font, color, opacity, rotate: angle });
    }
    if (tool.val('pageNumbers')) {
      const label = 'Page ' + (i + 1) + ' of ' + total;
      const lw = font.widthOfTextAtSize(label, 11);
      const x = tool.val('pnPos') === 'bottom-right' ? width - lw - 30 : (width - lw) / 2;
      page.drawText(label, { x, y: 24, size: 11, font, color: PDFLib.rgb(0.2, 0.2, 0.2), opacity: 0.9 });
    }
  });
  const saved = await doc.save();
  return [exResult(new Blob([saved], { type: 'application/pdf' }), baseOf(f.name) + '-watermarked.pdf',
    total + ' ' + t('out.pages') + ' · ' + fmtBytes(saved.length), false)];
}

/* ======================= 8. PASSWORD PROTECT / UNLOCK ====================== */
async function exProcPassword(tool, progress) {
  await loadLazy('encrypt');
  if (!window.PDFLib || !PDFLib.PDFDocument.prototype.encrypt) throw new Error(t('error.encryptLib'));
  const f = exFirst(tool);
  if (!f) throw new Error(t('error.noFiles'));
  const password = tool.val('password');
  if (!password) throw new Error(t('pp.needPassword'));
  const mode = tool.segValue('pwMode');
  const bytes = new Uint8Array(await f.arrayBuffer());

  let pdf;
  try { pdf = await pdfjsLib.getDocument({ data: bytes.slice(), password }).promise; }
  catch (e) {
    if (mode === 'unlock') throw new Error(t('pp.wrongPassword'));
    try { pdf = await pdfjsLib.getDocument({ data: bytes.slice() }).promise; }
    catch (e2) { throw new Error(t('pp.wrongPassword')); }
  }
  const doc = await exRebuildPdf(pdf, progress, 2);

  if (mode === 'protect') {
    await doc.encrypt({ userPassword: password, ownerPassword: password, pdfVersion: '1.7' });
    const saved = await doc.save();
    return [exResult(new Blob([saved], { type: 'application/pdf' }), baseOf(f.name) + '-protected.pdf',
      '🔒 ' + password.length + ' · ' + fmtBytes(saved.length), false)];
  }
  const saved = await doc.save();
  return [exResult(new Blob([saved], { type: 'application/pdf' }), baseOf(f.name) + '-unlocked.pdf',
    '🔓 ' + pdf.numPages + ' ' + t('out.pages') + ' · ' + fmtBytes(saved.length), false)];
}

/* =========================== 9. QR GENERATOR =============================== */
function exSetupQr(tool) {
  const resultBox = tool.custom.querySelector('[data-qr-result]');
  const preview = tool.custom.querySelector('[data-qr-preview]');
  const baseClear = tool.clear.bind(tool);
  tool.clear = function () { resultBox.hidden = true; preview.removeAttribute('src'); tool.qrState = null; baseClear(); };

  tool.run = async function () {
    if (this.busy) return;
    this.busy = true; this.updateButtons();
    try {
      await loadLazy('qrcode');
      if (!window.QRCode) throw new Error(t('error.qrLib'));
      const type = this.segValue('qrType');
      let value = '';
      if (type === 'text') value = this.val('qrText') || '';
      else if (type === 'url') value = this.val('qrUrl') || '';
      else if (type === 'whatsapp') {
        const ph = String(this.val('waPhone') || '').replace(/\D/g, '');
        value = 'https://wa.me/' + ph + (this.val('waText') ? '?text=' + encodeURIComponent(this.val('waText')) : '');
      } else {
        value = 'WIFI:T:WPA;S:' + (this.val('wifiSsid') || '') + ';P:' + (this.val('wifiPass') || '') + ';;';
      }
      if (!value.trim()) throw new Error(t('error.noFiles'));
      const fg = this.val('qrFg') || '#0f172a', bg = this.val('qrBg') || '#ffffff';
      const opts = { width: 900, margin: 2, color: { dark: fg, light: bg }, errorCorrectionLevel: 'H' };
      const canvas = document.createElement('canvas');
      await new Promise((res, rej) => QRCode.toCanvas(canvas, value, opts, (err) => err ? rej(err) : res()));

      const logoInput = this.opt('qrLogo');
      const logoFile = logoInput && logoInput.files && logoInput.files[0];
      let logoUrl = '';
      if (logoFile) {
        logoUrl = await exFileToDataUrl(logoFile);
        const logo = await loadImageFromFile(logoFile);
        const ctx = canvas.getContext('2d');
        const s = Math.round(canvas.width * 0.2), x = (canvas.width - s) / 2, y = (canvas.height - s) / 2;
        ctx.fillStyle = bg; ctx.fillRect(x - 8, y - 8, s + 16, s + 16);
        ctx.drawImage(logo, x, y, s, s);
      }
      let svg = await QRCode.toString(value, Object.assign({ type: 'svg' }, opts));
      if (logoUrl) {
        const s = 180, x = (900 - s) / 2, y = (900 - s) / 2;
        svg = svg.replace('</svg>', '<rect x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (s + 16) + '" height="' + (s + 16) + '" fill="' + bg + '"/><image href="' + logoUrl + '" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '"/></svg>');
      }
      this.qrState = { dataUrl: canvas.toDataURL('image/png'), svg };
      preview.src = this.qrState.dataUrl;
      resultBox.hidden = false;
      toast(t('toast.done'), 'ok');
    } catch (e) { toast(t('error.generic') + ': ' + (e.message || ''), 'err'); }
    finally { this.busy = false; this.updateButtons(); }
  };

  resultBox.querySelectorAll('[data-qr-dl]').forEach((b) => b.addEventListener('click', () => {
    if (!tool.qrState) return;
    if (b.dataset.qrDl === 'png') downloadBlob(exDataUrlToBlob(tool.qrState.dataUrl), 'qr-code.png');
    else downloadBlob(new Blob([tool.qrState.svg], { type: 'image/svg+xml' }), 'qr-code.svg');
  }));
}

/* ============================ 10. OCR ====================================== */
function exSetupOcr(tool) {
  const box = tool.custom.querySelector('[data-ocr-box]');
  const area = tool.custom.querySelector('[data-ocr-text]');
  const baseClear = tool.clear.bind(tool);
  tool.clear = function () { box.hidden = true; area.value = ''; baseClear(); };
  tool.custom.querySelector('[data-ocr-copy]').addEventListener('click', async () => {
    if (!area.value) return;
    toast(t('toast.done'), (await exCopy(area.value)) ? 'ok' : 'err');
  });
}

async function exProcOcr(tool) {
  await loadLazy('tesseract');
  if (!window.Tesseract) throw new Error(t('error.ocrLib'));
  const f = exFirst(tool);
  if (!f) throw new Error(t('error.noFiles'));
  const area = tool.custom.querySelector('[data-ocr-text]');
  area.value = '';
  tool.setProgress(0, 100);
  const res = await Tesseract.recognize(f, tool.val('ocrLang') || 'eng', {
    logger: (m) => { if (m.status === 'recognizing text') tool.setProgress(Math.round(m.progress * 100), 100); },
  });
  area.value = (res && res.data && res.data.text) || '';
  tool.custom.querySelector('[data-ocr-box]').hidden = false;
  tool.setProgress(100, 100);
  return [];
}

/* ============================== INIT ====================================== */
function initExtraTools() {
  // image tools
  const kb = exMakeTool('compress-kb', { accept: isImage, max: 30, thumbType: 'image', process: exProcExactKb });
  kb.root.querySelectorAll('[data-kb]').forEach((b) => b.addEventListener('click', () => {
    kb.opt('kb').value = b.dataset.kb;
    kb.root.querySelectorAll('[data-kb]').forEach((x) => x.classList.toggle('active', x === b));
  }));

  const crop = exMakeTool('cropper', { accept: isImage, max: 1, thumbType: null, process: (tool) => exProcCrop(tool) });
  exSetupCropper(crop);

  const b64 = exMakeTool('base64-color', { accept: isImage, max: 1, thumbType: null, process: exProcB64 });
  exSetupB64(b64);

  const exif = exMakeTool('exif-viewer', { accept: isImage, max: 1, thumbType: null, process: exProcExif });
  exSetupExif(exif);

  // pdf tools
  exMakeTool('pdf-compress', { accept: isPdf, max: 1, thumbType: null, process: exProcPdfCompress });
  const org = exMakeTool('pdf-organize', { accept: isPdf, max: 1, thumbType: null,
    process: (tool) => exProcOrganize(tool, (d, total) => tool.setProgress(d, total)) });
  exSetupOrganizer(org);
  exMakeTool('pdf-watermark', { accept: isPdf, max: 1, thumbType: null, process: exProcWatermark });
  exMakeTool('pdf-password', { accept: isPdf, max: 1, thumbType: null,
    process: (tool) => exProcPassword(tool, (d, total) => tool.setProgress(d, total)) });

  // utilities
  const qr = exMakeTool('qr-generator', { accept: () => true, max: 0, thumbType: null, process: async () => [] });
  exSetupQr(qr);
  exMakeTool('ocr', { accept: isImage, max: 1, thumbType: null, process: exProcOcr });
  exSetupOcr(tools[tools.length - 1]);
}
