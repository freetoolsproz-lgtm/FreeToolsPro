#!/usr/bin/env python3
"""Generate static CMS pages from pages-data.json (exported from Admin > Pages).

Workflow: Admin > Pages Management -> Export pages-data.json -> place the file
next to this script -> run `python3 build-pages.py` -> commit/push.
Only published, due pages are generated at /pages/<slug>/.
Updates sitemap.xml entries for /pages/* (adds today's lastmod).
"""
import json
import os
import re
import sys
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.abspath(__file__))
BASE = 'https://freetoolspro.app'
DATA = os.path.join(ROOT, 'pages-data.json')
SITEMAP = os.path.join(ROOT, 'sitemap.xml')
OUT_DIR = os.path.join(ROOT, 'pages')


def esc(s):
    return (str(s or '').replace('&', '&amp;').replace('<', '&lt;')
            .replace('>', '&gt;').replace('"', '&quot;'))


def plain_text(html):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', html or '')).strip()


def page_html(p):
    title = p.get('title') or p['slug']
    desc = (p.get('seo_description') or plain_text(p.get('body', ''))[:160]).strip()
    seo_title = p.get('seo_title') or (title + ' — FreeToolsPro')
    url = f'{BASE}/pages/{p["slug"]}/'
    image = p.get('image') or ''
    ld = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': title,
        'description': desc,
        'url': url,
        'isPartOf': {'@type': 'WebSite', 'name': 'FreeToolsPro', 'url': BASE + '/'},
    }
    crumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE + '/'},
            {'@type': 'ListItem', 'position': 2, 'name': title, 'item': url},
        ],
    }
    img = f'<p><img src="{esc(image)}" alt="{esc(title)}" style="max-width:100%"></p>' if image else ''
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(seo_title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{esc(url)}">
<meta property="og:type" content="website">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{esc(url)}">
<script type="application/ld+json">{json.dumps(ld)}</script>
<script type="application/ld+json">{json.dumps(crumb)}</script>
<style>body{{font-family:Inter,system-ui,sans-serif;max-width:800px;margin:0 auto;padding:24px 20px;line-height:1.7;color:#1e293b}}img{{max-width:100%}}a{{color:#4f46e5}}nav.crumb{{font-size:13px;color:#64748b;margin-bottom:16px}}table{{border-collapse:collapse}}td,th{{border:1px solid #cbd5e1;padding:6px 10px}}pre{{background:#0f172a;color:#e2e8f0;padding:14px;border-radius:10px;overflow:auto}}blockquote{{border-left:4px solid #6d28d9;margin-left:0;padding-left:16px;color:#475569}}footer{{margin-top:48px;font-size:13px;color:#64748b;border-top:1px solid #e2e8f0;padding-top:16px}}</style>
</head>
<body>
<nav class="crumb"><a href="/">Home</a> › {esc(title)}</nav>
<main>
<h1>{esc(title)}</h1>
{img}
{p.get('body', '')}
</main>
<footer>© 2026 FreeToolsPro · <a href="/">Home</a> · <a href="/blog/">Blog</a> · <a href="/resources/">Free Resources</a></footer>
</body>
</html>
'''


def main():
    if not os.path.isfile(DATA):
        print('pages-data.json not found — nothing to build.')
        return 0
    with open(DATA, encoding='utf-8') as f:
        pages = json.load(f)
    now = datetime.now(timezone.utc)
    built = []
    for p in pages:
        slug = str(p.get('slug') or '')
        if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', slug):
            print(f'skip invalid slug: {slug!r}')
            continue
        if p.get('status') != 'published':
            continue
        pub = p.get('publish_at')
        if pub:
            try:
                dt = datetime.fromisoformat(str(pub).replace('Z', '+00:00'))
                if dt.tzinfo is None:
                    dt = dt.replace(tzinfo=timezone.utc)
                if dt > now:
                    continue
            except ValueError:
                pass
        out = os.path.join(OUT_DIR, slug)
        os.makedirs(out, exist_ok=True)
        with open(os.path.join(out, 'index.html'), 'w', encoding='utf-8') as f:
            f.write(page_html(p))
        built.append(slug)
        print(f'built /pages/{slug}/')
    # Refresh sitemap /pages/* entries.
    if os.path.isfile(SITEMAP):
        sm = open(SITEMAP, encoding='utf-8').read()
        sm = re.sub(r'<url>\s*<loc>https://freetoolspro\.app/pages/.*?</url>\s*', '', sm, flags=re.S)
        today = now.date().isoformat()
        entries = ''.join(
            f'  <url>\n    <loc>{BASE}/pages/{s}/</loc>\n    <lastmod>{today}</lastmod>\n  </url>\n'
            for s in built)
        if '</urlset>' in sm:
            sm = sm.replace('</urlset>', entries + '</urlset>', 1)
            open(SITEMAP, 'w', encoding='utf-8').write(sm)
    print(f'done: {len(built)} page(s) built.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
