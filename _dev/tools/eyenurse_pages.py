# Eye Nurse Decoded on the book catalogue pages (idempotent).
import sys, re, os
sys.path.insert(0, '/home/claude/tools')
from eyenurse_common import *
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
def edit(f, fn):
    t = open(f, encoding='utf-8').read(); n = fn(t)
    if n != t: open(f, 'w', encoding='utf-8').write(n); print('edited', f)
    else: print('unchanged', f)
def after(t, anchor, add, guard):
    if guard in t: return t
    assert anchor in t, anchor[:80]; return t.replace(anchor, anchor + add, 1)
OT_PROMO_RX = re.compile(r'<div class="book-promo ophthtech-promo"[^>]*>.*?</div></div></div>', re.S)
def promo_after_ot(t, pid=''):
    if 'eyenurse-promo' in t: return t
    m = OT_PROMO_RX.search(t); assert m
    p = PROMO.replace('<div class="book-promo eyenurse-promo">', '<div class="book-promo eyenurse-promo"' + (f' id="{pid}"' if pid else '') + ' style="margin-top:8px;">')
    return t[:m.end()] + p + t[m.end():]
# 1. decoded series: table row and promo
ROW_OT = '<tr><td><a href="ophthtech-decoded.html">OphthTech Decoded (3,140 MCQs, 78 OSCE stations, 375 viva questions)</a></td><td>Ophthalmic technician, assistant and imaging: COA, COT, COMT, CRA, OCT-C; India and Gulf technician exams</td><td>International</td></tr>'
ROW_EN = '<tr><td><a href="eye-nurse-decoded.html">Eye Nurse Decoded (3,000 MCQs, 70 OSCE stations, 350 viva questions)</a></td><td>Ophthalmic nursing: CRNO certification, nursing posts, interviews and competency assessments</td><td>International</td></tr>'
edit('decoded-series-ophthalmology-exam-books.html', lambda t: promo_after_ot(after(t, ROW_OT, ROW_EN, ROW_EN)))
# 2. My Kindle books
edit('mykindlebooks.html', lambda t: promo_after_ot(t, 'eye-nurse-decoded'))
# 3. Book chooser: button, card, table row
BTN_OT = '<button type="button" class="bp-btn bc-pick" data-i="9" style="margin:3px">Ophthalmic technician and imaging (COA, COT, CRA, OCT-C, India, Gulf)</button>'
BTN_EN = '\n<button type="button" class="bp-btn bc-pick" data-i="10" style="margin:3px">Ophthalmic nursing (CRNO, nursing posts and interviews)</button>'
CARD_EN = ('<div class="bc-card" data-i="10" style="display:none;border:1px solid #d6e0ea;border-left:4px solid var(--brand-accent);border-radius:6px;padding:14px 18px;margin:12px 0">'
 '<p class="mb-1" style="font-size:13px;color:#6b7785">Ophthalmic nursing: CRNO certification, nursing posts, interviews and competency assessments · International</p>'
 '<p class="mb-2" style="font-size:18px"><strong><a href="eye-nurse-decoded.html">Eye Nurse Decoded</a></strong></p>'
 '<p class="mb-2">3,000 original MCQs (with 2 CRNO-format mock exams), 70 OSCE stations and 350 viva questions.</p>'
 f'<p class="mb-2"><strong>Buy:</strong> <a href="{AMZ_IN}" target="_blank" rel="noopener sponsored">Amazon India</a> · <a href="eye-nurse-decoded.html">other countries</a></p>'
 '<p class="mb-0"><strong>Free on this site first:</strong> <a href="ophthalmic-nurse-study-course.html">ophthalmic nursing course</a>, <a href="ophthalmic-nurse-mock-test.html">free nursing mock tests</a>.</p></div>')
