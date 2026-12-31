# 28 Dec 2026 (queue 240): FAICO Decoded: Cataract & Phaco Surgery (B0HY1WCV51) goes live; new book Paradoxes in Ophthalmology (B0HY1Z4VDJ).
# Run from the site root after build_paradoxes.py.  python3 -I add_two_books.py .
import json, re, sys, os, glob
os.chdir(sys.argv[1])
CA, PA = 'B0HY1WCV51', 'B0HY1Z4VDJ'

def rd(f): return open(f, encoding='utf-8').read()
def wr(f, s): open(f, 'w', encoding='utf-8').write(s)
def ed(f, pairs):
    s = rd(f)
    for a, b in pairs:
        n = s.count(a)
        assert n == 1, (f, n, a[:90])
        s = s.replace(a, b)
    wr(f, s)

def stores(asin, first_class='bp-btn'):
    L = [('in', 'dhavalb20-21', 'Amazon India'), ('com', 'dhavalb20-20', 'Amazon US'), ('co.uk', 'dhavalb2007-21', 'Amazon UK'),
         ('ca', 'dhavalb200c-20', 'Amazon Canada'), ('com.au', '', 'Amazon Australia')]
    out = []
    for i, (h, t, n) in enumerate(L):
        cls = first_class if i == 0 else 'bp-btn bp-ghost'
        out.append(f'<a class="{cls}" href="https://www.amazon.{h}/dp/{asin}{"?tag=" + t if t else ""}" target="_blank" rel="noopener sponsored">{n}</a>')
    return ''.join(out)

def sameas(a): return ["https://www.amazon.%s/dp/%s" % (h, a) for h in ('com', 'co.uk', 'ca', 'com.au', 'in')]

# ---------- 1. FAICO page: cataract card goes live, Book JSON-LD ----------
f = 'faico-decoded-books.html'
ed(f, [
    ('<div class="fd-btns"><a class="fd-btn fd-try" href="#mock-test" data-mock="cataract">Take the free mock test</a><span class="fd-status" data-asin="">Kindle edition: Amazon link will be added here on release</span></div>',
     '<p class="fd-live"><span class="fd-new">Now on Kindle</span></p><div class="bp-btns fd-buy">' + stores(CA) + '</div>\n<div class="fd-btns"><a class="fd-btn fd-try" href="#mock-test" data-mock="cataract">Take the free mock test</a></div>'),
    ('<p>Below are all ten books, then a free 50-question mock test from each one.</p>',
     '<p>Below are all ten books, then a free 50-question mock test from each one. <strong><a href="#book-cataract">Cataract &amp; Phaco Surgery</a> is now on Kindle</strong>; the other nine get their Amazon links here as they are released.</p>'),
    ('#mock-test{scroll-margin-top:90px}',
     '#mock-test{scroll-margin-top:90px}\n.fd-live{margin:0 0 4px}.fd-new{display:inline-block;background:#FFB300;color:#1b1b1b;font-weight:700;font-size:12.5px;border-radius:4px;padding:2px 8px}\n.fd-buy{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.fd-buy .bp-btn{display:inline-block;background:#3FC1B0;color:#06231f!important;font-weight:600;border-radius:6px;padding:7px 14px;font-size:14px;text-decoration:none!important}.fd-buy .bp-btn.bp-ghost{background:#fff;border:1px solid #3FC1B0;color:#0e6b5f!important}'),
])
s = rd(f)
book = {"@context": "https://schema.org", "@type": "Book", "name": "FAICO Decoded: Cataract & Phaco Surgery",
        "alternateName": "2,425 Original MCQs, 60 OSCE Stations and 414 Viva Questions with Explanations",
        "description": "FAICO Decoded: Cataract & Phaco Surgery by Dr Dhaval Patel: 2,425 original MCQs (1,795 topic questions in 13 chapters and 6 mock tests of 105), 60 OSCE stations and 414 viva questions for FAICO preparation.",
        "isPartOf": {"@type": "BookSeries", "name": "FAICO Decoded"}, "position": 2,
        "author": {"@type": "Person", "name": "Dr Dhaval Patel", "url": "https://www.sadbhaavclinic.com/dr-dhaval-patel.html"},
        "bookFormat": "https://schema.org/EBook", "inLanguage": "en",
        "image": "https://www.sadbhaavclinic.com/images/faico-decoded-cataract.jpg",
        "url": "https://www.sadbhaavclinic.com/faico-decoded-books.html",
        "identifier": {"@type": "PropertyValue", "propertyID": "ASIN", "value": CA}, "sameAs": sameas(CA)}
