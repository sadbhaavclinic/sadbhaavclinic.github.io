# OKAT Decoded bestseller marketing (owner's screenshot, 30 Nov 2026: Amazon India, Kindle Store,
# Top 100 bestsellers in Medical Entrance Exam eBooks: Vol 1 #1, Vol 3 #2, Vol 2 #4). Idempotent.
# Ranks change hourly, so the dated wording ("November 2026") keeps every claim true; no ranks in images.
import re, sys, os, glob, json
SITE = sys.argv[1]; os.chdir(SITE)
L = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
CLAIM = "#1 bestseller in Amazon India's Medical Entrance Exam eBooks"
RANKS = ('In November 2026 all three volumes reached the top four of Amazon India\'s Top 100 bestseller list for Medical Entrance Exam eBooks (Kindle Store): '
         'Volume 1 at #1, Volume 3 at #2 and Volume 2 at #4.')
BADGE_CSS = ('<style id="okat-best">.okat-best{display:inline-block;background:#FFB300;color:#1b1b1b;font-weight:700;font-size:12.5px;letter-spacing:.2px;'
             'border-radius:4px;padding:2px 8px;margin:0 0 6px}.okat-bestbox{border:1px solid #FFB300;background:#FFF8E1;border-radius:8px;padding:12px 16px;margin:14px 0}'
             '.okat-bestbox p{margin:0}.sidebar-okat strong .okat-best{display:block;width:max-content;margin:0 0 4px}</style>')
def badge(txt): return f'<span class="okat-best">{txt}</span>'
def once(t, old, new, key):
    if key in t: return t
    assert old in t, old[:80]
    return t.replace(old, new, 1)
def add_css(t):
    return t if 'id="okat-best"' in t else t.replace('</head>', BADGE_CSS + '\n</head>', 1)

n = 0
# 1. sidebar card on every blog page
OLD = '<strong>New: OKAT Decoded</strong>\n  <span>10,200 original MCQs for AIOS-OKAT in 3 volumes, every answer explained.</span>'
NEW = ('<strong>' + badge('#1 Bestseller') + 'OKAT Decoded</strong>\n  <span>All 3 volumes in the top 4 of Amazon India\'s Medical Entrance Exam eBooks. '
       '10,200 original MCQs for AIOS-OKAT, every answer explained.</span>')
for f in glob.glob('*.html'):
    t = open(f, encoding='utf-8').read()
    if OLD in t:
        t = add_css(t.replace(OLD, NEW)); open(f, 'w', encoding='utf-8').write(t); n += 1
print('sidebar cards', n)

def edit(f, fn):
    t = open(f, encoding='utf-8').read(); u = fn(t)
    if u != t: open(f, 'w', encoding='utf-8').write(add_css(u)); print('edited', f)

# 2. the book page
def okat(t):
    t = t.replace('Last updated: October 2026', 'Last updated: November 2026', 1)
    box = (f'<div class="okat-bestbox" id="bestseller"><p>{badge("#1 Bestseller on Amazon India")}</p>'
           f'<p><strong>Readers chose it.</strong> {RANKS} Rankings change by the hour; what put the books there is simple: '
           'they train you to think the way the OKAT asks, one explained question at a time.</p></div>\n')
    t = once(t, '<div class="okat-vols" id="volumes">', box + '<div class="okat-vols" id="volumes">', 'id="bestseller"')
    for v, r in ((1, '#1 Bestseller'), (2, 'Top 4 Bestseller'), (3, '#2 Bestseller')):
        name = {1: 'Foundational Knowledge', 2: 'Clinical Knowledge', 3: 'Clinical Skills'}[v]
        t = once(t, f'<div class="ov-body"><h3>Volume {v}: {name}</h3>', f'<div class="ov-body">{badge(r)}<h3>Volume {v}: {name}</h3>', f'{badge(r)}<h3>Volume {v}')
    t = re.sub(r'(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")(?!Amazon India #1)', r'\1Amazon India #1 bestseller. ', t)
    return t
edit('okat-decoded.html', okat)

# 3. books page promo
edit('mykindlebooks.html', lambda t: once(t, '<div><h2 style="font-size:1.4rem;">New: OKAT Decoded</h2>',
     '<div>' + badge('#1 Bestseller on Amazon India') + '<h2 style="font-size:1.4rem;">OKAT Decoded</h2>', 'OKAT Decoded</h2>\n<p>A three-volume question bank for AIOS-OKAT and PG ophthalmology exams: <strong style="color:#fff;">10,200 original MCQs</strong>, each with an explanation, a "why not" for every wrong option and a pearl, plus 18 full-length mock tests. All three volumes are in the top four' )
     .replace('plus 18 full-length mock tests.</p>', 'plus 18 full-length mock tests. All three volumes are in the top four of Amazon India\'s Medical Entrance Exam eBooks bestseller list.</p>', 1)
     if 'top four of Amazon India' not in t else t)

