/* ============================================================================
   FreeToolsPro — tools-form.js
   16 form/document/business/creator/calculator tools (new + upgrades).
   Native APIs only: Canvas, pdf-lib (already loaded), Intl.
   ============================================================================ */
'use strict';

const FORM_I18N = {
  en: {
    'ep.title': 'Exam Photo & Signature Resizer', 'ep.desc': 'Exact KB photo and signature for any exam form.',
    'ep.preset': 'Preset', 'ep.targetKb': 'Target size (KB)', 'ep.width': 'Width (px)', 'ep.height': 'Height (px)',
    'ep.before': 'Before', 'ep.after': 'After', 'ep.generate': 'Resize Photo', 'ep.tooBig': 'Could not reach target size.',
    'pnd.title': 'Photo + Name & Date Maker', 'pnd.desc': 'Add a crisp white strip with name and date under any photo.',
    'pnd.name': 'Name', 'pnd.date': 'Date of photo', 'pnd.size': 'Font size', 'pnd.generate': 'Make Photo',
    'bd.title': 'Biodata Maker', 'bd.desc': 'Marriage or job biodata with live preview and PDF download.',
    'bd.type': 'Type', 'bd.marriage': 'Marriage', 'bd.job': 'Job', 'bd.template': 'Template', 'bd.name': 'Full name',
    'bd.dob': 'Date of birth', 'bd.height': 'Height', 'bd.edu': 'Education', 'bd.work': 'Occupation',
    'bd.family': 'Family', 'bd.contact': 'Contact', 'bd.photo': 'Photo (optional)', 'bd.pdf': 'Download PDF',
    'ag.title': 'Application & Rent Agreement', 'ag.desc': 'Ready templates in English, Hindi and Urdu with PDF.',
    'ag.template': 'Template', 'ag.lang': 'Language', 'ag.leave': 'Leave Application', 'ag.bank': 'Bank Application',
    'ag.rent': 'Rent Agreement', 'ag.name': 'Name', 'ag.to': 'To', 'ag.subject': 'Subject', 'ag.body': 'Details',
    'ag.date': 'Date', 'ag.place': 'Place', 'ag.rentAmount': 'Monthly rent', 'ag.landlord': 'Landlord',
    'ag.tenant': 'Tenant', 'ag.pdf': 'Download PDF', 'ag.print': 'Print / Open PDF',
    'la.title': 'Local Land Area Converter', 'la.desc': 'Bigha, Katha, Dhur, Ropani, Aana, decimal, sqft, acre and more.',
    'la.region': 'Region', 'la.value': 'Value', 'la.from': 'From', 'la.to': 'To',
    'cn.title': 'Construction Material Calculator', 'cn.desc': 'Estimate bricks, cement, sand, aggregate and steel with a budget.',
    'cn.length': 'Length (ft)', 'cn.width': 'Width (ft)', 'cn.height': 'Wall height (ft)',
    'cn.bricks': 'Bricks', 'cn.cement': 'Cement bags', 'cn.sand': 'Sand (CFT)', 'cn.agg': 'Aggregate (CFT)',
    'cn.steel': 'Steel (kg)', 'cn.budget': 'Budget estimator', 'cn.rate': 'Rate',
    'gc.title': 'Gold Price & Making Charge', 'gc.desc': 'Itemized final price with purity, making charge and GST.',
    'gc.purity': 'Purity', 'gc.rate': 'Gold rate', 'gc.per10g': 'per 10g', 'gc.perTola': 'per Tola',
    'gc.weight': 'Weight', 'gc.gram': 'gram', 'gc.tola': 'tola', 'gc.making': 'Making charge', 'gc.makingType': 'Charge type',
    'gc.percent': '% of gold', 'gc.flat': 'Flat', 'gc.gst': 'GST / Tax (%)', 'gc.goldValue': 'Gold value',
    'gc.makingValue': 'Making', 'gc.taxValue': 'GST', 'gc.total': 'Final price',
    'rz.title': 'Reels / Shorts Safe-Zone Checker', 'rz.desc': 'See where Instagram Reels and YouTube Shorts UI hides your text.',
    'rz.platform': 'Platform', 'rz.reels': 'Reels', 'rz.shorts': 'Shorts', 'rz.overlay': 'Overlay',
    'rz.captions': 'Captions zone', 'rz.ui': 'Buttons / text', 'rz.safe': 'Safe area', 'rz.generate': 'Check Safe Zones',
    'cv.title': 'AD / BS / Hijri Date Converter', 'cv.desc': 'Convert between Gregorian, Nepali Bikram Sambat and Islamic Hijri.',
    'cv.ad': 'AD (Gregorian)', 'cv.bs': 'BS (Bikram Sambat)', 'cv.hijri': 'Hijri (Islamic)',
    'cv.today': 'Today', 'cv.convert': 'Convert date', 'cv.year': 'Year', 'cv.month': 'Month', 'cv.day': 'Day',
  },
  hi: {
    'ep.title': 'एग्जाम फोटो और सिग्नेचर रीसाइज़र', 'ep.desc': 'किसी भी परीक्षा फॉर्म के लिए सटीक KB फोटो और हस्ताक्षर।',
    'ep.preset': 'प्रीसेट', 'ep.targetKb': 'लक्ष्य आकार (KB)', 'ep.width': 'चौड़ाई (px)', 'ep.height': 'ऊँचाई (px)',
    'ep.before': 'पहले', 'ep.after': 'बाद', 'ep.generate': 'फोटो रीसाइज़ करें', 'ep.tooBig': 'लक्ष्य आकार तक नहीं पहुँच सका।',
    'pnd.title': 'फोटो + नाम और तारीख मेकर', 'pnd.desc': 'किसी भी फोटो के नीचे नाम और तारीख के साथ सफ़ेद पट्टी जोड़ें।',
    'pnd.name': 'नाम', 'pnd.date': 'फोटो की तारीख', 'pnd.size': 'फ़ॉन्ट आकार', 'pnd.generate': 'फोटो बनाएँ',
    'bd.title': 'बायोडाटा मेकर', 'bd.desc': 'शादी या नौकरी का बायोडाटा लाइव प्रीव्यू और PDF के साथ।',
    'bd.type': 'प्रकार', 'bd.marriage': 'शादी', 'bd.job': 'नौकरी', 'bd.template': 'टेम्पलेट', 'bd.name': 'पूरा नाम',
    'bd.dob': 'जन्म तिथि', 'bd.height': 'लंबाई', 'bd.edu': 'शिक्षा', 'bd.work': 'व्यवसाय',
    'bd.family': 'परिवार', 'bd.contact': 'संपर्क', 'bd.photo': 'फोटो (वैकल्पिक)', 'bd.pdf': 'PDF डाउनलोड करें',
    'ag.title': 'आवेदन और रेंट एग्रीमेंट', 'ag.desc': 'अंग्रेज़ी, हिंदी और उर्दू में तैयार टेम्पलेट PDF के साथ।',
    'ag.template': 'टेम्पलेट', 'ag.lang': 'भाषा', 'ag.leave': 'अवकाश आवेदन', 'ag.bank': 'बैंक आवेदन',
    'ag.rent': 'किरायानामा', 'ag.name': 'नाम', 'ag.to': 'किसे', 'ag.subject': 'विषय', 'ag.body': 'विवरण',
    'ag.date': 'तारीख', 'ag.place': 'स्थान', 'ag.rentAmount': 'मासिक किराया', 'ag.landlord': 'मकान मालिक',
    'ag.tenant': 'किरायेदार', 'ag.pdf': 'PDF डाउनलोड करें', 'ag.print': 'प्रिंट / PDF खोलें',
    'la.title': 'स्थानीय भूमि क्षेत्र कनवर्टर', 'la.desc': 'बीघा, कट्ठा, धुर, रोपनी, आना, डिसमिल, वर्गफुट, एकड़ और अधिक।',
    'la.region': 'क्षेत्र', 'la.value': 'मान', 'la.from': 'से', 'la.to': 'में',
    'cn.title': 'निर्माण सामग्री कैलकुलेटर', 'cn.desc': 'ईंटें, सीमेंट, रेत, गिट्टी और स्टील का अनुमान बजट के साथ।',
    'cn.length': 'लंबाई (फीट)', 'cn.width': 'चौड़ाई (फीट)', 'cn.height': 'दीवार की ऊँचाई (फीट)',
    'cn.bricks': 'ईंटें', 'cn.cement': 'सीमेंट बैग', 'cn.sand': 'रेत (CFT)', 'cn.agg': 'गिट्टी (CFT)',
    'cn.steel': 'स्टील (kg)', 'cn.budget': 'बजट अनुमान', 'cn.rate': 'दर',
    'gc.title': 'सोने का भाव और मेकिंग चार्ज', 'gc.desc': 'प्योरिटी, मेकिंग चार्ज और GST के साथ पूरा हिसाब।',
    'gc.purity': 'प्योरिटी', 'gc.rate': 'सोने का भाव', 'gc.per10g': 'प्रति 10g', 'gc.perTola': 'प्रति तोला',
    'gc.weight': 'वज़न', 'gc.gram': 'ग्राम', 'gc.tola': 'तोला', 'gc.making': 'मेकिंग चार्ज', 'gc.makingType': 'चार्ज प्रकार',
    'gc.percent': 'सोने का %', 'gc.flat': 'फ्लैट', 'gc.gst': 'GST / टैक्स (%)', 'gc.goldValue': 'सोने का मूल्य',
    'gc.makingValue': 'मेकिंग', 'gc.taxValue': 'GST', 'gc.total': 'अंतिम कीमत',
    'rz.title': 'रील्स / शॉर्ट्स सेफ-ज़ोन चेकर', 'rz.desc': 'देखें Instagram Reels और YouTube Shorts का UI आपके टेक्स्ट को कहाँ छिपाता है।',
    'rz.platform': 'प्लेटफ़ॉर्म', 'rz.reels': 'रील्स', 'rz.shorts': 'शॉर्ट्स', 'rz.overlay': 'ओवरले',
    'rz.captions': 'कैप्शन ज़ोन', 'rz.ui': 'बटन / टेक्स्ट', 'rz.safe': 'सेफ एरिया', 'rz.generate': 'सेफ ज़ोन जाँचें',
    'cv.title': 'AD / BS / हिजरी तारीख कनवर्टर', 'cv.desc': 'ग्रेगोरियन, नेपाली बिक्रम संबत और इस्लामी हिजरी के बीच बदलें।',
    'cv.ad': 'AD (ग्रेगोरियन)', 'cv.bs': 'BS (बिक्रम संबत)', 'cv.hijri': 'हिजरी (इस्लामी)',
    'cv.today': 'आज', 'cv.convert': 'तारीख बदलें', 'cv.year': 'वर्ष', 'cv.month': 'महीना', 'cv.day': 'दिन',
  },
  ur: {
    'ep.title': 'امتحان فوٹو اور دستخط ری سائزر', 'ep.desc': 'کسی بھی امتحان فارم کے لیے بالکل درست KB فوٹو اور دستخط۔',
    'ep.preset': 'پری سیٹ', 'ep.targetKb': 'ہدف سائز (KB)', 'ep.width': 'چوڑائی (px)', 'ep.height': 'اونچائی (px)',
    'ep.before': 'پہلے', 'ep.after': 'بعد', 'ep.generate': 'فوٹو ری سائز کریں', 'ep.tooBig': 'ہدف سائز تک نہیں پہنچ سکا۔',
    'pnd.title': 'فوٹو + نام اور تاریخ میکر', 'pnd.desc': 'کسی بھی فوٹو کے نیچے نام اور تاریخ کے ساتھ سفید پٹی لگائیں۔',
    'pnd.name': 'نام', 'pnd.date': 'فوٹو کی تاریخ', 'pnd.size': 'فونٹ سائز', 'pnd.generate': 'فوٹو بنائیں',
    'bd.title': 'بایوڈیٹا میکر', 'bd.desc': 'شادی یا نوکری کا بایوڈیٹا لائیو پیش نظارہ اور PDF کے ساتھ۔',
    'bd.type': 'قسم', 'bd.marriage': 'شادی', 'bd.job': 'نوکری', 'bd.template': 'ٹیمپلیٹ', 'bd.name': 'پورا نام',
    'bd.dob': 'تاریخ پیدائش', 'bd.height': 'قد', 'bd.edu': 'تعلیم', 'bd.work': 'پیشہ',
    'bd.family': 'خاندان', 'bd.contact': 'رابطہ', 'bd.photo': 'فوٹو (اختیاری)', 'bd.pdf': 'PDF ڈاؤن لوڈ کریں',
    'ag.title': 'درخواست اور کرایہ نامہ', 'ag.desc': 'انگریزی، ہندی اور اردو میں تیار ٹیمپلیٹ PDF کے ساتھ۔',
    'ag.template': 'ٹیمپلیٹ', 'ag.lang': 'زبان', 'ag.leave': 'چھٹی کی درخواست', 'ag.bank': 'بینک درخواست',
    'ag.rent': 'کرایہ نامہ', 'ag.name': 'نام', 'ag.to': 'بنام', 'ag.subject': 'موضوع', 'ag.body': 'تفصیل',
    'ag.date': 'تاریخ', 'ag.place': 'مقام', 'ag.rentAmount': 'ماہانہ کرایہ', 'ag.landlord': 'مالک مکان',
    'ag.tenant': 'کرایہ دار', 'ag.pdf': 'PDF ڈاؤن لوڈ کریں', 'ag.print': 'پرنٹ / PDF کھولیں',
    'la.title': 'مقامی زمین رقبہ کنورٹر', 'la.desc': 'بیگھا، کٹھا، دھور، روپنی، آنہ، ڈیسمل، مربع فٹ، ایکڑ اور مزید۔',
    'la.region': 'علاقہ', 'la.value': 'مقدار', 'la.from': 'سے', 'la.to': 'میں',
    'cn.title': 'تعمیراتی سامان کیلکولیٹر', 'cn.desc': 'اینٹیں، سیمنٹ، ریت، گٹی اور سٹیل کا اندازہ بجٹ کے ساتھ۔',
    'cn.length': 'لمبائی (فٹ)', 'cn.width': 'چوڑائی (فٹ)', 'cn.height': 'دیوار کی اونچائی (فٹ)',
    'cn.bricks': 'اینٹیں', 'cn.cement': 'سیمنٹ بیگ', 'cn.sand': 'ریت (CFT)', 'cn.agg': 'گٹی (CFT)',
    'cn.steel': 'سٹیل (kg)', 'cn.budget': 'بجٹ اندازہ', 'cn.rate': 'ریٹ',
    'gc.title': 'سونے کا بھاؤ اور بنوائی', 'gc.desc': 'خالص پن، بنوائی اور GST کے ساتھ مکمل حساب۔',
    'gc.purity': 'خالص پن', 'gc.rate': 'سونے کا بھاؤ', 'gc.per10g': 'فی 10g', 'gc.perTola': 'فی تولہ',
    'gc.weight': 'وزن', 'gc.gram': 'گرام', 'gc.tola': 'تولہ', 'gc.making': 'بنوائی', 'gc.makingType': 'چارج کی قسم',
    'gc.percent': 'سونے کا %', 'gc.flat': 'فلیٹ', 'gc.gst': 'GST / ٹیکس (%)', 'gc.goldValue': 'سونے کی قیمت',
    'gc.makingValue': 'بنوائی', 'gc.taxValue': 'GST', 'gc.total': 'حتمی قیمت',
    'rz.title': 'ریلز / شارٹس سیف زون چیکر', 'rz.desc': 'دیکھیں Instagram Reels اور YouTube Shorts کا UI آپ کا متن کہاں چھپاتا ہے۔',
    'rz.platform': 'پلیٹ فارم', 'rz.reels': 'ریلز', 'rz.shorts': 'شارٹس', 'rz.overlay': 'اوورلے',
    'rz.captions': 'کیپشن زون', 'rz.ui': 'بٹن / متن', 'rz.safe': 'محفوظ حصہ', 'rz.generate': 'سیف زون جانیں',
    'cv.title': 'AD / BS / ہجری تاریخ کنورٹر', 'cv.desc': 'گریگورین، نیپالی بکرم سمبت اور اسلامی ہجری کے درمیان بدلیں۔',
    'cv.ad': 'AD (گریگورین)', 'cv.bs': 'BS (بکرم سمبت)', 'cv.hijri': 'ہجری (اسلامی)',
    'cv.today': 'آج', 'cv.convert': 'تاریخ بدلیں', 'cv.year': 'سال', 'cv.month': 'مہینہ', 'cv.day': 'دن',
  },
  ar: {
    'ep.title': 'مُصغِّر صور الامتحان والتوقيع', 'ep.desc': 'حجم KB دقيق للصور والتوقيعات لأي نموذج امتحان.',
    'ep.preset': 'إعداد مسبق', 'ep.targetKb': 'الحجم المستهدف (KB)', 'ep.width': 'العرض (px)', 'ep.height': 'الارتفاع (px)',
    'ep.before': 'قبل', 'ep.after': 'بعد', 'ep.generate': 'تصغير الصورة', 'ep.tooBig': 'تعذر الوصول للحجم المستهدف.',
    'pnd.title': 'صانع الصورة + الاسم والتاريخ', 'pnd.desc': 'أضف شريطاً أبيض باسمك وتاريخ الصورة أسفل أي صورة.',
    'pnd.name': 'الاسم', 'pnd.date': 'تاريخ الصورة', 'pnd.size': 'حجم الخط', 'pnd.generate': 'إنشاء الصورة',
    'bd.title': 'صانع السيرة الذاتية (بایوڈیٹا)', 'bd.desc': 'بایوڈیٹا للزواج أو العمل مع معاينة حية وتنزيل PDF.',
    'bd.type': 'النوع', 'bd.marriage': 'زواج', 'bd.job': 'عمل', 'bd.template': 'القالب', 'bd.name': 'الاسم الكامل',
    'bd.dob': 'تاريخ الميلاد', 'bd.height': 'الطول', 'bd.edu': 'التعليم', 'bd.work': 'المهنة',
    'bd.family': 'العائلة', 'bd.contact': 'الاتصال', 'bd.photo': 'صورة (اختياري)', 'bd.pdf': 'تنزيل PDF',
    'ag.title': 'الطلب وعقد الإيجار', 'ag.desc': 'قوالب جاهزة بالعربية والهندية والأردية مع PDF.',
    'ag.template': 'القالب', 'ag.lang': 'اللغة', 'ag.leave': 'طلب إجازة', 'ag.bank': 'طلب بنكي',
    'ag.rent': 'عقد إيجار', 'ag.name': 'الاسم', 'ag.to': 'إلى', 'ag.subject': 'الموضوع', 'ag.body': 'التفاصيل',
    'ag.date': 'التاريخ', 'ag.place': 'المكان', 'ag.rentAmount': 'الإيجار الشهري', 'ag.landlord': 'المالك',
    'ag.tenant': 'المستأجر', 'ag.pdf': 'تنزيل PDF', 'ag.print': 'طباعة / فتح PDF',
    'la.title': 'محول مساحات الأرض المحلية', 'la.desc': 'بيغا، كاثا، دور، روباني، آنة، دسمل، قدم مربع، فدان والمزيد.',
    'la.region': 'المنطقة', 'la.value': 'القيمة', 'la.from': 'من', 'la.to': 'إلى',
    'cn.title': 'حاسبة مواد البناء', 'cn.desc': 'تقدير الطوب والأسمنت والرمل والحصى والحديد مع الميزانية.',
    'cn.length': 'الطول (قدم)', 'cn.width': 'العرض (قدم)', 'cn.height': 'ارتفاع الجدار (قدم)',
    'cn.bricks': 'الطوب', 'cn.cement': 'أكياس الأسمنت', 'cn.sand': 'الرمل (CFT)', 'cn.agg': 'الحصى (CFT)',
    'cn.steel': 'الحديد (kg)', 'cn.budget': 'تقدير الميزانية', 'cn.rate': 'السعر',
    'gc.title': 'سعر الذهب وأجرة الصناعة', 'gc.desc': 'السعر النهائي مفصل حسب العيار وأجرة الصناعة والضريبة.',
    'gc.purity': 'العيار', 'gc.rate': 'سعر الذهب', 'gc.per10g': 'لكل 10g', 'gc.perTola': 'لكل تولة',
    'gc.weight': 'الوزن', 'gc.gram': 'غرام', 'gc.tola': 'تولة', 'gc.making': 'أجرة الصناعة', 'gc.makingType': 'نوع الأجرة',
    'gc.percent': '٪ من الذهب', 'gc.flat': 'ثابت', 'gc.gst': 'الضريبة (%)', 'gc.goldValue': 'قيمة الذهب',
    'gc.makingValue': 'الأجرة', 'gc.taxValue': 'الضريبة', 'gc.total': 'السعر النهائي',
    'rz.title': 'فاحص المنطقة الآمنة للريلز/شورتس', 'rz.desc': 'اعرف أين يخفي واجهة Instagram Reels وYouTube Shorts نصك.',
    'rz.platform': 'المنصة', 'rz.reels': 'ريلز', 'rz.shorts': 'شورتس', 'rz.overlay': 'الطبقة',
    'rz.captions': 'منطقة التسميات', 'rz.ui': 'الأزرار / النص', 'rz.safe': 'المنطقة الآمنة', 'rz.generate': 'افحص المناطق',
    'cv.title': 'محول التواريخ AD / BS / هجري', 'cv.desc': 'تحويل بين الميلادي والنپالي بيكرام سامبات والهجري الإسلامي.',
    'cv.ad': 'AD (ميلادي)', 'cv.bs': 'BS (بيكرام سامبات)', 'cv.hijri': 'هجري (إسلامي)',
    'cv.today': 'اليوم', 'cv.convert': 'تحويل التاريخ', 'cv.year': 'سنة', 'cv.month': 'شهر', 'cv.day': 'يوم',
  },
};
Object.keys(FORM_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], FORM_I18N[l]); });

