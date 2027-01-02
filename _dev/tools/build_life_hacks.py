#!/usr/bin/env python3
"""Daily Life Hacks: daily-life-hacks.html (English, Hindi, Gujarati), its tile on explore.html, sitemap and search entries.
  python3 -I _dev/tools/build_life_hacks.py <site>      Safe to run again. Run it after build_explore.py.
Texts and scenes: _dev/work/life-hacks/*.txt (format in README.txt there). Drawings and player: js/life-hacks-art.js. Page: js/life-hacks.js, css/life-hacks.css.
Raise VER when a JS or CSS file changes. Saved hacks and links go by the hack's id, so never rename one."""
import glob, html, json, os, re, sys
SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/life-hacks")
VER = "20270102"; DAY = "2027-01-02"; URL = "https://www.sadbhaavclinic.com/"; SLUG = "daily-life-hacks.html"; L = ("en", "hi", "gu")
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8", newline="").read()
def wr(p, t):
    if not os.path.exists(os.path.join(SITE, p)) or rd(p) != t: open(os.path.join(SITE, p), "w", encoding="utf-8", newline="").write(t); print("wrote", p)
def tri(s, w=""):
    p = tuple(x.strip() for x in s.split("||")); assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:80]); return p
def T(t, tag="span"): return "".join('<%s class="l-%s" lang="%s">%s</%s>' % (tag, l, l, e(x), tag) for l, x in zip(L, t))
# group id: colour of the wall, colour of the floor, dark colour for headings, picture
LOOK = {"leave": ("#FFD98A", "#E8823A", "#8F3A06", "key"), "find": ("#BFE8FF", "#4A9BD1", "#0B4F80", "torch"), "phone": ("#D9CCFF", "#8B6BD9", "#4B2A9E", "phone"), "kitchen": ("#FFE9A8", "#C7763A", "#7A3E06", "pot"),
        "clean": ("#BDF2E0", "#3FB592", "#0A5C46", "washer"), "morning": ("#FFD0B8", "#E8714A", "#96300C", "alarm"), "papers": ("#FFE0EE", "#DB6A9B", "#93215A", "file:blue"), "safe": ("#D3F0B8", "#7DB24A", "#33590F", "house"),
        "car": ("#C8E6FF", "#55597A", "#1F3F78", "car:red"), "bike": ("#CDF3EE", "#3AA99D", "#0B5A55", "scooter"), "trip": ("#FFDBE6", "#C95F86", "#8C1F4A", "suitcase:blue"), "glasses": ("#D6E4FF", "#6384CF", "#23428F", "glasses"),
        "well": ("#FFD5D0", "#D9695F", "#93231A", "heart"), "shop": ("#FFF0A8", "#D9A520", "#6B4A00", "cart"), "mind": ("#E3D5FF", "#9576D6", "#56309C", "bulb")}
G = []; seen = set()
for f in sorted(glob.glob(os.path.join(SRC, "[0-9]*.txt"))):
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n"); w = "%s:%d" % (os.path.basename(f), n)
        if not line.strip(): continue
        k, v = line.split(" ", 1)
        if k == "#": i, _, t = v.split(" | ", 2); G.append({"id": i, "t": tri(t, w), "h": []}); assert i in LOOK, w
        elif k == "@":
            i, s = v.split(" :: "); assert i not in seen and re.fullmatch("[a-z0-9-]+", i), w; seen.add(i); H = {"id": i, "s": s.strip(), "st": [], "u": None}; G[-1]["h"].append(H)
        elif k in "td": H[k] = tri(v, w)
        elif k == "s": H["st"].append(tri(v, w))
        elif k == ">": H["u"] = v.strip(); assert os.path.exists(os.path.join(SITE, H["u"])), "missing page " + v
        else: raise SystemExit("unknown line " + w)
