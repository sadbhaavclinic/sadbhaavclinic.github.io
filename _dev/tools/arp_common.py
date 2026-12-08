# From Autorefraction to Prescription (ASIN B0HL984HVR, Practical Eye Care: From Machine to Decision, book 1). Shared marketing blocks. Idempotent.
import re
ASIN = 'B0HL984HVR'
PAGE = 'from-autorefraction-to-prescription.html'
NAME = 'From Autorefraction to Prescription'
AMZ_IN = f'https://www.amazon.in/dp/{ASIN}?tag=dhavalb20-21'
AMZ_US = f'https://www.amazon.com/dp/{ASIN}?tag=dhavalb20-20'
AMZ_UK = f'https://www.amazon.co.uk/dp/{ASIN}?tag=dhavalb2007-21'
AMZ_AU = f'https://www.amazon.com.au/dp/{ASIN}'
AMZ_CA = f'https://www.amazon.ca/dp/{ASIN}?tag=dhavalb200c-20'
def A(url, txt, cls): return f'<a class="{cls}" href="{url}" target="_blank" rel="noopener sponsored">{txt}</a>'
BTNS = A(AMZ_IN, 'Amazon India', 'bp-btn') + A(AMZ_US, 'Amazon US', 'bp-btn bp-ghost') + A(AMZ_UK, 'Amazon UK', 'bp-btn bp-ghost') + A(AMZ_AU, 'Amazon Australia', 'bp-btn bp-ghost') + A(AMZ_CA, 'Amazon Canada', 'bp-btn bp-ghost')
OVBTNS = A(AMZ_IN, 'Get the book: Amazon India', 'ov-btn ov-buy') + A(AMZ_US, 'Amazon US', 'ov-btn') + A(AMZ_UK, 'Amazon UK', 'ov-btn') + A(AMZ_AU, 'Amazon Australia', 'ov-btn') + A(AMZ_CA, 'Amazon Canada', 'ov-btn')
PROMO = ('<div class="book-promo arp-promo"><div class="bp-covers"><a href="' + PAGE + '"><img src="images/from-autorefraction-to-prescription-thumb.jpg" alt="From Autorefraction to Prescription: A Practical Handbook of Clinical Refraction book cover" width="74" height="118" loading="lazy"></a></div>'
 '<div><h3>New: From Autorefraction to Prescription</h3><p>A practical handbook of clinical refraction: get a reliable autorefractor reading, check it with retinoscopy, refine it with a step-by-step subjective refraction, and turn it into glasses the patient will wear. With worked cases, checklists and a guide to spectacle complaints.</p>'
 '<div class="bp-btns">' + BTNS + '<a class="bp-btn bp-ghost" href="' + PAGE + '">About the book</a></div></div></div>')
SIDEBAR = ('<a class="sidebar-okat sidebar-dec sidebar-arp" href="' + PAGE + '" aria-label="From Autorefraction to Prescription, a practical handbook of clinical refraction by Dr Dhaval Patel">\n'
 '  <div class="so-covers"><img src="images/from-autorefraction-to-prescription-thumb.jpg" alt="" width="200" height="320" loading="lazy"></div>\n'
 '  <strong>New: From Autorefraction to Prescription</strong>\n'
 '  <span>From the autorefractor slip to glasses patients can wear: retinoscopy, subjective refraction, prescribing pearls and spectacle complaints.</span><br>\n'
 '  <em>See the book &rarr;</em>\n</a>\n')
PROMO_RX = re.compile(r'<div class="book-promo (optom-promo|ophthtech-promo|eyenurse-promo)"[^>]*>.*?</div></div></div>', re.S)
CARD_RX = re.compile(r'<a class="sidebar-okat[^"]*" href="([^"]+)"[^>]*>.*?</a>\s*', re.S)

# Pages that carry the body promo and (except allied A pages) a sidebar card.
TARGETS = """retinoscopy-simulator-practice retinoscopy-tips subjective-refraction-routine jackson-cross-cylinder
cycloplegic-refraction-children paediatric-cycloplegic-eye-drops-guide paediatric-glasses-prescribing accommodation-testing
near-point-accommodation-convergence-npa-npc accommodative-anomalies-vision-therapy refraction-calculators
spectacle-prescription-generator spectacle-transposition-tool spectacle-non-tolerance-troubleshooting
spectacle-lens-designs-progressives spectacle-lens-materials-coatings spectacle-lens-types-order-guide spectacle-dispensing-reference
frame-selection-spectacle-fitting focimeter-lensometer-simulator lensometer-focimeter-guide optics-for-optometrists optometry
optom-decoded night-myopia-pseudomyopia-myopic-shift md-ophthalmology-theory-questions-optics-refraction prisms-in-practice
refraction-certificate-guide geriatric-optometry paediatric-optometry optometry-case-record-template for-practising-ophthalmologists
starting-private-eye-practice-india day-one-eye-opd-checklist opd-simulator childrens-eye-examination-simulator myopia-control-2026
keratometry-in-every-patient digital-vision-chart-features-guide ico-optics-refraction-instruments-mock-test
ophthalmic-technician-viva-practical ophthalmic-technician-mock-test-3 ophthalmic-technician-exam-guide
dispensing-optician-m2-prescriptions-transposition-effective-power dispensing-optician-m8-fitting-adjustments-repairs-non-tolerance""".split()
TARGETS = {f + '.html' for f in TARGETS}

AUTH_OLD = '<a href="eye-nurse-decoded.html">Eye Nurse Decoded</a> (CRNO and ophthalmic nursing), '
AUTH_NEW = AUTH_OLD + '<a href="' + PAGE + '">From Autorefraction to Prescription</a> (clinical refraction), '
FOOT_OLD = '<li><a href="eye-nurse-decoded.html"><span class="fa fa-chevron-right mr-2"></span>Eye Nurse Decoded (nurses)</a></li>'
FOOT_NEW = FOOT_OLD + '\n                <li><a href="' + PAGE + '"><span class="fa fa-chevron-right mr-2"></span>From Autorefraction to Prescription (refraction)</a></li>'

def sitewide(t):
    if AUTH_OLD in t and PAGE + '">From Autorefraction to Prescription</a> (clinical' not in t: t = t.replace(AUTH_OLD, AUTH_NEW)
    if FOOT_OLD in t and 'From Autorefraction to Prescription (refraction)</a></li>' not in t: t = t.replace(FOOT_OLD, FOOT_NEW)
    return t

def add_promo(t):
    if 'arp-promo' in t: return t
    m = PROMO_RX.search(t)
    if m: return t[:m.end()] + PROMO.replace('class="book-promo arp-promo"', 'class="book-promo arp-promo" style="margin-top:8px;"') + t[m.end():]
    i = t.find('<div class="cite-box"')
    if i < 0: i = t.find('<div class="author-box')
    if i < 0: return t
    return t[:i] + PROMO + '\n' + t[i:]

def add_card(t):
    if 'sidebar-arp' in t: return t
    m = CARD_RX.search(t)
    if not m: return t
    return t[:m.start()] + SIDEBAR + t[m.start():]

def is_allied(t): return 'data-aud="A"' in t

def market(f, t):
    """Target pages: body promo; sidebar card first among the book cards (not on allied A pages, whose sidebar is OphthTech only)."""
    if f not in TARGETS: return sitewide(t)
    t = add_promo(t)
    if not is_allied(t): t = add_card(t)
    return sitewide(t)