const fSet = (o, key, value) => { const el = o.root.querySelector('[data-' + key + ']'); if (el) el.textContent = value; };
const fNum = (n) => Number.isFinite(n) ? n.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '—';
const fKb = (bytes) => (bytes / 1024).toFixed(1) + ' KB';

/* ------------------- 1. EXAM PHOTO & SIGNATURE RESIZER -------------------- */
function setupExamPhoto(o) {
  const canvas = o.root.querySelector('[data-ep-canvas]');
  const preview = o.root.querySelector('[data-ep-preview]');
  const dl = o.root.querySelector('[data-ep-dl]');
  let img = null, resultBlob = null;
  const PRESETS = {
    passport: { w: 413, h: 531, kb: 50 },
    govt: { w: 200, h: 230, kb: 50 },
    signature: { w: 140, h: 60, kb: 20 },
    custom: null,
  };
  const applyPreset = () => {
    const p = PRESETS[o.segValue('epPreset')];
    if (!p) return;
    o.opt('epWidth').value = p.w; o.opt('epHeight').value = p.h; o.opt('epTargetKb').value = p.kb;
  };
  o.root.querySelectorAll('[data-seg="epPreset"] .seg-btn').forEach((b) => b.addEventListener('click', applyPreset));
  const compressToKb = async (w, h, targetKb) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    drawCover(ctx, img, 0, 0, w, h);
    const target = targetKb * 1024;
    let lo = 0.05, hi = 0.95, best = null;
    for (let i = 0; i < 8; i++) {
      const q = (lo + hi) / 2;
      const blob = await new Promise((res) => c.toBlob(res, 'image/jpeg', q));
      if (blob.size <= target) { best = blob; lo = q; } else { hi = q; }
    }
    return best || await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.05));
  };
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); item.status = 'done'; await render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const render = async () => {
    if (!img) return;
    const w = Math.max(20, +o.val('epWidth') || 413), h = Math.max(20, +o.val('epHeight') || 531);
    const kb = Math.max(5, +o.val('epTargetKb') || 50);
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    drawCover(ctx, img, 0, 0, w, h);
    resultBlob = await compressToKb(w, h, kb);
    const before = o.items[0] ? o.items[0].file.size : 0;
    fSet(o, 'ep="before"', fKb(before));
    fSet(o, 'ep="after"', fKb(resultBlob.size));
    preview.hidden = false; dl.hidden = false;
  };
  o.process = async () => { await render(); return []; };
  ['epWidth', 'epHeight', 'epTargetKb'].forEach((k) => o.opt(k) && o.opt(k).addEventListener('input', render));
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; resultBlob = null; preview.hidden = true; dl.hidden = true; baseClear(); };
  dl.addEventListener('click', () => { if (resultBlob) downloadBlob(resultBlob, 'exam-photo.jpg'); });
}