ALL = [h for g in G for h in g["h"]]; N = len(ALL)
for h in ALL: assert h["t"] and h["d"] and len(h["st"]) in (0, 3), h["id"]
NAME = ("Daily Life Hacks", "रोज़ के आसान नुस्खे", "રોજના સરળ નુસખા")
TITLE = "Daily Life Hacks: %d Small Tips in Moving Pictures | Sadbhaav" % N
DESC = "%d everyday hacks for home, kitchen, phone, car, scooter, travel and health, each with a small animation. In English, Hindi and Gujarati." % N
assert len(TITLE) <= 62 and len(DESC) <= 165, (len(TITLE), len(DESC))
SUB = ("Small tricks for home, road and travel. Watch one, use it today.", "घर, सड़क और सफ़र की छोटी तरकीबें। एक देखें, आज ही अपनाएँ।", "ઘર, રસ્તા અને મુસાફરીની નાની યુક્તિઓ. એક જુઓ, આજે જ અપનાવો.")
U = {"play": ("Play all", "सब चलाएँ", "બધું ચલાવો"), "any": ("Surprise me", "कोई भी एक", "કોઈ પણ એક"), "find": ("Search the hacks", "नुस्खे खोजें", "નુસખા શોધો"), "fav": ("My saved hacks", "मेरे सहेजे नुस्खे", "મારા સાચવેલા નુસખા"),
     "stop": ("Stop motion", "चित्र रोकें", "ચિત્રો રોકો"), "go": ("Start motion", "चित्र चलाएँ", "ચિત્રો ચલાવો"), "day": ("Today's hack", "आज का नुस्खा", "આજનો નુસખો"), "full": ("Full page", "पूरी जानकारी", "પૂરી માહિતી"),
     "save": ("Save", "सहेजें", "સાચવો"), "share": ("Share on WhatsApp", "WhatsApp पर भेजें", "WhatsApp પર મોકલો"), "big": ("See it bigger", "बड़ा देखें", "મોટું જુઓ"), "less": ("Show fewer", "कम दिखाएँ", "ઓછું બતાવો"),
     "none": ("No hack found. Try another word.", "कोई नुस्खा नहीं मिला। दूसरा शब्द लिखें।", "કોઈ નુસખો મળ્યો નહીં. બીજો શબ્દ લખો."), "nofav": ("Nothing saved yet. Tap the heart on any hack.", "अभी कुछ सहेजा नहीं है। किसी भी नुस्खे पर दिल दबाएँ।", "હજી કંઈ સાચવ્યું નથી. કોઈ પણ નુસખા પર દિલ દબાવો."),
     "back": ("Show everything", "सब दिखाएँ", "બધું બતાવો"), "close": ("Close", "बंद करें", "બંધ કરો"), "prev": ("Previous", "पिछला", "પાછલો"), "next": ("Next", "अगला", "આગલો"), "pause": ("Pause", "रोकें", "રોકો"), "resume": ("Play", "चलाएँ", "ચલાવો")}
ui = json.dumps(U, ensure_ascii=False).replace("</", "<\\/")
# the check before leaving: place, then things (picture, name)
TH = {"mob": ("phone", ("Mobile", "मोबाइल", "મોબાઇલ")), "pur": ("purse", ("Purse", "पर्स", "પર્સ")), "key": ("key", ("Keys", "चाबी", "ચાવી")), "gls": ("glasses", ("Glasses", "चश्मा", "ચશ્માં")), "bot": ("bottle:blue", ("Water bottle", "पानी की बोतल", "પાણીની બૉટલ")),
      "gas": ("gas", ("Gas off", "गैस बंद", "ગેસ બંધ")), "gey": ("geyser", ("Geyser off", "गीज़र बंद", "ગીઝર બંધ")), "irn": ("iron", ("Iron off", "इस्त्री बंद", "ઇસ્ત્રી બંધ")), "tap": ("tap", ("Taps closed", "नल बंद", "નળ બંધ")), "lck": ("lock", ("Door locked", "ताला लगा", "તાળું માર્યું")),
      "chg": ("charger", ("Charger", "चार्जर", "ચાર્જર")), "tif": ("tiffin", ("Tiffin", "टिफ़िन", "ટિફિન")), "umb": ("umbrella", ("Umbrella", "छाता", "છત્રી")), "bag": ("suitcase:blue", ("All bags", "सारे बैग", "બધી બૅગ")), "idc": ("idcard", ("ID card", "पहचान पत्र", "ઓળખપત્ર")),
      "sok": ("socks:red", ("Clothes", "कपड़े", "કપડાં")), "med": ("pills", ("Medicines", "दवाएँ", "દવાઓ")), "rep": ("note:+", ("Reports", "रिपोर्ट", "રિપોર્ટ")), "tkt": ("ticket", ("Ticket", "टिकट", "ટિકિટ")), "hlm": ("helmet", ("Helmet", "हेलमेट", "હેલ્મેટ")), "fil": ("file:blue", ("Books and files", "किताबें और फ़ाइल", "ચોપડી અને ફાઇલ"))}
