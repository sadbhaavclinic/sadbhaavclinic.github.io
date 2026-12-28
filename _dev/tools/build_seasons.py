#!/usr/bin/env python3
"""Season by Season (clinic side): main page and six topic pages in English, Hindi and Gujarati.
Run:  python3 -I _dev/tools/build_seasons.py <site>            writes the seven pages only
      python3 -I _dev/tools/build_seasons.py <site> --link     also adds the Patients' Zone card, pointer strips, sitemap and search entries
Text: _dev/work/seasons/*.txt (format in README.txt there). Menu line and Explore tile: _dev/work/explore/links/seasons.txt, read by build_explore.py, which runs last.
Safe to run again. css/seasons.css and js/seasons.js are edited by hand: bump VER after a change."""
import glob, html, json, os, random, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/seasons")
VER = "20261229"; DAY = "2026-12-29"; URL = "https://www.sadbhaavclinic.com/"
HUB = "season-by-season-health.html"; L = ("en", "hi", "gu")
NAME = ("Season by Season", "हर मौसम में सेहत", "દરેક ઋતુમાં સ્વસ્થ")
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)

# ---------- drawing: one street, three skies ----------
PAL = {"sum": dict(sky="#A9DDEB", far="#E9C98F", a="#FFF4DC", b="#F2A65A", c="#D98A3D", win="#8A4A1E", leaf="#DE3A22", leaf2="#F2603A", trunk="#6B4226", road="#C98B4E"),
       "mon": dict(sky="#2F6675", far="#3F7D8A", a="#8FB9B5", b="#5F9896", c="#4A8283", win="#173D47", leaf="#2E7D45", leaf2="#46A05A", trunk="#2B2A24", road="#1D4752"),
       "win": dict(sky="#D7D5EE", far="#BDB9DF", a="#A9A4D3", b="#8E88C2", c="#7A73B3", win="#F6C77D", leaf="#6E7F5B", leaf2="#8A9A6E", trunk="#4B4560", road="#5D5699")}
