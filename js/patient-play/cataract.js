/* Cataract surgery for patients. Facts must agree with cataract-surgery.html and after-cataract-surgery-care.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv;
var U = [.618, .786], IN = [298, 182];                       /* direction and place of the tiny opening */
function zoom(t) { var z = mx(.85, 1.9, t), fx = mx(582, 385, t), fy = mx(247, 262, t); return 'translate(400 280) scale(' + d.n(z * 100) / 100 + ') translate(' + d.n(-fx) + ' ' + d.n(-fy) + ')' }
/* instrument whose tip is k units beyond the opening */
function tool(k, w, c, more) { var x = IN[0] + U[0] * k, y = IN[1] + U[1] * k; return g(mv(x, y, 1, 51.8), rc(-130, -w / 2, 130, w, w / 2, c, { stroke: '#6B7C84', 'stroke-width': 1.2 }) + pa('M-128 ' + -w / 2 + 'L-150 ' + -w * 1.1 + 'H-340V' + w * 1.1 + 'H-150L-128 ' + w / 2 + 'Z', 'url(#ppSteel)', { stroke: '#6B7C84', 'stroke-width': 1.2 }) + (more || '')) }
var bag = ln('M358 236C370 212 392 212 402 232C416 262 416 298 402 328C392 348 370 348 358 324', '#5E9DB8', 3);
var cut = ln('M291 190L305 174', '#E0662A', 6);
/* six pieces of the cloudy lens */
var PC = [[[362, 240], [380, 222], [384, 256], [358, 262]], [[382, 222], [398, 238], [406, 262], [386, 258]], [[355, 265], [382, 260], [382, 288], [351, 292]], [[386, 261], [408, 266], [409, 294], [385, 290]], [[352, 296], [382, 292], [380, 338], [361, 322]], [[385, 294], [408, 298], [398, 324], [383, 338]]];
function pieces(p) {
  var s = '', tip = [IN[0] + U[0] * 92, IN[1] + U[1] * 92];
  PC.forEach(function (P, i) { var o = [1, 0, 2, 3, 4, 5][i], a = .3 + o * .1, q = sg(p, a, a + .15), c = P.reduce(function (m, v) { return [m[0] + v[0] / 4, m[1] + v[1] / 4] }, [0, 0]), gap = sg(p, .14, .28), sc = mx(1, .12, q); if (q >= 1) return;
    var x = mx(c[0] + (c[0] - 381) * .12 * gap, tip[0], q), y = mx(c[1] + (c[1] - 280) * .08 * gap, tip[1], q); s += g(mv(x, y, sc, q * 40), pa(d.cv(P.map(function (v) { return [v[0] - c[0], v[1] - c[1]] }), true), '#CDB681', { stroke: '#9C8246', 'stroke-width': 2 })) });
  return s;
}
/* new lens from the side: o = 0 rolled, 1 open */
function iol(x, y, o, r) { var h = mx(9, 40, o), w = mx(7, 9, o); return g(mv(x, y, 1, r), (o > .25 ? op((o - .25) / .6, ln('M0 ' + d.n(-h) + 'C-7 ' + d.n(-h - 9) + ' 6 ' + d.n(-h - 15) + ' 4 ' + d.n(-h - 21) + 'M0 ' + d.n(h) + 'C7 ' + d.n(h + 9) + ' -6 ' + d.n(h + 15) + ' -4 ' + d.n(h + 21), '#2F87B7', 3.5)) : '') + el(0, 0, w, h, '#8FD0EE', { 'fill-opacity': .85, stroke: '#2F87B7', 'stroke-width': 2.5 }) + el(-3, -h * .35, 2, h * .3, '#fff', { opacity: .8 })) }
var IOLIN = iol(382, 280, 1, 0);
function small(s) { return g('translate(-95 42) scale(.85)', s) }
function dots(x0, y0, x1, y1) { var s = '', i; for (i = 0; i < 6; i++) s += el(mx(x0, x1, i / 5), mx(y0, y1, i / 5), 4, 4, '#8FA9B2'); return s }
PP.add('cataract', {
  title: ['Cataract surgery', 'मोतियाबिंद का ऑपरेशन', 'મોતિયાનું ઓપરેશન'],
  line: ['How the cloudy lens is taken out and a clear new lens is put in', 'धुंधला लेंस कैसे निकाला जाता है और साफ़ नया लेंस कैसे लगता है', 'ધૂંધળો લેન્સ કેવી રીતે કઢાય છે અને ચોખ્ખો નવો લેન્સ કેવી રીતે મુકાય છે'],
  cover: [6, .9],
  steps: [
  { s: 11, t: ['The lens in the eye has turned cloudy', 'आँख का लेंस धुंधला हो गया है', 'આંખનો લેન્સ ધૂંધળો થઈ ગયો છે'],
    c: ['Inside your eye is a clear lens, like the lens of a camera. With age it slowly turns cloudy. This is a cataract. Light cannot pass through it properly, so everything looks blurred.',
        'आपकी आँख के अंदर कैमरे जैसा एक साफ़ लेंस होता है। उम्र के साथ यह धीरे-धीरे धुंधला हो जाता है। इसे मोतियाबिंद कहते हैं। रोशनी इसमें से ठीक से नहीं जा पाती, इसलिए सब कुछ धुंधला दिखता है।',
        'તમારી આંખની અંદર કેમેરા જેવો એક ચોખ્ખો લેન્સ હોય છે. ઉંમર સાથે તે ધીમે ધીમે ધૂંધળો થાય છે. આને મોતિયો કહે છે. પ્રકાશ તેમાંથી બરાબર પસાર થઈ શકતો નથી, એટલે બધું ઝાંખું દેખાય છે.'],
    l: [Object.assign([228, 280, 190, 500, ['Lens', 'लेंस', 'લેન્સ']], { from: .05 }), Object.assign([635, 395, 635, 455, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે']], { from: .15 })],
    f: function (p, T) { var c = sg(p, .25, .65); return d.bg() + small(d.eye({ cloud: c }) + d.rays(T, 1 - c, 20)) + dots(462, 276, 500, 274) + d.win(635, 262, 1, d.sight(c * 7, c * .42)) } },
  { s: 10, t: ['Drops make the eye numb', 'बूँदों से आँख सुन्न की जाती है', 'ટીપાંથી આંખ બહેરી કરાય છે'],
    c: ['First, drops widen the pupil. Then the eye is made numb with drops, or sometimes with an injection beside the eye. You stay awake, but it should not hurt.',
        'पहले बूँदें डालकर पुतली फैलाई जाती है। फिर बूँदों से, या कभी-कभी आँख के पास इंजेक्शन से, आँख सुन्न की जाती है। आप जागते रहते हैं, पर दर्द नहीं होना चाहिए।',
        'પહેલાં ટીપાં નાખીને કીકી પહોળી કરાય છે. પછી ટીપાંથી, કે ક્યારેક આંખની બાજુમાં ઇન્જેક્શનથી, આંખ બહેરી કરાય છે. તમે જાગતા રહો છો, પણ દુખાવો થવો ન જોઈએ.'],
    feel: ['The drops may sting for a few seconds.', 'बूँदें कुछ सेकंड जलन कर सकती हैं।', 'ટીપાંથી થોડી સેકન્ડ બળતરા થઈ શકે.'],
    l: [Object.assign([400, 318, 190, 510, ['The pupil widens', 'पुतली फैलती है', 'કીકી પહોળી થાય છે']], { from: .6 })],
    f: function (p, T) { var k = (p * 3.2) % 1, n0 = Math.floor(p * 3.2), fall = d.cl((k - .25) / .25), hit = k > .5 ? d.cl((k - .5) / .3) : 0, bl = n0 < 3 && k > .55 && k < .85 ? Math.sin((k - .55) / .3 * Math.PI) : 0;
      return d.bg('url(#ppSkin)') + pa('M150 150C260 84 500 72 640 132C520 112 290 122 150 150Z', '#3A241A') + ln('M206 262C300 176 500 168 606 250', '#A56B47', 5, { opacity: .6 }) +
        g(mv(400, 322, 1.12), d.front({ pupil: mx(24, 54, sg(p, .3, .9)), lid: bl * .92 })) + (hit > 0 && hit < 1 && n0 < 3 ? op(1 - hit, el(400, 320, 30 + hit * 60, 12 + hit * 26, 'none', { stroke: '#4FA8D8', 'stroke-width': 5 })) : '') +
        (n0 < 3 && k > .1 && k < .5 ? d.drop(400, mx(122, 300, fall * fall), .7 + .5 * d.cl((k - .1) / .15)) : '') +
        g(mv(400, 100, 1, 0), pa('M-11 0L-20-26H20L11 0Z', '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-44, -130, 88, 106, 14, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-43, -92, 86, 44, 0, '#E0662A')) } },
  { s: 12, t: ['You lie down and look at a light', 'आप लेटकर रोशनी की ओर देखते हैं', 'તમે સૂઈને પ્રકાશ તરફ જુઓ છો'],
    c: ['A clean sheet covers your face, and fresh air flows under it. Only the eye to be operated on is open. A soft clip holds the eyelids, so you need not worry about blinking.',
        'चेहरे पर एक साफ़ चादर रखी जाती है और उसके नीचे ताज़ी हवा आती रहती है। सिर्फ़ ऑपरेशन वाली आँख खुली रहती है। एक नरम क्लिप पलकों को थामे रखती है, इसलिए पलक झपकने की चिंता न करें।',
        'ચહેરા પર ચોખ્ખી ચાદર મુકાય છે અને તેની નીચે તાજી હવા આવતી રહે છે. ફક્ત ઓપરેશનવાળી આંખ ખુલ્લી રહે છે. નરમ ક્લિપ પાંપણને પકડી રાખે છે, એટલે પલકારાની ચિંતા ન કરો.'],
    feel: ['Bright light, colours, water and light pressure. You do not see the instruments clearly. If anything hurts, or you need to cough or move, tell the doctor first.', 'तेज़ रोशनी, रंग, पानी और हल्का दबाव। औज़ार साफ़ नहीं दिखते। दर्द हो, या खाँसना या हिलना हो, तो पहले डॉक्टर को बताएँ।', 'તેજ પ્રકાશ, રંગો, પાણી અને હળવું દબાણ. સાધનો ચોખ્ખાં દેખાતાં નથી. દુખે, કે ખાંસી ખાવી કે હલવું હોય, તો પહેલાં ડૉક્ટરને કહો.'],
    l: [Object.assign([308, 120, 470, 60, ['Microscope', 'माइक्रोस्कोप', 'માઇક્રોસ્કોપ']], { from: .1 }), Object.assign([660, 300, 660, 346, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે']], { from: .6 })],
    f: function (p, T) { var on = sg(p, .42, .55), dr = sg(p, .2, .36), w = '', i; for (i = 0; i < 3; i++) w += el(Math.cos(T * .5 + i * 2.1) * 38, Math.sin(T * .6 + i * 2.1) * 34, 52, 44, ['#FFF3B8', '#FFC9A3', '#BFE4FF'][i], { opacity: .75 });
      return d.bg() + rc(0, 500, 800, 60, 0, '#C9DDE2') +
        g(mv(118, 236, 1.02), d.bust({ cap: 1, mask: 1, tall: 1, top: '#3FA0A8' })) +
        rc(150, 410, 620, 34, 12, '#F7FAFB', { stroke: '#A9BEC6', 'stroke-width': 3 }) + rc(430, 444, 60, 62, 4, '#9FB4BC') + rc(190, 378, 150, 34, 16, '#fff', { stroke: '#C4D3D8', 'stroke-width': 2 }) +
        g(mv(272, 340, .62, -90), d.head({ hair: '#A9A29B' })) +
        pa('M350 412C340 340 410 322 480 326C590 332 660 352 712 352C734 340 752 346 752 364V412Z', '#6DB7BE') + ln('M430 352C520 346 600 360 690 376', '#5AA5AC', 4) +
        op(dr, g(mv(0, mx(-40, 0, dr)), pa('M196 318C214 286 240 277 260 281L290 281C330 284 380 318 400 412H196C188 384 186 346 196 318Z', '#7CC7CC', { opacity: .84 }) + el(276, 285, 15, 6, '#fff') + el(276, 285, 6, 5, '#4A2A12'))) +
        op(on, pa('M252 176L296 176L286 288L262 288Z', '#FFE48A', { opacity: .75 }) + el(274, 286, 46, 30, 'url(#ppGlow)')) +
        pa('M232 84H316V132L300 176H248L232 132Z', '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(182, 92, 54, 22, 8, '#5C7A85') + ln('M316 100H420V0', '#A9BEC6', 18) +
        op(sg(p, .52, .62), d.win(660, 170, .92, rc(-130, -130, 260, 260, 0, '#F7E9CF') + el(0, 0, 120, 120, 'url(#ppGlow)') + w)) } },
  { s: 9, t: ['A tiny opening is made', 'एक बहुत छोटा छेद बनाया जाता है', 'એક ખૂબ નાનું છિદ્ર બનાવાય છે'],
    c: ['The doctor makes an opening of only about 2 to 3 millimetres at the edge of the cornea, the clear front window of the eye. It usually closes by itself, so stitches are not needed.',
        'डॉक्टर आँख की सामने की साफ़ खिड़की (कॉर्निया) के किनारे पर सिर्फ़ लगभग 2 से 3 मिलीमीटर का छेद बनाते हैं। यह आमतौर पर अपने आप बंद हो जाता है, इसलिए टाँके नहीं लगते।',
        'ડૉક્ટર આંખની આગળની પારદર્શક બારી (કોર્નિયા)ની ધાર પર ફક્ત આશરે 2થી 3 મિલીમીટરનું છિદ્ર બનાવે છે. તે સામાન્ય રીતે જાતે બંધ થઈ જાય છે, એટલે ટાંકાની જરૂર પડતી નથી.'],
    l: [Object.assign([150, 314, 150, 440, ['Cornea', 'कॉर्निया', 'કોર્નિયા']], { from: .4 }), Object.assign([240, 130, 500, 60, ['Opening, 2 to 3 mm', 'छेद, 2 से 3 मिमी', 'છિદ્ર, 2થી 3 મિમી']], { from: .78 }), Object.assign([440, 340, 600, 500, ['Cloudy lens', 'धुंधला लेंस', 'ધૂંધળો લેન્સ']], { from: .4 })],
    f: function (p) { var z = sg(p, 0, .32), k = mx(-90, 16, sg(p, .36, .6)) - 110 * sg(p, .68, .8); return d.bg() + g(zoom(z), d.eye({ cloud: 1, pupil: 66, front: (p > .58 ? cut : '') })) + op(sg(p, .3, .38), g(zoom(1), g(mv(IN[0] + U[0] * k, IN[1] + U[1] * k, 1, 51.8), pa('M0 0L-22-5H-60V5H-22Z', '#E8EEF0', { stroke: '#6B7C84', 'stroke-width': 1.2 }) + rc(-240, -8, 182, 16, 5, '#3F8F99')))) } },
  { s: 12, t: ['The cloudy lens is taken out', 'धुंधला लेंस निकाला जाता है', 'ધૂંધળો લેન્સ કાઢી લેવાય છે'],
    c: ['A fine probe uses ultrasound to break the cloudy lens into very small pieces, and gently sucks them out. The thin bag that held the lens stays in the eye.',
        'एक महीन औज़ार अल्ट्रासाउंड से धुंधले लेंस को बहुत छोटे टुकड़ों में तोड़ता है और उन्हें धीरे से खींच लेता है। लेंस की पतली थैली आँख में ही रहती है।',
        'એક ઝીણું સાધન અલ્ટ્રાસાઉન્ડથી ધૂંધળા લેન્સના ખૂબ નાના ટુકડા કરે છે અને તેને હળવેથી ખેંચી લે છે. લેન્સની પાતળી કોથળી આંખમાં જ રહે છે.'],
    feel: ['You may hear the machine hum or beep. That is normal.', 'मशीन की आवाज़ या बीप सुनाई दे सकती है। यह सामान्य है।', 'મશીનનો અવાજ કે બીપ સંભળાય. તે સામાન્ય છે.'],
    l: [Object.assign([212, 93, 480, 60, ['Fine probe', 'महीन औज़ार', 'ઝીણું સાધન']], { from: .1 }), Object.assign([438, 352, 620, 490, ['The bag stays', 'थैली वहीं रहती है', 'કોથળી ત્યાં જ રહે છે']], { from: .9 })],
    f: function (p, T) { var k = mx(-60, 92, sg(p, 0, .13)), r = '', i; if (p > .13 && p < .9) for (i = 0; i < 3; i++) { var q = (T * 1.5 + i / 3) % 1; r += op((1 - q) * .8, ln('M' + d.n(5 + q * 16) + ' ' + d.n(-7 - q * 9) + 'Q' + d.n(12 + q * 22) + ' 0 ' + d.n(5 + q * 16) + ' ' + d.n(7 + q * 9), '#E0662A', 2.4)) }
      return d.bg() + g(zoom(1), d.eye({ pupil: 66, lens: bag + pieces(p), front: cut + tool(k, 9, '#DDE6EA', r) })) } },
  { s: 11, t: ['A clear new lens goes in', 'साफ़ नया लेंस लगाया जाता है', 'ચોખ્ખો નવો લેન્સ મુકાય છે'],
    c: ['The new lens (IOL) is folded, passed through the same tiny opening, and opens up inside the bag. It normally stays there for life. You cannot feel it.',
        'नया लेंस (IOL) मोड़कर उसी छोटे छेद से अंदर डाला जाता है और थैली के अंदर खुल जाता है। यह आमतौर पर जीवन भर वहीं रहता है। वह आपको महसूस नहीं होता।',
        'નવો લેન્સ (IOL) વાળીને એ જ નાના છિદ્રમાંથી અંદર મુકાય છે અને કોથળીની અંદર ખૂલી જાય છે. તે સામાન્ય રીતે જીવનભર ત્યાં જ રહે છે. તે તમને અનુભવાતો નથી.'],
    l: [Object.assign([394, 372, 250, 505, ['New lens', 'नया लेंस', 'નવો લેન્સ']], { from: .72 }), Object.assign([672, 262, 672, 300, ['Seen from the front', 'सामने से', 'સામેથી']], { from: .5 })],
    f: function (p) { var a = sg(p, 0, .14), b = sg(p, .16, .42), o = sg(p, .45, .75), out = sg(p, .5, .62), k = mx(-60, 42, a) - out * 130, q = mx(-40, 102, b), x = mx(IN[0] + U[0] * q, 382, o), y = mx(IN[1] + U[1] * q, 280, o), w = mx(16, 50, o);
      var f = rc(-130, -130, 260, 260, 0, '#FDFBF8') + el(0, 0, 112, 112, 'url(#ppIris)') + el(0, 0, 76, 76, '#3A2418') + op(b, g('rotate(' + d.n(mx(-40, 20, o)) + ')', (o > .2 ? op((o - .2) / .6, ln('M0 ' + d.n(-w + 2) + 'C34 ' + d.n(-w - 8) + ' 62 -34 58 -8M0 ' + d.n(w - 2) + 'C-34 ' + d.n(w + 8) + ' -62 34 -58 8', '#58B2DD', 5)) : '') + el(0, 0, w, 50, '#BFE6F8', { 'fill-opacity': .8, stroke: '#58B2DD', 'stroke-width': 4 }) + el(-w * .35, -18, w * .18, 12, '#fff', { opacity: .8 })));
      return d.bg() + g(zoom(1), d.eye({ pupil: 66, lens: bag + (b > .55 ? iol(x, y, o, mx(-38, 0, o)) : ''), front: cut + tool(k, 11, 'rgba(205,232,242,.8)', b < .55 && a > .5 ? el(mx(-50, 0, b / .55), 0, 9, 4.5, '#58B2DD') : '') })) + op(sg(p, .36, .46), d.win(672, 140, .9, f)) } },
  { s: 11, t: ['Light can pass through again', 'रोशनी फिर से अंदर जा पाती है', 'પ્રકાશ ફરી અંદર જઈ શકે છે'],
    c: ['Light now passes through the clear lens to the back of the eye. Sight is often blurred at first and improves over the next days. You may still need glasses for some work. How clearly you see also depends on the retina and the nerve of the eye.',
        'अब रोशनी साफ़ लेंस से होकर आँख के पर्दे तक पहुँचती है। शुरू में अक्सर धुंधला दिखता है और अगले कुछ दिनों में सुधरता है। कुछ कामों के लिए चश्मा लग सकता है। कितना साफ़ दिखेगा, यह आँख के पर्दे और नस पर भी निर्भर है।',
        'હવે પ્રકાશ ચોખ્ખા લેન્સમાંથી આંખના પડદા સુધી પહોંચે છે. શરૂઆતમાં ઘણી વાર ઝાંખું દેખાય છે અને પછીના દિવસોમાં સુધરે છે. કેટલાંક કામ માટે ચશ્માં જોઈએ. કેટલું ચોખ્ખું દેખાશે તે આંખના પડદા અને નસ પર પણ આધાર રાખે છે.'],
    l: [Object.assign([228, 318, 190, 505, ['New lens', 'नया लेंस', 'નવો લેન્સ']], { from: .05 }), Object.assign([635, 395, 635, 455, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે']], { from: .15 })],
    f: function (p, T) { var c = 1 - sg(p, .2, .75); return d.bg() + small(d.eye({ pupil: mx(66, 42, sg(p, 0, .5)), lens: bag + IOLIN }) + d.rays(T, 1, 20)) + dots(462, 276, 500, 274) + d.win(635, 262, 1, d.sight(c * 7, c * .3)) } },
  { s: 12, t: ['You go home the same day', 'आप उसी दिन घर जाते हैं', 'તમે તે જ દિવસે ઘરે જાઓ છો'],
    c: ['A shield protects your eye. Someone should take you home; do not drive yourself. Use the drops exactly as written, do not rub the eye, and come for your check-ups.',
        'एक ढाल (शील्ड) आपकी आँख को बचाती है। घर जाने के लिए किसी को साथ रखें, खुद गाड़ी न चलाएँ। बूँदें जैसे लिखी हैं वैसे ही डालें, आँख न मलें और जाँच के लिए आएँ।',
        'એક કવચ (શીલ્ડ) તમારી આંખનું રક્ષણ કરે છે. ઘરે જવા કોઈને સાથે રાખો, જાતે વાહન ન ચલાવો. ટીપાં લખ્યા પ્રમાણે જ નાખો, આંખ ન ચોળો અને તપાસ માટે આવો.'],
    warn: ['if pain or redness increases, sight gets worse, or you see flashes, many new floaters or a curtain.', 'अगर दर्द या लाली बढ़े, नज़र घटे, या चमक, बहुत से नए काले धब्बे या पर्दा जैसा दिखे।', 'જો દુખાવો કે લાલાશ વધે, નજર ઘટે, અથવા ઝબકારા, ઘણાં નવાં કાળાં ટપકાં કે પડદા જેવું દેખાય.'],
    l: [Object.assign([300, 250, 130, 130, ['Shield', 'शील्ड', 'શીલ્ડ']], { from: .15 })],
    f: function (p, T) { var b = Math.sin(T * 1.6) * 3, i, s = '', m = sg(p, .1, .35), tk; for (i = 0; i < 3; i++) { tk = sg(p, .3 + i * .17, .42 + i * .17); s += g(mv(690, 150 + i * 122, mx(.7, 1, tk)), op(tk, el(0, 0, 50, 50, '#fff', { stroke: '#2E8C96', 'stroke-width': 4 }) + (i === 0 ? d.drop(0, 2, 1.7) : i === 1 ? pa('M-28 10C-28 0-22-2-18-2L-10-18H12L20-2C28-2 30 2 30 10Z', '#E0662A') + el(-14, 12, 7, 7, '#33444B') + el(16, 12, 7, 7, '#33444B') : rc(-24, -20, 48, 44, 6, '#F4F8F9', { stroke: '#2E8C96', 'stroke-width': 4 }) + rc(-24, -20, 48, 13, 4, '#2E8C96') + ln('M-10 8L-2 16L13-1', '#2F9E5B', 6)))) }
      return d.bg('#FFF3E4') + g(mv(mx(520, 450, m), 300 + b * .4, 1.2), d.bust({ long: 1, top: '#B9476B', sari: '#E58AA3' })) + g(mv(270, 262 + b, 1.35), d.bust({ hair: '#DAD5CF', old: 1, top: '#F7F4EE', shield: 1 })) + rc(0, 478, 800, 82, 0, '#E2C3A1') + rc(0, 478, 800, 10, 0, '#CFA982') + s } }
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
