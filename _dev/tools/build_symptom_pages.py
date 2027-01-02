#!/usr/bin/env python3
"""Patient pages on common symptoms, eye and dental, in English, Gujarati and Hindi.
Queue 254 (owner approved, 1 Jan 2027): eyelid twitching, headache and the eyes, watering eyes. Text: en.py, gu.py, hi.py.
Queue 255 (eye text approved by the owner, 1 Jan 2027; dental text reviewed by Dr Dhara Patel, 1 Jan 2027): red eye, itchy eyes, eye pain, sudden vision loss, double vision, stye, sticky eyes in babies, light sensitivity,
floaters (Hindi only), toothache, sensitive teeth, bleeding gums, mouth ulcers, bad breath. Text: more_en.py, more_gu.py, more_hi.py.
These carry no "Medically reviewed" line. When the owner (eye) or Dr Dhara Patel (dental) has approved a topic, add its key to OK.
Usage: python3 -I _dev/tools/build_symptom_pages.py <site folder>     Safe to run again.
Text in _dev/work/symptom-pages/ (same blocks, same order in all languages; the builder stops if they differ). Never edit the pages by hand.
It writes the pages, the cards on patient-leaflets.html, patientzone.html and netragyan.html, the rows of leaflet links, the links from the doctors' pages and the
blog's guide list, sitemap.xml and site-search/search-index.json.
Order: this one, then build_menu_home.py, build_clinic_search.py, build_patient_guides.py (the "Helpful guides" boxes) and link_lens_chooser.py.
After changing medical text, ask the owner to read it again."""
import html, importlib.util, json, os, re, sys
sys.dont_write_bytecode = True
S = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); B = "https://www.sadbhaavclinic.com/"; DAY = "2027-01-01"
REVIEWED = "January 2027"   # text approved by the owner, 1 Jan 2027; change the month only when the owner has read the pages again
rd = lambda f: open(os.path.join(S, f), encoding="utf-8", newline="").read()
def wr(f, t):
    if not os.path.exists(os.path.join(S, f)) or rd(f) != t: open(os.path.join(S, f), "w", encoding="utf-8", newline="").write(t); print("wrote", f)
def text(l):
    s = importlib.util.spec_from_file_location(l, os.path.join(HERE, "..", "work", "symptom-pages", l + ".py")); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.L
