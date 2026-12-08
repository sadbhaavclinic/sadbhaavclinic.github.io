import re, html, json, sys
sys.path.insert(0, '/home/claude/tools')
from intl_common import links
E = lambda s: html.escape(s, quote=False)

BOOKS = {
 'sherlock': dict(name='Sherlock’s Eye Clinic', page='sherlocks-eye-clinic.html', asin='B0GX2SPV68',
     cover='images/sherlocks-eye-clinic-cover.jpg', thumb='images/sherlocks-eye-clinic-thumb.jpg',
     tag='Detective-style case files', hook='179 case files told like detective stories: the clues arrive in stages, you pause to make the diagnosis, then Holmes explains the reasoning and Watson gives the management.',
     sample='sherlocks-eye-clinic.html#free-cases'),
 'mind': dict(name='OphthalMIND', page='ophthalmind.html', asin='B0HJ8GB9WY',
     cover='images/ophthalmind-cover.jpg', thumb='images/ophthalmind-thumb.jpg',
     tag='1,188 puzzles', hook='1,188 case-crackers, sequences, match-the-pairs and odd-one-outs across every subspecialty, plus a chapter on ophthalmology in history, science and culture.',
     sample='ophthalmind.html#free-puzzles'),
 'court': dict(name='The Eye Court: Ophthal Adalat', page='eye-court-ophthal-adalat.html', asin='B0HKHK1PW2',
     cover='images/eye-court-ophthal-adalat-cover.jpg', thumb='images/eye-court-ophthal-adalat-thumb.jpg',
     tag='Courtroom differential diagnosis', hook='160 differential diagnoses tried in court: the prosecution argues the must-not-miss diagnosis, the defence argues the common one, and every sign takes the witness stand.',
     sample='eye-court-ophthal-adalat.html#free-trial'),
 'gita': dict(name='Ophthal GITA', page='ophthal-gita.html', asin='B0HKJZTYJF',
     cover='images/ophthal-gita-cover.jpg', thumb='images/ophthal-gita-thumb.jpg',
     tag='Ophthalmology in verse', hook='The whole of ophthalmology in 18 chapters of verse, in the manner of the Bhagavad Gita, with red-flag verses, decision tools and 108 clinical dilemmas.',
     sample='ophthal-gita.html#free-verses'),
}
HUB = 'learn-ophthalmology-differently-books.html'
DISCLOSE = ('<p class="mb-0 mt-2" style="font-size:12px;color:#6b7785">Amazon links are affiliate links; Sadbhaav Eye Clinic may earn a '
            'a small commission at no extra cost to you.</p>').replace('a a small', 'a small')
ORDER = ('in', 'us', 'uk', 'ca', 'au')

def stores(asin):
    return links(asin, ORDER)

BRIT = [('colored', 'coloured'), ('Colored', 'Coloured'), ('color', 'colour'), ('Color', 'Colour'),
        ('hemorrhage', 'haemorrhage'), ('Hemorrhage', 'Haemorrhage'), ('ischemic', 'ischaemic'), ('ischemia', 'ischaemia'),
        ('Ischemic', 'Ischaemic'), ('edema', 'oedema'), ('Edema', 'Oedema'), ('organized', 'organised'), ('organize', 'organise'),
        ('pediatric', 'paediatric'), ('Pediatric', 'Paediatric'), ('optimize', 'optimise'), ('Optimize', 'Optimise'),
        ('gray', 'grey'), ('fibers', 'fibres'), ('fiber', 'fibre'), ('center', 'centre'), ('analyze', 'analyse'),
        ('counseling', 'counselling'), ('Defense', 'Defence'), ('defense', 'defence'), ('tumor', 'tumour'),
        ('glycemic', 'glycaemic'), ('hyperlipidemia', 'hyperlipidaemia'), ('anesthesia', 'anaesthesia'), ('anesthetic', 'anaesthetic'),
        ('recognize', 'recognise'), ('minimize', 'minimise'), ('characterize', 'characterise'), ('characterizing', 'characterising'),
        ('behavior', 'behaviour'), ('favor', 'favour'), ('practicing', 'practising'), ('esthetic', 'aesthetic'),
        ('leukocyte', 'leucocyte'), ('anemia', 'anaemia'), ('Honor', 'Honour'), ('mold', 'mould'), ('caliber', 'calibre'),
        ('computerized', 'computerised'), ('randomized', 'randomised'), ('visualized', 'visualised'), ('visualize', 'visualise'),
        ('emphasized', 'emphasised'), ('stabilizers', 'stabilisers'), ('hyperemia', 'hyperaemia'), ('hypopyon', 'hypopyon'),
        ('traveler', 'traveller'), ('Traveler', 'Traveller'), ('millimeter', 'millimetre'), ('millimeters', 'millimetres'), ('centered', 'centred'), ('colors', 'colours'), ('organization', 'organisation'), ('hemorrhages', 'haemorrhages'), ('hemorrhagic', 'haemorrhagic'), ('ischemic', 'ischaemic'), ('anesthetized', 'anaesthetised'), ('pediatrics', 'paediatrics'), ('tumors', 'tumours'), ('esotropia', 'esotropia'), ('favored', 'favoured'), ('favors', 'favours'), ('favorite', 'favourite'), ('optimized', 'optimised'), ('optimizing', 'optimising'), ('recognized', 'recognised'), ('recognizing', 'recognising'), ('minimized', 'minimised'), ('minimizing', 'minimising'), ('characterized', 'characterised'), ('analyzed', 'analysed'), ('analyzing', 'analysing'), ('fetal', 'fetal'), ('dyspnea', 'dyspnoea'), ('Colour', 'Colour')]