/* ------------------- 2. PHOTO + NAME & DATE MAKER ------------------------- */
function setupPhotoNameDate(o) {
  const canvas = o.root.querySelector('[data-pnd-canvas]');
  const preview = o.root.querySelector('[data-pnd-preview]');
  const dl = o.root.querySelector('[data-pnd-dl]');
  let img = null;
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); item.status = 'done'; render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const render = () => {
    if (!img) return;
    const W = img.naturalWidth;
    const size = Math.max(12, +o.val('pndSize') || 40);
    const strip = Math.round(size * 3.2);
    canvas.width = W; canvas.height = img.naturalHeight + strip;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, img.naturalHeight, W, strip);
    ctx.fillStyle = '#000000'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '700 ' + size + 'px Inter, "Noto Nastaliq Urdu", "Noto Sans Devanagari", sans-serif';
    const name = o.val('pndName') || '';
    const date = o.val('pndDate') || '';
    const cy = img.naturalHeight + strip / 2;
    ctx.fillText(name, W / 2, date ? cy - size * 0.6 : cy);
    if (date) { ctx.font = '500 ' + Math.round(size * 0.75) + 'px Inter, sans-serif'; ctx.fillText(date, W / 2, cy + size * 0.65); }
    preview.hidden = false; dl.hidden = false;
  };
  o.process = async () => { render(); return []; };
  ['pndName', 'pndDate', 'pndSize'].forEach((k) => o.opt(k) && o.opt(k).addEventListener('input', render));
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; preview.hidden = true; dl.hidden = true; baseClear(); };
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/jpeg', 0.95)), 'photo-name-date.jpg'));
}

