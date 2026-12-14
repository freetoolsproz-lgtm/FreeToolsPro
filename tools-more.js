/* ============================================================================
   FreeToolsPro — tools-more.js
   20 additional client-side tools. Native APIs + local libraries only.
   ============================================================================ */
'use strict';

const MORE_I18N = {
  en: {
    'nav.filters': 'Photo Filters', 'nav.flip': 'Flip & Rotate', 'nav.favicon': 'Favicon Maker',
    'nav.collage': 'Collage Maker', 'nav.redact': 'Blur / Pixelate', 'nav.pdfMeta': 'PDF Metadata',
    'nav.pdfReverse': 'Reverse PDF', 'nav.pdfGray': 'Grayscale PDF', 'nav.tableCsv': 'Table → CSV',
    'nav.fancy': 'Fancy Text', 'nav.tts': 'Text to Speech', 'nav.stt': 'Speech to Text',
    'nav.lorem': 'Lorem Ipsum', 'nav.numWords': 'Number to Words', 'nav.bmi': 'BMI Calculator',
    'nav.tip': 'Tip Splitter', 'nav.aspect': 'Aspect / DPI', 'nav.cssGen': 'CSS Generator',
    'nav.codeFmt': 'Code Formatter', 'nav.b64Morse': 'Base64 / Morse',
    'flt.title': 'Image Filters & Photo Enhancer', 'flt.desc': 'Fine-tune brightness, contrast and more with instant canvas preview.',
    'flt.brightness': 'Brightness', 'flt.contrast': 'Contrast', 'flt.saturation': 'Saturation', 'flt.blur': 'Blur',
    'flt.grayscale': 'Grayscale', 'flt.sepia': 'Sepia', 'flt.vintage': 'Vintage preset', 'flt.format': 'Download format', 'flt.apply': 'Apply Filters',
    'fr.title': 'Flip, Rotate & Mirror', 'fr.desc': 'Rotate 90°, 180° or mirror your image instantly.',
    'fr.left': 'Rotate 90° left', 'fr.right': 'Rotate 90° right', 'fr.flip180': 'Rotate 180°', 'fr.h': 'Flip horizontal', 'fr.v': 'Flip vertical', 'fr.reset': 'Reset',
    'fic.title': 'Favicon & App Icon Generator', 'fic.desc': 'Generate all web and mobile icon sizes as a ZIP, including favicon.ico.',
    'fic.drop': 'Drop a square image', 'fic.action': 'Generate Icon ZIP',
    'col.title': 'Photo Collage & Grid Maker', 'col.desc': 'Arrange 2–6 images into a high-resolution grid.',
    'col.layout': 'Layout', 'col.twoCol': '2 columns', 'col.threeCol': '3 columns', 'col.grid2x2': '2 × 2 grid', 'col.featured': 'Featured top',
    'col.canvas': 'Output size', 'col.gap': 'Gap', 'col.radius': 'Corner radius', 'col.bg': 'Background', 'col.drop': 'Drop 2 to 6 images', 'col.action': 'Build Collage',
    'rd.title': 'Pixelate / Blur Sensitive Info', 'rd.desc': 'Drag rectangles over faces, plates or numbers to censor them.',
    'rd.mode': 'Censor mode', 'rd.blur': 'Blur', 'rd.pixel': 'Pixelate', 'rd.solid': 'Solid box', 'rd.strength': 'Strength',
    'rd.undo': 'Undo last box', 'rd.clearBoxes': 'Clear all boxes', 'rd.apply': 'Apply Censor', 'rd.hint': 'Drag on the image to add a censor box.',
    'pm.title': 'PDF Metadata Editor & Cleaner', 'pm.desc': 'Read, edit or strip a PDF’s metadata fields.',
    'pm.titleField': 'Title', 'pm.author': 'Author', 'pm.subject': 'Subject', 'pm.keywords': 'Keywords', 'pm.creator': 'Creator',
    'pm.save': 'Save PDF', 'pm.strip': 'Strip All Metadata',
    'pr.title': 'Reverse PDF Page Order', 'pr.desc': 'Make the last page the first, in one click.', 'pr.action': 'Reverse Pages',
    'pg.title': 'Grayscale PDF Converter', 'pg.desc': 'Convert color pages to black & white to save ink and size.',
    'pg.quality': 'Render quality', 'pg.good': 'Good', 'pg.best': 'Best', 'pg.action': 'Convert to Grayscale',
    'tc.title': 'HTML Table to CSV', 'tc.desc': 'Paste HTML table markup and export a properly escaped CSV.',
    'tc.input': 'HTML markup', 'tc.upload': 'Or upload an .html file', 'tc.parse': 'Parse Table', 'tc.download': 'Download CSV',
    'ft.title': 'Fancy Unicode Text Generator', 'ft.desc': 'Turn text into 12 copyable Unicode styles for bios and usernames.', 'ft.input': 'Your text', 'ft.copy': 'Copy style',
    'tts.title': 'Text to Speech', 'tts.desc': 'Read text aloud with your browser’s native speech engine.',
    'tts.text': 'Text to speak', 'tts.voice': 'Voice', 'tts.rate': 'Speed', 'tts.pitch': 'Pitch', 'tts.play': 'Play', 'tts.unsupported': 'Speech synthesis is not supported in this browser.',
    'stt.title': 'Speech to Text', 'stt.desc': 'Dictate live and get copyable text with the Web Speech API.',
    'stt.lang': 'Language', 'stt.start': 'Start listening', 'stt.output': 'Transcribed text', 'stt.unsupported': 'Voice typing is not supported in this browser. Try Chrome or Edge.',
    'lm.title': 'Lorem Ipsum Generator', 'lm.desc': 'Generate placeholder paragraphs, sentences or bullets.',
    'lm.type': 'Type', 'lm.paragraphs': 'Paragraphs', 'lm.sentences': 'Sentences', 'lm.bullets': 'Bullet list', 'lm.count': 'Count', 'lm.generate': 'Generate',
    'nw.title': 'Number to Words', 'nw.desc': 'Convert amounts into English words in either numbering system.',
    'nw.number': 'Number', 'nw.system': 'Numbering system', 'nw.intl': 'International (Million / Billion)', 'nw.desi': 'South Asian (Lakh / Crore)', 'nw.result': 'In words',
    'bm.title': 'BMI & Ideal Weight', 'bm.desc': 'Calculate BMI in metric or imperial units with a healthy weight range.',
    'bm.units': 'Units', 'bm.metric': 'Metric (cm / kg)', 'bm.imperial': 'Imperial (ft+in / lb)', 'bm.height': 'Height (cm)',
    'bm.feet': 'Feet', 'bm.inches': 'Inches', 'bm.weight': 'Weight', 'bm.bmi': 'BMI', 'bm.category': 'Category', 'bm.range': 'Healthy weight', 'bm.under': 'Underweight', 'bm.normal': 'Normal', 'bm.over': 'Overweight', 'bm.obese': 'Obese',
    'ts.title': 'Tip & Bill Splitter', 'ts.desc': 'Split a bill with tip across people instantly.',
    'ts.bill': 'Total bill', 'ts.tip': 'Tip (%)', 'ts.people': 'People', 'ts.tipAmount': 'Tip amount', 'ts.total': 'Total with tip', 'ts.perPerson': 'Per person',
    'ad.title': 'Aspect Ratio & Screen DPI', 'ad.desc': 'Simplify ratios, solve dimensions and calculate PPI.',
    'ad.width': 'Width (px)', 'ad.height': 'Height (px)', 'ad.diagonal': 'Diagonal (inches)', 'ad.targetW': 'Target width (0 = skip)',
    'ad.ratio': 'Aspect ratio', 'ad.ppi': 'Pixels per inch', 'ad.solved': 'Solved height',
    'cg.title': 'CSS Gradient & Shadow Generator', 'cg.desc': 'Design gradients and shadows visually, then copy the CSS.',
    'cg.type': 'Gradient type', 'cg.linear': 'Linear', 'cg.radial': 'Radial', 'cg.angle': 'Angle', 'cg.color1': 'Color 1', 'cg.color2': 'Color 2',
    'cg.shadowX': 'Shadow X', 'cg.shadowY': 'Shadow Y', 'cg.blur': 'Blur', 'cg.spread': 'Spread', 'cg.opacity': 'Opacity', 'cg.css': 'CSS code', 'cg.copy': 'Copy CSS',
    'cf.title': 'HTML / CSS / JS Formatter', 'cf.desc': 'Minify or beautify code snippets entirely in your browser.',
    'cf.language': 'Language', 'cf.input': 'Input', 'cf.minify': 'Minify', 'cf.beautify': 'Beautify', 'cf.output': 'Output',
    'bcm.title': 'Base64 / Morse Tools', 'bcm.desc': 'Encode/decode Base64 and translate Morse with audio playback.',
    'bcm.base64': 'Base64', 'bcm.morse': 'Morse', 'bcm.input': 'Text', 'bcm.encode': 'Encode', 'bcm.decode': 'Decode', 'bcm.output': 'Output', 'bcm.play': 'Play Morse',
  },

  ur: {
    'nav.filters': 'فوٹو فلٹر', 'nav.flip': 'گھمائیں اور پلٹیں', 'nav.favicon': 'فیوکن',
    'nav.collage': 'کولاج', 'nav.redact': 'دھندلا / پکسل', 'nav.pdfMeta': 'PDF میٹا ڈیٹا',
    'nav.pdfReverse': 'PDF الٹ کریں', 'nav.pdfGray': 'سیاہ سفید PDF', 'nav.tableCsv': 'ٹیبل → CSV',
    'nav.fancy': 'فینسی متن', 'nav.tts': 'متن سے آواز', 'nav.stt': 'آواز سے متن',
    'nav.lorem': 'لورم اپسم', 'nav.numWords': 'اعداد کو الفاظ', 'nav.bmi': 'BMI کیلکولیٹر',
    'nav.tip': 'ٹپ تقسیم', 'nav.aspect': 'تناسب / DPI', 'nav.cssGen': 'CSS جنریٹر',
    'nav.codeFmt': 'کوڈ فارمیٹر', 'nav.b64Morse': 'Base64 / مورس',
    'flt.title': 'تصویر کے فلٹر اور بہتری', 'flt.desc': 'چمک، کنٹراسٹ اور مزید چیزیں فوری پریویو کے ساتھ ایڈجسٹ کریں۔',
    'flt.brightness': 'چمک', 'flt.contrast': 'کنٹراسٹ', 'flt.saturation': 'رنگوں کی تیزی', 'flt.blur': 'دھندلاپن',
    'flt.grayscale': 'سیاہ سفید', 'flt.sepia': 'سیپیا', 'flt.vintage': 'ونٹیج پری سیٹ', 'flt.format': 'ڈاؤن لوڈ فارمیٹ', 'flt.apply': 'فلٹر لگائیں',
    'fr.title': 'پلٹنا، گھمانا اور آئینہ', 'fr.desc': 'تصویر کو 90°، 180° گھمائیں یا الٹ دیں۔',
    'fr.left': '90° بائیں گھمائیں', 'fr.right': '90° دائیں گھمائیں', 'fr.flip180': '180° گھمائیں', 'fr.h': 'افقی پلٹیں', 'fr.v': 'عمودی پلٹیں', 'fr.reset': 'ری سیٹ',
    'fic.title': 'فیوکن اور ایپ آئیکن', 'fic.desc': 'تمام ویب اور موبائل آئیکن سائز ZIP میں بنائیں، بشمول favicon.ico۔',
    'fic.drop': 'مربع تصویر چھوڑیں', 'fic.action': 'آئیکن ZIP بنائیں',
    'col.title': 'فوٹو کولاج اور گرڈ', 'col.desc': '2 سے 6 تصاویر کو خوبصورت گرڈ میں سجائیں۔',
    'col.layout': 'ترتیب', 'col.twoCol': '2 کالم', 'col.threeCol': '3 کالم', 'col.grid2x2': '2 × 2 گرڈ', 'col.featured': 'اوپر نمایاں',
    'col.canvas': 'آؤٹ پٹ سائز', 'col.gap': 'فاصلہ', 'col.radius': 'گولائی', 'col.bg': 'پس منظر', 'col.drop': '2 سے 6 تصاویر چھوڑیں', 'col.action': 'کولاج بنائیں',
    'rd.title': 'حساس معلومات دھندلی کریں', 'rd.desc': 'چہروں، نمبروں یا پلیٹوں پر مستطیل کھینچ کر چھپائیں۔',
    'rd.mode': 'چھپانے کا طریقہ', 'rd.blur': 'دھندلا', 'rd.pixel': 'پکسل', 'rd.solid': 'سادہ خانہ', 'rd.strength': 'طاقت',
    'rd.undo': 'آخری خانہ واپس', 'rd.clearBoxes': 'تمام خانے ہٹائیں', 'rd.apply': 'چھپائیں', 'rd.hint': 'خانہ شامل کرنے کے لیے تصویر پر کھینچیں۔',
    'pm.title': 'PDF میٹا ڈیٹا ایڈیٹر', 'pm.desc': 'PDF کے میٹا ڈیٹا فیلڈ پڑھیں، بدلیں یا ہٹائیں۔',
    'pm.titleField': 'عنوان', 'pm.author': 'مصنف', 'pm.subject': 'موضوع', 'pm.keywords': 'مطلوبہ الفاظ', 'pm.creator': 'تخلیق کار',
    'pm.save': 'PDF محفوظ کریں', 'pm.strip': 'تمام میٹا ڈیٹا ہٹائیں',
    'pr.title': 'PDF صفحات الٹ کریں', 'pr.desc': 'آخری صفحہ پہلا بنائیں، ایک کلک میں۔', 'pr.action': 'صفحات الٹ کریں',
    'pg.title': 'سیاہ سفید PDF', 'pg.desc': 'رنگین صفحات کو سیاہ سفید میں بدلیں تاکہ سیاہی اور سائز بچے۔',
    'pg.quality': 'رینڈر کوالٹی', 'pg.good': 'اچھی', 'pg.best': 'بہترین', 'pg.action': 'سیاہ سفید کریں',
    'tc.title': 'HTML ٹیبل سے CSV', 'tc.desc': 'HTML ٹیبل پیسٹ کریں اور درست CSV محفوظ کریں۔',
    'tc.input': 'HTML کوڈ', 'tc.upload': 'یا .html فائل اپلوڈ کریں', 'tc.parse': 'ٹیبل پڑھیں', 'tc.download': 'CSV ڈاؤن لوڈ',
    'ft.title': 'فینسی یونیکوڈ متن', 'ft.desc': 'متن کو 12 کاپی کرنے کے قابل اندازوں میں بدلیں۔', 'ft.input': 'آپ کا متن', 'ft.copy': 'کاپی کریں',
    'tts.title': 'متن سے آواز', 'tts.desc': 'اپنے براؤزر کی آواز سے متن پڑھیں۔',
    'tts.text': 'پڑھنے کا متن', 'tts.voice': 'آواز', 'tts.rate': 'رفتار', 'tts.pitch': 'لہجہ', 'tts.play': 'چلائیں', 'tts.unsupported': 'اس براؤزر میں آواز سپورٹ نہیں ہے۔',
    'stt.title': 'آواز سے متن', 'stt.desc': 'بول کر متن حاصل کریں۔',
    'stt.lang': 'زبان', 'stt.start': 'سننا شروع کریں', 'stt.output': 'حاصل شدہ متن', 'stt.unsupported': 'اس براؤزر میں وائس ٹائپنگ سپورٹ نہیں ہے۔',
    'lm.title': 'لورم اپسم جنریٹر', 'lm.desc': 'پیراگراف، جملے یا فہرستیں بنائیں۔',
    'lm.type': 'قسم', 'lm.paragraphs': 'پیراگراف', 'lm.sentences': 'جملے', 'lm.bullets': 'فہرست', 'lm.count': 'تعداد', 'lm.generate': 'بنائیں',
    'nw.title': 'اعداد کو الفاظ میں', 'nw.desc': 'رقم کو انگریزی الفاظ میں بدلیں۔',
    'nw.number': 'عداد', 'nw.system': 'نظام', 'nw.intl': 'بین الاقوامی (ملین / بلین)', 'nw.desi': 'جنوبی ایشیائی (لاکھ / کروڑ)', 'nw.result': 'الفاظ میں',
    'bm.title': 'BMI اور مثالی وزن', 'bm.desc': 'BMI اور صحت مند وزن کی حد معلوم کریں۔',
    'bm.units': 'اکائیاں', 'bm.metric': 'میٹرک (cm / kg)', 'bm.imperial': 'امپیریل (ft+in / lb)', 'bm.height': 'اونچائی (cm)',
    'bm.feet': 'فٹ', 'bm.inches': 'انچ', 'bm.weight': 'وزن', 'bm.bmi': 'BMI', 'bm.category': 'زمرہ', 'bm.range': 'صحت مند وزن', 'bm.under': 'کم وزن', 'bm.normal': 'عام', 'bm.over': 'زیادہ وزن', 'bm.obese': 'موٹاپا',
    'ts.title': 'ٹپ اور بل تقسیم', 'ts.desc': 'بل اور ٹپ لوگوں میں تقسیم کریں۔',
    'ts.bill': 'کل بل', 'ts.tip': 'ٹپ (%)', 'ts.people': 'لوگ', 'ts.tipAmount': 'ٹپ رقم', 'ts.total': 'کل بل', 'ts.perPerson': 'فی شخص',
    'ad.title': 'تناسب اور اسکرین DPI', 'ad.desc': 'تناسب آسان کریں، پہلو نکالیں اور PPI معلوم کریں۔',
    'ad.width': 'چوڑائی (px)', 'ad.height': 'اونچائی (px)', 'ad.diagonal': 'قطر (انچ)', 'ad.targetW': 'ہدف چوڑائی (0 = نہیں)',
    'ad.ratio': 'تناسب', 'ad.ppi': 'فی انچ پکسل', 'ad.solved': 'حل شدہ اونچائی',
    'cg.title': 'CSS گریڈینٹ اور شیڈو', 'cg.desc': 'گریڈینٹ اور شیڈو ڈیزائن کریں، CSS کاپی کریں۔',
    'cg.type': 'گریڈینٹ قسم', 'cg.linear': 'لکیری', 'cg.radial': 'دائروی', 'cg.angle': 'زاویہ', 'cg.color1': 'رنگ 1', 'cg.color2': 'رنگ 2',
    'cg.shadowX': 'شیڈو X', 'cg.shadowY': 'شیڈو Y', 'cg.blur': 'دھندلا', 'cg.spread': 'پھیلاو', 'cg.opacity': 'شفافیت', 'cg.css': 'CSS کوڈ', 'cg.copy': 'CSS کاپی',
    'cf.title': 'HTML / CSS / JS فارمیٹر', 'cf.desc': 'کوڈ کو چھوٹا یا خوبصورت بنائیں۔',
    'cf.language': 'زبان', 'cf.input': 'ان پٹ', 'cf.minify': 'چھوٹا کریں', 'cf.beautify': 'خوبصورت بنائیں', 'cf.output': 'آؤٹ پٹ',
    'bcm.title': 'Base64 / مورس ٹولز', 'bcm.desc': 'Base64 کوڈ کریں اور مورس ترجمہ کریں۔',
    'bcm.base64': 'Base64', 'bcm.morse': 'مورس', 'bcm.input': 'متن', 'bcm.encode': 'کوڈ کریں', 'bcm.decode': 'ڈیکوڈ', 'bcm.output': 'آؤٹ پٹ', 'bcm.play': 'مورس چلائیں',
  },

  ar: {
    'nav.filters': 'فلاتر الصور', 'nav.flip': 'تدوير وعكس', 'nav.favicon': 'أيقاف الموقع',
    'nav.collage': 'كولاج', 'nav.redact': 'طمس/تقطيع', 'nav.pdfMeta': 'بيانات PDF',
    'nav.pdfReverse': 'عكس PDF', 'nav.pdfGray': 'PDF رمادي', 'nav.tableCsv': 'جدول ← CSV',
    'nav.fancy': 'نص مزخرف', 'nav.tts': 'نص إلى صوت', 'nav.stt': 'صوت إلى نص',
    'nav.lorem': 'لوريم إيبسوم', 'nav.numWords': 'أرقام إلى كلمات', 'nav.bmi': 'حاسبة BMI',
    'nav.tip': 'تقسيم الإكرامية', 'nav.aspect': 'النسبة/DPI', 'nav.cssGen': 'مولّد CSS',
    'nav.codeFmt': 'منسّق الأكواد', 'nav.b64Morse': 'Base64 / مورس',
    'flt.title': 'فلاتر الصور وتحسينها', 'flt.desc': 'اضبط السطوع والتباين والمزيد مع معاينة فورية.',
    'flt.brightness': 'السطوع', 'flt.contrast': 'التباين', 'flt.saturation': 'التشبع', 'flt.blur': 'التمويه',
    'flt.grayscale': 'أبيض وأسود', 'flt.sepia': 'سيبيا', 'flt.vintage': '诱因 قديم', 'flt.format': 'صيغة التنزيل', 'flt.apply': 'تطبيق الفلاتر',
    'fr.title': 'التدوير والعكس والمرآة', 'fr.desc': 'أدر الصورة 90° أو 180° أو اعكسها فوراً.',
    'fr.left': 'تدوير 90° يسار', 'fr.right': 'تدوير 90° يمين', 'fr.flip180': 'تدوير 180°', 'fr.h': 'عكس أفقي', 'fr.v': 'عكس رأسي', 'fr.reset': 'إعادة ضبط',
    'fic.title': 'مولّد favicon وأيقاف التطبيقات', 'fic.desc': 'ولّد كل أحجام الأيقونات في ملف ZIP بما فيها favicon.ico.',
    'fic.drop': 'أفلت صورة مربعة', 'fic.action': 'إنشاء ZIP الأيقونات',
    'col.title': 'صانع الكولاج والشبكات', 'col.desc': 'رتّب 2 إلى 6 صور في شبكة عالية الدقة.',
    'col.layout': 'التخطيط', 'col.twoCol': 'عمودان', 'col.threeCol': '3 أعمدة', 'col.grid2x2': 'شبكة 2 × 2', 'col.featured': 'صورة بارزة أعلى',
    'col.canvas': 'حجم الإخراج', 'col.gap': 'المسافة', 'col.radius': 'الاستدارة', 'col.bg': 'الخلفية', 'col.drop': 'أفلت 2 إلى 6 صور', 'col.action': 'إنشاء الكولاج',
    'rd.title': 'طمس المعلومات الحساسة', 'rd.desc': 'ارسم مستطيلات على الوجوه أو الأرقام لإخفائها.',
    'rd.mode': 'طريقة الإخفاء', 'rd.blur': 'تمويه', 'rd.pixel': 'تقطيع', 'rd.solid': 'مستطيل صلب', 'rd.strength': 'الشدة',
    'rd.undo': 'تراجع عن آخر مستطيل', 'rd.clearBoxes': 'مسح كل المستطيلات', 'rd.apply': 'تطبيق الطمس', 'rd.hint': 'اسحب على الصورة لإضافة مستطيل.',
    'pm.title': 'محرر بيانات PDF', 'pm.desc': 'اقرأ أو عدّل أو احذف بيانات PDF الوصفية.',
    'pm.titleField': 'العنوان', 'pm.author': 'المؤلف', 'pm.subject': 'الموضوع', 'pm.keywords': 'الكلمات المفتاحية', 'pm.creator': 'المنشئ',
    'pm.save': 'حفظ PDF', 'pm.strip': 'إزالة كل البيانات',
    'pr.title': 'عكس ترتيب صفحات PDF', 'pr.desc': 'اجعل الصفحة الأخيرة الأولى بنقرة واحدة.', 'pr.action': 'عكس الصفحات',
    'pg.title': 'تحويل PDF إلى رمادي', 'pg.desc': 'حوّل الصفحات الملونة إلى أبيض وأسود لتوفير الحبر.',
    'pg.quality': 'جودة العرض', 'pg.good': 'جيدة', 'pg.best': 'الأفضل', 'pg.action': 'تحويل إلى رمادي',
    'tc.title': 'جدول HTML إلى CSV', 'tc.desc': 'الصق جدول HTML وصدّر CSV ب formatting صحيح.',
    'tc.input': 'كود HTML', 'tc.upload': 'أو ارفع ملف .html', 'tc.parse': 'قراءة الجدول', 'tc.download': 'تنزيل CSV',
    'ft.title': 'مولّد النص المزخرف', 'ft.desc': 'حوّل النص إلى 12 نمطاً قابلاً للنسخ.', 'ft.input': 'نصك', 'ft.copy': 'نسخ',
    'tts.title': 'تحويل النص إلى صوت', 'tts.desc': 'اقرأ النص باستخدام محرك الكلام في متصفحك.',
    'tts.text': 'النص المقروء', 'tts.voice': 'الصوت', 'tts.rate': 'السرعة', 'tts.pitch': 'النبرة', 'tts.play': 'تشغيل', 'tts.unsupported': 'تحويل النص إلى صوت غير مدعوم في هذا المتصفح.',
    'stt.title': 'تحويل الصوت إلى نص', 'stt.desc': 'املِ نصاً باستخدام Web Speech API.',
    'stt.lang': 'اللغة', 'stt.start': 'ابدأ الاستماع', 'stt.output': 'النص المستخرج', 'stt.unsupported': 'الإملاء الصوتي غير مدعوم في هذا المتصفح.',
    'lm.title': 'مولّد لوريم إيبسوم', 'lm.desc': 'ولّد فقرات أو جملاً أو قوائم.',
    'lm.type': 'النوع', 'lm.paragraphs': 'فقرات', 'lm.sentences': 'جمل', 'lm.bullets': 'قائمة نقطية', 'lm.count': 'العدد', 'lm.generate': 'توليد',
    'nw.title': 'الأرقام إلى كلمات', 'nw.desc': 'حوّل المبالغ إلى كلمات إنجليزية.',
    'nw.number': 'الرقم', 'nw.system': 'النظام', 'nw.intl': 'دولي (مليون / مليار)', 'nw.desi': 'جنوب آسيوي (لاك / كرور)', 'nw.result': 'بالكلمات',
    'bm.title': 'حاسبة BMI والوزن المثالي', 'bm.desc': 'احسب مؤشر كتلة الجسم والوزن الصحي.',
    'bm.units': 'الوحدات', 'bm.metric': 'متري (cm / kg)', 'bm.imperial': 'إمبراطوري (ft+in / lb)', 'bm.height': 'الطول (cm)',
    'bm.feet': 'أقدام', 'bm.inches': 'بوصات', 'bm.weight': 'الوزن', 'bm.bmi': 'BMI', 'bm.category': 'الفئة', 'bm.range': 'الوزن الصحي', 'bm.under': 'نحيف', 'bm.normal': 'طبيعي', 'bm.over': 'زيادة الوزن', 'bm.obese': 'سمنة',
    'ts.title': 'حاسبة الإكرامية وتقسيم الفاتورة', 'ts.desc': 'قسّم الفاتورة مع الإكرامية على الأشخاص.',
    'ts.bill': 'الفاتورة', 'ts.tip': 'الإكرامية (%)', 'ts.people': 'الأشخاص', 'ts.tipAmount': 'مبلغ الإكرامية', 'ts.total': 'الإجمالي', 'ts.perPerson': 'نصيب الفرد',
    'ad.title': 'حاسبة النسبة và DPI', 'ad.desc': 'بسّط النسب واحسب الأبعاد و PPI.',
    'ad.width': 'العرض (px)', 'ad.height': 'الارتفاع (px)', 'ad.diagonal': 'القطر (بوصة)', 'ad.targetW': 'العرض المستهدف (0 = تخطي)',
    'ad.ratio': 'النسبة', 'ad.ppi': 'بكسل لكل بوصة', 'ad.solved': 'الارتفاع المحسوب',
    'cg.title': 'مولّد تدرجات وظلال CSS', 'cg.desc': 'صمّم التدرجات والظلال بصرياً ثم انسخ CSS.',
    'cg.type': 'نوع التدرج', 'cg.linear': 'خطي', 'cg.radial': 'دائري', 'cg.angle': 'الزاوية', 'cg.color1': 'اللون 1', 'cg.color2': 'اللون 2',
    'cg.shadowX': 'ظل X', 'cg.shadowY': 'ظل Y', 'cg.blur': 'التمويه', 'cg.spread': 'الانتشار', 'cg.opacity': 'الشفافية', 'cg.css': 'كود CSS', 'cg.copy': 'نسخ CSS',
    'cf.title': 'منسّق HTML / CSS / JS', 'cf.desc': 'صغّر أو جمّل الأكواد في متصفحك.',
    'cf.language': 'اللغة', 'cf.input': 'الإدخال', 'cf.minify': 'تصغير', 'cf.beautify': 'تنسيق', 'cf.output': 'الإخراج',
    'bcm.title': 'أدوات Base64 / مورس', 'bcm.desc': 'شفّر وفكّ Base64 وترجم مورس مع تشغيل صوتي.',
    'bcm.base64': 'Base64', 'bcm.morse': 'مورس', 'bcm.input': 'النص', 'bcm.encode': 'تشفير', 'bcm.decode': 'فك', 'bcm.output': 'الإخراج', 'bcm.play': 'تشغيل مورس',
  },

  hi: {
    'nav.filters': 'फ़ोटो फ़िल्टर', 'nav.flip': 'घुमाएँ और पल्टें', 'nav.favicon': 'फ़ेविकॉन',
    'nav.collage': 'कोलाज', 'nav.redact': 'ब्लर / पिक्सलेट', 'nav.pdfMeta': 'PDF मेटाडेटा',
    'nav.pdfReverse': 'PDF उल्टा', 'nav.pdfGray': 'ग्रेस्केल PDF', 'nav.tableCsv': 'टेबल → CSV',
    'nav.fancy': 'फैंसी टेक्स्ट', 'nav.tts': 'टेक्स्ट से आवाज़', 'nav.stt': 'आवाज़ से टेक्स्ट',
    'nav.lorem': 'लोरेम इप्सम', 'nav.numWords': 'अंक से शब्द', 'nav.bmi': 'BMI कैलकुलेटर',
    'nav.tip': 'टिप बंटवारा', 'nav.aspect': 'अनुपात / DPI', 'nav.cssGen': 'CSS जेनरेटर',
    'nav.codeFmt': 'कोड फ़ॉर्मैटर', 'nav.b64Morse': 'Base64 / मॉर्स',
    'flt.title': 'इमेज फ़िल्टर और एन्हांसर', 'flt.desc': 'ब्राइटनेस, कंट्रास्ट आदि तुरंत प्रीव्यू के साथ बदलें।',
    'flt.brightness': 'ब्राइटनेस', 'flt.contrast': 'कंट्रास्ट', 'flt.saturation': 'सैचुरेशन', 'flt.blur': 'ब्लर',
    'flt.grayscale': 'ग्रेस्केल', 'flt.sepia': 'सेपिया', 'flt.vintage': 'विंटेज प्रीसेट', 'flt.format': 'डाउनलोड फ़ॉर्मैट', 'flt.apply': 'फ़िल्टर लगाएँ',
    'fr.title': 'फ़्लिप, घुमाएँ और मिरर', 'fr.desc': 'इमेज को 90°, 180° घुमाएँ या पल्टें।',
    'fr.left': '90° बाएँ घुमाएँ', 'fr.right': '90° दाएँ घुमाएँ', 'fr.flip180': '180° घुमाएँ', 'fr.h': 'क्षैतिज पल्टें', 'fr.v': 'लंबवत पल्टें', 'fr.reset': 'रीसेट',
    'fic.title': 'फ़ेविकॉन और ऐप आइकन', 'fic.desc': 'सभी वेब और मोबाइल आइकन साइज़ ZIP में बनाएँ।',
    'fic.drop': 'वर्गाकार इमेज छोड़ें', 'fic.action': 'आइकन ZIP बनाएँ',
    'col.title': 'फ़ोटो कोलाज और ग्रिड', 'col.desc': '2 से 6 इमेज को खूबसूरत ग्रिड में सजाएँ।',
    'col.layout': 'लेआउट', 'col.twoCol': '2 कॉलम', 'col.threeCol': '3 कॉलम', 'col.grid2x2': '2 × 2 ग्रिड', 'col.featured': 'ऊपर फ़ीचर्ड',
    'col.canvas': 'आउटपुट साइज़', 'col.gap': 'गैप', 'col.radius': 'गोलाई', 'col.bg': 'बैकग्राउंड', 'col.drop': '2 से 6 इमेज छोड़ें', 'col.action': 'कोलाज बनाएँ',
    'rd.title': 'संवेदनशील जानकारी ब्लर करें', 'rd.desc': 'चेहरों या नंबरों पर आयत खींचकर छिपाएँ।',
    'rd.mode': 'छिपाने का तरीका', 'rd.blur': 'ब्लर', 'rd.pixel': 'पिक्सलेट', 'rd.solid': 'सॉलिड बॉक्स', 'rd.strength': 'तीव्रता',
    'rd.undo': 'आख़िरी बॉक्स हटाएँ', 'rd.clearBoxes': 'सभी बॉक्स हटाएँ', 'rd.apply': 'छिपाएँ', 'rd.hint': 'बॉक्स जोड़ने के लिए इमेज पर खींचें।',
    'pm.title': 'PDF मेटाडेटा एडिटर', 'pm.desc': 'PDF के मेटाडेटा फ़ील्ड पढ़ें, बदलें या हटाएँ।',
    'pm.titleField': 'शीर्षक', 'pm.author': 'लेखक', 'pm.subject': 'विषय', 'pm.keywords': 'कीवर्ड', 'pm.creator': 'निर्माता',
    'pm.save': 'PDF सहेजें', 'pm.strip': 'सभी मेटाडेटा हटाएँ',
    'pr.title': 'PDF पेज उल्टे क्रम में', 'pr.desc': 'आख़िरी पेज को पहला बनाएँ, एक क्लिक में।', 'pr.action': 'पेज उल्टे करें',
    'pg.title': 'ग्रेस्केल PDF कन्वर्टर', 'pg.desc': 'रंगीन पेजों को श्वेत-श्याम में बदलें।',
    'pg.quality': 'रेंडर गुणवत्ता', 'pg.good': 'अच्छी', 'pg.best': 'सबसे अच्छी', 'pg.action': 'ग्रेस्केल करें',
    'tc.title': 'HTML टेबल से CSV', 'tc.desc': 'HTML टेबल पेस्ट करें और सही CSV डाउनलोड करें।',
    'tc.input': 'HTML कोड', 'tc.upload': 'या .html फ़ाइल अपलोड करें', 'tc.parse': 'टेबल पढ़ें', 'tc.download': 'CSV डाउनलोड',
    'ft.title': 'फैंसी यूनिकोड टेक्स्ट', 'ft.desc': 'टेक्स्ट को 12 कॉपीयोग्य शैलियों में बदलें।', 'ft.input': 'आपका टेक्स्ट', 'ft.copy': 'कॉपी',
    'tts.title': 'टेक्स्ट से आवाज़', 'tts.desc': 'ब्राउज़र की आवाज़ से टेक्स्ट पढ़ें।',
    'tts.text': 'पढ़ने का टेक्स्ट', 'tts.voice': 'आवाज़', 'tts.rate': 'गति', 'tts.pitch': 'स्वर', 'tts.play': 'चलाएँ', 'tts.unsupported': 'इस ब्राउज़र में स्पीच सपोर्ट नहीं है।',
    'stt.title': 'आवाज़ से टेक्स्ट', 'stt.desc': 'बोलकर टेक्स्ट प्राप्त करें।',
    'stt.lang': 'भाषा', 'stt.start': 'सुनना शुरू करें', 'stt.output': 'प्राप्त टेक्स्ट', 'stt.unsupported': 'इस ब्राउज़र में वॉइस टाइपिंग सपोर्ट नहीं है।',
    'lm.title': 'लोरेम इप्सम जेनरेटर', 'lm.desc': 'पैराग्राफ, वाक्य या सूची बनाएँ।',
    'lm.type': 'प्रकार', 'lm.paragraphs': 'पैराग्राफ', 'lm.sentences': 'वाक्य', 'lm.bullets': 'बुलेट सूची', 'lm.count': 'संख्या', 'lm.generate': 'बनाएँ',
    'nw.title': 'अंक से शब्द', 'nw.desc': 'राशि को अंग्रेज़ी शब्दों में बदलें।',
    'nw.number': 'अंक', 'nw.system': 'प्रणाली', 'nw.intl': 'अंतरराष्ट्रीय (मिलियन / बिलियन)', 'nw.desi': 'दक्षिण एशियाई (लाख / करोड़)', 'nw.result': 'शब्दों में',
    'bm.title': 'BMI और आदर्श वज़न', 'bm.desc': 'BMI और स्वस्थ वज़न सीमा जानें।',
    'bm.units': 'इकाइयाँ', 'bm.metric': 'मेट्रिक (cm / kg)', 'bm.imperial': 'इंपीरियल (ft+in / lb)', 'bm.height': 'ऊँचाई (cm)',
    'bm.feet': 'फुट', 'bm.inches': 'इंच', 'bm.weight': 'वज़न', 'bm.bmi': 'BMI', 'bm.category': 'श्रेणी', 'bm.range': 'स्वस्थ वज़न', 'bm.under': 'कम वज़न', 'bm.normal': 'सामान्य', 'bm.over': 'अधिक वज़न', 'bm.obese': 'मोटापा',
    'ts.title': 'टिप और बिल बंटवारा', 'ts.desc': 'बिल और टिप लोगों में बाँटें।',
    'ts.bill': 'कुल बिल', 'ts.tip': 'टिप (%)', 'ts.people': 'लोग', 'ts.tipAmount': 'टिप राशि', 'ts.total': 'कुल राशि', 'ts.perPerson': 'प्रति व्यक्ति',
    'ad.title': 'अनुपात और स्क्रीन DPI', 'ad.desc': 'अनुपात सरल करें, आयाम निकालें और PPI मापें।',
    'ad.width': 'चौड़ाई (px)', 'ad.height': 'ऊँचाई (px)', 'ad.diagonal': 'विकर्ण (इंच)', 'ad.targetW': 'लक्ष्य चौड़ाई (0 = छोड़ें)',
    'ad.ratio': 'अनुपात', 'ad.ppi': 'प्रति इंच पिक्सेल', 'ad.solved': 'निकाली गई ऊँचाई',
    'cg.title': 'CSS ग्रेडिएंट और शैडो', 'cg.desc': 'ग्रेडिएंट और शैडो डिज़ाइन करें, CSS कॉपी करें।',
    'cg.type': 'ग्रेडिएंट प्रकार', 'cg.linear': 'लीनियर', 'cg.radial': 'रेडियल', 'cg.angle': 'कोण', 'cg.color1': 'रंग 1', 'cg.color2': 'रंग 2',
    'cg.shadowX': 'शैडो X', 'cg.shadowY': 'शैडो Y', 'cg.blur': 'ब्लर', 'cg.spread': 'फैलाव', 'cg.opacity': 'पारदर्शिता', 'cg.css': 'CSS कोड', 'cg.copy': 'CSS कॉपी',
    'cf.title': 'HTML / CSS / JS फ़ॉर्मैटर', 'cf.desc': 'कोड छोटा या खूबसूरत करें।',
    'cf.language': 'भाषा', 'cf.input': 'इनपुट', 'cf.minify': 'मिनिफ़ाई', 'cf.beautify': 'ब्यूटिफ़ाई', 'cf.output': 'आउटपुट',
    'bcm.title': 'Base64 / मॉर्स टूल्स', 'bcm.desc': 'Base64 कोड और मॉर्स अनुवाद, ऑडियो के साथ।',
    'bcm.base64': 'Base64', 'bcm.morse': 'मॉर्स', 'bcm.input': 'टेक्स्ट', 'bcm.encode': 'एन्कोड', 'bcm.decode': 'डिकोड', 'bcm.output': 'आउटपुट', 'bcm.play': 'मॉर्स चलाएँ',
  },
};

