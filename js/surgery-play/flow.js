/* How things work: aqueous flow and angle closure; accommodation. Needs core.js. */
(function () {
'use strict';
var mix = SP.mix, along = SP.along, morph = SP.morph, clamp = SP.clamp, V = SP.vessels, AQ = 'rgba(40,140,225,.95)', OUT = 'rgba(20,160,120,.95)';
function mir(p, k) { return p.map(function (q) { return [q[0] * k, q[1]] }) }
/* ---------- aqueous flow and angle closure ---------- */
function irisO(b, p, pl) { /* b: bowed forwards 0..1; pl: plateau */
  var U = [[193, 30], [185, mix(24, 6, b)], [176, mix(20, -9, b)], [146, mix(11, -22, b)], [104, mix(7, -20, b)], [p + 10, 6], [p, 11]], D = [[p + 8, 17], [104, mix(19, -7, b)], [140, mix(25, -12, b)], [172, mix(33, 8, b)], [190, 44]];
  if (pl) { U = morph(U, [[193, 28], [185, 4], [172, -8], [146, 2], [104, 7], [p + 10, 6], [p, 11]], pl); D = morph(D, [[p + 8, 17], [104, 19], [140, 18], [168, 10], [190, 40]], pl) } return U.concat(D) }
function hump(b) { return [[178, 58], [164, mix(38, 22, b)], [130, mix(28, 6, b)], [84, 19]] }
function sec(g, o, T) {
  var b = o.b || 0, p = o.p || 62, I = irisO(b, p, o.pl), L = o.lens == null ? 1 : o.lens;
  g.antSec({ pupil: p, haze: o.haze, irisPts: function (k) { return mir(I, k) }, lens: L > .02 ? function () { g.lensSec({ y: mix(110, 84, L), ry: mix(48, 73, L) }) } : 0,
    under: function () { if (b > .02) [1, -1].forEach(function (k) { g.al(b * .8, function () { g.raw(mir([[190, 40], [172, 8], [140, -12], [104, -7], [70, 14], [130, 40], [178, 66]], k), 'rgba(70,160,235,.55)') }) }) },
    over: function () { [1, -1].forEach(function (k) { /* meshwork, canal, collector */
      g.line(mir([[180, -5], [186, 9], [190, 23]], k), '#8a6f4d', 9); g.line(mir([[180, -5], [186, 9], [190, 23]], k), o.shut ? '#c98a7a' : '#e9d3a6', 6); g.ell(k * 197, 9, 3.6, 8, '#4b9fd8', '#1D4E89', 1.4, k * -.35); g.line(mir([[200, 7], [213, 6], [226, 14]], k), '#4b9fd8', 4);
      if (o.pl) g.shape(mir([[197, 36], [214, 58], [240, 104], [214, 88], [188, 52], [180, 26], [186, 14]], k), g.lin(180 * k, 20, 236 * k, 110, ['#8a5531', '#5a2f1a']), '#3a1d10', 1.2);
      if (o.hole > 0 && k > 0) { g.line([[158, mix(12, -20, b)], [161, mix(33, 4, b)]], '#cfe7f4', 13 * o.hole) } }) } });
  var f = o.f || {}; [1, -1].forEach(function (k) { function d(P, n, v, r, c, a, z) { g.drops(mir(P, k), n, T, v, r, c, a, z) }
    if (f.make) d([[206, 92], [184, 64], [172, 50]], 5, .22, 4.6, AQ); if (f.post) d(hump(b), 6, f.slow ? .04 : .14, 4.6, AQ); if (f.pup) d([[84, 19], [60, 14], [40, 2], [46, -20], [90, -36], [140, -28], [180, -2]], 9, .1, 4.6, AQ); if (f.conv) d([[96, 2], [60, -4], [20, -14], [0, -44], [30, -62], [80, -56], [120, -34], [130, -14], [96, 2]], 7, .07, 3.6, 'rgba(40,140,225,.55)');
    if (f.tm) d([[168, -4], [186, 8], [197, 9], [213, 6], [234, 22], [262, 60]], 7, .13, 4.4, OUT); if (f.uv) d([[184, 14], [204, 34], [226, 74], [250, 124], [268, 190], [278, 260]], 6, .09, 3.8, 'rgba(150,80,190,.95)');
    if (o.hole > 0 && k > 0) d([[182, 56], [168, 40], [160, 22], [156, -14], [172, -14], [184, -4]], 7, .15, 4.6, AQ) });
}
function aqMain(g, E) {
  var s = E.s, T = E.T, b = s < 3 ? 0 : s === 3 ? .12 * E(3, .3, .8) : s === 4 ? mix(.12, 1, E(4, .1, .7)) : s === 5 ? 1 : s === 6 ? 1 - E(6, .35, .8) : 0, p = s < 3 ? 62 : s === 3 ? mix(62, 84, E(3, .05, .3)) : s < 6 ? 84 : s === 6 ? mix(84, 70, E(6, .5, 1)) : 74;
  g.rect(0, 0, 1000, 680, 0, g.lin(0, 0, 0, 680, ['#eef5f9', '#dfe9ef'])); var z = s === 2 || s === 4 ? 1 : 0, Z = s === 2 ? E(2, 0, .2) : s === 4 ? E(4, .5, .75) : s === 7 ? E(7, .05, .3) : 0; g.cam(mix(0, 120, Z), mix(86, 30, Z), mix(1.72, 2.7, Z));
  sec(g, { b: b, p: p, haze: s === 5 && E.p > .3 || (s === 6 && E.p < .55), shut: s === 5, hole: s === 6 ? E(6, .1, .3) : s === 7 ? 1 : 0, pl: s === 7 ? 1 : 0, f: { make: s < 8, post: s > 0 && s < 7, slow: s > 2 && s < 6, pup: s === 1 || s === 2 || s === 6 || s === 7, conv: s === 1, tm: s === 2 || s === 3 || (s === 6 && E.p > .7), uv: s === 2 && E.p > .4 } }, T);
  if (s === 6 && E.p < .3) g.line([[158, -230], [158, -10]], 'rgba(255,70,70,.5)', 5);
}
function gauge(g, x, y, h, v) { /* pressure 0..60 */
  g.sv(function () { g.shadow(8, 'rgba(0,0,0,.2)', 0, 2); g.rect(x - 24, y, 48, h, 14, '#fff', '#59636c', 2) }); var H = h - 16, t = v / 60 * H; g.rect(x - 15, y + 8 + H - t, 30, t, 7, v > 30 ? '#c8372d' : v > 21 ? '#e08a1e' : '#1f8a5f'); [0, 20, 40, 60].forEach(function (q) { var Y = y + 8 + H - q / 60 * H; g.line([[x + 24, Y], [x + 34, Y]], '#59636c', 2); g.c.font = '600 17px "Segoe UI",Arial,sans-serif'; g.c.fillStyle = '#33424d'; g.c.textAlign = 'left'; g.c.textBaseline = 'middle'; g.c.fillText(q, x + 39, Y) });
  g.note(Math.round(v) + ' mmHg', x, y - 24, v > 30 ? '#b3261e' : '#1D4E89') }
function aqSide(g, E) {
  var s = E.s, v = s < 3 ? 15 : s === 3 ? 16 : s === 4 ? mix(16, 34, E(4, .5, 1)) : s === 5 ? mix(34, 56, E(5, 0, .6)) : s === 6 ? mix(56, 15, E(6, .35, .95)) : mix(15, 38, E(7, .4, .9)), hot = clamp((v - 28) / 24, 0, 1);
  g.skin(0, 0, 620, 460); var w = 400, X = 235, Y = 250, pu = s < 3 ? 26 : s === 3 ? mix(26, 42, E(3, .05, .3)) : s < 6 ? 42 : s === 6 ? mix(42, 32, E(6, .5, 1)) : 36;
  g.eyeFront({ x: X, y: Y, w: w, med: 1, pupil: pu });
  if (hot > 0) { g.al(hot * .55, function () { g.ell(X, Y - 2, 86, 80, g.rad(X, Y, 10, 86, ['rgba(214,226,230,.9)', 'rgba(205,218,222,.75)', 'rgba(205,218,222,0)'])) }); g.al(hot * .8, function () { for (var a = -40; a <= 220; a += 13) { if (a > 62 && a < 118) continue; var A = a * Math.PI / 180, c = Math.cos(A), q = Math.sin(A), l = Math.abs(c); if (l < .55) continue; g.line([[X + c * 90, Y + q * 66], [X + c * (112 + l * 6), Y + q * 58 + 3], [X + c * (120 + l * 24), Y + q * 46]], '#cf3a34', 2.6) } }) }
  gauge(g, 520, 90, 320, v);
}
SP.op('aqueous', {
  name: 'Aqueous flow and angle closure', idea: 1, mainTitle: 'Front of the eye in section', sideTitle: 'What you see, and the pressure', main: aqMain, side: aqSide,
  steps: [
    { t: 'Made behind the iris', d: 8, say: 'The ciliary body makes clear fluid all day, about 2 to 3 microlitres a minute. It enters the space behind the iris.', pearl: 'Timolol, dorzolamide and acetazolamide work here. They turn the tap down.', ml: [['Ciliary body', 216, 74, 830, 560, .1], ['Lens', 0, 100, 500, 610, .3], ['Iris', 120, 14, 640, 60, .3]] },
    { t: 'Through the pupil', d: 9, say: 'It slips between the iris and the lens, comes through the pupil and turns over slowly in the front chamber.', pearl: 'Fluid rises near the warm iris and sinks near the cool cornea. That is why cells and pigment settle low on the cornea.', ml: [['Through the pupil', 62, 12, 330, 60, .2]] },
    { t: 'Out by two doors', d: 11, say: 'Most of it leaves through the trabecular meshwork into Schlemm’s canal and the veins. The rest seeps back through the ciliary muscle.', pearl: 'Prostaglandin drops open the second door. Trabecular stents and goniotomy work on the first.', ml: [['Trabecular meshwork', 185, 7, 620, 90, .25], ['Schlemm’s canal', 197, 9, 860, 180, .35], ['Second door, through the ciliary muscle', 238, 96, 480, 610, .55]] },
    { t: 'The pupil gets tight', d: 10, say: 'In a small eye with a thick lens the iris lies snugly on the lens. With the pupil half open, the contact is tightest and fluid is held back.', pearl: 'This is why attacks come in dim light, after some drugs, or after dilating drops.', trap: 'In open angle glaucoma this door is wide open. The fault there is inside the meshwork, so the eye looks normal.', ml: [['Iris pressed on the lens', 92, 14, 340, 60, .35], ['Flow slows here', 130, 30, 700, 600, .55]] },
    { t: 'The iris bows and the angle shuts', d: 10, say: 'Fluid collects behind the iris and pushes it forwards like a sail. Its edge covers the meshwork.', pearl: 'On gonioscopy, pressing on the cornea opens an angle that is only touching. One stuck by scars stays shut.', ml: [['Iris bows forwards', 140, -24, 330, 60, .3], ['Angle shut', 184, 4, 850, 130, .75]] },
    { t: 'The attack', d: 10, say: 'Fluid is still made but cannot leave, so the pressure climbs within hours. The cornea turns hazy, the eye goes red, and the pupil stays half open.', pearl: 'A stony hard eye with vomiting is angle closure until you have checked.', trap: 'Pilocarpine does little while the pressure is very high, because the iris muscle has no blood supply.', ml: [['Hazy cornea', 0, -92, 270, 60, .35], ['No way out', 188, 4, 860, 130, .15]], sl: [['Fixed, half-open pupil', 235, 250, 150, 410, .5]] },
    { t: 'A second way through', d: 11, say: 'First bring the pressure down with drugs. Then a small laser hole in the iris lets fluid pass, the iris falls back and the angle opens.', pearl: 'Do the other eye too. Removing the lens opens the angle even more, and suits an eye with cataract or a thick lens.', ml: [['Laser hole', 160, 0, 760, 60, .3], ['Angle open', 188, 6, 880, 200, .85]] },
    { t: 'When the hole is not enough', d: 9, say: 'In plateau iris the ciliary body sits too far forwards and props up the edge of the iris. The angle can close again even with an open hole.', pearl: 'Press on the cornea and look for two humps: one over the lens and one at the edge.', trap: 'Do not stop at an open hole. Repeat gonioscopy after every iridotomy.', ml: [['Edge of the iris held up', 172, -8, 330, 90, .35], ['Ciliary body too far forwards', 190, 40, 760, 600, .5]] }
  ],
  compare: { title: 'The angle before and after the hole', before: 'The iris bows forwards and covers the meshwork.', after: 'Fluid passes through the hole and the angle is open.', drawBefore: function (g, T) { g.rect(0, 0, 500, 400, 0, '#eef3f6'); g.cam(110, 40, 1.9); sec(g, { b: 1, p: 78, f: { make: 1, post: 1, slow: 1 } }, T) }, drawAfter: function (g, T) { g.rect(0, 0, 500, 400, 0, '#eef3f6'); g.cam(110, 40, 1.9); sec(g, { b: 0, p: 70, hole: 1, f: { make: 1, tm: 1 } }, T) } }
});
/* ---------- accommodation ---------- */
function lensP(k, old) { return { rx: mix(old ? 154 : 157, 146, k), f: mix(old ? 10 : 22, 4, k), b: mix(old ? 156 : 138, 160, k) } }
function acSec(g, m, k, o) { /* m: muscle contraction, k: lens rounding */
  var L = lensP(k, o.old), y = (L.f + L.b) / 2, i, p = mix(64, 42, m);
  g.antSec({ pupil: p, zon: 0, lens: function () { g.sv(function () { var S = [], a; for (a = 0; a < 360; a += 5) { var c = Math.cos(a * Math.PI / 180), q = Math.sin(a * Math.PI / 180); S.push([L.rx * Math.sign(c) * Math.pow(Math.abs(c), .92), mix(L.f, L.b, .46) + (q < 0 ? (mix(L.f, L.b, .46) - L.f) * q : (L.b - mix(L.f, L.b, .46)) * q)]) } g.raw(S, o.old ? g.rad(0, y, 6, 150, ['#dfc27a', '#ecdca9', '#eae6cd']) : g.rad(0, y, 6, 150, ['#f0f3e2', '#e6efe8', '#d3e5ea']), '#8a9a80', 2.4); g.al(.4, function () { g.ell(0, y, L.rx * .62, (L.b - L.f) * .3, null, '#8a9a80', 1.6) }) }) },
    over: function () { [1, -1].forEach(function (s) { var B = mir(morph([[196, 34], [214, 58], [246, 118], [232, 118], [206, 92], [188, 62], [186, 44]], [[194, 30], [216, 54], [242, 104], [226, 112], [196, 94], [174, 62], [176, 40]], m), s);
      for (i = 0; i < 7; i++) { var a = [s * (mix(190, 178, m) + i * 3.4), 50 + i * 7], z = [s * (L.rx - 1 - Math.abs(i - 3) * 1.6), y - 26 + i * 8], sag = m * 9 * (i % 2 ? 1 : -1); g.line([a, [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2 + sag], z], m > .5 ? 'rgba(110,130,150,.9)' : 'rgba(70,100,130,.95)', m > .5 ? 1.5 : 2) }
      g.shape(B, g.lin(180 * s, 30, 240 * s, 120, ['#c4574c', '#8f322c']), '#5a1a17', 1.4); g.clip(B, function () { for (i = 0; i < 8; i++) g.line([[s * (178 + i * 9), 26 + i * 6], [s * (194 + i * 9), 60 + i * 11]], 'rgba(255,190,175,.4)', 1.8) }) }) } });
}
function acState(E) { var s = E.s, q = E(2, .15, .8); return { m: s < 2 ? 0 : s === 2 ? q : s < 5 ? (s === 4 ? E(4, .25, .6) : 1) : 0, k: s < 2 ? 0 : s === 2 ? q : s === 3 ? 1 : s === 4 ? .18 * E(4, .25, .6) : 0, old: s > 3, near: s === 0 ? 0 : s === 1 ? E(1, .1, .5) : 1, spec: s === 5 ? E(5, .1, .4) : 0 } }
function acMain(g, E) {
  var a = acState(E), s = E.s; g.rect(0, 0, 1000, 680, 0, g.lin(0, 0, 0, 680, ['#eef5f9', '#dfe9ef'])); g.sv(function () { g.cam(0, 62, 1.72); acSec(g, a.m, a.k, a);
  if (s === 2 && E.p < .85) [1, -1].forEach(function (k) { g.line([[k * 262, 74], [k * 226, 66]], '#1D4E89', 5); g.shape([[k * 212, 64], [k * 230, 56], [k * 228, 76]], '#1D4E89', '#1D4E89', 1) }) });
}
function acSide(g, E) { eyeRays(g, acState(E), E.T) }
function eyeRays(g, a) {
  g.rect(0, 0, 620, 460, 0, '#f3f7f9'); var X = 440, Y = 220, R = 128, fx = X + R - 14, L = lensP(a.k, a.old), ob = [mix(-260, 112, a.near), Y];
  g.sv(function () { g.c.translate(X, Y); g.c.rotate(-Math.PI / 2); g.globeSec({ R: R, lens: 0, noNerve: 1 }); var t = (L.b - L.f) / 116; g.ell(0, -R * .72, 47, 15 * t * (1 + a.k * .12), g.rad(0, -R * .72, 3, 46, a.old ? ['#dfc27a', '#ecdca9'] : ['#f4f6e6', '#cfe0e4']), '#7d9294', 1.8) });
  var need = a.near, got = clamp(a.k + a.spec, 0, 1), def = clamp(need - got, 0, 1), F = fx + def * 74, H = 34, cx = X - R * 1.12, lx = X - R * .72, col = def > .1 ? '#d2342a' : '#1f8a5f';
  [1, -1, 0].forEach(function (k) { var h = H * k, st = a.near > .02 ? [ob[0], Y] : [0, Y + h]; if (st[0] < 0) { var tt = (0 - st[0]) / (cx - st[0]); st = [0, st[1] + h * tt] } var pts = [st]; if (a.spec > .3) { var q = (184 - st[0]) / (cx - st[0]), hs = h * q * 1.12; pts.push([184, Y + hs]) } pts.push([cx, Y + h]); pts.push([lx, Y + h * .84]); var e = Math.min(F, fx); pts.push([e, Y + h * .84 * (1 - (e - lx) / (F - lx))]); g.seg(pts, col, 2.6); if (F > fx + 3) g.seg([[e, Y + h * .84 * (1 - (e - lx) / (F - lx))], [F, Y]], col, 2, [5, 5]) });
  g.ell(F, Y, 6, 6, col, '#fff', 2);
  if (a.near > .5) g.al(a.near, function () { g.sv(function () { g.shadow(6, 'rgba(0,0,0,.25)', 1, 2); g.shape([[70, Y - 46], [112, Y - 38], [112, Y + 44], [70, Y + 38]], '#fff', '#59636c', 2) }); for (var i = 0; i < 5; i++) g.line([[78, Y - 30 + i * 14], [104, Y - 26 + i * 14]], '#59636c', 2.4) }); else g.al(1 - a.near * 2, function () { g.shape([[20, Y + 20], [60, Y - 50], [100, Y + 20]], '#8fb48a', '#5d8158', 2); g.shape([[70, Y + 20], [96, Y - 24], [128, Y + 20]], '#a9c8a2', '#5d8158', 2) });
  if (a.spec > 0) g.al(a.spec, function () { g.ell(184, Y, 11, 62, 'rgba(170,215,240,.75)', '#3f7fa6', 2.4) });
  g.note(def > .1 ? 'Blurred' : 'Clear', X, 415, def > .1 ? '#b3261e' : '#1f8a5f'); g.note(a.near > .5 ? 'Reading distance' : 'Far away', 100, 415);
}
SP.op('accom', {
  name: 'How the eye focuses', idea: 1, mainTitle: 'Lens and ciliary muscle in section', sideTitle: 'Where the light comes to a point', main: acMain, side: acSide,
  steps: [
    { t: 'Looking far away', d: 9, say: 'The ring of ciliary muscle is relaxed and wide. The fine zonules are pulled tight and hold the lens flat. Distant light lands on the retina.', pearl: 'A relaxed muscle means a tight zonule. Most students guess it the other way round.', ml: [['Ciliary muscle, relaxed', 226, 88, 850, 570, .1], ['Zonules, tight', 170, 70, 850, 90, .3], ['Lens, flat', 0, 90, 300, 600, .3]] },
    { t: 'Something comes close', d: 8, say: 'Light from a near page spreads out more. With the lens still flat, it would meet behind the retina, so the page is blurred.', pearl: 'The closer the page, the more focus is needed: 1 dioptre at 1 metre, 3 at 33 cm, 4 at 25 cm.', sl: [['Meets behind the retina', 620, 220, 470, 60, .6]] },
    { t: 'The muscle tightens', d: 11, say: 'The ring of muscle tightens, moves inwards and slightly forwards. The zonules slacken, and the springy lens rounds up by itself.', pearl: 'The front of the lens moves most. The front chamber gets a little shallower.', trap: 'The muscle does not squeeze the lens. It lets go of it.', ml: [['Muscle moves inwards', 198, 78, 860, 570, .35], ['Zonules, slack', 160, 80, 850, 90, .6], ['Lens, rounder', 0, 90, 300, 610, .6]] },
    { t: 'Three things together', d: 9, say: 'Each time you look near, three things happen: the lens rounds up, the pupils get smaller and the two eyes turn in.', pearl: 'The third nerve drives all three. Cyclopentolate stops the first, which is how we find hidden long sight in children.', ml: [['Smaller pupil', 40, 8, 300, 80, .2]], sl: [['Back on the retina', 554, 220, 460, 60, .2]] },
    { t: 'After forty', d: 10, say: 'The lens grows thicker and stiffer each year. The muscle still tightens and the zonules still slacken, but the lens hardly changes shape.', pearl: 'Average power falls by about 0.3 dioptres a year: 18.5 less 0.3 times the age.', trap: 'A young person who loses near focus does not have presbyopia. Think of drugs, a third nerve palsy, an Adie pupil or illness.', ml: [['Muscle still works', 198, 78, 860, 570, .6], ['Stiff lens', 0, 90, 300, 610, .3]] },
    { t: 'Reading glasses do the work', d: 9, say: 'A plus lens in front of the eye bends the light before it enters. The page is clear again without any effort from the lens.', pearl: 'Give the least plus that is comfortable at their own working distance. Too much brings the page too close.', sl: [['Plus lens', 184, 180, 250, 60, .45], ['Clear again', 554, 220, 470, 60, .5]] }
  ],
  compare: { title: 'The lens for far and near', before: 'Far: muscle relaxed, zonules tight, lens flat.', after: 'Near: muscle tight, zonules slack, lens round.', drawBefore: function (g) { g.rect(0, 0, 500, 400, 0, '#eef3f6'); g.cam(0, 70, .84); acSec(g, 0, 0, {}) }, drawAfter: function (g) { g.rect(0, 0, 500, 400, 0, '#eef3f6'); g.cam(0, 70, .84); acSec(g, 1, 1, {}) } }
});
})();
