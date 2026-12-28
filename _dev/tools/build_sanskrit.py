#!/usr/bin/env python3
"""Sanskrit course (clinic side, own peacock theme): main page, letters page, lessons, reader and revision test, in English, Hindi and Gujarati.
Run:  python3 -I _dev/tools/build_sanskrit.py <site>       Text: _dev/work/sanskrit/*.txt (format in README.txt there).
Writes sanskrit-*.html, adds the More-menu line, a strip on nine Sanatan and Bright Kids pages, a Patients' Zone card, sitemap and search entries.
Safe to run again. Order after changes: build_bright_kids.py, build_sanatan.py, build_sanskrit.py, build_explore.py.
css/sanskrit.css and js/sanskrit.js are edited by hand: bump VER after a change."""
import glob, html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/sanskrit")
VER = "20261228c"; DAY = "2026-12-28"; URL = "https://www.sadbhaavclinic.com/"
HUB = "learn-sanskrit.html"; L = ("en", "hi", "gu")
NAME = ("Learn Sanskrit", "संस्कृत सीखें", "સંસ્કૃત શીખો")
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)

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
gujarati = lambda s: "".join(chr(ord(c) + 0x180) if 0x900 <= ord(c) <= 0x97f and c not in "।॥" else c for c in s)

def tri(s, w=""):
    p = [x.strip() for x in s.split("||")]
    if len(p) == 1: p *= 3
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:90])
    return tuple(p)
USED = []  # every Sanskrit string, for checks
def deva(s): USED.append(s); return s
def prose(s, l):
    out = ""
    for i, x in enumerate(re.split(r"\[\[(.+?)\]\]", s)):
        if i % 2 == 0: out += e(x); continue
        deva(x); out += '<b class="sk" lang="sa">%s</b>' % e(x)
        if "_" in x: continue
        if l == "en": out += '<i class="rh" lang="sa-Latn"> %s</i>' % e(roman(x))
        if l == "gu": out += '<i class="rh" lang="sa-Gujr"> (%s)</i>' % e(gujarati(x))
    return out
def T(t, tag="span", cls=""):
    if len(set(t)) == 1 and "[[" not in t[0]: return "<%s%s>%s</%s>" % (tag, ' class="%s"' % cls if cls else "", e(t[0]), tag) if tag != "span" or cls else e(t[0])
    return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, prose(x, l), tag) for l, x in zip(L, t))
def words(s, f=lambda x: x):
    o = []
    for w in s.split():
        m = re.match(r"([123]):(.+)", w); o.append('<span class="p%s">%s</span>' % (m.group(1), e(f(m.group(2)))) if m else e(f(w)))
    return " ".join(o)
plain = lambda s: re.sub(r"(^|\s)[123]:", r"\1", s)
def sk(s, tag="p"):  # Sanskrit line with its reading help
    p = deva(plain(s))
    if re.fullmatch(r"[^\u0900-\u097f]*", p): return e(p)
    return '<%s class="sk" lang="sa">%s</%s><%s class="rh l-en" lang="sa-Latn">%s</%s><%s class="rh l-gu" lang="sa-Gujr">%s</%s>' % (tag, words(s), tag, tag, words(s, roman), tag, tag, words(s, gujarati), tag)

# ---------- read ----------
def parse(f):
    P = {"secs": [], "can": [], "file": os.path.basename(f), "nq": 0}
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (P["file"], n)
        if not line.strip(): continue
        k, v = line.split(" ", 1); v = v.strip(); c = [x.strip() for x in re.split(r"\s::\s", v)]
        if k in ("@slug", "@title", "@desc", "@glyph", "@checked"): P[k[1:]] = v
        elif k in ("@name", "@sub", "@lead"): P[k[1:]] = tri(v, w)
        elif k == "#": i, t = v.split(" | ", 1); P["secs"].append({"id": i, "t": tri(t, w), "b": []})
        elif k in "=+>.": P["secs"][-1]["b"].append((k, tri(v, w)))
        elif k in ("S", "W"): assert len(c) == 2, w; P["secs"][-1]["b"].append((k, c[0], tri(c[1], w)))
        elif k == "D": assert len(c) == 3, w; P["secs"][-1]["b"].append((k, tri(c[0], w), c[1], tri(c[2], w)))
        elif k in ("TH", "TR"): P["secs"][-1]["b"].append((k, [x if x.startswith("s:") else tri(x, w) for x in c]))
        elif k == "X": assert len(c) == 3, w; P["secs"][-1]["b"].append((k, c[0], c[1], tri(c[2], w)))
        elif k in ("V", "L"): P["secs"][-1]["b"].append((k, v))
        elif k in ("VM", "R"): P["secs"][-1]["b"].append((k, tri(v, w)))
        elif k == "QC": assert len(c) == 3, w; P["secs"][-1]["b"].append((k, tri(c[0], w), c[1].split("|"), tri(c[2], w)))
        elif k == "QT": assert len(c) == 2, w; P["secs"][-1]["b"].append((k, tri(c[0], w), c[1].split("|")))
        elif k == "QD": assert len(c) == 2, w; P["secs"][-1]["b"].append((k, c[0], tri(c[1], w)))
        elif k == "QB": assert len(c) == 4 and c[3] in ("free", "line", "fixed"), w; P["secs"][-1]["b"].append((k, tri(c[0], w), c[1].split("|"), [] if c[2] == "-" else c[2].split("|"), c[3]))
        elif k == "C": P["secs"][-1]["b"].append((k, tri(v, w)))
        else: raise SystemExit("unknown line " + w)
        P["nq"] += k[0] == "Q"; P["can"] += [1] if k == "C" else []
    return P

