#!/usr/bin/env python3
"""Caring for Someone at Home (clinic side): main page and ten topic pages, each in English, Hindi and Gujarati.
Run:  python3 -I _dev/tools/build_home_care.py <site> [--draft]     Text: _dev/work/home-care/*.txt (format in README.txt there), drawings: figures.py.
Writes caring-for-someone-at-home.html and home-care-*.html; without --draft also the sitemap and search entries and a card on patientzone.html. Safe to run again.
The menu line and the tiles come from build_explore.py, which reads _dev/work/explore/links/homecare.txt: run it after this one, then footer_family.py.
css/home-care.css and js/home-care.js are edited by hand: bump VER after a change."""
import glob, html, importlib.util, json, os, re, sys

sys.dont_write_bytecode = True
SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/home-care")
VER = "20261228"; DAY = "2026-12-28"; CHECKED = ("28 December 2026", "28 दिसंबर 2026", "28 ડિસેમ્બર 2026"); URL = "https://www.sadbhaavclinic.com/"
HUB = "caring-for-someone-at-home.html"; L = ("en", "hi", "gu"); IMG = "images/caring-for-someone-at-home.jpg"
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
sp = importlib.util.spec_from_file_location("figures", os.path.join(SRC, "figures.py")); FIG = importlib.util.module_from_spec(sp); sp.loader.exec_module(FIG)

def tri(s, w=""):
    p = [x.strip() for x in s.split("||")]
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:90])
    assert not re.search("[\u0900-\u0963\u0966-\u097f]", p[2]) and not re.search("[\u0a80-\u0aff]", p[1]), "wrong script: " + w
    assert all(x.count("**") % 2 == 0 for x in p), "bold not closed: " + w
    return tuple(p)
OPEN = {"en": "See here", "hi": "यहाँ देखें", "gu": "અહીં જુઓ"}
def md(s, l):
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", e(s))
    return re.sub(r"\[\[([\w.-]+)\]\]", lambda m: '<a href="%s">%s</a>' % (m[1], OPEN[l]), s)
def T(t, tag="span", cls=""): return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, md(x, l), tag) for l, x in zip(L, t))
def ic(n): return '<span class="fa-solid %s" aria-hidden="true"></span>' % n
def there(h, w):
    f = h.split("#")[0]; assert f in OWN or os.path.exists(os.path.join(SITE, f)), "no such page: %s %s" % (f, w)

FILES = sorted(glob.glob(os.path.join(SRC, "[0-9]*.txt")))
OWN = {HUB} | {re.search(r"^@slug (\S+)", open(f, encoding="utf-8").read(), re.M)[1] + ".html" for f in FILES}
def parse(f):
    P = {"b": [], "src": [], "more": []}
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (os.path.basename(f), n)
        if not line.strip(): continue
        for h in re.findall(r"\[\[([\w.-]+)\]\]", line): there(h, w)
        k, _, v = line.partition(" "); v = v.strip()
        if k in ("@slug", "@icon", "@title", "@desc", "@group"): P[k[1:]] = v
        elif k in ("@name", "@sub", "@say"): P[k[1:]] = tri(v, w)
        elif k == "@src": P["src"].append([x.strip() for x in v.split(" | ")])
        elif k == "@more": h, t = v.split(" ", 1); there(h, w); P["more"].append((h, tri(t, w)))
        elif k == "P": a, c = v.split(" | ", 1); assert a in FIG.P, w; P["b"].append((k, a, tri(c, w)))
        elif k == "W": P["b"].append((k, v))
        elif k in ("L", "#", "#x", "#h", "#c", "#n", "1", ".", "[", "=", ">", "!"): P["b"].append((k, tri(v, w)))
        else: raise SystemExit("unknown line " + w)
    return P