assert '"@type": "Book"' not in s
s = s.replace('</head>', '<script type="application/ld+json">\n' + json.dumps(book, indent=1, ensure_ascii=False) + '\n</script>\n</head>', 1)
wr(f, s)

# ---------- 2. FAICO boxes on decoded-series and mykindlebooks ----------
for f in ['decoded-series-ophthalmology-exam-books.html', 'mykindlebooks.html']:
    s = rd(f)
    a = 'Try a free 50-question mock test from each book.</p>'
    assert s.count(a) == 1, f
    s = s.replace(a, a + '<p style="font-size:14px;margin-bottom:6px"><strong>Now on Kindle: FAICO Decoded: Cataract &amp; Phaco Surgery</strong> (2,425 MCQs, 60 OSCE stations, 414 viva questions)</p><div class="bp-btns" style="margin-bottom:8px">' + stores(CA) + '</div>')
    wr(f, s)
ed('decoded-series-ophthalmology-exam-books.html', [
    ('<tr><td><a href="faico-decoded-books.html">FAICO Decoded (10 subspecialty books, with OSCE stations and viva questions)</a></td>',
     '<tr><td><a href="faico-decoded-books.html">FAICO Decoded (10 subspecialty books, with OSCE stations and viva questions)</a><br><span style="font-size:13px">Now on Kindle: <a href="https://www.amazon.in/dp/' + CA + '?tag=dhavalb20-21" target="_blank" rel="noopener sponsored">Cataract &amp; Phaco Surgery</a></span></td>')])

# ---------- 3. lens hub: FAICO cataract box ----------
ed('lens.html', [('<!--/hub-start-->', '<!--/hub-start--><div class="book-promo" id="faico-cataract" style="margin:14px 0"><div class="bp-covers"><a href="faico-decoded-books.html#book-cataract"><img src="images/faico-decoded-cataract.jpg" alt="FAICO Decoded: Cataract and Phaco Surgery cover" width="74" height="118" loading="lazy"></a></div><div><h3>Preparing for FAICO in cataract? FAICO Decoded: Cataract &amp; Phaco Surgery</h3><p>2,425 original MCQs, 60 OSCE stations and 414 viva questions on biometry, IOLs, phaco, MSICS, difficult cases, complications and paediatric cataract, every option explained.</p><div class="bp-btns">' + stores(CA) + '</div><p style="font-size:14px;margin:6px 0 0"><a href="faico-decoded-books.html#mock-cataract">Free 50-question cataract mock test</a></p></div></div>')])

