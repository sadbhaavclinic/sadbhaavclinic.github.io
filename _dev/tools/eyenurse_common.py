import re, sys
sys.path.insert(0, '/home/claude/tools')
from ophthtech_common import sidebar_only, SIDEBAR as OT_SIDEBAR, PROMO as OT_PROMO, STRIP_NEW as OT_STRIP, CARD_RX
ASIN = 'B0GX33F84L'
AMZ_IN = f'https://www.amazon.in/dp/{ASIN}?tag=dhavalb20-21'
AMZ_US = f'https://www.amazon.com/dp/{ASIN}?tag=dhavalb20-20'
AMZ_UK = f'https://www.amazon.co.uk/dp/{ASIN}?tag=dhavalb2007-21'
AMZ_AU = f'https://www.amazon.com.au/dp/{ASIN}'
AMZ_CA = f'https://www.amazon.ca/dp/{ASIN}?tag=dhavalb200c-20'
def A(url, txt, cls): return f'<a class="{cls}" href="{url}" target="_blank" rel="noopener sponsored">{txt}</a>'
BTNS = A(AMZ_IN, 'Amazon India', 'bp-btn') + A(AMZ_US, 'Amazon US', 'bp-btn bp-ghost') + A(AMZ_UK, 'Amazon UK', 'bp-btn bp-ghost') + A(AMZ_AU, 'Amazon Australia', 'bp-btn bp-ghost') + A(AMZ_CA, 'Amazon Canada', 'bp-btn bp-ghost')
PROMO = ('<div class="book-promo eyenurse-promo"><div class="bp-covers"><a href="eye-nurse-decoded.html"><img src="images/eye-nurse-decoded-thumb.jpg" alt="Eye Nurse Decoded: CRNO and Ophthalmic Nursing Exam MCQs book cover" width="74" height="118" loading="lazy"></a></div>'
 '<div><h3>New for ophthalmic nurses: Eye Nurse Decoded</h3><p>3,000 original MCQs (including 2 full CRNO-format mock exams), 70 OSCE stations and 350 viva questions for the CRNO and for ophthalmic nursing posts, interviews and competency assessments. Every option explained.</p>'
 '<div class="bp-btns">' + BTNS + '<a class="bp-btn bp-ghost" href="eye-nurse-decoded.html">About the book</a></div></div></div>')
SIDEBAR = ('<a class="sidebar-okat sidebar-dec" href="eye-nurse-decoded.html" aria-label="Eye Nurse Decoded, the CRNO and ophthalmic nursing exam book by Dr Dhaval Patel">\n'
 '  <div class="so-covers"><img src="images/eye-nurse-decoded-thumb.jpg" alt="" width="200" height="320" loading="lazy"></div>\n'
 '  <strong>New: Eye Nurse Decoded</strong>\n'
 '  <span>3,000 MCQs, 70 OSCE stations and 350 viva questions for the CRNO and ophthalmic nursing exams and interviews.</span><br>\n'
 '  <em>See the book &rarr;</em>\n</a>\n')
STRIP = '<a href="eye-nurse-decoded.html" class="mr-3"><span class="fa fa-lightbulb-o mr-1"></span> <strong>New:</strong> Eye Nurse Decoded for CRNO and nursing exams</a>'
OT_PROMO_RX = re.compile(r'<div class="book-promo ophthtech-promo">.*?</div></div></div>', re.S)
# sitewide: author line and footer
AUTH_OLD = '<a href="ophthtech-decoded.html">OphthTech Decoded</a> (technician and imaging exams), '
AUTH_NEW = AUTH_OLD + '<a href="eye-nurse-decoded.html">Eye Nurse Decoded</a> (CRNO and ophthalmic nursing), '
FOOT_OLD = '<li><a href="ophthtech-decoded.html"><span class="fa fa-chevron-right mr-2"></span>OphthTech Decoded (technicians)</a></li>'
FOOT_NEW = FOOT_OLD + '\n                <li><a href="eye-nurse-decoded.html"><span class="fa fa-chevron-right mr-2"></span>Eye Nurse Decoded (nurses)</a></li>'

def sitewide(t):
    if AUTH_OLD in t and 'eye-nurse-decoded.html">Eye Nurse Decoded</a> (CRNO' not in t: t = t.replace(AUTH_OLD, AUTH_NEW)
    if FOOT_OLD in t and 'Eye Nurse Decoded (nurses)</a></li>' not in t: t = t.replace(FOOT_OLD, FOOT_NEW)
    return t

def market_nursing(t):
    """Nursing pages: Eye Nurse Decoded replaces OphthTech in the body promo, the top strip and the sidebar."""
    if 'eyenurse-promo' not in t:
        t2, n = OT_PROMO_RX.subn(PROMO, t, count=1)
        if n: t = t2
        else:
            i = t.find('<div class="cite-box"')
            if i > 0: t = t[:i] + PROMO + '\n' + t[i:]
    else: t = OT_PROMO_RX.sub('', t)
    t = t.replace(OT_STRIP, STRIP)
    t = sidebar_only(t, [SIDEBAR])
    return sitewide(t)

def market_both(t):
    """Mixed allied pages (hub, careers, OT assistant): OphthTech and Eye Nurse side by side."""
    if 'eyenurse-promo' not in t:
        m = OT_PROMO_RX.search(t)
        if m: t = t[:m.end()] + PROMO + t[m.end():]
        else:
            i = t.find('<div class="cite-box"')
            if i > 0: t = t[:i] + PROMO + '\n' + t[i:]
    cards = [m.group(0) for m in CARD_RX.finditer(t)]
    if cards and not any('eye-nurse-decoded.html' in c for c in cards): t = sidebar_only(t, cards + [SIDEBAR])
    return sitewide(t)

NURSING = lambda f: f.startswith('ophthalmic-nurs') or f == 'eye-nurse-decoded.html'
BOTH = {'allied-eye-care.html', 'eye-care-careers.html', 'eye-ot-assistant-guide.html'}
