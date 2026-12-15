/* FreeToolsPro Admin — Supabase client bootstrap. */
(async function () {
  if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) {
    console.error('Admin: Supabase config missing (set window.SUPABASE_URL / window.SUPABASE_ANON_KEY).');
    return;
  }
  if (!window.supabase) {
    if (typeof createClient === 'function') {
      window.supabase = createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    } else {
      const mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      window.supabase = mod.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    }
  }
})();