# ---------- 4. book chooser: FAICO card + table row; Paradoxes in the viva card ----------
f = 'which-exam-book-chooser.html'
ed(f, [
    ('<button type="button" class="bp-btn bc-pick" data-i="2" style="margin:3px">ICO examinations (FICO)</button>',
     '<button type="button" class="bp-btn bc-pick" data-i="11" style="margin:3px">FAICO subspecialty fellowship (India)</button><button type="button" class="bp-btn bc-pick" data-i="2" style="margin:3px">ICO examinations (FICO)</button>'),
    ('<div class="bc-card" data-i="2" style="display:none;',
     '<div class="bc-card" data-i="11" style="display:none;border:1px solid #d6e0ea;border-left:4px solid var(--brand-accent);border-radius:6px;padding:14px 18px;margin:12px 0"><p class="mb-1" style="font-size:13px;color:#6b7785">FAICO subspecialty fellowship · India</p><p class="mb-2" style="font-size:18px"><strong><a href="faico-decoded-books.html">FAICO Decoded (10 subspecialty books)</a></strong></p><p class="mb-2">Original MCQs, OSCE stations and viva questions for all three stages of the FAICO examination, one book per subspecialty. Cataract &amp; Phaco Surgery (2,425 MCQs, 60 OSCE stations, 414 viva questions) is on Kindle now.</p><p class="mb-2"><strong>Buy:</strong> <a href="https://www.amazon.in/dp/' + CA + '?tag=dhavalb20-21" target="_blank" rel="noopener sponsored">Cataract &amp; Phaco Surgery on Amazon India</a> · <a href="faico-decoded-books.html">all 10 books</a></p><p class="mb-0"><strong>Free on this site first:</strong> <a href="faico-decoded-books.html#mock-test">a 50-question mock test from each book</a>.</p></div><div class="bc-card" data-i="2" style="display:none;'),
    ('<tr><td>ICO examinations (FICO)</td>',
     '<tr><td>FAICO subspecialty fellowship (India)</td><td><a href="faico-decoded-books.html">FAICO Decoded (10 subspecialty books)</a></td><td><a href="faico-decoded-books.html#mock-test">a 50-question mock test from each book</a></td></tr><tr><td>ICO examinations (FICO)</td>'),
    ('<p class="mb-2" style="font-size:18px"><strong><a href="mykindlebooks.html#ophthalmology-books">Most Commons in Ophthalmology and Ophthalmonics</a></strong></p><p class="mb-2">Quick facts and mnemonics for the final days before an exam or viva.</p>',
     '<p class="mb-2" style="font-size:18px"><strong><a href="mykindlebooks.html#ophthalmology-books">Most Commons in Ophthalmology and Ophthalmonics</a></strong></p><p class="mb-2">Quick facts and mnemonics for the final days before an exam or viva.</p><p class="mb-2">For the viva itself: <a href="paradoxes-in-ophthalmology.html"><strong>Paradoxes in Ophthalmology</strong></a>, 150 findings that seem wrong, each with the mechanism, the trap and a viva question (<a href="https://www.amazon.in/dp/' + PA + '?tag=dhavalb20-21" target="_blank" rel="noopener sponsored">Amazon India</a>).</p>'),
    ('<td><a href="mykindlebooks.html#ophthalmology-books">Most Commons in Ophthalmology and Ophthalmonics</a></td>',
     '<td><a href="mykindlebooks.html#ophthalmology-books">Most Commons in Ophthalmology and Ophthalmonics</a>; <a href="paradoxes-in-ophthalmology.html">Paradoxes in Ophthalmology</a> for the viva</td>'),
])
# keep the generator in step
f = '_dev/tools/build_chooser.py'
if os.path.exists(f):
    s = rd(f)
    s = s.replace("('Last-week revision and viva','Any exam','Most Commons in Ophthalmology and Ophthalmonics',",
                  "# 28 Dec 2026: the FAICO card (data-i 11) and the Paradoxes line in the viva card were added by hand in the page (_dev/work/books-2026-12-28/add_two_books.py).\n('Last-week revision and viva','Any exam','Most Commons in Ophthalmology and Ophthalmonics',", 1)
    wr(f, s)

