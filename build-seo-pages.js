#!/usr/bin/env node
/* ============================================================================
   FreeToolsPro SEO page generator.
   Creates a dedicated static page for every tool:
     /tools/<tool-slug>/index.html
   plus /sitemap.xml and /robots.txt.

   Usage:  node build-seo-pages.js

   >>> To change your domain, edit BASE_URL below (only place). <<<
   ============================================================================ */
'use strict';
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://freetoolspro.app';
const ROOT = __dirname;
const LANGS = ['en', 'hi', 'ur', 'ar'];
const CAT_LABEL = {
  image: 'Image Tools', pdf: 'PDF Tools', media: 'Video & Audio Tools',
  finance: 'Finance & Business Tools', education: 'Student & Education Tools',
  text: 'Text & Writing Tools', design: 'Design & Social Media Tools',
  docs: 'Documents & Office Tools', dev: 'Developer & SEO Tools',
  daily: 'Daily Utility Tools',
};
const CAT_BENEFIT = {
  image: 'Fast Private Image Editing', pdf: 'Free PDF Tools Online',
  media: 'Free Video & Audio Tools', finance: 'Free Finance Calculators',
  education: 'Free Student & Study Tools', text: 'Free Text & Writing Tools',
  design: 'Free Design & Social Tools', docs: 'Free Document & Office Tools',
  dev: 'Free Developer Tools Online', daily: 'Free Everyday Browser Tools',
};
const CAT_CONTEXT = {
  image: { who: 'designers, students, online sellers and anyone who edits photos', verb: 'edit, convert and optimise images', extra: 'Every image is drawn on a canvas inside your browser, so nothing is uploaded.' },
  pdf: { who: 'students, offices and anyone who works with documents', verb: 'merge, split, compress and edit PDF files', extra: 'PDF files are read and rewritten locally with pdf-lib and pdf.js.' },
  media: { who: 'creators, teachers and anyone recording audio or video', verb: 'record, trim and convert media', extra: 'Recording and conversion happen on your device using the browser Media APIs.' },
  finance: { who: 'students, freelancers, shoppers and small businesses', verb: 'calculate prices, loans, interest and earnings', extra: 'Every result updates as you type, so you can compare options quickly.' },
  education: { who: 'students, parents and teachers', verb: 'calculate grades, attendance and study plans', extra: 'It is handy for checking results before an exam or planning study hours.' },
  text: { who: 'writers, students, editors and developers', verb: 'format, count and clean text', extra: 'Your text never leaves the page - it is processed with plain JavaScript.' },
  design: { who: 'creators, marketers and social media users', verb: 'design posts, thumbnails and captions', extra: 'Everything is rendered in the browser, so drafts stay private.' },
  docs: { who: 'job seekers, freelancers and small offices', verb: 'create documents, invoices and codes', extra: 'Generated files are created on your device and downloaded directly.' },
  dev: { who: 'developers, testers and SEO specialists', verb: 'format code and data, check text and build meta files', extra: 'It is a quick utility belt for debugging without leaving the browser.' },
  daily: { who: 'everyone for everyday tasks', verb: 'convert units, dates and prices', extra: 'It is built to be fast on a phone as well as on a desktop.' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = (s) => String(s).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

/* ---------------------------- tool inventory ---------------------------- */
function readTools() {
  const tools = [];
  for (const m of indexHtml.matchAll(/<button class="tab-btn" data-route="([^"]+)" data-category="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g)) {
    const label = /<span[^>]*>([^<]*)<\/span>/.exec(m[3]);
    tools.push({ slug: m[1], cat: m[2], name: decode(label ? label[1] : m[1]), desc: '' });
  }
  for (const m of indexHtml.matchAll(/<section class="tool-panel" id="panel-([^"]+)"[^>]*>[\s\S]*?<p class="panel-desc"[^>]*>([^<]*)<\/p>/g)) {
    const t = tools.find((x) => x.slug === m[1]);
    if (t) t.desc = decode(m[2]).trim();
  }
  return tools;
}
const TOOLS = readTools();
if (!TOOLS.length) throw new Error('No tools found in index.html');

