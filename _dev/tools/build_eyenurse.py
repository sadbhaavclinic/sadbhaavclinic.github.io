# Eye Nurse Decoded (ASIN B0GX33F84L): images, book page, books.json. Idempotent (rebuilds the page from the OphthTech page).
import sys, re, json, html, os
sys.path.insert(0, '/home/claude/tools')
from PIL import Image
from eyenurse_common import *
site = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12'
os.chdir(site); B = 'https://www.sadbhaavclinic.com/'
# images
src = Image.open('/mnt/user-data/uploads/fd22090f-image.jpg').convert('RGB')
src.resize((600, 960), Image.LANCZOS).save('images/eye-nurse-decoded-cover.jpg', quality=86, optimize=True, progressive=True)
src.resize((200, 320), Image.LANCZOS).save('images/eye-nurse-decoded-thumb.jpg', quality=86, optimize=True)
bg = Image.new('RGB', (1200, 630), src.getpixel((20, 20))); c = src.resize((375, 600), Image.LANCZOS)
bg.paste(c, ((1200 - 375) // 2, 30)); bg.save('images/eye-nurse-decoded.jpg', quality=86, optimize=True, progressive=True)
# page from the OphthTech page
t = open('ophthtech-decoded.html', encoding='utf-8').read()
old_title = re.search(r'<title>(.*?) \| RPC Rounds</title>', t).group(1)
old_desc = re.search(r'<meta name="description" content="([^"]*)"', t).group(1)
TITLE = 'Eye Nurse Decoded: CRNO and Ophthalmic Nursing Exam Book with 3,000 MCQs, 70 OSCE Stations and 350 Viva Questions'
DESC = 'Eye Nurse Decoded by Dr Dhaval Patel: 3,000 original MCQs with 2 CRNO-format mock exams, 70 OSCE stations and 350 viva questions for the CRNO and ophthalmic nursing exams, posts and interviews.'
def rep(a, b, mn=1):
    global t; n = t.count(a); assert n >= mn, (a[:70], n); t = t.replace(a, b)
rep(old_title, html.escape(TITLE, quote=False), 3)
rep(old_desc, html.escape(DESC, quote=True), 2)
rep(B + 'ophthtech-decoded.html', B + 'eye-nurse-decoded.html', 2)
t = t.replace('images/ophthtech-decoded.jpg', 'images/eye-nurse-decoded.jpg')
t, n = re.subn(r'"dateModified": "[^"]*"', '"dateModified": "2026-12-01"', t); assert n == 1
t, n = re.subn(r'"datePublished": "[^"]*"', '"datePublished": "2026-12-01"', t); assert n == 1
book = {"@context": "https://schema.org", "@type": "Book", "name": "Eye Nurse Decoded: CRNO and Ophthalmic Nursing Exam MCQs",
 "alternateName": "3,000 Original MCQs, 70 OSCE Stations and 350 Viva Questions with Explanations for the CRNO and Ophthalmic Nursing Practice",
 "author": {"@type": "Person", "name": "Dr Dhaval Patel", "url": B + "dr-dhaval-patel.html"}, "bookFormat": "https://schema.org/EBook", "inLanguage": "en",
 "bookEdition": "First edition, 2027", "image": B + "images/eye-nurse-decoded-cover.jpg", "url": AMZ_IN.split('?')[0],
 "identifier": {"@type": "PropertyValue", "propertyID": "ASIN", "value": ASIN}}
t, n = re.subn(r'<script type="application/ld\+json">\s*\{\s*"@context": "https://schema.org",\s*"@type": "Book".*?</script>', lambda m: '<script type="application/ld+json">\n' + json.dumps(book, indent=1, ensure_ascii=False) + '\n</script>', t, count=1, flags=re.S); assert n == 1
a = t.index('<p class="lead">'); b = t.index('<div class="cite-box"')
t = t[:a] + open('/home/claude/work/eyenurse-body.html', encoding='utf-8').read() + '\n' + t[b:]
rel = [('ophthalmic-nurse-study-course.html', 'Ophthalmic nursing study course'), ('ophthalmic-nurse-mock-test.html', 'Free ophthalmic nursing mock test'), ('ophthalmic-nurse-career-guide.html', 'Ophthalmic nurse career guide'), ('allied-eye-care.html', 'Allied Eye Care')]
relh = '<ul class="list-unstyled">\n' + '\n'.join(f'          <li><a href="{u}">{x}</a></li>' for u, x in rel) + '\n  </ul>'
t, n = re.subn(r'(<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*)<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + relh, t, count=1, flags=re.S); assert n == 1
t = market_nursing(t)
# leftover OphthTech-specific text outside the series paragraph, author line and footer?
left = [m.start() for m in re.finditer(r'ophthtech-decoded-sample|OphthTech Decoded: Ophthalmic Technician', t)]
assert not left, left
open('eye-nurse-decoded.html', 'w', encoding='utf-8').write(t); print('built eye-nurse-decoded.html')
# books.json
p = 'book-carousel/books.json'; bk = json.load(open(p, encoding='utf-8'))
if not any(x['title'].startswith('Eye Nurse Decoded') for x in bk):
    i = next(k for k, x in enumerate(bk) if 'OphthTech' in x['title']) + 1
    bk.insert(i, {'title': 'Eye Nurse Decoded: CRNO and Ophthalmic Nursing Exam MCQs', 'subtitle': '3,000 original MCQs, 70 OSCE stations and 350 viva questions with explanations',
                  'cover': 'images/eye-nurse-decoded-cover.jpg', 'amazonUrl': AMZ_IN, 'category': 'Allied eye care', 'featured': False})
    json.dump(bk, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('books.json added')