# ---------- blocks ----------
SHOW = ("Show the answer", "उत्तर देखें", "જવાબ જુઓ"); CHECK = ("Check", "जाँचें", "તપાસો"); DICT = ("Dictation: read it aloud twice, hide it, then write it.", "श्रुतलेखन: दो बार ज़ोर से पढ़िए, छिपाइए, फिर लिखिए।", "શ્રુતલેખન: બે વાર મોટેથી વાંચો, સંતાડો, પછી લખો."); CLEAR = ("Clear", "मिटाएँ", "ભૂંસો")
import random
def opts(o, seed):
    o = list(o); random.Random(seed).shuffle(o); return o
def question(b, key, n):
    k = b[0]; h = '<div class="sn-q" data-t="%s" data-k="%s"' % (k[1], key); num = '<div class="sn-n">%s</div>' % n
    ans = lambda a, why="": '<details><summary>%s</summary><div>%s%s</div></details>' % (T(SHOW), sk(a), why)
    if k == "QC":
        return h + ' data-a="%s">%s<div class="sn-qb">%s<div class="sn-o">%s</div><div class="sn-fb" aria-live="polite"></div><div class="sn-why" hidden>%s</div></div></div>' % (q(b[2][0]), num, T(b[1], "p"),
            "".join('<button type="button" data-v="%s">%s</button>' % (q(x), sk(x, "span") if re.search("[\u0900-\u097f]", x) else e(x)) for x in opts(b[2], key)), T(b[3], "p"))
    if k == "QD":  # dictation: look, hide, write
        return h + ' data-a="%s">%s<div class="sn-qb">%s<div class="sn-dl">%s</div>%s<div class="sn-row"><button type="button" class="sn-hide"></button></div><div class="sn-in"><input type="text" id="a-%s" lang="sa" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Sanskrit"><button type="button" class="sn-go">%s</button></div><div class="sn-fb" aria-live="polite"></div></div></div>' % (q(b[1]), num, T(DICT, "p"), sk(b[1]), T(b[2], "p", "mn"), key, T(CHECK))
    if k == "QT":
        return h + ' data-a="%s">%s<div class="sn-qb">%s<div class="sn-in"><input type="text" id="a-%s" lang="sa" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Sanskrit"><button type="button" class="sn-go">%s</button></div><div class="sn-fb" aria-live="polite"></div>%s</div></div>' % (q("|".join(b[2])), num, T(b[1], "p"), key, T(CHECK), ans(b[2][0]))
    j = " + " if b[4] == "fixed" else " "
    return h + ' data-a="%s" data-m="%s">%s<div class="sn-qb">%s<div class="sn-slot" aria-live="polite"></div><div class="sn-o">%s</div><div class="sn-row"><button type="button" class="sn-go">%s</button><button type="button" class="sn-x">%s</button></div><div class="sn-fb" aria-live="polite"></div>%s</div></div>' % (
        q("|".join(b[2])), b[4], num, T(b[1], "p"), "".join('<button type="button" data-v="%s">%s</button>' % (q(x), sk(x, "span")) for x in opts(b[2] + b[3], key)), T(CHECK), T(CLEAR), ans(j.join(b[2])))
def cell(c, tag="td"):
    if isinstance(c, str): return "<%s>%s</%s>" % (tag, sk(c[2:], "span"), tag)
    return "<%s>%s</%s>" % (tag, T(c), tag)
