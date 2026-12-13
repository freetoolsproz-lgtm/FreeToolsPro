/* ============================================================================
   FreeToolsPro — tools-new.js
   Ten additional client-side tools (80 total). Native APIs only.
   ============================================================================ */
'use strict';

const NEW_I18N = {
  en: {
    'nav.emiCalc': 'EMI Calculator', 'nav.gstCalc': 'GST Calculator', 'nav.sipCalc': 'SIP Calculator',
    'nav.whatsapp': 'WhatsApp Direct', 'nav.circleDp': 'Circle DP', 'nav.meme': 'Meme Generator',
    'nav.colorPicker': 'Color Picker', 'nav.typing': 'Typing Test', 'nav.notepad': 'Notepad', 'nav.listCleaner': 'List Cleaner',
    'emi.title': 'EMI Calculator', 'emi.desc': 'Monthly EMI, total interest and total payable for any loan.',
    'emi.amount': 'Loan amount', 'emi.rate': 'Annual interest (%)', 'emi.years': 'Tenure (years)',
    'emi.monthly': 'Monthly EMI', 'emi.interest': 'Total interest', 'emi.total': 'Total payable',
    'gst.title': 'GST & Discount Calculator', 'gst.desc': 'Add or remove tax after discount and see the final total.',
    'gst.price': 'Price', 'gst.discount': 'Discount (%)', 'gst.tax': 'Tax / GST (%)', 'gst.mode': 'Tax mode',
    'gst.add': 'Add tax', 'gst.remove': 'Remove tax', 'gst.discounted': 'Discounted price', 'gst.taxAmount': 'Tax amount', 'gst.final': 'Final total',
    'sip.title': 'SIP Calculator', 'sip.desc': 'See how a monthly SIP can grow with compounding returns.',
    'sip.monthly': 'Monthly investment', 'sip.ret': 'Expected return (%)', 'sip.years': 'Time period (years)',
    'sip.invested': 'Total invested', 'sip.returns': 'Est. returns', 'sip.maturity': 'Maturity value',
    'wa.title': 'WhatsApp Direct Chat', 'wa.desc': 'Open a WhatsApp chat without saving the number first.',
    'wa.code': 'Country code', 'wa.phone': 'Phone number', 'wa.message': 'Message (optional)',
    'wa.open': 'Open Chat', 'wa.copy': 'Copy Link', 'wa.link': 'Direct link', 'wa.needPhone': 'Enter a valid phone number.',
    'dp.title': 'Circle DP Maker', 'dp.desc': 'Turn any photo into a circular profile picture with a colored border.',
    'dp.color': 'Border color', 'dp.width': 'Border thickness', 'dp.generate': 'Make Circle DP',
    'meme.title': 'Meme Generator', 'meme.desc': 'Add bold top and bottom text with a black outline to any image.',
    'meme.top': 'Top text', 'meme.bottom': 'Bottom text', 'meme.size': 'Font size', 'meme.generate': 'Make Meme',
    'cp.title': 'Image Color Picker', 'cp.desc': 'Upload an image and tap any pixel to copy its exact HEX and RGB color.',
    'tt.title': 'Typing Speed Test', 'tt.desc': 'Type the sentence and watch your live WPM and accuracy.',
    'tt.time': 'Time', 'tt.wpm': 'WPM', 'tt.accuracy': 'Accuracy', 'tt.newSentence': 'New Sentence', 'tt.yourTyping': 'Your typing',
    'np.title': 'Auto-Save Notepad', 'np.desc': 'Notes save automatically in your browser — nothing leaves your device.',
    'np.placeholder': 'Start typing… your note saves automatically.', 'np.words': 'Words', 'np.chars': 'Characters',
    'np.saved': 'Saved', 'np.copy': 'Copy', 'np.download': 'Download .txt',
    'lc.title': 'List Cleaner & Sorter', 'lc.desc': 'Clean, sort and number any list in one place.',
    'lc.input': 'Input list', 'lc.output': 'Result', 'lc.dedupe': 'Remove Duplicates', 'lc.empty': 'Remove Empty Lines',
    'lc.az': 'Sort A–Z', 'lc.za': 'Sort Z–A', 'lc.numbering': 'Add Numbering', 'lc.copy': 'Copy Result',
  },

  ur: {
    'nav.emiCalc': 'EMI کیلکولیٹر', 'nav.gstCalc': 'GST کیلکولیٹر', 'nav.sipCalc': 'SIP کیلکولیٹر',
    'nav.whatsapp': 'واٹس ایپ ڈائریکٹ', 'nav.circleDp': 'گول DP', 'nav.meme': 'میم جنریٹر',
    'nav.colorPicker': 'رنگ چننے والا', 'nav.typing': 'ٹائپنگ ٹیسٹ', 'nav.notepad': 'نوٹ پیڈ', 'nav.listCleaner': 'فہرست صاف کرنے والا',
    'emi.title': 'EMI کیلکولیٹر', 'emi.desc': 'کسی بھی قرضے کی ماہانہ قسط، کل سود اور کل قابلِ ادائیگی دیکھیں۔',
    'emi.amount': 'قرض کی رقم', 'emi.rate': 'سالانہ سود (%)', 'emi.years': 'مدت (سال)',
    'emi.monthly': 'ماہانہ EMI', 'emi.interest': 'کل سود', 'emi.total': 'کل قابلِ ادائیگی',
    'gst.title': 'GST اور ڈسکاؤنٹ کیلکولیٹر', 'gst.desc': 'ڈسکاؤنٹ کے بعد ٹیکس شامل یا خارج کر کے حتمی کل دیکھیں۔',
    'gst.price': 'قیمت', 'gst.discount': 'ڈسکاؤنٹ (%)', 'gst.tax': 'ٹیکس / GST (%)', 'gst.mode': 'ٹیکس موڈ',
    'gst.add': 'ٹیکس شامل کریں', 'gst.remove': 'ٹیکس نکالیں', 'gst.discounted': 'ڈسکاؤنٹ کے بعد قیمت', 'gst.taxAmount': 'ٹیکس رقم', 'gst.final': 'حتمی کل',
    'sip.title': 'SIP کیلکولیٹر', 'sip.desc': 'دیکھیں کہ ماہانہ SIP کمپاؤنڈ منافع سے کیسے بڑھتی ہے۔',
    'sip.monthly': 'ماہانہ سرمایہ کاری', 'sip.ret': 'متوقع منافع (%)', 'sip.years': 'مدت (سال)',
    'sip.invested': 'کل سرمایہ کاری', 'sip.returns': 'متوقع منافع', 'sip.maturity': 'پختگی قدر',
    'wa.title': 'واٹس ایپ ڈائریکٹ چیٹ', 'wa.desc': 'نمبر محفوظ کیے بغیر واٹس ایپ چیٹ کھولیں۔',
    'wa.code': 'ملک کا کوڈ', 'wa.phone': 'فون نمبر', 'wa.message': 'پیغام (اختیاری)',
    'wa.open': 'چیٹ کھولیں', 'wa.copy': 'لنک کاپی', 'wa.link': 'براہ راست لنک', 'wa.needPhone': 'درست فون نمبر درج کریں۔',
    'dp.title': 'گول DP بنانے والا', 'dp.desc': 'کسی بھی تصویر کو رنگین بارڈر کے ساتھ گول پروفائل تصویر بنائیں۔',
    'dp.color': 'بارڈر کا رنگ', 'dp.width': 'بارڈر کی موٹائی', 'dp.generate': 'گول DP بنائیں',
    'meme.title': 'میم جنریٹر', 'meme.desc': 'کسی بھی تصویر پر موٹا اوپر اور نیچے کا متن سیاہ آؤٹ لائن کے ساتھ لگائیں۔',
    'meme.top': 'اوپر کا متن', 'meme.bottom': 'نیچے کا متن', 'meme.size': 'فونٹ سائز', 'meme.generate': 'میم بنائیں',
    'cp.title': 'تصویر رنگ چننے والا', 'cp.desc': 'تصویر اپلوڈ کریں اور کسی بھی پکسل پر ٹیپ کر کے HEX اور RGB کاپی کریں۔',
    'tt.title': 'ٹائپنگ اسپیڈ ٹیسٹ', 'tt.desc': 'جملہ ٹائپ کریں اور اپنا لائیو WPM اور درستی دیکھیں۔',
    'tt.time': 'وقت', 'tt.wpm': 'WPM', 'tt.accuracy': 'درستی', 'tt.newSentence': 'نیا جملہ', 'tt.yourTyping': 'آپ کی ٹائپنگ',
    'np.title': 'خودکار محفوظ نوٹ پیڈ', 'np.desc': 'نوٹس آپ کے براؤزر میں خودکار محفوظ ہوتے ہیں — کچھ باہر نہیں جاتا۔',
    'np.placeholder': 'ٹائپ کرنا شروع کریں… آپ کا نوٹ خودکار محفوظ ہوگا۔', 'np.words': 'الفاظ', 'np.chars': 'حروف',
    'np.saved': 'محفوظ', 'np.copy': 'کاپی', 'np.download': '.txt ڈاؤن لوڈ',
    'lc.title': 'فہرست صاف کرنے والا', 'lc.desc': 'کسی بھی فہرست کو ایک جگہ صاف، ترتیب اور نمبر دیں۔',
    'lc.input': 'ان پٹ فہرست', 'lc.output': 'نتیجہ', 'lc.dedupe': 'ڈپلیکیٹ ہٹائیں', 'lc.empty': 'خالی لائنیں ہٹائیں',
    'lc.az': 'A–Z ترتیب', 'lc.za': 'Z–A ترتیب', 'lc.numbering': 'نمبر لگائیں', 'lc.copy': 'نتیجہ کاپی',
  },

  ar: {
    'nav.emiCalc': 'حاسبة الأقساط', 'nav.gstCalc': 'حاسبة الضريبة', 'nav.sipCalc': 'حاسبة SIP',
    'nav.whatsapp': 'واتساب مباشر', 'nav.circleDp': 'صورة دائرية', 'nav.meme': 'مولّد ميم',
    'nav.colorPicker': 'منتقي الألوان', 'nav.typing': 'اختبار الكتابة', 'nav.notepad': 'المفكرة', 'nav.listCleaner': 'منظّف القوائم',
    'emi.title': 'حاسبة الأقساط (EMI)', 'emi.desc': 'القسط الشهري والفائدة الإجمالية والمبلغ المستحق لأي قرض.',
    'emi.amount': 'مبلغ القرض', 'emi.rate': 'الفائدة السنوية (%)', 'emi.years': 'المدة (سنوات)',
    'emi.monthly': 'القسط الشهري', 'emi.interest': 'إجمالي الفائدة', 'emi.total': 'المبلغ المستحق',
    'gst.title': 'حاسبة الضريبة والخصم', 'gst.desc': 'أضف الضريبة أو أزلها بعد الخصم وشاهد الإجمالي النهائي.',
    'gst.price': 'السعر', 'gst.discount': 'الخصم (%)', 'gst.tax': 'الضريبة (%)', 'gst.mode': 'وضع الضريبة',
    'gst.add': 'إضافة الضريبة', 'gst.remove': 'إزالة الضريبة', 'gst.discounted': 'السعر بعد الخصم', 'gst.taxAmount': 'مبلغ الضريبة', 'gst.final': 'الإجمالي النهائي',
    'sip.title': 'حاسبة SIP', 'sip.desc': 'شاهد كيف ينمو الاستثمار الشهري مع العوائد المركّبة.',
    'sip.monthly': 'الاستثمار الشهري', 'sip.ret': 'العائد المتوقع (%)', 'sip.years': 'المدة (سنوات)',
    'sip.invested': 'المستثمَر', 'sip.returns': 'العوائد المتوقعة', 'sip.maturity': 'القيمة عند الاستحقاق',
    'wa.title': 'محادثة واتساب مباشرة', 'wa.desc': 'افتح محادثة واتساب دون حفظ الرقم أولاً.',
    'wa.code': 'كود الدولة', 'wa.phone': 'رقم الهاتف', 'wa.message': 'رسالة (اختياري)',
    'wa.open': 'فتح المحادثة', 'wa.copy': 'نسخ الرابط', 'wa.link': 'الرابط المباشر', 'wa.needPhone': 'أدخل رقم هاتف صحيحاً.',
    'dp.title': 'صانع الصورة الدائرية', 'dp.desc': 'حوّل أي صورة إلى صورة دائرية بإطار ملوّن.',
    'dp.color': 'لون الإطار', 'dp.width': 'سماكة الإطار', 'dp.generate': 'إنشاء الصورة',
    'meme.title': 'مولّد الميم', 'meme.desc': 'أضف نصاً علوياً وسفلياً غامقاً بخط أسود حول أي صورة.',
    'meme.top': 'النص العلوي', 'meme.bottom': 'النص السفلي', 'meme.size': 'حجم الخط', 'meme.generate': 'إنشاء الميم',
    'cp.title': 'منتقي ألوان الصورة', 'cp.desc': 'ارفع صورة واضغط على أي بكسل لنسخ لونه HEX و RGB.',
    'tt.title': 'اختبار سرعة الكتابة', 'tt.desc': 'اكتب الجملة وشاهد سرعة كلماتك في الدقيقة ودقتك مباشرة.',
    'tt.time': 'الوقت', 'tt.wpm': 'كلمة/دقيقة', 'tt.accuracy': 'الدقة', 'tt.newSentence': 'جملة جديدة', 'tt.yourTyping': 'كتابتك',
    'np.title': 'مفكرة تحفظ تلقائياً', 'np.desc': 'تُحفظ الملاحظات تلقائياً في متصفحك — لا شيء يغادر جهازك.',
    'np.placeholder': 'ابدأ الكتابة… تُحفظ ملاحظتك تلقائياً.', 'np.words': 'الكلمات', 'np.chars': 'الحروف',
    'np.saved': 'تم الحفظ', 'np.copy': 'نسخ', 'np.download': 'تنزيل TXT',
    'lc.title': 'منظّف القوائم ومرتّبها', 'lc.desc': 'نظّف ورتّب ورقّم أي قائمة في مكان واحد.',
    'lc.input': 'القائمة المدخلة', 'lc.output': 'النتيجة', 'lc.dedupe': 'إزالة المكرر', 'lc.empty': 'إزالة الأسطر الفارغة',
    'lc.az': 'فرز أ–ي', 'lc.za': 'فرز ي–أ', 'lc.numbering': 'إضافة ترقيم', 'lc.copy': 'نسخ النتيجة',
  },

  hi: {
    'nav.emiCalc': 'EMI कैलकुलेटर', 'nav.gstCalc': 'GST कैलकुलेटर', 'nav.sipCalc': 'SIP कैलकुलेटर',
    'nav.whatsapp': 'WhatsApp डायरेक्ट', 'nav.circleDp': 'सर्कल DP', 'nav.meme': 'मीम जेनरेटर',
    'nav.colorPicker': 'रंग चुनने वाला', 'nav.typing': 'टाइपिंग टेस्ट', 'nav.notepad': 'नोटपैड', 'nav.listCleaner': 'लिस्ट क्लीनर',
    'emi.title': 'EMI कैलकुलेटर', 'emi.desc': 'किसी भी लोन की मासिक EMI, कुल ब्याज और कुल देय देखें।',
    'emi.amount': 'लोन राशि', 'emi.rate': 'वार्षिक ब्याज (%)', 'emi.years': 'अवधि (वर्ष)',
    'emi.monthly': 'मासिक EMI', 'emi.interest': 'कुल ब्याज', 'emi.total': 'कुल देय',
    'gst.title': 'GST और छूट कैलकुलेटर', 'gst.desc': 'छूट के बाद टैक्स जोड़ें या हटाएँ और अंतिम कुल देखें।',
    'gst.price': 'कीमत', 'gst.discount': 'छूट (%)', 'gst.tax': 'टैक्स / GST (%)', 'gst.mode': 'टैक्स मोड',
    'gst.add': 'टैक्स जोड़ें', 'gst.remove': 'टैक्स हटाएँ', 'gst.discounted': 'छूट के बाद कीमत', 'gst.taxAmount': 'टैक्स राशि', 'gst.final': 'अंतिम कुल',
    'sip.title': 'SIP कैलकुलेटर', 'sip.desc': 'देखें कि मासिक SIP चक्रवृद्धि रिटर्न से कैसे बढ़ती है।',
    'sip.monthly': 'मासिक निवेश', 'sip.ret': 'अपेक्षित रिटर्न (%)', 'sip.years': 'अवधि (वर्ष)',
    'sip.invested': 'कुल निवेश', 'sip.returns': 'अनुमानित रिटर्न', 'sip.maturity': 'परिपक्वता मूल्य',
    'wa.title': 'WhatsApp डायरेक्ट चैट', 'wa.desc': 'नंबर सेव किए बिना WhatsApp चैट खोलें।',
    'wa.code': 'देश कोड', 'wa.phone': 'फ़ोन नंबर', 'wa.message': 'संदेश (वैकल्पिक)',
    'wa.open': 'चैट खोलें', 'wa.copy': 'लिंक कॉपी', 'wa.link': 'डायरेक्ट लिंक', 'wa.needPhone': 'सही फ़ोन नंबर दर्ज करें।',
    'dp.title': 'सर्कल DP मेकर', 'dp.desc': 'किसी भी फ़ोटो को रंगीन बॉर्डर के साथ गोल प्रोफ़ाइल तस्वीर बनाएँ।',
    'dp.color': 'बॉर्डर रंग', 'dp.width': 'बॉर्डर मोटाई', 'dp.generate': 'सर्कल DP बनाएँ',
    'meme.title': 'मीम जेनरेटर', 'meme.desc': 'किसी भी इमेज पर काले आउटलाइन के साथ बोल्ड ऊपर/नीचे का टेक्स्ट जोड़ें।',
    'meme.top': 'ऊपर का टेक्स्ट', 'meme.bottom': 'नीचे का टेक्स्ट', 'meme.size': 'फ़ॉन्ट आकार', 'meme.generate': 'मीम बनाएँ',
    'cp.title': 'इमेज कलर पिकर', 'cp.desc': 'इमेज अपलोड करें और किसी भी पिक्सल पर टैप करके HEX और RGB कॉपी करें।',
    'tt.title': 'टाइपिंग स्पीड टेस्ट', 'tt.desc': 'वाक्य टाइप करें और अपना लाइव WPM और सटीकता देखें।',
    'tt.time': 'समय', 'tt.wpm': 'शब्द/मिनट', 'tt.accuracy': 'सटीकता', 'tt.newSentence': 'नया वाक्य', 'tt.yourTyping': 'आपकी टाइपिंग',
    'np.title': 'ऑटो-सेव नोटपैड', 'np.desc': 'नोट्स ब्राउज़र में स्वतः सहेजे जाते हैं — कुछ भी डिवाइस से बाहर नहीं जाता।',
    'np.placeholder': 'टाइप करना शुरू करें… आपका नोट स्वतः सहेजा जाएगा।', 'np.words': 'शब्द', 'np.chars': 'अक्षर',
    'np.saved': 'सहेजा गया', 'np.copy': 'कॉपी', 'np.download': '.txt डाउनलोड',
    'lc.title': 'लिस्ट क्लीनर और सॉर्टर', 'lc.desc': 'किसी भी सूची को एक जगह साफ़, सॉर्ट और नंबर दें।',
    'lc.input': 'इनपुट सूची', 'lc.output': 'परिणाम', 'lc.dedupe': 'डुप्लिकेट हटाएँ', 'lc.empty': 'खाली पंक्तियाँ हटाएँ',
    'lc.az': 'A–Z क्रम', 'lc.za': 'Z–A क्रम', 'lc.numbering': 'नंबर जोड़ें', 'lc.copy': 'परिणाम कॉपी',
  },
};
Object.keys(NEW_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], NEW_I18N[l]); });

