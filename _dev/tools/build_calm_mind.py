#!/usr/bin/env python3
"""Calm Mind (clinic side, own lotus-and-water look): main page, breathing, stress, sleep, anger, exams, phone, Gita thoughts, help.
Run:  python3 -I _dev/tools/build_calm_mind.py <site> [--draft]     Text: _dev/work/calm-mind/pages-*.txt (format in README.txt there).
Writes the pages, a strip on related pages (cm:ptr marks), sitemap and search entries; --draft writes the nine pages only.
The Explore tile and More-menu line come from build_explore.py (_dev/work/explore/links/calmmind.txt). Safe to run again.
Order: build_bright_kids, build_sanatan, build_sanskrit, build_yoga, build_calm_mind, build_explore, footer_family.
css/calm-mind.css and js/calm-mind.js are edited by hand: bump VER after a change. Gita verses and meanings are read from
_dev/work/sanatan/detail/gita-NN.txt, so they always agree with the Sanatan pages."""
import glob, html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/calm-mind")
VER = "20261228"; DAY = "2026-12-28"; URL = "https://www.sadbhaavclinic.com/"; HUB = "calm-mind"; HELP = "calm-mind-get-help"
L = ("en", "hi", "gu"); NAME = ("Calm Mind", "शांत मन", "શાંત મન")
e = lambda s: html.escape(s, False); q = lambda s: html.escape(s, True)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
def tri(s, w=""):
    p = [x.strip() for x in s.split("||")]; assert len(p) == 3 and all(p), "needs three languages: %s %r" % (w, s[:80]); return tuple(p)
def prose(s, l):
    qs = "" if l == "en" else "?lang=" + l
    def a(m):
        u, _, h = m.group(2).partition("#"); return '<a href="%s%s%s">%s</a>' % (u, qs, "#" + h if h else "", m.group(1))
    s = re.sub(r"\[(.+?)\]\((.+?)\)", a, e(s))
    return re.sub(r"(?<![\d>:-])(14416|112|108|181|1098|1930|1800-11-8004)(?![\d<-])", lambda m: '<a class="tel" href="tel:%s">%s</a>' % (m.group(1).replace("-", ""), m.group(1)), s)
def T(t, tag="span", cls="", f=prose): return "".join('<%s class="%sl-%s" lang="%s">%s</%s>' % (tag, cls + " " if cls else "", l, l, f(x, l), tag) for l, x in zip(L, t))
P0 = lambda t, tag="span", cls="": T(t, tag, cls, lambda x, l: e(x))   # plain text, no links (inside links and buttons)

# ---------- pictures: small things floating on still water ----------
PETAL = "M0 0C-15 -22 -13 -52 0 -72C13 -52 15 -22 0 0Z"
def lotus(cls="", o=None):
    """Petals turn by --o: 0 is a bud, 1 is open. Back petals first."""
    p = "".join('<path class="pt %s" style="--a:%d" d="%s"/>' % (c, a, PETAL) for c, a in (("bk", -78), ("bk", 78), ("bk", -52), ("bk", 52), ("md", -64), ("md", 64), ("md", -34), ("md", 34), ("bk", 0), ("fr", -20), ("fr", 20), ("fr", 0)))
    return '<g class="lotus %s"%s>%s</g>' % (cls, "" if o is None else ' style="--o:%s"' % o, p)
LEAF = '<ellipse cx="%d" cy="%d" rx="%d" ry="%d" class="lf"/>'
RIP = "".join('<ellipse cx="0" cy="0" rx="%d" ry="%d" class="rp r%d"/>' % (r, r * .22, i) for i, r in enumerate((62, 104, 152, 206)))
THING = {
 "lotus": LEAF % (-34, 4, 40, 9) + LEAF % (38, 6, 34, 8) + lotus(o=1),
 "bud": LEAF % (0, 5, 46, 10) + lotus(o=.32),
 "boat": '<path class="pw" d="M-52 -20L52 -20L32 6H-32Z"/><path class="ps" d="M-52 -20L0 -64L0 -20Z"/><path class="pw" d="M52 -20L0 -64V-20Z"/><path class="ps" d="M-52 -20L-20 -20L-32 6Z"/>',
 "boats": '<g transform="translate(-44 0)"><path class="pw" d="M-46 -18L46 -18L28 6H-28Z"/><path class="ps" d="M-46 -18L0 -56V-18Z"/><path class="pw" d="M46 -18L0 -56V-18Z"/></g><g transform="translate(58 6) scale(.62)"><path class="pk" d="M-46 -18L46 -18L28 6H-28Z"/><path class="pd" d="M-46 -18L0 -56V-18Z"/><path class="pk" d="M46 -18L0 -56V-18Z"/></g>',
 "diya": '<circle cx="0" cy="-44" r="46" class="gl"/><path class="fl" d="M0 -78C16 -56 14 -38 0 -32C-14 -38 -16 -56 0 -78Z"/><path class="f2" d="M0 -58C7 -48 6 -38 0 -35C-6 -38 -7 -48 0 -58Z"/><path class="cl" d="M-50 -30Q0 -20 50 -30Q42 6 0 8Q-42 6 -50 -30Z"/><ellipse cx="0" cy="-30" rx="50" ry="7" class="cd"/>',
 "moon": '<path class="mn" d="M14 -150A46 46 0 1 0 52 -76A38 38 0 0 1 14 -150Z"/><g class="mr"><path d="M-22 -4H40M-34 6H26M-12 16H50"/></g>',
 "books": '<path class="b1" d="M-52 -14H48V6H-52Z"/><path class="b2" d="M-42 -32H54V-14H-42Z"/><path class="b3" d="M-48 -48H40V-32H-48Z"/><path class="pg" d="M34 -11H48V3H34ZM40 -29H54V-17H40ZM26 -45H40V-35H26Z"/><g transform="translate(-6 -48) scale(.55)">%s</g>' % lotus(o=.8),
 "phone": '<g transform="rotate(-7)"><rect x="-62" y="-16" width="124" height="20" rx="8" class="ph"/><rect x="-54" y="-18" width="108" height="5" rx="2" class="p2"/></g><g transform="translate(6 -16) scale(.62)">%s</g>' % lotus(o=.9),
 "drop": LEAF % (0, 0, 84, 18) + '<path class="vn" d="M-70 0H70M0 -15V15M-46 -10L46 10M-46 10L46 -10"/><path class="dr" d="M8 -36C20 -20 20 -8 8 -6C-4 -8 -4 -20 8 -36Z"/>'}