QS = ("QC", "QT", "QB", "QD")
def blocks(B, slug, qn):
    o = []; j = 0; ci = 0
    while j < len(B):
        k = B[j][0]; z = j
        same = {"TH": ("TR",), "QC": QS, "QT": QS, "QB": QS, "QD": QS}.get(k, (k,))
        z = j + 1
        while z < len(B) and B[z][0] in same: z += 1
        G = B[j:z]
        if k in "=+>":
            for x in G: o.append(T(x[1], "p", {"=": "", "+": "sn-key", ">": "sn-note"}[k]))
        elif k == ".": o.append("<ul>%s</ul>" % "".join("<li>%s</li>" % (T(x[1]) if x[1][0] != x[1][1] or "[[" in x[1][0] else e(x[1][0])) for x in G))
        elif k == "S": o.append('<div class="sn-s">%s</div>' % "".join('<div>%s%s</div>' % (sk(x[1]), T(x[2], "p", "mn")) for x in G))
        elif k == "D": o.append('<div class="sn-d">%s</div>' % "".join('<div class="%s"><b>%s</b>%s%s</div>' % ("a" if x[1] == G[0][1] else "b", T(x[1]), sk(x[2]), T(x[3], "p", "mn")) for x in G))
        elif k == "TH": o.append('<div class="sn-tb" tabindex="0"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % ("".join(cell(c, "th") for c in G[0][1]), "".join("<tr>%s</tr>" % "".join(cell(c) for c in x[1]) for x in G[1:])))
        elif k == "X": o.append('<div class="sn-xs">%s</div>' % "".join('<div><p class="no"><span class="sk" lang="sa">%s</span></p><div class="yes">%s</div>%s</div>' % (e(x[1]), sk(x[2]), T(x[3], "p")) for x in G))
        elif k == "V": o.append('<div class="sn-v">%s</div>' % "".join(sk(x[1]) for x in G))
        elif k == "VM": o.append("".join(T(x[1], "p", "sn-vm") for x in G))
        elif k == "R": o.append("".join('<details class="sn-r"><summary>%s</summary>%s</details>' % (T(("Open the meaning", "अर्थ खोलिए", "અર્થ ખોલો")), T(x[1], "p", "sn-vm")) for x in G))
        elif k == "W": o.append('<dl class="sn-w">%s</dl>' % "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (sk(x[1], "span"), T(x[2])) for x in G))
        elif k[0] == "Q":
            for x in G: qn[0] += 1; o.append(question(x, "%s-%d" % (slug.split("-lesson-")[-1].split("-")[0] if "-lesson-" in slug else slug[9:], qn[0]), qn[0]))
        elif k == "L": o.append("".join('<div class="sn-l" data-w="%s"></div><p class="sn-lw sk" lang="sa">%s</p>' % (q(deva(x[1])), e(" · ".join(x[1].split("|")))) for x in G))
        elif k == "C":
            o.append('<div class="sn-c">%s</div>' % "".join('<label><input type="checkbox" data-c="%d"><span>%s</span></label>' % (ci + i, T(x[1])) for i, x in enumerate(G))); ci += len(G)
        j = z
    return "\n".join(o)

# ---------- page shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
EARLY = ("<script>(function(d){var l,r;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang');r=localStorage.getItem('sn-rh')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}if(r)d.setAttribute('data-rh',r)})(document.documentElement)</script>\n")
def btn(href, t, kind=""): return '<a class="sn-btn%s" href="%s">%s</a>' % (" " + kind if kind else "", href, T(t))
def shell(slug, title, desc, name, sub, glyph, body, late=False, acts="", ld=None):
    assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h = re.sub(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1)
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/learn-sanskrit.jpg").replace(URL + "child-eye-test-age-guide.html", URL + slug)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/sanskrit.css?v=%s">\n    %s' % (VER, EARLY))
    crumbs = [("Home", "index.html"), (NAME[0], HUB)] + ([(name[0], slug)] if slug != HUB else [])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(crumbs)]},
           ld or {"@context": "https://schema.org", "@type": "LearningResource", "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "teaches": "Sanskrit", "isAccessibleForFree": True, "learningResourceType": "Lesson", "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    home = T(("Home", "मुखपृष्ठ", "મુખ્ય પેજ"))
    cr = '<a href="index.html">%s</a> / ' % home + ("<span>%s</span>" % T(NAME) if slug == HUB else '<a href="%s">%s</a> / <span>%s</span>' % (HUB, T(NAME), T(name)))
    hero = '<section class="sn-hero"><div class="container"><p class="sn-cr">%s</p><p class="sn-gl" lang="sa" aria-hidden="true"><span>%s</span></p><h1>%s</h1><p class="sn-sub">%s</p>%s</div></section>\n' % (cr, e(glyph), T(name), T(sub), '<div class="sn-acts">%s</div>' % acts if acts else "")
    bar = ('<div class="sn-bar"><div class="container"><a href="%s">%s</a><button type="button" class="sn-rh" aria-pressed="true"><span class="l-en">Roman letters</span><span class="l-gu" lang="gu">ગુજરાતી અક્ષર</span></button>'
           '<div class="sn-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div></div>\n') % (HUB, T(("All lessons", "सभी पाठ", "બધા પાઠ")))
    s = '<script src="js/site-extras.js'; assert s in FOOT
    wr(slug, h + hero + '<div class="sn" data-slug="%s"%s>\n' % (slug[:-5], " data-late" if late else "") + bar + '<div class="container">\n' + body + "\n</div>\n</div>\n" + FOOT.replace(s, '<script src="js/sanskrit.js?v=%s" defer></script>\n%s' % (VER, s), 1))

CARE = '<div class="sn-care">%s</div>' % "".join('<p class="l-%s" lang="%s">%s</p>' % (l, l, x) for l, x in zip(L, (
  'This course is written by a learner, for learners. If you know Sanskrit well and see a mistake, please write to <a href="mailto:sadbhaavclinic@gmail.com?subject=Sanskrit%20course">sadbhaavclinic@gmail.com</a>.',
  'यह पाठ्यक्रम एक सीखने वाले ने सीखने वालों के लिए लिखा है। आप संस्कृत अच्छी तरह जानते हैं और कोई भूल दिखे, तो कृपया <a href="mailto:sadbhaavclinic@gmail.com?subject=Sanskrit%20course">sadbhaavclinic@gmail.com</a> पर लिखें।',
  'આ અભ્યાસક્રમ એક શીખનારે શીખનારાઓ માટે લખ્યો છે. તમે સંસ્કૃત સારી રીતે જાણતા હો અને કોઈ ભૂલ દેખાય, તો કૃપા કરી <a href="mailto:sadbhaavclinic@gmail.com?subject=Sanskrit%20course">sadbhaavclinic@gmail.com</a> પર લખો.')))

# ---------- the course ----------
PLAN = [  # file prefix, short name, what you can do after it
 ("00", ("The letters", "वर्णमाला", "વર્ણમાળા"), ("Read Devanagari, even from zero", "देवनागरी शून्य से पढ़ना", "દેવનાગરી શૂન્યથી વાંચવી")),
 ("01", ("First sentences", "पहले वाक्य", "પહેલાં વાક્યો"), ("Say what you, I and others do", "मैं, तुम, वह क्या करते हैं, यह कहना", "હું, તું, તે શું કરે છે તે કહેવું")),
 ("02", ("Pronunciation and joined letters", "उच्चारण और संयुक्त अक्षर", "ઉચ્ચાર અને જોડાક્ષર"), ("Read कृष्णः, ज्ञानम् and दुःखम् correctly", "कृष्णः, ज्ञानम्, दुःखम् ठीक पढ़ना", "कृष्णः, ज्ञानम्, दुःखम् બરાબર વાંચવું")),
 ("03", ("What is this? Three genders", "यह क्या है? तीन लिंग", "આ શું છે? ત્રણ લિંગ"), ("Point at things and name them", "वस्तु दिखाकर नाम बताना", "વસ્તુ બતાવીને નામ કહેવું")),
 ("04", ("One, two, many", "एक, दो, अनेक", "એક, બે, અનેક"), ("Speak about two and about many", "दो और अनेक की बात करना", "બે અને અનેકની વાત કરવી")),
 ("05", ("The object: whom, what, where to", "कर्म: किसे, क्या, कहाँ", "કર્મ: કોને, શું, ક્યાં"), ("Say what is done, and to whom", "क्या किया और किसे, यह कहना", "શું કર્યું અને કોને, તે કહેવું")),
 ("06", ("By, with and for", "से, के साथ, के लिए", "વડે, સાથે, માટે"), ("Say with what, with whom, for whom", "किससे, किसके साथ, किसके लिए", "શાનાથી, કોની સાથે, કોના માટે")),
 ("07", ("From, of and in", "से, का, में", "માંથી, નું, માં"), ("Use all the cases of a noun", "संज्ञा की सभी विभक्तियाँ", "નામની બધી વિભક્તિ")),
 ("08", ("Yesterday: the past", "कल: भूतकाल", "ગઈ કાલે: ભૂતકાળ"), ("Tell a small story", "छोटी कहानी सुनाना", "નાની વાર્તા કહેવી")),
 ("09", ("Tomorrow, and please do", "कल, और कृपया कीजिए", "આવતી કાલે, અને કૃપા કરી કરો"), ("Make plans, ask and wish", "योजना, निवेदन और इच्छा", "યોજના, વિનંતી અને ઇચ્છા")),
 ("10", ("Sandhi: sounds that join", "संधि: जुड़ती ध्वनियाँ", "સંધિ: જોડાતા ધ્વનિ"), ("Open joined words in a text", "जुड़े शब्द खोलना", "જોડાયેલા શબ્દો છૂટા પાડવા")),
 ("11", ("Samasa: words that join", "समास: जुड़ते शब्द", "સમાસ: જોડાતા શબ્દ"), ("Understand long words", "लंबे शब्द समझना", "લાંબા શબ્દો સમજવા")),
 ("12", ("Read real shlokas", "सच्चे श्लोक पढ़ना", "સાચા શ્લોક વાંચવા"), ("Read a subhashita and the Gita step by step", "सुभाषित और गीता क्रम से पढ़ना", "સુભાષિત અને ગીતા ક્રમથી વાંચવી")),
 ("13", ("Reading room", "वाचन कक्ष", "વાચન ખંડ"), ("Read short stories on your own", "छोटी कहानियाँ खुद पढ़ना", "નાની વાર્તાઓ જાતે વાંચવી")),
 ("14", ("Muni, guru, mother and father", "मुनि, गुरु, माता और पिता", "મુનિ, ગુરુ, માતા અને પિતા"), ("Speak about family and teachers", "परिवार और गुरु की बात करना", "પરિવાર અને ગુરુની વાત કરવી")),
 ("15", ("Self, king, mind and work", "आत्मा, राजा, मन और कर्म", "આત્મા, રાજા, મન અને કર્મ"), ("Read the nouns the Gita uses most", "गीता के सबसे अधिक आने वाले शब्द पढ़ना", "ગીતામાં સૌથી વધુ આવતા શબ્દો વાંચવા")),
 ("16", ("Verbs in -ते, and \"it is done\"", "-ते वाली क्रियाएँ, और \"किया जाता है\"", "-તે વાળાં ક્રિયાપદ, અને \"કરાય છે\""), ("Turn a sentence round and back", "वाक्य पलटना और सीधा करना", "વાક્ય ફેરવવું અને સીધું કરવું")),
 ("17", ("Gone, going, to be done", "गया, जाता हुआ, करने योग्य", "ગયેલું, જતું, કરવા યોગ્ય"), ("Follow the way stories tell the past", "कहानियों का भूतकाल समझना", "વાર્તાઓનો ભૂતકાળ સમજવો")),
 ("18", ("The strong verbs", "अलग चाल वाली क्रियाएँ", "અલગ ચાલવાળાં ક્રિયાપદ"), ("Use do, give, know, hear and say", "करना, देना, जानना, सुनना, कहना", "કરવું, આપવું, જાણવું, સાંભળવું, કહેવું")),
 ("19", ("Long sentences", "लंबे वाक्य", "લાંબાં વાક્યો"), ("Join sentences with who, that and if", "जो, कि, यदि से वाक्य जोड़ना", "જે, કે, જો થી વાક્ય જોડવાં")),
 ("20", ("Write a page", "एक पन्ना लिखिए", "એક પાનું લખો"), ("Write a paragraph and a letter, and correct them", "अनुच्छेद और पत्र लिखना और सुधारना", "ફકરો અને પત્ર લખવા અને સુધારવા")),
 ("21", ("Read the Gita on your own", "गीता स्वयं पढ़िए", "ગીતા જાતે વાંચો"), ("Open a new verse with a dictionary", "शब्दकोश के साथ नया श्लोक खोलना", "શબ્દકોશ સાથે નવો શ્લોક ખોલવો")),
]
NO = lambda k: int(k) if int(k) < 13 else 0 if k == "13" else int(k) - 1  # lesson number from the file number; 13 is the reading room
PAGES = {os.path.basename(f)[:2]: parse(f) for f in sorted(glob.glob(os.path.join(SRC, "[0-9]*.txt")))}
LEVEL = [(0, 3, ("Read and speak", "पढ़ें और बोलें", "વાંચો અને બોલો")), (3, 8, ("Name things and use the cases", "नाम और विभक्तियाँ", "નામ અને વિભક્તિ")), (8, 10, ("Talk about time", "काल की बात", "સમયની વાત")), (10, 14, ("Read real texts", "सच्चे पाठ पढ़ें", "સાચા પાઠ વાંચો")),
         (14, 19, ("Level 2: more nouns and verbs", "स्तर 2: और संज्ञाएँ, और क्रियाएँ", "સ્તર 2: વધુ નામ, વધુ ક્રિયાપદ")), (19, 22, ("Level 2: write, and read the Gita", "स्तर 2: लिखिए, और गीता पढ़िए", "સ્તર 2: લખો, અને ગીતા વાંચો"))]
SOON = ("Coming soon", "जल्द आ रहा है", "ટૂંક સમયમાં")

ORDER = [PAGES[k] for k, _, _ in PLAN if k in PAGES]
def lesson(i, P):
    b = [T(P["lead"], "p", "lead"), '<nav class="sn-jump" aria-label="On this page">%s</nav>' % "".join('<a href="#%s">%s</a>' % (s["id"], T(s["t"])) for s in P["secs"])]; qn = [0]
    for s in P["secs"]: b.append('<section class="sn-sec s-%s"><h2 id="%s">%s</h2>\n%s</section>' % (s["id"], s["id"], T(s["t"]), blocks(s["b"], P["slug"], qn)))
    pv = ORDER[i - 1] if i else None; nx = ORDER[i + 1] if i + 1 < len(ORDER) else None
    lk = lambda p, w: '<a href="%s.html"><small>%s</small>%s</a>' % (p["slug"], T(w), T(p["name"]))
    b.append('<nav class="sn-pn">%s%s</nav>' % (lk(pv, ("Before", "पिछला", "પાછલું")) if pv else "<span></span>", lk(nx, ("Next", "अगला", "આગળ")) if nx else '<a href="%s">%s</a>' % (HUB, T(("All lessons", "सभी पाठ", "બધા પાઠ")))))
    b.append(CARE); k = int(P["file"][:2])
    shell(P["slug"] + ".html", P["title"], P["desc"], P["name"], P["sub"], P["glyph"], "\n".join(b), late=k >= 5)

def hub():
    b = [T(("Start with whole sentences you can say today. Learn the rule after you have used it. After Level 1 you can read and write simple Sanskrit correctly. Level 2 takes you to longer stories, to writing your own page, and to reading a Gita verse on your own.",
            "पहले पूरे वाक्य बोलिए, जो आप आज ही कह सकते हैं। नियम प्रयोग के बाद सीखिए। स्तर 1 के बाद आप सरल संस्कृत सही पढ़-लिख सकेंगे। स्तर 2 आपको लंबी कहानियों, अपना पन्ना लिखने और गीता का श्लोक स्वयं पढ़ने तक ले जाता है।",
            "પહેલાં આખાં વાક્યો બોલો, જે તમે આજે જ કહી શકો. નિયમ વાપર્યા પછી શીખો. સ્તર 1 પછી તમે સરળ સંસ્કૃત સાચું વાંચી-લખી શકશો. સ્તર 2 તમને લાંબી વાર્તાઓ, પોતાનું પાનું લખવા અને ગીતાનો શ્લોક જાતે વાંચવા સુધી લઈ જાય છે."), "p", "lead")]
    b.append('<p class="sn-go-on" hidden><a class="sn-btn" href="#">%s <span class="sn-gn"></span></a></p>' % T(("Continue:", "आगे बढ़ें:", "આગળ વધો:")))
    b.append('<section class="sn-sec"><h2 id="know">%s</h2>%s<div class="sn-know">%s</div></section>' % (
      T(("You already know some Sanskrit", "आप थोड़ी संस्कृत पहले से जानते हैं", "તમે થોડું સંસ્કૃત પહેલેથી જાણો છો")),
      T(("These words live on in Hindi, Gujarati and many other languages. In Sanskrit you say the ending too.", "ये शब्द हिंदी में आज भी जीवित हैं। संस्कृत में बस अंत भी बोला जाता है।", "આ શબ્દો ગુજરાતીમાં આજે પણ જીવે છે. સંસ્કૃતમાં બસ છેડો પણ બોલાય છે."), "p"),
      "".join("<div>%s%s</div>" % (sk(a), T(m, "p", "mn")) for a, m in [("जलम्", ("water", "जल", "જળ")), ("फलम्", ("fruit", "फल", "ફળ")), ("मित्रम्", ("friend", "मित्र", "મિત્ર")), ("वृक्षः", ("tree", "वृक्ष", "વૃક્ષ")), ("विद्या", ("knowledge", "विद्या", "વિદ્યા")), ("सूर्यः", ("sun", "सूर्य", "સૂર્ય"))])))
    b.append('<section class="sn-sec"><h2 id="lessons">%s</h2>' % T(("The course", "पाठ्यक्रम", "અભ્યાસક્રમ")))
    for a, z, t in LEVEL:
        b.append('<h3>%s</h3><ol class="sn-les">' % T(t))
        for k, n, c in PLAN[a:z]:
            P = PAGES.get(k); num = NO(k) or ""
            inner = '<span class="no">%s</span><span class="nm"><b>%s</b><span>%s</span></span>' % (num or ("अ" if k == "00" else "॥"), T(n), T(c))
            b.append('<li><a href="%s.html" data-p="%s" data-n="%d">%s<span class="pr"><i></i></span></a></li>' % (P["slug"], P["slug"], P["nq"] + len(P["can"]), inner) if P else '<li><div class="soon">%s<em>%s</em></div></li>' % (inner, T(SOON)))
        b.append("</ol>")
    if len(PAGES) > 6: b.append('<p>%s</p>' % btn("sanskrit-revision-test.html", ("Take the revision test", "पुनरावृत्ति परीक्षा दें", "પુનરાવર્તન કસોટી આપો")))
    b.append("</section>")
    HOW = [(("For school students", "विद्यालय के छात्र", "શાળાના વિદ્યાર્થી"), ("Do the whole lesson with its School corner. The full tables are there, with their Sanskrit names.", "पूरा पाठ विद्यालय कोने के साथ कीजिए। पूरी तालिकाएँ संस्कृत नामों के साथ वहीं हैं।", "આખો પાઠ શાળા ખૂણા સાથે કરો. પૂરાં કોષ્ટક સંસ્કૃત નામ સાથે ત્યાં છે.")),
           (("For adult beginners", "वयस्क शुरुआती", "મોટી ઉંમરે શરૂ કરનાર"), ("Do one lesson a week. Speak aloud, do the exercises, and skip the School corner until you want it.", "सप्ताह में एक पाठ कीजिए। ज़ोर से बोलिए, अभ्यास कीजिए, और विद्यालय कोना जब मन हो तब।", "અઠવાડિયે એક પાઠ કરો. મોટેથી બોલો, મહાવરો કરો, અને શાળા ખૂણો મન થાય ત્યારે.")),
           (("To read the Gita", "गीता पढ़ने के लिए", "ગીતા વાંચવા માટે"), ("Every lesson ends at a Shloka window, a real verse that uses what you have just learnt.", "हर पाठ के अंत में श्लोक झरोखा है: सच्चा श्लोक, जिसमें अभी सीखी बात दिखती है।", "દરેક પાઠના અંતે શ્લોક ઝરૂખો છે: સાચો શ્લોક, જેમાં હમણાં શીખેલી વાત દેખાય છે."))]
    b.append('<section class="sn-sec"><h2 id="how">%s</h2><dl class="sn-how">%s</dl>%s</section>' % (T(("How to use it", "कैसे सीखें", "કેવી રીતે શીખવું")), "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (T(a), T(c)) for a, c in HOW),
      T(("It is free, with no sign-in. Your language and progress are kept only on this device.", "यह मुफ़्त है, लॉगिन नहीं चाहिए। आपकी भाषा और प्रगति केवल इसी उपकरण में रहती है।", "આ મફત છે, લોગિન જરૂરી નથી. તમારી ભાષા અને પ્રગતિ ફક્ત આ ઉપકરણમાં રહે છે."), "p")))
    b.append(CARE); f = ORDER[0]["slug"] if ORDER else "#"
    one = PAGES["01"]["slug"]
    acts = btn(one + ".html", ("Start with Lesson 1", "पाठ 1 से शुरू करें", "પાઠ 1 થી શરૂ કરો")) + (btn(PAGES["00"]["slug"] + ".html", ("I can't read Devanagari yet", "पहले वर्णमाला देखें", "પહેલાં દેવનાગરી અક્ષર શીખો"), "ghost") if "00" in PAGES else "")
    ld = {"@context": "https://schema.org", "@type": "Course", "name": HM[0], "description": HM[1], "url": URL + HUB, "inLanguage": list(L), "isAccessibleForFree": True, "teaches": "Sanskrit", "provider": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}
    shell(HUB, HM[0], HM[1], NAME, ("A full course from your first sentence to your first shloka", "पहले वाक्य से पहले श्लोक तक, पूरा पाठ्यक्रम", "પહેલા વાક્યથી પહેલા શ્લોક સુધી, આખો અભ્યાસક્રમ"), "संस्कृतं वदामि", "\n".join(b), acts=acts, ld=ld)
HM = ("Learn Sanskrit Free: Speak, Read and Write, Step by Step", "A free Sanskrit course for beginners: speak first, learn the rule after, and read real Gita verses. Lessons and exercises in English, Hindi and Gujarati.")
TM = ("Sanskrit Revision Test: Mixed Questions From All Lessons", "Twelve mixed Sanskrit questions at a time from all the lessons: endings, cases, tenses and sandhi. In English, Hindi and Gujarati.")

def test():
    qs = []; 
    for P in ORDER:
        qn = [0]
        for s in P["secs"]:
            for x in s["b"]:
                if x[0][0] == "Q": qn[0] += 1; k = "%s-%d" % (P["slug"].split("-lesson-")[-1].split("-")[0] if "-lesson-" in P["slug"] else P["slug"][9:], qn[0]); qs.append(question(x, k, "&nbsp;").replace("a-" + k, "t-" + k).replace('<div class="sn-q"', '<div class="sn-q" data-f="%s" hidden' % (NO(P["file"][:2]) or 12 * (P["file"][:2] == "13")), 1))
    pick = "".join('<option value="%d">%s</option>' % (n, n) for n in range(1, 21) if "%02d" % (n if n < 13 else n + 1) in PAGES)
    b = [T(("Up to twelve questions, chosen afresh each time from the lessons you have finished. Move on when you miss no more than two.", "हर बार नए चुने बारह तक प्रश्न, उन पाठों से जो आपने पूरे किए हैं। दो से ज़्यादा ग़लत न हों, तब आगे बढ़िए।", "દર વખતે નવા પસંદ કરેલા બાર સુધી પ્રશ્ન, તમે પૂરા કરેલા પાઠમાંથી. બેથી વધુ ખોટા ન હોય ત્યારે આગળ વધો."), "p", "lead"),
         '<div class="sn-row sn-ts"><label for="sn-up">%s</label><select id="sn-up">%s</select><button type="button" class="sn-btn" id="sn-new">%s</button><strong id="sn-sc" aria-live="polite"></strong></div>' % (T(("Lessons 1 to", "पाठ 1 से", "પાઠ 1 થી")), pick, T(("New questions", "नए प्रश्न", "નવા પ્રશ્નો"))), '<div id="sn-test">%s</div>' % "".join(qs), CARE]
    shell("sanskrit-revision-test.html", TM[0], TM[1], ("Revision test", "पुनरावृत्ति परीक्षा", "પુનરાવર્તન કસોટી"), ("Mix the lessons and see what has stayed", "पाठ मिलाइए और देखिए क्या याद रहा", "પાઠ ભેળવો અને જુઓ શું યાદ રહ્યું"), "परीक्षा", "\n".join(b))
    return len(qs)

hub()
for i, P in enumerate(ORDER): lesson(i, P)
nt = test() if len(PAGES) > 6 else 0

# ---------- links, sitemap, search ----------
if "--draft" not in sys.argv:
    PT = {"en": (NAME[0], "Learn to read the verses yourself. A free course from first sentences to the Gita.", "Open the course", ""),
          "hi": (NAME[1], "श्लोक स्वयं पढ़ना सीखिए। पहले वाक्यों से गीता तक, मुफ़्त पाठ्यक्रम।", "पाठ्यक्रम खोलें", "?lang=hi"),
          "gu": (NAME[2], "શ્લોક જાતે વાંચતાં શીખો. પહેલાં વાક્યોથી ગીતા સુધી, મફત અભ્યાસક્રમ.", "અભ્યાસક્રમ ખોલો", "?lang=gu")}
    def ptr(l, tri=False):  # one strip above the footer, own colours, so it needs no extra style sheet
        n, d, c, qs = PT[l]
        return '<div class="container%s" lang="%s"><div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;background:#EAF6F5;border-top:4px solid #0A6268;border-radius:0 0 10px 10px;padding:20px 24px;margin:0 0 40px"><p style="margin:0;flex:1 1 260px;color:#1D3A3D"><strong style="color:#07474C">%s</strong><br>%s</p><a href="%s%s" style="background:#0A6268;color:#fff;border-radius:6px;padding:12px 20px;font-weight:600">%s</a></div></div>' % (" l-" + l if tri else "", l, n, d, HUB, qs, c)
    PAGES = {"sanatan-dharma-knowledge": "", "sanatan-bhagavad-gita": "", "sanatan-daily-shlokas-mantras": "", "bright-kids-corner": "en", "bright-kids-corner-hindi": "hi", "bright-kids-corner-gujarati": "gu",
             "bright-kids-12-15-years": "en", "bright-kids-12-15-years-hindi": "hi", "bright-kids-12-15-years-gujarati": "gu"}
    nm = 0; sg = r'([ \t]*)<a class="dropdown-item" href="sanatan-dharma-knowledge\.html">[^\n]*\n'; item = '<a class="dropdown-item" href="%s">%s</a>' % (HUB, NAME[0])
    for f in sorted(os.listdir(SITE)):
        if not f.endswith(".html"): continue
        t = o = rd(f)
        if not re.search(r'<body class="theme-clinic[^"]*"', t): continue
        if item not in t: t = re.sub(sg, lambda k: k.group(0) + k.group(1) + item + "\n", t, count=1)
        nm += item in t
        if f[:-5] in PAGES:
            l = PAGES[f[:-5]]; t = re.sub(r"<!-- sn:ptr -->.*?<!-- /sn:ptr -->\n", "", t, flags=re.S); foot = '<footer class="ftco-footer">'; assert t.count(foot) == 1
            t = t.replace(foot, "<!-- sn:ptr -->" + (ptr(l) if l else "".join(ptr(x, True) for x in PT)) + "<!-- /sn:ptr -->\n" + foot)
        if t != o: wr(f, t)
    t = rd("patientzone.html")
    if 'class="intl-card" href="%s"' % HUB not in t:
        k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in t
        wr("patientzone.html", t.replace(k, '<a class="intl-card" href="%s"><strong>%s</strong><span>A free course from first sentences to Gita verses, in English, Hindi and Gujarati</span></a>\n          ' % (HUB, NAME[0]) + k, 1))
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for u, t, d in [(HUB,) + HM] + [(P["slug"] + ".html", P["title"], P["desc"]) for P in ORDER] + ([("sanskrit-revision-test.html",) + TM] if nt else []):
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=t, desc=d)
        else: ix.append({"title": t, "url": u, "desc": d})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n"); print("menus", nm)
print("lessons", len(ORDER), "exercises", sum(P["nq"] for P in ORDER), "test", nt, "Sanskrit strings", len(set(USED)))
