#!/usr/bin/env python3
"""Sanatan Gyan Corner (clinic side, not RPC Rounds): one main page and one page per text or topic, in English, Hindi and Gujarati.
Run from anywhere:  python3 -I _dev/tools/build_sanatan.py <site>
Text: _dev/work/sanatan/NN-*.txt, and one file per full page in _dev/work/sanatan/detail/ (format in README.txt). Header and footer come from child-eye-test-age-guide.html.
Writes sanatan-*.html and js/sanatan-index.json; adds the sidebar card and the More-menu line to clinic pages, a card on
patientzone.html, and sitemap and search entries. Safe to run again.
js/sanatan.js and css/sanatan.css are edited by hand: bump VER after a change.
The January to December page (sanatan-festivals-january-to-december.html) comes from _dev/work/sanatan/year/; it gives tithis and usual months, never dates of one year, so it needs no yearly update."""
import glob, html, json, os, re, sys, unicodedata

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/sanatan")
VER = "20261227"; DAY = "2026-12-27"; URL = "https://www.sadbhaavclinic.com/"
HUB = "sanatan-dharma-knowledge.html"
NAME = ("Sanatan Gyan Corner", "सनातन ज्ञान कॉर्नर", "સનાતન જ્ઞાન કોર્નર")
L = ("en", "hi", "gu")
e = lambda s: html.escape(s, False)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)

def tri(s, where=""):
    p = [x.strip() for x in s.split("||")]
    if re.fullmatch(r"[\d.,]+", s.strip()): p = [s.strip()] * 3
    assert len(p) == 3 and all(p), "needs three languages: %s %r" % (where, s[:80])
    return tuple(p)
def T(t, tag="span"):
    if len(set(t)) == 1: return e(t[0])
    return "".join('<%s class="l-%s" lang="%s">%s</%s>' % (tag, l, l, e(x), tag) for l, x in zip(L, t))

# ---------- Sanskrit line: Devanagari, Gujarati letters, and roman (IAST) ----------
CONS = dict(zip("कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळ", "k kh g gh ṅ c ch j jh ñ ṭ ṭh ḍ ḍh ṇ t th d dh n p ph b bh m y r l v ś ṣ s h ḷ".split()))
VOW = dict(zip("अआइईउऊऋएऐओऔ", "a ā i ī u ū ṛ e ai o au".split())); SIGN = dict(zip("ािीुूृॄेैोौ", "ā i ī u ū ṛ ṝ e ai o au".split()))
def roman(s):
    out = ""; s = s.replace("ॐ", "oṃ").replace("\u095c", "ड").replace("\u095d", "ढ").replace("\u093c", "")
    for i, c in enumerate(s):
        n = s[i + 1] if i + 1 < len(s) else ""
        if c in CONS: out += CONS[c] + ("" if n in SIGN or n == "्" else "a")
        elif c in SIGN: out += SIGN[c]
        elif c in VOW: out += VOW[c]
        elif c in "ंँ": out += "ṃ"
        elif c == "ः": out += "ḥ"
        elif c == "ऽ": out += "'"
        elif c == "।": out += "|"
        elif c == "॥": out += "||"
        elif c == "्": pass
        else: out += c
    assert not re.search("[\u0900-\u097f]", out), out
    return out
def gujarati(s):
    s = s.replace("\u095c", "ड").replace("\u095d", "ढ").replace("\u093c", "")  # Gujarati writes no dot under these letters
    return "".join(chr(ord(c) + 0x180) if 0x900 <= ord(c) <= 0x97f and c not in "।॥" else c for c in s)
def verse(s, r):
    s = re.sub(r" ([।॥])", "\u00a0\\1", s)  # keep the closing bars with the last word
    if re.search("[\u0a80-\u0aff]", s): return '<p class="sg-verse"><span lang="gu">%s</span><small lang="gu-Latn" class="l-en">%s</small></p>' % (e(s), e(r))
    return '<p class="sg-verse"><span class="l-en" lang="sa">%s<small lang="sa-Latn">%s</small></span><span class="l-hi" lang="sa">%s</span><span class="l-gu" lang="sa-Gujr">%s</span></p>' % (e(s), e(r or roman(s)), e(s), e(gujarati(s)))

# ---------- read the text files ----------
def slugify(s):
    s = unicodedata.normalize("NFD", s.lower()); return re.sub(r"[^a-z0-9]+", "-", "".join(c for c in s if ord(c) < 128)).strip("-")[:50]
def parse(f):
    P = {"facts": [], "secs": [], "src": []}; it = None; ids = set()
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (os.path.basename(f), n)
        if not line.strip(): continue
        k, v = line.split(" ", 1)
        if k in ("@slug", "@group", "@glyph"): P[k[1:]] = v.strip()
        elif k in ("@name", "@sub", "@lead"): P[k[1:]] = tri(v, w)
        elif k == "@fact": a, b = v.split("::"); P["facts"].append((tri(a, w), tri(b, w)))
        elif k == "@src": P["src"].append(tuple(x.strip() for x in v.split(" | ")))
        elif k == "#": P["secs"].append({"t": tri(v, w), "intro": None, "items": []})
        elif k == "~": P["secs"][-1]["intro"] = tri(v, w)
        elif k == "*":
            it = {"t": tri(v, w), "parts": []}; i = slugify(it["t"][0]) or "item"
            while i in ids: i += "-2"
            ids.add(i); it["id"] = i; P["secs"][-1]["items"].append(it)
        elif k == "%r": it["parts"][-1][2] = v
        elif k == "%": it["parts"].append(["%", v, None])
        elif k in "-+>": it["parts"].append([k, tri(v, w), None])
        elif k == "@link": it["parts"].append(["@", v.strip(), None])
        else: raise SystemExit("unknown line " + w)
    return P
PAGES = [parse(f) for f in sorted(glob.glob(os.path.join(SRC, "[0-9]*.txt")))]
BY = {p["slug"]: p for p in PAGES}; NITEMS = sum(len(s["items"]) for p in PAGES for s in p["secs"])

# ---------- full pages: one text each, linked from its short entry ----------
STD = {"#life": ("Using it in ordinary life", "रोज़ के जीवन में", "રોજના જીવનમાં"), "#home": ("To talk about at home", "घर में चर्चा के लिए", "ઘરમાં ચર્ચા માટે"),
       "#wrong": ("Often misunderstood", "अक्सर होने वाली ग़लतफ़हमियाँ", "ઘણી વાર થતી ગેરસમજ"), "#ask": ("Questions people ask", "लोग जो पूछते हैं", "લોકો જે પૂછે છે"),
       "#who": ("What each one teaches", "हर पात्र क्या सिखाता है", "દરેક પાત્ર શું શીખવે છે")}
def parse_full(f):  # one file may hold several pages, each starting at its @slug line
    out = []; P = None
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (os.path.basename(f), n)
        if not line.strip(): continue
        if line.startswith("@slug "): P = {"facts": [], "secs": [], "src": [], "note": None}; out.append(P)
        if line.strip() in STD: P["secs"].append({"t": STD[line.strip()], "b": []}); continue
        k, v = line.split(" ", 1)
        if k in ("@slug", "@parent", "@title", "@desc"): P[k[1:]] = v.strip()
        elif k in ("@name", "@sub", "@lead", "@note"): P[k[1:]] = tri(v, w)
        elif k == "@fact": a, b = v.split("::"); P["facts"].append((tri(a, w), tri(b, w)))
        elif k == "@src": P["src"].append(tuple(x.strip() for x in v.split(" | ")))
        elif k == "#": P["secs"].append({"t": tri(v, w), "b": []})
        elif k == "%r": P["secs"][-1]["b"][-1][2] = v
        elif k in ("%", "@link"): P["secs"][-1]["b"].append([k, v.strip(), None])
        elif k in "=:.?!*-+>": P["secs"][-1]["b"].append([k, tri(v, w), None])
        else: raise SystemExit("unknown line " + w)
    for P in out:
        if not P["desc"].endswith("Gujarati."): P["desc"] += " English, Hindi and Gujarati."
    return out
