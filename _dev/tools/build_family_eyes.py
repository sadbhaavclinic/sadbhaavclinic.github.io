#!/usr/bin/env python3
"""Family Eye Health page (clinic side): which eye check is due at each age, in English, Hindi and Gujarati, with a family planner.
Run from anywhere:  python3 -I _dev/tools/build_family_eyes.py <site>
Header and footer come from child-eye-test-age-guide.html. Safe to run again. It also puts a link strip (between fe:ptr marks) on the Bright Kids
main and age pages and on two patient pages, a card on patientzone.html, and the sitemap and search entries.
Run it after build_bright_kids.py, build_sanatan.py and build_sanskrit.py, and before build_explore.py.
The links on elders-corner.html and explore.html are made by build_explore.py.
js/family-eyes.js and css/family-eyes.css are edited by hand: bump VER after a change. The planner's months in the js must agree with AGES here."""
import html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1])
VER = "20261227"; DAY = "2026-12-27"; URL = "https://www.sadbhaavclinic.com/"; SLUG = "family-eye-health.html"
L = ("en", "hi", "gu")
e = lambda s: html.escape(s, False)
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
def T(t, tag="span"): return "".join('<%s class="l-%s" lang="%s">%s</%s>' % (tag, l, l, e(x), tag) for l, x in zip(L, t))
def ok(h):
    assert os.path.exists(os.path.join(SITE, h.split("#")[0].split("?")[0])), "no such page: " + h
    return h
def link(hrefs, t):
    """hrefs: one page, or three (English, Hindi, Gujarati)."""
    if isinstance(hrefs, str): return '<a href="%s">%s</a>' % (ok(hrefs), T(t))
    return "".join('<a class="l-%s" lang="%s" href="%s">%s</a>' % (l, l, ok(h), e(x)) for l, h, x in zip(L, hrefs, t))

NAME = ("Family Eye Health", "परिवार की आँखों की सेहत", "પરિવારની આંખોની સંભાળ")
SUB = ("Which eye check is due at each age, from newborn to grandparents", "किस उम्र में कौन-सी आँख की जाँच, नवजात से दादा-दादी तक", "કઈ ઉંમરે કઈ આંખની તપાસ, નવજાતથી દાદા-દાદી સુધી")
TITLE = "Eye Check-ups by Age: Newborn to Grandparents | Sadbhaav"
DESC = "Which eye check is due at each age for the whole family, who needs one sooner, and a printable family plan. In English, Hindi and Gujarati."
LEAD = ("Most eye diseases that take away sight start quietly. A child with one weak eye does not complain, and glaucoma usually gives no pain. A check at the right age finds them in time.",
        "नज़र छीनने वाली ज़्यादातर आँख की बीमारियाँ चुपचाप शुरू होती हैं। जिस बच्चे की एक आँख कमज़ोर हो, वह शिकायत नहीं करता, और काले मोतिया (ग्लूकोमा) में अक्सर दर्द नहीं होता। सही उम्र में जाँच से ये समय पर पकड़ में आती हैं।",
        "નજર છીનવી લેતા મોટા ભાગના આંખના રોગ ચૂપચાપ શરૂ થાય છે. જે બાળકની એક આંખ નબળી હોય તે ફરિયાદ કરતું નથી, અને ઝામર (ગ્લુકોમા)માં મોટે ભાગે દુખાવો થતો નથી. યોગ્ય ઉંમરે તપાસ કરાવવાથી તે સમયસર પકડાય છે.")

