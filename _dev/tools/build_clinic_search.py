#!/usr/bin/env python3
"""Clinic pages (owner, 1 Jan 2027): Search button in the menu bar, insurance form links, the note on insurance limits and lens choice, and the fixed-fee note.
Usage: python3 -I _dev/tools/build_clinic_search.py <site folder>
Order: build_menu_home.py (menu line "Insurance Forms"), cashless_groups.py, then this one. Safe to run again; run it after adding a clinic page.
Look: end of css/clinic-refresh.css. Behaviour: site-search/search-widget.js, which opens the search box from any [data-site-search] button."""
import os, re, sys
S = sys.argv[1]; WV = "20270101"; HD = "cashless-help-desk-insurance-forms-india.html"
rd = lambda f: open(os.path.join(S, f), encoding="utf-8", newline="").read()
def wr(f, t): open(os.path.join(S, f), "w", encoding="utf-8", newline="").write(t)
WORD = {"en": "Search", "gu": "શોધો", "hi": "खोजें", "fr": "Rechercher", "pt": "Pesquisar", "sw": "Tafuta"}
FORM = {"en": "Find your insurance form", "gu": "વીમાનું ફોર્મ શોધો (અંગ્રેજીમાં)", "hi": "बीमा फ़ॉर्म खोजें (अंग्रेज़ी में)"}
GIC = re.compile(r'(<a href="cashless-facilities\.html#gic" style="(background:#1D4E89;[^"]*)">How cashless works</a>)(?:<a href="%s" [^>]*>[^<]*</a>)?' % re.escape(HD))

