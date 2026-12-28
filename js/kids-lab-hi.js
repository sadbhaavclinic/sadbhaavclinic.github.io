/* Built by _dev/tools/build_bright_langs.py from kids-lab.js and _dev/work/bright-kids/hi/lab.txt. Do not edit here. */
/* Learning plan trainers for logic and coding: robot path, read the code, logic and turning shapes.
   Loaded before js/kids-plan.js, which passes in its small helpers and shows the trainers as tabs. */
window.KPLab = function (K) {
  "use strict";
  var B = window.BK, h = B.h, s = B.s, add = B.add, clear = B.clear, btn = B.btn, rnd = B.rnd, shuffle = B.shuffle, row = B.row, r = K.r, pickOf = K.pickOf;
  /* All wording is here. {0}, {1} are filled in by f(). The Gujarati and Hindi editions replace this block. */
  /* TX-START */
  var TX = {
    robot: "रोबोट का रास्ता", code: "कोड पढ़ें", logic: "तर्क", turn: "मन में आकार",
    r_q: "रोबोट को प्रोग्राम दें। उसे तारे तक पहुँचाएँ।", r_qmax: "रोबोट को प्रोग्राम दें। {0} या कम ब्लॉक में तारे तक पहुँचाएँ। ब्लॉक दोहराने के लिए उसे छुएँ।",
    r_say: "पहले पूरा प्लान बोलें, फिर 'चलाएँ' दबाएँ।", r_up: "ऊपर", r_down: "नीचे", r_left: "बाएँ", r_right: "दाएँ", r_fwd: "आगे", r_tl: "बाएँ मुड़ें", r_tr: "दाएँ मुड़ें",
    r_go: "चलाएँ", r_undo: "वापस लें", r_clear: "मिटाएँ", r_empty: "प्रोग्राम ख़ाली है। नीचे के आदेश छुएँ।", r_wall: "टकरा गया! ब्लॉक {0} ठीक नहीं है। उस जगह को बदलकर फिर चलाएँ।",
    r_short: "अभी नहीं पहुँचा। रोबोट तारे से पहले रुक गया। प्लान फिर देखें।", r_ok: "हाँ! आपका प्रोग्राम चल गया।", r_many: "चल गया, {0} ब्लॉक में। क्या {1} में हो सकता है?",
    r_prog: "प्रोग्राम", r_block: "{0}, {1} बार। बदलने के लिए छुएँ।", r_grid: "खानों में रोबोट, तारा और दीवारें",
    c_q: "अंत में यह प्रोग्राम क्या दिखाएगा?", c_set: "x = {0}", c_add: "x में {0} जोड़ें", c_sub: "x में से {0} घटाएँ", c_mul: "x को {0} से गुणा करें", c_rep: "{0} बार करें:", c_even: "अगर x सम हो:", c_else: "नहीं तो:", c_show: "x दिखाएँ",
    c_why: "एक-एक करके x बनता है: {0}।", c_total: "एक-एक करके {0} बनता है: {1}।", c_nest: "अंदर की लाइन {0} × {1} बार चलती है।", c_list: "गिनती 0 से शुरू होती है, इसलिए [{0}] चीज़ नंबर {1} है।", c_fn: "पहले अंदर वाला निकालें: {0}।", c_rec: "रुकने के नियम तक वह ख़ुद को बुलाता है: {0}।", c_dict: "प्रोग्राम गिनता है कि हर अक्षर कितनी बार आता है।",
    o_diff: "कौन-सा अलग है?", o_diffw: "बाक़ी सब एक जैसे हैं।",
    o_cmp: [["{0} का क़द {1} से ज़्यादा है।", "सबसे ज़्यादा क़द किसका है?", "सबसे कम क़द किसका है?"], ["{0} की दौड़ {1} से तेज़ है।", "सबसे तेज़ दौड़ किसकी है?", "सबसे धीमी दौड़ किसकी है?"], ["{0} की उम्र {1} से ज़्यादा है।", "सबसे ज़्यादा उम्र किसकी है?", "सबसे कम उम्र किसकी है?"]], o_order: "क्रम: {0}।",
    names: ["आशा", "गोपी", "चिंटू", "दिया", "रवि"], pets: ["बिल्ली", "कुत्ता", "मछली", "तोता"], o_each: "{0} के पास एक-एक पालतू है: {1}। किन्हीं दो के पास एक जैसा नहीं है।", o_not: "{0} का पालतू {1} नहीं है।", o_has: "{0} का पालतू {1} है।", o_who: "किसका पालतू {0} है?", o_all: "इसलिए: {0}",
    zog: ["ज़ोग", "ब्लिप", "मार्न", "टफ़्ट", "विम"], y_must: "हाँ, ऐसा ही होगा", y_not: "नहीं, पक्का नहीं कह सकते",
    y: [["सभी {0}, {1} हैं। सभी {1}, {2} हैं।", "क्या सभी {0}, {2} हैं?", 1, "गोले के अंदर गोला, उसके अंदर गोला बनाएँ।"], ["सभी {0}, {1} हैं। यह चीज़ {1} है।", "क्या यह {0} है?", 0, "यह ऐसा {1} हो सकता है जो {0} नहीं है।"], ["सभी {0}, {1} हैं। यह चीज़ {1} नहीं है।", "क्या यह सच है कि यह {0} नहीं है?", 1, "यह {0} होता तो {1} भी होता।"], ["कुछ {0}, {1} हैं। सभी {1}, {2} हैं।", "क्या कुछ {0}, {2} हैं?", 1, "जो {0}, {1} हैं, वे {2} भी हैं।"], ["सभी {0}, {1} हैं। कुछ {1}, {2} हैं।", "क्या कुछ {0}, {2} हैं?", 0, "जो {1}, {2} हैं, वे दूसरे हो सकते हैं।"], ["कोई {0}, {1} नहीं है। सभी {2}, {0} हैं।", "क्या यह सच है कि कोई {2}, {1} नहीं है?", 1, "सभी {2}, {0} के समूह में हैं, और उस समूह में कोई {1} नहीं है।"], ["कुछ {0}, {1} हैं। कुछ {1}, {2} हैं।", "क्या कुछ {0}, {2} हैं?", 0, "{1} के अंदर दोनों समूह अलग-अलग हो सकते हैं।"]],
    k_q: "हर कोई या तो हमेशा सच बोलता है या हमेशा झूठ। सच कौन बोलता है?", k_lies: "{0} झूठ बोलता है।", k_true: "{0} सच बोलता है।", k_same: "{0} और {1} एक ही तरह के हैं।", k_diff: "{0} और {1} अलग-अलग तरह के हैं।", k_all: "हम सब झूठ बोलते हैं।", k_says: "{0} कहता है: \"{1}\"", k_none: "कोई नहीं", k_why: "हर संभावना जाँचें। सिर्फ़ यही सब वाक्यों के साथ बैठती है।",
    t_q: "कौन-सा वही आकार है, सिर्फ़ घुमाया हुआ?", t_why: "मन में घुमाकर देखें। हरा वाला ठीक बैठता है; बाक़ी शीशे वाले या दूसरे आकार हैं।", t_whys: "मन में घुमाकर देखें। हरा वाला ठीक बैठता है।", t_shape: "ढूँढने का आकार", t_opt: "विकल्प {0}",
    t_cubes: "कुल कितने छोटे घन हैं? पीछे के घन भी घनों पर ही खड़े हैं।", t_cubew: "मीनारें गिनें: {0}।", t_cubea: "छोटे घनों से बनी इमारत",
    right: "सही। ", no: "फिर देखें। ", is: "जवाब {0} है। ", and: " और "
  };
  /* TX-END */
  function f(t) { var a = arguments; return t.replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); }
  function pickRow(box, opts, right, msg, why, score, mk) {
    var over = false, rw = row(opts.map(function (o) {
      var b = btn(mk ? mk(o) : o, function () { if (over) return; over = true; var ok = o === right; [].forEach.call(rw.children, function (x, i) { x.disabled = true; if (opts[i] === right) x.classList.add("ok"); }); if (!ok) b.classList.add("no"); msg.textContent = (ok ? TX.right : TX.no) + why; score(ok); }); return b;
    })); box.appendChild(rw); return rw;
  }

  /* ---------- Robot path ---------- */
  var DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  function plan(w, turns) { /* shortest program by breadth-first search */
    var q = [[w.x, w.y, w.d, ""]], seen = {}, c, i, n, ops = turns ? "FLR" : "URDL";
    seen[[w.x, w.y, turns ? w.d : 0]] = 1;
    while (q.length) {
      c = q.shift(); if (c[0] === w.gx && c[1] === w.gy) return c[3];
      for (i = 0; i < ops.length; i++) { n = step(w, c, ops[i]); if (!n) continue; var k = [n[0], n[1], turns ? n[2] : 0]; if (!seen[k]) { seen[k] = 1; q.push([n[0], n[1], n[2], c[3] + ops[i]]); } }
    }
    return null;
  }
  function step(w, c, o) {
    if (o === "T" || o === "R" && w.turns) return [c[0], c[1], (c[2] + 1) % 4];
    if (o === "L" && w.turns) return [c[0], c[1], (c[2] + 3) % 4];
    var d = o === "F" ? c[2] : "URDL".indexOf(o), x = c[0] + DX[d], y = c[1] + DY[d];
    return x < 0 || y < 0 || x >= w.n || y >= w.n || w.wall[[x, y]] ? null : [x, y, d];
  }
  function blocks(p) { return p.replace(/(.)\1*/g, "x").length; }
  function world(age) {
    for (;;) {
      var turns = age >= 6, n = age <= 3 ? 3 : age <= 5 ? 4 : age <= 8 ? 5 : 6, w = { n: n, turns: turns, x: rnd(n), y: rnd(n), d: turns ? rnd(4) : 1, gx: rnd(n), gy: rnd(n), wall: {} }, k = age <= 4 ? 0 : age === 5 ? 3 : age <= 8 ? 5 : 11;
      while (k--) w.wall[[rnd(n), rnd(n)]] = 1;
      if (w.wall[[w.x, w.y]] || w.wall[[w.gx, w.gy]]) continue;
      var p = plan(w, turns), lo = age <= 3 ? 2 : age === 4 ? 3 : age === 5 ? 4 : age <= 7 ? 5 : age <= 9 ? 7 : 9, hi = age <= 3 ? 3 : age === 4 ? 5 : age === 5 ? 6 : age <= 7 ? 8 : 16;
      if (p && p.length >= lo && p.length <= hi) { w.best = p; return w; }
    }
  }
  function field(w) { /* the grid drawing, and put(position) to move the robot */
    var C = 60, S = w.n * C;
    var sv = s("svg", { viewBox: "0 0 " + S + " " + S, "class": "kp-robot", role: "img", "aria-label": TX.r_grid }), x, y;
    for (y = 0; y < w.n; y++) for (x = 0; x < w.n; x++) sv.appendChild(s("rect", { x: x * C + 2, y: y * C + 2, width: C - 4, height: C - 4, rx: 8, fill: w.wall[[x, y]] ? "#6B4A38" : "#fff", stroke: "#DCCDBF", "stroke-width": 1.5 }));
    sv.appendChild(s("path", { d: "M0 -20L6 -7L20 -6L9 3L13 17L0 9L-13 17L-9 3L-20 -6L-6 -7Z", fill: "#F59F00", stroke: "#9A5B00", "stroke-width": 1.5, transform: "translate(" + (w.gx * C + 30) + "," + (w.gy * C + 30) + ")" }));
    var bot = s("g", {}, [s("circle", { r: 20, fill: "#1971C2" }), w.turns ? s("path", { d: "M0 -17L9 -3H-9Z", fill: "#fff" }) : null, s("circle", { cx: -6, cy: 4, r: 3.4, fill: "#fff" }), s("circle", { cx: 6, cy: 4, r: 3.4, fill: "#fff" }), w.turns ? null : s("path", { d: "M-7 11Q0 16 7 11", fill: "none", stroke: "#fff", "stroke-width": 2 })]);
    sv.appendChild(bot);
    function put(c) { bot.setAttribute("transform", "translate(" + (c[0] * C + 30) + "," + (c[1] * C + 30) + ") rotate(" + (w.turns ? c[2] * 90 : 0) + ")"); }
    return { sv: sv, put: put };
  }
  function robot(box, age, msg, next, score) {
    var w = world(age), prog = [], busy = false, max = age >= 8 ? blocks(w.best) : 0;
    var NAME = window.KPLab.names(w.turns), SIGN = w.turns ? { F: "⬆", L: "↺", R: "↻" } : { L: "←", U: "↑", D: "↓", R: "→" };
    var fd = field(w), sv = fd.sv, put = fd.put;
    var home = [w.x, w.y, w.d]; put(home);
    var list = h("div", { "class": "kp-prog", role: "group", "aria-label": TX.r_prog });
    function show(at) {
      clear(list); if (!prog.length) list.appendChild(h("span", { "class": "bk-src" }, TX.r_empty));
      prog.forEach(function (p, i) {
        var t = SIGN[p[0]] + (p[1] > 1 ? " ×" + p[1] : ""), e = max ? btn(t, function () { if (busy) return; p[1] = p[1] % 5 + 1; msg.textContent = ""; put(home); show(); }, "bk-num") : h("span", { "class": "bk-chipn" }, t);
        e.setAttribute("aria-label", max ? f(TX.r_block, NAME[p[0]], p[1]) : NAME[p[0]]); if (!max) e.setAttribute("role", "img"); if (i === at) e.classList.add("on"); list.appendChild(e);
      });
    }
    function go() {
      if (busy || !prog.length) return; busy = true; msg.textContent = ""; var c = home, seq = [], n = 0; put(c);
      prog.forEach(function (p, i) { for (var k = 0; k < p[1]; k++) seq.push([p[0], i]); });
      (function tick() {
        if (!document.body.contains(sv)) return;
        if (n === seq.length || c[0] === w.gx && c[1] === w.gy) { var ok = c[0] === w.gx && c[1] === w.gy, fit = !max || prog.length <= max; busy = false; show(); msg.textContent = !ok ? TX.r_short : fit ? TX.r_ok : f(TX.r_many, prog.length, max); if (!ok || fit) score(ok); return; }
        show(seq[n][1]); var z = step(w, c, seq[n][0]); if (!z) { busy = false; msg.textContent = f(TX.r_wall, seq[n][1] + 1); score(false); return; }
        c = z; put(c); n++; setTimeout(tick, 380);
      })();
    }
    var keys = row(Object.keys(NAME).map(function (o) { var b = btn([h("span", { "aria-hidden": "true" }, SIGN[o] + " "), NAME[o]], function () { if (busy || prog.length > 24) return; prog.push([o, 1]); msg.textContent = ""; put(home); show(); }); return b; }));
    add(box, [h("p", { "class": "kp-q" }, max ? f(TX.r_qmax, max) : TX.r_q), sv, h("p", { "class": "bk-src", style: "margin:8px 0" }, TX.r_say), list, keys, row([btn(TX.r_go, go, "bk-main"), btn(TX.r_undo, function () { if (!busy) { prog.pop(); put(home); show(); } }), btn(TX.r_clear, function () { if (!busy) { prog = []; put(home); show(); } })])]); show();
    robot.last = { w: w, best: w.best };
  }

  /* ---------- Read the code: plain words up to 10, Python from 11 ---------- */
  function words() { /* a small program in plain words, run while it is written */
    var x = r(1, 9), L = [f(TX.c_set, x)], seen = [x], one = function (dry) { var k = pickOf(["a", "a", "s"]), n = r(1, 6); if (k === "s" && x - n * (dry || 1) < 0) k = "a"; return [k, n]; };
    function run(o) { x = o[0] === "a" ? x + o[1] : o[0] === "s" ? x - o[1] : x * o[1]; seen.push(x); }
    function say(o) { return f(o[0] === "a" ? TX.c_add : o[0] === "s" ? TX.c_sub : TX.c_mul, o[1]); }
    return { L: L, seen: seen, one: one, run: run, say: say, x: function () { return x; } };
  }
  function prog(age) {
    var p, o, n, i, j, a, b, c, t, q, z, k;
    if (age <= 10) {
      p = words(); k = age === 8 ? pickOf([0, 1]) : pickOf([1, 2]);
      if (k === 0) { for (i = 0; i < 3; i++) { o = i === 1 ? ["m", 2] : p.one(); p.L.push(p.say(o)); p.run(o); } }
      else if (k === 1) { n = r(2, 4); o = p.one(n); p.L.push(f(TX.c_rep, n), "    " + p.say(o)); for (i = 0; i < n; i++) p.run(o); if (age > 8) { o = p.one(); p.L.push(p.say(o)); p.run(o); } }
      else { n = 3; a = ["a", r(1, 5)]; b = ["a", 2 * r(1, 3) - 1]; p.L.push(f(TX.c_rep, n), "    " + TX.c_even, "        " + p.say(a), "    " + TX.c_else, "        " + p.say(b)); for (i = 0; i < n; i++) p.run(p.x() % 2 ? b : a); }
      p.L.push(TX.c_show); return [p.L, p.x(), f(TX.c_why, p.seen.join(", "))];
    }
    k = pickOf(age <= 12 ? ["sum", "while", "if"] : age <= 14 ? ["sum2", "nest", "list", "fn"] : age <= 16 ? ["fn", "rec", "comp", "nest2"] : ["rec", "fib", "gcd", "dict", "comp"]);
    if (k === "sum") { a = r(1, 3); b = r(4, 6); t = 0; q = [0]; for (i = a; i < b; i++) { t += i; q.push(t); } return [["total = 0", "for i in range(" + a + ", " + b + "):", "    total = total + i", "print(total)"], t, f(TX.c_total, "total", q.join(", "))]; }
    if (k === "while") { a = r(20, 60); b = pickOf([7, 9, 11]); q = [a]; t = a; while (t >= b) { t -= b; q.push(t); } return [["n = " + a, "while n >= " + b + ":", "    n = n - " + b, "print(n)"], t, f(TX.c_total, "n", q.join(", "))]; }
    if (k === "if") { a = r(3, 12); b = r(2, 6); t = a; q = [a]; for (i = 0; i < 3; i++) { t = t % 2 === 0 ? t / 2 : t + b; q.push(t); } return [["x = " + a, "for i in range(3):", "    if x % 2 == 0:", "        x = x // 2", "    else:", "        x = x + " + b, "print(x)"], t, f(TX.c_total, "x", q.join(", "))]; }
    if (k === "sum2") { a = r(4, 7); t = 0; q = [0]; for (i = 0; i < a; i++) if (i % 2) { t += i * i; q.push(t); } return [["total = 0", "for i in range(" + a + "):", "    if i % 2 == 1:", "        total += i * i", "print(total)"], t, f(TX.c_total, "total", q.join(", "))]; }
    if (k === "nest") { a = r(2, 6); b = r(2, 6); c = r(1, 3); return [["count = 0", "for a in range(" + a + "):", "    for b in range(" + b + "):", "        count += " + c, "print(count)"], a * b * c, f(TX.c_nest, a, b)]; }
    if (k === "nest2") { a = r(3, 6); t = 0; q = [0]; for (i = 0; i < a; i++) { t += i; q.push(t); } return [["count = 0", "for i in range(" + a + "):", "    for j in range(i):", "        count += 1", "print(count)"], t, f(TX.c_total, "count", q.join(", "))]; }
    if (k === "list") { z = []; while (z.length < 5) { a = r(2, 20); if (z.indexOf(a) < 0) z.push(a); } i = rnd(4); return [["nums = [" + z.join(", ") + "]", "print(nums[" + i + "] + nums[" + (i + 1) + "])"], z[i] + z[i + 1], f(TX.c_list, i, i + 1)]; }
    if (k === "fn") { a = r(2, 4); b = r(1, 9); c = r(1, 6); t = a * c + b; return [["def f(x):", "    return " + a + " * x + " + b, "", "print(f(f(" + c + ")))"], a * t + b, f(TX.c_fn, "f(" + c + ") = " + t)]; }
    if (k === "rec") { a = r(3, 6); b = pickOf([0, 1]); t = b ? 1 : 0; for (i = 1; i <= a; i++) t = b ? t * i : t + i; q = []; for (i = a; i > 0; i--) q.push(i); return [["def f(n):", "    if n == 0:", "        return " + (b ? 1 : 0), "    return n " + (b ? "*" : "+") + " f(n - 1)", "", "print(f(" + a + "))"], t, f(TX.c_rec, q.join(b ? " × " : " + "))]; }
    if (k === "comp") { a = r(5, 9); b = pickOf([2, 3]); q = []; for (i = 1; i < a; i++) if (i % b === 0) q.push(i * i); t = q.reduce(function (x, y) { return x + y; }, 0); return [["nums = [n * n for n in range(1, " + a + ") if n % " + b + " == 0]", "print(sum(nums))"], t, f(TX.c_total, "nums", "[" + q.join(", ") + "]")]; }
    if (k === "fib") { n = r(4, 7); a = r(0, 2); b = r(1, 3); q = [a, b]; for (i = 0, j = [a, b]; i < n; i++) { j = [j[1], j[0] + j[1]]; q.push(j[1]); } return [["a, b = " + a + ", " + b, "for i in range(" + n + "):", "    a, b = b, a + b", "print(b)"], j[1], f(TX.c_total, "b", q.slice(1).join(", "))]; }
    if (k === "gcd") { c = r(2, 9); a = c * r(3, 9); b = c * r(2, 7); q = [b]; i = a; j = b; while (j) { t = i % j; i = j; j = t; q.push(j); } return [["a, b = " + a + ", " + b, "while b != 0:", "    a, b = b, a % b", "print(a)"], i, f(TX.c_total, "b", q.join(", "))]; }
    t = pickOf(["banana", "letter", "pepper", "coffee", "success", "balloon"]); a = pickOf(t.split("")); return [["count = {}", "for ch in \"" + t + "\":", "    count[ch] = count.get(ch, 0) + 1", "print(count[\"" + a + "\"])"], t.split(a).length - 1, TX.c_dict];
  }
  function code(box, age, msg, next, score) { var g = prog(age); add(box, [h("p", { "class": "kp-q" }, TX.c_q), h("pre", { "class": "kp-code", tabindex: "0" }, g[0].join("\n"))]); K.answerBox(box, g[1], false, msg, g[2], score); }

  /* ---------- Logic ---------- */
  function perms(a) { return a.length < 2 ? [a] : a.reduce(function (o, x, i) { return o.concat(perms(a.slice(0, i).concat(a.slice(i + 1))).map(function (p) { return [x].concat(p); })); }, []); }
  function lines(box, L, q) { add(box, [h("div", { "class": "kp-clues" }, L.map(function (x) { return h("p", {}, x); })), h("p", { "class": "kp-q" }, q)]); }
  function joinN(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + TX.and + a[a.length - 1]; }
  function odd(box, age, msg, next, score) {
    var c = shuffle([0, 1, 2, 3, 4, 5]), n = age === 4 ? 4 : 5, at = rnd(n), o = [], i; for (i = 0; i < n; i++) o.push(i);
    box.appendChild(h("p", { "class": "kp-q" }, TX.o_diff)); pickRow(box, o, at, msg, TX.o_diffw, score, function (i) { return B.pic(i === at ? c[0] : c[1]); });
  }
  function order(box, age, msg, next, score) {
    var n = age === 6 ? 3 : 4, P = shuffle(TX.names).slice(0, n), t = pickOf(TX.o_cmp), low = rnd(2), L = []; for (var i = 0; i < n - 1; i++) L.push(f(t[0], P[i], P[i + 1]));
    lines(box, shuffle(L), t[low ? 2 : 1]); pickRow(box, P.slice().sort(), P[low ? n - 1 : 0], msg, f(TX.o_order, P.join(", ")), score);
  }
  function pets(box, age, msg, next, score) {
    var n = age <= 9 ? 3 : 4, N = TX.names.slice(0, n), A = perms(TX.pets.slice(0, n)), sol = pickOf(A), clues = [], left = A;
    while (left.length > 1) { var i = rnd(n), j = rnd(n), T = TX.pets[j], pos = sol[i] === T; if (pos && (age <= 9 || rnd(3))) continue; var nx = left.filter(function (a) { return (a[i] === T) === pos; }); if (nx.length < left.length) { left = nx; clues.push([f(pos ? TX.o_has : TX.o_not, N[i], T), i, T, pos]); } }
    for (var z = clues.length; z--;) { var rest = clues.slice(0, z).concat(clues.slice(z + 1)); if (A.filter(function (a) { return rest.every(function (c) { return (a[c[1]] === c[2]) === c[3]; }); }).length === 1) clues = rest; } /* drop clues that add nothing */
    var w = rnd(n); lines(box, [f(TX.o_each, joinN(N), TX.pets.slice(0, n).join(", "))].concat(shuffle(clues).map(function (c) { return c[0]; })), f(TX.o_who, sol[w])); pickRow(box, N, N[w], msg, f(TX.o_all, N.map(function (x, i) { return f(TX.o_has, x, sol[i]); }).join(" ")), score);
  }
  function must(box, age, msg, next, score) { var y = pickOf(TX.y), Z = shuffle(TX.zog), g = function (t) { return f(t, Z[0], Z[1], Z[2]); }; lines(box, [g(y[0])], g(y[1])); pickRow(box, [TX.y_must, TX.y_not], y[2] ? TX.y_must : TX.y_not, msg, g(y[3]), score); }
  function liars(box, age, msg, next, score) {
    var n = age <= 13 ? 2 : 3, N = ["A", "B", "C"].slice(0, n), all = [], i, S, ok; for (i = 0; i < 1 << n; i++) all.push(N.map(function (x, j) { return !!(i >> j & 1); }));
    do {
      S = N.map(function (x, i) { var o = N.map(function (z, j) { return j; }).filter(function (j) { return j !== i; }), a = o[0], b = o[1], k = rnd(n === 2 ? 4 : 5);
        if (k === 0) return [f(TX.k_lies, N[a = pickOf(o)]), function (v) { return !v[a]; }]; if (k === 1) return [f(TX.k_true, N[a = pickOf(o)]), function (v) { return v[a]; }];
        if (k === 2) return [TX.k_all, function (v) { return v.every(function (q) { return !q; }); }]; if (n === 2) { a = 0; b = 1; }
        return k === 3 ? [f(TX.k_diff, N[a], N[b]), function (v) { return v[a] !== v[b]; }] : [f(TX.k_same, N[a], N[b]), function (v) { return v[a] === v[b]; }]; });
      ok = all.filter(function (v) { return v.every(function (t, i) { return S[i][1](v) === t; }); });
    } while (ok.length !== 1);
    var nm = function (v) { return joinN(N.filter(function (x, i) { return v[i]; })) || TX.k_none; };
    lines(box, S.map(function (q, i) { return f(TX.k_says, N[i], q[0]); }), TX.k_q); pickRow(box, all.map(nm), nm(ok[0]), msg, TX.k_why, score);
  }
  function logic(box, age, msg, next, score) { (age <= 5 ? odd : age <= 7 ? order : age <= 10 ? pickOf([order, pets, pets]) : age <= 11 ? pickOf([pets, must]) : pickOf([must, liars, liars]))(box, age, msg, next, score); }

  /* ---------- Shapes in the mind ---------- */
  function norm(c) { var mx = Math.min.apply(0, c.map(function (p) { return p[0]; })), my = Math.min.apply(0, c.map(function (p) { return p[1]; })); return c.map(function (p) { return [p[0] - mx, p[1] - my]; }).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; }); }
  function rot(c, k) { while (k--) c = c.map(function (p) { return [-p[1], p[0]]; }); return norm(c); }
  function mir(c) { return norm(c.map(function (p) { return [-p[0], p[1]]; })); }
  function key(c) { return norm(c).join(";"); }
  function cls(c) { return [0, 1, 2, 3].map(function (k) { return key(rot(c, k)); }).sort()[0]; }
  function poly(n) { var c = [[0, 0]], has = {}; has["0,0"] = 1; while (c.length < n) { var p = pickOf(c), d = rnd(4), q = [p[0] + DX[d], p[1] + DY[d]]; if (!has[q]) { has[q] = 1; c.push(q); } } return norm(c); }
  function pic(c, col) { var W = 1 + Math.max.apply(0, c.map(function (p) { return p[0]; })), H = 1 + Math.max.apply(0, c.map(function (p) { return p[1]; })), m = Math.max(W, H, 3), g = s("svg", { viewBox: "0 0 " + m * 20 + " " + m * 20 }); c.forEach(function (p) { g.appendChild(s("rect", { x: (p[0] + (m - W) / 2) * 20 + 1, y: (p[1] + (m - H) / 2) * 20 + 1, width: 18, height: 18, rx: 2, fill: col || "#1D4E89" })); }); return g; }
  function turned(box, age, msg, next, score) {
    var hard = age >= 7, n = age <= 5 ? 3 + rnd(2) : age <= 8 ? 5 : age <= 12 ? 6 : 7, c, t = 0, seen = {}, opts, want = age <= 5 ? 3 : age <= 8 ? 4 : 6, k;
    do { c = poly(n); } while (hard && cls(c) === cls(mir(c)) || key(rot(c, 1)) === key(c) || key(rot(c, 2)) === key(c));
    do { k = 1 + rnd(3); } while (key(rot(c, k)) === key(c));
    var ans = rot(c, k); opts = [ans]; seen[cls(c)] = 1; if (!hard) seen[cls(mir(c))] = 1;
    if (hard) { opts.push(rot(mir(c), rnd(4))); seen[cls(mir(c))] = 1; }
    while (opts.length < want && t++ < 3000) { var o = c.slice(), i = rnd(n), p; if (t < 1500) { o.splice(i, 1); p = pickOf(o); var d = rnd(4), q = [p[0] + DX[d], p[1] + DY[d]]; if (o.some(function (z) { return z[0] === q[0] && z[1] === q[1]; })) continue; o.push(q); if (!whole(o)) continue; o = norm(o); } else o = poly(n + (hard ? 0 : 1)); if (!seen[cls(o)]) { seen[cls(o)] = 1; opts.push(rot(o, rnd(4))); } }
    opts = shuffle(opts); var over = false, ob = h("div", { "class": "kp-opts" });
    opts.forEach(function (o, i) { ob.appendChild(h("button", { type: "button", "aria-label": f(TX.t_opt, i + 1), on: { click: function () { if (over) return; over = true; var ok = o === ans; this.className = ok ? "ok" : "no"; ob.children[opts.indexOf(ans)].className = "ok"; msg.textContent = (ok ? TX.right : TX.no) + (hard ? TX.t_why : TX.t_whys); score(ok); } } }, pic(o))); });
    add(box, [h("p", { "class": "kp-q" }, TX.t_q), h("div", { "class": "kp-target", role: "img", "aria-label": TX.t_shape }, pic(c, "#A7430A")), ob]);
  }
  function whole(c) { var todo = [c[0]], seen = {}; seen[c[0]] = 1; while (todo.length) { var p = todo.pop(); c.forEach(function (q) { if (!seen[q] && Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) === 1) { seen[q] = 1; todo.push(q); } }); } return Object.keys(seen).length === c.length; }
  function cubes(box, age, msg, next, score) { /* heights never grow towards the viewer, so every tower can be seen */
    var n = age <= 8 ? 2 : 3, top = age <= 8 ? 3 : 4, H = [], x, y, tot = 0, tw = [], U = 26, g = s("svg", { viewBox: "-85 -118 170 " + (n * U + 130), "class": "bk-svg bk-small", role: "img", "aria-label": TX.t_cubea });
    for (y = 0; y < n; y++) { H.push([]); for (x = 0; x < n; x++) { var m = Math.min(y ? H[y - 1][x] : top, x ? H[y][x - 1] : top); H[y].push(x + y ? Math.max(x + y > 2 ? 0 : 1, m - rnd(2)) : top - rnd(2)); } }
    function face(p, c) { g.appendChild(s("path", { d: "M" + p.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("L") + "Z", fill: c, stroke: "#17395F", "stroke-width": 1.2, "stroke-linejoin": "round" })); }
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) { if (H[y][x]) tw.push(H[y][x]); tot += H[y][x]; for (var z = 0; z < H[y][x]; z++) { var a = (x - y) * U * 0.87, b = (x + y) * U / 2 - z * U, w = U * 0.87, v = U / 2; face([[a, b - U], [a + w, b - U + v], [a, b], [a - w, b - U + v]], "#CFE3F7"); face([[a - w, b - U + v], [a, b], [a, b + U], [a - w, b + v]], "#7FB0E0"); face([[a + w, b - U + v], [a, b], [a, b + U], [a + w, b + v]], "#3F7CBC"); } }
    add(box, [h("p", { "class": "kp-q" }, TX.t_cubes), g]); K.answerBox(box, tot, false, msg, f(TX.t_cubew, tw.join(" + ")), score);
  }
  function turn(box, age, msg, next, score) { (age >= 7 && rnd(3) === 0 ? cubes : turned)(box, age, msg, next, score); }

  window.KPLab.kit = { world: world, step: step, field: field, prog: prog }; /* used by js/kids-code.js */
  window.KPLab.names = function (turns) { return turns ? { F: TX.r_fwd, L: TX.r_tl, R: TX.r_tr } : { L: TX.r_left, U: TX.r_up, D: TX.r_down, R: TX.r_right }; };
  /* [name, label, trainer, first age, last age] */
  return [["robot", TX.robot, robot, 3, 14], ["code", TX.code, code, 8, 19], ["logic", TX.logic, logic, 4, 19], ["turn", TX.turn, turn, 4, 19]];
};
