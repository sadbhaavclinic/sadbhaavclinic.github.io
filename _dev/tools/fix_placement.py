# Puts pages under the subject they belong to: dashboard codes, "Complete index" groups on the subject pages, page trails, and a few hub tiles.
# Idempotent. After running: build_surgplay.py (it recounts), check.py. Usage: python3 -I _dev/tools/fix_placement.py <site>
import re, json, sys, os, html, glob
os.chdir(sys.argv[1]); B = 'https://www.sadbhaavclinic.com/'
rd = lambda f: open(f, encoding='utf-8').read()
def wr(f, t):
    if rd(f) != t: open(f, 'w', encoding='utf-8').write(t); print('changed', f)
LAB = {'F': 'Clinic practice &amp; forms', 'H': 'High-yield lists', 'K': 'Classifications &amp; gradings', 'V': 'Viva &amp; exam prep', 'I': 'Investigations &amp; imaging', 'S': 'Surgical', 'E': 'Emergencies', 'A': 'Calculators &amp; tools', 'Q': 'Quizzes &amp; self-test', 'W': 'Videos &amp; tutorials', 'R': 'Research &amp; career'}
ORDER = list(LAB); HUB = {'L': 'lens', 'G': 'glaucoma', 'R': 'retina', 'C': 'cornea', 'U': 'uvea', 'N': 'neurophthalmology', 'P': 'pediatricophthalmology', 'O': 'oculoplasty', 'X': 'opticslectures', 'Z': 'misc', 'B': 'basicsciences', 'T': 'oculartrauma'}
# 1. dashboard codes: page: (subjects or None, uses)
C = {'eyeinjection': ('CU', 'VH'), 'surgery-simulator': ('LGRCOP', 'SA'), 'phakic-iol-icl-ipcl-surgery-simulator': (None, 'SA'), 'lasik-prk-smile-silk-surgery-simulator': (None, 'SA'), 'uveitis-grading-workup-decision-simulator': (None, 'IA'),
 'microbial-keratitis-treatment-decision-simulator': (None, 'AV'), 'ocular-oncology-naevus-melanoma-retinoblastoma-simulator': (None, 'AV'), 'rgp-contact-lens-fitting-simulator': (None, 'A'), 'strabismus-measurement-reference': (None, 'IA'), 'strabismuslectures': (None, 'WS'),
 'indirect-ophthalmoscopy-scleral-depression': (None, 'IVH'), 'about-rpc-rounds': (None, 'R'), 'today-in-the-eye-opd-daily-case': (None, 'QV'),
 'biometry-printout-practice-interpretation': ('LZ', 'IAV'), 'bscan-ultrasound-practice-interpretation': ('RZ', 'IAV'), 'corneal-topography-practice-interpretation': ('CZ', 'IAV'), 'erg-eog-vep-practice-interpretation': ('RNZ', 'IAV'), 'ffa-icg-angiography-practice-interpretation': ('RUZ', 'IAV'),
 'hess-chart-practice-interpretation': ('PNZ', 'IAV'), 'oct-angiography-practice-interpretation': ('RZ', 'IAV'), 'oct-practice-interpretation': ('RGZ', 'IAV'), 'perimetry-practice-visual-field-interpretation': ('GNZ', 'IAV'), 'specular-microscopy-practice-interpretation': ('CZ', 'IAV')}
# Owner's choices, 31 Dec 2026: theatre and training skills are General, presbyopia drops are Optics, retinoblastoma genetics is under Oculoplasty and Retina too
GEN = 'wet-lab-training-guide wet-lab-drills-ophthalmology surgical-logbook-cataract-outcome-audit surgical-skill-score-sheet-eye-surgery-trainers eye-ot-assistant-guide ocular-anaesthesia ocular-anaesthesia-block-simulator'.split()
C.update({p: ('Z', None) for p in GEN}); C.update({'presbyopia-eye-drops': ('X', None), 'rbgenetics': ('PORB', None)})
NOT_SURG = 'headache-and-the-eyes eyelid-twitching-myokymia visual-snow-and-unusual-visual-symptoms night-myopia-pseudomyopia-myopic-shift monocular-diplopia-ghosting posterior-cortical-atrophy-eye-clinic jia-uveitis-screening posner-schlossman-syndrome weight-loss-drugs-bariatric-surgery-eye'.split()
dp = 'resident-learning-dashboard.html'; t = rd(dp); m = re.search(r'DATA=(\[.*?\]);?\n', t, re.S); D = json.loads(m.group(1)); S = {x['url'][:-5]: x for x in D}
for p, (s, u) in C.items():
    if s: S[p]['s'] = list(s)
    if u: S[p]['u'] = list(u)
for p, x in S.items():
    if p in NOT_SURG or (p.startswith('mbbs-') and p != 'mbbs-cataract'): x['u'] = [c for c in x['u'] if c != 'S']
