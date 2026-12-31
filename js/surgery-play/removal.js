/* Animated operations: evisceration and enucleation with an implant. Needs core.js. */
(function () {
'use strict';
var mix = SP.mix, clamp = SP.clamp, arc = SP.arc, part = SP.part, V = SP.vessels, RD = Math.PI / 180;
var X = 500, Y = 340, R = 112, GRN = '#5b3aa0'; /* 19 px per mm */
function pol(r, a) { return [X + r * Math.cos(a * RD), Y + r * Math.sin(a * RD)] }
function circ(g, r, a0, a1, col, w) { g.line(arc(X, Y, r, r, a0, a1, 60), col, w) }
function field(g, fn) { g.field(500, 340, 210, { kx: 2.25, ky: 1.68, inside: fn }); g.speculum(500, 340, 205, -1) }
function blind(g) { g.ell(X, Y, R - 3, R - 3, g.rad(X, Y, 10, R, ['rgba(236,236,226,.95)', 'rgba(222,226,220,.85)', 'rgba(200,206,204,.55)'])); g.vess(V(411, X - R, Y + 20, 0, 90, 2.2, 2), 'rgba(196,48,46,.65)'); g.vess(V(417, X + 70, Y - 84, 130, 80, 2, 2), 'rgba(196,48,46,.6)') }
function eyeball(g) { g.globe({ x: X, y: Y, r: R, R: 640, pr: 34, gloss: 0 }); g.al(.5, function () { for (var i = 0; i < 16; i++) { var p = pol(R + 6, i * 22.5); g.vess(V(431 + i, p[0], p[1], i * 22.5, 90, 2, 2), 'rgba(205,40,40,.6)') } }); blind(g) }
/* wound edge of the conjunctiva: k = how far open, c = closed to a line 0..1 */
function wound(g, Ro, c, inside) { var ry = Ro * (1 - c), rx = Ro * (1 + .12 * c); if (Ro <= R + 8 && c === 0) return; g.clipEll(X, Y, rx, Math.max(1, ry), inside); if (c < .98) { g.ell(X, Y, rx, ry, null, 'rgba(150,50,45,.45)', 12); g.ell(X, Y, rx, ry, null, '#eebdb2', 8) } }
function lineSut(g, w, n, t, col) { g.line([[X - w, Y], [X, Y + 3], [X + w, Y]], 'rgba(130,50,45,.8)', 4); for (var i = 0; i < n; i++) { var x = X - w + (i + .5) * 2 * w / n; g.stitch([x, Y - 17], [x, Y + 17], clamp(t * n - i, 0, 1), col, 3) } }
function ball(g, x, y, r, k, wrap) { g.sv(function () { g.shadow(6 + 16 * k, 'rgba(60,20,15,.55)', 0, 4 + 10 * k); g.ell(x, y, r, r, g.rad(x - r * .35, y - r * .4, r * .05, r * 1.05, wrap ? ['#ffffff', '#f6ead9', '#d9bf9f'] : ['#ffffff', '#f2f4f5', '#b9c3c9'])) }); if (wrap) for (var i = 0, q = SP.rng(50); i < 40; i++) { var a = q() * 6.28, d = Math.sqrt(q()) * r * .92; g.ell(x + Math.cos(a) * d, y + Math.sin(a) * d, 2.2, 2.2, 'rgba(150,120,90,.4)') } g.ell(x - r * .36, y - r * .42, r * .16, r * .1, 'rgba(255,255,255,.9)', null, 0, -35) }
function conformer(g, t) { if (t <= 0) return; g.al(t, function () { var y = Y - 60 * (1 - t); g.sv(function () { g.shadow(8, 'rgba(30,20,20,.4)', 0, 4); g.ell(X, y, 210, 165, 'rgba(215,236,246,.4)', 'rgba(110,150,175,.95)', 4) }); g.ell(X, y, 78, 78, 'rgba(255,255,255,.16)', 'rgba(110,150,175,.55)', 2.4); [-130, 130].forEach(function (d) { g.ell(X + d, y, 12, 12, 'rgba(180,60,55,.3)', 'rgba(110,150,175,.95)', 3) }); g.ell(X - 100, y - 70, 40, 18, 'rgba(255,255,255,.65)', null, 0, -28) }) }
/* ================= EVISCERATION ================= */
function evis(g, E) {
  var s = E.s; g.cam(500, 340, 1.06); var pe = E(0, .25, .9), cut = E(1, .2, .7), off = E(1, .75, .95), out = E(2, .15, .9), cl = E(3, .1, .9), rel = E(4, .1, .85), im = E(5, .3, .8), sc = E(6, .05, .3), sct = E(6, .3, .95), cj = E(7, .05, .3), cjt = E(7, .3, .92), Ro = R + 6 + 108 * pe;
  field(g, function () {
    g.globe({ x: X, y: Y, r: R, R: 640, pr: 34, gloss: 0 }); if (s < 2) { g.al(.5, function () { for (var i = 0; i < 16; i++) { var p = pol(R + 6, i * 22.5); g.vess(V(431 + i, p[0], p[1], i * 22.5, 90, 2, 2), 'rgba(205,40,40,.6)') } }) }
    if (s >= 7) { g.ell(X, Y, R * 1.12, R * 1.12, '#f6e9e2'); g.vess(V(441, X - 200, Y - 90, 25, 220, 2.6, 2), 'rgba(200,60,55,.4)'); g.vess(V(447, X + 220, Y + 80, 200, 230, 2.6, 2), 'rgba(200,60,55,.4)') }
    wound(g, Ro, cj, function () {
      g.rect(200, 60, 600, 560, 0, g.rad(X, Y, R, 230, ['#fffaf2', '#f6eee2', '#e6d6c4']));
      if (off < 1 || s < 1) { }
      if (cut > 0 && s >= 1) { /* opening */
        var ry = R * (1 - sc); g.clipEll(X, Y, R * (1 + .15 * sc), Math.max(.5, ry), function () {
          g.rect(X - 150, Y - 150, 300, 300, 0, g.rad(X, Y + 10, 8, R * 1.1, ['#8f8375', '#cfc3b2', '#f3eadc']));
          if (cl < 1 && s < 4) g.al(1 - cl, function () { g.rect(X - 150, Y - 150, 300, 300, 0, 'rgba(96,52,34,.55)'); g.vess(V(451, X - 90, Y - 60, 30, 170, 3, 3), 'rgba(80,30,20,.6)') });
          if (out < 1 && s < 3) g.al(1 - out * .2, function () { var r = R * 1.05 * (1 - out); g.shape([[X - r, Y - r * .3], [X - r * .4, Y - r], [X + r * .6, Y - r * .9], [X + r, Y + r * .1], [X + r * .4, Y + r], [X - r * .7, Y + r * .8]], g.rad(X - 20, Y - 20, 4, r + 10, ['#a5673f', '#6d3a22', '#40200f'])); g.ell(X - r * .15, Y - r * .2, r * .45, r * .38, 'rgba(226,214,170,.5)') });
          if (rel > 0 && s < 6) [45, 225].forEach(function (a) { var p = pol(30, a), q = pol(30 + 76 * rel, a); g.line([p, q], '#7d2c22', 9); g.line([p, q], '#4a120e', 4) });
          if (s >= 5) { if (im > .6) ball(g, X, Y + 6, 168, 0) }
        }); if (sc < 1) g.ell(X, Y, R * (1 + .15 * sc), Math.max(.5, ry), null, 'rgba(255,253,246,.95)', 8), g.ell(X, Y, R * (1 + .15 * sc) - 4, Math.max(.5, ry - 4), null, 'rgba(90,60,45,.45)', 2.4);
        if (sc > .95) lineSut(g, 128, 7, s === 6 ? sct : 1, '#1f7a4b');
      }
      if (s < 1 || cut < 1 || off < 1) g.sv(function (c) { c.translate(260 * off, -190 * off); g.al(1 - off, function () { g.sv(function () { if (off > 0) g.shadow(16, 'rgba(40,20,20,.5)', 0, 10); g.ell(X, Y, R, R, '#cfd4d0') }); blind(g); g.ell(X, Y, R, R, null, 'rgba(120,125,130,.6)', 5) }) });
      if (s === 1 && cut > 0 && off < .1) circ(g, R, -8, -8 - 352 * cut, '#5a1a14', 5);
    });
    if (s >= 7 && cj > .95) lineSut(g, 236, 11, s === 7 ? cjt : 1, GRN);
    if (s >= 8) conformer(g, E(8, .1, .4));
  });
  if (s === 5 && im > 0 && im <= .6) ball(g, X + 200 * (1 - im / .6), mix(Y - 260, Y, im / .6), 168 * mix(1, .75, im / .6), 1);
  g.use(E, 0, .2, .92, 'scissors', function (t) { var p = pol(R + 6, 360 * t - 60); return [p[0], p[1], 20 * Math.sin(t * 6) - 10, Math.abs(Math.sin(t * 26))] }); g.use(E, 0, .15, .95, 'forceps', function (t) { var p = pol(R + 30 + 60 * t, 360 * t - 40); return [p[0], p[1], -40, .05] });
  g.use(E, 1, .06, .2, 'blade', function () { var p = pol(R, -8); return [p[0], p[1], -20] }); g.use(E, 1, .24, .72, 'scissors', function () { var a = -8 - 352 * cut, p = pol(R, a); return [p[0], p[1], 30 * Math.sin(a * RD), Math.abs(Math.sin(cut * 30))] }); g.use(E, 1, .3, .95, 'forceps', function () { return [X + 260 * off + 70, Y - 190 * off - 60, -35, .03] });
  g.use(E, 2, .08, .92, 'scoop', function (t, u) { return [X + 70 * Math.cos(u * 16) * (1 - .3 * u), Y + 60 * Math.sin(u * 16), 20 + 12 * Math.sin(u * 16)] }, { s: 1.7 });
  g.use(E, 3, .06, .92, 'sponge', function (t, u) { return [X + 74 * Math.cos(u * 20), Y + 70 * Math.sin(u * 20), 24] }, { s: 1.3 });
  g.use(E, 4, .06, .9, 'scissors', function () { var i = rel < .5 ? 45 : 225, k = rel * 2 % 1, p = pol(30 + 70 * k, i); return [p[0], p[1], i === 45 ? 40 : -20, Math.abs(Math.sin(rel * 20))] });
  if (s === 5) { g.use(E, 5, .6, .97, 'forceps', function (t) { return [X + 90, Y - 60 + 20 * t, -30, .1] }); g.use(E, 5, .6, .97, 'forceps', function (t) { return [X - 90, Y + 60, 150, .1] }) }
  g.use(E, 6, .28, .95, 'needleholder', function () { var i = sct * 7, x = X - 128 + (Math.floor(Math.min(6.99, i)) + .5) * 256 / 7; return [x, Y - 17 + 34 * (i % 1), -30, i % 1] });
  g.use(E, 7, .3, .92, 'needleholder', function () { var i = cjt * 11, x = X - 236 + (Math.floor(Math.min(10.99, i)) + .5) * 472 / 11; return [x, Y - 17 + 34 * (i % 1), -30, i % 1] });
  g.use(E, 8, .08, .42, 'forceps', function (t) { return [X + 190, Y - 60 * (1 - t) - 20, -20, .05] });
}
/* ================= ENUCLEATION ================= */
var MU = [0, 90, 180, 270];
function strip(g, a, r0, r1, al) { g.al(al == null ? 1 : al, function () { g.at(X, Y, a, 1, function () { var S = [[r0, -46], [r0 + 5, 0], [r0, 46], [r0 + 90, 44], [r1, 48], [r1, -48], [r0 + 90, -44]]; g.sv(function () { g.shadow(6, 'rgba(60,10,10,.45)', 0, 2); g.raw(S, '#b03a32') }); g.clip(S, function () { g.rect(r0 - 5, -60, r1 - r0 + 10, 120, 0, g.lin(0, -46, 0, 46, ['#8f2622', '#cf5a50', '#d2645a', '#86211e'])); for (var i = -5; i <= 5; i++) g.line([[r0, i * 8], [r1, i * 9]], i % 2 ? 'rgba(255,175,155,.4)' : 'rgba(80,8,8,.32)', 2); g.rect(r0 - 5, -60, 44, 120, 0, g.lin(r0, 0, r0 + 38, 0, ['rgba(246,238,224,1)', 'rgba(225,150,135,0)'])) }, false) }) }) }
function enuc(g, E) {
  var s = E.s; g.cam(500, 340, 1); var pe = E(0, .2, .9), hk = E(1, .08, .95), ob = E(2, .1, .9), lift = E(3, .1, .4), cut = E(3, .45, .7), out = E(3, .74, .95), pack = E(4, .1, .3) - E(4, .8, .95), im = E(5, .25, .8), at = E(6, .08, .92), tn = E(7, .05, .25), tt = E(7, .25, .55), cj = E(7, .58, .7), cjt = E(7, .7, .95), Ro = R + 6 + 176 * pe;
  field(g, function () {
    if (s < 1) eyeball(g); else { g.globe({ x: X, y: Y, r: R, R: 640, pr: 30, gloss: 0 }) }
    if (s >= 7) { g.ell(X, Y, R * 1.12, R * 1.12, '#f6e9e2') ; g.vess(V(441, X - 200, Y - 90, 25, 220, 2.6, 2), 'rgba(200,60,55,.4)'); g.vess(V(447, X + 220, Y + 80, 200, 230, 2.6, 2), 'rgba(200,60,55,.4)') }
    var c7 = s >= 7 ? cj : 0; wound(g, Ro, c7, function () {
      g.rect(150, 0, 700, 700, 0, g.rad(X, Y, 20, 300, ['#8d3a32', '#c4776a', '#e2a898', '#ecc3b4']));
      if (s >= 4 && s < 6) { g.ell(X, Y, 190, 180, g.rad(X, Y, 10, 190, ['#5e1f1a', '#96453b', 'rgba(196,119,106,.2)'])) }
      if (s >= 5) { var k = s === 5 ? im : 1; if (k > .6) g.clipEll(X, Y, 215, 205, function () { ball(g, X, Y, 176, 0, 1) }) }
      if (s >= 7 && tn > 0) { var hy = 200 * (1 - tn); g.raw(arc(X, Y, 300, 300, 180, 360, 20).concat(arc(X, Y, 215, Math.max(1, hy), 0, -180, 20)), '#efcbbd', '#c98a7b', 2); g.raw(arc(X, Y, 300, 300, 0, 180, 20).concat(arc(X, Y, 215, Math.max(1, hy), 180, 0, 20)), '#efcbbd', '#c98a7b', 2); if (tn > .95) lineSut(g, 200, 8, s === 7 ? tt : 1, '#1f7a4b') }
      /* globe group */
      if (s < 4 && out < 1) g.sv(function (c) { c.translate(X, Y); c.translate(300 * out, -240 * out - 30 * lift); c.scale(1 + .08 * lift, 1 + .08 * lift); c.translate(-X, -Y); g.al(1 - E(3, .86, .96), function () {
        g.sv(function () { g.shadow(14 + 14 * lift, 'rgba(40,5,5,.6)', 0, 8); g.ell(X, Y, 232, 232, g.rad(X - 60, Y - 70, R, 240, ['#fffdf8', '#f5ecdf', '#d6bfa6'])) }); g.globe({ x: X, y: Y, r: R, R: 150, pr: 30, gloss: 0, conj: 0 }); g.ell(X, Y, 160, 160, null, 'rgba(255,253,248,.9)', 14); blind(g);
        MU.forEach(function (a, i) { var t = clamp(hk * 4 - i, 0, 1); if (t > .9) g.at(X, Y, a, 1, function () { g.line([[208, -42], [204, 0], [208, 42]], '#b98d70', 6) }) }) }) });
      MU.forEach(function (a, i) { var t = clamp(hk * 4 - i, 0, 1), z = clamp(at * 4 - i, 0, 1), r0 = t < .85 ? 204 : 252; if (s >= 6) r0 = mix(252, 116, z); if (s === 7) { if (tn > .5) return; r0 = 116 } if (s > 7) return; if (s < 1) return g.al(E(0, .6, .9), function () { strip(g, a, 204, 420) }); strip(g, a, r0, 420);
        if (t > .3) g.at(X, Y, a, 1, function () { g.line([[r0 + 16, -40], [r0 + 18, 0], [r0 + 16, 40]], GRN, 3); g.ell(r0 + 16, -38, 6, 6, null, GRN, 2.6); g.ell(r0 + 16, 38, 6, 6, null, GRN, 2.6); if (s < 6 || z < .6) { g.line([[r0 + 16, -40], [r0 + 60, -62], [r0 + 120, -58]], GRN, 2.6); g.line([[r0 + 16, 40], [r0 + 60, 62], [r0 + 120, 58]], GRN, 2.6) } else g.stitch([r0 - 6, -14], [r0 - 6, 14], 1, GRN, 3) }) });
      if (s === 2) { [[-128, 'so'], [52, 'io']].forEach(function (q, i) { var t = clamp(ob * 2 - i, 0, 1), p = pol(214, q[0]), d = pol(330, q[0] + 16); g.line([mix2(p, d, t > .7 ? .45 : 0), d], '#8f2622', 22); g.line([mix2(p, d, t > .7 ? .45 : 0), d], '#cf5a50', 15) }) }
      if (s === 4) g.al(pack, function () { g.sv(function () { g.shadow(8, 'rgba(60,10,10,.5)', 0, 3); g.shape([[X - 120, Y - 70], [X - 20, Y - 112], [X + 100, Y - 82], [X + 128, Y + 30], [X + 60, Y + 104], [X - 70, Y + 96], [X - 130, Y + 20]], g.lin(X - 100, Y - 100, X + 100, Y + 100, ['#ffffff', '#ece9e2', '#fbfaf6'])) }); for (var i = 0; i < 8; i++) g.line([[X - 100, Y - 70 + i * 21], [X, Y - 78 + i * 22], [X + 106, Y - 60 + i * 19]], 'rgba(150,145,130,.3)', 2); g.blood(X + 20, Y + 20, 26 * E(4, .3, .7) + .1, .5, 7) });
    });
    if (s >= 7 && cj > .95) lineSut(g, 250, 11, s === 7 ? cjt : 1, GRN);
    if (s >= 8) conformer(g, E(8, .1, .4));
  });
  if (s === 5 && im > 0 && im <= .6) ball(g, X + 200 * (1 - im / .6), mix(Y - 260, Y, im / .6), 176, 1, 1);
  g.use(E, 0, .15, .92, 'scissors', function (t) { var p = pol(R + 6 + 40 * t, 360 * t - 60); return [p[0], p[1], 20 * Math.sin(t * 6) - 10, Math.abs(Math.sin(t * 26))] });
  if (s === 1) { var i = Math.min(3, Math.floor(hk * 4)), f = hk * 4 - i, a = MU[i], p = pol(214, a), q = [[0, 62], [-62, 0], [0, -62], [62, 0]][i]; g.use(E, 1, .06, .96, 'hook', function () { return [p[0] + q[0] * .9, p[1] + q[1] * .9, [90, 180, -90, 0][i]] }, { flip: i === 1 || i === 2 }); if (f < .6) g.use(E, 1, .06, .96, 'needleholder', function () { var z = pol(226, a); return [z[0], z[1], -28, f * 5 % 1] }); else g.use(E, 1, .06, .96, 'scissors', function () { var z = pol(206, a); return [z[0], z[1], -28, Math.abs(Math.sin(f * 20))] }) }
  if (s === 2) { var j = ob < .5 ? 0 : 1; g.use(E, 2, .06, .92, 'smallhook', function () { var z = pol(230, [-128, 52][j]); return [z[0], z[1], [-160, 20][j]] }, { s: 1.3 }); g.use(E, 2, .06, .92, 'scissors', function () { var z = pol(240, [-128, 52][j]); return [z[0], z[1], [-60, 60][j], Math.abs(Math.sin(ob * 30))] }) }
  g.use(E, 3, .06, .96, 'clamp', function () { var z = pol(206, 180); return [z[0] + 300 * out, z[1] - 240 * out - 30 * lift, 200, 0] }); g.use(E, 3, .3, .74, 'scissors', function (t) { return [mix(X + 260, X + 130, Math.min(1, t * 2)), Y + 170 - 60 * Math.min(1, t * 2), 38, cut > 0 && cut < 1 ? .7 * (1 - cut) : .6] }, { s: 1.3 });
  g.use(E, 4, .06, .32, 'forceps', function (t) { return [X + 60, Y - 200 * (1 - t), -40, .02] }); g.use(E, 4, .8, .98, 'cautery', function () { return [X + 10, Y + 20, -25, .5] });
  if (s === 6) { var m = Math.min(3, Math.floor(at * 4)), w = at * 4 - m; g.use(E, 6, .06, .95, 'needleholder', function () { var z = pol(mix(240, 112, clamp(w * 1.6, 0, 1)), MU[m]); return [z[0], z[1], -28, w * 4 % 1] }) }
  if (s === 7) { g.use(E, 7, .26, .56, 'needleholder', function () { var i = tt * 8, x = X - 200 + (Math.floor(Math.min(7.99, i)) + .5) * 50; return [x, Y - 17 + 34 * (i % 1), -30, i % 1] }); g.use(E, 7, .7, .95, 'needleholder', function () { var i = cjt * 11, x = X - 250 + (Math.floor(Math.min(10.99, i)) + .5) * 500 / 11; return [x, Y - 17 + 34 * (i % 1), -30, i % 1] }) }
  g.use(E, 8, .08, .42, 'forceps', function (t) { return [X + 190, Y - 60 * (1 - t) - 20, -20, .05] });
}
function mix2(a, b, t) { return [mix(a[0], b[0], t), mix(a[1], b[1], t)] }
/* ---------- section through the orbit, front on the left ---------- */
var GX = 262, GY = 232, GR = 104;
function on(a, r) { return [GX - r * Math.cos(a * RD), GY - r * Math.sin(a * RD)] } /* 0 = front, + = up */
function orbit(g, o) {
  g.rect(-50, -50, 720, 560, 0, '#eef3f6');
  g.shape([[120, -40], [150, 40], [300, 34], [470, 120], [640, 196], [640, -40]], '#e8dcc3', '#b8a37c', 2); g.shape([[120, 500], [150, 424], [300, 430], [470, 344], [640, 270], [640, 500]], '#e8dcc3', '#b8a37c', 2);
  g.shape([[140, 52], [300, 46], [470, 130], [620, 200], [620, 266], [470, 334], [300, 418], [140, 412], [150, 330], [160, 232], [150, 130]], g.lin(0, 40, 0, 420, ['#f7dfa6', '#f3d28c', '#f7dfa6']));
  /* lids */
  g.shape([[60, -40], [84, 60], [92, 130], [104, 186], [122, 192], [140, 150], [152, 60], [150, -40]], g.lin(70, 0, 150, 0, ['#cf9670', '#e2b08c', '#eec7ac'])); g.shape([[60, 500], [84, 404], [94, 330], [106, 286], [122, 280], [140, 318], [152, 404], [150, 500]], g.lin(70, 0, 150, 0, ['#cf9670', '#e2b08c', '#eec7ac']));
  var nv = o.nerve || 0; if (!o.shell || 1) { var n0 = o.nerve ? o.nerve : GX + GR - 6; g.line([[n0, GY + 4], [470, GY + 8], [620, GY + 2]], '#a98a4c', 26); g.line([[n0, GY + 4], [470, GY + 8], [620, GY + 2]], '#f0dcae', 20); if (o.nerve) g.ell(n0, GY + 4, 4, 11, '#b23a34') }
  [1, -1].forEach(function (k) { var e = o.mus === 'free' ? on(k * 100, GR + 22) : o.mus === 'imp' ? on(k * 62, (o.ir || 78) + 7) : on(k * 66, GR + 5), p = o.mus === 'free' ? [[620, GY - k * 22], [470, GY - k * 76], [360, GY - k * 118], e] : o.mus === 'imp' ? [[620, GY - k * 22], [470, GY - k * 70], [350, GY - k * 100], on(k * 92, (o.ir || 78) + 10), e] : [[620, GY - k * 22], [470, GY - k * 84], [360, GY - k * 112], on(k * 100, GR + 9), e]; g.line(p, '#7c1f1b', 19); g.line(p, '#c24a40', 14); g.line(p.slice(-2), '#f3e8d8', 9) });
  if (o.fn) o.fn(g);
}
function eyeSec(g, o) { /* shell with optional cornea and contents */
  var a = o.co ? 0 : 31, b = o.sew || 0; 
  if (o.cont > 0) g.al(Math.min(1, o.cont * 1.4), function () { g.ell(GX, GY, (GR - 8), GR - 8, g.rad(GX - 20, GY, 6, GR, ['#dcebf0', '#cfdfe4', '#b9ccd0'])); g.ell(GX, GY, GR - 9, GR - 9, null, '#7b3a26', 8); g.ell(GX - 62, GY, 16, 38, '#e2d7a6', '#a08c4d', 2); g.line([on(33, GR - 10), [GX - 84, GY - 16]], '#6d3f1c', 8); g.line([on(-33, GR - 10), [GX - 84, GY + 16]], '#6d3f1c', 8) });
  if (!o.cont && !o.noin) { g.ell(GX, GY, GR - 5, GR - 5, o.dirty > 0 ? 'rgba(150,96,66,' + (.2 + .45 * o.dirty) + ')' : 'rgba(250,240,226,.95)') }
  if (o.inner) o.inner(g);
  var up = [], dn = [], i, st = o.co ? 31 : mix(31, 3, b); for (i = 0; i <= 30; i++) { up.push(on(mix(st, 178, i / 30), GR)); dn.push(on(-mix(st, 178, i / 30), GR)) } [up, dn].forEach(function (p) { g.line(p, '#a99a7c', 13); g.line(p, '#fbf6ea', 9) });
  if (o.rel > 0) { [142, -142].forEach(function (q) { var p = []; for (var k = -9; k <= 9; k += 3) p.push(on(q + k * o.rel, GR)); g.line(p, '#f3d28c', 15) }) }
  if (o.co) g.sv(function (c) { c.translate(-120 * (o.off || 0), -60 * (o.off || 0)); g.al(1 - (o.off || 0), function () { var c0 = on(31, GR), c1 = on(-31, GR); g.line([c0, [GX - 112, GY - 30], [GX - 121, GY], [GX - 112, GY + 30], c1], '#7f9099', 13); g.line([c0, [GX - 112, GY - 30], [GX - 121, GY], [GX - 112, GY + 30], c1], '#e4e6df', 9) }) });
  if (b > .9) g.line([on(12, GR + 6), on(0, GR + 10), on(-12, GR + 6)], '#1f7a4b', 4);
}
function cj(g, k, c) { /* conjunctiva: k open 0..1, c closed over the front */
  if (c > 0) { g.line([[136, 150], [150, mix(120, 160, c)], [mix(196, 140, c), mix(130, 226, c)]], '#d98f86', 9); g.line([[136, 318], [150, mix(344, 306, c)], [mix(196, 140, c), mix(334, 240, c)]], '#d98f86', 9); if (c > .95) g.line([[134, 226], [146, 233], [134, 240]], GRN, 4); return }
  [1, -1].forEach(function (s) { var e = on(s * mix(34, 62, k), GR + mix(5, 16, k)); g.line([[136, GY - s * 82], [152, GY - s * 118], on(s * 64, GR + 20), e], '#d98f86', 8) });
}
function sph(g, r, wrap, dx, al) { g.al(al == null ? 1 : al, function () { g.ell(GX + (dx || 0), GY, r, r, g.rad(GX + (dx || 0) - r * .3, GY - r * .3, 3, r, wrap ? ['#ffffff', '#f3e4cf', '#d9bf9f'] : ['#ffffff', '#eef2f4', '#c3ccd2']), wrap ? '#a58560' : '#8b979f', wrap ? 5 : 2) }) }
function conf(g, t) { if (t > 0) g.al(t, function () { g.line([[128, 164], [126, 200], [122, 233], [126, 268], [128, 302]], '#6fa3c0', 7); g.line([[128, 164], [126, 200], [122, 233], [126, 268], [128, 302]], '#dff0f8', 4) }) }
function evisSide(g, E) {
  var s = E.s, pe = E(0, .25, .9), im = E(5, .3, .8); g.cam(310, 232, 1);
  orbit(g, { fn: function () {
    eyeSec(g, { co: s < 1 || E(1, .75, .95) < 1, off: E(1, .75, .95), cont: s < 2 ? 1 : s === 2 ? 1 - E(2, .15, .9) : 0, dirty: s < 4 ? 1 - E(3, .1, .9) : 0, rel: E(4, .1, .85), sew: E(6, .05, .3), inner: s >= 5 ? function () { sph(g, 84, 0, -190 * (1 - im), clamp(im * 4, 0, 1)) } : 0 });
    if (s === 5 && im < 1 && im > 0) sph(g, 84, 0, -190 * (1 - im), .5); cj(g, pe, E(7, .05, .3)); conf(g, E(8, .1, .4)); } });
  g.use(E, 2, .08, .92, 'scoop', function (t, u) { return [GX + 40 + 40 * Math.cos(u * 16), GY + 50 * Math.sin(u * 16), 180 + 8 * Math.sin(u * 16)] }, { s: 1 }); g.use(E, 3, .06, .92, 'sponge', function (t, u) { return [GX + 60 + 26 * Math.cos(u * 20), GY + 64 * Math.sin(u * 20), 180 + 10 * Math.sin(u * 20)] });
}
function enucSide(g, E) {
  var s = E.s, pe = E(0, .2, .9), cut = E(3, .45, .7), out = E(3, .74, .95), im = E(5, .25, .8), at = E(6, .08, .92), hk = E(1, .08, .95), lift = E(3, .1, .4), free = hk > .6; g.cam(310, 232, 1);
  orbit(g, { nerve: cut >= 1 ? 460 : 0, mus: s >= 6 && at > .5 ? 'imp' : free ? 'free' : 'on', ir: 92, fn: function () {
    if (s < 4 && out < 1) g.sv(function (c) { c.translate(-230 * out - 16 * lift, 0); g.al(1 - E(3, .86, .96), function () { if (cut >= 1) { g.line([[GX + GR - 6, GY + 4], [446, GY + 6]], '#a98a4c', 26); g.line([[GX + GR - 6, GY + 4], [446, GY + 6]], '#f0dcae', 20) } eyeSec(g, { co: 1, cont: 1 }) }) });
    if (s === 4) g.al(E(4, .1, .3) - E(4, .8, .95), function () { g.shape([[170, 180], [240, 150], [320, 170], [350, 236], [318, 300], [230, 312], [172, 280]], '#fbfaf6', '#c9c4b4', 2) });
    if (s >= 5) sph(g, 92, 1, s === 5 ? -190 * (1 - im) : 0, s === 5 ? clamp(im * 4, 0, 1) : 1);
    if (s >= 7) { var t = E(7, .05, .25); g.line([[176, 130], [mix(190, 158, t), mix(140, 226, t)]], '#e8b9a8', 10); g.line([[176, 334], [mix(190, 158, t), mix(326, 240, t)]], '#e8b9a8', 10) }
    cj(g, pe, E(7, .58, .7)); conf(g, E(8, .1, .4)); } });
  g.use(E, 3, .3, .74, 'scissors', function (t) { return [mix(400, 470, Math.min(1, t * 2)), GY + 8, 158, cut > 0 && cut < 1 ? .6 * (1 - cut) : .5] }, { s: .9 });
}
function front(pre) { return function (g) { g.skin(0, 0, 500, 400); var k = g.eyeFront({ x: 250, y: 205, w: 390, med: 1, crease: pre ? .8 : 1.15, pupil: 26, mrd1: pre ? 46 : 62, mrd2: pre ? 56 : 70 }), ap = SP.sample(k.up).concat(SP.sample(k.lo).slice().reverse()); if (pre) g.clip(ap, function () { for (var i = 0; i < 14; i++) { var a = i * 26 * RD; g.vess(V(511 + i, 250 + Math.cos(a) * 84, 205 + Math.sin(a) * 84, i * 26, 90, 2, 2), 'rgba(205,36,36,.7)') } g.ell(250, 205, 76, 76, g.rad(250, 205, 8, 78, ['rgba(240,240,230,.98)', 'rgba(222,226,220,.94)', 'rgba(196,204,204,.85)'])); g.vess(V(531, 176, 215, 0, 70, 2, 2), 'rgba(196,48,46,.75)') }, false) } }
var CMP = { before: 'A blind, painful eye.', after: 'Comfortable, with an artificial eye fitted 6 to 8 weeks later. It moves a little, but it does not see.', drawBefore: front(true), drawAfter: front(false) };
SP.op('evisceration', {
  name: 'Evisceration with implant', mainTitle: 'Front view, eye held open', sideTitle: 'The orbit from the side, front on the left', main: evis, side: evisSide,
  steps: [
    { t: 'Check, then open the conjunctiva', d: 11, say: 'Read the name, the side and the consent aloud, with the mark on the forehead. Then cut the conjunctiva all round the limbus and free Tenon’s layer.', pearl: 'Do an ultrasound first if you cannot see the retina. It must show no mass.', trap: 'Never eviscerate an eye that may hold a tumour. Enucleate it.', tools: 'Speculum, Westcott scissors, forceps', ml: [['Cut all round the limbus', 500, 226, 260, 120, .4], ['Keep the conjunctiva', 690, 420, 840, 580, .7]], sl: [['Muscles stay attached', 330, 116, 460, 50, .3]] },
    { t: 'Remove the cornea', d: 10, say: 'Enter at the limbus with a blade and cut the cornea off with scissors.', pearl: 'Some surgeons keep the cornea and work through a cut in the sclera. Taking it off gives more room to learn.', tools: 'Blade, corneal scissors, toothed forceps', ml: [['Cut at the limbus', 612, 340, 830, 200, .2, .7]], sl: [['Cornea off', 146, 232, 90, 60, .55]] },
    { t: 'Empty the eye', d: 11, say: 'Slide the spoon between the sclera and the brown layer. Free it all round and at the nerve, and take out everything in one piece if you can.', pearl: 'Start at the front, where the ciliary body holds on most firmly.', tools: 'Evisceration spoon', ml: [['Between sclera and uvea', 590, 380, 830, 560, .15, .7]], sl: [['Contents come out', 262, 262, 420, 425, .2, .7]] },
    { t: 'Clean the shell', d: 10, say: 'Remove every bit of brown pigment. Wipe with alcohol on a swab, then rinse well. Stop bleeding at the nerve head.', pearl: 'Send the contents for histology every time.', trap: 'Pigment left behind. It is the tissue behind sympathetic ophthalmia, a very rare inflammation of the other eye.', tools: 'Swabs, absolute alcohol, cautery', ml: [['White, clean sclera', 460, 400, 240, 570, .7]], sl: [['Nothing brown left', 330, 296, 440, 425, .75]] },
    { t: 'Make room', d: 9, say: 'Cut the sclera at the back or in opposite quarters, away from the muscles, so that a larger ball fits.', pearl: 'The sclera must close over the ball without any pull.', tools: 'Stout scissors', ml: [['Relaxing cut', 558, 398, 820, 560, .45], ['Second cut', 442, 282, 220, 130, .85]], sl: [['Cuts at the back', 344, 168, 470, 60, .7]] },
    { t: 'Insert the ball', d: 9, say: 'Try sizers, then put in a ball implant, often 18 to 20 mm in an adult.', pearl: 'A ball that is too small gives a sunken look and a deep upper lid fold.', tools: 'Sizers, implant, introducer', ml: [['Ball inside the shell', 500, 350, 240, 570, .85]], sl: [['Ball fills the space', 262, 232, 440, 425, .85]] },
    { t: 'Close the sclera', d: 11, say: 'Overlap or join the edges of the sclera with strong absorbable sutures, without tension.', pearl: 'If the edges do not meet easily, make the cuts longer or the ball smaller.', trap: 'A tight closure opens later, and the ball comes out.', tools: '5-0 or 6-0 absorbable suture', ml: [['Edges meet without pull', 500, 340, 240, 560, .8]], sl: [['Sclera closed', 156, 232, 90, 60, .7]] },
    { t: 'Close Tenon’s layer and conjunctiva', d: 11, say: 'Close Tenon’s layer first, then the conjunctiva, in separate layers.', pearl: 'Tenon’s layer carries the strength. The conjunctiva only covers.', tools: '6-0 and 7-0 absorbable sutures', ml: [['Two layers', 500, 340, 240, 560, .8]], sl: [['Second and third layer', 142, 232, 90, 60, .6]] },
    { t: 'Conformer and dressing', d: 9, say: 'Put in a clear shell with ointment to keep the pockets open. Pad firmly for a day or two. The artificial eye is fitted after 6 to 8 weeks.', pearl: 'Warn about nausea and pain on the first night, and treat both early.', tools: 'Conformer, ointment, pressure pad', ml: [['Clear conformer', 380, 250, 210, 120, .5]], sl: [['Keeps the pockets open', 126, 200, 100, 60, .5]] }
  ], compare: CMP
});
SP.op('enucleation', {
  name: 'Enucleation with implant', mainTitle: 'Front view, eye held open', sideTitle: 'The orbit from the side, front on the left', main: enuc, side: enucSide,
  steps: [
    { t: 'Check, then open the conjunctiva', d: 11, say: 'Read the name, the side and the consent aloud. Look into the eye once more if you can. Cut the conjunctiva all round and spread between the muscles.', pearl: 'The whole eye comes out, so use this operation when a tumour is known or possible.', trap: 'Removing the wrong eye. Check the mark, the notes and the scan together with the team.', tools: 'Speculum, Westcott and Stevens scissors', ml: [['Cut all round the limbus', 500, 226, 260, 100, .3]], sl: [['Whole eye to be removed', 262, 232, 440, 425, .3]] },
    { t: 'Take the four rectus muscles', d: 15, say: 'Hook each rectus muscle, lock a double-armed suture near its end, and cut it off the eye.', pearl: 'Clip the sutures to the drape in their own directions so you do not mix them up.', trap: 'With a suspected tumour, no traction suture or needle may enter the eye.', tools: 'Muscle hook, 5-0 or 6-0 absorbable suture', ml: [['Muscle held on its suture', 770, 340, 850, 180, .3]], sl: [['Rectus muscles free', 316, 104, 460, 45, .7]] },
    { t: 'Cut the obliques', d: 9, say: 'Find the superior oblique tendon and the inferior oblique, and cut both.', pearl: 'Now turn the eye with a finger. It should spin freely. If not, something still holds it.', tools: 'Small hook, scissors', ml: [['Superior oblique', 330, 140, 200, 80, .15, .5], ['Inferior oblique', 652, 540, 850, 600, .6]] },
    { t: 'Cut the nerve', d: 12, say: 'Lift the eye gently by a muscle stump. Slide curved scissors behind it, feel the nerve like a cord, move back along it and cut in one go.', pearl: 'For retinoblastoma, take a long piece of nerve: at least 10 mm, better 15 mm.', trap: 'Pulling hard on the eye. The heart may slow down: warn the anaesthetist first.', tools: 'Clamp, curved enucleation scissors', ml: [['Scissors behind the eye', 640, 460, 850, 590, .35, .72]], sl: [['Long piece of nerve', 416, 236, 460, 400, .3, .8]] },
    { t: 'Stop the bleeding', d: 9, say: 'Pack the socket and press for 5 to 10 minutes by the clock. Then look at the apex and touch the vessels that remain with cautery.', pearl: 'Check the eye on the table meanwhile: is it whole, and how long is the nerve?', tools: 'Gauze or swab, bipolar cautery', ml: [['Firm pressure', 480, 320, 230, 120, .35, .8]], sl: [['Pack in the socket', 260, 230, 440, 425, .35, .8]] },
    { t: 'Insert the ball', d: 10, say: 'Place an implant deep in the muscle cone, behind the back part of Tenon’s layer. Adults often need 20 to 22 mm including any wrap.', pearl: 'Put it in with a smooth glide. Porous balls catch the tissue and ride forwards.', tools: 'Sizers, implant with or without a wrap', ml: [['Wrapped ball', 500, 340, 230, 120, .85]], sl: [['Deep in the muscle cone', 262, 232, 440, 425, .85]] },
    { t: 'Attach the muscles', d: 12, say: 'Suture each rectus muscle to the front of the wrap or the ball, near where it used to insert.', pearl: 'This gives the artificial eye its movement.', trap: 'Tying the muscles across the front of the ball. They slide, and the ball moves out of place.', tools: 'The sutures already in the muscles', ml: [['Muscle on the wrap', 616, 340, 850, 200, .3]], sl: [['Muscles hold the ball', 208, 142, 420, 45, .6]] },
    { t: 'Close in layers', d: 12, say: 'Close Tenon’s layer with strong buried sutures, then the conjunctiva without tension.', pearl: 'Take many bites of Tenon’s. A ball that shows later nearly always began with a weak layer here.', tools: '5-0 or 6-0, then 7-0 absorbable suture', ml: [['Tenon’s layer first', 500, 340, 230, 560, .3, .56], ['Then conjunctiva', 500, 340, 770, 570, .75]], sl: [['Two separate layers', 150, 232, 90, 60, .7]] },
    { t: 'Conformer, dressing, histology', d: 10, say: 'Put in a conformer and a firm pad. Send the eye, with its nerve, for histology, clearly labelled. The artificial eye is fitted after 6 to 8 weeks.', pearl: 'Prescribe strong safety glasses for the other eye before the patient goes home.', tools: 'Conformer, pressure pad, specimen pot', ml: [['Clear conformer', 380, 250, 210, 120, .5]], sl: [['Keeps the pockets open', 126, 200, 100, 60, .5]] }
  ], compare: CMP
});
})();
