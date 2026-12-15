/* FreeToolsPro Admin — Supabase client bootstrap. */
function supabaseTimeoutFetch(input, init) {
  var ctrl = new AbortController();
  var timer = setTimeout(function () { ctrl.abort(); }, 15000);
  var opts = Object.assign({}, init, { signal: ctrl.signal });
  return fetch(input, opts).finally(function () { clearTimeout(timer); });
}
(async function () {
  if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) {
    console.error('Admin: Supabase config missing (set window.SUPABASE_URL / window.SUPABASE_ANON_KEY).');
    return;
  }
  var opts = { global: { fetch: supabaseTimeoutFetch } };
  // UMD build exposes a FACTORY object ({ createClient }) as window.supabase.
  // Convert it into a client INSTANCE exactly once.
  if (window.supabase && typeof window.supabase.createClient === 'function' && !window.supabase.auth) {
    window.supabase = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, opts);
    return;
  }
  if (window.supabase && window.supabase.auth) return; // already an instance
  try {
    var mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    window.supabase = mod.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, opts);
  } catch (e) {
    console.error('Admin: Supabase library failed to load', e);
  }
})();