FULL = [p for f in sorted(glob.glob(os.path.join(SRC, "detail", "*.txt"))) for p in parse_full(f)]
order = {"%s#%s" % (p["slug"], i["id"]): (a, b, c) for a, p in enumerate(PAGES) for b, s in enumerate(p["secs"]) for c, i in enumerate(s["items"])}
for f in FULL: assert f["parent"] in order, f["parent"]
FULL.sort(key=lambda f: order[f["parent"]]); FBY = {f["parent"]: f for f in FULL}; FSL = {f["slug"]: f for f in FULL}
assert len(FBY) == len(FSL) == len(FULL)

GROUP = [  # key, colour, soft colour, title, one line
 ("shruti", "#7A1F24", "#F5EBD5", ("Shruti: what was heard", "श्रुति: जो सुना गया", "શ્રુતિ: જે સાંભળ્યું"),
  ("The Vedas and Upanishads. The highest authority, received by the rishis.", "वेद और उपनिषद। सर्वोच्च प्रमाण, जो ऋषियों को प्राप्त हुए।", "વેદ અને ઉપનિષદ. સર્વોચ્ચ પ્રમાણ, જે ઋષિઓને પ્રાપ્ત થયાં.")),
 ("itihasa", "#87421A", "#F5EBD5", ("Itihasa: the two great epics", "इतिहास: दो महान महाकाव्य", "ઇતિહાસ: બે મહાન મહાકાવ્ય"),
  ("Dharma shown through the lives of people, with the Gita at its heart.", "मनुष्यों के जीवन से दिखाया गया धर्म, जिसके हृदय में गीता है।", "માણસોના જીવનથી બતાવેલો ધર્મ, જેના હૃદયમાં ગીતા છે.")),
 ("purana", "#6F5310", "#F5EBD5", ("Puranas: the ancient stories", "पुराण: प्राचीन कथाएँ", "પુરાણ: પ્રાચીન કથાઓ"),
  ("Deep ideas told as stories of gods, kings and devotees.", "देवताओं, राजाओं और भक्तों की कथाओं में कहे गए गहरे विचार।", "દેવો, રાજાઓ અને ભક્તોની કથાઓમાં કહેલા ઊંડા વિચાર.")),
 ("darshana", "#3B4566", "#F5EBD5", ("Darshana: philosophy", "दर्शन: तत्त्वज्ञान", "દર્શન: તત્ત્વજ્ઞાન"),
  ("Careful reasoning about the self, the world and God.", "आत्मा, जगत और ईश्वर पर सूक्ष्म विचार।", "આત્મા, જગત અને ઈશ્વર વિશે સૂક્ષ્મ વિચાર.")),
 ("smriti", "#46592F", "#F5EBD5", ("Smriti and Niti: law and wise living", "स्मृति और नीति: विधि और व्यवहार-ज्ञान", "સ્મૃતિ અને નીતિ: કાયદો અને વ્યવહાર-જ્ઞાન"),
  ("Guidance written by people for their own time, to be read with judgement.", "मनुष्यों द्वारा अपने समय के लिए लिखा मार्गदर्शन, जिसे विवेक से पढ़ना चाहिए।", "માણસોએ પોતાના સમય માટે લખેલું માર્ગદર્શન, જે વિવેકથી વાંચવું જોઈએ.")),
 ("agama", "#603759", "#F5EBD5", ("Agama and Tantra: temple and practice", "आगम और तंत्र: मंदिर और साधना", "આગમ અને તંત્ર: મંદિર અને સાધના"),
  ("How temples are built, and how worship is done.", "मंदिर कैसे बनते हैं और पूजा कैसे होती है।", "મંદિર કેવી રીતે બને છે અને પૂજા કેવી રીતે થાય છે.")),
 ("bhakti", "#8A3048", "#F5EBD5", ("Bhakti literature: songs of the saints", "भक्ति साहित्य: संतों की वाणी", "ભક્તિ સાહિત્ય: સંતોની વાણી"),
  ("The same truth in the language of the people, from Tamil land to Gujarat.", "वही सत्य जन-भाषा में, तमिल प्रदेश से गुजरात तक।", "એ જ સત્ય લોકભાષામાં, તમિલ પ્રદેશથી ગુજરાત સુધી.")),
 ("living", "#285A5C", "#F5EBD5", ("Living it: ideas, days and places", "जीवन में: विचार, दिन और स्थान", "જીવનમાં: વિચાર, દિવસો અને સ્થાનો"),
  ("Core ideas, sanskars, festivals, deities, daily shlokas and tirths.", "मूल विचार, संस्कार, त्योहार, देवता, दैनिक श्लोक और तीर्थ।", "મૂળ વિચાર, સંસ્કાર, તહેવાર, દેવતા, દૈનિક શ્લોક અને તીર્થ.")),
]
GR = {g[0]: g for g in GROUP}
assert all(p["group"] in GR for p in PAGES)
# title and description for search engines
META = {
 "sanatan-vedas": ("The Four Vedas Explained Simply: Rig, Yajur, Sama, Atharva", "The four Vedas in short: what each contains, its four layers, famous hymns and how they survived by memory. In English, Hindi and Gujarati."),
 "sanatan-vedangas-upavedas": ("Six Vedangas and Four Upavedas in Simple Words", "Shiksha, Vyakarana, Chhandas, Nirukta, Jyotisha, Kalpa, and the Upavedas from Ayurveda to Arthashastra. In English, Hindi and Gujarati."),
 "sanatan-upanishads": ("Principal Upanishads: Summary and Key Teaching of Each", "Isha to Brihadaranyaka: what each principal Upanishad teaches, the four mahavakyas and the list of 108 by Veda. In English, Hindi and Gujarati."),
 "sanatan-ramayana": ("Ramayana Summary: Seven Kandas, Characters and Lessons", "The Ramayana in seven short parts, what each character teaches, and the many Ramayanas of India. In English, Hindi and Gujarati."),
 "sanatan-mahabharata": ("Mahabharata Summary: All 18 Parvas, Characters, Lessons", "The Mahabharata parva by parva, what each character teaches, and the Yaksha's questions to ask at home. In English, Hindi and Gujarati."),
 "sanatan-bhagavad-gita": ("Bhagavad Gita: All 18 Chapters Summarised", "One clear idea from each of the 18 chapters of the Gita, key shlokas, and which verses to read on a hard day. In English, Hindi and Gujarati."),
 "sanatan-puranas": ("The 18 Puranas: Names, Shlokas and Summary of Each", "All 18 Mahapuranas with traditional shloka counts, what each one holds and its key lesson. In English, Hindi and Gujarati."),
 "sanatan-bhagavat-purana": ("Shrimad Bhagavat: Summary of the 12 Skandhas", "What each of the twelve skandhas tells, from Parikshit's seven days to Krishna and Uddhava. In English, Hindi and Gujarati."),
 "sanatan-six-darshanas": ("Six Darshanas and the Eight Limbs of Yoga, Simply", "Nyaya, Vaisheshika, Sankhya, Yoga, Mimamsa and Vedanta, with Patanjali's eight limbs. In English, Hindi and Gujarati."),
 "sanatan-vedanta": ("Vedanta Schools Compared: Advaita, Dvaita and More", "Advaita, Vishishtadvaita, Dvaita, Pushtimarg and others compared in plain words, with key terms. In English, Hindi and Gujarati."),
 "sanatan-smriti-niti": ("Smriti and Niti Texts: Manusmriti to Panchatantra", "Smritis read honestly, and the wisdom of Vidura, Chanakya, Panchatantra and Tirukkural. In English, Hindi and Gujarati."),
 "sanatan-agamas-tantra": ("Agamas and Tantra: The Meaning of Temple Worship", "Shaiva, Vaishnava and Shakta traditions, and the meaning of murti, garbhagriha, pradakshina and aarti. In English, Hindi and Gujarati."),
 "sanatan-bhakti-saints": ("Bhakti Saints of India: Narsinh, Mira, Kabir, Tulsi", "Saint-poets of Gujarat, North India, Maharashtra, the South and East, and what they taught. In English, Hindi and Gujarati."),
 "sanatan-core-ideas": ("Dharma, Karma, Moksha: Core Ideas in Plain Words", "Dharma, karma, rebirth, moksha, the four aims, gunas, yugas and the truth about 33 crore gods. In English, Hindi and Gujarati."),
 "sanatan-16-sanskars": ("16 Sanskars: List, Order and Meaning", "The sixteen sanskars from Garbhadhana to Antyeshti, what each means and what to keep in mind today. In English, Hindi and Gujarati."),
 "sanatan-festivals-vrats": ("Hindu Festivals and Vrats: Meaning Through the Year", "Uttarayan to Dev Diwali, Ekadashi and other vrats: when they fall, what they teach and how to stay safe. In English, Hindi and Gujarati."),
 "sanatan-deities-avatars": ("Hindu Deities, Dashavatara and Navadurga: Meaning", "How to read the symbols of the deities, the ten avatars of Vishnu and the nine forms of Durga. In English, Hindi and Gujarati."),
 "sanatan-daily-shlokas-mantras": ("Daily Shlokas and Mantras With Meaning", "Shlokas for morning, study, meals, difficulty and night, with Sanskrit text and plain meaning. In English, Hindi and Gujarati."),
 "sanatan-tirths-pilgrimage": ("12 Jyotirlingas, Char Dham and Other Sacred Places", "Jyotirlingas with their places, Char Dham, Shakti Peeths, seven cities, seven rivers and the Kumbh. In English, Hindi and Gujarati."),
}
HUBMETA = ("Vedas to Vedanta: Sanatan Dharma in Simple Words", "Vedas, Upanishads, Ramayana, Mahabharata, Gita, 18 Puranas and Vedanta, sorted and summarised in plain English, Hindi and Gujarati.")
assert set(META) == set(BY), set(META) ^ set(BY)

