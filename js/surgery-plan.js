/* My Surgery Plan: enter the date of cataract surgery and the drop calendar and check-ups fill in.
   The schedule below is Dr Dhaval Patel's own discharge sheet (December 2026). To change it, edit STAGES and VISITS only.
   Day 0 is the day of surgery. n = drops a day; 'last' = till the bottle lasts; 0 = none. */
(function () {
  var app = document.getElementById('surgeryPlan'); if (!app) return;
  var STAGES = [
    { from: 0, to: 6, a: 2, t: 1, s: 6, r: 'head' },
    { from: 7, to: 13, a: 2, t: 0, s: 4, r: 'wash' },
    { from: 14, to: 20, a: 'last', t: 0, s: 3, r: 'wash' },
    { from: 21, to: 27, a: 0, t: 0, s: 2, r: 'wash' },
    { from: 28, to: 35, a: 0, t: 0, s: 1, r: '' }
  ];
  var VISITS = [[1, 2], [7, 10], [35, 40]];
  var LAST = 40, KEY = 'sadbhaav-surgery-plan-v1', TEL = '917016912180';
  /* example clock times for each number of drops a day; the night-only drop is at 21:15 */
  var TIMES = { 1: ['08:00'], 2: ['08:00', '20:00'], 3: ['08:00', '14:00', '20:00'], 4: ['08:00', '12:00', '16:00', '20:00'], 6: ['08:00', '10:30', '13:00', '15:30', '18:00', '20:30'] };

  var TXT = {
    en: {
      loc: 'en', wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], mo: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ms: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      a: 'Moxifloxacin + Bromfenac', t: 'Tro Plus', s: 'Gate Pred / Moxi Dexa', aw: 'prevents infection, reduces swelling', tw: 'widens the pupil', sw: 'steroid, reduces inflammation. You will have one of the two',
      R: 'Right eye', L: 'Left eye', to: 'to', x: function (n) { return n === 1 ? 'Once a day' : n + ' times a day'; }, night: 'Once, at night', last: 'Till the bottle lasts', stop: 'Stop', none: '–',
      head: 'No head bath. Bathe below the neck; keep water out of the eye', wash: 'No eye wash. Do not splash water in the eye', day: function (n) { return n === 0 ? 'Day of surgery' : 'Day ' + n + ' after surgery'; },
      v: ['First check-up', 'Second check-up', 'Final check-up'], vl: ['after 24 to 48 hours', 'after 7 to 10 days', 'after 35 to 40 days'],
      hD: 'Dates', hR: 'Remember', today: 'Today', todayBtn: 'Go to today', visitToday: 'Check-up due in these days', nodrops: 'No drops on this day of the plan.', done: 'The plan is complete. Keep your final check-up if you have not had it, and use only the drops Dr Patel has told you to continue.',
      before: function (n) { return n === 1 ? 'Surgery is tomorrow. The drop times begin on the day of surgery.' : 'Surgery is in ' + n + ' days. The drop times begin on the day of surgery.'; }, lastTick: 'only if the bottle still has drops',
      drops: function (n) { return n + (n === 1 ? ' drop' : ' drops'); }, visit: 'Check-up', surgery: 'Surgery', gap: 'Wait 5 minutes between two different drops.', first: 'On the day of surgery, start when the clinic tells you.', sun: 'The clinic is closed on Sunday, so choose another day in the range, or ask us.',
      icsA: 'eye drops', share: 'My eye drop plan after cataract surgery', call: 'Severe redness, pain, swelling, falling vision or any emergency: call Dr Dhaval Patel on +91 70169 12180.', open: 'Open the plan', bad: 'Please choose the date of surgery.', far: 'Please check the date: it is more than a year away.', copied: 'Link copied.', ticked: 'done', prev: 'Previous day', next: 'Next day', clear: 'Plan removed from this phone.', saved: 'Calendar file saved. Open it to add the check-ups' , sheet: 'If your discharge paper is different, follow the paper.'
    },
    gu: {
      loc: 'gu', wd: ['રવિ', 'સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ'], mo: ['જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટેમ્બર', 'ઑક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર'], ms: ['જાન્યુ', 'ફેબ્રુ', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટે', 'ઑક્ટો', 'નવે', 'ડિસે'],
      a: 'Moxifloxacin + Bromfenac', t: 'Tro Plus', s: 'Gate Pred / Moxi Dexa', aw: 'ચેપ અટકાવે, સોજો ઘટાડે', tw: 'કીકી મોટી રાખે', sw: 'સ્ટીરોઇડ, સોજો ઘટાડે. બેમાંથી એક જ ટીપું હશે',
      R: 'જમણી આંખ', L: 'ડાબી આંખ', to: 'થી', x: function (n) { return 'દિવસમાં ' + n + ' વાર'; }, night: 'રાત્રે એક વાર', last: 'બોટલ પૂરી થાય ત્યાં સુધી', stop: 'બંધ', none: '–',
      head: 'માથેથી સ્નાન ન કરો. ગળાથી નીચે નાહવું; આંખમાં પાણી ન જવા દો', wash: 'આંખ ન ધોવી. આંખમાં પાણી ન છાંટો', day: function (n) { return n === 0 ? 'ઓપરેશનનો દિવસ' : 'ઓપરેશન પછીનો દિવસ ' + n; },
      v: ['પહેલી તપાસ', 'બીજી તપાસ', 'છેલ્લી તપાસ'], vl: ['24 થી 48 કલાક પછી', '7 થી 10 દિવસ પછી', '35 થી 40 દિવસ પછી'],
      hD: 'તારીખ', hR: 'યાદ રાખો', today: 'આજે', todayBtn: 'આજનો દિવસ', visitToday: 'આ દિવસોમાં તપાસ બાકી છે', nodrops: 'પ્લાનના આ દિવસે કોઈ ટીપાં નથી.', done: 'પ્લાન પૂરો થયો. છેલ્લી તપાસ બાકી હોય તો કરાવો, અને ડૉ. પટેલે ચાલુ રાખવા કહ્યાં હોય તે જ ટીપાં વાપરો.',
      before: function (n) { return n === 1 ? 'ઓપરેશન આવતીકાલે છે. ટીપાંનો સમય ઓપરેશનના દિવસથી શરૂ થશે.' : 'ઓપરેશનને ' + n + ' દિવસ બાકી છે. ટીપાંનો સમય ઓપરેશનના દિવસથી શરૂ થશે.'; }, lastTick: 'બોટલમાં દવા બાકી હોય તો જ',
      drops: function (n) { return n + ' ટીપાં'; }, visit: 'તપાસ', surgery: 'ઓપરેશન', gap: 'બે અલગ ટીપાં વચ્ચે 5 મિનિટ રાખો.', first: 'ઓપરેશનના દિવસે ક્લિનિક કહે ત્યારે ટીપાં શરૂ કરો.', sun: 'રવિવારે ક્લિનિક બંધ હોય છે. આપેલા દિવસોમાંથી બીજો દિવસ પસંદ કરો અથવા અમને પૂછો.',
      icsA: 'આંખનાં ટીપાં', share: 'મોતિયાના ઓપરેશન પછીનો મારો ટીપાંનો પ્લાન', call: 'વધુ લાલાશ, દુખાવો, સોજો, નજર ઘટવી કે કોઈ પણ ઇમરજન્સી: ડૉ. ધવલ પટેલને +91 70169 12180 પર ફોન કરો.', open: 'પ્લાન ખોલો', bad: 'ઓપરેશનની તારીખ પસંદ કરો.', far: 'તારીખ તપાસો: તે એક વર્ષથી વધુ દૂર છે.', copied: 'લિંક કૉપિ થઈ.', ticked: 'થઈ ગયું', prev: 'આગલો દિવસ', next: 'પછીનો દિવસ', clear: 'આ ફોનમાંથી પ્લાન કાઢી નાખ્યો.', saved: 'કેલેન્ડર ફાઇલ સેવ થઈ. તપાસની તારીખો ઉમેરવા તેને ખોલો', sheet: 'ડિસ્ચાર્જ કાગળમાં જુદું લખ્યું હોય તો કાગળ પ્રમાણે કરો.'
    },
    hi: {
      loc: 'hi', wd: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'], mo: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'], ms: ['जन', 'फ़र', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
      a: 'Moxifloxacin + Bromfenac', t: 'Tro Plus', s: 'Gate Pred / Moxi Dexa', aw: 'संक्रमण रोके, सूजन घटाए', tw: 'पुतली बड़ी रखे', sw: 'स्टेरॉयड, सूजन घटाए। दोनों में से एक ही बूँद होगी',
      R: 'दाईं आँख', L: 'बाईं आँख', to: 'से', x: function (n) { return 'दिन में ' + n + ' बार'; }, night: 'रात में एक बार', last: 'बोतल खत्म होने तक', stop: 'बंद', none: '–',
      head: 'सिर से न नहाएँ। गर्दन से नीचे नहाएँ; आँख में पानी न जाने दें', wash: 'आँख न धोएँ। आँख में पानी न छिड़कें', day: function (n) { return n === 0 ? 'ऑपरेशन का दिन' : 'ऑपरेशन के बाद दिन ' + n; },
      v: ['पहली जाँच', 'दूसरी जाँच', 'आख़िरी जाँच'], vl: ['24 से 48 घंटे बाद', '7 से 10 दिन बाद', '35 से 40 दिन बाद'],
      hD: 'तारीख', hR: 'याद रखें', today: 'आज', todayBtn: 'आज का दिन', visitToday: 'इन दिनों में जाँच होनी है', nodrops: 'प्लान के इस दिन कोई बूँद नहीं है।', done: 'प्लान पूरा हुआ। आख़िरी जाँच बाकी हो तो कराएँ, और वही बूँदें डालें जो डॉ. पटेल ने जारी रखने को कही हैं।',
      before: function (n) { return n === 1 ? 'ऑपरेशन कल है। बूँदों का समय ऑपरेशन के दिन से शुरू होगा।' : 'ऑपरेशन में ' + n + ' दिन बाकी हैं। बूँदों का समय ऑपरेशन के दिन से शुरू होगा।'; }, lastTick: 'बोतल में दवा बची हो तभी',
      drops: function (n) { return n + (n === 1 ? ' बूँद' : ' बूँदें'); }, visit: 'जाँच', surgery: 'ऑपरेशन', gap: 'दो अलग बूँदों के बीच 5 मिनट रुकें।', first: 'ऑपरेशन के दिन, जब क्लिनिक कहे तब बूँदें शुरू करें।', sun: 'रविवार को क्लिनिक बंद रहता है। दिए गए दिनों में से कोई और दिन चुनें या हमसे पूछें।',
      icsA: 'आँख की बूँदें', share: 'मोतियाबिंद ऑपरेशन के बाद मेरा बूँदों का प्लान', call: 'ज़्यादा लाली, दर्द, सूजन, नज़र घटना या कोई भी इमरजेंसी: डॉ. धवल पटेल को +91 70169 12180 पर फ़ोन करें।', open: 'प्लान खोलें', bad: 'ऑपरेशन की तारीख चुनें।', far: 'तारीख जाँचें: यह एक साल से ज़्यादा दूर है।', copied: 'लिंक कॉपी हुई।', ticked: 'हो गया', prev: 'पिछला दिन', next: 'अगला दिन', clear: 'इस फ़ोन से प्लान हटा दिया।', saved: 'कैलेंडर फ़ाइल सेव हुई। जाँच की तारीखें जोड़ने के लिए उसे खोलें', sheet: 'डिस्चार्ज पर्चे में कुछ अलग लिखा हो तो पर्चे के अनुसार करें।'
    }
  };
  var L = TXT[app.dataset.lang] || TXT.en, $ = function (i) { return document.getElementById(i); };
  var st = { p: [], k: {} }, view = null;
  try { st = JSON.parse(localStorage.getItem(KEY) || 'null') || st; } catch (e) {}
  st.p = Array.isArray(st.p) ? st.p.filter(ok) : []; st.k = st.k && typeof st.k === 'object' ? st.k : {};
  function ok(p) { return p && /^\d{4}-\d\d-\d\d$/.test(p.d) && !isNaN(num(p.d)) && iso(num(p.d)) === p.d && (p.e === 'R' || p.e === 'L'); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  /* whole-day numbers, so clocks and time zones cannot shift a date */
  function num(s) { var a = s.split('-'); return Math.round(Date.UTC(+a[0], a[1] - 1, +a[2]) / 864e5); }
  function dt(n) { return new Date(n * 864e5); }
  function iso(n) { return dt(n).toISOString().slice(0, 10); }
  function now() { var d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function fmt(n, y) { var d = dt(n); return L.wd[d.getUTCDay()] + ', ' + d.getUTCDate() + ' ' + L.ms[d.getUTCMonth()] + (y ? ' ' + d.getUTCFullYear() : ''); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function clock(t) { var h = +t.slice(0, 2), m = t.slice(3); if (L.loc === 'en') return (h % 12 || 12) + (m === '00' ? '' : ':' + m) + (h < 12 ? ' am' : ' pm'); var g = L.loc === 'gu' ? ['સવારે', 'બપોરે', 'સાંજે', 'રાત્રે'] : ['सुबह', 'दोपहर', 'शाम', 'रात']; return g[h < 12 ? 0 : h < 16 ? 1 : h < 20 ? 2 : 3] + ' ' + (h % 12 || 12) + (m === '00' ? '' : ':' + m); }
  function stage(n) { for (var i = 0; i < STAGES.length; i++) if (n >= STAGES[i].from && n <= STAGES[i].to) return STAGES[i]; return null; }
  function visit(n) { for (var i = 0; i < VISITS.length; i++) if (n >= VISITS[i][0] && n <= VISITS[i][1]) return i; return -1; }
  function count(s) { return s ? (s.a === 'last' ? 0 : s.a) + s.t + s.s : 0; }
  function txt(s, k) { var v = s[k]; if (v === 'last') return L.last; if (!v) return k === 't' && s.from === 7 ? L.stop : L.none; return k === 't' ? L.night : L.x(v); }
  function say(t, bad) { var m = $('spMsg'); m.textContent = t; m.className = bad ? 'sp-bad' : 'sp-ok'; }

  function draw() {
    var out = $('spOut'); out.hidden = !st.p.length; if (!st.p.length) return;
    st.p.sort(function (a, b) { return num(a.d) - num(b.d); });
    if (view === null) view = Math.max(now(), num(st.p[0].d));
    drawDay(); drawTables(); drawCal();
  }
  function drawDay() {
    var box = $('spDay'); box.innerHTML = '';
    var t = now(), h = el('div', 'sp-dayhead'), b1 = el('button', 'sp-nav', '‹'), b2 = el('button', 'sp-nav', '›');
    b1.type = b2.type = 'button'; b1.setAttribute('aria-label', L.prev); b2.setAttribute('aria-label', L.next);
    b1.onclick = function () { view--; drawDay(); drawCal(); }; b2.onclick = function () { view++; drawDay(); drawCal(); };
    h.appendChild(b1); h.appendChild(el('h3', null, (view === t ? L.today + ': ' : '') + fmt(view, true))); h.appendChild(b2); box.appendChild(h);
    if (view !== t) { var g = el('button', 'sp-btn sp-small', L.todayBtn); g.type = 'button'; g.onclick = function () { view = now(); drawDay(); drawCal(); }; box.appendChild(g); }
    st.p.forEach(function (p) {
      var n = view - num(p.d), s = stage(n), c = el('div', 'sp-eye sp-' + p.e); box.appendChild(c);
      c.appendChild(el('h4', null, L[p.e] + (n >= 0 && n <= LAST ? ' · ' + L.day(n) : '')));
      if (n < 0) { c.appendChild(el('p', null, L.before(-n))); return; }
      var vi = visit(n); if (vi >= 0) c.appendChild(el('p', 'sp-visit', L.visitToday + ': ' + L.v[vi] + ' (' + L.vl[vi] + ')'));
      if (n > LAST) { c.appendChild(el('p', null, L.done)); return; }
      if (!s) { c.appendChild(el('p', null, L.nodrops)); return; }
      ['s', 'a', 't'].forEach(function (k) {
        var v = s[k]; if (!v) return;
        var r = el('div', 'sp-drop sp-d-' + k), nm = el('div', 'sp-name'); nm.appendChild(el('b', null, L[k])); nm.appendChild(el('span', null, txt(s, k) + (v === 'last' ? ' (' + L.lastTick + ')' : ''))); r.appendChild(nm);
        var times = k === 't' ? ['21:15'] : TIMES[v === 'last' ? 2 : v], w = el('div', 'sp-ticks');
        times.forEach(function (tm, i) {
          var id = p.e + p.d + '|' + n + k + i, l = el('label'), x = el('input'); x.type = 'checkbox'; x.checked = !!st.k[id]; x.setAttribute('aria-label', L[k] + ' ' + clock(tm) + ', ' + L.ticked);
          x.onchange = function () { if (x.checked) st.k[id] = 1; else delete st.k[id]; save(); }; l.appendChild(x); l.appendChild(el('span', null, clock(tm))); w.appendChild(l);
        });
        r.appendChild(w); c.appendChild(r);
      });
      if (n === 0) c.appendChild(el('p', 'sp-note', L.first));
      if (s.r) c.appendChild(el('p', 'sp-rem', L[s.r] + '.'));
    });
    box.appendChild(el('p', 'sp-note', L.gap));
  }
  function drawTables() {
    var box = $('spTables'); box.innerHTML = '';
    st.p.forEach(function (p) {
      var d0 = num(p.d); box.appendChild(el('h3', 'intl-h', L[p.e] + ': ' + L.surgery + ' ' + fmt(d0, true)));
      var w = el('div', 'table-responsive'), t = el('table', 'table table-bordered intl-table sp-table'), hd = el('tr'), th = el('thead'), tb = el('tbody');
      [['hD', ''], ['a', 'aw'], ['t', 'tw'], ['s', 'sw'], ['hR', '']].forEach(function (k) { var c = el('th', null, L[k[0]]); if (k[1]) c.appendChild(el('small', null, L[k[1]])); hd.appendChild(c); });
      th.appendChild(hd); t.appendChild(th);
      STAGES.forEach(function (s) {
        var r = el('tr'), T = now() - d0; if (T >= s.from && T <= s.to) r.className = 'sp-now';
        [range(d0 + s.from, d0 + s.to), txt(s, 'a'), txt(s, 't'), txt(s, 's'), s.r ? L[s.r] : ''].forEach(function (x, i) { var c = el('td', null, x); if (i) c.setAttribute('data-h', L[['', 'a', 't', 's', 'hR'][i]]); if (!x) c.className = 'sp-empty'; r.appendChild(c); }); tb.appendChild(r);
      });
      t.appendChild(tb); w.appendChild(t); box.appendChild(w);
      var ul = el('ul', 'sp-visits'), sun = false;
      VISITS.forEach(function (v, i) { var li = el('li'); li.appendChild(el('b', null, L.v[i] + ' ')); li.appendChild(document.createTextNode('(' + L.vl[i] + '): ' + range(d0 + v[0], d0 + v[1]))); ul.appendChild(li); for (var q = v[0]; q <= v[1]; q++) if (dt(d0 + q).getUTCDay() === 0) sun = true; });
      box.appendChild(ul); if (sun) box.appendChild(el('p', 'sp-note', L.sun));
    });
    box.appendChild(el('p', null, L.sheet));
  }
  function range(a, b) { return L.loc === 'en' ? fmt(a, true) + ' to ' + fmt(b, true) : fmt(a, true) + ' ' + L.to + ' ' + fmt(b, true) + (L.loc === 'hi' ? ' तक' : ''); }
  function drawCal() {
    var box = $('spCal'); box.innerHTML = '';
    var a = num(st.p[0].d), b = Math.max.apply(null, st.p.map(function (p) { return num(p.d) + LAST; })), d = dt(a), y = d.getUTCFullYear(), m = d.getUTCMonth();
    while (Date.UTC(y, m, 1) / 864e5 <= b) { box.appendChild(month(y, m, a, b)); m++; if (m > 11) { m = 0; y++; } }
  }
  function month(y, m, a, b) {
    var t = el('table', 'sp-cal'), c = el('caption', null, L.mo[m] + ' ' + y), h = el('thead'), r = el('tr'), tb = el('tbody'); t.appendChild(c);
    L.wd.forEach(function (w) { r.appendChild(el('th', null, w)); }); h.appendChild(r); t.appendChild(h);
    var first = Date.UTC(y, m, 1) / 864e5, n = first - dt(first).getUTCDay(), end = Date.UTC(y, m + 1, 0) / 864e5;
    while (n <= end) {
      r = el('tr');
      for (var i = 0; i < 7; i++, n++) {
        var td = el('td'); r.appendChild(td); if (n < first || n > end) continue;
        var bt = el('button'); bt.type = 'button'; bt.appendChild(el('b', null, dt(n).getUTCDate())); td.appendChild(bt); var lab = fmt(n, true), any = false;
        st.p.forEach(function (p) {
          var k = n - num(p.d), pre = st.p.length > 1 ? L[p.e] + ' ' : ''; if (k < 0 || k > LAST) return; any = true;
          var s = stage(k), i2 = STAGES.indexOf(s), dose = count(s), vi = visit(k);
          if (k === 0) { bt.appendChild(el('span', 'sp-tag sp-op', L.surgery)); lab += ', ' + pre + L.surgery; }
          if (vi >= 0) { bt.appendChild(el('span', 'sp-tag sp-chk', L.visit)); lab += ', ' + pre + L.v[vi]; }
          if (dose) { bt.appendChild(el('span', 'sp-n sp-s' + i2, (st.p.length > 1 ? (p.e === 'R' ? L.R : L.L).charAt(0) + ' ' : '') + dose + '×' + (s.a === 'last' ? '+' : ''))); lab += ', ' + pre + L.drops(dose); }
        });
        if (n === now()) bt.className = 'sp-today'; if (n === view) bt.setAttribute('aria-current', 'date'); if (!any) bt.disabled = true; bt.setAttribute('aria-label', lab);
        (function (q) { bt.onclick = function () { view = q; drawDay(); drawCal(); $('spDay').scrollIntoView({ behavior: 'smooth', block: 'start' }); }; })(n);
      }
      tb.appendChild(r);
    }
    t.appendChild(tb); return t;
  }

  /* ---------- share, print, phone calendar ---------- */
  function link() { return location.origin + location.pathname + '#' + st.p.map(function (p) { return p.e + p.d; }).join(','); }
  function text() {
    var o = [L.share];
    st.p.forEach(function (p) {
      var d0 = num(p.d); o.push('', '*' + L[p.e] + '* · ' + L.surgery + ': ' + fmt(d0, true));
      STAGES.forEach(function (s) { o.push('', range(d0 + s.from, d0 + s.to)); ['s', 'a', 't'].forEach(function (k) { if (s[k]) o.push('• ' + L[k] + ': ' + txt(s, k)); }); if (s.r) o.push('• ' + L[s.r]); });
      o.push(''); VISITS.forEach(function (v, i) { o.push(L.v[i] + ': ' + range(d0 + v[0], d0 + v[1])); });
    });
    o.push('', L.sheet, L.call, '', L.open + ': ' + link()); return o.join('\n');
  }
  $('spShare').onclick = function () { window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(text()), '_blank', 'noopener'); };
  $('spPrint').onclick = function () { window.print(); };
  $('spCopy').onclick = function () { var u = link(); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { say(L.copied); }, function () { say(u); }); };
  $('spIcs').onclick = function () {
    var alarms = $('spAlarm').checked, o = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sadbhaav Eye Clinic//My Surgery Plan//EN', 'CALSCALE:GREGORIAN'], stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', id = 0;
    var c = function (n) { return iso(n).replace(/-/g, ''); }, e = function (s) { return s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n'); };
    function ev(lines, title, desc, trig) { o.push('BEGIN:VEVENT', 'UID:sp' + (++id) + '-' + stamp + '@sadbhaavclinic.com', 'DTSTAMP:' + stamp); o = o.concat(lines); o.push('SUMMARY:' + e(title), 'DESCRIPTION:' + e(desc)); if (trig) o.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + e(title), 'TRIGGER:' + trig, 'END:VALARM'); o.push('END:VEVENT'); }
    st.p.forEach(function (p) {
      var d0 = num(p.d);
      VISITS.forEach(function (v, i) { ev(['DTSTART;VALUE=DATE:' + c(d0 + v[0]), 'DTEND;VALUE=DATE:' + c(d0 + v[1] + 1)], L.v[i] + ' · ' + L[p.e], 'Sadbhaav Eye & Dental Clinic, Motera. +91 70169 12180. ' + L.vl[i], '-PT4H'); });
      if (alarms) STAGES.forEach(function (s) {
        var by = {}; ['s', 'a', 't'].forEach(function (k) { if (!s[k]) return; (k === 't' ? ['21:15'] : TIMES[s[k] === 'last' ? 2 : s[k]]).forEach(function (tm) { (by[tm] = by[tm] || []).push(L[k] + (s[k] === 'last' ? ' (' + L.lastTick + ')' : '')); }); });
        Object.keys(by).forEach(function (tm) { var h = tm.replace(':', '') + '00', m = +tm.slice(3) + 10, h2 = ('0' + (+tm.slice(0, 2) + (m > 59 ? 1 : 0))).slice(-2) + ('0' + m % 60).slice(-2) + '00'; ev(['DTSTART:' + c(d0 + s.from) + 'T' + h, 'DTEND:' + c(d0 + s.from) + 'T' + h2, 'RRULE:FREQ=DAILY;COUNT=' + (s.to - s.from + 1)], L[p.e] + ' · ' + L.icsA, by[tm].join('\n') + '\n' + L.gap, 'PT0M'); });
      });
    });
    o.push('END:VCALENDAR');
    /* fold long lines at 74 bytes as the format requires */
    var enc = new TextEncoder(), f = []; o.forEach(function (l) { var cur = '', len = 0; Array.from(l).forEach(function (ch) { var b = enc.encode(ch).length; if (len + b > 74) { f.push(cur); cur = ' '; len = 1; } cur += ch; len += b; }); f.push(cur); });
    var u = URL.createObjectURL(new Blob([f.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' })), a = el('a'); a.href = u; a.download = 'my-surgery-plan.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); say(L.saved + '.');
  };
  var clr = $('spClear'), clrT = clr.textContent;
  clr.onclick = function () { if (!clr.dataset.s) { clr.dataset.s = 1; clr.textContent = clr.dataset.sure; setTimeout(function () { delete clr.dataset.s; clr.textContent = clrT; }, 5000); return; } delete clr.dataset.s; clr.textContent = clrT; st = { p: [], k: {} }; view = null; save(); $('spDate').value = ''; $('spDate2').value = ''; $('spTwo').checked = false; two(); draw(); say(L.clear); if (location.hash) history.replaceState(null, '', location.pathname); };

  /* ---------- form ---------- */
  function two() { $('spSecond').hidden = !$('spTwo').checked; }
  $('spTwo').onchange = two;
  function build(quiet) {
    var a = $('spDate').value, b = $('spTwo').checked ? $('spDate2').value : '', e = $('spEye').value, p = [];
    if (!a || !ok({ d: a, e: e }) || ($('spTwo').checked && !ok({ d: b, e: e }))) { if (!quiet) say(L.bad, true); return; }
    if (Math.abs(num(a) - now()) > 370 || (b && Math.abs(num(b) - now()) > 370)) { say(L.far, true); return; }
    p.push({ d: a, e: e }); if (b) p.push({ d: b, e: e === 'R' ? 'L' : 'R' });
    st.p = p; view = null; save(); say(''); draw();
  }
  $('spGo').onclick = function () { build(false); if (st.p.length && !$('spOut').hidden) $('spOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  ['spDate', 'spDate2', 'spEye'].forEach(function (i) { $(i).addEventListener('change', function () { build(true); }); });
  function fill() { if (st.p[0]) { $('spDate').value = st.p[0].d; $('spEye').value = st.p[0].e; } if (st.p[1]) { $('spTwo').checked = true; $('spDate2').value = st.p[1].d; } two(); }
  /* a link from the clinic can carry the date: my-surgery-plan.html#R2026-12-19 (add ,L2027-01-10 for the second eye) */
  var hs = (location.hash || '').slice(1).split(',').map(function (x) { return { e: x.charAt(0), d: x.slice(1) }; }).filter(ok).slice(0, 2);
  if (hs.length === 2 && hs[0].e === hs[1].e) hs.pop();
  if (hs.length) { st.p = hs; save(); }
  fill(); draw();
})();
