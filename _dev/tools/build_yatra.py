#!/usr/bin/env python3
"""Healthy Yatra and Travel (clinic side, own milestone look): main page and six guides, each in English, Hindi and Gujarati.
Run:  python3 -I _dev/tools/build_yatra.py <site> [--draft]     Text: _dev/work/yatra/*.txt (format in README.txt there).
Writes healthy-yatra-travel.html and yatra-*.html, sitemap and search entries, a card on patientzone.html and a strip on the sacred places page
(only the pages with --draft). Safe to run again. Run it after build_sanatan.py and before build_explore.py, which reads _dev/work/explore/links/yatra.txt.
css/yatra.css and js/yatra.js are edited by hand: bump VER after a change."""
import glob, html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/yatra")
VER = "20261228"; DAY = "2026-12-28"; URL = "https://www.sadbhaavclinic.com/"
CHECKED = ("28 December 2026", "28 दिसंबर 2026", "28 ડિસેમ્બર 2026")
HUB = "healthy-yatra-travel.html"; L = ("en", "hi", "gu")
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)

def tri(s, w=""):
    p = [x.strip() for x in s.split("||")]
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:90])
    assert not re.search("[\u0900-\u0963\u0966-\u097f]", p[2]) and not re.search("[\u0a80-\u0aff]", p[1]) and not re.search("[\u0900-\u0aff]", p[0]), "wrong script: " + w
    return tuple(p)
md = lambda s: re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", e(s))
def T(t, tag="span", cls=""): return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, md(x), tag) for l, x in zip(L, t))
def ic(n): return '<span class="fa-solid %s" aria-hidden="true"></span>' % n

def parse(f):
    P = {"b": [], "src": [], "more": []}
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.strip(); w = "%s:%d" % (os.path.basename(f), n)
        if not line: continue
        k, _, v = line.partition(" "); v = v.strip()
        if k in ("@slug", "@icon", "@title", "@desc"): P[k[1:]] = v
        elif k in ("@name", "@sub", "@say"): P[k[1:]] = tri(v, w)
        elif k == "@src": P["src"].append([x.strip() for x in v.split(" | ")])
        elif k == "@more":
            h, t = v.split(" ", 1); assert os.path.exists(os.path.join(SITE, h)), w + " " + h; P["more"].append((h, tri(t, w)))
        elif k == "@w": P["b"].append((k, v))
        elif k in ("TH", "TR"): P["b"].append((k, [tri(c, w) for c in v.split(" ;; ")]))
        elif k in ("!", "!T", "!>", "#", "=", ".", "1", "X", ">", "["): P["b"].append((k, tri(v, w)))
        else: raise SystemExit("unknown line " + w)
    return P
PAGES = [parse(f) for f in sorted(glob.glob(os.path.join(SRC, "[0-9]-*.txt")))]
MAIN, GUIDES = PAGES[0], PAGES[1:]
SLUGS = {P["slug"] for P in PAGES}

