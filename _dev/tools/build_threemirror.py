# Goldmann three-mirror lens simulator page (three-mirror-goldmann-lens-simulator.html) + links. Idempotent.
# Engine: CLINSIM.threemirror in js/clinicsim.js (module _dev/work/c-threemirror.js; assemble with build_clinicsim.py).
import sys, os, re, json, html
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'); B = 'https://www.sadbhaavclinic.com/'
PAGE = 'three-mirror-goldmann-lens-simulator.html'; TPL = 'fundus-examination-90d-20d-simulator.html'
H1 = 'Goldmann Three-Mirror Lens Simulator: Which Mirror Shows What, with 10 Retina and Angle Cases'
TITLE = 'Three-Mirror Lens Simulator: Goldmann Mirrors, Retina and Angle Cases | RPC Rounds'
DESC = ('Rotate a Goldmann three-mirror lens and see what the central lens and the 73°, 67° and 59° mirrors show: the opposite retina, '
        'flipped images, the ora and the angle. 10 cases: tears, lattice, dialysis, snowbanking, NVE, NVA, schisis, RD, angle foreign body and PAS.')
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
CARDS = [
 {'f': 'Central lens', 'b': ['Posterior pole, about 30°', 'Upright (virtual) image']},
 {'f': '73° mirror (largest, oblong)', 'b': ['Mid-periphery up to the equator']},
 {'f': '67° mirror (rectangular)', 'b': ['Equator to the ora serrata']},
 {'f': '59° mirror (smallest, thumbnail)', 'b': ['The angle (gonioscopy)', 'Ora and pars plana with indentation']},
 {'f': 'Which part of the eye does a mirror show?', 'b': ['The part opposite it: mirror at 12 shows 6 o’clock']},
 {'f': 'Image orientation in a mirror', 'b': ['Flipped along the mirror’s radial line', '12 and 6 o’clock mirrors: upside down, not reversed side to side']},
 {'f': 'Before you put the lens on', 'b': ['Topical anaesthetic', 'Coupling gel in the lens', 'No suspected open globe']},
]
BODY = ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n'
 '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p><ul>'
 '<li>The <strong>central lens</strong> shows the posterior pole <strong>upright</strong>; the three mirrors show the periphery and the angle.</li>'
 '<li><strong>73°</strong> (largest): up to the equator. <strong>67°</strong>: equator to the ora. <strong>59°</strong> (smallest, thumbnail): the angle.</li>'
 '<li>Every mirror looks <strong>across the eye</strong>: a mirror at 12 o’clock shows 6 o’clock.</li>'
 '<li>The mirror image is <strong>flipped along the mirror’s own line</strong>: upside down at 12 and 6, side to side at 3 and 9. Rotate the lens to sweep 360°.</li></ul></div>\n'
 '<p class="lead">The Goldmann three-mirror lens is the classic slit-lamp contact lens for the peripheral retina and the angle, and the hardest to learn: every mirror looks at the opposite side of the eye, and every image is flipped. Rotate the lens, watch the map, find the lesion in 10 cases, then decide the diagnosis and the management.</p>\n'
 '<p class="grad-note"><strong>Part of the</strong> <a href="diagnostics-lab.html">Diagnostics Lab</a> and the <a href="opd-simulator.html">OPD simulator</a> set: see also the <a href="fundus-examination-90d-20d-simulator.html">90D/20D fundus simulator</a> and <a href="gonioscopy-grading-practice.html">gonioscopy grading</a>.</p>\n'
 '<h2 id="sim" class="grad-section">The simulator</h2>\n<div id="sim-threemirror"></div>\n'
 '<script src="js/clinicsim.js?v=20261207"></script>\n<script>CLINSIM.threemirror(document.getElementById("sim-threemirror"));</script>\n'
 '<noscript><p>The simulator needs JavaScript. The notes below still explain every mirror.</p></noscript>\n'
 '<p class="grad-note"><strong>A teaching model.</strong> A right eye is drawn as an upright map; the views follow the mirror rules but not the exact optics or the feel of a real lens. Original drawings and code.</p>\n'
 '<h2 id="lens" class="grad-section">The lens at a glance</h2><div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Part</th><th>Shape</th><th>What it shows</th><th>Image</th></tr></thead><tbody>'
 '<tr><td>Central lens</td><td>Round, in the middle</td><td>Posterior pole, about 30° around the fovea; vitreous with a slit beam</td><td>Upright</td></tr>'
 '<tr><td>73° mirror</td><td>Largest, oblong</td><td>Mid-periphery, from the arcades to the equator</td><td>Opposite side, flipped along the mirror’s line</td></tr>'
 '<tr><td>67° mirror</td><td>Rectangular</td><td>Equator to the ora serrata</td><td>Opposite side, flipped</td></tr>'
 '<tr><td>59° mirror</td><td>Smallest, thumbnail</td><td>The angle; the ora and pars plana with indentation</td><td>Opposite side, flipped</td></tr></tbody></table></div>\n'
 '<h2 id="how" class="grad-section">How to use it</h2><ol><li>Start with free practice: rotate the lens by dragging on it, with the slider or the arrows, and watch the coloured areas on the map.</li>'
 '<li>Choose a case and read the history. Rotate until the lesion comes into one of the mirrors; the simulator tells you which mirror and where it sat.</li>'
 '<li>Answer the questions on the diagnosis and management. Use <em>Hint</em> if you are stuck, and turn the map off when you are confident.</li>'
 '<li>Finish with the <em>Mirror rules</em> drill under the simulator.</li></ol>\n'
 '<h2 id="technique" class="grad-section">Technique at the slit lamp</h2><ol>'
 '<li>Explain the test, check there is no suspected open globe or epithelial defect, and instil topical anaesthetic. Dilate for the retina; examine the angle before dilating.</li>'
 '<li>Fill the concave lens surface with a coupling gel (for example hydroxypropyl methylcellulose) without bubbles.</li>'
 '<li>Ask the patient to look up, place the lower edge of the lens on the lower lid and fornix, then tilt it onto the cornea as the patient looks straight ahead.</li>'
 '<li>Use a narrow, short beam for the angle and a wider beam for the retina. Start with the central lens, then go round with each mirror, rotating the lens in steps.</li>'
 '<li>To see further forward, ask the patient to look towards the mirror you are using, or tilt the lens slightly away from it.</li>'
 '<li>Describe lesions by their real clock hour, not where they appear in the mirror. Then remove the lens (ask the patient to blink hard, or press gently on the globe through the lower lid to break the suction), rinse the gel and disinfect the lens.</li></ol>\n'
 '<h2 id="mistakes" class="grad-section">Common mistakes</h2><ul><li>Reporting a lesion at the clock hour of the mirror instead of the opposite one.</li>'
 '<li>Searching for a peripheral tear with the central lens or the 73° mirror alone.</li><li>Pressing to "indent" the angle with a three-mirror lens: use a four-mirror lens for indentation gonioscopy.</li>'
 '<li>Dilating before you have looked at the angle in a patient with a narrow angle or new vessels.</li><li>Lasering over the long ciliary nerves at 3 and 9 o’clock during PRP.</li></ul>\n'
 '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + json.dumps(CARDS, ensure_ascii=False) + '</script></div>\n'
 '<script src="js/selftest.js?v=20261106" defer></script>\n'
 '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>\n<ul style="font-size:14px;">\n'
 '<li>American Academy of Ophthalmology. Basic and Clinical Science Course, Section 12: Retina and Vitreous; Section 10: Glaucoma (gonioscopy)</li>\n'
 '<li>Lincoff H, Gieser R. Finding the retinal hole. Arch Ophthalmol 1971</li>\n<li>Azuara-Blanco A et al. Clear-lens extraction versus laser peripheral iridotomy for primary angle closure (EAGLE). Lancet 2016</li>\n'
 '<li>Bowling B. Kanski’s Clinical Ophthalmology: A Systematic Approach. 9th ed. Elsevier</li>\n</ul>\n</div><!--/s3-add-->\n')
