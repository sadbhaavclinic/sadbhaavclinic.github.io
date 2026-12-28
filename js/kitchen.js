/* Healthy Indian Kitchen: language switch, make-your-thali, recipe filter, ticks kept on this device, print. */
(function () {
  var root = document.documentElement, page = document.querySelector('.hk'); if (!page) return;
  var LANGS = ['en', 'hi', 'gu'];
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function cur() { var l = root.getAttribute('data-sl'); return LANGS.indexOf(l) < 0 ? 'en' : l; }
  function tx(a) { return a[LANGS.indexOf(cur())]; }
  function each(s, f, r) { Array.prototype.forEach.call((r || page).querySelectorAll(s), f); }
  function lang(l, save) {
    if (l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', l);
    root.lang = l; if (save) put('sg-lang', l);
    each('.hk-lang button', function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    if (draw) draw();
  }
  var draw = null, box = document.getElementById('hk-thali');

  /* ---- make your thali ---- */
  if (box) {
    var G = [
      ['v', ['Vegetables', 'सब्ज़ियाँ', 'શાક'], [
        ['palak', '#2E6B2F', ['Palak or methi', 'पालक या मेथी', 'પાલક કે મેથી']], ['bhindi', '#6E9A35', ['Bhindi', 'भिंडी', 'ભીંડા']], ['dudhi', '#A9C75A', ['Dudhi (bottle gourd)', 'लौकी', 'દૂધી']],
        ['karela', '#4F7D2A', ['Karela', 'करेला', 'કારેલાં']], ['ringan', '#5B2560', ['Ringan (brinjal)', 'बैंगन', 'રીંગણ']], ['salad', '#D9541E', ['Kachumber salad', 'कचूमर सलाद', 'કચુંબર']]]],
      ['p', ['Dal, beans and dairy', 'दाल, दलहन और दूध की चीज़ें', 'દાળ, કઠોળ અને દૂધની વસ્તુ'], [
        ['dal', '#E9A21B', ['Tuver dal', 'अरहर दाल', 'તુવેર દાળ']], ['mag', '#7E962F', ['Mag', 'मूँग', 'મગ']], ['chana', '#8A4B1E', ['Chana or chhole', 'चना या छोले', 'ચણા કે છોલે']],
        ['curd', '#FBFAF4', ['Plain curd', 'सादा दही', 'સાદું દહીં']], ['paneer', '#F3E3B8', ['Paneer', 'पनीर', 'પનીર']]]],
      ['g', ['Roti, rice and other starch', 'रोटी, चावल और दूसरे स्टार्च', 'રોટલી, ભાત અને બીજા સ્ટાર્ચ'], [
        ['rotli', '#E8C78F', ['Whole wheat rotli', 'गेहूँ की रोटी', 'ઘઉંની રોટલી']], ['bajra', '#A99B86', ['Bajra rotlo', 'बाजरे की रोटी', 'બાજરાનો રોટલો']], ['rice', '#FFFFFF', ['Rice', 'चावल', 'ભાત']],
        ['khichdi', '#EFC957', ['Khichdi', 'खिचड़ी', 'ખીચડી']], ['potato', '#E6B94A', ['Potato shaak', 'आलू की सब्ज़ी', 'બટાકાનું શાક']], ['puri', '#D99A3A', ['Puri', 'पूरी', 'પૂરી']]]],
      ['x', ['On the side', 'साथ में', 'સાથે'], [
        ['athanu', '#A3301A', ['Pickle', 'अचार', 'અથાણું']], ['papad', '#EBCB8B', ['Papad', 'पापड़', 'પાપડ']], ['farsan', '#E3A32A', ['Farsan', 'फरसाण / नमकीन', 'ફરસાણ']], ['sweet', '#F2D7A0', ['Sweet', 'मिठाई', 'મીઠાઈ']], ['fruit', '#E2702A', ['Whole fruit', 'साबुत फल', 'આખું ફળ']]]]
    ];
    var SAY = {
      start: ['Choose what is on your plate today.', 'चुनिए, आज आपकी थाली में क्या है।', 'પસંદ કરો, આજે તમારી થાળીમાં શું છે.'],
      v0: ['No vegetables yet. They should fill about half the plate.', 'अभी सब्ज़ी नहीं है। लगभग आधी थाली सब्ज़ियों की हो।', 'હજી શાક નથી. લગભગ અડધી થાળી શાકની હોય.'],
      v1: ['One vegetable so far. Add a second, or a big kachumber.', 'अभी एक सब्ज़ी है। एक और जोड़िए, या भरपूर कचूमर।', 'હજી એક શાક છે. બીજું ઉમેરો, અથવા ઘણું કચુંબર.'],
      vk: ['Good: vegetables can fill half the plate.', 'अच्छा: सब्ज़ियाँ आधी थाली भर सकती हैं।', 'સરસ: શાક અડધી થાળી ભરી શકે છે.'],
      p0: ['Add dal, beans, curd or paneer, about a quarter of the plate.', 'दाल, दलहन, दही या पनीर जोड़िए, लगभग चौथाई थाली।', 'દાળ, કઠોળ, દહીં કે પનીર ઉમેરો, લગભગ પા થાળી.'],
      pk: ['Good: you have protein from dal, beans or dairy.', 'अच्छा: दाल, दलहन या दूध की चीज़ों से प्रोटीन है।', 'સરસ: દાળ, કઠોળ કે દૂધની વસ્તુમાંથી પ્રોટીન છે.'],
      g0: ['No roti or rice. That can suit some people, but if you take insulin or tablets that can lower sugar too far, do not skip it without asking your doctor.', 'रोटी या चावल नहीं है। कुछ लोगों के लिए ठीक है, पर इंसुलिन या शुगर बहुत घटा सकने वाली गोली लेते हैं, तो डॉक्टर से पूछे बिना न छोड़ें।', 'રોટલી કે ભાત નથી. કેટલાક લોકોને ચાલે, પણ ઇન્સ્યુલિન કે સુગર બહુ ઘટાડી શકે એવી ગોળી લેતા હો, તો ડૉક્ટરને પૂછ્યા વગર ન છોડો.'],
      gk: ['Good: one starch, about a quarter of the plate.', 'अच्छा: एक ही स्टार्च, लगभग चौथाई थाली।', 'સરસ: એક જ સ્ટાર્ચ, લગભગ પા થાળી.'],
      g2: ['These share the same quarter: {}. Take less of each, or choose one.', 'ये एक ही चौथाई में आते हैं: {}। हर एक कम लें, या एक चुनें।', 'આ બધાં એક જ પા ભાગમાં ગણાય: {}. દરેક ઓછું લો, અથવા એક પસંદ કરો.'],
      fry: ['Puri and farsan are fried. Keep them for some days, not every day.', 'पूरी और फरसाण तले हुए हैं। कभी-कभी लें, रोज़ नहीं।', 'પૂરી અને ફરસાણ તળેલાં છે. ક્યારેક લો, રોજ નહીં.'],
      salt: ['Pickle, papad and farsan carry a lot of salt. Choose one, and take a little.', 'अचार, पापड़ और फरसाण में बहुत नमक होता है। एक चुनें, और थोड़ा लें।', 'અથાણું, પાપડ અને ફરસાણમાં ઘણું મીઠું હોય છે. એક પસંદ કરો, અને થોડું લો.'],
      sweet: ['A sweet adds sugar. With diabetes, take a small piece only now and then, and less roti or rice at that meal.', 'मिठाई से चीनी बढ़ती है। डायबिटीज़ हो तो कभी-कभी छोटा टुकड़ा लें, और उस भोजन में रोटी-चावल कम करें।', 'મીઠાઈથી ખાંડ વધે છે. ડાયાબિટીસ હોય તો ક્યારેક નાનો ટુકડો લો, અને તે ભોજનમાં રોટલી-ભાત ઓછાં કરો.'],
      all: ['This is a well-balanced thali.', 'यह अच्छी संतुलित थाली है।', 'આ સારી સંતુલિત થાળી છે.'], clear: ['Start again', 'फिर से शुरू करें', 'ફરીથી શરૂ કરો'],
      pic: ['Your thali', 'आपकी थाली', 'તમારી થાળી']
    };
    var on = {}, NS = 'http://www.w3.org/2000/svg';
    var plate = document.createElement('div'), pick = document.createElement('div'); plate.className = 'hk-plate'; box.appendChild(plate); box.appendChild(pick);
    var chosen = function (i) { return G[i][2].filter(function (f) { return on[f[0]]; }); };
    var circ = function (s, x, y, r, f, st) { var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r); c.setAttribute('fill', f); if (st) { c.setAttribute('stroke', st); c.setAttribute('stroke-width', 5); } s.appendChild(c); };
    /* a little texture, the same every time */
    var tex = { palak: '#5E9A3C', bhindi: '#DDE6A8', dudhi: '#E4EDBE', karela: '#8DB35A', ringan: '#8A4A8F', salad: '#8CB84A', dal: '#F7C95A', mag: '#B9CC6E', chana: '#C98244', curd: '#E6E3D6', paneer: '#FFF7E0', rotli: '#A8692F', bajra: '#6F6454', rice: '#DFE3E0', khichdi: '#FFF0B8', potato: '#F7DE96', puri: '#F0C070' };
    var grain = function (s, p, k) { for (var i = 1; i < 26; i++) { var a = i * 2.4, d = p[2] * 0.76 * Math.sqrt(i / 26); circ(s, p[0] + d * Math.cos(a), p[1] + d * Math.sin(a), p[2] * (0.045 + (i * 7 % 5) * 0.012), tex[k]); } };
    /* vegetables on the left half, dal top right, starch bottom right, extras on the rim */
    var spots = [
      [[], [[115, 200, 74]], [[122, 122, 58], [112, 270, 60]], [[136, 104, 50], [74, 206, 48], [136, 306, 50]], [[142, 96, 44], [70, 158, 42], [70, 254, 42], [142, 312, 42]]],
      [[], [[266, 126, 56]], [[232, 92, 42], [310, 146, 42]], [[224, 78, 34], [286, 116, 34], [330, 174, 30]]],
      [[], [[262, 268, 62]], [[232, 310, 46], [308, 250, 46]], [[222, 326, 36], [274, 270, 34], [330, 238, 32]]]
    ];
    draw = function () {
      var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 400 400'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', tx(SAY.pic));
      circ(s, 200, 200, 192, '#C6CFD3'); circ(s, 200, 200, 187, '#EEF2F3'); circ(s, 200, 200, 166, '#E3E8EA');
      ['M200 34V366', 'M200 200H366'].forEach(function (d) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('stroke', '#B4BFC4'); p.setAttribute('stroke-width', 2); p.setAttribute('stroke-dasharray', '3 7'); s.appendChild(p); });
      [0, 1, 2].forEach(function (i) {
        var c = chosen(i), sp = spots[i][Math.min(c.length, spots[i].length - 1)];
        c.slice(0, sp.length).forEach(function (f, n) { var p = sp[n]; circ(s, p[0] + 2, p[1] + 4, p[2], '#A9B4B9'); circ(s, p[0], p[1], p[2], f[1], i === 2 ? '#C79B5C' : '#F8FAFA'); grain(s, p, f[0]); });
      });
      chosen(3).forEach(function (f, n) { circ(s, 200, 118 + n * 42, 17, f[1], '#fff'); });
      var say = [], v = chosen(0).length, p = chosen(1).length, g = chosen(2), x = chosen(3), any = v + p + g.length + x.length;
      if (!any) say.push(['start', 1]); else {
        say.push(v > 1 ? ['vk', 1] : [v ? 'v1' : 'v0', 0]); say.push(p ? ['pk', 1] : ['p0', 0]);
        if (g.length > 1) say.push(['g2', 0]); else say.push(g.length ? ['gk', 1] : ['g0', 0]);
        if (on.puri || on.farsan) say.push(['fry', 0]); if (on.athanu || on.papad || on.farsan) say.push(['salt', 0]); if (on.sweet) say.push(['sweet', 0]);
        if (say.every(function (a) { return a[1]; })) say.unshift(['all', 1]);
      }
      plate.textContent = ''; plate.appendChild(s); var ul = document.createElement('ul'); ul.className = 'hk-say'; ul.setAttribute('aria-live', 'polite');
      say.forEach(function (a) { var li = document.createElement('li'); if (a[1]) li.className = 'ok'; li.textContent = tx(SAY[a[0]]).replace('{}', g.map(function (f) { return tx(f[2]); }).join(', ')); ul.appendChild(li); });
      plate.appendChild(ul);
      each('button[data-k]', function (b) { b.setAttribute('aria-pressed', String(!!on[b.dataset.k])); }, pick);
      each('[data-t3]', function (b) { b.textContent = tx(JSON.parse(b.dataset.t3)); }, pick);
    };
    G.forEach(function (g) {
      var fs = document.createElement('fieldset'), lg = document.createElement('legend'), d = document.createElement('div'); lg.dataset.t3 = JSON.stringify(g[1]); d.className = 'hk-ch'; fs.appendChild(lg); fs.appendChild(d);
      g[2].forEach(function (f) { var b = document.createElement('button'); b.type = 'button'; b.dataset.k = f[0]; b.dataset.t3 = JSON.stringify(f[2]); b.onclick = function () { on[f[0]] = !on[f[0]]; draw(); }; d.appendChild(b); });
      pick.appendChild(fs);
    });
    var cl = document.createElement('button'); cl.type = 'button'; cl.className = 'hk-btn'; cl.dataset.t3 = JSON.stringify(SAY.clear); cl.onclick = function () { on = {}; draw(); }; pick.appendChild(cl);
    ['palak', 'dal', 'rotli', 'rice'].forEach(function (k) { on[k] = true; });
  }

  each('.hk-lang button', function (b) { b.onclick = function () { lang(b.dataset.l, true); }; });
  lang(cur(), false);

  each('.hk-fl button', function (b) {
    b.onclick = function () { each('.hk-fl button', function (x) { x.setAttribute('aria-pressed', String(x === b)); }); each('.hk-r', function (r) { r.hidden = !!b.dataset.f && r.dataset.t.split(' ').indexOf(b.dataset.f) < 0; }); };
  });
  var key = 'hk-c-' + page.dataset.slug, ticks = {}; try { ticks = JSON.parse(get(key) || '{}') || {}; } catch (e) {}
  each('.hk-c input', function (i) { i.checked = !!ticks[i.dataset.c]; i.onchange = function () { if (i.checked) ticks[i.dataset.c] = 1; else delete ticks[i.dataset.c]; put(key, JSON.stringify(ticks)); }; });
  each('[data-print]', function (b) { b.onclick = function () { window.print(); }; });
})();
