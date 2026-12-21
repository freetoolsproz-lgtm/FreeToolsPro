/**
 * FreeToolsPro — Smart API Manager (Cloudflare Pages Function)
 * Route: /api/ai/*   (same-origin only)
 *
 * FREE-FIRST RULES
 * - API keys are read from Cloudflare Secrets/Pages env only (never from the client).
 * - Models are discovered from the provider account; no deprecated model is hardcoded.
 * - No key configured => honest error. No fake output. No success claim.
 * - Local-processing tools must NOT call this endpoint.
 *
 * Endpoints:
 *   POST /api/ai/generate  { task, input, options? }
 *   GET  /api/ai/health     (non-sensitive provider status)
 *   GET  /api/ai/metrics    (admin-only: Supabase access token required)
 *   OPTIONS *               (CORS preflight, same-origin)
 */

const TASKS = Object.freeze({
  'ai-writing': {
    system: 'You are a concise professional writer. Produce a clean, ready-to-use draft. No preamble.',
    maxInput: 8000, maxOutput: 3000,
  },
  'ai-summarize': {
    system: 'Summarize the user text into short key points. Preserve meaning. No invented facts.',
    maxInput: 12000, maxOutput: 2000,
  },
  'ai-rewrite': {
    system: 'Rewrite the user text clearly while preserving meaning. Return only the rewritten text.',
    maxInput: 8000, maxOutput: 3000,
  },
  'ai-grammar': {
    system: 'Correct grammar and punctuation only. Keep the original meaning. Return only corrected text.',
    maxInput: 8000, maxOutput: 3000,
  },
  'ai-translate': {
    system: 'Translate the user text accurately. Return only the translation.',
    maxInput: 6000, maxOutput: 3000,
  },
  'ai-chat': {
    system: 'You are a helpful, concise assistant. Answer accurately and say when you are unsure.',
    maxInput: 6000, maxOutput: 2000,
  },
  'ai-seo': {
    system: 'You are an SEO editor. Give a title, meta description and keywords. No invented statistics.',
    maxInput: 8000, maxOutput: 2000,
  },
  'ai-resume': {
    system: 'Analyze the resume against the job description. List missing keywords and concrete edits. No invented claims.',
    maxInput: 12000, maxOutput: 2500,
  },
});

const RETRYABLE = new Set([408, 429, 500, 502, 503, 504]);
const MAX_ATTEMPTS = 3; // initial + 2 retries — never infinite
const MAX_BACKOFF_MS = 5000;
const DEFAULT_ADMIN_EMAILS = ['freetoolsproz@gmail.com'];

/* ----------------------------- utilities ----------------------------- */
function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...extraHeaders,
    },
  });
}

function safeError(code, message, status = 400) {
  // Never leak upstream bodies, keys, or stack traces.
  return json({ ok: false, error: { code, message } }, status);
}

function corsHeaders(origin, request) {
  // Same-origin only. No wildcard + credentials.
  const reqHost = new URL(request.url).host;
  let allow = '';
  if (origin) {
    try {
      const u = new URL(origin);
      if (u.host === reqHost) allow = origin;
    } catch (_) { /* malformed origin: deny */ }
  }
  return {
    'access-control-allow-origin': allow || 'null',
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type, authorization',
    'access-control-max-age': '600',
    'vary': 'Origin',
  };
}

function clientIp(request) {
  return request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
}

