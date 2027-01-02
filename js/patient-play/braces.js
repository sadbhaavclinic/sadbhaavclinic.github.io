/* Braces for patients. Facts must agree with braces-orthodontic-treatment.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var X = [-300, -214, -118, 0, 118, 214, 300].map(function (x, i) { return x }), W0 = [84, 88, 98, 116, 98, 88, 84];
/* where each tooth starts (x, y, turn) before treatment */
var T0 = [[14, 8, -9], [-10, -26, 13], [26, 20, -17], [-10, -14, 9], [-22, 18, 15], [14, -24, -14], [-10, 12, 10]];
var C = [-312, -224, -128, -12, 104, 200, 288];
function place(i, k) { return [C[i] + 12 + T0[i][0] * (1 - k), T0[i][1] * (1 - k), T0[i][2] * (1 - k)] }
function teeth(k, o) { o = o || {}; var s = '', i, P = []; [1, 3, 5, 0, 2, 4, 6].forEach(function (i) { var q = place(i, k), w = W0[i] / 2; s += g(mv(q[0], q[1], 1, q[2]), pa('M' + -w * .86 + ' -96C' + -w * 1.1 + ' -20 ' + -w * 1.06 + ' 60 ' + -w * .86 + ' 88C' + -w * .5 + ' 102 ' + w * .5 + ' 102 ' + w * .86 + ' 88C' + w * 1.06 + ' 60 ' + w * 1.1 + ' -20 ' + w * .86 + ' -96C' + w * .5 + ' -140 ' + -w * .5 + ' -140 ' + -w * .86 + ' -96Z', 'url(#ppTooth)', { stroke: '#CFC2A9', 'stroke-width': 3 }) + ln('M' + -w * .6 + ' -50C' + -w * .7 + ' -10 ' + -w * .7 + ' 20 ' + -w * .6 + ' 44', '#fff', 7, { opacity: .9 })) });
  for (i = 0; i < 7; i++) P.push(place(i, k));
  var wire = o.wire ? '<clipPath id="ppWire"><rect x="-420" y="-140" width="' + n(840 * o.wire) + '" height="280"/></clipPath>' + g('', ln(d.cv([[-400, 0]].concat(P.map(function (q) { return [q[0], q[1]] }), [[400, 0]])), '#6B7C84', 8) + ln(d.cv([[-400, 0]].concat(P.map(function (q) { return [q[0], q[1]] }), [[400, 0]])), '#DDE6EA', 4), { 'clip-path': 'url(#ppWire)' }) : '';
  var br = o.br ? P.map(function (q, i) { var a = d.cl(o.br * 7 - i); return op(a, g(mv(q[0], q[1] - (1 - a) * 40, 1, q[2]), rc(-17, -16, 34, 32, 6, '#C8D3D8', { stroke: '#6B7C84', 'stroke-width': 2.5 }) + ln('M-9-14V14M9-14V14', '#8C9CA4', 3) + (o.band ? el(0, 0, 15, 14, 'none', { stroke: '#2E8C96', 'stroke-width': 5 }) : ''))) }).join('') : '';
  return d.bg('#8A3A3A') + g(mv(400, 292, 1.05), s + (o.behind || '') + gums() + wire + br + (o.front || '')) }
