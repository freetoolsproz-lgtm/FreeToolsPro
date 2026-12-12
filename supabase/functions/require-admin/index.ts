// Supabase Edge Function: require-admin
// Verifies the caller's Supabase JWT and checks the admin role in the DB.
// Deploy with: supabase functions deploy require-admin
// Required secrets: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY

Deno.serve(async (req) => {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return new Response('Unauthorized', { status: 401 });
  }
  const token = authHeader.slice('Bearer '.length);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  if (!supabaseUrl || !anonKey) {
    return new Response('Server not configured', { status: 500 });
  }

  // Verify the JWT with Supabase Auth.
  const authRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${token}`,
    },
  });
  if (!authRes.ok) {
    return new Response('Unauthorized', { status: 401 });
  }
  const user = await authRes.json();

  // Check the admin role using the service role key.
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!serviceKey) {
    return new Response('Server not configured', { status: 500 });
  }
  const adminRes = await fetch(`${supabaseUrl}/rest/v1/admin_users?select=email&email=eq.${encodeURIComponent(user.email)}`, {
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
    },
  });
  if (!adminRes.ok) {
    return new Response('Unauthorized', { status: 401 });
  }
  const rows = await adminRes.json();
  if (!Array.isArray(rows) || rows.length === 0) {
    return new Response('Forbidden', { status: 403 });
  }

  return new Response(JSON.stringify({ ok: true, email: user.email }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
});
