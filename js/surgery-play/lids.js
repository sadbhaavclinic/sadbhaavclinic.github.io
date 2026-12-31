/* Animated operations: levator resection, frontalis sling, lower lid entropion and ectropion. Needs core.js. */
(function () {
'use strict';
var mix = SP.mix, along = SP.along, part = SP.part, morph = SP.morph, clamp = SP.clamp, V = SP.vessels, arc = SP.arc;
var BLK = '#16181c', VIC = '#7b46b8', BLU = '#2c5fb3', SIL = '#7fd0e8';
function face(g, o) {
  g.skin(-300, -300, 1700, 1300);
  g.rect(780, -300, 600, 1300, 0, g.lin(780, 0, 1200, 0, ['rgba(110,52,30,0)', 'rgba(110,52,30,.3)', 'rgba(255,226,198,.4)']));
  g.sv(function (c) { c.translate(500, o.cy - 90); c.scale(1.35, .7); g.ell(0, 0, 260, 260, g.rad(0, 0, 40, 260, ['rgba(110,50,30,.2)', 'rgba(110,50,30,0)'])) });
  var r = SP.rng(3), i, by = o.brow; if (by != null) for (i = 0; i < 260; i++) { var t = i / 260, x = mix(170, 800, t), y = by - 46 * Math.sin(t * 2.6) + r() * 36 + t * 22; g.line([[x, y], [x - 16 - r() * 14, y - 7 - r() * 9]], 'rgba(30,16,10,.75)', 2.5) }
}
/* ---------- section through the lids. Globe centre 0,0, radius 130, looking right. o.up / o.lo = angle of the lid margin; o.rot = extra turn of the lower tarsus ---------- */
function pol(a, r) { a *= Math.PI / 180; return [Math.cos(a) * r, Math.sin(a) * r] }
function lidSec(g, o) {
  var R = 130, u = o.up, l = o.lo == null ? 20 : o.lo, i;
  g.rect(-400, -400, 1000, 1000, 0, '#eef3f6');
  g.shape([[-200, -330], [130, -330], [205, -262], [214, -205], [178, -168], [150, -120], [60, -60], [-200, -60]], g.lin(0, -300, 160, -80, ['#f6d9a0', '#f1cf8c', '#e8bd78']));
  g.shape([[-200, 60], [80, 90], [142, 110], [168, 170], [172, 330], [-200, 330]], g.lin(0, 80, 140, 320, ['#f6d9a0', '#efc885', '#e3b46f']));
  g.shape([[-200, -330], [92, -330], [122, -262], [104, -214], [40, -196], [-200, -190]], g.lin(0, -320, 0, -190, ['#efe3c4', '#d8c594']), '#b79f70', 1.4);
  g.shape([[-200, 236], [70, 196], [104, 214], [110, 330], [-200, 330]], g.lin(0, 200, 0, 330, ['#efe3c4', '#d8c594']), '#b79f70', 1.4);
  /* frontalis and skin of the brow */
  var bl = o.brow || 0;
  g.line([[150, -340], [170, -280 - bl], [186, -236 - bl]], '#b8473f', 15);
  /* upper lid: levator, Muller, tarsus, skin */
  var tarT = u - 32, wh = [-20, -178], tt = pol(tarT, R + 13), res = o.detach || 0, adv = o.adv || 0;
  var lev = [[-190, -96], wh, [58, -166], pol(tarT - 18, R + 34), pol(tarT + 4, R + 20)]; if (res) lev = [[-190, -96], wh, [52, -172], pol(tarT - 26, R + 44), pol(mix(tarT - 12, tarT + 4, adv), R + mix(40, 21, adv))];
  g.line([[-190, -84], [-40, -152], [40, -146], pol(tarT - 14, R + 17), pol(tarT, R + 13)], '#c86a5e', 5);
  g.line(part(lev, 0, .5), '#a8322c', 13); g.line(part(lev, 0, .5), '#cf5a50', 5); g.line(part(lev, .48, 1), '#f7f2e6', 6.5); g.line(part(lev, .48, 1), 'rgba(150,140,110,.55)', 1);
  if (!o.septopen) g.line([[118, -232], [140, -180], pol(tarT - 24, R + 40)], '#efe8d8', 3.4);
  function lidShape(m, s, rot, piv) {
    var up = s < 0, f = function (a, r) { var p = pol(m + s * a, r); if (rot) { var c = pol(m + s * piv, R + 13), q = rot * Math.PI / 180, dx = p[0] - c[0], dy = p[1] - c[1], k = clamp((piv + 6 - a) / 8, 0, 1); q *= k; p = [c[0] + dx * Math.cos(q) - dy * Math.sin(q), c[1] + dx * Math.sin(q) + dy * Math.cos(q)] } return p };
    var sk = up ? [f(0, R + 36), f(12, R + 40), f(26, R + 39), f(38, R + 42), [172, -196], [212, -222 - bl], [214, -262 - bl], [196, -340]] : [f(0, R + 34), f(12, R + 37), f(26, R + 40), [164, 178], [174, 240], [176, 340]];
    var inn = up ? [f(0, R + 24), f(12, R + 27), f(26, R + 27), f(38, R + 31), [158, -190], [196, -224 - bl], [198, -262 - bl], [182, -340]] : [f(0, R + 23), f(12, R + 26), f(26, R + 28), [150, 180], [160, 240], [162, 340]];
    g.raw(SP.sample(sk).concat(SP.sample(inn).slice().reverse()), '#d99a76', '#9c5f42', 1.2);
    var orb = up ? [f(2, R + 25), f(20, R + 28), f(36, R + 32), [150, -186], [170, -210 - bl]] : [f(2, R + 24), f(20, R + 28), f(34, R + 32), [150, 200], [152, 260]]; g.line(orb, '#b8473f', 6);
    var T = [f(0, R + 5), f(16, R + 5), f(30, R + 7), f(31, R + 16), f(16, R + 20), f(0, R + 20)]; g.shape(T, '#fbf5e4', '#b9a77e', 1.5); for (i = 3; i < 28; i += 5) g.seg([f(i, R + 8), f(i, R + 17)], 'rgba(200,170,90,.6)', 2);
    g.line([f(-.5, R + 4), f(16, R + 3), f(30, R + 4)], '#e58f86', 2.4);
    g.raw([f(-.5, R + 4), f(-.5, R + 36), f(3, R + 37), f(3, R + 4)], '#e0a588', '#9c5f42', 1);
    var b = f(0, R + 33); for (i = 0; i < 3; i++) { var a = f(-4 - i * 2, R + 58 - i * 4), q = f(-1 + i, R + 34 - i * 3), mid = f(-1, R + 48); if (o.lashin && !up) { a = f(-13 - i * 3, R + 40 - i * 5); mid = f(-7, R + 44) } g.line([q, mid, a], '#23130d', 1.8) }
    return f;
  }
  /* globe */
  g.sv(function () { g.shadow(8, 'rgba(60,40,30,.35)', 0, 2); g.ell(0, 0, R, R, g.rad(-30, -40, 10, R, ['#ffffff', '#f4ece4', '#dccbbd']), '#b9a48f', 1.4) });
  g.shape([pol(-29, R), pol(-15, R + 13), pol(0, R + 18), pol(15, R + 13), pol(29, R), pol(15, R - 2), pol(-15, R - 2)], g.lin(110, 0, 150, 0, ['#a9d3e8', '#e2f2f9']), '#6d9fb8', 1.6);
  g.line([pol(-27, R - 6), [103, -26]], '#6d3f1c', 6); g.line([pol(27, R - 6), [103, 26]], '#6d3f1c', 6); g.ell(88, 0, 16, 40, '#e9efe2', '#93a08f', 1.2);
  if (o.ulcer) g.al(o.ulcer, function () { g.ell(R + 13, 26, 5, 12, 'rgba(120,200,60,.75)', null, 0, 20) });
  /* lower lid retractors, orbital septum */
  var U = lidShape(u, -1);
  var rr = o.rot || 0, L = lidShape(l, 1, rr, 30), att = o.retr == null ? 1 : o.retr, end = pol(l + 32, R + 12), los = pol(l + 54, R + 26);
  g.line([[-190, 100], [-20, 150], [50, 146], [mix(los[0], end[0], att), mix(los[1], end[1], att)]], '#f7f2e6', 5); g.line([[-190, 100], [-20, 150], [10, 149]], '#b8473f', 10);
  if (o.retrs) g.stitch([end[0] - 5, end[1] + 5], [end[0] + 6, end[1] - 9], o.retrs, VIC, 2.6);
  if (o.levs) { var e = pol(tarT + 5, R + 14); g.stitch([e[0] - 8, e[1] - 10], [e[0] + 6, e[1] + 9], o.levs, VIC, 2.6) }
  if (o.sling) { var sl = [pol(u - 9, R + 22), pol(u - 30, R + 25), [138, -170], [176, -216 - bl], [168, -270 - bl]]; g.tube(part(sl, 0, o.sling), 6, SIL, '#2b7f9a', '#fff') }
  return { U: U, L: L };
}
function sideLid(f, tx, ty, z) { return function (g, E) { g.tf = [tx, ty, z]; g.c.translate(tx, ty); g.c.scale(z, z); lidSec(g, f(E)) } }
/* ---------- levator resection ---------- */
var EX = 500, EY = 400, EW = 600, OPEN = 78, PT = 22, SHUT = -88;
function skinWound(g, c, wd, o, up, dn, fn, edge) { /* horizontal wound: centre c, half width wd, opening o */
  var L = arc(c[0], c[1] + 60, wd, 60, 198, 342, 18), T = L.map(function (p, i) { return [p[0], p[1] - up * o * Math.pow(Math.sin(i / 18 * Math.PI), .7)] }), B = L.map(function (p, i) { return [p[0], p[1] + dn * o * Math.pow(Math.sin(i / 18 * Math.PI), .7)] });
  if (o > .01) { var S = T.concat(B.slice().reverse()); g.sv(function () { g.shadow(9, 'rgba(60,10,5,.6)', 0, 0); g.raw(S, '#7d1b18') }); g.clip(S, fn, false);[T, B].forEach(function (p) { g.line(p, '#a2332b', 4); g.line(p, '#f2d08c', 1.8) }) } return { L: L, T: T, B: B };
}
function lev(g, E) {
  var z = 1 + .35 * E(2, 0, .2) - .35 * E(6, 0, .2); g.cam(500, mix(340, 318, (z - 1) / .35), z); face(g, { cy: EY, brow: 118 });
  var shut = E(1, 0, .12) * (1 - E(6, .08, .3)), res = E(6, .12, .45), h = E.s === 6 && E.p > .45 ? OPEN + 9 * Math.sin((E.p - .45) * 14) * (1 - E(6, .6, .85)) : mix(PT, OPEN, res); h = mix(h, SHUT, shut); if (E.s === 7 || E.s === 8) h = mix(OPEN, SHUT * .4, E.s === 7 ? E(7, 0, .12) : 1 - E(8, .88, 1));
  g.eyeFront({ x: EX, y: EY, w: EW, med: 1, mrd1: h, mrd2: 100, crease: E.s === 0 || E.s === 9 ? 1 : 0 });
  var cy = mix(300, 284, res) - (1 - shut) * 14 * (E.s < 6 ? 1 : 0);
  if (E.s === 0) g.al(E(0, .45, .85), function () { var L = arc(500, 346, 215, 60, 198, 342, 18); g.line(L.slice(0, Math.ceil(19 * E(0, .45, .85))), '#3a2b8f', 4) });
  if (E.s >= 1 && E.s < 9) {
    var cut = E(1, .2, .75), op = .16 * E(1, .5, .95) + .84 * E(2, .3, .8), clos = E(8, .1, .45); op = op * (1 - clos) * (E.s >= 6 ? mix(1, .5, E(6, .1, .4)) + (E.s >= 7 ? .4 * E(7, 0, .12) : 0) : 1);
    if (cut < 1) { g.line(arc(500, cy + 60, 215, 60, 198, 342, 18), '#3a2b8f', 3); g.line(part(arc(500, cy + 60, 215, 60, 198, 342, 9), 0, cut), '#8e2018', 5) }
    else { var W = skinWound(g, [500, cy], 215, op, 74, 46, function () { inLid(g, E, cy, op) }); if (clos >= 1) { g.line(W.L, '#a4493b', 2.4) } }
    var i; for (i = 0; i < 7; i++) { var a = (207 + i * 21) * Math.PI / 180, x = 500 + Math.cos(a) * 215, y = cy + 60 + Math.sin(a) * 60; g.stitch([x, y - 12], [x, y + 12], E(8, .45 + i * .06, .55 + i * .06), BLK, 2.2) }
  }
  lt(g, E, cy);
}
function inLid(g, E, cy, op) {
  var i, spl = E(2, .35, .85), sep = E(3, .12, .5), fat = E(3, .4, .85), det = E(4, .15, .75), adv = E(5, .25, .95), trim = E(7, .25, .6);
  g.rect(250, cy - 110, 500, 220, 0, '#c86a5e'); g.vess(V(91, 300, cy - 70, 60, 170, 2, 3), 'rgba(140,20,24,.5)'); g.vess(V(97, 690, cy - 70, 120, 170, 2, 3), 'rgba(140,20,24,.5)'); for (i = 0; i < 40; i++) g.line([[262 + i * 12, cy - 100], [264 + i * 12, cy + 20]], 'rgba(255,200,190,.16)', 2);
  /* tarsus */
  g.shape([[290, cy + 26], [400, cy + 6], [500, cy], [600, cy + 6], [710, cy + 26], [710, cy + 110], [290, cy + 110]], g.lin(0, cy, 0, cy + 70, ['#fffdf4', '#efe6cd']), '#c9b98f', 1.6); for (i = 0; i < 26; i++) g.line([[318 + i * 15, cy + 20], [318 + i * 15, cy + 90]], 'rgba(205,180,110,.32)', 2.4);
  /* aponeurosis */
  var ye = mix(cy + 26, cy - 26, det), y2 = mix(ye, cy + 32, adv), ex = E(5, .5, .95) * (1 - trim);
  g.sv(function () { if (det) g.shadow(7, 'rgba(60,10,10,.45)', 0, 3); g.shape([[268, cy - 130], [732, cy - 130], [716, cy - 30], [mix(705, 690, det), y2 + 12], [600, y2 + 2], [500, y2 - 2], [400, y2 + 2], [mix(295, 310, det), y2 + 12], [284, cy - 30]], g.lin(0, cy - 120, 0, y2, ['#b8473f', '#d98d80', '#f6f0e4', '#fffdf6']), '#c3b79c', 1.6) }); for (i = 0; i < 34; i++) g.line([[290 + i * 12.6, cy - 122], [294 + i * 12.2, y2 - 4]], 'rgba(170,150,120,.28)', 1.6);
  /* spare tissue beyond the sutures */
  if (ex > 0 || (E.s === 6)) { var k = E.s >= 6 ? 1 - trim : ex; if (k > 0) g.shape([[330, y2 + 6], [420, y2 - 2], [500, y2 - 5], [580, y2 - 2], [670, y2 + 6], [660, y2 + 6 + 20 * k], [500, y2 + 26 * k], [340, y2 + 6 + 20 * k]], 'rgba(255,250,238,.96)', '#b9a77e', 1.6) }
  [500, 415, 585].forEach(function (x, j) { g.stitch([x, y2 - 16], [x, y2 + 16], E(5, .3 + j * .2, .5 + j * .2), VIC, 3) });
  /* preaponeurotic fat, drawn up with the septum */
  if (sep > 0) { var fy = mix(cy + 4, cy - 62, fat); [[330, 0], [400, -8], [470, 3], [540, -6], [610, 2], [676, -4]].forEach(function (p, j) { g.ell(p[0], fy + p[1] - 14, 46, 27, g.rad(p[0] - 10, fy - 24, 3, 44, ['#ffe9a0', '#f5cd62', '#dba63c'])); }) }
  if (sep < 1) g.al(1 - fat, function () { g.shape([[250, cy - 120], [750, cy - 120], [750, mix(cy + 40, cy - 30, sep)], [500, mix(cy + 24, cy - 42, sep)], [250, mix(cy + 40, cy - 30, sep)]], 'rgba(246,238,222,.93)', '#cbb893', 1.4); g.vess(V(101, 380, cy - 60, 10, 200, 1.4, 2), 'rgba(180,60,50,.35)') });
  if (sep > 0 && sep < 1 || E.s === 3) g.al(1 - fat, function () { g.shape([[250, mix(cy + 30, cy + 34, sep)], [500, cy + 16 + 8 * sep], [750, cy + 34], [750, cy + 60], [250, cy + 60]], 'rgba(246,238,222,.9)', '#cbb893', 1.2) });
  /* orbicularis */
  if (spl < 1)[-1, 1].forEach(function (s) { g.sv(function (c) { c.translate(0, s * 90 * spl); g.rect(250, s < 0 ? cy - 120 : cy, 500, 120, 0, g.lin(0, cy - 60, 0, cy + 60, ['#a5322d', '#c4483f', '#9c2b27'])); for (i = 0; i < 16; i++) { var y = (s < 0 ? cy - 116 : cy + 3) + i * 7.4; g.line([[255, y + 14], [500, y], [745, y + 14]], i % 2 ? 'rgba(255,170,150,.35)' : 'rgba(90,10,10,.35)', 2) } }) });
}
function lt(g, E, cy) {
  function cr(t) { return along(arc(500, cy + 60, 215, 60, 198, 342, 9), t) }
  g.use(E, 0, .45, .85, 'marker', function (t) { var q = along(arc(500, 346, 215, 60, 198, 342, 9), t); return [q[0], q[1], -50] });
  g.use(E, 1, .2, .75, 'blade', function (t) { var q = cr(t); return [q[0], q[1], -40] });
  g.use(E, 2, .3, .85, 'scissors', function (t) { return [mix(340, 640, t), cy, -35, Math.abs(Math.sin(t * 14))] }, { s: .9 });
  g.use(E, 3, .12, .5, 'scissors', function (t) { return [mix(340, 650, t), cy, -35, Math.abs(Math.sin(t * 14))] }, { s: .85 });
  g.use(E, 3, .55, .95, 'forceps', function (t) { return [560, mix(cy, cy - 50, t), -60, .2] }, { s: .85 });
  g.use(E, 4, .15, .75, 'scissors', function (t) { return [mix(330, 660, t), cy + 14, -30, Math.abs(Math.sin(t * 14))] }, { s: .85 });
  g.use(E, 4, .2, .95, 'forceps', function (t) { return [460, mix(cy + 16, cy - 28, t), -112, .05] }, { s: .85 });
  g.use(E, 5, .28, .95, 'needleholder', function (t) { var i = Math.min(2, Math.floor(t * 3)); return [[500, 415, 585][i] + 6, cy + 10, -30, t * 3 % 1] }, { s: .9 });
  g.use(E, 7, .25, .6, 'scissors', function (t) { return [mix(340, 650, t), cy + 46, -25, Math.abs(Math.sin(t * 12))] }, { s: .85 });
  g.use(E, 8, .45, .9, 'needleholder', function (t) { var q = cr(.04 + .92 * t); return [q[0], q[1], -40, t * 7 % 1] }, { s: .9 });
}
function eyeCmp(o, brow) { return function (g, T) { g.sv(function (c) { c.scale(.62, .62); c.translate(-95, -20); face(g, { cy: 370, brow: brow == null ? 118 : brow }); o(g, T) }) } }
SP.op('levator', {
  name: 'Ptosis: levator resection', mainTitle: 'Right upper lid, seen from the front', sideTitle: 'The same moment in a section through the lids', main: lev,
  side: sideLid(function (E) { var r = E(6, .12, .45); return { up: mix(-2, -18, r), detach: E(4, .15, .75), adv: E(5, .25, .95), septopen: E(3, .12, .5) > .5, levs: E(5, .3, .5) } }, 210, 262, .98),
  steps: [
    { t: 'Measure and mark', d: 9, say: 'Best when levator function is fair or good. Exclude myasthenia, third nerve palsy and Horner syndrome first. Mark the skin crease to match the other eye.', pearl: 'Mark while the patient is sitting up, before the injection distorts the lid.', trap: 'Forgetting Bell’s phenomenon and dry eye. A weak eye cannot protect itself from a higher lid.', tools: 'Marker, caliper', ml: [['Lid covers the pupil', 500, 378, 800, 560, .1], ['Skin crease mark', 640, 302, 840, 210, .7]], sl: [['Levator', -60, -152, 110, 60], ['Tarsus', 143, -40, 520, 260]] },
    { t: 'Incise the crease', d: 8, say: 'With a corneal guard in place, cut along the crease through skin.', pearl: 'Inject little. A large volume or adrenaline changes the lid height and misleads you later.', tools: 'No. 15 blade, corneal protector', ml: [['Skin only', 420, 288, 200, 190, .6]] },
    { t: 'Open the orbicularis', d: 8, say: 'Divide the orbicularis in the line of the cut. The orbital septum shows as a pale sheet.', pearl: 'Press on the globe through the lower lid. If fat bulges behind the sheet, the sheet is septum.', tools: 'Westcott scissors, bipolar cautery', ml: [['Orbital septum', 500, 268, 800, 150, .75], ['Tarsus lies below', 560, 336, 830, 500, .85]] },
    { t: 'Open the septum', d: 9, say: 'Open the septum across its width. Preaponeurotic fat rolls forward. The levator aponeurosis is directly behind it.', pearl: 'The yellow fat is your landmark. What lies just beneath it is levator.', trap: 'Cutting the septum too low, where it has already joined the aponeurosis.', tools: 'Westcott scissors, retractor', ml: [['Preaponeurotic fat', 610, 232, 840, 140, .6], ['Levator aponeurosis', 440, 290, 180, 180, .8]] },
    { t: 'Free the levator', d: 9, say: 'Detach the aponeurosis from the tarsus and lift it off Müller’s muscle, which is red and vascular.', pearl: 'Cautery to the arcade on the upper tarsal border first keeps this step dry.', tools: 'Westcott scissors, fine forceps', ml: [['Free edge of levator', 570, 272, 820, 160, .8], ['Müller’s muscle', 480, 292, 180, 180, .8], ['Tarsus', 560, 335, 830, 500, .5]] },
    { t: 'Advance and suture', d: 11, say: 'Draw the levator down over the tarsus. Place three partial-thickness sutures: the centre one first, then one on each side.', pearl: 'The centre suture sets the height. The side sutures set the curve.', trap: 'Full-thickness bites through the tarsus. Turn the lid over and check that no suture shows.', tools: '5-0 or 6-0 absorbable or polyester suture, needle holder', ml: [['Centre suture first', 500, 330, 200, 500, .45], ['Spare levator', 640, 340, 840, 480, .7]], sl: [['Levator shortened', 128, -92, 440, 60, .7]] },
    { t: 'Check height and curve', d: 10, say: 'In an adult under local anaesthesia, ask the patient to open the eyes, sitting up if possible, and adjust. In a child under general anaesthesia, the amount is worked out before surgery.', pearl: 'Look at the peak. It should sit just to the nasal side of the pupil centre.', tools: 'Your eyes and the patient’s cooperation', ml: [['Upper lid 1 to 2 mm below the limbus', 500, 324, 500, 600, .6]], sl: [['Lid margin raised', 160, -52, 500, 200, .5]] },
    { t: 'Trim the spare tissue', d: 7, say: 'When the height is right, cut away the excess aponeurosis beyond the sutures.', tools: 'Westcott scissors', pearl: 'Trim last. Tissue you have cut away cannot be let out again.', ml: [['Excess removed', 600, 330, 830, 470, .5]] },
    { t: 'Close and form the crease', d: 10, say: 'Close the skin. Include a bite of the aponeurosis in a few sutures so that the crease folds in the right place.', pearl: 'Put in a temporary lower lid traction suture if the eye does not close.', tools: '6-0 or 7-0 suture', ml: [['Crease-forming sutures', 440, 288, 200, 170, .75]] },
    { t: 'Result', d: 8, say: 'The pupil is clear and the lids match. Some lag on downgaze and incomplete closure in sleep are expected early on: use lubricants.', pearl: 'Review the cornea within the first week.', ml: [['Pupil clear', 500, 400, 800, 560, .1]] }
  ],
  compare: { before: 'The lid covers part of the pupil. The brow is raised to help.', after: 'The lid sits just below the upper limbus and the pupil is clear.', drawBefore: eyeCmp(function (g, T) { g.eyeFront({ x: 500, y: 370, w: 600, med: 1, mrd1: 20, mrd2: 100 }) }, 92), drawAfter: eyeCmp(function (g) { g.eyeFront({ x: 500, y: 370, w: 600, med: 1, mrd1: 78, mrd2: 100 }) }) }
});
/* ---------- frontalis sling, Fox pentagon ---------- */
var SY = 450, A1 = [390, 390], A2 = [610, 390], B1 = [330, 190], B2 = [670, 190], C0 = [500, 105];
var PATH = [A1, [500, 377], A2]; function low(h) { return (22 - h) * .9 }
function sling(g, E) {
  g.cam(500, 340, 1); var ten = E(6, .15, .6), lift = E.s === 8 ? 10 * Math.max(0, Math.sin(E.p * 9)) : 0, h = mix(8, 74, ten) + lift * .8; var dy = -(h - 8) * .82;
  face(g, { cy: SY - 10, brow: 205 - lift });
  g.eyeFront({ x: 500, y: SY, w: 600, med: 1, mrd1: h, mrd2: 100, crease: ten > .3 ? 1 : 0 });
  function q(p) { return [p[0], p[1] + dy] } var a1 = q(A1), a2 = q(A2), m = q([500, 377]), i;
  var mk = E(1, .1, .8), inc = E(2, .1, .85), pts = [a1, a2, B1, B2, C0];
  if (E.s >= 1 && E.s < 8) pts.forEach(function (p, j) { var on = clamp(mk * 5 - j, 0, 1), c = clamp(inc * 5 - j, 0, 1), cl = E(7, .35 + j * .1, .45 + j * .1); g.al(on, function () { if (cl < 1) { g.line([[p[0] - 14, p[1]], [p[0] + 14, p[1]]], c > 0 ? '#8e2018' : '#3a2b8f', c > 0 ? 5 : 4); if (c > 0) g.ell(p[0], p[1], 13 * c, 4.5 * c, '#a5322d', '#f2d08c', 1.4) } else { g.stitch([p[0], p[1] - 7], [p[0], p[1] + 7], 1, BLK, 2) } }) });
  /* the sling lies under skin: drawn as a pale ridge with the rod showing through */
  var seq = [[a1, m, a2], [a2, [650, (a2[1] + B2[1]) / 2], B2], [a1, [350, (a1[1] + B1[1]) / 2], B1], [B2, [590, 135], C0], [B1, [410, 135], C0]], pr = [E(3, .2, .85), E(4, .1, .48), E(4, .52, .9), E(5, .1, .48), E(5, .52, .9)];
  if (E.s < 8) seq.forEach(function (s, j) { if (pr[j] > 0) { var p = part(s, 0, pr[j]); g.line(p, 'rgba(255,240,228,.55)', 14); g.line(p, 'rgba(70,150,180,.85)', 6); g.line(p, 'rgba(190,235,248,.8)', 2) } });
  else g.al(1 - E(8, .05, .3), function () { seq.forEach(function (s) { g.line(s, 'rgba(255,240,228,.4)', 10) }) });
  if (E.s >= 5 && E.s < 7 || (E.s === 7 && E.p < .4)) g.al(E(5, .85, .95) * (1 - E(7, .05, .3)), function () { var o = 26 * (1 - ten * .4); g.tube([[500, 105], [500 - o, 70], [500 - o * 1.6, 30]], 5, SIL, '#2b7f9a', '#fff'); g.tube([[500, 105], [500 + o, 70], [500 + o * 1.6, 30]], 5, SIL, '#2b7f9a', '#fff'); g.at(500, 94, 0, 1, function () { g.rect(-9, -13, 18, 22, 5, '#d9eef6', '#2b7f9a', 1.6) }) });
  if (E.s >= 3 && E.s <= 4) g.al(E(3, .02, .12) * (1 - E(4, .95, 1)), function () { g.shape([[340, SY - 8], [500, SY - 26], [660, SY - 8], [650, SY + 60], [500, SY + 84], [350, SY + 60]], 'rgba(225,235,242,.88)', '#8fa3b2', 2); });
  function nd(k, a, b, s, off) { g.use(E, k, a, b, 'probe', function (t) { var u = along(s, t); return [u[0], u[1], u[2] + 180 + (off || 0)] }, { s: .9 }) }
  nd(3, .2, .85, seq[0], 8); nd(4, .1, .48, seq[1]); nd(4, .52, .9, seq[2]); nd(5, .1, .48, seq[3]); nd(5, .52, .9, seq[4]);
  g.use(E, 1, .1, .8, 'marker', function (t) { var p = pts[Math.min(4, Math.floor(t * 5))]; return [p[0], p[1], -40] });
  g.use(E, 2, .1, .85, 'blade', function (t) { var p = pts[Math.min(4, Math.floor(t * 5))]; return [p[0], p[1], -50] });
  g.use(E, 6, .1, .7, 'forceps', function (t) { return [462, mix(56, 30, t), 200, 0] }); g.use(E, 6, .1, .7, 'forceps', function (t) { return [538, mix(56, 30, t), -20, 0] });
  g.use(E, 7, .35, .85, 'needleholder', function (t) { var p = pts[Math.min(4, Math.floor(t * 5))]; return [p[0], p[1], -35, t * 5 % 1] });
}
SP.op('sling', {
  name: 'Ptosis: frontalis sling', mainTitle: 'Right upper lid and brow, seen from the front', sideTitle: 'The same moment in a section through the lids and brow', main: sling,
  side: sideLid(function (E) { var l = E.s === 8 ? 10 * Math.max(0, Math.sin(E.p * 9)) : 0; return { up: mix(3, -17, E(6, .15, .6)) - l * .5, brow: l, sling: E(3, .2, .85) * .15 + E(4, .1, .9) * .6 + E(5, .1, .9) * .25 } }, 210, 285, .84),
  steps: [
    { t: 'When to choose a sling', d: 8, say: 'Severe ptosis with poor levator function, usually under about 4 mm. The sling joins the lid to the frontalis, so that the brow lifts the lid.', pearl: 'In a child whose pupil is covered, do not wait: amblyopia is the danger.', ml: [['Pupil covered', 500, 450, 800, 600, .1], ['No skin crease', 500, 390, 190, 330, .1]], sl: [['Weak levator', -60, -152, 100, 60], ['Frontalis', 172, -276, 440, 20]] },
    { t: 'Mark five points', d: 8, say: 'Fox pentagon: two points on the lid, 2 to 3 mm above the lashes; two just above the brow; one on the forehead between them.', pearl: 'Set the two lid points level with the edges of the pupil’s surround, not at the corners. That gives a natural curve.', tools: 'Marker', ml: [['Lid points', 610, 390, 860, 350, .4], ['Brow points', 670, 190, 860, 250, .6], ['Forehead point', 500, 105, 760, 60, .75]] },
    { t: 'Five small cuts', d: 8, say: 'Make a small stab at each mark: down to tarsus on the lid, down to frontalis at the brow and forehead.', pearl: 'Make a small pocket at the forehead cut. The knot will be buried there.', tools: 'No. 15 or No. 11 blade' , ml: [['Down to tarsus', 390, 390, 180, 330, .3], ['Down to frontalis', 330, 190, 160, 80, .7]] },
    { t: 'Across the lid', d: 9, say: 'With a guard over the globe, pass the sling needle from one lid cut to the other, on the front surface of the tarsus.', pearl: 'Turn the lid over and check that nothing has come through the conjunctiva.', trap: 'Working without the guard. The needle points at the eye.', tools: 'Silicone rod or fascia lata, Wright or swaged sling needle, lid guard', ml: [['Sling on the tarsus', 500, 380, 820, 340, .6], ['Globe guard', 420, 500, 180, 600, .3]] },
    { t: 'Up to the brow', d: 10, say: 'Pass each end upwards behind the orbital septum and out through the brow cut on the same side.', pearl: 'Hug the back of the orbital rim, then come forward. The lid then lifts back against the eye and does not tent away from it.', tools: 'Sling needle, lid guard', ml: [['Behind the septum', 655, 300, 860, 330, .45]], sl: [['Sling', 140, -176, 440, 120, .5]] },
    { t: 'To the forehead', d: 9, say: 'Bring both ends out through the forehead cut to complete the pentagon.', tools: 'Sling needle', pearl: 'Autologous fascia lata lasts longest and suits children old enough to give it. Silicone is easy to adjust and to remove.', ml: [['Pentagon complete', 590, 135, 830, 70, .85]] },
    { t: 'Tighten', d: 9, say: 'Pull the two ends until the lid margin is at or just above the wanted height, then lock them with a sleeve or a tie.', pearl: 'In a child under general anaesthesia, set it near the upper limbus. It settles a little.', trap: 'Over-tightening when Bell’s phenomenon is poor. The cornea pays for it.', tools: 'Silicone sleeve or 5-0 non-absorbable tie', ml: [['Sleeve', 500, 94, 770, 70, .3], ['Lid margin rises', 500, 378, 830, 500, .5]] },
    { t: 'Bury and close', d: 8, say: 'Trim the ends, bury the sleeve under frontalis and close the forehead and brow cuts. The lid cuts are often left alone or closed with one stitch.', tools: '6-0 suture', pearl: 'Put in antibiotic ointment and a lower lid traction suture for the first night.', ml: [['Sleeve buried', 500, 105, 780, 60, .4]] },
    { t: 'How it works', d: 10, say: 'Raising the brow now opens the eye. The lids do not close fully in sleep, so lubricants at night are essential.', pearl: 'Warn the family about the lag on downgaze before surgery, not after.', ml: [['Brow lifts the lid', 500, 180, 800, 60, .1]], sl: [['Frontalis pulls', 172, -276, 440, 20]] }
  ],
  compare: { before: 'The lid covers the pupil and the levator is too weak to lift it.', after: 'The frontalis lifts the lid through the sling. Watch the brow and the lid move together.', drawBefore: eyeCmp(function (g) { g.eyeFront({ x: 500, y: 390, w: 600, med: 1, mrd1: 6, mrd2: 100, crease: .4 }) }, 120), drawAfter: function (g, T) { var l = 9 * Math.max(0, Math.sin(T * 1.6)); eyeCmp(function (g) { g.eyeFront({ x: 500, y: 390, w: 600, med: 1, mrd1: 70 + l, mrd2: 100 }) }, 130 - l)(g, T) } }
});
/* ---------- lower lid: front view helpers ---------- */
var LX = 500, LY = 270, LW = 620;
function lowEye(g, o) {
  face(g, { cy: LY + 60, brow: 40 });
  var r = g.eyeFront({ x: LX, y: LY, w: LW, med: 1, mrd1: 82, mrd2: o.mrd2 || 104, lashLo: o.lashLo, red: o.red, redW: o.redW, tear: o.tear });
  if (o.lashin) g.al(o.lashin, function () { var s = SP.sample(r.lo), n = s.length, i; g.line(s.map(function (p) { return [p[0], p[1] + 7] }), 'rgba(120,60,40,.65)', 5); for (i = 10; i < n * .8; i += 5) g.line([s[i], [s[i][0] + 3, s[i][1] - 14], [s[i][0] + (i / n - .42) * 14, s[i][1] - 30]], '#23130d', 2.4); g.sv(function () { g.ell(510, LY + 62, 34, 17, 'rgba(150,215,70,.5)') }) });
  return r;
}
/* ---------- involutional entropion: retractor reinsertion with lid tightening ---------- */
function ent(g, E) {
  var z = 1 + .35 * E(1, 0, .2) - .35 * E(6, .7, .95); g.cam(500 - 125 * (E(5, 0, .12) - E(6, 0, .15)), mix(340, 385, (z - 1) / .35), z);
  var fix = E(4, .7, 1), infl = E(1, 0, .18); lowEye(g, { lashin: 1 - infl, lashLo: infl > .5 ? 1 : 0 });
  if (E.s === 0) g.use(E, 0, 0, 0.01, 'marker', [[0, 0, 0, 0], [1, 0, 0, 0]]);
  var cut = E(1, .28, .75), op = .12 * E(1, .5, .9) + .88 * E(2, .2, .7), clos = E(6, .08, .35); op *= 1 - clos; var LN = arc(500, 330, 235, 72, 164, 16, 9), LL = arc(500, 330, 235, 72, 164, 16, 18), i;
  if (cut > 0 && cut < 1) g.line(part(LN, 0, cut), '#8e2018', 5);
  if (cut >= 1 && E.s < 7) {
    var T = LL.map(function (p, j) { return [p[0], p[1] - 6 * op * Math.sin(j / 18 * Math.PI)] }), B = LL.map(function (p, j) { return [p[0], p[1] + 108 * op * Math.pow(Math.sin(j / 18 * Math.PI), .7)] }), S = T.concat(B.slice().reverse());
    if (op > .01) {
      g.sv(function () { g.shadow(9, 'rgba(60,10,5,.6)', 0, 0); g.raw(S, '#7d1b18') });
      g.clip(S, function () {
        var ex = E(2, .5, .9), up = E(4, .1, .5), rv = E(3, .2, .7), y0 = 402;
        g.rect(240, 330, 520, 220, 0, g.lin(0, 400, 0, 510, ['#c4584f', '#a5322d']));
        g.vess(V(111, 330, 500, -40, 170, 2, 3), 'rgba(140,20,24,.5)');
        g.al(ex, function () {
          /* fat, then retractors (white sheet), then tarsus */
          [[350, 500], [430, 516], [510, 520], [590, 514], [660, 498]].forEach(function (p) { g.ell(p[0], p[1] + 20 * rv, 48, 26, g.rad(p[0] - 8, p[1] - 6, 3, 46, ['#ffe9a0', '#f5cd62', '#dba63c'])) });
          var ry = mix(474, y0 + 40, up); g.al(.15 + .85 * rv, function () { g.sv(function () { g.shadow(6, 'rgba(60,10,10,.4)', 0, 3); g.shape([[300, ry + 6 - 14], [400, ry + 6], [500, ry + 8], [600, ry + 6], [700, ry - 8], [720, ry + 90], [280, ry + 90]], g.lin(0, ry, 0, ry + 70, ['#fffdf6', '#efe4d2', '#d99a8a']), '#b9a77e', 2) }); for (i = 0; i < 26; i++) g.line([[318 + i * 15, ry + 6], [312 + i * 15.5, ry + 74]], 'rgba(170,150,120,.35)', 1.6) });
          g.shape([[284, 346], [500, 402 - 4], [716, 346], [712, 384], [610, 424], [500, y0 + 34], [390, 424], [288, 384]], g.lin(0, 350, 0, 436, ['#fffdf4', '#efe6cd']), '#c9b98f', 1.8); for (i = 0; i < 24; i++) { var X = 316 + i * 16, dd = 1 - Math.pow((X - 500) / 230, 2); g.line([[X, 352 + 46 * dd], [X, 378 + 48 * dd]], 'rgba(205,180,110,.4)', 2.4) }
        });
        if (ex < 1) g.al(1 - ex, function () { for (i = 0; i < 16; i++) g.line([[250, 360 + i * 9], [500, 404 + i * 9], [750, 360 + i * 9]], i % 2 ? 'rgba(255,170,150,.35)' : 'rgba(90,10,10,.35)', 2.4) });
        [500, 410, 590].forEach(function (x, j) { var d = j ? 10 : 0; g.stitch([x, 422 - d], [x, 458 - d], E(4, .3 + j * .18, .48 + j * .18), VIC, 3) });
      }, false);
      [T, B].forEach(function (p) { g.line(p, '#a2332b', 4); g.line(p, '#f2d08c', 1.8) });
    } else g.line(LL, '#a4493b', 2.6);
    for (i = 0; i < 8; i++) { var q = along(LN, .06 + i * .125); g.stitch([q[0], q[1] - 10], [q[0], q[1] + 10], E(6, .36 + i * .05, .44 + i * .05), BLK, 2.2) }
  }
  if (E.s === 7) g.line(LL, 'rgba(150,80,60,.35)', 2);
  /* lateral canthus tightening */
  if (E.s >= 5 && E.s < 7) { var tg = E(5, .1, .35), k = E(5, .45, .9); g.shape([[200, 250], [160, 236 - 10 * tg], [mix(196, 100, tg), mix(250, 226, tg)], [160, 252 + 14 * tg], [200, 262]], '#8e2a24', '#f2d08c', 1.8); g.line([[190, 252], [mix(190, 118, tg), mix(252, 236, tg)]], '#8e2018', 4); if (k > 0) { g.line([[206, 268], [mix(206, 128, k), mix(268, 232, k)]], '#fbf5e4', 13); g.line([[206, 268], [mix(206, 128, k), mix(268, 232, k)]], 'rgba(180,160,110,.6)', 1.5); g.stitch([134, 238], [108, 226], E(5, .7, .92), BLU, 3) } }
  function ln(t) { return along(LN, t) }
  g.use(E, 1, .28, .75, 'blade', function (t) { var q = ln(t); return [q[0], q[1], 40] });
  g.use(E, 2, .2, .85, 'scissors', function (t) { return [mix(340, 640, t), 430, 48, Math.abs(Math.sin(t * 14))] }, { s: .9 });
  g.use(E, 3, .2, .9, 'forceps', function (t) { return [540, mix(500, 474, t), 60, .1] }, { s: .9 });
  g.use(E, 4, .08, .3, 'forceps', function (t) { return [470, mix(476, 446, t), 110, .05] }, { s: .9 });
  g.use(E, 4, .32, .84, 'needleholder', function (t) { var i = Math.min(2, Math.floor(t * 3)); return [[500, 410, 590][i] + 6, 436, 40, t * 3 % 1] }, { s: .9 });
  g.use(E, 5, .08, .36, 'scissors', function (t) { return [mix(196, 122, t), mix(254, 238, t), 20, Math.abs(Math.sin(t * 9))] }, { flip: 1, s: .85 });
  g.use(E, 5, .68, .94, 'needleholder', function (t) { return [120, 232, 160, t] }, { s: .85 });
  g.use(E, 6, .36, .78, 'needleholder', function (t) { var q = ln(.06 + t * .88); return [q[0], q[1], 42, t * 8 % 1] }, { s: .9 });
}
SP.op('entropion', {
  name: 'Entropion repair', mainTitle: 'Right lower lid, seen from the front', sideTitle: 'The same moment in a section through the lids', main: ent,
  side: sideLid(function (E) { var f = E(4, .1, .5); return { up: -18, lo: 20, rot: mix(-13, 0, Math.max(f, E(1, 0, .18) * .5)), lashin: f < .5 && E(1, 0, .18) < .5, retr: f, retrs: E(4, .3, .48), ulcer: 1 - E(7, 0, .5) } }, 190, 190, .98),
  steps: [
    { t: 'Why the lid turns in', d: 9, say: 'Age-related entropion: the lower lid retractors have come loose, the lid is slack, and the orbicularis rides up and tips the margin inwards. The lashes rub the cornea.', pearl: 'If it is not visible at once, ask for a hard squeeze. The lid rolls in.', trap: 'Missing scarring of the conjunctiva. A scarred lid needs a different operation.', ml: [['Lashes rub the cornea', 500, 350, 800, 540, .1], ['Corneal scratches', 512, 330, 200, 520, .1]], sl: [['Loose retractors', 66, 148, 110, 420], ['Margin turns in', 150, 58, 500, 330]] },
    { t: 'Cut below the lashes', d: 8, say: 'Hold the lid with a traction suture. Cut 2 to 3 mm below the lashes, along the width of the lid.', pearl: 'Stop short of the punctum, on its outer side.', tools: 'No. 15 blade, 4-0 silk traction suture', ml: [['Incision under the lashes', 420, 398, 190, 520, .5]] },
    { t: 'Reach the tarsus', d: 9, say: 'Go through the orbicularis to the lower border of the tarsus, then open the septum just below it.', tools: 'Westcott scissors, bipolar cautery', pearl: 'The fat pads come forward when the septum opens. The retractors lie behind them.', ml: [['Lower border of the tarsus', 560, 430, 830, 600, .75], ['Fat', 420, 520, 190, 610, .75]] },
    { t: 'Find the retractors', d: 9, say: 'Push the fat aside. The loose upper edge of the retractors is a white sheet lying below the tarsus.', pearl: 'Hold the sheet and ask the patient to look down. If it tugs, you have the right layer.', trap: 'Picking up the septum by mistake. Pulling that down gives lid retraction.', tools: 'Fine forceps, cotton bud', ml: [['White edge of the retractors', 540, 480, 830, 600, .6], ['Gap', 460, 455, 190, 580, .6]] },
    { t: 'Put the retractors back', d: 11, say: 'Bring the sheet up to the lower border of the tarsus and fix it with three interrupted sutures.', pearl: 'Aim for a margin that sits upright against the eye.', trap: 'Advancing too much: the lid turns out or is dragged down.', tools: '5-0 or 6-0 absorbable suture', ml: [['Retractors on the tarsus', 500, 440, 820, 600, .75]], sl: [['Retractors reattached', 100, 116, 130, 420, .6], ['Margin upright', 156, 58, 500, 340, .6]] },
    { t: 'Tighten the lid', d: 10, say: 'If the lid is slack, shorten it at the outer corner with a lateral tarsal strip fixed to the periosteum inside the orbital rim.', pearl: 'Retractor repair together with tightening recurs less often than either alone.', tools: 'Scissors, 4-0 or 5-0 suture on a half-circle needle', ml: [['Strip to the orbital rim', 122, 232, 300, 130, .7]] },
    { t: 'Close', d: 10, say: 'Close the skin with fine sutures. A small strip of extra skin and muscle can be trimmed if it bunches, but never more than spare.', tools: '6-0 or 7-0 suture', pearl: 'Skin sutures can take a bite of the retractors, to keep the muscle from riding up again.', ml: [['Fine skin sutures', 560, 400, 830, 540, .6]] },
    { t: 'Result', d: 8, say: 'The margin sits against the eye with the lashes pointing outwards. The cornea can heal.', pearl: 'Check on squeezing. If it still rolls in, there is laxity you have not treated.', ml: [['Lashes point outwards', 420, 385, 190, 540, .1]] }
  ],
  compare: { before: 'The margin rolls in and the lashes scratch the cornea.', after: 'The margin is upright and the lashes are clear of the eye.', drawBefore: eyeCmp(function (g) { g.sv(function (c) { c.translate(0, 80); LYcmp(g, { lashin: 1, lashLo: 0 }) }) }, null), drawAfter: eyeCmp(function (g) { g.sv(function (c) { c.translate(0, 80); LYcmp(g, {}) }) }, null) }
});
function LYcmp(g, o) { lowEye(g, o) }
/* ---------- lateral tarsal strip for ectropion ---------- */
function ect(g, E) {
  var z = 1 + .75 * E(1, 0, .25) - .75 * E(7, .05, .4), k = (z - 1) / .75; g.cam(mix(500, 300, k), mix(340, 285, k), z);
  var fx = E(6, .15, .5), sw = E(2, .4, .85) * (1 - fx), i;
  lowEye(g, { mrd2: mix(146, 104, fx), red: 1 - fx, redW: 46 * (1 - fx) + 1, tear: 1 - fx });
  if (E.s === 0) { var pl = Math.sin(clamp((E.p - .3) / .5, 0, 1) * Math.PI); g.use(E, 0, .3, .85, 'forceps', function (t) { return [430, 455 + 26 * pl, 70, .1] }) }
  var cn = E(1, .3, .75), st = E(3, .15, .8), tr = E(4, .15, .8), sh = E(5, .3, .6);
  var LC = [190, 262];
  if (E.s >= 1 && E.s < 7) {
    /* canthotomy wound and rim */
    var W = [[LC[0] + 10, LC[1] - 3], [LC[0] - 40 * cn, LC[1] - 22 * cn - 6], [LC[0] - 100 * cn, LC[1] - 16 * cn], [LC[0] - 44 * cn, LC[1] + 26 * cn], [LC[0] + 10, LC[1] + 6]];
    if (cn > 0) { g.sv(function () { g.shadow(6, 'rgba(60,10,5,.5)', 0, 0); g.shape(W, '#a5322d') }); g.clip(W, function () { g.shape([[70, 200], [122, 208], [134, 258], [118, 320], [60, 320]], g.lin(80, 0, 135, 0, ['#e6d4aa', '#fff6dc']), '#b79f70', 2) }); g.shape(W, null, '#f2d08c', 2) }
    /* the lid end: swings free, then becomes a strip */
    var e0 = [LC[0] + 6, LC[1] + 4], dx = 26 * sw + (E.s >= 3 && E.s < 6 ? 6 : 0), dy = 46 * sw, tip = [e0[0] + dx, e0[1] + dy], end = [118, 236];
    var len = st, sx = mix(tip[0], tip[0], 1);
    if (E.s >= 2 && st === 0) g.shape([[tip[0], tip[1] - 9], [tip[0] + 60, tip[1] + 38], [tip[0] + 56, tip[1] + 62], [tip[0] - 4, tip[1] + 14]], '#d99a76', '#a4493b', 2);
    if (st > 0 && fx < 1) {
      var L = 96 * (1 - sh * .55), an = mix(0, 1, fx), P = [[262, 330], [262 - L * .55, 330 - L * .42], [262 - L, 330 - L * .72]], Q = [[262, 318], [190, 268], end], R = morph(P, Q, an);
      g.sv(function () { g.shadow(5, 'rgba(60,10,5,.45)', 1, 3); g.line(part(R, 0, st), '#b9a77e', 25); }); g.line(part(R, 0, st), g.lin(0, 230, 0, 340, ['#fffdf4', '#efe6cd']), 22);
      if (tr < 1) { g.al(1 - tr, function () { var U = R.map(function (p) { return [p[0] + 5, p[1] - 11] }); g.line(part(U, 0, st), '#d8594f', 5); for (i = 0; i < 7; i++) { var q = along(U, i / 6 * st); g.line([[q[0], q[1]], [q[0] - 4, q[1] - 14]], '#23130d', 1.6) } }) }
      /* skin flap turned down */
      g.shape([[268, 344], [220, 318], [186, 300], [180, 316], [214, 346], [262, 366]], '#d99a76', '#a4493b', 1.8);
      if (E.s === 5 && sh < 1 && sh > 0) g.al(1 - sh, function () { g.line([[262 - 96, 330 - 70 + 30 * sh], [262 - 66, 330 - 46 + 30 * sh]], '#efe6cd', 20) });
      if (E.s === 6) { g.stitch([end[0] + 16, end[1] + 8], [end[0] - 10, end[1] - 8], E(6, .4, .7), BLU, 3.4); if (E.p < .5) g.line([R[2], [mix(R[2][0], end[0], .6), mix(R[2][1], end[1], .6)], end], BLU, 2) }
    }
  }
  if (fx > 0 && E.s >= 6) { if (E.s === 6) g.stitch([134, 246], [106, 230], E(6, .4, .7), BLU, 3.4); if (E.s >= 7) { var c = E(7, .4, .6); g.al(1 - .5 * E(8, 0, .4), function () { g.line([[190, 262], [150, 246], [106, 240]], '#a4493b', 2.6) }); for (i = 0; i < 4; i++) { var q = along([[190, 262], [150, 246], [106, 240]], .1 + i * .28); if (E.s === 7) g.stitch([q[0] + 2, q[1] - 9], [q[0] - 2, q[1] + 9], E(7, .45 + i * .11, .56 + i * .11), BLK, 2.2) } } }
  g.use(E, 1, .3, .75, 'scissors', function (t) { return [mix(184, 98, t), mix(258, 244, t), 8, Math.abs(Math.sin(t * 8))] }, { s: .9 });
  g.use(E, 2, .15, .7, 'scissors', function (t) { return [150, mix(262, 290, t), -35, Math.abs(Math.sin(t * 10))] }, { s: .8, flip: 1 });
  g.use(E, 2, .1, .95, 'forceps', function (t) { return [214 + 20 * t, mix(272, 312, t), 30, .05] }, { s: .85 });
  g.use(E, 3, .15, .8, 'scissors', function (t) { return [mix(252, 180, t), mix(318, 268, t), 40, Math.abs(Math.sin(t * 12))] }, { s: .75 });
  g.use(E, 4, .15, .8, 'blade', function (t) { return [mix(250, 178, t), mix(306, 252, t), -30] }, { s: .75 });
  g.use(E, 5, .22, .6, 'scissors', [[0, 230, 326, 60, 1], [.8, 206, 296, 60, 1], [1, 206, 296, 60, 0]], { s: .8 });
  g.use(E, 6, .15, .75, 'needleholder', function (t) { return [mix(190, 116, t), mix(280, 234, t), 25, t] }, { s: .85 });
  g.use(E, 7, .45, .9, 'needleholder', function (t) { var q = along([[190, 262], [150, 246], [106, 240]], .1 + t * .84); return [q[0], q[1], 35, t * 4 % 1] }, { s: .9 });
}
SP.op('ectropion', {
  name: 'Ectropion: lateral tarsal strip', mainTitle: 'Right lower lid, seen from the front; the outer corner is on the left', sideTitle: 'The same moment in a section through the lids', main: ect,
  side: sideLid(function (E) { var f = E(6, .15, .5); return { up: -18, lo: mix(31, 20, f), rot: mix(48, 0, f) } }, 190, 190, .98),
  steps: [
    { t: 'Why the lid turns out', d: 10, say: 'Age-related ectropion: the lid is too long and slack, so it falls away from the eye. The conjunctiva is exposed and tears spill over.', pearl: 'Pull the lid forwards. More than about 6 mm from the eye means it is slack and needs tightening.', trap: 'Tightening alone when the skin is short. Scarred lids need skin as well.', ml: [['Exposed conjunctiva', 480, 432, 190, 560, .1], ['Tears spill over', 600, 402, 830, 560, .1]], sl: [['Margin away from the eye', 176, 126, 500, 360]] },
    { t: 'Lateral canthotomy', d: 8, say: 'Cut horizontally from the outer corner to the orbital rim, about 1 cm.', tools: 'Straight scissors, bipolar cautery', pearl: 'Crush the line with a haemostat first. There is less bleeding.', ml: [['Outer corner', 190, 260, 420, 130, .15], ['Orbital rim', 118, 250, 200, 560, .75]] },
    { t: 'Free the lower lid', d: 9, say: 'Lift the lid and cut the lower limb of the lateral canthal tendon. The lid swings free.', pearl: 'Strum the tendon with the closed scissors to find it. You feel the last band give.', trap: 'Cutting upwards into the upper limb of the tendon.', tools: 'Westcott or Stevens scissors, toothed forceps', ml: [['Lower limb cut', 158, 284, 180, 560, .5], ['Lid now loose', 236, 322, 700, 560, .7]] },
    { t: 'Make the strip', d: 9, say: 'Split the outer part of the lid along the grey line. Separate skin and muscle in front from tarsus behind.', tools: 'Westcott scissors or No. 11 blade', pearl: 'Only split as much as you plan to shorten.', ml: [['Tarsal strip', 208, 292, 560, 150, .6], ['Skin and muscle turned down', 220, 334, 620, 580, .6]] },
    { t: 'Clean the strip', d: 9, say: 'Trim off the lashes and margin skin, and scrape the conjunctiva from the back of the strip.', pearl: 'Skin buried in the wound forms cysts. Clean it thoroughly.', tools: 'No. 15 blade, scissors', ml: [['Bare tarsus only', 208, 290, 560, 150, .75]] },
    { t: 'Shorten to fit', d: 8, say: 'Lay the strip across the rim and cut off the excess. Leave enough to reach just inside the rim without strain.', tools: 'Scissors', pearl: 'Slightly firm is right: the lid relaxes a little in the first weeks.', ml: [['Excess removed', 176, 270, 420, 130, .5]] },
    { t: 'Fix to the orbital rim', d: 11, say: 'Suture the strip to the periosteum on the inner side of the lateral orbital rim, a little above the outer corner.', pearl: 'Inner side, not front. The lid must curve back with the eye, or a gap is left at the corner.', trap: 'Fixing it too low or too far forward.', tools: '4-0 or 5-0 non-absorbable or polyglactin suture, half-circle needle', ml: [['Inside the rim', 112, 234, 200, 520, .55]], sl: [['Lid back against the eye', 158, 60, 500, 340, .55]] },
    { t: 'Close the corner', d: 9, say: 'Line up the grey line of both lids at the corner. Trim spare skin and close muscle and skin.', tools: '6-0 suture', pearl: 'A sharp, well-lined corner is what the patient sees in the mirror.', ml: [['Sharp outer corner', 188, 262, 330, 140, .75]] },
    { t: 'Result', d: 8, say: 'The lid sits against the eye, the punctum touches the tear lake and the exposed lining settles.', pearl: 'If the inner part still turns out, add a medial spindle procedure.', ml: [['Lid against the eye', 480, 376, 190, 540, .1]] }
  ],
  compare: { before: 'The lid hangs away from the eye. The lining is red and tears spill over.', after: 'The shortened lid is back against the eye.', drawBefore: eyeCmp(function (g) { g.sv(function (c) { c.translate(0, 60); LYcmp(g, { mrd2: 146, red: 1, redW: 46, tear: 1 }) }) }, null), drawAfter: eyeCmp(function (g) { g.sv(function (c) { c.translate(0, 60); LYcmp(g, {}) }) }, null) }
});
SP.lidFace = face; SP.lidSec = lidSec;
})();
