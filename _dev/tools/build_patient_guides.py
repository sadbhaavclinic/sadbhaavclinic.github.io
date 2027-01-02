#!/usr/bin/env python3
"""Links from the clinic pages to the patient guides that live in the RPC Rounds blog (owner, 1 Jan 2027).
Usage: python3 -I _dev/tools/build_patient_guides.py <site folder>     Safe to run again. Run after build_menu_home.py.
G = the guides (written for patients). PAGES = which guides each clinic page shows, and in which language. Full list on patientzone.html and eyeinformation.html.
The "Common symptoms" group is made of leaflets on the clinic side.
Pages written for doctors, even if labelled "Patients and families" too, are left out on purpose: see queue item 249. The home page is never touched."""
import os, re, sys
S = sys.argv[1]; HUB = "eye-health-guides-for-patients.html"
rd = lambda f: open(os.path.join(S, f), encoding="utf-8", newline="").read()
# key: file, title, one line, {language: (file, title)}
G = {
 "check": ("eye-symptom-checker", "Eye symptom checker", "Emergency, this week or routine?", {"gu": ("eye-symptom-checker-gujarati", "આંખના લક્ષણો તપાસો: ક્યારે ડૉક્ટરને બતાવવું?"), "hi": ("eye-symptom-checker-hindi", "आँखों के लक्षण जाँचें: डॉक्टर को कब दिखाएँ?")}),
 "often": ("how-often-eye-check-adults", "How often to have an eye check", "By age, diabetes and glaucoma risk", {}),
 "ask": ("questions-before-eye-surgery", "Questions to ask before eye surgery", "A checklist for cataract and LASIK", {}),
 "parent": ("caring-for-parent-after-eye-surgery", "Caring for a parent after eye surgery", "Drops, do and don't, warning signs", {"gu": ("caring-for-parent-after-eye-surgery-gujarati", "ઓપરેશન પછી માતા-પિતાની સંભાળ"), "hi": ("caring-for-parent-after-eye-surgery-hindi", "ऑपरेशन के बाद माता-पिता की देखभाल")}),
 "diab": ("diabetes-eye-action-plan", "Diabetes and your eyes", "A one-page action plan", {"gu": ("diabetes-eye-action-plan-gujarati", "ડાયાબિટીસ અને આંખો: એક પાનાનો પ્લાન"), "hi": ("diabetes-eye-action-plan-hindi", "डायबिटीज़ और आँखें: एक पन्ने का प्लान")}),
 "meds": ("medicines-that-affect-eyes", "Medicines that can affect your eyes", "What to tell your eye doctor", {}),
 "preg": ("pregnancy-and-your-eyes", "Pregnancy and your eyes", "Normal changes, drops and warning signs", {}),
 "travel": ("eye-care-while-travelling", "Eye care while travelling", "Drops, time zones, contact lenses", {}),
 "fly": ("eyes-flying-diving-high-altitude", "Flying, diving and mountains", "With an eye condition or after eye surgery", {}),
 "one": ("living-with-one-eye", "Living with vision in one eye", "Driving, work, sport, protecting the good eye", {}),
 "art": ("artificial-eye-care-patients", "Caring for an artificial eye", "Cleaning, removal and problems", {}),
 "age": ("eyes-and-ageing-whats-normal", "Eyes and ageing", "What is normal, what is not, safety at home", {}),
 "kids": ("screens-children-family-plan", "Screens, children and eyes", "A family plan by age, with a printable agreement", {}),
 "red": ("red-light-therapy-myopia-children", "Red light therapy for children's myopia", "What the evidence and safety reports show", {"gu": ("red-light-therapy-myopia-gujarati", "માયોપિયા માટે રેડ લાઇટ થેરાપી: કેટલી સલામત?"), "hi": ("red-light-therapy-myopia-hindi", "मायोपिया के लिए रेड लाइट थेरेपी: कितनी सुरक्षित?")}),
 "game": ("eye-care-for-gamers-esports-digital-eye-strain", "Screens, gaming and eye strain", "Dry eye, blue light myths, screen set-up", {"gu": ("screens-gaming-eyes-gujarati", "મોબાઇલ, કમ્પ્યુટર અને આંખો"), "hi": ("screens-gaming-eyes-hindi", "मोबाइल, कंप्यूटर और आँखें")}),
 "sport": ("eye-care-for-athletes-sports-vision", "Eye care for sports players", "Eyewear, contact lenses and LASIK in sport", {"gu": ("sports-eye-safety-gujarati", "રમતમાં આંખની સલામતી"), "hi": ("sports-eye-safety-hindi", "खेल में आँखों की सुरक्षा")}),
 "actor": ("eye-care-actors-models-content-creators", "Eye make-up, lashes and coloured lenses", "For actors, models and content creators", {}),
 "myth": ("eye-myths-and-facts", "Eye myths and facts", "Glasses, screens, kajal, cataract, squint", {}),
 "nat": ("natural-remedies-for-eyes-evidence", "Natural remedies for the eyes", "Pineapple, honey, saffron: what works, what can harm", {}),
 # clinic leaflets, 1 Jan 2027 (queue 254), built by build_symptom_pages.py
 "twitch": ("eyelid-twitching", "Eyelid twitching", "Why it flutters, what helps, when to be checked", {"gu": ("eyelid-twitching-gujarati", "આંખ ફરકવી"), "hi": ("eyelid-twitching-hindi", "आँख फड़कना")}),
 "head": ("headache-from-eyes", "Is my headache from my eyes?", "When glasses help, and when it is urgent", {"gu": ("headache-from-eyes-gujarati", "માથાનો દુખાવો આંખને કારણે છે?"), "hi": ("headache-from-eyes-hindi", "क्या सिरदर्द आँखों की वजह से है?")}),
 "water": ("watering-eyes", "Watering eyes", "Causes and care in adults and babies", {"gu": ("watering-eyes-gujarati", "આંખમાંથી પાણી પડવું"), "hi": ("watering-eyes-hindi", "आँखों से पानी आना")}),
 # clinic leaflets, 1 Jan 2027 (queue 255), built by build_symptom_pages.py
 "redeye": ("red-eye", "Red Eye", "Which kind it may be, and when it is urgent", {"gu": ("red-eye-gujarati", "આંખ લાલ થવી"), "hi": ("red-eye-hindi", "आँख लाल होना")}),
 "itch": ("itchy-eyes", "Itchy Eyes (Allergy)", "Eye allergy, safe relief, and why not to rub", {"gu": ("itchy-eyes-gujarati", "આંખમાં ખંજવાળ (એલર્જી)"), "hi": ("itchy-eyes-hindi", "आँखों में खुजली (एलर्जी)")}),
 "pain": ("eye-pain", "Eye Pain", "Surface pain, deep pain, and when not to wait", {"gu": ("eye-pain-gujarati", "આંખમાં દુખાવો"), "hi": ("eye-pain-hindi", "आँख में दर्द")}),
 "loss": ("sudden-vision-loss", "Sudden Loss of Vision", "Why even a few minutes of darkness matters", {"gu": ("sudden-vision-loss-gujarati", "અચાનક ઓછું દેખાવું"), "hi": ("sudden-vision-loss-hindi", "अचानक कम दिखना")}),
 "dbl": ("double-vision", "Double Vision", "One simple test at home, and when it is an emergency", {"gu": ("double-vision-gujarati", "બે-બે દેખાવું"), "hi": ("double-vision-hindi", "दो-दो दिखना")}),
 "stye": ("stye", "Stye and Swollen Eyelid", "Warm compress, what to avoid, warning signs", {"gu": ("styegujarati", "આંજણી"), "hi": ("stye-hindi", "गुहेरी और पलक की सूजन")}),
 "baby": ("sticky-eyes-baby", "Sticky Eyes in Babies", "How to clean them, and when to see a doctor", {"gu": ("sticky-eyes-baby-gujarati", "બાળકની આંખમાં ચીપડા"), "hi": ("sticky-eyes-baby-hindi", "बच्चे की आँख में कीचड़")}),
 "glare": ("light-sensitivity", "Sensitivity to Light", "Why light hurts, and when it is serious", {"gu": ("light-sensitivity-gujarati", "પ્રકાશ આંખમાં ખૂંચવો"), "hi": ("light-sensitivity-hindi", "रोशनी से आँखों में चुभन")}),
 "sun": ("solar-eclipse-eye-safety-2027", "Watching the 2 August 2027 eclipse safely", "Which viewers are safe, and which are not", {}),
}
PAGES = """
cataract-surgery ask parent travel
cataract-surgery-faq ask parent travel
cataract-surgery-packages ask parent
iol-types-guide ask parent
pre-operative-guide ask parent meds
after-cataract-surgery-care parent travel fly
lasik-treatment ask sport actor
lasik-treatment-faq ask sport
lasik-vs-icl ask sport
phakic-iol-icl ask sport
glaucoma-treatment often meds travel head pain
glaucoma-eye-drops-patient-guide travel meds preg
retina-treatment diab fly one loss
retinal-detachment-surgery-guide fly one
diabetic-retinopathy-treatment diab preg often loss
dry-eye-treatment game meds actor water twitch redeye itch
computer-vision-syndrome game kids myth head twitch
myopia kids red myth
atropinemyopia kids red
pediatric-eye-checkup kids red myth water baby itch
childrens-first-glasses kids myth head
child-eye-test-age-guide kids myth
patching-for-amblyopia kids myth
squint-treatment myth kids dbl baby
contact-lens-clinic sport actor travel redeye pain
contactlenscare travel sport actor preg redeye
contact-lens-types-guide sport actor preg
eye-injury-emergency-treatment check sport one pain redeye
oculoplasty-treatment art actor water twitch stye
floaters check nat loss
eyeexercises nat myth game head
eyefacts myth sun nat
eyeglass-lens-guide game myth head
types-of-eye-drops-guide meds preg travel
how-to-put-eye-drops travel meds
neuro-ophthalmology check meds head twitch dbl loss
faq check often ask head water twitch redeye pain
living-with-low-vision one often
levels-of-visual-impairment one often
eye-examination-explained check often meds head
driving-eyesight-rules-india one often
ifeye nat myth
hajj-umrah-eye-care travel
festival-eye-care sun actor
cataractgujarati parent ask glare
cataract-hindi parent ask glare
after-cataract-hindi parent travel
diabeteseyegujarati diab check loss
diabetes-eye-hindi diab check loss
glaucomagujarati check often head pain
glaucoma-hindi check often head pain
dryeyesgujarati game check water twitch itch redeye
dry-eye-hindi game check water twitch itch redeye
floatersgujarati check nat loss
conjunctivitisgujarati check water redeye itch baby
conjunctivitis-hindi check water redeye itch baby
atropinemyopiagujarati red kids
myopia-children-hindi red kids
squintgujarati check myth dbl
eye-injury-first-aid-hindi check sport pain redeye
eyedropsgujarati parent meds
eye-drops-hindi parent meds
netragyan check diab parent game sport red
eyedepartment check often ask diab
patient-leaflets check often meds travel
dcr-tear-duct-surgery water baby
eyelid-surgery-guide twitch water stye
chalazion twitch water stye
night-blur-sudden-glasses-number-change head
blepharitisgujarati water twitch itch stye
presbyopiagujarati head
tvwatchgujarati head twitch
screens-gaming-eyes-gujarati head twitch
screens-gaming-eyes-hindi head twitch
eyelid-twitching head water check
headache-from-eyes twitch check often
watering-eyes twitch check
eyelid-twitching-gujarati head water check
headache-from-eyes-gujarati twitch check diab
watering-eyes-gujarati twitch check
eyelid-twitching-hindi head water check
headache-from-eyes-hindi twitch check diab
watering-eyes-hindi twitch check
keratoconus-c3r-treatment itch
"""
W = {"en": ("Helpful guides for you and your family", "See all eye health guides", ""), "gu": ("તમારા માટે ઉપયોગી માહિતી", "આંખની સંભાળની બધી ગાઇડ જુઓ", " (અંગ્રેજીમાં)"), "hi": ("आपके लिए उपयोगी जानकारी", "आँखों की देखभाल की सभी गाइड देखें", " (अंग्रेज़ी में)")}
GROUPS = [("Common symptoms", "redeye itch pain loss dbl stye baby glare twitch head water"), ("Plan and protect", "check often diab meds preg age one art"), ("Treatment and surgery", "ask parent travel fly"), ("Children", "kids red"), ("Everyday life", "game sport actor myth nat sun")]
assert sorted(" ".join(g for _, g in GROUPS).split()) == sorted(G)
def link(k, l):
    f, t, d, alt = G[k]
    if l in alt: f, t = alt[l]; tail = ""
    else: tail = " <span>%s</span>" % d if l == "en" else W[l][2]
    assert os.path.exists(os.path.join(S, f + ".html")), f
    return f + ".html", '<li><a href="%s.html"%s>%s</a>%s</li>' % (f, ' lang="%s"' % l if l in alt else "", t, tail)
