import re, glob, os, sys
S = '/home/claude/site/sad website copy 12'
os.chdir(S)
log = []

def rw(f, fn):
    t = open(f, encoding='utf-8').read(); n = fn(t)
    if n != t: open(f, 'w', encoding='utf-8').write(n); log.append(f)
    return n != t

def rep(t, a, b, f, cnt=1):
    if a not in t and b.replace(a, '') in t: return t
    assert t.count(a) >= 1, (f, a[:80])
    return t.replace(a, b) if cnt == 0 else t.replace(a, b, cnt)

# ---------- 1. counters: real numbers, no count-up from zero ----------
VAL = {'40000': '40,000', '25000': '25,000', '5000': '5,000', '15': '15'}
def counters(t):
    t = re.sub(r'<strong class="number"( id="counter-years-experience")? data-number="15">[^<]*</strong>',
               r'<strong class="cnum exp-years"\1>15</strong>', t)
    t = re.sub(r'<strong class="number"( id="[^"]*")? data-number="(\d+)">[^<]*</strong>',
               lambda m: f'<strong class="cnum"{m.group(1) or ""}>{VAL[m.group(2)]}</strong>', t)
    return t
for f in ['index.html', 'aboutus.html', 'gallery.html']:
    rw(f, counters)

# ---------- CSS ----------
CSS = '''
/* 24 Nov 2026 (b): counters, contrast, visit and directions panels, reviewed line */
body.theme-clinic .ftco-counter .text strong.cnum{font-weight:600;font-size:30px;color:#fff;display:inline}
body.theme-clinic .ftco-counter .block-18 .text span{color:#FFF6EC!important;font-weight:500;opacity:1}
body.theme-clinic .cr-visit{background:#FFF8F2;border:1px solid #F1DCCB;border-radius:16px;padding:28px 26px;margin:10px 0 34px}
body.theme-clinic .cr-visit h2{font-size:clamp(24px,2.6vw,32px);color:#5B2410;margin:0 0 6px;font-weight:700}
body.theme-clinic .cr-visit .cr-visit-lead{color:#4a3a31;margin:0 0 18px;font-size:16.5px}
body.theme-clinic .cr-visit-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
body.theme-clinic .cr-visit-card{background:#fff;border:1px solid #F1DCCB;border-radius:12px;padding:16px 18px}
body.theme-clinic .cr-visit-card h3{font-size:17px;color:#7A3212;margin:0 0 8px;font-weight:700}
body.theme-clinic .cr-visit-card p,body.theme-clinic .cr-visit-card li{font-size:15px;color:#3b2f28;line-height:1.55}
body.theme-clinic .cr-visit-card ul{padding-left:18px;margin:0}
body.theme-clinic .cr-visit-card p:last-child{margin-bottom:0}
body.theme-clinic .cr-visit a{color:#A3430F;text-decoration:underline;font-weight:600}
body.theme-clinic .cr-visit-photos{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-top:18px}
body.theme-clinic .cr-visit-photos figure{margin:0}
body.theme-clinic .cr-visit-photos img{width:100%;height:150px;object-fit:cover;border-radius:10px;display:block;background:#EED9C8}
body.theme-clinic .cr-visit-photos figcaption{font-size:13px;color:#6b5547;margin-top:6px}
body.theme-clinic .cr-visit-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
body.theme-clinic .cr-visit-actions a{background:#C9530C;color:#fff!important;text-decoration:none!important;padding:10px 18px;border-radius:999px;font-weight:600}
body.theme-clinic .cr-visit-actions a.alt{background:#fff;color:#7A3212!important;border:1px solid #C9530C}
body.theme-clinic .cr-reviewed{font-size:13.5px;color:#6b5547;margin:6px 0 22px;padding-top:10px;border-top:1px solid #F1DCCB}
body.theme-clinic .cr-reviewed a{color:#A3430F;text-decoration:underline}
'''
def css(t):
    if 'strong.cnum' in t: return t
    return t + CSS
rw('css/clinic-refresh.css', css)
for f in glob.glob('*.html'):
    rw(f, lambda t: t.replace('clinic-refresh.css?v=20261124"', 'clinic-refresh.css?v=20261124b"'))