const nSet = (o, key, value) => { const el = o.root.querySelector('[data-' + key + ']'); if (el) el.textContent = value; };
const nFmt = (n) => Number.isFinite(n) ? n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—';
const nPlainLabel = (o, opt) => {
  const lab = o.root.querySelector('[data-val="' + opt + '"]');
  const inp = o.opt(opt);
  if (!lab || !inp) return;
  const upd = () => { lab.textContent = inp.value; };
  inp.addEventListener('input', upd); upd();
};

/* -------------------------- 1. EMI CALCULATOR ----------------------------- */
function setupEmi(o) {
  const calc = () => {
    const P = +o.val('emiAmount') || 0, R = +o.val('emiRate') || 0, years = +o.val('emiYears') || 0;
    const n = Math.round(years * 12), r = R / 1200;
    let emi = 0;
    if (n > 0) emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    nSet(o, 'emi="monthly"', nFmt(emi));
    nSet(o, 'emi="interest"', nFmt(Math.max(0, emi * n - P)));
    nSet(o, 'emi="total"', nFmt(emi * n));
  };
  o.root.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
  const skCalc = () => {
    const p = +o.val('skPrincipal') || 0, r = (+o.val('skRate') || 0) / 100, t = o.segValue('skType') || 'simple';
    const start = o.val('skStart') ? new Date(o.val('skStart') + 'T00:00:00') : new Date();
    const end = o.val('skEnd') ? new Date(o.val('skEnd') + 'T00:00:00') : new Date();
    if (isNaN(start) || isNaN(end) || end < start) { nSet(o, 'sk="duration"', '—'); nSet(o, 'sk="interest"', '—'); nSet(o, 'sk="total"', '—'); return; }
    const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + (end.getDate() - start.getDate()) / 30;
    const m = Math.max(0, months);
    const interest = t === 'compound' ? p * (Math.pow(1 + r, m) - 1) : p * r * m;
    nSet(o, 'sk="duration"', m.toFixed(1) + ' months');
    nSet(o, 'sk="interest"', nFmt(interest));
    nSet(o, 'sk="total"', nFmt(p + interest));
  };
  o.root.querySelectorAll('input, [data-seg="skType"] .seg-btn').forEach((el) => el.addEventListener('input', skCalc));
  o.root.querySelectorAll('[data-seg="skType"] .seg-btn').forEach((b) => b.addEventListener('click', skCalc));
  o.root.querySelectorAll('[data-seg="emiMode"] .seg-btn').forEach((b) => b.addEventListener('click', () => {
    const mode = o.segValue('emiMode');
    o.root.querySelectorAll('[data-emi-show]').forEach((el) => { el.hidden = el.dataset.emiShow !== mode; });
  }));
  calc(); skCalc();
}

