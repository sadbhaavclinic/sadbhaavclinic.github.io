#!/usr/bin/env python3
"""One "Family & Health" box in the sidebar of the eye and dental clinic pages, and the order of the boxes (owner, 1 Jan 2027).
Usage: python3 -I _dev/tools/build_family_side.py <site folder>      Safe to run again.
Order: clinic and patient boxes first (question box, lens simulator, treatment lists, patient articles), then Family & Health, then My Books.
It replaces the old Bright Kids Corner (bk:side) and Sanatan Gyan Corner (sg:side) boxes; build_bright_kids.py and build_sanatan.py no longer add them.
Look: css/family-side.css. Raise V when it changes.
"""
import os, re, sys
SITE = sys.argv[1]; V = "20270101"
rd = lambda f: open(os.path.join(SITE, f), encoding="utf-8", newline="").read()
def wr(f, t): open(os.path.join(SITE, f), "w", encoding="utf-8", newline="").write(t)
# address, icon, English, Gujarati, Hindi. Bright Kids has a page per language; the others switch with ?lang=
LINKS = [
 ("family-eye-health.html", "fa-eye", "Family Eye Health", "પરિવારની આંખોની સંભાળ", "परिवार की आँखों की सेहत"),
 ("home-first-aid.html", "fa-kit-medical", "Home First Aid", "ઘરે પ્રાથમિક સારવાર", "घर पर प्राथमिक उपचार"),
 ("elders-corner.html", "fa-person-cane", "Elders' Corner", "વડીલોનો કોર્નર", "बुज़ुर्गों का कॉर्नर"),
 ("daily-life-hacks.html", "fa-lightbulb", "Daily Life Hacks", "રોજના સરળ નુસખા", "रोज़ के आसान नुस्खे"),
 ("bright-kids-corner.html", "fa-puzzle-piece", "Bright Kids Corner", "બાળકો માટે Bright Kids Corner", "बच्चों के लिए Bright Kids Corner"),
 ("yoga-pranayam.html", "fa-spa", "Yoga and Pranayam", "યોગ અને પ્રાણાયામ", "योग और प्राणायाम"),
 ("sanatan-dharma-knowledge.html", "fa-om", "Sanatan Gyan Corner", "સનાતન જ્ઞાન કોર્નર", "सनातन ज्ञान कॉर्नर"),
]
HEAD = {"en": "Family &amp; Health", "gu": "પરિવાર અને આરોગ્ય", "hi": "परिवार और सेहत"}
ALL = {"en": "See all", "gu": "બધું જુઓ", "hi": "सब कुछ देखें"}
LONG = {"gu": "-gujarati.html", "hi": "-hindi.html"}
def url(u, l):
    if l == "en": return u
    return u.replace(".html", LONG[l]) if u == "bright-kids-corner.html" else u + "?lang=" + l
def box(l):
    i = {"en": 2, "gu": 3, "hi": 4}[l]
    li = "".join('<li><a href="%s"><span class="fa-solid %s" aria-hidden="true"></span>%s</a></li>\n' % (url(x[0], l), x[1], x[i]) for x in LINKS)
    return '<!-- fh:side --><div class="cr-side-card fh-side"%s><h3>%s</h3><ul>\n%s</ul><a class="cr-btn" href="%s">%s</a></div><!-- /fh:side -->\n' % (
        "" if l == "en" else ' lang="%s"' % l, HEAD[l], li, url("explore.html", l), ALL[l])
for l in HEAD:
    for u in [x[0] for x in LINKS] + ["explore.html"]: assert os.path.exists(os.path.join(SITE, url(u, l).split("?")[0])), "missing page: " + url(u, l)
CSS = '<link rel="stylesheet" href="css/family-side.css?v=%s">' % V
BOOKS = re.compile(r'[ \t]*<div class="sidebar-box[^"]*sidebar-box-mykindlebooks">(?:(?!<div|</div>).)*</div>\s*?\n', re.S)
LIST = re.compile(r'<details class="cr-side-list">.*?</details>[ \t]*\n?', re.S)
n = ch = 0
for f in sorted(os.listdir(SITE)):
    if not f.endswith(".html"): continue
    t = o = rd(f)
    if not re.search(r'<body class="theme-clinic', t) or "sidebar-box-mykindlebooks" not in t: continue
    t = re.sub(r"<!-- (bk|sg|fh):side -->.*?<!-- /\1:side -->\n?", "", t, flags=re.S)
    b = BOOKS.findall(t); assert len(b) == 1, (f, "books box", len(b))
    t = t.replace(b[0], "", 1)
    lists = list(LIST.finditer(t)); assert lists, (f, "no treatment list")
    k = lists[-1].end(); l = re.search(r'<html[^>]* lang="(\w+)', t).group(1)
    t = t[:k] + box(l if l in HEAD else "en") + b[0] + t[k:]
    t = re.sub(r'<link rel="stylesheet" href="css/family-side\.css[^>]*>\n?', "", t).replace("</head>", CSS + "\n</head>", 1)
    n += 1
    if t != o: wr(f, t); ch += 1
print("Family & Health box on", n, "pages; changed now", ch)
