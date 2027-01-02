/* Tooth filling for patients. Facts must agree with dental-problem-guide.html and sensitive-teeth.html. Checked with colgate.com, all about fillings. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var HOLE = 'M-30-150C-36-120-26-92 0-88C26-92 36-120 30-150C18-142-18-142-30-150Z', FILL = 'M-32-148C-37-120-27-91 0-87C27-91 37-120 32-148C18-138-18-138-32-148Z';
function clip(id, y, h, s) { return '<clipPath id="' + id + '"><rect x="-80" y="' + n(y) + '" width="160" height="' + n(Math.max(0, h)) + '"/></clipPath>' + g('', s, { 'clip-path': 'url(#' + id + ')' }) }
PP.add('filling', {
  title: ['Tooth filling', 'दाँत की फिलिंग', 'દાંતની ફિલિંગ'],
  line: ['How decay is removed and the hole is closed', 'सड़न कैसे हटाई जाती है और गड्ढा कैसे भरा जाता है', 'સડો કેવી રીતે દૂર કરાય છે અને ખાડો કેવી રીતે ભરાય છે'],
  cover: [3, .6],
  steps: [
  [11, ['Decay makes a hole', 'सड़न से गड्ढा बनता है', 'સડાથી ખાડો પડે છે'],
    ['Germs in the mouth turn sugar into acid, and the acid slowly eats into the tooth. At first you may feel nothing. If the hole reaches the soft inside of the tooth, it can hurt and may need a root canal.',
     'मुँह के कीटाणु चीनी से तेज़ाब बनाते हैं और वह धीरे-धीरे दाँत को गलाता है। शुरू में शायद कुछ महसूस न हो। गड्ढा दाँत के नरम अंदरूनी हिस्से तक पहुँचे तो दर्द हो सकता है और रूट कैनाल की ज़रूरत पड़ सकती है।',
     'મોંના જંતુ ખાંડમાંથી એસિડ બનાવે છે અને તે ધીમે ધીમે દાંતને ખાય છે. શરૂઆતમાં કદાચ કંઈ ન લાગે. ખાડો દાંતના નરમ અંદરના ભાગ સુધી પહોંચે તો દુખાવો થાય અને રૂટ કેનાલની જરૂર પડી શકે.'], 0, 0,
    [[400, 140, 600, 50, ['Decay', 'सड़न', 'સડો'], .25], [388, 262, 130, 60, ['Soft inside', 'नरम अंदरूनी हिस्सा', 'નરમ અંદરનો ભાગ'], .55]],
    function (p) { var a = sg(p, .1, .8); return d.jaw(d.molar({ on: g('translate(0 -148) scale(' + n((.25 + a * .75) * 100) / 100 + ') translate(0 148)', pa(HOLE, '#5B3A22')) }), 0) }],
  [10, ['The tooth is made numb if needed', 'ज़रूरत हो तो दाँत सुन्न किया जाता है', 'જરૂર હોય તો દાંત બહેરો કરાય છે'],
    ['For a small hole you may not need it. For a deeper one, a local anaesthetic numbs the tooth first. Your lip or cheek may also feel numb for a few hours.',
     'छोटे गड्ढे में शायद इसकी ज़रूरत न पड़े। गहरे गड्ढे में पहले दाँत सुन्न करने की दवा दी जाती है। होंठ या गाल भी कुछ घंटे सुन्न लग सकते हैं।',
     'નાના ખાડામાં કદાચ તેની જરૂર ન પડે. ઊંડા ખાડામાં પહેલાં દાંત બહેરો કરવાની દવા અપાય છે. હોઠ કે ગાલ પણ થોડા કલાક બહેરા લાગી શકે.'],
    ['A small prick that passes quickly.', 'हल्की चुभन जो जल्दी चली जाती है।', 'નાની ચૂભન જે તરત જતી રહે છે.'], 0,
    [[400, 420, 660, 520, ['Numb area', 'सुन्न जगह', 'બહેરી જગ્યા'], .5]],
    function (p) { var k = sg(p, .1, .3), o = sg(p, .55, .7), a = sg(p, .3, .65); return d.jaw(d.molar({ on: pa(HOLE, '#5B3A22') }) + d.numb(a) + op(1 - o, g(mv(-124 - (1 - k) * 130 - o * 130, 26 - (1 - k) * 110 - o * 110, 1, 40), ln('M0 0H-70', '#8FA9B2', 4) + rc(-200, -15, 130, 30, 6, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-196 + 60 * a, -11, 122 - 60 * a, 22, 3, '#8FD0EE') + ln('M-200 0H-250M-250-16V16', '#8FA9B2', 7))), 0) }],
  [10, ['The decay is removed', 'सड़न हटाई जाती है', 'સડો દૂર કરાય છે'],
    ['The dentist removes the soft, decayed part and keeps as much healthy tooth as possible. Water cools the tooth. Then the hole is cleaned and dried.',
     'डेंटिस्ट सड़ा हुआ नरम हिस्सा हटाते हैं और जितना हो सके स्वस्थ दाँत बचाते हैं। पानी दाँत को ठंडा रखता है। फिर गड्ढा साफ़ करके सुखाया जाता है।',
     'ડેન્ટિસ્ટ સડેલો નરમ ભાગ દૂર કરે છે અને બને તેટલો તંદુરસ્ત દાંત બચાવે છે. પાણી દાંતને ઠંડો રાખે છે. પછી ખાડો સાફ કરીને સૂકવાય છે.'],
    ['Sound, shaking and water. Raise your hand if it hurts.', 'आवाज़, कंपन और पानी। दर्द हो तो हाथ उठाएँ।', 'અવાજ, ધ્રુજારી અને પાણી. દુખે તો હાથ ઊંચો કરો.'], 0,
    [],
    function (p, T) { var k = sg(p, .05, .2), q = sg(p, .2, .7), o = sg(p, .74, .88), s = '', i; if (p > .18 && p < .74) for (i = 0; i < 10; i++) { var w = (T * 1.6 + i / 10) % 1, a = -2.9 + i * .28; s += op((1 - w) * .9, el(Math.cos(a) * w * 90, -140 + Math.sin(a) * w * 60 + w * w * 50, 5, 6, '#8FD0F2', { stroke: '#4FA8D8', 'stroke-width': 1.3 })) } return d.jaw(d.molar({ on: pa(HOLE, d.mixc('#5B3A22', '#F7E6BF', q), { stroke: '#D9C08A', 'stroke-width': 2 }) }) + op(1 - o, g(mv(Math.sin(T * 6) * 14, mx(-330, mx(-140, -98, q), k) - o * 200), d.drill(T))) + s, 0) }],
  [11, ['The hole is filled and hardened', 'गड्ढा भरकर सख़्त किया जाता है', 'ખાડો ભરીને કઠણ કરાય છે'],
    ['A tooth-coloured filling is placed in thin layers. A bright blue light hardens each layer in seconds. Other filling materials may suit some teeth better; the dentist will tell you.',
     'दाँत के रंग की फिलिंग पतली परतों में भरी जाती है। तेज़ नीली रोशनी हर परत को कुछ सेकंड में सख़्त कर देती है। कुछ दाँतों के लिए दूसरी सामग्री बेहतर हो सकती है; डेंटिस्ट आपको बताएँगे।',
     'દાંતના રંગની ફિલિંગ પાતળાં પડમાં ભરાય છે. તેજ વાદળી પ્રકાશ દરેક પડને થોડી સેકન્ડમાં કઠણ કરી દે છે. કેટલાક દાંત માટે બીજી સામગ્રી વધુ સારી હોઈ શકે; ડેન્ટિસ્ટ તમને કહેશે.'], 0, 0,
    [[400, 158, 190, 60, ['Filling', 'फिलिंग', 'ફિલિંગ'], .3], [416, 100, 640, 40, ['Blue light', 'नीली रोशनी', 'વાદળી પ્રકાશ'], .22]],
    function (p, T) { var k = p * 3, i = Math.min(2, Math.floor(k)), q = k - i, h = (i + sg(q, .05, .4)) / 3, on = q > .5 && q < .95; return d.jaw(d.molar({ on: pa(HOLE, '#F7E6BF', { stroke: '#D9C08A', 'stroke-width': 2 }) + clip('ppLay', mx(-84, -152, h), 80, pa(FILL, '#FFFDF4', { stroke: '#8FC4DA', 'stroke-width': 3 })) + (on ? pa('M-12-196H12L30-120H-30Z', '#3F7BFF', { opacity: .45 }) + el(0, -126, 44, 26, '#6FA0FF', { opacity: .45 }) : '') }) + g(mv(0, mx(-280, -198, sg(q, .38, .5) * (1 - sg(q, .94, 1)))), rc(-13, -46, 26, 46, 6, '#5C7A85') + g(mv(0, -40, 1, -24), rc(-4, -16, 420, 32, 14, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }))), 0) }],
  [9, ['The bite is checked', 'दाँत मिलाकर देखे जाते हैं', 'દાંત ભેગા કરીને તપાસાય છે'],
    ['You bite on thin coloured paper. If the filling is too high, it is smoothed a little. Then it is polished, so that it feels like your own tooth.',
     'आप पतले रंगीन काग़ज़ को दाँतों से दबाते हैं। फिलिंग ऊँची हो तो उसे थोड़ा घिसकर ठीक किया जाता है। फिर पॉलिश की जाती है ताकि वह आपके अपने दाँत जैसी लगे।',
     'તમે પાતળો રંગીન કાગળ દાંતથી દબાવો છો. ફિલિંગ ઊંચી હોય તો તેને થોડી ઘસીને સરખી કરાય છે. પછી પોલિશ કરાય છે જેથી તે તમારા પોતાના દાંત જેવી લાગે.'], 0, 0,
    [[287, 97, 160, 40, ['Thin paper', 'पतला काग़ज़', 'પાતળો કાગળ'], .1, .5]],
    function (p, T) { var b = Math.sin(d.cl((p - .1) / .4) * Math.PI), o = sg(p, .5, .6); return d.jaw(d.molar({ on: pa(FILL, '#FFFDF4', { stroke: '#8FC4DA', 'stroke-width': 3 }) + op(p > .28 ? 1 - sg(p, .65, .8) : 0, el(-12, -142, 7, 4, '#3F7BFF') + el(14, -142, 6, 4, '#3F7BFF')) }) + op(1 - o, rc(-250, -166, 420, 7, 3, '#3F7BFF') + g(mv(0, mx(-90, -14, b)), [-226, 0, 226].map(function (x) { return g(mv(x, -152) + ' scale(1 -1)', pa(d.M.crown, '#FFFEFA', { stroke: '#D5C9B4', 'stroke-width': 3 })) }).join(''))) + op(sg(p, .8, .92), d.star(50, -118, 1, T) + d.star(-58, -70, .7, T + 2)), 0) }],
  [11, ['Afterwards', 'इसके बाद', 'ત્યાર પછી'],
    ['Do not chew on that side until the numbness has gone, or you may bite your cheek. Some sensitivity to cold or pressure is common and usually settles within 1 to 2 weeks. Brush twice a day and cut down on sweets.',
     'सुन्नपन जाने तक उस तरफ़ से न चबाएँ, वरना गाल कट सकता है। ठंडे या दबाव से थोड़ी झनझनाहट आम है और आमतौर पर 1 से 2 हफ़्ते में चली जाती है। दिन में दो बार ब्रश करें और मीठा कम करें।',
     'બહેરાશ જાય નહીં ત્યાં સુધી તે બાજુથી ન ચાવો, નહીં તો ગાલ કપાઈ શકે. ઠંડા કે દબાણથી થોડી સેન્સિટિવિટી સામાન્ય છે અને સામાન્ય રીતે 1થી 2 અઠવાડિયાંમાં જતી રહે છે. દિવસમાં બે વાર બ્રશ કરો અને ગળ્યું ઓછું કરો.'], 0,
    ['if biting hurts or the filling feels high, pain is strong, or it lasts longer than 2 weeks.', 'अगर चबाने पर दर्द हो या फिलिंग ऊँची लगे, दर्द तेज़ हो, या 2 हफ़्ते से ज़्यादा रहे।', 'જો ચાવતાં દુખે કે ફિલિંગ ઊંચી લાગે, દુખાવો સખત હોય, કે 2 અઠવાડિયાંથી વધુ રહે.'],
    [],
    function (p, T) { return d.jaw(d.molar({ on: pa(FILL, '#FFFDF4', { stroke: '#8FC4DA', 'stroke-width': 3 }) }) + d.star(50, -118, .9, T), 0) + d.signs(p, ['clock', 'brush', 'date'], 720, 100, 124) }, ['Contact us', 'हमसे संपर्क करें', 'અમારો સંપર્ક કરો']]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
