/* ============================================================================
   FreeToolsPro — ui-premium.js
   Homepage sections, sorting, recent tools, quick suggestions, scroll reveal.
   Adds no processing logic; every existing tool keeps its original behaviour.
   ============================================================================ */
'use strict';

const PREMIUM_I18N = {
  en: {
    'premium.navTools': 'Tools', 'premium.navHow': 'How it works', 'premium.navFaq': 'FAQ',
    'premium.tools70': '100+ pro tools', 'premium.private': '100% private',
    'premium.popularSearches': 'Popular:', 'premium.qCompress': 'compress', 'premium.qPdf': 'pdf',
    'premium.qQr': 'qr', 'premium.qOcr': 'ocr', 'premium.qInvoice': 'invoice',
    'premium.sortDefault': 'Featured', 'premium.sortAz': 'Name A–Z', 'premium.sortZa': 'Name Z–A', 'premium.sortCat': 'By category',
    'premium.featuredKicker': "Editor's picks", 'premium.featuredTitle': 'Featured tools',
    'premium.popularKicker': 'Most used', 'premium.popularTitle': 'Popular right now',
    'premium.recentKicker': 'Jump back in', 'premium.recentTitle': 'Recently used',
    'premium.securityKicker': 'Privacy first', 'premium.securityTitle': 'Your files never leave your device',
    'premium.securitySub': 'Every conversion runs inside your browser — no uploads, no accounts, no trackers.',
    'premium.sec1t': 'On-device processing', 'premium.sec1d': 'Canvas, WebAssembly and browser APIs do the work locally.',
    'premium.sec2t': 'No tracking', 'premium.sec2d': 'No analytics on your files and no mandatory sign-in.',
    'premium.sec3t': 'Offline capable', 'premium.sec3d': 'Installable PWA with cached libraries for offline use.',
    'premium.footerTools': 'Tools', 'premium.footerExplore': 'Explore', 'premium.footerPrivacy': 'Privacy & security',
    'premium.footerBuilt': 'Built for privacy', 'premium.footerNote': 'No server uploads. No paid APIs. Everything runs in your browser.',
    'saas.topPrivate': '100% Private — Files never leave your device.', 'saas.topFast': 'Fast • Secure • Free',
    'premium.navHome': 'Home', 'premium.navAbout': 'About', 'premium.navContact': 'Contact', 'lib.home': 'Home', 'lib.allCategories': 'All Categories', 'lib.searchIn': 'Search in this category…',
    'ourTools.title': 'Our Tools', 'ourTools.sub': 'Powerful tools at your fingertips',
    'trust.privateT': '100% Private', 'trust.privateD': 'On your device', 'trust.fastT': 'Ultra Fast', 'trust.fastD': 'In Your Browser',
    'trust.lovedT': 'Trusted by Users', 'trust.lovedD': 'Around the world', 'trust.toolsT': '100+ Pro Tools', 'trust.toolsD': 'And growing',
    'cta2.title': 'Everything you need, one tap away.', 'cta2.sub': 'Fast. Secure. Free.', 'cta2.button': 'Start Exploring',
    'promo.title': 'Powerful Online Tools for Everyone', 'promo.sub': 'Fast. Secure. 100% Free.', 'promo.cta': 'Start Now',
    'testi.kicker': 'Loved worldwide', 'testi.title': 'People love FreeToolsPro',
    'testi.t1q': 'I merged and compressed dozens of PDFs without uploading anything sensitive. It just works.', 'testi.t1r': 'Student',
    'testi.t2q': 'The PDF signer and invoice maker save me hours every week. Clean, fast and free.', 'testi.t2r': 'Freelancer',
    'testi.t3q': 'Our office uses the word counter, diff checker and converters daily. No accounts, no fuss.', 'testi.t3r': 'Office manager',
  },
  ur: {
    'premium.navTools': 'ٹولز', 'premium.navHow': 'کیسے کام کرتا ہے', 'premium.navFaq': 'سوالات',
    'premium.tools70': '100+ پیشہ ور ٹولز', 'premium.private': '100% نجی',
    'premium.popularSearches': 'مشہور:', 'premium.qCompress': 'کمپریس', 'premium.qPdf': 'پی ڈی ایف',
    'premium.qQr': 'کیو آر', 'premium.qOcr': 'او سی آر', 'premium.qInvoice': 'انوائس',
    'premium.sortDefault': 'نمایاں', 'premium.sortAz': 'نام A–Z', 'premium.sortZa': 'نام Z–A', 'premium.sortCat': 'قسم کے مطابق',
    'premium.featuredKicker': 'منتخب ٹولز', 'premium.featuredTitle': 'نمایاں ٹولز',
    'premium.popularKicker': 'زیادہ استعمال', 'premium.popularTitle': 'اب مشہور',
    'premium.recentKicker': 'دوبارہ جاری رکھیں', 'premium.recentTitle': 'حالیہ ٹولز',
    'premium.securityKicker': 'پرائیویسی پہلے', 'premium.securityTitle': 'آپ کی فائلیں آلے سے نہیں جاتیں',
    'premium.securitySub': 'ہر تبدیلی آپ کے براؤزر میں ہوتی ہے — بغیر اپلوڈ، اکاؤنٹ یا ٹریکرز۔',
    'premium.sec1t': 'آلے پر عمل', 'premium.sec1d': 'کینوس، WebAssembly اور براؤزر API مقامی طور پر کام کرتے ہیں۔',
    'premium.sec2t': 'کوئی ٹریکنگ نہیں', 'premium.sec2d': 'آپ کی فائلوں پر کوئی تجزیہ نہیں اور لازمی لاگ اِن نہیں۔',
    'premium.sec3t': 'آف لائن قابل', 'premium.sec3d': 'انسٹال ایبل PWA، آف لائن استعمال کے لیے کیش لائبریریاں۔',
    'premium.footerTools': 'ٹولز', 'premium.footerExplore': ' دریچہ', 'premium.footerPrivacy': 'رازداری اور تحفظ',
    'premium.footerBuilt': 'پرائیویسی کے لیے', 'premium.footerNote': 'کوئی سرور اپلوڈ نہیں، کوئی پیڈ API نہیں — سب براؤزر میں۔',
    'saas.topPrivate': '100% نجی — آپ کی فائل کبھی آپ کے آلے سے نہیں جاتی۔', 'saas.topFast': 'تیز • محفوظ • مفت',
    'premium.navHome': 'ہوم', 'premium.navAbout': 'ہمارے بارے میں', 'premium.navContact': 'رابطہ', 'lib.home': 'ہوم', 'lib.allCategories': 'تمام زمرے', 'lib.searchIn': 'اس زمرے میں تلاش کریں…',
    'ourTools.title': 'ہمارے ٹولز', 'ourTools.sub': 'طاقتور ٹولز آپ کی انگلیوں پر',
    'trust.privateT': '100% نجی', 'trust.privateD': 'آپ کے آلے پر', 'trust.fastT': 'انتہائی تیز', 'trust.fastD': 'آپ کے براؤزر میں',
    'trust.lovedT': 'صارفین کا اعتماد', 'trust.lovedD': 'دنیا بھر میں', 'trust.toolsT': '100+ پیشہ ور ٹولز', 'trust.toolsD': 'اور بڑھتے ہوئے',
    'cta2.title': 'ہر چیز ایک ٹیپ کے فاصلے پر۔', 'cta2.sub': 'تیز۔ محفوظ۔ مفت۔', 'cta2.button': 'تلاش شروع کریں',
    'promo.title': 'ہر کسی کے لیے طاقتور آن لائن ٹولز', 'promo.sub': 'تیز۔ محفوظ۔ 100% مفت۔', 'promo.cta': 'ابھی شروع کریں',
    'testi.kicker': 'دنیا بھر میں پسندیدہ', 'testi.title': 'لوگ FreeToolsPro پسند کرتے ہیں',
    'testi.t1q': 'میں نے بغیر کچھ اپلوڈ کیے درجنوں PDF ملا کر کمپریس کیے۔ سب بہترین چلا۔', 'testi.t1r': 'طالب علم',
    'testi.t2q': 'PDF سائنر اور انوائس میکر ہر ہفتے میرے گھنٹے بچاتے ہیں۔ صاف، تیز اور مفت۔', 'testi.t2r': 'فری لانسر',
    'testi.t3q': 'ہمارا آفس روزانہ ورڈ کاؤنٹر، فرق چیکر اور کنورٹر استعمال کرتا ہے۔ بغیر اکاؤنٹ، بغیر پریشانی۔', 'testi.t3r': 'آفس مینیجر',
  },
  ar: {
    'premium.navTools': 'الأدوات', 'premium.navHow': 'كيف يعمل', 'premium.navFaq': 'الأسئلة',
    'premium.tools70': 'أكثر من 100 أداة', 'premium.private': 'خاصة 100%',
    'premium.popularSearches': 'الأكثر بحثاً:', 'premium.qCompress': 'ضغط', 'premium.qPdf': 'pdf',
    'premium.qQr': 'qr', 'premium.qOcr': 'ocr', 'premium.qInvoice': 'فاتورة',
    'premium.sortDefault': 'مميزة', 'premium.sortAz': 'الاسم أ–ي', 'premium.sortZa': 'الاسم ي–أ', 'premium.sortCat': 'حسب الفئة',
    'premium.featuredKicker': 'اختيارات المحرر', 'premium.featuredTitle': 'أدوات مميزة',
    'premium.popularKicker': 'الأكثر استخداماً', 'premium.popularTitle': 'الرائجة الآن',
    'premium.recentKicker': 'تابع من حيث توقفت', 'premium.recentTitle': 'أدوات مستخدمة مؤخراً',
    'premium.securityKicker': 'الخصوصية أولاً', 'premium.securityTitle': 'ملفاتك لا تغادر جهازك أبداً',
    'premium.securitySub': 'كل تحويل يعمل داخل متصفحك — بلا رفع أو حسابات أو متتبعات.',
    'premium.sec1t': 'معالجة على الجهاز', 'premium.sec1d': 'الكانفاس و WebAssembly وواجهات المتصفح تعمل محلياً.',
    'premium.sec2t': 'بلا تتبع', 'premium.sec2d': 'لا تحليلات على ملفاتك ولا تسجيل إلزامي.',
    'premium.sec3t': 'يعمل دون اتصال', 'premium.sec3d': 'تطبيق PWA قابل للتثبيت مع مكتبات مخزّنة.',
    'premium.footerTools': 'الأدوات', 'premium.footerExplore': 'استكشف', 'premium.footerPrivacy': 'الخصوصية والأمان',
    'premium.footerBuilt': 'صُمم للخصوصية', 'premium.footerNote': 'بلا رفع إلى خادم وبلا واجهات مدفوعة — كل شيء في متصفحك.',
    'saas.topPrivate': 'خاصية 100% — ملفاتك لا تغادر جهازك أبداً.', 'saas.topFast': 'سريع • آمن • مجاني',
    'premium.navHome': 'الرئيسية', 'premium.navAbout': 'حولنا', 'premium.navContact': 'اتصل بنا', 'lib.home': 'الرئيسية', 'lib.allCategories': 'كل الفئات', 'lib.searchIn': 'ابحث في هذه الفئة…',
    'ourTools.title': 'أدواتنا', 'ourTools.sub': 'أدوات قوية بين يديك',
    'trust.privateT': 'خصوصية 100%', 'trust.privateD': 'على جهازك', 'trust.fastT': 'فائق السرعة', 'trust.fastD': 'في متصفحك',
    'trust.lovedT': 'موثوق من المستخدمين', 'trust.lovedD': 'حول العالم', 'trust.toolsT': 'أكثر من 100 أداة', 'trust.toolsD': 'والمزيد قادم',
    'cta2.title': 'كل ما تحتاجه بضغطة واحدة.', 'cta2.sub': 'سريع. آمن. مجاني.', 'cta2.button': 'ابدأ الاستكشاف',
    'promo.title': 'أدوات قوية على الإنترنت للجميع', 'promo.sub': 'سريعة. آمنة. مجانية 100%.', 'promo.cta': 'ابدأ الآن',
    'testi.kicker': 'محبوبة حول العالم', 'testi.title': 'الناس يحبون FreeToolsPro',
    'testi.t1q': 'دمجت وضغطت عشرات ملفات PDF دون رفع أي شيء حساس. يعمل ببساطة.', 'testi.t1r': 'طالب',
    'testi.t2q': 'موقّع PDF وصانع الفواتير يوفر عليّ ساعات كل أسبوع. نظيف وسريع ومجاني.', 'testi.t2r': 'مستقل',
    'testi.t3q': 'يستخدم مكتبنا عدّاد الكلمات وأداة المقارنة والمحوّلات يومياً. بلا حسابات وبلا تعقيد.', 'testi.t3r': 'مدير مكتب',
  },
  hi: {
    'premium.navTools': 'टूल्स', 'premium.navHow': 'यह कैसे काम करता है', 'premium.navFaq': 'प्रश्न',
    'premium.tools70': '100+ प्रो टूल्स', 'premium.private': '100% निजी',
    'premium.popularSearches': 'लोकप्रिय:', 'premium.qCompress': 'compress', 'premium.qPdf': 'pdf',
    'premium.qQr': 'qr', 'premium.qOcr': 'ocr', 'premium.qInvoice': 'invoice',
    'premium.sortDefault': 'विशेष', 'premium.sortAz': 'नाम A–Z', 'premium.sortZa': 'नाम Z–A', 'premium.sortCat': 'श्रेणी अनुसार',
    'premium.featuredKicker': 'संपादक की पसंद', 'premium.featuredTitle': 'विशेष टूल्स',
    'premium.popularKicker': 'सबसे ज़्यादा इस्तेमाल', 'premium.popularTitle': 'अभी लोकप्रिय',
    'premium.recentKicker': 'फिर से शुरू करें', 'premium.recentTitle': 'हाल ही के टूल्स',
    'premium.securityKicker': 'गोपनीयता पहले', 'premium.securityTitle': 'आपकी फ़ाइलें डिवाइस से नहीं जातीं',
    'premium.securitySub': 'हर कन्वर्ज़न ब्राउज़र के अंदर होता है — बिना अपलोड, खाते या ट्रैकर्स।',
    'premium.sec1t': 'डिवाइस पर प्रोसेसिंग', 'premium.sec1d': 'कैनवास, WebAssembly और ब्राउज़र API स्थानीय रूप से काम करते हैं।',
    'premium.sec2t': 'कोई ट्रैकिंग नहीं', 'premium.sec2d': 'आपकी फ़ाइलों पर कोई विश्लेषण और अनिवार्य लॉगिन नहीं।',
    'premium.sec3t': 'ऑफ़लाइन सक्षम', 'premium.sec3d': 'इंस्टॉल करने योग्य PWA, कैश लाइब्रेरी के साथ।',
    'premium.footerTools': 'टूल्स', 'premium.footerExplore': 'देखें', 'premium.footerPrivacy': 'गोपनीयता और सुरक्षा',
    'premium.footerBuilt': 'गोपनीयता के लिए', 'premium.footerNote': 'कोई सर्वर अपलोड नहीं, कोई पेड API नहीं — सब ब्राउज़र में।',
    'saas.topPrivate': '100% निजी — आपकी फ़ाइलें कभी आपके डिवाइस से नहीं जातीं।', 'saas.topFast': 'तेज़ • सुरक्षित • मुफ़्त',
    'premium.navHome': 'होम', 'premium.navAbout': 'हमारे बारे में', 'premium.navContact': 'संपर्क', 'lib.home': 'होम', 'lib.allCategories': 'सभी श्रेणियाँ', 'lib.searchIn': 'इस श्रेणी में खोजें…',
    'ourTools.title': 'हमारे टूल्स', 'ourTools.sub': 'शक्तिशाली टूल्स आपकी उंगलियों पर',
    'trust.privateT': '100% निजी', 'trust.privateD': 'आपके डिवाइस पर', 'trust.fastT': 'अल्ट्रा फ़ास्ट', 'trust.fastD': 'आपके ब्राउज़र में',
    'trust.lovedT': 'उपयोगकर्ताओं का भरोसा', 'trust.lovedD': 'दुनिया भर में', 'trust.toolsT': '100+ प्रो टूल्स', 'trust.toolsD': 'और बढ़ रहे',
    'cta2.title': 'आपको जो चाहिए, एक टैप की दूरी पर।', 'cta2.sub': 'तेज़। सुरक्षित। मुफ़्त।', 'cta2.button': 'एक्सप्लोर शुरू करें',
    'promo.title': 'सभी के लिए शक्तिशाली ऑनलाइन टूल्स', 'promo.sub': 'तेज़। सुरक्षित। 100% मुफ़्त।', 'promo.cta': 'अभी शुरू करें',
    'testi.kicker': 'दुनिया भर में पसंदीदा', 'testi.title': 'लोग FreeToolsPro को पसंद करते हैं',
    'testi.t1q': 'मैंने बिना कुछ अपलोड किए दर्जनों PDF मर्ज और कंप्रेस किए। सब बढ़िया चला।', 'testi.t1r': 'छात्र',
    'testi.t2q': 'PDF साइनर और इनवॉइस मेकर हर हफ़्ते मेरे घंटे बचाते हैं। साफ़, तेज़ और मुफ़्त।', 'testi.t2r': 'फ़्रीलांसर',
    'testi.t3q': 'हमारा कार्यालय रोज़ वर्ड काउंटर, डिफ़ चेकर और कन्वर्टर इस्तेमाल करता है। बिना अकाउंट, बिना झंझट।', 'testi.t3r': 'कार्यालय प्रबंधक',
  },
};
Object.keys(PREMIUM_I18N).forEach((l) => { if (I18N[l]) Object.assign(I18N[l], PREMIUM_I18N[l]); });

