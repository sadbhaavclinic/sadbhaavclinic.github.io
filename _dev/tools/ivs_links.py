# Links to iol-vision-simulator.html (idempotent). Usage: python3 -I ivs_links.py
import re, json
S = '/home/claude/site/sad website copy 12'
BOX = ('<div class="ivs-ptr" style="margin:14px 0;padding:12px 14px;border:1px solid #EFDCCB;border-left:4px solid #C9530C;'
       'border-radius:10px;background:#FFF8F2;font-size:15.5px;line-height:1.5">{t}</div>')
A = '<a href="iol-vision-simulator.html" style="color:#A7430A;font-weight:700;text-decoration:underline">{l}</a>'
CLINIC = {
 'iol-types-guide.html': 'See the difference for yourself: the {a} shows the same road, dashboard and phone through each lens type, by day and at night.',
 'cataract-surgery.html': 'Choosing a lens? Try our {a}: compare a cataract with each lens type on the same road, by day and at night.',
 'cataract-surgery-packages.html': 'Not sure which lens to pick? The {a} shows what each lens type means for distance, the dashboard, the phone and night driving.',
 'cataract-surgery-faq.html': 'Try the {a} to compare lens types side by side, including night driving.',
 'diabetic-retinopathy-treatment.html': 'Planning cataract surgery with diabetes? The {a} shows how diabetic macular oedema or bleeding in the eye affects vision, and why it changes the choice of lens.',
 'glaucoma-treatment.html': 'Planning cataract surgery with glaucoma? The {a} shows how glaucoma affects side vision and why some lens types are usually avoided.',
 'retina-treatment.html': 'Planning cataract surgery with AMD or another macular problem? The {a} shows what a new lens can and cannot change.',
}
BLOG = {
 'questions-before-eye-surgery.html': 'Before choosing a cataract lens, try the {a} (patient page): compare lens types on the same road, by day and at night.',
 'eye-health-guides-for-patients.html': 'New: the {a} (patient page) lets you compare a cataract and each lens type, and add diabetic retinopathy, AMD or glaucoma.',
}
n = 0
for f, txt in list(CLINIC.items()) + list(BLOG.items()):
    p = S + '/' + f; t = open(p, encoding='utf-8').read()
    if 'class="ivs-ptr"' in t: continue
    box = BOX.format(t=txt.format(a=A.format(l='IOL vision simulator')))
    m = re.search(r'<p class="lead">.*?</p>', t, re.S)
    t = t[:m.end()] + '\n' + box + t[m.end():]
    open(p, 'w', encoding='utf-8').write(t); n += 1
# eye department hub: link in the 'Explore our eye services' paragraph (never in the menu)
p = S + '/eyedepartment.html'; t = open(p, encoding='utf-8').read()
if 'iol-vision-simulator.html' not in t:
    a = 'and our <a href="eyeglass-lens-guide.html">Eyeglass Lens Guide</a>'
    if a in t:
        t = t.replace(a, 'and our <a href="iol-vision-simulator.html">IOL Vision Simulator</a> (compare lens types for cataract surgery), ' + a[8:], 1)
        open(p, 'w', encoding='utf-8').write(t); n += 1
# sitemap
p = S + '/sitemap.xml'; t = open(p, encoding='utf-8').read()
if 'iol-vision-simulator.html' not in t:
    e = '  <url>\n    <loc>https://www.sadbhaavclinic.com/iol-vision-simulator.html</loc>\n    <lastmod>2026-12-02</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n'
    t = t.replace('</urlset>', e + '</urlset>'); open(p, 'w', encoding='utf-8').write(t)
# search index
p = S + '/site-search/search-index.json'; d = json.load(open(p, encoding='utf-8'))
if not any(x['url'] == 'iol-vision-simulator.html' for x in d):
    d.append({'title': 'IOL Vision Simulator: Compare Cataract Lenses, Day and Night', 'url': 'iol-vision-simulator.html',
              'desc': 'Compare a cataract and each lens type (monofocal, EDOF, multifocal, trifocal, toric) on the same road, by day and at night; add diabetic retinopathy, AMD or glaucoma.'})
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False)
print('pages edited', n)