def scene(k, cls="", vb="-210 -170 420 240"): return '<svg class="cm-sc %s" viewBox="%s" aria-hidden="true"><g transform="translate(0 6)">%s</g>%s</svg>' % (cls, vb, RIP, THING[k])

# ---------- Gita ----------
def verses():
    out = {}
    for f in sorted(glob.glob(os.path.join(SITE, "_dev/work/sanatan/detail/gita-*.txt"))):
        n = f[-6:-4]; run = []
        for x in open(f, encoding="utf-8"):
            x = x.rstrip("\n")
            if x.startswith("% "): run.append(x[2:])
            elif x.startswith(": ") and run:
                m = tri(x[2:])
                for v in run: out[(n, re.search(r"\(([\d.]+)\)\s*$", v).group(1))] = ([re.sub(r"\s*\([\d.]+\)\s*$", "", y) for y in run], m)
                run = []
            elif not x.startswith("%r"): run = []
    return out
VS = verses()
def guj(s):
    s = s.replace("\u095c", "ड").replace("\u095d", "ढ").replace("\u093c", "")
    return "".join(chr(ord(c) + 0x180) if 0x900 <= ord(c) <= 0x97f and c not in "।॥" else c for c in s)
def verse(n, v, when=None, think=None, h="h3"):
    ls, m = VS[(n, v)]; ch = int(n); one = "<br>".join(re.sub(r" ([।॥])", "\u00a0\\1", x).replace("\u00a0। ", "\u00a0।<br>") for x in map(e, ls))
    ref = ("Bhagavad Gita ", "भगवद्गीता ", "ભગવદ્ ગીતા "); say = tuple(x + v for x in ref)
    return ('<article class="cm-verse">%s<p class="sa"><span class="l-en l-hi2" lang="sa">%s</span><span class="l-gu" lang="sa-Gujr">%s</span></p>%s%s<p class="rf"><a href="sanatan-gita-chapter-%d.html">%s</a></p></article>' % (
        "<%s>%s</%s>" % (h, P0(when), h) if when else "", one, guj(one), T(m, "p", "me"), '<p class="th">%s</p>' % T(think) if think else "", ch, P0(say)))

# ---------- widgets ----------
B = lambda t, a="", c="cm-btn": '<button type="button" class="%s"%s>%s</button>' % (c, " " + a if a else "", P0(t))
DOORS = [("calm-mind-stress-worry", "boat", ("My mind will not stop worrying", "मन चिंता करना बंद नहीं करता", "મન ચિંતા કરવાનું બંધ કરતું નથી")),
         ("calm-mind-better-sleep", "moon", ("I cannot sleep well", "मुझे ठीक से नींद नहीं आती", "મને બરાબર ઊંઘ આવતી નથી")),
         ("calm-mind-anger", "diya", ("I get angry quickly", "मुझे जल्दी गुस्सा आता है", "મને જલદી ગુસ્સો આવે છે")),
         ("calm-mind-exam-worry", "books", ("An exam is coming", "परीक्षा आ रही है", "પરીક્ષા આવી રહી છે")),
         ("calm-mind-phone-habits", "phone", ("The phone takes up my evenings", "मेरी शामें फ़ोन ले जाता है", "મારી સાંજ ફોન લઈ જાય છે")),
         ("calm-mind-breathing", "bud", ("I only want to breathe for five minutes", "मुझे बस पाँच मिनट साँस लेनी है", "મારે ફક્ત પાંચ મિનિટ શ્વાસ લેવો છે")),
         ("calm-mind-gita-thoughts", "drop", ("I would like a good thought", "मुझे एक अच्छा विचार चाहिए", "મને એક સારો વિચાર જોઈએ છે"))]