# ---------- 5. Learn ophthalmology differently: fifth book ----------
f = 'learn-ophthalmology-differently-books.html'
s = rd(f)
st = 'display:inline-block;margin:3px 4px 3px 0;background:#3FC1B0;color:#06231f;font-weight:600;border-radius:6px;padding:7px 14px;font-size:14px;text-decoration:none'
amz = '<div class="amz-stores">' + ''.join(f'<a class="bp-btn" href="https://www.amazon.{h}/dp/{PA}{"?tag=" + t if t else ""}" target="_blank" rel="noopener sponsored" style="{st}">{n}</a>' for h, t, n in [('in', 'dhavalb20-21', 'Amazon India'), ('com', 'dhavalb20-20', 'Amazon US'), ('co.uk', 'dhavalb2007-21', 'Amazon UK'), ('ca', 'dhavalb200c-20', 'Amazon Canada'), ('com.au', '', 'Amazon Australia')]) + '</div>'
card = ('<div style="display:flex;flex-wrap:wrap;gap:18px;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin:14px 0;background:#fff"><a href="paradoxes-in-ophthalmology.html" style="flex:0 0 auto"><img src="images/paradoxes-in-ophthalmology-cover.jpg" alt="Paradoxes in Ophthalmology by Dr Dhaval Patel, book cover" width="600" height="960" loading="lazy" style="width:140px;height:auto;border-radius:5px;box-shadow:0 4px 12px rgba(0,0,0,.15)"></a><div style="flex:1 1 280px"><h3 class="mt-0"><a href="paradoxes-in-ophthalmology.html">Paradoxes in Ophthalmology</a></h3><p class="mb-1" style="color:#6b7785">150 concepts that seem wrong until you understand them</p><p>Findings that refuse to make sense, from optics to the orbit, each explained in five steps: the paradox, why it happens, what it changes in practice, the trap and a viva question.</p><p class="mb-2"><strong>Best for:</strong> vivas, teaching rounds and understanding the reason behind a rule. 9 chapters, 36 diagrams, 236 references.</p><p class="mb-2"><a href="paradoxes-in-ophthalmology.html" style="display:inline-block;border:1px solid #1D4E89;color:#1D4E89;border-radius:6px;padding:6px 14px;font-weight:600;text-decoration:none">About the book</a></p>' + amz + '</div></div>\n')
a = '<div style="display:flex;flex-wrap:wrap;gap:18px;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin:14px 0;background:#fff"><a href="ophthal-gita.html"'
assert s.count(a) == 1
s = s.replace(a, card + a)
for x, y in [
    ('(4 Books with Free Samples)', '(5 Books with Free Samples)'),
    ('Four books by Dr Dhaval Patel that teach ophthalmology reasoning in new ways: Sherlock’s Eye Clinic, The Eye Court, OphthalMIND and Ophthal GITA.',
     'Five books by Dr Dhaval Patel that teach ophthalmology reasoning in new ways: Sherlock’s Eye Clinic, The Eye Court, OphthalMIND, Paradoxes in Ophthalmology and Ophthal GITA.'),
    ('"name": "Learn ophthalmology differently: four books by Dr Dhaval Patel"', '"name": "Learn ophthalmology differently: five books by Dr Dhaval Patel"'),
    ('These four books by Dr Dhaval Patel ask you to <strong>arrive</strong> at it: as a detective, as a judge, as a quizzer or as a reciter of verse. Same ophthalmology, four different doors into it.',
     'These five books by Dr Dhaval Patel ask you to <strong>arrive</strong> at it: as a detective, as a judge, as a quizzer, as someone untangling a paradox or as a reciter of verse. Same ophthalmology, five different doors into it.'),
    ('<h2 id="the-books" class="grad-section">The four books</h2>', '<h2 id="the-books" class="grad-section">The five books</h2>'),
    ('<tr><td>Remember songs and rhymes long after prose</td>',
     '<tr><td>Want the mechanism behind a rule, and the viva question it leads to</td><td><a href="paradoxes-in-ophthalmology.html">Paradoxes in Ophthalmology</a></td><td>150 findings that seem wrong, each with the trap and a viva answer</td></tr><tr><td>Remember songs and rhymes long after prose</td>'),
]:
    n = s.count(x); assert n >= 1, x[:60]; s = s.replace(x, y)
# ItemList: add Paradoxes as position 4, GITA becomes 5
m = re.search(r'<script type="application/ld\+json">(\s*\{\s*"@context": "https://schema.org",\s*"@type": "ItemList".*?)</script>', s, re.S)
d = json.loads(m.group(1))
d['itemListElement'].insert(3, {"@type": "ListItem", "position": 4, "url": "https://www.sadbhaavclinic.com/paradoxes-in-ophthalmology.html", "name": "Paradoxes in Ophthalmology"})
for i, it in enumerate(d['itemListElement'], 1): it['position'] = i
s = s[:m.start(1)] + '\n' + json.dumps(d, indent=1, ensure_ascii=False) + '\n' + s[m.end(1):]
wr(f, s)