L = {l: text(l) for l in ("en", "gu", "hi")}
OLD3 = ("twitch", "headache", "water"); OK = set(OLD3)   # (eye topics added below) topics whose text has been approved
EYE = {"red": "red-eye", "itchy": "itchy-eyes", "eyepain": "eye-pain", "loss": "sudden-vision-loss", "floaters": "floaters", "double": "double-vision", "stye": "stye", "baby": "sticky-eyes-baby", "light": "light-sensitivity"}
OK |= set(EYE)   # owner, 1 Jan 2027: "eye points okay"
TEETH = {"tooth": "toothache", "sensitive": "sensitive-teeth", "gums": "bleeding-gums", "ulcer": "mouth-ulcers", "breath": "bad-breath"}
OK |= set(TEETH)   # reviewed by Dr Dhara Patel, confirmed by the owner on 1 Jan 2027
STEM = {"twitch": "eyelid-twitching", "headache": "headache-from-eyes", "water": "watering-eyes", **EYE, **TEETH}
# topics that already have an older page of their own in that language: linked, never written
EXT = {("floaters", "en"): ("floaters.html", "Floaters and Flashes of Light"), ("floaters", "gu"): ("floatersgujarati.html", "આંખ સામે કાળા ટપકાં (ફ્લોટર્સ)"), ("stye", "gu"): ("styegujarati.html", "આંજણી")}
SUF = {"en": ".html", "gu": "-gujarati.html", "hi": "-hindi.html"}
U = lambda k, l: EXT[k, l][0] if (k, l) in EXT else STEM[k] + SUF[l]
NAV = lambda k, l: EXT[k, l][1] if (k, l) in EXT else L[l][k]["nav"]
TPL = {"en": "night-blur-sudden-glasses-number-change.html", "gu": "retinal-laser-gujarati.html", "hi": "retinal-laser-hindi.html"}
DOC2 = {"itchy": ("allergic-conjunctivitis-vkc.html", "itchy eyes"), "double": ("diplopia-approach.html", "double vision")}
DOC = {"twitch": "eyelid-twitching-myokymia.html", "headache": "headache-and-the-eyes.html", "water": "watering-eye-adults-approach.html"}
W = {
 "en": dict(pr="Print this leaflet", rel="Related", src="Sources (checked 1 January 2027)", disc="This leaflet gives general information and does not replace advice from your own doctor.",
   q="Questions about this?", c="Sadbhaav Eye &amp; Dental Clinic, Motera, Ahmedabad. Dr. Dhaval Patel, MD (AIIMS New Delhi). Monday to Saturday, 10 am to 1 pm and 5 pm to 8 pm. For an emergency outside clinic hours, go to the nearest eye hospital or emergency department.", wa="WhatsApp us"),
 "gu": dict(pr="આ માહિતી પ્રિન્ટ કરો", rel="સંબંધિત માહિતી", src="માહિતીના સ્રોત (1 જાન્યુઆરી 2027ના રોજ તપાસ્યા, અંગ્રેજીમાં)", disc="આ માહિતી સામાન્ય જાણકારી માટે છે અને તમારા ડૉક્ટરની સલાહનું સ્થાન લેતી નથી. ડૉ. ધવલ પટેલ, MD (AIIMS, નવી દિલ્હી) દ્વારા સમીક્ષિત, જાન્યુઆરી 2027.",
   q="પ્રશ્નો છે? અમારો સંપર્ક કરો", c="સદ્ભાવ આઈ એન્ડ ડેન્ટલ ક્લિનિક, મોટેરા, અમદાવાદ. ડૉ. ધવલ પટેલ, MD (AIIMS, નવી દિલ્હી). સોમવારથી શનિવાર, સવારે 10 થી 1 અને સાંજે 5 થી 8. ક્લિનિક બંધ હોય ત્યારે ઇમર્જન્સી થાય તો નજીકની આંખની હોસ્પિટલ કે ઇમર્જન્સી વિભાગમાં જાઓ.", wa="WhatsApp કરો"),
 "hi": dict(pr="यह पर्चा प्रिंट करें", rel="संबंधित जानकारी", src="जानकारी के स्रोत (1 जनवरी 2027 को देखे गए, अंग्रेज़ी में)", disc="यह जानकारी सामान्य जानकारी के लिए है और आपके डॉक्टर की सलाह की जगह नहीं लेती। डॉ. धवल पटेल, MD (AIIMS, नई दिल्ली) द्वारा समीक्षित, जनवरी 2027।",
   q="सवाल हैं? हमसे संपर्क करें", c="सद्भाव आई एंड डेंटल क्लिनिक, मोटेरा, अहमदाबाद। डॉ. धवल पटेल, MD (AIIMS, नई दिल्ली)। सोमवार से शनिवार, सुबह 10 से 1 और शाम 5 से 8। क्लिनिक बंद हो और इमरजेंसी हो, तो नज़दीकी आँखों के अस्पताल या इमरजेंसी विभाग जाएँ।", wa="WhatsApp करें"),
}
# the longer set of topics is written as plain fields and put into blocks here, in one fixed order
HB = {
 "en": dict(now="Go to a hospital emergency at once, or call 108, if", day={"eye": "See an eye doctor the same day if", "teeth": "See a dentist the same day if"}, soon={"eye": "Book an eye check-up soon if", "teeth": "Book a dental visit soon if"},
   tail={"eye": "If the clinic is closed, go to the nearest eye hospital or emergency department.", "teeth": "If the clinic is closed, go to the nearest dental hospital or emergency department."}, drive="Do not drive yourself.",
   t="What it may be", th=["What you notice", "What it may be", "What helps"], home="What you can do at home", clinic="What we do at the clinic", faq="Frequently asked questions", book="Book a visit",
   bp={"eye": '<a href="book-appointment.html">Book an eye check-up</a> or send us a WhatsApp message. For any sign in the red boxes, please do not wait for an appointment.', "teeth": '<a href="book-appointment.html#dental%s">Book a dental visit</a> or send us a WhatsApp message. See the <a href="clinic-fees.html">clinic fees</a>. For any sign in the red boxes, please do not wait for an appointment.'}),
 "gu": dict(now="આમાંનું કંઈ પણ થાય તો તરત હોસ્પિટલની ઇમર્જન્સીમાં જાઓ અથવા 108 પર ફોન કરો:", day={"eye": "આમાંનું કંઈ પણ હોય તો તે જ દિવસે આંખના ડૉક્ટરને બતાવો:", "teeth": "આમાંનું કંઈ પણ હોય તો તે જ દિવસે ડેન્ટિસ્ટને બતાવો:"}, soon={"eye": "જલદી આંખની તપાસ કરાવો, જો", "teeth": "જલદી દાંતની તપાસ કરાવો, જો"},
   tail={"eye": "ક્લિનિક બંધ હોય તો નજીકની આંખની હોસ્પિટલ કે ઇમર્જન્સી વિભાગમાં જાઓ.", "teeth": "ક્લિનિક બંધ હોય તો નજીકની દાંતની હોસ્પિટલ કે ઇમર્જન્સી વિભાગમાં જાઓ."}, drive="જાતે વાહન ચલાવીને ન જાઓ.",
   t="શું હોઈ શકે?", th=["તમને શું જણાય છે", "શું હોઈ શકે", "શું મદદ કરે"], home="ઘરે શું કરી શકાય?", clinic="ક્લિનિકમાં અમે શું કરીએ છીએ", faq="લોકો વારંવાર પૂછે છે", book="તપાસ માટે સમય લો",
   bp={"eye": '<a href="book-appointment.html">આંખની તપાસનો સમય લો</a> (અંગ્રેજીમાં) અથવા અમને WhatsApp કરો. લાલ ખાનામાંનું કોઈ લક્ષણ હોય, તો એપોઇન્ટમેન્ટની રાહ ન જુઓ.', "teeth": '<a href="book-appointment.html#dental%s">દાંતની તપાસનો સમય લો</a> (અંગ્રેજીમાં) અથવા અમને WhatsApp કરો. <a href="clinic-fees.html">ક્લિનિકની ફી</a> (અંગ્રેજીમાં) જુઓ. લાલ ખાનામાંનું કોઈ લક્ષણ હોય, તો એપોઇન્ટમેન્ટની રાહ ન જુઓ.'}),
 "hi": dict(now="इनमें से कुछ भी हो तो तुरंत अस्पताल की इमरजेंसी जाएँ या 108 पर फ़ोन करें:", day={"eye": "इनमें से कुछ भी हो तो उसी दिन आँखों के डॉक्टर को दिखाएँ:", "teeth": "इनमें से कुछ भी हो तो उसी दिन डेंटिस्ट को दिखाएँ:"}, soon={"eye": "जल्दी आँखों की जाँच कराएँ, अगर", "teeth": "जल्दी दाँतों की जाँच कराएँ, अगर"},
   tail={"eye": "क्लिनिक बंद हो तो नज़दीकी आँखों के अस्पताल या इमरजेंसी विभाग जाएँ।", "teeth": "क्लिनिक बंद हो तो नज़दीकी दाँतों के अस्पताल या इमरजेंसी विभाग जाएँ।"}, drive="खुद गाड़ी चलाकर न जाएँ।",
   t="क्या हो सकता है?", th=["आपको क्या महसूस होता है", "क्या हो सकता है", "क्या मदद करता है"], home="घर पर क्या करें?", clinic="क्लिनिक में हम क्या करते हैं", faq="अक्सर पूछे जाने वाले सवाल", book="जाँच के लिए समय लें",
   bp={"eye": '<a href="book-appointment.html">आँखों की जाँच का समय लें</a> (अंग्रेज़ी में) या हमें WhatsApp करें। लाल बॉक्स का कोई लक्षण हो, तो अपॉइंटमेंट का इंतज़ार न करें।', "teeth": '<a href="book-appointment.html#dental%s">दाँतों की जाँच का समय लें</a> (अंग्रेज़ी में) या हमें WhatsApp करें। <a href="clinic-fees.html">क्लिनिक की फ़ीस</a> (अंग्रेज़ी में) देखें। लाल बॉक्स का कोई लक्षण हो, तो अपॉइंटमेंट का इंतज़ार न करें।'}),
}
BOOK = {"tooth": "/tooth-pain", "sensitive": "/sensitive", "gums": "/bleeding-gums", "ulcer": "/mouth-ulcer", "breath": "/bad-breath"}
def blocks(k, l, d):
    h, g = HB[l], "teeth" if k in TEETH else "eye"; b = [("L", d["lead"])]
    if d["now"]: b.append(("R", h["now"], d["now"]) + ((h["drive"],) if g == "eye" else ()))
    b.append(("R", h["day"][g], d["day"], h["tail"][g]))
    if d["soon"]: b.append(("N", h["soon"][g], d["soon"]))
    b += [("H", h["t"]), ("T", h["th"], d["table"]), ("H", h["home"]), ("U", d["home"])]
    for a, ps in d["extra"]: b += [("H", a)] + [("P", x) for x in ps]
    return b + [("H", h["clinic"]), ("P", d["clinic"]), ("H", h["faq"]), ("Q", d["faq"]), ("H", h["book"]), ("P", h["bp"][g] % BOOK[k] if g == "teeth" else h["bp"][g])]