HARD = ("I feel I cannot go on", "लगता है अब और नहीं सह सकते", "લાગે છે કે હવે સહન નહીં થાય")
NUMS = [("14416", "14416", ("Tele MANAS, for any trouble of the mind", "टेली मानस, मन की किसी भी परेशानी के लिए", "ટેલિ માનસ, મનની કોઈ પણ તકલીફ માટે"), ("Free, day and night, in Gujarati, Hindi, English and other Indian languages. A Government of India service. Also 1-800-891-4416.", "मुफ़्त, दिन-रात, हिन्दी, गुजराती, अंग्रेज़ी और दूसरी भारतीय भाषाओं में। भारत सरकार की सेवा। दूसरा नंबर 1-800-891-4416।", "મફત, દિવસ-રાત, ગુજરાતી, હિન્દી, અંગ્રેજી અને બીજી ભારતીય ભાષાઓમાં. ભારત સરકારની સેવા. બીજો નંબર 1-800-891-4416.")),
        ("112", "112", ("Danger right now", "अभी खतरा हो", "અત્યારે જોખમ હોય"), ("Police, ambulance and fire, anywhere in India. In Gujarat 108 also brings an ambulance.", "पुलिस, एम्बुलेंस और दमकल, पूरे भारत में। गुजरात में एम्बुलेंस के लिए 108 भी।", "પોલીસ, એમ્બ્યુલન્સ અને ફાયર બ્રિગેડ, આખા ભારતમાં. ગુજરાતમાં એમ્બ્યુલન્સ માટે 108 પણ.")),
        ("1800-233-3330", "18002333330", ("Jeevan Aastha, Gujarat", "जीवन आस्था, गुजरात", "જીવન આસ્થા, ગુજરાત"), ("Suicide prevention counselling by Gandhinagar Police, free, day and night. Also 079-23210108.", "गांधीनगर पुलिस की आत्महत्या रोकथाम काउंसलिंग, मुफ़्त, दिन-रात। दूसरा नंबर 079-23210108।", "ગાંધીનગર પોલીસની આત્મહત્યા નિવારણ કાઉન્સેલિંગ, મફત, દિવસ-રાત. બીજો નંબર 079-23210108.")),
        ("1098", "1098", ("Children", "बच्चों के लिए", "બાળકો માટે"), ("Child helpline. A child can call too.", "चाइल्ड हेल्पलाइन। बच्चा खुद भी फ़ोन कर सकता है।", "ચાઇલ્ડ હેલ્પલાઇન. બાળક પોતે પણ ફોન કરી શકે.")),
        ("181", "181", ("Women", "महिलाओं के लिए", "મહિલાઓ માટે"), ("For violence or fear at home.", "घर में हिंसा या डर हो तो।", "ઘરમાં હિંસા કે ડર હોય તો.")),
        ("14567", "14567", ("Older people", "बुज़ुर्गों के लिए", "વડીલો માટે"), ("Elderline, for support, information and someone to talk to.", "एल्डरलाइन: सहारा, जानकारी और बात करने के लिए।", "એલ્ડરલાઇન: સહારો, માહિતી અને વાત કરવા માટે."))]
PLAN = [("Charge the phone outside the bedroom. Use a clock as the alarm.", "फ़ोन को सोने के कमरे के बाहर चार्ज करें। अलार्म के लिए घड़ी रखें।", "ફોન સૂવાના રૂમની બહાર ચાર્જ કરો. અલાર્મ માટે ઘડિયાળ રાખો."),
        ("Look up today's screen time in the settings and write it down.", "सेटिंग में आज का स्क्रीन टाइम देखें और लिख लें।", "સેટિંગમાં આજનો સ્ક્રીન ટાઇમ જુઓ અને લખી લો."),
        ("Turn off all notifications except calls and messages from people.", "फ़ोन कॉल और लोगों के मैसेज छोड़कर सारे नोटिफ़िकेशन बंद करें।", "ફોન કૉલ અને લોકોના મેસેજ સિવાયનાં બધાં નોટિફિકેશન બંધ કરો."),
        ("Remove one app that takes the most time, or log out of it.", "जो ऐप सबसे ज़्यादा समय लेता है, उसे हटा दें या लॉग आउट करें।", "જે ઍપ સૌથી વધારે સમય લે છે, તેને કાઢી નાખો કે લૉગ આઉટ કરો."),
        ("Keep all phones in one basket during meals.", "खाने के समय सबके फ़ोन एक टोकरी में रखें।", "જમતી વખતે બધાના ફોન એક ટોપલીમાં મૂકો."),
        ("No phone for the first half hour after waking.", "उठने के बाद पहले आधे घंटे फ़ोन नहीं।", "ઊઠ્યા પછી પહેલો અડધો કલાક ફોન નહીં."),
        ("Mute family and society groups. Read them once a day.", "परिवार और सोसायटी के ग्रुप म्यूट करें। दिन में एक बार पढ़ें।", "પરિવાર અને સોસાયટીનાં ગ્રૂપ મ્યૂટ કરો. દિવસમાં એક વાર વાંચો."),
        ("Turn off autoplay, so that the next video does not start by itself.", "ऑटोप्ले बंद करें, ताकि अगला वीडियो अपने आप शुरू न हो।", "ઑટોપ્લે બંધ કરો, જેથી આગલો વીડિયો આપોઆપ શરૂ ન થાય."),
        ("Go for one walk without the phone.", "एक बार फ़ोन के बिना टहलने जाएँ।", "એક વાર ફોન વગર ચાલવા જાઓ."),
        ("Spend one evening as a family with every phone off.", "एक शाम पूरा परिवार फ़ोन बंद करके साथ बिताए।", "એક સાંજ આખો પરિવાર ફોન બંધ કરીને સાથે વિતાવે.")]
