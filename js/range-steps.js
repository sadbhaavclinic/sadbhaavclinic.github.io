/* range-steps.js: adds "−" and "+" step buttons at either end of every slider
   (input type=range) in the simulators, so a value can be set one step at a time.
   - Each tap moves the slider by its own step. Holding the button repeats.
   - The buttons work by keyboard (Tab to them, then Enter or Space). The slider still
     takes the arrow keys.
   - Fires the slider's input and change events, so each simulator updates as if dragged.
   - Opt out with class "no-steps" or data-steps="off", or when the slider already has
     its own buttons on both sides. Sliders added later are picked up automatically. */
(function () {
  if (window.__rangeSteps) return; window.__rangeSteps = 1;
  var css = '.rstep-b{flex:0 0 auto;width:34px;height:34px;border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:50%;' +
    'font:700 20px/1 system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;margin:0 2px;' +
    'touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}' +
    '.rstep-b:hover{background:#eef4fb}.rstep-b:active{background:#1D4E89;color:#fff}' +
    '.rstep-b:focus-visible{outline:3px solid #f0a020;outline-offset:2px}.rstep-b:disabled{opacity:.4;cursor:default}' +
    '.rstep-g{display:flex;align-items:center;flex:1 1 230px;min-width:0;max-width:100%}' +
    '.rstep-g input[type=range]{flex:1 1 auto;min-width:80px;width:auto;margin:0 4px}' +
    '@media (max-width:480px){.rstep-b{width:38px;height:38px}}';
  function addCss() { var s = document.createElement('style'); s.id = 'rstep-css'; s.textContent = css; document.head.appendChild(s); }

  function name(i) {
    var n = i.getAttribute('aria-label');
    if (!n && i.id) { var l = document.querySelector('label[for="' + i.id + '"]'); if (l) n = l.textContent; }
    if (!n && i.parentNode) { var l2 = i.parentNode.querySelector('label'); if (l2) n = l2.textContent; }
    return (n || 'value').trim();
  }
  function isBtn(n) { return n && n.nodeType === 1 && n.tagName === 'BUTTON'; }
  function skip(i) {
    return i.__rstep || i.classList.contains('no-steps') || i.classList.contains('pvs-split') || i.getAttribute('data-steps') === 'off' ||
      (isBtn(i.previousElementSibling) && isBtn(i.nextElementSibling));
  }
  function nudge(i, dir) {
    if (i.disabled) return;
    var before = i.value;
    try { dir > 0 ? i.stepUp() : i.stepDown(); } catch (e) {
      var st = parseFloat(i.step) || 1, v = (parseFloat(i.value) || 0) + dir * st;
      v = Math.min(parseFloat(i.max), Math.max(parseFloat(i.min), v)); i.value = v;
    }
    if (i.value !== before) {
      i.dispatchEvent(new Event('input', { bubbles: true }));
      i.dispatchEvent(new Event('change', { bubbles: true }));
    }
    sync(i);
  }
  function sync(i) {
    var v = parseFloat(i.value), mn = parseFloat(i.min), mx = parseFloat(i.max);
    if (i.__rstep) {
      i.__rstep[0].disabled = i.disabled || (!isNaN(mn) && v <= mn);
      i.__rstep[1].disabled = i.disabled || (!isNaN(mx) && v >= mx);
    }
  }
  function mk(i, dir) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'rstep-b ' + (dir < 0 ? 'rstep-dn' : 'rstep-up');
    b.textContent = dir < 0 ? '−' : '+';
    b.setAttribute('aria-label', (dir < 0 ? 'Decrease ' : 'Increase ') + name(i));
    var t1, t2;
    function stop() { clearTimeout(t1); clearInterval(t2); t1 = t2 = null; }
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return; e.preventDefault();
      nudge(i, dir); stop();
      t1 = setTimeout(function () { t2 = setInterval(function () { nudge(i, dir); if (b.disabled) stop(); }, 70); }, 420);
    });
    ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(function (ev) { b.addEventListener(ev, stop); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    b.addEventListener('click', function (e) { if (e.detail === 0) nudge(i, dir); }); /* keyboard: Enter or Space */
    return b;
  }
  function enhance(i) {
    if (skip(i) || !i.parentNode) return;
    var dn = mk(i, -1), up = mk(i, 1);
    var g = document.createElement('span'); g.className = 'rstep-g';
    i.parentNode.insertBefore(g, i); g.appendChild(dn); g.appendChild(i); g.appendChild(up);
    i.__rstep = [dn, up];
    i.addEventListener('input', function () { sync(i); });
    new MutationObserver(function () { sync(i); }).observe(i, { attributes: true, attributeFilter: ['disabled', 'min', 'max'] });
    sync(i);
  }
  function scan(root) {
    if (root.nodeType !== 1) return;
    if (root.matches && root.matches('input[type=range]')) enhance(root);
    var l = root.querySelectorAll ? root.querySelectorAll('input[type=range]') : [];
    for (var k = 0; k < l.length; k++) enhance(l[k]);
  }
  /* programmatic value changes (resets, new cases) keep the buttons' disabled state right */
  setInterval(function () {
    var l = document.querySelectorAll('input[type=range]');
    for (var k = 0; k < l.length; k++) if (l[k].__rstep) sync(l[k]);
  }, 500);
  function start() {
    addCss(); scan(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { for (var k = 0; k < m.addedNodes.length; k++) scan(m.addedNodes[k]); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
