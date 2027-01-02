/* Vision and glasses test for patients. Facts must agree with vision-acuity-explained.html and eye-examination-explained.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
function E(x, y, s, r) { return g(mv(x, y, s, r * 90), pa('M-10-10H10V-6H-5V-2H10V2H-5V6H10V10H-10Z', '#23424C')) }
var ROWS = [[1, 3.4], [2, 2.5], [3, 1.8], [4, 1.25], [5, .85]];
/* chart; hi = which row is being read */
function chart(x, y, s, hi) { var q = -122, out = rc(-92, -140, 184, 280, 10, '#fff', { stroke: '#8FA9B2', 'stroke-width': 4 }); ROWS.forEach(function (r, i) { var h = r[1] * 18; q += h / 2; if (hi === i) out += rc(-82, q - h / 2 - 6, 164, h + 12, 6, '#FFE9B0'); for (var j = 0; j < r[0]; j++) out += E((j - (r[0] - 1) / 2) * r[1] * 25, q, r[1], (i * 3 + j * 2 + 1) % 4); q += h / 2 + 15 }); return g(mv(x, y, s), out) }
/* testing frame on a face from the front; k = which lens is in (0..1 sliding) */
function frame(cover, lensx) { return el(-19, -3, 17, 17, 'none', { stroke: '#23424C', 'stroke-width': 5 }) + el(19, -3, 17, 17, cover ? '#23424C' : 'none', { stroke: '#23424C', 'stroke-width': 5 }) + ln('M-36-5H-54M36-5H54M-2-6H2', '#23424C', 4) + (lensx != null ? g(mv(-19, -3 + lensx), el(0, 0, 15, 15, '#BFE6F8', { 'fill-opacity': .55, stroke: '#58B2DD', 'stroke-width': 3 }) + ln('M0-15V-29', '#58B2DD', 5)) : '') }
function room() { return d.bg('#FFF8EE') + rc(0, 478, 800, 82, 0, '#E2C3A1') + rc(0, 478, 800, 10, 0, '#CFA982') }
PP.add('vision-glasses', {
  title: ['Vision and glasses test', 'नज़र और चश्मे की जाँच', 'નજર અને ચશ્માંની તપાસ'],
  line: ['How we find out how well you see and which number suits you', 'आप कितना साफ़ देखते हैं और कौन-सा नंबर ठीक है, यह कैसे पता चलता है', 'તમે કેટલું ચોખ્ખું જુઓ છો અને કયો નંબર યોગ્ય છે તે કેવી રીતે ખબર પડે છે'],
  cover: [3, .62],
  steps: [
  [11, ['Reading the chart, one eye at a time', 'एक-एक आँख से चार्ट पढ़ना', 'એક-એક આંખે ચાર્ટ વાંચવો'],
    ['You sit about 6 metres from a chart, or look at it in a mirror. One eye is covered. You read the lines from the biggest to the smallest you can see. Then the other eye is tested.',
     'आप चार्ट से लगभग 6 मीटर दूर बैठते हैं, या उसे शीशे में देखते हैं। एक आँख ढकी जाती है। आप सबसे बड़ी लाइन से शुरू करके जितनी छोटी दिखे वहाँ तक पढ़ते हैं। फिर दूसरी आँख की जाँच होती है।',
     'તમે ચાર્ટથી આશરે 6 મીટર દૂર બેસો છો, કે તેને અરીસામાં જુઓ છો. એક આંખ ઢંકાય છે. તમે સૌથી મોટી લાઇનથી શરૂ કરીને જેટલી નાની દેખાય ત્યાં સુધી વાંચો છો. પછી બીજી આંખની તપાસ થાય છે.'], 0, 0,
    [[400, 420, 400, 524, ['About 6 metres', 'लगभग 6 मीटर', 'આશરે 6 મીટર'], .2]],
    function (p) { var i = Math.min(4, Math.floor(p * 5.4)); return room() + g(mv(180, 268, 1.35), d.bust({ top: '#B9476B', long: 1, tall: 1 }) + frame(1)) + chart(630, 226, 1.35, i) + op(sg(p, .1, .2), ln('M312 420H500', '#8A6A45', 4, { 'stroke-dasharray': '10 10' }) + ln('M322 410L310 420L322 430M490 410L502 420L490 430', '#8A6A45', 4)) }],
  [11, ['What 6/6 means', '6/6 का मतलब', '6/6 એટલે શું'],
    ['6/6 is the usual clear distance vision. 6/60 means you see from 6 metres what others can see from 60 metres. If glasses bring your sight to the clear lines, the eye usually just needs the right number.',
     '6/6 दूर की सामान्य साफ़ नज़र है। 6/60 का मतलब है कि जो दूसरे लोग 60 मीटर से देख लेते हैं, वह आपको 6 मीटर से दिखता है। चश्मे से साफ़ लाइनें पढ़ी जा सकें, तो आमतौर पर आँख को सिर्फ़ सही नंबर चाहिए।',
     '6/6 એટલે દૂરની સામાન્ય ચોખ્ખી નજર. 6/60 એટલે બીજા લોકો જે 60 મીટરથી જોઈ શકે તે તમને 6 મીટરથી દેખાય છે. ચશ્માંથી ચોખ્ખી લાઇનો વંચાય, તો સામાન્ય રીતે આંખને ફક્ત યોગ્ય નંબરની જરૂર હોય છે.'], 0, 0,
    [[500, 126, 640, 126, ['6/60', '6/60', '6/60'], .12], [500, 424, 640, 424, ['6/6', '6/6', '6/6'], .5]],
    function (p) { return room() + chart(400, 262, 1.6, p < .45 ? 0 : 4) }],
  [9, ['A machine gives a first estimate', 'मशीन शुरुआती अंदाज़ा देती है', 'મશીન શરૂઆતનો અંદાજ આપે છે'],
    ['You may look at a picture inside a machine for a few seconds. It gives a first idea of your number. Nothing touches your eye. This is only a start, not the final number.',
     'आप कुछ सेकंड मशीन के अंदर एक तस्वीर देख सकते हैं। इससे आपके नंबर का शुरुआती अंदाज़ा मिलता है। कुछ भी आँख को नहीं छूता। यह सिर्फ़ शुरुआत है, आख़िरी नंबर नहीं।',
     'તમે થોડી સેકન્ડ મશીનની અંદર એક ચિત્ર જોઈ શકો. તેનાથી તમારા નંબરનો શરૂઆતનો અંદાજ મળે છે. આંખને કંઈ અડતું નથી. આ ફક્ત શરૂઆત છે, છેલ્લો નંબર નથી.'], 0, 0,
    [],
    function (p, T) { return d.sit(sg(p, .1, .35), el(149, -24, 28, 28, '#8A5A34') + el(149, -24, 12, 12, '#160E0A'), { hair: '#2B1D16', top: '#B9476B' }) + op(sg(p, .4, .55), d.win(640, 76, .56, rc(-130, -130, 260, 190, 0, '#9FD6F2') + rc(-130, 50, 260, 90, 0, '#7FBF6A') + pa('M-24 130L-4 50H4L24 130Z', '#D9C7A4') + g(mv(0, -20 + Math.sin(T) * 3), pa('M0-54C50-54 50 4 8 30H-8C-50 4-50-54 0-54Z', '#E0662A') + pa('M0-54C18-54 20 4 5 30H-5C-20 4-18-54 0-54Z', '#F2C14E') + rc(-9, 38, 18, 13, 3, '#7A4E2C')))) }],
  [13, ['Which is better, one or two?', 'कौन-सा बेहतर है, पहला या दूसरा?', 'કયું વધુ સારું, પહેલું કે બીજું?'],
    ['Different lenses are placed in front of each eye. You say which one is clearer. If both look the same, just say so. There are no wrong answers.',
     'हर आँख के सामने अलग-अलग लेंस रखे जाते हैं। आप बताएँ कि किससे ज़्यादा साफ़ दिखता है। दोनों एक जैसे लगें तो वही कहें। कोई जवाब गलत नहीं होता।',
     'દરેક આંખ સામે જુદા જુદા લેન્સ મુકાય છે. તમે કહો કે કયાથી વધુ ચોખ્ખું દેખાય છે. બંને સરખા લાગે તો તેમ જ કહો. કોઈ જવાબ ખોટો હોતો નથી.'], 0, 0,
    [[590, 412, 590, 470, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે'], .05]],
    function (p) { var q = d.cl(p * 4, 0, 3.999), i = Math.floor(q), k = q - i, B = [6, 3.5, 1.8, 0][i], drop = k < .25 ? mx(-90, 0, sg(k, 0, .25)) : k > .85 && i < 3 ? mx(0, -90, sg(k, .85, 1)) : 0, out = drop < -20; return room() + g(mv(240, 268, 1.75), d.bust({ top: '#B9476B', long: 1, tall: 1 }) + frame(1, drop)) + d.win(590, 262, 1.25, d.sight(out ? 8 : B, 0)) + el(430, 120, 34, 34, '#2E8C96') + '<text x="430" y="134" text-anchor="middle" font-size="40" font-weight="700" fill="#fff">' + (i % 2 + 1) + '</text>' }],
  [10, ['Near vision is checked too', 'पास की नज़र भी जाँची जाती है', 'નજીકની નજર પણ તપાસાય છે'],
    ['After the age of about 40 it usually becomes harder to read small print. This is a normal change. A reading number is added so that you can read at a comfortable distance.',
     'लगभग 40 की उम्र के बाद छोटे अक्षर पढ़ना आमतौर पर मुश्किल होने लगता है। यह सामान्य बदलाव है। पढ़ने का नंबर जोड़ा जाता है ताकि आप आराम की दूरी से पढ़ सकें।',
     'આશરે 40 વર્ષ પછી નાના અક્ષર વાંચવા સામાન્ય રીતે અઘરા થવા લાગે છે. આ સામાન્ય ફેરફાર છે. વાંચવાનો નંબર ઉમેરાય છે જેથી તમે આરામદાયક અંતરેથી વાંચી શકો.'], 0, 0,
    [],
    function (p) { var k = sg(p, .35, .6), i, s = ''; for (i = 0; i < 7; i++) s += rc(-70, -84 + i * 25, [140, 120, 134, 96, 138, 110, 70][i], [15, 12, 10, 8, 7, 6, 5][i], 3, '#23424C', { opacity: mx(.35, 1, k) }); return room() + g(mv(280, 262, 1.7), d.bust({ hair: '#6E6761', top: '#3F7FA8' }) + op(k, frame(0))) + (k < .9 ? '<filter id="ppNear"><feGaussianBlur stdDeviation="' + n(4 * (1 - k)) + '"/></filter>' : '') + g(mv(580, 320, 1, -6), rc(-96, -116, 192, 232, 8, '#fff', { stroke: '#8FA9B2', 'stroke-width': 4 }) + g('', s, k < .9 ? { filter: 'url(#ppNear)' } : {})) + ln('M566 560C572 500 584 470 592 440', '#3F7FA8', 36) + ln('M582 462L592 440', '#C48A62', 24) + el(596, 428, 30, 18, '#D9A27A') }],
  [12, ['Your own number', 'आपका अपना नंबर', 'તમારો પોતાનો નંબર'],
    ['You try the final lenses before the glasses are made. Children may need eye drops first, so that the number is correct. New glasses can take a few days to get used to.',
     'चश्मा बनने से पहले आप आख़िरी लेंस पहनकर देखते हैं। बच्चों में सही नंबर के लिए पहले आँख की बूँदें डालनी पड़ सकती हैं। नए चश्मे की आदत पड़ने में कुछ दिन लग सकते हैं।',
     'ચશ્માં બને તે પહેલાં તમે છેલ્લા લેન્સ પહેરી જુઓ છો. બાળકોમાં સાચા નંબર માટે પહેલાં આંખમાં ટીપાં નાખવાં પડી શકે. નવાં ચશ્માંની ટેવ પડતાં થોડા દિવસ લાગી શકે.'], 0,
    ['if sight drops suddenly or a part of it goes missing. That is not a glasses problem.', 'अगर नज़र अचानक घटे या उसका कोई हिस्सा गायब हो जाए। यह चश्मे की समस्या नहीं है।', 'જો નજર અચાનક ઘટે કે તેનો કોઈ ભાગ દેખાતો બંધ થાય. આ ચશ્માંની તકલીફ નથી.'],
    [[590, 412, 590, 470, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે'], .2]],
    function (p, T) { var k = sg(p, .15, .35), y = mx(-70, 0, k); return room() + g(mv(240, 268, 1.75), d.bust({ top: '#B9476B', long: 1, tall: 1 }) + op(k, g(mv(0, y), rc(-40, -19, 36, 31, 12, '#DFF2F9', { 'fill-opacity': .5, stroke: '#8A3A2A', 'stroke-width': 4 }) + rc(4, -19, 36, 31, 12, '#DFF2F9', { 'fill-opacity': .5, stroke: '#8A3A2A', 'stroke-width': 4 }) + ln('M-4-6H4M-40-8H-54M40-8H54', '#8A3A2A', 4)))) + d.win(590, 262, 1.25, d.sight(7 * (1 - k), 0)) }, ['Contact us straight away', 'तुरंत हमसे संपर्क करें', 'તરત અમારો સંપર્ક કરો']]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