SENSE = [("5", ("Look. Name five things you can see.", "देखें। पाँच चीज़ों के नाम लें जो दिख रही हैं।", "જુઓ. દેખાતી પાંચ વસ્તુઓનાં નામ લો.")), ("4", ("Touch. Name four things you can feel, such as your chair or your sleeve.", "छुएँ। चार चीज़ें महसूस करें, जैसे कुर्सी या कपड़ा।", "સ્પર્શ કરો. ચાર વસ્તુ અનુભવો, જેમ કે ખુરશી કે કપડું.")),
         ("3", ("Listen. Find three sounds, near or far.", "सुनें। पास या दूर की तीन आवाज़ें पहचानें।", "સાંભળો. નજીકના કે દૂરના ત્રણ અવાજ ઓળખો.")), ("2", ("Smell. Find two smells, such as soap or tea.", "सूँघें। दो गंध पहचानें, जैसे साबुन या चाय।", "સૂંઘો. બે ગંધ ઓળખો, જેમ કે સાબુ કે ચા.")),
         ("1", ("Taste. Take one sip of water, slowly.", "चखें। पानी का एक घूँट धीरे-धीरे पिएँ।", "ચાખો. પાણીનો એક ઘૂંટડો ધીમે ધીમે પીઓ.")), ("✓", ("Look around once more. You are here, and this moment is passing.", "एक बार फिर चारों ओर देखें। आप यहाँ हैं, और यह पल बीत रहा है।", "ફરી એક વાર આસપાસ જુઓ. તમે અહીં છો, અને આ ક્ષણ વીતી રહી છે."))]
AGE = [("9", "12", ("6 to 12 years", "6 से 12 वर्ष", "6થી 12 વર્ષ")), ("8", "10", ("13 to 17 years", "13 से 17 वर्ष", "13થી 17 વર્ષ")), ("7", "", ("18 to 60 years", "18 से 60 वर्ष", "18થી 60 વર્ષ")), ("7", "9", ("61 to 64 years", "61 से 64 वर्ष", "61થી 64 વર્ષ")), ("7", "8", ("65 and over", "65 या उससे ज़्यादा", "65 કે તેથી વધુ"))]
def pacer(hero=False):
    say = '<p class="say" aria-live="off"><span data-s="0">%s</span><span data-s="1" hidden>%s</span><span data-s="2" hidden>%s</span><span data-s="3" hidden>%s</span></p>' % tuple(map(P0, (("Ready when you are", "जब आप तैयार हों", "તમે તૈયાર હો ત્યારે"), ("Breathe in", "साँस लें", "શ્વાસ લો"), ("Breathe out", "साँस छोड़ें", "શ્વાસ છોડો"), ("Well done. Sit quietly for a moment.", "बहुत अच्छा। एक पल शांत बैठें।", "સરસ. એક ક્ષણ શાંત બેસો."))))
    opt = "" if hero else '<div class="opt" role="group" aria-label="Seconds in and out">%s</div>' % "".join('<button type="button" data-in="%d" data-out="%d" aria-pressed="%s">%s</button>' % (a, b, "true" if a == 4 else "false", P0(t)) for a, b, t in ((3, 4, ("Short: 3 and 4", "छोटी: 3 और 4", "ટૂંકો: 3 અને 4")), (4, 6, ("Long out: 4 and 6", "लंबी छोड़ें: 4 और 6", "લાંબો છોડો: 4 અને 6")), (5, 5, ("Even: 5 and 5", "बराबर: 5 और 5", "સરખો: 5 અને 5"))))
    go = '<button type="button" class="cm-btn" data-pace><span data-w="0">%s</span><span data-w="1" hidden>%s</span></button>' % (P0(("Start", "शुरू करें", "શરૂ કરો")), P0(("Stop", "रोकें", "અટકાવો")))
    art = '<svg class="cm-sc" viewBox="-210 -110 420 170" aria-hidden="true"><g transform="translate(0 6)">%s</g>%s%s%s</svg>' % (RIP, LEAF % (-34, 4, 40, 9), LEAF % (38, 6, 34, 8), lotus("live"))
    return '<div class="cm-pace%s">%s<div class="ct">%s<p class="n" aria-hidden="true">&nbsp;</p>%s%s</div></div>' % (" hero" if hero else "", art, say, opt, go)
