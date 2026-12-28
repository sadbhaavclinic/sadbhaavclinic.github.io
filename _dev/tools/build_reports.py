#!/usr/bin/env python3
"""Understand Your Reports (clinic side): one page, 40 common tests, English, Hindi and Gujarati with one switch.
Run:  python3 -I _dev/tools/build_reports.py <site> [--register]
Writes understand-your-reports.html and js/reports-data.js from _dev/work/reports/*.txt (see README.txt there). Safe to run again.
--register also adds the sitemap and site-search entries. The limits are in js/reports-rules.js; check them with
node _dev/work/reports/check.js <site>. css/reports.css, js/reports.js and js/reports-rules.js are edited by hand: bump VER after a change.
Run it before build_explore.py (which reads _dev/work/explore/links/reports.txt) and footer_family.py."""
import glob, html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/reports"); L = ("en", "hi", "gu")
VER = "20261229"; DAY = "2026-12-29"; URL = "https://www.sadbhaavclinic.com/"; SLUG = "understand-your-reports.html"
TITLE = "Understand Your Reports: 40 Common Lab Tests Explained"
DESC = "Enter your sugar, HbA1c, cholesterol, thyroid, haemoglobin or other test result and read what it means, in English, Hindi and Gujarati."
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
def tri(s, w):
    p = [x.strip() for x in s.split("||")]
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:80])
    assert not re.search("[\u0900-\u0963\u0966-\u097f]", p[2]) and not re.search("[\u0a80-\u0aff]", p[1]), "wrong script: " + w
    return p
def T(t, tag="span", cls=""): return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, e(x), tag) for l, x in zip(L, t))
def ic(n): return '<span class="fa-solid %s" aria-hidden="true"></span>' % n

# ---------- texts ----------
UI = {}
for n, line in enumerate(open(os.path.join(SRC, "ui.txt"), encoding="utf-8"), 1):
    if line.strip() and not line.startswith("#"): k, v = line.rstrip("\n").split(" = ", 1); assert k not in UI, k; UI[k] = tri(v, "ui.txt:%d" % n)
G, TS = {}, {}; grp = cur = None
for f in sorted(glob.glob(os.path.join(SRC, "[0-9]*.txt"))):
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (os.path.basename(f), n)
        if not line.strip(): continue
        k, _, v = line.partition(" ")
        if k == "@group": a, _, t = v.partition(" "); grp = a; cur = None; G[a] = {"n": tri(t, w), "s": {}, "r": None}
        elif k == "@test": cur = v.strip(); assert cur not in TS, w; TS[cur] = {"g": grp, "b": {}}
        elif k == "R":
            p = [[y.strip() for y in x.split(";")] for x in tri(v, w)]; assert len({len(x) for x in p}) == 1, w; G[grp]["r"] = [list(x) for x in zip(*p)]
        elif k in "SB": a, _, t = v.partition(" "); d = G[grp]["s"] if k == "S" else TS[cur]["b"]; assert a not in d, w; d[a] = tri(t, w)
        elif k in "NWTO": TS[cur][k.lower()] = tri(v, w)
        else: raise SystemExit("unknown line " + w)
assert len(TS) == 40 and all("n" in t and "w" in t and "t" in t for t in TS.values()) and all(g["r"] for g in G.values())
# pages to read next, by test
CARE = {"sugar": [("kitchen-diabetes-food.html", ("Food for diabetes", "डायबिटीज़ में खाना", "ડાયાબિટીસમાં ખોરાક")), ("first-aid-low-sugar-fainting.html", ("First aid for low sugar", "शुगर कम होने पर प्राथमिक उपचार", "શુગર ઘટે ત્યારે પ્રાથમિક સારવાર"))],
        "lipid": [("kitchen-healthy-diet-tips.html", ("Healthy daily food habits", "रोज़ की स्वस्थ खान-पान की आदतें", "રોજની સ્વસ્થ ખોરાકની ટેવો"))],
        "bp": [("kitchen-blood-pressure-low-salt.html", ("Low-salt food for blood pressure", "ब्लड प्रेशर के लिए कम नमक का खाना", "બ્લડ પ્રેશર માટે ઓછા મીઠાનો ખોરાક"))],
        "iop": [("eye-pressure-test.html", ("How eye pressure is measured", "आँख का दबाव कैसे मापते हैं", "આંખનું દબાણ કેવી રીતે મપાય છે"))],
        "hb": [("kitchen-eating-vegetarian-well.html", ("Vegetarian food with iron, B12 and protein", "आयरन, B12 और प्रोटीन वाला शाकाहारी खाना", "આયર્ન, B12 અને પ્રોટીનવાળો શાકાહારી ખોરાક"))]}
