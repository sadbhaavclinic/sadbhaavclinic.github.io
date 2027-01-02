/* =========================================================
   Sadbhaav Clinic — Site-wide Search Widget
   =========================================================
   Self-injecting: needs NO div on the page. Just add this
   one line before </body> on any page:

     <script src="site-search/search-widget.js"></script>

   Searches across all patient pages AND RPC Rounds blog
   articles from one box — works entirely client-side, no
   server needed. Rebuild site-search/search-index.json
   whenever you add new pages (ask Claude to regenerate it).
   ========================================================= */

(function () {
  var scripts = document.getElementsByTagName("script");
  var thisScript = document.currentScript || scripts[scripts.length - 1];
  var basePath = thisScript.src.replace(/search-widget\.js(\?.*)?$/, "");
  var INDEX_URL = basePath + "search-index.json?v=20270101";

  // Clinic pages have their own Search button in the menu bar (class cr-find). There the round floating button stays hidden.
  var navBtns = document.querySelectorAll("[data-site-search]");

  // Words of the search box, by page language
  var TX = {
    en: ["Search the site (e.g. cataract, root canal, Star Health form)", "Start typing to search across patient pages and the RPC Rounds blog.", "Search is temporarily unavailable.", "No pages found for", "Close", "Search this site"],
    gu: ["શોધો (જેમ કે મોતિયો, cataract, Star Health form)", "શોધવા માટે ટાઇપ કરો. વધુ પરિણામ માટે અંગ્રેજીમાં પણ લખી જુઓ.", "હમણાં શોધ ઉપલબ્ધ નથી.", "કોઈ પેજ મળ્યું નથી:", "બંધ કરો", "આ વેબસાઇટમાં શોધો"],
    hi: ["खोजें (जैसे मोतियाबिंद, cataract, Star Health form)", "खोजने के लिए टाइप करें। ज़्यादा नतीजों के लिए अंग्रेज़ी में भी लिखकर देखें।", "अभी खोज उपलब्ध नहीं है।", "कोई पेज नहीं मिला:", "बंद करें", "इस वेबसाइट में खोजें"]
  };
  var T = TX[(document.documentElement.lang || "en").slice(0, 2)] || TX.en;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var style = document.createElement("style");
  style.textContent = `
    #sadbhaav-search-btn {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 1001;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: #fff;
      border: 1px solid #e2e2e2;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 17px;
      color: var(--brand-secondary, #6b4423);
      transition: transform .15s ease;
    }
    #sadbhaav-search-btn:hover { transform: scale(1.08); }
    @media (max-width: 767px) {
      #sadbhaav-search-btn { top: auto; bottom: 150px; right: 20px; }
    }
    #sadbhaav-search-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.45);
      z-index: 1002;
      display: none;
      align-items: flex-start;
      justify-content: center;
      padding: 8vh 16px 16px;
    }
    #sadbhaav-search-overlay.open { display: flex; }
    #sadbhaav-search-box {
      background: #fff;
      border-radius: 10px;
      width: 100%;
      max-width: 560px;
      max-height: 74vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    #sadbhaav-search-input-row {
      display: flex;
      align-items: center;
      border-bottom: 1px solid #eee;
      padding: 14px 16px;
      gap: 10px;
    }
    #sadbhaav-search-input-row .fa-search { color: #999; font-size: 16px; }
    #sadbhaav-search-input {
      border: none;
      outline: none;
      flex: 1;
      font-size: 16px;
      font-family: inherit;
    }
    #sadbhaav-search-close {
      background: none;
      border: none;
      font-size: 22px;
      color: #999;
      cursor: pointer;
      line-height: 1;
      padding: 0 4px;
    }
    #sadbhaav-search-results {
      overflow-y: auto;
      padding: 6px 0;
    }
    .sadbhaav-search-hint {
      padding: 24px 16px;
      text-align: center;
      color: #999;
      font-size: 14px;
    }
    .sadbhaav-search-result {
      display: block;
      padding: 10px 16px;
      text-decoration: none !important;
      border-bottom: 1px solid #f5f5f5;
    }
    .sadbhaav-search-result:hover, .sadbhaav-search-result.active {
      background: #fdf6ee;
    }
    .sadbhaav-search-result-title {
      font-size: 14.5px;
      font-weight: 600;
      color: #222;
      margin-bottom: 2px;
    }
    .sadbhaav-search-result-desc {
      font-size: 12.5px;
      color: #888;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `;
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.id = "sadbhaav-search-btn";
  btn.setAttribute("aria-label", T[5]);
  if (navBtns.length) { btn.style.display = "none"; btn.tabIndex = -1; }
  btn.innerHTML = '<span class="fa fa-search"></span>';
  document.body.appendChild(btn);

  var overlay = document.createElement("div");
  overlay.id = "sadbhaav-search-overlay";
  overlay.innerHTML =
    '<div id="sadbhaav-search-box">' +
      '<div id="sadbhaav-search-input-row">' +
        '<span class="fa fa-search"></span>' +
        '<input id="sadbhaav-search-input" type="text" aria-label="' + T[5] + '" placeholder="' + T[0] + '">' +
        '<button id="sadbhaav-search-close" aria-label="' + T[4] + '">&times;</button>' +
      '</div>' +
      '<div id="sadbhaav-search-results"><p class="sadbhaav-search-hint">' + T[1] + '</p></div>' +
    '</div>';
  document.body.appendChild(overlay);

  var input = overlay.querySelector("#sadbhaav-search-input");
  var resultsEl = overlay.querySelector("#sadbhaav-search-results");
  var closeBtn = overlay.querySelector("#sadbhaav-search-close");
  var searchIndex = null;
  var activeIndex = -1;

  var lastFocus = null;
  function openSearch() {
    overlay.classList.add("open");
    setTimeout(function () { input.focus(); }, 50);
    if (!searchIndex) {
      fetch(INDEX_URL)
        .then(function (r) { return r.json(); })
        .then(function (data) { searchIndex = data.map(prep); if (input.value.trim()) run(); })
        .catch(function () {
          resultsEl.innerHTML = '<p class="sadbhaav-search-hint">' + T[2] + '</p>';
        });
    }
  }
  function closeSearch() {
    overlay.classList.remove("open");
    if (lastFocus) { lastFocus.focus(); lastFocus = null; }
    input.value = "";
    activeIndex = -1;
    resultsEl.innerHTML = '<p class="sadbhaav-search-hint">' + T[1] + '</p>';
  }

  btn.addEventListener("click", openSearch);
  Array.prototype.forEach.call(navBtns, function (b) { b.addEventListener("click", function () { lastFocus = b; openSearch(); }); });
  closeBtn.addEventListener("click", closeSearch);
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeSearch();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeSearch();
  });

  function renderResults(matches, query) {
    if (!matches.length) {
      resultsEl.innerHTML = '<p class="sadbhaav-search-hint">' + T[3] + ' "' + esc(query) + '"</p>';
      return;
    }
    resultsEl.innerHTML = matches.slice(0, 10).map(function (m, i) {
      return '<a href="' + m.url + '" class="sadbhaav-search-result" data-idx="' + i + '">' +
        '<div class="sadbhaav-search-result-title">' + m.title + '</div>' +
        '<div class="sadbhaav-search-result-desc">' + (m.desc || '') + '</div>' +
        '</a>';
    }).join('');
    activeIndex = -1;
  }

  // Every word typed must be on the page's title, keywords or description. Titles count most, and the start of a word more than its middle.
  function words(t) { return (t || "").replace(/&[a-z#0-9]+;/gi, " ").toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean); }
  function prep(p) { return { p: p, t: words(p.title), d: words(p.desc), k: words(p.keys), kf: (p.keys || "").toLowerCase(), c: words(p.co), full: (p.title || "").toLowerCase() }; }
  function hit(list, w, whole, start, inside) {
    var best = 0;
    for (var i = 0; i < list.length; i++) {
      var n = list[i].indexOf(w);
      if (n < 0) continue;
      best = Math.max(best, list[i] === w ? whole : n === 0 ? start : inside);
    }
    return best;
  }
  function score(x, ws, q) {
    var sum = 0, co = false;
    for (var i = 0; i < ws.length; i++) {
      var s = Math.max(hit(x.t, ws[i], 6, 5, 2), hit(x.k, ws[i], 6, 5, 0), hit(x.d, ws[i], 2, 1.5, 0.5));
      if (!s) return 0;
      if (hit(x.c, ws[i], 1, 1, 0)) co = true;
      sum += s;
    }
    if (x.c.length) { if (!co || (q.indexOf(" ") < 0 && /^(health|india)$/.test(q))) return 0; sum += 4; }   // an insurer's card shows only when its own name is typed
    if (x.full.indexOf(q) === 0) sum += 3; else if (ws.length > 1 && x.full.indexOf(q) > 0) sum += 2;
    if (x.kf.indexOf(q) >= 0) sum += 3;
    return sum;
  }
  function run() {
    var q = input.value.trim().toLowerCase(), ws = words(q);
    if (!ws.length) { resultsEl.innerHTML = '<p class="sadbhaav-search-hint">' + T[1] + '</p>'; return; }
    if (!searchIndex) return;
    var found = [];
    searchIndex.forEach(function (x, i) { var s = score(x, ws, q); if (s) found.push([s, i, x.p]); });
    found.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; });
    renderResults(found.map(function (f) { return f[2]; }), input.value.trim());
  }
  input.addEventListener("input", run);

  input.addEventListener("keydown", function (e) {
    var items = resultsEl.querySelectorAll(".sadbhaav-search-result");
    if (!items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex = Math.min(activeIndex + 1, items.length - 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && items[activeIndex]) {
        window.location.href = items[activeIndex].getAttribute("href");
      } else if (items[0]) {
        window.location.href = items[0].getAttribute("href");
      }
      return;
    } else {
      return;
    }
    items.forEach(function (el) { el.classList.remove("active"); });
    items[activeIndex].classList.add("active");
    items[activeIndex].scrollIntoView({ block: "nearest" });
  });
})();
