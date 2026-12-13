/* ============================================================================
   FreeToolsPro — tools-daily.js
   Text, calculators, security and browser-media utilities.
   Native Web APIs only: crypto, MediaRecorder, getDisplayMedia, Intl, AudioContext.
   ============================================================================ */

'use strict';

const DAILY_I18N = {
  en: {
    'find.imageTools': 'Image Tools', 'find.pdfTools': 'PDF Tools', 'find.textCalc': 'Text & Calculators', 'find.daily': 'Daily Utilities',
    'nav.wordCounter': 'Word Counter', 'nav.caseConverter': 'Case Converter', 'nav.textDiff': 'Text Diff',
    'nav.ageDate': 'Age / Dates', 'nav.units': 'Unit Converter', 'nav.calc': 'Calculators',
    'nav.password': 'Password', 'nav.urlTools': 'URL / UTM', 'nav.voiceRec': 'Voice Recorder',
    'nav.screenRec': 'Screen Recorder', 'nav.time': 'Time Tools',
    'wc.title': 'Word & Character Counter', 'wc.desc': 'Live word, character, sentence, paragraph and reading-time statistics as you type.',
    'wc.input': 'Your text', 'wc.words': 'Total words', 'wc.charsSpaces': 'Characters with spaces',
    'wc.charsNoSpaces': 'Characters without spaces', 'wc.sentences': 'Sentences', 'wc.paragraphs': 'Paragraphs',
    'wc.reading': 'Reading time', 'wc.copy': 'Copy Text',
    'cc.title': 'Case Converter & Text Cleaner', 'cc.desc': 'Change case and clean messy text with one tap. Everything runs locally.',
    'cc.input': 'Text', 'cc.upper': 'UPPERCASE', 'cc.lower': 'lowercase', 'cc.titleCase': 'Title Case',
    'cc.sentence': 'Sentence case', 'cc.spaces': 'Remove Extra Spaces', 'cc.dedupe': 'Remove Duplicate Lines',
    'cc.empty': 'Remove Empty Lines', 'cc.copy': 'Copy Result',
    'diff.title': 'Text Difference Checker', 'diff.desc': 'Compare two texts and see added or removed words and lines in green and red.',
    'diff.original': 'Original Text', 'diff.modified': 'Modified Text', 'diff.compare': 'Compare', 'diff.swap': 'Swap',
    'diff.removed': 'Removed', 'diff.added': 'Added', 'diff.none': 'No differences found.',
    'age.title': 'Age & Date Difference Calculator', 'age.desc': 'Exact age from a birth date, or precise duration between two dates.',
    'age.mode': 'Mode', 'age.modeAge': 'Age from DOB', 'age.modeRange': 'Date difference', 'age.dob': 'Date of birth',
    'age.start': 'Start date', 'age.end': 'End date', 'age.years': 'Years', 'age.months': 'Months', 'age.days': 'Days',
    'age.weeks': 'Total weeks', 'age.hours': 'Total hours', 'age.nextBirthday': 'Days to next birthday', 'age.totalDays': 'Total days',
    'unit.title': 'All-in-One Unit Converter', 'unit.desc': 'Instant live conversion for length, weight, temperature and digital storage.',
    'unit.category': 'Category', 'unit.length': 'Length', 'unit.weight': 'Weight', 'unit.temp': 'Temperature', 'unit.storage': 'Storage',
    'unit.value': 'Value', 'unit.from': 'From', 'unit.to': 'To', 'unit.result': 'Result', 'unit.swap': 'Swap units', 'unit.copy': 'Copy result',
    'calc.title': 'Percentage, Discount & EMI Calculator', 'calc.desc': 'Three quick calculators in one place — results update as you type.',
    'calc.percentTab': 'Percentage', 'calc.discountTab': 'Discount', 'calc.emiTab': 'Loan EMI', 'calc.percentX': 'X (%)',
    'calc.percentY': 'Y (amount)', 'calc.price': 'Original price', 'calc.discountPct': 'Discount (%)', 'calc.principal': 'Principal',
    'calc.rate': 'Annual interest (%)', 'calc.tenure': 'Tenure', 'calc.tenureUnit': 'Tenure unit', 'calc.months': 'Months',
    'calc.years': 'Years', 'calc.result': 'Result', 'calc.finalPrice': 'Final price', 'calc.saved': 'Amount saved',
    'calc.monthlyEmi': 'Monthly EMI', 'calc.totalInterest': 'Total interest', 'calc.totalPayable': 'Total payable',
    'pwgen.title': 'Strong Password Generator', 'pwgen.desc': 'Cryptographically secure random passwords, generated on your device.',
    'pwgen.length': 'Length', 'pwgen.include': 'Include', 'pwgen.upper': 'Uppercase', 'pwgen.lower': 'Lowercase',
    'pwgen.numbers': 'Numbers', 'pwgen.symbols': 'Symbols', 'pwgen.generate': 'Generate', 'pwgen.copy': 'Copy',
    'pwgen.weak': 'Weak', 'pwgen.fair': 'Fair', 'pwgen.good': 'Good', 'pwgen.strong': 'Strong',
    'url.title': 'URL Encoder / Decoder & UTM Builder', 'url.desc': 'Clean up links, encode or decode them, and build a tracked UTM URL.',
    'url.encodeTab': 'Encode', 'url.decodeTab': 'Decode', 'url.utmTab': 'UTM Builder', 'url.input': 'URL to process',
    'url.website': 'Website URL', 'url.source': 'Source', 'url.medium': 'Medium', 'url.campaign': 'Campaign',
    'url.result': 'Result', 'url.apply': 'Apply', 'url.copy': 'Copy',
    'rec.title': 'Online Voice Recorder', 'rec.desc': 'Record your microphone locally with MediaRecorder. Nothing is uploaded.',
    'rec.idle': 'Idle', 'rec.recording': 'Recording', 'rec.paused': 'Paused', 'rec.stopped': 'Stopped',
    'rec.start': 'Start', 'rec.pause': 'Pause', 'rec.resume': 'Resume', 'rec.stop': 'Stop',
    'rec.denied': 'Microphone permission was denied. Allow it in your browser settings and try again.',
    'rec.unsupported': 'Audio recording is not supported in this browser.',
    'scr.title': 'Screen & Camera Recorder', 'scr.desc': 'Capture your desktop screen with optional audio, preview it, and save it locally.',
    'scr.withMic': 'Include microphone audio', 'scr.desktopOnly': 'Screen capture requires a desktop browser such as Chrome, Edge or Firefox.',
    'scr.idle': 'Idle', 'scr.start': 'Start capture', 'scr.download': 'Download video',
    'time.title': 'Stopwatch, Countdown & World Clock', 'time.desc': 'Three precise time tools with laps, Pomodoro presets and live global time.',
    'time.stopwatch': 'Stopwatch', 'time.countdown': 'Countdown Timer', 'time.start': 'Start', 'time.lap': 'Lap',
    'time.reset': 'Reset', 'time.worldClock': 'World Clock', 'time.done': 'Time is up!',
    'time.zUTC': 'UTC', 'time.zNY': 'New York', 'time.zLDN': 'London', 'time.zDXB': 'Dubai',
    'time.zRUH': 'Riyadh', 'time.zDEL': 'New Delhi', 'time.zKTM': 'Kathmandu', 'time.zTYO': 'Tokyo', 'wc.inputPlaceholder': 'Type or paste your text here...', 'wc.min': 'min', 'cc.inputPlaceholder': 'Paste text here...', 'diff.aPlaceholder': 'Original text...', 'diff.bPlaceholder': 'Modified text...', 'age.daysShort': 'd', 'url.inputPlaceholder': 'https://example.com/a b?x=1&y=2', 'url.decodePlaceholder': 'https%3A%2F%2Fexample.com%2Fa%20b', 'url.websitePlaceholder': 'https://example.com', 'url.sourcePlaceholder': 'google', 'url.mediumPlaceholder': 'cpc', 'url.campaignPlaceholder': 'summer_sale',
  },

  ur: {
    'find.imageTools': 'تصویری ٹولز', 'find.pdfTools': 'PDF ٹولز', 'find.textCalc': 'متن اور کیلکولیٹر', 'find.daily': 'روزمرہ ٹولز',
    'nav.wordCounter': 'لفظ شمار', 'nav.caseConverter': 'کیس بدلنے والا', 'nav.textDiff': 'متن موازنہ',
    'nav.ageDate': 'عمر / تاریخ', 'nav.units': 'یونٹ کنورٹر', 'nav.calc': 'کیلکولیٹر',
    'nav.password': 'پاس ورڈ', 'nav.urlTools': 'لنک / UTM', 'nav.voiceRec': 'آواز ریکارڈر',
    'nav.screenRec': 'اسکرین ریکارڈر', 'nav.time': 'وقت کے ٹولز',
    'wc.title': 'لفظ اور حروف شمار', 'wc.desc': 'ٹائپ کرتے ہی الفاظ، حروف، جملے، پیراگراف اور پڑھنے کا وقت فوری طور پر دکھائیں۔',
    'wc.input': 'آپ کا متن', 'wc.words': 'کل الفاظ', 'wc.charsSpaces': 'حروف (خالی جگہوں سمیت)',
    'wc.charsNoSpaces': 'حروف (بغیر خالی جگہ)', 'wc.sentences': 'جملے', 'wc.paragraphs': 'پیراگراف',
    'wc.reading': 'پڑھنے کا وقت', 'wc.copy': 'متن کاپی کریں',
    'cc.title': 'کیس کنورٹر اور متن صاف کرنا', 'cc.desc': 'ایک ٹیپ میں کیس بدلیں اور گندا متن صاف کریں۔ سب مقامی طور پر ہوتا ہے۔',
    'cc.input': 'متن', 'cc.upper': 'اوپری حروف', 'cc.lower': 'نچلے حروف', 'cc.titleCase': 'ٹائٹل کیس',
    'cc.sentence': 'جملے کی صورت', 'cc.spaces': 'اضافی خالی جگہ ہٹائیں', 'cc.dedupe': 'ڈپلیکیٹ لائنیں ہٹائیں',
    'cc.empty': 'خالی لائنیں ہٹائیں', 'cc.copy': 'نتیجہ کاپی کریں',
    'diff.title': 'متن کا فرق دیکھیں', 'diff.desc': 'دو متنوں کا موازنہ کریں اور بڑھے ہوئے یا ہٹائے گئے الفاظ سبز اور سرخ میں دیکھیں۔',
    'diff.original': 'اصل متن', 'diff.modified': 'ترمیم شدہ متن', 'diff.compare': 'موازنہ کریں', 'diff.swap': 'بدلیں',
    'diff.removed': 'ہٹایا گیا', 'diff.added': 'شامل کیا گیا', 'diff.none': 'کوئی فرق نہیں ملا۔',
    'age.title': 'عمر اور تاریخ کا فرق', 'age.desc': 'تاریخِ پیدائش سے درست عمر، یا دو تاریخوں کے درمیان مدت معلوم کریں۔',
    'age.mode': 'موڈ', 'age.modeAge': 'پیدائش سے عمر', 'age.modeRange': 'تاریخوں کا فرق', 'age.dob': 'تاریخِ پیدائش',
    'age.start': 'شروع کی تاریخ', 'age.end': 'آخری تاریخ', 'age.years': 'سال', 'age.months': 'مہینے', 'age.days': 'دن',
    'age.weeks': 'کل ہفتے', 'age.hours': 'کل گھنٹے', 'age.nextBirthday': 'اگلے سالگرہ تک دن', 'age.totalDays': 'کل دن',
    'unit.title': 'ہمہ مقصد یونٹ کنورٹر', 'unit.desc': 'لمبائی، وزن، درجہ حرارت اور ڈیجیٹل سٹوریج کی فوری تبدیلی۔',
    'unit.category': 'قسم', 'unit.length': 'لمبائی', 'unit.weight': 'وزن', 'unit.temp': 'درجہ حرارت', 'unit.storage': 'سٹوریج',
    'unit.value': 'قدر', 'unit.from': 'سے', 'unit.to': 'تک', 'unit.result': 'نتیجہ', 'unit.swap': 'یونٹ بدلیں', 'unit.copy': 'نتیجہ کاپی',
    'calc.title': 'فیصد، ڈسکاؤنٹ اور EMI کیلکولیٹر', 'calc.desc': 'تین تیز کیلکولیٹر ایک جگہ — نتائج ٹائپ کرتے ہی بدلتے رہتے ہیں۔',
    'calc.percentTab': 'فیصد', 'calc.discountTab': 'ڈسکاؤنٹ', 'calc.emiTab': 'قرضہ EMI', 'calc.percentX': 'X (%)',
    'calc.percentY': 'Y (رقم)', 'calc.price': 'اصل قیمت', 'calc.discountPct': 'ڈسکاؤنٹ (%)', 'calc.principal': 'اصل رقم',
    'calc.rate': 'سالانہ سود (%)', 'calc.tenure': 'مدت', 'calc.tenureUnit': 'مدت کی اکائی', 'calc.months': 'مہینے',
    'calc.years': 'سال', 'calc.result': 'نتیجہ', 'calc.finalPrice': 'حتمی قیمت', 'calc.saved': 'بچت',
    'calc.monthlyEmi': 'ماہانہ EMI', 'calc.totalInterest': 'کل سود', 'calc.totalPayable': 'کل قابلِادائیگی',
    'pwgen.title': 'مضبوط پاس ورڈ بنانے والا', 'pwgen.desc': 'آپ کے آلے پر محفوظ ترین بے ترتیب پاس ورڈ بنائیں۔',
    'pwgen.length': 'لمبائی', 'pwgen.include': 'شامل کریں', 'pwgen.upper': 'بڑے حروف', 'pwgen.lower': 'چھوٹے حروف',
    'pwgen.numbers': 'اعداد', 'pwgen.symbols': 'علامات', 'pwgen.generate': 'بنائیں', 'pwgen.copy': 'کاپی کریں',
    'pwgen.weak': 'کمزور', 'pwgen.fair': 'درمیانہ', 'pwgen.good': 'اچھا', 'pwgen.strong': 'بہت مضبوط',
    'url.title': 'لنک کوڈ اور UTM بنانے والا', 'url.desc': 'لنک صاف کریں، کوڈ/ڈی کوڈ کریں اور ٹریکنگ والا UTM لنک بنائیں۔',
    'url.encodeTab': 'کوڈ کریں', 'url.decodeTab': 'ڈی کوڈ کریں', 'url.utmTab': 'UTM.builder', 'url.input': 'لنک',
    'url.website': 'ویب سائٹ لنک', 'url.source': 'ماخذ', 'url.medium': 'ذریعہ', 'url.campaign': 'مہم',
    'url.result': 'نتیجہ', 'url.apply': 'لاگو کریں', 'url.copy': 'کاپی کریں',
    'rec.title': 'آن لائن آواز ریکارڈر', 'rec.desc': 'MediaRecorder سے مائیکروفون آواز مقامی طور پر ریکارڈ کریں۔ کچھ اپلوڈ نہیں ہوتا۔',
    'rec.idle': 'غیر فعّال', 'rec.recording': 'ریکارڈنگ', 'rec.paused': 'روکی گئی', 'rec.stopped': 'بند',
    'rec.start': 'شروع کریں', 'rec.pause': 'روکیں', 'rec.resume': 'دوبارہ چلائیں', 'rec.stop': 'بند کریں',
    'rec.denied': 'مائیکروفون کی اجازت نہیں ملی۔ براؤزر سیٹنگز میں اجازت دیں اور دوبارہ کوشش کریں۔',
    'rec.unsupported': 'اس براؤزر میں آڈیو ریکارڈنگ سپورٹ نہیں ہے۔',
    'scr.title': 'اسکرین اور کیمرہ ریکارڈر', 'scr.desc': 'ڈیسک ٹاپ اسکرین کو آواز کے ساتھ ریکارڈ کریں، دیکھیں اور مقامی طور پر محفوظ کریں۔',
    'scr.withMic': 'مائیکروفون آواز بھی شامل کریں', 'scr.desktopOnly': 'اسکرین ریکارڈنگ کے لیے ڈیسک ٹاپ براؤزر (Chrome، Edge یا Firefox) درکار ہے۔',
    'scr.idle': 'غیر فعّال', 'scr.start': 'ریکارڈنگ شروع کریں', 'scr.download': 'ویڈیو ڈاؤن لوڈ کریں',
    'time.title': 'اسٹاپ واچ، کاؤنٹ ڈاؤن اور ورلڈ کلاک', 'time.desc': 'لیپس، پومودورو پری سیٹ اور عالمی وقت کے ساتھ تین درست اوزار۔',
    'time.stopwatch': 'اسٹاپ واچ', 'time.countdown': 'کاؤنٹ ڈاؤن ٹائمر', 'time.start': 'شروع کریں', 'time.lap': 'لیپ',
    'time.reset': 'ری سیٹ', 'time.worldClock': 'ورلڈ کلاک', 'time.done': 'وقت ختم!',
    'time.zUTC': 'یو ٹی سی', 'time.zNY': 'نیویارک', 'time.zLDN': 'لندن', 'time.zDXB': 'دبئی',
    'time.zRUH': 'ریاض', 'time.zDEL': 'نئی دہلی', 'time.zKTM': 'کھٹمنڈو', 'time.zTYO': 'ٹوکیو', 'wc.inputPlaceholder': 'یہاں متن لکھیں یا پیسٹ کریں...', 'wc.min': 'منٹ', 'cc.inputPlaceholder': 'متن یہاں پیسٹ کریں...', 'diff.aPlaceholder': 'اصل متن...', 'diff.bPlaceholder': 'ترمیم شدہ متن...', 'age.daysShort': 'دن', 'url.inputPlaceholder': 'https://example.com/a b?x=1&y=2', 'url.decodePlaceholder': 'https%3A%2F%2Fexample.com%2Fa%20b', 'url.websitePlaceholder': 'https://example.com', 'url.sourcePlaceholder': 'google', 'url.mediumPlaceholder': 'cpc', 'url.campaignPlaceholder': 'summer_sale',
  },

  ar: {
    'find.imageTools': 'أدوات الصور', 'find.pdfTools': 'أدوات PDF', 'find.textCalc': 'نصوص وحاسبات', 'find.daily': 'أدوات يومية',
    'nav.wordCounter': 'عدّ الكلمات', 'nav.caseConverter': 'تحويل الحالة', 'nav.textDiff': 'مقارنة النصوص',
    'nav.ageDate': 'العمر والتواريخ', 'nav.units': 'تحويل الوحدات', 'nav.calc': 'الحاسبات',
    'nav.password': 'كلمة المرور', 'nav.urlTools': 'روابط UTM', 'nav.voiceRec': 'مسجّل الصوت',
    'nav.screenRec': 'مسجّل الشاشة', 'nav.time': 'أدوات الوقت',
    'wc.title': 'عدّ الكلمات والحروف', 'wc.desc': 'إحصاء مباشر للكلمات والحروف والجمل والفقرات ووقت القراءة أثناء الكتابة.',
    'wc.input': 'نصك', 'wc.words': 'إجمالي الكلمات', 'wc.charsSpaces': 'الحروف مع المسافات',
    'wc.charsNoSpaces': 'الحروف دون مسافات', 'wc.sentences': 'الجمل', 'wc.paragraphs': 'الفقرات',
    'wc.reading': 'وقت القراءة', 'wc.copy': 'نسخ النص',
    'cc.title': 'تحويل حالة النص وتنظيفه', 'cc.desc': 'غيّر الحالة ونظّف النص بضغطة واحدة. كل شيء محلي.',
    'cc.input': 'النص', 'cc.upper': 'أحرف كبيرة', 'cc.lower': 'أحرف صغيرة', 'cc.titleCase': 'حالة العناوين',
    'cc.sentence': 'حالة الجمل', 'cc.spaces': 'إزالة المسافات الزائدة', 'cc.dedupe': 'إزالة الأسطر المكررة',
    'cc.empty': 'إزالة الأسطر الفارغة', 'cc.copy': 'نسخ النتيجة',
    'diff.title': 'أداة مقارنة النصوص', 'diff.desc': 'قارن نصين واعرض الكلمات والأسطر المضافة أو المحذوفة بالأخضر والأحمر.',
    'diff.original': 'النص الأصلي', 'diff.modified': 'النص المعدّل', 'diff.compare': 'مقارنة', 'diff.swap': 'تبديل',
    'diff.removed': 'محذوف', 'diff.added': 'مضاف', 'diff.none': 'لا توجد فروق.',
    'age.title': 'حاسبة العمر والفرق بين التواريخ', 'age.desc': 'عمر دقيق من تاريخ الميلاد، أو مدة دقيقة بين تاريخين.',
    'age.mode': 'الوضع', 'age.modeAge': 'العمر من الميلاد', 'age.modeRange': 'فرق التواريخ', 'age.dob': 'تاريخ الميلاد',
    'age.start': 'تاريخ البدء', 'age.end': 'تاريخ الانتهاء', 'age.years': 'سنوات', 'age.months': 'أشهر', 'age.days': 'أيام',
    'age.weeks': 'إجمالي الأسابيع', 'age.hours': 'إجمالي الساعات', 'age.nextBirthday': 'أيام لعيد الميلاد القادم', 'age.totalDays': 'إجمالي الأيام',
    'unit.title': 'محوّل الوحدات الشامل', 'unit.desc': 'تحويل فوري للطول والوزن ودرجة الحرارة والتخزين الرقمي.',
    'unit.category': 'الفئة', 'unit.length': 'الطول', 'unit.weight': 'الوزن', 'unit.temp': 'الحرارة', 'unit.storage': 'التخزين',
    'unit.value': 'القيمة', 'unit.from': 'من', 'unit.to': 'إلى', 'unit.result': 'النتيجة', 'unit.swap': 'تبديل الوحدات', 'unit.copy': 'نسخ النتيجة',
    'calc.title': 'حاسبة النسبة والخصم والقسط', 'calc.desc': 'ثلاث حاسبات سريعة في مكان واحد — تتحدث النتيجة أثناء الكتابة.',
    'calc.percentTab': 'نسبة', 'calc.discountTab': 'خصم', 'calc.emiTab': 'قسط القرض', 'calc.percentX': 'X (%)',
    'calc.percentY': 'Y (المبلغ)', 'calc.price': 'السعر الأصلي', 'calc.discountPct': 'الخصم (%)', 'calc.principal': 'المبلغ الأساسي',
    'calc.rate': 'الفائدة السنوية (%)', 'calc.tenure': 'المدة', 'calc.tenureUnit': 'وحدة المدة', 'calc.months': 'أشهر',
    'calc.years': 'سنوات', 'calc.result': 'النتيجة', 'calc.finalPrice': 'السعر النهائي', 'calc.saved': 'المبلغ الموفر',
    'calc.monthlyEmi': 'القسط الشهري', 'calc.totalInterest': 'إجمالي الفائدة', 'calc.totalPayable': 'إجمالي المستحق',
    'pwgen.title': 'مولّد كلمات مرور قوية', 'pwgen.desc': 'كلمات مرور عشوائية آمنة تُولَّد على جهازك.',
    'pwgen.length': 'الطول', 'pwgen.include': 'تضمين', 'pwgen.upper': 'أحرف كبيرة', 'pwgen.lower': 'أحرف صغيرة',
    'pwgen.numbers': 'أرقام', 'pwgen.symbols': 'رموز', 'pwgen.generate': 'توليد', 'pwgen.copy': 'نسخ',
    'pwgen.weak': 'ضعيفة', 'pwgen.fair': 'متوسطة', 'pwgen.good': 'جيدة', 'pwgen.strong': 'قوية جداً',
    'url.title': 'ترميز/fك ترميز الروابط وبناء UTM', 'url.desc': 'نظّف الروابط وشفّرها أو فكّها، وابنِ رابط تتبّع UTM.',
    'url.encodeTab': 'ترميز', 'url.decodeTab': 'فك ترميز', 'url.utmTab': 'بناء UTM', 'url.input': 'الرابط',
    'url.website': 'رابط الموقع', 'url.source': 'المصدر', 'url.medium': 'الوسيط', 'url.campaign': 'الحملة',
    'url.result': 'النتيجة', 'url.apply': 'تطبيق', 'url.copy': 'نسخ',
    'rec.title': 'مسجّل الصوت', 'rec.desc': 'سجّل ميكروفونك محلياً باستخدام MediaRecorder. لا يُرفع أي شيء.',
    'rec.idle': 'خامل', 'rec.recording': 'جارٍ التسجيل', 'rec.paused': 'متوقف مؤقتاً', 'rec.stopped': 'توقف',
    'rec.start': 'بدء', 'rec.pause': 'إيقاف مؤقت', 'rec.resume': 'متابعة', 'rec.stop': 'إيقاف',
    'rec.denied': 'تم رفض إذن الميكروفون. اسمح به في إعدادات المتصفح وحاول مرة أخرى.',
    'rec.unsupported': 'تسجيل الصوت غير مدعوم في هذا المتصفح.',
    'scr.title': 'مسجّل الشاشة والكاميرا', 'scr.desc': 'سجّل شاشة سطح المكتب مع صوت اختياري،عاينها واحفظها محلياً.',
    'scr.withMic': 'تضمين صوت الميكروفون', 'scr.desktopOnly': 'تسجيل الشاشة يتطلب متصفح مكتب مثل Chrome أو Edge أو Firefox.',
    'scr.idle': 'خامل', 'scr.start': 'بدء التسجيل', 'scr.download': 'تنزيل الفيديو',
    'time.title': 'ساعة توقيت وعدّ تنازلي وساعة عالمية', 'time.desc': 'ثلاث أدوات دقيقة مع لفات وإعدادات بومودورو ووقت عالمي مباشر.',
    'time.stopwatch': 'ساعة التوقيت', 'time.countdown': 'العدّ التنازلي', 'time.start': 'بدء', 'time.lap': 'لفة',
    'time.reset': 'إعادة ضبط', 'time.worldClock': 'الساعة العالمية', 'time.done': 'انتهى الوقت!',
    'time.zUTC': 'UTC', 'time.zNY': 'نيويورك', 'time.zLDN': 'لندن', 'time.zDXB': 'دبي',
    'time.zRUH': 'الرياض', 'time.zDEL': 'نيودلهي', 'time.zKTM': 'كاتماندو', 'time.zTYO': 'طوكيو', 'wc.inputPlaceholder': 'اكتب أو الصق النص هنا...', 'wc.min': 'دقيقة', 'cc.inputPlaceholder': 'الصق النص هنا...', 'diff.aPlaceholder': 'النص الأصلي...', 'diff.bPlaceholder': 'النص المعدّل...', 'age.daysShort': 'ي', 'url.inputPlaceholder': 'https://example.com/a b?x=1&y=2', 'url.decodePlaceholder': 'https%3A%2F%2Fexample.com%2Fa%20b', 'url.websitePlaceholder': 'https://example.com', 'url.sourcePlaceholder': 'google', 'url.mediumPlaceholder': 'cpc', 'url.campaignPlaceholder': 'summer_sale',
  },

  hi: {
    'find.imageTools': 'इमेज टूल्स', 'find.pdfTools': 'PDF टूल्स', 'find.textCalc': 'टेक्स्ट और कैलकुलेटर', 'find.daily': 'रोज़मर्रा के टूल्स',
    'nav.wordCounter': 'वर्ड काउंटर', 'nav.caseConverter': 'केस कन्वर्टर', 'nav.textDiff': 'टेक्स्ट डिफ',
    'nav.ageDate': 'आयु / तारीख', 'nav.units': 'यूनिट कन्वर्टर', 'nav.calc': 'कैलकुलेटर',
    'nav.password': 'पासवर्ड', 'nav.urlTools': 'लिंक / UTM', 'nav.voiceRec': 'वॉइस रिकॉर्डर',
    'nav.screenRec': 'स्क्रीन रिकॉर्डर', 'nav.time': 'समय टूल्स',
    'wc.title': 'शब्द और अक्षर गणक', 'wc.desc': 'टाइप करते ही शब्द, अक्षर, वाक्य, पैराग्राफ और पढ़ने का समय तुरंत दिखें।',
    'wc.input': 'आपका टेक्स्ट', 'wc.words': 'कुल शब्द', 'wc.charsSpaces': 'अक्षर (स्पेस सहित)',
    'wc.charsNoSpaces': 'अक्षर (बिना स्पेस)', 'wc.sentences': 'वाक्य', 'wc.paragraphs': 'पैराग्राफ',
    'wc.reading': 'पढ़ने का समय', 'wc.copy': 'टेक्स्ट कॉपी',
    'cc.title': 'केस कन्वर्टर और टेक्स्ट क्लीनर', 'cc.desc': 'एक टैप में केस बदलें और गंदा टेक्स्ट साफ़ करें। सब locally होता है।',
    'cc.input': 'टेक्स्ट', 'cc.upper': 'अपरकेस', 'cc.lower': 'लोअरकेस', 'cc.titleCase': 'टाइटल केस',
    'cc.sentence': 'वाक्य केस', 'cc.spaces': 'अतिरिक्त स्पेस हटाएँ', 'cc.dedupe': 'डुप्लिकेट लाइनें हटाएँ',
    'cc.empty': 'खाली लाइनें हटाएँ', 'cc.copy': 'परिणाम कॉपी',
    'diff.title': 'टेक्स्ट डिफ चेकर', 'diff.desc': 'दो टेक्स्ट की तुलना करें और बदले/हटाए शब्द हरे और लाल में देखें।',
    'diff.original': 'मूल टेक्स्ट', 'diff.modified': 'संशोधित टेक्स्ट', 'diff.compare': 'तुलना करें', 'diff.swap': 'बदलें',
    'diff.removed': 'हटाया गया', 'diff.added': 'जोड़ा गया', 'diff.none': 'कोई अंतर नहीं मिला।',
    'age.title': 'आयु और तारीख अंतर कैलकुलेटर', 'age.desc': 'जन्म तारीख से सटीक उम्र, या दो तारीखों के बीच अवधि जानें।',
    'age.mode': 'मोड', 'age.modeAge': 'जन्म से उम्र', 'age.modeRange': 'तारीख अंतर', 'age.dob': 'जन्म तारीख',
    'age.start': 'शुरू की तारीख', 'age.end': 'अंतिम तारीख', 'age.years': 'वर्ष', 'age.months': 'महीने', 'age.days': 'दिन',
    'age.weeks': 'कुल सप्ताह', 'age.hours': 'कुल घंटे', 'age.nextBirthday': 'अगले जन्मदिन तक दिन', 'age.totalDays': 'कुल दिन',
    'unit.title': 'ऑल-इन-वन यूनिट कन्वर्टर', 'unit.desc': 'लंबाई, वज़न, तापमान और डिजिटल स्टोरेज की तुरंत तब्दली।',
    'unit.category': 'श्रेणी', 'unit.length': 'लंबाई', 'unit.weight': 'वज़न', 'unit.temp': 'तापमान', 'unit.storage': 'स्टोरेज',
    'unit.value': 'मान', 'unit.from': 'से', 'unit.to': 'तक', 'unit.result': 'परिणाम', 'unit.swap': 'यूनिट बदलें', 'unit.copy': 'परिणाम कॉपी',
    'calc.title': 'प्रतिशत, छूट और EMI कैलकुलेटर', 'calc.desc': 'तीन त्वरित कैलकुलेटर एक जगह — टाइप करते ही परिणाम बदलता है।',
    'calc.percentTab': 'प्रतिशत', 'calc.discountTab': 'छूट', 'calc.emiTab': 'लोन EMI', 'calc.percentX': 'X (%)',
    'calc.percentY': 'Y (राशि)', 'calc.price': 'मूल कीमत', 'calc.discountPct': 'छूट (%)', 'calc.principal': 'मूलधन',
    'calc.rate': 'वार्षिक ब्याज (%)', 'calc.tenure': 'अवधि', 'calc.tenureUnit': 'अवधि इकाई', 'calc.months': 'महीने',
    'calc.years': 'वर्ष', 'calc.result': 'परिणाम', 'calc.finalPrice': 'अंतिम कीमत', 'calc.saved': 'बचत',
    'calc.monthlyEmi': 'मासिक EMI', 'calc.totalInterest': 'कुल ब्याज', 'calc.totalPayable': 'कुल देय',
    'pwgen.title': 'मज़बूत पासवर्ड जेनरेटर', 'pwgen.desc': 'आपके डिवाइस पर सुरक्षित यादृच्छिक पासवर्ड बनाएँ।',
    'pwgen.length': 'लंबाई', 'pwgen.include': 'शामिल करें', 'pwgen.upper': 'अपरकेस', 'pwgen.lower': 'लोअरकेस',
    'pwgen.numbers': 'अंक', 'pwgen.symbols': 'प्रतीक', 'pwgen.generate': 'बनाएँ', 'pwgen.copy': 'कॉपी',
    'pwgen.weak': 'कमज़ोर', 'pwgen.fair': 'सामान्य', 'pwgen.good': 'अच्छा', 'pwgen.strong': 'बहुत मज़बूत',
    'url.title': 'URL एन्कोडर और UTM बिल्डर', 'url.desc': 'लिंक साफ़ करें, एन्कोड/डिकोड करें और ट्रैकिंग वाला UTM लिंक बनाएँ।',
    'url.encodeTab': 'एन्कोड', 'url.decodeTab': 'डिकोड', 'url.utmTab': 'UTM बिल्डर', 'url.input': 'लिंक',
    'url.website': 'वेबसाइट URL', 'url.source': 'स्रोत', 'url.medium': 'माध्यम', 'url.campaign': 'अभियान',
    'url.result': 'परिणाम', 'url.apply': 'लागू करें', 'url.copy': 'कॉपी',
    'rec.title': 'ऑनलाइन वॉइस रिकॉर्डर', 'rec.desc': 'MediaRecorder से माइक की आवाज़ locally रिकॉर्ड करें। कुछ अपलोड नहीं होता।',
    'rec.idle': 'निष्क्रिय', 'rec.recording': 'रिकॉर्डिंग', 'rec.paused': 'रुकी हुई', 'rec.stopped': 'बंद',
    'rec.start': 'शुरू करें', 'rec.pause': 'रोकें', 'rec.resume': 'फिर चलाएँ', 'rec.stop': 'बंद करें',
    'rec.denied': 'माइक की अनुमति नहीं मिली। ब्राउज़र सेटिंग्स में अनुमति दें और फिर कोशिश करें।',
    'rec.unsupported': 'इस ब्राउज़र में ऑडियो रिकॉर्डिंग समर्थित नहीं है।',
    'scr.title': 'स्क्रीन और कैमरा रिकॉर्डर', 'scr.desc': 'डेस्कटॉप स्क्रीन को वैकल्पिक ऑडियो के साथ रिकॉर्ड करें, देखें और locally सहेजें।',
    'scr.withMic': 'माइक की आवाज़ भी शामिल करें', 'scr.desktopOnly': 'स्क्रीन रिकॉर्डिंग के लिए डेस्कटॉप ब्राउज़र (Chrome, Edge या Firefox) चाहिए।',
    'scr.idle': 'निष्क्रिय', 'scr.start': 'रिकॉर्डिंग शुरू', 'scr.download': 'वीडियो डाउनलोड',
    'time.title': 'स्टॉपवॉच, काउंटडाउन और वर्ल्ड क्लॉक', 'time.desc': 'लैप्स, पोमोडोरो प्रीसेट और लाइव वैश्विक समय के साथ तीन सटीक टूल्स।',
    'time.stopwatch': 'स्टॉपवॉच', 'time.countdown': 'काउंटडाउन टाइमर', 'time.start': 'शुरू', 'time.lap': 'लैप',
    'time.reset': 'रीसेट', 'time.worldClock': 'वर्ल्ड क्लॉक', 'time.done': 'समय खत्म!',
    'time.zUTC': 'UTC', 'time.zNY': 'न्यूयॉर्क', 'time.zLDN': 'लंदन', 'time.zDXB': 'दुबई',
    'time.zRUH': 'रियाद', 'time.zDEL': 'नई दिल्ली', 'time.zKTM': 'काठमांडू', 'time.zTYO': 'टोक्यो', 'wc.inputPlaceholder': 'यहाँ टाइप या पेस्ट करें...', 'wc.min': 'मिनट', 'cc.inputPlaceholder': 'टेक्स्ट यहाँ पेस्ट करें...', 'diff.aPlaceholder': 'मूल टेक्स्ट...', 'diff.bPlaceholder': 'संशोधित टेक्स्ट...', 'age.daysShort': 'दिन', 'url.inputPlaceholder': 'https://example.com/a b?x=1&y=2', 'url.decodePlaceholder': 'https%3A%2F%2Fexample.com%2Fa%20b', 'url.websitePlaceholder': 'https://example.com', 'url.sourcePlaceholder': 'google', 'url.mediumPlaceholder': 'cpc', 'url.campaignPlaceholder': 'summer_sale',
  },
};

