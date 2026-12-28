#!/usr/bin/env python3
"""Yoga and Pranayam (clinic side, own dawn theme): main page, four age routines, Surya Namaskar, pranayam, eyes, health problems.
Run:  python3 -I _dev/tools/build_yoga.py <site> [--draft]     Text and drawings: _dev/work/yoga/ (format in README.txt there).
Writes the pages, a strip on related pages (yo:ptr marks), sitemap and search entries. The Explore tile and More-menu line come from
build_explore.py, which reads _dev/work/explore/links/yoga.txt. Safe to run again. Order: build_bright_kids, build_sanatan, build_sanskrit, build_yoga, build_explore.
css/yoga.css and js/yoga.js are edited by hand: bump VER after a change."""
import html, importlib.util, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/yoga")
VER = "20261228"; DAY = "2026-12-28"; URL = "https://www.sadbhaavclinic.com/"; HUB = "yoga-pranayam"
L = ("en", "hi", "gu"); NAME = ("Yoga and Pranayam", "योग और प्राणायाम", "યોગ અને પ્રાણાયામ")
sp = importlib.util.spec_from_file_location("figures", os.path.join(SRC, "figures.py")); FIG = importlib.util.module_from_spec(sp); sp.loader.exec_module(FIG)
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
def tri(s, w=""):
    p = [x.strip() for x in s.split("||")]; assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:80]); return tuple(p)
def prose(s, l):
    qs = "" if l == "en" else "?lang=" + l
    def a(m):
        u, _, h = m.group(2).partition("#"); return '<a href="%s%s%s">%s</a>' % (u, qs, "#" + h if h else "", m.group(1))
    return re.sub(r"\[(.+?)\]\((.+?)\)", a, e(s))
def T(t, tag="span", cls=""): return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, prose(x, l), tag) for l, x in zip(L, t))

# ---------- poses ----------
COND, NOTE, POSE = {}, {}, {}
for n, line in enumerate(open(os.path.join(SRC, "poses.txt"), encoding="utf-8"), 1):
    line = line.rstrip("\n")
    if not line.strip(): cur = None; continue
    k, v = line[0], line[2:]; w = "poses.txt:%d" % n
    if k == "C": a, b = v.split(" | "); COND[a] = tri(b, w)
    elif k == "N": a, b = v.split(" | "); NOTE[a] = tri(b, w)
    elif k == "P": a, b, c = v.split(" | "); cur = POSE[a.split("+")[0]] = dict(id=a, name=tri(b, w), mean=tri(c, w), steps=[], b=None, e=None, c={})
    elif k == "-": cur["steps"].append(tri(v, w))
    elif k in "be": cur[k] = tri(v, w)
    elif k == "c":
        for x in v.split(): a, b = x.split(":"); assert a in COND, w; cur["c"][a] = (b[0], b[1:].lstrip(".")); assert cur["c"][a][1] in NOTE, (w, x)
    else: raise SystemExit("unknown line " + w)
EASY = ("Easier:", "आसान तरीक़ा:", "સહેલી રીત:")
SKIP, CHANGE = ("Leave out", "छोड़ दें", "છોડી દો"), ("Change it", "बदलकर करें", "બદલીને કરો")
def notes(c):
    return "".join('<div class="yo-note %s" data-c="%s" hidden><b>%s: %s</b> %s</div>' % ("no" if m == "x" else "ad", k, T(COND[k]), T(SKIP if m == "x" else CHANGE), T(NOTE[n])) for k, (m, n) in c.items())