# ---------- shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
EARLY = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
BAR = ('<div class="sg-bar"><div>%s</div><div class="sg-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button>'
       '<button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div>\n')

def shell(slug, title, desc, name, sub, actions, body, style="", up=None):
    assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    q = lambda s: html.escape(s)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h = re.sub(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1)
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/sanatan-corner.jpg").replace(URL + "child-eye-test-age-guide.html", URL + slug)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/sanatan.css?v=%s">\n    %s' % (VER, EARLY))
    crumbs = [("Home", "index.html"), (NAME[0], HUB)] + ([(up["name"][0], up["slug"] + ".html")] if up else []) + ([(name[0], slug)] if slug != HUB else [])
    ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + u} for i, (n, u) in enumerate(crumbs)]}
    lr = {"@context": "https://schema.org", "@type": "LearningResource", "name": title, "description": desc, "url": URL + slug, "inLanguage": list(L), "isAccessibleForFree": True,
          "learningResourceType": "Summary", "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in (ld, lr)) + "  " + h[z:]
    cr = '<span class="mr-2"><a href="index.html">%s <i class="fa fa-chevron-right"></i></a></span> ' % T(("Home", "मुखपृष्ठ", "મુખ્ય પેજ"))
    step = '<span class="mr-2"><a href="%s">%s <i class="fa fa-chevron-right"></i></a></span> '
    cr += "<span>%s</span>" % T(NAME) if slug == HUB else step % (HUB, T(NAME)) + (step % (up["slug"] + ".html", T(up["name"])) if up else "") + "<span>%s</span>" % T(name)
    hero = ('<section class="hero-wrap hero-wrap-2 sg-hero" style="background-image: url(\'images/sanatan-banner.svg?v=%s\');">\n      <div class="overlay"></div>\n      <div class="container">\n'
            '        <div class="row no-gutters slider-text align-items-end justify-content-center">\n          <div class="col-md-9 mb-5 text-center">\n            <p class="breadcrumbs mb-0">%s</p>\n'
            '            <h1 class="mb-0 bread">%s</h1>\n            <h2 class="mb-0 bread h3">%s</h2>\n            <div class="cr-hero-actions">%s</div>\n          </div>\n        </div>\n      </div>\n    </section>\n') % (VER, cr, T(name), T(sub), actions)
    s = '<script src="js/site-extras.js'; assert s in FOOT
    wr(slug, h + hero + '\n<section class="ftco-section pt-4">\n<div class="container sg"%s>\n' % style + body + "\n</div>\n</section>\n" + FOOT.replace(s, '<script src="js/sanatan.js?v=%s" defer></script>\n%s' % (VER, s), 1))

def btn(href, t, kind="primary"): return '<a class="cr-btn cr-btn-%s" href="%s">%s</a>' % (kind, href, T(t))
CARE = '<div class="sg-care">%s%s</div>' % (
  T(("These are summaries for learning, not a substitute for the texts or for a teacher. Traditions tell some things differently, and we try to say so.",
     "ये सीखने के लिए संक्षिप्त सार हैं, मूल ग्रंथ या गुरु का विकल्प नहीं। कुछ बातें अलग-अलग परंपराओं में अलग कही जाती हैं, और हम यह बताने का प्रयास करते हैं।",
     "આ શીખવા માટેના ટૂંકા સાર છે, મૂળ ગ્રંથ કે ગુરુનો વિકલ્પ નથી. કેટલીક વાતો જુદી જુદી પરંપરામાં જુદી રીતે કહેવાય છે, અને અમે તે જણાવવાનો પ્રયત્ન કરીએ છીએ."), "p"),
  "".join('<p class="l-%s" lang="%s">%s</p>' % (l, l, x) for l, x in zip(L, (
     'Found a mistake? Please write to <a href="mailto:sadbhaavclinic@gmail.com?subject=Sanatan%20Gyan%20Corner">sadbhaavclinic@gmail.com</a>.',
     'कोई भूल दिखे तो कृपया <a href="mailto:sadbhaavclinic@gmail.com?subject=Sanatan%20Gyan%20Corner">sadbhaavclinic@gmail.com</a> पर लिखें।',
     'કોઈ ભૂલ દેખાય તો કૃપા કરી <a href="mailto:sadbhaavclinic@gmail.com?subject=Sanatan%20Gyan%20Corner">sadbhaavclinic@gmail.com</a> પર લખો.'))))

READ = ("Read the full page", "पूरा पेज पढ़ें", "આખું પેજ વાંચો")
def page(n, p):
    g = GR[p["group"]]; b = [BAR % ('<a href="%s">%s</a>' % (HUB, T(("All topics", "सभी विषय", "બધા વિષય"))))]
    b.append(T(p["lead"], "p").replace('class="l-', 'class="lead l-'))
    b.append('<dl class="sg-facts">%s</dl>' % "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (T(a), T(v)) for a, v in p["facts"]))
    if p["slug"] == "sanatan-festivals-vrats": b.append(YCARD % "")
    b.append('<nav class="sg-jump" aria-label="On this page">%s</nav>' % "".join('<a href="#s%d">%s</a>' % (i, T(s["t"])) for i, s in enumerate(p["secs"], 1)))
    for i, s in enumerate(p["secs"], 1):
        b.append('<h2 id="s%d">%s</h2>' % (i, T(s["t"])) + (T(s["intro"], "p") if s["intro"] else "") + '<div class="sg-list">')
        for it in s["items"]:
            o = '<article class="sg-item" id="%s"><h3>%s</h3>' % (it["id"], T(it["t"]))
            for k, v, r in it["parts"]:
                if k == "%": o += verse(v, r)
                elif k == "@": assert v in BY, v; o += '<p class="sg-more"><a href="%s.html">%s</a></p>' % (v, T(("Open the page", "पेज खोलें", "પેજ ખોલો")))
                else: o += T(v, "p").replace('class="l-', 'class="%sl-' % {"-": "", "+": "sg-key ", ">": "sg-note "}[k])
            f = FBY.get(p["slug"] + "#" + it["id"])
            if f: o += '<p class="sg-more"><a class="sg-full" href="%s.html">%s</a></p>' % (f["slug"], T(READ))
            b.append(o + "</article>")
        b.append("</div>")
    b.append('<h2 id="sources">%s</h2><ul class="sg-src">%s</ul>' % (T(("Read further", "आगे पढ़ें", "વધુ વાંચો")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (html.escape(u), e(t)) for t, u in p["src"])))
    b.append(CARE)
    pv = PAGES[n - 1] if n else None; nx = PAGES[n + 1] if n + 1 < len(PAGES) else None
    nav = lambda q, w: '<a href="%s.html">%s: %s</a>' % (q["slug"], T(w), T(q["name"])) if q else '<a href="%s">%s</a>' % (HUB, T(("All topics", "सभी विषय", "બધા વિષય")))
    b.append('<nav class="sg-pn" aria-label="Other topics">%s%s</nav>' % (nav(pv, ("Before", "पिछला", "પાછલું")), nav(nx, ("Next", "अगला", "આગળ"))))
    acts = btn("#s1", ("Start reading", "पढ़ना शुरू करें", "વાંચવાનું શરૂ કરો")) + btn(HUB, ("All topics", "सभी विषय", "બધા વિષય"), "ghost")
    t, d = META[p["slug"]]
    shell(p["slug"] + ".html", t, d, p["name"], p["sub"], acts, "\n".join(b), ' style="--g:%s;--s:%s"' % (g[1], g[2]))

def full(n, f):
    p = BY[f["parent"].split("#")[0]]; g = GR[p["group"]]; cls = lambda t, c: T(t, "p").replace('class="l-', 'class="%s l-' % c)
    b = [BAR % ('<a href="%s.html">%s</a>' % (p["slug"], T(p["name"])))]
    b.append(cls(f["lead"], "lead"))
    b.append('<dl class="sg-facts">%s</dl>' % "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (T(a), T(v)) for a, v in f["facts"]))
    b.append('<div class="sg-doc"><nav class="sg-toc" aria-label="On this page"><b>%s</b><ol>%s</ol></nav>' % (T(("On this page", "इस पेज पर", "આ પેજ પર")), "".join('<li><a href="#s%d">%s</a></li>' % (i, T(s["t"])) for i, s in enumerate(f["secs"], 1))))
    b.append('<div class="sg-read">')
    for i, s in enumerate(f["secs"], 1):
        b.append('<h2 id="s%d">%s</h2>' % (i, T(s["t"]))); B = s["b"]; j = 0
        while j < len(B):
            k, v, r = B[j]; run = lambda ks: next((x for x in range(j, len(B)) if B[x][0] not in ks), len(B))
            if k == "%":  # one or more verses, then the meaning
                z = run("%"); o = "".join(verse(x[1], x[2]) for x in B[j:z]); o = re.sub("(\u00a0[।|]) (?=[^।|])", r"\1<br>", o)
                assert B[z][0] == ":", (f["slug"], v); b.append('<div class="sg-shloka">%s%s</div>' % (o, T(B[z][1], "p"))); j = z + 1; continue
            if k == ".": z = run("."); b.append("<ul>%s</ul>" % "".join("<li>%s</li>" % T(x[1]) for x in B[j:z])); j = z; continue
            if k == "*":
                z = run("*-+"); o = ""
                for x in B[j:z]: o += ("</article>" if o else "") + '<article class="sg-item"><h3>%s</h3>' % T(x[1]) if x[0] == "*" else cls(x[1], "sg-key") if x[0] == "+" else T(x[1], "p")
                b.append('<div class="sg-list">%s</article></div>' % o); j = z; continue
            if k == "?": assert B[j + 1][0] == "!"; b.append("<details><summary>%s</summary>%s</details>" % (T(v), T(B[j + 1][1], "p"))); j += 2; continue
            if k == "@link": b.append('<p class="sg-more"><a href="%s.html">%s</a></p>' % (v, T((FSL.get(v) or BY[v])["name"])))
            else: b.append({"=": lambda: T(v, "p"), "+": lambda: cls(v, "sg-key"), ">": lambda: cls(v, "sg-note")}[k]())
            j += 1
    b.append("</div></div>")
    if p["slug"] == "sanatan-festivals-vrats": b.append(YCARD % next(("#" + x["id"] for x in FEST if x["page"] == f["slug"]), ""))
    if f["note"]: b.append(cls(f["note"], "sg-small"))
    b.append('<h2 id="sources">%s</h2><ul class="sg-src">%s</ul>' % (T(("Sources and further reading", "स्रोत और आगे पढ़ें", "સ્રોત અને વધુ વાંચન")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (html.escape(u), e(t)) for t, u in f["src"])))
    b.append(CARE)
    sib = [x for x in FULL if x["parent"].split("#")[0] == p["slug"]]; k = sib.index(f); nav = lambda q, w: '<a href="%s.html">%s: %s</a>' % (q["slug"], T(w), T(q["name"]))
    o = nav(sib[k - 1], ("Before", "पिछला", "પાછલું")) if k else ""
    o += '<a href="%s.html">%s</a>' % (p["slug"], T(p["name"])); o += nav(sib[k + 1], ("Next", "अगला", "આગળ")) if k + 1 < len(sib) else '<a href="%s">%s</a>' % (HUB, T(("All topics", "सभी विषय", "બધા વિષય")))
    b.append('<nav class="sg-pn" aria-label="Other pages">%s</nav>' % o)
    acts = btn("#s1", ("Start reading", "पढ़ना शुरू करें", "વાંચવાનું શરૂ કરો")) + btn(p["slug"] + ".html", p["name"], "ghost")
    shell(f["slug"] + ".html", f["title"], f["desc"], f["name"], f["sub"], acts, "\n".join(b), ' style="--g:%s;--s:%s"' % (g[1], g[2]), p)

def hub():
    b = [BAR % ('<a href="#all-topics">%s</a>' % T(("The whole map", "पूरा मानचित्र", "આખો નકશો")))]
    b.append(T(("So many names: Veda, Upanishad, Purana, Gita, Vedanta. Which is which, and what does each one say? This corner sorts them all and gives the essence of each in a few lines, with a full page where there is more to tell, for anyone who is curious.",
                "इतने सारे नाम: वेद, उपनिषद, पुराण, गीता, वेदांत। कौन क्या है, और क्या कहता है? यह कॉर्नर सबको वर्गों में रखकर हर एक का सार कुछ पंक्तियों में देता है, और जहाँ कहने को अधिक है वहाँ पूरा पेज, हर जिज्ञासु के लिए।",
                "આટલાં બધાં નામ: વેદ, ઉપનિષદ, પુરાણ, ગીતા, વેદાંત. કયું શું છે, અને શું કહે છે? આ કોર્નર બધાને વર્ગોમાં ગોઠવીને દરેકનો સાર થોડી પંક્તિઓમાં આપે છે, અને જ્યાં કહેવાનું વધુ છે ત્યાં આખું પેજ, દરેક જિજ્ઞાસુ માટે."), "p").replace('class="l-', 'class="lead l-'))
    n = (len(PAGES), NITEMS, len(FULL))
    b.append(T(("%d topics, %d short entries and %d full pages, each in English, Hindi and Gujarati. Free, with no sign-in. Your language choice is remembered on this device." % n,
                "%d विषय, %d छोटे लेख और %d विस्तृत पेज, हर एक अंग्रेज़ी, हिंदी और गुजराती में। मुफ़्त, बिना लॉगिन। आपकी चुनी भाषा इसी डिवाइस पर याद रहती है।" % n,
                "%d વિષય, %d ટૂંકા લેખ અને %d વિગતવાર પેજ, દરેક અંગ્રેજી, હિન્દી અને ગુજરાતીમાં. મફત, લોગિન વિના. તમે પસંદ કરેલી ભાષા આ જ ડિવાઇસ પર યાદ રહે છે." % n), "p"))
    b.append('<div class="sg-find"><label for="sg-q">%s</label><input id="sg-q" type="search" autocomplete="off" data-index="js/sanatan-index.json?v=%s" placeholder="Karna, Katha, Navratri" data-en="Karna, Katha, Navratri" data-hi="कर्ण, कठ, नवरात्रि" data-gu="કર્ણ, કઠ, નવરાત્રિ" '
             'data-none-en="Nothing found. Try a shorter word." data-none-hi="कुछ नहीं मिला। छोटा शब्द आज़माएँ।" data-none-gu="કંઈ મળ્યું નહીં. ટૂંકો શબ્દ અજમાવો."><ul class="sg-hits" id="sg-hits" aria-live="polite"></ul></div>' % (
             T(("Find a name, text or festival", "कोई नाम, ग्रंथ या त्योहार खोजें", "કોઈ નામ, ગ્રંથ કે તહેવાર શોધો")), VER))
    b.append(YCARD % "")
    b.append('<h2 id="all-topics">%s</h2>' % T(("Everything, sorted", "सब कुछ, वर्गों में", "બધું, વર્ગોમાં")))
    for k, c, s, t, d in GROUP:
        b.append('<section class="sg-group" id="%s" style="--g:%s;--s:%s"><h3 class="sg-gh">%s</h3>%s<div class="sg-cards">%s</div></section>' % (k, c, s, T(t), T(d, "p"), "".join(
            '<a class="sg-card" href="%s.html"><span class="sg-gly" lang="sa" aria-hidden="true">%s</span><span><b>%s</b>%s</span></a>' % (p["slug"], e(p["glyph"]), T(p["name"]), T(p["sub"], "em")) for p in PAGES if p["group"] == k)))
    b.append('<h2 id="full">%s</h2>%s%s' % (T(("Read in full", "पूरा पढ़ें", "આખું વાંચો")),
        T(("These have a longer page of their own: the story or teaching part by part, key verses with meaning, and questions to talk about at home.", "इनके अपने विस्तृत पेज हैं: कथा या उपदेश क्रम से, मुख्य श्लोक अर्थ सहित, और घर में चर्चा के प्रश्न।", "આનાં પોતાનાં વિગતવાર પેજ છે: કથા કે ઉપદેશ ક્રમથી, મુખ્ય શ્લોક અર્થ સાથે, અને ઘરમાં ચર્ચા માટેના પ્રશ્નો."), "p"),
        "".join('<details class="sg-fg"><summary>%s <small>%d</small></summary><ul class="sg-fl">%s</ul></details>' % (T(p["name"]), len(fs), "".join('<li><a href="%s.html">%s</a></li>' % (f["slug"], T(f["name"])) for f in fs))
            for p in PAGES for fs in [[f for f in FULL if f["parent"].split("#")[0] == p["slug"]]] if fs)))
    b.append('<h2 id="start">%s</h2><div class="sg-paths">' % T(("Where should I begin?", "कहाँ से शुरू करूँ?", "ક્યાંથી શરૂ કરું?")))
    for t, sl in ((("I have ten minutes", "मेरे पास दस मिनट हैं", "મારી પાસે દસ મિનિટ છે"), ("sanatan-core-ideas", "sanatan-bhagavad-gita")),
                  (("With children", "बच्चों के साथ", "બાળકો સાથે"), ("sanatan-ramayana", "sanatan-daily-shlokas-mantras", "sanatan-festivals-vrats", "sanatan-deities-avatars")),
                  (("I want to go deep", "मैं गहराई में जाना चाहता/चाहती हूँ", "મારે ઊંડાણમાં જવું છે"), ("sanatan-vedas", "sanatan-upanishads", "sanatan-six-darshanas", "sanatan-vedanta"))):
        b.append('<div class="sg-item"><h3>%s</h3><ol>%s</ol></div>' % (T(t), "".join('<li><a href="%s.html">%s</a></li>' % (x, T(BY[x]["name"])) for x in sl)))
    b.append('</div>')
    b.append('<h2 id="fit">%s</h2><div class="sg-list">' % T(("How it all fits together", "सब आपस में कैसे जुड़ता है", "બધું એકબીજા સાથે કેવી રીતે જોડાય છે")))
    for t, d in (
        (("Shruti and Smriti", "श्रुति और स्मृति", "શ્રુતિ અને સ્મૃતિ"), ("Shruti (Vedas and Upanishads) is the root. Smriti in its wide sense is everything remembered and written later: epics, Puranas and law books.", "श्रुति (वेद और उपनिषद) मूल है। व्यापक अर्थ में स्मृति वह सब है जो बाद में स्मरण करके लिखा गया: महाकाव्य, पुराण और धर्मशास्त्र।", "શ્રુતિ (વેદ અને ઉપનિષદ) મૂળ છે. વ્યાપક અર્થમાં સ્મૃતિ એ બધું છે જે પછી સ્મરણ કરીને લખાયું: મહાકાવ્ય, પુરાણ અને ધર્મશાસ્ત્ર.")),
        (("Same truth, four ways of saying it", "एक सत्य, कहने के चार ढंग", "એક સત્ય, કહેવાની ચાર રીત"), ("The Vedas pray, the Upanishads ask, the epics show it in people's lives, and the Puranas tell it as stories.", "वेद प्रार्थना करते हैं, उपनिषद प्रश्न पूछते हैं, महाकाव्य उसे जीवन में दिखाते हैं, और पुराण कथा में कहते हैं।", "વેદ પ્રાર્થના કરે છે, ઉપનિષદ પ્રશ્ન પૂછે છે, મહાકાવ્યો તેને જીવનમાં બતાવે છે, અને પુરાણ કથામાં કહે છે.")),
        (("Where is the Gita?", "गीता कहाँ है?", "ગીતા ક્યાં છે?"), ("Inside the Mahabharata, so by class it belongs to Itihasa. It is honoured like an Upanishad, and it is one of the three sources of Vedanta.", "महाभारत के भीतर, इसलिए वर्ग से वह इतिहास में है। उसका आदर उपनिषद जैसा है, और वह वेदांत के तीन आधारों में से एक है।", "મહાભારતની અંદર, તેથી વર્ગ પ્રમાણે તે ઇતિહાસમાં છે. તેનો આદર ઉપનિષદ જેવો છે, અને તે વેદાંતના ત્રણ આધારમાંની એક છે.")),
        (("Many paths, no quarrel", "अनेक मार्ग, कोई झगड़ा नहीं", "અનેક માર્ગ, કોઈ ઝઘડો નહીં"), ("Schools and sampradayas disagree on real questions. This corner describes each in its own terms and does not rank them.", "दर्शन और संप्रदाय वास्तविक प्रश्नों पर असहमत हैं। यह कॉर्नर हर एक को उसी की दृष्टि से बताता है, किसी को ऊँचा-नीचा नहीं ठहराता।", "દર્શનો અને સંપ્રદાયો સાચા પ્રશ્નો પર અસહમત છે. આ કોર્નર દરેકને તેની પોતાની દૃષ્ટિએ વર્ણવે છે, કોઈને ઊંચા-નીચા ઠરાવતો નથી."))):
        b.append('<article class="sg-item"><h3>%s</h3>%s</article>' % (T(t), T(d, "p")))
    b.append("</div>")
    b.append('<div class="sg-care"><p>%s</p></div>' % T(("Everyone is welcome here, whatever they believe. This corner is for learning, and has no bearing on care at the clinic.", "यहाँ सबका स्वागत है, चाहे उनकी आस्था कुछ भी हो। यह कॉर्नर सीखने के लिए है, और क्लिनिक की सेवा से इसका कोई संबंध नहीं है।", "અહીં સૌનું સ્વાગત છે, તેમની આસ્થા ગમે તે હોય. આ કોર્નર શીખવા માટે છે, અને ક્લિનિકની સેવા સાથે તેનો કોઈ સંબંધ નથી.")))
    b.append(CARE)
    shell(HUB, HUBMETA[0], HUBMETA[1], NAME, ("Vedas, Upanishads, epics, Puranas and Vedanta, in a few clear lines each", "वेद, उपनिषद, महाकाव्य, पुराण और वेदांत, कुछ स्पष्ट पंक्तियों में", "વેદ, ઉપનિષદ, મહાકાવ્ય, પુરાણ અને વેદાંત, થોડી સ્પષ્ટ પંક્તિઓમાં"),
          btn("#all-topics", ("See all topics", "सभी विषय देखें", "બધા વિષય જુઓ")) + btn("#start", ("Where to begin", "कहाँ से शुरू करें", "ક્યાંથી શરૂ કરવું"), "ghost"), "\n".join(b))


# ---------- the festival year: _dev/work/sanatan/year/ (0-intro.txt in the full-page format, then the months) ----------
YDIR = os.path.join(SRC, "year"); KIDS = "kids-festival-activities"  # the kids' page is linked only when it is on the site
MON = (("January", "जनवरी", "જાન્યુઆરી"), ("February", "फ़रवरी", "ફેબ્રુઆરી"), ("March", "मार्च", "માર્ચ"), ("April", "अप्रैल", "એપ્રિલ"), ("May", "मई", "મે"), ("June", "जून", "જૂન"),
       ("July", "जुलाई", "જુલાઈ"), ("August", "अगस्त", "ઓગસ્ટ"), ("September", "सितंबर", "સપ્ટેમ્બર"), ("October", "अक्टूबर", "ઓક્ટોબર"), ("November", "नवंबर", "નવેમ્બર"), ("December", "दिसंबर", "ડિસેમ્બર"))
WD = (("Monday", "सोमवार", "સોમવાર"), ("Tuesday", "मंगलवार", "મંગળવાર"), ("Wednesday", "बुधवार", "બુધવાર"), ("Thursday", "गुरुवार", "ગુરુવાર"), ("Friday", "शुक्रवार", "શુક્રવાર"), ("Saturday", "शनिवार", "શનિવાર"), ("Sunday", "रविवार", "રવિવાર"))
def parse_year(f):  # * key | usual months 10,11 or a nearly fixed date =01-14 | MM-DD for the order on the page | full page or - | M for a major festival; then n name, r region, t tithi, b beginning, w why, x about the date, v care
    out = []
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (os.path.basename(f), n)
        if not line.strip(): continue
        k, v = line.split(" ", 1)
        if k == "*":
            c = [x.strip() for x in v.split("|")] + [""]; fix = c[1][1:] if c[1][0] == "=" else ""; assert re.fullmatch(r"\d\d-\d\d", c[2]), w
            assert c[3] == "-" or c[3] in FSL or c[3] in BY, w + " no such page " + c[3]
            out.append({"id": c[0], "fix": fix, "ms": [int(fix[:2])] if fix else [int(x) for x in c[1].split(",")], "o": c[2], "page": "" if c[3] == "-" else c[3], "major": c[4] == "M", "m": int(c[2][:2])})
            assert out[-1]["m"] in out[-1]["ms"], w
        elif k in "nrtbwxv": assert k not in out[-1], w; out[-1][k] = tri(v, w)
        else: raise SystemExit("unknown line " + w)
    return out
FEST = [x for f in sorted(glob.glob(os.path.join(YDIR, "[1-9]*.txt"))) for x in parse_year(f)]; FEST.sort(key=lambda x: x["o"])
assert len({x["id"] for x in FEST}) == len(FEST) and all(all(k in x for k in "nrtbw") for x in FEST)
YR = parse_full(os.path.join(YDIR, "0-intro.txt"))[0]; YSLUG = YR["slug"]
MAS = [("Chaitra", "चैत्र", "ચૈત્ર"), ("Vaishakha", "वैशाख", "વૈશાખ"), ("Jyeshtha", "ज्येष्ठ", "જેઠ"), ("Ashadha", "आषाढ़", "અષાઢ"), ("Shravana", "श्रावण", "શ્રાવણ"), ("Bhadrapada", "भाद्रपद", "ભાદરવા"),
       ("Ashvina", "आश्विन", "આસો"), ("Kartika", "कार्तिक", "કારતક"), ("Margashirsha", "मार्गशीर्ष", "માગશર"), ("Pausha", "पौष", "પોષ"), ("Magha", "माघ", "મહા"), ("Phalguna", "फाल्गुन", "ફાગણ")]
EKA = [  # by month: the bright (sud) and the dark (vad) Ekadashi; dark ones are in the Gujarat month, one behind the north
 (("Kamada", "कामदा", "કામદા"), ("Varuthini", "वरूथिनी", "વરૂથિની")), (("Mohini", "मोहिनी", "મોહિની"), ("Apara", "अपरा", "અપરા")), (("Nirjala", "निर्जला", "નિર્જળા"), ("Yogini", "योगिनी", "યોગિની")),
 (("Devshayani", "देवशयनी", "દેવશયની"), ("Kamika", "कामिका", "કામિકા")), (("Shravana Putrada", "श्रावण पुत्रदा", "શ્રાવણ પુત્રદા"), ("Aja", "अजा", "અજા")), (("Parsva", "पार्श्व", "પાર્શ્વ"), ("Indira", "इंदिरा", "ઇન્દિરા")),
 (("Papankusha", "पापांकुशा", "પાપાંકુશા"), ("Rama", "रमा", "રમા")), (("Dev Uthi", "देवउठनी", "દેવઊઠી"), ("Utpanna", "उत्पन्ना", "ઉત્પન્ના")), (("Mokshada", "मोक्षदा", "મોક્ષદા"), ("Saphala", "सफला", "સફલા")),
 (("Pausha Putrada", "पौष पुत्रदा", "પોષ પુત્રદા"), ("Shattila", "षट्तिला", "ષટ્તિલા")), (("Jaya", "जया", "જયા"), ("Vijaya", "विजया", "વિજયા")), (("Amalaki", "आमलकी", "આમલકી"), ("Papmochani", "पापमोचनी", "પાપમોચની"))]
def ekadashis():
    for i, (a, z) in enumerate(EKA):
        m, n = MAS[i], MAS[(i + 1) % 12]
        yield (m[0] + " shukla", m[1] + " शुक्ल", m[2] + " સુદ"), a
        yield ("%s krishna (Gujarat: %s vad)" % (n[0], m[0]), "%s कृष्ण (गुजरात: %s वद)" % (n[1], m[1]), "%s વદ (ઉત્તર ભારત: %s કૃષ્ણ)" % (m[2], n[2])), z
    yield ("Adhik Maas", "अधिक मास", "અધિક માસ"), ("Padmini and Parama, only in a year with the extra month", "पद्मिनी और परमा, केवल अधिक मास वाले वर्ष में", "પદ્મિની અને પરમા, ફક્ત અધિક માસવાળા વર્ષમાં")
def when(x):
    if x["fix"]:
        m, d = int(x["fix"][:2]) - 1, int(x["fix"][3:]); return "Around %d %s every year" % (d, MON[m][0]), "हर वर्ष %d %s के आसपास" % (d, MON[m][1]), "દર વર્ષે %d %sની આસપાસ" % (d, MON[m][2])
    a, z = MON[x["ms"][0] - 1], MON[x["ms"][-1] - 1]; n = len(x["ms"])
    if n == 1: return "Usually in " + a[0], "प्रायः %s में" % a[1], "મોટે ભાગે %sમાં" % a[2]
    if n == 2: return "Usually in %s or %s" % (a[0], z[0]), "प्रायः %s या %s में" % (a[1], z[1]), "મોટે ભાગે %s કે %sમાં" % (a[2], z[2])
    return "Usually between %s and %s" % (a[0], z[0]), "प्रायः %s से %s के बीच" % (a[1], z[1]), "મોટે ભાગે %sથી %sની વચ્ચે" % (a[2], z[2])
def year():
    cls = lambda t, c: T(t, "p").replace('class="l-', 'class="%s l-' % c); K = lambda en, hi, gu, c="": '<h4%s>%s</h4>' % (c, T((en, hi, gu)))
    kids = [os.path.exists(os.path.join(SITE, KIDS + x + ".html")) for x in ("", "-hindi", "-gujarati")]; kids = all(kids) and [rd(KIDS + x + ".html") for x in ("", "-hindi", "-gujarati")]
    FV = BY["sanatan-festivals-vrats"]
    b = [BAR % ('<a href="%s.html">%s</a>' % (FV["slug"], T(FV["name"]))), cls(YR["lead"], "lead")]
    b.append('<div class="sg-next" id="sg-next" hidden><b>%s</b><ul></ul></div>' % T(("Usually in this month", "प्रायः इस महीने में", "મોટે ભાગે આ મહિનામાં")))
    b.append('<nav class="sg-jump" aria-label="Months">%s<a href="#tithi">%s</a><a href="#ekadashi">%s</a></nav>' % ("".join('<a href="#month-%d">%s</a>' % (i + 1, T(m)) for i, m in enumerate(MON)), T(YR["secs"][0]["t"]), T(("Ekadashis of the year", "वर्ष की एकादशियाँ", "વર્ષની એકાદશીઓ"))))
    b.append('<details class="sg-fg" id="glance"><summary>%s <small>%d</small></summary><div class="sg-tw"><table class="sg-tab"><thead><tr><th>%s</th><th>%s</th></tr></thead><tbody>%s</tbody></table></div></details>' % (
        T(("The whole year in one list", "पूरा वर्ष एक सूची में", "આખું વર્ષ એક યાદીમાં")), len(FEST), T(("Usual time", "सामान्य समय", "સામાન્ય સમય")), T(("Festival", "त्योहार", "તહેવાર")),
        "".join('<tr%s><td>%s</td><td><a href="#%s">%s</a></td></tr>' % (' class="mj"' if x["major"] else "", T(when(x)), x["id"], T(x["n"])) for x in FEST)))
    b.append(cls(("Each festival is placed in the month in which it most often falls. In some years it comes in the month before or after.", "हर त्योहार उस महीने में रखा है जिसमें वह सबसे अधिक आता है। कुछ वर्षों में वह उससे पहले या बाद के महीने में आता है।", "દરેક તહેવાર એ મહિનામાં મૂક્યો છે જેમાં તે સૌથી વધુ વાર આવે છે. કેટલાંક વર્ષોમાં તે આગલા કે પછીના મહિનામાં આવે છે."), "sg-small"))
    for m in range(1, 13):
        b.append('<h2 id="month-%d">%s</h2><div class="sg-list sg-year">' % (m, T(MON[m - 1])))
        for x in (x for x in FEST if x["m"] == m):
            o = '<article class="sg-item%s" id="%s"%s><p class="sg-when">%s</p><h3>%s</h3>' % (" sg-major" if x["major"] else "", x["id"], ' data-m="%s"' % " ".join(map(str, x["ms"])), T(when(x)), T(x["n"]))
            o += cls(x["r"], "sg-where") + '<div class="sg-tithi">%s%s</div>' % (K("Tithi", "तिथि", "તિથિ"), T(x["t"], "p"))
            o += K("How it began", "कैसे शुरू हुआ", "કેવી રીતે શરૂ થયો") + T(x["b"], "p") + K("Why and how we celebrate", "क्यों और कैसे मनाते हैं", "શા માટે અને કેવી રીતે ઊજવીએ છીએ") + T(x["w"], "p")
            if "x" in x: o += K("About the date", "तारीख के बारे में", "તારીખ વિશે") + T(x["x"], "p")
            if "v" in x: o += '<div class="sg-note">%s%s</div>' % (K("Take care", "ध्यान रखें", "ધ્યાન રાખો"), T(x["v"], "p"))
            l = '<a class="sg-full" href="%s.html">%s</a>' % (x["page"], T(READ)) if x["page"] else ""
            if kids and all('id="%s"' % x["id"] in t for t in kids):
                l += "".join('<a class="sg-full l-%s" lang="%s" href="%s%s.html#%s">%s</a>' % (a, a, KIDS, s, x["id"], t) for a, s, t in (("en", "", "For children: story and activity"), ("hi", "-hindi", "बच्चों के लिए: कथा और गतिविधि"), ("gu", "-gujarati", "બાળકો માટે: વાર્તા અને પ્રવૃત્તિ")))
            b.append(o + ('<p class="sg-more">%s</p>' % l if l else "") + "</article>")
        b.append("</div>")
    b.append('<h2 id="ekadashi">%s</h2>%s<ul class="sg-eka sg-names">%s</ul>' % (T(("Ekadashis of the year", "वर्ष की एकादशियाँ", "વર્ષની એકાદશીઓ")),
        T(("The eleventh tithi of each half of the month, 24 in most years. Some Vaishnava traditions fast a day later when the tithi begins late, so follow your own temple.", "हर पक्ष की ग्यारहवीं तिथि, अधिकतर वर्षों में 24। तिथि देर से शुरू हो तो कुछ वैष्णव परंपराएँ एक दिन बाद व्रत रखती हैं, इसलिए अपने मंदिर का पंचांग मानें।", "દરેક પક્ષની અગિયારમી તિથિ, મોટા ભાગનાં વર્ષોમાં 24. તિથિ મોડી શરૂ થાય તો કેટલીક વૈષ્ણવ પરંપરા એક દિવસ પછી ઉપવાસ કરે છે, તેથી તમારા મંદિરનું પંચાંગ માનો."), "p"),
        "".join("<li><b>%s</b> %s</li>" % (T(n), T(w)) for w, n in ekadashis())))
    for i, s in enumerate(YR["secs"]):
        b.append('<h2 id="%s">%s</h2>' % (("tithi", "tithi-names")[i], T(s["t"])))
        if s["b"][0][0] == ".": b.append('<ul class="sg-eka sg-names">%s</ul>' % "".join("<li>%s</li>" % T(x[1]) for x in s["b"])); continue
        o = ""
        for k, v, r in s["b"]: o += ("</article>" if o else "") + '<article class="sg-item"><h3>%s</h3>' % T(v) if k == "*" else T(v, "p")
        b.append('<div class="sg-list">%s</article></div>' % o)
    b.append(cls(YR["note"], "sg-small"))
    b.append('<h2 id="sources">%s</h2><ul class="sg-src">%s</ul>' % (T(("Sources and further reading", "स्रोत और आगे पढ़ें", "સ્રોત અને વધુ વાંચન")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (html.escape(u), e(t)) for t, u in YR["src"])))
    b.append(CARE)
    b.append('<nav class="sg-pn" aria-label="Other pages"><a href="%s.html">%s</a><a href="%s">%s</a></nav>' % (FV["slug"], T(FV["name"]), HUB, T(("All topics", "सभी विषय", "બધા વિષય"))))
    acts = btn("#month-1", ("Start from January", "जनवरी से शुरू करें", "જાન્યુઆરીથી શરૂ કરો")) + btn("#tithi", YR["secs"][0]["t"], "ghost")
    shell(YSLUG + ".html", YR["title"], YR["desc"], YR["name"], YR["sub"], acts, "\n".join(b), "", FV)
YCARD = '<a class="sg-card sg-ycard" href="%s.html%%s"><span class="sg-gly" lang="sa" aria-hidden="true">तिथि</span><span><b>%s</b>%s</span></a>' % (YSLUG, T(YR["name"]), T(
    ("%d festivals: the tithi, the usual time of year, how each began and why we celebrate it" % len(FEST), "%d त्योहार: तिथि, आने का सामान्य समय, आरंभ की कथा और मनाने का कारण" % len(FEST), "%d તહેવાર: તિથિ, આવવાનો સામાન્ય સમય, શરૂઆતની કથા અને ઊજવવાનું કારણ" % len(FEST)), "em"))

hub(); year()
for n, p in enumerate(PAGES): page(n, p)
for n, f in enumerate(FULL): full(n, f)
wr("js/sanatan-index.json", json.dumps({"pages": dict({p["slug"]: p["name"] for p in PAGES}, **{f["slug"]: READ for f in FULL}, **{YSLUG: YR["name"]}),
   "items": [[p["slug"], p["name"]] for p in PAGES] + [[f["slug"], f["name"], f["lead"][0]] for f in FULL] + [[p["slug"] + "#" + i["id"], i["t"], next((x[1][0] for x in i["parts"] if x[0] == "-"), "")] for p in PAGES for s in p["secs"] for i in s["items"]] + [[YSLUG, YR["name"]]] + [[YSLUG + "#" + x["id"], x["n"], x["r"][0]] for x in FEST]}, ensure_ascii=False, separators=(",", ":")))

# ---------- links on clinic pages ----------
CARD = {"en": (NAME[0], "Vedas, Gita, Ramayana, Puranas and more, explained in a few lines. In English, Hindi and Gujarati.", "Open the corner", "", ""),
        "gu": (NAME[2], "વેદ, ગીતા, રામાયણ, પુરાણ અને બીજું ઘણું, થોડી પંક્તિઓમાં. ગુજરાતી, હિન્દી અને અંગ્રેજીમાં.", "કોર્નર ખોલો", ' lang="gu"', "?lang=gu"),
        "hi": (NAME[1], "वेद, गीता, रामायण, पुराण और बहुत कुछ, कुछ पंक्तियों में। हिंदी, गुजराती और अंग्रेज़ी में।", "कॉर्नर खोलें", ' lang="hi"', "?lang=hi")}
DIYA = ('<svg viewBox="0 0 48 40" width="54" height="45" aria-hidden="true" style="display:block;margin:0 0 8px"><path d="M4 22 Q24 46 44 22Z" fill="#9B2226"/><path d="M24 2 C32 12 31 20 24 22 C17 20 16 12 24 2Z" fill="#E89B1C"/></svg>')
def side(l):
    n, d, c, at, q = CARD[l]
    return ('<!-- sg:side --><div class="cr-side-card sg-side"%s style="background:#FBF1E6;border:1px solid #E8CDB0">%s<h3 style="color:#7A1C1F!important">%s</h3><p style="color:#4C362D">%s</p>'
            '<a class="cr-btn" href="%s%s" style="background:#9B2226;color:#fff!important">%s</a></div><!-- /sg:side -->\n') % (at, DIYA, n, d, HUB, q, c)
nside = nmenu = 0
for f in sorted(os.listdir(SITE)):
    if not f.endswith(".html"): continue
    t = o = rd(f)
    if not re.search(r'<body class="theme-clinic[^"]*"', t): continue
    t = re.sub(r"<!-- sg:side -->.*?<!-- /sg:side -->\n", "", t, flags=re.S)
    lang = re.search(r'<html lang="(\w+)', t).group(1)
    m = re.search(r'<div class="sidebar-box[^"]*sidebar-box-mykindlebooks">', t)
    # No sidebar card since 1 Jan 2027: build_family_side.py puts one Family & Health box there instead
    item = '<a class="dropdown-item" href="%s">%s</a>' % (HUB, NAME[0]); bk = '<a class="dropdown-item" href="bright-kids-corner.html">Bright Kids Corner</a>\n'
    if item not in t:
        t = re.sub(re.escape(bk) + r"(\s*)", lambda k: k.group(0) + item + "\n" + k.group(1), t, count=1)
    nmenu += item in t
    if t != o: wr(f, t)
t = rd("patientzone.html")
if 'class="intl-card" href="%s"' % HUB not in t:
    k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in t
    wr("patientzone.html", t.replace(k, '<a class="intl-card" href="%s"><strong>%s</strong><span>Vedas, Gita, epics and Puranas in a few clear lines, in English, Hindi and Gujarati</span></a>\n          ' % (HUB, NAME[0]) + k, 1))
# ---------- sitemap and search ----------
sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
for u, (t, d) in [(HUB, HUBMETA)] + [(p["slug"] + ".html", META[p["slug"]]) for p in PAGES] + [(f["slug"] + ".html", (f["title"], f["desc"])) for f in FULL] + [(YSLUG + ".html", (YR["title"], YR["desc"]))]:
    if URL + u + "<" not in sm:
        sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
    if u in have: have[u].update(title=t, desc=d)
    else: ix.append({"title": t, "url": u, "desc": d})
wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("pages", len(PAGES) + 1, "entries", NITEMS, "full pages", len(FULL), "| sidebars", nside, "menus", nmenu)