CARE["fev"] = [("dengue-malaria-monsoon-fever.html", ("Dengue, malaria and monsoon fever", "डेंगू, मलेरिया और बरसात का बुखार", "ડેન્ગ્યુ, મેલેરિયા અને ચોમાસાનો તાવ"))]
CARE["fer"] = CARE["b12"] = CARE["mcv"] = CARE["hb"]
for v in CARE.values():
    for h, _ in v: assert os.path.exists(os.path.join(SITE, h)), h
DATA = {"ui": UI, "g": G, "t": TS, "care": CARE}
wr("js/reports-data.js", "/* Made by _dev/tools/build_reports.py from _dev/work/reports/*.txt. Do not edit by hand. */\nwindow.RPT_DATA = " + json.dumps(DATA, ensure_ascii=False, separators=(",", ":")) + ";\n")

# ---------- page shell from an existing clinic page (as in build_first_aid.py) ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
# a danger result must lead to 112 and a hospital, not to the eye clinic's number
a = '<span class="text">Emergency: +91 701-691-2180</span>'; assert a in FOOT; FOOT = FOOT.replace(a, '<span class="text">Clinic: +91 701-691-2180</span>').replace("icon fa fa-exclamation-triangle", "icon fa fa-phone")
for pat in (r'\s*<a href="[^"]*" class="whatsapp-float".*?</a>', r'\s*<script src="sticky-contact-bar/[^\n]*', r'\s*<!-- loader -->\s*<div id="ftco-loader".*?</svg></div>'):
    FOOT, k = re.subn(pat, "", FOOT, flags=0 if "sticky" in pat else re.S); assert k == 1, pat
EARLY = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(TITLE), HEAD, count=1)
assert len(DESC) <= 165 and len(TITLE) <= 62
for a, v in (('name="description"', DESC), ('property="og:description"', DESC), ('name="twitter:description"', DESC), ('property="og:title"', TITLE), ('name="twitter:title"', TITLE)):
    h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1); assert n, a
