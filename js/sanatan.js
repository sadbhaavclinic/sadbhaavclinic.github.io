/* Sanatan Gyan Corner: language switch (kept on this device) and the finder on the main page. */
(function () {
  var root = document.documentElement, KEY = 'sg-lang', LANGS = ['en', 'hi', 'gu'];
  function cur() { var l = root.getAttribute('data-sl'); return LANGS.indexOf(l) < 0 ? 'en' : l; }
  function set(l) {
    // keep the entry being read in the same place on the screen
    var keep = null, top = 0;
    [].some.call(document.querySelectorAll('.sg-item, .sg-group, .sg h2, .sg-read>p, .sg-shloka, .sg-read>ul'), function (x) {
      var r = x.getBoundingClientRect(); if (r.bottom > 140) { keep = x; top = r.top; return true; }
    });
    root.setAttribute('data-sl', l); root.lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    paint();
    if (keep && window.pageYOffset > 300) window.scrollBy(0, keep.getBoundingClientRect().top - top);
  }
  function paint() {
    var l = cur();
    document.querySelectorAll('.sg-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    var q = document.getElementById('sg-q');
    if (q) { q.placeholder = q.getAttribute('data-' + l); if (q.value) find(); }
  }
  document.querySelectorAll('.sg-lang button').forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.l); }); });

  var q = document.getElementById('sg-q'), out = document.getElementById('sg-hits'), data = null, asked = false;
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function load() {
    if (asked) return; asked = true;
    fetch(q.dataset.index).then(function (r) { return r.json(); }).then(function (d) { data = d; find(); }).catch(function () { asked = false; });
  }
  function find() {
    var s = norm(q.value.trim()), i = LANGS.indexOf(cur()); out.textContent = '';
    if (s.length < 2 || !data) return;
    var hits = data.items.map(function (x) {
      var best = 9; x[1].forEach(function (n) { var k = norm(n).indexOf(s); if (k >= 0) best = Math.min(best, k === 0 ? 0 : 1); });
      if (best === 9 && x[2] && norm(x[2]).indexOf(s) >= 0) best = 2;
      return [best, x];
    }).filter(function (h) { return h[0] < 9; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 12);
    hits.forEach(function (h) {
      var p = data.pages[h[1][0].split('#')[0]], li = document.createElement('li'), a = document.createElement('a'), m = document.createElement('small');
      a.href = h[1][0].replace(/^([^#]+)/, '$1.html'); a.textContent = h[1][1][i]; m.textContent = p[i]; a.appendChild(m); li.appendChild(a); out.appendChild(li);
    });
    if (!hits.length) { var li = document.createElement('li'); li.textContent = q.getAttribute('data-none-' + cur()); out.appendChild(li); }
  }
  // festival year: what usually falls in the present month, copied from the page itself
  var now = document.getElementById('sg-next');
  if (now) {
    var ul = now.querySelector('ul'), m = String(new Date().getMonth() + 1);
    document.querySelectorAll('.sg-item[data-m]').forEach(function (x) {
      if (x.dataset.m.split(' ').indexOf(m) < 0) return;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#' + x.id; a.innerHTML = x.querySelector('h3').innerHTML; li.appendChild(a); ul.appendChild(li);
    });
    now.hidden = !ul.children.length;
  }
  if (q) { q.addEventListener('focus', load); q.addEventListener('input', function () { load(); find(); }); }
  paint();
})();