def figs(i, who): return "".join(FIG.svg(x, who, "") .replace('role="img" aria-label=""', 'aria-hidden="true"') for x in i.split("+"))
def pose(i, who, num, story=None):
    p = POSE[i.split("+")[0]]
    return ('<li class="yo-pose" id="p-%s"><div class="fg%s">%s</div><div class="tx"><h3>%s<small>%s</small></h3>%s%s<ol>%s</ol><p class="br">%s</p>%s</div></li>' % (
        p["id"].split("+")[0], " two" if "+" in p["id"] else "", figs(p["id"], who), T(p["mean"] if story else p["name"]), T(p["name"] if story else p["mean"]), T(story, "p", "say") if story else "", notes(p["c"]),
        "".join("<li>%s</li>" % T(s) for s in p["steps"]), T(p["b"]), '<p class="es"><b>%s</b> %s</p>' % (T(EASY), T(p["e"])) if p["e"] else ""))

# ---------- widgets ----------
AGES = [("yoga-for-children", "child", "vrikshasana", ("Children", "बच्चे", "બાળકો"), ("5 to 12 years, 10 minutes", "5 से 12 वर्ष, 10 मिनट", "5 થી 12 વર્ષ, 10 મિનિટ")),
        ("yoga-for-teenagers", "adult", "virabhadrasana", ("Teenagers", "किशोर", "કિશોરો"), ("13 to 19 years, 15 minutes", "13 से 19 वर्ष, 15 मिनट", "13 થી 19 વર્ષ, 15 મિનિટ")),
        ("yoga-for-adults", "adult", "trikonasana", ("Adults", "वयस्क", "પુખ્ત વયના"), ("20 to 60 years, 20 minutes", "20 से 60 वर्ष, 20 मिनट", "20 થી 60 વર્ષ, 20 મિનિટ")),
        ("yoga-for-older-people", "elder", "vriksha-wall", ("After 60", "60 के बाद", "60 પછી"), ("With a chair, 12 minutes", "कुर्सी के साथ, 12 मिनट", "ખુરશી સાથે, 12 મિનિટ"))]
TWO = [("pranayam-breathing-guide", "adult", "nadi", ("Pranayam", "प्राणायाम", "પ્રાણાયામ"), ("Four calm breaths, with a circle to follow", "चार शांत श्वास, साथ चलने वाले गोले के साथ", "ચાર શાંત શ્વાસ, સાથે ચાલતા વર્તુળ સાથે")),
       ("surya-namaskar-12-steps", "adult", "sn4", ("Surya Namaskar", "सूर्य नमस्कार", "સૂર્ય નમસ્કાર"), ("12 steps with mantras, and a chair version", "मंत्रों के साथ 12 चरण, और कुर्सी वाला तरीक़ा", "મંત્ર સાથે 12 પગલાં, અને ખુરશીવાળી રીત"))]
def doors(D, cls): return '<div class="yo-doors %s">%s</div>' % (cls, "".join('<a class="k-%s" href="%s.html">%s<b>%s</b><span>%s</span></a>' % (w, s, figs(f, w), T(a), T(b)) for s, w, f, a, b in D))
BARS = [(("Downward dog", "अधोमुख श्वानासन", "અધોમુખ શ્વાનાસન"), 17, 28), (("Standing forward bend", "खड़े होकर आगे झुकना", "ઊભા રહીને આગળ નમવું"), 17, 27), (("Plough (Halasana)", "हलासन", "હલાસન"), 18, 24), (("Legs up the wall", "पैर दीवार पर ऊपर", "પગ દીવાલ પર ઊંચા"), 17, 21)]
STOP = [("Chest pain, or pain in the arm or jaw", "सीने में दर्द, या बाँह या जबड़े में दर्द", "છાતીમાં દુખાવો, કે હાથ કે જડબામાં દુખાવો"), ("Dizziness, breathlessness or a sudden bad headache", "चक्कर, साँस फूलना या अचानक तेज़ सिरदर्द", "ચક્કર, શ્વાસ ચડવો કે અચાનક સખત માથાનો દુખાવો"),
        ("Sharp pain, numbness or tingling", "तेज़ दर्द, सुन्नपन या झनझनाहट", "તીવ્ર દુખાવો, ખાલી ચડવી કે ઝણઝણાટી"), ("Blurred sight, flashes, new black spots or eye pain", "धुंधला दिखना, चमक, नए काले धब्बे या आँख में दर्द", "ઝાંખું દેખાવું, ઝબકારા, નવાં કાળાં ધાબાં કે આંખમાં દુખાવો")]