/* ---------------------------- SEO copy helpers -------------------------- */
function metaTitle(t) {
  const full = t.name + ' – Free Online | FreeToolsPro';
  return full.length < 60 ? full : t.name + ' | FreeToolsPro';
}
function clamp(s, min, max) {
  s = s.replace(/\s+/g, ' ').trim();
  const pads = [
    ' Free, private and browser-based - no uploads, no sign-up.',
    ' Works on mobile and desktop.',
  ];
  for (const pad of pads) { if (s.length < min) s = (s + pad).trim(); }
  if (s.length > max) {
    s = s.slice(0, max);
    const cut = s.lastIndexOf(' ');
    if (cut > min - 10) s = s.slice(0, cut);
    s = s.replace(/[\s.,;:-]+$/, '') + '.';
  }
  while (s.length > max) s = s.slice(0, max - 1).replace(/[\s.,;:-]+$/, '') + '.';
  return s;
}
function metaDesc(t) {
  const base = t.name + ' online for free. ' + (t.desc ? t.desc + ' ' : '') +
    '100% browser-based: private, fast and works on mobile.';
  return clamp(base, 140, 155);
}
function catInfo(t) {
  return CAT_CONTEXT[t.cat] || { who: 'anyone', verb: 'use this tool', extra: '' };
}
function aboutText(t) {
  const c = catInfo(t);
  const kw = (t.search || '').split(' ').filter(Boolean).slice(0, 4).join(', ');
  return t.name + ' is a free, browser-based ' + (CAT_LABEL[t.cat] || 'online tool') + ' built for ' + c.who + '. '
    + (t.desc ? t.desc + ' ' : '')
    + 'You can ' + c.verb + ' directly in ' + t.name + ' without installing an app or creating an account. '
    + c.extra + ' '
    + 'Because everything runs client-side, your files and text are processed on your own device and are never sent to a server. '
    + (kw ? 'It covers ' + kw + ' and similar tasks. ' : '')
    + t.name + ' is part of FreeToolsPro, a collection of 100+ free utilities that work on Android, iPhone, tablets and desktop browsers.';
}
function steps(t) {
  const c = catInfo(t);
  return [
    'Open ' + t.name + ' from the tools library - no sign-up or download is needed.',
    'Add your file or paste your text, then adjust the options shown on screen.',
    'Check the preview or result and ' + c.verb + ' as needed.',
    'Download or copy the finished output - it is ready instantly.',
  ];
}
function faqs(t) {
  const c = catInfo(t);
  return [
    ['Is ' + t.name + ' free to use?', 'Yes. ' + t.name + ' is completely free on FreeToolsPro, with no sign-up, no watermark and no hidden limit.'],
    ['Is my data safe with ' + t.name + '?', 'Yes. ' + t.name + ' runs 100% in your browser. Your files and text are processed on your device and are never uploaded to a server.'],
    ['Does ' + t.name + ' work on mobile?', 'Yes. It works on Android, iPhone, tablet and desktop in any modern browser, and the layout adapts to small screens.'],
    ['Do I need to install anything?', 'No. ' + t.name + ' is a web tool - just open the page and start. It also works offline after the page has loaded once.'],
    ['What can I do with ' + t.name + '?', (t.desc || 'It is a quick browser utility') + ' It is designed for ' + c.who + '.'],
  ];
}

/* ---------------------------- SEO section HTML -------------------------- */
function seoSection(t) {
  const catHref = '../../#/category/' + t.cat + '-tools';
  const related = TOOLS.filter((x) => x.cat === t.cat && x.slug !== t.slug).slice(0, 3);
  const faqHtml = faqs(t).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ');
  const features = [
    'Runs 100% client-side - no files are uploaded to a server.',
    'Free to use, with no account, watermark or daily limit.',
    'Works on mobile and desktop in any modern browser.',
    'Instant results - processing happens on your device.',
    'Your privacy: nothing is stored after you close the page.',
  ];
  return `
    <!-- ================= STATIC SEO CONTENT (Googlebot-readable) ========== -->
    <section class="tool-seo" aria-label="About this tool">
      <div class="tool-seo-inner">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../../">Home</a> <span class="sep">›</span> <a href="${catHref}">${CAT_LABEL[t.cat]}</a> <span class="sep">›</span> <span>${esc(t.name)}</span></nav>
        <h1>${esc(t.name)}</h1>
        <h2>About This Tool</h2>
        <p>${esc(aboutText(t))}</p>
        <h2>How to Use</h2>
        <ol>${steps(t).map((s) => '<li>' + esc(s) + '</li>').join('')}</ol>
        <h2>Key Features &amp; Privacy</h2>
        <ul>${features.map((f) => '<li>' + esc(f) + '</li>').join('')}</ul>
        <p>${esc(t.name)} is a private alternative to upload-based websites: your data stays with you, and the tool keeps working without a connection once it has loaded.</p>
        <h2>FAQs</h2>
        ${faqHtml}
        ${related.length ? '<h2>Related Tools</h2>\n        <ul class="tool-seo-related">' + related.map((x) => '<li><a href="../' + x.slug + '/">' + esc(x.name) + '</a></li>').join('') + '</ul>' : ''}
        <a class="tool-seo-back" href="../../#/library">← All Tools</a>
        <a class="tool-seo-back" href="${catHref}">${CAT_LABEL[t.cat]}</a>
      </div>
    </section>

`;
}