# ---------- built-in parts ----------
def profile():
    """The climb from Ahmedabad to Kedarnath, heights to scale (0 to 4,000 m)."""
    pts = [(0, 50, ("Ahmedabad", "अहमदाबाद", "અમદાવાદ")), (1, 300, ("Haridwar", "हरिद्वार", "હરિદ્વાર")), (2, 1300, ("Guptkashi", "गुप्तकाशी", "ગુપ્તકાશી")),
           (3, 2000, ("Gaurikund", "गौरीकुंड", "ગૌરીકુંડ")), (4, 3580, ("Kedarnath", "केदारनाथ", "કેદારનાથ"))]
    X = lambda i: 70 + i * 175; Y = lambda m: 330 - m * .07
    line = " ".join("%s%d %d" % ("L" if i else "M", X(i), Y(m)) for i, m, _ in pts)
    st = lambda t: "".join('<tspan class="l-%s" lang="%s">%s</tspan>' % (l, l, e(x)) for l, x in zip(L, t))
    o = '<path d="%s L%d 330 L%d 330 Z" class="ya-hill"/><path d="%s" class="ya-road"/>' % (line, X(4), X(0), line)
    o += '<path d="M20 %d H830" class="ya-lim"/><text x="24" y="%d" class="ya-limt">%s</text>' % (Y(2500), Y(2500) - 10, st(("2,500 m: altitude sickness can begin", "2,500 मी: यहाँ से ऊँचाई की बीमारी हो सकती है", "2,500 મી: અહીંથી ઊંચાઈની બીમારી થઈ શકે")))
    for i, m, t in pts:
        o += '<circle cx="%d" cy="%d" r="8" class="ya-dot"/><text x="%d" y="%d" class="ya-m" text-anchor="middle">%s</text><text x="%d" y="362" class="ya-n" text-anchor="middle">%s</text>' % (X(i), Y(m), X(i) + (34 if i == 3 else -14 if i < 3 else 0), Y(m) + (46 if i == 3 else -18), format(m, ","), X(i), st(t))
    lab = "Heights on the way to Kedarnath in metres: " + ", ".join("%s about %s" % (t[0], format(m, ",")) for i, m, t in pts)
    return '<figure class="ya-prof"><svg viewBox="0 0 850 380" role="img" aria-label="%s">%s</svg><figcaption>%s</figcaption></figure>' % (
        q(lab), o, T(("Heights in metres, rounded. The last climb, from Gaurikund to Kedarnath, is over 1,500 metres.", "ऊँचाई मीटर में, मोटे तौर पर। गौरीकुंड से केदारनाथ की आख़िरी चढ़ाई 1,500 मीटर से ज़्यादा है।", "ઊંચાઈ મીટરમાં, આશરે. ગૌરીકુંડથી કેદારનાથનું છેલ્લું ચઢાણ 1,500 મીટરથી વધારે છે.")))

TRIPS = [("high", "fa-mountain", ("High shrines: Char Dham, Amarnath, Leh", "ऊँचे तीर्थ: चार धाम, अमरनाथ, लेह", "ઊંચાં તીર્થ: ચાર ધામ, અમરનાથ, લેહ")),
         ("steps", "fa-stairs", ("Long climb on steps: Girnar, Palitana, Vaishno Devi", "सीढ़ियों की लंबी चढ़ाई: गिरनार, पालीताना, वैष्णो देवी", "પગથિયાંનું લાંબું ચઢાણ: ગિરનાર, પાલીતાણા, વૈષ્ણોદેવી")),
         ("road", "fa-train", ("Long train, bus or car journey", "ट्रेन, बस या कार का लंबा सफ़र", "ટ્રેન, બસ કે કારની લાંબી મુસાફરી")),
         ("air", "fa-plane", ("Flight or helicopter", "हवाई जहाज़ या हेलीकॉप्टर", "વિમાન કે હેલિકોપ્ટર")),
         ("heat", "fa-sun", ("Padyatra, heat or big crowds", "पदयात्रा, गरमी या भारी भीड़", "પદયાત્રા, ગરમી કે ભારે ભીડ"))]
WHO = [("elder", ("Someone over 60", "60 से ऊपर कोई", "60 થી ઉપરની વ્યક્તિ")), ("sugar", ("Diabetes", "डायबिटीज़", "ડાયાબિટીસ")), ("bp", ("High blood pressure", "हाई ब्लड प्रेशर", "હાઈ બ્લડ પ્રેશર")),
       ("heart", ("Heart disease", "हृदय रोग", "હૃદયરોગ")), ("lung", ("Asthma or lung disease", "दमा या फेफड़ों की बीमारी", "દમ કે ફેફસાંની બીમારી")), ("preg", ("Pregnant", "गर्भवती", "ગર્ભવતી")),
       ("child", ("Child under 5", "5 साल से छोटा बच्चा", "5 વર્ષથી નાનું બાળક")), ("eyeop", ("Eye operation in the last 6 weeks", "6 हफ़्ते के अंदर आँख का ऑपरेशन", "6 અઠવાડિયાંમાં આંખનું ઓપરેશન")),
       ("gas", ("Gas bubble in the eye", "आँख में गैस का बुलबुला", "આંખમાં ગેસનો પરપોટો")), ("drops", ("Glaucoma, daily eye drops", "काला मोतिया, रोज़ की बूँदें", "ઝામર, રોજનાં ટીપાં")),
       ("ams", ("Altitude sickness before", "पहले ऊँचाई की बीमारी हुई", "પહેલાં ઊંચાઈની બીમારી થઈ"))]