def street(k, W=1200):
    """The street is drawn from the same seed for every season; only colours, sky and weather change."""
    P = PAL[k]; R = random.Random(11); s = '<rect width="%d" height="420" fill="%s"/>' % (W, P["sky"]); H = 420
    if k == "sum": s += '<circle cx="%d" cy="105" r="120" fill="#FFF1A8" opacity=".55"/><circle cx="%d" cy="105" r="74" fill="#FFE04D"/>' % (W * .8, W * .8)
    if k == "win": s += '<circle cx="%d" cy="190" r="52" fill="#F9B98B"/>' % (W * .72)
    if k == "mon":
        for x, y, r, c in ((.62, 60, 70, "#1F4B58"), (.7, 40, 92, "#1F4B58"), (.8, 62, 76, "#1F4B58"), (.88, 40, 88, "#275766"), (.97, 60, 80, "#275766"), (.52, 30, 60, "#275766")): s += '<circle cx="%d" cy="%d" r="%d" fill="%s"/>' % (W * x, y, r, c)
    x = -20
    while x < W:  # far roofs
        w = R.randint(60, 130); h = R.randint(120, 175); s += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (x, H - h, w + 1, h, P["far"]); x += w
    if k == "win": s += '<rect y="262" width="%d" height="34" rx="17" fill="#fff" opacity=".6"/>' % W
    x = -10; i = 0
    while x < W:  # near houses
        w = R.randint(120, 185); h = R.randint(95, 165); y = H - 34 - h; c = P["abc"[i % 3]]; s += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/><rect x="%d" y="%d" width="%d" height="9" fill="%s"/>' % (x, y, w, h, c, x - 5, y - 6, w + 10, P["win"] if k != "win" else P["trunk"])
        for fx in range(x + 18, x + w - 30, 42):
            for fy in range(y + 22, H - 80, 52): s += '<path d="M%d %dv-20a11 11 0 0 1 22 0v20z" fill="%s"/>' % (fx, fy + 24, P["win"])
        if i % 2 == 0: s += '<rect x="%d" y="%d" width="34" height="28" rx="4" fill="%s"/><path d="M%d %dv-8M%d %dv-8" stroke="%s" stroke-width="4"/>' % (x + 20, y - 42, P["trunk"], x + 26, y - 6, x + 48, y - 6, P["trunk"])
        if i % 3 == 1: s += '<rect x="%d" y="%d" width="36" height="42" fill="%s"/>' % (x + w // 2 - 18, H - 76, P["trunk"])
        x += w + R.choice((0, 0, 46)); i += 1
    s += '<rect y="%d" width="%d" height="34" fill="%s"/>' % (H - 34, W, P["road"])
    for tx, sc in ((W * .56, 1), (W * .95, .8)):  # gulmohar
        s += '<g transform="translate(%d %d) scale(%.2f)"><path d="M-7 0L-4-92L-46-140M-4-92L38-146" stroke="%s" stroke-width="13" fill="none" stroke-linecap="round"/>' % (tx, H - 30, sc, P["trunk"])
        for j in range(26): s += '<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="%s"/>' % (R.randint(-88, 88), R.randint(-198, -138), R.randint(20, 34), R.randint(12, 20), P["leaf" if j % 3 else "leaf2"])
        s += "</g>"
    if k == "mon":
        for j in range(int(W / 11)):
            a, b = R.randint(0, W), R.randint(20, 380); s += '<path d="M%d %dl-9 30" stroke="#CDE7EC" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' % (a, b)
        s += '<path d="M%d 392h120M%d 402h70M%d 396h90" stroke="#7FB4BF" stroke-width="5" stroke-linecap="round"/>' % (W * .2, W * .42, W * .74)
        u = W * .33; s += '<path d="M%d 392v-66" stroke="#173D47" stroke-width="5"/><path d="M%d 336a56 56 0 0 1 112 0q-14-10-28 0q-14-10-28 0q-14-10-28 0q-14-10-28 0z" fill="#F5B82E"/><path d="M%d 392v-34q0-14 13-14t13 14v34z" fill="#D9462B"/>' % (u, u - 56, u - 13)
    if k == "win":
        s += '<rect y="318" width="%d" height="26" rx="13" fill="#fff" opacity=".42"/>' % W
        for a, b, c, d in ((.5, 70, "#D9462B", 14), (.63, 44, "#F5B82E", -16), (.84, 84, "#1F7A6B", 10), (.93, 40, "#D9462B", -8)): s += '<g transform="translate(%d %d) rotate(%d)"><path d="M0-24L19 0L0 27L-19 0z" fill="%s"/><path d="M0-24V27M-19 0Q0-14 19 0" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M0 27l-7 13h14z" fill="%s"/></g><path d="M%d %dQ%d %d %d 300" stroke="#fff" stroke-width="1.5" fill="none" opacity=".8"/>' % (W * a, b, d, c, c, W * a, b + 26, W * a - 40, b + 120, W * a - 130)
    return s
def scene(k, W=1200, cls="ss-sky"): return '<svg class="%s" viewBox="0 0 %d 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">%s</svg>' % (cls, W, street(k, W))

# the house with eight places where water stands: (left %, top %) of each number, same order as the HS lines
SPOT = ((24.5, 11), (12, 50.5), (45, 21), (62, 50), (37.5, 79), (51.8, 91), (69, 21.5), (87, 77))
def house():
    s = '<rect width="900" height="560" fill="#CFE6EA"/><rect y="478" width="900" height="82" fill="#8FA98F"/><rect y="478" width="900" height="8" fill="#7A957B"/>'
    s += '<rect x="60" y="150" width="700" height="332" fill="#FBF3E2"/><rect x="60" y="306" width="700" height="12" fill="#C9B48E"/><rect x="44" y="136" width="732" height="18" fill="#B65C3A"/><path d="M50 136v-34h720v34" fill="none" stroke="#B65C3A" stroke-width="7"/>'
    s += "".join('<path d="M%d 136v-32" stroke="#B65C3A" stroke-width="4"/>' % x for x in range(86, 760, 36))
    s += '<rect x="150" y="38" width="130" height="66" rx="9" fill="#26343B"/><path d="M150 58h130M150 78h130" stroke="#45565F" stroke-width="4"/><rect x="192" y="26" width="46" height="13" rx="5" fill="#45565F"/><path d="M164 104v32M266 104v32M280 92h22v44" stroke="#45565F" stroke-width="7" fill="none"/>'   # tank
    s += '<ellipse cx="405" cy="122" rx="46" ry="19" fill="#2A2A2A"/><ellipse cx="405" cy="117" rx="27" ry="9" fill="#5FB3CC"/>'  # tyre
    s += '<path d="M586 112h72q-6 24-36 24t-36-24z" fill="#B65C3A"/><ellipse cx="622" cy="112" rx="36" ry="8" fill="#5FB3CC"/><path d="M650 104q3-18 18-17l9 4-8 4q0 14-13 14z" fill="#6B5136"/>'  # bird bowl
    s += '<rect x="150" y="190" width="130" height="92" fill="#6D8F9C"/><path d="M215 190v92M150 236h130" stroke="#FBF3E2" stroke-width="6"/><rect x="68" y="244" width="88" height="80" rx="6" fill="#E9EEF0" stroke="#A9B6BC" stroke-width="4"/>' + "".join('<path d="M78 %dh68" stroke="#A9B6BC" stroke-width="5"/>' % y for y in range(258, 300, 11)) + '<rect x="72" y="304" width="80" height="16" fill="#5FB3CC"/><path d="M80 324v28M144 324v28" stroke="#A9B6BC" stroke-width="6"/>'  # cooler
    s += '<rect x="420" y="178" width="300" height="128" fill="#E7D9BC"/><path d="M420 256h300M420 304h300" stroke="#8A5A3A" stroke-width="7"/>' + "".join('<path d="M%d 256v48" stroke="#8A5A3A" stroke-width="4"/>' % x for x in range(436, 720, 28)) + '<rect x="450" y="186" width="62" height="70" fill="#8A5A3A"/>'
    s += '<g><path d="M560 256q-34-52 0-74q34 22 0 74M560 256q-52-26-46-52q36 6 46 52M560 256q52-26 46-52q-36 6-46 52" fill="#3C8D4E"/><path d="M534 244h52l-8 40h-36z" fill="#C96A3E"/><ellipse cx="560" cy="287" rx="38" ry="8" fill="#A04D2A"/><ellipse cx="560" cy="285" rx="30" ry="5" fill="#5FB3CC"/></g>'  # plant
    s += '<rect x="150" y="346" width="96" height="134" fill="#8A5A3A"/><circle cx="232" cy="416" r="5" fill="#F2D49A"/><rect x="560" y="350" width="150" height="80" fill="#6D8F9C"/><path d="M635 350v80" stroke="#FBF3E2" stroke-width="6"/>'
    s += '<rect x="296" y="392" width="86" height="106" rx="7" fill="#2E6FA7"/><path d="M296 422h86M296 462h86" stroke="#22557F" stroke-width="6"/><ellipse cx="339" cy="393" rx="43" ry="10" fill="#5FB3CC"/>'  # drum
    s += '<path d="M440 512a26 26 0 0 0 52 0z" fill="#6B4A2C"/><ellipse cx="466" cy="512" rx="26" ry="7" fill="#F7F2E4"/><ellipse cx="466" cy="512" rx="18" ry="4" fill="#5FB3CC"/><path d="M506 500h30l-5 30h-20z" fill="#F6F6F6" stroke="#C5CDD0" stroke-width="3"/><ellipse cx="521" cy="501" rx="15" ry="4" fill="#5FB3CC"/>'  # shells, cups
    s += '<path d="M760 136v300" stroke="#8D9AA0" stroke-width="13"/><path d="M744 466h156v32h-156z" fill="#4F6066"/><path d="M744 474h156v14h-156z" fill="#5FB3CC"/><path d="M790 470l24-12 6 18zM830 474l20-16 12 18zM772 470l12-14 8 20z" fill="#8A7A2E"/>'  # gutter
    return '<svg viewBox="0 0 900 560" aria-hidden="true">%s</svg>' % s

# ---------- text ----------
def tri(s, w=""):
    p = [x.strip() for x in s.split("||")]
    if len(p) == 1: p *= 3
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:90]); return tuple(p)
def prose(s, l):  # [[page.html|words]] is a link, **words** is bold
    def link(m):
        u = m.group(1); f = re.split("[#?]", u)[0]; assert f.startswith("tel:") or f in SLUGS or os.path.exists(os.path.join(SITE, f)), "missing page " + f
        return '<a class="t" href="%s">%s</a>' % (u, m.group(2))
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", re.sub(r"\[\[([^|\]]+)\|(.+?)\]\]", link, e(s)))
def T(t, tag="span", cls=""):
    if len(set(t)) == 1: return "<%s%s>%s</%s>" % (tag, ' class="%s"' % cls if cls else "", prose(t[0], "en"), tag)
    return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, prose(x, l), tag) for l, x in zip(L, t))