Object.keys(MORE_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], MORE_I18N[l]); });
const mSet = (o, key, value) => { const el = o.root.querySelector('[data-' + key + ']'); if (el) el.textContent = value; };
const mNum = (n, d = 2) => Number.isFinite(n) ? parseFloat(n.toFixed(d)).toLocaleString(undefined, { maximumFractionDigits: d }) : '—';

/* -------------------------- 1. IMAGE FILTERS ------------------------------- */
function setupFilters(o) {
  setupCompare(o);
  const canvas = o.root.querySelector('[data-flt-canvas]');
  const preview = o.root.querySelector('[data-flt-preview]');
  const dl = o.root.querySelector('[data-flt-dl]');
  let base = null;
  const render = () => {
    if (!base) return;
    canvas.width = base.naturalWidth; canvas.height = base.naturalHeight;
    const ctx = canvas.getContext('2d');
    const f = 'brightness(' + o.val('fBright') + '%) contrast(' + o.val('fContrast') + '%) saturate(' + o.val('fSat') + '%) blur(' + o.val('fBlur') + 'px) grayscale(' + o.val('fGray') + '%) sepia(' + o.val('fSepia') + '%)';
    ctx.filter = f; ctx.drawImage(base, 0, 0); ctx.filter = 'none';
    if (o.val('fVintage')) { ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = 'rgba(120,80,40,.25)'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.globalCompositeOperation = 'source-over'; }
    const preset = o.segValue('fltPreset') || 'none';
    if (preset !== 'none') {
      try {
        const idata = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const px = idata.data;
        for (let i = 0; i < px.length; i += 4) {
          const lum = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
          let v;
          if (preset === 'bw') v = lum > 128 ? 255 : 0;
          else v = lum > 170 ? 255 : Math.max(0, Math.min(255, (lum - 40) * 1.6));
          px[i] = px[i + 1] = px[i + 2] = v;
        }
        ctx.putImageData(idata, 0, 0);
      } catch (e) { /* tainted canvas fallback */ }
    }
    preview.hidden = false; dl.hidden = false;
    const pdfBtn = o.root.querySelector('[data-flt-pdf]'); if (pdfBtn) pdfBtn.hidden = false;
    const after = canvas.toDataURL('image/png');
    if (o.compare && o.val('cmpOn') && o.beforeUrl) {
      if (!o.compareMounted) { o.compare.show(o.beforeUrl, after); o.compareMounted = true; }
      else o.compare.update(after);
    }
  };
  o.prepareThumb = async function (item) {
    try { base = await loadImageFromFile(item.file); if (o.beforeUrl) URL.revokeObjectURL(o.beforeUrl); o.beforeUrl = URL.createObjectURL(item.file); item.status = 'done'; render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { base = null; if (o.beforeUrl) URL.revokeObjectURL(o.beforeUrl); o.beforeUrl = null; o.compareMounted = false; preview.hidden = true; dl.hidden = true; if (o.compare) o.compare.hide(); baseClear(); };
  o.process = async () => { render(); return []; };
  o.root.querySelectorAll('input[type=range], [data-opt="fVintage"]').forEach((el) => el.addEventListener('input', render));
  o.root.querySelectorAll('[data-seg="fltPreset"] .seg-btn').forEach((b) => b.addEventListener('click', render));
  const pdfBtn = o.root.querySelector('[data-flt-pdf]');
  if (pdfBtn) pdfBtn.addEventListener('click', async () => {
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
    const doc = await PDFLib.PDFDocument.create();
    const jpg = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const page = doc.addPage([595.28, 841.89]);
    const sc = Math.min(595.28 / canvas.width, 841.89 / canvas.height);
    page.drawImage(jpg, { x: 0, y: 841.89 - canvas.height * sc, width: canvas.width * sc, height: canvas.height * sc });
    downloadBlob(new Blob([await doc.save()], { type: 'application/pdf' }), 'document-scan.pdf');
  });
  dl.addEventListener('click', () => {
    const fmt = o.val('fFmt'), mime = fmt === 'png' ? 'image/png' : fmt === 'webp' ? 'image/webp' : 'image/jpeg';
    canvas.toBlob((b) => downloadBlob(b, 'filtered.' + (fmt === 'jpeg' ? 'jpg' : fmt)), mime, 0.92);
  });
}

/* -------------------------- 2. FLIP / ROTATE -------------------------------- */
function setupFlipRotate(o) {
  const canvas = o.root.querySelector('[data-fr-canvas]'), preview = o.root.querySelector('[data-fr-preview]'), dl = o.root.querySelector('[data-fr-dl]');
  let img = null, deg = 0, fh = false, fv = false;
  const render = () => {
    if (!img) return;
    const swap = Math.abs(deg) % 180 === 90;
    canvas.width = swap ? img.naturalHeight : img.naturalWidth;
    canvas.height = swap ? img.naturalWidth : img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.save(); ctx.translate(canvas.width / 2, canvas.height / 2); ctx.rotate(deg * Math.PI / 180);
    ctx.scale(fh ? -1 : 1, fv ? -1 : 1);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    ctx.restore(); preview.hidden = false; dl.hidden = false;
    const after = canvas.toDataURL('image/png');
    if (o.compare && o.val('cmpOn') && o.beforeUrl) {
      if (!o.compareMounted) { o.compare.show(o.beforeUrl, after); o.compareMounted = true; }
      else o.compare.update(after);
    }
  };
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); if (o.beforeUrl) URL.revokeObjectURL(o.beforeUrl); o.beforeUrl = URL.createObjectURL(item.file); deg = 0; fh = fv = false; o.compareMounted = false; item.status = 'done'; render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; if (o.beforeUrl) URL.revokeObjectURL(o.beforeUrl); o.beforeUrl = null; o.compareMounted = false; preview.hidden = true; dl.hidden = true; if (o.compare) o.compare.hide(); baseClear(); };
  o.root.querySelectorAll('[data-fr]').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.fr;
    if (a === 'left') deg -= 90; else if (a === 'right') deg += 90; else if (a === 'flip180') deg += 180;
    else if (a === 'h') fh = !fh; else if (a === 'v') fv = !fv;
    else { deg = 0; fh = fv = false; }
    render();
  }));
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'rotated.png'));
}

