/* FreeToolsPro Admin — WordPress-style CMS shell (Phase 9).
   Sidebar collapse/mobile drawer, breadcrumbs, global admin search,
   real notifications (database counts), profile menu and role gating.
   Additive module: existing app.js navigation/data flow is untouched. */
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

  var TITLES = {
    dashboard: ['Dashboard', 'Home'], analytics: ['Analytics & Reports', 'Analytics'],
    toolmgmt: ['Tools Management', 'Content'], categories: ['Categories Management', 'Content'],
    blog: ['Blog / Posts', 'Content'], pages: ['Pages Management', 'Content'],
    media: ['Media Library', 'Content'], resources: ['Free Resources', 'Content'],
    ai: ['AI Tools', 'Content'], users: ['Users & Roles', 'Manage'],
    seo: ['SEO Management', 'Manage'], languages: ['Languages & Translations', 'Manage'],
    ads: ['Advertisement Management', 'Manage'], feedback: ['Feedback & Reviews', 'Manage'],
    appearance: ['Appearance & Themes', 'System'], menus: ['Menus & Navigation', 'System'],
    activity: ['Security & Activity', 'System'], backup: ['Backup & Restore', 'System'],
    settings: ['Website Settings', 'System'], locations: ['Visitor Locations', 'Analytics'],
    tools: ['Tool Usage', 'Analytics'], reports: ['Reports', 'Analytics']
  };
  var PRETTY_ROLE = { super_admin: 'Super Admin', administrator: 'Administrator', editor: 'Editor', author: 'Author', viewer: 'Viewer' };

  function closeMobile() {
    document.body.classList.remove('wp-mobile-open');
    var o = $('sidebar-overlay'); if (o) o.hidden = true;
  }
  function switchView(name) {
    if (!$('view-' + name)) return;
    document.querySelectorAll('.view').forEach(function (v) { v.classList.toggle('active', v.id === 'view-' + name); });
    document.querySelectorAll('.sidebar .nav-item[data-nav]').forEach(function (b) { b.classList.toggle('active', b.dataset.nav === name); });
    var t = TITLES[name] || [name, 'Dashboard'];
    var titleEl = $('topbar-title'); if (titleEl) titleEl.textContent = t[0];
    var crumb = $('crumb');
    if (crumb) crumb.innerHTML = esc(t[1]) + ' <span aria-hidden="true">›</span> <span id="crumb-current">' + esc(t[0]) + '</span>';
    closeMobile();
    if (window.CMS_onView) { try { window.CMS_onView(name); } catch (e) {} }
    if (name === 'dashboard' || name === 'feedback') buildNotifications();
  }
  window.CMS_switchView = switchView;

  /* ---------------- role resolution + gating ---------------- */
  var roleState = { uid: null, role: null, email: '', expires: 0 };
  function applyGating() {
    var role = roleState.role || 'viewer';
    document.querySelectorAll('[data-roles]').forEach(function (el) {
      var list = el.dataset.roles.split(',').map(function (x) { return x.trim(); });
      el.style.display = list.indexOf(role) >= 0 ? '' : 'none';
    });
  }
  function fillUserInfo() {
    var em = $('pm-email'); if (em) em.textContent = roleState.email || '—';
    var rl = $('pm-role'); if (rl) rl.textContent = 'Role: ' + (PRETTY_ROLE[roleState.role] || roleState.role || '…');
    var sec = $('sec-info');
    if (sec && roleState.email) {
      var exp = roleState.expires ? new Date(roleState.expires * 1000).toLocaleString() : '—';
      sec.innerHTML = 'Signed in as <b>' + esc(roleState.email) + '</b> · Role: <b>' + esc(PRETTY_ROLE[roleState.role] || roleState.role) + '</b><br>Session expires: ' + esc(exp) + ' · Protected by Supabase Auth + RLS.';
    }
  }
  async function resolveRole() {
    var c = sb(); if (!c) return;
    var s;
    try { s = await c.auth.getSession(); } catch (e) { return; }
    var user = s.data && s.data.session && s.data.session.user;
    if (!user) { roleState = { uid: null, role: null, email: '', expires: 0 }; window.CMS_ROLE = null; return; }
    if (roleState.uid === user.id && roleState.role) return;
    var role = 'viewer';
    var a = await c.from('admin_users').select('email').eq('email', user.email).maybeSingle();
    if (!a.error && a.data) role = 'super_admin';
    else {
      var r = await c.from('user_roles').select('role').eq('email', user.email).maybeSingle();
      if (!r.error && r.data && r.data.role) role = r.data.role;
    }
    roleState = { uid: user.id, role: role, email: user.email, expires: s.data.session.expires_at || 0 };
    window.CMS_ROLE = role;
    window.CMS_EMAIL = user.email;
    applyGating();
    fillUserInfo();
    buildNotifications();
  }
  window.CMS_refreshRole = resolveRole;

  /* ---------------- notifications (real counts) ---------------- */
  function seenMap() {
    try { return JSON.parse(localStorage.getItem('ftp-notif-seen') || '{}'); } catch (e) { return {}; }
  }
  async function countRows(table, build) {
    var c = sb(); if (!c) return 0;
    try {
      var q = c.from(table).select('slug', { count: 'exact', head: true });
      if (build) q = build(q);
      var res = await q;
      return res.error ? 0 : (res.count || 0);
    } catch (e) { return 0; }
  }
  async function buildNotifications() {
    var c = sb(); if (!c || !roleState.role) return;
    var nowIso = new Date().toISOString();
    var counts = {
      feedbackNew: await countRows('feedback_reviews', function (q) { return q.eq('status', 'new'); }),
      blogDrafts: await countRows('blog_posts', function (q) { return q.eq('status', 'draft'); }),
      pageDrafts: await countRows('cms_pages', function (q) { return q.eq('status', 'draft'); }),
      scheduledDue: (await countRows('blog_posts', function (q) { return q.eq('status', 'scheduled').lte('publish_at', nowIso); })) +
        (await countRows('cms_pages', function (q) { return q.eq('status', 'scheduled').lte('publish_at', nowIso); })),
      toolsDisabled: await countRows('tool_settings', function (q) { return q.eq('enabled', false); })
    };
    var items = [];
    if (counts.feedbackNew) items.push({ k: 'feedbackNew', n: counts.feedbackNew, t: 'New feedback messages', d: 'Waiting to be read or replied', view: 'feedback' });
    if (counts.blogDrafts) items.push({ k: 'blogDrafts', n: counts.blogDrafts, t: 'Draft blog posts', d: 'Unpublished drafts in Blog Manager', view: 'blog' });
    if (counts.pageDrafts) items.push({ k: 'pageDrafts', n: counts.pageDrafts, t: 'Draft pages', d: 'Unpublished CMS pages', view: 'pages' });
    if (counts.scheduledDue) items.push({ k: 'scheduledDue', n: counts.scheduledDue, t: 'Scheduled items due', d: 'Publish time has passed — publish from the editor', view: 'blog' });
    if (counts.toolsDisabled) items.push({ k: 'toolsDisabled', n: counts.toolsDisabled, t: 'Disabled tools', d: 'Hidden on the public site (pages intact)', view: 'toolmgmt' });
    var seen = seenMap();
    var unseen = 0;
    items.forEach(function (it) { unseen += Math.max(0, it.n - (seen[it.k] || 0)); });
    var badge = $('notif-badge');
    if (badge) { badge.hidden = unseen === 0; badge.textContent = String(unseen); }
    var list = $('notif-list');
    if (!list) return;
    list.innerHTML = items.length
      ? items.map(function (it) {
          return '<button type="button" class="notif-item search-item" data-notif-view="' + esc(it.view) + '"><span><b>' + esc(it.t) + ' (' + it.n + ')</b><span>' + esc(it.d) + '</span></span></button>';
        }).join('')
      : '<p class="muted" style="padding:10px">All clear — no pending items.</p>';
    list.querySelectorAll('[data-notif-view]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = $('notif-panel'); if (p) p.hidden = true;
        switchView(b.dataset.notifView);
      });
    });
    window.CMS_NOTIF_COUNTS = counts;
  }

  /* ---------------- global search ---------------- */
  var searchIndex = null;
  async function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    var out = [];
    try {
      var html = await (await fetch('../index.html')).text();
      var re = /<button class="tab-btn" data-route="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g;
      var m;
      while ((m = re.exec(html))) {
        var label = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        out.push({ t: label, s: m[1], view: 'toolmgmt', kind: 'Tool' });
      }
    } catch (e) {}
    var c = sb();
    if (c) {
      try {
        var bp = await c.from('blog_posts').select('slug,title,status').limit(200);
        (bp.data || []).forEach(function (p) { out.push({ t: p.title, s: p.slug + ' · ' + p.status, view: 'blog', kind: 'Post' }); });
        var pg = await c.from('cms_pages').select('slug,title,status').limit(200);
        (pg.data || []).forEach(function (p) { out.push({ t: p.title, s: p.slug + ' · ' + p.status, view: 'pages', kind: 'Page' }); });
        var rs = await c.from('resources').select('slug,title').limit(200);
        (rs.data || []).forEach(function (p) { out.push({ t: p.title, s: p.slug, view: 'resources', kind: 'Resource' }); });
        var md = await c.from('media_library').select('file_name,used_in').limit(100);
        (md.data || []).forEach(function (p) { out.push({ t: p.file_name, s: p.used_in || '', view: 'media', kind: 'Media' }); });
      } catch (e) {}
    }
    searchIndex = out;
    return out;
  }
  function initSearch() {
    var input = $('admin-search'), results = $('admin-search-results');
    if (!input || !results) return;
    var timer = null;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(async function () {
        var q = input.value.trim().toLowerCase();
        if (q.length < 2) { results.hidden = true; return; }
        var idx = await buildSearchIndex();
        var hits = idx.filter(function (x) { return (x.t + ' ' + x.s).toLowerCase().indexOf(q) >= 0; }).slice(0, 14);
        results.innerHTML = hits.length
          ? hits.map(function (h) { return '<button type="button" class="search-item" data-view="' + esc(h.view) + '" data-q="' + esc(h.s) + '"><span>' + esc(h.t) + '</span><small>' + esc(h.kind) + ' · ' + esc(h.s) + '</small></button>'; }).join('')
          : '<p class="muted" style="padding:10px">No matches for “' + esc(q) + '”.</p>';
        results.hidden = false;
        results.querySelectorAll('[data-view]').forEach(function (b) {
          b.addEventListener('click', function () {
            results.hidden = true;
            switchView(b.dataset.view);
            if (b.dataset.view === 'toolmgmt') {
              var tm = $('tm-search');
              if (tm) { tm.value = b.dataset.q.split(' ')[0]; tm.dispatchEvent(new Event('input', { bubbles: true })); }
            }
          });
        });
      }, 160);
    });
    document.addEventListener('pointerdown', function (e) {
      var wrap = input.closest('.admin-search-wrap');
      if (wrap && !wrap.contains(e.target)) results.hidden = true;
    });
  }

  /* ---------------- init ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    if (window.lucide) { try { lucide.createIcons(); } catch (e) {} }

    var collapseBtn = $('sidebar-collapse');
    try { if (localStorage.getItem('ftp-wp-collapsed') === '1') document.body.classList.add('wp-collapsed'); } catch (e) {}
    if (collapseBtn) collapseBtn.addEventListener('click', function () {
      var on = document.body.classList.toggle('wp-collapsed');
      try { localStorage.setItem('ftp-wp-collapsed', on ? '1' : '0'); } catch (e) {}
    });

    var mobileBtn = $('m-toggle'), overlay = $('sidebar-overlay');
    if (mobileBtn) mobileBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('wp-mobile-open');
      if (overlay) overlay.hidden = !open;
    });
    if (overlay) overlay.addEventListener('click', closeMobile);

    document.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () { switchView(el.dataset.nav); });
    });

    var notifBtn = $('notif-btn'), notifPanel = $('notif-panel');
    if (notifBtn) notifBtn.addEventListener('click', function () {
      var willOpen = notifPanel.hidden;
      notifPanel.hidden = !willOpen;
      var um = $('user-menu'); if (um) um.hidden = true;
      if (willOpen && window.CMS_NOTIF_COUNTS) {
        try { localStorage.setItem('ftp-notif-seen', JSON.stringify(window.CMS_NOTIF_COUNTS)); } catch (e) {}
        var badge = $('notif-badge'); if (badge) badge.hidden = true;
      }
    });

    var userBtn = $('user-menu-btn'), userMenu = $('user-menu');
    if (userBtn) userBtn.addEventListener('click', function () {
      userMenu.hidden = !userMenu.hidden;
      var np = $('notif-panel'); if (np) np.hidden = true;
    });
    document.addEventListener('pointerdown', function (e) {
      if (notifPanel && !notifPanel.hidden && !e.target.closest('.notif-wrap')) notifPanel.hidden = true;
      if (userMenu && !userMenu.hidden && !e.target.closest('.notif-wrap')) userMenu.hidden = true;
    });
    function openProfileFromMenu() {
      if (userMenu) userMenu.hidden = true;
      var pb = $('profile-btn'); if (pb) pb.click();
    }
    var pmP = $('pm-profile'); if (pmP) pmP.addEventListener('click', openProfileFromMenu);
    var pmPw = $('pm-password'); if (pmPw) pmPw.addEventListener('click', openProfileFromMenu);
    var pmL = $('pm-logout'); if (pmL) pmL.addEventListener('click', function () { var lb = $('logout-btn'); if (lb) lb.click(); });
    var secPw = $('sec-change-pw'); if (secPw) secPw.addEventListener('click', openProfileFromMenu);

    initSearch();
    whenReady(function () {
      resolveRole();
      setInterval(resolveRole, 3000);
      buildNotifications();
    });
  });
})();
