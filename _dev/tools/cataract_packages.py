#!/usr/bin/env python3
"""Cataract packages and prices, in one place (the owner's package sheet, 1 Jan 2027).
Usage: python3 -I _dev/tools/cataract_packages.py <site folder>     Safe to run again. Run it after every other builder.
Change a price, name or note below and run: it rewrites the package block on cataract-surgery-packages.html and cataractpackages.html, the cataract rows on the
five international pages, and the price range in titles, descriptions, share text, FAQ, links and the search entry.
Percentages are the owner's and always shown as approximate. Never promise "no glasses", "maximum safety" or "protects the retina", and keep the night halo line."""
import os, re, sys
S = sys.argv[1]; LOW, HIGH, TORIC = "25,000", "1,20,000", "1,40,000"; WHEN = {"en": "January 2027", "gu": "જાન્યુઆરી 2027"}
rd = lambda f: open(os.path.join(S, f), encoding="utf-8", newline="").read()
changed = []
def wr(f, t, o):
    if t != o: open(os.path.join(S, f), "w", encoding="utf-8", newline="").write(t); changed.append(f)

# name, lens, distance, intermediate, near, note EN, note GU, price, with toric, tint
P = [
 ("Premium Freedom", ("Imported ERV, FRV or trifocal lens", "ઇમ્પોર્ટેડ ERV, FRV અથવા ટ્રાયફોકલ લેન્સ"), "95–100%", "90–95%", "90–95%",
  "Most daily tasks, such as driving, TV, laptop and phone, are usually possible without glasses. Near vision is usually weaker with an ERV (EDOF) lens, so small print may need reading glasses. Some people see glare or rings around lights at night.",
  "ડ્રાઇવિંગ, ટીવી, લેપટોપ અને ફોન જેવાં રોજનાં મોટાભાગનાં કામ સામાન્ય રીતે ચશ્મા વગર થઈ શકે. ERV (EDOF) લેન્સમાં નજીકનું સામાન્ય રીતે થોડું ઓછું દેખાય છે, એટલે બારીક અક્ષર માટે ચશ્મા જોઈ શકે. અમુક લોકોને રાત્રે લાઇટની આસપાસ ઝગમગાટ કે ગોળ વલયો દેખાય છે.",
  ("₹1,00,000 to ₹1,20,000", "₹1,00,000 થી ₹1,20,000"), ("₹1,20,000 to ₹1,40,000", "₹1,20,000 થી ₹1,40,000")),
 ("Monofocal Advanced / Active", ("Enhanced monofocal lens", "એન્હાન્સ્ડ મોનોફોકલ લેન્સ"), "90–95%", "75–80%", "50%",
  "For a digital lifestyle: clear vision for TV and driving, and good for computer desk work. Reading glasses are needed at times, mostly for small print.",
  "કમ્પ્યુટર પર કામ કરનારા માટે: ટીવી અને ડ્રાઇવિંગમાં સ્પષ્ટ દેખાય, અને કમ્પ્યુટરના કામમાં પણ સારું. ક્યારેક વાંચવાના ચશ્મા જોઈએ, ખાસ કરીને બારીક અક્ષર માટે.",
  ("₹60,000",) * 2, ("₹75,000",) * 2),
 ("Standard HD (High Definition)", ("Monofocal lens", "મોનોફોકલ લેન્સ"), "90–95%", "20%", "0%",
  "The lens is aspheric, yellow-tinted or both, depending on the lens company. Special optics that reduce glare, for night driving and crisp TV viewing. Reading glasses are needed.",
  "લેન્સ એસ્ફેરિક, પીળા રંગનો અથવા બંને હોઈ શકે, તે લેન્સની કંપની પર આધાર રાખે છે. ઝગમગાટ ઘટાડતી ખાસ ડિઝાઇન, રાત્રે ડ્રાઇવિંગ અને ટીવી જોવા માટે સારી. વાંચવાના ચશ્મા જરૂરી છે.",
  ("₹45,000",) * 2, ("₹60,000",) * 2),
 ("Standard Comfort", ("Preloaded monofocal lens", "પ્રીલોડેડ મોનોફોકલ લેન્સ"), "90–95%", "20%", "0%",
  "The lens comes already loaded in a sterile injector, so it goes into the eye without being handled. Clear distance vision. Reading glasses are needed.",
  "લેન્સ પહેલેથી જંતુરહિત ઇન્જેક્ટરમાં મૂકેલો આવે છે, એટલે તેને અડ્યા વગર આંખમાં મુકાય છે. દૂરનું સ્પષ્ટ દેખાય. વાંચવાના ચશ્મા જરૂરી છે.",
  ("₹30,000 to ₹35,000", "₹30,000 થી ₹35,000"), None),
 ("Essential Care", ("Basic monofocal lens", "સાદો મોનોફોકલ લેન્સ"), "90–95%", "0%", "0%",
  "Clear distance vision on a budget. Glasses are needed for all reading, computer and close work.",
  "ઓછા બજેટમાં દૂરનું સ્પષ્ટ દેખાય. વાંચવા, કમ્પ્યુટર અને નજીકનાં બધાં કામ માટે ચશ્મા જરૂરી છે.",
  ("₹25,000",) * 2, None),
]
T = {
 "en": dict(i=0, chooser="iol-vision-simulator.html#choose", hello="Namaste! After removing your cataract, we place a high-quality artificial lens inside your eye. This table will help you choose the lens that fits your daily routine and lifestyle.",
   pts=[("A lifetime decision.", "Cataract surgery is normally done once for each eye, and the lens you choose stays with you for life. Choose the lens that suits your daily needs."),
        ("What a good result depends on.", "Careful check-ups before surgery, skilled surgery and the quality of the lens. Please do not compare our complete care packages with the price of a lens alone elsewhere.")],
   h="Let me help you choose the best lens for you", ask="Answer five short questions", ask2=" and see which lens types to discuss with your doctor.",
   rng="Our packages range from ₹%s to ₹%s per eye, and up to ₹%s when a toric lens is needed for astigmatism." % (LOW, HIGH, TORIC),
   cap="Freedom from glasses, approximate", th=["Package", "Distance", "Middle", "Near", "What to expect", "Price per eye", "With toric lens"],
   sub=["", "TV, driving", "computer, desk", "reading, mobile", "", "surgery and lens", "if astigmatism needs it"], na="Not available",
   notes=["The percentages are approximate. Some people may still need glasses, depending on the condition of the eye and their earlier glasses power.",
          "Please discuss with your doctor which option is best for your eyes. Your doctor will also tell you if you need a toric lens.",
          "Prices include the total surgery fee and the cost of the lens.",
          "Basic medicines and cataract goggles (worth about ₹500) are currently free with every package."], upd="Rates last updated January 2027. Please confirm the current rate at your consultation."),
 "gu": dict(i=1, chooser="which-lens-fits-me-gujarati.html", hello="નમસ્તે! તમારી આંખમાંથી મોતિયાવાળો કુદરતી લેન્સ દૂર કર્યા પછી, અમે તમારી આંખમાં ઉચ્ચ ગુણવત્તાવાળો કૃત્રિમ નેત્રમણિ (લેન્સ) મૂકીએ છીએ. નીચેનું કોષ્ટક તમને તમારી દિનચર્યા અને જીવનશૈલીને અનુકૂળ આવે તેવો નેત્રમણિ પસંદ કરવામાં મદદ કરશે.",
   pts=[("જીવનભરનો નિર્ણય.", "મોતિયાનું ઓપરેશન સામાન્ય રીતે દરેક આંખમાં એક જ વાર થાય છે, અને તમે પસંદ કરેલો નેત્રમણિ આજીવન તમારી સાથે રહે છે. તમારી રોજિંદી જરૂરિયાતોને અનુકૂળ નેત્રમણિ પસંદ કરો."),
        ("સારા પરિણામ માટે શું જરૂરી છે.", "ઓપરેશન પહેલાંની ઝીણવટભરી તપાસ, કુશળતાથી કરેલી સર્જરી અને નેત્રમણિની ગુણવત્તા. કૃપા કરીને અમારા સંપૂર્ણ સંભાળવાળા પેકેજની સરખામણી બીજે ક્યાંયના ફક્ત લેન્સના ભાવ સાથે ન કરશો.")],
   h="ચાલો, હું તમને શ્રેષ્ઠ નેત્રમણિ પસંદ કરવામાં મદદ કરું", ask="પાંચ ટૂંકા પ્રશ્નોના જવાબ આપો", ask2=" અને ડૉક્ટર સાથે કયા પ્રકારના લેન્સ વિશે વાત કરવી તે જુઓ.",
   rng="અમારા પેકેજ એક આંખ દીઠ ₹%s થી ₹%s સુધીના છે. સિલિન્ડર નંબર (astigmatism) માટે ટોરિક લેન્સ જરૂરી હોય તો ₹%s સુધી." % (LOW, HIGH, TORIC),
   cap="ચશ્માથી મુક્તિ, અંદાજિત", th=["પેકેજ", "દૂરની દ્રષ્ટિ", "મધ્યમ દ્રષ્ટિ", "નજીકની દ્રષ્ટિ", "શું અપેક્ષા રાખવી", "એક આંખનો ભાવ", "ટોરિક લેન્સ સાથે"],
   sub=["", "ટીવી, ડ્રાઇવિંગ", "કમ્પ્યુટર, ડેસ્ક", "વાંચન, મોબાઇલ", "", "ઓપરેશન અને લેન્સ", "સિલિન્ડર નંબર માટે જરૂર હોય તો"], na="ઉપલબ્ધ નથી",
   notes=["ટકાવારી અંદાજિત છે. આંખની સ્થિતિ અને અગાઉના નંબરના કારણે અમુક દર્દીને ચશ્માની જરૂર રહી શકે છે.",
          "તમારી આંખ માટે કયો નેત્રમણિ શ્રેષ્ઠ રહેશે તે માટે તમારા ડૉક્ટરની સલાહ અવશ્ય લો. ટોરિક લેન્સની જરૂર છે કે નહીં તે પણ ડૉક્ટર જણાવશે.",
          "અહીં દર્શાવેલી કિંમતમાં ઓપરેશન અને નેત્રમણિનો ખર્ચ સામેલ છે.",
          "સામાન્ય દવાઓ તથા મોતિયાના ચશ્મા (આશરે ₹500) હાલમાં દરેક પેકેજ સાથે ફ્રી આપવામાં આવે છે."], upd="ભાવ છેલ્લે જાન્યુઆરી 2027માં અપડેટ કર્યા છે. હાલનો ભાવ તપાસ વખતે પૂછી લેશો."),
}
CSS = """<style>.pk-t{width:100%;border-collapse:separate;border-spacing:0;border:1px solid #EFDCCB;border-radius:12px;overflow:hidden;margin:8px 0 14px;background:#fff;font-size:15.5px;line-height:1.45}
.pk-t caption{caption-side:top;color:#5B2410;font-weight:600;padding:0 0 8px}.pk-t th,.pk-t td{padding:10px 9px;border-top:1px solid #EFDCCB;vertical-align:top;text-align:left}
.pk-t thead th{background:#FBEFE4;color:#5B2410;border-top:0;font-size:14.5px}.pk-t thead small,.pk-t .ty{display:block;font-weight:400;font-size:13px;color:#4A3A32}.pk-t tbody th{color:#5B2410;min-width:120px}.pk-t .pr{font-weight:700;color:#8A3A0B}.pk-t .n{white-space:nowrap}
.pk-i{padding-left:20px}.pk-n{font-size:15px;padding-left:20px}
@media(max-width:1199.98px){.pk-t,.pk-t tbody,.pk-t caption{display:block;border:0;background:none;overflow:visible}.pk-t thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.pk-t tr{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #EFDCCB;border-radius:12px;background:#fff;margin:0 0 14px;overflow:hidden}.pk-t th,.pk-t td{border:0;padding:9px 12px}
.pk-t tbody th{grid-column:1/-1;background:#FBEFE4;font-size:18px}.pk-t td.w{grid-column:1/-1}.pk-t td.pr{grid-column:1/-1;display:flex;justify-content:space-between;gap:12px;border-top:1px solid #EFDCCB}.pk-t td.pr .n{text-align:right}.pk-t td[data-l]:before{content:attr(data-l);display:block;font-weight:500;font-size:13.5px;color:#4A3A32}.pk-t .pc{font-weight:600}}</style>"""
def block(l):
    t = T[l]; i = t["i"]; th = t["th"]
    rows = "".join('<tr><th scope="row">%s<span class="ty">%s</span></th><td class="n pc" data-l="%s">%s</td><td class="n pc" data-l="%s">%s</td><td class="n pc" data-l="%s">%s</td><td class="w">%s</td><td class="pr" data-l="%s"><span class="n">%s</span></td><td class="pr" data-l="%s"><span class="n">%s</span></td></tr>\n' % (
        n, ty[i], th[1], a, th[2], b, th[3], c, (ne, ng)[i], th[5], pr[i], th[6], to[i] if to else t["na"]) for n, ty, a, b, c, ne, ng, pr, to in P)
    rows = re.sub(r'<span class="n">([^<]*(?: to | થી )[^<]*)</span>', lambda m: '<span>%s</span>' % m[1], rows)
    return '<!--pk--><div class="pk" lang="%s">%s\n<p>%s</p>\n<ul class="pk-i">%s</ul>\n<h3 class="mt-4" id="packages">%s</h3>\n<p><strong>%s</strong></p>\n<p><a href="%s"><strong>%s</strong></a>%s</p>\n<table class="pk-t"><caption>%s</caption><thead><tr>%s</tr></thead>\n<tbody>%s</tbody></table>\n<ol class="pk-n">%s</ol>\n<p class="text-muted" style="font-size:14px;"><em>%s</em></p></div><!--/pk-->\n' % (
        l, CSS, t["hello"], "".join("<li><strong>%s</strong> %s</li>" % p for p in t["pts"]), t["h"], t["rng"], t["chooser"], t["ask"], t["ask2"], t["cap"],
        "".join('<th scope="col">%s%s</th>' % (h, "<small>%s</small>" % s if s else "") for h, s in zip(th, t["sub"])), rows, "".join("<li>%s</li>" % n for n in t["notes"]), t["upd"])

