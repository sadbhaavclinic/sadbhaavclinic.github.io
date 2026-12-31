/* Animated operations: external DCR and probing for congenital blockage. Needs core.js. */
(function () {
'use strict';
var mix = SP.mix, along = SP.along, part = SP.part, morph = SP.morph, clamp = SP.clamp, V = SP.vessels;
var TEAR = 'rgba(70,160,235,.95)', TEARL = 'rgba(150,208,250,.75)', SILK = '#5b3fc4', VIC = '#7b46b8', SIL = '#7fd0e8';
/* ---------- tear drainage, seen from the front (patient's right side; nose on the right) ---------- */
var UPC = [[262, 118], [275, 100], [300, 112], [330, 136]], LOC = [[262, 158], [272, 176], [300, 168], [330, 140]], COM = [[328, 138], [348, 142]];
var DUCT = [[366, 225], [368, 262], [374, 300], [384, 340], [396, 372], [408, 388]];
function lac(g, s, T) {
  var TR = s.col || TEAR;
  var full = s.full || 0, hole = s.hole || 0, i;
  g.rect(0, 0, 620, 460, 0, g.lin(0, 0, 620, 460, ['#f0c9ab', '#e0ac8a', '#d09a78']));
  g.noise(0, 0, 620, 460, .25);
  /* maxilla and nasal bones */
  g.shape([[330, -20], [420, -20], [416, 70], [412, 150], [414, 240], [424, 300], [420, 400], [400, 480], [180, 480], [190, 330], [260, 280], [322, 262], [330, 200], [322, 90]], g.lin(200, 100, 420, 420, ['#f3e8cc', '#e6d4aa', '#d6c08f']), '#b79f70', 1.5);
  g.shape([[215, 350], [300, 318], [352, 330], [372, 400], [330, 455], [230, 455]], g.rad(290, 390, 10, 110, ['#5d2f2b', '#8d4a42']), '#b0675a', 4);
  /* nasal cavity */
  g.shape([[424, -30], [418, 70], [416, 150], [418, 240], [430, 296], [426, 372], [406, 402], [430, 440], [560, 446], [566, 200], [556, -30]], g.lin(420, 0, 570, 0, ['#6d2425', '#48161a', '#5d1f21']), '#cf7d74', 7);
  g.rect(558, -10, 70, 480, 0, g.lin(556, 0, 620, 0, ['#d98a80', '#f0c1b0', '#d99b88']));
  /* turbinates */
  function turb(p, x, y) { g.sv(function () { g.shadow(9, 'rgba(20,0,0,.6)', 3, 5); g.shape(p, g.rad(x, y, 4, 72, ['#f2a89e', '#d8756e', '#a94a48']), '#8d3837', 1.5) }) }
  turb([[418, 116], [452, 122], [486, 150], [502, 196], [492, 232], [472, 228], [462, 196], [446, 158], [416, 144]], 470, 160);
  turb([[428, 298], [462, 296], [506, 318], [524, 354], [508, 386], [480, 384], [468, 352], [448, 328], [428, 320]], 485, 330);
  /* eyeball and lids */
  g.eyeFront({ x: 160, y: 138, w: 214, med: 1, mrd1: 37, mrd2: 40, crease: .8, tear: s.pool || 0, puncta: 0, gx: 0 });
  if (s.pool) { g.al(s.pool, function () { var q = [[212, 172], [214, 215], [208, 262], [212, 318]]; g.line(q, TEARL, 7); g.drops(q, 3, T, .22, 6.5, TEAR) }) }
  /* canaliculi */
  [UPC, LOC, COM].forEach(function (p) { g.tube(p, 11, '#e78f86', '#a5524d'); g.tube(p, 5, '#fbd9d2') });
  [[262, 118], [262, 158]].forEach(function (p) { g.ell(p[0], p[1], 5, 5, '#6b221d', '#f6cdbd', 2) });
  /* duct, then sac */
  if (!s.noduct) { g.tube(DUCT, 24, '#e39288', '#a34f4a'); g.tube(DUCT, 11, s.patent ? '#9bd0f2' : '#f7cfc7') }
  if (s.block) g.al(s.block, function () { var b = s.infant ? along(DUCT, .97) : along(DUCT, .16); if (s.infant) { g.at(b[0], b[1], b[2], 1, function () { g.rect(-5, -14, 9, 28, 4, '#b3423f', '#6d1c1c', 1.5) }) } else g.shape([[355, 232], [378, 230], [381, 258], [378, 276], [358, 275], [354, 252]], '#9c6a5c', '#6b3f35', 1.5) });
  if (s.patent && !s.dcr) { g.drops(LOC.concat([[350, 144], [364, 170], [366, 210]]), 5, T, .3, 4.6, TR); g.drops(DUCT, 5, T, .3, 4.6, TR); g.drops([[408, 388], [432, 404], [462, 432]], 3, T, .4, 4.6, TR) }
  var d = full * 13, sac = [[352, 122], [372, 118 - d * .3], [386 + d * .5, 148], [387 + d * .7, 190], [378 + d * .3, 226], [364, 234], [351 - d * .5, 218], [346 - d, 180], [346 - d * .6, 146]];
  g.shape(sac, g.lin(340, 120, 392, 230, ['#f2aaa1', '#da7f78', '#c56762']), '#93413e', 2);
  g.shape(sac.map(function (p) { return [mix(p[0], 367, .3), mix(p[1], 176, .13)] }), s.pus ? g.lin(350, 120, 380, 230, ['#f2e6a4', '#d6c165']) : full > .3 ? g.lin(350, 120, 380, 230, ['#a9d6f3', '#6fb4e4']) : '#f9d9d2');
  if (s.pus) for (i = 0; i < 6; i++) g.ell(360 + (i * 7) % 19, 140 + i * 15 + 3 * Math.sin(T + i), 3.2, 3.2, 'rgba(180,150,50,.7)');
  /* bony opening and joined linings */
  if (hole > 0) {
    var y0 = mix(180, 128, hole), y1 = mix(182, 226, hole);
    g.sv(function () { g.shadow(5, 'rgba(60,20,10,.5)', 0, 0); g.shape([[380, y0], [402, y0 - 5], [424, y0 - 2], [424, y1 + 2], [402, y1 + 5], [380, y1]], '#43151a') });
    if (s.muc) g.al(s.muc, function () { g.rect(412, y0 + 1, 10, y1 - y0 - 2, 4, '#dc7d75') });
    if (s.join) g.al(s.join, function () {
      g.shape([[352, 130], [372, y0 - 6], [402, y0 - 8], [430, y0 - 12], [432, y0 + 2], [431, y1 - 2], [431, y1 + 10], [402, y1 + 7], [376, y1 + 4], [354, 224], [347, 180]], g.lin(350, 0, 432, 0, ['#e58f86', '#eda39a']), '#a34f4a', 1.6);
      g.shape([[360, 142], [380, y0 + 5], [402, y0 + 3], [434, y0 + 1], [440, 170], [434, y1 - 3], [402, y1 - 4], [380, y1 - 6], [364, 212], [357, 178]], g.lin(356, 0, 440, 0, ['#fbdcd5', '#f3bdb3', '#c9847c']));
    });
  }
  if (s.tube) { var a = UPC.concat([[348, 141], [372, 158], [404, 170], [434, 200], [446, 280], [438, 350], [440, 420]]), b = LOC.concat([[348, 145], [370, 166], [400, 178], [428, 206], [438, 284], [430, 352], [432, 420]]); [a, b].forEach(function (p, k) { g.tube(part(p, 0, clamp(s.tube * 2 - k, .001, 1)), 4.6, SIL, '#2b7f9a', 'rgba(255,255,255,.8)') }); if (s.tube >= .5) g.tube([[262, 118], [250, 138], [262, 158]], 4.6, SIL, '#2b7f9a'); if (s.tube >= 1) { g.ell(436, 398, 7, 6, SIL, '#2b7f9a', 1.5) } }
  if (s.probe) { var pp = s.probe; if (pp.ang != null) { } g.sv(function () { pp(g) }) }
  if (s.dcr) { var f = LOC.concat([[350, 144], [374, 168], [404, 178], [432, 214], [440, 262], [446, 300]]); g.drops(f, 8, T, .2, 4.8, TEAR); g.drops(UPC.concat([[350, 142], [374, 158], [404, 172], [434, 205], [442, 262], [448, 300]]), 7, T, .2, 4.4, TEAR) }
}
/* ---------- external DCR, surgeon's view ---------- */
var INC = [[650, 228], [650, 270], [642, 318], [628, 358], [606, 396]];
var CREST = [[640, 224], [636, 262], [630, 300], [626, 340], [614, 392]];
function wound(o) { var L = morph(INC, [[654, 214], [588, 240], [548, 304], [552, 364], [604, 406]], o), R = morph(INC, [[654, 214], [712, 244], [728, 308], [696, 376], [604, 406]], o); return { L: L, R: R, all: SP.sample(L).concat(SP.sample(R).slice().reverse()) } }
function face(g) {
  g.skin(-200, -200, 1400, 1100);
  g.rect(560, -200, 700, 1100, 0, g.lin(560, 0, 1060, 0, [[0, 'rgba(120,60,35,0)'], [.28, 'rgba(110,52,30,.3)'], [.5, 'rgba(255,222,190,.4)'], [.64, 'rgba(255,236,214,.6)'], [.8, 'rgba(255,222,190,.2)'], [1, 'rgba(110,55,30,.45)']]));
  g.ell(560, 330, 110, 200, g.rad(0, 0, 0, 1, ['rgba(0,0,0,0)', 'rgba(0,0,0,0)']));
  g.sv(function (c) { c.translate(575, 330); c.scale(.55, 1); g.ell(0, 0, 230, 230, g.rad(0, 0, 0, 230, ['rgba(110,50,30,.26)', 'rgba(110,50,30,0)'])) });
  g.sv(function (c) { c.translate(800, 650); c.scale(1, .8); g.ell(0, 0, 130, 130, g.rad(-20, -30, 0, 130, ['rgba(255,228,204,.55)', 'rgba(235,175,140,.25)', 'rgba(120,60,40,0)'])) });
  g.line([[716, 690], [712, 640], [728, 596], [756, 572]], 'rgba(110,50,30,.4)', 7);
  g.ell(800, 668, 40, 17, '#4a211a', null, 0, -14);
  var r = SP.rng(3), i; for (i = 0; i < 210; i++) { var t = i / 210, x = mix(90, 610, t), y = 92 - 46 * Math.sin(t * 2.5) + r() * 34 + t * 24; g.line([[x, y], [x - 14 - r() * 12, y - 6 - r() * 8]], 'rgba(30,16,10,.75)', 2.2) }
  return g.eyeFront({ x: 330, y: 262, w: 380, med: 1, mrd1: 52, mrd2: 56, puncta: 1 });
}
function dcr(g, E) {
  var z = 1 + 1.55 * E(3, .1, .5) - 1.55 * E(11, .55, .95), cam = (z - 1) / 1.55; g.cam(mix(500, 640, cam), mix(340, 312, cam), z);
  face(g);
  /* landmarks */
  var lm = E.s === 0 ? E(0, .25, .5) : 1 - E(1, .1, .3); if (E.s < 2) g.al(lm, function () { g.line(CREST, 'rgba(20,70,140,.75)', 3, [7, 6]); g.vess(V(5, 700, 180, 97, 300, 5, 2), 'rgba(60,90,160,.55)'); g.line([[520, 281], [648, 281]], 'rgba(20,70,140,.9)', 2, [5, 5]) });
  if (E.s === 0) g.al(E(0, .55, .8), function () { g.line(part(INC, 0, E(0, .55, .85)), '#3a2b8f', 4) });
  if (E.s >= 1 && E.s < 3) g.al(E.s === 1 ? 1 : 1 - E(2, .15, .7), function () { g.line(INC, '#3a2b8f', 3.4) });
  if (E.s === 1) g.al(E(1, .2, .55) * (1 - E(1, .85, 1) * .5), function () { g.ell(636, 312, 62, 100, g.rad(636, 312, 5, 100, ['rgba(255,238,225,.75)', 'rgba(255,230,215,0)'])) });
  /* nasal pack in the nostril */
  if (E(1, .6, .8) > 0 && E.s < 7) { var k = E(1, .6, .8); g.al(k, function () { g.shape([[768, 660], [800, 652], [834, 664], [836, 640 + 44 * k], [800, 700], [770, 692]], '#fbf8ef', '#cbbfa3', 1.5); g.line([[785, 664], [800, 690]], '#d8cdb3', 2) }) }
  var cut = E(2, .18, .75), open = .1 * E(2, .3, .9) + .9 * E(3, .35, .85); var cl = E(11, .1, .5); open *= 1 - cl;
  if (cut > 0 && cl < 1) {
    var w = wound(Math.max(open, .012)), all = cut < 1 ? SP.sample(part(w.L, 0, cut)).concat(SP.sample(part(w.R, 0, cut)).slice().reverse()) : w.all;
    g.sv(function () { g.shadow(10, 'rgba(60,10,5,.65)', 0, 0); g.raw(all, '#7d1b18') });
    g.clip(all, function () { inside(g, E) }, false);
    /* skin edges with a thin fat rim */
    if (cut >= 1) { [w.L, w.R].forEach(function (p) { g.line(p, '#a2332b', 3.4 * Math.min(1, open * 3 + .4)); g.line(p, '#f2d08c', 1.6 * open + .3) }) }
    if (cut > 0 && E.s === 2) { g.blood(along(INC, cut * .6)[0] + 3, along(INC, cut * .6)[1], 6 * cut, .85, 4); g.blood(along(INC, cut * .85)[0] - 3, along(INC, cut * .85)[1], 5 * cut, .8, 8) }
  }
  /* retraction sutures */
  var ret = E(3, .55, .85) * (1 - E(11, .02, .15)); g.al(ret, function () { [[wound(open).L[1], -1], [wound(open).L[3], -1], [wound(open).R[1], 1], [wound(open).R[3], 1]].forEach(function (q) { g.line([q[0], [q[0][0] + q[1] * 60, q[0][1] - 4], [q[0][0] + q[1] * 180, q[0][1] - 14]], '#111', 1.3); g.ell(q[0][0] + q[1] * 4, q[0][1], 1.8, 1.8, '#111') }) });
  /* skin closure */
  var heal = E(12, .15, .5); if (cl > 0) { g.al(cl * (1 - heal * .3), function () { g.line(INC, heal > .5 ? '#a8664c' : '#9c3c31', 2.4) }); if (heal < 1) g.al(1 - heal, function () { for (var i = 0; i < 6; i++) { var q = along(INC, .08 + i * .168), a = (q[2] + 90) * Math.PI / 180, d = 9; g.stitch([q[0] - Math.cos(a) * d, q[1] - Math.sin(a) * d], [q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d], E(11, .5 + i * .06, .58 + i * .06), '#16181c', 1.6) } }) }
  tools(g, E);
}
function inside(g, E) {
  var i, spl = E(3, .3, .62), peri = E(4, .1, .4), sacOff = E(4, .5, .9), bone = E(5, .08, .92), sc = E(6, .5, .85), mc = E(7, .15, .6), mf = E(7, .55, .9);
  /* bone: maxilla on the right, lacrimal fossa on the left */
  g.rect(540, 200, 220, 220, 0, g.lin(560, 200, 730, 400, ['#efe1bd', '#e8d5a6', '#d9c28c']));
  g.shape([[584, 214], [622, 220], [628, 262], [622, 300], [618, 340], [604, 398], [560, 400], [556, 260]], g.lin(560, 0, 630, 0, ['#a98b5b', '#cbb07b', '#efe0ba']));
  g.line([[600, 216], [598, 260], [601, 300], [596, 345], [588, 392]], 'rgba(110,80,40,.85)', 1.2, [3, 2]);
  g.line(CREST, 'rgba(255,250,232,.95)', 3); g.line(CREST.map(function (p) { return [p[0] - 4, p[1]] }), 'rgba(120,90,45,.5)', 2.4);
  for (i = 0; i < 26; i++) g.ell(646 + (i * 37) % 70, 232 + (i * 53) % 150, .8, .8, 'rgba(150,80,50,.5)');
  /* osteotomy */
  if (bone > 0) {
    var BITES = [[600, 330, 15], [598, 306, 18], [606, 352, 18], [616, 318, 21], [610, 284, 20], [632, 342, 21], [642, 304, 23], [632, 272, 20], [622, 366, 17]], N = BITES.length;
    function holes(f, grow) { BITES.forEach(function (b, k) { var q = clamp(bone * N - k, 0, 1); if (q > 0) g.ell(b[0], b[1], (b[2] + grow) * q, (b[2] + grow) * q, f) }) }
    var sm = clamp(bone * 12 - 10.6, 0, 1); holes('#8a6a3a', 2.6); if (sm) g.ell(621, 317, 45 * sm, 71 * sm, '#8a6a3a'); holes('#fbf3dc', 1.2); if (sm) g.ell(621, 317, 43.6 * sm, 69.6 * sm, '#fbf3dc');
    /* lining of the nose fills the opening */
    var c = g.c; g.sv(function () { c.beginPath(); BITES.forEach(function (b, k) { var q = clamp(bone * N - k, 0, 1); if (q > 0) { c.moveTo(b[0] + b[2] * q, b[1]); c.arc(b[0], b[1], b[2] * q, 0, 7) } }); if (sm) { c.moveTo(621 + 42 * sm, 317); c.ellipse(621, 317, 42 * sm, 68 * sm, 0, 0, 7) } c.clip();
      g.rect(560, 230, 120, 170, 0, g.rad(622, 312, 5, 90, ['#e99087', '#d0655f', '#a63d3c'])); g.vess(V(41, 600, 250, 70, 110, 2, 3), 'rgba(140,20,24,.6)'); g.vess(V(47, 652, 268, 110, 100, 1.8, 3), 'rgba(140,20,24,.55)');
      /* nasal space seen after the lining is opened */
      if (mc > 0) { var y0 = 266, y1 = mix(266, 360, mc), wd = 3 + 26 * mf; g.shape([[622, y0 - 2], [622 + wd, y0 + 12], [624 + wd, (y0 + y1) / 2], [620 + wd, y1 - 8], [620, y1 + 2], [618 - wd * .5, y1 - 8], [617 - wd * .5, (y0 + y1) / 2], [619 - wd * .5, y0 + 12]], g.rad(626, 312, 2, 56, ['#1b0507', '#35090d', '#6a1c1e']), '#f0a69c', 1.4) }
      g.shape([[572, 236], [592, 240], [594, 300], [590, 390], [570, 396]], 'rgba(60,20,10,.28)');
    });
  }
  /* lacrimal sac */
  var sx = -13 * sacOff, ten = E.s === 6 ? E(6, .18, .42) * (1 - E(6, .86, .98)) : 0, S = [[592, 240], [606, 250], [613 + ten * 5, 285], [612 + ten * 9, 318], [604, 350], [594, 372], [580, 352], [574, 306], [578, 262]].map(function (p) { return [p[0] + sx * (1 + (p[0] - 592) / 60), p[1]] });
  var lo = E(8, .1, .9), an = E(10, .15, .85);
  g.sv(function () { g.shadow(6, 'rgba(60,10,10,.5)', 2, 2); g.shape(S, g.lin(570 + sx, 0, 616 + sx, 0, ['#b9626e', '#d9899a', '#c2707f']), '#8a3c4c', 1.2) }); g.clip(S, function () { g.vess(V(53, 590, 246, 92, 105, 1.4, 2), 'rgba(120,30,60,.5)'); g.shape([[596 + sx, 252], [602 + sx, 270], [600 + sx, 330], [594 + sx, 340]], 'rgba(255,225,230,.25)') });
  if (sc > 0) { /* opened sac: lining and common opening */
    var ex = 592 + sx, wdt = 11 * sc; g.shape([[ex + 6, 252], [ex + 6 + wdt, 285], [ex + 5 + wdt, 320], [ex + 2, 256 + 98 * sc], [ex - 2 - wdt * .4, 320], [ex - 1 - wdt * .4, 284]], g.rad(ex + 4, 304, 2, 50, ['#f7c4bb', '#e58f88']), '#a8504e', 1.2);
    g.al(sc, function () { g.ell(ex + 3, 300, 2.8, 3.4, '#5a1514', '#fbe0d8', 1) });
  }
  /* posterior flaps joined deep in the opening */
  if (lo > 0) { g.al(Math.min(1, lo * 2), function () { g.shape([[ex + 2, 262], [ex + 16, 266], [ex + 40, 270], [ex + 41, 352], [ex + 18, 356], [ex + 2, 350]], g.lin(ex, 0, ex + 42, 0, ['#eda298', '#d9786f', '#c55b55']), 'rgba(140,40,38,.6)', 1); g.line([[ex + 21, 266], [ex + 23, 310], [ex + 21, 354]], '#8f2c2b', 1.5) });[278, 308, 338].forEach(function (y, k) { g.stitch([ex + 14, y], [ex + 31, y + 1], E(8, .15 + k * .26, .38 + k * .26), VIC, 1.6) }); g.al(lo, function () { g.ell(ex + 3, 300, 2.8, 3.4, '#5a1514', '#fbe0d8', 1) }) }
  /* tube */
  var tb = E(9, .12, .8); if (tb > 0) { [0, 1].forEach(function (k) { var p = [[ex + 3, 299 + k * 2], [ex + 18, 304 + k * 4], [ex + 38, 318 + k * 4], [ex + 52, 342 + k * 3], [ex + 58, 372]]; g.tube(part(p, 0, clamp(tb * 2 - k, .001, 1)), 2.8, SIL, '#2b7f9a', 'rgba(255,255,255,.8)') }) }
  /* anterior flaps: first held open, then joined over the tube */
  if (sc > 0) { var a = morph([[ex + 6, 256], [ex + 5 + wdt, 285], [ex + 4 + wdt, 322], [ex + 2, 352], [ex - 4 + 6 * (1 - sc), 326], [ex - 6 + 6 * (1 - sc), 282]], [[ex - 2, 254], [ex + 26, 262], [ex + 27, 350], [ex - 2, 356], [ex - 9, 330], [ex - 9, 280]], an); if (an > 0) g.sv(function () { g.shadow(5, 'rgba(50,5,5,.5)', 1, 2); g.shape(a, g.lin(ex - 8, 0, ex + 30, 0, ['#c2707f', '#e59b96']), '#8f3a40', 1.3) }) }
  if (mf > 0) { var A = [[660, 258], [664, 310], [656, 366], [650, 364], [645, 310], [650, 262]], M = [[662, 254], [668, 310], [658, 368], [ex + 28, 351], [ex + 29, 310], [ex + 28, 262]], q = morph(A.map(function (p) { return [p[0], p[1]] }), M, an); g.al(mf, function () { g.sv(function () { g.shadow(5, 'rgba(50,5,5,.5)', 1, 2); g.shape(q, g.lin(ex + 28, 0, 668, 0, ['#e88f86', '#cc625c']), '#8f2f2e', 1.3) }) }) }
  if (an > 0)[272, 306, 340].forEach(function (y, k) { g.stitch([ex + 18, y], [ex + 38, y + 1], E(10, .4 + k * .17, .56 + k * .17), VIC, 1.8) });
  /* medial canthal tendon */
  g.al(1 - .55 * sacOff, function () { g.shape([[540, 254], [600, 252], [652, 246], [656, 262], [600, 268], [540, 270]], g.lin(0, 248, 0, 270, ['#fffef6', '#e6e0cc', '#c8c0a6']), 'rgba(120,110,80,.5)', 1); for (i = 0; i < 5; i++) g.line([[542, 257 + i * 3], [650, 249 + i * 3]], 'rgba(150,140,110,.4)', .6) });
  /* periosteum */
  if (peri < 1 || sacOff < 1) { var pk = E(4, .3, .7); g.al(1 - sacOff * .6, function () { g.shape([[mix(632, 690, pk), 200], [770, 200], [770, 420], [mix(612, 672, pk), 420], [mix(628, 684, pk), 310]], 'rgba(244,236,222,.94)', 'rgba(170,140,110,.6)', 1.2); g.shape([[mix(634, 600, sacOff), 200], [540, 200], [540, 420], [mix(612, 574, sacOff), 420], [mix(630, 588, sacOff), 310]], 'rgba(243,228,216,' + (.95 * (1 - sacOff)) + ')') }); g.al(1 - sacOff, function () { g.vess(V(61, 560, 230, 60, 150, 1.2, 3), 'rgba(170,60,50,.3)'); g.vess(V(67, 735, 330, 190, 120, 1.2, 3), 'rgba(170,60,50,.3)'); for (i = 0; i < 9; i++) g.line([[545 + i * 22, 205], [540 + i * 22, 300], [528 + i * 22, 415]], 'rgba(190,160,140,.28)', 1) }); if (peri > 0) g.line(part(CREST, 0, peri), '#a24a35', 2.2) }
  g.al((1 - sacOff) * .9, function () { g.shape([[540, 254], [600, 252], [652, 246], [656, 262], [600, 268], [540, 270]], g.lin(0, 248, 0, 270, ['#fffef6', '#e6e0cc', '#c8c0a6']), 'rgba(120,110,80,.55)', 1); for (i = 0; i < 5; i++) g.line([[542, 257 + i * 3], [650, 249 + i * 3]], 'rgba(150,140,110,.4)', .6) });
  /* orbicularis, split along its fibres */
  if (spl < 1) { var m = spl; [-1, 1].forEach(function (k) { g.sv(function () { g.c.translate(k * 78 * m, 0); g.shape(k < 0 ? [[530, 190], [645, 190], [640, 300], [604, 430], [530, 430]] : [[645, 190], [780, 190], [780, 430], [604, 430], [640, 300]], g.lin(560, 0, 720, 0, ['#a5322d', '#c4483f', '#9c2b27'])); for (i = 0; i < 26; i++) { var X = (k < 0 ? 548 : 640) + i * 4.4; g.line([[X + 10, 192], [X + 8, 280], [X - 12, 360], [X - 34, 430]], i % 2 ? 'rgba(255,170,150,.35)' : 'rgba(90,10,10,.35)', 1.6) } }) }) }
}
function tools(g, E) {
  function ip(t) { return along(INC, t) }
  g.use(E, 0, .55, .85, 'marker', function (t) { var q = ip(t); return [q[0], q[1], -38] });
  g.use(E, 1, .14, .55, 'cannula', [[0, 640, 268, -35, 0], [.35, 640, 300, -35, .4], [.7, 628, 340, -35, .8], [1, 618, 366, -35, 1]]);
  g.use(E, 1, .64, .86, 'forceps', [[0, 800, 700, 60, .2], [1, 800, 662, 55, .1]]);
  g.use(E, 2, .18, .75, 'blade', function (t) { var q = ip(t); return [q[0], q[1], -55] });
  g.use(E, 3, .26, .66, 'scissors', [[0, 640, 290, 60, .1], [.4, 636, 312, 60, 1], [.6, 632, 330, 60, .1], [1, 630, 340, 60, 1]], { s: .9 });
  g.use(E, 4, .1, .4, 'blade', function (t) { var q = along(CREST, t); return [q[0], q[1], -50] }, { s: .9 });
  g.use(E, 4, .5, .92, 'elevator', function (t) { return [mix(630, 594, t), 304 + 22 * Math.sin(t * 9), -14] });
  var B = [[600, 330], [598, 306], [606, 352], [616, 318], [610, 284], [632, 342], [642, 304], [632, 272], [622, 366]];
  g.use(E, 5, .08, .92, 'kerrison', function (t) { var k = clamp(t * 9, 0, 8.99), i = Math.floor(k), f = k - i, b = B[i]; return [b[0] - 2, b[1], -24, f < .55 ? 1 - f / .55 : (f - .55) / .45] });
  g.use(E, 6, .14, .97, 'probe', [[0, 508, 283, 176], [.2, 566, 298, 176], [.32, 596, 305, 176], [.8, 594, 305, 176], [1, 575, 302, 176]], { s: .85 });
  g.use(E, 6, .5, .85, 'crescent', function (t) { return [582 + 6 * t, mix(258, 350, t), -40] }, { s: .72 });
  g.use(E, 7, .15, .6, 'crescent', function (t) { return [624, mix(268, 358, t), -36] }, { s: .72 });
  g.use(E, 7, .64, .92, 'forceps', [[0, 634, 310, 8, .6], [.4, 634, 310, 8, 0], [1, 652, 310, 8, 0]], { s: .8 });
  g.use(E, 8, .14, .92, 'needleholder', function (t) { var k = clamp(t * 3, 0, 2.99), i = Math.floor(k), f = k - i; return [mix(590, 610, f), [278, 308, 338][i] - 4, -32, f] }, { s: .85 });
  g.use(E, 9, .12, .8, 'probe', function (t) { var k = t * 2 % 1; return [mix(520, 628, k), t < .5 ? mix(276, 340, k) : mix(290, 350, k), 170 + 18 * k] }, { s: .85 });
  g.use(E, 10, .16, .38, 'forceps', [[0, 652, 306, 6, .1], [1, 612, 306, 6, .1]], { s: .8 });
  g.use(E, 10, .42, .92, 'needleholder', function (t) { var k = clamp(t * 3, 0, 2.99), i = Math.floor(k), f = k - i; return [mix(592, 616, f), [272, 306, 340][i] - 4, -32, f] }, { s: .85 });
  g.use(E, 11, .5, .9, 'needleholder', function (t) { var q = along(INC, .08 + .84 * t); return [q[0], q[1], -30, t * 6 % 1] }, { s: .9 });
}
function dcrSide(g, E) {
  lac(g, { full: 1 - E(6, .5, .9), pus: 0, block: 1, pool: 1 - E(6, .5, .9) * .999, hole: E(5, .08, .92), muc: 1 - E(7, .15, .6), join: E(8, .1, .5), tube: E(9, .12, .8) * (E.s === 12 ? 1 - E(12, .3, .5) : 1), dcr: E.s === 12 }, E.T + E.p * 4);
}
SP.op('dcr', {
  name: 'External DCR', mainTitle: 'Right side, seen from the front', sideTitle: 'The same moment in the drainage system: eye, sac, bone and nose', main: dcr, side: dcrSide,
  steps: [
    { t: 'Plan the incision', d: 9, say: 'Adult with a blocked nasolacrimal duct: watering, reflux from the sac and a hard stop on syringing. Feel the anterior lacrimal crest. Mark a gently curved line about 10 to 11 mm from the medial canthus, starting just above the tendon and 10 to 15 mm long.', pearl: 'Curve the line down and outwards along the natural fold beside the nose. The scar hides there.', trap: 'Placing it closer to the canthus: the scar can bowstring into a web.', tools: 'Skin marker, ruler', ml: [['Medial canthal tendon', 580, 281, 470, 420, .3], ['Anterior lacrimal crest', 632, 320, 380, 540, .3], ['Angular vein', 694, 270, 850, 200, .3], ['Incision mark', 645, 300, 850, 400, .7]], sl: [['Swollen sac', 366, 175, 200, 260], ['Blocked duct', 367, 252, 190, 330], ['Bone', 402, 100, 480, 40], ['Nose', 535, 260, 545, 420]] },
    { t: 'Numb the area and pack the nose', d: 9, say: 'Infiltrate lignocaine with adrenaline under the skin and down to the periosteum, along the crest. Pack the middle meatus with ribbon gauze soaked in a decongestant and local anaesthetic.', pearl: 'Wait ten minutes and tilt the head up 15 to 20 degrees. A dry field makes this operation; a wet one spoils it.', trap: 'Injecting without drawing back first. The angular vessels are right there.', tools: 'Syringe with fine needle, ribbon gauze, forceps', ml: [['Infiltrate to the periosteum', 634, 330, 400, 480, .25], ['Pack in the nose', 800, 668, 800, 560, .75]] },
    { t: 'Skin incision', d: 8, say: 'Cut along the mark through skin only, with a No. 15 blade.', pearl: 'Keep the cut superficial and find the plane by blunt dissection. The angular vein can then be seen and moved towards the nose.', trap: 'One deep stab to bone. It cuts the angular vessels and the field fills with blood.', tools: 'No. 15 blade, bipolar cautery', ml: [['Skin only', 646, 300, 420, 460, .4]] },
    { t: 'Split the muscle and reach bone', d: 9, say: 'Spread the orbicularis along its fibres down to the periosteum. Traction sutures or a self-retaining retractor hold the wound open.', pearl: 'Splitting along the fibres, not across them, spares the muscle that pumps the tears.', tools: 'Blunt scissors, 4-0 silk traction sutures or retractor', ml: [['Orbicularis fibres', 612, 345, 240, 560, .3, .62], ['Tendon', 612, 260, 220, 170, .7], ['Periosteum', 672, 330, 830, 540, .7]] },
    { t: 'Lift the periosteum and sac', d: 10, say: 'Cut the periosteum just in front of the anterior lacrimal crest. Lift it off the bone and roll the sac outwards, out of its fossa.', pearl: 'Stay on bone. The plane between periosteum and fossa is almost bloodless.', trap: 'Pushing the elevator through the thin lacrimal bone before you mean to.', tools: 'Blade, Freer elevator', ml: [['Anterior lacrimal crest', 629, 320, 830, 180, .3], ['Lacrimal sac', 575, 310, 190, 260, .75], ['Lacrimal fossa', 606, 345, 250, 590, .85]] },
    { t: 'Open the bone', d: 13, say: 'Start where the bone is thinnest, at the suture between the lacrimal bone and the maxilla. Enlarge the opening bite by bite to about 15 mm, forwards past the crest and down to the start of the duct.', pearl: 'Slip the punch between bone and nasal lining each time. An intact lining gives you good flaps.', trap: 'Twisting the punch, or going high above the tendon level: that is how the skull base is cracked and CSF leaks.', tools: 'Kerrison bone punches (small, then large), or a drill', ml: [['Start at the thin suture line', 598, 330, 230, 590, .08, .4], ['Nasal lining, still intact', 628, 325, 820, 600, .6], ['About 15 mm across', 640, 285, 820, 130, .75]], sl: [['Opening in the bone', 404, 178, 220, 330, .3]] },
    { t: 'Open the sac', d: 10, say: 'Pass a probe through the canaliculus to tent the inner wall of the sac. Cut from fundus to duct over the probe, with short relaxing cuts at each end to make flaps.', pearl: 'See the probe tip bare inside the sac. If you see only a tent, a layer is still uncut. Look for stones, and take a biopsy if anything looks odd.', trap: 'Cutting too deep and injuring the common opening on the far wall.', tools: 'Bowman probe 0 or 00, crescent blade, Westcott scissors', ml: [['Probe tents the sac wall', 592, 304, 210, 540, .3, .55], ['Common opening', 578, 300, 200, 170, .85]] },
    { t: 'Open the nasal lining', d: 10, say: 'Cut the nasal lining to match the opening in the sac. This makes a larger front flap and a smaller back flap.', pearl: 'Take the nasal pack out, or pull it back, before you cut, so it is not caught in the blade or in a suture.', trap: 'Heavy cautery on the flap edges. Burnt edges scar, and a scarred opening closes.', tools: 'Crescent blade, scissors, fine forceps', ml: [['Inside of the nose', 626, 315, 480, 610, .65], ['Front flap', 657, 312, 850, 220, .8]] },
    { t: 'Join the back flaps', d: 10, say: 'Suture the back flap of the sac to the back flap of the nasal lining with 6-0 absorbable sutures.', pearl: 'If the back flaps are small, many surgeons trim them and join only the front ones. Results are similar.', tools: 'Needle holder with a small half-circle needle, 6-0 polyglactin', ml: [['Sac side', 582, 330, 210, 560, .3], ['Nasal side', 610, 335, 800, 570, .3]] },
    { t: 'Pass the silicone tube', d: 10, say: 'Pass the tube through the upper and lower canaliculi, through the opening and down into the nose. Tie the ends so that the loop at the eye lies loose.', pearl: 'A tube matters most when the common canaliculus is tight, or the operation is a repeat. In a simple case it is optional.', trap: 'A tight loop: it cheese-wires the puncta.', tools: 'Bicanalicular silicone tube on metal probes, retrieving hook', ml: [['Silicone tube', 606, 322, 800, 580, .5], ['Common opening', 578, 300, 190, 180, .3]] },
    { t: 'Join the front flaps', d: 10, say: 'Bring the front flaps together over the tube with two or three sutures. The sac and the nose are now one lined channel.', pearl: 'Hitch the flaps up to the overlying muscle. It keeps the roof of the channel from falling in.', tools: '6-0 polyglactin, needle holder, forceps', ml: [['Front flaps joined', 605, 306, 240, 570, .75], ['Tube passes beneath', 618, 350, 810, 580, .75]] },
    { t: 'Close in layers', d: 11, say: 'Close the orbicularis with absorbable sutures, then the skin with fine 6-0 sutures. Put the tendon back if it was released.', pearl: 'Tell the patient: no nose blowing for a week. A little blood-stained discharge is expected; steady bleeding is not.', tools: '6-0 polyglactin, 6-0 nylon or polypropylene', ml: [['Skin sutures, out at about a week', 636, 330, 420, 520, .85]] },
    { t: 'The new route for tears', d: 11, say: 'Tears now go from the sac straight into the middle of the nose, past the blocked duct. The tube is commonly removed in the clinic at 4 to 8 weeks, sometimes later.', pearl: 'Syringe at follow-up. Free flow to the nose with a dry eye is the result you want.', ml: [['Scar in the natural fold', 634, 330, 420, 520, .1]], sl: [['Duct still blocked', 367, 252, 190, 330], ['New opening', 404, 180, 220, 260], ['Tears reach the nose', 446, 290, 480, 420]] }
  ],
  compare: { title: 'Tear drainage before and after DCR', before: 'The duct is blocked. The sac fills and swells, and tears run down the cheek.', after: 'Tears drain through the new opening into the nose. The blocked duct is left alone.',
    drawBefore: function (g, T) { g.c.scale(.807, .87); lac(g, { full: 1, block: 1, pool: 1 }, T) }, drawAfter: function (g, T) { g.c.scale(.807, .87); lac(g, { block: 1, hole: 1, join: 1, dcr: 1 }, T) } }
});

/* ---------- probing for congenital blockage: the anatomy is the main view because the probe is passed by feel ---------- */
function probeAt(E) {
  var s = E.s, q;
  if (s === 2) { q = E(2, .15, .42); var h = E(2, .5, .92); q = [mix(262, 262, q), mix(78, 113, q), -90]; if (h > 0) q = [mix(262, 340, h), mix(113, 138, h), mix(-90, -167, Math.min(1, h * 1.7))]; return q }
  if (s === 3) { var a = E(3, .1, .5), k = E.p > .5 && E.p < .8 ? Math.abs(Math.sin((E.p - .5) * 31)) * 3 : 0; return [mix(340, 383, a) - k, mix(138, 152, a), -166] }
  if (s === 4) { var r = E(4, .08, .4), d = E(4, .45, .92), u = along(DUCT, d * .82); return d > 0 ? [u[0], u[1], mix(-90, -97, d)] : [mix(383, 366, r), mix(152, 224, r), mix(-166, -90, r)] }
  if (s === 5) { var e = E(5, .1, .42) * .13 + E(5, .5, .58) * .05, w = along(DUCT, .82 + e); return [w[0], w[1] + 10 * E(5, .5, .58), -98] }
  if (s === 6) { var o = E(6, .02, .16); return o < 1 ? [mix(408, 366, o), mix(398, -40, o), -96] : null }
  return null;
}
function prodraw(g, E, face) {
  var pr = probeAt(E), dil = E.s === 1, open = E(5, .5, .58), fl = E.s === 6 && E.p > .4, T = E.T + E.p * 4;
  lac(g, { infant: 1, block: 1 - open, full: .55 * (1 - open), pool: E.s < 6 ? 1 : 0, patent: E.s === 7 || fl ? 1 : 0, col: fl ? 'rgba(150,215,40,.95)' : null, probe: pr && function (g) { g.sv(function () { g.z = .8; }); g.at(pr[0], pr[1], pr[2], .92, function () { SP.tools.longprobe(g) }) } }, T);
  if (open > 0 && E.s === 5) g.al(1 - E(5, .7, .95), function () { g.ell(408, 394, 10 + 26 * E(5, .5, .8), 10 + 26 * E(5, .5, .8), null, '#ffd45c', 3) });
}
SP.op('probing', {
  name: 'Probing (infant)', mainTitle: 'Right side, seen through the tissues', sideTitle: 'What you see from outside: only the angle of the probe tells you where the tip is',
  main: function (g, E) {
    var z = 1.613; g.z = 1; g.tf = [0, -28, z]; g.c.translate(0, -28); g.c.scale(z, z); g.z = z; prodraw(g, E);
    g.use(E, 1, .16, .86, 'probe', [[0, 262, 100, -90], [.4, 262, 122, -90], [.6, 262, 118, -90], [.8, 262, 124, -88], [1, 262, 120, -90]], { s: 1.2 });
    g.use(E, 6, .28, .97, 'cannula', [[0, 262, 160, 118, 0], [.2, 268, 172, 128, 0], [1, 268, 172, 128, 1]], { s: .85, fluid: 'rgba(150,215,40,.85)' });
  },
  side: function (g, E) {
    g.skin(0, 0, 620, 460); g.rect(330, 0, 290, 460, 0, g.lin(330, 0, 620, 0, [[0, 'rgba(120,60,35,0)'], [.35, 'rgba(110,52,30,.22)'], [.65, 'rgba(255,232,210,.55)'], [1, 'rgba(110,55,30,.25)']]));
    g.ell(500, 420, 26, 12, '#4a211a', null, 0, -12); g.line([[452, 440], [450, 400], [468, 374]], 'rgba(110,50,30,.35)', 6);
    var o = E(2, .5, .7) * (1 - E(4, .1, .3)); var ly = g.eyeFront({ x: 210, y: 225, w: 292, med: 1, mrd1: 50, mrd2: 54, puncta: 1, tear: E.s < 6 ? 1 : 0, gx: 0 });
    var P = [ly.up[6][0], ly.up[6][1]], pr = probeAt(E); g.z = 1;
    if (pr) { var dep = E.s === 2 ? (pr[2] > -92 ? clamp(pr[1] - 100, 0, 16) : 16 + pr[0] - 262) : E.s === 3 ? 95 + pr[0] - 340 : E.s === 4 ? mix(130, 230, E(4, .45, .92)) : 250; if (E.s === 6) dep = 250 * (1 - E(6, .02, .16)); var A = pr[2] * Math.PI / 180;
      g.sv(function () { var c = g.c, base = [P[0] + Math.cos(A) * -4, P[1] + Math.sin(A) * -4]; c.save(); c.translate(P[0], P[1]); c.rotate(A); c.beginPath(); c.rect(0, -60, 900, 120); c.clip(); c.translate(-dep * .9, 0); SP.tools.longprobe(g); c.restore() }) }
    g.use(E, 1, .16, .86, 'probe', [[0, P[0], P[1] - 14, -90], [.4, P[0], P[1] + 6, -90], [.6, P[0], P[1], -90], [.8, P[0], P[1] + 6, -88], [1, P[0], P[1], -90]], { s: 1 });
    g.use(E, 6, .28, .97, 'cannula', [[0, ly.lo[6][0], ly.lo[6][1], 118, 0], [.2, ly.lo[6][0] + 6, ly.lo[6][1] + 4, 128, 0], [1, ly.lo[6][0] + 6, ly.lo[6][1] + 4, 128, 1]], { s: .8, fluid: 'rgba(150,215,40,.85)' });
    if (E.s === 6 && E.p > .5) g.drops([[500, 424], [506, 450], [508, 480]], 3, E.T + E.p * 4, .5, 6, 'rgba(150,215,40,.95)');
  },
  steps: [
    { t: 'Is it time to probe?', d: 9, say: 'The usual cause is a thin membrane at the lower end of the duct, at the valve of Hasner. Teach sac massage first: most babies clear by about 12 months. Probe if watering and discharge go on beyond that.', pearl: 'A large cornea, photophobia or a hazy cornea means congenital glaucoma until you have excluded it.', trap: 'Probing an acutely infected sac. Treat the infection first.', ml: [['Membrane at the valve of Hasner', 406, 384, 300, 610, .1], ['Lacrimal sac', 366, 178, 830, 120, .1], ['Tears overflow', 212, 250, 160, 540, .1]] },
    { t: 'Dilate the punctum', d: 8, say: 'Under general anaesthesia, dilate the upper punctum gently, with the dilator held at right angles to the lid margin.', pearl: 'Many surgeons use the upper punctum, so that any damage spares the lower canaliculus.', tools: 'Punctum dilator', ml: [['Upper punctum', 262, 118, 160, 90, .3]] },
    { t: 'In, then along the canaliculus', d: 10, say: 'Enter vertically for about 2 mm. Then turn the probe flat and slide it along the canaliculus towards the nose, with the lid pulled outwards.', pearl: 'Keep the lid on the stretch. It straightens the canaliculus and prevents a kink.', trap: 'Pushing when the lid puckers towards the nose. You are in a fold and about to make a false passage.', tools: 'Bowman probe 0 or 00', ml: [['Vertical part, about 2 mm', 262, 108, 170, 60, .15, .5], ['Horizontal part', 305, 116, 640, 60, .65]] },
    { t: 'Feel the hard stop', d: 8, say: 'Go on until the tip meets bone: the inner wall of the lacrimal fossa. This is the hard stop.', pearl: 'A spongy, soft stop means the tip is still in the canaliculus, not in the sac.', tools: 'Bowman probe', ml: [['Hard stop: bone behind the sac', 387, 152, 760, 70, .45]] },
    { t: 'Turn and go down the duct', d: 10, say: 'Draw back a millimetre. Swing the probe up against the brow until it stands vertical, then slide it down the duct: downwards, slightly backwards and outwards.', pearl: 'Let the probe find its own way, with the weight of your fingers only.', trap: 'Force. If it does not slide, draw back and try again; do not drive it through.', tools: 'Bowman probe', ml: [['Probe turned through 90 degrees', 366, 120, 780, 90, .4], ['Nasolacrimal duct', 372, 290, 190, 420, .55]] },
    { t: 'Through the membrane', d: 9, say: 'Near the floor of the nose there is slight resistance, then a small give as the tip goes through the membrane.', pearl: 'Check with a second probe under the inferior turbinate. Metal touching metal proves the first is in the nose.', tools: 'Bowman probe, second probe or endoscope', ml: [['Membrane opens', 408, 394, 250, 620, .45], ['Inferior turbinate', 495, 340, 840, 420, .2]] },
    { t: 'Prove that it is open', d: 10, say: 'Take the probe out. Syringe with fluorescein-stained saline and recover it from the nose with a fine suction catheter.', pearl: 'Use a small volume, with suction ready. The airway matters more than the syringing.', tools: 'Lacrimal cannula, fluorescein-stained saline, suction', ml: [['Stained saline goes down', 370, 280, 190, 470, .5], ['Recovered from the nose', 455, 424, 790, 560, .55]] },
    { t: 'Result', d: 9, say: 'Tears reach the nose under the inferior turbinate. If watering returns, options are repeat probing, balloon dilatation or a silicone tube.', pearl: 'Success is lower in older children and when the blockage is more than a simple membrane.', ml: [['Duct open to the nose', 408, 390, 250, 610, .1], ['Dry cheek', 200, 250, 150, 520, .1]] }
  ],
  compare: { title: 'Before and after probing', before: 'A membrane closes the lower end of the duct. Tears and mucus collect above it.', after: 'The membrane is open. Tears drain under the inferior turbinate.',
    drawBefore: function (g, T) { g.c.scale(.807, .87); lac(g, { infant: 1, full: .6, block: 1, pool: 1, pus: 0 }, T) }, drawAfter: function (g, T) { g.c.scale(.807, .87); lac(g, { patent: 1 }, T) } }
});
SP.lac = lac; SP.UPC = UPC; SP.LOC = LOC; SP.DUCT = DUCT;
})();