def widget(w):
    if w == "doors":
        return '<ul class="cm-doors">%s<li class="hard"><a href="%s.html"><b>%s</b><span>%s</span></a></li></ul>' % ("".join('<li><a href="%s.html">%s<b>%s</b></a></li>' % (s, scene(k, vb="-110 -160 220 190" if k == "moon" else "-110 -90 220 120"), P0(t)) for s, k, t in DOORS), HELP, P0(HARD), P0(("Please do not stay alone with this. Open this page, or call 14416 now.", "कृपया इसके साथ अकेले न रहें। यह पेज खोलें, या अभी 14416 पर फ़ोन करें।", "કૃપા કરી આની સાથે એકલા ન રહો. આ પેજ ખોલો, કે અત્યારે 14416 પર ફોન કરો.")))
    if w == "gitaday":
        return '<div class="cm-day">%s</div>' % "".join('<div%s>%s</div>' % (" hidden" if i else "", verse(*v[:2], v[2], v[3])) for i, v in enumerate(GT)) + '<p><a class="cm-more" href="calm-mind-gita-thoughts.html">%s</a></p>' % P0(("All ten thoughts", "सभी दस विचार", "બધા દસ વિચાર"))
    if w == "help":
        return '<ul class="cm-nums">%s</ul>' % "".join('<li><a href="tel:%s">%s</a><div><b>%s</b><span>%s</span></div></li>' % (h, n, P0(a), P0(b)) for n, h, a, b in NUMS)
    if w == "crisis":
        return '<div class="cm-crisis"><p>%s</p><p>%s</p><div><a class="cm-btn" href="tel:14416">%s</a><a class="cm-btn line" href="tel:112">%s</a></div></div>' % (
            P0(("Are you thinking of ending your life, or of hurting yourself?", "क्या आप जीवन खत्म करने या खुद को चोट पहुँचाने की सोच रहे हैं?", "શું તમે જીવન પૂરું કરવાનું કે પોતાને ઈજા કરવાનું વિચારો છો?"), "strong"),
            P0(("Please talk to someone now. Such pain can ease, and there are people awake at this hour to listen. Do not stay alone. Sit with a person you trust while you call.", "कृपया अभी किसी से बात करें। ऐसी पीड़ा कम हो सकती है, और इस समय भी सुनने वाले लोग जाग रहे हैं। अकेले न रहें। किसी भरोसे के व्यक्ति के पास बैठकर फ़ोन करें।", "કૃપા કરી અત્યારે કોઈની સાથે વાત કરો. આવી પીડા ઓછી થઈ શકે છે, અને આ સમયે પણ સાંભળનારા લોકો જાગે છે. એકલા ન રહો. ભરોસાની વ્યક્તિ પાસે બેસીને ફોન કરો.")),
            P0(("Call 14416, free", "14416 पर फ़ोन करें, मुफ़्त", "14416 પર ફોન કરો, મફત")), P0(("In danger now: 112", "अभी खतरा हो: 112", "અત્યારે જોખમ હોય: 112")))
    if w == "lotus": return pacer()
    if w == "senses":
        return '<div class="cm-senses"><ol>%s</ol><p>%s</p></div>' % ("".join('<li><b aria-hidden="true">%s</b><span>%s</span></li>' % (n, P0(t)) for n, t in SENSE), B(("Next", "आगे", "આગળ"), "data-next hidden") + B(("Start again", "फिर से शुरू करें", "ફરી શરૂ કરો"), "data-again hidden", "cm-btn line"))
    if w == "worry":
        fld = lambda i, t: '<label for="cw-%s">%s</label><textarea id="cw-%s" rows="2" maxlength="300" autocomplete="off"></textarea>' % (i, P0(t), i)
        return '<div class="cm-worry">%s<div class="ch">%s%s</div><div data-a="yes" hidden>%s<p>%s</p></div><div data-a="no" hidden><p>%s</p></div><p class="cm-small">%s</p></div>' % (
            fld("w", ("My worry", "मेरी चिंता", "મારી ચિંતા")), B(("I can do something about it", "मैं इसके लिए कुछ कर सकता/सकती हूँ", "હું આના માટે કંઈક કરી શકું"), 'data-c="yes" aria-pressed="false"', "cm-pick"), B(("It is not in my hands", "यह मेरे हाथ में नहीं है", "આ મારા હાથમાં નથી"), 'data-c="no" aria-pressed="false"', "cm-pick"),
            fld("s", ("The first small step, and when I will do it", "पहला छोटा कदम, और कब करना है", "પહેલું નાનું પગલું, અને ક્યારે કરવું છે")), P0(("Good. Put it in your diary for that time. Until then you have done what can be done.", "अच्छा। इसे उस समय के लिए डायरी में लिख लें। तब तक जो हो सकता था वह आपने कर लिया।", "સરસ. તેને તે સમય માટે ડાયરીમાં લખી લો. ત્યાં સુધી જે થઈ શકે તે તમે કરી લીધું.")),
            P0(("Then give it a place. Keep 15 minutes each evening, not at bedtime, for such worries. When this one comes earlier in the day, tell yourself: at six o'clock. Then go back to what you were doing, or share it with someone close.", "तो इसे एक जगह दें। हर शाम 15 मिनट ऐसी चिंताओं के लिए रखें, पर सोने के समय नहीं। दिन में यह चिंता आए तो खुद से कहें: शाम छह बजे। फिर अपने काम पर लौट आएँ, या किसी अपने से बात करें।", "તો તેને એક જગ્યા આપો. રોજ સાંજે 15 મિનિટ આવી ચિંતાઓ માટે રાખો, પણ સૂવાના સમયે નહીં. દિવસે આ ચિંતા આવે તો પોતાને કહો: સાંજે છ વાગ્યે. પછી તમારા કામ પર પાછા ફરો, કે કોઈ નજીકની વ્યક્તિ સાથે વાત કરો.")),
            T(("If your worry is that you do not want to live, please call 14416 now instead.", "अगर चिंता यह है कि जीने का मन नहीं करता, तो कृपया अभी 14416 पर फ़ोन करें।", "જો ચિંતા એ છે કે જીવવાનું મન નથી થતું, તો કૃપા કરી અત્યારે 14416 પર ફોન કરો.")))
    if w == "bedtime":
        rows = "".join('<label><input type="radio" name="cb-age" data-min="%s" data-max="%s"%s><span>%s</span></label>' % (a, b, " checked" if i == 2 else "", P0(t)) for i, (a, b, t) in enumerate(AGE))
        tb = "".join("<tr><td>%s</td><td>%s</td></tr>" % (P0(t), P0(("%s to %s hours" % (a, b), "%s से %s घंटे" % (a, b), "%sથી %s કલાક" % (a, b)) if b else ("7 hours or more", "7 घंटे या ज़्यादा", "7 કલાક કે વધારે"))) for a, b, t in AGE)
        return '<div class="cm-bed"><fieldset><legend>%s</legend>%s</fieldset><div><label for="cb-wake">%s</label><input id="cb-wake" type="time" value="06:30" step="900"><p class="out" aria-live="polite"></p></div></div><details class="cm-det"><summary>%s</summary><table>%s</table></details>' % (
            P0(("Age", "उम्र", "ઉંમર")), rows, P0(("I want to wake up at", "मुझे इस समय उठना है", "મારે આ સમયે ઊઠવું છે")), P0(("Hours of sleep for each age", "हर उम्र के लिए नींद के घंटे", "દરેક ઉંમર માટે ઊંઘના કલાક")), tb)
    if w == "plan":
        return '<ol class="cm-plan">%s</ol><p class="cm-got" aria-live="polite"></p><p class="cm-np">%s</p>' % ("".join('<li><label><input type="checkbox" data-i="%d"><span>%s</span></label></li>' % (i, P0(t)) for i, t in enumerate(PLAN)), B(("Print the plan for the fridge door", "फ्रिज पर लगाने के लिए योजना छापें", "ફ્રિજ પર લગાડવા યોજના છાપો"), "data-print", "cm-btn line"))
    raise SystemExit("widget " + w)