PL = [("home", ("Home", "घर", "ઘર"), "mob pur key gls bot gas gey irn tap lck"), ("work", ("Office or school", "ऑफ़िस या स्कूल", "ઑફિસ કે સ્કૂલ"), "mob pur key gls bot tif fil chg umb hlm"), ("eat", ("Restaurant or shop", "रेस्तराँ या दुकान", "રેસ્ટોરન્ટ કે દુકાન"), "mob pur key gls umb hlm"),
      ("stay", ("Hotel", "होटल", "હોટલ"), "mob pur key gls chg idc sok med bag"), ("ride", ("Train, bus or flight", "ट्रेन, बस या उड़ान", "ટ્રેન, બસ કે ફ્લાઇટ"), "mob pur tkt gls chg bot bag"), ("clinic", ("Clinic or hospital", "क्लिनिक या अस्पताल", "ક્લિનિક કે હૉસ્પિટલ"), "mob pur key gls rep med umb")]
def pic(s, c=""): return '<span class="lh-i%s" data-i="%s"></span>' % (c, q(s))
def door():
    o = '<section class="lh-door" id="before-you-go"><div class="container"><h2>%s</h2>%s<div class="lh-pl" role="group" aria-label="Place">%s</div>' % (
        T(("Leaving? Tap and go", "निकल रहे हैं? छुएँ और जाएँ", "નીકળો છો? અડો અને જાઓ")), T(("Choose the place you are leaving. Tap each thing as you touch it.", "जहाँ से निकल रहे हैं वह चुनें। चीज़ को छूकर उस पर टैप करें।", "જ્યાંથી નીકળો છો તે પસંદ કરો. વસ્તુને અડીને તેના પર ટૅપ કરો."), "p"),
        "".join('<button type="button" data-p="%s" aria-pressed="%s">%s</button>' % (i, "false" if k else "true", T(t)) for k, (i, t, _) in enumerate(PL)))
    o += "".join('<div class="lh-th" data-p="%s"%s>%s</div>' % (i, " hidden" if k else "", "".join('<button type="button" aria-pressed="false">%s<b>%s</b></button>' % (pic(TH[x][0]), T(TH[x][1])) for x in w.split())) for k, (i, _, w) in enumerate(PL))
    return o + '<p class="lh-ok" aria-live="polite"><span hidden>%s</span></p><p class="lh-np"><button type="button" class="lh-b2" data-again>%s</button> <button type="button" class="lh-b2" data-print>%s</button></p></div></section>\n' % (
        T(("All set. Have a good day!", "सब साथ है। आपका दिन शुभ हो!", "બધું સાથે છે. તમારો દિવસ શુભ રહે!")), T(("Start again", "फिर से", "ફરીથી")), T(("Print this for the door", "दरवाज़े के लिए प्रिंट करें", "દરવાજા માટે પ્રિન્ટ કરો")))
def card(h):
    st = ' data-c="%s"' % q(json.dumps(h["st"], ensure_ascii=False)) if h["st"] else ""
    return ('<article class="lh-c" id="%s" data-s="%s"%s><button type="button" class="lh-v" aria-label="%s"></button><div class="lh-x"><h3>%s</h3>%s%s</div></article>') % (
        h["id"], q(h["s"]), st, q(h["t"][0]), T(h["t"]), T(h["d"], "p"), '<a class="lh-f" href="%s">%s</a>' % (h["u"], T(U["full"])) if h["u"] else "")
