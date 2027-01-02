/* Daily Life Hacks: pictures on the cards, language, search, saved hacks, today's hack, the leaving check and the full-screen player.
   Saved hacks stay on this device only (localStorage lh-fav). */
(function () {
  var root = document.documentElement, page = document.querySelector('.lh'); if (!page || !window.LH) return;
  var U = JSON.parse(document.getElementById('lh-ui').textContent), LN = ['en', 'hi', 'gu'];
  function $(s, r) { return (r || page).querySelector(s); }
  function all(s, r) { return [].slice.call((r || page).querySelectorAll(s)); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function cur() { var i = LN.indexOf(root.getAttribute('data-sl')); return i < 0 ? 0 : i; }
  function word(k) { return U[k].map(function (t, i) { var s = document.createElement('span'); s.className = 'l-' + LN[i]; s.lang = LN[i]; s.textContent = t; return s.outerHTML; }).join(''); }
  function text(el) { var s = el.querySelector('.l-' + LN[cur()]); return (s || el).textContent; }
  var cards = all('.lh-g .lh-c'), LOOK = {};
  all('.lh-g').forEach(function (g) { LOOK[g.id.slice(2)] = [g.dataset.w, g.dataset.f]; all('.lh-c', g).forEach(function (c) { c.g = g; }); });

  /* small still pictures */
  all('.lh-i').forEach(function (s) { var a = s.dataset.i.split(':'), z = /^(car|scooter|gas|rider)$/.test(a[0]) ? 104 : /^(suitcase|washer|phone|tiffin|pot|geyser)$/.test(a[0]) ? 88 : 76;
    s.innerHTML = '<svg viewBox="' + [-z / 2, -z / 2, z, z].join(' ') + '" aria-hidden="true"><g stroke="#1B1A3B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' + LH.S[a[0]](a[1]) + '</g></svg>'; });

  /* ---------- motion ---------- */
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, still = calm, live = [], big = null, last = 0, busy = false;
  function make(box, sc, q, ms) { var p = new LH.Player(box, sc, q, ms); p.box = box; p.at = 0; if (still) p.frame(.88, 0); return p; }
  function tick(now) {
    busy = false; var dt = Math.min(80, now - last), sec = now / 1000;
    if (dt >= 30 || !last) { last = now; if (big) big.run(dt, sec); else if (!still) live.forEach(function (p) { p.step(dt, sec); }); }
    wake();
  }
  function wake() { if (!busy && !document.hidden && (big ? big.on : !still && live.length)) { busy = true; requestAnimationFrame(tick); } }
  document.addEventListener('visibilitychange', function () { last = 0; wake(); });
  function show(box) { if (!box.pl) { var c = box.closest('.lh-c'), g = box.dataset.g || c.g.id.slice(2); box.pl = make(box, box.dataset.s || c.dataset.s, LOOK[g], 6500); } if (live.indexOf(box.pl) < 0) live.push(box.pl); wake(); }
  function hide(box) { var i = live.indexOf(box.pl); if (i >= 0) live.splice(i, 1); }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) show(x.target); else hide(x.target); }); }, { rootMargin: '60px' }) : { observe: show };
  io.observe($('.lh-stage'));
  var mb = $('[data-motion]'); function motion() { mb.innerHTML = word(still ? 'go' : 'stop'); if (still) live.forEach(function (p) { p.frame(.88, 0); }); last = 0; wake(); } motion();
  mb.addEventListener('click', function () { still = !still; motion(); });

  /* ---------- saved ---------- */
  var fav = (get('lh-fav') || '').split(' ').filter(function (i) { return document.getElementById(i); });
  function heart(c) { var b = document.createElement('button'); b.type = 'button'; b.className = 'lh-s'; b.innerHTML = '<i class="fa-solid fa-heart" aria-hidden="true"></i><span class="sr-only">' + word('save') + '</span>'; b.dataset.id = c.dataset.id || c.id; b.addEventListener('click', function () { flip(b.dataset.id); }); c.appendChild(b); }
  function paint() { all('.lh-s').forEach(function (b) { b.setAttribute('aria-pressed', String(fav.indexOf(b.dataset.id) >= 0)); }); $('[data-fav] b').textContent = fav.length || ''; if (big) $('[data-h]').setAttribute('aria-pressed', String(fav.indexOf(big.c.id) >= 0)); }
  function flip(id) { var i = fav.indexOf(id); if (i < 0) fav.push(id); else fav.splice(i, 1); put('lh-fav', fav.join(' ')); paint(); if (only) filter(); }
  cards.forEach(function (c) { heart(c); var v = $('.lh-v', c); io.observe(v); v.addEventListener('click', function () { open(c, shown(), false); }); });

  /* ---------- search and saved list ---------- */
  var inp = $('.lh-q input'), fb = $('[data-fav]'), msg = $('.lh-msg'), only = false;
  function shown() { return page.classList.contains('find') ? cards.filter(function (c) { return c.classList.contains('hit'); }) : cards; }
  function filter() {
    var w = inp.value.trim().toLowerCase().split(/\s+/).filter(Boolean), on = only || w.length > 0, n = 0;
    page.classList.toggle('find', on); fb.setAttribute('aria-pressed', String(only));
    all('.lh-g').forEach(function (g) { g.classList.remove('hit'); });
    if (on) cards.forEach(function (c) { var s = c.find || (c.find = c.textContent.toLowerCase() + ' ' + c.id + ' ' + c.g.querySelector('h2').textContent.toLowerCase()), ok = (!only || fav.indexOf(c.id) >= 0) && w.every(function (x) { return s.indexOf(x) >= 0; }); c.classList.toggle('hit', ok); if (ok) { n++; c.g.classList.add('hit'); } });
    msg.hidden = !on || n > 0; if (!msg.hidden) msg.innerHTML = word(only && !w.length ? 'nofav' : 'none');
  }
  inp.addEventListener('input', function () { filter(); top(); });
  /* On a phone only the search row of the bar stays in view, just under the site header. */
  var barEl = $('.lh-bar'), nav = document.querySelector('.sticky-top, .navbar');
  function place() { var h = nav ? nav.offsetHeight : 0, q = $('.lh-q'); barEl.style.setProperty('--bt', (h - Math.max(0, q.offsetTop - 8)) + 'px'); }
  place(); window.addEventListener('resize', place);
  function top() { if (barEl.getBoundingClientRect().top > 90) return; var h = $('.lh-hero'); window.scrollTo(0, h.offsetTop + h.offsetHeight - 60); }
  fb.addEventListener('click', function () { only = !only; filter(); top(); });
  all('[data-more]').forEach(function (b) { var was = b.innerHTML; b.addEventListener('click', function () { var g = b.closest('.lh-g'), on = g.classList.toggle('all'); b.setAttribute('aria-expanded', String(on)); b.innerHTML = on ? word('less') : was; if (!on) g.scrollIntoView(); }); if ($('.lh-r', b.closest('.lh-g')).children.length <= 6) b.parentNode.hidden = true; });

  /* ---------- today's hack: the same for everyone on one date ---------- */
  (function () {
    var d = new Date(), day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), c = cards[(day * 47) % cards.length], k = c.cloneNode(true);
    k.removeAttribute('id'); k.dataset.id = c.id; var o = $('.lh-s', k); if (o) o.remove(); k.g = c.g; heart(k); $('.lh-dc').appendChild(k); var v = $('.lh-v', k); v.innerHTML = ''; io.observe(v); v.addEventListener('click', function () { open(c, cards, false); });
    $('.lh-day').hidden = false;
  })(); paint();

  /* ---------- leaving check ---------- */
  var ok = $('.lh-ok span');
  function done() { var b = all('.lh-th:not([hidden]) button'); ok.hidden = !b.every(function (x) { return x.getAttribute('aria-pressed') === 'true'; }); }
  function clear() { all('.lh-th button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); done(); }
  all('.lh-th button').forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); done(); }); });
  all('.lh-pl button').forEach(function (b) { b.addEventListener('click', function () { all('.lh-pl button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); all('.lh-th').forEach(function (t) { t.hidden = t.dataset.p !== b.dataset.p; }); clear(); }); });
  $('[data-again]').addEventListener('click', clear);
  $('[data-print]').addEventListener('click', function () { document.body.classList.add('lh-pr'); window.print(); document.body.classList.remove('lh-pr'); });

  /* ---------- one hack, full screen ---------- */
  var dlg = $('.lh-big'), bar = $('.lh-pg i'), cap = $('.lh-cap'), pp = $('[data-pp]'), bx = $('.lh-bx');
  function open(c, list, auto) { big = { list: list, i: Math.max(0, list.indexOf(c)), auto: auto, on: !still, run: run }; if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); root.style.overflow = 'hidden'; } load(); }
  function load() {
    var c = big.c = big.list[big.i], q = LOOK[c.g.id.slice(2)], st = c.dataset.c ? JSON.parse(c.dataset.c) : null; big.st = st; big.t = 0; big.ms = st ? 9000 : 6500; big.total = big.ms * (big.auto ? (st ? 1 : 1.5) : 1);
    dlg.style.setProperty('--w', q[0]); dlg.style.setProperty('--d', getComputedStyle(c.g).getPropertyValue('--d'));
    big.p = make($('.lh-bv'), c.dataset.s, q, big.ms); $('.lh-gn').innerHTML = $('h2', c.g).innerHTML; bx.innerHTML = $('.lh-x', c).innerHTML; cap.textContent = ''; big.cn = -1;
    dlg.scrollTop = 0; if (!big.on) { big.p.frame(.88, 0); steps(.99); } wa(); btn(); paint(); last = 0; try { history.replaceState(null, '', '#' + c.id); } catch (e) {} wake();
  }
  function steps(T) { if (!big.st) return; var n = Math.min(2, Math.floor(T * 3)), k = n * 3 + cur(); if (k !== big.cn) { big.cn = k; cap.textContent = (n + 1) + '. ' + big.st[n][cur()]; } }
  function btn() { pp.innerHTML = '<i class="fa-solid fa-' + (big.on ? 'pause' : 'play') + '" aria-hidden="true"></i><span class="sr-only">' + word(big.on ? 'pause' : 'resume') + '</span>'; }
  function wa() { if (!big) return; var c = big.c, l = LN[cur()]; $('[data-wa]').href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent('*' + text($('h3', c)) + '*\n' + text($('.lh-x', c).querySelector('p.l-' + l)) + '\n\nhttps://www.sadbhaavclinic.com/daily-life-hacks.html' + (l === 'en' ? '' : '?lang=' + l) + '#' + c.id); }
  function move(n) { big.i = (big.i + n + big.list.length) % big.list.length; load(); }
  function run (dt, sec) { if (!big.on) return; big.t += dt; big.p.step(dt, sec); steps(big.p.at / big.ms); bar.style.transform = 'scaleX(' + Math.min(1, big.auto ? big.t / big.total : big.p.at / big.ms).toFixed(3) + ')'; if (big.auto && big.t >= big.total) move(1); }
  function shut() { var c = big && big.c; big = null; root.style.overflow = ''; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if (c) { if (!page.classList.contains('find') && c.offsetParent === null) c.g.classList.add('all'); } last = 0; wake(); }
  dlg.addEventListener('close', shut); $('[data-x]').addEventListener('click', function () { if (dlg.close) dlg.close(); else { dlg.removeAttribute('open'); shut(); } });
  $('[data-nx]').addEventListener('click', function () { move(1); }); $('[data-pv]').addEventListener('click', function () { move(-1); });
  pp.addEventListener('click', function () { big.on = !big.on; btn(); last = 0; wake(); }); $('[data-h]').addEventListener('click', function () { flip(big.c.id); });
  dlg.addEventListener('keydown', function (ev) { if (ev.key === 'ArrowRight') move(1); if (ev.key === 'ArrowLeft') move(-1); });
  var sx = null, sy; dlg.addEventListener('touchstart', function (ev) { sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; }, { passive: true });
  dlg.addEventListener('touchend', function (ev) { if (sx == null) return; var t = ev.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) move(dx < 0 ? 1 : -1); }, { passive: true });
  $('[data-play]').addEventListener('click', function () { open(cards[0], cards, true); });
  $('[data-any]').addEventListener('click', function () { open(cards[Math.floor(Math.random() * cards.length)], cards, false); });
  all('[data-playg]').forEach(function (b) { b.addEventListener('click', function () { var l = all('.lh-c', b.closest('.lh-g')); open(l[0], l, true); }); });
  function hash() { var c = document.getElementById(location.hash.slice(1)); if (c && cards.indexOf(c) >= 0 && !big) open(c, cards, false); } hash(); window.addEventListener('hashchange', hash);

  /* ---------- language ---------- */
  function lang(l) { if (l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', l); root.lang = l; all('.lh-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); }); inp.placeholder = U.find[cur()]; wa(); }
  all('.lh-lang button').forEach(function (b) { b.addEventListener('click', function () { lang(b.dataset.l); put('sg-lang', b.dataset.l); if (/[?&]lang=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash); }); });
  lang(LN[cur()]);
})();
