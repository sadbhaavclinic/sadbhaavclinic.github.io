/* Animated operations: trabeculectomy and Ahmed glaucoma valve. Needs core.js. */
(function () {
'use strict';
var mix = SP.mix, along = SP.along, part = SP.part, morph = SP.morph, clamp = SP.clamp, V = SP.vessels, arc = SP.arc;
var AQ = 'rgba(70,165,235,.95)', NYL = '#20242c', VIC = '#7b46b8';
/* conjunctiva pulled back: edge follows the limbus when closed */
function conjFlap(g, cx, cy, r, a0, a1, open, depth, body) {
  if (open <= 0) return;
  var L = arc(cx, cy, r * 1.05, r * 1.05, a0, a1, 16), M = L.map(function (p, i) { var t = i / 16, a = mix(a0, a1, t) * Math.PI / 180, d = Math.pow(Math.sin(t * Math.PI), .55) * depth * open; return [p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d] });
  var S = L.concat(M.slice().reverse());
  g.sv(function () { g.shadow(8, 'rgba(90,20,15,.45)', 0, 2); g.raw(S, g.rad(cx, cy, r, r + depth, ['#e6e1da', '#fdf9f1', '#f3e7da'])) });
  g.clip(S, function () { g.vess(V(71, cx - 120, cy + r * 1.75, -70, 190, 2, 3), 'rgba(200,60,55,.4)'); g.vess(V(73, cx + 130, cy + r * 1.75, -110, 190, 2, 3), 'rgba(200,60,55,.4)'); if (body) body() }, false);
  g.line(M, 'rgba(150,50,45,.4)', 11); g.line(M, '#eebdb2', 7); g.line(M.map(function (p) { return [p[0], p[1] - 2] }), 'rgba(255,245,240,.9)', 2);
}
/* ---------- trabeculectomy ---------- */
var CX = 500, CY = 90, R = 250;
function trab(g, E) {
  var z = 1 + .55 * E(3, 0, .15) - .55 * E(9, 0, .2); g.cam(500 - 90 * (E(4, 0, .18) - E(5, 0, .15)), mix(340, 415, (z - 1) / .55) - 120 * (E(4, 0, .18) - E(5, 0, .15) + (E(8, 0, .12) - E(9, 0, .2)) * .75), z);
  g.field(CX, CY, R, { kx: 2.05, ky: 2.35, inside: function () {
    g.globe({ x: CX, y: CY, r: R, R: 620, pr: 62 });
  } });
  var irid = E(6, .45, .6), pull = E(6, .15, .45) * (1 - irid);
  /* iridectomy seen through the cornea */
  if (irid > 0) g.shape([[476, 300], [500, 292], [524, 300], [518, 322], [482, 322]], 'rgba(8,5,6,' + irid + ')', 'rgba(40,20,10,.7)', 1.5);
  /* traction suture in the cornea */
  var ts = E(0, .5, .85); g.al(ts * (1 - E(9, .75, .95)), function () { g.line([[470, 262], [500, 254], [530, 262]], 'rgba(20,30,40,.45)', 2.6); g.line([[470, 262], [440, 420], [400, 700]].map(function (p, i) { return i ? [p[0] - i * 40, p[1] - 160] : p }).slice(0, 1).concat([[300, 60], [180, -60]]), '#111', 2); g.line([[530, 262], [700, 60], [820, -60]], '#111', 2) });
  /* paracentesis */
  var pc = E(4, .3, .6); if (pc > 0) g.line([[322, 214], [340, 202]].map(function (p) { return p }), 'rgba(40,70,90,' + .75 * pc + ')', 3);
  var open = E(1, .15, .8) - E(9, .12, .5), a0 = mix(90, 52, E(1, .1, .6)), a1 = mix(90, 128, E(1, .1, .6)); if (E.s === 9) { a0 = 52; a1 = 128 }
  conjFlap(g, CX, CY, R, a0, a1, open, 215, function () { sclera(g, E) });
  if (E.s < 8) flap(g, E, 1);
  /* conjunctival closure */
  var cl = E(9, .45, .95); if (cl > 0) { [[57, 0], [123, 1], [80, 2], [100, 3]].forEach(function (q, i) { var a = q[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); g.stitch([CX + c * R * 1.0, CY + s * R * 1.0], [CX + c * R * 1.12, CY + s * R * 1.12], E(9, .45 + i * .12, .58 + i * .12), VIC, 2.6) }) }
  /* bleb */
  var bl = E(10, .1, .6); if (bl > 0) g.al(bl, function () { g.sv(function (c) { c.translate(500, 420); c.scale(1.55, 1); g.ell(0, 0, 100, 74, g.rad(-20, -24, 5, 110, ['rgba(255,255,255,.92)', 'rgba(240,238,236,.6)', 'rgba(214,190,180,.12)'])) }); g.line(arc(500, 420, 150, 72, 200, 335), 'rgba(255,255,255,.55)', 5); g.vess(V(83, 380, 520, -60, 130, 1.6, 2), 'rgba(200,70,60,.3)') });
  tools(g, E);
}
var FL = [[425, 335], [420, 455], [580, 455], [575, 335]];
function sclera(g, E) {
  var out = E(3, .3, .5), lift = E(3, .52, .92), down = E(7, .08, .3), up = lift * (1 - down), os = E(5, .2, .85), i;
  /* sponges */
  var mm = E(2, .12, .4) * (1 - E(2, .62, .74)); if (mm > 0)[[400, 505, -18], [470, 530, 4], [540, 530, -6], [608, 503, 16]].forEach(function (q, i) { var k = clamp(mm * 4 - i, 0, 1); g.al(k, function () { g.at(q[0], q[1], q[2], 1, function () { g.sv(function () { g.shadow(5, 'rgba(60,40,60,.4)'); g.rect(-26, -13, 52, 26, 5, '#efe6f6', '#c0a9d6', 1.5) }); for (var j = 0; j < 9; j++) g.ell(-18 + j * 4.6, (j * 7) % 14 - 7, 1.4, 1.4, 'rgba(130,95,170,.4)') }) }) });
  if (E.s === 2 && E.p > .76) g.al(1 - Math.abs(E.p - .88) / .13, function () { g.ell(500, 480, 170, 70, g.rad(500, 480, 10, 170, ['rgba(150,205,240,.5)', 'rgba(150,205,240,0)'])) });
  if (out > 0) {
    var bed = FL.map(function (p) { return p });
    if (lift > 0) { g.al(1, function () { g.poly(FL, true); g.paint(g.lin(0, 340, 0, 455, ['#cfdbe2', '#ece9e2', '#f3eee4']), 'rgba(150,130,110,.8)', 1.6) }); g.line([[428, 372], [500, 378], [572, 372]], 'rgba(110,140,160,.55)', 6) }
    /* sclerostomy */
    if (os > 0) { g.rect(500 - 26 * os, 349, 52 * os, 25, 5, '#1a1110', '#8b7a68', 1.5); var ir = E(6, .12, .45) * (1 - E(6, .5, .62)); if (os > .9) { if (ir > 0) g.shape([[482, 372], [494, 364 + 26 * ir], [506, 364 + 26 * ir], [518, 372], [510, 352], [490, 352]], '#7a4822', '#33190b', 1.2); else if (E.s === 5) g.ell(500, 362, 18, 9, '#5a3216') } }
    flap(g, E, 0);
  }
  if (E.s === 3 && E.p < .3) g.al(E(3, .1, .25), function () {[[450, 400], [540, 430], [505, 380]].forEach(function (p) { g.ell(p[0], p[1], 6, 4, 'rgba(120,95,75,.5)') }) });
}
function flap(g, E, above) {
  var out = E(3, .3, .5), lift = E(3, .52, .92), down = E(7, .08, .3), up = lift * (1 - down), i; if (out <= 0 || (up > 0) !== !!above) return;
  {
    var w = up, T = FL.map(function (p, i) { return i === 0 || i === 3 ? p : [mix(p[0], p[0] + (i === 1 ? 8 : -8), w), mix(p[1], 226, w)] });
    g.sv(function () { if (up > .05) g.shadow(12 * up, 'rgba(50,20,10,.55)', 0, 5); g.poly(T, true); if (up > 0) g.paint(up > .5 ? g.lin(0, 230, 0, 340, ['#fffdf6', '#e8e0d0']) : g.lin(0, 335, 0, 455, ['#fffdf8', '#f3ece0'])); else if (lift === 0) g.c.shadowColor = 'transparent'; else g.paint('#fcf7ee') });
    var perim = [[425, 335], [420, 455], [580, 455], [575, 335]], sg = [[425, 335], [420, 455]], P1 = out * 3; for (i = 0; i < 3; i++) { var q = clamp(P1 - i, 0, 1); if (q > 0) { var A = T[i], B = T[i + 1]; g.seg([A, [mix(A[0], B[0], q), mix(A[1], B[1], q)]], 'rgba(140,70,55,.85)', 2) } }
    if (down > .9) { [[[430, 440], [402, 470], .32], [[570, 440], [598, 470], .5]].forEach(function (q) { g.stitch(q[0], q[1], E(7, q[2], q[2] + .16), NYL, 2) }); [[[421, 395], [394, 398], .66], [[579, 395], [606, 398], .8]].forEach(function (q) { g.stitch(q[0], q[1], E(7, q[2], q[2] + .14), NYL, 2) }) }
    if ((E.s === 8 && E.p > .4) || E.s === 9 && E.p < .3) { g.drops([[500, 452], [470, 475], [430, 520]], 5, E.T + E.p * 6, .35, 5, AQ); g.drops([[500, 452], [530, 475], [572, 520]], 5, E.T + E.p * 6 + .3, .35, 5, AQ); g.drops([[425, 380], [395, 400], [360, 430]], 3, E.T + E.p * 6, .3, 4, AQ); g.drops([[575, 380], [605, 400], [640, 430]], 3, E.T + E.p * 6, .3, 4, AQ) }
  }
}
function tools(g, E) {
  g.use(E, 0, .3, .85, 'needleholder', [[0, 540, 262, -40, 0], [1, 462, 262, -40, 1]]);
  g.use(E, 1, .12, .6, 'scissors', function (t) { var a = (90 + 38 * Math.sin(t * 6.28) * (t < .75 ? 1 : 1)) * Math.PI / 180; return [500 + Math.cos(a) * 262, 90 + Math.sin(a) * 262, 62, Math.abs(Math.sin(t * 16))] });
  g.use(E, 1, .16, .9, 'forceps', function (t) { return [560, mix(362, 540, clamp(t * 1.2, 0, 1)), 78, .05] });
  g.use(E, 2, .1, .4, 'forceps', function (t) { var i = Math.min(3, Math.floor(t * 4)); return [[400, 470, 540, 608][i], [505, 530, 530, 503][i], 70, t * 4 % 1] });
  g.use(E, 2, .74, .97, 'cannula', [[0, 380, 470, 150, 0], [.5, 500, 450, 150, .5], [1, 600, 470, 150, 1]]);
  g.use(E, 3, .08, .26, 'cautery', [[0, 450, 400, 55, 1], [.5, 540, 430, 55, 1], [1, 505, 380, 55, 1]]);
  g.use(E, 3, .32, .5, 'blade', function (t) { var q = along([[425, 335], [420, 455], [580, 455], [575, 335]].reduce(function (a, p, i, A) { if (i) for (var k = 1; k <= 6; k++) a.push([mix(A[i - 1][0], p[0], k / 6), mix(A[i - 1][1], p[1], k / 6)]); else a.push(p); return a }, []), t); return [q[0], q[1], 60] }, { s: .8 });
  g.use(E, 3, .56, .92, 'crescent', function (t) { return [500 + 45 * Math.sin(t * 16), mix(448, 352, t), 84] });
  g.use(E, 4, .28, .62, 'sideport', [[0, 312, 220, 145], [.6, 362, 190, 145], [1, 330, 208, 145]]);
  g.use(E, 5, .2, .85, 'punch', function (t) { return [mix(480, 520, t), 366, 80, 1 - Math.abs(Math.sin(t * 12.6))] }, { s: .8 });
  g.use(E, 6, .12, .55, 'forceps', [[0, 500, 366, 112, .4], [.2, 500, 366, 112, 0], [1, 500, 388, 112, 0]], { s: .75 });
  g.use(E, 6, .34, .62, 'scissors', [[0, 512, 384, 40, 1], [.6, 504, 374, 40, 1], [1, 502, 372, 40, 0]], { s: .75 });
  g.use(E, 7, .1, .28, 'forceps', [[0, 500, 236, 80, 0], [1, 500, 452, 80, 0]], { s: .8 });
  g.use(E, 7, .34, .94, 'needleholder', function (t) { var i = Math.min(3, Math.floor(t * 4)); return [[416, 584, 407, 592][i], [455, 455, 396, 396][i], 45, t * 4 % 1] }, { s: .8 });
  g.use(E, 8, .15, .95, 'bentcannula', [[0, 345, 200, 145, 0], [.15, 372, 184, 145, 0], [1, 372, 184, 145, 1]]);
  g.use(E, 9, .12, .4, 'forceps', [[0, 500, 540, 80, 0], [1, 500, 356, 80, 0]]);
  g.use(E, 9, .45, .93, 'needleholder', function (t) { var i = Math.min(3, Math.floor(t * 4)), a = [57, 123, 80, 100][i] * Math.PI / 180; return [500 + Math.cos(a) * 265, 90 + Math.sin(a) * 265, 50, t * 4 % 1] });
}
/* side: section at the limbus */
var CONJ = [[186, -14], [206, -8], [226, 14], [250, 44], [274, 90], [296, 150], [314, 220]], BLEB = [[186, -14], [212, -34], [252, -24], [292, 22], [312, 86], [312, 150], [316, 220]];
function sec(g, o, T) {
  g.antSec({ pupil: 70 , irisPts: function (k) { var p = 70, m = k > 0 && o.irid; return m ? [[150, 15], [100, 6], [p + 10, 6], [p, 11], [p + 8, 17], [100, 19], [148, 27]] : [[192, 30], [150, 13], [100, 6], [p + 10, 6], [p, 11], [p + 8, 17], [100, 19], [150, 27], [190, 42]].map(function (q) { return [q[0] * k, q[1]] }) } });
  if (o.irid) g.shape([[176, 30], [186, 26], [192, 34], [186, 42]], '#6d3f1c');
  var i, bl = o.bleb || 0, c = morph(CONJ, BLEB, bl);
  if (o.flow || bl) g.al(bl * .9, function () { g.raw(SP.sample(c).concat([[300, 190], [276, 112], [240, 45], [205, 4]]), 'rgba(150,208,245,.75)') });
  if (o.ost) g.al(o.ost, function () { g.raw([[178, 18], [192, -4], [212, 13], [200, 34]], '#a9d5ef', '#7ba3b8', 1) });
  if (o.trabec !== 0 && !o.ost) g.shape([[186, 22], [196, 30], [192, 40], [184, 32]], o.high ? '#b3462f' : '#8fb5a0');
  /* scleral flap: outer half */
  if (o.flap) { var lf = o.lift || 0, F = [[204, 3], [240, 44], [268, 95], [258, 100], [230, 55], [200, 16]]; g.sv(function (k) { k.translate(202, 6); k.rotate(-lf * 1.5); k.translate(-202, -6); g.shape(F, '#fffaf0', '#8d7753', 1.6) }); if (lf > 0) g.line([[206, 20], [230, 56], [256, 100]], 'rgba(130,100,70,.7)', 2) }
  g.al(o.conjA == null ? 1 : o.conjA, function () { g.line(c, '#d98f86', 5); g.line(c, '#f8d5cc', 2.4) });
  if (o.sut) { g.stitch([262, 82], [284, 104], o.sut, NYL, 2.6) }
  var AH = [[-110, 48], [-60, 30], [0, 0], [70, -14], [130, -2], [172, 18]];
  g.drops(AH, 7, T, .16, 4.4, AQ); if (o.flow) { g.drops([[172, 18], [194, 14], [212, 24], [240, 58], [262, 98], [284, 112]], 6, T, .22, 4.2, AQ); g.drops([[284, 112], [304, 92], [296, 40], [262, 4]], 4, T, .14, 4, AQ) } else if (o.high) g.drops([[172, 18], [184, 24]], 2, T, .08, 4, AQ);
}
function side(g, E) { g.rect(0, 0, 620, 460, 0, '#eef3f6'); var z = 1.75; g.tf = [-70, 150, z]; g.c.translate(-70, 150); g.c.scale(z, z); sec(g, { conjA: 1 - .85 * (E(1, .2, .8) - E(9, .1, .5)), high: 1, irid: E(6, .45, .6) > .5, ost: E(5, .2, .85), flap: E(3, .4, .5) > 0, lift: E(3, .52, .92) * (1 - E(7, .08, .3)), sut: E(7, .34, .5), flow: E.s > 8 || (E.s === 8 && E.p > .4), bleb: .25 * E(8, .4, .9) * (E.s === 8 ? 1 : 1) + .75 * E(10, .1, .6) }, E.T + E.p * 5) }
SP.op('trabeculectomy', {
  name: 'Trabeculectomy', mainTitle: 'Surgeon’s view: the top of the eye is towards you', sideTitle: 'The same moment in cross-section, at the angle of the eye', main: trab, side: side,
  steps: [
    { t: 'Hold the eye', d: 8, say: 'Pass a traction suture through half the thickness of the clear cornea, just in front of the upper limbus. Turn the eye down to show the superior sclera.', pearl: 'A corneal suture leaves the superior conjunctiva and superior rectus untouched.', tools: '7-0 silk or polyglactin on a spatulated needle', ml: [['Traction suture', 500, 256, 760, 180, .5], ['Superior limbus', 420, 338, 190, 440, .1]], sl: [['Blocked outflow at the angle', 190, 30, 440, 90], ['High pressure', 20, -40, 140, 60]] },
    { t: 'Open the conjunctiva', d: 9, say: 'Cut the conjunctiva and Tenon’s layer along the limbus (fornix-based flap). Dissect well back on both sides to make a wide pocket.', pearl: 'A wide pocket and a wide treated area give a low, spread-out bleb, which is the safe kind.', trap: 'Gripping the conjunctiva with toothed forceps. Every hole is a future leak.', tools: 'Blunt Westcott scissors, non-toothed forceps', ml: [['Bare sclera', 450, 440, 190, 380, .6], ['Edge of the conjunctiva', 430, 545, 200, 590, .75]] },
    { t: 'Mitomycin C', d: 11, say: 'Lay sponges soaked in mitomycin C far back and over a wide area. Dose and time follow the scarring risk and your unit’s protocol. Remove every sponge and wash well.', pearl: 'Count the sponges in and count them out.', trap: 'Mitomycin on the cut conjunctival edge. The wound will not heal and will leak.', tools: 'Polyvinyl alcohol sponges, mitomycin C, balanced salt solution', ml: [['Sponges, well back', 470, 530, 180, 640, .3, .64], ['Keep the cut edge clear', 575, 552, 820, 640, .3, .64], ['Wash out well', 500, 470, 800, 380, .8]] },
    { t: 'Make the scleral flap', d: 13, say: 'Light cautery first. Outline a flap about 4 mm wide and 3 mm long, at half the scleral thickness. Lift it forwards with a crescent blade until you see the clear, blue-grey cornea.', pearl: 'You are at the right depth when the blade is just visible through the flap.', trap: 'A flap that is too thin or has a buttonhole. You cannot control flow with it.', tools: 'Wet-field cautery, No. 15 or diamond blade, crescent blade', ml: [['Half-thickness flap', 500, 280, 800, 250, .85], ['Scleral bed', 470, 425, 190, 460, .7], ['Blue-grey zone', 540, 374, 820, 420, .85]] },
    { t: 'Paracentesis', d: 7, say: 'Make a small side opening in clear cornea before you enter the eye under the flap.', pearl: 'You will need it to refill the chamber and to test the flow. Making it now, in a firm eye, is easy.', tools: 'Side-port blade', ml: [['Side opening', 332, 206, 220, 330, .5]] },
    { t: 'Sclerostomy', d: 9, say: 'Enter the chamber at the front of the bed, then remove a small block of tissue with a punch. The opening lies just in front of the scleral spur.', pearl: 'Keep the opening well covered by the flap on all sides. The flap, not the hole, controls the flow.', trap: 'Cutting too far back, over the ciliary body. It bleeds.', tools: 'Keratome or blade, Kelly Descemet punch', ml: [['Opening into the chamber', 500, 361, 800, 470, .5]], sl: [['Sclerostomy', 195, 14, 420, 70, .4]] },
    { t: 'Peripheral iridectomy', d: 9, say: 'Draw a small knuckle of peripheral iris into the opening and cut it, with the scissors parallel to the limbus.', pearl: 'It keeps the iris from being sucked into the opening and blocking it.', trap: 'Pulling on the iris root: it tears and bleeds.', tools: 'Fine toothed forceps, Vannas or DeWecker scissors', ml: [['Iris drawn into the opening', 500, 384, 800, 480, .2, .55], ['Cut through the opening', 500, 361, 800, 480, .65]], sl: [['Gap in the iris', 166, 22, 130, 90, .65]] },
    { t: 'Suture the flap', d: 11, say: 'Lay the flap back and close it with 10-0 nylon. Releasable or adjustable sutures let you loosen it in clinic.', pearl: 'If in doubt, tie tighter. A suture is easy to release later; a flat chamber is hard to live with.', tools: '10-0 nylon, needle holder, tying forceps', ml: [['10-0 nylon at the corners', 584, 456, 820, 560, .55]] },
    { t: 'Test the flow', d: 9, say: 'Fill the chamber through the side opening. Fluid should ooze slowly from the edges of the flap while the chamber stays deep.', pearl: 'Adjust now. Add a suture for a gush; loosen one if nothing comes.', tools: 'Balanced salt solution on a blunt cannula, dry sponge', ml: [['Slow ooze, deep chamber', 440, 505, 190, 590, .5]] },
    { t: 'Close the conjunctiva', d: 10, say: 'Bring the conjunctiva back to the limbus and fix it firmly at both corners and between them. Check for a leak with fluorescein.', pearl: 'Pull it slightly over the cornea so that it stays put as it shrinks.', trap: 'Leaving with a leak, however small.', tools: '10-0 nylon or 8-0 to 10-0 polyglactin on a round-bodied needle', ml: [['Watertight at the limbus', 500, 344, 800, 470, .75]] },
    { t: 'The bleb', d: 10, say: 'Aqueous leaves through the opening, passes under the flap and spreads beneath the conjunctiva, where it is absorbed. The pressure falls.', pearl: 'The operation is half the work. Early visits, suture release and steroid drops decide the result.', ml: [['Low, diffuse bleb', 450, 410, 190, 520, .3]], sl: [['Aqueous under the flap', 240, 58, 150, 150], ['Bleb', 292, 40, 500, 60]] }
  ],
  compare: { title: 'Aqueous outflow before and after trabeculectomy', before: 'The drain in the angle is blocked. Aqueous cannot leave and the pressure is high.', after: 'Aqueous leaves by the new guarded opening and lifts the conjunctiva into a bleb.', drawBefore: function (g, T) { g.rect(0, 0, 500, 400, 0, '#eef3f6'); g.c.translate(-60, 130); g.c.scale(1.45, 1.45); sec(g, { high: 1 }, T) }, drawAfter: function (g, T) { g.rect(0, 0, 500, 400, 0, '#eef3f6'); g.c.translate(-60, 130); g.c.scale(1.45, 1.45); sec(g, { irid: 1, ost: 1, flap: 1, sut: 1, flow: 1, bleb: 1 }, T) } }
});
/* ---------- Ahmed valve: right eye, superotemporal quadrant; surgeon at the head, so temporal is on the left... shown with the quadrant towards you ---------- */
var AX = 500, AY = 40, AR = 150, PL = [[448, -2], [460, -52], [500, -66], [540, -52], [552, -2], [540, 60], [500, 74], [460, 60]];
function plate(g, x, y, s, rot, tubeLen, primed) { g.at(x, y, rot || 0, s, function () { g.sv(function () { g.shadow(9, 'rgba(40,30,30,.5)', 1, 4); g.shape([[-52, -40], [-30, -62], [0, -66], [30, -62], [52, -40], [58, 10], [42, 62], [0, 82], [-42, 62], [-58, 10]], g.lin(-50, -60, 50, 70, ['#fdfefe', '#d9e6ee', '#b8ccd8']), '#7f9aab', 2) }); g.rect(-30, -56, 60, 44, 8, 'rgba(255,255,255,.7)', '#7f9aab', 1.8); g.line([[-24, -34], [24, -34]], '#7f9aab', 1.4); if (primed) g.rect(-28, -54, 56, 40, 7, 'rgba(120,190,235,.5)'); [-42, 42].forEach(function (k) { g.ell(k, -36, 4.5, 4.5, '#6d8796', '#fff', 1.5) });[-28, 0, 28].forEach(function (k) { g.ell(k, 38, 6, 6, 'rgba(110,140,155,.45)') }) }) }
function rectus(g, pts, w) { g.line(pts, 'rgba(80,10,10,.35)', w + 8); g.line(pts, '#a9332d', w); for (var i = -3; i < 4; i++) g.line(pts.map(function (p, j) { return [p[0] + i * w * .12, p[1]] }), i % 2 ? 'rgba(255,170,150,.35)' : 'rgba(90,10,10,.3)', w * .05); g.line(pts.slice(0, 2).map(function (p, i) { return i ? [mix(pts[0][0], p[0], .35), mix(pts[0][1], p[1], .35)] : p }), '#eee3d2', w) }
var TUBE = [[500, 416], [503, 360], [497, 300], [500, 240]], TIN = [[500, 240], [500, 214], [501, 196], [500, 138]];
function ahmed(g, E) {
  var z = 1 + .12 * E(1, 0, .2) - .12 * E(8, 0, .3); g.cam(500, mix(340, 352, (z - 1) / .12), z);
  g.field(AX, AY, AR, { kx: 3.1, ky: 4.1, inside: function () { g.globe({ x: AX, y: AY, r: AR, R: 660, pr: 40 }) } });
  var open = E(1, .15, .85) - E(8, .1, .5), tin = E(6, .45, .85);
  if (tin > 0) { g.tube(part(TIN, E.s >= 8 ? mix(0, .42, E(8, .2, .5)) : 0, tin), 13, 'rgba(225,242,252,.92)', '#5f8ea9', 'rgba(255,255,255,.95)'); }
  conjFlap(g, AX, AY, AR, 28, 152, open, 450, function () {
    var i, pin = E(3, .3, .8), nt = E(6, .15, .35);
    rectus(g, [[318, 330], [262, 440], [205, 660]], 84); rectus(g, [[682, 330], [738, 440], [795, 660]], 84);
    if (pin > 0) { var y = mix(800, 498, pin); if (E.s !== 5) g.tube(E(6, .45, .85) > 0 || E.s > 6 ? TUBE : morph([[500, y - 82], [506, y - 130], [540, y - 175], [595, y - 205]], TUBE, E(6, .25, .45)).map(function (p) { return p }), 13, 'rgba(225,242,252,.95)', '#5f8ea9', 'rgba(255,255,255,.95)'); plate(g, 500, y, 1.55, 0, 0, 1); [-65, 65].forEach(function (k, i) { g.stitch([500 + k, 442], [500 + k * 1.16, 412], E(4, .2 + i * .36, .5 + i * .36), NYL, 2.6) }) }
    if (nt > 0) g.line([[500, 242], [500, 216]], 'rgba(60,40,40,.6)', 5);
    if (E.s === 6 || E.s > 6) g.stitch([478, 336], [524, 338], E(6, .86, .97), NYL, 2);
    var pt = E(7, .2, .5); if (pt > 0) { var py = mix(80, 246, pt); g.al(.96, function () { g.sv(function () { g.shadow(8, 'rgba(60,30,20,.4)'); g.rect(446, py - 44, 108, 90, 9, g.lin(446, 0, 554, 0, ['#fff8ea', '#f1e4cb', '#e4d3b4']), '#b59b6d', 1.6) }); g.noise(446, py - 44, 108, 90, .3) });[[450, 206], [550, 206], [450, 288], [550, 288]].forEach(function (p, i) { g.stitch([p[0] + (i % 2 ? -8 : 8), p[1] + (i < 2 ? 6 : -6)], [p[0] + (i % 2 ? 12 : -12), p[1] + (i < 2 ? -6 : 6)], E(7, .52 + i * .11, .64 + i * .11), NYL, 2) }) }
  });
  if (E.s >= 8) { g.al(E(8, .3, .6), function () { g.shape([[452, 200], [548, 200], [552, 292], [448, 292]], 'rgba(248,236,212,.45)'); g.sv(function (c) { c.translate(500, 500); g.ell(0, 0, 150, 130, g.rad(-20, -26, 5, 152, ['rgba(255,255,255,.6)', 'rgba(255,250,245,.32)', 'rgba(200,170,160,0)'])) }) }); [48, 132, 75, 105].forEach(function (d, i) { var a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); g.stitch([AX + c * AR, AY + s * AR], [AX + c * AR * 1.14, AY + s * AR * 1.14], E(8, .5 + i * .11, .61 + i * .11), VIC, 2.4) }) }
  /* priming, held above the field */
  if (E.s === 2) { var q = E(2, .04, .2) * (1 - E(2, .92, 1)); g.al(q, function () { g.rect(290, 300, 440, 350, 26, 'rgba(18,52,70,.92)', '#9ec3d4', 2); g.tube([[500, 400], [496, 372], [470, 352], [430, 350]], 14, 'rgba(225,242,252,.95)', '#8fb7cc', '#fff'); plate(g, 500, 520, 1.75, 0, 0, E(2, .4, .7) > .3); if (E.p > .5) g.drops([[500, 495], [470, 560], [420, 625]], 5, E.T + E.p * 6, .5, 7, AQ), g.drops([[500, 495], [530, 560], [580, 625]], 5, E.T + E.p * 6, .5, 7, AQ) }) }
  /* tools */
  g.use(E, 0, .3, .85, 'marker', [[0, 420, 402, -40], [1, 580, 402, -40]]);
  if (E.s === 0) g.al(E(0, .3, .8), function () { g.rect(410, 402, 180, 218, 30, 'rgba(60,45,150,.12)', '#4b3bb0', 3); g.line([[500, 192], [500, 400]], '#4b3bb0', 3, [9, 7]); g.note('8 to 10 mm', 500, 296, '#4b3bb0') });
  g.use(E, 1, .12, .6, 'scissors', function (t) { return [500 + 110 * Math.sin(t * 6.28), 205 + 90 * t, 66, Math.abs(Math.sin(t * 16))] });
  g.use(E, 1, .66, .96, 'hook', [[0, 380, 460, 30], [.5, 300, 440, 30], [.7, 300, 440, 30], [1, 320, 430, 30]], { flip: 1 });
  g.use(E, 2, .24, .88, 'bentcannula', [[0, 380, 350, 178, 0], [.25, 430, 350, 178, 0], [1, 430, 350, 178, 1]]);
  g.use(E, 3, .26, .84, 'forceps', function (t) { return [500, mix(740, 438, t) + 60, 88, 0] });
  g.use(E, 4, .2, .9, 'needleholder', function (t) { return [t < .5 ? 430 : 570, 428, 60, t * 2 % 1] });
  g.use(E, 5, .2, .85, 'scissors', [[0, 590, 170, 10, 1], [.5, 536, 138, 14, 1], [.75, 530, 138, 14, 0], [1, 530, 138, 14, .8]]);
  if (E.s === 5) { var cut = E(5, .55, .68); g.tube([[500, 416], [506, 340], [500, 240], [500, 138]], 13, 'rgba(225,242,252,.95)', '#5f8ea9', '#fff'); if (cut < 1) g.tube([[500, 138], [498, 104], [490, 60]].map(function (p) { return [p[0] - 60 * cut, p[1] - 40 * cut] }), 13, 'rgba(225,242,252,' + (1 - cut) + ')', 'rgba(95,142,169,' + (1 - cut) + ')'); g.raw([[493, 142], [507, 128], [507, 142]], '#dcebf3', '#5f8ea9', 1) }
  g.use(E, 6, .12, .36, 'cannula', [[0, 500, 262, 84, .2], [.6, 500, 188, 84, .2], [1, 500, 255, 84, .2]], { s: .8 });
  g.use(E, 6, .42, .84, 'forceps', function (t) { return [500, mix(290, 262, t), 60, .05] }, { s: .8 });
  g.use(E, 7, .2, .48, 'forceps', function (t) { return [545, mix(80, 246, t), 30, .1] });
  g.use(E, 7, .54, .95, 'needleholder', function (t) { var i = Math.min(3, Math.floor(t * 4)); return [[450, 550, 450, 550][i], [206, 206, 288, 288][i], 45, t * 4 % 1] }, { s: .85 });
  g.use(E, 8, .1, .46, 'forceps', [[0, 540, 600, 80, 0], [1, 540, 205, 80, 0]]);
  g.use(E, 8, .5, .93, 'needleholder', function (t) { var i = Math.min(3, Math.floor(t * 4)), a = [48, 132, 75, 105][i] * Math.PI / 180; return [500 + Math.cos(a) * 162, 40 + Math.sin(a) * 162, 50, t * 4 % 1] });
}
var STU = [[78, 4], [120, 8], [160, 16], [194, 26], [214, 18], [238, 42], [266, 92], [290, 160]], SPL = [[286, 150], [300, 158], [326, 280], [330, 372], [314, 372], [306, 280]];
function asec(g, o, T) {
  g.antSec({ pupil: 60 }); g.shape([[186, 22], [196, 30], [192, 40], [184, 32]], o.high ? '#b3462f' : '#8fb5a0');
  var c = morph([[186, -14], [208, -8], [250, 40], [282, 100], [304, 170], [320, 250], [324, 380]], [[186, -14], [214, -18], [262, 28], [300, 92], [346, 176], [372, 270], [360, 380]], Math.max(o.plate || 0, (o.bleb || 0)));
  if (o.bleb) g.al(o.bleb, function () { g.shape([[280, 110], [318, 130], [362, 250], [354, 390], [310, 390], [300, 200]], 'rgba(150,208,245,.75)') });
  if (o.plate) g.al(o.plate, function () { g.shape(SPL, g.lin(290, 0, 334, 0, ['#fdfefe', '#c3d5e0']), '#6f8c9d', 2); g.rect(290, 164, 20, 40, 5, 'rgba(120,190,235,.8)', '#6f8c9d', 1.4) });
  if (o.tube) g.tube(part(STU, 1 - o.tube, 1), 9, '#e4f2fa', '#4f7f9b', '#fff');
  if (o.patch) g.al(o.patch, function () { g.shape([[206, -8], [232, 14], [262, 62], [272, 92], [262, 98], [240, 52], [212, 10]], '#f1e0bd', '#a98c5a', 1.6) });
  g.line(c, '#d98f86', 5); g.line(c, '#f8d5cc', 2.4);
  g.drops([[-110, 48], [-60, 30], [0, -4], [40, -14], [78, 4]], 6, T, .16, 4.4, AQ); if (o.flow) { g.drops(STU, 7, T, .16, 3.2, AQ); g.drops([[306, 200], [336, 250], [342, 340]], 5, T, .2, 4.4, AQ) }
}
SP.op('ahmed', {
  name: 'Ahmed valve', mainTitle: 'Surgeon’s view: the upper outer quadrant is towards you', sideTitle: 'The same moment in cross-section', main: ahmed,
  side: function (g, E) { g.rect(0, 0, 620, 460, 0, '#eef3f6'); var z = 1.02; g.tf = [215, 78, z]; g.c.translate(215, 78); g.c.scale(z, z); asec(g, { high: 1, plate: E(3, .3, .8), tube: E(6, .45, .85), patch: E(7, .2, .5), bleb: E(9, .1, .5), flow: E.s === 9 }, E.T + E.p * 5) },
  steps: [
    { t: 'Choose the quadrant', d: 8, say: 'The upper outer quadrant is the usual site. The plate sits between the superior and lateral recti, with its front edge 8 to 10 mm behind the limbus.', pearl: 'Upper inner is the wrong place in most eyes: a large plate there can reach the optic nerve and disturb the superior oblique.', tools: 'Caliper, marker', ml: [['Plate position', 500, 500, 800, 590, .5]], sl: [['Blocked angle', 190, 30, 440, 60]] },
    { t: 'Open the pocket and find the muscles', d: 10, say: 'Open the conjunctiva at the limbus and dissect back between the two recti. Hook both muscles so that you know where they are.', pearl: 'Spread Tenon’s layer bluntly until the plate can drop in without a push.', tools: 'Westcott scissors, muscle hooks', ml: [['Lateral rectus', 262, 440, 170, 250, .7], ['Superior rectus', 738, 440, 850, 250, .7], ['Bare sclera between them', 500, 430, 500, 630, .7]] },
    { t: 'Prime the valve', d: 9, say: 'Push balanced salt solution through the tube with a fine cannula until fluid jets out from the valve onto the plate.', pearl: 'The two valve leaflets are stuck together from the factory. Priming separates them.', trap: 'Forgetting this step. An unprimed valve does not open.', tools: '27G or 30G cannula, balanced salt solution', ml: [['Tube', 460, 352, 380, 240, .2, .9], ['Valve opens', 500, 490, 830, 500, .5, .9]] },
    { t: 'Slide the plate back', d: 9, say: 'Hold the plate at its front edge and slide it into the pocket between the muscles.', pearl: 'If the plate springs forwards, the pocket is too small. Dissect more; do not rely on the sutures.', trap: 'Holding the valve housing with forceps. It can be crushed.', tools: 'Smooth forceps', ml: [['Plate between the recti', 500, 520, 800, 640, .75]], sl: [['Plate', 318, 270, 90, 330, .7]] },
    { t: 'Fix the plate', d: 9, say: 'Suture the plate to sclera through its two front holes with a non-absorbable suture. Measure again: 8 to 10 mm from the limbus.', pearl: 'Bury the knots in the holes, so that they do not wear through the conjunctiva.', tools: '8-0 or 9-0 nylon or polypropylene, spatulated needle', ml: [['Fixation hole and suture', 568, 430, 820, 300, .4]] },
    { t: 'Trim the tube', d: 8, say: 'Lay the tube over the cornea. Cut it bevel up, long enough to leave 2 to 3 mm inside the chamber.', pearl: 'Cut a little long. You can shorten a tube, but you cannot lengthen it.', tools: 'Sharp Westcott scissors', ml: [['Bevel faces up', 502, 134, 780, 210, .7]] },
    { t: 'Into the chamber', d: 11, say: 'Enter with a 23G needle about 1.5 to 2 mm behind the limbus, parallel to the iris. Pass the tube along the track and tie it down to the sclera.', pearl: 'A 23G track grips the tube, so aqueous does not leak around it.', trap: 'Angling up: the tube touches the cornea and the endothelium fails over the years.', tools: '23G needle, tube inserter or smooth forceps', ml: [['Tube in the chamber', 500, 160, 780, 200, .85], ['Needle track', 500, 230, 210, 300, .3, .8]], sl: [['Parallel to the iris, clear of the cornea', 110, 8, 60, -50, .8]] },
    { t: 'Cover the tube', d: 10, say: 'Lay a patch of donor sclera, pericardium or cornea over the tube where it crosses the limbus, and fix it.', pearl: 'A long scleral tunnel is an alternative when you have no patch.', trap: 'Leaving the tube bare. It wears through the conjunctiva and lets infection in.', tools: 'Patch graft, 10-0 nylon or fibrin glue', ml: [['Patch graft', 520, 246, 800, 200, .55]], sl: [['Patch over the tube', 240, 40, 430, 20, .5]] },
    { t: 'Close the conjunctiva', d: 9, say: 'Bring the conjunctiva and Tenon’s layer forwards over the plate, tube and patch, and suture them at the limbus.', tools: '8-0 polyglactin', pearl: 'Check the chamber depth, the tube position and the wound for a leak before you finish.', ml: [['Conjunctiva back at the limbus', 500, 194, 800, 300, .7]] },
    { t: 'How it drains', d: 10, say: 'Aqueous runs down the tube, through the valve and spreads around the plate, where a capsule forms and controls the flow.', pearl: 'Expect a high-pressure phase, somewhere between 1 and 6 months, as the capsule thickens. Aqueous suppressants usually carry the eye through.', ml: [['Bleb over the plate', 500, 490, 800, 590, .2]], sl: [['Tube', 130, 9, 40, -40], ['Fluid around the plate', 340, 270, 100, 360]] }
  ],
  compare: { title: 'Aqueous outflow before and after the valve', before: 'The drainage angle no longer works and the pressure is high.', after: 'Aqueous goes through the tube to the plate, well behind the limbus.', drawBefore: function (g, T) { g.rect(0, 0, 500, 400, 0, '#eef3f6'); g.c.translate(150, 72); g.c.scale(.92, .92); asec(g, { high: 1 }, T) }, drawAfter: function (g, T) { g.rect(0, 0, 500, 400, 0, '#eef3f6'); g.c.translate(150, 72); g.c.scale(.92, .92); asec(g, { plate: 1, tube: 1, patch: 1, bleb: 1, flow: 1 }, T) } }
});
})();
