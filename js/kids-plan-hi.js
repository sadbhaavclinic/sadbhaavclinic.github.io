/* Built by _dev/tools/build_bright_langs.py from kids-plan.js: change that file or js.txt, not this one. */
/* Year-by-year learning plan: child picker, daily questions with spaced revision, and fresh practice.
   Needs js/bright-kids.js (window.BK). Everything is kept in this browser only. */
(function () {
  "use strict";
  var B = window.BK; if (!B) return;
  var h = B.h, s = B.s, add = B.add, clear = B.clear, btn = B.btn, rnd = B.rnd, shuffle = B.shuffle, row = B.row, select = B.select, status = B.status;
  var KIDS = "kp-kids-v1", GAP = [0, 1, 3, 7, 21, 60], MON = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
  function kids() { var k = B.load(KIDS, null); return k && k.list ? k : { list: [], cur: null }; }
  function current(k) { return k.list.filter(function (c) { return c.id === k.cur; })[0] || null; }
  function months(c) { var d = new Date(); return (d.getFullYear() - c.y) * 12 + d.getMonth() - c.m; }
  function ageOf(c) { return Math.max(0, Math.min(19, Math.floor(months(c) / 12))); }
  function pageAge(a) { return a < 3 ? 0 : a; }
  /* years that exist in this language; the others open in English */
  var HAVE = [0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
  function slug(a) { var n = pageAge(a), x = HAVE.indexOf(n) < 0 ? "" : "-hindi"; return n === 0 ? "kids-learning-plan-0-3-years" + x + ".html" : "kids-learning-plan-age-" + n + x + ".html"; }
  function word(a) { return a < 3 ? "0 से 3 साल" : a + " साल"; }
  function cardKey(c) { return "kp-cards-v1-" + (c ? c.id : "guest"); }

  function form(done, cancel) {
    var yNow = new Date().getFullYear(), name = h("input", { type: "text", maxlength: 24, autocomplete: "off" }), years = [], i;
    var mo = h("select", {}, MON.map(function (m, i) { return h("option", { value: i }, m); }));
    for (i = yNow; i > yNow - 21; i--) years.push(h("option", { value: i }, i));
    var yr = h("select", {}, years); yr.value = yNow - 6; var err = h("p", { "class": "bk-src", role: "alert" });
    return h("div", { "class": "kp-form" }, [h("label", {}, ["घर का नाम", name]), h("label", {}, ["जन्म का महीना", mo]), h("label", {}, ["साल", yr]),
      btn("सहेजें", function () {
        var c = { id: "k" + Date.now().toString(36), name: name.value.trim() || "मेरा बच्चा", y: +yr.value, m: +mo.value, mon: {} };
        if (months(c) < 0) { err.textContent = "वह महीना अभी आया नहीं है।"; return; }
        var k = kids(); k.list.push(c); k.cur = c.id; B.save(KIDS, k); done(c);
      }, "bk-main"), cancel ? btn("रद्द करें", cancel) : null, h("p", { "class": "bk-src", style: "flex-basis:100%;margin:0" }, "सिर्फ़ इसी फ़ोन में रहता है। घर का नाम काफ़ी है।"), err]);
  }
  function kidBar(onPick, render) {
    var k = kids(), bar = h("div", { "class": "kp-kids" });
    k.list.forEach(function (c) {
      var b = btn(c.name + ", " + (ageOf(c) < 3 ? months(c) + " महीने" : ageOf(c)), function () { var x = kids(); x.cur = c.id; B.save(KIDS, x); onPick(c); }, "bk-pill");
      b.setAttribute("aria-pressed", c.id === k.cur ? "true" : "false"); bar.appendChild(b);
    });
    var slot = h("div", {});
    bar.appendChild(btn(k.list.length ? "एक और बच्चा जोड़ें" : "मेरा बच्चा जोड़ें", function () { clear(slot).appendChild(form(function (c) { onPick(c); }, function () { clear(slot); })); }));
    if (k.list.length) bar.appendChild(btn("हटाएँ", function () {
      var c = current(kids()); if (!c) return;
      clear(slot).appendChild(h("div", { "class": "kp-form" }, [h("p", { style: "margin:0;flex-basis:100%" }, c.name + " और सारी प्रगति इस फ़ोन से हटानी है?"),
        btn("हाँ, हटाएँ", function () { var x = kids(); x.list = x.list.filter(function (q) { return q.id !== c.id; }); x.cur = x.list.length ? x.list[0].id : null; B.save(KIDS, x); try { [cardKey(c), cardKey(c) + "-day", weekKey(c)].forEach(function (n) { localStorage.removeItem(n); }); } catch (e) { /* ignore */ } render(); }, "bk-main"), btn("रहने दें", function () { clear(slot); })]));
    }));
    return h("div", {}, [bar, slot]);
  }

  /* ---------- Main page ---------- */
  function hub(root) {
    function render() {
      clear(root); var c = current(kids());
      add(root, [h("h2", { style: "margin-top:0" }, "अपने बच्चे से शुरू करें"), h("p", {}, "घर का नाम और जन्म का महीना जोड़ें। प्लान सही साल पर खुलेगा, और याद रखेगा कि क्या दोहराना है।"), kidBar(render, render)]);
      if (c) root.appendChild(h("p", { style: "margin:0" }, [h("a", { "class": "cr-btn cr-btn-primary", href: slug(ageOf(c)) + "#today" }, c.name + " का प्लान खोलें: " + word(ageOf(c)))]));
    }
    render();
  }

  /* ---------- "This week" on a year page: 52 weeks inside the 12 months ---------- */
  /* Wording of the week view and the printed sheet. The Gujarati and Hindi editions replace this block. Pairs: [week, card for 0 to 3 years]. */
  /* TX-START */
  var TX = {
    h: ["{0} के साथ यह हफ़्ता", "{0} के साथ अभी"], kid: "आपके बच्चे", n: ["हफ़्ता {0} / 52", "कार्ड {0} / 52"], wk: ["हफ़्ता {0}", "कार्ड {0}"], how: ["रोज़ पाँच मिनट सवाल, और बाक़ी हिस्से जिस दिन मन हो। इस पेज का और कुछ ज़रूरी नहीं है।", "हर कार्ड पर लगभग तीन हफ़्ते रुकिए। छोटे बच्चों को वही चीज़ बार-बार करना अच्छा लगता है।"],
    prev: ["पिछला हफ़्ता", "पिछला कार्ड"], next: ["अगला हफ़्ता", "अगला कार्ड"], fits: ["{1} की आज की उम्र के हिसाब से हफ़्ता {0} ठीक बैठता है।", "{1} की आज की उम्र के हिसाब से कार्ड {0} ठीक बैठता है।"], one: ["इसकी जगह हफ़्ता 1 से शुरू करें", "इसकी जगह कार्ड 1 से शुरू करें"], here: ["इसे हमारा हफ़्ता बनाएँ", "इसे हमारा कार्ड बनाएँ"],
    act: "साथ में करें: {0}", ask: "पूछें: रोज़ कुछ मिनट", play: "कोडिंग खेल: {0}", open: "खेल खोलें", chk: "छोटी जाँच: क्या याद रहा?", chkp: "पिछले तीन महीनों के ज़्यादा से ज़्यादा दस सवाल। यह परीक्षा नहीं है। यह सिर्फ़ बताती है कि क्या दोहराना है।", chkp0: "पिछले कार्डों के कुछ सवाल। यह सिर्फ़ बताती है कि क्या दोहराना है।", chks: "जाँच शुरू करें", chki: "सवाल {0} / {1}",
    good: "{1} में से {0}। लगभग सब याद रहा। आगे बढ़िए।", mid: "{1} में से {0}। अच्छा है। नीचे के हिस्से कुछ-कुछ मिनट दोहराइए।", low: "{1} में से {0}। आगे बढ़ने से पहले नीचे के हिस्से फिर से कीजिए। कोई जल्दी नहीं है।", back: "इन्हें दोहराइए:", again: "छूटे हुए सवाल कल से रोज़ के सवालों में भी लौटेंगे।", last: "पिछली जाँच: {1} में से {0}।",
    tick: "हो गया", fin: ["यह हफ़्ता पूरा हुआ", "यह कार्ड पूरा हुआ"], done: ["52 में से {0} हफ़्ते पूरे", "52 में से {0} कार्ड पूरे"], end: "आपने पूरा साल साथ में पूरा किया। यह जश्न मनाने की बात है।", go: "अगला साल खोलें", missed: ["एक-दो हफ़्ते छूट गए? बस यहीं से आगे बढ़िए। कुछ जमा नहीं होता।", "बीच में समय निकल गया? बस यहीं से आगे बढ़िए। कुछ जमा नहीं होता।"],
    print: ["इस हफ़्ते का पन्ना छापें", "यह कार्ड छापें"], more: "इस हफ़्ते के लिए और चीज़ें, और सेटिंग", jump: ["दूसरे हफ़्ते पर जाएँ", "दूसरे कार्ड पर जाएँ"], fresh: "कभी न ख़त्म होने वाले नए सवाल", puz: "Bright Kids Corner की एक और पहेली", all: ["सभी 52 हफ़्ते देखें", "सभी 52 कार्ड देखें"],
    p_name: "नाम", p_date: "तारीख़", p_do: "साथ में करें", p_ask: "सोचो और बताओ", p_num: "गणित", p_next: "आगे क्या आएगा?", p_robot: "रोबोट को तारे तक पहुँचाओ। हर डिब्बे में एक तीर बनाओ।", p_robot2: "रोबोट को तारे तक पहुँचाओ। आगे के लिए F, बाएँ मुड़ने के लिए L और दाएँ मुड़ने के लिए R लिखो।", p_code: "आख़िर में यह प्रोग्राम क्या दिखाएगा?", p_ans: "माता-पिता के लिए जवाब", p_draw: "यहाँ बनाओ या लिखो", p_feel: "कैसा लगा? एक में रंग भरो:", p_feels: ["आसान", "ठीक-ठाक", "मुश्किल"], p_note: "हमने क्या देखा?", p_chk: "छोटी जाँच: जो याद रहा उस पर निशान लगाएँ"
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
      return old.map(function (x) { return [x, "दोहराव"]; }).concat(nw.map(function (x) { return [x, "नया"]; }));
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
      if (c && pageAge(ageOf(c)) !== age) root.appendChild(h("p", {}, [c.name + ": " + (ageOf(c) < 3 ? "3 साल से छोटा" : ageOf(c) + " साल") + "। यह पेज " + word(age) + " के लिए है। ", h("a", { href: slug(ageOf(c)) + "#today" }, word(ageOf(c)) + " का पेज खोलें"), ", या यह स्तर ठीक लगे तो यहीं रहें।"]));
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
        add(box, [h("p", { "class": "kp-q" }, "आज का पूरा हुआ।"), h("p", {}, "जो नहीं आए वे कल लौटेंगे, बाक़ी कुछ दिन बाद।"), row([btn("पाँच और पूछें", function () { extra = true; session = build(c, wk); ask(box, c, wk); })])]); return;
      }
      var it = session[0], x = it[0], a = h("p", { "class": "kp-a" }, x.a), foot = h("div", {}); a.hidden = true;
      function judge(ok) { mark(c, x, ok); session.shift(); ask(box, c, wk); }
      var show = btn("जवाब दिखाएँ", function () { a.hidden = false; clear(foot).appendChild(row([btn("आ गया", function () { judge(true); }, "bk-main"), btn("मदद चाहिए थी", function () { judge(false); })])); }, "bk-main");
      add(box, [h("p", { "class": "bk-kind" }, it[1] + " · " + session.length + " सवाल बाक़ी"), h("p", { "class": "kp-q" }, x.q), a, foot]); foot.appendChild(row([show]));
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
          ft.appendChild(row([btn("जवाब दिखाएँ", function () { a.hidden = false; clear(ft).appendChild(row([btn("आ गया", function () { j(true); }, "bk-main"), btn("मदद चाहिए थी", function () { j(false); })])); }, "bk-main")]));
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
      d.appendChild(h("p", { "class": "bk-src" }, cards.length + " में से " + seen + " सवाल पूछे गए, " + firm + " एक हफ़्ते या ज़्यादा याद रहे।"));
      if (age > 3) d.appendChild(row([btn("छह सवालों की जाँच", function () { check(out); }), h("span", {}, "एक साल छोटी उम्र के सवाल पूछता है।")]));
      d.appendChild(row([btn("प्रगति कॉपी करें", function () {
        var k = kids(), data = { k: k, c: {}, w: {} }; k.list.concat([null]).forEach(function (q) { var id = q ? q.id : "guest"; data.c[id] = B.load(cardKey(q), {}); data.w[id] = B.load(weekKey(q), {}); });
        var t = h("textarea", { readonly: "readonly", "aria-label": "प्रगति का कोड" }); t.value = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
        clear(out); add(out, [h("p", {}, "यह कोड कॉपी करें, ख़ुद को भेजें और दूसरे फ़ोन में पेस्ट करें। इसमें आपके लिखे घर के नाम और जन्म के महीने हैं।"), t]); t.select();
        if (navigator.clipboard) navigator.clipboard.writeText(t.value).catch(function () { /* the box is still there to copy by hand */ });
      }), btn("प्रगति पेस्ट करें", function () {
        var t = h("textarea", { "aria-label": "कोड यहाँ पेस्ट करें" }), m = h("p", { role: "alert" }); clear(out);
        add(out, [h("p", {}, "कोड पेस्ट करें। यह इस फ़ोन की प्रगति की जगह ले लेगा।"), t, row([btn("यह कोड इस्तेमाल करें", function () {
          try {
            var data = JSON.parse(decodeURIComponent(escape(atob(t.value.trim())))); if (!data.k || !Array.isArray(data.k.list) || typeof data.c !== "object") throw 0;
            B.save(KIDS, data.k); Object.keys(data.c).forEach(function (id) { B.save("kp-cards-v1-" + id, data.c[id]); }); Object.keys(data.w || {}).forEach(function (id) { B.save("kp-weeks-v1-" + id, data.w[id]); }); session = null; render();
          } catch (e) { m.textContent = "कोड अधूरा है। पूरा कॉपी करके फिर कोशिश करें।"; }
        }, "bk-main")]), m]);
      })])); d.appendChild(out); return d;
    }
    function check(out) {
      clear(out).appendChild(h("p", {}, "खुल रहा है ..."));
      fetch("js/kids-plan/hi/age-" + (age - 1) + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (all) {
        var qs = shuffle(all.filter(function (q, i) { return i % 5 !== 2; })).slice(0, 6), i = 0, ok = 0;
        (function next() {
          clear(out);
          if (i === qs.length) { out.appendChild(h("p", { "class": "kp-a" }, "6 में से " + ok + "। " + (ok >= 5 ? "यह साल ठीक है।" : ok >= 3 ? "यह साल चलेगा। शुरू के महीने धीरे-धीरे करें।" : "एक-दो महीने " + word(age - 1) + " के प्लान से शुरू करें। यह अच्छी शुरुआत है, पीछे जाना नहीं।"))); if (ok < 3) out.appendChild(h("p", {}, h("a", { href: slug(age - 1) }, word(age - 1) + " का प्लान खोलें"))); return; }
          var a = h("p", { "class": "kp-a" }, qs[i][1]); a.hidden = true; var f = h("div", {}, row([btn("जवाब दिखाएँ", function () { a.hidden = false; clear(f).appendChild(row([btn("आ गया", function () { ok++; i++; next(); }, "bk-main"), btn("मदद चाहिए थी", function () { i++; next(); })])); }, "bk-main")]));
          add(out, [h("p", { "class": "bk-kind" }, "जाँच: 6 में से " + (i + 1)), h("p", { "class": "kp-q" }, qs[i][0]), a, f]);
        })();
      }).catch(function () { clear(out).appendChild(h("p", {}, "जाँच के लिए इंटरनेट चाहिए। फिर कोशिश करें।")); });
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
    [3, 4, function () { var n = r(1, 5); return { q: "कितने गोले हैं?", a: n, w: "गिनते हुए हर एक को छुएँ।", p: n }; }],
    [4, 5, function () { var n = r(4, 10); return { q: "कितने गोले हैं?", a: n, w: "गिनते हुए हर एक को छुएँ।", p: n }; }],
    [4, 5, function () { var n = r(1, 9); return { q: n + " के ठीक बाद क्या आता है?", a: n + 1, w: "एक आगे गिनें।" }; }],
    [4, 5, function () { var a = r(1, 9), b = r(1, 9); while (b === a) b = r(1, 9); return { q: "ज़्यादा कौन-सा है, " + a + " या " + b + "?", a: Math.max(a, b), o: [a, b], w: "गिनते समय बड़ी संख्या बाद में आती है।" }; }],
    [5, 6, function () { var a = r(1, 6), b = r(1, 10 - a); return { q: a + " + " + b, a: a + b, w: Math.max(a, b) + " से शुरू करके " + Math.min(a, b) + " आगे गिनें।" }; }],
    [5, 6, function () { var a = r(3, 10), b = r(1, a - 1); return { q: a + " − " + b, a: a - b, w: a + " से शुरू करके " + b + " पीछे गिनें।" }; }],
    [6, 7, function () { var a = r(1, 9); return { q: a + " में कितना जोड़ें कि 10 हो जाए?", a: 10 - a, w: "दस उँगलियों पर दिखाएँ।" }; }],
    [6, 7, function () { var a = r(5, 9), b = r(11 - a, 9); return { q: a + " + " + b, a: a + b, w: "पहले दस बनाएँ: " + a + " + " + (10 - a) + " = 10, फिर " + (a + b - 10) + " और।" }; }],
    [6, 7, function () { var a = r(11, 18), b = r(a - 9, 9); return { q: a + " − " + b, a: a - b, w: b + " से 10 तक गिनें, फिर " + a + " तक।" }; }],
    [6, 7, function () { var t = r(2, 9), o = r(0, 9); return { q: t + " दहाई और " + o + " इकाई, कौन-सी संख्या है?", a: 10 * t + o, w: t + " दहाई यानी " + 10 * t + "।" }; }],
    [7, 8, function () { var a = r(12, 58), b = r(11, 39); return { q: a + " + " + b, a: a + b, w: "दहाई जोड़ें, इकाई जोड़ें, फिर मिलाएँ।" }; }],
    [7, 8, function () { var a = r(41, 95), b = r(12, 39); return { q: a + " − " + b, a: a - b, w: "पहले " + 10 * Math.floor(b / 10) + " घटाएँ, फिर " + b % 10 + "।" }; }],
    [7, 8, function () { var a = pickOf([2, 5, 10]), b = r(2, 10); return { q: b + " × " + a, a: a * b, w: a + "-" + a + " करके " + b + " बार गिनें।" }; }],
    [7, 8, function () { var a = r(3, 20); return { q: 2 * a + " का आधा", a: a, w: a + " + " + a + " = " + 2 * a }; }],
    [8, 10, function () { var a = r(3, 9), b = r(3, 12); return { q: a + " × " + b, a: a * b, w: a + " × " + b + " = " + a * b + "। जो पहाड़ा आता है वहाँ से आगे बढ़ें।" }; }],
    [8, 9, function () { var a = r(120, 680), b = r(105, 299); return { q: a + " + " + b, a: a + b, w: "सैकड़ा, दहाई, इकाई। पहले अंदाज़ा: लगभग " + Math.round((a + b) / 100) * 100 + "।" }; }],
    [8, 9, function () { var a = r(12, 60), b = r(5, 40); return { q: "? + " + b + " = " + (a + b) + "। छूटी हुई संख्या कौन-सी है?", a: a, w: a + b + " − " + b + " = " + a }; }],
    [9, 10, function () { var a = r(3, 12), b = r(3, 12); return { q: a * b + " ÷ " + a, a: b, w: a + " × " + b + " = " + a * b }; }],
    [9, 11, function () { var d = pickOf([3, 4, 5, 6, 8]), n = r(2, d - 1), k = r(2, 9); return { q: d * k + " का " + n + "/" + d, a: n * k, w: d + " में से एक हिस्सा " + k + " है, और ऐसे " + n + " हिस्से यानी " + n * k + "।" }; }],
    [10, 11, function () { var l = r(4, 15), w = r(3, 12); return { q: "आयत " + l + " cm लंबा और " + w + " cm चौड़ा है। क्षेत्रफल कितने वर्ग cm?", a: l * w, w: "लंबाई × चौड़ाई = " + l * w }; }],
    [10, 11, function () { var a = r(2, 9), b = r(2, 9), c = r(2, 9); return { q: a + " + " + b + " × " + c, a: a + b * c, w: "जोड़ से पहले गुणा: " + b * c + " + " + a }; }],
    [10, 12, function () { var a = r(12, 48), b = r(12, 29); return { q: a + " × " + b, a: a * b, w: a + " × " + 10 * Math.floor(b / 10) + " जोड़ " + a + " × " + b % 10 }; }],
    [11, 13, function () { var p = pickOf([5, 10, 15, 20, 25, 30, 40, 60, 75]), n = 20 * r(2, 15); return { q: n + " का " + p + "%", a: p * n / 100, w: "10% यानी " + n / 10 + "। उससे " + p + "% बनाएँ।" }; }],
    [11, 12, function () { var m = r(5, 15), a = r(1, 4), b = r(1, 4), v = [m - a, m + a, m - b, m + b, m]; return { q: "औसत: " + shuffle(v).join(", "), a: m, w: "कुल " + 5 * m + ", भाग 5।" }; }],
    [11, 13, function () { var a = r(2, 12), b = r(a + 1, 25); return { q: sg(a) + " − " + b, a: a - b, w: "शून्य से " + (b - a) + " नीचे जाएँ।" }; }],
    [12, 14, function () { var x = r(2, 12), a = r(2, 9), b = r(1, 20); return { q: "हल करें: " + a + "x + " + b + " = " + (a * x + b) + ". x = ?", a: x, w: "पहले " + b + " घटाएँ, फिर " + a + " से भाग दें।" }; }],
    [12, 13, function () { var a = r(1, 5), b = r(1, 5), k = r(3, 12); while (b === a) b = r(1, 5); return { q: (a + b) * k + " को " + a + " : " + b + " के अनुपात में बाँटें। पहला हिस्सा कितना?", a: a * k, w: "कुल " + (a + b) + " हिस्से, हर एक " + k + " का। पहले को " + a + " हिस्से मिलते हैं।" }; }],
    [12, 13, function () { var b = 2 * r(3, 10), t = r(3, 14); return { q: "त्रिकोण का आधार " + b + " cm और ऊँचाई " + t + " cm। क्षेत्रफल कितने वर्ग cm?", a: b * t / 2, w: "आधार × ऊँचाई का आधा।" }; }],
    [13, 14, function () { var a = -r(2, 12), b = r(2, 12) * pickOf([1, -1]); return { q: sg(a) + " × " + (b < 0 ? "(" + sg(b) + ")" : b), a: a * b, w: "समान चिह्न हों तो धन, अलग हों तो ऋण।" }; }],
    [13, 15, function () { var p = pickOf([10, 20, 25, 50]), n = 20 * r(2, 20), up = rnd(2); return { q: "दाम " + n + " है। वह " + p + "% " + (up ? "बढ़ता" : "घटता") + " है। नया दाम कितना?", a: n * (100 + (up ? p : -p)) / 100, w: (1 + (up ? p : -p) / 100) + " से गुणा करें।" }; }],
    [13, 14, function () { var a = r(2, 5), n = r(2, 4); return { q: a + " की घात " + n, a: Math.pow(a, n), w: new Array(n + 1).join(a + " × ").slice(0, -3) }; }],
    [14, 15, function () { var x = r(2, 9), a = r(4, 9), c = r(1, a - 1), b = r(-9, 9), d = a * x + b - c * x; return { q: "हल करें: " + a + "x" + (b ? pm(b) : "") + " = " + (c === 1 ? "" : c) + "x" + (d ? pm(d) : "") + ". x = ?", a: x, w: "x वाले पद एक ओर लाएँ: " + (a - c === 1 ? "" : a - c) + "x = " + (d - b) }; }],
    [14, 16, function () { var t = pickOf([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = t[2] > 13 ? 1 : r(1, 3); return { q: "समकोण त्रिकोण की छोटी भुजाएँ " + t[0] * k + " और " + t[1] * k + " हैं। सबसे लंबी भुजा कितनी?", a: t[2] * k, w: "दोनों का वर्ग करें, जोड़ें, वर्गमूल लें (पाइथागोरस)।" }; }],
    [15, 17, function () { var p = r(1, 9), q = r(1, 9); while (q === p) q = r(1, 9); return { q: "x² − " + (p + q) + "x + " + p * q + " = 0. बड़ा हल कौन-सा?", a: Math.max(p, q), w: "(x − " + p + ")(x − " + q + ") = 0" }; }],
    [15, 16, function () { var x = r(-5, 5), m = r(-4, 5) || 2, d = r(1, 6), y = r(-6, 6); return { q: "(" + sg(x) + ", " + sg(y) + ") और (" + sg(x + d) + ", " + sg(y + m * d) + ") से जाने वाली रेखा की ढाल", a: m, w: "ऊँचाई का फ़र्क़ ÷ आड़ा फ़र्क़ = " + sg(m * d) + " ÷ " + d }; }],
    [15, 17, function () { var R = r(2, 6), G = r(2, 6), n = R + G, g = gcd(100 * R, n); while (g !== n) { R = r(1, 9); G = r(1, 9); n = R + G; g = gcd(100 * R, n); } return { q: "थैली में " + R + " लाल और " + G + " हरी गेंदें हैं। लाल आने की संभावना कितने %?", a: 100 * R / n, w: n + " में से " + R }; }],
    [16, 17, function () { var a = r(1, 9), d = r(2, 8), n = r(8, 20); return { q: "समांतर श्रेणी " + a + " से शुरू होती है और हर बार " + d + " बढ़ती है। पद संख्या " + n + " क्या है?", a: a + (n - 1) * d, w: a + " + " + (n - 1) + " × " + d }; }],
    [16, 18, function () { var b = pickOf([2, 3, 5, 10]), n = r(2, b < 4 ? 5 : 3); return { q: Math.pow(b, n).toLocaleString("en") + " का log, आधार " + b, a: n, w: b + " की घात " + n + " लेने पर वह मिलता है।" }; }],
    [17, 19, function () { var a = r(1, 5), n = r(2, 4), x = r(1, 3); return { q: "f(x) = " + (a === 1 ? "" : a) + "x" + (n === 2 ? "²" : n === 3 ? "³" : "⁴") + ". f′(" + x + ") कितना?", a: a * n * Math.pow(x, n - 1), w: "घात नीचे लाएँ और एक घटाएँ, फिर x = " + x + " रखें।" }; }],
    [17, 19, function () { var n = r(5, 10), k = r(2, 3); return { q: n + " में से " + k + " लोग कितने तरीक़ों से चुने जा सकते हैं?", a: k === 2 ? n * (n - 1) / 2 : n * (n - 1) * (n - 2) / 6, w: "क्रम मायने नहीं रखता, इसलिए " + (k === 2 ? 2 : 6) + " से भाग दें।" }; }],
    [18, 19, function () { var a = 2 * r(1, 5), t = r(2, 6); return { q: "y = " + a + "x के नीचे का क्षेत्रफल, x = 0 से x = " + t, a: a * t * t / 2, w: "समाकलन: " + (a === 2 ? "" : a / 2) + "x²। या त्रिकोण: " + t + " × " + a * t + " का आधा।" }; }],
    [18, 19, function () { var p = pickOf([2, 4, 5]), n = pickOf([5, 10, 20]); return { q: "एक खेल में " + n + " में से 1 बार 100 मिलते हैं, और खेलने के " + p * 5 + " लगते हैं। हर खेल में औसत फ़ायदा या नुक़सान कितना?", a: 100 / n - p * 5, w: "100 ÷ " + n + " घटा ख़र्च।" }; }],
    [18, 19, function () { var k = pickOf([2, 3, 4, 6, 8, 9, 12]); return { q: "पैसा साल में " + k + "% बढ़ता है। दोगुना होने में लगभग कितने साल? (72 का नियम)", a: 72 / k, w: "72 ÷ " + k }; }]
  ];
  function answerBox(host, a, small, msg, why, done) {
    if (small) {
      var o = small.slice ? small : [a], i = 1; while (o.length < 4 && small === true) { var x = a + (rnd(2) ? i : -i); if (x >= 0 && o.indexOf(x) < 0) o.push(x); i = i % 3 + 1 + (o.length > 2 ? 1 : 0); }
      var rowEl = row(shuffle(o).map(function (v) { return btn(v, function () { finish(v); }, "bk-num"); })); host.appendChild(rowEl);
    } else {
      var inp = h("input", { type: "text", inputmode: "text", autocomplete: "off", "aria-label": "आपका जवाब", style: "width:130px;border:1.5px solid #CDBBAA;border-radius:9px;padding:8px 10px;font-size:18px" });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      var go = function () { var v = inp.value.replace(/[−–]/g, "-").replace(/[,\s%]/g, ""); if (v === "" || isNaN(v)) { msg.textContent = "संख्या लिखें।"; return; } finish(+v); };
      host.appendChild(row([inp, btn("जाँचें", go, "bk-main")])); 
    }
    var over = false;
    function finish(v) { if (over) return; over = true; var ok = Math.abs(v - a) < 1e-9; msg.textContent = (ok ? "सही। " : "जवाब " + sg(a) + " है। ") + why; [].forEach.call(host.querySelectorAll("button,input"), function (b) { b.disabled = true; }); done(ok); }
  }
  var T = {};
  T.maths = function (box, age, msg, next, score) {
    var pool = MA.filter(function (m) { return age >= m[0] && age <= m[1]; }), g = pickOf(pool)[2]();
    if (g.p) { var sv = s("svg", { viewBox: "0 0 300 130", "class": "bk-svg bk-small", role: "img", "aria-label": "गिनने के गोले" }); for (var i = 0; i < g.p; i++) sv.appendChild(s("circle", { cx: 34 + (i % 5) * 58, cy: g.p > 5 ? 36 + Math.floor(i / 5) * 58 : 65, r: 21, fill: "#1971C2" })); box.appendChild(sv); }
    box.appendChild(h("p", { "class": "kp-q" }, g.q + (/[?)]$/.test(g.q) || g.p ? "" : " = ?"))); answerBox(box, g.a, age <= 7 ? (g.o || true) : false, msg, g.w, function (ok) { score(ok); });
  };
  T.series = function (box, age, msg, next, score) {
    if (age <= 5) {
      var p = pickOf(age === 3 ? [[0, 1], [0, 1, 1]] : [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]), c = shuffle([0, 1, 2, 3, 4, 5]), len = p.length * 2 + rnd(p.length), ln = h("div", { "class": "bk-line" });
      for (var i = 0; i < len; i++) ln.appendChild(B.pic(c[p[i % p.length]])); ln.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?")); var a = c[p[len % p.length]];
      add(box, [h("p", { "class": "kp-q" }, "अब क्या आएगा?"), ln, row(shuffle([c[0], c[1], c[2]]).map(function (x) { var b = btn(B.pic(x), function () { [].forEach.call(box.querySelectorAll("button"), function (q) { q.disabled = true; }); b.classList.add(x === a ? "ok" : "no"); msg.textContent = (x === a ? "सही! " : "फिर देखें: ") + "वही समूह बार-बार आता है।"; score(x === a); }, "bk-num"); b.setAttribute("aria-label", B.SH[x][0]); return b; }))]); return;
    }
    var L = age <= 7 ? 1 : age <= 10 ? 2 : age <= 13 ? 3 : 4, q = [], w, x, y, d, k, n = L === 1 ? 5 : 6, kinds = [["up", "down"], ["up", "down", "dbl", "grow", "sq"], ["grow", "sq", "fib", "two", "mul", "tri"], ["two", "fib", "mul", "cube", "prime", "sqp", "alt"]][L - 1], kind = pickOf(kinds), j;
    if (kind === "up") { x = r(1, 20); d = r(2, L * 5); for (j = 0; j <= n; j++) q.push(x + d * j); w = "हर बार " + d + " जोड़ें।"; }
    else if (kind === "down") { d = r(2, L * 5); x = d * (n + 1) + r(1, 20); for (j = 0; j <= n; j++) q.push(x - d * j); w = "हर बार " + d + " घटाएँ।"; }
    else if (kind === "dbl") { x = r(1, 5); for (j = 0; j <= n; j++) q.push(x * Math.pow(2, j)); w = "हर बार दोगुना।"; }
    else if (kind === "grow") { x = r(1, 9); d = r(1, 3); for (j = 0; j <= n; j++) { q.push(x); x += d * (j + 1); } w = "हर बार छलाँग " + d + " बढ़ती है।"; }
    else if (kind === "sq") { x = r(1, 5); for (j = 0; j <= n; j++) q.push((x + j) * (x + j)); w = "वर्ग संख्याएँ: " + x + "×" + x + ", " + (x + 1) + "×" + (x + 1) + " और इसी तरह आगे।"; }
    else if (kind === "sqp") { x = r(1, 4); d = pickOf([-1, 1, 2]); for (j = 0; j <= n; j++) q.push((x + j) * (x + j) + d); w = "वर्ग संख्याएँ, " + (d > 0 ? "जोड़ " + d : "घटा 1") + "।"; }
    else if (kind === "cube") { for (j = 0; j <= n; j++) q.push(Math.pow(j + 1, 3)); w = "घन संख्याएँ: 1×1×1, 2×2×2 और इसी तरह आगे।"; }
    else if (kind === "fib") { q = [r(1, 5), r(2, 7)]; for (j = 2; j <= n; j++) q.push(q[j - 1] + q[j - 2]); w = "हर संख्या उससे पहले की दो संख्याओं का जोड़ है।"; }
    else if (kind === "two") { x = r(1, 9); y = r(20, 40); d = r(2, 5); k = r(1, 4); for (j = 0; j <= n; j++) q.push(j % 2 ? y - k * (j - 1) / 2 : x + d * j / 2); w = "दो क़तारें बारी-बारी से आती हैं। एक " + d + " बढ़ती है, दूसरी " + k + " घटती है।"; }
    else if (kind === "mul") { x = r(1, 4); d = r(1, 3); k = pickOf([2, 3]); if (k === 3) n = 5; for (j = 0; j <= n; j++) { q.push(x); x = x * k + d; } w = k + " से गुणा करें, फिर " + d + " जोड़ें।"; }
    else if (kind === "tri") { x = 0; for (j = 0; j <= n; j++) { x += j + 1; q.push(x); } w = "त्रिकोण संख्याएँ: 2 जोड़ें, फिर 3, फिर 4 ..."; }
    else if (kind === "prime") { var P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]; x = rnd(6); q = P.slice(x, x + n + 1); w = "अभाज्य संख्याएँ: सिर्फ़ 1 और वह ख़ुद ही उसे भाग देते हैं।"; }
    else { x = r(2, 6); d = r(2, 5); for (j = 0; j <= n; j++) { q.push(x); x = j % 2 ? x * 2 : x + d; } w = d + " जोड़ें, फिर दोगुना करें, और दोहराएँ।"; }
    var line = h("div", { "class": "bk-line" }, q.slice(0, n).map(function (v) { return h("span", { "class": "bk-chipn" }, v); })); line.appendChild(h("span", { "class": "bk-chipn bk-qm" }, "?"));
    add(box, [h("p", { "class": "kp-q" }, "अब क्या आएगा?"), line]); answerBox(box, q[n], age <= 7, msg, w, score);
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
    var NAME = { s: "आकार", n: "संख्या", f: "रंग", t: "दिशा" };
    feats.slice(0, rules).forEach(function (k, idx) {
      var vals = k === "s" ? shuffle([0, 1, 2, 3, 4]).slice(0, 3) : k === "f" ? shuffle([0, 1, 2]) : k === "n" ? (rnd(2) ? [1, 2, 3] : [3, 2, 1]) : null, kind;
      if (N === 2) kind = idx ? "row" : "col"; else kind = pickOf(age <= 7 ? ["row", "col"] : ["row", "col", "latin", "latin"]);
      if (N === 3 && idx === 1 && age <= 7) kind = val._k === "row" ? "col" : "row"; val._k = kind;
      if (k === "t") { var st = pickOf([1, 2, 3]), o = rnd(8); val.t = function (R, C) { return (o + st * (R + C)) % 8; }; why.push("हर क़दम पर तीर बराबर घूमता है।"); return; }
      if (k === "n" && age >= 9 && rnd(2)) { var A = [r(1, 2), r(1, 3), r(1, 2)], D = [r(1, 3), r(1, 2), r(1, 3)]; val.n = function (R, C) { return C === 0 ? A[R] : C === 1 ? D[R] : A[R] + D[R]; }; why.push("हर आड़ी पंक्ति में पहले दो खाने मिलकर तीसरा बनाते हैं।"); return; }
      val[k] = function (R, C) { return vals[kind === "row" ? R : kind === "col" ? C : (R + C) % 3]; };
      why.push(kind === "row" ? "हर आड़ी पंक्ति में एक जैसा रहता है: " + NAME[k] + "।" : kind === "col" ? "हर खड़ी पंक्ति में एक जैसा रहता है: " + NAME[k] + "।" : "हर आड़ी और खड़ी पंक्ति में सब तरह एक-एक बार आते हैं: " + NAME[k] + "।");
    });
    function cell(R, C) { var o = {}; ["s", "n", "f", "t"].forEach(function (k) { o[k] = val[k] ? val[k](R, C) : base[k]; }); return o; }
    var ans = cell(N - 1, N - 1), key = function (c) { return [c.s, c.n, c.f, c.s === 5 ? c.t : 0].join(); }, opts = [ans], seen = {}; seen[key(ans)] = 1; var used = Object.keys(val).filter(function (k) { return k !== "_k"; });
    for (var tries = 0; opts.length < 6 && tries < 400; tries++) { var o = { s: ans.s, n: ans.n, f: ans.f, t: ans.t }, m = tries < 200 ? 1 + rnd(2) : 3; while (m--) { var k = pickOf(tries < 60 ? used : ans.s === 5 ? ["n", "f", "t"] : ["s", "n", "f"]); o[k] = k === "s" ? rnd(5) : k === "n" ? r(1, age <= 7 ? 3 : 5) : k === "f" ? rnd(3) : rnd(8); } if (!seen[key(o)]) { seen[key(o)] = 1; opts.push(o); } }
    var g = h("div", { "class": "kp-mx", role: "img", "aria-label": "चित्रों के खाने, आख़िरी ख़ाली" }); g.style.gridTemplateColumns = "repeat(" + N + ",1fr)"; if (N === 2) g.style.maxWidth = "230px";
    for (var R = 0; R < N; R++) for (var C = 0; C < N; C++) g.appendChild(h("div", {}, R === N - 1 && C === N - 1 ? "?" : draw(cell(R, C))));
    var ob = h("div", { "class": "kp-opts" }), over = false; opts = shuffle(opts);
    opts.forEach(function (o, i) { var b = h("button", { type: "button", "aria-label": "विकल्प " + (i + 1), on: { click: function () { if (over) return; over = true; var ok = o === ans; b.className = ok ? "ok" : "no"; if (!ok) ob.children[opts.indexOf(ans)].className = "ok"; msg.textContent = (ok ? "सही। " : "यह नहीं; हरा खाना ठीक बैठता है। ") + why.join(" "); score(ok); } } }, draw(o)); ob.appendChild(b); });
    add(box, [h("p", { "class": "kp-q" }, "ख़ाली खाने में कौन-सा चित्र आएगा?"), g, ob]);
  };
  T.memory = function (box, age, msg, next, score, state) {
    var small = age <= 5, len = state.len || (state.len = age <= 4 ? 2 : age <= 6 ? 3 : age <= 9 ? 4 : age <= 13 ? 5 : 6), back = !small && state.back, seq = [], i, run = true;
    function end(ok) { if (ok) { state.wins = (state.wins || 0) + 1; if (state.wins >= 2) { state.len = Math.min(10, len + 1); state.wins = 0; } } else { state.wins = 0; state.len = Math.max(2, len - 1); } score(ok); }
    function alive(n) { return document.body.contains(n) && run; }
    if (small) {
      var cols = ["#E03131", "#1971C2", "#2F9E44", "#F59F00"], nm = ["लाल", "नीला", "हरा", "पीला"], pos = 0, live = false, pads = h("div", { "class": "kp-pads" });
      for (i = 0; i < len; i++) seq.push(rnd(4));
      cols.forEach(function (c, j) { var b = h("button", { type: "button", "aria-label": nm[j], style: "background:" + c, on: { click: function () { if (!live) return; b.classList.add("lit"); setTimeout(function () { b.classList.remove("lit"); }, 180); if (j !== seq[pos]) { live = false; msg.textContent = "सही क्रम: " + seq.map(function (q) { return nm[q]; }).join(", ") + "."; end(false); } else if (++pos === seq.length) { live = false; msg.textContent = "सही!"; end(true); } } } }); pads.appendChild(b); });
      add(box, [h("p", { "class": "kp-q" }, "देखें, फिर वही रंग उसी क्रम में छुएँ।"), pads, row([btn("दिखाएँ", function () { this.disabled = true; msg.textContent = "देखें ..."; (function show(j) { if (!alive(pads)) return; if (j === seq.length) { live = true; msg.textContent = "अब आपकी बारी।"; return; } pads.children[seq[j]].classList.add("lit"); setTimeout(function () { pads.children[seq[j]].classList.remove("lit"); setTimeout(function () { show(j + 1); }, 250); }, 650); })(0); }, "bk-main")])]); return;
    }
    for (i = 0; i < len; i++) { var d = rnd(10); while (i && d === seq[i - 1]) d = rnd(10); seq.push(d); }
    var fl = h("div", { "class": "kp-flash", "aria-live": "assertive" }), slot = h("div", {});
    add(box, [h("p", { "class": "kp-q" }, len + " अंक याद रखें" + (back ? ", फिर उल्टे क्रम में लिखें।" : "।")), select("कैसे लिखें", [["f", "उसी क्रम में"], ["b", "उल्टे क्रम में"]], back ? "b" : "f", function (v) { state.back = v === "b"; run = false; next(); }), fl, slot]);
    slot.appendChild(row([btn("अंक दिखाएँ", function () {
      clear(slot); (function show(j) { if (!alive(fl)) return; if (j === len) { fl.textContent = ""; input(); return; } fl.textContent = seq[j]; setTimeout(function () { fl.textContent = ""; setTimeout(function () { show(j + 1); }, 180); }, 820); })(0);
    }, "bk-main")]));
    function input() {
      var want = (back ? seq.slice().reverse() : seq).join(""), inp = h("input", { type: "text", inputmode: "numeric", autocomplete: "off", "aria-label": "अंक", style: "width:200px;border:1.5px solid #CDBBAA;border-radius:9px;padding:8px 10px;font-size:22px;letter-spacing:4px" }), over = false;
      function go() { if (over) return; var v = inp.value.replace(/\D/g, ""); if (!v) return; over = true; inp.disabled = true; var ok = v === want; msg.textContent = ok ? "सही!" : "सही क्रम: " + want.split("").join(" ") + "."; end(ok); }
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); }); slot.appendChild(row([inp, btn("जाँचें", go, "bk-main")])); inp.focus();
    }
  };
  /* trainers from js/kids-lab.js and js/kids-code.js, in two sets: thinking and coding. [name, label, trainer, first age, last age, idea] */
  var THINK = [["maths", "गणित", T.maths, 3, 19], ["series", "अब क्या आएगा", T.series, 3, 19], ["pictures", "चित्र पहेलियाँ", T.pictures, 3, 19], ["memory", "याददाश्त", T.memory, 3, 19]], CODE = [];
  (function () {
    var kit = { r: r, pickOf: pickOf, answerBox: answerBox }, lab = window.KPLab ? window.KPLab(kit) : [], kc = window.KPCode ? window.KPCode(kit) : { idea: {}, games: [] };
    lab.forEach(function (t) { if (kc.idea[t[0]]) CODE.push(t.concat(kc.idea[t[0]])); else THINK.push(t); }); CODE = CODE.concat(kc.games);
    THINK.concat(CODE).forEach(function (t) { T[t[0]] = t[2]; });
  })();
  function practice(root) {
    var age = +root.getAttribute("data-age"), SET = root.getAttribute("data-set") === "code" ? CODE : THINK, lvl = age, kind = SET[0][0], right = 0, tries = 0, state = {}, box = h("div", {}), idea = h("p", { "class": "bk-src kc-idea" }), msg = status(), sc = h("span", { "class": "bk-pillout" }, "0 सही"), tabs = h("div", { "class": "kp-tabs", role: "group", "aria-label": "खेल" }), counted;
    function next() { clear(box); msg.textContent = ""; counted = false; idea.textContent = SET.filter(function (t) { return t[0] === kind; })[0][5] || ""; T[kind](box, lvl, msg, next, function (ok) { if (counted) return; counted = true; tries++; if (ok) right++; sc.textContent = tries + " में से " + right + " सही"; }, state); }
    function menu() {
      var A = SET.filter(function (t) { return lvl >= t[3] && lvl <= t[4]; });
      if (!A.some(function (t) { return t[0] === kind; })) kind = A[0][0]; clear(tabs);
      A.forEach(function (t) { var b = btn(t[1], function () { kind = t[0]; [].forEach.call(tabs.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); next(); }, "bk-pill"); b.setAttribute("aria-pressed", t[0] === kind ? "true" : "false"); tabs.appendChild(b); });
    }
    menu();
    var L = []; for (var i = 3; i < 20; i++) L.push([i, i + " साल"]);
    clear(root); add(root, [tabs, idea, box, msg, row([btn("अगला सवाल", next, "bk-main"), sc, h("span", { "class": "kp-lvl" }, select("स्तर", L, lvl, function (v) { lvl = +v; state = {}; menu(); next(); }))])]); next();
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