Object.keys(DAILY_I18N).forEach((lang) => { if (I18N[lang]) Object.assign(I18N[lang], DAILY_I18N[lang]); });

/* Unit labels per language (symbols stay LTR-friendly). */
const UNIT_LABELS = {
  en: { m: 'm (meter)', km: 'km', cm: 'cm', ft: 'ft', in: 'in', mi: 'mile', kg: 'kg', g: 'g', lb: 'lb', oz: 'oz', t: 'ton', C: '°C', F: '°F', K: 'K', KB: 'KB', MB: 'MB', GB: 'GB', TB: 'TB' },
  ur: { m: 'میٹر (m)', km: 'کلومیٹر (km)', cm: 'سینٹی میٹر (cm)', ft: 'فٹ (ft)', in: 'انچ (in)', mi: 'میل (mi)', kg: 'کلوگرام (kg)', g: 'گرام (g)', lb: 'پاؤنڈ (lb)', oz: 'اونس (oz)', t: 'ٹن (t)', C: 'سلسیئس (°C)', F: 'فارن ہائیٹ (°F)', K: 'کیلون (K)', KB: 'KB', MB: 'MB', GB: 'GB', TB: 'TB' },
  ar: { m: 'م (m)', km: 'كم (km)', cm: 'سم (cm)', ft: 'قدم (ft)', in: 'بوصة (in)', mi: 'ميل (mi)', kg: 'كجم (kg)', g: 'غ (g)', lb: 'رطل (lb)', oz: 'أوقية (oz)', t: 'طن (t)', C: 'مئوي (°C)', F: 'فهرنهايت (°F)', K: 'كلفن (K)', KB: 'KB', MB: 'MB', GB: 'GB', TB: 'TB' },
  hi: { m: 'मीटर (m)', km: 'किमी', cm: 'सेमी', ft: 'फुट', in: 'इंच', mi: 'मील', kg: 'किग्रा', g: 'ग्राम', lb: 'पाउंड', oz: 'औंस', t: 'टन', C: 'सेल्सियस (°C)', F: 'फ़ारेनहाइट (°F)', K: 'केल्विन (K)', KB: 'KB', MB: 'MB', GB: 'GB', TB: 'TB' },
};

