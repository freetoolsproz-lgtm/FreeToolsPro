/* FreeToolsPro Admin — complete Website Settings CMS (ultra upgrade).
   Every field here is real: stored in Supabase cms_settings and applied on the
   public site by site-settings.js. No decorative switches. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function sb() { return window.supabase || null; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function msg(text, ok) {
    var el = $('ws-msg'); if (!el) return;
    el.textContent = text; el.style.color = ok ? '#15803d' : '#dc2626'; el.hidden = !text;
  }
  function field(label, id, value, type, extra) {
    type = type || 'text';
    if (type === 'checkbox') {
      return '<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="' + id + '" ' + (value ? 'checked' : '') + '> ' + esc(label) + '</label>';
    }
    if (type === 'select') {
      return '<label>' + esc(label) + '<select id="' + id + '">' + extra.map(function (o) {
        return '<option value="' + esc(o[0]) + '"' + (String(value) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select></label>';
    }
    if (type === 'textarea') {
      return '<label>' + esc(label) + '<textarea id="' + id + '" rows="3">' + esc(value || '') + '</textarea></label>';
    }
    return '<label>' + esc(label) + '<input type="' + type + '" id="' + id + '" value="' + esc(value == null ? '' : value) + '" /></label>';
  }
  var GROUPS = [
    { key: 'general', title: 'General Settings', fields: [
      ['ws-site-name', 'Website name', 'site_name', 'text'],
      ['ws-tagline', 'Website description / tagline', 'tagline', 'text'],
      ['ws-contact', 'Contact email', 'contact_email', 'text'],
      ['ws-github', 'GitHub URL', 'github_url', 'text'],
      ['ws-x', 'X (Twitter) URL', 'x_url', 'text'],
      ['ws-facebook', 'Facebook URL', 'facebook_url', 'text'],
      ['ws-instagram', 'Instagram URL', 'instagram_url', 'text'],
      ['ws-logo', 'Logo URL', 'logo_url', 'text'],
      ['ws-favicon', 'Favicon URL', 'favicon_url', 'text'],
      ['ws-lang', 'Default language', 'default_language', 'select', [['', 'Browser detect'], ['en', 'English'], ['hi', 'Hindi'], ['ur', 'Urdu'], ['ar', 'Arabic']]],
      ['ws-tz', 'Time zone', 'timezone', 'select', [['UTC', 'UTC'], ['Asia/Kolkata', 'Asia/Kolkata'], ['Asia/Karachi', 'Asia/Karachi'], ['America/New_York', 'America/New_York'], ['Europe/London', 'Europe/London']]]
    ] },
    { key: 'homepage', title: 'Homepage Settings', fields: [
      ['ws-hero-show', 'Show hero section', 'hero_show', 'checkbox'],
      ['ws-hero-title', 'Hero headline', 'hero_title', 'text'],
      ['ws-hero-desc', 'Hero description', 'hero_description', 'textarea'],
      ['ws-hero-search', 'Show smart search in hero', 'hero_search', 'checkbox'],
      ['ws-featured', 'Featured tool slugs (comma separated)', 'featured_tools', 'text'],
      ['ws-popular', 'Popular tool slugs (comma separated)', 'popular_tools', 'text'],
      ['ws-blog-show', 'Show Latest Blog section', 'blog_section', 'checkbox'],
      ['ws-res-show', 'Show Free Resources section', 'resources_section', 'checkbox'],
      ['ws-trust-show', 'Show trust features strip', 'trust_section', 'checkbox'],
      ['ws-order', 'Section order (comma separated ids)', 'section_order', 'text']
    ] },
    { key: 'tools', title: 'Tools Settings', fields: [
      ['ws-tool-default', 'New tools enabled by default', 'tool_default_enabled', 'checkbox'],
      ['ws-tool-related', 'Show Related Tools on tool pages', 'related_tools', 'checkbox'],
      ['ws-tool-faq', 'Show FAQ on tool pages', 'tool_faq', 'checkbox'],
      ['ws-tool-copy', 'Show Copy/Reset buttons', 'tool_copy_reset', 'checkbox']
    ] },
    { key: 'design', title: 'Design Settings', fields: [
      ['ws-theme', 'Default theme', 'theme_default', 'select', [['light', 'Light'], ['dark', 'Dark'], ['auto', 'Follow device']]],
      ['ws-color', 'Theme color', 'theme_color', 'color'],
      ['ws-accent', 'Accent color', 'accent_color', 'color'],
      ['ws-font', 'Typography', 'font_family', 'select', [['', 'Default (Inter)'], ['Poppins', 'Poppins'], ['Roboto', 'Roboto'], ['Georgia', 'Georgia'], ['system-ui', 'System UI']]],
      ['ws-radius', 'Card rounding', 'card_radius', 'select', [['16px', 'Rounded (default)'], ['8px', 'Subtle'], ['24px', 'Extra rounded'], ['0px', 'Square']]],
      ['ws-header', 'Header style', 'header_style', 'select', [['solid', 'Solid'], ['glass', 'Glass'], ['gradient', 'Gradient']]],
      ['ws-footer-cols', 'Footer columns', 'footer_columns', 'select', [['3', '3'], ['4', '4'], ['5', '5']]]
    ] },
    { key: 'blog', title: 'Blog Settings', fields: [
      ['ws-blog-enable', 'Blog enabled', 'blog_enabled', 'checkbox'],
      ['ws-blog-featured', 'Featured post slugs (comma separated)', 'featured_posts', 'text'],
      ['ws-blog-perpage', 'Posts per page', 'blog_per_page', 'select', [['6', '6'], ['9', '9'], ['12', '12']]],
      ['ws-blog-seo', 'Default blog SEO title', 'blog_seo_title', 'text']
    ] },
    { key: 'seo', title: 'SEO Settings', fields: [
      ['ws-seo-title', 'Default meta title', 'meta_title', 'text'],
      ['ws-seo-desc', 'Default meta description', 'meta_description', 'textarea'],
      ['ws-canonical', 'Canonical base URL', 'canonical_base', 'text'],
      ['ws-robots', 'Default robots directive', 'robots_default', 'text'],
      ['ws-og-image', 'Default OG image URL', 'og_image', 'text'],
      ['ws-sitemap', 'Sitemap URL', 'sitemap_url', 'text']
    ] },
    { key: 'ads', title: 'Advertisement Settings', fields: [
      ['ws-ads-enable', 'Advertisements enabled', 'ads_enabled', 'checkbox'],
      ['ws-ads-pub', 'AdSense publisher ID', 'ads_publisher_id', 'text'],
      ['ws-ads-slots', 'Enabled ad positions (comma separated: header,sidebar,inarticle,footer)', 'ad_positions', 'text'],
      ['ws-ads-note', 'Approved ad code (plain text/script tag written to config only; never injected unvalidated)', 'ad_code_note', 'textarea']
    ] },
    { key: 'languages', title: 'Language Settings', fields: [
      ['ws-langs', 'Enabled languages (comma separated: en,hi,ur,ar)', 'enabled_languages', 'text'],
      ['ws-rtl', 'RTL languages (comma separated)', 'rtl_languages', 'text'],
      ['ws-translate-note', 'Translation note', 'translation_note', 'textarea']
    ] },
    { key: 'performance', title: 'Performance Settings', fields: [
      ['ws-lazy', 'Lazy-load images', 'lazy_images', 'checkbox'],
      ['ws-cache', 'Cache static assets (service worker)', 'cache_assets', 'checkbox'],
      ['ws-reduce-motion', 'Reduce animations', 'reduce_motion', 'checkbox'],
      ['ws-defer', 'Defer non-critical scripts', 'defer_scripts', 'checkbox']
    ] },
    { key: 'security', title: 'Security Settings', fields: [
      ['ws-maint', 'Maintenance mode', 'maintenance_mode', 'checkbox'],
      ['ws-maint-msg', 'Maintenance message', 'maintenance_message', 'text'],
      ['ws-login-note', 'Admin access note (credentials stay in Supabase Auth)', 'admin_note', 'textarea']
    ] }
  ];

  function buildForm(values) {
    var host = $('ws-groups');
    if (!host) return;
    host.innerHTML = GROUPS.map(function (g) {
      return '<details class="settings-group" ' + (g.key === 'general' ? 'open' : '') + '><summary>' + esc(g.title) + '</summary><div class="settings-fields">' +
        g.fields.map(function (f) { return field(f[1], f[0], values[f[2]], f[3], f[4]); }).join('') + '</div></details>';
    }).join('');
  }
  function collect() {
    var values = {};
    GROUPS.forEach(function (g) {
      g.fields.forEach(function (f) {
        var el = $(f[0]);
        if (!el) return;
        values[f[2]] = el.type === 'checkbox' ? el.checked : el.value.trim();
      });
    });
    return values;
  }
  async function load() {
    var c = sb();
    if (!c) { msg('Supabase not ready.', false); buildForm({}); return; }
    var res = await c.from('cms_settings').select('key,value').in('key', GROUPS.map(function (g) { return g.key; }));
    var values = {};
    (res.data || []).forEach(function (r) {
      Object.keys(r.value || {}).forEach(function (k) { values[k] = r.value[k]; });
    });
    buildForm(values);
    msg(res.error ? ('Load failed: ' + res.error.message + ' (run RUN_THIS_CMS.sql)') : 'Settings loaded from database.', !res.error);
  }
  async function saveAll() {
    var c = sb();
    if (!c) { msg('Supabase not ready.', false); return; }
    var values = collect();
    var payload = GROUPS.map(function (g) {
      var groupValues = {};
      g.fields.forEach(function (f) { groupValues[f[2]] = values[f[2]]; });
      return { key: g.key, value: groupValues, updated_at: new Date().toISOString() };
    });
    var res = await c.from('cms_settings').upsert(payload, { onConflict: 'key' }).select();
    if (res.error) { msg('Save failed: ' + res.error.message, false); return; }
    msg('All settings saved to database. The public site applies them within ~1 minute.', true);
    if (window.recordActivity) window.recordActivity('website settings updated');
  }

  var prevOnView = window.CMS_onView;
  window.CMS_onView = function (name) {
    if (prevOnView) { try { prevOnView(name); } catch (e) {} }
    if (name === 'settings') load();
  };
  document.addEventListener('DOMContentLoaded', function () {
    var saveBtn = $('ws-save-all'); if (saveBtn) saveBtn.addEventListener('click', saveAll);
    var refreshBtn = $('ws-refresh'); if (refreshBtn) refreshBtn.addEventListener('click', load);
  });
})();
