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
        btn("Yes, remove", function () { var x = kids(); x.list = x.list.filter(function (q) { return q.id !== c.id; }); x.cur = x.list.length ? x.list[0].id : null; B.save(KIDS, x); try { localStorage.removeItem(cardKey(c)); } catch (e) { /* ignore */ } render(); }, "bk-main"), btn("Keep", function () { clear(slot); })]));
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

  /* ---------- Today box on a year page ---------- */
  function todayBox(root) {
    var age = +root.getAttribute("data-age"), per = age === 0 ? "Step" : "Month";
    var cards = [].map.call(document.querySelectorAll(".kp-card[data-c]"), function (d) { return { id: age + ":" + d.getAttribute("data-c"), mon: +d.getAttribute("data-c").split("-")[0], q: d.querySelector("summary").textContent, a: d.querySelector("p").textContent }; });
    var units = [].map.call(document.querySelectorAll(".kp-month"), function (u) {
      return { t: u.querySelector("summary").textContent.trim(), rows: [].map.call(u.querySelectorAll(".kp-row"), function (r) { return [r.querySelector("dt").textContent, r.querySelector("dd").textContent]; }) };
    });
    var extra = false, session = null;
    function monthFor(c) {
      if (c && c.mon && c.mon[age]) return c.mon[age];
      if (!c) return B.load("kp-guest-mon-" + age, 1);
      var m = months(c);
      if (age === 0) return Math.max(1, Math.min(12, Math.floor(m / 3) + 1));
      return ageOf(c) === age ? m % 12 + 1 : 1;
    }
    function setMonth(c, v) {
      if (!c) { B.save("kp-guest-mon-" + age, v); return; }
      var k = kids(), x = current(k); x.mon = x.mon || {}; x.mon[age] = v; B.save(KIDS, k);
    }
    function build(c) {
      var st = B.load(cardKey(c), {}), t = today(), mon = monthFor(c);
      var due = cards.filter(function (x) { return st[x.id] && st[x.id].d <= t; }).sort(function (p, q) { return st[p.id].d - st[q.id].d; });
      var fresh = cards.filter(function (x) { return !st[x.id] && x.mon <= mon; }).sort(function (p, q) { return q.mon - p.mon || (p.id < q.id ? -1 : 1); });
      var doneToday = B.load(cardKey(c) + "-day", {}), left = extra ? 5 : Math.max(0, 5 - (doneToday.d === t ? doneToday.n : 0));
      var old = due.slice(0, fresh.length ? Math.min(3, left) : left), nw = fresh.slice(0, left - old.length);
      if (old.length + nw.length < left) old = due.slice(0, left - nw.length);
      return old.map(function (x) { return [x, "Revision"]; }).concat(nw.map(function (x) { return [x, "New"]; }));
    }
    function mark(c, x, ok) {
      var key = cardKey(c), st = B.load(key, {}), o = st[x.id] || { b: 0 }, t = today(); var nb = ok ? Math.min(5, o.b + 1) : 1;
      st[x.id] = { b: nb, d: t + (ok ? GAP[nb] : 1) }; B.save(key, st);
      var dd = B.load(key + "-day", {}); B.save(key + "-day", { d: t, n: (dd.d === t ? dd.n : 0) + 1 });
    }
    function render() {
      var k = kids(), c = current(k), mon = monthFor(c), st = B.load(cardKey(c), {}); clear(root);
      add(root, [h("h2", { style: "margin-top:0" }, "Today" + (c ? " with " + c.name : " with your child")), kidBar(function (x) { session = null; extra = false; if (pageAge(ageOf(x)) !== age) { render(); } else render(); }, render)]);
      if (c && pageAge(ageOf(c)) !== age) root.appendChild(h("p", {}, [c.name + " is " + (ageOf(c) < 3 ? "under 3" : ageOf(c)) + ". This is the page for " + word(age) + ". ", h("a", { href: slug(ageOf(c)) + "#today" }, "Open the page for " + word(ageOf(c))), " or stay here if this level fits."]));
      var opts = units.map(function (u, i) { return [i + 1, u.t]; });
      root.appendChild(select("We are on", opts, mon, function (v) { setMonth(current(kids()), +v); session = null; render(); }));
      if (!session) session = build(c);
      var box = h("div", { "class": "kp-ask", "aria-live": "polite" }); root.appendChild(h("h3", { style: "margin:16px 0 8px" }, "1. Ask")); root.appendChild(box); ask(box, c);
      /* one strand a day: Monday maths ... Saturday skills, Sunday free */
      var wd = new Date().getDay(), u = units[mon - 1], r = wd ? u.rows[wd - 1] : null;
      root.appendChild(h("h3", { style: "margin:16px 0 8px" }, "2. Teach and do"));
      root.appendChild(h("div", { "class": "kp-teach" }, r ? [h("p", {}, [h("strong", {}, r[0] + ": "), r[1]]), h("p", { "class": "bk-src" }, "One strand a day, Monday to Saturday. The other five are in " + per.toLowerCase() + " " + mon + " below.")] : [h("p", {}, [h("strong", {}, "Sunday: "), "no lesson. Let your child choose a favourite from this " + per.toLowerCase() + ", or teach you something."])]));
      if (age >= 3) root.appendChild(h("p", { style: "margin:14px 0 0" }, [h("strong", {}, "3. Practise: "), h("a", { href: "#practice" }, "five minutes of fresh questions")]));
      var seen = cards.filter(function (x) { return st[x.id]; }).length, firm = cards.filter(function (x) { return st[x.id] && st[x.id].b >= 4; }).length;
      root.appendChild(h("p", { "class": "bk-src", style: "margin:14px 0 0" }, seen + " of " + cards.length + " questions asked, " + firm + " remembered for a week or more."));
      root.appendChild(tools(c));
    }
    function ask(box, c) {
      clear(box);
      if (!session.length) {
        var left = cards.filter(function (x) { return !B.load(cardKey(c), {})[x.id]; }).length;
        add(box, [h("p", { "class": "kp-q" }, "Done for today."), h("p", {}, "Missed questions come back tomorrow, and the others in a few days."), row([btn("Ask five more", function () { extra = true; session = build(c); if (session.length) ask(box, c); else { clear(box).appendChild(h("p", {}, left ? "Nothing more for this " + per.toLowerCase() + ". Move to the next one above when you are ready." : "Every question of this year has been asked. Come back for revision.")); } })])]); return;
      }
      var it = session[0], x = it[0], a = h("p", { "class": "kp-a" }, x.a), foot = h("div", {}); a.hidden = true;
      function judge(ok) { mark(c, x, ok); session.shift(); if (session.length) ask(box, c); else render(); }
      var show = btn("Show the answer", function () { a.hidden = false; clear(foot).appendChild(row([btn("Knew it", function () { judge(true); }, "bk-main"), btn("Needed help", function () { judge(false); })])); }, "bk-main");
      add(box, [h("p", { "class": "bk-kind" }, it[1] + " · " + session.length + (session.length === 1 ? " question left" : " questions left")), h("p", { "class": "kp-q" }, x.q), a, foot]); foot.appendChild(row([show]));
    }
    function tools(c) {
      var out = h("div", { "class": "kp-xfer" }), d = h("details", { "class": "kp-more" }, [h("summary", {}, age > 3 ? "Is this the right year? Copy progress to another phone" : "Copy progress to another phone")]);
      if (age > 3) d.appendChild(row([btn("Six-question check", function () { check(out); }), h("span", {}, "Uses questions from the year before.")]));
      d.appendChild(row([btn("Copy progress", function () {
        var k = kids(), data = { k: k, c: {} }; k.list.concat([null]).forEach(function (q) { data.c[q ? q.id : "guest"] = B.load(cardKey(q), {}); });
        var t = h("textarea", { readonly: "readonly", "aria-label": "Progress code" }); t.value = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
        clear(out); add(out, [h("p", {}, "Copy this code, send it to yourself, and paste it on the other phone. It holds the nicknames and birth months you entered."), t]); t.select();
        if (navigator.clipboard) navigator.clipboard.writeText(t.value).catch(function () { /* the box is still there to copy by hand */ });
      }), btn("Paste progress", function () {
        var t = h("textarea", { "aria-label": "Paste the code here" }), m = h("p", { role: "alert" }); clear(out);
        add(out, [h("p", {}, "Paste the code. It replaces the progress on this device."), t, row([btn("Use this code", function () {
          try {
            var data = JSON.parse(decodeURIComponent(escape(atob(t.value.trim())))); if (!data.k || !Array.isArray(data.k.list) || typeof data.c !== "object") throw 0;
            B.save(KIDS, data.k); Object.keys(data.c).forEach(function (id) { B.save("kp-cards-v1-" + id, data.c[id]); }); session = null; render();
          } catch (e) { m.textContent = "That code is not complete. Copy the whole of it and try again."; }
        }, "bk-main")]), m]);
      })])); d.appendChild(out); return d;
    }
    function check(out) {
      clear(out).appendChild(h("p", {}, "Loading ..."));
      fetch("js/kids-plan/age-" + (age - 1) + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (all) {
        var qs = shuffle(all.filter(function (q, i) { return i % 3 < 2; })).slice(0, 6), i = 0, ok = 0;
        (function next() {
          clear(out);
          if (i === qs.length) { out.appendChild(h("p", { "class": "kp-a" }, ok + " of 6. " + (ok >= 5 ? "This year fits well." : ok >= 3 ? "This year is fine. Do the earlier months slowly." : "Begin with the plan for " + word(age - 1) + " for a month or two. That is a good start, not a step back."))); if (ok < 3) out.appendChild(h("p", {}, h("a", { href: slug(age - 1) }, "Open the plan for " + word(age - 1)))); return; }
          var a = h("p", { "class": "kp-a" }, qs[i][1]); a.hidden = true; var f = h("div", {}, row([btn("Show the answer", function () { a.hidden = false; clear(f).appendChild(row([btn("Knew it", function () { ok++; i++; next(); }, "bk-main"), btn("Needed help", function () { i++; next(); })])); }, "bk-main")]));
          add(out, [h("p", { "class": "bk-kind" }, "Check " + (i + 1) + " of 6"), h("p", { "class": "kp-q" }, qs[i][0]), a, f]);
        })();
      }).catch(function () { clear(out).appendChild(h("p", {}, "The check needs an internet connection. Please try again.")); });
    }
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
  function practice(root) {
    var age = +root.getAttribute("data-age"), lvl = age, kind = "maths", right = 0, tries = 0, state = {}, box = h("div", {}), msg = status(), sc = h("span", { "class": "bk-pillout" }, "0 right"), tabs = h("div", { "class": "kp-tabs", role: "group", "aria-label": "Trainer" }), counted;
    function next() { clear(box); msg.textContent = ""; counted = false; T[kind](box, lvl, msg, next, function (ok) { if (counted) return; counted = true; tries++; if (ok) right++; sc.textContent = right + " right out of " + tries; }, state); }
    [["maths", "Maths"], ["series", "What comes next"], ["pictures", "Picture puzzles"], ["memory", "Memory"]].forEach(function (t) { var b = btn(t[1], function () { kind = t[0]; [].forEach.call(tabs.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); next(); }, "bk-pill"); b.setAttribute("aria-pressed", t[0] === kind ? "true" : "false"); tabs.appendChild(b); });
    var L = []; for (var i = 3; i < 20; i++) L.push([i, "Age " + i]);
    clear(root); add(root, [tabs, box, msg, row([btn("Next question", next, "bk-main"), sc, select("Level", L, lvl, function (v) { lvl = +v; state = {}; next(); })])]); next();
  }

  function prints() {
    [].forEach.call(document.querySelectorAll("[data-kp-print]"), function (b) {
      b.addEventListener("click", function () { var m = document.getElementById(b.getAttribute("data-kp-print")); m.classList.add("kp-pmon"); document.body.classList.add("kp-pm"); window.print(); m.classList.remove("kp-pmon"); document.body.classList.remove("kp-pm"); });
    });
    /* open the month a link points to */
    function hash() { var m = /^#m\d+$/.test(location.hash) && document.querySelector(location.hash); if (m) m.open = true; } hash(); window.addEventListener("hashchange", hash);
  }
  window.KP = { MA: MA, T: T };
  function init() {
    var on = document.querySelector(".kp-strip [aria-current]"); if (on) on.parentNode.scrollLeft = on.offsetLeft - 60;
    [].forEach.call(document.querySelectorAll("[data-kp-hub]"), hub);
    [].forEach.call(document.querySelectorAll("[data-kp-today]"), todayBox);
    [].forEach.call(document.querySelectorAll("[data-kp-practice]"), practice); prints();
  }
  if (document.readyState !== "loading") init(); else document.addEventListener("DOMContentLoaded", init);
})();
