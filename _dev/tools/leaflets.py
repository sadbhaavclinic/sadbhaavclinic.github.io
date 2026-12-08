"""Printable one-page A4 leaflets (English, Gujarati, Hindi), rendered to PDF with Chrome."""
import os, segno, io, base64
from playwright.sync_api import sync_playwright
F = '/home/claude/work/fonts/node_modules/@fontsource'
OUT = '/home/claude/work/leaflets'; os.makedirs(OUT, exist_ok=True)
SITE = '/home/claude/site/sad website copy 12/images'

def font(path): return 'data:font/woff2;base64,' + base64.b64encode(open(path, 'rb').read()).decode()
FACES = f'''
@font-face{{font-family:NS;font-weight:400;src:url({font(F+'/noto-sans/files/noto-sans-latin-400-normal.woff2')})}}
@font-face{{font-family:NS;font-weight:700;src:url({font(F+'/noto-sans/files/noto-sans-latin-700-normal.woff2')})}}
@font-face{{font-family:NG;font-weight:400;src:url({font(F+'/noto-sans-gujarati/files/noto-sans-gujarati-gujarati-400-normal.woff2')})}}
@font-face{{font-family:NG;font-weight:700;src:url({font(F+'/noto-sans-gujarati/files/noto-sans-gujarati-gujarati-700-normal.woff2')})}}
@font-face{{font-family:ND;font-weight:400;src:url({font(F+'/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-400-normal.woff2')})}}
@font-face{{font-family:ND;font-weight:700;src:url({font(F+'/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-700-normal.woff2')})}}
'''
def qr(url):
    b = io.BytesIO(); segno.make(url, error='m').save(b, kind='svg', scale=3, border=1, dark='#5B2410'); return 'data:image/svg+xml;base64,' + base64.b64encode(b.getvalue()).decode()

CSS = '''@page{size:A4;margin:0}
*{box-sizing:border-box}body{margin:0;font-family:NS,NG,ND,sans-serif;color:#2b211c;font-size:10.6pt;line-height:1.42}
.pg{width:210mm;height:297mm;padding:11mm 12mm 0;position:relative;overflow:hidden}
.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #C9530C;padding-bottom:6px;margin-bottom:8px}
.brand{font-weight:700;color:#5B2410;font-size:12pt}.brand small{display:block;font-weight:400;color:#6b5547;font-size:8.6pt}
h1{font-size:19pt;line-height:1.2;margin:2px 0 2px;color:#5B2410}.sub{color:#6b5547;margin:0 0 8px;font-size:1em}
.cols{column-count:2;column-gap:8mm}
.box{break-inside:avoid;border:1px solid #F1DCCB;background:#FFF8F2;border-radius:8px;padding:6px 9px;margin:0 0 6px}
.box h2{font-size:1.1em;margin:0 0 3px;color:#7A3212}
.box ul,.box ol{margin:0;padding-left:15px}.box li{margin:1.5px 0}
.flag{break-inside:avoid;border:2px solid #C9530C;background:#fff;border-radius:8px;padding:6px 9px;margin:0 0 6px}
.flag h2{font-size:1.1em;margin:0 0 3px;color:#B23A05}.flag ul,.flag ol{margin:0;padding-left:15px}.flag li{margin:1.5px 0}
table{width:100%;border-collapse:collapse;font-size:.9em}td{height:1.7em}td,th{border:1px solid #E7CDB8;padding:2px 4px;text-align:left;vertical-align:top}th{background:#F6E6D9}
.ft{position:absolute;left:12mm;right:12mm;bottom:8mm;border-top:2px solid #C9530C;padding-top:5px;display:flex;gap:10px;align-items:center;font-size:8.9pt;color:#3b2f28}
.ft img{width:22mm;height:22mm}.ft b{color:#5B2410}
.note{font-size:8.4pt;color:#6b5547;margin-top:2px}
'''
ADDR = {'en': 'SF 5-6, Second Floor, Palladium Business Hub, opposite PVR Cinema, above Pantaloons, Visat–Gandhinagar Highway, Motera, Ahmedabad 382424',
        'gu': 'SF 5-6, બીજો માળ, પેલેડિયમ બિઝનેસ હબ, PVR સિનેમાની સામે, પેન્ટાલૂન્સની ઉપર, વિસત–ગાંધીનગર હાઇવે, મોટેરા, અમદાવાદ 382424',
        'hi': 'SF 5-6, दूसरी मंज़िल, पैलेडियम बिज़नेस हब, PVR सिनेमा के सामने, पैंटालून्स के ऊपर, विसत–गांधीनगर हाईवे, मोटेरा, अहमदाबाद 382424'}
