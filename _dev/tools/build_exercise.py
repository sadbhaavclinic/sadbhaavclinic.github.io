#!/usr/bin/env python3
"""Home exercise section (clinic side): daily plans of 15 to 60 minutes without any equipment, with moving figures. English, Hindi, Gujarati.
Run from anywhere:  python3 -I _dev/tools/build_exercise.py <site>
Makes home-exercise.html, home-exercise-moves.html, home-exercise-safety.html and js/home-exercise-data.js. It changes no other page; it adds its own lines to sitemap.xml and the search index.
Text of the moves: _dev/work/exercise/moves.txt (format at the top of README.txt there). Plans, page text and sources are in this file.
js/home-exercise-figure.js (all poses, and the simple drawn figure used when 3D is not possible), js/home-exercise-body.js (the 3D woman and man, files in images/exercise), js/home-exercise.js and css/home-exercise.css are edited by hand: raise VER after a change.
Header and footer come from child-eye-test-age-guide.html. Run it before build_explore.py."""
import html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1])
VER = "20261228d"; DAY = "2026-12-27"; URL = "https://www.sadbhaavclinic.com/"
L = ("en", "hi", "gu")
e = lambda s: html.escape(s, False)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
def T(t, tag="span"):
    assert len(t) == 3, t
    return "".join('<%s class="l-%s" lang="%s">%s</%s>' % (tag, l, l, e(x), tag) for l, x in zip(L, t))
def P(t): return "<p>%s</p>\n" % T(t)
def ok(h):
    f = h.split("#")[0].split("?")[0]; assert f[:-5] in TITLE or os.path.exists(os.path.join(SITE, f)), "no such page: " + h
    return h
def A(h, t, cls=""): return '<a%s href="%s">%s</a>' % (' class="%s"' % cls if cls else "", ok(h) if not h.startswith("#") else h, T(t))
h2 = lambda i, t: '<h2 id="%s">%s</h2>\n' % (i, T(t))

# ---------- moves ----------
KEYS = {"n": "name", "p": "parts", "1": "s1", "2": "s2", "3": "s3", "e": "easy", "h": "hard", "c": "care"}
MOVES, ORDER = {}, []
for ln in rd("_dev/work/exercise/moves.txt").splitlines():
    if ln.startswith("@"):
        k, g = [x.strip() for x in ln[1:].split("|")]; MOVES[k] = {"g": g}; ORDER.append(k)
    elif ln.strip() and not ln.startswith("#"):
        a, b = ln.split(":", 1); v = tuple(x.strip() for x in b.split("||")); assert len(v) == 3, ln; MOVES[k][KEYS[a]] = v
for k in ORDER: assert set(MOVES[k]) == set(KEYS.values()) | {"g"}, k
FIG = rd("js/home-exercise-figure.js")
SIDES = [k for k in ORDER if re.search(r"add\('%s'.*side: 1" % k, FIG)]
for k in ORDER: assert "add('%s'" % k in FIG, k
FLOOR = ["kneepush", "bridge", "birddog", "deadbug", "plank", "sideplank", "backlift", "hamst", "buttst", "catcamel"]
GROUP = [("W", ("Warm up and loosen the joints", "वार्म-अप और जोड़ों को ढीला करना", "વૉર્મ-અપ અને સાંધા ઢીલા કરવા")),
         ("S", ("Strong muscles", "मज़बूत मांसपेशियाँ", "મજબૂત સ્નાયુ")),
         ("H", ("Heart and lungs", "दिल और फेफड़े", "હૃદય અને ફેફસાં")),
         ("B", ("Balance", "संतुलन", "સંતુલન")),
         ("C", ("Cool down and stretch", "कूल-डाउन और खिंचाव", "કૂલ-ડાઉન અને ખેંચાણ"))]

# ---------- plans: every place in a plan is 40 seconds of movement and 10 seconds to change over ----------
def w(s): return s.split()
WARM = w("march neck shoulders armcircles hands turn sidebend hips ankles heeldig")
A1 = w("squat wallpush lunge wallangel calf sideleg hinge toe"); F1 = w("kneepush birddog plank bridge backlift sideplank deadbug")
H1 = w("march steptap punch stepjack kneeelbow"); H2 = w("steptap heeldig punch kneeelbow stepjack")
PLANS = {
 "strong": {
  15: (w("march armcircles turn hips heeldig"), w("squat wallpush lunge wallangel calf birddog plank bridge deadbug"), w("hamst catcamel calfst breathe")),
  20: (w("march neck shoulders armcircles hips heeldig"), w("squat wallpush hinge wallangel lunge calf sideleg kneepush birddog plank sideplank bridge deadbug"), w("hamst buttst catcamel calfst breathe")),
  30: (w("march neck shoulders armcircles hands turn hips heeldig"), w("squat wallpush lunge wallangel calf toe sideleg hinge rest squat wallpush lunge wallangel kneepush birddog plank bridge backlift sideplank deadbug bridge birddog"), w("hamst buttst catcamel calfst chestst breathe")),
  45: (w("march neck shoulders armcircles hands turn sidebend hips heeldig"), A1 + ["rest"] + A1 + ["rest"] + w("steptap stepjack punch rest") + F1 + ["rest"] + F1, w("hamst buttst catcamel calfst thighst chestst crossarm breathe")),
  60: (WARM + ["march"], (A1 + ["rest"]) * 3 + w("steptap stepjack punch kneeelbow rest oneleg heeltoe") + F1 + ["rest"] + F1 + w("bridge birddog plank"), w("hamst buttst catcamel calfst thighst chestst crossarm neck breathe"))},
 "move": {
  15: (w("march armcircles hips heeldig"), w("steptap punch stepjack kneeelbow oneleg steptap punch stepjack kneeelbow heeltoe"), w("calfst chestst crossarm breathe")),
  20: (w("march neck shoulders armcircles hips heeldig"), w("steptap punch stepjack kneeelbow rest steptap punch stepjack kneeelbow oneleg heeltoe march steptap"), w("calfst thighst chestst crossarm breathe")),
  30: (w("march neck shoulders armcircles hands turn hips heeldig"), H1 + ["rest"] + H2 + ["rest"] + H1 + ["rest"] + w("oneleg heeltoe sidebend ankles"), w("calfst thighst chestst crossarm neck breathe")),
  45: (w("march neck shoulders armcircles hands turn sidebend hips heeldig"), (H1 + ["rest"] + H2 + ["rest"]) * 2 + H1 + ["rest"] + w("oneleg heeltoe oneleg heeltoe turn hips ankles"), w("calfst thighst chestst crossarm sidebend neck shoulders breathe")),
  60: (WARM, (H1 + ["rest"] + H2 + ["rest"]) * 3 + H1 + ["rest"] + w("oneleg heeltoe oneleg heeltoe calf toe turn sidebend hips ankles hands"), w("calfst thighst chestst crossarm sidebend neck shoulders hands breathe"))}}
BRISK = set(H1 + H2)
for d in PLANS:
    for m, (a, b, c) in PLANS[d].items():
        q = a + b + c; assert len(q) * 50 == m * 60, (d, m, len(q)); assert all(x in MOVES or x == "rest" for x in q), (d, m); assert all(x != y for x, y in zip(q, q[1:])), (d, m, [x for x, y in zip(q, q[1:]) if x == y])
    if d == "move": assert not any(x in FLOOR for m in PLANS[d] for part in PLANS[d][m] for x in part)
def brisk(m):  # minutes a week that count as heart exercise: three strong days and three move days
    return round(3 * 50 / 60 * sum(1 for d in PLANS for part in PLANS[d][m] for x in part if x in BRISK))
