# Build paradoxes-in-ophthalmology.html from ophthalmind.html (same book-page shell). Run: python3 -I build_paradoxes.py <site>
import re, sys, json
SITE = sys.argv[1].rstrip('/') + '/'
s = open(SITE + 'ophthalmind.html', encoding='utf-8').read()
ASIN = 'B0HY1Z4VDJ'
SLUG = 'paradoxes-in-ophthalmology'
URL = 'https://www.sadbhaavclinic.com/%s.html' % SLUG
TITLE = 'Paradoxes in Ophthalmology: 150 Concepts That Seem Wrong Until You Understand Them'
DESC = ('Paradoxes in Ophthalmology by Dr Dhaval Patel, MD (AIIMS): 150 findings that seem wrong, each explained with the mechanism, '
        'what it changes in practice, the trap and a viva question. For MS, DNB, FRCOphth and FICO candidates.')
COVER = 'images/paradoxes-in-ophthalmology-cover.jpg'

def btns(asin, extra=''):
    st = 'display:inline-block;margin:3px 4px 3px 0;background:#3FC1B0;color:#06231f;font-weight:600;border-radius:6px;padding:7px 14px;font-size:14px;text-decoration:none'
    L = [('in', 'dhavalb20-21', 'Amazon India'), ('com', 'dhavalb20-20', 'Amazon US'), ('co.uk', 'dhavalb2007-21', 'Amazon UK'),
         ('ca', 'dhavalb200c-20', 'Amazon Canada'), ('com.au', '', 'Amazon Australia')]
    return '<div class="amz-stores">' + ''.join(
        f'<a class="bp-btn" href="https://www.amazon.{h}/dp/{asin}{"?tag=" + t if t else ""}" target="_blank" rel="noopener sponsored" style="{st}">{n}</a>'
        for h, t, n in L) + '</div>'

CH = [('Optics and Refraction', 15), ('Cornea and Ocular Surface', 17), ('Cataract and Refractive Surgery', 20), ('Glaucoma', 20),
      ('Retina and Vitreous', 20), ('Uvea and Inflammation', 12), ('Neuro-ophthalmology', 20),
      ('Paediatric Ophthalmology and Strabismus', 14), ('Oculoplasty, Orbit and Trauma', 12)]
assert sum(n for _, n in CH) == 150
rows = ''.join(f'<tr><td>{i}</td><td>{t}</td><td>{n}</td></tr>' for i, (t, n) in enumerate(CH, 1))

kin = re.search(r'<div class="kin-note".*?</div>', s, re.S).group(0)

