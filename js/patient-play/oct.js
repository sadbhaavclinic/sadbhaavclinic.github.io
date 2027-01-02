/* OCT scan for patients. Facts must agree with oct-scan-test.html. */
(function (PP) {
'use strict';
var d = PP.d, sg = d.sg, mx = d.mx, pa = d.pa, ln = d.ln, el = d.el, rc = d.rc, g = d.g, op = d.op, mv = d.mv, n = d.n;
var COL = ['#E9C46A', '#8FBF8A', '#5FA3B8', '#8FBF8A', '#4E86A8', '#D98A4E', '#B5502E'];
/* layers of the retina from the side, 600 wide, middle at 0; sw = swelling at the centre */
function layers(sw, rev) {
  var s = '<clipPath id="ppScan"><rect x="-300" y="-150" width="' + n(600 * (rev == null ? 1 : rev)) + '" height="320"/></clipPath>', k, x, q = '';
  function Y(k, x) { var t = k / 7, dip = Math.exp(-x * x / 3600), up = Math.exp(-x * x / 16000); return -46 + t * 118 + dip * 34 * (1 - t) * (1 - sw) - up * sw * 62 * (1 - t) }
  for (k = 0; k < 7; k++) { var A = [], B = []; for (x = -300; x <= 300; x += 30) { A.push([x, Y(k, x)]); B.unshift([x, Y(k + 1, x) + .6]) } q += pa(d.cv(A) + 'L' + d.cv(B).slice(1) + 'Z', COL[k]) }
  q += rc(-300, 72, 600, 40, 0, '#8A4A35', { opacity: .55 });
  if (sw > .05) q += op(sw, el(-26, 6, 20, 24, '#1E2F38') + el(18, 2, 24, 30, '#1E2F38') + el(62, 20, 13, 15, '#1E2F38') + el(-66, 24, 11, 13, '#1E2F38'));
  return s + g('', q, { 'clip-path': 'url(#ppScan)' });
}
function screen(x, y, s, inner) { return g(mv(x, y, s), rc(-330, -176, 660, 352, 22, '#F8FBFC', { stroke: '#8FA9B2', 'stroke-width': 5 }) + rc(-306, -154, 612, 308, 8, '#1E2F38') + inner) }
PP.add('oct', {
  title: ['OCT scan of the eye', 'आँख का OCT स्कैन', 'આંખનું OCT સ્કૅન'],
  line: ['A scan made with light that shows the layers at the back of the eye', 'रोशनी से होने वाला स्कैन, जो आँख के पर्दे की परतें दिखाता है', 'પ્રકાશથી થતું સ્કૅન, જે આંખના પડદાનાં પડ બતાવે છે'],
  cover: [3, .95],
  steps: [
  [11, ['What the scan shows', 'स्कैन क्या दिखाता है', 'સ્કૅન શું બતાવે છે'],
    ['The retina lines the back of the eye and is made of very thin layers, like a layered cake. The scan shows these layers from the side. Swelling or thinning can be seen even when it is very small.',
     'पर्दा (रेटिना) आँख के पीछे की तरफ़ होता है और बहुत पतली परतों से बना होता है, जैसे परतों वाला केक। स्कैन इन परतों को बगल से दिखाता है। सूजन या पतलापन बहुत कम हो तब भी दिख जाता है।',
     'પડદો (રેટિના) આંખના પાછળના ભાગમાં હોય છે અને ખૂબ પાતળાં પડનો બનેલો હોય છે, જાણે પડવાળી કેક. સ્કૅન આ પડ બાજુથી બતાવે છે. સોજો કે પાતળાપણું ખૂબ ઓછું હોય તો પણ દેખાઈ જાય છે.'], 0, 0,
    [[175, 400, 175, 460, ['Back of the eye', 'आँख का पर्दा', 'આંખનો પડદો']], [560, 372, 560, 460, ['Its layers, from the side', 'परतें, बगल से', 'પડ, બાજુથી'], .45]],
    function (p) { var k = sg(p, .15, .35), r = sg(p, .35, .8); return d.bg() + d.win(175, 250, 1.15, d.fundus() + op(k, ln('M-116 2H116', '#5BD07A', 6))) + op(sg(p, .3, .4), g(mv(560, 250, .66), rc(-306, -154, 612, 308, 8, '#1E2F38') + layers(0, r)) + ln('M322 250H345m-10-9l10 9l-10 9', '#23424C', 5)) }],
  [9, ['Sit and rest your chin', 'बैठकर ठोड़ी टिकाएँ', 'બેસીને હડપચી ટેકવો'],
    ['Put your chin on the rest and your forehead against the band. The scan uses light, not X-rays, and nothing touches the eye. Sometimes drops are needed to widen the pupil.',
     'ठोड़ी सहारे पर रखें और माथा पट्टी से लगाएँ। स्कैन रोशनी से होता है, एक्स-रे से नहीं, और कुछ भी आँख को नहीं छूता। कभी-कभी पुतली फैलाने की बूँदें डालनी पड़ती हैं।',
     'હડપચી ટેકા પર મૂકો અને કપાળ પટ્ટીને અડાડો. સ્કૅન પ્રકાશથી થાય છે, એક્સ-રેથી નહીં, અને આંખને કંઈ અડતું નથી. ક્યારેક કીકી પહોળી કરવાનાં ટીપાં નાખવાં પડે છે.'], 0, 0,
    [[344, 190, 470, 60, ['Forehead here', 'माथा यहाँ', 'કપાળ અહીં'], .4], [330, 372, 470, 500, ['Chin here', 'ठोड़ी यहाँ', 'હડપચી અહીં'], .5]],
    function (p) { return d.sit(sg(p, .1, .4), el(149, -24, 34, 34, '#E98A55') + el(141, -24, 9, 10, '#FFF0CF') + ln('M118-24H180', '#5BD07A', 3), { top: '#3F7FA8' }) }],
  [10, ['Look at the target light', 'निशान वाली रोशनी को देखें', 'નિશાનવાળા પ્રકાશ તરફ જુઓ'],
    ['Blink a few times, then open your eyes wide and look at the small light or cross. Keep still. Each scan takes only a few seconds, and the whole test a few minutes.',
     'कुछ बार पलक झपकाएँ, फिर आँखें पूरी खोलकर छोटी रोशनी या क्रॉस को देखें। स्थिर रहें। हर स्कैन में सिर्फ़ कुछ सेकंड लगते हैं और पूरी जाँच में कुछ मिनट।',
     'થોડી વાર પલકારા મારો, પછી આંખો પૂરી ખોલીને નાના પ્રકાશ કે ચોકડી તરફ જુઓ. સ્થિર રહો. દરેક સ્કૅનમાં ફક્ત થોડી સેકન્ડ અને આખી તપાસમાં થોડી મિનિટ લાગે છે.'],
    ['You may see a moving line of light. It does not hurt.', 'रोशनी की चलती हुई लकीर दिख सकती है। दर्द नहीं होता।', 'પ્રકાશની ચાલતી લીટી દેખાઈ શકે. દુખતું નથી.'], 0,
    [[400, 484, 400, 524, ['What you see', 'आपको जो दिखता है', 'તમને જે દેખાય છે'], .05]],
    function (p, T) { var y = ((T * .34) % 1) * 200 - 100, a = .75 + .25 * Math.sin(T * 3); return d.bg() + d.win(400, 250, 1.75, rc(-130, -130, 260, 260, 0, '#14222A') + op(sg(p, .2, .3), ln('M-104 ' + n(y) + 'H104', '#FF6B4A', 4) + ln('M-104 ' + n(y - 7) + 'H104', '#FF6B4A', 9, { opacity: .25 })) + op(a, ln('M-15 0H15M0-15V15', '#5BD07A', 6))) }],
  [12, ['Healthy layers and swelling', 'स्वस्थ परतें और सूजन', 'તંદુરસ્ત પડ અને સોજો'],
    ['In a healthy eye the centre shows a small dip. If fluid collects, the layers swell and dark spaces appear. This helps the doctor to decide on treatment, such as injections, and to see whether it is working.',
     'स्वस्थ आँख में बीच में एक छोटा गड्ढा दिखता है। पानी जमा हो तो परतें फूल जाती हैं और काली जगहें दिखती हैं। इससे डॉक्टर को इंजेक्शन जैसे इलाज का फ़ैसला करने और उसका असर देखने में मदद मिलती है।',
     'તંદુરસ્ત આંખમાં વચ્ચે એક નાનો ખાડો દેખાય છે. પાણી ભરાય તો પડ ફૂલી જાય છે અને કાળી જગ્યાઓ દેખાય છે. આનાથી ડૉક્ટરને ઇન્જેક્શન જેવી સારવાર નક્કી કરવામાં અને તેની અસર જોવામાં મદદ મળે છે.'], 0, 0,
    [[400, 232, 590, 40, ['Healthy dip', 'स्वस्थ गड्ढा', 'તંદુરસ્ત ખાડો'], .08, .4], [418, 262, 600, 40, ['Fluid', 'पानी', 'પાણી'], .72]],
    function (p) { return d.bg() + screen(400, 260, 1.02, layers(sg(p, .42, .7), 1)) + rc(340, 440, 120, 50, 0, '#C9D8DD') + rc(260, 486, 280, 18, 8, '#A9BEC6') }],
  [11, ['Afterwards', 'इसके बाद', 'ત્યાર પછી'],
    ['If no drops were used, you can go back to your day at once. If your pupils were widened, do not drive until you see clearly. The scan may be repeated later to compare.',
     'बूँदें न डाली गई हों तो आप तुरंत अपने काम पर लौट सकते हैं। पुतली फैलाई गई हो तो साफ़ दिखने तक गाड़ी न चलाएँ। तुलना के लिए स्कैन बाद में दोहराया जा सकता है।',
     'ટીપાં ન નાખ્યાં હોય તો તમે તરત તમારા કામે લાગી શકો. કીકી પહોળી કરી હોય તો ચોખ્ખું દેખાય નહીં ત્યાં સુધી વાહન ન ચલાવો. સરખામણી માટે સ્કૅન પછી ફરી કરી શકાય.'], 0, 0,
    [[220, 352, 220, 420, ['First scan', 'पहला स्कैन', 'પહેલું સ્કૅન']], [580, 352, 580, 420, ['Later scan', 'बाद का स्कैन', 'પછીનું સ્કૅન'], .35]],
    function (p) { return d.bg() + screen(220, 260, .5, layers(.9, 1)) + op(sg(p, .25, .4), screen(580, 260, .5, layers(.9 * (1 - sg(p, .45, .85)), 1)) + ln('M391 260H409m-8-8l8 8l-8 8', '#23424C', 5)) }]
  ]
});
})(typeof PP !== 'undefined' ? PP : require('../patient-play.js'));
