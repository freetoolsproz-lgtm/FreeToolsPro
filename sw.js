/* FreeToolsPro service worker — caches the app shell and libraries for offline use. */
const CACHE = 'freetoolspro-live-v31';

const LOCAL = [
  './', './index.html', './standalone.html', './tool.html', './style.css',
  './supabase-config.js', './analytics.js',
  './app.js', './tools-extra.js', './tools-daily.js', './tools-pro.js',
  './tools-more.js', './tools-new.js', './tools-wasm.js', './tools-form.js',
  './tools-45.js', './ui-premium.js',
  './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './vendor/pdf-lib.min.js', './vendor/pdf-lib-encrypt.min.js',
  './vendor/pdf.min.js', './vendor/pdf.worker.min.js',
  './vendor/jszip.min.js', './vendor/lucide.min.js',
  './vendor/exifr.min.js', './vendor/qrcode.min.js',
];

const REMOTE = [
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
  'https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js',
  'https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/full.umd.js',
  'https://cdn.jsdelivr.net/npm/qrcode@1.5.4/build/qrcode.min.js',
  'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js',
];

const OFFLINE_HTML = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">'
  + '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
  + '<title>Offline — FreeToolsPro</title></head>'
  + '<body style="font-family:system-ui,sans-serif;padding:2rem;text-align:center">'
  + '<h1>You are offline</h1>'
  + '<p>This page has not been saved for offline use yet.</p>'
  + '<p><a href="./">Open the FreeToolsPro home page</a></p>'
  + '</body></html>';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled([...LOCAL, ...REMOTE].map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/** Exact page first, then trailing-slash / index.html variants. */
async function matchNavigation(request) {
  const cache = await caches.open(CACHE);
  const url = new URL(request.url);
  const candidates = [
    request,
    url.href,
    url.href.replace(/\/$/, '/index.html'),
    url.href.replace(/index\.html$/, ''),
  ];
  for (const candidate of candidates) {
    const hit = await cache.match(candidate, { ignoreSearch: true });
    if (hit) return hit;
  }
  return null;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const sameOrigin = new URL(req.url).origin === self.location.origin;

  if (sameOrigin || req.mode === 'navigate') {
    // Network first so every edit shows on reload; cache only as a fallback.
    event.respondWith(
      fetch(req)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return response;
        })
        .catch(async () => {
          const cached = await matchNavigation(req);
          if (cached) return cached;
          if (req.mode === 'navigate') {
            const path = new URL(req.url).pathname;
            const scope = new URL(self.registration.scope).pathname; // e.g. /FreeToolsPro/
            const isRoot = path === scope || path === scope + 'index.html'
              || path.endsWith('/tool.html') || path.endsWith('/standalone.html');
            // Only the app root may fall back to the home shell. Never replace
            // a tool page with the homepage.
            if (isRoot) {
              const shell = (await caches.match('./index.html')) || (await caches.match('./'));
              if (shell) return shell;
            }
            return new Response(OFFLINE_HTML, {
              status: 200,
              headers: { 'Content-Type': 'text/html; charset=utf-8' },
            });
          }
          return Response.error();
        })
    );
  } else {
    // Third-party CDN libraries: cache first for speed/offline.
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((response) => {
        if (response && (response.ok || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return response;
      }).catch(() => Response.error()))
    );
  }
});