# ---------- pages ----------
def parse():
    out = []
    for f in sorted(glob.glob(os.path.join(SRC, "pages-*.txt"))):
        for blk in re.split(r"^===\n", open(f, encoding="utf-8").read(), flags=re.M):
            P = dict(b=[], src=[])
            for line in blk.split("\n"):
                if not line.strip(): continue
                k, v = line.split(" ", 1); w = P.get("slug", "") + ": " + line[:40]
                if k in ("@slug", "@title", "@desc"): P[k[1:]] = v.strip()
                elif k in ("@name", "@sub"): P[k[1:]] = tri(v, w)
                elif k == "#": i, t = v.split(" | "); P["b"].append((k, i, tri(t, w)))
                elif k in "=.>!1": P["b"].append((k, tri(v, w)))
                elif k in ("TH", "TR"): P["b"].append((k, [tri(x, w) for x in v.split(" :: ")]))
                elif k == "W": P["b"].append((k, v.strip()))
                elif k == "G": a, t = v.split(" | "); P["b"].append((k, *a.split(), tri(t, w)))
                elif k == "V": a, t, d = v.split(" | "); P["b"].append((k, *a.split(), tri(t, w), tri(d, w)))
                elif k == "L": h, a, d = v.split(" | "); P["b"].append((k, h, tri(a, w), tri(d, w)))
                elif k == "SRC": P["src"].append(v.split(" | "))
                else: raise SystemExit("unknown line " + w)
            out.append(P)
    return out
