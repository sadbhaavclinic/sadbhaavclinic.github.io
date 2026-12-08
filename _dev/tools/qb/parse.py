import re, json, sys
import pdfplumber
SEC = {'BS': 'Basic Sciences', 'OP': 'Optics, Refraction & Low Vision', 'IN': 'Instruments, Imaging & Investigations',
       'CO': 'Cornea, Ocular Surface & Refractive Surgery', 'LC': 'Lens & Cataract', 'GL': 'Glaucoma', 'UV': 'Uvea & Ocular Inflammation',
       'RE': 'Retina & Vitreous', 'TR': 'Ocular Trauma', 'NO': 'Neuro-ophthalmology', 'SQ': 'Strabismus & Paediatric Ophthalmology',
       'OL': 'Oculoplasty, Orbit & Lacrimal', 'ON': 'Ocular Oncology', 'SY': 'Systemic Disease & General Topics', 'CM': 'Community Ophthalmology'}
pdf = pdfplumber.open(sys.argv[1])
rows = []  # (page, top, x0, text, size)
for pi, page in enumerate(pdf.pages):
    if pi < 3: continue
    words = page.extract_words(keep_blank_chars=False, use_text_flow=False, extra_attrs=['size'])
    lines = {}
    for w in words:
        key = round(w['top'] / 2)
        lines.setdefault(key, []).append(w)
    for k in sorted(lines):
        ws = sorted(lines[k], key=lambda w: w['x0'])
        rows.append((pi, ws[0]['top'], ws, max(w['size'] for w in ws)))
Q = []; topic = None; blocks = []
# Build items: lines in text column (x0 > 90) and code tokens (x0 < 90)
items = []
for pi, top, ws, size in rows:
    code_ws = [w for w in ws if w['x0'] < 95]
    text_ws = [w for w in ws if w['x0'] >= 95]
    ctext = ' '.join(w['text'] for w in code_ws)
    ttext = ' '.join(w['text'] for w in text_ws)
    items.append(dict(p=pi, top=top, code=ctext, text=ttext, size=size, x=ws[0]['x0']))
# group into blocks separated by vertical gap > 9
cur = []; out = []
def flush():
    if cur: out.append(list(cur)); cur.clear()
prev = None
for it in items:
    if prev and (it['p'] != prev['p'] or it['top'] - prev['top'] > 16):
        flush()
    cur.append(it); prev = it
flush()
for b in out:
    codes = [re.match(r'^([A-Z]{2}) (\d+)$', it['code']) for it in b]
    codes = [c for c in codes if c and c.group(1) in SEC]
    full = ' '.join((it['code'] + ' ' + it['text']).strip() for it in b).strip()
    if len(codes) == 1:
        txt = ' '.join(it['text'] for it in b if it['text']).strip()
        hy = 'HIGH-YIELD' in txt; dnb = 'DNB / UNIV' in txt
        txt = txt.replace('HIGH-YIELD', '').replace('DNB / UNIV', '').strip()
        Q.append(dict(code=codes[0].group(1), n=int(codes[0].group(2)), topic=topic, text=re.sub(r'\s+', ' ', txt), hy=hy, dnb=dnb))
    elif len(codes) == 0:
        if len(b) == 1 and b[0]['size'] > 10.5 and len(full) < 80 and not re.search(r'questions|SECTION|^\d+$', full):
            topic = full
    else:
        print('MULTI', full[:120])
json.dump(Q, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(Q), Counter(q['code'] for q in Q), sum(q['hy'] for q in Q))
