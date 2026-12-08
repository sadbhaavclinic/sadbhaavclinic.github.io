# Practical Eye Care: From Machine to Decision, books 2-5 (practitioner handbooks by Dr Dhaval Patel). Owner, 7 Dec 2026.
# No pages of their own and no footer links: boxes link straight to Amazon. Placed by chapter content on matching pages and tools.
#   Book 2 From Printout to Diagnosis (OCT)                 ASIN B0HMRSBGJV
#   Book 3 From Biometry to the Right IOL (biometry, IOL)    ASIN B0GX33VX5M
#   Book 4 From Grey Scale to Decision (visual fields)       ASIN B0HQYYPLZY
#   Book 5 From Corneal Map to Decision (topography)         ASIN B0HSP6FG1P
# Book 1 (From Autorefraction to Prescription) keeps its own page and marketing (arp_common.py).
# Idempotent: strips its own blocks (marked <!--/pec--> and <!--/pecs-->) and re-inserts them. Run after build_simhub.py.
import sys, os, re, json
from PIL import Image
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite')
SERIES = 'Practical Eye Care: From Machine to Decision'; MYB = 'mykindlebooks.html#practical-eye-care'
TAGS = [('www.amazon.in', 'dhavalb20-21', 'Amazon India'), ('www.amazon.com', 'dhavalb20-20', 'Amazon US'), ('www.amazon.co.uk', 'dhavalb2007-21', 'Amazon UK'),
        ('www.amazon.com.au', '', 'Amazon Australia'), ('www.amazon.ca', 'dhavalb200c-20', 'Amazon Canada')]
def url(host, asin, tag): return f'https://{host}/dp/{asin}' + (f'?tag={tag}' if tag else '')
def A(u, txt, cls): return f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored">{txt}</a>'
def btns(asin): return ''.join(A(url(h, asin, t), n, 'bp-btn' if i == 0 else 'bp-btn bp-ghost') for i, (h, t, n) in enumerate(TAGS)) + f'<a class="bp-btn bp-ghost" href="{MYB}">The whole series</a>'
BOOKS = {
 'oct': dict(asin='B0HMRSBGJV', n=2, slug='from-printout-to-diagnosis', src='printout', title='From Printout to Diagnosis', sub='A Practical Handbook of Optical Coherence Tomography', topic='OCT',
   blurb='How OCT works and when not to trust it, the normal scan and its numbers, and a step-by-step route from printout to decision: diabetic macular oedema, AMD and treat-and-extend, vein occlusion, CSC, glaucoma RNFL and ganglion cell maps, the optic nerve beyond glaucoma, OCT angiography, anterior segment OCT, progression, troubleshooting and checklists.',
   card='OCT from printout to decision: macula, glaucoma, OCTA, progression and artefacts'),
 'bio': dict(asin='B0GX33VX5M', n=3, slug='from-biometry-to-the-right-iol', src='biometry', title='From Biometry to the Right IOL', sub='A Practical Handbook of Biometry and IOL Planning', topic='biometry and IOL planning',
   blurb='How biometers work, normal and suspicious numbers, the sanity check before any calculation, choosing the target, formula and lens constant, reading the power table, choosing the type of IOL (toric, EDOF, multifocal, angle kappa), toric planning, special eyes, and preventing and managing refractive surprise.',
   card='From the biometry printout to the right lens: formulas, constants, toric planning and refractive surprise'),
 'vf': dict(asin='B0HQYYPLZY', n=4, slug='from-grey-scale-to-decision', src='greyscale', title='From Grey Scale to Decision', sub='A Practical Handbook of Visual Field Testing', topic='visual fields',
   blurb='How perimeters work, running a good test, reading every part of the printout (reliability, total and pattern deviation, global indices, why the grey scale misleads), glaucoma fields and staging, neuro-ophthalmic and retinal patterns, progression, special situations, troubleshooting and checklists.',
   card='Visual field printouts into decisions: reliability, glaucoma patterns, neuro fields and progression'),
 'topo': dict(asin='B0HSP6FG1P', n=5, slug='from-corneal-map-to-decision', src='cornealmap', title='From Corneal Map to Decision', sub='A Practical Handbook of Corneal Topography and Tomography', topic='corneal topography and tomography',
   blurb='How topographers and tomographers work, the normal cornea on the map, the four-map display and indices, keratoconus and ectasia (suspicion, staging, progression, cross-linking), refractive surgery screening, cataract and astigmatism, contact lenses, special situations, troubleshooting and checklists.',
   card='Corneal maps into decisions: keratoconus, refractive surgery screening, astigmatism and contact lenses'),
}
for k, b in BOOKS.items():
    b['thumb'] = f'images/{b["slug"]}-thumb.jpg'; b['cover'] = f'images/{b["slug"]}-cover.jpg'; b['amz'] = url('www.amazon.in', b['asin'], 'dhavalb20-21')
    src = Image.open(f'_dev/work/pec/{b["src"]}-cover-source.jpg').convert('RGB')
    if not os.path.exists(b['cover']): src.resize((600, 960), Image.LANCZOS).save(b['cover'], quality=86, optimize=True, progressive=True)
    if not os.path.exists(b['thumb']): src.resize((200, 320), Image.LANCZOS).save(b['thumb'], quality=86, optimize=True)

