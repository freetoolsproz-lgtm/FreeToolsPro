/**
 * FreeToolsPro — Playwright browser smoke test (manual trigger only).
 *
 * Starts a local static server for the repo root, then opens a batch of
 * tool pages and records:
 *   - console errors
 *   - uncaught page errors
 *   - failed network responses (status >= 400)
 *   - request failures
 *   - first button (with visible text) click: button text + page text change
 *   - horizontal overflow at 375px viewport
 *
 * Usage:
 *   node tests/browser-test.mjs                # default batch (12 AI/utility tools)
 *   node tests/browser-test.mjs --batch=nonai # non-AI tools (pdf-to-word, word-to-pdf, pdf-to-jpg, mp4-to-mp3, currency-converter, scientific-calculator, qr-scanner, speed-test, income-tax, photo-editor)
 *   node tests/browser-test.mjs --tools=a,b,c  # custom list
 *
 * Output: a JSON report on stdout.
 */
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// Default batch (12 tools)
const DEFAULT_TOOLS = [
  'age-date', 'agreement-generator', 'ai-content-rewriter', 'ai-grammar-checker',
  'ai-image-generator', 'ai-logo-generator', 'ai-resume-assistant', 'ai-summarizer',
  'ai-translator', 'ai-writing-assistant', 'aspect-dpi', 'attendance-calculator'
];

// Non-AI batch (10 tools)
const NON_AI_TOOLS = [
  'pdf-to-word', 'word-to-pdf', 'pdf-to-jpg', 'mp4-to-mp3', 'currency-converter',
  'scientific-calculator', 'qr-scanner', 'speed-test', 'income-tax', 'photo-editor'
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.wasm': 'application/wasm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

function startStaticServer() {
  const server = http.createServer((req, res) => {
    let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (urlPath.endsWith('/')) urlPath += 'index.html';
    let filePath = path.normalize(path.join(ROOT, urlPath));
    if (!filePath.startsWith(ROOT)) { res.writeHead(403); res.end('Forbidden'); return; }
    fs.stat(filePath, (err, stat) => {
      if (err || !stat.isFile()) { res.writeHead(404); res.end('Not Found'); return; }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

async function testTool(page, base, toolName) {
  const url = `${base}/tools/${toolName}/`;
  const data = {
    url,
    consoleErrors: [],
    pageErrors: [],
    failedResponses: [],
    requestFailures: [],
    buttonClick: null,
    pageTextChanged: null,
    mobileOverflow: null
  };

  page.on('console', (msg) => { if (msg.type() === 'error') data.consoleErrors.push(msg.text()); });
  page.on('pageerror', (err) => data.pageErrors.push(String(err)));
  page.on('response', (res) => { if (res.status() >= 400) data.failedResponses.push({ url: res.url(), status: res.status() }); });
  page.on('requestfailed', (req) => data.requestFailures.push({ url: req.url(), error: req.failure() ? req.failure().errorText : 'unknown' }));

  await page.goto(url, { waitUntil: 'load', timeout: 15000 });

  // Find the first button that has visible text
  const btn = page.locator('button:visible').filter({ hasText: /.+/ }).first();
  if (await btn.count()) {
    const beforeText = (await page.evaluate(() => document.body.innerText)) || '';
    const beforeBtn = (await btn.textContent())?.trim();
    await btn.click();
    await page.waitForTimeout(500);
    const afterText = (await page.evaluate(() => document.body.innerText)) || '';
    const afterBtn = (await btn.textContent())?.trim();
    data.buttonClick = { before: beforeBtn, after: afterBtn, textChanged: beforeText !== afterText };
  }

  // 375px mobile layout check
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(300);
  data.mobileOverflow = await page.evaluate(() => {
    const d = document.documentElement;
    return d.scrollWidth > d.clientWidth + 1;
  });

  return data;
}

// Parse CLI args
let TOOLS = DEFAULT_TOOLS;
if (process.argv.includes('--batch=nonai')) TOOLS = NON_AI_TOOLS;
else if (process.argv.includes('--tools=')) {
  const idx = process.argv.indexOf('--tools=');
  TOOLS = process.argv[idx].split('=')[1].split(',');
}

const browser = await chromium.launch();
const { server } = await startStaticServer();
const base = `http://127.0.0.1:${server.address().port}`;

const results = [];
for (const tool of TOOLS) {
  const page = await browser.newPage();
  try {
    const r = await testTool(page, base, tool);
    results.push(r);
  } catch (e) {
    results.push({ url: `${base}/tools/${tool}/`, error: String(e) });
  }
  await page.close();
}

await browser.close();
server.close();

const summary = {
  toolCount: results.length,
  toolsWithConsoleErrors: results.filter((r) => r.consoleErrors && r.consoleErrors.length > 0).length,
  toolsWithPageErrors: results.filter((r) => r.pageErrors && r.pageErrors.length > 0).length,
  toolsWithFailedResponses: results.filter((r) => r.failedResponses && r.failedResponses.length > 0).length,
  toolsWithRequestFailures: results.filter((r) => r.requestFailures && r.requestFailures.length > 0).length,
  toolsWithMobileOverflow: results.filter((r) => r.mobileOverflow === true).length,
  toolsWithButtonClick: results.filter((r) => r.buttonClick && r.buttonClick.before !== '').length
};

const report = {
  summary,
  note: 'Local static server: /api/ai/* endpoints are not available (Cloudflare Pages Function not deployed); AI tools will report honest failures.',
  results
};

console.log(JSON.stringify(report, null, 2));