const FEATURED = ['converter', 'compressor', 'image-to-pdf', 'merge-pdf', 'qr-generator', 'ocr', 'invoice-generator', 'pdf-redact'];

function premiumMiniCard(slug) {
  const tab = document.querySelector('.tab-btn[data-route="' + slug + '"]');
  if (!tab) return null;
  const labelEl = tab.querySelector('[data-i18n]');
  const key = labelEl && labelEl.dataset.i18n;
  const iconEl = tab.querySelector('i[data-lucide], svg[data-lucide]');
  let icon = 'wrench';
  if (iconEl) icon = iconEl.dataset.lucide || (iconEl.getAttribute('class') || '').replace(/^lucide-/, '').split(' ')[0] || 'wrench';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mini-card';
  btn.innerHTML = '<span class="mini-ico"><i data-lucide="' + icon + '"></i></span><span class="mini-label"'
    + (key ? ' data-i18n="' + key + '"' : '') + '></span>';
  btn.querySelector('.mini-label').textContent = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || slug;
  btn.addEventListener('click', () => openToolBySlug(slug));
  return btn;
}
function fillMiniGrid(id, slugs) {
  const grid = document.getElementById(id);
  if (!grid) return;
  grid.innerHTML = '';
  slugs.forEach((s) => { const c = premiumMiniCard(s); if (c) grid.appendChild(c); });
  if (window.lucide) lucide.createIcons();
}
function recordRecent() {
  const id = (location.hash || '').replace(/^#\/?/, '').split('/')[0];
  let recent = [];
  try { recent = JSON.parse(localStorage.getItem('pf-recent') || '[]'); } catch (e) { recent = []; }
  if (ROUTES.includes(id)) {
    recent = [id, ...recent.filter((s) => s !== id)].slice(0, 6);
    try { localStorage.setItem('pf-recent', JSON.stringify(recent)); } catch (e) { /* storage blocked */ }
  }
  const section = document.getElementById('recent-section');
  const inHome = document.body.dataset.view === 'home';
  if (section) section.hidden = !(inHome && recent.length);
  fillMiniGrid('recent-grid', recent.slice(0, 6));
}
function sortGridCards() {
  const grid = document.getElementById('tool-grid');
  if (!grid) return;
  const sel = document.getElementById('tool-sort');
  const order = (sel && sel.value) || 'default';
  const cards = [...grid.querySelectorAll('.tool-card')];
  if (!cards.length) return;
  const label = (c) => { const e = c.querySelector('.tool-card-title'); return (e && e.textContent) || c.dataset.card; };
  const cat = (c) => { const t = document.querySelector('.tab-btn[data-route="' + c.dataset.card + '"]'); return t ? t.dataset.category : ''; };
  let arr = cards;
  if (order === 'az') arr = cards.slice().sort((a, b) => label(a).localeCompare(label(b)));
  else if (order === 'za') arr = cards.slice().sort((a, b) => label(b).localeCompare(label(a)));
  else if (order === 'category') arr = cards.slice().sort((a, b) => cat(a).localeCompare(cat(b)) || label(a).localeCompare(label(b)));
  arr.forEach((c) => grid.appendChild(c));
  if (typeof updatePageLimit === 'function') updatePageLimit();
}


/* Real hero demo: generates a sample image, converts it locally, shows the result. */
function createDemoFile() {
  const c = document.createElement('canvas'); c.width = 1200; c.height = 800;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1200, 800);
  g.addColorStop(0, '#6d28d9'); g.addColorStop(0.55, '#4f46e5'); g.addColorStop(1, '#06b6d4');
  x.fillStyle = g; x.fillRect(0, 0, 1200, 800);
  x.fillStyle = 'rgba(255,255,255,.16)';
  x.beginPath(); x.arc(950, 180, 210, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(220, 640, 150, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#ffffff';
  x.beginPath(); x.roundRect ? x.roundRect(90, 90, 420, 250, 28) : x.rect(90, 90, 420, 250); x.fill();
  x.fillStyle = '#111827';
  x.font = '800 64px Inter, sans-serif'; x.fillText('FreeToolsPro', 120, 210);
  x.font = '400 32px Inter, sans-serif'; x.fillText('Sample demo image', 120, 270);
  return new Promise((res, rej) => c.toBlob((b) => b ? res(new File([b], 'demo-sample.png', { type: 'image/png' })) : rej(new Error('canvas')), 'image/png'));
}
async function runHeroDemo() {
  const conv = (typeof tools !== 'undefined') ? tools.find((t) => t.cfg.id === 'converter') : null;
  if (!conv) return;
  try {
    location.hash = '#converter';
    const file = await createDemoFile();
    if (conv.clear) conv.clear();
    conv.addFiles([file]);
    setTimeout(() => conv.run(), 250);
    setTimeout(() => document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 450);
  } catch (e) { toast(t('error.generic'), 'err'); }
}
function initHeroActions() {
  document.getElementById('hero-explore')?.addEventListener('click', () => {
    location.hash = '#library';
    setTimeout(() => document.getElementById('tool-grid-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  });
  document.getElementById('hero-demo')?.addEventListener('click', runHeroDemo);
  document.getElementById('promo-start')?.addEventListener('click', () => {
    location.hash = '#library';
    setTimeout(() => document.getElementById('tool-grid-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  });
  document.getElementById('cta2-start')?.addEventListener('click', () => {
    location.hash = '#library';
    setTimeout(() => document.getElementById('tool-grid-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  });
  document.getElementById('to-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.querySelectorAll('[data-hero-tool]').forEach((b) => b.addEventListener('click', () => openToolPage(b.dataset.heroTool)));
}

function initPremiumUI() {
  initHeroActions();
  fillMiniGrid('featured-grid', FEATURED);
  recordRecent();
  window.addEventListener('hashchange', recordRecent);

  document.querySelectorAll('[data-quick]').forEach((b) => b.addEventListener('click', () => {
    const input = document.getElementById('tool-search');
    if (input) input.value = b.dataset.quick;
    if (typeof handoffSearch === 'function' && handoffSearch(b.dataset.quick)) return;
    activeCategory = 'all';
    document.querySelectorAll('#category-pills .cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === 'all'));
    applyFilters();
  }));

  document.getElementById('tool-sort')?.addEventListener('change', sortGridCards);
  sortGridCards();

  // Lightweight scroll reveal (no library, disabled when unsupported).
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.premium-strip, .security-card, .footer-col, .info-section .step-card, .testi-card, .promo-banner').forEach((el) => {
      el.classList.add('reveal'); io.observe(el);
    });
  }
}
