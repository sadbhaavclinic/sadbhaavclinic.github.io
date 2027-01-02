/* LASIK for patients: flap made with a microkeratome, hinge at the nose side. Facts must agree with lasik-treatment.html and lasik-treatment-faq.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var HX = -76;                                                   /* the hinge, on the nose side (left) */
function flap(k) { var w = Math.cos(k * Math.PI * .92); return g('translate(' + HX + ' -4) scale(' + n(w * 100) / 100 + ' 1)', pa('M0-26A80 80 0 1 1 0 26Z', k > .5 ? '#DCEFF7' : '#CFE9F5', { 'fill-opacity': k > .5 ? .92 : mx(.25, .8, k * 2), stroke: '#6FA9C2', 'stroke-width': 3 }) + ln('M30-40C60-54 96-50 116-28', '#fff', 5, { opacity: .8 })) }
function bed(a) { return op(a, el(0, -4, 78, 78, '#BFE3F2', { 'fill-opacity': .35, stroke: '#8CC4D8', 'stroke-width': 2, 'stroke-dasharray': '5 6' })) }
function clip() { return g(mv(400, 322, 1.12), d.clip(1)) }
/* cornea from the side: f = flap lifted, a = how much has been shaped */
function bedY(x, a) { return -34 + x * x * .0075 + (Math.abs(x) < 54 ? a * 15 * Math.pow(1 - x * x / 2916, 1.4) : 0) }
function side(f, a) {
  var P = [], F = [], x, h = [-62, bedY(-62, a) - 5], r = -f * 2.1, c = Math.cos(r), q = Math.sin(r), k;
  for (x = -116; x <= 116; x += 8) P.push([x, bedY(x, a) - (Math.abs(x) >= 62 ? 10 : 0)]);
  for (x = -62; x <= 62; x += 10.3) { k = [x - h[0], bedY(x, a) - 5 - h[1]]; F.push([h[0] + k[0] * c - k[1] * q, h[1] + k[0] * q + k[1] * c]) }
  return rc(-130, -130, 260, 260, 0, '#F4FAFB') + pa(d.cv(P) + 'L116 116C80 54 40 32 0 32S-80 54-116 116Z', '#CDE9F5', { stroke: '#6FA9C2', 'stroke-width': 3 }) + ln(d.cv(F), '#4E93B2', 13) + ln(d.cv(F), '#A9D8EC', 8);
}
PP.add('lasik', {
  title: ['LASIK', 'लेसिक (LASIK)', 'લેસિક (LASIK)'],
  line: ['How a laser changes the front of the eye so that you need glasses less', 'लेज़र आँख के सामने के हिस्से को कैसे आकार देता है ताकि चश्मे की ज़रूरत कम हो', 'લેસર આંખના આગળના ભાગને કેવી રીતે આકાર આપે છે જેથી ચશ્માંની જરૂર ઘટે'],
  cover: [3, .6],
  steps: [
  [13, ['Why you need glasses', 'चश्मा क्यों लगता है', 'ચશ્માં કેમ જોઈએ છે'],
    ['In short sight, light meets in front of the back wall of the eye, so far things look blurred. LASIK changes the shape of the clear front window, the cornea. First, tests show whether LASIK is safe for your eyes.',
     'निकट दृष्टि (माइनस नंबर) में रोशनी आँख के पर्दे से पहले ही मिल जाती है, इसलिए दूर की चीज़ें धुंधली दिखती हैं। लेसिक सामने की साफ़ खिड़की (कॉर्निया) का आकार बदलता है। पहले जाँच से पता चलता है कि लेसिक आपकी आँखों के लिए सुरक्षित है या नहीं।',
     'માઇનસ નંબરમાં પ્રકાશ આંખના પડદાની પહેલાં જ ભેગો થઈ જાય છે, એટલે દૂરની વસ્તુ ઝાંખી દેખાય છે. લેસિક આગળની પારદર્શક બારી (કોર્નિયા)નો આકાર બદલે છે. પહેલાં તપાસથી ખબર પડે છે કે લેસિક તમારી આંખો માટે સલામત છે કે નહીં.'], 0, 0,
    [[118, 280, 110, 480, ['Cornea', 'कॉर्निया', 'કોર્નિયા'], .05], [635, 395, 635, 455, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે'], .2]],
    function (p, T) { var k = sg(p, .15, .4); return d.bg() + d.small(d.eye({}) + d.focus(T, mx(646, 545, k), 25, 20)) + d.dots() + d.win(635, 262, 1, d.sight(k * 6, 0)) }],
  [10, ['Numbing drops and a soft clip', 'सुन्न करने की बूँदें और नरम क्लिप', 'બહેરી કરવાનાં ટીપાં અને નરમ ક્લિપ'],
    ['Drops make the eye numb. There is no injection, and you stay awake. A soft clip holds the lids, so you cannot blink by mistake.',
     'बूँदों से आँख सुन्न की जाती है। इंजेक्शन नहीं लगता और आप जागते रहते हैं। एक नरम क्लिप पलकों को थामती है, इसलिए गलती से पलक नहीं झपकती।',
     'ટીપાંથી આંખ બહેરી કરાય છે. ઇન્જેક્શન અપાતું નથી અને તમે જાગતા રહો છો. નરમ ક્લિપ પાંપણને પકડી રાખે છે, એટલે ભૂલથી પલકારો થતો નથી.'],
    ['The drops may sting for a few seconds.', 'बूँदें कुछ सेकंड जलन कर सकती हैं।', 'ટીપાંથી થોડી સેકન્ડ બળતરા થઈ શકે.'], 0,
    [[540, 236, 660, 90, ['Soft clip', 'नरम क्लिप', 'નરમ ક્લિપ'], .76]],
    function (p) { var b = sg(p, .55, .68); return d.face({}, d.dripping(d.cl(p / .55), 2) + g(mv(0, -b * 240), d.bottle(100)) + g(mv(400, 322, 1.12), d.clip(sg(p, .62, .76)))) }],
  [12, ['A thin flap is made', 'एक पतली परत (फ्लैप) बनाई जाती है', 'એક પાતળું પડ (ફ્લૅપ) બનાવાય છે'],
    ['A ring holds the eye still while a very thin flap is made in the cornea. The flap stays joined on the side near the nose, like the page of a book, and is folded back.',
     'एक छल्ला आँख को स्थिर रखता है और कॉर्निया में एक बहुत पतली परत बनाई जाती है। यह परत नाक की तरफ़ किताब के पन्ने की तरह जुड़ी रहती है और उसे पीछे मोड़ दिया जाता है।',
     'એક રિંગ આંખને સ્થિર રાખે છે અને કોર્નિયામાં એક ખૂબ પાતળું પડ બનાવાય છે. આ પડ નાક તરફ ચોપડીના પાનાની જેમ જોડાયેલું રહે છે અને તેને પાછળ વાળવામાં આવે છે.'],
    ['Firm pressure, and sight goes dim for a short time. This is expected.', 'दबाव महसूस होता है और थोड़ी देर नज़र मंद हो जाती है। ऐसा होना सामान्य है।', 'દબાણ લાગે છે અને થોડી વાર નજર ઝાંખી થઈ જાય છે. આ સામાન્ય છે.'], 0,
    [[262, 322, 150, 505, ['Thin flap', 'पतली परत', 'પાતળું પડ'], .88], [500, 372, 660, 500, ['Ring', 'छल्ला', 'રિંગ'], .14, .55]],
    function (p) { var r = sg(p, 0, .14), ro = sg(p, .56, .66), c = d.cl((p - .22) / .28), k = sg(p, .68, .9), x = mx(560, 318, c); return d.face({ inside: bed(k) + (c > 0 ? flap(k) : '') }, clip() + op(r * (1 - ro), el(400, 318, 122, 122, 'none', { stroke: '#8C9CA4', 'stroke-width': 24 }) + el(400, 318, 122, 122, 'none', { stroke: '#E3EAED', 'stroke-width': 17 })) + op((1 - sg(p, .52, .6)) * sg(p, .14, .2), rc(x, 232, 30, 172, 6, 'url(#ppSteel)', { stroke: '#6B7C84', 'stroke-width': 2 }) + rc(x + 30, 300, 300, 36, 12, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }))) }],
  [12, ['The laser shapes the cornea', 'लेज़र कॉर्निया को आकार देता है', 'લેસર કોર્નિયાને આકાર આપે છે'],
    ['You look at a small light. A cool laser removes a very thin layer to match your glasses number. It follows small movements of the eye and usually takes well under a minute for each eye.',
     'आप एक छोटी रोशनी को देखते रहते हैं। ठंडा लेज़र आपके चश्मे के नंबर के हिसाब से बहुत पतली परत हटाता है। यह आँख की छोटी हलचल के साथ चलता है और आमतौर पर हर आँख में एक मिनट से काफ़ी कम लगता है।',
     'તમે એક નાના પ્રકાશ તરફ જોતા રહો છો. ઠંડું લેસર તમારા ચશ્માંના નંબર પ્રમાણે ખૂબ પાતળું પડ દૂર કરે છે. તે આંખની નાની હલચલ સાથે ચાલે છે અને સામાન્ય રીતે દરેક આંખમાં એક મિનિટથી ઘણો ઓછો સમય લાગે છે.'],
    ['A ticking sound and sometimes a smell like burnt hair. It does not hurt.', 'टिक-टिक की आवाज़ और कभी-कभी जले बाल जैसी गंध। दर्द नहीं होता।', 'ટક-ટક અવાજ અને ક્યારેક બળેલા વાળ જેવી વાસ. દુખતું નથી.'], 0,
    [[662, 480, 662, 530, ['Seen from the side', 'बगल से', 'બાજુથી'], .2]],
    function (p, T) { var on = p > .15 && p < .85, a = sg(p, .15, .85), i, s = ''; for (i = 0; i < 7; i++) { var an = Math.floor(T * 9 + i) * 2.4, r = (i * 17 + Math.floor(T * 9) * 13) % 56; s += el(400 + Math.cos(an) * r * 1.1, 317 + Math.sin(an) * r * 1.1, 7, 7, '#7B5BD6', { opacity: .55 }) } return d.face({ inside: bed(1) + flap(1) }, clip() + (on ? pa('M388 0H412L474 318H326Z', '#9F86EA', { opacity: .22 }) + s : '') + el(400, 318, 5, 5, '#FF7043') + d.win(662, 390, .78, side(1, a) + (on ? pa('M-46-130H46L30 ' + n(bedY(0, a)) + 'H-30Z', '#9F86EA', { opacity: .35 }) : ''))) }],
  [10, ['The flap goes back', 'परत वापस रखी जाती है', 'પડ પાછું મુકાય છે'],
    ['The flap is laid back in its place and smoothed down. It holds by itself, so there are no stitches. Both eyes are usually treated on the same day.',
     'परत को वापस अपनी जगह रखकर हल्के से जमाया जाता है। वह अपने आप टिक जाती है, इसलिए टाँके नहीं लगते। आमतौर पर दोनों आँखें एक ही दिन की जाती हैं।',
     'પડને પાછું તેની જગ્યાએ મૂકીને હળવેથી સરખું કરાય છે. તે જાતે ટકી રહે છે, એટલે ટાંકા લેવાતા નથી. સામાન્ય રીતે બંને આંખ એક જ દિવસે કરાય છે.'], 0, 0,
    [[662, 480, 662, 530, ['Seen from the side', 'बगल से', 'બાજુથી'], .1]],
    function (p, T) { var k = 1 - sg(p, .12, .5), b = d.cl((p - .55) / .35), x = 400 + Math.sin(b * Math.PI * 3) * 66; return d.face({ inside: bed(k) + flap(k) }, clip() + (b > 0 && b < 1 ? g(mv(x, 326, 1, -42), pa('M0 0C14-16 34-14 44 0C34 14 14 16 0 0Z', '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 2 }) + rc(42, -7, 300, 14, 6, 'url(#ppSteel)', { stroke: '#6B7C84', 'stroke-width': 2 })) : '') + d.win(662, 390, .78, side(k, 1))) }],
  [13, ['Light now meets at the right place', 'अब रोशनी सही जगह मिलती है', 'હવે પ્રકાશ યોગ્ય જગ્યાએ ભેગો થાય છે'],
    ['Most people notice clearer sight within a day, and it settles over some weeks. Dryness, glare and rings around lights are common early on. After the age of about 40 you may still need reading glasses.',
     'ज़्यादातर लोगों को एक दिन में ही साफ़ दिखने लगता है और कुछ हफ़्तों में नज़र स्थिर हो जाती है। शुरू में सूखापन, चकाचौंध और रोशनी के चारों ओर घेरे आम हैं। लगभग 40 की उम्र के बाद पढ़ने का चश्मा फिर भी लग सकता है।',
     'મોટા ભાગના લોકોને એક દિવસમાં ચોખ્ખું દેખાવા લાગે છે અને થોડાં અઠવાડિયાંમાં નજર સ્થિર થાય છે. શરૂઆતમાં સૂકાપણું, અંજાઈ જવું અને લાઇટની આસપાસ વલયો સામાન્ય છે. આશરે 40 વર્ષ પછી વાંચવાનાં ચશ્માં તો પણ જોઈએ.'], 0, 0,
    [[635, 395, 635, 455, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે'], .1]],
    function (p, T) { var k = 1 - sg(p, .15, .6); return d.bg() + d.small(d.eye({}) + d.focus(T, mx(646, 545, k), 25, 20)) + d.dots() + d.win(635, 262, 1, d.sight(k * 6, 0)) }],
  [12, ['The first days at home', 'घर पर पहले कुछ दिन', 'ઘરે પહેલા થોડા દિવસ'],
    ['Someone should take you home; do not drive that day. Use the drops as written. Do not rub your eyes, leave eye make-up for about a week and swimming for about 2 weeks.',
     'घर जाने के लिए किसी को साथ रखें, उस दिन गाड़ी न चलाएँ। बूँदें जैसे लिखी हैं वैसे ही डालें। आँखें न मलें, लगभग एक हफ़्ता आँखों का मेकअप और लगभग 2 हफ़्ते तैराकी न करें।',
     'ઘરે જવા કોઈને સાથે રાખો, તે દિવસે વાહન ન ચલાવો. ટીપાં લખ્યા પ્રમાણે જ નાખો. આંખો ન ચોળો, આશરે એક અઠવાડિયું આંખનો મેકઅપ અને આશરે 2 અઠવાડિયાં તરવાનું ટાળો.'], 0,
    ['if pain gets worse, sight suddenly drops or there is discharge.', 'अगर दर्द बढ़े, नज़र अचानक घटे या आँख से मवाद आए।', 'જો દુખાવો વધે, નજર અચાનક ઘટે કે આંખમાંથી પરુ આવે.'],
    [],
    function (p, T) { return d.bg('#FFF3E4') + g(mv(300, 262 + Math.sin(T * 1.6) * 3, 1.5), d.bust({ long: 1, top: '#2E8C96' }) + ln('M-52-6H-36M36-6H52M-5-5H5', '#23424C', 4) + rc(-36, -18, 31, 26, 10, '#23424C') + rc(5, -18, 31, 26, 10, '#23424C')) + rc(0, 478, 800, 82, 0, '#E2C3A1') + rc(0, 478, 800, 10, 0, '#CFA982') + d.signs(p, ['drop', 'no-car', 'no-hand', 'no-swim'], 680, 92, 124) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