SWAP = {"floor": {"kneepush": "wallpush", "birddog": "oneleg", "plank": "wallpush", "sideplank": "sideleg", "bridge": "hinge", "deadbug": "kneeelbow", "backlift": "wallangel", "hamst": "thighst", "buttst": "sidebend", "catcamel": "turn"},
        "knee": {"squat": "hinge", "lunge": "sideleg", "kneepush": "wallpush", "birddog": "bridge", "plank": "deadbug", "sideplank": "backlift", "catcamel": "turn", "kneeelbow": "punch", "thighst": "calfst"}}
REST = ("Rest: walk slowly, sip water", "आराम: धीरे चलें, पानी पिएँ", "આરામ: ધીમે ચાલો, પાણી પીઓ")

# ---------- page text ----------
SECTION = ("Home Exercise", "घर पर व्यायाम", "ઘરે કસરત")
SAMPLE = "Sadbhaav"
TITLE = {"home-exercise": "Home Exercise Without Equipment, 15 to 60 Min | " + SAMPLE, "home-exercise-moves": "39 Home Exercises With Moving Figures | " + SAMPLE, "home-exercise-safety": "Safe Home Exercise: Who Should Ask First | " + SAMPLE}
DESC = {"home-exercise": "Daily home exercise plans of 15 to 60 minutes for middle-aged men and women. No equipment. Watch each move, then follow. English, Hindi, Gujarati.",
        "home-exercise-moves": "Watch 39 simple exercises done by a moving figure, with steps, an easier way, a harder way and what to avoid. No equipment needed.",
        "home-exercise-safety": "Who should ask a doctor before home exercise, when to stop, and what to do after eye surgery or with glaucoma, blood pressure or diabetes."}
HERO = {"home-exercise": (("Your home is enough", "आपका घर ही काफ़ी है", "તમારું ઘર જ પૂરતું છે"),
          ("Daily exercise for men and women in their middle years. 15 to 60 minutes. You need a floor, a wall and yourself.", "मध्यम उम्र के पुरुषों और महिलाओं के लिए रोज़ का व्यायाम। 15 से 60 मिनट। चाहिए बस फ़र्श, एक दीवार और आप।", "મધ્યમ વયના પુરુષો અને મહિલાઓ માટે રોજની કસરત. 15થી 60 મિનિટ. જોઈએ ફક્ત ફર્શ, એક દીવાલ અને તમે.")),
        "home-exercise-moves": (("Watch it, then do it", "पहले देखें, फिर करें", "પહેલાં જુઓ, પછી કરો"), ("All 39 exercises, each with a moving figure. Red shows the part that works most.", "सभी 39 व्यायाम, हर एक चलती हुई आकृति के साथ। लाल रंग बताता है कि कौन-सा हिस्सा सबसे ज़्यादा काम करता है।", "બધી 39 કસરત, દરેક હાલતી આકૃતિ સાથે. લાલ રંગ બતાવે છે કે કયો ભાગ સૌથી વધારે કામ કરે છે.")),
        "home-exercise-safety": (("Start safely", "सुरक्षित शुरुआत करें", "સલામત શરૂઆત કરો"), ("Who should ask a doctor first, when to stop, and exercise after an eye operation.", "किसे पहले डॉक्टर से पूछना चाहिए, कब रुकना है, और आँख के ऑपरेशन के बाद व्यायाम।", "કોણે પહેલાં ડૉક્ટરને પૂછવું, ક્યારે અટકવું, અને આંખના ઓપરેશન પછી કસરત."))}
NAV = [("home-exercise.html", ("Plans", "योजनाएँ", "યોજનાઓ")), ("home-exercise-moves.html", ("All exercises", "सभी व्यायाम", "બધી કસરત")), ("home-exercise-safety.html", ("Safety", "सुरक्षा", "સલામતી"))]