def promo(k, extra=''):
    b = BOOKS[k]
    return (f'<div class="book-promo pec-promo pec-{k}"{extra} style="margin-top:8px;"><div class="bp-covers"><a href="{b["amz"]}" target="_blank" rel="noopener sponsored"><img src="{b["thumb"]}" alt="{b["title"]}: {b["sub"]} book cover" width="74" height="118" loading="lazy"></a></div>'
            f'<div><h3>Reference handbook: {b["title"]}</h3><p>{b["sub"]}, by Dr Dhaval Patel. {b["blurb"]}</p>'
            f'<p style="font-size:13.5px;">Book {b["n"]} of <a href="{MYB}"><em>{SERIES}</em></a>, for ophthalmologists, optometrists, ophthalmic assistants and trainees. Kindle edition.</p>'
            f'<div class="bp-btns">{btns(b["asin"])}</div></div></div><!--/pec-->')
def series_box(extra='', head=None, intro=None, keys=('oct', 'bio', 'vf', 'topo')):
    covers = ''.join(f'<a href="{BOOKS[k]["amz"]}" target="_blank" rel="noopener sponsored"><img src="{BOOKS[k]["thumb"]}" alt="{BOOKS[k]["title"]} book cover" width="74" height="118" loading="lazy"></a>' for k in keys)
    lis = ''.join(f'<li><strong>{BOOKS[k]["title"]}</strong> ({BOOKS[k]["topic"]}): {A(BOOKS[k]["amz"], "Amazon India", "")} · {A(url("www.amazon.com", BOOKS[k]["asin"], "dhavalb20-20"), "US", "")} · {A(url("www.amazon.co.uk", BOOKS[k]["asin"], "dhavalb2007-21"), "UK", "")}</li>' for k in keys)
    head = head or f'{SERIES}: the reference handbooks'
    intro = intro or ('Practical handbooks by Dr Dhaval Patel for turning what the machine prints into a safe clinical decision: how each instrument works, the normal values, '
                      'a step-by-step reading routine, the common diseases, progression, troubleshooting and checklists. For ophthalmologists, optometrists, ophthalmic assistants and trainees. Kindle editions.')
    return (f'<div class="book-promo pec-promo pec-series"{extra} style="margin-top:8px;"><div class="bp-covers">{covers}</div><div><h3>{head}</h3><p>{intro}</p>'
            f'<ul style="font-size:14.5px;margin:6px 0 10px 18px;padding:0;">{lis}</ul><div class="bp-btns"><a class="bp-btn" href="{MYB}">The whole series</a></div></div></div><!--/pec-->')