/* -------------------------- 3. FAVICON GENERATOR --------------------------- */
function mIco(pngs) {
  const count = pngs.length, head = 6 + 16 * count;
  let size = head;
  pngs.forEach((p) => { size += p.bytes.length; });
  const buf = new ArrayBuffer(size), v = new DataView(buf), u = new Uint8Array(buf);
  v.setUint16(0, 0, true); v.setUint16(2, 1, true); v.setUint16(4, count, true);
  let off = head;
  pngs.forEach((p, i) => {
    const b = 6 + 16 * i;
    u[b] = p.size >= 256 ? 0 : p.size; u[b + 1] = p.size >= 256 ? 0 : p.size;
    u[b + 2] = 0; u[b + 3] = 0;
    v.setUint16(b + 4, 1, true); v.setUint16(b + 6, 32, true);
    v.setUint32(b + 8, p.bytes.length, true); v.setUint32(b + 12, off, true);
    u.set(p.bytes, off); off += p.bytes.length;
  });
  return new Blob([buf], { type: 'image/x-icon' });
}
function setupFavicon(o) {
  const canvas = o.root.querySelector('[data-fav-canvas]');
  const preview = o.root.querySelector('[data-fav-preview]');
  const sizesBox = o.root.querySelector('[data-fav-sizes]');
  let img = null;
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); item.status = 'done';
      const ctx = canvas.getContext('2d'); ctx.clearRect(0, 0, canvas.width, canvas.height); drawCover(ctx, img, 0, 0, canvas.width, canvas.height);
      preview.hidden = false;
      sizesBox.innerHTML = [16, 32, 48, 180, 192, 512].map((s) => '<span class="page-count" dir="ltr">' + s + 'px</span>').join(' ');
    } catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; preview.hidden = true; baseClear(); };
  o.process = async () => {
    if (!img) throw new Error(t('error.noFiles'));
    if (!window.JSZip) throw new Error(t('error.generic'));
    const zip = new JSZip(), ico = [];
    for (const s of [16, 32, 48, 180, 192, 512]) {
      const c = makeCanvas(s, s); c.getContext('2d').drawImage(img, 0, 0, s, s);
      const blob = await canvasToBlob(c, 'image/png', 1);
      const du = await exFileToDataUrl(blob);
      zip.file('icon-' + s + 'x' + s + '.png', du.split(',')[1], { base64: true });
      if (s <= 32) ico.push({ size: s, bytes: new Uint8Array(await blob.arrayBuffer()) });
    }
    const icoUrl = await exFileToDataUrl(mIco(ico));
    zip.file('favicon.ico', icoUrl.split(',')[1], { base64: true });
    downloadBlob(await zip.generateAsync({ type: 'blob' }), 'favicon-icons.zip');
    toast(t('toast.done'), 'ok');
    return [];
  };
}