# ---------- 3/4. department headings ----------
rw('eyedepartment.html', lambda t: rep(rep(t,
   '<h1 class="mb-0 bread">Dr Dhaval Patel MD, AIIMS New Delhi</h1>',
   '<h1 class="mb-0 bread">Eye Department: cataract, LASIK, glaucoma, retina and children’s eye care</h1>', 'eye'),
   '<h2 class="mb-0 bread h3">Modern equipment for every eye test and surgery, under one roof</h2>',
   '<h2 class="mb-0 bread h3">Led by Dr Dhaval Patel, MD (AIIMS, New Delhi). Every eye test and operation done here, under one roof.</h2>', 'eye'))
rw('dentaldepartment.html', lambda t: rep(rep(t,
   '<h1 class="mb-0 bread">Dr Dhara Patel MDS (Endodontics)</h1>',
   '<h1 class="mb-0 bread">Dental Department: root canals, implants, braces and children’s dentistry</h1>', 'den'),
   '<h2 class="mb-0 bread h3">All Types of Dental Treatment available with latest technology</h2>',
   '<h2 class="mb-0 bread h3">Led by Dr Dhara Patel, MDS (Endodontics). Gentle treatment, explained before we start.</h2>', 'den'))

# ---------- 5. remove duplicate GIC sidebar card where the GIC band is present ----------
def gicside(t):
    if 'class="gic-band"' not in t: return t
    return re.sub(r'<div class="cr-side-card gic-side-card".*?</div>\s*', '', t, count=1, flags=re.S)
n5 = 0
for f in glob.glob('*.html'):
    t = open(f, encoding='utf-8').read()
    if 'gic-side-card' in t:
        m = re.search(r'<div class="cr-side-card gic-side-card"(.*?)</div>', t, re.S)
        if m and '<div' in m.group(1): print('nested div in gic card', f); continue
        if rw(f, gicside): n5 += 1
print('gic side cards removed', n5)

# ---------- 9/10. first visit + how to reach ----------
MAPS = 'https://www.google.com/maps/dir/?api=1&amp;destination=Sadbhaav+Eye+%26+Dental+Clinic%2C+Palladium+Business+Hub%2C+Motera%2C+Ahmedabad'
WA = 'https://api.whatsapp.com/send?phone=917016912180&amp;text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment.'
def photo(n, cap):
    return f'<figure><img src="images/Edits.{n:03d}.jpeg" alt="{cap}" loading="lazy" decoding="async" width="400" height="300"><figcaption>{cap}</figcaption></figure>'

REACH_CARDS = f'''<div class="cr-visit-card"><h3>Address</h3><p>SF 5-6, Second Floor, Palladium Business Hub, opposite PVR Cinema, above Pantaloons, Visat–Gandhinagar Highway, Motera, Ahmedabad 382424.</p></div>
<div class="cr-visit-card"><h3>Finding the building</h3><ul><li>Look for <b>Palladium Business Hub</b> on the Visat–Gandhinagar Highway in Motera, <b>opposite PVR Cinema</b>.</li><li>The clinic is on the <b>second floor, above Pantaloons</b> (units SF 5-6).</li><li>By auto-rickshaw or cab, ask for “Palladium, opposite PVR, Motera”.</li></ul></div>
<div class="cr-visit-card"><h3>Parking</h3><p>Free parking in Palladium’s two basement levels.</p><p>If you use a wheelchair or need help getting up to the clinic, call us before you arrive and our staff will meet you.</p></div>
<div class="cr-visit-card"><h3>Timings</h3><p>Monday to Saturday: 10:00 am to 1:00 pm and 5:00 pm to 8:00 pm.<br>Sunday: closed.</p><p>Call or WhatsApp <a href="tel:+917016912180">+91 70169 12180</a>.</p></div>'''
REACH_ACTIONS = f'<div class="cr-visit-actions"><a href="{MAPS}" target="_blank" rel="noopener">Get directions on Google Maps</a><a class="alt" href="{WA}" target="_blank" rel="noopener">Book on WhatsApp</a><a class="alt" href="tel:+917016912180">Call +91 70169 12180</a></div>'

def reach(h='h2', title='How to reach us'):
    return (f'<div class="cr-visit" id="how-to-reach"><{h}>{title}</{h}><p class="cr-visit-lead">We are in Motera, on the Visat–Gandhinagar Highway, a short drive from Sabarmati, Chandkheda, Koteshwar and Gandhinagar.</p>'
            f'<div class="cr-visit-grid">{REACH_CARDS}</div>'
            f'<div class="cr-visit-photos">{photo(1, "Outside the clinic")}{photo(6, "Reception")}{photo(7, "Waiting area")}</div>'
            f'{REACH_ACTIONS}</div>')