SRCS = [("Press Information Bureau: *#06# and Sanchar Saathi", "https://pib.gov.in/FactsheetDetails.aspx?Id=151039"), ("Digit: blocking a lost phone", "https://www.digit.in/how-to/general/how-to-block-and-trace-lost-or-stolen-mobile-phone-using-sanchar-saathi.html"),
        ("MacRumors, quoting Apple: wet phones", "https://www.macrumors.com/how-to/do-not-put-wet-iphone-in-rice/"), ("Moneylife: UPI fraud", "https://www.moneylife.in/article/fraud-alert-upi-is-fast-and-convenient-but-one-careless-tap-can-cost-you-dearly/81497.html"),
        ("Vikaspedia: helpline 1930", "https://en.vikaspedia.in/viewcontent/e-governance/citizen-services/citizen-financial-cyber-fraud-reporting-and-management-system?lgn=en"), ("New Zealand Ministry for Primary Industries: leftovers", "https://www.mpi.govt.nz/food-safety-home/preparing-and-storing-food-safely-at-home/treat-your-leftovers-right"),
        ("Washington State Department of Health: mixing cleaners", "https://doh.wa.gov/community-and-environment/contaminants/bleach-mixing-dangers"), ("The Quint: DigiLocker and the road transport ministry", "https://www.thequint.com/news/india/accept-driving-licence-registration-certificate-digilocker-mparivahan-government"),
        ("UIDAI: biometric lock", "https://www.uidai.gov.in/925-faqs/aadhaar-online-services/biometric-lock-unlock/11686-who-and-when-to-lock-biometrics.html"), ("The Better India: gas leak and 1906", "https://www.thebetterindia.com/151557/lpg-gas-leak-safety-precautions-india-news/"),
        ("Press Information Bureau: highway helpline 1033", "https://pib.gov.in/PressReleasePage.aspx?PRID=2310140"), ("Press Information Bureau: railway helpline 139", "https://pib.gov.in/PressReleasePage.aspx?PRID=1703201"),
        ("Digit: power banks on flights", "https://www.digit.in/news/general/dgca-banning-power-banks-heres-what-you-can-and-cannot-take-on-flights.html"), ("Confused.com: tyre pressure and tread", "https://www.confused.com/car-insurance/guides/how-to-check-your-tyre-pressure-tread-depth"),
        ("South Australia: safe following distance", "https://www.mylicence.sa.gov.au/the-hazard-perception-test/safe-following-distance"), ("Queensland Government: driving in the rain", "https://www.qld.gov.au/transport/safety/road-safety/wet-weather/index.html"),
        ("The AA: opening the door with the far hand", "https://theaa.com/driving-advice/safety/dutch-reach"), ("NHTSA: children in parked cars", "https://www.nhtsa.gov/press-releases/nhtsa-urges-public-help-prevent-child-heatstroke"), ("NHTSA: drowsy driving", "https://www.nhtsa.gov/risky-driving/drowsy-driving"),
        ("Oregon motorcycle manual: brakes and slippery roads", "https://www.oregon.gov/odot/DMV/Pages/Online_Motorcycle_Moped_Manual/Section_6.aspx"), ("FMCSA: blind spots of trucks and buses", "https://www.fmcsa.dot.gov/ourroads/tips-driving-safely-around-large-trucks-or-buses"),
        ("Digit Insurance: helmet rules in India", "https://www.godigit.com/road-safety/helmet-laws-in-india"), ("NHS: motion sickness", "https://www.nhs.uk/conditions/motion-sickness/"), ("Leeds Teaching Hospitals: eye drops", "https://www.leedsth.nhs.uk/patients/resources/eye-drops/"), ("American Academy of Ophthalmology: eye drop shelf life", "https://www.aao.org/eye-health/ask-ophthalmologist-q/eye-drop-shelf-life")]
