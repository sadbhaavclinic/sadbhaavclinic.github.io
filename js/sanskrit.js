/* Sanskrit course: language and reading-help switches, exercises, tracing pad, progress (kept on this device), revision test. */
(function () {
  var root = document.documentElement, page = document.querySelector('.sn'); if (!page) return;
  var LANGS = ['en', 'hi', 'gu'], slug = page.dataset.slug;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function cur() { var l = root.getAttribute('data-sl'); return LANGS.indexOf(l) < 0 ? 'en' : l; }
  var TX = {
    ok: ['Correct.', 'सही।', 'સાચું.'], no: ['Not yet. Try again.', 'अभी नहीं। फिर से कोशिश कीजिए।', 'હજી નહીં. ફરી પ્રયત્ન કરો.'],
    look: ['Look again at: ', 'इसे फिर देखिए: ', 'આ ફરી જુઓ: '], few: ['A word is missing.', 'एक शब्द छूट गया है।', 'એક શબ્દ રહી ગયો છે.'], many: ['There is a word too many.', 'एक शब्द ज़्यादा है।', 'એક શબ્દ વધારે છે.'],
    m: ['The word needs its final म् or the dot: ', 'शब्द के अंत में म् या बिंदु चाहिए: ', 'શબ્દના છેડે મ્ કે ટપકું જોઈએ: '], h: ['The two dots (visarga) are missing: ', 'विसर्ग (:) छूट गया है: ', 'વિસર્ગ (:) રહી ગયો છે: '],
    order: ['The pieces are right, the order is not.', 'टुकड़े सही हैं, क्रम नहीं।', 'ટુકડા સાચા છે, ક્રમ નહીં.'], clear: ['Clear', 'मिटाएँ', 'ભૂંસો'], next: ['Next word', 'अगला शब्द', 'આગલો શબ્દ'], hide: ['Hide the guide', 'नमूना छिपाएँ', 'નમૂનો સંતાડો'], show: ['Show the guide', 'नमूना दिखाएँ', 'નમૂનો બતાવો'],
    cover: ['Hide it and write', 'छिपाइए और लिखिए', 'સંતાડો અને લખો'], again: ['Look again', 'फिर देखिए', 'ફરી જુઓ'],
    kb: ['Sanskrit keyboard', 'संस्कृत कीबोर्ड', 'સંસ્કૃત કીબોર્ડ'], right: ['right', 'सही', 'સાચા']
  };
  function tx(k) { return TX[k][LANGS.indexOf(cur())]; }
  function el(t, c, s) { var x = document.createElement(t); if (c) x.className = c; if (s) x.textContent = s; if (t === 'button') x.type = 'button'; return x; }

  // ----- switches
  var relabel = [];
  function rhOn() { var r = root.getAttribute('data-rh'); return r ? r !== 'off' : !(cur() === 'gu' && page.hasAttribute('data-late')); }
  function paint() {
    var l = cur(); document.querySelectorAll('.sn-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    document.querySelectorAll('.sn-bar .sn-rh').forEach(function (b) { b.setAttribute('aria-pressed', String(rhOn())); });
    relabel.forEach(function (f) { f(); });
  }
  document.querySelectorAll('.sn-lang button').forEach(function (b) { b.addEventListener('click', function () {
    var keep = null, top = 0;
    [].some.call(page.querySelectorAll('h2,.sn-s>div,.sn-q,.sn section>p,.sn li,.sn tr'), function (x) { var r = x.getBoundingClientRect(); if (r.height && r.bottom > 90) { keep = x.closest('section') === x.parentNode && x.tagName === 'P' ? x.parentNode : x; top = keep.getBoundingClientRect().top; return true; } });
    root.setAttribute('data-sl', b.dataset.l); root.lang = b.dataset.l; put('sg-lang', b.dataset.l); paint();
    if (keep && window.pageYOffset > 300) window.scrollBy(0, keep.getBoundingClientRect().top - top);
  }); });
  document.querySelectorAll('.sn-bar .sn-rh').forEach(function (b) { b.addEventListener('click', function () { var v = rhOn() ? 'off' : 'on'; root.setAttribute('data-rh', v); put('sn-rh', v); paint(); }); });

  // ----- progress: sn-p = {slug: {q: [question keys], c: [tick numbers]}}
  var P = {}; try { P = JSON.parse(get('sn-p') || '{}') || {}; } catch (e) {}
  function mine() { var x = P[slug] = P[slug] || {}; x.q = x.q || []; x.c = x.c || []; return x; }
  function save() { put('sn-p', JSON.stringify(P)); }
  var isTest = !!document.getElementById('sn-test');

  // ----- checking
  function norm(s) {
    s = s.normalize('NFC').replace(/[\u0A81-\u0AEF]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x180); });
    s = s.replace(/[\u200c\u200d]/g, '').replace(/[।॥.,?!|'"’‘“”]/g, ' ').replace(/:/g, 'ः').replace(/\s+/g, ' ').trim();
    s = s.replace(/म्(?= |$)/g, 'ं');
    return s.replace(/ङ्(?=[कखगघ])/g, 'ं').replace(/ञ्(?=[चछजझ])/g, 'ं').replace(/ण्(?=[टठडढ])/g, 'ं').replace(/न्(?=[तथदध])/g, 'ं').replace(/म्(?=[पफबभ])/g, 'ं');
  }
  function same(a, b) { return a.split(' ').sort().join(' ') === b.split(' ').sort().join(' '); }
  function hint(v, a) {
    var x = v.split(' '), y = a.split(' ');
    if (x.length < y.length) return tx('few'); if (x.length > y.length) return tx('many');
    var left = y.slice(), bad = x.filter(function (w) { var i = left.indexOf(w); if (i < 0) return true; left.splice(i, 1); return false; });
    if (!bad.length) return tx('no'); var w = bad[0];
    if (left.indexOf(w + 'ं') >= 0) return tx('m') + w; if (left.indexOf(w + 'ः') >= 0) return tx('h') + w;
    return tx('look') + w;
  }
  function mark(q, ok, msg) {
    var f = q.querySelector('.sn-fb'); f.className = 'sn-fb ' + (ok ? 'y' : 'n'); f.textContent = ok ? tx('ok') : msg || tx('no');
    if (!ok) { q.dataset.miss = 1; return; }
    q.classList.add('ok'); if (q._ok) q._ok(); var w = q.querySelector('.sn-why'); if (w) w.hidden = false;
    if (isTest) score(); else { var m = mine(); if (m.q.indexOf(q.dataset.k) < 0) { m.q.push(q.dataset.k); save(); } }
  }
  var KEYS = ['अ आ इ ई उ ऊ ऋ ए ऐ ओ औ', 'ा ि ी ु ू ृ े ै ो ौ ् ं ः ऽ', 'क ख ग घ ङ च छ ज झ ञ', 'ट ठ ड ढ ण त थ द ध न', 'प फ ब भ म य र ल व श ष स ह'], pad = null, target = null;
  function keyboard(q, inp) {
    if (!pad) {
      pad = el('div', 'sn-k'); pad.setAttribute('role', 'group');
      relabel.push(function () { pad.setAttribute('aria-label', tx('kb')); });
      KEYS.forEach(function (r) { var d = el('div'); r.split(' ').forEach(function (k) { var b = el('button', '', /[\u093e-\u094d\u0902\u0903]/.test(k) ? '\u25cc' + k : k); b.dataset.v = k; d.appendChild(b); }); pad.appendChild(d); });
      var d = el('div'); [['\u2423', ' '], ['\u232b', '']].forEach(function (k) { var b = el('button', '', k[0]); b.dataset.v = k[1]; b.setAttribute('aria-label', k[1] ? 'Space' : 'Delete'); b.style.minWidth = '84px'; d.appendChild(b); }); pad.appendChild(d);
      pad.addEventListener('mousedown', function (e) { e.preventDefault(); });
      pad.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !target) return; var a = target.selectionStart, z = target.selectionEnd, v = target.value, k = b.dataset.v;
        if (!k && a === z) a = Math.max(0, a - 1);
        target.value = v.slice(0, a) + k + v.slice(z); target.setSelectionRange(a + k.length, a + k.length);
      });
      pad.setAttribute('aria-label', tx('kb'));
    }
    target = inp; if (pad.parentNode !== q.querySelector('.sn-qb')) q.querySelector('.sn-in').after(pad);
  }
  page.querySelectorAll('.sn-q').forEach(function (q) {
    var t = q.dataset.t, A = q.dataset.a.split('|');
    if (!isTest && mine().q.indexOf(q.dataset.k) >= 0) q.classList.add('ok');
    if (t === 'C') q.querySelectorAll('.sn-o button').forEach(function (b) { b.addEventListener('click', function () {
      var ok = b.dataset.v === A[0]; q.querySelectorAll('.sn-o button').forEach(function (x) { x.classList.remove('bad', 'good'); }); b.classList.add(ok ? 'good' : 'bad'); mark(q, ok);
    }); });
    if (t === 'T' || t === 'D') {
      var i = q.querySelector('input'); var go = function () {
        var v = norm(i.value); if (!v) { i.focus(); return; }
        var N = A.map(norm), ok = N.some(function (a) { return same(v, a); }); mark(q, ok, hint(v, N[0]));
      };
      if (t === 'D') {  // dictation: the line is hidden while you write, "look again" brings it back
        var dl = q.querySelector('.sn-dl'), hb = q.querySelector('.sn-hide'), cover = function (h) { q.classList.toggle('cov', h); dl.setAttribute('aria-hidden', String(h)); name(); }, name = function () { hb.textContent = tx(q.classList.contains('cov') ? 'again' : 'cover'); };
        hb.addEventListener('click', function () { var h = !q.classList.contains('cov'); cover(h); if (h) i.focus(); else i.blur(); });
        i.addEventListener('focus', function () { cover(true); }); relabel.push(name); name(); q._reset = function () { cover(false); }; q._ok = function () { cover(false); };
      }
      i.addEventListener('focus', function () { keyboard(q, i); }); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); }); q.querySelector('.sn-go').addEventListener('click', go);
    }
    if (t === 'B') {
      var slot = q.querySelector('.sn-slot'), used = [];
      var draw = function () { slot.textContent = ''; used.forEach(function (b, n) { var x = el('button', '', b.dataset.v); x.addEventListener('click', function () { used.splice(n, 1); draw(); }); slot.appendChild(x); }); q.querySelectorAll('.sn-o button').forEach(function (b) { b.classList.toggle('used', used.indexOf(b) >= 0); }); };
      q.querySelectorAll('.sn-o button').forEach(function (b) { b.addEventListener('click', function () { var n = used.indexOf(b); if (n < 0) used.push(b); else used.splice(n, 1); draw(); }); });
      q.querySelector('.sn-x').addEventListener('click', function () { used = []; draw(); q.querySelector('.sn-fb').textContent = ''; });
      q.querySelector('.sn-go').addEventListener('click', function () {
        if (!used.length) return; var v = used.map(function (b) { return b.dataset.v; }), s = v.slice().sort().join() === A.slice().sort().join(), ok = q.dataset.m === 'free' ? s : v.join() === A.join();
        mark(q, ok, s ? tx('order') : '');
      });
      q._reset = function () { used = []; draw(); };
    }
  });
  page.querySelectorAll('.sn-c input').forEach(function (c) {
    var n = +c.dataset.c; c.checked = mine().c.indexOf(n) >= 0;
    c.addEventListener('change', function () { var m = mine(); m.c = m.c.filter(function (x) { return x !== n; }); if (c.checked) m.c.push(n); save(); });
  });

  // ----- tracing pad
  page.querySelectorAll('.sn-l').forEach(function (box) {
    var W = box.dataset.w.split('|'), n = 0, guide = true, lines = [], cv = el('canvas'), row = el('div', 'sn-row'), nx = el('button'), cl = el('button', 'g'), hd = el('button', 'g'), g = cv.getContext('2d'), on = false;
    cv.setAttribute('role', 'img'); row.append(nx, cl, hd); box.append(cv, row);
    function draw() {
      var w = cv.clientWidth, h = cv.clientHeight, r = window.devicePixelRatio || 1; if (!w) return;
      if (cv.width !== Math.round(w * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
      g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
      var s = 124; g.font = s + 'px "Tiro Sanskrit",serif'; var m = g.measureText(W[n]).width; if (m > w - 40) { s = s * (w - 40) / m; g.font = s + 'px "Tiro Sanskrit",serif'; m = g.measureText(W[n]).width; }
      var y = h / 2 + s * .28; g.strokeStyle = '#E8820C'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y - s * .635); g.lineTo(w, y - s * .635); g.stroke();
      if (guide) { g.fillStyle = '#B7CFCE'; g.fillText(W[n], (w - m) / 2, y); }
      g.strokeStyle = '#12292B'; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round';
      lines.forEach(function (L) { g.beginPath(); L.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); if (L.length === 1) g.lineTo(L[0][0] + .1, L[0][1]); g.stroke(); });
      cv.setAttribute('aria-label', W[n]);
    }
    function at(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    cv.addEventListener('pointerdown', function (e) { on = true; cv.setPointerCapture(e.pointerId); lines.push([at(e)]); draw(); });
    cv.addEventListener('pointermove', function (e) { if (on) { lines[lines.length - 1].push(at(e)); draw(); } });
    ['pointerup', 'pointercancel'].forEach(function (k) { cv.addEventListener(k, function () { on = false; }); });
    cl.addEventListener('click', function () { lines = []; draw(); }); nx.addEventListener('click', function () { n = (n + 1) % W.length; lines = []; draw(); });
    hd.addEventListener('click', function () { guide = !guide; label(); draw(); });
    function label() { nx.textContent = tx('next'); cl.textContent = tx('clear'); hd.textContent = tx(guide ? 'hide' : 'show'); }
    relabel.push(label); label(); draw(); window.addEventListener('resize', draw); if (document.fonts) document.fonts.load('124px "Tiro Sanskrit"', W[0]).then(draw);
  });

  // ----- main page: progress lines and "continue"
  var go = document.querySelector('.sn-go-on'), last = null;
  document.querySelectorAll('.sn-les a').forEach(function (a) {
    var m = P[a.dataset.p]; if (!m) return; var d = ((m.q || []).length + (m.c || []).length) / +a.dataset.n; a.querySelector('.pr i').style.width = Math.min(100, d * 100) + '%';
    if (d > 0) last = d < 1 ? a : (a.parentNode.nextElementSibling && a.parentNode.nextElementSibling.querySelector('a')) || a;
  });
  if (go && last) { go.hidden = false; go.querySelector('a').href = last.getAttribute('href'); go.querySelector('.sn-gn').innerHTML = last.querySelector('b').innerHTML; }

  // ----- revision test
  function score() { var s = document.getElementById('sn-sc'), v = page.querySelectorAll('.sn-q:not([hidden])'), n = 0; v.forEach(function (q) { if (q.classList.contains('ok') && !q.dataset.miss) n++; }); s.textContent = n + ' / ' + v.length + ' ' + tx('right'); }
  if (isTest) {
    var up = document.getElementById('sn-up'), hold = document.getElementById('sn-test'), all = [].slice.call(hold.children), done = 1;
    for (var n = 1; n <= 20; n++) if (Object.keys(P).some(function (k) { return k.indexOf('sanskrit-lesson-' + n + '-') === 0 && (P[k].q || []).length > 2; })) done = n;
    if (up.querySelector('option[value="' + Math.max(done, 1) + '"]')) up.value = Math.max(done, 1);
    var fresh = function () {
      var pool = all.filter(function (q) { return +q.dataset.f >= 1 && +q.dataset.f <= +up.value; }); all.forEach(function (q) { q.hidden = true; });
      for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
      pool.slice(0, 12).forEach(function (q, i) {
        q.hidden = false; q.classList.remove('ok'); delete q.dataset.miss; q.querySelector('.sn-n').textContent = i + 1; q.querySelector('.sn-fb').textContent = ''; var w = q.querySelector('.sn-why'); if (w) w.hidden = true;
        var d = q.querySelector('details'); if (d) d.open = false; var x = q.querySelector('input'); if (x) x.value = ''; q.querySelectorAll('.good,.bad').forEach(function (b) { b.classList.remove('good', 'bad'); }); if (q._reset) q._reset(); hold.appendChild(q);
      }); score();
    };
    up.addEventListener('change', fresh); document.getElementById('sn-new').addEventListener('click', fresh); fresh(); relabel.push(score);
  }
  paint();
})();
