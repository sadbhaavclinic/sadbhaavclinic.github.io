/* Injection into the eye, for patients. Facts must agree with intravitreal-injection-patient-guide.html (English, Hindi, Gujarati). */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
/* back of the eye with leaking vessels; a = how much fluid */
function leak(a) { return d.fundus() + op(a, el(58, 2, 50, 42, '#FFD9A8', { opacity: .55 }) + el(58, 2, 30, 24, '#F9B98A', { opacity: .6 }) + [[30, -26], [88, -18], [84, 30], [40, 34], [66, -40], [100, 8]].map(function (q) { return el(q[0], q[1], 6, 5, '#A82F22') }).join('') + [[22, 10], [70, 46], [104, -32]].map(function (q) { return el(q[0], q[1], 5, 4, '#FFF0B8') }).join('')) }
function middle(a) { return d.sight(a * 2, 0) + op(a, '<filter id="ppSoft"><feGaussianBlur stdDeviation="12"/></filter>' + el(0, 18, 50, 46, '#8E8A86', { opacity: .78, filter: 'url(#ppSoft)' })) }
var TIP = [436, 214], DIR = 61;                                 /* needle goes through the white of the eye, behind the coloured part */
function syringe(k, full, a) { return op(a, g(mv(TIP[0] - Math.cos(DIR * Math.PI / 180) * k, TIP[1] - Math.sin(DIR * Math.PI / 180) * k, 1, DIR), ln('M0 0H-110', '#6B7C84', 4) + ln('M0 0H-110', '#E8EEF0', 2) + pa('M-106-7L-122-13V13L-106 7Z', '#2E8C96') + rc(-262, -19, 142, 38, 7, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-122 - 90 * full, -14, 90 * full, 28, 3, '#8FD0EE') + rc(-128 - 90 * full, -14, 8, 28, 2, '#5C7A85') + ln('M' + n(-128 - 90 * full) + ' 0h-112', '#8FA9B2', 9) + rc(-250 - 90 * full, -22, 9, 44, 4, '#8FA9B2'))) }
PP.add('eye-injection', {
  title: ['Injection into the eye', 'आँख में इंजेक्शन', 'આંખમાં ઇન્જેક્શન'],
  line: ['A quick treatment for swelling or leaking at the back of the eye', 'आँख के पर्दे की सूजन या रिसाव के लिए एक छोटा इलाज', 'આંખના પડદાના સોજા કે લીકેજ માટેની ટૂંકી સારવાર'],
  cover: [3, .6],
  steps: [
  [12, ['Why it is needed', 'इसकी ज़रूरत क्यों है', 'તેની જરૂર કેમ છે'],
    ['In diabetes, wet age-related macular degeneration or a blocked vein, small vessels at the back of the eye can leak. The centre of the retina swells, and the middle of what you see becomes blurred.',
     'डायबिटीज़, उम्र से होने वाली पर्दे की बीमारी (वेट AMD) या नस में रुकावट होने पर आँख के पर्दे की महीन नसें रिस सकती हैं। पर्दे के बीच में सूजन आती है और सामने का बीच का हिस्सा धुंधला दिखता है।',
     'ડાયાબિટીસ, ઉંમરને લીધે થતો પડદાનો રોગ (વેટ AMD) કે નસમાં અવરોધ હોય ત્યારે આંખના પડદાની ઝીણી નસો લીક થઈ શકે. પડદાની વચ્ચે સોજો આવે છે અને વચ્ચેનો ભાગ ઝાંખો દેખાય છે.'], 0, 0,
    [[262, 252, 200, 60, ['Swelling', 'सूजन', 'સોજો'], .5], [200, 424, 200, 484, ['Back of the eye', 'आँख का पर्दा', 'આંખનો પડદો']], [600, 424, 600, 484, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે'], .1]],
    function (p) { var a = sg(p, .15, .6); return d.bg() + d.win(200, 252, 1.3, leak(a)) + d.win(600, 252, 1.3, middle(a)) }],
  [11, ['The eye is numbed and cleaned', 'आँख सुन्न और साफ़ की जाती है', 'આંખ બહેરી અને સાફ કરાય છે'],
    ['Numbing drops are put in first. Then the eye and the lids are cleaned with an antiseptic to prevent infection. A soft clip holds the lids open.',
     'पहले सुन्न करने की बूँदें डाली जाती हैं। फिर संक्रमण से बचाने के लिए आँख और पलकें एंटीसेप्टिक दवा से साफ़ की जाती हैं। एक नरम क्लिप पलकों को खुला रखती है।',
     'પહેલાં બહેરી કરવાનાં ટીપાં નખાય છે. પછી ચેપથી બચાવવા આંખ અને પાંપણ એન્ટિસેપ્ટિક દવાથી સાફ કરાય છે. નરમ ક્લિપ પાંપણને ખુલ્લી રાખે છે.'],
    ['The cleaning liquid may sting for a short time.', 'साफ़ करने की दवा से थोड़ी देर जलन हो सकती है।', 'સાફ કરવાની દવાથી થોડી વાર બળતરા થઈ શકે.'], 0,
    [[540, 236, 660, 90, ['Soft clip', 'नरम क्लिप', 'નરમ ક્લિપ'], .84]],
    function (p) { var b = sg(p, .35, .45), w = d.cl((p - .44) / .24), x = mx(230, 570, w); return d.face({}, op(sg(p, .46, .68) * (1 - sg(p, .86, 1) * .5), pa('M180 250C300 160 500 150 620 250C640 330 600 420 400 440C200 430 160 330 180 250Z', '#C98A3C', { opacity: .28 })) + d.dripping(d.cl(p / .35), 1) + g(mv(0, -b * 240), d.bottle(100)) + (w > 0 && w < 1 ? g(mv(x, 236 - Math.sin(w * Math.PI) * 56, 1, -35), rc(10, -8, 260, 16, 6, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 2 }) + el(0, 0, 30, 22, '#C98A3C', { stroke: '#9A6420', 'stroke-width': 2 })) : '') + g(mv(400, 322, 1.12), d.clip(sg(p, .72, .84)))) }],
  [9, ['You look away', 'आप दूसरी तरफ़ देखते हैं', 'તમે બીજી તરફ જુઓ છો'],
    ['The doctor asks you to look to one side and keep still. You do not look at the needle. The doctor measures a safe spot on the white of the eye.',
     'डॉक्टर आपको एक तरफ़ देखने और स्थिर रहने को कहते हैं। आपको सुई की ओर नहीं देखना होता। डॉक्टर आँख के सफ़ेद हिस्से पर एक सुरक्षित जगह नापते हैं।',
     'ડૉક્ટર તમને એક તરફ જોવાનું અને સ્થિર રહેવાનું કહે છે. તમારે સોય તરફ જોવાનું હોતું નથી. ડૉક્ટર આંખના સફેદ ભાગ પર એક સલામત જગ્યા માપે છે.'], 0, 0,
    [[508, 304, 660, 500, ['Safe spot', 'सुरक्षित जगह', 'સલામત જગ્યા'], .7]],
    function (p, T) { var k = sg(p, .1, .35), x = -64 * k, t = sg(p, .5, .65); return d.face({ inside: rc(-220, -220, 440, 440, 0, '#FDFBF8') + g(mv(x, 0), el(0, -4, 84, 84, 'url(#ppIris)', { stroke: '#33200F', 'stroke-width': 4 }) + el(0, -4, 34, 34, '#160E0A') + el(-22, -30, 13, 10, '#fff', { opacity: .9 })) + op(t, ln('M' + n(x + 86) + '-16H96M' + n(x + 86) + '-26V-6M96-26V-6', '#2E8C96', 4) + el(96, -16, 6 + Math.sin(T * 4) * 1.5, 6 + Math.sin(T * 4) * 1.5, '#E0662A')) }, g(mv(400, 322, 1.12), d.clip(1))) }],
  [11, ['A few seconds', 'बस कुछ सेकंड', 'બસ થોડી સેકન્ડ'],
    ['A very fine needle puts a small amount of medicine into the clear jelly inside the eye. This takes only a few seconds.',
     'एक बहुत महीन सुई से थोड़ी-सी दवा आँख के अंदर की साफ़ जेली में डाली जाती है। इसमें सिर्फ़ कुछ सेकंड लगते हैं।',
     'એક ખૂબ ઝીણી સોયથી થોડી દવા આંખની અંદરની પારદર્શક જેલીમાં નખાય છે. તેમાં ફક્ત થોડી સેકન્ડ લાગે છે.'],
    ['Brief pressure. Most people find it easier than they feared.', 'थोड़ी देर का दबाव। ज़्यादातर लोगों को यह उनके डर से आसान लगता है।', 'થોડી વારનું દબાણ. મોટા ભાગના લોકોને તે ધાર્યા કરતાં સહેલું લાગે છે.'], 0,
    [[470, 262, 640, 510, ['Medicine', 'दवा', 'દવા'], .56]],
    function (p, T) { var i = sg(p, .1, .34), q = sg(p, .4, .64), o = sg(p, .74, .9), s = ''; for (var j = 0; j < 9; j++) { var a = j * 2.4, r = (16 + j * 7) * q; s += el(462 + Math.cos(a + T * .2) * r, 258 + Math.sin(a + T * .2) * r * .9, 22 * q, 20 * q, '#8FD0EE', { opacity: .5 }) } return d.bg() + g('translate(0 46) scale(.94)', d.eye({ behind: s }) + syringe(mx(170, 0, i) + o * 200, 1 - q * .9, 1 - sg(p, .84, .92))) }],
  [12, ['The medicine dries the swelling', 'दवा सूजन घटाती है', 'દવા સોજો ઘટાડે છે'],
    ['The medicine stops the leaking, and the swelling slowly goes down. It is often given once a month for about three months, then further apart. The main aim is to protect your sight; in many people it also improves.',
     'दवा रिसाव रोकती है और सूजन धीरे-धीरे घटती है। इसे अक्सर लगभग तीन महीने तक हर महीने दिया जाता है, फिर अंतर बढ़ाया जाता है। मुख्य मकसद नज़र बचाना है; कई लोगों में वह सुधरती भी है।',
     'દવા લીકેજ અટકાવે છે અને સોજો ધીમે ધીમે ઊતરે છે. તે ઘણી વાર આશરે ત્રણ મહિના સુધી દર મહિને અપાય છે, પછી વચ્ચેનો સમય વધારાય છે. મુખ્ય હેતુ નજર બચાવવાનો છે; ઘણા લોકોમાં તે સુધરે પણ છે.'], 0, 0,
    [[200, 424, 200, 484, ['Back of the eye', 'आँख का पर्दा', 'આંખનો પડદો']], [600, 424, 600, 484, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે']]],
    function (p) { var a = 1 - sg(p, .12, .85) * .85; return d.bg() + d.win(200, 252, 1.3, leak(a)) + d.win(600, 252, 1.3, middle(a)) }],
  [13, ['After the injection', 'इंजेक्शन के बाद', 'ઇન્જેક્શન પછી'],
    ['A gritty feeling or a red spot is common. Black floating bubbles usually go within a day. Do not rub the eye, do not drive that day, and avoid swimming and eye make-up for 3 days.',
     'किरकिरापन या लाल धब्बा आम है। तैरते काले बुलबुले आमतौर पर एक दिन में चले जाते हैं। आँख न मलें, उस दिन गाड़ी न चलाएँ, और 3 दिन तैराकी और आँखों का मेकअप न करें।',
     'ખૂંચવું કે લાલ ડાઘ સામાન્ય છે. તરતા કાળા પરપોટા સામાન્ય રીતે એક દિવસમાં જતા રહે છે. આંખ ન ચોળો, તે દિવસે વાહન ન ચલાવો, અને 3 દિવસ તરવાનું અને આંખનો મેકઅપ ટાળો.'], 0,
    ['day or night, if pain grows (above all 2 to 5 days later), sight gets more blurred, the eye is very red or sticky, or you see flashes or a curtain.', 'दिन हो या रात, अगर दर्द बढ़े (खासकर 2 से 5 दिन बाद), ज़्यादा धुंधला दिखे, आँख बहुत लाल या चिपचिपी हो, या चमक या पर्दा जैसा दिखे।', 'દિવસ હોય કે રાત, જો દુખાવો વધે (ખાસ કરીને 2થી 5 દિવસ પછી), વધુ ઝાંખું દેખાય, આંખ ખૂબ લાલ કે ચીકણી થાય, અથવા ઝબકારા કે પડદા જેવું દેખાય.'],
    [[300, 440, 300, 500, ['What you may see', 'आपको जो दिख सकता है', 'તમને જે દેખાઈ શકે']]],
    function (p, T) { var a = 1 - sg(p, .25, .8); return d.bg() + d.win(300, 250, 1.5, d.sight(0, 0) + op(a, [[-30, 60, 15], [6, 72, 10], [36, 58, 12]].map(function (q, i) { return el(q[0] + Math.sin(T * .8 + i) * 8, q[1] + Math.cos(T * .7 + i) * 5, q[2], q[2], '#23323A', { opacity: .75 }) + el(q[0] + Math.sin(T * .8 + i) * 8 - 4, q[1] + Math.cos(T * .7 + i) * 5 - 4, 3, 3, '#fff') }).join(''))) + d.signs(p, ['no-hand', 'no-car', 'no-swim'], 660, 130, 130) }, ['Contact us straight away', 'तुरंत हमसे संपर्क करें', 'તરત અમારો સંપર્ક કરો']]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
