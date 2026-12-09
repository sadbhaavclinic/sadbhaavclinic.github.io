# One page for every simulator and practice tool (eye-simulators.html), in clinical order from vision to treatment,
# plus an "All simulators" tile in every blog sidebar. Idempotent. Run after build_procsims.py; then bk/register.py.
import sys, os, re, json, html, glob
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'); B = 'https://www.sadbhaavclinic.com/'
PAGE = 'eye-simulators.html'; TPL = 'surgery-simulator.html'; DATE = '2026-12-07'
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
SUBS = {}
for f in ['surgery-simulator.html', 'diagnostics-lab.html', 'opd-simulator.html', 'for-pg-residents.html', 'optometry.html', 'medical-students.html']:
    for m in re.finditer(r'<a class="dr-tile" href="([^"]+)"><strong>(.*?)</strong><span>(.*?)</span></a>', open(f, encoding='utf-8').read()):
        SUBS.setdefault(m.group(1), (m.group(2), m.group(3)))
OWN = {
 'glasses-power-vision-simulator.html': ('See your glasses power', 'Type a prescription: see distance and reading blur by age (for patients)'),
 'iol-vision-simulator.html': ('IOL vision simulator', 'Monofocal, EDOF and multifocal lenses, day and night (for patients)'),
 'retinal-detachment-surgery-choice-simulator.html': ('Retinal detachment: which operation', 'Pneumatic, buckle or vitrectomy'),
 'wet-lab-drills-ophthalmology.html': ('Wet-lab drills', '8 step-by-step exercises with self-check lists'),
 'iol-power-calculator-srkt-holladay-hoffer-haigis.html': ('IOL power calculator', 'SRK/T, Holladay 1, Hoffer Q, Haigis'),
 'cataract-biometry-test.html': ('Biometry self-test', 'Test your IOL decisions'),
 'refractive-surprise-analyser-cataract-lasik-prk.html': ('Refractive surprise analyser', 'Why the refraction missed'),
 'maddox-rod-maddox-wing-simulator.html': ('Maddox rod and wing', 'Phorias at distance and near; torsion'),
 'worth-four-dot-bagolini-simulator.html': ('Worth 4-dot and Bagolini', 'Fusion, suppression, diplopia, ARC'),
 'stereopsis-test-simulator-titmus-tno-lang.html': ('Stereopsis tests', 'Titmus, TNO, Lang: score and check'),
 'synoptophore-simulator.html': ('Synoptophore', 'Objective and subjective angle, ARC, grades'),
 'parks-three-step-test-simulator.html': ('Parks three-step test', 'Find the weak vertical muscle'),
 'npa-npc-accommodation-simulator.html': ('NPA, NPC and accommodation', 'Push-up, RAF rule, minus lens'),
 'fusional-reserves-prism-bar-simulator.html': ('Fusional reserves', 'Blur, break, recovery; Sheard'),
 'duochrome-test-simulator.html': ('Duochrome test', 'Red-green end point, accommodation'),
 'jackson-cross-cylinder-simulator.html': ('Jackson cross-cylinder', 'Axis, then power, one or two'),
 'subjective-refraction-binocular-balance-simulator.html': ('Subjective refraction', 'Fog, best sphere, binocular balance'),
 'prism-simulator-prescribing-decentration.html': ('Prisms', 'Base direction, diplopia, decentration'),
 'contrast-sensitivity-test-simulator.html': ('Contrast sensitivity', 'Pelli-Robson style triplets'),
 'visual-acuity-chart-logmar-scoring-simulator.html': ('Visual acuity charts', 'logMAR letter scoring'),
}
G = [
 ('vision', 'See what the patient sees (for patients)', 'Show patients (and yourself) how a prescription or a lens changes vision.', ['glasses-power-vision-simulator', 'iol-vision-simulator']),
 ('refraction', 'Refraction, glasses and contact lenses', None, ['retinoscopy-simulator-practice', 'subjective-refraction-routine', 'focimeter-lensometer-simulator', 'rgp-contact-lens-fitting-simulator',
   'duochrome-test-simulator', 'jackson-cross-cylinder-simulator', 'subjective-refraction-binocular-balance-simulator', 'prism-simulator-prescribing-decentration']),
 ('exam', 'Examine the patient', 'All of these are also gathered in examination order in the <a href="opd-simulator.html">OPD simulator</a>.',
  ['opd-simulator', 'slit-lamp-examination-simulator', 'rapd-swinging-flashlight-simulator', 'neuro-ophthalmology-bedside-examination-simulator', 'cover-test-simulator',
   'strabismus-motility-syndromes-simulator', 'childrens-eye-examination-simulator', 'goldmann-applanation-tonometry-simulator', 'gonioscopy-grading-practice',
   'fundus-examination-90d-20d-simulator', 'direct-ophthalmoscopy-practice', 'three-mirror-goldmann-lens-simulator', 'dry-eye-workup-simulator',
   'watering-eye-syringing-probing-simulator', 'ptosis-examination-simulator', 'eyelid-lumps-lid-position-simulator', 'proptosis-orbit-examination-simulator',
   'contrast-sensitivity-test-simulator', 'visual-acuity-chart-logmar-scoring-simulator']),
 ('binocular', 'Binocular vision and orthoptic tests', 'Phorias, fusion, stereopsis, the synoptophore, vertical palsies and near point testing.',
  ['maddox-rod-maddox-wing-simulator', 'worth-four-dot-bagolini-simulator', 'stereopsis-test-simulator-titmus-tno-lang', 'synoptophore-simulator', 'parks-three-step-test-simulator',
   'npa-npc-accommodation-simulator', 'fusional-reserves-prism-bar-simulator']),
 ('tests', 'Read the investigations', 'All of these are also in the <a href="diagnostics-lab.html">Diagnostics Lab</a>.',
  ['diagnostics-lab', 'oct-practice-interpretation', 'oct-angiography-practice-interpretation', 'perimetry-practice-visual-field-interpretation', 'biometry-printout-practice-interpretation',
   'corneal-topography-practice-interpretation', 'ffa-icg-angiography-practice-interpretation', 'bscan-ultrasound-practice-interpretation', 'specular-microscopy-practice-interpretation',
   'erg-eog-vep-practice-interpretation', 'hess-chart-practice-interpretation', 'fundus-grading-dr-rop-practice']),
 ('iol', 'Choose the IOL', None, ['iol-power-calculator-srkt-holladay-hoffer-haigis', 'cataract-biometry-test', 'refractive-surprise-analyser-cataract-lasik-prk', 'toric-iol-alignment-simulator']),
 ('lasers', 'Lasers and injections', None, ['yag-capsulotomy-lpi-slt-laser-simulator', 'retinal-laser-prp-barrage-simulator', 'rop-laser-treatment-simulator', 'cyclodiode-laser-simulator',
   'intravitreal-injection-simulator', 'endophthalmitis-tap-and-inject-simulator']),
 ('procedures', 'Clinic procedures and emergencies', None, ['ocular-anaesthesia-block-simulator', 'corneal-foreign-body-removal-simulator', 'wet-lab-drills-ophthalmology']),
 ('cataract', 'Surgery: cataract', 'All operations are also on the <a href="surgery-simulator.html">Surgery Simulator</a> page.',
  ['cataract-incision-architecture-simulator', 'capsulorhexis-simulator', 'hydrodissection-simulator', 'phaco-fluidics-surge-simulator', 'phaco-nucleus-management-simulator',
   'iol-insertion-orientation-simulator', 'posterior-capsule-rupture-simulator', 'msics-steps-simulator']),
 ('cornea', 'Surgery: cornea and refractive', None, ['corneal-laceration-suturing-simulator', 'keratoplasty-suturing-simulator', 'dmek-dsaek-simulator', 'pterygium-surgery-simulator',
   'lasik-prk-smile-silk-surgery-simulator', 'phakic-iol-icl-ipcl-surgery-simulator']),
 ('glaucoma', 'Surgery: glaucoma', None, ['trabeculectomy-steps-simulator', 'ahmed-valve-glaucoma-drainage-device-simulator']),
 ('retina', 'Surgery: retina', None, ['retinal-detachment-surgery-choice-simulator', 'vitrectomy-steps-simulator', 'macular-hole-surgery-simulator']),
 ('oculoplasty', 'Surgery: oculoplasty and orbit', None, ['entropion-ectropion-surgery-simulator', 'ptosis-surgery-simulator', 'lid-laceration-repair-simulator', 'lacrimal-dcr-surgery-simulator',
   'chalazion-evisceration-enucleation-simulator']),
 ('strabismus', 'Surgery: strabismus', None, ['strabismus-surgery-steps-simulator']),
]
ALL = [k + '.html' for _, _, _, ks in G for k in ks]
assert len(ALL) == len(set(ALL)), 'duplicate'
for f in ALL: assert os.path.exists(f), f
missing = [f for f in glob.glob('*simulator*.html') if f not in ALL and f not in ('surgery-simulator.html', PAGE)]
assert not missing, missing
N = len(ALL)
def tile(f):
    n, s = OWN.get(f) or SUBS.get(f) or (None, None); assert n, f
    return '<a class="dr-tile" href="' + f + '"><strong>' + n + '</strong><span>' + s + '</span></a>'
