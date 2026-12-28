/* Yoga and Pranayam pages: language switch, health ticks (kept only until the tab is closed), one pose at a time, breath circle. */
(function () {
  var root = document.documentElement, d = document, all = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  function cur() { var l = root.getAttribute('data-sl'); return l === 'hi' || l === 'gu' ? l : 'en'; }
  function paint() { all('.yo-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === cur())); }); }
  all('.yo-lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      var keep = null, top = 0;
      all('.yo-pose,.yo h2,.yo p,.yo-sn li').some(function (x) { var r = x.getBoundingClientRect(); if (r.height && r.bottom > 120) { keep = x.tagName === 'P' ? x.parentNode : x; top = keep.getBoundingClientRect().top; return true; } });
      root.setAttribute('data-sl', b.dataset.l); root.lang = b.dataset.l;
      try { localStorage.setItem('sg-lang', b.dataset.l); } catch (e) {}
      paint(); if (keep && window.pageYOffset > 300) window.scrollBy(0, keep.getBoundingClientRect().top - top);
    });
  });
  if (/[?&]lang=(en|hi|gu)/.test(location.search)) { try { localStorage.setItem('sg-lang', cur()); } catch (e) {} }
  paint();

  // health ticks
  var KEY = 'yo-health', on = [];
  try { on = (sessionStorage.getItem(KEY) || '').split(',').filter(Boolean); } catch (e) {}
  function apply() {
    all('.yo-health input').forEach(function (i) { i.checked = on.indexOf(i.value) >= 0; });
    all('.yo-pose').forEach(function (p) {
      var skip = false; all('.yo-note', p).forEach(function (n) { var show = on.indexOf(n.dataset.c) >= 0; n.hidden = !show; if (show && n.classList.contains('no')) skip = true; });
      p.classList.toggle('skip', skip);
    });
    all('.yo-hres .on').forEach(function (x) { x.hidden = !on.length; });
    all('.yo-n').forEach(function (x) { x.hidden = !on.length; x.textContent = on.length; });
  }
  all('.yo-health input').forEach(function (i) {
    i.addEventListener('change', function () {
      on = on.filter(function (x) { return x !== i.value; }); if (i.checked) on.push(i.value);
      try { sessionStorage.setItem(KEY, on.join(',')); } catch (e) {} apply();
    });
  });
  apply();
  window.addEventListener('pageshow', function (e) { if (e.persisted) { try { on = (sessionStorage.getItem(KEY) || '').split(',').filter(Boolean); } catch (x) {} apply(); } });

  // one pose at a time; poses marked "leave out" are not shown
  var dlg = d.querySelector('.yo-dlg'), go = d.querySelector('[data-go]');
  if (dlg && go) {
    if (!dlg.showModal) go.hidden = true;
    var list = [], at = 0, box = dlg.querySelector('.yo-poses'), end = dlg.querySelector('.end'), bk = dlg.querySelector('[data-p]'), nx = dlg.querySelector('[data-n]');
    var show = function () {
      var fin = at >= list.length; box.textContent = ''; end.hidden = !fin; nx.hidden = fin; bk.disabled = at === 0;
      dlg.querySelector('.ct').textContent = fin ? '' : (at + 1) + ' / ' + list.length;
      if (!fin) { var c = list[at].cloneNode(true); c.removeAttribute('id'); box.appendChild(c); } dlg.scrollTop = 0;
    };
    go.addEventListener('click', function () {
      list = all('.yo-poses:not(.one)', go.closest('section')).reduce(function (a, o) { return a.concat(all('.yo-pose', o)); }, []).filter(function (p) { return !p.classList.contains('skip'); });
      at = 0; show(); dlg.showModal();
    });
    nx.addEventListener('click', function () { at++; show(); }); bk.addEventListener('click', function () { if (at) at--; show(); });
    dlg.querySelector('[data-x]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' && at < list.length) { at++; show(); } if (e.key === 'ArrowLeft' && at) { at--; show(); } });
  }

  // breath circle
  var pc = d.querySelector('.yo-pace');
  if (pc) {
    var ball = pc.querySelector('.ring i'), say = all('[data-s]', pc), btn = pc.querySelector('[data-pace]'), tin = 3, tout = 4, t = null, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var word = function (n) { say.forEach(function (s) { s.hidden = +s.dataset.s !== n; }); };
    var size = function (k, sec) { ball.style.transition = still ? 'none' : 'transform ' + sec + 's ease-in-out'; ball.style.transform = 'scale(' + k + ')'; };
    var inn = function () { word(1); size(1, tin); t = setTimeout(out, tin * 1000); }, out = function () { word(2); size(.4, tout); t = setTimeout(inn, tout * 1000); };
    var stop = function () { clearTimeout(t); t = null; word(0); size(.4, .6); lab(0); }, lab = function (n) { all('[data-w]', btn).forEach(function (s) { s.hidden = +s.dataset.w !== n; }); };
    btn.addEventListener('click', function () { if (t) stop(); else { lab(1); inn(); } });
    all('.opt button', pc).forEach(function (b) { b.addEventListener('click', function () { tin = +b.dataset.in; tout = +b.dataset.out; all('.opt button', pc).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); if (t) { clearTimeout(t); inn(); } }); });
    d.addEventListener('visibilitychange', function () { if (d.hidden && t) stop(); });
  }
})();