wr(dp, t[:m.start(1)] + json.dumps(D, ensure_ascii=False) + t[m.end(1):])
# 2. index groups on the subject pages: page, subject pages it must be on, group; and pages to take off
def drop(idx, p):
    def g(m):
        b = m.group(0); n = b.count('<li>'); b2 = re.sub(r'<li><a href="' + p + r'\.html"[^>]*>.*?</a></li>', '', b); k = b2.count('<li>')
        return b if k == n else '' if not k else re.sub(r'(<h4>.*? <span>)\d+', lambda q: q.group(1) + str(k), b2, count=1)
    return re.sub(r'<div class="hub-index-group".*?</div>', g, idx, flags=re.S)
def put(idx, p, code):
    g = LAB[code]; m = re.search(r'(<div class="hub-index-group"(?: id="tools")?><h4>' + re.escape(g) + r' <span>)(\d+)(</span></h4><ul>)', idx); li = '<li><a href="' + p + '.html">' + html.escape(html.unescape(S[p]['t']), quote=False) + '</a></li>'
    if m: return idx[:m.start()] + m.group(1) + str(int(m.group(2)) + 1) + m.group(3) + li + idx[m.end():]
    new = '<div class="hub-index-group"' + (' id="tools"' if code == 'A' else '') + '><h4>' + g + ' <span>1</span></h4><ul>' + li + '</ul></div>'
    for later in ORDER[ORDER.index(code) + 1:]:
        q = re.search(r'<div class="hub-index-group"(?: id="tools")?><h4>' + re.escape(LAB[later]) + ' <span>', idx)
        if q: return idx[:q.start()] + new + idx[q.start():]
    k = idx.rfind('</div></section>'); return idx[:k] + new + idx[k:]
PUT = {h: {} for h in HUB.values()}; OFF = {'retina': ['eyeinjection'], 'basicsciences': ['eyeinjection'], 'lens': ['iridectomy'] + GEN, 'cornea': ['presbyopia-eye-drops'], 'misc': ['eyeleprosy', 'ocular-tumours']}
for p in C:
    for s in S[p]['s']: PUT[HUB[s]][p] = S[p]['u'][0]
PUT['lens'].update({'osce-cataract': 'V', 'iol-power-calculator-srkt-holladay-hoffer-haigis': 'A', 'sia-toric-calculator': 'A'}); PUT['opticslectures'].update({'sia-toric-calculator': 'A', 'retinoscopy-simulator-practice': 'V'})
PUT['retina'].update({'osce-retina': 'V', 'ophthalmic-examination-lenses': 'H', 'ophthalmic-imaging-devices-compared': 'I', 'intraocular-gas-calculator': 'A'}); PUT['misc'].update({'ophthalmology-osce-stations': 'V', 'scrubbing-gowning-gloving-draping-simulator': 'S'})
for h, p in [('glaucoma', 'osce-glaucoma'), ('cornea', 'osce-cornea-external-eye'), ('uvea', 'osce-uveitis'), ('neurophthalmology', 'osce-neuro-ophthalmology'), ('pediatricophthalmology', 'osce-paediatric-strabismus'), ('oculoplasty', 'osce-oculoplasty-orbit')]: PUT[h][p] = 'V'
for h in HUB.values():
    t = rd(h + '.html'); a = t.find('<!--hub-index-->'); b = t.find('<!--/hub-index-->'); assert a > 0 and b > a, h; idx = t[a:b]
    def where(p):
        for g in re.findall(r'<div class="hub-index-group".*?</div>', idx, re.S):
            if 'href="' + p + '.html"' in g: return re.sub(r' <span>.*', '', re.search(r'<h4>(.*?)</h4>', g).group(1))
    for p in OFF.get(h, []): idx = drop(idx, p)
    for p, c in PUT[h].items():
        if where(p) != LAB[c]: idx = put(drop(idx, p), p, c)
    if 'id="tools"' not in idx: idx = idx.replace('<div class="hub-index-group"><h4>' + LAB['A'], '<div class="hub-index-group" id="tools"><h4>' + LAB['A'])
    n = len(set(re.findall(r'<li><a href="([a-z0-9\-]+\.html)"', idx))); idx = re.sub(r'(Complete index: all )\d+', lambda q: q.group(1) + str(n), idx, count=1); t = t[:a] + idx + t[b:]
    t = re.sub(r'(<a href="#all-pages">All )\d+( pages</a>)', lambda q: q.group(1) + str(n) + q.group(2), t, count=1); wr(h + '.html', t)