def card(k):
    b = BOOKS[k]
    return (f'<a class="sidebar-okat sidebar-dec sidebar-pec sidebar-pec-{k}" href="{b["amz"]}" target="_blank" rel="noopener sponsored" aria-label="{b["title"]}, {b["sub"].lower()} by Dr Dhaval Patel">\n'
            f'  <div class="so-covers"><img src="{b["thumb"]}" alt="" width="200" height="320" loading="lazy"></div>\n'
            f'  <strong>New: {b["title"]}</strong>\n  <span>{b["card"]}.</span><br>\n  <em>See it on Amazon &rarr;</em>\n</a><!--/pecs-->\n')

T = {
 'oct': 'oct-practice-interpretation oct-angiography-practice-interpretation oct-disc-glaucoma-reference oct-interpretation-tips oct-macula-reference octreview retinal-layers-oct-made-easy dme-oct-biomarkers cscr amd anti-vegf-injection-planner ophthalmic-imaging-m5-oct-principles-technique-artefacts ophthalmic-imaging-m6-oct-interpretation-macula-glaucoma ophthalmic-imaging-m7-oct-angiography',
 'bio': 'biometry-checklist biometry-printout-practice-interpretation biometry-rules-of-thumb cataract-biometry-test iol-formula-comparison iol-power-calculator-srkt-holladay-hoffer-haigis iolcalculators iol-models-india-quick-reference personalised-iol-constant-optimisation-calculator post-refractive-iol-calculation paediatric-cataract-iol-power-calculation refractive-surprise-after-cataract-surgery refractive-surprise-analyser-cataract-lasik-prk refractive-surprise-iol-exchange-piggyback-calculator second-eye-iol-power-adjustment-calculator sia-toric-calculator sulcus-iol-power-adjustment toric-iol-alignment-simulator toric-iol-pearls toric-iol-rotation-calculator angle-kappa-alpha-multifocal-iol keratometry-in-every-patient iol-a-constant-reference ophthalmic-imaging-m9-ultrasound-biometry-topography-teleophthalmology',
 'vf': 'perimetry-interpretation-tips perimetry-practice-visual-field-interpretation perimetryalgorythms visual-field-reference visual-pathway-field-defects-made-easy glaucoma-staging-progression-calculator neuro-ophthalmology-bedside-examination-simulator',
 'topo': 'corneal-topography-practice-interpretation corneal-topography-tips keratoconus-progression-cross-linking-checker keratoconus topography-keratoconus-screening refractive-surgery-calculator refractive-surgery-residents lasik-prk-smile-silk-surgery-simulator rgp-contact-lens-fitting-simulator ophthalmic-imaging-m9-ultrasound-biometry-topography-teleophthalmology',
}
STRIP_W = re.compile(r'<div class="container pec-wrap">(.*?)</div><!--/pecw-->\n', re.S)
STRIP_P = re.compile(r'<div class="book-promo pec-promo.*?<!--/pec-->\n?', re.S)
STRIP_C = re.compile(r'<a class="sidebar-okat sidebar-dec sidebar-pec[^"]*" href="[^"]*"[^>]*>\n(?:(?!</a>).)*</a><!--/pecs-->\n', re.S)
CARD_RX = re.compile(r'<a class="sidebar-okat[^"]*" href="([^"]+)"[^>]*>.*?</a>\s*', re.S)
def insert_body(t, box):
    for mk in ['<div class="cite-box', '<div class="author-box']:
        i = t.find(mk)
        if i >= 0: return t[:i] + box + '\n' + t[i:]
    mk = '<div class="container"><p class="cr-reviewed">'
    i = t.find(mk)
    if i >= 0: return t[:i] + '<div class="container pec-wrap">' + box + '</div><!--/pecw-->\n' + t[i:]
    raise SystemExit('no anchor')
pages = {}
for k, fs in T.items():
    for f in fs.split():
        f += '.html'
        if not os.path.exists(f): print('MISSING', f); continue
        pages.setdefault(f, []).append(k)