def more(l):
    s = importlib.util.spec_from_file_location("more_" + l, os.path.join(HERE, "..", "work", "symptom-pages", "more_%s.py" % l)); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.D
for l in L:
    for k, d in more(l).items(): L[l][k] = dict(d, body=blocks(k, l, d))
for l in L:
    for k in L[l]: L[l][k]["rel"] = [x if type(x) is tuple else (U(x, l), NAV(x, l)) for x in L[l][k]["rel"]]
PAGES = [(k, l) for k in STEM for l in L if (k, l) not in EXT]; assert all(k in L[l] for k, l in PAGES)
# dental pages use the eye templates with these parts changed
TR = {"gu": [("AIIMS તાલીમ પ્રાપ્ત", "MDS એન્ડોડોન્ટિસ્ટ"), ("MD ઓપ્થેલ્મોલોજી, AIIMS નવી દિલ્હી", "ડૉ. ધારા પટેલ, અમદાવાદ ડેન્ટલ કોલેજ"), ("25,000+", "3,000+"), ("મોતિયાના ઓપરેશન", "રૂટ કેનાલ સારવાર"), ("કેશલેસ", "આંખ અને દાંત"), ("મુખ્ય વીમા કંપનીઓ અને TPA સાથે", "બંનેના નિષ્ણાત એક જ જગ્યાએ")],
      "hi": [("AIIMS प्रशिक्षित", "MDS एंडोडॉन्टिस्ट"), ("MD नेत्र रोग, AIIMS नई दिल्ली", "डॉ. धारा पटेल, अहमदाबाद डेंटल कॉलेज"), ("25,000+", "3,000+"), ("मोतियाबिंद ऑपरेशन", "रूट कैनाल इलाज"), ("कैशलेस", "आँखें और दाँत"), ("प्रमुख बीमा कंपनियों और TPA के साथ", "दोनों के विशेषज्ञ एक ही जगह")]}
CT = {"en": ("Dr. Dhaval Patel, MD (AIIMS New Delhi)", "Dr. Dhara Patel, MDS", "nearest eye hospital", "nearest dental hospital"), "gu": ("ડૉ. ધવલ પટેલ, MD (AIIMS, નવી દિલ્હી)", "ડૉ. ધારા પટેલ, MDS", "નજીકની આંખની હોસ્પિટલ", "નજીકની દાંતની હોસ્પિટલ"), "hi": ("डॉ. धवल पटेल, MD (AIIMS, नई दिल्ली)", "डॉ. धारा पटेल, MDS", "नज़दीकी आँखों के अस्पताल", "नज़दीकी दाँतों के अस्पताल")}
DR = {"en": ('<a href="dr-dhaval-patel.html">Dr Dhaval Patel</a>, MD Ophthalmology (AIIMS, New Delhi)', '<a href="dr-dhara-patel.html">Dr Dhara Patel</a>, MDS (Endodontics)'), "gu": ("ડૉ. ધવલ પટેલ, MD (AIIMS, નવી દિલ્હી)", "ડૉ. ધારા પટેલ, MDS (એન્ડોડોન્ટિક્સ)"), "hi": ("डॉ. धवल पटेल, MD (AIIMS, नई दिल्ली)", "डॉ. धारा पटेल, MDS (एंडोडॉन्टिक्स)")}   # reviewer on the dental pages
TRUST = re.compile(r'<div class="cr-trust">.*?</div></div></div></div></div>', re.S)
def dental(t, l):
    m = TRUST.search(t); assert m
    if l == "en": new = TRUST.search(rd("dental-problem-guide.html"))[0]
    else:
        new = m[0]
        for a, b in TR[l]: assert new.count(a) == 1, a; new = new.replace(a, b)
        new = new.replace("fa-eye", "fa-tooth").replace("fa-credit-card", "fa-hospital-o")
    return t[:m.start()] + new + t[m.end():]
STRIP = {"en": ("Eye symptoms", "Teeth and mouth", "All patient leaflets"), "gu": ("આંખની તકલીફો", "દાંત અને મોં", "દર્દીઓ માટે બધી માહિતી"), "hi": ("आँखों की तकलीफ़ें", "दाँत और मुँह", "मरीज़ों के लिए सारी जानकारी")}
ANCH = {"en": "symptoms", "gu": "gujarati", "hi": "hindi"}
def strip(k, l):
    f = U(k, l); o = lambda n, g: '<p style="margin:10px 0 6px"><strong>%s</strong></p><div>%s</div>' % (n, "".join('<a href="%s"%s>%s</a>' % (U(x, l), ' class="on" aria-current="page"' if x == k else "", NAV(x, l)) for x in g))
    a, b = o(STRIP[l][0], list(OLD3) + list(EYE)), o(STRIP[l][1], list(TEETH))
    return '<nav class="fest-strip" aria-label="More symptoms">%s<div style="margin-top:12px"><a href="patient-leaflets.html#%s">%s</a></div></nav>' % (b + a if k in TEETH else a + b, ANCH[l], STRIP[l][2])
