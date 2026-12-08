# "Practise hands-on" (owner, 7 Dec 2026): audience-specific practice tools in every blog sidebar and a tile section on each audience hub. Idempotent.
import sys, os, re, glob
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
# ---- tools (href, short label, tile subtitle)
T = {
 'oct': ('oct-practice-interpretation.html', 'OCT reading practice', 'Real-pattern OCT cases with answers'),
 'octa': ('oct-angiography-practice-interpretation.html', 'OCT angiography', 'Read OCTA cases'),
 'fields': ('perimetry-practice-visual-field-interpretation.html', 'Visual field practice', 'Read and grade field printouts'),
 'bio': ('biometry-printout-practice-interpretation.html', 'Biometry printout practice', 'Spot errors before choosing the IOL'),
 'topo': ('corneal-topography-practice-interpretation.html', 'Topography practice', 'Keratoconus and ectasia screening'),
 'ffa': ('ffa-icg-angiography-practice-interpretation.html', 'FFA and ICG practice', 'Angiogram cases'),
 'bscan': ('bscan-ultrasound-practice-interpretation.html', 'B-scan practice', 'Ultrasound cases'),
 'gonio': ('gonioscopy-grading-practice.html', 'Gonioscopy grading', 'Grade angles'),
 'drgrade': ('fundus-grading-dr-rop-practice.html', 'DR and ROP grading', 'Grade fundus pictures'),
 'lab': ('diagnostics-lab.html', 'Diagnostics Lab (all)', '11 test types: fields, OCT, FFA, ERG and more'),
 'opd': ('opd-simulator.html', 'OPD simulator', 'Slit lamp, fundus, squint, ptosis and more'),
 'slit': ('slit-lamp-examination-simulator.html', 'Slit-lamp simulator', '18 cases'),
 'fundus': ('fundus-examination-90d-20d-simulator.html', 'Fundus 90D/20D simulator', '18 cases'),
 'tml': ('three-mirror-goldmann-lens-simulator.html', 'Three-mirror lens simulator', 'Which mirror shows what: retina and angle'),
 'retino': ('retinoscopy-simulator-practice.html', 'Retinoscopy simulator', 'With, against and neutral'),
 'foci': ('focimeter-lensometer-simulator.html', 'Focimeter simulator', 'Read spectacle power'),
 'cover': ('cover-test-simulator.html', 'Cover test simulator', 'Phorias and tropias'),
 'subj': ('subjective-refraction-routine.html', 'Subjective refraction steps', 'Fog, JCC, balance, add'),
 'gat': ('goldmann-applanation-tonometry-simulator.html', 'Applanation tonometry simulator', 'Read the mires'),
 'rapd': ('rapd-swinging-flashlight-simulator.html', 'RAPD simulator', 'Swinging flashlight test'),
 'child': ('childrens-eye-examination-simulator.html', 'Children\'s eye exam simulator', 'Red reflex, fixation, ROP'),
 'dirop': ('direct-ophthalmoscopy-practice.html', 'Direct ophthalmoscopy practice', 'See the disc and macula'),
 'surg': ('surgery-simulator.html', 'Surgery simulator', '26 surgical steps, from rhexis to vitrectomy'),
 'laser': ('yag-capsulotomy-lpi-slt-laser-simulator.html', 'YAG, LPI and SLT laser simulator', 'Aim and dose'),
 'ivi': ('intravitreal-injection-simulator.html', 'Intravitreal injection simulator', 'Site, steps and safety'),
 'iolcalc': ('iol-power-calculator-srkt-holladay-hoffer-haigis.html', 'IOL power calculator', 'SRK/T, Holladay 1, Hoffer Q, Haigis'),
 'biotest': ('cataract-biometry-test.html', 'Biometry self-test', 'Test your IOL decisions'),
 'toric': ('toric-iol-rotation-calculator.html', 'Toric IOL rotation calculator', 'Re-rotate a toric lens'),
 'surprise': ('refractive-surprise-analyser-cataract-lasik-prk.html', 'Refractive surprise analyser', 'Why the refraction missed'),
 'ivs': ('iol-vision-simulator.html', 'IOL vision simulator', 'Show patients what each lens changes (patient page)'),
 'calcs': ('eye-calculators.html', 'All eye calculators', 'Doses, grading, staging and more'),
 'refcalc': ('refraction-calculators.html', 'Refraction calculators', 'Near add, AC/A, prism'),
 'mocks': ('mock-tests.html', 'Free mock tests', 'Timed, every option explained'),
 'osce': ('ophthalmology-osce-stations.html', 'OSCE stations', '87 stations, 348 questions'),
 'spot': ('spot-the-diagnosis.html', 'Spot the diagnosis', 'A new case every day'),
 'flash': ('flashcard-review.html', 'Flashcards', 'Spaced revision'),
 'neet': ('neet-pg-ophthalmology-mock-test.html', 'NEET-PG mock test', 'Ophthalmology questions'),
 'mbbsmock': ('mbbs-ophthalmology-mock-test-1.html', 'MBBS mock tests', 'University-style MCQs'),
 'spotters': ('mbbs-ophthalmology-spotters.html', 'MBBS spotters', 'Instruments and photos'),
 'mbbsosce': ('eye-osce-stations-medical-students.html', 'OSCE for medical students', 'History and examination stations'),
 'optmock': ('optometry-mock-test-nbeo-style.html', 'Optometry mock tests', 'NBEO, OCANZ, Gulf and India styles'),
 'techmock': ('ophthalmic-technician-mock-test.html', 'Technician mock tests', '5 timed mocks'),
 'techviva': ('ophthalmic-technician-viva-practical.html', 'Technician practical and viva', 'Vision, refraction, tonometry, biometry'),
 'print': ('clinic-print-tools.html', 'Clinic print tools', 'Consents, estimates, drop charts'),
}
for k, v in T.items(): assert os.path.exists(v[0]), v[0]
GROUPS = {  # audience -> list of (heading, [tool keys])
 'doc': [('Read tests', ['oct', 'fields', 'bio', 'topo', 'ffa', 'bscan', 'gonio', 'drgrade', 'lab']),
         ('Examine', ['opd', 'slit', 'fundus', 'tml', 'retino', 'gat', 'rapd']),
         ('Operate and treat', ['surg', 'laser', 'ivi']),
         ('Calculate the IOL', ['iolcalc', 'biotest', 'toric', 'surprise', 'calcs']),
         ('Test yourself', ['mocks', 'osce', 'spot', 'flash'])],
 'prac': [('Read tests', ['oct', 'fields', 'bio', 'topo', 'ffa', 'bscan', 'lab']),
          ('IOL and refraction', ['iolcalc', 'toric', 'surprise', 'biotest', 'ivs', 'calcs']),
          ('Hands-on refreshers', ['surg', 'laser', 'ivi', 'opd']),
          ('For your clinic', ['print', 'spot'])],
 'optom': [('Refraction', ['retino', 'subj', 'foci', 'cover', 'refcalc']),
           ('Examine and read tests', ['opd', 'slit', 'fundus', 'tml', 'gat', 'oct', 'fields', 'topo', 'lab']),
           ('Test yourself', ['optmock', 'mocks', 'spot', 'flash'])],
 'allied': [('Measure and examine', ['retino', 'foci', 'gat', 'opd', 'slit']),
            ('Read tests', ['oct', 'fields', 'bio', 'lab']),
            ('Test yourself', ['techmock', 'techviva', 'mocks', 'flash'])],
 'mbbs': [('Examine', ['dirop', 'rapd', 'child', 'opd']),
          ('Test yourself', ['mbbsmock', 'spotters', 'mbbsosce', 'neet', 'spot', 'flash'])],
}
SIDE = {'doc': ['lab', 'oct', 'fields', 'opd', 'surg', 'iolcalc', 'bio', 'retino'],
        'optom': ['retino', 'subj', 'foci', 'cover', 'opd', 'oct', 'fields', 'optmock'],
        'allied': ['retino', 'foci', 'gat', 'opd', 'oct', 'bio', 'techmock'],
        'mbbs': ['dirop', 'rapd', 'opd', 'spotters', 'mbbsmock', 'mbbsosce']}