def box(ks, l, me):
    h, al, e = W[l]
    return '<aside class="pt-guides" lang="%s" aria-label="%s"><p class="h">%s</p><ul>%s</ul><p class="all"><a href="%s">%s</a>%s</p></aside>' % (l, h, h, "".join(link(k, l)[1] for k in ks), HUB, al, e)
def full():
    return '<div class="pt-guides pt-all" id="guides"><h2 class="intl-h">Eye health guides for patients and families</h2><p>%d plain-language guides by Dr Dhaval Patel for everyday life with your eyes. Most of them open in our RPC Rounds blog. Guides in more languages are listed on <a href="%s">the full guides page</a>.</p><div class="pt-cols">%s</div></div>' % (
        len(G), HUB, "".join("<div><h3>%s</h3><ul>%s</ul></div>" % (n, "".join(link(k, "en")[1] for k in ks.split())) for n, ks in GROUPS))
SIDE = re.compile(r'[ \t]*</div>(?:\s|<!--(?:(?!-->).)*-->)*<div class="[^"]*sidebar[^"]*"')
APP = '<section class="ftco-appointment'
plan = {a[0] + ".html": a[1:] for a in (r.split() for r in PAGES.strip().split("\n"))}
n = 0
for f in list(plan) + ["patientzone.html", "eyeinformation.html"]:
    t = o = rd(f); t = re.sub(r"(?s)<!--pg-->.*?<!--/pg-->\n", "", t)
    assert "theme-clinic" in t and f != "index.html", f
    if f == "patientzone.html":
        at = t.index('<h2 class="intl-h">हिंदी में जानकारी (Hindi)</h2>'); at = t.rindex("\n", 0, at) + 1; b = full()
    else:
        l = re.search(r'<html[^>]*\blang="([a-z]{2})', t)[1]
        b = full() if f == "eyeinformation.html" else box(plan[f], l if l in W else "en", f)
        m = SIDE.search(t)
        if m: at = m.start()
        else:
            assert t.count(APP) == 1, f; at = t.rindex("\n", 0, t.index(APP)) + 1
            b = '<section class="ftco-section pt-0 pb-4"><div class="container">%s</div></section>' % b
    t = t[:at] + "<!--pg-->" + b + "<!--/pg-->\n" + t[at:]; n += 1
    if t != o: open(os.path.join(S, f), "w", encoding="utf-8", newline="").write(t)
print("patient guide links on %d clinic pages, %d guides" % (n, len(G)))