TROW_EN = '<tr><td>Ophthalmic nursing (CRNO, nursing posts and interviews)</td><td><a href="eye-nurse-decoded.html">Eye Nurse Decoded</a></td><td><a href="ophthalmic-nurse-study-course.html">ophthalmic nursing course</a>, <a href="ophthalmic-nurse-mock-test.html">free nursing mock tests</a></td></tr>'
def chooser(t):
    t = after(t, BTN_OT, BTN_EN, 'data-i="10" style="margin:3px"')
    if 'bc-card" data-i="10"' not in t:
        i = t.index('<div class="bc-card" data-i="8"'); t = t[:i] + CARD_EN + t[i:]
    if TROW_EN not in t:
        m = re.search(r'<tr><td>Ophthalmic technician and imaging \(COA.*?</tr>', t); assert m; t = t[:m.end()] + TROW_EN + t[m.end():]
    return t
edit('which-exam-book-chooser.html', chooser)
# 4. Author page: books row and list
def author(t):
    a = '<a href="ophthtech-decoded.html">OphthTech Decoded</a> (3,140 MCQs, technicians and imaging)'
    t = after(t, a, ' and <a href="eye-nurse-decoded.html">Eye Nurse Decoded</a> (3,000 MCQs, ophthalmic nursing)', 'Eye Nurse Decoded</a> (3,000 MCQs')
    t = t.replace(' and <a href="optom-decoded.html">OptomDecoded</a> (5,885 MCQs, optometry) and <a href="ophthtech-decoded.html">', ', <a href="optom-decoded.html">OptomDecoded</a> (5,885 MCQs, optometry), <a href="ophthtech-decoded.html">')
    li = 'viva questions for ophthalmic technician, assistant and imaging exams (COA, COT, COMT, CRA, OCT-C)</li>'
    return after(t, li, ' <li><a href="eye-nurse-decoded.html"><strong>Eye Nurse Decoded</strong></a>: 3,000 original MCQs, 70 OSCE stations and 350 viva questions for the CRNO and ophthalmic nursing exams and interviews</li>', '<strong>Eye Nurse Decoded</strong>')
edit('dr-dhaval-patel.html', author)
# 5. Mock tests: promo next to the allied field tiles (after the grid that holds the nursing tile)
def mocks(t):
    if 'eyenurse-promo' in t: return t
    i = t.index('href="ophthalmic-nurse-study-course.html"'); j = t.index('</div>', i) + 6
    return t[:j] + PROMO.replace('class="book-promo eyenurse-promo"', 'class="book-promo eyenurse-promo" style="margin-top:12px;"') + t[j:]
edit('mock-tests.html', mocks)
# 6. Blog home: Latest Updates note
NOTE = ('<div class="dr-note" id="eye-nurse-note" style="font-size:15px;padding:10px 14px"><b>New book for ophthalmic nurses:</b> '
        '<a href="eye-nurse-decoded.html">Eye Nurse Decoded</a>, 3,000 MCQs, 70 OSCE stations and 350 viva questions for the CRNO and nursing posts and interviews. '
        'Pair it with the free <a href="ophthalmic-nurse-study-course.html">ophthalmic nursing course</a>.</div>\n')
def home(t):
    if 'id="eye-nurse-note"' in t or 'id="latest-updates"' not in t: return t  # Latest Updates removed 25 Dec 2026
    i = t.index('<div class="dr-note" id="sim-new-note"'); return t[:i] + NOTE + t[i:]
edit('ophthalmology.html', home)
# 7. Nursing career guide and course hub: a short pointer line near the top of the content (besides the promo box)
PTR = '<p class="en-ptr" style="font-size:15px;background:#eef8f6;border-left:4px solid #2aa198;padding:8px 12px;border-radius:4px;"><strong>Preparing for the CRNO or a nursing interview?</strong> <a href="eye-nurse-decoded.html">Eye Nurse Decoded</a> has 3,000 practice MCQs with 2 CRNO-format mocks, 70 OSCE stations and 350 viva questions.</p>\n'
def ptr(t):
    if 'class="en-ptr"' in t: return t
    i = t.index('<p class="lead"') if '<p class="lead"' in t else None
    if i is None: return t
    j = t.index('</p>', i) + 4; return t[:j] + '\n' + PTR + t[j:]
for f in ['ophthalmic-nurse-study-course.html', 'ophthalmic-nurse-career-guide.html', 'ophthalmic-nurse-viva-osce.html']: edit(f, ptr)