const UNIT_DEFS = {
  length: { units: ['m', 'km', 'cm', 'ft', 'in', 'mi'], f: { m: 1, km: 1000, cm: 0.01, ft: 0.3048, in: 0.0254, mi: 1609.344 } },
  weight: { units: ['kg', 'g', 'lb', 'oz', 't'], f: { kg: 1, g: 0.001, lb: 0.45359237, oz: 0.0283495231, t: 1000 } },
  temp: { units: ['C', 'F', 'K'], f: {} },
  storage: { units: ['KB', 'MB', 'GB', 'TB'], f: { KB: 1, MB: 1024, GB: 1024 ** 2, TB: 1024 ** 3 } },
};

/* Lightweight tool object: no file queue needed, but participates in routing/i18n. */
function dailyTool(id) {
  const root = document.getElementById('panel-' + id);
  const o = {
    cfg: { id }, root,
    opt(n) { return root.querySelector('[data-opt="' + n + '"]'); },
    val(n) { const e = this.opt(n); return e ? (e.type === 'checkbox' ? e.checked : e.value) : ''; },
    segValue(n) { const s = root.querySelector('[data-seg="' + n + '"]'); const b = s && s.querySelector('.seg-btn.active'); return b ? b.dataset.value : ''; },
    renderList() {}, renderOutput() {}, updateButtons() {}, addFiles() {},
  };
  // Daily tools don't use ToolApp.bind(), so wire segmented tabs, field
  // visibility and slider labels here (same behaviour as the core tools).
  o.root.querySelectorAll('[data-seg]').forEach((seg) => {
    // Capture phase so the active class is updated before each tool's own
    // button-level listener reads segValue() and recomputes its result.
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('.seg-btn');
      if (!b) return;
      seg.querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
      const active = new Set([...o.root.querySelectorAll('[data-seg] .seg-btn.active')].map((x) => x.dataset.value));
      o.root.querySelectorAll('[data-show]').forEach((el) => { el.hidden = !active.has(el.dataset.show); });
    }, true);
  });
  o.root.querySelectorAll('input[type=range]').forEach((r) => {
    const label = o.root.querySelector('[data-val="' + r.dataset.opt + '"]');
    const update = () => { if (label) label.textContent = r.value + (r.dataset.opt === 'pwLen' ? '' : '%'); };
    r.addEventListener('input', update); update();
  });
  tools.push(o);
  return o;
}
const dSet = (o, key, value) => { const el = o.root.querySelector('[data-' + key + ']'); if (el) el.textContent = value; };
const dNum = (n) => Number.isFinite(n) ? parseFloat(n.toFixed(4)).toLocaleString(undefined, { maximumFractionDigits: 4 }) : '—';

