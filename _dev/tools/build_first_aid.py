#!/usr/bin/env python3
"""Home First Aid (clinic side, own safety-sign theme): main page, one page per emergency, printable card, in English, Hindi and Gujarati.
Run:  python3 -I _dev/tools/build_first_aid.py <site> [--draft]     Text: _dev/work/first-aid/*.txt (format in README.txt there).
Writes home-first-aid.html and first-aid-*.html, sitemap and search entries and a card on patientzone.html (not with --draft). Safe to run again.
The menu line and the tiles come from build_explore.py, which reads _dev/work/explore/links/firstaid.txt: run it after this one.
css/first-aid.css and js/first-aid.js are edited by hand: bump VER after a change."""
import glob, html, importlib.util, json, os, re, sys

sys.dont_write_bytecode = True
SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/first-aid")
VER = "20261228"; DAY = "2026-12-28"; CHECKED = ("27 December 2026", "27 दिसंबर 2026", "27 ડિસેમ્બર 2026"); URL = "https://www.sadbhaavclinic.com/"
HUB = "home-first-aid.html"; CARD = "first-aid-emergency-card.html"; L = ("en", "hi", "gu")
NAME = ("Home First Aid", "घर पर प्राथमिक उपचार", "ઘરે પ્રાથમિક સારવાર")
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
sp = importlib.util.spec_from_file_location("pictures", os.path.join(SRC, "pictures.py")); PIC = importlib.util.module_from_spec(sp); sp.loader.exec_module(PIC)

def tri(s, w=""):
    p = [x.strip() for x in s.split("||")]
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:90])
    assert not re.search("[\u0900-\u0963\u0966-\u097f]", p[2]) and not re.search("[\u0a80-\u0aff]", p[1]), "wrong script: " + w
    return tuple(p)
md = lambda s: re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", e(s))
def T(t, tag="span", cls=""): return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, md(x), tag) for l, x in zip(L, t))
def ic(n): return '<span class="fa-solid %s" aria-hidden="true"></span>' % n

def parse(f):
    P = {"b": [], "src": [], "more": []}
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (os.path.basename(f), n)
        if not line.strip(): continue
        k, _, v = line.partition(" "); v = v.strip()
        if k in ("@slug", "@icon", "@title", "@desc", "@group"): P[k[1:]] = v
        elif k in ("@name", "@sub", "@say"): P[k[1:]] = tri(v, w)
        elif k == "@src": P["src"].append([x.strip() for x in v.split(" | ")])
        elif k == "@more": h, t = v.split(" ", 1); assert os.path.exists(os.path.join(SITE, h.split("#")[0])) or h.startswith(("first-aid-", "home-first")), w + h; P["more"].append((h, tri(t, w)))
        elif k == "P": a, c = v.split(" | ", 1); assert a in PIC.P, w; P["b"].append((k, a, tri(c, w)))
        elif k == "T": a, c = v.split(" | ", 1); P["b"].append((k, int(a), tri(c, w)))
        elif k == "M": P["b"].append((k,))
        elif k in ("C", "CT", "#", "1", "X", "H", ".", "=", ">"): P["b"].append((k, tri(v, w)))
        else: raise SystemExit("unknown line " + w)
    return P

# ---------- parts ----------
CALL_T = ("Call 112 now if", "अभी 112 पर कॉल करें अगर", "હમણાં જ 112 પર ફોન કરો જો")
NUM = {"112": ("Emergency", "इमरजेंसी", "ઇમરજન્સી"), "108": ("Ambulance", "एम्बुलेंस", "એમ્બ્યુલન્સ")}
def call(n, cls=""): return '<a class="hf-call %s" href="tel:%s">%s<b>%s</b>%s</a>' % (cls, n, ic("fa-phone"), n, T(NUM[n]))
START, STOP = ("Start", "शुरू करें", "શરૂ કરો"), ("Stop", "रोकें", "બંધ કરો")
def beat(): return ('<div class="hf-tool" data-beat><button type="button" class="hf-go" aria-pressed="false"><i class="hf-dot" aria-hidden="true"></i><span class="on">%s</span><span class="off">%s</span></button>%s</div>' % (
    T(("Play the beat", "ताल चलाएँ", "તાલ વગાડો")), T(("Stop the beat", "ताल रोकें", "તાલ બંધ કરો")), T(("Push once on every beep. 110 beeps a minute.", "हर बीप पर एक बार दबाएँ। एक मिनट में 110 बीप।", "દરેક બીપે એક વાર દબાવો. એક મિનિટમાં 110 બીપ."), "p")))