h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/understand-your-reports.jpg").replace(URL + "child-eye-test-age-guide.html", URL + SLUG)
c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/reports.css?v=%s">\n    %s' % (VER, EARLY)).replace('<body class="theme-clinic refresh">', '<body class="theme-clinic refresh ur-page">'); assert "ur-page" in h
lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate([("Home", ""), (UI["name"][0], SLUG)])]},
       {"@context": "https://schema.org", "@type": "MedicalWebPage", "name": TITLE, "description": DESC, "url": URL + SLUG, "inLanguage": list(L), "dateModified": DAY, "audience": {"@type": "PeopleAudience", "audienceType": "Families"}, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
LANGBAR = '<div class="ur-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div>'
u = UI
def seg(name, opts): return '<div class="ur-seg" role="radiogroup" aria-labelledby="ur-l-%s" data-n="%s">%s</div>' % (name, name, "".join('<label><input type="radio" name="ur-%s" value="%s"><span>%s</span></label>' % (name, v, T(u[k])) for v, k in opts))
YN = [("y", "yes"), ("n", "no")]
def field(id_, inner, cls=""): return '<div class="ur-f %s" id="ur-f-%s">%s<p class="ur-err" role="alert" hidden></p></div>' % (cls, id_, inner)
tool = '<div class="ur-tool" id="ur-tool" hidden>'
tool += '<section class="ur-step"><h2><i>1</i>%s</h2><div class="ur-grid">' % T(u["s1"])
tool += field("age", '<label for="ur-age">%s</label><input id="ur-age" type="text" inputmode="numeric" maxlength="3" autocomplete="off"><small>%s</small>' % (T(u["age"]), T(u["ageh"])))
tool += field("sex", '<p class="ur-lb" id="ur-l-sex">%s</p>%s' % (T(u["sex"]), seg("sex", [("f", "f"), ("m", "m")])))
tool += field("preg", '<p class="ur-lb" id="ur-l-preg">%s</p>%s' % (T(u["preg"]), seg("preg", YN)), "hid") + "</div></section>"
tool += '<section class="ur-step"><h2><i>2</i><label for="ur-test">%s</label></h2>%s</section>' % (T(u["s2"]), field("test", '<select id="ur-test"></select><p class="ur-note" id="ur-note" hidden></p>'))
tool += '<section class="ur-step hid" id="ur-s3"><h2><i>3</i>%s</h2><div id="ur-in"></div><p><button type="button" class="ur-go" id="ur-go">%s</button></p></section></div>' % (T(u["s3"]), T(u["go"]))
tool += '<section class="ur-out" id="ur-out" tabindex="-1" aria-live="polite" hidden></section><section class="ur-list" id="ur-list" hidden></section>'
alls = ""
for g, d in G.items():
    alls += '<h3 class="ur-g g-%s">%s</h3>' % (g, T(d["n"]))
    for k, t in TS.items():
        if t["g"] == g: alls += '<details id="test-%s"><summary>%s</summary>%s%s%s</details>' % (k, T(t["n"]), T(t["w"], "p"), T(t["t"], "p"), T(t["o"], "p") if "o" in t else "")
src = "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (q(b.strip()), e(a.strip())) for a, b in (x.split(" | ") for x in rd("_dev/work/reports/sources.txt").splitlines() if x.strip()))
TUBES = '<svg class="ur-tubes" viewBox="0 0 150 96" aria-hidden="true">' + "".join('<g transform="translate(%d 0)"><rect x="0" y="4" width="26" height="22" rx="4" fill="%s"/><path d="M3 26h20v52a10 10 0 0 1-20 0Z" fill="#fff"/><path d="M3 %dh20v%da10 10 0 0 1-20 0Z" fill="%s"/></g>' % (x, cap, y, 78 - y, fill) for x, cap, y, fill in ((4, "#B9A3E3", 40, "#A3243B"), (43, "#F3C64B", 50, "#E9B65A"), (82, "#A9B1BD", 44, "#A3243B"), (121, "#8CC7EE", 56, "#A3243B"))) + "</svg>"
top = '<header class="ur-top"><div class="container"><div class="ur-row"><a href="index.html">%s</a>%s</div><div class="ur-ttl"><div><h1>%s</h1>%s</div>%s</div></div></header>\n' % (T(u["home"]), LANGBAR, T(u["name"]), T(u["sub"], "p"), TUBES)
main = '<section class="ur-disc"><p><b>%s</b></p><p>%s</p><p class="ur-priv">%s%s</p></section>' % (T(u["disc1"]), T(u["disc2"]), ic("fa-lock"), T(u["priv"]))
main += '<noscript><p class="ur-disc">%s</p></noscript>' % T(u["nojs"]) + tool
main += '<section class="ur-all"><h2>%s</h2>%s</section>' % (T(u["all"]), alls)
main += '<section class="ur-how"><h2>%s</h2>%s%s%s<details><summary>%s</summary><ul>%s</ul></details></section>' % (T(u["how"]), T(u["how1"], "p"), T(u["how2"], "p"), T(u["how3"], "p"), T(u["src"]), src)
s = '<script src="js/site-extras.js'; assert s in FOOT
wr(SLUG, h + top + '<main class="ur"><div class="container">\n' + main + "\n</div></main>\n" + FOOT.replace(s, "".join('<script src="js/%s.js?v=%s" defer></script>\n' % (x, VER) for x in ("reports-rules", "reports-data", "reports")) + s, 1))

if "--register" in sys.argv:
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json"))
    if URL + SLUG + "<" not in sm: wr("sitemap.xml", sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>" % (URL, SLUG, DAY)))
    if not any(x["url"] == SLUG for x in ix): ix.append({"title": TITLE, "url": SLUG, "desc": DESC}); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("built", SLUG, len(TS), "tests")
