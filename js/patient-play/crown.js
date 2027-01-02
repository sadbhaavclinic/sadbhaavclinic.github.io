/* Dental crown for patients. Facts must agree with dental-crowns-bridges.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var M = d.M;
PP.add('crown', {
  title: ['Dental crown (cap)', 'दाँत की कैप (क्राउन)', 'દાંતની કેપ (ક્રાઉન)'],
  line: ['How a weak tooth is covered and protected', 'कमज़ोर दाँत को कैसे ढककर बचाया जाता है', 'નબળા દાંતને કેવી રીતે ઢાંકીને બચાવાય છે'],
  cover: [3, .5],
  steps: [
  [10, ['Why a crown is needed', 'कैप की ज़रूरत क्यों है', 'કેપની જરૂર કેમ છે'],
    ['A tooth can become weak after a large filling, a crack or a root canal. A crown is a strong cover that fits over the whole tooth, so that it does not break when you chew.',
     'बड़ी फिलिंग, दरार या रूट कैनाल के बाद दाँत कमज़ोर हो सकता है। कैप पूरे दाँत पर बैठने वाला मज़बूत कवर है, ताकि चबाते समय दाँत न टूटे।',
     'મોટી ફિલિંગ, તિરાડ કે રૂટ કેનાલ પછી દાંત નબળો થઈ શકે. કેપ આખા દાંત પર બેસતું મજબૂત કવર છે, જેથી ચાવતી વખતે દાંત ન તૂટે.'], 0, 0,
    [[452, 180, 640, 50, ['Crack', 'दरार', 'તિરાડ'], .5], [380, 140, 160, 50, ['Large filling', 'बड़ी फिलिंग', 'મોટી ફિલિંગ'], .15]],
    function (p) { var k = sg(p, .35, .6); return d.jaw(d.molar({ on: pa('M-56-146C-60-104-34-80 0-80C26-80 32-110 28-142C10-132-34-140-56-146Z', '#AEBDC4', { stroke: '#8497A0', 'stroke-width': 2 }) + ln('M44-150L54-118L44-92L56-60L48-30', '#5B3A22', 5, { 'stroke-dasharray': '140', 'stroke-dashoffset': n(140 * (1 - k)) }) }), 0) }],
  [11, ['The tooth is numbed and shaped', 'दाँत सुन्न करके आकार दिया जाता है', 'દાંત બહેરો કરીને આકાર અપાય છે'],
    ['The dentist numbs the tooth and the gum. Then a thin layer is trimmed from all sides, to make room for the crown.',
     'डेंटिस्ट दाँत और मसूड़े को सुन्न करते हैं। फिर कैप की जगह बनाने के लिए चारों तरफ़ से एक पतली परत घिसी जाती है।',
     'ડેન્ટિસ્ટ દાંત અને પેઢાંને બહેરાં કરે છે. પછી કેપની જગ્યા બનાવવા ચારે બાજુથી એક પાતળું પડ ઘસાય છે.'],
    ['Sound, water and light pressure. Raise your hand if it hurts.', 'आवाज़, पानी और हल्का दबाव। दर्द हो तो हाथ उठाएँ।', 'અવાજ, પાણી અને હળવું દબાણ. દુખે તો હાથ ઊંચો કરો.'], 0,
    [[460, 200, 640, 60, ['Shaped tooth', 'आकार दिया दाँत', 'આકાર આપેલો દાંત'], .9]],
    function (p, T) { var k = sg(p, .05, .18), q = d.cl((p - .18) / .62), o = sg(p, .82, .92), x = mx(-108, 116, q); return d.jaw(d.molar({ stump: 1 }) + '<clipPath id="ppTrim"><rect x="' + n(x) + '" y="-180" width="300" height="200"/></clipPath>' + g('', pa(M.crown, '#FFFEFA', { stroke: '#D5C9B4', 'stroke-width': 3 }) + pa(M.stump, '#F3DFB4', { opacity: .6 }), { 'clip-path': 'url(#ppTrim)' }) + op(1 - o, g(mv(x, mx(-330, -116 - Math.sin(q * Math.PI) * 20 + Math.sin(T * 5) * 6, k) - o * 160), d.drill(T)))) }],
  [11, ['A copy of the tooth is made', 'दाँत की नकल ली जाती है', 'દાંતની નકલ લેવાય છે'],
    ['An impression or a digital scan records the exact shape of your tooth. The crown is made from it in a laboratory. Until then a temporary crown covers the tooth. Avoid sticky food on it.',
     'नाप या डिजिटल स्कैन से आपके दाँत का सही आकार लिया जाता है। लैब में उसी से कैप बनती है। तब तक दाँत पर कच्ची (अस्थायी) कैप रहती है। उस पर चिपचिपी चीज़ें न खाएँ।',
     'માપ કે ડિજિટલ સ્કૅનથી તમારા દાંતનો ચોક્કસ આકાર લેવાય છે. લેબમાં તેના પરથી કેપ બને છે. ત્યાં સુધી દાંત પર કાચી (કામચલાઉ) કેપ રહે છે. તેના પર ચીકણી વસ્તુ ન ખાઓ.'], 0, 0,
    [[500, 200, 660, 330, ['Temporary crown', 'कच्ची कैप', 'કાચી કેપ'], .78]],
    function (p, T) { var on = p > .1 && p < .55, sc = sg(p, .1, .5), t = sg(p, .58, .78), x = mx(-110, 110, .5 - .5 * Math.cos(sc * Math.PI * 2)); return d.jaw(d.molar({ stump: 1 }) + (on ? pa('M' + n(x - 16) + '-196H' + n(x + 16) + 'L' + n(x + 44) + ' 0H' + n(x - 44) + 'Z', '#7FD3E6', { opacity: .35 }) + g(mv(x, -196), rc(-24, -34, 48, 36, 10, '#5C7A85') + g(mv(0, -24, 1, -28), rc(4, -19, 420, 38, 17, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }))) : '') + g(mv(0, mx(-300, 0, t)), d.cap('#EAD9B0'))) + op(sg(p, .2, .3), g(mv(150, 110), rc(-112, -78, 224, 150, 14, '#F8FBFC', { stroke: '#8FA9B2', 'stroke-width': 4 }) + rc(-98, -64, 196, 122, 6, '#1E2F38') + '<clipPath id="ppScn"><rect x="-98" y="-64" width="' + n(196 * sc) + '" height="122"/></clipPath>' + g('', g('translate(0 42) scale(.72)', pa('M-76 2C-72-40-68-80-58-96C-40-108-20-98 0-96C20-98 40-108 58-96C68-80 72-40 76 2Z', '#7FD3E6', { 'fill-opacity': .35, stroke: '#7FD3E6', 'stroke-width': 4 }) + ln('M-72-30H72M-68-62H68M-36-102V2M0-96V2M36-102V2', '#7FD3E6', 2)), { 'clip-path': 'url(#ppScn)' }))) }],
  [10, ['The final crown is fixed', 'पक्की कैप लगाई जाती है', 'પાકી કેપ લગાવાય છે'],
    ['At the next visit the dentist checks the fit, the colour and your bite. When everything is right, the crown is fixed with a strong dental cement.',
     'अगली बार डेंटिस्ट कैप की फ़िटिंग, रंग और दाँतों का मिलना जाँचते हैं। सब ठीक होने पर कैप को मज़बूत डेंटल सीमेंट से चिपकाया जाता है।',
     'આગલી મુલાકાતે ડેન્ટિસ્ટ કેપનું ફિટિંગ, રંગ અને દાંતનું મળવું તપાસે છે. બધું બરાબર હોય ત્યારે કેપને મજબૂત ડેન્ટલ સિમેન્ટથી ચોંટાડાય છે.'], 0, 0,
    [[490, 170, 650, 50, ['Final crown', 'पक्की कैप', 'પાકી કેપ'], .6]],
    function (p, T) { var k = sg(p, .1, .32) * .55 + sg(p, .42, .58) * .45; return d.jaw(d.molar({ stump: 1 }) + ln('M-76 2C-72-40-68-80-58-96C-40-108-20-98 0-96C20-98 40-108 58-96C68-80 72-40 76 2', '#8FD0EE', 5, { opacity: n(sg(p, .3, .4) * 100) / 100 }) + g(mv(0, mx(-330, 0, k)), d.cap('#FFFEFA')) + op(sg(p, .62, .75), d.star(60, -120, 1, T) + d.star(-64, -60, .7, T + 2))) }],
  [11, ['Living with your crown', 'कैप के साथ', 'કેપ સાથે'],
    ['The tooth may feel different for a few days. Brush and floss along the gum as before, because the tooth under the crown can still decay. Do not bite very hard things such as ice or nutshells.',
     'कुछ दिन दाँत अलग-सा लग सकता है। मसूड़े के किनारे पहले की तरह ब्रश और फ्लॉस करें, क्योंकि कैप के नीचे का दाँत फिर भी सड़ सकता है। बर्फ़ या मेवे के छिलके जैसी बहुत सख़्त चीज़ें न चबाएँ।',
     'થોડા દિવસ દાંત જુદો લાગી શકે. પેઢાંની ધારે પહેલાંની જેમ બ્રશ અને ફ્લૉસ કરો, કારણ કે કેપ નીચેનો દાંત છતાં સડી શકે. બરફ કે સૂકા મેવાનાં છોતરાં જેવી ખૂબ કઠણ વસ્તુ ન ચાવો.'], 0,
    ['if the crown feels high or loose or comes off, or if you have pain. Keep the crown and bring it with you.', 'अगर कैप ऊँची या ढीली लगे या निकल जाए, या दर्द हो। कैप सँभालकर रखें और साथ लाएँ।', 'જો કેપ ઊંચી કે ઢીલી લાગે કે નીકળી જાય, અથવા દુખાવો થાય. કેપ સાચવીને રાખો અને સાથે લાવો.'],
    [],
    function (p, T) { return d.jaw(d.molar({ stump: 1 }) + d.cap('#FFFEFA') + d.star(60, -120, .9, T)) + d.signs(p, ['brush', 'no-nut', 'date'], 720, 100, 124) }, ['Contact us', 'हमसे संपर्क करें', 'અમારો સંપર્ક કરો']]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
