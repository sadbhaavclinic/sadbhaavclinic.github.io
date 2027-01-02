/* Tooth removal for patients. Facts must agree with tooth-extraction.html and dental-aftercare-instructions.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var M = d.M, SOCK = 'M-84 0C-80 80-84 160-62 212C-52 222-42 214-38 200C-28 150-22 90 0 76C22 90 28 150 38 200C42 214 52 222 62 212C84 160 80 80 84 0Z';
function sick() { return d.molar({ pulp: '#9C4A3E', on: pa('M-70-132C-40-160 30-120 78-136C84-100 64-76 40-64C0-46-50-66-62-90Z', '#5B3A22') }) }
function socket(c) { return pa(SOCK, c || '#A8463C') }
function gum(a, r) { return op(a, pa('M-96-10C-60-2 60-2 96-10V49C60 54-60 54-96 49Z', d.mixc('#EE9C97', '#DF6F68', r))) }
function clot() { return pa('M-80 14C-40 4 40 4 80 14C78 50 78 80 74 110C50 96 30 84 0 84S-50 96-74 110C-78 80-78 50-80 14Z', '#8E2A2E') + el(-26, 34, 20, 7, '#B5494A', { opacity: .7 }) }
PP.add('extraction', {
  title: ['Tooth removal', 'दाँत निकालना', 'દાંત કાઢવો'],
  line: ['What happens, and how to help the place heal', 'क्या होता है, और जगह जल्दी भरने में कैसे मदद करें', 'શું થાય છે, અને જગ્યાને રુઝાવામાં કેવી રીતે મદદ કરવી'],
  cover: [2, .62],
  steps: [
  [10, ['When a tooth has to come out', 'दाँत कब निकालना पड़ता है', 'દાંત ક્યારે કાઢવો પડે'],
    ['Saving your own tooth comes first. It is removed only if it is too decayed, broken or loose to be saved, or if it is pressing on others. An X-ray may be taken. Tell us all your medicines, above all blood thinners.',
     'पहली कोशिश आपका दाँत बचाने की होती है। दाँत तभी निकाला जाता है जब वह बहुत सड़ा, टूटा या ढीला हो, या दूसरे दाँतों को दबाता हो। एक्स-रे लिया जा सकता है। अपनी सभी दवाएँ बताएँ, खासकर खून पतला करने वाली।',
     'પહેલો પ્રયત્ન તમારો દાંત બચાવવાનો હોય છે. દાંત ત્યારે જ કઢાય છે જ્યારે તે ખૂબ સડેલો, તૂટેલો કે ઢીલો હોય, અથવા બીજા દાંતને દબાવતો હોય. એક્સ-રે લેવાય. તમારી બધી દવાઓ કહો, ખાસ કરીને લોહી પાતળું કરવાની.'], 0, 0,
    [[420, 160, 620, 50, ['Badly decayed', 'बहुत सड़ा हुआ', 'ખૂબ સડેલો'], .2]],
    function (p, T) { return d.jaw(sick() + op(sg(p, .3, .5) * (.6 + .4 * Math.sin(T * 4)), ln('M-104-160l-20-18M104-160l20-18M0-176V-200', '#D9541E', 7)), .5) }],
  [10, ['The area is made numb', 'जगह सुन्न की जाती है', 'જગ્યા બહેરી કરાય છે'],
    ['A local anaesthetic numbs the tooth, the gum and the bone around it. The dentist checks that it is fully numb before starting. You stay awake.',
     'दाँत, मसूड़े और आसपास की हड्डी को सुन्न करने की दवा दी जाती है। शुरू करने से पहले डेंटिस्ट देखते हैं कि जगह पूरी सुन्न है। आप जागते रहते हैं।',
     'દાંત, પેઢાં અને આસપાસના હાડકાને બહેરાં કરવાની દવા અપાય છે. શરૂ કરતાં પહેલાં ડેન્ટિસ્ટ તપાસે છે કે જગ્યા પૂરી બહેરી છે. તમે જાગતા રહો છો.'],
    ['A small prick, then numbness.', 'हल्की चुभन, फिर सुन्नपन।', 'નાની ચૂભન, પછી બહેરાશ.'], 0,
    [[400, 420, 660, 520, ['Numb area', 'सुन्न जगह', 'બહેરી જગ્યા'], .5]],
    function (p) { var k = sg(p, .1, .3), o = sg(p, .55, .7), a = sg(p, .3, .65); return d.jaw(sick() + d.numb(a) + op(1 - o, g(mv(-124 - (1 - k) * 130 - o * 130, 26 - (1 - k) * 110 - o * 110, 1, 40), ln('M0 0H-70', '#8FA9B2', 4) + rc(-200, -15, 130, 30, 6, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-196 + 60 * a, -11, 122 - 60 * a, 22, 3, '#8FD0EE') + ln('M-200 0H-250M-250-16V16', '#8FA9B2', 7))), .5) }],
  [10, ['The tooth is loosened and lifted out', 'दाँत ढीला करके निकाला जाता है', 'દાંત ઢીલો કરીને કઢાય છે'],
    ['The dentist gently rocks the tooth until it is loose, and then lifts it out. Sometimes it is removed in parts, or a few stitches are placed.',
     'डेंटिस्ट दाँत को धीरे-धीरे हिलाकर ढीला करते हैं और फिर बाहर निकालते हैं। कभी-कभी उसे टुकड़ों में निकाला जाता है या कुछ टाँके लगाए जाते हैं।',
     'ડેન્ટિસ્ટ દાંતને ધીમે ધીમે હલાવીને ઢીલો કરે છે અને પછી બહાર કાઢે છે. ક્યારેક તેને ટુકડામાં કઢાય છે અથવા થોડા ટાંકા લેવાય છે.'],
    ['You feel pushing and hear sounds, but it should not hurt. Raise your hand if it does.', 'दबाव और आवाज़ महसूस होती है, पर दर्द नहीं होना चाहिए। हो तो हाथ उठाएँ।', 'દબાણ અને અવાજ લાગે છે, પણ દુખાવો થવો ન જોઈએ. થાય તો હાથ ઊંચો કરો.'], 0,
    [],
    function (p, T) { var k = sg(p, .05, .2), r = p > .2 && p < .5 ? Math.sin((p - .2) * 40) * 4 * sg(p, .2, .35) : 0, u = sg(p, .5, .9) * 420; var arm = function (s) { return ln('M' + s * (104 + (1 - k) * 60) + ' -40C' + s * (128 + (1 - k) * 60) + ' -120 ' + s * 60 + ' -190 ' + s * 14 + ' -210L' + s * -40 + ' -420', '#6B7C84', 22) + ln('M' + s * (104 + (1 - k) * 60) + ' -40C' + s * (128 + (1 - k) * 60) + ' -120 ' + s * 60 + ' -190 ' + s * 14 + ' -210L' + s * -40 + ' -420', '#DDE6EA', 15) }; return d.jaw(socket() + g(mv(0, -u + 60) + ' rotate(' + n(r) + ') translate(0 -60)', sick() + op(k, arm(1) + arm(-1))), .5) }],
  [11, ['A blood clot protects the place', 'खून का थक्का जगह को बचाता है', 'લોહીનો ગઠ્ઠો જગ્યાનું રક્ષણ કરે છે'],
    ['Bite firmly on the gauze for 30 to 45 minutes. A clot forms in the empty socket. It works like a natural bandage, and healing starts under it. Do not touch or disturb it.',
     'गॉज़ को 30 से 45 मिनट तक दाँतों से दबाकर रखें। खाली जगह में खून का थक्का बनता है। यह कुदरती पट्टी का काम करता है और उसके नीचे घाव भरने लगता है। इसे न छुएँ, न हिलाएँ।',
     'ગૉઝને 30થી 45 મિનિટ સુધી દાંતથી દબાવી રાખો. ખાલી જગ્યામાં લોહીનો ગઠ્ઠો બને છે. તે કુદરતી પાટાનું કામ કરે છે અને તેની નીચે ઘા રુઝાવા લાગે છે. તેને અડશો નહીં કે હલાવશો નહીં.'], 0, 0,
    [[400, 210, 190, 50, ['Gauze', 'गॉज़', 'ગૉઝ'], .12, .6], [400, 310, 660, 510, ['Clot', 'थक्का', 'ગઠ્ઠો'], .7]],
    function (p) { var a = sg(p, .02, .15), c = sg(p, .15, .55), o = sg(p, .62, .78); return d.jaw(socket() + op(c, clot()) + op(a * (1 - o), g(mv(0, -a * 0 - o * 90), rc(-96, -72, 192, 74, 22, '#FDFEFE', { stroke: '#C4D3D8', 'stroke-width': 3 }) + ln('M-76-52H76M-76-34H76M-76-16H76M-50-66V-6M-16-66V-6M18-66V-6M52-66V-6', '#DCE6EA', 3))), .4) }],
  [12, ['The first day', 'पहला दिन', 'પહેલો દિવસ'],
    ['Do not spit, rinse hard or drink through a straw for 24 hours, and do not smoke for at least 72 hours. Eat soft, cool food. An ice pack on the cheek helps. Gentle salt water rinses can start the next day.',
     '24 घंटे थूकें नहीं, ज़ोर से कुल्ला न करें और स्ट्रॉ से न पिएँ। कम से कम 72 घंटे धूम्रपान न करें। नरम, ठंडा खाना खाएँ। गाल पर बर्फ़ की सिकाई मदद करती है। अगले दिन से नमक के गुनगुने पानी से हल्के कुल्ले कर सकते हैं।',
     '24 કલાક થૂંકશો નહીં, જોરથી કોગળા ન કરો અને સ્ટ્રૉથી ન પીઓ. ઓછામાં ઓછા 72 કલાક ધૂમ્રપાન ન કરો. નરમ, ઠંડો ખોરાક લો. ગાલ પર બરફનો શેક મદદ કરે છે. બીજા દિવસથી મીઠાના હૂંફાળા પાણીથી હળવા કોગળા કરી શકો.'], 0, 0,
    [],
    function (p, T) { return d.bg('#FFF3E4') + g(mv(290, 262 + Math.sin(T * 1.6) * 3, 1.5), d.bust({ top: '#3F7FA8' }) + el(42, 34, 20, 16, '#D98A78', { opacity: .55 }) + op(sg(p, .1, .25), ln('M128 190C140 130 100 90 66 50', '#C48A62', 22) + rc(40, 8, 34, 46, 10, '#BFE3F5', { stroke: '#58B2DD', 'stroke-width': 3, transform: 'rotate(14 56 30)' }) + el(66, 44, 15, 10, '#D9A27A'))) + rc(0, 478, 800, 82, 0, '#E2C3A1') + rc(0, 478, 800, 10, 0, '#CFA982') + d.signs(p, ['no-straw', 'no-smoke', 'food'], 680, 100, 130) }],
  [12, ['The place heals', 'जगह भरती है', 'જગ્યા રુઝાય છે'],
    ['The gum closes over the next weeks, and new bone fills the space over some months. Ask your dentist about replacing the tooth, so that the teeth beside it do not lean into the gap.',
     'अगले कुछ हफ़्तों में मसूड़ा बंद हो जाता है और कुछ महीनों में नई हड्डी जगह भर देती है। नया दाँत लगवाने के बारे में पूछें, ताकि बगल के दाँत खाली जगह की ओर न झुकें।',
     'પછીનાં અઠવાડિયાંમાં પેઢું બંધ થઈ જાય છે અને થોડા મહિનામાં નવું હાડકું જગ્યા ભરી દે છે. નવો દાંત લગાવવા વિશે પૂછો, જેથી બાજુના દાંત ખાલી જગ્યા તરફ ન નમે.'], 0,
    ['if bleeding does not stop after 30 to 45 minutes of firm pressure, swelling grows after day 3, you have fever, trouble swallowing or opening the mouth, strong pain 2 to 4 days later, or numbness for more than 24 hours.', 'अगर 30 से 45 मिनट दबाने पर भी खून न रुके, तीसरे दिन के बाद सूजन बढ़े, बुखार हो, निगलने या मुँह खोलने में दिक्कत हो, 2 से 4 दिन बाद तेज़ दर्द हो, या 24 घंटे से ज़्यादा सुन्नपन रहे।', 'જો 30થી 45 મિનિટ દબાવવા છતાં લોહી ન અટકે, ત્રીજા દિવસ પછી સોજો વધે, તાવ આવે, ગળવામાં કે મોં ખોલવામાં તકલીફ થાય, 2થી 4 દિવસ પછી સખત દુખાવો થાય, કે 24 કલાકથી વધુ બહેરાશ રહે.'],
    [[400, 290, 190, 50, ['Gum closes', 'मसूड़ा बंद होता है', 'પેઢું બંધ થાય છે'], .45], [400, 420, 660, 510, ['New bone', 'नई हड्डी', 'નવું હાડકું'], .75]],
    function (p) { var k = sg(p, .4, .85), q = sg(p, .1, .45); return d.jaw(pa(SOCK, d.mixc('#A8463C', '#F3E3C6', k)) + op(1 - k, clot()) + gum(q, .3 * (1 - p)), .3 * (1 - p)) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
