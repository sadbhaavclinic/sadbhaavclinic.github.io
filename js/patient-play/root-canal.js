/* Root canal treatment for patients. Facts must agree with root-canal-treatment.html and rootcanalgujarati.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var M = d.M, DK = '#5A2A26';
function decay(a) { return op(a, pa('M28-150C46-120 40-92 20-62C4-70 2-96 10-118C16-134 20-144 28-150Z', '#5B3A22') + pa('M34-140C40-120 36-100 24-84', 'none')) }
function sore(a, T) { return op(a, [[-54, 210], [54, 210]].map(function (q) { return el(q[0], q[1], 26 + Math.sin(T * 3) * 2, 20 + Math.sin(T * 3) * 2, '#D9574A', { opacity: .75 }) }).join('')) }
function pain(a, T) { return op(a * (.6 + .4 * Math.sin(T * 4)), ln('M-96 226l-24 16M-60 244l-8 26M96 226l24 16M60 244l8 26', '#D9541E', 7)) }
/* the two canals, filled from the bottom up to part k with colour c */
function canals(c, k) { return '<clipPath id="ppFill"><rect x="-90" y="' + n(mx(200, -74, k)) + '" width="180" height="300"/></clipPath>' + g('', pa(M.pulp, c), { 'clip-path': 'url(#ppFill)' }) }
function lid(c, more) { return pa(M.open, c, more) }
PP.add('root-canal', {
  title: ['Root canal treatment', 'रूट कैनाल इलाज', 'રૂટ કેનાલ ટ્રીટમેન્ટ'],
  line: ['How an infected tooth is cleaned inside and saved', 'संक्रमित दाँत को अंदर से साफ़ करके कैसे बचाया जाता है', 'ચેપ લાગેલા દાંતને અંદરથી સાફ કરીને કેવી રીતે બચાવાય છે'],
  cover: [3, .3],
  steps: [
  [12, ['Infection has reached the inside', 'संक्रमण अंदर तक पहुँच गया है', 'ચેપ અંદર સુધી પહોંચ્યો છે'],
    ['Inside each tooth is soft living tissue called the pulp. Deep decay or a crack lets germs reach it. It becomes infected and painful, and the infection can spread to the bone below.',
     'हर दाँत के अंदर एक नरम हिस्सा होता है जिसे पल्प कहते हैं। गहरी सड़न या दरार से कीटाणु वहाँ पहुँच जाते हैं। उसमें संक्रमण और दर्द होता है, और संक्रमण नीचे की हड्डी तक फैल सकता है।',
     'દરેક દાંતની અંદર એક નરમ ભાગ હોય છે જેને પલ્પ કહે છે. ઊંડો સડો કે તિરાડથી જંતુ ત્યાં પહોંચી જાય છે. તેમાં ચેપ અને દુખાવો થાય છે, અને ચેપ નીચેના હાડકા સુધી ફેલાઈ શકે.'], 0, 0,
    [[426, 150, 600, 50, ['Decay', 'सड़न', 'સડો'], .15], [380, 262, 130, 60, ['Pulp', 'पल्प', 'પલ્પ'], .3], [345, 478, 130, 520, ['Infection', 'संक्रमण', 'ચેપ'], .65]],
    function (p, T) { var a = sg(p, .02, .25), b = sg(p, .28, .55), c = sg(p, .55, .75); return d.jaw(sore(c, T) + d.molar({ pulp: d.mixc('#EFA08F', '#C4372B', b), on: decay(a) }) + pain(c, T), c * .6) }],
  [10, ['The tooth is made numb', 'दाँत सुन्न किया जाता है', 'દાંત બહેરો કરાય છે'],
    ['A local anaesthetic numbs the tooth and the gum around it. The dentist starts only when the area is numb. The treatment is done to take the pain away, not to cause it.',
     'दाँत और आसपास का मसूड़ा सुन्न करने की दवा दी जाती है। जगह सुन्न होने पर ही डेंटिस्ट शुरू करते हैं। यह इलाज दर्द हटाने के लिए है, देने के लिए नहीं।',
     'દાંત અને આસપાસના પેઢાંને બહેરાં કરવાની દવા અપાય છે. જગ્યા બહેરી થાય પછી જ ડેન્ટિસ્ટ શરૂ કરે છે. આ સારવાર દુખાવો દૂર કરવા માટે છે, આપવા માટે નહીં.'],
    ['A small prick, then heaviness and numbness for a few hours.', 'हल्की चुभन, फिर कुछ घंटे भारीपन और सुन्नपन।', 'નાની ચૂભન, પછી થોડા કલાક ભારેપણું અને બહેરાશ.'], 0,
    [[400, 420, 660, 520, ['Numb area', 'सुन्न जगह', 'બહેરી જગ્યા'], .5]],
    function (p, T) { var k = sg(p, .1, .3), o = sg(p, .55, .7), a = sg(p, .3, .65); return d.jaw(sore(1 - a * .3, T) + d.molar({ pulp: '#C4372B', on: decay(1) }) + d.numb(a) + op(1 - o, g(mv(-124 - (1 - k) * 130 - o * 130, 26 - (1 - k) * 110 - o * 110, 1, 40), ln('M0 0H-70', '#8FA9B2', 4) + rc(-200, -15, 130, 30, 6, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-196 + 60 * a, -11, 122 - 60 * a, 22, 3, '#8FD0EE') + ln('M-200 0H-250M-250-16V16', '#8FA9B2', 7))), .6) }],
  [11, ['A small opening is made', 'एक छोटा रास्ता बनाया जाता है', 'એક નાનો રસ્તો બનાવાય છે'],
    ['The decay is removed and a small opening is made in the top of the tooth. Through it the infected pulp is taken out. A thin rubber sheet may be used to keep the tooth dry and clean.',
     'सड़न हटाकर दाँत के ऊपर एक छोटा रास्ता बनाया जाता है। उसी से संक्रमित पल्प निकाला जाता है। दाँत को सूखा और साफ़ रखने के लिए पतली रबर शीट लगाई जा सकती है।',
     'સડો દૂર કરીને દાંતની ઉપર એક નાનો રસ્તો બનાવાય છે. તેમાંથી ચેપવાળો પલ્પ કઢાય છે. દાંતને સૂકો અને ચોખ્ખો રાખવા પાતળી રબરની શીટ વપરાઈ શકે.'],
    ['The sound of the drill, water and light pressure.', 'मशीन की आवाज़, पानी और हल्का दबाव।', 'મશીનનો અવાજ, પાણી અને હળવું દબાણ.'], 0,
    [[400, 152, 190, 50, ['Small opening', 'छोटा रास्ता', 'નાનો રસ્તો'], .6]],
    function (p, T) { var k = sg(p, .05, .2), q = sg(p, .2, .48), o = sg(p, .5, .62), v = sg(p, .6, .88); return d.jaw(sore(1, T) + d.molar({ pulp: DK, on: (v < 1 ? op(1 - v, g(mv(0, -v * 30), pa(M.pulp, '#C4372B'))) : '') + decay(1 - q) + '<clipPath id="ppHole"><rect x="-60" y="-160" width="120" height="' + n(104 * q) + '"/></clipPath>' + g('', lid(DK), { 'clip-path': 'url(#ppHole)' }) }) + op(1 - o, g(mv(Math.sin(T * 5) * 9, mx(-330, mx(-142, -62, q), k) - o * 200), d.drill(T))), .6) }],
  [12, ['The canals are cleaned', 'नलियाँ साफ़ की जाती हैं', 'નળીઓ સાફ કરાય છે'],
    ['Very fine instruments clean and shape the thin canals inside the roots. They are washed with a liquid that kills germs. Sometimes medicine is left inside and the work is finished at a second visit.',
     'बहुत महीन औज़ार जड़ों के अंदर की पतली नलियों को साफ़ करते और आकार देते हैं। उन्हें कीटाणु मारने वाली दवा से धोया जाता है। कभी-कभी अंदर दवा रखकर बाकी काम दूसरी बार में पूरा किया जाता है।',
     'ખૂબ ઝીણાં સાધનો મૂળની અંદરની પાતળી નળીઓને સાફ કરે છે અને આકાર આપે છે. તેને જંતુ મારતી દવાથી ધોવાય છે. ક્યારેક અંદર દવા મૂકીને બાકીનું કામ બીજી મુલાકાતે પૂરું કરાય છે.'], 0, 0,
    [[458, 390, 660, 510, ['Thin canal', 'पतली नली', 'પાતળી નળી'], .1]],
    function (p, T) { var R = p > .5 ? 1 : -1, q = p > .5 ? (p - .5) * 2 : p * 2, inn = sg(q, .04, .22) * (1 - sg(q, .84, .98)), y = mx(-330, 150 + Math.sin(T * 5) * 14, inn), c = d.mixc(DK, '#EAF4F7', sg(p, .1, .95)), tip = [R * mx(14, 50, sg(inn, .6, 1)), y], s = '', i; for (i = 0; i < 5; i++) { var w = (T * .8 + i / 5) % 1; s += op(Math.sin(w * Math.PI) * inn, el(R * (34 + Math.sin(i * 2) * 10), mx(150, -130, w), 5, 5, '#8FD0F2', { stroke: '#4FA8D8', 'stroke-width': 1.5 })) }
      return d.jaw(sore(1 - p * .5, T) + d.molar({ pulp: c, on: lid(c) + s + ln('M' + n(tip[0]) + ' ' + n(y) + 'C' + n(R * 44) + ' ' + n(y - 60) + ' ' + n(R * 22) + ' ' + n(y - 120) + ' ' + R * 12 + ' ' + n(y - 200), '#6B7C84', 8) + ln('M' + n(tip[0]) + ' ' + n(y) + 'C' + n(R * 44) + ' ' + n(y - 60) + ' ' + n(R * 22) + ' ' + n(y - 120) + ' ' + R * 12 + ' ' + n(y - 200), '#E3EAED', 4, { 'stroke-dasharray': '6 4' }) + rc(R * 12 - 13, y - 250, 26, 54, 7, '#F2C14E', { stroke: '#B98A22', 'stroke-width': 2 }) }), .5) }],
  [10, ['The canals are filled and sealed', 'नलियाँ भरकर बंद की जाती हैं', 'નળીઓ ભરીને બંધ કરાય છે'],
    ['The clean canals are filled with a soft rubber-like material so that germs cannot get back in. The opening on top is then closed with a filling. The bone around the root can now heal.',
     'साफ़ नलियों को रबर जैसी नरम सामग्री से भरा जाता है ताकि कीटाणु फिर अंदर न जाएँ। फिर ऊपर का रास्ता फिलिंग से बंद किया जाता है। अब जड़ के आसपास की हड्डी ठीक हो सकती है।',
     'ચોખ્ખી નળીઓને રબર જેવી નરમ સામગ્રીથી ભરાય છે જેથી જંતુ ફરી અંદર ન જાય. પછી ઉપરનો રસ્તો ફિલિંગથી બંધ કરાય છે. હવે મૂળની આસપાસનું હાડકું સારું થઈ શકે છે.'], 0, 0,
    [[458, 390, 660, 510, ['Sealed canal', 'भरी हुई नली', 'ભરેલી નળી'], .4], [400, 160, 190, 50, ['Filling', 'फिलिंग', 'ફિલિંગ'], .76]],
    function (p, T) { var k = sg(p, .1, .5), f = sg(p, .58, .75); return d.jaw(sore(.5 * (1 - sg(p, .5, 1)), T) + d.molar({ pulp: '#EAF4F7', on: lid('#EAF4F7') + canals('#E58A5E', k) + op(f, lid('#DCE9EE', { stroke: '#9DB8C2', 'stroke-width': 2 })) }), .4 * (1 - p)) }],
  [11, ['A crown protects the tooth', 'कैप (क्राउन) दाँत को बचाती है', 'કેપ (ક્રાઉન) દાંતનું રક્ષણ કરે છે'],
    ['After a root canal a tooth can be weaker. So a crown is usually needed, above all on back teeth that do the chewing. With good care your own tooth can serve you for many years.',
     'रूट कैनाल के बाद दाँत कमज़ोर हो सकता है। इसलिए आमतौर पर कैप लगानी पड़ती है, खासकर चबाने वाले पीछे के दाँतों पर। अच्छी देखभाल से आपका अपना दाँत कई साल चल सकता है।',
     'રૂટ કેનાલ પછી દાંત નબળો થઈ શકે. એટલે સામાન્ય રીતે કેપ લગાવવી પડે છે, ખાસ કરીને ચાવવાના પાછળના દાંત પર. સારી સંભાળથી તમારો પોતાનો દાંત ઘણાં વર્ષ ચાલી શકે.'], 0, 0,
    [[490, 180, 650, 50, ['Crown', 'कैप', 'કેપ'], .55]],
    function (p, T) { var k = sg(p, .15, .5); return d.jaw(d.molar({ stump: 1, pulp: '#E58A5E' }) + g(mv(0, mx(-300, 0, k)), d.cap()) + op(sg(p, .55, .7), d.star(60, -120, 1, T) + d.star(-64, -60, .7, T + 2)), 0) }],
  [12, ['The next days', 'अगले कुछ दिन', 'પછીના દિવસો'],
    ['Mild soreness when you bite is normal for a few days. Do not chew hard food on this tooth until the final filling or crown is in place. Brush as usual, and come for the next visit even if the pain has gone.',
     'कुछ दिन चबाने पर हल्का दर्द सामान्य है। पक्की फिलिंग या कैप लगने तक इस दाँत से सख़्त चीज़ें न चबाएँ। रोज़ की तरह ब्रश करें, और दर्द चला जाए तब भी अगली बार ज़रूर आएँ।',
     'થોડા દિવસ ચાવતી વખતે હળવો દુખાવો સામાન્ય છે. પાકી ફિલિંગ કે કેપ લાગે નહીં ત્યાં સુધી આ દાંતથી કઠણ વસ્તુ ન ચાવો. રોજની જેમ બ્રશ કરો, અને દુખાવો જતો રહે તો પણ આગલી મુલાકાતે જરૂર આવો.'], 0,
    ['if pain is strong or grows, swelling appears, you have fever, or the temporary filling comes out.', 'अगर दर्द तेज़ हो या बढ़े, सूजन आए, बुखार हो, या कच्ची फिलिंग निकल जाए।', 'જો દુખાવો સખત હોય કે વધે, સોજો આવે, તાવ આવે, કે કાચી ફિલિંગ નીકળી જાય.'],
    [],
    function (p, T) { return d.jaw(d.molar({ pulp: '#E58A5E', on: lid('#DCE9EE', { stroke: '#9DB8C2', 'stroke-width': 2 }) }), 0) + d.signs(p, ['no-nut', 'brush', 'date'], 720, 100, 124) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