def timer(m, t): return ('<div class="hf-tool" data-timer="%d"><button type="button" class="hf-go" aria-pressed="false"><span class="on">%s</span><span class="off">%s</span></button><p class="hf-clock" role="timer"><b>%d:00</b> %s</p></div>' % (m, T(START), T(STOP), m, T(t)))
def section(cls, icon, head, items): return '<section class="hf-sec %s"><h2>%s%s</h2><ul>%s</ul></section>' % (cls, ic(icon), T(head), "".join("<li>%s</li>" % T(x) for x in items))
def body(P):
    B = P["b"]; g = lambda k: [x[1] for x in B if x[0] == k]; o = []
    head = (g("CT") or [CALL_T])[0]
    o.append('<section class="hf-now"><h2>%s</h2><ul>%s</ul><div class="hf-calls">%s%s</div></section>' % (T(head), "".join("<li>%s</li>" % T(x) for x in g("C")), call("112"), call("108")))
    openl = False; sec = False; n = 0
    def close():
        nonlocal openl
        if openl: o.append("</ol>"); openl = False
    for x in B:
        k = x[0]
        if k == "#":
            close()
            if sec: o.append("</section>")
            o.append('<section class="hf-do"><h2>%s</h2>' % T(x[1])); sec = True; n = 0
        elif k == "1":
            if not openl: o.append('<ol class="hf-steps" start="%d" style="counter-reset:s %d">' % (n + 1, n)); openl = True
            n += 1; o.append("<li>%s</li>" % T(x[1], "p"))
        elif k == "P": close(); o.append('<figure class="hf-pic">%s<figcaption>%s</figcaption></figure>' % (PIC.svg(x[1], q(x[2][0])), T(x[2])))
        elif k == "M": close(); o.append(beat())
        elif k == "T": close(); o.append(timer(x[1], x[2]))
        elif k in "=>" : close(); o.append(T(x[1], "p", "hf-key" if k == ">" else "hf-p"))
    close()
    if sec: o.append("</section>")
    if g("X"): o.append(section("hf-no", "fa-ban", ("Do not", "यह न करें", "આ ન કરો"), g("X")))
    if g("H"): o.append(section("hf-hosp", "fa-hospital", ("Go to a hospital if", "अस्पताल जाएँ अगर", "હોસ્પિટલ જાઓ જો"), g("H")))
    if g("."): o.append(section("hf-know", "fa-circle-info", ("Good to know", "जानने योग्य", "જાણવા જેવું"), g(".")))
    if P["more"]: o.append('<section class="hf-sec hf-more"><h2>%s</h2><ul>%s</ul></section>' % (T(("Read next", "आगे पढ़ें", "આગળ વાંચો")), "".join('<li><a href="%s">%s</a></li>' % (h, T(t)) for h, t in P["more"])))
    return "\n".join(o)
def foot(P):
    s = '<section class="hf-src">%s' % T(("This page helps you until trained help arrives. It does not replace a doctor. Checked against the sources below on %s." % CHECKED[0], "यह पेज प्रशिक्षित मदद आने तक के लिए है, डॉक्टर की जगह नहीं लेता। नीचे दिए स्रोतों से %s को मिलाया गया।" % CHECKED[1], "આ પેજ તાલીમ પામેલી મદદ આવે ત્યાં સુધી માટે છે, ડૉક્ટરની જગ્યા લેતું નથી. નીચેના સ્રોતો સાથે %s ના રોજ સરખાવ્યું." % CHECKED[2]), "p")
    if not P["src"]: s = '<section class="hf-src">%s' % T(("Ask your doctor which medicines are right for your family.", "आपके परिवार के लिए कौन सी दवाइयाँ ठीक हैं, यह डॉक्टर से पूछें।", "તમારા પરિવાર માટે કઈ દવાઓ યોગ્ય છે તે ડૉક્ટરને પૂછો."), "p")
    if P.get("src"): s += "<details><summary>%s</summary><ul>%s</ul></details>" % (T(("Sources", "स्रोत", "સ્રોત")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (q(u), e(n)) for n, u in P["src"]))
    return s + "</section>"