/* -------------------------- 4. COLLAGE MAKER -------------------------------- */
function setupCollage(o) {
  const canvas = o.root.querySelector('[data-col-canvas]'), preview = o.root.querySelector('[data-col-preview]'), dl = o.root.querySelector('[data-col-dl]');
  let imgs = [];
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => {
    const files = [...(input.files || [])].slice(0, 6);
    imgs = [];
    for (const f of files) { try { imgs.push(await loadImageFromFile(f)); } catch (e) { /* skip */ } }
    if (imgs.length) render();
  });
  const render = () => {
    if (!imgs.length) return;
    const [W, H] = (o.val('colSize') || '1080x1080').split('x').map(Number);
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = o.val('colBg') || '#ffffff'; ctx.fillRect(0, 0, W, H);
    const gap = +o.val('colGap') || 0, radius = +o.val('colRadius') || 0;
    const layout = o.val('colLayout');
    let cells;
    if (layout === '2x2') cells = imgs.slice(0, 4).map((_, i) => ({ x: (i % 2) * (W / 2), y: Math.floor(i / 2) * (H / 2), w: W / 2, h: H / 2 }));
    else if (layout === '3col') { const rows = Math.ceil(imgs.length / 3), ch = H / rows; cells = imgs.map((_, i) => ({ x: (i % 3) * (W / 3), y: Math.floor(i / 3) * ch, w: W / 3, h: ch })); }
    else if (layout === 'featured') { const small = imgs.slice(1), n = Math.max(1, small.length), cw = W / Math.min(n, 3), ch = H / 2; cells = [{ x: 0, y: 0, w: W, h: H / 2 }]; small.forEach((_, i) => cells.push({ x: i * cw, y: H / 2, w: cw, h: ch })); }
    else { const rows = Math.ceil(imgs.length / 2), ch = H / rows; cells = imgs.map((_, i) => ({ x: (i % 2) * (W / 2), y: Math.floor(i / 2) * ch, w: W / 2, h: ch })); }
    cells.forEach((c, i) => {
      const x = c.x + gap / 2, y = c.y + gap / 2, w = Math.max(10, c.w - gap), h = Math.max(10, c.h - gap);
      ctx.save(); roundRect(ctx, x, y, w, h, radius); ctx.clip(); drawCover(ctx, imgs[i], x, y, w, h); ctx.restore();
    });
    preview.hidden = false; dl.hidden = false;
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { imgs = []; preview.hidden = true; dl.hidden = true; baseClear(); };
  o.process = async () => { render(); return []; };
  o.root.querySelectorAll('[data-opt="colLayout"], [data-opt="colSize"], [data-opt="colGap"], [data-opt="colRadius"], [data-opt="colBg"]').forEach((el) => el.addEventListener('input', render));
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'collage.png'));
}

