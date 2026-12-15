/* FreeToolsPro Admin — CMS system modules (Phase 9): users & roles,
   analytics view, languages, appearance, menus, feedback, backup/restore
   and SEO overrides. All values come from Supabase / live site files. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function sb() { return window.supabase || null; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function showMsg(el, text, ok) {
    if (!el) return;
    el.textContent = text;
    el.style.color = ok ? '#15803d' : '#dc2626';
    el.hidden = !text;
  }
  function downloadJSON(filename, obj) {
    var blob = new Blob([JSON.stringify(obj, null, 1)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  var PRETTY = { super_admin: 'Super Admin', administrator: 'Administrator', editor: 'Editor', author: 'Author', viewer: 'Viewer' };

  /* ---------------- users & roles ---------------- */
  var allUsers = [];
  async function loadUsers() {
    var c = sb(), list = $('users-list');
    if (!c || !list) return;
    var cur = $('users-current');
    if (cur) cur.innerHTML = window.CMS_EMAIL
      ? 'You are signed in as <b>' + esc(window.CMS_EMAIL) + '</b> · Role: <b>' + esc(PRETTY[window.CMS_ROLE] || window.CMS_ROLE || '…') + '</b>'
      : 'Checking your role…';
    var adm = await c.from('admin_users').select('email');
    var rol = await c.from('user_roles').select('*');
    if (adm.error && rol.error) { list.innerHTML = '<p class="muted">Could not load users: ' + esc(adm.error.message || rol.error.message) + ' (run RUN_THIS_CMS.sql)</p>'; return; }
    var map = {};
    (rol.data || []).forEach(function (r) { map[r.email] = { email: r.email, role: r.role, source: 'user_roles' }; });
    (adm.data || []).forEach(function (r) { map[r.email] = { email: r.email, role: 'super_admin', source: 'admin_users' }; });
    allUsers = Object.keys(map).sort().map(function (k) { return map[k]; });
    var isSuper = window.CMS_ROLE === 'super_admin';
    list.innerHTML = allUsers.length ? '<table class="cms-table"><thead><tr><th>Email</th><th>Role</th><th>Source</th><th></th></tr></thead><tbody>' +
      allUsers.map(function (u) {
        var self = u.email === window.CMS_EMAIL;
        return '<tr><td>' + esc(u.email) + (self ? ' <small class="muted">(you)</small>' : '') + '</td><td>' + esc(PRETTY[u.role] || u.role) + '</td><td>' + esc(u.source) + '</td><td style="white-space:nowrap">' +
          (isSuper
            ? '<select data-ur-role="' + esc(u.email) + '">' + ['super_admin', 'administrator', 'editor', 'author', 'viewer'].map(function (r) { return '<option value="' + r + '"' + (r === u.role ? ' selected' : '') + '>' + PRETTY[r] + '</option>'; }).join('') + '</select> ' +
              '<button type="button" class="btn btn-ghost btn-sm danger" data-ur-del="' + esc(u.email) + '">Remove</button>'
            : '<span class="muted">—</span>') +
          '</td></tr>';
      }).join('') + '</tbody></table>'
      : '<p class="muted">No dashboard users yet.</p>';
  }
  async function saveRole(email, role) {
    var c = sb(), msg = $('ur-msg');
    if (!c) return;
    email = (email || '').trim().toLowerCase();
    if (!email || email.indexOf('@') < 1) { showMsg(msg, 'Enter a valid email.', false); return; }
    var supers = allUsers.filter(function (u) { return u.role === 'super_admin'; });
    var current = allUsers.find(function (u) { return u.email === email; });
    if (email === window.CMS_EMAIL && role !== 'super_admin') { showMsg(msg, 'You cannot demote your own Super Admin account.', false); loadUsers(); return; }
    if (current && current.role === 'super_admin' && role !== 'super_admin' && supers.length <= 1) { showMsg(msg, 'Cannot remove the last Super Admin.', false); loadUsers(); return; }
    if (role === 'super_admin') {
      var r1 = await c.from('admin_users').upsert({ email: email, role: 'admin' }, { onConflict: 'email' });
      if (r1.error) { showMsg(msg, 'Save failed: ' + r1.error.message, false); return; }
      await c.from('user_roles').delete().eq('email', email);
    } else {
      var r2 = await c.from('user_roles').upsert({ email: email, role: role, created_by: window.CMS_EMAIL || '', updated_at: new Date().toISOString() }, { onConflict: 'email' });
      if (r2.error) { showMsg(msg, 'Save failed: ' + r2.error.message, false); return; }
      if (current && current.role === 'super_admin') await c.from('admin_users').delete().eq('email', email);
    }
    showMsg(msg, 'Role saved for ' + email + ': ' + PRETTY[role], true);
    if (window.CMS_refreshRole) window.CMS_refreshRole();
    loadUsers();
  }
  async function deleteUser(email) {
    var c = sb(), msg = $('ur-msg');
    if (!window.confirm('Remove dashboard access for ' + email + '? (Their Supabase Auth login account itself is not deleted.)')) return;
    if (email === window.CMS_EMAIL) { showMsg(msg, 'You cannot remove your own account.', false); return; }
    var supers = allUsers.filter(function (u) { return u.role === 'super_admin'; });
    var current = allUsers.find(function (u) { return u.email === email; });
    if (current && current.role === 'super_admin' && supers.length <= 1) { showMsg(msg, 'Cannot remove the last Super Admin.', false); return; }
    await c.from('user_roles').delete().eq('email', email);
    var r = await c.from('admin_users').delete().eq('email', email);
    showMsg(msg, r.error ? ('Remove failed: ' + r.error.message) : 'Removed: ' + email, !r.error);
    loadUsers();
  }

  /* ---------------- analytics view ---------------- */
  function hrows(pairs) {
    return pairs.length ? pairs.map(function (p) {
      return '<div class="hrow"><span class="hrow-label">' + esc(p[0]) + '</span><span class="hrow-val">' + esc(p[1]) + '</span></div>';
    }).join('') : '<p class="muted">No data in this range.</p>';
  }
  function topCounts(rows, keyFn, n) {
    var m = {};
    rows.forEach(function (r) { var k = keyFn(r); if (k) m[k] = (m[k] || 0) + 1; });
    return Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, n || 10);
  }
  async function loadAnalytics() {
    var c = sb();
    if (!c || !$('an-cards')) return;
    var days = $('an-range') ? $('an-range').value : '30';
    var since = days === 'all' ? null : new Date(Date.now() - parseInt(days, 10) * 86400000).toISOString();
    function ranged(q) { return since ? q.gte('created_at', since) : q; }
    var pv = await ranged(c.from('page_visits').select('path,source,visitor_id,created_at')).limit(10000);
    var tu = await ranged(c.from('tool_usage').select('tool,created_at')).limit(10000);
    var vs = await ranged(c.from('visitors').select('id,country,created_at')).limit(10000);
    var uniqueVisitors = {};
    (pv.data || []).forEach(function (r) { if (r.visitor_id) uniqueVisitors[r.visitor_id] = 1; });
    var cards = [
      ['Page Views', (pv.data || []).length],
      ['Unique Visitors', Object.keys(uniqueVisitors).length],
      ['New Visitor Records', (vs.data || []).length],
      ['Tool Uses', (tu.data || []).length]
    ];
    $('an-cards').innerHTML = cards.map(function (x) {
      return '<div class="stat-card"><div class="label">' + esc(x[0]) + (since ? ' (range)' : ' (all time)') + '</div><div class="value">' + x[1] + '</div></div>';
    }).join('');
    $('an-tools').innerHTML = hrows(topCounts(tu.data || [], function (r) { return r.tool; }));
    $('an-sources').innerHTML = hrows(topCounts(pv.data || [], function (r) { return r.source || 'direct'; }));
    $('an-countries').innerHTML = hrows(topCounts(vs.data || [], function (r) { return r.country; }));
    var postCounts = {};
    (pv.data || []).forEach(function (r) {
      var m = String(r.path || '').match(/\/blog\/([^/?#]+)/);
      if (m) postCounts[m[1]] = (postCounts[m[1]] || 0) + 1;
    });
    $('an-posts').innerHTML = hrows(Object.keys(postCounts).map(function (k) { return [k, postCounts[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 10));
    var dl = await c.from('resources').select('slug,title,downloads').order('downloads', { ascending: false }).limit(10);
    $('an-downloads').innerHTML = dl.error
      ? '<p class="muted">Could not load resources: ' + esc(dl.error.message) + '</p>'
      : hrows((dl.data || []).map(function (r) { return [r.title || r.slug, r.downloads || 0]; }));
  }

  /* ---------------- languages ---------------- */
  async function getCmsSetting(key) {
    var c = sb();
    if (!c) return null;
    try {
      var r = await c.from('cms_settings').select('value').eq('key', key).maybeSingle();
      return (!r.error && r.data) ? r.data.value : null;
    } catch (e) { return null; }
  }
  async function setCmsSetting(key, value) {
    var c = sb();
    if (!c) return { error: new Error('Supabase not ready') };
    return c.from('cms_settings').upsert({ key: key, value: value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  }
  function parseI18nCoverage(src) {
    var segStart = src.indexOf('const I18N');
    if (segStart < 0) return null;
    var seg = src.slice(segStart);
    var marks = {};
    ['en', 'ur', 'ar', 'hi'].forEach(function (lg) {
      var m = seg.match(new RegExp('\\n  ' + lg + ': \\{'));
      if (m) marks[lg] = m.index;
    });
    if (!marks.en) return null;
    var order = Object.keys(marks).sort(function (a, b) { return marks[a] - marks[b]; });
    var out = {}, enKeys = null;
    order.forEach(function (lg, i) {
      var off = marks[lg];
      var end;
      if (i + 1 < order.length) end = marks[order[i + 1]];
      else { var m2 = seg.slice(off).match(/\n\};/); end = m2 ? off + m2.index : off + 20000; }
      var keys = {};
      seg.slice(off, end).replace(/'([^']+)'\s*:/g, function (_, k) { keys[k] = 1; return _; });
      out[lg] = Object.keys(keys);
      if (lg === 'en') enKeys = out[lg];
    });
    return { keys: out, en: enKeys || [] };
  }
  async function loadLanguages() {
    var body = $('lang-body');
    if (!body) return;
    try {
      var src = await (await fetch('../app.js')).text();
      var cov = parseI18nCoverage(src);
      var mirrors = { en: 0, hi: 0, ur: 0, ar: 0 };
      try {
        var sm = await (await fetch('../sitemap.xml')).text();
        var locs = sm.match(/<loc>[^<]+<\/loc>/g) || [];
        locs.forEach(function (l) {
          ['en', 'hi', 'ur', 'ar'].forEach(function (lg) { if (l.indexOf('/' + lg + '/') >= 0) mirrors[lg]++; });
        });
      } catch (e) {}
      if (!cov) { body.innerHTML = '<p class="muted">Could not parse app.js language dictionary.</p>'; return; }
      var enSet = {};
      cov.en.forEach(function (k) { enSet[k] = 1; });
      var NAMES = { en: 'English', ur: 'Urdu (RTL)', hi: 'Hindi', ar: 'Arabic (RTL)' };
      body.innerHTML = '<table class="cms-table"><thead><tr><th>Language</th><th>UI keys</th><th>Missing vs English</th><th>Coverage</th><th>Localized pages (sitemap)</th></tr></thead><tbody>' +
        ['en', 'ur', 'hi', 'ar'].map(function (lg) {
          var keys = cov.keys[lg] || [];
          var missing = keys.length && lg !== 'en' ? cov.en.filter(function (k) { return keys.indexOf(k) < 0; }).length : 0;
          var pct = cov.en.length ? Math.round(((cov.en.length - missing) / cov.en.length) * 100) : 100;
          return '<tr><td><b>' + esc(NAMES[lg]) + '</b></td><td>' + keys.length + '</td><td>' + missing + '</td>' +
            '<td><div class="lang-bar"><div style="width:' + pct + '%"></div></div> ' + pct + '%</td><td>' + mirrors[lg] + '</td></tr>';
        }).join('') + '</tbody></table>' +
        '<p class="muted">Base dictionary keys counted live from app.js (additional string packs may add keys at runtime). Mirror counts are URLs in sitemap.xml per language prefix.</p>';
      var mirEl = $('lang-mirrors');
      if (mirEl) mirEl.textContent = 'Localized sitemap URLs — EN: ' + mirrors.en + ' · UR: ' + mirrors.ur + ' · HI: ' + mirrors.hi + ' · AR: ' + mirrors.ar + '.';
    } catch (e) {
      body.innerHTML = '<p class="muted">Coverage check failed: ' + esc(e.message || e) + '</p>';
    }
    var cfg = await getCmsSetting('languages');
    if (cfg) {
      document.querySelectorAll('.lang-enabled').forEach(function (cb) {
        if (cb.dataset.langCode === 'en') return;
        if (cfg.enabled && cfg.enabled[cb.dataset.langCode] === false) cb.checked = false;
      });
      var def = $('lang-default'); if (def && cfg.default) def.value = cfg.default;
    }
  }
  async function saveLanguages() {
    var enabled = { en: true };
    document.querySelectorAll('.lang-enabled').forEach(function (cb) {
      if (cb.dataset.langCode !== 'en') enabled[cb.dataset.langCode] = !!cb.checked;
    });
    var res = await setCmsSetting('languages', { enabled: enabled, default: $('lang-default').value || '' });
    showMsg($('lang-msg'), res.error ? ('Save failed: ' + res.error.message) : 'Language settings saved.', !res.error);
  }

  /* ---------------- appearance ---------------- */
  var HOME_SECTIONS = [
    ['popular-section', 'Popular Tools'], ['featured-section', 'Featured Tools'],
    ['home-ai', 'AI Tools'], ['home-resources', 'Free Resources'],
    ['home-trending', 'Trending Tools'], ['home-added', 'Recently Added'],
    ['home-blog', 'Latest Blog Articles'], ['home-downloads', 'Featured Downloads'],
    ['home-categories', 'All Tools Categories'], ['how-it-works', 'How It Works'],
    ['privacy-security', 'Privacy & Security'], ['testimonials', 'Testimonials'], ['faq', 'FAQ']
  ];
  function renderHomeSections(saved) {
    var box = $('ap-sections');
    if (!box) return;
    box.innerHTML = HOME_SECTIONS.map(function (s) {
      var on = !saved || saved[s[0]] !== false;
      return '<label><input type="checkbox" class="ap-section" data-section="' + esc(s[0]) + '" ' + (on ? 'checked' : '') + '> ' + esc(s[1]) + ' <small class="muted">(#' + esc(s[0]) + ')</small></label>';
    }).join('');
  }
  async function loadAppearance() {
    var ap = await getCmsSetting('appearance');
    if (ap) {
      if (ap.color) { $('ap-color').value = ap.color; $('ap-color-text').value = ap.color; }
      if (ap.font) $('ap-font').value = ap.font;
      if (ap.logo) $('ap-logo').value = ap.logo;
      if (ap.favicon) $('ap-favicon').value = ap.favicon;
    }
    renderHomeSections(await getCmsSetting('homepage_sections'));
    var maint = await getCmsSetting('maintenance');
    if (maint) {
      $('ap-maint').checked = !!maint.enabled;
      $('ap-maint-msg-input').value = maint.message || '';
    }
  }
  async function saveAppearance() {
    var r1 = await setCmsSetting('appearance', {
      color: $('ap-color').value, font: $('ap-font').value,
      logo: $('ap-logo').value.trim(), favicon: $('ap-favicon').value.trim()
    });
    var secs = {};
    document.querySelectorAll('.ap-section').forEach(function (cb) { secs[cb.dataset.section] = !!cb.checked; });
    var r2 = await setCmsSetting('homepage_sections', secs);
    var r3 = await setCmsSetting('maintenance', { enabled: $('ap-maint').checked, message: $('ap-maint-msg-input').value.trim() });
    var err = (r1 && r1.error) || (r2 && r2.error) || (r3 && r3.error);
    showMsg($('ap-msg'), err ? ('Save failed: ' + err.message) : 'Appearance saved.', !err);
  }

  /* ---------------- menus ---------------- */
  function menuRow(label, url) {
    var d = document.createElement('div');
    d.className = 'menu-row-inputs';
    d.innerHTML = '<input type="text" data-m="label" placeholder="Label" value="' + esc(label || '') + '">' +
      '<input type="text" data-m="url" placeholder="URL (https://… or /path/)" value="' + esc(url || '') + '">' +
      '<button type="button" class="btn btn-ghost btn-sm danger" data-menu-del>Remove</button>';
    return d;
  }
  function fillMenu(containerId, items) {
    var box = $(containerId);
    if (!box) return;
    box.innerHTML = '';
    (items && items.length ? items : [{ label: '', url: '' }]).forEach(function (it) { box.appendChild(menuRow(it.label, it.url)); });
  }
  function collectMenu(containerId) {
    var out = [];
    var box = $(containerId);
    if (!box) return out;
    box.querySelectorAll('.menu-row-inputs').forEach(function (row) {
      var label = row.querySelector('[data-m="label"]').value.trim();
      var url = row.querySelector('[data-m="url"]').value.trim();
      if (label || url) out.push({ label: label, url: url });
    });
    return out;
  }
  async function loadMenus() {
    var m = await getCmsSetting('menus');
    fillMenu('menu-header-rows', m && m.header);
    fillMenu('menu-footer-rows', m && m.footer);
  }
  async function saveMenus() {
    var res = await setCmsSetting('menus', { header: collectMenu('menu-header-rows'), footer: collectMenu('menu-footer-rows') });
    showMsg($('menu-msg'), res.error ? ('Save failed: ' + res.error.message) : 'Menus saved.', !res.error);
  }

  /* ---------------- feedback ---------------- */
  var feedbackAll = [];
  async function loadFeedback() {
    var c = sb(), list = $('fb-list');
    if (!c || !list) return;
    var res = await c.from('feedback_reviews').select('*').order('created_at', { ascending: false }).limit(200);
    if (res.error) { list.innerHTML = '<p class="muted">Could not load feedback: ' + esc(res.error.message) + ' (run RUN_THIS_CMS.sql)</p>'; return; }
    feedbackAll = res.data || [];
    renderFeedback();
  }
  function renderFeedback() {
    var list = $('fb-list');
    if (!list) return;
    var f = $('fb-filter') ? $('fb-filter').value : '';
    var rows = feedbackAll.filter(function (x) { return !f || x.status === f; });
    var rated = feedbackAll.filter(function (x) { return x.rating; });
    var avg = rated.length ? (rated.reduce(function (a, x) { return a + (+x.rating || 0); }, 0) / rated.length).toFixed(1) : '—';
    var avgEl = $('fb-avg');
    if (avgEl) avgEl.textContent = rated.length ? ('Average rating: ' + avg + ' / 5 from ' + rated.length + ' ratings · ' + feedbackAll.length + ' messages total') : (feedbackAll.length + ' messages · no ratings yet');
    list.innerHTML = rows.length ? rows.map(function (x) {
      var stars = x.rating ? ('<span class="fb-stars">' + '★'.repeat(+x.rating) + '☆'.repeat(5 - (+x.rating || 0)) + '</span> ') : '';
      return '<div class="fb-card" data-fb-id="' + esc(x.id) + '">' +
        '<b>' + esc(x.name || 'Anonymous') + '</b> <span class="muted">' + esc(x.email || '') + ' · ' + esc(String(x.created_at || '').slice(0, 16).replace('T', ' ')) + '</span> ' + stars +
        (x.subject ? '<div><b>' + esc(x.subject) + '</b></div>' : '') +
        '<p>' + esc(x.message || '') + '</p>' +
        '<label>Status <select data-fb-status>' + ['new', 'read', 'replied', 'archived'].map(function (s) { return '<option' + (s === x.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></label>' +
        '<textarea data-fb-reply rows="2" placeholder="Admin reply (saved with status)">' + esc(x.admin_reply || '') + '</textarea>' +
        '<p><button type="button" class="btn btn-primary btn-sm" data-fb-save="' + esc(x.id) + '">Save</button> ' +
        '<button type="button" class="btn btn-ghost btn-sm danger" data-fb-del="' + esc(x.id) + '">Delete</button></p></div>';
    }).join('') : '<p class="muted">No feedback matches this filter.</p>';
  }

  /* ---------------- backup & restore ---------------- */
  var BACKUP_TABLES = [
    ['blog_posts', 'slug'], ['resources', 'slug'], ['cms_pages', 'slug'], ['tool_settings', 'slug'],
    ['seo_overrides', 'page_key'], ['feedback_reviews', 'id'], ['media_library', 'id'],
    ['user_roles', 'email'], ['ai_tools_config', 'slug'], ['website_settings', 'id'],
    ['ads_settings', 'id'], ['cms_settings', 'key']
  ];
  var CONFIG_ONLY = ['ai_tools_config', 'website_settings', 'ads_settings', 'cms_settings'];
  async function exportBackup(configOnly) {
    var c = sb(), msg = $('bk-msg');
    if (!c) return;
    var tables = {};
    for (var i = 0; i < BACKUP_TABLES.length; i++) {
      var name = BACKUP_TABLES[i][0];
      if (configOnly && CONFIG_ONLY.indexOf(name) < 0) continue;
      var res = await c.from(name).select('*').limit(5000);
      tables[name] = res.error ? [] : (res.data || []);
      if (res.error) showMsg(msg, 'Warning: ' + name + ' failed (' + res.error.message + ')', false);
    }
    var stamp = new Date().toISOString().slice(0, 10);
    downloadJSON('freetoolspro-' + (configOnly ? 'config-' : 'backup-') + stamp + '.json', { app: 'FreeToolsPro', exported_at: new Date().toISOString(), tables: tables });
    showMsg(msg, 'Backup downloaded (' + Object.keys(tables).length + ' tables).', true);
  }
  async function importBackup() {
    var c = sb(), msg = $('bk-msg'), result = $('bk-result'), inp = $('bk-import-file');
    if (!c || !inp || !inp.files || !inp.files[0]) { showMsg(msg, 'Choose a backup file first.', false); return; }
    if (!window.confirm('Restore will UPSERT all rows from the backup file (existing rows with the same key are overwritten). Continue?')) return;
    var data;
    try { data = JSON.parse(await inp.files[0].text()); }
    catch (e) { showMsg(msg, 'Invalid JSON file.', false); return; }
    var tables = (data && data.tables) || {};
    var lines = [];
    for (var i = 0; i < BACKUP_TABLES.length; i++) {
      var name = BACKUP_TABLES[i][0], pk = BACKUP_TABLES[i][1];
      var rows = tables[name];
      if (!rows || !rows.length) { lines.push(name + ': skipped (0 rows)'); continue; }
      var okCount = 0, errText = '';
      for (var j = 0; j < rows.length; j += 100) {
        var chunk = rows.slice(j, j + 100);
        var res = await c.from(name).upsert(chunk, { onConflict: pk });
        if (res.error) { errText = res.error.message; break; }
        okCount += chunk.length;
      }
      lines.push(name + ': ' + (errText ? 'FAILED after ' + okCount + ' rows — ' + errText : okCount + ' rows restored'));
    }
    if (result) result.innerHTML = lines.map(function (l) { return esc(l) + '<br>'; }).join('');
    showMsg(msg, 'Restore finished. See per-table results below.', true);
  }

  /* ---------------- SEO overrides (injected into SEO view) ---------------- */
  var seoRows = [];
  async function loadSeoList() {
    var c = sb(), list = $('seoov-list');
    if (!c || !list) return;
    var res = await c.from('seo_overrides').select('*').order('page_key');
    if (res.error) { list.innerHTML = '<p class="muted">Overrides unavailable: ' + esc(res.error.message) + ' (run RUN_THIS_CMS.sql)</p>'; return; }
    seoRows = res.data || [];
    list.innerHTML = seoRows.length ? seoRows.map(function (r) {
      return '<div class="hrow"><span class="hrow-label"><b>' + esc(r.page_key) + '</b> — ' + esc(r.meta_title || '(no title)') + (r.canonical_url ? '<br><small>' + esc(r.canonical_url) + '</small>' : '') + '</span><button type="button" class="btn btn-ghost btn-sm" data-seoov-edit="' + esc(r.page_key) + '">Edit</button></div>';
    }).join('') : '<p class="muted">No overrides saved yet.</p>';
  }
  function fillSeoForm(key) {
    var r = seoRows.find(function (x) { return x.page_key === key; });
    if (!r) return;
    $('seoov-key').value = r.page_key || '';
    $('seoov-title').value = r.meta_title || '';
    $('seoov-desc').value = r.meta_description || '';
    $('seoov-canonical').value = r.canonical_url || '';
    $('seoov-robots').value = r.robots || '';
    $('seoov-og-title').value = r.og_title || '';
    $('seoov-og-desc').value = r.og_description || '';
  }
  async function saveSeoOverride() {
    var c = sb(), msg = $('seoov-msg');
    var key = $('seoov-key').value.trim();
    var canonical = $('seoov-canonical').value.trim();
    if (!key) { showMsg(msg, 'Page key is required (e.g. home, tool:converter).', false); return; }
    if (canonical && canonical.indexOf('https://freetoolspro.app/') !== 0) { showMsg(msg, 'Canonical must be on freetoolspro.app to avoid conflicts.', false); return; }
    var dup = seoRows.find(function (r) { return r.page_key !== key && r.canonical_url && r.canonical_url === canonical; });
    if (canonical && dup) { showMsg(msg, 'Canonical already used by "' + dup.page_key + '".', false); return; }
    var res = await c.from('seo_overrides').upsert({
      page_key: key, meta_title: $('seoov-title').value.trim(), meta_description: $('seoov-desc').value.trim(),
      canonical_url: canonical, robots: $('seoov-robots').value.trim(),
      og_title: $('seoov-og-title').value.trim(), og_description: $('seoov-og-desc').value.trim(),
      updated_at: new Date().toISOString()
    }, { onConflict: 'page_key' });
    showMsg(msg, res.error ? ('Save failed: ' + res.error.message) : 'SEO override saved for ' + key + '.', !res.error);
    loadSeoList();
  }
  function injectSeoCard() {
    var host = document.querySelector('#view-seo .two-col');
    if (!host || $('seoov-card')) return;
    var card = document.createElement('div');
    card.className = 'card table-card';
    card.id = 'seoov-card';
    card.innerHTML = '<h3>SEO Overrides (database)</h3><p id="seoov-msg" class="login-error" hidden></p>' +
      '<div class="blog-form">' +
      '<label>Page key<input type="text" id="seoov-key" placeholder="home · tool:converter · blog:my-post · page:about · resource:calendar-2026 · category:pdf" /></label>' +
      '<label>Meta title<input type="text" id="seoov-title" /></label>' +
      '<label>Meta description<textarea id="seoov-desc" rows="2"></textarea></label>' +
      '<label>Canonical URL<input type="text" id="seoov-canonical" placeholder="https://freetoolspro.app/…" /></label>' +
      '<label>Robots<input type="text" id="seoov-robots" placeholder="index,follow" /></label>' +
      '<label>OG title<input type="text" id="seoov-og-title" /></label>' +
      '<label>OG description<textarea id="seoov-og-desc" rows="2"></textarea></label>' +
      '<p><button type="button" class="btn btn-primary btn-sm" id="seoov-save">Save override</button> ' +
      '<button type="button" class="btn btn-ghost btn-sm danger" id="seoov-delete">Delete override</button></p></div>' +
      '<h3>Saved Overrides</h3><div id="seoov-list"><p class="muted">Loading…</p></div>';
    host.insertBefore(card, host.firstChild);
    $('seoov-save').addEventListener('click', saveSeoOverride);
    $('seoov-delete').addEventListener('click', async function () {
      var key = $('seoov-key').value.trim();
      if (!key || !window.confirm('Delete SEO override for "' + key + '"?')) return;
      var res = await sb().from('seo_overrides').delete().eq('page_key', key);
      showMsg($('seoov-msg'), res.error ? ('Delete failed: ' + res.error.message) : 'Deleted: ' + key, !res.error);
      loadSeoList();
    });
    $('seoov-list').addEventListener('click', function (e) {
      var b = e.target.closest('[data-seoov-edit]');
      if (b) fillSeoForm(b.dataset.seoovEdit);
    });
  }

  /* ---------------- view hook ---------------- */
  var prevOnView = window.CMS_onView;
  window.CMS_onView = function (name) {
    if (prevOnView) { try { prevOnView(name); } catch (e) {} }
    if (name === 'users') loadUsers();
    else if (name === 'analytics') loadAnalytics();
    else if (name === 'languages') loadLanguages();
    else if (name === 'appearance') loadAppearance();
    else if (name === 'menus') loadMenus();
    else if (name === 'feedback') loadFeedback();
    else if (name === 'seo') { injectSeoCard(); loadSeoList(); }
    else if (name === 'activity' && window.CMS_refreshRole) window.CMS_refreshRole();
  };

  /* ---------------- init ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    function bind(id, fn) { var el = $(id); if (el) el.addEventListener('click', fn); }
    bind('ur-add', function () { saveRole($('ur-email').value, $('ur-role').value); });
    var usersList = $('users-list');
    if (usersList) {
      usersList.addEventListener('change', function (e) {
        var sel = e.target.closest('[data-ur-role]');
        if (sel) saveRole(sel.dataset.urRole, sel.value);
      });
      usersList.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ur-del]');
        if (b) deleteUser(b.dataset.urDel);
      });
    }
    var anRange = $('an-range');
    if (anRange) anRange.addEventListener('change', loadAnalytics);
    bind('lang-save', saveLanguages);
    bind('ap-save', saveAppearance);
    var color = $('ap-color'), colorText = $('ap-color-text');
    if (color) color.addEventListener('input', function () { if (colorText) colorText.value = color.value; });
    if (colorText) colorText.addEventListener('change', function () { if (/^#[0-9a-f]{6}$/i.test(colorText.value.trim()) && color) color.value = colorText.value.trim(); });
    [['ap-logo-file', 'ap-logo'], ['ap-favicon-file', 'ap-favicon']].forEach(function (pair) {
      var inp = $(pair[0]);
      if (!inp) return;
      inp.addEventListener('change', async function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        try {
          var url = await window.CMS_uploadMedia(f, 'appearance');
          $(pair[1]).value = url;
          showMsg($('ap-msg'), 'Uploaded to Media Library: ' + f.name, true);
        } catch (err) { showMsg($('ap-msg'), 'Upload failed: ' + (err.message || err), false); }
      });
    });
    bind('menu-add-header', function () { $('menu-header-rows').appendChild(menuRow('', '')); });
    bind('menu-add-footer', function () { $('menu-footer-rows').appendChild(menuRow('', '')); });
    bind('menu-save', saveMenus);
    document.addEventListener('click', function (e) {
      var del = e.target.closest('[data-menu-del]');
      if (del) { var row = del.closest('.menu-row-inputs'); if (row) row.remove(); }
    });
    var fbFilter = $('fb-filter');
    if (fbFilter) fbFilter.addEventListener('change', renderFeedback);
    var fbList = $('fb-list');
    if (fbList) fbList.addEventListener('click', async function (e) {
      var save = e.target.closest('[data-fb-save]');
      var del = e.target.closest('[data-fb-del]');
      var c = sb(); if (!c) return;
      if (save) {
        var card = save.closest('[data-fb-id]');
        var res = await c.from('feedback_reviews').update({
          status: card.querySelector('[data-fb-status]').value,
          admin_reply: card.querySelector('[data-fb-reply]').value.trim()
        }).eq('id', save.dataset.fbSave);
        showMsg($('fb-msg'), res.error ? ('Save failed: ' + res.error.message) : 'Feedback saved.', !res.error);
        loadFeedback();
      } else if (del) {
        if (!window.confirm('Delete this feedback message?')) return;
        var r2 = await c.from('feedback_reviews').delete().eq('id', del.dataset.fbDel);
        showMsg($('fb-msg'), r2.error ? ('Delete failed: ' + r2.error.message) : 'Deleted.', !r2.error);
        loadFeedback();
      }
    });
    bind('bk-export-db', function () { exportBackup(false); });
    bind('bk-export-config', function () { exportBackup(true); });
    bind('bk-import', importBackup);
    injectSeoCard();
  });
})();
