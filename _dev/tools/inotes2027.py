# iNotes 2027 series: covers, books.json, inotes.html hub section, topic-page book boxes (idempotent)
import json, re, glob, os
from PIL import Image
S = '/home/claude/site/sad website copy 12'; U = '/mnt/user-data/uploads/'
os.chdir(S)
TAG = '?tag=dhavalb20-21'
B = [  # key, title, ASIN, upload, cover file, edition
 ('basic', 'iNotes 2027: Basic Science & Optics', 'B0HJT7PGT4', '8d019f82-image.jpg', 'inotesbasicscience.jpg', 'Third edition'),
 ('cornea', 'iNotes 2027: Cornea & Refractive', 'B0HJSZGK5Y', 'b3867a53-image.jpg', 'inotescornea.jpg', 'Third edition'),
 ('lens', 'iNotes 2027: Lens', 'B0HJTS5WP2', 'dcb54fb4-image.jpg', 'inoteslens.jpg', 'Third edition'),
 ('glaucoma', 'iNotes 2027: Glaucoma', 'B0HJT7FTPW', '91fd012e-image.jpg', 'inotesglaucoma.jpg', 'Third edition'),
 ('retina', 'iNotes 2027: Retina', 'B072Q8TKCR', 'd6a0db98-image.jpg', 'inotesretina.jpg', 'Third edition'),
 ('uvea', 'iNotes 2027: Uvea', 'B08D6V8QRR', 'e3e05268-image.jpg', 'inotesuvea.jpg', 'Third edition'),
 ('strabismus', 'iNotes 2027: Strabismus', 'B071FY3RM4', '6b3d0ce9-image.jpg', 'inotesstrabismus.jpg', 'Third edition'),
 ('neuro', 'iNotes 2027: Neuro-Ophthalmology', 'B072M7HX9N', 'a4e6e3a7-image.jpg', 'inotesneuro.jpg', 'Third edition'),
 ('instruments', 'iNotes 2027: Instruments & Investigations', 'B071WH2PRJ', 'be2730a4-image.jpg', 'inotesinstruments.jpg', 'Second edition'),
]
URL = {k: f'https://www.amazon.in/dp/{a}{TAG}' for k, t, a, u, c, e in B}
TITLE = {k: t for k, t, a, u, c, e in B}

# 1. covers (owner's own covers), 1000 px wide
for k, t, a, u, c, e in B:
    im = Image.open(U + u).convert('RGB'); w = 1000
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save('images/' + c, quality=84, optimize=True, progressive=True)

# 2. books.json
p = 'book-carousel/books.json'; books = json.load(open(p, encoding='utf-8'))
books = [x for x in books if not x['title'].startswith('iNotes 2027')]
for k, t, a, u, c, e in B:
    books.append({'title': t, 'subtitle': f'Ophthalmology Postgraduate Exam Notes ({e.lower()}, fully revised for 2027)', 'cover': 'images/' + c,
                  'amazonUrl': URL[k], 'category': 'Ophthalmology Students', 'featured': False})
