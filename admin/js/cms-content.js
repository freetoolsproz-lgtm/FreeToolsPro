/* FreeToolsPro Admin — CMS content modules (Phase 9): tools management,
   categories, pages CRUD with rich-text toolbar + preview, media library,
   and the blog editor toolbar. All data is real (Supabase + tool index). */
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
  function fmtBytes(n) {
    n = +n || 0;
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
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
  function openPreview(title, bodyHtml) {
    var doc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>' + esc(title) + '</title>' +
      '<style>body{font-family:Inter,system-ui,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;line-height:1.7;color:#1e293b}img{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:6px 10px}pre{background:#0f172a;color:#e2e8f0;padding:14px;border-radius:10px;overflow:auto}blockquote{border-left:4px solid #6d28d9;margin-left:0;padding-left:16px;color:#475569}a{color:#4f46e5}</style></head><body><h1>' +
      esc(title) + '</h1>' + (bodyHtml || '') + '</body></html>';
    var url = URL.createObjectURL(new Blob([doc], { type: 'text/html' }));
    window.open(url, '_blank', 'noopener');
    setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
  }

  /* ---------------- shared media upload ---------------- */
  window.CMS_uploadMedia = async function (file, usedIn) {
    var c = sb();
    if (!c) throw new Error('Supabase client not ready');
    if (file.size > 25 * 1048576) throw new Error('File too large (max 25 MB): ' + file.name);
    var ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
    var path = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
    var up = await c.storage.from('media').upload(path, file, { contentType: file.type || undefined, upsert: false });
    if (up.error) throw up.error;
    var url = c.storage.from('media').getPublicUrl(path).data.publicUrl;
    await c.from('media_library').insert({
      file_name: file.name, file_path: path, mime_type: file.type || '', size_bytes: file.size,
      alt_text: '', used_in: usedIn || '', created_by: window.CMS_EMAIL || ''
    });
    return url;
  };
  function mediaUrl(path) {
    var c = sb();
    return c ? c.storage.from('media').getPublicUrl(path).data.publicUrl : '';
  }

  /* ---------------- rich-text toolbar (textarea based) ---------------- */
  function insertAround(ta, before, after, placeholder) {
    var s = ta.selectionStart, e = ta.selectionEnd;
    var sel = ta.value.slice(s, e) || placeholder || 'text';
    var ins = before + sel + after;
    if (ta.setRangeText) ta.setRangeText(ins, s, e, 'end');
    else ta.value = ta.value.slice(0, s) + ins + ta.value.slice(e);
    ta.focus();
    ta.selectionStart = ta.selectionEnd = s + ins.length;
  }
  function insertAtCursor(ta, text) {
    var s = ta.selectionStart, e = ta.selectionEnd;
    if (ta.setRangeText) ta.setRangeText(text, s, e, 'end');
    else ta.value = ta.value.slice(0, s) + text + ta.value.slice(e);
    ta.focus();
  }
  function buildToolbar(container, textarea, opts) {
    opts = opts || {};
    function btn(label, title, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn-ghost'; b.textContent = label; b.title = title;
      b.addEventListener('click', function (ev) { ev.preventDefault(); fn(); });
      container.appendChild(b);
    }
    btn('B', 'Bold', function () { insertAround(textarea, '<strong>', '</strong>', 'bold text'); });
    btn('I', 'Italic', function () { insertAround(textarea, '<em>', '</em>', 'italic text'); });
    btn('H2', 'Heading 2', function () { insertAround(textarea, '<h2>', '</h2>', 'Heading'); });
    btn('H3', 'Heading 3', function () { insertAround(textarea, '<h3>', '</h3>', 'Subheading'); });
    btn('P', 'Paragraph', function () { insertAround(textarea, '<p>', '</p>', 'Paragraph text'); });
    btn('List', 'Bullet list', function () { insertAround(textarea, '<ul>\n<li>', '</li>\n</ul>', 'Item'); });
    btn('1. List', 'Numbered list', function () { insertAround(textarea, '<ol>\n<li>', '</li>\n</ol>', 'Item'); });
    btn('Quote', 'Quote', function () { insertAround(textarea, '<blockquote>', '</blockquote>', 'Quote'); });
    btn('Code', 'Code block', function () { insertAround(textarea, '<pre><code>', '</code></pre>', 'code'); });
    btn('Link', 'Insert link', function () {
      var url = window.prompt('Link URL', 'https://');
      if (url) insertAround(textarea, '<a href="' + url.replace(/"/g, '') + '">', '</a>', 'link text');
    });
    btn('Table', 'Insert table', function () {
      insertAtCursor(textarea, '\n<table><thead><tr><th>Head 1</th><th>Head 2</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td></tr></tbody></table>\n');
    });
    btn('Image', 'Upload image from Media Library', function () {
      var inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'image/*';
      inp.addEventListener('change', async function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        try {
          var url = await window.CMS_uploadMedia(f, opts.usedIn || 'editor');
          insertAtCursor(textarea, '\n<img src="' + url + '" alt="" />\n');
        } catch (err) {
          if (opts.onError) opts.onError(err.message || String(err));
          else window.alert('Image upload failed: ' + (err.message || err));
        }
      });
      inp.click();
    });
    if (opts.onPreview) btn('Preview', 'Preview rendered page', opts.onPreview);
  }

  /* ---------------- tools index (real, from public index.html) ---------------- */
  var toolsIndex = null;
  async function loadToolsIndex() {
    if (toolsIndex) return toolsIndex;
    var html = await (await fetch('../index.html')).text();
    var out = [], re = /<button class="tab-btn" data-route="([^"]+)"[^>]*data-category="([^"]*)"[^>]*>([\s\S]*?)<\/button>/g, m;
    while ((m = re.exec(html))) {
      var label = m[3].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      out.push({ slug: m[1], category: m[2] || 'daily', label: label || m[1] });
    }
    toolsIndex = out;
    return out;
  }

  /* ---------------- tools management ---------------- */
  var tmLoaded = false;
  async function renderTools(force) {
    var c = sb(), msg = $('tm-msg'), body = $('tm-body');
    if (!c || !body) return;
    var tools = await loadToolsIndex();
    var settings = {};
    var sr = await c.from('tool_settings').select('*');
    (sr.data || []).forEach(function (r) { settings[r.slug] = r; });
    var usage = {};
    try {
      var ur = await c.from('tool_usage').select('tool').limit(10000);
      (ur.data || []).forEach(function (r) { usage[r.tool] = (usage[r.tool] || 0) + 1; });
    } catch (e) {}
    var catSel = $('tm-cat');
    if (catSel && catSel.options.length <= 1) {
      Array.from(new Set(tools.map(function (t) { return t.category; }))).sort().forEach(function (cat) {
        var op = document.createElement('option'); op.value = cat; op.textContent = cat; catSel.appendChild(op);
      });
    }
    var q = (($('tm-search') && $('tm-search').value) || '').toLowerCase().trim();
    var cat = catSel ? catSel.value : '';
    var rows = tools.filter(function (t) {
      return (!cat || t.category === cat) && (!q || (t.slug + ' ' + t.label).toLowerCase().indexOf(q) >= 0);
    });
    body.innerHTML = rows.map(function (t) {
      var s = settings[t.slug] || {};
      return '<tr data-slug="' + esc(t.slug) + '">' +
        '<td><b>' + esc(t.label) + '</b><br><small class="muted">' + esc(t.slug) + '</small></td>' +
        '<td>' + esc(t.category) + '</td><td>' + (usage[t.slug] || 0) + '</td>' +
        '<td><input type="checkbox" data-f="enabled" ' + (s.enabled === false ? '' : 'checked') + '></td>' +
        '<td><input type="checkbox" data-f="featured" ' + (s.featured ? 'checked' : '') + '></td>' +
        '<td><input type="checkbox" data-f="homepage_visible" ' + (s.homepage_visible === false ? '' : 'checked') + '></td>' +
        '<td><input type="text" data-f="custom_title" value="' + esc(s.custom_title || '') + '" placeholder="—"></td>' +
        '<td><input type="text" data-f="seo_title" value="' + esc(s.seo_title || '') + '" placeholder="—"></td>' +
        '<td><input type="text" data-f="seo_description" value="' + esc(s.seo_description || '') + '" placeholder="—"></td>' +
        '<td><button type="button" class="btn btn-primary btn-sm" data-tm-save="' + esc(t.slug) + '">Save</button></td></tr>';
    }).join('') || '<tr><td colspan="10" class="muted">No tools match.</td></tr>';
    tmLoaded = true;
    showMsg(msg, rows.length + ' tools shown.', true);
  }
  async function saveToolRow(slug) {
    var c = sb(); if (!c) return;
    var tr = document.querySelector('tr[data-slug="' + slug + '"]');
    if (!tr) return;
    function val(f) { var el = tr.querySelector('[data-f="' + f + '"]'); return el ? (el.type === 'checkbox' ? el.checked : el.value.trim()) : ''; }
    var row = {
      slug: slug, enabled: val('enabled'), featured: val('featured'), homepage_visible: val('homepage_visible'),
      custom_title: val('custom_title'), seo_title: val('seo_title'), seo_description: val('seo_description'),
      updated_at: new Date().toISOString()
    };
    var res = await c.from('tool_settings').upsert(row, { onConflict: 'slug' });
    showMsg($('tm-msg'), res.error ? ('Save failed: ' + res.error.message) : ('Saved: ' + slug), !res.error);
  }

  /* ---------------- categories management ---------------- */
  var CAT_LABELS = { image: 'Image Tools', pdf: 'PDF Tools', media: 'Video & Audio Tools', finance: 'Finance & Business Tools', education: 'Student & Education Tools', text: 'Text & Writing Tools', design: 'Design & Social Media Tools', docs: 'Documents & Office Tools', dev: 'Developer & SEO Tools', daily: 'Daily Utility Tools' };
  async function renderCategories() {
    var c = sb(), list = $('cat-list');
    if (!c || !list) return;
    var tools = await loadToolsIndex();
    var counts = {};
    tools.forEach(function (t) { counts[t.category] = (counts[t.category] || 0) + 1; });
    var saved = {};
    try {
      var r = await c.from('cms_settings').select('value').eq('key', 'categories').maybeSingle();
      if (!r.error && r.data) saved = r.data.value || {};
    } catch (e) {}
    list.innerHTML = '<table class="cms-table"><thead><tr><th>Key</th><th>Tools</th><th>Label</th><th>Order</th><th>Visible</th></tr></thead><tbody>' +
      Object.keys(CAT_LABELS).map(function (k, i) {
        var s = saved[k] || {};
        return '<tr data-cat="' + esc(k) + '"><td><b>' + esc(k) + '</b></td><td>' + (counts[k] || 0) + '</td>' +
          '<td><input type="text" data-cf="label" value="' + esc(s.label || CAT_LABELS[k]) + '"></td>' +
          '<td><input type="number" data-cf="order" value="' + (s.order != null ? s.order : i) + '" style="width:70px"></td>' +
          '<td><input type="checkbox" data-cf="visible" ' + (s.visible === false ? '' : 'checked') + '></td></tr>';
      }).join('') + '</tbody></table>';
  }
  async function saveCategories() {
    var c = sb(); if (!c) return;
    var value = {};
    document.querySelectorAll('tr[data-cat]').forEach(function (tr) {
      var k = tr.dataset.cat;
      function v(f) { var el = tr.querySelector('[data-cf="' + f + '"]'); return el ? (el.type === 'checkbox' ? el.checked : el.value.trim()) : ''; }
      value[k] = { label: v('label'), order: parseInt(v('order'), 10) || 0, visible: v('visible') };
    });
    var res = await c.from('cms_settings').upsert({ key: 'categories', value: value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    showMsg($('cat-msg'), res.error ? ('Save failed: ' + res.error.message) : 'Categories saved.', !res.error);
  }

  /* ---------------- pages CRUD ---------------- */
  var pages = [], editingSlug = null;
  async function loadPages() {
    var c = sb(), list = $('pages-list');
    if (!c || !list) return;
    var res = await c.from('cms_pages').select('*').order('updated_at', { ascending: false });
    if (res.error) { list.innerHTML = '<p class="muted">Could not load pages: ' + esc(res.error.message) + ' (run RUN_THIS_CMS.sql)</p>'; return; }
    pages = res.data || [];
    list.innerHTML = pages.length ? '<table class="cms-table"><thead><tr><th>Page</th><th>Status</th><th>Updated</th><th></th></tr></thead><tbody>' +
      pages.map(function (p) {
        return '<tr><td><b>' + esc(p.title) + '</b><br><small class="muted">/pages/' + esc(p.slug) + '/</small></td><td>' + esc(p.status) + '</td><td>' + esc(String(p.updated_at || '').slice(0, 16).replace('T', ' ')) + '</td>' +
          '<td style="white-space:nowrap"><button type="button" class="btn btn-ghost btn-sm" data-pg-edit="' + esc(p.slug) + '">Edit</button> ' +
          '<button type="button" class="btn btn-ghost btn-sm" data-pg-preview="' + esc(p.slug) + '">Preview</button> ' +
          '<button type="button" class="btn btn-ghost btn-sm danger" data-pg-del="' + esc(p.slug) + '">Delete</button></td></tr>';
      }).join('') + '</tbody></table>'
      : '<p class="muted">No pages yet. Create the first one below.</p>';
  }
  function resetPageForm() {
    editingSlug = null;
    ['pg-title', 'pg-slug', 'pg-image', 'pg-body', 'pg-seo-title', 'pg-seo-desc', 'pg-publish-at'].forEach(function (id) { var el = $(id); if (el) el.value = ''; });
    $('pg-status').value = 'draft';
    $('pg-featured').checked = false;
    $('pg-form-title').textContent = 'New / Edit Page';
  }
  function fillPageForm(slug) {
    var p = pages.find(function (x) { return x.slug === slug; });
    if (!p) return;
    editingSlug = slug;
    $('pg-title').value = p.title || '';
    $('pg-slug').value = p.slug || '';
    $('pg-image').value = p.image_path || '';
    $('pg-body').value = p.body_html || '';
    $('pg-seo-title').value = p.seo_title || '';
    $('pg-seo-desc').value = p.seo_description || '';
    $('pg-status').value = p.status || 'draft';
    $('pg-publish-at').value = p.publish_at ? String(p.publish_at).slice(0, 16) : '';
    $('pg-featured').checked = !!p.featured;
    $('pg-form-title').textContent = 'Editing: ' + p.slug;
    showMsg($('pg-msg'), '', true);
  }
  function collectPage(status) {
    var pubAt = $('pg-publish-at').value;
    return {
      slug: $('pg-slug').value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      title: $('pg-title').value.trim(),
      body_html: $('pg-body').value,
      image_path: $('pg-image').value.trim(),
      seo_title: $('pg-seo-title').value.trim(),
      seo_description: $('pg-seo-desc').value.trim(),
      status: status,
      publish_at: pubAt ? new Date(pubAt).toISOString() : (status === 'published' ? new Date().toISOString() : null),
      featured: $('pg-featured').checked,
      author_email: window.CMS_EMAIL || '',
      updated_at: new Date().toISOString()
    };
  }
  async function savePage(status) {
    var c = sb(), msg = $('pg-msg');
    if (!c) return;
    var row = collectPage(status);
    if (!row.slug || !row.title) { showMsg(msg, 'Title and slug are required.', false); return; }
    if (status === 'scheduled' && !row.publish_at) { showMsg(msg, 'Set a Publish-at date/time for scheduling.', false); return; }
    var res = await c.from('cms_pages').upsert(row, { onConflict: 'slug' }).select();
    if (res.error) { showMsg(msg, 'Save failed: ' + res.error.message, false); return; }
    editingSlug = row.slug;
    showMsg(msg, 'Saved as ' + status + ': /pages/' + row.slug + '/', true);
    loadPages();
  }
  async function deletePage(slug) {
    if (!slug || !window.confirm('Delete page "' + slug + '"? This cannot be undone.')) return;
    var res = await sb().from('cms_pages').delete().eq('slug', slug);
    if (res.error) { showMsg($('pg-msg'), 'Delete failed: ' + res.error.message, false); return; }
    if (editingSlug === slug) resetPageForm();
    showMsg($('pg-msg'), 'Deleted: ' + slug, true);
    loadPages();
  }
  function exportPages() {
    downloadJSON('pages-data.json', pages.map(function (p) {
      return { slug: p.slug, title: p.title, body: p.body_html || '', image: p.image_path || '', seo_title: p.seo_title || '', seo_description: p.seo_description || '', status: p.status || 'draft', publish_at: p.publish_at || null, featured: !!p.featured };
    }));
  }

  /* ---------------- media library ---------------- */
  var mediaAll = [];
  function mediaKind(m) {
    m = m || '';
    if (m.indexOf('image/') === 0) return 'image';
    if (m === 'application/pdf') return 'pdf';
    if (/word|text|spreadsheet|presentation|officedocument|ms-|csv/.test(m)) return 'doc';
    return 'other';
  }
  async function loadMedia() {
    var c = sb(), grid = $('media-grid');
    if (!c || !grid) return;
    var res = await c.from('media_library').select('*').order('created_at', { ascending: false }).limit(500);
    if (res.error) { grid.innerHTML = '<p class="muted">Could not load media: ' + esc(res.error.message) + ' (run RUN_THIS_CMS.sql)</p>'; return; }
    mediaAll = res.data || [];
    renderMedia();
  }
  function renderMedia() {
    var grid = $('media-grid'); if (!grid) return;
    var type = $('media-type') ? $('media-type').value : '';
    var q = (($('media-search') && $('media-search').value) || '').toLowerCase().trim();
    var rows = mediaAll.filter(function (f) {
      var kind = mediaKind(f.mime_type);
      return (!type || kind === type) && (!q || (f.file_name + ' ' + (f.alt_text || '') + ' ' + (f.used_in || '')).toLowerCase().indexOf(q) >= 0);
    });
    grid.innerHTML = rows.length ? rows.map(function (f) {
      var url = mediaUrl(f.file_path);
      var thumb = mediaKind(f.mime_type) === 'image'
        ? '<img src="' + esc(url) + '" alt="' + esc(f.alt_text || '') + '" loading="lazy">'
        : '<div class="media-thumb-icon"><i data-lucide="file"></i></div>';
      return '<div class="media-card" data-media-id="' + esc(f.id) + '">' + thumb +
        '<div class="media-meta"><b>' + esc(f.file_name) + '</b><br>' + esc(f.mime_type || 'unknown') + ' · ' + fmtBytes(f.size_bytes) + '<br>' + esc(String(f.created_at || '').slice(0, 10)) + '</div>' +
        '<input type="text" data-mf="alt_text" placeholder="Alt text" value="' + esc(f.alt_text || '') + '">' +
        '<input type="text" data-mf="used_in" placeholder="Used in (e.g. blog:slug)" value="' + esc(f.used_in || '') + '">' +
        '<div class="media-actions">' +
        '<a class="btn btn-ghost btn-sm" href="' + esc(url) + '" target="_blank" rel="noopener">Open</a>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-media-save="' + esc(f.id) + '">Save</button>' +
        '<label class="btn btn-ghost btn-sm" style="cursor:pointer">Replace<input type="file" data-media-replace="' + esc(f.id) + '" hidden></label>' +
        '<button type="button" class="btn btn-ghost btn-sm danger" data-media-del="' + esc(f.id) + '">Delete</button>' +
        '</div></div>';
    }).join('') : '<p class="muted">No media files match.</p>';
    if (window.lucide) { try { lucide.createIcons(); } catch (e) {} }
  }

  /* ---------------- view hook ---------------- */
  var prevOnView = window.CMS_onView;
  window.CMS_onView = function (name) {
    if (prevOnView) { try { prevOnView(name); } catch (e) {} }
    if (name === 'toolmgmt') renderTools(false);
    else if (name === 'categories') renderCategories();
    else if (name === 'pages') loadPages();
    else if (name === 'media') loadMedia();
  };

  /* ---------------- init ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    // Blog editor toolbar + preview (textarea based, blog-admin untouched).
    var blogTa = $('blog-body');
    if (blogTa) {
      var bar = document.createElement('div');
      bar.className = 'editor-toolbar';
      var label = blogTa.closest('label');
      if (label && label.parentNode) label.parentNode.insertBefore(bar, label);
      buildToolbar(bar, blogTa, {
        usedIn: 'blog editor',
        onError: function (t) { showMsg($('blog-msg'), t, false); },
        onPreview: function () { openPreview(($('blog-title') || {}).value || 'Post', blogTa.value); }
      });
    }
    // Pages toolbar.
    var pgTa = $('pg-body'), pgBar = $('pg-toolbar');
    if (pgTa && pgBar) {
      buildToolbar(pgBar, pgTa, {
        usedIn: 'page editor',
        onError: function (t) { showMsg($('pg-msg'), t, false); },
        onPreview: function () { openPreview(($('pg-title') || {}).value || 'Page', pgTa.value); }
      });
    }

    var tmBody = $('tm-body');
    if (tmBody) tmBody.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tm-save]');
      if (b) saveToolRow(b.dataset.tmSave);
    });
    var tmSearch = $('tm-search');
    if (tmSearch) tmSearch.addEventListener('input', function () { renderTools(false); });
    var tmCat = $('tm-cat');
    if (tmCat) tmCat.addEventListener('change', function () { renderTools(false); });
    var tmRefresh = $('tm-refresh');
    if (tmRefresh) tmRefresh.addEventListener('click', function () { toolsIndex = null; renderTools(true); });

    var catSave = $('cat-save');
    if (catSave) catSave.addEventListener('click', saveCategories);

    var pagesList = $('pages-list');
    if (pagesList) pagesList.addEventListener('click', function (e) {
      var ed = e.target.closest('[data-pg-edit]');
      var pv = e.target.closest('[data-pg-preview]');
      var del = e.target.closest('[data-pg-del]');
      if (ed) fillPageForm(ed.dataset.pgEdit);
      else if (pv) { var p = pages.find(function (x) { return x.slug === pv.dataset.pgPreview; }); if (p) openPreview(p.title, p.body_html); }
      else if (del) deletePage(del.dataset.pgDel);
    });
    var bind = function (id, fn) { var el = $(id); if (el) el.addEventListener('click', fn); };
    bind('pg-draft', function () { savePage('draft'); });
    bind('pg-publish', function () { savePage('published'); });
    bind('pg-schedule', function () { savePage('scheduled'); });
    bind('pg-preview', function () { openPreview(($('pg-title') || {}).value || 'Page', ($('pg-body') || {}).value || ''); });
    bind('pg-delete', function () { deletePage(editingSlug || $('pg-slug').value.trim()); });
    bind('pages-new', resetPageForm);
    bind('pages-refresh', loadPages);
    bind('pages-export', exportPages);

    var mediaGrid = $('media-grid');
    if (mediaGrid) {
      mediaGrid.addEventListener('click', async function (e) {
        var save = e.target.closest('[data-media-save]');
        var del = e.target.closest('[data-media-del]');
        var c = sb(); if (!c) return;
        if (save) {
          var card = save.closest('[data-media-id]');
          var row = { alt_text: card.querySelector('[data-mf="alt_text"]').value, used_in: card.querySelector('[data-mf="used_in"]').value.trim() };
          var res = await c.from('media_library').update(row).eq('id', save.dataset.mediaSave);
          showMsg($('media-msg'), res.error ? ('Save failed: ' + res.error.message) : 'Media info saved.', !res.error);
        } else if (del) {
          var f = mediaAll.find(function (x) { return x.id === del.dataset.mediaDel; });
          if (!f) return;
          if ((f.used_in || '').trim() && !window.confirm('This file is marked as used in: ' + f.used_in + '\nDeleting it may break that content. Replace the references first.\n\nDelete anyway?')) return;
          if (!window.confirm('Delete ' + f.file_name + '? This cannot be undone.')) return;
          await c.storage.from('media').remove([f.file_path]);
          var r2 = await c.from('media_library').delete().eq('id', f.id);
          showMsg($('media-msg'), r2.error ? ('Delete failed: ' + r2.error.message) : 'Deleted: ' + f.file_name, !r2.error);
          loadMedia();
        }
      });
      mediaGrid.addEventListener('change', async function (e) {
        var inp = e.target.closest('[data-media-replace]');
        if (!inp || !inp.files || !inp.files[0]) return;
        var f = mediaAll.find(function (x) { return x.id === inp.dataset.mediaReplace; });
        var c = sb(); if (!c || !f) return;
        var file = inp.files[0];
        var up = await c.storage.from('media').upload(f.file_path, file, { contentType: file.type || undefined, upsert: true });
        if (up.error) { showMsg($('media-msg'), 'Replace failed: ' + up.error.message, false); return; }
        await c.from('media_library').update({ file_name: file.name, mime_type: file.type || '', size_bytes: file.size }).eq('id', f.id);
        showMsg($('media-msg'), 'Replaced: ' + file.name, true);
        loadMedia();
      });
    }
    var mediaType = $('media-type'), mediaSearch = $('media-search');
    if (mediaType) mediaType.addEventListener('change', renderMedia);
    if (mediaSearch) mediaSearch.addEventListener('input', renderMedia);
    bind('media-upload-btn', async function () {
      var inp = $('media-files');
      if (!inp || !inp.files || !inp.files.length) { showMsg($('media-msg'), 'Choose file(s) first.', false); return; }
      var ok = 0, lastErr = '';
      for (var i = 0; i < inp.files.length; i++) {
        try { await window.CMS_uploadMedia(inp.files[i], ''); ok++; }
        catch (err) { lastErr = err.message || String(err); }
      }
      showMsg($('media-msg'), ok + ' file(s) uploaded.' + (lastErr ? ' Error: ' + lastErr : ''), ok > 0);
      inp.value = '';
      loadMedia();
    });
  });
})();
