/* FreeToolsPro — live Website Settings applier (ultra upgrade).
   Loaded on every public page with `defer`. Reads cms_settings from Supabase
   (anonymous, public-read RLS) and applies real settings to the live site:
   colors, theme, fonts, hero copy, section visibility/order, tool visibility,
   language defaults, SEO defaults, maintenance mode, lazy loading and more.
   Failures are silent-by-design: the site always remains fully usable. */
(function () {
  'use strict';
  var KEY = 'ftp-settings-cache';
  var MAX_AGE = 60000; // 1 minute — settings appear live, cheap on API calls
  function css(selector, prop, value) {
    document.documentElement.style.setProperty('--' + prop, value);
  }
  function byId(id) { return document.getElementById(id); }
  function text(el, value) { if (el && value) el.textContent = value; }
  function apply(values) {
    try {
      // General + Design
      document.title = (values.meta_title && document.title.indexOf('FreeToolsPro') < 0)
        ? values.meta_title.replace('%s', document.title) : document.title;
      var md = document.querySelector('meta[name="description"]');
      if (md && values.meta_description) md.setAttribute('content', values.meta_description);
      if (md && values.tagline && !md.getAttribute('content')) md.setAttribute('content', values.tagline);
      var canonBase = values.canonical_base || 'https://freetoolspro.app';
      var canon = document.querySelector('link[rel="canonical"]');
      if (!canon && canonBase) {
        canon = document.createElement('link'); canon.rel = 'canonical';
        canon.href = canonBase + location.pathname; document.head.appendChild(canon);
      }
      if (values.robots_default) {
        var mr = document.querySelector('meta[name="robots"]');
        if (!mr) { mr = document.createElement('meta'); mr.name = 'robots'; document.head.appendChild(mr); }
        mr.setAttribute('content', values.robots_default);
      }
      // Brand assets (Settings > General). Only safe, validated URLs are used.
      if (values.logo_url && /^https:\/\/[^\s"'<>]+$/i.test(values.logo_url)) {
        var logo = document.querySelector('header img[alt*="logo" i], header .brand img, .site-logo img');
        if (logo) logo.src = values.logo_url;
      }
      if (values.favicon_url && /^https:\/\/[^\s"'<>]+$/i.test(values.favicon_url) && /favicon|icon/i.test(values.favicon_url)) {
        var icon = document.querySelector('link[rel="icon"], link[rel="apple-touch-icon"]');
        if (icon) icon.href = values.favicon_url;
      }
      var ogImg = document.querySelector('meta[property="og:image"]');
      if (!ogImg && values.og_image && /^https:\/\/[^\s"'<>]+$/i.test(values.og_image)) {
        ogImg = document.createElement('meta'); ogImg.setAttribute('property', 'og:image');
        document.head.appendChild(ogImg);
      }
      if (ogImg && values.og_image && /^https:\/\/[^\s"'<>]+$/i.test(values.og_image)) ogImg.setAttribute('content', values.og_image);
      // Header/footer layout preferences (Settings > Design)
      if (values.header_style && /^(solid|glass|gradient)$/.test(values.header_style)) {
        var hdr = document.querySelector('header');
        if (hdr) hdr.dataset.headerStyle = values.header_style;
      }
      if (values.footer_columns && /^[3-5]$/.test(values.footer_columns)) {
        var foot0 = document.querySelector('footer .site-foot-in, footer');
        if (foot0) foot0.style.gridTemplateColumns = 'repeat(' + values.footer_columns + ', minmax(0,1fr))';
      }
      if (/^#[0-9a-f]{6}$/i.test(values.theme_color || '')) {
        document.documentElement.style.setProperty('--primary', values.theme_color);
      }
      if (/^#[0-9a-f]{6}$/i.test(values.accent_color || '')) {
        document.documentElement.style.setProperty('--accent', values.accent_color);
      }
      if (/^#[0-9a-f]{6}$/i.test(values.primary_color || '')) {
        document.documentElement.style.setProperty('--primary', values.primary_color);
      }
      if (values.font_family && /^[a-zA-Z][a-zA-Z\s-]{0,40}$/.test(values.font_family)) {
        document.body.style.fontFamily = "'" + values.font_family + "', system-ui, sans-serif";
      }
      if (/^\d{1,2}px$/.test(values.card_radius || '')) {
        document.documentElement.style.setProperty('--radius', values.card_radius);
      }
      if (values.theme_default === 'dark' && !localStorage.getItem('pf-theme') && typeof setTheme === 'function') setTheme(true);
      if (values.theme_default === 'light' && !localStorage.getItem('pf-theme') && typeof setTheme === 'function') setTheme(false);
      if (values.reduce_motion) {
        var st = document.createElement('style');
        st.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}';
        document.head.appendChild(st);
      }
      if (values.lazy_images === false) {
        document.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.removeAttribute('loading'); });
      }

      // Homepage: hero copy, section visibility, section order
      if (values.hero_show === false) {
        var hero = document.querySelector('.hero-premium, .hero');
        if (hero) hero.style.display = 'none';
      }
      var heroTitle = document.querySelector('.hero-premium h1, .hero h1');
      if (heroTitle && values.hero_title) heroTitle.textContent = values.hero_title;
      var heroDesc = document.querySelector('.hero-premium p, .hero p');
      if (heroDesc && values.hero_description) heroDesc.textContent = values.hero_description;
      if (values.hero_search === false) {
        var finder = byId('tool-finder'); if (finder) finder.hidden = true;
      }
      var sectionMap = {
        popular: 'popular-section', categories: 'home-categories', ai: 'home-ai',
        resources: 'home-resources', trending: 'home-trending', added: 'home-added',
        blog: 'home-blog', downloads: 'home-downloads', featured: 'featured-section',
        trust: 'trust-strip', how: 'how-it-works', privacy: 'privacy-security', faq: 'faq'
      };
      if (values.blog_section === false) { var b = byId('home-blog'); if (b) b.hidden = true; }
      if (values.resources_section === false) { var r = byId('home-resources'); if (r) r.hidden = true; }
      if (values.trust_section === false) { var t = byId('trust-strip'); if (t) t.hidden = true; }
      Object.keys(sectionMap).forEach(function (k) {
        if (values['section_' + k] === false) { var el = byId(sectionMap[k]); if (el) el.hidden = true; }
      });
      if (values.section_order) {
        var main = document.querySelector('main');
        if (main) {
          var wanted = String(values.section_order).split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          var nodes = {};
          Array.prototype.forEach.call(main.children, function (ch) { if (ch.id) nodes[ch.id] = ch; });
          var appended = 0;
          wanted.forEach(function (id) {
            var n = nodes[id];
            if (n) { main.appendChild(n); appended++; }
          });
          // Keep unlisted sections below the ordered ones (never remove them)
          Array.prototype.forEach.call(main.children, function (ch) {
            if (ch.id && wanted.indexOf(ch.id) < 0) main.appendChild(ch);
          });
        }
      }
      var featureList = values.featured_tools ? String(values.featured_tools).split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [];
      if (featureList.length) {
        var grid = byId('featured-grid');
        if (grid && window.renderFeatureGrid) { try { window.renderFeatureGrid(featureList, grid); } catch (e) {} }
      }
      var popularList = values.popular_tools ? String(values.popular_tools).split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [];
      if (popularList.length) {
        var pgrid = document.querySelector('#popular-section .tool-grid, #popular-section .mini-grid');
        if (pgrid && window.renderFeatureGrid) { try { window.renderFeatureGrid(popularList, pgrid); } catch (e) {} }
      }

      // Tools flags: related tools / FAQ / copy-reset are CSS toggles (no logic change)
      var body = document.body;
      if (values.related_tools === false) body.classList.add('no-related-tools');
      if (values.tool_faq === false) body.classList.add('no-tool-faq');
      if (values.tool_copy_reset === false) body.classList.add('no-tool-actions');
      if (values.blog_enabled === false) {
        document.querySelectorAll('a[href*="/blog/"], [data-nav="blog"]').forEach(function (a) { a.style.display = 'none'; });
      }

      // Languages
      var langs = values.enabled_languages ? String(values.enabled_languages).split(',') : null;
      if (langs) {
        document.querySelectorAll('[data-lang]').forEach(function (b) {
          if (langs.indexOf(b.dataset.lang) < 0) b.style.display = 'none';
        });
      }
      var defLang = values.default_language;
      if (defLang && typeof I18N !== 'undefined' && I18N[defLang] && !localStorage.getItem('pf-lang') && typeof setLang === 'function') setLang(defLang, false);

      // Maintenance overlay (does not block admin)
      if (values.maintenance_mode === true && !location.pathname.match(/\/admin(\/|$)/) && !byId('cms-maintenance')) {
        var ov = document.createElement('div');
        ov.id = 'cms-maintenance';
        ov.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(15,23,42,.95);color:#fff;display:grid;place-items:center;text-align:center;padding:24px;font-size:18px';
        ov.textContent = values.maintenance_message || 'We will be back shortly.';
        document.body.appendChild(ov);
      }

      // Footer contact/social links
      var foot = document.querySelector('footer');
      if (foot && values.contact_email) {
        foot.querySelectorAll('a[href^="mailto:"]').forEach(function (a) { a.href = 'mailto:' + values.contact_email; });
      }
      // Social links (Settings > General) — appended once to footer nav only.
      if (foot) {
        var socialNav = foot.querySelector('nav');
        if (socialNav && !byId('cms-social-links')) {
          var wrap = document.createElement('span');
          wrap.id = 'cms-social-links';
          [['GitHub', values.github_url], ['X', values.x_url], ['Facebook', values.facebook_url], ['Instagram', values.instagram_url]].forEach(function (p) {
            if (!p[1] || !/^https:\/\/[^\s"'<>]+$/i.test(p[1])) return;
            var a = document.createElement('a');
            a.href = p[1]; a.textContent = p[0];
            a.rel = 'noopener noreferrer'; a.target = '_blank';
            wrap.appendChild(a);
          });
          if (wrap.children.length) socialNav.appendChild(wrap);
        }
      }
      // Tagline fallback: only used when the page has no explicit description.
      if (md && values.tagline && (!md.getAttribute('content') || !md.getAttribute('content').trim())) {
        md.setAttribute('content', values.tagline);
      }
      window.siteSettings = values;
      document.dispatchEvent(new CustomEvent('ftp:settings-applied', { detail: values }));
    } catch (e) { /* settings are additive; never break the site */ }
  }

  async function load() {
    try {
      if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY || String(window.SUPABASE_URL).indexOf('YOUR_') >= 0) return;
      var cached = null;
      try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
      var now = Date.now();
      if (cached && cached.at && now - cached.at < MAX_AGE && cached.values) {
        apply(cached.values);
        return;
      }
      var base = String(window.SUPABASE_URL).replace(/\/+$/, '');
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, 6000);
      var r = await fetch(base + '/rest/v1/cms_settings?select=key,value', {
        headers: { apikey: window.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + window.SUPABASE_ANON_KEY },
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (!r.ok) return;
      var rows = await r.json();
      var values = {};
      rows.forEach(function (row) { Object.keys(row.value || {}).forEach(function (k) { values[k] = row.value[k]; }); });
      try { localStorage.setItem(KEY, JSON.stringify({ at: now, values: values })); } catch (e) {}
      apply(values);
    } catch (e) { /* offline / no DB — site keeps working */ }
  }
  function refresh() { try { localStorage.removeItem(KEY); } catch (e) {} load(); }
  window.refreshSiteSettings = refresh;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load, { once: true });
  else load();
})();