NAME = {"en": "In English", "gu": "ગુજરાતીમાં", "hi": "हिंदी में"}
SRC = {
 "twitch": [("https://www.nhs.uk/symptoms/twitching-eyes-and-muscles/", "NHS: Twitching eyes and muscles"), ("https://eyewiki.aao.org/Eyelid_Myokymia", "EyeWiki, American Academy of Ophthalmology: Eyelid myokymia"), ("https://doi.org/10.1097/00041327-200412000-00003", "Banik and Miller, J Neuro-Ophthalmology 2004")],
 "headache": [("https://www.nhs.uk/symptoms/headaches/", "NHS: Headaches"), ("https://www.nice.org.uk/guidance/cg150/resources/could-painkillers-be-causing-your-headaches", "NICE: Could painkillers be causing your headaches?"), ("https://doi.org/10.1046/j.1526-4610.2002.02077.x", "Gil-Gouveia and Martins, Headache 2002"), ("https://doi.org/10.1212/WNL.0000000000006697", "Do and others, Neurology 2019")],
 "red": [("https://www.nhs.uk/symptoms/red-eye/", "NHS: Red eye"), ("https://medlineplus.gov/ency/article/003041.htm", "MedlinePlus: Photophobia")],
 "itchy": [("https://acaai.org/allergies/types/eye-allergy", "American College of Allergy, Asthma and Immunology: Eye allergy"), ("https://www.nhs.uk/symptoms/red-eye/", "NHS: Red eye")],
 "eyepain": [("https://www.nhs.uk/symptoms/eye-pain/", "NHS: Eye pain"), ("https://medlineplus.gov/ency/article/003041.htm", "MedlinePlus: Photophobia")],
 "loss": [("https://www.nhs.uk/conditions/vision-loss/", "NHS: Vision loss"), ("https://newsroom.heart.org/news/stroke-affecting-the-eye-requires-immediate-treatment-can-signal-future-vascular-events", "American Heart Association, 2021: Stroke affecting the eye"), ("https://www.nhs.uk/symptoms/floaters-and-flashes-in-the-eyes/", "NHS: Floaters and flashes")],
 "floaters": [("https://www.nhs.uk/symptoms/floaters-and-flashes-in-the-eyes/", "NHS: Floaters and flashes in the eyes")],
 "double": [("https://www.nhs.uk/symptoms/double-vision/", "NHS: Double vision")],
 "stye": [("https://www.nhs.uk/conditions/stye/", "NHS: Stye")],
 "baby": [("https://healthiertogether.westlondon.nhs.uk/parentscarers/worried-your-baby-unwell-under-3-months/my-baby-has-sticky-eye", "NHS Healthier Together: My baby has a sticky eye"), ("https://www.nhs.uk/symptoms/red-eye/", "NHS: Red eye"), ("https://www.hey.nhs.uk/patient-leaflet/blocked-tear-ducts-in-babies/", "Hull University Teaching Hospitals NHS: Blocked tear ducts in babies")],
 "light": [("https://medlineplus.gov/ency/article/003041.htm", "MedlinePlus: Photophobia"), ("https://www.nhs.uk/symptoms/eye-pain/", "NHS: Eye pain")],
 "tooth": [("https://www.nhs.uk/symptoms/toothache/", "NHS: Toothache"), ("https://www.medicines.org.uk/emc/medicine/25134", "emc: Clove Oil BP, product information")],
 "sensitive": [("https://www.mouthhealthy.org/all-topics-a-z/sensitive-teeth", "American Dental Association, MouthHealthy: Sensitive teeth")],
 "gums": [("https://111.wales.nhs.uk/gumdisease/", "NHS 111 Wales: Gum disease")],
 "ulcer": [("https://www.nhs.uk/conditions/mouth-ulcers/", "NHS: Mouth ulcers")],
 "breath": [("https://www.nhs.uk/symptoms/bad-breath/", "NHS: Bad breath")],
 "water": [("https://www.nhs.uk/symptoms/watering-eyes/", "NHS: Watering eyes"), ("https://www.hey.nhs.uk/patient-leaflet/blocked-tear-ducts-in-babies/", "Hull University Teaching Hospitals NHS: Blocked tear ducts in babies"), ("https://glaucoma.org/articles/early-warning-signs-of-childhood-glaucoma-a-guide-for-parents", "Glaucoma Research Foundation: Childhood glaucoma, a guide for parents")],
}
CSS = """<style>.sy-page p,.sy-page li,.sy-page td,.sy-page th{font-size:17px;line-height:1.65}.sy-page .dr-flag,.sy-page .dr-note{font-size:17px;padding:14px 18px}.sy-page .dr-flag li,.sy-page .dr-note li{margin:5px 0}.sy-page .text-muted{font-size:14px;color:#5c5c5c!important}
.sy-fig{display:flex;flex-wrap:wrap;gap:8px 26px;align-items:center;margin:10px 0 18px;padding:16px;background:#FFF8F2;border:1px solid #F0D9C6;border-radius:12px}.sy-fig svg{flex:1 1 300px;max-width:460px;width:100%;height:auto}.sy-fig ol{flex:1 1 260px;margin:0;padding-left:26px}.sy-fig li{margin:7px 0}.sy-fig li::marker{font-weight:700;color:#A7430A}
@media(max-width:600px){.sy-page .sy-t thead{display:none}.sy-page .sy-t,.sy-page .sy-t tbody,.sy-page .sy-t tr,.sy-page .sy-t td{display:block;width:100%}.sy-page .sy-t{border:0}.sy-page .sy-t tr{border:1px solid #e3d3c3;border-radius:10px;margin:0 0 12px;padding:6px 0;background:#fff}.sy-page .sy-t td{border:0;padding:5px 14px}.sy-page .sy-t td:before{content:attr(data-h);display:block;font-size:14px;font-weight:600;color:#A7430A}}
@media print{.sy-page p,.sy-page li,.sy-page td,.sy-page th,.sy-page .dr-flag,.sy-page .dr-note{font-size:12px;line-height:1.45}.sy-page details>*{display:block}.sy-page li,.sy-page tr,.sy-page .dr-flag,.sy-page .dr-note,.sy-fig,.sy-page details{break-inside:avoid}.sy-fig svg{max-width:260px}}</style>"""
def dot(x, y, n): return '<circle cx="%d" cy="%d" r="15" fill="#A7430A"/><text x="%d" y="%d" text-anchor="middle" font-size="18" font-weight="700" fill="#fff" font-family="Roboto,Arial,sans-serif">%d</text>' % (x, y, x, y + 6, n)
def fig(alt):
    return ('<svg viewBox="0 0 560 380" role="img" aria-label="%s">' % html.escape(alt) +
     '<rect width="560" height="380" rx="10" fill="#FBE6D4"/>'
     '<path d="M455 30C470 110 480 170 515 245C540 300 515 335 470 335C440 335 420 325 405 312" fill="none" stroke="#C98F66" stroke-width="5" stroke-linecap="round"/><ellipse cx="452" cy="318" rx="24" ry="9" fill="#9C5E3C"/>'
     '<path d="M70 75C140 30 270 28 350 82" fill="none" stroke="#6B4530" stroke-width="13" stroke-linecap="round"/>'
     '<path d="M62 190C120 105 260 95 352 195C270 262 130 262 62 190Z" fill="#fff" stroke="#8A5A3C" stroke-width="4"/><circle cx="205" cy="182" r="50" fill="#8A5A34"/><circle cx="205" cy="182" r="22" fill="#1E1410"/><circle cx="220" cy="166" r="8" fill="#fff"/>'
     '<path d="M58 118C64 92 104 84 124 100C110 108 84 116 72 134C62 134 56 128 58 118Z" fill="#7DB9DE" stroke="#2F7FB0" stroke-width="3"/>'
     '<path d="M92 138C96 146 96 152 92 158M112 126C117 134 117 140 113 146" stroke="#2F7FB0" stroke-width="4" fill="none" stroke-linecap="round"/>'
     '<path d="M335 176C352 158 372 158 392 172M335 208C352 220 374 212 392 196" fill="none" stroke="#4A9CCB" stroke-width="8" stroke-linecap="round"/><circle cx="335" cy="176" r="6" fill="#1F6E9C"/><circle cx="335" cy="208" r="6" fill="#1F6E9C"/>'
     '<path d="M392 158C410 148 426 160 424 184C423 214 428 250 440 292C442 302 430 306 426 296C412 258 398 226 391 200C386 184 384 166 392 158Z" fill="#7DB9DE" stroke="#2F7FB0" stroke-width="3"/>'
     '<path d="M436 214L450 262M450 262l-12-9M450 262l5-14" stroke="#1F6E9C" stroke-width="4" fill="none" stroke-linecap="round"/>' + dot(38, 92, 1) + dot(326, 240, 2) + dot(408, 128, 3) + dot(398, 268, 4) + '</svg>')