/* -------------------------- 2. GST & DISCOUNT ----------------------------- */
function setupGst(o) {
  const calc = () => {
    const price = +o.val('gstPrice') || 0, d = +o.val('gstDisc') || 0, tax = +o.val('gstTax') || 0;
    const afterDisc = price * (1 - d / 100);
    let discounted, taxAmt, final;
    if (o.segValue('gstMode') === 'remove') {
      final = tax ? afterDisc / (1 + tax / 100) : afterDisc;
      taxAmt = afterDisc - final; discounted = final;
    } else {
      taxAmt = afterDisc * tax / 100; final = afterDisc + taxAmt; discounted = afterDisc;
    }
    nSet(o, 'gst="discounted"', nFmt(discounted));
    nSet(o, 'gst="tax"', nFmt(taxAmt));
    nSet(o, 'gst="final"', nFmt(final));
  };
  o.root.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
  o.root.querySelectorAll('[data-seg="gstMode"] .seg-btn').forEach((b) => b.addEventListener('click', calc));
  calc();
}

/* -------------------------- 3. SIP CALCULATOR ----------------------------- */
function setupSip(o) {
  const calc = () => {
    const P = +o.val('sipMonthly') || 0, R = +o.val('sipReturn') || 0, years = +o.val('sipYears') || 0;
    const n = Math.round(years * 12), i = R / 1200;
    const invested = P * n;
    const maturity = i > 0 ? P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : invested;
    nSet(o, 'sip="invested"', nFmt(invested));
    nSet(o, 'sip="returns"', nFmt(Math.max(0, maturity - invested)));
    nSet(o, 'sip="maturity"', nFmt(maturity));
  };
  o.root.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
  calc();
}

