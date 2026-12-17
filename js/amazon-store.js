/* RPC Rounds: show each reader their own Amazon store first.
   - Guesses the reader's country from the browser time zone (then language).
   - Where a page offers several Amazon stores side by side, moves the reader's store to the front.
   - Where a page offers only an Amazon India link, points it to the reader's store (US, UK, Canada, Australia).
   - Adds the right affiliate tag to any amazon.com, .co.uk or .ca link that lacks one
     (site-extras.js sends untagged amazon.in links to the local store but drops the tag).
   - Readers in India: Amazon closes the Kindle Store on Amazon.in after 26 February 2027.
     Until then a short note tells them to buy Kindle editions on Amazon.in (UPI works); from
     27 February 2027 (India time) Kindle links (ASINs starting B0) go to Amazon.com with the US tag
     and the note explains how to pay. Elements marked data-kin-until are hidden from that date.
   - Adds a "Read a free sample" button (Amazon's Kindle preview) to each row of Kindle buy buttons.
   No cookies, no tracking, nothing is sent anywhere. */
(function () {
  var S = {
    us: { host: "www.amazon.com", tag: "dhavalb20-20", name: "Amazon US" },
    uk: { host: "www.amazon.co.uk", tag: "dhavalb2007-21", name: "Amazon UK" },
    ca: { host: "www.amazon.ca", tag: "dhavalb200c-20", name: "Amazon Canada" },
    "in": { host: "www.amazon.in", tag: "dhavalb20-21", name: "Amazon India" },
    au: { host: "www.amazon.com.au", tag: "", name: "Amazon Australia" }
  };
  function storeOf(host) {
    host = (host || "").toLowerCase();
    if (/^read\./.test(host)) return null; // Kindle sample reader, not a store
    if (/amazon\.co\.uk$/.test(host)) return "uk";
    if (/amazon\.com\.au$/.test(host)) return "au";
    if (/amazon\.ca$/.test(host)) return "ca";
    if (/amazon\.in$/.test(host)) return "in";
    if (/amazon\.com$/.test(host)) return "us";
    return null;
  }
  function guess() {
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    if (/^Asia\/(Kolkata|Calcutta)$/.test(tz)) return "in";
    if (/^Australia\//.test(tz) || /^Pacific\/(Auckland|Chatham)$/.test(tz)) return "au";
    if (/^Europe\/(London|Belfast)$/.test(tz)) return "uk";
    if (/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Montreal|Moncton|Whitehorse|Yellowknife|Iqaluit|Glace_Bay|Goose_Bay)$/.test(tz)) return "ca";
    if (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Nome|Adak|Yakutat|Metlakatla|Menominee|Indiana\/|Kentucky\/|North_Dakota\/)/.test(tz) || tz === "Pacific/Honolulu") return "us";
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i]).toLowerCase();
      if (/-gb$/.test(l)) return "uk";
      if (/-ca$/.test(l)) return "ca";
      if (/-(au|nz)$/.test(l)) return "au";
      if (/-in$/.test(l) || /^(hi|gu|mr|ta|te|bn|kn|ml|pa)(-|$)/.test(l)) return "in";
    }
    return null;
  }
  function retarget(a, c) {
    try {
      var u = new URL(a.href);
      u.host = S[c].host;
      if (S[c].tag) u.searchParams.set("tag", S[c].tag); else u.searchParams["delete"]("tag");
      a.href = u.toString();
      var t = a.textContent;
      if (/Amazon(\.in| India)/.test(t)) a.textContent = t.replace(/Amazon(\.in| India)/, S[c].name);
      if (!S[c].tag) {
        var r = (a.getAttribute("rel") || "").replace(/\bsponsored\b/, "").trim();
        a.setAttribute("rel", r || "noopener");
      }
    } catch (e) {}
  }
  function repair() {
    var L = document.querySelectorAll('a[href*="amazon."]');
    for (var i = 0; i < L.length; i++) {
      var a = L[i], st = storeOf(a.hostname);
      if (!st || !S[st].tag || a.closest("script")) continue;
      try {
        var u = new URL(a.href);
        if (u.searchParams.get("tag")) continue;
        u.searchParams.set("tag", S[st].tag);
        a.href = u.toString();
        var r = a.getAttribute("rel") || "noopener";
        if (!/\bsponsored\b/.test(r)) a.setAttribute("rel", (r + " sponsored").trim());
      } catch (e) {}
    }
  }
  function run() {
    repair();
    var c = guess();
    if (!c) return;
    var links = Array.prototype.slice.call(document.querySelectorAll('a[href*="amazon."]'));
    var groups = [];
    links.forEach(function (a) {
      var st = storeOf(a.hostname);
      if (!st) return;
      var p = a.parentNode, g = null;
      for (var i = 0; i < groups.length; i++) if (groups[i].p === p) g = groups[i];
      if (!g) { g = { p: p, items: [] }; groups.push(g); }
      g.items.push({ a: a, st: st });
    });
    groups.forEach(function (g) {
      var stores = {};
      g.items.forEach(function (x) { stores[x.st] = 1; });
      if (Object.keys(stores).length > 1) {
        var first = g.items[0].a, mine = null;
        g.items.forEach(function (x) { if (!mine && x.st === c) mine = x.a; });
        if (!mine || mine === first) return;
        var fc = first.className, mc = mine.className;
        first.className = mc; mine.className = fc;
        var m = /^(.*?)(Amazon.*)$/.exec(first.textContent);
        if (m && m[1]) { first.textContent = m[2]; mine.textContent = m[1] + mine.textContent; }
        first.parentNode.insertBefore(mine, first);
      } else if (c !== "in") {
        g.items.forEach(function (x) { if (x.st === "in") retarget(x.a, c); });
      }
    });
  }
  var SWITCH = Date.UTC(2027, 1, 26, 18, 30); // 27 Feb 2027, 00:00 India time
  function kindleNote(c) {
    var after = Date.now() >= SWITCH;
    var U = document.querySelectorAll("[data-kin-until]");
    for (var i = 0; i < U.length; i++) if (after) U[i].style.display = "none";
    if (c !== "in") return;
    var K = Array.prototype.slice.call(document.querySelectorAll('a[href*="amazon."]')).filter(function (a) {
      return /\/dp\/B0[A-Z0-9]{8}/i.test(a.href) && (storeOf(a.hostname) === "in" || storeOf(a.hostname) === "us");
    });
    if (!K.length) return;
    if (after) K.forEach(function (a) {
      if (storeOf(a.hostname) !== "in") return;
      var sib = a.parentNode ? a.parentNode.querySelectorAll('a[href*="amazon.com/"]') : [];
      if (sib.length) a.style.display = "none"; else retarget(a, "us");
    });
    if (document.querySelector(".kin-note")) return;
    var n = document.createElement("p");
    n.className = "kin-note kin-auto";
    n.setAttribute("style", "font-size:13.5px;line-height:1.45;margin:8px 0;padding:8px 10px;border-left:4px solid #b26a00;background:#fff8ec;color:#3b2a10;border-radius:4px");
    n.textContent = after
      ? "Readers in India: Kindle eBooks are now sold on Amazon.com. Pay with a credit or debit card enabled for international payments, or an Amazon.com gift card (UPI does not work). Your existing Kindle books stay in your library."
      : "Readers in India: Amazon.in stops selling Kindle eBooks after 26 February 2027. Until then you can buy here as usual, including with UPI, and the book stays in your Kindle library afterwards. From 27 February, Kindle eBooks for India are sold only on Amazon.com (international card or Amazon.com gift card).";
    var a = K.filter(function (x) { return x.closest(".text") && !x.closest(".sidebar-box,aside,nav,header,footer,.bp-covers"); })[0] || K[0], host = a.closest("p,li,div,td") || a.parentNode;
    if (host && host.tagName === "LI" && host.parentNode) host = host.parentNode; // after the list, not inside it
    // Never drop the note into a flex or grid row (e.g. a book-promo box): that adds a column and squeezes the text.
    while (host && host.parentNode && host.parentNode !== document.body) {
      var d = getComputedStyle(host.parentNode).display;
      if (d.indexOf("flex") < 0 && d.indexOf("grid") < 0) break;
      host = host.parentNode;
    }
    if (host && host.parentNode) host.parentNode.insertBefore(n, host.nextSibling);
  }
  /* "Read a free sample": Amazon's own Kindle preview (first pages of the book, free, no sign-in),
     added once to each row of buy buttons for a single Kindle book. */
  function samples() {
    var c = guess(), inIndia = c === "in" && Date.now() < SWITCH;
    var L = document.querySelectorAll('a.bp-btn[href*="/dp/B0"], a.ov-btn[href*="/dp/B0"], a.book-card-btn[href*="/dp/B0"]');
    for (var i = 0; i < L.length; i++) {
      var a = L[i], row = a.parentNode;
      if (!row || row.getAttribute("data-kp") || !storeOf(a.hostname) || a.closest(".sidebar-box,aside,nav,header,footer")) continue;
      row.setAttribute("data-kp", "1");
      var asins = {}, B = row.querySelectorAll('a[href*="/dp/B0"]');
      for (var j = 0; j < B.length; j++) { var m = /\/dp\/(B0[A-Z0-9]{8})/i.exec(B[j].href); if (m) asins[m[1].toUpperCase()] = 1; }
      var k = Object.keys(asins);
      if (k.length !== 1) continue;
      var s = document.createElement("a");
      s.href = "https://" + (inIndia ? "read.amazon.in" : "read.amazon.com") + "/kp/embed?asin=" + k[0] +
        "&preview=newtab&linkCode=kpe&tag=" + (inIndia ? S["in"].tag : S.us.tag);
      s.target = "_blank"; s.rel = "noopener sponsored";
      s.textContent = "Read a free sample";
      s.title = "Read the first pages free in your browser (Amazon Kindle preview, no sign-in)";
      if (/\bbp-btn\b/.test(a.className)) s.className = "bp-btn bp-ghost kp-sample";
      else if (/\bov-btn\b/.test(a.className)) s.className = "ov-btn kp-sample";
      else { s.className = "book-card-btn kp-sample"; s.setAttribute("style", "background:#fff;color:var(--brand-accent,#b26a00)!important;border:1px solid currentColor;margin-top:6px"); }
      row.appendChild(s);
    }
  }
  function start() {
    run();
    try { samples(); } catch (e) {}
    try { kindleNote(guess()); } catch (e) {}
    if (window.MutationObserver) {
      var t;
      new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { repair(); try { samples(); } catch (e) {} }, 150); })
        .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
