#!/usr/bin/env python3
"""Grouped More menu on every clinic page, and a clinic-only home page (owner, 31 Dec 2026).
Usage: python3 -I _dev/tools/build_menu_home.py <site folder>
Run it LAST with footer_family.py, after build_explore.py, build_bright_kids.py, build_sanatan.py, build_sanskrit.py and
build_clinic_easy.py: those tools write the old flat menu, the home cards and the old home strip, and this one undoes that.
Safe to run again. Tapping is handled at the end of js/main.js; the look is the "MORE MENU" block at the end of css/clinic-refresh.css.
"""
import os, re, sys
SITE = sys.argv[1]
V = "20270101b"  # cache tag for clinic-refresh.css on clinic pages
JV = "20261231m"  # cache tag for main.js on clinic pages
EV = "20261231"  # cache tag for clinic-easy.css
rd = lambda f: open(os.path.join(SITE, f), encoding="utf-8", newline="").read()
def wr(f, t): open(os.path.join(SITE, f), "w", encoding="utf-8", newline="").write(t)

# ---------- the menu: edit the lists here. A group with one address instead of a list is a plain link. ----------
MENU = [
 ("patients", "Patients", [("clinic-fees.html", "Fees"), ("patient-animations.html", "Treatments in Moving Pictures"), ("dental-problem-guide.html", "Dental Problem Guide"), ("how-we-sterilise-dental-instruments.html", "How We Sterilise"),
   ("understand-your-reports.html", "Understand Your Reports"), ("family-eye-health.html", "Family Eye Health"), ("eye-health-guides-for-patients.html", "Eye Health Guides"), ("cashless-facilities.html", "Cashless"), ("cashless-help-desk-insurance-forms-india.html", "Insurance Forms (Cashless Help Desk)"), ("testimonials.html", "Testimonials"),
   ("faq.html", "FAQ"), ("gallery.html", "Gallery"), ("contactus.html", "Contact")]),
 ("doctors", "Doctors", [("ophthalmology.html", "RPC Rounds"), ("eye-simulators.html", "Simulators and Animations"), ("mock-tests.html", "Mock Tests"), ("mykindlebooks.html", "Books")]),
 ("family", "Family &amp; Learning", "explore.html"),
]
def menu():
    I = " " * 16; o = []
    for k, name, links in MENU:
        if isinstance(links, str):
            o.append('%s<div class="mm-g"><a class="mm-b mm-one" href="%s">%s</a></div>\n' % (I, links, name)); continue
        o.append('%s<div class="mm-g">\n%s  <button type="button" class="mm-b" id="mm-%s-b" aria-expanded="false" aria-controls="mm-%s">%s</button>\n%s  <div class="mm-l" id="mm-%s" role="group" aria-labelledby="mm-%s-b">\n' % (I, I, k, k, name, I, k, k))
        o += ['%s    <a class="dropdown-item" href="%s">%s</a>\n' % (I, u, n) for u, n in links]
        o.append("%s  </div>\n%s</div>\n" % (I, I))
    return '<div class="dropdown-menu mm" aria-labelledby="moreNavDropdown">\n' + "".join(o) + " " * 14 + "</div>\n" + " " * 12 + "</li>"
for _, _, l in MENU:
    for u in ([l] if isinstance(l, str) else [x[0] for x in l]): assert os.path.exists(os.path.join(SITE, u)), "missing page: " + u
n = 0; M = menu()
for f in sorted(os.listdir(SITE)):
    if not f.endswith(".html"): continue
    t = o = rd(f)
    if 'id="moreNavDropdown"' not in t: continue
    t, c = re.subn(r'(?s)<div class="dropdown-menu[^"]*" aria-labelledby="moreNavDropdown">.*?</div>\s*</li>', lambda m: M, t)
    t, a = re.subn(r"css/clinic-refresh\.css\?v=\w+", "css/clinic-refresh.css?v=" + V, t); t, b = re.subn(r"js/main\.js\?v=\w+", "js/main.js?v=" + JV, t)
    assert (c, a, b) == (1, 1, 1), (f, c, a, b)
    n += 1
    if t != o: wr(f, t)

# ---------- home pages: three links under the banner; no family cards and no floating books box ----------
HOME = {
 "index.html": ("Plan your visit", [("clinic-fees.html", "Fees", "Starting costs, dental and eye"), ("book-appointment.html", "Book a visit", "Choose the problem, day and time"), ("dental-problem-guide.html", "Dental problem guide", "What it may be and how soon to come")]),
 "index-gujarati.html": ("તમારી મુલાકાત માટે", [("clinic-fees.html", "ફી", "દાંત અને આંખની સારવારનો શરૂઆતનો ખર્ચ (અંગ્રેજીમાં)"), ("book-appointment.html", "અપોઇન્ટમેન્ટ લો", "તકલીફ, દિવસ અને સમય પસંદ કરો (અંગ્રેજીમાં)"), ("dental-problem-guide.html", "દાંતની તકલીફની માર્ગદર્શિકા", "શું હોઈ શકે અને કેટલું જલદી આવવું (અંગ્રેજીમાં)")]),
}
CSS = '<link rel="stylesheet" href="css/clinic-easy.css?v=%s">' % EV
for f, (h, links) in HOME.items():
    t = rd(f)
    t = re.sub(r"(?s)<!-- ce:links -->.*?<!-- /ce:links -->\n?", "", t)
    t = re.sub(r"(?s)<!-- xp:tiles -->.*?<!-- /xp:tiles -->\n?", "", t)
    t = re.sub(r'\s*<link rel="stylesheet" href="css/explore\.css[^>]*>', "", t)
    t = re.sub(r'[ \t]*<script src="book-carousel/book-carousel\.js[^>]*></script>\n?', "", t)
    if "css/clinic-easy.css" not in t: t = t.replace("</head>", CSS + "\n</head>", 1)
    s = '<!-- ce:links --><section class="ce-links" aria-label="%s"><div class="container"><p class="h">%s</p><div class="g">%s</div></div></section><!-- /ce:links -->\n' % (h, h, "".join('<a href="%s"><b>%s</b><span>%s</span></a>' % x for x in links))
    assert t.count('<div class="cr-trust">') == 1, f
    k = t.rindex("\n", 0, t.index('<div class="cr-trust">')) + 1
    wr(f, t[:k] + s + t[k:])
print("menu on", n, "pages; two home pages done")