def li(x): return "".join("<li>%s</li>" % i for i in x)
def render(body, l):
    o = []
    for x in body:
        k, a = x[0], x[1:]
        if k == "L": o.append('<p class="lead">%s</p>' % a[0])
        elif k == "P": o.append("<p>%s</p>" % a[0])
        elif k == "H": o.append('<h3 class="intl-h">%s</h3>' % a[0])
        elif k == "U": o.append("<ul>%s</ul>" % li(a[0]))
        elif k in "RN": o.append('<div class="dr-%s"><p><strong>%s</strong></p><ul>%s</ul>%s</div>' % ("flag" if k == "R" else "note", a[0], li(a[1]), '<p style="margin:8px 0 0">%s</p>' % a[2] if len(a) > 2 else ""))
        elif k == "E": o.append('<div class="sy-fig">%s<ol>%s</ol></div>' % (fig(a[1]), li(a[0])))
        elif k == "T": o.append('<table class="table table-bordered intl-table sy-t"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % ("".join("<th>%s</th>" % h for h in a[0]), "".join("<tr>%s</tr>" % "".join('<td data-h="%s">%s</td>' % (html.escape(h), c) for h, c in zip(a[0], r)) for r in a[1])))
        elif k == "Q": o += ['<details class="fest-faq"><summary>%s</summary><p>%s</p></details>' % q for q in a[0]]
        else: raise SystemExit("unknown block " + k)
    return "\n".join(o)
# the three texts must match block by block
for k in STEM:
    for l in ("gu", "hi"):
        if (k, l) in EXT or (k, "en") in EXT: continue
        a, b = L["en"][k]["body"], L[l][k]["body"]; assert [x[0] for x in a] == [x[0] for x in b], (k, l)
        for x, y in zip(a, b): assert len(x) == len(y) and all(type(p) is not list or len(p) == len(q) for p, q in zip(x, y)), (k, l, x[1])
# rows of leaflet links
ROW = {"en": "Common eye complaints", "gu": "ગુજરાતીમાં માહિતી (Gujarati)", "hi": "हिंदी में जानकारी (Hindi)"}
ALLS = {"en": "All eye and dental symptoms", "gu": "આંખ અને દાંતની બધી તકલીફો", "hi": "आँखों और दाँतों की सभी तकलीफ़ें"}
def row(t, l):
    i = t.find('<nav class="fest-strip" aria-label="More leaflets"><p><strong>' + ROW[l])
    if i < 0: return t
    j = t.index("</nav>", i); s = t[i:j]
    for x in [U(k, l) for k in OLD3] + ["patient-leaflets.html#" + ANCH[l]]:
        s = re.sub(r'<a href="%s"[^>]*>.*?</a>' % re.escape(x), "", s)
    s = s.replace("</div>", "".join('<a href="%s">%s</a>' % (U(k, l), NAV(k, l)) for k in OLD3) + '<a href="patient-leaflets.html#%s">%s</a></div>' % (ANCH[l], ALLS[l]), 1)
    return t[:i] + s + t[j:]
def page(k, l):
    d, w, f = L[l][k], W[l], U(k, l); t = rd(TPL[l]); e = html.escape
    def sub(p, r, t, n=1, fl=re.S):
        t, c = re.subn(p, lambda m: r, t, count=n, flags=fl); assert c >= 1, (f, p); return t
    t = sub(r"<title>.*?</title>", "<title>%s | Sadbhaav</title>" % e(d["title"], False), t)
    for p in ('name="description"', 'property="og:description"', 'name="twitter:description"'): t = sub('<meta %s content="[^"]*"' % p, '<meta %s content="%s"' % (p, e(d["desc"])), t)
    for p in ('property="og:title"', 'name="twitter:title"'): t = sub('<meta %s content="[^"]*"' % p, '<meta %s content="%s"' % (p, e(d["title"])), t)
    for p in ('property="og:image"', 'name="twitter:image"'): t = sub('<meta %s content="[^"]*"' % p, '<meta %s content="%simages/rpcrounds.jpeg"' % (p, B), t)
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": B + u} for i, (n, u) in enumerate([("Home", "index.html"), ("Patients' Zone", "patientzone.html"), ("Patient Leaflets", "patient-leaflets.html"), (d["nav"], f)])]}
    faq = {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": l, "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for x in d["body"] if x[0] == "Q" for q, a in x[1]]}
    done = []
    def ld(m):
        if '"MedicalClinic"' in m[0][:400]: return m[0]
        if done: return ""
        done.append(1); return "\n".join('<script type="application/ld+json">\n%s\n</script>' % json.dumps(x, ensure_ascii=False, indent=1) for x in (bc, faq))
    t = re.sub(r'(?s)<script type="application/ld\+json">.*?</script>', ld, t); assert done
    t = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*"[^>]*>', "", t)
    t = t.replace("</head>", "\n".join('<link rel="alternate" hreflang="%s" href="%s%s">' % (x, B, U(k, x)) for x in W) + '\n<link rel="alternate" hreflang="x-default" href="%s%s">' % (B, U(k, "en")) + "\n" + CSS + "\n</head>", 1)
    head, rest = t.split("<body", 1); head = head.replace(TPL[l], f); t = head + "<body" + rest
    t = sub(r'(?<=<i class="fa fa-chevron-right"></i></a></span> )<span>[^<]*<i class="fa fa-chevron-right"></i></span></p>', '<span>%s <i class="fa fa-chevron-right"></i></span></p>' % d["nav"], t)
    t = sub(r'<h1 class="mb-0 bread">.*?</h1>', '<h1 class="mb-0 bread">%s</h1>' % d["h1"], t); t = sub(r'<h2 class="mb-0 bread h3">.*?</h2>', '<h2 class="mb-0 bread h3">%s</h2>' % d["h2"], t)
    a = t.index('<div class="col-lg-10 ftco-animate">'); b = t.index("</div>", t.index("</div></div>", t.index('<div class="intl-contact', a)))
    nav = strip(k, l); c = w["c"]; disc = w["disc"]
    if k in TEETH: assert CT[l][0] in c and CT[l][2] in c; c = c.replace(CT[l][0], CT[l][1]).replace(CT[l][2], CT[l][3])
    if k in TEETH: assert l == "en" or DR[l][0] in disc; disc = disc.replace(*DR[l])
    if k not in OK: disc = disc.split(" ડૉ. ")[0].split(" डॉ. ")[0]
    import urllib.parse as up
    body = ['<div class="col-lg-10 ftco-animate sy-page">', '<p class="no-print"><button class="dr-print" onclick="window.print()"><span class="fa fa-print"></span> %s</button></p>' % w["pr"],
      '<p class="grad-note no-print">%s</p>' % " · ".join('<a href="%s" hreflang="%s" lang="%s">%s: %s</a>' % (U(k, x), x, x, NAME[x], L[x][k]["h1"] if (k, x) not in EXT else NAV(k, x)) for x in W if x != l),
      render(d["body"], l),
      '<p class="mt-3">%s: %s.</p>' % (w["rel"], ", ".join('<a href="%s">%s</a>' % r for r in d["rel"])),
      '<p class="text-muted">%s: %s.</p>' % (w["src"], "; ".join('<a href="%s" target="_blank" rel="noopener" lang="en">%s</a>' % s for s in SRC[k])),
      '<p class="text-muted">%s</p>' % disc, nav,
      '<div class="intl-contact no-print"><h3>%s</h3><p>%s</p><div class="intl-btns"><a class="intl-btn intl-wa" href="https://api.whatsapp.com/send?phone=917016912180&amp;text=%s" target="_blank" rel="noopener"><span class="fa fa-whatsapp"></span> %s</a><a class="intl-btn intl-mail" href="tel:+917016912180"><span class="fa fa-phone"></span> +91 70169 12180</a></div></div>' % (w["q"], c, up.quote(d["wa"]), w["wa"])]
    end = t.index("</section>", a)
    t = t[:a] + "\n".join(body) + "\n          </div>\n        </div>\n      </div>\n    " + t[end:]
    t = re.sub(r"(?s)<!--pg-->.*?<!--/pg-->\n?", "", t); t = re.sub(r"(?s)<!-- lc:box -->.*?<!-- /lc:box -->\n?", "", t)
    if k in TEETH: t = dental(t, l)
    if l == "en" and k not in OK: t, c = re.subn(r'\s*<p class="cr-reviewed">.*?</p>', "", t, flags=re.S); assert c == 1
    elif l == "en": t, c = re.subn(r'(<p class="cr-reviewed">.*?Last reviewed: )\w+ \d{4}', lambda m: m[1] + REVIEWED, t, flags=re.S); assert c == 1, (f, "reviewed line")   # Gujarati and Hindi leaflets carry it in the note at the end (disc)
    if k in TEETH and l == "en": assert t.count(DR["en"][0]) == 1; t = t.replace(*DR["en"])
    wr(f, t)
