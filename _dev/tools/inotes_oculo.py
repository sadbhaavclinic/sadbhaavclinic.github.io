# Add iNotes 2027: Oculoplasty (ASIN B071WH568D) to the series. Idempotent.
import json, re, glob, os
from PIL import Image, ImageFilter
S = '/home/claude/site/sad website copy 12'; os.chdir(S)
ASIN = 'B071WH568D'; URL = f'https://www.amazon.in/dp/{ASIN}?tag=dhavalb20-21'; TITLE = 'iNotes 2027: Oculoplasty'
# 1. cover
im = Image.open('/mnt/user-data/uploads/b61df8c4-image.jpg').convert('RGB'); im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
im.save('images/inotesoculoplasty.jpg', quality=84, optimize=True, progressive=True)
# 2. combined image of all ten covers (1200 x 630), two rows of five
order = ['inotesbasicscience', 'inotescornea', 'inoteslens', 'inotesglaucoma', 'inotesretina', 'inotesuvea', 'inotesstrabismus', 'inotesneuro', 'inotesoculoplasty', 'inotesinstruments']
W, H = 1200, 630; bg = Image.new('RGB', (W, H), (36, 40, 48)); cw, ch = 210, 272; gap = 22; x0 = (W - (5 * cw + 4 * gap)) // 2; ys = [30, 30 + ch + 26]
for i, n in enumerate(order):
    c = Image.open(f'images/{n}.jpg').convert('RGB').resize((cw, ch), Image.LANCZOS); x = x0 + (i % 5) * (cw + gap); y = ys[i // 5]
    sh = Image.new('RGBA', (cw + 30, ch + 30), (0, 0, 0, 0)); sh.paste((0, 0, 0, 120), (15, 15, cw + 15, ch + 15)); sh = sh.filter(ImageFilter.GaussianBlur(8))
    bg.paste(sh, (x - 10, y - 6), sh); bg.paste(c, (x, y))
bg.save('images/inotes-2027-series.jpg', quality=86, optimize=True, progressive=True)
# 3. books.json (after Neuro-Ophthalmology)
p = 'book-carousel/books.json'; B = json.load(open(p, encoding='utf-8'))
if not any(b['title'] == TITLE for b in B):
    e = {'title': TITLE, 'subtitle': 'Ophthalmology Postgraduate Exam Notes (third edition, fully revised for 2027)', 'cover': 'images/inotesoculoplasty.jpg', 'amazonUrl': URL, 'category': 'Ophthalmology Students', 'featured': False}
    i = next(k for k, b in enumerate(B) if b['title'].startswith('iNotes 2027: Neuro')) + 1; B.insert(i, e)
    json.dump(B, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# 4. inotes.html: card after Neuro, counts 9 -> 10
f = 'inotes.html'; t = open(f, encoding='utf-8').read()
if 'inotesoculoplasty.jpg' not in t:
    m = re.search(r'<a class="in27" href="[^"]*B072M7HX9N[^"]*"[^>]*>.*?</a>', t, re.S)
    card = f'<a class="in27" href="{URL}" target="_blank" rel="noopener sponsored"><img src="images/inotesoculoplasty.jpg" alt="iNotes 2027: Oculoplasty" width="200" height="259" loading="lazy"><span>Oculoplasty</span><small>Third edition</small></a>'
    t = t[:m.end()] + card + t[m.end():]
t = t.replace('iNotes 2027 Series (9 Volumes)', 'iNotes 2027 Series (10 Volumes)').replace('the current series (9 volumes)', 'the current series (10 volumes)')
open(f, 'w', encoding='utf-8').write(t)
for f in ['site-search/search-index.json', 'resident-learning-dashboard.html']:
    t = open(f, encoding='utf-8').read(); open(f, 'w', encoding='utf-8').write(t.replace('iNotes 2027 Series (9 Volumes)', 'iNotes 2027 Series (10 Volumes)'))
f = 'dr-dhaval-patel.html'; t = open(f, encoding='utf-8').read()
t = t.replace('postgraduate exam notes in nine volumes, one per subspecialty (basic science &amp; optics, cornea &amp; refractive, lens, glaucoma, retina, uvea, strabismus, neuro-ophthalmology, instruments &amp; investigations)',
              'postgraduate exam notes in ten volumes, one per subspecialty (basic science &amp; optics, cornea &amp; refractive, lens, glaucoma, retina, uvea, strabismus, neuro-ophthalmology, oculoplasty, instruments &amp; investigations)')
open(f, 'w', encoding='utf-8').write(t)
# 5. oculoplasty topic pages: Ophthalmology Explorer box -> the new volume
d = open('resident-learning-dashboard.html', encoding='utf-8').read()
DATA = {x['url']: x for x in json.loads(re.search(r'DATA=(\[.*?\]);?\n', d, re.S).group(1))}
AUD = json.loads(re.search(r'var AUD=(\{.*?\});', d, re.S).group(1))
box_re = re.compile(r'(<div class="rpc-cta" style="background:#fdf6ee;[^"]*">\s*<p[^>]*>📘.*?</p>\s*</div>)', re.S)
n = 0
for f in sorted(glob.glob('*.html')):
    if f not in DATA or 'H' in AUD.get(f, '') or 'O' not in DATA[f]['s'][:1]: continue
    t = open(f, encoding='utf-8').read(); m = box_re.search(t)
    if not m or 'B0HJ1Q47XS' not in m.group(1): continue
    new = ('<div class="rpc-cta" style="background:#fdf6ee;border-left:4px solid var(--brand-accent);padding:16px 20px;margin:28px 0;border-radius:4px;">\n'
           f'  <p style="margin:0;font-size:14.5px;">📘 <strong>Want the exam-ready deep dive?</strong> This topic is covered in <a href="{URL}" target="_blank" rel="noopener"><em>{TITLE}</em></a> (Ophthalmology Postgraduate Exam Notes) — available on Kindle. See the <a href="inotes.html#inotes-2027">whole iNotes 2027 series</a> or all <a href="mykindlebooks.html">my books</a>.</p>\n</div>')
    open(f, 'w', encoding='utf-8').write(t[:m.start(1)] + new + t[m.end(1):]); n += 1
print('oculoplasty boxes switched', n)