CODES = {t[0] for t in TRIPS} | {w[0] for w in WHO}
GRP = [("fa-hand", ("Stop and ask first", "पहले रुकें और पूछें", "પહેલાં અટકો અને પૂછો")), ("fa-calendar-check", ("Before you book", "बुकिंग से पहले", "બુકિંગ પહેલાં")),
       ("fa-suitcase", ("Pack", "साथ रखें", "સાથે રાખો")), ("fa-person-walking", ("On the way", "रास्ते में", "રસ્તામાં"))]
READ = ("Read more", "और पढ़ें", "વધુ વાંચો")
def planner():
    G = [[], [], [], []]
    for n, line in enumerate(open(os.path.join(SRC, "planner.txt"), encoding="utf-8"), 1):
        line = line.strip()
        if not line or line[0] == "#": continue
        p = [x.strip() for x in re.split(r"(?<!\|) \| (?!\|)", line)]; w = "planner.txt:%d" % n; assert len(p) in (3, 4), w
        for c in re.split("[,&]", p[1]): assert c == "*" or c in CODES, w + c
        a = ""
        if len(p) == 4: assert p[3] in SLUGS or os.path.exists(os.path.join(SITE, p[3] + ".html")), w; a = ' <a href="%s.html">%s</a>' % (p[3], T(READ))
        G[int(p[0])].append('<li data-if="%s">%s%s</li>' % (q(p[1]), T(tri(p[2], w)), a))
    chip = lambda k, t, i="": '<label class="ya-chip"><input type="checkbox" value="%s"><span>%s%s</span></label>' % (k, ic(i) if i else "", T(t))
    o = '<div class="ya-plan" data-planner><fieldset><legend>%s</legend><div class="ya-chips">%s</div></fieldset>' % (T(("Which trip?", "कौन सी यात्रा?", "કઈ યાત્રા?")), "".join(chip(k, t, i) for k, i, t in TRIPS))
    o += '<fieldset><legend>%s</legend><div class="ya-chips">%s</div></fieldset>' % (T(("Who is going? Tap all that fit", "कौन जा रहे हैं? जो लागू हो सब चुनें", "કોણ જઈ રહ્યું છે? લાગુ પડતું બધું પસંદ કરો")), "".join(chip(k, t) for k, t in WHO))
    o += '<p class="ya-hint" aria-live="polite">%s</p>' % T(("Choose a trip to see your list.", "अपनी सूची देखने के लिए यात्रा चुनें।", "તમારી યાદી જોવા માટે યાત્રા પસંદ કરો."))
    o += '<div class="ya-out">%s<p class="ya-cta"><button type="button" data-print="plan">%s%s</button></p></div></div>' % (
        "".join('<section class="ya-g ya-g%d"><h3>%s%s</h3><ul>%s</ul></section>' % (i, ic(GRP[i][0]), T(GRP[i][1]), "".join(G[i])) for i in range(4)), ic("fa-print"), T(("Print this list", "यह सूची छापें", "આ યાદી છાપો")))
    return o
