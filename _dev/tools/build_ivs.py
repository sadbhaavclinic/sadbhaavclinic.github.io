# Build iol-vision-simulator.html (clinic page) from iol-types-guide.html. Usage: python3 -I build_ivs.py
import re, json
S = '/home/claude/site/sad website copy 12'
W = '/home/claude/work'
t = open(S + '/iol-types-guide.html', encoding='utf-8').read()

TITLE = 'IOL Vision Simulator: Compare Cataract Lenses, Day and Night | Sadbhaav'
DESC = ('See how a cataract and each lens type (monofocal, EDOF, multifocal, trifocal, toric) change your view of the road, '
        'dashboard and phone, by day and at night, and how diabetic retinopathy, AMD or glaucoma affect the choice.')
URL = 'https://www.sadbhaavclinic.com/iol-vision-simulator.html'

def rep(a, b, count=1):
    global t
    assert a in t, a[:80]
    t = t.replace(a, b, count)

old_title = re.search(r'<title>(.*?)</title>', t).group(1)
t = t.replace(old_title, TITLE)
old_desc = re.search(r'<meta name="description" content="(.*?)">', t).group(1)
t = t.replace(old_desc, DESC.replace('&', '&amp;'))
t = t.replace('https://www.sadbhaavclinic.com/iol-types-guide.html', URL)

# JSON-LD: keep the clinic block, rewrite breadcrumb, replace the procedure block
blocks = list(re.finditer(r'<script type="application/ld\+json">(.*?)</script>', t, re.S))
crumb = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sadbhaavclinic.com/index.html"},
    {"@type": "ListItem", "position": 2, "name": "Eye Department", "item": "https://www.sadbhaavclinic.com/eyedepartment.html"},
    {"@type": "ListItem", "position": 3, "name": "IOL Lens Types Guide", "item": "https://www.sadbhaavclinic.com/iol-types-guide.html"},
    {"@type": "ListItem", "position": 4, "name": "IOL Vision Simulator"}]}
page = {"@context": "https://schema.org", "@type": "MedicalWebPage", "name": "IOL Vision Simulator", "url": URL,
        "description": DESC, "inLanguage": "en", "audience": {"@type": "PeopleAudience", "audienceType": "Patients"},
        "about": [{"@type": "MedicalProcedure", "name": "Cataract surgery with intraocular lens implantation"},
                  {"@type": "MedicalCondition", "name": "Cataract"}, {"@type": "MedicalCondition", "name": "Diabetic retinopathy"},
                  {"@type": "MedicalCondition", "name": "Age-related macular degeneration"}, {"@type": "MedicalCondition", "name": "Glaucoma"}],
        "lastReviewed": "2026-12-02",
        "reviewedBy": {"@type": "Physician", "name": "Dr Dhaval Patel", "url": "https://www.sadbhaavclinic.com/dr-dhaval-patel.html"},
        "publisher": {"@type": "MedicalClinic", "name": "Sadbhaav Eye & Dental Clinic", "url": "https://www.sadbhaavclinic.com/"}}
body = open(W + '/ivs-body.html', encoding='utf-8').read()
faqs = re.findall(r'<summary>(.*?)</summary><p>(.*?)</p>', body, re.S)
strip = lambda s: re.sub(r'<[^>]+>', '', s).replace('&amp;', '&')
faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": strip(q), "acceptedAnswer": {"@type": "Answer", "text": strip(a)}} for q, a in faqs]}
def js(o): return '<script type="application/ld+json">\n' + json.dumps(o, ensure_ascii=False, indent=2) + '\n</script>'
new_ld = js(crumb) + '\n' + js(page) + '\n' + js(faq)
# blocks[1] = breadcrumb, blocks[2] = procedure
a, b = blocks[1].start(), blocks[2].end()
t = t[:a] + new_ld + t[b:]

# hero
rep('<span>IOL Lens Types Guide <i class="fa fa-chevron-right"></i></span>',
    '<a href="iol-types-guide.html">IOL Lens Types <i class="fa fa-chevron-right"></i></a></span> <span>IOL Vision Simulator <i class="fa fa-chevron-right"></i></span>')
rep('<h1 class="mb-0 bread">IOL Lens Types Explained</h1>', '<h1 class="mb-0 bread">IOL Vision Simulator</h1>')
rep('<h2 class="mb-0 bread h3">Monofocal, EDOF, multifocal & trifocal lenses — an honest comparison</h2>',
    '<h2 class="mb-0 bread h3">See how a cataract and each lens type change your view, by day and at night</h2>')

# simulator section after the services strip
sim = '''
    <section class="ftco-section pb-0" id="simulator">
      <div class="container">
        <div class="row justify-content-center pb-3">
          <div class="col-md-10 heading-section text-center">
            <span class="subheading">Patient education</span>
            <h2>See the difference before you choose</h2>
            <p>Choose three options under the picture, then drag the white lines to compare them on the same road. Add an eye condition to see what a new lens can and cannot change.</p>
          </div>
        </div>
        <div id="ivs"><noscript><p>The simulator needs JavaScript. The explanations below describe each lens type.</p></noscript></div>
        <p class="ivs-disc">Drawn illustration for patient education. It does not predict your own result, which depends on your eye measurements and examination.</p>
      </div>
    </section>
'''
i = t.find('<section class="ftco-section">', t.find('<div class="rpc-cta">'))
t = t[:i] + sim + '\n' + t[i:]

# main content
rep('<span class="subheading">Choosing Your Lens</span>', '<span class="subheading">Understanding what you see</span>')
rep('<h2>IOL Lens Types Explained</h2>', '<h2>About the simulator</h2>')
s = t.find('<div class="col-lg-8 ftco-animate">')
e = t.find('<div class="col-lg-4 sidebar', s)
t = t[:s] + '<div class="col-lg-8 ftco-animate">\n' + body + '\n          </div>\n          ' + t[e:]

rep('Last reviewed: November 2026.', 'Last reviewed: December 2026.')

css = open(W + '/ivs-css.html', encoding='utf-8').read().replace('</style>', '''
.ivs-disc{font-size:13.5px;color:#6B5D55;text-align:center;margin:10px 0 0}
.ivs-lens-table th,.ivs-lens-table td{font-size:15px;vertical-align:top}
.ivs-lens-table thead th{background:#FBEFE4;color:#5B2410}
details.ivs-faq{border:1px solid #EFDCCB;border-radius:10px;padding:10px 14px;margin:8px 0;background:#fff}
details.ivs-faq summary{font-weight:600;cursor:pointer;color:#5B2410}
details.ivs-faq p{margin:8px 0 0}
</style>''')
rep('</head>', css + '\n  </head>')
rep('</body>', '<script src="js/iol-vision-sim.js?v=20261202b" defer></script>\n</body>')
open(S + '/iol-vision-simulator.html', 'w', encoding='utf-8').write(t)
print('ok', len(t))
