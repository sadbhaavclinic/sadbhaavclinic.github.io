/* My progress: reads what the other study tools have saved in this browser. Nothing is sent anywhere. */
(function () {
  var app = document.getElementById('myProgress'); if (!app) return;
  var SUB = { C: 'Cornea', L: 'Lens and cataract', G: 'Glaucoma', R: 'Retina', U: 'Uvea', N: 'Neuro', P: 'Paediatrics and squint', O: 'Oculoplasty', T: 'Trauma', X: 'Optics and refraction', B: 'Basic sciences', Z: 'General and community' };
  var ORDER = 'CLGRUNPOTXBZ'.split(''), DAY = 86400000, V = app.dataset.v;
  var $ = function (i) { return document.getElementById(i); };
  function get(k, d) { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function link(href, x) { var a = el('a', null, x); a.href = href; return a; }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function json(u) { return fetch(u + '?v=' + V).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  function day(t) { return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }

  function render(IDX, FC, PG) {
    var q = get('rpc-q-v1', {}), read = get('rpc-read-v1', {}), fc = (get('rpc-cards-v1', {}).c) || {}, spot = get('rpc-spot-v1', {}), viva = get('rpc-viva-v1', {}),
        hist = get('rpc-hist-v1', []), logb = get('rpc-surgical-logbook-v1', []), now = Date.now(), S = {};
    ORDER.forEach(function (c) { S[c] = { pg: 0, rd: 0, ok: 0, no: 0, seen: 0, all: IDX.ids[c].length, cd: 0, cl: 0, due: 0, wr: 0 }; });
    Object.keys(PG).forEach(function (u) { var s = S[PG[u]]; if (!s) return; s.pg++; if (read[u]) s.rd++; });
    ORDER.forEach(function (c) { IDX.ids[c].forEach(function (x) { var r = q[x[0]]; if (!r) return; var s = S[c]; s.seen++; s.ok += r[0]; s.no += r[1]; if (r[1] > 0 && r[2] < 2) s.wr++; }); });
    var fcAll = 0, fcL = 0, fcD = 0;
    FC.c.forEach(function (c) { fcAll++; var s = S[c.s], x = fc[c.id]; if (s) s.cd++; if (x) { fcL++; if (s) s.cl++; if (x.d <= now) { fcD++; if (s) s.due++; } } });
    var T = { seen: 0, ok: 0, no: 0, rd: 0, pg: 0, wr: 0 };
    ORDER.forEach(function (c) { for (var k in T) T[k] += S[c][k]; });

    var tiles = $('mpTiles'); tiles.innerHTML = '';
    function tile(n, l, href, t) { var d = el('div', 'mp-tile'); d.appendChild(el('b', null, n)); d.appendChild(el('span', null, l)); if (href) d.appendChild(link(href, t)); tiles.appendChild(d); }
    tile(T.seen, 'questions tried, of ' + IDX.n, 'make-my-own-test.html?from=new', 'Try new ones');
    tile(T.ok + T.no ? pct(T.ok, T.ok + T.no) + '%' : '–', 'of answers correct', 'mock-tests.html', 'Mock tests');
    tile(T.wr, 'wrong questions to repeat', 'make-my-own-test.html?from=wrong', 'Repeat them');
    tile(fcD, 'flashcards due now (' + fcL + ' learned of ' + fcAll + ')', 'flashcard-review.html', 'Review cards');
    tile(T.rd, 'pages ticked as read, of ' + T.pg, 'resident-learning-dashboard.html', 'Tick more pages');
    var sp = Object.keys(spot), spk = sp.filter(function (k) { return spot[k] === 1; }).length;
    if (sp.length) tile(spk + '/' + sp.length, 'spot diagnoses right', 'spot-the-diagnosis.html', 'Continue');
    if (Object.keys(viva).length) tile(Object.keys(viva).length, 'viva stations marked', 'viva-hot-seat.html', 'Continue');
    if (logb.length) tile(logb.length, 'operations in your logbook', 'surgical-logbook-cataract-outcome-audit.html', 'Open logbook');

    /* weakest areas: at least 8 answers in the subspecialty, lowest share correct first */
    var weak = ORDER.filter(function (c) { return S[c].ok + S[c].no >= 8; }).sort(function (a, b) { return S[a].ok / (S[a].ok + S[a].no) - S[b].ok / (S[b].ok + S[b].no); }).filter(function (c) { return pct(S[c].ok, S[c].ok + S[c].no) < 80; }).slice(0, 3);
    var W = $('mpWeak'); W.innerHTML = '';
    if (weak.length) {
      W.appendChild(el('p', null, 'Based on your answers so far, spend your next sessions here:'));
      var ol = el('ol');
      weak.forEach(function (c) {
        var li = el('li'); li.appendChild(el('b', null, SUB[c])); li.appendChild(document.createTextNode(' (' + pct(S[c].ok, S[c].ok + S[c].no) + '% correct): '));
        li.appendChild(link('make-my-own-test.html?s=' + c, 'make a test')); li.appendChild(document.createTextNode(' · '));
        li.appendChild(link('resident-learning-dashboard.html?s=' + c, 'pages to read')); ol.appendChild(li);
      });
      W.appendChild(ol);
    } else W.appendChild(el('p', null, T.ok + T.no >= 8 ? 'No clear weak area yet. Answer at least 8 questions in each subspecialty to compare them.' : 'Answer at least 8 questions in a subspecialty, in any mock test or page quiz, and your weakest areas will appear here.'));

    var tb = $('mpSubs'); tb.innerHTML = '';
    ORDER.forEach(function (c) {
      var s = S[c], n = s.ok + s.no, tr = el('tr'), p = pct(s.ok, n), td;
      tr.appendChild(el('th', null, SUB[c])); tr.firstChild.scope = 'row';
      td = el('td'); if (n) { td.appendChild(el('span', p < 60 ? 'cx-bad' : p < 80 ? 'cx-mid' : 'cx-ok', p + '%')); td.appendChild(document.createTextNode(' of ' + n)); } else td.textContent = 'not started'; tr.appendChild(td);
      td = el('td'); if (s.wr) td.appendChild(link('make-my-own-test.html?from=wrong&s=' + c, s.wr)); else td.textContent = '0'; tr.appendChild(td);
      tr.appendChild(el('td', null, s.cl + ' / ' + s.cd)); tr.appendChild(el('td', null, s.rd + ' / ' + s.pg));
      tb.appendChild(tr);
    });

    /* test history, plus results saved before this page existed */
    var known = {}; hist.forEach(function (h) { known[h.id] = 1; });
    Object.keys(IDX.mocks).forEach(function (id) { var o = get('rpc-mock-' + id, null); if (o && o.done && !known[id] && o.ans) hist.push({ id: id, t: IDX.mocks[id][0], p: IDX.mocks[id][1], d: o.t0 || 0, s: o.score, n: o.ans.length, m: o.practice ? 1 : 0 }); });
    hist.sort(function (a, b) { return b.d - a.d; });
    var hb = $('mpHist'); hb.innerHTML = '';
    hist.slice(0, 30).forEach(function (h) {
      var tr = el('tr'), td = el('td'); tr.appendChild(el('td', null, h.d ? day(h.d) : '–'));
      if (/^[a-z0-9\-]+\.html$/i.test(h.p || '')) td.appendChild(link(h.p, h.t)); else td.textContent = h.t; if (h.m) td.appendChild(document.createTextNode(' (practice)')); tr.appendChild(td);
      tr.appendChild(el('td', null, h.s + ' / ' + h.n + ' (' + pct(h.s, h.n) + '%)')); hb.appendChild(tr);
    });
    $('mpHistNone').hidden = !!hist.length; $('mpHistT').hidden = !hist.length;
  }

  /* ---------- backup ---------- */
  var OKKEY = /^rpc[A-Za-z0-9\-_]{0,60}$/, LOG = 'rpc-surgical-logbook-v1', SKIP = { 'rpc-custom-v1': 1, 'rpcClaimClinic': 1, 'rpcCompliance': 1, 'rpcRateBoard': 1 };
  function keys() { var r = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (OKKEY.test(k) && !SKIP[k]) r.push(k); } return r; }
  function say(t, bad) { var m = $('mpMsg'); m.textContent = t; m.className = bad ? 'cx-bad' : 'cx-ok'; }
  $('mpSave').onclick = function () {
    var o = { type: 'rpc-rounds-progress', version: 1, saved: new Date().toISOString(), data: {} }, inc = $('mpLog').checked;
    keys().forEach(function (k) { if (k === LOG && !inc) return; o.data[k] = localStorage.getItem(k); });
    var n = Object.keys(o.data).length; if (!n) { say('There is nothing to back up yet.', true); return; }
    var a = el('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' }));
    a.download = 'rpc-rounds-progress-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    say('Backup file saved. Send it to your other device and restore it there.');
  };
  $('mpFile').onchange = function () {
    var f = this.files[0], inp = this; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var o; try { o = JSON.parse(rd.result); } catch (e) { o = null; }
      inp.value = '';
      if (!o || o.type !== 'rpc-rounds-progress' || !o.data || typeof o.data !== 'object') { say('That is not a progress backup file from this site.', true); return; }
      var n = 0;
      try {
        Object.keys(o.data).forEach(function (k) {
          var v = o.data[k]; if (!OKKEY.test(k) || SKIP[k] || typeof v !== 'string') return;
          localStorage.setItem(k, merge(k, localStorage.getItem(k), v)); n++;
        });
      } catch (e) { say('This browser would not save all of the data (storage full or private mode).', true); return; }
      say('Restored ' + n + ' items and joined them with what was already on this device.'); start();
    };
    rd.readAsText(f);
  };
  /* join two saved copies: never lose progress that exists on only one side */
  function merge(k, a, b) {
    if (a == null) return b;
    var x, y; try { x = JSON.parse(a); y = JSON.parse(b); } catch (e) { return a; }
    if (!x || !y || typeof x !== 'object' || typeof y !== 'object') return a;
    if (k === 'rpc-cards-v1') { x.c = x.c || {}; y.c = y.c || {}; Object.keys(y.c).forEach(function (i) { if (!x.c[i] || y.c[i].d > x.c[i].d) x.c[i] = y.c[i]; }); return JSON.stringify(x); }
    if (k === 'rpc-q-v1') { Object.keys(y).forEach(function (i) { var p = x[i], r = y[i]; if (!p || r[0] + r[1] > p[0] + p[1]) x[i] = r; }); return JSON.stringify(x); }
    if (Array.isArray(x) && Array.isArray(y)) {
      var seen = {}; x.concat(y).forEach(function (i) { seen[(i && typeof i === 'object' && k === LOG && i.id != null) ? 'id' + i.id : JSON.stringify(i)] = i; });
      var out = Object.keys(seen).map(function (i) { return seen[i]; });
      if (k === 'rpc-hist-v1') out.sort(function (p, q) { return p.d - q.d; });
      return JSON.stringify(out);
    }
    if (/^rpc-mock-/.test(k)) return !x.done && y.done ? b : a;
    Object.keys(y).forEach(function (i) {
      if (x[i] === undefined) x[i] = y[i];
      else if (Array.isArray(x[i]) && Array.isArray(y[i])) y[i].forEach(function (z) { if (x[i].indexOf(z) < 0) x[i].push(z); });
    });
    return JSON.stringify(x);
  }
  $('mpWipe').onclick = function () {
    var b = this; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to erase (logbook and skill scores are kept)'; setTimeout(function () { delete b.dataset.sure; b.textContent = 'Erase my progress'; }, 6000); return; }
    keys().forEach(function (k) { if (k !== LOG && !/^rpc-(theme|bigtext|skill-scores-v1)$/.test(k)) localStorage.removeItem(k); });
    localStorage.removeItem('rpc-custom-v1');
    delete b.dataset.sure; b.textContent = 'Erase my progress'; say('Progress on this device has been erased. Your surgical logbook and skill scores were not touched.'); start();
  };
  var cache = null;
  function start() {
    (cache ? Promise.resolve(cache) : Promise.all([json('js/qbank/index.json'), json('js/flashcards.json'), json('js/qbank/pages.json')])).then(function (r) {
      cache = r; render(r[0], r[1], r[2]); $('mpLoad').hidden = true; $('mpBody').hidden = false;
    }).catch(function () { $('mpLoad').textContent = 'Could not load your progress page. Please check your connection and reload.'; });
  }
  start();
})();