ICON = {'lab': 'flask', 'oct': 'eye', 'octa': 'eye', 'fields': 'th', 'bio': 'calculator', 'opd': 'stethoscope', 'surg': 'user-md', 'iolcalc': 'calculator', 'retino': 'eye',
        'subj': 'list-ul', 'foci': 'search', 'cover': 'eye', 'optmock': 'pencil-square-o', 'gat': 'tint', 'techmock': 'pencil-square-o', 'dirop': 'search', 'rapd': 'bolt',
        'spotters': 'eye', 'mbbsmock': 'pencil-square-o', 'mbbsosce': 'user-md'}
def aud_group(a):
    if a in ('A', 'AT'): return 'allied'
    if a in ('T', 'PT', 'PTH'): return 'optom'
    if a == 'M': return 'mbbs'
    return 'doc'
def side_box(g, here):
    items = ''.join(f'\n    <li><a href="{T[k][0]}"><span class="fa fa-{ICON.get(k, "play-circle")}" aria-hidden="true"></span>{T[k][1]}</a></li>' for k in SIDE[g] if T[k][0] != here)
    return f'<div class="rs-box rs-practice">\n  <h6>Practise hands-on</h6>\n  <ul class="rs-list rs-ico">{items}\n  </ul>\n</div>\n'
