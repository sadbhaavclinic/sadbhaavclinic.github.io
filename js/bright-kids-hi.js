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
      if (out) out.textContent = cards.length + " में से " + n + " हल किए";
    }
    cards.forEach(function (c) {
      var id = c.getAttribute("data-id"), box = h("input", { type: "checkbox" });
      box.checked = !!done[id]; c.classList.toggle("is-done", box.checked);
      box.addEventListener("change", function () {
        if (box.checked) done[id] = 1; else delete done[id];
        c.classList.toggle("is-done", box.checked); save(KEY, done); show();
      });
      c.appendChild(h("label", { "class": "bk-tick no-print" }, [box, " हमने हल की"]));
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
        out.textContent = a ? a + " जवाबों में से " + r + " सही" + (a === items.length ? (r === a ? "। पूरे अंक!" : "। जो ग़लत हुए उन पर बात करें, फिर दोबारा खेलें।") : "") : "";
      }
      items.forEach(function (it) {
        var bs = [].slice.call(it.querySelectorAll("button")), ok = +it.getAttribute("data-ok"), why = it.querySelector(".bk-why");
        bs.forEach(function (b, i) {
          b.addEventListener("click", function () {
            if (it.hasAttribute("data-done")) return;
            it.setAttribute("data-done", i === ok ? "1" : "0");
            bs.forEach(function (x, j) { x.disabled = true; if (j === ok) x.classList.add("ok"); else if (j === i) x.classList.add("no"); });
            why.insertBefore(h("strong", {}, i === ok ? "सही। " : "ठीक नहीं। "), why.firstChild);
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
        h("p", { "class": "bk-kind" }, p.k + " · " + p.a.replace("-", " से ") + " साल"),
        h("p", { "class": "bk-pq" }, p.q),
        h("details", {}, [h("summary", {}, "इशारा"), h("p", {}, p.h)]),
        h("details", {}, [h("summary", {}, "जवाब"), h("p", {}, p.s), h("p", { "class": "bk-next" }, "अब पूछें: " + p.n)])
      ]);
    }
    var bar = h("div", { "class": "bk-ages-mini", role: "group", "aria-label": "उम्र चुनें" }, ages.map(function (a) {
      var b = btn(a.replace("-", " से "), function () {
        age = a; last = -1; [].forEach.call(bar.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); pick(true);
      }, "bk-pill");
      b.setAttribute("aria-pressed", a === age ? "true" : "false"); return b;
    }));
    add(clear(root), [bar, box, row([btn("दूसरी पहेली", function () { pick(false); }, "bk-main")])]);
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
    var NAMES = { lion: "शेर", goat: "बकरी", veg: "सब्ज़ी" }, KEYS = ["lion", "goat", "veg"];
    var st, hist, over;
    var svg = s("svg", { viewBox: "0 45 600 185", "class": "bk-svg bk-wide", role: "img", "aria-label": "नदी, आदमी, नाव, शेर, बकरी और सब्ज़ी का डिब्बा" });
    var msg = status(), ctr = h("span", { "class": "bk-pillout" }), pickRow = h("div", { "class": "bk-row" });
    function reset() { st = { man: 0, lion: 0, goat: 0, veg: 0, boat: null }; hist = []; over = false; msg.textContent = "नाव में जो रखना हो उसे छुएँ, फिर नाव चलाएँ। नाव में आदमी के साथ सिर्फ़ एक और आ सकता है।"; draw(); }
    function bad(t) {
      if (t.goat !== t.man && t.lion === t.goat) return "शेर बकरी को खा गया!";
      if (t.goat !== t.man && t.goat === t.veg) return "बकरी सब्ज़ी खा गई!";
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
        var here = st[k] === st.man, bt = btn((st.boat === k ? "बाहर निकालें: " : "नाव में रखें: ") + NAMES[k], function () { choose(k); }, st.boat === k ? "is-on" : "");
        bt.disabled = !here || over; pickRow.appendChild(bt);
      });
      ctr.textContent = "फेरे: " + hist.length;
      go.disabled = over; hintB.disabled = over; back.disabled = !hist.length;
    }
    function choose(k) { if (over || st[k] !== st.man) return; st.boat = st.boat === k ? null : k; draw(); }
    function row1() {
      hist.push(copy(st)); var c = st.boat; st.man = 1 - st.man; if (c) st[c] = st.man; st.boat = null;
      var b = bad(st);
      if (b) { over = true; msg.textContent = b + " 'वापस लें' दबाएँ और फिर सोचें।"; }
      else if (st.lion && st.goat && st.veg && st.man) { over = true; msg.textContent = hist.length === 7 ? "सब 7 फेरों में सुरक्षित पार पहुँच गए। इससे कम में नहीं हो सकता!" : "सब " + hist.length + " फेरों में सुरक्षित पार पहुँच गए। यह 7 फेरों में हो सकता है। फिर कोशिश करें?"; }
      else msg.textContent = "अभी तक सब सुरक्षित है। " + (c ? "पार गया: " + NAMES[c] + "।" : "आदमी अकेला गया।");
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
    var go = btn("नाव चलाएँ", row1, "bk-main"), back = btn("वापस लें", function () { st = hist.pop(); st.boat = null; over = false; msg.textContent = "एक फेरा वापस लिया।"; draw(); }),
      hintB = btn("इशारा", function () { var k = solve(); msg.textContent = k ? "इशारा: इस बार साथ ले जाएँ: " + NAMES[k] + "।" : "इशारा: इस बार अकेले जाएँ।"; });
    add(el, [svg, pickRow, row([go, back, hintB, btn("फिर से शुरू करें", reset), ctr]), msg]); reset();
  };

  /* Stick cutting */
  G.stick = function (el) {
    var n = 4, stack = false, known = false;
    var svg = s("svg", { viewBox: "0 0 600 70", "class": "bk-svg", role: "img", "aria-label": "टुकड़ों में कटी लकड़ी" }), msg = status();
    var num = h("output", {}), range = h("input", { type: "range", min: 2, max: 100, value: n, "aria-label": "टुकड़ों की संख्या", on: { input: function () { n = +range.value; known = false; draw(); } } });
    var guess = h("input", { type: "number", min: 0, max: 200, inputmode: "numeric", "aria-label": "कितने कट, आपका अंदाज़ा" });
    function need() { return stack ? Math.ceil(Math.log(n) / Math.LN2 - 1e-9) : n - 1; }
    function draw() {
      num.textContent = n + " टुकड़े"; clear(svg);
      var gap = n > 40 ? 1.5 : 4, w = (580 - gap * (known ? n - 1 : 0)) / n;
      if (!known) add(svg, [s("rect", { x: 10, y: 22, width: 580, height: 24, rx: 6, fill: "#B08055", stroke: "#7A5230" })]);
      else for (var i = 0; i < n; i++) svg.appendChild(s("rect", { x: 10 + i * (w + gap), y: 22, width: w, height: 24, rx: Math.min(4, w / 3), fill: i % 2 ? "#C6976B" : "#B08055" }));
      if (!known) msg.textContent = n + " टुकड़े करने के लिए कितने कट चाहिए" + (stack ? ", अगर टुकड़ों को एक के ऊपर एक रखकर साथ काट सकें?" : ", अगर एक बार में एक ही टुकड़ा कटे?");
    }
    function check() {
      if (guess.value === "") { msg.textContent = "पहले अंदाज़ा लिखें। ग़लत हो तो भी कोई बात नहीं।"; return; }
      var g = +guess.value, a = need(); known = true; draw();
      msg.textContent = (g === a ? "हाँ, " + a + " कट। " : a + " कट चाहिए, " + g + " नहीं। ") + (stack ? "हर कट टुकड़ों को दोगुना कर सकता है: 2, 4, 8, 16 ... " + a + " कट के बाद ज़्यादा से ज़्यादा " + Math.pow(2, a) + " टुकड़े होंगे।" : "शुरू में 1 टुकड़ा होता है, और हर कट से ठीक 1 बढ़ता है। इसलिए कट = टुकड़े घटा 1।");
    }
    add(el, [row([h("label", { "class": "bk-lab bk-grow" }, ["खिसकाएँ: ", range, " "]), num]), svg,
      row([h("label", { "class": "bk-lab" }, ["आपका अंदाज़ा: ", guess]), btn("काटें और देखें", check, "bk-main"), btn("100 आज़माएँ", function () { n = 100; range.value = 100; known = false; draw(); })]),
      row([select("नियम:", [["one", "एक बार में एक टुकड़ा"], ["stack", "टुकड़े एक के ऊपर एक रखकर साथ काटें"]], "one", function (v) { stack = v === "stack"; known = false; draw(); })]), msg]);
    draw();
  };

  /* Quick dots */
  G.dots = function (el) {
    var max = 5, n = 0, right = 0, tries = 0, t, svg = s("svg", { viewBox: "0 0 300 180", "class": "bk-svg bk-small", role: "img", "aria-label": "एक नज़र में गिनने के बिंदु" }), msg = status("'बिंदु दिखाएँ' दबाएँ। दो सेकंड बाद वे छिप जाएँगे।"), keys = h("div", { "class": "bk-row" });
    function face(hide) { clear(svg); add(svg, [s("rect", { width: 300, height: 180, rx: 14, fill: hide ? "#F1E4D8" : "#FFF9DB" })]); if (hide) svg.appendChild(s("text", { x: 150, y: 105, "text-anchor": "middle", "font-size": 46, fill: "#A7430A" }, "?")); }
    function show() {
      var old = n; do { n = 1 + rnd(max); } while (n === old); face(false);
      shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, n).forEach(function (c) { svg.appendChild(s("circle", { cx: 45 + (c % 4) * 70, cy: 36 + Math.floor(c / 4) * 54, r: 17, fill: "#C2255C" })); });
      msg.textContent = "देखो!"; clearTimeout(t); t = setTimeout(function () { face(true); msg.textContent = "कितने बिंदु दिखे?"; pad(true); }, 2000); pad(false);
    }
    function pad(on) { clear(keys); for (var i = 1; i <= max; i++) (function (i) { var b = btn(i, function () { tries++; if (i === n) { right++; msg.textContent = "हाँ, " + n + "! " + tries + " में से " + right + " सही।"; } else msg.textContent = n + " थे। अगली बार ध्यान से देखें। " + tries + " में से " + right + " सही।"; pad(false); }, "bk-num"); b.disabled = !on; keys.appendChild(b); })(i); }
    add(el, [svg, keys, row([btn("बिंदु दिखाएँ", show, "bk-main"), select("कहाँ तक", [[3, "3"], [5, "5"], [8, "8"], [10, "10"]], 5, function (v) { max = +v; clearTimeout(t); n = 0; face(true); pad(false); msg.textContent = "'बिंदु दिखाएँ' दबाएँ।"; })]), msg]);
    face(true); pad(false);
  };

  /* Shapes shared by pattern and memory */
  var SH = [
    ["लाल गोला", function () { return s("circle", { cx: 20, cy: 20, r: 15, fill: "#E03131" }); }],
    ["नीला चौकोर", function () { return s("rect", { x: 6, y: 6, width: 28, height: 28, fill: "#1971C2" }); }],
    ["हरा त्रिकोण", function () { return s("path", { d: "M20 4 L36 34 H4Z", fill: "#2F9E44" }); }],
    ["पीला तारा", function () { return s("path", { d: "M20 3 L25 15 L38 16 L28 24 L31 37 L20 30 L9 37 L12 24 L2 16 L15 15Z", fill: "#F59F00" }); }],
    ["बैंगनी दिल", function () { return s("path", { d: "M20 35 L6 20 A8 8 0 0 1 20 11 A8 8 0 0 1 34 20Z", fill: "#9C36B5" }); }],
    ["नारंगी चाँद", function () { return s("path", { d: "M26 4 A16 16 0 1 0 36 28 A13 13 0 0 1 26 4Z", fill: "#E8590C" }); }]
  ];
  function pic(i) { return s("svg", { viewBox: "0 0 40 40", width: 40, height: 40, role: "img", "aria-label": SH[i][0] }, [SH[i][1]()]); }

  G.pattern = function (el) {
    var lvl = "1", line = h("div", { "class": "bk-line" }), opts = h("div", { "class": "bk-row" }), msg = status(), streak = 0;
    function numbers() {
      var a = 1 + rnd(9), d = 2 + rnd(5), k = rnd(lvl === "2" ? 2 : 6), q = [], why = "", i, x;
      if (k === 0) { for (i = 0; i < 6; i++) q.push(a + d * i); why = "हर बार " + d + " जोड़ें।"; }
      else if (k === 1) { a += 40; for (i = 0; i < 6; i++) q.push(a - d * i); why = "हर बार " + d + " घटाएँ।"; }
      else if (k === 2) { a = 1 + rnd(4); for (i = 0; i < 6; i++) q.push(a * Math.pow(2, i)); why = "हर बार दोगुना।"; }
      else if (k === 3) { a = rnd(4); for (i = 0; i < 6; i++) q.push((i + 1 + a) * (i + 1 + a)); why = "वर्ग संख्याएँ: संख्या को उसी संख्या से गुणा करें।"; }
      else if (k === 4) { x = a; for (i = 0; i < 6; i++) { q.push(x); x += i + 1; } why = "हर बार छलाँग 1 बढ़ती है।"; }
      else { q = [a, a + d]; for (i = 2; i < 6; i++) q.push(q[i - 1] + q[i - 2]); why = "हर संख्या उससे पहले की दो संख्याओं का जोड़ है।"; }
      return { q: q, why: why };
    }
    function next() {
      clear(line); clear(opts); msg.textContent = "अब क्या आएगा?";
      var ans, choices, why;
      if (lvl === "1") {
        var p = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2], [0, 1, 2, 1]][rnd(5)], c = shuffle([0, 1, 2, 3, 4, 5]), len = p.length * 2 + rnd(p.length), i;
        for (i = 0; i < len; i++) line.appendChild(pic(c[p[i % p.length]]));
        ans = c[p[len % p.length]]; choices = shuffle([c[0], c[1], c[2]]); why = "वही समूह बार-बार आता है।";
      } else {
        var o = numbers(); why = o.why; ans = o.q[5]; o.q.slice(0, 5).forEach(function (x) { line.appendChild(h("span", { "class": "bk-chipn" }, x)); });
        choices = [ans]; [ans + 1, ans - 1, ans + 2, o.q[4] + (o.q[1] - o.q[0]), ans + 10].forEach(function (x) { if (choices.length < 4 && choices.indexOf(x) < 0 && x >= 0) choices.push(x); }); choices = shuffle(choices);
      }
      line.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?"));
      choices.forEach(function (x) {
        var b = h("button", { type: "button", "class": "bk-btn bk-num", on: { click: function () {
          [].forEach.call(opts.children, function (y) { y.disabled = true; });
          var ok = x === ans; streak = ok ? streak + 1 : 0; b.classList.add(ok ? "ok" : "no");
          msg.textContent = (ok ? "सही! " : "सही जवाब: " + (lvl === "1" ? SH[ans][0] : ans) + "। ") + why + (ok && streak > 1 ? " लगातार " + streak + " सही।" : "");
        } } }, lvl === "1" ? pic(x) : x); opts.appendChild(b);
      });
    }
    add(el, [line, opts, row([btn("अगला पैटर्न", next, "bk-main"), select("स्तर", [["1", "आकार (3 से 6 साल)"], ["2", "संख्याएँ (6 से 8)"], ["3", "कठिन संख्याएँ (8 से ऊपर)"]], "1", function (v) { lvl = v; streak = 0; next(); })]), msg]); next();
  };

  G.memory = function (el) {
    var grid = h("div", { "class": "bk-mem" }), msg = status(), pairs = 6, open, turns, found, lock;
    function start() {
      clear(grid); open = []; turns = 0; found = 0; lock = false; msg.textContent = "दो पत्ते पलटें। सभी " + pairs + " जोड़ियाँ ढूँढें।";
      var ids = []; for (var i = 0; i < pairs; i++) ids.push(i, i);
      shuffle(ids).forEach(function (id, pos) {
        var c = h("button", { type: "button", "class": "bk-mcard", "aria-label": "पत्ता " + (pos + 1) + ", उल्टा" });
        c.addEventListener("click", function () {
          if (lock || c.classList.contains("up")) return;
          c.classList.add("up"); c.appendChild(pic(id)); c.setAttribute("aria-label", "पत्ता " + (pos + 1) + ", " + SH[id][0]); open.push([c, id, pos]);
          if (open.length < 2) return;
          turns++;
          if (open[0][1] === open[1][1]) { found++; open = []; msg.textContent = found === pairs ? turns + " बारी में सभी जोड़ियाँ मिल गईं!" : "जोड़ी मिली! अभी " + (pairs - found) + " बाक़ी।"; }
          else { lock = true; msg.textContent = "जोड़ी नहीं है। याद रखें कि ये कहाँ हैं।"; setTimeout(function () { open.forEach(function (o) { o[0].classList.remove("up"); clear(o[0]); o[0].setAttribute("aria-label", "पत्ता " + (o[2] + 1) + ", उल्टा"); }); open = []; lock = false; }, 1100); }
        });
        grid.appendChild(c);
      });
    }
    add(el, [grid, row([btn("नया खेल", start, "bk-main"), select("जोड़ियाँ", [[3, "3"], [4, "4"], [6, "6"]], 6, function (v) { pairs = +v; start(); })]), msg]); start();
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
      fixed = val.map(function (x) { return x > 0; }); msg.textContent = "संख्या बदलने के लिए खाने को छुएँ। हर आड़ी पंक्ति, खड़ी पंक्ति और 2 बाय 2 के खाने में 1, 2, 3 और 4 चाहिए।"; draw();
    }
    function draw() {
      clear(grid); cells = val.map(function (v, i) {
        var b = h("button", { type: "button", "class": "bk-cell" + (fixed[i] ? " fix" : "") + (v && !fits(val, i, v) ? " bad" : ""), "aria-label": "आड़ी पंक्ति " + ((i >> 2) + 1) + ", खड़ी पंक्ति " + (i % 4 + 1) + ", " + (v || "ख़ाली") }, v || "");
        if (!fixed[i]) b.addEventListener("click", function () { val[i] = (val[i] + 1) % 5; draw(); cells[i].focus(); if (val.indexOf(0) < 0 && val.every(function (x, j) { return fits(val, j, x); })) msg.textContent = "हल हो गया! हर पंक्ति और खाना सही है।"; });
        grid.appendChild(b); return b;
      });
    }
    add(el, [grid, row([btn("नया सुडोकू", make, "bk-main"), btn("मेरी संख्याएँ मिटाएँ", function () { val = val.map(function (x, i) { return fixed[i] ? x : 0; }); draw(); }),
      btn("इशारा", function () { var e = []; val.forEach(function (x, i) { if (x !== sol[i]) e.push(i); }); if (e.length) { var i = e[rnd(e.length)]; val[i] = sol[i]; draw(); msg.textContent = "मैंने एक खाना भर दिया। समझ आया कि वह वहाँ क्यों बैठता है?"; } })]), msg]); make();
  };

  /* Times tables */
  G.tables = function (el) {
    var t = "mix", left = 0, right = 0, asked = 0, timer, ans, q = h("p", { "class": "bk-big" }, "7 × 8 = ?"), opts = h("div", { "class": "bk-row" }), msg = status("साठ सेकंड। कितने सही होंगे? अपना ही स्कोर तोड़ें।"), clock = h("span", { "class": "bk-pillout" }, "60 से.");
    function ask() {
      var a = t === "mix" ? 2 + rnd(11) : +t, b = 2 + rnd(11); ans = a * b; q.textContent = a + " × " + b + " = ?";
      var c = [ans]; shuffle([ans + a, ans - a, ans + b, ans - b, ans + 10, ans + 1, ans - 2]).forEach(function (x) { if (c.length < 4 && x > 0 && c.indexOf(x) < 0) c.push(x); });
      clear(opts); shuffle(c).forEach(function (x) { opts.appendChild(btn(x, function () { asked++; if (x === ans) { right++; msg.textContent = "सही।"; } else msg.textContent = a + " × " + b + " = " + ans; ask(); }, "bk-num")); });
    }
    function stop() {
      clearInterval(timer); clear(opts); var best = load("bk-tables-v1", {}), rec = !best[t] || right > best[t]; if (rec) { best[t] = right; save("bk-tables-v1", best); }
      msg.textContent = "समय पूरा! " + asked + " में से " + right + " सही। " + (rec ? "इस फ़ोन में यह आपका सबसे ज़्यादा स्कोर है।" : "इस फ़ोन में आपका सबसे ज़्यादा स्कोर " + best[t] + " है।"); clock.textContent = "0 से."; go.disabled = false;
    }
    var go = btn("शुरू करें", function () { right = asked = 0; left = 60; go.disabled = true; msg.textContent = "शुरू!"; ask(); clearInterval(timer); clock.textContent = "60 से."; timer = setInterval(function () { left--; clock.textContent = left + " से."; if (left <= 0) stop(); }, 1000); }, "bk-main");
    var list = [["mix", "सब मिलाकर, 2 से 12"]]; for (var i = 2; i <= 12; i++) list.push([i, i + " का पहाड़ा"]);
    add(el, [q, opts, row([go, clock, select("अभ्यास", list, "mix", function (v) { t = v; clearInterval(timer); go.disabled = false; clear(opts); clock.textContent = "60 से."; msg.textContent = "'शुरू करें' दबाएँ।"; })]), msg]);
  };

  /* Tower of Hanoi */
  G.hanoi = function (el) {
    var n = 3, pegs, held, moves, svg = s("svg", { viewBox: "0 0 600 218", "class": "bk-svg", role: "img", "aria-label": "चकतियों वाली तीन खूँटियाँ" }), msg = status(), ctr = h("span", { "class": "bk-pillout" }), keys = h("div", { "class": "bk-row" });
    var COL = ["#E03131", "#F59F00", "#2F9E44", "#1971C2", "#9C36B5", "#0B7285"];
    function start() { pegs = [[], [], []]; for (var i = n; i > 0; i--) pegs[0].push(i); held = null; moves = 0; msg.textContent = "पूरी मीनार खूँटी C पर ले जाएँ। एक बार में एक चकती, और छोटी के ऊपर बड़ी कभी नहीं।"; draw(); }
    function tap(p) {
      if (pegs[2].length === n) return;
      if (held === null) { if (!pegs[p].length) { msg.textContent = "वह खूँटी ख़ाली है।"; return; } held = p; msg.textContent = "अब चुनें कि खूँटी " + "ABC"[p] + " की ऊपर वाली चकती कहाँ जाएगी।"; }
      else if (held === p) { held = null; msg.textContent = "वापस रख दी।"; }
      else {
        var d = pegs[held][pegs[held].length - 1], top = pegs[p][pegs[p].length - 1];
        if (top && top < d) { msg.textContent = "छोटी चकती के ऊपर बड़ी नहीं रख सकते।"; held = null; }
        else { pegs[p].push(pegs[held].pop()); held = null; moves++; var min = Math.pow(2, n) - 1; msg.textContent = pegs[2].length === n ? (moves === min ? moves + " चालों में पूरा, इससे कम में नहीं हो सकता!" : moves + " चालों में पूरा। सबसे कम " + min + " चालों में होता है।") : "अच्छी चाल।"; }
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
      ctr.textContent = "चालें: " + moves + " (सबसे कम: " + (Math.pow(2, n) - 1) + ")";
    }
    [0, 1, 2].forEach(function (i) { keys.appendChild(btn("खूँटी " + "ABC"[i], function () { tap(i); })); });
    add(el, [svg, keys, row([select("चकतियाँ", [[3, "3"], [4, "4"], [5, "5"], [6, "6"]], 3, function (v) { n = +v; start(); }), btn("फिर से शुरू करें", start), ctr]), msg]); start();
  };

  /* Two jugs */
  G.jugs = function (el) {
    var SETS = { a: [3, 5, 4, 6], b: [4, 9, 6, 8], c: [5, 8, 2, 4] }, k = "a", A, B, T, best, x, y, steps, won, svg = s("svg", { viewBox: "0 0 600 200", "class": "bk-svg bk-mid", role: "img", "aria-label": "पानी के दो जग" }), msg = status(), keys = h("div", { "class": "bk-row" }), ctr = h("span", { "class": "bk-pillout" });
    function start() { A = SETS[k][0]; B = SETS[k][1]; T = SETS[k][2]; best = SETS[k][3]; x = y = steps = 0; won = false; msg.textContent = "एक जग में ठीक " + T + " लीटर पानी लाएँ। जग पर नाप के निशान नहीं हैं।"; draw(); }
    function act(f) { return function () { if (won) return; var a = x, b = y; f(); if (a === x && b === y) { msg.textContent = "कुछ नहीं बदला।"; return; } steps++; won = x === T || y === T; msg.textContent = won ? steps + " क़दमों में ठीक " + T + " लीटर। " + (steps === best ? "इससे कम में नहीं हो सकता!" : "यह " + best + " क़दमों में हो सकता है।") : "छोटा जग: " + x + "। बड़ा जग: " + y + "।"; draw(); }; }
    function jug(cx, cap, v) { var H = cap * 16, w = 100, top = 180 - H; return [s("rect", { x: cx - w / 2, y: 180 - v * 16, width: w, height: v * 16, fill: "#4DABF7" }), s("path", { d: "M" + (cx - w / 2) + " " + top + " V180 H" + (cx + w / 2) + " V" + top, fill: "none", stroke: "#5B2410", "stroke-width": 4 }), s("path", { d: "M" + (cx + w / 2) + " " + (top + 12) + " q26 " + H * 0.3 + " 0 " + H * 0.6, fill: "none", stroke: "#5B2410", "stroke-width": 4 }), s("text", { x: cx, y: 204, "text-anchor": "middle", "font-size": 22, fill: "#5B2410" }, cap + " लीटर: अभी " + v)]; }
    function draw() {
      clear(svg); svg.setAttribute("viewBox", "60 " + (168 - B * 16) + " 480 " + (B * 16 + 42)); add(svg, jug(180, A, x).concat(jug(420, B, y)));
      clear(keys); [[A + " वाला भरें", act(function () { x = A; })], [B + " वाला भरें", act(function () { y = B; })], [A + " वाला ख़ाली करें", act(function () { x = 0; })], [B + " वाला ख़ाली करें", act(function () { y = 0; })],
        [A + " से " + B + " में डालें", act(function () { var m = Math.min(x, B - y); x -= m; y += m; })], [B + " से " + A + " में डालें", act(function () { var m = Math.min(y, A - x); y -= m; x += m; })]].forEach(function (b) { keys.appendChild(btn(b[0], b[1])); });
      ctr.textContent = "क़दम: " + steps;
    }
    add(el, [svg, keys, row([select("पहेली", [["a", "3 और 5, बनाएँ 4"], ["c", "5 और 8, बनाएँ 2"], ["b", "4 और 9, बनाएँ 6"]], "a", function (v) { k = v; start(); }), btn("फिर से शुरू करें", start), ctr]), msg]); start();
  };

  /* Heavy coin */
  G.coins = function (el) {
    var heavy, pos, left, done, svg = s("svg", { viewBox: "0 0 600 190", "class": "bk-svg", role: "img", "aria-label": "दो पलड़ों वाला तराज़ू" }), msg = status(), bar = h("div", { "class": "bk-coins" }), log = h("ol", { "class": "bk-log" }), mode, tilt;
    function start() { heavy = rnd(9); pos = [0, 0, 0, 0, 0, 0, 0, 0, 0]; left = 2; done = false; mode = "weigh"; tilt = 0; clear(log); msg.textContent = "9 में से एक सिक्का भारी है। सिक्के को छुएँ: एक बार बाएँ पलड़े के लिए, दो बार दाएँ के लिए। 2 बार तौल सकते हैं।"; draw(); }
    function names(p) { return pos.map(function (v, i) { return v === p ? i + 1 : 0; }).filter(Boolean); }
    function weigh() {
      var L = names(1), R = names(2);
      if (!L.length || L.length !== R.length) { msg.textContent = "दोनों पलड़ों में बराबर संख्या में सिक्के रखें।"; return; }
      left--; tilt = pos[heavy] === 1 ? -1 : pos[heavy] === 2 ? 1 : 0; var t = tilt === 0 ? "दोनों बराबर" : tilt < 0 ? "बाईं ओर भारी" : "दाईं ओर भारी";
      log.appendChild(h("li", {}, L.join(", ") + " बनाम " + R.join(", ") + ": " + t)); draw();
      if (left) msg.textContent = "नतीजा: " + t + "। एक बार और तौल सकते हैं। हटाने के लिए सिक्के को छुएँ।"; else { mode = "guess"; msg.textContent = "नतीजा: " + t + "। अब जो सिक्का भारी लगे उसे छुएँ।"; draw(); }
    }
    function tap(i) {
      if (done) return;
      if (mode === "guess") { done = true; msg.textContent = i === heavy ? "सही! सिक्का " + (i + 1) + " भारी है। क्या हर बार ऐसा कर सकते हैं, या क़िस्मत थी?" : "भारी सिक्का " + (heavy + 1) + " था। इशारा: 9 को तीन-तीन के तीन समूहों में बाँटें।"; draw(); return; }
      tilt = 0; pos[i] = (pos[i] + 1) % 3; draw();
    }
    function draw() {
      clear(svg); var a = tilt * 14;
      add(svg, [s("path", { d: "M300 60 L280 176 H320Z", fill: "#8D5524" }), s("path", { d: "M130 " + (60 - a) + " L470 " + (60 + a), stroke: "#5B2410", "stroke-width": 7, "stroke-linecap": "round" }), s("circle", { cx: 300, cy: 60, r: 8, fill: "#F59F00" })]);
      [[130, -a, 1], [470, a, 2]].forEach(function (p) {
        var y = 130 + p[1]; add(svg, [s("path", { d: "M" + p[0] + " " + (60 + p[1]) + " L" + (p[0] - 80) + " " + y + " H" + (p[0] + 80) + "Z", fill: "none", stroke: "#5B2410", "stroke-width": 1.5 }), s("path", { d: "M" + (p[0] - 85) + " " + y + " H" + (p[0] + 85) + " Q" + p[0] + " " + (y + 36) + " " + (p[0] - 85) + " " + y, fill: "#E9C79B", stroke: "#5B2410" })]);
        names(p[2]).forEach(function (c, i, arr) { var x = p[0] + (i - (arr.length - 1) / 2) * Math.min(34, 150 / arr.length); add(svg, [s("circle", { cx: x, cy: y - 13, r: 13, fill: "#FCC419", stroke: "#A7430A" }), s("text", { x: x, y: y - 7, "text-anchor": "middle", "font-size": 18, fill: "#5B2410" }, c)]); });
      });
      clear(bar); pos.forEach(function (v, i) { bar.appendChild(h("button", { type: "button", "class": "bk-coin p" + v, "aria-label": "सिक्का " + (i + 1) + (v === 1 ? ", बायाँ पलड़ा" : v === 2 ? ", दायाँ पलड़ा" : ", मेज़ पर"), on: { click: function () { tap(i); } } }, [i + 1, h("small", {}, v === 1 ? "बाएँ" : v === 2 ? "दाएँ" : "मेज़")])); });
      w.disabled = mode !== "weigh"; c.disabled = mode !== "weigh";
    }
    var w = btn("तौलें", weigh, "bk-main"), c = btn("पलड़े ख़ाली करें", function () { pos = pos.map(function () { return 0; }); tilt = 0; draw(); });
    add(el, [svg, bar, row([w, c, btn("नए सिक्के", start)]), msg, log]); start();
  };

  /* Computer guesses your number */
  G.guess = function (el) {
    var lo, hi, n, q = h("p", { "class": "bk-big" }), keys = h("div", { "class": "bk-row" }), msg = status(), bar = h("div", { "class": "bk-range" }, h("span", {}));
    function start() { lo = 1; hi = 100; n = 0; msg.textContent = "1 से 100 में से एक पूरी संख्या सोचें। मैं ज़्यादा से ज़्यादा 7 हाँ-ना के सवालों में बता दूँगा।"; ask(); }
    function ask() {
      bar.firstChild.style.left = (lo - 1) + "%"; bar.firstChild.style.width = (hi - lo + 1) + "%"; clear(keys);
      if (lo === hi) { q.textContent = "आपकी संख्या " + lo + " है।"; msg.textContent = n + " सवालों में मिल गई। हर सवाल आधी संख्याएँ हटा देता है: 100, 50, 25, 13, 7, 4, 2, 1। अब बारी बदलें: घर में कोई संख्या सोचे और आप इसी तरह ढूँढें।"; keys.appendChild(btn("फिर खेलें", start, "bk-main")); return; }
      var m = Math.floor((lo + hi) / 2); q.textContent = "सवाल " + (n + 1) + ": क्या वह " + m + " से बड़ी है?";
      add(keys, [btn("हाँ", function () { n++; lo = m + 1; ask(); }, "bk-main"), btn("नहीं", function () { n++; hi = m; ask(); }, "bk-main")]);
    }
    add(el, [q, bar, keys, msg]); start();
  };

  /* Magic square */
  G.magic = function (el) {
    var v, sel = 0, grid = h("div", { "class": "bk-magic" }), pal = h("div", { "class": "bk-row" }), msg = status(), LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], out = h("p", { "class": "bk-small-note" });
    function start() { v = [0, 0, 0, 0, 0, 0, 0, 0, 0]; sel = 1; msg.textContent = "संख्या चुनें, फिर खाने को छुएँ। हर आड़ी, खड़ी और तिरछी लाइन का जोड़ 15 होना चाहिए।"; draw(); }
    function draw() {
      clear(grid); clear(pal);
      v.forEach(function (x, i) { grid.appendChild(h("button", { type: "button", "class": "bk-cell", "aria-label": "खाना " + (i + 1) + ", " + (x || "ख़ाली"), on: { click: function () { if (v[i]) { sel = v[i]; v[i] = 0; } else if (sel) { v[i] = sel; sel = 0; for (var k = 1; k < 10; k++) if (v.indexOf(k) < 0) { sel = k; break; } } check(); draw(); } } }, x || "")); });
      for (var k = 1; k < 10; k++) (function (k) { var b = btn(k, function () { sel = k; draw(); }, "bk-num" + (sel === k ? " is-on" : "")); b.disabled = v.indexOf(k) >= 0; pal.appendChild(b); })(k);
      var full = LINES.filter(function (l) { return l.every(function (i) { return v[i]; }); }), good = full.filter(function (l) { return v[l[0]] + v[l[1]] + v[l[2]] === 15; });
      out.textContent = "15 बनाने वाली लाइनें: 8 में से " + good.length + (full.length > good.length ? "। भरी हुई पर 15 न बनाने वाली: " + (full.length - good.length) : "");
    }
    function check() { var ok = LINES.every(function (l) { return v[l[0]] && v[l[1]] && v[l[2]] && v[l[0]] + v[l[1]] + v[l[2]] === 15; }); msg.textContent = ok ? "बिल्कुल सही जादुई वर्ग! लोग इसे 2,000 साल से भी पहले से जानते हैं।" : "संख्या वापस लेने के लिए भरे हुए खाने को छुएँ।"; }
    add(el, [grid, pal, out, row([btn("फिर से शुरू करें", start), btn("इशारा", function () { msg.textContent = v[4] === 5 ? "सम संख्याएँ 2, 4, 6 और 8 कोनों में आती हैं।" : "बीच का खाना चार लाइनों में आता है। कौन-सी संख्या वहाँ चलेगी? 5 आज़माएँ।"; })]), msg]); start();
  };

  /* 21 sticks */
  G.nim = function (el) {
    var n, smart = "1", busy, svg = s("svg", { viewBox: "0 0 600 90", "class": "bk-svg", role: "img", "aria-label": "बची हुई तीलियाँ" }), msg = status(), keys = h("div", { "class": "bk-row" });
    function draw(gone) { clear(svg); for (var i = 0; i < 21; i++) svg.appendChild(s("g", { opacity: i < n ? 1 : 0.13 }, [s("rect", { x: 16 + i * 27.5, y: 22, width: 7, height: 58, rx: 2, fill: "#C6976B" }), s("circle", { cx: 19.5 + i * 27.5, cy: 20, r: 7, fill: "#C9530C" })])); clear(keys); [1, 2, 3].forEach(function (k) { var b = btn(k + " लें", function () { me(k); }, "bk-main"); b.disabled = busy || k > n; keys.appendChild(b); }); }
    function start() { n = 21; busy = false; msg.textContent = "21 तीलियाँ। हर बारी में 1, 2 या 3 लें। आख़िरी लेने वाला जीतता है। पहले आप।"; draw(); }
    function me(k) {
      n -= k; if (!n) { busy = true; msg.textContent = "आख़िरी तीली आपने ली। आप जीत गए! क्या बता सकते हैं कि आपकी तरकीब क्यों चली?"; draw(); return; }
      busy = true; msg.textContent = "आपने " + k + " लीं, " + n + " बाक़ी। मेरी बारी ..."; draw();
      setTimeout(function () { var c = smart === "1" && n % 4 ? n % 4 : 1 + rnd(Math.min(3, n)); n -= c; busy = !n; msg.textContent = n ? "मैंने " + c + " लीं। " + n + " बाक़ी। आपकी बारी।" : "मैंने आख़िरी " + c + " लीं। इस बार मैं जीता। इशारा: अंत के पास मेरे लिए कितनी तीलियाँ छोड़नी चाहिए?"; draw(); }, 700);
    }
    add(el, [svg, keys, row([btn("नया खेल", start), select("कंप्यूटर कैसे खेले", [["1", "होशियारी से"], ["0", "बिना सोचे"]], "1", function (v) { smart = v; start(); })]), msg]); start();
  };

  /* Queens */
  G.queens = function (el) {
    var n = 4, q, grid = h("div", { "class": "bk-queens" }), msg = status();
    function hits(i) { return q.some(function (j) { if (i === j) return false; var r = Math.floor(i / n), c = i % n, R = Math.floor(j / n), C = j % n; return r === R || c === C || Math.abs(r - R) === Math.abs(c - C); }); }
    function start() { q = []; msg.textContent = n + " रानियाँ ऐसे रखें कि कोई दो एक ही आड़ी, खड़ी या तिरछी लाइन में न हों।"; draw(); }
    function draw() {
      clear(grid); grid.style.gridTemplateColumns = "repeat(" + n + ",1fr)"; grid.style.maxWidth = Math.min(420, n * 62) + "px";
      for (var i = 0; i < n * n; i++) (function (i) {
        var on = q.indexOf(i) >= 0, bad = on && hits(i), r = Math.floor(i / n), c = i % n;
        grid.appendChild(h("button", { type: "button", "class": "bk-sq" + ((r + c) % 2 ? " dark" : "") + (bad ? " bad" : ""), "aria-label": "आड़ी पंक्ति " + (r + 1) + ", खड़ी पंक्ति " + (c + 1) + (on ? ", रानी" : ", ख़ाली"), on: { click: function () { if (on) q.splice(q.indexOf(i), 1); else q.push(i); var clash = q.some(hits); msg.textContent = q.length === n && !clash ? "हल हो गया! सभी " + n + " रानियाँ सुरक्षित हैं।" + (n < 8 ? " अब बड़ा बोर्ड आज़माएँ।" : " इस बोर्ड पर 92 जवाब हैं।") : clash ? "लाल रानियाँ एक-दूसरे को मार सकती हैं।" : n + " में से " + q.length + " रखीं, सब सुरक्षित।"; draw(); } } }, on ? "♛" : ""));
      })(i);
    }
    add(el, [grid, row([select("बोर्ड", [[4, "4 बाय 4"], [5, "5 बाय 5"], [6, "6 बाय 6"], [7, "7 बाय 7"], [8, "8 बाय 8"]], 4, function (v) { n = +v; start(); }), btn("मिटाएँ", start)]), msg]); start();
  };

  function bars(rows) { return h("div", { "class": "bk-bars" }, rows.map(function (r) { var f = h("span", {}); f.style.width = Math.max(1, r[1] * 100) + "%"; return h("div", { "class": "bk-bar" }, [h("span", { "class": "bk-bl" }, r[0]), h("span", { "class": "bk-bt" }, f), h("b", {}, r[2])]); })); }

  /* Three doors */
  G.monty = function (el) {
    var car, pick, shown, phase, tot = { stay: [0, 0], swap: [0, 0] }, doors = h("div", { "class": "bk-doors" }), msg = status(), res = h("div", {}), keys = h("div", { "class": "bk-row" });
    function start() { car = rnd(3); pick = shown = -1; phase = 0; msg.textContent = "एक दरवाज़े के पीछे इनाम है। एक दरवाज़ा चुनें।"; draw(); }
    function choose(i) { if (phase) return; pick = i; var o = [0, 1, 2].filter(function (d) { return d !== i && d !== car; }); shown = o[rnd(o.length)]; phase = 1; msg.textContent = "इनाम कहाँ है यह मुझे पता है। मैं दरवाज़ा " + (shown + 1) + " खोलता हूँ: ख़ाली। दरवाज़ा " + (i + 1) + " ही रखना है या बदलना है?"; draw(); }
    function end(sw) { if (sw) pick = 3 - pick - shown; phase = 2; var win = pick === car, t = tot[sw ? "swap" : "stay"]; t[1]++; if (win) t[0]++; msg.textContent = (win ? "आप जीत गए! " : "ख़ाली। इनाम दरवाज़े " + (car + 1) + " के पीछे था। ") + "फिर खेलें, या कंप्यूटर को 1,000 बार खेलने दें।"; draw(); }
    function draw() {
      clear(doors); clear(keys);
      [0, 1, 2].forEach(function (i) { var open = (phase && i === shown) || phase === 2, b = h("button", { type: "button", "class": "bk-door" + (open ? " open" : "") + (i === pick ? " pick" : ""), "aria-label": "दरवाज़ा " + (i + 1), on: { click: function () { choose(i); } } }, open ? (i === car ? "★ इनाम" : "ख़ाली") : i + 1); b.disabled = phase > 0; doors.appendChild(b); });
      if (phase === 1) add(keys, [btn("वही रखें", function () { end(false); }, "bk-main"), btn("बदलें", function () { end(true); }, "bk-main")]);
      else keys.appendChild(btn("नई बारी", start, phase ? "bk-main" : ""));
      keys.appendChild(btn("दोनों 1,000 बार खेलें", function () { ["stay", "swap"].forEach(function (k) { for (var i = 0; i < 1000; i++) { var same = rnd(3) === rnd(3); tot[k][1]++; if (k === "stay" ? same : !same) tot[k][0]++; } }); table(); }));
      table();
    }
    function table() { clear(res); if (!tot.stay[1] && !tot.swap[1]) return; res.appendChild(bars([["वही रखने से जीत", tot.stay], ["बदलने से जीत", tot.swap]].map(function (r) { var p = r[1][1] ? r[1][0] / r[1][1] : 0; return [r[0], p, r[1][1] ? r[1][1] + " में से " + Math.round(p * 1000) / 10 + "%" : "अभी बाक़ी"]; }))); }
    add(el, [doors, keys, msg, res]); start();
  };

  /* Birthdays */
  G.birthday = function (el) {
    var n = 23, out = h("output", {}, "23 लोग"), res = h("div", {}), msg = status(), range = h("input", { type: "range", min: 2, max: 80, value: 23, "aria-label": "कमरे में लोग", on: { input: function () { n = +range.value; out.textContent = n + " लोग"; draw(null); } } });
    function theory() { var p = 1; for (var i = 0; i < n; i++) p *= (365 - i) / 365; return 1 - p; }
    function draw(sim) { clear(res); var t = theory(), r = [["गणना से", t, (t * 100).toFixed(1) + "%"]]; if (sim !== null) r.push(["1,000 कमरे", sim, (sim * 100).toFixed(1) + "%"]); res.appendChild(bars(r)); msg.textContent = n + " लोगों से " + n * (n - 1) / 2 + " जोड़ियाँ बनती हैं। दो का जन्मदिन एक होने की संभावना कितनी है? अंदाज़ा लगाएँ, फिर खिसकाएँ।"; }
    add(el, [row([h("label", { "class": "bk-lab bk-grow" }, ["कितने लोग: ", range, " "]), out]), res, row([btn("1,000 कमरे भरकर देखें", function () { var hit = 0; for (var i = 0; i < 1000; i++) { var seen = {}, k = 0; while (k < n) { var d = rnd(365); if (seen[d]) { hit++; break; } seen[d] = 1; k++; } } draw(hit / 1000); }, "bk-main")]), msg]); draw(null);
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