CODES = ("=", "=n", "##", "-", "1", "+", "X", "AH", "A", "TH", "TR", "QA", "[", "HS")
def parse(f):
    P = {"secs": [], "src": [], "file": os.path.basename(f)}; sec = None
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (P["file"], n)
        if not line.strip(): continue
        k, v = line.split(" ", 1); v = v.strip(); c = [x.strip() for x in v.split(" :: ")]
        if k in ("@slug", "@title", "@desc", "@season"): P[k[1:]] = v
        elif k in ("@name", "@sub", "@lead", "@short"): P[k[1:]] = tri(v, w)
        elif k == "@src": assert len(c) == 2, w; P["src"].append(c)
        elif k == "#": i, t = v.split(" | ", 1); sec = []; P["secs"].append({"id": i, "t": tri(t, w), "b": sec})
        elif k == "@w": sec.append((k, v))
        elif k in ("MO", "FD"): sec.append((k, [c[0]] + [tri(x, w) for x in c[1:]])); assert len(c) == 4, w
        else: assert k in CODES, "unknown line " + w; sec.append((k, [tri(x, w) for x in c]))
    return P
def blocks(b, P):
    o = []; j = 0
    while j < len(b):
        k = b[j][0]; z = j + 1; same = {"TH": ("TR",), "AH": ("A",)}.get(k, (k,) if k not in ("=", "=n", "##", "@w") else ())
        while z < len(b) and b[z][0] in same: z += 1
        G = b[j:z]; one = [T(x[1][0]) if k != "@w" else "" for x in G] if k not in ("MO", "FD") else []
        if k == "=": o.append(T(G[0][1][0], "p"))
        elif k == "=n": o.append(T(G[0][1][0], "p", "ss-n"))
        elif k == "##": o.append("<h3>%s</h3>" % one[0])
        elif k == "-": o.append('<ul class="b">%s</ul>' % "".join("<li>%s</li>" % x for x in one))
        elif k == "1": o.append('<ol class="n">%s</ol>' % "".join("<li>%s</li>" % x for x in one))
        elif k == "X": o.append('<ul class="x">%s</ul>' % "".join("<li>%s</li>" % x for x in one))
        elif k == "+": o.append('<div class="ss-tip">%s</div>' % "".join(T(x[1][0], "p") for x in G))
        elif k == "AH": o.append('<div class="ss-red"><h3>%s</h3><ul>%s</ul></div>' % (one[0], "".join("<li>%s</li>" % x for x in one[1:])))
        elif k == "TH": o.append('<div class="ss-tb"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % ("".join("<th>%s</th>" % T(c) for c in G[0][1]), "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % T(c) for c in x[1]) for x in G[1:])))
        elif k == "QA": o.append("".join('<details class="q"><summary>%s</summary>%s</details>' % (T(x[1][0]), T(x[1][1], "p")) for x in G))
        elif k == "[": o.append('<div class="ss-c">%s</div>' % "".join('<label><input type="checkbox" data-c="%d">%s</label>' % (i, x) for i, x in enumerate(one)))
        elif k == "MO":
            assert len(G) == 12
            o.append('<div class="ss-mo" id="ss-mo"><div class="ss-mb" role="group" aria-label="Month / महीना / મહિનો">%s</div>%s</div>' % ("".join('<button type="button" data-m="%d" class="s-%s" aria-pressed="false">%s</button>' % (i, x[1][0], T(x[1][1])) for i, x in enumerate(G)),
                "".join('<article class="s-%s" data-m="%d"><p class="m">%s</p><h3>%s</h3>%s<a class="ss-go" href="%s">%s</a></article>' % (x[1][0], i, T(x[1][1]), T(x[1][2]), T(x[1][3], "p"), GO[x[1][0]][0], T(GO[x[1][0]][1])) for i, x in enumerate(G))))
        elif k == "FD": o.append('<ol class="ss-fd">%s</ol>' % "".join('<li data-d="%s"><h3>%s</h3>%s%s</li>' % (x[1][0], T(x[1][1]), T(x[1][2], "p"), T(x[1][3], "p", "do")) for x in G))
        elif k == "HS":
            assert len(G) == 8
            o.append('<div class="ss-ho" id="ss-ho"><div class="pic">%s%s</div><ol>%s</ol></div>' % (house(), "".join('<button type="button" style="left:%s%%;top:%s%%" data-h="%d" aria-pressed="false"><b aria-hidden="true">%d</b><span class="sr-only">%s</span></button>' % (x, y, i, i + 1, one[i]) for i, (x, y) in enumerate(SPOT)), "".join("<li><b>%s</b>%s</li>" % (one[i], T(x[1][1], "p")) for i, x in enumerate(G))))
        elif k == "@w" and b[j][1] in WIDGET: o.append(WIDGET[b[j][1]](P))
        j = z
    return "\n".join(o)
GO = {"sum": ("summer-heat-health.html", ("Summer guide", "गर्मी की पूरी जानकारी", "ઉનાળાની પૂરી માહિતી")), "mon": ("monsoon-health-tips.html", ("Monsoon guide", "बारिश की पूरी जानकारी", "ચોમાસાની પૂરી માહિતી")), "win": ("winter-health-tips.html", ("Winter guide", "सर्दी की पूरी जानकारी", "શિયાળાની પૂરી માહિતી"))}
def nav(P):
    B = {x["slug"]: x for x in PAGES}; a = lambda s, c="": "" if B[s] is P else '<a%s href="%s.html"><b>%s</b>%s</a>' % (c, s, T(B[s]["name"]), T(B[s]["short"]))
    col = lambda k, *s: (lambda i: '<div class="s-%s">%s%s</div>' % (k, scene(k, 620, "th"), i) if i else "")("".join(a(x) for x in s))
    return '<nav class="ss-nav">%s%s%s%s</nav>' % (col("sum", "summer-heat-health"), col("mon", "monsoon-health-tips", "dengue-malaria-monsoon-fever", "stomach-infections-safe-water"), col("win", "winter-health-tips"), ("<div class='s-all'>%s</div>" % a("eyes-in-every-season")) if P["slug"] != "eyes-in-every-season" else "")
AGO = (("Today", "आज", "આજે"), ("Yesterday", "कल", "ગઈકાલે")) + tuple(("%d days ago" % n, "%d दिन पहले" % n, "%d દિવસ પહેલાં" % n) for n in range(2, 7)) + (("7 or more days ago", "7 या ज़्यादा दिन पहले", "7 કે વધુ દિવસ પહેલાં"),)
WIDGET = {"nav": nav, "print": lambda P: '<p class="ss-np"><button type="button" class="ss-btn" data-print>%s</button></p>' % T(("Print this part", "यह हिस्सा प्रिंट करें", "આ ભાગ પ્રિન્ટ કરો")),
          "clear": lambda P: '<p class="ss-np two"><button type="button" class="ss-btn" data-print>%s</button><button type="button" class="ss-btn ol" data-clear>%s</button></p>' % (T(("Print this list", "यह सूची प्रिंट करें", "આ યાદી પ્રિન્ટ કરો")), T(("Clear all ticks", "सभी निशान हटाएँ", "બધાં નિશાન કાઢો"))),
          "fever": lambda P: '<div class="ss-ago" id="ss-ago" hidden><p id="ss-agoq">%s</p><div role="group" aria-labelledby="ss-agoq">%s</div><p class="ss-n" aria-live="polite" id="ss-day"></p></div>' % (T(("When did the fever start?", "बुखार कब शुरू हुआ?", "તાવ ક્યારે શરૂ થયો?")), "".join('<button type="button" data-n="%d" aria-pressed="false">%s</button>' % (i + 1, T(x)) for i, x in enumerate(AGO)))}
SEEN = {"months", "house"}  # these names only mark the place in the text; the MO and HS lines draw the part
NOTE = ("This page gives general health advice for families. It does not replace your doctor. If you are worried, or not sure, see a doctor early.",
        "इस पेज पर परिवारों के लिए सेहत की सामान्य सलाह है। यह आपके डॉक्टर की जगह नहीं लेती। चिंता हो या कुछ समझ न आए, तो जल्दी डॉक्टर को दिखाएँ।",
        "આ પેજ પર પરિવારો માટે આરોગ્યની સામાન્ય સલાહ છે. તે તમારા ડૉક્ટરની જગ્યા લેતી નથી. ચિંતા હોય કે સમજ ન પડે, તો વહેલા ડૉક્ટરને બતાવો.")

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
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/season-by-season-health.jpg").replace(URL + "child-eye-test-age-guide.html", URL + slug)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/seasons.css?v=%s">\n    %s' % (VER, EARLY))
    crumbs = [("Home", "index.html"), (NAME[0], HUB)] + ([] if hub else [(P["name"][0], slug)])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(crumbs)]},
           {"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    cr = '<a href="index.html">%s</a> / ' % T(("Home", "मुखपृष्ठ", "મુખ્ય પેજ")) + ("<span>%s</span>" % T(NAME) if hub else '<a href="%s">%s</a>' % (HUB, T(NAME)))
    k = P["season"]; txt = '<p class="ss-cr">%s</p><h1>%s</h1><p class="ss-sub">%s</p>' % (cr, T(P["name"]), T(P["sub"]))
    tri3 = '<div class="ss-3">%s</div>' % "".join('<a class="s-%s" href="%s">%s<b>%s</b></a>' % (x, GO[x][0], scene(x, 620), T(n)) for x, n in (("sum", ("Summer", "गर्मी", "ઉનાળો")), ("mon", ("Monsoon", "बारिश", "ચોમાસું")), ("win", ("Winter", "सर्दी", "શિયાળો"))))
    if hub: hero = '<section class="ss-hero hub"><div class="container">%s</div>%s</section>\n' % (txt, tri3)
    elif k == "all": hero = '<section class="ss-hero hub thin"><div class="container">%s</div>%s</section>\n' % (txt, tri3)
    else: hero = '<section class="ss-hero s-%s">%s<div class="container">%s</div></section>\n' % (k, scene(k), txt)
    bar = '<div class="ss-bar"><div class="container"><a href="%s">%s</a><div class="ss-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div></div>\n' % (HUB, T(("All seasons", "सभी मौसम", "બધી ઋતુઓ") if not hub else NAME))
    body = [T(P["lead"], "p", "lead")]
    if not hub: body.append('<nav class="ss-jump" aria-label="On this page">%s</nav>' % "".join('<a href="#%s">%s</a>' % (s["id"], T(s["t"])) for s in P["secs"]))
    for s in P["secs"]: body.append('<section id="%s"><h2>%s</h2>\n%s</section>' % (s["id"], T(s["t"]), blocks([x for x in s["b"] if not (x[0] == "@w" and x[1] in SEEN)], P)))
    if not hub: body.append('<section class="ss-np" id="more"><h2>%s</h2>%s</section>' % (T(("Other seasons and problems", "दूसरे मौसम और परेशानियाँ", "બીજી ઋતુઓ અને તકલીફો")), nav(P)))
    body.append('<div class="ss-src"><h2>%s</h2><ul>%s</ul>%s</div>' % (T(("Where this advice comes from", "यह सलाह कहाँ से है", "આ સલાહ ક્યાંથી છે")), "".join('<li><a href="%s" rel="noopener" target="_blank">%s</a></li>' % (q(u), e(t)) for t, u in P["src"]), T(NOTE, "p")))
    s = '<script src="js/site-extras.js'; assert s in FOOT
    wr(slug, h + hero + '<div class="ss s-%s" data-slug="%s">\n' % (k, P["slug"]) + bar + '<div class="container">\n' + "\n".join(body) + "\n</div>\n</div>\n" + FOOT.replace(s, '<script src="js/seasons.js?v=%s" defer></script>\n%s' % (VER, s), 1))

PAGES = [parse(f) for f in sorted(glob.glob(os.path.join(SRC, "[0-9]*.txt")))]; SLUGS = {p["slug"] + ".html" for p in PAGES}
for P in PAGES: shell(P)

if "--link" in sys.argv:
    t = rd("patientzone.html")
    if 'class="intl-card" href="%s"' % HUB not in t:
        k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in t
        wr("patientzone.html", t.replace(k, '<a class="intl-card" href="%s"><strong>%s</strong><span>Staying well in summer heat, monsoon and winter, with dengue and red eye advice, in English, Hindi and Gujarati</span></a>\n          ' % (HUB, NAME[0]) + k, 1))
    # one strip above the footer of related pages, own colours, so it needs no extra style sheet
    EYE, ALL = "eyes-in-every-season.html", HUB
    PT = {"en": ("Eyes in every season", "Itchy eyes in summer, eye flu in the rains, dry eyes in winter: what to do and when to worry.", "Open the guide", ""),
          "hi": ("हर मौसम में आँखें", "गर्मी में खुजली, बारिश में आई फ़्लू, सर्दी में सूखापन: क्या करें और कब डॉक्टर को दिखाएँ।", "पेज खोलें", "?lang=hi"),
          "gu": ("દરેક ઋતુમાં આંખો", "ઉનાળામાં ખંજવાળ, ચોમાસામાં આંખ આવવી, શિયાળામાં સૂકાપણું: શું કરવું અને ક્યારે ડૉક્ટરને બતાવવું.", "પેજ ખોલો", "?lang=gu")}
    FA = {"first-aid-heat-stroke-loo": "summer-heat-health.html", "first-aid-child-fever-diarrhoea": "dengue-malaria-monsoon-fever.html"}
    BY = {p["slug"] + ".html": p for p in PAGES}
    strip = lambda lang, n, d, c, u: '<!-- ss:ptr --><div class="container" lang="%s"><div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;background:#DCEBEF;border-radius:8px;padding:20px 26px;margin:0 0 40px"><p style="margin:0;flex:1 1 260px;color:#1B2A33"><strong style="color:#1B2A33">%s</strong><br>%s</p><a href="%s" style="background:#1F4B58;color:#fff;border-radius:6px;padding:12px 22px;font-weight:600">%s</a></div></div><!-- /ss:ptr -->\n' % (lang, n, d, u, c)
    foot = '<footer class="ftco-footer">'
    def put(f, s):
        t = re.sub(r"<!-- ss:ptr -->.*?<!-- /ss:ptr -->\n", "", rd(f + ".html"), flags=re.S); assert t.count(foot) == 1, f; wr(f + ".html", t.replace(foot, s + foot))
    for f, l in (("conjunctivitis-red-eye-school-work", "en"), ("dry-eye-treatment", "en"), ("festival-eye-care", "en"), ("conjunctivitis-hindi", "hi"), ("dry-eye-hindi", "hi"), ("conjunctivitisgujarati", "gu"), ("dryeyesgujarati", "gu")):
        n, d, c, qs = PT[l]; put(f, strip(l, n, d, c, EYE + qs))
    for f, u in FA.items(): p = BY[u]; put(f, strip("en", T(p["name"]), T(p["short"]), T(("Open", "खोलें", "ખોલો")), u))
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for P in PAGES:
        u = P["slug"] + ".html"
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=P["title"], desc=P["desc"])
        else: ix.append({"title": P["title"], "url": u, "desc": P["desc"]})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("pages", len(PAGES))