NOTE = {
 "en": ("Insurance has a limit. Your eye is for life.",
   "Your insurance may not pay the full cost of a premium lens (IOL). But this lens normally stays in your eye for life, and you will see through it every day. So please do not let the insurance limit alone decide.",
   "A standard monofocal lens also gives good vision, usually with glasses for some tasks, and it is the right choice for many people. A costlier lens does not suit every eye. Ask us which lens suits your eyes and your daily work, and what extra amount, if any, you would pay.",
   {"g": ("iol-types-guide.html", "Compare the lens types"), "p": ("cataract-surgery-packages.html", "See packages and prices")}, "or"),
 "gu": ("વીમાની મર્યાદા હોય છે. તમારી આંખ જીવનભરની છે.",
   "પ્રીમિયમ લેન્સ (IOL) નો પૂરો ખર્ચ વીમા કંપની કદાચ ન આપે. પણ આ લેન્સ સામાન્ય રીતે જીવનભર તમારી આંખમાં રહે છે, અને તમે રોજ તેના વડે જ જોશો. એટલે ફક્ત વીમાની મર્યાદા જોઈને લેન્સ નક્કી ન કરશો.",
   "સાદા મોનોફોકલ લેન્સથી પણ સારું દેખાય છે, અમુક કામ માટે સામાન્ય રીતે ચશ્મા પહેરવા પડે છે, અને ઘણા લોકો માટે તે જ યોગ્ય પસંદગી છે. મોંઘો લેન્સ દરેક આંખને અનુકૂળ આવે એવું નથી. તમારી આંખ અને રોજના કામ માટે કયો લેન્સ યોગ્ય છે, અને તમારે વધારાની કોઈ રકમ આપવાની થાય તો કેટલી, તે અમને પૂછો.",
   {"g": ("iol-types-guide.html", "લેન્સના પ્રકાર સરખાવો (અંગ્રેજીમાં)"), "p": ("cataractpackages.html", "પેકેજ અને ભાવ જુઓ")}, "અથવા"),
 "hi": ("बीमे की सीमा होती है। आपकी आँख जीवन भर की है।",
   "हो सकता है कि बीमा कंपनी प्रीमियम लेंस (IOL) का पूरा खर्च न दे। लेकिन यह लेंस आम तौर पर जीवन भर आपकी आँख में रहता है, और आप रोज़ इसी से देखेंगे। इसलिए सिर्फ़ बीमे की सीमा देखकर लेंस तय न करें।",
   "साधारण मोनोफोकल लेंस से भी अच्छा दिखता है, कुछ कामों के लिए आम तौर पर चश्मा लगाना पड़ता है, और बहुत से लोगों के लिए वही सही चुनाव है। महँगा लेंस हर आँख के लिए ठीक हो, ऐसा नहीं है। आपकी आँखों और रोज़ के काम के लिए कौन सा लेंस सही है, और आपको अलग से कुछ देना होगा तो कितना, यह हमसे पूछें।",
   {"g": ("iol-types-guide.html", "लेंस के प्रकार देखें (अंग्रेज़ी में)"), "p": ("cataract-surgery-packages.html", "पैकेज और कीमत देखें (अंग्रेज़ी में)")}, "या"),
}
THREE = {
 "en": ("A good result depends on three things:", "careful eye measurement (biometry), well-done surgery and the right lens. Even the best lens cannot make up for a wrong measurement or poorly done surgery. So please do not compare clinics by lens name and price alone."),
 "gu": ("સારા પરિણામ માટે ત્રણ બાબત જરૂરી છે:", "આંખનું ચોક્કસ માપ (બાયોમેટ્રી), સારી રીતે થયેલું ઓપરેશન અને યોગ્ય લેન્સ. માપ ખોટું હોય કે ઓપરેશન સારું ન થયું હોય, તો સૌથી સારો લેન્સ પણ તેની ખોટ પૂરી ન કરી શકે. એટલે ફક્ત લેન્સનું નામ અને ભાવ જોઈને ક્લિનિકની સરખામણી ન કરશો."),
 "hi": ("अच्छे नतीजे के लिए तीन बातें ज़रूरी हैं:", "आँख का सही माप (बायोमेट्री), अच्छी तरह किया गया ऑपरेशन और सही लेंस। माप ग़लत हो या ऑपरेशन अच्छा न हुआ हो, तो सबसे अच्छा लेंस भी उसकी कमी पूरी नहीं कर सकता। इसलिए सिर्फ़ लेंस का नाम और कीमत देखकर क्लिनिक की तुलना न करें।"),
}
# Fixed fees: "the same for everyone" confirmed by the owner, 1 Jan 2027. Never say or hint that care changes when a patient bargains.
FEES = {
 "clinic-fees.html": ("en", r'<h2[^>]*>Common questions</h2>', "Fixed fees, the same for everyone",
   "Our fees are fixed and fair, and the same for everyone. We set each one after counting the materials, the equipment, the time and the follow-up care. So we request you not to bargain.",
   "If cost is a worry, please tell us openly. We will explain the options that suit your budget, and you will get the same care whichever you choose."),
 "cataract-surgery-packages.html": ("en", r'[ \t]*<h3 class="mt-4">Why two people can pay different amounts</h3>', "Fixed fees, the same for everyone",
   "Our fees are fixed and fair, and the same for everyone who has the same operation with the same lens. We set them after counting the lens, the measurements, the operation theatre and your first follow-up visits. So we request you not to bargain.",
   "If cost is a worry, please tell us openly. We will explain the options that suit your budget, and you will get the same care whichever you choose."),
 "cataractpackages.html": ("gu", r'<h2>મોતિયાના ઓપરેશનની પદ્ધતિઓની સરખામણી</h2>', "નિશ્ચિત ભાવ, બધા માટે સરખા",
   "અમારા ભાવ નિશ્ચિત અને વાજબી છે. એક જ પ્રકારના ઓપરેશન અને એક જ લેન્સ માટે દરેક દર્દીને એકસરખો ભાવ છે. લેન્સ, આંખનું માપ, ઓપરેશન થિયેટર અને શરૂઆતના ફોલો-અપનો ખર્ચ ગણીને આ ભાવ નક્કી કર્યો છે. એટલે ભાવતાલ ન કરવા વિનંતી છે.",
   "ખર્ચની ચિંતા હોય તો અમને ખુલ્લા મનથી કહેશો. તમારા બજેટમાં બેસે તેવા વિકલ્પ અમે સમજાવીશું, અને તમે કોઈ પણ વિકલ્પ પસંદ કરો, સારવારમાં કાળજી એકસરખી જ રહેશે."),
}
# page: language, links, the text just before which the note goes
PLACES = {
 "cashless-facilities.html": ("en", "gp", r'[ \t]*<h3 class="mt-4">Insurers we also work with directly</h3>'),
 "cataract-surgery.html": ("en", "gp", r'[ \t]*<h3 class="mt-4">Recovery</h3>'),
 "cataract-surgery-packages.html": ("en", "g", r'[ \t]*<h3 class="mt-4">Why patients choose Sadbhaav</h3>'),
 "iol-types-guide.html": ("en", "p", r'[ \t]*<h3 class="mt-4">How Dr\. Patel helps you decide</h3>'),
 "cataractgujarati.html": ("gu", "gp", r'<h2>મોતિયાની શસ્ત્રક્રિયા પછીઃ</h2>'),
 "cataractpackages.html": ("gu", "g", r'<h2>વારંવાર પુછાતા પ્રશ્નો</h2>'),
 "cataract-hindi.html": ("hi", "gp", r'<h3 class="intl-h">अक्सर पूछे जाने वाले सवाल</h3>'),
}
def note(l, which):
    h, a, b, k, orw = NOTE[l]
    return '<!--ln--><aside class="lens-note" lang="%s"><p class="h">%s</p><p>%s</p><p>%s</p><p><strong>%s</strong> %s</p><p>%s</p></aside><!--/ln-->\n' % (l, h, a, b, THREE[l][0], THREE[l][1], (" %s " % orw).join('<a href="%s">%s</a>' % k[w] for w in which))
