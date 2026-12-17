#!/usr/bin/env python3
"""Search Console follow-up (queue entry 188), 9 Dec 2026.

Idempotent: run from the site root, `python3 -I _dev/tools/apply_search_ctr.py .`
A. New titles / meta descriptions on low-CTR pages (+ og/twitter/share/JSON-LD/search index).
   visualimpairment.html gets a doctor-focused H1 so it stops competing with the patient page.
B. Working LRI calculator on lricalculator.html (widget in _dev/work/ctr/lri_widget.html).
C. Full book box (5 stores; amazon-store.js adds the free-sample button) on resident pages
   that Google shows abroad, with a link to ophthalmology-books-outside-india.html.
D. iNotes 2027 preview before the old iNotes PDF downloads (inotes.html), clearer diagram alt text.
"""
import html, json, os, re, sys
from urllib.parse import quote

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(ROOT, '_dev', 'work', 'ctr')
MARK = 'ctr2612'

# page: (new title, new description or None)
META = {
 'vision-acuity-explained': ("6/60 Vision Means How Much Power? 6/18, 6/36 Chart | Sadbhaav",
   "6/60 means you read at 6 metres what a normal eye reads at 60 metres. See the rough glasses power for 6/9 to 6/60, and when it counts as low vision in India."),
 'visualimpairment': ("6/60 and 3/60: Legal Blindness Criteria (RPwD 2016, WHO, US) | RPC Rounds",
   "Is 6/60 blindness? Not since RPwD 2016: India now uses worse than 3/60 in the better eye. Category table with 20/XX, WHO ICD-11 and US cut-offs, for doctors."),
 'disability-certificate-eyes': ("Visual Disability Certificate in India: Percentage, UDID, How to Apply | Sadbhaav",
   "Who qualifies for a visual disability certificate under the RPwD Act 2016, how the percentage is worked out from both eyes, the UDID card, documents and how to apply."),
 'styegujarati': ("Anjani (આંજણી) in English: Stye, Home Care and Treatment | Sadbhaav",
   "આંજણી ને English માં Stye (Hordeolum) કહે છે. ગરમ શેક કેવી રીતે કરવો, કઈ દવા, અને ક્યારે ડોક્ટરને બતાવવું: ગુજરાતીમાં સરળ જવાબ."),
 'conjunctivitisgujarati': ("Conjunctivitis Meaning in Gujarati: આંખો આવવી, Symptoms, Home Care | Sadbhaav",
   "Conjunctivitis meaning in Gujarati: આંખો આવવી. લક્ષણો, ઘરમાં બીજાને ચેપ કેવી રીતે ન લાગે, કેટલા દિવસ ચાલે અને ક્યારે ડોક્ટરને બતાવવું: સરળ ગુજરાતીમાં."),
 'glaucomagujarati': ("Jamar in Eye (ઝામર) Meaning: Glaucoma Symptoms and Treatment | Sadbhaav",
   "Jamar (ઝામર) in English is glaucoma, a silent disease of the eye nerve that can take sight without pain. લક્ષણો, કોને જોખમ, તપાસ અને સારવાર ગુજરાતીમાં."),
 'cataractgujarati': ("Motiyo (મોતિયો) in English: Cataract Symptoms and Operation | Sadbhaav",
   "મોતિયો (Motiyo) in English is cataract. મોતિયા ના લક્ષણો, મોતિયો પાકે ત્યાં સુધી રાહ જોવી પડે કે નહીં, અને ઓપરેશન કેવી રીતે થાય: ગુજરાતીમાં સરળ સમજૂતી."),
 'floatersgujarati': ("Floaters Meaning in Gujarati: આંખ સામે કાળા ટપકાં, When to Worry | Sadbhaav", None),
 'retinallayers': ("Layers of Retina: All 10 in Order, With Diagram and Table | RPC Rounds",
   "The 10 layers of the retina in order, from the internal limiting membrane to the RPE, with a diagram, one table of which layer holds what, and flip cards to revise."),
 'gradings': ("Grading and Classification Systems in Ophthalmology: 77 Tables | RPC Rounds",
   "77 ophthalmology grading and classification systems in quick tables: Roper-Hall, Dua, ICDR, Keith-Wagener-Barker, Shaffer, ICROP3, LOCS III and more. Free for residents."),
 'chemicalinjury': ("Roper-Hall and Dua Classification of Chemical Eye Injury | RPC Rounds",
   "Roper-Hall grades I to IV and Dua grades I to VI side by side: limbal ischaemia in clock hours, conjunctival involvement, prognosis and first management of chemical injury."),
 'eyeinjection': ("Ciliary vs Conjunctival Injection: Difference Table | RPC Rounds",
   "Ciliary vs conjunctival injection in one table: colour, site, whether the vessels move, blanching with phenylephrine and causes, plus mixed injection and corneal vascularization."),
 'vision-standards-driving-jobs-india': ("Vision Standards in India: Railway, Defence and Driving Licence | RPC Rounds",
   "Medical vision standards in India for doctors: Indian Railways medical categories, where defence and aviation rules are set, and the driving licence Form 1A eye test."),
 'retinoscopy-tips': ("Retinoscopy: With vs Against Movement, Neutrality, Working Distance | RPC Rounds", None),
 'gonioscopy-grading': ("Gonioscopy Grading: Shaffer, Scheie, Spaeth and Van Herick Tables | RPC Rounds", None),
 'irisnodules': ("Iris Nodules: Koeppe vs Busacca, Lisch Nodules and Iris Spots | RPC Rounds", None),
 'iolcalculators': ("IOL Calculators Compared: Barrett Universal II, Kane, EVO, Toric | RPC Rounds", None),
 'pathognomonic': ("Pathognomonic Meaning and Pathognomonic Signs in Ophthalmology | RPC Rounds",
   "Pathognomonic means a sign so typical of one disease that finding it makes the diagnosis. Eye examples in tables, from Herbert pits to snowbanks, plus signs often wrongly called pathognomonic."),
 'lricalculator': ("LRI Calculator: Limbal Relaxing Incision Planner (NAPA Nomogram) | RPC Rounds",
   "Free LRI calculator: enter age, corneal cylinder, steep axis and pachymetry to get the paired arc length, where to place each incision and blade depth, with a drawing."),
}

