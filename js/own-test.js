/* Make my own test: builds a test from js/qbank/*.json (made by _dev/tools/build_banks.py) and runs it with js/mocktest.js. */
(function () {
  var app = document.getElementById('ownTest'); if (!app) return;
  var SUB = { C: 'Cornea', L: 'Lens and cataract', G: 'Glaucoma', R: 'Retina', U: 'Uvea', N: 'Neuro', P: 'Paediatrics and squint', O: 'Oculoplasty', T: 'Trauma', X: 'Optics and refraction', B: 'Basic sciences', Z: 'General and community' };
  var ORDER = 'CLGRUNPOTXBZ'.split(''), SKEY = 'rpc-custom-v1', PKEY = 'rpc-custom-prefs';
  var $ = function (i) { return document.getElementById(i); };
  var IDX = null, A = {}, run = $('otRun'), setup = $('otSetup'), msg = $('otMsg');
  function get(k, d) { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var pref = get(PKEY, { lv: 'P', s: ORDER.slice(), src: 'all', n: 25, t: 60 });
  var qp = new URLSearchParams(location.search);
  if (/^[PTMA]$/.test(qp.get('level') || '')) pref.lv = qp.get('level');
  if (qp.get('s')) { var w = qp.get('s').split('').filter(function (c) { return SUB[c]; }); if (w.length) pref.s = w; }
  if (/^(all|new|wrong)$/.test(qp.get('from') || '')) pref.src = qp.get('from');

  /* a question stays in the "got wrong" pile until it is answered correctly twice in a row */
  function pick(id) {
    var r = A[id];
    if (pref.src === 'new') return !r;
    if (pref.src === 'wrong') return !!r && r[1] > 0 && r[2] < 2;
    return true;
  }
  function ids(c) { return IDX.ids[c].filter(function (x) { return x[1].indexOf(pref.lv) >= 0 && pick(x[0]); }).map(function (x) { return x[0]; }); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function draw() {
    A = get('rpc-q-v1', {});
    var tot = 0;
    ORDER.forEach(function (c) {
      var n = ids(c).length, b = app.querySelector('[data-s="' + c + '"]'), on = pref.s.indexOf(c) >= 0;
      b.setAttribute('aria-pressed', String(on)); b.querySelector('small').textContent = n;
      if (on) tot += n;
    });
    $('otLv').value = pref.lv; $('otSrc').value = pref.src; $('otN').value = String(pref.n); $('otT').value = String(pref.t);
    var m = Math.min(pref.n, tot);
    msg.textContent = tot ? tot + ' question' + (tot > 1 ? 's' : '') + ' match your choice. Your test will have ' + m + (pref.t ? ' and last ' + Math.max(1, Math.round(m * pref.t / 60)) + ' minutes.' : ', with no time limit.') :
      pref.src === 'wrong' ? 'Nothing here yet. Questions you get wrong in any mock test, page quiz or custom test will collect here.' : 'No questions match. Choose more subspecialties or change the filter.';
    $('otGo').disabled = !tot; $('otPr').disabled = !tot;
    var old = get(SKEY, null), r = $('otResume');
    r.hidden = !(old && old.D && old.S && !old.S.done);
    if (!r.hidden) r.textContent = 'Resume your unfinished test (' + old.S.ans.filter(function (a) { return a !== null; }).length + '/' + old.D.q.length + ' answered)';
  }

  function launch(D, opt) {
    setup.hidden = true; run.hidden = false; run.innerHTML = '';
    var box = document.createElement('div'); run.appendChild(box);
    opt.onSave = function (S) { put(SKEY, { D: D, S: S }); };
    opt.onExit = function () { run.hidden = true; setup.hidden = false; draw(); setup.scrollIntoView({ block: 'start' }); };
    window.RPCMock(box, D, opt);
    app.scrollIntoView({ block: 'start' });
  }
  function go(practice) {
    var by = {}, want = [];
    /* share the places fairly: take one from each chosen subspecialty in turn */
    pref.s.forEach(function (c) { var l = shuffle(ids(c)); if (l.length) by[c] = l; });
    var keys = shuffle(Object.keys(by));
    while (want.length < pref.n && keys.length) keys.slice().forEach(function (c) {
      if (want.length >= pref.n) return;
      want.push([c, by[c].pop()]);
      if (!by[c].length) keys.splice(keys.indexOf(c), 1);
    });
    msg.textContent = 'Loading questions…';
    var need = {}; want.forEach(function (w) { need[w[0]] = 1; });
    Promise.all(Object.keys(need).map(function (c) {
      return fetch('js/qbank/' + c + '.json?v=' + app.dataset.v).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (l) { need[c] = {}; l.forEach(function (q) { need[c][q.i] = q; }); });
    })).then(function () {
      var qs = shuffle(want).map(function (w) { var q = need[w[0]][w[1]]; return q && { q: q.q, o: q.o, a: q.a, e: q.e, w: q.w, p: q.p, l: q.l, lt: q.lt, t: SUB[w[0]] }; }).filter(Boolean);
      var t = pref.t || 60;
      var names = pref.s.length === ORDER.length ? 'mixed' : pref.s.map(function (c) { return SUB[c]; }).join(', ');
      launch({ id: 'custom', title: 'My own test: ' + names, minutes: Math.max(1, qs.length * t / 60), scoring: $('otNeet').checked ? 'neet' : 'plain', q: qs }, { auto: practice || !pref.t ? 'practice' : 'timed' });
    }).catch(function () { msg.textContent = 'Could not load the questions. Please check your connection and try again.'; });
  }

  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-s]');
    if (b) { var i = pref.s.indexOf(b.dataset.s); if (i >= 0) pref.s.splice(i, 1); else pref.s.push(b.dataset.s); put(PKEY, pref); draw(); }
  });
  $('otAll').onclick = function () { pref.s = ORDER.slice(); put(PKEY, pref); draw(); };
  $('otNone').onclick = function () { pref.s = []; put(PKEY, pref); draw(); };
  [['otLv', 'lv'], ['otSrc', 'src'], ['otN', 'n'], ['otT', 't']].forEach(function (x) {
    $(x[0]).onchange = function () { pref[x[1]] = x[1] === 'n' || x[1] === 't' ? +this.value : this.value; put(PKEY, pref); draw(); };
  });
  $('otGo').onclick = function () { go(false); };
  $('otPr').onclick = function () { go(true); };
  $('otResume').onclick = function () { var o = get(SKEY, null); if (o) launch(o.D, { resume: o.S }); };
  fetch('js/qbank/index.json?v=' + app.dataset.v).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) { IDX = d; setup.hidden = false; draw(); })
    .catch(function () { msg.textContent = 'Could not load the question list. Please check your connection and reload.'; });
})();