# ---------- parts ----------
NUM = {"112": ("Emergency", "इमरजेंसी", "ઇમરજન્સી"), "108": ("Ambulance", "एम्बुलेंस", "એમ્બ્યુલન્સ")}
def call(n): return '<a class="hc-call" href="tel:%s">%s<b>%s</b>%s</a>' % (n, ic("fa-phone"), n, T(NUM[n]))
CALLS = '<div class="hc-calls">%s%s</div>' % (call("108"), call("112"))
BOX = {"#x": ("hc-no", "fa-circle-xmark"), "#h": ("hc-doc", "fa-user-doctor"), "#c": ("hc-now", "fa-phone"), "#n": ("hc-num", "fa-phone")}
def number(t):
    m = re.match(r"([\d ]+): (.*)", t[0]); assert m, t
    return '<li><a href="tel:%s">%s</a>%s</li>' % (m[1].replace(" ", ""), m[1], T((m[2],) + t[1:]))
def body(P):
    o = []; lst = sec = None; n = tick = 0; kind = ""
    def close():
        nonlocal lst
        if lst: o.append("</%s>" % lst); lst = None
    for x in P["b"]:
        k = x[0]
        if k[0] == "#":
            close()
            if sec: o.append("</section>")
            kind = k; c, i = BOX.get(k, ("hc-sec", "")); n = 0; sec = True
            o.append('<section class="%s"><h2>%s%s</h2>' % (c, ic(i) if i else "", T(x[1])))
            if k == "#c": o.append(CALLS)
        elif k in "1.[":
            want = "ol" if k == "1" else "ul"
            cls = {"1": "hc-steps", ".": "hc-nums" if kind == "#n" else "hc-list", "[": "hc-ticks"}[k]
            if lst != want or not o[-1].startswith("<li"):
                close(); o.append('<%s class="%s"%s>' % (want, cls, ' style="counter-reset:s %d"' % n if k == "1" else "")); lst = want
            if k == "1": n += 1; o.append("<li>%s</li>" % T(x[1], "p"))
            elif k == "[": o.append('<li><label><input type="checkbox" data-c="%d"><span>%s</span></label></li>' % (tick, T(x[1]))); tick += 1
            elif kind == "#n": o.append(number(x[1]))
            else: o.append("<li>%s</li>" % T(x[1]))
        else:
            close()
            if k == "L": o.append(T(x[1], "p", "hc-lead"))
            elif k == "P": o.append('<figure class="hc-pic">%s<figcaption>%s</figcaption></figure>' % (FIG.svg(x[1], q(x[2][0])), T(x[2])))
            elif k == "W": o.append(chart())
            else: o.append(T(x[1], "p", {"=": "hc-p", ">": "hc-key", "!": "hc-alert"}[k]))
    close()
    if sec: o.append("</section>")
    if P["more"]: o.append('<section class="hc-more"><h2>%s</h2><ul>%s</ul></section>' % (T(("Read next", "आगे पढ़ें", "આગળ વાંચો")), "".join('<li><a href="%s">%s%s</a></li>' % (h, T(t), ic("fa-arrow-right")) for h, t in P["more"])))
    return "\n".join(o)
def foot(P):
    s = '<section class="hc-src">%s' % T(("General advice for families. Your own doctor's or nurse's instructions come first. Compared with the sources below on %s." % CHECKED[0], "परिवारों के लिए सामान्य सलाह। आपके अपने डॉक्टर या नर्स की बात पहले मानें। नीचे दिए स्रोतों से %s को मिलाया गया।" % CHECKED[1], "પરિવારો માટે સામાન્ય સલાહ. તમારા પોતાના ડૉક્ટર કે નર્સની સૂચના પહેલાં માનો. નીચેના સ્રોતો સાથે %s ના રોજ સરખાવ્યું." % CHECKED[2]) if P["src"] else ("General advice for families. Your own doctor's or nurse's instructions come first. The sources are listed on each page.", "परिवारों के लिए सामान्य सलाह। आपके अपने डॉक्टर या नर्स की बात पहले मानें। स्रोत हर पेज पर दिए हैं।", "પરિવારો માટે સામાન્ય સલાહ. તમારા પોતાના ડૉક્ટર કે નર્સની સૂચના પહેલાં માનો. સ્રોતો દરેક પેજ પર આપ્યા છે."), "p")
    if P["src"]: s += "<details><summary>%s</summary><ul>%s</ul></details>" % (T(("Sources", "स्रोत", "સ્રોત")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (q(u), e(n)) for n, u in P["src"]))
    return s + "</section>"

