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

const BASE_URL = 'https://freetoolsproz-lgtm.github.io/FreeToolsPro';
const ROOT = __dirname;
const LANGS = ['en', 'hi', 'ur', 'ar'];
const CATS = ['image', 'pdf', 'text', 'daily', 'dev'];
const CAT_LABEL = {
  image: 'Image Tools', pdf: 'PDF Tools', text: 'Text & Calculators',
  daily: 'Daily Utilities', dev: 'Developer Tools',
};
const CAT_BENEFIT = {
  image: 'Fast Private Image Editing',
  pdf: 'Free PDF Tools Online',
  text: 'Free Text & Calculator Tools',
  daily: 'Free Everyday Browser Tools',
  dev: 'Free Developer Tools Online',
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
  return 'Free Online ' + t.name + ' - ' + CAT_BENEFIT[t.cat] + ' | Free Tools Pro';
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
function overview(t) {
  return t.name + ' is a free, private, browser-based tool. ' + (t.desc || '') +
    ' Everything runs on your device - no upload and no sign-up.';
}
function steps() {
  return [
    'Open the tool and add your file or enter your text.',
    'Adjust the options on screen.',
    'Preview the result.',
    'Download or copy the output.',
  ];
}
function faqs(t) {
  return [
    ['Is ' + t.name + ' free to use?', 'Yes. ' + t.name + ' is completely free on Free Tools Pro, with no sign-up and no watermark.'],
    ['Is my data safe with ' + t.name + '?', 'Yes. It runs 100% in your browser - your files are never uploaded to a server.'],
    ['Does ' + t.name + ' work on mobile?', 'Yes. It works on Android, iPhone, tablet and desktop in any modern browser.'],
  ];
}

/* ---------------------------- SEO section HTML -------------------------- */
function seoSection(t) {
  const catHref = '../../#/category/' + t.cat + '-tools';
  return `
    <!-- ================= STATIC SEO CONTENT (Googlebot-readable) ========== -->
    <section class="tool-seo" aria-label="About this tool">
      <div class="tool-seo-inner">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../../">Home</a> <span class="sep">›</span> <a href="${catHref}">${CAT_LABEL[t.cat]}</a> <span class="sep">›</span> <span>${esc(t.name)}</span></nav>
        <h1>${esc(t.name)}</h1>
        <p>${esc(overview(t))}</p>
        <h2>How to Use</h2>
        <ol>${steps().map((s) => '<li>' + esc(s) + '</li>').join('')}</ol>
        <h2>FAQs</h2>
        ${faqs(t).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ')}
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
let pages = 0;
for (const t of TOOLS) {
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
for (const lang of LANGS) {
  add(BASE_URL + '/' + lang + '/', 'weekly', '0.7');
  for (const cat of CATS) add(BASE_URL + '/' + lang + '/' + cat + '/', 'weekly', '0.6');
  for (const t of TOOLS) add(BASE_URL + '/' + lang + '/' + t.slug + '/', 'weekly', '0.6');
}
for (const name of ['privacy', 'about', 'contact', 'terms']) add(BASE_URL + '/' + name + '/', 'monthly', '0.3');

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => '  <url><loc>' + u.loc + '</loc><lastmod>' + today + '</lastmod><changefreq>' + u.freq + '</changefreq><priority>' + u.pri + '</priority></url>').join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

const robots = 'User-agent: *\nAllow: /\n\nDisallow: /admin/\n\nSitemap: ' + BASE_URL + '/sitemap.xml\n';
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots, 'utf8');

console.log('Tool pages created:', pages);
console.log('Sitemap URLs:', urls.length);
console.log('BASE_URL:', BASE_URL);
