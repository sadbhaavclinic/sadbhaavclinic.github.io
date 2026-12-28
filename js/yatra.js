/* Healthy Yatra and Travel: language switch, "Plan my yatra", packing ticks and printing. Choices and ticks stay on this device. */
(function () {
  var root = document.documentElement, page = document.querySelector('.ya'); if (!page) return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function all(s, f, el) { Array.prototype.forEach.call((el || document).querySelectorAll(s), f); }
  function lang(l) {
    if (l === 'en') root.removeAttribute('data-sl'); else root.setAttribute('data-sl', l);
    root.lang = l;
    all('.ya-lang button', function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
  }
  lang(root.getAttribute('data-sl') || 'en');
  all('.ya-lang button', function (b) { b.addEventListener('click', function () {
    lang(b.dataset.l); put('sg-lang', b.dataset.l);
    if (/[?&]lang=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
  }); });

  var plan = document.querySelector('[data-planner]');
  if (plan) {
    var TRIP = ['high', 'steps', 'road', 'air', 'heat'], saved = (get('ya-plan') || '').split(',');
    var show = function () {
      var on = {}, list = [];
      all('input', function (i) { if (i.checked) { on[i.value] = 1; list.push(i.value); } }, plan);
      put('ya-plan', list.join(','));
      var trip = TRIP.some(function (t) { return on[t]; });
      plan.classList.toggle('ready', trip);
      all('.ya-g', function (g) {
        var any = false;
        all('li', function (li) {
          var ok = li.dataset.if === '*' || li.dataset.if.split(',').some(function (c) { return c.split('&').every(function (x) { return on[x]; }); });
          li.hidden = !ok; any = any || ok;
        }, g);
        g.hidden = !any;
      }, plan);
    };
    plan.classList.add('js');
    all('input', function (i) { i.checked = saved.indexOf(i.value) > -1; i.addEventListener('change', show); }, plan);
    show();
  }

  var key = 'ya-kit', kit = (get(key) || '').split(',');
  all('.ya-tick input', function (c) {
    c.checked = kit.indexOf(c.dataset.c) > -1;
    c.addEventListener('change', function () { var k = []; all('.ya-tick input', function (x) { if (x.checked) k.push(x.dataset.c); }); put(key, k.join(',')); });
  });
  all('[data-print]', function (b) { b.addEventListener('click', function () {
    var c = 'only-' + b.dataset.print; root.classList.add(c); window.print(); root.classList.remove(c);
  }); });
})();
