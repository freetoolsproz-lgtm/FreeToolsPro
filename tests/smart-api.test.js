/* FreeToolsPro Smart API Manager — Node tests with mocked provider fetches.
 * Run: node --test tests/smart-api.test.js
 */
import { test, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from '../functions/api/ai/[action].js';

const realFetch = globalThis.fetch;
let calls;

function ctx(url, method = 'GET', body, env = {}, headers = {}) {
  const h = { origin: 'https://freetoolspro.app', ...headers };
  if (method === 'POST') h['content-type'] = 'application/json';
  const req = new Request(url, { method, headers: h, body: body ? JSON.stringify(body) : undefined });
  return { request: req, env, params: { path: '' }, waitUntil: () => {} };
}
function pathCtx(p, method, body, env, headers) {
  const c = ctx('https://freetoolspro.app/api/ai/' + p, method, body, env, headers);
  c.params.action = p;
  return c;
}
function resp(status, data, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', ...headers } });
}

beforeEach(() => { calls = []; });
after(() => { globalThis.fetch = realFetch; });

test('health reports provider configuration without exposing keys', async () => {
  const r = await onRequest(pathCtx('health', 'GET', null, { GEMINI_API_KEY: 'SECRET123' }));
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.providers.find((p) => p.id === 'gemini').configured, true);
  assert.equal(JSON.stringify(j).includes('SECRET123'), false);
});

test('no keys configured => honest NO_PROVIDER error, no fake output', async () => {
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-writing', input: 'Hello' }, {}));
  assert.equal(r.status, 503);
  const j = await r.json();
  assert.equal(j.ok, false);
  assert.equal(j.error.code, 'NO_PROVIDER');
  assert.equal(j.output, undefined);
});

test('unknown task and empty/oversized input are rejected', async () => {
  const a = await onRequest(pathCtx('generate', 'POST', { task: 'nope', input: 'x' }, {}));
  assert.equal(a.status, 400);
  const b = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: '' }, {}));
  assert.equal(b.status, 400);
  const c = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'x'.repeat(9000) }, {}));
  assert.equal(c.status, 400);
});

test('Gemini success path normalizes response and hides key', async () => {
  globalThis.fetch = async (url, init) => {
    calls.push(url);
    if (url.endsWith('/v1beta/models')) return resp(200, { models: [{ name: 'models/test-model', supportedGenerationMethods: ['generateContent'] }] });
    assert.equal(String(init.headers?.['content-type'] || '').includes('json'), true);
    assert.equal(JSON.stringify(init.body).includes('SECRET123'), false);
    assert.equal(String(init.headers?.['x-goog-api-key'] || '') === 'SECRET123', true);
    return resp(200, { candidates: [{ content: { parts: [{ text: 'A clean draft.' }] } }], usageMetadata: { totalTokenCount: 12 } });
  };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-writing', input: 'Write an email' }, { GEMINI_API_KEY: 'SECRET123' }));
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.ok, true);
  assert.equal(j.provider, 'gemini');
  assert.equal(j.output, 'A clean draft.');
  assert.equal(j.meta.tokens, 12);
  assert.equal(JSON.stringify(j).includes('SECRET123'), false);
  assert.equal(calls.length, 2);
});

test('429 is retried with backoff, then succeeds', async () => {
  let gen = 0;
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (url.endsWith('/v1beta/models')) return resp(200, { models: [{ name: 'models/test-model', supportedGenerationMethods: ['generateContent'] }] });
    gen++;
    if (gen === 1) return resp(429, { error: 'rate limit' });
    return resp(200, { candidates: [{ content: { parts: [{ text: 'OK after retry' }] } }] });
  };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'Hi' }, { GEMINI_API_KEY: 'K' }));
  assert.equal(r.status, 200);
  assert.equal((await r.json()).output, 'OK after retry');
  assert.equal(gen, 2);
});

