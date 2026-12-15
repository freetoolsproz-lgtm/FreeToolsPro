/* FreeToolsPro Admin — AI Tools registry.
   Lists every AI tool with an availability status. Statuses persist to the
   `ai_tools_config` Supabase table when it exists (see supabase/schema.sql);
   otherwise they are kept in localStorage with a notice. */
(function () {
  'use strict';
  var TOOLS = [
    ['ai-writing-assistant', 'AI Writing Assistant', 'On-device'],
    ['ai-summarizer', 'AI Text Summarizer', 'On-device'],
    ['ai-translator', 'AI Translator', 'Live API (MyMemory)'],
    ['ai-grammar-checker', 'AI Grammar Checker', 'On-device'],
    ['ai-content-rewriter', 'AI Content Rewriter', 'On-device'],
    ['ai-image-generator', 'AI Image Generator', 'Free AI service (Pollinations)'],
    ['ai-logo-generator', 'AI Logo Generator', 'On-device'],
    ['ai-resume-assistant', 'AI Resume Assistant', 'On-device'],
    ['bg-remove', 'AI Background Remover', 'On-device ML'],
    ['upscaler', 'AI Image Upscaler', 'On-device'],
    ['ocr', 'Image to Text (OCR)', 'On-device'],
    ['vector-trace', 'Vectorizer', 'On-device'],
    ['pdf-to-word', 'PDF to Word', 'On-device']
  ];
  var KEY = 'ftp-ai-config-v1';
  var cfg = {};

  function $(id) { return document.getElementById(id); }
  function msg(text, ok) {
    var el = $('ai-msg'); if (!el) return;
    el.textContent = text; el.style.color = ok ? '#15803d' : '#dc2626'; el.hidden = !text;
  }
  function loadLocal() { try { cfg = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { cfg = {}; } }
  function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {} }

  function render() {
    var list = $('ai-list'); if (!list) return;
    list.innerHTML = TOOLS.map(function (t) {
      var slug = t[0], cur = (cfg[slug] && cfg[slug].status) || 'active';
      return '<div class="blog-row"><div><strong>' + t[1] + '</strong> <span class="muted">/' + slug + ' · ' + t[2] + '</span></div>' +
        '<div><select data-ai-status="' + slug + '">' +
        ['active', 'maintenance', 'off'].map(function (s) { return '<option value="' + s + '"' + (s === cur ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
        '</select> <button type="button" class="btn btn-sm" data-ai-feat="' + slug + '">' + ((cfg[slug] && cfg[slug].featured) ? '★ Featured' : '☆ Feature') + '</button></div></div>';
    }).join('');
    list.querySelectorAll('[data-ai-status]').forEach(function (sel) {
      sel.addEventListener('change', function () { setStatus(sel.dataset.aiStatus, sel.value); });
    });
    list.querySelectorAll('[data-ai-feat]').forEach(function (b) {
      b.addEventListener('click', function () {
        var slug = b.dataset.aiFeat;
        cfg[slug] = cfg[slug] || {}; cfg[slug].featured = !cfg[slug].featured;
        persist(slug); render();
      });
    });
  }

  function setStatus(slug, status) {
    cfg[slug] = cfg[slug] || {}; cfg[slug].status = status;
    persist(slug);
    msg(slug + ' → ' + status + (window.supabase ? '' : ' (saved locally — Supabase config table not connected)'), true);
  }

  function persist(slug) {
    saveLocal();
    var c = window.supabase; if (!c || !cfg[slug]) return;
    c.from('ai_tools_config').upsert({ slug: slug, status: cfg[slug].status || 'active', featured: !!cfg[slug].featured, updated_at: new Date().toISOString() }, { onConflict: 'slug' }).then(function (res) {
      if (res.error) console.warn('AI config sync failed (table missing?):', res.error.message);
    });
  }

  function loadRemote() {
    var c = window.supabase; if (!c) { msg('Supabase not connected — showing local config. Run the ai_tools_config section of supabase/schema.sql to sync.', false); return; }
    c.from('ai_tools_config').select('*').then(function (res) {
      if (res.error) { msg('ai_tools_config table not found yet — run the AI section of supabase/schema.sql. Showing local settings meanwhile.', false); return; }
      (res.data || []).forEach(function (r) { cfg[r.slug] = { status: r.status, featured: !!r.featured }; });
      saveLocal(); render();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('view-ai')) return;
    loadLocal(); render();
    var tries = 0;
    (function poll() {
      if (window.supabase) return loadRemote();
      if (++tries > 40) return;
      setTimeout(poll, 250);
    })();
  });
})();
