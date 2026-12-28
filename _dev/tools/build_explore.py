#!/usr/bin/env python3
"""Explore page, Today (daily puzzle and shloka), Elders' Corner and School Eye Kit (clinic side), in English, Hindi and Gujarati.
Run from anywhere:  python3 -I _dev/tools/build_explore.py <site>            builds everything
                    python3 -I _dev/tools/build_explore.py <site> --links    only the menu lines, tiles, pointers, sitemap and search entries
Text: _dev/work/explore/*.txt (format in README.txt). Header and footer come from child-eye-test-age-guide.html.
Safe to run again. Run it last, after build_bright_kids.py, build_sanatan.py and build_sanskrit.py, so that new clinic pages get the menu lines.
js/explore.js and css/explore.css are edited by hand: bump VER after a change."""
import glob, html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); LINKS_ONLY = "--links" in sys.argv; SRC = os.path.join(SITE, "_dev/work/explore")
VER = "20261229b"; DAY = "2026-12-26"; URL = "https://www.sadbhaavclinic.com/"
L = ("en", "hi", "gu")
e = lambda s: html.escape(s, False)
q = lambda s: html.escape(s)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
src = lambda p: open(os.path.join(SRC, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
def tri(s, where=""):
    p = tuple(x.strip() for x in s.split(" || "))
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (where, s[:80])
    return p
def T(t, tag="span", cls=""):
    if len(set(t)) == 1 and tag == "span": return e(t[0])
    return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, e(x), tag) for l, x in zip(L, t))

SECTION = {  # colour, soft colour, banner and share picture
  "explore": ("#A7430A", "#FBEFE4", "explore"), "today": ("#8A3B12", "#FFF3DC", "today"), "elders": ("#1C4A33", "#FFF3D1", "elders"), "school": ("#2F4A8A", "#EDF1FB", "school")}
EXPLORE, TODAY = "explore.html", "today-puzzle-shloka.html"
NAMES = {EXPLORE: ("Explore", "सब कुछ देखें", "બધું જુઓ"), TODAY: ("Today's Puzzle and Shloka", "आज की पहेली और श्लोक", "આજનો કોયડો અને શ્લોક")}

# ---------- read the pages ----------
def parse(f, sec):
    out = []
    for n, line in enumerate(src(f).split("\n"), 1):
        w = "%s:%d" % (f, n)
        if not line.strip() or line.strip() == "===": continue
        k, v = line.split(" ", 1)
        if k == "@slug": out.append({"slug": v.strip(), "sec": sec, "b": [], "src": [], "more": []}); continue
        P = out[-1]
        if k in ("@title", "@desc"): P[k[1:]] = v.strip()
        elif k in ("@name", "@sub", "@lead"): P[k[1:]] = tri(v, w)
        elif k == "@w": P["b"].append(("w", v.strip()))
        elif k == "@src": P["src"].append(tuple(x.strip() for x in v.split(" | ")))
        elif k in ("@more", "@more?"):  # "?" means: only if that page is on the site
            h, t = v.split(" ", 1)
            if k == "@more" or os.path.exists(os.path.join(SITE, h.split("?")[0])): P["more"].append((h, tri(t, w)))
        elif k in "#=.!>[1": P["b"].append((k, tri(v, w)))
        else: raise SystemExit("unknown line " + w)
    return out
ELD, SCH = parse("elders.txt", "elders") + parse("care.txt", "elders"), parse("school.txt", "school")
PAGES = ELD + SCH; BY = {p["slug"]: p for p in PAGES}
for p in PAGES: NAMES[p["slug"] + ".html"] = p["name"]
ELDERS, SCHOOL = ELD[0]["slug"] + ".html", SCH[0]["slug"] + ".html"

# a link whose page differs by language
BYLANG = {"@caring": ("caring-for-parent-after-eye-surgery.html", "caring-for-parent-after-eye-surgery-hindi.html", "caring-for-parent-after-eye-surgery-gujarati.html"),
          "@plan": ("my-surgery-plan.html", "my-surgery-plan-hindi.html", "my-surgery-plan-gujarati.html"),
          "@drops": ("how-to-put-eye-drops.html", "eye-drops-hindi.html", "eyedropsgujarati.html"),
          "@glaucoma": ("glaucoma-eye-drops-patient-guide.html", "glaucoma-eye-drops-hindi.html", "glaucoma-eye-drops-gujarati.html"),
          "@cataract": ("cataract-surgery.html", "cataract-hindi.html", "cataractgujarati.html"),
          "@symptom": ("eye-symptom-checker.html", "eye-symptom-checker-hindi.html", "eye-symptom-checker-gujarati.html"),
          "@home": ("index.html", "index.html", "index-gujarati.html"),
          "@myopia": ("myopia.html", "myopia-children-hindi.html", "myopia.html")}
def ok(h):
    assert os.path.exists(os.path.join(SITE, h.split("#")[0].split("?")[0])) or h.split("#")[0] in NAMES, "no such page: " + h
    return h
def link(h, t, cls=""):
    c = lambda x: ' class="%s"' % x if x else ""
    if h in BYLANG: return "".join('<a%s href="%s" lang="%s">%s</a>' % (c((cls + " l-" + l).strip()), ok(u), l, e(x)) for l, u, x in zip(L, BYLANG[h], t))
    return '<a%s href="%s">%s</a>' % (c(cls), ok(h), T(t))

# ---------- today: puzzles and shlokas ----------
def puzzles():
    W = []; lines = [x for x in src("puzzles.txt").split("\n") if x.strip()]
    for a, b in zip(lines[::2], lines[1::2]):
        assert a[:2] == "? " and b[:2] == "= ", a[:60]
        W.append((tri(a[2:], "puzzle"), tri(b[2:], "puzzle")))
    G = []  # number puzzles made from templates; 34 of them, so the full list has a prime length and never settles into step with the shlokas
    def series(nums, ans, why):
        s = ", ".join(map(str, nums)); G.append(((s + ", ... What comes next?", s + ", ... आगे कौन-सी संख्या आएगी?", s + ", ... હવે કઈ સંખ્યા આવશે?"), tuple("%s%s %s" % (ans, d, w) for d, w in zip((".", "।", "."), why))))
    add = lambda k: ("Each number is %d more than the one before." % k, "हर संख्या पिछली से %d ज़्यादा है।" % k, "દરેક સંખ્યા આગલીથી %d વધારે છે." % k)
    grow = ("The gap grows by one each time.", "हर बार अंतर एक से बढ़ता है।", "દર વખતે તફાવત એકથી વધે છે.")
    sq = ("These are square numbers: 1 × 1, 2 × 2, 3 × 3 and so on.", "ये वर्ग संख्याएँ हैं: 1 × 1, 2 × 2, 3 × 3, इसी तरह।", "આ વર્ગ સંખ્યાઓ છે: 1 × 1, 2 × 2, 3 × 3, એમ.")
    dbl = ("Each number is double the one before.", "हर संख्या पिछली से दोगुनी है।", "દરેક સંખ્યા આગલીથી બમણી છે.")
    fib = ("Add the last two numbers to get the next.", "पिछली दो संख्याओं को जोड़ने से अगली मिलती है।", "છેલ્લી બે સંખ્યાનો સરવાળો કરવાથી પછીની મળે છે.")
    x3 = ("Each number is three times the one before.", "हर संख्या पिछली से तीन गुनी है।", "દરેક સંખ્યા આગલીથી ત્રણ ગણી છે.")
    half = ("Each number is half the one before.", "हर संख्या पिछली की आधी है।", "દરેક સંખ્યા આગલીથી અડધી છે.")
    two = ("Two lists are mixed: one goes up by 1, the other by 10.", "दो सूचियाँ मिली हैं: एक 1 से बढ़ती है, दूसरी 10 से।", "બે યાદી ભેગી છે: એક 1થી વધે છે, બીજી 10થી.")
    series((7, 14, 21, 28), 35, add(7)); series((1, 2, 4, 7, 11), 16, grow); series((1, 4, 9, 16, 25), 36, sq); series((3, 6, 12, 24), 48, dbl); series((2, 3, 5, 8, 13), 21, fib)
    series((2, 6, 18, 54), 162, x3); series((96, 48, 24, 12), 6, half); series((1, 10, 2, 20, 3, 30), 4, two); series((9, 20, 31, 42), 53, add(11)); series((5, 6, 8, 11, 15), 20, grow)
    series((1, 3, 4, 7, 11, 18), 29, fib); series((5, 10, 20, 40), 80, dbl); series((100, 81, 64, 49), 36, ("Square numbers going down: 10 × 10, 9 × 9, 8 × 8, 7 × 7, then 6 × 6.", "घटती हुई वर्ग संख्याएँ: 10 × 10, 9 × 9, 8 × 8, 7 × 7, फिर 6 × 6।", "ઘટતી વર્ગ સંખ્યાઓ: 10 × 10, 9 × 9, 8 × 8, 7 × 7, પછી 6 × 6."))
    series((13, 26, 39, 52), 65, add(13))
    for hens, goats in ((3, 2), (5, 3), (4, 4), (7, 3), (6, 5)):
        h, l = hens + goats, 2 * hens + 4 * goats
        G.append((("In a yard there are hens and goats: %d heads and %d legs. How many of each?" % (h, l), "आँगन में मुर्गियाँ और बकरियाँ हैं: %d सिर और %d पैर। दोनों कितनी-कितनी हैं?" % (h, l), "આંગણામાં મરઘી અને બકરી છે: %d માથાં અને %d પગ. બંને કેટલી કેટલી છે?" % (h, l)),
                  ("%d hens and %d goats. If all were hens there would be %d legs. The %d extra legs belong to goats, two each." % (hens, goats, 2 * h, l - 2 * h), "%d मुर्गियाँ और %d बकरियाँ। सब मुर्गियाँ होतीं तो %d पैर होते। बाकी %d पैर बकरियों के हैं, हर एक के दो ज़्यादा।" % (hens, goats, 2 * h, l - 2 * h), "%d મરઘી અને %d બકરી. બધી મરઘી હોત તો %d પગ હોત. વધારાના %d પગ બકરીના છે, દરેકના બે વધારે." % (hens, goats, 2 * h, l - 2 * h))))
    for son, k in ((10, 3), (8, 4), (12, 3), (9, 3), (6, 5)):
        m = son * k
        G.append((("A mother is %d times as old as her child. Together their ages add up to %d. How old is each?" % (k, son + m), "माँ की उम्र बच्चे से %d गुनी है। दोनों की उम्र का जोड़ %d है। हर एक की उम्र कितनी है?" % (k, son + m), "માતાની ઉંમર બાળકથી %d ગણી છે. બંનેની ઉંમરનો સરવાળો %d છે. દરેકની ઉંમર કેટલી?" % (k, son + m)),
                  ("The child is %d and the mother is %d. Think of %d equal parts: %d ÷ %d = %d." % (son, m, k + 1, son + m, k + 1, son), "बच्चा %d का और माँ %d की। %d बराबर भाग सोचिए: %d ÷ %d = %d।" % (son, m, k + 1, son + m, k + 1, son), "બાળક %d નું અને માતા %d ની. %d સરખા ભાગ વિચારો: %d ÷ %d = %d." % (son, m, k + 1, son + m, k + 1, son))))
    D = (("Sunday", "रविवार", "રવિવાર"), ("Monday", "सोमवार", "સોમવાર"), ("Tuesday", "मंगलवार", "મંગળવાર"), ("Wednesday", "बुधवार", "બુધવાર"), ("Thursday", "गुरुवार", "ગુરુવાર"), ("Friday", "शुक्रवार", "શુક્રવાર"), ("Saturday", "शनिवार", "શનિવાર"))
    for d, n in ((0, 30), (3, 50), (5, 100), (1, 20), (6, 45)):
        a, r = D[(d + n) % 7], n % 7
        G.append((("If today is %s, what day will it be after %d days?" % (D[d][0], n), "अगर आज %s है, तो %d दिन बाद कौन-सा दिन होगा?" % (D[d][1], n), "જો આજે %s છે, તો %d દિવસ પછી કયો વાર હશે?" % (D[d][2], n)),
                  ("%s. Every 7 days the same day returns, so only the remainder counts: %d days leave %d." % (a[0], n, r), "%s। हर 7 दिन बाद वही दिन लौटता है, इसलिए केवल शेष गिनें: %d में से %d बचते हैं।" % (a[1], n, r), "%s. દર 7 દિવસે એ જ વાર પાછો આવે છે, એટલે ફક્ત શેષ ગણો: %d માંથી %d બચે છે." % (a[2], n, r))))
    for a, na, b, nb, note in ((15, 4, 20, 3, 200), (12, 5, 30, 2, 200), (45, 3, 18, 5, 500), (25, 6, 40, 4, 500), (35, 2, 55, 4, 500)):
        t = a * na + b * nb
        G.append((("You buy %d notebooks at %d rupees each and %d pens at %d rupees each, and give a %d rupee note. How much comes back? Work it out in your head." % (na, a, nb, b, note),
                   "आप %d रुपये वाली %d कॉपियाँ और %d रुपये वाले %d पेन लेते हैं, और %d का नोट देते हैं। कितने पैसे वापस मिलेंगे? मन में हिसाब करें।" % (a, na, b, nb, note), "તમે %d રૂપિયાવાળી %d નોટબુક અને %d રૂપિયાવાળી %d પેન લો છો, અને %d ની નોટ આપો છો. કેટલા પાછા મળશે? મનમાં ગણો." % (a, na, b, nb, note)),
                  ("%d rupees. The notebooks cost %d and the pens %d, together %d." % (note - t, a * na, b * nb, t), "%d रुपये। कॉपियाँ %d की और पेन %d के, कुल %d।" % (note - t, a * na, b * nb, t), "%d રૂપિયા. નોટબુક %d ની અને પેન %d ની, કુલ %d." % (note - t, a * na, b * nb, t))))
    assert len(W) == 45 and len(G) == 34, (len(W), len(G))
    # spread the number puzzles: templates of one kind never follow each other
    G = [G[i] for i in sorted(range(34), key=lambda i: (i * 13) % 34)]
    out = []
    while W or G:
        if W: out.append(W.pop(0))
        if G and (len(out) % 9 not in (4, 8) or not W): out.append(G.pop(0))
    return out