/* -------------------------- 5. PIXELATE / REDACT ---------------------------- */
function setupRedact(o) {
  const canvas = o.root.querySelector('[data-rd-canvas]'), preview = o.root.querySelector('[data-rd-preview]'), dl = o.root.querySelector('[data-rd-dl]');
  let img = null, boxes = [], drag = null;
  const point = (e) => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height }; };
  const render = () => {
    if (!img) return;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0);
    const mode = o.val('rdMode'), s = +o.val('rdStrength') || 20;
    boxes.forEach((b) => {
      const x = Math.min(b.x, b.x + b.w), y = Math.min(b.y, b.y + b.h), w = Math.abs(b.w), h = Math.abs(b.h);
      if (w < 2 || h < 2) return;
      if (mode === 'solid') { ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h); }
      else if (mode === 'blur') {
        const tmp = makeCanvas(w, h); tmp.getContext('2d').drawImage(img, x, y, w, h, 0, 0, w, h);
        ctx.save(); ctx.filter = 'blur(' + s + 'px)'; ctx.drawImage(tmp, x, y); ctx.restore();
      } else {
        const sw = Math.max(2, Math.round(w / s)), sh = Math.max(2, Math.round(h / s));
        const tmp = makeCanvas(sw, sh); tmp.getContext('2d').drawImage(img, x, y, w, h, 0, 0, sw, sh);
        ctx.imageSmoothingEnabled = false; ctx.drawImage(tmp, x, y, w, h); ctx.imageSmoothingEnabled = true;
      }
      ctx.strokeStyle = 'rgba(239,68,68,.9)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    });
    preview.hidden = false; dl.hidden = false;
    const after = canvas.toDataURL('image/png');
    if (o.compare && o.val('cmpOn') && o.beforeUrl) {
      if (!o.compareMounted) { o.compare.show(o.beforeUrl, after); o.compareMounted = true; }
      else o.compare.update(after);
    }
  };
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); if (o.beforeUrl) URL.revokeObjectURL(o.beforeUrl); o.beforeUrl = URL.createObjectURL(item.file); boxes = []; o.compareMounted = false; item.status = 'done'; render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; boxes = []; if (o.beforeUrl) URL.revokeObjectURL(o.beforeUrl); o.beforeUrl = null; o.compareMounted = false; preview.hidden = true; dl.hidden = true; if (o.compare) o.compare.hide(); baseClear(); };
  canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); drag = point(e); boxes.push({ x: drag.x, y: drag.y, w: 0, h: 0 }); });
  canvas.addEventListener('pointermove', (e) => { if (!drag) return; const p = point(e); const b = boxes[boxes.length - 1]; b.w = p.x - drag.x; b.h = p.y - drag.y; render(); });
  window.addEventListener('pointerup', () => { drag = null; });
  o.root.querySelector('[data-rd-undo]').addEventListener('click', () => { boxes.pop(); render(); });
  o.root.querySelector('[data-rd-clearboxes]').addEventListener('click', () => { boxes = []; render(); });
  o.process = async () => { render(); return []; };
  o.root.querySelectorAll('[data-opt="rdMode"], [data-opt="rdStrength"]').forEach((el) => el.addEventListener('input', render));
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'redacted.png'));
}

