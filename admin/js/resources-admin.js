/* FreeToolsPro Admin — Resources Manager.
   Manages rows in the Supabase `resources` table and files in the Supabase
   Storage bucket `resources`. Workflow: edit here -> optionally upload a
   replacement file -> Export JSON -> place files in resources/files/ ->
   run `python3 build-resources.py` -> commit/push (Cloudflare deploys). */
(function () {
  'use strict';
  var rows = [];
  var editingSlug = null;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function msg(text, ok) {
    var el = $('res-msg'); if (!el) return;
    el.textContent = text; el.style.color = ok ? '#15803d' : '#dc2626'; el.hidden = !text;
  }
  function sb() { return window.supabase || null; }
  function whenReady(fn) {
    var tries = 0;
    (function poll() {
      if (sb()) return fn();
      if (++tries > 40) return msg('Supabase client not ready. Check connection/config.', false);
      setTimeout(poll, 250);
    })();
  }

  function renderList() {
    var list = $('res-list'); if (!list) return;
    if (!rows.length) { list.innerHTML = '<p class="muted">No resources yet. Create the first one below.</p>'; return; }
    list.innerHTML = rows.map(function (p) {
      return '<div class="blog-row"><div><strong>' + esc(p.title) + '</strong> <span class="muted">/' + esc(p.slug) + ' · ' + esc(p.category) + ' · ' + esc(p.format || '') + ' · ' + esc(p.size_label || '') + (p.featured ? ' · ★ featured' : '') + ' · ' + (p.downloads || 0) + ' downloads</span></div>' +
        '<div><button type="button" class="btn btn-sm" data-res-edit="' + esc(p.slug) + '">Edit</button> ' +
        '<button type="button" class="btn btn-sm" data-res-feat="' + esc(p.slug) + '">' + (p.featured ? 'Unfeature' : 'Feature') + '</button> ' +
        '<button type="button" class="btn btn-sm danger" data-res-del="' + esc(p.slug) + '">Delete</button></div></div>';
    }).join('');
    list.querySelectorAll('[data-res-edit]').forEach(function (b) { b.addEventListener('click', function () { fillForm(b.dataset.resEdit); }); });
    list.querySelectorAll('[data-res-feat]').forEach(function (b) { b.addEventListener('click', function () { toggleFeature(b.dataset.resFeat); }); });
    list.querySelectorAll('[data-res-del]').forEach(function (b) { b.addEventListener('click', function () { removeRow(b.dataset.resDel); }); });
  }

  function load() {
    var client = sb(); if (!client) return;
    msg('Loading resources…', true);
    client.from('resources').select('*').order('featured', { ascending: false }).order('updated_at', { ascending: false }).then(function (res) {
      if (res.error) {
        msg('Could not load resources (' + res.error.message + '). If the resources table is missing, run the resources section of supabase/schema.sql in the Supabase SQL editor.', false);
        rows = []; renderList(); return;
      }
      rows = res.data || []; msg('', true); renderList();
    });
  }

  function fillForm(slug) {
    var p = rows.find(function (x) { return x.slug === slug; });
    if (!p) return;
    editingSlug = slug;
    $('res-title').value = p.title || '';
    $('res-slug').value = p.slug || '';
    $('res-category').value = p.category || 'pdf-templates';
    $('res-desc').value = p.description || '';
    $('res-file-name').value = p.file_name || '';
    $('res-file-url').value = p.file_url || '';
    $('res-format').value = p.format || '';
    $('res-size').value = p.size_label || '';
    $('res-license').value = p.license || '';
    $('res-tools').value = (p.tools || []).join(', ');
    $('res-featured').checked = !!p.featured;
    msg('Editing: ' + slug, true);
  }

  function collect() {
    var slug = $('res-slug').value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    if (!slug) throw new Error('Slug is required.');
    return {
      slug: slug,
      title: $('res-title').value.trim(),
      category: $('res-category').value,
      description: $('res-desc').value.trim(),
      file_name: $('res-file-name').value.trim(),
      file_url: $('res-file-url').value.trim(),
      format: $('res-format').value.trim().toUpperCase(),
      size_label: $('res-size').value.trim(),
      license: $('res-license').value.trim(),
      tools: $('res-tools').value.split(',').map(function (x) { return x.trim(); }).filter(Boolean),
      featured: $('res-featured').checked,
      updated_at: new Date().toISOString()
    };
  }

  function uploadFile(file, slug) {
    var client = sb();
    var path = slug + '/' + file.name;
    return client.storage.from('resources').upload(path, file, { upsert: true }).then(function (res) {
      if (res.error) throw new Error('Upload failed: ' + res.error.message + ' (create the public "resources" storage bucket first — see supabase/schema.sql)');
      var pub = client.storage.from('resources').getPublicUrl(path);
      return { name: file.name, url: pub.data.publicUrl, size: file.size };
    });
  }

  function save() {
    var client = sb(); if (!client) return;
    var row;
    try { row = collect(); } catch (e) { msg(e.message, false); return; }
    if (!row.title) { msg('Title is required.', false); return; }
    var fileInput = $('res-upload');
    var uploaded = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;
    msg(uploaded ? 'Uploading file…' : 'Saving…', true);
    var done = function () {
      var q = editingSlug && editingSlug !== row.slug
        ? client.from('resources').update(row).eq('slug', editingSlug)
        : client.from('resources').upsert(row, { onConflict: 'slug' });
      q.select().then(function (res) {
        if (res.error) { msg('Save failed: ' + res.error.message, false); return; }
        msg('Saved "' + row.title + '". Export JSON, sync files into resources/files/, run build-resources.py, then commit/push.', true);
        load();
      });
    };
    if (uploaded) {
      uploadFile(uploaded, row.slug).then(function (up) {
        row.file_name = up.name;
        row.file_url = up.url;
        if (!row.format) row.format = (up.name.split('.').pop() || '').toUpperCase();
        if (!row.size_label) row.size_label = up.size > 1048576 ? (up.size / 1048576).toFixed(1) + ' MB' : Math.round(up.size / 1024) + ' KB';
        done();
      }).catch(function (e) { msg(e.message, false); });
    } else done();
  }

  function toggleFeature(slug) {
    var p = rows.find(function (x) { return x.slug === slug; }); if (!p) return;
    sb().from('resources').update({ featured: !p.featured, updated_at: new Date().toISOString() }).eq('slug', slug).then(function (res) {
      if (res.error) { msg('Update failed: ' + res.error.message, false); return; }
      load();
    });
  }

  function removeRow(slug) {
    if (!window.confirm('Delete resource "' + slug + '"? This removes the database row (files in Storage are not deleted automatically).')) return;
    sb().from('resources').delete().eq('slug', slug).then(function (res) {
      if (res.error) { msg('Delete failed: ' + res.error.message, false); return; }
      msg('Deleted: ' + slug, true); if (editingSlug === slug) editingSlug = null; load();
    });
  }

  function exportJson() {
    var data = rows.map(function (p) {
      return {
        slug: p.slug, title: p.title, description: p.description || '', category: p.category,
        file: p.file_url ? p.file_url.split('/').pop().split('?')[0] : (p.file_name || ''),
        format: (p.format || '').toLowerCase(), size: p.size_label || '', license: p.license || '',
        featured: !!p.featured, tools: p.tools || [], downloads: p.downloads || 0
      };
    });
    var blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'resources-data.json'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    msg('Exported resources-data.json (' + data.length + ' resources). Sync files into resources/files/, run: python3 build-resources.py, then commit/push.', true);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('view-resources')) return;
    $('res-save').addEventListener('click', save);
    $('res-new').addEventListener('click', function () {
      editingSlug = null;
      ['res-title', 'res-slug', 'res-desc', 'res-file-name', 'res-file-url', 'res-format', 'res-size', 'res-license', 'res-tools'].forEach(function (id) { $(id).value = ''; });
      $('res-category').value = 'pdf-templates'; $('res-featured').checked = false;
      var up = $('res-upload'); if (up) up.value = '';
      msg('New resource — fill the form, optionally pick a file to upload, then Save.', true);
    });
    $('res-refresh').addEventListener('click', load);
    $('res-export').addEventListener('click', exportJson);
    whenReady(load);
  });
})();
