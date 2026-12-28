/* Explore, Today, Elders' Corner and School Eye Kit: language switch, daily card, sharing, checklists, reader, games, printing.
   Nothing typed or ticked here leaves the device. Edited by hand; bump VER in _dev/tools/build_explore.py after a change. */
(function () {
  'use strict';
  var root = document.documentElement, box = document.querySelector('.xp'), LANGS = ['en', 'hi', 'gu'];
  if (!box) return;
  var slug = box.getAttribute('data-slug'), onLang = [];
  function lang() { var l = root.getAttribute('data-sl'); return LANGS.indexOf(l) < 0 ? 'en' : l; }
  function t(a) { return a[LANGS.indexOf(lang())]; }
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    for (k in attrs || {}) {
      if (k === 'on') { for (var ev in attrs.on) n.addEventListener(ev, attrs.on[ev]); }
      else if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    }
    [].concat(kids === undefined ? [] : kids).forEach(function (c) { if (c !== null) n.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c))); });
    return n;
  }
  function all(sel, from) { return [].slice.call((from || document).querySelectorAll(sel)); }
  function icon(c) { return el('span', { 'class': c, 'aria-hidden': 'true' }); }
  function button(label, fn, cls, ic) { return el('button', { type: 'button', 'class': cls === undefined ? 'xp-btn' : cls, on: { click: fn } }, ic ? [icon(ic), ' ' + label] : label); }

  /* ---------- language ---------- */
  function setLang(l) {
    var keep = null, top = 0;
    all('.xp h2,.xp li,.xp>p').some(function (x) { var r = x.getBoundingClientRect(); if (r.height && r.bottom > 140) { keep = x; top = r.top; return true; } });
    root.setAttribute('data-sl', l); root.lang = l;
    try { localStorage.setItem('sg-lang', l); } catch (e) { /* private mode */ }
    paint();
    if (keep && keep.isConnected && window.pageYOffset > 300) { var r = keep.getBoundingClientRect(); if (r.height) window.scrollBy(0, r.top - top); }
  }
  function paint() {
    all('.xp-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === lang())); });
    onLang.forEach(function (f) { f(); }); fit();
  }
  all('.xp-lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-l')); }); });

  /* ---------- share ---------- */
  function wa(text) { window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(text), '_blank', 'noopener'); }
  var HOME = 'https://www.sadbhaavclinic.com/';
  all('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () { var h = document.querySelector('h1 .l-' + lang()) || document.querySelector('h1'); wa(h.textContent.trim() + '\n' + HOME + slug + '.html?lang=' + lang()); });
  });
  all('[data-search]').forEach(function (b) { b.addEventListener('click', function () { var s = document.getElementById('sadbhaav-search-btn'); if (s) s.click(); }); });

  /* ---------- printing one sheet ---------- */
  function printOne(id, margin) {
    var src = document.getElementById(id), old = document.getElementById('xp-print'); if (!src) return; if (old) old.remove();
    var c = src.cloneNode(true), page = document.getElementById('xp-page') || document.head.appendChild(el('style', { id: 'xp-page' }));
    page.textContent = '@media print{@page{size:A4;margin:' + margin + '}}';
    all('input[type=checkbox]', src).forEach(function (x, i) { all('input[type=checkbox]', c)[i].checked = x.checked; });
    var h1 = document.querySelector('h1'), pg = document.querySelector('[data-slug]');
    document.body.appendChild(el('div', { id: 'xp-print', 'class': 'xp-printroot p-' + (pg ? pg.getAttribute('data-slug') : '') }, id === 'page-list' && h1 ? [el('p', { 'class': 'xp-phead' }, (h1.innerText || '').trim()), c] : c));
    document.body.classList.add('xp-printing'); window.print();
  }
  window.addEventListener('afterprint', function () { document.body.classList.remove('xp-printing'); var p = document.getElementById('xp-print'), s = document.getElementById('xp-page'); if (p) p.remove(); if (s) s.remove(); });
  all('[data-print]').forEach(function (b) { b.addEventListener('click', function () { printOne(b.getAttribute('data-print'), b.getAttribute('data-margin') || '10mm'); }); });
  function fit() {
    all('.xp-sheetwrap,.xp-posterwrap').forEach(function (w) {
      var s = w.firstElementChild, room = w.clientWidth - 32; if (!s || room <= 0) return;
      s.style.transform = 'none'; var k = Math.min(1, room / s.offsetWidth); s.style.transform = 'scale(' + k + ')';
      s.style.marginBottom = (s.offsetHeight * (k - 1)) + 'px'; s.style.marginRight = (s.offsetWidth * (k - 1)) + 'px'; s.style.marginLeft = Math.max(0, (room - s.offsetWidth * k) / 2) + 'px';
    });
  }
  window.addEventListener('resize', fit); all('.xp-det').forEach(function (d) { d.addEventListener('toggle', fit); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  /* ---------- checklists: ticks are kept by position on this device ---------- */
  (function () {
    var boxes = all('[data-tick]'); if (!boxes.length) return;
    var KEY = 'xp-ticks-' + slug, saved = get(KEY, {}), prog = document.querySelector('[data-progress]');
    if (prog && prog.getAttribute('data-progress') === 'day') { var today = Math.floor((Date.now() + 198e5) / 864e5); if (saved.d !== today) saved = { d: today }; }   // the day plan starts afresh each morning
    function show() {
      if (!prog) return; var n = boxes.filter(function (b) { return b.checked; }).length;
      prog.querySelector('p').textContent = t(['Ticked: ' + n + ' of ' + boxes.length, 'टिक किए: ' + boxes.length + ' में से ' + n, 'ટિક કર્યા: ' + boxes.length + 'માંથી ' + n]);
      prog.querySelector('i').style.width = (100 * n / boxes.length) + '%';
    }
    // the teacher's list is about one child at a time, so it is not kept
    var keep = !!prog;
    boxes.forEach(function (b) {
      var k = b.getAttribute('data-tick'); b.checked = keep && !!saved[k];
      b.addEventListener('change', function () { if (keep) { if (b.checked) saved[k] = 1; else delete saved[k]; put(KEY, saved); } show(); });
    });
    all('[data-clear]').forEach(function (c) { c.addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); saved = saved.d ? { d: saved.d } : {}; put(KEY, saved); show(); }); });
    onLang.push(show);
  })();

  /* ---------- letters ---------- */
  all('[data-field]').forEach(function (i) {
    i.addEventListener('input', function () {
      all('[data-f="' + i.getAttribute('data-field') + '"]').forEach(function (s) { var v = i.value.trim(); s.textContent = v || new Array(+s.getAttribute('data-blank') + 1).join('_'); }); fit();
    });
  });

  /* ---------- today ---------- */
  (function () {
    var host = document.querySelector('[data-today]'), D = window.TODAY; if (!host || !D) return;
    var full = host.getAttribute('data-today') === 'full', BASE = Date.UTC(2026, 11, 26) / 864e5;
    // the day changes at midnight in India, so that everyone in a family sees the same card
    var now = Math.floor((Date.now() + 198e5) / 864e5), day = now, open = false;
    var m = location.search.match(/[?&]d=(\d{4})-(\d\d)-(\d\d)/);
    if (full && m) { var asked = Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5; if (asked >= BASE && asked <= now) day = asked; }
    function at(list, d) { var n = list.length; return list[(((d - BASE) % n) + n) % n]; }
    function iso(d) { return new Date(d * 864e5).toISOString().slice(0, 10); }
    function human(d) { try { return new Intl.DateTimeFormat({ en: 'en-GB', hi: 'hi-IN-u-nu-latn', gu: 'gu-IN-u-nu-latn' }[lang()], { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(d * 864e5)); } catch (e) { return iso(d); } }
    function url(d) { return HOME + 'today-puzzle-shloka.html?d=' + iso(d) + '&lang=' + lang(); }
    function verse(s) { return lang() === 'gu' ? s[1] : s[0]; }
    function draw() {
      var p = at(D.p, day), s = at(D.s, day), ans = el('p', { 'class': 'xp-ans', role: 'status' }), row;
      host.textContent = '';
      if (full) {
        var prev = button(t(['Day before', 'पिछला दिन', 'આગલો દિવસ']), function () { day--; open = false; draw(); }, 'xp-btn xp-ghost', 'fa-solid fa-chevron-left'), next = button(t(['Next day', 'अगला दिन', 'પછીનો દિવસ']), function () { day++; open = false; draw(); }, 'xp-btn xp-ghost');
        next.disabled = day >= now; prev.disabled = day <= Math.max(BASE, now - 30);
        host.appendChild(el('div', { 'class': 'xp-day' }, [el('b', {}, human(day)), prev, next]));
      } else host.appendChild(el('p', {}, el('b', {}, human(day))));
      var tell = button(open ? t(['Hide the answer', 'उत्तर छिपाएँ', 'જવાબ છુપાવો']) : t(['See the answer', 'उत्तर देखें', 'જવાબ જુઓ']), function () { open = !open; draw(); var b = host.querySelector('[data-ans]'); if (b) b.focus({ preventScroll: true }); });
      tell.setAttribute('data-ans', ''); tell.setAttribute('aria-expanded', String(open)); if (open) ans.textContent = t(p[1]);
      var head = [t(['Puzzle of the day', 'आज की पहेली', 'આજનો કોયડો']), t(['Shloka of the day', 'आज का श्लोक', 'આજનો શ્લોક'])];
      var ptext = '🧩 ' + head[0] + '\n\n' + t(p[0]) + '\n\n' + t(['Answer: ', 'उत्तर: ', 'જવાબ: ']) + url(day), stext = '🪔 ' + head[1] + '\n\n' + verse(s) + '\n\n' + t(s[2]) + '\n(' + t(s[3]) + ')\n\n' + url(day);
      var waL = t(['Send on WhatsApp', 'WhatsApp पर भेजें', 'WhatsApp પર મોકલો']), picL = t(['Save as a picture', 'चित्र बनाकर भेजें', 'ચિત્ર તરીકે મોકલો']);
      function share(text, kind) {
        row = [button(waL, function () { wa(text); }, 'xp-btn xp-wa', 'fa-brands fa-whatsapp')];
        if (full) row.push(button(picL, function () { picture(kind, kind ? head[1] : head[0], kind ? verse(s) : t(p[0]), kind ? t(s[2]) + '\n' + t(s[3]) : t(['Think, then ask for the answer!', 'सोचिए, फिर उत्तर पूछिए!', 'વિચારો, પછી જવાબ પૂછો!'])); }, 'xp-btn', 'fa-solid fa-image'));
        return row;
      }
      var gu = lang() === 'gu', sl = el('div', { 'class': 'xp-sh' }, [el('h3', {}, head[1]), el('p', { 'class': 'xp-v', lang: gu ? 'sa-Gujr' : 'sa' }, verse(s)), el('p', {}, t(s[2])), el('p', { 'class': 'xp-srcl' }, el('a', { href: s[4] + '?lang=' + lang() }, t(s[3]))), el('div', { 'class': 'xp-acts' }, share(stext, 1))]);
      host.appendChild(el('div', { 'class': 'xp-duo' }, [el('div', { 'class': 'xp-pz' }, [el('h3', {}, head[0]), el('p', { 'class': 'xp-q' }, t(p[0])), open ? ans : null, el('div', { 'class': 'xp-acts' }, [tell].concat(share(ptext, 0)))]), sl]));
      if (full && D.w) {
        // a Sanskrit word with one sentence from the Learn Sanskrit course: Devanagari, with roman or Gujarati letters under it
        var w = at(D.w, day), read = lang() === 'en' ? [w[1], w[5]] : gu ? [w[2], w[6]] : null, wh = t(['Sanskrit word of the day', 'आज का संस्कृत शब्द', 'આજનો સંસ્કૃત શબ્દ']);
        var wtext = '📖 ' + wh + '\n\n' + w[0] + (read ? ' (' + read[0] + ')' : '') + '\n' + t(w[3]) + '\n\n' + w[4] + (read ? '\n' + read[1] : '') + '\n' + t(w[7]) + '\n\n' + url(day);
        host.appendChild(el('div', { 'class': 'xp-word' }, [el('div', {}, [el('h3', {}, wh), el('p', { 'class': 'xp-w', lang: 'sa' }, w[0]), read ? el('p', { 'class': 'xp-wr', lang: gu ? 'sa-Gujr' : 'sa-Latn' }, read[0]) : null, el('p', { 'class': 'xp-wm' }, t(w[3]))]),
          el('div', {}, [el('p', { 'class': 'xp-ws', lang: 'sa' }, w[4]), read ? el('p', { 'class': 'xp-wr', lang: gu ? 'sa-Gujr' : 'sa-Latn' }, read[1]) : null, el('p', {}, t(w[7])),
            el('div', { 'class': 'xp-acts' }, [button(waL, function () { wa(wtext); }, 'xp-btn xp-wa', 'fa-brands fa-whatsapp'), el('a', { 'class': 'xp-btn', href: w[8] + '?lang=' + lang() }, t(['Open its lesson', 'इसका पाठ खोलें', 'તેનો પાઠ ખોલો']))])])]));
      }
      if (!full) host.appendChild(el('p', { 'class': 'xp-acts' }, el('a', { href: 'today-puzzle-shloka.html', 'class': 'xp-btn xp-ghost' }, t(['Open the daily page', 'रोज़ का पेज खोलें', 'રોજનું પેજ ખોલો']))));
    }
    function wrap(c, text, w) {
      var out = [];
      text.split('\n').forEach(function (par) { var line = ''; par.split(' ').forEach(function (x) { var y = line ? line + ' ' + x : x; if (line && c.measureText(y).width > w) { out.push(line); line = x; } else line = y; }); out.push(line); });
      return out;
    }
    function picture(kind, title, main, foot) {
      var W = 1080, H = 1350, cv = el('canvas', { width: W, height: H }), c = cv.getContext('2d'), sans = 'Poppins, Roboto, "Noto Sans Gujarati", "Noto Sans Devanagari", "Nirmala UI", sans-serif', serif = '"Noto Serif Gujarati", "Noto Serif Devanagari", "Kohinoor Gujarati", "Kohinoor Devanagari", "Nirmala UI", serif';
      var col = kind ? ['#9B2226', '#FFF6E6', '#6B1418'] : ['#1864AB', '#EEF5FB', '#1E2A36'];
      c.fillStyle = col[1]; c.fillRect(0, 0, W, H); c.fillStyle = col[0]; c.fillRect(0, 0, W, 170); c.fillRect(0, H - 120, W, 120);
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.font = '600 58px ' + sans; c.fillText(title, W / 2, 90);
      c.font = '500 34px ' + sans; c.fillText('sadbhaavclinic.com', W / 2, H - 60);
      var f1 = kind ? serif : sans, size = 66, a, b, h;
      do { size -= 2; c.font = '600 ' + size + 'px ' + f1; a = wrap(c, main, W - 150); c.font = '400 ' + Math.round(size * 0.74) + 'px ' + sans; b = wrap(c, foot, W - 170); h = a.length * size * 1.6 + 60 + b.length * size * 1.18; } while (h > H - 390 && size > 24);
      var y = 170 + (H - 290 - h) / 2 + size * 0.8;
      c.fillStyle = col[2]; c.font = '600 ' + size + 'px ' + f1; a.forEach(function (x) { c.fillText(x, W / 2, y); y += size * 1.6; });
      y += 40; c.fillStyle = '#3A2E27'; c.font = '400 ' + Math.round(size * 0.74) + 'px ' + sans; b.forEach(function (x) { c.fillText(x, W / 2, y); y += size * 1.18; });
      cv.toBlob(function (blob) {
        var name = (kind ? 'shloka-' : 'puzzle-') + iso(day) + '.png', file; try { file = new File([blob], name, { type: 'image/png' }); } catch (e) { file = null; }
        function save() { var a = el('a', { href: URL.createObjectURL(blob), download: name }); document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], text: url(day) }).catch(function (e) { if (e.name !== 'AbortError') save(); }); else save();
      }, 'image/png');
    }
    onLang.push(draw);
  })();

  /* ---------- large-print reader ---------- */
  (function () {
    var R = document.getElementById('reader'); if (!R) return;
    var st = get('xp-reader', { size: 32, theme: 'cream' }), cur = '0', msg = document.getElementById('rd-msg'), own = document.getElementById('rd-own'), ownBox = document.querySelector('.xp-own'), sp = document.querySelector('[data-rd=speak]'), run = 0;
    var S = window.speechSynthesis;
    function look() {
      R.style.setProperty('--rd', st.size + 'px'); R.setAttribute('data-theme', st.theme);
      all('.xp-sw button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-theme') === st.theme)); });
      document.querySelector('[data-rd=less]').disabled = st.size <= 22; document.querySelector('[data-rd=more]').disabled = st.size >= 72; put('xp-reader', st);
    }
    function stop() { run++; if (S) S.cancel(); sp.classList.remove('on'); all('.now', R).forEach(function (x) { x.classList.remove('now'); }); }
    function pick(k) {
      stop(); cur = k; msg.textContent = '';
      all('[data-story]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-story') === k)); });
      all('[data-st]', R).forEach(function (a) { a.hidden = a.getAttribute('data-st') !== k; }); ownBox.hidden = k !== 'own'; if (k === 'own') { fill(); own.focus(); }
    }
    function fill() { var a = R.querySelector('[data-st=own]'); a.textContent = ''; (own.value.trim() || t(['Your text will appear here.', 'आपका पाठ यहाँ दिखेगा।', 'તમારું લખાણ અહીં દેખાશે.'])).split(/\n+/).forEach(function (x) { a.appendChild(el('p', {}, x)); }); }
    own.addEventListener('input', function () { stop(); fill(); });
    all('[data-story]').forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-story')); }); });
    all('.xp-sw button').forEach(function (b) { b.addEventListener('click', function () { st.theme = b.getAttribute('data-theme'); look(); }); });
    all('[data-rd=less],[data-rd=more]').forEach(function (b) { b.addEventListener('click', function () { st.size = Math.max(22, Math.min(72, st.size + (b.getAttribute('data-rd') === 'more' ? 6 : -6))); look(); }); });
    sp.addEventListener('click', function () {
      if (sp.classList.contains('on')) { stop(); return; }
      var art = R.querySelector('[data-st="' + cur + '"]'), parts = all('h2>*,p', art).filter(function (x) { return x.offsetParent !== null && x.textContent.trim(); }), want = lang(), text = art.textContent;
      if (cur === 'own') want = /[\u0a80-\u0aff]/.test(text) ? 'gu' : /[\u0900-\u097f]/.test(text) ? 'hi' : 'en';
      var voice = S && S.getVoices().filter(function (v) { return v.lang.toLowerCase().replace('_', '-').indexOf(want) === 0; }).sort(function (a, b) { return (/IN/i.test(b.lang) ? 1 : 0) - (/IN/i.test(a.lang) ? 1 : 0); })[0];
      if (!voice) { msg.textContent = t(['This device has no voice for this language. You can add one in its text-to-speech settings.', 'इस फ़ोन में इस भाषा की आवाज़ नहीं है। इसे Text-to-speech सेटिंग में जोड़ सकते हैं।', 'આ ફોનમાં આ ભાષાનો અવાજ નથી. તે Text-to-speech સેટિંગમાં ઉમેરી શકાય.']); return; }
      stop(); msg.textContent = ''; sp.classList.add('on'); var me = run, i = 0;
      (function next() {
        if (me !== run) return; all('.now', R).forEach(function (x) { x.classList.remove('now'); });
        if (i >= parts.length) { stop(); return; }
        var x = parts[i++], u = new SpeechSynthesisUtterance(x.textContent); u.voice = voice; u.lang = voice.lang; u.rate = 0.85; u.onend = next; u.onerror = function () { if (me === run) stop(); };
        x.classList.add('now'); S.speak(u);
      })();
    });
    if (S) S.getVoices(); window.addEventListener('pagehide', stop); look(); onLang.push(function () { stop(); msg.textContent = ''; if (cur === 'own') fill(); });
  })();

  /* ---------- memory games ---------- */
  (function () {
    var G = document.getElementById('games'); if (!G) return;
    var THINGS = [['🥭', 'Mango', 'आम', 'કેરી'], ['🍌', 'Banana', 'केला', 'કેળું'], ['🌻', 'Flower', 'फूल', 'ફૂલ'], ['🐄', 'Cow', 'गाय', 'ગાય'], ['🐘', 'Elephant', 'हाथी', 'હાથી'], ['🔔', 'Bell', 'घंटी', 'ઘંટડી'], ['🔑', 'Key', 'चाबी', 'ચાવી'], ['👓', 'Glasses', 'चश्मा', 'ચશ્માં'], ['📖', 'Book', 'किताब', 'પુસ્તક'], ['☕', 'Tea', 'चाय', 'ચા'], ['🚲', 'Cycle', 'साइकिल', 'સાઇકલ'], ['🥥', 'Coconut', 'नारियल', 'નાળિયેર'], ['🦜', 'Parrot', 'तोता', 'પોપટ'], ['🐅', 'Tiger', 'बाघ', 'વાઘ'], ['⌚', 'Watch', 'हाथ-घड़ी', 'કાંડા ઘડિયાળ'], ['🌙', 'Moon', 'चाँद', 'ચાંદો'], ['🍅', 'Tomato', 'टमाटर', 'ટામેટું'], ['🥕', 'Carrot', 'गाजर', 'ગાજર'], ['🧅', 'Onion', 'प्याज़', 'ડુંગળી'], ['🍋', 'Lemon', 'नींबू', 'લીંબુ']];
    var SAY = {
      en: [['A stitch in time', 'saves nine'], ['Many hands', 'make light work'], ['Slow and steady', 'wins the race'], ['Where there is a will,', 'there is a way'], ['As you sow,', 'so shall you reap'], ['Look before', 'you leap'], ['Actions speak', 'louder than words'], ['All that glitters', 'is not gold'], ['Honesty is', 'the best policy'], ['Every cloud', 'has a silver lining'], ['Practice makes', 'a person perfect'], ['Do not count your chickens', 'before they hatch']],
      hi: [['बूँद-बूँद से', 'सागर भरता है'], ['जहाँ चाह', 'वहाँ राह'], ['नाच न जाने', 'आँगन टेढ़ा'], ['दूर के ढोल', 'सुहावने'], ['सब्र का फल', 'मीठा होता है'], ['साँच को', 'आँच नहीं'], ['अधजल गगरी', 'छलकत जाए'], ['जैसी करनी', 'वैसी भरनी'], ['ऊँट के मुँह में', 'जीरा'], ['एकता में', 'बल है'], ['देर आए', 'दुरुस्त आए'], ['अब पछताए होत क्या', 'जब चिड़िया चुग गई खेत']],
      gu: [['ટીપે ટીપે', 'સરોવર ભરાય'], ['ઝાઝા હાથ', 'રળિયામણા'], ['ઉતાવળે', 'આંબા ન પાકે'], ['બોલે તેનાં', 'બોર વેચાય'], ['સંપ ત્યાં', 'જંપ'], ['મન હોય તો', 'માળવે જવાય'], ['ન બોલવામાં', 'નવ ગુણ'], ['ધરમના કામમાં', 'ઢીલ નહીં'], ['વાવો તેવું', 'લણો'], ['જેવો સંગ', 'તેવો રંગ'], ['પાણી પહેલાં', 'પાળ બાંધવી'], ['નાચવું નહીં ને', 'આંગણું વાંકું']] };
    var game = 'pairs', level = get('xp-game-level', {}), timer = 0, left = {};
    var NAMES = { pairs: ['Find the pairs', 'जोड़ी ढूँढें', 'જોડી શોધો'], tray: ['What is missing?', 'क्या गायब है?', 'શું ગાયબ છે?'], list: ['Shopping list', 'बाज़ार की सूची', 'ખરીદીની યાદી'], say: ['Finish the proverb', 'कहावत पूरी करें', 'કહેવત પૂરી કરો'], num: ['Remember the number', 'नंबर याद रखें', 'નંબર યાદ રાખો'] };
    function rnd(n) { return Math.floor(Math.random() * n); }
    function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
    function name(x) { return x[1 + LANGS.indexOf(lang())]; }
    function face(x) { return [x[0], el('small', {}, name(x))]; }
    function lv(k, min, max) { return Math.max(min, Math.min(max, level[k] || min)); }
    function up(k, v) { level[k] = v; put('xp-game-level', level); }
    var AGAIN = ['Play again', 'फिर खेलें', 'ફરી રમો'], READY = ['I am ready', 'मैं तैयार हूँ', 'હું તૈયાર છું'], WELL = ['Well done!', 'बहुत बढ़िया!', 'બહુ સરસ!'];
    function start(k) {
      game = k; clearTimeout(timer); G.textContent = '';
      G.appendChild(el('div', { 'class': 'xp-gtabs', role: 'group' }, Object.keys(NAMES).map(function (g) { var b = button(t(NAMES[g]), function () { start(g); }, ''); b.setAttribute('aria-pressed', String(g === k)); return b; })));
      var say = el('p', { 'class': 'say', role: 'status' }), area = el('div'), foot = el('div', { 'class': 'xp-acts' });
      G.appendChild(el('div', { 'class': 'xp-gbox' }, [say, area, foot]));
      function again() { foot.textContent = ''; foot.appendChild(button(t(AGAIN), function () { start(k); }, 'xp-btn', 'fa-solid fa-rotate-right')); }
      ({ pairs: pairs, tray: tray, list: list, say: proverb, num: number })[k](say, area, foot, again);
    }
    function pairs(say, area, foot, again) {
      var n = lv('pairs', 4, 8), cards = mix(mix(THINGS).slice(0, n).reduce(function (a, x) { return a.concat([x, x]); }, [])), open = [], found = 0, turns = 0, lock = false;
      say.textContent = t(['Open two cards. Find two that are the same.', 'दो कार्ड खोलें। एक जैसे दो ढूँढें।', 'બે કાર્ડ ખોલો. સરખાં બે શોધો.']);
      var grid = el('div', { 'class': 'xp-grid' }); area.appendChild(grid);
      function hide(b) { b.textContent = '?'; b.className = 'back'; b.setAttribute('aria-label', t(['Closed card ', 'बंद कार्ड ', 'બંધ કાર્ડ ']) + b.dataset.i); }
      cards.forEach(function (x, i) {
        var b = el('button', { type: 'button', 'data-i': i + 1, on: { click: function () {
          if (lock || b.className !== 'back') return;
          b.className = ''; b.textContent = ''; b.removeAttribute('aria-label'); face(x).forEach(function (f) { b.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); }); open.push([b, x]);
          if (open.length < 2) return; turns++;
          if (open[0][1] === open[1][1]) {
            open.forEach(function (o) { o[0].className = 'done'; }); open = []; found++;
            if (found === n) { say.textContent = t(WELL) + ' ' + t(['All pairs found in ' + turns + ' turns.', turns + ' बार में सब जोड़ियाँ मिलीं।', turns + ' વારમાં બધી જોડી મળી.']); up('pairs', n < 8 ? n + 2 : 8); again(); }
          } else { lock = true; timer = setTimeout(function () { open.forEach(function (o) { hide(o[0]); }); open = []; lock = false; }, 1600); }
        } } }); hide(b); grid.appendChild(b);
      });
    }
    function choose(area, opts, right, done) {
      var w = el('div', { 'class': 'xp-opts' }); area.appendChild(w);
      opts.forEach(function (o) { w.appendChild(button(o[1], function () { var ok = o[0] === right; all('button', w).forEach(function (b, i) { b.disabled = true; if (opts[i][0] === right) b.className = 'ok'; else if (opts[i] === o) b.className = 'no'; }); done(ok); }, '')); });
    }
    function tray(say, area, foot, again) {
      var n = lv('tray', 4, 8), set = mix(THINGS).slice(0, n), gone = set[rnd(n)], grid = el('div', { 'class': 'xp-grid' }, set.map(function (x) { return el('div', {}, face(x)); }));
      say.textContent = t(['Look at the tray. Take your time, then press the button.', 'थाली को ध्यान से देखें। जल्दी नहीं है, फिर बटन दबाएँ।', 'થાળી ધ્યાનથી જુઓ. ઉતાવળ નથી, પછી બટન દબાવો.']); area.appendChild(grid);
      foot.appendChild(button(t(READY), function () {
        foot.textContent = ''; area.textContent = ''; say.textContent = t(['One thing has been taken away. Which one?', 'एक चीज़ हटा दी गई है। कौन-सी?', 'એક વસ્તુ લઈ લીધી છે. કઈ?']);
        area.appendChild(el('div', { 'class': 'xp-grid' }, mix(set).filter(function (x) { return x !== gone; }).map(function (x) { return el('div', {}, face(x)); })));
        var others = mix(THINGS.filter(function (x) { return set.indexOf(x) < 0; })).slice(0, 3);
        choose(area, mix(others.concat([gone])).map(function (x) { return [x, x[0] + '  ' + name(x)]; }), gone, function (ok) { say.textContent = ok ? t(WELL) : t(['It was: ', 'वह थी: ', 'તે હતી: ']) + name(gone); up('tray', ok ? Math.min(8, n + 1) : Math.max(4, n - 1)); again(); });
      }));
    }
    function list(say, area, foot, again) {
      var n = lv('list', 3, 7), set = mix(THINGS).slice(0, n);
      say.textContent = t(['Read this list aloud. Then press the button.', 'यह सूची ज़ोर से पढ़ें। फिर बटन दबाएँ।', 'આ યાદી મોટેથી વાંચો. પછી બટન દબાવો.']); area.appendChild(el('div', { 'class': 'xp-grid' }, set.map(function (x) { return el('div', {}, face(x)); })));
      foot.appendChild(button(t(READY), function () {
        var got = 0, wrong = 0; foot.textContent = ''; area.textContent = '';
        function tell() { say.textContent = t(['Pick the ' + n + ' things from the list. Found: ' + got, 'सूची की ' + n + ' चीज़ें चुनें। मिलीं: ' + got, 'યાદીની ' + n + ' વસ્તુ પસંદ કરો. મળી: ' + got]); }
        tell();
        area.appendChild(el('div', { 'class': 'xp-grid' }, mix(set.concat(mix(THINGS.filter(function (x) { return set.indexOf(x) < 0; })).slice(0, 12 - n))).map(function (x) {
          var b = el('button', { type: 'button', on: { click: function () {
            if (set.indexOf(x) < 0) { wrong++; b.disabled = true; b.style.opacity = 0.35; return; }
            if (b.className === 'done') return; b.className = 'done'; got++; tell();
            if (got === n) { say.textContent = t(WELL) + ' ' + (wrong ? t(['You found them all.', 'आपने सब ढूँढ लीं।', 'તમે બધી શોધી લીધી.']) : t(['Every one right the first time.', 'सब पहली बार में सही।', 'બધી પહેલી વારમાં સાચી.'])); up('list', wrong ? Math.max(3, n - (wrong > 2 ? 1 : 0)) : Math.min(7, n + 1)); all('button', area).forEach(function (z) { z.disabled = true; }); again(); }
          } } }, face(x)); return b;
        })));
      }));
    }
    function proverb(say, area, foot, again) {
      var L = SAY[lang()], k = lang(); if (!left[k] || !left[k].length) left[k] = mix(L); var x = left[k].pop();
      say.textContent = x[0] + ' ...'; choose(area, mix(mix(L.filter(function (y) { return y !== x; })).slice(0, 2).concat([x])).map(function (y) { return [y, y[1]]; }), x, function (ok) { say.textContent = (ok ? t(WELL) + ' ' : '') + x[0] + ' ' + x[1] + (lang() === 'hi' ? '।' : '.'); again(); });
    }
    function number(say, area, foot, again) {
      var n = lv('num', 3, 8), num = '', typed = ''; while (num.length < n) { var d = String(rnd(10)); if (d !== num.slice(-1)) num += d; }
      say.textContent = t(['Say this number aloud. Then press the button.', 'यह नंबर ज़ोर से बोलें। फिर बटन दबाएँ।', 'આ નંબર મોટેથી બોલો. પછી બટન દબાવો.']); var shown = el('p', { 'class': 'xp-num' }, num); area.appendChild(shown);
      foot.appendChild(button(t(READY), function () {
        foot.textContent = ''; say.textContent = t(['Now press the same number.', 'अब वही नंबर दबाएँ।', 'હવે એ જ નંબર દબાવો.']); shown.textContent = '';
        var pad = el('div', { 'class': 'xp-pad' });
        ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'].forEach(function (d) {
          var b = button(d, function () {
            if (d === '⌫') typed = typed.slice(0, -1); else if (typed.length < n) typed += d; shown.textContent = typed;
            if (typed.length === n) { var ok = typed === num; all('button', pad).forEach(function (z) { z.disabled = true; }); say.textContent = ok ? t(WELL) : t(['It was ', 'नंबर था ', 'નંબર હતો ']) + num; up('num', ok ? Math.min(8, n + 1) : Math.max(3, n - 1)); again(); }
          }, ''); if (d === '⌫') b.setAttribute('aria-label', t(['Rub out', 'मिटाएँ', 'ભૂંસો'])); pad.appendChild(b);
        }); area.appendChild(pad);
      }));
    }
    onLang.push(function () { start(game); });
  })();

  paint();
  window.XP = { el: el, t: t, lang: lang, all: all, button: button, get: get, put: put, wa: wa, onLang: onLang };   // used by js/elders.js
})();