def cards(): return '<div class="ya-stones">%s</div>' % "".join('<a class="ya-stone" href="%s.html"><span class="cap">%s</span><b>%s</b>%s</a>' % (P["slug"], ic(P["icon"]), T(P["name"]), T(P["say"], "small")) for P in GUIDES)
NUMS = [("112", "112", ("Any emergency, anywhere in India", "भारत में कहीं भी, कोई भी इमरजेंसी", "ભારતમાં ગમે ત્યાં, કોઈ પણ ઇમરજન્સી")), ("108", "108", ("Ambulance", "एम्बुलेंस", "એમ્બ્યુલન્સ")),
        ("104", "104", ("Health helpline, in Uttarakhand also for yatris", "स्वास्थ्य हेल्पलाइन, उत्तराखंड में यात्रियों के लिए भी", "આરોગ્ય હેલ્પલાઇન, ઉત્તરાખંડમાં યાત્રીઓ માટે પણ")),
        ("1364", "1364", ("Char Dham yatra help, toll free. If it does not connect: 0135-2559898 or 0135-2552627", "चार धाम यात्रा सहायता, टोल फ़्री। न लगे तो: 0135-2559898 या 0135-2552627", "ચાર ધામ યાત્રા સહાય, ટોલ ફ્રી. ન લાગે તો: 0135-2559898 અથવા 0135-2552627")),
        ("139", "139", ("Help in a train, also for illness", "ट्रेन में मदद, बीमारी में भी", "ટ્રેનમાં મદદ, બીમારીમાં પણ")), ("1033", "1033", ("National highways: accident, breakdown, ambulance", "राष्ट्रीय राजमार्ग: दुर्घटना, गाड़ी ख़राब, एम्बुलेंस", "નેશનલ હાઈવે: અકસ્માત, ગાડી બગડે, એમ્બ્યુલન્સ")),
        ("1363", "1363", ("Tourist helpline, Government of India", "पर्यटक हेल्पलाइन, भारत सरकार", "પ્રવાસી હેલ્પલાઇન, ભારત સરકાર")), ("04735203232", "04735-203232", ("Sabarimala: medical control room", "सबरीमाला: चिकित्सा नियंत्रण कक्ष", "સબરીમાલા: તબીબી કંટ્રોલ રૂમ"))]
def numbers(): return '<ul class="ya-nums">%s</ul>' % "".join('<li><a href="tel:%s">%s</a>%s</li>' % (t, n, T(x)) for t, n, x in NUMS)
def card():
    F = [("Name and age", "नाम और उम्र", "નામ અને ઉંમર"), ("Blood group", "ब्लड ग्रुप", "બ્લડ ગ્રુપ"), ("Illnesses", "बीमारियाँ", "બીમારીઓ"), ("Medicines and times", "दवाइयाँ और समय", "દવાઓ અને સમય"), ("Allergy to", "किस चीज़ से एलर्जी", "શેની એલર્જી"),
         ("Operations, with dates (eye too)", "ऑपरेशन, तारीख़ के साथ (आँख का भी)", "ઓપરેશન, તારીખ સાથે (આંખનું પણ)"), ("With me on this trip: name, phone", "यात्रा में मेरे साथ: नाम, फ़ोन", "યાત્રામાં મારી સાથે: નામ, ફોન"), ("At home: name, phone", "घर पर: नाम, फ़ोन", "ઘરે: નામ, ફોન"), ("My doctor: name, phone", "मेरे डॉक्टर: नाम, फ़ोन", "મારા ડૉક્ટર: નામ, ફોન"), ("Hotel and bus or tour number", "होटल और बस या टूर नंबर", "હોટેલ અને બસ કે ટૂર નંબર")]
    return '<div class="ya-card"><h3>%s</h3>%s<p class="em">%s <b>112</b> &nbsp; <b>108</b></p></div><p class="ya-cta"><button type="button" data-print="card">%s%s</button></p>' % (
        T(("Yatra health card", "यात्रा स्वास्थ्य कार्ड", "યાત્રા આરોગ્ય કાર્ડ")), "".join('<p class="ln">%s<i></i></p>' % T(f) for f in F), T(("In an emergency call", "इमरजेंसी में कॉल करें", "ઇમરજન્સીમાં ફોન કરો")), ic("fa-print"), T(("Print the card", "कार्ड छापें", "કાર્ડ છાપો")))
W = {"profile": profile, "planner": planner, "cards": cards, "numbers": numbers, "card": card}

