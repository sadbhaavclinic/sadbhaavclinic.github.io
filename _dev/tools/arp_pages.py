# From Autorefraction to Prescription: marketing on target pages, sitewide author line/footer, and catalogue pages (idempotent).
import sys, re, os, glob
sys.path.insert(0, '/home/claude/tools')
from arp_common import *
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
n = 0
for f in sorted(glob.glob('*.html')):
    t = open(f, encoding='utf-8').read(); o = market(f, t)
    if o != t: open(f, 'w', encoding='utf-8').write(o); n += 1
print('pages changed (targets + author line/footer):', n)
def edit(f, fn):
    t = open(f, encoding='utf-8').read(); n2 = fn(t)
    if n2 != t: open(f, 'w', encoding='utf-8').write(n2); print('edited', f)
    else: print('unchanged', f)
EN_PROMO_RX = re.compile(r'<div class="book-promo eyenurse-promo"[^>]*>.*?</div></div></div>', re.S)
def promo_after_en(t, pid=''):
    if 'arp-promo' in t: return t
    m = EN_PROMO_RX.search(t); assert m
    p = PROMO.replace('<div class="book-promo arp-promo">', '<div class="book-promo arp-promo"' + (f' id="{pid}"' if pid else '') + ' style="margin-top:8px;">')
    return t[:m.end()] + p + t[m.end():]
# 1. My Kindle books
edit('mykindlebooks.html', lambda t: promo_after_en(t, 'from-autorefraction-to-prescription'))
# 2. Author page
def author(t):
    a = ' and <a href="eye-nurse-decoded.html">Eye Nurse Decoded</a> (3,000 MCQs, ophthalmic nursing)'
    if a in t and PAGE + '">From Autorefraction' not in t:
        t = t.replace(a, ', <a href="eye-nurse-decoded.html">Eye Nurse Decoded</a> (3,000 MCQs, ophthalmic nursing) and <a href="' + PAGE + '">From Autorefraction to Prescription</a> (a practical handbook of clinical refraction)', 1)
    li = '350 viva questions for the CRNO and ophthalmic nursing exams and interviews</li>'
    g = '<strong>From Autorefraction to Prescription</strong>'
    if g not in t and li in t:
        t = t.replace(li, li + ' <li><a href="' + PAGE + '"><strong>From Autorefraction to Prescription</strong></a>: a practical handbook of clinical refraction, from the autorefractor reading to glasses patients can wear (book 1 of <em>Practical Eye Care: From Machine to Decision</em>)</li>', 1)
    return t
edit('dr-dhaval-patel.html', author)
# 3. Blog home: Latest Updates note
NOTE = ('<div class="dr-note" id="arp-note" style="font-size:15px;padding:10px 14px"><b>New book on refraction:</b> '
        '<a href="' + PAGE + '">From Autorefraction to Prescription</a>, a practical handbook for turning the autorefractor slip into glasses patients can wear. '
        'Practise with the free <a href="retinoscopy-simulator-practice.html">retinoscopy simulator</a> and the <a href="subjective-refraction-routine.html">step-by-step subjective refraction</a> guide.</div>\n')
def home(t):
    if 'id="arp-note"' in t or 'id="latest-updates"' not in t: return t  # Latest Updates removed 25 Dec 2026
    i = t.index('<div class="dr-note" id="eye-nurse-note"'); return t[:i] + NOTE + t[i:]
edit('ophthalmology.html', home)