# ---------- page shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
# in an emergency these pages must offer 112, not the clinic's number
a = '<span class="text">Emergency: +91 701-691-2180</span>'; assert a in FOOT; FOOT = FOOT.replace(a, '<span class="text">Clinic: +91 701-691-2180</span>').replace("icon fa fa-exclamation-triangle", "icon fa fa-phone")
FOOT, k = re.subn(r'\s*<a href="[^"]*" class="whatsapp-float".*?</a>', "", FOOT, flags=re.S); assert k == 1
FOOT, k = re.subn(r'\s*<script src="sticky-contact-bar/[^\n]*', "", FOOT); assert k == 1
FOOT, k = re.subn(r'\s*<!-- loader -->\s*<div id="ftco-loader".*?</svg></div>', "", FOOT, flags=re.S); assert k == 1
EARLY = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
LANGBAR = '<div class="hf-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div>'
CROSS = '<svg class="hf-x" viewBox="0 0 40 40" aria-hidden="true"><path d="M15 4h10v11h11v10H25v11H15V25H4V15h11Z" fill="#fff"/></svg>'
def shell(slug, title, desc, name, sub, main, icon=None):
    assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/home-first-aid.jpg").replace(URL + "child-eye-test-age-guide.html", URL + slug)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/first-aid.css?v=%s">\n    %s' % (VER, EARLY)).replace('<body class="theme-clinic refresh">', '<body class="theme-clinic refresh hf-page">'); assert "hf-page" in h
    trail = [("Home", ""), (NAME[0], HUB)] + ([(name[0], slug)] if slug != HUB else [])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(trail)]},
           {"@context": "https://schema.org", "@type": "MedicalWebPage", "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "dateModified": DAY, "audience": {"@type": "PeopleAudience", "audienceType": "Families"}, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    up = '<a href="index.html">%s</a>' % T(("Clinic home", "क्लिनिक मुखपृष्ठ", "ક્લિનિક મુખ્ય પેજ")) if slug == HUB else '<a href="%s">%s%s</a>' % (HUB, ic("fa-arrow-left"), T(("All first aid", "सभी प्राथमिक उपचार", "બધી પ્રાથમિક સારવાર")))
    top = '<header class="hf-top"><div class="container"><div class="hf-row">%s%s</div><div class="hf-ttl">%s<div><h1>%s</h1><p>%s</p></div></div></div></header>\n' % (up, LANGBAR, '<span class="hf-ic">%s</span>' % ic(icon) if icon else CROSS, T(name), T(sub))
    s = '<script src="js/site-extras.js'; assert s in FOOT
    fix = '<nav class="hf-fix" aria-label="Emergency numbers">%s%s</nav>\n' % (call("112"), call("108"))
    wr(slug, h + top + '<main class="hf"><div class="container">\n' + main + "\n</div></main>\n" + fix + FOOT.replace(s, '<script src="js/first-aid.js?v=%s" defer></script>\n%s' % (VER, s), 1))

# ---------- pages ----------
PAGES = [parse(f) for f in sorted(glob.glob(os.path.join(SRC, "[0-9]*.txt")))]
MAIN = parse(os.path.join(SRC, "main.txt"))
for i, P in enumerate(PAGES):
    if P["slug"] + ".html" == CARD: continue
    shell(P["slug"] + ".html", P["title"], P["desc"], P["name"], P["sub"], body(P) + foot(P), P["icon"])

GROUPS = {"1": ("Life in danger", "जान का ख़तरा", "જીવનું જોખમ"), "2": ("Injuries", "चोट", "ઈજા"), "3": ("Bites, poison and heat", "काटना, ज़हर और लू", "કરડવું, ઝેર અને લૂ"), "4": ("Suddenly unwell", "अचानक तबीयत बिगड़ना", "અચાનક તબિયત બગડવી")}
def tiles():
    o = ""
    for k, t in GROUPS.items():
        G = [P for P in PAGES if P["group"] == k]
        if G: o += '<section class="hf-grp g%s"><h2>%s</h2><div class="hf-tiles">%s</div></section>' % (k, T(t), "".join('<a href="%s.html"><span class="hf-ic">%s</span><span><b>%s</b>%s</span></a>' % (P["slug"], ic(P["icon"]), T(P["name"]), T(P["say"], "small")) for P in G))
    return o
def numbers():
    N = [x[1] for x in MAIN["b"] if x[0] == "."]; o = ""
    for t in N:
        n = [re.match(r"([\d ]+): (.*)", x) for x in t]; assert all(n), t
        o += '<li><a href="tel:%s">%s</a>%s</li>' % (n[0].group(1).replace(" ", ""), n[0].group(1), T(tuple(m.group(2) for m in n)))
    return '<ul class="hf-nums">%s</ul>' % o
def hub():
    B = MAIN["b"]; g = lambda k: [x[1] for x in B if x[0] == k]; H = g("#")
    m = '<div class="hf-calls big">%s%s</div>' % (call("112"), call("108")) + tiles()
    m += '<section class="hf-do"><h2 id="call">%s</h2><ol class="hf-steps">%s</ol>%s</section>' % (T(H[0]), "".join("<li>%s</li>" % T(x, "p") for x in g("1")), "".join(T(x, "p", "hf-key") for x in g(">")))
    m += '<section class="hf-sec" id="numbers"><h2>%s</h2>%s</section>' % (T(H[1]), numbers())
    if any(P["slug"] + ".html" == CARD for P in PAGES): m += '<p class="hf-cta"><a href="%s">%s%s</a></p>' % (CARD, ic("fa-print"), T(H[2]))
    shell(HUB, MAIN["title"], MAIN["desc"], NAME, MAIN["sub"], m + foot(MAIN))
hub()

# ---------- printable card and first-aid box ----------
def card(P):
    B = P["b"]; g = lambda k: [x[1] for x in B if x[0] == k]; H = g("#"); num = lambda n, t: "<tr><th>%s</th><td>%s</td></tr>" % (n, T(t))
    rows = "".join(num(*x) for x in (("112", ("Any emergency: ambulance, police, fire", "हर इमरजेंसी: एम्बुलेंस, पुलिस, दमकल", "દરેક ઇમરજન્સી: એમ્બ્યુલન્સ, પોલીસ, ફાયર")), ("108", ("Ambulance", "एम्बुलेंस", "એમ્બ્યુલન્સ")), ("1800 116 117", ("Poison advice, AIIMS Delhi", "ज़हर की सलाह, AIIMS दिल्ली", "ઝેર અંગે સલાહ, AIIMS દિલ્હી")), ("1906", ("Cooking gas leak", "रसोई गैस रिसाव", "રસોઈ ગેસ લીકેજ"))))
    fill = "".join('<p class="ln">%s<i></i></p>' % T(x) for x in g("="))
    m = '<section class="hf-do"><h2>%s</h2>%s<p class="hf-cta np"><button type="button" data-print>%s%s</button></p><div class="hf-card" id="card"><h3>%s</h3><table>%s</table>%s</div></section>' % (T(H[0]), T(g(">")[0], "p", "hf-p"), ic("fa-print"), T(("Print the card", "कार्ड प्रिंट करें", "કાર્ડ પ્રિન્ટ કરો")), T(("Emergency card", "इमरजेंसी कार्ड", "ઇમરજન્સી કાર્ડ")), rows, fill)
    m += '<section class="hf-sec hf-kit np"><h2>%s%s</h2><ul>%s</ul>%s</section>' % (ic("fa-kit-medical"), T(H[1]), "".join('<li><label><input type="checkbox" data-c="%d"><span>%s</span></label></li>' % (i, T(x)) for i, x in enumerate(g("1"))), T(g(">")[1], "p", "hf-key"))
    m += '<section class="hf-sec hf-know np"><h2>%s%s</h2><ul>%s</ul></section>' % (ic("fa-circle-info"), T(H[2]), "".join("<li>%s</li>" % T(x) for x in g(".")))
    shell(CARD, P["title"], P["desc"], P["name"], P["sub"], m + foot(P), P["icon"])
for P in PAGES:
    if P["slug"] + ".html" == CARD: card(P)

if "--draft" not in sys.argv:
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for u, t, d in [(HUB, MAIN["title"], MAIN["desc"])] + [(P["slug"] + ".html", P["title"], P["desc"]) for P in PAGES]:
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=t, desc=d)
        else: ix.append({"title": t, "url": u, "desc": d})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
    pz = rd("patientzone.html"); k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in pz
    if 'intl-card" href="%s"' % HUB not in pz:
        wr("patientzone.html", pz.replace(k, '<a class="intl-card" href="%s"><strong>Home First Aid</strong><span>What to do in the first 10 minutes, in English, Hindi and Gujarati</span></a>\n          ' % HUB + k, 1))
print("pages", len(PAGES) + 1)