SIDE_RX = re.compile(r'<div class="rs-box rs-practice">.*?</div>\n', re.S)
n = 0
for f in sorted(glob.glob('*.html')):
    t = open(f, encoding='utf-8').read()
    if '<aside class="rpc-side"' not in t: continue
    m = re.search(r'class="rpc-aud" data-aud="(\w+)"', t); g = aud_group(m.group(1) if m else 'P')
    box = side_box(g, f); o = t
    if 'rs-practice' in t: t = SIDE_RX.sub(lambda _: box, t, count=1)
    else:
        i = t.index('<aside class="rpc-side"'); j = t.find('<div class="rs-box rs-start">', i)
        if j < 0: continue
        k = t.index('</div>\n</div>\n', j) + len('</div>\n</div>\n'); t = t[:k] + box + t[k:]
    if t != o: open(f, 'w', encoding='utf-8').write(t); n += 1
print('sidebars', n)
# ---- hub sections
def section(g, tag='h3'):
    h = ('<h3 class="mt-4" style="color: var(--brand-accent);" id="practise">Practise hands-on</h3>' if tag == 'h3' else '<h2 class="grad-section" id="practise">Practise hands-on</h2>')
    h += '<p>Simulators, test-reading practice, calculators and mock tests chosen for you. All free and work on a phone.</p>'
    for head, keys in GROUPS[g]:
        h += f'<p class="mb-1 mt-3"><strong>{head}</strong></p><div class="dr-grid">' + ''.join(f'<a class="dr-tile" href="{T[k][0]}"><strong>{T[k][1]}</strong><span>{T[k][2]}</span></a>' for k in keys) + '</div>'
    return '<div class="practise-hub">' + h + '</div>\n'
HUB_RX = re.compile(r'<div class="practise-hub">.*?</div></div>\n', re.S)
HUBS = [('for-pg-residents.html', 'doc', '<h3 class="mt-4" style="color: var(--brand-accent);" id="start">', 'h3'),
        ('for-practising-ophthalmologists.html', 'prac', '<h3 class="mt-4" style="color: var(--brand-accent);" id="opd">', 'h3'),
        ('optometry.html', 'optom', '<h3 class="mt-4" style="color: var(--brand-accent);" id="careers">', 'h3'),
        ('allied-eye-care.html', 'allied', '<h2 class="grad-section">Choose your field', 'h2'),
        ('medical-students.html', 'mbbs', '<h3 class="mt-4" style="color: var(--brand-accent);" id="syllabus">', 'h3'),
        ('ophthalmology.html', 'doc', '<h2 class="mt-5">Content of The EYE', 'h3')]
for f, g, anchor, tag in HUBS:
    t = open(f, encoding='utf-8').read(); o = t; s = section(g, tag)
    if 'class="practise-hub"' in t: t = HUB_RX.sub(lambda _: s, t, count=1)
    else:
        assert anchor in t, (f, anchor); i = t.index(anchor); t = t[:i] + s + t[i:]
    if t != o: open(f, 'w', encoding='utf-8').write(t); print('hub', f)
