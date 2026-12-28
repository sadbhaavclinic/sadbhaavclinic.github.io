#!/usr/bin/env python3
"""Healthy Indian Kitchen (clinic side, own turmeric and brinjal theme): main page and topic pages in English, Hindi and Gujarati.
Run:  python3 -I _dev/tools/build_kitchen.py <site> [--draft]     Text: _dev/work/kitchen/*.txt (format in README.txt there).
Writes healthy-indian-kitchen.html and kitchen-*.html; without --draft also a strip on five diabetes pages, a Patients' Zone card, sitemap and search entries.
The menu line and the Explore tile come from _dev/work/explore/links/kitchen.txt through build_explore.py, which runs last.
Safe to run again. css/kitchen.css and js/kitchen.js are edited by hand: bump VER after a change."""
import glob, html, json, math, os, random, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/kitchen")
VER = "20261228"; DAY = "2026-12-28"; URL = "https://www.sadbhaavclinic.com/"
HUB = "healthy-indian-kitchen.html"; L = ("en", "hi", "gu")
NAME = ("Healthy Indian Kitchen", "सेहतमंद भारतीय रसोई", "સ્વસ્થ ભારતીય રસોડું")
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)

# ---------- drawing: a steel thali from above ----------
FOOD = {"dal": ("#E9A21B", "#F7C95A"), "greens": ("#2E6B2F", "#5E9A3C"), "bhindi": ("#5C8A2E", "#A9C75A"), "gajar": ("#D9541E", "#F08A3C"), "ringan": ("#5B2560", "#8A4A8F"), "curd": ("#FBFAF4", "#E6E3D6"),
        "chana": ("#8A4B1E", "#C98244"), "beet": ("#8E1B45", "#C4446F"), "mag": ("#6E8B2A", "#A5BC55"), "salt": ("#F4F4F4", "#C9CFD2"), "fruit": ("#E2702A", "#F6B35B"), "label": ("#C9D2D6", "#93A0A6")}
def katori(x, y, r, k, seed=1):
    a, b = FOOD[k]; R = random.Random(seed); s = '<circle cx="%d" cy="%d" r="%d" fill="#AEB8BD"/><circle cx="%d" cy="%d" r="%d" fill="#F4F7F8"/><circle cx="%d" cy="%d" r="%.1f" fill="%s"/>' % (x + 3, y + 5, r, x, y, r, x, y, r * .84, a)
    for i in range(16 if r > 30 else 9):
        t = R.random() * 6.28; d = r * .7 * math.sqrt(R.random()); px, py = x + d * math.cos(t), y + d * math.sin(t); w = r * R.uniform(.08, .17)
        if k in ("greens", "mag"): s += '<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="%s" transform="rotate(%d %.1f %.1f)"/>' % (px, py, w * 1.7, w * .8, b, R.randrange(180), px, py)
        elif k == "bhindi": s += '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#F2F0C8"/>' % (px, py, w * 1.2, b, px, py, w * .5)
        elif k in ("gajar", "ringan", "beet", "fruit"): s += '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="2" fill="%s" transform="rotate(%d %.1f %.1f)"/>' % (px - w, py - w, w * 2, w * 1.6, b, R.randrange(90), px, py)
        else: s += '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/>' % (px, py, w * (.8 if k != "chana" else 1.25), b)
    return s
def rotli(x, y, r, seed=3):
    R = random.Random(seed); s = '<circle cx="%d" cy="%d" r="%d" fill="#B98A4E"/><circle cx="%d" cy="%d" r="%d" fill="#E8C78F"/>' % (x + 2, y + 4, r, x, y, r)
    for i in range(17):
        t = R.random() * 6.28; d = r * .84 * math.sqrt(R.random()); s += '<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#A8692F" opacity=".75"/>' % (x + d * math.cos(t), y + d * math.sin(t), r * R.uniform(.03, .09), r * R.uniform(.03, .07))
    return s