PAGES = parse(); BY = {P["slug"]: P for P in PAGES}; ORDER = [P["slug"] for P in PAGES]
GT = [x[1:] for x in BY["calm-mind-gita-thoughts"]["b"] if x[0] == "V"]
ART = {s: k for s, k, _ in DOORS}; ART[HELP] = "boats"
def links(G):
    o = []
    for _, h, a, b in G:
        hs = h.split(",")
        for x in hs: assert os.path.exists(os.path.join(SITE, x)) or x[:-5] in BY, x
        o.append('<a href="%s"><b>%s</b><span>%s</span></a>' % (hs[0], P0(a), P0(b)) if len(hs) == 1 else "".join('<a class="l-%s" lang="%s" href="%s"><b>%s</b><span>%s</span></a>' % (l, l, x, e(a[i]), e(b[i])) for i, (l, x) in enumerate(zip(L, hs))))
    return '<div class="cm-links">%s</div>' % "".join(o)
def body(P):
    B_ = P["b"]; o = []; j = 0; op = False
    if B_[0][0] == "=": o.append(T(B_[0][1], "p", "lead")); j = 1
    while j < len(B_):
        k = B_[j][0]; same = ("TR",) if k == "TH" else (k,); z = j + 1
        while z < len(B_) and B_[z][0] in same and k not in "#W": z += 1
        G = B_[j:z]
        if k == "#": o.append('%s<section><h2 id="%s">%s</h2>' % ("</section>" if op else "", B_[j][1], P0(B_[j][2]))); op = True
        elif k in "=>!": o += [T(x[1], "p", {"=": "", ">": "cm-note", "!": "cm-warn"}[k]) for x in G]
        elif k == ".": o.append("<ul>%s</ul>" % "".join("<li>%s</li>" % T(x[1]) for x in G))
        elif k == "1": o.append('<ol class="cm-steps">%s</ol>' % "".join("<li>%s</li>" % T(x[1]) for x in G))
        elif k == "TH": hd = G[0][1]; o.append('<div class="cm-tb"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % ("".join("<th>%s</th>" % P0(c) for c in hd), "".join("<tr>%s</tr>" % "".join('<td><span class="h" aria-hidden="true">%s</span>%s</td>' % (P0(hd[i]), T(c)) for i, c in enumerate(x[1])) for x in G[1:])))
        elif k == "W": o += [widget(x[1]) for x in G]
        elif k == "G": o.append(("</section>" if op else "") + '<section class="cm-gita">' + verse(G[0][1], G[0][2], ("A thought from the Gita", "गीता से एक विचार", "ગીતામાંથી એક વિચાર"), G[0][3], "h2") + "</section>"); op = False
        elif k == "V": o.append('<div class="cm-verses">%s</div>' % "".join(verse(*x[1:]) for x in G))
        elif k == "L": o.append(links(G))
        j = z
    if op: o.append("</section>")
    if P["src"]: o.append('<details class="cm-det cm-src"><summary>%s</summary><ul lang="en">%s</ul></details>' % (P0(("Where this comes from", "यह जानकारी कहाँ से है", "આ માહિતી ક્યાંથી છે")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (q(u), e(t)) for t, u in P["src"])))
    return "\n".join(o)
MAIL = '<a href="mailto:sadbhaavclinic@gmail.com?subject=Calm%20Mind%20pages">sadbhaavclinic@gmail.com</a>'
CARE = ("This is general information. It does not replace the advice of a doctor or counsellor. Seen a mistake? Please write to %s." % MAIL, "यह सामान्य जानकारी है। यह डॉक्टर या काउंसलर की सलाह की जगह नहीं लेती। कोई भूल दिखे तो कृपया %s पर लिखें।" % MAIL, "આ સામાન્ય માહિતી છે. તે ડૉક્ટર કે કાઉન્સેલરની સલાહની જગ્યા લેતી નથી. કોઈ ભૂલ દેખાય તો કૃપા કરી %s પર લખો." % MAIL)
base = rd("child-eye-test-age-guide.html")
HEAD, FOOT = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown"), base[base.index('<footer class="ftco-footer">'):]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
# the help page has no clinic WhatsApp button or contact bar: the helpline numbers must be the only thing to press
HFOOT, k = re.subn(r'\s*<a href="[^"]*" class="whatsapp-float".*?</a>', "", FOOT, flags=re.S); assert k == 1
HFOOT, k = re.subn(r'\s*<script src="sticky-contact-bar/[^\n]*', "", HFOOT); assert k == 1
EARLY = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
         "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
def shell(P):
    slug, title, desc = P["slug"], P["title"], P["desc"]; f = slug + ".html"; assert len(desc) <= 165 and len(title) <= 62, (slug, len(desc), len(title))
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title), HEAD, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, q(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/calm-mind.jpg").replace(URL + "child-eye-test-age-guide.html", URL + f)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/calm-mind.css?v=%s">\n    %s' % (VER, EARLY))
    hub = slug == HUB; crumbs = [("Home", "index.html"), (NAME[0], HUB + ".html")] + ([] if hub else [(P["name"][0], f)])
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + ("" if u == "index.html" else u)} for i, (n, u) in enumerate(crumbs)]},
           {"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": desc, "url": URL + f, "inLanguage": list(L), "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}]
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in lds) + "  " + h[z:]
    cr = '<a href="index.html">%s</a> / ' % P0(("Home", "मुखपृष्ठ", "મુખ્ય પેજ")) + ("<span>%s</span>" % P0(NAME) if hub else '<a href="%s.html">%s</a> / <span>%s</span>' % (HUB, P0(NAME), P0(P["name"])))
    art = pacer(True) if hub else scene(ART[slug], "big", "-210 -170 420 240" if ART[slug] == "moon" else "-210 -105 420 175")
    hero = '<section class="cm-hero%s"><div class="container"><div class="tx"><p class="cr">%s</p><h1>%s</h1><p class="sub">%s</p></div><div class="ar">%s</div></div></section>\n' % (" hub" if hub else " night" if ART[slug] == "moon" else "", cr, P0(P["name"]), P0(P["sub"]), art)
    bar = ('<div class="cm-bar"><div class="container"><a class="hm" href="%s.html">%s</a><a class="hp" href="%s">%s</a><div class="cm-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div></div>\n') % (
        HUB, P0(NAME), "tel:14416" if slug == HELP else HELP + ".html", P0(("Call 14416", "14416 पर फ़ोन करें", "14416 પર ફોન કરો") if slug == HELP else ("Need help now?", "अभी मदद चाहिए?", "અત્યારે મદદ જોઈએ?")))
    end = "" if hub else '<nav class="cm-rest"><h2>%s</h2><div>%s</div></nav>' % (P0(("More in Calm Mind", "शांत मन में और पेज", "શાંત મનમાં વધુ પેજ")), "".join('<a href="%s.html">%s</a>' % (s, P0(BY[s]["name"])) for s in ORDER if s != slug))
    foot = HFOOT if slug == HELP else FOOT; s = '<script src="js/site-extras.js'; assert s in foot
    wr(f, h + hero + '<div class="cm" data-p="%s">\n' % slug + bar + '<div class="container">\n' + body(P) + "\n" + end + '<div class="cm-care">%s</div>' % "".join('<p class="l-%s" lang="%s">%s</p>' % (l, l, x) for l, x in zip(L, CARE)) + "\n</div>\n</div>\n" + foot.replace(s, '<script src="js/calm-mind.js?v=%s" defer></script>\n%s' % (VER, s), 1))