# ---------- the chart to print: js/home-care.js rewrites the times; without it the 2-hour plan below stands ----------
POS = {"l": ("Left side", "बाईं करवट", "ડાબે પડખે"), "b": ("Back", "पीठ के बल", "ચત્તા"), "r": ("Right side", "दाईं करवट", "જમણે પડખે")}
ROWS = [("Turned by", "किसने करवट दिलाई", "કોણે ફેરવ્યા"), ("Skin", "त्वचा", "ચામડી"), ("Food", "खाना", "ખોરાક"), ("Water", "पानी", "પાણી"), ("Medicines", "दवाएँ", "દવાઓ"), ("Urine", "पेशाब", "પેશાબ"), ("Stool", "शौच", "ઝાડો"), ("Mouth care", "मुँह की सफ़ाई", "મોંની સફાઈ"), ("Fever, BP, sugar", "बुखार, BP, शुगर", "તાવ, BP, સુગર")]
def chart():
    opt = lambda v, t, s="": '<option value="%s"%s>%s</option>' % (v, s, t)
    hours = "".join(opt(h, "%d:00 am" % h, " selected" if h == 6 else "") for h in range(5, 10))
    f = '<div class="hc-tool np"><label>%s<select id="hc-start">%s</select></label><label>%s<select id="hc-gap">%s</select></label><fieldset><legend>%s</legend>%s</fieldset><p class="hc-warn" id="hc-warn" role="status" hidden>%s</p><button type="button" class="hc-btn" data-print>%s%s</button></div>' % (
        T(("First turn of the day", "दिन की पहली करवट", "દિવસનું પહેલું પડખું")), hours,
        T(("Hours between turns", "दो करवटों के बीच घंटे", "બે પડખાં વચ્ચેના કલાક")), opt(2, "2", " selected") + opt(3, "3") + opt(4, "4"),
        T(("Leave out a side with a sore, or one the doctor has forbidden", "जिस तरफ़ घाव हो या डॉक्टर ने मना किया हो, उसे छोड़ दें", "જે બાજુ ઘા હોય કે ડૉક્ટરે ના પાડી હોય, તે છોડી દો")),
        "".join('<label class="hc-chk"><input type="checkbox" data-skip="%s"><span>%s</span></label>' % (k, T(t)) for k, t in POS.items()),
        T(("Only one position is left. Ask the doctor or nurse for a plan before you use this chart.", "केवल एक स्थिति बची है। चार्ट इस्तेमाल करने से पहले डॉक्टर या नर्स से योजना पूछें।", "ફક્ત એક જ સ્થિતિ બાકી રહી છે. ચાર્ટ વાપરતાં પહેલાં ડૉક્ટર કે નર્સ પાસેથી યોજના પૂછો.")),
        ic("fa-print"), T(("Print the chart", "चार्ट प्रिंट करें", "ચાર્ટ પ્રિન્ટ કરો")))
    f += '<p class="hc-p np">%s</p>' % T(("Choose 3 or 4 hours only if the doctor or nurse has agreed.", "3 या 4 घंटे तभी चुनें जब डॉक्टर या नर्स ने हाँ कहा हो।", "3 કે 4 કલાક ત્યારે જ પસંદ કરો જ્યારે ડૉક્ટર કે નર્સે હા પાડી હોય."))
    hr = lambda h: "%d %s" % ((h % 24) % 12 or 12, "am" if h % 24 < 12 else "pm"); seq = "lbr"
    head = "".join("<th>%s</th>" % hr(6 + 2 * i) for i in range(12)); pos = "".join("<td>%s</td>" % T(POS[seq[i % 3]]) for i in range(12))
    rows = "".join('<tr><th scope="row">%s</th>%s</tr>' % (T(r), "<td></td>" * 12) for r in ROWS)
    line = lambda *t: '<p class="ln">%s</p>' % "".join("%s<i></i>" % T(x) for x in t)
    return f + '<div class="hc-scroll" tabindex="0" role="region" aria-label="Chart"><div class="hc-sheet" id="hc-sheet"><h3>%s</h3>%s<table><thead><tr id="hc-times"><th scope="col">%s</th>%s</tr></thead><tbody><tr id="hc-pos"><th scope="row">%s</th>%s</tr>%s</tbody></table>%s%s<p class="hc-made">%s</p></div></div><template id="hc-names">%s</template>' % (
        T(("Daily care chart", "रोज़ का देखभाल चार्ट", "રોજનો સંભાળ ચાર્ટ")), line(("Name", "नाम", "નામ"), ("Date", "तारीख", "તારીખ")), T(("Time", "समय", "સમય")), head, T(("Turn to", "करवट", "પડખું")), pos, rows,
        line(("Notes for the doctor", "डॉक्टर के लिए बातें", "ડૉક્ટર માટે નોંધ")), line(("Doctor's phone", "डॉक्टर का फ़ोन", "ડૉક્ટરનો ફોન"), ("Family phone", "परिवार का फ़ोन", "પરિવારનો ફોન")),
        T(("Emergency 108 or 112. Prepared by Sadbhaav Eye & Dental Clinic, Ahmedabad. www.sadbhaavclinic.com", "इमरजेंसी 108 या 112। सद्भाव आई एंड डेंटल क्लिनिक, अहमदाबाद द्वारा तैयार। www.sadbhaavclinic.com", "ઇમરજન્સી 108 કે 112. સદ્ભાવ આઇ ઍન્ડ ડેન્ટલ ક્લિનિક, અમદાવાદ દ્વારા તૈયાર. www.sadbhaavclinic.com")),
        "".join('<span data-p="%s">%s</span>' % (k, T(t)) for k, t in POS.items()))

