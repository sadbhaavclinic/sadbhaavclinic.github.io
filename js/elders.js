/* Elders' Corner: the day's four things, slow counting, word and number games, conversation cards.
   Uses window.XP from js/explore.js and window.ELDERS from js/elders-data.js. Nothing here leaves the device and nothing is timed.
   Edited by hand; bump VER in _dev/tools/build_explore.py after a change. */
(function () {
  'use strict';
  var X = window.XP, D = window.ELDERS; if (!X || !D) return;
  var el = X.el, t = X.t, all = X.all, button = X.button, get = X.get, put = X.put;
  var DAY = Math.floor((Date.now() + 198e5) / 864e5);   // the day in India, as on the Today page
  function rnd(n) { return Math.floor(Math.random() * n); }
  function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function svg(s) { var b = el('span'); b.innerHTML = s; return b.firstElementChild; }   // only drawings from our own files
  var CARDS = []; D.talk.forEach(function (g) { g[1].forEach(function (q) { CARDS.push([g[0], q]); }); });
  var AGAIN = ['Play again', 'फिर खेलें', 'ફરી રમો'], WELL = ['Well done!', 'बहुत बढ़िया!', 'બહુ સરસ!'];
  var GAMES = {
    word: ['Which does not belong?', 'कौन-सा अलग है?', 'કયું અલગ છે?'], five: ['Name five', 'पाँच नाम बताइए', 'પાંચ નામ કહો'], shop: ['Bazaar sums', 'बाज़ार का हिसाब', 'બજારનો હિસાબ'],
    next: ['Missing number', 'छूटी हुई संख्या', 'ખૂટતી સંખ્યા'], clock: ['What time is it?', 'कितने बजे हैं?', 'કેટલા વાગ્યા?'], sudoku: ['Picture sudoku', 'चित्र सुडोकू', 'ચિત્ર સુડોકુ'],
    lamps: ['Follow the lamps', 'दीयों का क्रम', 'દીવાનો ક્રમ'], odd: ['Find the different one', 'अलग चित्र ढूँढें', 'અલગ ચિત્ર શોધો']
  };

  /* ---------- today's four things ---------- */
  (function () {
    var host = document.querySelector('[data-eltoday]'); if (!host) return;
    var saved = get('el-today', {}); if (saved.d !== DAY) saved = { d: DAY };
    function pick(list, k) { return list[(DAY * k + k) % list.length]; }
    function draw() {
      var ex = pick(D.ex, 1), keys = Object.keys(GAMES), g = keys[(DAY + 3) % keys.length], c = pick(CARDS, 7), care = pick(D.care, 1), h = new Date().getHours();
      host.textContent = '';
      host.appendChild(el('h2', {}, h < 12 ? t(['Good morning', 'सुप्रभात', 'સુપ્રભાત']) : h < 17 ? t(['Good afternoon', 'नमस्ते', 'નમસ્તે']) : t(['Good evening', 'शुभ संध्या', 'શુભ સાંજ'])));
      host.appendChild(el('p', {}, t(['Four small things for today. Do one, or all four.', 'आज के लिए चार छोटे काम। एक करें, या चारों।', 'આજ માટે ચાર નાનાં કામ. એક કરો, કે ચારેય.'])));
      [[svg(ex[3]), ['Move', 'कसरत', 'કસરત'], t(ex[1]), t(ex[2]), 'gentle-exercises-older-people.html#' + ex[0], ['Show me how', 'तरीका देखें', 'રીત જુઓ']],
        ['fa-solid fa-puzzle-piece', ['Play', 'खेल', 'રમત'], t(GAMES[g]), '', 'word-number-games-older-people.html#' + g, ['Play now', 'अभी खेलें', 'હમણાં રમો']],
        ['fa-solid fa-comments', ['Talk', 'बातचीत', 'વાતચીત'], t(c[1]), '', 'remember-when-conversation-cards.html', ['More cards', 'और कार्ड', 'બીજાં કાર્ડ']],
        ['fa-solid fa-heart', ['Read', 'पढ़ें', 'વાંચો'], t(care[1]), '', care[0], ['Open the page', 'पेज खोलें', 'પેજ ખોલો']]].forEach(function (r, i) {
        var box = el('input', { type: 'checkbox', id: 'el-t' + i }), row = el('div', { 'class': 'el-row' }, [el('div', { 'class': 'el-pic', 'aria-hidden': 'true' }, typeof r[0] === 'string' ? el('span', { 'class': r[0] }) : r[0]),
          el('div', {}, [el('small', {}, t(r[1])), el('b', {}, r[2]), r[3] ? el('span', {}, r[3] + '. ') : null, el('a', { href: r[4] }, t(r[5]))]), el('label', { 'for': 'el-t' + i }, [box, t(['Done', 'किया', 'કર્યું'])])]);
        function look() { row.className = 'el-row' + (box.checked ? ' on' : ''); }
        box.checked = !!saved[i]; look(); box.addEventListener('change', function () { saved[i] = box.checked ? 1 : 0; put('el-today', saved); look(); }); host.appendChild(row);
      });
      host.appendChild(el('p', { 'class': 'xp-acts' }, [el('a', { 'class': 'xp-btn', href: 'today-puzzle-shloka.html' }, t(["Today's puzzle and shloka", 'आज की पहेली और श्लोक', 'આજનો કોયડો અને શ્લોક'])), el('a', { 'class': 'xp-btn', href: 'daily-routine-older-people.html' }, t(['My day plan', 'मेरी दिनचर्या', 'મારી દિનચર્યા']))]));
    }
    X.onLang.push(draw); draw();
  })();

  /* ---------- slow counting for the exercises ---------- */
  (function () {
    var stopNow = null;
    all('[data-count]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (stopNow) stopNow();
        var kind = b.getAttribute('data-count'), n = +b.getAttribute('data-n'), S = [], i, k, two = [['First side', 'पहली तरफ़', 'પહેલી બાજુ'], ['Other side', 'दूसरी तरफ़', 'બીજી બાજુ']];
        S.push(['', ['Get ready', 'तैयार हो जाएँ', 'તૈયાર થાઓ'], 4000]);
        if (kind === 'reps') for (i = 1; i <= n; i++) { S.push([i, ['Up, slowly', 'धीरे से ऊपर', 'ધીમેથી ઉપર'], 2600]); S.push([i, ['And back', 'और वापस', 'અને પાછા'], 2600]); }
        if (kind === 'sides') for (k = 0; k < 2; k++) for (i = 1; i <= n; i++) S.push([i, two[k], 3600]);
        if (kind === 'hold') for (k = 0; k < 2; k++) { for (i = 1; i <= n; i++) S.push([i, two[k], 1000]); if (!k) S.push(['', ['Rest, then change sides', 'रुकें, फिर तरफ़ बदलें', 'અટકો, પછી બાજુ બદલો'], 7000]); }
        if (kind === 'breath') for (i = 1; i <= n; i++) { S.push([i, ['Breathe in', 'साँस लें', 'શ્વાસ લો'], 3000]); S.push([i, ['Breathe out', 'साँस छोड़ें', 'શ્વાસ છોડો'], 4500]); }
        S.push(['', ['Well done. Rest a little.', 'बहुत बढ़िया। थोड़ा आराम करें।', 'બહુ સરસ. થોડો આરામ કરો.'], 5000]);
        if (b.closest('#blink')) S.forEach(function (s) { if (s[1][0] === 'Up, slowly') s[1] = ['Close softly', 'हल्के से बंद', 'હળવેથી બંધ']; if (s[1][0] === 'And back') s[1] = ['Open', 'खोलें', 'ખોલો']; });
        var num = el('b', {}), txt = el('span', { 'aria-live': 'polite' }), timer, at = 0, box = el('div', { 'class': 'el-count' }, [num, txt, button(t(['Stop', 'रोकें', 'રોકો']), function () { stopNow(); b.focus(); }, 'xp-btn xp-ghost')]);
        b.hidden = true; b.style.display = 'none'; b.parentNode.insertBefore(box, b.nextSibling);
        stopNow = function () { clearTimeout(timer); box.remove(); b.hidden = false; b.style.display = ''; stopNow = null; };
        (function step() { if (at >= S.length) { stopNow(); return; } var s = S[at++]; num.textContent = s[0]; var x = t(s[1]); if (txt.textContent !== x) txt.textContent = x; timer = setTimeout(step, s[2]); })();
      });
    });
    window.addEventListener('pagehide', function () { if (stopNow) stopNow(); });
  })();

  /* ---------- choices used by several games ---------- */
  function choose(area, opts, right, done, cls) {
    var w = el('div', { 'class': cls || 'el-big' }); area.appendChild(w);
    opts.forEach(function (o) { w.appendChild(button(o[1], function () { var ok = o[0] === right; all('button', w).forEach(function (b, i) { b.disabled = true; if (opts[i][0] === right) b.className = 'ok'; else if (opts[i] === o) b.className = 'no'; }); done(ok); }, '')); });
  }

  /* ---------- word and number games ---------- */
  (function () {
    var G = document.getElementById('games2'); if (!G) return;
    // three that go together, the odd one last, and why
    var ODD = [
      [[['Mango', 'आम', 'કેરી'], ['Banana', 'केला', 'કેળું'], ['Guava', 'अमरूद', 'જામફળ'], ['Potato', 'आलू', 'બટાકા']], ['The others are fruits.', 'बाकी सब फल हैं।', 'બાકી બધાં ફળ છે.']],
      [[['Tabla', 'तबला', 'તબલાં'], ['Sitar', 'सितार', 'સિતાર'], ['Flute', 'बाँसुरी', 'વાંસળી'], ['Ladder', 'सीढ़ी', 'સીડી']], ['The others make music.', 'बाकी सब बाजे हैं।', 'બાકી બધાં વાજિંત્ર છે.']],
      [[['Ganga', 'गंगा', 'ગંગા'], ['Narmada', 'नर्मदा', 'નર્મદા'], ['Sabarmati', 'साबरमती', 'સાબરમતી'], ['Girnar', 'गिरनार', 'ગિરનાર']], ['Girnar is a mountain. The others are rivers.', 'गिरनार पर्वत है। बाकी नदियाँ हैं।', 'ગિરનાર પર્વત છે. બાકી નદીઓ છે.']],
      [[['Cow', 'गाय', 'ગાય'], ['Goat', 'बकरी', 'બકરી'], ['Buffalo', 'भैंस', 'ભેંસ'], ['Parrot', 'तोता', 'પોપટ']], ['The parrot is a bird.', 'तोता पक्षी है।', 'પોપટ પક્ષી છે.']],
      [[['Turmeric', 'हल्दी', 'હળદર'], ['Cumin', 'जीरा', 'જીરું'], ['Coriander', 'धनिया', 'ધાણા'], ['Soap', 'साबुन', 'સાબુ']], ['The others are spices.', 'बाकी सब मसाले हैं।', 'બાકી બધા મસાલા છે.']],
      [[['Diwali', 'दिवाली', 'દિવાળી'], ['Holi', 'होली', 'હોળી'], ['Uttarayan', 'उत्तरायण', 'ઉત્તરાયણ'], ['Monday', 'सोमवार', 'સોમવાર']], ['The others are festivals.', 'बाकी सब त्योहार हैं।', 'બાકી બધા તહેવાર છે.']],
      [[['Shirt', 'कमीज़', 'શર્ટ'], ['Sari', 'साड़ी', 'સાડી'], ['Dhoti', 'धोती', 'ધોતી'], ['Spoon', 'चम्मच', 'ચમચી']], ['The others are clothes.', 'बाकी सब कपड़े हैं।', 'બાકી બધાં કપડાં છે.']],
      [[['Rose', 'गुलाब', 'ગુલાબ'], ['Jasmine', 'चमेली', 'ચમેલી'], ['Lotus', 'कमल', 'કમળ'], ['Brick', 'ईंट', 'ઈંટ']], ['The others are flowers.', 'बाकी सब फूल हैं।', 'બાકી બધાં ફૂલ છે.']],
      [[['Red', 'लाल', 'લાલ'], ['Green', 'हरा', 'લીલો'], ['Yellow', 'पीला', 'પીળો'], ['Round', 'गोल', 'ગોળ']], ['Round is a shape. The others are colours.', 'गोल आकार है। बाकी रंग हैं।', 'ગોળ આકાર છે. બાકી રંગ છે.']],
      [[['Bus', 'बस', 'બસ'], ['Train', 'रेलगाड़ी', 'ટ્રેન'], ['Rickshaw', 'रिक्शा', 'રિક્ષા'], ['Pillow', 'तकिया', 'ઓશીકું']], ['The others take you somewhere.', 'बाकी सब सवारियाँ हैं।', 'બાકી બધાં વાહન છે.']],
      [[['Arjuna', 'अर्जुन', 'અર્જુન'], ['Bhima', 'भीम', 'ભીમ'], ['Nakula', 'नकुल', 'નકુલ'], ['Hanuman', 'हनुमान', 'હનુમાન']], ['The others are Pandava brothers.', 'बाकी सब पांडव भाई हैं।', 'બાકી બધા પાંડવ ભાઈઓ છે.']],
      [[['Uncle', 'चाचा', 'કાકા'], ['Aunt', 'बुआ', 'ફોઈ'], ['Grandson', 'पोता', 'પૌત્ર'], ['Window', 'खिड़की', 'બારી']], ['The others are relatives.', 'बाकी सब रिश्ते हैं।', 'બાકી બધા સંબંધ છે.']],
      [[['Milk', 'दूध', 'દૂધ'], ['Tea', 'चाय', 'ચા'], ['Buttermilk', 'छाछ', 'છાશ'], ['Roti', 'रोटी', 'રોટલી']], ['The others are drinks.', 'बाकी सब पीने की चीज़ें हैं।', 'બાકી બધી પીવાની વસ્તુ છે.']],
      [[['Carrot', 'गाजर', 'ગાજર'], ['Radish', 'मूली', 'મૂળો'], ['Beetroot', 'चुकंदर', 'બીટ'], ['Spinach', 'पालक', 'પાલક']], ['Spinach is a leaf. The others grow under the ground.', 'पालक पत्ता है। बाकी ज़मीन के नीचे उगते हैं।', 'પાલક પાંદડું છે. બાકી જમીનની નીચે ઊગે છે.']],
      [[['Winter', 'सर्दी', 'શિયાળો'], ['Summer', 'गर्मी', 'ઉનાળો'], ['Monsoon', 'बरसात', 'ચોમાસું'], ['January', 'जनवरी', 'જાન્યુઆરી']], ['January is a month. The others are seasons.', 'जनवरी महीना है। बाकी ऋतुएँ हैं।', 'જાન્યુઆરી મહિનો છે. બાકી ઋતુઓ છે.']],
      [[['Lion', 'सिंह', 'સિંહ'], ['Tiger', 'बाघ', 'વાઘ'], ['Leopard', 'तेंदुआ', 'દીપડો'], ['Deer', 'हिरण', 'હરણ']], ['The deer eats grass. The others hunt.', 'हिरण घास खाता है। बाकी शिकार करते हैं।', 'હરણ ઘાસ ખાય છે. બાકી શિકાર કરે છે.']]];
    var FIVE = [['vegetables that are green', 'हरी सब्ज़ियाँ', 'લીલાં શાક'], ['rivers of India', 'भारत की नदियाँ', 'ભારતની નદીઓ'], ['sweets made at Diwali', 'दिवाली की मिठाइयाँ', 'દિવાળીની મીઠાઈઓ'], ['things found in a kitchen', 'रसोई की चीज़ें', 'રસોડાની વસ્તુઓ'], ['people from the Ramayana', 'रामायण के पात्र', 'રામાયણનાં પાત્રો'], ['birds you have seen', 'पक्षी जो आपने देखे हैं', 'પક્ષીઓ જે તમે જોયાં છે'], ['trees you know', 'पेड़ जो आप पहचानते हैं', 'વૃક્ષો જે તમે ઓળખો છો'], ['friends from school', 'स्कूल के दोस्त', 'શાળાના મિત્રો'], ['things that are round', 'गोल चीज़ें', 'ગોળ વસ્તુઓ'], ['cities in Gujarat', 'गुजरात के शहर', 'ગુજરાતનાં શહેરો'], ['spices in your house', 'घर के मसाले', 'ઘરના મસાલા'], ['things that make a sound', 'आवाज़ करने वाली चीज़ें', 'અવાજ કરતી વસ્તુઓ'], ['games played outdoors', 'बाहर खेले जाने वाले खेल', 'બહાર રમાતી રમતો'], ['flowers with a scent', 'खुशबू वाले फूल', 'સુગંધવાળાં ફૂલ']];
    var GOODS = [['tomatoes', 'टमाटर', 'ટામેટાં'], ['bananas', 'केले', 'કેળાં'], ['flowers', 'फूल', 'ફૂલ'], ['milk', 'दूध', 'દૂધ'], ['potatoes', 'आलू', 'બટાકા'], ['lemons', 'नींबू', 'લીંબુ']];
    var level = get('el-level', {}), queue = {}, timer = 0, now = GAMES[location.hash.slice(1)] ? location.hash.slice(1) : 'word';
    function lv(k, lo, hi) { return Math.max(lo, Math.min(hi, level[k] || lo)); }
    function move(k, ok, lo, hi) { level[k] = Math.max(lo, Math.min(hi, lv(k, lo, hi) + (ok ? 1 : -1))); put('el-level', level); }
    function deal(k, list) { if (!queue[k] || !queue[k].length) queue[k] = mix(list); return queue[k].pop(); }
    function start(k) {
      now = k; clearTimeout(timer); G.textContent = '';
      G.appendChild(el('div', { 'class': 'xp-gtabs', role: 'group' }, Object.keys(GAMES).map(function (g) { var b = button(t(GAMES[g]), function () { start(g); G.querySelector('.xp-gbox').scrollIntoView({ block: 'center' }); }, ''); b.setAttribute('aria-pressed', String(g === k)); return b; })));
      var say = el('p', { 'class': 'say', role: 'status' }), area = el('div'), foot = el('div', { 'class': 'xp-acts' });
      G.appendChild(el('div', { 'class': 'xp-gbox' }, [say, area, foot]));
      PLAY[k](say, area, foot, function (label) { foot.textContent = ''; foot.appendChild(button(t(label || AGAIN), function () { start(k); }, 'xp-btn', 'fa-solid fa-rotate-right')); });
    }
    var MORE = ['Next one', 'अगला', 'પછીનું'];
    var PLAY = {
      word: function (say, area, foot, again) {
        var q = deal('word', ODD); say.textContent = t(['One of these does not belong. Which one?', 'इनमें से एक अलग है। कौन-सा?', 'આમાંથી એક અલગ છે. કયું?']);
        choose(area, mix(q[0]).map(function (w) { return [w, t(w)]; }), q[0][3], function (ok) { say.textContent = (ok ? t(WELL) + ' ' : t(q[0][3]) + '. ') + t(q[1]); again(MORE); });
      },
      five: function (say, area, foot, again) {
        var q = deal('five', FIVE), n = 0, tally = el('p', { 'class': 'el-tally', 'aria-hidden': 'true' }, '○○○○○');
        say.textContent = t(['Say aloud five ' + q[0] + '.', 'ज़ोर से पाँच नाम बोलिए: ' + q[1] + '।', 'મોટેથી પાંચ નામ બોલો: ' + q[2] + '.']); area.appendChild(tally);
        foot.appendChild(button(t(['I said one', 'एक बोल दिया', 'એક બોલ્યા']), function () { n++; tally.textContent = '●●●●●'.slice(0, n) + '○○○○○'.slice(n); if (n === 5) { say.textContent = t(['Well done, that is five! Can you think of one more?', 'बहुत बढ़िया, पाँच हो गए! एक और याद आता है?', 'બહુ સરસ, પાંચ થઈ ગયાં! હજી એક યાદ આવે છે?']); again(MORE); } }, 'xp-btn', 'fa-solid fa-check'));
        foot.appendChild(button(t(['Another one', 'दूसरा दीजिए', 'બીજું આપો']), function () { start('five'); }, 'xp-btn xp-ghost'));
      },
      shop: function (say, area, foot, again) {
        var L = lv('shop', 1, 4), st = L < 3 ? 10 : 5, a = st * (1 + rnd(L < 2 ? 4 : 9)), b = L < 2 ? 0 : st * (1 + rnd(9)), sum = a + b, note = sum < 50 ? 50 : sum < 100 ? 100 : 200, g = mix(GOODS), ans = note - sum;
        function price(l) { return g[0][l] + ' ₹' + a + (b ? ', ' + g[1][l] + ' ₹' + b : ''); }
        say.textContent = t(['At the bazaar: ' + price(0) + '. You give ₹' + note + '. How much comes back?', 'बाज़ार में: ' + price(1) + '। आपने ₹' + note + ' दिए। कितने वापस मिलेंगे?', 'બજારમાં: ' + price(2) + '. તમે ₹' + note + ' આપ્યા. કેટલા પાછા મળશે?']);
        var o = [ans]; [ans + 10, ans - 10, ans + st * 2 + 10, ans + 20, ans + 30].forEach(function (v) { if (v > 0 && v < note && o.indexOf(v) < 0 && o.length < 4) o.push(v); }); for (var v = st; o.length < 4; v += st) if (o.indexOf(v) < 0) o.push(v);
        choose(area, mix(o).map(function (v) { return [v, '₹' + v]; }), ans, function (ok) { say.textContent = (ok ? t(WELL) + ' ' : '') + '₹' + note + ' − ₹' + sum + ' = ₹' + ans; move('shop', ok, 1, 4); again(MORE); });
      },
      next: function (say, area, foot, again) {
        var L = lv('next', 1, 4), step = [[1, 2, 10], [5, 3, 2], [4, 6, 11], [7, 8, 9]][L - 1][rnd(3)], down = L > 1 && rnd(2), s = down ? step * 6 + rnd(20) : 1 + rnd(20), q = [], i, gap = 1 + rnd(4);
        for (i = 0; i < 5; i++) q.push(down ? s - i * step : s + i * step); var ans = q[gap];
        say.textContent = t(['Which number is missing?', 'कौन-सी संख्या छूटी है?', 'કઈ સંખ્યા ખૂટે છે?']); var row = el('p', { 'class': 'xp-num', style: 'font-size:clamp(28px,8vw,52px);font-weight:700;letter-spacing:0' }, q.map(function (v, k) { return k === gap ? '?' : v; }).join(', ')); area.appendChild(row);
        var o = [ans]; [ans + 1, ans - 1, ans + step, ans - step, ans + 2].forEach(function (v) { if (v >= 0 && o.indexOf(v) < 0 && q.indexOf(v) < 0 && o.length < 4) o.push(v); }); for (i = 3; o.length < 4; i++) if (o.indexOf(ans + i) < 0 && q.indexOf(ans + i) < 0) o.push(ans + i);
        choose(area, mix(o).map(function (v) { return [v, String(v)]; }), ans, function (ok) { row.textContent = q.join(', '); say.textContent = (ok ? t(WELL) + ' ' : '') + t(down ? ['Take away ' + step + ' each time.', 'हर बार ' + step + ' घटाएँ।', 'દર વખતે ' + step + ' બાદ કરો.'] : ['Add ' + step + ' each time.', 'हर बार ' + step + ' जोड़ें।', 'દર વખતે ' + step + ' ઉમેરો.']); move('next', ok, 1, 4); again(MORE); });
      },
      clock: function (say, area, foot, again) {
        var L = lv('clock', 1, 3), h = 1 + rnd(12), m = [[0, 30], [0, 15, 30, 45], [5, 10, 20, 25, 35, 40, 50, 55]][L - 1]; m = m[rnd(m.length)];
        function hm(a, b) { return a + ':' + (b < 10 ? '0' : '') + b; }
        var s = '<svg viewBox="0 0 200 200" class="el-clock" role="img"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#1C4A33" stroke-width="8"/>', i, a;
        for (i = 1; i <= 12; i++) { a = i * Math.PI / 6; s += '<text x="' + (100 + 72 * Math.sin(a)) + '" y="' + (107 - 72 * Math.cos(a)) + '" text-anchor="middle" font-size="20" font-weight="700" fill="#16291E">' + i + '</text>'; }
        function hand(deg, len, w, c) { var r = deg * Math.PI / 180; return '<path d="M100 100L' + (100 + len * Math.sin(r)) + ' ' + (100 - len * Math.cos(r)) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
        s += hand(h * 30 + m / 2, 40, 9, '#16291E') + hand(m * 6, 60, 5, '#A83A1E') + '<circle cx="100" cy="100" r="7" fill="#16291E"/></svg>'; var face = svg(s); face.setAttribute('aria-label', t(['A clock face', 'घड़ी', 'ઘડિયાળ'])); area.appendChild(face);
        say.textContent = t(['What time does the clock show?', 'घड़ी में कितने बजे हैं?', 'ઘડિયાળમાં કેટલા વાગ્યા છે?']);
        var right = hm(h, m), o = [right]; [hm(h % 12 + 1, m), hm((h + 10) % 12 + 1, m), hm(m ? m / 5 : 12, h * 5 % 60), hm(h, (m + 30) % 60), hm(h % 12 + 1, (m + 15) % 60)].forEach(function (v) { if (o.indexOf(v) < 0 && o.length < 4) o.push(v); });
        choose(area, mix(o).map(function (v) { return [v, v]; }), right, function (ok) { say.textContent = (ok ? t(WELL) + ' ' : '') + right; move('clock', ok, 1, 3); again(MORE); });
      },
      sudoku: function (say, area, foot, again) {
        var P = ['🌻', '🥭', '🔔', '🐘'], base = [0, 1, 2, 3, 2, 3, 0, 1, 1, 0, 3, 2, 3, 2, 1, 0], map = mix([0, 1, 2, 3]), r = mix([0, 1]).concat(mix([2, 3])), c = mix([0, 1]).concat(mix([2, 3])), sol = [], i, sel = -1, L = lv('sudoku', 5, 9);
        for (i = 0; i < 16; i++) sol.push(map[base[r[i >> 2] * 4 + c[i % 4]]]);
        var cur = sol.slice(), hole = mix([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]).slice(0, L); hole.forEach(function (k) { cur[k] = -1; });
        say.textContent = t(['Fill the empty squares. Each picture comes once in every row, every column and every block of four.', 'खाली खाने भरें। हर चित्र हर पंक्ति, हर खड़ी कतार और चार के हर खंड में एक बार आता है।', 'ખાલી ખાનાં ભરો. દરેક ચિત્ર દરેક આડી હરોળ, ઊભી હરોળ અને ચારના દરેક ખંડમાં એક વાર આવે છે.']);
        var grid = el('div', { 'class': 'el-sudo' }), row = el('div', { 'class': 'el-pickrow' }); area.appendChild(grid); area.appendChild(row);
        function clash(k) { var v = cur[k], j; if (v < 0) return false; for (j = 0; j < 16; j++) if (j !== k && cur[j] === v && ((j >> 2) === (k >> 2) || j % 4 === k % 4 || ((j >> 3) === (k >> 3) && (j % 4 >> 1) === (k % 4 >> 1)))) return true; return false; }
        for (i = 0; i < 16; i++) (function (k) { grid.appendChild(button('', function () { if (hole.indexOf(k) < 0) return; sel = k; draw(); }, '')); })(i);
        P.forEach(function (p, v) { row.appendChild(button(p, function () { if (sel < 0) return; cur[sel] = v; draw(); if (cur.indexOf(-1) < 0 && !cur.some(function (x, k) { return clash(k); })) { sel = -1; draw(); hole = []; row.remove(); say.textContent = t(WELL); move('sudoku', true, 5, 9); again(); } }, '')); });
        function draw() { all('button', grid).forEach(function (b, k) { b.textContent = cur[k] < 0 ? '' : P[cur[k]]; b.className = hole.indexOf(k) < 0 ? 'fix' : (k === sel ? 'sel' : '') + (clash(k) ? ' bad' : ''); b.setAttribute('aria-label', t(['Row ', 'पंक्ति ', 'હરોળ ']) + ((k >> 2) + 1) + ', ' + (k % 4 + 1) + ': ' + (cur[k] < 0 ? t(['empty', 'खाली', 'ખાલી']) : P[cur[k]])); }); }
        sel = Math.min.apply(null, hole); draw(); foot.appendChild(button(t(['Give me a hint', 'संकेत दें', 'સંકેત આપો']), function () { if (sel < 0) return; cur[sel] = sol[sel]; var bad = hole.filter(function (k) { return cur[k] !== sol[k]; }); if (bad.length) { sel = bad[0]; draw(); } else { draw(); hole = []; row.remove(); say.textContent = t(WELL); again(); } }, 'xp-btn xp-ghost'));
      },
      lamps: function (say, area, foot, again) {
        var n = lv('lamps', 3, 7), seq = [], at = 0, i, busy = true, w = el('div', { 'class': 'el-lamps' }); while (seq.length < n) { i = rnd(4); if (i !== seq[seq.length - 1]) seq.push(i); }
        for (i = 0; i < 4; i++) (function (k) { var b = el('button', { type: 'button', 'aria-label': t(['Lamp ', 'दीया ', 'દીવો ']) + (k + 1), on: { click: function () {
          if (busy) return; glow(k, 350); if (seq[at] === k) { at++; if (at === n) { busy = true; say.textContent = t(WELL); move('lamps', true, 3, 7); again(); } } else { busy = true; say.textContent = t(['Not that one. Let us try a new one.', 'यह नहीं था। चलिए, एक नया करते हैं।', 'આ નહોતો. ચાલો, એક નવો કરીએ.']); move('lamps', false, 3, 7); again(); } } } });
          b.appendChild(svg('<svg viewBox="0 0 100 100" aria-hidden="true"><path class="fl" d="M50 8q22 26 0 46q-22 -20 0 -46Z" fill="#FFF4C9" stroke="#C24A2B" stroke-width="4"/><path d="M14 58h72q-6 32 -36 32T14 58Z" fill="#C24A2B" stroke="#fff" stroke-width="3"/></svg>')); w.appendChild(b); })(i);
        area.appendChild(w); function glow(k, ms) { var b = w.children[k]; b.className = 'lit'; setTimeout(function () { b.className = ''; }, ms); }
        say.textContent = t(['Watch the lamps light up. Then touch them in the same order.', 'दीये जलते हुए देखें। फिर उसी क्रम में छुएँ।', 'દીવા પ્રગટતા જુઓ. પછી એ જ ક્રમમાં અડો.']);
        function show(k) { if (now !== 'lamps' || !w.isConnected) return; if (k === n) { busy = false; say.textContent = t(['Your turn. Touch ' + n + ' lamps in the same order.', 'अब आपकी बारी। उसी क्रम में ' + n + ' दीये छुएँ।', 'હવે તમારો વારો. એ જ ક્રમમાં ' + n + ' દીવા અડો.']); return; } glow(seq[k], 900); timer = setTimeout(function () { show(k + 1); }, 1400); }
        foot.appendChild(button(t(['I am ready', 'मैं तैयार हूँ', 'હું તૈયાર છું']), function () { foot.textContent = ''; show(0); }));
      },
      odd: function (say, area, foot, again) {
        var fl = function (p, c, leaf) { var s = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 54V96" stroke="#1C4A33" stroke-width="6"/><path d="M50 82Q' + (leaf ? '78 78 76 60' : '22 78 24 60') + 'Q' + (leaf ? '56 62' : '44 62') + ' 50 82Z" fill="#4E8A53"/>', i; for (i = 0; i < p; i++) s += '<ellipse cx="50" cy="20" rx="10" ry="17" fill="' + c + '" transform="rotate(' + 360 / p * i + ' 50 38)"/>'; return s + '<circle cx="50" cy="38" r="10" fill="#6B3A12"/></svg>'; };
        var L = lv('odd', 1, 3), a = L === 1 ? [5, '#F2B233', 0] : L === 2 ? [8, '#C2255C', 0] : [6, '#3B6FB6', 0], b = L === 1 ? [5, '#C24A2B', 0] : L === 2 ? [5, '#C2255C', 0] : [6, '#3B6FB6', 1], n = 16, k = rnd(n), w = el('div', { 'class': 'el-odd' }), i;
        say.textContent = t(['One flower is different. Touch it.', 'एक फूल अलग है। उसे छुएँ।', 'એક ફૂલ અલગ છે. તેને અડો.']);
        for (i = 0; i < n; i++) (function (j) { var x = el('button', { type: 'button', 'aria-label': t(['Flower ', 'फूल ', 'ફૂલ ']) + (j + 1), on: { click: function () { if (j !== k) { x.style.opacity = 0.45; say.textContent = t(['Look once more. Is it the colour, the petals or the leaf?', 'एक बार फिर देखें। रंग, पंखुड़ी या पत्ता?', 'ફરી એક વાર જુઓ. રંગ, પાંખડી કે પાન?']); return; } x.className = 'ok'; all('button', w).forEach(function (z) { z.disabled = true; }); say.textContent = t(WELL); level.odd = L % 3 + 1; put('el-level', level); again(MORE); } } }); x.appendChild(svg(fl.apply(null, j === k ? b : a))); w.appendChild(x); })(i);
        area.appendChild(w);
      }
    };
    window.addEventListener('hashchange', function () { var k = location.hash.slice(1); if (GAMES[k]) { start(k); G.scrollIntoView(); } });
    X.onLang.push(function () { start(now); }); start(now);
    if (location.hash.slice(1) === now) setTimeout(function () { G.querySelector('.xp-gbox').scrollIntoView({ block: 'center' }); }, 300);
  })();

  /* ---------- conversation cards ---------- */
  (function () {
    var H = document.getElementById('talk'); if (!H) return;
    var grp = -1, i = (DAY * 7 + 7) % CARDS.length, past = [];
    function pool() { return CARDS.map(function (c, k) { return k; }).filter(function (k) { return grp < 0 || CARDS[k][0] === D.talk[grp][0]; }); }
    function draw() {
      H.textContent = '';
      H.appendChild(el('div', { 'class': 'el-chips', role: 'group' }, [-1].concat(D.talk.map(function (g, k) { return k; })).map(function (k) { var b = button(k < 0 ? t(['All cards', 'सब कार्ड', 'બધાં કાર્ડ']) : t(D.talk[k][0]), function () { grp = k; var p = pool(); if (p.indexOf(i) < 0) i = p[rnd(p.length)]; draw(); }, ''); b.setAttribute('aria-pressed', String(k === grp)); return b; })));
      var c = CARDS[i]; H.appendChild(el('div', { 'class': 'el-talk' }, [el('p', { 'class': 'g' }, t(c[0])), el('p', { 'class': 'q', 'aria-live': 'polite' }, t(c[1])), el('div', { 'class': 'xp-acts' }, [
        button(t(['Another card', 'दूसरा कार्ड', 'બીજું કાર્ડ']), function () { past.push(i); var p = pool().filter(function (k) { return past.indexOf(k) < 0; }); if (!p.length) { past = [i]; p = pool().filter(function (k) { return k !== i; }); } i = p[rnd(p.length)]; draw(); }, 'xp-btn', 'fa-solid fa-shuffle'),
        button(t(['Send on WhatsApp', 'WhatsApp पर भेजें', 'WhatsApp પર મોકલો']), function () { X.wa(t(c[1]) + '\n\nhttps://www.sadbhaavclinic.com/remember-when-conversation-cards.html?lang=' + X.lang()); }, 'xp-btn xp-ghost', 'fa-brands fa-whatsapp')])]));
    }
    X.onLang.push(draw); draw();
  })();
})();