HRS = {'en': 'Mon–Sat 10 am–1 pm and 5–8 pm · Sunday closed', 'gu': 'સોમ–શનિ સવારે 10–1 અને સાંજે 5–8 · રવિવારે બંધ', 'hi': 'सोम–शनि सुबह 10–1 और शाम 5–8 · रविवार बंद'}
CALL = {'en': 'Call / WhatsApp', 'gu': 'ફોન / WhatsApp', 'hi': 'फ़ोन / WhatsApp'}
DISC = {'en': 'General information only; it does not replace advice from your own doctor. Reviewed by Dr Dhaval Patel, MD (AIIMS, New Delhi).',
        'gu': 'ફક્ત સામાન્ય માહિતી; તમારા ડૉક્ટરની સલાહનું સ્થાન લેતી નથી. ડૉ. ધવલ પટેલ, MD (AIIMS, નવી દિલ્હી) દ્વારા સમીક્ષિત.',
        'hi': 'केवल सामान्य जानकारी; आपके डॉक्टर की सलाह की जगह नहीं। डॉ. धवल पटेल, MD (AIIMS, नई दिल्ली) द्वारा समीक्षित।'}
BR = {'en': ('Sadbhaav Eye &amp; Dental Clinic', 'Dr Dhaval Patel, MD (AIIMS, New Delhi) · Dr Dhara Patel, MDS (Endodontics)'),
      'gu': ('સદભાવ આઈ એન્ડ ડેન્ટલ ક્લિનિક', 'ડૉ. ધવલ પટેલ, MD (AIIMS, નવી દિલ્હી) · ડૉ. ધારા પટેલ, MDS (એન્ડોડોન્ટિક્સ)'),
      'hi': ('सद्भाव आई एंड डेंटल क्लिनिक', 'डॉ. धवल पटेल, MD (AIIMS, नई दिल्ली) · डॉ. धारा पटेल, MDS (एंडोडॉन्टिक्स)')}

def page(lang, title, sub, body, url):
    n, s = BR[lang]
    return f'''<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8"><style>{FACES}{CSS}</style></head><body><div class="pg">
<div class="hd"><div class="brand">{n}<small>{s}</small></div><div class="brand" style="text-align:right">sadbhaavclinic.com<small>+91 70169 12180</small></div></div>
<h1>{title}</h1><p class="sub">{sub}</p><div class="cols">{body}</div>
<div class="ft"><img src="{qr(url)}" alt=""><div><b>{n}</b><br>{ADDR[lang]}<br>{HRS[lang]} · {CALL[lang]}: <b>+91 70169 12180</b> · sadbhaavclinic@gmail.com<div class="note">{DISC[lang]}</div></div></div>
</div></body></html>'''

def box(h, items, ordered=False, cls='box'):
    tag = 'ol' if ordered else 'ul'
    return f'<div class="{cls}"><h2>{h}</h2><{tag}>' + ''.join(f'<li>{i}</li>' for i in items) + f'</{tag}></div>'