OLD = {"cataract-surgery-packages.html": ("en", r'(?s)[ \t]*(?:<!--pr-->.*?<!--/pr-->\n)?<div class="table-responsive">\s*<table class="table table-bordered">\s*<thead>\s*<tr><th>Package</th>.*?<p><strong>A note on comparing prices:</strong>.*?</p>\n'),
       "cataractpackages.html": ("gu", r'(?s)[ \t]*<p>ઉપર ચિત્રમાં મોતિયાના.*?<p>\* Please don\'t compare.*?</p>\n')}
EXTRA = {"cataract-surgery-packages.html": [
  ("These are our current package rates by intraocular lens (IOL) type; see our full", "These are our current packages; see our full"),
  (re.compile(r'<p>Monofocal spheric is an economical option.*?listed in the packages above\.</p>', re.S), '<p>Essential Care and Standard Comfort give clear distance vision, with glasses for reading. Standard HD adds optics that reduce glare, which helps if you drive at night. Monofocal Advanced / Active gives the same reliable distance vision plus clearly better middle-distance vision, for a computer screen, the car dashboard or cooking. Premium Freedom gives the widest range, but some people notice rings around lights at night, and it does not suit every eye. No lens is "best" for everyone: the right choice depends on your eyes, your daily life, whether you drive at night, and how much you want to manage without glasses. See our <a href="iol-types-guide.html">IOL Lens Types Guide</a> for a fuller comparison.</p>'),
  ("<td>Monofocal spheric or aspheric</td>", "<td>Essential Care or Standard Comfort (monofocal)</td>"),
  ("<td>Aspheric monofocal or enhanced monofocal</td>", "<td>Standard HD, or Monofocal Advanced / Active</td>"),
  ("<td>Enhanced monofocal; EDOF in selected eyes</td>", "<td>Monofocal Advanced / Active; Premium Freedom with an ERV (EDOF) lens in selected eyes</td>"),
  ("<td>Multifocal or trifocal, if the eye is healthy</td>", "<td>Premium Freedom with a trifocal lens, if the eye is healthy</td>"),
  ("<td>Toric version of the chosen lens</td>", "<td>Toric version of the chosen lens (Standard HD, Advanced / Active or Premium Freedom)</td>"),
  ("Rates were last updated in December 2026", "Rates were last updated in January 2027")],
 "cataractpackages.html": [(re.compile(r'<h2>કયું પેકેજ શું આપે છે\?</h2>\n(?:<!--pr-->.*?<!--/pr-->\n)?<div class="table-responsive">.*?</table></div>\n', re.S), ""), ("updated August 2026", "updated January 2027")],
}
for f, (l, old) in OLD.items():
    t = o = rd(f); pat = r"(?s)<!--pk-->.*?<!--/pk-->\n" if "<!--pk-->" in t else old
    assert len(re.findall(pat, t)) == 1, f; t = re.sub(pat, lambda m: block(l), t)
    for a, b in EXTRA[f]: t = t.replace(a, b) if isinstance(a, str) else a.sub(lambda m: b, t)
    wr(f, t, o)

