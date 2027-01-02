/* Eye pressure test for patients: the clinic uses the air puff (non-contact) machine. Facts must agree with eye-pressure-test.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv;
var machine = d.machine, rest = d.rest;
function light(x, y, a) { return op(a, el(x, y, 34, 34, 'url(#ppGlow)')) + el(x, y, 5, 5, '#3FAE5A') }
function flow(path, n, T, c) { return ln(path, c || '#3E9BD0', 7, { 'stroke-dasharray': '1 24', 'stroke-dashoffset': d.n(-T * 30) }) }
function gauge(x, y, s, v) {       /* 0 to 40 mmHg in a half circle; the usual range is green */
  function q(a, r) { var t = Math.PI * (1 - a / 40); return d.n(Math.cos(t) * r) + ' ' + d.n(-Math.sin(t) * r) }
  function arc(a, b, c) { return ln('M' + q(a, 100) + 'A100 100 0 0 1 ' + q(b, 100), c, 26, { 'stroke-linecap': 'butt' }) }
  return g(mv(x, y, s), arc(0, 9.6, '#C9D8DD') + arc(10, 21, '#4FB06D') + arc(21.4, 40, '#E9A23B') + ln('M0 0L' + q(v, 78), '#23424C', 8) + el(0, 0, 13, 13, '#23424C') + ['10', '21'].map(function (t) { var k = q(+t, 136).split(' '); return '<text x="' + k[0] + '" y="' + k[1] + '" text-anchor="middle" font-size="30" font-weight="600" fill="#23424C">' + t + '</text>' }).join(''));
}
PP.add('eye-pressure', {
  title: ['Eye pressure test', 'आँख के दबाव की जाँच', 'આંખના દબાણની તપાસ'],
  line: ['The quick air puff test that helps to find glaucoma early', 'हवा की हल्की फुहार वाली छोटी जाँच, जो काला मोतिया जल्दी पकड़ने में मदद करती है', 'હવાની હળવી ફૂંકવાળી ટૂંકી તપાસ, જે ઝામર વહેલો પકડવામાં મદદ કરે છે'],
  cover: [3, .47],
  steps: [
  { s: 13, t: ['Why we check the pressure', 'दबाव क्यों जाँचते हैं', 'દબાણ શા માટે તપાસીએ છીએ'],
    c: ['Your eye makes a clear fluid and drains it all day. If it drains too slowly, the pressure inside rises. High pressure can slowly harm the nerve of the eye. This is glaucoma, and it usually gives no pain or warning.',
        'आपकी आँख दिन भर एक साफ़ पानी बनाती और बाहर निकालती रहती है। यह धीरे निकले तो अंदर का दबाव बढ़ जाता है। ज़्यादा दबाव आँख की नस को धीरे-धीरे नुकसान पहुँचा सकता है। इसे काला मोतिया (ग्लूकोमा) कहते हैं। इसमें आमतौर पर न दर्द होता है, न कोई चेतावनी मिलती है।',
        'તમારી આંખ આખો દિવસ એક ચોખ્ખું પ્રવાહી બનાવે છે અને બહાર કાઢે છે. તે ધીમે નીકળે તો અંદરનું દબાણ વધે છે. વધારે દબાણ આંખની નસને ધીમે ધીમે નુકસાન કરી શકે. આને ઝામર (ગ્લુકોમા) કહે છે. તેમાં સામાન્ય રીતે દુખાવો કે ચેતવણી હોતી નથી.'],
    l: [[262, 196, 150, 70, ['Fluid drains here', 'पानी यहाँ से निकलता है', 'પ્રવાહી અહીંથી નીકળે છે']], Object.assign([628, 316, 640, 440, ['Nerve of the eye', 'आँख की नस', 'આંખની નસ']], { from: .55 })],
    f: function (p, T) { var h = sg(p, .45, .75), s = '', i, pu = h * (1 + .12 * Math.sin(T * 4)); for (i = 0; i < 7; i++) { var a = (-62 + i * 20.7) * Math.PI / 180, r0 = 96, r1 = 96 + 46 * pu; s += ln('M' + d.n(478 + Math.cos(a) * r0) + ' ' + d.n(280 + Math.sin(a) * r0) + 'L' + d.n(478 + Math.cos(a) * r1) + ' ' + d.n(280 + Math.sin(a) * r1) + 'm' + d.n(-Math.cos(a - .6) * 16) + ' ' + d.n(-Math.sin(a - .6) * 16) + 'L' + d.n(478 + Math.cos(a) * r1) + ' ' + d.n(280 + Math.sin(a) * r1) + 'l' + d.n(-Math.cos(a + .6) * 16) + ' ' + d.n(-Math.sin(a + .6) * 16), '#D9541E', 6) }
      return d.bg() + g('translate(-22 44) scale(.92)', d.eye({ cloud: 0 }) + op(1 - h * .75, flow('M352 212C338 236 326 250 318 262C300 246 304 214 312 192', 6, T * (1 - h * .0))) + op(1 - h * .75, flow('M352 348C338 324 326 310 318 298C300 314 304 346 312 368', 6, T)) + op(1 - h, ln('M308 176L286 138m2 15l-2-15l13 8', '#3E9BD0', 6) + ln('M308 384L286 422m2-15l-2 15l13-8', '#3E9BD0', 6)) + op(h, s + pa('M640 262C690 262 716 270 740 276V322C710 322 690 330 636 330Z', '#E0662A', { opacity: .55 }))) } },
  { s: 9, t: ['Sit and rest your chin', 'बैठकर ठोड़ी टिकाएँ', 'બેસીને હડપચી ટેકવો'],
    c: ['Take off your glasses or contact lenses. Put your chin on the rest and your forehead against the band. No drops and no injection are needed for this test.',
        'चश्मा या कॉन्टैक्ट लेंस उतार दें। ठोड़ी को सहारे पर रखें और माथा पट्टी से लगाएँ। इस जाँच के लिए न बूँदें चाहिए, न इंजेक्शन।',
        'ચશ્માં કે કૉન્ટેક્ટ લેન્સ ઉતારી દો. હડપચી ટેકા પર મૂકો અને કપાળ પટ્ટીને અડાડો. આ તપાસ માટે ટીપાં કે ઇન્જેક્શનની જરૂર નથી.'],
    l: [Object.assign([344, 190, 470, 60, ['Forehead here', 'माथा यहाँ', 'કપાળ અહીં']], { from: .5 }), Object.assign([330, 372, 470, 500, ['Chin here', 'ठोड़ी यहाँ', 'હડપચી અહીં']], { from: .6 })],
    f: function (p) { var a = sg(p, .15, .45), gl = 1 - sg(p, .0, .15); return d.bg() + g(mv(mx(185, 262, a), 262, 1.12), pa('M-150 300C-150 190-100 146-58 138H6C50 150 72 200 74 300Z', '#2E8C96') + d.head({ hair: '#3A2A22' }) + op(gl, el(58, -8, 13, 17, 'none', { stroke: '#23424C', 'stroke-width': 5 }) + ln('M46-10L-16 2', '#23424C', 5))) + g(mv(262, 262, 1.12), rest()) + g(mv(430, 253, 1.2), machine(el(150, -24, 30, 30, '#8A5A34') + el(150, -24, 13, 13, '#160E0A') + el(141, -34, 5, 4, '#fff'))) + rc(0, 436, 800, 124, 0, '#C9DDE2') + rc(0, 436, 800, 12, 0, '#A9BEC6') } },
  { s: 8, t: ['Look at the small light', 'छोटी रोशनी की ओर देखें', 'નાના પ્રકાશ તરફ જુઓ'],
    c: ['Look straight at the small light inside the machine. Keep both eyes wide open, breathe normally and stay still for a few seconds.',
        'मशीन के अंदर छोटी रोशनी की ओर सीधे देखें। दोनों आँखें पूरी खुली रखें, सामान्य साँस लें और कुछ सेकंड स्थिर रहें।',
        'મશીનની અંદરના નાના પ્રકાશ તરફ સીધું જુઓ. બંને આંખો પૂરી ખુલ્લી રાખો, સામાન્ય શ્વાસ લો અને થોડી સેકન્ડ સ્થિર રહો.'],
    l: [Object.assign([470, 244, 560, 70, ['Small light', 'छोटी रोशनी', 'નાનો પ્રકાશ']], { from: .2 })],
    f: function (p, T) { var a = .7 + .3 * Math.sin(T * 3), x = mx(600, 470, sg(p, 0, .3)); return d.bg() + g(mv(150, 280, 1.9), d.head({ hair: '#3A2A22' })) + ln('M300 262H' + d.n(x - 6), '#3FAE5A', 4, { 'stroke-dasharray': '3 13', 'stroke-dashoffset': d.n(T * 22) }) + g(mv(x, 262, 1.75), machine()) + light(x, 262, a) } },
  { s: 10, t: ['A soft puff of air', 'हवा की हल्की फुहार', 'હવાની હળવી ફૂંક'],
    c: ['The machine sends one short puff of air. The air flattens the clear front of the eye very slightly for a moment, and it springs straight back. Nothing but air touches your eye.',
        'मशीन हवा की एक छोटी फुहार छोड़ती है। हवा आँख के सामने के साफ़ हिस्से को एक पल के लिए ज़रा-सा दबाती है और वह तुरंत वापस आ जाता है। हवा के सिवा कुछ भी आँख को नहीं छूता।',
        'મશીન હવાની એક ટૂંકી ફૂંક છોડે છે. હવા આંખના આગળના પારદર્શક ભાગને એક પળ માટે સહેજ દબાવે છે અને તે તરત પાછો આવી જાય છે. હવા સિવાય કંઈ આંખને અડતું નથી.'],
    feel: ['The puff may surprise you, but it does not hurt.', 'फुहार से आप चौंक सकते हैं, पर दर्द नहीं होता।', 'ફૂંકથી તમે ચોંકી શકો, પણ દુખતું નથી.'],
    l: [Object.assign([292, 262, 210, 74, ['Puff of air', 'हवा की फुहार', 'હવાની ફૂંક']], { from: .36, to: .49 }), Object.assign([401, 336, 300, 505, ['Front of the eye', 'आँख का सामने का हिस्सा', 'આંખનો આગળનો ભાગ']], { from: .08 })],
    f: function (p) { var a = sg(p, .34, .42), b = d.cl((p - .34) / .22), dent = p > .4 ? Math.sin(d.cl((p - .4) / .16) * Math.PI) : 0, s = '', i; for (i = -2; i <= 2; i++) s += ln('M' + d.n(mx(216, 290, d.cl(b * 1.5 - .3))) + ' ' + (280 + i * 15) + 'L' + d.n(mx(216, 366 + Math.abs(i) * 3, d.cl(b * 2))) + ' ' + d.n(280 + i * 24), '#5FB4DC', 7 - Math.abs(i));
      return d.bg() + g('translate(150 15) scale(.95)', d.eye({ cloud: 0, dent: dent * .85 })) + (b > 0 && b < 1 ? op(Math.sin(b * Math.PI) * 1.2, s) : '') + g(mv(208, 280, 1.9) + ' scale(-1 1)', machine()) } },
  { s: 9, t: ['The machine shows a number', 'मशीन एक नंबर दिखाती है', 'મશીન એક આંક બતાવે છે'],
    c: ['From this tiny movement the machine works out the pressure. It is usually between 10 and 21 (mmHg). The test takes a few seconds for each eye and may be repeated to be sure.',
        'इस ज़रा-सी हलचल से मशीन दबाव का हिसाब लगाती है। यह आमतौर पर 10 से 21 (mmHg) के बीच होता है। हर आँख में कुछ सेकंड लगते हैं। पक्का करने के लिए जाँच दोहराई जा सकती है।',
        'આ સહેજ હલનચલન પરથી મશીન દબાણ ગણે છે. તે સામાન્ય રીતે 10થી 21 (mmHg)ની વચ્ચે હોય છે. દરેક આંખમાં થોડી સેકન્ડ લાગે છે. ખાતરી માટે તપાસ ફરી કરી શકાય.'],
    l: [Object.assign([352, 205, 200, 50, ['Usual range', 'सामान्य सीमा', 'સામાન્ય મર્યાદા']], { from: .6 })],
    f: function (p) { var v = mx(0, 16, sg(p, .15, .55)); return d.bg() + rc(140, 96, 520, 376, 34, '#F8FBFC', { stroke: '#8FA9B2', 'stroke-width': 5 }) + gauge(400, 340, 1.42, v) + '<text x="400" y="432" text-anchor="middle" font-size="58" font-weight="700" fill="#23424C">' + Math.round(v) + '<tspan font-size="26" font-weight="600" dx="10">mmHg</tspan></text>' + rc(300, 472, 200, 88, 0, '#A9BEC6') } },
  { s: 11, t: ['One number is not the whole answer', 'सिर्फ़ एक नंबर पूरा जवाब नहीं है', 'ફક્ત એક આંક પૂરો જવાબ નથી'],
    c: ['Some people have high pressure without glaucoma, and some have glaucoma with normal pressure. So the doctor also looks at the nerve of the eye and may advise a field test.',
        'कुछ लोगों में दबाव ज़्यादा होता है पर काला मोतिया नहीं होता, और कुछ में दबाव सामान्य होने पर भी काला मोतिया होता है। इसलिए डॉक्टर आँख की नस भी देखते हैं और फ़ील्ड टेस्ट की सलाह दे सकते हैं।',
        'કેટલાક લોકોમાં દબાણ વધારે હોય પણ ઝામર હોતો નથી, અને કેટલાકમાં દબાણ સામાન્ય હોય તો પણ ઝામર હોય છે. એટલે ડૉક્ટર આંખની નસ પણ જુએ છે અને ફિલ્ડ ટેસ્ટની સલાહ આપી શકે.'],
    l: [Object.assign([152, 372, 152, 440, ['Pressure', 'दबाव', 'દબાણ']], { from: .08 }), Object.assign([400, 372, 400, 440, ['Nerve', 'नस', 'નસ']], { from: .36 }), Object.assign([648, 372, 648, 440, ['Field test', 'फ़ील्ड टेस्ट', 'ફિલ્ડ ટેસ્ટ']], { from: .64 })],
    f: function (p, T) { var i, v = '', F = '', k = [sg(p, .02, .14), sg(p, .3, .42), sg(p, .58, .7)], m = Math.floor(T * 1.4) % 6;
      v = el(-34, 0, 32, 38, '#F7C98B') + el(-36, 0, 13, 16, '#FFF0CF') + ['M-36-6C-34-44-10-76 40-84', 'M-36 6C-34 44-10 76 40 84', 'M-38-6C-46-50-70-70-100-78', 'M-38 6C-46 50-70 70-100 78'].map(function (q) { return ln(q, '#A82F22', 5) + ln(q, '#D0543F', 2, { transform: 'translate(8 3)' }) }).join('') + el(58, 2, 15, 15, '#B5502E', { opacity: .55 });
      F = el(0, 0, 118, 118, '#EEF3F5') + [[-60, -40], [44, -62], [66, 28], [-38, 58], [10, 74], [-76, 14]].map(function (q, j) { return el(q[0], q[1], j === m ? 9 : 4, j === m ? 9 : 4, j === m ? '#F2A516' : '#C4D3D8') }).join('') + ln('M-10 0H10M0-10V10', '#2F9E5B', 5);
      return d.bg() + op(k[0], d.win(152, 250, .92, rc(-130, -130, 260, 260, 0, '#fff') + gauge(0, 36, .78, 16))) + op(k[1], d.win(400, 250, .92, rc(-130, -130, 260, 260, 0, '#E98A55') + v)) + op(k[2], d.win(648, 250, .92, F)) + op(k[1], ln('M268 250h16m-8-8v16', '#23424C', 5)) + op(k[2], ln('M516 250h16m-8-8v16', '#23424C', 5)) } }
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