changed = []
for f, ks in pages.items():
    t = open(f, encoding='utf-8').read(); o = t
    t = STRIP_W.sub(r'\1', t); t = STRIP_P.sub('', t); t = STRIP_C.sub('', t)
    t = insert_body(t, '\n'.join(promo(k) for k in ks))
    if 'theme-blog' in t and 'data-aud="A"' not in t:
        m = CARD_RX.search(t)
        if m: t = t[:m.start()] + card(ks[0]) + t[m.start():]
    if 'amazon-store.js' not in t: t = t.replace('</body>', '<script src="js/amazon-store.js?v=20261201" defer></script>\n</body>', 1)
    if t != o: open(f, 'w', encoding='utf-8').write(t); changed.append(f)
print('target pages', len(pages), 'changed', len(changed))

# hubs of tools: diagnostics lab and the simulators page (after "Read the investigations")
def put(f, fn):
    t = open(f, encoding='utf-8').read(); o = t; t = STRIP_P.sub('', t); t = fn(t)
    if 'amazon-store.js' not in t: t = t.replace('</body>', '<script src="js/amazon-store.js?v=20261201" defer></script>\n</body>', 1)
    if t != o: open(f, 'w', encoding='utf-8').write(t); print('updated', f)
put('diagnostics-lab.html', lambda t: insert_body(t, series_box(intro='Reference handbooks by Dr Dhaval Patel for four of the tests in this lab: OCT, biometry, visual fields and corneal topography. Each explains how the machine works, the normal values, a step-by-step reading routine, the common diseases and the pitfalls. Kindle editions.')))
def sims(t):
    i = t.index('<h2 id="iol" class="grad-section">')
    return t[:i] + series_box(head='Read more: the reference handbooks for these tests', intro='Practical handbooks by Dr Dhaval Patel for OCT, biometry and IOL planning, visual fields and corneal topography: from the printout to the decision. Kindle editions.') + '\n' + t[i:]
put('eye-simulators.html', sims)

# My Books: series box after book 1; books.json after book 1; author page list
def myb(t):
    i = t.index('<div class="book-promo arp-promo" id="from-autorefraction-to-prescription"'); i = t.index('</div></div></div>', i) + len('</div></div></div>')
    return t[:i] + series_box(extra=' id="practical-eye-care"', head=f'{SERIES}: books 2 to 5',
        intro='The rest of the series that starts with <a href="from-autorefraction-to-prescription.html">From Autorefraction to Prescription</a>: practical handbooks for turning OCT, biometry, visual field and corneal topography printouts into safe clinical decisions. For ophthalmologists, optometrists, ophthalmic assistants and trainees. Kindle editions.') + '\n' + t[i:]
put('mykindlebooks.html', myb)
t = open('dr-dhaval-patel.html', encoding='utf-8').read(); o = t
t = re.sub(r' ?<li class="pec-li">.*?</li>', '', t)
anchor = '(book 1 of <em>Practical Eye Care: From Machine to Decision</em>)</li>'
assert anchor in t
li = ''.join(f'<li class="pec-li"><strong>{BOOKS[k]["title"]}</strong>: {BOOKS[k]["sub"].lower().replace("a practical", "a practical", 1)} (book {BOOKS[k]["n"]}; {A(BOOKS[k]["amz"], "Amazon", "")})</li>' for k in BOOKS)
t = t.replace(anchor, anchor + ' ' + li, 1)
if t != o: open('dr-dhaval-patel.html', 'w', encoding='utf-8').write(t); print('author page')
p = 'book-carousel/books.json'; bj = json.load(open(p, encoding='utf-8'))
bj = [x for x in bj if not any(BOOKS[k]['asin'] in x['amazonUrl'] for k in BOOKS)]
i = next(n for n, x in enumerate(bj) if 'B0HL984HVR' in x['amazonUrl']) + 1
bj[i:i] = [{'title': BOOKS[k]['title'], 'subtitle': BOOKS[k]['sub'] + f' ({SERIES}, book {BOOKS[k]["n"]})', 'cover': BOOKS[k]['cover'], 'amazonUrl': BOOKS[k]['amz'],
            'category': 'Optometrists', 'featured': True} for k in BOOKS]
json.dump(bj, open(p, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('books.json', len(bj))
