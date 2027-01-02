/* Visual field test for patients. Facts must agree with perimetry-test.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
/* field of one eye; gap = how much is missing (glaucoma), drawn as the patient's own view */
function view(gap) { return d.sight(0, 0) + op(gap, '<filter id="ppGap"><feGaussianBlur stdDeviation="9"/></filter>' + pa('M-40-130C-30-70 10-46 60-44C90-42 112-34 140-20V-140H-40Z', '#9DA7AB', { filter: 'url(#ppGap)' }) + pa('M-130 60C-100 50-80 70-60 130H-130Z', '#9DA7AB', { filter: 'url(#ppGap)' })) }
var L = [[-62, -44], [58, -58], [-20, 66], [78, 30], [-84, 24], [18, -84], [44, 74], [-46, -80]];
/* the bowl from the front with one light on */
function bowl(x, y, s, i, a) { return g(mv(x, y, s), el(0, 0, 126, 126, '#fff', { stroke: '#8FA9B2', 'stroke-width': 4 }) + el(0, 0, 118, 118, '#E7EEF0') + el(0, 0, 76, 76, '#F1F6F7') + el(0, 0, 5, 5, '#F2A516') + (i == null ? '' : op(a, el(L[i][0], L[i][1], 20, 20, 'url(#ppGlow)') + el(L[i][0], L[i][1], 6, 6, '#fff', { stroke: '#F2C14E', 'stroke-width': 2 })))) }
function button(x, y, s, on) { return g(mv(x, y, s), ln('M0 120C10 180 60 190 90 260', '#5C7A85', 7) + rc(-24, -60, 48, 184, 22, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 4 }) + el(0, -58 + on * 7, 17, 12, '#E0662A') + rc(-25, -48, 50, 20, 6, '#DCE6EA', { stroke: '#8FA9B2', 'stroke-width': 3 }) + pa('M-64 20C-40 0 30 0 44 16C54 30 50 110 30 122H-40C-62 100-80 50-64 20Z', '#D9A27A') + ln('M30 34C40 8 30-30 ' + 12 + ' ' + n(-66 + on * 7), '#D9A27A', 23) + ln('M-50 48H36M-50 74H32M-44 100H26', '#C48A62', 3)) }
function side(p, T, patch, flash) { return d.bg() + g(mv(200, 262, 1.12), pa('M-150 300C-150 190-100 146-58 138H6C50 150 72 200 74 300Z', '#8A6FA8') + d.head({ hair: '#A9A29B' }) + op(patch, pa('M30-22C40-34 62-32 70-18C74 0 58 12 42 8C30 4 26-10 30-22Z', '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + ln('M34-22L-26-50M34 2L-40 20', '#8FA9B2', 3))) + g(mv(200, 262, 1.12), d.rest()) + pa('M420 90C620 100 660 180 660 250S620 400 420 410C520 380 560 320 560 250S520 120 420 90Z', '#DCE6EA', { stroke: '#8FA9B2', 'stroke-width': 4 }) + pa('M560 190H700V330H560Z', '#F8FBFC', { stroke: '#8FA9B2', 'stroke-width': 3 }) + el(558, 250, 7, 7, '#F2A516') + (flash || '') + rc(0, 436, 800, 150, 0, '#C9DDE2') + rc(0, 436, 800, 12, 0, '#A9BEC6') }
PP.add('field-test', {
  title: ['Field test of the eye', 'आँख का फ़ील्ड टेस्ट', 'આંખનો ફિલ્ડ ટેસ્ટ'],
  line: ['A test of your side vision, one small light at a time', 'अगल-बगल की नज़र की जाँच, एक-एक छोटी रोशनी से', 'આજુબાજુની નજરની તપાસ, એક-એક નાના પ્રકાશથી'],
  cover: [3, .51],
  steps: [
  [12, ['Side vision can fade without notice', 'अगल-बगल की नज़र चुपचाप घट सकती है', 'આજુબાજુની નજર ચૂપચાપ ઘટી શકે'],
    ['Glaucoma and some nerve problems can take away parts of your side vision. You may not notice, because the other eye and the brain fill the gaps. The field test finds these areas early.',
     'काला मोतिया और नस की कुछ बीमारियाँ अगल-बगल की नज़र के हिस्से कम कर सकती हैं। आपको पता नहीं चलता, क्योंकि दूसरी आँख और दिमाग कमी पूरी कर देते हैं। फ़ील्ड टेस्ट इन हिस्सों को जल्दी पकड़ता है।',
     'ઝામર અને નસના કેટલાક રોગો આજુબાજુની નજરના ભાગ ઘટાડી શકે. તમને ખબર પડતી નથી, કારણ કે બીજી આંખ અને મગજ ખોટ પૂરી દે છે. ફિલ્ડ ટેસ્ટ આવા ભાગ વહેલા પકડે છે.'], 0, 0,
    [[400, 484, 400, 524, ['What one eye sees', 'एक आँख को जो दिखता है', 'એક આંખને જે દેખાય છે'], .05]],
    function (p) { return d.bg() + d.win(400, 250, 1.75, view(sg(p, .3, .8))) }],
  [10, ['One eye at a time', 'एक बार में एक आँख', 'એક વખતે એક આંખ'],
    ['One eye is covered. Put your chin on the rest, your forehead on the band, and sit comfortably. If you need it, a lens for your glasses number is placed in front of the eye.',
     'एक आँख ढकी जाती है। ठोड़ी सहारे पर रखें, माथा पट्टी से लगाएँ और आराम से बैठें। ज़रूरत हो तो आपके चश्मे के नंबर का लेंस आँख के सामने रखा जाता है।',
     'એક આંખ ઢંકાય છે. હડપચી ટેકા પર મૂકો, કપાળ પટ્ટીને અડાડો અને આરામથી બેસો. જરૂર હોય તો તમારા ચશ્માંના નંબરનો લેન્સ આંખ સામે મુકાય છે.'],
    ['The test is painless. Nothing touches the eye.', 'जाँच में दर्द नहीं होता। कुछ भी आँख को नहीं छूता।', 'તપાસમાં દુખતું નથી. આંખને કંઈ અડતું નથી.'], 0,
    [[554, 250, 640, 60, ['Centre light', 'बीच की रोशनी', 'વચ્ચેનો પ્રકાશ'], .6]],
    function (p, T) { var k = sg(p, .4, .6); return side(p, T, 0, op(k, ln('M284 252H546', '#F2A516', 4, { 'stroke-dasharray': '3 13', 'stroke-dashoffset': n(-T * 22) }))) + op(sg(p, .1, .25), d.win(110, 110, .72, rc(-130, -130, 260, 260, 0, '#F4FAFB') + g(mv(0, 14, 1.35), d.bust({ hair: '#A9A29B', top: '#8A6FA8', old: 1 }) + pa('M4-20C12-30 32-28 38-16C42 2 28 12 16 8C4 4 0-10 4-20Z', '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + ln('M6-20L-46-34M38-14L50-20', '#8FA9B2', 3)))) }],
  [10, ['Keep looking at the centre', 'बीच में ही देखते रहें', 'વચ્ચે જ જોતા રહો'],
    ['Look only at the light in the middle the whole time. Do not search for the other lights. You may blink normally; just after you press the button is a good moment.',
     'पूरे समय सिर्फ़ बीच की रोशनी को देखें। दूसरी रोशनियों को ढूँढें नहीं। पलक सामान्य रूप से झपका सकते हैं; बटन दबाने के ठीक बाद का समय अच्छा है।',
     'આખો સમય ફક્ત વચ્ચેના પ્રકાશ તરફ જુઓ. બીજા પ્રકાશને શોધો નહીં. પલકારા સામાન્ય રીતે મારી શકો; બટન દબાવ્યા પછી તરતનો સમય સારો છે.'], 0, 0,
    [[400, 250, 130, 250, ['Look here', 'यहाँ देखें', 'અહીં જુઓ'], .12]],
    function (p, T) { var k = p * 4, i = Math.floor(k) % 8; return d.bg() + bowl(400, 250, 1.75, i, Math.sin(d.cl((k % 1) * 1.8 - .3) * Math.PI)) + el(400, 250, 18 + Math.sin(T * 3) * 4, 18 + Math.sin(T * 3) * 4, 'none', { stroke: '#E0662A', 'stroke-width': 4 }) }],
  [12, ['Press when you see a light', 'रोशनी दिखे तो बटन दबाएँ', 'પ્રકાશ દેખાય તો બટન દબાવો'],
    ['Small lights flash at different places, some bright and some very faint. Press the button each time you think you see one. Each eye takes about 5 to 10 minutes.',
     'अलग-अलग जगह छोटी रोशनियाँ चमकती हैं, कुछ तेज़ और कुछ बहुत धीमी। जब भी लगे कि रोशनी दिखी, बटन दबाएँ। हर आँख में लगभग 5 से 10 मिनट लगते हैं।',
     'જુદી જુદી જગ્યાએ નાના પ્રકાશ ઝબકે છે, કેટલાક તેજ અને કેટલાક ખૂબ ઝાંખા. જ્યારે લાગે કે પ્રકાશ દેખાયો, બટન દબાવો. દરેક આંખમાં આશરે 5થી 10 મિનિટ લાગે છે.'],
    ['You can ask for a short rest.', 'आप थोड़ा रुकने को कह सकते हैं।', 'તમે થોડો આરામ માગી શકો.'], 0,
    [[620, 226, 660, 110, ['Button', 'बटन', 'બટન'], .08]],
    function (p) { var k = p * 5, i = Math.floor(k) % 8, q = k % 1, on = q > .5 && q < .72 ? 1 : 0; return d.bg() + bowl(280, 250, 1.6, i, Math.sin(d.cl(q * 1.8 - .3) * Math.PI)) + button(620, 300, 1.3, on) + op(on, ln('M576 200L562 186M620 182V162M664 200L678 186', '#E0662A', 6)) }],
  [9, ['Missing some lights is normal', 'कुछ रोशनी न दिखना सामान्य है', 'થોડા પ્રકાશ ન દેખાય તે સામાન્ય છે'],
    ['The machine keeps making the lights fainter to find the weakest one you can see. So everyone misses many of them. Do not worry and do not guess. Just carry on.',
     'मशीन रोशनी को धीमा करती जाती है ताकि पता चले कि सबसे हल्की कौन-सी आपको दिखती है। इसलिए हर किसी से कई रोशनियाँ छूटती हैं। चिंता न करें, अंदाज़ा न लगाएँ। बस जारी रखें।',
     'મશીન પ્રકાશને ઝાંખો કરતું જાય છે જેથી ખબર પડે કે સૌથી ઝાંખો કયો તમને દેખાય છે. એટલે દરેકથી ઘણા પ્રકાશ ચૂકાય છે. ચિંતા ન કરો, અંદાજ ન લગાવો. બસ ચાલુ રાખો.'], 0, 0,
    [[400, 330, 400, 400, ['Fainter and fainter', 'धीमी और धीमी', 'ઝાંખો અને વધુ ઝાંખો'], .2]],
    function (p) { var i, s = ''; for (i = 0; i < 6; i++) { var a = [1, .75, .5, .3, .15, .06][i], t = sg(p, .05 + i * .1, .13 + i * .1); s += op(t, el(125 + i * 110, 270, 50, 50, '#E7EEF0', { stroke: '#A9BEC6', 'stroke-width': 3 }) + op(a, el(125 + i * 110, 270, 42, 42, 'url(#ppGlow)') + el(125 + i * 110, 270, 11, 11, '#fff', { stroke: '#F2B63E', 'stroke-width': 3 })) + (i < 4 ? ln('M' + (111 + i * 110) + ' 176l10 11l19-22', '#2F9E5B', 7) : el(125 + i * 110, 176, 12, 3, '#8FA9B2'))) } return d.bg() + s }],
  [12, ['A map of your vision', 'आपकी नज़र का नक्शा', 'તમારી નજરનો નકશો'],
    ['The result is a map that is compared with people of your age and with your earlier tests. The first test is often not perfect, so it may be repeated. Regular tests show if anything is changing.',
     'नतीजा एक नक्शा होता है, जिसकी तुलना आपकी उम्र के लोगों से और आपकी पिछली जाँचों से की जाती है। पहली जाँच अक्सर पूरी सही नहीं होती, इसलिए दोहराई जा सकती है। नियमित जाँच से पता चलता है कि कुछ बदल रहा है या नहीं।',
     'પરિણામ એક નકશો હોય છે, જેને તમારી ઉંમરના લોકો અને તમારી અગાઉની તપાસ સાથે સરખાવાય છે. પહેલી તપાસ ઘણી વાર પૂરી બરાબર હોતી નથી, એટલે ફરી કરી શકાય. નિયમિત તપાસથી ખબર પડે છે કે કંઈ બદલાય છે કે નહીં.'], 0, 0,
    [[200, 400, 200, 460, ['Full field', 'पूरा फ़ील्ड', 'પૂરું ફિલ્ડ'], .1], [590, 400, 590, 460, ['Missing area', 'कम दिखने वाला हिस्सा', 'ઓછું દેખાતો ભાગ'], .45]],
    function (p) { function map(x, bad) { var s = '', i, j; for (i = -5; i <= 5; i++) for (j = -5; j <= 5; j++) { var r = Math.sqrt(i * i + j * j), blind = i === 3 && j === 0, c; if (r > 5.3) continue; c = blind ? '#23323A' : bad && j < 0 && j > -5 && i < 3 && r > 1.6 ? ['#23323A', '#4B5D66', '#7C8D95'][Math.abs(i + j) % 3] : r > 4.6 ? '#C4D3D8' : '#E9F0F2'; s += rc(i * 24 - 11, j * 24 - 11, 22, 22, 3, c) } return g(mv(x, 246), rc(-150, -150, 300, 300, 16, '#fff', { stroke: '#8FA9B2', 'stroke-width': 4 }) + s + ln('M-138 0H138M0-138V138', '#8FA9B2', 1.5)) } return d.bg() + op(sg(p, .02, .12), map(200, 0)) + op(sg(p, .34, .46), map(590, 1)) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