jump = ' · '.join('<a href="#' + i + '">' + h.replace('Surgery: ', '') + '</a>' for i, h, _, _ in G)
BODY = ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n'
 '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p><ul>'
 '<li>' + str(N) + ' free simulators and practice tools, in the order you meet a patient: vision, refraction, examination, investigations, IOL choice, lasers, procedures and surgery.</li>'
 '<li>They run in the browser, on a phone too, with no sign-up.</li><li>Each one gives feedback on every step, and most have several graded cases.</li>'
 '<li>They teach decisions and visible signs; they do not replace supervised practice.</li></ul></div>\n'
 '<p class="lead">Every hands-on tool on RPC Rounds in one place. Start where the patient starts, with what they see, and follow the visit through to the operating theatre.</p>\n'
 '<p><strong>For students, residents, optometrists and doctors:</strong> everything from <a href="#refraction">refraction</a> onwards is a learning simulator with graded cases. <strong>For patients:</strong> the two tools under <a href="#vision">See what the patient sees</a>.</p>\n'
 '<h2 id="popular" class="grad-section">Most used by learners</h2><p>Visual fields, OCT, rhexis, phaco, lasers and more: the quickest way in.</p><div class="dr-grid">' + ''.join(tile(k + '.html') for k in ['perimetry-practice-visual-field-interpretation', 'oct-practice-interpretation', 'capsulorhexis-simulator', 'phaco-fluidics-surge-simulator', 'phaco-nucleus-management-simulator', 'yag-capsulotomy-lpi-slt-laser-simulator', 'retinal-laser-prp-barrage-simulator', 'slit-lamp-examination-simulator', 'retinoscopy-simulator-practice', 'fundus-examination-90d-20d-simulator', 'biometry-printout-practice-interpretation', 'intravitreal-injection-simulator']) + '</div>\n'
 + ''.join('<h2 id="' + i + '" class="grad-section">' + h + '</h2>' + ('<p>' + note + '</p>' if note else '') + '<div class="dr-grid">' + ''.join(tile(k + '.html') for k in ks) + '</div>\n' for i, h, note, ks in G)
 + '<h2 id="more" class="grad-section">More ways to practise</h2><ul><li><a href="mock-tests.html">Free mock tests</a>, <a href="ophthalmology-osce-stations.html">OSCE stations</a>, <a href="spot-the-diagnosis.html">spot the diagnosis</a> and <a href="flashcard-review.html">flashcards</a>.</li>'
 '<li><a href="eye-calculators.html">All eye calculators</a> and <a href="clinic-print-tools.html">clinic print tools</a>.</li></ul>\n')