for k, l in PAGES: page(k, l)
for k, l in PAGES:
    for r, _ in L[l][k]["rel"]: assert os.path.exists(os.path.join(S, r)), (k, l, r)
for f in sorted(os.listdir(S)):
    if not f.endswith(".html") or f in [U(k, l) for k, l in PAGES]: continue
    t = o = rd(f)
    if "theme-clinic" not in t: continue
    for l in W: t = row(t, l)
    if t != o: wr(f, t)
# cards: patient-leaflets, patientzone, netragyan
CARD = lambda u, n, c, lang="": '<a class="intl-card" href="%s"%s><strong>%s</strong><span>%s</span></a>' % (u, lang, n, c)
def cards(t, head, l, new, lang=""):
    """puts the cards in new (list of (address, name, line)) first in the card box under head"""
    a = t.index(head); i = t.index('<div class="intl-cards">', a) + len('<div class="intl-cards">'); j = t.index("</div>", i); s = t[i:j]
    for u, _, _ in new: s = re.sub(r'<a class="intl-card" href="%s".*?</a>' % re.escape(u), "", s)
    return t[:i] + "".join(CARD(*x, lang) for x in new) + s + t[j:]
C = lambda ks, l: [(U(k, l), NAV(k, l), L[l][k]["card"]) for k in ks if (k, l) not in EXT]
t = rd("patient-leaflets.html"); EX_CARD = [("floaters.html", "Floaters and Flashes of Light", "Dark spots, cobwebs and flashes")]
t = re.sub(r'(?s)<!--sy-teeth-->.*?<!--/sy-teeth-->\n?', "", t); t = re.sub(r'<span id="(?:symptoms|hindi|gujarati)"></span>', "", t)
t = cards(t, '<h3 class="intl-h">' + ROW["en"], "en", C(list(OLD3) + [x for x in EYE], "en") + EX_CARD)
for l in ("gu", "hi"): t = cards(t, '<h3 class="intl-h">' + ROW[l], l, C(STEM, l))
i = t.index('<h3 class="intl-h">Your eyes and your visit</h3>')
t = t[:i] + '<!--sy-teeth--><span id="teeth"></span><h3 class="intl-h">Teeth and mouth</h3><div class="intl-cards">%s</div><!--/sy-teeth-->\n' % "".join(CARD(*x) for x in C(TEETH, "en")) + t[i:]
for l in W: h = '<h3 class="intl-h">' + ROW[l]; assert t.count(h) == 1; t = t.replace(h, '<span id="%s"></span>' % ANCH[l] + h)
wr("patient-leaflets.html", t)
en = t[:t.index('<h3 class="intl-h">' + ROW["hi"])].count('class="intl-card" href')
t = cards(rd("patientzone.html"), '<h2 class="intl-h">' + ROW["hi"], "hi", C(OLD3, "hi") + [("patient-leaflets.html#hindi", ALLS["hi"], "लाल आँख, खुजली, दाँत दर्द, मुँह के छाले और दूसरी तकलीफ़ें")], ' lang="hi"')
t = cards(t, '<h2 class="intl-h" style="margin-top:0">Patient leaflets</h2>', "en", C(OLD3, "en") + [("patient-leaflets.html#symptoms", "More eye symptoms", "Red eye, itching, pain, double vision, stye, babies' eyes"), ("patient-leaflets.html#teeth", "Teeth and mouth symptoms", "Toothache, sensitive teeth, gums, ulcers, bad breath")])
wr("patientzone.html", re.sub(r"\d+ printable leaflets on eye emergencies, (?:common symptoms, )?", "%d printable leaflets on eye emergencies, common symptoms, " % en, t))
wr("eyeinformation.html", re.sub(r"\d+ printable guides on eye emergencies, (?:common symptoms, )?", "%d printable guides on eye emergencies, common symptoms, " % en, rd("eyeinformation.html")))
t = rd("netragyan.html"); H = '<h2 class="h4">નવી માહિતી</h2><ul>'; assert t.count(H) == 1; GU = [k for k, l in PAGES if l == "gu"]
for k in GU: t = re.sub(r'<li style="margin-bottom:8px"><a href="%s">.*?</li>' % re.escape(U(k, "gu")), "", t)
wr("netragyan.html", t.replace(H, H + "".join('<li style="margin-bottom:8px"><a href="%s"><strong>%s</strong></a>: %s</li>' % (U(k, "gu"), L["gu"][k]["h1"], L["gu"][k]["card"]) for k in GU)))
# links from older pages of the same subject (marked, replaced on every run)
def mark(f, before, new, nth=0):
    t = re.sub(r"(?s)<!--sy-->.*?<!--/sy-->", "", rd(f)); i = t.index(before); wr(f, t[:i] + "<!--sy-->" + new + "<!--/sy-->" + t[i:])
