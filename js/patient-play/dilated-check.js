/* Check of the back of the eye with widened pupils, for patients. Facts must agree with dilating-eye-drops.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
PP.add('dilated-check', {
  title: ['Check of the back of the eye', 'आँख के पर्दे की जाँच', 'આંખના પડદાની તપાસ'],
  line: ['Why drops are used to widen the pupil, and what to expect', 'पुतली फैलाने की बूँदें क्यों डाली जाती हैं, और क्या होता है', 'કીકી પહોળી કરવાનાં ટીપાં કેમ નખાય છે, અને શું થાય છે'],
  cover: [4, .9],
  steps: [
  [11, ['Why the pupil is widened', 'पुतली क्यों फैलाई जाती है', 'કીકી કેમ પહોળી કરાય છે'],
    ['The doctor looks into your eye through the pupil, the dark round opening. A small pupil is like a keyhole. When it is wide, the doctor can see the back of the eye much better.',
     'डॉक्टर पुतली, यानी काले गोल छेद, से आपकी आँख के अंदर देखते हैं। छोटी पुतली ताले के छेद जैसी है। वह फैल जाए तो डॉक्टर आँख का पर्दा बहुत बेहतर देख पाते हैं।',
     'ડૉક્ટર કીકી, એટલે કે કાળા ગોળ છિદ્ર, માંથી તમારી આંખની અંદર જુએ છે. નાની કીકી તાળાના કાણા જેવી છે. તે પહોળી થાય તો ડૉક્ટર આંખનો પડદો ઘણો સારી રીતે જોઈ શકે છે.'], 0, 0,
    [[200, 424, 200, 484, ['Pupil', 'पुतली', 'કીકી']], [600, 424, 600, 484, ['What the doctor sees', 'डॉक्टर को जो दिखता है', 'ડૉક્ટરને જે દેખાય છે']]],
    function (p) { var k = sg(p, .3, .7); return d.bg() + d.win(200, 252, 1.3, rc(-130, -130, 260, 260, 0, '#FDFBF8') + el(0, 0, 106, 106, 'url(#ppIris)') + el(0, 0, mx(24, 76, k), mx(24, 76, k), '#160E0A') + el(-34, -38, 15, 12, '#fff', { opacity: .9 })) + '<clipPath id="ppKey"><circle r="' + n(mx(30, 118, k)) + '"/></clipPath>' + d.win(600, 252, 1.3, rc(-130, -130, 260, 260, 0, '#1B1411') + g('', d.fundus(), { 'clip-path': 'url(#ppKey)' })) }],
  [10, ['Drops go into the eyes', 'आँखों में बूँदें डाली जाती हैं', 'આંખોમાં ટીપાં નખાય છે'],
    ['Drops are put into your eyes, sometimes more than once. The pupils widen slowly. Please tell us about any allergy, and if you have ever had narrow-angle glaucoma.',
     'आपकी आँखों में बूँदें डाली जाती हैं, कभी-कभी एक से ज़्यादा बार। पुतलियाँ धीरे-धीरे फैलती हैं। कोई एलर्जी हो, या कभी तंग कोण वाला काला मोतिया हुआ हो, तो कृपया बताएँ।',
     'તમારી આંખોમાં ટીપાં નખાય છે, ક્યારેક એકથી વધુ વાર. કીકી ધીમે ધીમે પહોળી થાય છે. કોઈ એલર્જી હોય, કે ક્યારેય સાંકડા માર્ગવાળું ઝામર થયું હોય, તો કૃપા કરીને કહો.'],
    ['The drops may sting for a few seconds.', 'बूँदें कुछ सेकंड जलन कर सकती हैं।', 'ટીપાંથી થોડી સેકન્ડ બળતરા થઈ શકે.'], 0,
    [[400, 318, 190, 510, ['The pupil widens', 'पुतली फैलती है', 'કીકી પહોળી થાય છે'], .6]],
    function (p) { return d.face({ pupil: mx(24, 58, sg(p, .35, .95)) }, d.dripping(d.cl(p / .6), 2) + d.bottle(100)) }],
  [11, ['You wait for a while', 'आप थोड़ी देर इंतज़ार करते हैं', 'તમે થોડી વાર રાહ જુઓ છો'],
    ['It takes about 20 to 40 minutes, and longer in dark eyes. Near things begin to look blurred and bright light dazzles. Keep this time in mind when you plan your visit.',
     'इसमें लगभग 20 से 40 मिनट लगते हैं, गहरे रंग की आँखों में ज़्यादा। पास की चीज़ें धुंधली दिखने लगती हैं और तेज़ रोशनी चुभती है। आने का समय तय करते हुए इसका ध्यान रखें।',
     'તેમાં આશરે 20થી 40 મિનિટ લાગે છે, ઘેરા રંગની આંખોમાં વધારે. નજીકની વસ્તુ ઝાંખી દેખાવા લાગે છે અને તેજ પ્રકાશથી આંખ અંજાય છે. આવવાનો સમય નક્કી કરતી વખતે આ ધ્યાનમાં રાખો.'], 0, 0,
    [[230, 424, 230, 484, ['20 to 40 minutes', '20 से 40 मिनट', '20થી 40 મિનિટ']], [590, 424, 590, 484, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે']]],
    function (p) { var k = sg(p, .05, .85), a = -Math.PI / 2 + k * Math.PI * 4 / 3, x = Math.cos(a) * 100, y = Math.sin(a) * 100, i, s = ''; for (i = 0; i < 12; i++) s += ln('M0-112V-' + (i % 3 ? 120 : 126), '#23424C', 4, { transform: 'rotate(' + i * 30 + ')' }); return d.bg() + g(mv(230, 252), el(0, 0, 146, 146, '#fff', { stroke: '#2E8C96', 'stroke-width': 10 }) + pa('M0 0V-100A100 100 0 ' + (k > .75 ? 1 : 0) + ' 1 ' + n(x) + ' ' + n(y) + 'Z', '#FFD98A', { opacity: .8 }) + s + ln('M0 0L' + n(x * .92) + ' ' + n(y * .92), '#23424C', 8) + el(0, 0, 10, 10, '#23424C')) + d.win(590, 252, 1.25, d.sight(k * 4, 0) + el(40, -40, 150 * k, 150 * k, 'url(#ppGlow)', { opacity: .8 })) }],
  [10, ['The doctor looks with a light', 'डॉक्टर रोशनी से देखते हैं', 'ડૉક્ટર પ્રકાશથી જુએ છે'],
    ['The doctor shines a light into your eye and looks through a lens held near it. You are asked to look up, down and to the sides, so that the edges can be seen too.',
     'डॉक्टर आपकी आँख में रोशनी डालकर पास रखे लेंस से देखते हैं। आपको ऊपर, नीचे और दोनों तरफ़ देखने को कहा जाता है ताकि किनारे भी दिख सकें।',
     'ડૉક્ટર તમારી આંખમાં પ્રકાશ નાખીને નજીક રાખેલા લેન્સથી જુએ છે. તમને ઉપર, નીચે અને બંને બાજુ જોવાનું કહેવાય છે જેથી કિનારી પણ દેખાય.'],
    ['The light is very bright, but it does not harm the eye.', 'रोशनी बहुत तेज़ होती है, पर आँख को नुकसान नहीं करती।', 'પ્રકાશ ખૂબ તેજ હોય છે, પણ આંખને નુકસાન કરતો નથી.'], 0,
    [[394, 300, 400, 470, ['Lens', 'लेंस', 'લેન્સ'], .3]],
    function (p, T) { var on = sg(p, .3, .42); return d.bg() + g(mv(180, 290, 1.5), pa('M-150 300C-150 190-100 146-58 138H6C50 150 72 200 74 300Z', '#2E8C96') + d.head({ hair: '#3A2A22' })) + g(mv(640, 270, 1.5) + ' scale(-1 1)', pa('M-150 300C-150 190-100 146-58 138H6C50 150 72 200 74 300Z', '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 2 }) + d.head({ hair: '#2B1D16' }) + ln('M-90-46C-40-66 20-66 66-50', '#23424C', 14) + rc(54, -72, 34, 30, 7, '#5C7A85') + rc(58, -20, 24, 22, 6, '#5C7A85')) + op(on, pa('M508 204L508 222L396 300V240Z', '#FFE48A', { opacity: .6 }) + pa('M396 240V300L272 280V274Z', '#FFE48A', { opacity: .6 })) + el(394, 270, 11, 42, '#CFE9F5', { 'fill-opacity': .8, stroke: '#4E93B2', 'stroke-width': 4 }) + ln('M520 600C490 480 430 360 408 326', '#8FA9B2', 36) + ln('M520 600C490 480 430 360 408 326', '#F4F8F9', 31) + ln('M414 336L398 308', '#C48A62', 20) }],
  [12, ['What the doctor looks for', 'डॉक्टर क्या देखते हैं', 'ડૉક્ટર શું જુએ છે'],
    ['The doctor checks the nerve, the blood vessels and the centre of the retina, and looks for holes or tears at the edges. This can show diabetes changes, glaucoma and other problems before you notice them.',
     'डॉक्टर नस, खून की नलियाँ और पर्दे का बीच का हिस्सा देखते हैं, और किनारों पर छेद या दरार तो नहीं, यह भी। इससे डायबिटीज़ का असर, काला मोतिया और दूसरी परेशानियाँ आपको पता चलने से पहले दिख सकती हैं।',
     'ડૉક્ટર નસ, લોહીની નળીઓ અને પડદાનો વચ્ચેનો ભાગ જુએ છે, અને કિનારી પર કાણું કે ચીરો તો નથી તે પણ. આનાથી ડાયાબિટીસની અસર, ઝામર અને બીજી તકલીફો તમને ખબર પડે તે પહેલાં દેખાઈ શકે.'], 0, 0,
    [[336, 272, 90, 272, ['Nerve', 'नस', 'નસ'], .12], [452, 120, 650, 90, ['Blood vessels', 'खून की नलियाँ', 'લોહીની નળીઓ'], .34], [508, 276, 700, 300, ['Centre', 'बीच का हिस्सा', 'વચ્ચેનો ભાગ'], .58]],
    function (p, T) { var q = T * .5; return d.bg() + d.win(400, 272, 1.85, d.fundus() + el(Math.cos(q) * 62, Math.sin(q) * 56, 46, 46, '#FFF3B8', { opacity: .22 })) }],
  [13, ['Going home', 'घर जाना', 'ઘરે જવું'],
    ['Blurred near vision and glare usually last 4 to 6 hours in adults. Children\'s drops can last up to 24 hours. Do not drive until you see clearly. Bring sunglasses and, if you can, someone with you.',
     'पास का धुंधलापन और चकाचौंध बड़ों में आमतौर पर 4 से 6 घंटे रहती है। बच्चों की बूँदों का असर 24 घंटे तक रह सकता है। साफ़ दिखने तक गाड़ी न चलाएँ। धूप का चश्मा और हो सके तो किसी को साथ लाएँ।',
     'નજીકનું ઝાંખું દેખાવું અને અંજાઈ જવું મોટાઓમાં સામાન્ય રીતે 4થી 6 કલાક રહે છે. બાળકોનાં ટીપાંની અસર 24 કલાક સુધી રહી શકે. ચોખ્ખું દેખાય નહીં ત્યાં સુધી વાહન ન ચલાવો. ગૉગલ્સ અને બની શકે તો કોઈને સાથે લાવો.'], 0,
    ['if the eye becomes painful and red, with blurred sight, rings around lights, headache or vomiting.', 'अगर आँख में दर्द और लाली हो, साथ में धुंधला दिखे, रोशनी के चारों ओर घेरे दिखें, सिरदर्द या उल्टी हो।', 'જો આંખ દુખે અને લાલ થાય, સાથે ઝાંખું દેખાય, લાઇટની આસપાસ વલયો દેખાય, માથું દુખે કે ઊલટી થાય.'],
    [],
    function (p, T) { return d.bg('#FFF3E4') + el(90, 80, 90, 90, 'url(#ppGlow)') + el(90, 80, 40, 40, '#FFC93C') + g(mv(430, 290, 1.15), d.bust({ long: 1, top: '#B9476B' })) + g(mv(260, 262 + Math.sin(T * 1.6) * 3, 1.35), d.bust({ top: '#2E8C96' }) + op(sg(p, .05, .2), ln('M-52-6H-36M36-6H52M-5-5H5', '#23424C', 4) + rc(-36, -18, 31, 26, 10, '#23424C') + rc(5, -18, 31, 26, 10, '#23424C'))) + rc(0, 478, 800, 82, 0, '#E2C3A1') + rc(0, 478, 800, 10, 0, '#CFA982') + d.signs(p, ['clock', 'no-car', 'sun'], 680, 110, 130) }, ['Contact us straight away', 'तुरंत हमसे संपर्क करें', 'તરત અમારો સંપર્ક કરો']]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