/* ---------------------------- structured data --------------------------- */
function jsonLd(t) {
  const url = BASE_URL + '/tools/' + t.slug + '/';
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: t.name,
        url: url,
        description: metaDesc(t),
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs(t).map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  }, null, 2);
}

/* ---------------------------- page assembly ----------------------------- */
function buildPage(t) {
  const url = BASE_URL + '/tools/' + t.slug + '/';
  const title = metaTitle(t);
  const desc = metaDesc(t);
  let html = indexHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(title) + '</title>');
  html = html.replace(/<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="' + esc(desc) + '" />');
  html = html.replace(/\s*<link rel="canonical"[^>]*>/g, '');
  html = html.replace(/\s*<meta (?:property|name)="(?:og|twitter):[^"]*"[^>]*>/g, '');
  const social = `
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="FreeToolsPro" />
  <meta property="og:title" content="${esc(t.name)} - Free Online Tool" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${esc(t.name)} - Free Online Tool" />
  <meta name="twitter:description" content="${esc(desc)}" />`;
  html = html.replace(/(<meta name="description"[^>]*>)/, '$1' + social);

  // AdSense verification placeholder (commented) in <head>.
  if (!html.includes('googlesyndication')) {
    html = html.replace('</head>', '  <!-- Google AdSense: replace pub-XXXXXXXXXXXXXXXX and uncomment.\n  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>\n  -->\n</head>');
  }

  // body marker: open that tool immediately
  html = html.replace('<body class="min-h-screen antialiased selection:bg-indigo-500/30">',
    '<body data-tool-page="' + t.slug + '" data-view="tool" class="min-h-screen antialiased selection:bg-indigo-500/30">');

  // ---- pre-paint state: never flash the default tool or the home sections ----
  // The workspace is the point of this page, so show it from the first paint.
  html = html.replace(' id="workspace" hidden>', ' id="workspace">');
  // Exactly one panel is visible in the raw HTML: this page's own tool.
  html = html.replace(/<section class="tool-panel" id="panel-([^"]+)"([^>]*)>/g, (m, slug, attrs) => {
    const clean = attrs.replace(/\s+hidden(?=\s|$)/g, '');
    return '<section class="tool-panel" id="panel-' + slug + '"' + clean + (slug === t.slug ? '' : ' hidden') + '>';
  });
  // Home-only sections start hidden, matching what setView('tool') leaves.
  ['home-categories', 'featured-section', 'trust-strip', 'tool-grid-section'].forEach((id) => {
    const re = new RegExp('(<[a-z]+[^>]*\\bid="' + id + '"[^>]*)(>)');
    html = html.replace(re, (m, head, end) => (/\shidden(\s|$)/.test(head) ? m : head + ' hidden' + end));
  });

  // single H1: demote the marketing hero heading
  if ((html.match(/<h1[\s>]/g) || []).length === 1) {
    const i = html.search(/<h1[\s>]/);
    html = html.slice(0, i) + '<div' + html.slice(i + 3);
    const j = html.indexOf('</h1>', i);
    if (j > 0) html = html.slice(0, j) + '</div>' + html.slice(j + 5);
  }

  // replace the site-level JSON-LD with per-tool structured data
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
  html = html.replace('</body>', '<script type="application/ld+json">\n' + jsonLd(t) + '\n</script>\n</body>');

  // static SEO content below the tool workspace
  const marker = '    <!-- ======================= HOW IT WORKS';
  if (!html.includes(marker)) throw new Error('HOW IT WORKS marker missing');
  html = html.replace(marker, seoSection(t) + marker);

  // shared assets stay in the root: make every local href/src relative to it
  html = html.replace(/(href|src)="(?!https?:|data:|#|mailto:|\/\/|\.\.\/|\/)([^"]+)"/g,
    (m, attr, u) => attr + '="../../' + u + '"');
  return html;
}