def shlokas():
    text = {}
    for f in sorted(glob.glob(os.path.join(SITE, "_dev/work/sanatan/[0-9]*.txt")) + glob.glob(os.path.join(SITE, "_dev/work/sanatan/detail/*.txt"))):
        R = [x.rstrip("\n") for x in open(f, encoding="utf-8") if x.strip()]; slug = ""
        for i, x in enumerate(R):
            if x.startswith("@slug "): slug = x[6:].strip()
            if x.startswith("% "):
                j = i + 1
                while R[j].startswith("%r "): j += 1
                if R[j][:2] in (": ", "- "): text.setdefault((slug, " ".join(x[2:].split()[:4])), (x[2:], R[j][2:]))
    out = []
    for line in src("shlokas.txt").split("\n"):
        if not line.strip() or line[0] == "#": continue
        key, slug, s = line.split(" | "); t, m = text[(slug, key)]
        t = re.sub(r"\s*\([^)]*\)", "", t).strip(); t = re.sub(r" ([।॥])", "\u00a0\\1", t)
        t = re.sub("(\u00a0।) (?=.)", r"\1\n", t) if len(t) < 230 else t
        out.append((t, tri(m), tri(s), ok(slug + ".html")))
    return out
def gujarati(s):
    s = s.replace("\u095c", "ड").replace("\u095d", "ढ").replace("\u093c", "")
    return "".join(chr(ord(c) + 0x180) if 0x900 <= ord(c) <= 0x97f and c not in "।॥" else c for c in s)
PZ, SH = puzzles(), shlokas()

# ---------- Sanskrit word of the day ----------

# ---------- scripts ----------
CONS = dict(zip("कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळ", "k kh g gh ṅ c ch j jh ñ ṭ ṭh ḍ ḍh ṇ t th d dh n p ph b bh m y r l v ś ṣ s h ḷ".split()))
VOW = dict(zip("अआइईउऊऋॠऌएऐओऔ", "a ā i ī u ū ṛ ṝ ḷ e ai o au".split())); SIGN = dict(zip("ािीुूृॄॢेैोौ", "ā i ī u ū ṛ ṝ ḷ e ai o au".split()))
def roman(s):
    out = ""; s = s.replace("ॐ", "oṃ")
    for i, c in enumerate(s):
        n = s[i + 1] if i + 1 < len(s) else ""
        if c in CONS: out += CONS[c] + ("" if n and (n in SIGN or n == "्") else "a")
        elif c in SIGN: out += SIGN[c]
        elif c in VOW: out += VOW[c]
        elif c in "ंँ": out += "ṃ"
        elif c == "ः": out += "ḥ"
        elif c == "ऽ": out += "'"
        elif c in "।॥": out += "."
        elif c == "्": pass
        elif "०" <= c <= "९": out += str(ord(c) - ord("०"))
        else: out += c
    assert not re.search("[\u0900-\u097f]", out), out
    return out.replace("..", ".")
def sawords():
    """[word, roman, Gujarati letters, meaning, sentence, roman, Gujarati letters, meaning, lesson page]"""
    S = {}
    for f in sorted(glob.glob(os.path.join(SITE, "_dev/work/sanskrit/[0-9]*.txt"))):
        slug = ""
        for x in open(f, encoding="utf-8"):
            if x.startswith("@slug "): slug = x[6:].strip()
            if x.startswith("S ") and " :: " in x:
                a, m = x[2:].strip().split(" :: ", 1); S.setdefault(re.sub(r"\b[123]:|(?<=\s)[123]:|^[123]:", "", a), (tri(m) if " || " in m else (m,) * 3, slug))
    out = []
    for line in src("words.txt").split("\n"):
        if not line.strip() or line[0] == "#": continue
        a, z = line.rsplit(" | ", 1); w, m = a.split(" :: "); z = z.strip(); sm, slug = S[z]
        ok(slug + ".html"); out.append((w, roman(w), gujarati(w), tri(m), z, roman(z), gujarati(z), sm, slug + ".html"))
    assert len({x[0] for x in out}) == len(out)
    return out
SW = sawords()

# ---------- shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
EARLY = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
def bar(up):
    left = link(up, NAMES[up]) if up else "<span></span>"
    return ('<div class="xp-bar"><div class="xp-up">%s</div><div class="xp-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button>'
            '<button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div>\n') % left