/* ------------------------- 1. WORD COUNTER -------------------------------- */
function setupWordCounter(o) {
  const ta = o.opt('wcText');
  const calc = () => {
    const s = ta.value;
    const words = (s.match(/\S+/g) || []).length;
    const sentences = (s.match(/[.!?]+(?:\s|$)/g) || []).length || (s.trim() ? 1 : 0);
    const paragraphs = s.split(/\n\s*\n/).filter((p) => p.trim()).length;
    const mins = words / 200;
    dSet(o, 'wc="words"', String(words));
    dSet(o, 'wc="charsSpaces"', String(s.length));
    dSet(o, 'wc="charsNoSpaces"', String(s.replace(/\s/g, '').length));
    dSet(o, 'wc="sentences"', String(sentences));
    dSet(o, 'wc="paragraphs"', String(paragraphs));
    dSet(o, 'wc="reading"', !s.trim() ? '0 ' + t('wc.min') : (mins < 1 ? '< 1 ' + t('wc.min') : Math.ceil(mins) + ' ' + t('wc.min')));
  };
  ta.addEventListener('input', calc);
  o.root.querySelector('[data-wc-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(ta.value)) ? 'ok' : 'err'));
  o.root.querySelector('[data-wc-clear]').addEventListener('click', () => { ta.value = ''; calc(); });
  calc();
}

/* ------------------------- 2. CASE CONVERTER ------------------------------ */
function setupCaseConverter(o) {
  const ta = o.opt('ccText');
  o.root.querySelectorAll('[data-cc]').forEach((b) => b.addEventListener('click', () => {
    let v = ta.value;
    switch (b.dataset.cc) {
      case 'upper': v = v.toUpperCase(); break;
      case 'lower': v = v.toLowerCase(); break;
      case 'title': v = v.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()); break;
      case 'sentence': {
        v = v.toLowerCase();
        try { v = v.replace(/(^\s*\p{L}|[.!?।؟]\s+\p{L})/gu, (c) => c.toUpperCase()); }
        catch (e) { v = v.replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase()); }
        break;
      }
      case 'spaces': v = v.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim(); break;
      case 'dedupe': {
        const seen = new Set();
        v = v.split('\n').filter((line) => { const k = line.trim(); if (!k) return true; if (seen.has(k)) return false; seen.add(k); return true; }).join('\n');
        break;
      }
      case 'empty': v = v.split('\n').filter((line) => line.trim()).join('\n'); break;
    }
    ta.value = v;
  }));
  o.root.querySelector('[data-cc-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(ta.value)) ? 'ok' : 'err'));
  o.root.querySelector('[data-cc-clear]').addEventListener('click', () => { ta.value = ''; });
}