# ---------- page body ----------
RED = ("Get help now", "तुरंत मदद लें", "તરત મદદ લો"); WRAP = {".": ("ul", "ya-ul"), "X": ("ul", "ya-x"), "1": ("ol", "ya-ol"), "[": ("ul", "ya-tick"), "T": ("tbody", "")}
IDW = {"planner": "plan", "numbers": "numbers", "cards": "guides", "card": "card"}
def body(P):
    B = P["b"]; o = []; g = lambda k: [x[1] for x in B if x[0] == k]
    if g("!"):
        call = "".join('<a href="tel:%s">%s%s</a>' % (n, ic("fa-phone"), n) for n in ("112", "108"))
        o.append('<section class="ya-red"><h2>%s</h2><ul>%s</ul>%s%s</section>' % (T((g("!T") or [RED])[0]), "".join("<li>%s</li>" % T(x) for x in g("!")), T(g("!>")[0], "p", "do"), "" if g("!T") else '<p class="ya-calls">%s</p>' % call))
    op = None; sec = False; tick = 0; n = 0; heads = []; labels = []
    def close():
        nonlocal op
        if op: o.append("</tbody></table>" if op == "T" else "</%s>" % WRAP[op][0]); op = None
    def need(k):
        nonlocal op
        if op != k: close(); o.append('<%s class="%s">' % WRAP[k]); op = k
    for i, (k, v) in enumerate(B):
        if k[0] == "!": continue
        if k == "#":
            close()
            if sec: o.append("</section>")
            n += 1; nxt = next((x[1] for x in B[i + 1:] if x[0] in ("@w", "#")), None); sid = IDW.get(nxt, "s%d" % n) if isinstance(nxt, str) else "s%d" % n
            heads.append((sid, v)); o.append('<section class="ya-sec" id="%s"><h2>%s</h2>' % (sid, T(v))); sec = True
        elif k in "=>": close(); o.append(T(v, "p", "ya-key" if k == ">" else ""))
        elif k in ".X1": need(k); o.append("<li>%s</li>" % T(v))
        elif k == "[": need(k); o.append('<li><label><input type="checkbox" data-c="%d"><span>%s</span></label></li>' % (tick, T(v))); tick += 1
        elif k == "TH": close(); labels = v; o.append('<table class="ya-tab"><thead><tr>%s</tr></thead><tbody>' % "".join('<th scope="col">%s</th>' % T(c) for c in v)); op = "T"
        elif k == "TR": assert op == "T" and len(v) == len(labels); o.append("<tr>%s</tr>" % "".join(('<th scope="row">%s</th>' % T(c)) if j == 0 else '<td><em>%s</em>%s</td>' % (T(labels[j]), T(c)) for j, c in enumerate(v)))
        elif k == "@w": close(); o.append(W[v]())
    close()
    if sec: o.append("</section>")
    return "\n".join(o)
def foot(P):
    s = ""
    if P is not MAIN:
        i = PAGES.index(P); nx = PAGES[(i + 1) % len(PAGES)] if i + 1 < len(PAGES) else MAIN
        s += '<nav class="ya-next" aria-label="Next page"><a href="%s.html">%s<b>%s</b>%s</a></nav>' % (nx["slug"], T(("Next", "आगे", "આગળ") if nx is not MAIN else ("Main page", "मुख्य पेज", "મુખ્ય પેજ")), T(nx["name"]), ic("fa-arrow-right"))
    s += '<section class="ya-more"><h2>%s</h2><ul>%s</ul></section>' % (T(("Also on this website", "इस वेबसाइट पर और", "આ વેબસાઇટ પર વધુ")), "".join('<li><a href="%s">%s</a></li>' % (h, T(t)) for h, t in P["more"]))
    s += '<section class="ya-src">%s' % T(("General advice for families. It does not replace your own doctor, who knows your health. Checked against the sources below on %s." % CHECKED[0], "यह परिवारों के लिए आम सलाह है। यह आपके अपने डॉक्टर की जगह नहीं लेती, जो आपकी सेहत जानते हैं। नीचे दिए स्रोतों से %s को मिलाया गया।" % CHECKED[1], "આ પરિવારો માટે સામાન્ય સલાહ છે. તે તમારા પોતાના ડૉક્ટરની જગ્યા લેતી નથી, જે તમારી તબિયત જાણે છે. નીચેના સ્રોતો સાથે %s ના રોજ સરખાવ્યું." % CHECKED[2]), "p")
    return s + "<details><summary>%s</summary><ul>%s</ul></details></section>" % (T(("Sources", "स्रोत", "સ્રોત")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (q(u), e(n)) for n, u in P["src"]))