PLATE = '<circle cx="206" cy="210" r="188" fill="#8D6A10" opacity=".28"/><circle cx="200" cy="200" r="190" fill="#C6CFD3"/><circle cx="200" cy="200" r="186" fill="#EEF2F3"/><circle cx="200" cy="200" r="168" fill="#D3DADD"/><circle cx="200" cy="200" r="164" fill="#E3E8EA"/>'
def thali(ks, cls="pl"):
    s = '<svg class="%s" viewBox="0 0 400 400" aria-hidden="true">%s' % (cls, PLATE) + rotli(256, 254, 76)
    for (x, y, r), k, i in zip(((112, 118, 50), (74, 222, 48), (138, 306, 50), (226, 92, 50), (316, 148, 40)), ks, range(9)): s += katori(x, y, r, k, i + 2)
    return s + '<path d="M158 214a26 26 0 0 1 46-14z" fill="#F7D83B" stroke="#E2B400" stroke-width="4"/></svg>'
def bowl(k): return '<svg viewBox="0 0 100 100" aria-hidden="true">%s</svg>' % (rotli(50, 49, 45) if k == "rotli" else katori(49, 48, 46, k, 5))

# ---------- text ----------
def tri(s, w=""):
    p = [x.strip() for x in s.split("||")]
    if len(p) == 1: p *= 3
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:90]); return tuple(p)
def prose(s, l):  # [[page.html|words]] is a link, **words** is bold
    def link(m):
        u = m.group(1); f = re.split("[#?]", u)[0]; assert f.startswith("tel:") or os.path.exists(os.path.join(SITE, f)) or f in SLUGS, "missing page " + f
        return '<a class="t" href="%s">%s</a>' % (u, m.group(2))
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", re.sub(r"\[\[([^|\]]+)\|(.+?)\]\]", link, e(s)))
def T(t, tag="span", cls=""):
    if len(set(t)) == 1: return "<%s%s>%s</%s>" % (tag, ' class="%s"' % cls if cls else "", prose(t[0], "en"), tag)
    return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, prose(x, l), tag) for l, x in zip(L, t))
def parse(f):
    P = {"secs": [], "src": [], "file": os.path.basename(f), "pic": ["dal", "greens", "gajar", "curd", "bhindi"], "icon": "dal"}; sec = None
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (P["file"], n)
        if not line.strip(): continue
        k, v = line.split(" ", 1); v = v.strip(); c = [x.strip() for x in v.split(" :: ")]
        if k in ("@slug", "@title", "@desc", "@icon"): P[k[1:]] = v
        elif k == "@pic": P["pic"] = v.split()
        elif k in ("@name", "@sub", "@lead", "@short"): P[k[1:]] = tri(v, w)
        elif k == "@src": P["src"].append(c)
        elif k == "#": i, t = v.split(" | ", 1); sec = []; P["secs"].append({"id": i, "t": tri(t, w), "b": sec})
        elif k == "@w": sec.append((k, v))
        else:
            assert k in ("=", "=n", "##", "-", "!", "+", "TH", "TR", "SW", "QA", "[", "R", "RI", "RS", "RG", "RC", "DAY", "ML"), "unknown line " + w
            if k == "R": sec.append((k, c[0], c[1].split(), [tri(x, w) for x in c[2:]]))
            else: sec.append((k, [tri(x, w) for x in c]))
    return P