L = {}
# ---------- after eye surgery ----------
L['after-eye-surgery-care'] = {
 'en': ('After eye surgery: care at home', 'For patients and family carers after cataract or other eye surgery. Always follow your own surgeon’s instructions if they differ.',
   box('Putting in eye drops', ['Wash your hands.', 'Tilt the head back and look up.', 'Pull the lower lid down gently to make a small pocket.', 'Put <b>one drop</b> in the pocket; do not let the bottle touch the eye.', 'Close the eye gently for 1–2 minutes; press lightly on the inner corner.', 'Wait <b>5 minutes</b> between different drops. Drops before ointment.', 'Shake white (milky) drops before use.'], True) +
   '<div class="box"><h2>My drop chart</h2><table><tr><th>Drop</th><th>Times a day</th><th>Until</th></tr><tr><td>&nbsp;</td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td></tr></table><p class="note">Set phone alarms. Do not stop steroid drops suddenly unless told.</p></div>' +
   box('Do', ['Wear the eye shield at night (usually the first week).', 'Clean the closed lids with cooled boiled water and clean cotton, inner corner outwards.', 'Wear dark glasses outdoors.', 'Walk, read, watch TV and eat normally.', 'Continue usual medicines (diabetes, blood pressure, blood thinners) unless told otherwise.']) +
   box('Avoid', ['Rubbing or pressing the eye.', 'Water splashing into the eye; swimming for 2–4 weeks.', 'Dust, smoke and wind for 1–2 weeks.', 'Heavy lifting and long head-down bending for about a week.', 'Eye make-up and kajal for 2–4 weeks.', 'Driving until your surgeon says your vision is adequate.']) +
   box('Call the clinic the same day if', ['<b>pain is increasing</b>', '<b>vision is getting worse</b> instead of better', '<b>redness or swelling is increasing</b>', 'there is yellow or green sticky discharge', 'there is nausea or vomiting with eye pain', 'new floaters, flashes or a curtain over vision appear', 'the operated eye is injured'], cls='flag') +
   box('When you call, tell us', ['Patient’s name and registered phone number', 'Which eye, which operation, and the date', 'The main problem and when it started', 'Vision today compared with yesterday', 'Which drops, and when the last dose was given', 'Diabetes, blood thinners, fever'], True), 'https://www.sadbhaavclinic.com/caring-for-parent-after-eye-surgery.html'),
 'gu': ('આંખના ઓપરેશન પછી ઘરે સંભાળ', 'મોતિયા કે બીજા આંખના ઓપરેશન પછી દર્દી અને સંભાળ રાખનાર માટે. તમારા સર્જનની સૂચના જુદી હોય તો તે જ માનો.',
   box('આંખમાં ટીપાં કેવી રીતે નાખવાં', ['હાથ ધોવો.', 'માથું પાછળ નમાવો અને ઉપર જુઓ.', 'નીચેનું પોપચું હળવેથી નીચે ખેંચીને ખિસ્સું બનાવો.', 'ખિસ્સામાં <b>એક ટીપું</b> નાખો; બોટલ આંખને ન અડે.', '1–2 મિનિટ આંખ હળવેથી બંધ રાખો; અંદરના ખૂણે હળવું દબાવો.', 'જુદાં ટીપાં વચ્ચે <b>5 મિનિટ</b> રાહ જુઓ. મલમ ટીપાં પછી.', 'સફેદ (દૂધ જેવાં) ટીપાં વાપરતાં પહેલાં હલાવો.'], True) +
   '<div class="box"><h2>મારાં ટીપાંનો ચાર્ટ</h2><table><tr><th>ટીપું</th><th>દિવસમાં કેટલી વાર</th><th>ક્યાં સુધી</th></tr><tr><td>&nbsp;</td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td></tr></table><p class="note">ફોનમાં અલાર્મ મૂકો. ડૉક્ટર ન કહે ત્યાં સુધી સ્ટીરોઇડ ટીપાં અચાનક બંધ ન કરો.</p></div>' +
   box('કરો', ['રાત્રે આંખ પર શિલ્ડ પહેરો (સામાન્ય રીતે પહેલું અઠવાડિયું).', 'બંધ પોપચાં ઉકાળીને ઠંડા કરેલા પાણી અને ચોખ્ખા રૂથી, અંદરથી બહાર તરફ સાફ કરો.', 'બહાર કાળાં ચશ્માં પહેરો.', 'ચાલવું, વાંચવું, ટીવી અને સામાન્ય ભોજન કરી શકાય.', 'ડાયાબિટીસ, બ્લડ પ્રેશર, લોહી પાતળું કરવાની દવા ડૉક્ટર ના ન કહે ત્યાં સુધી ચાલુ રાખો.']) +
   box('ન કરો', ['આંખ ચોળવી કે દબાવવી.', 'આંખમાં પાણી છાંટવું; 2–4 અઠવાડિયાં તરવું.', '1–2 અઠવાડિયાં ધૂળ, ધુમાડો, પવન.', 'આશરે એક અઠવાડિયું ભારે વજન ઊંચકવું, લાંબો સમય માથું નીચું રાખવું.', '2–4 અઠવાડિયાં આંખનો મેક-અપ અને કાજળ.', 'સર્જન ન કહે ત્યાં સુધી વાહન ચલાવવું.']) +
   box('આ થાય તો એ જ દિવસે ક્લિનિકને ફોન કરો', ['<b>દુખાવો વધતો જાય</b>', 'નજર સુધરવાને બદલે <b>વધુ ઝાંખી</b> થાય', '<b>લાલાશ કે સોજો વધે</b>', 'પીળું કે લીલું ચીકણું પરુ', 'આંખના દુખાવા સાથે ઊબકા કે ઊલટી', 'નવા ફ્લોટર્સ, ઝબકારા કે નજર પર પડદો', 'ઓપરેશનવાળી આંખમાં ઈજા'], cls='flag') +
   box('ફોન કરો ત્યારે જણાવો', ['દર્દીનું નામ અને નોંધાયેલો ફોન નંબર', 'કઈ આંખ, કયું ઓપરેશન, કઈ તારીખ', 'મુખ્ય તકલીફ અને ક્યારથી', 'ગઈકાલની સરખામણીમાં આજની નજર', 'કયાં ટીપાં અને છેલ્લું ટીપું ક્યારે', 'ડાયાબિટીસ, લોહી પાતળું કરવાની દવા, તાવ'], True), 'https://www.sadbhaavclinic.com/caring-for-parent-after-eye-surgery-gujarati.html'),
 'hi': ('आँख के ऑपरेशन के बाद घर पर देखभाल', 'मोतियाबिंद या दूसरे आँख के ऑपरेशन के बाद मरीज़ और देखभाल करने वालों के लिए। आपके सर्जन की सलाह अलग हो तो वही मानें।',
   box('आँख में दवा कैसे डालें', ['हाथ धोएँ।', 'सिर पीछे झुकाएँ और ऊपर देखें।', 'निचली पलक धीरे से नीचे खींचकर जेब बनाएँ।', 'जेब में <b>एक बूँद</b> डालें; बोतल आँख को न छुए।', '1–2 मिनट आँख धीरे से बंद रखें; अंदर के कोने पर हल्का दबाएँ।', 'अलग दवाओं के बीच <b>5 मिनट</b> रुकें। मलहम बूँदों के बाद।', 'सफ़ेद (दूधिया) दवा डालने से पहले हिलाएँ।'], True) +
   '<div class="box"><h2>मेरी दवा का चार्ट</h2><table><tr><th>दवा</th><th>दिन में कितनी बार</th><th>कब तक</th></tr><tr><td>&nbsp;</td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td></tr></table><p class="note">फ़ोन में अलार्म लगाएँ। डॉक्टर के कहे बिना स्टेरॉयड दवा अचानक बंद न करें।</p></div>' +
   box('करें', ['रात में आँख पर शील्ड लगाएँ (आम तौर पर पहला हफ़्ता)।', 'बंद पलकों को उबालकर ठंडे किए पानी और साफ़ रुई से, अंदर से बाहर की ओर साफ़ करें।', 'बाहर काला चश्मा पहनें।', 'चलना, पढ़ना, टीवी और सामान्य भोजन कर सकते हैं।', 'डायबिटीज़, ब्लड प्रेशर, खून पतला करने की दवा डॉक्टर के मना करने तक जारी रखें।']) +
   box('न करें', ['आँख मलना या दबाना।', 'आँख में पानी के छींटे; 2–4 हफ़्ते तैरना।', '1–2 हफ़्ते धूल, धुआँ, तेज़ हवा।', 'लगभग एक हफ़्ता भारी वज़न उठाना, देर तक सिर नीचे झुकाना।', '2–4 हफ़्ते आँख का मेकअप और काजल।', 'सर्जन के कहने तक गाड़ी चलाना।']) +
   box('ऐसा हो तो उसी दिन क्लिनिक को फ़ोन करें', ['<b>दर्द बढ़ता जाए</b>', 'नज़र सुधरने की बजाय <b>और धुंधली</b> हो', '<b>लाली या सूजन बढ़े</b>', 'पीला या हरा चिपचिपा मवाद', 'आँख के दर्द के साथ जी मिचलाना या उल्टी', 'नए फ्लोटर्स, चमक या नज़र पर पर्दा', 'ऑपरेशन वाली आँख में चोट'], cls='flag') +
   box('फ़ोन करें तो बताएँ', ['मरीज़ का नाम और दर्ज फ़ोन नंबर', 'कौन-सी आँख, कौन-सा ऑपरेशन, कब', 'मुख्य तकलीफ़ और कब से', 'कल की तुलना में आज की नज़र', 'कौन-सी दवाएँ और आख़िरी खुराक कब', 'डायबिटीज़, खून पतला करने की दवा, बुखार'], True), 'https://www.sadbhaavclinic.com/caring-for-parent-after-eye-surgery-hindi.html')}

