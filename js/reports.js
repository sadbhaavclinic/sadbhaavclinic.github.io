/* Understand Your Reports: the form, the result card and the saved list. Limits: js/reports-rules.js. Texts: js/reports-data.js (made by build_reports.py).
   Nothing typed here leaves the browser: no form is sent, nothing goes into the address, and saving uses localStorage key ur-list only. */
(function () {
  var R = window.RPT, D = window.RPT_DATA, U = D && D.ui, root = document.documentElement, $ = function (id) { return document.getElementById(id); };
  if (!R || !D || !$('ur-tool')) return;
  var LS = ['en', 'hi', 'gu'], cur = null, last = null, wipe = 0;
  function lang() { var l = root.getAttribute('data-sl'); return l === 'hi' ? 1 : l === 'gu' ? 2 : 0; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tri(t, tag) { tag = tag || 'span'; return t.map(function (x, i) { return '<' + tag + ' class="l-' + LS[i] + '" lang="' + LS[i] + '">' + esc(x) + '</' + tag + '>'; }).join(''); }
  function fill(t, o) { return t.map(function (x) { return x.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }); }
  function all(s, f, w) { Array.prototype.forEach.call((w || document).querySelectorAll(s), f); }
  function radio(n) { var x = document.querySelector('input[name="ur-' + n + '"]:checked'); return x ? x.value : ''; }
  function ico(n) { return '<span class="fa-solid ' + n + '" aria-hidden="true"></span>'; }
  function fmt(v, big) { v = Math.round(v * 100) / 100; return big ? v.toLocaleString('en-IN') : String(v); }

  // ----- language -----
  function setLang(l) {
    if (l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', l);
    root.lang = l; all('.ur-lang button', function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    tests(); all('#ur-in select', function (s) { opts(s); });
  }
  all('.ur-lang button', function (b) { b.addEventListener('click', function () {
    setLang(b.dataset.l); try { localStorage.setItem('sg-lang', b.dataset.l); } catch (e) {}
    if (/[?&]lang=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
  }); });

  // ----- step 2: the list of tests -----
  function tests() {
    var s = $('ur-test'), v = s.value, l = lang(), h = '<option value="">' + esc(U.pick[l]) + '</option>';
    Object.keys(D.g).forEach(function (g) {
      h += '<optgroup label="' + esc(D.g[g].n[l]) + '">' + Object.keys(D.t).filter(function (k) { return D.t[k].g === g; }).map(function (k) { return '<option value="' + k + '">' + esc(D.t[k].n[l]) + '</option>'; }).join('') + '</optgroup>';
    });
    s.innerHTML = h; s.value = v;
  }
  function opts(s) { // dropdown answers: the option text cannot hold three languages at once
    var v = s.value, l = lang(); if (!s.dataset.o) return;
    s.innerHTML = '<option value="">' + '…' + '</option>' + s.dataset.o.split(',').map(function (k, i) { return '<option value="' + i + '">' + esc(U[k][l]) + '</option>'; }).join(''); s.value = v;
  }
  function wrap(id, inner) { return '<div class="ur-f" id="ur-f-' + id + '">' + inner + '<p class="ur-err" role="alert" hidden></p></div>'; }
  function box(id, label, cls) { return '<div class="ur-b"><label for="ur-' + id + '">' + tri(label) + '</label><input id="ur-' + id + '" type="text" inputmode="decimal" autocomplete="off" class="' + (cls || '') + '" maxlength="14"></div>'; }
  function show() {
    var t = $('ur-test').value, X = R.T[t], d = D.t[t], h = '', n = $('ur-note');
    cur = t; clear(); $('ur-out').hidden = true; $('ur-s3').classList.toggle('hid', !t); n.hidden = !(t && d.o);
    if (!t) return;
    if (d.o) n.innerHTML = tri(d.o);
    if (X.opt) h += wrap('val', '<label for="ur-val">' + tri(U.res) + '</label><select id="ur-val" data-o="' + X.opt.join(',') + '"></select>');
    else if (X.two) h += wrap('val', '<div class="ur-pair">' + box('val', U.sys, 'big') + '<b aria-hidden="true">/</b>' + box('val2', U.dia, 'big') + '<em>mmHg</em></div>');
    else h += wrap('val', '<div class="ur-pair">' + box('val', U.val, 'big') + (X.u.length > 1
      ? '<div class="ur-b"><label for="ur-unit">' + tri(U.unit) + '</label><select id="ur-unit">' + '<option value="">…</option>' + X.u.map(function (u, i) { return '<option value="' + i + '">' + esc(u[0]) + '</option>'; }).join('') + '</select></div>'
      : '<em>' + esc(X.u[0][0]) + '</em>') + '</div>');
    (X.q || []).forEach(function (q) {
      h += wrap('q-' + q, '<p class="ur-lb" id="ur-l-q-' + q + '">' + tri(U['q_' + q]) + '</p><div class="ur-seg" role="radiogroup" aria-labelledby="ur-l-q-' + q + '">' + [['y', 'yes'], ['n', 'no'], ['u', 'unsure']].map(function (o) { return '<label><input type="radio" name="ur-q-' + q + '" value="' + o[0] + '"><span>' + tri(U[o[1]]) + '</span></label>'; }).join('') + '</div>');
    });
    if (X.lab) h += '<details class="ur-lab"><summary>' + tri(U.lab) + '</summary><p>' + tri(U.labh) + '</p>' + wrap('lab', '<div class="ur-pair">' + box('lo', U.from) + box('hi', U.to) + '</div>') + '</details>';
    $('ur-in').innerHTML = h; all('#ur-in select', opts);
  }
  $('ur-test').addEventListener('change', show);

  // ----- step 1 -----
  function age() { var a = R.num($('ur-age').value); return a >= 0 && a <= 120 ? a : NaN; }
  function pregOn() { var a = age(); return radio('sex') === 'f' && a >= 12 && a <= 55; }
  function who() { $('ur-f-preg').classList.toggle('hid', !pregOn()); }
  $('ur-age').addEventListener('input', who); all('input[name="ur-sex"]', function (x) { x.addEventListener('change', who); });
  // an old result must not stay beside changed answers
  $('ur-tool').addEventListener('input', function () { $('ur-out').hidden = true; });

  // ----- errors -----
  function clear() { all('.ur-err', function (p) { p.hidden = true; }); all('.ur-f.bad', function (f) { f.classList.remove('bad'); }); }
  var bad;
  function err(id, k) { var f = $('ur-f-' + id), p = f.querySelector('.ur-err'); p.innerHTML = tri(U[k]); p.hidden = false; f.classList.add('bad'); if (!bad) bad = f; }

  function read() {
    clear(); bad = null;
    var t = cur, X = t && R.T[t], c = { age: age(), sex: radio('sex'), preg: false, q: {} }, o = { t: t, c: c, u: 0 };
    if (isNaN(c.age)) err('age', 'e_age');
    if (!c.sex) err('sex', 'e_sex');
    if (pregOn()) { if (!radio('preg')) err('preg', 'e_preg'); c.preg = radio('preg') === 'y'; }
    if (!t) { err('test', 'e_test'); return null; }
    if (X.opt) { if ($('ur-val').value === '') err('val', 'e_res'); else o.raw = +$('ur-val').value; }
    else {
      o.raw = R.num($('ur-val').value);
      if (X.two) o.raw2 = R.num($('ur-val2').value);
      if (isNaN(o.raw) || (X.two && isNaN(o.raw2))) err('val', 'e_val');
      else if (X.two && o.raw <= o.raw2) err('val', 'e_bp');
      else if (X.u.length > 1) { if ($('ur-unit').value === '') err('val', 'e_unit'); else o.u = +$('ur-unit').value; }
    }
    (X.q || []).forEach(function (q) { c.q[q] = radio('q-' + q); if (!c.q[q]) err('q-' + q, 'e_q'); });
    if (X.lab && ($('ur-lo').value.trim() || $('ur-hi').value.trim())) {
      var lo = $('ur-lo').value.trim() ? R.num($('ur-lo').value) : 0, hi = $('ur-hi').value.trim() ? R.num($('ur-hi').value) : Infinity;
      var a = lo * X.u[o.u][1] + (X.u[o.u][2] || 0), b = hi * X.u[o.u][1] + (X.u[o.u][2] || 0);
      // the printed range has to be possible in this unit
      if (isNaN(lo) || isNaN(hi) || !(lo < hi) || a > X.bar[1] || b < X.bar[0]) { err('lab', 'e_lab'); $('ur-f-lab').closest('details').open = true; } else o.lab = [lo, hi];
    }
    if (bad) { bad.scrollIntoView({ block: 'center' }); var i = bad.querySelector('input,select'); if (i) i.focus({ preventScroll: true }); return null; }
    return o;
  }

  function work(o) { // stored entry -> judged result
    var X = R.T[o.t], c = { age: o.c.age, sex: o.c.sex, preg: o.c.preg, q: o.c.q || {} };
    if (X.opt) { var j0 = R.judge(o.t, o.raw, c); j0.c = c; return j0; }
    var v = R.base(o.t, o.raw, o.u), U0 = X.u[o.u], lab = o.lab && o.lab.map(function (x) { return x === null ? Infinity : x * U0[1] + (U0[2] || 0); });
    // the lab range is compared in the lab's own unit, so rounding cannot move a border value
    var inl = lab && o.raw >= o.lab[0] && (o.lab[1] === null || o.raw <= o.lab[1]);
    if (lab) lab = inl ? [Math.min(lab[0], v), Math.max(lab[1], v)] : v >= lab[0] && v <= lab[1] ? [v + 1e-6, Infinity] : lab;
    var j = R.judge(o.t, v, c, o.raw2, lab); j.v = v; j.c = c; return j;
  }
  function text(t, k) { return D.t[t].b[k] || D.g[D.t[t].g].s[k] || U[k]; }
  function shown(o) { var X = R.T[o.t]; return X.opt ? tri(U[X.opt[o.raw]]) : X.two ? fmt(o.raw) + '/' + fmt(o.raw2) + ' mmHg' : fmt(o.raw, X.big && o.u === 0) + ' ' + esc(X.u[o.u][0]); }

  function doubt(o, d) {
    var X = R.T[o.t], h = '<div class="ur-card lv-q"><h2>' + ico('fa-circle-question') + tri(U.d_t) + '</h2><div class="ur-body"><p>' + tri(d.why === 'unit' ? fill(U.d_unit, { v: fmt(o.raw), u: X.two ? 'mmHg' : X.u[o.u][0] }) : U['d_' + d.why]) + '</p>';
    if (d.fits.length) h += '<p><b>' + tri(U.d_fit) + '</b></p><p class="ur-acts">' + d.fits.map(function (i) { return '<button type="button" class="ur-go" data-fit="' + i + '">' + fmt(o.raw) + ' ' + esc(X.u[i][0]) + '</button>'; }).join('') + '</p>';
    h += '<p class="ur-real">' + tri(U.d_real) + '</p></div></div>';
    put(h);
    all('[data-fit]', function (b) { b.addEventListener('click', function () { $('ur-unit').value = b.dataset.fit; run(); }); }, $('ur-out'));
  }
  function put(h) { var x = $('ur-out'); x.innerHTML = h; x.hidden = false; x.scrollIntoView({ block: 'start' }); x.focus({ preventScroll: true }); }
  function span(a, b, big) { return a === null ? fill(U.upto, { b: fmt(b, big) }) : b === null || b === Infinity ? fill(U.above, { a: fmt(a, big) }) : fill(U.range, { a: fmt(a, big), b: fmt(b, big) }); }

  function run() {
    var o = read(); if (!o) return;
    var X = R.T[o.t], d = null;
    if (X.two) { if (o.raw < X.lim[0] || o.raw > X.lim[1] || o.raw2 < X.lim2[0] || o.raw2 > X.lim2[1]) d = { why: 'unit', fits: [] }; }
    else if (!X.opt) d = R.doubt(o.t, o.raw, o.u);
    if (d) { doubt(o, d); return; }
    last = o; card(o);
  }
  $('ur-go').addEventListener('click', run);
  $('ur-tool').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type === 'text' && cur) run(); });

  var ICON = ['fa-circle-check', 'fa-calendar-check', 'fa-user-doctor', 'fa-phone', 'fa-truck-medical'];
  function call(n, t) { return '<a class="ur-call" href="tel:' + n + '">' + ico('fa-phone') + '<b>' + n + '</b>' + tri(t) + '</a>'; }
  function card(o) {
    var X = R.T[o.t], D0 = D.t[o.t], g = D.g[D0.g], j = work(o), h = '', u0 = X.u && X.u[0][0];
    h += '<div class="ur-card lv-' + j.level + '"><h2>' + ico(ICON[j.level]) + tri(U['L' + j.level]) + '</h2><div class="ur-body">';
    h += '<p class="ur-val"><span>' + tri(D0.n) + '</span><b>' + shown(o) + '</b>' + (o.u ? '<small>= ' + fmt(j.v, X.big) + ' ' + esc(u0) + '</small>' : '') + '</p>';
    if (j.level === 4) h += '<p class="ur-calls">' + call('112', U.em) + call('108', U.amb) + '</p>';
    if (X.bar) {
      var us = R.usual(o.t, j.c), at = Math.max(0.5, Math.min(99.5, (j.v - X.bar[0]) / (X.bar[1] - X.bar[0]) * 100)), judged = !/^(child|baby|inlab|kout|preg)$/.test(j.key);
      if (us && judged) h += '<div class="ur-bar" aria-hidden="true"><i style="left:' + at.toFixed(1) + '%"></i><div>' + R.strips(o.t, j.c).map(function (s) { return '<span class="b' + s[0] + '" style="width:' + s[1].toFixed(2) + '%"></span>'; }).join('') + '</div></div>';
      h += '<p class="ur-used">' + (us && judged ? tri(U.used) + ': <b>' + tri(span(us[0], us[1], X.big)) + ' ' + esc(u0) + '</b>' : tri(U.nousual)) + '</p>';
      if (o.lab) h += '<p class="ur-used">' + tri(U.labr) + ': <b>' + tri(span(o.lab[0] || null, o.lab[1], X.big && o.u === 0)) + ' ' + esc(X.u[o.u][0]) + '</b></p>';
    }
    h += '<p class="ur-say">' + tri(text(o.t, j.key)) + '</p>';
    h += '<h3>' + tri(U.todo) + '</h3><p>' + tri(U['A' + j.level]) + '</p>';
    h += '<div class="ur-red"><h3>' + tri(U.red) + '</h3><ul>' + g.r.map(function (x) { return '<li>' + tri(x) + '</li>'; }).join('') + '</ul></div>';
    h += '<h3>' + tri(U.what) + '</h3><p>' + tri(D0.w) + '</p><h3>' + tri(U.tip) + '</h3><p>' + tri(D0.t) + '</p>';
    if (D0.o) h += '<h3>' + tri(U.know) + '</h3><p>' + tri(D0.o) + '</p>';
    var care = D.care[o.t] || D.care[D0.g];
    if (care) h += '<h3>' + tri(U.more) + '</h3><ul class="ur-more">' + care.map(function (x) { return '<li><a href="' + x[0] + '">' + tri(x[1]) + '</a></li>'; }).join('') + '</ul>';
    h += '<p class="ur-fine"><b>' + tri(U.disc1) + '</b> ' + tri(U.disc2) + '</p></div>';
    h += '<div class="ur-save"><div class="ur-pair"><div class="ur-b"><label for="ur-who">' + tri(U.who) + '</label><input id="ur-who" type="text" maxlength="30" autocomplete="off"></div><div class="ur-b"><label for="ur-date">' + tri(U.date) + '</label><input id="ur-date" type="date" max="' + today() + '" value="' + today() + '"></div></div><p class="ur-acts"><button type="button" class="ur-go" id="ur-sv">' + tri(U.save) + '</button><button type="button" class="ur-alt" id="ur-pr">' + tri(U.print) + '</button><button type="button" class="ur-alt" id="ur-ag">' + tri(U.again) + '</button></p><p id="ur-svd" role="status"></p></div></div>';
    put(h);
    $('ur-pr').addEventListener('click', function () { printing('card'); });
    $('ur-ag').addEventListener('click', function () { $('ur-test').value = ''; show(); $('ur-test').scrollIntoView({ block: 'center' }); $('ur-test').focus({ preventScroll: true }); });
    $('ur-sv').addEventListener('click', function () {
      var l = load(), x = { t: o.t, u: o.u, raw: o.raw, c: o.c, w: $('ur-who').value.trim(), d: $('ur-date').value || today() };
      if (o.raw2 !== undefined) x.raw2 = o.raw2; if (o.lab) x.lab = o.lab;
      l.push(x); var ok = store(l); $('ur-svd').innerHTML = tri(ok ? U.saved : U.nosave); if (ok) { this.disabled = true; list(); }
    });
  }
  function printing(w) { document.body.setAttribute('data-ur-print', w); window.print(); document.body.removeAttribute('data-ur-print'); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  // ----- saved list -----
  function load() { try { var l = JSON.parse(localStorage.getItem('ur-list') || '[]'); return Array.isArray(l) ? l.filter(function (x) { return x && R.T[x.t] && x.c; }) : []; } catch (e) { return []; } }
  function store(l) { try { if (l.length) localStorage.setItem('ur-list', JSON.stringify(l)); else localStorage.removeItem('ur-list'); return true; } catch (e) { return false; } }
  function list() {
    var l = load(), x = $('ur-list'), ord = Object.keys(D.t); x.hidden = !l.length; if (!l.length) { x.innerHTML = ''; return; }
    var r = l.map(function (o, i) { return [o, i]; }).sort(function (a, b) { return a[0].w < b[0].w ? -1 : a[0].w > b[0].w ? 1 : ord.indexOf(a[0].t) - ord.indexOf(b[0].t) || (a[0].d < b[0].d ? -1 : a[0].d > b[0].d ? 1 : a[1] - b[1]); });
    x.innerHTML = '<h2>' + tri(U.list) + '</h2><p>' + tri(U.listh) + '</p><div class="ur-scroll"><table><thead><tr>' + ['c_who', 'c_test', 'date', 'c_res', 'c_adv'].map(function (k) { return '<th>' + tri(U[k]) + '</th>'; }).join('') + '<th class="np"></th></tr></thead><tbody>' + r.map(function (p) {
      var o = p[0], j = work(o); return '<tr><td>' + esc(o.w || '') + '</td><td>' + tri(D.t[o.t].n) + '</td><td>' + esc(String(o.d).split('-').reverse().join('-')) + '</td><td><b>' + shown(o) + '</b></td><td><span class="ur-tag t' + j.level + '">' + tri(U['L' + j.level]) + '</span></td><td class="np"><button type="button" data-del="' + p[1] + '">' + tri(U.del) + '</button></td></tr>';
    }).join('') + '</tbody></table></div><p class="ur-fine">' + tri(U.disc1) + '</p><p class="ur-acts np"><button type="button" class="ur-alt" id="ur-lp">' + tri(U.print) + '</button><button type="button" class="ur-alt" id="ur-da">' + tri(U.delall) + '</button></p>';
    all('[data-del]', function (b) { b.addEventListener('click', function () { var n = load(); n.splice(+b.dataset.del, 1); store(n); list(); }); }, x);
    $('ur-lp').addEventListener('click', function () { printing('list'); });
    $('ur-da').addEventListener('click', function () { if (Date.now() - wipe < 5000) { store([]); list(); } else { wipe = Date.now(); this.innerHTML = tri(U.sure); } });
  }

  $('ur-tool').hidden = false; setLang(LS[lang()]); who(); show(); list();
})();
