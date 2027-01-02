/* Dental implant for patients. Facts must agree with dental-implants.html and implantsgujarati.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var ST = { stroke: '#6B7C84', 'stroke-width': 2 };
/* post that goes into the bone; top at 0,0 */
function post(k) { var s = pa('M-26 0H26L24 130C22 156 12 172 0 176C-12 172-22 156-24 130Z', 'url(#ppSteel)', ST), i; for (i = 0; i < 8; i++) s += ln('M' + (-28 + i * .6) + ' ' + (18 + i * 17) + 'L' + (28 - i * .6) + ' ' + (10 + i * 17), '#7F9099', 5); return s }
function abut() { return pa('M-20 2L-15-20H15L20 2Z', '#C8D3D8', ST) + pa('M-24-20H24L16-84C10-92-10-92-16-84Z', '#DCE6EA', ST) }
function cap() { return pa('M-84-10C-108-50-110-110-92-142C-78-160-50-152-34-140C-16-128 16-128 34-140C50-152 78-160 92-142C110-110 108-50 84-10C50-2 30-10 25-22L17-86C10-95-10-95-17-86L-25-22C-30-10-50-2-84-10Z', '#FFFEFA', { stroke: '#BFB49C', 'stroke-width': 3 }) + ln('M-82-112C-88-84-86-58-80-36', '#fff', 7) }
/* gum closed over the gap */
function jaw(mid, top) { return d.jaw(mid, 0, { flat: 'C-60-2 60-2 98-10' }) + (top || '') }
function bone(a) { return op(a, [[-44, 74], [-46, 110], [-44, 146], [-34, 182], [0, 200], [34, 182], [44, 146], [46, 110], [44, 74]].map(function (q) { return el(q[0], q[1], 13, 11, '#E9CF98', { stroke: '#CDB078', 'stroke-width': 2 }) }).join('')) }
PP.add('implant', {
  title: ['Dental implant', 'डेंटल इम्प्लांट', 'ડેન્ટલ ઇમ્પ્લાન્ટ'],
  line: ['How a missing tooth is replaced with one that stands on its own root', 'खोए दाँत की जगह अपनी जड़ पर टिका नया दाँत कैसे लगता है', 'પડી ગયેલા દાંતની જગ્યાએ પોતાના મૂળ પર ટકેલો નવો દાંત કેવી રીતે લાગે છે'],
  cover: [3, .8],
  steps: [
  [11, ['A tooth is missing', 'एक दाँत नहीं है', 'એક દાંત નથી'],
    ['An implant replaces the root of a missing tooth. First the dentist checks your gums and looks at the jaw bone with an X-ray or scan. There must be enough bone. If there is too little, bone may be added first.',
     'इम्प्लांट खोए हुए दाँत की जड़ की जगह लेता है। पहले डेंटिस्ट मसूड़े देखते हैं और एक्स-रे या स्कैन से जबड़े की हड्डी जाँचते हैं। हड्डी काफ़ी होनी चाहिए। कम हो तो पहले हड्डी बढ़ाई जा सकती है।',
     'ઇમ્પ્લાન્ટ પડી ગયેલા દાંતના મૂળની જગ્યા લે છે. પહેલાં ડેન્ટિસ્ટ પેઢાં જુએ છે અને એક્સ-રે કે સ્કૅનથી જડબાનું હાડકું તપાસે છે. હાડકું પૂરતું હોવું જોઈએ. ઓછું હોય તો પહેલાં હાડકું વધારી શકાય.'], 0, 0,
    [[400, 190, 400, 60, ['Missing tooth', 'खाली जगह', 'ખાલી જગ્યા'], .1], [400, 390, 620, 520, ['Jaw bone', 'जबड़े की हड्डी', 'જડબાનું હાડકું'], .35]],
    function (p) { var a = sg(p, .5, .7); return jaw(op(1, pa('M-84-4C-98-50-96-110-80-136C-50-150-24-132 0-128C24-132 50-150 80-136C96-110 98-50 84-4', 'none', { stroke: '#8FA9B2', 'stroke-width': 4, 'stroke-dasharray': '10 9' })) + op(a, ln('M-62 60V250M62 60V250M-74 74L-62 60L-50 74M-74 236L-62 250L-50 236M50 74L62 60L74 74M50 236L62 250L74 236', '#2E8C96', 6))) }],
  [12, ['The implant is placed in the bone', 'इम्प्लांट हड्डी में लगाया जाता है', 'ઇમ્પ્લાન્ટ હાડકામાં મુકાય છે'],
    ['The area is made numb. The dentist prepares a small space in the jaw bone and gently turns a titanium post into it. The gum is then closed around or over it.',
     'जगह को सुन्न किया जाता है। डेंटिस्ट जबड़े की हड्डी में छोटी जगह बनाकर टाइटेनियम का पेंच जैसा इम्प्लांट धीरे से घुमाकर लगाते हैं। फिर मसूड़े को उसके आसपास या ऊपर बंद किया जाता है।',
     'જગ્યા બહેરી કરાય છે. ડેન્ટિસ્ટ જડબાના હાડકામાં નાની જગ્યા બનાવીને ટાઇટેનિયમનો સ્ક્રૂ જેવો ઇમ્પ્લાન્ટ હળવેથી ફેરવીને મૂકે છે. પછી પેઢાંને તેની આસપાસ કે ઉપર બંધ કરાય છે.'],
    ['Pressure and some vibration, but it should not hurt.', 'दबाव और थोड़ा कंपन, पर दर्द नहीं होना चाहिए।', 'દબાણ અને થોડી ધ્રુજારી, પણ દુખાવો થવો ન જોઈએ.'], 0,
    [[430, 400, 650, 510, ['Implant', 'इम्प्लांट', 'ઇમ્પ્લાન્ટ'], .7]],
    function (p) { var h = sg(p, .05, .2), k = sg(p, .25, .68), y = mx(-340, 34, sg(p, .15, .3) * .55 + k * .45), o = sg(p, .74, .88), tw = Math.sin(k * 40) * 2; return jaw(op(h, pa('M-28-8L-26 166C-22 196-12 212 0 216C12 212 22 196 26 166L28-8Z', '#D9B98A', { opacity: .9 })) + g(mv(0, y), post() + g(mv(tw, -o * 260), rc(-9, -70, 18, 70, 4, '#9FB0B7', ST) + rc(-20, -190, 40, 124, 12, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + ln('M-12-170V-90M0-170V-90M12-170V-90', '#C4D3D8', 3))) + op(sg(p, .86, .96), pa('M-36-6C-20-4 20-4 36-6V36C20 32-20 32-36 36Z', '#EE9C97'))) }],
  [12, ['The bone joins with the implant', 'हड्डी इम्प्लांट से जुड़ती है', 'હાડકું ઇમ્પ્લાન્ટ સાથે જોડાય છે'],
    ['Over the next months the bone grows tightly around the implant and holds it firmly, like a natural root. Until then the dentist may give you a temporary tooth.',
     'अगले कुछ महीनों में हड्डी इम्प्लांट के चारों ओर कसकर जुड़ जाती है और उसे असली जड़ की तरह मज़बूती से पकड़ती है। तब तक डेंटिस्ट आपको अस्थायी दाँत दे सकते हैं।',
     'પછીના મહિનાઓમાં હાડકું ઇમ્પ્લાન્ટની આસપાસ સજ્જડ જોડાય છે અને તેને અસલી મૂળની જેમ મજબૂત પકડે છે. ત્યાં સુધી ડેન્ટિસ્ટ તમને કામચલાઉ દાંત આપી શકે.'], 0, 0,
    [[400, 120, 400, 172, ['3 to 6 months', '3 से 6 महीने', '3થી 6 મહિના'], .5], [448, 400, 660, 510, ['New bone', 'नई हड्डी', 'નવું હાડકું'], .55]],
    function (p) { var k = sg(p, .12, .8), m = Math.min(6, Math.floor(p * 8)), i, s = ''; for (i = 0; i < 6; i++) s += rc(-102 + i * 35, -18, 28, 36, 6, i < m ? '#2E8C96' : '#fff', { stroke: '#2E8C96', 'stroke-width': 3 }) + (i < m ? ln('M' + (-95 + i * 35) + ' 0l5 7l9-13', '#fff', 4) : ''); return jaw(bone(k) + g(mv(0, 34), post()) + pa('M-36-6C-20-4 20-4 36-6V36C20 32-20 32-36 36Z', '#EE9C97'), g(mv(400, 84), rc(-122, -34, 244, 68, 14, '#F8FBFC', { stroke: '#8FA9B2', 'stroke-width': 3 }) + s)) }],
  [11, ['The new tooth is fitted', 'नया दाँत लगाया जाता है', 'નવો દાંત બેસાડાય છે'],
    ['A small connector is fixed on the implant. Then a crown made to match your other teeth is placed on it. The neighbouring teeth do not have to be cut down for this.',
     'इम्प्लांट पर एक छोटा जोड़ लगाया जाता है। फिर उस पर आपके बाकी दाँतों से मेल खाती कैप लगती है। इसके लिए बगल के दाँतों को घिसना नहीं पड़ता।',
     'ઇમ્પ્લાન્ટ પર એક નાનું જોડાણ લગાવાય છે. પછી તેના પર તમારા બીજા દાંત સાથે મેળ ખાતી કેપ બેસાડાય છે. આ માટે બાજુના દાંતને ઘસવા પડતા નથી.'], 0, 0,
    [[412, 210, 620, 40, ['Connector', 'जोड़', 'જોડાણ'], .3, .5], [470, 180, 640, 40, ['Crown', 'कैप', 'કેપ'], .76]],
    function (p, T) { var a = sg(p, .08, .3), c = sg(p, .48, .72); return jaw(bone(1) + g(mv(0, 34), post()) + g(mv(0, mx(-330, 34, a)), abut()) + g(mv(0, mx(-340, 20, c)), cap()) + op(sg(p, .76, .88), d.star(58, -100, 1, T) + d.star(-60, -50, .7, T + 2))) }],
  [13, ['Looking after it', 'इसकी देखभाल', 'તેની સંભાળ'],
    ['Mild soreness and swelling for a few days after placing it are normal. Clean around the implant every day. Do not smoke, because smoking is a major cause of failure. Keep diabetes under control and come for check-ups.',
     'लगाने के बाद कुछ दिन हल्का दर्द और सूजन सामान्य है। इम्प्लांट के आसपास रोज़ सफ़ाई करें। धूम्रपान न करें, क्योंकि यह इम्प्लांट खराब होने का बड़ा कारण है। डायबिटीज़ काबू में रखें और जाँच के लिए आएँ।',
     'મૂક્યા પછી થોડા દિવસ હળવો દુખાવો અને સોજો સામાન્ય છે. ઇમ્પ્લાન્ટની આસપાસ રોજ સફાઈ કરો. ધૂમ્રપાન ન કરો, કારણ કે તે ઇમ્પ્લાન્ટ નિષ્ફળ જવાનું મોટું કારણ છે. ડાયાબિટીસ કાબૂમાં રાખો અને તપાસ માટે આવો.'], 0,
    ['if swelling or pain grows, bleeding does not stop, there is pus or fever, or the implant feels loose.', 'अगर सूजन या दर्द बढ़े, खून बंद न हो, मवाद या बुखार हो, या इम्प्लांट हिलता लगे।', 'જો સોજો કે દુખાવો વધે, લોહી બંધ ન થાય, પરુ કે તાવ આવે, કે ઇમ્પ્લાન્ટ હલતો લાગે.'],
    [],
    function (p, T) { return jaw(bone(1) + g(mv(0, 34), post() + abut()) + g(mv(0, 20), cap()) + d.star(58, -100, .9, T)) + d.signs(p, ['brush', 'no-smoke', 'date'], 720, 100, 124) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