# key, icon, age, what is due, text, links
AGES = [
 ("newborn", "fa-baby", ("Birth to 6 weeks", "जन्म से 6 सप्ताह", "જન્મથી 6 અઠવાડિયાં"),
  ("Red reflex test, before the baby goes home", "रेड रिफ्लेक्स जाँच, अस्पताल से घर जाने से पहले", "રેડ રિફ્લેક્સ તપાસ, હૉસ્પિટલથી ઘરે જતાં પહેલાં"),
  [("The baby's doctor shines a light into each eye, and both pupils should glow evenly. A white, dull or unequal glow can mean a cataract or, rarely, an eye tumour. An eye doctor should then see the baby without delay.",
    "शिशु के डॉक्टर हर आँख में रोशनी डालकर देखते हैं। दोनों पुतलियाँ एक जैसी चमकनी चाहिए। सफ़ेद, धुंधली या असमान चमक मोतियाबिंद का, और कभी-कभार आँख के ट्यूमर का संकेत हो सकती है। ऐसे में बिना देर किए आँख के डॉक्टर को दिखाएँ।",
    "બાળકના ડૉક્ટર દરેક આંખમાં પ્રકાશ નાખીને જુએ છે. બંને કીકી એકસરખી ચમકવી જોઈએ. સફેદ, ઝાંખી કે અસમાન ચમક મોતિયાની, અને ક્યારેક આંખની ગાંઠની નિશાની હોઈ શકે. તો મોડું કર્યા વગર આંખના ડૉક્ટરને બતાવો."),
   ("!", ("Born early or small?", "समय से पहले या कम वज़न का जन्म?", "વહેલો કે ઓછા વજનનો જન્મ?"),
    ("A baby of 2000 g or less, or born at 34 weeks or earlier, needs a retina check (for retinopathy of prematurity, ROP) within 4 weeks of birth. If the baby is under 1200 g or was born before 30 weeks, it is due at 2 to 3 weeks. A bigger baby who has been very ill may need it too. Go even if the baby is still in hospital or looks well, because ROP shows no signs early on.",
     "2000 ग्राम या उससे कम वज़न वाले, या 34 सप्ताह या उससे पहले जन्मे शिशु के रेटिना (पर्दे) की जाँच जन्म के 4 सप्ताह के भीतर ज़रूरी है। यह आरओपी (ROP) नाम की बीमारी के लिए है। वज़न 1200 ग्राम से कम हो या जन्म 30 सप्ताह से पहले हुआ हो, तो यह जाँच 2 से 3 सप्ताह पर होनी चाहिए। बहुत बीमार रहे बड़े शिशु को भी इसकी ज़रूरत हो सकती है। शिशु अस्पताल में हो या ठीक दिखे, तब भी जाँच कराएँ, क्योंकि शुरू में ROP का कोई लक्षण नहीं दिखता।",
     "2000 ગ્રામ કે તેથી ઓછા વજનના, અથવા 34 અઠવાડિયે કે તે પહેલાં જન્મેલા બાળકના રેટિના (પડદા)ની તપાસ જન્મના 4 અઠવાડિયાંની અંદર જરૂરી છે. તે આરઓપી (ROP) નામના રોગ માટે છે. વજન 1200 ગ્રામથી ઓછું હોય કે જન્મ 30 અઠવાડિયાં પહેલાં થયો હોય, તો આ તપાસ 2થી 3 અઠવાડિયે થવી જોઈએ. ખૂબ બીમાર રહેલા મોટા બાળકને પણ તેની જરૂર પડી શકે. બાળક હૉસ્પિટલમાં હોય કે સાજું દેખાય, તોપણ તપાસ કરાવો, કારણ કે શરૂઆતમાં ROPનાં કોઈ લક્ષણ દેખાતાં નથી."))],
  []),
 ("baby", "fa-baby-carriage", ("6 weeks to 3 years", "6 सप्ताह से 3 साल", "6 અઠવાડિયાંથી 3 વર્ષ"),
  ("One check by an eye doctor before the third birthday", "तीसरे जन्मदिन से पहले आँख के डॉक्टर से एक जाँच", "ત્રીજા જન્મદિવસ પહેલાં આંખના ડૉક્ટર પાસે એક તપાસ"),
  [("At vaccination visits, ask the baby's doctor to look at the eyes too. By about 3 months a baby should look at your face and follow it.",
    "टीकाकरण के समय शिशु के डॉक्टर से आँखें भी देखने को कहें। लगभग 3 महीने तक शिशु को आपका चेहरा देखना और उसके साथ नज़र घुमाना आना चाहिए।",
    "રસીકરણ વખતે બાળકના ડૉક્ટરને આંખો પણ જોવા કહો. આશરે 3 મહિના સુધીમાં બાળક તમારો ચહેરો જોતું અને તેની સાથે નજર ફેરવતું હોવું જોઈએ."),
   ("An eye that drifts now and then is common in the first months. A squint that is there all the time, or any drift after 4 to 6 months, needs an eye doctor.",
    "पहले कुछ महीनों में आँख का कभी-कभी इधर-उधर हो जाना आम है। हर समय रहने वाला भेंगापन, या 4 से 6 महीने के बाद आँख का भटकना, आँख के डॉक्टर को दिखाना चाहिए।",
    "પહેલા થોડા મહિનામાં આંખ ક્યારેક આમતેમ ખસી જાય તે સામાન્ય છે. કાયમ રહેતી ત્રાંસી આંખ, કે 4થી 6 મહિના પછી ખસતી આંખ, આંખના ડૉક્ટરને બતાવવી જોઈએ.")],
  [("child-eye-test-age-guide.html", ("Children's eye tests in detail", "बच्चों की आँखों की जाँच, विस्तार से (अंग्रेज़ी में)", "બાળકોની આંખની તપાસ, વિગતે (અંગ્રેજીમાં)"))]),
 ("preschool", "fa-child-reaching", ("3 to 5 years", "3 से 5 साल", "3થી 5 વર્ષ"),
  ("First full eye examination, even if nothing seems wrong", "आँखों की पहली पूरी जाँच, भले ही सब ठीक लगे", "આંખની પહેલી પૂરી તપાસ, ભલે બધું બરાબર લાગે"),
  [("If you remember only one check for your child, make it this one, ideally before school starts. A lazy eye (amblyopia) is found only by testing each eye separately, and it responds best to early treatment.",
    "बच्चे की एक ही जाँच याद रखनी हो तो यही रखें, और हो सके तो स्कूल शुरू होने से पहले कराएँ। कमज़ोर आँख (लेज़ी आई) हर आँख को अलग-अलग जाँचने से ही पकड़ में आती है, और जल्दी इलाज से सबसे अच्छी सुधरती है।",
    "બાળકની એક જ તપાસ યાદ રાખવી હોય તો આ રાખો, અને બને તો શાળા શરૂ થાય તે પહેલાં કરાવો. નબળી આંખ (લેઝી આઇ) દરેક આંખને અલગ અલગ તપાસવાથી જ પકડાય છે, અને વહેલી સારવારથી સૌથી સારી સુધરે છે."),
   ("Your child does not need to know letters. Pictures and matching games are used. Drops that widen the pupil may be needed to measure the glasses power correctly.",
    "बच्चे को अक्षर आना ज़रूरी नहीं है। जाँच चित्रों और मिलान के खेल से होती है। चश्मे का सही नंबर जानने के लिए पुतली फैलाने वाली बूँदें डालनी पड़ सकती हैं।",
    "બાળકને અક્ષર આવડવા જરૂરી નથી. તપાસ ચિત્રો અને જોડી મેળવવાની રમતથી થાય છે. ચશ્માંનો સાચો નંબર જાણવા કીકી પહોળી કરતાં ટીપાં નાખવાં પડી શકે.")],
  [("pediatric-eye-checkup.html", ("Children's eye check-up at the clinic", "क्लिनिक में बच्चों की आँखों की जाँच (अंग्रेज़ी में)", "ક્લિનિકમાં બાળકોની આંખની તપાસ (અંગ્રેજીમાં)")),
   (("patching-for-amblyopia.html", "patching-lazy-eye-hindi.html", "patching-lazy-eye-gujarati.html"), ("Patching for a lazy eye", "कमज़ोर आँख के लिए पट्टी", "નબળી આંખ માટે પટ્ટી"))]),
 ("school", "fa-school", ("5 to 8 years", "5 से 8 साल", "5થી 8 વર્ષ"),
  ("Full eye examination at least once, and an eye check every year", "कम से कम एक बार पूरी जाँच, और हर साल आँखों की जाँच", "ઓછામાં ઓછી એક વાર પૂરી તપાસ, અને દર વર્ષે આંખની તપાસ"),
  [("The eye check at school is useful, but it is a quick test. If the school sends a letter, or your child sits close to the TV, squints at the board or avoids reading, have a full examination.",
    "स्कूल की आँख जाँच अच्छी है, पर वह एक छोटी जाँच है। स्कूल से पत्र आए, या बच्चा TV के पास बैठे, बोर्ड देखने के लिए आँखें सिकोड़े या पढ़ने से बचे, तो पूरी जाँच कराएँ।",
    "શાળાની આંખ તપાસ ઉપયોગી છે, પણ તે ટૂંકી તપાસ છે. શાળામાંથી પત્ર આવે, કે બાળક TVની નજીક બેસે, બોર્ડ જોવા આંખો ઝીણી કરે કે વાંચવાનું ટાળે, તો પૂરી તપાસ કરાવો.")],
  [("school-eye-kit.html", ("School Eye Kit for teachers", "शिक्षकों के लिए स्कूल आई किट", "શિક્ષકો માટે સ્કૂલ આઇ કિટ")),
   (("bright-kids-corner.html", "bright-kids-corner-hindi.html", "bright-kids-corner-gujarati.html"), ("Bright Kids Corner: puzzles and learning by age", "Bright Kids Corner: उम्र के अनुसार पहेलियाँ और सीखना", "Bright Kids Corner: ઉંમર પ્રમાણે કોયડા અને શીખવું"))]),
 ("teen", "fa-graduation-cap", ("8 to 18 years", "8 से 18 साल", "8થી 18 વર્ષ"),
  ("Eye check every year; every 6 to 12 months if your child wears glasses", "हर साल आँखों की जाँच; चश्मा हो तो हर 6 से 12 महीने में", "દર વર્ષે આંખની તપાસ; ચશ્માં હોય તો દર 6થી 12 મહિને"),
  [("Short sight (a minus number) usually starts and grows in these years. If the number keeps rising, ask about treatment that slows it. About two hours a day outdoors in daylight helps to prevent it.",
    "माइनस नंबर (दूर का धुँधला दिखना) अक्सर इन्हीं सालों में शुरू होता और बढ़ता है। नंबर बढ़ता जाए तो उसे धीमा करने वाले इलाज के बारे में पूछें। रोज़ लगभग दो घंटे दिन की रोशनी में बाहर रहने से इसे रोकने में मदद मिलती है।",
    "માઇનસ નંબર (દૂરનું ઝાંખું દેખાવું) મોટે ભાગે આ વર્ષોમાં શરૂ થાય છે અને વધે છે. નંબર વધતો રહે તો તેને ધીમો પાડતી સારવાર વિશે પૂછો. રોજ આશરે બે કલાક દિવસના પ્રકાશમાં બહાર રહેવાથી તેને રોકવામાં મદદ મળે છે.")],
  [(("myopia.html", "myopia-children-hindi.html", "atropinemyopiagujarati.html"), ("Understanding myopia", "बच्चों में चश्मे का नंबर बढ़ना", "માયોપિયા માટે એટ્રોપીન ટીપાં")),
   (("bright-kids-corner.html#ages", "bright-kids-corner-hindi.html#ages", "bright-kids-corner-gujarati.html#ages"), ("Bright Kids Corner, up to 20 years", "Bright Kids Corner, 20 साल तक", "Bright Kids Corner, 20 વર્ષ સુધી"))]),
 ("young", "fa-user", ("18 to 39 years", "18 से 39 साल", "18થી 39 વર્ષ"),
  ("About every 2 years, if you see well and have no risk listed below", "लगभग हर 2 साल में, अगर ठीक दिखता है और नीचे लिखा कोई जोखिम नहीं है", "આશરે દર 2 વર્ષે, જો બરાબર દેખાતું હોય અને નીચે લખેલું કોઈ જોખમ ન હોય"),
  [("Go once a year if you wear contact lenses or your number is still changing. Dry, tired eyes after long hours on a screen are common and can be treated.",
    "कॉन्टैक्ट लेंस पहनते हों या नंबर अब भी बदल रहा हो तो साल में एक बार दिखाएँ। स्क्रीन पर लंबे समय के बाद सूखी, थकी आँखें आम हैं और इनका इलाज है।",
    "કૉન્ટેક્ટ લેન્સ પહેરતા હો કે નંબર હજી બદલાતો હોય તો વર્ષમાં એક વાર બતાવો. સ્ક્રીન પર લાંબા સમય પછી સૂકી, થાકેલી આંખો સામાન્ય છે અને તેની સારવાર છે.")],
  [("contactlenscare.html", ("Contact lens care", "कॉन्टैक्ट लेंस की देखभाल (अंग्रेज़ी में)", "કૉન્ટેક્ટ લેન્સની સંભાળ (અંગ્રેજીમાં)")),
   (("dry-eye-treatment.html", "dry-eye-hindi.html", "dryeyesgujarati.html"), ("Dry eyes", "आँखों का सूखापन", "સૂકી આંખો"))]),
 ("forty", "fa-glasses", ("40 to 59 years", "40 से 59 साल", "40થી 59 વર્ષ"),
  ("Full eye examination at 40, then every 1 to 2 years", "40 की उम्र में पूरी जाँच, फिर हर 1 से 2 साल में", "40 વર્ષે પૂરી તપાસ, પછી દર 1થી 2 વર્ષે"),
  [("Small print becomes hard to read around 40, and many people simply buy ready-made glasses. Have a full examination instead. It should include the eye pressure and the optic nerve, because glaucoma usually gives no warning.",
    "40 के आसपास छोटे अक्षर पढ़ना मुश्किल होने लगता है, और कई लोग सीधे बना-बनाया चश्मा ले लेते हैं। इसकी जगह पूरी जाँच कराएँ। इसमें आँख का दबाव और आँख की नस भी देखी जानी चाहिए, क्योंकि काला मोतिया (ग्लूकोमा) अक्सर कोई चेतावनी नहीं देता।",
    "40ની આસપાસ ઝીણા અક્ષર વાંચવા મુશ્કેલ થવા લાગે છે, અને ઘણા લોકો સીધાં તૈયાર ચશ્માં લઈ લે છે. તેના બદલે પૂરી તપાસ કરાવો. તેમાં આંખનું દબાણ અને આંખની નસ પણ જોવાવી જોઈએ, કારણ કે ઝામર (ગ્લુકોમા) મોટે ભાગે કોઈ ચેતવણી આપતું નથી.")],
  [("eye-pressure-test.html", ("Eye pressure test", "आँख के दबाव की जाँच (अंग्रेज़ी में)", "આંખના દબાણની તપાસ (અંગ્રેજીમાં)")),
   (("glaucoma-treatment.html", "glaucoma-hindi.html", "glaucomagujarati.html"), ("Glaucoma", "काला मोतिया (ग्लूकोमा)", "ઝામર (ગ્લુકોમા)"))]),
 ("senior", "fa-person-cane", ("60 years and over", "60 साल और उससे ऊपर", "60 વર્ષ અને તેથી વધુ"),
  ("Full eye examination every year", "हर साल आँखों की पूरी जाँच", "દર વર્ષે આંખની પૂરી તપાસ"),
  [("Slowly getting blurred sight is not just age. Cataract can be treated, and glaucoma, diabetic eye disease and macular disease are best found early. Seeing well also helps to prevent falls.",
    "धीरे-धीरे धुँधला दिखना सिर्फ़ उम्र की बात नहीं है। मोतियाबिंद का इलाज है, और काला मोतिया, डायबिटीज़ की आँख की बीमारी और मैक्युला (पर्दे के बीच के हिस्से) की बीमारी जल्दी पकड़ में आएँ तो सबसे अच्छा। ठीक दिखने से गिरने से भी बचाव होता है।",
    "ધીમે ધીમે ઝાંખું દેખાવું એ ફક્ત ઉંમરની વાત નથી. મોતિયાની સારવાર છે, અને ઝામર, ડાયાબિટીસથી થતો આંખનો રોગ અને મેક્યુલા (પડદાના વચ્ચેના ભાગ)નો રોગ વહેલા પકડાય તો સૌથી સારું. બરાબર દેખાય તો પડવાથી પણ બચાવ થાય છે.")],
  [("elders-corner.html", ("Elders' Corner: safe home, eye drops, large print, games", "बुज़ुर्गों का कोना: सुरक्षित घर, आँख की दवा, बड़े अक्षर, खेल", "વડીલોનો ખૂણો: સલામત ઘર, આંખનાં ટીપાં, મોટા અક્ષર, રમતો")),
   (("cataract-surgery.html", "cataract-hindi.html", "cataractgujarati.html"), ("Cataract", "मोतियाबिंद", "મોતિયો"))]),
]
RISK = [
 (("Type 2 diabetes", "टाइप 2 डायबिटीज़", "ટાઇપ 2 ડાયાબિટીસ"), ("Retina check as soon as diabetes is found, then every year, even if you see well.", "डायबिटीज़ का पता चलते ही रेटिना की जाँच, फिर हर साल, भले ही ठीक दिखता हो।", "ડાયાબિટીસની ખબર પડે કે તરત રેટિનાની તપાસ, પછી દર વર્ષે, ભલે બરાબર દેખાતું હોય.")),
 (("Type 1 diabetes", "टाइप 1 डायबिटीज़", "ટાઇપ 1 ડાયાબિટીસ"), ("First retina check within 5 years of diagnosis, then every year.", "बीमारी का पता चलने के 5 साल के भीतर पहली रेटिना जाँच, फिर हर साल।", "નિદાનનાં 5 વર્ષની અંદર રેટિનાની પહેલી તપાસ, પછી દર વર્ષે.")),
 (("Diabetes and pregnancy", "डायबिटीज़ और गर्भावस्था", "ડાયાબિટીસ અને ગર્ભાવસ્થા"), ("If you had diabetes before pregnancy: a retina check while planning the baby and again in the first 3 months, then as your eye doctor advises. If diabetes appeared only during the pregnancy, a retina check is not usually needed.", "डायबिटीज़ गर्भ से पहले से हो: गर्भ की योजना बनाते समय और फिर पहले 3 महीनों में रेटिना की जाँच, उसके बाद आँख के डॉक्टर की सलाह के अनुसार। डायबिटीज़ केवल गर्भ के दौरान हुई हो तो आमतौर पर रेटिना की जाँच ज़रूरी नहीं होती।", "ડાયાબિટીસ ગર્ભ પહેલાંથી હોય: ગર્ભનું આયોજન કરો ત્યારે અને ફરી પહેલા 3 મહિનામાં રેટિનાની તપાસ, પછી આંખના ડૉક્ટરની સલાહ પ્રમાણે. ડાયાબિટીસ ફક્ત ગર્ભ દરમિયાન થયો હોય તો સામાન્ય રીતે રેટિનાની તપાસ જરૂરી નથી હોતી.")),
 (("Parent, brother or sister with glaucoma", "माता-पिता, भाई या बहन को काला मोतिया (ग्लूकोमा)", "માતા-પિતા, ભાઈ કે બહેનને ઝામર (ગ્લુકોમા)"), ("Full examination every year from 40. If your relative was young when it was found, ask your eye doctor about starting earlier.", "40 की उम्र से हर साल पूरी जाँच। रिश्तेदार को यह कम उम्र में हुआ हो तो पहले शुरू करने के बारे में आँख के डॉक्टर से पूछें।", "40 વર્ષથી દર વર્ષે પૂરી તપાસ. સગાને તે નાની ઉંમરે થયું હોય તો વહેલી શરૂઆત વિશે આંખના ડૉક્ટરને પૂછો.")),
 (("High minus number (-6 or more)", "ज़्यादा माइनस नंबर (-6 या उससे ज़्यादा)", "વધારે માઇનસ નંબર (-6 કે તેથી વધુ)"), ("Every year, with drops to look at the retina.", "हर साल, बूँदें डालकर रेटिना की जाँच के साथ।", "દર વર્ષે, ટીપાં નાખીને રેટિનાની તપાસ સાથે.")),
 (("Child who wears glasses", "चश्मा पहनने वाला बच्चा", "ચશ્માં પહેરતું બાળક"), ("Every 6 months under 3 years of age, and every 6 to 12 months after that.", "3 साल से छोटे बच्चे के लिए हर 6 महीने में, उसके बाद हर 6 से 12 महीने में।", "3 વર્ષથી નાના બાળક માટે દર 6 મહિને, ત્યાર પછી દર 6થી 12 મહિને.")),
 (("Child with Down syndrome or childhood arthritis, or squint, lazy eye, childhood cataract, childhood glaucoma or retinoblastoma (an eye tumour) in the family", "बच्चे को डाउन सिंड्रोम या बचपन का गठिया, या परिवार में भेंगापन, कमज़ोर आँख, बचपन का मोतियाबिंद, बचपन का काला मोतिया या रेटिनोब्लास्टोमा (आँख का ट्यूमर)", "બાળકને ડાઉન સિન્ડ્રોમ કે બાળપણનો સંધિવા, અથવા પરિવારમાં ત્રાંસી આંખ, નબળી આંખ, બાળપણનો મોતિયો, બાળપણનું ઝામર કે રેટિનોબ્લાસ્ટોમા (આંખની ગાંઠ)"), ("Do not wait for the age given above. See an eye doctor soon after birth or diagnosis, and ask when to return.", "ऊपर लिखी उम्र का इंतज़ार न करें। जन्म या बीमारी का पता चलने के बाद जल्दी आँख के डॉक्टर को दिखाएँ, और पूछें कि फिर कब आना है।", "ઉપર લખેલી ઉંમરની રાહ ન જુઓ. જન્મ કે નિદાન પછી જલદી આંખના ડૉક્ટરને બતાવો, અને ફરી ક્યારે આવવું તે પૂછો.")),
 (("Steroid medicine for a long time (tablets, inhaler, skin cream near the eyes or eye drops)", "लंबे समय से स्टेरॉयड (गोली, इनहेलर, आँख के पास क्रीम या आँख की बूँदें)", "લાંબા સમયથી સ્ટેરૉઇડ (ગોળી, ઇન્હેલર, આંખ પાસે ક્રીમ કે આંખનાં ટીપાં)"), ("Ask for an eye pressure and lens check, and ask how often to repeat it. Do not stop a steroid on your own.", "आँख के दबाव और लेंस की जाँच कराएँ, और पूछें कि इसे कितने समय में दोहराना है। स्टेरॉयड अपने आप बंद न करें।", "આંખના દબાણ અને લેન્સની તપાસ કરાવો, અને તે કેટલા સમયે ફરી કરાવવી તે પૂછો. સ્ટેરૉઇડ જાતે બંધ ન કરો.")),
 (("Hydroxychloroquine tablets (for arthritis or lupus)", "हाइड्रॉक्सीक्लोरोक्विन की गोली (गठिया या ल्यूपस के लिए)", "હાઇડ્રોક્સીક્લોરોક્વિનની ગોળી (સંધિવા કે લ્યુપસ માટે)"), ("First retina check within a year of starting, then every year after 5 years of use. Yearly checks start sooner if you have kidney disease or take a high dose.", "दवा शुरू होने के एक साल के भीतर रेटिना की पहली जाँच, फिर 5 साल दवा लेने के बाद हर साल। किडनी की बीमारी हो या खुराक ज़्यादा हो तो हर साल की जाँच पहले शुरू होती है।", "દવા શરૂ થયાના એક વર્ષની અંદર રેટિનાની પહેલી તપાસ, પછી 5 વર્ષ દવા લીધા પછી દર વર્ષે. કિડનીનો રોગ હોય કે ડોઝ વધારે હોય તો દર વર્ષની તપાસ વહેલી શરૂ થાય છે.")),
 (("Eye disease or eye operation already", "आँख की बीमारी या ऑपरेशन पहले से", "આંખનો રોગ કે ઓપરેશન પહેલેથી"), ("Follow the date your own eye doctor gave you, not this page.", "इस पेज की नहीं, अपने आँख के डॉक्टर की दी हुई तारीख मानें।", "આ પેજ નહીં, તમારા આંખના ડૉક્ટરે આપેલી તારીખ પાળો.")),
]
URGENT = [
 ("Sudden loss of sight, or sudden double vision", "अचानक नज़र चली जाना, या अचानक दो-दो दिखना", "અચાનક દેખાતું બંધ થવું, કે અચાનક બે-બે દેખાવું"),
 ("New flashes, many new floaters, or a curtain across the sight", "नई चमक, बहुत से नए तैरते धब्बे, या नज़र पर पर्दा-सा", "નવા ઝબકારા, ઘણાં નવાં તરતાં ટપકાં, કે નજર પર પડદા જેવું"),
 ("A painful red eye, especially with vomiting or coloured rings around lights", "दर्द वाली लाल आँख, खासकर उल्टी या बत्ती के चारों ओर रंगीन घेरे के साथ", "દુખાવાવાળી લાલ આંખ, ખાસ કરીને ઊલટી કે લાઇટની આસપાસ રંગીન કુંડાળાં સાથે"),
 ("An eye injury. If a chemical has gone in, first rinse with clean running water for 20 to 30 minutes", "आँख में चोट। केमिकल गया हो तो पहले 20 से 30 मिनट साफ़ बहते पानी से धोएँ", "આંખમાં ઈજા. કેમિકલ ગયું હોય તો પહેલાં 20થી 30 મિનિટ ચોખ્ખા વહેતા પાણીથી ધોવો"),
 ("A white glow in a child's pupil, in a photograph or in person", "बच्चे की पुतली में सफ़ेद चमक, फ़ोटो में या सामने से", "બાળકની કીકીમાં સફેદ ચમક, ફોટામાં કે સામેથી"),
]
STROKE = ("Sudden weakness of the face, arm or leg, or trouble speaking, may be a stroke. Do not come to an eye clinic. Call 108 or 112 at once.", "चेहरे, हाथ या पैर में अचानक कमज़ोरी, या बोलने में दिक्कत, लकवा (स्ट्रोक) हो सकता है। आँख के क्लिनिक न आएँ। तुरंत 108 या 112 पर फ़ोन करें।", "ચહેરા, હાથ કે પગમાં અચાનક નબળાઈ, કે બોલવામાં તકલીફ, લકવો (સ્ટ્રોક) હોઈ શકે. આંખના ક્લિનિકે ન આવો. તરત 108 કે 112 પર ફોન કરો.")
# question, India, abroad, this page
DIFF = [
 (("Which premature babies need a retina check?", "किन समय-पूर्व शिशुओं को रेटिना जाँच चाहिए?", "સમય પહેલાં જન્મેલાં કયાં બાળકોને રેટિનાની તપાસ જોઈએ?"),
  ("2000 g or less, or 34 weeks or earlier (Government of India, 2017)", "2000 ग्राम या कम, या 34 सप्ताह या पहले (भारत सरकार, 2017)", "2000 ગ્રામ કે ઓછું, અથવા 34 અઠવાડિયે કે પહેલાં (ભારત સરકાર, 2017)"),
  ("1500 g or less, or 30 weeks or earlier (USA, 2018)", "1500 ग्राम या कम, या 30 सप्ताह या पहले (अमेरिका, 2018)", "1500 ગ્રામ કે ઓછું, અથવા 30 અઠવાડિયે કે પહેલાં (અમેરિકા, 2018)"),
  ("Indian advice. In India, bigger babies also get serious ROP.", "भारत की सलाह। भारत में बड़े शिशुओं को भी गंभीर ROP होता है।", "ભારતની સલાહ. ભારતમાં મોટાં બાળકોને પણ ગંભીર ROP થાય છે.")),
 (("Does every child need an eye doctor?", "क्या हर बच्चे को आँख के डॉक्टर को दिखाना चाहिए?", "શું દરેક બાળકને આંખના ડૉક્ટરને બતાવવું જોઈએ?"),
  ("Yes: at least once from birth to 3 years, once at 3 to 5 and once at 5 to 8 (All India Ophthalmological Society, 2020)", "हाँ: जन्म से 3 साल में कम से कम एक बार, 3 से 5 में एक बार और 5 से 8 में एक बार (ऑल इंडिया ऑफ़्थैल्मोलॉजिकल सोसाइटी, 2020)", "હા: જન્મથી 3 વર્ષમાં ઓછામાં ઓછી એક વાર, 3થી 5માં એક વાર અને 5થી 8માં એક વાર (ઑલ ઇન્ડિયા ઑપ્થેલ્મોલૉજિકલ સોસાયટી, 2020)"),
  ("Quick vision screening for every child by the child's doctor or school. An eye doctor only if the child fails it or has a risk (USA, 2022)", "हर बच्चे की छोटी जाँच बच्चों के डॉक्टर या स्कूल में। आँख के डॉक्टर तभी जब उसमें कमी निकले या कोई जोखिम हो (अमेरिका, 2022)", "દરેક બાળકની ટૂંકી તપાસ બાળકોના ડૉક્ટર કે શાળામાં. આંખના ડૉક્ટર ત્યારે જ જ્યારે તેમાં ખામી નીકળે કે જોખમ હોય (અમેરિકા, 2022)"),
  ("Indian advice, because regular screening does not reach every child here.", "भारत की सलाह, क्योंकि यहाँ नियमित जाँच हर बच्चे तक नहीं पहुँचती।", "ભારતની સલાહ, કારણ કે અહીં નિયમિત તપાસ દરેક બાળક સુધી પહોંચતી નથી.")),
 (("How often in the school years?", "स्कूल के सालों में कितनी बार?", "શાળાનાં વર્ષોમાં કેટલી વાર?"),
  ("Every year (All India Ophthalmological Society myopia guidelines, 2026). Government school health teams also screen once a year", "हर साल (ऑल इंडिया ऑफ़्थैल्मोलॉजिकल सोसाइटी के मायोपिया दिशानिर्देश, 2026)। सरकारी स्कूल स्वास्थ्य दल भी साल में एक बार जाँचते हैं", "દર વર્ષે (ઑલ ઇન્ડિયા ઑપ્થેલ્મોલૉજિકલ સોસાયટીની માયોપિયા માર્ગદર્શિકા, 2026). સરકારી શાળા આરોગ્ય ટીમ પણ વર્ષમાં એક વાર તપાસે છે"),
  ("Every 1 to 2 years after age 5 (USA)", "5 साल के बाद हर 1 से 2 साल में (अमेरिका)", "5 વર્ષ પછી દર 1થી 2 વર્ષે (અમેરિકા)"),
  ("Every year.", "हर साल।", "દર વર્ષે.")),
 (("How often for adults with no symptoms and no risk?", "बिना लक्षण और बिना जोखिम वाले बड़ों के लिए कितनी बार?", "લક્ષણ કે જોખમ વગરના પુખ્ત લોકો માટે કેટલી વાર?"),
  ("Everyone aged 40 or more should be checked for glaucoma (Indian Council of Medical Research). We found no Indian guideline that fixes how often", "40 या उससे ज़्यादा उम्र के हर व्यक्ति की ग्लूकोमा जाँच हो (भारतीय आयुर्विज्ञान अनुसंधान परिषद, ICMR)। कितनी बार, यह तय करने वाला भारतीय दिशानिर्देश हमें नहीं मिला", "40 કે તેથી વધુ ઉંમરની દરેક વ્યક્તિની ગ્લુકોમા તપાસ થવી જોઈએ (ઇન્ડિયન કાઉન્સિલ ઑફ મેડિકલ રિસર્ચ, ICMR). કેટલી વાર, તે નક્કી કરતી ભારતીય માર્ગદર્શિકા અમને મળી નથી"),
  ("Under 40: every 5 to 10 years. 40 to 54: every 2 to 4. 55 to 64: every 1 to 3. 65 and over: every 1 to 2 (American Academy of Ophthalmology)", "40 से कम: हर 5 से 10 साल। 40 से 54: हर 2 से 4। 55 से 64: हर 1 से 3। 65 और ऊपर: हर 1 से 2 (अमेरिकन एकेडमी ऑफ़ ऑफ़्थैल्मोलॉजी)", "40થી ઓછી: દર 5થી 10 વર્ષે. 40થી 54: દર 2થી 4. 55થી 64: દર 1થી 3. 65 અને વધુ: દર 1થી 2 (અમેરિકન એકેડેમી ઑફ ઑપ્થેલ્મોલૉજી)"),
  ("More often than the American advice, because diabetes is common here and often not known. This is our clinic's advice, not a national rule.", "अमेरिकी सलाह से ज़्यादा बार, क्योंकि यहाँ डायबिटीज़ आम है और अक्सर पता नहीं होती। यह हमारे क्लिनिक की सलाह है, राष्ट्रीय नियम नहीं।", "અમેરિકન સલાહ કરતાં વધારે વાર, કારણ કે અહીં ડાયાબિટીસ સામાન્ય છે અને ઘણી વાર ખબર હોતી નથી. આ અમારા ક્લિનિકની સલાહ છે, રાષ્ટ્રીય નિયમ નથી.")),
 (("How often with diabetes and a healthy retina?", "डायबिटीज़ हो पर रेटिना ठीक हो तो कितनी बार?", "ડાયાબિટીસ હોય પણ રેટિના સારો હોય તો કેટલી વાર?"),
  ("Every year (All India Ophthalmological Society and Vitreoretinal Society of India, 2021)", "हर साल (ऑल इंडिया ऑफ़्थैल्मोलॉजिकल सोसाइटी और विट्रियोरेटिनल सोसाइटी ऑफ़ इंडिया, 2021)", "દર વર્ષે (ઑલ ઇન્ડિયા ઑપ્થેલ્મોલૉજિકલ સોસાયટી અને વિટ્રિયોરેટિનલ સોસાયટી ઑફ ઇન્ડિયા, 2021)"),
  ("Every 1 to 2 years may be enough if the retina is normal and the sugar is well controlled (American Diabetes Association, 2026)", "रेटिना ठीक हो और शुगर काबू में हो तो हर 1 से 2 साल में काफ़ी हो सकता है (अमेरिकन डायबिटीज़ एसोसिएशन, 2026)", "રેટિના સારો હોય અને શુગર કાબૂમાં હોય તો દર 1થી 2 વર્ષે પૂરતું હોઈ શકે (અમેરિકન ડાયાબિટીસ એસોસિએશન, 2026)"),
  ("Every year.", "हर साल।", "દર વર્ષે.")),
]
SOURCES = [
 ("Government of India: guidelines for eye screening and retinopathy of prematurity in newborns, 2017", "https://nhm.assam.gov.in/sites/default/files/swf_utility_folder/departments/nhm_lipl_in_oid_6/menu/schemes/Final_ROP_Guidelines-Web_Optimized_0.pdf"),
 ("ROP screening in India, with the 2010 and 2017 criteria (journal article)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7093470"),
 ("American Academy of Pediatrics and others: screening premature infants for ROP, 2018", "https://www.ski.org/sites/default/files/publications/Screening%20Examination%20of%20Premature%20Infants%20for%20Retinopathy%20of%20Prematurity%2C%202018_0.pdf"),
 ("All India Ophthalmological Society: consensus on children's eye examination, glasses and lazy eye, 2020", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7003594"),
 ("All India Ophthalmological Society: childhood myopia guidelines, 2026 (news report)", "https://www.theweek.in/wire-updates/national/2026/05/18/spend-two-hours-outdoors-daily-say-guidelines-amid-rising-childhood-myopia.html"),
 ("Government of India: Rashtriya Bal Swasthya Karyakram 2.0, child health screening, 2026", "https://nhm.gov.in/images/pdf/programmes/RBSK/RBSK%202.0_Operational_Guidelines_2026_English.pdf"),
 ("American Academy of Ophthalmology and AAPOS: Pediatric Eye Evaluations, 2022", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10680450/"),
 ("AAPOS: vision screening by age", "https://aapos.org/glossary/vision-screening"),
 ("Indian Council of Medical Research: glaucoma, standard treatment workflow", "https://icmr.gov.in/icmrobject/uploads/STWs/1726569102_glaucoma.pdf"),
 ("American Academy of Ophthalmology: Comprehensive Adult Medical Eye Evaluation", "https://aao.org/preferred-practice-pattern/comprehensive-adult-medical-eye-evaluation-ppp"),
 ("All India Ophthalmological Society and Vitreoretinal Society of India: diabetic retinopathy screening, 2021", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7942107"),
 ("American Diabetes Association: Standards of Care, eye section, 2026", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12690177"),
 ("American Academy of Ophthalmology: hydroxychloroquine eye checks", "https://aao.org/eyenet/article/plaquenil-guidelines-point-out-new-risks"),
]

# ---------- page ----------
h2 = lambda i, t: '<h2 id="%s">%s</h2>\n' % (i, T(t))
def ages():
    o = ""
    for k, ic, age, due, body, links in AGES:
        b = ""
        for x in body:
            if x[0] == "!": b += '<div class="fe-note"><strong>%s</strong> %s</div>' % (T(x[1]), T(x[2]))
            else: b += "<p>%s</p>" % T(x)
        ln = '<p class="fe-links">%s</p>' % " ".join(link(*x) for x in links) if links else ""
        o += '<li class="fe-age" id="age-%s"><span class="fe-ic" aria-hidden="true"><span class="fa-solid %s"></span></span><div class="fe-body"><h3><span class="fe-yrs">%s</span><span class="fe-due">%s</span></h3>%s%s</div></li>\n' % (k, ic, T(age), T(due), b, ln)
    return '<ol class="fe-line">\n%s</ol>\n' % o
def risks(): return '<dl class="fe-risk">%s</dl>\n' % "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (T(a), T(b)) for a, b in RISK)
def diff():
    H = (("Question", "सवाल", "સવાલ"), ("In India", "भारत में", "ભારતમાં"), ("Abroad", "विदेश में", "વિદેશમાં"), ("What this page follows", "यह पेज क्या मानता है", "આ પેજ શું અનુસરે છે"))
    rows = "".join('<tr><th scope="row">%s</th>%s</tr>' % (T(r[0]), "".join('<td><b class="fe-lab">%s</b>%s</td>' % (T(H[i]), T(r[i])) for i in (1, 2, 3))) for r in DIFF)
    return '<table class="fe-diff"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>\n' % ("".join('<th scope="col">%s</th>' % T(x) for x in H), rows)
FORM = {
 "who": ("Name (you may leave it blank)", "नाम (खाली छोड़ सकते हैं)", "નામ (ખાલી રાખી શકો)"),
 "born": ("Born in", "जन्म", "જન્મ"),
 "last": ("Last full eye check by an eye doctor", "आँख के डॉक्टर से पिछली पूरी जाँच", "આંખના ડૉક્ટર પાસે છેલ્લી પૂરી તપાસ"),
 "tick": ("Tick what applies", "जो लागू हो उस पर टिक करें", "જે લાગુ પડે તેના પર ટિક કરો")}
TICKS = (("dm", ("Diabetes", "डायबिटीज़", "ડાયાબિટીસ")), ("gl", ("Glaucoma in a parent, brother or sister", "माता-पिता, भाई या बहन को काला मोतिया", "માતા-પિતા, ભાઈ કે બહેનને ઝામર")), ("hm", ("Minus number of 6 or more", "माइनस नंबर 6 या ज़्यादा", "માઇનસ નંબર 6 કે વધુ")),
         ("sp", ("A child who wears glasses", "चश्मा पहनने वाला बच्चा", "ચશ્માં પહેરતું બાળક")), ("rx", ("Long-term steroid or hydroxychloroquine", "लंबे समय से स्टेरॉयड या हाइड्रॉक्सीक्लोरोक्विन", "લાંબા સમયથી સ્ટેરૉઇડ કે હાઇડ્રોક્સીક્લોરોક્વિન")),
         ("cl", ("Contact lenses", "कॉन्टैक्ट लेंस", "કૉન્ટેક્ટ લેન્સ")), ("ed", ("Eye disease or eye operation already", "आँख की बीमारी या ऑपरेशन पहले से", "આંખનો રોગ કે ઓપરેશન પહેલેથી")), ("pt", ("Baby born early or small", "समय से पहले या कम वज़न का शिशु", "વહેલું કે ઓછા વજનનું બાળક")))
def planner():
    sel = lambda i, t: '<select id="%s" aria-label="%s"></select>' % (i, t)
    return ('<div class="fe-plan" id="fe-plan" hidden><form id="fe-form" autocomplete="off"><div class="fe-row"><label for="fe-name">%s</label><input id="fe-name" type="text" maxlength="30"></div>'
            '<fieldset class="fe-row"><legend>%s</legend><div class="fe-two">%s%s</div></fieldset><fieldset class="fe-row"><legend>%s</legend><div class="fe-two">%s%s</div></fieldset>'
            '<fieldset class="fe-ticks"><legend>%s</legend>%s</fieldset><p class="fe-msg" role="alert" id="fe-msg"></p><button type="submit" class="fe-btn">%s</button></form>'
            '<div class="fe-out"><h3 id="fe-outh">%s</h3><ul id="fe-list" aria-live="polite" aria-labelledby="fe-outh"></ul><p id="fe-empty">%s</p><p class="fe-acts" id="fe-acts" hidden><button type="button" class="fe-btn fe-ghost" id="fe-print">%s</button><button type="button" class="fe-btn fe-ghost" id="fe-clear">%s</button></p>'
            '<p class="fe-small">%s</p></div></div>\n<noscript><p>%s</p></noscript>\n') % (
        T(FORM["who"]), T(FORM["born"]), sel("fe-bm", "Month of birth"), sel("fe-by", "Year of birth"), T(FORM["last"]), sel("fe-lm", "Month of last check"), sel("fe-ly", "Year of last check"), T(FORM["tick"]),
        "".join('<label class="fe-tick"><input type="checkbox" value="%s"><span>%s</span></label>' % (k, T(t)) for k, t in TICKS), T(("Add to the plan", "योजना में जोड़ें", "યોજનામાં ઉમેરો")),
        T(("Your family's plan", "आपके परिवार की योजना", "તમારા પરિવારની યોજના")), T(("Add the first person. The date of the next check appears here.", "पहला नाम जोड़ें। अगली जाँच की तारीख यहाँ दिखेगी।", "પહેલી વ્યક્તિ ઉમેરો. આગલી તપાસની તારીખ અહીં દેખાશે.")),
        T(("Print the plan", "योजना छापें", "યોજના છાપો")), T(("Clear the plan", "योजना मिटाएँ", "યોજના ભૂંસો")),
        T(("The plan is kept only on this phone or computer. Nothing is sent to the clinic. A date from your own doctor always comes first.", "यह योजना केवल इसी फ़ोन या कंप्यूटर पर रहती है। क्लिनिक को कुछ नहीं भेजा जाता। आपके डॉक्टर की दी हुई तारीख हमेशा पहले मानें।", "આ યોજના ફક્ત આ ફોન કે કમ્પ્યુટર પર રહે છે. ક્લિનિકને કંઈ મોકલાતું નથી. તમારા ડૉક્ટરે આપેલી તારીખ હંમેશાં પહેલાં માનો.")),
        T(("The planner needs JavaScript. The ages above can be read without it.", "योजना के लिए JavaScript चाहिए। ऊपर की जानकारी उसके बिना भी पढ़ी जा सकती है।", "યોજના માટે JavaScript જોઈએ. ઉપરની માહિતી તેના વગર પણ વાંચી શકાય છે.")))
WA = "https://api.whatsapp.com/send?phone=917016912180&amp;text=Hello%2C%20I%20would%20like%20to%20book%20an%20eye%20check-up%20for%20my%20family."
def page():
    base = rd("child-eye-test-age-guide.html")
    head = base[:base.index('<section class="hero-wrap')].replace("nav-item dropdown active", "nav-item dropdown").replace("an%20eye%20check-up%20for%20my%20child", "an%20eye%20check-up%20for%20my%20family")
    foot = base[base.index('<footer class="ftco-footer">'):].replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")
    assert len(DESC) <= 165 and len(TITLE) <= 62
    h = re.sub(r"<title>.*?</title>", "<title>%s</title>" % e(TITLE), head, count=1)
    for a, v in (('name="description"', DESC), ('property="og:description"', DESC), ('name="twitter:description"', DESC), ('property="og:title"', TITLE), ('name="twitter:title"', TITLE)):
        h, n = re.subn(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, html.escape(v)), h, count=1); assert n, a
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/family-eye-health-card.jpg").replace(URL + "child-eye-test-age-guide.html", URL + SLUG)
    c = '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261228b">'; assert c in h
    early = ("<script>(function(d){var l;try{l=(location.search.match(/[?&]lang=(en|hi|gu)/)||[])[1]||localStorage.getItem('sg-lang')}catch(x){}"
             "if(l==='hi'||l==='gu'){d.setAttribute('data-sl',l);d.lang=l}})(document.documentElement)</script>\n")
    h = h.replace(c, c + '\n    <link rel="stylesheet" href="css/family-eyes.css?v=%s">\n    %s' % (VER, early))
    trail = [("index.html", ("Home", "मुखपृष्ठ", "મુખ્ય પેજ")), ("patientzone.html", ("Patients' Zone", "मरीज़ों के लिए", "દર્દીઓ માટે")), (SLUG, NAME)]
    ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n[0], "item": URL + ("" if u == "index.html" else u)} for i, (u, n) in enumerate(trail)]}
    wp = {"@context": "https://schema.org", "@type": "MedicalWebPage", "name": TITLE, "description": DESC, "url": URL + SLUG, "inLanguage": list(L), "isAccessibleForFree": True, "audience": {"@type": "PeopleAudience", "audienceType": "Patients and families"}, "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); z = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in (ld, wp)) + "  " + h[z:]
    cr = "".join('<span class="mr-2"><a href="%s">%s <i class="fa fa-chevron-right"></i></a></span> ' % (u, T(n)) for u, n in trail[:-1]) + "<span>%s</span>" % T(NAME)
    hero = ('<section class="hero-wrap hero-wrap-2" style="background-image: url(\'images/banner-3.jpg?v=20261124\');">\n      <div class="overlay"></div>\n      <div class="container">\n        <div class="row no-gutters slider-text align-items-end justify-content-center">\n'
            '          <div class="col-md-9 mb-5 text-center">\n            <p class="breadcrumbs mb-0">%s</p>\n            <h1 class="mb-0 bread">%s</h1>\n            <h2 class="mb-0 bread h3 fe-sub">%s</h2>\n'
            '            <div class="cr-hero-actions"><a class="cr-btn cr-btn-primary" href="#plan">%s</a><a class="cr-btn cr-btn-ghost" href="%s" target="_blank" rel="noopener">%s</a></div>\n          </div>\n        </div>\n      </div>\n    </section>\n') % (
            cr, T(NAME), T(SUB), T(("Make a family plan", "परिवार की योजना बनाएँ", "પરિવારની યોજના બનાવો")), WA, T(("Book on WhatsApp", "WhatsApp पर अपॉइंटमेंट", "WhatsApp પર અપોઇન્ટમેન્ટ")))
    bar = ('<div class="fe-bar no-print"><div class="fe-lang" role="group" aria-label="Language / भाषा / ભાષા"><button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="hi" lang="hi" aria-pressed="false">हिन्दी</button><button type="button" data-l="gu" lang="gu" aria-pressed="false">ગુજરાતી</button></div></div>\n')
    body = bar + '<p class="fe-lead">%s</p>\n' % T(LEAD)
    body += h2("ages", ("The check that is due at each age", "किस उम्र में कौन-सी जाँच", "કઈ ઉંમરે કઈ તપાસ")) + ages()
    body += '<p>%s %s</p>\n' % (T(("What happens at the visit:", "जाँच में क्या होता है:", "તપાસમાં શું થાય છે:")), link("eye-examination-explained.html", ("your eye check-up, step by step", "आँखों की जाँच, कदम दर कदम (अंग्रेज़ी में)", "આંખની તપાસ, પગલે પગલે (અંગ્રેજીમાં)")))
    body += h2("sooner", ("Who needs a check sooner or more often", "किसे जल्दी या ज़्यादा बार जाँच चाहिए", "કોને વહેલી કે વધારે વાર તપાસ જોઈએ")) + risks()
    body += '<div class="fe-urgent" id="urgent"><h2>%s</h2><ul>%s</ul><p>%s</p><p>%s</p></div>\n' % (T(("Do not wait for a yearly check: go the same day for", "सालाना जाँच का इंतज़ार न करें: इनमें उसी दिन दिखाएँ", "વાર્ષિક તપાસની રાહ ન જુઓ: આમાં તે જ દિવસે બતાવો")), "".join("<li>%s</li>" % T(x) for x in URGENT), T(STROKE),
        link(("eye-symptom-checker.html", "eye-symptom-checker-hindi.html", "eye-symptom-checker-gujarati.html"), ("Not sure how urgent it is? Use the symptom checker", "पता नहीं कितनी जल्दी है? लक्षण जाँचें", "કેટલું જલદી બતાવવું તે ખબર નથી? લક્ષણ તપાસો")))
    body += h2("plan", ("Make your family's plan", "अपने परिवार की योजना बनाएँ", "તમારા પરિવારની યોજના બનાવો")) + '<p>%s</p>\n' % T(("Add each person once. You get the month by which the next eye check is due.", "हर व्यक्ति को एक बार जोड़ें। अगली जाँच किस महीने तक करानी है, यह दिख जाएगा।", "દરેક વ્યક્તિને એક વાર ઉમેરો. આગલી તપાસ કયા મહિના સુધીમાં કરાવવી તે દેખાશે.")) + planner()
    body += h2("guidelines", ("Where guidelines differ", "जहाँ दिशानिर्देश अलग-अलग हैं", "જ્યાં માર્ગદર્શિકાઓ જુદી પડે છે")) + diff()
    body += '<details class="fe-src"><summary>%s</summary><ul lang="en">%s</ul></details>\n' % (T(("Guidelines used for this page", "इस पेज के लिए इस्तेमाल किए दिशानिर्देश", "આ પેજ માટે વપરાયેલી માર્ગદર્શિકાઓ")), "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (html.escape(u), e(t)) for t, u in SOURCES))
    body += '<div class="intl-contact no-print"><h3>%s</h3><p>%s</p><div class="intl-btns"><a class="intl-btn intl-wa" href="%s" target="_blank" rel="noopener"><span class="fa fa-whatsapp"></span> WhatsApp</a><a class="intl-btn intl-mail" href="tel:+917016912180"><span class="fa fa-phone"></span> +91 70169 12180</a></div></div>\n' % (
        T(("Bring the family together", "पूरा परिवार साथ आए", "આખો પરિવાર સાથે આવો")), T(("Tell us how many of you are coming and we will plan the time. Monday to Saturday, 10 am to 1 pm and 5 pm to 8 pm.", "बताएँ कि कितने लोग आएँगे, हम समय तय कर देंगे। सोमवार से शनिवार, सुबह 10 से 1 और शाम 5 से 8 बजे।", "કેટલા લોકો આવશો તે જણાવો, અમે સમય ગોઠવીશું. સોમવારથી શનિવાર, સવારે 10થી 1 અને સાંજે 5થી 8.")), WA)
    body += '<p class="fe-small">%s</p>\n' % T(("This page is general information and does not replace an examination.", "यह पेज सामान्य जानकारी है और जाँच की जगह नहीं लेता।", "આ પેજ સામાન્ય માહિતી છે અને તપાસની જગ્યા લેતું નથી."))
    k = '<script src="js/site-extras.js'; assert k in foot
    wr(SLUG, h + hero + '\n<section class="ftco-section intl-page pt-4">\n<div class="container fe">\n' + body + "</div>\n</section>\n" + foot.replace(k, '<script src="js/family-eyes.js?v=%s" defer></script>\n' % VER + k, 1))

# ---------- links on other pages ----------
A, Z = "<!-- fe:ptr -->", "<!-- /fe:ptr -->"
BK = {  # Bright Kids age page: anchor here, the check that is due
 "bright-kids-corner": ("", ("Which eye check is due at each age, for the whole family.", "पूरे परिवार के लिए: किस उम्र में कौन-सी आँख की जाँच।", "આખા પરિવાર માટે: કઈ ઉંમરે કઈ આંખની તપાસ.")),
 "bright-kids-0-3-years": ("#age-baby", None), "bright-kids-3-5-years": ("#age-preschool", None), "bright-kids-5-8-years": ("#age-school", None), "bright-kids-8-12-years": ("#age-teen", None),
 "bright-kids-12-15-years": ("#age-teen", None), "bright-kids-15-18-years": ("#age-teen", None), "bright-kids-18-20-years": ("#age-young", None)}
DUE = {"#age-" + a[0]: a[3] for a in AGES}
DUE["#age-young"] = ("About every 2 years, or every year with contact lenses.", "लगभग हर 2 साल में, या कॉन्टैक्ट लेंस हों तो हर साल।", "આશરે દર 2 વર્ષે, કે કૉન્ટેક્ટ લેન્સ હોય તો દર વર્ષે.")
HEADS = ("Eye check at this age", "इस उम्र में आँख की जाँच", "આ ઉંમરે આંખની તપાસ")
OPEN = ("See the family plan", "परिवार की योजना देखें", "પરિવારની યોજના જુઓ")
def strip(slug, i, anchor, text, head):
    q = "" if i == 0 else "?lang=" + L[i]
    return ('%s<div class="container no-print" lang="%s"><div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;background:#FBEFE4;border-top:4px solid #A7430A;border-radius:0 0 10px 10px;padding:20px 24px;margin:0 0 40px">'
            '<p style="margin:0;flex:1 1 260px;color:#3A2A20"><strong style="color:#8A3608">%s</strong><br>%s</p><a href="%s%s%s" style="background:#A7430A;color:#fff;border-radius:6px;padding:12px 20px;font-weight:600">%s</a></div></div>%s\n') % (A, L[i], e(head), e(text), SLUG, q, anchor, e(OPEN[i]), Z)
def clean(t): return re.sub(re.escape(A) + ".*?" + re.escape(Z) + "\n?", "", t, flags=re.S)
def pointers():
    n = 0
    for slug, (anchor, text) in BK.items():
        for i, suf in enumerate(("", "-hindi", "-gujarati")):
            p = slug + suf + ".html"; t = clean(rd(p)); k = "<!-- sn:ptr -->" if "<!-- sn:ptr -->" in t else '<footer class="ftco-footer">'
            assert t.count(k) == 1, (p, k)
            s = strip(p, i, anchor, (text or DUE[anchor])[i], NAME[i] if text else HEADS[i])
            wr(p, t.replace(k, s + k)); n += 1
    for p, k in (("child-eye-test-age-guide.html", '<h3 class="intl-h">See an eye doctor sooner if you notice</h3>'), ("eye-examination-explained.html", '<h3 class="intl-h">Frequently asked questions</h3>')):
        t = clean(rd(p)); assert t.count(k) == 1, p
        wr(p, t.replace(k, A + '<p style="font-size:16px;background:#FBEFE4;padding:10px 14px;border-radius:8px"><strong>For the whole family:</strong> <a href="%s">Family Eye Health</a> shows the check due at each age, from newborn to grandparents, in English, Hindi and Gujarati.</p>%s\n' % (SLUG, Z) + k)); n += 1
    t = rd("patientzone.html"); k = '<a class="intl-card" href="child-eye-test-age-guide.html">'
    if SLUG not in t:
        assert t.count(k) == 1
        wr("patientzone.html", t.replace(k, '<a class="intl-card" href="%s"><strong>Family Eye Health</strong><span>Which eye check is due at each age, from newborn to grandparents, in English, Hindi and Gujarati</span></a>\n          ' % SLUG + k))
    t = rd("sitemap.xml")
    if SLUG not in t: wr("sitemap.xml", t.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>" % (URL, SLUG, DAY)))
    s = json.loads(rd("site-search/search-index.json")); s = [x for x in s if x["url"] != SLUG] + [{"title": TITLE.replace(" | Sadbhaav", ""), "url": SLUG, "desc": DESC}]
    wr("site-search/search-index.json", json.dumps(s, ensure_ascii=False, indent=1))
    return n
page(); print("built", SLUG, "and", pointers(), "pointers")