# 3. page trails (visible and structured)
PAT = ('eye-health-guides-for-patients.html', 'Patients and Families'); MISC = ('misc.html', 'General & Miscellaneous')
TR = {p: PAT for p in 'artificial-eye-care-patients caring-for-parent-after-eye-surgery diabetes-eye-action-plan eye-care-while-travelling eye-myths-and-facts eye-symptom-checker eyes-and-ageing-whats-normal how-often-eye-check-adults living-with-one-eye medicines-that-affect-eyes natural-remedies-for-eyes-evidence pregnancy-and-your-eyes questions-before-eye-surgery screens-children-family-plan eye-care-actors-models-content-creators'.split()}
TR.update({'open-globe-injury-protocol': ('oculartrauma.html', 'Ocular Trauma'), 'scrubbing-gowning-gloving-draping-simulator': MISC, 'surgery-simulator': MISC})
TR.update({p: MISC for p in GEN if p != 'eye-ot-assistant-guide'}); TR['presbyopia-eye-drops'] = ('opticslectures.html', 'Optics & Refraction')
for p, (u, n) in TR.items():
    t = rd(p + '.html'); q = re.search(r'<p class="breadcrumbs.*?</p>', t, re.S); c = re.sub(r'(ophthalmology\.html">.*?</a></span><span class="mr-2"><a href=")[^"]*(">)[^<]*(<i)', lambda k: k.group(1) + u + k.group(2) + n.replace('&', '&amp;') + ' ' + k.group(3), q.group(0), count=1, flags=re.S); assert u in c, p
    t = t[:q.start()] + c + t[q.end():]; t, k = re.subn(r'("position": 3,\s*"name": ")[^"]*(",\s*"item": ")[^"]*"', lambda k: k.group(1) + n + k.group(2) + B + u + '"', t, count=1); assert k, p; wr(p + '.html', t)
# 4. hub tiles
def tile(t, p):
    m = re.search(r'<a class="[^"]*(?:dr-tile|intl-card)[^"]*" href="' + p + r'\.html">.*?</a>', t, re.S); return m.group(0)
def move(t, p, anchor, last=True):  # to the grid after the heading that contains `anchor`
    x = tile(t, p); i = t.index(x); h = t.index(anchor); g = t.index('<div class="', t.index('</h', h)); e = t.index('</div>', g)
    if g < i < e: return t
    t = t.replace(x, '', 1); h = t.index(anchor); g = t.index('<div class="', t.index('</h', h)); e = t.index('</div>', g); return t[:e] + x + t[e:]
t = rd('surgery-simulator.html')
if 'Cornea, glaucoma and strabismus</h2>' in t:
    i = t.index('<h2 id="s3"'); j = t.index('<h2 id="refractive"'); T = {p: tile(t[i:j], p) for p in re.findall(r'<a class="dr-tile" href="([^"]+)\.html"', t[i:j])}
    G = [('s3', 'Cornea', 'pterygium-surgery-simulator dmek-dsaek-simulator corneal-foreign-body-removal-simulator'), ('glaucoma', 'Glaucoma', 'trabeculectomy-steps-simulator ahmed-valve-glaucoma-drainage-device-simulator cyclodiode-laser-simulator trabeculectomy-aftercare-migs-decision-simulator'), ('strabismus', 'Strabismus and children', 'strabismus-surgery-steps-simulator amblyopia-paediatric-cataract-decision-simulator')]
    D3 = 'microbial-keratitis-treatment-decision-simulator atypical-keratitis-diagnosis-simulator rgp-contact-lens-fitting-simulator'.split(); assert sorted(T) == sorted(' '.join(g[2] for g in G).split() + D3)
    t = t[:i] + ''.join('<h2 id="' + a + '" class="grad-section">' + n + '</h2><div class="dr-grid">' + ''.join(T[p] for p in L.split()) + '</div>\n' for a, n, L in G) + t[j:]
    k = t.index('</div>', t.index('<div class="dr-grid">', t.index('<h2 id="decisions"'))); t = t[:k] + ''.join(T[p] for p in D3) + t[k:]
t = t.replace('<h2 id="s0" class="grad-section">Suturing</h2>', '<h2 id="s0" class="grad-section">Anaesthesia and suturing</h2>'); t = move(t, 'ocular-anaesthesia-block-simulator', '<h2 id="s0"')
wr('surgery-simulator.html', t)
t = rd('ophthalmology.html'); t = re.sub(r'(href="presbyopia-eye-drops\.html">[^<]*</a> <span class="text-muted"[^>]*>[^<]*?)Cornea<', r'\1Optics<', t); wr('ophthalmology.html', t)
t = rd('eye-simulators.html'); t = move(t, 'ocular-oncology-naevus-melanoma-retinoblastoma-simulator', '<h2 id="exam"'); wr('eye-simulators.html', t)
t = rd('eye-calculators.html'); t = t.replace('>Retina, glaucoma and clinic tools</h3>', '>Cornea, glaucoma, retina and clinic tools</h3>').replace('>Strabismus, drugs and research</h3>', '>Strabismus, children, drugs and research</h3>')
for p, a in [('ptosis-surgery-procedure-selector', '>Oculoplasty, trauma, neuro-ophthalmology and uveitis</h3>'), ('intraocular-gas-calculator', '>Cornea, glaucoma, retina and clinic tools</h3>'), ('hydroxychloroquine-dose-calculator', '>Cornea, glaucoma, retina and clinic tools</h3>'), ('rop-screening-calculator', '>Strabismus, children, drugs and research</h3>')]: t = move(t, p, a)
wr('eye-calculators.html', t)
t = rd('patient-leaflets.html'); t = move(t, 'chalazion', '>Common eye complaints</h'); wr('patient-leaflets.html', t)