WA = "https://wa.me/917016912180"
def widget(w, P):
    if w == "ages": return doors(AGES, "four")
    if w == "two": return doors(TWO, "two")
    if w == "health":
        return '<fieldset class="yo-health"><legend class="sr">%s</legend>%s</fieldset><p class="yo-hres" aria-live="polite">%s</p>' % (T(("Health problems", "तकलीफ़ें", "તકલીફો")), "".join('<label><input type="checkbox" value="%s"><span>%s</span></label>' % (k, T(v)) for k, v in COND.items()),
            '<span class="on" hidden>%s</span>' % T(("Done. The poses on every page here now carry your notes. Look for the coloured lines.", "हो गया। अब यहाँ हर पेज के आसनों पर आपके लिए सूचना है। रंगीन पंक्तियाँ देखें।", "થઈ ગયું. હવે અહીંના દરેક પેજનાં આસન પર તમારા માટે સૂચના છે. રંગીન લીટીઓ જુઓ.")))
    if w == "start":
        return ('<div class="yo-start"><button type="button" class="yo-btn" data-go>%s</button><details class="yo-hd"><summary>%s <em class="yo-n" hidden></em></summary>%s</details></div>' % (
            T(("Practise one pose at a time", "एक-एक आसन करके अभ्यास करें", "એક-એક આસન કરીને અભ્યાસ કરો")), T(("Have a health problem? Mark it here", "कोई तकलीफ़ है? यहाँ निशान लगाएँ", "કોઈ તકલીફ છે? અહીં ટિક કરો")), widget("health", P)))
    if w == "stop":
        return '<section class="yo-stop"><h2>%s</h2><ul>%s</ul><p>%s</p></section>' % (T(("Stop at once if you feel", "ये हों तो तुरंत रुकें", "આવું થાય તો તરત અટકો")), "".join("<li>%s</li>" % T(x) for x in STOP),
            T(("Sit or lie down. For chest pain or sudden weakness call 108 or 112. For the eye signs, see an eye doctor the same day.", "बैठ या लेट जाएँ। सीने में दर्द या अचानक कमज़ोरी हो तो 108 या 112 पर फ़ोन करें। आँख के लक्षण हों तो उसी दिन आँख के डॉक्टर को दिखाएँ।", "બેસી કે સૂઈ જાઓ. છાતીમાં દુખાવો કે અચાનક નબળાઈ હોય તો 108 કે 112 પર ફોન કરો. આંખનાં લક્ષણ હોય તો તે જ દિવસે આંખના ડૉક્ટરને બતાવો.")))
    if w == "pacer":
        return ('<div class="yo-pace"><div class="ring" aria-hidden="true"><i></i></div><div><p class="say" aria-live="off"><span data-s="0">%s</span><span data-s="1" hidden>%s</span><span data-s="2" hidden>%s</span></p><p class="opt" role="group">%s</p><button type="button" class="yo-btn" data-pace><span data-w="0">%s</span><span data-w="1" hidden>%s</span></button></div></div>' % (
            T(("Ready when you are", "जब आप तैयार हों", "તમે તૈયાર હો ત્યારે")), T(("Breathe in", "साँस लें", "શ્વાસ લો")), T(("Breathe out", "साँस छोड़ें", "શ્વાસ છોડો")),
            "".join('<button type="button" data-in="%d" data-out="%d" aria-pressed="%s">%d : %d</button>' % (a, b, "true" if a == 3 else "false", a, b) for a, b in ((3, 4), (4, 6), (5, 7))), T(("Start", "शुरू करें", "શરૂ કરો")), T(("Stop", "रोकें", "અટકાવો")))
            + T(("The two numbers are seconds for the breath in and the breath out. If you feel short of breath, choose smaller numbers or stop.", "दो अंक साँस लेने और छोड़ने के सेकंड हैं। साँस कम पड़े तो छोटे अंक चुनें या रुक जाएँ।", "બે આંકડા શ્વાસ લેવાની અને છોડવાની સેકન્ડ છે. શ્વાસ ઓછો પડે તો નાના આંકડા પસંદ કરો કે અટકી જાઓ."), "p"))
    if w == "iop":
        return '<figure class="yo-iop"><figcaption>%s</figcaption><p class="key"><span><i class="a"></i>%s</span><span><i class="b"></i>%s</span></p>%s</figure>' % (
            T(("Eye pressure in mmHg, before and during the pose", "आँख का दबाव (mmHg), आसन से पहले और आसन के दौरान", "આંખનું દબાણ (mmHg), આસન પહેલાં અને આસન દરમિયાન")), T(("Sitting, before", "बैठे हुए, पहले", "બેઠાં બેઠાં, પહેલાં")), T(("Rise in the pose", "आसन में बढ़त", "આસનમાં વધારો")),
            "".join('<div class="r"><span class="n">%s</span><span class="t"><i class="a" style="width:%.1f%%"></i><i class="b" style="width:%.1f%%"></i></span><span class="v">%d → %d</span></div>' % (T(n), a / .3, (b - a) / .3, a, b) for n, a, b in BARS))
    if w == "call":
        return '<p><a class="yo-btn" href="tel:+917016912180">%s +91 70169 12180</a></p>' % T(("Call the clinic", "क्लिनिक को फ़ोन करें", "ક્લિનિકને ફોન કરો"))
    raise SystemExit("widget " + w)