SHOW = {"d": ("Diabetes", "डायबिटीज़", "ડાયાબિટીસ"), "b": ("Blood pressure", "ब्लड प्रेशर", "બ્લડ પ્રેશર"), "e": ("Eye health", "आँखों की सेहत", "આંખનું સ્વાસ્થ્ય"), "q": ("Ready in 30 minutes", "30 मिनट में तैयार", "30 મિનિટમાં તૈયાર")}
ING = ("You need", "सामग्री", "સામગ્રી"); HOW = ("Method", "विधि", "રીત")
MEAL = (("Morning", "सुबह", "સવાર"), ("Lunch", "दोपहर", "બપોર"), ("Around 4 or 5 pm", "शाम 4–5 बजे", "સાંજે 4–5 વાગ્યે"), ("Dinner", "रात", "રાત"))
def recipe(rows):
    k, i, tags, c = rows[0]; g = {x: [r[1] for r in rows if r[0] == x] for x in ("RI", "RS", "RG", "RC")}
    tg = [SHOW[t] for t in tags if t != 'q']; meta = tuple(c[1][j] + ". " + (", ".join(t[j] for t in tg)) + "." for j in range(3))
    return '<article class="hk-r" id="%s" data-t="%s">%s%s<div class="hk-rg"><div><h4>%s</h4><ul>%s</ul></div><div><h4>%s</h4><ol>%s</ol>%s%s</div></div></article>' % (i, " ".join(tags), T(c[0], "h3"), T(meta, "p", "hk-m"), T(ING),
        "".join("<li>%s</li>" % T(x[0]) for x in g["RI"]), T(HOW), "".join("<li>%s</li>" % T(x[0]) for x in g["RS"]), "".join(T(x[0], "p", "hk-n") for x in g["RG"]), "".join('<div class="hk-care">%s</div>' % T(x[0], "p") for x in g["RC"]))
