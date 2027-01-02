#!/usr/bin/env python3
"""Patient animations: the page patient-animations.html, the player on the treatment pages (between <!--pp--> marks), the Patients' Zone card, sitemap and search.
  node _dev/work/patient-play/export.js <site> <playwright module>     (after a change in js/patient-play/: texts and tile pictures)
  python3 -I _dev/tools/build_patient_play.py <site>                   Safe to run again.
Texts and drawings: js/patient-play/<id>.js (player and shared drawings: js/patient-play.js). Topics, links and the pages that show each one: _dev/work/patient-play/topics.json.
"reviewed" in topics.json is [dhaval or dhara, year-month]: add it only after that doctor has read the points of the topic.
In topics.json a page entry is [page, language, the heading the player is put before]. Raise VER when a JS or CSS file changes."""
import html, json, os, re, sys
SITE = os.path.abspath(sys.argv[1]); HERE = os.path.dirname(os.path.abspath(__file__)); WK = os.path.join(HERE, "..", "work", "patient-play")
VER = "20270102"; DAY = "2027-01-02"; URL = "https://www.sadbhaavclinic.com/"; SLUG = "patient-animations.html"; L = ("en", "hi", "gu")
e = lambda s: html.escape(s, False)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8", newline="").read()
def wr(p, t):
    if not os.path.exists(os.path.join(SITE, p)) or rd(p) != t: open(os.path.join(SITE, p), "w", encoding="utf-8", newline="").write(t); print("wrote", p)
def T(t, tag="span"): return "".join('<%s class="l-%s" lang="%s">%s</%s>' % (tag, l, l, e(x), tag) for l, x in zip(L, t))
def link(h, t):
    for x in h: assert os.path.exists(os.path.join(SITE, x.split("#")[0])), x
    return "".join('<a class="l-%s" lang="%s" href="%s">%s</a>' % (l, l, u, e(x)) for l, u, x in zip(L, h, t))
TOP = json.load(open(os.path.join(WK, "topics.json"), encoding="utf-8")); ST = json.load(open(os.path.join(WK, "steps.json"), encoding="utf-8"))
GROUPS = [("eyeop", ("Eye operations", "आँख के ऑपरेशन", "આંખનાં ઓપરેશન")), ("eyetest", ("Eye tests", "आँखों की जाँचें", "આંખની તપાસ")), ("dental", ("Dental treatments", "दाँतों का इलाज", "દાંતની સારવાર"))]
CSS = '<link rel="stylesheet" href="css/patient-play.css?v=%s">' % VER; JS = '<script src="js/patient-play.js?v=%s" defer></script>' % VER
DR = {"dhaval": ("dr-dhaval-patel.html", "Dr Dhaval Patel, MD Ophthalmology (AIIMS, New Delhi)"), "dhara": ("dr-dhara-patel.html", "Dr Dhara Patel, MDS (Endodontics)")}
MON = {"2027-01": ("January 2027", "जनवरी 2027", "જાન્યુઆરી 2027")}
def rev(t, i):
    if "reviewed" not in t: return ""
    (u, n), m = DR[t["reviewed"][0]], MON[t["reviewed"][1]][i]; a = '<a href="%s" lang="en">%s</a>' % (u, n)
    return ("Animation medically reviewed by %s, %s.", "एनिमेशन की मेडिकल जाँच: %s, %s।", "એનિમેશનની તબીબી ચકાસણી: %s, %s.")[i] % (a, m)
