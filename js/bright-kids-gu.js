/* Built by _dev/tools/build_bright_langs.py from bright-kids.js: change that file or js.txt, not this one. */
/* Bright Kids Corner: puzzle ticks, quizzes, puzzle picker and games.
   Plain JavaScript, no libraries. Ticks and scores stay in this browser only. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  function add(el, kids) {
    (Array.isArray(kids) ? kids : [kids]).forEach(function (k) {
      if (k === null || k === undefined) return;
      el.appendChild(typeof k === "object" ? k : document.createTextNode(String(k)));
    });
    return el;
  }
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === "on") for (var ev in attrs.on) el.addEventListener(ev, attrs.on[ev]);
      else if (k === "text") el.textContent = attrs.text;
      else if (attrs[k] !== null && attrs[k] !== false) el.setAttribute(k, attrs[k]);
    }
    return kids === undefined ? el : add(el, kids);
  }
  function s(tag, attrs, kids) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs || {}) el.setAttribute(k, attrs[k]);
    return kids === undefined ? el : add(el, kids);
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
  function btn(text, fn, cls) { return h("button", { type: "button", "class": "bk-btn " + (cls || ""), on: { click: fn } }, text); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function load(key, d) { try { return JSON.parse(localStorage.getItem(key)) || d; } catch (e) { return d; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function status(text) { return h("p", { "class": "bk-status", role: "status", "aria-live": "polite" }, text || ""); }
  function row(kids, cls) { return h("div", { "class": "bk-row " + (cls || "") }, kids); }
  function select(label, opts, val, fn) {
    var sel = h("select", { on: { change: function () { fn(sel.value); } } }, opts.map(function (o) {
      var op = h("option", { value: o[0] }, o[1]); if (String(o[0]) === String(val)) op.selected = true; return op;
    }));
    return h("label", { "class": "bk-lab" }, [label + " ", sel]);
  }

  /* ---------- Puzzle ticks ---------- */
  function initTicks() {
    var KEY = "bk-solved-v1", done = load(KEY, {});
    var cards = [].slice.call(document.querySelectorAll(".bk-puz[data-id]"));
    var out = document.querySelector(".bk-count");
    function show() {
      var n = cards.filter(function (c) { return done[c.getAttribute("data-id")]; }).length;
      if (out) out.textContent = cards.length + " માંથી " + n + " ઉકેલ્યા";
    }
    cards.forEach(function (c) {
      var id = c.getAttribute("data-id"), box = h("input", { type: "checkbox" });
      box.checked = !!done[id]; c.classList.toggle("is-done", box.checked);
      box.addEventListener("change", function () {
        if (box.checked) done[id] = 1; else delete done[id];
        c.classList.toggle("is-done", box.checked); save(KEY, done); show();
      });
      c.appendChild(h("label", { "class": "bk-tick no-print" }, [box, " અમે ઉકેલ્યો"]));
    });
    show();
    var ans = document.querySelector("[data-bk-print='answers']"), plain = document.querySelector("[data-bk-print='plain']");
    function doPrint(open) {
      var ds = [].slice.call(document.querySelectorAll(".bk-puz details")), was = ds.map(function (d) { return d.open; });
      ds.forEach(function (d) { d.open = open; });
      var fold = document.getElementById("puzzles"); if (fold && fold.tagName === "DETAILS") fold.open = true;
      document.body.classList.add("bk-ponly"); document.body.classList.toggle("bk-plain", !open);
      window.print();
      document.body.classList.remove("bk-ponly", "bk-plain");
      ds.forEach(function (d, i) { d.open = was[i]; });
    }
    if (ans) ans.addEventListener("click", function () { doPrint(true); });
    if (plain) plain.addEventListener("click", function () { doPrint(false); });
  }

  /* ---------- Quiz ---------- */
  function initQuiz() {
    [].forEach.call(document.querySelectorAll(".bk-quiz"), function (q) {
      var items = [].slice.call(q.querySelectorAll(".bk-q")), out = q.querySelector(".bk-score");
      function score() {
        var a = items.filter(function (i) { return i.hasAttribute("data-done"); }).length;
        var r = items.filter(function (i) { return i.getAttribute("data-done") === "1"; }).length;
        out.textContent = a ? a + " જવાબમાંથી " + r + " સાચા" + (a === items.length ? (r === a ? ". પૂરા માર્ક્સ!" : ". જે ખોટા પડ્યા તેની વાત કરો, પછી ફરી રમો.") : "") : "";
      }
      items.forEach(function (it) {
        var bs = [].slice.call(it.querySelectorAll("button")), ok = +it.getAttribute("data-ok"), why = it.querySelector(".bk-why");
        bs.forEach(function (b, i) {
          b.addEventListener("click", function () {
            if (it.hasAttribute("data-done")) return;
            it.setAttribute("data-done", i === ok ? "1" : "0");
            bs.forEach(function (x, j) { x.disabled = true; if (j === ok) x.classList.add("ok"); else if (j === i) x.classList.add("no"); });
            why.insertBefore(h("strong", {}, i === ok ? "સાચું. " : "બરાબર નથી. "), why.firstChild);
            why.hidden = false; score();
          });
        });
      });
      q.querySelector(".bk-again").addEventListener("click", function () {
        items.forEach(function (it) {
          it.removeAttribute("data-done");
          [].forEach.call(it.querySelectorAll("button"), function (b) { b.disabled = false; b.className = ""; });
          var w = it.querySelector(".bk-why"); w.hidden = true; if (w.firstChild && w.firstChild.nodeName === "STRONG") w.removeChild(w.firstChild);
        });
        score();
      });
    });
  }

  /* ---------- Puzzle picker (main page) ---------- */
  function initPicker() {
    var root = document.querySelector("[data-bk-picker]"), all = window.BK_PUZZLES;
    if (!root || !all) return;
    var age = "5-8", last = -1, ages = [];
    all.forEach(function (p) { if (ages.indexOf(p.a) < 0) ages.push(p.a); });
    var box = h("div", { "class": "bk-pick-box", "aria-live": "polite" });
    function pick(first) {
      var pool = all.filter(function (p) { return p.a === age; });
      var d = new Date(), i = first ? 0 : rnd(pool.length);
      if (!first && pool.length > 1 && i === last) i = (i + 1) % pool.length;
      last = i; var p = pool[i];
      clear(box);
      add(box, [
        h("p", { "class": "bk-kind" }, p.k + " · " + p.a.replace("-", " થી ") + " વર્ષ"),
        h("p", { "class": "bk-pq" }, p.q),
        h("details", {}, [h("summary", {}, "ઇશારો"), h("p", {}, p.h)]),
        h("details", {}, [h("summary", {}, "જવાબ"), h("p", {}, p.s), h("p", { "class": "bk-next" }, "હવે પૂછો: " + p.n)])
      ]);
    }
    var bar = h("div", { "class": "bk-ages-mini", role: "group", "aria-label": "ઉંમર પસંદ કરો" }, ages.map(function (a) {
      var b = btn(a.replace("-", " થી "), function () {
        age = a; last = -1; [].forEach.call(bar.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); pick(true);
      }, "bk-pill");
      b.setAttribute("aria-pressed", a === age ? "true" : "false"); return b;
    }));
    add(clear(root), [bar, box, row([btn("બીજો કોયડો", function () { pick(false); }, "bk-main")])]);
    pick(true);
  }

  /* ---------- Games ---------- */
  var G = {};

  /* River crossing */
  function man(x, y) { return s("g", { transform: "translate(" + x + "," + y + ")" }, [s("circle", { cx: 0, cy: -34, r: 8, fill: "#E8B48A" }), s("path", { d: "M-9 -37 Q0 -50 9 -37Z", fill: "#7A3E12" }), s("path", { d: "M-9 -24 Q0 -30 9 -24 L11 0 L-11 0Z", fill: "#1D4E89" })]); }
  var ART = {
    lion: function () { return [s("path", { d: "M14 -12 Q26 -18 24 -28", stroke: "#C77F1F", "stroke-width": 3, fill: "none" }), s("rect", { x: -10, y: -20, width: 28, height: 14, rx: 7, fill: "#E9A23B" }), s("path", { d: "M-6 -8V0M0 -8V0M9 -8V0M14 -8V0", stroke: "#C77F1F", "stroke-width": 4 }), s("circle", { cx: -12, cy: -23, r: 12, fill: "#A65A12" }), s("circle", { cx: -12, cy: -23, r: 7.5, fill: "#F3B95A" }), s("circle", { cx: -15, cy: -25, r: 1.2, fill: "#222" }), s("circle", { cx: -9.5, cy: -25, r: 1.2, fill: "#222" }), s("path", { d: "M-14 -20 Q-12 -18 -10 -20", stroke: "#222", fill: "none" })]; },
    goat: function () { return [s("rect", { x: -9, y: -20, width: 25, height: 13, rx: 6, fill: "#F4F1EC", stroke: "#8C8378" }), s("path", { d: "M-5 -8V0M1 -8V0M8 -8V0M13 -8V0", stroke: "#8C8378", "stroke-width": 3 }), s("path", { d: "M-10 -34 Q-4 -42 2 -38M-14 -34 Q-12 -44 -4 -45", stroke: "#6B5D4D", "stroke-width": 2.5, fill: "none" }), s("path", { d: "M-20 -24 L-9 -36 L-4 -30 L-8 -18Z", fill: "#F4F1EC", stroke: "#8C8378" }), s("circle", { cx: -11, cy: -29, r: 1.3, fill: "#222" }), s("path", { d: "M-15 -20 L-15 -13", stroke: "#8C8378", "stroke-width": 2 })]; },
    veg: function () { return [s("circle", { cx: -8, cy: -19, r: 7, fill: "#D9480F" }), s("circle", { cx: 7, cy: -20, r: 8, fill: "#5C940D" }), s("path", { d: "M-2 -30 L2 -14 L-6 -14Z", fill: "#F08C00" }), s("rect", { x: -17, y: -16, width: 34, height: 16, rx: 2, fill: "#B08055", stroke: "#7A5230" }), s("path", { d: "M-17 -8H17", stroke: "#7A5230" })]; }
  };
  G.river = function (el) {
    var NAMES = { lion: "સિંહ", goat: "બકરી", veg: "શાક" }, KEYS = ["lion", "goat", "veg"];
    var st, hist, over;
    var svg = s("svg", { viewBox: "0 45 600 185", "class": "bk-svg bk-wide", role: "img", "aria-label": "નદી, માણસ, હોડી, સિંહ, બકરી અને શાકનું ખોખું" });
    var msg = status(), ctr = h("span", { "class": "bk-pillout" }), pickRow = h("div", { "class": "bk-row" });
    function reset() { st = { man: 0, lion: 0, goat: 0, veg: 0, boat: null }; hist = []; over = false; msg.textContent = "હોડીમાં જે મૂકવું હોય તેને અડો, પછી હોડી ચલાવો. હોડીમાં માણસ અને બીજું એક જ આવે."; draw(); }
    function bad(t) {
      if (t.goat !== t.man && t.lion === t.goat) return "સિંહ બકરીને ખાઈ ગયો!";
      if (t.goat !== t.man && t.goat === t.veg) return "બકરી શાક ખાઈ ગઈ!";
      return "";
    }
    function copy(t) { return { man: t.man, lion: t.lion, goat: t.goat, veg: t.veg, boat: t.boat }; }
    function draw() {
      clear(svg);
      add(svg, [s("rect", { width: 600, height: 230, fill: "#DFF1FB" }), s("circle", { cx: 545, cy: 78, r: 17, fill: "#FFD43B" }), s("rect", { x: 170, y: 120, width: 260, height: 110, fill: "#4DABF7" }), s("path", { d: "M190 160 q15 -8 30 0 t30 0M300 200 q15 -8 30 0 t30 0M340 150 q12 -7 24 0 t24 0", stroke: "#D0EBFF", "stroke-width": 3, fill: "none" }), s("path", { d: "M0 120 H165 Q180 175 170 230 H0Z", fill: "#69B34C" }), s("path", { d: "M600 120 H435 Q420 175 430 230 H600Z", fill: "#69B34C" })]);
      [0, 1].forEach(function (side) {
        KEYS.filter(function (k) { return st[k] === side && st.boat !== k; }).forEach(function (k) {
          var i = KEYS.indexOf(k), g = s("g", { transform: "translate(" + ((side ? 468 : 34) + i * 50) + ",165)", "class": "bk-hit", "data-k": k }, ART[k]());
          g.addEventListener("click", function () { choose(k); }); svg.appendChild(g);
        });
      });
      var bx = st.man ? 372 : 228, b = s("g", { transform: "translate(" + bx + ",172)" }, [s("path", { d: "M-52 -8 H52 L36 16 H-36Z", fill: "#8D5524", stroke: "#5B2410" })]);
      b.insertBefore(man(-20, -4), b.firstChild);
      if (st.boat) b.insertBefore(s("g", { transform: "translate(20,-5)" }, ART[st.boat]()), b.firstChild);
      svg.appendChild(b);
      clear(pickRow);
      KEYS.forEach(function (k) {
        var here = st[k] === st.man, bt = btn((st.boat === k ? "બહાર કાઢો: " : "હોડીમાં મૂકો: ") + NAMES[k], function () { choose(k); }, st.boat === k ? "is-on" : "");
        bt.disabled = !here || over; pickRow.appendChild(bt);
      });
      ctr.textContent = "ફેરા: " + hist.length;
      go.disabled = over; hintB.disabled = over; back.disabled = !hist.length;
    }
    function choose(k) { if (over || st[k] !== st.man) return; st.boat = st.boat === k ? null : k; draw(); }
    function row1() {
      hist.push(copy(st)); var c = st.boat; st.man = 1 - st.man; if (c) st[c] = st.man; st.boat = null;
      var b = bad(st);
      if (b) { over = true; msg.textContent = b + " 'પાછું લો' દબાવો અને ફરી વિચારો."; }
      else if (st.lion && st.goat && st.veg && st.man) { over = true; msg.textContent = hist.length === 7 ? "બધાં 7 ફેરામાં સલામત પાર પહોંચ્યાં. આનાથી ઓછા ફેરામાં ન થાય!" : "બધાં " + hist.length + " ફેરામાં સલામત પાર પહોંચ્યાં. 7 ફેરામાં પણ થઈ શકે. ફરી અજમાવશો?"; }
      else msg.textContent = "હજી સુધી બધું સલામત છે. " + (c ? "પાર ગયું: " + NAMES[c] + "." : "માણસ એકલો ગયો.");
      draw();
    }
    function solve() {
      function key(t) { return "" + t.man + t.lion + t.goat + t.veg; }
      var q = [{ t: copy(st), first: undefined }], seen = {}; seen[key(st)] = 1;
      while (q.length) {
        var c = q.shift(); if (key(c.t) === "1111") return c.first;
        [null].concat(KEYS).forEach(function (k) {
          if (k && c.t[k] !== c.t.man) return;
          var n = copy(c.t); n.man = 1 - n.man; if (k) n[k] = n.man;
          if (bad(n) || seen[key(n)]) return; seen[key(n)] = 1; q.push({ t: n, first: c.first === undefined ? k : c.first });
        });
      }
    }
    var go = btn("હોડી ચલાવો", row1, "bk-main"), back = btn("પાછું લો", function () { st = hist.pop(); st.boat = null; over = false; msg.textContent = "એક ફેરો પાછો લીધો."; draw(); }),
      hintB = btn("ઇશારો", function () { var k = solve(); msg.textContent = k ? "ઇશારો: આ વખતે સાથે લો: " + NAMES[k] + "." : "ઇશારો: આ વખતે એકલા જાઓ."; });
    add(el, [svg, pickRow, row([go, back, hintB, btn("ફરી શરૂ કરો", reset), ctr]), msg]); reset();
  };

  /* Stick cutting */
  G.stick = function (el) {
    var n = 4, stack = false, known = false;
    var svg = s("svg", { viewBox: "0 0 600 70", "class": "bk-svg", role: "img", "aria-label": "ટુકડામાં કપાયેલી લાકડી" }), msg = status();
    var num = h("output", {}), range = h("input", { type: "range", min: 2, max: 100, value: n, "aria-label": "ટુકડાની સંખ્યા", on: { input: function () { n = +range.value; known = false; draw(); } } });
    var guess = h("input", { type: "number", min: 0, max: 200, inputmode: "numeric", "aria-label": "કેટલા કાપ, તમારું અનુમાન" });
    function need() { return stack ? Math.ceil(Math.log(n) / Math.LN2 - 1e-9) : n - 1; }
    function draw() {
      num.textContent = n + " ટુકડા"; clear(svg);
      var gap = n > 40 ? 1.5 : 4, w = (580 - gap * (known ? n - 1 : 0)) / n;
      if (!known) add(svg, [s("rect", { x: 10, y: 22, width: 580, height: 24, rx: 6, fill: "#B08055", stroke: "#7A5230" })]);
      else for (var i = 0; i < n; i++) svg.appendChild(s("rect", { x: 10 + i * (w + gap), y: 22, width: w, height: 24, rx: Math.min(4, w / 3), fill: i % 2 ? "#C6976B" : "#B08055" }));
      if (!known) msg.textContent = n + " ટુકડા કરવા કેટલા કાપ જોઈએ" + (stack ? ", જો ટુકડા ઉપરાઉપરી મૂકીને એકસાથે કાપી શકાય?" : ", જો એક વખતે એક જ ટુકડો કપાય?");
    }
    function check() {
      if (guess.value === "") { msg.textContent = "પહેલાં અનુમાન લખો. ખોટું પડે તો પણ વાંધો નહીં."; return; }
      var g = +guess.value, a = need(); known = true; draw();
      msg.textContent = (g === a ? "હા, " + a + " કાપ. " : a + " કાપ જોઈએ, " + g + " નહીં. ") + (stack ? "દરેક કાપે ટુકડા બમણા થઈ શકે: 2, 4, 8, 16 ... " + a + " કાપ પછી વધુમાં વધુ " + Math.pow(2, a) + " ટુકડા થાય." : "શરૂઆતમાં 1 ટુકડો હોય છે, અને દરેક કાપે બરાબર 1 વધે છે. એટલે કાપ = ટુકડા ઓછા 1.");
    }
    add(el, [row([h("label", { "class": "bk-lab bk-grow" }, ["ખસેડો: ", range, " "]), num]), svg,
      row([h("label", { "class": "bk-lab" }, ["તમારું અનુમાન: ", guess]), btn("કાપો અને જુઓ", check, "bk-main"), btn("100 અજમાવો", function () { n = 100; range.value = 100; known = false; draw(); })]),
      row([select("નિયમ:", [["one", "એક વખતે એક ટુકડો"], ["stack", "ટુકડા ઉપરાઉપરી મૂકીને સાથે કાપો"]], "one", function (v) { stack = v === "stack"; known = false; draw(); })]), msg]);
    draw();
  };

  /* Quick dots */
  G.dots = function (el) {
    var max = 5, n = 0, right = 0, tries = 0, t, svg = s("svg", { viewBox: "0 0 300 180", "class": "bk-svg bk-small", role: "img", "aria-label": "એક નજરે ગણવાનાં ટપકાં" }), msg = status("'ટપકાં બતાવો' દબાવો. બે સેકન્ડ પછી તે સંતાઈ જશે."), keys = h("div", { "class": "bk-row" });
    function face(hide) { clear(svg); add(svg, [s("rect", { width: 300, height: 180, rx: 14, fill: hide ? "#F1E4D8" : "#FFF9DB" })]); if (hide) svg.appendChild(s("text", { x: 150, y: 105, "text-anchor": "middle", "font-size": 46, fill: "#A7430A" }, "?")); }
    function show() {
      var old = n; do { n = 1 + rnd(max); } while (n === old); face(false);
      shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, n).forEach(function (c) { svg.appendChild(s("circle", { cx: 45 + (c % 4) * 70, cy: 36 + Math.floor(c / 4) * 54, r: 17, fill: "#C2255C" })); });
      msg.textContent = "જુઓ!"; clearTimeout(t); t = setTimeout(function () { face(true); msg.textContent = "કેટલાં ટપકાં દેખાયાં?"; pad(true); }, 2000); pad(false);
    }
    function pad(on) { clear(keys); for (var i = 1; i <= max; i++) (function (i) { var b = btn(i, function () { tries++; if (i === n) { right++; msg.textContent = "હા, " + n + "! " + tries + " માંથી " + right + " સાચા."; } else msg.textContent = n + " હતાં. ફરી વખત ધ્યાનથી જુઓ. " + tries + " માંથી " + right + " સાચા."; pad(false); }, "bk-num"); b.disabled = !on; keys.appendChild(b); })(i); }
    add(el, [svg, keys, row([btn("ટપકાં બતાવો", show, "bk-main"), select("ક્યાં સુધી", [[3, "3"], [5, "5"], [8, "8"], [10, "10"]], 5, function (v) { max = +v; clearTimeout(t); n = 0; face(true); pad(false); msg.textContent = "'ટપકાં બતાવો' દબાવો."; })]), msg]);
    face(true); pad(false);
  };

  /* Shapes shared by pattern and memory */
  var SH = [
    ["લાલ ગોળ", function () { return s("circle", { cx: 20, cy: 20, r: 15, fill: "#E03131" }); }],
    ["વાદળી ચોરસ", function () { return s("rect", { x: 6, y: 6, width: 28, height: 28, fill: "#1971C2" }); }],
    ["લીલો ત્રિકોણ", function () { return s("path", { d: "M20 4 L36 34 H4Z", fill: "#2F9E44" }); }],
    ["પીળો તારો", function () { return s("path", { d: "M20 3 L25 15 L38 16 L28 24 L31 37 L20 30 L9 37 L12 24 L2 16 L15 15Z", fill: "#F59F00" }); }],
    ["જાંબલી દિલ", function () { return s("path", { d: "M20 35 L6 20 A8 8 0 0 1 20 11 A8 8 0 0 1 34 20Z", fill: "#9C36B5" }); }],
    ["નારંગી ચાંદો", function () { return s("path", { d: "M26 4 A16 16 0 1 0 36 28 A13 13 0 0 1 26 4Z", fill: "#E8590C" }); }]
  ];
  function pic(i) { return s("svg", { viewBox: "0 0 40 40", width: 40, height: 40, role: "img", "aria-label": SH[i][0] }, [SH[i][1]()]); }

  G.pattern = function (el) {
    var lvl = "1", line = h("div", { "class": "bk-line" }), opts = h("div", { "class": "bk-row" }), msg = status(), streak = 0;
    function numbers() {
      var a = 1 + rnd(9), d = 2 + rnd(5), k = rnd(lvl === "2" ? 2 : 6), q = [], why = "", i, x;
      if (k === 0) { for (i = 0; i < 6; i++) q.push(a + d * i); why = "દર વખતે " + d + " ઉમેરો."; }
      else if (k === 1) { a += 40; for (i = 0; i < 6; i++) q.push(a - d * i); why = "દર વખતે " + d + " ઓછા કરો."; }
      else if (k === 2) { a = 1 + rnd(4); for (i = 0; i < 6; i++) q.push(a * Math.pow(2, i)); why = "દર વખતે બમણું."; }
      else if (k === 3) { a = rnd(4); for (i = 0; i < 6; i++) q.push((i + 1 + a) * (i + 1 + a)); why = "વર્ગ સંખ્યાઓ: સંખ્યાને એ જ સંખ્યાથી ગુણો."; }
      else if (k === 4) { x = a; for (i = 0; i < 6; i++) { q.push(x); x += i + 1; } why = "દર વખતે કૂદકો 1 મોટો થાય છે."; }
      else { q = [a, a + d]; for (i = 2; i < 6; i++) q.push(q[i - 1] + q[i - 2]); why = "દરેક સંખ્યા તેની આગળની બે સંખ્યાનો સરવાળો છે."; }
      return { q: q, why: why };
    }
    function next() {
      clear(line); clear(opts); msg.textContent = "હવે શું આવે?";
      var ans, choices, why;
      if (lvl === "1") {
        var p = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2], [0, 1, 2, 1]][rnd(5)], c = shuffle([0, 1, 2, 3, 4, 5]), len = p.length * 2 + rnd(p.length), i;
        for (i = 0; i < len; i++) line.appendChild(pic(c[p[i % p.length]]));
        ans = c[p[len % p.length]]; choices = shuffle([c[0], c[1], c[2]]); why = "એ જ જૂથ ફરી ફરી આવે છે.";
      } else {
        var o = numbers(); why = o.why; ans = o.q[5]; o.q.slice(0, 5).forEach(function (x) { line.appendChild(h("span", { "class": "bk-chipn" }, x)); });
        choices = [ans]; [ans + 1, ans - 1, ans + 2, o.q[4] + (o.q[1] - o.q[0]), ans + 10].forEach(function (x) { if (choices.length < 4 && choices.indexOf(x) < 0 && x >= 0) choices.push(x); }); choices = shuffle(choices);
      }
      line.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?"));
      choices.forEach(function (x) {
        var b = h("button", { type: "button", "class": "bk-btn bk-num", on: { click: function () {
          [].forEach.call(opts.children, function (y) { y.disabled = true; });
          var ok = x === ans; streak = ok ? streak + 1 : 0; b.classList.add(ok ? "ok" : "no");
          msg.textContent = (ok ? "સાચું! " : "સાચો જવાબ: " + (lvl === "1" ? SH[ans][0] : ans) + ". ") + why + (ok && streak > 1 ? " લાગલગાટ " + streak + " સાચા." : "");
        } } }, lvl === "1" ? pic(x) : x); opts.appendChild(b);
      });
    }
    add(el, [line, opts, row([btn("બીજી ભાત", next, "bk-main"), select("સ્તર", [["1", "આકાર (3 થી 6 વર્ષ)"], ["2", "સંખ્યા (6 થી 8)"], ["3", "અઘરી સંખ્યા (8 થી ઉપર)"]], "1", function (v) { lvl = v; streak = 0; next(); })]), msg]); next();
  };

  G.memory = function (el) {
    var grid = h("div", { "class": "bk-mem" }), msg = status(), pairs = 6, open, turns, found, lock;
    function start() {
      clear(grid); open = []; turns = 0; found = 0; lock = false; msg.textContent = "બે પત્તાં ખોલો. બધી " + pairs + " જોડ શોધો.";
      var ids = []; for (var i = 0; i < pairs; i++) ids.push(i, i);
      shuffle(ids).forEach(function (id, pos) {
        var c = h("button", { type: "button", "class": "bk-mcard", "aria-label": "પત્તું " + (pos + 1) + ", ઊંધું" });
        c.addEventListener("click", function () {
          if (lock || c.classList.contains("up")) return;
          c.classList.add("up"); c.appendChild(pic(id)); c.setAttribute("aria-label", "પત્તું " + (pos + 1) + ", " + SH[id][0]); open.push([c, id, pos]);
          if (open.length < 2) return;
          turns++;
          if (open[0][1] === open[1][1]) { found++; open = []; msg.textContent = found === pairs ? turns + " વારામાં બધી જોડ મળી ગઈ!" : "જોડ મળી! હજી " + (pairs - found) + " બાકી."; }
          else { lock = true; msg.textContent = "જોડ નથી. ક્યાં છે તે યાદ રાખો."; setTimeout(function () { open.forEach(function (o) { o[0].classList.remove("up"); clear(o[0]); o[0].setAttribute("aria-label", "પત્તું " + (o[2] + 1) + ", ઊંધું"); }); open = []; lock = false; }, 1100); }
        });
        grid.appendChild(c);
      });
    }
    add(el, [grid, row([btn("નવી રમત", start, "bk-main"), select("જોડ", [[3, "3"], [4, "4"], [6, "6"]], 6, function (v) { pairs = +v; start(); })]), msg]); start();
  };

  /* Sudoku 4 x 4 */
  G.sudoku = function (el) {
    var grid = h("div", { "class": "bk-sud" }), msg = status(), sol, val, fixed, cells;
    function fits(v, i, n) { for (var j = 0; j < 16; j++) if (j !== i && v[j] === n) { var r = i >> 2, c = i % 4, R = j >> 2, C = j % 4; if (r === R || c === C || (r >> 1 === R >> 1 && c >> 1 === C >> 1)) return false; } return true; }
    function count(v) { var i = v.indexOf(0); if (i < 0) return 1; var t = 0; for (var n = 1; n < 5 && t < 2; n++) if (fits(v, i, n)) { v[i] = n; t += count(v); v[i] = 0; } return t; }
    function make() {
      var base = [1, 2, 3, 4, 3, 4, 1, 2, 2, 1, 4, 3, 4, 3, 2, 1], m = shuffle([1, 2, 3, 4]), rows = rnd(2) ? [1, 0, 2, 3] : [0, 1, 3, 2], cols = rnd(2) ? [1, 0, 2, 3] : [2, 3, 0, 1];
      sol = []; for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) sol.push(m[base[rows[r] * 4 + cols[c]] - 1]);
      val = sol.slice(); var left = 16; shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]).forEach(function (i) { if (left <= 6) return; var k = val[i]; val[i] = 0; if (count(val.slice()) !== 1) val[i] = k; else left--; });
      fixed = val.map(function (x) { return x > 0; }); msg.textContent = "સંખ્યા બદલવા ખાનાને અડો. દરેક આડી હાર, ઊભી હાર અને 2 બાય 2 ના ખાનામાં 1, 2, 3 અને 4 જોઈએ."; draw();
    }
    function draw() {
      clear(grid); cells = val.map(function (v, i) {
        var b = h("button", { type: "button", "class": "bk-cell" + (fixed[i] ? " fix" : "") + (v && !fits(val, i, v) ? " bad" : ""), "aria-label": "આડી હાર " + ((i >> 2) + 1) + ", ઊભી હાર " + (i % 4 + 1) + ", " + (v || "ખાલી") }, v || "");
        if (!fixed[i]) b.addEventListener("click", function () { val[i] = (val[i] + 1) % 5; draw(); cells[i].focus(); if (val.indexOf(0) < 0 && val.every(function (x, j) { return fits(val, j, x); })) msg.textContent = "ઉકલી ગયું! દરેક હાર અને ખાનું બરાબર છે."; });
        grid.appendChild(b); return b;
      });
    }
    add(el, [grid, row([btn("નવું સુડોકુ", make, "bk-main"), btn("મારી સંખ્યાઓ ભૂંસો", function () { val = val.map(function (x, i) { return fixed[i] ? x : 0; }); draw(); }),
      btn("ઇશારો", function () { var e = []; val.forEach(function (x, i) { if (x !== sol[i]) e.push(i); }); if (e.length) { var i = e[rnd(e.length)]; val[i] = sol[i]; draw(); msg.textContent = "મેં એક ખાનું ભરી દીધું. તે ત્યાં કેમ બેસે છે, સમજાય છે?"; } })]), msg]); make();
  };

  /* Times tables */
  G.tables = function (el) {
    var t = "mix", left = 0, right = 0, asked = 0, timer, ans, q = h("p", { "class": "bk-big" }, "7 × 8 = ?"), opts = h("div", { "class": "bk-row" }), msg = status("સાઠ સેકન્ડ. કેટલા સાચા પડે? તમારો જ સ્કોર તોડો."), clock = h("span", { "class": "bk-pillout" }, "60 સે.");
    function ask() {
      var a = t === "mix" ? 2 + rnd(11) : +t, b = 2 + rnd(11); ans = a * b; q.textContent = a + " × " + b + " = ?";
      var c = [ans]; shuffle([ans + a, ans - a, ans + b, ans - b, ans + 10, ans + 1, ans - 2]).forEach(function (x) { if (c.length < 4 && x > 0 && c.indexOf(x) < 0) c.push(x); });
      clear(opts); shuffle(c).forEach(function (x) { opts.appendChild(btn(x, function () { asked++; if (x === ans) { right++; msg.textContent = "સાચું."; } else msg.textContent = a + " × " + b + " = " + ans; ask(); }, "bk-num")); });
    }
    function stop() {
      clearInterval(timer); clear(opts); var best = load("bk-tables-v1", {}), rec = !best[t] || right > best[t]; if (rec) { best[t] = right; save("bk-tables-v1", best); }
      msg.textContent = "સમય પૂરો! " + asked + " માંથી " + right + " સાચા. " + (rec ? "આ ફોનમાં તમારો આ સૌથી વધારે સ્કોર છે." : "આ ફોનમાં તમારો સૌથી વધારે સ્કોર " + best[t] + " છે."); clock.textContent = "0 સે."; go.disabled = false;
    }
    var go = btn("શરૂ કરો", function () { right = asked = 0; left = 60; go.disabled = true; msg.textContent = "ચાલુ!"; ask(); clearInterval(timer); clock.textContent = "60 સે."; timer = setInterval(function () { left--; clock.textContent = left + " સે."; if (left <= 0) stop(); }, 1000); }, "bk-main");
    var list = [["mix", "બધા ભેગા, 2 થી 12"]]; for (var i = 2; i <= 12; i++) list.push([i, i + " નો ઘડિયો"]);
    add(el, [q, opts, row([go, clock, select("પ્રૅક્ટિસ", list, "mix", function (v) { t = v; clearInterval(timer); go.disabled = false; clear(opts); clock.textContent = "60 સે."; msg.textContent = "'શરૂ કરો' દબાવો."; })]), msg]);
  };

  /* Tower of Hanoi */
  G.hanoi = function (el) {
    var n = 3, pegs, held, moves, svg = s("svg", { viewBox: "0 0 600 218", "class": "bk-svg", role: "img", "aria-label": "ચકતીવાળી ત્રણ ખીલી" }), msg = status(), ctr = h("span", { "class": "bk-pillout" }), keys = h("div", { "class": "bk-row" });
    var COL = ["#E03131", "#F59F00", "#2F9E44", "#1971C2", "#9C36B5", "#0B7285"];
    function start() { pegs = [[], [], []]; for (var i = n; i > 0; i--) pegs[0].push(i); held = null; moves = 0; msg.textContent = "આખો મિનારો ખીલી C પર લઈ જાઓ. એક વખતે એક ચકતી, અને નાની ઉપર મોટી ક્યારેય નહીં."; draw(); }
    function tap(p) {
      if (pegs[2].length === n) return;
      if (held === null) { if (!pegs[p].length) { msg.textContent = "તે ખીલી ખાલી છે."; return; } held = p; msg.textContent = "હવે ખીલી " + "ABC"[p] + " ની ઉપરની ચકતી ક્યાં મૂકવી તે પસંદ કરો."; }
      else if (held === p) { held = null; msg.textContent = "પાછી મૂકી."; }
      else {
        var d = pegs[held][pegs[held].length - 1], top = pegs[p][pegs[p].length - 1];
        if (top && top < d) { msg.textContent = "નાની ચકતી ઉપર મોટી ન મૂકાય."; held = null; }
        else { pegs[p].push(pegs[held].pop()); held = null; moves++; var min = Math.pow(2, n) - 1; msg.textContent = pegs[2].length === n ? (moves === min ? moves + " ચાલમાં પૂરું, આનાથી ઓછી ચાલમાં ન થાય!" : moves + " ચાલમાં પૂરું. ઓછામાં ઓછી " + min + " ચાલમાં થાય.") : "સરસ ચાલ."; }
      }
      draw();
    }
    function draw() {
      clear(svg); svg.appendChild(s("rect", { x: 10, y: 185, width: 580, height: 12, rx: 4, fill: "#8D5524" }));
      pegs.forEach(function (p, i) {
        var x = 110 + i * 190; add(svg, [s("rect", { x: x - 5, y: 45, width: 10, height: 140, fill: "#B08055" }), s("text", { x: x, y: 215, "text-anchor": "middle", "font-size": 21, fill: "#5B2410" }, "ABC"[i])]);
        p.forEach(function (d, j) { var w = 44 + d * 21, up = held === i && j === p.length - 1; svg.appendChild(s("rect", { x: x - w / 2, y: up ? 14 : 185 - (j + 1) * 20, width: w, height: 18, rx: 8, fill: COL[d - 1] })); });
        var hit = s("rect", { x: x - 95, y: 0, width: 190, height: 200, fill: "transparent", "class": "bk-hit" }); hit.addEventListener("click", function () { tap(i); }); svg.appendChild(hit);
      });
      ctr.textContent = "ચાલ: " + moves + " (ઓછામાં ઓછી: " + (Math.pow(2, n) - 1) + ")";
    }
    [0, 1, 2].forEach(function (i) { keys.appendChild(btn("ખીલી " + "ABC"[i], function () { tap(i); })); });
    add(el, [svg, keys, row([select("ચકતી", [[3, "3"], [4, "4"], [5, "5"], [6, "6"]], 3, function (v) { n = +v; start(); }), btn("ફરી શરૂ કરો", start), ctr]), msg]); start();
  };

  /* Two jugs */
  G.jugs = function (el) {
    var SETS = { a: [3, 5, 4, 6], b: [4, 9, 6, 8], c: [5, 8, 2, 4] }, k = "a", A, B, T, best, x, y, steps, won, svg = s("svg", { viewBox: "0 0 600 200", "class": "bk-svg bk-mid", role: "img", "aria-label": "પાણીના બે જગ" }), msg = status(), keys = h("div", { "class": "bk-row" }), ctr = h("span", { "class": "bk-pillout" });
    function start() { A = SETS[k][0]; B = SETS[k][1]; T = SETS[k][2]; best = SETS[k][3]; x = y = steps = 0; won = false; msg.textContent = "એક જગમાં બરાબર " + T + " લિટર પાણી લાવો. જગ પર માપની નિશાની નથી."; draw(); }
    function act(f) { return function () { if (won) return; var a = x, b = y; f(); if (a === x && b === y) { msg.textContent = "કંઈ બદલાયું નહીં."; return; } steps++; won = x === T || y === T; msg.textContent = won ? steps + " પગલાંમાં બરાબર " + T + " લિટર. " + (steps === best ? "આનાથી ઓછામાં ન થાય!" : best + " પગલાંમાં પણ થઈ શકે.") : "નાનો જગ: " + x + ". મોટો જગ: " + y + "."; draw(); }; }
    function jug(cx, cap, v) { var H = cap * 16, w = 100, top = 180 - H; return [s("rect", { x: cx - w / 2, y: 180 - v * 16, width: w, height: v * 16, fill: "#4DABF7" }), s("path", { d: "M" + (cx - w / 2) + " " + top + " V180 H" + (cx + w / 2) + " V" + top, fill: "none", stroke: "#5B2410", "stroke-width": 4 }), s("path", { d: "M" + (cx + w / 2) + " " + (top + 12) + " q26 " + H * 0.3 + " 0 " + H * 0.6, fill: "none", stroke: "#5B2410", "stroke-width": 4 }), s("text", { x: cx, y: 204, "text-anchor": "middle", "font-size": 22, fill: "#5B2410" }, cap + " લિટર: અત્યારે " + v)]; }
    function draw() {
      clear(svg); svg.setAttribute("viewBox", "60 " + (168 - B * 16) + " 480 " + (B * 16 + 42)); add(svg, jug(180, A, x).concat(jug(420, B, y)));
      clear(keys); [[A + " વાળો ભરો", act(function () { x = A; })], [B + " વાળો ભરો", act(function () { y = B; })], [A + " વાળો ખાલી કરો", act(function () { x = 0; })], [B + " વાળો ખાલી કરો", act(function () { y = 0; })],
        [A + " માંથી " + B + " માં રેડો", act(function () { var m = Math.min(x, B - y); x -= m; y += m; })], [B + " માંથી " + A + " માં રેડો", act(function () { var m = Math.min(y, A - x); y -= m; x += m; })]].forEach(function (b) { keys.appendChild(btn(b[0], b[1])); });
      ctr.textContent = "પગલાં: " + steps;
    }
    add(el, [svg, keys, row([select("કોયડો", [["a", "3 અને 5, બનાવો 4"], ["c", "5 અને 8, બનાવો 2"], ["b", "4 અને 9, બનાવો 6"]], "a", function (v) { k = v; start(); }), btn("ફરી શરૂ કરો", start), ctr]), msg]); start();
  };

  /* Heavy coin */
  G.coins = function (el) {
    var heavy, pos, left, done, svg = s("svg", { viewBox: "0 0 600 190", "class": "bk-svg", role: "img", "aria-label": "બે પલ્લાનું ત્રાજવું" }), msg = status(), bar = h("div", { "class": "bk-coins" }), log = h("ol", { "class": "bk-log" }), mode, tilt;
    function start() { heavy = rnd(9); pos = [0, 0, 0, 0, 0, 0, 0, 0, 0]; left = 2; done = false; mode = "weigh"; tilt = 0; clear(log); msg.textContent = "9 માંથી એક સિક્કો ભારે છે. સિક્કાને અડો: એક વાર ડાબા પલ્લા માટે, બે વાર જમણા માટે. 2 વાર તોળી શકાશે."; draw(); }
    function names(p) { return pos.map(function (v, i) { return v === p ? i + 1 : 0; }).filter(Boolean); }
    function weigh() {
      var L = names(1), R = names(2);
      if (!L.length || L.length !== R.length) { msg.textContent = "બંને પલ્લામાં સરખી સંખ્યામાં સિક્કા મૂકો."; return; }
      left--; tilt = pos[heavy] === 1 ? -1 : pos[heavy] === 2 ? 1 : 0; var t = tilt === 0 ? "બંને સરખા" : tilt < 0 ? "ડાબી બાજુ ભારે" : "જમણી બાજુ ભારે";
      log.appendChild(h("li", {}, L.join(", ") + " સામે " + R.join(", ") + ": " + t)); draw();
      if (left) msg.textContent = "પરિણામ: " + t + ". હજી એક વાર તોળી શકાશે. ખસેડવા સિક્કાને અડો."; else { mode = "guess"; msg.textContent = "પરિણામ: " + t + ". હવે જે સિક્કો ભારે લાગે તેને અડો."; draw(); }
    }
    function tap(i) {
      if (done) return;
      if (mode === "guess") { done = true; msg.textContent = i === heavy ? "સાચું! સિક્કો " + (i + 1) + " ભારે છે. દર વખતે આવું થઈ શકે, કે નસીબ હતું?" : "ભારે સિક્કો " + (heavy + 1) + " હતો. ઇશારો: 9 ને ત્રણ ત્રણનાં ત્રણ જૂથમાં વહેંચો."; draw(); return; }
      tilt = 0; pos[i] = (pos[i] + 1) % 3; draw();
    }
    function draw() {
      clear(svg); var a = tilt * 14;
      add(svg, [s("path", { d: "M300 60 L280 176 H320Z", fill: "#8D5524" }), s("path", { d: "M130 " + (60 - a) + " L470 " + (60 + a), stroke: "#5B2410", "stroke-width": 7, "stroke-linecap": "round" }), s("circle", { cx: 300, cy: 60, r: 8, fill: "#F59F00" })]);
      [[130, -a, 1], [470, a, 2]].forEach(function (p) {
        var y = 130 + p[1]; add(svg, [s("path", { d: "M" + p[0] + " " + (60 + p[1]) + " L" + (p[0] - 80) + " " + y + " H" + (p[0] + 80) + "Z", fill: "none", stroke: "#5B2410", "stroke-width": 1.5 }), s("path", { d: "M" + (p[0] - 85) + " " + y + " H" + (p[0] + 85) + " Q" + p[0] + " " + (y + 36) + " " + (p[0] - 85) + " " + y, fill: "#E9C79B", stroke: "#5B2410" })]);
        names(p[2]).forEach(function (c, i, arr) { var x = p[0] + (i - (arr.length - 1) / 2) * Math.min(34, 150 / arr.length); add(svg, [s("circle", { cx: x, cy: y - 13, r: 13, fill: "#FCC419", stroke: "#A7430A" }), s("text", { x: x, y: y - 7, "text-anchor": "middle", "font-size": 18, fill: "#5B2410" }, c)]); });
      });
      clear(bar); pos.forEach(function (v, i) { bar.appendChild(h("button", { type: "button", "class": "bk-coin p" + v, "aria-label": "સિક્કો " + (i + 1) + (v === 1 ? ", ડાબું પલ્લું" : v === 2 ? ", જમણું પલ્લું" : ", ટેબલ પર"), on: { click: function () { tap(i); } } }, [i + 1, h("small", {}, v === 1 ? "ડાબે" : v === 2 ? "જમણે" : "ટેબલ")])); });
      w.disabled = mode !== "weigh"; c.disabled = mode !== "weigh";
    }
    var w = btn("તોળો", weigh, "bk-main"), c = btn("પલ્લાં ખાલી કરો", function () { pos = pos.map(function () { return 0; }); tilt = 0; draw(); });
    add(el, [svg, bar, row([w, c, btn("નવા સિક્કા", start)]), msg, log]); start();
  };

  /* Computer guesses your number */
  G.guess = function (el) {
    var lo, hi, n, q = h("p", { "class": "bk-big" }), keys = h("div", { "class": "bk-row" }), msg = status(), bar = h("div", { "class": "bk-range" }, h("span", {}));
    function start() { lo = 1; hi = 100; n = 0; msg.textContent = "1 થી 100 માંથી એક પૂર્ણ સંખ્યા ધારો. હું વધુમાં વધુ 7 હા-નાના સવાલમાં શોધી કાઢીશ."; ask(); }
    function ask() {
      bar.firstChild.style.left = (lo - 1) + "%"; bar.firstChild.style.width = (hi - lo + 1) + "%"; clear(keys);
      if (lo === hi) { q.textContent = "તમારી સંખ્યા " + lo + " છે."; msg.textContent = n + " સવાલમાં મળી ગઈ. દરેક સવાલ અડધી સંખ્યાઓ કાઢી નાખે છે: 100, 50, 25, 13, 7, 4, 2, 1. હવે વારો બદલો: ઘરમાં કોઈ સંખ્યા ધારે અને તમે આ જ રીતે શોધો."; keys.appendChild(btn("ફરી રમો", start, "bk-main")); return; }
      var m = Math.floor((lo + hi) / 2); q.textContent = "સવાલ " + (n + 1) + ": શું તે " + m + " થી મોટી છે?";
      add(keys, [btn("હા", function () { n++; lo = m + 1; ask(); }, "bk-main"), btn("ના", function () { n++; hi = m; ask(); }, "bk-main")]);
    }
    add(el, [q, bar, keys, msg]); start();
  };

  /* Magic square */
  G.magic = function (el) {
    var v, sel = 0, grid = h("div", { "class": "bk-magic" }), pal = h("div", { "class": "bk-row" }), msg = status(), LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], out = h("p", { "class": "bk-small-note" });
    function start() { v = [0, 0, 0, 0, 0, 0, 0, 0, 0]; sel = 1; msg.textContent = "સંખ્યા પસંદ કરો, પછી ખાનાને અડો. દરેક આડી, ઊભી અને ત્રાંસી લીટીનો સરવાળો 15 થવો જોઈએ."; draw(); }
    function draw() {
      clear(grid); clear(pal);
      v.forEach(function (x, i) { grid.appendChild(h("button", { type: "button", "class": "bk-cell", "aria-label": "ખાનું " + (i + 1) + ", " + (x || "ખાલી"), on: { click: function () { if (v[i]) { sel = v[i]; v[i] = 0; } else if (sel) { v[i] = sel; sel = 0; for (var k = 1; k < 10; k++) if (v.indexOf(k) < 0) { sel = k; break; } } check(); draw(); } } }, x || "")); });
      for (var k = 1; k < 10; k++) (function (k) { var b = btn(k, function () { sel = k; draw(); }, "bk-num" + (sel === k ? " is-on" : "")); b.disabled = v.indexOf(k) >= 0; pal.appendChild(b); })(k);
      var full = LINES.filter(function (l) { return l.every(function (i) { return v[i]; }); }), good = full.filter(function (l) { return v[l[0]] + v[l[1]] + v[l[2]] === 15; });
      out.textContent = "15 થતી લીટી: 8 માંથી " + good.length + (full.length > good.length ? ". ભરાયેલી પણ 15 ન થતી લીટી: " + (full.length - good.length) : "");
    }
    function check() { var ok = LINES.every(function (l) { return v[l[0]] && v[l[1]] && v[l[2]] && v[l[0]] + v[l[1]] + v[l[2]] === 15; }); msg.textContent = ok ? "બરાબર જાદુઈ ચોરસ! લોકો તેને 2,000 વર્ષથી વધારે સમયથી જાણે છે." : "સંખ્યા પાછી લેવા ભરેલા ખાનાને અડો."; }
    add(el, [grid, pal, out, row([btn("ફરી શરૂ કરો", start), btn("ઇશારો", function () { msg.textContent = v[4] === 5 ? "બેકી સંખ્યાઓ 2, 4, 6 અને 8 ખૂણામાં આવે." : "વચ્ચેનું ખાનું ચાર લીટીમાં આવે છે. કઈ સંખ્યા ત્યાં ચાલે? 5 અજમાવો."; })]), msg]); start();
  };

  /* 21 sticks */
  G.nim = function (el) {
    var n, smart = "1", busy, svg = s("svg", { viewBox: "0 0 600 90", "class": "bk-svg", role: "img", "aria-label": "બાકી રહેલી સળી" }), msg = status(), keys = h("div", { "class": "bk-row" });
    function draw(gone) { clear(svg); for (var i = 0; i < 21; i++) svg.appendChild(s("g", { opacity: i < n ? 1 : 0.13 }, [s("rect", { x: 16 + i * 27.5, y: 22, width: 7, height: 58, rx: 2, fill: "#C6976B" }), s("circle", { cx: 19.5 + i * 27.5, cy: 20, r: 7, fill: "#C9530C" })])); clear(keys); [1, 2, 3].forEach(function (k) { var b = btn(k + " લો", function () { me(k); }, "bk-main"); b.disabled = busy || k > n; keys.appendChild(b); }); }
    function start() { n = 21; busy = false; msg.textContent = "21 સળી. દરેક વારે 1, 2 કે 3 લો. છેલ્લી લે તે જીતે. પહેલાં તમે."; draw(); }
    function me(k) {
      n -= k; if (!n) { busy = true; msg.textContent = "છેલ્લી સળી તમે લીધી. તમે જીત્યા! તમારી યુક્તિ કેમ ચાલી, કહી શકશો?"; draw(); return; }
      busy = true; msg.textContent = "તમે " + k + " લીધી, " + n + " બાકી. મારો વારો ..."; draw();
      setTimeout(function () { var c = smart === "1" && n % 4 ? n % 4 : 1 + rnd(Math.min(3, n)); n -= c; busy = !n; msg.textContent = n ? "મેં " + c + " લીધી. " + n + " બાકી. તમારો વારો." : "મેં છેલ્લી " + c + " લીધી. આ વખતે હું જીત્યો. ઇશારો: છેલ્લે મારા માટે કેટલી સળી બાકી રાખવી છે?"; draw(); }, 700);
    }
    add(el, [svg, keys, row([btn("નવી રમત", start), select("કમ્પ્યુટર કેવું રમે", [["1", "હોશિયારીથી"], ["0", "ગમે તેમ"]], "1", function (v) { smart = v; start(); })]), msg]); start();
  };

  /* Queens */
  G.queens = function (el) {
    var n = 4, q, grid = h("div", { "class": "bk-queens" }), msg = status();
    function hits(i) { return q.some(function (j) { if (i === j) return false; var r = Math.floor(i / n), c = i % n, R = Math.floor(j / n), C = j % n; return r === R || c === C || Math.abs(r - R) === Math.abs(c - C); }); }
    function start() { q = []; msg.textContent = n + " રાણી એવી રીતે મૂકો કે કોઈ બે એક જ આડી, ઊભી કે ત્રાંસી લીટીમાં ન હોય."; draw(); }
    function draw() {
      clear(grid); grid.style.gridTemplateColumns = "repeat(" + n + ",1fr)"; grid.style.maxWidth = Math.min(420, n * 62) + "px";
      for (var i = 0; i < n * n; i++) (function (i) {
        var on = q.indexOf(i) >= 0, bad = on && hits(i), r = Math.floor(i / n), c = i % n;
        grid.appendChild(h("button", { type: "button", "class": "bk-sq" + ((r + c) % 2 ? " dark" : "") + (bad ? " bad" : ""), "aria-label": "આડી હાર " + (r + 1) + ", ઊભી હાર " + (c + 1) + (on ? ", રાણી" : ", ખાલી"), on: { click: function () { if (on) q.splice(q.indexOf(i), 1); else q.push(i); var clash = q.some(hits); msg.textContent = q.length === n && !clash ? "ઉકલી ગયું! બધી " + n + " રાણી સલામત છે." + (n < 8 ? " હવે મોટું બોર્ડ અજમાવો." : " આ બોર્ડ પર 92 જવાબ છે.") : clash ? "લાલ રાણીઓ એકબીજીને મારી શકે છે." : n + " માંથી " + q.length + " મૂકી, બધી સલામત."; draw(); } } }, on ? "♛" : ""));
      })(i);
    }
    add(el, [grid, row([select("બોર્ડ", [[4, "4 બાય 4"], [5, "5 બાય 5"], [6, "6 બાય 6"], [7, "7 બાય 7"], [8, "8 બાય 8"]], 4, function (v) { n = +v; start(); }), btn("ભૂંસો", start)]), msg]); start();
  };

  function bars(rows) { return h("div", { "class": "bk-bars" }, rows.map(function (r) { var f = h("span", {}); f.style.width = Math.max(1, r[1] * 100) + "%"; return h("div", { "class": "bk-bar" }, [h("span", { "class": "bk-bl" }, r[0]), h("span", { "class": "bk-bt" }, f), h("b", {}, r[2])]); })); }

  /* Three doors */
  G.monty = function (el) {
    var car, pick, shown, phase, tot = { stay: [0, 0], swap: [0, 0] }, doors = h("div", { "class": "bk-doors" }), msg = status(), res = h("div", {}), keys = h("div", { "class": "bk-row" });
    function start() { car = rnd(3); pick = shown = -1; phase = 0; msg.textContent = "એક બારણા પાછળ ઇનામ છે. એક બારણું પસંદ કરો."; draw(); }
    function choose(i) { if (phase) return; pick = i; var o = [0, 1, 2].filter(function (d) { return d !== i && d !== car; }); shown = o[rnd(o.length)]; phase = 1; msg.textContent = "ઇનામ ક્યાં છે તે મને ખબર છે. હું બારણું " + (shown + 1) + " ખોલું છું: ખાલી. બારણું " + (i + 1) + " જ રાખવું છે કે બદલવું છે?"; draw(); }
    function end(sw) { if (sw) pick = 3 - pick - shown; phase = 2; var win = pick === car, t = tot[sw ? "swap" : "stay"]; t[1]++; if (win) t[0]++; msg.textContent = (win ? "તમે જીત્યા! " : "ખાલી. ઇનામ બારણા " + (car + 1) + " પાછળ હતું. ") + "ફરી રમો, કે કમ્પ્યુટરને 1,000 વાર રમવા દો."; draw(); }
    function draw() {
      clear(doors); clear(keys);
      [0, 1, 2].forEach(function (i) { var open = (phase && i === shown) || phase === 2, b = h("button", { type: "button", "class": "bk-door" + (open ? " open" : "") + (i === pick ? " pick" : ""), "aria-label": "બારણું " + (i + 1), on: { click: function () { choose(i); } } }, open ? (i === car ? "★ ઇનામ" : "ખાલી") : i + 1); b.disabled = phase > 0; doors.appendChild(b); });
      if (phase === 1) add(keys, [btn("એ જ રાખો", function () { end(false); }, "bk-main"), btn("બદલો", function () { end(true); }, "bk-main")]);
      else keys.appendChild(btn("નવી રમત", start, phase ? "bk-main" : ""));
      keys.appendChild(btn("બંને 1,000 વાર રમો", function () { ["stay", "swap"].forEach(function (k) { for (var i = 0; i < 1000; i++) { var same = rnd(3) === rnd(3); tot[k][1]++; if (k === "stay" ? same : !same) tot[k][0]++; } }); table(); }));
      table();
    }
    function table() { clear(res); if (!tot.stay[1] && !tot.swap[1]) return; res.appendChild(bars([["એ જ રાખવાથી જીત", tot.stay], ["બદલવાથી જીત", tot.swap]].map(function (r) { var p = r[1][1] ? r[1][0] / r[1][1] : 0; return [r[0], p, r[1][1] ? r[1][1] + " માંથી " + Math.round(p * 1000) / 10 + "%" : "હજી બાકી"]; }))); }
    add(el, [doors, keys, msg, res]); start();
  };

  /* Birthdays */
  G.birthday = function (el) {
    var n = 23, out = h("output", {}, "23 માણસ"), res = h("div", {}), msg = status(), range = h("input", { type: "range", min: 2, max: 80, value: 23, "aria-label": "રૂમમાં માણસો", on: { input: function () { n = +range.value; out.textContent = n + " માણસ"; draw(null); } } });
    function theory() { var p = 1; for (var i = 0; i < n; i++) p *= (365 - i) / 365; return 1 - p; }
    function draw(sim) { clear(res); var t = theory(), r = [["ગણતરીથી", t, (t * 100).toFixed(1) + "%"]]; if (sim !== null) r.push(["1,000 રૂમ", sim, (sim * 100).toFixed(1) + "%"]); res.appendChild(bars(r)); msg.textContent = n + " માણસની " + n * (n - 1) / 2 + " જોડ બને. બેનો જન્મદિવસ એક હોવાની શક્યતા કેટલી? અનુમાન કરો, પછી ખસેડો."; }
    add(el, [row([h("label", { "class": "bk-lab bk-grow" }, ["કેટલા માણસ: ", range, " "]), out]), res, row([btn("1,000 રૂમ ભરીને જુઓ", function () { var hit = 0; for (var i = 0; i < 1000; i++) { var seen = {}, k = 0; while (k < n) { var d = rnd(365); if (seen[d]) { hit++; break; } seen[d] = 1; k++; } } draw(hit / 1000); }, "bk-main")]), msg]); draw(null);
  };

  /* opens the folded part that a link points to, and everything around it */
  function open(id) {
    var el = id && document.getElementById(id); if (!el) return false;
    for (var x = el; x; x = x.parentNode) if (x.tagName === "DETAILS") x.open = true;
    el.scrollIntoView({ block: "start" }); return true;
  }
  function initFolds() {
    function go() { open(decodeURIComponent(location.hash.slice(1))); }
    document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[href^='#']"); if (a && a.getAttribute("href").length > 1 && open(a.getAttribute("href").slice(1))) { e.preventDefault(); history.replaceState(null, "", a.getAttribute("href")); } });
    window.addEventListener("hashchange", go); if (location.hash.length > 1) setTimeout(go, 60);
  }

  window.BK = { open: open, h: h, s: s, add: add, clear: clear, btn: btn, rnd: rnd, shuffle: shuffle, load: load, save: save, status: status, row: row, select: select, SH: SH, pic: pic };

  function initGames() {
    [].forEach.call(document.querySelectorAll("[data-bk-game]"), function (el) { var f = G[el.getAttribute("data-bk-game")]; if (f) { clear(el); f(el); } });
  }
  function init() { initTicks(); initQuiz(); initPicker(); initGames(); initFolds(); }
  if (document.readyState !== "loading") init(); else document.addEventListener("DOMContentLoaded", init);
})();