A = lambda k, l, n=None: '<a href="%s" hreflang="%s" lang="%s">%s</a>' % (U(k, l), l, l, n or NAV(k, l))
mark("floaters.html", "<h2>What causes floaters?", '<p>हिंदी में पढ़ें: %s. See also %s and %s.</p>' % (A("floaters", "hi"), A("loss", "en"), A("eyepain", "en")))
mark("floatersgujarati.html", "<h2>ફ્લોટર્સ કેમ થાય છે?", '<p>આ પણ વાંચો: %s, %s. हिंदी में: %s.</p>' % (A("loss", "gu"), A("eyepain", "gu"), A("floaters", "hi")))
mark("styegujarati.html", "<h2>બાહ્ય આંજણી", '<p>આ માહિતી બીજી ભાષામાં: %s, %s. આ પણ વાંચો: %s.</p>' % (A("stye", "en"), A("stye", "hi"), A("red", "gu")))
mark("conjunctivitisgujarati.html", "<h2>લક્ષણોઃ", '<p>આંખ લાલ હોય પણ કારણ ખબર ન હોય? વાંચો: %s, %s.</p>' % (A("red", "gu"), A("itchy", "gu")))
mark("conjunctivitis-hindi.html", '<h3 class="intl-h">लक्षण</h3>', '<p>आँख लाल है पर कारण पता नहीं? पढ़ें: %s, %s।</p>' % (A("red", "hi"), A("itchy", "hi")))
mark("conjunctivitis-red-eye-school-work.html", '<h3 class="intl-h">The three common types', '<p>Not sure that it is conjunctivitis? Read %s, %s or %s.</p>' % (A("red", "en", "Red Eye: what it may be"), A("itchy", "en"), A("baby", "en")))
mark("chalazion.html", '<h3 class="intl-h">Home treatment</h3>', '<p>Painful red lump? Read %s.</p>' % A("stye", "en"))
for f in ("floaters.html", "floatersgujarati.html", "styegujarati.html"):   # language links
    k = "stye" if "stye" in f else "floaters"; t = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*"[^>]*>', "", rd(f))
    wr(f, t.replace("</head>", "\n".join('<link rel="alternate" hreflang="%s" href="%s%s">' % (x, B, U(k, x if x != "x-default" else "en")) for x in ("en", "gu", "hi", "x-default")) + "\n</head>", 1))