body = f'''<div class="bk-hero" style="display:flex;flex-wrap:wrap;gap:22px;align-items:flex-start;margin:8px 0 22px"><a href="{COVER}" style="flex:0 0 auto"><img src="{COVER}" alt="Paradoxes in Ophthalmology by Dr Dhaval Patel, book cover" width="600" height="960" style="width:210px;height:auto;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.18)"></a><div style="flex:1 1 300px"><p class="lead" style="margin-top:0">Some facts in ophthalmology refuse to make sense, and they are the ones examiners like to ask and busy surgeons get wrong. <strong>Paradoxes in Ophthalmology</strong> collects 150 of them and explains each one in plain language: why it happens, what it changes in clinic or theatre, and the exception that catches people out.</p>
{kin}
<ul style="margin-bottom:10px"><li><strong>150 concepts</strong> in 9 chapters, from optics to oculoplasty, orbit and trauma</li><li><strong>36 diagrams</strong> drawn for the book</li><li><strong>150 viva questions</strong> with short answers, one for every concept</li><li>One-line revision lists for the last week before an exam</li><li>236 numbered references, and linked contents: tap a title to jump to it</li></ul><p class="mb-1" style="font-size:14px;color:#4A5868"><strong>Kindle edition, by Dr Dhaval Patel, MD (AIIMS).</strong> Read on any phone, tablet or computer with the free Kindle app.</p>{btns(ASIN)}<p class="mb-0 mt-2" style="font-size:12px;color:#6b7785">Amazon links are affiliate links; Sadbhaav Eye Clinic may earn a small commission at no extra cost to you.</p></div></div>
<h2 id="format" class="grad-section">Five steps for every concept</h2>
<ul><li><strong>Paradox:</strong> the finding that seems wrong.</li><li><strong>Why it happens:</strong> the mechanism, without padding.</li><li><strong>In practice:</strong> the decision it changes in clinic or theatre.</li><li><strong>Trap:</strong> the exception that catches people out.</li><li><strong>Viva:</strong> a likely examiner's question with a short answer.</li></ul>
<h2 id="taste" class="grad-section">A taste of the questions it answers</h2>
<ul><li>Why does the back of the cornea, steep in the same direction as the front, give the opposite astigmatism?</li><li>Why can a drop that opens the angle also close it?</li><li>Why is one kind of detachment good news in a diabetic eye?</li><li>Why can papilloedema settle while the patient goes blind?</li></ul>
<p>Try answering them before you open the book. The explanations, with the trap and the viva question for each, are inside; the <strong>Read a free sample</strong> button above opens the first pages free in your browser.</p>
<h2 id="chapters" class="grad-section">The 9 chapters</h2>
<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Chapter</th><th>Topic</th><th>Concepts</th></tr></thead><tbody>{rows}</tbody></table></div>
<h2 id="who" class="grad-section">Who it is for</h2>
<p>Postgraduates preparing for MS, MD, DNB, FRCOphth, FICO and similar examinations, and practising ophthalmologists who want the reason behind the rule. Read it for a viva, for a teaching round, or one paradox a day. It is an educational book and does not replace clinical judgement or current guidelines.</p>
<p>Free practice on the site that pairs well with it: the <a href="viva-hot-seat.html">Viva Hot Seat</a>, <a href="clinical-pearls.html">clinical pearls</a> and the <a href="mock-tests.html">free mock tests</a>.</p>
<h2 id="faq" class="grad-section">Frequently asked questions</h2><h3 class="mt-3" style="font-size:18px">Who is Paradoxes in Ophthalmology for?</h3><p>PG residents preparing for MS, MD, DNB, FRCOphth, FICO and similar examinations, especially the viva, and practising ophthalmologists who want the mechanism behind a rule.</p><h3 class="mt-3" style="font-size:18px">How is each concept set out?</h3><p>In five short steps: the paradox, why it happens, what it changes in practice, the trap, and a viva question with its answer.</p><h3 class="mt-3" style="font-size:18px">Can I read a sample first?</h3><p>Yes. The Read a free sample button opens Amazon's free Kindle preview in your browser, with no sign-in.</p>
<h2 id="more-books" class="grad-section">Other books that teach the same way</h2><div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:12px">''' + ''.join(
    f'<div style="flex:1 1 200px;border:1px solid #e2e8f0;border-radius:8px;padding:12px;display:flex;gap:12px;background:#fff"><a href="{p}"><img src="images/{img}" alt="{n} cover" width="74" height="118" loading="lazy" style="width:64px;height:auto;border-radius:3px"></a><div><p class="mb-1"><strong><a href="{p}">{n}</a></strong></p><p class="mb-1" style="font-size:14px">{d}</p><p class="mb-0" style="font-size:14px"><a href="{p}#{a}">Free sample</a></p></div></div>'
    for p, img, n, d, a in [('sherlocks-eye-clinic.html', 'sherlocks-eye-clinic-thumb.jpg', 'Sherlock’s Eye Clinic', 'Detective-style case files', 'free-cases'),
                            ('eye-court-ophthal-adalat.html', 'eye-court-ophthal-adalat-thumb.jpg', 'The Eye Court: Ophthal Adalat', 'Courtroom differential diagnosis', 'free-trial'),
                            ('ophthalmind.html', 'ophthalmind-thumb.jpg', 'OphthalMIND', '1,188 puzzles', 'free-puzzles'),
                            ('ophthal-gita.html', 'ophthal-gita-thumb.jpg', 'Ophthal GITA', 'Ophthalmology in verse', 'free-verses')]) + '''</div><p>Compare all five in <a href="learn-ophthalmology-differently-books.html">Learn ophthalmology differently</a>, or see <a href="mykindlebooks.html">all books by Dr Dhaval Patel</a> and the <a href="which-exam-book-chooser.html">exam book chooser</a>.</p>
<div class="s3-add">
<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>
<ul style="font-size:14px;">
<li>Patel D. Paradoxes in Ophthalmology: 150 Concepts That Seem Wrong Until You Understand Them. Kindle edition, 2026. ASIN ''' + ASIN + '''.</li>
</ul>
</div><!--/s3-add-->
'''

