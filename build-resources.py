import os, re, json, html
from PIL import Image, ImageDraw, ImageFont
ROOT=os.path.dirname(os.path.abspath(__file__))
DOM='https://freetoolspro.app'
about=open(os.path.join(ROOT,'about.html'),encoding='utf-8').read()
head_tpl=re.search(r'<!DOCTYPE html>[\s\S]*?</style>', about).group(0)
foot_tpl=re.search(r'<footer class="site-foot">[\s\S]*?</footer>', about).group(0)
head_open=re.search(r'<header class="site-head">[\s\S]*?</header>', about).group(0)
EXTRA='''
  .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:14px}
  .rcard{display:block;border-radius:16px;overflow:hidden;background:var(--bg);border:1px solid var(--border);color:var(--text);text-decoration:none}
  .rcard img{width:100%;height:150px;object-fit:cover;display:block}
  .rcard .rc-body{padding:12px 14px}
  .rcard strong{display:block;font-size:15px;margin-bottom:3px}
  .rcard span.d{display:block;font-size:13px;color:var(--muted)}
  .rcard .meta{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;color:var(--muted)}
  .fmt-badge{background:var(--primary-soft);color:var(--primary);padding:3px 9px;border-radius:999px;font-weight:700}
  .btn-dl{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:999px;background:var(--primary);color:#fff;font-weight:700;text-decoration:none;margin-top:12px}
  .chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
  .chip{padding:7px 13px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text);text-decoration:none;font-weight:600;font-size:13px;cursor:pointer}
  .chip.active{background:var(--primary);color:#fff;border-color:var(--primary)}
  .meta-table{width:100%;border-collapse:collapse;margin:14px 0}
  .meta-table td{border:1px solid var(--border);padding:9px 12px;font-size:14px}
  .meta-table td:first-child{font-weight:700;width:180px;background:var(--bg)}
  .preview-big{width:100%;border-radius:16px;border:1px solid var(--border)}
'''
CATS={'pdf-templates':'Free PDF Templates','resume-templates':'Resume Templates','invoice-templates':'Invoice Templates','social-media-templates':'Social Media Templates','free-icons':'Free Icons','free-fonts':'Free Fonts','business-card-templates':'Business Card Templates','letterhead-templates':'Letterhead Templates','certificate-templates':'Certificate Templates','poster-templates':'Poster Templates','presentation-templates':'Presentation Templates','excel-templates':'Excel Templates','invitation-card-templates':'Invitation Card Templates','calendar-templates':'Calendar Templates'}
LIC='# Original FreeToolsPro template — free for personal and commercial use.'
RES=[
 # slug,title,category,file,featured,tool,desc
 ('resume-template','Resume Template (Printable HTML)','resume-templates','resume-template.html',False,'resume','A clean, editable one-page resume template you can open, fill in and print to PDF from any browser.'),
 ('cover-letter-format','Cover Letter Format (Text)','resume-templates','cover-letter-format.txt',False,'resume','A ready-to-edit job application cover letter format in plain text — replace the brackets and send.'),
 ('resume-template-docx','Resume Template (DOCX)','resume-templates','resume-template.docx',True,'resume','The same clean resume as an editable Word document — headings and sections ready to fill in.'),
 ('invoice-template','Invoice Template (Printable HTML)','invoice-templates','invoice-template.html',False,'invoice-generator','A simple invoice layout you can edit in any browser and print or save as PDF.'),
 ('invoice-template-pdf','Invoice Template (PDF)','invoice-templates','invoice-template.pdf',True,'invoice-generator','A ready-to-use PDF invoice with branded header, item table, tax and total rows.'),
 ('invoice-template-xlsx','Invoice Template (Excel)','invoice-templates','invoice-template.xlsx',False,'invoice-generator','An editable invoice spreadsheet — description, quantity, rate and amount columns.'),
 ('agreement-format','Simple Agreement Format (Text)','pdf-templates','agreement-format.txt',False,'agreement-generator','A plain-language service agreement format you can adapt — parties, scope, payment and signatures.'),
 ('service-agreement-pdf','Service Agreement (PDF)','pdf-templates','service-agreement.pdf',False,'agreement-generator','The same agreement as a print-ready PDF with wrapped, readable paragraphs.'),
 ('letterhead-template-pdf','Letterhead Template (PDF)','letterhead-templates','letterhead-template.pdf',False,'agreement-generator','Company letterhead with colored header band, address line and ruled body area.'),
 ('letterhead-template-docx','Letterhead Template (DOCX)','letterhead-templates','letterhead-template.docx',False,'agreement-generator','Editable Word letterhead with the same header layout for everyday letters.'),
 ('certificate-template','Certificate Template (PDF)','certificate-templates','certificate-template.pdf',False,'','An elegant landscape achievement certificate with borders, name line and signature area.'),
 ('study-planner','Weekly Study Planner (Printable HTML)','calendar-templates','study-planner.html',False,'study-hours-calculator','A one-week study planner grid for subjects, goals and revision slots — print and pin it up.'),
 ('calendar-2026','Calendar 2026 (PDF, 12 Months)','calendar-templates','calendar-2026.pdf',True,'calendar-converter','A full-year 2026 wall calendar — one landscape page per month, Monday-start grids.'),
 ('monthly-budget-sheet','Monthly Budget Sheet (CSV)','excel-templates','monthly-budget-sheet.csv',False,'income-tax','A one-page monthly budget tracker in CSV that opens in Excel or Google Sheets.'),
 ('monthly-budget-xlsx','Monthly Budget (Excel)','excel-templates','monthly-budget.xlsx',True,'income-tax','The same budget tracker as a native Excel workbook, ready for formulas.'),
 ('expense-tracker-xlsx','Expense Tracker (Excel)','excel-templates','expense-tracker.xlsx',False,'income-tax','A simple dated expense log spreadsheet with category and amount columns.'),
 ('pitch-deck-template','Pitch Deck Template (PPTX)','presentation-templates','pitch-deck.pptx',False,'quote-card','A five-slide startup pitch deck — title, problem, solution, market and thank-you slides.'),
 ('instagram-post-template','Instagram Post Template (PNG)','social-media-templates','instagram-post-template.png',True,'photo-editor','A bold 1080×1080 gradient post design with a call-to-action button — add your text.'),
 ('facebook-cover-template','Facebook Cover Template (PNG)','social-media-templates','facebook-cover-template.png',False,'photo-editor','A 1640×924 cover photo design with space for your brand name and tagline.'),
 ('youtube-thumbnail-template','YouTube Thumbnail Template (PNG)','social-media-templates','youtube-thumbnail-template.png',False,'youtube-thumbnail-resizer','A high-contrast 1280×720 thumbnail layout that stays readable at small sizes.'),
 ('business-card-modern','Business Card – Modern (PNG)','business-card-templates','business-card-modern.png',True,'photo-editor','A bright modern business card front (1050×600) — name, title and contact lines.'),
 ('business-card-minimal','Business Card – Minimal Dark (PNG)','business-card-templates','business-card-minimal.png',False,'photo-editor','A minimal dark business card with a single accent bar and centered contact details.'),
 ('sale-poster-template','Sale Poster Template (PNG)','poster-templates','sale-poster-template.png',False,'photo-editor','A big-type sale poster (1275×1650) with offer hierarchy and call-to-action button.'),
 ('event-poster-template','Event Poster Template (PNG)','poster-templates','event-poster-template.png',False,'photo-editor','A clean community-event poster with date and venue lines ready to customize.'),
 ('wedding-invitation-template','Wedding Invitation Template (PNG)','invitation-card-templates','wedding-invitation-template.png',False,'photo-editor','An elegant portrait wedding invitation with double gold border and classic typography.'),
 ('birthday-card-template','Birthday Card Template (PNG)','invitation-card-templates','birthday-card-template.png',False,'photo-editor','A cheerful birthday card design with balloons and celebration wording.'),
 ('icon-pack-svg','Free SVG Icon Pack (12 Icons, ZIP)','free-icons','icon-pack.zip',False,'','Twelve original outline icons (home, star, heart, mail, phone, calendar and more) as individual SVG files.'),
 ('urdu-arabic-typography-fonts','Urdu & Arabic Fonts Pack (ZIP)','free-fonts','urdu-arabic-fonts.zip',False,'','Noto Nastaliq Urdu and Amiri font files (SIL OFL) — perfect for Urdu/Arabic documents and web.'),
]
def fsize(p):
    n=os.path.getsize(p)
    return f'{n/1024:.0f} KB' if n<1024*1024 else f'{n/1048576:.1f} MB'