EYE_FIRST = f'''<div class="cr-visit" id="first-visit"><h2>Your first visit to the eye department</h2>
<p class="cr-visit-lead">A few simple things make your first eye check smoother. For the step-by-step journey, see <a href="your-visit-eye.html">your visit to the eye department</a>.</p>
<div class="cr-visit-grid">
<div class="cr-visit-card"><h3>How long it takes</h3><p>Allow about <b>1½ to 2 hours</b> for a first full eye check. If your pupils need dilating drops, they take 20–30 minutes to work before the doctor can examine the back of your eye.</p></div>
<div class="cr-visit-card"><h3>Dilating drops</h3><p>The drops blur near vision and make light uncomfortable for about 4–6 hours. <b>Do not drive yourself home</b>: come with someone, and bring sunglasses. <a href="dilating-eye-drops.html">More about dilating drops</a>.</p></div>
<div class="cr-visit-card"><h3>What to bring</h3><ul><li>Your current glasses (and contact lens box or details)</li><li>Old eye reports, prescriptions and scans</li><li>A list of all your medicines, especially blood thinners, diabetes and prostate medicines</li><li>Health insurance card, if surgery may be discussed</li></ul></div>
<div class="cr-visit-card"><h3>Good to know</h3><ul><li>Contact lens wearers coming for a glasses, LASIK or cataract check: ask us how many days to leave lenses out first.</li><li>Children: bring a favourite toy or snack; drops may be needed for an accurate glasses check.</li><li>Fees for the consultation and any test are told to you before anything is done. Tests such as OCT are done only when needed.</li></ul></div>
</div>
<div class="cr-visit-photos">{photo(6, "Reception")}{photo(17, "Optometrist room, where vision is tested")}{photo(19, "Dr Dhaval Patel’s consulting room")}</div>
<div class="cr-visit-actions"><a href="{WA}" target="_blank" rel="noopener">Book on WhatsApp</a><a class="alt" href="contactus.html#how-to-reach">How to reach us</a></div></div>'''

DEN_FIRST = f'''<div class="cr-visit" id="first-visit"><h2>Your first visit to the dental department</h2>
<p class="cr-visit-lead">A few simple things make your first dental visit smoother. For the step-by-step journey, see <a href="your-visit-dental.html">your visit to the dental department</a>.</p>
<div class="cr-visit-grid">
<div class="cr-visit-card"><h3>How long it takes</h3><p>Allow about <b>30 to 60 minutes</b> for a first check-up. A dental X-ray may be taken if the dentist needs to see the roots or the bone.</p></div>
<div class="cr-visit-card"><h3>What to bring</h3><ul><li>Old dental X-rays, OPG or reports</li><li>A list of all your medicines, especially blood thinners, diabetes and blood pressure medicines, and bone-strengthening medicines (bisphosphonates)</li></ul></div>
<div class="cr-visit-card"><h3>Tell the dentist if you</h3><ul><li>are pregnant or might be</li><li>have a heart condition, diabetes or a bleeding problem</li><li>have ever reacted to a local anaesthetic (numbing injection)</li><li>feel anxious about dental treatment: we will go at your pace</li></ul></div>
<div class="cr-visit-card"><h3>Good to know</h3><ul><li>Eat normally and brush before you come, unless told otherwise.</li><li>Children: see <a href="pediatric-dentistry.html">dentistry for children</a>.</li><li>Your treatment plan and its cost are explained before we start. Dental treatment is usually not covered by health insurance in India.</li></ul></div>
</div>
<div class="cr-visit-photos">{photo(6, "Reception")}{photo(41, "Dental treatment room")}{photo(37, "Second dental treatment room")}</div>
<div class="cr-visit-actions"><a href="{WA}" target="_blank" rel="noopener">Book on WhatsApp</a><a class="alt" href="contactus.html#how-to-reach">How to reach us</a></div></div>'''

def wrap(inner): return f'<section class="ftco-section pt-4 pb-2"><div class="container">{inner}</div></section>\n'

APPT = '<section class="ftco-appointment ftco-section img">'
for f, block in [('eyedepartment.html', EYE_FIRST), ('dentaldepartment.html', DEN_FIRST)]:
    rw(f, lambda t, b=block: t if 'id="first-visit"' in t else rep(t, APPT, wrap(b) + APPT, f))