ASK = [  # shown as ticks on the plan page and as a list on the safety page
 ("Heart disease, a stroke, or chest pain or breathlessness when I walk or climb stairs", "दिल की बीमारी, लकवा (स्ट्रोक), या चलने या सीढ़ी चढ़ने पर छाती में दर्द या साँस फूलना", "હૃદયરોગ, લકવો (સ્ટ્રોક), અથવા ચાલવાથી કે દાદર ચડવાથી છાતીમાં દુખાવો કે શ્વાસ ચડવો"),
 ("High blood pressure that is not under control, or fainting or dizzy spells", "हाई ब्लड प्रेशर जो काबू में नहीं है, या बेहोशी या चक्कर आना", "હાઈ બ્લડ પ્રેશર જે કાબૂમાં નથી, અથવા બેભાન થવું કે ચક્કર આવવા"),
 ("Any operation in the last 3 months, including an eye operation", "पिछले 3 महीनों में कोई भी ऑपरेशन, आँख का ऑपरेशन भी", "છેલ્લા 3 મહિનામાં કોઈ પણ ઓપરેશન, આંખનું ઓપરેશન પણ"),
 ("Glaucoma, bleeding in the eye, or diabetic damage to the retina", "काला मोतिया (ग्लूकोमा), आँख के अंदर खून, या डायबिटीज़ से रेटिना को नुकसान", "ઝામર (ગ્લુકોમા), આંખની અંદર લોહી, અથવા ડાયાબિટીસથી રેટિનાને નુકસાન"),
 ("Diabetes or kidney disease", "डायबिटीज़ या किडनी की बीमारी", "ડાયાબિટીસ કે કિડનીનો રોગ"),
 ("Pregnant, or gave birth in the last 3 months", "गर्भवती, या पिछले 3 महीनों में प्रसव", "ગર્ભવતી, અથવા છેલ્લા 3 મહિનામાં પ્રસૂતિ"),
 ("A joint replacement, a slipped disc, thin bones (osteoporosis), or a painful or swollen joint", "बदला हुआ जोड़, स्लिप डिस्क, कमज़ोर हड्डियाँ (ऑस्टियोपोरोसिस), या दर्द या सूजन वाला जोड़", "બદલેલો સાંધો, સ્લિપ ડિસ્ક, નબળાં હાડકાં (ઑસ્ટિયોપોરોસિસ), અથવા દુખતો કે સોજાવાળો સાંધો"),
 ("A hernia, a long illness, or a doctor has told me to limit exercise", "हर्निया, लंबी बीमारी, या डॉक्टर ने व्यायाम कम करने को कहा है", "હર્નિયા, લાંબી બીમારી, અથવા ડૉક્ટરે કસરત ઓછી કરવા કહ્યું છે"),
]
STOP = [
 ("Pain, pressure or tightness in the chest, or pain going to the arm, neck, jaw or back", "छाती में दर्द, दबाव या जकड़न, या बाँह, गर्दन, जबड़े या पीठ तक जाता दर्द", "છાતીમાં દુખાવો, દબાણ કે જકડાણ, અથવા હાથ, ગરદન, જડબા કે પીઠ સુધી જતો દુખાવો"),
 ("Fainting, or breathlessness that does not settle in a few minutes of rest", "बेहोशी, या कुछ मिनट आराम के बाद भी साँस का फूलना", "બેભાન થવું, અથવા થોડી મિનિટ આરામ પછી પણ શ્વાસ ચડેલો રહેવો"),
 ("Sudden weakness of the face, arm or leg, or trouble speaking", "चेहरे, हाथ या पैर में अचानक कमज़ोरी, या बोलने में दिक्कत", "ચહેરા, હાથ કે પગમાં અચાનક નબળાઈ, અથવા બોલવામાં તકલીફ"),
]
STOP2 = [
 ("Dizziness, a fast or uneven heartbeat, cold sweat or nausea: stop, sit down, and see a doctor before you exercise again", "चक्कर, तेज़ या अनियमित धड़कन, ठंडा पसीना या मितली: रुकें, बैठें, और दोबारा व्यायाम से पहले डॉक्टर को दिखाएँ", "ચક્કર, ઝડપી કે અનિયમિત ધબકારા, ઠંડો પરસેવો કે ઊબકા: અટકો, બેસો, અને ફરી કસરત કરતાં પહેલાં ડૉક્ટરને બતાવો"),
 ("New flashes of light, many new floaters, a curtain across the sight, or sudden blur: stop and see an eye doctor the same day", "नई चमक, बहुत से नए तैरते धब्बे, नज़र पर पर्दा, या अचानक धुँधलापन: रुकें और उसी दिन आँख के डॉक्टर को दिखाएँ", "નવા ઝબકારા, ઘણાં નવાં તરતાં ટપકાં, નજર પર પડદો, અથવા અચાનક ઝાંખું: અટકો અને તે જ દિવસે આંખના ડૉક્ટરને બતાવો"),
 ("Sharp or sudden pain in a joint, muscle or the back: stop that exercise. If it is still there after a few days, have it seen", "जोड़, मांसपेशी या पीठ में तेज़ या अचानक दर्द: वह व्यायाम रोक दें। कुछ दिन बाद भी रहे तो दिखाएँ", "સાંધા, સ્નાયુ કે પીઠમાં તીવ્ર કે અચાનક દુખાવો: તે કસરત બંધ કરો. થોડા દિવસ પછી પણ રહે તો બતાવો"),
]
EYES = [
 (("After cataract surgery", "मोतियाबिंद के ऑपरेशन के बाद", "મોતિયાના ઓપરેશન પછી"), ("First week: only walking and quiet sitting. Weeks 2 to 4: easy standing moves, if your surgeon agrees at the check-up. Floor exercises and hard effort only after the final check-up, usually at 4 to 6 weeks.", "पहला सप्ताह: सिर्फ़ चलना और शांति से बैठना। सप्ताह 2 से 4: जाँच में सर्जन की हाँ हो तो खड़े होकर हल्के व्यायाम। ज़मीन वाले व्यायाम और ज़ोर वाला काम आखिरी जाँच के बाद ही, आम तौर पर 4 से 6 सप्ताह पर।", "પહેલું અઠવાડિયું: ફક્ત ચાલવું અને શાંતિથી બેસવું. અઠવાડિયાં 2થી 4: તપાસમાં સર્જન હા પાડે તો ઊભા રહીને હળવી કસરત. જમીન પરની કસરત અને જોરવાળું કામ છેલ્લી તપાસ પછી જ, સામાન્ય રીતે 4થી 6 અઠવાડિયે.")),
 (("After retina surgery, or with a gas bubble in the eye", "रेटिना के ऑपरेशन के बाद, या आँख में गैस हो तो", "રેટિનાના ઓપરેશન પછી, અથવા આંખમાં ગૅસ હોય તો"), ("None of these exercises until your surgeon says the retina is safe and the gas has gone. Keep the head position you were given.", "जब तक सर्जन न कहें कि रेटिना सुरक्षित है और गैस निकल गई है, इनमें से कोई व्यायाम न करें। सिर वैसे ही रखें जैसे बताया गया है।", "સર્જન ન કહે કે રેટિના સલામત છે અને ગૅસ નીકળી ગયો છે ત્યાં સુધી આમાંથી કોઈ કસરત ન કરો. માથું કહ્યું હોય તેમ જ રાખો.")),
 (("After LASIK or similar surgery", "लेसिक या ऐसे ऑपरेशन के बाद", "લેસિક કે તેવા ઓપરેશન પછી"), ("Ask at your check-up when to begin. Hard exercise may have to wait up to a month. Keep sweat out of the eyes and do not rub them.", "जाँच में पूछें कि कब शुरू करें। ज़ोर वाले व्यायाम के लिए एक महीने तक रुकना पड़ सकता है। पसीना आँखों में न जाने दें और आँखें न मलें।", "તપાસમાં પૂછો કે ક્યારે શરૂ કરવું. જોરવાળી કસરત માટે એક મહિના સુધી રાહ જોવી પડી શકે. પરસેવો આંખમાં ન જવા દો અને આંખો ન ચોળો.")),
 (("Glaucoma", "काला मोतिया (ग्लूकोमा)", "ઝામર (ગ્લુકોમા)"), ("Regular walking and gentle exercise are usually good for you. Do not hold your breath or strain, because both raise the pressure in the eye. No head-down positions. This plan has none, but ask your eye doctor about the lying exercises if your glaucoma is advanced.", "नियमित चलना और हल्का व्यायाम आम तौर पर आपके लिए अच्छा है। साँस न रोकें और ज़ोर न लगाएँ, क्योंकि दोनों से आँख का दबाव बढ़ता है। सिर नीचे वाली मुद्राएँ न करें। इस योजना में ऐसी कोई मुद्रा नहीं है, पर ग्लूकोमा बढ़ा हुआ हो तो लेटकर करने वाले व्यायाम के बारे में आँख के डॉक्टर से पूछें।", "નિયમિત ચાલવું અને હળવી કસરત સામાન્ય રીતે તમારા માટે સારી છે. શ્વાસ ન રોકો અને જોર ન કરો, કારણ કે બંનેથી આંખનું દબાણ વધે છે. માથું નીચે હોય તેવી મુદ્રા ન કરો. આ યોજનામાં એવી કોઈ મુદ્રા નથી, પણ ઝામર વધેલું હોય તો સૂઈને કરવાની કસરત વિશે આંખના ડૉક્ટરને પૂછો.")),
 (("Diabetic damage to the retina", "डायबिटीज़ से रेटिना को नुकसान", "ડાયાબિટીસથી રેટિનાને નુકસાન"), ("If it is severe, or there has been bleeding in the eye, ask your eye doctor before anything more than walking. Straining, jerky movement and hanging the head down can make it bleed.", "अगर यह ज़्यादा है या आँख में खून आया है, तो चलने से ज़्यादा कुछ भी करने से पहले आँख के डॉक्टर से पूछें। ज़ोर लगाने, झटके और सिर नीचे लटकाने से खून आ सकता है।", "જો તે વધારે હોય અથવા આંખમાં લોહી આવ્યું હોય, તો ચાલવા સિવાય કંઈ પણ કરતાં પહેલાં આંખના ડૉક્ટરને પૂછો. જોર કરવાથી, આંચકાથી અને માથું નીચે લટકાવવાથી લોહી આવી શકે.")),
]
BODY = [
 (("High blood pressure", "हाई ब्लड प्रेशर", "હાઈ બ્લડ પ્રેશર"), ("Once it is under control, regular exercise helps. Do not exercise on a day when it is 180/110 or higher: rest, measure again, and speak to your doctor that day. With chest pain, breathlessness, weakness, blurred sight or a bad headache, call 108. Never hold your breath, and stand up slowly after floor exercises.", "काबू में आने के बाद नियमित व्यायाम से मदद मिलती है। जिस दिन 180/110 या ज़्यादा हो, उस दिन व्यायाम न करें: आराम करें, फिर नापें और उसी दिन डॉक्टर से बात करें। छाती में दर्द, साँस फूलना, कमज़ोरी, धुँधला दिखना या तेज़ सिरदर्द हो तो 108 पर फ़ोन करें। साँस कभी न रोकें, और ज़मीन से धीरे-धीरे उठें।", "કાબૂમાં આવ્યા પછી નિયમિત કસરતથી મદદ મળે છે. જે દિવસે 180/110 કે વધુ હોય તે દિવસે કસરત ન કરો: આરામ કરો, ફરી માપો અને તે જ દિવસે ડૉક્ટર સાથે વાત કરો. છાતીમાં દુખાવો, શ્વાસ ચડવો, નબળાઈ, ઝાંખું દેખાવું કે સખત માથાનો દુખાવો હોય તો 108 પર ફોન કરો. શ્વાસ કદી ન રોકો, અને જમીન પરથી ધીમે ધીમે ઊઠો.")),
 (("Diabetes", "डायबिटीज़", "ડાયાબિટીસ"), ("If you take insulin or tablets that can cause low sugar, check your sugar first. Below 90 mg/dL, have a small snack before you begin. Above 250 mg/dL and feeling unwell, or above 300, do not exercise and speak to your doctor. Keep something sweet close by. Wear shoes and look at your feet every day.", "इंसुलिन या शुगर कम कर सकने वाली गोलियाँ लेते हों तो पहले शुगर जाँचें। 90 mg/dL से कम हो तो शुरू करने से पहले कुछ हल्का खाएँ। 250 से ज़्यादा हो और तबीयत ठीक न लगे, या 300 से ज़्यादा हो, तो व्यायाम न करें और डॉक्टर से बात करें। कुछ मीठा पास रखें। जूते पहनें और रोज़ पैर देखें।", "ઇન્સ્યુલિન કે શુગર ઘટાડી શકે તેવી ગોળીઓ લેતા હો તો પહેલાં શુગર માપો. 90 mg/dLથી ઓછી હોય તો શરૂ કરતાં પહેલાં થોડો નાસ્તો કરો. 250થી વધારે હોય અને તબિયત સારી ન લાગે, કે 300થી વધારે હોય, તો કસરત ન કરો અને ડૉક્ટર સાથે વાત કરો. કંઈક ગળ્યું પાસે રાખો. બૂટ પહેરો અને રોજ પગ જુઓ.")),
 (("Pregnancy and after birth", "गर्भावस्था और प्रसव के बाद", "ગર્ભાવસ્થા અને પ્રસૂતિ પછી"), ("Most healthy women can and should stay active, but this plan is not made for pregnancy. Ask your doctor which moves suit you. After the first three months do not lie flat on your back or face down for these exercises. Stop at once for bleeding, fluid loss, pain or fewer movements of the baby, and call your doctor.", "ज़्यादातर स्वस्थ महिलाएँ सक्रिय रह सकती हैं और रहना चाहिए, पर यह योजना गर्भावस्था के लिए नहीं बनी है। डॉक्टर से पूछें कि कौन-से व्यायाम ठीक हैं। पहले तीन महीनों के बाद इनके लिए पीठ के बल सीधे या पेट के बल न लेटें। खून या पानी जाए, दर्द हो या बच्चे की हलचल कम लगे तो तुरंत रुकें और डॉक्टर को फ़ोन करें।", "મોટા ભાગની સ્વસ્થ મહિલાઓ સક્રિય રહી શકે અને રહેવું જોઈએ, પણ આ યોજના ગર્ભાવસ્થા માટે બનાવેલી નથી. કઈ કસરત યોગ્ય છે તે ડૉક્ટરને પૂછો. પહેલા ત્રણ મહિના પછી આ કસરત માટે પીઠ પર સીધા કે પેટ પર ન સૂઓ. લોહી કે પાણી જાય, દુખાવો થાય કે બાળકનું હલનચલન ઓછું લાગે તો તરત અટકો અને ડૉક્ટરને ફોન કરો.")),
 (("Sore knees or back", "घुटने या पीठ में दर्द", "ઘૂંટણ કે પીઠમાં દુખાવો"), ("Choose \"My knees are sore\" on the plan page and the plan leaves out squats, lunges and kneeling. A mild ache that settles within a day is common when you begin. Pain that is sharp, or worse the next day, means do less. Back pain with numbness between the legs, new weakness of a leg or trouble passing urine needs a hospital the same day.", "योजना वाले पेज पर \"मेरे घुटने दुखते हैं\" चुनें। तब स्क्वॉट, लंज और घुटनों के बल वाले व्यायाम हट जाते हैं। शुरू में हल्का दर्द जो एक दिन में ठीक हो जाए, आम है। तेज़ दर्द, या अगले दिन बढ़ा हुआ दर्द, मतलब कम करें। पीठ दर्द के साथ टाँगों के बीच सुन्नपन, पैर में नई कमज़ोरी या पेशाब करने में दिक्कत हो तो उसी दिन अस्पताल जाएँ।", "યોજનાવાળા પેજ પર \"મારા ઘૂંટણ દુખે છે\" પસંદ કરો. ત્યારે સ્ક્વૉટ, લન્જ અને ઘૂંટણ પર બેસવાની કસરત નીકળી જાય છે. શરૂઆતમાં હળવો દુખાવો જે એક દિવસમાં મટી જાય તે સામાન્ય છે. તીવ્ર દુખાવો, કે બીજા દિવસે વધેલો દુખાવો, એટલે ઓછું કરો. પીઠના દુખાવા સાથે બે પગ વચ્ચે બહેરાશ, પગમાં નવી નબળાઈ કે પેશાબ કરવામાં તકલીફ હોય તો તે જ દિવસે હૉસ્પિટલ જાઓ.")),
 (("Leaking urine when you exercise", "व्यायाम करते समय पेशाब निकलना", "કસરત કરતી વખતે પેશાબ નીકળવો"), ("This is common after childbirth and around menopause, and it can be treated. No exercise here has a jump in it. Tell your doctor instead of giving up exercise.", "प्रसव के बाद और मासिक बंद होने के आसपास यह आम है, और इसका इलाज है। यहाँ किसी व्यायाम में कूदना नहीं है। व्यायाम छोड़ने की जगह डॉक्टर को बताएँ।", "પ્રસૂતિ પછી અને માસિક બંધ થવાની આસપાસ આ સામાન્ય છે, અને તેની સારવાર છે. અહીં કોઈ કસરતમાં કૂદવાનું નથી. કસરત છોડવાને બદલે ડૉક્ટરને જણાવો.")),
]
RULES = [
 ("Keep breathing. Breathe out on the hard part and never hold the breath.", "साँस लेते रहें। मेहनत वाले हिस्से में साँस छोड़ें और साँस कभी न रोकें।", "શ્વાસ લેતા રહો. મહેનતવાળા ભાગમાં શ્વાસ છોડો અને શ્વાસ કદી ન રોકો."),
 ("Wait two hours after a full meal. Do not exercise with fever, or in the hot part of the day. Keep a fan on and water near you.", "भरपेट खाने के बाद दो घंटे रुकें। बुखार में या दिन की तेज़ गर्मी में व्यायाम न करें। पंखा चलाएँ और पानी पास रखें।", "ભરપેટ જમ્યા પછી બે કલાક રાહ જુઓ. તાવમાં કે દિવસની સખત ગરમીમાં કસરત ન કરો. પંખો ચાલુ અને પાણી પાસે રાખો."),
 ("Clear the floor and check that the wall is solid, with no door or window glass. Bare feet or shoes, not socks.", "फ़र्श खाली करें और देखें कि दीवार पक्की हो, वहाँ दरवाज़ा या काँच न हो। नंगे पैर या जूते, मोज़े नहीं।", "ફર્શ ખાલી કરો અને જુઓ કે દીવાલ મજબૂત હોય, ત્યાં બારણું કે કાચ ન હોય. ખુલ્લા પગ કે બૂટ, મોજાં નહીં."),
 ("Never skip the warm-up or the cool-down. Slow down first, then stop.", "वार्म-अप और कूल-डाउन कभी न छोड़ें। पहले धीमे हों, फिर रुकें।", "વૉર્મ-અપ અને કૂલ-ડાઉન કદી ન છોડો. પહેલાં ધીમા પડો, પછી અટકો."),
 ("If a move feels wrong, do the easier way or leave it out. Good form matters more than the count.", "कोई व्यायाम ठीक न लगे तो आसान तरीका करें या छोड़ दें। गिनती से ज़्यादा सही तरीका ज़रूरी है।", "કોઈ કસરત બરાબર ન લાગે તો સહેલી રીતે કરો અથવા છોડી દો. ગણતરી કરતાં સાચી રીત વધારે જરૂરી છે."),
]
SOURCES = [
 ("World Health Organization: guidelines on physical activity and sedentary behaviour, 2020", "https://www.ncbi.nlm.nih.gov/books/NBK566048/"),
 ("American College of Sports Medicine: who needs medical clearance before exercise (review)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7059860"),
 ("American Heart Association: resistance exercise training, 2023 update", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11209834"),
 ("NHS: how to warm up before exercising", "https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/"),
 ("NHS: how to stretch after exercising", "https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising"),
 ("NHS: strength exercises", "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/strength-exercises/"),
 ("NHS: exercise in pregnancy", "https://www.nhs.uk/pregnancy/keeping-well/exercise/"),
 ("Cleveland Clinic: squat, hip lift and core exercise technique", "https://health.clevelandclinic.org/proper-squat-form"),
 ("American Academy of Ophthalmology: exercise after eye surgery", "https://www.aao.org/eye-health/tips-prevention/when-can-i-resume-exercise-2"),
 ("Glaucoma Research Foundation: exercise and glaucoma", "https://glaucoma.org/articles/sports-exercise-and-glaucoma-safe-practices-and-recommendations"),
 ("Diabetes Care, 2016: physical activity and diabetes, with retinopathy precautions", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6908414/table/T5"),
 ("Indian Health Service: diabetes and physical activity, sugar levels before exercise", "https://www.ihs.gov/diabetes/clinician-resources/soc/physical-activity1/"),
]
DAYS = [("Mon", "सोम", "સોમ"), ("Tue", "मंगल", "મંગળ"), ("Wed", "बुध", "બુધ"), ("Thu", "गुरु", "ગુરુ"), ("Fri", "शुक्र", "શુક્ર"), ("Sat", "शनि", "શનિ"), ("Sun", "रवि", "રવિ")]
KIND = {"strong": ("Strong day", "ताक़त का दिन", "તાકાતનો દિવસ"), "move": ("Heart day", "दिल का दिन", "હૃદયનો દિવસ"), "easy": ("Easy day", "हल्का दिन", "હળવો દિવસ")}
KINDX = {"strong": ("legs, arms, back and belly", "पैर, बाँहें, पीठ और पेट", "પગ, હાથ, પીઠ અને પેટ"), "move": ("heart, joints and balance", "दिल, जोड़ और संतुलन", "હૃદય, સાંધા અને સંતુલન"), "easy": ("a family walk or gentle yoga", "परिवार के साथ सैर या हल्का योग", "પરિવાર સાથે ચાલવું કે હળવો યોગ")}
MIN = ("minutes", "मिनट", "મિનિટ")

# ---------- parts of pages ----------
def planlists():
    o = ""
    for d in ("strong", "move"):
        for m, parts in PLANS[d].items():
            s = ""
            for t, q in zip((("Warm up", "वार्म-अप", "વૉર્મ-અપ"), ("Main part", "मुख्य भाग", "મુખ્ય ભાગ"), ("Cool down", "कूल-डाउन", "કૂલ-ડાઉન")), parts):
                seen = []; [seen.append(x) for x in q if x not in seen and x != "rest"]
                s += '<div><h4>%s</h4><ol>%s</ol></div>' % (T(t), "".join('<li><a href="home-exercise-moves.html#%s">%s</a>%s</li>' % (x, T(MOVES[x]["name"]), ' <b>× %d</b>' % q.count(x) if q.count(x) > 1 else "") for x in seen))
            o += '<section class="hx-list" data-plan="%s-%d"><h3>%s, %d %s</h3><div class="hx-cols">%s</div></section>\n' % (d, m, T(KIND[d]), m, T(MIN), s)
    return o
def weektable():
    H = (("Plan, 6 days a week", "योजना, सप्ताह में 6 दिन", "યોજના, અઠવાડિયે 6 દિવસ"), ("Heart exercise in it", "उसमें दिल का व्यायाम", "તેમાં હૃદયની કસરત"), ("Brisk walk to add", "साथ में तेज़ चलना", "સાથે ઝડપથી ચાલવું"))
    r = ""
    for m in (15, 20, 30, 45, 60):
        b = brisk(m); need = max(0, 150 - b); per = -(-need // 5) if need else 0; per = -(-per // 5) * 5
        add = ("%d minutes, 5 days" % per, "%d मिनट, 5 दिन" % per, "%d મિનિટ, 5 દિવસ" % per) if per else ("not needed", "ज़रूरी नहीं", "જરૂરી નથી")
        r += '<tr><th scope="row">%d %s</th><td>%s</td><td>%s</td></tr>' % (m, T(MIN), T(("about %d minutes a week" % b, "सप्ताह में लगभग %d मिनट" % b, "અઠવાડિયે આશરે %d મિનિટ" % b)), T(add))
    return '<div class="hx-tb"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>\n' % ("".join('<th scope="col">%s</th>' % T(x) for x in H), r)
def card(k):
    m = MOVES[k]; tr = lambda c, h, v: '<div class="%s"><dt>%s</dt><dd>%s</dd></div>' % (c, T(h), T(v))
    return ('<article class="hx-move" id="%s"><div class="hx-st"><canvas data-move="%s" role="img" aria-label="%s"></canvas><p class="hx-br" aria-hidden="true"></p><div class="hx-stb"><button type="button" data-a="play">%s</button><button type="button" data-a="turn">%s</button><button type="button" data-a="slow" aria-pressed="false">%s</button></div></div>'
            '<div class="hx-tx"><h3>%s</h3><p class="hx-pt">%s</p><ol>%s</ol><dl>%s</dl></div></article>\n') % (
        k, k, e(m["name"][0]), T(("Pause", "रोकें", "અટકાવો")), T(("Turn", "घुमाएँ", "ફેરવો")), T(("Slow", "धीमा", "ધીમું")), T(m["name"]), T(m["parts"]), "".join("<li>%s</li>" % T(m[s]) for s in ("s1", "s2", "s3")),
        tr("e", ("Easier", "आसान", "સહેલું"), m["easy"]) + tr("h", ("Harder", "कठिन", "અઘરું"), m["hard"]) + tr("c", ("Take care", "ध्यान रखें", "ધ્યાન રાખો"), m["care"]))
def ul(x, c=""): return '<ul%s>%s</ul>\n' % (' class="%s"' % c if c else "", "".join("<li>%s</li>" % T(t) for t in x))
def dl(x): return '<dl class="hx-dl">%s</dl>\n' % "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (T(a), T(b)) for a, b in x)
CALL = ("Call 108 or 112 at once for", "इनमें तुरंत 108 या 112 पर फ़ोन करें", "આમાં તરત 108 કે 112 પર ફોન કરો")

def p_main():
    b = '<section class="hx-court" id="plan"><div class="container"><h2>%s</h2><p class="hx-today" id="hx-today"></p>' % T(("How many minutes today?", "आज कितने मिनट?", "આજે કેટલી મિનિટ?"))
    b += '<div class="hx-lanes" role="group" aria-label="Minutes">%s</div>' % "".join('<button type="button" data-min="%d" aria-pressed="%s"><b>%d</b>%s</button>' % (m, "true" if m == 15 else "false", m, T(MIN)) for m in (15, 20, 30, 45, 60))
    b += '<div class="hx-opts"><div class="hx-kind" role="group" aria-label="Day">%s</div><label><input type="checkbox" id="hx-floor"><span>%s</span></label><label><input type="checkbox" id="hx-knee"><span>%s</span></label></div>' % (
        "".join('<button type="button" data-kind="%s" aria-pressed="false">%s</button>' % (d, T((KIND[d][0] + ": " + KINDX[d][0], KIND[d][1] + ": " + KINDX[d][1], KIND[d][2] + ": " + KINDX[d][2]))) for d in ("strong", "move")),
        T(("I cannot get down on the floor", "मैं ज़मीन पर नहीं बैठ सकता या सकती", "હું જમીન પર બેસી શકતો કે શકતી નથી")), T(("My knees are sore", "मेरे घुटने दुखते हैं", "મારા ઘૂંટણ દુખે છે")))
    b += '<div class="hx-go"><button type="button" class="hx-btn" id="hx-start">%s</button><p>%s</p></div></div></section>\n' % (T(("Start, and follow the figure", "शुरू करें, और आकृति के साथ करें", "શરૂ કરો, અને આકૃતિ સાથે કરો")), T(("40 seconds for each exercise, 10 seconds to change over. A beep and a voice tell you when.", "हर व्यायाम के 40 सेकंड, बदलने के 10 सेकंड। बीप और आवाज़ बताती है कि कब बदलना है।", "દરેક કસરતની 40 સેકન્ડ, બદલવાની 10 સેકન્ડ. બીપ અને અવાજ કહે છે કે ક્યારે બદલવું.")))
    b += '<section class="hx-gate" id="hx-gate"><div class="container"><h2>%s</h2><p>%s</p><div class="hx-ticks">%s</div><p class="hx-verdict" id="hx-verdict" role="status"></p><p class="hx-gb"><button type="button" class="hx-btn dark" id="hx-ok"><span data-s="none">%s</span><span data-s="some" hidden>%s</span></button> %s</p></div></section>\n' % (
        T(("Before the first time", "पहली बार से पहले", "પહેલી વખત પહેલાં")), T(("Tick anything that is true for you. If you tick one, ask your doctor before you start.", "जो आप पर लागू हो उस पर टिक करें। एक पर भी टिक हो तो शुरू करने से पहले डॉक्टर से पूछें।", "જે તમને લાગુ પડે તેના પર ટિક કરો. એક પર પણ ટિક હોય તો શરૂ કરતાં પહેલાં ડૉક્ટરને પૂછો.")),
        "".join('<label><input type="checkbox"><span>%s</span></label>' % T(x) for x in ASK), T(("None of these is true for me", "इनमें से कुछ भी मुझ पर लागू नहीं है", "આમાંથી કંઈ મને લાગુ પડતું નથી")), T(("My doctor has said I can exercise", "मेरे डॉक्टर ने व्यायाम की अनुमति दी है", "મારા ડૉક્ટરે કસરતની હા પાડી છે")), A("home-exercise-safety.html", ("Read more about safety", "सुरक्षा के बारे में और पढ़ें", "સલામતી વિશે વધુ વાંચો")))
    b += '<div class="container hx">\n<div class="hx-stop"><h2>%s</h2>%s<p>%s</p></div>\n' % (T(CALL), ul(STOP), T(("For dizziness, an uneven heartbeat, flashes in the eye or sharp pain, stop and see a doctor.", "चक्कर, अनियमित धड़कन, आँख में चमक या तेज़ दर्द हो तो रुकें और डॉक्टर को दिखाएँ।", "ચક્કર, અનિયમિત ધબકારા, આંખમાં ઝબકારા કે તીવ્ર દુખાવો થાય તો અટકો અને ડૉક્ટરને બતાવો.")))
    b += h2("lists", ("What is in your plan", "आपकी योजना में क्या है", "તમારી યોજનામાં શું છે")) + '<p>%s</p>\n<div id="hx-lists">%s</div>\n' % (T(("Tap a name to watch it first.", "पहले देखने के लिए नाम पर टैप करें।", "પહેલાં જોવા માટે નામ પર ટેપ કરો.")), planlists())
    b += h2("week", ("Your week", "आपका सप्ताह", "તમારું અઠવાડિયું")) + '<ol class="hx-week" id="hx-week">%s</ol>\n' % "".join('<li data-day="%d" class="%s"><b>%s</b><span>%s</span><small>%s</small><i aria-hidden="true"></i></li>' % (i, d, T(DAYS[i]), T(KIND[d]), T(KINDX[d])) for i, d in enumerate(("strong", "move", "strong", "move", "strong", "move", "easy")))
    b += '<p id="hx-count" class="hx-note"></p>\n' + P(("Strong days are never two in a row, so the muscles get a day to recover.", "ताक़त के दो दिन लगातार नहीं रखे गए हैं, ताकि मांसपेशियों को एक दिन आराम मिले।", "તાકાતના બે દિવસ લાગલગાટ નથી રાખ્યા, જેથી સ્નાયુઓને એક દિવસ આરામ મળે."))
    b += '<p>%s %s %s</p>\n' % (T(("For the easy day:", "हल्के दिन के लिए:", "હળવા દિવસ માટે:")), A("yoga-pranayam.html", ("Yoga and Pranayam, by age", "योग और प्राणायाम, उम्र के अनुसार", "યોગ અને પ્રાણાયામ, ઉંમર પ્રમાણે")) + ".", T(("A walk with the family is just as good.", "परिवार के साथ सैर भी उतनी ही अच्छी है।", "પરિવાર સાથે ચાલવું પણ એટલું જ સારું છે.")))
    b += h2("enough", ("How much is enough?", "कितना काफ़ी है?", "કેટલું પૂરતું છે?")) + P(("The World Health Organization asks adults for 150 to 300 minutes a week that make you breathe faster, such as brisk walking, and exercises for all the main muscles on 2 or more days a week. Every plan here covers the muscles. A brisk walk fills in the rest.", "विश्व स्वास्थ्य संगठन (WHO) की सलाह है कि वयस्क सप्ताह में 150 से 300 मिनट ऐसा काम करें जिससे साँस तेज़ हो, जैसे तेज़ चलना, और सप्ताह में 2 या ज़्यादा दिन सभी मुख्य मांसपेशियों का व्यायाम करें। यहाँ की हर योजना में मांसपेशियों का व्यायाम पूरा है। बाकी तेज़ चलने से पूरा होता है।", "વિશ્વ આરોગ્ય સંસ્થા (WHO)ની સલાહ છે કે પુખ્ત લોકો અઠવાડિયે 150થી 300 મિનિટ એવું કામ કરે જેનાથી શ્વાસ ઝડપી થાય, જેમ કે ઝડપથી ચાલવું, અને અઠવાડિયે 2 કે વધુ દિવસ બધા મુખ્ય સ્નાયુઓની કસરત કરે. અહીંની દરેક યોજનામાં સ્નાયુઓની કસરત પૂરી છે. બાકીનું ઝડપથી ચાલવાથી પૂરું થાય છે.")) + weektable()
    b += P(("Less than this still helps. Even one plan a week is better than none.", "इससे कम भी फ़ायदा करता है। सप्ताह में एक योजना भी, कुछ न करने से अच्छी है।", "આનાથી ઓછું પણ ફાયદો કરે છે. અઠવાડિયે એક યોજના પણ, કંઈ ન કરવા કરતાં સારી છે."))
    b += h2("build", ("Build up over 12 weeks", "12 सप्ताह में धीरे-धीरे बढ़ाएँ", "12 અઠવાડિયાંમાં ધીમે ધીમે વધારો")) + '<ol class="hx-steps">%s</ol>\n' % "".join('<li><b>%s</b><span>%s</span></li>' % (T(a), T(c)) for a, c in [
        (("Weeks 1 and 2", "सप्ताह 1 और 2", "અઠવાડિયાં 1 અને 2"), ("15 minutes, 3 or 4 days. Do every move the easier way.", "15 मिनट, 3 या 4 दिन। हर व्यायाम आसान तरीके से करें।", "15 મિનિટ, 3 કે 4 દિવસ. દરેક કસરત સહેલી રીતે કરો.")),
        (("Weeks 3 and 4", "सप्ताह 3 और 4", "અઠવાડિયાં 3 અને 4"), ("15 minutes, 5 or 6 days.", "15 मिनट, 5 या 6 दिन।", "15 મિનિટ, 5 કે 6 દિવસ.")),
        (("Weeks 5 to 8", "सप्ताह 5 से 8", "અઠવાડિયાં 5થી 8"), ("20 minutes, 6 days.", "20 मिनट, 6 दिन।", "20 મિનિટ, 6 દિવસ.")),
        (("Weeks 9 to 12", "सप्ताह 9 से 12", "અઠવાડિયાં 9થી 12"), ("30 minutes, 5 or 6 days. Try the harder way for moves that feel easy.", "30 मिनट, 5 या 6 दिन। जो आसान लगे, उसे कठिन तरीके से करके देखें।", "30 મિનિટ, 5 કે 6 દિવસ. જે સહેલું લાગે તે અઘરી રીતે કરી જુઓ.")),
        (("After that", "उसके बाद", "તે પછી"), ("30 minutes is a good place to stay. Choose 45 or 60 on days when you have the time and enjoy it.", "30 मिनट पर बने रहना अच्छा है। जिस दिन समय हो और मन करे, 45 या 60 चुनें।", "30 મિનિટ પર રહેવું સારું છે. જે દિવસે સમય હોય અને મન થાય ત્યારે 45 કે 60 પસંદ કરો."))])
    b += P(("If a step feels too hard, stay on it for another two weeks. After an illness or a long gap, go back to 15 minutes.", "कोई चरण बहुत कठिन लगे तो उसी पर दो सप्ताह और रहें। बीमारी या लंबे अंतर के बाद फिर 15 मिनट से शुरू करें।", "કોઈ પગલું બહુ અઘરું લાગે તો તેના પર બીજાં બે અઠવાડિયાં રહો. બીમારી કે લાંબા ગાળા પછી ફરી 15 મિનિટથી શરૂ કરો."))
    b += h2("hard", ("How hard should it feel?", "कितनी मेहनत लगनी चाहिए?", "કેટલી મહેનત લાગવી જોઈએ?")) + '<dl class="hx-talk"><div><dt>%s</dt><dd>%s</dd></div><div class="on"><dt>%s</dt><dd>%s</dd></div><div><dt>%s</dt><dd>%s</dd></div></dl>\n' % tuple(T(x) for x in (
        ("You can sing", "गा सकते हैं", "ગાઈ શકો"), ("Too easy for the main part. Move a little faster.", "मुख्य भाग के लिए बहुत आसान। थोड़ा तेज़ करें।", "મુખ્ય ભાગ માટે બહુ સહેલું. થોડું ઝડપથી કરો."), ("You can talk but not sing", "बात कर सकते हैं, गा नहीं सकते", "વાત કરી શકો, ગાઈ ન શકો"), ("Just right.", "बिल्कुल ठीक।", "બરાબર."), ("You can only say a few words", "कुछ शब्द ही बोल पाते हैं", "થોડા શબ્દો જ બોલી શકો"), ("Too hard while you are building up. Slow down.", "शुरुआत के लिए बहुत ज़्यादा। धीमे करें।", "શરૂઆત માટે બહુ વધારે. ધીમા પડો.")))
    b += h2("rules", ("Five habits that keep you safe", "सुरक्षित रखने वाली पाँच आदतें", "સલામત રાખતી પાંચ ટેવ")) + ul(RULES, "hx-rules")
    links = [("home-exercise-moves.html", ("Watch all 39 exercises", "सभी 39 व्यायाम देखें", "બધી 39 કસરત જુઓ")), ("gentle-exercises-older-people.html", ("Over 65 or unsteady? Gentle exercises on a chair", "65 से ऊपर या चलने में डगमगाहट? कुर्सी पर हल्के व्यायाम", "65થી ઉપર કે ચાલવામાં ડગમગો છો? ખુરશી પર હળવી કસરત")), ("yoga-pranayam.html", ("Yoga and Pranayam", "योग और प्राणायाम", "યોગ અને પ્રાણાયામ"))]
    b += h2("more", ("More on this website", "इस वेबसाइट पर और", "આ વેબસાઇટ પર વધુ")) + '<ul class="hx-links">%s</ul>\n' % "".join("<li>%s</li>" % A(*x) for x in links)
    return b + P(("This is general information for healthy adults. It does not treat any disease and does not replace your doctor's advice.", "यह स्वस्थ वयस्कों के लिए सामान्य जानकारी है। यह किसी बीमारी का इलाज नहीं है और डॉक्टर की सलाह की जगह नहीं लेती।", "આ સ્વસ્થ પુખ્ત લોકો માટે સામાન્ય માહિતી છે. તે કોઈ રોગની સારવાર નથી અને ડૉક્ટરની સલાહની જગ્યા લેતી નથી.")).replace("<p>", '<p class="hx-note">') + "</div>\n"
def p_moves():
    b = '<div class="container hx"><nav class="hx-jump" aria-label="Groups">%s</nav>\n' % "".join('<a href="#g-%s">%s</a>' % (g, T(t)) for g, t in GROUP)
    for g, t in GROUP: b += h2("g-" + g, t) + '<div class="hx-moves">%s</div>\n' % "".join(card(k) for k in ORDER if MOVES[k]["g"] == g)
    return b + '<p class="hx-end"><a class="hx-btn dark" href="home-exercise.html#plan">%s</a></p></div>\n' % T(("Choose a plan", "योजना चुनें", "યોજના પસંદ કરો"))
WA = "https://api.whatsapp.com/send?phone=917016912180&amp;text=Hello%2C%20I%20had%20an%20eye%20operation%20and%20want%20to%20know%20when%20I%20can%20exercise."
def p_safety():
    b = '<div class="container hx">\n<div class="hx-stop"><h2>%s</h2>%s</div>\n' % (T(CALL), ul(STOP))
    b += h2("stop", ("Stop and see a doctor for", "इनमें रुकें और डॉक्टर को दिखाएँ", "આમાં અટકો અને ડૉક્ટરને બતાવો")) + ul(STOP2)
    b += h2("ask", ("Ask your doctor before you start if you have", "शुरू करने से पहले डॉक्टर से पूछें, अगर", "શરૂ કરતાં પહેલાં ડૉક્ટરને પૂછો, જો")) + ul(ASK)
    b += P(("Healthy people of any age who have no symptoms can begin with the 15-minute plan without a check-up. Easy walking is safe for almost everyone.", "किसी भी उम्र के स्वस्थ लोग, जिन्हें कोई लक्षण नहीं है, बिना जाँच के 15 मिनट की योजना से शुरू कर सकते हैं। आराम से चलना लगभग सबके लिए सुरक्षित है।", "કોઈ પણ ઉંમરના સ્વસ્થ લોકો, જેમને કોઈ લક્ષણ નથી, તપાસ વગર 15 મિનિટની યોજનાથી શરૂ કરી શકે. આરામથી ચાલવું લગભગ બધા માટે સલામત છે."))
    b += h2("eyes", ("Your eyes and exercise", "आपकी आँखें और व्यायाम", "તમારી આંખો અને કસરત")) + dl(EYES) + '<p>%s <a href="%s" target="_blank" rel="noopener">%s</a></p>\n' % (T(("Your own surgeon's advice always comes first.", "आपके अपने सर्जन की सलाह हमेशा पहले मानें।", "તમારા પોતાના સર્જનની સલાહ હંમેશાં પહેલાં માનો.")), WA, T(("Operated at our clinic? Ask us on WhatsApp.", "हमारे क्लिनिक में ऑपरेशन हुआ है? WhatsApp पर पूछें।", "અમારા ક્લિનિકમાં ઓપરેશન થયું છે? WhatsApp પર પૂછો.")))
    b += h2("conditions", ("Other conditions", "दूसरी स्थितियाँ", "બીજી સ્થિતિઓ")) + dl(BODY)
    b += h2("rules", ("Five habits that keep you safe", "सुरक्षित रखने वाली पाँच आदतें", "સલામત રાખતી પાંચ ટેવ")) + ul(RULES, "hx-rules")
    b += '<details class="hx-src"><summary>%s</summary><ul lang="en">%s</ul></details>\n' % (T(("Guidance used for these pages", "इन पेजों के लिए इस्तेमाल किए गए दिशानिर्देश", "આ પેજ માટે વપરાયેલી માર્ગદર્શિકાઓ")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (html.escape(u), e(t)) for t, u in SOURCES))
    return b + '<p class="hx-end"><a class="hx-btn dark" href="home-exercise.html#plan">%s</a></p></div>\n' % T(("Choose a plan", "योजना चुनें", "યોજના પસંદ કરો"))

def page(slug, body):
    f = slug + ".html"; base = rd("child-eye-test-age-guide.html"); base = re.sub(r"<!-- (\w+:ptr) -->.*?<!-- /\1 -->\n?", "", base, flags=re.S)
    head = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown").replace("Hello%2C%20I%20would%20like%20to%20book%20an%20eye%20check-up%20for%20my%20child", "Hello%2C%20I%20would%20like%20to%20book%20an%20eye%20check-up")
    foot = base[base.index('<footer class="ftco-footer">'):].replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
    ti, de = TITLE[slug], DESC[slug]; assert len(ti) <= 62 and len(de) <= 165, (slug, len(ti), len(de))
    h = re.sub(r"<title>.*?</title>", "<title>%s</title>" % e(ti), head, count=1)
    for a, v in (('name="description"', de), ('property="og:description"', de), ('name="twitter:description"', de), ('property="og:title"', ti), ('name="twitter:title"', ti)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, html.escape(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/home-exercise-card.jpg").replace(URL + "child-eye-test-age-guide.html", URL + f)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261124c">'; assert c in h
    early = "<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n"
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/home-exercise.css?v=%s">\n    %s' % (VER, early))
    trail = [("index.html", ("Home", "मुखपृष्ठ", "મુખ્ય પેજ")), ("home-exercise.html", SECTION)] + ([(f, dict((a[0], a[1]) for a in NAV)[f])] if slug != "home-exercise" else [])
    ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n[0], "item": URL + ("" if u == "index.html" else u)} for i, (u, n) in enumerate(trail)]}
    wp = {"@context": "https://schema.org", "@type": "WebPage", "name": ti, "description": de, "url": URL + f, "inLanguage": list(L), "isAccessibleForFree": True, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in (ld, wp)) + "  " + h[z:]
    cr = " / ".join(['<a href="%s">%s</a>' % (u, T(n)) for u, n in trail[:-1]] + ["<span>%s</span>" % T(trail[-1][1])])
    fig = {"home-exercise": ("stepjack", "w", "stepjack", "m"), "home-exercise-moves": ("squat", "w", "lunge", "m"), "home-exercise-safety": ("breathe", "w", "breathe", "m")}[slug]
    cta = '<p><a class="hx-btn dark" href="#plan">%s</a></p>' % T(("Choose your minutes", "अपने मिनट चुनें", "તમારી મિનિટ પસંદ કરો")) if slug == "home-exercise" else ""
    hero = ('<section class="hx-hero"><div class="container"><div class="hx-ht"><p class="hx-cr">%s</p><h1>%s</h1><p class="hx-sub">%s</p>%s</div><div class="hx-duo" aria-hidden="true"><canvas data-hero="%s" data-who="%s"></canvas><canvas data-hero="%s" data-who="%s"></canvas></div></div></section>\n') % ((cr, T(HERO[slug][0]), T(HERO[slug][1]), cta) + fig)
    bar = '<div class="hx-bar"><div class="container"><nav aria-label="Home exercise">%s</nav><div class="hx-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div></div>\n' % "".join('<a href="%s"%s>%s</a>' % (u, ' aria-current="page"' if u == f else "", T(t)) for u, t in NAV)
    k = '<script src="js/site-extras.js'; assert k in foot
    js = "".join('<script src="js/%s.js?v=%s" defer></script>\n' % (x, VER) for x in ("home-exercise-figure", "home-exercise-body", "home-exercise-data", "home-exercise"))
    wr(f, h + bar + hero + '<main class="hx-main">\n' + body + "</main>\n" + foot.replace(k, js + k, 1))

data = {"moves": {k: {"g": MOVES[k]["g"], "n": MOVES[k]["name"], "s": [MOVES[k][x] for x in ("s1", "s2", "s3")], "e": MOVES[k]["easy"], "c": MOVES[k]["care"], "side": int(k in SIDES)} for k in ORDER}, "plans": {d: {m: sum(p, []) for m, p in PLANS[d].items()} for d in PLANS}, "swap": SWAP, "rest": REST, "kind": KIND, "kindx": KINDX}
wr("js/home-exercise-data.js", "/* Built by _dev/tools/build_exercise.py from _dev/work/exercise/moves.txt. Do not edit by hand. */\nwindow.HXD=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
for s, f in (("home-exercise", p_main), ("home-exercise-moves", p_moves), ("home-exercise-safety", p_safety)): page(s, f())
print("built 3 pages,", len(ORDER), "moves; heart minutes a week:", {m: brisk(m) for m in (15, 20, 30, 45, 60)})
# sitemap and search: own entries only, replaced each time
t = rd("sitemap.xml")
for s in TITLE:
    if "/%s.html<" % s not in t: t = t.replace("</urlset>", "  <url>\n    <loc>%s%s.html</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>" % (URL, s, DAY))
wr("sitemap.xml", t)
q = [x for x in json.loads(rd("site-search/search-index.json")) if x["url"][:-5] not in TITLE]
wr("site-search/search-index.json", json.dumps(q + [{"title": TITLE[s].replace(" | " + SAMPLE, ""), "url": s + ".html", "desc": DESC[s]} for s in TITLE], ensure_ascii=False, indent=1))
