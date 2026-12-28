/* Home First Aid: language switch, beat for chest pushes, timers, print, ticks for the first-aid box (kept on this device). */
(function () {
  var root = document.documentElement, page = document.querySelector('.hf'); if (!page) return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function all(s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); }
  function lang(l) {
    if (l === 'en') { root.removeAttribute('data-sl'); } else { root.setAttribute('data-sl', l); }
    root.lang = l;
    all('.hf-lang button', function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
  }
  lang(root.getAttribute('data-sl') || 'en');
  all('.hf-lang button', function (b) { b.addEventListener('click', function () {
    lang(b.dataset.l); put('sg-lang', b.dataset.l);
    if (/[?&]lang=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
  }); });

  var ac;
  function audio() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} }
  function beep(at, hz, len) {
    if (!ac) return; var o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = hz; g.gain.setValueAtTime(0.5, at); g.gain.exponentialRampToValueAtTime(0.001, at + len);
    o.connect(g); g.connect(ac.destination); o.start(at); o.stop(at + len);
  }
  var wake;
  function awake(on) {
    try { if (on && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { wake = w; }, function () {}); else if (wake) { wake.release(); wake = null; } } catch (e) {}
  }
  all('[data-beat]', function (box) {
    var b = box.querySelector('.hf-go'), dot = box.querySelector('.hf-dot'), step = 60 / 110, next = 0, t = 0;
    function tick() { // sounds are booked slightly ahead, so the beat stays even
      while (next < ac.currentTime + 0.2) {
        beep(next, 880, 0.09);
        setTimeout(function () { dot.classList.add('b'); setTimeout(function () { dot.classList.remove('b'); }, 150); }, Math.max(0, (next - ac.currentTime) * 1000));
        next += step;
      }
    }
    b.addEventListener('click', function () {
      if (t) { clearInterval(t); t = 0; b.setAttribute('aria-pressed', 'false'); awake(false); return; }
      audio(); if (!ac) return; next = ac.currentTime + 0.1; t = setInterval(tick, 60); b.setAttribute('aria-pressed', 'true'); awake(true);
    });
  });
  all('[data-timer]', function (box) {
    var b = box.querySelector('.hf-go'), c = box.querySelector('.hf-clock'), out = c.querySelector('b'), total = box.dataset.timer * 60, end = 0, t = 0;
    function show(s) { out.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function stop() { clearInterval(t); t = 0; b.setAttribute('aria-pressed', 'false'); awake(false); }
    function tick() {
      var s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); show(s);
      if (!s) { stop(); c.classList.add('done'); if (ac) for (var i = 0; i < 6; i++) beep(ac.currentTime + i * 0.35, 660, 0.25); if (navigator.vibrate) navigator.vibrate([400, 200, 400]); }
    }
    b.addEventListener('click', function () {
      if (t) { stop(); show(total); return; }
      audio(); c.classList.remove('done'); end = Date.now() + total * 1000; show(total); t = setInterval(tick, 250); b.setAttribute('aria-pressed', 'true'); awake(true);
    });
  });
  all('[data-print]', function (b) { b.addEventListener('click', function () { page.classList.add('pc'); window.print(); page.classList.remove('pc'); }); });
  var kit = (get('hf-kit') || '').split(',');
  all('.hf-kit input', function (c) {
    c.checked = kit.indexOf(c.dataset.c) > -1;
    c.addEventListener('change', function () { var k = []; all('.hf-kit input', function (x) { if (x.checked) k.push(x.dataset.c); }); put('hf-kit', k.join(',')); });
  });
})();
