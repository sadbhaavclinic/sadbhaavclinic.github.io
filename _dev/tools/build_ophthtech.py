import sys, re, json, html
sys.path.insert(0, '/home/claude/tools'); sys.path.insert(0, '/home/claude/tools/bk')
from ophthtech_common import *
from common import brit
site, mocks_json, landing_html = sys.argv[1:4]
B = 'https://www.sadbhaavclinic.com/'
def rd(f): return open(f'{site}/{f}', encoding='utf-8').read()
def make(tpl_file, new_file, new_title, new_desc, content, related, book_ld=None):
    t = rd(tpl_file)
    old_title = re.search(r'<title>(.*?) \| RPC Rounds</title>', t).group(1)
    old_desc = re.search(r'<meta name="description" content="([^"]*)"', t).group(1)
    def rep(a, b, mn=1):
        nonlocal t
        n = t.count(a); assert n >= mn, (new_file, a[:60], n); t = t.replace(a, b)
    rep(old_title, html.escape(new_title, quote=False), 3)
    rep(old_desc, html.escape(new_desc, quote=True), 2)
    rep(B + tpl_file, B + new_file, 2)
    t = t.replace('images/optom-decoded.jpg', 'images/ophthtech-decoded.jpg')
    t, n = re.subn(r'"dateModified": "[^"]*"', '"dateModified": "2026-11-30"', t); assert n == 1
    t, n = re.subn(r'"datePublished": "[^"]*"', '"datePublished": "2026-11-30"', t); assert n == 1
    if book_ld:
        t, n = re.subn(r'<script type="application/ld\+json">\s*\{\s*"@context": "https://schema.org",\s*"@type": "Book".*?</script>', lambda m: '<script type="application/ld+json">\n' + json.dumps(book_ld, indent=1, ensure_ascii=False) + '\n</script>', t, count=1, flags=re.S)
        if not n: t = t.replace('</head>', '<script type="application/ld+json">\n' + json.dumps(book_ld, indent=1, ensure_ascii=False) + '\n</script>\n</head>', 1)
    a = t.index('<p class="lead">'); b = t.index('<div class="cite-box"')
    t = t[:a] + content + '\n' + t[b:]
    rel = '<ul class="list-unstyled">\n' + '\n'.join(f'          <li><a href="{u}">{x}</a></li>' for u, x in related) + '\n  </ul>'
    t, n = re.subn(r'(<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*)<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + rel, t, count=1, flags=re.S); assert n == 1
    t = market_allied(t)
    left = [x for x in re.findall(r'optom-decoded[\w\-.]*', t) if x not in ('optom-decoded.html',)]
    assert 'OptomDecoded Free Sample' not in t and 'optom-decoded-s1' not in t, (new_file, left)
    open(f'{site}/{new_file}', 'w', encoding='utf-8').write(t); print('built', new_file)

book_ld = {"@context": "https://schema.org", "@type": "Book", "name": "OphthTech Decoded: Ophthalmic Technician, Assistant and Imaging",
 "alternateName": "3,140 Original MCQs, 78 OSCE Stations and 375 Viva Questions with Explanations for COA, COT, COMT, CRA and OCT-C",
 "author": {"@type": "Person", "name": "Dr Dhaval Patel", "url": B + "dr-dhaval-patel.html"},
 "bookFormat": "https://schema.org/EBook", "inLanguage": "en", "image": B + "images/ophthtech-decoded-cover.jpg",
 "url": AMZ_IN.split('?')[0], "identifier": {"@type": "PropertyValue", "propertyID": "ASIN", "value": ASIN}}
make('optom-decoded.html', 'ophthtech-decoded.html',
 'OphthTech Decoded: Ophthalmic Technician, Assistant and Imaging Exam Book with 3,140 MCQs, 78 OSCE Stations and 375 Viva Questions',
 'OphthTech Decoded by Dr Dhaval Patel: 3,140 original MCQs, 78 OSCE stations and 375 viva questions for COA, COT, COMT, CRA, OCT-C and technician exams in India and the Gulf. Try 4 free mocks.',
 open(landing_html, encoding='utf-8').read(),
 [('allied-eye-care.html', 'Allied Eye Care'), ('ophthalmic-technician-exams-india-world.html', 'Technician exams in India and worldwide'), ('ophthtech-decoded-sample-mock-test-1.html', 'OphthTech Decoded free sample mock 1'), ('mock-tests.html', 'All free mock tests')],
 book_ld=book_ld)

TOPIC = {
 'Anatomy and Physiology': 'ophthalmic-nursing-m1-anatomy-physiology-refraction.html', 'Ocular Anatomy for Imaging': 'ophthalmic-imaging-m1-anatomy-for-ophthalmic-imagers.html',
 'Visual Assessment': 'vision-acuity-explained.html', 'Supplemental Testing': 'colour-vision-testing-guide.html', 'Pupil Assessment': 'pupil-made-easy.html',
 'Ocular Motility Testing': 'ocular-motility-made-easy.html', 'Visual Field Testing': 'perimetry-interpretation-tips.html', 'Tonometry': 'tonometers-compared.html',
 'Refraction': 'subjective-refraction-routine.html', 'Optics and Refraction': 'subjective-refraction-routine.html', 'Refraction, Retinoscopy and Refinement': 'retinoscopy-simulator-practice.html',
 'Keratometry': 'keratometry-in-every-patient.html', 'Lensometry': 'dispensing-optician-m7-verification-focimetry-standards.html', 'Optics and Spectacles': 'spectacle-dispensing-reference.html',
 'Contact Lenses': 'contact-lens-materials-care.html', 'Biometry': 'biometry-checklist.html', 'Diagnostic Ultrasound': 'ophthalmic-imaging-m9-ultrasound-biometry-topography-teleophthalmology.html',
 'Pharmacology': 'ophthalmic-nursing-m5-ophthalmic-pharmacology.html', 'Pharmacology and Microbiology': 'ophthalmic-nursing-m5-ophthalmic-pharmacology.html', 'Imaging Pharmacology': 'ophthalmic-imaging-m8-fluorescein-icg-angiography.html',
 'Microbiology': 'eye-clinic-infection-control-sterilisation-checklist.html', 'Surgical Assisting': 'eye-ot-assistant-guide.html', 'Operation Theater and Sterilization': 'eye-ot-assistant-guide.html',
 'Instruments and Equipment': 'ophthalmic-instruments-atlas.html', 'Equipment Maintenance and Repair': 'eye-care-support-m8-equipment-care-daily-checks.html',
 'Eye Diseases and Emergencies': 'ophthalmic-nursing-m7-triage-eye-emergencies-trauma.html', 'General Medical Knowledge': 'ophthalmic-nursing-m4-systemic-disease-and-the-eye.html',
 'History and Documentation': 'eye-care-support-m5-terminology-scribing-emr.html', 'Ophthalmic Patient Services and Education': 'eye-care-support-m4-patient-counselling-costs-insurance.html',
 'Patient Management and Safety': 'ophthalmic-imaging-m10-data-management-safety-professional-practice.html', 'Medical Ethics, Legal and Regulatory Issues': 'eye-care-support-m10-ethics-law-quality-career.html',
 'Ethics, Records and First Aid': 'eye-care-support-m7-infection-control-waste-first-aid.html', 'Community Ophthalmology': 'eye-care-support-m3-outreach-camps-organisation.html',
 'Clinical Investigations': 'diagnostics-lab.html', 'Ophthalmic Imaging': 'ophthalmic-imaging-study-course.html', 'Fundus Photography': 'ophthalmic-imaging-m3-fundus-photography-widefield-autofluorescence.html',
 'Photography and Videography': 'ophthalmic-imaging-m4-anterior-segment-external-gonio-photography.html', 'General Photographic Principles': 'ophthalmic-imaging-m2-photography-optics-principles.html',
 'Fluorescein Angiography': 'ophthalmic-imaging-m8-fluorescein-icg-angiography.html', 'Indocyanine Green Angiography': 'ophthalmic-imaging-m8-fluorescein-icg-angiography.html',
 'Monochromatic Imaging and Autofluorescence': 'ophthalmic-imaging-m3-fundus-photography-widefield-autofluorescence.html',
 'OCT Hardware, Software and Acquisition': 'ophthalmic-imaging-m5-oct-principles-technique-artefacts.html', 'OCT Pathology and Analysis': 'ophthalmic-imaging-m6-oct-interpretation-macula-glaucoma.html',
 'Data and Image Management': 'ophthalmic-imaging-m10-data-management-safety-professional-practice.html'}
import os
for k, v in TOPIC.items(): assert os.path.exists(f'{site}/{v}'), v
M = json.load(open(mocks_json, encoding='utf-8'))
INFO = {1: ('COA format', 'Mock Exam 1 (COA format, 200 questions)', 45, list(range(1, 201, 4)), 'the assistant (COA) level, mixed across all content areas'),
        2: ('COT format', 'Mock Exam 2 (COT format, 200 questions)', 45, list(range(3, 201, 4)), 'the technician (COT) level, with more clinical scenarios, calculations and interpretation'),
        3: ('India and Gulf format', 'Mock Exam 3 (India and Gulf technician format, 100 questions)', 60, list(range(1, 101, 2)), 'the single-best-answer style of technician recruitment and licensing exams in India and the Gulf'),
        4: ('imaging (CRA/OCT-C style)', 'Mock Exam 4 (ophthalmic imaging, CRA and OCT-C style, 100 questions)', 60, list(range(1, 101, 2)), 'ophthalmic imaging: fundus photography, angiography, autofluorescence, OCT and OCT angiography')}
US2UK = [(r'\bcolor', 'colour'), (r'\bColor', 'Colour'), (r'\bgrayscale', 'greyscale'), (r'\bgray\b', 'grey'), (r'\bdecentered', 'decentred'), (r'\bcentered', 'centred'), (r'\bcentering', 'centring'), (r'\bcenters?\b', lambda m: m.group(0).replace('center', 'centre')), (r'\bCenter\b', 'Centre'),
 (r'\b(\d+(?:\.\d+)?) meter(s?)\b', r'\1 metre\2'), (r'\bcentimeter', 'centimetre'), (r'\bmillimeter', 'millimetre'), (r'\bpapilledema', 'papilloedema'), (r'\bedema', 'oedema'), (r'\bEdema', 'Oedema'),
 (r'\bhemorrhag', 'haemorrhag'), (r'\bHemorrhag', 'Haemorrhag'), (r'\banesthe', 'anaesthe'), (r'\bAnesthe', 'Anaesthe'), (r'\bpediatric', 'paediatric'), (r'\bPediatric', 'Paediatric'), (r'\bbehavior', 'behaviour'), (r'\bfavor', 'favour'), (r'\btumor', 'tumour'),
 (r'\blabeled', 'labelled'), (r'\blabeling', 'labelling'), (r'\btraveling', 'travelling'), (r'\banalyz', 'analys'), (r'\bfiber', 'fibre'), (r'\bliters?\b', lambda m: m.group(0).replace('liter', 'litre')), (r'\btheater', 'theatre'), (r'\bTheater', 'Theatre'), (r'\baging\b', 'ageing'),
 (r'\bmaneuver', 'manoeuvre'), (r'\b(?<!computer )(?<!software )programs\b', 'programmes'), (r'\bprogram\b(?= (?:for|of|in|to)\b)', 'programme'), (r'\bdefense', 'defence'), (r'\blicense\b', 'licence'), (r'\bcounseling', 'counselling'), (r'\bcounselor', 'counsellor'), (r'\bfulfill\b', 'fulfil'),
 (r'\bcatalog\b', 'catalogue'), (r'\bdialog\b', 'dialogue'), (r'\bmold', 'mould'), (r'\besophag', 'oesophag'), (r'\bestrogen', 'oestrogen'), (r'\bhematolog', 'haematolog'), (r'\bleukemia', 'leukaemia'), (r'\bischemi', 'ischaemi'), (r'\bIschemi', 'Ischaemi'), (r'\bhyperemia', 'hyperaemia'), (r'\banemia', 'anaemia'), (r'\bglycemi', 'glycaemi'), (r'\bGlycemi', 'Glycaemi'), (r'\bdiarrhea', 'diarrhoea'), (r'\bcesarean', 'caesarean')]
IZ_EX = {'capsize'}
def _iz(m):
    w = m.group(0)
    if len(m.group(1)) < 4 or w.lower() in IZ_EX or w in ('Organization', 'Organizations'): return w
    return m.group(1) + 'is' + m.group(2)
def B_(s):
    s = brit(s.replace('Operation Theater', 'Operating Theatre'))
    for a, b in US2UK: s = re.sub(a, b, s)
    return re.sub(r'\b([A-Za-z]+?)iz(e|es|ed|ing|ation|ations|er|ers)\b', _iz, s)
for n in (1, 2, 3, 4):
    short, src, mins, picks, what = INFO[n]
    qs = []
    for i in picks:
        q = M[str(n)][str(i)]; parts = q['tag'].split(' · '); top = parts[1] if len(parts) > 1 else 'General'
        link = TOPIC.get(top, 'ophthalmic-technician-curriculum.html')
        qs.append({"q": B_(q['q']), "o": [B_(x) for x in q['o']], "a": q['a'], "e": B_(q['e']), "p": "", "t": B_(top), "l": link, "lt": "Revise this topic", "w": B_(q['w'])})
    data = json.dumps({"id": f"ophthtech-decoded-s{n}", "title": f"OphthTech Decoded sample mock {n}: 50 questions", "minutes": mins, "scoring": "plain", "q": qs}, ensure_ascii=False).replace('</', '<\\/')
    others = ' · '.join(f'<a href="ophthtech-decoded-sample-mock-test-{m}.html">Sample mock {m} ({INFO[m][0]})</a>' for m in (1, 2, 3, 4) if m != n)
    content = (f'<p class="lead">A free 50-question mock taken from <a href="ophthtech-decoded.html">OphthTech Decoded: Ophthalmic Technician, Assistant and Imaging</a>, the certification exam question bank by Dr Dhaval Patel. It uses every {"fourth" if n < 3 else "second"} question of the book\'s {src}, so it is pitched at {what}.</p>\n'
     f'<ul><li><strong>Format:</strong> four options, single best answer, {mins} minutes (the same pace as the book\'s full mock).</li><li><strong>Results by topic,</strong> so you can see which chapters to revisit.</li><li><strong>After each answer:</strong> the explanation and why the other options are wrong, as in the book. The site shows British spelling; the book uses US spelling.</li></ul>\n'
     + PROMO + '\n<div id="mocktest"></div>\n<script type="application/json" id="mock-data">' + data + '</script>\n<script src="js/mocktest.js?v=20261106" defer></script>\n'
     '<h3 class="mt-4" style="color: var(--brand-accent);">After the test</h3><p>The full book has 2,540 topic questions in 15 chapters, 4 complete mock exams, 78 OSCE stations and 375 viva questions. See <a href="ophthtech-decoded.html">OphthTech Decoded</a>.</p>\n'
     f'<p>More OphthTech Decoded sample mocks: {others}. Other free technician mocks: <a href="ophthalmic-technician-mock-test.html">technician mock tests 1 to 5</a>, <a href="ophthalmic-imaging-mock-test.html">ophthalmic imaging mocks</a>, or <a href="mock-tests.html">all mock tests</a>.</p>\n'
     '<p style="font-size:13.5px;color:#4A5868;">Original questions written for revision. Not affiliated with IJCAHPO, the Ophthalmic Photographers\' Society, AIIMS, the NCAHP, the SCFHS or any other examining body.</p>\n')
    make('optom-decoded-sample-mock-test-1.html', f'ophthtech-decoded-sample-mock-test-{n}.html',
     f'OphthTech Decoded Free Sample Mock {n}: 50 Ophthalmic Technician MCQs ({short})',
     f'Free 50-question ophthalmic technician sample mock ({short}) from OphthTech Decoded: timed, with explanations, why-not lines and results by topic.',
     content,
     [('ophthtech-decoded.html', 'OphthTech Decoded: the book')] + [(f'ophthtech-decoded-sample-mock-test-{m}.html', f'OphthTech Decoded sample mock {m}') for m in (1, 2, 3, 4) if m != n] + [('allied-eye-care.html', 'Allied Eye Care')])