rw('contactus.html', lambda t: t if 'id="how-to-reach"' in t else rep(t, APPT, wrap(reach()) + APPT, 'contact'))

# visit-journey pages: subtitle bug, wrong link list on dental, plus "before you come" and directions
EYE_LINKS_START = '<p>Explore our eye services: '
def visit(f, kind):
    def fn(t):
        t = t.replace('<h2 class="mb-0 bread h3">Monofocal, EDOF, multifocal & trifocal lenses — an honest comparison</h2>',
                      '<h2 class="mb-0 bread h3">' + ('From booking to follow-up: what happens at each step' ) + '</h2>')
        if kind == 'dental':
            dd = open('dentaldepartment.html', encoding='utf-8').read()
            m = re.search(r'<p>Explore our dental services:.*?</p>', dd, re.S)
            t = re.sub(r'<p>Explore our eye services:.*?</p>', lambda _: m.group(0), t, count=1, flags=re.S)
        if 'id="first-visit"' not in t:
            first = EYE_FIRST if kind == 'eye' else DEN_FIRST
            first = first.replace(f'For the step-by-step journey, see <a href="your-visit-{kind}.html">your visit to the {kind} department</a>.', 'The steps of a visit are shown above.')
            first = first.replace('<div class="cr-visit-actions"><a href="' + WA + '" target="_blank" rel="noopener">Book on WhatsApp</a><a class="alt" href="contactus.html#how-to-reach">How to reach us</a></div>', '')
            first = first.replace('<h2>Your first visit', '<h2>Before you come: your first visit')
            anc = '<section class="gic-band"' if '<section class="gic-band"' in t else '<footer'
            t = rep(t, anc, wrap(first + reach()) + anc, f)
        return t
    rw(f, fn)
visit('your-visit-eye.html', 'eye'); visit('your-visit-dental.html', 'dental')

# ---------- 11. medically reviewed line on English patient-information pages ----------
EXCL = set('''404.html aboutus.html contactus.html gallery.html testimonials.html thank-you.html online-consultation-feedback.html clinicupdates.html cases.html
patientzone.html netragyan.html eyeinformation.html dentalinformation.html dr-dhaval-patel.html dr-dhara-patel.html eyeproverbs.html eyeproverbsenglish.html
hindiproverbs.html index.html cashless-facilities.html cataractpackages.html cataract-surgery-packages.html international-eye-treatment.html
international-dental-treatment.html international-patients.html international-patients-travel-guide.html patient-leaflets.html your-visit-eye.html
your-visit-dental.html eyedepartment.html dentaldepartment.html faq.html eyefacts.html'''.split())
DENTAL = set('''braces-orthodontic-treatment.html dental-aftercare-instructions.html dental-implants.html dental-crowns-bridges.html dental-veneers.html
dentures.html gum-disease-treatment.html night-guards-bruxism.html pediatric-dentistry.html root-canal-treatment.html scaling-polishing.html
teeth-whitening.html tooth-extraction.html'''.split())
EYE_R = 'Medically reviewed by <a href="dr-dhaval-patel.html">Dr Dhaval Patel</a>, MD Ophthalmology (AIIMS, New Delhi). Last reviewed: November 2026. This page is general information and does not replace an examination.'
DEN_R = 'Medically reviewed by <a href="dr-dhara-patel.html">Dr Dhara Patel</a>, MDS (Endodontics). Last reviewed: November 2026. This page is general information and does not replace an examination.'
nrev = 0; skipped = []
for f in sorted(glob.glob('*.html')):
    t = open(f, encoding='utf-8').read()
    if 'theme-clinic' not in t or f in EXCL or 'cr-reviewed' in t: continue
    if not re.search(r'<html[^>]*lang="en"', t): continue
    if f.startswith(('eye-doctor-', 'dentist-')): continue
    anchor = '<section class="gic-band"' if '<section class="gic-band"' in t else ('<footer' if t.count('<footer') == 1 else None)
    if not anchor: skipped.append(f); continue
    line = DEN_R if f in DENTAL else EYE_R
    t = t.replace(anchor, f'<div class="container"><p class="cr-reviewed">{line}</p></div>\n' + anchor, 1)
    open(f, 'w', encoding='utf-8').write(t); log.append(f); nrev += 1
print('reviewed lines', nrev, 'skipped (no band)', skipped)
print('files touched', len(set(log)))
