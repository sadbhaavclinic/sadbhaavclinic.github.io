/* Season by Season: language switch, this month, find the standing water, fever day, ticks kept on this device, print one part. */
(function () {
  var root = document.documentElement, page = document.querySelector('.ss'); if (!page) return;
  var LANGS = ['en', 'hi', 'gu'], redo = [];
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function all(s, r) { return Array.prototype.slice.call((r || page).querySelectorAll(s)); }
  function cur() { var i = LANGS.indexOf(root.getAttribute('data-sl')); return i < 0 ? 0 : i; }
  function press(list, on) { list.forEach(function (b) { b.setAttribute('aria-pressed', String(b === on)); }); }

  function lang(l) {
    if (l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', l);
    root.lang = l; all('.ss-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    redo.forEach(function (f) { f(); });
  }
  all('.ss-lang button').forEach(function (b) { b.addEventListener('click', function () {
    lang(b.dataset.l); put('sg-lang', b.dataset.l);
    if (/[?&]lang=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
  }); });

  /* this month */
  var mo = document.getElementById('ss-mo');
  if (mo) {
    var mb = all('.ss-mb button', mo), ma = all('article', mo);
    var month = function (n) { press(mb, mb[n]); ma.forEach(function (a, i) { a.classList.toggle('now', i === n); }); };
    mb.forEach(function (b, i) { b.addEventListener('click', function () { month(i); }); });
    mo.classList.add('on'); month(new Date().getMonth());
  }

  /* find the standing water */
  var ho = document.getElementById('ss-ho');
  if (ho) {
    var hb = all('.pic button', ho), hl = all('li', ho);
    var spot = function (n) { press(hb, hb[n]); hb[n].classList.add('seen'); hl.forEach(function (a, i) { a.classList.toggle('now', i === n); }); };
    hb.forEach(function (b, i) { b.addEventListener('click', function () { spot(i); }); });
    hl[0].parentNode.setAttribute('aria-live', 'polite'); ho.classList.add('on'); spot(0);
  }

  /* fever day: the day it began is day 1 */
  var ago = document.getElementById('ss-ago');
  if (ago) {
    var ab = all('button', ago), day = 0, out = document.getElementById('ss-day'), rows = all('.ss-fd li');
    var SAY = ['Today is day {n} of the fever.', 'आज बुखार का दिन {n} है।', 'આજે તાવનો દિવસ {n} છે.'];
    var LATE = ['Today is day 8 or later.', 'आज आठवाँ दिन या उसके बाद है।', 'આજે આઠમો દિવસ કે તે પછી છે.'];
    var show = function () {
      if (!day) return; out.textContent = day > 7 ? LATE[cur()] : SAY[cur()].replace('{n}', day);
      rows.forEach(function (r) { var p = r.dataset.d.replace('+', '-99').split('-'), a = +p[0], z = +(p[1] || p[0]); r.classList.toggle('now', day >= a && day <= z); });
    };
    ab.forEach(function (b) { b.addEventListener('click', function () { day = +b.dataset.n; press(ab, b); show(); }); });
    ago.hidden = false; redo.push(show);
  }

  /* ticks, saved by position */
  var boxes = all('.ss-c input'), key = 'ss-c-' + page.dataset.slug, saved = (get(key) || '').split(',');
  function keep() { put(key, boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.dataset.c; }).join(',')); }
  boxes.forEach(function (b) { b.checked = saved.indexOf(b.dataset.c) >= 0; b.addEventListener('change', keep); });
  all('[data-clear]').forEach(function (b) { b.addEventListener('click', function () { boxes.forEach(function (x) { x.checked = false; }); keep(); }); });

  /* print only the part the button is in */
  all('[data-print]').forEach(function (b) { b.addEventListener('click', function () {
    var s = b.closest('section'); s.classList.add('ss-me'); root.classList.add('ss-one'); window.print();
    setTimeout(function () { s.classList.remove('ss-me'); root.classList.remove('ss-one'); }, 500);
  }); });

  lang(LANGS[cur()]);
})();