# ---------- 6. mykindlebooks: learn-differently box ----------
ed('mykindlebooks.html', [
    ('<a href="ophthal-gita.html"><img src="images/ophthal-gita-thumb.jpg" alt="Ophthal GITA cover" width="74" height="118" loading="lazy"></a></div><div><h2 style="font-size:1.4rem;">New: learn ophthalmology differently</h2><p>Four books that make you <strong style="color:#fff;">arrive</strong> at the answer: as a detective, a judge, a quizzer or a reciter of verse.</p>',
     '<a href="paradoxes-in-ophthalmology.html"><img src="images/paradoxes-in-ophthalmology-thumb.jpg" alt="Paradoxes in Ophthalmology cover" width="74" height="118" loading="lazy"></a><a href="ophthal-gita.html"><img src="images/ophthal-gita-thumb.jpg" alt="Ophthal GITA cover" width="74" height="118" loading="lazy"></a></div><div><h2 style="font-size:1.4rem;">New: learn ophthalmology differently</h2><p>Five books that make you <strong style="color:#fff;">arrive</strong> at the answer: as a detective, a judge, a quizzer, a paradox-solver or a reciter of verse.</p>'),
    ('<a href="ophthalmind.html" style="color:#fff;text-decoration:underline"><strong>OphthalMIND</strong></a>: 1,188 puzzles</li>',
     '<a href="ophthalmind.html" style="color:#fff;text-decoration:underline"><strong>OphthalMIND</strong></a>: 1,188 puzzles</li><li><a href="paradoxes-in-ophthalmology.html" style="color:#fff;text-decoration:underline"><strong>Paradoxes in Ophthalmology</strong></a>: 150 concepts that seem wrong <span style="background:#FFB300;color:#1b1b1b;font-weight:700;font-size:12px;border-radius:4px;padding:1px 6px">New</span></li>'),
    ('>Compare the four</a>', '>Compare the five</a>'),
])

# ---------- 7. readers abroad: clinical reasoning section ----------
f = 'ophthalmology-books-outside-india.html'
s = rd(f)
a = '<h2 id="clinical-reasoning" class="grad-section">For every country: clinical reasoning and oral exams</h2>'
i = s.index(a); j = s.index('<div class="book-promo">', i)
promo = ('<div class="book-promo"><div class="bp-covers"><a href="paradoxes-in-ophthalmology.html"><img src="images/paradoxes-in-ophthalmology-thumb.jpg" alt="Paradoxes in Ophthalmology book cover" width="74" height="118" loading="lazy"></a></div><div><h3><a href="paradoxes-in-ophthalmology.html">Paradoxes in Ophthalmology</a></h3><p>150 findings that seem wrong until you understand them, each with the mechanism, the trap and a viva question. Good preparation for the FRCOphth Part 2 oral, FICO and board orals.</p><div class="bp-btns">'
         + ''.join(f'<a class="{"bp-btn" if k == 0 else "bp-btn bp-ghost"}" href="https://www.amazon.{h}/dp/{PA}{"?tag=" + t if t else ""}" target="_blank" rel="noopener sponsored">{n}</a>' for k, (h, t, n) in enumerate([('com', 'dhavalb20-20', 'Amazon US'), ('co.uk', 'dhavalb2007-21', 'Amazon UK'), ('ca', 'dhavalb200c-20', 'Amazon Canada'), ('com.au', '', 'Amazon Australia'), ('in', 'dhavalb20-21', 'Amazon India')]))
         + '</div></div></div>\n')
s = s[:j] + promo + s[j:]
wr(f, s)

# ---------- 8. viva hot seat: one pointer ----------
ed('viva-hot-seat.html', [('see the <a href="ophthalmology-osce-stations.html">ophthalmology OSCE stations</a>.</p>',
    'see the <a href="ophthalmology-osce-stations.html">ophthalmology OSCE stations</a>. For the "why" questions examiners love, see <a href="paradoxes-in-ophthalmology.html">Paradoxes in Ophthalmology</a> (book).</p>')])

# ---------- 9. book carousel ----------
f = 'book-carousel/books.json'
L = json.load(open(f, encoding='utf-8'))
raw = rd(f)
assert not any(CA in b['amazonUrl'] or PA in b['amazonUrl'] for b in L)
i = next(k for k, b in enumerate(L) if b['title'] == 'FICO Decoded')
L.insert(i + 1, {"title": "FAICO Decoded: Cataract & Phaco Surgery", "subtitle": "2,425 original MCQs, 60 OSCE stations and 414 viva questions for FAICO", "cover": "images/faico-decoded-cataract.jpg", "amazonUrl": "https://www.amazon.in/dp/%s?tag=dhavalb20-21" % CA, "category": "Ophthalmology Students", "featured": True})
i = next(k for k, b in enumerate(L) if b['title'] == 'OphthalMIND')
L.insert(i + 1, {"title": "Paradoxes in Ophthalmology", "subtitle": "150 concepts that seem wrong until you understand them", "cover": "images/paradoxes-in-ophthalmology-cover.jpg", "amazonUrl": "https://www.amazon.in/dp/%s?tag=dhavalb20-21" % PA, "category": "Ophthalmology Students", "featured": True})
ind = 2 if raw.startswith('[\n  {') else (1 if raw.startswith('[\n {') else None)
wr(f, json.dumps(L, ensure_ascii=False, indent=ind) + ('\n' if raw.endswith('\n') else ''))

