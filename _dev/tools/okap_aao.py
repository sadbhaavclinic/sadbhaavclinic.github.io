# OKAP / ABO pages: free outside resources box, "Free on this site" column, clickable key sources, PGY-1 row (owner, 7 Dec 2026). Idempotent. US spelling (US-aimed pages).
import sys, os, re
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
EXT = 'target="_blank" rel="noopener"'
FLYNN = 'https://www.aao.org/education/content/ophthalmology-okap-board-review'
ANKI = 'https://resident-exchange.aao.org/t/g9yjl1b/complete-anki-deck-for-dr-flynns-ophthalmology-okap-and-board-review-presentations'
RES = 'https://www.aao.org/education/okap-and-board-exam-resources'
OKAP = 'https://www.aao.org/education/okap-exam'
BOX = ('<div class="okap-free" style="border:1px solid #d6e0ea;border-left:4px solid var(--brand-accent);border-radius:6px;padding:14px 18px;margin:22px 0;background:#fbfcfe">'
 '<h3 class="mt-0" style="color: var(--brand-accent);font-size:20px;">Free outside resources worth using</h3><ul style="margin-bottom:6px;">'
 f'<li><a href="{FLYNN}" {EXT}>AAO OKAP and Board Review Presentations</a> (Dr Steven Flynn): free slide decks by topic, from a starter deck for new residents through optics, cornea, fundamentals and embryology, glaucoma, lens, neuro-ophthalmology, oculoplastics, pediatrics, refractive surgery, retina and uveitis. Skim the matching deck after you read each BCSC section in your plan, and again in the last month.</li>'
 f'<li><a href="{ANKI}" {EXT}>Anki deck built from those presentations</a>, shared by residents on the AAO Resident Knowledge Exchange (an AAO login may be needed). Add a small number of new cards each day from the start, so the spaced repetition is finished before the exam.</li>'
 f'<li><a href="{RES}" {EXT}>AAO OKAP and Board Exam Resources</a>: the Academy’s own list of review material.</li>'
 '</ul><p class="mb-0" style="font-size:13.5px;color:#5f6b7a;">These are AAO resources; we link to them and do not reproduce them. Check each deck’s date against the current BCSC edition.</p></div>\n')
def edit(f, fn):
    t = open(f, encoding='utf-8').read(); n = fn(t)
    if n != t: open(f, 'w', encoding='utf-8').write(n); print('edited', f)
    else: print('unchanged', f)
def add_box(t, before):
    if 'class="okap-free"' in t: return t
    i = t.index(before); return t[:i] + BOX + t[i:]
# Free-on-this-site links per BCSC section (column in the OKAP plan table)
SITE = {
 '1': [('md-ophthalmology-theory-questions-systemic-disease.html', 'Systemic disease questions'), ('mbbs-eye-in-systemic-disease.html', 'Eye in systemic disease')],
 '2': [('ocular-anatomy-in-depth.html', 'Ocular anatomy'), ('eye-embryology-made-easy.html', 'Embryology'), ('firstgenetics.html', 'Genetics')],
 '3': [('opticslectures.html', 'Optics hub'), ('refraction-calculators.html', 'Refraction calculators'), ('retinoscopy-simulator-practice.html', 'Retinoscopy simulator')],
 '4': [('ocular-pathology-basics.html', 'Ocular pathology'), ('ocular-tumours.html', 'Ocular tumors'), ('landmark-trials-uveitis-oncology.html', 'Uveitis and oncology trials')],
 '5': [('neurophthalmology.html', 'Neuro hub'), ('pupil-made-easy.html', 'Pupils'), ('landmark-trials-neuro-ophthalmology.html', 'Neuro trials'), ('osce-neuro-ophthalmology.html', 'Neuro OSCE')],
 '6': [('pediatricophthalmology.html', 'Pediatrics hub'), ('landmark-trials-paediatric-strabismus.html', 'Pediatric trials'), ('strabismus-motility-syndromes-simulator.html', 'Motility simulator')],
 '7': [('oculoplasty.html', 'Oculoplastics hub'), ('orbital-anatomy-made-easy.html', 'Orbital anatomy'), ('osce-oculoplasty-orbit.html', 'Oculoplastics OSCE')],
 '8': [('cornea.html', 'Cornea hub'), ('corneal-dystrophies-made-easy.html', 'Corneal dystrophies'), ('landmark-trials-cornea-cataract.html', 'Cornea and cataract trials')],
 '9': [('uvea.html', 'Uveitis hub'), ('uveitis-workup.html', 'Uveitis work-up'), ('osce-uveitis.html', 'Uveitis OSCE')],
 '10': [('glaucoma.html', 'Glaucoma hub'), ('landmark-trials-glaucoma.html', 'Glaucoma trials'), ('goldmann-applanation-tonometry-simulator.html', 'Applanation simulator')],
 '11': [('lens.html', 'Lens hub'), ('biometry-rules-of-thumb.html', 'Biometry rules'), ('phaco-fluidics-surge-simulator.html', 'Phaco fluidics simulator')],
 '12': [('retina.html', 'Retina hub'), ('landmark-trials-amd.html', 'AMD trials'), ('landmark-trials-diabetic-retinopathy.html', 'Diabetic retinopathy trials')],
 '13': [('refractive-surgery-residents.html', 'Refractive surgery'), ('topography-keratoconus-screening.html', 'Topography screening'), ('lasik-prk-smile-silk-surgery-simulator.html', 'Laser vision simulator')],
}
for v in SITE.values():
    for u, _ in v: assert os.path.exists(u), u
