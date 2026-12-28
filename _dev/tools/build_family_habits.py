#!/usr/bin/env python3
"""21-Day Family Habits (clinic side, own fridge-door look): family-habits.html and family-habits-chart.html in English, Hindi and Gujarati.
Run:  python3 -I _dev/tools/build_family_habits.py <site> [--draft]     Text: _dev/work/family-habits/ (README.txt there).
Without --draft it also adds a Patients' Zone card, sitemap and search entries. Menu line and Explore tile: _dev/work/explore/links/familyhabits.txt.
Safe to run again. css/family-habits.css and js/family-habits.js are edited by hand: bump VER after a change."""
import html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/family-habits")
VER = "20261229"; DAY = "2026-12-29"; URL = "https://www.sadbhaavclinic.com/"
HUB, CHART = "family-habits.html", "family-habits-chart.html"; L = ("en", "hi", "gu")
NAME = ("21-Day Family Habits", "21 दिन की पारिवारिक आदतें", "21 દિવસની પારિવારિક ટેવો")
CNAME = ("The fridge chart", "फ्रिज का चार्ट", "ફ્રિજનો ચાર્ટ")
TX = {
 "sub": ("One small challenge a day, done together", "रोज़ एक छोटी चुनौती, सब मिलकर", "રોજ એક નાનો પડકાર, બધાં સાથે મળીને"),
 "lead": ("Tap a magnet to see that day. Tick it when your family has done it.", "किसी चुंबक को छुएँ और उस दिन की चुनौती देखें। पूरी हो जाए तो निशान लगाएँ।", "કોઈ ચુંબકને અડો અને તે દિવસનો પડકાર જુઓ. પૂરો થાય એટલે ટિક કરો."),
 "days": ("The 21 days", "21 दिन", "21 દિવસ"), "print": ("Print the chart", "चार्ट प्रिंट करें", "ચાર્ટ પ્રિન્ટ કરો"),
 "did": ("We did this", "हमने कर लिया", "અમે કરી લીધું"), "kid": ("With small children", "छोटे बच्चों के साथ", "નાનાં બાળકો સાથે"), "eld": ("With elders", "बुज़ुर्गों के साथ", "વડીલો સાથે"),
 "why": ("Why it helps", "इससे क्या लाभ", "આનાથી શું લાભ"), "ask": ("Ask a doctor first", "पहले डॉक्टर से पूछें", "પહેલાં ડૉક્ટરને પૂછો"),
 "some": ("Some should ask a doctor first", "कुछ लोग पहले डॉक्टर से पूछें", "કેટલાક લોકો પહેલાં ડૉક્ટરને પૂછે"),
 "again": ("Clear the ticks", "निशान मिटाएँ", "ટિક ભૂંસો"), "sure": ("Tap again to clear all", "सब मिटाने के लिए फिर दबाएँ", "બધું ભૂંસવા ફરી દબાવો"),
 "kept": ("Ticks are kept only on this phone or computer.", "निशान सिर्फ़ इसी फ़ोन या कंप्यूटर पर रहते हैं।", "ટિક ફક્ત આ જ ફોન કે કમ્પ્યુટર પર રહે છે."),
 "src": ("Where this advice comes from", "यह सलाह कहाँ से है", "આ સલાહ ક્યાંથી છે"), "dayx": ("Day {}", "दिन {}", "દિવસ {}"), "tdays": ("Days", "दिन", "દિવસ"), "always": ("Before you start", "शुरू करने से पहले", "શરૂ કરતાં પહેલાં"),
 "note": ("This page gives general advice for families. It does not replace your own doctor.", "इस पेज पर परिवारों के लिए सामान्य सलाह है। यह आपके डॉक्टर की जगह नहीं लेती।", "આ પેજ પર પરિવારો માટે સામાન્ય સલાહ છે. તે તમારા ડૉક્ટરની જગ્યા લેતી નથી."),
 "csub": ("Print it, write the names, tick together", "प्रिंट करें, नाम लिखें, साथ में निशान लगाएँ", "પ્રિન્ટ કરો, નામ લખો, સાથે ટિક કરો"),
 "which": ("Which chart?", "कौन सा चार्ट?", "કયો ચાર્ટ?"), "c21": ("21 challenges", "21 चुनौतियाँ", "21 પડકાર"), "cown": ("Two habits to keep", "दो आदतें जो रखनी हैं", "બે ટેવ જે રાખવી છે"),
 "names": ("Names on the chart", "चार्ट पर नाम", "ચાર્ટ પર નામ"), "nhint": ("Up to six names. Leave them empty to write by hand.", "छह तक नाम। हाथ से लिखना हो तो ख़ाली छोड़ दें।", "છ સુધી નામ. હાથથી લખવાં હોય તો ખાલી રાખો."),
 "n": ("Name {}", "नाम {}", "નામ {}"), "a4": ("One A4 page, in the language you are reading now. It prints well in black and white.", "एक A4 पन्ना, उसी भाषा में जिसमें आप पढ़ रहे हैं। ब्लैक ऐंड व्हाइट में भी साफ़ छपता है।", "એક A4 પાનું, તમે જે ભાષામાં વાંચો છો તેમાં. બ્લેક ઍન્ડ વ્હાઇટમાં પણ સારું છપાય છે."),
 "st": ("Our 21 days", "हमारे 21 दिन", "અમારા 21 દિવસ"), "ss": ("One small challenge a day. Tick for everyone who joins in.", "रोज़ एक छोटी चुनौती। जो हिस्सा ले, उसका निशान लगाएँ।", "રોજ એક નાનો પડકાર. જે ભાગ લે, તેની ટિક કરો."),
 "star": ("* With an illness, daily medicines, a recent operation or pregnancy, ask your doctor before these days. Never stop a medicine for a challenge.", "* बीमारी हो, रोज़ दवा लेते हों, हाल में ऑपरेशन हुआ हो या गर्भवती हों, तो इन दिनों से पहले डॉक्टर से पूछें। चुनौती के लिए दवा कभी बंद न करें।", "* બીમારી હોય, રોજ દવા લેતા હો, તાજેતરમાં ઑપરેશન થયું હોય કે ગર્ભવતી હો, તો આ દિવસો પહેલાં ડૉક્ટરને પૂછો. પડકાર માટે દવા ક્યારેય બંધ ન કરો."),
 "ot": ("The habits we keep", "जो आदतें हम रखेंगे", "અમે જે ટેવ રાખીશું"), "os": ("Tick each day you do it. A missed day is fine, carry on with the next.", "जिस दिन करें, निशान लगाएँ। कोई दिन छूटे तो कोई बात नहीं, अगले दिन से जारी रखें।", "જે દિવસે કરો, ટિક કરો. કોઈ દિવસ રહી જાય તો વાંધો નહીં, પછીના દિવસથી ચાલુ રાખો."),
 "oh": ("Our habit", "हमारी आदत", "અમારી ટેવ"), "ow": ("When and where", "कब और कहाँ", "ક્યારે અને ક્યાં"), "of": ("Finished 21 days? Print another sheet and go on. Many habits need two months or more.", "21 दिन पूरे? एक और पन्ना प्रिंट करें और जारी रखें। कई आदतों को दो महीने या ज़्यादा लगते हैं।", "21 દિવસ પૂરા? બીજું પાનું પ્રિન્ટ કરો અને ચાલુ રાખો. ઘણી ટેવોને બે મહિના કે વધુ લાગે છે."),
 "back": ("See what to do each day", "हर दिन क्या करना है, देखें", "દરેક દિવસે શું કરવું, જુઓ")}
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
def lines(f): return [(n, x.rstrip("\n")) for n, x in enumerate(open(os.path.join(SRC, f), encoding="utf-8"), 1) if x.strip()]
def tri(s, w=""):
    p = tuple(x.strip() for x in s.split("||")); assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:90]); return p
