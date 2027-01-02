/* "Where will I need glasses?" picture guide for each lens type (iol-vision-simulator.html, #glasses).
   Original drawings. N = usually no glasses, S = sometimes, G = usually glasses.
   The DATA block is plain JSON: _dev/tools/build_iol_glasses.py reads it to write the comparison table.
   Gujarati and Hindi: js/iol-glasses-gu.js and -hi.js set window.IOLG_T (English text -> translation) before this file.
   They are written by _dev/tools/build_iol_glasses_langs.py from _dev/work/iol-glasses-langs.json. Change English text here
   and the same text there together; any text without a translation is listed in IOLG.missing. */
(function () {
  'use strict';
  var DATA = /*json*/{
    "tasks": [
      ["day", "far", "Driving by day", "Road and signs"],
      ["night", "far", "Driving at night", "Road and headlights"],
      ["tv", "far", "Watching TV", "From the sofa"],
      ["bus", "far", "Reading a bus board", "Across the road"],
      ["dash", "mid", "Car speedometer", "About 70 cm"],
      ["comp", "mid", "Computer", "About 60 cm"],
      ["cook", "mid", "Cooking", "At the stove"],
      ["mirror", "mid", "Mirror", "Shaving, bindi, hair"],
      ["phone", "near", "Phone messages", "About 40 cm"],
      ["news", "near", "Newspaper", "About 40 cm"],
      ["med", "near", "Medicine label", "Very small print"],
      ["needle", "near", "Threading a needle", "Very fine work"]
    ],
    "lenses": {
      "mono": {"n": "Monofocal (standard)", "s": "Monofocal", "r": "NNNNSSSSGGGG",
        "sum": "Set for distance, as is usual: clear far away, a little soft at arm’s length, and glasses for reading.",
        "night": "The fewest halos and glare of all the lens types.",
        "mind": "Less often, the lens is set for near on purpose, for example for someone who has always been short-sighted and likes to read without glasses. Then it is the other way round: reading is clear, and driving and TV need glasses.",
        "notes": {"comp": "Many people use glasses for long computer work."}},
      "monoplus": {"n": "Advanced (enhanced) monofocal", "s": "Advanced monofocal", "r": "NNNNNSNNGGGG",
        "sum": "Clear far away, and better at arm’s length than a standard monofocal. Reading still needs glasses.",
        "night": "Much like a standard monofocal: few halos.",
        "mind": "The gain is at arm’s length. Do not expect to read a newspaper without glasses.",
        "notes": {"comp": "Small text or long hours may need glasses.", "phone": "Large letters at arm’s length are sometimes possible."}},
      "mvision": {"n": "Monovision (two monofocals)", "s": "Monovision", "r": "NSNNNNNNSSGG",
        "sum": "One eye is set for distance and the other slightly for near, so the two share the work.",
        "night": "Few halos, but the near eye is soft for distance. Some people like glasses for night driving.",
        "mind": "Not everyone gets used to it, and judging depth can be a little harder. It is often tried first with contact lenses.",
        "notes": {"night": "Glasses make both eyes sharp for the road.", "news": "Long reading is easier with glasses."}},
      "edof": {"n": "EDOF (extended depth of focus)", "s": "EDOF", "r": "NNNNNNNNSGGG",
        "sum": "Clear from far to arm’s length in one long range. Reading usually needs light glasses.",
        "night": "Most people notice little. Some EDOF designs cause mild glare or faint rings around lights, so ask which kind you are offered.",
        "mind": "Made for far and middle distances, not for small print. Some people manage more reading in good light.",
        "notes": {"night": "Mild glare or faint rings are possible.", "phone": "Often readable in good light."}},
      "multi": {"n": "Multifocal / Trifocal", "s": "Multifocal / Trifocal", "r": "NNNNSSSSNNSS",
        "sum": "Made for far and near. The least need for glasses, in exchange for more halos at night. A trifocal is usually better at computer distance than a multifocal made for two distances.",
        "night": "Halos and glare around lights are common. Most people notice them less over the months, but they do not go away completely.",
        "mind": "Contrast is a little lower, so reading needs good light. If you drive a lot at night, talk about this first. Ask whether the lens you are offered is a trifocal.",
        "notes": {"night": "Glasses do not remove the halos.", "dash": "Usually clear with a trifocal.", "comp": "Usually no glasses with a trifocal."}}
    }
  }/*end*/;
  var TX = window.IOLG_T || null, MISS = [];
  function _(s) { if (!TX || !/[A-Za-z\u0A80-\u0AFF]/.test(s)) return s; if (TX[s] === undefined) { if (MISS.indexOf(s) < 0) MISS.push(s); return s; } return TX[s]; }
  if (TX) {
    DATA.tasks.forEach(function (q) { q[2] = _(q[2]); q[3] = _(q[3]); });
    Object.keys(DATA.lenses).forEach(function (k) { var L = DATA.lenses[k]; ['n', 's', 'sum', 'night', 'mind'].forEach(function (x) { L[x] = _(L[x]); }); Object.keys(L.notes).forEach(function (x) { L.notes[x] = _(L.notes[x]); }); });
  }
  var ORDER = ['mono', 'monoplus', 'mvision', 'edof', 'multi'];
  var HALO = { edof: 'edof', multi: 'tri' };
  var WORD = { N: _('Usually no glasses'), S: _('Sometimes glasses'), G: _('Usually glasses') };

  /* ---------- drawings, 320 x 200 ---------- */
  function r(x, y, w, h, f, q, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (q ? ' rx="' + q + '"' : '') + (o || '') + '/>'; }
  function c(x, y, q, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"' + (o || '') + '/>'; }
  function e(x, y, a, b, f, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (o || '') + '/>'; }
  function p(d, f, o) { return '<path d="' + d + '" fill="' + f + '"' + (o || '') + '/>'; }
  function l(d, s, w, o) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o || '') + '/>'; }
  function t(x, y, z, f, s, o) { return '<text x="' + x + '" y="' + y + '" font-size="' + z + '" fill="' + f + '" font-family="Arial,sans-serif" font-weight="700" text-anchor="middle"' + (o || '') + '>' + _(String(s)) + '</text>'; }
  function lines(x, y, w, n, gap, col, h) { var s = ''; for (var i = 0; i < n; i++) s += r(x, y + i * gap, i === n - 1 ? w * 0.6 : w, h || 2.4, col, 1); return s; }

  function auto(x, y, k, night) { // auto-rickshaw from behind
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + r(-22, -8, 9, 9, '#17181b', 2) + r(13, -8, 9, 9, '#17181b', 2) +
      p('M-25 -38 Q-24 -62 0 -62 Q24 -62 25 -38 Z', night ? '#15171c' : '#26282c') + r(-25, -39, 50, 33, night ? '#6d5d16' : '#F0C419', 4) + r(-16, -52, 32, 11, night ? '#2b3340' : '#9CC3D5', 3) +
      r(-25, -18, 50, 6, night ? '#1f4a2b' : '#2E8B45') + r(-9, -32, 18, 8, '#fff', 1) + r(-23, -31, 7, 6, '#D8331F', 1) + r(16, -31, 7, 6, '#D8331F', 1) + '</g>';
  }
  function car(x, y, k, col, front, night) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + r(-27, -9, 11, 10, '#15161a', 2) + r(16, -9, 11, 10, '#15161a', 2) +
      p('M-22 -28 L-16 -46 Q-15 -48 -12 -48 H12 Q15 -48 16 -46 L22 -28 Z', col) + p('M-17 -29 L-13 -43 H13 L17 -29 Z', night ? '#1c2430' : '#A9CBDA') + r(-29, -30, 58, 25, col, 7) +
      (front ? c(-20, -19, 5, '#FFF8D8') + c(20, -19, 5, '#FFF8D8') + r(-9, -17, 18, 6, 'rgba(0,0,0,.35)', 2) : r(-27, -23, 9, 7, '#D8331F', 2) + r(18, -23, 9, 7, '#D8331F', 2) + r(-9, -17, 18, 7, '#fff', 1)) + '</g>';
  }
  function road(night) {
    var s = r(0, 0, 320, 200, night ? '#141B30' : '#BFE0EE');
    if (!night) s += c(262, 30, 15, '#FFD25E') + e(70, 34, 24, 8, '#fff') + e(88, 28, 15, 9, '#fff');
    var b = night ? ['#232A40', '#2B3147', '#1F263A', '#2B3147', '#232A40', '#1F263A'] : ['#E7C9A4', '#D9A982', '#EFD9B8', '#E2BC8F', '#EBCFAA', '#D6A57C'];
    [[0, 50, 46], [46, 66, 34], [80, 80, 28], [214, 78, 30], [244, 62, 36], [280, 46, 40]].forEach(function (q, i) {
      s += r(q[0], q[1], q[2], 120 - q[1], b[i]);
      for (var y = q[1] + 8; y < 100; y += 13) for (var x = q[0] + 6; x < q[0] + q[2] - 7; x += 11) s += r(x, y, 5.5, 7, night ? ((x + y) % 3 < 1 ? '#FFD78A' : '#151B2C') : '#8C6B57');
    });
    s += r(0, 112, 320, 88, night ? '#1B1F2A' : '#D8C9AE') + p('M140 104 H180 L292 200 H28 Z', night ? '#2C313D' : '#6F7378');
    s += p('M159 110 h2 l.6 10 h-3.2 Z M157.6 128 h4.8 l1 15 h-6.8 Z M155.8 154 h8.4 l2.6 26 h-13.6 Z', night ? '#8C8F92' : '#fff');
    return s;
  }
  function lights(kind, astig) {
    var s = '', L = [[190, 131, 4.2, '#FFF6D6'], [210, 131, 4.2, '#FFF6D6'], [178, 111, 2, '#FFF6D6'], [186, 111, 2, '#FFF6D6'], [60, 57, 4, '#FFCF87'], [102, 79, 2.6, '#FFCF87'], [262, 57, 4, '#FFCF87']];
    L.forEach(function (q) {
      var x = q[0], y = q[1], k = q[2], f = q[3];
      s += c(x, y, k * 3.2, f, ' opacity=".16"') + c(x, y, k * 1.9, f, ' opacity=".3"');
      function ring(m, w, o) { s += c(x, y, k * m, 'none', ' stroke="' + f + '" stroke-width="' + k * w + '" opacity="' + o + '"'); }
      if (kind === 'edof') ring(3.9, 0.5, 0.3);
      if (kind === 'tri') { ring(3.7, 0.65, 0.5); ring(5.7, 0.6, 0.34); }
      if (astig) s += l('M' + (x - k * 7) + ' ' + (y + k * 5) + 'L' + (x + k * 7) + ' ' + (y - k * 5), f, k * 0.9, ' opacity=".55"');
      s += c(x, y, k, '#FFFDF2');
    });
    return s;
  }
  var ART = {
    day: function () {
      return road(0) + r(112, 46, 4, 66, '#6B7480') + r(206, 46, 4, 66, '#6B7480') + r(104, 32, 114, 34, '#1B7A43', 4) + r(107, 35, 108, 28, 'none', 3, ' stroke="#fff" stroke-width="1.5"') + t(161, 54, 14, '#fff', 'Gandhinagar') +
        car(197, 142, 0.5, '#C0392B', 1) + auto(112, 186, 0.98);
    },
    night: function (o) {
      return road(1) + [[40, 57, 60], [90, 79, 102], [282, 57, 262]].map(function (q) { return l('M' + q[0] + ' 118 V' + (q[1] - 4) + ' Q' + q[0] + ' ' + (q[1] - 7) + ' ' + q[2] + ' ' + (q[1] - 3), '#5A6170', 2.4); }).join('') +
        car(182, 115, 0.25, '#343A48', 1, 1) + car(200, 142, 0.56, '#39404F', 1, 1) + auto(112, 186, 0.98, 1) + lights(o.halo, o.astig);
    },
    tv: function () {
      var s = r(0, 0, 320, 200, '#F6E4CF') + r(0, 158, 320, 42, '#D9B48D') + r(52, 20, 216, 124, '#23252A', 7) + r(59, 27, 202, 110, '#59A84B') + r(59, 27, 202, 38, '#8FC7E8');
      for (var i = 0; i < 24; i++) s += c(64 + i * 8.4, 59 + (i % 2) * 5, 3.6, ['#E4572E', '#F3A712', '#2E86AB', '#fff'][i % 4]);
      s += e(160, 106, 66, 22, '#73BD5D') + p('M142 74 h36 l22 50 h-80 Z', '#DDBE85');
      s += l('M196 104 v14 M201 104 v14 M206 104 v14', '#fff', 2) + c(168, 76, 5.5, '#8A5A3B') + p('M161 82 h14 l3 20 h-19 Z', '#1F5FAE') + l('M164 101 l-4 18 M173 101 l6 18', '#E9EEF5', 5) + l('M163 86 l-14 12', '#8A5A3B', 4) + l('M150 96 l-15 20', '#F0D7A7', 5.5) + p('M161 76 a7 7 0 0 1 14 -2 l4 1 v2 Z', '#123F7A');
      s += c(118, 96, 3.6, '#D8331F') + r(59, 125, 202, 12, '#123F7A') + t(98, 134.5, 9, '#fff', 'INDIA') + t(210, 134.5, 9, '#FFD25E', 'LIVE');
      return s + r(146, 144, 28, 8, '#23252A') + r(70, 152, 180, 20, '#8C5A35', 3) + r(80, 172, 8, 16, '#6E4326') + r(232, 172, 8, 16, '#6E4326') + r(92, 157, 40, 9, '#6E4326', 2) + r(188, 157, 40, 9, '#6E4326', 2) + e(286, 172, 15, 5, '#B65A2A') + p('M273 158 h26 l-4 20 h-18 Z', '#C9692F') + l('M286 158 q-3 -26 -16 -34 M286 158 q0 -30 4 -42 M286 158 q5 -22 17 -28', '#3F8A45', 5);
    },
    bus: function () {
      return r(0, 0, 320, 200, '#CDE6EF') + r(0, 22, 58, 130, '#E2BC8F') + r(262, 36, 58, 120, '#EBCFAA') + r(0, 158, 320, 42, '#7A7E83') + r(0, 153, 320, 6, '#CDBB9C') +
        r(62, 22, 196, 152, '#C9302C', 12) + r(70, 62, 180, 62, '#9CC3D5', 5) + r(158, 62, 4, 62, '#7B1F1C') + p('M76 66 h34 l-22 54 h-12 Z', '#fff', ' opacity=".25"') +
        r(72, 30, 176, 27, '#17181B', 3) + t(160, 50, 18, '#FFB52E', '12 KALUPUR', ' letter-spacing="1"') + r(62, 132, 196, 6, '#F4D9A8') + c(86, 152, 8, '#FFF3C4') + c(234, 152, 8, '#FFF3C4') + r(128, 146, 64, 13, '#F7F7F2', 2) + r(76, 172, 30, 12, '#17181B', 3) + r(214, 172, 30, 12, '#17181B', 3) + r(50, 70, 9, 24, '#7B1F1C', 3) + r(261, 70, 9, 24, '#7B1F1C', 3) + c(112, 96, 9, '#8A5A3B') + p('M98 124 q0 -18 14 -18 t14 18 Z', '#C8B07A');
    },
    dash: function () {
      var s = r(0, 0, 320, 200, '#BFE0EE') + p('M0 60 H320 V74 H0 Z', '#D9A982') + r(0, 72, 320, 20, '#8A8E92') + p('M0 92 Q160 66 320 92 V200 H0 Z', '#3A3D44') + p('M62 168 Q62 74 160 74 T258 168 Z', '#22242A');
      s += c(160, 132, 53, '#0E1014') + c(160, 132, 50, 'none', ' stroke="#DDE3E8" stroke-width="2"');
      for (var i = 0; i <= 7; i++) { var a = (150 + i * 34.3) * Math.PI / 180, x = Math.cos(a), y = Math.sin(a); s += l('M' + (160 + x * 48) + ' ' + (132 + y * 48) + 'L' + (160 + x * 42) + ' ' + (132 + y * 42), '#fff', 2.2) + t((160 + x * 32).toFixed(1), (136 + y * 32).toFixed(1), 11, '#fff', i * 20); }
      s += l('M160 132 L146 111', '#FF5A36', 3.4) + c(160, 132, 5.5, '#FF5A36') + t(160, 157, 9, '#B9C2CA', 'km/h');
      return s + c(84, 146, 14, '#0E1014', ' stroke="#9AA3AB" stroke-width="1.5"') + l('M84 146 l7 -8', '#FFB52E', 2.4) + c(236, 146, 14, '#0E1014', ' stroke="#9AA3AB" stroke-width="1.5"') + l('M236 146 l-7 -7', '#FFB52E', 2.4) + l('M30 214 Q160 128 290 214', '#121317', 17, ' opacity=".96"');
    },
    comp: function () {
      return r(0, 0, 320, 200, '#F3E7DA') + r(0, 160, 320, 40, '#B97F4F') + r(78, 24, 164, 112, '#2B2E35', 7) + r(85, 31, 150, 98, '#fff') + r(85, 31, 150, 15, '#1F6F78') + c(93, 38.5, 2.6, '#fff') + c(101, 38.5, 2.6, '#fff') +
        t(128, 64, 12, '#2B211C', 'Train ticket') + lines(94, 72, 72, 5, 9, '#7C8288', 3) + r(94, 114, 42, 10, '#C9530C', 3) + r(178, 54, 48, 34, '#CBE3EA', 3) + r(184, 64, 36, 12, '#1F5FAE', 4) + r(187, 67, 7, 5, '#fff') + r(197, 67, 7, 5, '#fff') + r(207, 67, 7, 5, '#fff') + c(192, 79, 3, '#2B2E35') + c(212, 79, 3, '#2B2E35') + lines(178, 96, 48, 3, 8, '#A9AFB4', 2.6) +
        r(150, 136, 20, 16, '#2B2E35') + r(122, 150, 76, 6, '#2B2E35', 3) + p('M94 164 H226 L236 186 H84 Z', '#E8EAEC') + [168, 174, 180].map(function (y, i) { return l('M' + (98 - i * 3) + ' ' + y + ' H' + (222 + i * 3), '#8F969C', 3.2, ' stroke-dasharray="5 4.5" stroke-linecap="butt"'); }).join('') + e(262, 177, 9, 12, '#E8EAEC') + l('M262 167 v7', '#8F969C', 1.8) +
        r(28, 146, 26, 30, '#C9530C', 4) + l('M54 152 q11 1 9 10 q-1 7 -9 7', '#C9530C', 4) + e(41, 147, 12, 3.4, '#6B3A1E') + l('M36 138 q-4 -6 1 -11 M45 138 q-4 -6 1 -11', '#B9A795', 2.2);
    },
    cook: function () {
      var tile = ''; for (var x = 0; x < 320; x += 40) tile += l('M' + x + ' 0 V112', '#EBDCC6', 1.6); tile += l('M0 36 H320 M0 74 H320', '#EBDCC6', 1.6);
      return r(0, 0, 320, 200, '#FBF3E6') + tile + r(0, 150, 320, 50, '#5E636B') + r(0, 146, 320, 7, '#7C828B') + r(26, 130, 268, 17, '#C6CCD2', 5) + c(96, 139, 5, '#2B2E35') + c(224, 139, 5, '#2B2E35') +
        p('M62 128 q5 -14 10 0 q5 -14 10 0 q5 -14 10 0 q5 -14 10 0 q5 -14 10 0 Z M192 128 q5 -14 10 0 q5 -14 10 0 q5 -14 10 0 q5 -14 10 0 q5 -14 10 0 Z', '#3C8EE0') +
        e(90, 112, 54, 11, '#25272C') + e(90, 109, 50, 8.5, '#3A3D44') + l('M142 110 L176 100', '#25272C', 8) + e(90, 106, 37, 7.5, '#EBC88E') + e(84, 102, 30, 8, '#F4DBAE') + c(74, 102, 2.6, '#B97F4F') + c(92, 99, 3, '#B97F4F') + c(100, 105, 2.2, '#B97F4F') + c(84, 105, 1.8, '#B97F4F') +
        p('M186 66 h64 v44 q0 8 -8 8 h-48 q-8 0 -8 -8 Z', '#D9DEE3') + r(182, 62, 72, 7, '#B4BCC4', 3) + e(218, 62, 31, 6, '#F0B429') + c(207, 61, 2.6, '#3F8A45') + c(222, 63, 2.4, '#3F8A45') + c(232, 60, 2, '#C9302C') + l('M232 62 L262 20', '#9AA3AB', 4.5) + r(194, 76, 6, 30, '#fff', 3, ' opacity=".6"') +
        l('M206 48 q-6 -8 0 -15 t0 -14 M222 46 q-6 -8 0 -15 t0 -14', '#CDBFAE', 2.8) + r(20, 42, 30, 34, '#C9530C', 4) + r(23, 35, 24, 8, '#7B3A14', 2) + t(35, 63, 9.5, '#fff', 'SALT') + r(56, 48, 26, 28, '#2E8B45', 4) + r(59, 41, 20, 8, '#1F5F30', 2) + t(69, 66, 9.5, '#fff', 'TEA') + r(12, 76, 78, 5, '#9C6A3F', 2);
    },
    mirror: function () {
      return r(0, 0, 320, 200, '#DCEBEA') + r(0, 170, 320, 30, '#B97F4F') + r(92, 10, 136, 156, '#9C6A3F', 62) + r(100, 18, 120, 140, '#F4FAFB', 54) +
        p('M118 158 Q120 126 160 126 T202 158 Z', '#C0392B') + p('M126 142 Q114 60 160 46 Q206 60 194 142 Q186 148 182 120 H138 Q134 148 126 142 Z', '#2A1B17') + r(150, 110, 20, 24, '#B87A52', 6) + e(160, 88, 27, 33, '#C98B62') + p('M132 86 Q134 54 160 54 Q160 68 132 86 Z M188 86 Q186 54 160 54 Q160 68 188 86 Z', '#2A1B17') +
        e(149, 88, 5.6, 3.4, '#fff') + e(171, 88, 5.6, 3.4, '#fff') + c(149, 88, 2.9, '#2A1B17') + c(171, 88, 2.9, '#2A1B17') + l('M142 80 q7 -4 13 -1 M165 79 q7 -3 13 1', '#2A1B17', 2.2) + l('M160 90 q-4 9 1 10', '#A26A45', 2) + p('M150 107 q10 -4 20 0 q-10 9 -20 0 Z', '#A8322B') + c(160, 74, 4, '#C9142E') + c(132, 98, 3, '#F0B429') + c(188, 98, 3, '#F0B429') +
        p('M128 158 Q134 134 150 130 Q160 142 170 130 Q186 134 192 158 Z', '#D9533E') + p('M112 52 L128 32 L134 36 L114 62 Z', '#fff', ' opacity=".7"') + r(238, 148, 40, 6, '#2B2E35', 2) + l('M242 155 v11 M247 155 v11 M252 155 v11 M257 155 v11 M262 155 v11 M267 155 v11 M272 155 v11', '#2B2E35', 2.4) + r(40, 138, 24, 34, '#F0B429', 5) + r(45, 129, 14, 10, '#C9530C', 2) + e(52, 155, 7, 9, '#fff');
    },
    phone: function () {
      return r(0, 0, 320, 200, '#FBE3CF') + p('M196 200 Q246 170 238 118 Q234 96 220 106 L212 130 V200 Z', '#B87A52') + r(98, 8, 124, 196, '#1C1D21', 16) + r(105, 18, 110, 186, '#F3F1EC', 6) + r(105, 18, 110, 24, '#1F7A5A', 6) + c(120, 30, 7.5, '#F7D9B8') + t(157, 34.5, 11.5, '#fff', 'Family') +
        r(110, 50, 82, 32, '#fff', 7) + t(151, 64, 10.5, '#2B211C', 'Reached home?') + t(151, 76, 10.5, '#2B211C', 'Call me') + r(132, 90, 78, 22, '#CDEFC9', 7) + t(171, 105, 10.5, '#2B211C', 'Yes, just now') + r(110, 120, 88, 48, '#fff', 7) + p('M114 124 h80 v26 h-80 Z', '#8FC7E8') + p('M114 150 l20 -16 14 10 16 -14 30 20 Z', '#3F8A45') + c(180, 132, 5, '#FFD25E') + t(146, 162, 9.5, '#2B211C', 'Gir forest') + r(110, 176, 86, 17, '#fff', 8) + c(205, 184, 8, '#1F7A5A') +
        p('M98 84 q-16 -2 -18 10 q0 9 18 9 Z M98 112 q-18 -2 -20 10 q0 9 20 9 Z M98 140 q-16 -2 -18 10 q0 9 18 9 Z', '#C98B62');
    },
    news: function () {
      return r(0, 0, 320, 200, '#C68F5E') + l('M0 40 H320 M0 96 H320 M0 152 H320', '#B57E4E', 2.4) + '<g transform="rotate(-3 160 100)">' + r(48, 14, 220, 176, '#F8F4E9', 2, ' stroke="#DDD3BC"') + t(158, 42, 24, '#2B211C', 'સમાચાર') + r(60, 50, 196, 2, '#2B211C') + t(158, 65, 11, '#2B211C', 'Good rain across Gujarat') +
        r(60, 74, 88, 56, '#A9CBDA') + p('M60 130 v-16 q20 -14 44 -4 t44 -4 v24 Z', '#4E9A52') + e(86, 87, 15, 6, '#fff') + e(112, 84, 13, 6, '#E9EFF2') + l('M82 97 l-3 9 M94 97 l-3 9 M108 95 l-3 9 M120 95 l-3 9', '#3C7FB5', 1.8) + lines(158, 76, 44, 8, 7, '#6E665C') + lines(210, 76, 46, 8, 7, '#6E665C') + lines(60, 138, 88, 6, 7, '#6E665C') + lines(158, 138, 44, 6, 7, '#6E665C') + r(210, 136, 46, 40, '#F4D9A8') + t(233, 153, 9, '#7B3A14', 'SALE') + lines(216, 159, 34, 2, 7, '#B97F4F') + '</g>' +
        e(296, 168, 22, 22, '#fff') + e(296, 168, 15, 15, '#9C5A2C') + e(296, 168, 15, 15, 'none', ' stroke="#E2D6C4" stroke-width="2"');
    },
    med: function () {
      return r(0, 0, 320, 200, '#E3EEF0') + r(0, 168, 320, 32, '#C4D6DA') + r(34, 30, 104, 148, '#8A4B1F', 14) + r(54, 6, 64, 27, '#F7F7F2', 5) + l('M62 10 v18 M70 10 v18 M78 10 v18 M86 10 v18 M94 10 v18 M102 10 v18 M110 10 v18', '#CFD3CF', 2) + r(34, 56, 104, 96, '#fff') + r(34, 56, 104, 18, '#C9302C') + t(86, 69.5, 12, '#fff', 'SYRUP') + t(86, 88, 9, '#2B211C', 'Shake well') + lines(42, 95, 88, 5, 6.4, '#8F969C', 2) + t(86, 138, 7.5, '#2B211C', '5 ml, after food') + r(42, 143, 88, 4, '#F0B429') +
        '<g transform="rotate(5 226 104)">' + r(166, 44, 124, 120, '#D5DADF', 6) + r(166, 44, 124, 20, '#1F5FAE', 6) + t(228, 58.5, 10.5, '#fff', 'TABLETS') + [0, 1, 2, 3, 4, 5].map(function (i) { var x = 188 + (i % 3) * 40, y = 84 + Math.floor(i / 3) * 34; return e(x, y, 14, 10.5, '#B4BCC4') + e(x, y - 1.2, 11.5, 8, '#F7F3E8'); }).join('') + t(228, 138, 6.8, '#4A5058', 'Store in a cool, dry place') + lines(178, 144, 100, 3, 5.4, '#8F969C', 1.8) + '</g>';
    },
    needle: function () {
      return r(0, 0, 320, 200, '#F2DFEA') + p('M0 142 Q90 116 180 146 T320 132 V200 H0 Z', '#B23A6B') + p('M0 160 Q90 134 180 164 T320 150 V156 Q270 156 180 170 T0 166 Z', '#F0B429') + [24, 64, 104, 144, 190, 236, 282].map(function (x, i) { return c(x, 183 - (i % 2) * 4, 4.4, '#F7D9B8') + c(x, 183 - (i % 2) * 4, 1.8, '#F0B429'); }).join('') +
        l('M192 142 L164 48', '#7F8992', 7) + l('M192 142 L164 48', '#DCE2E7', 3.4) + e(167.5, 60, 2.6, 8.6, '#4A3A45', ' transform="rotate(-16.6 167.5 60)"') + l('M8 96 Q60 112 92 84 Q116 62 166 60', '#C9302C', 3) + l('M168 60 Q186 58 198 64', '#C9302C', 3) +
        p('M0 44 Q40 40 84 62 Q108 70 120 66 Q130 72 118 80 Q100 88 78 82 L0 92 Z', '#C98B62') + p('M0 104 Q56 110 92 92 Q112 82 122 82 Q128 92 112 102 Q76 132 0 138 Z', '#B87A52') + p('M108 68 q12 1 13 -1 q5 6 -5 9 q-9 -1 -8 -8 Z', '#F4CDB0') +
        p('M320 84 Q262 84 224 108 Q200 116 186 112 Q174 118 188 128 Q212 138 240 132 L320 146 Z', '#C98B62') + p('M186 113 q-9 5 1 12 q8 -1 9 -10 Z', '#F4CDB0') + r(262, 26, 36, 9, '#9C6A3F', 2) + r(266, 35, 28, 30, '#2E86AB') + l('M266 42 h28 M266 49 h28 M266 56 h28', '#206A8A', 1.6) + r(262, 64, 36, 9, '#9C6A3F', 2);
    }
  };
  var GY = { day: 88, night: 102, tv: 92, bus: 86, dash: 112, comp: 88, cook: 96, mirror: 92, phone: 98, news: 80, med: 102, needle: 98 };
  var uid = 0;
  function svg(body, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 320 200" aria-hidden="true" focusable="false">' + body + '</svg>'; }
  // one lens over the middle of the picture, the second runs off the right edge
  function one(x, y) { return 'M' + (x + 22) + ' ' + (y - 62) + ' H' + (x + 172) + ' Q' + (x + 198) + ' ' + (y - 62) + ' ' + (x + 195) + ' ' + (y - 32) + ' Q' + (x + 190) + ' ' + (y + 66) + ' ' + (x + 97) + ' ' + (y + 66) + ' Q' + (x + 5) + ' ' + (y + 66) + ' ' + x + ' ' + (y - 32) + ' Q' + (x - 3) + ' ' + (y - 62) + ' ' + (x + 22) + ' ' + (y - 62) + ' Z'; }
  function lensPath(y) { return one(56, y) + ' ' + one(283, y); }
  function picture(k, v, o) {
    var body = ART[k](o);
    if (v === 'N') return svg(body);
    if (v === 'S') return svg(body, 'ig-soft');
    var id = 'igc' + (++uid), y = GY[k], d = lensPath(y);
    return svg(body, 'ig-blur') + svg('<defs><clipPath id="' + id + '"><path d="' + d + '"/></clipPath></defs><g clip-path="url(#' + id + ')">' + ART[k]({ halo: o.halo }) + '</g>' + l(d, '#fff', 10, ' opacity=".75"') + l(d + ' M251 ' + (y - 36) + ' Q267 ' + (y - 50) + ' 283 ' + (y - 36) + ' M56 ' + (y - 36) + ' L0 ' + (y - 46), '#3A1D12', 6), 'ig-over');
  }
  var ICON = {
    N: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    G: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="6.5" cy="13" r="4.3"/><circle cx="17.5" cy="13" r="4.3"/><path d="M10.5 12q1.5-1.6 3 0"/></g></svg>'
  };
  ICON.S = ICON.G;

  /* ---------- rules ---------- */
  // astigmatism left uncorrected: distance needs glasses, everything else moves one step
  function rating(lens, i, ast) {
    var v = DATA.lenses[lens].r.charAt(i);
    if (ast !== 'no') return v;
    return DATA.tasks[i][1] === 'far' ? 'G' : v === 'N' ? 'S' : 'G';
  }
  var AST = {
    none: '',
    toric: _('A toric version of this lens corrects the astigmatism, so the pictures are the same as without it. A small leftover number is possible, and then light distance glasses may help.'),
    no: _('With more than a little astigmatism left uncorrected, the picture is smeared at every distance, so most people need glasses for driving and TV too, whichever lens is chosen.')
  };

  function init(root) {
    var st = { lens: 'mono', ast: 'none' };
    root.innerHTML = '<div class="ig-pick" role="group" aria-label="' + _('Choose a lens') + '">' + ORDER.map(function (k) { return '<button type="button" data-lens="' + k + '">' + DATA.lenses[k].s + '</button>'; }).join('') + '</div>' +
      '<div class="ig-ast"><span id="ig-ast-l">' + _('Astigmatism (cylinder number)?') + '</span><div role="group" aria-labelledby="ig-ast-l">' + [['none', _('None or small')], ['toric', _('Yes, with a toric lens')], ['no', _('Yes, not corrected')]].map(function (a) { return '<button type="button" data-ast="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="ig-head" aria-live="polite"></div><div class="ig-out"></div>';
    function draw() {
      var L = DATA.lenses[st.lens], halo = HALO[st.lens] || 'none', g = { N: [], S: [], G: [] };
      DATA.tasks.forEach(function (q, i) { g[rating(st.lens, i, st.ast)].push(i); });
      root.querySelectorAll('[data-lens]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lens') === st.lens); });
      root.querySelectorAll('[data-ast]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ast') === st.ast); });
      root.querySelector('.ig-head').innerHTML = '<h3>' + L.n + (st.ast === 'toric' ? _(', toric version') : '') + '</h3><p>' + (st.ast === 'no' ? AST.no : L.sum) + '</p>' + (st.ast === 'toric' ? '<p>' + AST.toric + '</p>' : '');
      var sub = { N: _('Clear enough for most people'), S: _('Depends on the light, the print size and your eye'), G: _('Clear through glasses') };
      var html = ['N', 'S', 'G'].map(function (v) {
        if (!g[v].length) return v === 'S' ? '' : '<section class="ig-g ig-' + v + '"><h4><i>' + ICON[v] + '</i>' + WORD[v] + '</h4><p class="ig-none">' + (v === 'G' ? _('None of these tasks for most people. Some still use glasses at times, so no lens can promise a life without them.') : _('None of these tasks for most people.')) + '</p></section>';
        return '<section class="ig-g ig-' + v + '"><h4><i>' + ICON[v] + '</i>' + WORD[v] + '<small>' + sub[v] + '</small></h4><ul>' + g[v].map(function (i) {
          var q = DATA.tasks[i], n = st.ast === 'no' ? '' : L.notes[q[0]], tag = q[0] !== 'night' ? '' : st.ast === 'no' ? _('Lights look streaky') : halo === 'tri' ? _('Halos common') : '';
          return '<li><div class="ig-pic">' + picture(q[0], v, { halo: halo, astig: st.ast === 'no' }) + (tag ? '<span class="ig-tag">' + tag + '</span>' : '') + '</div><b>' + q[2] + '</b><span>' + q[3] + '</span>' + (n ? '<em>' + n + '</em>' : '') + '</li>';
        }).join('') + '</ul></section>';
      }).join('');
      // shown with every lens (owner, 1 Jan 2027)
      html += '<div class="ig-eye"><h4>' + _('Your eye matters as much as the lens') + '</h4><p>' + _('How clearly you see also depends on the health of your retina, optic nerve, cornea and the rest of your eye. If you have a problem such as diabetic eye disease, glaucoma or macular degeneration, your vision may stay less clear even with a good lens and good surgery. We check this before advising a lens.') + '</p></div>';
      html += '<div class="ig-mind"><div><h4>' + _('At night') + '</h4><p>' + L.night + (st.ast === 'no' ? _(' Uncorrected astigmatism also makes lights look streaky.') : '') + '</p></div><div><h4>' + _('Keep in mind') + '</h4><p>' + L.mind + '</p></div></div>' +
        (window.IVS ? '<div class="ig-act"><button type="button" class="cr-btn cr-btn-primary" data-sim="day">' + _('See this lens on the road') + '</button><button type="button" class="cr-btn ig-ghost" data-sim="night">' + _('See it at night') + '</button></div>' :
        '<p class="ig-act"><a class="cr-btn ig-ghost" href="iol-vision-simulator.html#simulator">' + _('See how the road looks with each lens') + '</a></p>');
      root.querySelector('.ig-out').innerHTML = html;
    }
    var OLD = { edofnd: 'edof', edofd: 'edof', bifocal: 'multi', trifocal: 'multi' }; // joined on 1 Jan 2027
    function pick(lens, ast) { lens = OLD[lens] || lens; if (DATA.lenses[lens]) st.lens = lens; if (AST[ast] !== undefined) st.ast = ast; draw(); }
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-lens')) pick(b.getAttribute('data-lens'));
      else if (b.hasAttribute('data-ast')) pick(null, b.getAttribute('data-ast'));
      else if (b.hasAttribute('data-sim') && window.IVS && IVS.show) IVS.show(st.lens, { night: b.getAttribute('data-sim') === 'night', cyl: st.ast === 'none' ? 0 : 2.5, toric: st.ast !== 'no' });
    });
    function go() { document.getElementById('glasses').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
    // links such as iol-vision-simulator.html#glasses-trifocal open that lens
    function fromHash() { var m = /^#glasses-([a-z]+)$/.exec(location.hash); if (m && DATA.lenses[OLD[m[1]] || m[1]]) { pick(m[1], 'none'); go(); } }
    window.IOLG = { pick: function (lens, ast) { pick(lens, ast); go(); }, DATA: DATA, rating: rating, missing: MISS };
    draw(); fromHash(); window.addEventListener('hashchange', fromHash);
  }
  /* ---------- "Which lens fits my daily life?" (#choose) ----------
     The patient ticks tasks to do without glasses and answers five questions. Nothing is stored or sent.
     Each lens gets a cost: 0 for a ticked task it usually covers, 1 for sometimes, 2 for usually glasses,
     plus a small starting cost so that a simpler lens wins unless another one really covers more. */
  var BASE = { mono: 0, monoplus: 0.4, edof: 1, mvision: 1.2, multi: 1 };
  var RANK = ['mono', 'monoplus', 'edof', 'mvision', 'multi'];
  function suggest(want, a) { // want: task numbers; a: night, halo, read, eye, ast
    var out = {};
    if (a.eye === 'yes') { out.multi = out.edof = out.mvision = 'eye'; }
    else if (a.halo === 'yes' || a.night === 'yes') out.multi = a.halo === 'yes' ? (a.night === 'yes' ? 'both' : 'halo') : 'night';
    function cost(k) {
      var s = BASE[k];
      want.forEach(function (i) {
        var v = { N: 0, S: 1, G: 2 }[DATA.lenses[k].r.charAt(i)], g = DATA.tasks[i][1];
        if (k === 'multi' && g === 'mid') v = 0.25;                      // a trifocal usually covers these
        if (k === 'monoplus' && DATA.tasks[i][0] === 'comp') v = 0.3;    // only long hours or small text
        if (g === 'near' && a.read === 'ok') v *= 0.1;                   // happy with reading glasses
        s += v;
      });
      if (k === 'mvision' && a.night === 'yes') s += 1.5;
      if (k === 'edof' && a.halo === 'yes') s += 0.5;
      return s;
    }
    var list = RANK.filter(function (k) { return !out[k]; }).map(function (k) { return [k, cost(k)]; });
    list.sort(function (x, y) { return Math.abs(x[1] - y[1]) < 0.001 ? RANK.indexOf(x[0]) - RANK.indexOf(y[0]) : x[1] - y[1]; });
    return { best: list[0][0], alt: list[1][0], out: out };
  }
  var Q = [
    ['night', _('Do you drive often at night?'), [['yes', _('Yes')], ['no', _('No')]]],
    ['halo', _('Would rings (halos) around lights at night bother you?'), [['yes', _('Yes')], ['no', _('Not much')]]],
    ['read', _('How do you feel about reading glasses?'), [['ok', _('I don’t mind them')], ['avoid', _('I would rather avoid them')]]],
    ['eye', _('Has a doctor told you about a retina, glaucoma or cornea problem?'), [['yes', _('Yes')], ['no', _('No')], ['ns', _('Not sure')]]],
    ['ast', _('Do you have astigmatism (a cylinder number)?'), [['yes', _('Yes')], ['no', _('No')], ['ns', _('Not sure')]]]
  ];
  function join(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + _('and') + ' ' + a[a.length - 1]; }
  function names(a) { if (TX) return join(a.map(function (i) { return DATA.tasks[i][2]; })); var s = join(a.map(function (i) { return DATA.tasks[i][2].toLowerCase().replace('tv', 'TV'); })); return s.charAt(0).toUpperCase() + s.slice(1); }
  function initChoose(root) {
    var shown = false;
    root.innerHTML = '<fieldset class="ic-tasks"><legend>' + _('1. What do you most want to do without glasses?') + '</legend><p>' + _('Tick only the ones that matter most to you.') + '</p><div class="ic-grid">' +
      DATA.tasks.map(function (q, i) { return '<label><input type="checkbox" value="' + i + '"><span class="ic-pic">' + svg(ART[q[0]]({ halo: 'none' })) + '<i>' + ICON.N + '</i></span><b>' + q[2] + '</b></label>'; }).join('') + '</div></fieldset>' +
      '<div class="ic-qs"><h3>' + _('2. Five short questions') + '</h3>' + Q.map(function (q) { return '<fieldset data-q="' + q[0] + '"><legend>' + q[1] + '</legend><div>' + q[2].map(function (o) { return '<label><input type="radio" name="ic-' + q[0] + '" value="' + o[0] + '"><span>' + o[1] + '</span></label>'; }).join('') + '</div></fieldset>'; }).join('') + '</div>' +
      '<div class="ic-go"><button type="button" class="cr-btn cr-btn-primary">' + _('Show lens types to discuss') + '</button><p class="ic-err" role="alert"></p><p class="ic-priv">' + _('Your answers stay on this page. They are not saved or sent.') + '</p></div><div class="ic-out" tabindex="-1" aria-live="polite"></div>';
    var out = root.querySelector('.ic-out'), err = root.querySelector('.ic-err');
    function read() {
      var w = [], a = {}, miss = 0;
      root.querySelectorAll('[type=checkbox]:checked').forEach(function (c) { w.push(+c.value); });
      Q.forEach(function (q) { var c = root.querySelector('[name=ic-' + q[0] + ']:checked'), fs = root.querySelector('[data-q=' + q[0] + ']'); a[q[0]] = c && c.value; fs.classList.toggle('ic-miss', !c); if (!c) miss++; });
      return { w: w, a: a, miss: miss };
    }
    function card(k, title, w) {
      var L = DATA.lenses[k], g = { N: [], S: [], G: [] }, other = [];
      DATA.tasks.forEach(function (q, i) { var v = L.r.charAt(i); if (w.indexOf(i) >= 0) g[v].push(i); else if (v === 'G') other.push(i); });
      var row = function (v, t, a) { return a.length ? '<li class="ig-' + v + '"><i>' + ICON[v] + '</i><span><b>' + t + ':</b> ' + names(a) + '</span></li>' : ''; };
      return '<article><p class="ic-k">' + title + '</p><h4>' + L.n + '</h4><p>' + L.sum + '</p><p class="ic-l">' + _('From your list') + '</p><ul>' + row('N', WORD.N, g.N) + row('S', WORD.S, g.S) + row('G', WORD.G, g.G) + '</ul>' +
        (other.length ? '<p class="ic-o"><b>' + _('Not on your list, but usually needs glasses:') + '</b> ' + names(other) + (TX ? '' : '.') + '</p>' : '') + '<p class="ic-o"><b>' + _('At night') + ':</b> ' + L.night + '</p><button type="button" class="cr-btn ig-ghost" data-see="' + k + '">' + _('See this lens in pictures') + '</button></article>';
    }
    function show() {
      var s = read(), w = s.w, a = s.a;
      err.textContent = !w.length ? _('Please tick at least one picture.') : s.miss > 1 ? _('Please answer the questions marked in red.') : s.miss ? _('Please answer the question marked in red.') : '';
      if (err.textContent) { out.innerHTML = ''; shown = false; return false; }
      root.querySelectorAll('.ic-miss').forEach(function (x) { x.classList.remove('ic-miss'); });
      var r = suggest(w, a), n = [], near = w.some(function (i) { return DATA.tasks[i][1] === 'near'; }), far = w.some(function (i) { return DATA.tasks[i][1] === 'far'; });
      function all(k) { return w.every(function (i) { return DATA.lenses[k].r.charAt(i) === 'N' || k === 'multi' && DATA.tasks[i][1] === 'mid'; }); }
      if (!all(r.best)) n.push(RANK.some(all) ? _('The best match does not cover everything you ticked. You may still use glasses for some of it.') : _('<b>No lens here covers everything you ticked.</b> You may still use glasses for some of it, whichever lens is chosen.'));
      if ((r.best === 'multi' || r.alt === 'multi') && w.some(function (i) { return DATA.tasks[i][1] === 'mid'; })) n.push(_('You ticked something at arm’s length. If you choose a multifocal / trifocal lens, ask for a trifocal, which is usually better there.'));
      if (r.out.multi) n.push({ eye: _('You have an eye problem, so lenses that lower contrast, or that need both eyes to share the work, are left out. Your doctor needs to check your eye before any lens is chosen.'), night: _('Multifocal / trifocal lenses are left out because you often drive at night and they commonly cause halos.'), halo: _('Multifocal / trifocal lenses are left out because halos would bother you, and they are common with these lenses.'), both: _('Multifocal / trifocal lenses are left out because you often drive at night and halos would bother you.') }[r.out.multi]);
      if (a.eye === 'ns') n.push(_('You are not sure about eye problems. A check of the retina, optic nerve and cornea comes first, and it can change this suggestion.'));
      if (near && !far && a.read === 'avoid') n.push(_('You ticked close work but nothing far away. Ask about a standard monofocal set for near: reading is then clear, and driving and TV need glasses.'));
      if (a.ast === 'yes') n.push(_('For astigmatism, ask about the <b>toric version</b> of the lens. Without it, most people need glasses for distance too.'));
      if (a.ast === 'ns') n.push(_('Astigmatism is measured before surgery. If you have more than a little, ask about the toric version of the lens.'));
      out.innerHTML = '<h3>' + _('Lens types to discuss with your doctor') + '</h3><p class="ic-disc">' + _('<b>This is only a guide. Your doctor decides with you,</b> after examining and measuring your eye. The health of your retina, optic nerve and cornea can change the choice.') + '</p><div class="ic-cards">' + card(r.best, _('Best match for your answers'), w) + card(r.alt, _('Another one to ask about'), w) + '</div>' + (n.length ? '<ul class="ic-notes"><li>' + n.join('</li><li>') + '</li></ul>' : '');
      shown = true; return true;
    }
    root.addEventListener('change', function () { if (shown) show(); });
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-see')) window.IOLG.pick(b.getAttribute('data-see'), read().a.ast === 'yes' ? 'toric' : 'none');
      else if (show()) { out.focus({ preventScroll: true }); out.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
    });
  }
  function boot() { var x = document.getElementById('ig'), y = document.getElementById('ic'); if (x) init(x); if (y) { initChoose(y); window.IOLG.suggest = suggest; }
    // the pictures above change the page height, so go to #choose or #glasses again once they are in place
    if (/^#(choose|glasses)$/.test(location.hash)) { var go = function () { document.querySelector(location.hash).scrollIntoView({ behavior: 'auto', block: 'start' }); }; go(); window.addEventListener('load', function () { setTimeout(go, 60); }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