# ---------- international pages (the 25,000 package is left out: owner, 1 Jan 2027) ----------
I = {  # prefix, to, about, [names], toric row, more
 "en": ("Cataract surgery (per eye): ", " to ", "about ", ["Standard Comfort, preloaded monofocal lens", "Standard HD monofocal lens (aspheric and/or yellow, depending on the company)", "Monofocal Advanced / Active (enhanced monofocal)", "Premium Freedom (ERV, FRV or trifocal lens)"], "Toric lens for astigmatism, if needed (not with Standard Comfort)", " more"),
 "fr": ("Chirurgie de la cataracte (par œil): ", " à ", "environ ", ["Standard Comfort, implant monofocal préchargé", "Standard HD, implant monofocal (asphérique et/ou jaune, selon le fabricant)", "Monofocal Advanced / Active (monofocal amélioré)", "Premium Freedom (implant ERV, FRV ou trifocal)"], "Implant torique pour l’astigmatisme, si nécessaire (pas avec Standard Comfort)", " en plus"),
 "pt": ("Cirurgia de catarata (por olho): ", " a ", "cerca de ", ["Standard Comfort, lente monofocal pré-carregada", "Standard HD, lente monofocal (asférica e/ou amarela, conforme o fabricante)", "Monofocal Advanced / Active (monofocal melhorada)", "Premium Freedom (lente ERV, FRV ou trifocal)"], "Lente tórica para astigmatismo, se necessária (não disponível com Standard Comfort)", " a mais"),
 "sw": ("Upasuaji wa mtoto wa jicho (kwa jicho moja): ", " hadi ", "takriban ", ["Standard Comfort, lenzi ya monofocal", "Standard HD, lenzi ya monofocal (aspheric na/au ya njano, kulingana na kampuni)", "Monofocal Advanced / Active (enhanced monofocal)", "Premium Freedom (lenzi ya ERV, FRV au trifocal)"], "Lenzi ya toric kwa astigmatism, ikihitajika (haipatikani na Standard Comfort)", " zaidi"),
}
AMT = [(30000, 35000), (45000,), (60000,), (100000, 120000)]; TOR = (15000, 20000)
def rows(l, short):
    pre, to, ab, names, tor, more = I[l]; pre = "" if short else pre
    cell = lambda a, m="": "<td>%s%s</td><td>%s%s%s</td>" % (to.join("₹{:,}".format(x) for x in a), m, ab, to.join("US${:,}".format(int(round(x / 95, -1))) for x in a), m)
    return "<!--pki-->" + "".join("<tr><td>%s%s</td>%s</tr>" % (pre, n, cell(a)) for n, a in zip(names, AMT)) + "<tr><td>%s</td>%s</tr><!--/pki-->" % (tor, cell(TOR, more))