/* ---------------------------- write everything -------------------------- */
const ONLY_SLUG = process.argv[2] || ''; // optional: node build-seo-pages.js <slug> regenerates one page only
let pages = 0;
for (const t of TOOLS) {
  if (ONLY_SLUG && t.slug !== ONLY_SLUG) continue;
  const dir = path.join(ROOT, 'tools', t.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildPage(t), 'utf8');
  pages++;
}

// sanity: every description within the requested 140-155 range
const bad = TOOLS.filter((t) => { const n = metaDesc(t).length; return n < 140 || n > 155; });
if (bad.length) console.warn('WARNING: descriptions out of range:', bad.map((t) => t.slug).join(', '));

/* ------------------------------- sitemap -------------------------------- */
const today = new Date().toISOString().slice(0, 10);
const urls = [];
const add = (loc, freq, pri) => urls.push({ loc, freq, pri });
add(BASE_URL + '/', 'daily', '1.0');
for (const t of TOOLS) add(BASE_URL + '/tools/' + t.slug + '/', 'weekly', '0.8');
for (const name of ['privacy-policy.html', 'about.html', 'contact.html', 'terms.html', 'disclaimer.html', 'tool-descriptions.html']) add(BASE_URL + '/' + name, 'monthly', '0.3');

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => '  <url><loc>' + u.loc + '</loc><lastmod>' + today + '</lastmod><changefreq>' + u.freq + '</changefreq><priority>' + u.pri + '</priority></url>').join('\n') +
  '\n</urlset>\n';
// The complete sitemap is generated by build-sitemap.py (all tool/mirror/blog/resource/category pages).
// Do NOT overwrite it with this short list.
// if (!ONLY_SLUG) fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

