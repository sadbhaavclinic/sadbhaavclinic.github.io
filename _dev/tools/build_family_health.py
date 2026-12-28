#!/usr/bin/env python3
"""Family Health Planner (clinic side): four pages in English, Hindi and Gujarati, and js/family-health-data.js.
Run from anywhere:  python3 -I _dev/tools/build_family_health.py <site>       (before build_explore.py; safe to run again)
Items (age, sex, interval, text): _dev/work/family-health/plan.txt.  Vaccine chart: chart.txt.  Page text, sources and conditions: here.
Header and footer come from child-eye-test-age-guide.html. js/family-health.js and css/family-health.css are edited by hand: bump VER after a change.
Never rename an item id or group that is already live: the dates people have saved go by it. It also adds a card on patientzone.html, and the
sitemap and search entries. The menu line and tile come from build_explore.py through _dev/work/explore/links/healthplanner.txt."""
import html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); W = "_dev/work/family-health/"
VER = "20261229"; DAY = "2026-12-29"; URL = "https://www.sadbhaavclinic.com/"
L = ("en", "hi", "gu")
e = lambda s: html.escape(s, False)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
def T(t, tag="span"):
    assert len(t) == 3, t
    return "".join('<%s class="l-%s" lang="%s">%s</%s>' % (tag, l, l, e(x), tag) for l, x in zip(L, t)) if len(set(t)) > 1 else e(t[0])
def tri(s):
    x = tuple(p.strip() for p in s.split("||")); assert len(x) == 3 and all(x), s
    return x
def ok(h):
    assert os.path.exists(os.path.join(SITE, h.split("#")[0].split("?")[0])) or h.split("#")[0] in PAGES, "no such page: " + h
    return h
def link(h, t, cls=""): return '<a href="%s"%s>%s</a>' % (ok(h), ' class="%s"' % cls if cls else "", T(t))

PLAN, VAC, CHK, REC = PAGES = ("family-health-planner.html", "family-health-vaccine-chart.html", "family-health-check-ups-by-age.html", "family-health-record.html")

# ---------- items ----------
CATS = {
 "vac": ("Vaccines", "टीके", "રસી"), "preg": ("Pregnancy", "गर्भावस्था", "ગર્ભાવસ્થા"), "child": ("Growth and development", "बढ़त और विकास", "વૃદ્ધિ અને વિકાસ"),
 "eye": ("Eyes", "आँखें", "આંખ"), "teeth": ("Teeth", "दाँत", "દાંત"), "heart": ("Blood pressure and heart", "ब्लड प्रेशर और दिल", "બ્લડ પ્રેશર અને હૃદય"),
 "sugar": ("Diabetes", "डायबिटीज़", "ડાયાબિટીસ"), "blood": ("Anaemia", "खून की कमी", "લોહીની ઊણપ"), "cancer": ("Finding cancer early", "कैंसर को जल्दी पहचानना", "કૅન્સરને વહેલું ઓળખવું"),
 "women": ("Before pregnancy", "गर्भावस्था से पहले", "ગર્ભાવસ્થા પહેલાં"), "bones": ("Bones", "हड्डियाँ", "હાડકાં"), "elder": ("After 60", "60 के बाद", "60 પછી")}
TICKS = (
 ("preg", ("Pregnant now", "अभी गर्भवती हैं", "હાલ ગર્ભવતી છે")),
 ("dm", ("Has diabetes", "डायबिटीज़ है", "ડાયાબિટીસ છે")),
 ("bp", ("Has high blood pressure", "हाई ब्लड प्रेशर है", "હાઈ બ્લડ પ્રેશર છે")),
 ("ill", ("Has heart, lung, liver or kidney disease, or weak immunity", "दिल, फेफड़े, लिवर या किडनी की बीमारी है, या रोग से लड़ने की शक्ति कमज़ोर है", "હૃદય, ફેફસાં, લિવર કે કિડનીની બીમારી છે, અથવા રોગપ્રતિકારક શક્તિ નબળી છે")),
 ("risk", ("Is overweight, or a parent, brother or sister has diabetes", "वज़न ज़्यादा है, या माता-पिता या भाई-बहन को डायबिटीज़ है", "વજન વધારે છે, અથવા માતા-પિતા કે ભાઈ-બહેનને ડાયાબિટીસ છે")),
 ("tob", ("Uses tobacco, gutka or mava, or smokes", "तंबाकू, गुटखा या मावा लेते हैं, या बीड़ी-सिगरेट पीते हैं", "તમાકુ, ગુટખા કે માવો લે છે, અથવા બીડી-સિગારેટ પીએ છે")),
 ("bc", ("Mother, sister or daughter had breast cancer", "माँ, बहन या बेटी को स्तन कैंसर हुआ है", "માતા, બહેન કે દીકરીને સ્તન કૅન્સર થયું છે")))
