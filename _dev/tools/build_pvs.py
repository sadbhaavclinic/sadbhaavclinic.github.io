# "See your glasses power" patient vision simulator page (glasses-power-vision-simulator.html) + links. Idempotent.
# Engine: js/power-vision-sim.js (drawn scenes, no images). Page built from the chemical injury leaflet template.
import sys, os, re, json, html
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'); B = 'https://www.sadbhaavclinic.com/'
PAGE = 'glasses-power-vision-simulator.html'; TPL = 'chemical-eye-injury-first-aid.html'
TITLE = 'See Your Glasses Power: Vision Simulator for Myopia, Astigmatism and Reading | Sadbhaav'
DESC = ('Enter each eye\'s glasses power (SPH, CYL, axis) and your age to see roughly how far away and reading look, with one eye or both, '
        'without glasses or with distance, reading or progressive glasses, by day or at night, and which distances are in focus. Free tool from Sadbhaav Eye Clinic.')
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
def L(h, t): return f'<a href="{h}" {LS}>{t}</a>'
FAQ = [
 ('Can I find my glasses power with this simulator?', 'No. It shows what a known power looks like. Only an eye test (refraction) can measure your power, and it also checks the health of the eye.'),
 ('Why does a minus power blur far away but not reading?', 'A short-sighted (minus) eye focuses light in front of the retina, so distant things blur, while near things up to a certain distance stay clear. The higher the minus number, the closer you have to hold things.'),
 ('Why does reading get harder after 40 even with good distance vision?', 'The lens inside the eye slowly stiffens with age (presbyopia), so it cannot focus up close as easily. Reading glasses, bifocals or progressives add the extra power for near.'),
 ('Is the blur on the screen exactly what I see?', 'No. It is an approximation. Pupil size, lighting, the eye&#x27;s focusing and the brain&#x27;s adaptation all change real blur, and an eye with a cataract or a retinal problem can see worse than its glasses power suggests.'),
]
CSS = ('<style id="pvs-css">#pvs{margin:14px 0}.pvs-ctl{background:#fbf7f2;border:1px solid #ead9c6;border-radius:8px;padding:12px 16px;display:grid;grid-template-columns:1fr 1fr;gap:10px 18px}'
       '.pvs-eye{border:0;margin:0;padding:0;display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;min-width:0}.pvs-eye legend{font-size:14.5px;font-weight:700;color:#7a3b07;margin:0 0 2px;width:auto}'
       '.pvs-more{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px 14px}'
       '.pvs-ctl label{display:flex;flex-direction:column;font-weight:600;font-size:13.5px;color:#3b2a10;margin:0;min-width:0}.pvs-ctl select{margin-top:3px;padding:6px 6px;border:1px solid #c9b79c;border-radius:6px;font-size:16px;background:#fff;width:100%}'
       '.pvs-mode{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;margin:10px 0 4px}.pvs-mode>span{font-weight:700;color:#7a3b07}.pvs-mode label{font-weight:600;margin:0;cursor:pointer}.pvs-mode input{margin-right:6px}'
       '.pvs-sum{background:#eef6fb;border-left:4px solid #1D4E89;padding:10px 12px;border-radius:4px;font-size:15.5px;min-height:46px;margin:10px 0}'
       '.pvs-range{margin:6px 0 18px}.pvs-rt{margin:0 0 4px;font-size:15px}.pvs-bar{position:relative;height:16px;background:#e9e4dc;border-radius:8px;margin:4px 10px 26px}'
       '.pvs-ok{position:absolute;top:0;height:16px;background:#2e9d57;border-radius:8px}.pvs-tick{position:absolute;top:19px;transform:translateX(-50%);font-size:11.5px;color:#666;white-space:nowrap}'
       '.pvs-tick.pvs-t0{transform:none}.pvs-tick.pvs-t1{transform:translateX(-100%)}.pvs-t0:before{left:0}.pvs-t1:before{left:auto;right:0}.pvs-tick:before{content:"";position:absolute;left:50%;top:-6px;height:5px;border-left:1px solid #999}'
       '.pvs-views{display:grid;grid-template-columns:1fr;gap:18px;max-width:900px}.pvs-views figure{margin:0}.pvs-views figcaption{font-weight:700;margin:0 0 6px;color:#3b2a10}.pvs-views figcaption span{font-weight:500;color:#555}'
       '.pvs-cmp{position:relative}.pvs-views canvas{width:100%;height:auto;border-radius:8px;border:1px solid #ddd;display:block;background:#eee}.pvs-views canvas.pvs-top{position:absolute;left:0;top:0;height:100%;clip-path:inset(0 100% 0 0);pointer-events:none}'
       '.pvs-split{width:100%;margin-top:6px;accent-color:#e8590c}.pvs-hold{margin:12px 0;display:flex;flex-wrap:wrap;gap:10px;align-items:center}.pvs-tip{font-size:14px;color:#555}'
       '.pvs-btn{background:var(--brand-accent,#e8590c);color:#fff;border:0;border-radius:6px;padding:8px 16px;font-weight:600;cursor:pointer}.pvs-btn.pvs-ghost{background:#fff;color:#3b2a10;border:1px solid #c9b79c}'
       '@media (max-width:767px){.pvs-ctl{grid-template-columns:1fr}.pvs-tick{font-size:10.5px}}</style>\n')
