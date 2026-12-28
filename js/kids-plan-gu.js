/* Built by _dev/tools/build_bright_langs.py from kids-plan.js: change that file or js.txt, not this one. */
/* Year-by-year learning plan: child picker, daily questions with spaced revision, and fresh practice.
   Needs js/bright-kids.js (window.BK). Everything is kept in this browser only. */
(function () {
  "use strict";
  var B = window.BK; if (!B) return;
  var h = B.h, s = B.s, add = B.add, clear = B.clear, btn = B.btn, rnd = B.rnd, shuffle = B.shuffle, row = B.row, select = B.select, status = B.status;
  var KIDS = "kp-kids-v1", GAP = [0, 1, 3, 7, 21, 60], MON = ["જાન્યુઆરી", "ફેબ્રુઆરી", "માર્ચ", "એપ્રિલ", "મે", "જૂન", "જુલાઈ", "ઑગસ્ટ", "સપ્ટેમ્બર", "ઑક્ટોબર", "નવેમ્બર", "ડિસેમ્બર"];
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
  function kids() { var k = B.load(KIDS, null); return k && k.list ? k : { list: [], cur: null }; }
  function current(k) { return k.list.filter(function (c) { return c.id === k.cur; })[0] || null; }
  function months(c) { var d = new Date(); return (d.getFullYear() - c.y) * 12 + d.getMonth() - c.m; }
  function ageOf(c) { return Math.max(0, Math.min(19, Math.floor(months(c) / 12))); }
  function pageAge(a) { return a < 3 ? 0 : a; }
  /* years that exist in this language; the others open in English */
  var HAVE = [0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
  function slug(a) { var n = pageAge(a), x = HAVE.indexOf(n) < 0 ? "" : "-gujarati"; return n === 0 ? "kids-learning-plan-0-3-years" + x + ".html" : "kids-learning-plan-age-" + n + x + ".html"; }
  function word(a) { return a < 3 ? "0 થી 3 વર્ષ" : a + " વર્ષ"; }
  function cardKey(c) { return "kp-cards-v1-" + (c ? c.id : "guest"); }

  function form(done, cancel) {
    var yNow = new Date().getFullYear(), name = h("input", { type: "text", maxlength: 24, autocomplete: "off" }), years = [], i;
    var mo = h("select", {}, MON.map(function (m, i) { return h("option", { value: i }, m); }));
    for (i = yNow; i > yNow - 21; i--) years.push(h("option", { value: i }, i));
    var yr = h("select", {}, years); yr.value = yNow - 6; var err = h("p", { "class": "bk-src", role: "alert" });
    return h("div", { "class": "kp-form" }, [h("label", {}, ["હુલામણું નામ", name]), h("label", {}, ["જન્મનો મહિનો", mo]), h("label", {}, ["વર્ષ", yr]),
      btn("સાચવો", function () {
        var c = { id: "k" + Date.now().toString(36), name: name.value.trim() || "મારું બાળક", y: +yr.value, m: +mo.value, mon: {} };
        if (months(c) < 0) { err.textContent = "તે મહિનો હજી આવ્યો નથી."; return; }
        var k = kids(); k.list.push(c); k.cur = c.id; B.save(KIDS, k); done(c);
      }, "bk-main"), cancel ? btn("રદ કરો", cancel) : null, h("p", { "class": "bk-src", style: "flex-basis:100%;margin:0" }, "ફક્ત આ ફોનમાં રહે છે. હુલામણું નામ પૂરતું છે."), err]);
  }
  function kidBar(onPick, render) {
    var k = kids(), bar = h("div", { "class": "kp-kids" });
    k.list.forEach(function (c) {
      var b = btn(c.name + ", " + (ageOf(c) < 3 ? months(c) + " મહિના" : ageOf(c)), function () { var x = kids(); x.cur = c.id; B.save(KIDS, x); onPick(c); }, "bk-pill");
      b.setAttribute("aria-pressed", c.id === k.cur ? "true" : "false"); bar.appendChild(b);
    });
    var slot = h("div", {});
    bar.appendChild(btn(k.list.length ? "બીજું બાળક ઉમેરો" : "મારું બાળક ઉમેરો", function () { clear(slot).appendChild(form(function (c) { onPick(c); }, function () { clear(slot); })); }));
    if (k.list.length) bar.appendChild(btn("કાઢી નાખો", function () {
      var c = current(kids()); if (!c) return;
      clear(slot).appendChild(h("div", { "class": "kp-form" }, [h("p", { style: "margin:0;flex-basis:100%" }, c.name + " અને બધી પ્રગતિ આ ફોનમાંથી કાઢી નાખવી છે?"),
        btn("હા, કાઢી નાખો", function () { var x = kids(); x.list = x.list.filter(function (q) { return q.id !== c.id; }); x.cur = x.list.length ? x.list[0].id : null; B.save(KIDS, x); try { [cardKey(c), cardKey(c) + "-day", weekKey(c)].forEach(function (n) { localStorage.removeItem(n); }); } catch (e) { /* ignore */ } render(); }, "bk-main"), btn("રહેવા દો", function () { clear(slot); })]));
    }));
    return h("div", {}, [bar, slot]);
  }

  /* ---------- Main page ---------- */
  function hub(root) {
    function render() {
      clear(root); var c = current(kids());
      add(root, [h("h2", { style: "margin-top:0" }, "તમારા બાળકથી શરૂ કરો"), h("p", {}, "હુલામણું નામ અને જન્મનો મહિનો ઉમેરો. પ્લાન સાચા વર્ષ પર ખૂલશે, અને શું ફરી પૂછવાનું છે તે યાદ રાખશે."), kidBar(render, render)]);
      if (c) root.appendChild(h("p", { style: "margin:0" }, [h("a", { "class": "cr-btn cr-btn-primary", href: slug(ageOf(c)) + "#today" }, c.name + " નો પ્લાન ખોલો: " + word(ageOf(c)))]));
    }
    render();
  }

  /* ---------- "This week" on a year page: 52 weeks inside the 12 months ---------- */
  /* Wording of the week view and the printed sheet. The Gujarati and Hindi editions replace this block. Pairs: [week, card for 0 to 3 years]. */
  /* TX-START */
  var TX = {
    h: ["{0} સાથે આ અઠવાડિયું", "{0} સાથે હમણાં"], kid: "તમારા બાળક", n: ["અઠવાડિયું {0} / 52", "કાર્ડ {0} / 52"], wk: ["અઠવાડિયું {0}", "કાર્ડ {0}"], how: ["રોજ પાંચ મિનિટ પ્રશ્નો, અને બાકીના ભાગ તમને ફાવે તે દિવસે. આ પેજ પરનું બીજું કંઈ જરૂરી નથી.", "દરેક કાર્ડ પર લગભગ ત્રણ અઠવાડિયાં રહો. નાનાં બાળકોને એનું એ ફરી કરવું ગમે છે."],
    prev: ["આગલું અઠવાડિયું", "આગલું કાર્ડ"], next: ["પછીનું અઠવાડિયું", "પછીનું કાર્ડ"], fits: ["{1} ની આજની ઉંમર પ્રમાણે અઠવાડિયું {0} બેસે છે.", "{1} ની આજની ઉંમર પ્રમાણે કાર્ડ {0} બેસે છે."], one: ["તેને બદલે અઠવાડિયું 1 થી શરૂ કરો", "તેને બદલે કાર્ડ 1 થી શરૂ કરો"], here: ["આને અમારું અઠવાડિયું બનાવો", "આને અમારું કાર્ડ બનાવો"],
    act: "સાથે કરો: {0}", ask: "પૂછો: રોજ થોડી મિનિટ", play: "કોડિંગ રમત: {0}", open: "રમત ખોલો", chk: "ટૂંકી તપાસ: શું યાદ રહ્યું?", chkp: "છેલ્લા ત્રણ મહિનાના વધુમાં વધુ દસ પ્રશ્નો. આ પરીક્ષા નથી. ફક્ત બતાવે છે કે શું ફરી કરવું.", chkp0: "છેલ્લાં કાર્ડના થોડા પ્રશ્નો. ફક્ત બતાવે છે કે શું ફરી કરવું.", chks: "તપાસ શરૂ કરો", chki: "પ્રશ્ન {0} / {1}",
    good: "{1} માંથી {0}. લગભગ બધું યાદ રહ્યું. આગળ વધો.", mid: "{1} માંથી {0}. સારું. નીચેના ભાગ થોડી થોડી મિનિટ ફરી કરો.", low: "{1} માંથી {0}. આગળ વધતાં પહેલાં નીચેના ભાગ ફરી કરો. કોઈ ઉતાવળ નથી.", back: "આ ફરી કરો:", again: "ભુલાયેલા પ્રશ્નો આવતી કાલથી રોજના પ્રશ્નોમાં પણ પાછા આવશે.", last: "છેલ્લી તપાસ: {1} માંથી {0}.",
    tick: "થયું", fin: ["આ અઠવાડિયું પૂરું થયું", "આ કાર્ડ પૂરું થયું"], done: ["52 માંથી {0} અઠવાડિયાં પૂરાં", "52 માંથી {0} કાર્ડ પૂરાં"], end: "તમે આખું વર્ષ સાથે પૂરું કર્યું. ઉજવવા જેવી વાત છે.", go: "પછીનું વર્ષ ખોલો", missed: ["એક-બે અઠવાડિયાં રહી ગયાં? અહીંથી જ આગળ ચાલો. કંઈ ભેગું થતું નથી.", "વચ્ચે સમય ગયો? અહીંથી જ આગળ ચાલો. કંઈ ભેગું થતું નથી."],
    print: ["આ અઠવાડિયાનું પાનું છાપો", "આ કાર્ડ છાપો"], more: "આ અઠવાડિયા માટે વધુ, અને ગોઠવણ", jump: ["બીજા અઠવાડિયા પર જાઓ", "બીજા કાર્ડ પર જાઓ"], fresh: "કદી ન ખૂટતા નવા પ્રશ્નો", puz: "Bright Kids Corner નો એક વધારે કોયડો", all: ["બધાં 52 અઠવાડિયાં જુઓ", "બધાં 52 કાર્ડ જુઓ"],
    p_name: "નામ", p_date: "તારીખ", p_do: "સાથે કરો", p_ask: "વિચારો અને કહો", p_num: "ગણિત", p_next: "પછી શું આવે?", p_robot: "રોબોટને તારા સુધી પહોંચાડ. દરેક ખાનામાં એક તીર દોર.", p_robot2: "રોબોટને તારા સુધી પહોંચાડ. આગળ માટે F, ડાબે વળવા L અને જમણે વળવા R લખ.", p_code: "છેલ્લે આ પ્રોગ્રામ શું બતાવશે?", p_ans: "માતા-પિતા માટે જવાબ", p_draw: "અહીં દોર કે લખ", p_feel: "કેવું લાગ્યું? એકમાં રંગ પૂર:", p_feels: ["સહેલું", "બરાબર", "અઘરું"], p_note: "અમે શું નોંધ્યું?", p_chk: "ટૂંકી તપાસ: યાદ રહ્યું હોય તેના પર નિશાની કરો"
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
      return old.map(function (x) { return [x, "પુનરાવર્તન"]; }).concat(nw.map(function (x) { return [x, "નવો"]; }));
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
      if (c && pageAge(ageOf(c)) !== age) root.appendChild(h("p", {}, [c.name + ": " + (ageOf(c) < 3 ? "3 વર્ષથી નાનું" : ageOf(c) + " વર્ષ") + ". આ પેજ " + word(age) + " માટે છે. ", h("a", { href: slug(ageOf(c)) + "#today" }, word(ageOf(c)) + " નું પેજ ખોલો"), ", કે આ સ્તર બરાબર લાગે તો અહીં જ રહો."]));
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
        add(box, [h("p", { "class": "kp-q" }, "આજનું પૂરું થયું."), h("p", {}, "જે ન આવડ્યા તે કાલે પાછા આવશે, બાકીના થોડા દિવસ પછી."), row([btn("બીજા પાંચ પૂછો", function () { extra = true; session = build(c, wk); ask(box, c, wk); })])]); return;
      }
      var it = session[0], x = it[0], a = h("p", { "class": "kp-a" }, x.a), foot = h("div", {}); a.hidden = true;
      function judge(ok) { mark(c, x, ok); session.shift(); ask(box, c, wk); }
      var show = btn("જવાબ બતાવો", function () { a.hidden = false; clear(foot).appendChild(row([btn("આવડ્યું", function () { judge(true); }, "bk-main"), btn("મદદ જોઈતી હતી", function () { judge(false); })])); }, "bk-main");
      add(box, [h("p", { "class": "bk-kind" }, it[1] + " · " + session.length + " સવાલ બાકી"), h("p", { "class": "kp-q" }, x.q), a, foot]); foot.appendChild(row([show]));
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
          ft.appendChild(row([btn("જવાબ બતાવો", function () { a.hidden = false; clear(ft).appendChild(row([btn("આવડ્યું", function () { j(true); }, "bk-main"), btn("મદદ જોઈતી હતી", function () { j(false); })])); }, "bk-main")]));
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
      d.appendChild(h("p", { "class": "bk-src" }, cards.length + " માંથી " + seen + " સવાલ પૂછાયા, " + firm + " એક અઠવાડિયું કે વધારે યાદ રહ્યા."));
      if (age > 3) d.appendChild(row([btn("છ સવાલની તપાસ", function () { check(out); }), h("span", {}, "એક વર્ષ નાની ઉંમરના સવાલ પૂછે છે.")]));
      d.appendChild(row([btn("પ્રગતિ કૉપિ કરો", function () {
        var k = kids(), data = { k: k, c: {}, w: {} }; k.list.concat([null]).forEach(function (q) { var id = q ? q.id : "guest"; data.c[id] = B.load(cardKey(q), {}); data.w[id] = B.load(weekKey(q), {}); });
        var t = h("textarea", { readonly: "readonly", "aria-label": "પ્રગતિનો કોડ" }); t.value = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
        clear(out); add(out, [h("p", {}, "આ કોડ કૉપિ કરો, પોતાને મોકલો અને બીજા ફોનમાં પેસ્ટ કરો. તેમાં તમે લખેલાં હુલામણાં નામ અને જન્મના મહિના છે."), t]); t.select();
        if (navigator.clipboard) navigator.clipboard.writeText(t.value).catch(function () { /* the box is still there to copy by hand */ });
      }), btn("પ્રગતિ પેસ્ટ કરો", function () {
        var t = h("textarea", { "aria-label": "કોડ અહીં પેસ્ટ કરો" }), m = h("p", { role: "alert" }); clear(out);
        add(out, [h("p", {}, "કોડ પેસ્ટ કરો. આ ફોનની પ્રગતિની જગ્યાએ તે આવી જશે."), t, row([btn("આ કોડ વાપરો", function () {
          try {
            var data = JSON.parse(decodeURIComponent(escape(atob(t.value.trim())))); if (!data.k || !Array.isArray(data.k.list) || typeof data.c !== "object") throw 0;
            B.save(KIDS, data.k); Object.keys(data.c).forEach(function (id) { B.save("kp-cards-v1-" + id, data.c[id]); }); Object.keys(data.w || {}).forEach(function (id) { B.save("kp-weeks-v1-" + id, data.w[id]); }); session = null; render();
          } catch (e) { m.textContent = "કોડ અધૂરો છે. આખો કૉપિ કરીને ફરી પ્રયત્ન કરો."; }
        }, "bk-main")]), m]);
      })])); d.appendChild(out); return d;
    }
    function check(out) {
      clear(out).appendChild(h("p", {}, "ખૂલે છે ..."));
      fetch("js/kids-plan/gu/age-" + (age - 1) + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (all) {
        var qs = shuffle(all.filter(function (q, i) { return i % 5 !== 2; })).slice(0, 6), i = 0, ok = 0;
        (function next() {
          clear(out);
          if (i === qs.length) { out.appendChild(h("p", { "class": "kp-a" }, "6 માંથી " + ok + ". " + (ok >= 5 ? "આ વર્ષ બરાબર છે." : ok >= 3 ? "આ વર્ષ ચાલશે. શરૂઆતના મહિના ધીમે ધીમે કરો." : "એક-બે મહિના " + word(age - 1) + " ના પ્લાનથી શરૂ કરો. આ સારી શરૂઆત છે, પાછળ જવાનું નથી."))); if (ok < 3) out.appendChild(h("p", {}, h("a", { href: slug(age - 1) }, word(age - 1) + " નો પ્લાન ખોલો"))); return; }
          var a = h("p", { "class": "kp-a" }, qs[i][1]); a.hidden = true; var f = h("div", {}, row([btn("જવાબ બતાવો", function () { a.hidden = false; clear(f).appendChild(row([btn("આવડ્યું", function () { ok++; i++; next(); }, "bk-main"), btn("મદદ જોઈતી હતી", function () { i++; next(); })])); }, "bk-main")]));
          add(out, [h("p", { "class": "bk-kind" }, "તપાસ: 6 માંથી " + (i + 1)), h("p", { "class": "kp-q" }, qs[i][0]), a, f]);
        })();
      }).catch(function () { clear(out).appendChild(h("p", {}, "તપાસ માટે ઇન્ટરનેટ જોઈએ. ફરી પ્રયત્ન કરો.")); });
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
    [3, 4, function () { var n = r(1, 5); return { q: "કેટલાં ગોળ છે?", a: n, w: "ગણતાં ગણતાં દરેકને અડો.", p: n }; }],
    [4, 5, function () { var n = r(4, 10); return { q: "કેટલાં ગોળ છે?", a: n, w: "ગણતાં ગણતાં દરેકને અડો.", p: n }; }],
    [4, 5, function () { var n = r(1, 9); return { q: n + " પછી તરત શું આવે?", a: n + 1, w: "એક આગળ ગણો." }; }],
    [4, 5, function () { var a = r(1, 9), b = r(1, 9); while (b === a) b = r(1, 9); return { q: "વધારે કયું, " + a + " કે " + b + "?", a: Math.max(a, b), o: [a, b], w: "ગણીએ ત્યારે મોટી સંખ્યા પછી આવે છે." }; }],
    [5, 6, function () { var a = r(1, 6), b = r(1, 10 - a); return { q: a + " + " + b, a: a + b, w: Math.max(a, b) + " થી શરૂ કરીને " + Math.min(a, b) + " આગળ ગણો." }; }],
    [5, 6, function () { var a = r(3, 10), b = r(1, a - 1); return { q: a + " − " + b, a: a - b, w: a + " થી શરૂ કરીને " + b + " પાછળ ગણો." }; }],
    [6, 7, function () { var a = r(1, 9); return { q: a + " માં કેટલા ઉમેરીએ તો 10 થાય?", a: 10 - a, w: "દસ આંગળી પર બતાવો." }; }],
    [6, 7, function () { var a = r(5, 9), b = r(11 - a, 9); return { q: a + " + " + b, a: a + b, w: "પહેલાં દસ બનાવો: " + a + " + " + (10 - a) + " = 10, પછી બીજા " + (a + b - 10) + "." }; }],
    [6, 7, function () { var a = r(11, 18), b = r(a - 9, 9); return { q: a + " − " + b, a: a - b, w: b + " થી 10 સુધી ગણો, પછી " + a + " સુધી." }; }],
    [6, 7, function () { var t = r(2, 9), o = r(0, 9); return { q: t + " દશક અને " + o + " એકમ એટલે કઈ સંખ્યા?", a: 10 * t + o, w: t + " દશક એટલે " + 10 * t + "." }; }],
    [7, 8, function () { var a = r(12, 58), b = r(11, 39); return { q: a + " + " + b, a: a + b, w: "દશક ઉમેરો, એકમ ઉમેરો, પછી ભેગા કરો." }; }],
    [7, 8, function () { var a = r(41, 95), b = r(12, 39); return { q: a + " − " + b, a: a - b, w: "પહેલાં " + 10 * Math.floor(b / 10) + " બાદ કરો, પછી " + b % 10 + "." }; }],
    [7, 8, function () { var a = pickOf([2, 5, 10]), b = r(2, 10); return { q: b + " × " + a, a: a * b, w: a + "-" + a + " કરીને " + b + " વાર ગણો." }; }],
    [7, 8, function () { var a = r(3, 20); return { q: 2 * a + " નું અડધું", a: a, w: a + " + " + a + " = " + 2 * a }; }],
    [8, 10, function () { var a = r(3, 9), b = r(3, 12); return { q: a + " × " + b, a: a * b, w: a + " × " + b + " = " + a * b + ". આવડતા ઘડિયાથી શરૂ કરીને આગળ વધો." }; }],
    [8, 9, function () { var a = r(120, 680), b = r(105, 299); return { q: a + " + " + b, a: a + b, w: "સો, દશક, એકમ. પહેલાં અંદાજ: લગભગ " + Math.round((a + b) / 100) * 100 + "." }; }],
    [8, 9, function () { var a = r(12, 60), b = r(5, 40); return { q: "? + " + b + " = " + (a + b) + ". ખૂટતી સંખ્યા કઈ?", a: a, w: a + b + " − " + b + " = " + a }; }],
    [9, 10, function () { var a = r(3, 12), b = r(3, 12); return { q: a * b + " ÷ " + a, a: b, w: a + " × " + b + " = " + a * b }; }],
    [9, 11, function () { var d = pickOf([3, 4, 5, 6, 8]), n = r(2, d - 1), k = r(2, 9); return { q: d * k + " ના " + n + "/" + d, a: n * k, w: d + " માંથી એક ભાગ " + k + " છે, અને એવા " + n + " ભાગ એટલે " + n * k + "." }; }],
    [10, 11, function () { var l = r(4, 15), w = r(3, 12); return { q: "લંબચોરસ " + l + " cm લાંબો અને " + w + " cm પહોળો છે. ક્ષેત્રફળ કેટલા ચોરસ cm?", a: l * w, w: "લંબાઈ × પહોળાઈ = " + l * w }; }],
    [10, 11, function () { var a = r(2, 9), b = r(2, 9), c = r(2, 9); return { q: a + " + " + b + " × " + c, a: a + b * c, w: "સરવાળા પહેલાં ગુણાકાર: " + b * c + " + " + a }; }],
    [10, 12, function () { var a = r(12, 48), b = r(12, 29); return { q: a + " × " + b, a: a * b, w: a + " × " + 10 * Math.floor(b / 10) + " વત્તા " + a + " × " + b % 10 }; }],
    [11, 13, function () { var p = pickOf([5, 10, 15, 20, 25, 30, 40, 60, 75]), n = 20 * r(2, 15); return { q: n + " ના " + p + "%", a: p * n / 100, w: "10% એટલે " + n / 10 + ". તેના પરથી " + p + "% બનાવો." }; }],
    [11, 12, function () { var m = r(5, 15), a = r(1, 4), b = r(1, 4), v = [m - a, m + a, m - b, m + b, m]; return { q: "સરેરાશ: " + shuffle(v).join(", "), a: m, w: "કુલ " + 5 * m + ", ભાગ્યા 5." }; }],
    [11, 13, function () { var a = r(2, 12), b = r(a + 1, 25); return { q: sg(a) + " − " + b, a: a - b, w: "શૂન્યથી " + (b - a) + " નીચે જાઓ." }; }],
    [12, 14, function () { var x = r(2, 12), a = r(2, 9), b = r(1, 20); return { q: "ઉકેલો: " + a + "x + " + b + " = " + (a * x + b) + ". x = ?", a: x, w: "પહેલાં " + b + " બાદ કરો, પછી " + a + " વડે ભાગો." }; }],
    [12, 13, function () { var a = r(1, 5), b = r(1, 5), k = r(3, 12); while (b === a) b = r(1, 5); return { q: (a + b) * k + " ને " + a + " : " + b + " ના ગુણોત્તરમાં વહેંચો. પહેલો ભાગ કેટલો?", a: a * k, w: "કુલ " + (a + b) + " ભાગ, દરેક " + k + " નો. પહેલાને " + a + " ભાગ મળે." }; }],
    [12, 13, function () { var b = 2 * r(3, 10), t = r(3, 14); return { q: "ત્રિકોણનો પાયો " + b + " cm અને ઊંચાઈ " + t + " cm. ક્ષેત્રફળ કેટલા ચોરસ cm?", a: b * t / 2, w: "પાયો × ઊંચાઈ નું અડધું." }; }],
    [13, 14, function () { var a = -r(2, 12), b = r(2, 12) * pickOf([1, -1]); return { q: sg(a) + " × " + (b < 0 ? "(" + sg(b) + ")" : b), a: a * b, w: "સરખાં ચિહ્ન હોય તો વત્તા, જુદાં હોય તો ઓછા." }; }],
    [13, 15, function () { var p = pickOf([10, 20, 25, 50]), n = 20 * r(2, 20), up = rnd(2); return { q: "ભાવ " + n + " છે. તે " + p + "% " + (up ? "વધે" : "ઘટે") + " છે. નવો ભાવ કેટલો?", a: n * (100 + (up ? p : -p)) / 100, w: (1 + (up ? p : -p) / 100) + " વડે ગુણો." }; }],
    [13, 14, function () { var a = r(2, 5), n = r(2, 4); return { q: a + " ની " + n + " ઘાત", a: Math.pow(a, n), w: new Array(n + 1).join(a + " × ").slice(0, -3) }; }],
    [14, 15, function () { var x = r(2, 9), a = r(4, 9), c = r(1, a - 1), b = r(-9, 9), d = a * x + b - c * x; return { q: "ઉકેલો: " + a + "x" + (b ? pm(b) : "") + " = " + (c === 1 ? "" : c) + "x" + (d ? pm(d) : "") + ". x = ?", a: x, w: "x વાળાં પદ એક બાજુ લાવો: " + (a - c === 1 ? "" : a - c) + "x = " + (d - b) }; }],
    [14, 16, function () { var t = pickOf([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = t[2] > 13 ? 1 : r(1, 3); return { q: "કાટકોણ ત્રિકોણની નાની બાજુઓ " + t[0] * k + " અને " + t[1] * k + " છે. સૌથી લાંબી બાજુ કેટલી?", a: t[2] * k, w: "બંનેનો વર્ગ કરો, ઉમેરો, વર્ગમૂળ લો (પાયથાગોરસ)." }; }],
    [15, 17, function () { var p = r(1, 9), q = r(1, 9); while (q === p) q = r(1, 9); return { q: "x² − " + (p + q) + "x + " + p * q + " = 0. મોટો ઉકેલ કયો?", a: Math.max(p, q), w: "(x − " + p + ")(x − " + q + ") = 0" }; }],
    [15, 16, function () { var x = r(-5, 5), m = r(-4, 5) || 2, d = r(1, 6), y = r(-6, 6); return { q: "(" + sg(x) + ", " + sg(y) + ") અને (" + sg(x + d) + ", " + sg(y + m * d) + ") માંથી જતી રેખાનો ઢાળ", a: m, w: "ઊંચાઈનો ફેર ÷ આડો ફેર = " + sg(m * d) + " ÷ " + d }; }],
    [15, 17, function () { var R = r(2, 6), G = r(2, 6), n = R + G, g = gcd(100 * R, n); while (g !== n) { R = r(1, 9); G = r(1, 9); n = R + G; g = gcd(100 * R, n); } return { q: "થેલીમાં " + R + " લાલ અને " + G + " લીલા દડા છે. લાલ આવવાની શક્યતા કેટલા %?", a: 100 * R / n, w: n + " માંથી " + R }; }],
    [16, 17, function () { var a = r(1, 9), d = r(2, 8), n = r(8, 20); return { q: "સમાંતર શ્રેણી " + a + " થી શરૂ થાય અને દર વખતે " + d + " વધે. " + n + " મું પદ કયું?", a: a + (n - 1) * d, w: a + " + " + (n - 1) + " × " + d }; }],
    [16, 18, function () { var b = pickOf([2, 3, 5, 10]), n = r(2, b < 4 ? 5 : 3); return { q: Math.pow(b, n).toLocaleString("en") + " નો log, આધાર " + b, a: n, w: b + " ની " + n + " ઘાત લો એટલે તે મળે." }; }],
    [17, 19, function () { var a = r(1, 5), n = r(2, 4), x = r(1, 3); return { q: "f(x) = " + (a === 1 ? "" : a) + "x" + (n === 2 ? "²" : n === 3 ? "³" : "⁴") + ". f′(" + x + ") કેટલું?", a: a * n * Math.pow(x, n - 1), w: "ઘાત નીચે લાવો અને એક ઘટાડો, પછી x = " + x + " મૂકો." }; }],
    [17, 19, function () { var n = r(5, 10), k = r(2, 3); return { q: n + " માંથી " + k + " માણસ કેટલી રીતે પસંદ કરી શકાય?", a: k === 2 ? n * (n - 1) / 2 : n * (n - 1) * (n - 2) / 6, w: "ક્રમ મહત્ત્વનો નથી, એટલે " + (k === 2 ? 2 : 6) + " વડે ભાગો." }; }],
    [18, 19, function () { var a = 2 * r(1, 5), t = r(2, 6); return { q: "y = " + a + "x ની નીચેનું ક્ષેત્રફળ, x = 0 થી x = " + t, a: a * t * t / 2, w: "સંકલન: " + (a === 2 ? "" : a / 2) + "x². અથવા ત્રિકોણ: " + t + " × " + a * t + " નું અડધું." }; }],
    [18, 19, function () { var p = pickOf([2, 4, 5]), n = pickOf([5, 10, 20]); return { q: "એક રમતમાં " + n + " માંથી 1 વાર 100 મળે છે, અને રમવાના " + p * 5 + " થાય છે. દરેક રમતે સરેરાશ નફો કે નુકસાન કેટલું?", a: 100 / n - p * 5, w: "100 ÷ " + n + " ઓછા ખર્ચ." }; }],
    [18, 19, function () { var k = pickOf([2, 3, 4, 6, 8, 9, 12]); return { q: "પૈસા વર્ષે " + k + "% વધે છે. બમણા થતાં લગભગ કેટલાં વર્ષ? (72 નો નિયમ)", a: 72 / k, w: "72 ÷ " + k }; }]
  ];
  function answerBox(host, a, small, msg, why, done) {
    if (small) {
      var o = small.slice ? small : [a], i = 1; while (o.length < 4 && small === true) { var x = a + (rnd(2) ? i : -i); if (x >= 0 && o.indexOf(x) < 0) o.push(x); i = i % 3 + 1 + (o.length > 2 ? 1 : 0); }
      var rowEl = row(shuffle(o).map(function (v) { return btn(v, function () { finish(v); }, "bk-num"); })); host.appendChild(rowEl);
    } else {
      var inp = h("input", { type: "text", inputmode: "text", autocomplete: "off", "aria-label": "તમારો જવાબ", style: "width:130px;border:1.5px solid #CDBBAA;border-radius:9px;padding:8px 10px;font-size:18px" });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      var go = function () { var v = inp.value.replace(/[−–]/g, "-").replace(/[,\s%]/g, ""); if (v === "" || isNaN(v)) { msg.textContent = "સંખ્યા લખો."; return; } finish(+v); };
      host.appendChild(row([inp, btn("તપાસો", go, "bk-main")])); 
    }
    var over = false;
    function finish(v) { if (over) return; over = true; var ok = Math.abs(v - a) < 1e-9; msg.textContent = (ok ? "સાચું. " : "જવાબ " + sg(a) + " છે. ") + why; [].forEach.call(host.querySelectorAll("button,input"), function (b) { b.disabled = true; }); done(ok); }
  }
  var T = {};
  T.maths = function (box, age, msg, next, score) {
    var pool = MA.filter(function (m) { return age >= m[0] && age <= m[1]; }), g = pickOf(pool)[2]();
    if (g.p) { var sv = s("svg", { viewBox: "0 0 300 130", "class": "bk-svg bk-small", role: "img", "aria-label": "ગણવાનાં ગોળ" }); for (var i = 0; i < g.p; i++) sv.appendChild(s("circle", { cx: 34 + (i % 5) * 58, cy: g.p > 5 ? 36 + Math.floor(i / 5) * 58 : 65, r: 21, fill: "#1971C2" })); box.appendChild(sv); }
    box.appendChild(h("p", { "class": "kp-q" }, g.q + (/[?)]$/.test(g.q) || g.p ? "" : " = ?"))); answerBox(box, g.a, age <= 7 ? (g.o || true) : false, msg, g.w, function (ok) { score(ok); });
  };
  T.series = function (box, age, msg, next, score) {
    if (age <= 5) {
      var p = pickOf(age === 3 ? [[0, 1], [0, 1, 1]] : [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]), c = shuffle([0, 1, 2, 3, 4, 5]), len = p.length * 2 + rnd(p.length), ln = h("div", { "class": "bk-line" });
      for (var i = 0; i < len; i++) ln.appendChild(B.pic(c[p[i % p.length]])); ln.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?")); var a = c[p[len % p.length]];
      add(box, [h("p", { "class": "kp-q" }, "હવે શું આવે?"), ln, row(shuffle([c[0], c[1], c[2]]).map(function (x) { var b = btn(B.pic(x), function () { [].forEach.call(box.querySelectorAll("button"), function (q) { q.disabled = true; }); b.classList.add(x === a ? "ok" : "no"); msg.textContent = (x === a ? "સાચું! " : "ફરી જુઓ: ") + "એ જ જૂથ ફરી ફરી આવે છે."; score(x === a); }, "bk-num"); b.setAttribute("aria-label", B.SH[x][0]); return b; }))]); return;
    }
    var L = age <= 7 ? 1 : age <= 10 ? 2 : age <= 13 ? 3 : 4, q = [], w, x, y, d, k, n = L === 1 ? 5 : 6, kinds = [["up", "down"], ["up", "down", "dbl", "grow", "sq"], ["grow", "sq", "fib", "two", "mul", "tri"], ["two", "fib", "mul", "cube", "prime", "sqp", "alt"]][L - 1], kind = pickOf(kinds), j;
    if (kind === "up") { x = r(1, 20); d = r(2, L * 5); for (j = 0; j <= n; j++) q.push(x + d * j); w = "દર વખતે " + d + " ઉમેરો."; }
    else if (kind === "down") { d = r(2, L * 5); x = d * (n + 1) + r(1, 20); for (j = 0; j <= n; j++) q.push(x - d * j); w = "દર વખતે " + d + " ઓછા કરો."; }
    else if (kind === "dbl") { x = r(1, 5); for (j = 0; j <= n; j++) q.push(x * Math.pow(2, j)); w = "દર વખતે બમણું."; }
    else if (kind === "grow") { x = r(1, 9); d = r(1, 3); for (j = 0; j <= n; j++) { q.push(x); x += d * (j + 1); } w = "દર વખતે કૂદકો " + d + " મોટો થાય છે."; }
    else if (kind === "sq") { x = r(1, 5); for (j = 0; j <= n; j++) q.push((x + j) * (x + j)); w = "વર્ગ સંખ્યાઓ: " + x + "×" + x + ", " + (x + 1) + "×" + (x + 1) + " એમ આગળ."; }
    else if (kind === "sqp") { x = r(1, 4); d = pickOf([-1, 1, 2]); for (j = 0; j <= n; j++) q.push((x + j) * (x + j) + d); w = "વર્ગ સંખ્યાઓ, " + (d > 0 ? "વત્તા " + d : "ઓછા 1") + "."; }
    else if (kind === "cube") { for (j = 0; j <= n; j++) q.push(Math.pow(j + 1, 3)); w = "ઘન સંખ્યાઓ: 1×1×1, 2×2×2 એમ આગળ."; }
    else if (kind === "fib") { q = [r(1, 5), r(2, 7)]; for (j = 2; j <= n; j++) q.push(q[j - 1] + q[j - 2]); w = "દરેક સંખ્યા તેની આગળની બે સંખ્યાનો સરવાળો છે."; }
    else if (kind === "two") { x = r(1, 9); y = r(20, 40); d = r(2, 5); k = r(1, 4); for (j = 0; j <= n; j++) q.push(j % 2 ? y - k * (j - 1) / 2 : x + d * j / 2); w = "બે હાર વારાફરતી આવે છે. એક " + d + " વધે છે, બીજી " + k + " ઘટે છે."; }
    else if (kind === "mul") { x = r(1, 4); d = r(1, 3); k = pickOf([2, 3]); if (k === 3) n = 5; for (j = 0; j <= n; j++) { q.push(x); x = x * k + d; } w = k + " વડે ગુણો, પછી " + d + " ઉમેરો."; }
    else if (kind === "tri") { x = 0; for (j = 0; j <= n; j++) { x += j + 1; q.push(x); } w = "ત્રિકોણ સંખ્યાઓ: 2 ઉમેરો, પછી 3, પછી 4 ..."; }
    else if (kind === "prime") { var P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]; x = rnd(6); q = P.slice(x, x + n + 1); w = "અવિભાજ્ય સંખ્યાઓ: ફક્ત 1 અને તે પોતે જ તેને ભાગી શકે."; }
    else { x = r(2, 6); d = r(2, 5); for (j = 0; j <= n; j++) { q.push(x); x = j % 2 ? x * 2 : x + d; } w = d + " ઉમેરો, પછી બમણું કરો, અને ફરી એમ જ."; }
    var line = h("div", { "class": "bk-line" }, q.slice(0, n).map(function (v) { return h("span", { "class": "bk-chipn" }, v); })); line.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?"));
    add(box, [h("p", { "class": "kp-q" }, "હવે શું આવે?"), line]); answerBox(box, q[n], age <= 7, msg, w, score);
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
    var NAME = { s: "આકાર", n: "સંખ્યા", f: "રંગ", t: "દિશા" };
    feats.slice(0, rules).forEach(function (k, idx) {
      var vals = k === "s" ? shuffle([0, 1, 2, 3, 4]).slice(0, 3) : k === "f" ? shuffle([0, 1, 2]) : k === "n" ? (rnd(2) ? [1, 2, 3] : [3, 2, 1]) : null, kind;
      if (N === 2) kind = idx ? "row" : "col"; else kind = pickOf(age <= 7 ? ["row", "col"] : ["row", "col", "latin", "latin"]);
      if (N === 3 && idx === 1 && age <= 7) kind = val._k === "row" ? "col" : "row"; val._k = kind;
      if (k === "t") { var st = pickOf([1, 2, 3]), o = rnd(8); val.t = function (R, C) { return (o + st * (R + C)) % 8; }; why.push("દરેક પગલે તીર સરખું ફરે છે."); return; }
      if (k === "n" && age >= 9 && rnd(2)) { var A = [r(1, 2), r(1, 3), r(1, 2)], D = [r(1, 3), r(1, 2), r(1, 3)]; val.n = function (R, C) { return C === 0 ? A[R] : C === 1 ? D[R] : A[R] + D[R]; }; why.push("દરેક આડી હારમાં પહેલાં બે ખાનાં મળીને ત્રીજું બને છે."); return; }
      val[k] = function (R, C) { return vals[kind === "row" ? R : kind === "col" ? C : (R + C) % 3]; };
      why.push(kind === "row" ? "દરેક આડી હારમાં સરખું રહે છે: " + NAME[k] + "." : kind === "col" ? "દરેક ઊભી હારમાં સરખું રહે છે: " + NAME[k] + "." : "દરેક આડી અને ઊભી હારમાં બધા પ્રકાર એક એક વાર આવે છે: " + NAME[k] + ".");
    });
    function cell(R, C) { var o = {}; ["s", "n", "f", "t"].forEach(function (k) { o[k] = val[k] ? val[k](R, C) : base[k]; }); return o; }
    var ans = cell(N - 1, N - 1), key = function (c) { return [c.s, c.n, c.f, c.s === 5 ? c.t : 0].join(); }, opts = [ans], seen = {}; seen[key(ans)] = 1; var used = Object.keys(val).filter(function (k) { return k !== "_k"; });
    for (var tries = 0; opts.length < 6 && tries < 400; tries++) { var o = { s: ans.s, n: ans.n, f: ans.f, t: ans.t }, m = tries < 200 ? 1 + rnd(2) : 3; while (m--) { var k = pickOf(tries < 60 ? used : ans.s === 5 ? ["n", "f", "t"] : ["s", "n", "f"]); o[k] = k === "s" ? rnd(5) : k === "n" ? r(1, age <= 7 ? 3 : 5) : k === "f" ? rnd(3) : rnd(8); } if (!seen[key(o)]) { seen[key(o)] = 1; opts.push(o); } }
    var g = h("div", { "class": "kp-mx", role: "img", "aria-label": "ચિત્રોનાં ખાનાં, છેલ્લું ખાલી" }); g.style.gridTemplateColumns = "repeat(" + N + ",1fr)"; if (N === 2) g.style.maxWidth = "230px";
    for (var R = 0; R < N; R++) for (var C = 0; C < N; C++) g.appendChild(h("div", {}, R === N - 1 && C === N - 1 ? "?" : draw(cell(R, C))));
    var ob = h("div", { "class": "kp-opts" }), over = false; opts = shuffle(opts);
    opts.forEach(function (o, i) { var b = h("button", { type: "button", "aria-label": "વિકલ્પ " + (i + 1), on: { click: function () { if (over) return; over = true; var ok = o === ans; b.className = ok ? "ok" : "no"; if (!ok) ob.children[opts.indexOf(ans)].className = "ok"; msg.textContent = (ok ? "સાચું. " : "આ નહીં; લીલું ખાનું બરાબર બેસે છે. ") + why.join(" "); score(ok); } } }, draw(o)); ob.appendChild(b); });
    add(box, [h("p", { "class": "kp-q" }, "ખાલી ખાનામાં કયું ચિત્ર આવે?"), g, ob]);
  };
  T.memory = function (box, age, msg, next, score, state) {
    var small = age <= 5, len = state.len || (state.len = age <= 4 ? 2 : age <= 6 ? 3 : age <= 9 ? 4 : age <= 13 ? 5 : 6), back = !small && state.back, seq = [], i, run = true;
    function end(ok) { if (ok) { state.wins = (state.wins || 0) + 1; if (state.wins >= 2) { state.len = Math.min(10, len + 1); state.wins = 0; } } else { state.wins = 0; state.len = Math.max(2, len - 1); } score(ok); }
    function alive(n) { return document.body.contains(n) && run; }
    if (small) {
      var cols = ["#E03131", "#1971C2", "#2F9E44", "#F59F00"], nm = ["લાલ", "વાદળી", "લીલો", "પીળો"], pos = 0, live = false, pads = h("div", { "class": "kp-pads" });
      for (i = 0; i < len; i++) seq.push(rnd(4));
      cols.forEach(function (c, j) { var b = h("button", { type: "button", "aria-label": nm[j], style: "background:" + c, on: { click: function () { if (!live) return; b.classList.add("lit"); setTimeout(function () { b.classList.remove("lit"); }, 180); if (j !== seq[pos]) { live = false; msg.textContent = "સાચો ક્રમ: " + seq.map(function (q) { return nm[q]; }).join(", ") + "."; end(false); } else if (++pos === seq.length) { live = false; msg.textContent = "સાચું!"; end(true); } } } }); pads.appendChild(b); });
      add(box, [h("p", { "class": "kp-q" }, "જુઓ, પછી એ જ રંગ એ જ ક્રમમાં અડો."), pads, row([btn("બતાવો", function () { this.disabled = true; msg.textContent = "જુઓ ..."; (function show(j) { if (!alive(pads)) return; if (j === seq.length) { live = true; msg.textContent = "હવે તમારો વારો."; return; } pads.children[seq[j]].classList.add("lit"); setTimeout(function () { pads.children[seq[j]].classList.remove("lit"); setTimeout(function () { show(j + 1); }, 250); }, 650); })(0); }, "bk-main")])]); return;
    }
    for (i = 0; i < len; i++) { var d = rnd(10); while (i && d === seq[i - 1]) d = rnd(10); seq.push(d); }
    var fl = h("div", { "class": "kp-flash", "aria-live": "assertive" }), slot = h("div", {});
    add(box, [h("p", { "class": "kp-q" }, len + " આંકડા યાદ રાખો" + (back ? ", પછી ઊલટા ક્રમમાં લખો." : ".")), select("કેવી રીતે લખવા", [["f", "એ જ ક્રમમાં"], ["b", "ઊલટા ક્રમમાં"]], back ? "b" : "f", function (v) { state.back = v === "b"; run = false; next(); }), fl, slot]);
    slot.appendChild(row([btn("આંકડા બતાવો", function () {
      clear(slot); (function show(j) { if (!alive(fl)) return; if (j === len) { fl.textContent = ""; input(); return; } fl.textContent = seq[j]; setTimeout(function () { fl.textContent = ""; setTimeout(function () { show(j + 1); }, 180); }, 820); })(0);
    }, "bk-main")]));
    function input() {
      var want = (back ? seq.slice().reverse() : seq).join(""), inp = h("input", { type: "text", inputmode: "numeric", autocomplete: "off", "aria-label": "આંકડા", style: "width:200px;border:1.5px solid #CDBBAA;border-radius:9px;padding:8px 10px;font-size:22px;letter-spacing:4px" }), over = false;
      function go() { if (over) return; var v = inp.value.replace(/\D/g, ""); if (!v) return; over = true; inp.disabled = true; var ok = v === want; msg.textContent = ok ? "સાચું!" : "સાચો ક્રમ: " + want.split("").join(" ") + "."; end(ok); }
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); }); slot.appendChild(row([inp, btn("તપાસો", go, "bk-main")])); inp.focus();
    }
  };
  /* trainers from js/kids-lab.js and js/kids-code.js, in two sets: thinking and coding. [name, label, trainer, first age, last age, idea] */
  var THINK = [["maths", "ગણિત", T.maths, 3, 19], ["series", "હવે શું આવે", T.series, 3, 19], ["pictures", "ચિત્રના કોયડા", T.pictures, 3, 19], ["memory", "યાદશક્તિ", T.memory, 3, 19]], CODE = [];
  (function () {
    var kit = { r: r, pickOf: pickOf, answerBox: answerBox }, lab = window.KPLab ? window.KPLab(kit) : [], kc = window.KPCode ? window.KPCode(kit) : { idea: {}, games: [] };
    lab.forEach(function (t) { if (kc.idea[t[0]]) CODE.push(t.concat(kc.idea[t[0]])); else THINK.push(t); }); CODE = CODE.concat(kc.games);
    THINK.concat(CODE).forEach(function (t) { T[t[0]] = t[2]; });
  })();
  function practice(root) {
    var age = +root.getAttribute("data-age"), SET = root.getAttribute("data-set") === "code" ? CODE : THINK, lvl = age, kind = SET[0][0], right = 0, tries = 0, state = {}, box = h("div", {}), idea = h("p", { "class": "bk-src kc-idea" }), msg = status(), sc = h("span", { "class": "bk-pillout" }, "0 સાચા"), tabs = h("div", { "class": "kp-tabs", role: "group", "aria-label": "રમત" }), counted;
    function next() { clear(box); msg.textContent = ""; counted = false; idea.textContent = SET.filter(function (t) { return t[0] === kind; })[0][5] || ""; T[kind](box, lvl, msg, next, function (ok) { if (counted) return; counted = true; tries++; if (ok) right++; sc.textContent = tries + " માંથી " + right + " સાચા"; }, state); }
    function menu() {
      var A = SET.filter(function (t) { return lvl >= t[3] && lvl <= t[4]; });
      if (!A.some(function (t) { return t[0] === kind; })) kind = A[0][0]; clear(tabs);
      A.forEach(function (t) { var b = btn(t[1], function () { kind = t[0]; [].forEach.call(tabs.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); next(); }, "bk-pill"); b.setAttribute("aria-pressed", t[0] === kind ? "true" : "false"); tabs.appendChild(b); });
    }
    menu();
    var L = []; for (var i = 3; i < 20; i++) L.push([i, i + " વર્ષ"]);
    clear(root); add(root, [tabs, idea, box, msg, row([btn("બીજો સવાલ", next, "bk-main"), sc, h("span", { "class": "kp-lvl" }, select("સ્તર", L, lvl, function (v) { lvl = +v; state = {}; menu(); next(); }))])]); next();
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