json.dump(books, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

# 3. inotes.html: series section at top of content, table links, title
f = 'inotes.html'; t = open(f, encoding='utf-8').read()
cards = ''.join(f'<a class="in27" href="{URL[k]}" target="_blank" rel="noopener sponsored"><img src="images/{c}" alt="{esc}" width="200" height="259" loading="lazy"><span>{t.replace("iNotes 2027: ", "")}</span><small>{e}</small></a>'
                for k, t, a, u, c, e in B for esc in [t.replace('&', '&amp;')]).replace('& ', '&amp; ').replace('&amp;amp;', '&amp;')
SEC = ('<div id="inotes-2027" class="mb-4"><style>.in27grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin:12px 0 8px}'
 '.in27{display:block;text-align:center;text-decoration:none!important;color:var(--brand-secondary,#1D4E89)!important}.in27 img{width:100%;height:auto;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,.18)}'
 '.in27 span{display:block;font-weight:600;font-size:14px;margin-top:6px}.in27 small{display:block;color:#5f6b7a;font-size:12px}</style>'
 '<h2 class="grad-section">iNotes 2027: the current series (9 volumes)</h2>'
 '<p>The iNotes 2027 series is my complete, fully revised set of postgraduate exam notes, one volume per subspecialty, written for MD/MS/DNB theory and viva, NEET-SS, FICO and other ophthalmology exams. Each volume is on Kindle; tap a cover to open it in your Amazon store.</p>'
 '<div class="in27grid">' + cards + '</div>'
 '<p class="small">As an Amazon Associate I earn from qualifying purchases. The free 2013 and 2020 editions below remain available for download.</p></div>\n')
t = re.sub(r'<div id="inotes-2027".*?</div>\n(?=)', '', t, count=1, flags=re.S) if 'id="inotes-2027"' in t else t
anchor = '<p>This manual is collection of the notes I made'
assert anchor in t
t = t.replace(anchor, SEC + anchor, 1)
rows = {'images/inotes-retina.pdf': 'retina', 'images/iNotes2020_Retina.pdf': 'retina', 'images/inotes-strabismus.pdf': 'strabismus', 'images/inotes-uvea.pdf': 'uvea',
        'images/iNotes2020_Uvea.pdf': 'uvea', 'images/inotes-instruments_investigations.pdf': 'instruments'}
for pdf, k in rows.items():
    t = re.sub(r'(href="' + re.escape(pdf) + r'".*?</td>\s*<td[^>]*>\s*)<a href="[^"]*">[^<]*</a>',
               lambda m: m.group(1) + f'<a href="{URL[k]}">Get {TITLE[k].replace("&", "&amp;")} &rarr;</a>', t, count=1, flags=re.S)
t = t.replace('Get iNotes 2027: Cornea and Refractive &rarr;', 'Get iNotes 2027: Cornea &amp; Refractive &rarr;')
open(f, 'w', encoding='utf-8').write(t)

# 4. topic pages: Ophthalmology Explorer box -> matching new iNotes volume
d = open('resident-learning-dashboard.html', encoding='utf-8').read()
DATA = {x['url']: x for x in json.loads(re.search(r'DATA=(\[.*?\]);?\n', d, re.S).group(1))}
AUD = json.loads(re.search(r'var AUD=(\{.*?\});', d, re.S).group(1))
INV = re.compile(r'(ffa|icga|icg|eog|erg|vep|electrophys|oct|bscan|b-scan|ultrasound|topograph|specular|biometr|perimetr|visual-field|tonomet|slit-lamp|ophthalmoscop|gonioscop|instrument|keratomet|lensomet|imaging|investigation|exophthalmomet|hess)')
CODE = {'R': 'retina', 'U': 'uvea', 'N': 'neuro', 'P': 'strabismus'}
box_re = re.compile(r'(<div class="rpc-cta" style="background:#fdf6ee;[^"]*">\s*<p[^>]*>📘.*?</p>\s*</div>)', re.S)
changed = {}
for f in sorted(glob.glob('*.html')):
    if 'H' in AUD.get(f, '') or f not in DATA: continue
    t = open(f, encoding='utf-8').read(); m = box_re.search(t)
    if not m or 'B0HJ1Q47XS' not in m.group(1): continue
    s = DATA[f]['s']; k = None
    if INV.search(f): k = 'instruments'
    elif s and s[0] in CODE: k = CODE[s[0]]
    if not k: continue
    new = ('<div class="rpc-cta" style="background:#fdf6ee;border-left:4px solid var(--brand-accent);padding:16px 20px;margin:28px 0;border-radius:4px;">\n'
           f'  <p style="margin:0;font-size:14.5px;">📘 <strong>Want the exam-ready deep dive?</strong> This topic is covered in <a href="{URL[k]}" target="_blank" rel="noopener"><em>{TITLE[k].replace("&", "&amp;")}</em></a> (Ophthalmology Postgraduate Exam Notes) — available on Kindle. See the <a href="inotes.html#inotes-2027">whole iNotes 2027 series</a> or all <a href="mykindlebooks.html">my books</a>.</p>\n</div>')
    t = t[:m.start(1)] + new + t[m.end(1):]
    open(f, 'w', encoding='utf-8').write(t); changed[f] = k
import collections
print('boxes switched', len(changed), collections.Counter(changed.values()))
print(sorted(changed.items()))