# ---------- your first visit ----------
L['your-first-visit'] = {
 'en': ('Your first visit to Sadbhaav', 'What to expect and what to bring, for the eye and dental departments, and how to find us.',
   box('Eye department', ['Allow <b>1½–2 hours</b> for a first full eye check.', 'Dilating drops blur near vision for 4–6 hours: <b>do not drive yourself home</b>; bring sunglasses and a companion.', 'Bring your current glasses (and contact lens details), old reports and scans, and a list of all medicines, especially blood thinners, diabetes and prostate medicines.', 'Contact lens wearers coming for a glasses, LASIK or cataract check: ask how many days to leave lenses out first.', 'Fees for the consultation and any test are told to you before anything is done.']) +
   box('Dental department', ['Allow <b>30–60 minutes</b> for a first check-up; an X-ray may be needed.', 'Bring old dental X-rays and a list of medicines, especially blood thinners, diabetes and blood pressure medicines, and bisphosphonates.', 'Tell the dentist if you are pregnant, have a heart condition, diabetes or a bleeding problem, or have reacted to a numbing injection.', 'Eat normally and brush before you come.', 'Your treatment plan and cost are explained before we start.']) +
   box('How to reach us', ['<b>Palladium Business Hub</b>, Visat–Gandhinagar Highway, Motera, <b>opposite PVR Cinema</b>.', 'Clinic on the <b>second floor, above Pantaloons</b> (SF 5-6). Take any of the building’s <b>three lifts</b>.', '<b>Free parking</b> in Palladium’s two basements.', 'By auto or cab, ask for “Palladium, opposite PVR, Motera”.', 'Need wheelchair help? Call before you arrive and our staff will meet you.']) +
   box('Go to an eye emergency the same day for', ['sudden loss of vision', 'a painful red eye', 'new flashes, a shower of floaters or a curtain over vision', 'any eye injury; for a chemical splash, rinse with clean water for 15–20 minutes first'], cls='flag'), 'https://www.sadbhaavclinic.com/contactus.html#how-to-reach'),
 'gu': ('સદભાવ ક્લિનિકની તમારી પહેલી મુલાકાત', 'આંખ અને દાંત વિભાગમાં શું થાય, શું સાથે લાવવું અને અમારા સુધી કેવી રીતે પહોંચવું.',
   box('આંખ વિભાગ', ['પહેલી પૂરી આંખની તપાસ માટે <b>1½–2 કલાક</b> રાખો.', 'કીકી પહોળી કરવાનાં ટીપાંથી 4–6 કલાક નજીકનું ઝાંખું દેખાય: <b>જાતે વાહન ચલાવીને ઘરે ન જાઓ</b>; સનગ્લાસ અને સાથીદાર લાવો.', 'હાલના ચશ્મા (અને કૉન્ટેક્ટ લેન્સની વિગત), જૂના રિપોર્ટ અને બધી દવાઓની યાદી લાવો, ખાસ કરીને લોહી પાતળું કરવાની, ડાયાબિટીસ અને પ્રોસ્ટેટની દવા.', 'કૉન્ટેક્ટ લેન્સ પહેરતા હો અને ચશ્મા, LASIK કે મોતિયાની તપાસ માટે આવો તો પહેલાં કેટલા દિવસ લેન્સ ન પહેરવા તે પૂછી લો.', 'કન્સલ્ટેશન અને કોઈ પણ તપાસની ફી તપાસ પહેલાં જણાવાય છે.']) +
   box('દાંત વિભાગ', ['પહેલી તપાસ માટે <b>30–60 મિનિટ</b> રાખો; એક્સ-રેની જરૂર પડી શકે.', 'જૂના દાંતના એક્સ-રે અને દવાઓની યાદી લાવો, ખાસ કરીને લોહી પાતળું કરવાની, ડાયાબિટીસ, બ્લડ પ્રેશર અને હાડકાં મજબૂત કરવાની (બિસ્ફોસ્ફોનેટ) દવા.', 'ગર્ભાવસ્થા, હૃદયરોગ, ડાયાબિટીસ, લોહી ન અટકવાની તકલીફ કે સુન્ન કરવાના ઇન્જેક્શનથી રિએક્શન થયું હોય તો જણાવો.', 'સામાન્ય ભોજન કરીને અને બ્રશ કરીને આવો.', 'સારવાર શરૂ કરતાં પહેલાં પ્લાન અને ખર્ચ સમજાવાય છે.']) +
   box('અમારા સુધી કેવી રીતે પહોંચવું', ['મોટેરા, વિસત–ગાંધીનગર હાઇવે પર <b>પેલેડિયમ બિઝનેસ હબ</b>, <b>PVR સિનેમાની સામે</b>.', 'ક્લિનિક <b>બીજા માળે, પેન્ટાલૂન્સની ઉપર</b> (SF 5-6). બિલ્ડિંગની <b>ત્રણ લિફ્ટ</b>માંથી કોઈ પણ લો.', 'પેલેડિયમનાં બે બેઝમેન્ટમાં <b>મફત પાર્કિંગ</b>.', 'રિક્ષા કે કેબમાં કહો: “પેલેડિયમ, PVR ની સામે, મોટેરા”.', 'વ્હીલચેરની મદદ જોઈએ તો આવતા પહેલાં ફોન કરો; અમારો સ્ટાફ નીચે મળશે.']) +
   box('આ હોય તો એ જ દિવસે આંખની ઇમર્જન્સીમાં જાઓ', ['અચાનક નજર જવી', 'દુખતી લાલ આંખ', 'નવા ઝબકારા, ઘણાં ટપકાં કે નજર પર પડદો', 'કોઈ પણ આંખની ઈજા; કેમિકલ પડ્યું હોય તો પહેલાં 15–20 મિનિટ ચોખ્ખા પાણીથી ધુઓ'], cls='flag'), 'https://www.sadbhaavclinic.com/contactus.html#how-to-reach'),
 'hi': ('सद्भाव क्लिनिक में आपकी पहली मुलाक़ात', 'आँख और दाँत विभाग में क्या होता है, क्या साथ लाएँ और हम तक कैसे पहुँचें।',
   box('आँख विभाग', ['पहली पूरी आँख जाँच के लिए <b>1½–2 घंटे</b> रखें।', 'पुतली फैलाने की दवा से 4–6 घंटे पास का धुंधला दिखता है: <b>खुद गाड़ी चलाकर घर न जाएँ</b>; धूप का चश्मा और साथी लाएँ।', 'मौजूदा चश्मा (और कॉन्टैक्ट लेंस की जानकारी), पुरानी रिपोर्ट और सभी दवाओं की सूची लाएँ, खासकर खून पतला करने की, डायबिटीज़ और प्रोस्टेट की दवा।', 'कॉन्टैक्ट लेंस पहनते हैं और चश्मा, LASIK या मोतियाबिंद जाँच के लिए आ रहे हैं तो पूछ लें कि कितने दिन पहले लेंस बंद करने हैं।', 'परामर्श और किसी भी जाँच की फ़ीस पहले बताई जाती है।']) +
   box('दाँत विभाग', ['पहली जाँच के लिए <b>30–60 मिनट</b> रखें; एक्स-रे की ज़रूरत पड़ सकती है।', 'पुराने दाँत के एक्स-रे और दवाओं की सूची लाएँ, खासकर खून पतला करने की, डायबिटीज़, ब्लड प्रेशर और हड्डी मज़बूत करने की (बिसफ़ॉस्फ़ोनेट) दवा।', 'गर्भावस्था, दिल की बीमारी, डायबिटीज़, खून न रुकने की समस्या या सुन्न करने के इंजेक्शन से रिएक्शन हुआ हो तो बताएँ।', 'सामान्य भोजन करके और ब्रश करके आएँ।', 'इलाज शुरू करने से पहले प्लान और ख़र्च समझाया जाता है।']) +
   box('हम तक कैसे पहुँचें', ['मोटेरा, विसत–गांधीनगर हाईवे पर <b>पैलेडियम बिज़नेस हब</b>, <b>PVR सिनेमा के सामने</b>।', 'क्लिनिक <b>दूसरी मंज़िल पर, पैंटालून्स के ऊपर</b> (SF 5-6)। बिल्डिंग की <b>तीन लिफ़्ट</b> में से कोई भी लें।', 'पैलेडियम के दो बेसमेंट में <b>मुफ़्त पार्किंग</b>।', 'ऑटो या कैब में कहें: “पैलेडियम, PVR के सामने, मोटेरा”।', 'व्हीलचेयर की मदद चाहिए तो आने से पहले फ़ोन करें; हमारा स्टाफ़ नीचे मिलेगा।']) +
   box('ऐसा हो तो उसी दिन आँख की इमरजेंसी में जाएँ', ['अचानक नज़र जाना', 'दर्द वाली लाल आँख', 'नई चमक, बहुत सारे धब्बे या नज़र पर पर्दा', 'आँख में कोई भी चोट; केमिकल गया हो तो पहले 15–20 मिनट साफ़ पानी से धोएँ'], cls='flag'), 'https://www.sadbhaavclinic.com/contactus.html#how-to-reach')}