TITLE = 'Eye Simulators: ' + str(N) + ' Free Hands-On Practice Tools, From Vision to Surgery | RPC Rounds'
H1 = 'Eye Simulators: Every Hands-On Practice Tool, From What the Patient Sees to Surgery'
DESC = ('All ' + str(N) + ' free RPC Rounds simulators in one place, in clinical order: patient vision simulators, refraction, examination, test reading, IOL choice, '
        'lasers and injections, clinic procedures and surgery for cataract, cornea, glaucoma, retina, oculoplasty and strabismus.')
t = open(TPL, encoding='utf-8').read()
old_h1 = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', t).group(1)
t = t.replace(old_h1, H1)
t = re.sub(r'<title>.*?</title>', '<title>' + html.escape(TITLE, quote=False) + '</title>', t, count=1, flags=re.S)
for k in ['name="description"', 'property="og:description"', 'name="twitter:description"']:
    t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(DESC) + m.group(2), t, count=1)
for k in ['property="og:title"', 'name="twitter:title"']:
    t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(H1) + m.group(2), t, count=1)
t = re.sub(r'("description": ")[^"]*(")', lambda m: m.group(1) + DESC + m.group(2), t, count=1)
t = re.sub(r'"datePublished": "[^"]*"', '"datePublished": "' + DATE + '"', t, count=1)
t = re.sub(r'"dateModified": "[^"]*"', '"dateModified": "' + DATE + '"', t, count=1)
t = re.sub(r'("position": 3,\s*"name": ")[^"]*(",\s*"item": ")[^"]*(")', lambda m: m.group(1) + 'General & Miscellaneous' + m.group(2) + B + 'misc.html' + m.group(3), t, count=1)
t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + 'Eye Simulators' + m.group(2), t, count=1)
t = t.replace('<span class="mr-2"><a href="lens.html">Lens &amp; Cataract <i', '<span class="mr-2"><a href="misc.html">General &amp; Miscellaneous <i', 1)
t = t.replace(B + TPL, B + PAGE)
t = re.sub(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>', '<p class="rpc-aud" data-aud="POTA">For: <a href="for-pg-residents.html">PG residents</a> · <a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a> · <a href="optometry.html">Optometrists</a> · <a href="allied-eye-care.html">Allied eye-care staff</a></p>', t, count=1)
a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:')
b = t.index('<div class="cite-box"'); t = t[:a] + BODY + t[b:]
t = re.sub(r'(<p class="cite-text"[^>]*>Patel D\. ).*?(\. RPC Rounds)', lambda m: m.group(1) + H1 + m.group(2), t, count=1)
t = re.sub(r'(<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>',
           lambda m: m.group(1) + '  <ul class="list-unstyled">\n          <li><a href="surgery-simulator.html">Surgery Simulator</a></li>\n          <li><a href="opd-simulator.html">OPD simulator</a></li>\n          <li><a href="diagnostics-lab.html">Diagnostics Lab</a></li>\n          <li><a href="eye-calculators.html">Eye calculators</a></li>\n  </ul>', t, count=1, flags=re.S)
open(PAGE, 'w', encoding='utf-8').write(t); print(PAGE, N, 'tools')
# surgery simulator: correct count in its key points, and link back to the hub
s = open(TPL, encoding='utf-8').read(); o = s
ns = len(set(re.findall(r'<a class="dr-tile" href="([^"]+)"', s)))
s = re.sub(r'<li>[A-Z][a-z-]+ free browser simulators: ', '<li>' + str(ns) + ' free browser simulators: ', s, count=1)
if PAGE not in s: s = s.replace('<p class="lead">', '<p class="grad-note"><strong>Looking for examination, test-reading or vision simulators?</strong> See <a href="' + PAGE + '">all ' + str(N) + ' eye simulators</a>, from vision to surgery.</p>\n<p class="lead">', 1)
else: s = re.sub(r'all \d+ eye simulators', 'all ' + str(N) + ' eye simulators', s)
if s != o: open(TPL, 'w', encoding='utf-8').write(s); print('surgery-simulator updated', ns)
# sitemap
sm = open('sitemap.xml', encoding='utf-8').read()
if '/' + PAGE + '</loc>' not in sm:
    sm = sm.replace('</urlset>', '  <url>\n    <loc>' + B + PAGE + '</loc>\n    <lastmod>' + DATE + '</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>\n</urlset>')
    open('sitemap.xml', 'w', encoding='utf-8').write(sm)
# sidebar tile on every blog page (first tile of "Start exploring", full width)
TILE = ('<a class="rs-sims" href="' + PAGE + '" style="grid-column:1/-1"><span class="fa fa-gamepad"></span><b>All simulators</b><small>' + str(N) + ' hands-on tools, vision to surgery</small></a>')
n = 0
for f in glob.glob('*.html'):
    s = open(f, encoding='utf-8').read()
    if '<div class="rs-box rs-start">' not in s: continue
    o = s; s = re.sub(r'\n    <a class="rs-sims[^"]*"[^\n]*</a>', '', s)
    i = s.index('<div class="rs-box rs-start">'); j = s.index('<div class="rs-tiles">', i) + len('<div class="rs-tiles">')
    s = s[:j] + '\n    ' + TILE.replace('<a class="rs-sims"', '<a class="rs-sims' + (' rs-active' if f == PAGE else '') + '"') + s[j:]
    if s != o: open(f, 'w', encoding='utf-8').write(s); n += 1
print('sidebars', n)
assert t.count('href="perimetry-practice') >= 2