async function withTimeout(url, init, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/* ------------------------- usage / rate limit ------------------------- */
const usage = {
  total: 0, success: 0, failed: 0, rateLimited: 0, byProvider: {},
  failureCategories: {}, latencySum: 0, days: {},
};
// Only non-sensitive categories are ever counted (never input text, IP or tokens).
function noteFailure(category) {
  const key = ['rate_limited', 'unavailable', 'invalid'].includes(category) ? category : 'other';
  usage.failureCategories[key] = (usage.failureCategories[key] || 0) + 1;
}
function boundDays() {
  const keys = Object.keys(usage.days).sort();
  while (keys.length > 30) delete usage.days[keys.shift()];
}
const ipWindow = new Map(); // best-effort, per-isolate
const IP_LIMIT = 20;        // requests / minute / IP

function noteUsage(provider, ok, ms, rateLimited) {
  usage.total++;
  if (ok) usage.success++; else usage.failed++;
  if (rateLimited) usage.rateLimited++;
  if (provider && ['gemini', 'groq', 'workersai'].includes(provider)) {
    usage.byProvider[provider] = (usage.byProvider[provider] || 0) + 1;
  }
  usage.latencySum += ms;
  const day = new Date().toISOString().slice(0, 10);
  usage.days[day] = (usage.days[day] || 0) + 1;
  boundDays();
}

function checkRateLimit(ip) {
  const now = Date.now();
  const hits = (ipWindow.get(ip) || []).filter((t) => now - t < 60000);
  if (hits.length >= IP_LIMIT) return false;
  hits.push(now);
  ipWindow.set(ip, hits);
  if (ipWindow.size > 5000) ipWindow.clear(); // bounded memory
  return true;
}

/* --------------------------- providers -------------------------------- */
// Each adapter exposes: id, compatible tasks, discoverModels(env), run(model, taskSpec, text, env)
const PROVIDERS = [
  {
    id: 'gemini',
    label: 'Google Gemini',
    timeoutMs: 20000,
    supports: () => true,
    configured: (env) => Boolean(env.GEMINI_API_KEY),
    async discoverModels(env) {
      const key = env.GEMINI_API_KEY;
      if (env.GEMINI_MODEL) return [env.GEMINI_MODEL]; // explicit account model wins
      const r = await withTimeout(
        'https://generativelanguage.googleapis.com/v1beta/models',
        { method: 'GET', headers: { accept: 'application/json', 'x-goog-api-key': key } },
        this.timeoutMs,
      );
      if (!r.ok) throw new Error('gemini models list HTTP ' + r.status);
      const j = await r.json();
      const models = (j.models || [])
        .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
        .map((m) => String(m.name || '').replace(/^models\//, ''))
        .filter((n) => n && !/(image|embedding|veo|imagen|tts)/i.test(n));
      if (!models.length) throw new Error('no generateContent models for this account');
      return models;
    },
    async run(model, spec, text, env) {
      const key = env.GEMINI_API_KEY;
      const r = await withTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json', accept: 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: spec.system }] },
            contents: [{ role: 'user', parts: [{ text }] }],
            generationConfig: { maxOutputTokens: spec.maxOutput + 1024, temperature: 0.4 },
          }),
        },
        this.timeoutMs,
      );
      if (!r.ok) {
        const e = new Error('gemini HTTP ' + r.status);
        e.status = r.status;
        throw e;
      }
      const j = await r.json();
      const out = (j.candidates || [])
        .map((c) => (c.content?.parts || []).map((p) => p.text || '').join(''))
        .join('\n')
        .trim();
      if (!out) throw new Error('empty gemini output');
      return { output: out, tokens: j.usageMetadata?.totalTokenCount ?? null };
    },
  },
  {
    id: 'groq',
    label: 'Groq',
    timeoutMs: 15000,
    supports: () => true,
    configured: (env) => Boolean(env.GROQ_API_KEY),
    async discoverModels(env) {
      if (env.GROQ_MODEL) return [env.GROQ_MODEL];
      const r = await withTimeout(
        'https://api.groq.com/openai/v1/models',
        { method: 'GET', headers: { Authorization: 'Bearer ' + env.GROQ_API_KEY, accept: 'application/json' } },
        this.timeoutMs,
      );
      if (!r.ok) throw new Error('groq models list HTTP ' + r.status);
      const j = await r.json();
      const models = (j.data || []).map((m) => m.id).filter((id) => id && !/(whisper|tts|guard|embed)/i.test(id));
      if (!models.length) throw new Error('no chat models for this account');
      return models;
    },
    async run(model, spec, text, env) {
      const r = await withTimeout(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            Authorization: 'Bearer ' + env.GROQ_API_KEY,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: spec.system },
              { role: 'user', content: text },
            ],
            max_completion_tokens: spec.maxOutput,
            temperature: 0.4,
          }),
        },
        this.timeoutMs,
      );
      if (!r.ok) {
        const e = new Error('groq HTTP ' + r.status);
        e.status = r.status;
        e.retryAfter = r.headers.get('retry-after');
        throw e;
      }
      const j = await r.json();
      const out = (j.choices || []).map((c) => c.message?.content || '').join('\n').trim();
      if (!out) throw new Error('empty groq output');
      return { output: out, tokens: j.usage?.total_tokens ?? null };
    },
  },
  {
    id: 'workersai',
    label: 'Cloudflare Workers AI',
    timeoutMs: 20000,
    supports: () => true,
    configured: (env) => Boolean(env.CLOUDFLARE_ACCOUNT_ID && env.CLOUDFLARE_API_TOKEN),
    async discoverModels(env) {
      if (env.WORKERS_AI_MODEL) return [env.WORKERS_AI_MODEL];
      const account = env.CLOUDFLARE_ACCOUNT_ID;
      // Official endpoint: GET /accounts/{account_id}/ai/models/search
      // task filter keeps this to text-generation models available to THIS account.
      const r = await withTimeout(
        `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/ai/models/search?task=Text%20Generation&hide_experimental=true&per_page=100`,
        { method: 'GET', headers: { Authorization: 'Bearer ' + env.CLOUDFLARE_API_TOKEN, accept: 'application/json' } },
        this.timeoutMs,
      );
      if (!r.ok) { const e = new Error('workersai models HTTP ' + r.status); e.status = r.status; throw e; }
      const j = await r.json();
      if (j.success === false) throw new Error('workersai models API reported failure');
      const list = Array.isArray(j.result) ? j.result : (Array.isArray(j.data) ? j.data : []);
      const models = list
        .map((m) => String(m.id || m.name || '').trim())
        .filter((id) => id && id.startsWith('@cf/') && !/(tts|embed|image|vision|speech|whisper|guard|ocr)/i.test(id));
      if (!models.length) throw new Error('no text-generation Workers AI model for this account');
      return models;
    },
    async run(model, spec, text, env) {
      const account = env.CLOUDFLARE_ACCOUNT_ID;
      // Official endpoint: POST /accounts/{account_id}/ai/run/{model_name}
      const r = await withTimeout(
        `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/ai/run/${encodeURIComponent(model)}`,
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            Authorization: 'Bearer ' + env.CLOUDFLARE_API_TOKEN,
          },
          body: JSON.stringify({
            prompt: spec.system + '\n\n' + text,
            max_tokens: spec.maxOutput,
            temperature: 0.4,
          }),
        },
        this.timeoutMs,
      );
      if (!r.ok) {
        const e = new Error('workersai HTTP ' + r.status);
        e.status = r.status;
        e.retryAfter = r.headers.get('retry-after');
        throw e;
      }
      const j = await r.json();
      if (j.success === false) throw new Error('workersai API reported failure');
      const out = typeof j.result?.response === 'string' ? j.result.response.trim() : '';
      if (!out) throw new Error('empty workersai output');
      return { output: out, tokens: j.result?.tokens ?? null };
    },
  },
];

