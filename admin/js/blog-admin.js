/* FreeToolsPro Admin — Blog Manager.
   Manages rows in the Supabase `blog_posts` table (see supabase/schema.sql).
   Workflow: edit here -> Save -> Export JSON -> replace blog-data.json in the
   repo -> run `python3 build-blog.py` -> commit/push (Cloudflare deploys). */
(function () {
  'use strict';
  var posts = [];
  var editingSlug = null;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function msg(text, ok) {
    var el = $('blog-msg'); if (!el) return;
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
    var list = $('blog-list'); if (!list) return;
    if (!posts.length) { list.innerHTML = '<p class="muted">No posts yet. Create the first one below.</p>'; return; }
    list.innerHTML = posts.map(function (p) {
      var chip = p.status === 'published' ? 'Published' : p.status === 'scheduled' ? 'Scheduled' : 'Draft';
      return '<div class="blog-row"><div><strong>' + esc(p.title || p.slug) + '</strong> <span class="muted">/' + esc(p.slug) + ' · ' + esc(chip) + (p.publish_at ? ' · ' + esc(p.publish_at) : '') + '</span></div>' +
        '<div><button type="button" class="btn btn-sm" data-blog-edit="' + esc(p.slug) + '">Edit</button> ' +
        '<button type="button" class="btn btn-sm" data-blog-toggle="' + esc(p.slug) + '">' + (p.status === 'published' ? 'Unpublish' : 'Publish') + '</button> ' +
        '<button type="button" class="btn btn-sm danger" data-blog-del="' + esc(p.slug) + '">Delete</button></div></div>';
    }).join('');
    list.querySelectorAll('[data-blog-edit]').forEach(function (b) { b.addEventListener('click', function () { fillForm(b.dataset.blogEdit); }); });
    list.querySelectorAll('[data-blog-toggle]').forEach(function (b) { b.addEventListener('click', function () { togglePublish(b.dataset.blogToggle); }); });
    list.querySelectorAll('[data-blog-del]').forEach(function (b) { b.addEventListener('click', function () { removePost(b.dataset.blogDel); }); });
  }

  function load() {
    var client = sb(); if (!client) return;
    msg('Loading posts…', true);
    client.from('blog_posts').select('*').order('updated_at', { ascending: false }).then(function (res) {
      if (res.error) {
        msg('Could not load posts (' + res.error.message + '). If the blog_posts table is missing, run the blog section of supabase/schema.sql in the Supabase SQL editor.', false);
        posts = []; renderList(); return;
      }
      posts = res.data || []; msg('', true); renderList();
    });
  }

  function fillForm(slug) {
    var p = posts.find(function (x) { return x.slug === slug; });
    if (!p) return;
    editingSlug = slug;
    $('blog-title').value = p.title || '';
    $('blog-slug').value = p.slug || '';
    $('blog-category').value = p.category || 'tips-and-tricks';
    $('blog-tags').value = (p.tags || []).join(', ');
    $('blog-desc').value = p.seo_description || p.description || '';
    $('blog-image').value = p.image_path || '';
    $('blog-tools').value = (p.tools || []).join(', ');
    $('blog-body').value = p.body_html || '';
    $('blog-faqs').value = JSON.stringify(p.faqs || [], null, 1);
    $('blog-status').value = p.status || 'draft';
    $('blog-publish-at').value = p.publish_at ? String(p.publish_at).slice(0, 16) : '';
    $('blog-featured').checked = !!p.featured;
    $('blog-trending').checked = !!p.trending;
    $('blog-popular').value = p.popular_rank || 0;
    msg('Editing: ' + slug, true);
  }

  function collect() {
    var faqs = [];
    try { faqs = JSON.parse($('blog-faqs').value || '[]'); } catch (e) { throw new Error('FAQs must be valid JSON: ' + e.message); }
    var slug = $('blog-slug').value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    if (!slug) throw new Error('Slug is required.');
    var when = $('blog-publish-at').value;
    return {
      slug: slug,
      title: $('blog-title').value.trim(),
      category: $('blog-category').value,
      tags: $('blog-tags').value.split(',').map(function (x) { return x.trim(); }).filter(Boolean),
      description: $('blog-desc').value.trim(),
      seo_title: $('blog-title').value.trim(),
      seo_description: $('blog-desc').value.trim(),
      image_path: $('blog-image').value.trim(),
      tools: $('blog-tools').value.split(',').map(function (x) { return x.trim(); }).filter(Boolean),
      body_html: $('blog-body').value,
      faqs: faqs,
      status: $('blog-status').value,
      publish_at: when ? new Date(when).toISOString() : null,
      featured: $('blog-featured').checked,
      trending: $('blog-trending').checked,
      popular_rank: parseInt($('blog-popular').value || '0', 10) || 0,
      updated_at: new Date().toISOString()
    };
  }

  function save() {
    var client = sb(); if (!client) return;
    var row;
    try { row = collect(); } catch (e) { msg(e.message, false); return; }
    if (!row.title) { msg('Title is required.', false); return; }
    msg('Saving…', true);
    var q = editingSlug && editingSlug !== row.slug
      ? client.from('blog_posts').update(row).eq('slug', editingSlug)
      : client.from('blog_posts').upsert(row, { onConflict: 'slug' });
    q.select().then(function (res) {
      if (res.error) { msg('Save failed: ' + res.error.message, false); return; }
      msg('Saved "' + row.title + '" (' + row.status + '). Export JSON, run build-blog.py, then commit/push to publish.', true);
      load();
    });
  }

  function togglePublish(slug) {
    var p = posts.find(function (x) { return x.slug === slug; }); if (!p) return;
    var next = p.status === 'published' ? 'draft' : 'published';
    sb().from('blog_posts').update({ status: next, updated_at: new Date().toISOString() }).eq('slug', slug).then(function (res) {
      if (res.error) { msg('Update failed: ' + res.error.message, false); return; }
      msg((next === 'published' ? 'Published' : 'Unpublished') + ': ' + slug + '. Rebuild the blog to apply.', true);
      load();
    });
  }

  function removePost(slug) {
    if (!window.confirm('Delete post "' + slug + '" permanently?')) return;
    sb().from('blog_posts').delete().eq('slug', slug).then(function (res) {
      if (res.error) { msg('Delete failed: ' + res.error.message, false); return; }
      msg('Deleted: ' + slug, true); if (editingSlug === slug) editingSlug = null; load();
    });
  }

  function exportJson() {
    var data = posts.map(function (p) {
      return {
        slug: p.slug, title: p.title, desc: p.seo_description || p.description || '', category: p.category,
        tags: p.tags || [], date: (p.publish_at || p.created_at || '').slice(0, 10), updated: (p.updated_at || '').slice(0, 10),
        featured: !!p.featured, trending: !!p.trending, popular: p.popular_rank || 0,
        tools: p.tools || [], image: p.image_path || '', body: p.body_html || '', faqs: p.faqs || [], status: p.status || 'draft'
      };
    });
    var blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'blog-data.json'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    msg('Exported blog-data.json (' + data.length + ' posts). Replace the repo file, run: python3 build-blog.py, then commit/push.', true);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('view-blog')) return;
    $('blog-save').addEventListener('click', save);
    $('blog-new').addEventListener('click', function () {
      editingSlug = null;
      ['blog-title', 'blog-slug', 'blog-tags', 'blog-desc', 'blog-image', 'blog-tools', 'blog-body', 'blog-faqs'].forEach(function (id) { $(id).value = ''; });
      $('blog-faqs').value = '[]'; $('blog-status').value = 'draft'; $('blog-popular').value = 0;
      $('blog-featured').checked = false; $('blog-trending').checked = false; $('blog-publish-at').value = '';
      msg('New draft — fill the form and Save.', true);
    });
    $('blog-refresh').addEventListener('click', load);
    $('blog-export').addEventListener('click', exportJson);
    whenReady(load);
  });
})();