/* ------------------------- 3. TEXT DIFF ----------------------------------- */
function dDiffOps(a, b) {
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ops = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { ops.push({ t: 'same', v: a[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { ops.push({ t: 'del', v: a[i++] }); }
    else { ops.push({ t: 'add', v: b[j++] }); }
  }
  while (i < n) ops.push({ t: 'del', v: a[i++] });
  while (j < m) ops.push({ t: 'add', v: b[j++] });
  return ops;
}
function setupTextDiff(o) {
  const a = o.opt('diffA'), b = o.opt('diffB');
  const out = o.root.querySelector('[data-diff-out]');
  const removed = o.root.querySelector('[data-diff-removed]');
  const added = o.root.querySelector('[data-diff-added]');
  const run = () => {
    const ops = dDiffOps(a.value.split(/\s+/).filter(Boolean), b.value.split(/\s+/).filter(Boolean));
    const rem = ops.filter((x) => x.t === 'del').map((x) => '<span class="del">' + esc(x.v) + '</span>');
    const add = ops.filter((x) => x.t === 'add').map((x) => '<span class="add">' + esc(x.v) + '</span>');
    removed.innerHTML = rem.length ? rem.join(' ') : '<span class="diff-none">' + esc(t('diff.none')) + '</span>';
    added.innerHTML = add.length ? add.join(' ') : '<span class="diff-none">' + esc(t('diff.none')) + '</span>';
    out.hidden = false;
  };
  o.root.querySelector('[data-diff-run]').addEventListener('click', run);
  o.root.querySelector('[data-diff-swap]').addEventListener('click', () => { const v = a.value; a.value = b.value; b.value = v; });
  o.root.querySelector('[data-diff-clear]').addEventListener('click', () => { a.value = ''; b.value = ''; out.hidden = true; });
}

/* ------------------------- 4. AGE / DATE ---------------------------------- */
function dExactDiff(from, to) {
  let y = to.getFullYear() - from.getFullYear(), m = to.getMonth() - from.getMonth(), dd = to.getDate() - from.getDate();
  if (dd < 0) { m--; dd += new Date(to.getFullYear(), to.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  return { y, m, dd };
}
function setupAgeDate(o) {
  const calc = () => {
    if (o.segValue('ageMode') === 'age') {
      const v = o.val('dob'); if (!v) return;
      const dob = new Date(v + 'T00:00:00');
      const asOf = o.val('ageAsOf') ? new Date(o.val('ageAsOf') + 'T00:00:00') : new Date();
      const now = asOf;
      if (isNaN(dob) || dob > now) return;
      const { y, m, dd } = dExactDiff(dob, now);
      const ms = now - dob;
      let bday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
      if (bday < new Date(now.getFullYear(), now.getMonth(), now.getDate())) bday = new Date(now.getFullYear() + 1, dob.getMonth(), dob.getDate());
      dSet(o, 'age="years"', String(y)); dSet(o, 'age="months"', String(m)); dSet(o, 'age="days"', String(dd));
      dSet(o, 'age="weeks"', String(Math.floor(ms / 604800000)));
      dSet(o, 'age="hours"', String(Math.floor(ms / 3600000)));
      dSet(o, 'age="next"', String(Math.ceil((bday - now) / 86400000)));
      dSet(o, 'age="totalDays"', String(Math.floor(ms / 86400000)));
      dSet(o, 'age="admission"', y >= 6 ? 'Class 1 ready (6+)' : y >= 3 ? 'Nursery ready (3+)' : 'Below 3 years');
    } else {
      const s = o.val('startDate'), e = o.val('endDate'); if (!s || !e) return;
      const a = new Date(s + 'T00:00:00'), b = new Date(e + 'T00:00:00');
      if (isNaN(a) || isNaN(b)) return;
      const { y, m, dd } = dExactDiff(a, b);
      dSet(o, 'range="days"', String(Math.round((b - a) / 86400000)));
      dSet(o, 'range="weeks"', String(Math.floor((b - a) / 604800000)));
      dSet(o, 'range="months"', String(y * 12 + m + ' + ' + dd + ' ' + t('age.daysShort')));
    }
  };
  [o.opt('dob'), o.opt('ageAsOf'), o.opt('startDate'), o.opt('endDate')].forEach((el) => el.addEventListener('input', calc));
  o.root.querySelectorAll('[data-seg="ageMode"] .seg-btn').forEach((b) => b.addEventListener('click', calc));
  calc();
}

/* ------------------------- 5. UNIT CONVERTER ------------------------------ */
function dConvertUnit(value, from, to, cat) {
  if (cat === 'temp') {
    let c;
    if (from === 'C') c = value; else if (from === 'F') c = (value - 32) * 5 / 9; else c = value - 273.15;
    if (to === 'C') return c; if (to === 'F') return c * 9 / 5 + 32; return c + 273.15;
  }
  const f = UNIT_DEFS[cat].f;
  return value * f[from] / f[to];
}
function setupUnitConverter(o) {
  const from = o.opt('unitFrom'), to = o.opt('unitTo'), value = o.opt('unitValue');
  const populate = () => {
    const cat = o.segValue('unitCat') || 'length';
    const labels = UNIT_LABELS[currentLang] || UNIT_LABELS.en;
    [from, to].forEach((sel, idx) => {
      sel.innerHTML = '';
      UNIT_DEFS[cat].units.forEach((u) => {
        const opt = document.createElement('option');
        opt.value = u; opt.textContent = labels[u] || u;
        sel.appendChild(opt);
      });
      sel.value = UNIT_DEFS[cat].units[idx === 0 ? 0 : 1];
    });
    calc();
  };
  const calc = () => {
    const cat = o.segValue('unitCat') || 'length';
    const result = dConvertUnit(+value.value || 0, from.value, to.value, cat);
    dSet(o, 'unit-result', dNum(result));
  };
  o.root.querySelectorAll('[data-seg="unitCat"] .seg-btn').forEach((b) => b.addEventListener('click', populate));
  [from, to, value].forEach((el) => el.addEventListener('input', calc));
  value.addEventListener('change', calc);
  o.root.querySelector('[data-unit-swap]').addEventListener('click', () => { const v = from.value; from.value = to.value; to.value = v; calc(); });
  o.root.querySelector('[data-unit-copy]').addEventListener('click', async () => {
    const txt = o.root.querySelector('[data-unit-result]').textContent;
    toast(t('toast.done'), (await exCopy(txt)) ? 'ok' : 'err');
  });
  o.renderList = populate; // re-render option labels when language changes
  populate();
}

/* ------------------------- 6. PERCENT / DISCOUNT / EMI --------------------- */
function setupCalc(o) {
  const calc = () => {
    const mode = o.segValue('calcMode');
    if (mode === 'percent') {
      dSet(o, 'calc="pResult"', dNum((+o.val('pX') || 0) / 100 * (+o.val('pY') || 0)));
    } else if (mode === 'discount') {
      const price = +o.val('dPrice') || 0, saved = price * (+o.val('dPct') || 0) / 100;
      dSet(o, 'calc="dFinal"', dNum(price - saved)); dSet(o, 'calc="dSaved"', dNum(saved));
    } else {
      const P = +o.val('eP') || 0, R = +o.val('eR') || 0;
      let n = +o.val('eT') || 0; if (o.val('eTU') === 'years') n *= 12;
      const r = R / 1200;
      const emi = n <= 0 ? 0 : (r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
      dSet(o, 'calc="eEmi"', dNum(emi)); dSet(o, 'calc="eInterest"', dNum(emi * n - P)); dSet(o, 'calc="eTotal"', dNum(emi * n));
    }
  };
  o.root.querySelectorAll('input, select').forEach((el) => { el.addEventListener('input', calc); el.addEventListener('change', calc); });
  o.root.querySelectorAll('[data-seg="calcMode"] .seg-btn').forEach((b) => b.addEventListener('click', calc));
  calc();
}

/* ------------------------- 7. PASSWORD GENERATOR -------------------------- */
function setupPassword(o) {
  const out = o.opt('pwOut') || o.root.querySelector('[data-pw-out]');
  const bar = o.root.querySelector('[data-pw-bar]'), label = o.root.querySelector('[data-pw-strength]');
  const gen = () => {
    const len = Math.max(8, Math.min(32, +o.val('pwLen') || 16));
    const sets = [];
    if (o.val('pwUpper')) sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
    if (o.val('pwLower')) sets.push('abcdefghijkmnopqrstuvwxyz');
    if (o.val('pwNum')) sets.push('23456789');
    if (o.val('pwSym')) sets.push('!@#$%^&*()-_=+[]{}?');
    if (!sets.length) sets.push('abcdefghijklmnopqrstuvwxyz');
    const chars = sets.join('');
    const pick = (s) => s[Math.floor(Math.random() * s.length)];
    const arr = sets.map(pick); // guarantee at least one from every chosen set
    while (arr.length < len) arr.push(pick(chars));
    const rand = new Uint32Array(arr.length);
    (window.crypto || window.msCrypto).getRandomValues(rand);
    for (let i = arr.length - 1; i > 0; i--) { const j = rand[i] % (i + 1); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    const value = arr.join('');
    out.value = value;
    const variety = (o.val('pwUpper') ? 1 : 0) + (o.val('pwLower') ? 1 : 0) + (o.val('pwNum') ? 1 : 0) + (o.val('pwSym') ? 1 : 0);
    const score = Math.min(100, Math.round((len / 32) * 55 + (variety / 4) * 45));
    bar.style.width = score + '%';
    const key = score < 40 ? 'pwgen.weak' : score < 60 ? 'pwgen.fair' : score < 80 ? 'pwgen.good' : 'pwgen.strong';
    bar.style.background = score < 40 ? 'var(--danger)' : score < 60 ? 'var(--warn)' : 'var(--success)';
    label.textContent = t(key); label.style.color = bar.style.background;
  };
  o.opt('pwLen').addEventListener('input', gen);
  o.root.querySelectorAll('[data-opt^="pw"]').forEach((el) => { if (el.type === 'checkbox') el.addEventListener('change', gen); });
  o.root.querySelector('[data-pw-gen]').addEventListener('click', gen);
  o.root.querySelector('[data-pw-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(out.value)) ? 'ok' : 'err'));
  gen();
}

/* ------------------------- 8. URL / UTM ----------------------------------- */
function setupUrl(o) {
  const out = o.root.querySelector('[data-url-out]');
  const apply = () => {
    const mode = o.segValue('urlMode');
    try {
      if (mode === 'utm') {
        const base = o.val('utmUrl').trim();
        if (!base) { out.value = ''; return; }
        const u = new URL(/^https?:\/\//i.test(base) ? base : 'https://' + base);
        const params = { utm_source: o.val('utmSource'), utm_medium: o.val('utmMedium'), utm_campaign: o.val('utmCampaign') };
        Object.keys(params).forEach((k) => { if (params[k]) u.searchParams.set(k, params[k]); });
        out.value = u.toString();
      } else if (mode === 'decode') {
        out.value = decodeURI(o.val('urlDecodeInput'));
      } else {
        out.value = encodeURI(o.val('urlInput').trim());
      }
    } catch (e) { toast(t('error.generic') + ': ' + e.message, 'err'); }
  };
  o.root.querySelectorAll('input, textarea').forEach((el) => el.addEventListener('input', apply));
  o.root.querySelectorAll('[data-seg="urlMode"] .seg-btn').forEach((b) => b.addEventListener('click', apply));
  o.root.querySelector('[data-url-run]').addEventListener('click', apply);
  o.root.querySelector('[data-url-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(out.value)) ? 'ok' : 'err'));
  o.root.querySelector('[data-url-clear]').addEventListener('click', () => {
    o.root.querySelectorAll('input, textarea').forEach((el) => { el.value = ''; }); out.value = '';
  });
}

/* ------------------------- 9. VOICE RECORDER ------------------------------ */
function dFormatTime(ms) {
  const s = Math.floor(ms / 1000);
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}
function dEncodeWav(buffer) {
  const ch = buffer.numberOfChannels, len = buffer.length, rate = buffer.sampleRate;
  const ab = new ArrayBuffer(44 + len * ch * 2), v = new DataView(ab);
  const ws = (off, str) => { for (let i = 0; i < str.length; i++) v.setUint8(off + i, str.charCodeAt(i)); };
  ws(0, 'RIFF'); v.setUint32(4, 36 + len * ch * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * ch * 2, true);
  v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true);
  ws(36, 'data'); v.setUint32(40, len * ch * 2, true);
  let off = 44;
  for (let i = 0; i < len; i++) for (let c = 0; c < ch; c++) {
    const s = Math.max(-1, Math.min(1, buffer.getChannelData(c)[i]));
    v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true); off += 2;
  }
  return new Blob([ab], { type: 'audio/wav' });
}
function setupVoiceRecorder(o) {
  const timer = o.root.querySelector('[data-rec-timer]'), status = o.root.querySelector('[data-rec-status]');
  const audio = o.root.querySelector('[data-rec-audio]'), downloads = o.root.querySelector('[data-rec-downloads]');
  const bPause = o.root.querySelector('[data-rec-pause]'), bResume = o.root.querySelector('[data-resume]'), bStop = o.root.querySelector('[data-rec-stop]');
  let rec = null, chunks = [], stream = null, tick = null, started = 0, accumulated = 0, blob = null, wav = null;

  const setStatus = (k) => { status.textContent = t(k); };
  const startTimer = () => { started = Date.now(); tick = setInterval(() => { timer.textContent = dFormatTime(accumulated + Date.now() - started); }, 200); };
  const stopTimer = () => { accumulated += Date.now() - started; clearInterval(tick); tick = null; };

  o.root.querySelector('[data-rec-start]').addEventListener('click', async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { setStatus('rec.unsupported'); return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { setStatus('rec.denied'); toast(t('rec.denied'), 'err'); return; }
    chunks = []; blob = null; wav = null; accumulated = 0;
    rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = async () => {
      stopTimer();
      blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      audio.src = URL.createObjectURL(blob); audio.hidden = false;
      downloads.hidden = false;
      setStatus('rec.stopped');
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
        wav = dEncodeWav(decoded); ctx.close();
      } catch (e) { wav = null; }
      if (stream) stream.getTracks().forEach((tr) => tr.stop());
      bPause.disabled = bResume.disabled = bStop.disabled = true;
    };
    rec.start(); startTimer(); setStatus('rec.recording');
    bPause.disabled = false; bStop.disabled = false; bResume.disabled = true;
  });
  bPause.addEventListener('click', () => { if (rec && rec.state === 'recording') { rec.pause(); stopTimer(); setStatus('rec.paused'); bPause.disabled = true; bResume.disabled = false; } });
  bResume.addEventListener('click', () => { if (rec && rec.state === 'paused') { rec.resume(); startTimer(); setStatus('rec.recording'); bPause.disabled = false; bResume.disabled = true; } });
  bStop.addEventListener('click', () => { if (rec && rec.state !== 'inactive') rec.stop(); });
  downloads.querySelectorAll('[data-rec-dl]').forEach((b) => b.addEventListener('click', () => {
    if (!blob) return;
    if (b.dataset.recDl === 'webm') downloadBlob(blob, 'recording.webm');
    else if (wav) downloadBlob(wav, 'recording.wav');
    else toast(t('rec.unsupported'), 'err');
  }));
}

/* ------------------------- 10. SCREEN RECORDER ---------------------------- */
function setupScreenRecorder(o) {
  const timer = o.root.querySelector('[data-scr-timer]'), status = o.root.querySelector('[data-scr-status]');
  const video = o.root.querySelector('[data-scr-preview]'), downloads = o.root.querySelector('[data-scr-downloads]');
  const notice = o.root.querySelector('[data-scr-notice]'), bStop = o.root.querySelector('[data-scr-stop]');
  const supported = !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia && window.MediaRecorder);
  if (!supported) notice.hidden = false;
  let rec = null, chunks = [], stream = null, tick = null, started = 0, blob = null;

  o.root.querySelector('[data-scr-start]').addEventListener('click', async () => {
    if (!supported) { notice.hidden = false; return; }
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: true, audio: o.val('scrMic') ? true : false,
      });
    } catch (e) { toast(t('scr.desktopOnly'), 'err'); return; }
    chunks = []; blob = null;
    rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      clearInterval(tick);
      blob = new Blob(chunks, { type: rec.mimeType || 'video/webm' });
      video.src = URL.createObjectURL(blob); video.hidden = false;
      downloads.hidden = false; status.textContent = t('rec.stopped');
      if (stream) stream.getTracks().forEach((tr) => tr.stop());
      bStop.disabled = true;
    };
    stream.getVideoTracks().forEach((tr) => tr.addEventListener('ended', () => { if (rec && rec.state !== 'inactive') rec.stop(); }));
    rec.start(); started = Date.now();
    tick = setInterval(() => { timer.textContent = dFormatTime(Date.now() - started); }, 200);
    status.textContent = t('rec.recording'); bStop.disabled = false;
  });
  bStop.addEventListener('click', () => { if (rec && rec.state !== 'inactive') rec.stop(); });
  downloads.querySelector('[data-scr-dl]').addEventListener('click', () => { if (blob) downloadBlob(blob, 'screen-recording.webm'); });
}

/* ------------------------- 11. TIME TOOLS --------------------------------- */
function chime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx(), osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine'; osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.55);
  } catch (e) { /* audio optional */ }
}
function setupTimeTools(o) {
  // Stopwatch
  const swTime = o.root.querySelector('[data-sw-time]'), laps = o.root.querySelector('[data-sw-laps]');
  const swLap = o.root.querySelector('[data-sw-lap]');
  let swStart = 0, swAcc = 0, swTick = null, swRunning = false;
  const swRender = () => {
    const ms = swAcc + (swRunning ? Date.now() - swStart : 0);
    const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60, cs = Math.floor(ms / 10) % 100;
    swTime.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + '.' + String(cs).padStart(2, '0');
  };
  o.root.querySelector('[data-sw-start]').addEventListener('click', () => {
    if (swRunning) { swAcc += Date.now() - swStart; clearInterval(swTick); swRunning = false; }
    else { swStart = Date.now(); swTick = setInterval(swRender, 33); swRunning = true; }
    swLap.disabled = !swRunning;
    o.root.querySelector('[data-sw-start] span').textContent = t(swRunning ? 'rec.pause' : 'time.start');
    swRender();
  });
  swLap.addEventListener('click', () => { const li = document.createElement('li'); li.textContent = t('time.lap') + ' ' + (laps.children.length + 1) + ' — ' + swTime.textContent; laps.appendChild(li); });
  o.root.querySelector('[data-sw-reset]').addEventListener('click', () => {
    clearInterval(swTick); swRunning = false; swAcc = 0; swTime.textContent = '00:00.00'; laps.innerHTML = ''; swLap.disabled = true;
    o.root.querySelector('[data-sw-start] span').textContent = t('time.start');
  });

  // Countdown
  const cdTime = o.root.querySelector('[data-cd-time]');
  const cdPause = o.root.querySelector('[data-cd-pause]');
  let cdRemaining = 300, cdTick = null, cdEnd = 0;
  const cdRender = () => { cdTime.textContent = String(Math.floor(cdRemaining / 60)).padStart(2, '0') + ':' + String(cdRemaining % 60).padStart(2, '0'); };
  const cdStop = () => { clearInterval(cdTick); cdTick = null; cdPause.disabled = true; };
  o.root.querySelectorAll('[data-cd-preset]').forEach((b) => b.addEventListener('click', () => {
    cdStop(); cdRemaining = +b.dataset.cdPreset * 60; cdRender();
  }));
  o.root.querySelector('[data-cd-start]').addEventListener('click', () => {
    cdStop(); cdEnd = Date.now() + cdRemaining * 1000; cdPause.disabled = false;
    cdTick = setInterval(() => {
      cdRemaining = Math.max(0, Math.ceil((cdEnd - Date.now()) / 1000)); cdRender();
      if (cdRemaining <= 0) { cdStop(); chime(); toast(t('time.done'), 'ok'); }
    }, 250);
  });
  cdPause.addEventListener('click', () => { cdStop(); cdRemaining = Math.max(0, Math.ceil((cdEnd - Date.now()) / 1000)); cdRender(); });
  o.root.querySelector('[data-cd-reset]').addEventListener('click', () => { cdStop(); cdRemaining = 300; cdRender(); });
  cdRender();

  // World clock
  const zones = [
    ['time.zUTC', 'UTC'], ['time.zNY', 'America/New_York'], ['time.zLDN', 'Europe/London'],
    ['time.zDXB', 'Asia/Dubai'], ['time.zRUH', 'Asia/Riyadh'], ['time.zDEL', 'Asia/Kolkata'],
    ['time.zKTM', 'Asia/Kathmandu'], ['time.zTYO', 'Asia/Tokyo'],
  ];
  const grid = o.root.querySelector('[data-world-grid]');
  const locale = { en: 'en-GB', ur: 'ur-PK', ar: 'ar-SA', hi: 'hi-IN' }[currentLang] || 'en-GB';
  grid.innerHTML = zones.map(([key, tz]) => '<div class="world-item"><span>' + esc(t(key)) + '</span><strong data-tz="' + tz + '">—</strong></div>').join('');
  const tickWorld = () => {
    if (o.root.hidden || document.hidden) return; // no work while off-screen
    zones.forEach(([, tz]) => {
      const el = grid.querySelector('[data-tz="' + tz + '"]');
      if (el) { try { el.textContent = new Intl.DateTimeFormat(locale, { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()); } catch (e) { el.textContent = '—'; } }
    });
    o.root.querySelector('[data-world-updated]').textContent = new Date().toLocaleTimeString(locale);
  };
  tickWorld(); setInterval(tickWorld, 1000);
  document.addEventListener('pf:toolshown', (e) => { if (!e.detail || e.detail.id === 'time-tools') tickWorld(); });
}

/* ============================== INIT ====================================== */
function initDailyTools() {
  setupWordCounter(dailyTool('word-counter'));
  setupCaseConverter(dailyTool('case-converter'));
  setupTextDiff(dailyTool('text-diff'));
  setupAgeDate(dailyTool('age-date'));
  setupUnitConverter(dailyTool('unit-converter'));
  setupCalc(dailyTool('percent-calculator'));
  setupPassword(dailyTool('password-generator'));
  setupUrl(dailyTool('url-encoder'));
  setupVoiceRecorder(dailyTool('voice-recorder'));
  setupScreenRecorder(dailyTool('screen-recorder'));
  setupTimeTools(dailyTool('time-tools'));
}