async function callProvider(provider, env, spec, text) {
  const models = await provider.discoverModels(env);
  let lastErr;
  for (const model of models.slice(0, 2)) {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      try {
        const started = Date.now();
        const res = await provider.run(model, spec, text, env);
        return { ...res, provider: provider.id, model, latencyMs: Date.now() - started };
      } catch (err) {
        lastErr = err;
        const status = err.status || 0;
        const retryable = RETRYABLE.has(status) || err.name === 'AbortError';
        if (!retryable || attempt === MAX_ATTEMPTS - 1) break;
        let delay = 400 * Math.pow(2, attempt) + Math.floor(Math.random() * 200);
        if (status === 429 && err.retryAfter) {
          const s = parseInt(err.retryAfter, 10);
          if (Number.isFinite(s)) delay = Math.min(MAX_BACKOFF_MS, s * 1000);
        }
        await sleep(Math.min(MAX_BACKOFF_MS, delay));
      }
    }
  }
  throw lastErr || new Error('provider failed');
}

/* ------------------------------ handlers ------------------------------ */
async function handleGenerate(request, env, ctx) {
  let payload;
  try {
    payload = await request.json();
  } catch (_) {
    return safeError('INVALID_JSON', 'Request body must be JSON.');
  }
  const task = String(payload?.task || '');
  const spec = TASKS[task];
  if (!spec) return safeError('UNKNOWN_TASK', 'Unknown task.', 400);
  const input = typeof payload.input === 'string' ? payload.input : '';
  if (!input.trim()) return safeError('EMPTY_INPUT', 'Input text is required.');
  if (input.length > spec.maxInput) {
    return safeError('INPUT_TOO_LARGE', `Input must be under ${spec.maxInput} characters.`);
  }

  const ip = clientIp(request);
  if (!checkRateLimit(ip)) {
    noteUsage('none', false, 0, true); noteFailure('rate_limited');
    return safeError('RATE_LIMITED', 'Too many requests. Try again shortly.', 429);
  }

  const candidates = PROVIDERS.filter((p) => p.supports(task) && p.configured(env));
  if (!candidates.length) {
    noteUsage('none', false, 0, false);
    return safeError('NO_PROVIDER', 'No AI provider is configured. This tool keeps working locally.', 503);
  }

  const failures = [];
  const started = Date.now();
  for (const provider of candidates) {
    try {
      const out = await callProvider(provider, env, spec, input);
      noteUsage(out.provider, true, out.latencyMs, false);
      ctx?.waitUntil?.(persistUsage(env));
      return json({
        ok: true,
        task,
        provider: out.provider,
        model: out.model,
        output: out.output.slice(0, spec.maxOutput * 4),
        meta: {
          latencyMs: Date.now() - started,
          tokens: out.tokens,
          fallbackUsed: failures.length > 0,
          failedProviders: failures.map((f) => f.provider),
        },
      });
    } catch (err) {
      const status = err.status || 0;
      failures.push({ provider: provider.id, status, reason: status === 429 ? 'rate_limited' : 'unavailable' });
      if (status === 429) { noteUsage(provider.id, false, 0, true); noteFailure('rate_limited'); }
      else noteFailure('unavailable');
    }
  }
  noteUsage('all', false, Date.now() - started, false);
  noteFailure('unavailable');
  ctx?.waitUntil?.(persistUsage(env));
  return safeError(
    'PROVIDERS_UNAVAILABLE',
    'AI providers are unavailable or rate-limited right now. Please try again later; local tools still work.',
    503,
  );
}