SUF = {'en': '', 'gu': '-gujarati', 'hi': '-hindi'}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = b.new_page()
    for key, langs in L.items():
        for lang, (title, sub, body, url) in langs.items():
            h = page(lang, title, sub, body, url)
            hp = f'{OUT}/{key}{SUF[lang]}.html'; open(hp, 'w', encoding='utf-8').write(h)
            pg.goto('file://' + hp); pg.wait_for_timeout(200)
            for fs in [13.2,12.8,12.4,12.0,11.6,11.2,10.8,10.4]:
                pg.evaluate(f"document.body.style.fontSize='{fs}pt'")
                ok = pg.evaluate("(()=>{const c=document.querySelector('.cols'),f=document.querySelector('.ft');const last=[...c.children].map(e=>e.getBoundingClientRect().bottom);return c.scrollWidth<=c.clientWidth+2 && Math.max(...last) < f.getBoundingClientRect().top-12})()")
                if ok: break
            print('font', fs)
            ov = pg.evaluate("(()=>{const p=document.querySelector('.pg'),c=document.querySelector('.cols'),f=document.querySelector('.ft');return [c.getBoundingClientRect().bottom, f.getBoundingClientRect().top, c.scrollWidth>c.clientWidth+2]})()")
            out = f'leaflet-{key}{SUF[lang]}.pdf'
            pg.pdf(path=f'{OUT}/{out}', format='A4', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
            pg.screenshot(path=f'{OUT}/{out}.png', full_page=True)
            print(out, 'content bottom', round(ov[0]), 'footer top', round(ov[1]), 'overflow-x', ov[2])
    b.close()