# ---------- the main page ----------
NAME = ("Treatments in Moving Pictures", "इलाज, चलते चित्रों में", "સારવાર, હાલતાં ચિત્રોમાં")
SUB = ("See what happens in an eye or dental treatment, step by step", "आँख और दाँत के इलाज में क्या होता है, कदम दर कदम देखें", "આંખ અને દાંતની સારવારમાં શું થાય છે, પગલે પગલે જુઓ")
LEAD = ("Choose a treatment and press play. Each step has a simple drawing, a few plain words and what you may feel. These are drawings only, not pictures of real surgery.", "इलाज चुनें और चलाएँ। हर चरण में एक आसान चित्र, सरल शब्द और आपको क्या महसूस हो सकता है, यह बताया है। ये सिर्फ़ चित्र हैं, असली ऑपरेशन की तस्वीरें नहीं।", "સારવાર પસંદ કરો અને ચલાવો. દરેક પગલામાં એક સરળ ચિત્ર, થોડા સાદા શબ્દો અને તમને શું લાગી શકે તે છે. આ ફક્ત ચિત્રો છે, સાચા ઓપરેશનના ફોટા નથી.")
NOTE = ("These drawings are simplified. Your own treatment may differ in some steps, and your doctor will explain what is right for you. This page is general information and does not replace an examination.", "ये चित्र समझाने के लिए सरल बनाए गए हैं। आपके इलाज के कुछ चरण अलग हो सकते हैं, और आपके लिए क्या सही है यह डॉक्टर बताएँगे। यह सामान्य जानकारी है और जाँच की जगह नहीं लेती।", "આ ચિત્રો સમજાવવા માટે સરળ બનાવ્યાં છે. તમારી સારવારમાં કેટલાંક પગલાં જુદાં હોઈ શકે, અને તમારા માટે શું યોગ્ય છે તે ડૉક્ટર સમજાવશે. આ સામાન્ય માહિતી છે અને તપાસની જગ્યા લેતી નથી.")
TITLE = "Eye and Dental Treatment Animations for Patients | Sadbhaav"
DESC = "Simple step-by-step animations that show patients what happens in eye and dental treatments and tests. In English, Hindi and Gujarati."
WA = "https://api.whatsapp.com/send?phone=917016912180&amp;text=Hello%2C%20I%20have%20a%20question%20about%20a%20treatment."
def page():
    base = rd("child-eye-test-age-guide.html"); assert len(DESC) <= 165 and len(TITLE) <= 62
    head = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"); foot = base[base.index('<footer class="ftco-footer">'):].replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
    h = re.sub(r"<title>.*?</title>", "<title>%s</title>" % e(TITLE), head, count=1)
    for a, v in (('name="description"', DESC), ('property="og:description"', DESC), ('name="twitter:description"', DESC), ('property="og:title"', TITLE), ('name="twitter:title"', TITLE)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, html.escape(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/patient-play/share.jpg").replace(URL + "child-eye-test-age-guide.html", URL + SLUG)
    early = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>")
    trail = [("index.html", ("Home", "मुखपृष्ठ", "મુખ્ય પેજ")), ("patientzone.html", ("Patients' Zone", "मरीज़ों के लिए", "દર્દીઓ માટે")), (SLUG, NAME)]
    ld = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n[0], "item": URL + ("" if u == "index.html" else u)} for i, (u, n) in enumerate(trail)]},
          {"@context": "https://schema.org", "@type": "MedicalWebPage", "name": TITLE, "description": DESC, "url": URL + SLUG, "inLanguage": list(L), "isAccessibleForFree": True, "audience": {"@type": "PeopleAudience", "audienceType": "Patients and families"}, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in ld) + CSS + "\n" + early + "\n" + h[z:]
    cr = "".join('<span class="mr-2"><a href="%s">%s <i class="fa fa-chevron-right"></i></a></span> ' % (u, T(n)) for u, n in trail[:-1]) + "<span>%s</span>" % T(NAME)
    hero = ('<section class="hero-wrap hero-wrap-2" style="background-image: url(\'images/banner-3.jpg?v=20261124\');">\n      <div class="overlay"></div>\n      <div class="container">\n        <div class="row no-gutters slider-text align-items-end justify-content-center">\n'
            '          <div class="col-md-9 mb-5 text-center">\n            <p class="breadcrumbs mb-0">%s</p>\n            <h1 class="mb-0 bread">%s</h1>\n            <h2 class="mb-0 bread h3" style="line-height:1.4">%s</h2>\n          </div>\n        </div>\n      </div>\n    </section>\n') % (cr, T(NAME), T(SUB))
    o = '<div class="pp-page-lang"><div role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en">English</button><button type="button" data-l="hi" lang="hi">हिन्दी</button><button type="button" data-l="gu" lang="gu">ગુજરાતી</button></div></div>\n<p class="pa-lead">%s</p>\n' % T(LEAD)
    o += '<div class="pp-wrap"><div class="pp" data-hub data-page-lang></div></div>\n<noscript><p>The animations need JavaScript. The steps can also be read on the page of each treatment.</p></noscript>\n'
    o += "".join('<p class="pa-more" data-pp-more="%s" hidden>%s%s</p>\n' % (t["id"], " ".join(link(*x) for x in t["more"]), "".join('<small class="l-%s pa-rev" lang="%s">%s</small>' % (l, l, rev(t, i)) for i, l in enumerate(L)) if "reviewed" in t else "") for t in TOP)
    for g, n in GROUPS:
        ts = [t for t in TOP if t["group"] == g]
        if ts: o += '<h2 id="%s">%s</h2>\n<div class="pa-grid">%s</div>\n' % (g, T(n), "".join('<a class="pa-tile" href="#%s" data-pp="%s"><img src="images/patient-play/%s.jpg?v=%s" alt="" width="640" height="448" loading="lazy"><b>%s</b><span>%s</span></a>' % (t["id"], t["id"], t["id"], VER, T(ST[t["id"]]["title"]), T(ST[t["id"]]["line"])) for t in ts))
    o += '<p class="pa-small">%s</p>\n' % T(NOTE)
    o += '<div class="intl-contact no-print"><h3>%s</h3><p>%s</p><div class="intl-btns"><a class="intl-btn intl-wa" href="%s" target="_blank" rel="noopener"><span class="fa fa-whatsapp"></span> WhatsApp</a><a class="intl-btn intl-mail" href="tel:+917016912180"><span class="fa fa-phone"></span> +91 70169 12180</a></div></div>\n' % (
        T(("Questions about your treatment?", "अपने इलाज के बारे में सवाल हैं?", "તમારી સારવાર વિશે પ્રશ્નો છે?")), T(("Ask us. Monday to Saturday, 10 am to 1 pm and 5 pm to 8 pm.", "हमसे पूछें। सोमवार से शनिवार, सुबह 10 से 1 और शाम 5 से 8 बजे।", "અમને પૂછો. સોમવારથી શનિવાર, સવારે 10થી 1 અને સાંજે 5થી 8.")), WA)
    k = '<script src="js/site-extras.js'; assert k in foot
    wr(SLUG, h + hero + '\n<section class="ftco-section intl-page pt-4">\n<div class="container pa-page">\n' + o + "</div>\n</section>\n" + foot.replace(k, JS + "\n" + k, 1))
