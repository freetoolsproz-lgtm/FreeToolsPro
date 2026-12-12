/* FreeToolsPro — client-side analytics (page views + tool usage).
   Sends aggregated, non-personal tracking data to the Supabase backend.
   Fully optional: if SUPABASE_URL / SUPABASE_ANON_KEY are not configured,
   this script silently does nothing. */
(function () {
  'use strict';
  if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) return;
  var SUPA_URL = window.SUPABASE_URL;
  var SUPA_KEY = window.SUPABASE_ANON_KEY;

  function sbInsert(table, payload) {
    return fetch(SUPA_URL + '/rest/v1/' + table, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPA_KEY,
        'Authorization': 'Bearer ' + SUPA_KEY,
        'Prefer': 'return=representation'
      },
      body: JSON.stringify([payload])
    }).then(function (r) {
      if (!r.ok) return null;
      return r.json();
    }).catch(function () { return null; });
  }

  function currentPath() {
    var p = location.pathname || '/';
    var h = location.hash || '';
    return p + h;
  }

  function source() {
    try { return document.referrer ? 'referral' : 'direct'; } catch (e) { return 'direct'; }
  }

  async function getIpInfo() {
    try {
      var cached = localStorage.getItem('ftp-analytics-ip');
      if (cached) return JSON.parse(cached);
      var r = await fetch('https://ipapi.co/json');
      if (!r.ok) throw new Error('ipapi failed');
      var j = await r.json();
      var info = { country: j.country_name || 'Unknown', city: j.city || 'Unknown' };
      try { localStorage.setItem('ftp-analytics-ip', JSON.stringify(info)); } catch (e) {}
      return info;
    } catch (e) {
      return { country: 'Unknown', city: 'Unknown' };
    }
  }

  function ensureVisitor(info) {
    if (localStorage.getItem('ftp-analytics-vid')) return;
    var p = sbInsert('visitors', { country: info.country, city: info.city });
    if (p && p[0] && p[0].id) {
      try { localStorage.setItem('ftp-analytics-vid', p[0].id); } catch (e) {}
    }
  }

  async function trackVisit() {
    try {
      var info = await getIpInfo();
      await ensureVisitor(info);
      var vid = null;
      try { vid = localStorage.getItem('ftp-analytics-vid'); } catch (e) {}
      await sbInsert('page_visits', {
        visitor_id: vid || null,
        country: info.country,
        city: info.city,
        path: currentPath(),
        source: source()
      });
    } catch (e) { /* analytics must never break the site */ }
  }

  function trackTool(slug) {
    if (!slug) return;
    sbInsert('tool_usage', { tool: slug }).catch(function () {});
  }

  function slugFromTarget(el) {
    if (!el) return null;
    var tab = el.closest && el.closest('.tab-btn');
    if (tab && tab.dataset.route) return tab.dataset.route;
    var card = el.closest && el.closest('.tool-card');
    if (card && card.dataset.card) return card.dataset.card;
    return null;
  }

  document.addEventListener('click', function (e) {
    var slug = slugFromTarget(e.target);
    if (slug) trackTool(slug);
  });

  function start() {
    trackVisit();
    window.addEventListener('hashchange', trackVisit);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
