/* Glaucoma laser (SLT and iridotomy) for patients. Facts must agree with glaucoma-laser-slt-iridotomy.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var Z = 'translate(430 300) scale(2.5) translate(-345 -215)';   /* close view of the corner where fluid leaves the eye */
function flow(q, T, w, c) { return ln(q, c || '#3E9BD0', w || 7, { 'stroke-dasharray': '1 ' + (w ? w * 2.6 : 24), 'stroke-dashoffset': n(-T * (w ? w * 4 : 30)) }) }
var UP = 'M356 214C344 232 330 246 322 262C306 244 306 212 314 192', LO = 'M356 346C344 328 330 314 322 298C306 316 306 348 314 368';
function mesh(k) { return ln('M309 181L321 189', d.mixc('#8A6A3E', '#4FB06D', k), 8) + ln('M310 178L288 142', '#9FD0E6', 5) }
function beam(a, x, y, T, c) { return op(a * (.7 + .3 * Math.sin(T * 20)), pa('M40 236L' + x + ' ' + (y - 2) + 'V' + (y + 2) + 'L40 262Z', c, { opacity: .5 }) + el(x, y, 13, 13, 'url(#ppGlow)') + el(x, y, 4, 4, '#fff')) }
function cl3() { return pa('M262 168C236 210 236 350 262 392L240 404C196 360 196 200 240 156Z', '#CFE9F5', { 'fill-opacity': .75, stroke: '#6FA9C2', 'stroke-width': 3 }) }
PP.add('glaucoma-laser', {
  title: ['Laser for glaucoma', 'काला मोतिया का लेज़र', 'ઝામરનું લેસર'],
  line: ['Two quick lasers that help the fluid leave the eye', 'दो छोटे लेज़र इलाज जो आँख का पानी निकलने में मदद करते हैं', 'બે ટૂંકી લેસર સારવાર જે આંખનું પ્રવાહી નીકળવામાં મદદ કરે છે'],
  cover: [2, .5],
  steps: [
  [12, ['The fluid does not drain well', 'पानी ठीक से नहीं निकलता', 'પ્રવાહી બરાબર નીકળતું નથી'],
    ['The eye makes a clear fluid all day. If it cannot leave easily, the pressure rises and can harm the nerve of the eye. Laser helps the fluid to leave. It protects the sight you have; it does not bring back lost sight.',
     'आँख दिन भर एक साफ़ पानी बनाती है। यह आसानी से न निकले तो दबाव बढ़ता है और आँख की नस को नुकसान हो सकता है। लेज़र पानी निकलने में मदद करता है। यह बची हुई नज़र को बचाता है, गई हुई नज़र वापस नहीं लाता।',
     'આંખ આખો દિવસ ચોખ્ખું પ્રવાહી બનાવે છે. તે સહેલાઈથી ન નીકળે તો દબાણ વધે છે અને આંખની નસને નુકસાન થઈ શકે. લેસર પ્રવાહી નીકળવામાં મદદ કરે છે. તે જે નજર છે તેને બચાવે છે, ગયેલી નજર પાછી લાવતું નથી.'], 0, 0,
    [[262, 196, 150, 70, ['Drain of the eye', 'पानी निकलने का रास्ता', 'પ્રવાહી નીકળવાનો માર્ગ'], .1], [628, 316, 640, 440, ['Nerve of the eye', 'आँख की नस', 'આંખની નસ'], .55]],
    function (p, T) { var h = sg(p, .4, .7); return d.bg() + g('translate(-22 44) scale(.92)', d.eye({}) + flow(UP, T * (1 - h * .6)) + flow(LO, T * (1 - h * .6)) + op(h, pa('M640 262C690 262 716 270 740 276V322C710 322 690 330 636 330Z', '#E0662A', { opacity: .5 }) + [-50, -25, 0, 25, 50].map(function (t) { var a = t * Math.PI / 180, r = 100 + 34 * (1 + .1 * Math.sin(T * 4)), c = Math.cos(a), q = Math.sin(a); return ln('M' + n(478 + c * 90) + ' ' + n(280 + q * 90) + 'L' + n(478 + c * r) + ' ' + n(280 + q * r) + 'l' + n(-Math.cos(a - .6) * 16) + ' ' + n(-Math.sin(a - .6) * 16) + 'M' + n(478 + c * r) + ' ' + n(280 + q * r) + 'l' + n(-Math.cos(a + .6) * 16) + ' ' + n(-Math.sin(a + .6) * 16), '#D9541E', 6) }).join(''))) }],
  [10, ['You sit at the machine', 'आप मशीन के सामने बैठते हैं', 'તમે મશીન સામે બેસો છો'],
    ['Drops make the eye numb, and a small contact lens is placed on it to guide the laser. Put your chin on the rest, your forehead on the band, and look straight ahead.',
     'बूँदों से आँख सुन्न की जाती है और लेज़र को सही जगह पहुँचाने के लिए उस पर एक छोटा लेंस रखा जाता है। ठोड़ी सहारे पर रखें, माथा पट्टी से लगाएँ और सामने देखें।',
     'ટીપાંથી આંખ બહેરી કરાય છે અને લેસરને યોગ્ય જગ્યાએ પહોંચાડવા તેના પર એક નાનો લેન્સ મુકાય છે. હડપચી ટેકા પર મૂકો, કપાળ પટ્ટીને અડાડો અને સામે જુઓ.'],
    ['The lens feels strange but should not hurt.', 'लेंस थोड़ा अजीब लगता है, पर दर्द नहीं होना चाहिए।', 'લેન્સ થોડો અજુગતો લાગે, પણ દુખાવો થવો ન જોઈએ.'], 0,
    [[344, 250, 470, 60, ['Small lens', 'छोटा लेंस', 'નાનો લેન્સ'], .6]],
    function (p, T) { var k = sg(p, .45, .6); return d.sit(sg(p, .1, .35), el(149, -24, 28, 28, '#8A5A34') + el(149, -24, 12, 12, '#160E0A'), { hair: '#A9A29B', top: '#8A6FA8', extra: op(k, g(mv(mx(110, 72, k), -10), pa('M0-12C-8-6-8 6 0 12L24 9V-9Z', '#CFE9F5', { stroke: '#4E93B2', 'stroke-width': 3 }))) }) }],
  [12, ['If the drain is open but slow: SLT', 'रास्ता खुला पर धीमा हो तो: SLT', 'માર્ગ ખુલ્લો પણ ધીમો હોય તો: SLT'],
    ['Short pulses of light are aimed at the eye\'s own drain, so that it works better. It takes about 2 to 5 minutes. The pressure falls slowly over 4 to 8 weeks. The effect often lasts some years, and the laser can be repeated.',
     'रोशनी की छोटी-छोटी चमक आँख के पानी निकलने के रास्ते पर दी जाती है, ताकि वह बेहतर काम करे। इसमें लगभग 2 से 5 मिनट लगते हैं। दबाव 4 से 8 हफ़्तों में धीरे-धीरे घटता है। असर अक्सर कुछ साल रहता है और लेज़र दोबारा किया जा सकता है।',
     'પ્રકાશના નાના ઝબકારા આંખના પ્રવાહી નીકળવાના માર્ગ પર અપાય છે, જેથી તે વધુ સારું કામ કરે. તેમાં આશરે 2થી 5 મિનિટ લાગે છે. દબાણ 4થી 8 અઠવાડિયાંમાં ધીમે ધીમે ઘટે છે. અસર ઘણી વાર કેટલાંક વર્ષ રહે છે અને લેસર ફરી કરી શકાય છે.'],
    ['Small flashes of light. Most people feel no pain.', 'रोशनी की छोटी चमक। ज़्यादातर लोगों को दर्द नहीं होता।', 'પ્રકાશના નાના ઝબકારા. મોટા ભાગના લોકોને દુખતું નથી.'], 0,
    [[352, 206, 200, 60, ['Drain of the eye', 'पानी निकलने का रास्ता', 'પ્રવાહી નીકળવાનો માર્ગ'], .05]],
    function (p, T) { var on = p > .15 && p < .62 && (T * 2.2) % 1 < .4, k = sg(p, .5, .8); return d.bg() + g(Z, d.eye({ front: mesh(k) }) + flow('M356 214C344 232 330 246 322 262C306 244 306 212 313 190', T * mx(.5, 1, k), 3.2) + op(k, flow('M309 178L289 144', T, 3.2)) + (on ? beam(1, 314, 186, T, '#5BD07A') : '')) }],
  [12, ['If the angle is narrow: a tiny opening', 'रास्ता तंग हो तो: एक महीन छेद', 'માર્ગ સાંકડો હોય તો: એક ઝીણું છિદ્ર'],
    ['Drops first make the pupil small. The laser then makes a tiny opening in the edge of the coloured part of the eye, usually under the upper lid. Fluid gets a new path, and a sudden rise in pressure becomes much less likely. This is called an iridotomy.',
     'पहले बूँदों से पुतली छोटी की जाती है। फिर लेज़र आँख के रंगीन हिस्से के किनारे पर, आमतौर पर ऊपर की पलक के नीचे, एक महीन छेद बनाता है। पानी को नया रास्ता मिलता है और दबाव अचानक बढ़ने की संभावना बहुत घट जाती है। इसे इरिडोटॉमी कहते हैं।',
     'પહેલાં ટીપાંથી કીકી નાની કરાય છે. પછી લેસર આંખના રંગીન ભાગની ધાર પર, સામાન્ય રીતે ઉપરની પાંપણ નીચે, એક ઝીણું છિદ્ર બનાવે છે. પ્રવાહીને નવો રસ્તો મળે છે અને દબાણ અચાનક વધવાની શક્યતા ઘણી ઘટે છે. આને ઇરિડોટોમી કહે છે.'],
    ['A few sharp clicks or taps, for a few minutes.', 'कुछ मिनट तक हल्की टिक-टिक या चुभन।', 'થોડી મિનિટ હળવી ટક-ટક કે ચૂભન.'], 0,
    [[382, 252, 200, 60, ['Tiny opening', 'महीन छेद', 'ઝીણું છિદ્ર'], .6]],
    function (p, T) { var on = p > .2 && p < .52 && (T * 1.8) % 1 < .35, k = sg(p, .46, .58); return d.bg() + g(Z, d.eye({ pupil: 26, front: mesh(1) + op(k, pa('M320 194L330 190L334 204L323 206Z', '#E8F6FC', { stroke: '#4A2A12', 'stroke-width': 1.2 })) }) + op(k, flow('M352 212C342 206 334 200 326 199C318 198 314 196 312 190L289 144', T, 3.2)) + op(1 - k, flow('M356 214C350 226 347 236 346 246', T * .4, 3.2)) + (on ? beam(1, 326, 199, T, '#5BD07A') : '')) }],
  [13, ['Afterwards', 'इसके बाद', 'ત્યાર પછી'],
    ['The pressure is checked again about an hour later. Sight may be blurred for a few hours, so someone should take you home. Keep using your glaucoma drops unless the doctor changes them, and come for your check-ups.',
     'लगभग एक घंटे बाद दबाव फिर जाँचा जाता है। कुछ घंटे धुंधला दिख सकता है, इसलिए घर जाने के लिए किसी को साथ रखें। जब तक डॉक्टर न बदलें, काला मोतिया की बूँदें डालते रहें और जाँच के लिए आएँ।',
     'આશરે એક કલાક પછી દબાણ ફરી તપાસાય છે. થોડા કલાક ઝાંખું દેખાઈ શકે, એટલે ઘરે જવા કોઈને સાથે રાખો. ડૉક્ટર બદલે નહીં ત્યાં સુધી ઝામરનાં ટીપાં ચાલુ રાખો અને તપાસ માટે આવો.'], 0,
    ['if you have strong pain, feel sick or have a headache with blurred sight and rings around lights, or sight becomes much worse.', 'अगर तेज़ दर्द हो, धुंधला दिखने और रोशनी के चारों ओर घेरों के साथ उल्टी जैसा लगे या सिरदर्द हो, या नज़र बहुत घट जाए।', 'જો સખત દુખાવો થાય, ઝાંખું દેખાવા અને લાઇટની આસપાસ વલયો સાથે ઊબકા કે માથું દુખે, અથવા નજર ઘણી ઘટી જાય.'],
    [],
    function (p, T) { return d.bg('#FFF3E4') + g(mv(430, 290, 1.15), d.bust({ top: '#3F7FA8' })) + g(mv(260, 262 + Math.sin(T * 1.6) * 3, 1.35), d.bust({ hair: '#DAD5CF', old: 1, top: '#8A6FA8', long: 1 })) + rc(0, 478, 800, 82, 0, '#E2C3A1') + rc(0, 478, 800, 10, 0, '#CFA982') + d.signs(p, ['clock', 'no-car', 'drop', 'date'], 680, 92, 124) }, ['Contact us straight away', 'तुरंत हमसे संपर्क करें', 'તરત અમારો સંપર્ક કરો']]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