# main body: from bk-hero to the rpc-cta after s3-add
a = s.index('<div class="bk-hero"'); b = s.index('</div><!--/s3-add-->') + len('</div><!--/s3-add-->\n')
s = s[:a] + body + s[b:]

OLD_T = 'OphthalMIND: 1,188 Ophthalmology Puzzles for PG Exams and Quizzes (Free Sample Puzzles)'
OLD_D = re.search(r'<meta name="description" content="([^"]+)"', s).group(1)
s = s.replace(OLD_T, TITLE).replace(OLD_D, DESC)
s = s.replace('https://www.sadbhaavclinic.com/ophthalmind.html', URL).replace('%2Fophthalmind.html', '%2F' + SLUG + '.html')
s = s.replace('https://www.sadbhaavclinic.com/images/ophthalmind-cover.jpg', 'https://www.sadbhaavclinic.com/' + COVER)
s = s.replace('"datePublished": "2026-11-23"', '"datePublished": "2026-12-28"').replace('"dateModified": "2026-11-23"', '"dateModified": "2026-12-28"')
s = s.replace('Last updated: November 2026', 'Last updated: December 2026').replace('Updated November 2026', 'Updated December 2026')
s = s.replace('      "name": "OphthalMIND"\n', '      "name": "Paradoxes in Ophthalmology"\n')
s = s.replace('data-aud="PO"', 'data-aud="PO"')

def ld(m):
    body = m.group(1)
    if '"FAQPage"' in body:
        d = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": t}} for q, t in [
                ("Who is Paradoxes in Ophthalmology for?", "PG residents preparing for MS, MD, DNB, FRCOphth, FICO and similar examinations, especially the viva, and practising ophthalmologists who want the mechanism behind a rule."),
                ("How is each concept set out?", "In five short steps: the paradox, why it happens, what it changes in practice, the trap, and a viva question with its answer."),
                ("Can I read a sample first?", "Yes. The Read a free sample button opens Amazon's free Kindle preview in your browser, with no sign-in.")]]}
    elif '"@type": "Book"' in body:
        d = {"@context": "https://schema.org", "@type": "Book", "name": "Paradoxes in Ophthalmology",
             "alternateName": "150 Concepts That Seem Wrong Until You Understand Them", "description": DESC,
             "author": {"@type": "Person", "name": "Dr Dhaval Patel", "url": "https://www.sadbhaavclinic.com/dr-dhaval-patel.html"},
             "bookFormat": "https://schema.org/EBook", "inLanguage": "en", "image": "https://www.sadbhaavclinic.com/" + COVER, "url": URL,
             "identifier": {"@type": "PropertyValue", "propertyID": "ASIN", "value": ASIN},
             "sameAs": ["https://www.amazon.%s/dp/%s" % (h, ASIN) for h in ('com', 'co.uk', 'ca', 'com.au', 'in')]}
    else:
        return m.group(0)
    return '<script type="application/ld+json">\n' + json.dumps(d, indent=1, ensure_ascii=False) + '\n</script>'
s = re.sub(r'<script type="application/ld\+json">(.*?)</script>', ld, s, flags=re.S)

# related posts
s = re.sub(r'(<div class="related-posts mt-5 mb-4">.*?<ul class="list-unstyled">).*?(</ul>)', lambda m: m.group(1) + '''
          <li><a href="viva-hot-seat.html">Viva Hot Seat</a></li>
          <li><a href="clinical-pearls.html">Clinical pearls</a></li>
          <li><a href="learn-ophthalmology-differently-books.html">Learn ophthalmology differently</a></li>
          <li><a href="mykindlebooks.html">All books by Dr Dhaval Patel</a></li>
  ''' + m.group(2), s, count=1, flags=re.S)
left = [l for l in s.split('\n') if re.search(r'ophthalmind|OphthalMIND|puzzle', l, re.I)]
for l in left: print('LEFT:', l.strip()[:200])
open(SITE + SLUG + '.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