/* --------------------- 3. BIODATA MAKER (marriage/job) -------------------- */
async function setupBiodata(o) {
  const canvas = o.root.querySelector('[data-bd-canvas]');
  const preview = o.root.querySelector('[data-bd-preview]');
  const pdfBtn = o.root.querySelector('[data-bd-pdf]');
  let photo = null;
  const photoInput = o.root.querySelector('[data-bd-photoinput]');
  if (photoInput) photoInput.addEventListener('change', async () => {
    const f = photoInput.files && photoInput.files[0];
    if (!f) return;
    try { photo = await loadImageFromFile(f); render(); } catch (e) { photo = null; }
  });
  const fields = () => {
    const marriage = o.segValue('bdType') !== 'job';
    return [
      [t('bd.name'), o.val('bdName')],
      [t('bd.dob'), o.val('bdDob')],
      [t('bd.height'), o.val('bdHeight')],
      [t('bd.edu'), o.val('bdEdu')],
      marriage ? [t('bd.family'), o.val('bdFamily')] : [t('bd.work'), o.val('bdWork')],
      [t('bd.contact'), o.val('bdContact')],
    ];
  };
  const render = () => {
    const W = 1240, H = 1754;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fdfaf3'; ctx.fillRect(0, 0, W, H);
    const tpl = o.val('bdTemplate') || 'classic';
    const accent = tpl === 'royal' ? '#7c2d12' : tpl === 'minimal' ? '#334155' : '#6d28d9';
    ctx.strokeStyle = accent; ctx.lineWidth = 10;
    if (tpl !== 'minimal') { ctx.strokeRect(28, 28, W - 56, H - 56); ctx.lineWidth = 3; ctx.strokeRect(44, 44, W - 88, H - 88); }
    else { ctx.lineWidth = 2; ctx.strokeRect(40, 40, W - 80, H - 80); }
    ctx.textAlign = 'center';
    ctx.fillStyle = accent; ctx.font = '800 62px Inter, "Noto Nastaliq Urdu", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(o.segValue('bdType') === 'job' ? 'BIODATA' : 'BIODATA', W / 2, 150);
    ctx.strokeStyle = accent; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(W / 2 - 150, 180); ctx.lineTo(W / 2 + 150, 180); ctx.stroke();
    if (photo) {
      const pw = 230, ph = 230 * photo.naturalHeight / Math.max(1, photo.naturalWidth);
      ctx.save(); ctx.beginPath(); ctx.arc(W / 2, 320, 115, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(photo, W / 2 - 115, 320 - 115, 230, 230); ctx.restore();
      ctx.strokeStyle = accent; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(W / 2, 320, 115, 0, Math.PI * 2); ctx.stroke();
    }
    let y = photo ? 520 : 320;
    fields().forEach(([label, value]) => {
      if (!value) return;
      ctx.fillStyle = '#57534e'; ctx.font = '600 30px Inter, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(label + ' :', 160, y);
      ctx.fillStyle = '#111827'; ctx.font = '500 32px Inter, "Noto Nastaliq Urdu", "Noto Sans Devanagari", sans-serif';
      wrapText(ctx, String(value), 470, y, W - 470 - 160, 42).forEach((ln, i) => ctx.fillText(ln, 470, y + i * 42));
      y += Math.max(1, Math.ceil(String(value).length / 40)) * 42 + 22;
    });
    preview.hidden = false;
    if (pdfBtn) pdfBtn.hidden = false;
  };
  o.process = async () => { render(); return []; };
  o.root.querySelectorAll('input, [data-seg="bdType"], [data-seg="bdTemplate"]').forEach((el) => el.addEventListener('input', render));
  o.root.querySelectorAll('[data-seg="bdType"] .seg-btn, [data-seg="bdTemplate"] .seg-btn').forEach((b) => b.addEventListener('click', render));
  if (pdfBtn) pdfBtn.addEventListener('click', async () => {
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
    const doc = await PDFLib.PDFDocument.create();
    const jpg = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const page = doc.addPage([595.28, 841.89]); // A4 pt
    page.drawImage(jpg, { x: 0, y: 0, width: 595.28, height: 841.89 });
    const bytes = await doc.save();
    downloadBlob(new Blob([bytes], { type: 'application/pdf' }), 'biodata.pdf');
  });
}

/* ---------------- 4. APPLICATION & RENT AGREEMENT GENERATOR --------------- */
async function setupAgreement(o) {
  const previewEl = o.root.querySelector('[data-ag-preview]');
  const pdfBtn = o.root.querySelector('[data-ag-pdf]');
  const printBtn = o.root.querySelector('[data-ag-print]');
  const buildText = () => {
    const tpl = o.segValue('agTemplate') || 'leave';
    const lang = o.val('agLang') || 'en';
    const name = o.val('agName') || '________', to = o.val('agTo') || '________';
    const subject = o.val('agSubject') || '________', body = o.val('agBody') || '________';
    const date = o.val('agDate') || new Date().toISOString().slice(0, 10);
    const place = o.val('agPlace') || '________';
    const rent = o.val('agRent') || '0', landlord = o.val('agLandlord') || '________', tenant = o.val('agTenant') || '________';
    const S = {
      en: { to: 'To', sub: 'Subject', date: 'Date', place: 'Place', regards: 'Regards', rent: 'Monthly rent', ll: 'Landlord', tn: 'Tenant', body: 'Details' },
      hi: { to: 'सेवा में', sub: 'विषय', date: 'दिनांक', place: 'स्थान', regards: 'भवदीय', rent: 'मासिक किराया', ll: 'मकान मालिक', tn: 'किरायेदार', body: 'विवरण' },
      ur: { to: 'بنام', sub: 'موضوع', date: 'تاریخ', place: 'مقام', regards: 'منجانب', rent: 'ماہانہ کرایہ', ll: 'مالک مکان', tn: 'کرایہ دار', body: 'تفصیل' },
    }[lang] || {};
    if (tpl === 'rent') {
      return [
        (lang === 'hi' ? 'किरायानामा' : lang === 'ur' ? 'کرایہ نامہ' : 'RENT AGREEMENT'),
        '', S.ll + ': ' + landlord, S.tn + ': ' + tenant, S.rent + ': ' + rent, S.date + ': ' + date, S.place + ': ' + place, '',
        body, '', S.regards, name,
      ].join('\n');
    }
    const head = tpl === 'bank' ? (lang === 'hi' ? 'बैंक प्रबंधक' : lang === 'ur' ? 'بینک منیجر' : 'The Bank Manager') : to;
    return [S.to + ': ' + head, S.sub + ': ' + subject, '', date, place || '', '', body, '', S.regards, name].join('\n');
  };
  const render = () => {
    if (!previewEl) return;
    previewEl.textContent = buildText();
    previewEl.dir = o.val('agLang') === 'ur' ? 'rtl' : 'ltr';
  };
  o.process = async () => { render(); return []; };
  o.root.querySelectorAll('input, select, textarea, [data-seg="agTemplate"]').forEach((el) => el.addEventListener('input', render));
  o.root.querySelectorAll('[data-seg="agTemplate"] .seg-btn').forEach((b) => b.addEventListener('click', render));
  const makePdfBlob = async () => {
    const text = buildText();
    const c = document.createElement('canvas'); c.width = 1240; c.height = 1754;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#111'; ctx.font = '500 30px Inter, "Noto Nastaliq Urdu", "Noto Sans Devanagari", sans-serif';
    ctx.direction = o.val('agLang') === 'ur' ? 'rtl' : 'ltr';
    const rtl = o.val('agLang') === 'ur';
    let y = 120;
    text.split('\n').forEach((ln) => {
      wrapText(ctx, ln || ' ', rtl ? 1080 : 100, y, 1080, 44).forEach((part) => { ctx.fillText(part, rtl ? 1080 : 100, y); y += 44; });
      y += 6;
    });
    const blob = await canvasToBlob(c, 'image/jpeg', 0.92);
    const doc = await PDFLib.PDFDocument.create();
    const jpg = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const page = doc.addPage([595.28, 841.89]);
    page.drawImage(jpg, { x: 0, y: 0, width: 595.28, height: 841.89 });
    return new Blob([await doc.save()], { type: 'application/pdf' });
  };
  if (pdfBtn) pdfBtn.addEventListener('click', async () => downloadBlob(await makePdfBlob(), 'application.pdf'));
  if (printBtn) printBtn.addEventListener('click', async () => {
    const url = URL.createObjectURL(await makePdfBlob());
    window.open(url, '_blank', 'noopener');
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
}

/* -------------------- 5. LOCAL LAND AREA CONVERTER ----------------------- */
function setupLandConverter(o) {
  const REGIONS = {
    bihar: { label: 'Bihar / UP', sqft: { bigha: 27225, katha: 1361.25, dhur: 68.06, decimal: 435.6, ropani: 5476, aana: 342.25, sqft: 1, sqm: 10.7639, acre: 43560 } },
    terai: { label: 'Nepal Terai', sqft: { bigha: 67726.37, katha: 3386.32, dhur: 169.32, decimal: 435.6, ropani: 5476, aana: 342.25, sqft: 1, sqm: 10.7639, acre: 43560 } },
    pahad: { label: 'Nepal Pahad', sqft: { bigha: 67726.37, katha: 3386.32, dhur: 169.32, decimal: 435.6, ropani: 5476, aana: 342.25, sqft: 1, sqm: 10.7639, acre: 43560 } },
  };
  const UNITS = [['bigha', 'Bigha'], ['katha', 'Katha'], ['dhur', 'Dhur'], ['ropani', 'Ropani'], ['aana', 'Aana'], ['decimal', 'Decimal'], ['sqft', 'Sq. Ft'], ['sqm', 'Sq. Meter'], ['acre', 'Acre']];
  const from = o.opt('lcFrom'), to = o.opt('lcTo');
  const populate = () => {
    [from, to].forEach((sel, idx) => {
      sel.innerHTML = '';
      UNITS.forEach(([v, label]) => { const op = document.createElement('option'); op.value = v; op.textContent = label; sel.appendChild(op); });
      sel.value = idx === 0 ? 'katha' : 'sqft';
    });
  };
  const calc = () => {
    const region = o.segValue('lcRegion') || 'bihar';
    const table = REGIONS[region].sqft;
    const v = +o.val('lcValue') || 0;
    const result = v * table[from.value] / table[to.value];
    fSet(o, 'lc-result', fNum(result));
    const lines = UNITS.map(([u, label]) => '<div class="hrow"><span class="hrow-label">' + label + '</span><span class="hrow-val">' + fNum(v * table[from.value] / table[u]) + '</span></div>').join('');
    const box = o.root.querySelector('[data-lc-table]');
    if (box) box.innerHTML = lines;
  };
  o.renderList = populate;
  o.root.querySelectorAll('[data-seg="lcRegion"] .seg-btn').forEach((b) => b.addEventListener('click', calc));
  o.opt('lcValue').addEventListener('input', calc);
  [from, to].forEach((s) => s.addEventListener('change', calc));
  populate(); calc();
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = String(text).split(/\s+/);
  const lines = []; let line = '';
  words.forEach((w) => {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  });
  if (line) lines.push(line);
  return lines;
}

/* -------------------- 6. CONSTRUCTION MATERIAL CALCULATOR ---------------- */
function setupConstruction(o) {
  const RATES = { brick: 8, cement: 420, sand: 55, agg: 65, steel: 75 }; // default ₹ per unit
  const RATE_KEYS = { brick: 'ccRateBrick', cement: 'ccRateCement', sand: 'ccRateSand', agg: 'ccRateAgg', steel: 'ccRateSteel' };
  const calc = () => {
    const L = Math.max(0, +o.val('ccLength') || 0), W = Math.max(0, +o.val('ccWidth') || 0), H = Math.max(0, +o.val('ccHeight') || 10);
    const area = L * W;
    const wallArea = 2 * (L + W) * H * (12 / 9); // 9" wall equivalent
    const bricks = Math.round(wallArea * 9 + area * 12); // walls + slab/plinth rough
    const cement = area * 0.4; // bags
    const sand = area * 1.2; // CFT
    const agg = area * 1.35; // CFT
    const steel = area * 4; // kg
    fSet(o, 'cc="bricks"', bricks.toLocaleString());
    fSet(o, 'cc="cement"', fNum(cement));
    fSet(o, 'cc="sand"', fNum(sand));
    fSet(o, 'cc="agg"', fNum(agg));
    fSet(o, 'cc="steel"', fNum(steel));
    const cost = bricks * (+o.val('ccRateBrick') || RATES.brick) + cement * (+o.val('ccRateCement') || RATES.cement) + sand * (+o.val('ccRateSand') || RATES.sand) + agg * (+o.val('ccRateAgg') || RATES.agg) + steel * (+o.val('ccRateSteel') || RATES.steel);
    fSet(o, 'cc="cost"', '₹ ' + Math.round(cost).toLocaleString());
  };
  o.root.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
  o.renderList = calc;
  calc();
}

/* --------------------- 7. GOLD PRICE & MAKING CHARGE --------------------- */
function setupGold(o) {
  const calc = () => {
    const k = +o.segValue('gcPurity') || 22;
    const rate = +o.val('gcRate') || 0;
    const rateUnit = o.val('gcRateUnit') || '10g';
    const perGram = rate / (rateUnit === 'tola' ? 11.664 : 10);
    const w = +o.val('gcWeight') || 0;
    const weightG = (o.val('gcWeightUnit') || 'g') === 'tola' ? w * 11.664 : w;
    const gold = weightG * perGram * (k / 24);
    const makingType = o.segValue('gcMakingType') || 'percent';
    const makingVal = +o.val('gcMaking') || 0;
    const making = makingType === 'percent' ? gold * makingVal / 100 : makingVal;
    const gst = +o.val('gcGst') || 3;
    const tax = (gold + making) * gst / 100;
    fSet(o, 'gc="goldValue"', '₹ ' + fNum(gold));
    fSet(o, 'gc="makingValue"', '₹ ' + fNum(making));
    fSet(o, 'gc="taxValue"', '₹ ' + fNum(tax));
    fSet(o, 'gc="total"', '₹ ' + fNum(gold + making + tax));
  };
  o.root.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
  o.root.querySelectorAll('[data-seg="gcPurity"] .seg-btn, [data-seg="gcMakingType"] .seg-btn').forEach((b) => b.addEventListener('click', calc));
  o.renderList = calc;
  calc();
}

/* ------------------- 8. REELS / SHORTS SAFE-ZONE CHECKER ----------------- */
function setupReelsSafe(o) {
  const canvas = o.root.querySelector('[data-rz-canvas]');
  const preview = o.root.querySelector('[data-rz-preview]');
  const dl = o.root.querySelector('[data-rz-dl]');
  let img = null;
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); item.status = 'done'; render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const zone = (ctx, x, y, w, h, color, label) => {
    ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.font = '700 26px Inter, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(label, x + 12, y + 32);
  };
  const render = () => {
    if (!img) return;
    const W = 1080, H = 1920;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
    drawCover(ctx, img, 0, 0, W, H);
    const shorts = (o.segValue('rzPlatform') || 'reels') === 'shorts';
    // right-side action buttons
    zone(ctx, W - 170, H - 720, 170, 520, 'rgba(239,68,68,.35)', shorts ? 'UI' : 'UI');
    // bottom caption area
    zone(ctx, 0, H - 420, W - 180, 240, 'rgba(59,130,246,.35)', t('rz.captions'));
    // top bar
    zone(ctx, 0, 0, W, 140, 'rgba(15,23,42,.45)', 'TOP');
    // safe area outline
    ctx.strokeStyle = 'rgba(34,197,94,.95)'; ctx.lineWidth = 6; ctx.setLineDash([18, 12]);
    ctx.strokeRect(60, 170, W - 120, H - 170 - 450);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(34,197,94,.95)'; ctx.font = '700 30px Inter, sans-serif';
    ctx.fillText(t('rz.safe'), 80, 215);
    preview.hidden = false; dl.hidden = false;
  };
  o.process = async () => { render(); return []; };
  o.root.querySelectorAll('[data-seg="rzPlatform"] .seg-btn').forEach((b) => b.addEventListener('click', render));
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; preview.hidden = true; dl.hidden = true; baseClear(); };
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'safe-zone.png'));
}

