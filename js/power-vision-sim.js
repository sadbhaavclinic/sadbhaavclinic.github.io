/* Sadbhaav: "See your glasses power" patient vision simulator.
   Enter each eye's sphere, cylinder and axis and your age; see a distance scene and a reading page as an uncorrected eye
   (or with distance or reading glasses) would see them, for the right eye, the left eye or both, in daylight or dim light,
   and the range of distances that are in focus. Drawn scenes and public-domain texts, no images or network.
   Optics (simplified, for patient education):
   - Target demand D (dioptres): 0 for distance, 100/cm for near.
   - Eye meridian errors: S along the axis meridian, S+C 90 degrees away (minus-cylinder form).
   - Accommodation by age: Hofstetter minimum, 15 - 0.25 x age, floor 0.5 D (depth of focus). The eye accommodates
     to put the spherical equivalent in focus, as far as it can.
   - Residual error in each meridian blurs the picture along that meridian (elliptical Gaussian blur); blur scale grows
     about 1.5 times in dim light (larger pupil). Both eyes open: each scene is shown as the clearer eye sees it. */
(function () {
  'use strict';
  var root = document.getElementById('pvs'); if (!root) return;
  var W = 960, H = 600;
  function $(s, r) { return (r || root).querySelector(s); }
  function opts(from, to, step, sel, fmt) {
    var h = '', n = Math.round((to - from) / step);
    for (var i = 0; i <= n; i++) { var v = +(from + i * step).toFixed(2); h += '<option value="' + v + '"' + (v === sel ? ' selected' : '') + '>' + fmt(v) + '</option>'; }
    return h;
  }
  function sgn(v) { return v > 0 ? '+' + v.toFixed(2) : v < 0 ? '\u2212' + Math.abs(v).toFixed(2) : '0.00'; }
  function cylOpts() { var h = '', v; for (var i = 0; i <= 24; i++) { v = -i * 0.25; h += '<option value="' + v + '">' + (v === 0 ? 'None' : sgn(v)) + '</option>'; } return h; }
  function eyeRow(e, name) {
    return '<fieldset class="pvs-eye"><legend>' + name + '</legend>' +
      '<label>SPH<select id="pvs-' + e + 's">' + opts(-20, 10, 0.25, -2, function (v) { return v === 0 ? '0.00 (plano)' : sgn(v); }) + '</select></label>' +
      '<label>CYL<select id="pvs-' + e + 'c">' + cylOpts() + '</select></label>' +
      '<label>AXIS<select id="pvs-' + e + 'a">' + opts(0, 180, 5, 180, function (v) { return v + '\u00b0'; }) + '</select></label></fieldset>';
  }
  root.innerHTML =
    '<div class="pvs-ctl">' + eyeRow('r', 'Right eye (RE / OD)') + eyeRow('l', 'Left eye (LE / OS)') +
    '<div class="pvs-more">' +
    '<label>Age<select id="pvs-g">' + opts(5, 90, 1, 30, function (v) { return v + ' years'; }) + '</select></label>' +
    '<label>Reading at<select id="pvs-d"><option value="33">33 cm (phone)</option><option value="40" selected>40 cm (book)</option><option value="50">50 cm (tablet)</option><option value="65">65 cm (computer)</option></select></label>' +
    '<label>Reading sample<select id="pvs-lang"><option value="en">English (Tagore)</option><option value="gu">\u0a97\u0ac1\u0a9c\u0ab0\u0abe\u0aa4\u0ac0 (Narsinh Mehta)</option><option value="hi">\u0939\u093f\u0902\u0926\u0940 (Kabir)</option></select></label>' +
    '<label>Light<select id="pvs-light"><option value="day">Daylight</option><option value="dim">Dim light or night</option></select></label>' +
    '</div></div>' +
    '<div class="pvs-mode" role="radiogroup" aria-label="Which eye">' +
    '<span>Look with:</span><label><input type="radio" name="pvs-e" value="both" checked> Both eyes</label><label><input type="radio" name="pvs-e" value="r"> Right eye</label><label><input type="radio" name="pvs-e" value="l"> Left eye</label></div>' +
    '<div class="pvs-mode" role="radiogroup" aria-label="Glasses">' +
    '<span>Wearing:</span><label><input type="radio" name="pvs-m" value="none" checked> No glasses</label>' +
    '<label><input type="radio" name="pvs-m" value="dist"> Distance glasses</label>' +
    '<label id="pvs-rd-l"><input type="radio" name="pvs-m" value="read"> Reading glasses</label>' +
    '<label id="pvs-pr-l"><input type="radio" name="pvs-m" value="prog"> Bifocal or progressive</label></div>' +
    '<p class="pvs-sum" id="pvs-sum" aria-live="polite"></p>' +
    '<div class="pvs-range"><p class="pvs-rt"><strong>In focus</strong> <span id="pvs-rtxt"></span></p><div class="pvs-bar" id="pvs-bar" aria-hidden="true"></div></div>' +
    '<div class="pvs-views">' +
    '<figure><figcaption>Far away <span id="pvs-fl"></span></figcaption><div class="pvs-cmp"><canvas id="pvs-far" width="' + W + '" height="' + H + '" role="img" aria-label="Distance scene: lake, hills, bus and road sign"></canvas><canvas class="pvs-top" id="pvs-farc" width="' + W + '" height="' + H + '" aria-hidden="true"></canvas><input type="range" class="pvs-split" min="0" max="100" value="0" aria-label="Drag to compare with clear vision (far)"></div></figure>' +
    '<figure><figcaption>Reading <span id="pvs-nl"></span></figcaption><div class="pvs-cmp"><canvas id="pvs-near" width="' + W + '" height="' + H + '" role="img" aria-label="Reading page"></canvas><canvas class="pvs-top" id="pvs-nearc" width="' + W + '" height="' + H + '" aria-hidden="true"></canvas><input type="range" class="pvs-split" min="0" max="100" value="0" aria-label="Drag to compare with clear vision (reading)"></div></figure>' +
    '</div>' +
    '<p class="pvs-hold"><span class="pvs-tip">Drag the slider under each picture to compare with clear vision.</span> <button type="button" class="pvs-btn pvs-ghost" id="pvs-reset">Reset</button></p>';

  /* ---------- drawn scenes ---------- */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function tree(c, x, y, h, col) {
    c.fillStyle = '#5b3a1e'; c.fillRect(x - h * 0.04, y - h * 0.35, h * 0.08, h * 0.35);
    c.fillStyle = col; c.beginPath(); c.arc(x, y - h * 0.55, h * 0.28, 0, 7); c.arc(x - h * 0.17, y - h * 0.42, h * 0.2, 0, 7); c.arc(x + h * 0.17, y - h * 0.42, h * 0.2, 0, 7); c.fill();
  }
  function drawFar() {
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d'), r = rng(7);
    var g = c.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, '#5aa6e6'); g.addColorStop(1, '#cfe8f7'); c.fillStyle = g; c.fillRect(0, 0, W, 320);
    c.fillStyle = '#fff3b0'; c.beginPath(); c.arc(800, 80, 38, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.9)'; [[150, 70], [420, 50], [620, 110]].forEach(function (p) { for (var i = 0; i < 4; i++) { c.beginPath(); c.arc(p[0] + i * 26, p[1] + (i % 2) * 6, 20 + (i % 2) * 6, 0, 7); c.fill(); } });
    c.strokeStyle = '#333'; c.lineWidth = 2; [[300, 120], [325, 110], [345, 125]].forEach(function (p) { c.beginPath(); c.moveTo(p[0] - 8, p[1] - 4); c.quadraticCurveTo(p[0] - 3, p[1] - 8, p[0], p[1]); c.quadraticCurveTo(p[0] + 3, p[1] - 8, p[0] + 8, p[1] - 4); c.stroke(); });
    function hills(base, amp, col, seed) { var rr = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 330); for (var x = 0; x <= W; x += 40) c.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(x / 90 + seed)) - rr() * amp * 0.4); c.lineTo(W, 330); c.fill(); }
    hills(220, 90, '#7d8fb3', 3); hills(260, 60, '#5f7f73', 11);
    c.fillStyle = '#3f8fc9'; c.fillRect(0, 300, W, 80);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; for (var i = 0; i < 40; i++) { var x = r() * W, y = 305 + r() * 70; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14 + r() * 20, y); c.stroke(); }
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(520, 345); c.lineTo(560, 345); c.lineTo(550, 355); c.lineTo(528, 355); c.fill(); c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(540, 343); c.lineTo(540, 318); c.lineTo(558, 340); c.fill();
    c.fillStyle = '#6fae4f'; c.fillRect(0, 375, W, 225);
    c.fillStyle = '#8a8f96'; c.beginPath(); c.moveTo(380, 600); c.lineTo(470, 378); c.lineTo(500, 378); c.lineTo(700, 600); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([22, 18]); c.beginPath(); c.moveTo(485, 380); c.lineTo(540, 600); c.stroke(); c.setLineDash([]);
    for (i = 0; i < 9; i++) tree(c, 40 + i * 42 + r() * 10, 390 + r() * 10, 70 + r() * 20, i % 2 ? '#2f6b34' : '#3d7d3a');
    for (i = 0; i < 6; i++) tree(c, 740 + i * 40, 392, 60 + r() * 25, i % 2 ? '#2f6b34' : '#46883f');
    c.fillStyle = '#f4e3c3'; c.fillRect(600, 330, 80, 50); c.fillStyle = '#b5452f'; c.beginPath(); c.moveTo(592, 332); c.lineTo(640, 300); c.lineTo(688, 332); c.fill();
    c.fillStyle = '#5b3a1e'; c.fillRect(632, 352, 16, 28); c.fillStyle = '#9fd3f0'; c.fillRect(610, 342, 14, 12); c.fillRect(656, 342, 14, 12);
    // bus
    c.fillStyle = '#e8a317'; c.fillRect(170, 430, 230, 95); c.fillStyle = '#a7d8f2'; for (i = 0; i < 5; i++) c.fillRect(182 + i * 42, 442, 34, 30);
    c.fillStyle = '#c0392b'; c.fillRect(170, 485, 230, 8);
    c.fillStyle = '#222'; c.beginPath(); c.arc(215, 527, 16, 0, 7); c.arc(355, 527, 16, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.fillRect(250, 497, 82, 22); c.fillStyle = '#111'; c.font = 'bold 15px Arial, sans-serif'; c.textAlign = 'center'; c.fillText('GJ 01 EY 2026', 291, 514);
    c.fillStyle = '#111'; c.fillRect(176, 418, 100, 12); c.fillStyle = '#ffd54f'; c.font = 'bold 11px Arial, sans-serif'; c.fillText('ROUTE 25 LAKE', 226, 428);
    // road sign
    c.fillStyle = '#555'; c.fillRect(760, 430, 8, 150);
    c.fillStyle = '#1b7a3e'; c.fillRect(640, 400, 250, 110); c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(646, 406, 238, 98);
    c.fillStyle = '#fff'; c.textAlign = 'left'; c.font = 'bold 30px Arial, sans-serif'; c.fillText('LAKE VIEW', 662, 442);
    c.font = 'bold 21px Arial, sans-serif'; c.fillText('Station   3 km', 662, 472); c.font = 'bold 15px Arial, sans-serif'; c.fillText('Market  5 km  →', 662, 495);
    // flowers
    for (i = 0; i < 60; i++) { c.fillStyle = ['#ffd54f', '#ff8a80', '#fff', '#ce93d8'][i % 4]; c.beginPath(); c.arc(r() * 360, 540 + r() * 60, 3, 0, 7); c.fill(); }
    return cv;
  }
  var SAMPLES = {
    en: { f: 'Georgia, serif', t: 'Gitanjali 35', a: 'Rabindranath Tagore, 1912', L: ['Where the mind is without fear and the head is held high;', 'Where knowledge is free;',
      'Where the world has not been broken up into fragments by narrow domestic walls;', 'Where words come out from the depth of truth;',
      'Where tireless striving stretches its arms towards perfection;', 'Where the clear stream of reason has not lost its way into the dreary desert sand of dead habit;',
      'Where the mind is led forward by thee into ever-widening thought and action —', 'Into that heaven of freedom, my Father, let my country awake.'],
      ps: 'PRINT SIZES', p: ['Large print', 'Book print', 'Newspaper', 'Medicine label'], q: 'the quick brown fox' },
    gu: { f: '"Noto Sans Gujarati", Shruti, "Gujarati Sangam MN", sans-serif', t: 'વૈષ્ણવ જન તો', a: 'નરસિંહ મહેતા (15મી સદી)',
      L: ['વૈષ્ણવ જન તો તેને કહીએ, જે પીડ પરાઈ જાણે રે;', 'પર દુઃખે ઉપકાર કરે તોયે, મન અભિમાન ન આણે રે.',
          'સકળ લોકમાં સહુને વંદે, નિંદા ન કરે કેની રે;', 'વાચ કાછ મન નિશ્ચળ રાખે, ધન ધન જનની તેની રે.',
          'સમદ્રષ્ટિ ને તૃષ્ણા ત્યાગી, પરસ્ત્રી જેને માત રે;', 'જિહ્વા થકી અસત્ય ન બોલે, પરધન નવ ઝાલે હાથ રે.', '', ''],
      ps: 'અક્ષરનું કદ', p: ['મોટા અક્ષર', 'પુસ્તકના અક્ષર', 'છાપાના અક્ષર', 'દવાના લેબલના અક્ષર'], q: 'આંખની સંભાળ રાખો' },
    hi: { f: '"Noto Sans Devanagari", Mangal, "Kohinoor Devanagari", sans-serif', t: 'कबीर के दोहे', a: 'संत कबीर (15वीं सदी)',
      L: ['बुरा जो देखन मैं चला, बुरा न मिलिया कोय।', 'जो दिल खोजा आपना, मुझसे बुरा न कोय॥',
          'ऐसी वाणी बोलिए, मन का आपा खोय।', 'औरन को शीतल करे, आपहुं शीतल होय॥',
          'धीरे-धीरे रे मना, धीरे सब कुछ होय।', 'माली सींचे सौ घड़ा, ऋतु आए फल होय॥', '', ''],
      ps: 'अक्षरों का आकार', p: ['बड़े अक्षर', 'किताब के अक्षर', 'अख़बार के अक्षर', 'दवा के लेबल के अक्षर'], q: 'आँखों का ध्यान रखें' }
  };
  function wrap(c, text, x, y, maxW, lh) {
    if (!text) return y;
    var words = text.split(' '), line = '';
    for (var i = 0; i < words.length; i++) { var t = line ? line + ' ' + words[i] : words[i]; if (c.measureText(t).width > maxW && line) { c.fillText(line, x, y); y += lh; line = words[i]; } else line = t; }
    c.fillText(line, x, y); return y + lh;
  }
  function drawNear(portrait, lang) {
    var S = SAMPLES[lang] || SAMPLES.en, F = S.f, w = portrait ? 480 : W, h = portrait ? 640 : H;
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d');
    c.fillStyle = '#d9cbb0'; c.fillRect(0, 0, w, h); c.fillStyle = '#fffdf6'; c.fillRect(20, 16, w - 40, h - 32);
    if (!portrait) { c.fillStyle = 'rgba(0,0,0,.06)'; c.fillRect(w / 2 - 2, 16, 4, h - 32); }
    c.fillStyle = '#222'; c.textAlign = 'left'; var x = portrait ? 40 : 70, mw = portrait ? w - 80 : w / 2 - 100, y = portrait ? 58 : 70, i;
    c.font = 'bold 34px ' + F; c.fillText(S.t, x, y); y += 28;
    c.font = (lang === 'en' ? 'italic ' : '') + '17px ' + F; c.fillStyle = '#555'; c.fillText(S.a, x, y); y += 38; c.fillStyle = '#222';
    c.font = '22px ' + F; for (i = 0; i < 3; i++) y = wrap(c, S.L[i], x, y, mw, 30) + 4;
    c.font = '16px ' + F; for (i = 3; i < 6; i++) y = wrap(c, S.L[i], x, y, mw, 23) + 3;
    if (!portrait) { x = w / 2 + 30; y = 70; } else y += 4;
    c.font = '13px ' + F; for (i = 6; i < 8; i++) y = wrap(c, S.L[i], x, y, mw, 18) + (S.L[i] ? 3 : 0);
    y += 16; c.fillStyle = '#666'; c.font = 'bold 12px ' + (lang === 'en' ? 'Arial, sans-serif' : F); c.fillText(S.ps, x, y); y += 24; c.fillStyle = '#222';
    [22, 16, 13, 10].forEach(function (sz, j) { c.font = sz + 'px ' + F; c.fillText(S.p[j] + ': ' + S.q, x, y); y += sz + 12; });
    if (portrait) return cv;
    c.fillStyle = '#222'; c.fillRect(x + 40, y + 6, 190, 170); c.fillStyle = '#e8f5e9'; c.fillRect(x + 50, y + 16, 170, 150);
    c.fillStyle = '#25a35a'; c.fillRect(x + 50, y + 16, 170, 24); c.fillStyle = '#fff'; c.font = 'bold 12px Arial, sans-serif'; c.fillText('Family group', x + 58, y + 33);
    c.fillStyle = '#fff'; c.fillRect(x + 58, y + 50, 140, 40); c.fillStyle = '#222'; c.font = '12px Arial, sans-serif'; c.fillText('Eye check-up on', x + 64, y + 66); c.fillText('Saturday at 10:30', x + 64, y + 82);
    c.fillStyle = '#dcf8c6'; c.fillRect(x + 80, y + 100, 130, 24); c.fillStyle = '#222'; c.fillText('Okay, see you!', x + 88, y + 116);
    return cv;
  }

  /* ---------- elliptical Gaussian blur ---------- */
  function boxes(sigma) { var n = 3, wI = Math.sqrt(12 * sigma * sigma / n + 1), wl = Math.floor(wI); if (wl % 2 === 0) wl--; var wu = wl + 2, m = Math.round((12 * sigma * sigma - n * wl * wl - 4 * n * wl - 3 * n) / (-4 * wl - 4)), s = []; for (var i = 0; i < n; i++) s.push(i < m ? wl : wu); return s; }
  function passH(a, b, w, h, r) {
    var inv = 1 / (r + r + 1);
    for (var y = 0; y < h; y++) { var base = y * w * 4;
      for (var ch = 0; ch < 4; ch++) { var sum = 0, k;
        for (k = -r; k <= r; k++) sum += a[base + Math.min(w - 1, Math.max(0, k)) * 4 + ch];
        for (var x = 0; x < w; x++) { b[base + x * 4 + ch] = sum * inv; sum += a[base + Math.min(w - 1, x + r + 1) * 4 + ch] - a[base + Math.max(0, x - r) * 4 + ch]; } } }
  }
  function passV(a, b, w, h, r) {
    var inv = 1 / (r + r + 1), st = w * 4;
    for (var x = 0; x < w; x++) for (var ch = 0; ch < 4; ch++) { var col = x * 4 + ch, sum = 0, k;
      for (k = -r; k <= r; k++) sum += a[Math.min(h - 1, Math.max(0, k)) * st + col];
      for (var y = 0; y < h; y++) { b[y * st + col] = sum * inv; sum += a[Math.min(h - 1, y + r + 1) * st + col] - a[Math.max(0, y - r) * st + col]; } }
  }
  function gauss(data, w, h, sx, sy) {
    var a = new Float32Array(data), b = new Float32Array(a.length), bx = sx > 0.3 ? boxes(sx) : null, by = sy > 0.3 ? boxes(sy) : null, t;
    for (var i = 0; i < 3; i++) {
      if (bx) { passH(a, b, w, h, (bx[i] - 1) >> 1); t = a; a = b; b = t; }
      if (by) { passV(a, b, w, h, (by[i] - 1) >> 1); t = a; a = b; b = t; }
    }
    for (i = 0; i < data.length; i++) data[i] = a[i];
  }
  function blurAniso(src, sx, sy, deg) {
    var w = src.width, h = src.height, out = document.createElement('canvas'); out.width = w; out.height = h; var o = out.getContext('2d');
    if (sx < 0.3 && sy < 0.3) { o.drawImage(src, 0, 0); return out; }
    var k = (sx > 9 || sy > 9) ? 0.5 : 1, d = ((deg % 180) + 180) % 180;
    if (d === 0 || d === 90) { // axis-aligned: blur in place (edges clamp)
      var tw = Math.round(w * k), th = Math.round(h * k), t = document.createElement('canvas'); t.width = tw; t.height = th; var tc = t.getContext('2d');
      tc.drawImage(src, 0, 0, tw, th); var im = tc.getImageData(0, 0, tw, th);
      if (d === 0) gauss(im.data, tw, th, sx * k, sy * k); else gauss(im.data, tw, th, sy * k, sx * k);
      tc.putImageData(im, 0, 0); o.drawImage(t, 0, 0, w, h); return out;
    }
    var D = Math.ceil(Math.sqrt(w * w + h * h)) + 40, n = Math.round(D * k), E = D;
    var wk = document.createElement('canvas'); wk.width = n; wk.height = n; var c = wk.getContext('2d');
    c.save(); c.translate(n / 2, n / 2); c.rotate(-deg * Math.PI / 180); c.scale(k, k);
    // extend the edge pixels outwards so the padding does not bleed into the picture
    c.drawImage(src, 0, 0, w, 1, -w / 2, -E, w, E - h / 2); c.drawImage(src, 0, h - 1, w, 1, -w / 2, h / 2, w, E);
    c.drawImage(src, 0, 0, 1, h, -E, -h / 2, E - w / 2, h); c.drawImage(src, w - 1, 0, 1, h, w / 2, -h / 2, E, h);
    c.drawImage(src, 0, 0, 1, 1, -E, -E, E - w / 2, E - h / 2); c.drawImage(src, w - 1, 0, 1, 1, w / 2, -E, E, E - h / 2);
    c.drawImage(src, 0, h - 1, 1, 1, -E, h / 2, E - w / 2, E); c.drawImage(src, w - 1, h - 1, 1, 1, w / 2, h / 2, E, E);
    c.drawImage(src, -w / 2, -h / 2); c.restore();
    var img = c.getImageData(0, 0, n, n); gauss(img.data, n, n, sx * k, sy * k); c.putImageData(img, 0, 0);
    o.save(); o.translate(w / 2, h / 2); o.rotate(deg * Math.PI / 180); o.scale(1 / k, 1 / k); o.drawImage(wk, -n / 2, -n / 2); o.restore();
    return out;
  }

  /* ---------- optics ---------- */
  function amp(age) { return Math.max(0.5, 15 - 0.25 * age); }
  function addFor(age) { return age < 40 ? 0 : age < 45 ? 1 : age < 50 ? 1.5 : age < 55 ? 2 : 2.5; }
  function va(b) { return b <= 0.25 ? '6/6' : b <= 0.5 ? '6/9' : b <= 0.75 ? '6/12' : b <= 1 ? '6/18' : b <= 1.5 ? '6/24' : b <= 2 ? '6/36' : b <= 3 ? '6/60' : 'worse than 6/60'; }
  function word(b) { return b <= 0.4 ? 'clear' : b <= 1 ? 'slightly blurred' : b <= 2.5 ? 'blurred' : 'very blurred'; }
  function view(e, D, age) {
    var S = e.S, C = e.C, M = S + C / 2, A = amp(age), need = D + M, acc = Math.min(Math.max(need, 0), A);
    var rM = need - acc, J = C / 2;
    return { r1: D + S - acc, r2: D + S + C - acc, ax: e.ax, B: Math.sqrt(rM * rM + J * J), effort: acc > 1 && acc > A * 2 / 3 };
  }
  function range(e, age) { // vergences (D) that look sharp: blur strength <= 0.5 D
    var M = e.S + e.C / 2, J = Math.abs(e.C / 2), A = amp(age), tol = J >= 0.5 ? -1 : Math.sqrt(0.25 - J * J);
    if (tol < 0) return null;
    var lo = Math.max(0, -M - tol), hi = A - M + tol; return hi < lo || hi <= 0 ? null : [lo, Math.min(hi, 10)];
  }
  function eye(id) { return { S: +$('#pvs-' + id + 's').value, C: +$('#pvs-' + id + 'c').value, ax: +$('#pvs-' + id + 'a').value }; }
  function worn(e, m, add, near) {
    if (m === 'dist' || (m === 'prog' && !near)) return { S: 0, C: 0, ax: e.ax };
    if (m === 'read' || m === 'prog') return { S: -add, C: 0, ax: e.ax };
    return e;
  }
  var K = 2.4, FAR = drawFar(), portrait = root.clientWidth < 600, lang = 'en', NEAR = drawNear(portrait, lang), cache = {};
  function sizeNear() { ['#pvs-near', '#pvs-nearc'].forEach(function (s) { var cv = $(s); cv.width = NEAR.width; cv.height = NEAR.height; }); }
  sizeNear();
  window.addEventListener('resize', function () { var p = root.clientWidth < 600; if (p !== portrait) { portrait = p; NEAR = drawNear(p, lang); cache = {}; sizeNear(); update(); } });
  function shade(c, w, h, dim, near) { if (dim) { c.fillStyle = near ? 'rgba(20,15,5,.38)' : 'rgba(5,15,45,.45)'; c.fillRect(0, 0, w, h); } }
  function render(id, src, v, dim) {
    var k = dim ? K * 1.5 : K, key = id + src.width + lang + [v.r1, v.r2, v.ax, dim].join('|');
    var cv = $('#' + id), c = cv.getContext('2d');
    if (!cache[key]) { if (Object.keys(cache).length > 40) cache = {}; cache[key] = blurAniso(src, Math.min(30, k * Math.abs(v.r1)), Math.min(30, k * Math.abs(v.r2)), 180 - v.ax); }
    c.drawImage(cache[key], 0, 0); shade(c, cv.width, cv.height, dim, id === 'pvs-near');
    var top = $('#' + id + 'c'), tc = top.getContext('2d'); tc.drawImage(src, 0, 0); shade(tc, top.width, top.height, dim, id === 'pvs-near');
  }
  function fmtD(D) { if (D <= 0.17) return 'far away'; var cm = 100 / D; return cm >= 100 ? (cm / 100).toFixed(cm >= 300 ? 0 : 1).replace('.0', '') + ' m' : Math.round(cm) + ' cm'; }
  function pos(D) { if (D <= 0.17) return 100; var cm = Math.max(10, 100 / D); return Math.min(92, Math.log(cm / 10) / Math.log(60) * 92); }
  function bar(ranges) {
    var h = '<span class="pvs-tick pvs-t0" style="left:0">10 cm</span>', ticks = [[33, 'phone'], [65, 'computer'], [300, 'TV']];
    ticks.forEach(function (t) { h += '<span class="pvs-tick" style="left:' + pos(100 / t[0]) + '%">' + t[1] + '</span>'; });
    h += '<span class="pvs-tick pvs-t1" style="left:100%">far away</span>';
    ranges.forEach(function (r) { var a = pos(r[1]), b = pos(r[0]); h += '<span class="pvs-ok" style="left:' + a + '%;width:' + Math.max(1.5, b - a) + '%"></span>'; });
    $('#pvs-bar').innerHTML = h;
    if (!ranges.length) return 'nothing is fully sharp at any distance with this power.';
    return ranges.map(function (r) { return r[0] <= 0.17 ? 'from ' + fmtD(r[1]) + ' to far away' : 'from ' + fmtD(r[1]) + ' to ' + fmtD(r[0]); }).join(', and ') + '.';
  }
  function merge(rs) { rs = rs.filter(Boolean).sort(function (a, b) { return a[0] - b[0]; }); var out = []; rs.forEach(function (r) { var l = out[out.length - 1]; if (l && r[0] <= l[1]) l[1] = Math.max(l[1], r[1]); else out.push(r.slice()); }); return out; }
  function update() {
    var age = +$('#pvs-g').value, cm = +$('#pvs-d').value, dim = $('#pvs-light').value === 'dim', add = addFor(age);
    var m = (root.querySelector('input[name="pvs-m"]:checked') || {}).value || 'none', which = (root.querySelector('input[name="pvs-e"]:checked') || {}).value || 'both';
    $('#pvs-rd-l').style.display = add ? '' : 'none'; $('#pvs-pr-l').style.display = add ? '' : 'none';
    if ((m === 'read' || m === 'prog') && !add) { m = 'dist'; root.querySelector('input[value="dist"]').checked = true; }
    var nl = $('#pvs-lang').value; if (nl !== lang) { lang = nl; NEAR = drawNear(portrait, lang); sizeNear(); }
    var eyes = which === 'both' ? ['r', 'l'] : [which], best = function (D, near) {
      return eyes.map(function (id) { return view(worn(eye(id), m, add, near), D, age); }).sort(function (a, b) { return a.B - b.B; })[0];
    };
    var f = best(0, false), n = best(100 / cm, true), dm = dim ? 1.5 : 1;
    render('pvs-far', FAR, f, dim); render('pvs-near', NEAR, n, dim);
    $('#pvs-fl').textContent = '(' + word(f.B * dm) + ', roughly ' + va(f.B * dm) + ')';
    $('#pvs-nl').textContent = 'at ' + cm + ' cm (' + word(n.B * dm) + (n.effort && n.B <= 1 ? ', with effort' : '') + ')';
    var rs = [];
    eyes.forEach(function (id) { var e = eye(id); if (m === 'prog') { rs.push(range(worn(e, m, add, false), age)); rs.push(range(worn(e, m, add, true), age)); } else rs.push(range(worn(e, m, add), age)); });
    $('#pvs-rtxt').textContent = (which === 'both' ? 'with both eyes, ' : 'with this eye, ') + bar(merge(rs));
    // explanation
    var R = eye('r'), L = eye('l'), parts = [];
    if (m === 'none') {
      var list = which === 'both' ? [R, L] : [eye(which)], Ms = list.map(function (e) { return e.S + e.C / 2; }), Mx = which === 'both' ? (Math.abs(Ms[0]) >= Math.abs(Ms[1]) ? Ms[0] : Ms[1]) : Ms[0];
      var kind = function (M) { return M <= -0.5 ? 'short-sighted' : M >= 0.5 ? 'long-sighted' : 'close to normal'; };
      if (which === 'both' && Math.abs(Ms[0] - Ms[1]) >= 0.5) parts.push('Right eye: ' + kind(Ms[0]) + '. Left eye: ' + kind(Ms[1]) + '.');
      if (Mx <= -0.5) parts.push('Short-sighted (myopia): far objects are blurred, near things are clearer' + (Mx < -2.5 ? ', but only when held about ' + Math.round(100 / -Mx) + ' cm away or closer' : '') + '.');
      else if (Mx >= 0.5) parts.push('Long-sighted (hypermetropia): the eye has to focus harder to see clearly, ' + (amp(age) > Mx + 100 / cm ? 'which a young eye can often do, but it can cause tired eyes and headaches.' : 'and at ' + age + ' it cannot focus enough, so reading blurs first.'));
      if (list.some(function (e) { return e.C <= -0.75; })) parts.push('Astigmatism: lines in one direction look more blurred than others, at every distance.');
      if (which === 'both' && Math.abs(Ms[0] - Ms[1]) >= 1.5) parts.push('Your two eyes differ by ' + Math.abs(Ms[0] - Ms[1]).toFixed(2) + ' D, so with both eyes open the clearer eye does most of the work. ' + (age < 18 ? 'A child with this difference needs an eye check for a lazy eye (amblyopia).' : (age >= 40 && Math.min(Math.abs(Ms[0]), Math.abs(Ms[1])) < 0.5 && Math.min(Ms[0], Ms[1]) <= -1 && Math.min(Ms[0], Ms[1]) >= -3 ? 'This works like natural monovision: one eye sees far and the other reads, which is why some people over 40 read without glasses.' : '')));
      if (age >= 40) parts.push('At ' + age + ', near focusing is weaker (presbyopia): reading needs about +' + add.toFixed(2) + ' extra.');
      if (!parts.length) parts.push('This power is small: most people see well without glasses.');
    } else if (m === 'dist') parts.push(add && n.B > 0.4 ? 'Distance glasses make far away clear. At ' + age + ', reading still needs about +' + add.toFixed(2) + ' extra: reading glasses, bifocals or progressives.' : 'With the right glasses, far and near are both clear.');
    else if (m === 'read') parts.push('Reading glasses (your distance power plus about +' + add.toFixed(2) + ') make print clear, but far away blurs through them. That is why people look over them, or choose bifocals or progressives.');
    else parts.push('Bifocals and progressives have your distance power at the top and the reading power (+' + add.toFixed(2) + ') at the bottom: look straight ahead for distance and down to read.');
    if (dim) parts.push('In dim light the pupil opens wider, so the same power blurs more: this is why night driving feels harder.');
    $('#pvs-sum').textContent = parts.join(' ');
  }
  var pend; function later() { clearTimeout(pend); pend = setTimeout(update, 30); }
  Array.prototype.forEach.call(root.querySelectorAll('select,input[type=radio]'), function (e) { e.addEventListener('change', later); });
  Array.prototype.forEach.call(root.querySelectorAll('.pvs-split'), function (r) {
    function set() { r.parentNode.querySelector('.pvs-top').style.clipPath = 'inset(0 ' + (100 - r.value) + '% 0 0)'; }
    r.addEventListener('input', set); set();
  });
  // left eye follows the right eye until the person changes it
  var lTouched = false;
  ['s', 'c', 'a'].forEach(function (k) {
    $('#pvs-l' + k).addEventListener('change', function () { lTouched = true; });
    $('#pvs-r' + k).addEventListener('change', function () { if (!lTouched) $('#pvs-l' + k).value = $('#pvs-r' + k).value; });
  });
  $('#pvs-reset').addEventListener('click', function () {
    ['r', 'l'].forEach(function (e) { $('#pvs-' + e + 's').value = '-2'; $('#pvs-' + e + 'c').value = '0'; $('#pvs-' + e + 'a').value = '180'; });
    lTouched = false; $('#pvs-g').value = '30'; $('#pvs-d').value = '40'; $('#pvs-light').value = 'day'; $('#pvs-lang').value = 'en';
    root.querySelector('input[value="none"]').checked = true; root.querySelector('input[value="both"]').checked = true;
    Array.prototype.forEach.call(root.querySelectorAll('.pvs-split'), function (r) { r.value = 0; r.dispatchEvent(new Event('input')); });
    update();
  });
  update();
})();
