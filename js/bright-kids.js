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
      if (out) out.textContent = n + " of " + cards.length + " solved";
    }
    cards.forEach(function (c) {
      var id = c.getAttribute("data-id"), box = h("input", { type: "checkbox" });
      box.checked = !!done[id]; c.classList.toggle("is-done", box.checked);
      box.addEventListener("change", function () {
        if (box.checked) done[id] = 1; else delete done[id];
        c.classList.toggle("is-done", box.checked); save(KEY, done); show();
      });
      c.appendChild(h("label", { "class": "bk-tick no-print" }, [box, " We solved it"]));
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
        out.textContent = a ? r + " right out of " + a + " answered" + (a === items.length ? (r === a ? ". Full marks!" : ". Talk about the ones you missed, then try again.") : "") : "";
      }
      items.forEach(function (it) {
        var bs = [].slice.call(it.querySelectorAll("button")), ok = +it.getAttribute("data-ok"), why = it.querySelector(".bk-why");
        bs.forEach(function (b, i) {
          b.addEventListener("click", function () {
            if (it.hasAttribute("data-done")) return;
            it.setAttribute("data-done", i === ok ? "1" : "0");
            bs.forEach(function (x, j) { x.disabled = true; if (j === ok) x.classList.add("ok"); else if (j === i) x.classList.add("no"); });
            why.insertBefore(h("strong", {}, i === ok ? "Right. " : "Not quite. "), why.firstChild);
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
        h("p", { "class": "bk-kind" }, p.k + " · " + p.a.replace("-", " to ") + " years"),
        h("p", { "class": "bk-pq" }, p.q),
        h("details", {}, [h("summary", {}, "Hint"), h("p", {}, p.h)]),
        h("details", {}, [h("summary", {}, "Answer"), h("p", {}, p.s), h("p", { "class": "bk-next" }, "Ask next: " + p.n)])
      ]);
    }
    var bar = h("div", { "class": "bk-ages-mini", role: "group", "aria-label": "Choose an age" }, ages.map(function (a) {
      var b = btn(a.replace("-", " to "), function () {
        age = a; last = -1; [].forEach.call(bar.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); pick(true);
      }, "bk-pill");
      b.setAttribute("aria-pressed", a === age ? "true" : "false"); return b;
    }));
    add(clear(root), [bar, box, row([btn("Another puzzle", function () { pick(false); }, "bk-main")])]);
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
    var NAMES = { lion: "Lion", goat: "Goat", veg: "Vegetables" }, KEYS = ["lion", "goat", "veg"];
    var st, hist, over;
    var svg = s("svg", { viewBox: "0 45 600 185", "class": "bk-svg bk-wide", role: "img", "aria-label": "A river with a man, a boat, a lion, a goat and a box of vegetables" });
    var msg = status(), ctr = h("span", { "class": "bk-pillout" }), pickRow = h("div", { "class": "bk-row" });
    function reset() { st = { man: 0, lion: 0, goat: 0, veg: 0, boat: null }; hist = []; over = false; msg.textContent = "Tap what goes in the boat, then row across. The boat holds the man and one more."; draw(); }
    function bad(t) {
      if (t.goat !== t.man && t.lion === t.goat) return "The lion has eaten the goat!";
      if (t.goat !== t.man && t.goat === t.veg) return "The goat has eaten the vegetables!";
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
        var here = st[k] === st.man, bt = btn((st.boat === k ? "Take out: " : "Put in boat: ") + NAMES[k], function () { choose(k); }, st.boat === k ? "is-on" : "");
        bt.disabled = !here || over; pickRow.appendChild(bt);
      });
      ctr.textContent = "Trips: " + hist.length;
      go.disabled = over; hintB.disabled = over; back.disabled = !hist.length;
    }
    function choose(k) { if (over || st[k] !== st.man) return; st.boat = st.boat === k ? null : k; draw(); }
    function row1() {
      hist.push(copy(st)); var c = st.boat; st.man = 1 - st.man; if (c) st[c] = st.man; st.boat = null;
      var b = bad(st);
      if (b) { over = true; msg.textContent = b + " Press Undo and think again."; }
      else if (st.lion && st.goat && st.veg && st.man) { over = true; msg.textContent = hist.length === 7 ? "Everyone is safely across in 7 trips. That is the fewest possible!" : "Everyone is safely across in " + hist.length + " trips. It can be done in 7. Try again?"; }
      else msg.textContent = "Safe so far. " + (c ? NAMES[c] + " moved." : "The man rowed alone.");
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
    var go = btn("Row across", row1, "bk-main"), back = btn("Undo", function () { st = hist.pop(); st.boat = null; over = false; msg.textContent = "One trip back."; draw(); }),
      hintB = btn("Hint", function () { var k = solve(); msg.textContent = k ? "Hint: take the " + NAMES[k].toLowerCase() + " this time." : "Hint: row alone this time."; });
    add(el, [svg, pickRow, row([go, back, hintB, btn("Start again", reset), ctr]), msg]); reset();
  };

  /* Stick cutting */
  G.stick = function (el) {
    var n = 4, stack = false, known = false;
    var svg = s("svg", { viewBox: "0 0 600 70", "class": "bk-svg", role: "img", "aria-label": "A stick cut into parts" }), msg = status();
    var num = h("output", {}), range = h("input", { type: "range", min: 2, max: 100, value: n, "aria-label": "Number of parts", on: { input: function () { n = +range.value; known = false; draw(); } } });
    var guess = h("input", { type: "number", min: 0, max: 200, inputmode: "numeric", "aria-label": "Your guess for the number of cuts" });
    function need() { return stack ? Math.ceil(Math.log(n) / Math.LN2 - 1e-9) : n - 1; }
    function draw() {
      num.textContent = n + " parts"; clear(svg);
      var gap = n > 40 ? 1.5 : 4, w = (580 - gap * (known ? n - 1 : 0)) / n;
      if (!known) add(svg, [s("rect", { x: 10, y: 22, width: 580, height: 24, rx: 6, fill: "#B08055", stroke: "#7A5230" })]);
      else for (var i = 0; i < n; i++) svg.appendChild(s("rect", { x: 10 + i * (w + gap), y: 22, width: w, height: 24, rx: Math.min(4, w / 3), fill: i % 2 ? "#C6976B" : "#B08055" }));
      if (!known) msg.textContent = "How many cuts to make " + n + " parts" + (stack ? ", if you may pile the pieces and cut them all together?" : ", cutting one piece at a time?");
    }
    function check() {
      if (guess.value === "") { msg.textContent = "Type a guess first. A wrong guess is welcome."; return; }
      var g = +guess.value, a = need(); known = true; draw();
      msg.textContent = (g === a ? "Yes, " + a + (a === 1 ? " cut. " : " cuts. ") : "It takes " + a + (a === 1 ? " cut" : " cuts") + ", not " + g + ". ") + (stack ? "Each cut can double the pieces: 2, 4, 8, 16 ... After " + a + " you can have up to " + Math.pow(2, a) + "." : "You begin with 1 piece, and every cut adds exactly 1 more. So cuts = parts minus 1.");
    }
    add(el, [row([h("label", { "class": "bk-lab bk-grow" }, ["Slide: ", range, " "]), num]), svg,
      row([h("label", { "class": "bk-lab" }, ["Your guess: ", guess]), btn("Cut and check", check, "bk-main"), btn("Try 100", function () { n = 100; range.value = 100; known = false; draw(); })]),
      row([select("Rule:", [["one", "One piece at a time"], ["stack", "Pile the pieces and cut together"]], "one", function (v) { stack = v === "stack"; known = false; draw(); })]), msg]);
    draw();
  };

  /* Quick dots */
  G.dots = function (el) {
    var max = 5, n = 0, right = 0, tries = 0, t, svg = s("svg", { viewBox: "0 0 300 180", "class": "bk-svg bk-small", role: "img", "aria-label": "Dots to count at a glance" }), msg = status("Press Show dots. They hide after two seconds."), keys = h("div", { "class": "bk-row" });
    function face(hide) { clear(svg); add(svg, [s("rect", { width: 300, height: 180, rx: 14, fill: hide ? "#F1E4D8" : "#FFF9DB" })]); if (hide) svg.appendChild(s("text", { x: 150, y: 105, "text-anchor": "middle", "font-size": 46, fill: "#A7430A" }, "?")); }
    function show() {
      var old = n; do { n = 1 + rnd(max); } while (n === old); face(false);
      shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, n).forEach(function (c) { svg.appendChild(s("circle", { cx: 45 + (c % 4) * 70, cy: 36 + Math.floor(c / 4) * 54, r: 17, fill: "#C2255C" })); });
      msg.textContent = "Look!"; clearTimeout(t); t = setTimeout(function () { face(true); msg.textContent = "How many dots did you see?"; pad(true); }, 2000); pad(false);
    }
    function pad(on) { clear(keys); for (var i = 1; i <= max; i++) (function (i) { var b = btn(i, function () { tries++; if (i === n) { right++; msg.textContent = "Yes, " + n + "! " + right + " right out of " + tries + "."; } else msg.textContent = "There were " + n + ". Look again next time. " + right + " right out of " + tries + "."; pad(false); }, "bk-num"); b.disabled = !on; keys.appendChild(b); })(i); }
    add(el, [svg, keys, row([btn("Show dots", show, "bk-main"), select("Up to", [[3, "3"], [5, "5"], [8, "8"], [10, "10"]], 5, function (v) { max = +v; clearTimeout(t); n = 0; face(true); pad(false); msg.textContent = "Press Show dots."; })]), msg]);
    face(true); pad(false);
  };

  /* Shapes shared by pattern and memory */
  var SH = [
    ["red circle", function () { return s("circle", { cx: 20, cy: 20, r: 15, fill: "#E03131" }); }],
    ["blue square", function () { return s("rect", { x: 6, y: 6, width: 28, height: 28, fill: "#1971C2" }); }],
    ["green triangle", function () { return s("path", { d: "M20 4 L36 34 H4Z", fill: "#2F9E44" }); }],
    ["yellow star", function () { return s("path", { d: "M20 3 L25 15 L38 16 L28 24 L31 37 L20 30 L9 37 L12 24 L2 16 L15 15Z", fill: "#F59F00" }); }],
    ["purple heart", function () { return s("path", { d: "M20 35 L6 20 A8 8 0 0 1 20 11 A8 8 0 0 1 34 20Z", fill: "#9C36B5" }); }],
    ["orange moon", function () { return s("path", { d: "M26 4 A16 16 0 1 0 36 28 A13 13 0 0 1 26 4Z", fill: "#E8590C" }); }]
  ];
  function pic(i) { return s("svg", { viewBox: "0 0 40 40", width: 40, height: 40, role: "img", "aria-label": SH[i][0] }, [SH[i][1]()]); }

  G.pattern = function (el) {
    var lvl = "1", line = h("div", { "class": "bk-line" }), opts = h("div", { "class": "bk-row" }), msg = status(), streak = 0;
    function numbers() {
      var a = 1 + rnd(9), d = 2 + rnd(5), k = rnd(lvl === "2" ? 2 : 6), q = [], why = "", i, x;
      if (k === 0) { for (i = 0; i < 6; i++) q.push(a + d * i); why = "Add " + d + " each time."; }
      else if (k === 1) { a += 40; for (i = 0; i < 6; i++) q.push(a - d * i); why = "Take away " + d + " each time."; }
      else if (k === 2) { a = 1 + rnd(4); for (i = 0; i < 6; i++) q.push(a * Math.pow(2, i)); why = "Double each time."; }
      else if (k === 3) { a = rnd(4); for (i = 0; i < 6; i++) q.push((i + 1 + a) * (i + 1 + a)); why = "Square numbers: a number times itself."; }
      else if (k === 4) { x = a; for (i = 0; i < 6; i++) { q.push(x); x += i + 1; } why = "The jump grows by 1 each time."; }
      else { q = [a, a + d]; for (i = 2; i < 6; i++) q.push(q[i - 1] + q[i - 2]); why = "Each number is the sum of the two before it."; }
      return { q: q, why: why };
    }
    function next() {
      clear(line); clear(opts); msg.textContent = "What comes next?";
      var ans, choices, why;
      if (lvl === "1") {
        var p = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2], [0, 1, 2, 1]][rnd(5)], c = shuffle([0, 1, 2, 3, 4, 5]), len = p.length * 2 + rnd(p.length), i;
        for (i = 0; i < len; i++) line.appendChild(pic(c[p[i % p.length]]));
        ans = c[p[len % p.length]]; choices = shuffle([c[0], c[1], c[2]]); why = "The same group repeats again and again.";
      } else {
        var o = numbers(); why = o.why; ans = o.q[5]; o.q.slice(0, 5).forEach(function (x) { line.appendChild(h("span", { "class": "bk-chipn" }, x)); });
        choices = [ans]; [ans + 1, ans - 1, ans + 2, o.q[4] + (o.q[1] - o.q[0]), ans + 10].forEach(function (x) { if (choices.length < 4 && choices.indexOf(x) < 0 && x >= 0) choices.push(x); }); choices = shuffle(choices);
      }
      line.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?"));
      choices.forEach(function (x) {
        var b = h("button", { type: "button", "class": "bk-btn bk-num", on: { click: function () {
          [].forEach.call(opts.children, function (y) { y.disabled = true; });
          var ok = x === ans; streak = ok ? streak + 1 : 0; b.classList.add(ok ? "ok" : "no");
          msg.textContent = (ok ? "Right! " : "It was " + (lvl === "1" ? "the " + SH[ans][0] : ans) + ". ") + why + (ok && streak > 1 ? " " + streak + " in a row." : "");
        } } }, lvl === "1" ? pic(x) : x); opts.appendChild(b);
      });
    }
    add(el, [line, opts, row([btn("Next pattern", next, "bk-main"), select("Level", [["1", "Shapes (3 to 6 years)"], ["2", "Numbers (6 to 8)"], ["3", "Harder numbers (8 and up)"]], "1", function (v) { lvl = v; streak = 0; next(); })]), msg]); next();
  };

  G.memory = function (el) {
    var grid = h("div", { "class": "bk-mem" }), msg = status(), pairs = 6, open, turns, found, lock;
    function start() {
      clear(grid); open = []; turns = 0; found = 0; lock = false; msg.textContent = "Turn two cards. Find all " + pairs + " pairs.";
      var ids = []; for (var i = 0; i < pairs; i++) ids.push(i, i);
      shuffle(ids).forEach(function (id, pos) {
        var c = h("button", { type: "button", "class": "bk-mcard", "aria-label": "Card " + (pos + 1) + ", face down" });
        c.addEventListener("click", function () {
          if (lock || c.classList.contains("up")) return;
          c.classList.add("up"); c.appendChild(pic(id)); c.setAttribute("aria-label", "Card " + (pos + 1) + ", " + SH[id][0]); open.push([c, id, pos]);
          if (open.length < 2) return;
          turns++;
          if (open[0][1] === open[1][1]) { found++; open = []; msg.textContent = found === pairs ? "All pairs found in " + turns + " turns!" : "A pair! " + (pairs - found) + " to go."; }
          else { lock = true; msg.textContent = "Not a pair. Remember where they are."; setTimeout(function () { open.forEach(function (o) { o[0].classList.remove("up"); clear(o[0]); o[0].setAttribute("aria-label", "Card " + (o[2] + 1) + ", face down"); }); open = []; lock = false; }, 1100); }
        });
        grid.appendChild(c);
      });
    }
    add(el, [grid, row([btn("New game", start, "bk-main"), select("Pairs", [[3, "3"], [4, "4"], [6, "6"]], 6, function (v) { pairs = +v; start(); })]), msg]); start();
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
      fixed = val.map(function (x) { return x > 0; }); msg.textContent = "Tap a square to change its number. Each row, column and 2 by 2 box needs 1, 2, 3 and 4."; draw();
    }
    function draw() {
      clear(grid); cells = val.map(function (v, i) {
        var b = h("button", { type: "button", "class": "bk-cell" + (fixed[i] ? " fix" : "") + (v && !fits(val, i, v) ? " bad" : ""), "aria-label": "Row " + ((i >> 2) + 1) + ", column " + (i % 4 + 1) + ", " + (v || "empty") }, v || "");
        if (!fixed[i]) b.addEventListener("click", function () { val[i] = (val[i] + 1) % 5; draw(); cells[i].focus(); if (val.indexOf(0) < 0 && val.every(function (x, j) { return fits(val, j, x); })) msg.textContent = "Solved! Every row, column and box is right."; });
        grid.appendChild(b); return b;
      });
    }
    add(el, [grid, row([btn("New sudoku", make, "bk-main"), btn("Clear my numbers", function () { val = val.map(function (x, i) { return fixed[i] ? x : 0; }); draw(); }),
      btn("Hint", function () { var e = []; val.forEach(function (x, i) { if (x !== sol[i]) e.push(i); }); if (e.length) { var i = e[rnd(e.length)]; val[i] = sol[i]; draw(); msg.textContent = "I filled one square for you. Can you see why it fits?"; } })]), msg]); make();
  };

  /* Times tables */
  G.tables = function (el) {
    var t = "mix", left = 0, right = 0, asked = 0, timer, ans, q = h("p", { "class": "bk-big" }, "7 × 8 = ?"), opts = h("div", { "class": "bk-row" }), msg = status("Sixty seconds. How many can you get? Beat your own score."), clock = h("span", { "class": "bk-pillout" }, "60 s");
    function ask() {
      var a = t === "mix" ? 2 + rnd(11) : +t, b = 2 + rnd(11); ans = a * b; q.textContent = a + " × " + b + " = ?";
      var c = [ans]; shuffle([ans + a, ans - a, ans + b, ans - b, ans + 10, ans + 1, ans - 2]).forEach(function (x) { if (c.length < 4 && x > 0 && c.indexOf(x) < 0) c.push(x); });
      clear(opts); shuffle(c).forEach(function (x) { opts.appendChild(btn(x, function () { asked++; if (x === ans) { right++; msg.textContent = "Right."; } else msg.textContent = a + " × " + b + " = " + ans; ask(); }, "bk-num")); });
    }
    function stop() {
      clearInterval(timer); clear(opts); var best = load("bk-tables-v1", {}), rec = !best[t] || right > best[t]; if (rec) { best[t] = right; save("bk-tables-v1", best); }
      msg.textContent = "Time! " + right + " right out of " + asked + ". " + (rec ? "That is your highest score so far on this device." : "Your highest on this device is " + best[t] + "."); clock.textContent = "0 s"; go.disabled = false;
    }
    var go = btn("Start", function () { right = asked = 0; left = 60; go.disabled = true; msg.textContent = "Go!"; ask(); clearInterval(timer); clock.textContent = "60 s"; timer = setInterval(function () { left--; clock.textContent = left + " s"; if (left <= 0) stop(); }, 1000); }, "bk-main");
    var list = [["mix", "Mixed, 2 to 12"]]; for (var i = 2; i <= 12; i++) list.push([i, i + " times table"]);
    add(el, [q, opts, row([go, clock, select("Practise", list, "mix", function (v) { t = v; clearInterval(timer); go.disabled = false; clear(opts); clock.textContent = "60 s"; msg.textContent = "Press Start."; })]), msg]);
  };

  /* Tower of Hanoi */
  G.hanoi = function (el) {
    var n = 3, pegs, held, moves, svg = s("svg", { viewBox: "0 0 600 218", "class": "bk-svg", role: "img", "aria-label": "Three pegs with discs" }), msg = status(), ctr = h("span", { "class": "bk-pillout" }), keys = h("div", { "class": "bk-row" });
    var COL = ["#E03131", "#F59F00", "#2F9E44", "#1971C2", "#9C36B5", "#0B7285"];
    function start() { pegs = [[], [], []]; for (var i = n; i > 0; i--) pegs[0].push(i); held = null; moves = 0; msg.textContent = "Move the whole tower to peg C. One disc at a time, never a big disc on a small one."; draw(); }
    function tap(p) {
      if (pegs[2].length === n) return;
      if (held === null) { if (!pegs[p].length) { msg.textContent = "That peg is empty."; return; } held = p; msg.textContent = "Now choose where the top disc of peg " + "ABC"[p] + " goes."; }
      else if (held === p) { held = null; msg.textContent = "Put back."; }
      else {
        var d = pegs[held][pegs[held].length - 1], top = pegs[p][pegs[p].length - 1];
        if (top && top < d) { msg.textContent = "A big disc cannot sit on a small one."; held = null; }
        else { pegs[p].push(pegs[held].pop()); held = null; moves++; var min = Math.pow(2, n) - 1; msg.textContent = pegs[2].length === n ? (moves === min ? "Done in " + moves + " moves, the fewest possible!" : "Done in " + moves + " moves. The fewest is " + min + ".") : "Good move."; }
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
      ctr.textContent = "Moves: " + moves + " (fewest: " + (Math.pow(2, n) - 1) + ")";
    }
    [0, 1, 2].forEach(function (i) { keys.appendChild(btn("Peg " + "ABC"[i], function () { tap(i); })); });
    add(el, [svg, keys, row([select("Discs", [[3, "3"], [4, "4"], [5, "5"], [6, "6"]], 3, function (v) { n = +v; start(); }), btn("Start again", start), ctr]), msg]); start();
  };

  /* Two jugs */
  G.jugs = function (el) {
    var SETS = { a: [3, 5, 4, 6], b: [4, 9, 6, 8], c: [5, 8, 2, 4] }, k = "a", A, B, T, best, x, y, steps, won, svg = s("svg", { viewBox: "0 0 600 200", "class": "bk-svg bk-mid", role: "img", "aria-label": "Two jugs of water" }), msg = status(), keys = h("div", { "class": "bk-row" }), ctr = h("span", { "class": "bk-pillout" });
    function start() { A = SETS[k][0]; B = SETS[k][1]; T = SETS[k][2]; best = SETS[k][3]; x = y = steps = 0; won = false; msg.textContent = "Get exactly " + T + " litres in one jug. There are no marks on the jugs."; draw(); }
    function act(f) { return function () { if (won) return; var a = x, b = y; f(); if (a === x && b === y) { msg.textContent = "Nothing changed."; return; } steps++; won = x === T || y === T; msg.textContent = won ? "Exactly " + T + " litres in " + steps + " steps. " + (steps === best ? "That is the fewest!" : "It can be done in " + best + ".") : "Small jug: " + x + ". Big jug: " + y + "."; draw(); }; }
    function jug(cx, cap, v) { var H = cap * 16, w = 100, top = 180 - H; return [s("rect", { x: cx - w / 2, y: 180 - v * 16, width: w, height: v * 16, fill: "#4DABF7" }), s("path", { d: "M" + (cx - w / 2) + " " + top + " V180 H" + (cx + w / 2) + " V" + top, fill: "none", stroke: "#5B2410", "stroke-width": 4 }), s("path", { d: "M" + (cx + w / 2) + " " + (top + 12) + " q26 " + H * 0.3 + " 0 " + H * 0.6, fill: "none", stroke: "#5B2410", "stroke-width": 4 }), s("text", { x: cx, y: 204, "text-anchor": "middle", "font-size": 22, fill: "#5B2410" }, cap + " litre: now " + v)]; }
    function draw() {
      clear(svg); svg.setAttribute("viewBox", "60 " + (168 - B * 16) + " 480 " + (B * 16 + 42)); add(svg, jug(180, A, x).concat(jug(420, B, y)));
      clear(keys); [["Fill " + A, act(function () { x = A; })], ["Fill " + B, act(function () { y = B; })], ["Empty " + A, act(function () { x = 0; })], ["Empty " + B, act(function () { y = 0; })],
        ["Pour " + A + " into " + B, act(function () { var m = Math.min(x, B - y); x -= m; y += m; })], ["Pour " + B + " into " + A, act(function () { var m = Math.min(y, A - x); y -= m; x += m; })]].forEach(function (b) { keys.appendChild(btn(b[0], b[1])); });
      ctr.textContent = "Steps: " + steps;
    }
    add(el, [svg, keys, row([select("Puzzle", [["a", "3 and 5, make 4"], ["c", "5 and 8, make 2"], ["b", "4 and 9, make 6"]], "a", function (v) { k = v; start(); }), btn("Start again", start), ctr]), msg]); start();
  };

  /* Heavy coin */
  G.coins = function (el) {
    var heavy, pos, left, done, svg = s("svg", { viewBox: "0 0 600 190", "class": "bk-svg", role: "img", "aria-label": "A two-pan balance" }), msg = status(), bar = h("div", { "class": "bk-coins" }), log = h("ol", { "class": "bk-log" }), mode, tilt;
    function start() { heavy = rnd(9); pos = [0, 0, 0, 0, 0, 0, 0, 0, 0]; left = 2; done = false; mode = "weigh"; tilt = 0; clear(log); msg.textContent = "One of the 9 coins is heavier. Tap a coin: once for the left pan, twice for the right. You have 2 weighings."; draw(); }
    function names(p) { return pos.map(function (v, i) { return v === p ? i + 1 : 0; }).filter(Boolean); }
    function weigh() {
      var L = names(1), R = names(2);
      if (!L.length || L.length !== R.length) { msg.textContent = "Put the same number of coins on each pan."; return; }
      left--; tilt = pos[heavy] === 1 ? -1 : pos[heavy] === 2 ? 1 : 0; var t = tilt === 0 ? "level" : tilt < 0 ? "left side is heavier" : "right side is heavier";
      log.appendChild(h("li", {}, L.join(", ") + " against " + R.join(", ") + ": " + t)); draw();
      if (left) msg.textContent = "Result: " + t + ". One weighing left. Tap coins to move them."; else { mode = "guess"; msg.textContent = "Result: " + t + ". Now tap the coin you think is heavier."; draw(); }
    }
    function tap(i) {
      if (done) return;
      if (mode === "guess") { done = true; msg.textContent = i === heavy ? "Correct! Coin " + (i + 1) + " is the heavy one. Could you do it every time, or was it luck?" : "It was coin " + (heavy + 1) + ". Hint: split 9 into three groups of three."; draw(); return; }
      tilt = 0; pos[i] = (pos[i] + 1) % 3; draw();
    }
    function draw() {
      clear(svg); var a = tilt * 14;
      add(svg, [s("path", { d: "M300 60 L280 176 H320Z", fill: "#8D5524" }), s("path", { d: "M130 " + (60 - a) + " L470 " + (60 + a), stroke: "#5B2410", "stroke-width": 7, "stroke-linecap": "round" }), s("circle", { cx: 300, cy: 60, r: 8, fill: "#F59F00" })]);
      [[130, -a, 1], [470, a, 2]].forEach(function (p) {
        var y = 130 + p[1]; add(svg, [s("path", { d: "M" + p[0] + " " + (60 + p[1]) + " L" + (p[0] - 80) + " " + y + " H" + (p[0] + 80) + "Z", fill: "none", stroke: "#5B2410", "stroke-width": 1.5 }), s("path", { d: "M" + (p[0] - 85) + " " + y + " H" + (p[0] + 85) + " Q" + p[0] + " " + (y + 36) + " " + (p[0] - 85) + " " + y, fill: "#E9C79B", stroke: "#5B2410" })]);
        names(p[2]).forEach(function (c, i, arr) { var x = p[0] + (i - (arr.length - 1) / 2) * Math.min(34, 150 / arr.length); add(svg, [s("circle", { cx: x, cy: y - 13, r: 13, fill: "#FCC419", stroke: "#A7430A" }), s("text", { x: x, y: y - 7, "text-anchor": "middle", "font-size": 18, fill: "#5B2410" }, c)]); });
      });
      clear(bar); pos.forEach(function (v, i) { bar.appendChild(h("button", { type: "button", "class": "bk-coin p" + v, "aria-label": "Coin " + (i + 1) + (v === 1 ? ", left pan" : v === 2 ? ", right pan" : ", on the table"), on: { click: function () { tap(i); } } }, [i + 1, h("small", {}, v === 1 ? "left" : v === 2 ? "right" : "table")])); });
      w.disabled = mode !== "weigh"; c.disabled = mode !== "weigh";
    }
    var w = btn("Weigh", weigh, "bk-main"), c = btn("Clear pans", function () { pos = pos.map(function () { return 0; }); tilt = 0; draw(); });
    add(el, [svg, bar, row([w, c, btn("New coins", start)]), msg, log]); start();
  };

  /* Computer guesses your number */
  G.guess = function (el) {
    var lo, hi, n, q = h("p", { "class": "bk-big" }), keys = h("div", { "class": "bk-row" }), msg = status(), bar = h("div", { "class": "bk-range" }, h("span", {}));
    function start() { lo = 1; hi = 100; n = 0; msg.textContent = "Think of a whole number from 1 to 100. I will find it with at most 7 yes-or-no questions."; ask(); }
    function ask() {
      bar.firstChild.style.left = (lo - 1) + "%"; bar.firstChild.style.width = (hi - lo + 1) + "%"; clear(keys);
      if (lo === hi) { q.textContent = "Your number is " + lo + "."; msg.textContent = "Found with " + n + " questions. Each question cuts the choices in half: 100, 50, 25, 13, 7, 4, 2, 1. Now swap: you guess mine using the same idea."; keys.appendChild(btn("Play again", start, "bk-main")); return; }
      var m = Math.floor((lo + hi) / 2); q.textContent = "Question " + (n + 1) + ": is it bigger than " + m + "?";
      add(keys, [btn("Yes", function () { n++; lo = m + 1; ask(); }, "bk-main"), btn("No", function () { n++; hi = m; ask(); }, "bk-main")]);
    }
    add(el, [q, bar, keys, msg]); start();
  };

  /* Magic square */
  G.magic = function (el) {
    var v, sel = 0, grid = h("div", { "class": "bk-magic" }), pal = h("div", { "class": "bk-row" }), msg = status(), LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], out = h("p", { "class": "bk-small-note" });
    function start() { v = [0, 0, 0, 0, 0, 0, 0, 0, 0]; sel = 1; msg.textContent = "Choose a number, then tap a square. Every row, column and diagonal must add to 15."; draw(); }
    function draw() {
      clear(grid); clear(pal);
      v.forEach(function (x, i) { grid.appendChild(h("button", { type: "button", "class": "bk-cell", "aria-label": "Square " + (i + 1) + ", " + (x || "empty"), on: { click: function () { if (v[i]) { sel = v[i]; v[i] = 0; } else if (sel) { v[i] = sel; sel = 0; for (var k = 1; k < 10; k++) if (v.indexOf(k) < 0) { sel = k; break; } } check(); draw(); } } }, x || "")); });
      for (var k = 1; k < 10; k++) (function (k) { var b = btn(k, function () { sel = k; draw(); }, "bk-num" + (sel === k ? " is-on" : "")); b.disabled = v.indexOf(k) >= 0; pal.appendChild(b); })(k);
      var full = LINES.filter(function (l) { return l.every(function (i) { return v[i]; }); }), good = full.filter(function (l) { return v[l[0]] + v[l[1]] + v[l[2]] === 15; });
      out.textContent = "Lines that make 15: " + good.length + " of 8" + (full.length > good.length ? ". Finished lines that do not: " + (full.length - good.length) : "");
    }
    function check() { var ok = LINES.every(function (l) { return v[l[0]] && v[l[1]] && v[l[2]] && v[l[0]] + v[l[1]] + v[l[2]] === 15; }); msg.textContent = ok ? "A perfect magic square! It has been known for more than 2,000 years." : "Tap a filled square to take its number back."; }
    add(el, [grid, pal, out, row([btn("Start again", start), btn("Hint", function () { msg.textContent = v[4] === 5 ? "The even numbers 2, 4, 6 and 8 belong in the corners." : "The middle square is on four lines. Which number can do that? Try 5."; })]), msg]); start();
  };

  /* 21 sticks */
  G.nim = function (el) {
    var n, smart = "1", busy, svg = s("svg", { viewBox: "0 0 600 90", "class": "bk-svg", role: "img", "aria-label": "Sticks left" }), msg = status(), keys = h("div", { "class": "bk-row" });
    function draw(gone) { clear(svg); for (var i = 0; i < 21; i++) svg.appendChild(s("g", { opacity: i < n ? 1 : 0.13 }, [s("rect", { x: 16 + i * 27.5, y: 22, width: 7, height: 58, rx: 2, fill: "#C6976B" }), s("circle", { cx: 19.5 + i * 27.5, cy: 20, r: 7, fill: "#C9530C" })])); clear(keys); [1, 2, 3].forEach(function (k) { var b = btn("Take " + k, function () { me(k); }, "bk-main"); b.disabled = busy || k > n; keys.appendChild(b); }); }
    function start() { n = 21; busy = false; msg.textContent = "21 sticks. Take 1, 2 or 3 each turn. Whoever takes the last one wins. You start."; draw(); }
    function me(k) {
      n -= k; if (!n) { busy = true; msg.textContent = "You took the last stick. You win! Can you say why your plan works?"; draw(); return; }
      busy = true; msg.textContent = "You took " + k + ", " + n + " left. My turn ..."; draw();
      setTimeout(function () { var c = smart === "1" && n % 4 ? n % 4 : 1 + rnd(Math.min(3, n)); n -= c; busy = !n; msg.textContent = n ? "I took " + c + ". " + n + " left. Your turn." : "I took the last " + c + ". I win this time. Hint: which number do you want to leave me with near the end?"; draw(); }, 700);
    }
    add(el, [svg, keys, row([btn("New game", start), select("Computer plays", [["1", "Cleverly"], ["0", "At random"]], "1", function (v) { smart = v; start(); })]), msg]); start();
  };

  /* Queens */
  G.queens = function (el) {
    var n = 4, q, grid = h("div", { "class": "bk-queens" }), msg = status();
    function hits(i) { return q.some(function (j) { if (i === j) return false; var r = Math.floor(i / n), c = i % n, R = Math.floor(j / n), C = j % n; return r === R || c === C || Math.abs(r - R) === Math.abs(c - C); }); }
    function start() { q = []; msg.textContent = "Place " + n + " queens so that no two share a row, a column or a diagonal."; draw(); }
    function draw() {
      clear(grid); grid.style.gridTemplateColumns = "repeat(" + n + ",1fr)"; grid.style.maxWidth = Math.min(420, n * 62) + "px";
      for (var i = 0; i < n * n; i++) (function (i) {
        var on = q.indexOf(i) >= 0, bad = on && hits(i), r = Math.floor(i / n), c = i % n;
        grid.appendChild(h("button", { type: "button", "class": "bk-sq" + ((r + c) % 2 ? " dark" : "") + (bad ? " bad" : ""), "aria-label": "Row " + (r + 1) + ", column " + (c + 1) + (on ? ", queen" : ", empty"), on: { click: function () { if (on) q.splice(q.indexOf(i), 1); else q.push(i); var clash = q.some(hits); msg.textContent = q.length === n && !clash ? "Solved! All " + n + " queens are safe." + (n < 8 ? " Try a bigger board." : " There are 92 answers on this board.") : clash ? "Red queens can attack each other." : q.length + " of " + n + " placed, all safe."; draw(); } } }, on ? "♛" : ""));
      })(i);
    }
    add(el, [grid, row([select("Board", [[4, "4 by 4"], [5, "5 by 5"], [6, "6 by 6"], [7, "7 by 7"], [8, "8 by 8"]], 4, function (v) { n = +v; start(); }), btn("Clear", start)]), msg]); start();
  };

  function bars(rows) { return h("div", { "class": "bk-bars" }, rows.map(function (r) { var f = h("span", {}); f.style.width = Math.max(1, r[1] * 100) + "%"; return h("div", { "class": "bk-bar" }, [h("span", { "class": "bk-bl" }, r[0]), h("span", { "class": "bk-bt" }, f), h("b", {}, r[2])]); })); }

  /* Three doors */
  G.monty = function (el) {
    var car, pick, shown, phase, tot = { stay: [0, 0], swap: [0, 0] }, doors = h("div", { "class": "bk-doors" }), msg = status(), res = h("div", {}), keys = h("div", { "class": "bk-row" });
    function start() { car = rnd(3); pick = shown = -1; phase = 0; msg.textContent = "A prize is behind one door. Choose a door."; draw(); }
    function choose(i) { if (phase) return; pick = i; var o = [0, 1, 2].filter(function (d) { return d !== i && d !== car; }); shown = o[rnd(o.length)]; phase = 1; msg.textContent = "I know where the prize is, and I open door " + (shown + 1) + ": empty. Stay with door " + (i + 1) + " or swap?"; draw(); }
    function end(sw) { if (sw) pick = 3 - pick - shown; phase = 2; var win = pick === car, t = tot[sw ? "swap" : "stay"]; t[1]++; if (win) t[0]++; msg.textContent = (win ? "You win! " : "Empty. The prize was behind door " + (car + 1) + ". ") + "Play again, or let the computer play 1,000 times."; draw(); }
    function draw() {
      clear(doors); clear(keys);
      [0, 1, 2].forEach(function (i) { var open = (phase && i === shown) || phase === 2, b = h("button", { type: "button", "class": "bk-door" + (open ? " open" : "") + (i === pick ? " pick" : ""), "aria-label": "Door " + (i + 1), on: { click: function () { choose(i); } } }, open ? (i === car ? "★ prize" : "empty") : i + 1); b.disabled = phase > 0; doors.appendChild(b); });
      if (phase === 1) add(keys, [btn("Stay", function () { end(false); }, "bk-main"), btn("Swap", function () { end(true); }, "bk-main")]);
      else keys.appendChild(btn("New round", start, phase ? "bk-main" : ""));
      keys.appendChild(btn("Play 1,000 of each", function () { ["stay", "swap"].forEach(function (k) { for (var i = 0; i < 1000; i++) { var same = rnd(3) === rnd(3); tot[k][1]++; if (k === "stay" ? same : !same) tot[k][0]++; } }); table(); }));
      table();
    }
    function table() { clear(res); if (!tot.stay[1] && !tot.swap[1]) return; res.appendChild(bars([["Staying wins", tot.stay], ["Swapping wins", tot.swap]].map(function (r) { var p = r[1][1] ? r[1][0] / r[1][1] : 0; return [r[0], p, r[1][1] ? Math.round(p * 1000) / 10 + "% of " + r[1][1] : "not tried"]; }))); }
    add(el, [doors, keys, msg, res]); start();
  };

  /* Birthdays */
  G.birthday = function (el) {
    var n = 23, out = h("output", {}, "23 people"), res = h("div", {}), msg = status(), range = h("input", { type: "range", min: 2, max: 80, value: 23, "aria-label": "People in the room", on: { input: function () { n = +range.value; out.textContent = n + " people"; draw(null); } } });
    function theory() { var p = 1; for (var i = 0; i < n; i++) p *= (365 - i) / 365; return 1 - p; }
    function draw(sim) { clear(res); var t = theory(), r = [["Calculated", t, (t * 100).toFixed(1) + "%"]]; if (sim !== null) r.push(["1,000 rooms", sim, (sim * 100).toFixed(1) + "%"]); res.appendChild(bars(r)); msg.textContent = n + " people make " + n * (n - 1) / 2 + " pairs. Guess the chance that two share a birthday, then slide."; }
    add(el, [row([h("label", { "class": "bk-lab bk-grow" }, ["Room size: ", range, " "]), out]), res, row([btn("Fill 1,000 rooms at random", function () { var hit = 0; for (var i = 0; i < 1000; i++) { var seen = {}, k = 0; while (k < n) { var d = rnd(365); if (seen[d]) { hit++; break; } seen[d] = 1; k++; } } draw(hit / 1000); }, "bk-main")]), msg]); draw(null);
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
