/* FreeToolsPro Admin — dashboard extras, SEO view, Ads & Settings.
   Additive module: existing dashboard/app.js untouched. All Supabase reads
   are graceful: missing tables show a setup hint instead of errors. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function sb() { return window.supabase || null; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function whenReady(fn) {
    var tries = 0;
    (function poll() {
      if (sb()) return fn();
      if (++tries > 40) return;
      setTimeout(poll, 250);
    })();
  }

  /* ---- dashboard stat cards (appended to the existing #stat-grid) ---- */
  function addCard(id, label, value) {
    var grid = $('stat-grid'); if (!grid || $(id)) return;
    var d = document.createElement('div');
    d.className = 'stat-card'; d.id = id;
    d.innerHTML = '<div class="label">' + esc(label) + '</div><div class="value">' + esc(value) + '</div>';
    grid.appendChild(d);
  }
  function dashboardExtras() {
    var c = sb(); if (!c) return;
    c.from('tool_usage').select('tool_slug').limit(10000).then(function (res) {
      if (res.error || !res.data || !res.data.length) { addCard('dash-popular', 'Most used tool', '—'); return; }
      var counts = {};
      res.data.forEach(function (r) { counts[r.tool_slug] = (counts[r.tool_slug] || 0) + 1; });
      var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0];
      addCard('dash-popular', 'Most used tool', top + ' (' + counts[top] + ' uses)');
    });
    c.from('resources').select('downloads').then(function (res) {
      var total = 0;
      if (!res.error && res.data) res.data.forEach(function (r) { total += (+r.downloads || 0); });
      addCard('dash-downloads', 'Resource downloads', res.error ? '— (run schema)' : String(total));
    });
    c.from('blog_posts').select('slug', { count: 'exact', head: true }).eq('status', 'published').then(function (res) {
      addCard('dash-posts', 'Published posts', res.error ? '— (run schema)' : String(res.count || 0));
    });
  }

  /* ---- SEO view ---- */
  function seoView() {
    var smEl = $('seo-sitemap'), rbEl = $('seo-robots'), blEl = $('seo-broken');
    if (!smEl) return;
    fetch('../sitemap.xml').then(function (r) { return r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)); }).then(function (txt) {
      var n = (txt.match(/<loc>/g) || []).length;
      smEl.textContent = n + ' URLs indexed in sitemap';
    }).catch(function (e) { smEl.textContent = 'Sitemap check failed: ' + e.message; });
    fetch('../robots.txt').then(function (r) { return r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)); }).then(function (txt) {
      rbEl.textContent = txt.includes('Sitemap:') ? 'robots.txt OK · sitemap pointer present' : 'robots.txt present (no Sitemap line found)';
    }).catch(function (e) { rbEl.textContent = 'robots.txt check failed: ' + e.message; });
    fetch('../broken-links.json').then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)); }).then(function (j) {
      var list = (j && j.broken) || [];
      blEl.innerHTML = list.length
        ? '<ul>' + list.map(function (b) { return '<li>' + esc(b.file || b) + ' → ' + esc(b.href || b.url || '') + '</li>'; }).join('') + '</ul>'
        : 'No broken links found in last scan' + (j && j.generated_at ? ' (' + esc(j.generated_at) + ')' : '');
    }).catch(function () { blEl.textContent = 'Broken-links report not generated yet (run the site linkcheck)'; });
  }

  /* ---- Ads & Settings (single-row config tables with local fallback) ---- */
  function configMsg(id, text, ok) {
    var el = $(id); if (!el) return;
    el.textContent = text; el.style.color = ok ? '#15803d' : '#dc2626'; el.hidden = !text;
  }
  function loadConfig() {
    var c = sb(); if (!c) return;
    c.from('ads_settings').select('*').eq('id', 1).maybeSingle().then(function (res) {
      if (!res.error && res.data) { $('ads-pub').value = res.data.publisher_id || ''; $('ads-enabled').checked = !!res.data.ads_enabled; }
    });
    c.from('website_settings').select('*').eq('id', 1).maybeSingle().then(function (res) {
      if (!res.error && res.data) {
        $('set-name').value = res.data.site_name || '';
        $('set-email').value = res.data.contact_email || '';
        $('set-github').value = res.data.github_url || '';
        $('set-x').value = res.data.x_url || '';
      }
    });
  }
  function saveAds() {
    var row = { id: 1, publisher_id: $('ads-pub').value.trim(), ads_enabled: $('ads-enabled').checked, updated_at: new Date().toISOString() };
    try { localStorage.setItem('ftp-ads-settings', JSON.stringify(row)); } catch (e) {}
    var c = sb();
    if (!c) { configMsg('ads-msg', 'Saved locally (browser). Add the ads_settings table (schema.sql) to sync.', true); return; }
    c.from('ads_settings').upsert(row).then(function (res) {
      configMsg('ads-msg', res.error ? ('Saved locally; DB sync failed (' + res.error.message + ') — run schema.sql ads_settings section.') : 'Ads settings saved to database.', !res.error);
    });
  }
  function saveSettings() {
    var row = { id: 1, site_name: $('set-name').value.trim(), contact_email: $('set-email').value.trim(), github_url: $('set-github').value.trim(), x_url: $('set-x').value.trim(), updated_at: new Date().toISOString() };
    try { localStorage.setItem('ftp-site-settings', JSON.stringify(row)); } catch (e) {}
    var c = sb();
    if (!c) { configMsg('set-msg', 'Saved locally (browser). Add the website_settings table (schema.sql) to sync.', true); return; }
    c.from('website_settings').upsert(row).then(function (res) {
      configMsg('set-msg', res.error ? ('Saved locally; DB sync failed (' + res.error.message + ') — run schema.sql website_settings section.') : 'Website settings saved to database.', !res.error);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    whenReady(function () { dashboardExtras(); loadConfig(); });
    if ($('seo-sitemap')) {
      var navBtns = document.querySelectorAll('[data-nav="seo"]');
      navBtns.forEach(function (b) { b.addEventListener('click', function () { setTimeout(seoView, 50); }); });
      seoView();
    }
    var adsSave = $('ads-save'); if (adsSave) adsSave.addEventListener('click', saveAds);
    var setSave = $('set-save'); if (setSave) setSave.addEventListener('click', saveSettings);
  });
})();