async function persistUsage(env) {
  if (!env.API_USAGE) return; // optional KV binding — no paid dependency
  try {
    const snapshot = {
      total: usage.total, success: usage.success, failed: usage.failed,
      rateLimited: usage.rateLimited,
      byProvider: { ...usage.byProvider },
      failureCategories: { ...usage.failureCategories },
      avgMs: usage.success ? Math.round(usage.latencySum / usage.success) : 0,
      days: { ...usage.days },
      updated: new Date().toISOString(),
      note: 'Aggregate counters only — no IP, user text, tokens or keys are stored.',
    };
    await env.API_USAGE.put('smart-api:counters', JSON.stringify(snapshot));
  } catch (_) { /* monitoring must never break the tool */ }
}

function handleHealth(request, env) {
  const providers = PROVIDERS.map((p) => {
    const configured = p.configured(env);
    const overrides = { gemini: env.GEMINI_MODEL, groq: env.GROQ_MODEL, workersai: env.WORKERS_AI_MODEL };
    const override = overrides[p.id];
    return {
      id: p.id,
      label: p.label,
      configured,
      status: configured ? 'configured' : 'not_configured',
      modelSource: override ? 'explicit_override' : (configured ? 'account_discovery' : 'none'),
      note: configured
        ? 'Key is set in Cloudflare. Model compatibility is verified at request time via the account model list.'
        : 'No key configured — AI tasks return NO_PROVIDER; local tools keep working.',
    };
  });
  const ready = providers.some((p) => p.configured);
  return json({
    ok: true,
    ready,
    status: ready ? 'ready' : 'local_only',
    providers,
    tasks: Object.keys(TASKS),
    rateLimit: { appLevel: '20 requests/minute per IP (best effort)', edge: 'Configure Cloudflare WAF rate limiting; free plan allows 1 rule, path-only, 10s period' },
    monitoring: env.DISABLE_MONITORING === 'true' || !env.SUPABASE_URL
      ? 'optional_supabase_defaults' : 'configured',
    note: 'No key value is exposed here. Health never calls a provider and never spends quota.',
  }, 200, corsHeaders(request.headers.get('origin'), request));
}

