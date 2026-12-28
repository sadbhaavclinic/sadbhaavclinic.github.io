/* 21-Day Family Habits: language switch, magnets and ticks kept on this device, chart names, print. Built pages: _dev/tools/build_family_habits.py */
(function () {
  var root = document.documentElement, page = document.querySelector('.fh'); if (!page) return;
  function get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  function each(s, f, r) { Array.prototype.forEach.call((r || page).querySelectorAll(s), f); }
  function lang(l, save) {
    if (l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', l);
    root.lang = l; if (save) put('sg-lang', l);
    each('.fh-lang button', function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
  }
  each('.fh-lang button', function (b) { b.addEventListener('click', function () { lang(b.dataset.l, true); }); });
  lang(root.getAttribute('data-sl') || 'en', /[?&]lang=(en|hi|gu)/.test(location.search));

  /* ---- the 21 days ---- */
  var clr = page.querySelector('.fh-clr');
  if (clr) {
    var done = get('fh-days-v1', {});
    var draw = function () {
      var next = 0, any = false;
      each('.fh-d', function (d) {
        var n = d.dataset.n, on = !!done[n]; any = any || on; if (!on && !next) next = n;
        d.classList.toggle('done', on); d.querySelector('.fh-did').setAttribute('aria-pressed', String(on));
      });
      each('.fh-mg', function (m) { m.classList.toggle('on', !!done[m.dataset.m]); m.classList.toggle('nx', any && m.dataset.m === next); });
      clr.hidden = !any; clr.classList.remove('s');
    };
    var open = function (id) { var d = /^#day-\d+$/.test(id) && page.querySelector(id); if (d) { d.open = true; d.scrollIntoView(); } };
    page.addEventListener('click', function (ev) {
      var a = ev.target.closest('a[href^="#day-"]'), b = ev.target.closest('.fh-did');
      if (a) { ev.preventDefault(); ev.stopPropagation(); open(a.getAttribute('href')); page.querySelector(a.getAttribute('href') + ' summary').focus({ preventScroll: true }); }
      if (b) { if (done[b.dataset.did]) delete done[b.dataset.did]; else done[b.dataset.did] = 1; put('fh-days-v1', JSON.stringify(done)); draw(); }
    });
    clr.addEventListener('click', function () { if (!clr.classList.contains('s')) { clr.classList.add('s'); return; } done = {}; put('fh-days-v1', '{}'); draw(); });
    draw(); if (location.hash) open(location.hash);
  }

  /* ---- the chart ---- */
  var pv = page.querySelector('.fh-pv');
  if (pv) {
    var pp = pv.firstElementChild, names = get('fh-names-v1', []);
    var fit = function () {
      var st = getComputedStyle(pv), w = pv.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight), k = Math.min(1, w / pp.offsetWidth);
      pp.style.transform = 'scale(' + k + ')'; pv.style.height = Math.ceil(pp.offsetHeight * k + parseFloat(st.paddingTop) * 2) + 'px';
    };
    var fill = function () {
      var list = names.map(function (x) { return String(x || '').trim(); }).filter(Boolean), n = Math.max(4, list.length);
      each('.fh-sheet[data-c="21"] tr', function (tr) { each('.k,.nm', function (c, i) { c.classList.toggle('off', i >= n); if (c.classList.contains('nm')) c.textContent = list[i] || ''; }, tr); });
      each('.ob', function (o) { each('.nm', function (c, i) { c.textContent = list[i] || ''; }, o); });
    };
    each('[data-nm]', function (i) {
      i.value = names[i.dataset.nm] || '';
      i.addEventListener('input', function () { names[i.dataset.nm] = i.value; put('fh-names-v1', JSON.stringify(names)); fill(); });
    });
    var pick = function (v) { each('.fh-sheet', function (s) { s.hidden = s.dataset.c !== v; }); };
    each('[name=c]', function (r) { if (/[?&]c=own/.test(location.search)) r.checked = r.value === 'own'; if (r.checked) pick(r.value); r.addEventListener('change', function () { pick(r.value); }); });
    page.querySelector('[data-print]').addEventListener('click', function () { window.print(); });
    fill(); fit(); addEventListener('resize', fit);
  }
})();