# ---------- pages ----------
def parse():
    out = []
    for blk in re.split(r"^===\n", rd("_dev/work/yoga/pages.txt"), flags=re.M):
        P = dict(b=[], src=[], who="adult")
        for line in blk.split("\n"):
            if not line.strip(): continue
            k, v = line.split(" ", 1); w = P.get("slug", "") + ": " + line[:40]
            if k in ("@slug", "@title", "@desc", "@who", "@hero"): P[k[1:]] = v.strip()
            elif k in ("@name", "@sub", "@age"): P[k[1:]] = tri(v, w)
            elif k == "#": i, t = v.split(" | "); P["b"].append((k, i, tri(t, w)))
            elif k in "=.>!1-+": P["b"].append((k, tri(v, w)))
            elif k in ("TH", "TR"): P["b"].append((k, [tri(x, w) for x in v.split(" :: ")]))
            elif k in ("POSES", "WIDGET"): P["b"].append((k, v.split()))
            elif k == "STORY": i, t = v.split(" | "); P["b"].append((k, i, tri(t, w)))
            elif k == "SN": P["b"].append((k, v.split(" | ")))
            elif k == "CH": i, t = v.split(" | "); P["b"].append((k, i, tri(t, w)))
            elif k in ("LINKS", "LINKS?"): h, a, b = v.split(" | "); P["b"].append((k, h, tri(a, w), tri(b, w)))
            elif k == "SRC": P["src"].append(v.split(" | "))
            else: raise SystemExit("unknown line " + w)
        out.append(P)
    return out
PAGES = parse(); BY = {P["slug"]: P for P in PAGES}
AVOID, FINE = ("Leave out or change", "छोड़ें या बदलें", "છોડો કે બદલો"), ("Usually fine", "आम तौर पर ठीक", "સામાન્ય રીતે ચાલે")
def links(G):
    o = []
    for k, h, a, b in G:
        hs = h.split(","); 
        if not all(os.path.exists(os.path.join(SITE, x)) or x[:-5] in BY for x in hs):
            assert k == "LINKS?", h; continue
        o.append('<a href="%s">%s<span>%s</span></a>' % (hs[0], T(a, "b"), T(b)) if len(hs) == 1 else "".join('<a class="l-%s" href="%s"><b lang="%s">%s</b><span lang="%s">%s</span></a>' % (l, x, l, e(a[i]), l, e(b[i])) for i, (l, x) in enumerate(zip(L, hs))))
    return '<div class="yo-links">%s</div>' % "".join(o) if o else ""