/* -------------------------- 4. WHATSAPP DIRECT ---------------------------- */
function setupWhatsapp(o) {
  const out = o.root.querySelector('[data-wa-out]');
  const build = () => {
    let cc = String(o.val('waCode') || '').replace(/\D/g, '').replace(/^0+/, '');
    let ph = String(o.val('waPhone') || '').replace(/\D/g, '').replace(/^0+/, '');
    const msg = String(o.val('waMsg') || '').trim();
    const full = cc + ph;
    const link = full ? 'https://wa.me/' + full + (msg ? '?text=' + encodeURIComponent(msg) : '') : '';
    out.value = link;
    return { link, full };
  };
  ['waCode', 'waPhone', 'waMsg'].forEach((k) => o.opt(k).addEventListener('input', build));
  o.root.querySelector('[data-wa-open]').addEventListener('click', () => {
    const { link, full } = build();
    if (full.length < 7) { toast(t('wa.needPhone'), 'err'); return; }
    window.open(link, '_blank', 'noopener');
  });
  o.root.querySelector('[data-wa-copy]').addEventListener('click', async () => {
    const { link, full } = build();
    if (full.length < 7) { toast(t('wa.needPhone'), 'err'); return; }
    toast(t('toast.done'), (await exCopy(link)) ? 'ok' : 'err');
  });
  build();
}

