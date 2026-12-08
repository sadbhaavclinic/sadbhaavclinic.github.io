# From Autorefraction to Prescription (ASIN B0HL984HVR): images, book page, books.json. Idempotent (rebuilds the page from eye-nurse-decoded.html).
import sys, re, json, html, os
sys.path.insert(0, '/home/claude/tools')
from PIL import Image
from arp_common import *
site = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12'
os.chdir(site); B = 'https://www.sadbhaavclinic.com/'
os.makedirs('images', exist_ok=True)
src = Image.open('_dev/work/arp-cover-source.jpg').convert('RGB')
src.resize((600, 960), Image.LANCZOS).save('images/from-autorefraction-to-prescription-cover.jpg', quality=86, optimize=True, progressive=True)
src.resize((200, 320), Image.LANCZOS).save('images/from-autorefraction-to-prescription-thumb.jpg', quality=86, optimize=True)
bg = Image.new('RGB', (1200, 630), src.getpixel((20, 20))); c = src.resize((375, 600), Image.LANCZOS)
bg.paste(c, ((1200 - 375) // 2, 15)); bg.save('images/from-autorefraction-to-prescription.jpg', quality=86, optimize=True, progressive=True)
t = open('eye-nurse-decoded.html', encoding='utf-8').read()
old_title = re.search(r'<title>(.*?) \| RPC Rounds</title>', t).group(1)
old_desc = re.search(r'<meta name="description" content="([^"]*)"', t).group(1)
TITLE = 'From Autorefraction to Prescription: A Practical Handbook of Clinical Refraction by Dr Dhaval Patel'
DESC = 'From Autorefraction to Prescription by Dr Dhaval Patel: how to check an autorefractor reading with retinoscopy, refine it with subjective refraction and prescribe glasses patients can wear. For ophthalmologists, optometrists and trainees.'
def rep(a, b, mn=1):
    global t; n = t.count(a); assert n >= mn, (a[:70], n); t = t.replace(a, b)
rep(old_title, html.escape(TITLE, quote=False), 3)
rep(old_desc, html.escape(DESC, quote=True), 2)
rep(B + 'eye-nurse-decoded.html', B + PAGE, 2)
t = t.replace('images/eye-nurse-decoded.jpg', 'images/from-autorefraction-to-prescription.jpg')
t, n = re.subn(r'"dateModified": "[^"]*"', '"dateModified": "2026-12-07"', t); assert n == 1
t, n = re.subn(r'"datePublished": "[^"]*"', '"datePublished": "2026-12-07"', t); assert n == 1
t = t.replace('Last updated: November 2026', 'Last updated: December 2026').replace('Updated November 2026.', 'Updated December 2026.')
book = {"@context": "https://schema.org", "@type": "Book", "name": "From Autorefraction to Prescription",
 "alternateName": "A Practical Handbook of Clinical Refraction",
 "isPartOf": {"@type": "BookSeries", "name": "Practical Eye Care: From Machine to Decision"}, "position": 1,
 "author": {"@type": "Person", "name": "Dr Dhaval Patel", "url": B + "dr-dhaval-patel.html"}, "bookFormat": "https://schema.org/EBook", "inLanguage": "en-GB",
 "image": B + "images/from-autorefraction-to-prescription-cover.jpg", "url": AMZ_IN.split('?')[0],
 "identifier": {"@type": "PropertyValue", "propertyID": "ASIN", "value": ASIN}}
t, n = re.subn(r'<script type="application/ld\+json">\s*\{\s*"@context": "https://schema.org",\s*"@type": "Book".*?</script>', lambda m: '<script type="application/ld+json">\n' + json.dumps(book, indent=1, ensure_ascii=False) + '\n</script>', t, count=1, flags=re.S); assert n == 1
kin = re.search(r'<div class="kin-note".*?</div>', t, re.S).group(0)
body = open('_dev/work/arp-body.html', encoding='utf-8').read().replace('<!--KIN-NOTE-->', kin).replace('%%OVBTNS%%', OVBTNS)
a = t.index('<p class="lead">'); b = t.index('<div class="cite-box"')
t = t[:a] + body + '\n' + PROMO + '\n\n' + t[b:]
t, n = re.subn(r'<p class="rpc-aud" data-aud="A">.*?</p>', '<p class="rpc-aud" data-aud="POTA">For: <a href="for-pg-residents.html">PG residents</a> · <a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a> · <a href="optometry.html">Optometrists</a> · <a href="allied-eye-care.html">Allied eye-care staff</a></p>', t, count=1); assert n == 1
# top strip: point at this book
t = re.sub(r'<a href="eye-nurse-decoded.html" class="mr-3">.*?</a>', '<a href="' + PAGE + '" class="mr-3"><span class="fa fa-lightbulb-o mr-1"></span> <strong>New:</strong> From Autorefraction to Prescription</a>', t, count=1)
rel = [('subjective-refraction-routine.html', 'Subjective refraction, step by step'), ('retinoscopy-simulator-practice.html', 'Retinoscopy simulator'), ('spectacle-non-tolerance-troubleshooting.html', 'Spectacle complaints: troubleshooting'), ('optometry.html', 'Optometry hub')]
relh = '<ul class="list-unstyled">\n' + '\n'.join(f'          <li><a href="{u}">{x}</a></li>' for u, x in rel) + '\n  </ul>'
t, n = re.subn(r'(<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*)<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + relh, t, count=1, flags=re.S); assert n == 1
# sidebar: only this book's card, then the OptomDecoded card
CARDS = [m.group(0) for m in CARD_RX.finditer(t)]
a, b = CARDS and (t.index(CARDS[0]), t.index(CARDS[-1]) + len(CARDS[-1]))
import optom_common as OC
t = t[:a] + SIDEBAR + OC.SIDEBAR + t[b:]
t = sitewide(t)
left = [m.start() for m in re.finditer(r'eyenurse-promo|ophthalmic-nurse-study|CRNO\)|CRNO-format', t)]
assert not left, [t[i-80:i+40] for i in left]
open(PAGE, 'w', encoding='utf-8').write(t); print('built', PAGE)
p = 'book-carousel/books.json'; bk = json.load(open(p, encoding='utf-8'))
if not any(x['title'].startswith(NAME) for x in bk):
    i = next(k for k, x in enumerate(bk) if x['title'].startswith('OptomDecoded')) + 1
    bk.insert(i, {'title': NAME, 'subtitle': 'A practical handbook of clinical refraction', 'cover': 'images/from-autorefraction-to-prescription-cover.jpg', 'amazonUrl': AMZ_IN, 'category': 'Optometrists', 'featured': True})
    json.dump(bk, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('books.json added')