def column(t):
    if '<th>Free on this site</th>' in t: return t
    i = t.index('What each BCSC section usually tests'); j = t.index('</table>', i)
    seg = t[i:j]
    seg = seg.replace('<th>High-yield topics</th></tr>', '<th>High-yield topics</th><th>Free on this site</th></tr>', 1)
    def row(m):
        n = m.group(1); links = ' · '.join(f'<a href="{u}">{x}</a>' for u, x in SITE[n])
        return m.group(0)[:-5] + f'<td style="font-size:13.5px;">{links}</td></tr>'
    seg, k = re.subn(r'<tr><td>(\d+)</td><td>[^<]*</td><td>[^<]*</td></tr>', row, seg); assert k == 13, k
    return t[:i] + seg + t[j:]
PGY1 = '<tr><td>PGY-1</td><td>Learn the clinic first with <a href="first-six-months-ophthalmology-residency.html">the first six months of ophthalmology residency</a>, then start Section 3 (optics) early; it pays off on every OKAP.</td></tr>'
def pgy1(t):
    if '<td>PGY-1</td>' in t: return t
    a = '<thead><tr><th>Year</th><th>Priority</th></tr></thead><tbody>'; assert a in t
    return t.replace(a, a + PGY1, 1)
def ks_okap(t):
    t = t.replace('<li>American Academy of Ophthalmology: OKAP exam information and OKAP User\'s Guide</li>',
                  f'<li>American Academy of Ophthalmology: <a href="{OKAP}" {EXT}>OKAP exam information and OKAP User\'s Guide</a></li>')
    t = t.replace('<li>American Academy of Ophthalmology: Basic and Clinical Science Course, 2025–2026</li>',
                  f'<li>American Academy of Ophthalmology: Basic and Clinical Science Course, 2025–2026 (listed with the Academy’s <a href="{RES}" {EXT}>OKAP and Board Exam Resources</a>)</li>')
    return t
def okap_plan(t):
    t = column(pgy1(ks_okap(t)))
    return add_box(t, '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>')
edit('okap-study-plan.html', okap_plan)
def abo_plan(t):
    t = t.replace('<li>American Board of Ophthalmology: Written Qualifying Examination and WQE Content Outline (abop.org)</li>',
                  f'<li>American Board of Ophthalmology: Written Qualifying Examination and WQE Content Outline (<a href="https://abop.org/" {EXT}>abop.org</a>)</li>')
    return add_box(t, '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>')
edit('abo-written-qualifying-exam-study-plan.html', abo_plan)
PTR = '<p class="okap-ptr" style="font-size:15px;">Planning your OKAP year? Follow the <a href="okap-study-plan.html">24-week OKAP study plan</a>, which links each BCSC section to free pages on this site.</p>\n'
def mock(t):
    t = add_box(t, '<div class="cite-box"')
    if 'class="okap-ptr"' not in t:
        i = t.index('<div class="okap-free"'); t = t[:i] + PTR + t[i:]
    return t
edit('okap-mock-test.html', mock)