def prose(s):
    def link(m):
        f = re.split("[#?]", m[1])[0]; assert f in (HUB, CHART) or os.path.exists(os.path.join(SITE, f)), "missing page " + f
        return '<a class="t" href="%s">%s</a>' % (m[1], m[2])
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", re.sub(r"\[\[([^|\]]+)\|(.+?)\]\]", link, e(s)))
def T(t, tag="span", cls=""):
    return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, prose(x), tag) for l, x in zip(L, t))
X = lambda k, tag="span", cls="", n=None: T(tuple(s.format(n) for s in TX[k]) if n else TX[k], tag, cls)
ic = lambda i: '<i class="fa-solid fa-%s" aria-hidden="true"></i>' % i

# ---------- text ----------
ASK = {}
for n, x in lines("ask.txt"):
    if x[0] == "#": continue
    k, v = x.split(" | ", 1); a, b = v.split(" :: "); ASK[k] = (tri(a, "ask:%d" % n), tri(b, "ask:%d" % n))
WEEKS, DAYS, SPARE, spare = [], [], [], False
for n, x in lines("days.txt"):
    w = "days:%d" % n
    if x[0] == "#": continue
    if x == "SPARE": spare = True; continue
    k, v = x.split(" ", 1)
    if k == "WEEK": WEEKS.append((tri(v, w), []))
    elif k == "D":
        i, t = v.split(" | ", 1); d = {"icon": i, "name": tri(t, w), "ask": []}; (SPARE if spare else DAYS).append(d)
        if not spare: d["n"] = len(DAYS); WEEKS[-1][1].append(d)
    elif k == "ask": d["ask"] = v.split(); assert all(z in ASK for z in d["ask"]), w
    elif k == "link": u, t = v.split(" :: "); d["link"] = (u.strip(), tri(t, w))
    else: assert k in ("do", "kid", "eld", "why"), w; d[k] = tri(v, w)
