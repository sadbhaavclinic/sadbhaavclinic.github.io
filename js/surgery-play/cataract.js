/* Animated operations: phacoemulsification from start to finish, and MSICS. Needs core.js. */
(function () {
'use strict';
var mix = SP.mix, clamp = SP.clamp, arc = SP.arc, part = SP.part, V = SP.vessels;
var AMB = ['#d9a441', '#e9c778', '#cf9a3e', '#a87424'], OVD = 'rgba(150,215,245,.55)', PORT = '#2f6f9f';
function piv(P, x, y, s) { return [x, y, Math.atan2(P[1] - y, P[0] - x) * 180 / Math.PI, s] }
function wedge(r, a0, a1) { return [[0, 0]].concat(arc(0, 0, r, r, a0, a1, 14)) }
/* intraocular lens, optic radius r */
function iol(g, x, y, r, rot, fold, al) { g.al(al == null ? 1 : al, function () { g.at(x, y, rot, 1, function () { var f = mix(.3, 1, fold);
  [1, -1].forEach(function (k) { g.line([[k * r * .92, -k * r * .3 * f], [k * r * 1.32, -k * r * .75 * f], [k * r * 1.5, k * r * .1 * f], [k * r * 1.3, k * r * .55 * f]], '#2f74a6', r * .06); g.line([[k * r * .92, -k * r * .3 * f], [k * r * 1.32, -k * r * .75 * f], [k * r * 1.5, k * r * .1 * f], [k * r * 1.3, k * r * .55 * f]], '#a9d8f5', r * .028) });
  g.ell(0, 0, r, r * f, 'rgba(190,230,250,.42)', '#3f86b8', 2.6); g.ell(-r * .3, -r * .35 * f, r * .3, r * .12 * f, 'rgba(255,255,255,.5)', null, 0, -25); if (fold < .9) { g.line([[-r * .9, -r * .12 * f], [r * .9, -r * .12 * f]], 'rgba(47,116,166,.6)', 2); g.line([[-r * .9, r * .2 * f], [r * .9, r * .2 * f]], 'rgba(47,116,166,.5)', 2) } }) }) }
function redglow(g, x, y, r) { g.ell(x, y, r, r, g.rad(x, y, r * .1, r, ['#f08a3a', '#d95a22', '#8a2a10'])) }
/* capsule opening: t = how much has been torn, R radius */
function rhexis(g, x, y, R, t, flap) {
  if (t <= 0) return; var a0 = -30, p = arc(x, y, R, R, a0, a0 - 360 * t, 60); g.line(p, 'rgba(120,60,20,.45)', 5); g.line(p, 'rgba(255,250,235,.95)', 2.6);
  if (flap && t < 1) { var a = (a0 - 360 * t) * Math.PI / 180, q = [x + Math.cos(a) * R, y + Math.sin(a) * R], b = (a0 - 360 * t + 70 + 50 * t) * Math.PI / 180, S = arc(x, y, R, R, a0 - 360 * t, a0 - 360 * t + Math.min(120, 330 * t), 12); S = S.concat([[mix(x, S[S.length - 1][0], .55), mix(y, S[S.length - 1][1], .55)], [mix(x, q[0], .45), mix(y, q[1], .45)]]); g.sv(function () { g.shadow(5, 'rgba(60,20,5,.5)', 2, 3); g.shape(S, 'rgba(255,244,224,.55)', 'rgba(255,255,255,.85)', 1.6) }) }
}
function cortex(g, x, y, r, k, done) { g.al(k, function () { g.al(1 - (done || 0), function () { g.ell(x, y, r, r, g.rad(x, y, r * .15, r, ['rgba(238,226,190,.35)', 'rgba(240,232,205,.6)', 'rgba(235,225,195,.75)'])) }); for (var i = 0; i < 30; i++) { var a = i * 12 * Math.PI / 180; if (i / 30 < (done || 0)) continue; g.line([[x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62], [x + Math.cos(a) * r, y + Math.sin(a) * r]], 'rgba(255,252,238,.55)', r * .1) } }) }
/* ================= PHACO ================= */
var X = 500, Y = 340, R = 235, PR = 156, RH = 106, NU = 128, IN = [724, 356], SI = [566, 116];
var QO = [45, 135, 225, 315];
function nucTop(g, o) { /* rot deg, g1 g2 grooves 0..1, crack 0..1, gone = list of 4 (0..1) */
  g.sv(function (c) {
    c.translate(X, Y); c.rotate((o.rot || 0) * Math.PI / 180);
    QO.forEach(function (q, i) {
      var m = q * Math.PI / 180, k = o.gone ? o.gone[i] : 0, d = (o.crack || 0) * 9; if (k >= 1) return; var sc = 1 - .75 * k, dx = mix(Math.cos(m) * d, Math.cos(m) * 10 * (1 - k), k), dy = mix(Math.sin(m) * d, Math.sin(m) * 10 * (1 - k), k);
      g.at(dx, dy, 0, sc, function () { var S = wedge(NU, q - 45, q + 45); g.sv(function () { if (o.crack) g.shadow(7, 'rgba(60,20,0,.55)', 0, 2); g.raw(S, g.rad(0, 0, 6, NU, AMB)) }); g.clip(S, function () { g.ell(0, 0, NU * .62, NU * .62, null, 'rgba(130,80,15,.35)', 3); g.ell(0, 0, NU * .35, NU * .35, 'rgba(150,90,20,.25)', 'rgba(130,80,15,.3)', 3); g.ell(-34, -40, 40, 18, 'rgba(255,245,210,.28)', null, 0, -35) }) });
    });
    if (!o.crack) [[o.g1, 0], [o.g2, 90]].forEach(function (v) { if (v[0] > 0) g.sv(function () { c.rotate(v[1] * Math.PI / 180); var L = mix(-90, 92, v[0]); g.rect(L * -1, -15, 90 + L, 30, 13, g.lin(0, -15, 0, 15, ['#7e4c12', '#b8751f', '#d08a2e', '#9a5f18']), 'rgba(80,40,5,.6)', 1.5) }) });
  });
}
function phaco(g, E) {
  var s = E.s; g.cam(520, 340, 1.28);
  g.field(500, 340, 240, { kx: 2.0, ky: 1.62, inside: function () { g.globe({ x: X, y: Y, r: R, R: 700, pr: PR, gloss: 0 }) } });
  var hyd = E(5, .3, .55), rot = s === 5 ? 80 * E(5, .68, .95) : s > 5 ? 80 : 0, R2 = rot + 90 * E(6, .48, .6), crack = E(7, .12, .3) * 1, gone = [0, 1, 2, 3].map(function (i) { return E(8, .06 + i * .22, .25 + i * .22) }), ctx = 1 - E(9, .1, .85), iolIn = E(10, .3, .62), iolOpen = E(10, .5, .85), out = E(11, .1, .8);
  g.clipEll(X, Y, PR, PR, function () {
    redglow(g, X, Y, PR + 4);
    if (ctx > 0) cortex(g, X, Y, PR, s < 9 ? .75 : 1, s === 9 ? 1 - ctx : 0);
    if (s < 9) nucTop(g, { rot: R2, g1: E(6, .08, .42), g2: E(6, .62, .92), crack: crack * (s === 7 ? .5 + .5 * E(7, .6, .8) : 1), gone: gone });
    if (s < 5 || s === 5 && hyd < 1) g.ell(X, Y, PR + 4, PR + 4, 'rgba(235,215,165,.22)');
    if (hyd > 0 && hyd < 1) { var wx = mix(X + 120, X - 170, hyd); g.line([[wx + 30, Y - 150], [wx - 8, Y - 70], [wx - 18, Y], [wx - 8, Y + 70], [wx + 30, Y + 150]], 'rgba(255,255,255,.75)', 9) }
    if (s >= 10) iol(g, mix(660, X, iolIn), mix(352, Y, iolIn), 116, mix(-10, 55, iolOpen), iolOpen, Math.min(1, E(10, .28, .34)));
    rhexis(g, X, Y, RH, E(4, .22, .88), s === 4);
  });
  var ov = s === 2 ? E(2, .1, .8) : s > 2 && s < 5 ? 1 : s === 10 ? E(10, .02, .2) : s === 11 ? 1 - out : 0; if (ov > 0) g.al(ov * .55, function () { g.ell(X + 18, Y - 26, 190 * Math.sqrt(ov), 178 * Math.sqrt(ov), g.rad(X, Y, 20, 200, ['rgba(170,225,250,.75)', 'rgba(120,200,240,.45)', 'rgba(120,200,240,.12)'])) });
  if (E(1, .55, .6)) g.line([[SI[0] - 11, SI[1] - 2], [SI[0] + 13, SI[1] + 4]], PORT, 4); 
  if (E(3, .55, .6)) { g.shape([[IN[0] + 2, IN[1] - 44], [IN[0] + 6, IN[1]], [IN[0] - 2, IN[1] + 44], [IN[0] - 34, IN[1] + 40], [IN[0] - 30, IN[1] - 40]], 'rgba(190,220,240,.35)', 'rgba(47,111,159,.7)', 2); g.line([[IN[0] + 2, IN[1] - 44], [IN[0] + 6, IN[1]], [IN[0] - 2, IN[1] + 44]], PORT, 4) }
  if (s === 12) { var hz = E(12, .1, .3) - E(12, .75, 1); g.al(hz * .7, function () { g.ell(IN[0] - 14, IN[1], 40, 56, g.rad(IN[0] - 14, IN[1], 5, 55, ['rgba(255,255,255,.95)', 'rgba(255,255,255,.1)'])) }) }
  g.gloss(X, Y, R);
  if (s === 0) { var bt = E(0, .1, .3) - E(0, .6, .8); g.al(bt * .5, function () { g.ell(X, Y, 480, 380, 'rgba(178,100,20,.6)') }); g.drops([[700, 60], [640, 170], [540, 250]], 4, E.T, .5, 9, 'rgba(178,96,18,.9)') ; if (E.p > .5) return }
  /* instruments */
  g.use(E, 1, .15, .85, 'sideport', function (t) { var q = Math.sin(t * Math.PI); return [mix(576, 548, q), mix(92, 156, q), -72] });
  g.use(E, 2, .1, .85, 'cannula', function (t) { return piv(SI, mix(540, 452, t), mix(210, 410, t), t) }, { reach: 150, cut: 60, col: OVD });
  g.use(E, 3, .15, .85, 'keratome', function (t) { var q = Math.sin(t * Math.PI); return [mix(752, 658, q), 356, 0] }, { s: 1.35 });
  if (s === 3) g.use(E, 3, .05, .9, 'forceps', function () { return [286, 250, 208, .1] });
  g.use(E, 4, .04, .24, 'cystitome', function (t) { return piv(IN, mix(X, X + 78, t), mix(Y, Y - 44, t)) }, { reach: 150, cut: 60 });
  g.use(E, 4, .3, .9, 'forceps', function (t) { var u = E(4, .22, .88), a = (-30 - 360 * u + 24) * Math.PI / 180; return piv(IN, X + Math.cos(a) * RH * .72, Y + Math.sin(a) * RH * .72, .02) }, { reach: 120, cut: 200, s: .8 });
  g.use(E, 5, .1, .6, 'bentcannula', function (t) { return piv(IN, mix(640, 606, Math.min(1, t * 3)), 318, t) }, { reach: 130, cut: 70 });
  g.use(E, 5, .68, .96, 'spatula', function (t) { var a = (-30 + 80 * t) * Math.PI / 180; return piv(IN, X + 70 * Math.cos(a), Y + 70 * Math.sin(a)) }, { reach: 130, cut: 60 });
  if (s >= 6 && s <= 8) {
    g.use(E, 6, .06, .94, 'phaco', function (t, u) { var k = Math.sin(u * 34) * .5 + .5, wt = E.p > .44 && E.p < .62 ? 0 : 1; return piv(IN, mix(590, 426, k * wt), Y + 3, wt * (E.T * 3 % 1 + .01)) }, { reach: 130, cut: 90, s: 1.1 });
    if (s === 6) g.use(E, 6, .42, .66, 'chopper', function (t) { return piv(SI, X + 30 - 40 * t, Y - 70 + 24 * t) }, { reach: 150, cut: 60 });
    g.use(E, 7, .05, .92, 'phaco', function () { return piv(IN, X - 10 + 12 * crack, Y + 8 + 7 * crack, 0) }, { reach: 130, cut: 90, s: 1.1 });
    g.use(E, 7, .05, .92, 'chopper', function () { return piv(SI, X + 4 - 4 * crack, Y - 6 - 18 * crack) }, { reach: 150, cut: 60 });
    g.use(E, 8, .02, .96, 'phaco', function () { return piv(IN, X + 10, Y + 6, E.T * 3 % 1 + .01) }, { reach: 130, cut: 90, s: 1.1 });
    g.use(E, 8, .02, .96, 'chopper', function (t, u) { return piv(SI, X + 34 * Math.cos(u * 25) - 6, Y - 34 + 14 * Math.sin(u * 25)) }, { reach: 150, cut: 60 });
  }
  g.use(E, 9, .06, .9, 'ia', function () { var u = (1 - ctx), a = u * 360 * Math.PI / 180, pl = .5 + .5 * Math.cos(E.p * 60); return piv(IN, X + Math.cos(a) * mix(80, 132, pl), Y + Math.sin(a) * mix(80, 132, pl)) }, { reach: 130, cut: 60 });
  g.use(E, 10, .2, .62, 'injector', function (t) { return piv([IN[0] + 40, IN[1]], mix(732, 700, Math.min(1, t * 4)), 354, clamp(t * 1.4 - .3, 0, 1)) }, { s: 1.15 });
  g.use(E, 10, .72, .97, 'smallhook', function (t) { return piv(IN, X + 86 - 20 * t, Y - 30 + 40 * t) }, { reach: 130, cut: 60 });
  g.use(E, 11, .06, .88, 'ia', function (t, u) { var a = u * 12; return piv(IN, X + 60 * Math.cos(a), Y + 60 * Math.sin(a)) }, { reach: 130, cut: 60 });
  g.use(E, 12, .08, .42, 'cannula', function (t) { return [IN[0] - 8, IN[1] - 30 + 60 * t, 14, t] });
  g.use(E, 12, .5, .72, 'sponge', function () { return [IN[0] + 12, IN[1] + 10, 24] });
}
/* ---------- section ---------- */
var BY = 82;
function bag(a0, a1, n) { return arc(0, BY, 156, 70, a0, a1, n || 30) }
function lensS(g, E, o) {
  var hole = o.hole || 0, th = 57; g.ell(0, BY, 156, 70, 'rgba(222,238,244,.9)');
  if (o.cortex > 0) g.al(o.cortex, function () { g.clipEll(0, BY, 155, 69, function () { g.rect(-160, 0, 320, 170, 0, 'rgba(240,232,205,.55)'); g.ell(0, BY, 146, 60, null, 'rgba(250,245,225,.95)', 16) }) });
  if (o.nuc) o.nuc(g);
  if (o.iol > 0) g.al(o.iol, function () { var y = BY + 16; g.shape([[-100, y], [-50, y - 13], [0, y - 17], [50, y - 13], [100, y], [50, y + 13], [0, y + 17], [-50, y + 13]], 'rgba(170,220,248,.85)', '#3f7fa6', 1.8);[-1, 1].forEach(function (k) { g.line([[k * 98, y], [k * 126, y - 4], [k * 150, y - 10]], '#3f7fa6', 5) }) });
  if (hole < 1) g.line(bag(180, 360), '#8b7b3d', 2.6); if (hole < 1 && hole > 0) g.line(bag(270, 270 + 33 * hole), 'rgba(222,238,244,1)', 4);
  g.line(bag(0, 180), '#8b7b3d', 2.6); if (hole >= 1) { g.line(bag(180, 180 + th), '#8b7b3d', 2.6); g.line(bag(360 - th, 360), '#8b7b3d', 2.6) }
}
function nucSec(g, o) { /* halves with groove depth d, split s, amount left k */
  var k = o.k == null ? 1 : o.k; if (k <= 0) return; g.sv(function (c) { c.translate(0, BY); c.scale(k, k); [-1, 1].forEach(function (q) { if (o.one && q > 0) return; var d = (o.split || 0) * 13; g.sv(function () { c.translate(q * d, 0); c.beginPath(); c.rect(q > 0 ? 0 : -140, -80, 140, 160); c.clip(); g.ell(0, 0, 122, 52, g.rad(0, 0, 6, 122, ['#c98d2c', '#e3bd63', '#f0dfa6']), 'rgba(120,80,20,.6)', 2); g.ell(0, 0, 78, 32, null, 'rgba(150,95,20,.35)', 2) }) }); if (o.d > 0 && !o.split) g.shape([[-15, -56], [-13, -50 + 82 * o.d], [0, -44 + 84 * o.d], [13, -50 + 82 * o.d], [15, -56]], '#cfe7f2', 'rgba(110,65,10,.7)', 1.8) }) }
function phacoSide(g, E) {
  var s = E.s; g.cam(12, 62, 1.22); g.rect(-400, -300, 900, 800, 0, '#eef3f6');
  var ov = s === 2 ? E(2, .1, .8) : s > 2 && s < 5 ? 1 : s === 10 ? E(10, .02, .2) : s === 11 ? 1 - E(11, .1, .8) : 0, hole = E(4, .22, .88), gr = E(6, .08, .42), cr = E(7, .12, .3), qd = E(8, .05, .92), ctx = 1 - E(9, .1, .85), I = E(10, .55, .85), hyd = E(5, .3, .55);
  g.antSec({ pupil: 118, ac: ov > 0 ? g.lin(0, -80, 0, 50, ['#a9d9f2', '#8ecbec']) : null, lens: function () {
    lensS(g, E, { hole: hole, cortex: ctx, iol: I, nuc: s < 9 ? function () { nucSec(g, { d: gr, split: cr, k: 1 - qd }) } : 0 });
    if (s === 5) { g.line(part(bag(320, 540, 40), 0, hyd), 'rgba(90,185,235,.95)', 7) }
  } });
  if (s === 10 && I < 1) { var u = E(10, .3, .55); if (u > 0) g.al(1 - I, function () { g.at(mix(150, 0, u), mix(-10, BY + 10, u), mix(-24, 0, u), 1, function () { g.shape([[-60, -4], [0, -12], [60, -4], [60, 4], [0, 12], [-60, 4]], 'rgba(170,220,248,.95)', '#3f7fa6', 2) }) }) }
  if (E(3, .5, .7) && s >= 3) g.line([[197, -3], [178, -15], [140, -29]], PORT, 4);
  if (s === 0 || s === 12) g.drops([[-120, 48], [-60, -30], [60, -34], [130, 0]], 5, E.T, .12, 4, 'rgba(80,165,225,.9)');
  var P = [180, -13], o = { reach: 120, cut: 60, s: .72 };
  g.use(E, 1, .15, .85, 'sideport', function (t) { var q = Math.sin(t * Math.PI); return [mix(-206, -150, q), mix(-20, -14, q), 188] }, { s: .8 });
  g.use(E, 2, .1, .85, 'cannula', function (t) { return piv([-184, -18], mix(-120, 40, t), -8, t) }, { reach: 120, cut: 60, s: .72 });
  g.use(E, 3, .15, .85, 'keratome', function (t) { var q = Math.sin(t * Math.PI); return [mix(214, 118, q), mix(-16, -20, q), mix(20, 2, q)] }, { s: .8 });
  g.use(E, 4, .1, .9, 'forceps', function (t) { return piv(P, mix(20, 60, t), 14, .02) }, { reach: 60, cut: 200, s: .55 });
  g.use(E, 5, .1, .6, 'bentcannula', function () { return piv(P, 96, 27, 0) }, { reach: 60, cut: 70, s: .72 });
  g.use(E, 6, .06, .94, 'phaco', function (t, u) { var k = Math.sin(u * 34) * .5 + .5; return piv(P, mix(24, -8, k), mix(26, 26 + 68 * gr, .8), E.T * 3 % 1 + .01) }, { reach: 90, cut: 90, s: .72 });
  g.use(E, 7, .05, .92, 'phaco', function () { return piv(P, 14 + 6 * cr, 84, 0) }, { reach: 110, cut: 90, s: .72 });
  g.use(E, 7, .05, .92, 'chopper', function () { return piv([-150, -30], -4 - 8 * cr, 78) }, { reach: 110, cut: 60, s: .72 });
  g.use(E, 8, .02, .96, 'phaco', function () { return piv(P, 30, 58, E.T * 3 % 1 + .01) }, { reach: 100, cut: 90, s: .72 });
  g.use(E, 9, .06, .9, 'ia', function () { return piv(P, mix(60, -90, .5 + .5 * Math.sin(E.p * 20)), 58) }, { reach: 160, cut: 60, s: .6 });
  g.use(E, 10, .2, .6, 'injector', function (t) { return [mix(200, 172, Math.min(1, t * 4)), -17, 10, t] }, { s: .6 });
  g.use(E, 11, .06, .88, 'ia', function (t, u) { return piv(P, 30 + 40 * Math.cos(u * 10), 50) }, { reach: 140, cut: 60, s: .6 });
  g.use(E, 12, .08, .42, 'cannula', function (t) { return [190, -14, 14, t] }, { s: .7 });
}
function lensCmp(pre) { return function (g, T) { g.cam(0, 95, .92); g.rect(-400, -300, 900, 800, 0, '#eef3f6'); g.antSec({ pupil: 90, lens: function () { if (pre) lensS(g, null, { hole: 0, cortex: 1, nuc: function () { nucSec(g, {}) } }); else lensS(g, null, { hole: 1, cortex: 0, iol: 1 }) } });
  for (var i = -2; i <= 2; i++) { var x = i * 34, F = [i * 4, 300]; g.al(.85, function () { g.line([[x, -190], [x, -40]], '#f0a21c', 3.4); if (pre) { g.line([[x, -40], [x * .9, 60]], 'rgba(240,162,28,.7)', 3); if (i) g.line([[x * .9, 120], [x * 2.1 + 14, 300]], 'rgba(240,162,28,.35)', 2.4, [7, 7]); else g.line([[0, 120], [22, 300]], 'rgba(240,162,28,.35)', 2.4, [7, 7]) } else g.line([[x, -40], [x * .86, 96], F], '#f0a21c', 3.4) }) }
  g.drops([[34, -190], [34, 60]], 3, T, .25, 4, '#ffcc55') } }
SP.op('phaco', {
  name: 'Phaco, start to finish', mainTitle: 'Surgeon’s view through the microscope', sideTitle: 'The front of the eye in section', main: phaco, side: phacoSide,
  steps: [
    { t: 'Prepare', d: 9, say: 'Check the patient, the eye and the lens power aloud. Put 5% povidone-iodine on the eye for 3 minutes, drape the lashes away and place the speculum.', pearl: 'Set the head flat and centre the eye before you scrub. Good position makes every later step easier.', trap: 'Starting with a small pupil and no plan. Have intracameral phenylephrine, hooks or a ring ready.', tools: 'Povidone-iodine 5%, drape, speculum', ml: [['Dilated pupil', 500, 240, 300, 130, .55], ['Red glow of the fundus', 470, 400, 260, 560, .6]], sl: [['Cloudy lens', 60, 90, 150, 420], ['Pupil margin', -118, 10, 110, 60]] },
    { t: 'Side port', d: 7, say: 'Make a 1 mm side port, parallel to the iris, 60 to 90 degrees away from where the main wound will be.', pearl: 'Place it where your second hand rests comfortably, not by the clock hour in the book.', tools: '15 degree or MVR blade', ml: [['Side port', 566, 116, 330, 90, .6]], sl: [['Parallel to the iris', -170, -18, 120, 50, .35]] },
    { t: 'Fill with viscoelastic', d: 8, say: 'Fill the chamber from the far side towards you, so that aqueous comes out as the viscoelastic goes in. If there is no red glow, stain the capsule with trypan blue first.', pearl: 'A flat lens surface makes the capsule tear easy to control. Keep the chamber deep.', tools: 'Viscoelastic, cannula', ml: [['Fill from the far side', 460, 420, 260, 560, .4]], sl: [['Deep chamber', 0, -30, 150, 50, .5], ['Capsule pushed flat', 40, 14, 480, 410, .6]] },
    { t: 'Main wound', d: 9, say: 'Make a 2.2 to 2.8 mm wound in clear cornea at the limbus. Go in, forwards through the cornea, then dip into the chamber.', pearl: 'Aim for a tunnel nearly as long as it is wide. It seals without a stitch.', trap: 'A short tunnel leaks and lets the iris out. A long one wrinkles the cornea and hides your view.', tools: 'Keratome, fixation forceps', ml: [['Clear corneal wound', 722, 356, 790, 170, .5]], sl: [['Tunnel', 172, -18, 480, 60, .6]] },
    { t: 'Tear the capsule', d: 12, say: 'Nick the front capsule near the centre, lift a flap, fold it over and lead it round in a circle of 5 to 5.5 mm.', pearl: 'Let go and take hold again near the tearing edge every quarter turn. Keep the flap folded flat.', trap: 'If the tear runs outwards, stop. Add viscoelastic, fold the flap back and pull towards the centre.', tools: 'Cystitome, capsule forceps', ml: [['Tearing edge', function (E) { var a = (-30 - 360 * E(4, .22, .88)) * Math.PI / 180; return [X + Math.cos(a) * RH, Y + Math.sin(a) * RH] }, 0, 270, 140, .3, .86], ['Round opening, 5 to 5.5 mm', 408, 393, 260, 570, .92]], sl: [['Front capsule opened', 0, 14, 150, 50, .85]] },
    { t: 'Hydrodissection', d: 10, say: 'Lift the capsule edge with the cannula and inject a gentle stream. A wave of fluid passes behind the lens. Then turn the nucleus: it must move freely.', pearl: 'Press the middle of the lens after the wave, to let trapped fluid out.', trap: 'Injecting hard in a posterior polar cataract, or with a tear in the front capsule. The back capsule can burst.', tools: 'Flat or angled hydrodissection cannula', ml: [['Fluid wave', function (E) { return [mix(X + 100, X - 130, E(5, .3, .55)), Y + 40] }, 0, 270, 560, .34, .56], ['Nucleus turns freely', 440, 300, 270, 130, .72]], sl: [['Fluid between capsule and cortex', 60, 148, 420, 425, .5]] },
    { t: 'Sculpt a groove', d: 13, say: 'Divide and conquer: shave a groove one and a half tips wide. Turn the nucleus by 90 degrees and cut the second groove across it.', pearl: 'Go deep enough: the groove turns redder as you near the back. About 80 to 90 per cent of the depth cracks cleanly.', trap: 'Pushing the nucleus with a blocked tip. It should shave, not shove: that force pulls on the zonules.', tools: 'Phaco tip, second instrument', ml: [['First groove', function (E) { return E(6, .48, .6) < .5 ? [420, 343] : [500, 420] }, 0, 260, 560, .3], ['Second groove', 420, 343, 260, 140, .75]], sl: [['Groove, 80 to 90 per cent deep', 0, 108, 330, 425, .45]] },
    { t: 'Crack', d: 9, say: 'Put both instruments deep in the groove and pull apart. The crack must run through the back plate. Repeat for the other groove.', pearl: 'If it does not crack, you are too shallow in the groove or the groove is too shallow.', tools: 'Phaco tip and chopper, no ultrasound', ml: [['Four free quarters', 440, 280, 260, 130, .6]], sl: [['Full crack through the back', 0, 126, 330, 425, .35]] },
    { t: 'Remove the quarters', d: 14, say: 'Hold each quarter with vacuum, bring it to the centre at the level of the iris, and emulsify it there.', pearl: 'Keep the second instrument behind the last piece. It guards the back capsule.', trap: 'Surge: when a piece clears, the chamber can collapse on to the tip. Lower the vacuum for the last quarter.', tools: 'Phaco tip, chopper', ml: [['Work in the centre', 510, 346, 260, 560, .1], ['Capsule edge stays intact', 418, 274, 260, 120, .35]], sl: [['Back capsule', -40, 149, 200, 425, .6]] },
    { t: 'Clean the cortex', d: 11, say: 'Catch the soft cortex at the edge under the iris with vacuum, and strip it towards the centre. Go all the way round.', pearl: 'Do the part under the wound first, while the bag is still held open by the rest.', trap: 'A star of folds round the tip means you have caught the capsule. Stop the vacuum and release at once.', tools: 'Irrigation and aspiration tip, port facing up', ml: [['Strip towards the centre', function (E) { var a = (1 - (1 - E(9, .1, .85))) * 6.283; return [X + Math.cos(a) * 110, Y + Math.sin(a) * 110] }, 0, 260, 130, .15, .85], ['Clear red glow', 460, 390, 260, 560, .8]], sl: [['Clean empty bag', 0, 90, 330, 425, .85]] },
    { t: 'Put the lens in the bag', d: 12, say: 'Fill the bag with viscoelastic. Inject the folded lens so the front loop goes under the capsule edge, then turn the back loop in. It opens slowly.', pearl: 'The capsule edge should cover the edge of the lens all the way round, by about half a millimetre.', tools: 'Lens injector, dialling hook', ml: [['Lens opening', 500, 340, 260, 130, .5, .75], ['Capsule edge over the lens', 410, 396, 270, 565, .9]], sl: [['Lens in the bag', -50, 98, 190, 425, .85]] },
    { t: 'Wash out the viscoelastic', d: 8, say: 'Remove it from the chamber and from behind the lens. Tap the lens gently to rock it.', pearl: 'What you leave behind raises the pressure tonight.', tools: 'Irrigation and aspiration tip', ml: [['Lens centred', 500, 340, 260, 560, .5]], sl: [['Also behind the lens', 0, 124, 330, 425, .3]] },
    { t: 'Seal and check', d: 10, say: 'Swell the wound edges with salt solution, give the antibiotic into the chamber, and dry the wound to check that it does not leak.', pearl: 'Press beside the wound with a sponge. If it leaks, put in one 10-0 stitch without hesitation.', trap: 'Leaving a soft eye. It sucks surface fluid in, with the germs.', tools: 'Balanced salt solution, intracameral antibiotic, sponge', ml: [['Swollen edges close the wound', 712, 356, 780, 170, .2, .7], ['Dry wound', 726, 340, 790, 170, .8]], sl: [['Chamber firm', 0, -30, 150, 50, .3]] }
  ],
  compare: { title: 'Light before and after', before: 'The cloudy lens blocks and scatters light.', after: 'A clear artificial lens focuses light on the retina.', drawBefore: lensCmp(true), drawAfter: lensCmp(false) }
});
/* ================= MSICS ================= */
var MX = 330, MY = 340, MR = 205, MP = 140, LX = MX + MR; /* 35 px per mm; limbus on the right at 535 */
function frown(x, d) { return [[x + d, MY - 112], [x + d * .35, MY - 66], [x, MY], [x + d * .35, MY + 66], [x + d, MY + 112]] }
function pocketM(t) { var l = SP.sample(frown(600, 34)), n = l.length, r = arc(MX, MY, mix(268, 162, t), mix(268, 190, t), mix(30, 40, t), mix(-30, -40, t), 20); return l.concat(r) }
function nucM(g, x, y, sc, al) { g.al(al == null ? 1 : al, function () { g.sv(function () { g.shadow(9, 'rgba(60,20,0,.5)', 0, 4); g.ell(x, y, 118 * sc, 118 * sc, g.rad(x - 20, y - 20, 6, 120 * sc, ['#b06a1c', '#cf9336', '#e5c06c'])) }); g.ell(x, y, 74 * sc, 74 * sc, null, 'rgba(110,60,10,.4)', 3); g.ell(x - 36, y - 44, 36, 15, 'rgba(255,245,210,.35)', null, 0, -35) }) }
function msics(g, E) {
  var s = E.s; g.cam(455, 340, 1.18); var cj = E(0, .2, .85) - E(10, .55, .85), tun = E(2, .1, .85), rh = E(5, .2, .9), pro = E(6, .5, .92), del = E(7, .3, .85), ctx = 1 - E(8, .1, .85), ii = E(9, .15, .6), op = E(4, .2, .8);
  g.field(500, 340, 240, { kx: 2.05, ky: 1.62, inside: function () { g.globe({ x: MX, y: MY, r: MR, R: 760, pr: MP, gloss: 0 }) } });
  g.clipEll(MX, MY, MP, MP, function () {
    redglow(g, MX, MY, MP + 3); if (ctx > 0) cortex(g, MX, MY, MP, 1, s === 8 ? 1 - ctx : 0);
    if (s < 6 || s === 6 && pro < .25) nucM(g, MX, MY, 1); if (s < 6) g.ell(MX, MY, MP + 3, MP + 3, 'rgba(225,200,140,.3)');
    if (s >= 9) iol(g, mix(560, MX, ii), MY, 100, mix(0, 60, E(9, .62, .9)), 1, E(9, .16, .22));
    rhexis(g, MX, MY, 116, rh, s === 5);
  });
  if (s === 6 && pro >= .25) nucM(g, MX + 8 * pro, MY + 14 * Math.sin(pro * 6), mix(1, 1.04, pro)); if (s === 7) nucM(g, mix(MX + 8, 640, del), MY, mix(1.04, 1, del), 1 - E(7, .88, .97));
  /* sclera bed */
  if (cj > 0) { var S = arc(MX, MY, MR + 6, MR + 6, -46, 46, 16).concat([[mix(500, 610, cj), MY + 190], [mix(530, 690, cj), MY + 150], [mix(550, 716, cj), MY], [mix(530, 690, cj), MY - 150], [mix(500, 610, cj), MY - 190]]); g.sv(function () { g.shadow(7, 'rgba(90,20,15,.45)', 0, 0); g.raw(S, g.lin(530, 0, 720, 0, ['#eee9e0', '#fdf9f1'])) }); var e = S.slice(16).concat([S[0]]); g.seg(e, 'rgba(150,50,45,.45)', 10); g.seg(e, '#eebdb2', 6);
    g.clip(S, function () { if (s < 1) g.vess(V(171, 700, 260, 170, 130, 2.4, 2), 'rgba(196,48,46,.6)'); if (s === 7 && del > .05) nucM(g, mix(MX + 8, 640, del), MY, mix(1.04, 1, del), .8 * (1 - E(7, .88, .97))) }, false);
    if (tun > 0) { var P = pocketM(tun); g.raw(P, 'rgba(120,165,200,.28)', 'rgba(47,111,159,.55)', 2) }
    if (E(1, .4, .9) > 0) { var f = part(frown(600, 34), 0, E(1, .4, .9)), gap = s === 7 ? 10 * Math.sin(del * Math.PI) : 0; g.line(f, 'rgba(90,50,30,.8)', 6 + gap); g.line(f, '#4c2a1d', 2.5 + gap) }
    if (op > 0) { g.line(arc(MX, MY, 163, 190, -40 * op, 40 * op, 20), PORT, 3.6) } }
  if (s === 7 && del > .45) g.clip([[598, 200], [900, 200], [900, 480], [598, 480]], function () { nucM(g, mix(MX + 8, 640, del), MY, mix(1.04, 1, del), 1 - E(7, .88, .97)) }, false);
  if (E(3, .2, .3)) g.line([[MX + 24, MY - MR + 6], [MX + 52, MY - MR + 11]], PORT, 4);
  var dye = E(3, .35, .5) - E(3, .55, .7) * .85; if (s === 3) { if (dye > 0) g.al(dye, function () { g.ell(MX, MY, 178, 178, 'rgba(40,80,200,.55)') }); } if (s >= 3 && s < 6) g.clipEll(MX, MY, MP, MP, function () { g.al(E(3, .5, .7) * .35, function () { g.ell(MX, MY, MP, MP, 'rgba(50,90,210,.6)') }); if (s === 5) g.al(rh * .25, function () { g.ell(MX, MY, 114, 114, '#e9c778') }) });
  g.gloss(MX, MY, MR);
  if (s === 1 && E.p < .4) { var ca = E(1, .08, .32);[[650, 260], [668, 330], [650, 410]].forEach(function (q, i) { g.al(clamp(ca * 3 - i, 0, 1), function () { g.ell(q[0], q[1], 13, 8, 'rgba(120,80,50,.4)') }) }) }
  /* instruments */
  g.use(E, 0, .15, .8, 'scissors', function (t) { var a = (-46 + 92 * t) * Math.PI / 180; return [MX + Math.cos(a) * 214, MY + Math.sin(a) * 214, -15, Math.abs(Math.sin(t * 15))] });
  g.use(E, 0, .2, .95, 'forceps', function (t) { return [mix(560, 700, t), MY - 60, -42, .05] });
  g.use(E, 1, .06, .34, 'cautery', function (t) { return [mix(650, 664, t), mix(255, 410, t), -20, .5] });
  g.use(E, 1, .4, .92, 'blade', function (t) { var q = SP.along(frown(600, 34), t); return [q[0], q[1], 24] });
  g.use(E, 2, .08, .9, 'crescent', function (t, u) { var q = u * 5 % 1, w = Math.sin(u * 15.7); return [mix(596, mix(596, 486, clamp(u * 1.5, 0, 1)), .5 + .5 * Math.cos(u * 50)), MY + 82 * w, 4 + w * 8] }, { s: 1.4 });
  g.use(E, 3, .1, .3, 'sideport', function (t) { var q = Math.sin(t * Math.PI); return [mix(386, 366, q), mix(116, 180, q), -72] });
  g.use(E, 3, .36, .95, 'cannula', function (t) { return piv([MX + 40, MY - MR + 6], mix(MX + 30, MX - 50, t), mix(MY - 100, MY + 50, t), t) }, { reach: 130, cut: 60, fluid: E.p < .55 ? 'rgba(40,80,200,.8)' : 'rgba(120,185,225,.8)' });
  g.use(E, 4, .1, .9, 'keratome', function (t, u) { var w = u < .3 ? 0 : Math.sin((u - .3) * 9); return [mix(620, 440, Math.min(1, u * 3.4)) + 16 * Math.abs(w), MY + 74 * w, 2 + w * 9] }, { s: 1.45 });
  g.use(E, 5, .06, .22, 'cystitome', function (t) { return piv([600, MY], mix(MX, MX + 84, t), mix(MY, MY - 40, t)) }, { reach: 250, cut: 60 });
  g.use(E, 5, .28, .92, 'forceps', function () { var a = (-30 - 360 * rh + 24) * Math.PI / 180; return piv([600, MY], MX + Math.cos(a) * 82, MY + Math.sin(a) * 82, .02) }, { reach: 160, cut: 200, s: .85 });
  g.use(E, 6, .08, .42, 'bentcannula', function (t) { return piv([600, MY], MX + 108, MY - 20, t) }, { reach: 190, cut: 70 });
  g.use(E, 6, .5, .96, 'smallhook', function (t) { return piv([600, MY], MX + 70 * Math.cos(t * 3), MY + 70 * Math.sin(t * 3)) }, { reach: 250, cut: 60 });
  g.use(E, 7, .1, .9, 'vectis', function (t) { var x = del > 0 ? mix(MX + 8, 640, del) - 60 : mix(420, MX - 50, E(7, .1, .3)); return [x, MY, 0] }, { reach: 190, cut: 100, s: 1.5 });
  g.use(E, 8, .06, .9, 'ia', function () { var u = 1 - ctx, a = u * 6.283, pl = .5 + .5 * Math.cos(E.p * 60); return piv([600, MY], MX + Math.cos(a) * mix(70, 118, pl), MY + Math.sin(a) * mix(70, 118, pl)) }, { reach: 230, cut: 60, s: .9 });
  g.use(E, 9, .12, .6, 'forceps', function () { return [mix(560, MX, ii) + 70, MY + 6, 2, .1] }, { reach: 120, cut: 200 });
  g.use(E, 9, .64, .94, 'smallhook', function (t) { var a = (-30 + 60 * t) * Math.PI / 180; return piv([600, MY], MX + 80 * Math.cos(a), MY + 80 * Math.sin(a)) }, { reach: 230, cut: 60 });
  g.use(E, 10, .06, .32, 'ia', function (t, u) { return piv([600, MY], MX + 50 * Math.cos(u * 9), MY + 50 * Math.sin(u * 9)) }, { reach: 230, cut: 60, s: .9 });
  g.use(E, 10, .38, .52, 'sponge', function () { return [612, MY + 20, 20] });
  g.use(E, 10, .56, .85, 'forceps', function (t) { return [mix(700, 560, t), MY - 40, -30, .05] });
}
var TUN = [[245, 52], [231, 50], [206, 15], [176, -14], [150, -36], [138, -30]];
function msicsSide(g, E) {
  var s = E.s; g.cam(62, 62, 1.2); g.rect(-400, -300, 1000, 800, 0, '#eef3f6');
  var ov = s === 3 ? E(3, .5, .9) : s > 3 && s < 8 ? 1 : s === 9 ? 1 : s === 10 ? 1 - E(10, .06, .32) : 0, rh = E(5, .2, .9), pro = E(6, .5, .92), del = E(7, .3, .85), ctx = 1 - E(8, .1, .85), ii = E(9, .15, .6), t2 = E(1, .4, .9), t3 = E(2, .1, .85), t4 = E(4, .15, .4);
  var np = s < 6 ? [0, BY, 0] : s === 6 ? [mix(0, 10, pro), mix(BY, -10, pro), -14 * Math.sin(pro * 3.1)] : del < .5 ? [mix(10, 150, del * 2), mix(-10, -14, del * 2), mix(0, 25, del * 2)] : [mix(150, 300, del * 2 - 1), mix(-14, 40, del * 2 - 1), mix(25, 48, del * 2 - 1)];
  function nuc() { g.at(np[0], np[1], np[2], 1, function () { g.ell(0, 0, 112, mix(50, 40, Math.max(pro, 0)), g.rad(0, 0, 6, 112, ['#b06a1c', '#d9a54a', '#efdc9f']), 'rgba(120,80,20,.6)', 2); g.ell(0, 0, 70, 26, null, 'rgba(110,60,10,.35)', 2) }) }
  g.antSec({ pupil: 116, ac: ov > 0 ? g.lin(0, -80, 0, 50, ['#a9d9f2', '#8ecbec']) : null, lens: function () { lensS(g, E, { hole: rh, cortex: ctx, iol: E(9, .55, .7), nuc: s < 7 && pro < .3 ? nuc : 0 }) }, over: function () {
    if ((s === 6 && pro >= .3) || (s === 7 && del < .97)) g.al(1 - E(7, .88, .97), nuc);
    if (t2 > 0) { g.line(TUN.slice(0, 2), '#4c2a1d', 5); var w = s === 7 ? 30 * Math.sin(del * Math.PI) * (del > .3 ? 1 : 0) : 0; if (t3 > 0) { g.line(part(TUN.slice(1, 5), 0, t3), 'rgba(47,111,159,.9)', 4) } if (t4 > 0) g.line(TUN.slice(4), 'rgba(47,111,159,.9)', 4) }
    if (s === 9 && ii < 1 && ii > 0) g.at(mix(210, 0, ii), mix(10, BY, ii), mix(40, 0, clamp(ii * 1.5, 0, 1)), 1, function () { g.shape([[-90, 0], [0, -13], [90, 0], [0, 13]], 'rgba(170,220,248,.95)', '#3f7fa6', 2) });
  } });
  var c0 = s === 0 ? E(0, .2, .85) : s === 10 ? 1 - E(10, .55, .85) : 1; g.line([[mix(190, 292, c0), mix(-14, 100, c0)], [mix(240, 300, c0), mix(34, 118, c0)], [308, 170]], '#e9a79c', mix(5, 13, c0));
  g.use(E, 1, .4, .92, 'blade', function () { return [240, 50, -24] }, { s: .7 });
  g.use(E, 2, .08, .9, 'crescent', function (t, u) { var q = SP.along(TUN.slice(1, 5), clamp(t3 - .08 * Math.abs(Math.sin(u * 25)), 0, 1)); return [q[0], q[1], mix(48, 42, t)] }, { s: .6 });
  g.use(E, 3, .36, .95, 'cannula', function (t) { return piv([-184, -18], mix(-110, 30, t), -10, t) }, { reach: 120, cut: 60, s: .72, fluid: E.p < .55 ? 'rgba(40,80,200,.8)' : 0 });
  g.use(E, 4, .1, .9, 'keratome', function (t, u) { var k = Math.min(1, u * 3); return [mix(170, 112, k), mix(-22, -14, k), mix(42, 34, k)] }, { s: .75 });
  g.use(E, 5, .28, .92, 'forceps', function (t) { return piv([190, 0], mix(20, 60, t), 14, .02) }, { reach: 60, cut: 200, s: .5 });
  g.use(E, 6, .08, .42, 'bentcannula', function () { return piv([190, 0], 100, 34, 0) }, { reach: 40, cut: 70, s: .7 });
  g.use(E, 6, .5, .96, 'smallhook', function () { return piv([190, -4], np[0] + 100, np[1] + 12) }, { reach: 60, cut: 60, s: .7 });
  if (s === 7) g.use(E, 7, .1, .9, 'vectis', function () { return [np[0] - 70, np[1] + 42, np[2]] }, { reach: 120, cut: 100, s: .9 });
  g.use(E, 8, .06, .9, 'ia', function () { return piv([196, -2], mix(60, -90, .5 + .5 * Math.sin(E.p * 20)), 58) }, { reach: 160, cut: 60, s: .55 });
}
SP.op('msics', {
  name: 'Manual small-incision surgery (MSICS)', mainTitle: 'Surgeon’s view, turned so the tunnel is on the right', sideTitle: 'The front of the eye in section, tunnel on the right', main: msics, side: msicsSide,
  steps: [
    { t: 'Open the conjunctiva', d: 8, say: 'After the block, cleaning and draping, cut the conjunctiva at the limbus for about 7 to 8 mm and push it back to bare sclera.', pearl: 'Put the tunnel on the steep side of the cornea when you can. It flattens that side.', tools: 'Speculum, Westcott scissors, forceps', ml: [['Bare sclera', 640, 380, 740, 580, .75]], sl: [['Conjunctiva pushed back', 300, 118, 420, 420, .7]] },
    { t: 'Groove', d: 10, say: 'Touch the vessels lightly with cautery. Cut a frown-shaped groove 6 to 7 mm long, 1.5 to 2 mm behind the limbus, half the depth of the sclera.', pearl: 'The frown shape is what keeps the wound from gaping and turning the astigmatism.', trap: 'Heavy cautery. It shrinks the sclera and pulls the wound open.', tools: 'Wet-field cautery, blade, caliper', ml: [['Frown groove', 602, 320, 760, 130, .6], ['Limbus', 535, 340, 420, 580, .6]], sl: [['Half depth', 236, 50, 480, 130, .7]] },
    { t: 'Tunnel', d: 11, say: 'With the crescent, dissect one flat layer forwards, 1 to 1.5 mm into clear cornea. Widen it towards the inside like a funnel.', pearl: 'You should just see the blade through the tissue. Too clear is too shallow. Not visible is too deep.', trap: 'Lifting or dropping the heel of the blade: a buttonhole above, or early entry below.', tools: 'Crescent blade', ml: [['Tunnel, wider inside', 500, 440, 400, 600, .75]], sl: [['Tunnel within the layers', 190, 0, 470, 60, .6]] },
    { t: 'Side port, dye, viscoelastic', d: 10, say: 'Make a side port. Stain the capsule with trypan blue, wash it out and fill the chamber with viscoelastic.', pearl: 'In a white or brown cataract, always stain. You cannot tear what you cannot see.', tools: 'Side-port blade, trypan blue, viscoelastic', ml: [['Side port', 372, 145, 560, 90, .25], ['Stained capsule', 290, 400, 170, 590, .72]], sl: [['Deep chamber', 0, -30, 130, 50, .75]] },
    { t: 'Open the inside', d: 9, say: 'Pass the keratome to the end of the tunnel, tip it down to enter, then widen to both sides. The inner opening is larger than the outer.', pearl: 'Cut while moving in, not while pulling out. This keeps the inner lip clean.', trap: 'A small inner opening. The nucleus will then scrape the cornea or stick.', tools: 'Keratome', ml: [['Inner opening', 492, 340, 400, 600, .75]], sl: [['Entry through clear cornea', 142, -32, 470, 60, .5]] },
    { t: 'Open the capsule', d: 11, say: 'Tear a large round opening, 6 to 7 mm. If a tear is not possible, a can-opener opening also works.', pearl: 'Match the opening to the nucleus. If in doubt, make two small relaxing cuts in the edge.', tools: 'Cystitome, capsule forceps', ml: [['Large opening', 230, 398, 170, 590, .8]], sl: [['Front capsule opened', 0, 14, 130, 50, .85]] },
    { t: 'Bring the nucleus forwards', d: 11, say: 'Inject fluid under the capsule edge until one edge of the nucleus tips up. Then roll it out into the front chamber with a hook.', pearl: 'Put viscoelastic in front of the nucleus, to protect the cornea, and behind it, to push the bag back.', trap: 'Forcing a big nucleus through a small capsule opening. The zonules give way.', tools: 'Hydrodissection cannula, Sinskey hook', ml: [['Nucleus in the front chamber', 300, 300, 200, 110, .8]], sl: [['Nucleus in front of the iris', -40, -14, 150, 50, .85]] },
    { t: 'Deliver the nucleus', d: 12, say: 'Slide the vectis under the nucleus. Press down on the back lip of the wound and draw it out slowly while fluid flows.', pearl: 'Let the fluid and the open wound do the work. Pull only when the nucleus sits in the tunnel.', trap: 'Lifting towards the cornea. You lose endothelial cells with every scrape.', tools: 'Irrigating vectis; fish-hook or viscoexpression are alternatives', ml: [['Vectis under the nucleus', 330, 400, 200, 590, .15, .35], ['Out through the tunnel', 640, 340, 780, 130, .55, .9]], sl: [['Nucleus follows the tunnel', function (E) { var d = E(7, .3, .85); return [mix(10, 280, d), mix(-10, 30, d)] }, 0, 420, 420, .4, .88]] },
    { t: 'Clean the cortex', d: 10, say: 'Wash out loose pieces, then strip the cortex from the edge towards the centre with a two-way cannula.', pearl: 'Use the side port for the cortex right under the tunnel.', tools: 'Simcoe cannula', ml: [['Clear red glow', 300, 390, 170, 590, .85]], sl: [['Clean empty bag', 0, 90, 300, 425, .85]] },
    { t: 'Insert the lens', d: 11, say: 'Slide a rigid 6 mm lens through the tunnel, first loop into the bag, then turn the second loop in.', pearl: 'Lift the outer lip with forceps while the lens passes, so it does not carry the wound edge in.', tools: 'Lens forceps, Sinskey hook', ml: [['Lens in the bag', 330, 340, 190, 120, .7]], sl: [['Lens in the bag', -50, 98, 170, 425, .75]] },
    { t: 'Wash out, check, close', d: 10, say: 'Remove the viscoelastic, give the intracameral antibiotic and firm up the eye. The tunnel closes itself. Lay the conjunctiva back over it.', pearl: 'Press on the back lip. If fluid comes out, put in one 10-0 stitch.', trap: 'Leaving a leaking premature entry unstitched. The iris will find it tonight.', tools: 'Simcoe cannula, sponge, forceps', ml: [['Conjunctiva covers the tunnel', 600, 340, 750, 130, .8]], sl: [['Pressure closes the inner lip', 146, -34, 470, 60, .4]] }
  ],
  compare: { title: 'Light before and after', before: 'The hard, cloudy lens blocks light.', after: 'A clear artificial lens focuses light on the retina.', drawBefore: lensCmp(true), drawAfter: lensCmp(false) }
});
SP.iolTop = iol; SP.redglow = redglow;
})();