async function handleMetrics(request, env) {
  const auth = request.headers.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token) return safeError('UNAUTHORIZED', 'Admin session required.', 401);
  if (env.DISABLE_MONITORING === 'true') {
    return safeError('MONITORING_DISABLED', 'Monitoring is disabled. The website and AI endpoints keep working.', 503);
  }
  const supaUrl = env.SUPABASE_URL || 'https://ixtzkiuxrmqvebmtfigj.supabase.co';
  const anon = env.SUPABASE_ANON_KEY || 'sb_publishable_8i07RFHwzX4p58hshwlTjw_5fhH-VMY';
  let email = '';
  try {
    const r = await withTimeout(`${supaUrl}/auth/v1/user`, {
      method: 'GET', headers: { apikey: anon, Authorization: 'Bearer ' + token },
    }, 8000);
    if (!r.ok) return safeError('UNAUTHORIZED', 'Invalid session.', 401);
    email = String((await r.json()).email || '').toLowerCase();
  } catch (_) {
    return safeError('UNAUTHORIZED', 'Could not verify session.', 401);
  }
  if (!email || !email.includes('@')) return safeError('UNAUTHORIZED', 'Invalid admin identity.', 401);
  const allowed = (env.ADMIN_EMAILS || DEFAULT_ADMIN_EMAILS.join(','))
    .split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!allowed.includes(email)) return safeError('FORBIDDEN', 'Admin access only.', 403);
  // Allowlisting is enforced here, on the server, after Supabase verifies the token.
  // No frontend value can bypass this check.

  const day = new Date().toISOString().slice(0, 10);
  return json({
    ok: true,
    total: usage.total,
    success: usage.success,
    failed: usage.failed,
    rateLimited: usage.rateLimited,
    byProvider: usage.byProvider,
    avgResponseMs: usage.success ? Math.round(usage.latencySum / usage.success) : 0,
    availability: Object.fromEntries(PROVIDERS.map((p) => [p.id, p.configured(env)])),
    daily: usage.days,
    today: usage.days[day] || 0,
  }, 200, corsHeaders(request.headers.get('origin'), request));
}

/* ------------------------------- entry -------------------------------- */
export async function onRequest(context) {
  const { request, env, params } = context;
  const cors = corsHeaders(request.headers.get('origin'), request);

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: cors });
  }
  const sub = params?.action || (Array.isArray(params?.path) ? params.path.join('/') : (params?.path || ''));
  const path = String(sub || '').replace(/^\/+/, '');

  if (request.method === 'GET' && path === 'health') return handleHealth(request, env);
  if (request.method === 'GET' && path === 'metrics') return await handleMetrics(request, env);
  if (request.method === 'POST' && path === 'generate') {
    const res = await handleGenerate(request, env, context);
    for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
    return res;
  }
  if (request.method === 'GET') {
    return json({ ok: true, service: 'FreeToolsPro Smart API Manager', endpoints: ['POST /api/ai/generate', 'GET /api/ai/health', 'GET /api/ai/metrics'] }, 200, cors);
  }
  return safeError('METHOD_NOT_ALLOWED', 'Use GET or POST.', 405);
}