/* -------------------------- 5. CIRCLE DP MAKER ---------------------------- */
function setupCircleDp(o) {
  const canvas = o.root.querySelector('[data-dp-canvas]');
  const preview = o.root.querySelector('[data-dp-preview]');
  const dl = o.root.querySelector('[data-dp-dl]');
  let img = null;
  const render = () => {
    if (!img) return;
    const S = 512, bw = Math.max(0, Math.min(48, +o.val('dpWidth') || 0));
    canvas.width = S; canvas.height = S;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, S, S);
    ctx.save();
    ctx.beginPath(); ctx.arc(S / 2, S / 2, Math.max(1, S / 2 - bw), 0, Math.PI * 2); ctx.clip();
    const fit = o.segValue('dpFit') || 'cover';
    if (fit === 'blur') {
      ctx.save(); ctx.filter = 'blur(24px)'; drawCover(ctx, img, 0, 0, S, S); ctx.restore();
    } else if (fit === 'solid') {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, S, S);
    } else if (fit === 'gradient') {
      const g = ctx.createLinearGradient(0, 0, S, S);
      g.addColorStop(0, '#6d28d9'); g.addColorStop(1, '#2563eb');
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    }
    if (fit === 'cover') {
      drawCover(ctx, img, 0, 0, S, S);
    } else {
      const sc = Math.min(S / img.naturalWidth, S / img.naturalHeight);
      const dw = img.naturalWidth * sc, dh = img.naturalHeight * sc;
      ctx.drawImage(img, (S - dw) / 2, (S - dh) / 2, dw, dh);
    }
    ctx.restore();
    if (bw > 0) {
      ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2 - bw / 2, 0, Math.PI * 2);
      ctx.lineWidth = bw; ctx.strokeStyle = o.val('dpColor') || '#4f46e5'; ctx.stroke();
    }
    preview.hidden = false; dl.hidden = false;
  };
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); item.status = 'done'; render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; preview.hidden = true; dl.hidden = true; baseClear(); };
  o.process = async () => { render(); return []; };
  [o.opt('dpColor'), o.opt('dpWidth')].forEach((el) => el.addEventListener('input', render));
  o.root.querySelectorAll('[data-seg="dpFit"] .seg-btn').forEach((b) => b.addEventListener('click', render));
  nPlainLabel(o, 'dpWidth');
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'circle-dp.png'));
}