SRC = {
 "iap": ("Indian Academy of Pediatrics: recommended vaccines, 2025 (Indian Pediatrics, May 2026)", "https://www.indianpediatrics.net/may2026/311.pdf"),
 "uip": ("Government of India: National Immunisation Schedule, March 2026", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2241066&reg=3&lang=2"),
 "hpv": ("Ministry of Health: free HPV vaccination for girls aged 14, 2026", "https://www.mohfw-dohfw.gov.in/static/uploads/2026/05/d4a39dfeaa69d206a1a7216e7763afdb.pdf"),
 "cons": ("Indian Medical Association and Association of Physicians of India: Unified Consensus on Adult Immunization, 2026", "https://www.ima-india.org/ima/pdfdata/unified-consensus-on-adult-immunization-2026.pdf"),
 "ncd": ("Government of India: national programme for diabetes, blood pressure and common cancers, screening table", "https://nhm.gov.in/New-Update-2025-26/Whats-new/Training-Modules-NCDs.pdf"),
 "rssdi": ("Research Society for the Study of Diabetes in India: recommendations, 2026 (news report)", "https://thesouthfirst.com/bold/diabetes-body-recommends-screening-adults-above-30-shifts-away-from-one-size-fits-all-treatment/"),
 "icmrdm": ("Indian Council of Medical Research: type 2 diabetes, standard treatment workflow", "https://icmr.gov.in/icmrobject/uploads/STWs/1726567245_diabetes_mellitus_type_2.pdf"),
 "icmrbp": ("Indian Council of Medical Research: high blood pressure in adults, standard treatment workflow", "https://www.icmr.gov.in/icmrobject/uploads/STWs/1778941063_hypertensioninadults_final.pdf"),
 "igh": ("Follow-up of high blood pressure in Indian guidelines (journal review)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10943557/"),
 "csi": ("Cardiological Society of India: cholesterol guidelines, 2024", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11019331"),
 "icmranc": ("Indian Council of Medical Research: care in normal pregnancy, standard treatment workflow", "https://www.icmr.gov.in/icmrobject/uploads/STWs/1771568619_ante-natalmanagementofnormalpregnancy-7.pdf"),
 "amb": ("Government of India: Anaemia Mukt Bharat guidelines (haemoglobin tests, iron, deworming)", "https://www.nhm.gov.in/New-Update-2025-26/Nutrition/AMB-guidelines/AMB-Abhiyaan-Guidelines.pdf"),
 "fogsi": ("Federation of Obstetric and Gynaecological Societies of India: consensus on cervical cancer, 2025", "https://www.fogsi.org/wp-content/uploads/2025/10/Delphi-Consensus-on-Cervical-Cancer-Final.pdf"),
 "bis": ("Breast Imaging Society, India: best practice guidelines", "https://nams-annals.in/best-practice-guidelines-for-breast-imaging-breast-imaging-society-india-part-1/"),
 "ims": ("Indian Menopause Society: osteoporosis guidelines", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7688018"),
 "iscd": ("International Society for Clinical Densitometry: who needs a bone density test, 2023", "https://iscd.org/wp-content/uploads/2024/03/2023-ISCD-Adult-Positions.pdf"),
 "ger": ("Government of India: care of the elderly at Health and Wellness Centres", "https://www.nhsrcindia.org/sites/default/files/2021-06/Operational%20Guidelines%20for%20Elderly%20Care%20at%20HWC.pdf"),
 "ida": ("Indian Dental Association: regular dental visits", "https://www.ida.org.in/Public/Details/RegularDentalVisit"),
 "dent": ("Indian Pediatrics, 2024: tooth decay in children, first dental visit and toothpaste", "https://indianpediatrics.net/mar2024/281.pdf"),
 "hear": ("Indian Academy of Pediatrics: hearing tests for newborns", "https://indianpediatrics.net/aug2017/aug-647-651.htm"),
 "thy": ("Indian Society for Pediatric and Adolescent Endocrinology: thyroid test for newborns", "https://speciality.medicaldialogues.in/ispae-guidelines-for-newborn-screening-for-congenital-hypothyroidism-in-india"),
 "dev": ("Indian Academy of Pediatrics: development checks, 2022", "https://indianpediatrics.net/may2022/401.pdf"),
 "aap": ("Blood pressure in children: American Academy of Pediatrics advice, reviewed in Indian Pediatrics, 2019", "https://indianpediatrics.net/apr2019/apr-317-321.htm"),
 "aios": ("Eye checks: sources listed on our Family Eye Health page", "family-eye-health.html#guidelines")}
ITEMS = []
for b in re.split(r"\n(?=@)", re.sub(r"(?m)^#.*\n", "", rd(W + "plan.txt")).strip()):
    a, x, y = [s for s in b.split("\n") if s.strip()]
    f = [s.strip() for s in a[1:].split("|")]; assert len(f) == 10, a
    opt = dict(o.split("=") for o in f[8].split() if "=" in o)
    i = {"id": f[0], "c": f[1], "f": float(f[2]), "t": float(f[3]), "e": int(f[6]), "x": tri(x), "y": tri(y), "g": opt.get("g", f[0]).split(","), "src": f[9].split(), "fr": 1 if f[7] == "1" else "p" if f[7] else 0}
    if f[4] != "-": i["s"] = f[4]
    if f[5] != "-": i["n"] = f[5].split(",")
    if "hides" in opt: i["h"] = opt["hides"].split(",")
    if "nopreg" in f[8]: i["np"] = 1
    assert i["c"] in CATS and i["f"] < i["t"] and all(s in SRC for s in i["src"]) and all(n in dict(TICKS) for n in i.get("n", ())), f
    ITEMS.append(i)
ids = [i["id"] for i in ITEMS]; assert len(set(ids)) == len(ids) and all(h in ids for i in ITEMS for h in i.get("h", ()))
ORDER = ["preg", "vac", "child", "eye", "teeth", "blood", "heart", "sugar", "cancer", "women", "bones", "elder"]
ITEMS.sort(key=lambda i: ORDER.index(i["c"]))
GN = {"eye": ("Eye check", "आँखों की जाँच", "આંખની તપાસ"), "teeth": ("Dental check", "दाँतों की जाँच", "દાંતની તપાસ"), "flu": ("Flu vaccine", "फ्लू का टीका", "ફ્લૂની રસી"), "td": ("Tetanus booster (Td or Tdap)", "टिटनेस का बूस्टर (Td या Tdap)", "ધનુરનું બૂસ્ટર (Td અથવા Tdap)"),
 "hpv": ("HPV vaccine", "HPV टीका", "HPV રસી"), "pcv": ("Pneumonia vaccine", "निमोनिया का टीका", "ન્યુમોનિયાની રસી"), "bp": ("Blood pressure", "ब्लड प्रेशर", "બ્લડ પ્રેશર"), "hb": ("Haemoglobin test", "हीमोग्लोबिन की जाँच", "હીમોગ્લોબિનની તપાસ"),
 "sugar": ("Blood sugar test", "शुगर की जाँच", "શુગરની તપાસ"), "a1c": ("HbA1c", "HbA1c", "HbA1c"), "hepb": ("Hepatitis B vaccine", "हेपेटाइटिस B का टीका", "હિપેટાઇટિસ Bની રસી"), "chol": ("Cholesterol test", "कोलेस्ट्रॉल की जाँच", "કોલેસ્ટ્રૉલની તપાસ"),
 "mouth": ("Mouth check", "मुँह की जाँच", "મોંની તપાસ"), "tob": ("Mouth check", "मुँह की जाँच", "મોંની તપાસ"), "cerv": ("Cervical cancer test", "गर्भाशय के मुँह के कैंसर की जाँच", "ગર્ભાશયના મુખના કૅન્સરની તપાસ"), "brc": ("Breast check", "स्तन की जाँच", "સ્તનની તપાસ"), "mam": ("Mammogram", "मैमोग्राम", "મેમોગ્રામ")}
TX = {k: tri(v) for k, v in (x.split(" = ", 1) for x in """pick = Choose the age || उम्र चुनें || ઉંમર પસંદ કરો
newborn = Newborn || नवजात || નવજાત
wk1 = 1 week || 1 सप्ताह || 1 અઠવાડિયું
wk = {n} weeks || {n} सप्ताह || {n} અઠવાડિયાં
mo = {n} months || {n} महीने || {n} મહિના
yr = {n} years || {n} साल || {n} વર્ષ
day = Day || दिन || દિવસ
month = Month || महीना || મહિનો
year = Year || साल || વર્ષ
person = Family member || परिवार के सदस्य || પરિવારના સભ્ય
add = Add a person || किसी को जोड़ें || વ્યક્તિ ઉમેરો
ndue = {n} due || {n} बाकी || {n} બાકી
badDate = Please check the date. || कृपया तारीख जाँच लें। || કૃપા કરી તારીખ ચકાસો.
future = That date is in the future. || यह तारीख आगे की है। || આ તારીખ ભવિષ્યની છે.
before = That is before the date of birth. || यह जन्म से पहले की तारीख है। || આ જન્મ પહેલાંની તારીખ છે.
need = Please choose the age, and female or male. || कृपया उम्र, और महिला या पुरुष चुनें। || કૃપા કરી ઉંમર, અને સ્ત્રી કે પુરુષ પસંદ કરો.
nosave = This browser does not allow saving. Please print the list. || यह ब्राउज़र सेव नहीं करने देता। कृपया सूची प्रिंट कर लें। || આ બ્રાઉઝર સાચવવા દેતું નથી. કૃપા કરી યાદી પ્રિન્ટ કરી લો.
saved = Saved in your family list || परिवार की सूची में सेव हो गया || પરિવારની યાદીમાં સચવાઈ ગયું
marked = Marked: {x} || दर्ज हुआ: {x} || નોંધાયું: {x}
free = Free at government centres || सरकारी केंद्र पर मुफ़्त || સરકારી કેન્દ્રમાં મફત
part = Partly free at government centres || सरकारी केंद्र पर कुछ मुफ़्त || સરકારી કેન્દ્રમાં અમુક મફત
last = Last done: {m}. || पिछली बार: {m}। || છેલ્લે: {m}.
nextBy = Next: {m}. || अगली बार: {m}। || હવે પછી: {m}.
from = From {m} || {m} से || {m}થી
thisMonth = Later this month || इसी महीने || આ જ મહિને
did = Already done? || हो गया? || થઈ ગયું?
change = Change date || तारीख बदलें || તારીખ બદલો
ok = Save || सेव करें || સાચવો
undo = Clear || हटाएँ || કાઢો
whenDone = When was it done? || यह कब हुआ था? || આ ક્યારે થયું હતું?
dueNow = Due at this age || इस उम्र में कराना है || આ ઉંમરે કરાવવાનું
dueNote = If something here was done recently, press the button beside it. The list then shows the next date. || इनमें से कुछ हाल में हो चुका हो तो उसके पास का बटन दबाएँ। फिर अगली तारीख दिखेगी। || આમાંથી કંઈ હમણાં થઈ ગયું હોય તો તેની બાજુનું બટન દબાવો. પછી આગલી તારીખ દેખાશે.
early = Earlier vaccines to check on the card || पहले के टीके, कार्ड में जाँच लें || અગાઉની રસી, કાર્ડમાં ચકાસી લો
earlyNote = If one was missed, do not start again from the beginning. Take the card to the child's doctor, who can plan the missed doses. Some, such as rotavirus, cannot be given late. || कोई टीका छूट गया हो तो शुरू से दोबारा शुरू न करें। कार्ड लेकर बच्चे के डॉक्टर के पास जाएँ, वे छूटी खुराक की योजना बना देंगे। रोटावायरस जैसे कुछ टीके देर से नहीं लगते। || કોઈ રસી ચૂકી ગયા હો તો શરૂઆતથી ફરી શરૂ ન કરો. કાર્ડ લઈને બાળકના ડૉક્ટર પાસે જાઓ, તેઓ બાકી ડોઝ ગોઠવી આપશે. રોટાવાઇરસ જેવી અમુક રસી મોડી આપી શકાતી નથી.
coming = Coming next || आगे क्या आएगा || હવે પછી શું આવશે
doneH = Done || हो चुका || થઈ ગયું
allset = Nothing is due right now. || अभी कुछ बाकी नहीं है। || હમણાં કંઈ બાકી નથી.
care = With this health condition, some vaccines, tests and dates change. Show this list to your own doctor before you act on it. || इस स्थिति में कुछ टीके, जाँचें और तारीखें बदल जाती हैं। कुछ भी कराने से पहले यह सूची अपने डॉक्टर को दिखाएँ। || આ સ્થિતિમાં અમુક રસી, તપાસ અને તારીખો બદલાય છે. કંઈ પણ કરાવતાં પહેલાં આ યાદી તમારા ડૉક્ટરને બતાવો.
remove = Remove this person || इस व्यक्ति को हटाएँ || આ વ્યક્તિને કાઢો
sure = Press again to remove || हटाने के लिए फिर दबाएँ || કાઢવા માટે ફરી દબાવો
blank = Blank form || खाली फ़ॉर्म || ખાલી ફૉર્મ
recTitle = Health record || स्वास्थ्य रिकॉर्ड || આરોગ્ય રેકોર્ડ
name = Name || नाम || નામ
dob = Date of birth || जन्म तारीख || જન્મ તારીખ
about = About {m} || लगभग {m} || આશરે {m}
sex = Female or male || महिला या पुरुष || સ્ત્રી કે પુરુષ
female = Female || महिला || સ્ત્રી
male = Male || पुरुष || પુરુષ
blood = Blood group || ब्लड ग्रुप || બ્લડ ગ્રુપ
allergy = Allergies (medicines, food) || एलर्जी (दवा, खाना) || ઍલર્જી (દવા, ખોરાક)
illness = Long-term illnesses || लंबे समय की बीमारियाँ || લાંબા સમયની બીમારીઓ
medicine = Medicines and doses || दवाएँ और मात्रा || દવાઓ અને માત્રા
operation = Operations and hospital stays || ऑपरेशन और अस्पताल में भर्ती || ઑપરેશન અને હૉસ્પિટલમાં દાખલ
doctor = Family doctor and phone || फ़ैमिली डॉक्टर और फ़ोन || ફૅમિલી ડૉક્ટર અને ફોન
emergency = Call in an emergency || आपात स्थिति में किसे फ़ोन करें || ઇમરજન્સીમાં કોને ફોન કરવો
insurance = Health insurance or ABHA number || स्वास्थ्य बीमा या ABHA नंबर || આરોગ્ય વીમો અથવા ABHA નંબર
recDone = Vaccines and check-ups done || हो चुके टीके और जाँचें || થઈ ગયેલી રસી અને તપાસ
recDue = Due next (list of {m}) || आगे क्या कराना है ({m} की सूची) || હવે શું કરાવવાનું છે ({m}ની યાદી)
recNums = Readings || नाप || માપ
cWhat = What || क्या || શું
cWhen = When || कब || ક્યારે
cNote = Notes || टिप्पणी || નોંધ
cBy = By || कब तक || ક્યાં સુધીમાં
now = Now || अभी || હમણાં
cDate = Date || तारीख || તારીખ
cWt = Weight || वज़न || વજન
cBp = Blood pressure || ब्लड प्रेशर || બ્લડ પ્રેશર
cSugar = Sugar || शुगर || શુગર
cHb = Haemoglobin || हीमोग्लोबिन || હીમોગ્લોબિન
foot = Sadbhaav Eye & Dental Clinic, Motera, Ahmedabad. +91 70169 12180. Your own doctor's advice always comes first. Emergency: 112 or 108. || Sadbhaav Eye & Dental Clinic, मोटेरा, अहमदाबाद। +91 70169 12180। आपके डॉक्टर की सलाह हमेशा पहले। आपात स्थिति: 112 या 108। || Sadbhaav Eye & Dental Clinic, મોટેરા, અમદાવાદ. +91 70169 12180. તમારા ડૉક્ટરની સલાહ હંમેશાં પહેલી. ઇમરજન્સી: 112 અથવા 108.""".split("\n"))}
js = rd("js/family-health.js")
for k in set(re.findall(r"\bX\('(\w+)'\)", js)): assert k in TX, k
wr("js/family-health-data.js", "/* Built by _dev/tools/build_family_health.py from _dev/work/family-health/plan.txt. Do not edit here. */\nwindow.FHDATA=" +
   json.dumps({"cats": CATS, "gn": GN, "tx": TX, "items": [{k: v for k, v in i.items() if k not in ("src",) and v != 0 or k == "f"} for i in ITEMS]}, ensure_ascii=False, separators=(",", ":")).replace(".0,", ",") + ";\n")

# ---------- page parts ----------
NAMES = {PLAN: ("Family Health Planner", "परिवार की सेहत की योजना", "પરિવારના આરોગ્યનું આયોજન"), VAC: ("Vaccine Chart", "टीकों का चार्ट", "રસીનો ચાર્ટ"),
         CHK: ("Check-ups by Age", "उम्र के अनुसार जाँचें", "ઉંમર પ્રમાણે તપાસ"), REC: ("Family Health Record", "परिवार का स्वास्थ्य रिकॉर्ड", "પરિવારનો આરોગ્ય રેકોર્ડ")}
h2 = lambda i, t: '<h2 id="%s">%s</h2>\n' % (i, T(t))
def sources(keys):
    return '<details class="fh-src no-print"><summary>%s</summary><ul lang="en">%s</ul></details>\n' % (T(("Guidelines used on this page", "इस पेज के लिए इस्तेमाल किए दिशानिर्देश", "આ પેજ માટે વપરાયેલી માર્ગદર્શિકાઓ")),
        "".join('<li><a href="%s"%s>%s</a></li>' % (html.escape(SRC[k][1]), ' target="_blank" rel="noopener"' if SRC[k][1].startswith("http") else "", e(SRC[k][0])) for k in SRC if k in keys))
CHECKED = '<p class="fh-small">%s</p>\n' % T(("Schedules read in December 2026. Vaccine lists change, so ask your doctor for the current one. This page is general information and does not replace a doctor's advice.",
    "ये सूचियाँ दिसंबर 2026 में देखी गई हैं। टीकों की सूची बदलती रहती है, इसलिए डॉक्टर से आज की सूची पूछ लें। यह पेज सामान्य जानकारी है और डॉक्टर की सलाह की जगह नहीं लेता।",
    "આ યાદીઓ ડિસેમ્બર 2026માં જોઈ છે. રસીની યાદી બદલાતી રહે છે, એટલે ડૉક્ટર પાસેથી હાલની યાદી પૂછી લો. આ પેજ સામાન્ય માહિતી છે અને ડૉક્ટરની સલાહની જગ્યા લેતું નથી."))
def nav(cur):
    return '<nav class="fh-nav no-print" aria-label="Family Health Planner">%s</nav>\n' % "".join('<a href="%s"%s>%s</a>' % (p, ' aria-current="page"' if p == cur else "", T(NAMES[p])) for p in PAGES)
URGENT = [
 ("Chest pain or pressure, or sudden breathlessness", "सीने में दर्द या दबाव, या अचानक साँस फूलना", "છાતીમાં દુખાવો કે દબાણ, અથવા અચાનક શ્વાસ ચડવો"),
 ("Sudden weakness of the face, arm or leg, or trouble speaking", "चेहरे, हाथ या पैर में अचानक कमज़ोरी, या बोलने में दिक्कत", "ચહેરા, હાથ કે પગમાં અચાનક નબળાઈ, અથવા બોલવામાં તકલીફ"),
 ("Heavy bleeding, a fit, or a person who cannot be woken", "बहुत खून बहना, दौरा, या जगाने पर न जागना", "બહુ લોહી વહેવું, ખેંચ, અથવા જગાડવાથી ન જાગવું"),
 ("In pregnancy: bleeding, severe headache, blurred sight, or the baby moving less", "गर्भावस्था में: खून आना, तेज़ सिरदर्द, धुंधला दिखना, या बच्चे का कम हिलना", "ગર્ભાવસ્થામાં: લોહી પડવું, સખત માથાનો દુખાવો, ઝાંખું દેખાવું, અથવા બાળકનું હલનચલન ઘટવું")]
SOON = [
 ("A lump anywhere, or a change in the breast", "कहीं भी गाँठ, या स्तन में कोई बदलाव", "ક્યાંય પણ ગાંઠ, અથવા સ્તનમાં કોઈ ફેરફાર"),
 ("A mouth ulcer or patch that lasts more than 2 weeks", "मुँह का छाला या दाग जो 2 सप्ताह से ज़्यादा रहे", "મોંનું ચાંદું કે ડાઘ જે 2 અઠવાડિયાંથી વધારે રહે"),
 ("Bleeding after the periods have stopped, between periods or after sex", "माहवारी बंद होने के बाद, दो माहवारी के बीच या संबंध के बाद खून आना", "માસિક બંધ થયા પછી, બે માસિક વચ્ચે કે સંબંધ પછી લોહી પડવું"),
 ("Blood in the stool or urine", "मल या पेशाब में खून", "મળ કે પેશાબમાં લોહી"),
 ("Weight loss without trying, or a cough for more than 2 weeks", "बिना कोशिश वज़न घटना, या 2 सप्ताह से ज़्यादा खाँसी", "પ્રયત્ન વગર વજન ઘટવું, અથવા 2 અઠવાડિયાંથી વધારે ખાંસી"),
 ("Sadness or worry that does not lift. Tele-MANAS on 14416 is free, day and night", "उदासी या चिंता जो जा न रही हो। टेली-मानस 14416 मुफ़्त है, दिन-रात", "ઉદાસી કે ચિંતા જે જતી ન હોય. ટેલિ-માનસ 14416 મફત છે, દિવસ-રાત")]
ul = lambda x: "<ul>%s</ul>" % "".join("<li>%s</li>" % T(i) for i in x)
def signs():
    return ('<div class="fh-signs no-print"><div class="fh-red"><h2>%s</h2>%s<p class="fh-call"><a href="tel:112">112</a> <a href="tel:108">108</a> %s</p></div><div class="fh-soon"><h2>%s</h2>%s</div></div>\n') % (
        T(("Call 112 or 108 now", "अभी 112 या 108 पर फ़ोन करें", "હમણાં જ 112 કે 108 પર ફોન કરો")), ul(URGENT), link("home-first-aid.html", ("What to do until help comes", "मदद आने तक क्या करें", "મદદ આવે ત્યાં સુધી શું કરવું")),
        T(("See a doctor this week, not at the next check-up", "इसी सप्ताह डॉक्टर को दिखाएँ, अगली जाँच का इंतज़ार न करें", "આ જ અઠવાડિયે ડૉક્ટરને બતાવો, આગલી તપાસની રાહ ન જુઓ")), ul(SOON))
def planner():
    F = lambda k: T(k)
    return ('<div class="fh-tool">\n<div class="fh-people no-print" id="fh-people" role="group" aria-label="Family" hidden></div>\n<form id="fh-form" class="no-print" autocomplete="off" hidden>'
      '<div class="fh-row" id="fh-agebox"><label for="fh-age">%s</label><select id="fh-age"></select></div>'
      '<fieldset class="fh-row"><legend>%s</legend><div class="fh-seg"><label><input type="radio" name="fh-sex" value="f"><span>%s</span></label><label><input type="radio" name="fh-sex" value="m"><span>%s</span></label></div></fieldset>'
      '<details class="fh-more" id="fh-dob"><summary>%s</summary><fieldset class="fh-row"><legend>%s</legend><div class="fh-three"><select id="fh-d" aria-label="Day"></select><select id="fh-m" aria-label="Month"></select><select id="fh-y" aria-label="Year"></select></div></fieldset></details>'
      '<fieldset class="fh-ticks" id="fh-ticks"><legend>%s</legend>%s</fieldset>'
      '<div class="fh-row"><label for="fh-name">%s</label><input id="fh-name" type="text" maxlength="30"></div>'
      '<p class="fh-msg" id="fh-msg" role="alert"></p><button type="button" class="fh-btn" id="fh-save">%s</button><p class="fh-small">%s</p></form>\n'
      '<div class="fh-res"><p class="fh-hint" id="fh-hint">%s</p><div id="fh-out"></div><p class="fh-acts no-print" id="fh-acts" hidden><button type="button" class="fh-btn fh-ghost" id="fh-print">%s</button><a class="fh-btn fh-ghost" href="%s">%s</a><button type="button" class="fh-btn fh-quiet" id="fh-clear"></button></p><p class="fh-sr" id="fh-live" aria-live="polite"></p></div></div>\n<noscript><p>%s</p></noscript>\n') % (
      F(("Age", "उम्र", "ઉંમર")), F(("Female or male", "महिला या पुरुष", "સ્ત્રી કે પુરુષ")), F(TX["female"]), F(TX["male"]),
      F(("Or enter the date of birth, for exact dates", "या जन्म तारीख लिखें, सही तारीखों के लिए", "અથવા જન્મ તારીખ લખો, ચોક્કસ તારીખો માટે")), F(TX["dob"]),
      F(("Tick what applies", "जो लागू हो उस पर निशान लगाएँ", "જે લાગુ પડે તેના પર નિશાની કરો")), "".join('<label class="fh-tick"><input type="checkbox" value="%s" id="fh-t-%s"><span>%s</span></label>' % (k, k, T(t)) for k, t in TICKS),
      F(("Name (only if you want to save)", "नाम (सिर्फ़ सेव करना हो तो)", "નામ (સાચવવું હોય તો જ)")), F(("Save in my family list", "मेरे परिवार की सूची में सेव करें", "મારા પરિવારની યાદીમાં સાચવો")),
      F(("Saved only in this browser on this device. We cannot see it. It is lost if you clear the browser's data, so keep a printed copy.", "सिर्फ़ इसी फ़ोन या कंप्यूटर के इस ब्राउज़र में सेव होता है। हम इसे नहीं देख सकते। ब्राउज़र का डेटा मिटाने पर यह भी मिट जाता है, इसलिए छपी प्रति रखें।", "ફક્ત આ જ ફોન કે કમ્પ્યુટરના આ બ્રાઉઝરમાં સચવાય છે. અમે તે જોઈ શકતા નથી. બ્રાઉઝરનો ડેટા ભૂંસવાથી તે પણ જતું રહે છે, એટલે છાપેલી નકલ રાખો.")),
      F(("Choose an age, and female or male. The list appears here.", "उम्र, और महिला या पुरुष चुनें। सूची यहाँ दिखेगी।", "ઉંમર, અને સ્ત્રી કે પુરુષ પસંદ કરો. યાદી અહીં દેખાશે.")),
      F(("Print this list", "यह सूची प्रिंट करें", "આ યાદી પ્રિન્ટ કરો")), REC, F(("Open the health record", "स्वास्थ्य रिकॉर्ड खोलें", "આરોગ્ય રેકોર્ડ ખોલો")),
      T(("The planner needs JavaScript. The vaccine chart and the check-ups page work without it.", "इस योजना के लिए JavaScript चाहिए। टीकों का चार्ट और जाँचों का पेज उसके बिना भी चलते हैं।", "આ આયોજન માટે JavaScript જોઈએ. રસીનો ચાર્ટ અને તપાસનું પેજ તેના વગર પણ ચાલે છે.")))
def agelabel(i):
    f, t = i["f"], i["t"]
    def one(m, up=False):
        if m < 6 and m % 1 or m == 0: 
            w = round(m * 30.4375 / 7); return (0, "w", w)
        if m < 24 or m % 12 and m < 36: return (1, "m", int(m))
        return (2, "y", int(m // 12))
    U = {"w": ("weeks", "सप्ताह", "અઠવાડિયાં"), "m": ("months", "महीने", "મહિના"), "y": ("years", "साल", "વર્ષ")}
    a = one(f); t2 = -(-t // 1) if t < 9999 else None
    if t2 is None: return ("From %d years" % a[2], "%d साल से" % a[2], "%d વર્ષથી" % a[2])
    z = one(t2 if t >= 6 else t)
    if z[1] == "y" and t >= 6 and (t2 % 12 == 0): z = (2, "y", int(t2 // 12) - (1 if a[1] == "y" or t2 >= 216 else 0))
    if a[1] == "w" and a[2] == 0 : return ("Birth to %d %s" % (z[2], U[z[1]][0]), "जन्म से %d %s" % (z[2], U[z[1]][1]), "જન્મથી %d %s" % (z[2], U[z[1]][2]))
    if a[1] == z[1]:
        if a[2] == z[2]: return tuple("%d %s" % (a[2], u) for u in U[a[1]])
        return ("%d to %d %s" % (a[2], z[2], U[a[1]][0]), "%d से %d %s" % (a[2], z[2], U[a[1]][1]), "%dથી %d %s" % (a[2], z[2], U[a[1]][2]))
    return ("%d %s to %d %s" % (a[2], U[a[1]][0], z[2], U[z[1]][0]), "%d %s से %d %s" % (a[2], U[a[1]][1], z[2], U[z[1]][1]), "%d %sથી %d %s" % (a[2], U[a[1]][2], z[2], U[z[1]][2]))
CATLINK = {"blood": ("understand-your-reports.html", ("What the numbers in a blood report mean", "खून की रिपोर्ट के आँकड़ों का मतलब", "લોહીના રિપોર્ટના આંકડાનો અર્થ")), "eye": ("family-eye-health.html", ("More on eye checks at every age", "हर उम्र की आँखों की जाँच के बारे में और", "દરેક ઉંમરે આંખની તપાસ વિશે વધુ")), "sugar": ("kitchen-diabetes-food.html", ("Everyday food for diabetes", "डायबिटीज़ में रोज़ का खाना", "ડાયાબિટીસમાં રોજનું જમવાનું")),
 "heart": ("kitchen-blood-pressure-low-salt.html", ("Less salt for blood pressure", "ब्लड प्रेशर के लिए कम नमक", "બ્લડ પ્રેશર માટે ઓછું મીઠું")), "elder": ("elders-corner.html", ("Elders' Corner: hearing, memory, falls and medicines", "बुज़ुर्गों का कॉर्नर: सुनना, याददाश्त, गिरना और दवाएँ", "વડીલોનો કોર્નર: સાંભળવું, યાદશક્તિ, પડી જવું અને દવાઓ")),
 "bones": ("home-exercise.html", ("Exercise at home for strong bones", "मज़बूत हड्डियों के लिए घर पर व्यायाम", "મજબૂત હાડકાં માટે ઘરે કસરત"))}
def checks():
    o = ""
    for c in ("eye", "teeth", "child", "blood", "heart", "sugar", "cancer", "bones", "elder", "women", "preg"):
        o += h2(c, CATS[c]) + '<dl class="fh-tab">'
        for i in ITEMS:
            if i["c"] != c: continue
            who = agelabel(i) if c != "preg" else ("In pregnancy", "गर्भावस्था में", "ગર્ભાવસ્થામાં")
            if i.get("s") and c not in ("preg", "women"): who = tuple("%s, %s" % (w, x) for w, x in zip(who, (("women", "महिलाएँ", "સ્ત્રીઓ") if i["s"] == "f" else ("men", "पुरुष", "પુરુષો"))))
            fr = '<span class="fh-free">%s</span>' % T(TX["free" if i["fr"] == 1 else "part"]) if i["fr"] else ""
            nt = {"dm": ("with diabetes", "डायबिटीज़ हो तो", "ડાયાબિટીસ હોય તો"), "bp": ("with high blood pressure", "हाई ब्लड प्रेशर हो तो", "હાઈ બ્લડ પ્રેશર હોય તો"), "risk": ("if at higher risk", "खतरा ज़्यादा हो तो", "જોખમ વધારે હોય તો"), "tob": ("if you use tobacco", "तंबाकू लेते हों तो", "તમાકુ લેતા હો તો"), "bc": ("if a close relative had it", "नज़दीकी रिश्तेदार को हुआ हो तो", "નજીકના સગાને થયું હોય તો")}
            if i.get("n") and i["n"][0] in nt: who = tuple("%s, %s" % (w, x) for w, x in zip(who, nt[i["n"][0]]))
            o += '<div id="i-%s"><dt>%s</dt><dd><strong>%s</strong>%s<p>%s</p></dd></div>' % (i["id"], T(who), T(i["x"]), fr, T(i["y"]))
        o += "</dl>\n"
        if c in CATLINK: o += '<p class="fh-link no-print">%s</p>\n' % link(*CATLINK[c])
    return o
def chart():
    rows = {"C": [], "A": [], "P": []}
    for l in rd(W + "chart.txt").split("\n"):
        if l[:2] in ("C ", "A ", "P "): rows[l[0]].append([tri(x) for x in l[2:].split(" :: ")])
    def tab(k, head):
        assert all(len(r) == len(head) for r in rows[k]), k
        return '<table class="fh-chart"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>\n' % ("".join('<th scope="col">%s</th>' % T(x) for x in head),
            "".join('<tr><th scope="row">%s</th>%s</tr>' % (T(r[0]), "".join('<td>%s%s</td>' % ('<b class="fh-lab">%s</b>' % T(head[n + 1]) if len(head) > 2 else "", T(x)) for n, x in enumerate(r[1:]))) for r in rows[k]))
    A = ("Age", "उम्र", "ઉંમર"); S = ("Paediatricians advise", "बाल रोग विशेषज्ञों की सलाह", "બાળરોગ નિષ્ણાતોની સલાહ"); G = ("Free at government centres", "सरकारी केंद्र पर मुफ़्त", "સરકારી કેન્દ્રમાં મફત")
    return (h2("children", ("Children, birth to 18 years", "बच्चे, जन्म से 18 साल", "બાળકો, જન્મથી 18 વર્ષ")) + "<p>%s</p>\n" % T(("The free government vaccines protect against the most dangerous diseases. Paediatricians advise a few more, which are paid. Follow one list with your doctor, and do not mix two on your own.",
              "सरकार के मुफ़्त टीके सबसे खतरनाक बीमारियों से बचाते हैं। बाल रोग विशेषज्ञ कुछ और टीकों की सलाह देते हैं, जिनके पैसे लगते हैं। डॉक्टर के साथ एक ही सूची चुनें, अपने आप दोनों को न मिलाएँ।",
              "સરકારની મફત રસી સૌથી જોખમી રોગો સામે રક્ષણ આપે છે. બાળરોગ નિષ્ણાતો થોડી વધુ રસીની સલાહ આપે છે, જેના પૈસા લાગે છે. ડૉક્ટર સાથે એક જ યાદી પસંદ કરો, જાતે બંનેને ભેગી ન કરો.")) + tab("C", (A, S, G))
        + '<div class="fh-tip"><h3>%s</h3>%s</div>\n' % (T(("On vaccine day", "टीके के दिन", "રસીના દિવસે")), ul([
            ("A mild cold or a slight fever is not a reason to skip a vaccine. With a high fever, ask the doctor first.", "हल्का ज़ुकाम या हल्का बुखार टीका टालने का कारण नहीं है। तेज़ बुखार हो तो पहले डॉक्टर से पूछें।", "હળવી શરદી કે હળવો તાવ રસી ટાળવાનું કારણ નથી. વધારે તાવ હોય તો પહેલાં ડૉક્ટરને પૂછો."),
            ("Stay at the clinic for 15 to 20 minutes afterwards.", "टीके के बाद 15 से 20 मिनट क्लिनिक में रुकें।", "રસી પછી 15થી 20 મિનિટ ક્લિનિકમાં રોકાઓ."),
            ("Tell the doctor about any earlier serious reaction, weak immunity or long-term steroid use.", "पहले कभी गंभीर रिएक्शन हुआ हो, रोग से लड़ने की शक्ति कमज़ोर हो या लंबे समय से स्टेरॉयड ले रहे हों, तो डॉक्टर को बताएँ।", "પહેલાં ગંભીર રિએક્શન થયું હોય, રોગપ્રતિકારક શક્તિ નબળી હોય કે લાંબા સમયથી સ્ટેરૉઇડ લેતા હો, તો ડૉક્ટરને જણાવો.")]))
        + h2("adults", ("Adults", "वयस्क", "પુખ્ત")) + "<p>%s</p>\n" % T(("These come from the 2026 advice of Indian doctors' associations. They are mostly paid, so ask the price before you decide.", "ये भारतीय डॉक्टरों के संगठनों की 2026 की सलाह पर आधारित हैं। इनमें से ज़्यादातर के पैसे लगते हैं, इसलिए तय करने से पहले कीमत पूछ लें।", "આ ભારતીય ડૉક્ટરોનાં સંગઠનોની 2026ની સલાહ પર આધારિત છે. આમાંથી મોટા ભાગની રસીના પૈસા લાગે છે, એટલે નક્કી કરતાં પહેલાં કિંમત પૂછી લો."))
        + tab("A", (("When", "कब", "ક્યારે"), ("Vaccine", "टीका", "રસી"))) + h2("pregnancy", ("In pregnancy", "गर्भावस्था में", "ગર્ભાવસ્થામાં")) + tab("P", (("Vaccine", "टीका", "રસી"), ("When", "कब", "ક્યારે"))))

# ---------- pages ----------
P = {
 PLAN: dict(title="Family Health Planner: Check-ups and Vaccines Due by Age", desc="Pick a person's age and see which check-ups and vaccines are due: eyes, teeth, sugar, blood pressure and more. English, Hindi and Gujarati.",
   sub=("Which check-ups and vaccines are due, for every person at home", "घर के हर व्यक्ति के लिए कौन-सी जाँच और टीका कब", "ઘરની દરેક વ્યક્તિ માટે કઈ તપાસ અને રસી ક્યારે"),
   btn=("#plan", ("Pick an age", "उम्र चुनें", "ઉંમર પસંદ કરો"))),
 VAC: dict(title="Vaccine Chart India: Babies, Children, Adults, Pregnancy", desc="Vaccines by age in India, with what is free at government centres and what paediatricians add. English, Hindi and Gujarati, ready to print.",
   sub=("From birth to old age, with what is free", "जन्म से बुढ़ापे तक, और क्या मुफ़्त है", "જન્મથી ઘડપણ સુધી, અને શું મફત છે"), btn=("#adults", ("Vaccines for adults", "वयस्कों के टीके", "પુખ્તોની રસી"))),
 CHK: dict(title="Health Check-ups by Age for Indian Families", desc="Which health check-ups are needed at each age and how often: eyes, teeth, blood pressure, sugar, anaemia, cancer, bones. English, Hindi, Gujarati.",
   sub=("What to check, at what age, and how often", "क्या जाँचना है, किस उम्र में, और कितनी बार", "શું તપાસવું, કઈ ઉંમરે, અને કેટલી વાર"), btn=(PLAN, ("Make a list for one person", "एक व्यक्ति की सूची बनाएँ", "એક વ્યક્તિની યાદી બનાવો"))),
 REC: dict(title="Family Health Record to Print, One Sheet for Each Person", desc="A printable health record for each family member: blood group, allergies, medicines, vaccines, check-ups and readings. English, Hindi, Gujarati.",
   sub=("One sheet for each person, to keep in the file and take to the doctor", "हर व्यक्ति का एक पन्ना, फ़ाइल में रखने और डॉक्टर को दिखाने के लिए", "દરેક વ્યક્તિનું એક પાનું, ફાઇલમાં રાખવા અને ડૉક્ટરને બતાવવા"), btn=("#record", ("Open the record", "रिकॉर्ड खोलें", "રેકોર્ડ ખોલો")))}
printbtn = '<p class="no-print"><button type="button" class="fh-btn fh-ghost" data-print>%s</button></p>\n' % T(("Print this page", "यह पेज प्रिंट करें", "આ પેજ પ્રિન્ટ કરો"))
allsrc = {s for i in ITEMS for s in i["src"]}
def body(s):
    if s == PLAN:
        return ('<p class="fh-lead">%s</p>\n' % T(("Many illnesses give no early sign. This planner shows what each person needs now and what comes next, from a newborn to a grandparent.",
                 "कई बीमारियाँ शुरू में कोई संकेत नहीं देतीं। यह योजना दिखाती है कि नवजात से लेकर दादा-दादी तक, किसे अभी क्या चाहिए और आगे क्या आएगा।", "ઘણી બીમારીઓ શરૂઆતમાં કોઈ નિશાની આપતી નથી. આ આયોજન બતાવે છે કે નવજાતથી દાદા-દાદી સુધી, કોને હમણાં શું જોઈએ અને હવે પછી શું આવશે."))
            + '<div id="plan" class="fh-anchor"></div>' + planner() + signs()
            + '<div class="no-print">' + h2("more", ("Keep it going", "इसे जारी रखें", "તેને ચાલુ રાખો")) + '<ul class="fh-links">%s</ul></div>\n' % "".join("<li>%s</li>" % link(a, t) for a, t in (
                (VAC, ("See the full vaccine chart", "टीकों का पूरा चार्ट देखें", "રસીનો આખો ચાર્ટ જુઓ")), (CHK, ("Read about each check-up", "हर जाँच के बारे में पढ़ें", "દરેક તપાસ વિશે વાંચો")), (REC, ("Print a health record for each person", "हर व्यक्ति का स्वास्थ्य रिकॉर्ड प्रिंट करें", "દરેક વ્યક્તિનો આરોગ્ય રેકોર્ડ પ્રિન્ટ કરો")),
                ("family-eye-health.html", ("Family Eye Health, with its own eye check plan", "परिवार की आँखों की सेहत, आँखों की जाँच की अलग योजना के साथ", "પરિવારની આંખોની સંભાળ, આંખની તપાસના અલગ આયોજન સાથે"))))
            + sources(allsrc))
    if s == VAC: return chart() + printbtn + sources(("iap", "uip", "hpv", "cons", "icmranc"))
    if s == CHK:
        return ('<p class="fh-lead">%s</p>\n' % T(("These are for people who feel well. If something is wrong, see a doctor now and do not wait for a check-up date.", "ये जाँचें उनके लिए हैं जो ठीक महसूस करते हैं। कोई तकलीफ़ हो तो अभी डॉक्टर को दिखाएँ, जाँच की तारीख का इंतज़ार न करें।", "આ તપાસ એવા લોકો માટે છે જેમને સારું લાગે છે. કોઈ તકલીફ હોય તો હમણાં જ ડૉક્ટરને બતાવો, તપાસની તારીખની રાહ ન જુઓ."))
            + '<nav class="fh-jump no-print">%s</nav>\n' % "".join('<a href="#%s">%s</a>' % (c, T(CATS[c])) for c in ("eye", "teeth", "child", "blood", "heart", "sugar", "cancer", "bones", "elder", "women", "preg"))
            + checks() + printbtn + signs() + sources(allsrc - {"iap", "hpv"}))
    return ('<p class="fh-lead no-print">%s</p>\n' % T(("Choose a person you saved in the planner, or print a blank form and fill it in by hand. What you type is saved only in this browser.", "योजना में सेव किया व्यक्ति चुनें, या खाली फ़ॉर्म प्रिंट करके हाथ से भरें। आप जो लिखते हैं वह सिर्फ़ इसी ब्राउज़र में सेव होता है।", "આયોજનમાં સાચવેલી વ્યક્તિ પસંદ કરો, અથવા ખાલી ફૉર્મ પ્રિન્ટ કરીને હાથે ભરો. તમે જે લખો તે ફક્ત આ જ બ્રાઉઝરમાં સચવાય છે."))
        + '<div class="fh-pickrow no-print" id="record"><label for="fh-rp">%s</label><select id="fh-rp"></select><button type="button" class="fh-btn" id="fh-rprint">%s</button><a class="fh-btn fh-ghost" href="%s#plan">%s</a></div>\n<div class="fh-sheet" id="fh-sheet"></div>\n' % (
            T(("Whose record?", "किसका रिकॉर्ड?", "કોનો રેકોર્ડ?")), T(("Print", "प्रिंट करें", "પ્રિન્ટ કરો")), PLAN, T(TX["add"]))
        + '<div class="no-print">' + h2("use", ("How to use it", "इसका उपयोग कैसे करें", "તેનો ઉપયોગ કેવી રીતે કરવો")) + ul([
            ("Keep one sheet for each person in a file with old reports and prescriptions.", "हर व्यक्ति का एक पन्ना पुरानी रिपोर्ट और पर्चियों के साथ फ़ाइल में रखें।", "દરેક વ્યક્તિનું એક પાનું જૂના રિપોર્ટ અને પ્રિસ્ક્રિપ્શન સાથે ફાઇલમાં રાખો."),
            ("Write down allergies and medicines first. In an emergency these matter most.", "सबसे पहले एलर्जी और दवाएँ लिखें। आपात स्थिति में यही सबसे ज़रूरी हैं।", "સૌથી પહેલાં ઍલર્જી અને દવાઓ લખો. ઇમરજન્સીમાં આ જ સૌથી જરૂરી છે."),
            ("Take the sheet to every doctor's visit and write the new readings on it.", "हर बार डॉक्टर के पास यह पन्ना ले जाएँ और नए नाप लिख लें।", "દર વખતે ડૉક્ટર પાસે આ પાનું લઈ જાઓ અને નવાં માપ લખી લો."),
            ("Do not send a photo of it to strangers, because it holds private details.", "इसकी फ़ोटो अनजान लोगों को न भेजें, इसमें निजी जानकारी है।", "તેનો ફોટો અજાણ્યા લોકોને ન મોકલો, તેમાં ખાનગી માહિતી છે.")]) + "</div>\n")
WA = "https://api.whatsapp.com/send?phone=917016912180&amp;text=Hello%2C%20I%20would%20like%20to%20book%20a%20check-up%20for%20my%20family."
def page(s):
    p = P[s]; base = rd("child-eye-test-age-guide.html"); title, desc = p["title"] + " | Sadbhaav" if len(p["title"]) < 52 else p["title"], p["desc"]
    assert len(desc) <= 165 and len(title) <= 62, (s, len(desc), len(title))
    h = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown").replace("an%20eye%20check-up%20for%20my%20child", "a%20check-up%20for%20my%20family")
    foot = base[base.index('<footer class="ftco-footer">'):].replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
    h = re.sub(r"<title>.*?</title>", "<title>%s</title>" % e(title), h, count=1)
    for a, v in (('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc), ('property="og:title"', title), ('name="twitter:title"', title)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, html.escape(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/family-health-planner-card.jpg").replace(URL + "child-eye-test-age-guide.html", URL + s)
    c = re.search(r'<link rel="stylesheet" href="css/clinic-refresh\.css\?v=\d+">', h).group(0)
    early = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
             "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/family-health.css?v=%s">\n    %s' % (VER, early))
    trail = [("index.html", ("Home", "मुखपृष्ठ", "મુખ્ય પેજ")), ("patientzone.html", ("Patients' Zone", "मरीज़ों के लिए", "દર્દીઓ માટે"))] + ([(PLAN, NAMES[PLAN])] if s != PLAN else []) + [(s, NAMES[s])]
    ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n[0], "item": URL + ("" if u == "index.html" else u)} for i, (u, n) in enumerate(trail)]}
    wp = {"@context": "https://schema.org", "@type": "MedicalWebPage", "name": title, "description": desc, "url": URL + s, "inLanguage": list(L), "isAccessibleForFree": True, "audience": {"@type": "PeopleAudience", "audienceType": "Patients and families"}, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in (ld, wp)) + "  " + h[z:]
    assert '"MedicalWebPage"' in h and h.count('"BreadcrumbList"') == 1
    cr = "".join('<span class="mr-2"><a href="%s">%s <i class="fa fa-chevron-right"></i></a></span> ' % (u, T(n)) for u, n in trail[:-1]) + "<span>%s</span>" % T(NAMES[s])
    hero = ('<section class="fh-hero"><div class="container"><p class="breadcrumbs mb-0 no-print">%s</p><div class="fh-heroin"><div><h1>%s</h1><p class="fh-sub">%s</p><p class="no-print"><a class="fh-btn" href="%s">%s</a></p></div>'
            '<img class="no-print" src="images/family-health-line.svg?v=%s" width="640" height="250" alt=""></div></div></section>\n') % (cr, T(NAMES[s]), T(p["sub"]), p["btn"][0], T(p["btn"][1]), VER)
    bar = ('<div class="fh-bar no-print">%s<div class="fh-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div>\n') % nav(s)
    con = '<div class="intl-contact no-print"><h3>%s</h3><p>%s</p><div class="intl-btns"><a class="intl-btn intl-wa" href="%s" target="_blank" rel="noopener"><span class="fa fa-whatsapp"></span> WhatsApp</a><a class="intl-btn intl-mail" href="tel:+917016912180"><span class="fa fa-phone"></span> +91 70169 12180</a></div></div>\n' % (
        T(("Eye and dental checks for the family", "परिवार की आँखों और दाँतों की जाँच", "પરિવારની આંખ અને દાંતની તપાસ")), T(("Our clinic does the eye and dental checks on this list. For the others, see your family doctor or the nearest Ayushman Arogya Mandir. Monday to Saturday, 10 am to 1 pm and 5 pm to 8 pm.",
          "इस सूची में से आँखों और दाँतों की जाँच हमारे क्लिनिक में होती है। बाकी के लिए अपने फ़ैमिली डॉक्टर या नज़दीकी आयुष्मान आरोग्य मंदिर जाएँ। सोमवार से शनिवार, सुबह 10 से 1 और शाम 5 से 8 बजे।", "આ યાદીમાંથી આંખ અને દાંતની તપાસ અમારા ક્લિનિકમાં થાય છે. બાકીની તપાસ માટે તમારા ફૅમિલી ડૉક્ટર કે નજીકના આયુષ્માન આરોગ્ય મંદિરમાં જાઓ. સોમવારથી શનિવાર, સવારે 10થી 1 અને સાંજે 5થી 8.")), WA)
    k = '<script src="js/site-extras.js'; assert foot.count(k) == 1
    wr(s, h + hero + '<section class="intl-page fh-page">\n<div class="container fh">\n' + bar + body(s) + con + CHECKED + "</div>\n</section>\n" + foot.replace(k, '<script src="js/family-health-data.js?v=%s" defer></script>\n<script src="js/family-health.js?v=%s" defer></script>\n' % (VER, VER) + k))
for s in PAGES: page(s)

# ---------- shared files: Patients' Zone card, sitemap, search ----------
t = rd("patientzone.html"); k = '<a class="intl-card" href="family-eye-health.html">'
if PLAN not in t:
    assert t.count(k) == 1
    wr("patientzone.html", t.replace(k, '<a class="intl-card" href="%s"><strong>Family Health Planner</strong><span>Which check-ups and vaccines are due at each age, with a health record to print, in English, Hindi and Gujarati</span></a>\n          ' % PLAN + k))
t = rd("sitemap.xml")
for s in PAGES:
    if URL + s + "<" not in t: t = t.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>" % (URL, s, DAY))
wr("sitemap.xml", t)
ix = [x for x in json.loads(rd("site-search/search-index.json")) if x["url"] not in PAGES] + [{"title": P[s]["title"], "url": s, "desc": P[s]["desc"]} for s in PAGES]
wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("built", len(PAGES), "pages,", len(ITEMS), "items")
