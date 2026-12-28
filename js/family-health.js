/* Family Health Planner: language switch, due list, saved family members, printable record.
   The items come from js/family-health-data.js, built by _dev/tools/build_family_health.py from _dev/work/family-health/plan.txt.
   A person: {n name, b 'YYYY-MM-DD' birth, s 'f'|'m', r [ticks], d {group: 'YYYY-MM'} dates done, i {record fields}}. Everything stays in this browser. */
(function () {
  'use strict';
  var root = document.documentElement, KEY = 'fh-family-v1', L = ['en', 'hi', 'gu'], D = window.FHDATA;
  function $(i) { return document.getElementById(i); }
  function all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function lang() { var l = root.getAttribute('data-sl'); return l === 'hi' || l === 'gu' ? l : 'en'; }
  function t(a) { return a[L.indexOf(lang())]; }
  function X(k) { return t(D.tx[k]); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }

  /* ---------- dates ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +(p[2] || 1)); }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  /* add months; parts of a month (6, 10, 14 weeks) are added as days */
  function add(d, m) {
    var w = Math.floor(m + 1e-9), f = m - w, last, r;
    if (m > 0 && m < 6 && f > 0.01) { r = new Date(d); r.setDate(r.getDate() + Math.round(m * 30.4375)); return r; }
    r = new Date(d.getFullYear(), d.getMonth() + w, 1); last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
    r.setDate(Math.min(d.getDate(), last)); return r;
  }
  function months(a, b) { return (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0); }
  function loc() { return { en: 'en-GB', hi: 'hi-IN-u-nu-latn', gu: 'gu-IN-u-nu-latn' }[lang()]; }
  function my(d) { try { return d.toLocaleDateString(loc(), { month: 'long', year: 'numeric' }); } catch (e) { return pad(d.getMonth() + 1) + '/' + d.getFullYear(); } }
  function dmy(d) { try { return d.toLocaleDateString(loc(), { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return iso(d); } }

  /* ---------- the rules ---------- */
  /* returns {due: [], next: [], done: [], early: []}; each entry {i: item, k: key, at: Date, last: Date|null} */
  function plan(p, now) {
    var born = parse(p.b), preg = p.s === 'f' && p.r.indexOf('preg') >= 0 && months(born, now) >= 168 && months(born, now) < 624;
    var has = function (k) { return k === 'preg' ? preg : p.r.indexOf(k) >= 0; }, out = { due: [], next: [], done: [], early: [] }, hide = {};
    var age = months(born, now), ahead = age < 24 ? 4 : 12, horizon = add(now, ahead);
    var list = D.items.filter(function (i) {
      if (i.s && i.s !== p.s) return false;
      if (i.n && !i.n.some(has)) return false;
      if (i.np && preg) return false;
      return true;
    });
    function from(i) { return add(born, i.f); }
    function to(i) { return i.t >= 9999 ? null : add(born, i.t < 6 && i.t % 1 ? i.t : Math.ceil(i.t)); }
    list.forEach(function (i) { var z = to(i); if (i.h && from(i) <= now && (!z || now < z)) i.h.forEach(function (x) { hide[x] = 1; }); });
    list.forEach(function (i) {
      if (hide[i.id]) return;
      var a = from(i), z = to(i), last = null, k = i.g[0], at;
      i.g.forEach(function (g) { if (p.d[g]) { var d = parse(p.d[g]); if (!last || d > last) last = d; } });
      var e = { i: i, k: k, at: a, last: last };
      if (z && now >= z) {                                       /* the usual age has passed */
        if (!i.e && i.c === 'vac' && !last && age < 216) out.early.push(e);
        return;
      }
      if (!i.e) {
        if (last) { if (a <= now) out.done.push(e); }
        else if (a <= now) out.due.push(e);
        else if (a <= horizon) out.next.push(e);
        return;
      }
      at = last ? add(last, i.e) : a; if (at < a) at = a;
      e.at = at;
      if (z && at >= z) { if (last) out.done.push(e); return; }  /* a later age row takes over */
      if (at <= now) out.due.push(e);
      else if ((last && a <= now) || at <= horizon) out.next.push(e);
    });
    out.early = out.early.filter(function (e) { return !out.due.concat(out.done).some(function (x) { return x.k === e.k; }); });   /* a catch-up row covers it */
    out.next.sort(function (x, y) { return x.at - y.at; });
    return out;
  }
  window.FamilyHealth = { plan: plan, add: add, months: months };

  /* ---------- saved people ---------- */
  function valid(p) { return p && /^\d{4}-\d{2}-\d{2}$/.test(p.b) && (p.s === 'f' || p.s === 'm') && Array.isArray(p.r); }
  var people = [];
  try { people = (JSON.parse(localStorage.getItem(KEY)) || []).filter(valid); } catch (e) { people = []; }
  people.forEach(function (p) { p.d = p.d || {}; p.i = p.i || {}; p.n = String(p.n || ''); });
  function save() {
    try { if (people.length) localStorage.setItem(KEY, JSON.stringify(people)); else localStorage.removeItem(KEY); return true; } catch (e) { return false; }
  }
  function ageText(p, now) {
    var m = months(parse(p.b), now), d;
    if (m < 4) { d = Math.max(0, Math.floor((now - parse(p.b)) / 6048e5)); return d === 1 ? X('wk1') : X('wk').replace('{n}', d); }
    if (m < 24) return X('mo').replace('{n}', m);
    return X('yr').replace('{n}', Math.floor(m / 12));
  }
  function title(p, i) { return p.n || X('person') + ' ' + (i + 1); }
  function opt(s, list, keep) { var v = keep === undefined ? s.value : keep; s.textContent = ''; list.forEach(function (o) { s.appendChild(new Option(o[1], o[0])); }); s.value = v; if (s.selectedIndex < 0) s.selectedIndex = 0; }
  function monthOpts() { var o = [], i; for (i = 0; i < 12; i++) o.push([String(i + 1), my(new Date(2000, i, 1)).replace(/[\s,]*2000[\s,]*/, '')]); return o; }
  function yearOpts(n) { var o = [], y = new Date().getFullYear(), i; for (i = 0; i <= n; i++) o.push([String(y - i), String(y - i)]); return o; }

  var paintTool = null, paintRecord = null;

  /* ---------- planner page ---------- */
  function tool() {
    var cur = -1, draft = { n: '', b: '', s: '', r: [], d: {}, i: {} }, armed = 0;
    function who() { return cur >= 0 ? people[cur] : draft; }
    function fillForm() {
      var p = who(), b = p.b && p.exact !== 0 ? p.b.split('-') : null;
      var ages = [['', X('pick')], ['0', X('newborn')], ['1.4', X('wk').replace('{n}', 6)], ['2.31', X('wk').replace('{n}', 10)], ['3.23', X('wk').replace('{n}', 14)]], i;
      for (i = 5; i < 24; i++) ages.push([String(i), X('mo').replace('{n}', i)]);
      for (i = 2; i <= 100; i++) ages.push([String(i * 12), X('yr').replace('{n}', i)]);
      opt($('fh-age'), ages, draft.a || '');
      opt($('fh-d'), [['', X('day')]].concat(Array.apply(null, Array(31)).map(function (_, n) { return [String(n + 1), String(n + 1)]; })), b ? String(+b[2]) : '');
      opt($('fh-m'), [['', X('month')]].concat(monthOpts()), b ? String(+b[1]) : '');
      opt($('fh-y'), [['', X('year')]].concat(yearOpts(110)), b ? b[0] : '');
      all('input[name=fh-sex]').forEach(function (r) { r.checked = r.value === p.s; });
      all('#fh-ticks input').forEach(function (c) { c.checked = p.r.indexOf(c.value) >= 0; });
      $('fh-name').value = p.n;
      $('fh-save').hidden = cur >= 0; $('fh-agebox').hidden = cur >= 0; if (cur >= 0) $('fh-dob').open = true;
      pregRow();
    }
    function pregRow() {
      var p = who(), m = p.b ? months(parse(p.b), new Date()) : 0, on = p.s === 'f' && m >= 168 && m < 624, box = $('fh-t-preg');
      box.parentNode.hidden = !on; if (!on && box.checked) { box.checked = false; p.r = p.r.filter(function (x) { return x !== 'preg'; }); }
    }
    function read(ev) {
      var p = who(), now = new Date(), id = ev && ev.target ? ev.target.id : '', y = $('fh-y').value, m = $('fh-m').value, d = $('fh-d').value, msg = $('fh-msg'), b;
      msg.textContent = '';
      if (id === 'fh-age') { draft.a = $('fh-age').value; $('fh-d').value = $('fh-m').value = $('fh-y').value = ''; y = m = d = ''; if (draft.a === '') { draft.b = ''; } else { b = +draft.a; draft.b = iso(b > 0 && b < 5 ? new Date(now - Math.round(b * 30.4375) * 864e5) : add(now, -b)); draft.exact = 0; } }
      if (/^fh-[dmy]$/.test(id) && y && m) {
        b = new Date(+y, +m - 1, +(d || 1));
        if (b.getMonth() !== +m - 1) { msg.textContent = X('badDate'); return; }
        if (b > now) { msg.textContent = X('future'); return; }
        p.b = iso(b); delete p.exact; if (cur < 0) { draft.a = ''; $('fh-age').value = ''; }
      }
      all('input[name=fh-sex]').forEach(function (r) { if (r.checked) p.s = r.value; });
      p.r = all('#fh-ticks input').filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
      p.n = $('fh-name').value.trim().slice(0, 30);
      pregRow(); if (cur >= 0) save(); chips(); show();
    }
    function chips() {
      var box = $('fh-people'); box.textContent = ''; box.hidden = !people.length;
      people.forEach(function (p, i) {
        var b = el('button', 'fh-chip', title(p, i)), n = plan(p, new Date()).due.length; b.type = 'button'; b.setAttribute('aria-pressed', String(i === cur));
        if (n) b.appendChild(el('span', 'fh-n', X('ndue').replace('{n}', n)));
        b.addEventListener('click', function () { cur = i; paintTool(); }); box.appendChild(b);
      });
      if (people.length) { var a = el('button', 'fh-chip fh-add', X('add')); a.type = 'button'; a.setAttribute('aria-pressed', String(cur < 0)); a.addEventListener('click', function () { cur = -1; draft = { n: '', b: '', s: '', r: [], d: {}, i: {} }; paintTool(); $('fh-age').focus(); }); box.appendChild(a); }
    }
    function card(e, p, kind) {
      var li = el('li', 'fh-it fh-' + kind), i = e.i, now = new Date(), when = '', h;
      li.setAttribute('data-id', i.id);
      h = el('div', 'fh-main'); h.appendChild(el('strong', '', t(i.x)));
      if (i.fr) h.appendChild(el('span', 'fh-free', X(i.fr === 1 ? 'free' : 'part')));
      if (kind === 'due' && e.last) when = X('last').replace('{m}', my(e.last));
      if (kind === 'next') when = e.at <= add(now, 1) && e.at.getMonth() === now.getMonth() ? X('thisMonth') : X('from').replace('{m}', my(e.at));
      if (kind === 'next' && e.last) when = X('last').replace('{m}', my(e.last)) + ' ' + X('nextBy').replace('{m}', my(e.at));
      if (kind === 'done') when = X('last').replace('{m}', my(e.last));
      if (when) h.appendChild(el('span', 'fh-when', when));
      h.appendChild(el('span', 'fh-why', t(i.y))); li.appendChild(h);
      var b = el('button', 'fh-mark', X(e.last ? 'change' : 'did')); b.type = 'button'; b.setAttribute('aria-label', b.textContent + ': ' + t(i.x));
      if (kind !== 'next' || e.last) li.appendChild(b);
      b.addEventListener('click', function () {
        if (li.querySelector('.fh-when-box')) { li.removeChild(li.querySelector('.fh-when-box')); return; }
        var w = el('div', 'fh-when-box'), m = el('select'), y = el('select'), ok = el('button', 'fh-btn', X('ok')), er = el('span', 'fh-err'), last = e.last || now;
        m.setAttribute('aria-label', X('month')); y.setAttribute('aria-label', X('year')); er.setAttribute('role', 'alert'); ok.type = 'button';
        opt(m, monthOpts(), String(last.getMonth() + 1)); opt(y, yearOpts(Math.min(60, Math.floor(months(parse(p.b), now) / 12) + 1)), String(last.getFullYear()));
        w.appendChild(el('span', 'fh-ask', X('whenDone'))); w.appendChild(m); w.appendChild(y); w.appendChild(ok);
        if (e.last) { var c = el('button', 'fh-btn fh-ghost', X('undo')); c.type = 'button'; c.addEventListener('click', function () { i.g.forEach(function (g) { delete p.d[g]; }); if (cur >= 0) save(); chips(); show(); }); w.appendChild(c); }
        w.appendChild(er); li.appendChild(w); m.focus();
        ok.addEventListener('click', function () {
          var d = new Date(+y.value, +m.value - 1, 1), bn = parse(p.b);
          if (d > now) { er.textContent = X('future'); return; }
          if (d < new Date(bn.getFullYear(), bn.getMonth(), 1)) { er.textContent = X('before'); return; }
          p.d[e.k] = y.value + '-' + pad(+m.value); if (cur >= 0) save(); chips(); show();
          $('fh-live').textContent = X('marked').replace('{x}', t(i.x));
        });
      });
      return li;
    }
    function group(box, head, list, p, kind, fold, note) {
      if (!list.length) return;
      var s = el(fold ? 'details' : 'section', 'fh-group'), h = el(fold ? 'summary' : 'h3', '', head + (fold ? ' (' + list.length + ')' : '')), ul, lastCat = '';
      s.appendChild(h); if (note) s.appendChild(el('p', 'fh-note', note));
      list.forEach(function (e) {
        if (kind === 'due' && e.i.c !== lastCat) { lastCat = e.i.c; s.appendChild(el('h4', '', t(D.cats[lastCat]))); ul = null; }
        if (!ul) { ul = el('ul', 'fh-list'); s.appendChild(ul); }
        ul.appendChild(card(e, p, kind));
      });
      box.appendChild(s);
    }
    function show() {
      var p = who(), box = $('fh-out'), now = new Date(), ready = p.b && p.s, r; box.textContent = '';
      $('fh-hint').hidden = !!ready; $('fh-acts').hidden = !ready; if (!ready) return;
      r = plan(p, now);
      box.appendChild(el('h2', 'fh-who', (p.n ? p.n + ', ' : '') + ageText(p, now)));
      if (p.r.indexOf('ill') >= 0 || (p.r.indexOf('preg') >= 0 && (p.r.indexOf('dm') >= 0 || p.r.indexOf('bp') >= 0))) box.appendChild(el('p', 'fh-care', X('care')));
      if (!r.due.length) box.appendChild(el('p', 'fh-allset', X('allset')));
      group(box, X('dueNow'), r.due, p, 'due', false, p.n || cur >= 0 || Object.keys(p.d).length ? '' : X('dueNote'));
      group(box, X('early'), r.early, p, 'early', true, X('earlyNote'));
      group(box, X('coming'), r.next, p, 'next', false);
      group(box, X('doneH'), r.done, p, 'done', true);
      $('fh-clear').hidden = cur < 0;
    }
    paintTool = function () { fillForm(); chips(); show(); $('fh-clear').textContent = X('remove'); armed = 0; };
    $('fh-form').addEventListener('change', read);
    $('fh-form').addEventListener('submit', function (ev) { ev.preventDefault(); });
    $('fh-save').addEventListener('click', function () {
      read(); if (!draft.b || !draft.s) { $('fh-msg').textContent = X('need'); return; }
      delete draft.a; people.push(draft); cur = people.length - 1; draft = { n: '', b: '', s: '', r: [], d: {}, i: {} };
      var ok = save(); paintTool(); $('fh-msg').textContent = ok ? '' : X('nosave'); $('fh-live').textContent = X('saved');
    });
    $('fh-clear').addEventListener('click', function () {
      var b = this; if (!armed) { armed = setTimeout(function () { armed = 0; b.textContent = X('remove'); }, 5000); b.textContent = X('sure'); return; }
      clearTimeout(armed); people.splice(cur, 1); save(); cur = people.length ? 0 : -1; paintTool();
    });
    $('fh-print').addEventListener('click', function () { all('#fh-out details').forEach(function (d) { d.open = d.querySelector('.fh-early') ? true : d.open; }); window.print(); });
    var q = location.search.match(/[?&]age=(\d{1,3})/); if (q) { draft.a = String(+q[1] * 12); draft.b = iso(add(new Date(), -q[1] * 12)); draft.exact = 0; } else if (people.length) cur = 0;
  }

  /* ---------- record page ---------- */
  function record() {
    var cur = people.length ? 0 : -1;
    function cell(tr, tag, s) { tr.appendChild(el(tag, '', s)); }
    function table(head, rows, blank) {
      var x = el('table', 'fh-rt'), h = el('tr'), b = el('tbody'), th = el('thead'); head.forEach(function (s) { cell(h, 'th', s); }); th.appendChild(h); x.appendChild(th);
      rows.forEach(function (r) { var tr = el('tr'); r.forEach(function (s) { cell(tr, 'td', s); }); b.appendChild(tr); });
      for (var i = 0; i < blank; i++) { var tr = el('tr'); head.forEach(function () { cell(tr, 'td', '\u00a0'); }); b.appendChild(tr); }
      x.appendChild(b); return x;
    }
    paintRecord = function () {
      var o = people.map(function (p, i) { return [String(i), title(p, i)]; }); o.push(['-1', X('blank')]);
      opt($('fh-rp'), o, String(cur));
      var p = cur >= 0 ? people[cur] : null, now = new Date(), s = $('fh-sheet'), dl = el('dl', 'fh-f'), r, rows = [], n;
      s.textContent = ''; s.appendChild(el('h2', '', X('recTitle') + (p && p.n ? ': ' + p.n : '')));
      [['name', p ? p.n : ''], ['dob', p ? (p.exact === 0 ? X('about').replace('{m}', my(parse(p.b))) : dmy(parse(p.b))) : ''], ['sex', p ? X(p.s === 'f' ? 'female' : 'male') : '']].forEach(function (f) {
        var d = el('div'); d.appendChild(el('dt', '', X(f[0]))); d.appendChild(el('dd', f[1] ? '' : 'fh-line', f[1] || '\u00a0')); dl.appendChild(d); });
      ['blood', 'allergy', 'illness', 'medicine', 'operation', 'doctor', 'emergency', 'insurance'].forEach(function (k) {
        var d = el('div', /allergy|illness|medicine|operation/.test(k) ? 'fh-wide' : ''), dt = el('dt'), dd = el('dd'), lb = el('label', '', X(k)), f; dt.appendChild(lb); d.appendChild(dt); d.appendChild(dd);
        if (p) {
          f = el(/allergy|illness|medicine|operation/.test(k) ? 'textarea' : 'input'); f.id = 'fh-i-' + k; lb.htmlFor = f.id; if (f.tagName === 'TEXTAREA') f.rows = 2; f.maxLength = 300; f.value = p.i[k] || '';
          var mir = el('span', 'fh-mirror', f.value || '\u00a0');
          f.addEventListener('input', function () { p.i[k] = f.value; mir.textContent = f.value || '\u00a0'; save(); }); dd.appendChild(f); dd.appendChild(mir);
        } else { dd.className = 'fh-line'; dd.textContent = '\u00a0'; }
        dl.appendChild(d); });
      s.appendChild(dl);
      s.appendChild(el('h3', '', X('recDone')));
      if (p) {
        Object.keys(p.d).sort(function (a, b) { return p.d[a] < p.d[b] ? 1 : -1; }).forEach(function (k) {
          var it = D.items.filter(function (i) { return i.g[0] === k; }), a = months(parse(p.b), parse(p.d[k])), best = it.filter(function (i) { return a >= i.f - 1 && a <= i.t && (!i.s || i.s === p.s); })[0] || it[0];
          if (best) rows.push([t(D.gn[k] || best.x), my(parse(p.d[k])), '']); });
      }
      n = Math.max(3, 8 - rows.length); s.appendChild(table([X('cWhat'), X('cWhen'), X('cNote')], rows, n));
      if (p) {
        r = plan(p, now); rows = r.due.map(function (e) { return [t(e.i.x), X('now')]; }).concat(r.next.map(function (e) { return [t(e.i.x), my(e.at)]; }));
        if (rows.length) { s.appendChild(el('h3', '', X('recDue').replace('{m}', my(now)))); s.appendChild(table([X('cWhat'), X('cBy')], rows, 0)); }
      }
      s.appendChild(el('h3', '', X('recNums')));
      s.appendChild(table([X('cDate'), X('cWt'), X('cBp'), X('cSugar'), X('cHb'), X('cNote')], [], 10));
      s.appendChild(el('p', 'fh-foot', X('foot')));
    };
    $('fh-rp').addEventListener('change', function () { cur = +this.value; paintRecord(); });
    $('fh-rprint').addEventListener('click', function () { window.print(); });
  }

  function paint() {
    all('.fh-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === lang())); });
    if (paintTool) paintTool(); if (paintRecord) paintRecord();
  }
  all('.fh-lang button').forEach(function (b) { b.addEventListener('click', function () {
    var l = b.getAttribute('data-l'); root.setAttribute('data-sl', l); root.lang = l; try { localStorage.setItem('sg-lang', l); } catch (e) { /* private mode */ } paint(); }); });
  all('[data-print]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });
  if ($('fh-form')) { $('fh-form').hidden = false; tool(); }
  if ($('fh-sheet')) record();
  paint();
})();