# ---------- page shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
EARLY = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
LANGBAR = '<div class="ya-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div>'
RIDGE = '<svg class="ya-ridge" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 96 L150 88 L300 70 L430 78 L560 44 L650 58 L790 14 L880 40 L980 26 L1100 62 L1200 50 V120 H0Z"/></svg>'
def shell(P):
    slug, title, desc = P["slug"] + ".html", P["title"], P["desc"]
    assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/healthy-yatra-travel.jpg").replace(URL + "child-eye-test-age-guide.html", URL + slug)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/yatra.css?v=%s">\n    %s' % (VER, EARLY)).replace('<body class="theme-clinic refresh">', '<body class="theme-clinic refresh ya-page">'); assert "ya-page" in h
    trail = [("Home", ""), (MAIN["name"][0], HUB)] + ([(P["name"][0], slug)] if P is not MAIN else [])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(trail)]},
           {"@context": "https://schema.org", "@type": "MedicalWebPage", "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "dateModified": DAY, "audience": {"@type": "PeopleAudience", "audienceType": "Families"}, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    up = '<a href="index.html">%s</a>' % T(("Clinic home", "क्लिनिक मुखपृष्ठ", "ક્લિનિક મુખ્ય પેજ")) if P is MAIN else '<a href="%s">%s%s</a>' % (HUB, ic("fa-arrow-left"), T(MAIN["name"]))
    top = '<header class="ya-top"><div class="container"><div class="ya-row">%s%s</div><h1>%s</h1>%s%s</div>%s</header>\n' % (up, LANGBAR, T(P["name"]), T(P["sub"], "p"), '<p class="ya-go"><a href="#plan">%s</a><a href="#numbers">%s</a></p>' % (T(("Plan my yatra", "मेरी यात्रा की तैयारी", "મારી યાત્રાની તૈયારી")), T(("Phone numbers", "फ़ोन नंबर", "ફોન નંબર"))) if P is MAIN else "", RIDGE)
    s = '<script src="js/site-extras.js'; assert s in FOOT
    wr(slug, h + top + '<main class="ya" data-page="%s"><div class="container">\n' % P["slug"] + body(P) + "\n" + foot(P) + "\n</div></main>\n" + FOOT.replace(s, '<script src="js/yatra.js?v=%s" defer></script>\n%s' % (VER, s), 1))
for P in PAGES: shell(P)

# ---------- links from the rest of the site ----------
if "--draft" not in sys.argv:
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for P in PAGES:
        u = P["slug"] + ".html"
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=P["title"], desc=P["desc"])
        else: ix.append({"title": P["title"], "url": u, "desc": P["desc"]})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
    pz = rd("patientzone.html"); k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in pz
    if 'intl-card" href="%s"' % HUB not in pz:
        wr("patientzone.html", pz.replace(k, '<a class="intl-card" href="%s"><strong>Healthy Yatra and Travel</strong><span>Char Dham, long journeys and travel after eye surgery, in English, Hindi and Gujarati</span></a>\n          ' % HUB + k, 1))
    t = rd("sanatan-tirths-pilgrimage.html"); t = re.sub(r"<!-- ya:ptr -->.*?<!-- /ya:ptr -->\n?", "", t, flags=re.S)
    a = t.find("<!-- xp:rep -->"); a = a if a > 0 else t.index('<footer class="ftco-footer">')
    box = '<!-- ya:ptr --><div class="container"><p style="font-size:19px;line-height:1.5;background:#E6EFF2;color:#14323F;padding:14px 18px;border-radius:8px;margin:0 0 28px">%s <a href="%s" style="color:#14506A;text-decoration:underline;font-weight:600">%s</a></p></div><!-- /ya:ptr -->\n' % (
        T(("Planning a yatra?", "यात्रा की तैयारी कर रहे हैं?", "યાત્રાની તૈયારી કરો છો?")), HUB, T(("See Healthy Yatra and Travel: heights, medicine kit and care for elders", "स्वस्थ यात्रा और सफ़र देखें: ऊँचाई, दवा का डिब्बा और बुज़ुर्गों की देखभाल", "સ્વસ્થ યાત્રા અને પ્રવાસ જુઓ: ઊંચાઈ, દવાનું બોક્સ અને વડીલોની સંભાળ")))
    wr("sanatan-tirths-pilgrimage.html", t[:a] + box + t[a:])
print("pages", len(PAGES))
