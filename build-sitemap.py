#!/usr/bin/env python3
"""Build a COMPLETE sitemap for FreeToolsPro.

Scans every crawlable index.html / static HTML page in the project and emits
sitemap.xml with hreflang alternates read from each page's existing tags.
Use this instead of build-seo-pages.js's short sitemap (which only lists
home + tool pages + legal pages).

Run: python3 build-sitemap.py
"""
import os
import re
from datetime import date

ROOT = os.path.dirname(os.path.abspath(__file__))
BASE = 'https://freetoolspro.app'
TODAY = date.today().isoformat()
SKIP_DIRS = {'.git', 'node_modules', 'admin', 'vendor', 'resources'}


def page_files():
    out = []
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for fn in files:
            if fn == 'index.html':
                rel = os.path.relpath(os.path.join(base, fn), ROOT)
                out.append(rel)
    # resources library pages are public and indexable too
    for base, dirs, files in os.walk(os.path.join(ROOT, 'resources')):
        for fn in files:
            if fn == 'index.html':
                out.append(os.path.relpath(os.path.join(base, fn), ROOT))
    # standalone public HTML pages
    for fn in os.listdir(ROOT):
        if fn.endswith('.html') and fn not in ('index.html', 'tool.html', '404.html'):
            out.append(fn)
    return sorted(set(out))


def url_of(rel):
    u = rel.replace(os.sep, '/')
    u = re.sub(r'(^|/)index\.html$', '', u)
    if u and not u.endswith('/') and not u.endswith('.html'):
        u += '/'
    return BASE + '/' + u


def priority_of(url):
    p = url.replace(BASE + '/', '')
    if not p:
        return '1.0', 'daily'
    if p.startswith(('en/', 'hi/', 'ur/', 'ar/')):
        return '0.6', 'weekly'
    if p.startswith('tools/'):
        return '0.8', 'weekly'
    if p.startswith(('blog/', 'resources/')):
        return '0.7', 'weekly'
    if p.startswith('categories/'):
        return '0.6', 'monthly'
    return '0.3', 'monthly'


def alternates(rel):
    path = os.path.join(ROOT, rel)
    try:
        s = open(path, encoding='utf-8', errors='ignore').read()
    except OSError:
        return []
    tags = re.findall(r'<link[^>]+rel="alternate"[^>]*>', s)
    out = []
    for tag in tags:
        h = re.search(r'hreflang="([^"]+)"', tag)
        u = re.search(r'href="([^"]+)"', tag)
        if h and u and u.group(1).startswith(BASE):
            out.append((h.group(1), u.group(1)))
    return out


def main():
    files = page_files()
    urls = []
    for rel in files:
        u = url_of(rel)
        if u in [x[0] for x in urls]:
            continue
        urls.append((u, alternates(rel)))
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
             'xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for u, alts in urls:
        pri, freq = priority_of(u)
        lines.append('  <url>')
        lines.append('    <loc>' + u + '</loc>')
        lines.append('    <lastmod>' + TODAY + '</lastmod>')
        lines.append('    <changefreq>' + freq + '</changefreq>')
        lines.append('    <priority>' + pri + '</priority>')
        for lang, href in alts:
            lines.append('    <xhtml:link rel="alternate" hreflang="' + lang + '" href="' + href + '" />')
        lines.append('  </url>')
    lines.append('</urlset>')
    with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')
    print('sitemap.xml written with', len(urls), 'URLs')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
