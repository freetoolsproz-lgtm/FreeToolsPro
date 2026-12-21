/**
 * FreeToolsPro — Smart API Manager (frontend client)
 *
 * IMPORTANT
 * - This module is additive. It does NOT replace any existing local tool.
 * - Existing tools in tools-45.js stay local-first and never call this client.
 * - Use it only from genuinely AI-backed features that opt in via callAI().
 * - No API key is ever referenced here. Secrets stay in Cloudflare Pages env.
 * - When no provider is configured, callAI() reports failure honestly.
 */
(function (global) {
  'use strict';

  const ENDPOINT = '/api/ai/generate';
  const HEALTH_KEY = 'ftp.ai.health';
  const cache = new Map();          // safe, reusable results only (task + input)
  const pending = new Map();        // debounce / de-duplicate identical in-flight calls
  const CACHE_TTL = 5 * 60 * 1000;
  const DEFAULT_TIMEOUT = 30000;

  function keyOf(task, input) {
    // Simple deterministic key — no PII is stored, only in-memory key.
    let h = 5381;
    const s = task + '\u0000' + input;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return String(h);
  }

  function normalizeError(code, message) {
    return { ok: false, error: { code: code || 'UNKNOWN', message: message || 'Request failed.' } };
  }

  async function fetchJson(url, options, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs || DEFAULT_TIMEOUT);
    try {
      const r = await fetch(url, { credentials: 'same-origin', ...options, signal: controller.signal });
      let data;
      try { data = await r.json(); } catch (_) { data = null; }
      return { status: r.status, data };
    } catch (err) {
      return { status: 0, data: null, aborted: err && err.name === 'AbortError' };
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Call an AI task. Returns a normalized result object.
   * @param {string} task - one of TASKS (ai-writing, ai-summarize, ai-rewrite, ai-grammar, ai-translate, ai-chat, ai-seo, ai-resume)
   * @param {string} input - user text
   * @param {{timeoutMs?:number, cache?:boolean, language?:string}} options
   */
  async function callAI(task, input, options) {
    options = options || {};
    if (typeof task !== 'string' || typeof input !== 'string' || !input.trim()) {
      return normalizeError('EMPTY_INPUT', 'Please provide text to process.');
    }
    const key = keyOf(task, input);
    const now = Date.now();

    if (options.cache !== false) {
      const hit = cache.get(key);
      if (hit && now - hit.at < CACHE_TTL) return { ...hit.value, meta: { ...hit.value.meta, cached: true } };
      if (pending.has(key)) return pending.get(key);
    }

    const promise = (async () => {
      const res = await fetchJson(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ task, input, options: { language: options.language || 'en' } }),
      }, options.timeoutMs || DEFAULT_TIMEOUT);

      if (res.status === 0) {
        return normalizeError(res.aborted ? 'TIMEOUT' : 'NETWORK',
          res.aborted ? 'The request timed out. Try again.' : 'Could not reach the API service.');
      }
      if (res.status === 429) {
        return normalizeError('RATE_LIMITED', 'Too many AI requests. Wait a moment and retry.');
      }
      if (res.status === 503 && res.data?.error?.code === 'NO_PROVIDER') {
        return normalizeError('NO_PROVIDER', 'No AI provider is configured yet. Local tools still work.');
      }
      if (!res.data || res.data.ok !== true) {
        const code = res.data?.error?.code || 'PROVIDER_ERROR';
        const msg = res.data?.error?.message || 'The AI provider could not complete the task.';
        return normalizeError(code, msg);
      }
      const value = {
        ok: true,
        task: res.data.task,
        output: res.data.output,
        provider: res.data.provider,
        model: res.data.model,
        meta: res.data.meta || {},
      };
      if (options.cache !== false && value.ok) cache.set(key, { value, at: Date.now() });
      return value;
    })();

    if (options.cache !== false) pending.set(key, promise);
    try { return await promise; }
    finally { pending.delete(key); }
  }

  async function getHealth(force) {
    if (!force) {
      try {
        const raw = localStorage.getItem(HEALTH_KEY);
        if (raw) {
          const v = JSON.parse(raw);
          if (Date.now() - v.at < 60000) return v.data;
        }
      } catch (_) { /* localStorage may be unavailable */ }
    }
    const res = await fetchJson('/api/ai/health', { method: 'GET' }, 8000);
    const data = res.status === 200 && res.data && res.data.ok ? res.data : normalizeError('HEALTH_FAILED', 'Status unavailable.');
    try { localStorage.setItem(HEALTH_KEY, JSON.stringify({ at: Date.now(), data })); } catch (_) {}
    return data;
  }

  async function getMetrics() {
    // Caller must supply a Supabase access token; the function verifies it server-side.
    const token = global.supabaseAuthToken || '';
    if (!token) return normalizeError('UNAUTHORIZED', 'Sign in to admin to view usage.');
    const res = await fetchJson('/api/ai/metrics', {
      method: 'GET', headers: { Authorization: 'Bearer ' + token },
    }, 8000);
    if (res.status === 401) return normalizeError('UNAUTHORIZED', 'Session expired. Sign in again.');
    if (res.status === 403) return normalizeError('FORBIDDEN', 'Admin access only.');
    if (res.status === 503 && res.data?.error?.code === 'MONITORING_DISABLED') return normalizeError('MONITORING_DISABLED', 'Monitoring is disabled; all tools still work.');
    if (!res.data || res.data.ok !== true) return normalizeError('METRICS_FAILED', 'Usage data unavailable.');
    return res.data;
  }

  const api = {
    callAI,
    getHealth,
    getMetrics,
    tasks: ['ai-writing', 'ai-summarize', 'ai-rewrite', 'ai-grammar', 'ai-translate', 'ai-chat', 'ai-seo', 'ai-resume'],
    clearCache: () => cache.clear(),
  };

  global.FreeToolsAPI = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