/* -------------------------- 6. PDF METADATA -------------------------------- */
async function setupPdfMeta(o) {
  let bytes = null, doc = null;
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => {
    const f = input.files && input.files[0]; if (!f) return;
    try {
      bytes = new Uint8Array(await f.arrayBuffer());
      doc = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
      o.opt('pmTitle').value = doc.getTitle() || ''; o.opt('pmAuthor').value = doc.getAuthor() || '';
      o.opt('pmSubject').value = doc.getSubject() || ''; { const kw = doc.getKeywords(); o.opt('pmKeywords').value = Array.isArray(kw) ? kw.join(', ') : (kw || ''); }
      o.opt('pmCreator').value = doc.getCreator() || '';
      o.items = [{ file: f }]; toast(t('toast.done'), 'ok');
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  });
  o.root.querySelector('[data-pm-strip]').addEventListener('click', () => {
    ['pmTitle', 'pmAuthor', 'pmSubject', 'pmKeywords', 'pmCreator'].forEach((k) => { o.opt(k).value = ''; });
    toast(t('toast.done'), 'ok');
  });
  o.process = async () => {
    if (!doc) throw new Error(t('error.noFiles'));
    doc.setTitle(o.val('pmTitle') || ''); doc.setAuthor(o.val('pmAuthor') || '');
    doc.setSubject(o.val('pmSubject') || '');
    doc.setKeywords((o.val('pmKeywords') || '').split(',').map((k) => k.trim()).filter(Boolean));
    doc.setCreator(o.val('pmCreator') || '');
    const saved = await doc.save();
    downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'metadata-updated.pdf');
    toast(t('toast.done'), 'ok'); return [];
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { doc = null; bytes = null; baseClear(); };
}

/* -------------------------- 7. REVERSE PDF --------------------------------- */
async function setupPdfReverse(o) {
  let bytes = null;
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => { const f = input.files && input.files[0]; if (!f) return; bytes = new Uint8Array(await f.arrayBuffer()); o.items = [{ file: f }]; toast(t('toast.done'), 'ok'); });
  o.process = async () => {
    if (!bytes) throw new Error(t('error.noFiles'));
    const src = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
    const out = await PDFLib.PDFDocument.create();
    const idx = src.getPageIndices().reverse();
    for (const i of idx) { const [p] = await out.copyPages(src, [i]); out.addPage(p); }
    const saved = await out.save();
    downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'reversed.pdf');
    toast(t('toast.done'), 'ok'); return [];
  };
  o.clear = function () { bytes = null; };
}

/* -------------------------- 8. GRAYSCALE PDF -------------------------------- */
async function setupPdfGray(o) {
  let bytes = null;
  const input = o.root.querySelector('[data-dropzone] input[type=file]');
  input.addEventListener('change', async () => { const f = input.files && input.files[0]; if (!f) return; bytes = new Uint8Array(await f.arrayBuffer()); o.items = [{ file: f }]; toast(t('toast.done'), 'ok'); });
  o.process = async () => {
    if (!bytes) throw new Error(t('error.noFiles'));
    const pdf = await pdfjsLib.getDocument({ data: bytes.slice() }).promise;
    const doc = await PDFLib.PDFDocument.create();
    const scale = +o.val('pgScale') || 1.2;
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p), vp = page.getViewport({ scale });
      const c = makeCanvas(vp.width, vp.height, '#ffffff');
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      const ctx = c.getContext('2d'), d = ctx.getImageData(0, 0, c.width, c.height);
      for (let i = 0; i < d.data.length; i += 4) { const g = d.data[i] * .299 + d.data[i + 1] * .587 + d.data[i + 2] * .114; d.data[i] = d.data[i + 1] = d.data[i + 2] = g; }
      ctx.putImageData(d, 0, 0);
      const blob = await canvasToBlob(c, 'image/jpeg', 0.85);
      const img = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
      const pg = doc.addPage([vp.width, vp.height]); pg.drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
    }
    const saved = await doc.save();
    downloadBlob(new Blob([saved], { type: 'application/pdf' }), 'grayscale.pdf');
    toast(t('toast.done'), 'ok'); return [];
  };
  o.clear = function () { bytes = null; };
}

