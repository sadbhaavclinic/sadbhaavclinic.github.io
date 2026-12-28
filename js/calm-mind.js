/* Calm Mind pages (Dec 2026). Nothing typed or ticked here leaves the reader's device. */
(function () {
  var d = document, root = d.documentElement;
  function all(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function cur() { var l = root.getAttribute('data-sl'); return l === 'hi' || l === 'gu' ? l : 'en'; }
  function pick(en, hi, gu) { return { en: en, hi: hi, gu: gu }[cur()]; }
  var onLang = [];
  function paint() { all('.cm-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === cur())); }); onLang.forEach(function (f) { f(); }); }
  function keep(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  all('.cm-lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', b.dataset.l);
      root.lang = b.dataset.l; keep('sg-lang', b.dataset.l); paint();
    });
  });
  if (/[?&]lang=(en|hi|gu)/.test(location.search)) keep('sg-lang', cur());

  /* breathing lotus */
  all('.cm-pace').forEach(function (box) {
    var lot = box.querySelector('.lotus.live'), n = box.querySelector('.n'), btn = box.querySelector('[data-pace]');
    var tin = 4, tout = 6, on = false, timer = 0, end = 0;
    function say(i) { all('[data-s]', box).forEach(function (x) { x.hidden = +x.dataset.s !== i; }); }
    function lab(i) { all('[data-w]', btn).forEach(function (x) { x.hidden = +x.dataset.w !== i; }); }
    function phase(inn) {
      if (inn && Date.now() > end) { stop(3); return; }
      var left = inn ? tin : tout, k = 1;
      say(inn ? 1 : 2);
      lot.style.setProperty('--t', left + 's'); lot.style.setProperty('--o', inn ? 1 : 0);
      n.textContent = k;
      timer = setInterval(function () { k++; if (k > left) { clearInterval(timer); phase(!inn); } else n.textContent = k; }, 1000);
    }
    function stop(s) { on = false; clearInterval(timer); lab(0); say(s || 0); n.innerHTML = '&nbsp;'; lot.style.setProperty('--t', '2s'); lot.style.setProperty('--o', .55); }
    function start() { on = true; end = Date.now() + 5 * 60000; lab(1); lot.style.setProperty('--t', '1s'); lot.style.setProperty('--o', 0); say(0); n.innerHTML = '&nbsp;'; timer = setTimeout(function () { phase(true); }, 1200); }
    btn.addEventListener('click', function () { if (on) stop(); else start(); });
    all('.opt button', box).forEach(function (b) {
      b.addEventListener('click', function () { tin = +b.dataset.in; tout = +b.dataset.out; all('.opt button', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); if (on) { stop(); start(); } });
    });
    d.addEventListener('visibilitychange', function () { if (d.hidden && on) stop(); });
  });

  /* five senses, one step at a time */
  all('.cm-senses').forEach(function (box) {
    var li = all('li', box), i = 0, nx = box.querySelector('[data-next]'), ag = box.querySelector('[data-again]');
    box.classList.add('step');
    function show() { li.forEach(function (x, j) { x.classList.toggle('on', j === i); }); nx.hidden = i === li.length - 1; ag.hidden = i !== li.length - 1; }
    box.querySelector('ol').setAttribute('aria-live', 'polite');
    nx.addEventListener('click', function () { i++; show(); if (nx.hidden) ag.focus(); }); ag.addEventListener('click', function () { i = 0; show(); nx.focus(); }); show();
  });

  /* one worry */
  all('.cm-worry').forEach(function (box) {
    all('[data-c]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        all('[data-c]', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        all('[data-a]', box).forEach(function (x) { x.hidden = x.dataset.a !== b.dataset.c; });
      });
    });
  });

  /* bedtime: waking time minus the hours of sleep for the age */
  all('.cm-bed').forEach(function (box) {
    var wake = box.querySelector('#cb-wake'), out = box.querySelector('.out');
    function clock(m) {
      m = (m + 2880) % 1440; var h = Math.floor(m / 60), t = (h % 12 || 12) + ':' + ('0' + m % 60).slice(-2);
      if (cur() === 'en') return t + (h < 12 ? ' am' : ' pm');
      var p = h < 4 || h >= 20 ? pick('', 'रात', 'રાત્રે') : h < 12 ? pick('', 'सुबह', 'સવારે') : h < 16 ? pick('', 'दोपहर', 'બપોરે') : pick('', 'शाम', 'સાંજે');
      return p + ' ' + t;
    }
    function calc() {
      var v = /^(\d\d):(\d\d)/.exec(wake.value), r = box.querySelector('input[type=radio]:checked'); if (!v || !r) { out.textContent = ''; return; }
      var w = +v[1] * 60 + +v[2], late = w - r.dataset.min * 60, a = r.dataset.max ? clock(w - r.dataset.max * 60) : '', b = clock(late), c = clock(late - 30);
      out.textContent = '';
      var s = d.createElement('strong'), p = d.createElement('span');
      s.textContent = a ? pick('Be asleep between ' + a + ' and ' + b, a + ' से ' + b + ' के बीच सो जाएँ', a + 'થી ' + b + ' વચ્ચે ઊંઘી જાઓ') : pick('Be asleep by ' + b, b + ' तक सो जाएँ', b + ' સુધીમાં ઊંઘી જાઓ');
      p.textContent = pick('Phone and television off by ' + c + ' at the latest.', 'फ़ोन और टीवी ज़्यादा से ज़्यादा ' + c + ' तक बंद।', 'ફોન અને ટીવી મોડામાં મોડું ' + c + ' સુધીમાં બંધ.');
      out.appendChild(s); out.appendChild(p);
    }
    box.addEventListener('input', calc); box.addEventListener('change', calc); onLang.push(calc); calc();
  });

  /* two-week phone plan */
  all('.cm-plan').forEach(function (box) {
    var c = all('input', box), got = d.querySelector('.cm-got'), a = (get('cm-plan') || '').split(',');
    function show() { var n = c.filter(function (x) { return x.checked; }).length; got.textContent = n ? pick(n + ' of ' + c.length + ' done', c.length + ' में से ' + n + ' हो गए', c.length + 'માંથી ' + n + ' થઈ ગયા') : ''; }
    c.forEach(function (x) { x.checked = a.indexOf(x.dataset.i) > -1; x.addEventListener('change', function () { keep('cm-plan', c.filter(function (y) { return y.checked; }).map(function (y) { return y.dataset.i; }).join(',')); show(); }); });
    onLang.push(show); show();
  });
  all('[data-print]').forEach(function (b) { b.addEventListener('click', function () { root.classList.add('cm-print'); window.print(); }); });
  window.addEventListener('afterprint', function () { root.classList.remove('cm-print'); });

  /* a Gita thought for the day: changes at midnight, the same for everyone */
  all('.cm-day').forEach(function (box) { var k = all(':scope > div', box), t = new Date(), i = Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5) % k.length; k.forEach(function (x, j) { x.hidden = j !== i; }); });
  paint();
})();