/* --------------- 9. MULTI-CALENDAR DATE CONVERTER (AD/BS/Hijri) ----------- */
const BS_MONTHS = ['Baisakh', 'Jestha', 'Asar', 'Shrawan', 'Bhadra', 'Aswin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];
function adToBs(ad) {
  if (!BS_YEAR_DAYS) return null;
  let bsYear = ad.getFullYear() + 56, bsMonth = 0, bsDay = 0;
  const startAD = new Date((bsYear - 57) + '-04-13T00:00:00'); // approximate anchor, corrected below
  // Anchor: BS 2000 Baisakh 1 = AD 1943-04-14
  const anchor = Date.UTC(1943, 3, 14);
  const adUtc = Date.UTC(ad.getFullYear(), ad.getMonth(), ad.getDate());
  let days = Math.floor((adUtc - anchor) / 86400000);
  bsYear = 2000; bsMonth = 0;
  while (bsYear in BS_YEAR_DAYS) {
    const yearDays = BS_YEAR_DAYS[bsYear].reduce((a, b) => a + b, 0);
    if (days < yearDays) break;
    days -= yearDays; bsYear++;
  }
  if (!(bsYear in BS_YEAR_DAYS)) return null;
  bsMonth = 0;
  while (days >= BS_YEAR_DAYS[bsYear][bsMonth]) { days -= BS_YEAR_DAYS[bsYear][bsMonth]; bsMonth++; }
  bsDay = days + 1;
  return { y: bsYear, m: bsMonth + 1, d: bsDay };
}
function bsToAd(y, m, d) {
  if (!BS_YEAR_DAYS || !(y in BS_YEAR_DAYS)) return null;
  const anchor = Date.UTC(1943, 3, 14);
  let days = 0;
  for (let yr = 2000; yr < y; yr++) days += BS_YEAR_DAYS[yr].reduce((a, b) => a + b, 0);
  for (let mo = 0; mo < m - 1; mo++) days += BS_YEAR_DAYS[y][mo];
  days += d - 1;
  const out = new Date(anchor + days * 86400000);
  return new Date(out.getUTCFullYear(), out.getUTCMonth(), out.getUTCDate());
}
/* Tabular Islamic calendar (civil epoch, accurate to ±1 day of observed). */
function adToHijri(ad) {
  try {
    const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC' });
    const parts = fmt.formatToParts(new Date(Date.UTC(ad.getFullYear(), ad.getMonth(), ad.getDate())));
    const get = (k) => parts.find((p) => p.type === k);
    return { y: +get('year').value, m: +get('month').value, d: +get('day').value };
  } catch (e) { return null; }
}
function hijriToAd(y, m, d) {
  // tabular Islamic (arithmetic) conversion
  const jd = Math.floor((11 * y + 3) / 30) + 354 * y + 30 * m - Math.floor((m - 1) / 2) + d + 1948440 - 385;
  const date = new Date(Date.UTC(1970, 0, 1));
  date.setUTCDate(date.getUTCDate() + (jd - 2440588));
  const est = new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  // Align with the Intl-based AD->Hijri display so AD->Hijri->AD round-trips
  // stay consistent (tabular and Intl epochs can differ by 1-2 days).
  for (let off = -3; off <= 3; off++) {
    const cand = new Date(est.getFullYear(), est.getMonth(), est.getDate() + off);
    const hj = adToHijri(cand);
    if (hj && hj.y === y && hj.m === m && hj.d === d) return cand;
  }
  return est;
}
let BS_YEAR_DAYS = null;
async function loadBsData() {
  if (BS_YEAR_DAYS) return;
  try { BS_YEAR_DAYS = await (await fetch((window.PF_ROOT || '') + 'bs-data.json')).json(); } catch (e) { BS_YEAR_DAYS = null; }
}
function setupCalendar(o) {
  const show = () => {
    const now = new Date();
    const bs = adToBs(now), hj = adToHijri(now);
    fSet(o, 'cv="todayAd"', now.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }));
    fSet(o, 'cv="todayBs"', bs ? bs.y + ' ' + BS_MONTHS[bs.m - 1] + ' ' + bs.d : '—');
    fSet(o, 'cv="todayHijri"', hj ? hj.y + '/' + hj.m + '/' + hj.d : '—');
  };
  const convert = () => {
    const mode = o.segValue('cvMode') || 'ad';
    if (mode === 'bs') {
      const y = +o.val('cvBsYear') || 2080, m = +o.val('cvBsMonth') || 1, d = +o.val('cvBsDay') || 1;
      const ad = bsToAd(y, m, d);
      fSet(o, 'cv="adOut"', ad ? ad.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '—');
      const hj = ad ? adToHijri(ad) : null;
      fSet(o, 'cv="hijriOut"', hj ? hj.y + '/' + hj.m + '/' + hj.d : '—');
    } else if (mode === 'hijri') {
      const y = +o.val('cvHYear') || 1447, m = +o.val('cvHMonth') || 1, d = +o.val('cvHDay') || 1;
      const ad = hijriToAd(y, m, d);
      fSet(o, 'cv="adOut"', ad.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }));
      const bs = adToBs(ad);
      fSet(o, 'cv="bsOut"', bs ? bs.y + ' ' + BS_MONTHS[bs.m - 1] + ' ' + bs.d : '—');
    } else {
      const ad = new Date(o.val('cvAdDate') || Date.now());
      const bs = adToBs(ad), hj = adToHijri(ad);
      fSet(o, 'cv="bsOut"', bs ? bs.y + ' ' + BS_MONTHS[bs.m - 1] + ' ' + bs.d : '—');
      fSet(o, 'cv="hijriOut"', hj ? hj.y + '/' + hj.m + '/' + hj.d : '—');
    }
  };
  o.root.querySelectorAll('input, [data-seg="cvMode"]').forEach((el) => el.addEventListener('input', convert));
  o.root.querySelectorAll('[data-seg="cvMode"] .seg-btn').forEach((b) => b.addEventListener('click', convert));
  loadBsData().then(() => { show(); convert(); });
  show(); convert();
}

/* ================================ INIT ==================================== */
function initFormTools() {
  setupExamPhoto(proTool('exam-photo'));
  setupPhotoNameDate(proTool('photo-name-date'));
  setupBiodata(proTool('biodata-maker'));
  setupAgreement(proTool('agreement-generator'));
  setupLandConverter(proTool('land-converter'));
  setupConstruction(proTool('construction-calc'));
  setupGold(proTool('gold-calc'));
  setupReelsSafe(proTool('reels-safe-zone'));
  setupCalendar(proTool('calendar-converter'));
}
