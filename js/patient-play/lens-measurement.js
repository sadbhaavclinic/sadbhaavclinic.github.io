/* Lens measurement (biometry) before cataract surgery, for patients. Facts must agree with cataract-biometry-test.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var RULE = '#2E8C96';
function room() { return d.bg('#FFF8EE') + rc(0, 478, 800, 82, 0, '#E2C3A1') + rc(0, 478, 800, 10, 0, '#CFA982') }
function arrowH(a, b, y) { return ln('M' + n(a) + ' ' + y + 'H' + n(b) + 'M' + n(a + 14) + ' ' + (y - 11) + 'L' + n(a) + ' ' + y + 'L' + n(a + 14) + ' ' + (y + 11) + 'M' + n(b - 14) + ' ' + (y - 11) + 'L' + n(b) + ' ' + y + 'L' + n(b - 14) + ' ' + (y + 11), RULE, 6) }
/* a small new lens lying flat; a = on */
function iol(x, y, s, on) { return g(mv(x, y, s), el(0, 0, 58, 58, on ? '#FFF6DC' : '#fff', { stroke: on ? '#E0662A' : '#A9BEC6', 'stroke-width': on ? 7 : 4 }) + ln('M0-27C22-32 44-20 40-2M0 27C-22 32-44 20-40 2', '#58B2DD', 5) + el(0, 0, 27, 27, '#BFE6F8', { stroke: '#58B2DD', 'stroke-width': 4 }) + el(-9, -10, 6, 5, '#fff')) }
PP.add('lens-measurement', {
  title: ['Lens measurement before cataract surgery', 'मोतियाबिंद ऑपरेशन से पहले लेंस की नाप', 'મોતિયાના ઓપરેશન પહેલાં લેન્સનું માપ'],
  line: ['How the right power for your new lens is found (biometry)', 'आपके नए लेंस का सही नंबर कैसे निकाला जाता है (बायोमेट्री)', 'તમારા નવા લેન્સનો યોગ્ય નંબર કેવી રીતે કઢાય છે (બાયોમેટ્રી)'],
  cover: [2, .85],
  steps: [
  [10, ['Every eye has its own size', 'हर आँख का अपना नाप होता है', 'દરેક આંખનું પોતાનું માપ હોય છે'],
    ['In cataract surgery a clear new lens is put into the eye. Its power has to match your eye. So the eye is measured carefully before the operation, usually both eyes.',
     'मोतियाबिंद के ऑपरेशन में आँख में एक साफ़ नया लेंस लगाया जाता है। उसका नंबर आपकी आँख के हिसाब से होना चाहिए। इसलिए ऑपरेशन से पहले आँख ध्यान से नापी जाती है, आमतौर पर दोनों आँखें।',
     'મોતિયાના ઓપરેશનમાં આંખમાં એક ચોખ્ખો નવો લેન્સ મુકાય છે. તેનો નંબર તમારી આંખ પ્રમાણે હોવો જોઈએ. એટલે ઓપરેશન પહેલાં આંખ ધ્યાનથી મપાય છે, સામાન્ય રીતે બંને આંખો.'], 0, 0,
    [[380, 290, 180, 490, ['The new lens goes here', 'नया लेंस यहाँ लगता है', 'નવો લેન્સ અહીં મુકાય છે'], .35]],
    function (p, T) { var k = sg(p, .3, .5), b = 1 + .05 * Math.sin(T * 3); return d.bg() + d.eye({ cloud: 1 - k * .0 }) + op(k, el(380, 280, 46 * b, 78 * b, 'none', { stroke: '#E0662A', 'stroke-width': 6, 'stroke-dasharray': '14 10' })) }],
  [11, ['Before you come', 'आने से पहले', 'આવતાં પહેલાં'],
    ['Contact lenses change the shape of the eye for a while. Stop soft lenses 1 to 2 weeks before, and hard lenses longer, as the doctor advises. Tell us if you ever had LASIK or another eye operation.',
     'कॉन्टैक्ट लेंस कुछ समय के लिए आँख का आकार बदल देते हैं। सॉफ़्ट लेंस 1 से 2 हफ़्ते पहले बंद करें, हार्ड लेंस डॉक्टर की सलाह के अनुसार उससे भी पहले। कभी लेसिक या आँख का कोई और ऑपरेशन हुआ हो तो बताएँ।',
     'કૉન્ટેક્ટ લેન્સ થોડા સમય માટે આંખનો આકાર બદલી નાખે છે. સૉફ્ટ લેન્સ 1થી 2 અઠવાડિયાં પહેલાં બંધ કરો, હાર્ડ લેન્સ ડૉક્ટરની સલાહ પ્રમાણે તેનાથી પણ વહેલા. ક્યારેય લેસિક કે આંખનું બીજું ઓપરેશન થયું હોય તો કહો.'], 0, 0,
    [[220, 380, 220, 440, ['Contact lenses', 'कॉन्टैक्ट लेंस', 'કૉન્ટેક્ટ લેન્સ']], [580, 344, 580, 440, ['1 to 2 weeks before', '1 से 2 हफ़्ते पहले', '1થી 2 અઠવાડિયાં પહેલાં'], .4]],
    function (p) { var k = sg(p, .25, .4), c = sg(p, .4, .55), i, s = ''; for (i = 0; i < 14; i++) { var x = (i % 7) * 34 - 102, y = Math.floor(i / 7) * 46 - 6, t = sg(p, .5 + i * .025, .53 + i * .025); s += rc(x - 13, y - 13, 26, 26, 5, t > .5 ? '#CDEBE6' : '#EEF3F5') + op(t, ln('M' + (x - 7) + ' ' + y + 'l5 6l9-12', '#2F9E5B', 4)) } return room() + g(mv(220, 250), rc(-112, -30, 224, 84, 26, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 4 }) + el(-54, -28, 50, 22, '#DDF1F8', { stroke: '#58B2DD', 'stroke-width': 4 }) + el(54, -28, 50, 22, '#DDF1F8', { stroke: '#58B2DD', 'stroke-width': 4 }) + pa('M-88-32C-80-62-28-62-20-32C-40-22-68-22-88-32Z', '#BFE6F8', { 'fill-opacity': .8, stroke: '#58B2DD', 'stroke-width': 3 }) + pa('M20-32C28-62 80-62 88-32C68-22 40-22 20-32Z', '#BFE6F8', { 'fill-opacity': .8, stroke: '#58B2DD', 'stroke-width': 3 }) + op(k, el(0, -4, 124, 124, 'none', { stroke: '#C0392B', 'stroke-width': 10 }) + ln('M-86 84L86-92', '#C0392B', 10))) + op(c, g(mv(580, 250), rc(-136, -104, 272, 190, 16, '#fff', { stroke: RULE, 'stroke-width': 5 }) + rc(-136, -104, 272, 54, 14, RULE) + ln('M-84-118V-88M84-118V-88', '#23424C', 9) + s)) }],
  [12, ['Light measures the eye', 'रोशनी से आँख नापी जाती है', 'પ્રકાશથી આંખ મપાય છે'],
    ['You rest your chin and look at a small light for a few seconds. The machine measures the length of the eye and the curve of its clear front, the cornea. Nothing touches the eye.',
     'आप ठोड़ी टिकाकर कुछ सेकंड एक छोटी रोशनी को देखते हैं। मशीन आँख की लंबाई और सामने के साफ़ हिस्से (कॉर्निया) की गोलाई नापती है। कुछ भी आँख को नहीं छूता।',
     'તમે હડપચી ટેકવીને થોડી સેકન્ડ નાના પ્રકાશ તરફ જુઓ છો. મશીન આંખની લંબાઈ અને આગળના પારદર્શક ભાગ (કોર્નિયા)નો ગોળાવો માપે છે. આંખને કંઈ અડતું નથી.'],
    ['It does not hurt. Blink when you are told.', 'दर्द नहीं होता। कहने पर पलक झपकाएँ।', 'દુખતું નથી. કહેવાય ત્યારે પલકારો મારો.'], 0,
    [[270, 362, 150, 456, ['Curve', 'गोलाई', 'ગોળાવો'], .1], [460, 500, 460, 536, ['Length', 'लंबाई', 'લંબાઈ'], .5]],
    function (p, T) { var a = sg(p, .05, .25), L = sg(p, .35, .65), x = mx(250, 650, (T * .45) % 1); return d.bg() + g('translate(0 -16)', d.eye({ cloud: .8 }) + op(sg(p, .3, .4), ln('M0 280H640', '#F06A4A', 4, { 'stroke-dasharray': '4 12', 'stroke-dashoffset': n(-T * 40) }) + el(x, 280, 9, 9, '#F06A4A')) + op(a, ln('M303 160A140 140 0 0 0 303 400', '#E0662A', 8, { 'stroke-dasharray': '300', 'stroke-dashoffset': n(300 * (1 - a)) })) + op(L, arrowH(250, mx(260, 652, L), 500) + ln('M250 300V512M652 300V512', RULE, 2, { 'stroke-dasharray': '5 7' }))) }],
  [11, ['If the cataract is very dense', 'मोतियाबिंद बहुत घना हो तो', 'મોતિયો ખૂબ ઘટ્ટ હોય તો'],
    ['Light may not pass through a very dense cataract. Then ultrasound is used. Drops make the eye numb, and a small smooth probe gently touches the front of the eye for a few seconds.',
     'बहुत घने मोतियाबिंद से रोशनी पार नहीं हो पाती। तब अल्ट्रासाउंड से नापा जाता है। बूँदों से आँख सुन्न की जाती है और एक छोटा चिकना औज़ार कुछ सेकंड आँख के सामने के हिस्से को हल्के से छूता है।',
     'ખૂબ ઘટ્ટ મોતિયામાંથી પ્રકાશ પસાર થઈ શકતો નથી. ત્યારે અલ્ટ્રાસાઉન્ડથી મપાય છે. ટીપાંથી આંખ બહેરી કરાય છે અને એક નાનું લીસું સાધન થોડી સેકન્ડ આંખના આગળના ભાગને હળવેથી અડે છે.'],
    ['You may feel a light touch, but it should not hurt.', 'हल्का स्पर्श लग सकता है, पर दर्द नहीं होना चाहिए।', 'હળવો સ્પર્શ લાગી શકે, પણ દુખાવો થવો ન જોઈએ.'], 0,
    [[150, 262, 130, 130, ['Small probe', 'छोटा औज़ार', 'નાનું સાધન'], .3]],
    function (p, T) { var k = mx(-130, 0, sg(p, .1, .3)), i, s = ''; if (p > .32) for (i = 0; i < 4; i++) { var q = (T * .5 + i / 4) % 1, x = mx(262, 636, q), h = 16 + Math.sin(q * Math.PI) * 30; s += op(Math.sin(q * Math.PI), ln('M' + n(x) + ' ' + n(280 - h) + 'Q' + n(x + 16) + ' 280 ' + n(x) + ' ' + n(280 + h), '#7B5BD6', 5)) } return d.bg() + d.eye({ cloud: 1 }) + s + g(mv(242 + k, 280), pa('M0-15C4-8 4 8 0 15L-34 20V-20Z', '#5C7A85') + rc(-240, -24, 208, 48, 20, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 4 }) + rc(-58, -24, 18, 48, 3, RULE)) }],
  [13, ['Choosing your lens', 'आपका लेंस चुनना', 'તમારો લેન્સ પસંદ કરવો'],
    ['From these numbers the right lens power is worked out. The doctor will talk with you about what you want to see without glasses. The result is usually very close, but you may still need glasses for some work.',
     'इन नापों से लेंस का सही नंबर निकाला जाता है। आप बिना चश्मे के क्या देखना चाहते हैं, इस पर डॉक्टर आपसे बात करते हैं। नतीजा आमतौर पर बहुत करीब होता है, फिर भी कुछ कामों के लिए चश्मा लग सकता है।',
     'આ માપ પરથી લેન્સનો યોગ્ય નંબર કઢાય છે. તમે ચશ્માં વગર શું જોવા માગો છો તે વિશે ડૉક્ટર તમારી સાથે વાત કરે છે. પરિણામ સામાન્ય રીતે ઘણું નજીક હોય છે, છતાં કેટલાંક કામ માટે ચશ્માં જોઈએ.'], 0, 0,
    [[650, 360, 650, 402, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે'], .6]],
    function (p, T) { var k = sg(p, .1, .5), i = Math.min(2, Math.floor(p * 7)), in1 = sg(p, .45, .65), s = [0, 1, 2, 3, 4].map(function (j) { return iol(110 + j * 110, 478, .78, j === i && p > .05) }).join(''); return d.bg() + g('translate(-60 -38) scale(.84)', d.eye({ lens: in1 > .5 ? el(380, 280, 10, 42, '#8FD0EE', { stroke: '#2F87B7', 'stroke-width': 3 }) : el(380, 280, 31, 62, '#fff', { 'fill-opacity': .5, stroke: '#A9BEC6', 'stroke-width': 3, 'stroke-dasharray': '6 6' }) }) + op(in1, d.focus(T, 646, 25, 60))) + op(1 - Math.abs(in1 * 2 - 1), iol(mx(330, 260, in1), mx(478, 197, in1), .6, 1)) + s + op(sg(p, .55, .68), d.win(650, 230, .98, d.sight(6 * (1 - sg(p, .62, .82)), 0))) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