def blocks(b, P):
    o = []; j = 0
    while j < len(b):
        k = b[j][0]; z = j + 1; same = {"TH": ("TR",), "R": ("RI", "RS", "RG", "RC"), "DAY": ("ML",)}.get(k, (k,) if k in ("-", "!", "+", "SW", "QA", "[") else ())
        while z < len(b) and b[z][0] in same: z += 1
        G = b[j:z]
        if k == "=": o.append(T(G[0][1][0], "p"))
        elif k == "=n": o.append(T(G[0][1][0], "p", "hk-n"))
        elif k == "##": o.append("<h3>%s</h3>" % T(G[0][1][0]))
        elif k == "-": o.append('<ul class="b">%s</ul>' % "".join("<li>%s</li>" % T(x[1][0]) for x in G))
        elif k in "!+": o.append('<div class="%s">%s</div>' % ("hk-care" if k == "!" else "hk-tip", "".join(T(x[1][0], "p") for x in G)))
        elif k == "TH": o.append('<div class="hk-tb st"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % ("".join("<th>%s</th>" % T(c) for c in G[0][1]), "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % T(c) for c in x[1]) for x in G[1:])))
        elif k == "SW": o.append('<dl class="hk-sw">%s</dl>' % "".join('<div><dt>%s</dt><dd class="to">%s</dd><dd>%s</dd></div>' % tuple(T(c) for c in x[1]) for x in G))
        elif k == "QA": o.append("".join('<details class="q"><summary>%s</summary>%s</details>' % (T(x[1][0]), T(x[1][1], "p")) for x in G))
        elif k == "[": o.append('<div class="hk-c">%s</div>' % "".join('<label><input type="checkbox" data-c="%d">%s</label>' % (i, T(x[1][0])) for i, x in enumerate(G)))
        elif k == "R": o.append(recipe(G))
        elif k == "DAY": o.append("<section>%s<dl>%s</dl></section>" % ("<h3>%s</h3>" % T(G[0][1][0]), "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (T(m), T(x[1][0])) for m, x in zip(MEAL, G[1:])))); assert len(G) == 5
        elif k == "@w": o.append(WIDGET[b[j][1]](P))
        j = z
    return "\n".join(o).replace("</section>\n<section>", "</section><section>")

def nav(P): return '<nav class="hk-nav">%s</nav>' % "".join('<a href="%s">%s<span><b>%s</b>%s</span></a>' % (x["slug"] + ".html", bowl(x["icon"]), T(x["name"]), T(x["short"])) for x in PAGES if x is not P and x["slug"] + ".html" != HUB)
PRINT = ("Print", "प्रिंट करें", "પ્રિન્ટ કરો")
WIDGET = {"nav": nav, "thali": lambda P: '<div class="hk-th" id="hk-thali"></div>',
          "filter": lambda P: '<div class="hk-fl"><button type="button" data-f="" aria-pressed="true">%s</button>%s</div>' % (T(("All recipes", "सभी व्यंजन", "બધી વાનગી")), "".join('<button type="button" data-f="%s" aria-pressed="false">%s</button>' % (k, T(v)) for k, v in SHOW.items())),
          "index": lambda P: '<nav class="hk-jump">%s</nav>' % "".join('<a href="#%s">%s</a>' % (x[1], T(x[3][0])) for s in P["secs"] for x in s["b"] if x[0] == "R"),
          "print": lambda P: '<p class="hk-np"><button type="button" class="hk-btn" data-print>%s</button></p>' % T(PRINT), "wk": lambda P: '<div class="hk-wk">', "/wk": lambda P: "</div>"}
ASK = tri(open(os.path.join(SRC, "ask-first.txt"), encoding="utf-8").read().strip())
NOTE = ("This page gives general food advice. It does not replace your doctor or dietitian, and food does not replace medicines. Never stop or change a medicine because of what you read here.",
        "इस पेज पर भोजन की सामान्य सलाह है। यह आपके डॉक्टर या डाइटीशियन की जगह नहीं लेती, और भोजन दवा की जगह नहीं लेता। यहाँ पढ़कर कोई दवा बंद न करें, न बदलें।",
        "આ પેજ પર ખોરાકની સામાન્ય સલાહ છે. તે તમારા ડૉક્ટર કે ડાયેટિશિયનની જગ્યા લેતી નથી, અને ખોરાક દવાની જગ્યા લેતો નથી. અહીં વાંચીને કોઈ દવા બંધ ન કરો કે બદલો નહીં.")

# ---------- page shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
EARLY = "<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n"
def shell(P):
    slug = P["slug"] + ".html"; title, desc = P["title"], P["desc"]; hub = slug == HUB; assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h = re.sub(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1)
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/healthy-indian-kitchen.jpg").replace(URL + "child-eye-test-age-guide.html", URL + slug)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/kitchen.css?v=%s">\n    %s' % (VER, EARLY))
    crumbs = [("Home", "index.html"), (NAME[0], HUB)] + ([] if hub else [(P["name"][0], slug)])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(crumbs)]},
           {"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    cr = '<a href="index.html">%s</a> / ' % T(("Home", "मुखपृष्ठ", "મુખ્ય પેજ")) + ("<span>%s</span>" % T(NAME) if hub else '<a href="%s">%s</a>' % (HUB, T(NAME)))
    hero = '<section class="hk-hero%s"><div class="container">%s<p class="hk-cr">%s</p><h1>%s</h1><p class="hk-sub">%s</p></div></section>\n' % ("" if hub else " in", thali(P["pic"]), cr, T(P["name"]), T(P["sub"]))
    bar = '<div class="hk-bar"><div class="container"><a href="%s">%s</a><div class="hk-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div></div>\n' % (HUB, T(("All kitchen pages", "रसोई के सभी पेज", "રસોડાનાં બધાં પેજ") if not hub else NAME))
    body = [T(P["lead"], "p", "lead")]
    if not hub: body.append('<nav class="hk-jump" aria-label="On this page">%s</nav>' % "".join('<a href="#%s">%s</a>' % (s["id"], T(s["t"])) for s in P["secs"]))
    for s in P["secs"]: body.append('<section><h2 id="%s">%s</h2>\n%s</section>' % (s["id"], T(s["t"]), blocks(s["b"], P)))
    if not hub: body.append('<section class="hk-np"><h2 id="more">%s</h2>%s</section>' % (T(("More from the kitchen", "रसोई से और", "રસોડામાંથી વધુ")), nav(P)))
    body.append('<div class="hk-care" id="ask">%s</div>' % T(ASK, "p"))
    body.append('<div class="hk-src"><h2>%s</h2><ul>%s</ul>%s</div>' % (T(("Where this advice comes from", "यह सलाह कहाँ से है", "આ સલાહ ક્યાંથી છે")), "".join('<li><a href="%s" rel="noopener" target="_blank">%s</a></li>' % (q(u), e(t)) for t, u in P["src"]), T(NOTE, "p")))
    s = '<script src="js/site-extras.js'; assert s in FOOT
    wr(slug, h + hero + '<div class="hk" data-slug="%s">\n' % P["slug"] + bar + '<div class="container">\n' + "\n".join(body) + "\n</div>\n</div>\n" + FOOT.replace(s, '<script src="js/kitchen.js?v=%s" defer></script>\n%s' % (VER, s), 1))

PAGES = [parse(f) for f in sorted(glob.glob(os.path.join(SRC, "[0-9]*.txt")))]; SLUGS = {p["slug"] + ".html" for p in PAGES}
for P in PAGES: shell(P)

if "--draft" not in sys.argv:
    t = rd("patientzone.html")
    if 'class="intl-card" href="%s"' % HUB not in t:
        k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in t
        wr("patientzone.html", t.replace(k, '<a class="intl-card" href="%s"><strong>%s</strong><span>Everyday vegetarian food for diabetes, blood pressure and eye health, in English, Hindi and Gujarati</span></a>\n          ' % (HUB, NAME[0]) + k, 1))
    PT = {"en": (NAME[0], "Everyday vegetarian food for diabetes, blood pressure and your eyes, with recipes and a one-week menu.", "Open the kitchen", ""),
          "hi": (NAME[1], "डायबिटीज़, ब्लड प्रेशर और आँखों के लिए रोज़ का शाकाहारी खाना, व्यंजन और एक हफ़्ते का मेन्यू।", "रसोई खोलें", "?lang=hi"),
          "gu": (NAME[2], "ડાયાબિટીસ, બ્લડ પ્રેશર અને આંખ માટે રોજનું શાકાહારી જમવાનું, વાનગીઓ અને એક અઠવાડિયાનું મેનુ.", "રસોડું ખોલો", "?lang=gu")}
    for f, l in (("diabetic-retinopathy-treatment", "en"), ("diabetes-eye-action-plan-hindi", "hi"), ("diabetes-eye-hindi", "hi"), ("diabetes-eye-action-plan-gujarati", "gu"), ("diabeteseyegujarati", "gu")):
        t = re.sub(r"<!-- hk:ptr -->.*?<!-- /hk:ptr -->\n", "", rd(f + ".html"), flags=re.S); foot = '<footer class="ftco-footer">'; assert t.count(foot) == 1, f; n, d, c, qs = PT[l]
        # one strip above the footer, own colours, so it needs no extra style sheet
        wr(f + ".html", t.replace(foot, '<!-- hk:ptr --><div class="container" lang="%s"><div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;background:#F6B91A;border-radius:24px;padding:20px 26px;margin:0 0 40px"><p style="margin:0;flex:1 1 260px;color:#3E1440"><strong style="color:#3E1440">%s</strong><br>%s</p><a href="%s%s" style="background:#3E1440;color:#fff;border-radius:24px;padding:12px 22px;font-weight:600">%s</a></div></div><!-- /hk:ptr -->\n' % (l, n, d, HUB, qs, c) + foot))
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for P in PAGES:
        u = P["slug"] + ".html"
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=P["title"], desc=P["desc"])
        else: ix.append({"title": P["title"], "url": u, "desc": P["desc"]})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("pages", len(PAGES), "recipes", sum(b[0] == "R" for P in PAGES for s in P["secs"] for b in s["b"]))
