/* Coding games for the Corner and the learning plan: steps in order, if-rules, bug hunts, loops, drawing with code,
   lamps (binary), sorting, secret letters, logic lamps and a small learning machine.
   Loaded after js/kids-lab.js and before js/kids-plan.js, which shows the games as tabs. */
window.KPCode = function (K) {
  "use strict";
  var B = window.BK, KIT = window.KPLab.kit, h = B.h, s = B.s, add = B.add, clear = B.clear, btn = B.btn, rnd = B.rnd, shuffle = B.shuffle, row = B.row, select = B.select, r = K.r, pickOf = K.pickOf;
  /* All wording is here. {0}, {1} are filled in by f(). The Gujarati and Hindi editions replace this block. */
  /* TX-START */
  var TX = {
    order: "Steps in order", rule: "If this, then that", bug: "Find the bug", loop: "Bead loops", draw: "Draw with code", lamps: "Number lamps", swap: "Sort the bars", secret: "Secret letters", gates: "Logic lamps", fix: "Fix the code", train: "Teach a machine",
    i_robot: "Idea: a program is a list of exact orders.", i_code: "Idea: read code line by line, as the computer does.", i_order: "Idea: the order of the steps matters.", i_rule: "Idea: a computer checks if something is true, then acts.", i_bug: "Idea: every programmer makes mistakes. Finding them is a skill.", i_loop: "Idea: a loop repeats a part, so you write it only once.", i_draw: "Idea: a few exact orders can make a whole picture.", i_lamps: "Idea: computers store every number with only on and off.", i_swap: "Idea: a good method does the same job in fewer steps.", i_secret: "Idea: messages can be hidden with a rule, and a weak rule can be broken.", i_gates: "Idea: and, or and not are the building blocks of every computer.", i_fix: "Idea: code can run and still be wrong. Test it against what it should do.", i_train: "Idea: a machine learns by making its mistakes smaller, step by step.",
    right: "Right. ", no: "Look again. ", check: "Check",
    s_q: "Tap the steps in the right order: {0}", s_no: "Not yet. Something else has to happen first.", s_ok: "Yes, that order works. What would happen if you left out one step?", s_okm: "Done. Say the steps once more from the beginning.",
    s_a: [["Wash your hands", ["Wet your hands", "Rub them with soap", "Rinse off the soap", "Dry your hands"]], ["Eat a banana", ["Take a banana", "Peel it", "Eat it"]], ["Put on your shoes", ["Put on your socks", "Put on your shoes", "Tie the laces"]], ["A plant grows", ["A seed goes into the soil", "A small green shoot comes up", "The plant grows tall", "A flower opens"]], ["A chick is born", ["The hen lays an egg", "The hen keeps the egg warm", "The chick breaks the shell", "The chick walks about"]]],
    s_b: [["Send a letter", ["Write the letter", "Put it into an envelope", "Close the envelope", "Drop it into the letter box"]], ["Make lemon water with an adult", ["Cut the lemon in half", "Squeeze the juice into a glass", "Pour water onto the juice", "Stir it", "Drink it"]], ["Cross the road with an adult", ["Stop at the edge of the road", "Look both ways", "Wait until the road is clear", "Walk across"]], ["Borrow a library book", ["Find the book on the shelf", "Take it to the desk", "Get it written in your name", "Read it at home", "Bring it back"]], ["A robot makes toast", ["Open the bread packet", "Take out one slice", "Put the slice into the toaster", "Press the lever down", "Wait until it pops up", "Spread butter on the toast"]]],
    s_c: [["Find the biggest number in a row of cards", ["Call the first number the best so far", "Look at the next card", "If it is bigger, it becomes the best so far", "When no cards are left, say the best number"]], ["Fix a program", ["Run it and see what goes wrong", "Find the first step that goes wrong", "Change only that step", "Run it again to check"]], ["Add 47 + 38 by hand", ["Add the ones: 7 + 8 = 15", "Write 5 and carry 1", "Add the tens and the carried 1: 4 + 3 + 1 = 8", "Read the answer: 85"]], ["Guess a number from 1 to 100 quickly", ["Guess the middle number, 50", "Hear if the secret is higher or lower", "Throw away the half where it cannot be", "Guess the middle of what is left"]]],
    s_d: ["Add 4, 7 and 9 and print the total", "Is the word the same backwards?", "Find the largest number that divides both", "Count the even numbers in a list", "Factorial: 5 × 4 × 3 × 2 × 1"],
    f_q: "Be the computer. Tap every shape that fits the rule, then press Check.", f_if: "If {0}, tap it.", f_and: "{0} and {1}", f_or: "{0} or {1}",
    f_c: ["it is red", "it is blue", "it is green", "it is yellow"], f_s: ["it is a circle", "it is a square", "it is a triangle", "it is a star"], f_z: ["it is big", "it is small"],
    f_nc: ["it is not red", "it is not blue", "it is not green", "it is not yellow"], f_ns: ["it is not a circle", "it is not a square", "it is not a triangle", "it is not a star"],
    f_ln: ["red", "blue", "green", "yellow"], f_ls: ["circle", "square", "triangle", "star"], f_lz: ["big", "small"], f_ok: "Every shape is right. The computer would do exactly the same.", f_no: "The green frames show the shapes that fit. Read the rule again for each one.",
    b_q: "This program should bring the robot to the star, but one step is wrong. Tap the wrong step.", b_run: "Run it", b_ok: "Found it! Step {0} should be: {1}.", b_no: "That step is fine. Press Run it and watch where it goes wrong.", b_step: "Step {0}: {1}",
    l_q: "Make this string of beads with a loop.", l_unit: "Repeat these beads", l_times: "How many times", l_after: "After the loop, add", l_run: "Make the string", l_empty: "Tap a colour to add a bead.", l_ok: "Yes! {0} beads from a short program.", l_long: "It works, but the loop holds more beads than it needs. Find the smallest part that repeats.", l_no: "Not the same yet. Compare the two strings bead by bead.", l_target: "Beads to copy", l_made: "Your string", l_colour: ["red", "blue", "green", "yellow"], l_less: "One less", l_more: "One more", l_undo: "Remove the last bead",
    d_q: "Draw this shape with code.", d_rep: "Repeat", d_times: "times", d_fwd: "Go forward", d_turn: "Turn right", d_deg: "{0} degrees", d_run: "Draw", d_help: "Orders you can use: forward 60, back 60, right 90, left 90, up, down, repeat 4 [ ... ]. Up lifts the pen and down puts it back.", d_lab: "Your program", d_goal: "Shape to draw", d_mine: "Your drawing", d_ok: "That is it! Now change one number and see what happens.", d_no: "Not the same shape yet, but every drawing is a good test. Change one thing and draw again.", d_word: "I do not know the order \"{0}\".", d_num: "\"{0}\" needs a number after it.", d_br: "A bracket [ or ] is missing.", d_long: "That is too many steps. Use smaller numbers.", d_hint: "Hint", d_hints: ["All the turns together make 360 degrees. Divide 360 by the number of corners.", "For a star, the pen turns round twice: 720 degrees shared by 5 corners.", "Find the part that repeats. Write it once inside repeat."], d_free: "Any other drawing is welcome too. Try repeat 36 [ forward 60 right 170 ].",
    n_q: "Switch on lamps that add up to {0}.", n_lamp: "Lamp {0}", n_sum: "On now: {0}", n_ok: "Yes. In binary, {0} is {1}.", n_no: "Your lamps make {0}. Start with the biggest lamp that fits.",
    w_q: "Put the bars in order, shortest first. Tap two bars to swap them.", w_n: "Swaps: {0}", w_ok: "Sorted with {0} swaps. That is the fewest possible.", w_many: "Sorted with {0} swaps. It can be done with {1}. Hint: always put one bar into its final place.", w_bar: "Bar {0}, height {1}",
    e_q: "Every letter was moved {0} places forward in the alphabet. What is the word?", e_q2: "Every letter was moved forward by the same number of places, but nobody knows how many. What is the word?", e_try: "Move back by", e_in: "The word", e_ok: "Yes, the word is {0}.", e_no: "The word is {0}. Move each letter back by {1}.", e_none: "Type the word.",
    g_q: "The lamp follows this rule. For how many of the {0} switch positions is it on? Try the switches.", g_sw: "Switch {0}: {1}", g_on: "on", g_off: "off", g_lon: "The lamp is on", g_loff: "The lamp is off", g_why: "It is on for: {0}.", g_none: "none",
    x_q: "One line is wrong. Tap it. The program should do this: {0}", x_fix: "It should be: {0}", x_no: "The green line is the wrong one. ",
    x: [["print the numbers 1 to 5", "range stops one before its last number."], ["print the average of three marks", "Division happens before adding, so the sum needs brackets."], ["add up the list", "The total goes back to 0 in every round. Set it once, before the loop."], ["say True for an even number", "An even number leaves the rest 0 when divided by 2."], ["find the largest number, also when all are negative", "0 is larger than every negative number. Start with the first number."], ["print the last number of the list", "Counting starts at 0, so the last place is the length minus 1."], ["count down from 5 to 1 and stop", "n grows, so the loop never ends."], ["work out 5 × 4 × 3 × 2 × 1", "Multiplying by 0 makes everything 0. The stop rule must give 1."], ["find x in a sorted list", "When only one number is left, lo and hi are equal, and it must still be checked."], ["let in only admin and root", "\"root\" alone always counts as true, so everybody gets in."], ["give a new list each time", "Python makes the default list only once, so old items stay in it."], ["measure how good the model is on new data", "It is tested on the data it learnt from. Test on data it has never seen."], ["look up a user safely", "Text typed by a stranger becomes part of the command. Pass it separately."]],
    m_q: "Turn and move the line until all the blue dots are on one side and all the orange squares are on the other.", m_turn: "Turn", m_move: "Move", m_err: "Wrong now: {0}", m_ok: "No mistakes left. You did by eye what a machine does with numbers.", m_auto: "Let the computer learn", m_step: "Round {0}: {1} wrong", m_done: "The computer needed {0} small corrections. Each mistake moved the line a little.", m_pic: "Dots, squares and a line"
  };
  /* TX-END */
  function f(t) { var a = arguments; return t.replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); }
  function q(t) { return h("p", { "class": "kp-q" }, t); }
  function range(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); return o; }
  var COL = ["#E03131", "#1971C2", "#2F9E44", "#F2B705"];

  /* ---------- Steps in order ---------- */
  var LINES = [["total = 0", "for n in [4, 7, 9]:", "    total = total + n", "print(total)"], ["def same(word):", "    back = word[::-1]", "    return word == back", "print(same(\"level\"))"], ["def gcd(a, b):", "    while b != 0:", "        a, b = b, a % b", "    return a"], ["def evens(nums):", "    count = 0", "    for n in nums:", "        if n % 2 == 0:", "            count += 1", "    return count"], ["def fact(n):", "    if n == 0:", "        return 1", "    return n * fact(n - 1)", "print(fact(5))"]];
  function order(box, age, msg, next, score) {
    var code = age >= 13, i = rnd(age < 15 ? 3 : 5), it = code ? [TX.s_d[i], LINES[i]] : pickOf(age <= 5 ? TX.s_a : age <= 8 ? TX.s_b : TX.s_c), at = 0, bad = 0, mix;
    do { mix = shuffle(range(it[1].length)); } while (mix.every(function (v, k) { return v === k; }));
    var done = h("ol", { "class": "kc-steps" + (code ? " kc-mono" : "") }), pool = h("div", { "class": "kc-pool" + (code ? " kc-mono" : "") });
    mix.forEach(function (v) {
      var b = btn(it[1][v], function () {
        if (v !== at) { bad++; msg.textContent = TX.s_no; return; }
        at++; msg.textContent = ""; pool.removeChild(b); done.appendChild(h("li", {}, it[1][v]));
        if (at === it[1].length) { msg.textContent = bad ? TX.s_okm : TX.s_ok; score(!bad); } else pool.firstChild.focus();
      }); pool.appendChild(b);
    });
    add(box, [q(f(TX.s_q, it[0])), done, pool]);
  }

  /* ---------- If-rules ---------- */
  function shape(o) {
    var z = o.z ? 0.62 : 1, g = s("g", { transform: "translate(30,30) scale(" + z + ")", fill: COL[o.c], stroke: "#2B211C", "stroke-width": 1.5 }, [o.s === 0 ? s("circle", { r: 24 }) : o.s === 1 ? s("rect", { x: -22, y: -22, width: 44, height: 44, rx: 3 }) : o.s === 2 ? s("path", { d: "M0 -25L26 21H-26Z" }) : s("path", { d: "M0 -27L8 -9L27 -8L12 4L18 23L0 12L-18 23L-12 4L-27 -8L-8 -9Z" })]);
    return s("svg", { viewBox: "0 0 60 60" }, [g]);
  }
  function rule(box, age, msg, next, score) {
    var sm = age <= 5, all, fit, text, c = rnd(4), sh = rnd(4), z = rnd(2), n = age <= 4 ? 6 : 9, t, k, A = function (o) { return o.c === c; }, S = function (o) { return o.s === sh; }, Z = function (o) { return o.z === z; };
    var easy = [[TX.f_c[c], A], [TX.f_s[sh], S]], mid = [[f(TX.f_and, TX.f_c[c], TX.f_s[sh]), function (o) { return A(o) && S(o); }], [TX.f_nc[c], function (o) { return !A(o); }], [f(TX.f_and, TX.f_z[z], TX.f_s[sh]), function (o) { return Z(o) && S(o); }]],
      hard = [[f(TX.f_or, TX.f_c[c], TX.f_s[sh]), function (o) { return A(o) || S(o); }], [f(TX.f_and, TX.f_z[z], TX.f_nc[c]), function (o) { return Z(o) && !A(o); }], [f(TX.f_and, TX.f_c[c], TX.f_ns[sh]), function (o) { return A(o) && !S(o); }], [f(TX.f_and, TX.f_nc[c], TX.f_ns[sh]), function (o) { return !A(o) && !S(o); }]];
    t = pickOf(sm ? easy : age <= 7 ? mid : hard); text = t[0]; fit = t[1];
    do { all = range(n).map(function () { return { c: rnd(3) ? rnd(4) : c, s: rnd(3) ? rnd(4) : sh, z: age <= 4 ? 0 : rnd(2) }; }); k = all.filter(fit).length; } while (k < 2 || k > n - 2);
    var grid = h("div", { "class": "kc-grid" }), over = false;
    all.forEach(function (o) { var b = h("button", { type: "button", "aria-pressed": "false", "aria-label": TX.f_ln[o.c] + ", " + TX.f_ls[o.s] + (age <= 4 ? "" : ", " + TX.f_lz[o.z]), on: { click: function () { if (!over) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); } } }, shape(o)); grid.appendChild(b); });
    add(box, [q(TX.f_q), h("p", { "class": "kc-rule" }, f(TX.f_if, text)), grid, row([btn(TX.check, function () {
      if (over) return; over = true; this.disabled = true; var ok = true; all.forEach(function (o, i) { var b = grid.children[i], on = b.getAttribute("aria-pressed") === "true"; if (fit(o)) b.classList.add("ok"); if (on !== fit(o)) { ok = false; if (on) b.classList.add("no"); } });
      msg.textContent = ok ? TX.right + TX.f_ok : TX.f_no; score(ok);
    }, "bk-main")])]);
  }

  /* ---------- Find the bug in a robot program ---------- */
  function bug(box, age, msg, next, score) {
    var L = Math.min(age, 9), w, p, at, ops, bad, NAME, SIGN, over = false, busy = false;
    function end(a) { var c = [w.x, w.y, w.d], i; for (i = 0; i < a.length; i++) { c = KIT.step(w, c, a[i]); if (!c) return false; } return c[0] === w.gx && c[1] === w.gy; }
    function cures(a) { return range(a.length).filter(function (i) { return ops.some(function (o) { var x = a.slice(); x[i] = o; return end(x); }); }); }
    for (;;) {
      w = KIT.world(L); if (w.best.length > 9) continue; ops = w.turns ? ["F", "L", "R"] : ["U", "R", "D", "L"]; p = w.best.split(""); at = rnd(p.length); bad = p.slice(); bad[at] = pickOf(ops.filter(function (o) { return o !== p[at]; }));
      if (!end(bad) && cures(bad).length === 1) break;
    }
    NAME = window.KPLab.names(w.turns); SIGN = w.turns ? { F: "⬆", L: "↺", R: "↻" } : { L: "←", U: "↑", D: "↓", R: "→" };
    var fd = KIT.field(w), list = h("div", { "class": "kp-prog" }); fd.put([w.x, w.y, w.d]);
    bad.forEach(function (o, i) {
      var b = btn([h("span", { "aria-hidden": "true" }, SIGN[o])], function () {
        if (over || busy) return; if (i !== at) { b.classList.add("kc-no"); msg.textContent = TX.b_no; score(false); return; }
        over = true; b.classList.add("kc-ok"); b.firstChild.textContent = SIGN[p[at]]; bad = p; msg.textContent = f(TX.b_ok, at + 1, NAME[p[at]]); score(true); run();
      }, "bk-num"); b.setAttribute("aria-label", f(TX.b_step, i + 1, NAME[o])); b.title = NAME[o]; list.appendChild(b);
    });
    function run() {
      if (busy) return; busy = true; var c = [w.x, w.y, w.d], n = 0; fd.put(c);
      (function tick() { [].forEach.call(list.children, function (b, i) { b.classList.toggle("on", i === n); }); if (!document.body.contains(list) || n === bad.length) { busy = false; return; } var z = KIT.step(w, c, bad[n]); if (!z) { busy = false; return; } c = z; n++; setTimeout(function () { fd.put(c); tick(); }, 420); })();
    }
    add(box, [q(TX.b_q), fd.sv, list, row([btn(TX.b_run, run, "bk-main")])]);
  }

  /* ---------- Bead loops ---------- */
  function beads(a, label) { var o = h("div", { "class": "kc-beads", role: "img", "aria-label": label + ": " + a.map(function (c) { return TX.l_colour[c]; }).join(", ") }); a.forEach(function (c) { o.appendChild(h("span", { style: "background:" + COL[c] }, c + 1)); }); return o; }
  function loop(box, age, msg, next, score) {
    var tail = age >= 9, n = r(2, age <= 6 ? 3 : 5), len = age <= 6 ? 2 : age <= 8 ? 3 : r(3, 4), unit, goal, i, end = [], mine = [], mt = [], times = 1;
    function small(u) { for (var k = 1; k < u.length; k++) if (u.length % k === 0 && u.every(function (c, j) { return c === u[j % k]; })) return false; return true; }
    do { unit = range(len).map(function () { return rnd(age <= 6 ? 3 : 4); }); } while (!small(unit));
    goal = []; for (i = 0; i < n; i++) goal = goal.concat(unit); if (tail) { end = range(r(1, 2)).map(function () { return rnd(4); }); while (end[0] === unit[0]) end[0] = rnd(4); goal = goal.concat(end); }
    var made = h("div", {}), u = h("div", { "class": "kp-prog" }), t = h("div", { "class": "kp-prog" }), cnt = h("strong", { "class": "kc-num" }, "1");
    function show(el, a) { clear(el); a.forEach(function (c) { el.appendChild(h("span", { "class": "kc-bead", role: "img", "aria-label": TX.l_colour[c], style: "background:" + COL[c] }, c + 1)); }); if (!a.length) el.appendChild(h("span", { "class": "bk-src" }, TX.l_empty)); }
    function keys(a, el) { var o = COL.map(function (c, j) { var b = h("button", { type: "button", "class": "kc-bead", "aria-label": TX.l_colour[j], style: "background:" + c, on: { click: function () { if (a.length < 12) { a.push(j); show(el, a); } } } }, j + 1); return b; }), un = btn("⌫", function () { a.pop(); show(el, a); }); un.setAttribute("aria-label", TX.l_undo); return row(o.concat([un])); }
    function lab(x) { return h("p", { "class": "kc-lab" }, x); }
    var less = btn("−", function () { times = Math.max(1, times - 1); cnt.textContent = times; }, "bk-num"), more = btn("+", function () { times = Math.min(9, times + 1); cnt.textContent = times; }, "bk-num"); less.setAttribute("aria-label", TX.l_less); more.setAttribute("aria-label", TX.l_more);
    show(u, mine); show(t, mt);
    add(box, [q(TX.l_q), beads(goal, TX.l_target), h("div", { "class": "kc-loop" }, [lab(TX.l_unit), u, keys(mine, u), lab(TX.l_times), row([less, cnt, more])]), tail ? h("div", {}, [lab(TX.l_after), t, keys(mt, t)]) : null, row([btn(TX.l_run, function () {
      var a = [], j; if (!mine.length) { msg.textContent = TX.l_empty; return; } for (j = 0; j < times; j++) a = a.concat(mine); a = a.concat(mt); clear(made); add(made, [lab(TX.l_made), beads(a, TX.l_made)]);
      if (a.join() !== goal.join()) { msg.textContent = TX.l_no; return; } if (mine.length > unit.length || times < n) { msg.textContent = TX.l_long; return; } msg.textContent = f(TX.l_ok, goal.length); score(true);
    }, "bk-main")]), made]);
  }

  /* ---------- Draw with code ---------- */
  function parse(t) { /* words, numbers and brackets; returns a list of [order, number or list] */
    var T = t.toLowerCase().replace(/([\[\]])/g, " $1 ").replace(/#[^\n]*/g, " ").split(/[\s,()]+/).filter(Boolean), i = 0, SH = { fd: "forward", bk: "back", rt: "right", lt: "left" };
    function list(deep) {
      var o = [];
      while (i < T.length) {
        var c = SH[T[i]] || T[i++]; if (SH[T[i]] === c) i++;
        if (c === "]") { if (!deep) throw TX.d_br; return o; }
        if (c === "up" || c === "down") { o.push([c]); continue; }
        if (["forward", "back", "right", "left", "repeat"].indexOf(c) < 0) throw f(TX.d_word, c);
        var n = parseFloat(T[i]); if (isNaN(n)) throw f(TX.d_num, c); i++;
        if (c === "repeat") { if (T[i] !== "[") throw TX.d_br; i++; o.push([c, n, list(true)]); } else o.push([c, n]);
      }
      if (deep) throw TX.d_br; return o;
    }
    return list(false);
  }
  function trace(P) { /* runs the program; returns the lines it draws */
    var x = 0, y = 0, d = 0, pen = true, L = [], n = 0;
    (function go(p) { p.forEach(function (o) { if (++n > 4000) throw TX.d_long; var c = o[0], v = o[1]; if (c === "repeat") { for (var i = 0; i < v; i++) { if (++n > 4000) throw TX.d_long; go(o[2]); } } else if (c === "up" || c === "down") pen = c === "down"; else if (c === "right" || c === "left") d += c === "right" ? v : -v; else { var a = d * Math.PI / 180, m = c === "back" ? -v : v, X = x + m * Math.sin(a), Y = y - m * Math.cos(a); if (pen) L.push([x, y, X, Y]); x = X; y = Y; } }); })(P);
    return L;
  }
  function pts(L, turn) { /* evenly spaced points on the lines, moved and scaled to one common box */
    var P = [], c = Math.cos(turn), z = Math.sin(turn), tot = L.reduce(function (t, l) { return t + Math.hypot(l[2] - l[0], l[3] - l[1]); }, 0), gap = Math.max(tot / 260, 0.01);
    L.forEach(function (l) { var len = Math.hypot(l[2] - l[0], l[3] - l[1]), n = Math.max(1, Math.round(len / gap)); for (var i = 0; i <= n; i++) { var x = l[0] + (l[2] - l[0]) * i / n, y = l[1] + (l[3] - l[1]) * i / n; P.push([x * c - y * z, x * z + y * c]); } });
    var X = P.map(function (p) { return p[0]; }), Y = P.map(function (p) { return p[1]; }), a = Math.min.apply(0, X), b = Math.min.apply(0, Y), S = Math.max(Math.max.apply(0, X) - a, Math.max.apply(0, Y) - b) || 1;
    return P.map(function (p) { return [(p[0] - a) / S * 100, (p[1] - b) / S * 100]; });
  }
  function near(P, Q) { return P.every(function (p) { return Q.some(function (o) { return Math.abs(o[0] - p[0]) < 3.2 && Math.abs(o[1] - p[1]) < 3.2; }); }); }
  function alike(A, C) { /* same picture, whatever its size and whichever way it is turned or mirrored */
    if (!A.length) return false; var Q = pts(C, 0), M = pts(C.map(function (l) { return [-l[0], l[1], -l[2], l[3]]; }), 0);
    for (var k = 0; k < 24; k++) { var P = pts(A, k * Math.PI / 12); if (near(P, Q) && near(Q, P) || near(P, M) && near(M, P)) return true; } return false;
  }
  function canvas(L, label, cls) {
    var X = [], Y = []; L.forEach(function (l) { X.push(l[0], l[2]); Y.push(l[1], l[3]); }); if (!L.length) { X = [0, 1]; Y = [0, 1]; }
    var a = Math.min.apply(0, X), b = Math.min.apply(0, Y), W = Math.max.apply(0, X) - a, H = Math.max.apply(0, Y) - b, S = Math.max(W, H, 10), g = S * 0.08;
    return s("svg", { viewBox: [a - (S - W) / 2 - g, b - (S - H) / 2 - g, S + 2 * g, S + 2 * g].join(" "), "class": "kc-draw " + (cls || ""), role: "img", "aria-label": label }, [s("path", { d: L.map(function (l) { return "M" + l.map(function (v) { return v.toFixed(2); }).join(" "); }).join("").replace(/M(\S+ \S+) (\S+ \S+)/g, "M$1L$2"), fill: "none", stroke: cls ? "#A7430A" : "#1971C2", "stroke-width": S * 0.018, "stroke-linecap": "round" })]);
  }
  /* [first age, last age, program, hint] */
  var SHAPES = [[7, 12, "repeat 4 [forward 60 right 90]", 0], [7, 12, "repeat 3 [forward 60 right 120]", 0], [8, 13, "repeat 6 [forward 60 right 60]", 0], [8, 13, "repeat 5 [forward 60 right 72]", 0], [8, 14, "repeat 8 [forward 40 right 45]", 0], [9, 19, "repeat 5 [forward 80 right 144]", 1],
    [10, 15, "repeat 4 [forward 20 right 90 forward 20 left 90]", 2], [10, 15, "repeat 4 [forward 50 back 50 right 90]", 2], [12, 19, "repeat 6 [repeat 4 [forward 50 right 90] right 60]", 2], [12, 19, "repeat 6 [forward 50 back 20 right 45 forward 20 back 20 left 90 forward 20 back 20 right 45 back 30 right 60]", 2], [13, 19, "repeat 4 [forward 60 right 90] repeat 3 [forward 60 right 120]", 2], [13, 19, "repeat 8 [repeat 3 [forward 50 right 120] right 45]", 2], [14, 19, "repeat 12 [forward 60 right 150]", 2]];
  function draw(box, age, msg, next, score) {
    var g = pickOf(SHAPES.filter(function (x) { return age >= x[0] && age <= x[1]; })), goal = trace(parse(g[2])), out = h("div", { "class": "kc-out" }), get;
    function show(t) { clear(out); try { var L = trace(parse(t)); out.appendChild(canvas(L, TX.d_mine)); if (alike(L, goal)) { msg.textContent = TX.d_ok; score(true); } else msg.textContent = TX.d_no; } catch (e) { if (typeof e !== "string") throw e; msg.textContent = e; } }
    add(box, [q(TX.d_q), h("div", { "class": "kc-two" }, [canvas(goal, TX.d_goal, "kc-goal"), out])]);
    if (age <= 9) {
      var v = [2, 40, 30], sel = function (label, opts, i) { return select(label, opts, v[i], function (x) { v[i] = +x; }); };
      add(box, [h("div", { "class": "kc-loop" }, [sel(TX.d_rep, [2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (x) { return [x, x + " " + TX.d_times]; }), 0), sel(TX.d_fwd, [20, 40, 60].map(function (x) { return [x, x]; }), 1), sel(TX.d_turn, [30, 45, 60, 72, 90, 120, 144].map(function (x) { return [x, f(TX.d_deg, x)]; }), 2)])]);
      get = function () { return "repeat " + v[0] + " [forward " + v[1] + " right " + v[2] + "]"; };
    } else {
      var ta = h("textarea", { "class": "kc-ta", rows: 5, spellcheck: "false", autocapitalize: "none", autocomplete: "off", "aria-label": TX.d_lab }); ta.value = "forward 50\nright 90\n"; add(box, [ta, h("p", { "class": "bk-src" }, TX.d_help)]);
      get = function () { return ta.value; };
    }
    add(box, [row([btn(TX.d_run, function () { show(get()); }, "bk-main"), btn(TX.d_hint, function () { msg.textContent = TX.d_hints[g[3]]; })]), age > 9 ? h("p", { "class": "bk-src" }, TX.d_free) : null]);
  }

  /* ---------- Number lamps ---------- */
  function lamps(box, age, msg, next, score) {
    var n = age <= 8 ? 4 : age <= 10 ? 5 : 6, goal = r(age <= 8 ? 3 : 1 << n - 2, (1 << n) - 2), on = range(n).map(function () { return 0; }), sum = h("p", { "class": "kc-lab" }, f(TX.n_sum, 0)), over = false;
    function tot() { return on.reduce(function (t, v, i) { return t + (v ? 1 << n - 1 - i : 0); }, 0); }
    var L = h("div", { "class": "kc-lamps" }, on.map(function (x, i) { var v = 1 << n - 1 - i, b = h("button", { type: "button", "aria-pressed": "false", "aria-label": f(TX.n_lamp, v), on: { click: function () { if (over) return; on[i] = on[i] ? 0 : 1; b.setAttribute("aria-pressed", on[i] ? "true" : "false"); b.lastChild.textContent = on[i]; sum.textContent = f(TX.n_sum, tot()); } } }, [h("strong", {}, v), h("span", {}, "0")]); return b; }));
    add(box, [q(f(TX.n_q, goal)), L, age <= 9 ? sum : null, row([btn(TX.check, function () { if (over) return; var t = tot(); if (t === goal) { over = true; msg.textContent = f(TX.n_ok, goal, on.join("").replace(/^0+/, "")); score(true); } else { msg.textContent = f(TX.n_no, t); score(false); } }, "bk-main")])]);
  }

  /* ---------- Sort the bars ---------- */
  function swap(box, age, msg, next, score) {
    var n = age <= 7 ? 4 : age <= 10 ? 5 : 7, a, best, used = 0, pick = -1, over = false, cnt = h("p", { "class": "kc-lab" }, f(TX.w_n, 0)), el = h("div", { "class": "kc-bars" });
    function need(p) { var seen = {}, c = 0, i, j; for (i = 0; i < n; i++) if (!seen[i]) { c++; j = i; while (!seen[j]) { seen[j] = 1; j = p[j]; } } return n - c; }
    do { a = shuffle(range(n)); best = need(a); } while (best < Math.max(1, n - 3) || age <= 7 && best > 2);
    function show(focus) {
      clear(el); a.forEach(function (v, i) { var b = h("button", { type: "button", "aria-pressed": i === pick ? "true" : "false", "aria-label": f(TX.w_bar, i + 1, v + 1), on: { click: function () {
        if (over) return; if (pick < 0) { pick = i; show(i); return; } if (pick === i) { pick = -1; show(i); return; }
        var t = a[i]; a[i] = a[pick]; a[pick] = t; pick = -1; used++; cnt.textContent = f(TX.w_n, used); if (a.every(function (x, k) { return x === k; })) { over = true; msg.textContent = used === best ? f(TX.w_ok, used) : f(TX.w_many, used, best); score(used === best); } show(i);
      } } }, h("span", { style: "height:" + (18 + v * (n > 5 ? 17 : 25)) + "px" })); el.appendChild(b); }); if (focus !== undefined) el.children[focus].focus();
    }
    show(); add(box, [q(TX.w_q), el, cnt]);
  }

  /* ---------- Secret letters ---------- */
  var ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", W1 = ["CAT", "SUN", "BOOK", "FISH", "MILK", "STAR", "TREE", "BIRD", "RAIN", "MOON"], W2 = ["PUZZLE", "ROBOT", "PLANET", "SCHOOL", "GARDEN", "ROCKET", "MONKEY", "WINTER", "RIVER", "SCIENCE"];
  function shift(t, k) { return t.replace(/[A-Z]/g, function (c) { return ABC[(ABC.indexOf(c) + k + 26) % 26]; }); }
  function secret(box, age, msg, next, score) {
    var hard = age >= 12, w = pickOf(age <= 9 ? W1 : W2), k = hard ? r(3, 23) : r(1, age <= 9 ? 3 : 5), t = shift(w, k), over = false, tried = h("span", { "class": "kc-word" }, t);
    var inp = h("input", { type: "text", autocomplete: "off", autocapitalize: "characters", maxlength: 12, "class": "kc-in", "aria-label": TX.e_in });
    function go() { if (over) return; var v = inp.value.toUpperCase().replace(/[^A-Z]/g, ""); if (!v) { msg.textContent = TX.e_none; return; } over = true; inp.disabled = true; msg.textContent = v === w ? f(TX.e_ok, w) : f(TX.e_no, w, k); score(v === w); }
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
    add(box, [q(hard ? TX.e_q2 : f(TX.e_q, k)), h("p", { "class": "kc-word" }, t), hard ? h("div", { "class": "kc-loop" }, [select(TX.e_try, range(26).map(function (x) { return [x, x]; }), 0, function (v) { tried.textContent = shift(t, -v); }), " ", tried]) : h("p", { "class": "kc-abc" }, ABC.split("").join(" ")), row([inp, btn(TX.check, go, "bk-main")])]);
  }

  /* ---------- Logic lamps ---------- */
  function gates(box, age, msg, next, score) {
    var G2 = [["A and B", function (a, b) { return a && b; }], ["A or B", function (a, b) { return a || b; }], ["A and not B", function (a, b) { return a && !b; }], ["not A", function (a) { return !a; }], ["not (A or B)", function (a, b) { return !(a || b); }], ["A != B", function (a, b) { return a !== b; }], ["not A or B", function (a, b) { return !a || b; }]],
      G3 = [["(A and B) or C", function (a, b, c) { return a && b || c; }], ["A and (B or C)", function (a, b, c) { return a && (b || c); }], ["A and not (B or C)", function (a, b, c) { return a && !(b || c); }], ["(A or B) and not C", function (a, b, c) { return (a || b) && !c; }], ["(A and B) or (B and C) or (A and C)", function (a, b, c) { return a && b || b && c || a && c; }], ["(A != B) != C", function (a, b, c) { return (a !== b) !== c; }], ["not (A and B and C)", function (a, b, c) { return !(a && b && c); }]];
    var three = age >= 12, g = pickOf(three ? G3 : G2), N = three ? 3 : 2, on = [false, false, false].slice(0, N), yes = [], i, v;
    for (i = 0; i < 1 << N; i++) { v = on.map(function (x, j) { return !!(i >> N - 1 - j & 1); }); if (g[1].apply(0, v)) yes.push(v.map(function (x, j) { return "ABC"[j] + " " + (x ? TX.g_on : TX.g_off); }).join(", ")); }
    var bulb = s("svg", { viewBox: "0 0 60 80", "class": "kc-bulb", role: "img" }, [s("circle", { cx: 30, cy: 30, r: 25, stroke: "#2B211C", "stroke-width": 2 }), s("rect", { x: 20, y: 55, width: 20, height: 18, rx: 3, fill: "#6B4A38" })]), sw = row([]);
    function show() { var l = g[1].apply(0, on); bulb.firstChild.setAttribute("fill", l ? "#FFD43B" : "#E9E4DE"); bulb.setAttribute("aria-label", l ? TX.g_lon : TX.g_loff); [].forEach.call(sw.children, function (b, j) { b.textContent = f(TX.g_sw, "ABC"[j], on[j] ? TX.g_on : TX.g_off); b.setAttribute("aria-pressed", on[j] ? "true" : "false"); }); }
    on.forEach(function (x, j) { sw.appendChild(btn("", function () { on[j] = !on[j]; show(); }, "bk-pill")); }); show();
    add(box, [q(f(TX.g_q, 1 << N)), h("pre", { "class": "kp-code", tabindex: "0" }, "lamp = " + g[0]), h("div", { "class": "kc-two" }, [bulb, sw])]); K.answerBox(box, yes.length, false, msg, f(TX.g_why, yes.join("; ") || TX.g_none), score);
  }

  /* ---------- Fix the code ---------- */
  /* [first age, wrong line, correct line, lines]; the purpose and the reason are in TX.x, in the same order */
  var BUGS = [[12, 0, "for i in range(1, 6):", ["for i in range(1, 5):", "    print(i)"]], [12, 1, "mean = (a + b + c) / 3", ["a, b, c = 60, 70, 80", "mean = a + b + c / 3", "print(mean)"]], [12, 2, "total = 0", ["nums = [3, 5, 8]", "for n in nums:", "    total = 0", "    total = total + n", "print(total)"]], [12, 1, "    if n % 2 == 0:", ["def is_even(n):", "    if n % 2 == 1:", "        return True", "    return False"]], [12, 1, "big = nums[0]", ["nums = [-4, -9, -2]", "big = 0", "for n in nums:", "    if n > big:", "        big = n", "print(big)"]], [12, 1, "last = nums[len(nums) - 1]", ["nums = [4, 8, 15]", "last = nums[len(nums)]", "print(last)"]], [12, 3, "    n = n - 1", ["n = 5", "while n > 0:", "    print(n)", "    n = n + 1"]],
    [14, 2, "        return 1", ["def fact(n):", "    if n == 0:", "        return 0", "    return n * fact(n - 1)", "print(fact(5))"]], [15, 2, "    while lo <= hi:", ["def find(a, x):", "    lo, hi = 0, len(a) - 1", "    while lo < hi:", "        mid = (lo + hi) // 2", "        if a[mid] == x:", "            return mid", "        if a[mid] < x:", "            lo = mid + 1", "        else:", "            hi = mid - 1", "    return -1"]], [15, 1, "    if user in (\"admin\", \"root\"):", ["def allowed(user):", "    if user == \"admin\" or \"root\":", "        return True", "    return False"]], [16, 0, "def put(x, box=None):  # then: box = box or []", ["def put(x, box=[]):", "    box.append(x)", "    return box"]], [16, 1, "score = model.score(test_x, test_y)", ["model.fit(train_x, train_y)", "score = model.score(train_x, train_y)", "print(\"On new data:\", score)"]], [16, 1, "sql = \"SELECT * FROM users WHERE name = ?\"", ["name = input()", "sql = \"SELECT * FROM users WHERE name = '\" + name + \"'\"", "rows = db.execute(sql)"]]];
  function fix(box, age, msg, next, score, state) {
    var idx = range(BUGS.length).filter(function (i) { return age >= BUGS[i][0] && !(age >= 16 && i < 4); }), i, g, over = false, list = h("div", { "class": "kc-lines" });
    do { i = pickOf(idx); } while (i === state.bug); state.bug = i; g = BUGS[i];
    g[3].forEach(function (l, k) { list.appendChild(h("button", { type: "button", on: { click: function () { if (over) return; over = true; var ok = k === g[1]; if (!ok) this.className = "no"; list.children[g[1]].className = "ok"; msg.textContent = (ok ? TX.right : TX.x_no) + TX.x[i][1]; list.parentNode.insertBefore(h("p", { "class": "kc-fixed" }, f(TX.x_fix, g[2].trim())), list.nextSibling); score(ok); } } }, l)); });
    add(box, [q(f(TX.x_q, TX.x[i][0])), list]);
  }

  /* ---------- Teach a machine: a straight line between two groups ---------- */
  function train(box, age, msg, next, score) {
    var th = Math.random() * Math.PI, off = r(-15, 15), P = [], ang = 0, pos = 0, won = false, busy = false, svg, line, tone, err = h("p", { "class": "kc-lab" });
    function side(p, a, o) { return p[0] * Math.cos(a) + p[1] * Math.sin(a) - o; }
    do { th = Math.random() * Math.PI; } while (Math.abs(Math.cos(th)) > 0.93); /* never solved at the start */
    while (P.length < 18) { var x = r(-90, 90), y = r(-90, 90), d = side([x, y], th, off); if (Math.abs(d) > 13 && P.every(function (p) { return Math.hypot(p[0] - x, p[1] - y) > 15; })) P.push([x, y, d > 0 ? 1 : -1]); if (P.length === 18 && Math.abs(P.reduce(function (t, p) { return t + p[2]; }, 0)) > 6) P = []; }
    function wrong(a, o) { var n = P.filter(function (p) { return side(p, a, o) * p[2] <= 0; }).length; return n; }
    svg = s("svg", { viewBox: "-100 -100 200 200", "class": "kc-draw kc-plot", role: "img", "aria-label": TX.m_pic });
    P.forEach(function (p) { svg.appendChild(p[2] > 0 ? s("circle", { cx: p[0], cy: p[1], r: 6, fill: "#1971C2" }) : s("rect", { x: p[0] - 5.5, y: p[1] - 5.5, width: 11, height: 11, fill: "#E8590C" })); });
    line = s("path", { stroke: "#2B211C", "stroke-width": 2.5 }); svg.appendChild(line);
    function put(a, o) { var c = Math.cos(a), z = Math.sin(a); line.setAttribute("d", "M" + (c * o - z * 300) + " " + (z * o + c * 300) + "L" + (c * o + z * 300) + " " + (z * o - c * 300)); }
    function show() { var a = ang * Math.PI / 180, n = Math.min(wrong(a, pos), 18 - wrong(a, pos)); put(a, pos); err.textContent = f(TX.m_err, n); if (!n && !won && !busy) { won = true; msg.textContent = TX.m_ok; score(true); } }
    function slide(label, lo, hi, set) { var i = h("input", { type: "range", min: lo, max: hi, value: 0, step: 1 }); i.addEventListener("input", function () { if (busy) return; set(+i.value); show(); }); return h("label", { "class": "kc-slide" }, [label, i]); }
    function auto() {
      if (busy) return; busy = true; won = true; var W = [1, 0, 0], n = 0, rounds = 0, fixes = 0, X = P.map(function (p) { return [p[0] / 50, p[1] / 50, 1, p[2]]; });
      (function tick() {
        if (!document.body.contains(svg)) return; var bad = X.filter(function (p) { return (W[0] * p[0] + W[1] * p[1] + W[2]) * p[3] <= 0; }), m = Math.hypot(W[0], W[1]) || 1; put(Math.atan2(W[1], W[0]), -W[2] * 50 / m); err.textContent = f(TX.m_step, rounds, bad.length);
        if (!bad.length || ++n > 400) { busy = false; msg.textContent = f(TX.m_done, fixes); return; }
        var p = pickOf(bad); W = [W[0] + 0.3 * p[3] * p[0], W[1] + 0.3 * p[3] * p[1], W[2] + 0.3 * p[3]]; fixes++; rounds++; setTimeout(tick, n < 25 ? 220 : 40);
      })();
    }
    add(box, [q(TX.m_q), svg, slide(TX.m_turn, -90, 90, function (v) { ang = v; }), slide(TX.m_move, -90, 90, function (v) { pos = v; }), err, row([btn(TX.m_auto, auto)])]); show();
  }

  window.KPCode.test = { parse: parse, trace: trace, alike: alike, SHAPES: SHAPES, BUGS: BUGS, LINES: LINES, TX: TX };
  /* [name, label, game, first age, last age, idea]; robot and code come from js/kids-lab.js */
  return { idea: { robot: TX.i_robot, code: TX.i_code }, games: [["order", TX.order, order, 3, 19, TX.i_order], ["rule", TX.rule, rule, 3, 11, TX.i_rule], ["bug", TX.bug, bug, 5, 11, TX.i_bug], ["loop", TX.loop, loop, 5, 12, TX.i_loop], ["swap", TX.swap, swap, 6, 14, TX.i_swap], ["draw", TX.draw, draw, 7, 19, TX.i_draw], ["lamps", TX.lamps, lamps, 8, 14, TX.i_lamps], ["secret", TX.secret, secret, 8, 16, TX.i_secret], ["gates", TX.gates, gates, 10, 19, TX.i_gates], ["fix", TX.fix, fix, 12, 19, TX.i_fix], ["train", TX.train, train, 13, 19, TX.i_train]] };
};
