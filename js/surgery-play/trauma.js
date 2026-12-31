/* Animated operations: open globe repair, lid margin tear, canalicular tear. Needs core.js (canalicular tear also needs lacrimal.js). */
(function () {
'use strict';
var mix = SP.mix, along = SP.along, part = SP.part, morph = SP.morph, clamp = SP.clamp, arc = SP.arc, V = SP.vessels, piv = SP.piv;
var NYL = '#23262c', VIC = '#7b46b8', SIL = '#7fd0e8', SILK = '#16181c';
/* ================= OPEN GLOBE ================= */
var X = 470, Y = 330, R = 215, W0 = [[388, 236], [430, 292], [492, 352], [548, 418], [612, 494], [668, 556]], SP1 = [286, 214];
var ST = [[.6, 3, 0, 1], [.12, 4, 0, .22], [.26, 4, .24, .46], [.38, 4, .48, .7], [.49, 4, .72, .94], [.74, 5, .1, .45], [.89, 5, .5, .85]];
function nrm(t) { var p = along(W0, t), a = p[2] * Math.PI / 180; return [p[0], p[1], -Math.sin(a), Math.cos(a), p[2]] }
function gapAt(E, t) { var c = 0; ST.forEach(function (s) { var q = clamp((E(s[1], s[2], s[3]) - .55) / .45, 0, 1); c = Math.max(c, q * Math.exp(-Math.pow((t - s[0]) / .13, 2) * 1.1)) }); return (1 - Math.min(1, c * 1.15)) * Math.pow(Math.sin(clamp(t * .96 + .02, 0, 1) * Math.PI), .6) }
function bite(t) { return t < .55 ? mix(17, 30, t / .55) : 34 }
function og(g, E) {
  var s = E.s, z = 1 + .25 * (E(1, 0, .2) - E(6, .8, 1)); g.cam(mix(500, 505, (z - 1) * 4), mix(340, 365, (z - 1) * 4), z);
  var form = E(2, .35, .85), rep = E(2, .3, .8), cj = E(1, .2, .85) - E(7, .1, .55), i;
  g.field(500, 340, 235, { kx: 2.1, ky: 1.65, inside: function () {
    g.globe({ x: X, y: Y, r: R, R: 700, pr: 78, gloss: 0 });
    g.al(1 - .75 * E(4, 0, 1), function () { g.ell(X, Y, R, R, 'rgba(205,214,220,.2)') });
    g.al((1 - rep) * .95, function () { g.shape([[X - 70, Y - 62], [X + 10, Y - 78], [X + 62, Y - 40], [X + 120, Y + 70], [X + 96, Y + 96], [X + 28, Y + 70], [X - 52, Y + 52], [X - 84, Y]], '#0a0708'); g.blood(X - 30, Y + 130, 60, .55, 7); g.blood(X + 20, Y + 150, 44, .5, 9) });
    if (cj > .01) { var P = [[600, 478], [mix(600, 640, cj), mix(478, 420, cj)], [mix(620, 760, cj), mix(500, 500, cj)], [mix(630, 750, cj), mix(520, 610, cj)], [mix(620, 640, cj), mix(520, 640, cj)], [mix(600, 556, cj), mix(490, 560, cj)], [560, 510]]; g.sv(function () { g.shadow(8, 'rgba(90,20,15,.5)', 0, 0); g.shape(P, '#fbf5ec', '#e9b7ab', 5) }); g.vess(V(141, 700, 560, 210, 90, 2, 2), 'rgba(200,70,60,.45)') } else g.blood(640, 526, 66, .55 * (1 - E(7, .1, .55)), 12);
    /* wound */
    var L = [], Q = [], n; for (i = 0; i <= 40; i++) { n = nrm(i / 40); var w = 15 * gapAt(E, i / 40); L.push([n[0] + n[2] * w, n[1] + n[3] * w]); Q.push([n[0] - n[2] * w, n[1] - n[3] * w]) }
    g.line(W0, 'rgba(150,165,175,.35)', 16); g.raw(L.concat(Q.slice().reverse()), '#5d1512', 'rgba(255,255,255,.65)', 2.5); g.seg(W0.length ? SP.sample(W0) : W0, 'rgba(90,60,60,.55)', 1.6);
    if (rep < 1) { var k = 1 - rep, c = nrm(.5); g.sv(function () { g.shadow(8, 'rgba(30,5,0,.6)', 1, 4); g.at(c[0] - 6 * rep, c[1] - 6 * rep, c[4], 1, function () { g.shape([[-74 * k, 0], [-44 * k, -26 * k], [4, -33 * k], [52 * k, -22 * k], [80 * k, 0], [46 * k, 24 * k], [0, 31 * k], [-46 * k, 22 * k]], g.rad(-10, -10, 2, 80 * k + 1, ['#a86a35', '#6d3d18', '#3a1e0c'])); g.ell(-16 * k, -10 * k, 18 * k, 7 * k, 'rgba(255,235,210,.4)') }) }) }
    ST.forEach(function (q) { var t = E(q[1], q[2], q[3]); if (t <= 0) return; var m = nrm(q[0]), b = bite(q[0]), bur = E(6, .05, .35); g.stitch([m[0] - m[2] * b, m[1] - m[3] * b], [m[0] + m[2] * b, m[1] + m[3] * b], t, q[0] > .7 ? VIC : NYL, 2.6, bur > .5); if (bur > .5) g.ell(m[0], m[1], 5, 5, '#eef3f6') });
    if (s === 6) { var fl = E(6, .5, .62) - E(6, .92, 1); g.al(fl * .6, function () { g.ell(X, Y, R, R, 'rgba(70,120,230,.45)'); g.line(W0, 'rgba(150,255,90,.75)', 12) }) }
    g.gloss(X, Y, R);
  } });
  if (s >= 2) { g.al(1, function () { g.seg([[SP1[0] - 9, SP1[1] + 9], [SP1[0] + 9, SP1[1] - 11]], '#2f6f9f', 4) }) }
  if (s === 0) { var sh = E(0, .05, .2) * (1 - E(0, .6, .85)), lift = E(0, .6, .85); if (E.p < .86) g.al(1 - lift, function () { g.sv(function () { g.shadow(18, 'rgba(0,0,0,.45)', 0, 8); g.ell(500, 340 - 200 * lift, 330, 262, 'rgba(214,232,242,.5)', '#7d97a8', 12) }); for (i = 0; i < 14; i++) { var a = i / 14 * 6.283; g.ell(500 + Math.cos(a) * 250, 340 - 200 * lift + Math.sin(a) * 192, 12, 12, 'rgba(60,40,40,.4)', '#7d97a8', 3) } [[-300, -200, 25], [300, -200, -25], [-300, 200, -25], [300, 200, 25]].forEach(function (q) { g.at(500 + q[0], 340 - 200 * lift + q[1], q[2], 1, function () { g.rect(-90, -20, 180, 40, 4, 'rgba(250,248,240,.92)', '#cfc8b4', 1.5) }) }) }) }
  g.use(E, 1, .16, .85, 'scissors', function (t) { return [mix(606, 736, t), mix(480, 596, t), -20, Math.abs(Math.sin(t * 15))] });
  g.use(E, 1, .2, .95, 'forceps', function (t) { return [mix(630, 752, t), mix(470, 470, t), -48, .05] });
  g.use(E, 2, .04, .2, 'sideport', function (t) { var q = Math.sin(t * Math.PI); return [mix(262, 304, q), mix(190, 234, q), 222] });
  g.use(E, 2, .26, .92, 'cannula', function (t) { return piv(SP1, mix(360, 510, t), mix(260, 350, t), t) }, { reach: 170, cut: 60, fluid: 'rgba(120,205,245,.75)' });
  [3, 4, 5].forEach(function (k) { ST.forEach(function (q) { if (q[1] !== k) return; var m = nrm(q[0]), b = bite(q[0]); g.use(E, k, k === 3 ? .12 : q[2], k === 3 ? .8 : q[3] - .02, 'needleholder', function (t) { var u = clamp(t / .75, 0, 1); return [m[0] + m[2] * mix(b, -b, u), m[1] + m[3] * mix(b, -b, u), -32, u] }, { slide: .035 }) }) });
  g.use(E, 3, .06, .85, 'forceps', function () { var m = nrm(.6); return [m[0] - m[2] * 34, m[1] - m[3] * 34, 160, .1] }, { s: .9 });
  g.use(E, 6, .04, .36, 'forceps', function (t) { var q = ST[Math.min(4, Math.floor(t * 5))], m = nrm(q[0]); return [m[0], m[1], -30, .1] });
  g.use(E, 6, .5, .88, 'sponge', function (t) { var p = along(W0, t); return [p[0] + 6, p[1] - 6, -28] }, { col: '#ffb347' });
  g.use(E, 7, .12, .6, 'needleholder', function (t) { return [mix(640, 740, t), mix(440, 560, t), -30, t * 3 % 1] });
}
function ogSide(g, E) {
  var s = E.s, rep = E(2, .3, .8), cl = E(4, .1, .5); g.cam(20, 40, 1.12); g.rect(-400, -300, 900, 800, 0, '#eef3f6');
  var wx = 96, y0 = SP.co(wx), y1 = SP.ci(wx), gap = 15 * (1 - cl), sh = 26 * (1 - rep);
  g.antSec({ pupil: 70, irisPts: function (k) { var u = k > 0 ? 1 - rep : (1 - rep) * .6; return [[192, 30], [150, mix(13, -18, u)], [108, k > 0 ? mix(6, -78, u) : mix(6, -20, u)], [90, k > 0 ? mix(6, -86, u) : mix(6, -16, u)], [70, mix(11, k > 0 ? -26 : -12, u)], [84, mix(17, k > 0 ? -18 : -2, u)], [112, mix(19, k > 0 ? -44 : 4, u)], [150, mix(27, 4, u)], [190, 42]].map(function (p) { return [p[0] * k, p[1]] }) },
    lens: function () { g.sv(function (c) { c.translate(0, -sh * .8); g.lensSec({}) }) },
    over: function () {
      if (gap > 1) { g.raw([[wx - gap * .6, y0 - 4], [wx + gap * .6, y0 - 1], [wx + gap * .4, y1 + 5], [wx - gap * .8, y1 + 2]], rep < .9 ? '#6d3f1c' : '#b7d9ec'); g.line([[wx - gap * .6, y0 - 3], [wx - gap * .8, y1 + 2]], '#7ba3b8', 2); g.line([[wx + gap * .6, y0], [wx + gap * .4, y1 + 5]], '#7ba3b8', 2) } else g.line([[wx, y0], [wx - 2, y1]], '#6e93a8', 2.4);
      if (rep < 1) g.at(wx + 2, y0 - 4, 24, 1, function () { g.ell(0, 0, 27 * (1 - rep), 17 * (1 - rep), g.rad(-6, -6, 1, 27, ['#a86a35', '#5a2f14']), '#33190b', 1) });
      if (s >= 3) { var t = s === 3 ? 0 : E(4, .1, .45); if (t > 0) { var S = [[wx - 38, SP.co(wx - 38)], [wx - 30, SP.co(wx - 30) + 34], [wx, y0 + (y1 - y0) * .9], [wx + 34, SP.co(wx + 34) + 34], [wx + 36, SP.co(wx + 36)]]; g.line(part(S, 0, t), NYL, 3.4); if (t >= 1) g.al(1 - E(6, .05, .35), function () { g.line([S[4], [wx, y0 - 5], S[0]], NYL, 3.4) }) } }
    } });
  if (s === 2) g.drops([[-150, -20], [-60, -40], [40, -30]], 6, E.T, .3, 7, 'rgba(120,205,245,.9)');
  if (s >= 6) g.drops([[-150, 40], [-90, -20], [60, -36], [140, 0]], 5, E.T, .12, 4, 'rgba(80,165,225,.9)');
}
SP.op('openglobe', {
  name: 'Open globe repair', mainTitle: 'Surgeon’s view through the microscope', sideTitle: 'The cut cornea in section', main: og, side: ogSide,
  steps: [
    { t: 'Protect the eye first', d: 10, say: 'A cut runs from the cornea across the limbus into the sclera, with iris caught in it. Tape on a rigid shield. Keep the patient nil by mouth, give anti-sickness medicine, pain relief, tetanus cover and antibiotics into a vein, and scan the orbit with CT if a fragment is possible.', pearl: 'Repair as early as is safe, within 24 hours. General anaesthesia is usual, so nothing presses on the open eye.', trap: 'A pad, a pressure check or prising the lids open. Each can push the contents out.', tools: 'Rigid shield, CT scan', ml: [['Rigid shield, not a pad', 250, 340, 220, 590, .1, .5], ['Iris in the wound', 530, 400, 760, 250, .86]], sl: [['Iris plugs the wound', 98, -84, 440, 50], ['Shallow chamber', -40, -50, 130, 60]] },
    { t: 'See the whole wound', d: 9, say: 'Under the microscope, open the conjunctiva where the cut reaches the sclera. Follow the wound to its far end.', pearl: 'If it runs under a muscle or back past the equator, close what you can reach and stop. Pulling on the eye does more harm than a small gap far back.', trap: 'Missing a second wound. Look all the way round.', tools: 'Spring scissors, fine forceps', ml: [['Limbus', 604, 484, 300, 560, .3], ['Scleral part of the cut', 650, 540, 860, 250, .7]] },
    { t: 'Put the iris back', d: 12, say: 'Make a small side port away from the cut. Fill the chamber with viscoelastic and sweep the iris back from inside. If the iris is dead, dirty or shredded, trim it instead.', pearl: 'Push from the inside through a side port. Pushing through the wound itself brings more iris out.', trap: 'Vitreous in the wound: cut it off flush with a sponge and scissors, never pull it.', tools: 'Side-port blade, viscoelastic, spatula', ml: [['Side port', SP1[0], SP1[1], 200, 110, .2], ['Iris swept back in', 510, 380, 820, 230, .5]], sl: [['Viscoelastic', -40, -40, 130, 60, .35], ['Iris back in place', 130, 14, 460, 420, .8]] },
    { t: 'First stitch at the limbus', d: 9, say: 'The limbus is the landmark that must match. Join it first with 9-0 or 10-0 nylon.', pearl: 'One accurate stitch here makes every later one easier.', tools: 'Needle holder, 9-0 or 10-0 nylon, fine toothed forceps', ml: [['Limbus lined up', nrm(.6)[0], nrm(.6)[1], 830, 330, .6]] },
    { t: 'Close the cornea', d: 13, say: 'Stitch the cornea with 10-0 nylon. Go in at right angles, to about 90 per cent of the depth, with equal bites each side. Use long bites near the edge and short ones near the centre.', pearl: 'This flattens the edge and leaves the centre steep, close to its natural shape.', trap: 'Full-thickness bites leave a track for germs. Shallow bites gape at the back. Avoid a stitch across the visual axis.', tools: '10-0 nylon on a spatulated needle', ml: [['Short bites near the centre', nrm(.14)[0], nrm(.14)[1], 200, 130, .3], ['Longer bites towards the edge', nrm(.49)[0], nrm(.49)[1], 800, 260, .85]], sl: [['Stitch at 90 per cent depth', 94, -58, 440, 60, .5], ['Edges meet front and back', 96, -100, 190, 60, .7]] },
    { t: 'Close the sclera', d: 10, say: 'Work backwards from the limbus with 8-0 or 9-0 sutures. Uncover a little, close a little, and ease dark choroid back as you tie.', pearl: 'Close as you go keeps the eye formed and the contents in.', trap: 'Laying the whole wound open at once.', tools: '8-0 or 9-0 non-absorbable or polyglactin suture', ml: [['Scleral stitches', nrm(.82)[0], nrm(.82)[1], 860, 330, .5]] },
    { t: 'Bury the knots and test for leaks', d: 11, say: 'Turn each knot into the tissue. Wash out the viscoelastic and form the chamber with salt solution. Paint the wound with fluorescein under blue light: a leak shows as a dark stream in the green.', pearl: 'Press gently beside the wound while you look. A wound that leaks now will leak tonight.', tools: 'Tying forceps, salt solution, fluorescein strip', ml: [['Knots buried', nrm(.26)[0], nrm(.26)[1], 200, 150, .3, .5], ['No leak', nrm(.45)[0], nrm(.45)[1], 800, 240, .65]], sl: [['Deep, firm chamber', 0, -34, 150, 60, .2]] },
    { t: 'Cover and protect', d: 9, say: 'Close the conjunctiva over the scleral part. Give antibiotic cover by your unit’s protocol, then steroid and dilating drops and a shield.', pearl: 'Look at the retina, or scan it, within days. Warn about the other eye too: sympathetic ophthalmia is rare but can appear weeks to years later.', tools: '8-0 polyglactin', ml: [['Conjunctiva closed', 650, 530, 850, 320, .65]] }
  ],
  compare: { title: 'The wound in section', before: 'Iris plugs the wound and the chamber is shallow.', after: 'The edges meet, the iris is free and the chamber is deep.', drawBefore: function (g, T) { var E = function (k) { return 0 }; E.s = 0; E.p = .5; E.T = T; g.c.scale(.8, .87); ogSide2(g, E) }, drawAfter: function (g, T) { var E = function (k) { return 1 }; E.s = 7; E.p = .5; E.T = T; g.c.scale(.8, .87); ogSide2(g, E) } }
});
function ogSide2(g, E) { var w = g.w, h = g.h; g.w = 620; g.h = 460; ogSide(g, E); g.w = w; g.h = h }
/* ================= LID MARGIN TEAR ================= */
var LX = 500, LY = 250, LW = 640, C = [520, 356];
function skinFace(g) { g.skin(-300, -300, 1700, 1300); g.sv(function (c) { c.translate(500, LY - 30); c.scale(1.35, .7); g.ell(0, 0, 270, 270, g.rad(0, 0, 40, 270, ['rgba(110,50,30,.2)', 'rgba(110,50,30,0)'])) }) }
function lt(g, E) {
  var s = E.s, z = 1 + .55 * (E(1, .6, .95) - E(7, .6, .9)); g.cam(mix(500, 520, (z - 1) / .55), mix(340, 420, (z - 1) / .55), z); skinFace(g);
  var r = g.eyeFront({ x: LX, y: LY, w: LW, med: 1, mrd1: 84, mrd2: 104 });
  var mar = E(3, .25, .85), tar = E(4, .1, .8), o = 1 - .55 * mar - .45 * tar, hw = 46 * o, dep = 150, tr = E(2, .2, .8), i;
  var top = C[1] - 1;
  if (o > .02) { var L = [[C[0] - hw, top], [C[0] - hw * .86, top + 50], [C[0] - hw * .5, top + 100], [C[0], top + dep]], Q = [[C[0] + hw, top - 2], [C[0] + hw * .9, top + 50], [C[0] + hw * .55, top + 100], [C[0], top + dep]];
    if (tr < 1) { L[1][0] += 7 * (1 - tr); L[2][0] -= 6 * (1 - tr); Q[1][0] -= 6 * (1 - tr); Q[2][0] += 7 * (1 - tr) }
    var S = SP.sample(L).concat(SP.sample(Q).slice().reverse()); g.sv(function () { g.shadow(8, 'rgba(70,10,5,.6)', 0, 0); g.raw(S, '#a3302a') });
    g.clip(S, function () { g.rect(C[0] - 90, top - 4, 180, 24, 0, '#f2ebe6'); g.shape([[C[0] - 80, top + 18], [C[0] + 80, top + 18], [C[0] + 60, top + 66], [C[0] - 60, top + 66]], '#8a2420'); g.line([[C[0] - hw, top], [C[0] - hw * .84, top + 58]], '#fbf5e4', 13); g.line([[C[0] + hw, top], [C[0] + hw * .86, top + 58]], '#fbf5e4', 13); g.line([[C[0] - hw * .75, top + 66], [C[0] - 6, top + 142]], '#c8584e', 10); g.line([[C[0] + hw * .8, top + 66], [C[0] + 6, top + 142]], '#c8584e', 10); g.blood(C[0], top + 104, 26, .5 * (1 - E(0, .4, .9)), 4) }, false);
    g.line(L, '#f0c0a4', 3); g.line(Q, '#f0c0a4', 3) } else if (E(6, .9, 1) < 1 || s < 8) g.line([[C[0], top + 6], [C[0] + 2, top + 60], [C[0], top + dep]], 'rgba(150,60,45,.8)', 3);
  /* tarsal stitches seen in the gap */
  [0, 1, 2].forEach(function (k) { var t = E(4, .1 + k * .25, .34 + k * .25), y = top + 18 + k * 17; if (t > 0 && E(6, .1, .3) < 1) g.stitch([C[0] - hw - 9, y], [C[0] + hw + 9, y], t, VIC, 2.4) });
  /* margin stitches */
  g.al(1 - E(7, .42, .52), function () { [[-9, 3, .25, .85, 0], [3, 5, .1, .4, 1], [-17, 5, .42, .7, 1]].forEach(function (q, k) { var t = E(q[1], q[2], q[3]); if (t <= 0) return; var y = top + q[0] + 6; g.stitch([C[0] - hw - 15, y], [C[0] + hw + 15, y], t, SILK, 2.6, true); if (t >= .95) { var d = E(5, .72, .95), a = [[C[0], y], [C[0] - 16 + k * 14, mix(y - 46, y + 60, d)], [C[0] - 14 + k * 12, mix(y - 74, y + 136, d)]]; g.line(a, SILK, 2) } }) });
  g.al(1 - E(7, .2, .3), function () { [0, 1, 2, 3].forEach(function (k) { var t = E(6, .3 + k * .15, .44 + k * .15), y = top + 34 + k * 30; g.stitch([C[0] - 13, y], [C[0] + 13, y], t, SILK, 2.4) }) });
  if (s === 0) { g.drops([[400, 60], [470, 200], [520, 390], [525, 520]], 9, E.T, .6, 7, 'rgba(150,210,245,.9)') }
  g.use(E, 0, .3, .9, 'cannula', function (t) { return [430 + 30 * Math.sin(t * 9), 250, 205, t] }, { fluid: 'rgba(170,220,245,.8)' });
  g.use(E, 1, .1, .55, 'cannula', function (t, u) { return u < .5 ? [C[0] - 74, C[1] + 86, 40, u * 2] : [C[0] + 74, C[1] + 86, 60, u * 2 - 1] });
  g.use(E, 2, .16, .84, 'blade', function (t) { var q = t < .5 ? -1 : 1, u = t * 2 % 1; return [C[0] + q * mix(44, 14, u), top + mix(10, 110, u), 40] });
  g.use(E, 3, .2, .85, 'needleholder', function (t) { var u = clamp(t / .7, 0, 1); return [mix(C[0] - hw - 15, C[0] + hw + 15, u), top - 3, -38, u] });
  g.use(E, 3, .12, .8, 'forceps', function () { return [C[0] - hw - 8, top + 24, 165, .1] }, { s: .8 });
  g.use(E, 4, .08, .82, 'needleholder', function (t) { var k = Math.min(2, Math.floor(t * 3)), u = t * 3 % 1; return [mix(C[0] - hw - 9, C[0] + hw + 9, u), top + 18 + k * 17, -30, u] });
  g.use(E, 5, .1, .7, 'needleholder', function (t) { var u = t * 2 % 1; return [mix(C[0] - 15, C[0] + 15, u), top + (t < .5 ? 9 : -11), -38, u] });
  g.use(E, 6, .28, .92, 'needleholder', function (t) { var k = Math.min(3, Math.floor(t * 4)), u = t * 4 % 1; return [mix(C[0] - 13, C[0] + 13, u), top + 34 + k * 30, -28, u] });
}
/* horizontal slice through the lid: skin on top, eye below */
function ltSide(g, E) {
  g.rect(0, 0, 620, 460, 0, '#eef3f6'); var o = 1 - E(4, .15, .85), sk = 1 - E(6, .3, .9), h = 60 * o, h2 = h + 0, i;
  g.sv(function () { g.ell(310, 860, 560, 500, g.lin(0, 360, 0, 460, ['#cfe6f1', '#f4ece4']), '#8fb3c6', 2) }); g.note('Eye', 90, 430, '#4a7f98');
  [-1, 1].forEach(function (k) { g.sv(function (c) { c.translate(310, 0); c.scale(k, 1); var q = h + 1, sq = 26 * o + 3 * sk;
    g.shape([[q + sq, 84], [180, 96], [330, 118], [330, 160], [180, 136], [q + sq, 122]], g.lin(0, 84, 0, 140, ['#dba27e', '#c98a66']), '#9c5f42', 1.4);
    g.shape([[q + sq * .7, 126], [180, 140], [330, 164], [330, 222], [180, 196], [q + sq * .7, 182]], g.lin(0, 126, 0, 200, ['#d0655a', '#a8372f']), '#7d231f', 1.2); for (i = 0; i < 9; i++) g.ell(q + sq + 22 + i * 34, 156 + i * i * .7, 8, 6, 'rgba(255,190,175,.35)');
    g.raw([[q, 188], [170, 200], [330, 230], [330, 306], [170, 274], [q, 262]], g.lin(0, 188, 0, 280, ['#fbf5e4', '#eadfc0']), '#b9a77e', 1.6); for (i = 0; i < 4; i++) g.ell(q + 34 + i * 60, 228 + i * i * 3, 11, 15, 'rgba(214,180,90,.5)', 'rgba(170,140,70,.6)', 1);
    g.line([[q, 268], [170, 280], [330, 312]], '#e58f86', 7) }) });
  var t = E(4, .1, .34), S = [[310 - h - 46, 194], [310 - h - 40, 232], [310 - h - 4, 248], [310 + h + 4, 248], [310 + h + 40, 232], [310 + h + 46, 194]]; if (t > 0) { g.line(part(S, 0, clamp(t / .7, 0, 1)), VIC, 4.5); if (t > .8) { g.line([S[0], [310, 180], S[5]], VIC, 4); g.ell(310, 180, 7, 7, VIC) } }
  var u = E(6, .3, .44); if (u > 0) { g.line(part([[310 - 34, 86], [310 - 26, 132], [310 + 26, 132], [310 + 34, 86]], 0, clamp(u / .7, 0, 1)), SILK, 4); if (u > .8) { g.line([[276, 86], [310, 74], [344, 86]], SILK, 4); g.ell(310, 74, 6, 6, SILK) } }
}
function ltCmp(a) { return function (g, T) { var E = function (k) { return a ? (k > 6 ? 0 : 1) : 0 }; E.s = a ? 7 : -1; E.p = .5; E.T = T; g.sv(function (c) { c.scale(.62, .62); c.translate(-95, -20); var w = g.w, h = g.h; g.w = 1000; g.h = 680; if (a) { skinFace(g); g.eyeFront({ x: LX, y: LY, w: LW, med: 1, mrd1: 84, mrd2: 104 }); g.line([[C[0], C[1] + 6], [C[0], C[1] + 150]], 'rgba(170,95,75,.55)', 3) } else lt(g, E); g.w = w; g.h = h }) } }
SP.op('lidtear', {
  name: 'Lid margin tear', mainTitle: 'Lower lid, seen from the front', sideTitle: 'A slice through the lid: skin on top, eye below', main: lt, side: ltSide,
  steps: [
    { t: 'Check the eye, then wash', d: 9, say: 'A cut runs right through the lower lid margin. Examine the eye itself first, look for bits of glass or wood, and check both canaliculi. Then wash the wound well.', pearl: 'Lids bleed freely and heal well. A clean wound can wait up to a day or two for the right surgeon.', trap: 'Repairing the lid and missing an open globe behind it. Fat in the wound means the cut has gone through the septum.', tools: 'Salt solution, magnification, tetanus cover', ml: [['Full-thickness gap', 520, 430, 830, 430, .1], ['Is the eye intact?', 440, 260, 180, 520, .35]], sl: [['Skin', 480, 104, 540, 40], ['Muscle', 200, 160, 80, 60], ['Tarsal plate', 450, 238, 540, 350]] },
    { t: 'Numb it', d: 7, say: 'Inject lignocaine with adrenaline under the skin on both sides, or block the infraorbital nerve so the edges do not swell. Put anaesthetic drops in the eye.', pearl: 'Put a shield or a lubricated contact lens over the cornea before any needle goes near it.', tools: 'Fine needle, corneal shield' },
    { t: 'Tidy the edges', d: 8, say: 'Trim only crushed or ragged tissue, so the tarsal edges are straight and at right angles to the margin.', pearl: 'Keep almost everything. Lid tissue has a rich blood supply and survives when other skin would not.', trap: 'Cutting away good tissue. It turns a simple repair into a flap.', tools: 'Blade, fine scissors', ml: [['Tarsal edge', 484, 380, 200, 480, .3], ['Muscle', 528, 440, 830, 470, .3]] },
    { t: 'Line up the margin', d: 10, say: 'Pass the first stitch through the grey line, 2 mm from the cut on each side. Pull it to see that the margin meets exactly, and leave it untied.', pearl: 'The grey line is your ruler. If it matches, the lid matches.', trap: 'Tying it first: it takes the tension and cuts out.', tools: '6-0 silk or polyglactin, needle holder', ml: [['Grey line', 540, 354, 840, 210, .35]] },
    { t: 'Repair the tarsal plate', d: 11, say: 'Place two or three absorbable 5-0 or 6-0 stitches through the front of the tarsus. This is the layer that holds the lid together.', pearl: 'Go part of the way through only. A stitch that comes out on the inside scratches the cornea with every blink.', trap: 'Relying on skin stitches for strength. The margin then notches.', tools: '5-0 or 6-0 polyglactin on a spatulated needle', ml: [['Tarsal stitches', 520, 388, 830, 330, .5]], sl: [['Stitch stays inside the tarsus', 310, 248, 310, 340, .4], ['Tarsal edges meet', 312, 215, 490, 60, .87]] },
    { t: 'Finish the margin', d: 10, say: 'Tie the grey-line stitch and add one along the lashes and one at the gland openings if needed. Leave the ends long and lay them down over the skin.', pearl: 'The margin should pout slightly. It flattens as it heals; a flat margin today is a notch in three months.', trap: 'Short, stiff ends pointing at the cornea.', tools: '6-0 silk', ml: [['Margin pouts slightly', 520, 352, 830, 210, .35], ['Long ends kept off the cornea', 516, 462, 830, 540, .9]] },
    { t: 'Close muscle and skin', d: 9, say: 'Close the skin and muscle with fine 6-0 or 7-0 stitches. Catch the long margin ends under them.', pearl: 'In a child, use absorbable stitches throughout and spare a second anaesthetic.', tools: '6-0 or 7-0 suture', ml: [['Margin ends tied down', 516, 420, 830, 380, .6]], sl: [['Skin stitch', 310, 78, 480, 40, .6]] },
    { t: 'After care', d: 8, say: 'Antibiotic ointment for a week or so. Skin stitches come out at about 5 to 7 days, margin stitches at about 10 to 14.', pearl: 'Watch for a notch, lashes turning in, or a lid that does not close fully.', ml: [['Smooth lid margin', 520, 356, 780, 180, .5]] }
  ],
  compare: { title: 'Before and after healing', before: 'The margin gapes and the eye is exposed.', after: 'A smooth margin with a fine line that fades.', drawBefore: ltCmp(0), drawAfter: ltCmp(1) }
});
/* ================= CANALICULAR TEAR ================= */
var KU = [[-60, 292], [90, 212], [260, 176], [420, 196], [540, 256], [620, 300], [700, 324], [780, 344]], KL = [[-60, 300], [80, 420], [250, 470], [400, 452], [510, 408], [600, 372], [700, 356], [780, 344]];
var PU = [612, 296], PL = [560, 390]; /* puncta; about 26 px per mm */
var CL = [[560, 390], [566, 416], [610, 414], [690, 398], [770, 384], [850, 372]], CU = [[612, 296], [618, 272], [660, 280], [730, 316], [800, 350], [850, 368]], CUT = .42;
function cp(t, k) { var p = along(CL, t); if (k) { p = [p[0] - 28 * k, p[1] + 30 * k, p[2] + 12 * k] } return p }
function can(g, E) {
  var s = E.s, z = 1.16, cl = E(6, .1, .7), o = 1 - .55 * E(5, .3, .95) - .45 * cl, i; g.cam(610, 390, z);
  g.skin(-300, -300, 1700, 1500); g.rect(860, -300, 500, 1500, 0, g.lin(860, 0, 1200, 0, ['rgba(110,52,30,0)', 'rgba(110,52,30,.28)']));
  g.eyeFront({ x: 260, y: 320, w: 1040, med: 1, up: KU, lo: KL, lashLo: 0, lash: 0, crease: .6, gx: -60 });
  function lash(p, k) { var S = SP.sample(p), n = S.length; for (i = 4; i < n * .6; i += 4) g.line([S[i], [S[i][0] + 6 * k, S[i][1] + k * 34], [S[i][0] + 14 * (i / n - .3), S[i][1] + k * 54]], '#23130d', 3) } lash(KU, -1); lash(KL, 1);
  var c = cp(CUT, 0), d = o * 30;
  /* wound: from the margin down through the canaliculus */
  var A = [[c[0] - 6 - d * 1.5, 362 + d * .7], [c[0] - 14 - d * 1.4, 420 + d], [c[0] - 26 - d, 500 + d * .6], [c[0] - 24, 590]], B = [[c[0] + 6 + d * .5, 358], [c[0] + 10 + d * .9, 420], [c[0] - 6 + d * .9, 500], [c[0] - 24, 590]];
  if (o > .02) { var S = SP.sample(A).concat(SP.sample(B).slice().reverse()); g.sv(function () { g.shadow(9, 'rgba(70,10,5,.6)', 0, 0); g.raw(S, '#8d2621') }); g.clip(S, function () { g.vess(V(61, c[0] - 30, 380, 80, 170, 5, 2), 'rgba(230,120,100,.45)'); g.ell(c[0] - 20, 540, 30, 18, '#c8584e') }, false); g.line(A, '#f0c0a4', 3.4); g.line(B, '#f0c0a4', 3.4) } else g.line([[c[0], 362], [c[0] - 6, 440], [c[0] - 24, 590]], 'rgba(150,60,45,.7)', 3);
  /* canaliculi shown as see-through tubes */
  var lat = []; for (i = 0; i <= 12; i++) { var t = i / 12 * CUT, k = o * clamp((t - .05) / .35, 0, 1); lat.push(cp(t, k)) } var med = part(CL, CUT + .02 * o, 1);
  g.al(.82, function () { [CU, lat, med].forEach(function (p) { g.tube(p, 17, 'rgba(231,143,134,.9)', '#a5524d'); g.tube(p, 8, '#fbd9d2') }); g.shape([[846, 300], [874, 292], [892, 340], [890, 410], [874, 470], [852, 462], [846, 400]], 'rgba(218,127,120,.9)', '#93413e', 2) });
  var e1 = lat[12], e2 = cp(CUT + .02 * o, 0), found = E(2, .55, .75), ring = s >= 2 || s > 1;
  g.ell(e1[0], e1[1], 7, 10, '#fff1ea', '#c86a60', 3); g.al(s < 2 ? 0 : 1, function () { g.ell(e2[0] + 1, e2[1], 7 + 2 * Math.sin(E.T * 4) * (s === 2 ? 1 : 0), 11, '#fff1ea', '#c86a60', 3) });
  [PU, PL].forEach(function (p) { g.ell(p[0], p[1], 7, 5, '#5e1f1a', '#efc0ad', 3) });
  if (s === 2) { var fl = E(2, .2, .5); if (fl > 0) { g.line(part(CU, 0, fl), 'rgba(150,235,80,.9)', 6); if (fl >= 1) { g.drops([[e2[0], e2[1]], [e2[0] - 24, e2[1] + 30], [e2[0] - 40, e2[1] + 90]], 5, E.T, .5, 6, 'rgba(150,235,80,.95)') } } }
  /* stent */
  g.al(1 - E(7, .3, .45), function () { var st = s < 3 ? 0 : s === 3 ? .5 * E(3, .4, .95) : s === 4 ? .5 + .5 * E(4, .15, .85) : 1; if (st > 0) { var full = lat.concat(st > .5 ? part(CL, CUT + .02 * o, CUT + .02 * o + (1 - CUT - .02) * (st - .5) * 2) : []); if (st <= .5) full = part(lat, 0, Math.max(.02, st * 2)); g.tube(full, 6, SIL, '#2b7f9a', '#fff'); if (st <= .5) g.line([[full[full.length - 1][0], full[full.length - 1][1]], [full[full.length - 1][0] + 24, full[full.length - 1][1] + 2]], '#8d979f', 5); g.at(PL[0], PL[1] - 2, -12, 1, function () { g.ell(0, 0, 13 * Math.min(1, st * 2.2), 5, SIL, '#2b7f9a', 2) }) } });
  /* stitches round the canaliculus */
  [[-15, 0], [15, 1], [0, 2]].forEach(function (q) { var t = E(5, .1 + q[1] * .28, .34 + q[1] * .28), dy = q[0]; if (t > 0) g.al(1 - E(7, .05, .3), function () { g.stitch([e1[0] - 15, e1[1] + dy], [e2[0] + 15, e2[1] + dy], t, VIC, 2.8, true) }) });
  [[376, 6], [448, 6], [500, 6], [552, 6]].forEach(function (q, j) { var t = E(6, .15 + j * .18, .33 + j * .18), y = q[0], x = c[0] - (y - 380) * .13; if (t > 0) g.al(1 - E(7, .05, .15), function () { g.stitch([x - 15, y], [x + 15, y], t, SILK, 2.8) }) });
  if (s === 0) { var pull = Math.max(0, Math.sin(E.p * 9)) * 8; g.use(E, 0, .35, .95, 'forceps', function () { return [470 - pull, 440 + pull * .4, 160, .1] }) }
  g.use(E, 1, .12, .6, 'cannula', function (t, u) { return u < .5 ? [600, 510, 118, u * 2] : [760, 470, 70, u * 2 - 1] });
  g.use(E, 2, .12, .92, 'cannula', function (t) { return [PU[0] + 6, PU[1] - 14, 250, t] }, { fluid: 'rgba(150,235,80,.9)' });
  g.use(E, 3, .06, .32, 'probe', function () { return [PL[0] + 4, PL[1] + 16, 262] });
  g.use(E, 3, .4, .95, 'forceps', function (t) { var p = along(lat, Math.max(.02, t)); return t < .3 ? [PL[0], PL[1] - 10, 220, .05] : [PL[0] - 2, PL[1] - 8, 220, .05] });
  g.use(E, 4, .12, .86, 'forceps', function (t) { var p = along(CL, mix(CUT, CUT + .3, t * .5)); return [e2[0] - 14 + 6 * t, e2[1] + 6, 118, .05] });
  g.use(E, 5, .08, .92, 'needleholder', function (t) { var k = Math.min(2, Math.floor(t * 3)), u = t * 3 % 1; return [mix(e1[0] - 15, e2[0] + 15, u), e1[1] + [-15, 15, 0][k], 62, u] });
  g.use(E, 6, .12, .86, 'needleholder', function (t) { var k = Math.min(3, Math.floor(t * 4)), u = t * 4 % 1; return [c[0] + mix(-15, 15, u), [376, 448, 500, 552][k], 40, u] });
}
function canSide(g, E) {
  var s = E.s, fix = E(5, .3, .95), out = s === 7 ? E(7, .35, .6) : 0; if (!SP.lac) return; var W = 1 - fix;
  SP.lac(g, { patent: s === 7 && out > .5, pool: W * .9 }, E.T);
  var LO = [[262, 158], [272, 176], [300, 168], [330, 140], [352, 144], [364, 170]]; if (W > .02) { g.shape([[286, 150], [298, 146], [300, 200], [292, 230], [284, 200]].map(function (p) { return [mix(292, p[0], .4 + W * .9), p[1]] }), '#8d2621', '#f0c0a4', 1.6) } else g.line([[293, 158], [292, 215]], 'rgba(130,45,35,.6)', 2);
  var st = s < 3 ? 0 : s === 3 ? .32 * E(3, .4, .95) : s === 4 ? .32 + .68 * E(4, .15, .85) : 1; if (st > 0 && out < 1) g.al(1 - out, function () { g.tube(part(LO, 0, st), 4.4, SIL, '#2b7f9a', '#fff'); g.ell(262, 156, 8, 4, SIL, '#2b7f9a', 1.4) });
}
SP.op('canalicular', {
  name: 'Canalicular tear', mainTitle: 'Right side, inner corner, tear channels shown through the skin', sideTitle: 'The same moment in the drainage system', main: can, side: canSide,
  steps: [
    { t: 'Suspect it', d: 9, say: 'Any cut on the nose side of the punctum has gone through the canaliculus until you prove otherwise. Pull the lid gently outwards: a lid that swings away has lost its inner tendon too.', pearl: 'A dog bite or a blow to the cheek can tear it by stretch, with only a small skin wound.', trap: 'Closing the skin in casualty. A cut channel that is not joined will scar shut.', tools: 'Magnification, gentle traction', ml: [['Lower punctum', PL[0], PL[1], 230, 560, .1], ['Cut through the channel', 660, 440, 300, 640, .3], ['Tear sac', 870, 380, 900, 560, .2]], sl: [['Cut channel', 292, 176, 160, 330], ['Sac', 367, 175, 500, 60]] },
    { t: 'Numb and prepare', d: 7, say: 'Repair within about 48 hours, in theatre. Block the infratrochlear and infraorbital nerves and pack the nose. Children and anxious adults need a general anaesthetic.', pearl: 'Use little local anaesthetic in the wound itself. Swelling hides the cut end.', tools: 'Local anaesthetic with adrenaline, nasal pack' },
    { t: 'Find the inner cut end', d: 12, say: 'This is the hard part. Look with the microscope for a pale ring with shiny rolled edges, deep and towards the nose. If you cannot see it, inject stained fluid or air through the upper punctum and watch where it comes out.', pearl: 'The nearer the cut is to the nose, the deeper the end lies. Dry the field, use cotton buds to part the tissue, and be patient.', trap: 'Forcing a pigtail probe round. A false passage can ruin the healthy upper channel as well.', tools: 'Microscope, cotton buds, cannula, fluorescein-stained fluid', ml: [['Fluid in through the upper punctum', PU[0], PU[1], 330, 110, .2], ['Pale ring: the inner cut end', 676, 402, 860, 610, .65]] },
    { t: 'Thread the stent', d: 9, say: 'Widen the punctum. Pass a silicone stent down through the punctum and out of the outer cut end.', pearl: 'A one-channel stent with a plug at the punctum suits most single tears and leaves the healthy channel alone.', tools: 'Punctum dilator, silicone stent', ml: [['Stent out of the cut end', 616, 440, 300, 640, .8]], sl: [['Stent', 276, 174, 150, 330, .7]] },
    { t: 'Bridge the gap', d: 9, say: 'Feed the stent into the inner end and on to the sac. Seat its plug flush in the punctum.', pearl: 'It should slide without force. If it stops, you are in soft tissue, not in the channel.', tools: 'Stent, smooth forceps', ml: [['Stent crosses into the inner end', 720, 392, 860, 610, .5], ['Plug sits in the punctum', PL[0], PL[1] - 2, 260, 590, .75]], sl: [['Stent reaches the sac', 358, 158, 500, 60, .8]] },
    { t: 'Join the channel', d: 11, say: 'Place two or three fine 7-0 or 8-0 absorbable stitches in the tissue around the canaliculus. They bring the ends together over the stent.', pearl: 'Put the stitches in first and tie them afterwards, when the tension is off.', trap: 'Forgetting the deep tendon. If it is torn, fix it to the periosteum behind the sac, or the lid will stand away from the eye.', tools: '7-0 or 8-0 polyglactin', ml: [['Stitches round the channel', 664, 402, 860, 610, .5]] },
    { t: 'Close the lid', d: 9, say: 'Line up the lid margin, then close the muscle and the skin.', pearl: 'The punctum must touch the eye when you finish. A punctum that looks at you does not drain.', tools: '6-0 polyglactin, 6-0 or 7-0 skin suture', ml: [['Punctum turned to the eye', PL[0], PL[1], 280, 590, .6]] },
    { t: 'Leave the stent, then test', d: 9, say: 'Leave the stent for about 2 to 3 months, then take it out in the clinic. Syringe to check that the channel is open.', pearl: 'Tell the patient not to rub the inner corner. A stent pulled out early is the commonest setback.', ml: [['Channel healed', 664, 402, 860, 600, .3]], sl: [['Stent removed', 262, 156, 130, 330, .65], ['Tears drain to the nose', 440, 410, 510, 330, .75]] }
  ],
  compare: { title: 'Tear drainage before and after', before: 'The lower channel is cut and tears spill over.', after: 'The channel is joined and tears reach the nose.', drawBefore: function (g, T) { var E = function () { return 0 }; E.s = 0; E.T = T; E.p = .5; g.c.scale(.807, .87); canSide(g, E) }, drawAfter: function (g, T) { var E = function () { return 1 }; E.s = 7; E.T = T; E.p = .9; g.c.scale(.807, .87); canSide(g, E) } }
});
})();