RELATED = ('  <ul class="list-unstyled">\n          <li><a href="fundus-examination-90d-20d-simulator.html">Fundus 90D/20D simulator</a></li>\n'
           '          <li><a href="gonioscopy-grading-practice.html">Gonioscopy grading practice</a></li>\n'
           '          <li><a href="indirect-ophthalmoscopy-scleral-depression.html">Indirect ophthalmoscopy and scleral depression</a></li>\n'
           '          <li><a href="ophthalmic-examination-lenses.html">Examination lenses</a></li>\n          <li><a href="opd-simulator.html">OPD Simulator</a></li>\n  </ul>')
t = open(TPL, encoding='utf-8').read()
old_h1 = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', t).group(1)
t = t.replace(old_h1, H1)
t = re.sub(r'<title>.*?</title>', f'<title>{html.escape(TITLE, quote=False)}</title>', t, count=1, flags=re.S)
d = html.escape(DESC)
for k in ['name="description"', 'property="og:description"', 'name="twitter:description"']:
    t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), t, count=1)
for k in ['property="og:title"', 'name="twitter:title"']:
    t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(H1) + m.group(2), t, count=1)
t = re.sub(r'("description": ")[^"]*(")', lambda m: m.group(1) + DESC.replace('"', '') + m.group(2), t, count=1)
t = re.sub(r'"datePublished": "[^"]*"', '"datePublished": "2026-12-07"', t, count=1)
t = re.sub(r'"dateModified": "[^"]*"', '"dateModified": "2026-12-07"', t, count=1)
t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + 'Three-Mirror Lens Simulator' + m.group(2), t, count=1)
t = re.sub(r'<span>Fundus 90D/20D Simulator <i', '<span>Three-Mirror Lens Simulator <i', t)
t = t.replace(B + TPL, B + PAGE)
a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:')
b = t.index('<div class="cite-box"')
t = t[:a] + BODY + t[b:]
t = re.sub(r'(<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + RELATED, t, count=1, flags=re.S)
t = t.replace('Updated November 2026. Available at', 'Updated December 2026. Available at')
left = t.replace('href="' + TPL + '"', '')
assert TPL not in left, left[left.index(TPL) - 200:left.index(TPL) + 80]
assert '90D and 20D Lenses: 18 Cases' not in t
open(PAGE, 'w', encoding='utf-8').write(t); print('built', PAGE)

# ---------- links ----------
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
PTR = ('<p class="tm-ptr" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;">'
       '<strong>Practise it:</strong> the <a href="' + PAGE + '" ' + LS + '>Goldmann three-mirror lens simulator</a>. Rotate the lens, see which mirror shows what, and find tears, lattice, dialysis and angle signs in 10 cases.</p>')
TARGETS = ['fundus-examination-90d-20d-simulator', 'gonioscopy-grading-practice', 'indirect-ophthalmoscopy-scleral-depression', 'ophthalmic-examination-lenses',
           'slitlamplaserlens', 'slit-lamp-examination-technique', 'gonioscopy-grading', 'opd-simulator']
n = 0
for f in TARGETS:
    f += '.html'; t = open(f, encoding='utf-8').read(); o = t
    t = re.sub(r'\n?<p class="tm-ptr".*?</p>', '', t)
    if '<p class="lead">' in t:
        i = t.index('<p class="lead">'); i = t.index('</p>', i) + 4; t = t[:i] + '\n' + PTR + t[i:]
    else:
        i = t.find('<div class="cite-box'); assert i > 0, f; t = t[:i] + PTR + '\n' + t[i:]
    if t != o: open(f, 'w', encoding='utf-8').write(t); n += 1
print('pointers', n)
FD_TILE = '<a class="dr-tile" href="fundus-examination-90d-20d-simulator.html"><strong>Fundus 90D/20D simulator</strong><span>18 cases: DR, AMD, occlusions, macular hole, RD, discs</span></a>'
t = open('diagnostics-lab.html', encoding='utf-8').read()
if PAGE not in t:
    assert FD_TILE in t
    t = t.replace(FD_TILE, FD_TILE + '<a class="dr-tile" href="' + PAGE + '"><strong>Three-mirror lens simulator</strong><span>10 cases: tears, lattice, dialysis, NVA, PAS; which mirror shows what</span></a>', 1)
    open('diagnostics-lab.html', 'w', encoding='utf-8').write(t); print('diagnostics-lab tile')
FDL = '<li><a href="fundus-examination-90d-20d-simulator.html">Fundus with 90D and 20D (18 cases)</a></li>'
t = open('surgery-simulator.html', encoding='utf-8').read()
if PAGE not in t and FDL in t:
    t = t.replace(FDL, FDL + '<li><a href="' + PAGE + '">Goldmann three-mirror lens (10 cases)</a></li>', 1); open('surgery-simulator.html', 'w', encoding='utf-8').write(t); print('surgery-simulator list')
sm = open('sitemap.xml', encoding='utf-8').read()
if f'/{PAGE}</loc>' not in sm:
    sm = sm.replace('</urlset>', f'  <url>\n    <loc>{B}{PAGE}</loc>\n    <lastmod>2026-12-07</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>')
    open('sitemap.xml', 'w', encoding='utf-8').write(sm)
p = 'site-search/search-index.json'; si = json.load(open(p, encoding='utf-8'))
if PAGE not in {x['url'] for x in si}:
    si.append({'title': html.unescape(TITLE), 'url': PAGE, 'desc': DESC}); json.dump(si, open(p, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('search')