test('Gemini 5xx falls back to compatible Groq provider', async () => {
  globalThis.fetch = async (url, init) => {
    calls.push(url);
    if (url.includes('generativelanguage') && url.endsWith('/v1beta/models')) return resp(200, { models: [{ name: 'models/test-model', supportedGenerationMethods: ['generateContent'] }] });
    if (url.includes('generativelanguage')) return resp(500, { error: 'server error' });
    if (url.includes('groq') && url.includes('/models')) return resp(200, { data: [{ id: 'llama-3.1-8b-instant' }] });
    assert.equal(String(init.headers?.Authorization || '').startsWith('Bearer '), true);
    return resp(200, { choices: [{ message: { content: 'Groq answer' } }], usage: { total_tokens: 9 } });
  };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-summarize', input: 'Long text here' },
    { GEMINI_API_KEY: 'K1', GROQ_API_KEY: 'K2' }));
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.provider, 'groq');
  assert.equal(j.meta.fallbackUsed, true);
  assert.deepEqual(j.meta.failedProviders, ['gemini']);
  assert.equal(j.output, 'Groq answer');
  assert.equal(String(calls.join(' ')).includes('K1'), false);
});

test('all providers failing => clear error, never a fake success', async () => {
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (url.includes('models')) return resp(200, url.includes('groq') ? { data: [{ id: 'llama-3.1-8b-instant' }] } : { models: [{ name: 'models/test-model', supportedGenerationMethods: ['generateContent'] }] });
    return resp(503, { error: 'down' });
  };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'Hi' },
    { GEMINI_API_KEY: 'K1', GROQ_API_KEY: 'K2' }));
  assert.equal(r.status, 503);
  const j = await r.json();
  assert.equal(j.ok, false);
  assert.match(j.error.code, /PROVIDERS_UNAVAILABLE/);
  assert.equal(j.output, undefined);
});

test('method restriction and CORS preflight', async () => {
  const bad = await onRequest(ctx('https://freetoolspro.app/api/ai/generate', 'DELETE'));
  assert.equal(bad.status, 405);
  const pre = await onRequest(ctx('https://freetoolspro.app/api/ai/generate', 'OPTIONS'));
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get('access-control-allow-origin'), 'https://freetoolspro.app');
});

test('metrics requires admin session (no public dashboard)', async () => {
  const r = await onRequest(pathCtx('metrics', 'GET'));
  assert.equal(r.status, 401);
});

test('frontend client reports honest failure with no backend', async () => {
  globalThis.fetch = async () => resp(503, { ok: false, error: { code: 'NO_PROVIDER', message: 'No AI provider is configured.' } });
  await import('../api-manager.js');
  const api = globalThis.FreeToolsAPI;
  assert.equal(typeof api.callAI, 'function');
  const out = await api.callAI('ai-chat', 'hello', { cache: false });
  assert.equal(out.ok, false);
  assert.equal(out.error.code, 'NO_PROVIDER');
  assert.equal(out.output, undefined);
});

test('health reports explicit ready/local_only status without calling providers', async () => {
  globalThis.fetch = async () => { throw new Error('health must not call providers'); };
  const local = await onRequest(pathCtx('health', 'GET', null, {}));
  const lj = await local.json();
  assert.equal(lj.ok, true);
  assert.equal(lj.status, 'local_only');
  assert.equal(lj.ready, false);
  assert.equal(lj.providers.find((p) => p.id === 'gemini').status, 'not_configured');
  const ready = await onRequest(pathCtx('health', 'GET', null, { GEMINI_API_KEY: 'SECRET123' }));
  const rj = await ready.json();
  assert.equal(rj.status, 'ready');
  assert.equal(rj.ready, true);
  assert.equal(rj.providers.find((p) => p.id === 'gemini').modelSource, 'account_discovery');
  assert.equal(JSON.stringify(rj).includes('SECRET123'), false);
});

test('monitoring can be disabled without breaking the API', async () => {
  const r = await onRequest(pathCtx('metrics', 'GET', null, { DISABLE_MONITORING: 'true' }, { authorization: 'Bearer token' }));
  assert.equal(r.status, 503);
  assert.equal((await r.json()).error.code, 'MONITORING_DISABLED');
  const h = await onRequest(pathCtx('health', 'GET', null, { DISABLE_MONITORING: 'true' }));
  assert.equal((await h.json()).ok, true);
});