def body(P):
    o = [T(P["b"][0][1], "p", "lead")]; B = P["b"][1:]; j = 0; n = 0; op = False; who = P["who"]
    while j < len(B):
        k = B[j][0]; same = {"TH": ("TR",), "LINKS": ("LINKS", "LINKS?"), "LINKS?": ("LINKS", "LINKS?")}.get(k, (k,)); z = j + 1
        while z < len(B) and B[z][0] in same: z += 1
        G = B[j:z]
        if k == "#":
            z = j + 1; o.append("%s<section><h2 id=\"%s\">%s</h2>" % ("</section>" if op else "", B[j][1], T(B[j][2]))); op = True
        elif k in "=>!": o += [T(x[1], "p", {"=": "", ">": "yo-small", "!": "yo-warn"}[k]) for x in G]
        elif k == ".": o.append("<ul>%s</ul>" % "".join("<li>%s</li>" % T(x[1]) for x in G))
        elif k == "1": o.append('<ol class="yo-rules">%s</ol>' % "".join("<li>%s</li>" % T(x[1]) for x in G))
        elif k in "-+": o.append('<div class="yo-list %s"><h3>%s</h3><ul>%s</ul></div>' % ("no" if k == "-" else "ok", T(AVOID if k == "-" else FINE), "".join("<li>%s</li>" % T(x[1]) for x in G)))
        elif k == "TH":
            hd = G[0][1]; o.append('<div class="yo-tb"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % ("".join("<th>%s</th>" % T(c) for c in hd), "".join("<tr>%s</tr>" % "".join('<td><span class="h" aria-hidden="true">%s</span>%s</td>' % (T(hd[i]), T(c)) for i, c in enumerate(x[1])) for x in G[1:])))
        elif k == "POSES":
            o.append('<ol class="yo-poses" style="counter-reset:p %d">%s</ol>' % (n, "".join(pose(i, who, 0) for i in B[j][1]))); n += len(B[j][1])
        elif k == "STORY": o.append('<ol class="yo-poses">%s</ol>' % "".join(pose(x[1], who, 0, x[2]) for x in G))
        elif k == "SN":
            it = []
            for x in G:
                c = x[1]; it.append('<li%s>%s<p class="mt" lang="sa">%s</p><h3>%s</h3>%s<p class="br">%s%s</p></li>' % (' class="low"' if len(c) > 5 else "", figs(c[0], who), e(c[1]), T(tri(c[2])), T(tri(c[3]), "p"), T(tri(c[4])), "<em>%s</em>" % T(("Head low", "सिर नीचे", "માથું નીચું")) if len(c) > 5 else ""))
            o.append('<ol class="yo-sn">%s</ol>' % "".join(it))
        elif k == "CH": o.append('<ol class="yo-sn ch">%s</ol>' % "".join("<li>%s%s</li>" % (figs(x[1], who), T(x[2], "p")) for x in G))
        elif k == "WIDGET": o += [widget(x[1][0], P) for x in G]
        elif k.startswith("LINKS"): o.append(links(G))
        j = z
    if op: o.append("</section>")
    if P["src"]: o.append('<details class="yo-src"><summary>%s</summary><ul lang="en">%s</ul></details>' % (T(("Where this comes from", "यह जानकारी कहाँ से है", "આ માહિતી ક્યાંથી છે")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (u, e(t)) for t, u in P["src"])))
    return "\n".join(o)
CARE = ('This section gives general information. It does not replace the advice of your own doctor or a trained yoga teacher. Seen a mistake? Please write to <a href="mailto:sadbhaavclinic@gmail.com?subject=Yoga%20pages">sadbhaavclinic@gmail.com</a>.',
        'इस भाग में सामान्य जानकारी है। यह आपके डॉक्टर या प्रशिक्षित योग शिक्षक की सलाह की जगह नहीं लेता। कोई भूल दिखे तो कृपया <a href="mailto:sadbhaavclinic@gmail.com?subject=Yoga%20pages">sadbhaavclinic@gmail.com</a> पर लिखें।',
        'આ વિભાગમાં સામાન્ય માહિતી છે. તે તમારા ડૉક્ટર કે તાલીમ પામેલા યોગ શિક્ષકની સલાહની જગ્યા લેતો નથી. કોઈ ભૂલ દેખાય તો કૃપા કરી <a href="mailto:sadbhaavclinic@gmail.com?subject=Yoga%20pages">sadbhaavclinic@gmail.com</a> પર લખો.')
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
EARLY = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
ORDER = [P["slug"] for P in PAGES]
def shell(P):
    slug, title, desc = P["slug"], P["title"], P["desc"]; f = slug + ".html"; assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h = re.sub(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1)
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/yoga-pranayam.jpg").replace(URL + "child-eye-test-age-guide.html", URL + f)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/yoga.css?v=%s">\n    %s' % (VER, EARLY))
    hub = slug == HUB; crumbs = [("Home", "index.html"), (NAME[0], HUB + ".html")] + ([] if hub else [(P["name"][0], f)])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(crumbs)]},
           {"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": desc, "url": URL + f, "inLanguage": list(L), "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    cr = '<a href="index.html">%s</a> / ' % T(("Home", "मुखपृष्ठ", "મુખ્ય પેજ")) + ("<span>%s</span>" % T(NAME) if hub else '<a href="%s.html">%s</a> / <span>%s</span>' % (HUB, T(NAME), T(P["name"])))
    H = P["hero"].split(); art = FIG.row(H, P["who"], 26, "wide" if hub else "three", .5) + (FIG.row(["sn1", "sn4", "bhujangasana"], P["who"], 22, "narrow", .5) if hub else "")
    hero = '<section class="yo-hero k-%s%s"><div class="container"><p class="yo-cr">%s</p><h1>%s</h1>%s<p class="yo-sub">%s</p></div><div class="yo-row">%s</div></section>\n' % (P["who"], " hub" if hub else "", cr, T(P["name"]), '<p class="yo-age">%s</p>' % T(P["age"]) if "age" in P else "", T(P["sub"]), art)
    bar = ('<div class="yo-bar"><div class="container"><a href="%s.html">%s</a><div class="yo-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div></div>\n') % (HUB, T(NAME))
    end = "" if hub else '<nav class="yo-more"><h2>%s</h2><div>%s</div></nav>' % (T(("More in this section", "इस भाग में और", "આ વિભાગમાં વધુ")), "".join('<a href="%s.html">%s</a>' % (s, T(BY[s]["name"])) for s in ORDER if s != slug))
    dlg = '<dialog class="yo-dlg" aria-label="%s"><div class="hd"><span class="ct"></span><button type="button" data-x>%s</button></div><ol class="yo-poses one"></ol><div class="ft"><button type="button" class="yo-btn line" data-p>%s</button><button type="button" class="yo-btn" data-n>%s</button></div><p class="end" hidden>%s</p></dialog>' % (
        q(NAME[0]), T(("Close", "बंद करें", "બંધ કરો")), T(("Back", "पीछे", "પાછળ")), T(("Next", "आगे", "આગળ")), T(("Well done. Stay quiet for a moment before you get up.", "बहुत अच्छा। उठने से पहले कुछ पल शांत रहें।", "સરસ. ઊઠતા પહેલાં થોડી ક્ષણ શાંત રહો."))) if any(x[0] in ("POSES", "STORY") for x in P["b"]) else ""
    s = '<script src="js/site-extras.js'; assert s in FOOT
    wr(f, h + hero + '<div class="yo k-%s">\n' % P["who"] + bar + '<div class="container">\n' + body(P) + "\n" + end + '<div class="yo-care">%s</div>' % "".join('<p class="l-%s" lang="%s">%s</p>' % (l, l, x) for l, x in zip(L, CARE)) + dlg + "\n</div>\n</div>\n" + FOOT.replace(s, '<script src="js/yoga.js?v=%s" defer></script>\n%s' % (VER, s), 1))
for P in PAGES: shell(P)

# ---------- links from other pages, sitemap, search ----------
if "--draft" not in sys.argv:
    EYE = "yoga-glaucoma-after-eye-surgery"; KID = "yoga-for-children"
    PTR = {"sanatan-dharma-knowledge": (HUB, ""), "sanatan-yoga-sutras": (HUB, ""), "sanatan-four-yogas": (HUB, ""), "sanatan-gita-chapter-6": (HUB, ""), "bright-kids-corner": (KID, "en"), "bright-kids-corner-hindi": (KID, "hi"), "bright-kids-corner-gujarati": (KID, "gu"),
           "glaucoma-treatment": (EYE, "en"), "glaucoma-hindi": (EYE, "hi"), "glaucomagujarati": (EYE, "gu"), "eyeexercises": (EYE, "en"), "after-cataract-surgery-care": (EYE, "en"), "after-cataract-hindi": (EYE, "hi")}
    LINE = {HUB: ("Short, safe yoga and breathing routines for every age.", "हर उम्र के लिए योग और श्वास के छोटे, सुरक्षित क्रम।", "દરેક ઉંમર માટે યોગ અને શ્વાસના ટૂંકા, સલામત ક્રમ."), KID: ("A ten-minute forest story in yoga poses, for ages 5 to 12.", "योगासनों में दस मिनट की जंगल की कहानी, 5 से 12 वर्ष के लिए।", "યોગાસનમાં દસ મિનિટની જંગલની વાર્તા, 5 થી 12 વર્ષ માટે."),
            EYE: ("Which poses are safe with glaucoma, and when to restart after an eye operation.", "काला मोतिया में कौन से आसन सुरक्षित हैं, और आँख के ऑपरेशन के बाद कब शुरू करें।", "ઝામરમાં કયાં આસન સલામત છે, અને આંખના ઓપરેશન પછી ક્યારે શરૂ કરવું.")}
    OPEN = ("Open the page", "पेज खोलें", "પેજ ખોલો"); foot = '<footer class="ftco-footer">'
    for f, (s, l1) in PTR.items():
        t = o = rd(f + ".html"); t = re.sub(r"<!-- yo:ptr -->.*?<!-- /yo:ptr -->\n", "", t, flags=re.S); assert t.count(foot) == 1, f
        x = "".join('<div class="container%s" lang="%s"><div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;background:#ECEBFA;border-bottom:6px solid #F0654A;padding:20px 24px;margin:0 0 40px"><p style="margin:0;flex:1 1 260px;color:#23224A"><strong style="color:#24276B">%s</strong><br>%s</p><a href="%s.html%s" style="background:#24276B;color:#fff;border-radius:999px;padding:12px 22px;font-weight:600">%s</a></div></div>' % (
            "" if l1 else " l-" + l, l, e(BY[s]["name"][i]), e(LINE[s][i]), s, "?lang=" + l if l != "en" else "", OPEN[i]) for i, l in enumerate(L) if l1 in ("", l))
        t = t.replace(foot, "<!-- yo:ptr -->" + x + "<!-- /yo:ptr -->\n" + foot)
        if t != o: wr(f + ".html", t)
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for P in PAGES:
        u = P["slug"] + ".html"
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=P["title"], desc=P["desc"])
        else: ix.append({"title": P["title"], "url": u, "desc": P["desc"]})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("pages", len(PAGES), "poses", len(POSE))
