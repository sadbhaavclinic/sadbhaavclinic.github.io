/* Pterygium surgery for patients. Facts must agree with pterygium-treatment.html and pterygiumgujarati.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
/* growth: reach 1 = over the edge of the iris, lift = being taken off */
function growth(r, lift, red) { var t = mx(-175, -34, r), w = 40; return g(lift ? mv(0, -lift * 26, 1, -lift * 16) : '', pa('M-206 ' + n(-w) + 'C-150 ' + n(-w * .9) + ' ' + n(t - 50) + ' -24 ' + n(t) + ' -6C' + n(t - 50) + ' 20 -150 ' + n(w * .95) + ' -206 ' + n(w) + 'Z', d.mixc('#F0B3A4', '#E58C7C', red == null ? 1 : red), { stroke: '#D9806F', 'stroke-width': 2, opacity: .93 }) + ['M-200-22C-150-20 ' + n(t - 70) + ' -14 ' + n(t - 22) + ' -8', 'M-200 0C-150 4 ' + n(t - 80) + ' 2 ' + n(t - 20) + ' -2', 'M-200 20C-150 20 ' + n(t - 80) + ' 12 ' + n(t - 30) + ' 2'].map(function (q) { return ln(q, '#C2473A', 3) }).join('')) }
function bare(a) { return op(a, pa('M-170-32C-140-38-104-30-88-22C-92-8-92 6-86 20C-110 32-140 36-170 30Z', '#F6DCD2', { stroke: '#DDAA9B', 'stroke-width': 2 })) }
function patch(x, y, s, more) { return g(mv(x, y, s), pa('M-41-32C-14-36 20-30 40-22C36-8 36 6 42 20C18 32-14 36-41 30Z', '#FFF3EC', { stroke: '#E0A898', 'stroke-width': 3 }) + ln('M-30-14C-10-10 10-14 28-10M-30 12C-8 8 8 14 26 8', '#E9B3A6', 2) + (more || '')) }
function steel(x, y, r, tip) { return g(mv(x, y, 1, r), (tip || ln('M0 0L-60-9M0 0L-60 9', '#8C9CA4', 7) + ln('M0 0L-60-9M0 0L-60 9', '#E3EAED', 3)) + rc(-300, -11, 244, 22, 10, 'url(#ppSteel)', { stroke: '#6B7C84', 'stroke-width': 2 })) }
/* the eye looking down, upper lid held up */
function down(k, inn) { return rc(-220, -220, 440, 440, 0, '#FDFBF8') + g(mv(0, 62 * k), el(0, -4, 84, 84, 'url(#ppIris)', { stroke: '#33200F', 'stroke-width': 4 }) + el(0, -4, 30, 30, '#160E0A') + el(-22, -30, 13, 10, '#fff', { opacity: .9 })) + inn }
PP.add('pterygium', {
  title: ['Pterygium surgery', 'नाखूना का ऑपरेशन', 'વેલનું ઓપરેશન'],
  line: ['How the growth is removed and the area is covered with a thin patch', 'बढ़ी हुई झिल्ली कैसे हटाई जाती है और जगह को पतली परत से कैसे ढका जाता है', 'વેલ કેવી રીતે કઢાય છે અને તે જગ્યાને પાતળા પડથી કેવી રીતે ઢંકાય છે'],
  cover: [0, .95],
  steps: [
  [11, ['A growth on the white of the eye', 'आँख के सफ़ेद हिस्से पर बढ़ी झिल्ली', 'આંખના સફેદ ભાગ પર થતી વૃદ્ધિ'],
    ['A pterygium is a growth that spreads from the corner near the nose onto the clear front of the eye. It is linked to sun, wind and dust. It is not a cancer. Small ones often need only drops and check-ups.',
     'नाखूना नाक की तरफ़ वाले कोने से आँख के सामने के साफ़ हिस्से पर फैलती झिल्ली है। इसका संबंध धूप, हवा और धूल से है। यह कैंसर नहीं है। छोटे नाखूने में अक्सर सिर्फ़ बूँदें और जाँच काफ़ी होती है।',
     'વેલ નાક તરફના ખૂણામાંથી આંખના આગળના પારદર્શક ભાગ પર ફેલાતી વૃદ્ધિ છે. તેનો સંબંધ તડકો, પવન અને ધૂળ સાથે છે. તે કૅન્સર નથી. નાની વેલમાં ઘણી વાર ફક્ત ટીપાં અને તપાસ પૂરતાં હોય છે.'], 0, 0,
    [[300, 318, 170, 500, ['Growth', 'नाखूना', 'વેલ'], .45]],
    function (p, T) { return d.face({ inside: growth(sg(p, .1, .7), 0) }, op(sg(p, 0, .15), el(690, 84, 74, 74, 'url(#ppGlow)') + el(690, 84, 34, 34, '#FFC93C')) + [0, 1, 2].map(function (i) { var k = (T * .25 + i / 3) % 1; return op(Math.sin(k * Math.PI) * .8, ln('M' + n(mx(-40, 130, k)) + ' ' + (60 + i * 34) + 'q30-18 60 0t60 0', '#fff', 5) + el(mx(0, 190, k), 74 + i * 34, 4, 4, '#8A6A45')) }).join('')) }],
  [10, ['The eye is made numb', 'आँख सुन्न की जाती है', 'આંખ બહેરી કરાય છે'],
    ['Drops and local anaesthetic numb the eye. You stay awake, but you should not feel pain. A soft clip holds the lids, so you need not worry about blinking.',
     'बूँदों और सुन्न करने वाली दवा से आँख सुन्न की जाती है। आप जागते रहते हैं, पर दर्द नहीं होना चाहिए। एक नरम क्लिप पलकों को थामे रखती है, इसलिए पलक झपकने की चिंता न करें।',
     'ટીપાં અને બહેરી કરવાની દવાથી આંખ બહેરી કરાય છે. તમે જાગતા રહો છો, પણ દુખાવો થવો ન જોઈએ. નરમ ક્લિપ પાંપણને પકડી રાખે છે, એટલે પલકારાની ચિંતા ન કરો.'],
    ['A short sting first, then only light pressure. If it hurts, tell the doctor.', 'पहले थोड़ी जलन, फिर सिर्फ़ हल्का दबाव। दर्द हो तो डॉक्टर को बताएँ।', 'પહેલાં થોડી બળતરા, પછી ફક્ત હળવું દબાણ. દુખે તો ડૉક્ટરને કહો.'], 0,
    [[540, 236, 660, 90, ['Soft clip', 'नरम क्लिप', 'નરમ ક્લિપ'], .76]],
    function (p) { var b = sg(p, .55, .68); return d.face({ inside: growth(1, 0) }, d.dripping(d.cl(p / .55), 2) + g(mv(0, -b * 240), d.bottle(100)) + g(mv(400, 322, 1.12), d.clip(sg(p, .62, .76)))) }],
  [11, ['The growth is taken off', 'नाखूना हटाया जाता है', 'વેલ કાઢી લેવાય છે'],
    ['The doctor gently lifts the growth off the clear front of the eye and removes it. This leaves a small bare area on the white of the eye.',
     'डॉक्टर आँख के सामने के साफ़ हिस्से से नाखूने को धीरे से उठाकर हटाते हैं। इससे सफ़ेद हिस्से पर एक छोटी खुली जगह रह जाती है।',
     'ડૉક્ટર આંખના આગળના પારદર્શક ભાગ પરથી વેલને હળવેથી ઊંચકીને કાઢી લે છે. તેથી સફેદ ભાગ પર એક નાની ખુલ્લી જગ્યા રહે છે.'], 0, 0,
    [[250, 320, 190, 505, ['Bare area', 'खुली जगह', 'ખુલ્લી જગ્યા'], .84]],
    function (p) { var a = sg(p, 0, .2), l = sg(p, .22, .55), o = sg(p, .6, .78), tx = mx(360, 290, l) - o * 200, ty = mx(312, 284, l) - o * 150; return d.face({ inside: bare(1) + op(1 - o * 1.2, g(mv(-o * 170, -o * 120), growth(mx(1, .45, l), l))) }, g(mv(400, 322, 1.12), d.clip(1)) + op(1 - sg(p, .74, .82), steel(mx(120, tx, a), mx(60, ty, a), 48))) }],
  [12, ['A thin patch of your own tissue', 'आपकी ही आँख की एक पतली परत', 'તમારી જ આંખનું એક પાતળું પડ'],
    ['A thin patch is taken from the white of the same eye, under the upper lid. That place heals by itself. The patch is moved to cover the bare area.',
     'उसी आँख के सफ़ेद हिस्से से, ऊपर की पलक के नीचे से, एक पतली परत ली जाती है। वह जगह अपने आप भर जाती है। यह परत खुली जगह पर रखी जाती है।',
     'એ જ આંખના સફેદ ભાગમાંથી, ઉપરની પાંપણ નીચેથી, એક પાતળું પડ લેવાય છે. તે જગ્યા જાતે રુઝાઈ જાય છે. આ પડ ખુલ્લી જગ્યા પર મુકાય છે.'],
    ['You may be asked to look down.', 'आपको नीचे देखने को कहा जा सकता है।', 'તમને નીચે જોવાનું કહેવાય.'], 0,
    [[430, 236, 650, 70, ['Thin patch', 'पतली परत', 'પાતળું પડ'], .3, .5]],
    function (p) { var k = sg(p, .02, .2) * (1 - sg(p, .84, .98)), a = sg(p, .24, .34), m = sg(p, .5, .8), y0 = -70; return d.face({ lid: -.16 * k, inside: down(k, g(mv(0, 24 * k), bare(1)) + op(a * (1 - sg(p, .84, .9)), el(8, y0, 46, 30, '#F9E2D9', { stroke: '#E0A898', 'stroke-width': 2, 'stroke-dasharray': '7 7' })) + op(a, patch(mx(8, -128, m), mx(y0, 24 * k, m) - Math.sin(m * Math.PI) * 14, mx(.9, 1, m)))) }, g(mv(400, 322, 1.12), d.clip(1))) }],
  [11, ['The patch is fixed in place', 'परत को जमाया जाता है', 'પડને તેની જગ્યાએ ચોંટાડાય છે'],
    ['Tissue glue or very fine stitches hold the patch in place. Covering the area in this way greatly lowers the chance that the growth comes back.',
     'टिश्यू ग्लू या बहुत महीन टाँके परत को जगह पर रखते हैं। इस तरह जगह ढकने से नाखूने के दोबारा आने की संभावना बहुत घट जाती है।',
     'ટિશ્યૂ ગ્લુ કે ખૂબ ઝીણા ટાંકા પડને તેની જગ્યાએ રાખે છે. આ રીતે જગ્યા ઢાંકવાથી વેલ ફરી થવાની શક્યતા ઘણી ઘટે છે.'], 0, 0,
    [[258, 316, 180, 505, ['Patch in place', 'परत अपनी जगह', 'પડ તેની જગ્યાએ'], .7]],
    function (p, T) { var k = sg(p, .1, .3), o = sg(p, .5, .62), e = ''; if (p > .25 && p < .5) { var q = (p * 9) % 1; e = d.drop(262, mx(214, 306, q * q), .7, '#F2D27A') } return d.face({ inside: bare(1) + patch(-128, 0, 1) + op(sg(p, .3, .5) * (1 - sg(p, .7, 1) * .6), el(-132, 0, 44, 36, '#F7E3A6', { opacity: .5 })) + op(sg(p, .62, .72), ln('M-90-28l10 8M-82 24l12-4M-150-38l-2 12M-150 24l-2 12', '#3C5A8C', 3)) }, g(mv(400, 322, 1.12), d.clip(1 - sg(p, .8, .92))) + op(k * (1 - o), g(mv(262, mx(60, 186, k)), pa('M-5 0L-9-46H9L5 0Z', '#DDE6EA', { stroke: '#8FA9B2', 'stroke-width': 2 }) + rc(-20, -210, 40, 166, 8, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-15, -130, 30, 80, 4, '#F2D27A'))) + e) }],
  [13, ['Healing at home', 'घर पर भरना', 'ઘરે રૂઝ આવવી'],
    ['The eye is red and sore for the first days. The redness can take some weeks to fade. Use all the drops as written, do not rub the eye, wear sunglasses outdoors and do not swim for about 2 weeks.',
     'पहले कुछ दिन आँख लाल रहती है और दुखती है। लाली जाने में कुछ हफ़्ते लग सकते हैं। सारी बूँदें जैसे लिखी हैं वैसे ही डालें, आँख न मलें, बाहर धूप का चश्मा पहनें और लगभग 2 हफ़्ते तैराकी न करें।',
     'પહેલા થોડા દિવસ આંખ લાલ રહે છે અને દુખે છે. લાલાશ જતાં થોડાં અઠવાડિયાં લાગી શકે. બધાં ટીપાં લખ્યા પ્રમાણે જ નાખો, આંખ ન ચોળો, બહાર ગૉગલ્સ પહેરો અને આશરે 2 અઠવાડિયાં તરવા ન જાઓ.'], 0,
    ['if pain or redness increases, sight gets worse, or there is pus.', 'अगर दर्द या लाली बढ़े, नज़र घटे या मवाद आए।', 'જો દુખાવો કે લાલાશ વધે, નજર ઘટે કે પરુ આવે.'],
    [],
    function (p) { var r = 1 - sg(p, .2, .9) * .85; return d.face({ inside: op(r, pa('M-206-60C-150-50-110-36-88-20V20C-110 34-150 50-206 60Z', '#EE9A8C', { opacity: .6 }) + ln('M-196-30C-160-26-130-22-96-14M-196 0C-160 4-130 0-96 4M-196 30C-160 28-130 22-98 18', '#CF5547', 3)) + patch(-128, 0, 1) }) + d.signs(p, ['drop', 'no-hand', 'sun', 'no-swim'], 700, 92, 124) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