FT, FD = "Eye Floaters and Flashes of Light: Causes and Warning Signs", "Black spots, threads or cobwebs floating in front of the eye, or flashes of light: what causes them, which are harmless, and when to see an eye doctor the same day."
t = rd("floaters.html"); t = re.sub(r"<title>.*?</title>", "<title>%s | Sadbhaav</title>" % FT, t, count=1)
for p in ("og:title", "twitter:title"): t = re.sub(r'(<meta (?:name|property)="%s" content=")[^"]*' % p, lambda m: m[1] + FT, t)
for p in ("description", "og:description", "twitter:description"): t = re.sub(r'(<meta (?:name|property)="%s" content=")[^"]*' % p, lambda m: m[1] + FD, t)
wr("floaters.html", t)
t = re.sub(r"(?s)<!--sy-->.*?<!--/sy-->\n?", "", rd("dentalinformation.html")); i = t.index("<!-- ce:links -->")
T3 = "".join('<h3 class="intl-h"%s>%s</h3><p%s>%s</p>' % ('' if l == "en" else ' lang="%s"' % l, n, '' if l == "en" else ' lang="%s"' % l, " · ".join('<a href="%s">%s</a>' % (U(k, l), NAV(k, l)) for k in TEETH)) for l, n in (("en", "Common teeth and mouth problems"), ("gu", "ગુજરાતીમાં"), ("hi", "हिंदी में")))
wr("dentalinformation.html", t[:i] + '<!--sy--><section class="ftco-section ftco-no-pt" aria-label="Common teeth and mouth problems"><div class="container">%s</div></section><!--/sy-->\n' % T3 + t[i:])
t = re.sub(r"(?s)<!--sy-->.*?<!--/sy-->", "", rd("dental-problem-guide.html"))
CLOVE = ('Follow the pack, and do not place a tablet or clove oil on the gum, as it can burn.', 'Follow the pack, and do not place a tablet on the gum, as it can burn.</li><li>Clove oil can ease the pain for a short time: one small drop mixed with a little cooking oil, on a cotton bud, held on the painful tooth. Keep it off the gum, do not swallow it, and do not use it for small children. Still see the dentist.')   # owner, 1 Jan 2027; same words in build_clinic_easy.py
assert CLOVE[0] in t or CLOVE[1] in t; t = t.replace(*CLOVE)
for k, s in BOOK.items():
    i = t.index('<section class="pp" id="%s"' % s[1:]); j = t.index('<div class="ce-row">', i); t = t[:j] + '<!--sy--><p class="mt-2 mb-0">Full page: %s. <span lang="gu">%s</span>, <span lang="hi">%s</span></p><!--/sy-->' % tuple('<a href="%s">%s</a>' % (U(k, l), NAV(k, l)) for l in W) + t[j:]
wr("dental-problem-guide.html", t)
for f, ks in {"root-canal-treatment": "tooth sensitive", "tooth-extraction": "tooth", "gum-disease-treatment": "gums breath", "scaling-polishing": "gums breath sensitive", "night-guards-bruxism": "sensitive tooth", "pediatric-dentistry": "tooth ulcer", "dentures": "ulcer breath", "dental-crowns-bridges": "sensitive tooth"}.items():
    mark(f + ".html", "<!-- ce:links -->", '<section class="ftco-section pt-0 pb-4" aria-label="Related problems"><div class="container"><p class="mb-0"><b>Related problems:</b> %s</p></div></section>' % "; ".join("%s (%s, %s)" % (A(k, "en"), A(k, "gu", "ગુજરાતી"), A(k, "hi", "हिंदी")) for k in ks.split()))
for k, (f, n) in DOC2.items():
    t = rd(f); t, c = re.subn(r'(Looking for an eye specialist in Ahmedabad\? )<a href="[^"]*">[^<]*</a>', r'\1<a href="%s">Patient leaflet: %s</a>' % (U(k, "en"), n), t); assert c == 1, f; wr(f, t)
# doctors' pages and the blog's list of guides for patients
LEAF = {"twitch": "eyelid twitching", "headache": "headache and the eyes", "water": "watering eyes"}
for k, f in DOC.items():
    t = rd(f); t, n = re.subn(r'(Looking for an eye specialist in Ahmedabad\? )<a href="[^"]*">[^<]*</a>', r'\1<a href="%s">Patient leaflet: %s</a>' % (U(k, "en"), LEAF[k]), t); assert n == 1, f; wr(f, t)
t = rd("eye-health-guides-for-patients.html")
for k, f in DOC.items():
    t, n = re.subn(r'<a class="dr-tile" href="(?:%s|%s)"><strong>([^<]*)</strong><span>[^<]*</span></a>' % (re.escape(f), re.escape(U(k, "en"))), lambda m: '<a class="dr-tile" href="%s"><strong>%s</strong><span>%s</span></a>' % (U(k, "en"), m[1], L["en"][k]["card"]), t); assert n == 1, (k, n)
for l, h in (("hi", '<h4 class="h5 mt-3">हिंदी में</h4><div class="dr-grid">'), ("gu", '<h4 class="h5 mt-3">ગુજરાતીમાં</h4><div class="dr-grid">')):
    assert t.count(h) == 1
    for k in OLD3: t = re.sub(r'<a class="dr-tile" href="%s".*?</a>' % re.escape(U(k, l)), "", t)
    t = t.replace(h, h + "".join('<a class="dr-tile" href="%s" lang="%s"><strong>%s</strong><span>%s</span></a>' % (U(k, l), l, L[l][k]["nav"], L[l][k]["card"]) for k in OLD3))
wr("eye-health-guides-for-patients.html", t)
# sitemap and search
t = rd("sitemap.xml")
for k, l in PAGES:
    if 1:
        u = B + U(k, l); new = "  <url>\n    <loc>%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n" % (u, DAY)
        if "<loc>%s</loc>" % u in t: t = re.sub(r"(<loc>%s</loc>\s*<lastmod>)[^<]*" % re.escape(u), lambda m: m[1] + DAY, t)
        else: t = t.replace("</urlset>", new + "</urlset>")
wr("sitemap.xml", t)
raw = rd("site-search/search-index.json"); idx = json.loads(raw)
ENT = [{"title": L[l][k]["title"], "url": U(k, l), "desc": L[l][k]["desc"]} for k, l in PAGES] + [{"title": FT, "url": "floaters.html", "desc": FD}]
for ent in ENT:
    if 1:
        at = [i for i, x in enumerate(idx) if x["url"] == ent["url"]]
        s = json.dumps(ent, ensure_ascii=False)
        if at:
            old = re.search(r'\{[^{}]*"url":\s*"%s"[^{}]*\}' % re.escape(ent["url"]), raw)[0]
            if json.loads(old) != ent: raw = raw.replace(old, s)
        else: i = raw.rindex("}") + 1; raw = raw[:i] + ",\n" + s + raw[i:]
json.loads(raw); wr("site-search/search-index.json", raw)