# 4. book chooser card
edit('which-exam-book-chooser.html', lambda t: once(t, '<p class="mb-2" style="font-size:18px"><strong><a href="okat-decoded.html">OKAT Decoded (3 volumes)</a></strong></p>',
     '<p class="mb-2" style="font-size:18px"><strong><a href="okat-decoded.html">OKAT Decoded (3 volumes)</a></strong> ' + badge('#1 Bestseller') + '</p>', badge('#1 Bestseller')))

# 5. OKAT exam guide
edit('aios-okat-exam-guide.html', lambda t: once(t, 'to match the three modules, with every answer explained:</p>',
     'to match the three modules, with every answer explained. Residents have made it ' + CLAIM + ': in November 2026 all three volumes were in the top four.</p>', 'Residents have made it'))

# 6. decoded series table
edit('decoded-series-ophthalmology-exam-books.html', lambda t: once(t, '<td><a href="okat-decoded.html">OKAT Decoded (3 volumes, 10,200 MCQs)</a></td>',
     '<td><a href="okat-decoded.html">OKAT Decoded (3 volumes, 10,200 MCQs)</a><br>' + badge('#1 Bestseller on Amazon India') + '</td>', 'OKAT Decoded (3 volumes, 10,200 MCQs)</a><br>'))

# 7. author profile and about page
edit('dr-dhaval-patel.html', lambda t: once(t, '<a href="okat-decoded.html">OKAT Decoded</a> (10,200 MCQs)',
     '<a href="okat-decoded.html">OKAT Decoded</a> (10,200 MCQs; ' + CLAIM + ')', CLAIM))
edit('about-rpc-rounds.html', lambda t: once(t, 'Also the author of <a href="okat-decoded.html">OKAT Decoded</a>,',
     'Also the author of <a href="okat-decoded.html">OKAT Decoded</a> (' + CLAIM + '),', CLAIM))

# 8. the three free OKAT mocks
for f, v in (('okat-mock-test-foundational-knowledge.html', 'Volume 1'), ('okat-mock-test-clinical-knowledge.html', 'Volume 2'), ('okat-mock-test-clinical-skills.html', 'Volume 3')):
    def mk(t, v=v):
        t = t.replace('Last updated: October 2026', 'Last updated: November 2026', 1)
        i = t.find('<p class="lead">'); j = t.find('</p>', i) + 4
        line = (f'\n<p style="font-size:14.5px">{badge("#1 Bestseller")} The OKAT Decoded series is a {CLAIM}. '
                f'Liked this sample? <a href="okat-decoded.html" {L}>See all three volumes</a>.</p>')
        return t if 'The OKAT Decoded series is a' in t else t[:j] + line + t[j:]
    edit(f, mk)

# 9. blog home: latest update note
note = ('<div class="dr-note" id="okat-bestseller-note" style="font-size:15px;padding:10px 14px"><b>Thank you, residents:</b> '
        f'<a href="okat-decoded.html" {L}>OKAT Decoded</a> is now a {CLAIM}, with all three volumes in the top four. '
        'Try a free 50-question sample from each volume in <a href="mock-tests.html" ' + L + '>mock tests</a>.</div>\n')
edit('ophthalmology.html', lambda t: t if 'okat-bestseller-note' in t else t.replace('<div class="dr-note rpc-dxhub"', note + '<div class="dr-note rpc-dxhub"', 1))

# 10. book carousel: OKAT was missing; add the three volumes (Vol 1 first so it rotates in the floating widget)
B = json.load(open('book-carousel/books.json', encoding='utf-8'))
if not any('OKAT Decoded' in b['title'] for b in B):
    vols = [('Volume 1: Foundational Knowledge', '#1 bestseller, Amazon India Medical Entrance Exam eBooks. 3,300 original MCQs on the basic sciences for AIOS-OKAT', 'B0HNTTY422', 1),
            ('Volume 2: Clinical Knowledge', 'Top-4 bestseller, Amazon India Medical Entrance Exam eBooks. 4,500 original MCQs across the clinical subspecialties', 'B0HNTX9BNX', 2),
            ('Volume 3: Clinical Skills', '#2 bestseller, Amazon India Medical Entrance Exam eBooks. 2,400 original MCQs: case vignettes and data interpretation', 'B0HP8T9HPX', 3)]
    E = [{'title': 'OKAT Decoded ' + n, 'subtitle': s, 'cover': f'images/okat-decoded-vol{k}.jpg', 'amazonUrl': f'https://www.amazon.in/dp/{a}?tag=dhavalb20-21',
          'category': 'Ophthalmology Students', 'featured': True} for n, s, a, k in vols]
    i = next(k for k, b in enumerate(B) if b['title'] == 'FEBO Decoded') + 1
    B = [E[0]] + B[:i] + E[1:] + B[i:]
    json.dump(B, open('book-carousel/books.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('books.json: 3 OKAT volumes added')