def brit(s):
    for a, b in sorted(BRIT, key=lambda x: -len(x[0])):
        s = re.sub(r'\b' + re.escape(a) + r'(s?)\b', lambda m: b + m.group(1), s)
    return s

def md_inline(s):
    s = E(s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![\w*])\*(.+?)\*(?!\w)', r'<em>\1</em>', s)
    return s

def md_block(md):
    """Small markdown to HTML: paragraphs, - lists, | tables."""
    out = []; lines = md.strip('\n').split('\n'); i = 0
    while i < len(lines):
        ln = lines[i]
        if not ln.strip(): i += 1; continue
        if ln.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                cells = [c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r'-+', c) for c in cells): rows.append(cells)
                i += 1
            h = rows[0]
            out.append('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr>' +
                       ''.join(f'<th>{md_inline(c)}</th>' for c in h) + '</tr></thead><tbody>' +
                       ''.join('<tr>' + ''.join(f'<td>{md_inline(c)}</td>' for c in r) + '</tr>' for r in rows[1:]) + '</tbody></table></div>')
            continue
        if ln.lstrip().startswith('- '):
            items = []
            while i < len(lines) and lines[i].lstrip().startswith('- '):
                items.append(lines[i].lstrip()[2:]); i += 1
            out.append('<ul>' + ''.join(f'<li>{md_inline(x)}</li>' for x in items) + '</ul>')
            continue
        para = [ln]; i += 1
        while i < len(lines) and lines[i].strip() and not lines[i].startswith(('|', '- ', '### ')):
            para.append(lines[i]); i += 1
        out.append('<p>' + '<br>'.join(md_inline(p) for p in para) + '</p>')
    return '\n'.join(out)

def bookhero(key, facts, blurb):
    b = BOOKS[key]
    return (f'<div class="bk-hero" style="display:flex;flex-wrap:wrap;gap:22px;align-items:flex-start;margin:8px 0 22px">'
            f'<a href="{b["cover"]}" style="flex:0 0 auto"><img src="{b["cover"]}" alt="{E(b["name"])} by Dr Dhaval Patel, book cover" width="600" height="{960 if key in ("sherlock","court") else 894}" '
            f'style="width:210px;height:auto;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.18)"></a>'
            f'<div style="flex:1 1 300px"><p class="lead" style="margin-top:0">{blurb}</p>'
            '<ul style="margin-bottom:10px">' + ''.join(f'<li>{f}</li>' for f in facts) + '</ul>'
            f'<p class="mb-1" style="font-size:14px;color:#4A5868"><strong>Kindle edition, by Dr Dhaval Patel, MD (AIIMS).</strong> Read on any phone, tablet or computer with the free Kindle app.</p>'
            + stores(b['asin']) + DISCLOSE + '</div></div>')

def otherbooks(exclude):
    cards = []
    for k, b in BOOKS.items():
        if k == exclude: continue
        cards.append(f'<div style="flex:1 1 200px;border:1px solid #e2e8f0;border-radius:8px;padding:12px;display:flex;gap:12px;background:#fff">'
                     f'<a href="{b["page"]}"><img src="{b["thumb"]}" alt="{E(b["name"])} cover" width="74" height="118" loading="lazy" style="width:64px;height:auto;border-radius:3px"></a>'
                     f'<div><p class="mb-1"><strong><a href="{b["page"]}">{E(b["name"])}</a></strong></p><p class="mb-1" style="font-size:14px">{E(b["tag"])}</p>'
                     f'<p class="mb-0" style="font-size:14px"><a href="{b["sample"]}">Free sample</a></p></div></div>')
    return ('<h2 id="more-books" class="grad-section">Other books that teach the same way</h2>'
            '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:12px">' + ''.join(cards) + '</div>'
            f'<p>Compare all four in <a href="{HUB}">Learn ophthalmology differently</a>, or see <a href="mykindlebooks.html">all books by Dr Dhaval Patel</a> and the <a href="which-exam-book-chooser.html">exam book chooser</a>.</p>')

def faq(pairs):
    return ('<h2 id="faq" class="grad-section">Frequently asked questions</h2>' +
            ''.join(f'<h3 class="mt-3" style="font-size:18px">{E(q)}</h3><p>{a}</p>' for q, a in pairs))

def faq_ld(pairs):
    return {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub(r'<[^>]+>', '', a)}} for q, a in pairs]}

def book_ld(key, alt, desc):
    b = BOOKS[key]; B = 'https://www.sadbhaavclinic.com/'
    return {"@context": "https://schema.org", "@type": "Book", "name": b['name'], "alternateName": alt, "description": desc,
            "author": {"@type": "Person", "name": "Dr Dhaval Patel", "url": B + "dr-dhaval-patel.html"},
            "bookFormat": "https://schema.org/EBook", "inLanguage": "en", "image": B + b['cover'],
            "url": "https://www.amazon.in/dp/" + b['asin'],
            "identifier": {"@type": "PropertyValue", "propertyID": "ASIN", "value": b['asin']}}

def h2(id_, t): return f'<h2 id="{id_}" class="grad-section">{E(t)}</h2>'
def note(html_): return f'<div class="dr-note" style="font-size:15px;padding:10px 14px">{html_}</div>'