BODY = (CSS +
 '<p class="lead">Type in the numbers from your glasses prescription and your age, and see roughly how a road scene far away and a page of print look with that power: with one eye or both, without glasses or with distance, reading or progressive glasses, in daylight or dim light. A bar shows the distances that are in focus.</p>\n'
 '<p>Copy the <strong>SPH</strong>, <strong>CYL</strong> and <strong>AXIS</strong> for each eye from your prescription (the left eye copies the right until you change it). Not sure what they mean? See ' + L('how-to-read-glasses-prescription.html', 'how to read your glasses prescription') + '. The reading page can be in English, Gujarati or Hindi.</p>\n'
 '<div id="pvs"><noscript><p>The simulator needs JavaScript. The explanations below describe what each power means.</p></noscript></div>\n'
 '<p class="text-muted" style="font-size:13.5px;">This is an approximation for patient education. It does not measure your eyes or replace an eye test: pupil size, lighting, focusing and eye conditions such as cataract change what you really see. Reading samples: <em>Gitanjali</em> 35 by Rabindranath Tagore (1912), <em>Vaishnav Jan To</em> by Narsinh Mehta and dohas of Kabir, all in the public domain. The pictures are drawn for this page.</p>\n'
 '<h3 class="intl-h">What the numbers mean</h3><ul>'
 '<li><strong>Minus sphere (for example &minus;2.00):</strong> short-sightedness (myopia). Far away is blurred; near is clearer.</li>'
 '<li><strong>Plus sphere (for example +2.00):</strong> long-sightedness (hypermetropia). Young eyes can often focus through it, with effort; later in life both near and far blur.</li>'
 '<li><strong>Cylinder and axis:</strong> astigmatism. The eye focuses lines in one direction differently from the other, so some lines look sharper than others.</li>'
 '<li><strong>Age:</strong> from about 40, the eye&#x27;s focusing for near weakens (presbyopia), whatever the distance power.</li></ul>\n'
 '<h3 class="intl-h">When to see an eye doctor</h3><ul>'
 '<li>Your vision has changed and you have not had an eye test for a year or more (every year for children with glasses).</li>'
 '<li>A child squints, holds books very close, sits close to the TV or complains of headaches.</li>'
 '<li>Glasses no longer help, or the power keeps changing quickly: this can be a sign of cataract, diabetes or other eye conditions.</li>'
 '<li><strong>Urgently</strong> for sudden loss of vision, a curtain or shadow, new flashes and floaters, or a painful red eye.</li></ul>\n'
 '<h3 class="intl-h">Frequently asked questions</h3>' + ''.join(f'<details class="fest-faq"><summary>{q}</summary><p>{a}</p></details>' for q, a in FAQ) + '\n'
 '<p class="mt-3">Related: ' + ', '.join([L('myopia.html', 'Myopia in children'), L('childrens-first-glasses.html', 'Your child&#x27;s first glasses'), L('child-eye-test-age-guide.html', 'When to test a child&#x27;s eyes'),
   L('night-blur-sudden-glasses-number-change.html', 'Sudden change in glasses number'), L('lasik-treatment.html', 'LASIK and glasses-free options'), L('iol-vision-simulator.html', 'IOL vision simulator (cataract lenses)')]) + '.</p>\n'
 '<p class="text-muted" style="font-size:13px;">Reviewed by Dr. Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), December 2026.</p>\n')
def faq_ld():
    strip = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s))
    d = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': strip(q), 'acceptedAnswer': {'@type': 'Answer', 'text': strip(a)}} for q, a in FAQ]}
    return '<script type="application/ld+json">\n' + json.dumps(d, indent=1, ensure_ascii=False) + '\n</script>\n'
GEN_WA = 'https://api.whatsapp.com/send?phone=917016912180&text=Hi%2C%20I%27d%20like%20to%20book%20an%20eye%20test%20for%20glasses.'
t = open(TPL, encoding='utf-8').read()
t = re.sub(r'<title>.*?</title>', f'<title>{html.escape(TITLE, quote=False)}</title>', t, count=1, flags=re.S)
d = html.escape(DESC)
for k in ['name="description"', 'property="og:description"', 'name="twitter:description"']:
    t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), t, count=1)
tt = html.escape(TITLE.replace(' | Sadbhaav', ''))
for k in ['property="og:title"', 'name="twitter:title"']:
    t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + tt + m.group(2), t, count=1)
t = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(")', lambda m: m.group(1) + B + 'images/patient-leaflets.jpg' + m.group(2), t)
t = t.replace(B + TPL, B + PAGE)
t = re.sub(r'<script type="application/ld\+json">\s*\{\s*"@context": "https://schema.org",\s*"@type": "FAQPage".*?</script>\s*', lambda m: faq_ld(), t, count=1, flags=re.S)
t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + 'Glasses Power Vision Simulator' + m.group(2), t, count=1)
t = re.sub(r'(<link rel="alternate" hreflang="[a-z]+" href="[^"]*">\s*)+', '', t, count=1)
t = t.replace('<span>Chemical in the Eye <i', '<span>Glasses Power Vision Simulator <i', 1)
t = re.sub(r'<h1 class="mb-0 bread">.*?</h1>', '<h1 class="mb-0 bread">See Your Glasses Power</h1>', t, count=1, flags=re.S)
t = re.sub(r'<h2 class="mb-0 bread h3">.*?</h2>', '<h2 class="mb-0 bread h3">How far away and reading look with your number, by age</h2>', t, count=1, flags=re.S)
t = re.sub(r'https://api\.whatsapp\.com/send\?phone=917016912180&(?:amp;)?text=Hello%2C%20a%20chemical[^"]*', GEN_WA, t)
t = t.replace('For a serious eye injury outside clinic hours, go to the nearest eye hospital or emergency department.', 'Book an eye test to measure your glasses power and check the health of your eyes.')
a = t.index('<div class="col-lg-10 ftco-animate">'); a = t.index('\n', a) + 1
b = t.index('<div class="intl-contact', a)
t = t[:a] + BODY + t[b:]
t = t.replace('</body>', '<script src="js/power-vision-sim.js?v=20261207c" defer></script>\n</body>', 1)
left = t.replace('href="' + TPL + '"', '')
for bad in [TPL, 'chemical%20', 'Chemical in the Eye']: assert bad not in left, bad
open(PAGE, 'w', encoding='utf-8').write(t); print('built', PAGE)

# ---------- links ----------
PTR = ('<p class="pvs-ptr" style="font-size:15px;background:#eef6fb;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;">'
       '<strong>Try it:</strong> <a href="' + PAGE + '" ' + LS + '>see your glasses power</a>. Enter your SPH, CYL and age to see how far away and reading look without glasses, and with distance or reading glasses.</p>')
TARGETS = ['how-to-read-glasses-prescription', 'myopia', 'childrens-first-glasses', 'night-blur-sudden-glasses-number-change', 'child-eye-test-age-guide',
           'presbyopia-eye-drops', 'lasik-treatment', 'iol-vision-simulator', 'patient-leaflets', 'eye-health-guides-for-patients', 'screens-children-family-plan']
n = 0
for f in TARGETS:
    f += '.html'; t = open(f, encoding='utf-8').read(); o = t
    t = re.sub(r'\n?<p class="pvs-ptr".*?</p>', '', t)
    if f == 'patient-leaflets.html':
        i = t.index('<p class="cf-ptr"'); i = t.index('</p>', i) + 4
    elif '<p class="lead">' in t:
        i = t.index('<p class="lead">'); i = t.index('</p>', i) + 4
    else:
        for mk in ['<div class="intl-contact', '<div class="cite-box', '<div class="author-box']:
            i = t.find(mk)
            if i >= 0: break
        assert i >= 0, f
        t = t[:i] + PTR[0:] + '\n' + t[i:]; i = None
    if i is not None: t = t[:i] + '\n' + PTR + t[i:]
    if t != o: open(f, 'w', encoding='utf-8').write(t); n += 1
print('pointers', n)
t = open('patientzone.html', encoding='utf-8').read()
if PAGE not in t:
    k = '<a class="intl-card" href="how-to-read-glasses-prescription.html">'
    i = t.index(k); t = t[:i] + f'<a class="intl-card" href="{PAGE}"><strong>See your glasses power</strong><span>Vision simulator: far and near, by power and age</span></a>\n          ' + t[i:]
    open('patientzone.html', 'w', encoding='utf-8').write(t); print('patientzone card')
sm = open('sitemap.xml', encoding='utf-8').read()
if f'/{PAGE}</loc>' not in sm:
    sm = sm.replace('</urlset>', f'  <url>\n    <loc>{B}{PAGE}</loc>\n    <lastmod>2026-12-07</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>')
    open('sitemap.xml', 'w', encoding='utf-8').write(sm)
p = 'site-search/search-index.json'; si = json.load(open(p, encoding='utf-8'))
if PAGE not in {x['url'] for x in si}:
    si.append({'title': html.unescape(TITLE), 'url': PAGE, 'desc': DESC}); json.dump(si, open(p, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('search')
