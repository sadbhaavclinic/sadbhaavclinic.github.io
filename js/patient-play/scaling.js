/* Scaling and polishing for patients. Facts must agree with scaling-polishing.html, bleeding-gums.html and dental-aftercare-instructions.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv;
var X = [20, 210, 400, 590, 780];     /* middle of each tooth; the gum runs along the bottom */
function tooth(x, stain) { return pa('M' + (x - 82) + ' 420C' + (x - 90) + ' 300 ' + (x - 96) + ' 200 ' + (x - 84) + ' 120C' + (x - 78) + ' 92 ' + (x + 78) + ' 92 ' + (x + 84) + ' 120C' + (x + 96) + ' 200 ' + (x + 90) + ' 300 ' + (x + 82) + ' 420Z', 'url(#ppTooth)', { stroke: '#D5C9B4', 'stroke-width': 3 }) + op(stain || 0, pa('M' + (x - 80) + ' 420C' + (x - 90) + ' 330 ' + (x - 50) + ' 272 ' + x + ' 272S' + (x + 90) + ' 330 ' + (x + 80) + ' 420Z', '#D9B765', { opacity: .55 })) + ln('M' + (x - 56) + ' 140C' + (x - 62) + ' 180 ' + (x - 62) + ' 220 ' + (x - 58) + ' 250', '#fff', 9, { opacity: .9 }) }
/* gum edge; r = 1 red and swollen, 0 healthy */
function gum(r, clean) {
  var m = mx(392, 372, r), top = mx(318, 300, r), P = [[-90, m], [20, m + 8]], i; if (clean) top = 322;
  P = []; for (i = 0; i < 5; i++) { P.push([X[i] - 95, top]); P.push([X[i] - 58, m - 8]); P.push([X[i], m + 8]); P.push([X[i] + 58, m - 8]) } P.push([X[4] + 95, top]);
  var c = d.cv(P); return pa(c + 'L900 580L-90 580Z', d.mixc('#EE9C97', '#DF6F68', r)) + ln(c, d.mixc('#F7BDB8', '#EE7C74', r), 9) + ln(c, d.mixc('#D97F79', '#BC4A44', r), 2, { transform: 'translate(0 -5)' });
}
/* tartar on tooth i: a = how much is there */
var TS = [[-64, 366, 24, 20], [-36, 384, 26, 17], [-4, 390, 28, 16], [30, 386, 25, 17], [62, 368, 24, 21], [-78, 336, 13, 22], [78, 338, 13, 22]];
function tartar(x, a, soft) { return TS.map(function (q, j) { var k = typeof a === 'function' ? a(j) : a; return k <= .02 ? '' : el(x + q[0], q[1] - 12 * k, q[2] * k, q[3] * k, soft != null ? d.mixc('#F1E6B8', '#B98D3A', soft) : '#B98D3A', { stroke: soft != null ? d.mixc('#DDCB8B', '#8E6722', soft) : '#8E6722', 'stroke-width': 2 }) + el(x + q[0] - 5, q[1] - 12 * k - 5, q[2] * k * .35, q[3] * k * .3, '#fff', { opacity: .3 }) }).join('') }
function row(f) { return X.map(f).join('') }
function shine(x, y, s, T) { var a = .6 + .4 * Math.sin(T * 3 + x); return g(mv(x, y, s * a), pa('M0-26L6-6L26 0L6 6L0 26L-6 6L-26 0L-6-6Z', '#fff', { stroke: '#8CC4D8', 'stroke-width': 2 })) }
var MB = '#8A3A3A';
/* a tooth cut from the side: crown up, root in the gum, on the left a pocket holding tartar */
function side(tar, r) {
  return pa('M0 560V350C90 318 210 322 292 300C318 292 330 304 334 326C338 380 346 440 352 560Z', d.mixc('#EE9C97', '#DF6F68', r)) + pa('M800 560V340C700 322 590 322 512 300C488 294 474 304 470 326C464 380 458 440 452 560Z', '#EE9C97') +
    pa('M0 560V440C110 424 220 424 302 430C318 470 326 520 330 560Z', '#F3E3C6') + pa('M800 560V440C700 424 590 424 500 430C486 470 478 520 474 560Z', '#F3E3C6') +
    pa('M342 560C336 470 326 380 318 322C306 250 308 180 330 128C352 88 384 112 402 120C422 110 456 90 474 128C496 180 498 250 486 322C478 380 468 470 460 560Z', '#F0DDB4', { stroke: '#CDB787', 'stroke-width': 3 }) +
    pa('M318 318C306 250 308 180 330 128C352 88 384 112 402 120C422 110 456 90 474 128C496 180 498 250 486 318C450 300 430 296 402 296S350 300 318 318Z', '#FFFDF7', { stroke: '#D5C9B4', 'stroke-width': 3 }) + pa('M384 560C382 440 372 330 370 250C368 206 436 206 434 250C432 330 422 440 420 560Z', '#EFA08F') +
    [[312, 276, 11, 20], [318, 312, 12, 22], [325, 350, 10, 22], [330, 384, 8, 18]].map(function (q, i) { var a = tar(i); return a <= .02 ? '' : el(q[0], q[1], q[2] * a, q[3] * a, i < 2 ? '#B98D3A' : '#7B5A2A', { stroke: '#6B4A1C', 'stroke-width': 2 }) }).join('');
}
PP.add('scaling', {
  title: ['Teeth scaling and polishing', 'दाँतों की सफ़ाई (स्केलिंग और पॉलिशिंग)', 'દાંતની સફાઈ (સ્કેલિંગ અને પોલિશિંગ)'],
  line: ['How tartar is removed, and why it does not make teeth loose', 'टार्टर कैसे हटाया जाता है, और इससे दाँत ढीले क्यों नहीं होते', 'છારી કેવી રીતે કઢાય છે, અને તેનાથી દાંત ઢીલા કેમ થતા નથી'],
  cover: [2, .5],
  steps: [
  { s: 12, t: ['A soft layer turns into hard tartar', 'नरम परत सख़्त टार्टर बन जाती है', 'નરમ પડ કઠણ છારી બની જાય છે'],
    c: ['A soft, sticky layer called plaque forms on the teeth every day. If it is not brushed away, it hardens into tartar. A brush cannot remove tartar. The gums become red and may bleed.',
        'दाँतों पर हर दिन एक नरम, चिपचिपी परत (प्लाक) जमती है। ब्रश से न हटे तो वह सख़्त होकर टार्टर बन जाती है। टार्टर ब्रश से नहीं निकलता। मसूड़े लाल हो जाते हैं और उनसे खून आ सकता है।',
        'દાંત પર રોજ એક નરમ, ચીકણું પડ (પ્લાક) જામે છે. બ્રશથી ન નીકળે તો તે કઠણ થઈને છારી (ટાર્ટર) બની જાય છે. છારી બ્રશથી નીકળતી નથી. પેઢાં લાલ થાય છે અને તેમાંથી લોહી આવી શકે.'],
    l: [Object.assign([400, 384, 260, 60, ['Plaque', 'प्लाक', 'પ્લાક']], { from: .18, to: .42 }), Object.assign([400, 384, 260, 60, ['Tartar', 'टार्टर', 'છારી']], { from: .58 }), Object.assign([590, 470, 590, 520, ['Red gum', 'लाल मसूड़ा', 'લાલ પેઢું']], { from: .72 })],
    f: function (p) { var a = sg(p, .05, .4), h = sg(p, .42, .65), r = sg(p, .5, .8); return d.bg(MB) + row(function (x) { return tooth(x, h * .8) }) + row(function (x) { return tartar(x, a, h) }) + gum(r) } },
  { s: 9, t: ['You lie back in the chair', 'आप कुर्सी पर पीछे टिकते हैं', 'તમે ખુરશીમાં પાછળ ટેકો લો છો'],
    c: ['The dentist first checks your teeth and gums. A small tube in the mouth takes away the water, so you can rest and breathe through your nose.',
        'डेंटिस्ट पहले आपके दाँत और मसूड़े देखते हैं। मुँह में एक छोटी नली पानी खींचती रहती है, इसलिए आप आराम से रहें और नाक से साँस लें।',
        'ડેન્ટિસ્ટ પહેલાં તમારા દાંત અને પેઢાં તપાસે છે. મોંમાં એક નાની નળી પાણી ખેંચતી રહે છે, એટલે તમે નિરાંતે રહો અને નાકથી શ્વાસ લો.'],
    feel: ['If you want to stop for a moment, just raise your hand.', 'थोड़ा रुकना हो तो बस हाथ उठा दें।', 'થોડું અટકવું હોય તો બસ હાથ ઊંચો કરો.'],
    l: [Object.assign([392, 262, 560, 70, ['Small water tube', 'पानी खींचने वाली नली', 'પાણી ખેંચતી નળી']], { from: .45 })],
    f: function (p, T) { var a = sg(p, .0, .3), t = sg(p, .3, .45), hand = sg(p, .6, .72) * (1 - sg(p, .9, 1)); return d.bg() + rc(0, 500, 800, 60, 0, '#C9DDE2') + g(mv(140, 232, 1.18), d.bust({ mask: 1, long: 1, tall: 1, top: '#3FA0A8' })) +
        rc(430, 430, 70, 74, 6, '#9FB4BC') + rc(380, 494, 190, 16, 8, '#8FA9B2') + g('rotate(' + d.n(mx(18, 0, a)) + ' 470 420)', pa('M232 318C226 294 254 284 278 296L440 388H690C714 388 714 428 690 428H440C424 428 414 424 402 418L246 334C240 330 234 326 232 318Z', '#E0662A') +
          pa('M352 326C400 318 470 350 520 352C600 352 660 360 716 356C730 356 732 386 716 388H440Z', '#4F7FA8') + pa('M330 312C366 296 430 322 470 344L462 390H430L330 342Z', '#F2C14E') +
          g(mv(312, 282, .62, -62), d.head({ hair: '#2B1D16', mouth: 1 })) + op(hand, ln('M420 342C446 300 462 262 466 226', '#C48A62', 19) + el(467, 212, 15, 18, '#D9A27A') + ln('M458 204V186M467 200V180M476 204V188', '#D9A27A', 7)) + (hand < .5 ? ln('M408 338C440 372 480 378 520 372', '#C48A62', 17) : '')) +
        op(t, ln('M350 262C372 236 400 250 404 282C410 330 560 300 620 250C660 216 740 240 800 210', '#fff', 11) + ln('M350 262C372 236 400 250 404 282C410 330 560 300 620 250C660 216 740 240 800 210', '#4FA8D8', 4, { 'stroke-dasharray': '10 14', 'stroke-dashoffset': d.n(-T * 40) })) + ln('M420 0V60L330 110', '#A9BEC6', 14) + pa('M296 96L352 78L366 118L312 138Z', '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + pa('M312 138L366 118L372 250L290 262Z', '#FFE48A', { opacity: .28 }) } },
  { s: 13, t: ['The tartar is loosened', 'टार्टर को ढीला करके हटाते हैं', 'છારીને છૂટી પાડીને કઢાય છે'],
    c: ['The tip of the scaler shakes very fast and sprays water. This breaks the tartar into bits and washes it away. The tip works on the tartar. It does not cut or file the tooth.',
        'स्केलर की नोक बहुत तेज़ी से थरथराती है और पानी छिड़कती है। इससे टार्टर टूटकर पानी के साथ बह जाता है। नोक टार्टर पर काम करती है। वह दाँत को काटती या घिसती नहीं।',
        'સ્કેલરની અણી ખૂબ ઝડપથી ધ્રૂજે છે અને પાણી છાંટે છે. તેનાથી છારી તૂટીને પાણી સાથે નીકળી જાય છે. અણી છારી પર કામ કરે છે. તે દાંતને કાપતી કે ઘસતી નથી.'],
    feel: ['A buzzing sound, cold water and sometimes sensitivity. The gums may bleed a little. If it hurts, tell us; the gums can be numbed.', 'भनभनाहट की आवाज़, ठंडा पानी और कभी-कभी झनझनाहट। मसूड़ों से थोड़ा खून आ सकता है। दर्द हो तो बताएँ, मसूड़े सुन्न किए जा सकते हैं।', 'ગણગણાટનો અવાજ, ઠંડું પાણી અને ક્યારેક સેન્સિટિવિટી. પેઢાંમાંથી થોડું લોહી આવી શકે. દુખે તો કહો, પેઢાં બહેરાં કરી શકાય છે.'],
    l: [],
    f: function (p, T) { var q = d.cl((p - .1) / .8), tx = mx(-110, 860, q), sh = Math.sin(T * 46) * 2.5, s = '', i, near = X.reduce(function (m, x) { return Math.min(m, Math.abs(x - tx)) }, 999), y = 372 - 44 * sg(near / 95, .55, 1);
      for (i = 0; i < 20; i++) { var k = (T * 1.9 + i / 20) % 1, an = -2.7 + (i * 1.93 % 2.3); s += op((1 - k) * .85, el(tx + 6 + Math.cos(an) * k * 120, y + Math.sin(an) * k * 105 + k * k * 90, 7, 8, '#8FD0F2', { stroke: '#4FA8D8', 'stroke-width': 1.5 })) }
      if (q > 0 && q < 1) for (i = 0; i < 5; i++) { var k2 = (T * 1.1 + i / 5) % 1; s += op((1 - k2) * (near < 90 ? 1 : 0), g(mv(tx + 14 + (i * 37 % 80) * k2, y - 40 * k2 + 170 * k2 * k2, 1.5, k2 * 300), pa('M-9-5L4-9L10 3L-2 9Z', '#B98D3A', { stroke: '#8E6722', 'stroke-width': 1.5 }))) }
      return d.bg(MB) + row(function (x) { return tooth(x, .8 * (1 - d.cl((tx - x + 90) / 180))) }) + row(function (x) { return tartar(x, function (j) { return d.cl(1 - (tx - (x + TS[j][0]) + 16) / 24) }) }) + gum(1) + s +
        g(mv(tx + sh, y), ln('M0 0C-10-44 6-84 46-116', '#8C9CA4', 15) + ln('M0 0C-10-44 6-84 46-116', '#DDE6EA', 9) + g(mv(46, -116, 1, -52), rc(-4, -17, 70, 34, 12, '#2E8C96') + rc(58, -22, 420, 44, 20, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }))) } },
  { s: 11, t: ['Cleaning just under the gum', 'मसूड़े के ठीक नीचे की सफ़ाई', 'પેઢાંની સહેજ નીચે સફાઈ'],
    c: ['Tartar also hides just below the edge of the gum, where you cannot see it. It is gently cleaned away with a fine tip or a hand instrument. If the gum disease is deeper, the dentist will plan separate treatment.',
        'टार्टर मसूड़े के किनारे के ठीक नीचे भी छिपा होता है, जहाँ वह दिखता नहीं। उसे महीन नोक या हाथ के औज़ार से धीरे से साफ़ किया जाता है। मसूड़ों की बीमारी गहरी हो तो डेंटिस्ट अलग इलाज की योजना बनाते हैं।',
        'છારી પેઢાંની ધારની સહેજ નીચે પણ છુપાયેલી હોય છે, જ્યાં તે દેખાતી નથી. તેને ઝીણી અણી કે હાથના સાધનથી હળવેથી સાફ કરાય છે. પેઢાંનો રોગ ઊંડો હોય તો ડેન્ટિસ્ટ અલગ સારવાર નક્કી કરે છે.'],
    l: [Object.assign([328, 372, 150, 500, ['Hidden tartar', 'छिपा हुआ टार्टर', 'છુપાયેલી છારી']], { from: .06, to: .5 }), Object.assign([600, 380, 660, 500, ['Gum', 'मसूड़ा', 'પેઢું']], { from: .1 })],
    f: function (p) { var c = d.cl((p - .22) / .62) * 4, i = Math.min(3, Math.floor(c)), k = c - i, hit = [[306, 292], [310, 328], [318, 364], [324, 396]], h = hit[i], y = p > .86 ? mx(h[1], 120, sg(p, .86, 1)) : p < .22 ? mx(60, 292, sg(p, .05, .22)) : mx(h[1], h[1] - 34, k > .5 ? sg(k, .5, 1) : 0), x = p < .22 || p > .86 ? h[0] - 14 * (p > .86 ? sg(p, .86, 1) : 1 - sg(p, .05, .22)) : h[0], hl = sg(p, .5, .95);
      return d.bg() + side(function (j) { return p > .86 ? 0 : d.cl(1 - (c - j - .45) / .45) }, 1 - hl * .6) + g(mv(x, y), ln('M0 0C-12-8-18-30-20-56C-22-96-44-130-62-150', '#7F9099', 11) + ln('M0 0C-12-8-18-30-20-56C-22-96-44-130-62-150', '#E3EAED', 6) + g(mv(-62, -150, 1, 48), rc(-330, -14, 334, 28, 12, 'url(#ppSteel)', { stroke: '#6B7C84', 'stroke-width': 2 }))) } },
  { s: 10, t: ['Polishing', 'पॉलिशिंग', 'પોલિશિંગ'],
    c: ['A soft rubber cup with paste turns on each tooth. It makes the surface smooth and lifts stains from tea, coffee or tobacco. It does not change the natural colour of the teeth.',
        'पेस्ट लगा एक नरम रबर कप हर दाँत पर घूमता है। इससे सतह चिकनी होती है और चाय, कॉफ़ी या तंबाकू के दाग हटते हैं। दाँतों का कुदरती रंग नहीं बदलता।',
        'પેસ્ટ લગાડેલો નરમ રબરનો કપ દરેક દાંત પર ફરે છે. તેનાથી સપાટી લીસી થાય છે અને ચા, કૉફી કે તમાકુના ડાઘ નીકળે છે. દાંતનો કુદરતી રંગ બદલાતો નથી.'],
    feel: ['A gentle tickle and the taste of the paste.', 'हल्की गुदगुदी और पेस्ट का स्वाद।', 'હળવી ગલીપચી અને પેસ્ટનો સ્વાદ.'],
    l: [],
    f: function (p, T) { var q = d.cl((p - .08) / .84), tx = mx(-90, 890, q), y = 262 + Math.sin(T * 2.4) * 44, i, s = ''; for (i = 0; i < 6; i++) { var a = T * 9 + i * 1.047; s += ln('M0 0L' + d.n(Math.cos(a) * 40) + ' ' + d.n(Math.sin(a) * 36), '#E8EEF0', 4) }
      return d.bg(MB) + row(function (x) { return tooth(x, .45 * (1 - d.cl((tx - x + 60) / 120))) }) + gum(.75) + row(function (x, j) { return tx > x + 110 ? shine(x + 34, 170, .9, T) : '' }) + op(.8, el(tx + Math.cos(T * 9) * 6, y + Math.sin(T * 9) * 5, 60, 54, '#CDEBE6')) +
        g(mv(tx + 26, y - 20, 1, -40), rc(0, -24, 74, 48, 14, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(66, -19, 440, 38, 16, 'url(#ppSteel)', { stroke: '#6B7C84', 'stroke-width': 2 })) + el(tx, y, 46, 42, '#F2A07B', { stroke: '#C66B42', 'stroke-width': 4 }) + g(mv(tx, y), s) + el(tx, y, 12, 11, '#C66B42') } },
  { s: 12, t: ['What is normal afterwards', 'बाद में क्या सामान्य है', 'પછી શું સામાન્ય છે'],
    c: ['Teeth may feel sensitive to cold and the gums a little sore for a few days. You may notice small gaps, because tartar was filling them. Scaling does not make healthy teeth loose.',
        'कुछ दिन दाँतों में ठंडा लग सकता है और मसूड़े थोड़े दुख सकते हैं। आपको छोटी जगहें महसूस हो सकती हैं, क्योंकि पहले उनमें टार्टर भरा था। स्केलिंग से स्वस्थ दाँत ढीले नहीं होते।',
        'થોડા દિવસ દાંતમાં ઠંડું લાગી શકે અને પેઢાં થોડાં દુખી શકે. તમને નાની જગ્યાઓ લાગી શકે, કારણ કે પહેલાં તેમાં છારી ભરેલી હતી. સ્કેલિંગથી તંદુરસ્ત દાંત ઢીલા થતા નથી.'],
    l: [Object.assign([495, 300, 495, 60, ['Tartar was here', 'यहाँ टार्टर था', 'અહીં છારી હતી']], { from: .15 }), Object.assign([210, 470, 210, 520, ['Gum heals', 'मसूड़ा ठीक होता है', 'પેઢું સારું થાય છે']], { from: .6 })],
    f: function (p, T) { var gh = (1 - sg(p, .1, .45)) * .9, h = sg(p, .35, .85); return d.bg(MB) + row(function (x) { return tooth(x, 0) }) + op(gh, row(function (x) { return tartar(x, 1) }) ) + gum(.75 * (1 - h), 1) + op(h, [210, 400, 590].map(function (x) { return shine(x + 34, 170, .8, T) }).join('')) } },
  { s: 11, t: ['Keep them clean at home', 'घर पर साफ़ रखें', 'ઘરે સ્વચ્છ રાખો'],
    c: ['Brush gently twice a day with a fluoride toothpaste, and clean between the teeth once a day. The dentist will tell you when to come again, depending on your gums.',
        'फ्लोराइड वाले टूथपेस्ट से दिन में दो बार हल्के हाथ से ब्रश करें, और दिन में एक बार दाँतों के बीच सफ़ाई करें। दोबारा कब आना है, यह डेंटिस्ट आपके मसूड़े देखकर बताएँगे।',
        'ફ્લોરાઇડવાળી ટૂથપેસ્ટથી દિવસમાં બે વાર હળવા હાથે બ્રશ કરો, અને દિવસમાં એક વાર દાંતની વચ્ચે સફાઈ કરો. ફરી ક્યારે આવવું તે ડેન્ટિસ્ટ તમારાં પેઢાં જોઈને કહેશે.'],
    warn: ['if bleeding does not stop, swelling increases or pain is strong.', 'अगर खून बंद न हो, सूजन बढ़े या तेज़ दर्द हो।', 'જો લોહી બંધ ન થાય, સોજો વધે કે સખત દુખાવો થાય.'],
    l: [],
    f: function (p, T) { var q = Math.sin(T * 5) * 26, sw = mx(140, 660, .5 - .5 * Math.cos(T * .55)), i, s = ''; for (i = 0; i < 9; i++) s += el(sw - 70 + i * 20 + q, 300 + (i * 37 % 46), 9 + i % 3 * 4, 9 + i % 3 * 4, '#fff', { opacity: .85 });
      for (var b = '', j = 0; j < 9; j++) b += rc(-84 + j * 19, 0, 13, 46, 5, j % 2 ? '#fff' : '#8FD0EE');
      return d.bg(MB) + row(function (x) { return tooth(x, 0) }) + gum(0, 1) + s + g(mv(sw + q, 282, 1, -6), b + rc(-94, -24, 196, 30, 13, '#2E8C96') + pa('M96-20C150-18 170-4 220-4H700V26H220C170 24 150 8 96 4Z', '#2E8C96')) + shine(210, 160, .8, T) + shine(610, 150, .9, T) } }
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