test('admin allowlist enforced server-side after Supabase token verification', async () => {
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (String(url).includes('/auth/v1/user')) return resp(200, { email: 'attacker@example.com' });
    return resp(200, {});
  };
  const denied = await onRequest(pathCtx('metrics', 'GET', null, {}, { authorization: 'Bearer fake' }));
  assert.equal(denied.status, 403);
  assert.equal((await denied.json()).error.code, 'FORBIDDEN');
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (String(url).includes('/auth/v1/user')) return resp(200, { email: 'freetoolsproz@gmail.com' });
    return resp(200, {});
  };
  const allowed = await onRequest(pathCtx('metrics', 'GET', null, {}, { authorization: 'Bearer fake' }));
  assert.equal(allowed.status, 200);
  assert.equal((await allowed.json()).ok, true);
});

test('KV snapshot stores aggregate counters only, never PII or keys', async () => {
  let saved = null;
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (url.endsWith('/v1beta/models')) return resp(200, { models: [{ name: 'models/test-model', supportedGenerationMethods: ['generateContent'] }] });
    return resp(200, { candidates: [{ content: { parts: [{ text: 'OK' }] } }] });
  };
  const env = { GEMINI_API_KEY: 'SECRET123', API_USAGE: { put: async (k, v) => { saved = { k, v }; } } };
  const c = pathCtx('generate', 'POST', { task: 'ai-chat', input: 'private user text' }, env);
  c.waitUntil = (p) => p; // execute synchronously for the test
  const r = await onRequest(c);
  assert.equal(r.status, 200);
  await Promise.resolve();
  assert.ok(saved, 'KV put was called');
  assert.equal(saved.k, 'smart-api:counters');
  assert.equal(saved.v.includes('SECRET123'), false);
  assert.equal(saved.v.includes('private user text'), false);
  const snap = JSON.parse(saved.v);
  assert.equal(typeof snap.total, 'number');
  assert.ok(snap.failureCategories);
  assert.ok(snap.note.includes('no IP'));
});

test('Workers AI success path validates response and hides Account ID / token', async () => {
  globalThis.fetch = async (url, init) => {
    calls.push(url);
    assert.equal(String(init.headers?.Authorization || '').startsWith('Bearer '), true);
    if (url.includes('/ai/models/search')) return resp(200, { success: true, result: [{ id: '@cf/meta/llama-3.1-8b-instruct' }, { id: '@cf/tts/foo' }] });
    if (url.includes('/ai/run/')) return resp(200, { success: true, result: { response: 'Workers AI answer', tokens: 7 } });
    return resp(200, {});
  };
  const env = { CLOUDFLARE_ACCOUNT_ID: 'ACCOUNT123', CLOUDFLARE_API_TOKEN: 'TOKEN123' };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'hello' }, env));
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.provider, 'workersai');
  assert.equal(j.output, 'Workers AI answer');
  assert.equal(j.meta.tokens, 7);
  assert.equal(JSON.stringify(j).includes('ACCOUNT123'), false);
  assert.equal(JSON.stringify(j).includes('TOKEN123'), false);
});

test('Workers AI invalid response is rejected (no fake success)', async () => {
  globalThis.fetch = async (url) => {
    if (url.includes('/ai/models/search')) return resp(200, { success: true, result: [{ id: '@cf/meta/llama-3.1-8b-instruct' }] });
    return resp(200, { success: true, result: {} });
  };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'hi' },
    { CLOUDFLARE_ACCOUNT_ID: 'A', CLOUDFLARE_API_TOKEN: 'T' }));
  assert.equal(r.status, 503);
  assert.equal((await r.json()).output, undefined);
});

test('fallback chain Gemini -> Groq -> Workers AI', async () => {
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (url.includes('generativelanguage') && url.endsWith('/v1beta/models')) return resp(200, { models: [{ name: 'models/test-model', supportedGenerationMethods: ['generateContent'] }] });
    if (url.includes('generativelanguage')) return resp(500, { error: 'down' });
    if (url.includes('groq') && url.includes('/models')) return resp(200, { data: [{ id: 'llama-test' }] });
    if (url.includes('groq')) return resp(503, { error: 'down' });
    if (url.includes('/ai/models/search')) return resp(200, { success: true, result: [{ id: '@cf/meta/llama-3.1-8b-instruct' }] });
    if (url.includes('/ai/run/')) return resp(200, { success: true, result: { response: 'Third provider used' } });
    return resp(200, {});
  };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'hi' }, {
    GEMINI_API_KEY: 'K1', GROQ_API_KEY: 'K2', CLOUDFLARE_ACCOUNT_ID: 'A3', CLOUDFLARE_API_TOKEN: 'K3',
  }));
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.provider, 'workersai');
  assert.equal(j.output, 'Third provider used');
  assert.equal(j.meta.fallbackUsed, true);
  assert.deepEqual(j.meta.failedProviders, ['gemini', 'groq']);
  assert.equal(JSON.stringify(j).includes('K1') || JSON.stringify(j).includes('K2') || JSON.stringify(j).includes('K3'), false);
});