for f, l in [("international-patients.html", "en"), ("international-eye-treatment.html", "en"), ("international-patients-fr.html", "fr"), ("international-patients-pt.html", "pt"), ("international-patients-sw.html", "sw")]:
    t = o = rd(f); pat = r"(?s)<!--pki-->.*?<!--/pki-->" if "<!--pki-->" in t else r'(?s)<tr><td>[^<]*</td><td>₹35,000</td>.*?<tr><td>[^<]*trifocal, EDOF[^<]*</td><td colspan="2">[^<]*</td></tr>'
    assert len(re.findall(pat, t)) == 1, f; wr(f, re.sub(pat, lambda m: rows(l, "eye-treatment" in f), t), o)

# ---------- price range wherever it is quoted ----------
R = r"(₹|&#8377;)[\d,]+"
SUBS = [
 (r"(Cataract Surgery Cost in Ahmedabad: )%s to %s( per Eye)" % (R, R), r"\g<1>\g<2>%s to \g<3>%s\g<4>" % (LOW, HIGH)),
 (r"(Motera: (?:packages from )?)%s to %s((?: per eye)? by lens type)" % (R, R), r"\g<1>\g<2>%s to \g<3>%s\g<4>" % (LOW, HIGH)),
 (r"(Our current packages range from )%s \([^)]*\) to %s[^.]*\." % (R, R), r"\g<1>\g<2>%s (Essential Care) to \g<3>%s (Premium Freedom) per eye, and up to \g<3>%s when a toric lens is needed for astigmatism." % (LOW, HIGH, TORIC)),
 (r"Starts with micro-incision surgery \(MICS\) and a basic lens\.", "Starts with the Essential Care package."),
]
for f in sorted(os.listdir(S)) + ["site-search/search-index.json"]:
    if f.endswith((".html", ".json")):
        t = o = rd(f)
        for a, b in SUBS: t = re.sub(a, b, t)
        wr(f, t, o)
print("cataract packages: %d files changed" % len(changed), *sorted(set(changed)))