function gums() { var i, P = [[-460, -60]]; for (i = 0; i < 7; i++) { P.push([C[i] + 12, -116]); if (i < 6) P.push([(C[i] + C[i + 1]) / 2 + 12, -74]) } P.push([460, -60]); var c = d.cv(P); return pa(c + 'L460-360L-460-360Z', '#EE9C97') + ln(c, '#F7BDB8', 9) }
/* clear retainer that follows the edge of the gum */
function tray() { var i, P = [[-352, -66]]; for (i = 0; i < 7; i++) { P.push([C[i] + 12, -104]); if (i < 6) P.push([(C[i] + C[i + 1]) / 2 + 12, -64]) } P.push([352, -66]); return d.cv(P) + 'L352 88C330 112-330 112-352 88' }
PP.add('braces', {
  title: ['Braces', 'दाँतों के ब्रेसेस (तार)', 'દાંતના બ્રેસિસ (તાર)'],
  line: ['How gentle, steady pressure moves teeth into line', 'हल्का, लगातार दबाव दाँतों को सीध में कैसे लाता है', 'હળવું, સતત દબાણ દાંતને સીધમાં કેવી રીતે લાવે છે'],
  cover: [3, .5],
  steps: [
  [11, ['Why teeth are straightened', 'दाँत सीधे क्यों किए जाते हैं', 'દાંત સીધા કેમ કરાય છે'],
    ['Crowded or crooked teeth can be hard to clean and may not meet well when you bite. Braces can help children and adults. Photos, X-rays and a scan or mould of the teeth are taken to plan the treatment.',
     'टेढ़े-मेढ़े या भीड़ वाले दाँत साफ़ करना मुश्किल हो सकता है और चबाते समय वे ठीक से नहीं मिलते। ब्रेसेस बच्चों और बड़ों दोनों के लिए हो सकते हैं। योजना बनाने के लिए फ़ोटो, एक्स-रे और दाँतों का स्कैन या नाप लिया जाता है।',
     'વાંકાચૂકા કે ભીડવાળા દાંત સાફ કરવા અઘરા પડી શકે અને ચાવતી વખતે બરાબર મળતા નથી. બ્રેસિસ બાળકો અને મોટા બંને માટે હોઈ શકે. યોજના માટે ફોટા, એક્સ-રે અને દાંતનું સ્કૅન કે માપ લેવાય છે.'], 0, 0,
    [[300, 300, 180, 510, ['Crooked teeth', 'टेढ़े दाँत', 'વાંકા દાંત'], .15]],
    function (p) { return teeth(0) }],
  [10, ['Brackets are fixed on the teeth', 'दाँतों पर ब्रैकेट लगाए जाते हैं', 'દાંત પર બ્રેકેટ લગાવાય છે'],
    ['The teeth are cleaned and dried. A small bracket is glued on each tooth with a special dental glue. No injection or drilling is needed for this. For milder problems, clear removable aligners may be another choice.',
     'दाँत साफ़ करके सुखाए जाते हैं। हर दाँत पर खास डेंटल गोंद से एक छोटा ब्रैकेट चिपकाया जाता है। इसके लिए न इंजेक्शन चाहिए, न घिसाई। कम टेढ़े दाँतों के लिए पारदर्शी अलाइनर भी एक विकल्प हो सकते हैं।',
     'દાંત સાફ કરીને સૂકવાય છે. દરેક દાંત પર ખાસ ડેન્ટલ ગુંદરથી એક નાનું બ્રેકેટ ચોંટાડાય છે. આ માટે ઇન્જેક્શન કે ઘસવાની જરૂર નથી. ઓછા વાંકા દાંત માટે પારદર્શક અલાઇનર પણ એક વિકલ્પ હોઈ શકે.'], 0, 0,
    [[400, 278, 560, 510, ['Bracket', 'ब्रैकेट', 'બ્રેકેટ'], .7]],
    function (p) { return teeth(0, { br: sg(p, .08, .7) }) }],
  [9, ['A thin wire joins them', 'एक पतला तार उन्हें जोड़ता है', 'એક પાતળો તાર તેમને જોડે છે'],
    ['A thin springy wire runs through the brackets and is held by small ties. It tries to become straight again, and so it pulls each tooth gently towards its place.',
     'एक पतला लचीला तार सभी ब्रैकेट से होकर जाता है और छोटे छल्लों से टिकता है। वह फिर सीधा होना चाहता है, इसलिए हर दाँत को धीरे से अपनी जगह की ओर खींचता है।',
     'એક પાતળો લચીલો તાર બધાં બ્રેકેટમાંથી પસાર થાય છે અને નાની રિંગથી ટકે છે. તે ફરી સીધો થવા માગે છે, એટલે દરેક દાંતને હળવેથી તેની જગ્યા તરફ ખેંચે છે.'],
    ['Tightness and soreness for the first few days.', 'पहले कुछ दिन कसाव और हल्का दर्द।', 'પહેલા થોડા દિવસ ખેંચાણ અને હળવો દુખાવો.'], 0,
    [[620, 290, 620, 510, ['Wire', 'तार', 'તાર'], .6]],
    function (p) { return teeth(0, { br: 1, wire: sg(p, .08, .6), band: p > .68 }) }],
  [12, ['The teeth move slowly', 'दाँत धीरे-धीरे हिलते हैं', 'દાંત ધીમે ધીમે ખસે છે'],
    ['The braces are adjusted every 6 to 8 weeks. Treatment often takes about one to three years, depending on your teeth. Keep every visit, because missed visits make it longer.',
     'हर 6 से 8 हफ़्ते में ब्रेसेस को ठीक किया जाता है। इलाज में अक्सर लगभग एक से तीन साल लगते हैं, यह आपके दाँतों पर निर्भर है। हर बार समय पर आएँ, क्योंकि छूटने से इलाज लंबा होता है।',
     'દર 6થી 8 અઠવાડિયે બ્રેસિસ ગોઠવાય છે. સારવારમાં ઘણી વાર આશરે એકથી ત્રણ વર્ષ લાગે છે, તે તમારા દાંત પર આધાર રાખે છે. દરેક મુલાકાતે આવો, કારણ કે ચૂકવાથી સારવાર લંબાય છે.'], 0, 0,
    [[400, 483, 400, 526, ['One to three years', 'एक से तीन साल', 'એકથી ત્રણ વર્ષ'], .05]],
    function (p) { var k = sg(p, .05, .92); return teeth(k, { br: 1, wire: 1, band: 1 }) + rc(180, 462, 440, 20, 10, '#F4F8F9', { opacity: .9 }) + rc(180, 462, 440 * k, 20, 10, '#F2C14E') }],
  [11, ['Care while you wear braces', 'ब्रेसेस के साथ देखभाल', 'બ્રેસિસ સાથે સંભાળ'],
    ['Brush after every meal, around each bracket and along the gum. Avoid hard, sticky and very sweet food, and cut apples and carrots into small pieces. If a wire rubs, cover it with the wax we give you.',
     'हर खाने के बाद ब्रश करें, हर ब्रैकेट के आसपास और मसूड़े के किनारे। सख़्त, चिपचिपी और बहुत मीठी चीज़ें न खाएँ। सेब और गाजर छोटे टुकड़ों में काटें। तार चुभे तो उस पर वैक्स लगाएँ।',
     'દરેક ભોજન પછી બ્રશ કરો, દરેક બ્રેકેટની આસપાસ અને પેઢાંની ધારે. કઠણ, ચીકણી અને ખૂબ ગળી વસ્તુ ન ખાઓ. સફરજન અને ગાજર નાના ટુકડામાં કાપો. તાર વાગે તો તેના પર વેક્સ લગાવો.'], 0,
    ['if a bracket or wire breaks or comes loose. Do not wait for the next visit.', 'अगर ब्रैकेट या तार टूटे या ढीला हो जाए। अगली तारीख का इंतज़ार न करें।', 'જો બ્રેકેટ કે તાર તૂટે કે ઢીલો થાય. આગલી મુલાકાતની રાહ ન જુઓ.'],
    [],
    function (p, T) { var q = Math.sin(T * 5) * 18, x = mx(-250, 120, .5 - .5 * Math.cos(T * .6)), b = '', j; for (j = 0; j < 8; j++) b += rc(-76 + j * 19, -44, 13, 46, 5, j % 2 ? '#fff' : '#8FD0EE'); return teeth(.7, { br: 1, wire: 1, band: 1, front: g(mv(x + q, 62, 1, 6), b + rc(-86, 0, 180, 28, 12, '#2E8C96') + pa('M88 4C140 6 160 14 210 14H700V42H210C160 42 140 30 88 26Z', '#2E8C96')) }) + d.signs(p, ['brush', 'no-nut'], 730, 70, 112) }, ['Call us', 'हमें फ़ोन करें', 'અમને ફોન કરો']],
  [10, ['Keeping them straight', 'दाँत सीधे बनाए रखना', 'દાંત સીધા રાખવા'],
    ['When the braces come off, teeth try to move back. So you wear a retainer for as long as your dentist advises. Without it the teeth can become crooked again.',
     'ब्रेसेस निकलने के बाद दाँत वापस खिसकने लगते हैं। इसलिए जितने समय डेंटिस्ट कहें, रिटेनर पहनें। इसके बिना दाँत फिर टेढ़े हो सकते हैं।',
     'બ્રેસિસ નીકળ્યા પછી દાંત પાછા ખસવા લાગે છે. એટલે ડેન્ટિસ્ટ કહે તેટલો સમય રિટેનર પહેરો. તેના વગર દાંત ફરી વાંકા થઈ શકે.'], 0, 0,
    [[400, 340, 400, 510, ['Retainer', 'रिटेनर', 'રિટેનર'], .6]],
    function (p, T) { var k = sg(p, .3, .55); return teeth(1, { front: op(k, g(mv(0, (1 - k) * 160), pa(tray() + 'Z', '#BFE6F8', { 'fill-opacity': .42, stroke: '#58B2DD', 'stroke-width': 5 }) + ln('M-320-20V50M-210-20V50M210-20V50', '#fff', 7, { opacity: .8 }))) + op(sg(p, .6, .75), d.star(40, -50, 1, T) + d.star(-170, -40, .8, T + 2)) }) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
