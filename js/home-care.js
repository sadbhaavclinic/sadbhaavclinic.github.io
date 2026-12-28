/* Caring for Someone at Home: language switch, ticks kept on this device, turning times in the daily chart, print. */
(function () {
  var root = document.documentElement, page = document.querySelector('.hc'); if (!page) return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function all(s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); }
  function lang(l) {
    if (l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', l);
    root.lang = l;
    all('.hc-lang button', function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
  }
  lang(root.getAttribute('data-sl') || 'en');
  all('.hc-lang button', function (b) { b.addEventListener('click', function () {
    lang(b.dataset.l); put('sg-lang', b.dataset.l);
    if (/[?&]lang=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
  }); });

  var key = 'hc-' + page.dataset.slug, kept = (get(key) || '').split(',');
  all('.hc-ticks input', function (c) {
    c.checked = kept.indexOf(c.dataset.c) > -1;
    c.addEventListener('change', function () { var k = []; all('.hc-ticks input', function (x) { if (x.checked) k.push(x.dataset.c); }); put(key, k.join(',')); });
  });

  var start = document.getElementById('hc-start'); if (!start) return;
  var gap = document.getElementById('hc-gap'), names = document.getElementById('hc-names').content;
  function hour(h) { h %= 24; return (h % 12 || 12) + (h < 12 ? ' am' : ' pm'); }
  function row(tr, cells) { while (tr.children.length > 1) tr.removeChild(tr.lastChild); cells.forEach(function (c) { tr.appendChild(c); }); }
  function draw() {
    var order = ['l', 'b', 'r'].filter(function (p) { return !document.querySelector('[data-skip="' + p + '"]').checked; });
    var n = 24 / gap.value, times = [], pos = [], i, th, td, btn = document.querySelector('[data-print]'), ok = order.length > 1;
    document.getElementById('hc-warn').hidden = ok; btn.disabled = !ok;
    document.getElementById('hc-sheet').parentNode.hidden = !ok; if (!ok) return;
    for (i = 0; i < n; i++) {
      th = document.createElement('th'); th.textContent = hour(+start.value + i * gap.value); times.push(th);
      td = document.createElement('td'); td.appendChild(names.querySelector('[data-p="' + order[i % order.length] + '"]').cloneNode(true)); pos.push(td);
    }
    row(document.getElementById('hc-times'), times); row(document.getElementById('hc-pos'), pos);
    all('#hc-sheet tbody tr:not(#hc-pos)', function (tr) { row(tr, pos.map(function () { return document.createElement('td'); })); });
  }
  [start, gap].forEach(function (s) { s.addEventListener('change', draw); });
  all('[data-skip]', function (c) { c.addEventListener('change', draw); });
  draw();
  document.querySelector('[data-print]').addEventListener('click', function () {
    var st = document.createElement('style'); st.textContent = '@page{size:A4 landscape;margin:10mm}'; document.head.appendChild(st);
    document.body.classList.add('pc'); window.print(); document.body.classList.remove('pc'); st.remove();
  });
})();