NOTE = ("These are everyday tips for families. The health tips are short; open the full page for the details. In an emergency call 112 or 108. This page does not replace your doctor.", "ये परिवारों के लिए रोज़मर्रा की बातें हैं। सेहत की बातें यहाँ छोटी हैं; पूरी जानकारी के लिए पूरा पेज खोलें। आपात स्थिति में 112 या 108 पर फ़ोन करें। यह पेज आपके डॉक्टर की जगह नहीं लेता।", "આ પરિવારો માટે રોજિંદી વાતો છે. આરોગ્યની વાતો અહીં ટૂંકી છે; પૂરી માહિતી માટે આખું પેજ ખોલો. કટોકટીમાં 112 કે 108 પર ફોન કરો. આ પેજ તમારા ડૉક્ટરની જગ્યા લેતું નથી.")
base = rd("child-eye-test-age-guide.html")
head = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"); foot = base[base.index('<footer class="ftco-footer">'):].replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(TITLE), head, count=1)
for a, v in (('name="description"', DESC), ('property="og:description"', DESC), ('name="twitter:description"', DESC), ('property="og:title"', TITLE), ('name="twitter:title"', TITLE)):
    h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1); assert n, a
h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/daily-life-hacks.jpg").replace(URL + "child-eye-test-age-guide.html", URL + SLUG)
early = "<script>(function(d){var l;d.classList.add('lh-js');try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>"
trail = [("index.html", ("Home", "मुखपृष्ठ", "મુખ્ય પેજ")), ("explore.html", ("Explore", "सब कुछ देखें", "બધું જુઓ")), (SLUG, NAME)]
ld = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n[0], "item": URL + ("" if u == "index.html" else u)} for i, (u, n) in enumerate(trail)]},
      {"@context": "https://schema.org", "@type": "CollectionPage", "name": TITLE, "description": DESC, "url": URL + SLUG, "inLanguage": list(L), "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in ld) + '<link rel="stylesheet" href="css/life-hacks.css?v=%s">\n%s\n' % (VER, early) + h[z:]
cr = " / ".join('<a href="%s">%s</a>' % (u, T(n)) for u, n in trail[:-1])
B = lambda k, c, x="": '<button type="button" class="%s" %s>%s</button>' % (c, x, T(U[k]))
o = '<section class="lh-hero"><div class="container"><div><p class="lh-cr">%s</p><h1>%s</h1>%s<p class="lh-np">%s %s</p></div><div class="lh-stage" data-s="%s" data-g="leave"></div></div></section>\n' % (cr, T(NAME), T(SUB, "p"), B("play", "lh-b1", "data-play"), B("any", "lh-b2", "data-any"), q(ALL[0]["s"]))
o += '<div class="lh-bar"><div class="container"><label class="lh-q"><span class="sr-only">%s</span><input type="search" autocomplete="off"></label><button type="button" class="lh-t" data-fav aria-pressed="false"><i class="fa-solid fa-heart" aria-hidden="true"></i><span>%s</span><b></b></button><button type="button" class="lh-t" data-motion>%s</button><div class="lh-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div></div>\n' % (T(U["find"]), T(U["fav"]), T(U["stop"]))
o += '<nav class="lh-nav" aria-label="Groups"><div class="container">%s</div></nav>\n' % "".join('<a href="#g-%s" style="--w:%s;--d:%s">%s<b>%s</b></a>' % (g["id"], LOOK[g["id"]][0], LOOK[g["id"]][2], pic(LOOK[g["id"]][3]), T(g["t"])) for g in G)
o += '<section class="lh-day" hidden><div class="container"><h2>%s</h2><div class="lh-dc"></div></div></section>\n' % T(U["day"]) + door()
o += '<p class="lh-msg container" aria-live="polite" hidden></p>\n'
for g in G:
    w, fl, d, im = LOOK[g["id"]]; k = len(g["h"])
    o += '<section class="lh-g" id="g-%s" data-w="%s" data-f="%s" style="--w:%s;--f:%s;--d:%s"><div class="container"><div class="lh-gh">%s<h2>%s</h2><button type="button" class="lh-b2 lh-np" data-playg>%s</button></div><div class="lh-r">%s</div><p class="lh-more"><button type="button" class="lh-b2" aria-expanded="false" data-more>%s</button></p></div></section>\n' % (
        g["id"], w, fl, w, fl, d, pic(im), T(g["t"]), T(U["resume"]), "\n".join(card(x) for x in g["h"]), T(tuple(x % k for x in ("Show all %d", "सभी %d दिखाएँ", "બધા %d બતાવો"))))
o += '<section class="lh-src"><div class="container">%s<details><summary>%s</summary><ul>%s</ul></details></div></section>\n' % (T(NOTE, "p"), T(("Where the facts come from", "जानकारी कहाँ से है", "માહિતી ક્યાંથી છે")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (q(u), e(t)) for t, u in SRCS))
o += '<dialog class="lh-big" aria-label="Hack"><div class="lh-pg"><i></i></div><div class="lh-bt"><button type="button" data-x class="lh-ib"><i class="fa-solid fa-xmark" aria-hidden="true"></i><span class="sr-only">%s</span></button><span class="lh-gn"></span><button type="button" data-h class="lh-ib" aria-pressed="false"><i class="fa-solid fa-heart" aria-hidden="true"></i><span class="sr-only">%s</span></button></div><div class="lh-bv"></div><p class="lh-cap" aria-live="off"></p><div class="lh-bx"></div><div class="lh-bb"><button type="button" data-pv class="lh-ib"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span class="sr-only">%s</span></button><button type="button" data-pp class="lh-ib"><i class="fa-solid fa-pause" aria-hidden="true"></i><span class="sr-only">%s</span></button><a class="lh-b1" data-wa target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> %s</a><button type="button" data-nx class="lh-ib"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i><span class="sr-only">%s</span></button></div></dialog>\n' % (T(U["close"]), T(U["save"]), T(U["prev"]), T(U["pause"]), T(U["share"]), T(U["next"]))
o += '<script type="application/json" id="lh-ui">%s</script>\n' % ui
k = '<script src="js/site-extras.js'; assert k in foot
wr(SLUG, h + '<div class="lh">\n' + o + "</div>\n" + foot.replace(k, '<script src="js/life-hacks-art.js?v=%s" defer></script>\n<script src="js/life-hacks.js?v=%s" defer></script>\n' % (VER, VER) + k, 1))
# ---------- tile on Explore (also in _dev/work/explore/links/lifehacks.txt for build_explore.py), sitemap, search ----------
LINE = ("Small tricks for home, kitchen, car, scooter and travel, in moving pictures", "घर, रसोई, कार, स्कूटर और सफ़र की छोटी तरकीबें, चलते चित्रों में", "ઘર, રસોડું, કાર, સ્કૂટર અને મુસાફરીની નાની યુક્તિઓ, હાલતાં ચિત્રોમાં")
wr("_dev/work/explore/links/lifehacks.txt", "%s | lightbulb | #B03A06 | %s :: %s\n" % (SLUG, " || ".join(NAME), " || ".join(LINE)))
z = rd("explore.html"); k = '<a class="xp-tile" style="--c:#A3275D" href="calm-mind.html">'
if 'href="%s"' % SLUG not in z:
    assert z.count(k) == 1; wr("explore.html", z.replace(k, '<a class="xp-tile" style="--c:#B03A06" href="%s"><span class="xp-ic fa-solid fa-lightbulb" aria-hidden="true"></span><span class="xp-tt"><h2>%s</h2><span>%s</span></span></a>' % (SLUG, T(NAME), T(LINE)) + k))
z = rd("sitemap.xml")
if URL + SLUG not in z: wr("sitemap.xml", z.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>" % (URL, SLUG, DAY)))
z = rd("site-search/search-index.json").rstrip(); ix = json.loads(z)
if not any(x["url"] == SLUG for x in ix): z = z[:-1].rstrip() + ",\n " + json.dumps({"title": TITLE.replace(" | Sadbhaav", ""), "url": SLUG, "desc": DESC}, ensure_ascii=False) + "\n]\n"; json.loads(z); wr("site-search/search-index.json", z)
print("life hacks:", N, "in", len(G), "groups")
