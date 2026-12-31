/* Animated operations: medial rectus recession and lateral rectus resection. Needs core.js. */
(function () {
'use strict';
var mix = SP.mix, along = SP.along, part = SP.part, clamp = SP.clamp, V = SP.vessels, arc = SP.arc;
var VIC = '#7b46b8', CX = 250, CY = 340, R = 150, LIM = 400;
/* muscle lying to the right: x0 = front edge */
function muscle(g, x0, x1, o) {
  o = o || {}; var y0 = CY - 104, y1 = CY + 104, i, f = o.fray || 0, sq = o.sq || 0, a = y0 + 26 * sq, b = y1 - 26 * sq;
  var S = [[x0, a], [x0 + 8 + f, CY - 50], [x0 + 10 + f, CY], [x0 + 8 + f, CY + 50], [x0, b], [x0 + 90, y1 - 4], [x0 + 200, y1 + 2], [x1, y1 + 10], [x1, y0 - 10], [x0 + 200, y0 - 2], [x0 + 90, y0 + 4]];
  g.sv(function () { g.shadow(10, 'rgba(60,10,10,.45)', 0, 4); g.raw(S, '#a9332d') });
  g.clip(S, function () {
    g.rect(x0 - 20, y0 - 30, x1 - x0 + 60, 280, 0, g.lin(0, y0, 0, y1, ['#8f2622', '#c24a40', '#d2645a', '#b83f37', '#86211e']));
    for (i = 0; i < 26; i++) { var y = y0 + 2 + i * 8.2; g.line([[x0, mix(y, CY, .1)], [x0 + 160, y], [x1, y + (y - CY) * .06]], i % 2 ? 'rgba(255,175,155,.4)' : 'rgba(80,8,8,.32)', 2) }
    if (!o.notendon) g.rect(x0 - 20, y0 - 30, 110, 280, 0, g.lin(x0, 0, x0 + 88, 0, ['rgba(246,238,224,1)', 'rgba(240,222,205,.85)', 'rgba(225,150,135,0)']));
    g.vess(V(131, x0 + 330, CY - 46, 176, 230, 3, 2), 'rgba(130,10,16,.6)'); g.vess(V(137, x0 + 330, CY + 52, 184, 230, 3, 2), 'rgba(130,10,16,.6)');
  }, false);
}
function base(g, E, k) { /* k: conjunctiva open 0..1 */
  g.field(500, 340, 210, { kx: 2.55, ky: 1.95, inside: function () { g.globe({ x: CX, y: CY, r: R, R: 760, pr: 48 }); } });
}
function pocket(k) { var X = mix(LIM + 6, 860, k), h = mix(20, 190, k); return arc(CX, CY, R + 7, R + 7, -46 * Math.min(1, k * 3), 46 * Math.min(1, k * 3), 12).concat([[mix(LIM, 470, k), CY + h * .86], [mix(LIM, 640, k), CY + h], [X, CY + h * .8], [X + 24 * k, CY], [X, CY - h * .8], [mix(LIM, 640, k), CY - h], [mix(LIM, 470, k), CY - h * .86]]) }
function open(g, k, fn) { if (k <= 0) return; var S = pocket(k); g.sv(function () { g.shadow(9, 'rgba(90,20,15,.5)', 0, 0); g.raw(S, '#fbf5ec') }); g.clip(S, function () { g.rect(300, 100, 700, 480, 0, g.lin(400, 0, 860, 0, ['#ece6dd', '#fdf8ef', '#f0e2d4'])); g.vess(V(141, 440, 230, 30, 160, 2, 2), 'rgba(200,70,60,.4)'); fn() }, false); var e = S.slice(12).concat([S[0]]); g.seg(e, 'rgba(150,50,45,.45)', 11); g.seg(e, '#eebdb2', 7); g.seg(e, 'rgba(255,245,240,.9)', 2) }
function closeS(g, E, k) {[[-46, 0], [46, 1], [-24, 2], [24, 3]].forEach(function (q, i) { var a = q[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); g.stitch([CX + c * R * .99, CY + s * R * .99], [CX + c * R * 1.17, CY + s * R * 1.17], E(k, .4 + i * .13, .53 + i * .13), VIC, 2.6) }) }
function lock(g, x, t) { /* locking sutures near both edges */
  if (t <= 0) return; g.seg([[x, CY], [mix(x, x + 2, t), mix(CY, CY - 84, clamp(t * 2, 0, 1))]], VIC, 3); g.seg([[x, CY], [x, mix(CY, CY + 84, clamp(t * 2 - 1, 0, 1))]], VIC, 3);
  if (t > .45) { g.ell(x + 2, CY - 84, 8, 8, null, VIC, 3); } if (t >= 1) g.ell(x + 2, CY + 84, 8, 8, null, VIC, 3);
}
function tails(g, x, t, X) { if (t <= 0) return;[[-1, 0], [1, 1]].forEach(function (k) { g.line(part([[x, CY + k[0] * 88], [x - 50, CY + k[0] * 130], [X || x - 140, CY + k[0] * 200]], 0, t), VIC, 2.6) }) }
/* ---------- recession ---------- */
var I0 = 536, I1 = 661; /* 5.5 mm and 10.5 mm from the limbus at 25 px per mm */
function rec(g, E) {
  g.cam(500, 340, 1); base(g, E);
  var k = E(1, .15, .85) - E(9, .1, .4), hk = E(2, .1, .6), loc = E(4, .15, .9), dis = E(5, .15, .7), mark = E(6, .5, .8), bite = E(7, .15, .85), tie = E(8, .1, .6), front = E.s < 5 ? I0 : E.s === 5 ? mix(I0, 700, E(5, .72, .95)) : E.s < 8 ? 700 : mix(700, I1, tie);
  open(g, k, function () {
    if (dis > 0) g.line([[I0 + 4, CY - 100], [I0 - 2, CY - 50], [I0, CY], [I0 - 2, CY + 50], [I0 + 4, CY + 100]], 'rgba(190,150,120,.9)', 9);
    muscle(g, front, 1000, { sq: E.s === 5 || E.s === 6 || E.s === 7 ? .35 : 0 });
    if (E.s < 4) g.al(1 - E(3, .2, .8), function () { g.shape([[I0 - 20, 200], [700, 190], [860, 220], [860, 460], [700, 490], [I0 - 20, 480]], 'rgba(250,240,232,.55)'); g.vess(V(151, 560, 260, 20, 260, 2, 3), 'rgba(200,80,70,.4)') });
    if (hk > 0 && E.s < 5) g.line([[I0 + 26, CY - 116], [I0 + 26, CY - 100]], 'rgba(60,70,80,.5)', 7);
    lock(g, front + 24, loc); if (loc >= 1 || E.s > 4) { if (E.s < 7) tails(g, front + 26, E.s === 4 ? E(4, .85, 1) : 1, front - 90) }
    if (dis > 0 && dis < 1) g.line([[I0 + 10, CY - 104], [I0 + 10, mix(CY - 104, CY + 104, dis)]], '#6b1512', 5);
    if (mark > 0 && E.s < 9) [-84, 84].forEach(function (d) { g.al(mark, function () { g.line([[I1 - 8, CY + d], [I1 + 8, CY + d]], '#2f55b8', 5) }) });
    if (E.s === 7) { [[-1, 0], [1, .5]].forEach(function (q) { var t = clamp(bite * 2 - q[1] * 2, 0, 1), y0 = CY + q[0] * 84; if (t > 0) { g.line([[I1, y0], [mix(I1, I1 - 14, t), mix(y0, CY + q[0] * 26, t)]], 'rgba(90,60,150,.45)', 7); g.line([[front + 26, y0], [I1, y0]], VIC, 2.6); if (t >= 1) g.line([[I1 - 14, CY + q[0] * 26], [I1 - 80, CY + q[0] * 8 - 20], [I1 - 170, CY - 60 + q[0] * 26]], VIC, 2.6) } }) }
    if (E.s >= 8) { g.line([[I1, CY - 84], [I1 - 12, CY - 26]], 'rgba(90,60,150,.4)', 6); g.line([[I1, CY + 84], [I1 - 12, CY + 26]], 'rgba(90,60,150,.4)', 6); g.stitch([I1 - 12, CY - 26], [I1 - 12, CY + 26], .7 + .3 * E(8, .6, .85), VIC, 4) }
    if (E.s === 8 && E.p > .6) g.al(E(8, .62, .8), function () { g.line([[I0, 520], [I1, 520]], '#1D4E89', 3); g.line([[I0, 508], [I0, 532]], '#1D4E89', 3); g.line([[I1, 508], [I1, 532]], '#1D4E89', 3) });
  });
  if (E.s === 9) closeS(g, E, 9);
  if (E.s === 0) { var pu = Math.sin(E.p * 6.3) * 14; g.use(E, 0, .25, .85, 'forceps', function () { return [LIM - 8 + pu, 300, -40, .05] }); }
  g.use(E, 1, .12, .7, 'scissors', function (t) { var a = (-46 + 92 * t) * Math.PI / 180; return [CX + Math.cos(a) * 160, CY + Math.sin(a) * 160, -20, Math.abs(Math.sin(t * 15))] });
  g.use(E, 1, .2, .95, 'forceps', function (t) { return [mix(430, 850, t), CY - 40, -38, .05] });
  if (E.s >= 2 && E.s < 5) g.use(E, E.s, .1, E.s === 4 ? 1.2 : 1.2, 'hook', function () { return [I0 + 24, mix(560, 448, hk), 90] }, { s: 1.25, slide: E.s === 2 ? .07 : .0001 });
  g.use(E, 3, .2, .85, 'sponge', function (t) { return [600 + 160 * Math.abs(Math.sin(t * 7)), mix(270, 420, t), -35] });
  g.use(E, 4, .16, .88, 'needleholder', function (t) { return [front + 24, t < .5 ? mix(CY, CY - 84, t * 2) : mix(CY, CY + 84, t * 2 - 1), -25, t * 4 % 1] });
  g.use(E, 5, .15, .7, 'scissors', function (t) { return [I0 + 6, mix(CY - 116, CY + 100, t), -68, Math.abs(Math.sin(t * 14))] });
  g.use(E, 6, .15, .88, 'caliper', function () { return [(I0 + I1) / 2, CY + 84, 90, I1 - I0] }, { s: 1 });
  g.use(E, 7, .15, .85, 'needleholder', function (t) { var u = t * 2 % 1, q = t < .5 ? -1 : 1; return [I1 - 14 * u, CY + q * mix(84, 26, u), q < 0 ? -25 : 25, u] });
  g.use(E, 8, .12, .62, 'forceps', function (t) { return [mix(590, 636, t), CY - 40, 200, 0] }); g.use(E, 8, .12, .62, 'forceps', function (t) { return [mix(590, 636, t), CY + 30, 150, 0] });
  g.use(E, 9, .1, .38, 'forceps', function (t) { return [mix(850, 420, t), CY - 40, -38, .05] });
  g.use(E, 9, .4, .92, 'needleholder', function (t) { var a = [-46, 46, -24, 24][Math.min(3, Math.floor(t * 4))] * Math.PI / 180; return [CX + Math.cos(a) * 165, CY + Math.sin(a) * 165, -35, t * 4 % 1] });
}
/* ---------- section from above: front of the eye at the bottom, nose on the right (right eye) ---------- */
function axial(g, o) { /* turn: degrees towards the nose; mr, lr: extra set-back in degrees; short: thicker taut muscle */
  g.rect(0, 0, 620, 460, 0, '#eef3f6'); var m = o.flip ? -1 : 1, X = 290, Y = 268, r = 118;
  g.shape([[60, 330], [170, 60], [250, -40], [380, -40], [440, 60], [470, 330], [430, 380], [100, 380]], g.lin(0, 0, 0, 380, ['#f3d392', '#f7e1b2']));
  if (!o.flip) g.shape([[470, 330], [446, 60], [396, -40], [700, -40], [700, 460], [520, 460]], g.lin(440, 0, 620, 0, ['#e6d4aa', '#d9b9a0'])); else g.shape([[60, 330], [166, 60], [240, -40], [-80, -40], [-80, 460], [20, 460]], g.lin(0, 0, 170, 0, ['#d9b9a0', '#e6d4aa']));
  g.note('Nose', o.flip ? 52 : 560, 60, '#8a6a4a');
  var ap = [315, -30], tn = (o.turn || 0) * m; /* + = cornea towards the nose, nose on the right when m = 1 */
  function on(a, rr) { a = (a + 0) * Math.PI / 180; return [X + Math.sin(a) * rr, Y + Math.cos(a) * rr] }
  g.line([ap, [305, 60], on(180 + tn * .5, r - 6)], '#e3c78b', 24); g.line([ap, [305, 60], on(180 + tn * .5, r - 6)], '#f3e2b4', 14);
  [1, -1].forEach(function (s) { var med = s * m > 0, a = med ? 56 + (o.mr || 0) : 62 + (o.lr || 0), A = tn + s * a, w = med ? (o.mr ? 13 : 17) : (o.lrs ? 21 : 15); /* angle from cornea axis */
    var p = [ap, [X + s * (r * .72 + 14), 70], [X + s * (r + 11), Y - 78]], q; for (q = 104; q > Math.abs(a) + (s * tn) + 2; q -= 6) p.push(on(s * Math.min(104, q), r + 9)); p.push(on(A, r + 5));
    var hot = (med && o.hot === 'mr') || (!med && o.hot === 'lr'); g.line(p, '#7c1f1b', w + 4); g.line(p, hot ? '#e0584c' : '#b9443b', w); g.line(p.slice(-2), '#f3e8d8', w * .8); });
  g.sv(function (c) { c.translate(X, Y); c.rotate(-tn * Math.PI / 180); g.shadow(8, 'rgba(60,40,30,.35)', 0, 2); g.ell(0, 0, r, r, g.rad(-20, 20, 10, r, ['#ffffff', '#f4ece4', '#dccbbd']), '#b9a48f', 1.6); g.c.shadowColor = 'transparent'; g.shape([[-58, r * .86], [-32, r + 14], [0, r + 20], [32, r + 14], [58, r * .86], [0, r * .84]], g.lin(0, r * .8, 0, r + 20, ['#a9d3e8', '#e2f2f9']), '#6d9fb8', 1.6); g.line([[-54, r * .83], [-18, r * .82]], '#6d3f1c', 7); g.line([[54, r * .83], [18, r * .82]], '#6d3f1c', 7); g.ell(0, r * .68, 40, 15, '#e9efe2', '#93a08f', 1.2) });
  g.line([on(tn, r + 26), on(tn, r + 74)], '#1D4E89', 3.4, [9, 7]); g.al(.5, function () { g.line([on(0, r + 26), on(0, r + 74)], '#555', 2, [3, 5]) });
}
SP.op('recession', {
  name: 'Medial rectus recession', mainTitle: 'Right eye, nose on the right; the eye is held outwards', sideTitle: 'The right eye from above, with the cornea at the bottom. Blue line: where the eye points', main: rec,
  side: function (g, E) { var t = E(8, .1, .6); axial(g, { turn: E.s === 9 ? 0 : mix(20, 0, t), mr: 24 * t, hot: 'mr' }) },
  steps: [
    { t: 'Plan and test', d: 9, say: 'For a right eye that turns in. The amount comes from a table, using the largest repeatable deviation. Under anaesthesia, hold the eye at the limbus and move it: is it free or tight?', pearl: 'Write the eye, the muscle and the millimetres on the board, and read them aloud before you cut.', trap: 'Operating on the wrong muscle or the wrong eye. It happens in squint surgery.', tools: 'Toothed forceps at the limbus', ml: [['Hold at the limbus', 395, 300, 190, 150, .3]], sl: [['Medial rectus', 418, 150, 500, 240], ['Eye turns in', 336, 420, 130, 410]] },
    { t: 'Open the conjunctiva', d: 9, say: 'Limbal approach: cut along the limbus on the nasal side, with a short relaxing cut at each end. Dissect back through Tenon’s layer to bare sclera.', pearl: 'A fornix cut hides the scar and heals faster. The limbal cut shows you more: learn with it.', tools: 'Westcott scissors, fine forceps', ml: [['Bare sclera', 470, 250, 300, 110, .7], ['Muscle under Tenon’s layer', 660, 340, 780, 590, .75]] },
    { t: 'Hook the muscle', d: 8, say: 'Pass a small hook under the insertion with its tip on the sclera, then change to a large hook.', pearl: 'Sweep from a clear quadrant beside the muscle. Pass again if the hook does not come out clean at the far edge.', trap: 'Splitting the muscle. Leaving some fibres behind gives an undercorrection.', tools: 'Stevens hook, then Jameson or Green hook', ml: [['Whole width on the hook', 562, 236, 300, 110, .65]] },
    { t: 'Clear the muscle', d: 7, say: 'Strip Tenon’s layer and the check ligaments off the front and edges, just enough to see both borders.', pearl: 'You need to see clean borders for 5 to 7 mm, no more.', tools: 'Cotton bud or sponge, blunt scissors', ml: [['Upper border', 640, 238, 780, 110, .7], ['Lower border', 640, 442, 780, 580, .7]] },
    { t: 'Secure it with sutures', d: 11, say: 'Weave a double-armed 6-0 absorbable suture through the muscle, about 1 mm behind the insertion. Lock it at both edges.', pearl: 'Take full-thickness locking bites at the edges. They hold the muscle if the middle frays.', trap: 'Cutting before both edges are locked. A lost medial rectus slips back into the orbit.', tools: '6-0 polyglactin, double-armed, spatulated needles', ml: [['Locking bite', 562, 256, 300, 110, .5], ['Locking bite', 562, 424, 300, 590, .85]] },
    { t: 'Detach the muscle', d: 9, say: 'Cut the tendon flush with the sclera, in small snips, with the sutures held out of the way.', pearl: 'Leave a low, clean stump. It is your landmark for measuring.', trap: 'Lifting the hook hard while you cut. It tents the sclera into the scissors.', tools: 'Westcott scissors', ml: [['Original insertion', 536, 340, 280, 590, .7], ['Muscle held by sutures', 715, 300, 800, 110, .8]] },
    { t: 'Measure', d: 8, say: 'Set the caliper to the planned amount and mark two points behind the original insertion, in line with its two ends.', pearl: 'Measure from the reference your table uses: insertion or limbus. They are not the same.', tools: 'Castroviejo caliper, marker', ml: [['Planned distance', 600, 424, 330, 590, .4], ['New position', 661, 256, 820, 130, .75]] },
    { t: 'Scleral bites', d: 10, say: 'Pass each needle through the outer half of the sclera at the marks, towards the centre. The two tips come out close together.', pearl: 'You should see the needle through the sclera all the way. If it disappears, it is too deep.', trap: 'Perforating the eye. Sclera is thinnest, about 0.3 mm, just behind the insertions.', tools: 'Needle holder, spatulated needles', ml: [['Shallow bite, needle visible', 654, 286, 330, 110, .3]] },
    { t: 'Tie', d: 8, say: 'Pull the muscle up to its new line without a gap or sag in the middle, and tie. It is now weaker because its insertion is further back.', pearl: 'Measure once more after the knot.', tools: 'Tying forceps', ml: [['Muscle set back', 599, 520, 330, 600, .75], ['New insertion', 661, 270, 820, 120, .75]], sl: [['Insertion moved back', 405, 220, 510, 300, .6]] },
    { t: 'Close', d: 9, say: 'Bring the conjunctiva back to the limbus and suture the corners. The eye now looks straight.', pearl: 'Leave no Tenon’s layer showing in the wound. It heals as a pink lump.', tools: '8-0 absorbable suture', ml: [['Conjunctiva at the limbus', 398, 280, 640, 160, .75]], sl: [['Eye straight', 290, 420, 130, 400, .1]] }
  ],
  compare: cmpEyes('The right eye turns in.', 'With the medial rectus set back, the eyes are straight.', 1)
});
function cmpEyes(b, a, which) {
  function f(turn) { return function (g, T) { g.skin(0, 0, 500, 400); g.rect(180, 0, 140, 400, 0, g.lin(180, 0, 320, 0, ['rgba(110,52,30,0)', 'rgba(110,52,30,.25)', 'rgba(255,226,198,.5)', 'rgba(110,52,30,.25)', 'rgba(110,52,30,0)'])); var r = SP.rng(3), i; [-1, 1].forEach(function (s) { for (i = 0; i < 90; i++) { var t = i / 90, x = 250 + s * mix(45, 215, t), y = 112 - 22 * Math.sin(t * 2.6) + r() * 15 + (1 - t) * 6; g.line([[x, y], [x + s * (6 + r() * 6), y - 3 - r() * 4]], 'rgba(30,16,10,.75)', 1.3) } }); g.eyeFront({ x: 130, y: 200, w: 180, med: 1, gx: which === 1 ? turn : 0, gy: 0 }); g.eyeFront({ x: 370, y: 200, w: 180, med: -1, gx: which === 1 ? 0 : -turn }); g.ell(222, 372, 13, 7, '#4a211a'); g.ell(278, 372, 13, 7, '#4a211a') } }
  return { before: b, after: a, drawBefore: f(27), drawAfter: f(0) };
}
/* ---------- resection ---------- */
var L0 = 572, SEG = 150; /* insertion 6.9 mm; 6 mm removed */
function res(g, E) {
  g.cam(500, 340, 1); base(g, E);
  var k = E(1, .15, .85) - E(8, .1, .4), hk = E(2, .1, .5), ms = E(3, .15, .5), loc = E(4, .12, .85), cutB = E(5, .1, .4), cutA = E(5, .5, .78), gone = E(5, .8, .95), bite = E(6, .15, .85), pull = E(7, .1, .6), X = L0 + SEG;
  open(g, k, function () {
    if (cutA > 0) g.line([[L0 + 4, CY - 100], [L0 - 2, CY - 50], [L0, CY], [L0 - 2, CY + 50], [L0 + 4, CY + 100]], 'rgba(190,150,120,.9)', 10);
    if (E.s < 5 || E.s === 5 && cutB < .02) muscle(g, L0, 1000); else {
      var fr = mix(X - 14, L0, pull); if (E.s === 5) fr = X - 14 + 16 * E(5, .4, .6);  else if (E.s === 6) fr = X + 2; else fr = mix(X + 2, L0, pull); muscle(g, fr, 1000, { notendon: 1, fray: 3, sq: E.s > 6 ? 0 : .2 });
      if (E.s === 5 && gone < 1) g.al(1 - gone, function () { g.sv(function (c) { c.translate(-30 * gone, -90 * gone); c.beginPath(); c.rect(L0 - 40, 100, SEG + 20, 480); c.clip(); muscle(g, L0, 1000) }); }); lock(g, fr + 18, 1); if (E.s < 7) tails(g, fr + 20, 1, fr - 60);
    }
    if (hk > 0 && E.s < 5) g.line([[L0 + 26, CY - 116], [L0 + 26, CY - 100]], 'rgba(60,70,80,.5)', 7);
    if (ms > 0 && E.s < 5) g.al(E(3, .5, .7), function () { g.line([[X, CY - 100], [X, CY + 100]], '#2f55b8', 3, [8, 6]) });
    if (E.s === 4 || E.s === 5 && cutB < .02) { lock(g, X + 4, loc); if (loc >= 1) tails(g, X + 6, E(4, .85, 1), X - 90) }
    if (E.s === 5 && cutB > 0 && cutB < 1) g.line([[X - 12, CY - 104], [X - 12, mix(CY - 104, CY + 104, cutB)]], '#6b1512', 6);
    if (E.s === 6) [[-1, 0], [1, .5]].forEach(function (q) { var t = clamp(bite * 2 - q[1] * 2, 0, 1), y0 = CY + q[0] * 84; if (t > 0) { g.line([[L0, y0], [mix(L0, L0 - 14, t), mix(y0, CY + q[0] * 26, t)]], 'rgba(90,60,150,.45)', 7); g.line([[X + 20, y0], [L0, y0]], VIC, 2.6) } });
    if (E.s === 7 && pull < 1) [-84, 84].forEach(function (d) { g.line([[mix(X + 20, L0 + 18, pull), CY + d], [L0, CY + d]], VIC, 2.6) });
    if (E.s >= 7) { g.line([[L0, CY - 84], [L0 - 12, CY - 26]], 'rgba(90,60,150,.4)', 6); g.line([[L0, CY + 84], [L0 - 12, CY + 26]], 'rgba(90,60,150,.4)', 6); g.stitch([L0 - 12, CY - 26], [L0 - 12, CY + 26], .7 + .3 * E(7, .6, .85), VIC, 4) }
  });
  if (E.s === 8) closeS(g, E, 8);
  if (E.s === 0) { var pu = Math.sin(E.p * 6.3) * 14; g.use(E, 0, .25, .85, 'forceps', function () { return [LIM - 8 + pu, 300, -40, .05] }) }
  g.use(E, 1, .12, .7, 'scissors', function (t) { var a = (-46 + 92 * t) * Math.PI / 180; return [CX + Math.cos(a) * 160, CY + Math.sin(a) * 160, -20, Math.abs(Math.sin(t * 15))] });
  g.use(E, 1, .2, .95, 'forceps', function (t) { return [mix(430, 850, t), CY - 40, -38, .05] });
  if (E.s >= 2 && E.s < 5) g.use(E, E.s, .1, 1.2, 'hook', function () { return [L0 + 24, mix(560, 448, hk), 90] }, { s: 1.25, slide: E.s === 2 ? .07 : .0001 });
  g.use(E, 2, .55, .95, 'sponge', function (t) { return [660 + 150 * Math.abs(Math.sin(t * 7)), mix(270, 420, t), -35] });
  g.use(E, 3, .15, .85, 'caliper', function () { return [(L0 + X) / 2, CY - 84, -90, SEG] });
  g.use(E, 4, .14, .84, 'needleholder', function (t) { return [X + 4, t < .5 ? mix(CY, CY - 84, t * 2) : mix(CY, CY + 84, t * 2 - 1), -25, t * 4 % 1] });
  g.use(E, 5, .1, .4, 'scissors', function (t) { return [X - 12, mix(CY - 116, CY + 100, t), -68, Math.abs(Math.sin(t * 14))] });
  g.use(E, 5, .5, .78, 'scissors', function (t) { return [L0 + 6, mix(CY - 116, CY + 100, t), -68, Math.abs(Math.sin(t * 14))] });
  g.use(E, 6, .15, .85, 'needleholder', function (t) { var u = t * 2 % 1, q = t < .5 ? -1 : 1; return [L0 - 14 * u, CY + q * mix(84, 26, u), q < 0 ? -25 : 25, u] });
  g.use(E, 7, .1, .62, 'forceps', function (t) { return [mix(500, 546, t), CY - 40, 200, 0] }); g.use(E, 7, .1, .62, 'forceps', function (t) { return [mix(500, 546, t), CY + 30, 150, 0] });
  g.use(E, 8, .1, .38, 'forceps', function (t) { return [mix(850, 420, t), CY - 40, -38, .05] });
  g.use(E, 8, .4, .92, 'needleholder', function (t) { var a = [-46, 46, -24, 24][Math.min(3, Math.floor(t * 4))] * Math.PI / 180; return [CX + Math.cos(a) * 165, CY + Math.sin(a) * 165, -35, t * 4 % 1] });
}
SP.op('resection', {
  name: 'Lateral rectus resection', mainTitle: 'Left eye, outer side on the right; the eye is held inwards', sideTitle: 'The left eye from above, with the cornea at the bottom. Blue line: where the eye points', main: res,
  side: function (g, E) { var t = E(7, .1, .6); axial(g, { flip: 1, turn: mix(20, 0, t), lrs: t > .5, hot: 'lr' }) },
  steps: [
    { t: 'Plan and test', d: 9, say: 'A resection shortens and strengthens a muscle. Here the left lateral rectus is shortened to pull an inturned eye outwards, often together with a medial rectus recession in the same eye.', pearl: 'Move the eye with forceps first. A tight medial rectus must be recessed; resecting the other side alone will not work.', tools: 'Toothed forceps at the limbus', ml: [['Hold at the limbus', 395, 300, 190, 150, .3]], sl: [['Lateral rectus', 420, 170, 510, 250], ['Eye turns in', 246, 420, 130, 410]] },
    { t: 'Open the conjunctiva', d: 8, say: 'Cut along the limbus on the outer side with a relaxing cut at each end, and dissect back to sclera.', pearl: 'The lateral rectus inserts about 7 mm from the limbus, a little further back than the medial.', tools: 'Westcott scissors, fine forceps', ml: [['Bare sclera', 480, 250, 300, 110, .7]] },
    { t: 'Hook and clear', d: 9, say: 'Hook the whole insertion. Clear the muscle further back than for a recession, because you need more of it exposed.', pearl: 'Look under the lateral rectus for the inferior oblique, and free it from the hook if it has been picked up.', trap: 'Catching the inferior oblique in your sutures.', tools: 'Muscle hooks, cotton bud', ml: [['Whole width on the hook', 598, 236, 330, 110, .4], ['Cleared muscle', 760, 340, 820, 590, .7]] },
    { t: 'Measure back', d: 8, say: 'Set the caliper to the planned amount and mark the muscle that far behind the insertion.', pearl: 'Measure with the muscle flat and not stretched. Stretching it makes you remove too little.', tools: 'Caliper, second hook', ml: [['Piece to be removed', 647, 380, 470, 600, .55], ['Mark', 722, 420, 830, 590, .75]] },
    { t: 'Suture at the mark', d: 10, say: 'Pass a double-armed suture through the muscle at the mark, and lock it at both edges.', tools: '6-0 polyglactin, double-armed', pearl: 'Some surgeons put a muscle clamp just in front of the suture for security.', ml: [['Locking bites behind the piece', 726, 256, 420, 110, .5]] },
    { t: 'Remove the front piece', d: 10, say: 'Cut across the muscle just in front of the sutures, then cut the tendon off the sclera. The front piece comes away.', pearl: 'Check for bleeding from the cut end before you let it move.', trap: 'Cutting the suture along with the muscle.', tools: 'Westcott scissors, cautery', ml: [['Cut in front of the sutures', 710, 260, 830, 110, .15, .5], ['Original insertion', 572, 340, 320, 590, .85]] },
    { t: 'Scleral bites at the insertion', d: 9, say: 'Pass the needles through the outer half of the sclera at the original insertion, one at each end.', tools: 'Needle holder', pearl: 'Use the firm stump: a bite through it holds better than bare sclera.', trap: 'A deep bite. Watch the needle through the sclera all the way.', ml: [['At the old insertion', 566, 290, 330, 110, .4]] },
    { t: 'Pull up and tie', d: 9, say: 'Draw the shortened muscle forwards to the insertion and tie. The muscle is now tighter and pulls the eye outwards.', pearl: 'Have the assistant turn the eye towards the muscle while you tie. It takes the strain off the suture.', tools: 'Tying forceps', ml: [['Shortened muscle at the insertion', 566, 270, 760, 110, .7]], sl: [['Shorter and tighter', 420, 170, 500, 60, .6]] },
    { t: 'Close', d: 9, say: 'Close the conjunctiva at the limbus. The eye is straight.', pearl: 'Expect more redness and swelling than after a recession; tell the family beforehand.', tools: '8-0 absorbable suture', ml: [['Conjunctiva at the limbus', 398, 280, 640, 160, .75]], sl: [['Eye straight', 290, 420, 130, 400, .1]] }
  ],
  compare: cmpEyes('The left eye turns in.', 'With the lateral rectus shortened, the eyes are straight.', 2)
});
})();
