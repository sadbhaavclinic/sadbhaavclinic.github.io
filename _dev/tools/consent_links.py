# Consent forms: pointer on patient-leaflets.html, sitemap and search index (idempotent).
import sys, os, re, json, html
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12'); B = 'https://www.sadbhaavclinic.com/'
F = ['consent-forms.html', 'consent-forms-gujarati.html', 'consent-forms-hindi.html']
t = open('patient-leaflets.html', encoding='utf-8').read()
if 'consent-forms.html' not in t:
    i = t.index('<p class="lead">'); j = t.index('</p>', i) + 4
    add = ('\n<p class="cf-ptr" style="font-size:15px;background:#fbf7f2;border-left:4px solid var(--brand-accent);padding:8px 12px;border-radius:4px;">'
           '<strong>Consent forms for eye procedures:</strong> choose the procedure, add the patient and doctor names, and print on one A4 page: '
           '<a href="consent-forms.html">English</a> · <a href="consent-forms-gujarati.html" hreflang="gu" lang="gu">ગુજરાતી</a> · <a href="consent-forms-hindi.html" hreflang="hi" lang="hi">हिंदी</a>.</p>')
    t = t[:j] + add + t[j:]; open('patient-leaflets.html', 'w', encoding='utf-8').write(t); print('linked from patient-leaflets')
sm = open('sitemap.xml', encoding='utf-8').read()
for f in F:
    if f'/{f}</loc>' not in sm:
        sm = sm.replace('</urlset>', f'  <url>\n    <loc>{B}{f}</loc>\n    <lastmod>2026-12-07</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write(sm)
p = 'site-search/search-index.json'; si = json.load(open(p, encoding='utf-8')); have = {x['url'] for x in si}
for f in F:
    if f in have: continue
    s = open(f, encoding='utf-8').read()
    ti = html.unescape(re.search(r'<title>(.*?)</title>', s, re.S).group(1)); de = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    si.append({'title': ti, 'url': f, 'desc': de})
json.dump(si, open(p, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('registered')
# Practitioner pages (owner, 7 Dec 2026): tiles and pointers to the printable consent forms.
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
PTR = ('<p class="cf-ptr" style="font-size:15px;background:#eef3f8;border-left:4px solid var(--brand-accent);padding:8px 12px;border-radius:4px;">'
       '<strong>Ready-to-print consents:</strong> one-page consent forms for 21 eye procedures (cataract, glaucoma, retina, cornea, refractive, oculoplasty, squint), with patient and doctor names filled in on screen, in '
       f'<a href="consent-forms.html" {LS}>English</a>, <a href="consent-forms-gujarati.html" hreflang="gu" {LS}>Gujarati</a> and <a href="consent-forms-hindi.html" hreflang="hi" {LS}>Hindi</a> (patient pages).</p>')
TILE = '<a class="dr-tile" href="consent-forms.html"><strong>One-page consent forms</strong><span>21 procedures, English, Gujarati and Hindi (patient page)</span></a>'
def ed(f, fn):
    t = open(f, encoding='utf-8').read(); n = fn(t)
    if n != t: open(f, 'w', encoding='utf-8').write(n); print('edited', f)
def after_lead(t):
    if 'class="cf-ptr"' in t: return t
    i = t.find('<p class="lead"')
    if i < 0:
        j = t.index('<div class="cite-box"'); return t[:j] + PTR + '\n' + t[j:]
    j = t.index('</p>', i) + 4; return t[:j] + '\n' + PTR + t[j:]
def tile_after(href):
    def fn(t):
        if 'class="dr-tile" href="consent-forms.html"' in t: return t
        m = re.search(r'<a class="dr-tile" href="' + re.escape(href) + r'">.*?</a>', t, re.S); assert m, href
        return t[:m.end()] + TILE + t[m.end():]
    return fn
for f in ['informed-consent-eye-surgery-practice.html', 'eye-surgery-consent-form-generator.html', 'starting-private-eye-practice-india.html', 'medico-legal-basics-eye-surgeons.html', 'medical-certificates-eye-practice.html']:
    ed(f, after_lead)
ed('for-practising-ophthalmologists.html', tile_after('eye-icd-10-pcs-codes.html'))
ed('desk-reference.html', tile_after('informed-consent-eye-surgery-practice.html'))
ed('clinic-print-tools.html', tile_after('eye-surgery-consent-form-generator.html'))