# ---------- page shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
# pages that send people to 108 must not show the clinic's "Call Now" bar on top (same rule as Home First Aid)
URGENT = {"home-care-when-to-call-doctor.html", "home-care-feeding-swallowing.html"}
def calm(f):
    a = '<span class="text">Emergency: +91 701-691-2180</span>'; assert a in f; f = f.replace(a, '<span class="text">Clinic: +91 701-691-2180</span>').replace("icon fa fa-exclamation-triangle", "icon fa fa-phone")
    f, k = re.subn(r'\s*<a href="[^"]*" class="whatsapp-float".*?</a>', "", f, flags=re.S); assert k == 1
    f, k = re.subn(r'\s*<script src="sticky-contact-bar/[^\n]*', "", f); assert k == 1
    return f
EARLY = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
LANGBAR = '<div class="hc-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div>'
MAIN = parse(os.path.join(SRC, "main.txt")); PAGES = [parse(f) for f in FILES]
def shell(slug, P, main):
    title, desc, name = P["title"], P["desc"], P["name"]
    assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + IMG).replace(URL + "child-eye-test-age-guide.html", URL + slug)
    h, n = re.subn(r'(<link rel="stylesheet" href="css/clinic-refresh\.css\?v=\d+">)', lambda m: m[1] + '\n    <link rel="stylesheet" href="css/home-care.css?v=%s">\n    %s' % (VER, EARLY), h); assert n == 1
    h = h.replace('<body class="theme-clinic refresh">', '<body class="theme-clinic refresh hc-page">'); assert "hc-page" in h
    trail = [("Home", ""), (MAIN["name"][0], HUB)] + ([(name[0], slug)] if slug != HUB else [])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(trail)]},
           {"@context": "https://schema.org", "@type": "MedicalWebPage", "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "dateModified": DAY, "audience": {"@type": "PeopleAudience", "audienceType": "Family carers"}, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    up = '<a href="elders-corner.html">%s</a>' % T(("Elders' Corner", "बुज़ुर्गों का कॉर्नर", "વડીલોનો કોર્નર")) if slug == HUB else '<a href="%s">%s%s</a>' % (HUB, ic("fa-arrow-left"), T(("All home care pages", "देखभाल के सभी पेज", "સંભાળનાં બધાં પેજ")))
    top = '<header class="hc-top"><div class="container"><div class="hc-row">%s%s</div><h1>%s</h1><p>%s</p></div></header>\n' % (up, LANGBAR, T(name), T(P["sub"]))
    s = '<script src="js/site-extras.js'; assert s in FOOT
    wr(slug, h + top + '<main class="hc" data-slug="%s"><div class="container">\n' % slug[:-5] + main + "\n</div></main>\n" + (calm(FOOT) if slug in URGENT else FOOT).replace(s, '<script src="js/home-care.js?v=%s" defer></script>\n%s' % (VER, s), 1))
for P in PAGES: shell(P["slug"] + ".html", P, body(P) + foot(P))

GROUPS = {"1": ("Every day", "हर दिन के काम", "રોજનાં કામ"), "2": ("The three that need the most care", "तीन काम जिनमें सबसे ज़्यादा सावधानी चाहिए", "ત્રણ કામ જેમાં સૌથી વધારે કાળજી જોઈએ"), "3": ("For you, the carer", "आपके लिए", "તમારા માટે")}
ELDER = (("caring-for-parents-family-checklist.html", ("Family checklist", "परिवार की जाँच-सूची", "પરિવારનું ચેકલિસ્ટ")), ("preventing-falls-older-people.html", ("Preventing falls", "गिरने से बचाव", "પડી જવાથી બચાવ")), ("medicines-safety-older-people.html", ("Medicines without mistakes", "दवाएँ, बिना गलती के", "દવાઓ, ભૂલ વગર")),
         ("sleep-older-people.html", ("Better sleep", "अच्छी नींद", "સારી ઊંઘ")), ("food-and-water-older-people.html", ("Food and water", "खाना और पानी", "ખોરાક અને પાણી")), ("eye-drops-safety-older-people.html", ("Safe eye drops", "आँख की बूँदें, सुरक्षित तरीके से", "આંખનાં ટીપાં, સલામત રીતે")))
for h, _ in ELDER: there(h, "ELDER")
def hub():
    g = lambda k: [x[1] for x in MAIN["b"] if x[0] == k]
    m = T(g("L")[0], "p", "hc-lead")
    m += '<a class="hc-first" href="home-care-when-to-call-doctor.html">%s<span>%s</span></a>' % (ic("fa-phone-volume"), T(("**Something changed suddenly?** See when to call 108, or a doctor today", "**अचानक कुछ बदल गया?** देखें कि 108 या डॉक्टर को कब बुलाएँ", "**અચાનક કંઈ બદલાયું?** જુઓ કે 108 કે ડૉક્ટરને ક્યારે બોલાવવા")))
    for k in "213":
        t = GROUPS[k]; big = k == "2"; art = {"home-care-feeding-swallowing": "feed", "home-care-bed-sores": "side", "home-care-moving-lifting": "stand"}
        m += '<section class="hc-grp g%s"><h2>%s</h2><div class="hc-tiles">%s</div></section>' % (k, T(t), "".join('<a href="%s.html">%s<span><b>%s</b>%s</span></a>' % (P["slug"], FIG.svg(art[P["slug"]], "") .replace('role="img" aria-label=""', 'aria-hidden="true"') if big else '<span class="hc-ic">%s</span>' % ic(P["icon"]), T(P["name"]), T(P["say"], "small")) for P in PAGES if P["group"] == k))
    m += T(g(">")[0], "p", "hc-key")
    m += '<section class="hc-more"><h2>%s</h2><ul>%s</ul></section>' % (T(("Also useful, from Elders' Corner", "बुज़ुर्गों के कॉर्नर से, यह भी काम आएगा", "વડીલોના કોર્નરમાંથી, આ પણ કામ લાગશે")), "".join('<li><a href="%s">%s%s</a></li>' % (h, T(t), ic("fa-arrow-right")) for h, t in ELDER))
    shell(HUB, MAIN, m + foot(MAIN))
hub()

if "--draft" not in sys.argv:
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for u, P in [(HUB, MAIN)] + [(P["slug"] + ".html", P) for P in PAGES]:
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=P["title"], desc=P["desc"])
        else: ix.append({"title": P["title"], "url": u, "desc": P["desc"]})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
    pz = rd("patientzone.html"); k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in pz
    if 'intl-card" href="%s"' % HUB not in pz:
        wr("patientzone.html", pz.replace(k, '<a class="intl-card" href="%s"><strong>Caring for Someone at Home</strong><span>Bathing, feeding, lifting and preventing bed sores, in English, Hindi and Gujarati</span></a>\n          ' % HUB + k, 1))
print("pages", len(PAGES) + 1)