H1 = {  # page: (old h1 text, new h1 text)
 'visualimpairment': ("What Does 6/60, 6/18 or 3/60 Vision Mean? Visual Impairment Categories Explained",
                      "Visual Impairment Categories: 6/60, 3/60 and Legal Blindness (RPwD 2016, WHO, US)"),
 'lricalculator': ("LRI Calculator: Nomograms for Limbal Relaxing Incisions",
                   "LRI Calculator: Limbal Relaxing Incision Planner and Nomograms"),
}

ALT = {
 'retinallayers': ('alt="Inside Retinal Layers"', 'alt="Layers of the retina diagram: the 10 retinal layers labelled in order, from the internal limiting membrane to the retinal pigment epithelium"'),
 'fundusdrawing': ('alt="Fundus Drawing"', 'alt="Fundus drawing colour coding chart: the colours used for each retinal finding in a fundus diagram"'),
}

BOOKS = {
 'B0HJ1Q47XS': ('Ophthalmology Explorer', 'oe2.jpg', 'A high-yield clinical reference for ophthalmology residents, fellows and board exams: the tables, classifications and gradings you need on the ward and in the exam hall.'),
 'B0HGLGNJ4N': ('Most Commons in Ophthalmology', 'mco.jpg', '5,001 "most common" facts in ophthalmology, the kind examiners love to ask, grouped by subspecialty for fast revision.'),
 'B0HJT7PGT4': ('iNotes 2027: Basic Science & Optics', 'inotesbasicscience.jpg', 'Ophthalmology postgraduate exam notes, third edition, fully revised for 2027: anatomy, physiology and optics in exam-ready form.'),
 'B0HJSZGK5Y': ('iNotes 2027: Cornea & Refractive', 'inotescornea.jpg', 'Ophthalmology postgraduate exam notes, third edition, fully revised for 2027: cornea, ocular surface and refractive surgery in exam-ready form.'),
 'B0HJT7FTPW': ('iNotes 2027: Glaucoma', 'inotesglaucoma.jpg', 'Ophthalmology postgraduate exam notes, third edition, fully revised for 2027: glaucoma in exam-ready form.'),
 'B072Q8TKCR': ('iNotes 2027: Retina', 'inotesretina.jpg', 'Ophthalmology postgraduate exam notes, third edition, fully revised for 2027: medical and surgical retina in exam-ready form.'),
 'B0HSP6FG1P': ('From Corneal Map to Decision', 'from-corneal-map-to-decision-thumb.jpg', 'A practical handbook of corneal topography and tomography: read the maps, spot the red flags, and decide on toric IOLs, LRIs and refractive surgery.'),
}
STORES = [('amazon.in', 'dhavalb20-21', 'Amazon India'), ('amazon.com', 'dhavalb20-20', 'Amazon US'),
          ('amazon.co.uk', 'dhavalb2007-21', 'Amazon UK'), ('amazon.com.au', '', 'Amazon Australia'),
          ('amazon.ca', 'dhavalb200c-20', 'Amazon Canada')]