assert len(DAYS) == 21 and [len(x[1]) for x in WEEKS] == [7, 7, 7]

COL = ("r", "y", "n", "g")   # magnet colours
mag = lambda d, tag="span", extra="": '<%s class="fh-m %s"%s>%s</%s>' % (tag, COL[(d.get("n", 0) * 3 + d.get("n", 0) // 7) % 4], extra, ic(d["icon"]), tag)
def asks(d): return "".join('<div class="fh-ask">%s%s</div>' % (T(tuple("**%s:** %s" % (h, y) for h, y in zip(TX["ask"], ASK[k][0])), "p"), T(ASK[k][1], "p")) for k in d["ask"])
def day(d):
    s = '<details class="fh-d" id="day-%d" data-n="%d"><summary>%s<span class="fh-dn">%s<b>%s</b>%s</span></summary><div class="fh-in">%s' % (d["n"], d["n"], mag(d), X("dayx", "small", n=d["n"]), T(d["name"]), X("some", "em") if d["ask"] else "", T(d["do"], "p", "fh-do"))
    s += '<dl>%s</dl>' % "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (X(k), T(d[k])) for k in ("kid", "eld", "why")) + asks(d)
    if "link" in d: s += '<p><a class="t" href="%s">%s</a></p>' % (d["link"][0], T(d["link"][1])); prose("[[%s|x]]" % d["link"][0])
    return s + '<button type="button" class="fh-btn fh-did" data-did="%d" aria-pressed="false">%s%s</button></div></details>' % (d["n"], ic("check"), X("did"))
def w_spare(): return '<ul class="fh-sp">%s</ul>' % "".join('<li>%s<div><h3>%s</h3>%s%s</div></li>' % (mag(dict(d, n=i + 1)), T(d["name"]), T(d["do"], "p"), "".join(T(tuple("%s: %s." % (h, y) for h, y in zip(TX["ask"], ASK[k][0])), "p", "fh-sa") for k in d["ask"])) for i, d in enumerate(SPARE))
def w_ask():
    r = ""
    for k, (a, b) in ASK.items():
        ds = [d["n"] for d in DAYS if k in d["ask"]]
        r += '<div><dt>%s<small>%s</small></dt><dd>%s</dd></div>' % (T(a), X("always") if not ds else X("tdays") + " " + ", ".join('<a href="#day-%d">%d</a>' % (n, n) for n in ds), T(b))
    return '<dl class="fh-at">%s</dl>' % r
def blocks(name):
    o, on, ul = [], False, []
    def flush():
        if ul: o.append('<ul class="b">%s</ul>' % "".join("<li>%s</li>" % T(x) for x in ul)); ul.clear()
    for n, x in lines("pages.txt"):
        if x[0] == "@" and not x.startswith("@w"): flush(); on = x == name; continue
        if not on: continue
        if name == "@src": a, b = x.split(" :: "); o.append('<li><a href="%s" rel="noopener" target="_blank">%s</a></li>' % (q(b), e(a))); continue
        k, v = x.split(" ", 1); w = "pages:%d" % n
        if k == "-": ul.append(tri(v, w)); continue
        flush()
        if k == "#": i, t = v.split(" | ", 1); o.append('<h2 id="%s">%s</h2>' % (i, T(tri(t, w))))
        elif k == "=": o.append(T(tri(v, w), "p"))
        elif k == "!": o.append('<div class="fh-ask big">%s</div>' % T(tri(v, w), "p"))
        elif k == "QA": a, b = v.split(" :: "); o.append('<details class="q"><summary>%s</summary>%s</details>' % (T(tri(a, w)), T(tri(b, w), "p")))
        elif k == "@w": o.append({"spare": w_spare, "ask": w_ask}[v]())
        else: raise SystemExit("unknown line " + w)
    flush(); return "\n".join(o)

# ---------- page shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
EARLY = "<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n"
PAGES = {HUB: ("21-Day Family Habits: Small Daily Challenges and a Chart", "21 small challenges for Indian families: phone-free dinner, a walk, less sugar, early sleep. With a chart for the fridge, in English, Hindi and Gujarati."),
         CHART: ("Printable 21-Day Family Habit Chart for the Fridge", "Free A4 habit chart for the fridge: add your family's names, print it, and tick 21 small daily challenges together. English, Hindi and Gujarati.")}
def shell(slug, hero, body):
    title, desc = PAGES[slug]; assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/family-habits.jpg").replace(URL + "child-eye-test-age-guide.html", URL + slug)
    c = re.search(r'<link rel="stylesheet" href="css/clinic-refresh\.css\?v=\d+\w*">', h)[0]
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/family-habits.css?v=%s">\n    %s' % (VER, EARLY))
    crumbs = [("Home", "index.html"), (NAME[0], HUB)] + ([] if slug == HUB else [(CNAME[0], slug)])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(crumbs)]},
           {"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    s = '<script src="js/site-extras.js'; assert s in FOOT
    wr(slug, h + '<div class="fh" data-page="%s">\n' % slug[:-5] + hero + '<div class="container">\n' + body + "\n</div>\n</div>\n" + FOOT.replace(s, '<script src="js/family-habits.js?v=%s" defer></script>\n%s' % (VER, s), 1))
LANG = '<div class="fh-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div>'
def top(slug): return '<div class="fh-top"><p class="fh-cr"><a href="index.html">%s</a> / %s</p>%s</div>' % (T(("Home", "मुखपृष्ठ", "મુખ્ય પેજ")), T(NAME) if slug == HUB else '<a href="%s">%s</a>' % (HUB, T(NAME)), LANG)

door = '<div class="fh-door"><ol>%s</ol></div>' % "".join('<li><a class="fh-mg" href="#day-%d" data-m="%d">%s<b>%d</b><span class="sr-only">%s</span></a></li>' % (d["n"], d["n"], mag(d), d["n"], T(d["name"])) for d in DAYS)
hero = '<section class="fh-hero"><div class="container">%s<div class="fh-hg"><div class="fh-ht"><h1>%s</h1>%s%s<p><a class="fh-btn" href="%s">%s%s</a></p></div>%s</div></div></section>\n' % (top(HUB), T(NAME), X("sub", "p", "fh-sub"), X("lead", "p"), CHART, ic("print"), X("print"), door)
body = blocks("@begin") + '\n<h2 id="days">%s</h2>\n' % X("days") + "\n".join('<section class="fh-w"><h3>%s</h3>%s</section>' % (T(t), "\n".join(day(d) for d in ds)) for t, ds in WEEKS)
body += '<p class="fh-kept">%s <button type="button" class="fh-clr" hidden>%s%s</button></p>\n' % (X("kept"), X("again", "span", "a"), X("sure", "span", "b"))
SOURCES = '<div class="fh-src"><h2>%s</h2><ul>%s</ul>%s</div>' % (X("src"), blocks("@src"), X("note", "p"))
shell(HUB, hero, body + blocks("@after") + SOURCES)

# ---------- the chart ----------
cols = lambda tag, a="": "".join("<%s%s></%s>" % (tag, a, tag) for _ in range(6))
rows = "".join('<tr class="wk"><td colspan="8">%s</td></tr>' % T(t) + "".join('<tr><th scope="row">%d</th><td class="c">%s%s%s</td>%s</tr>' % (d["n"], ic(d["icon"]), T(d["name"]), "*" if d["ask"] else "", cols("td", ' class="k"')) for d in ds) for t, ds in WEEKS)
foot = lambda k: '<div class="ft">%s<p>Sadbhaav Eye &amp; Dental Clinic, Ahmedabad. sadbhaavclinic.com/family-habits.html</p></div>' % X(k, "p")
sheet1 = '<div class="fh-sheet" data-c="21"><h2>%s</h2>%s<table><thead><tr><th></th><th></th>%s</tr></thead><tbody>%s</tbody></table>%s</div>' % (X("st"), X("ss", "p"), cols("th", ' class="nm"'), rows, foot("star"))
own = '<div class="ob"><p class="ln">%s<i></i></p><p class="ln">%s<i></i></p><table><thead><tr><th></th>%s</tr></thead><tbody>%s</tbody></table></div>' % (X("oh"), X("ow"), "".join("<th>%d</th>" % i for i in range(1, 22)), "".join('<tr><th class="nm"></th>%s</tr>' % ("<td></td>" * 21) for _ in range(6)))
sheet2 = '<div class="fh-sheet" data-c="own" hidden><h2>%s</h2>%s%s%s%s</div>' % (X("ot"), X("os", "p"), own, own, foot("of"))
form = '<form class="fh-form" onsubmit="return false"><fieldset><legend>%s</legend><label><input type="radio" name="c" value="21" checked>%s</label><label><input type="radio" name="c" value="own">%s</label></fieldset><fieldset class="nms"><legend>%s</legend>%s%s</fieldset><button type="button" class="fh-btn" data-print>%s%s</button>%s</form>' % (
    X("which"), X("c21"), X("cown"), X("names"), X("nhint", "p"), "".join('<label>%s<input type="text" maxlength="12" autocomplete="off" data-nm="%d"></label>' % (X("n", n=i + 1), i) for i in range(6)), ic("print"), X("print"), X("a4", "p"))
hero = '<section class="fh-hero in"><div class="container">%s<div class="fh-ht"><h1>%s</h1>%s<p><a href="%s#days">%s</a></p></div></div></section>\n' % (top(CHART), T(CNAME), X("csub", "p", "fh-sub"), HUB, X("back"))
shell(CHART, hero, '<div class="fh-cg">%s<div class="fh-pv"><div class="fh-pp">%s%s</div></div></div>' % (form, sheet1, sheet2))

if "--draft" not in sys.argv:
    t = rd("patientzone.html")
    if 'class="intl-card" href="%s"' % HUB not in t:
        k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in t
        wr("patientzone.html", t.replace(k, '<a class="intl-card" href="%s"><strong>%s</strong><span>One small challenge a day for the whole family, with a chart for the fridge, in English, Hindi and Gujarati</span></a>\n          ' % (HUB, NAME[0]) + k, 1))
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for u, (t, d) in PAGES.items():
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=t, desc=d)
        else: ix.append({"title": t, "url": u, "desc": d})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("days", len(DAYS), "spare", len(SPARE), "ask lines", len(ASK))