def font(sz):
    try: return ImageFont.load_default(size=sz)
    except Exception: return ImageFont.load_default()
def preview(slug,title,cat,file):
    dst=os.path.join(ROOT,'resources','previews',slug+'.png')
    src=os.path.join(ROOT,'resources','files',file)
    if file.lower().endswith('.png') and os.path.isfile(src):
        im=Image.open(src).convert('RGB')
        im.thumbnail((800,800))
        canvas=Image.new('RGB',(800,500),(245,243,251))
        canvas.paste(im,((800-im.size[0])//2,(500-im.size[1])//2))
        canvas.save(dst,optimize=True); return f'resources/previews/{slug}.png'
    hues={'pdf-templates':(225,29,72),'resume-templates':(37,99,235),'invoice-templates':(5,150,105),'social-media-templates':(219,39,119),'free-icons':(124,58,237),'free-fonts':(8,145,178),'business-card-templates':(234,88,12),'letterhead-templates':(79,70,229),'certificate-templates':(180,83,9),'poster-templates':(220,38,38),'presentation-templates':(13,148,136),'excel-templates':(22,163,74),'invitation-card-templates':(219,39,119),'calendar-templates':(8,145,178)}
    c1=hues.get(cat,(79,70,229)); c2=tuple(min(255,x+80) for x in c1)
    img=Image.new('RGB',(800,500)); px=img.load()
    for y in range(500):
        t=y/500; col=tuple(int(c1[i]+(c2[i]-c1[i])*t) for i in range(3))
        for x in range(800): px[x,y]=col
    d=ImageDraw.Draw(img)
    d.rounded_rectangle([210,55,590,445],18,fill=(255,255,255))
    d.rounded_rectangle([245,95,555,118],8,fill=c1)
    for i in range(7):
        yy=150+i*34; d.rounded_rectangle([245,yy,245+random_w(i),yy+12],6,fill=(200,205,220))
    f=font(30)
    words=title.split(); lines=[]; cur=''
    for w in words:
        if d.textlength((cur+' '+w).strip(),font=f)>740 and cur: lines.append(cur); cur=w
        else: cur=(cur+' '+w).strip()
    if cur: lines.append(cur)
    y=452
    for ln in lines[:1]: d.text((30,y),ln,font=font(26),fill=(255,255,255))
    img.save(dst,optimize=True); return f'resources/previews/{slug}.png'
def random_w(i): return [280,240,300,200,260,180,220][i%7]
def page(slugpath,title,desc,crumb,hero_h1,hero_lead,body_html,jsonld=''):
    url=f'{DOM}/{slugpath}'
    assert len(title)<60,(slugpath,len(title))
    while len(desc)<140: desc+=' Works on mobile and desktop.'
    if len(desc)>160: desc=desc[:157].rsplit(' ',1)[0]+'.'
    head=head_tpl
    head=re.sub(r'<title>[^<]*</title>', f'<title>{html.escape(title)}</title>', head, count=1)
    head=re.sub(r'<meta name="description" content="[^"]*" />', f'<meta name="description" content="{html.escape(desc,quote=True)}" />', head, count=1)
    head=head.replace('https://freetoolspro.app/about.html', url)
    head=re.sub(r'<meta property="og:title" content="[^"]*" />', f'<meta property="og:title" content="{html.escape(title,quote=True)}" />', head, count=1)
    head=re.sub(r'<meta property="og:description" content="[^"]*" />', f'<meta property="og:description" content="{html.escape(desc,quote=True)}" />', head, count=1)
    head=re.sub(r'<meta property="og:url" content="[^"]*" />', f'<meta property="og:url" content="{url}" />', head, count=1)
    head=head.replace('</style>', EXTRA+'</style>',1)
    full_head=head+'\n'+f'  <link rel="alternate" hreflang="en" href="{url}" />\n  <link rel="alternate" hreflang="x-default" href="{url}" />\n</head>'
    depth=slugpath.count('/'); pre='../'*depth
    hdr=head_open
    for f in ['index.html','about.html','contact.html','privacy-policy.html','terms.html','disclaimer.html','tool-descriptions.html']:
        hdr=hdr.replace(f'href="{f}"', f'href="{pre}{f}"')
    ft=foot_tpl
    ft=ft.replace('</nav>', f'<a href="{pre}categories/ai-tools/">AI Tools</a><a href="{pre}blog/">Blog</a><a href="{pre}resources/">Free Resources</a></nav>')
    for f in ['privacy-policy.html','about.html','contact.html','terms.html','disclaimer.html','tool-descriptions.html']:
        ft=ft.replace(f'href="{f}"', f'href="{pre}{f}"')
    bc_name,bc_url,bc_html=crumb
    board=json.dumps({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":DOM+"/"},{"@type":"ListItem","position":2,"name":bc_name,"item":bc_url}]},ensure_ascii=False)
    jld=f'<script type="application/ld+json">\n{board}\n  </script>\n'+(jsonld+'\n' if jsonld else '')
    doc=f'''{full_head}
<body>
{hdr}
<main class="page">
  <div class="crumb">{bc_html}</div>
  <div class="legal-hero"><h1>{hero_h1}</h1><p class="lead">{hero_lead}</p><p class="updated">Last updated: 15 December 2026</p></div>
  <article>
{body_html}
  </article>
</main>
{ft}
{jld}</body>
</html>
'''
    p=os.path.join(ROOT,slugpath,'index.html'); os.makedirs(os.path.dirname(p),exist_ok=True)
    open(p,'w',encoding='utf-8').write(doc)
# Additional autonomous premium batch (Mode A, 10 per existing category).
# Generated by generate_batch_a.py — never overwrite original 28 resources.
extra_path=os.path.join(ROOT,'resources-batch-a.json')
if os.path.isfile(extra_path):
    for x in json.load(open(extra_path,encoding='utf-8')):
        RES.append((x['slug'],x['title'],x['category'],x['file'],x.get('featured',False),(x.get('tools') or [''])[0],x['description']))

data=[]
for slug,title,cat,file,feat,tool,desc in RES:
    fp=os.path.join(ROOT,'resources','files',file)
    assert os.path.isfile(fp) and os.path.getsize(fp)>50, (slug,file)
    fmt=file.rsplit('.',1)[-1].upper()
    lic='SIL Open Font License 1.1 (see OFL-LICENSE.txt inside the ZIP).' if slug=='urdu-arabic-typography-fonts' else 'Original FreeToolsPro template — free for personal and commercial use.'
    data.append(dict(slug=slug,title=title,description=desc,category=cat,file=file,format=fmt,size=fsize(fp),license=lic,featured=feat,tools=[tool] if tool else []))
    preview(slug,title,cat,file)
# gallery hub
def card(r,pre=''):
    return (f'<a class="rcard" href="{pre}{r["slug"]}/" data-cat="{r["category"]}" data-title="{html.escape(r["title"].lower(),quote=True)}" data-size="{r["size"]}" data-date="2026-12-15">'
            f'<img src="{pre}previews/{r["slug"]}.png" alt="{html.escape(r["title"],quote=True)} preview" loading="lazy" />'
            f'<div class="rc-body"><strong>{html.escape(r["title"])}</strong><span class="d">{html.escape(r["description"])}</span>'
            f'<span class="meta"><span class="fmt-badge">{r["format"]}</span><span>{r["size"]}</span></span></div></a>')
chips='<button type="button" class="chip active" data-filter="">All</button>'+''.join(f'<button type="button" class="chip" data-filter="{c}">{html.escape(l)}</button>' for c,l in CATS.items())
feat_cards=''.join(card(r) for r in data if r['featured'])
all_cards=''.join(card(r) for r in data)
hub_body=f'''<p>Ready-to-use templates and downloads created by FreeToolsPro — edit the placeholders, print or share. Everything here is an original template made for free use; each page states its format, size and license.</p>
<h2>Featured resources</h2><div class="cards">{feat_cards}</div>
<h2>Browse all resources</h2>
<div class="chips" id="res-filters">{chips}</div>
<div class="field" style="max-width:520px"><label class="field-label">Search resources</label><input type="search" class="input" id="res-search" placeholder="Search templates…" /></div>
<label class="field" style="max-width:260px"><span class="field-label">Sort by</span><select class="select" id="res-sort"><option value="feat">Featured first</option><option value="az">Name A–Z</option><option value="size">Largest first</option></select></label>
<div class="cards" id="res-grid">{all_cards}</div>
<script>
(function(){{var grid=document.getElementById('res-grid'),chips=document.querySelectorAll('#res-filters .chip'),search=document.getElementById('res-search'),sort=document.getElementById('res-sort'),cat='';
function apply(){{var q=(search.value||'').trim().toLowerCase();grid.querySelectorAll('.rcard').forEach(function(c){{var ok=(!cat||c.dataset.cat===cat)&&(!q||c.textContent.toLowerCase().includes(q));c.style.display=ok?'':'none';}});}}
chips.forEach(function(ch){{ch.addEventListener('click',function(){{chips.forEach(function(x){{x.classList.remove('active');}});ch.classList.add('active');cat=ch.dataset.filter;apply();}});}});
search.addEventListener('input',apply);
sort.addEventListener('change',function(){{var cards=[].slice.call(grid.querySelectorAll('.rcard'));cards.sort(function(a,b){{if(sort.value==='az')return a.dataset.title.localeCompare(b.dataset.title);if(sort.value==='size')return parseFloat(b.dataset.size)-parseFloat(a.dataset.size);return 0;}});cards.forEach(function(c){{grid.appendChild(c);}});}});
}})();
</script>'''
page('resources/','Free Resources Library | FreeToolsPro','Free downloadable templates: resumes, invoices, posters, icons, fonts, calendars and more — original files, preview before you download.',('Resources',f'{DOM}/resources/',f'<a href="../index.html">Home</a> › Free Resources'),'Free Resources Library','Original templates and downloads — free for personal and commercial use, no account needed.',hub_body)
# category pages
for cslug,label in CATS.items():
    rs=[r for r in data if r['category']==cslug]
    cards=''.join(card(r,'../../') for r in rs)
    body=f'<p>{html.escape(label)} on FreeToolsPro — ready-to-edit files with previews and instant downloads.</p><div class="cards">{cards}</div><h2>Other categories</h2><p>'+' · '.join(f'<a href="../{c}/">{html.escape(l)}</a>' for c,l in CATS.items() if c!=cslug)+'</p>'
    items=','.join(f'{{"@type":"ListItem","position":{i+1},"url":"{DOM}/resources/{r["slug"]}/","name":{json.dumps(r["title"])}}}' for i,r in enumerate(rs))
    jld=f'<script type="application/ld+json">\n{{"@context":"https://schema.org","@type":"ItemList","name":"{label}","numberOfItems":{len(rs)},"itemListElement":[{items}]}}\n  </script>'
    page(f'resources/category/{cslug}/', f'{label} – Free | FreeToolsPro', f'Free {label.lower()} to download: preview, check format and size, then download instantly. Original templates, no sign-up needed here.',
         (label, f'{DOM}/resources/category/{cslug}/', f'<a href="../../../index.html">Home</a> › <a href="../../">Free Resources</a> › {html.escape(label)}'), label, f'Free {label.lower()} — preview and download instantly.', body, jld)
# detail pages
for r in data:
    rel=[x for x in data if x['category']==r['category'] and x['slug']!=r['slug']][:3]
    rel_html=''.join(f'<a class="rcard" href="../{x["slug"]}/"><img src="../previews/{x["slug"]}.png" alt="{html.escape(x["title"],quote=True)} preview" loading="lazy" /><div class="rc-body"><strong>{html.escape(x["title"])}</strong><span class="d">{html.escape(x["description"])}</span></div></a>' for x in rel)
    tool_html=''
    if r['tools']:
        t=r['tools'][0]
        tool_html=f'<h2>Related Tool</h2><p>Create your own version with the free <a href="../../tools/{t}/">{html.escape(t.replace("-"," ").title())}</a> on FreeToolsPro.</p>'
    body=f'''<img class="preview-big" src="../previews/{r['slug']}.png" alt="{html.escape(r['title'],quote=True)} preview" />
<p>{html.escape(r['description'])}</p>
<table class="meta-table">
<tr><td>Format</td><td>{r['format']}</td></tr>
<tr><td>File size</td><td>{r['size']}</td></tr>
<tr><td>Category</td><td><a href="../category/{r['category']}/">{html.escape(CATS[r['category']])}</a></td></tr>
<tr><td>License</td><td>{html.escape(r['license'])}</td></tr>
</table>
<p><a class="btn-dl" href="../files/{r['file']}" download>Download {r['format']} ({r['size']})</a></p>
{tool_html}
<h2>Related Resources</h2><div class="cards">{rel_html}</div>'''
    page(f'resources/{r["slug"]}/', f'{r["title"]} – Free | FreeToolsPro', r['description'],
         (CATS[r['category']], f'{DOM}/resources/{r["slug"]}/', f'<a href="../../index.html">Home</a> › <a href="../">Free Resources</a> › {html.escape(r["title"][:36])}'),
         r['title'], r['description'], body)
json.dump(data, open(os.path.join(ROOT,'resources-data.json'),'w',encoding='utf-8'), ensure_ascii=False, indent=1)
print('resources pages done:',len(data),'resources')