# ---------- the player on the treatment pages ----------
HD = {"en": ("See it step by step", "A simple animation made with drawings. Press play, or go one step at a time.", "Read all the steps", "What you feel:", "Contact us the same day", "All patient animations"),
      "hi": ("कदम दर कदम देखें", "चित्रों से बना आसान एनिमेशन। चलाएँ, या एक-एक चरण देखें।", "सभी चरण पढ़ें", "आपको क्या महसूस होगा:", "उसी दिन हमसे संपर्क करें", "मरीज़ों के लिए सभी एनिमेशन"),
      "gu": ("પગલે પગલે જુઓ", "ચિત્રોથી બનેલું સરળ એનિમેશન. ચલાવો, અથવા એક એક પગલું જુઓ.", "બધાં પગલાં વાંચો", "તમને શું લાગશે:", "તે જ દિવસે અમારો સંપર્ક કરો", "દર્દીઓ માટે બધાં એનિમેશન")}
MARK = re.compile(r"<!--pp-->.*?<!--/pp-->\n?", re.S)
def embed(t, page, l, key):
    s = ST[t["id"]]; i = L.index(l); w = HD[l]; x = MARK.sub("", rd(page))
    x = re.sub(r'<link rel="stylesheet" href="css/patient-play\.css[^>]*>\n?', "", x); x = re.sub(r'<script src="js/patient-play\.js[^>]*></script>\n?', "", x)
    assert x.count(key) == 1, (page, key)
    li = "".join("<li><strong>%s.</strong> %s%s%s</li>" % (e(q["t"][i]), e(q["c"][i]), " <em>%s</em> %s" % (w[3], e(q["feel"][i])) if q.get("feel") else "", " <strong>%s</strong> %s" % (e(q["warnh"][i]) if q.get("warnh") else w[4], e(q["warn"][i])) if q.get("warn") else "") for q in s["steps"])
    b = '<!--pp--><div class="pp-wrap" lang="%s" id="animation"><h3>%s</h3><p class="pp-sub">%s</p><div class="pp" data-topic="%s" data-lang="%s"></div><details class="pp-steps"><summary>%s</summary><ol>%s</ol></details>%s<p class="pp-all"><a href="%s%s#%s">%s</a></p></div><!--/pp-->\n' % (l, w[0] , w[1], t["id"], l, w[2], li, '<p class="pp-rev">%s</p>' % rev(t, i) if "reviewed" in t else "", SLUG, "" if l == "en" else "?lang=" + l, t["id"], w[5])
    x = x.replace(key, b + key); x = x.replace("</head>", CSS + "\n</head>", 1); k = x.rindex("</body>"); x = x[:k] + JS + "\n" + x[k:]; wr(page, x)
page()
for t in TOP:
    for p in t["pages"]: embed(t, *p)
# ---------- links, sitemap, search ----------
z = rd("patientzone.html"); k = '<a class="intl-card" href="after-cataract-surgery-care.html">'
if SLUG not in z: assert z.count(k) == 1; wr("patientzone.html", z.replace(k, '<a class="intl-card" href="%s"><strong>Treatments in Moving Pictures</strong><span>Animations of eye and dental treatments and tests, step by step, in English, Hindi and Gujarati</span></a>\n          ' % SLUG + k))
z = rd("sitemap.xml")
if SLUG not in z: wr("sitemap.xml", z.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>" % (URL, SLUG, DAY)))
z = rd("site-search/search-index.json").rstrip()
if SLUG not in z: assert z.endswith("]"); z = z[:-1].rstrip() + ",\n " + json.dumps({"title": TITLE.replace(" | Sadbhaav", ""), "url": SLUG, "desc": DESC}, ensure_ascii=False) + "\n]\n"; json.loads(z); wr("site-search/search-index.json", z)
print("patient animations:", len(TOP), "topics,", sum(len(t["pages"]) for t in TOP), "players on pages")