/* -------------------------- 9. HTML TABLE TO CSV ---------------------------- */
function setupTableCsv(o) {
  let csv = '';
  const parse = () => {
    const src = o.val('tcInput');
    if (!src.trim()) { toast(t('error.noFiles'), 'err'); return; }
    const doc = new DOMParser().parseFromString(src, 'text/html');
    const table = doc.querySelector('table');
    if (!table) { toast(t('error.generic'), 'err'); return; }
    const rows = [...table.querySelectorAll('tr')].map((tr) => [...tr.querySelectorAll('th,td')].map((c) => c.textContent.trim()));
    csv = rows.map((r) => r.map((v) => /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v).join(',')).join('\n');
    const prev = o.root.querySelector('[data-tc-preview]');
    prev.innerHTML = '<table class="csv-table"><tbody>' + rows.map((r) => '<tr>' + r.map((v) => '<td>' + esc(v) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
    prev.hidden = false;
    toast(t('toast.done'), 'ok');
  };
  const file = o.opt('tcFile');
  file.addEventListener('change', async () => { const f = file.files && file.files[0]; if (!f) return; o.opt('tcInput').value = await f.text(); parse(); });
  o.root.querySelector('[data-tc-run]').addEventListener('click', parse);
  o.root.querySelector('[data-tc-dl]').addEventListener('click', () => { if (csv) downloadBlob(new Blob([csv], { type: 'text/csv' }), 'table.csv'); });
}

/* -------------------------- 10. FANCY UNICODE ------------------------------ */
function setupFancy(o) {
  const maps = {
    bold: '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳',
    italic: '𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧',
    script: '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏',
    mono: '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣',
    double: '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫',
    small: 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǩʀꜱᴛᴜᴠᴡxʏᴢ',
    circled: 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
    squared: '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉',
    fullwidth: 'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ',
    upside: 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz',
    mathbold: '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳',
    sans: '𝖠𝖡𝖢𝖣𝖤𝖥𝖦𝖧𝖨𝖩𝖪𝖫𝖬𝖭𝖮𝖯𝖰𝖱𝖲𝖳𝖴𝖵𝖶𝖷𝖸𝖹𝖺𝖻𝖼𝖽𝖾𝖿𝗀𝗁𝗂𝗃𝗄𝗅𝗆𝗇𝗈𝗉𝗊𝗋𝗌𝗍𝗎𝗏𝗐𝗑𝗒𝗓',
  };
  const names = ['Bold', 'Italic', 'Script', 'Monospace', 'Double-struck', 'Small caps', 'Circled', 'Squared', 'Fullwidth', 'Upside-down', 'Math bold', 'Sans-serif'];
  const list = o.root.querySelector('[data-ft-list]');
  const convert = (text, key) => {
    if (key === 'upside') return text.split('').reverse().map((c) => maps.upside['abcdefghijklmnopqrstuvwxyz'.indexOf(c.toLowerCase())] || c).join('');
    const arr = maps[key] ? [...maps[key]] : null; // code points: fancy glyphs are surrogate pairs
    return text.replace(/[A-Za-z]/g, (c) => {
      const upper = c === c.toUpperCase(), i = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(c.toUpperCase());
      if (!arr || arr.length < 52) return (arr && arr[i]) || c;
      return arr[upper ? i : i + 26] || c;
    });
  };
  const render = () => {
    list.innerHTML = '';
    names.forEach((n, i) => {
      const key = Object.keys(maps)[i], value = convert(o.val('ftText') || '', key);
      const row = document.createElement('div'); row.className = 'fancy-item';
      row.innerHTML = '<code dir="ltr"></code><button class="tiny-btn" data-i18n="ft.copy">Copy</button>';
      row.querySelector('code').textContent = value;
      row.querySelector('button').textContent = t('ft.copy');
      row.querySelector('button').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(value)) ? 'ok' : 'err'));
      list.appendChild(row);
    });
  };
  o.opt('ftText').addEventListener('input', render); render();
}

/* -------------------------- 11. TTS ---------------------------------------- */
function setupTts(o) {
  if (!('speechSynthesis' in window)) { o.root.querySelector('[data-tts-notice]').hidden = false; return; }
  const sel = o.opt('ttsVoice');
  const load = () => {
    const voices = speechSynthesis.getVoices();
    sel.innerHTML = '';
    voices.forEach((v, i) => { const op = document.createElement('option'); op.value = String(i); op.textContent = v.name + ' (' + v.lang + ')'; sel.appendChild(op); });
  };
  load(); speechSynthesis.onvoiceschanged = load;
  let utter = null;
  const play = () => {
    speechSynthesis.cancel();
    utter = new SpeechSynthesisUtterance(o.val('ttsText') || '');
    const i = +sel.value || 0, voices = speechSynthesis.getVoices();
    if (voices[i]) utter.voice = voices[i];
    utter.rate = +o.val('ttsRate') || 1; utter.pitch = +o.val('ttsPitch') || 1;
    speechSynthesis.speak(utter);
  };
  o.root.querySelector('[data-tts-play]').addEventListener('click', play);
  o.root.querySelector('[data-tts-pause]').addEventListener('click', () => speechSynthesis.pause());
  o.root.querySelector('[data-tts-stop]').addEventListener('click', () => speechSynthesis.cancel());
  [o.opt('ttsRate'), o.opt('ttsPitch')].forEach((el) => el.addEventListener('input', () => {
    const r = el === o.opt('ttsRate') ? 'ttsRate' : 'ttsPitch';
    mSet(o, 'val="' + r + '"', (+el.value).toFixed(1));
  }));
}

/* -------------------------- 12. STT ---------------------------------------- */
function setupStt(o) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { o.root.querySelector('[data-stt-notice]').hidden = false; return; }
  const out = o.root.querySelector('[data-stt-text]');
  let rec = null;
  o.root.querySelector('[data-stt-start]').addEventListener('click', () => {
    rec = new SR(); rec.lang = o.val('sttLang') || 'en-US'; rec.continuous = true; rec.interimResults = true;
    rec.onresult = (e) => {
      let final = '', interim = '';
      for (let i = 0; i < e.results.length; i++) { const txt = e.results[i][0].transcript; if (e.results[i].isFinal) final += txt + ' '; else interim += txt; }
      out.value = (final + interim).trim();
    };
    rec.onerror = (e) => toast(t('error.generic') + ': ' + e.error, 'err');
    rec.start(); toast(t('stt.start'), 'ok');
  });
  o.root.querySelector('[data-stt-stop]').addEventListener('click', () => { if (rec) rec.stop(); });
  o.root.querySelector('[data-stt-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(out.value)) ? 'ok' : 'err'));
}