# ---------- 10. sitewide sidebar box: four -> five books ----------
n = 0
OLDA = 'aria-label="Four books that teach ophthalmology differently, by Dr Dhaval Patel"'
for f in glob.glob('*.html'):
    s = rd(f)
    if OLDA not in s: continue
    t = s.replace(OLDA, 'aria-label="Five books that teach ophthalmology differently, by Dr Dhaval Patel"')
    t = t.replace('<span>Detective cases, courtroom trials, 1,188 puzzles and ophthalmology in verse. Free samples inside.</span><br> <em>See the four books &rarr;</em>',
                  '<span>Detective cases, courtroom trials, 1,188 puzzles, 150 paradoxes and ophthalmology in verse. Free samples inside.</span><br> <em>See the five books &rarr;</em>')
    if t != s: wr(f, t); n += 1
print('sidebar pages', n)
for f in ['_dev/tools/bk/promote.py']:
    if os.path.exists(f):
        s = rd(f)
        s2 = s.replace('Four books that teach ophthalmology differently', 'Five books that teach ophthalmology differently').replace('1,188 puzzles and ophthalmology in verse', '1,188 puzzles, 150 paradoxes and ophthalmology in verse').replace('See the four books', 'See the five books')
        if s2 != s: wr(f, s2); print('updated', f)

# ---------- 11. sitemap and search ----------
f = 'sitemap.xml'; s = rd(f)
assert 'paradoxes-in-ophthalmology.html' not in s
s = s.replace('</urlset>', '  <url>\n    <loc>https://www.sadbhaavclinic.com/paradoxes-in-ophthalmology.html</loc>\n    <lastmod>2026-12-28</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>')
for p in ['faico-decoded-books.html', 'learn-ophthalmology-differently-books.html', 'which-exam-book-chooser.html', 'mykindlebooks.html', 'lens.html']:
    s = re.sub(r'(<loc>https://www\.sadbhaavclinic\.com/' + re.escape(p) + r'</loc>\s*<lastmod>)[^<]*', r'\g<1>2026-12-28', s)
wr(f, s)
f = 'site-search/search-index.json'; raw = rd(f); d = json.loads(raw)
for e in d:
    if e['url'] == 'learn-ophthalmology-differently-books.html':
        e['title'] = e['title'].replace('(4 Books', '(5 Books'); e['desc'] = e['desc'].replace('Four books', 'Five books').replace('OphthalMIND and Ophthal GITA', 'OphthalMIND, Paradoxes in Ophthalmology and Ophthal GITA')
d.append({"title": "Paradoxes in Ophthalmology: 150 Concepts That Seem Wrong Until You Understand Them", "url": "paradoxes-in-ophthalmology.html",
          "desc": "Book by Dr Dhaval Patel: 150 ophthalmology findings that seem wrong, each with the mechanism, what it changes in practice, the trap and a viva question."})
ind = 1 if raw.startswith('[\n {') else None
wr(f, json.dumps(d, ensure_ascii=False, indent=ind) + ('\n' if raw.endswith('\n') else ''))
print('done')
# (applied after the first run) let the five covers wrap on phones
s = rd('mykindlebooks.html')
s = s.replace('<div class="book-promo" id="learn-differently" style="margin-top:8px;"><div class="bp-covers">', '<div class="book-promo" id="learn-differently" style="margin-top:8px;"><div class="bp-covers" style="flex-wrap:wrap;max-width:100%">')
wr('mykindlebooks.html', s)

# lens.html now has Amazon links, so it loads amazon-store.js
s = rd('lens.html')
if 'amazon-store.js' not in s: s = s.replace('<script src="js/site-extras.js?v=20261201" defer></script>', '<script src="js/site-extras.js?v=20261201" defer></script>\n<script src="js/amazon-store.js?v=20261209b" defer></script>', 1); wr('lens.html', s)