const robots = 'User-agent: *\nAllow: /\n\nDisallow: /admin/\nDisallow: /README.md\nDisallow: /ADMIN_SETUP.md\nDisallow: /build-seo-pages.js\nDisallow: /supabase/\nDisallow: /COMPLETE_TOOL_INVENTORY.md\nDisallow: /EXISTING_FEATURES.md\nDisallow: /BUGS_AND_ERRORS.md\nDisallow: /SEO_AUDIT.md\nDisallow: /PERFORMANCE_AUDIT.md\nDisallow: /SECURITY_AUDIT.md\nDisallow: /NEW_FEATURES_GAP_ANALYSIS.md\nDisallow: /IMPLEMENTATION_ROADMAP.md\nDisallow: /TOOL_TEST_REPORT.md\nDisallow: /blog-data.json\nDisallow: /build-blog.py\nDisallow: /SEO_IMPLEMENTATION_REPORT.md\nDisallow: /RESOURCES_IMPLEMENTATION_REPORT.md\nDisallow: /FINAL_SEO_REPORT.md\nDisallow: /FINAL_SECURITY_REPORT.md\nDisallow: /FINAL_PERFORMANCE_REPORT.md\nDisallow: /FINAL_DEPLOYMENT_REPORT.md\nDisallow: /FINAL_TOOL_TEST_REPORT.md\nDisallow: /ADMIN_PANEL_IMPLEMENTATION_REPORT.md\nDisallow: /ULTRA_UPGRADE_AUDIT.md\nDisallow: /FREETOOLSPRO_FINAL_UPGRADE_REPORT.md\nDisallow: /AI_TOOLS_IMPLEMENTATION_REPORT.md\nDisallow: /HOMEPAGE_ADMIN_REPORT.md\nDisallow: /broken-links.json\nDisallow: /build-resources.py\nDisallow: /BLOG_IMPLEMENTATION_REPORT.md\nDisallow: /resources-data.json\nDisallow: /build-resources.py\n\nUser-agent: Googlebot\nAllow: /\nDisallow: /admin/\nDisallow: /README.md\nDisallow: /ADMIN_SETUP.md\nDisallow: /build-seo-pages.js\nDisallow: /supabase/\nDisallow: /COMPLETE_TOOL_INVENTORY.md\nDisallow: /EXISTING_FEATURES.md\nDisallow: /BUGS_AND_ERRORS.md\nDisallow: /SEO_AUDIT.md\nDisallow: /PERFORMANCE_AUDIT.md\nDisallow: /SECURITY_AUDIT.md\nDisallow: /NEW_FEATURES_GAP_ANALYSIS.md\nDisallow: /IMPLEMENTATION_ROADMAP.md\nDisallow: /TOOL_TEST_REPORT.md\nDisallow: /blog-data.json\nDisallow: /build-blog.py\nDisallow: /SEO_IMPLEMENTATION_REPORT.md\nDisallow: /RESOURCES_IMPLEMENTATION_REPORT.md\nDisallow: /FINAL_SEO_REPORT.md\nDisallow: /FINAL_SECURITY_REPORT.md\nDisallow: /FINAL_PERFORMANCE_REPORT.md\nDisallow: /FINAL_DEPLOYMENT_REPORT.md\nDisallow: /FINAL_TOOL_TEST_REPORT.md\nDisallow: /ADMIN_PANEL_IMPLEMENTATION_REPORT.md\nDisallow: /ULTRA_UPGRADE_AUDIT.md\nDisallow: /FREETOOLSPRO_FINAL_UPGRADE_REPORT.md\nDisallow: /AI_TOOLS_IMPLEMENTATION_REPORT.md\nDisallow: /HOMEPAGE_ADMIN_REPORT.md\nDisallow: /broken-links.json\nDisallow: /build-resources.py\nDisallow: /BLOG_IMPLEMENTATION_REPORT.md\nDisallow: /resources-data.json\nDisallow: /build-resources.py\n\nUser-agent: Mediapartners-Google\nAllow: /\nDisallow: /admin/\nDisallow: /README.md\nDisallow: /ADMIN_SETUP.md\nDisallow: /build-seo-pages.js\nDisallow: /supabase/\nDisallow: /COMPLETE_TOOL_INVENTORY.md\nDisallow: /EXISTING_FEATURES.md\nDisallow: /BUGS_AND_ERRORS.md\nDisallow: /SEO_AUDIT.md\nDisallow: /PERFORMANCE_AUDIT.md\nDisallow: /SECURITY_AUDIT.md\nDisallow: /NEW_FEATURES_GAP_ANALYSIS.md\nDisallow: /IMPLEMENTATION_ROADMAP.md\nDisallow: /TOOL_TEST_REPORT.md\nDisallow: /blog-data.json\nDisallow: /build-blog.py\nDisallow: /SEO_IMPLEMENTATION_REPORT.md\nDisallow: /RESOURCES_IMPLEMENTATION_REPORT.md\nDisallow: /FINAL_SEO_REPORT.md\nDisallow: /FINAL_SECURITY_REPORT.md\nDisallow: /FINAL_PERFORMANCE_REPORT.md\nDisallow: /FINAL_DEPLOYMENT_REPORT.md\nDisallow: /FINAL_TOOL_TEST_REPORT.md\nDisallow: /ADMIN_PANEL_IMPLEMENTATION_REPORT.md\nDisallow: /ULTRA_UPGRADE_AUDIT.md\nDisallow: /FREETOOLSPRO_FINAL_UPGRADE_REPORT.md\nDisallow: /AI_TOOLS_IMPLEMENTATION_REPORT.md\nDisallow: /HOMEPAGE_ADMIN_REPORT.md\nDisallow: /broken-links.json\nDisallow: /build-resources.py\nDisallow: /BLOG_IMPLEMENTATION_REPORT.md\nDisallow: /resources-data.json\nDisallow: /build-resources.py\n\nSitemap: ' + BASE_URL + '/sitemap.xml\n';
if (!ONLY_SLUG) fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots, 'utf8');

console.log('Tool pages created:', pages);
console.log('Sitemap URLs:', urls.length);
console.log('BASE_URL:', BASE_URL);