/* -------------------------- 6. MEME GENERATOR ----------------------------- */
function setupMeme(o) {
  const canvas = o.root.querySelector('[data-meme-canvas]');
  const preview = o.root.querySelector('[data-meme-preview]');
  const dl = o.root.querySelector('[data-meme-dl]');
  let img = null;
  const wrapLines = (ctx, text, maxW) => {
    const words = String(text || '').toUpperCase().split(/\s+/).filter(Boolean);
    const lines = []; let cur = '';
    words.forEach((w) => {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
    });
    if (cur) lines.push(cur);
    return lines;
  };
  const render = () => {
    if (!img) return;
    const W = 900, H = Math.max(240, Math.round(W * img.naturalHeight / Math.max(1, img.naturalWidth)));
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, W, H);
    const size = Math.max(18, +o.val('memeSize') || 54);
    ctx.font = '900 ' + size + 'px Impact, "Arial Black", sans-serif';
    ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    ctx.strokeStyle = '#000000'; ctx.lineWidth = Math.max(2, size / 7); ctx.fillStyle = '#ffffff';
    const drawBlock = (text, isTop) => {
      const lines = wrapLines(ctx, text, W - 40);
      const lh = size * 1.12;
      let y = isTop ? size + 14 : H - 16 - (lines.length - 1) * lh;
      lines.forEach((ln) => { ctx.strokeText(ln, W / 2, y); ctx.fillText(ln, W / 2, y); y += lh; });
    };
    drawBlock(o.val('memeTop'), true);
    drawBlock(o.val('memeBottom'), false);
    preview.hidden = false; dl.hidden = false;
  };
  o.prepareThumb = async function (item) {
    try { img = await loadImageFromFile(item.file); item.status = 'done'; render(); }
    catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { img = null; preview.hidden = true; dl.hidden = true; baseClear(); };
  o.process = async () => { render(); return []; };
  [o.opt('memeTop'), o.opt('memeBottom'), o.opt('memeSize')].forEach((el) => el.addEventListener('input', render));
  nPlainLabel(o, 'memeSize');
  dl.addEventListener('click', () => downloadBlob(exDataUrlToBlob(canvas.toDataURL('image/png')), 'meme.png'));
}