for P in PAGES: shell(P)

# ---------- links from other pages, sitemap, search ----------
if "--draft" not in sys.argv:
    EX, PH, GI, BR = "calm-mind-exam-worry", "calm-mind-phone-habits", "calm-mind-gita-thoughts", HUB
    PTR = {"pranayam-breathing-guide": (BR, ""), "sanatan-gita-chapter-2": (GI, ""), "sanatan-gita-chapter-6": (GI, ""), "screens-children-family-plan": (PH, "en"), "screens-gaming-eyes-hindi": (PH, "hi"), "screens-gaming-eyes-gujarati": (PH, "gu")}
    for a in ("12-15", "15-18", "18-20"):
        for l, x in zip(L, ("", "-hindi", "-gujarati")): PTR["bright-kids-%s-years%s" % (a, x)] = (EX, l)
    OPEN = ("Open the page", "पेज खोलें", "પેજ ખોલો"); foot = '<footer class="ftco-footer">'
    for f, (s, l1) in PTR.items():
        t = o = rd(f + ".html"); t = re.sub(r"<!-- cm:ptr -->.*?<!-- /cm:ptr -->\n", "", t, flags=re.S); assert t.count(foot) == 1, f
        x = "".join('<div class="container%s" lang="%s"><div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;background:#E3EFF1;border-radius:14px;padding:20px 24px;margin:0 0 40px"><p style="margin:0;flex:1 1 260px;color:#123440"><strong style="color:#123440">%s</strong><br>%s</p><a href="%s.html%s" style="background:#A3275D;color:#fff;border-radius:999px;padding:12px 22px;font-weight:600">%s</a></div></div>' % (
            "" if l1 else " l-" + l, l, e(BY[s]["name"][i]), e(BY[s]["sub"][i]) if s != HUB else e(("Stress, sleep, anger, exams and phone habits.", "तनाव, नींद, क्रोध, परीक्षा और फ़ोन की आदत।", "તણાવ, ઊંઘ, ક્રોધ, પરીક્ષા અને ફોનની ટેવ.")[i]), s, "?lang=" + l if l != "en" else "", OPEN[i]) for i, l in enumerate(L) if l1 in ("", l))
        t = t.replace(foot, "<!-- cm:ptr -->" + x + "<!-- /cm:ptr -->\n" + foot)
        if t != o: wr(f + ".html", t)
    sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
    for P in PAGES:
        u = P["slug"] + ".html"
        if URL + u + "<" not in sm: sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
        if u in have: have[u].update(title=P["title"], desc=P["desc"])
        else: ix.append({"title": P["title"], "url": u, "desc": P["desc"]})
    wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("pages", len(PAGES), "verses", len(GT))
