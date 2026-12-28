/* Year-by-year learning plan: child picker, daily questions with spaced revision, and fresh practice.
   Needs js/bright-kids.js (window.BK). Everything is kept in this browser only. */
(function () {
  "use strict";
  var B = window.BK; if (!B) return;
  var h = B.h, s = B.s, add = B.add, clear = B.clear, btn = B.btn, rnd = B.rnd, shuffle = B.shuffle, row = B.row, select = B.select, status = B.status;
  var KIDS = "kp-kids-v1", GAP = [0, 1, 3, 7, 21, 60], MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
  function kids() { var k = B.load(KIDS, null); return k && k.list ? k : { list: [], cur: null }; }
  function current(k) { return k.list.filter(function (c) { return c.id === k.cur; })[0] || null; }
  function months(c) { var d = new Date(); return (d.getFullYear() - c.y) * 12 + d.getMonth() - c.m; }
  function ageOf(c) { return Math.max(0, Math.min(19, Math.floor(months(c) / 12))); }
  function pageAge(a) { return a < 3 ? 0 : a; }
  function slug(a) { return a < 3 ? "kids-learning-plan-0-3-years.html" : "kids-learning-plan-age-" + a + ".html"; }
  function word(a) { return a < 3 ? "0 to 3 years" : "age " + a; }
  function cardKey(c) { return "kp-cards-v1-" + (c ? c.id : "guest"); }

  function form(done, cancel) {
    var yNow = new Date().getFullYear(), name = h("input", { type: "text", maxlength: 24, autocomplete: "off" }), years = [], i;
    var mo = h("select", {}, MON.map(function (m, i) { return h("option", { value: i }, m); }));
    for (i = yNow; i > yNow - 21; i--) years.push(h("option", { value: i }, i));
    var yr = h("select", {}, years); yr.value = yNow - 6; var err = h("p", { "class": "bk-src", role: "alert" });
    return h("div", { "class": "kp-form" }, [h("label", {}, ["Nickname", name]), h("label", {}, ["Born in", mo]), h("label", {}, ["Year", yr]),
      btn("Save", function () {
        var c = { id: "k" + Date.now().toString(36), name: name.value.trim() || "My child", y: +yr.value, m: +mo.value, mon: {} };
        if (months(c) < 0) { err.textContent = "That month is in the future."; return; }
        var k = kids(); k.list.push(c); k.cur = c.id; B.save(KIDS, k); done(c);
      }, "bk-main"), cancel ? btn("Cancel", cancel) : null, h("p", { "class": "bk-src", style: "flex-basis:100%;margin:0" }, "Kept only on this device. A nickname is enough."), err]);
  }
  function kidBar(onPick, render) {
    var k = kids(), bar = h("div", { "class": "kp-kids" });
    k.list.forEach(function (c) {
      var b = btn(c.name + ", " + (ageOf(c) < 3 ? months(c) + " months" : ageOf(c)), function () { var x = kids(); x.cur = c.id; B.save(KIDS, x); onPick(c); }, "bk-pill");
      b.setAttribute("aria-pressed", c.id === k.cur ? "true" : "false"); bar.appendChild(b);
    });
    var slot = h("div", {});
    bar.appendChild(btn(k.list.length ? "Add a child" : "Add my child", function () { clear(slot).appendChild(form(function (c) { onPick(c); }, function () { clear(slot); })); }));
    if (k.list.length) bar.appendChild(btn("Remove", function () {
      var c = current(kids()); if (!c) return;
      clear(slot).appendChild(h("div", { "class": "kp-form" }, [h("p", { style: "margin:0;flex-basis:100%" }, "Remove " + c.name + " and all progress from this device?"),
        btn("Yes, remove", function () { var x = kids(); x.list = x.list.filter(function (q) { return q.id !== c.id; }); x.cur = x.list.length ? x.list[0].id : null; B.save(KIDS, x); try { [cardKey(c), cardKey(c) + "-day", weekKey(c)].forEach(function (n) { localStorage.removeItem(n); }); } catch (e) { /* ignore */ } render(); }, "bk-main"), btn("Keep", function () { clear(slot); })]));
    }));
    return h("div", {}, [bar, slot]);
  }

  /* ---------- Main page ---------- */
  function hub(root) {
    function render() {
      clear(root); var c = current(kids());
      add(root, [h("h2", { style: "margin-top:0" }, "Start with your child"), h("p", {}, "Add a nickname and birth month. The plan opens at the right year, and remembers what to revise."), kidBar(render, render)]);
      if (c) root.appendChild(h("p", { style: "margin:0" }, [h("a", { "class": "cr-btn cr-btn-primary", href: slug(ageOf(c)) + "#today" }, "Open " + c.name + "'s plan: " + word(ageOf(c)))]));
    }
    render();
  }

  /* ---------- "This week" on a year page: 52 weeks inside the 12 months ---------- */
  /* Wording of the week view and the printed sheet. The Gujarati and Hindi editions replace this block. Pairs: [week, card for 0 to 3 years]. */
  /* TX-START */
  var TX = {
    h: ["This week with {0}", "Now with {0}"], kid: "your child", n: ["Week {0} of 52", "Card {0} of 52"], wk: ["Week {0}", "Card {0}"], here: ["Make this our week", "Make this our card"], how: ["Five minutes of questions a day, and the other parts on any day you like. Nothing else on this page is needed.", "Stay on each card for about three weeks. Little ones love doing the same thing again."],
    prev: ["Week before", "Card before"], next: ["Week after", "Card after"], fits: ["Week {0} fits {1}'s age today.", "Card {0} fits {1}'s age today."], one: ["Begin at week 1 instead", "Begin at card 1 instead"],
    act: "Do together: {0}", ask: "Ask: a few minutes a day", play: "Play a coding game: {0}", open: "Open the game", chk: "Short check: what stayed?", chkp: "Up to ten questions from the last three months. It is not an exam. It only shows what to come back to.", chkp0: "A few questions from the last cards. It only shows what to come back to.", chks: "Start the check", chki: "Question {0} of {1}",
    good: "{0} of {1}. Nearly everything stayed. Go on.", mid: "{0} of {1}. Good. Come back to the parts below, a few minutes each.", low: "{0} of {1}. Do the parts below again before you go on. There is no hurry.", back: "Come back to:", again: "The missed questions will also return in the daily questions, from tomorrow.", last: "Last check: {0} of {1}.",
    tick: "Done", fin: ["We finished this week", "We finished this card"], done: ["{0} of 52 weeks finished", "{0} of 52 cards finished"], end: "You have finished the whole year together. That is something to celebrate.", go: "Open the next year", missed: ["Missed a week or two? Just go on from here. Nothing piles up.", "Missed some time? Just go on from here. Nothing piles up."],
    print: ["Print this week's sheet", "Print this card"], more: "More for this week, and settings", jump: ["Go to another week", "Go to another card"], fresh: "Fresh questions that never run out", puz: "One more puzzle from the Corner", all: ["See all 52 weeks", "See all 52 cards"],
    p_name: "Name", p_date: "Date", p_do: "Do together", p_ask: "Think and tell", p_num: "Number work", p_next: "What comes next?", p_robot: "Bring the robot to the star. Write one arrow in each box.", p_robot2: "Bring the robot to the star. Write F for forward, L for turn left and R for turn right.", p_code: "What does this program show at the end?", p_ans: "Answers for the parent", p_draw: "Draw or write here", p_feel: "How was it? Colour one:", p_feels: ["Easy", "Just right", "Hard"], p_note: "What did we notice?", p_chk: "Short check: tick what stayed"
  };
  /* TX-END */
  function f(t) { var a = arguments; return t.replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); }
  function weekKey(c) { return "kp-weeks-v1-" + (c ? c.id : "guest"); }
  function todayBox(root) {
    var age = +root.getAttribute("data-age"), z = age === 0 ? 1 : 0;
    var weeks = [].map.call(document.querySelectorAll(".kp-week"), function (u) {
      return { w: +u.getAttribute("data-w"), mon: +u.getAttribute("data-m"), t: u.getAttribute("data-t"), check: u.hasAttribute("data-check"), rows: [].map.call(u.querySelectorAll(".kp-row"), function (r) { return [r.querySelector("dt").textContent, r.querySelector("dd").textContent]; }) };
    });
    var cards = [].map.call(document.querySelectorAll(".kp-card[data-c]"), function (d) { return { id: age + ":" + d.getAttribute("data-c"), mon: +d.getAttribute("data-c").split("-")[0], w: +d.parentNode.getAttribute("data-w"), q: d.querySelector("summary").textContent, a: d.querySelector("p").textContent }; });
    var extra = false, session = null;
    function first(mon) { return weeks.filter(function (x) { return x.mon === mon; })[0].w; }
    function state(c) { var all = B.load(weekKey(c), {}), o = all[age] || {}; return { w: o.w || 0, t: o.t || {}, d: o.d || {}, q: o.q || {} }; }
    function keep(c, o) { var all = B.load(weekKey(c), {}); all[age] = o; B.save(weekKey(c), all); }
    function weekFor(c) { /* a saved week; else the month chosen in the first edition; else the child's age */
      var o = state(c); if (o.w) return o.w;
      if (!c) return first(B.load("kp-guest-mon-" + age, 1));
      if (c.mon && c.mon[age]) return first(c.mon[age]);
      var m = months(c); if (age === 0) return first(Math.max(1, Math.min(12, Math.floor(m / 3) + 1))) + Math.min(3, m % 3);
      return ageOf(c) === age ? first(m % 12 + 1) : 1;
    }
    function setWeek(c, w) { var o = state(c); o.w = Math.max(1, Math.min(52, w)); keep(c, o); session = null; extra = false; }
    function build(c, wk) {
      var st = B.load(cardKey(c), {}), t = today(), byDue = function (p, q) { return st[p.id].d - st[q.id].d; };
      var due = cards.filter(function (x) { return st[x.id] && st[x.id].d <= t; }).sort(byDue);
      var fresh = cards.filter(function (x) { return !st[x.id] && (extra ? x.mon <= wk.mon : x.w <= wk.w); }).sort(function (p, q) { return (q.w === wk.w) - (p.w === wk.w) || q.mon - p.mon || (p.id < q.id ? -1 : 1); });
      var doneToday = B.load(cardKey(c) + "-day", {}), left = extra ? 5 : Math.max(0, 5 - (doneToday.d === t ? doneToday.n : 0));
      var old = due.slice(0, fresh.length ? Math.min(3, left) : left), nw = fresh.slice(0, left - old.length);
      if (old.length + nw.length < left) old = due.slice(0, left - nw.length);
      if (extra && !old.length && !nw.length) old = cards.filter(function (x) { return st[x.id]; }).sort(byDue).slice(0, 5);
      return old.map(function (x) { return [x, "Revision"]; }).concat(nw.map(function (x) { return [x, "New"]; }));
    }
    function mark(c, x, ok) {
      var key = cardKey(c), st = B.load(key, {}), o = st[x.id] || { b: 0 }, t = today(); var nb = ok ? Math.min(5, o.b + 1) : 1;
      st[x.id] = { b: nb, d: t + (ok ? GAP[nb] : 1) }; B.save(key, st);
      var dd = B.load(key + "-day", {}); B.save(key + "-day", { d: t, n: (dd.d === t ? dd.n : 0) + 1 });
    }
    function step(c, wk, key, title, kids) { /* one part of the week, with a box to tick */
      var id = wk.w + "-" + key, on = !!state(c).t[id], box = h("input", { type: "checkbox" }), li = h("li", { "class": on ? "is-done" : "" }, [h("div", { "class": "kp-dohead" }, [h("strong", {}, title), h("label", { "class": "kp-tick" }, [box, " " + TX.tick])]), h("div", {}, kids)]);
      box.checked = on; box.addEventListener("change", function () { var o = state(c); if (!o.w) o.w = wk.w; if (box.checked) o.t[id] = 1; else delete o.t[id]; keep(c, o); li.className = box.checked ? "is-done" : ""; });
      return li;
    }
    function render(top) {
      var k = kids(), c = current(k), w = weekFor(c), wk = weeks[w - 1], o = state(c), st = B.load(cardKey(c), {}), nm = c ? c.name : TX.kid; clear(root);
      add(root, [h("h2", { style: "margin-top:0", tabindex: "-1" }, f(TX.h[z], nm)), kidBar(function () { session = null; extra = false; render(); }, render)]);
      if (c && pageAge(ageOf(c)) !== age) root.appendChild(h("p", {}, [c.name + " is " + (ageOf(c) < 3 ? "under 3" : ageOf(c)) + ". This is the page for " + word(age) + ". ", h("a", { href: slug(ageOf(c)) + "#today" }, "Open the page for " + word(ageOf(c))), " or stay here if this level fits."]));
      function arrow(t, label, d) { var b = btn(t, function () { setWeek(c, w + d); render(true); }, "bk-num"); b.setAttribute("aria-label", label); b.disabled = w + d < 1 || w + d > 52; return b; }
      add(root, h("div", { "class": "kp-wk" }, [arrow("‹", TX.prev[z], -1), h("p", {}, [h("b", {}, f(TX.n[z], w)), h("span", {}, wk.t)]), arrow("›", TX.next[z], 1)]));
      var nd = Object.keys(o.d).length, bar = h("div", { "class": "kp-52", role: "img", "aria-label": f(TX.done[z], nd) }); weeks.forEach(function (x) { bar.appendChild(h("i", { "class": (o.d[x.w] ? "d" : "") + (x.w === w ? " c" : "") })); }); root.appendChild(bar);
      if (c && !o.w && w > 1 && !(c.mon && c.mon[age])) root.appendChild(h("p", { "class": "bk-src", style: "margin:0 0 8px" }, [f(TX.fits[z], w, c.name) + " ", h("button", { type: "button", "class": "kp-link", on: { click: function () { setWeek(c, 1); render(true); } } }, TX.one[z])]));
      root.appendChild(h("p", { "class": "bk-src", style: "margin:0 0 10px" }, TX.how[z]));
      if (!session) session = build(c, wk);
      var list = h("ol", { "class": "kp-do" }), box = h("div", { "class": "kp-ask", "aria-live": "polite" });
      wk.rows.forEach(function (r, i) { list.appendChild(step(c, wk, i, f(TX.act, r[0]), h("p", {}, r[1]))); });
      if (wk.check) { var cb = h("div", { "class": "kp-ask" }); list.appendChild(step(c, wk, "c", TX.chk, cb)); quarter(cb, c, wk); }
      list.appendChild(step(c, wk, "q", TX.ask, box)); ask(box, c, wk);
      var pool = CODE.filter(function (t) { return age >= t[3] && age <= t[4]; }), g = pool[(w - 1) % (pool.length || 1)];
      if (g) list.appendChild(step(c, wk, "g", f(TX.play, g[1]), [g[5] ? h("p", {}, g[5]) : null, row([btn(TX.open, function () { var e = document.querySelector("[data-kp-practice][data-set='code']"); if (e && e.kpPick) { e.kpPick(g[0]); B.open("coding"); } })])]));
      root.appendChild(list);
      if (w === 52 && o.d[52]) root.appendChild(h("p", { "class": "kp-a" }, [TX.end + " ", age < 19 ? h("a", { href: slug(age === 0 ? 3 : age + 1) }, TX.go) : null]));
      root.appendChild(row([btn(TX.fin[z], function () { var x = state(c); x.w = w; x.d[w] = 1; keep(c, x); if (w < 52) setWeek(c, w + 1); render(true); }, "bk-main"), btn(TX.print[z], function () { sheet(c, wk); })]));
      root.appendChild(h("p", { "class": "bk-src", style: "margin:10px 0 0" }, f(TX.done[z], nd) + ". " + TX.missed[z])); root.appendChild(tools(c, wk, st));
      if (top) { root.scrollIntoView({ block: "start" }); root.firstChild.focus({ preventScroll: true }); }
    }
    function ask(box, c, wk) {
      clear(box);
      if (!session.length) {
        add(box, [h("p", { "class": "kp-q" }, "Done for today."), h("p", {}, "Missed questions come back tomorrow, and the others in a few days."), row([btn("Ask five more", function () { extra = true; session = build(c, wk); ask(box, c, wk); })])]); return;
      }
      var it = session[0], x = it[0], a = h("p", { "class": "kp-a" }, x.a), foot = h("div", {}); a.hidden = true;
      function judge(ok) { mark(c, x, ok); session.shift(); ask(box, c, wk); }
      var show = btn("Show the answer", function () { a.hidden = false; clear(foot).appendChild(row([btn("Knew it", function () { judge(true); }, "bk-main"), btn("Needed help", function () { judge(false); })])); }, "bk-main");
      add(box, [h("p", { "class": "bk-kind" }, it[1] + " · " + session.length + (session.length === 1 ? " question left" : " questions left")), h("p", { "class": "kp-q" }, x.q), a, foot]); foot.appendChild(row([show]));
    }
    function quarterCards(c, wk) { /* questions of the last 13 weeks, the least known first */
      var st = B.load(cardKey(c), {}); return shuffle(cards.filter(function (x) { return x.w > wk.w - 13 && x.w <= wk.w; })).sort(function (p, q) { return (st[p.id] ? st[p.id].b : 0) - (st[q.id] ? st[q.id].b : 0); }).slice(0, 10);
    }
    function quarter(box, c, wk) {
      var last = state(c).q[wk.w]; clear(box);
      add(box, [h("p", {}, age === 0 ? TX.chkp0 : TX.chkp), last ? h("p", { "class": "bk-src" }, f(TX.last, last[0], last[1])) : null, row([btn(TX.chks, function () {
        var Q = shuffle(quarterCards(c, wk)), i = 0, miss = [];
        (function next() {
          clear(box);
          if (i === Q.length) {
            var ok = Q.length - miss.length, o = state(c); if (!o.w) o.w = wk.w; o.q[wk.w] = [ok, Q.length]; keep(c, o);
            box.appendChild(h("p", { "class": "kp-a" }, f(ok >= Q.length * 0.85 ? TX.good : ok >= Q.length * 0.55 ? TX.mid : TX.low, ok, Q.length)));
            if (miss.length) { var by = {}; miss.forEach(function (x) { (by[x.w] = by[x.w] || []).push(x.q); }); add(box, [h("p", {}, h("strong", {}, TX.back)), h("ul", {}, Object.keys(by).map(function (v) { return h("li", {}, [h("a", { href: "#w" + v }, f(TX.wk[z], v)), ": " + weeks[v - 1].t.replace(/^[^:]*: /, "") + " · " + weeks[v - 1].rows.map(function (r) { return r[0]; }).join(", ")]); })), h("p", { "class": "bk-src" }, TX.again)]); }
            return;
          }
          var x = Q[i], a = h("p", { "class": "kp-a" }, x.a), ft = h("div", {}); a.hidden = true;
          function j(ok) { mark(c, x, ok); if (!ok) miss.push(x); i++; next(); }
          ft.appendChild(row([btn("Show the answer", function () { a.hidden = false; clear(ft).appendChild(row([btn("Knew it", function () { j(true); }, "bk-main"), btn("Needed help", function () { j(false); })])); }, "bk-main")]));
          add(box, [h("p", { "class": "bk-kind" }, f(TX.chki, i + 1, Q.length)), h("p", { "class": "kp-q" }, x.q), a, ft]);
        })();
      }, "bk-main")])]);
    }
    /* one page to print: the week's two activities, its questions, fresh sums, a series and a coding puzzle on paper */
    function sheet(c, wk) {
      var old = document.getElementById("kp-sheet"); if (old) old.remove();
      var ans = [], S = h("div", { id: "kp-sheet" }), qs = wk.check ? quarterCards(c, wk).slice(0, age < 12 ? 6 : 4) : cards.filter(function (x) { return x.w === wk.w; }), i, m, g, KIT = window.KPLab && window.KPLab.kit;
      function part(t, kids) { S.appendChild(h("section", {}, [h("h3", {}, t)].concat(kids))); }
      add(S, [h("header", {}, [h("div", {}, [h("b", {}, f(TX.n[z], wk.w)), h("span", {}, wk.t)]), h("p", {}, [TX.p_name + ": ", h("u", {}, c ? c.name : ""), " " + TX.p_date + ": ", h("u", {}, "")])])]);
      part(TX.p_do, wk.rows.map(function (r) { return h("p", { "class": "ks-box" }, [h("strong", {}, r[0] + ": "), r[1]]); }));
      if (qs.length) part(wk.check ? TX.p_chk : TX.p_ask, qs.map(function (x) { if (!wk.check) ans.push(x.a); return h("div", { "class": wk.check ? "ks-q ks-box" : "ks-q" }, [h("p", {}, x.q), wk.check || age < 6 ? null : h("i", {})]); }));
      if (age >= 3) {
        var pool = MA.filter(function (q) { return age >= q[0] && age <= q[1]; }), L = [], seen = {}, an = []; for (i = 0; L.length < (age <= 5 ? 3 : age < 12 ? 6 : 4) && i < 60; i++) { m = pickOf(pool)[2](); var id = m.q + (m.p || ""); if (seen[id]) continue; seen[id] = 1; an.push(sg(m.a)); L.push(h("li", {}, [m.p ? h("span", { "class": "ks-dots" }, new Array(m.p + 1).join("●")) : null, m.q + (/[?)]$/.test(m.q) || m.p ? " " : " = "), h("u", {}, "")])); }
        part(TX.p_num, [h("ol", {}, L)]); ans.push(an.join(", "));
        if (KIT) {
          if (age < 8 || age < 12 && wk.w % 2) { g = KIT.world(age); var n = g.best.length, boxes = h("div", { "class": "ks-boxes" }), fd = KIT.field(g); fd.put([g.x, g.y, g.d]); for (i = 0; i < n; i++) boxes.appendChild(h("i", {})); part(g.turns ? TX.p_robot2 : TX.p_robot, [h("div", { "class": "ks-robot" }, [fd.sv, boxes])]); ans.push(g.best.split("").map(function (q) { return g.turns ? q : { L: "←", U: "↑", D: "↓", R: "→" }[q]; }).join(" ")); }
          else { g = KIT.prog(age); part(TX.p_code, [h("pre", {}, g[0].join("\n")), h("p", {}, h("u", {}, ""))]); ans.push(sg(g[1])); }
        }
      }
      part(age === 0 ? TX.p_note : TX.p_draw, [h("div", { "class": "ks-draw" })]);
      S.appendChild(h("div", { "class": "ks-foot" }, [age === 0 ? null : h("p", {}, [TX.p_feel + " "].concat(TX.p_feels.map(function (t) { return h("span", {}, "○ " + t + "  "); }))), ans.length ? h("p", { "class": "ks-ans" }, TX.p_ans + ": " + ans.join(" | ")) : null, h("p", { "class": "ks-url" }, "Bright Kids Corner · sadbhaavclinic.com")]));
      document.body.appendChild(S); document.body.classList.add("kp-psheet"); window.print(); document.body.classList.remove("kp-psheet");
    }
    function tools(c, wk, st) {
      var out = h("div", { "class": "kp-xfer" }), d = h("details", { "class": "kp-more" }, [h("summary", {}, TX.more)]);
      d.appendChild(select(TX.jump[z], weeks.map(function (x) { return [x.w, x.w + ". " + x.t]; }), wk.w, function (v) { setWeek(c, +v); render(true); }));
      var np = +root.getAttribute("data-np"), L = [age >= 3 ? h("li", {}, h("a", { href: "#practice" }, TX.fresh)) : null, h("li", {}, h("a", { href: root.getAttribute("data-band") + "#p" + ((wk.w - 1) % np + 1) }, TX.puz)), h("li", {}, h("a", { href: "#months" }, TX.all[z]))];
      d.appendChild(h("ul", { style: "margin:10px 0" }, L));
      var seen = cards.filter(function (x) { return st[x.id]; }).length, firm = cards.filter(function (x) { return st[x.id] && st[x.id].b >= 4; }).length;
      d.appendChild(h("p", { "class": "bk-src" }, seen + " of " + cards.length + " questions asked, " + firm + " remembered for a week or more."));
      if (age > 3) d.appendChild(row([btn("Six-question check", function () { check(out); }), h("span", {}, "Uses questions from the year before.")]));
      d.appendChild(row([btn("Copy progress", function () {
        var k = kids(), data = { k: k, c: {}, w: {} }; k.list.concat([null]).forEach(function (q) { var id = q ? q.id : "guest"; data.c[id] = B.load(cardKey(q), {}); data.w[id] = B.load(weekKey(q), {}); });
        var t = h("textarea", { readonly: "readonly", "aria-label": "Progress code" }); t.value = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
        clear(out); add(out, [h("p", {}, "Copy this code, send it to yourself, and paste it on the other phone. It holds the nicknames and birth months you entered."), t]); t.select();
        if (navigator.clipboard) navigator.clipboard.writeText(t.value).catch(function () { /* the box is still there to copy by hand */ });
      }), btn("Paste progress", function () {
        var t = h("textarea", { "aria-label": "Paste the code here" }), m = h("p", { role: "alert" }); clear(out);
        add(out, [h("p", {}, "Paste the code. It replaces the progress on this device."), t, row([btn("Use this code", function () {
          try {
            var data = JSON.parse(decodeURIComponent(escape(atob(t.value.trim())))); if (!data.k || !Array.isArray(data.k.list) || typeof data.c !== "object") throw 0;
            B.save(KIDS, data.k); Object.keys(data.c).forEach(function (id) { B.save("kp-cards-v1-" + id, data.c[id]); }); Object.keys(data.w || {}).forEach(function (id) { B.save("kp-weeks-v1-" + id, data.w[id]); }); session = null; render();
          } catch (e) { m.textContent = "That code is not complete. Copy the whole of it and try again."; }
        }, "bk-main")]), m]);
      })])); d.appendChild(out); return d;
    }
    function check(out) {
      clear(out).appendChild(h("p", {}, "Loading ..."));
      fetch("js/kids-plan/age-" + (age - 1) + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (all) {
        var qs = shuffle(all.filter(function (q, i) { return i % 5 !== 2; })).slice(0, 6), i = 0, ok = 0;
        (function next() {
          clear(out);
          if (i === qs.length) { out.appendChild(h("p", { "class": "kp-a" }, ok + " of 6. " + (ok >= 5 ? "This year fits well." : ok >= 3 ? "This year is fine. Do the earlier months slowly." : "Begin with the plan for " + word(age - 1) + " for a month or two. That is a good start, not a step back."))); if (ok < 3) out.appendChild(h("p", {}, h("a", { href: slug(age - 1) }, "Open the plan for " + word(age - 1)))); return; }
          var a = h("p", { "class": "kp-a" }, qs[i][1]); a.hidden = true; var f = h("div", {}, row([btn("Show the answer", function () { a.hidden = false; clear(f).appendChild(row([btn("Knew it", function () { ok++; i++; next(); }, "bk-main"), btn("Needed help", function () { i++; next(); })])); }, "bk-main")]));
          add(out, [h("p", { "class": "bk-kind" }, "Check " + (i + 1) + " of 6"), h("p", { "class": "kp-q" }, qs[i][0]), a, f]);
        })();
      }).catch(function () { clear(out).appendChild(h("p", {}, "The check needs an internet connection. Please try again.")); });
    }
    [].forEach.call(document.querySelectorAll(".kp-week"), function (u, i) {
      u.appendChild(row([btn(TX.here[z], function () { setWeek(current(kids()), i + 1); render(true); }), btn(TX.print[z], function () { sheet(current(kids()), weeks[i]); })]));
    });
    render();
  }

  /* ---------- Fresh practice ---------- */
  function r(a, b) { return a + rnd(b - a + 1); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function pickOf(a) { return a[rnd(a.length)]; }
  function sg(n) { return n < 0 ? "−" + (-n) : "" + n; }
  function pm(n) { return n < 0 ? " − " + (-n) : " + " + n; }
  /* [first age, last age, maker]; a maker gives {q, a, w, p?}: question, number, why, picture count */
  var MA = [
    [3, 4, function () { var n = r(1, 5); return { q: "How many circles?", a: n, w: "Touch each one as you count.", p: n }; }],
    [4, 5, function () { var n = r(4, 10); return { q: "How many circles?", a: n, w: "Touch each one as you count.", p: n }; }],
    [4, 5, function () { var n = r(1, 9); return { q: "What comes just after " + n + "?", a: n + 1, w: "Count on one more." }; }],
    [4, 5, function () { var a = r(1, 9), b = r(1, 9); while (b === a) b = r(1, 9); return { q: "Which is more, " + a + " or " + b + "?", a: Math.max(a, b), o: [a, b], w: "The bigger number comes later when we count." }; }],
    [5, 6, function () { var a = r(1, 6), b = r(1, 10 - a); return { q: a + " + " + b, a: a + b, w: "Start at " + Math.max(a, b) + " and count on " + Math.min(a, b) + "." }; }],
    [5, 6, function () { var a = r(3, 10), b = r(1, a - 1); return { q: a + " − " + b, a: a - b, w: "Start at " + a + " and count back " + b + "." }; }],
    [6, 7, function () { var a = r(1, 9); return { q: a + " and what make 10?", a: 10 - a, w: "Show it on ten fingers." }; }],
    [6, 7, function () { var a = r(5, 9), b = r(11 - a, 9); return { q: a + " + " + b, a: a + b, w: "Make ten first: " + a + " + " + (10 - a) + " = 10, then " + (a + b - 10) + " more." }; }],
    [6, 7, function () { var a = r(11, 18), b = r(a - 9, 9); return { q: a + " − " + b, a: a - b, w: "Count up from " + b + " to 10, then to " + a + "." }; }],
    [6, 7, function () { var t = r(2, 9), o = r(0, 9); return { q: "Which number is " + t + " tens and " + o + " ones?", a: 10 * t + o, w: t + " tens are " + 10 * t + "." }; }],
    [7, 8, function () { var a = r(12, 58), b = r(11, 39); return { q: a + " + " + b, a: a + b, w: "Add the tens, add the ones, then join them." }; }],
    [7, 8, function () { var a = r(41, 95), b = r(12, 39); return { q: a + " − " + b, a: a - b, w: "Take away " + 10 * Math.floor(b / 10) + ", then " + b % 10 + "." }; }],
    [7, 8, function () { var a = pickOf([2, 5, 10]), b = r(2, 10); return { q: b + " × " + a, a: a * b, w: "Count in " + a + "s, " + b + " times." }; }],
    [7, 8, function () { var a = r(3, 20); return { q: "Half of " + 2 * a, a: a, w: a + " + " + a + " = " + 2 * a }; }],
    [8, 10, function () { var a = r(3, 9), b = r(3, 12); return { q: a + " × " + b, a: a * b, w: a + " × " + b + " = " + a * b + ". Use a fact you know and step from it." }; }],
    [8, 9, function () { var a = r(120, 680), b = r(105, 299); return { q: a + " + " + b, a: a + b, w: "Hundreds, tens, ones. Estimate first: about " + Math.round((a + b) / 100) * 100 + "." }; }],
    [8, 9, function () { var a = r(12, 60), b = r(5, 40); return { q: "? + " + b + " = " + (a + b) + ". What is the missing number?", a: a, w: a + b + " − " + b + " = " + a }; }],
    [9, 10, function () { var a = r(3, 12), b = r(3, 12); return { q: a * b + " ÷ " + a, a: b, w: a + " × " + b + " = " + a * b }; }],
    [9, 11, function () { var d = pickOf([3, 4, 5, 6, 8]), n = r(2, d - 1), k = r(2, 9); return { q: n + "/" + d + " of " + d * k, a: n * k, w: "One " + d + "th part is " + k + ", and " + n + " of them make " + n * k + "." }; }],
    [10, 11, function () { var l = r(4, 15), w = r(3, 12); return { q: "A rectangle is " + l + " cm by " + w + " cm. What is its area in square cm?", a: l * w, w: "Length × width = " + l * w }; }],
    [10, 11, function () { var a = r(2, 9), b = r(2, 9), c = r(2, 9); return { q: a + " + " + b + " × " + c, a: a + b * c, w: "Multiply before you add: " + b * c + " + " + a }; }],
    [10, 12, function () { var a = r(12, 48), b = r(12, 29); return { q: a + " × " + b, a: a * b, w: a + " × " + 10 * Math.floor(b / 10) + " plus " + a + " × " + b % 10 }; }],
    [11, 13, function () { var p = pickOf([5, 10, 15, 20, 25, 30, 40, 60, 75]), n = 20 * r(2, 15); return { q: p + "% of " + n, a: p * n / 100, w: "10% is " + n / 10 + ". Build " + p + "% from it." }; }],
    [11, 12, function () { var m = r(5, 15), a = r(1, 4), b = r(1, 4), v = [m - a, m + a, m - b, m + b, m]; return { q: "Mean (average) of " + shuffle(v).join(", "), a: m, w: "Total " + 5 * m + ", shared by 5." }; }],
    [11, 13, function () { var a = r(2, 12), b = r(a + 1, 25); return { q: sg(a) + " − " + b, a: a - b, w: "Go below zero by " + (b - a) + "." }; }],
    [12, 14, function () { var x = r(2, 12), a = r(2, 9), b = r(1, 20); return { q: "Solve " + a + "x + " + b + " = " + (a * x + b) + ". x = ?", a: x, w: "Take away " + b + ", then divide by " + a + "." }; }],
    [12, 13, function () { var a = r(1, 5), b = r(1, 5), k = r(3, 12); while (b === a) b = r(1, 5); return { q: "Share " + (a + b) * k + " in the ratio " + a + " : " + b + ". How much is the first share?", a: a * k, w: a + b + " parts of " + k + " each. The first gets " + a + " parts." }; }],
    [12, 13, function () { var b = 2 * r(3, 10), t = r(3, 14); return { q: "A triangle has base " + b + " cm and height " + t + " cm. Area in square cm?", a: b * t / 2, w: "Half of base × height." }; }],
    [13, 14, function () { var a = -r(2, 12), b = r(2, 12) * pickOf([1, -1]); return { q: sg(a) + " × " + (b < 0 ? "(" + sg(b) + ")" : b), a: a * b, w: "Same signs give plus, different signs give minus." }; }],
    [13, 15, function () { var p = pickOf([10, 20, 25, 50]), n = 20 * r(2, 20), up = rnd(2); return { q: "A price of " + n + " goes " + (up ? "up" : "down") + " by " + p + "%. What is the new price?", a: n * (100 + (up ? p : -p)) / 100, w: "Multiply by " + (1 + (up ? p : -p) / 100) + "." }; }],
    [13, 14, function () { var a = r(2, 5), n = r(2, 4); return { q: a + " to the power " + n, a: Math.pow(a, n), w: new Array(n + 1).join(a + " × ").slice(0, -3) }; }],
    [14, 15, function () { var x = r(2, 9), a = r(4, 9), c = r(1, a - 1), b = r(-9, 9), d = a * x + b - c * x; return { q: "Solve " + a + "x" + (b ? pm(b) : "") + " = " + (c === 1 ? "" : c) + "x" + (d ? pm(d) : "") + ". x = ?", a: x, w: "Bring the x terms to one side: " + (a - c === 1 ? "" : a - c) + "x = " + (d - b) }; }],
    [14, 16, function () { var t = pickOf([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = t[2] > 13 ? 1 : r(1, 3); return { q: "A right triangle has short sides " + t[0] * k + " and " + t[1] * k + ". How long is the longest side?", a: t[2] * k, w: "Square both, add, take the square root (Pythagoras)." }; }],
    [15, 17, function () { var p = r(1, 9), q = r(1, 9); while (q === p) q = r(1, 9); return { q: "x² − " + (p + q) + "x + " + p * q + " = 0. What is the larger solution?", a: Math.max(p, q), w: "(x − " + p + ")(x − " + q + ") = 0" }; }],
    [15, 16, function () { var x = r(-5, 5), m = r(-4, 5) || 2, d = r(1, 6), y = r(-6, 6); return { q: "Slope of the line through (" + sg(x) + ", " + sg(y) + ") and (" + sg(x + d) + ", " + sg(y + m * d) + ")", a: m, w: "Rise ÷ run = " + sg(m * d) + " ÷ " + d }; }],
    [15, 17, function () { var R = r(2, 6), G = r(2, 6), n = R + G, g = gcd(100 * R, n); while (g !== n) { R = r(1, 9); G = r(1, 9); n = R + G; g = gcd(100 * R, n); } return { q: "A bag has " + R + " red and " + G + " green balls. What is the chance of red, in %?", a: 100 * R / n, w: R + " out of " + n }; }],
    [16, 17, function () { var a = r(1, 9), d = r(2, 8), n = r(8, 20); return { q: "An arithmetic sequence starts at " + a + " and goes up by " + d + ". What is term number " + n + "?", a: a + (n - 1) * d, w: a + " + " + (n - 1) + " × " + d }; }],
    [16, 18, function () { var b = pickOf([2, 3, 5, 10]), n = r(2, b < 4 ? 5 : 3); return { q: "log base " + b + " of " + Math.pow(b, n).toLocaleString("en"), a: n, w: b + " to the power " + n + " gives it." }; }],
    [17, 19, function () { var a = r(1, 5), n = r(2, 4), x = r(1, 3); return { q: "f(x) = " + (a === 1 ? "" : a) + "x" + (n === 2 ? "²" : n === 3 ? "³" : "⁴") + ". What is f′(" + x + ")?", a: a * n * Math.pow(x, n - 1), w: "Bring the power down and lower it by one, then put x = " + x + "." }; }],
    [17, 19, function () { var n = r(5, 10), k = r(2, 3); return { q: "How many ways are there to choose " + k + " people from " + n + "?", a: k === 2 ? n * (n - 1) / 2 : n * (n - 1) * (n - 2) / 6, w: "Order does not matter, so divide by " + (k === 2 ? 2 : 6) + "." }; }],
    [18, 19, function () { var a = 2 * r(1, 5), t = r(2, 6); return { q: "Area under y = " + a + "x from x = 0 to x = " + t, a: a * t * t / 2, w: "The integral is " + (a === 2 ? "" : a / 2) + "x². Or a triangle: half of " + t + " × " + a * t + "." }; }],
    [18, 19, function () { var p = pickOf([2, 4, 5]), n = pickOf([5, 10, 20]); return { q: "A game pays 100 with a chance of 1 in " + n + ", and costs " + p * 5 + " to play. What is the average gain or loss per game?", a: 100 / n - p * 5, w: "100 ÷ " + n + " minus the cost." }; }],
    [18, 19, function () { var k = pickOf([2, 3, 4, 6, 8, 9, 12]); return { q: "Money grows " + k + "% a year. About how many years to double? (Rule of 72)", a: 72 / k, w: "72 ÷ " + k }; }]
  ];
  function answerBox(host, a, small, msg, why, done) {
    if (small) {
      var o = small.slice ? small : [a], i = 1; while (o.length < 4 && small === true) { var x = a + (rnd(2) ? i : -i); if (x >= 0 && o.indexOf(x) < 0) o.push(x); i = i % 3 + 1 + (o.length > 2 ? 1 : 0); }
      var rowEl = row(shuffle(o).map(function (v) { return btn(v, function () { finish(v); }, "bk-num"); })); host.appendChild(rowEl);
    } else {
      var inp = h("input", { type: "text", inputmode: "text", autocomplete: "off", "aria-label": "Your answer", style: "width:130px;border:1.5px solid #CDBBAA;border-radius:9px;padding:8px 10px;font-size:18px" });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      var go = function () { var v = inp.value.replace(/[−–]/g, "-").replace(/[,\s%]/g, ""); if (v === "" || isNaN(v)) { msg.textContent = "Type a number."; return; } finish(+v); };
      host.appendChild(row([inp, btn("Check", go, "bk-main")])); 
    }
    var over = false;
    function finish(v) { if (over) return; over = true; var ok = Math.abs(v - a) < 1e-9; msg.textContent = (ok ? "Right. " : "The answer is " + sg(a) + ". ") + why; [].forEach.call(host.querySelectorAll("button,input"), function (b) { b.disabled = true; }); done(ok); }
  }
  var T = {};
  T.maths = function (box, age, msg, next, score) {
    var pool = MA.filter(function (m) { return age >= m[0] && age <= m[1]; }), g = pickOf(pool)[2]();
    if (g.p) { var sv = s("svg", { viewBox: "0 0 300 130", "class": "bk-svg bk-small", role: "img", "aria-label": "Circles to count" }); for (var i = 0; i < g.p; i++) sv.appendChild(s("circle", { cx: 34 + (i % 5) * 58, cy: g.p > 5 ? 36 + Math.floor(i / 5) * 58 : 65, r: 21, fill: "#1971C2" })); box.appendChild(sv); }
    box.appendChild(h("p", { "class": "kp-q" }, g.q + (/[?)]$/.test(g.q) || g.p ? "" : " = ?"))); answerBox(box, g.a, age <= 7 ? (g.o || true) : false, msg, g.w, function (ok) { score(ok); });
  };
  T.series = function (box, age, msg, next, score) {
    if (age <= 5) {
      var p = pickOf(age === 3 ? [[0, 1], [0, 1, 1]] : [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]), c = shuffle([0, 1, 2, 3, 4, 5]), len = p.length * 2 + rnd(p.length), ln = h("div", { "class": "bk-line" });
      for (var i = 0; i < len; i++) ln.appendChild(B.pic(c[p[i % p.length]])); ln.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?")); var a = c[p[len % p.length]];
      add(box, [h("p", { "class": "kp-q" }, "What comes next?"), ln, row(shuffle([c[0], c[1], c[2]]).map(function (x) { var b = btn(B.pic(x), function () { [].forEach.call(box.querySelectorAll("button"), function (q) { q.disabled = true; }); b.classList.add(x === a ? "ok" : "no"); msg.textContent = (x === a ? "Right! " : "Look again: ") + "the same group keeps repeating."; score(x === a); }, "bk-num"); b.setAttribute("aria-label", B.SH[x][0]); return b; }))]); return;
    }
    var L = age <= 7 ? 1 : age <= 10 ? 2 : age <= 13 ? 3 : 4, q = [], w, x, y, d, k, n = L === 1 ? 5 : 6, kinds = [["up", "down"], ["up", "down", "dbl", "grow", "sq"], ["grow", "sq", "fib", "two", "mul", "tri"], ["two", "fib", "mul", "cube", "prime", "sqp", "alt"]][L - 1], kind = pickOf(kinds), j;
    if (kind === "up") { x = r(1, 20); d = r(2, L * 5); for (j = 0; j <= n; j++) q.push(x + d * j); w = "Add " + d + " each time."; }
    else if (kind === "down") { d = r(2, L * 5); x = d * (n + 1) + r(1, 20); for (j = 0; j <= n; j++) q.push(x - d * j); w = "Take away " + d + " each time."; }
    else if (kind === "dbl") { x = r(1, 5); for (j = 0; j <= n; j++) q.push(x * Math.pow(2, j)); w = "Double each time."; }
    else if (kind === "grow") { x = r(1, 9); d = r(1, 3); for (j = 0; j <= n; j++) { q.push(x); x += d * (j + 1); } w = "The jump grows by " + d + " each time."; }
    else if (kind === "sq") { x = r(1, 5); for (j = 0; j <= n; j++) q.push((x + j) * (x + j)); w = "Square numbers: " + x + "×" + x + ", " + (x + 1) + "×" + (x + 1) + " and so on."; }
    else if (kind === "sqp") { x = r(1, 4); d = pickOf([-1, 1, 2]); for (j = 0; j <= n; j++) q.push((x + j) * (x + j) + d); w = "Square numbers, " + (d > 0 ? "plus " + d : "minus 1") + "."; }
    else if (kind === "cube") { for (j = 0; j <= n; j++) q.push(Math.pow(j + 1, 3)); w = "Cube numbers: 1×1×1, 2×2×2 and so on."; }
    else if (kind === "fib") { q = [r(1, 5), r(2, 7)]; for (j = 2; j <= n; j++) q.push(q[j - 1] + q[j - 2]); w = "Each number is the sum of the two before it."; }
    else if (kind === "two") { x = r(1, 9); y = r(20, 40); d = r(2, 5); k = r(1, 4); for (j = 0; j <= n; j++) q.push(j % 2 ? y - k * (j - 1) / 2 : x + d * j / 2); w = "Two series take turns. One goes up by " + d + ", the other goes down by " + k + "."; }
    else if (kind === "mul") { x = r(1, 4); d = r(1, 3); k = pickOf([2, 3]); if (k === 3) n = 5; for (j = 0; j <= n; j++) { q.push(x); x = x * k + d; } w = "Multiply by " + k + ", then add " + d + "."; }
    else if (kind === "tri") { x = 0; for (j = 0; j <= n; j++) { x += j + 1; q.push(x); } w = "Triangle numbers: add 2, then 3, then 4 ..."; }
    else if (kind === "prime") { var P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]; x = rnd(6); q = P.slice(x, x + n + 1); w = "Prime numbers: only 1 and the number itself divide them."; }
    else { x = r(2, 6); d = r(2, 5); for (j = 0; j <= n; j++) { q.push(x); x = j % 2 ? x * 2 : x + d; } w = "Add " + d + ", then double, and repeat."; }
    var line = h("div", { "class": "bk-line" }, q.slice(0, n).map(function (v) { return h("span", { "class": "bk-chipn" }, v); })); line.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?"));
    add(box, [h("p", { "class": "kp-q" }, "What comes next?"), line]); answerBox(box, q[n], age <= 7, msg, w, score);
  };
  /* Picture matrices: each feature follows one rule across a grid */
  function draw(c) {
    var g = s("svg", { viewBox: "0 0 60 60" }), P = [[[30, 30]], [[17, 30], [43, 30]], [[30, 16], [17, 43], [43, 43]], [[17, 17], [43, 17], [17, 43], [43, 43]], [[15, 15], [45, 15], [30, 30], [15, 45], [45, 45]], [[15, 14], [45, 14], [15, 30], [45, 30], [15, 46], [45, 46]]][c.n - 1], R = c.n === 1 ? 19 : c.n < 5 ? 11 : 7.5, COL = "#1D4E89";
    P.forEach(function (p) {
      var a = { fill: c.f === 0 ? "#fff" : c.f === 1 ? "#9CC4EA" : COL, stroke: COL, "stroke-width": 2.4, transform: "translate(" + p[0] + "," + p[1] + ") rotate(" + c.t * 45 + ") scale(" + R / 10 + ")", "vector-effect": "non-scaling-stroke" };
      if (c.s === 0) { a.r = 9; g.appendChild(s("circle", a)); }
      else { a.d = ["", "M-8 -8H8V8H-8Z", "M0 -9.5L9.5 7.5H-9.5Z", "M0 -10L7 0L0 10L-7 0Z", "M-3 -9H3V-3H9V3H3V9H-3V3H-9V-3H-3Z", "M0 -10L8 0H3V9H-3V0H-8Z"][c.s]; g.appendChild(s("path", a)); }
    });
    return g;
  }
  T.pictures = function (box, age, msg, next, score) {
    var N = age <= 5 ? 2 : 3, rules = age <= 5 ? 2 : age <= 7 ? 2 : age <= 10 ? 2 : 3, why = [], val = {}, base = { s: rnd(5), n: 1, f: pickOf([0, 1, 2]), t: 0 }, feats = shuffle(["s", "n", "f"]);
    if (age >= 9 && rnd(2)) { feats = shuffle(["t", "n", "f"]); base.s = 5; }
    var NAME = { s: "shape", n: "number of shapes", f: "shading", t: "direction" };
    feats.slice(0, rules).forEach(function (k, idx) {
      var vals = k === "s" ? shuffle([0, 1, 2, 3, 4]).slice(0, 3) : k === "f" ? shuffle([0, 1, 2]) : k === "n" ? (rnd(2) ? [1, 2, 3] : [3, 2, 1]) : null, kind;
      if (N === 2) kind = idx ? "row" : "col"; else kind = pickOf(age <= 7 ? ["row", "col"] : ["row", "col", "latin", "latin"]);
      if (N === 3 && idx === 1 && age <= 7) kind = val._k === "row" ? "col" : "row"; val._k = kind;
      if (k === "t") { var st = pickOf([1, 2, 3]), o = rnd(8); val.t = function (R, C) { return (o + st * (R + C)) % 8; }; why.push("The arrow turns by the same amount at every step."); return; }
      if (k === "n" && age >= 9 && rnd(2)) { var A = [r(1, 2), r(1, 3), r(1, 2)], D = [r(1, 3), r(1, 2), r(1, 3)]; val.n = function (R, C) { return C === 0 ? A[R] : C === 1 ? D[R] : A[R] + D[R]; }; why.push("In each row, the first two boxes add up to the third."); return; }
      val[k] = function (R, C) { return vals[kind === "row" ? R : kind === "col" ? C : (R + C) % 3]; };
      why.push(kind === "row" ? "The " + NAME[k] + " stays the same along each row." : kind === "col" ? "The " + NAME[k] + " stays the same down each column." : "Each row and column has every kind of " + NAME[k] + " once.");
    });
    function cell(R, C) { var o = {}; ["s", "n", "f", "t"].forEach(function (k) { o[k] = val[k] ? val[k](R, C) : base[k]; }); return o; }
    var ans = cell(N - 1, N - 1), key = function (c) { return [c.s, c.n, c.f, c.s === 5 ? c.t : 0].join(); }, opts = [ans], seen = {}; seen[key(ans)] = 1; var used = Object.keys(val).filter(function (k) { return k !== "_k"; });
    for (var tries = 0; opts.length < 6 && tries < 400; tries++) { var o = { s: ans.s, n: ans.n, f: ans.f, t: ans.t }, m = tries < 200 ? 1 + rnd(2) : 3; while (m--) { var k = pickOf(tries < 60 ? used : ans.s === 5 ? ["n", "f", "t"] : ["s", "n", "f"]); o[k] = k === "s" ? rnd(5) : k === "n" ? r(1, age <= 7 ? 3 : 5) : k === "f" ? rnd(3) : rnd(8); } if (!seen[key(o)]) { seen[key(o)] = 1; opts.push(o); } }
    var g = h("div", { "class": "kp-mx", role: "img", "aria-label": "Picture grid with the last box empty" }); g.style.gridTemplateColumns = "repeat(" + N + ",1fr)"; if (N === 2) g.style.maxWidth = "230px";
    for (var R = 0; R < N; R++) for (var C = 0; C < N; C++) g.appendChild(h("div", {}, R === N - 1 && C === N - 1 ? "?" : draw(cell(R, C))));
    var ob = h("div", { "class": "kp-opts" }), over = false; opts = shuffle(opts);
    opts.forEach(function (o, i) { var b = h("button", { type: "button", "aria-label": "Choice " + (i + 1), on: { click: function () { if (over) return; over = true; var ok = o === ans; b.className = ok ? "ok" : "no"; if (!ok) ob.children[opts.indexOf(ans)].className = "ok"; msg.textContent = (ok ? "Right. " : "Not this one; the green box fits. ") + why.join(" "); score(ok); } } }, draw(o)); ob.appendChild(b); });
    add(box, [h("p", { "class": "kp-q" }, "Which picture fits the empty box?"), g, ob]);
  };
  T.memory = function (box, age, msg, next, score, state) {
    var small = age <= 5, len = state.len || (state.len = age <= 4 ? 2 : age <= 6 ? 3 : age <= 9 ? 4 : age <= 13 ? 5 : 6), back = !small && state.back, seq = [], i, run = true;
    function end(ok) { if (ok) { state.wins = (state.wins || 0) + 1; if (state.wins >= 2) { state.len = Math.min(10, len + 1); state.wins = 0; } } else { state.wins = 0; state.len = Math.max(2, len - 1); } score(ok); }
    function alive(n) { return document.body.contains(n) && run; }
    if (small) {
      var cols = ["#E03131", "#1971C2", "#2F9E44", "#F59F00"], nm = ["red", "blue", "green", "yellow"], pos = 0, live = false, pads = h("div", { "class": "kp-pads" });
      for (i = 0; i < len; i++) seq.push(rnd(4));
      cols.forEach(function (c, j) { var b = h("button", { type: "button", "aria-label": nm[j], style: "background:" + c, on: { click: function () { if (!live) return; b.classList.add("lit"); setTimeout(function () { b.classList.remove("lit"); }, 180); if (j !== seq[pos]) { live = false; msg.textContent = "It was " + seq.map(function (q) { return nm[q]; }).join(", ") + "."; end(false); } else if (++pos === seq.length) { live = false; msg.textContent = "Right!"; end(true); } } } }); pads.appendChild(b); });
      add(box, [h("p", { "class": "kp-q" }, "Watch, then tap the same colours in the same order."), pads, row([btn("Show me", function () { this.disabled = true; msg.textContent = "Watch ..."; (function show(j) { if (!alive(pads)) return; if (j === seq.length) { live = true; msg.textContent = "Your turn."; return; } pads.children[seq[j]].classList.add("lit"); setTimeout(function () { pads.children[seq[j]].classList.remove("lit"); setTimeout(function () { show(j + 1); }, 250); }, 650); })(0); }, "bk-main")])]); return;
    }
    for (i = 0; i < len; i++) { var d = rnd(10); while (i && d === seq[i - 1]) d = rnd(10); seq.push(d); }
    var fl = h("div", { "class": "kp-flash", "aria-live": "assertive" }), slot = h("div", {});
    add(box, [h("p", { "class": "kp-q" }, "Remember " + len + " digits" + (back ? ", then type them backwards." : ".")), select("Type them", [["f", "In the same order"], ["b", "Backwards"]], back ? "b" : "f", function (v) { state.back = v === "b"; run = false; next(); }), fl, slot]);
    slot.appendChild(row([btn("Show the digits", function () {
      clear(slot); (function show(j) { if (!alive(fl)) return; if (j === len) { fl.textContent = ""; input(); return; } fl.textContent = seq[j]; setTimeout(function () { fl.textContent = ""; setTimeout(function () { show(j + 1); }, 180); }, 820); })(0);
    }, "bk-main")]));
    function input() {
      var want = (back ? seq.slice().reverse() : seq).join(""), inp = h("input", { type: "text", inputmode: "numeric", autocomplete: "off", "aria-label": "Digits", style: "width:200px;border:1.5px solid #CDBBAA;border-radius:9px;padding:8px 10px;font-size:22px;letter-spacing:4px" }), over = false;
      function go() { if (over) return; var v = inp.value.replace(/\D/g, ""); if (!v) return; over = true; inp.disabled = true; var ok = v === want; msg.textContent = ok ? "Right!" : "It was " + want.split("").join(" ") + "."; end(ok); }
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); }); slot.appendChild(row([inp, btn("Check", go, "bk-main")])); inp.focus();
    }
  };
  /* trainers from js/kids-lab.js and js/kids-code.js, in two sets: thinking and coding. [name, label, trainer, first age, last age, idea] */
  var THINK = [["maths", "Maths", T.maths, 3, 19], ["series", "What comes next", T.series, 3, 19], ["pictures", "Picture puzzles", T.pictures, 3, 19], ["memory", "Memory", T.memory, 3, 19]], CODE = [];
  (function () {
    var kit = { r: r, pickOf: pickOf, answerBox: answerBox }, lab = window.KPLab ? window.KPLab(kit) : [], kc = window.KPCode ? window.KPCode(kit) : { idea: {}, games: [] };
    lab.forEach(function (t) { if (kc.idea[t[0]]) CODE.push(t.concat(kc.idea[t[0]])); else THINK.push(t); }); CODE = CODE.concat(kc.games);
    THINK.concat(CODE).forEach(function (t) { T[t[0]] = t[2]; });
  })();
  function practice(root) {
    var age = +root.getAttribute("data-age"), SET = root.getAttribute("data-set") === "code" ? CODE : THINK, lvl = age, kind = SET[0][0], right = 0, tries = 0, state = {}, box = h("div", {}), idea = h("p", { "class": "bk-src kc-idea" }), msg = status(), sc = h("span", { "class": "bk-pillout" }, "0 right"), tabs = h("div", { "class": "kp-tabs", role: "group", "aria-label": "Trainer" }), counted;
    function next() { clear(box); msg.textContent = ""; counted = false; idea.textContent = SET.filter(function (t) { return t[0] === kind; })[0][5] || ""; T[kind](box, lvl, msg, next, function (ok) { if (counted) return; counted = true; tries++; if (ok) right++; sc.textContent = right + " right out of " + tries; }, state); }
    function menu() {
      var A = SET.filter(function (t) { return lvl >= t[3] && lvl <= t[4]; });
      if (!A.some(function (t) { return t[0] === kind; })) kind = A[0][0]; clear(tabs);
      A.forEach(function (t) { var b = btn(t[1], function () { kind = t[0]; [].forEach.call(tabs.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); next(); }, "bk-pill"); b.setAttribute("aria-pressed", t[0] === kind ? "true" : "false"); tabs.appendChild(b); });
    }
    menu();
    var L = []; for (var i = 3; i < 20; i++) L.push([i, "Age " + i]);
    clear(root); add(root, [tabs, idea, box, msg, row([btn("Next question", next, "bk-main"), sc, h("span", { "class": "kp-lvl" }, select("Level", L, lvl, function (v) { lvl = +v; state = {}; menu(); next(); }))])]); next();
    root.kpPick = function (k) { kind = k; lvl = age; root.querySelector(".kp-lvl select").value = age; state = {}; menu(); next(); };
  }

  window.KP = { MA: MA, T: T };
  function init() {
    var on = document.querySelector(".kp-strip [aria-current]"); if (on) on.parentNode.scrollLeft = on.offsetLeft - 60;
    [].forEach.call(document.querySelectorAll("[data-kp-hub]"), hub);
    [].forEach.call(document.querySelectorAll("[data-kp-today]"), todayBox);
    [].forEach.call(document.querySelectorAll("[data-kp-practice]"), practice);
  }
  if (document.readyState !== "loading") init(); else document.addEventListener("DOMContentLoaded", init);
})();