/* -------------------------- 13. LOREM -------------------------------------- */
function setupLorem(o) {
  const words = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');
  const gen = () => {
    const count = +o.val('lmCount') || 3, type = o.val('lmType');
    let out = '';
    if (type === 'paragraphs') {
      for (let p = 0; p < count; p++) {
        const s = [];
        for (let i = 0; i < 6; i++) { const n = 8 + Math.floor(Math.random() * 10); s.push(words.slice(0, n).join(' ') + '.'); }
        out += s.join(' ') + '\n\n';
      }
    } else if (type === 'sentences') {
      for (let i = 0; i < count; i++) out += words.slice(0, 8 + Math.floor(Math.random() * 8)).join(' ') + '.\n';
    } else {
      for (let i = 0; i < count; i++) out += '- ' + words.slice(0, 5 + Math.floor(Math.random() * 6)).join(' ') + '\n';
    }
    o.root.querySelector('[data-lm-out]').value = out.trim();
  };
  o.opt('lmCount').addEventListener('input', () => { mSet(o, 'val="lmCount"', o.val('lmCount')); gen(); });
  o.opt('lmType').addEventListener('change', gen);
  o.root.querySelector('[data-lm-gen]').addEventListener('click', gen);
  o.root.querySelector('[data-lm-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(o.root.querySelector('[data-lm-out]').value)) ? 'ok' : 'err'));
  gen();
}

/* -------------------------- 14. NUMBER TO WORDS ---------------------------- */
function numberToWords(n, desi) {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const three = (v) => { let s = ''; if (v >= 100) { s += ones[Math.floor(v / 100)] + ' Hundred '; v %= 100; } if (v >= 20) { s += tens[Math.floor(v / 10)]; v %= 10; if (v) s += '-'; } if (v > 0) s += ones[v]; return s.trim(); };
  const scales = desi ? [[1e15, 'Shankh'], [1e13, 'Padma'], [1e11, 'Kharab'], [1e9, 'Arab'], [1e7, 'Crore'], [1e5, 'Lakh'], [1e3, 'Thousand'], [1, '']] : [[1e15, 'Quadrillion'], [1e12, 'Trillion'], [1e9, 'Billion'], [1e6, 'Million'], [1e3, 'Thousand'], [1, '']];
  n = Math.trunc(n);
  if (n === 0) return 'Zero';
  if (n < 0) return 'Minus ' + numberToWords(-n, desi);
  let out = '';
  for (const [v, name] of scales) { if (n >= v) { const q = Math.floor(n / v); out += three(q) + ' ' + name + ' '; n %= v; } }
  return out.trim().replace(/\s+/g, ' ');
}
function setupNumWords(o) {
  const calc = () => { mSet(o, 'nw-out', numberToWords(+o.val('nwNum') || 0, o.val('nwSys') === 'desi') + ' only'); };
  [o.opt('nwNum'), o.opt('nwSys')].forEach((el) => el.addEventListener('input', calc));
  o.root.querySelector('[data-nw-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(o.root.querySelector('[data-nw-out]').textContent)) ? 'ok' : 'err'));
  calc();
}

/* -------------------------- 15. BMI ---------------------------------------- */
function setupBmi(o) {
  const calc = () => {
    const imperial = o.val('bmUnits') === 'imperial';
    const h = imperial ? ((+o.val('bmFt') || 0) * 12 + (+o.val('bmIn') || 0)) * 0.0254 : (+o.val('bmCm') || 0) / 100;
    const kg = imperial ? (+o.val('bmWt') || 0) * 0.45359237 : (+o.val('bmWt') || 0);
    const bmi = h > 0 ? kg / (h * h) : 0;
    const cat = bmi < 18.5 ? t('bm.under') : bmi < 25 ? t('bm.normal') : bmi < 30 ? t('bm.over') : t('bm.obese');
    const lo = 18.5 * h * h, hi = 24.9 * h * h;
    mSet(o, 'bm="bmi"', mNum(bmi, 1)); mSet(o, 'bm="cat"', cat);
    mSet(o, 'bm="range"', imperial ? mNum(lo / 0.45359237, 1) + '–' + mNum(hi / 0.45359237, 1) + ' lb' : mNum(lo, 1) + '–' + mNum(hi, 1) + ' kg');
  };
  o.root.querySelectorAll('[data-opt^="bm"]').forEach((el) => el.addEventListener('input', calc));
  calc();
}

/* -------------------------- 16. TIP SPLIT ---------------------------------- */
function setupTip(o) {
  const calc = () => {
    const bill = +o.val('tsBill') || 0, tip = bill * ((+o.val('tsTip') || 0) / 100), people = Math.max(1, +o.val('tsPeople') || 1);
    mSet(o, 'ts="tip"', mNum(tip)); mSet(o, 'ts="total"', mNum(bill + tip)); mSet(o, 'ts="each"', mNum((bill + tip) / people));
  };
  o.root.querySelectorAll('[data-opt^="ts"]').forEach((el) => el.addEventListener('input', calc)); calc();
}

/* -------------------------- 17. ASPECT / DPI ------------------------------- */
function setupAspect(o) {
  const calc = () => {
    const w = +o.val('adW') || 0, h = +o.val('adH') || 0, d = +o.val('adD') || 0, tw = +o.val('adTarget') || 0;
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const g = gcd(w, h) || 1;
    mSet(o, 'ad="ratio"', (w / g) + ':' + (h / g));
    mSet(o, 'ad="ppi"', d > 0 ? mNum(Math.sqrt(w * w + h * h) / d, 1) : '—');
    mSet(o, 'ad="solved"', tw > 0 && w > 0 ? mNum(h * tw / w, 0) : '—');
  };
  o.root.querySelectorAll('[data-opt^="ad"]').forEach((el) => el.addEventListener('input', calc)); calc();
}

/* -------------------------- 18. CSS GENERATOR ------------------------------ */
function setupCssGen(o) {
  const prev = o.root.querySelector('[data-cg-preview]'), out = o.root.querySelector('[data-cg-out]');
  const render = () => {
    const type = o.val('cgType'), c1 = o.val('cgC1'), c2 = o.val('cgC2'), angle = +o.val('cgAngle') || 0;
    const gradient = type === 'radial' ? 'radial-gradient(circle, ' + c1 + ', ' + c2 + ')' : 'linear-gradient(' + angle + 'deg, ' + c1 + ', ' + c2 + ')';
    const shadow = (+o.val('cgX') || 0) + 'px ' + (+o.val('cgY') || 0) + 'px ' + (+o.val('cgBlur') || 0) + 'px ' + (+o.val('cgSpread') || 0) + 'px rgba(0,0,0,' + ((+o.val('cgOp') || 0) / 100).toFixed(2) + ')';
    prev.style.background = gradient; prev.style.boxShadow = shadow;
    out.value = 'background: ' + gradient + ';\nbox-shadow: ' + shadow + ';';
  };
  o.root.querySelectorAll('[data-opt^="cg"]').forEach((el) => el.addEventListener('input', render));
  o.root.querySelectorAll('[data-opt^="cg"]').forEach((el) => { if (el.type === 'range') mSet(o, 'val="' + el.dataset.opt + '"', el.value + (el.dataset.opt === 'cgOp' ? '%' : '°')); });
  o.root.querySelector('[data-cg-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(out.value)) ? 'ok' : 'err'));
  render();
}

/* -------------------------- 19. CODE FORMATTER ----------------------------- */
function setupCodeFmt(o) {
  const out = o.root.querySelector('[data-cf-out]');
  const minifyJS = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/\s+/g, ' ').replace(/\s*([{}();:,=])\s*/g, '$1').trim();
  const minifyCSS = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').trim();
  const minifyHTML = (s) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/\n\s*/g, '').replace(/>\s+</g, '><').trim();
  const beautify = (s, lang) => {
    if (lang === 'html') return s.replace(/></g, '>\n<').replace(/\n\s*\n/g, '\n');
    if (lang === 'css') return s.replace(/\{/g, ' {\n  ').replace(/\}/g, '\n}\n').replace(/;/g, ';\n  ').replace(/\n\s*\n/g, '\n');
    return s.replace(/\{/g, ' {\n  ').replace(/\}/g, '\n}\n').replace(/;/g, ';\n  ').replace(/\n\s*\n/g, '\n');
  };
  const run = (act) => {
    const lang = o.val('cfLang'), s = o.val('cfInput');
    if (act === 'copy') { exCopy(out.value).then((ok2) => toast(t('toast.done'), ok2 ? 'ok' : 'err')); return; }
    const mini = lang === 'html' ? minifyHTML : lang === 'css' ? minifyCSS : minifyJS;
    out.value = act === 'minify' ? mini(s) : beautify(s, lang);
  };
  o.root.querySelectorAll('[data-cf]').forEach((b) => b.addEventListener('click', () => run(b.dataset.cf)));
}

/* -------------------------- 20. BASE64 / MORSE ----------------------------- */
function setupB64Morse(o) {
  const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.' };
  const REV = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
  const out = o.root.querySelector('[data-bm-out]');
  const b64e = (s) => btoa(unescape(encodeURIComponent(s)));
  const b64d = (s) => decodeURIComponent(escape(atob(s)));
  const run = (act) => {
    const mode = (typeof o.segValue === 'function' && o.segValue('bmMode')) || 'b64';
    const v = o.val('bmInput') || '';
    if (act === 'copy') { exCopy(out.value).then((ok2) => toast(t('toast.done'), ok2 ? 'ok' : 'err')); return; }
    if (act === 'play') {
      if (!window.AudioContext && !window.webkitAudioContext) { toast(t('error.generic'), 'err'); return; }
      const ctx = new (window.AudioContext || window.webkitAudioContext)(), now = ctx.currentTime;
      const code = mode === 'morse' ? v : (out.value || '').replace(/[^.-]/g, '').slice(0, 200);
      let t0 = now;
      code.split('').forEach((c) => { if (c === '.') { const o2 = ctx.createOscillator(), g = ctx.createGain(); o2.frequency.value = 700; g.gain.setValueAtTime(.001, t0); g.gain.exponentialRampToValueAtTime(.2, t0 + .01); g.gain.exponentialRampToValueAtTime(.001, t0 + .12); o2.connect(g).connect(ctx.destination); o2.start(t0); o2.stop(t0 + .14); t0 += .18; } else if (c === '-') { const o2 = ctx.createOscillator(), g = ctx.createGain(); o2.frequency.value = 700; g.gain.setValueAtTime(.001, t0); g.gain.exponentialRampToValueAtTime(.2, t0 + .01); g.gain.exponentialRampToValueAtTime(.001, t0 + .35); o2.connect(g).connect(ctx.destination); o2.start(t0); o2.stop(t0 + .38); t0 += .44; } else t0 += .2; });
      return;
    }
    try {
      if (mode === 'b64') out.value = act === 'encode' ? b64e(v) : b64d(v);
      else out.value = act === 'encode' ? v.toUpperCase().split('').map((c) => c === ' ' ? '/' : MORSE[c] || '').join(' ') : v.trim().split(/\s+/).map((c) => REV[c] || '').join('');
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  };
  o.root.querySelectorAll('[data-bm]').forEach((b) => b.addEventListener('click', () => run(b.dataset.bm)));
}

/* ============================== INIT ====================================== */
function initMoreTools() {
  setupFilters(proTool('filters'));
  setupFlipRotate(proTool('flip-rotate'));
  setupFavicon(proTool('favicon'));
  setupCollage(proTool('collage'));
  setupRedact(proTool('redact'));
  setupPdfMeta(proTool('pdf-meta'));
  setupPdfReverse(proTool('pdf-reverse'));
  setupTableCsv(proTool('table-csv'));
  setupFancy(proTool('fancy-text'));
  setupTts(proTool('tts'));
  setupStt(proTool('stt'));
  setupLorem(proTool('lorem'));
  setupNumWords(proTool('num-words'));
  setupBmi(proTool('bmi'));
  setupTip(proTool('tip-split'));
  setupAspect(proTool('aspect-dpi'));
  setupCssGen(proTool('css-gen'));
  setupCodeFmt(proTool('code-format'));
  setupB64Morse(proTool('base64-morse'));
}
