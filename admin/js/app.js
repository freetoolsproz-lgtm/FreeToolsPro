/* FreeToolsPro Admin — main application logic. */
(function () {
  'use strict';

  let supabase = null;
  let currentUser = null;
  let data = null;
  let d = null; // computed model

  var $ = function (id) { return document.getElementById(id); };

  /* ---------------- utils ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(ts) {
    if (!ts) return '—';
    var dt = new Date(ts);
    return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }
  function fmtDateTime(ts) {
    if (!ts) return '—';
    var dt = new Date(ts);
    return dt.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  function dayKey(ts) {
    var dt = new Date(ts);
    return dt.getFullYear() + '-' + (dt.getMonth() + 1) + '-' + dt.getDate();
  }

  /* ---------------- supabase bootstrap ---------------- */
  function loginTimeoutFetch(input, init) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 15000);
    var opts = Object.assign({}, init, { signal: ctrl.signal });
    return fetch(input, opts).finally(function () { clearTimeout(timer); });
  }
  async function ensureSupabase() {
    if (supabase) return supabase;
    if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) throw new Error('Supabase config missing');
    var opts = { global: { fetch: loginTimeoutFetch } };
    // window.supabase may be the UMD FACTORY ({ createClient }) rather than a
    // client instance ({ auth, from, ... }). Normalize instead of returning it.
    if (window.supabase && window.supabase.auth) { supabase = window.supabase; return supabase; }
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      supabase = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, opts);
      window.supabase = supabase;
      return supabase;
    }
    if (typeof createClient === 'function') {
      supabase = createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, opts);
    } else {
      var mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      supabase = mod.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, opts);
    }
    window.supabase = supabase;
    return supabase;
  }

  async function requireAdminAccess(token) {
    try {
      var res = await fetch(window.SUPABASE_URL + '/functions/v1/require-admin', {
        headers: { Authorization: 'Bearer ' + token }
      });
      return res.ok;
    } catch (e) { return false; }
  }

  /* ---------------- auth ---------------- */
  function showLogin() {
    $('login-view').hidden = false;
    $('app-view').hidden = true;
  }
  function showApp() {
    $('login-view').hidden = true;
    $('app-view').hidden = false;
  }
  async function recordActivity(action) {
    try {
      var sb = await ensureSupabase();
      if (!currentUser || !currentUser.email) return;
      await sb.from('admin_activity').insert({ admin_email: currentUser.email, action: action });
    } catch (e) { /* non-critical */ }
  }
  async function doLogin(email, password) {
    var sb = await ensureSupabase();
    var res = await sb.auth.signInWithPassword({ email: email, password: password });
    if (res.error) return { ok: false, error: res.error.message };
    if (!(await checkAdminEmail(sb, res.data.session.user.email))) {
      await sb.auth.signOut();
      return { ok: false, error: 'Access denied: administrator role required.' };
    }
    currentUser = res.data.session.user;
    await recordActivity('login');
    showApp();
    await loadData();
    render();
    return { ok: true };
  }
  async function logout() {
    try {
      var sb = await ensureSupabase();
      await sb.auth.signOut();
    } catch (e) {}
    currentUser = null;
    showLogin();
  }

  /* ---------------- data loading ---------------- */
  async function loadData() {
    var sb = await ensureSupabase();
    var [visitors, pageVisits, toolUsage, adminActivity] = await Promise.all([
      sb.from('visitors').select('id,country,city,created_at,last_seen'),
      sb.from('page_visits').select('id,visitor_id,country,city,path,source,created_at'),
      sb.from('tool_usage').select('id,tool,created_at'),
      sb.from('admin_activity').select('id,admin_email,action,created_at')
    ]);
    data = {
      visitors: (visitors.data || []).map(function (r) { return r; }),
      pageVisits: (pageVisits.data || []).map(function (r) { return r; }),
      toolUsage: (toolUsage.data || []).map(function (r) { return r; }),
      adminActivity: (adminActivity.data || []).map(function (r) { return r; })
    };
  }

  /* ---------------- compute model ---------------- */
  function compute() {
    var now = new Date();
    var startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var startOfWeek = now.getTime() - 7 * 86400000;
    var startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    var dayMs = 86400000;

    d = {};
    d.total = data.visitors.length;
    d.today = data.pageVisits.filter(function (v) { return new Date(v.created_at).getTime() >= startOfToday; }).length;
    d.week = data.pageVisits.filter(function (v) { return new Date(v.created_at).getTime() >= startOfWeek; }).length;
    d.month = data.pageVisits.filter(function (v) { return new Date(v.created_at).getTime() >= startOfMonth; }).length;
    d.live = data.visitors.filter(function (v) { return new Date(v.last_seen).getTime() >= Date.now() - 5 * 60000; }).length;

    // visitors trend (last 14 days)
    var trendDays = 14;
    var trend = new Array(trendDays).fill(0);
    data.pageVisits.forEach(function (v) {
      var t = new Date(v.created_at).getTime();
      if (t >= now - trendDays * dayMs) {
        var idx = Math.floor((now - t) / dayMs);
        if (idx >= 0 && idx < trendDays) trend[trendDays - 1 - idx]++;
      }
    });
    d.trendValues = trend;
    d.trendLabels = [];
    for (var i = trendDays - 1; i >= 0; i--) {
      var dt = new Date(now - i * dayMs);
      d.trendLabels.push((dt.getMonth() + 1) + '/' + dt.getDate());
    }

    // tool usage trend (last 14 days)
    var toolTrend = new Array(trendDays).fill(0);
    data.toolUsage.forEach(function (u) {
      var t = new Date(u.created_at).getTime();
      if (t >= now - trendDays * dayMs) {
        var idx = Math.floor((now - t) / dayMs);
        if (idx >= 0 && idx < trendDays) toolTrend[trendDays - 1 - idx]++;
      }
    });
    d.toolTrendValues = toolTrend;

    // top tools + last used per tool
    var toolCounts = {};
    var toolLast = {};
    data.toolUsage.forEach(function (u) {
      toolCounts[u.tool] = (toolCounts[u.tool] || 0) + 1;
      if (!toolLast[u.tool] || new Date(u.created_at).getTime() > new Date(toolLast[u.tool]).getTime()) toolLast[u.tool] = u.created_at;
    });
    d.toolLast = toolLast;
    d.topTools = Object.keys(toolCounts).map(function (k) { return { label: k, value: toolCounts[k] }; })
      .sort(function (a, b) { return b.value - a.value; }).slice(0, 6);

    // top countries (from visitors)
    var countryCounts = {};
    data.visitors.forEach(function (v) { countryCounts[v.country] = (countryCounts[v.country] || 0) + 1; });
    d.topCountries = Object.keys(countryCounts).map(function (k) { return { label: k, value: countryCounts[k] }; })
      .sort(function (a, b) { return b.value - a.value; }).slice(0, 6);

    // traffic sources (from page visits)
    var sourceCounts = {};
    data.pageVisits.forEach(function (v) { sourceCounts[v.source] = (sourceCounts[v.source] || 0) + 1; });
    d.sources = Object.keys(sourceCounts).map(function (k) { return { label: k, value: sourceCounts[k] }; })
      .sort(function (a, b) { return b.value - a.value; }).slice(0, 6);

    // cities (from visitors)
    var cityCounts = {};
    data.visitors.forEach(function (v) { cityCounts[v.city] = (cityCounts[v.city] || 0) + 1; });
    d.cities = Object.keys(cityCounts).map(function (k) { return { label: k, value: cityCounts[k] }; })
      .sort(function (a, b) { return b.value - a.value; }).slice(0, 6);

    // monthly most popular tool
    var monthly = {};
    data.toolUsage.forEach(function (u) {
      var dt = new Date(u.created_at);
      var key = dt.getFullYear() + '-' + (dt.getMonth() + 1);
      if (!monthly[key]) monthly[key] = {};
      monthly[key][u.tool] = (monthly[key][u.tool] || 0) + 1;
    });
    d.monthlyPopular = Object.keys(monthly).sort().map(function (k) {
      var best = null;
      var bestCount = 0;
      Object.keys(monthly[k]).forEach(function (t) {
        if (monthly[k][t] > bestCount) { best = t; bestCount = monthly[k][t]; }
      });
      return { month: k, tool: best || '—', count: bestCount };
    });

    // daily / weekly / monthly tool usage counts
    function countSince(since) {
      return data.toolUsage.filter(function (u) { return new Date(u.created_at).getTime() >= since; }).length;
    }
    d.toolsDaily = countSince(startOfWeek);                 // last 7 days
    d.toolsWeekly = countSince(now.getTime() - 30 * 86400000); // last 30 days
    d.toolsMonthly = countSince(startOfMonth);            // current month
  }

  /* ---------------- rendering ---------------- */
  function renderStatGrid() {
    var el = $('stat-grid');
    if (!el) return;
    var items = [
      ['Total Visitors', d.total],
      ["Today's Visitors", d.today],
      ['This Week', d.week],
      ['This Month', d.month],
      ['Live Active (5 min)', d.live]
    ];
    el.innerHTML = items.map(function (it) {
      return '<div class="stat-card"><div class="label">' + esc(it[0]) + '</div><div class="value">' + esc(it[1]) + '</div></div>';
    }).join('');
  }

  function renderHList(containerId, items) {
    var el = $(containerId);
    if (!el) return;
    if (!items || !items.length) { el.innerHTML = '<p class="muted">No data</p>'; return; }
    el.innerHTML = items.map(function (it) {
      return '<div class="hrow"><span class="hrow-label">' + esc(it.label) + '</span><span class="hrow-val">' + esc(it.value) + '</span></div>';
    }).join('');
  }

  function render() {
    if (!data || !d) return;
    renderStatGrid();

    if (window.Chart) {
      try {
        Chart.line($('chart-visits-line'), d.trendLabels, d.trendValues);
        Chart.bar($('chart-tools-bar'), d.trendLabels, d.toolTrendValues);
        Chart.hbar($('chart-top-tools'), d.topTools);
      } catch (e) { console.warn('chart error', e); }
    }
    renderHList('top-countries', d.topCountries);
    renderHList('traffic-sources', d.sources);
    renderHList('city-list', d.cities);
    renderHList('country-list', d.topCountries);

    var v1 = $('tools-daily-value'), v2 = $('tools-weekly-value'), v3 = $('tools-monthly-value');
    if (v1) v1.textContent = d.toolsDaily;
    if (v2) v2.textContent = d.toolsWeekly;
    if (v3) v3.textContent = d.toolsMonthly;
    renderHList('monthly-popular', d.monthlyPopular.map(function (m) { return { label: m.month + ': ' + m.tool, value: m.count }; }));

    // tools table
    var tbody = document.querySelector('#tools-table tbody');
    if (tbody) {
      var counts = {};
      data.toolUsage.forEach(function (u) { counts[u.tool] = (counts[u.tool] || 0) + 1; });
      var sorted = Object.keys(counts).map(function (k) { return { tool: k, count: counts[k] }; })
        .sort(function (a, b) { return b.count - a.count || a.tool.localeCompare(b.tool); });
      tbody.innerHTML = sorted.map(function (r) {
        return '<tr><td>' + esc(r.tool) + '</td><td>' + esc(r.count) + '</td><td>' + fmtDateTime(d.toolLast[r.tool]) + '</td></tr>';
      }).join('') || '<tr><td colspan="3">No tool usage yet</td></tr>';
    }

    // admin activity rows
    var abody = $('admin-activity-rows');
    if (abody) {
      abody.innerHTML = (data.adminActivity || []).slice().reverse().map(function (r) {
        return '<tr><td>' + esc(r.action) + '</td><td>' + esc(r.admin_email) + '</td><td>' + fmtDateTime(r.created_at) + '</td></tr>';
      }).join('') || '<tr><td colspan="3">No activity yet</td></tr>';
    }
    // recent visits
    var vbody = $('recent-visits-rows');
    if (vbody) {
      vbody.innerHTML = (data.pageVisits || []).slice().reverse().slice(0, 10).map(function (r) {
        return '<tr><td>' + esc(r.path) + '</td><td>' + esc(r.country) + ' / ' + esc(r.city) + '</td><td>' + fmtDateTime(r.created_at) + '</td></tr>';
      }).join('') || '<tr><td colspan="3">No visits yet</td></tr>';
    }
    // recent tools
    var tbody2 = $('recent-tools-rows');
    if (tbody2) {
      tbody2.innerHTML = (data.toolUsage || []).slice().reverse().slice(0, 10).map(function (r) {
        return '<tr><td>' + esc(r.tool) + '</td><td>' + fmtDateTime(r.created_at) + '</td></tr>';
      }).join('') || '<tr><td colspan="2">No tool usage yet</td></tr>';
    }
  }

  /* ---------------- nav / theme / profile ---------------- */
  function initNav() {
    var items = document.querySelectorAll('.nav-item');
    var titleEl = $('topbar-title');
    var titles = { dashboard: 'Dashboard', locations: 'Visitor Locations', tools: 'Tool Usage', reports: 'Reports', activity: 'Activity' };
    items.forEach(function (btn) {
      btn.addEventListener('click', function () {
        items.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
        var v = $('view-' + btn.dataset.nav);
        if (v) v.classList.add('active');
        if (titleEl && titles[btn.dataset.nav]) titleEl.textContent = titles[btn.dataset.nav];
      });
    });
  }
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem('ftp-admin-theme'); } catch (e) {}
    if (saved) document.documentElement.setAttribute('data-theme', saved);
    var btn = $('theme-toggle');
    if (btn) btn.addEventListener('click', function () {
      var html = document.documentElement;
      var dark = html.getAttribute('data-theme') === 'dark';
      html.setAttribute('data-theme', dark ? 'light' : 'dark');
      try { localStorage.setItem('ftp-admin-theme', dark ? 'light' : 'dark'); } catch (e) {}
    });
  }
  function openProfile() {
    if (currentUser && $('profile-email')) {
      $('profile-email').textContent = currentUser.email || '';
      $('profile-modal').hidden = false;
    }
  }
  function closeProfile() { $('profile-modal').hidden = true; }
  async function changePassword() {
    var msg = $('profile-msg');
    function showMsg(text, ok) {
      if (!msg) return;
      msg.textContent = text;
      msg.style.color = ok ? '#15803d' : '#dc2626';
      msg.hidden = false;
    }
    var cur = $('profile-password').value;
    var nxt = $('profile-newpassword').value;
    if (nxt.length < 6) { showMsg('New password must be at least 6 characters.', false); return; }
    var sb = await ensureSupabase();
    if (cur && currentUser) {
      var re = await sb.auth.signInWithPassword({ email: currentUser.email, password: cur });
      if (re.error) { showMsg('Current password is incorrect.', false); return; }
      if (re.data && re.data.user) currentUser = re.data.user;
    }
    var res = await sb.auth.updateUser({ password: nxt });
    if (res.error) { showMsg(res.error.message, false); return; }
    await recordActivity('password change');
    $('profile-password').value = '';
    $('profile-newpassword').value = '';
    showMsg('Password changed successfully.', true);
  }

  /* ---------------- reports ---------------- */
  function rowsForDataset(dataset, from, to) {
    if (!data) return [];
    var rows = [];
    function inRange(ts) {
      var t = new Date(ts).getTime();
      if (from && t < new Date(from + 'T00:00:00').getTime()) return false;
      if (to && t > new Date(to + 'T23:59:59.999').getTime()) return false;
      return true;
    }
    if (dataset === 'tool_usage' || dataset === 'all') {
      data.toolUsage.forEach(function (r) { if (inRange(r.created_at)) rows.push([r.tool, fmtDateTime(r.created_at)]); });
    }
    if (dataset === 'page_visits' || dataset === 'all') {
      data.pageVisits.forEach(function (r) { if (inRange(r.created_at)) rows.push([r.path, r.country + ' / ' + r.city]); });
    }
    return rows;
  }
  function showReportRows() {
    var el = $('report-rows');
    if (!el || !d) return;
    var rows = rowsForDataset($('report-dataset').value, $('report-from').value, $('report-to').value);
    if (!rows.length) { el.innerHTML = '<p class="muted">No rows match the selected filters.</p>'; return; }
    el.innerHTML = '<table><thead><tr><th>#</th><th>Detail</th><th>Meta</th></tr></thead><tbody>' + rows.map(function (r, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }
  function downloadBlob(name, content, type) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: type }));
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function csvEscape(s) { return '"' + String(s).replace(/"/g, '""') + '"'; }
  function exportCSV() {
    var dataset = $('report-dataset').value;
    var rows = rowsForDataset(dataset, $('report-from').value, $('report-to').value);
    var csv = 'Detail,Meta\n' + rows.map(function (r) { return csvEscape(r[0]) + ',' + csvEscape(r[1]); }).join('\n');
    downloadBlob(dataset + '.csv', csv, 'text/csv');
  }
  function escPdf(s) { return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
  function buildSimplePdf(title, rows) {
    function entry(offset, free) {
      if (free) return '0000000000 65535 f \n';
      return String(offset).padStart(10, '0') + ' 00000 n \n';
    }
    var objects = [];
    objects.push('<< /Type /Catalog /Pages 2 0 R >>');
    objects.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>');
    objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    var stream = 'BT /F1 16 Tf 72 720 Td (' + escPdf(title) + ') Tj ET\n';
    rows.forEach(function (r, i) {
      stream += 'BT /F1 11 Tf 72 ' + (720 - (i + 1) * 14) + ' Td (' + escPdf(r.join(', ')) + ') Tj ET\n';
    });
    objects.push('<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream');
    var pdf = '%PDF-1.4\n';
    var offsets = [];
    for (var i = 0; i < objects.length; i++) {
      offsets[i] = pdf.length;
      pdf += (i + 1) + ' 0 obj\n' + objects[i] + '\nendobj\n';
    }
    var xrefPos = pdf.length;
    pdf += 'xref\n0 ' + objects.length + '\n';
    pdf += '0000000000 65535 f \n';
    for (var j = 0; j < objects.length; j++) pdf += entry(offsets[j], false);
    pdf += 'trailer\n<< /Size ' + objects.length + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF';
    return pdf;
  }
  function exportPDF() {
    var dataset = $('report-dataset').value;
    var rows = rowsForDataset(dataset, $('report-from').value, $('report-to').value);
    if (!rows.length) { alert('No rows to export.'); return; }
    var pdf = buildSimplePdf(dataset, rows);
    downloadBlob(dataset + '.pdf', pdf, 'application/pdf');
  }

  /* ---------------- init ---------------- */
  async function checkAdminEmail(sb, email) {
    var adminChk = await sb.from('admin_users').select('email').eq('email', email).maybeSingle();
    return !adminChk.error && !!adminChk.data;
  }

  async function init() {
    /* Bind ALL handlers FIRST. Previously the login-form handler was bound
       only after a successful session restore, so a fresh login could never
       work (submit did nothing). Session restore now uses the same database
       admin check as doLogin instead of the undeployed edge function. */
    initNav();
    initTheme();
    var pf = $('profile-btn'); if (pf) pf.addEventListener('click', openProfile);
    var pc = $('profile-close'); if (pc) pc.addEventListener('click', closeProfile);
    var ps = $('profile-save'); if (ps) ps.addEventListener('click', changePassword);
    var lo = $('logout-btn'); if (lo) lo.addEventListener('click', logout);
    var lt = $('login-form'); if (lt) lt.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = $('login-email').value.trim();
      var password = $('login-password').value;
      var errEl = $('login-error');
      errEl.style.color = '#64748b';
      errEl.textContent = 'Signing in…';
      errEl.hidden = false;
      doLogin(email, password).then(function (r) {
        if (!r.ok) { errEl.style.color = '#dc2626'; errEl.textContent = r.error || 'Login failed.'; errEl.hidden = false; }
      }).catch(function (e) {
        errEl.style.color = '#dc2626';
        errEl.textContent = (e && e.message) || 'Login failed. Check your internet connection and try again.';
        errEl.hidden = false;
      });
    });
    var loginStatus = $('login-status');
    if (loginStatus && window.SUPABASE_URL && window.SUPABASE_ANON_KEY && String(window.SUPABASE_URL).indexOf('YOUR_') < 0) {
      loginStatus.textContent = 'Checking Supabase connection…';
      var pingCtrl = new AbortController();
      var pingTimer = setTimeout(function () { pingCtrl.abort(); }, 10000);
      fetch(window.SUPABASE_URL + '/auth/v1/health', { headers: { apikey: window.SUPABASE_ANON_KEY }, signal: pingCtrl.signal })
        .then(function (r) {
          clearTimeout(pingTimer);
          loginStatus.textContent = r.ok ? 'Supabase connected ✓' : ('Supabase returned HTTP ' + r.status);
        })
        .catch(function () {
          clearTimeout(pingTimer);
          loginStatus.textContent = 'Supabase not reachable — check internet connection';
        });
    }

    try {
      await ensureSupabase();
    } catch (e) {
      var errEl0 = $('login-error');
      if (errEl0) { errEl0.style.color = '#dc2626'; errEl0.textContent = e.message || 'Supabase not configured.'; errEl0.hidden = false; }
      showLogin();
      return;
    }
    var sb = supabase;
    var session = null;
    try {
      var sess = await sb.auth.getSession();
      session = sess && sess.data && sess.data.session;
    } catch (e) { session = null; }
    if (!session) { showLogin(); return; }
    if (!(await checkAdminEmail(sb, session.user.email))) {
      await sb.auth.signOut();
      showLogin(); return;
    }
    currentUser = session.user;
    await recordActivity('login');
    showApp();
    try {
      await loadData();
      compute();
      render();
    } catch (e) { console.error(e); }
    var from = $('report-from'); var to = $('report-to');
    if (from) from.addEventListener('change', showReportRows);
    if (to) to.addEventListener('change', showReportRows);
    var ds = $('report-dataset');
    if (ds) ds.addEventListener('change', showReportRows);
    var exportCsvBtn = $('export-csv'); if (exportCsvBtn) exportCsvBtn.addEventListener('click', exportCSV);
    var exportPdfBtn = $('export-pdf'); if (exportPdfBtn) exportPdfBtn.addEventListener('click', exportPDF);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