FIND = '''<!--ff--><div class="cf-find"><p><strong>Need a form?</strong> Choose your insurer or TPA, then the cashless or the reimbursement form.</p><a class="cr-btn cr-btn-primary" href="%s">%s</a></div><!--/ff-->
''' % (HD, FORM["en"])

c = dict(nav=0, gic=0, tag=0)
for f in sorted(os.listdir(S)):
    if not f.endswith(".html"): continue
    t = o = rd(f); lang = (re.search(r'<html[^>]*\blang="([a-z]{2})', t) or [0, "en"])[1]
    t, n = re.subn(r"site-search/search-widget\.js(?:\?v=\w+)?", "site-search/search-widget.js?v=" + WV, t); c["tag"] += n > 0
    if "theme-clinic" in t and 'id="ftco-navbar"' in t:
        w = WORD.get(lang, "Search")
        t = re.sub(r'[ \t]*<button type="button" class="cr-find".*?</button>\r?\n', "", t)
        t, n = re.subn(r'([ \t]*)(<button class="navbar-toggler")', lambda m: '%s<button type="button" class="cr-find" data-site-search aria-haspopup="dialog"><span class="fa fa-search" aria-hidden="true"></span>%s</button>\n%s%s' % (m[1], w, m[1], m[2]), t, count=1)
        assert n == 1, f; c["nav"] += 1
        g = FORM.get(lang, FORM["en"])
        t, n = GIC.subn(lambda m: '%s<a href="%s" style="%s">%s</a>' % (m[1], HD, m[2].replace("background:#1D4E89;color:#fff", "background:#fff;color:#1D4E89;border:1px solid #1D4E89"), g), t); c["gic"] += n
    if f in PLACES:
        l, which, at = PLACES[f]
        t = re.sub(r"(?s)<!--ln-->.*?<!--/ln-->\n", "", t); assert len(re.findall(at, t)) == 1, (f, at)
        t = re.sub(at, lambda m: note(l, which) + m[0], t)
    if f in FEES:
        l, at, h, a, b = FEES[f]
        t = re.sub(r"(?s)<!--fx-->.*?<!--/fx-->\n", "", t); assert len(re.findall(at, t)) == 1, (f, at)
        t = re.sub(at, lambda m: '<!--fx--><aside class="lens-note" lang="%s"><p class="h">%s</p><p>%s</p><p>%s</p></aside><!--/fx-->\n' % (l, h, a, b) + m[0], t)
    if f == "cashless-facilities.html":
        t = re.sub(r"(?s)<!--ff-->.*?<!--/ff-->\n", "", t); assert t.count('            <p class="lead">') == 1
        t = t.replace('            <p class="lead">', FIND + '            <p class="lead">')
    if t != o: wr(f, t)
print("search button on %(nav)d clinic pages, form link in %(gic)d cashless boxes, search tag on %(tag)d pages, lens note on " % c + str(len(PLACES)) + ", fixed-fee note on " + str(len(FEES)))