/* -------------------------- 7. IMAGE COLOR PICKER ------------------------- */
function setupColorPicker(o) {
  const canvas = o.root.querySelector('[data-cp-canvas]');
  const work = o.root.querySelector('[data-cp-work]');
  const hexEl = o.root.querySelector('[data-cp-hex]');
  const rgbEl = o.root.querySelector('[data-cp-rgb]');
  const swatch = o.root.querySelector('[data-cp-swatch]');
  const off = document.createElement('canvas');
  o.prepareThumb = async function (item) {
    try {
      const img = await loadImageFromFile(item.file);
      off.width = img.naturalWidth; off.height = img.naturalHeight;
      const octx = off.getContext('2d'); octx.drawImage(img, 0, 0);
      const dw = Math.min(720, img.naturalWidth), dh = Math.max(1, Math.round(dw * img.naturalHeight / Math.max(1, img.naturalWidth)));
      canvas.width = dw; canvas.height = dh;
      canvas.getContext('2d').drawImage(img, 0, 0, dw, dh);
      work.hidden = false; item.status = 'done';
    } catch (e) { item.status = 'error'; item.error = e.message; }
    this.renderList();
  };
  const baseClear = o.clear.bind(o);
  o.clear = function () { work.hidden = true; o._cpLast = null; baseClear(); };
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !off.width) return;
    const x = Math.max(0, Math.min(off.width - 1, Math.floor((e.clientX - r.left) * off.width / r.width)));
    const y = Math.max(0, Math.min(off.height - 1, Math.floor((e.clientY - r.top) * off.height / r.height)));
    const d = off.getContext('2d').getImageData(x, y, 1, 1).data;
    const hex = '#' + [d[0], d[1], d[2]].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    const rgb = 'rgb(' + d[0] + ', ' + d[1] + ', ' + d[2] + ')';
    hexEl.textContent = hex; rgbEl.textContent = rgb; swatch.style.background = hex;
    o._cpLast = { hex, rgb };
  });
  o.root.querySelectorAll('[data-cp-copy]').forEach((b) => b.addEventListener('click', async () => {
    const v = b.dataset.cpCopy === 'hex' ? (o._cpLast && o._cpLast.hex) : (o._cpLast && o._cpLast.rgb);
    if (v) toast(t('toast.done'), (await exCopy(v)) ? 'ok' : 'err');
  }));
}

