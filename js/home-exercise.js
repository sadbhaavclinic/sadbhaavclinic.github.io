/* Home exercise pages: language switch, plan chooser, safety check, follow-along player, move cards. Everything is kept on this device only. */
(function () {
  var root = document.documentElement, D = window.HXD, X = window.HXF; if (!document.querySelector('.hx-main') || !D || !X) return;
  var LANGS = ['en', 'hi', 'gu'], $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function cur() { return Math.max(0, LANGS.indexOf(root.getAttribute('data-sl'))); }
  function tri(t) { return t[cur()]; }
  function span(t) { return t.map(function (x, i) { return '<span class="l-' + LANGS[i] + '" lang="' + LANGS[i] + '">' + x + '</span>'; }).join(''); }
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IN = ['Breathe in', 'साँस लें', 'શ્વાસ લો'], OUT = ['Breathe out', 'साँस छोड़ें', 'શ્વાસ છોડો'], PLAY = ['Play', 'चलाएँ', 'ચલાવો'], PAUSE = ['Pause', 'रोकें', 'અટકાવો'];
  var redo = [];
  function setLang(l) { if (l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', l); root.lang = l; $$('.hx-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === l); }); redo.forEach(function (f) { f(); }); }
  $$('.hx-lang button').forEach(function (b) { b.onclick = function () { try { localStorage.setItem('sg-lang', b.dataset.l); } catch (e) {} setLang(b.dataset.l); }; });

  /* figures move only while they are on the screen */
  var seen = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { var s = e.target.hx; if (!s) return; s.vis = e.isIntersecting; if (s.vis && !s.held) s.play(); else { s.stop(); if (s.vis) s.draw(); } }); }, { rootMargin: '120px' }) : null;
  function live(c, s) { c.hx = s; s.held = still; if (!seen) s.draw(); if (seen) seen.observe(c); else if (!still) s.play(); }
  $$('canvas[data-hero]').forEach(function (c) { live(c, X.stage(c, c.dataset.hero, { who: c.dataset.who, bare: 1 })); });
  $$('.hx-move').forEach(function (a, i) {
    var c = $('canvas', a), br = $('.hx-br', a), id = c.dataset.move, side = D.moves[id].side, s = X.stage(c, id, { who: i % 2 ? 'm' : 'w', breath: function (b) { br.innerHTML = span(b === 1 ? IN : OUT); br.className = 'hx-br ' + (b === 1 ? 'in' : 'out'); } });
    if (side) { var T = X.track(id).T, t0 = s.t; s.after = function () { s.flip = Math.floor((s.t - t0) / (T * Math.max(1, Math.round(6 / T)))) % 2 === 1; }; }
    live(c, s); var az = 0, pb = $('[data-a=play]', a); if (still) pb.innerHTML = span(PLAY);
    pb.onclick = function () { s.held = !s.held; pb.innerHTML = span(s.held ? PLAY : PAUSE); if (s.held) s.stop(); else s.play(); };
    $('[data-a=turn]', a).onclick = function () { az = (az + 1) % 4; s.look(s.m.view + [0, 45, 90, -40][az]); };
    $('[data-a=slow]', a).onclick = function () { s.rate = s.rate === 1 ? .45 : 1; this.setAttribute('aria-pressed', s.rate !== 1); };
  });
  if (seen) window.addEventListener('resize', function () { $$('canvas').forEach(function (c) { if (c.hx) { c.hx.cam = null; if (!c.hx.on && c.hx.vis) c.hx.draw(); } }); });

  if ($('#plan')) plan();
  setLang(LANGS[cur()]);

  function plan() {
    var st = get('hx-set', {}), day = (new Date().getDay() + 6) % 7, kindOf = function (d) { return d === 6 ? 'easy' : d % 2 ? 'move' : 'strong'; }, kind = kindOf(day) === 'strong' ? 'strong' : 'move', min = [15, 20, 30, 45, 60].indexOf(st.min) < 0 ? 15 : st.min;
    var fl = $('#hx-floor'), kn = $('#hx-knee'); fl.checked = !!st.floor; kn.checked = !!st.knee;
    function save() { put('hx-set', { min: min, floor: fl.checked, knee: kn.checked }); }
    function list() { /* the plan with swaps for sore knees or no floor work; never the same move twice running */
      var spare = ['wallpush', 'calf', 'wallangel', 'sideleg', 'punch', 'toe'], q = D.plans[kind][min].map(function (x) { if (kn.checked && D.swap.knee[x]) x = D.swap.knee[x]; if (fl.checked && D.swap.floor[x]) x = D.swap.floor[x]; if (kn.checked && D.swap.knee[x]) x = D.swap.knee[x]; return x; });
      return q.reduce(function (o, x, i) { if (x === o[i - 1]) x = spare.filter(function (y) { return y !== o[i - 1] && y !== q[i + 1]; })[i % 4]; o.push(x); return o; }, []);
    }
    function show() {
      $$('.hx-lanes button').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.min === min); }); $$('.hx-kind button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.kind === kind); });
      var changed = fl.checked || kn.checked; $$('.hx-list').forEach(function (s) { s.hidden = s.dataset.plan !== kind + '-' + min; });
      var box = $('.hx-list[data-plan="' + kind + '-' + min + '"] .hx-cols'); if (!box.dataset.o) box.dataset.o = box.innerHTML; box.innerHTML = box.dataset.o;
      if (changed) { var q = list(), base = D.plans[kind][min], w = 0; while (D.moves[base[w]].g === 'W' && w < base.length - 1) w++; var c = base.length; while (c > 0 && base[c - 1] !== 'rest' && ['C', 'W'].indexOf(D.moves[base[c - 1]].g) >= 0) c--; var cut = [q.slice(0, w), q.slice(w, c), q.slice(c)];
        $$('ol', box).forEach(function (ol, i) { var n = {}, o = []; cut[i].forEach(function (x) { if (x === 'rest') return; if (!n[x]) o.push(x); n[x] = (n[x] || 0) + 1; }); ol.innerHTML = o.map(function (x) { return '<li><a href="home-exercise-moves.html#' + x + '">' + span(D.moves[x].n) + '</a>' + (n[x] > 1 ? ' <b>× ' + n[x] + '</b>' : '') + '</li>'; }).join(''); }); }
      var k = kindOf(day); $('#hx-today').innerHTML = span(k === 'easy' ? ['Today is Sunday, your easy day. Walk with the family, or choose a plan if you missed one.', 'आज रविवार है, हल्का दिन। परिवार के साथ सैर करें, या कोई दिन छूटा हो तो योजना चुनें।', 'આજે રવિવાર છે, હળવો દિવસ. પરિવાર સાથે ચાલો, અથવા કોઈ દિવસ છૂટ્યો હોય તો યોજના પસંદ કરો.'] : [0, 1, 2].map(function (i) { return ['Today: ', 'आज: ', 'આજે: '][i] + D.kind[k][i] + ', ' + D.kindx[k][i]; }));
    }
    $$('.hx-lanes button').forEach(function (b) { b.onclick = function () { min = +b.dataset.min; save(); show(); }; }); $$('.hx-kind button').forEach(function (b) { b.onclick = function () { kind = b.dataset.kind; show(); }; }); fl.onchange = kn.onchange = function () { save(); show(); }; show();

    /* week and days done */
    function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function week() {
      var done = get('hx-days', []), now = new Date(), n = 0; $$('#hx-week li').forEach(function (li) { var i = +li.dataset.day, d = new Date(now); d.setDate(now.getDate() - day + i); var y = done.indexOf(iso(d)) >= 0; if (y) n++; li.classList.toggle('today', i === day); li.classList.toggle('done', y); });
      $('#hx-count').innerHTML = span(n ? ['Done this week: ' + n + (n === 1 ? ' day' : ' days'), 'इस सप्ताह किया: ' + n + ' दिन', 'આ અઠવાડિયે કર્યું: ' + n + ' દિવસ'] : ['A day is ticked when you finish a plan. The record stays on this phone or computer.', 'योजना पूरी करने पर उस दिन टिक लग जाता है। यह जानकारी इसी फ़ोन या कंप्यूटर पर रहती है।', 'યોજના પૂરી કરો ત્યારે તે દિવસે ટિક થાય છે. આ નોંધ આ જ ફોન કે કમ્પ્યુટર પર રહે છે.']);
    }
    week();

    /* safety check: must be answered once before the first plan */
    var gate = $('#hx-gate'), ticks = $$('.hx-ticks input'), v = $('#hx-verdict'), okb = $('#hx-ok'), ok = get('hx-ok', 0), waiting = false;
    function verdict() { var some = ticks.some(function (t) { return t.checked; }); $('[data-s=none]', okb).hidden = some; $('[data-s=some]', okb).hidden = !some; v.className = 'hx-verdict' + (some ? ' some' : ''); v.innerHTML = span(some ? ['Please ask your doctor first, and show them the exercises. You can watch the figures any time.', 'पहले अपने डॉक्टर से पूछें और उन्हें ये व्यायाम दिखाएँ। आकृतियाँ आप कभी भी देख सकते हैं।', 'પહેલાં તમારા ડૉક્ટરને પૂછો અને તેમને આ કસરત બતાવો. આકૃતિઓ તમે ગમે ત્યારે જોઈ શકો.'] : waiting ? ['Please answer this once, then the plan starts.', 'यह एक बार बता दें, फिर योजना शुरू होगी।', 'આ એક વાર જણાવો, પછી યોજના શરૂ થશે.'] : ok ? ['Safety check done. Come back to it if your health changes.', 'सुरक्षा जाँच हो गई। सेहत में बदलाव हो तो इसे फिर देखें।', 'સલામતી તપાસ થઈ ગઈ. તબિયતમાં ફેરફાર થાય તો ફરી જુઓ.'] : ['', '', '']); gate.classList.toggle('ok', !!ok && !waiting); }
    ticks.forEach(function (t) { t.onchange = function () { ok = 0; put('hx-ok', 0); verdict(); }; }); okb.onclick = function () { ok = 1; put('hx-ok', 1); var w = waiting; waiting = false; verdict(); if (w) player(list(), min, kind, week); }; verdict();
    $('#hx-start').onclick = function () { if (!ok) { waiting = true; verdict(); gate.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); okb.focus({ preventScroll: true }); return; } player(list(), min, kind, week); };
    redo.push(function () { document.dispatchEvent(new Event('hx-lang')); });
  }

  /* ---- follow-along player ---- */
  function player(q, min, kind, done) {
    var TX = { ready: ['Get ready', 'तैयार हों', 'તૈયાર થાઓ'], swap: ['Change sides', 'तरफ बदलें', 'બાજુ બદલો'], easy: ['Easier: ', 'आसान: ', 'સહેલું: '], back: ['Back', 'पीछे', 'પાછળ'], next: ['Next', 'आगे', 'આગળ'], snd: ['Sound', 'आवाज़', 'અવાજ'], turn: ['Turn', 'घुमाएँ', 'ફેરવો'], close: ['Close', 'बंद करें', 'બંધ કરો'] };
    var d = document.createElement('dialog'), WORK = 40, GAP = 10; d.className = 'hx-play'; d.setAttribute('aria-label', 'Exercise player');
    d.innerHTML = '<div class="pl-top"><p class="pl-lane" aria-hidden="true">' + q.map(function () { return '<i></i>'; }).join('') + '</p><p class="pl-n"></p><button type="button" class="pl-x">' + span(TX.close) + '</button></div><div class="pl-st"><canvas aria-hidden="true"></canvas><p class="hx-br" aria-hidden="true"></p><p class="pl-flag" role="status"></p></div>'
      + '<div class="pl-tx"><p class="pl-time" aria-hidden="true"></p><h2></h2><p class="pl-cue"></p><p class="pl-easy"></p></div><div class="pl-ctl"><button type="button" data-a="back">' + span(TX.back) + '</button><button type="button" data-a="pause" class="main">' + span(PAUSE) + '</button><button type="button" data-a="next">' + span(TX.next) + '</button><button type="button" data-a="turn">' + span(TX.turn) + '</button><button type="button" data-a="sound" aria-pressed="true">' + span(TX.snd) + '</button></div>';
    document.body.appendChild(d);
    var c = $('canvas', d), br = $('.hx-br', d), i = 0, left = GAP, phase = 'ready', run = true, sound = get('hx-sound', 1) !== 2, ac, last = 0, timer, lock, flipped = false, az = 0, s = X.stage(c, 'breathe', { who: get('hx-who', 0) ? 'm' : 'w', breath: function (b) { br.innerHTML = span(b === 1 ? IN : OUT); br.className = 'hx-br ' + (b === 1 ? 'in' : 'out'); } });
    put('hx-who', get('hx-who', 0) ? 0 : 1);
    function beep(f, t, at) { if (!sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); var o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + (at || 0); o.frequency.value = f; g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(.25, n + .02); g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g); g.connect(ac.destination); o.start(n); o.stop(n + t + .05); } catch (e) {} }
    function say(t) { if (!sound || !window.speechSynthesis) return; var l = LANGS[cur()], vs = speechSynthesis.getVoices().filter(function (x) { return x.lang.slice(0, 2) === l; }), vv = vs.filter(function (x) { return /IN/.test(x.lang); })[0] || vs[0]; if (!vv) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.voice = vv; u.lang = vv.lang; u.rate = .95; speechSynthesis.speak(u); }
    function wake() { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then(function (l) { lock = l; if (!d.open) l.release(); }, function () {}); }
    function M() { return q[i] === 'rest' ? { n: D.rest, s: [D.rest], e: null, side: 0 } : D.moves[q[i]]; }
    function load() { var id = q[i] === 'rest' ? 'march' : q[i]; phase = 'ready'; left = GAP; flipped = false; s.flip = false; az = 0; s.rate = q[i] === 'rest' ? .5 : 1; br.innerHTML = ''; br.className = 'hx-br'; s.set(id); paint(); say(tri(M().n)); }
    function paint() {
      var m = M(), cue; $$('.pl-lane i', d).forEach(function (x, k) { x.className = k < i ? 'd' : k === i ? 'n' : ''; }); $('.pl-n', d).textContent = (i + 1) + ' / ' + q.length; $('h2', d).textContent = tri(m.n); $('.pl-time', d).textContent = Math.ceil(left); d.classList.toggle('rdy', phase === 'ready');
      var flag = $('.pl-flag', d), f = phase === 'ready' ? tri(TX.ready) : m.side && flipped && left > 16 ? tri(TX.swap) : ''; if (flag.textContent !== f) flag.textContent = f;
      cue = phase === 'ready' ? 0 : Math.floor((WORK - left) / 7) % m.s.length; var ct = tri(m.s[cue]); if ($('.pl-cue', d).textContent !== ct) $('.pl-cue', d).textContent = ct; $('.pl-easy', d).textContent = m.e ? tri(TX.easy) + tri(m.e) : '';
    }
    function step(now) {
      if (!d.open) return; timer = setTimeout(function () { step(performance.now()); }, 200); var dt = (now - last) / 1000; last = now; if (!run || phase === 'end') return; if (dt > 3) dt = .2; var b = left; left -= dt;
      [3, 2, 1].forEach(function (n) { if (b > n && left <= n) beep(phase === 'ready' ? 660 : 520, .12); });
      if (phase === 'work' && M().side && !flipped && left <= WORK / 2) { flipped = true; s.flip = true; beep(880, .18); beep(880, .18, .25); say(tri(TX.swap)); }
      if (left <= 0) { if (phase === 'ready') { phase = 'work'; left = WORK; beep(990, .45); } else if (i < q.length - 1) { i++; beep(440, .3); load(); return; } else { finish(); return; } } paint();
    }
    function finish() {
      phase = 'end'; s.stop(); beep(660, .2); beep(880, .2, .2); beep(1100, .5, .4); var now = new Date(), k = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2), a = get('hx-days', []); if (a.indexOf(k) < 0) { a.push(k); put('hx-days', a.slice(-400)); } done();
      var R = [[['Easy', 'आसान', 'સહેલું'], min < 60 ? ['Next time try the harder way for two or three moves. After two easy weeks, choose more minutes.', 'अगली बार दो-तीन व्यायाम कठिन तरीके से करें। दो आसान सप्ताह के बाद ज़्यादा मिनट चुनें।', 'આગલી વખતે બે-ત્રણ કસરત અઘરી રીતે કરો. બે સહેલાં અઠવાડિયાં પછી વધારે મિનિટ પસંદ કરો.'] : ['Next time try the harder way for two or three moves.', 'अगली बार दो-तीन व्यायाम कठिन तरीके से करें।', 'આગલી વખતે બે-ત્રણ કસરત અઘરી રીતે કરો.']], [['Just right', 'ठीक', 'બરાબર'], ['Stay with this plan for now.', 'अभी इसी योजना पर रहें।', 'હમણાં આ જ યોજના પર રહો.']], [['Hard', 'कठिन', 'અઘરું'], ['Use the easier way next time, or choose fewer minutes. That is not a step back.', 'अगली बार आसान तरीका अपनाएँ, या कम मिनट चुनें। यह पीछे जाना नहीं है।', 'આગલી વખતે સહેલી રીતે કરો, અથવા ઓછી મિનિટ પસંદ કરો. આ પાછળ જવું નથી.']]];
      d.classList.add('end'); d.innerHTML = '<div class="pl-end"><p class="pl-big">' + min + '</p><h2>' + span(['minutes done', 'मिनट पूरे', 'મિનિટ પૂરી']) + '</h2><p>' + span(['Walk about slowly for a minute and sip some water. How did it feel?', 'एक मिनट धीरे-धीरे टहलें और थोड़ा पानी पिएँ। कैसा लगा?', 'એક મિનિટ ધીમે ધીમે ટહેલો અને થોડું પાણી પીઓ. કેવું લાગ્યું?']) + '</p><p class="pl-feel">' + R.map(function (r, k) { return '<button type="button" data-k="' + k + '">' + span(r[0]) + '</button>'; }).join('') + '</p><p class="pl-ans" role="status"></p><button type="button" class="hx-btn pl-x">' + span(TX.close) + '</button></div>';
      $$('.pl-feel button', d).forEach(function (b) { b.onclick = function () { $('.pl-ans', d).innerHTML = span(R[+b.dataset.k][1]); }; }); $('.pl-x', d).onclick = shut; $('.pl-x', d).focus();
    }
    function shut() { if (d.open) d.close(); }
    d.addEventListener('close', function () { s.stop(); clearTimeout(timer); if (lock) lock.release().catch(function () {}); if (window.speechSynthesis) speechSynthesis.cancel(); if (ac) ac.close(); document.removeEventListener('visibilitychange', vis); document.documentElement.classList.remove('hx-lock'); d.remove(); });
    function vis() { if (document.visibilityState === 'visible') wake(); else if (run && phase !== 'end') pause(); }
    function pause() { run = !run; $('[data-a=pause]', d).innerHTML = span(run ? PAUSE : PLAY); if (run) s.play(); else { s.stop(); if (window.speechSynthesis) speechSynthesis.cancel(); } }
    $('.pl-x', d).onclick = shut; $('[data-a=pause]', d).onclick = pause; $('[data-a=back]', d).onclick = function () { if (i > 0) i--; load(); }; $('[data-a=next]', d).onclick = function () { if (i < q.length - 1) { i++; load(); } else finish(); };
    $('[data-a=turn]', d).onclick = function () { az = (az + 1) % 4; s.look(s.m.view + [0, 45, 90, -40][az]); }; $('[data-a=sound]', d).onclick = function () { sound = !sound; put('hx-sound', sound ? 1 : 2); this.setAttribute('aria-pressed', sound); if (!sound && window.speechSynthesis) speechSynthesis.cancel(); }; $('[data-a=sound]', d).setAttribute('aria-pressed', sound);
    document.addEventListener('visibilitychange', vis); document.documentElement.classList.add('hx-lock'); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); s.play(); wake(); load(); last = performance.now(); step(last);
    d.hx = { stage: s, skip: function (t) { left = t; }, get i() { return i; } }; window.hxPlayer = d;
  }
})();