test('health shows all three providers and no Cloudflare secrets', async () => {
  const r = await onRequest(pathCtx('health', 'GET', null, {
    GEMINI_API_KEY: 'G_SECRET', GROQ_API_KEY: 'Q_SECRET', CLOUDFLARE_ACCOUNT_ID: 'A_SECRET', CLOUDFLARE_API_TOKEN: 'T_SECRET', WORKERS_AI_MODEL: '@cf/custom-model',
  }));
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.deepEqual(j.providers.map((p) => p.id), ['gemini', 'groq', 'workersai']);
  assert.equal(j.providers.find((p) => p.id === 'workersai').status, 'configured');
  assert.equal(j.providers.find((p) => p.id === 'workersai').modelSource, 'explicit_override');
  assert.equal(JSON.stringify(j).includes('SECRET'), false);
});

test('Workers AI explicit model override avoids discovery call', async () => {
  let discoveryCalled = false;
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (url.includes('/ai/models/search')) { discoveryCalled = true; return resp(200, { success: true, result: [] }); }
    if (url.includes('/ai/run/')) return resp(200, { success: true, result: { response: 'Override OK' } });
    return resp(200, {});
  };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'hi' }, {
    CLOUDFLARE_ACCOUNT_ID: 'A', CLOUDFLARE_API_TOKEN: 'T', WORKERS_AI_MODEL: '@cf/meta/custom',
  }));
  assert.equal(r.status, 200);
  assert.equal((await r.json()).output, 'Override OK');
  assert.equal(discoveryCalled, false);
  assert.equal(calls.some((u) => decodeURIComponent(String(u)).includes('@cf/meta/custom')), true);
});

test('app-level rate limit returns 429 after 20 requests per IP', async () => {
  globalThis.fetch = async (url) => {
    if (String(url).endsWith('/v1beta/models')) return resp(200, { models: [{ name: 'models/test-model', supportedGenerationMethods: ['generateContent'] }] });
    return resp(200, { candidates: [{ content: { parts: [{ text: 'ok' }] } }] });
  };
  const env = { GEMINI_API_KEY: 'K' };
  let codes = [];
  for (let i = 0; i < 22; i++) {
    const c = pathCtx('generate', 'POST', { task: 'ai-chat', input: 'hi' }, env, { 'cf-connecting-ip': 'rate-limit-test-ip' });
    codes.push((await onRequest(c)).status);
  }
  assert.equal(codes.filter((c) => c === 200).length, 20);
  assert.equal(codes.filter((c) => c === 429).length, 2);
});

test('timeout (AbortError) is retried then reported honestly', async () => {
  globalThis.fetch = async () => { const e = new Error('aborted'); e.name = 'AbortError'; throw e; };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'hi' }, { GEMINI_API_KEY: 'K' }, { 'cf-connecting-ip': 'timeout-test-ip' }));
  assert.equal(r.status, 503);
  const j = await r.json();
  assert.equal(j.ok, false);
  assert.equal(j.output, undefined);
});

test('timeout on primary falls back to next provider', async () => {
  globalThis.fetch = async (url) => {
    calls.push(url);
    if (url.includes('generativelanguage')) { const e = new Error('aborted'); e.name = 'AbortError'; throw e; }
    if (url.includes('groq') && url.includes('/models')) return resp(200, { data: [{ id: 'llama-test' }] });
    return resp(200, { choices: [{ message: { content: 'Groq after timeout' } }] });
  };
  const r = await onRequest(pathCtx('generate', 'POST', { task: 'ai-chat', input: 'hi' }, { GEMINI_API_KEY: 'K1', GROQ_API_KEY: 'K2' }, { 'cf-connecting-ip': 'timeout-fallback-test-ip' }));
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(j.provider, 'groq');
  assert.equal(j.meta.fallbackUsed, true);
  assert.equal(j.output, 'Groq after timeout');
});