/* -------------------------- 8. TYPING SPEED TEST -------------------------- */
function setupTyping(o) {
  const SENTENCES = [
    'The quick brown fox jumps over the lazy dog near the river bank.',
    'Practice makes perfect when you type a little every single day.',
    'FreeToolsPro helps you finish everyday tasks right in your browser.',
    'A journey of a thousand miles begins with a single step forward.',
    'Learning to type faster opens doors to better work and study habits.',
    'Keep your eyes on the screen and let your fingers do the dancing.',
    'Small steps every day lead to big results over months and years.',
  ];
  const area = o.opt('ttInput');
  const sentenceEl = o.root.querySelector('[data-tt-sentence]');
  let target = '', startAt = 0, timer = null, finished = false, lastIdx = -1;
  const fmtTime = (ms) => {
    const s = Math.floor(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  };
  const stats = () => {
    const typed = area.value || '';
    let correct = 0;
    for (let i = 0; i < Math.min(typed.length, target.length); i++) if (typed[i] === target[i]) correct++;
    const acc = typed.length ? Math.round(correct / typed.length * 100) : 100;
    const elapsed = startAt ? Date.now() - startAt : 0;
    const mins = elapsed / 60000;
    const wpm = mins > 0 ? Math.round((correct / 5) / mins) : 0;
    nSet(o, 'tt="time"', fmtTime(elapsed));
    nSet(o, 'tt="wpm"', String(wpm));
    nSet(o, 'tt="accuracy"', acc + '%');
    if (!finished && target && typed.trim() === target.trim() && typed.length === target.length) {
      finished = true;
      if (timer) clearInterval(timer);
      toast(t('toast.done'), 'ok');
    }
  };
  const reset = () => {
    let i;
    do { i = Math.floor(Math.random() * SENTENCES.length); } while (i === lastIdx);
    lastIdx = i; target = SENTENCES[i];
    sentenceEl.textContent = target;
    area.value = ''; startAt = 0; finished = false;
    if (timer) clearInterval(timer);
    timer = null;
    stats();
  };
  area.addEventListener('input', () => {
    if (!startAt && area.value.length) { startAt = Date.now(); timer = setInterval(stats, 250); }
    stats();
  });
  o.root.querySelector('[data-tt-new]').addEventListener('click', reset);
  reset();
}

/* -------------------------- 9. AUTO-SAVE NOTEPAD -------------------------- */
function setupNotepad(o) {
  const KEY = 'ftp-notepad';
  const area = o.opt('npText');
  const savedEl = o.root.querySelector('[data-np-saved]');
  try { const v = localStorage.getItem(KEY); if (v !== null) area.value = v; } catch (e) { /* storage blocked */ }
  const counts = () => {
    const s = area.value || '';
    nSet(o, 'np="words"', String((s.match(/\S+/g) || []).length));
    nSet(o, 'np="chars"', String(s.length));
  };
  area.addEventListener('input', () => {
    try { localStorage.setItem(KEY, area.value); } catch (e) { /* storage blocked */ }
    if (savedEl) savedEl.textContent = t('np.saved') + ' · ' + new Date().toLocaleTimeString();
    counts();
  });
  o.root.querySelector('[data-np-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(area.value)) ? 'ok' : 'err'));
  o.root.querySelector('[data-np-download]').addEventListener('click', () => {
    downloadBlob(new Blob([area.value || ''], { type: 'text/plain;charset=utf-8' }), 'notepad.txt');
  });
  o.root.querySelector('[data-np-clear]').addEventListener('click', () => {
    area.value = '';
    try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
    if (savedEl) savedEl.textContent = '';
    counts();
  });
  counts();
}

/* -------------------------- 10. LIST CLEANER & SORTER --------------------- */
function setupListCleaner(o) {
  const input = o.opt('lcInput'), out = o.root.querySelector('[data-lc-out]');
  const source = () => out.value || input.value || '';
  const apply = (fn) => { out.value = fn(source()); };
  const ops = {
    dedupe: (v) => {
      const seen = new Set();
      return v.split('\n').filter((ln) => {
        const k = ln.trim();
        if (!k) return true;
        if (seen.has(k)) return false;
        seen.add(k); return true;
      }).join('\n');
    },
    empty: (v) => v.split('\n').filter((ln) => ln.trim()).join('\n'),
    az: (v) => v.split('\n').sort((a, b) => a.localeCompare(b)).join('\n'),
    za: (v) => v.split('\n').sort((a, b) => b.localeCompare(a)).join('\n'),
    numbering: (v) => { let n = 0; return v.split('\n').map((ln) => ln.trim() ? (++n) + '. ' + ln : ln).join('\n'); },
  };
  o.root.querySelectorAll('[data-lc]').forEach((b) => b.addEventListener('click', () => apply(ops[b.dataset.lc])));
  o.root.querySelector('[data-lc-copy]').addEventListener('click', async () => toast(t('toast.done'), (await exCopy(source())) ? 'ok' : 'err'));
  o.root.querySelector('[data-lc-clear]').addEventListener('click', () => { input.value = ''; out.value = ''; });
}

/* ============================== INIT ====================================== */
function initNewTools() {
  setupEmi(proTool('emi-calculator'));
  setupGst(proTool('gst-calculator'));
  setupSip(proTool('sip-calculator'));
  setupWhatsapp(proTool('whatsapp-direct'));
  setupCircleDp(proTool('circle-dp'));
  setupMeme(proTool('meme-generator'));
  setupColorPicker(proTool('color-picker'));
  setupTyping(proTool('typing-test'));
  setupNotepad(proTool('notepad'));
  setupListCleaner(proTool('list-cleaner'));
}