# page: ASIN, or None to reuse the ASIN in the page's own small "rpc-cta" note
BOXES = {p: None for p in ['retinallayers', 'gradings', 'chemicalinjury', 'eyeinjection', 'pathognomonic',
                          'irisnodules', 'dendrites', 'gonioscopy-grading', 'visualimpairment', 'eales',
                          'optic-neuritis-vs-naion-vs-aaion']}
BOXES.update({'fundusdrawing': 'B072Q8TKCR', 'lricalculator': 'B0HSP6FG1P'})


def esc(s):
    return html.escape(s, quote=True)


def book_box(asin):
    t, cover, blurb = BOOKS[asin]
    btns = ''.join('<a class="bp-btn%s" href="https://www.%s/dp/%s%s" target="_blank" rel="noopener sponsored">%s</a>'
                   % ('' if i == 0 else ' bp-ghost', d, asin, ('?tag=' + tag) if tag else '', lab)
                   for i, (d, tag, lab) in enumerate(STORES))
    btns += '<a class="bp-btn bp-ghost" href="mykindlebooks.html">All my books</a>'
    return ('<div class="book-promo" data-src="%s"><div class="bp-covers"><a href="https://www.amazon.in/dp/%s?tag=dhavalb20-21" target="_blank" rel="noopener sponsored">'
            '<img src="images/%s" alt="%s book cover" width="74" height="96" loading="lazy"></a></div><div><h3>%s</h3><p>%s</p>'
            '<div class="bp-btns">%s</div><p style="margin:8px 0 0;font-size:14px">Reading outside India? '
            '<a href="ophthalmology-books-outside-india.html">Which Amazon store to use, and which book fits your exam</a>.</p></div></div>'
            % (MARK, asin, cover, esc(t), esc(t), esc(blurb), btns))


def sub_meta(s, page, title, desc):
    ot = re.search(r'<title>([^<]*)</title>', s).group(1)
    nt = esc(title)
    if ot != nt:
        ot_plain = html.unescape(ot)
        s = s.replace('<title>%s</title>' % ot, '<title>%s</title>' % nt)
        for attr in ('property="og:title"', 'name="twitter:title"'):
            s = s.replace('<meta %s content="%s">' % (attr, ot), '<meta %s content="%s">' % (attr, nt))
        s = s.replace('data-title="%s"' % ot, 'data-title="%s"' % nt)
        s = s.replace(quote(ot_plain, safe=''), quote(title, safe=''))
    if desc:
        m = re.search(r'<meta name="description" content="([^"]*)">', s)
        od = m.group(1)
        nd = esc(desc)
        if od != nd:
            for attr in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
                s = s.replace('<meta %s content="%s">' % (attr, od), '<meta %s content="%s">' % (attr, nd))
            od_plain = html.unescape(od)
            s = s.replace('"description": %s' % json.dumps(od_plain, ensure_ascii=False),
                          '"description": %s' % json.dumps(desc, ensure_ascii=False))
    return s


