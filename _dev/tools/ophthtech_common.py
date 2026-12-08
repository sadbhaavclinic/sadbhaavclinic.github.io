import re
ASIN = 'B0HQYBNSG9'
AMZ_IN = f'https://www.amazon.in/dp/{ASIN}?tag=dhavalb20-21'
AMZ_US = f'https://www.amazon.com/dp/{ASIN}?tag=dhavalb20-20'
AMZ_UK = f'https://www.amazon.co.uk/dp/{ASIN}?tag=dhavalb2007-21'
AMZ_AU = f'https://www.amazon.com.au/dp/{ASIN}'
AMZ_CA = f'https://www.amazon.ca/dp/{ASIN}?tag=dhavalb200c-20'
def A(url, txt, cls): return f'<a class="{cls}" href="{url}" target="_blank" rel="noopener sponsored">{txt}</a>'
PROMO = ('<div class="book-promo ophthtech-promo"><div class="bp-covers"><a href="ophthtech-decoded.html"><img src="images/ophthtech-decoded-thumb.jpg" alt="OphthTech Decoded: Ophthalmic Technician, Assistant and Imaging book cover" width="74" height="118" loading="lazy"></a></div>'
 '<div><h3>New for technicians and imaging staff: OphthTech Decoded</h3><p>3,140 original MCQs, 78 OSCE stations and 375 viva questions for COA, COT, COMT, CRA and OCT-C, and technician recruitment and licensing exams in India and the Gulf. Every option explained.</p>'
 '<div class="bp-btns">' + A(AMZ_IN, 'Amazon India', 'bp-btn') + A(AMZ_US, 'Amazon US', 'bp-btn bp-ghost') + A(AMZ_UK, 'Amazon UK', 'bp-btn bp-ghost') + A(AMZ_AU, 'Amazon Australia', 'bp-btn bp-ghost') + A(AMZ_CA, 'Amazon Canada', 'bp-btn bp-ghost')
 + '<a class="bp-btn bp-ghost" href="ophthtech-decoded.html#free-mocks">4 free sample mocks</a></div></div></div>')
SIDEBAR = ('<a class="sidebar-okat sidebar-dec" href="ophthtech-decoded.html" aria-label="OphthTech Decoded, the ophthalmic technician and imaging exam book by Dr Dhaval Patel">\n'
 '  <div class="so-covers"><img src="images/ophthtech-decoded-thumb.jpg" alt="" width="200" height="320" loading="lazy"></div>\n'
 '  <strong>New: OphthTech Decoded</strong>\n'
 '  <span>3,140 MCQs, 78 OSCE stations and 375 viva questions for COA, COT, CRA, OCT-C and technician exams in India and the Gulf.</span><br>\n'
 '  <em>See the book &rarr;</em>\n</a>\n')
STRIP_OPTOM = '<a href="optom-decoded.html" class="mr-3"><span class="fa fa-lightbulb-o mr-1"></span> <strong>New:</strong> OptomDecoded for optometry licensing exams</a>'
STRIP_OLD = '<a href="decoded-series-ophthalmology-exam-books.html" class="mr-3"><span class="fa fa-lightbulb-o mr-1"></span> <strong>New:</strong> FICO, OKAP &amp; ABO and FEBO Decoded</a>'
STRIP_NEW = '<a href="ophthtech-decoded.html" class="mr-3"><span class="fa fa-lightbulb-o mr-1"></span> <strong>New:</strong> OphthTech Decoded for technician and imaging exams</a>'
OPTOM_PROMO_RX = re.compile(r'<div class="book-promo optom-promo">.*?</div></div></div>', re.S)
CTA_RX = re.compile(r'<div class="rpc-cta" style="background:#fdf6ee;[^"]*">\s*<p[^>]*>📘.*?</p>\s*</div>', re.S)
CARD_RX = re.compile(r'<a class="sidebar-okat[^"]*" href="([^"]+)"[^>]*>.*?</a>\s*', re.S)
# sitewide (all pages)
AUTH_OLD = '<a href="optom-decoded.html">OptomDecoded</a> (optometry licensing exams), '
AUTH_NEW = AUTH_OLD + '<a href="ophthtech-decoded.html">OphthTech Decoded</a> (technician and imaging exams), '
FOOT_OLD = '<li><a href="optom-decoded.html"><span class="fa fa-chevron-right mr-2"></span>OptomDecoded (optometry)</a></li>'
FOOT_NEW = FOOT_OLD + '\n                <li><a href="ophthtech-decoded.html"><span class="fa fa-chevron-right mr-2"></span>OphthTech Decoded (technicians)</a></li>'

def sidebar_only(t, keep):
    """Remove every book card from the sidebar, then insert the cards in keep (list of html) where the first card was."""
    ms = list(CARD_RX.finditer(t))
    if not ms: return t
    a, b = ms[0].start(), ms[-1].end()
    return t[:a] + ''.join(keep) + t[b:]

def sitewide(t):
    if AUTH_OLD in t and 'ophthtech-decoded.html">OphthTech Decoded</a> (technician' not in t: t = t.replace(AUTH_OLD, AUTH_NEW)
    if FOOT_OLD in t and 'OphthTech Decoded (technicians)</a></li>' not in t: t = t.replace(FOOT_OLD, FOOT_NEW)
    return t

def market_allied(t, optom_card=None):
    """Allied pages: OphthTech promo in the body, strip, and sidebar showing only OphthTech (plus OptomDecoded if optom_card given)."""
    if 'ophthtech-promo' not in t:
        t2, n = OPTOM_PROMO_RX.subn(PROMO, t, count=1)
        if not n: t2, n = CTA_RX.subn(PROMO, t, count=1)
        if n: t = t2
        else:
            i = t.find('<div class="cite-box"')
            if i > 0: t = t[:i] + PROMO + '\n' + t[i:]
    t = t.replace(STRIP_OPTOM, STRIP_NEW).replace(STRIP_OLD, STRIP_NEW)
    t = sidebar_only(t, [SIDEBAR] + ([optom_card] if optom_card else []))
    return sitewide(t)