def btn(h, t, kind="primary"): return '<a class="cr-btn cr-btn-%s" href="%s">%s</a>' % (kind, h, T(t))
def shell(slug, title, desc, name, sub, actions, body, sec, up=None, kind="WebPage"):
    assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    g, s, pic = SECTION[sec]
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/%s-card.jpg" % pic).replace(URL + "child-eye-test-age-guide.html", URL + slug)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h; own = '\n    <link rel="stylesheet" href="css/elders.css?v=%s">' % VER if sec == "elders" else ""
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/explore.css?v=%s">%s\n    %s' % (VER, own, EARLY))
    trail = [("index.html", ("Home", "मुखपृष्ठ", "મુખ્ય પેજ"))] + ([(EXPLORE, NAMES[EXPLORE])] if slug != EXPLORE else []) + ([(up, NAMES[up])] if up and up != EXPLORE else []) + [(slug, name)]
    ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n[0], "item": URL + ("" if u == "index.html" else u)} for i, (u, n) in enumerate(trail)]}
    lr = {"@context": "https://schema.org", "@type": kind, "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in (ld, lr)) + "  " + h[z:]
    cr = "".join('<span class="mr-2"><a href="%s">%s <i class="fa fa-chevron-right"></i></a></span> ' % (u, T(n)) for u, n in trail[:-1]) + "<span>%s</span>" % T(name)
    hero = ('<section class="hero-wrap hero-wrap-2 xp-hero xp-hero-%s" style="background-image: url(\'images/%s-banner.svg?v=%s\');--g:%s">\n      <div class="overlay"></div>\n      <div class="container">\n'
            '        <div class="row no-gutters slider-text align-items-end justify-content-center">\n          <div class="col-md-9 mb-5 text-center">\n            <p class="breadcrumbs mb-0">%s</p>\n'
            '            <h1 class="mb-0 bread">%s</h1>\n            <h2 class="mb-0 bread h3">%s</h2>\n            <div class="cr-hero-actions">%s</div>\n          </div>\n        </div>\n      </div>\n    </section>\n') % (sec, pic, VER, g, cr, T(name), T(sub), actions)
    k = '<script src="js/site-extras.js'; assert k in FOOT
    js = ('<script src="js/today-data.js?v=%s" defer></script>\n' % VER if "data-today" in body else "") + '<script src="js/explore.js?v=%s" defer></script>\n' % VER
    if sec == "elders": js += '<script src="js/elders-data.js?v=%s" defer></script>\n<script src="js/elders.js?v=%s" defer></script>\n' % (VER, VER)
    wr(slug, h + hero + '\n<section class="ftco-section pt-4">\n<div class="container xp xp-%s" data-slug="%s" style="--g:%s;--s:%s">\n' % (sec, slug[:-5], g, s) + bar(up) + (elnav(slug[:-5]) if sec == "elders" else "") + body + "\n</div>\n</section>\n" + FOOT.replace(k, js + k, 1))

# ---------- parts of the pages ----------
TILE = {  # icon, colour, one line
  "clinic": ("fa-eye", "#A7430A", ("Sadbhaav Clinic", "सद्भाव क्लिनिक", "સદ્ભાવ ક્લિનિક"), ("Timings, directions and appointments for eye and dental care", "आँख और दाँत: समय, रास्ता और अपॉइंटमेंट", "આંખ અને દાંત: સમય, સરનામું અને અપોઇન્ટમેન્ટ"), "contactus.html"),
  "guides": ("fa-book-medical", "#8A5A00", ("Patient Guides", "मरीज़ों के लिए जानकारी", "દર્દીઓ માટે માહિતી"), ("Eye and dental problems, tests and operations in plain words", "बीमारी, जाँच और ऑपरेशन, सरल शब्दों में", "બીમારી, તપાસ અને ઓપરેશન, સરળ શબ્દોમાં"), "patientzone.html"),
  "elders": ("fa-house-user", "#1F5F4A", BY["elders-corner"]["name"], ("Mind games, gentle exercises, care, safety and old memories", "दिमागी खेल, हल्की कसरत, देखभाल, सुरक्षा और पुरानी यादें", "મગજની રમતો, હળવી કસરત, સંભાળ, સલામતી અને જૂની યાદો"), ELDERS),
  "today": ("fa-sun", "#B45309", NAMES[TODAY], ("A puzzle, a verse and a Sanskrit word each day, for the family", "हर दिन एक पहेली, एक श्लोक और संस्कृत का एक शब्द, परिवार के लिए", "રોજ એક કોયડો, એક શ્લોક અને સંસ્કૃતનો એક શબ્દ, પરિવાર માટે"), TODAY),
  "kids": ("fa-shapes", "#1864AB", ("Bright Kids Corner", "Bright Kids Corner", "Bright Kids Corner"), ("Puzzles, maths and a learning plan by age, 0 to 20 years", "उम्र के अनुसार पहेलियाँ, गणित और सीखने की योजना, 0 से 20 वर्ष", "ઉંમર પ્રમાણે કોયડા, ગણિત અને શીખવાની યોજના, 0થી 20 વર્ષ"), "bright-kids-corner.html"),
  "sanatan": ("fa-om", "#9B2226", ("Sanatan Gyan Corner", "सनातन ज्ञान कॉर्नर", "સનાતન જ્ઞાન કોર્નર"), ("Vedas, Gita, Ramayana and Puranas in a few clear lines", "वेद, गीता, रामायण और पुराण, कुछ स्पष्ट पंक्तियों में", "વેદ, ગીતા, રામાયણ અને પુરાણ, થોડી સ્પષ્ટ પંક્તિઓમાં"), "sanatan-dharma-knowledge.html"),
  "sanskrit": ("fa-book-open", "#0A6268", ("Learn Sanskrit", "संस्कृत सीखें", "સંસ્કૃત શીખો"), ("A free course from first sentences to Gita verses", "पहले वाक्यों से गीता के श्लोकों तक, मुफ़्त पाठ्यक्रम", "પહેલાં વાક્યોથી ગીતાના શ્લોકો સુધી, મફત અભ્યાસક્રમ"), "learn-sanskrit.html"),
  "school": ("fa-chalkboard-user", "#2F4A8A", BY["school-eye-kit"]["name"], ("A teacher's checklist, classroom poster and letters to parents", "शिक्षक की जाँच-सूची, कक्षा का पोस्टर और माता-पिता को पत्र", "શિક્ષકનું ચેકલિસ્ટ, વર્ગનું પોસ્ટર અને માતા-પિતાને પત્ર"), SCHOOL),
  "rpc": ("fa-user-doctor", "#1D4E89", ("RPC Rounds, for doctors", "RPC Rounds, डॉक्टरों के लिए", "RPC Rounds, ડૉક્ટરો માટે"), ("Notes, mock tests and simulators for eye doctors, students and staff", "नेत्र चिकित्सकों, विद्यार्थियों और स्टाफ़ के लिए (अंग्रेज़ी में)", "આંખના ડૉક્ટરો, વિદ્યાર્થીઓ અને સ્ટાફ માટે (અંગ્રેજીમાં)"), "ophthalmology.html")}
links = os.path.join(SRC, "links")  # sections built elsewhere: one line "page | icon | #colour | name x3 :: line x3" in each file, shown only when the page is on the site
EXTRA = []
for f in sorted(os.listdir(links)) if os.path.isdir(links) else []:
    for line in open(os.path.join(links, f), encoding="utf-8"):
        if not line.strip() or line[0] == "#": continue
        u, ic, c, z = [x.strip() for x in line.split(" | ", 3)]
        if not os.path.exists(os.path.join(SITE, u)): continue
        a, b = z.split(" :: "); TILE[u] = (ic if ic.startswith("fa-") else "fa-" + ic, c, tri(a), tri(b), u); EXTRA.append((u, tri(a)[0])); NAMES.setdefault(u, tri(a))
def tiles(only=None, h="h3"):
    """only: None for three languages, or the index of one language (home pages)."""
    x = (lambda t: e(t[only])) if only is not None else T; o = '<div class="xp-tiles">'
    for ic, c, n, d, u in TILE.values():
        if only == 2 and u in NAMES or only == 2 and u.startswith(("sanatan", "learn-sanskrit")): u += "?lang=gu"
        o += '<a class="xp-tile" style="--c:%s" href="%s"><span class="xp-ic fa-solid %s" aria-hidden="true"></span><span class="xp-tt"><%s>%s</%s><span>%s</span></span></a>' % (c, ok(u), ic, h, x(n), h, x(d))
    return o + "</div>"

CARDICON = {"preventing-falls-older-people": "fa-stairs", "eye-drops-safety-older-people": "fa-eye-dropper", "large-print-reader": "fa-book-open", "memory-games-older-people": "fa-puzzle-piece", "caring-for-parents-family-checklist": "fa-people-roof",
            "school-eye-checklist-teachers": "fa-clipboard-check", "classroom-eye-care-poster": "fa-image", "school-eye-letter-to-parents": "fa-envelope-open-text"}
exec(compile(rd("_dev/tools/build_explore_elders.py"), "build_explore_elders.py", "exec"))
def cards(pages): return '<div class="xp-cards">%s</div>' % "".join('<a class="xp-card" href="%s.html"><span class="xp-ci fa-solid %s" aria-hidden="true"></span><b>%s</b><span>%s</span></a>' % (p["slug"], CARDICON[p["slug"]], T(p["name"]), T(p["sub"])) for p in pages)
PRINT = ("Print", "प्रिंट करें", "પ્રિન્ટ કરો")
def pbtn(target, t=PRINT, margin="10mm"): return '<button type="button" class="xp-btn" data-print="%s" data-margin="%s"><span class="fa-solid fa-print" aria-hidden="true"></span> %s</button>' % (target, margin, T(t))
SHARE = '<button type="button" class="xp-btn xp-wa" data-share><span class="fa-brands fa-whatsapp" aria-hidden="true"></span> %s</button>' % T(("Send this page on WhatsApp", "यह पेज WhatsApp पर भेजें", "આ પેજ WhatsApp પર મોકલો"))
MADE = ("Prepared by Sadbhaav Eye & Dental Clinic, Motera, Ahmedabad. www.sadbhaavclinic.com", "सद्भाव आई एंड डेंटल क्लिनिक, मोटेरा, अहमदाबाद द्वारा तैयार। www.sadbhaavclinic.com", "સદ્ભાવ આઇ ઍન્ડ ડેન્ટલ ક્લિનિક, મોટેરા, અમદાવાદ દ્વારા તૈયાર. www.sadbhaavclinic.com")
CUT = 17.45  # mm: height of the 6/12 letter at 6 metres (10 minutes of arc)
def e_letter(x, y, rot):  # tumbling E: 5 by 5 units, open to the right at 0 degrees
    u = CUT / 5
    return '<path transform="rotate(%d %.3f %.3f)" d="M%.3f %.3fh%.3fv%.3fh%.3fv%.3fh%.3fv%.3fh%.3fv%.3fh%.3fv%.3fh%.3fz"/>' % (rot, x + CUT / 2, y + CUT / 2, x, y, CUT, u, -4 * u, u, 4 * u, u, -4 * u, u, 4 * u, u, -CUT)
def echart():
    dirs = (0, 270, 180, 90, 270); x0 = (190 - 9 * CUT) / 2
    s = '<svg class="xp-e" viewBox="0 0 190 78" width="190mm" height="78mm" role="img" aria-label="Five letter E, pointing right, up, left, down, up"><g fill="#000">%s</g>' % "".join(e_letter(x0 + 2 * CUT * i, 26, d) for i, d in enumerate(dirs))
    s += "</svg>"
    rule = '<svg viewBox="0 0 190 16" width="190mm" height="16mm" aria-hidden="true"><path d="M45 3v8M45 7h100M145 3v8" stroke="#000" stroke-width=".5" fill="none"/></svg><p class="xp-c">%s</p>' % T(("This line must measure exactly 10 cm. If it does not, print again at 100 per cent size.", "यह रेखा ठीक 10 सेमी होनी चाहिए। न हो तो 100 प्रतिशत आकार में फिर छापें।", "આ લીટી બરાબર 10 સેમી હોવી જોઈએ. ન હોય તો 100 ટકા કદમાં ફરી છાપો."))
    sheet = '<div class="xp-sheet" id="echart"><p class="xp-c"><b>%s</b></p>%s%s<p class="xp-c xp-made">%s</p></div>' % (T(("School eye check: 6/12 E chart, to be read from 6 metres", "स्कूल आँख जाँच: 6/12 E चार्ट, 6 मीटर दूर से पढ़ें", "શાળા આંખ તપાસ: 6/12 E ચાર્ટ, 6 મીટર દૂરથી વાંચો")), s, rule, T(MADE))
    return '<div class="xp-sheetwrap">%s</div><p class="xp-acts">%s</p>' % (sheet, pbtn("echart", ("Print the E chart", "E चार्ट छापें", "E ચાર્ટ છાપો")))
def record():
    head = (("Roll no.", "रोल नं.", "રોલ નં."), ("Name", "नाम", "નામ"), ("Glasses?", "चश्मा?", "ચશ્માં?"), ("Right eye, out of 5", "दाईं आँख, 5 में से", "જમણી આંખ, 5માંથી"), ("Left eye, out of 5", "बाईं आँख, 5 में से", "ડાબી આંખ, 5માંથી"), ("Signs noticed", "दिखे संकेत", "દેખાયેલા સંકેત"), ("Letter given", "पत्र दिया", "પત્ર આપ્યો"), ("Doctor's advice", "डॉक्टर की सलाह", "ડૉક્ટરની સલાહ"))
    key = ("E chart, first eye: right, up, left, down, up. Turned upside down, second eye: down, up, right, down, left.", "E चार्ट, पहली आँख: दाएँ, ऊपर, बाएँ, नीचे, ऊपर। उल्टा करने पर, दूसरी आँख: नीचे, ऊपर, दाएँ, नीचे, बाएँ।", "E ચાર્ટ, પહેલી આંખ: જમણે, ઉપર, ડાબે, નીચે, ઉપર. ઊંધો કર્યા પછી, બીજી આંખ: નીચે, ઉપર, જમણે, નીચે, ડાબે.")
    t = '<table class="xp-rec"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % ("".join("<th>%s</th>" % T(x) for x in head), ("<tr>" + "<td></td>" * 8 + "</tr>") * 24)
    sheet = '<div class="xp-sheet" id="record"><p class="xp-c"><b>%s</b></p><p class="xp-line">%s ____________________________ %s __________ %s ______________</p>%s<p class="xp-small">%s<br>%s</p><p class="xp-small xp-made">%s</p></div>' % (
        T(("Class eye check record", "कक्षा का आँख जाँच रिकॉर्ड", "વર્ગનો આંખ તપાસ રેકોર્ડ")), T(("School", "स्कूल", "શાળા")), T(("Class", "कक्षा", "ધોરણ")), T(("Date", "तारीख", "તારીખ")), t, T(key),
        T(("Private: keep this sheet with the class teacher.", "निजी: यह पन्ना कक्षा शिक्षक के पास ही रहे।", "ખાનગી: આ પાનું વર્ગશિક્ષક પાસે જ રહે.")), T(MADE))
    return '<details class="xp-det"><summary>%s</summary><div class="xp-sheetwrap">%s</div></details><p class="xp-acts">%s</p>' % (T(("See the class record sheet, with the answers to the E chart", "कक्षा का रिकॉर्ड पन्ना देखें, E चार्ट के उत्तर सहित", "વર્ગનું રેકોર્ડ પાનું જુઓ, E ચાર્ટના જવાબ સાથે")), sheet, pbtn("record", ("Print the class record", "कक्षा का रिकॉर्ड छापें", "વર્ગનો રેકોર્ડ છાપો")))
AID = (
  (("Dust or an insect", "धूल या कीड़ा", "ધૂળ કે જીવડું"), ("Ask the child not to rub. Rinse with clean water. If it still hurts, see an eye doctor the same day.", "बच्चे से कहें कि आँख न मले। साफ़ पानी से धोएँ। फिर भी दर्द रहे तो उसी दिन आँख के डॉक्टर को दिखाएँ।", "બાળકને કહો કે આંખ ન ચોળે. ચોખ્ખા પાણીથી ધોવો. તોય દુખે તો તે જ દિવસે આંખના ડૉક્ટરને બતાવો.")),
  (("Lime (chuna), cleaner, laboratory chemical or colour", "चूना, फ़िनाइल, प्रयोगशाला का केमिकल या रंग", "ચૂનો, ફિનાઇલ, પ્રયોગશાળાનું કેમિકલ કે રંગ"), ("Rinse at once with running water for 20 to 30 minutes, holding the lids open. Then go straight to a hospital.", "तुरंत बहते पानी से 20 से 30 मिनट धोएँ, पलकें खुली रखें। फिर सीधे अस्पताल जाएँ।", "તરત વહેતા પાણીથી 20થી 30 મિનિટ ધોવો, પોપચાં ખુલ્લાં રાખો. પછી સીધા હૉસ્પિટલ જાઓ.")),
  (("Hit by a ball, fist or stick", "गेंद, हाथ या लकड़ी की चोट", "બૉલ, હાથ કે લાકડીની ઈજા"), ("Hold a cold pack softly around the eye, without pressing on it. See an eye doctor the same day, even if the child feels well.", "आँख के आसपास हल्के से ठंडी पट्टी रखें, आँख पर दबाव न डालें। बच्चा ठीक लगे तब भी उसी दिन आँख के डॉक्टर को दिखाएँ।", "આંખની આસપાસ હળવેથી ઠંડો શેક રાખો, આંખ પર દબાણ ન કરો. બાળકને સારું લાગે તોય તે જ દિવસે આંખના ડૉક્ટરને બતાવો.")),
  (("Cut, or poked by a pencil, compass or wire", "पेंसिल, कंपास या तार चुभना, या कट लगना", "પેન્સિલ, કંપાસ કે તાર વાગવો, કે કાપો પડવો"), ("Do not wash, press or pull anything out. Cover with a clean paper cup, taped to the bone around the eye. Give nothing to eat or drink. Go to a hospital with an eye department now.", "न धोएँ, न दबाएँ, न कुछ खींचकर निकालें। साफ़ काग़ज़ के कप से ढकें और टेप आँख के चारों ओर की हड्डी पर लगाएँ। कुछ खाने-पीने को न दें। तुरंत आँख के विभाग वाले अस्पताल जाएँ।", "ન ધોવો, ન દબાવો, કંઈ ખેંચીને ન કાઢો. ચોખ્ખા કાગળના કપથી ઢાંકો અને ટેપ આંખની આસપાસના હાડકા પર લગાવો. કંઈ ખાવા-પીવા ન આપો. તરત આંખના વિભાગવાળી હૉસ્પિટલ જાઓ.")),
  (("Red, sticky eyes", "लाल, चिपचिपी आँखें", "લાલ, ચીકણી આંખો"), ("Send the child home to see a doctor. Remind the class to wash hands and not share towels. The child can return when the discharge has stopped, or as the doctor and school advise.", "बच्चे को डॉक्टर को दिखाने घर भेजें। कक्षा को हाथ धोने और तौलिया साझा न करने की याद दिलाएँ। पानी या मवाद बंद होने पर, या डॉक्टर और स्कूल की सलाह के अनुसार, बच्चा लौट सकता है।", "બાળકને ડૉક્ટરને બતાવવા ઘરે મોકલો. વર્ગને હાથ ધોવાની અને ટુવાલ સાથે ન વાપરવાની યાદ અપાવો. ચીકાશ બંધ થાય ત્યારે, કે ડૉક્ટર અને શાળાની સલાહ પ્રમાણે, બાળક પાછું આવી શકે.")))
def firstaid(): return '<dl class="xp-aid">%s</dl>' % "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (T(a), T(b)) for a, b in AID)

ART = {  # six small original drawings, 100 by 70
 "sun": '<circle cx="24" cy="20" r="11" fill="#F6B73C"/><path d="M24 3v-3M41 20h4M36 8l3-3M12 8l-3-3M7 20H3M36 32l3 3" stroke="#F6B73C" stroke-width="3" stroke-linecap="round"/><path d="M0 58Q50 46 100 58V70H0Z" fill="#6FAE5C"/><circle cx="60" cy="26" r="6" fill="#8A5A3B"/><path d="M60 32v16M60 37l-12-7M60 37l12-8M60 48l-9 10M60 48l11 8" stroke="#2F4A8A" stroke-width="4.5" stroke-linecap="round" fill="none"/><circle cx="84" cy="22" r="5.500" fill="#D9480F"/>',
 "book": '<circle cx="22" cy="20" r="11" fill="#8A5A3B"/><path d="M11 18a11 11 0 0 1 22 0q-11-7-22 0Z" fill="#2B211C"/><path d="M8 66V46q0-12 14-12t14 12v20Z" fill="#C2255C"/><path d="M32 46 L58 50" stroke="#8A5A3B" stroke-width="6" stroke-linecap="round"/><path d="M60 58 L66 26 L92 30 L88 60Z" fill="#FFF" stroke="#2F4A8A" stroke-width="3"/><path d="M70 36l16 2M69 43l16 2M68 50l16 2" stroke="#9DB0D8" stroke-width="2.500"/><path d="M36 14H60M36 14l5-4M36 14l5 4M60 14l-5-4M60 14l-5 4" stroke="#2B211C" stroke-width="2" fill="none"/>',
 "far": '<rect x="4" y="8" width="54" height="50" rx="3" fill="#CFE6F7" stroke="#7A5230" stroke-width="4"/><path d="M6 50Q24 34 40 48T56 46V56H6Z" fill="#6FAE5C"/><path d="M31 8v50M4 33h54" stroke="#7A5230" stroke-width="2.500"/><path d="M42 26q4-5 8 0q4-5 7-1" stroke="#2B211C" stroke-width="2" fill="none"/><circle cx="82" cy="30" r="11" fill="#8A5A3B"/><path d="M71 28a11 11 0 0 1 22 0q-11-8-22 0Z" fill="#2B211C"/><path d="M68 70V56q0-11 14-11t14 11v14Z" fill="#1F5F4A"/><path d="M70 31L60 31" stroke="#2B211C" stroke-width="2" stroke-dasharray="3 2"/>',
 "glasses": '<circle cx="50" cy="35" r="30" fill="#8A5A3B"/><path d="M20 31a30 30 0 0 1 60 0q-30-22-60 0Z" fill="#2B211C"/><g fill="#fff" stroke="#2F4A8A" stroke-width="4"><circle cx="37" cy="37" r="10"/><circle cx="63" cy="37" r="10"/></g><path d="M47 37h6" stroke="#2F4A8A" stroke-width="4"/><circle cx="37" cy="37" r="3.500" fill="#2B211C"/><circle cx="63" cy="37" r="3.500" fill="#2B211C"/><path d="M41 53q9 8 18 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
 "wash": '<path d="M10 12h30q10 0 10 10v6H40v-4H10Z" fill="#8FA3B5"/><path d="M45 32v10" stroke="#3B9BD9" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 5"/><path d="M18 60q4-16 24-14l20 2q6 2 2 7l-14 1q16 4 26-6 6-3 8 2-10 16-30 16H24Z" fill="#8A5A3B"/><g fill="#CFE6F7" stroke="#3B9BD9" stroke-width="1.500"><circle cx="66" cy="34" r="6"/><circle cx="78" cy="24" r="4"/><circle cx="60" cy="20" r="3.500"/></g>',
 "sharp": '<path d="M20 60 L58 22 L68 32 L30 70 L16 70Z" fill="#F6B73C"/><path d="M58 22l6-6 10 10-6 6Z" fill="#C2255C"/><path d="M16 70l4-10 10 10Z" fill="#2B211C"/><circle cx="50" cy="36" r="31" fill="none" stroke="#C92A2A" stroke-width="6"/><path d="M28 14L72 58" stroke="#C92A2A" stroke-width="6"/>'}
HABIT = (("sun", "#FFF3D6", ("Play outside in daylight every day, about 2 hours", "रोज़ लगभग 2 घंटे दिन की रोशनी में बाहर खेलें", "રોજ આશરે 2 કલાક દિવસના પ્રકાશમાં બહાર રમો")),
         ("book", "#FBE7EF", ("Keep the book as far as your elbow", "किताब कोहनी जितनी दूर रखें", "પુસ્તક કોણી જેટલું દૂર રાખો")),
         ("far", "#E4F2E8", ("Every 20 minutes, look far away and rest your eyes", "हर 20 मिनट में दूर देखें और आँखों को आराम दें", "દર 20 મિનિટે દૂર જુઓ અને આંખોને આરામ આપો")),
         ("glasses", "#E6ECFA", ("Wear your glasses. They make you a super reader", "अपना चश्मा पहनें। इससे आप पढ़ने में सुपरस्टार बनेंगे", "તમારાં ચશ્માં પહેરો. તેનાથી તમે વાંચવામાં સુપરસ્ટાર બનશો")),
         ("wash", "#E3F1FA", ("Wash your hands. Do not rub your eyes", "हाथ धोएँ। आँखें न मलें", "હાથ ધોવો. આંખો ન ચોળો")),
         ("sharp", "#FBE9E4", ("Keep pencils, sticks, stones and crackers away from eyes", "पेंसिल, डंडी, पत्थर और पटाखे आँखों से दूर रखें", "પેન્સિલ, લાકડી, પથ્થર અને ફટાકડા આંખોથી દૂર રાખો")))
def poster():
    b = "".join('<div class="xp-h" style="background:%s"><b>%d</b><svg viewBox="0 0 100 70" aria-hidden="true">%s</svg><p>%s</p></div>' % (c, i, ART[k], T(t)) for i, (k, c, t) in enumerate(HABIT, 1))
    p = '<div class="xp-poster" id="poster"><div class="xp-ph">%s</div><div class="xp-pg">%s</div><div class="xp-pf"><p>%s</p><p>%s</p></div><p class="xp-pm">%s</p></div>' % (
        T(("My Eyes, My Friends", "मेरी आँखें, मेरी दोस्त", "મારી આંખો, મારી મિત્ર")), b, T(("Can't see the board? Eyes hurt? Something in your eye?", "बोर्ड नहीं दिखता? आँख दुखती है? आँख में कुछ गया है?", "બોર્ડ દેખાતું નથી? આંખ દુખે છે? આંખમાં કંઈ ગયું છે?")),
        T(("Tell your teacher or your parents today.", "आज ही शिक्षक या माता-पिता को बताएँ।", "આજે જ શિક્ષક કે માતા-પિતાને કહો.")), T(MADE))
    return '<p class="xp-acts">%s</p><div class="xp-posterwrap">%s</div>' % (pbtn("poster", ("Print the poster", "पोस्टर छापें", "પોસ્ટર છાપો"), "0"), p)
F = lambda k, w=22: '<span class="xp-f" data-f="%s" data-blank="%d">%s</span>' % (k, w, "_" * w)
def letter():
    fields = (("school", ("School name", "स्कूल का नाम", "શાળાનું નામ"), "text"), ("class", ("Class", "कक्षा", "ધોરણ"), "text"), ("date", ("Date of the eye check", "जाँच की तारीख", "તપાસની તારીખ"), "text"), ("teacher", ("Teacher's name", "शिक्षक का नाम", "શિક્ષકનું નામ"), "text"), ("child", ("Child's name (second letter)", "बच्चे का नाम (दूसरा पत्र)", "બાળકનું નામ (બીજો પત્ર)"), "text"))
    form = '<div class="xp-form">%s</div><p class="xp-small">%s</p>' % ("".join('<label for="lf-%s">%s<input id="lf-%s" type="%s" data-field="%s" autocomplete="off" maxlength="80"></label>' % (k, T(t), k, ty, k) for k, t, ty in fields),
        T(("What you type stays on this page. It is not sent or saved anywhere.", "जो आप लिखते हैं वह इसी पेज पर रहता है। कहीं भेजा या सहेजा नहीं जाता।", "તમે જે લખો છો તે આ પેજ પર જ રહે છે. ક્યાંય મોકલાતું કે સચવાતું નથી.")))
    def P(t):  # {school} etc. become fields
        return "".join('<p class="l-%s" lang="%s">%s</p>' % (l, l, re.sub(r"\{(\w+)(?::(\d+))?\}", lambda m: F(m.group(1), int(m.group(2) or 22)), e(x))) for l, x in zip(L, t))
    top = '<p class="xp-lh">%s</p>' % F("school", 40)
    sign = '<p class="xp-sign">_______________________<br>%s<br>%s</p>' % (T(("Class teacher", "कक्षा शिक्षक", "વર્ગશિક્ષક")), F("teacher", 24))
    dear = ("Dear parents,", "आदरणीय माता-पिता,", "આદરણીય માતા-પિતા,")
    A = (("Our school will check the eyesight of the children of class {class:8} on {date:14}.", "हमारा स्कूल {date:14} को कक्षा {class:8} के बच्चों की नज़र की जाँच करेगा।", "અમારી શાળા {date:14} ના રોજ ધોરણ {class:8} નાં બાળકોની નજરની તપાસ કરશે."),
         ("A teacher will ask your child to point to the direction of a letter from 6 metres, one eye at a time. It takes about two minutes. Nothing touches the eye, and no drops or medicines are used.", "शिक्षक आपके बच्चे से 6 मीटर दूर से, एक-एक आँख से, एक अक्षर की दिशा बताने को कहेंगे। इसमें लगभग दो मिनट लगते हैं। आँख को कुछ छूता नहीं, और कोई दवा नहीं डाली जाती।", "શિક્ષક તમારા બાળકને 6 મીટર દૂરથી, એક એક આંખે, એક અક્ષરની દિશા બતાવવા કહેશે. તેમાં આશરે બે મિનિટ લાગે છે. આંખને કંઈ અડતું નથી, અને કોઈ દવા નાખવામાં આવતી નથી."),
         ("If your child has glasses, please send them that day. If your child is already under an eye doctor, or if you do not want this check, please write to us.", "बच्चे का चश्मा हो तो उस दिन ज़रूर भेजें। बच्चा पहले से किसी आँख के डॉक्टर को दिखाता हो, या आप यह जाँच न चाहते हों, तो हमें लिखकर बताएँ।", "બાળકનાં ચશ્માં હોય તો તે દિવસે જરૂર મોકલો. બાળક પહેલેથી કોઈ આંખના ડૉક્ટરને બતાવતું હોય, કે તમે આ તપાસ ન ઇચ્છતા હો, તો અમને લખીને જણાવો."),
         ("We will write to you privately if your child needs to see an eye doctor. This is a simple check and does not replace a full eye examination.", "बच्चे को आँख के डॉक्टर को दिखाने की ज़रूरत होगी तो हम आपको अलग से लिखेंगे। यह एक साधारण जाँच है और आँखों की पूरी जाँच की जगह नहीं लेती।", "બાળકને આંખના ડૉક્ટરને બતાવવાની જરૂર હશે તો અમે તમને ખાનગીમાં લખીશું. આ એક સાદી તપાસ છે અને આંખની પૂરી તપાસની જગ્યા લેતી નથી."),)
    B = (("At school we checked the eyesight of {child:26}, class {class:8}, on {date:14}.", "हमने {date:14} को स्कूल में {child:26}, कक्षा {class:8}, की नज़र की जाँच की।", "અમે {date:14} ના રોજ શાળામાં {child:26}, ધોરણ {class:8}, ની નજરની તપાસ કરી."),
         ("We advise an examination by an eye doctor, because of:", "हम आँख के डॉक्टर से जाँच की सलाह देते हैं, क्योंकि:", "અમે આંખના ડૉક્ટર પાસે તપાસની સલાહ આપીએ છીએ, કારણ કે:"))
    why = (("The right eye could not read the chart well", "दाईं आँख चार्ट ठीक से नहीं पढ़ सकी", "જમણી આંખ ચાર્ટ બરાબર વાંચી ન શકી"), ("The left eye could not read the chart well", "बाईं आँख चार्ट ठीक से नहीं पढ़ सकी", "ડાબી આંખ ચાર્ટ બરાબર વાંચી ન શકી"), ("A sign noticed in class: ______________________________", "कक्षा में दिखा संकेत: ______________________________", "વર્ગમાં દેખાયેલો સંકેત: ______________________________"))
    B2 = (("Please do not worry. Many children only need glasses. Some eye problems, such as lazy eye, respond best when they are treated early, so please go within the next two weeks. If the teacher has marked it urgent, go within a few days.", "कृपया चिंता न करें। बहुत से बच्चों को केवल चश्मे की ज़रूरत होती है। आँख की कुछ समस्याएँ, जैसे कमज़ोर आँख (लेज़ी आई), जल्दी इलाज से सबसे अच्छी ठीक होती हैं, इसलिए अगले दो सप्ताह में दिखाएँ। शिक्षक ने 'जल्दी' लिखा हो तो कुछ ही दिनों में दिखाएँ।", "કૃપા કરી ચિંતા ન કરો. ઘણાં બાળકોને ફક્ત ચશ્માંની જરૂર હોય છે. આંખની કેટલીક તકલીફ, જેમ કે નબળી આંખ (લેઝી આઇ), વહેલી સારવારથી સૌથી સારી સુધરે છે, એટલે આવતા બે અઠવાડિયાંમાં બતાવો. શિક્ષકે 'જલદી' લખ્યું હોય તો થોડા જ દિવસમાં બતાવો."),
          ("You may go to any eye doctor or government hospital. Take this letter and any old glasses with you.", "आप किसी भी आँख के डॉक्टर या सरकारी अस्पताल में जा सकते हैं। यह पत्र और पुराना चश्मा साथ ले जाएँ।", "તમે કોઈ પણ આંખના ડૉક્ટર કે સરકારી હૉસ્પિટલમાં જઈ શકો છો. આ પત્ર અને જૂનાં ચશ્માં સાથે લઈ જાઓ."))
    urgent = '<p class="xp-tick">%s</p>' % T(("Urgent", "जल्दी दिखाएँ", "જલદી બતાવો"))
    slip = '<div class="xp-slip"><p><b>%s</b></p>%s<ul class="xp-ticks">%s</ul><p class="xp-line">%s ____________________ %s ______________</p></div>' % (
        T(("Reply slip: please return to the class teacher", "जवाब की पर्ची: कृपया कक्षा शिक्षक को लौटाएँ", "જવાબની ચિઠ્ઠી: કૃપા કરી વર્ગશિક્ષકને પાછી આપો")), P(("Child: {child:26} Class: {class:8}", "बच्चा: {child:26} कक्षा: {class:8}", "બાળક: {child:26} ધોરણ: {class:8}")),
        "".join("<li>%s</li>" % T(x) for x in (("We saw an eye doctor on ______________", "हमने ______________ को आँख के डॉक्टर को दिखाया", "અમે ______________ ના રોજ આંખના ડૉક્ટરને બતાવ્યું"), ("Glasses were advised", "चश्मा लिखा गया है", "ચશ્માં લખી આપ્યાં છે"), ("Other treatment, or seat in front: ______________________", "दूसरा इलाज, या आगे बैठाएँ: ______________________", "બીજી સારવાર, કે આગળ બેસાડો: ______________________"))),
        T(("Parent's signature", "माता-पिता के हस्ताक्षर", "માતા-પિતાની સહી")), T(("Date", "तारीख", "તારીખ")))
    a = '<div class="xp-sheet xp-letter" id="letter-a">%s<p class="xp-c"><b>%s</b></p>%s%s%s</div>' % (top, T(("Eye check at school", "स्कूल में आँखों की जाँच", "શાળામાં આંખની તપાસ")), T(dear, "p"), "".join(P(x) for x in A), sign)
    b = '<div class="xp-sheet xp-letter" id="letter-b">%s<p class="xp-c"><b>%s</b></p>%s%s<ul class="xp-ticks">%s</ul>%s%s%s%s</div>' % (top, T(("Please take your child to an eye doctor", "कृपया बच्चे को आँख के डॉक्टर को दिखाएँ", "કૃપા કરી બાળકને આંખના ડૉક્ટરને બતાવો")), T(dear, "p"), "".join(P(x) for x in B), "".join("<li>%s</li>" % T(x) for x in why), urgent, "".join(P(x) for x in B2), sign, slip)
    h2 = lambda t: "<h2>%s</h2>" % T(t)
    return form + h2(("Letter 1: before the eye check", "पत्र 1: जाँच से पहले", "પત્ર 1: તપાસ પહેલાં")) + '<div class="xp-sheetwrap">%s</div><p class="xp-acts">%s</p>' % (a, pbtn("letter-a", ("Print letter 1", "पत्र 1 छापें", "પત્ર 1 છાપો"))) + h2(("Letter 2: for a child who needs an eye doctor", "पत्र 2: जिस बच्चे को डॉक्टर की ज़रूरत है", "પત્ર 2: જે બાળકને ડૉક્ટરની જરૂર છે")) + '<div class="xp-sheetwrap">%s</div><p class="xp-acts">%s</p>' % (b, pbtn("letter-b", ("Print letter 2", "पत्र 2 छापें", "પત્ર 2 છાપો")))
def reader():
    ST = []; cur = None
    for line in src("stories.txt").split("\n"):
        if line.startswith("@s "): cur = [tri(line[3:]), []]; ST.append(cur)
        elif line.strip(): cur[1].append(tri(line, "story"))
    opts = "".join('<button type="button" data-story="%d" aria-pressed="%s">%s</button>' % (i, "true" if i == 0 else "false", T(s[0])) for i, s in enumerate(ST))
    tx = "".join('<article data-st="%d"%s><h2>%s</h2>%s</article>' % (i, "" if i == 0 else " hidden", T(s[0]), "".join(T(p, "p") for p in s[1])) for i, s in enumerate(ST))
    own = '<button type="button" data-story="own" aria-pressed="false">%s</button>' % T(("My own text", "मेरा अपना पाठ", "મારું પોતાનું લખાણ"))
    c = lambda k, t, extra="": '<button type="button" class="xp-btn" data-rd="%s"%s>%s</button>' % (k, extra, t)
    return ('<div class="xp-stories" role="group">%s%s</div><div class="xp-rdbar">%s%s<span class="xp-sw" role="group">%s</span>%s%s</div><p class="xp-msg" role="status" id="rd-msg"></p>'
            '<div class="xp-own" hidden><label for="rd-own">%s</label><textarea id="rd-own" rows="5"></textarea></div><div class="xp-reader" id="reader" data-theme="cream">%s<article data-st="own" hidden></article></div>') % (
        opts, own, c("less", "<b>A−</b> " + T(("Smaller", "छोटा", "નાનું"))), c("more", "<b>A+</b> " + T(("Larger", "बड़ा", "મોટું"))),
        "".join('<button type="button" data-theme="%s" class="xp-th-%s" aria-pressed="%s">%s</button>' % (k, k, "true" if k == "cream" else "false", T(t)) for k, t in (("cream", ("Cream", "क्रीम", "ક્રીમ")), ("dark", ("Yellow on black", "काले पर पीला", "કાળા પર પીળું")), ("white", ("Black on white", "सफ़ेद पर काला", "સફેદ પર કાળું")))),
        '<button type="button" class="xp-btn" data-rd="speak"><span class="fa-solid fa-volume-high" aria-hidden="true"></span> <span class="on">%s</span><span class="off">%s</span></button>' % (T(("Read aloud", "पढ़कर सुनाएँ", "વાંચી સંભળાવો")), T(("Stop", "रोकें", "રોકો"))), pbtn("reader"),
        T(("Paste or type your text here", "अपना पाठ यहाँ चिपकाएँ या लिखें", "તમારું લખાણ અહીં પેસ્ટ કરો કે લખો")), tx)
PHONES = (("112", ("Any emergency", "कोई भी आपात स्थिति", "કોઈ પણ ઇમરજન્સી")), ("108", ("Ambulance", "एम्बुलेंस", "ઍમ્બ્યુલન્સ")), ("14567", ("Elderline, the national helpline for senior citizens", "एल्डरलाइन, वरिष्ठ नागरिकों की राष्ट्रीय हेल्पलाइन", "એલ્ડરલાઇન, વરિષ્ઠ નાગરિકોની રાષ્ટ્રીય હેલ્પલાઇન")), ("1930", ("Money lost to phone or online fraud", "फ़ोन या ऑनलाइन ठगी में पैसा जाने पर", "ફોન કે ઑનલાઇન છેતરપિંડીમાં પૈસા જાય ત્યારે")))
def phones(): return '<ul class="xp-phones">%s</ul>' % "".join('<li><a href="tel:%s">%s</a><span>%s</span></li>' % (n, n, T(t)) for n, t in PHONES)
PROG = '<div class="xp-prog" data-progress><p role="status"></p><div class="xp-pbar" aria-hidden="true"><i></i></div></div>'
ASK = '<p class="xp-acts">%s</p>' % "".join('<a class="xp-btn xp-wa l-%s" lang="%s" target="_blank" rel="noopener" href="https://api.whatsapp.com/send?phone=917016912180&amp;text=%s"><span class="fa-brands fa-whatsapp" aria-hidden="true"></span> %s</a>' % (l, l, "I%20am%20a%20teacher%20and%20have%20a%20question%20about%20the%20School%20Eye%20Kit.", x) for l, x in zip(L, ("Ask the clinic on WhatsApp", "WhatsApp पर क्लिनिक से पूछें", "WhatsApp પર ક્લિનિકને પૂછો")))
def widget(v, p):
    if v == "cards elders": return today4() + doors()
    if v == "progress day": return PROG.replace("data-progress", 'data-progress="day"')
    if v == "print day": v = "print"
    if v == "cards school": return cards(SCH[1:])
    if v == "print": return '<p class="xp-acts">%s%s<button type="button" class="xp-btn xp-ghost" data-clear>%s</button></p>' % (pbtn("page-list", ("Print this checklist", "यह सूची छापें", "આ યાદી છાપો")), SHARE, T(("Clear all ticks", "सब टिक हटाएँ", "બધા ટિક કાઢી નાખો")))
    return {"phones": phones, "progress": lambda: PROG, "echart": echart, "record": record, "firstaid": firstaid, "poster": poster, "letter": letter, "reader": reader, "askschool": lambda: ASK, "exercises": exercises, "games2": lambda: '<div id="games2" class="xp-games"></div>', "talk": lambda: '<div id="talk"></div>', "games": lambda: '<div id="games" class="xp-games"></div>'}[v]()

def build(p):
    up = ELDERS if p["sec"] == "elders" else SCHOOL
    if p["slug"] + ".html" == up: up = EXPLORE
    b = [T(p["lead"], "p", "lead")]; B = p["b"]; i = n = 0; ticks = any(k == "[" for k, v in B); opened = False
    has_print = any(x in B for x in (("w", "print"), ("w", "print day")))
    if has_print: b.append('<div id="page-list">'); opened = True
    while i < len(B):
        k, v = B[i]; j = i
        while j < len(B) and B[j][0] == k: j += 1
        if k in ".1": b.append("<%s>%s</%s>" % ("ul" if k == "." else "ol", "".join("<li>%s</li>" % T(x[1]) for x in B[i:j]), "ul" if k == "." else "ol")); i = j; continue
        if k == "[":
            o = ""
            for x in B[i:j]: n += 1; o += '<li><label><input type="checkbox" data-tick="%d"><span>%s</span></label></li>' % (n, T(x[1]))
            b.append('<ul class="xp-check">%s</ul>' % o); i = j; continue
        if k == "w":
            if v.startswith("print") and opened: b.append('<p class="xp-made xp-only">%s</p></div>' % T(MADE)); opened = False
            b.append(widget(v, p))
        else: b.append({"#": lambda: "<h2>%s</h2>" % T(v), "=": lambda: T(v, "p"), "!": lambda: '<div class="xp-warn" role="note">%s</div>' % T(v, "p"), ">": lambda: '<div class="xp-tip">%s</div>' % T(v, "p")}[k]())
        i += 1
    if p["more"]: b.append('<h2>%s</h2><ul class="xp-more">%s</ul>' % (T(("Also useful", "यह भी काम आएगा", "આ પણ કામ લાગશે")), "".join("<li>%s</li>" % link(h, t) for h, t in p["more"])))
    if p["src"]: b.append('<p class="xp-small">%s: %s</p>' % (T(("Sources", "स्रोत", "સ્રોત")), "; ".join('<a href="%s" target="_blank" rel="noopener">%s</a>' % (q(u), e(t)) for t, u in p["src"])))
    if not has_print: b.append('<p class="xp-acts">%s</p>' % SHARE)
    sib = ELD if p["sec"] == "elders" else SCH; k = sib.index(p)
    if k and p["sec"] == "elders": sib = [BY[x] for x in INGROUP[p["slug"]][3]]
    if k: b.append('<nav class="xp-sib" aria-label="In this section">%s</nav>' % "".join('<a href="%s.html"%s>%s</a>' % (x["slug"], ' aria-current="page"' if x is p else "", T(x["name"])) for x in sib))
    b.append('<p class="xp-small xp-care">%s</p>' % T(("From the clinic of Dr Dhaval Patel, MD Ophthalmology (AIIMS, New Delhi). This is general information, which does not replace an examination.", "डॉ. धवल पटेल, MD नेत्र विज्ञान (AIIMS, नई दिल्ली) के क्लिनिक की ओर से। यह सामान्य जानकारी है और जाँच की जगह नहीं लेती।", "ડૉ. ધવલ પટેલ, MD નેત્ર વિજ્ઞાન (AIIMS, નવી દિલ્હી)ના ક્લિનિક તરફથી. આ સામાન્ય માહિતી છે અને તપાસની જગ્યા લેતી નથી.")))
    first = {"elders": ("Open the pages", "पेज देखें", "પેજ જુઓ"), "school": ("See the kit", "किट देखें", "કિટ જુઓ")}[p["sec"]] if not k else ("Start", "शुरू करें", "શરૂ કરો")
    acts = btn("#start", first) + (btn(up, NAMES[up], "ghost") if k else btn("contactus.html", ("Clinic timings", "क्लिनिक का समय", "ક્લિનિકનો સમય"), "ghost"))
    shell(p["slug"] + ".html", p["title"], p["desc"], p["name"], p["sub"], acts, '<div id="start"></div>' + "\n".join(b), p["sec"], up)

GROUPS = (
  (("Come to the clinic", "क्लिनिक आना है", "ક્લિનિક આવવું છે"), (("contactus.html", ("Timings, map and phone", "समय, नक्शा और फ़ोन", "સમય, નકશો અને ફોન")), ("eyedepartment.html", ("Eye department", "नेत्र विभाग", "આંખ વિભાગ")), ("dentaldepartment.html", ("Dental department", "दंत विभाग", "દાંત વિભાગ")), ("cashless-facilities.html", ("Cashless and insurance", "कैशलेस और बीमा", "કેશલેસ અને વીમો")), ("your-visit-eye.html", ("What happens at an eye visit", "आँख की जाँच में क्या होता है", "આંખની તપાસમાં શું થાય છે")), ("international-patients.html", ("Patients from abroad", "विदेश से आने वाले मरीज़", "વિદેશથી આવતા દર્દીઓ")))),
  (("Understand an eye or dental problem", "आँख या दाँत की समस्या समझनी है", "આંખ કે દાંતની તકલીફ સમજવી છે"), (("@symptom", ("Eye symptom checker", "आँख के लक्षण जाँचें", "આંખનાં લક્ષણ તપાસો")), ("@cataract", ("Cataract", "मोतियाबिंद", "મોતિયો")), ("@plan", ("My Surgery Plan", "मेरा सर्जरी प्लान", "મારો સર્જરી પ્લાન")), ("@drops", ("How to put in eye drops", "आँख में दवा कैसे डालें", "આંખમાં ટીપાં કેવી રીતે નાખવાં")), ("patient-leaflets.html", ("All patient leaflets", "सब पत्रक", "બધી પત્રિકાઓ")), ("dentalinformation.html", ("Dental information", "दाँतों की जानकारी", "દાંતની માહિતી")), ("netragyan.html", ("Eye care in Gujarati", "गुजराती में नेत्र-ज्ञान", "નેત્ર-જ્ઞાન")))),
  (("Something for the family", "परिवार के लिए कुछ", "પરિવાર માટે કંઈક"), ((TODAY, NAMES[TODAY]), ("bright-kids-corner.html", ("Bright Kids Corner", "Bright Kids Corner", "Bright Kids Corner")), ("kids-learning-plan.html", ("Learning plan for each age", "हर उम्र की सीखने की योजना", "દરેક ઉંમરની શીખવાની યોજના")), ("brain-games-for-kids.html", ("Brain games", "दिमागी खेल", "મગજની રમતો")), ("sanatan-bhagavad-gita.html", ("Bhagavad Gita, 18 chapters", "भगवद्गीता, 18 अध्याय", "ભગવદ્ ગીતા, 18 અધ્યાય")), ("sanatan-daily-shlokas-mantras.html", ("Daily shlokas", "दैनिक श्लोक", "દૈનિક શ્લોક")), ("sanatan-festivals-vrats.html", ("Festivals and vrats", "त्योहार और व्रत", "તહેવાર અને વ્રત")))),
  (("Help for parents and grandparents", "माता-पिता और दादा-दादी की मदद", "માતા-પિતા અને દાદા-દાદીની મદદ"), (("elders-corner.html", ("All of Elders' Corner", "बुज़ुर्गों का पूरा कॉर्नर", "વડીલોનો આખો કોર્નર")),) + tuple((x + ".html", BY[x]["name"]) for x in ("gentle-exercises-older-people", "word-number-games-older-people", "preventing-falls-older-people", "eye-drops-safety-older-people", "phone-fraud-safety-older-people", "caring-for-parents-family-checklist")) + (("@caring", ("Caring for a parent after eye surgery", "ऑपरेशन के बाद माता-पिता की देखभाल", "ઓપરેશન પછી માતા-પિતાની સંભાળ")),)),
  (("For a school or classroom", "स्कूल या कक्षा के लिए", "શાળા કે વર્ગ માટે"), tuple((p["slug"] + ".html", p["name"]) for p in SCH[1:]) + (("child-eye-test-age-guide.html", ("Eye tests by age", "उम्र के अनुसार आँख की जाँच", "ઉંમર પ્રમાણે આંખની તપાસ")),)),
  (("I am a doctor or a student", "मैं डॉक्टर या विद्यार्थी हूँ", "હું ડૉક્ટર કે વિદ્યાર્થી છું"), (("start-here.html", ("Start here", "यहाँ से शुरू करें", "અહીંથી શરૂ કરો")), ("mock-tests.html", ("Mock tests", "मॉक टेस्ट", "મોક ટેસ્ટ")), ("eye-simulators.html", ("Simulators", "सिम्युलेटर", "સિમ્યુલેટર")), ("revise-ophthalmology.html", ("Revise ophthalmology", "रिवीज़न सूची", "રિવિઝન યાદી")), ("clinical-protocols.html", ("Clinical protocols", "क्लिनिकल प्रोटोकॉल", "ક્લિનિકલ પ્રોટોકોલ")), ("medical-students.html", ("For MBBS students", "MBBS विद्यार्थियों के लिए", "MBBS વિદ્યાર્થીઓ માટે")))))
def explore():
    b = [T(("Everything on this website, on one page. Tap a box, or go straight to the page you need from the lists below.", "इस वेबसाइट का सब कुछ एक पेज पर। किसी बॉक्स पर टैप करें, या नीचे की सूची से सीधे अपने काम का पेज खोलें।", "આ વેબસાઇટનું બધું એક પેજ પર. કોઈ બૉક્સ પર ટેપ કરો, કે નીચેની યાદીમાંથી સીધું તમારા કામનું પેજ ખોલો."), "p", "lead"),
         '<div id="start"></div>' + tiles(h="h2"),
         '<p class="xp-acts"><button type="button" class="xp-btn" data-search><span class="fa-solid fa-magnifying-glass" aria-hidden="true"></span> %s</button></p>' % T(("Search the whole website", "पूरी वेबसाइट में खोजें", "આખી વેબસાઇટમાં શોધો")),
         "<h2>%s</h2>" % T(("Today", "आज", "આજે")) + '<div data-today="mini"></div>',
         "<h2>%s</h2>" % T(("What are you looking for?", "आप क्या ढूँढ रहे हैं?", "તમે શું શોધો છો?")) + '<div class="xp-groups">%s</div>' % "".join("<section><h3>%s</h3><ul>%s</ul></section>" % (T(t), "".join("<li>%s</li>" % link(h, n) for h, n in ls)) for t, ls in GROUPS)]
    shell(EXPLORE, "Explore Sadbhaav: Clinic, Family, Learning and School", "Everything on the Sadbhaav website on one page: clinic, patient guides, elders, children, daily puzzle, Sanatan Gyan, school kit and RPC Rounds.", NAMES[EXPLORE],
          ("Clinic, health guides, family, learning and school", "क्लिनिक, स्वास्थ्य, परिवार, सीखना और स्कूल", "ક્લિનિક, આરોગ્ય, પરિવાર, શીખવું અને શાળા"),
          "".join('<a class="cr-btn cr-btn-primary l-%s" lang="%s" href="https://api.whatsapp.com/send?phone=917016912180&amp;text=Hi%%2C%%20I%%27d%%20like%%20to%%20book%%20an%%20appointment." target="_blank" rel="noopener">%s</a>' % (l, l, x) for l, x in zip(L, ("Book on WhatsApp", "WhatsApp पर बुक करें", "WhatsApp પર બુક કરો"))) + '<a class="cr-btn cr-btn-ghost" href="tel:+917016912180">+91 70169 12180</a>', "\n".join(b), "explore", None, "CollectionPage")
def today():
    b = [T(("A new puzzle, a new verse and a new Sanskrit word every morning. Try the puzzle together before you open the answer.", "हर सुबह एक नई पहेली, एक नया श्लोक और संस्कृत का एक नया शब्द। उत्तर खोलने से पहले पहेली साथ मिलकर सोचें।", "રોજ સવારે એક નવો કોયડો, એક નવો શ્લોક અને સંસ્કૃતનો એક નવો શબ્દ. જવાબ ખોલતા પહેલાં સાથે મળીને વિચારો."), "p", "lead"),
         '<div id="start"></div><div data-today="full"></div><noscript><p>This page needs JavaScript to choose the card for the day.</p></noscript>',
         "<h2>%s</h2><ul>%s</ul>" % (T(("Make it a family habit", "इसे परिवार की आदत बनाएँ", "તેને પરિવારની આદત બનાવો")), "".join("<li>%s</li>" % T(x) for x in (
            ("Ask the puzzle at breakfast and give the answer at dinner.", "पहेली सुबह नाश्ते पर पूछें और उत्तर रात के खाने पर दें।", "કોયડો સવારે નાસ્તામાં પૂછો અને જવાબ રાત્રે જમતી વખતે આપો."),
            ("Let the youngest child explain the answer in their own words.", "सबसे छोटे बच्चे को उत्तर अपने शब्दों में समझाने दें।", "સૌથી નાના બાળકને જવાબ પોતાના શબ્દોમાં સમજાવવા દો."),
            ("Read the verse slowly once, then talk about one small thing it asks us to do.", "श्लोक एक बार धीरे पढ़ें, फिर सोचें कि वह हमसे कौन-सा एक छोटा काम चाहता है।", "શ્લોક એક વાર ધીમેથી વાંચો, પછી વિચારો કે તે આપણી પાસે કયું એક નાનું કામ માગે છે.")))),
         '<h2>%s</h2><ul class="xp-more">%s</ul>' % (T(("More like this", "ऐसा और", "આવું બીજું")), "".join("<li>%s</li>" % link(h, t) for h, t in (("brain-games-for-kids.html", ("Brain games for children", "बच्चों के दिमागी खेल (अंग्रेज़ी में)", "બાળકો માટે મગજની રમતો (અંગ્રેજીમાં)")), ("learn-sanskrit.html", ("Learn Sanskrit, step by step", "संस्कृत सीखें, क़दम-दर-क़दम", "સંસ્કૃત શીખો, પગલે પગલે")), ("sanatan-daily-shlokas-mantras.html", ("Daily shlokas and mantras", "दैनिक श्लोक और मंत्र", "દૈનિક શ્લોક અને મંત્ર")), ("memory-games-older-people.html", BY["memory-games-older-people"]["name"])))),
         '<p class="xp-small xp-care">%s</p>' % T(("Everyone is welcome here, whatever they believe. If you see a mistake, please write to sadbhaavclinic@gmail.com.", "यहाँ सबका स्वागत है, चाहे उनकी आस्था कुछ भी हो। कोई भूल दिखे तो sadbhaavclinic@gmail.com पर लिखें।", "અહીં સૌનું સ્વાગત છે, તેમની આસ્થા ગમે તે હોય. કોઈ ભૂલ દેખાય તો sadbhaavclinic@gmail.com પર લખો."))]
    shell(TODAY, "Today's Puzzle and Shloka for the Family", "One puzzle, one shloka or doha with its meaning, and one Sanskrit word, new every day, to share on WhatsApp. English, Hindi and Gujarati.", NAMES[TODAY],
          ("New every morning, for all ages", "हर सुबह नया, हर उम्र के लिए", "રોજ સવારે નવું, દરેક ઉંમર માટે"), btn("#start", ("See today's card", "आज का कार्ड देखें", "આજનું કાર્ડ જુઓ")) + btn(EXPLORE, NAMES[EXPLORE], "ghost"), "\n".join(b), "today", EXPLORE)
    wr("js/today-data.js", "/* Built by _dev/tools/build_explore.py from _dev/work/explore. Do not edit here. */\nwindow.TODAY=" + json.dumps(
        {"p": [[a, b] for a, b in PZ], "s": [[t, gujarati(t) if t != gujarati(t) else t, m, s, u] for t, m, s, u in SH], "w": SW}, ensure_ascii=False, separators=(",", ":")) + ";\n")

if not LINKS_ONLY:
    explore(); today()
    eldata()
    for p in PAGES: build(p)

# ---------- menu lines on every clinic page ----------
item = lambda u, n: '<a class="dropdown-item" href="%s">%s</a>' % (u, n)
FIRST = item(EXPLORE, "Explore Everything"); REST = [item(TODAY, "Today's Puzzle and Shloka"), item(ELDERS, "Elders' Corner"), item(SCHOOL, "School Eye Kit")] + [item(u, e(n)) for u, n in EXTRA]
nmenu = 0; missing = []
for f in sorted(os.listdir(SITE)):
    if not f.endswith(".html"): continue
    t = o = rd(f)
    if not re.search(r'<body class="theme-clinic[^"]*"', t): continue
    bk = re.search(r'([ \t]*)<a class="dropdown-item" href="bright-kids-corner[^"]*">', t)
    if not bk:
        if "dropdown-menu" in t: missing.append(f)
        continue
    ind = bk.group(1)
    for x in [FIRST] + REST: t = re.sub(r"[ \t]*" + re.escape(x) + r"\n", "", t)
    bk = re.search(r'[ \t]*<a class="dropdown-item" href="bright-kids-corner[^"]*">[^\n]*\n([ \t]*<a class="dropdown-item" href="sanatan-dharma-knowledge\.html">[^\n]*\n)?([ \t]*<a class="dropdown-item" href="learn-sanskrit\.html">[^\n]*\n)?', t)
    t = t[:bk.start()] + ind + FIRST + "\n" + bk.group(0) + "".join(ind + x + "\n" for x in REST) + t[bk.end():]
    nmenu += 1
    if t != o: wr(f, t)

# ---------- tiles on the two home pages, after the doctors ----------
CSS = '<link rel="stylesheet" href="css/explore.css?v=%s">' % VER
for f, i, sub, h, more in (("index.html", 0, "More from Sadbhaav", "For patients, families and learners", "See everything on one page"), ("index-gujarati.html", 2, "સદ્ભાવ તરફથી વધુ", "દર્દીઓ, પરિવાર અને શીખનારાઓ માટે", "બધું એક પેજ પર જુઓ")):
    t = rd(f); t = re.sub(r"<!-- xp:tiles -->.*?<!-- /xp:tiles -->\n", "", t, flags=re.S); t = re.sub(r'\s*<link rel="stylesheet" href="css/explore\.css[^>]*>', "", t)
    k = re.search(r'<link rel="stylesheet" href="css/home-polish\.css[^>]*>', t); t = t[:k.end()] + "\n    " + CSS + t[k.end():]
    d = t.index("images/dhara.jpg"); z = t.index("</section>", d) + len("</section>\n")
    sec = ('<!-- xp:tiles --><section class="ftco-section xp-home"><div class="container"><div class="row justify-content-center pb-4"><div class="col-md-8 heading-section text-center"><span class="subheading">%s</span><h2>%s</h2></div></div>\n%s\n'
           '<p class="text-center mt-4 mb-0"><a class="xp-all" href="%s">%s</a></p></div></section><!-- /xp:tiles -->\n') % (sub, h, tiles(i), EXPLORE + ("?lang=gu" if i else ""), more)
    wr(f, t[:z] + sec + t[z:])

# ---------- cards on Patients' Zone, and one line on related pages ----------
t = rd("patientzone.html"); k = '<a class="intl-card" href="bright-kids-corner.html">'; assert k in t
for u, n, d in ((ELDERS, "Elders&#x27; Corner", "Preventing falls, safe eye drops, large print and memory games, in English, Hindi and Gujarati"), (SCHOOL, "School Eye Kit", "Teacher&#x27;s checklist, classroom poster and letters to parents"), (TODAY, "Today&#x27;s Puzzle and Shloka", "One of each every day, to share with the family")):
    if 'class="intl-card" href="%s"' % u not in t: t = t.replace(k, '<a class="intl-card" href="%s"><strong>%s</strong><span>%s</span></a>\n          ' % (u, n, d) + k, 1)
wr("patientzone.html", t)
EP = {"en": "<strong>For older people and families:</strong> <a href=\"%s\">Elders' Corner</a> has pages on preventing falls, safe eye drops, large-print reading and memory games." % ELDERS,
      "hi": '<strong>बुज़ुर्गों और परिवार के लिए:</strong> <a href="%s?lang=hi">बुज़ुर्गों का कॉर्नर</a>: गिरने से बचाव, आँख की दवा, बड़े अक्षर और याददाश्त के खेल।' % ELDERS,
      "gu": '<strong>વડીલો અને પરિવાર માટે:</strong> <a href="%s?lang=gu">વડીલોનો કોર્નર</a>: પડી જવાથી બચાવ, આંખનાં ટીપાં, મોટા અક્ષર અને યાદશક્તિની રમતો.' % ELDERS}
SP = {"en": '<strong>For schools:</strong> the free <a href="%s">School Eye Kit</a> has a teacher\'s checklist, a classroom poster and letters to parents.' % SCHOOL,
      "hi": '<strong>स्कूलों के लिए:</strong> मुफ़्त <a href="%s?lang=hi">स्कूल आई किट</a>: शिक्षक की जाँच-सूची, कक्षा का पोस्टर और माता-पिता को पत्र।' % SCHOOL}
nptr = 0
for f, x, bg in [(f, EP, "#EAF4EE") for f in ("living-with-low-vision.html", "how-to-put-eye-drops.html", "after-cataract-surgery-care.html", "after-cataract-hindi.html", "caring-for-parent-after-eye-surgery.html", "caring-for-parent-after-eye-surgery-hindi.html", "caring-for-parent-after-eye-surgery-gujarati.html")] + [(f, SP, "#EDF1FB") for f in ("child-eye-test-age-guide.html", "childrens-first-glasses.html", "conjunctivitis-red-eye-school-work.html", "myopia-children-hindi.html")]:
    t = o = rd(f); t = re.sub(r"<!-- xp:ptr -->.*?<!-- /xp:ptr -->\n", "", t, flags=re.S); lang = re.search(r'<html lang="(\w+)', t).group(1)
    m = re.search(r'<p class="lead".*?</p>\n?', t, flags=re.S)
    if not m: missing.append("pointer " + f); continue
    z = m.end(); t = t[:z] + '<!-- xp:ptr --><p style="font-size:16px;background:%s;padding:10px 14px;border-radius:8px">%s</p><!-- /xp:ptr -->\n' % (bg, x[lang]) + t[z:]; nptr += 1
    if t != o: wr(f, t)

# ---------- "Report a mistake" strip above the footer of the Sanatan, Sanskrit and Bright Kids pages ----------
REP = {"en": ("Found a mistake on this page?", "Tell us on WhatsApp", "I found a mistake on this page:", "The mistake is:"),
       "hi": ("इस पेज पर कोई भूल दिखी?", "WhatsApp पर बताएँ", "मुझे इस पेज पर एक भूल दिखी:", "भूल यह है:"),
       "gu": ("આ પેજ પર કોઈ ભૂલ દેખાઈ?", "WhatsApp પર જણાવો", "મને આ પેજ પર એક ભૂલ દેખાઈ:", "ભૂલ આ છે:")}
from urllib.parse import quote
def report(f, t):
    ti = html.unescape(re.search(r"<title>(.*?)</title>", t, re.S).group(1)).strip(); pg = re.search(r'<html lang="(\w+)', t).group(1); three = 'class="l-gu"' in t or " l-gu" in t; o = ""
    for l in (L if three else (pg,)):
        ask, act, m1, m2 = REP[l]; msg = "%s\n%s\n%s%s%s\n\n%s " % (m1, ti, URL, f, "?lang=" + l if three and l != "en" else "", m2)
        o += ('<p class="xp-rep%s" lang="%s" style="margin:0;font-size:16px;line-height:1.6;color:#3A2E27">%s <a href="https://api.whatsapp.com/send?phone=917016912180&amp;text=%s" target="_blank" rel="noopener" '
              'style="display:inline-block;min-height:44px;padding:9px 18px;margin:4px 0 4px 8px;border-radius:24px;border:2px solid #0B6B3A;background:#fff;color:#0B6B3A;font-weight:600;text-decoration:none"><span class="fa-brands fa-whatsapp" aria-hidden="true"></span> %s</a></p>') % (" l-" + l if three else "", l, e(ask), quote(msg), e(act))
    return '<!-- xp:rep --><div class="container" style="text-align:center;padding-top:18px;padding-bottom:26px">%s</div><!-- /xp:rep -->\n' % o
nrep = 0
for f in sorted(os.listdir(SITE)):
    if not re.match(r"(sanatan|sanskrit|learn-sanskrit|bright-kids|kids-|brain-games-for-kids).*\.html$", f): continue
    t = o = rd(f); t = re.sub(r"<!-- xp:rep -->.*?<!-- /xp:rep -->\n", "", t, flags=re.S); k = '<footer class="ftco-footer">'
    if t.count(k) != 1: missing.append("report " + f); continue
    t = t.replace(k, report(f, t) + k); nrep += 1
    if t != o: wr(f, t)

# ---------- sitemap and search ----------
sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}; new = [EXPLORE, TODAY] + [p["slug"] + ".html" for p in PAGES]
for u in new:
    t = rd(u); ti = html.unescape(re.search(r"<title>(.*?)</title>", t).group(1)); d = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', t).group(1))
    if URL + u + "<" not in sm:
        sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>%s</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>" % (URL, u, DAY, "daily" if u == TODAY else "monthly"))
    if u in have: have[u].update(title=ti, desc=d)
    else: ix.append({"title": ti, "url": u, "desc": d})
wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("pages", len(new), "| puzzles", len(PZ), "shlokas", len(SH), "words", len(SW), "report", nrep, "| menus", nmenu, "pointers", nptr, "| not placed:", missing)