def main():
    changed = set()
    for page, (title, desc) in META.items():
        fn = os.path.join(ROOT, page + '.html')
        s = open(fn, encoding='utf-8').read(); o = s
        s = sub_meta(s, page, title, desc)
        if page in H1:
            old, new = H1[page]
            s = s.replace('icon-accent-orange">%s</h1>' % esc(old), 'icon-accent-orange">%s</h1>' % esc(new))
            s = s.replace('"headline": %s' % json.dumps(old), '"headline": %s' % json.dumps(new))
        if s != o:
            open(fn, 'w', encoding='utf-8').write(s); changed.add(page)

    # 6/60 pages: say plainly which page answers what
    pair = {
     'vision-acuity-explained': ('<h2', '<p class="ctr-pair" data-src="%s" style="font-size:14.5px;background:#f7fafd;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px">This page is for patients: what your number means and roughly what glasses power it suggests. Doctors looking for the legal blindness and low vision criteria (RPwD 2016, WHO, US) should see <a href="visualimpairment.html">visual impairment categories</a>; for the certificate itself see <a href="disability-certificate-eyes.html">how to get a visual disability certificate</a>.</p>\n' % MARK, 'How to read the fraction'),
     'visualimpairment': ('<h3', '<p class="ctr-pair" data-src="%s" style="font-size:14.5px;background:#f7fafd;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px">This page sets out the legal and WHO categories for doctors. For a plain-language answer to "what does 6/60 mean and how much glasses power is it", send patients to <a href="vision-acuity-explained.html">6/60 vision meaning and glasses power</a> (patient page).</p>\n' % MARK, 'Quick answer: what each value means'),
    }
    for page, (tag, para, anchor_text) in pair.items():
        fn = os.path.join(ROOT, page + '.html'); s = open(fn, encoding='utf-8').read()
        if 'class="ctr-pair"' in s:
            continue
        i = s.find(anchor_text); j = s.rfind(tag, 0, i)
        if i < 0 or j < 0:
            print('WARN pair anchor missing', page); continue
        s = s[:j] + para + s[j:]
        open(fn, 'w', encoding='utf-8').write(s); changed.add(page)

    # B. LRI calculator
    fn = os.path.join(ROOT, 'lricalculator.html'); s = open(fn, encoding='utf-8').read()
    if 'id="lri-calc"' not in s:
        w = open(os.path.join(WORK, 'lri_widget.html'), encoding='utf-8').read()
        i = s.find('What LRIs actually do'); j = s.rfind('<h3', 0, i)
        s = s[:j] + w + '\n' + s[j:]
        open(fn, 'w', encoding='utf-8').write(s); changed.add('lricalculator')

    # C. book boxes
    for page, asin in BOXES.items():
        fn = os.path.join(ROOT, page + '.html'); s = open(fn, encoding='utf-8').read()
        if 'class="book-promo" data-src="%s"' % MARK in s:
            continue
        m = re.search(r'<div class="rpc-cta" style="[^"]*">\s*<p[^>]*>.*?</p>\s*</div>', s, re.S)
        if m and 'amazon.' in m.group(0):
            a = asin or re.search(r'/dp/(B0[A-Z0-9]{8})', m.group(0)).group(1)
            s = s[:m.start()] + book_box(a) + s[m.end():]
        else:
            if not asin:
                print('WARN no cta', page); continue
            k = s.find('<div class="cite-box"')
            s = s[:k] + book_box(asin) + '\n' + s[k:]
            if 'js/amazon-store.js' not in s:
                ref = re.search(r'<script src="js/amazon-store\.js\?v=[^"]+" defer></script>',
                                open(os.path.join(ROOT, 'retinallayers.html'), encoding='utf-8').read()).group(0)
                s = s.replace('</body>', ref + '\n</body>', 1)
        open(fn, 'w', encoding='utf-8').write(s); changed.add(page)

    # D. iNotes 2027 preview before old downloads
    fn = os.path.join(ROOT, 'inotes.html'); s = open(fn, encoding='utf-8').read()
    if 'id="in27-gate"' not in s:
        g = open(os.path.join(WORK, 'inotes_gate.html'), encoding='utf-8').read()
        s = s.replace('</body>', g + '\n</body>', 1)
        open(fn, 'w', encoding='utf-8').write(s); changed.add('inotes')

    # D. diagram alt text
    for page, (old, new) in ALT.items():
        fn = os.path.join(ROOT, page + '.html'); s = open(fn, encoding='utf-8').read()
        if old in s:
            s = s.replace(old, new, 1); open(fn, 'w', encoding='utf-8').write(s); changed.add(page)

    # D. renamed / labelled diagram files (old files are kept in images/; nothing deleted)
    #    layers-of-retina-diagram.jpg is an ORIGINAL drawing (_dev/tools/draw_retina_layers.py);
    #    it replaces the textbook figure (Berne and Levy) everywhere it was shown.
    SWAP = {
     'fundusdrawing': [('<img src="images/fundusdrawing.jpg"', '<img src="images/fundus-drawing-colour-coding-chart.jpg" width="2000" height="2860"')],
     'retinallayers': [('<img src="images/retinallayers.jpeg"', '<img src="images/layers-of-retina-diagram.jpg" width="1600" height="2328"'),
                       ('alt="Layers of the retina diagram: the 10 retinal layers labelled in order, from the internal limiting membrane to the retinal pigment epithelium"',
                        'alt="Layers of the retina diagram: the 10 retinal layers in order from the vitreous to the choroid, with the mnemonic In New Generation It Is Only Over Eating Rice Pudding, blood supply, where each type of haemorrhage lies and OCT tips"'),
                       ('images/rpcrounds.jpeg', 'images/layers-of-retina-diagram.jpg'),
                       ('layers-of-retina-diagram.jpg" width="768" height="700"', 'layers-of-retina-diagram.jpg" width="1600" height="2328"')],
     'cornealdrawing': [('<img src="images/Corneal_Drawing_Chart.jpg" alt="Corneal drawing colour code chart with frontal and slit views"',
                         '<img src="images/corneal-drawing-colour-code-chart.jpg" width="2000" height="3306" alt="Corneal drawing colour code chart: the colour for each corneal finding (black, blue, brown, red, yellow, green) with an example frontal view and slit view of infective keratitis with hypopyon"'),
                        ('images/Corneal_Drawing_Chart.jpg', 'images/corneal-drawing-colour-code-chart.jpg')],
     'basicsciences': [("url('images/retinallayers.jpeg')", "url('images/layers-of-retina-diagram.jpg')")],
     'exclusive': [("url('images/retinallayers.jpeg')", "url('images/layers-of-retina-diagram.jpg')")],
     'downloads': [("url('images/fundusdrawing.jpg')", "url('images/fundus-drawing-colour-coding-chart.jpg')"),
                   ('images/Corneal_Drawing_Chart.jpg', 'images/corneal-drawing-colour-code-chart.jpg')],
    }
    for page, pairs in SWAP.items():
        fn = os.path.join(ROOT, page + '.html'); s = open(fn, encoding='utf-8').read(); o = s
        for old, new in pairs:
            s = s.replace(old, new)
        s = re.sub(r'\n?<p class="img-credit" data-src="ctr2612"[^\n]*</p>', '', s)
        if s != o:
            open(fn, 'w', encoding='utf-8').write(s); changed.add(page)

    # search index
    fn = os.path.join(ROOT, 'site-search', 'search-index.json')
    idx = json.load(open(fn, encoding='utf-8')); n = 0
    for e in idx:
        p = e.get('url', '')[:-5]
        if p in META:
            t, d = META[p]
            t = re.sub(r'\s*\|\s*(RPC Rounds|Sadbhaav)$', '', t)
            if e.get('title') != t: e['title'] = t; n += 1
            if d and e.get('desc') != d: e['desc'] = d; n += 1
    if n:
        txt = json.dumps(idx, ensure_ascii=False, indent=1)
        open(fn, 'w', encoding='utf-8').write(txt)
    print('pages changed:', len(changed), sorted(changed)); print('search index fields:', n)


if __name__ == '__main__':
    main()
