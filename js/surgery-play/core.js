/* RPC Rounds animated operations: player, drawing helpers, instruments and shared eye anatomy.
   Original drawings and code (canvas). Every frame is a pure function of (step, progress), so scrubbing always works.
   Each operation lives in its own file and calls SP.op(id, {...}). Page: SP.mount(element, ['id', ...]). */
var SP = (function () {
'use strict';
var OPS = {}, W = 1000, H = 680, SW = 620, SH = 460;
function clamp(v, a, b) { return v < a ? a : v > b ? b : v }
function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2 }
function mix(a, b, t) { return a + (b - a) * t }
function rng(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 } }
/* ---------- geometry ---------- */
var cacheS = {};
function sample(pts, closed, n) {
  n = n || 14; var k = null;
  if (pts.length < 40) { k = pts.join(';') + closed + n; if (cacheS[k]) return cacheS[k] }
  var o = [], L = pts.length, m = closed ? L : L - 1, i, j;
  if (L === 2 && !closed) { o = []; for (j = 0; j <= n; j++) o.push([mix(pts[0][0], pts[1][0], j / n), mix(pts[0][1], pts[1][1], j / n)]); return o }
  function at(i) { return closed ? pts[(i + L) % L] : pts[clamp(i, 0, L - 1)] }
  for (i = 0; i < m; i++) {
    var a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
    for (j = 0; j < n; j++) {
      var t = j / n, t2 = t * t, t3 = t2 * t;
      o.push([.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3),
              .5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3)]);
    }
  }
  if (!closed) o.push(pts[L - 1].slice());
  if (k) { if (Object.keys(cacheS).length > 900) cacheS = {}; cacheS[k] = o }
  return o;
}
function lens(pts) { var l = [0], i; for (i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return l }
/* point and direction (degrees) a fraction t along a smooth curve */
function along(pts, t) {
  var s = sample(pts), l = lens(s), T = clamp(t, 0, 1) * l[l.length - 1], i = 1;
  while (i < l.length - 1 && l[i] < T) i++;
  var f = (T - l[i - 1]) / ((l[i] - l[i - 1]) || 1), a = s[i - 1], b = s[i];
  return [mix(a[0], b[0], f), mix(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI];
}
function part(pts, t0, t1) {
  var s = sample(pts), l = lens(s), L = l[l.length - 1], o = [], a = along(pts, t0), b = along(pts, t1), i;
  o.push([a[0], a[1]]); for (i = 0; i < s.length; i++) if (l[i] > t0 * L && l[i] < t1 * L) o.push(s[i]); o.push([b[0], b[1]]); return o;
}
function morph(a, b, t) { return a.map(function (p, i) { return [mix(p[0], b[i][0], t), mix(p[1], b[i][1], t)] }) }
function arc(cx, cy, rx, ry, a0, a1, n) { n = n || 24; var o = []; for (var i = 0; i <= n; i++) { var a = mix(a0, a1, i / n) * Math.PI / 180; o.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]) } return o }
/* ---------- drawing wrapper ---------- */
function G(ctx, w, h) { this.c = ctx; this.w = w; this.h = h; this.z = 1; this.tf = [0, 0, 1]; this.fs = 1 }
var P = G.prototype;
P.sv = function (f) { this.c.save(); f.call(this, this.c); this.c.restore() };
P.poly = function (s, closed) { var c = this.c; c.beginPath(); for (var i = 0; i < s.length; i++) i ? c.lineTo(s[i][0], s[i][1]) : c.moveTo(s[i][0], s[i][1]); if (closed) c.closePath() };
P.shape = function (pts, fill, stroke, lw) { this.poly(sample(pts, true), true); this.paint(fill, stroke, lw) };
P.raw = function (pts, fill, stroke, lw) { this.poly(pts, true); this.paint(fill, stroke, lw) };
P.line = function (pts, col, lw, dash) { var c = this.c; this.poly(pts.length > 60 ? pts : sample(pts)); c.strokeStyle = col; c.lineWidth = lw || 2; c.lineCap = 'round'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.stroke(); if (dash) c.setLineDash([]) };
P.seg = function (pts, col, lw) { var c = this.c; this.poly(pts); c.strokeStyle = col; c.lineWidth = lw || 2; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke() };
P.paint = function (fill, stroke, lw) { var c = this.c; if (fill) { c.fillStyle = fill; c.fill() } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.5; c.lineJoin = 'round'; c.stroke() } };
P.ell = function (x, y, rx, ry, fill, stroke, lw, rot) { var c = this.c; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), (rot || 0) * Math.PI / 180, 0, 7); this.paint(fill, stroke, lw) };
P.rect = function (x, y, w, h, r, fill, stroke, lw) { var c = this.c; c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r || 0); else c.rect(x, y, w, h); this.paint(fill, stroke, lw) };
P.lin = function (x0, y0, x1, y1, st) { var q = this.c.createLinearGradient(x0, y0, x1, y1); st.forEach(function (s, i) { Array.isArray(s) ? q.addColorStop(s[0], s[1]) : q.addColorStop(i / (st.length - 1), s) }); return q };
P.rad = function (x, y, r0, r1, st) { var q = this.c.createRadialGradient(x, y, r0, x, y, r1); st.forEach(function (s, i) { Array.isArray(s) ? q.addColorStop(s[0], s[1]) : q.addColorStop(i / (st.length - 1), s) }); return q };
P.clip = function (pts, f, smooth) { var me = this; this.sv(function () { me.poly(smooth === false ? pts : sample(pts, true), true); me.c.clip(); f.call(me, me.c) }) };
P.clipEll = function (x, y, rx, ry, f) { var me = this; this.sv(function (c) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, 7); c.clip(); f.call(me, c) }) };
P.al = function (a, f) { if (a <= .003) return; var me = this; this.sv(function (c) { c.globalAlpha *= clamp(a, 0, 1); f.call(me, c) }) };
P.at = function (x, y, rot, sx, f, sy) { var me = this; this.sv(function (c) { c.translate(x, y); if (rot) c.rotate(rot * Math.PI / 180); c.scale(sx, sy == null ? sx : sy); f.call(me, c) }) };
P.cam = function (x, y, z) { this.z = z; this.tf = [this.w / 2 - x * z, this.h / 2 - y * z, z]; this.c.translate(this.tf[0], this.tf[1]); this.c.scale(z, z) };
P.shadow = function (b, col, dx, dy) { this.c.shadowBlur = b; this.c.shadowColor = col || 'rgba(0,0,0,.35)'; this.c.shadowOffsetX = dx || 0; this.c.shadowOffsetY = dy == null ? b * .4 : dy };
/* noise texture */
var noiseC = null;
P.noise = function (x, y, w, h, a) {
  if (!noiseC) { noiseC = document.createElement('canvas'); noiseC.width = noiseC.height = 220; var k = noiseC.getContext('2d'), r = rng(77), i; for (i = 0; i < 5200; i++) { k.fillStyle = r() < .5 ? 'rgba(60,20,10,' + (r() * .22) + ')' : 'rgba(255,240,225,' + (r() * .2) + ')'; var s = .6 + r() * 1.7; k.fillRect(r() * 220, r() * 220, s, s) } }
  var me = this; this.al(a == null ? .5 : a, function (c) { c.fillStyle = c.createPattern(noiseC, 'repeat'); c.fillRect(x, y, w, h) });
};
/* branching vessels, seeded; list of [points,width] */
var vesC = {};
function vessels(seed, x, y, ang, len, w, depth) {
  var k = [seed, x, y, ang, len, w, depth].join(); if (vesC[k]) return vesC[k];
  var r = rng(seed), o = [];
  (function go(x, y, a, L, w, d) { var p = [[x, y]], n = 6, i; for (i = 0; i < n; i++) { a += (r() - .5) * .55; x += Math.cos(a) * L / n; y += Math.sin(a) * L / n; p.push([x, y]); if (d > 0 && r() < .36) go(x, y, a + (r() < .5 ? -1 : 1) * (.35 + r() * .5), L * (.45 + r() * .3), w * .62, d - 1) } o.push([p, w]) })(x, y, ang * Math.PI / 180, len, w, depth == null ? 2 : depth);
  return vesC[k] = o;
}
P.vess = function (v, col) { var me = this; v.forEach(function (b) { me.line(b[0], col, b[1]) }) };
/* tube with highlight: canal, duct, silicone tube, suture */
P.tube = function (pts, w, col, edge, shine) { if (edge) this.line(pts, edge, w + 2.4); this.line(pts, col, w); if (shine) this.line(pts.map(function (p) { return [p[0] - w * .16, p[1] - w * .18] }), shine, w * .28) };
P.drops = function (pts, n, T, speed, r, col, from, to) { from = from || 0; to = to == null ? 1 : to; for (var i = 0; i < n; i++) { var t = ((i / n + T * speed) % 1 + 1) % 1, q = along(pts, mix(from, to, t)), a = Math.min(1, Math.min(t, 1 - t) * 8); this.al(a, function () { this.ell(q[0], q[1], r, r, col); this.ell(q[0] - r * .3, q[1] - r * .3, r * .35, r * .35, 'rgba(255,255,255,.85)') }) } };
P.blood = function (x, y, r, a, seed) { this.al(a, function () { var q = rng(seed || 5), p = [], i; for (i = 0; i < 9; i++) { var an = i / 9 * 6.283, rr = r * (.7 + q() * .5); p.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]) } this.shape(p, this.rad(x, y, 0, r * 1.2, ['rgba(150,10,16,.95)', 'rgba(170,18,22,.75)'])); this.ell(x - r * .3, y - r * .3, r * .22, r * .12, 'rgba(255,190,180,.55)') }) };
/* interrupted stitch from a to b; t 0..1: pass, then knot */
P.stitch = function (a, b, t, col, w, noTail) {
  if (t <= 0) return; w = w || 2.4; var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = clamp(t / .7, 0, 1), k = clamp((t - .7) / .3, 0, 1);
  this.ell(a[0], a[1], w * .8, w * .8, 'rgba(60,10,10,.5)'); if (q >= 1) this.ell(b[0], b[1], w * .8, w * .8, 'rgba(60,10,10,.5)');
  this.seg([a, [mix(a[0], b[0], q), mix(a[1], b[1], q)]], col, w);
  if (k > 0) { this.ell(m[0], m[1], w * 1.35 * k, w * 1.35 * k, col); if (!noTail) { var dx = (b[1] - a[1]) * .16, dy = -(b[0] - a[0]) * .16; this.seg([m, [m[0] + dx * k + w, m[1] + dy * k - w]], col, w * .8); this.seg([m, [m[0] + dx * k - w, m[1] + dy * k + w * 2]], col, w * .8) } }
};
P.needle = function (x, y, r, rot) { var c = this.c; this.sv(function () { c.translate(x, y); c.rotate((rot || 0) * Math.PI / 180); c.beginPath(); c.arc(0, 0, r, Math.PI * .95, Math.PI * 1.95); c.strokeStyle = '#5c6670'; c.lineWidth = r * .2; c.lineCap = 'round'; c.stroke(); c.strokeStyle = '#e4e9ee'; c.lineWidth = r * .07; c.stroke() }) };
/* ---------- instruments: tip at 0,0; shaft runs along +x ---------- */
function metal(g, h, dark) { return g.lin(0, -h, 0, h, dark ? ['#8d979f', '#dfe5ea', '#9aa4ad', '#4d565e'] : ['#aab4bc', '#ffffff', '#c3ccd3', '#6d7780']) }
function rod(g, x0, x1, h, h1, dark) { g.raw([[x0, -h], [x1, -(h1 || h)], [x1, h1 || h], [x0, h]], metal(g, Math.max(h, h1 || h), dark), 'rgba(40,50,60,.55)', .8) }
function grip(g, x0, x1, h, col) { g.rect(x0, -h, x1 - x0, h * 2, h * .5, col ? g.lin(0, -h, 0, h, col) : metal(g, h)); for (var x = x0 + 14; x < Math.min(x1 - 6, x0 + 120); x += 8) g.seg([[x, -h * .8], [x, h * .8]], 'rgba(40,50,60,.28)', 1.4) }
var TOOLS = {
  blade: function (g) { rod(g, 34, 120, 5, 7); g.shape([[0, 0], [10, -9], [30, -11], [46, -8], [46, 7], [24, 7], [8, 5]], g.lin(0, -10, 0, 8, ['#f6f9fb', '#b9c4cc', '#eef2f5']), '#6b7680', 1); grip(g, 90, 760, 9) },
  crescent: function (g) { g.shape([[0, 0], [5, -10], [20, -13], [34, -5], [34, 5], [20, 13], [5, 10]], g.lin(0, -12, 0, 12, ['#fff', '#b7c2ca', '#eef2f5']), '#6b7680', 1); rod(g, 32, 90, 4, 5); grip(g, 84, 760, 9, ['#4a86c8', '#8fbbe8', '#2d5f98']) },
  keratome: function (g) { g.raw([[0, 0], [30, -17], [56, -17], [66, -5], [66, 5], [56, 17], [30, 17]], g.lin(0, -16, 0, 16, ['#fff', '#b7c2ca', '#eef2f5']), '#6b7680', 1); rod(g, 62, 110, 4, 5); grip(g, 104, 760, 9, ['#d98a2b', '#f5c27a', '#a8631a']) },
  sideport: function (g) { g.raw([[0, 0], [44, -8], [52, -5], [52, 5], [44, 5]], g.lin(0, -8, 0, 6, ['#fff', '#b7c2ca', '#eef2f5']), '#6b7680', 1); rod(g, 48, 90, 4, 5); grip(g, 84, 760, 8, ['#4a86c8', '#8fbbe8', '#2d5f98']) },
  forceps: function (g, s) { var o = 3 + (s == null ? .3 : s) * 13; [1, -1].forEach(function (k) { g.raw([[0, k * o], [3, k * (o + 2.5)], [70, k * (o * .8 + 7)], [230, k * 13], [760, k * 10], [760, k * 3], [230, k * 5], [70, k * (o * .8 + 1)], [8, k * (o - 1)]], metal(g, 14), 'rgba(40,50,60,.6)', .8); g.seg([[0, k * o], [2, k * (o - 3)]], '#59636c', 2) }) },
  scissors: function (g, s) { var a = (s == null ? .4 : s) * 15; [1, -1].forEach(function (k) { g.at(84, 0, k * a, 1, function () { g.shape([[-84, k * -1], [-50, k * -8], [0, k * -7], [30, k * 4], [30, k * 9], [0, k * 5], [-50, k * 1]], metal(g, 9), 'rgba(40,50,60,.65)', .9); g.at(0, 0, -k * a * 1.6, 1, function () { g.raw([[0, -4], [320, -k * 14 - 4], [320, -k * 14 + 4], [0, 4]], metal(g, 6), 'rgba(40,50,60,.55)', .8) }) }) }); g.ell(84, 0, 5, 5, '#dfe5ea', '#59636c', 1.2) },
  needleholder: function (g, s) { g.needle(-3, 13, 15, (s || 0) * 150 - 40); rod(g, 0, 46, 3.5, 6); [1, -1].forEach(function (k) { g.raw([[46, k * 1], [140, k * 11], [760, k * 13], [760, k * 5], [140, k * 4]], metal(g, 12), 'rgba(40,50,60,.6)', .8) }); g.ell(52, 0, 5.5, 5.5, '#dfe5ea', '#59636c', 1.2) },
  elevator: function (g) { g.shape([[0, 0], [4, -7], [26, -8], [60, -4], [60, 4], [26, 8], [4, 7]], metal(g, 8), '#5f6a73', 1); rod(g, 56, 120, 4, 5); grip(g, 116, 760, 8) },
  kerrison: function (g, s) { var o = (s == null ? .5 : s) * 15; rod(g, 6, 520, 4, 5); g.raw([[-2, 5], [-2, -9], [3, -9], [3, 2], [40, 2], [40, 6]], metal(g, 8), '#5f6a73', 1); g.raw([[4 + o, -8], [520, -9], [520, -3], [4 + o, -2]], metal(g, 8, 1), '#5f6a73', 1); g.raw([[510, -9], [545, -9], [660, 60], [620, 80], [520, 6]], metal(g, 20), '#5f6a73', 1) },
  probe: function (g) { rod(g, 0, 330, 2.6, 2.6); g.ell(0, 0, 3.2, 3.2, '#e9eef2', '#6b7680', .8); g.rect(150, -13, 46, 26, 6, metal(g, 13), '#6b7680', 1) },
  longprobe: function (g) { rod(g, 0, 560, 2.8, 2.8); g.ell(0, 0, 3.4, 3.4, '#e9eef2', '#6b7680', .8); g.rect(330, -14, 50, 28, 6, metal(g, 14), '#6b7680', 1) },
  cannula: function (g, s, o) { rod(g, 0, 92, 2.6, 3); g.raw([[88, -5], [112, -9], [112, 9], [88, 5]], g.lin(0, -9, 0, 9, ['#f1d9a0', '#fff6dd', '#c79d45']), '#8d6b28', 1); g.rect(110, -15, 220, 30, 5, 'rgba(225,238,248,.82)', '#8aa0b4', 1.2); g.rect(114, -12, 120 * (1 - .6 * (s || 0)), 24, 3, (o && o.fluid) || 'rgba(120,185,235,.7)'); g.rect(330, -20, 7, 40, 2, '#cfdbe6', '#8aa0b4', 1); g.rect(114 + 120 * (1 - .6 * (s || 0)), -4, 300, 8, 2, '#dfe8f0', '#8aa0b4', 1) },
  bentcannula: function (g, s, o) { g.line([[0, 0], [14, -3], [34, -5], [60, 0], [92, 0]], '#66717b', 6); g.line([[0, 0], [14, -3], [34, -5], [60, 0], [92, 0]], '#e6ebef', 3); g.at(0, 0, 0, 1, function () { g.raw([[88, -5], [112, -9], [112, 9], [88, 5]], g.lin(0, -9, 0, 9, ['#a7c8ea', '#eef6fd', '#5c8fc0']), '#3b6796', 1); g.rect(110, -15, 220, 30, 5, 'rgba(225,238,248,.82)', '#8aa0b4', 1.2); g.rect(114, -12, 120 * (1 - .6 * (s || 0)), 24, 3, (o && o.fluid) || 'rgba(120,185,235,.7)'); g.rect(114 + 120 * (1 - .6 * (s || 0)), -4, 300, 8, 2, '#dfe8f0', '#8aa0b4', 1) }) },
  cystitome: function (g) { g.line([[4, 7], [0, 0], [12, -3], [40, -2], [92, 0]], '#59636c', 5); g.line([[4, 7], [0, 0], [12, -3], [40, -2], [92, 0]], '#e6ebef', 2.2); g.raw([[88, -5], [112, -9], [112, 9], [88, 5]], g.lin(0, -9, 0, 9, ['#c9b6e6', '#f4eefc', '#7f62ac']), '#5f4590', 1); g.rect(110, -13, 650, 26, 5, 'rgba(225,238,248,.85)', '#8aa0b4', 1.2) },
  phaco: function (g, s) { g.raw([[26, -12], [104, -14], [104, 14], [26, 12]], g.lin(0, -14, 0, 14, ['rgba(90,170,215,.75)', 'rgba(205,238,250,.8)', 'rgba(50,130,180,.75)']), '#2c7096', 1); g.raw([[0, -7], [16, 7], [60, 7], [60, -7]], metal(g, 7), '#4d565e', 1); if (s) for (var i = 0; i < 3; i++) g.ell(-3, 0, 8 + i * 6, 10 + i * 7, null, 'rgba(160,225,255,' + (.55 - i * .16) * s + ')', 2); g.raw([[104, -16], [130, -24], [760, -26], [760, 26], [130, 24], [104, 16]], g.lin(0, -26, 0, 26, ['#7a8791', '#e8edf1', '#8a96a0', '#49535c']), '#3c464f', 1) },
  ia: function (g) { rod(g, 0, 90, 7, 8); g.ell(2, 0, 6, 7, '#dbe2e8', '#5f6a73', 1); g.ell(14, -2, 3, 2.4, '#1d252c'); g.raw([[88, -10], [120, -18], [760, -20], [760, 20], [120, 18], [88, 10]], g.lin(0, -20, 0, 20, ['#7a8791', '#e8edf1', '#8a96a0', '#49535c']), '#3c464f', 1) },
  chopper: function (g) { g.line([[0, 12], [0, 0], [50, -4], [100, 0]], '#59636c', 6); g.line([[0, 12], [0, 0], [50, -4], [100, 0]], '#e6ebef', 3); grip(g, 96, 760, 8) },
  spatula: function (g) { rod(g, 0, 100, 3.4, 4); g.ell(1, 0, 4, 4.4, '#e6ebef', '#6b7680', 1); grip(g, 96, 760, 8) },
  hook: function (g) { g.line([[0, 40], [0, 6], [8, 0], [40, 0], [110, 0]], '#59636c', 8); g.line([[0, 40], [0, 6], [8, 0], [40, 0], [110, 0]], '#eef2f5', 4.6); grip(g, 104, 760, 9) },
  smallhook: function (g) { g.line([[4, 14], [-4, 10], [0, 0], [24, -2], [110, 0]], '#59636c', 6); g.line([[4, 14], [-4, 10], [0, 0], [24, -2], [110, 0]], '#eef2f5', 3); grip(g, 104, 760, 8) },
  cautery: function (g, s) { g.raw([[0, -2], [40, -4], [70, -9], [760, -12], [760, -2], [70, -1], [40, -1]], metal(g, 10), '#4d565e', .8); g.raw([[0, 2], [40, 4], [70, 9], [760, 12], [760, 2], [70, 1], [40, 1]], metal(g, 10), '#4d565e', .8); g.rect(160, -15, 600, 30, 8, 'rgba(25,90,160,.92)'); if (s) { g.ell(-2, 0, 11, 11, g.rad(-2, 0, 0, 11, ['rgba(255,250,200,.95)', 'rgba(255,170,60,0)'])) } },
  sponge: function (g, s, o) { g.raw([[0, 0], [46, -17], [56, -13], [56, 13], [46, 17]], (o && o.col) || '#fbfaf3', '#c6c0a8', 1.2); g.rect(54, -4, 706, 8, 3, g.lin(0, -4, 0, 4, ['#fff', '#cfd8e0']), '#9fb0bf', .8) },
  caliper: function (g, s) { var o = (s == null ? 40 : s) / 2; [1, -1].forEach(function (k) { g.raw([[0, k * o], [4, k * (o + 4)], [120, k * 22], [300, k * 9], [300, k * 2], [120, k * 13], [6, k * (o - 1)]], metal(g, 20), '#4d565e', .9) }); g.rect(290, -11, 470, 22, 6, metal(g, 11), '#4d565e', 1) },
  cutter: function (g, s) { rod(g, 0, 160, 4.4, 4.4); g.ell(0, 0, 3, 4.4, '#e6ebef', '#6b7680', .8); g.rect(6, -4.4, 9, 5, 1, '#141a20'); if (s) g.rect(6, -4.4, 5 + 4 * Math.abs(Math.sin((s || 0) * 60)), 5, 1, '#9fb0bf'); g.raw([[158, -8], [180, -18], [760, -20], [760, 20], [180, 18], [158, 8]], g.lin(0, -20, 0, 20, ['#2b6fae', '#a5cff2', '#1f5385']), '#1b456e', 1) },
  light: function (g, s) { rod(g, 0, 170, 4, 4); g.ell(0, 0, 4, 4, '#fffbe0', '#c9b458', .8); g.raw([[168, -8], [184, -14], [760, -15], [760, 15], [184, 14], [168, 8]], g.lin(0, -15, 0, 15, ['#c9a227', '#fbe9a6', '#94741a']), '#7b6016', 1) },
  laser: function (g, s) { rod(g, 0, 170, 4, 4); if (s) g.ell(-3, 0, 14, 14, g.rad(-3, 0, 0, 14, ['rgba(200,255,200,1)', 'rgba(60,230,90,.6)', 'rgba(60,230,90,0)'])); g.raw([[168, -8], [184, -14], [760, -15], [760, 15], [184, 14], [168, 8]], g.lin(0, -15, 0, 15, ['#2f8f4e', '#aee5bd', '#1f6636']), '#19512b', 1) },
  trocar: function (g) { g.raw([[0, 0], [16, -4], [54, -4], [54, 4], [16, 4]], metal(g, 4), '#4d565e', .8); g.rect(50, -10, 14, 20, 3, '#3d87c9', '#1f5385', 1); g.rect(64, -13, 700, 26, 7, g.lin(0, -13, 0, 13, ['#e9eef2', '#fff', '#aeb9c2']), '#7b8791', 1) },
  injector: function (g, s) { g.raw([[0, -9], [6, -11], [70, -13], [92, -20], [92, 20], [70, 13], [6, 11], [0, 9]], 'rgba(190,220,240,.7)', '#5b87ab', 1.4); g.rect(92, -20, 260, 40, 6, g.lin(0, -20, 0, 20, ['#5d97cf', '#c4def5', '#35689b']), '#28527c', 1); g.rect(20 + 200 * (1 - (s || 0)), -4, 400, 8, 2, '#e9eef2', '#7b8791', 1) },
  suction: function (g) { rod(g, 0, 200, 6, 7); g.ell(0, 0, 3, 6, '#27313a', '#cfd8df', 1.5); g.rect(196, -13, 564, 26, 8, metal(g, 13), '#6b7680', 1) },
  marker: function (g) { g.raw([[0, 0], [14, -5], [30, -8], [30, 8], [14, 5]], '#3a2b8f'); g.rect(28, -11, 730, 22, 6, g.lin(0, -11, 0, 11, ['#e8e8f4', '#ffffff', '#b8b8cf']), '#8787a8', 1); g.rect(70, -11, 60, 22, 0, '#4b3bb0') },
  retractor: function (g) { [-15, -5, 5, 15].forEach(function (y) { g.line([[8, y + 3], [-4, y], [6, y - 1], [34, y * .7]], '#59636c', 5); g.line([[8, y + 3], [-4, y], [6, y - 1], [34, y * .7]], '#eef2f5', 2.6) }); g.raw([[30, -13], [60, -5], [760, -7], [760, 7], [60, 5], [30, 13]], metal(g, 11), '#5f6a73', 1) },
  punch: function (g, s) { var o = (s == null ? .5 : s) * 13; rod(g, 4, 120, 4, 5); g.raw([[-2, -7], [2, -7], [2, 6], [-2, 6]], metal(g, 7), '#4d565e', 1); g.rect(2, -1.5, 12, 3, 1, '#9aa4ad'); g.raw([[3 + o, -6], [30, -6], [30, 6], [3 + o, 6]], metal(g, 6), '#4d565e', 1); grip(g, 116, 760, 9) },
  vectis: function (g) { g.shape([[0, 0], [8, -19], [34, -22], [58, -9], [66, 0], [58, 9], [34, 22], [8, 19]], null, '#59636c', 6.5); g.shape([[0, 0], [8, -19], [34, -22], [58, -9], [66, 0], [58, 9], [34, 22], [8, 19]], null, '#eef2f5', 3.4); rod(g, 64, 130, 3.4, 4.5); grip(g, 126, 760, 8) },
  scoop: function (g) { g.shape([[0, 0], [6, -14], [30, -17], [56, -5], [56, 5], [30, 17], [6, 14]], g.rad(24, 0, 2, 26, ['#7d8891', '#dfe5ea', '#f7fafc']), '#59636c', 1.4); rod(g, 54, 130, 4, 5); grip(g, 126, 760, 9) },
  clamp: function (g, s) { var o = (s || 0) * 14; [1, -1].forEach(function (k) { g.raw([[0, k * (1 + o)], [2, k * (5 + o)], [74, k * 9], [760, k * 15], [760, k * 7], [74, k * 2]], metal(g, 14), '#4d565e', .9) }); g.ell(74, 0, 5.5, 5.5, '#dfe5ea', '#59636c', 1.2) }
};
/* use an instrument in step k from progress a to b. at: function(t)->[x,y,angle,state] (t eased, same curve as E(k,a,b)) or keyframes [[t,x,y,angle,state],...] */
P.use = function (E, k, a, b, name, at, opt) {
  if (E.s !== k) return; opt = opt || {}; var p = E.p, sl = opt.slide || .07, o = 0;
  if (p < a - sl || p > b + sl) return;
  var t = clamp((p - a) / (b - a), 0, 1), q;
  if (typeof at === 'function') q = at(ease(t), t);
  else { var i = 0; while (i < at.length - 2 && t > at[i + 1][0]) i++; var u = at[i], v = at[i + 1] || at[i], f = ease(clamp((t - u[0]) / ((v[0] - u[0]) || 1), 0, 1)); q = [1, 2, 3, 4].map(function (j) { return mix(u[j] || 0, v[j] == null ? (u[j] || 0) : v[j], f) }) }
  if (p < a) o = (a - p) / sl; else if (p > b) o = (p - b) / sl;
  o = o * o; var s = (opt.s || 1) / this.z, d = o * 520 * s, r = (q[2] || 0) * Math.PI / 180;
  var me = this;
  this.al(1 - o * .9, function (c) { me.at(q[0] + Math.cos(r) * d, q[1] + Math.sin(r) * d, q[2] || 0, s, function () { if (opt.flip) c.scale(1, -1); me.sv(function () { me.al(.26, function () { c.translate(7 * Math.sin(r) + 5, 9 * Math.cos(r) + 6); c.fillStyle = '#1a0d08'; name === 'needle' || me.raw([[4, -3], [90, -6], [760, -12], [760, 12], [90, 6], [4, 3]], '#1a0d08') }) }); if (opt.reach) { var K = opt.cut || 80, L = opt.reach, dr = function () { TOOLS[name](me, q[3], opt) }, cl = function (x, w) { c.beginPath(); c.rect(x, -90, w, 180); c.clip() };
    me.sv(function () { cl(-90, K + 90); dr() }); me.sv(function () { c.translate(L, 0); cl(K, 2400); dr() }); me.sv(function () { cl(K - .5, L + 1); c.translate(K - (K - 2) * L / 2, 0); c.scale(L / 2, 1); dr() });
  } else TOOLS[name](me, q[3], opt) }) });
};
/* ---------- shared anatomy ---------- */
var SKIN = ['#d9a683', '#c98f6b', '#b57a57'];
P.skin = function (x, y, w, h) { this.rect(x, y, w, h, 0, this.lin(x, y, x + w * .5, y + h, ['#dcaa87', '#cc9370', '#b97f5c'])); this.noise(x, y, w, h, .5) };
/* front view of an eye with lids. o: x,y centre; w fissure width; med +1 if the nose is on the right; mrd1, mrd2 as px; gx,gy gaze; lash; closed 0..1 */
P.eyeFront = function (o) {
  var g = this, w = o.w, m = o.med || 1, u = o.mrd1 == null ? w * .17 : o.mrd1, l = o.mrd2 == null ? w * .19 : o.mrd2, X = o.x, Y = o.y;
  function q(a) { return a.map(function (p) { return [X + p[0] * w * m, Y + p[1]] }) }
  var peak = o.peak || 0;
  var up = o.up || q([[-.5, -w * .015], [-.36, -u * .62], [-.18, -u * .95], [0 + peak, -u * 1.02], [.2, -u * .8], [.36, -u * .38 + 3], [.45, w * .012], [.5, w * .05]]);
  var lo = o.lo || q([[-.5, -w * .015], [-.38, l * .52], [-.2, l * .92], [0, l * 1.02], [.2, l * .9], [.35, l * .6], [.44, l * .4], [.5, w * .05]]);
  var ap = sample(up).concat(sample(lo).slice().reverse());
  if (o.crease !== 0) { var cr = up.slice(0, 7).map(function (p, i) { return [p[0], p[1] - w * (.035 + .085 * Math.sin((i + .3) / 6.6 * Math.PI)) * (o.crease || 1)] }); g.line(cr, 'rgba(105,55,32,.55)', w * .009); g.line(cr.map(function (p) { return [p[0], p[1] - w * .012] }), 'rgba(255,220,190,.22)', w * .012) }
  g.sv(function (c) { g.shadow(w * .03, 'rgba(70,25,10,.55)', 0, 0); g.raw(ap, '#f3e9e2') });
  g.clip(ap, function () {
    var gx = X + (o.gx || 0), gy = Y + (o.gy || 0), R = w * .2;
    g.rect(X - w, Y - w, w * 2, w * 2, 0, g.rad(X, Y, w * .1, w * .55, ['#fdfaf7', '#f3ece6', '#d9c6bb']));
    g.vess(vessels(11, X - w * .47 * m, Y, m > 0 ? 0 : 180, w * .2, 1.1, 2), 'rgba(200,60,55,.35)'); g.vess(vessels(23, X + w * .4 * m, Y + 4, m > 0 ? 180 : 0, w * .16, 1.1, 2), 'rgba(200,60,55,.4)');
    g.iris(gx, gy, R, o.pupil || R * .34);
    if (o.tear) { g.al(o.tear, function () { g.line(lo.slice(1, 7).map(function (p) { return [p[0], p[1] - w * .012] }), 'rgba(150,205,245,.9)', w * .03); g.line(lo.slice(1, 7).map(function (p) { return [p[0], p[1] - w * .02] }), 'rgba(255,255,255,.8)', w * .007) }) }
    g.shape(q([[.4, -w * .002], [.45, -w * .014], [.49, w * .03], [.47, w * .055], [.42, w * .045]]), g.rad(X + .45 * w * m, Y + w * .02, 0, w * .05, ['#f0a29a', '#cf6f69']));
    g.line(up, 'rgba(90,40,30,.35)', w * .035);
  }, false);
  g.line(up, '#a86f58', w * .016); g.line(lo, '#e7b7a2', w * .02); g.line(lo.map(function (p) { return [p[0], p[1] + w * .011] }), '#a9735a', w * .005);
  if (o.red) g.al(o.red, function () { var d = o.redW || w * .05, L = sample(lo).filter(function (p, i, A) { return i > A.length * .06 && i < A.length * .9 }), B = L.map(function (p, i) { return [p[0], p[1] + d * Math.sin(i / (L.length - 1) * Math.PI)] }); g.raw(L.concat(B.slice().reverse()), g.lin(0, Y + l * .6, 0, Y + l + d, ['#f0b0a4', '#d8594f', '#c9473f'])); g.line(B, '#e9b8a4', w * .018); g.line(L, 'rgba(255,225,215,.7)', w * .006); lo = B.length ? B : lo });
  if (o.lash !== 0) {
    var i, a, s = sample(up), n = s.length; for (i = 4; i < n * .8; i += 3) { a = (i / n - .42) * 1.9 * m; g.line([s[i], [s[i][0] + Math.sin(a) * w * .03, s[i][1] - w * .035], [s[i][0] + Math.sin(a) * w * .075, s[i][1] - w * .06]], '#23130d', w * .0055) }
    if (o.lashLo !== 0) s = sample(lo), n = s.length; else n = 0; for (i = Math.round(n * .08); i < n * .76; i += Math.max(1, Math.round(n / 20))) { a = (i / n - .42) * 1.8 * m; g.line([s[i], [s[i][0] + Math.sin(a) * w * .03, s[i][1] + w * .032]], 'rgba(35,19,13,.8)', w * .0036) }
  }
  if (o.puncta) { var pu = up[6], pl = lo[6]; [[pu, -1], [pl, 1]].forEach(function (z) { g.ell(z[0][0], z[0][1] + z[1] * w * .004, w * .009, w * .007, '#5e1f1a', '#efc0ad', w * .004) }) }
  return { up: up, lo: lo };
};
P.iris = function (x, y, R, pr, o) {
  o = o || {}; var g = this, c = this.c, i, n = 64;
  g.ell(x, y, R * 1.03, R * 1.03, 'rgba(70,60,60,.5)');
  g.ell(x, y, R, R, g.rad(x, y, pr, R, o.col || ['#5a3214', '#8a5427', '#6b3d1b', '#2f1a0c']));
  var r = rng(9); for (i = 0; i < n; i++) { var a = i / n * 6.283 + r() * .05, r1 = pr * 1.08, r2 = R * (.8 + r() * .16); c.beginPath(); c.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); c.lineTo(x + Math.cos(a + .03) * r2, y + Math.sin(a + .03) * r2); c.strokeStyle = r() < .5 ? 'rgba(225,165,95,.32)' : 'rgba(30,12,4,.35)'; c.lineWidth = R * .014; c.stroke() }
  g.ell(x, y, mix(pr, R, .28), mix(pr, R, .28), null, 'rgba(230,170,100,.35)', R * .02);
  g.ell(x, y, pr, pr, o.pup || '#0a0708');
  if (o.gloss !== 0) { g.ell(x - R * .3, y - R * .34, R * .17, R * .12, 'rgba(255,255,255,.85)', null, 0, -35); g.ell(x + R * .3, y + R * .36, R * .07, R * .05, 'rgba(255,255,255,.4)') }
};
/* microscope view of the globe. o: x,y; r corneal radius; pr pupil; R scleral radius shown; conj 0..1; red reflex */
P.globe = function (o) {
  var g = this, x = o.x, y = o.y, r = o.r, R = o.R || r * 2.05, i;
  g.sv(function () { g.shadow(18, 'rgba(40,10,5,.6)', 0, 0); g.ell(x, y, R, R, '#efe5de') });
  g.ell(x, y, R, R, g.rad(x - r * .3, y - r * .4, r * .6, R, ['#fffdfb', '#f7efe9', '#ead9ce', '#c9a999']));
  if (o.conj !== 0) g.al(o.conj == null ? .9 : o.conj, function () { for (i = 0; i < 12; i++) { var a = i * 30 + 13, q = a * Math.PI / 180; g.vess(vessels(31 + i * 17, x + Math.cos(q) * R * .97, y + Math.sin(q) * R * .97, a + 180, (R - r) * .92, r * .014, 2), 'rgba(196,48,46,.42)') } });
  g.ell(x, y, r * 1.07, r * 1.07, g.rad(x, y, r * .93, r * 1.07, ['rgba(110,125,140,.55)', 'rgba(170,175,185,.4)', 'rgba(230,225,220,0)']));
  if (o.iris !== 0) g.iris(x, y, r * .97, o.pr || r * .34, { col: o.icol, pup: o.pup, gloss: 0 });
  if (o.gloss !== 0) g.gloss(x, y, r);
};
P.gloss = function (x, y, r) { this.ell(x - r * .36, y - r * .42, r * .13, r * .085, 'rgba(255,255,255,.85)', null, 0, -35); this.ell(x + r * .38, y + r * .4, r * .05, r * .035, 'rgba(255,255,255,.45)'); this.line(arc(x, y, r * .86, r * .86, 200, 250), 'rgba(255,255,255,.16)', r * .05) };
/* surgical drape with an opening, and a lid speculum */
P.drape = function (x, y, rx, ry) { var c = this.c, g = this; g.sv(function () { c.beginPath(); c.rect(-400, -400, g.w + 800, g.h + 800); c.moveTo(x + rx, y); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2, true); c.closePath(); c.fillStyle = g.lin(0, 0, g.w, g.h, ['#4f9fae', '#2f7f90', '#256a7b']); g.shadow(16, 'rgba(0,20,25,.6)', 0, 4); c.fill('evenodd') }); g.al(.35, function () { for (var i = 0; i < 9; i++) g.line([[-20, 60 + i * 90], [120, 30 + i * 92], [230, 64 + i * 88]], 'rgba(255,255,255,.12)', 7) }) };
P.speculum = function (x, y, r, side) { var g = this; side = side || 1; [-1, 1].forEach(function (k) { var p = [[x + side * r * 2.6, y + k * 26], [x + side * r * 1.7, y + k * r * .9], [x + side * r * .7, y + k * r * 1.62], [x - side * r * .1, y + k * r * 1.72], [x - side * r * .75, y + k * r * 1.58]]; g.line(p, 'rgba(30,20,20,.35)', 15); g.line(p, '#69747d', 11); g.line(p, '#eef2f5', 5) }) };
/* lids pulled open round the globe (surgeon's view background) */
P.field = function (x, y, r, o) { var g = this; o = o || {}; g.skin(-300, -300, g.w + 600, g.h + 600); var rx = r * (o.kx || 2.25), ry = r * (o.ky || 1.62); g.sv(function () { g.shadow(26, 'rgba(70,20,10,.8)', 0, 0); g.ell(x, y, rx * 1.03, ry * 1.05, '#c4796b') }); g.clipEll(x, y, rx, ry, function () { g.rect(x - rx, y - ry, rx * 2, ry * 2, 0, '#e9b3a6'); (o.inside || function () { })() }); g.ell(x, y, rx * 1.012, ry * 1.018, null, 'rgba(150,70,58,.75)', 6); g.drape(x, y, rx * 1.32, ry * 1.42) };
/* ---------- cross-section of the front of the eye. Origin: centre of the pupil plane; limbus at x = ±200, y = 0; cornea on top; about 33 units = 1 mm ---------- */
function co(x) { return 150 - Math.sqrt(Math.max(0, 62500 - x * x)) }
function ci(x) { return 155 - Math.sqrt(Math.max(0, 53824 - x * x)) }
function crv(f, a, b, n) { var o = [], i; n = n || 24; for (i = 0; i <= n; i++) { var x = mix(a, b, i / n); o.push([x, f(x)]) } return o }
var SCO = [[200, 0], [240, 45], [275, 110], [300, 190], [312, 280], [312, 380]], SCI = [[190, 23], [214, 62], [247, 122], [270, 198], [282, 282], [282, 380]];
function mir(p, k) { return p.map(function (q) { return [q[0] * k, q[1]] }) }
P.antSec = function (o) {
  var g = this; o = o || {}; var p = o.pupil == null ? 62 : o.pupil, i;
  g.shape([[-282, 380], [-270, 198], [-214, 62], [0, 40], [214, 62], [270, 198], [282, 380], [0, 420]], o.vit || g.lin(0, 40, 0, 400, ['#dcecf3', '#c4dde8']));
  if (o.ac !== 0) g.poly(crv(ci, -190, 190).concat([[196, 40], [150, 60], [-150, 60], [-196, 40]]), true), g.paint(o.ac || g.lin(0, -80, 0, 50, ['#cfe7f4', '#b7d9ec']));
  if (o.under) o.under(g);
  if (o.lens) o.lens(g); else if (o.lens !== 0) g.lensSec({ cat: o.cat });
  [-1, 1].forEach(function (k) {
    g.raw(sample(mir(SCO, k)).concat(sample(mir(SCI, k)).slice().reverse()), g.lin(200 * k, 0, 320 * k, 60, ['#fbf8f1', '#efe7d8', '#dccfb9']), '#b9a688', 1.4);
    g.line(mir([[212, 66], [247, 126], [270, 200], [281, 282], [281, 380]], k), '#7a3027', 7);
    g.shape(mir([[196, 34], [214, 58], [246, 118], [232, 118], [206, 92], [188, 62], [186, 44]], k), g.lin(190 * k, 30, 240 * k, 120, ['#7c4a2a', '#5a2f1a']), '#3a1d10', 1.2);
    for (i = 0; i < 4; i++) g.ell(k * (194 + i * 9), 62 + i * 12, 6, 7, '#8d5732', '#3a1d10', .8);
    if (o.zon !== 0) for (i = 0; i < 5; i++) g.seg([[k * (196 + i * 5), 68 + i * 7], [k * 156, 64 + i * 9]], 'rgba(120,150,175,.6)', 1.1);
    if (!(o.noiris === k || o.noiris === 2)) { var I = o.irisPts ? o.irisPts(k) : mir([[192, 30], [150, 13], [100, 6], [p + 10, 6], [p, 11], [p + 8, 17], [100, 19], [150, 27], [190, 42]], k); g.shape(I, g.lin(0, 4, 0, 34, ['#96602f', '#6d3f1c', '#3a1f0f']), '#33190b', 1.2) }
  });
  if (o.cornea !== 0) g.cornSec(o);
  if (o.over) o.over(g);
};
P.cornSec = function (o) { var g = this, pts = crv(co, -200, 200).concat(crv(ci, 190, -190)); g.poly(pts, true); g.paint(o.haze ? g.lin(0, -100, 0, 0, ['#c9d3d8', '#dfe6e9']) : g.lin(0, -100, 0, 0, ['#d9edf6', '#eef7fb']), '#7ba3b8', 1.6); g.line(crv(co, -196, 196), 'rgba(255,255,255,.9)', 3); g.line(crv(ci, -186, 186), 'rgba(70,120,150,.6)', 1.6) };
P.lensSec = function (o) { var g = this; o = o || {}; var y = o.y || 82, rx = 156, ry = o.ry || 70; g.ell(0, y, rx, ry, o.cat ? g.rad(0, y, 6, 150, ['#c98d2c', '#e3bd63', '#efe0ae']) : g.rad(0, y, 6, 150, ['#f0f3e2', '#e6efe8', '#d3e5ea']), '#8a9a80', 2); if (o.cat) { g.ell(0, y, rx * .72, ry * .7, null, 'rgba(150,95,20,.35)', 2); g.ell(0, y, rx * .5, ry * .48, 'rgba(180,110,25,.35)') } };
/* ---------- cross-section of the whole globe. Angle a in degrees from the front (0 = cornea, 180 = macula), + to the right ---------- */
function gp(a, r) { a *= Math.PI / 180; return [r * Math.sin(a), -r * Math.cos(a)] }
function ring(r, a0, a1, f) { var o = [], n = Math.ceil(Math.abs(a1 - a0) / 3), i; for (i = 0; i <= n; i++) { var a = mix(a0, a1, i / n); o.push(gp(a, r - (f ? f(a) : 0))) } return o }
P.globeSec = function (o) {
  var g = this, R = o.R || 200, ind = o.ind, u = R / 200, i, inner = ring(R - 13 * u, 24, 336, ind);
  if (!o.noNerve) { g.sv(function () { var a = o.nerve || 164; g.c.rotate((a - 180) * Math.PI / 180); g.rect(-15 * u, R - 14 * u, 30 * u, 74 * u, 4, g.lin(-15 * u, 0, 15 * u, 0, ['#c9a86c', '#f0dcae', '#c9a86c']), '#8d6f3d', 1.4); g.line([[0, R - 10 * u], [0, R + 60 * u]], '#b23a34', 3 * u) }) }
  g.raw(inner, o.vit || g.rad(-R * .2, -R * .2, R * .1, R, ['#eaf5fa', '#cfe4ee', '#b4d2e0']));
  if (o.fluid) o.fluid(g, R);
  var out = ring(R, 29, 331, ind), sc = out.concat(ring(R - 11 * u, 331, 29, ind));
  g.raw(sc, g.rad(0, 0, R * .9, R, ['#f3ecdf', '#fdfaf3', '#d8cbb4']), '#ab9979', 1.4);
  g.seg(ring(R - 14 * u, 52, 308, ind), '#8c3527', 6 * u);
  /* cornea, iris, lens */
  var L = gp(29, R), h = R * .2; g.sv(function () { g.shape([[-L[0], L[1]], [-L[0] * .62, L[1] - h * .72], [0, L[1] - h], [L[0] * .62, L[1] - h * .72], [L[0], L[1]], [L[0] * .5, L[1] + 8 * u], [-L[0] * .5, L[1] + 8 * u]], '#c5e2f0'); g.line([[-L[0], L[1]], [-L[0] * .62, L[1] - h * .72], [0, L[1] - h], [L[0] * .62, L[1] - h * .72], [L[0], L[1]]], '#7ba3b8', 9 * u); g.line([[-L[0], L[1]], [-L[0] * .62, L[1] - h * .72], [0, L[1] - h], [L[0] * .62, L[1] - h * .72], [L[0], L[1]]], '#e4f3fa', 6 * u) });
  [-1, 1].forEach(function (k) { g.line([[k * L[0] * .96, L[1] + 8 * u], [k * L[0] * .36, L[1] + 7 * u]], '#6d3f1c', 7 * u); g.shape([[k * L[0] * .98, L[1] + 4 * u], [k * L[0] * 1.24, L[1] + 34 * u], [k * L[0] * 1.02, L[1] + 34 * u]], '#6a3a20') });
  if (o.lens === 'iol') { g.ell(0, L[1] + 24 * u, 50 * u, 7 * u, 'rgba(160,215,245,.9)', '#3f7fa6', 1.4); [-1, 1].forEach(function (k) { g.line([[k * 48 * u, L[1] + 24 * u], [k * 74 * u, L[1] + 22 * u], [k * 82 * u, L[1] + 28 * u]], '#3f7fa6', 3 * u) }) } else if (o.lens !== 0) g.ell(0, L[1] + 32 * u, 72 * u, 27 * u, g.rad(0, L[1] + 30 * u, 3, 72 * u, ['#f4f6e6', '#dfeaea']), '#8fa3a5', 1.4);
  /* retina, may be detached: det(a) = inward lift in px; gaps = [[a0,a1],...] */
  if (o.ret !== 0) { var det = o.det || function () { return 0 }, gaps = o.gaps || [], seg = [], fl = function () { if (seg.length > 1) { g.seg(seg, '#b05a45', 7.5 * u); g.seg(seg, '#f1b496', 4.6 * u) } seg = [] }, a; if (o.det) { var sr = [], b; for (b = 60; b <= 300; b += 3) sr.push(gp(b, R - 17 * u - (ind ? ind(b) : 0))); for (b = 300; b >= 60; b -= 3) sr.push(gp(b, R - 19 * u - (ind ? ind(b) : 0) - det(b))); g.raw(sr, o.srf || 'rgba(214,196,120,.75)') } for (a = 60; a <= 300; a += 2) { if (gaps.some(function (q) { return a > q[0] && a < q[1] })) { fl(); continue } seg.push(gp(a, R - 19 * u - (ind ? ind(a) : 0) - det(a))) } fl() }
};
/* ---------- labels ---------- */
P.labels = function (E, L) {
  if (!L || !L.length) return; var g = this, c = this.c, fs = this.fs, boxes = [];
  c.font = '600 ' + fs + 'px "Segoe UI",Roboto,Helvetica,Arial,sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'center';
  L.forEach(function (l) {
    var a0 = l[5] == null ? .06 : l[5], a1 = l[6] == null ? 1.1 : l[6], al = Math.min(clamp((E.p - a0) / .06, 0, 1), clamp((a1 - E.p) / .05, 0, 1)); if (al <= 0) return;
    var tx = l[1], ty = l[2]; if (typeof tx === 'function') { var q = tx(E); tx = q[0]; ty = q[1] }
    tx = tx * g.tf[2] + g.tf[0]; ty = ty * g.tf[2] + g.tf[1];
    var w = c.measureText(l[0]).width + fs * 1.1, h = fs * 1.7, x = clamp(l[3], w / 2 + 6, g.w - w / 2 - 6), y = clamp(l[4], h / 2 + 6, g.h - h / 2 - 6), n = 0, i, hit;
    do { hit = 0; for (i = 0; i < boxes.length; i++) { var b = boxes[i]; if (Math.abs(b.x - x) < (b.w + w) / 2 + 3 && Math.abs(b.y - y) < (b.h + h) / 2 + 3) { hit = 1; y = b.y + (y >= b.y ? 1 : -1) * ((b.h + h) / 2 + 4); if (y > g.h - h / 2 - 4) y = b.y - (b.h + h) / 2 - 4; if (y < h / 2 + 4) y = b.y + (b.h + h) / 2 + 4 } } } while (hit && ++n < 8);
    boxes.push({ x: x, y: y, w: w, h: h, t: l[0], tx: tx, ty: ty, al: al });
  });
  boxes.forEach(function (b) { g.al(b.al, function () { g.seg([[b.x, b.y], [b.tx, b.ty]], 'rgba(255,255,255,.92)', fs * .2); g.seg([[b.x, b.y], [b.tx, b.ty]], '#123a63', fs * .09); g.ell(b.tx, b.ty, fs * .28, fs * .28, '#ffb347', '#123a63', fs * .1) }) });
  boxes.forEach(function (b) { g.al(b.al, function () { g.rect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, b.h * .32, 'rgba(255,255,255,.96)', '#1D4E89', fs * .08); c.fillStyle = '#12304f'; c.fillText(b.t, b.x, b.y + fs * .06) }) });
  this.boxes = boxes;
};
/* small on-canvas caption used in the compare panels and side views */
P.note = function (t, x, y, col, al) { var c = this.c, fs = this.fs, g = this; g.al(al == null ? 1 : al, function () { c.font = '700 ' + fs + 'px "Segoe UI",Roboto,Helvetica,Arial,sans-serif'; var w = c.measureText(t).width + fs * 1.2; c.textAlign = 'center'; c.textBaseline = 'middle'; var X = clamp(x, w / 2 + 5, g.w - w / 2 - 5); g.rect(X - w / 2, y - fs * .85, w, fs * 1.7, fs * .5, col || '#1D4E89'); c.fillStyle = '#fff'; c.fillText(t, X, y + fs * .05) }) };
/* ---------- player ---------- */
function mkE(s, p, T) { function E(k, a, b) { if (s > k) return 1; if (s < k) return 0; a = a || 0; b = b == null ? 1 : b; return ease(clamp((p - a) / (b - a), 0, 1)) } E.s = s; E.p = p; E.T = T; return E }
function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e }
function mkCanvas(w, h, label) { var c = el('canvas'); c.style.aspectRatio = w + '/' + h; c.setAttribute('role', 'img'); c.setAttribute('aria-label', label); return { c: c, w: w, h: h } }
function begin(cv) {
  var b = cv.c.clientWidth || cv.w, r = Math.min(window.devicePixelRatio || 1, 2), pw = Math.round(b * r), ph = Math.round(pw * cv.h / cv.w);
  if (cv.c.width !== pw || cv.c.height !== ph) { cv.c.width = pw; cv.c.height = ph }
  var x = cv.c.getContext('2d'); x.setTransform(pw / cv.w, 0, 0, pw / cv.w, 0, 0); x.clearRect(0, 0, cv.w, cv.h);
  var g = new G(x, cv.w, cv.h), px = cv.w / b; g.fs = clamp((b < 520 ? 11.5 : 14) * px, 14, cv.w * .042); return g;
}
var I = { play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>', prev: '<path d="M18 5v14L8 12zM5 5h3v14H5z"/>', next: '<path d="M6 5v14l10-7zM16 5h3v14h-3z"/>', again: '<path d="M12 5V1L6 6l6 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/>', big: '<path d="M4 4h7v2.5H6.5V11H4zM20 20h-7v-2.5h4.5V13H20z"/>' };
function ic(n) { return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">' + I[n] + '</svg>' }
var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, uid = 0;
function mount(root, ids) {
  ids = ids.filter(function (i) { return OPS[i] }); if (!root || !ids.length) return;
  root.classList.add('sp'); root.innerHTML = ''; var host = el('div'), tabs = null, cur = null, h = (location.hash.match(/operation=([\w-]+)/) || [])[1];
  if (ids.length > 1) { tabs = el('div', 'sp-tabs'); tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Choose the operation'); ids.forEach(function (i) { var b = el('button', 'sp-tab', OPS[i].name); b.type = 'button'; b.onclick = function () { go(i) }; b.dataset.i = i; tabs.appendChild(b) }); root.appendChild(tabs) }
  var pick = el('div', 'sp-vary'); pick.setAttribute('role', 'group'); root.appendChild(pick); root.appendChild(host);
  /* an operation may offer versions: op.vary = { label, items: [{ id, name, op }] }; the first is shown first. Link to one with #operation=lasik&option=superior */
  function vary(i, id, at) { var V = OPS[i].vary, it = V.items.filter(function (q) { return q.id === id })[0] || V.items[0]; pick.innerHTML = ''; pick.setAttribute('aria-label', V.label); pick.appendChild(el('span', null, V.label + ':'));
    V.items.forEach(function (q) { var b = el('button', 'sp-tab', q.name); b.type = 'button'; b.setAttribute('aria-pressed', q === it); b.onclick = function () { if (q === it) return; var w = cur && cur.where(); cur.stop(); host.innerHTML = ''; vary(i, q.id, w); [].forEach.call(pick.querySelectorAll('button'), function (z) { if (z.textContent === q.name) z.focus() }) }; pick.appendChild(b) });
    cur = player(host, it.op, i); if (at && at.on) cur.set(at.s, at.p) }
  function go(i) { if (cur) cur.stop(); host.innerHTML = ''; pick.innerHTML = ''; pick.hidden = !OPS[i].vary; if (OPS[i].vary) vary(i, (location.hash.match(/option=([\w-]+)/) || [])[1]); else cur = player(host, OPS[i], i); if (tabs) [].forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', b.dataset.i === i) }) }
  go(ids.indexOf(h) > -1 ? h : ids[0]);
  window.addEventListener('hashchange', function () { var k = (location.hash.match(/operation=([\w-]+)/) || [])[1]; if (ids.indexOf(k) > -1) { go(k); root.scrollIntoView() } });
  root.SP = function () { return cur }; return cur;
}
function player(host, op, id) {
  var S = op.steps, n = S.length, dur = S.map(function (s) { return s.d || 9 }), start = [0], i; for (i = 0; i < n; i++) start.push(start[i] + dur[i]); var total = start[n];
  var t = 0, playing = false, last = 0, amb = 0, speed = 1, lab = true, hold = false, dead = false, shown = -1, seen = false, cmpSeen = false, raf = 0, u = 'sp' + (++uid);
  var box = el('div', 'sp-box'), stage = el('div', 'sp-stage'), main = mkCanvas(W, H, op.name + ', animated: ' + (op.mainTitle || 'surgeon’s view')), side = op.side && mkCanvas(SW, SH, op.name + ': ' + op.sideTitle), cap = el('span', 'sp-cap', op.mainTitle || 'Surgeon’s view');
  var big = el('button', 'sp-start', ic('play') + '<span>' + (op.idea ? 'Play' : 'Play the operation') + '</span>'); big.type = 'button';
  stage.appendChild(main.c); stage.appendChild(cap); stage.appendChild(big);
  var ctl = el('div', 'sp-ctl'), B = {}; function btn(k, icn, label, f, cls) { var b = el('button', 'sp-b ' + (cls || ''), icn ? ic(icn) : label); b.type = 'button'; b.title = label; if (icn) b.setAttribute('aria-label', label); b.onclick = f; ctl.appendChild(b); return B[k] = b }
  btn('prev', 'prev', 'Previous step', function () { var s = pos().s, a = t - start[s] > 1.2 ? s : s - 1; jump(clamp(a, 0, n - 1)) }); btn('play', 'play', 'Play', toggle, 'sp-pri'); btn('next', 'next', 'Next step', function () { nextStep() });
  var rng0 = el('input', 'sp-range'); rng0.type = 'range'; rng0.min = 0; rng0.max = 1000; rng0.value = 0; rng0.setAttribute('aria-label', 'Position in the operation'); var bar = el('div', 'sp-bar'); bar.appendChild(rng0);
  for (i = 1; i < n; i++) { var k = el('i'); k.style.left = (start[i] / total * 100) + '%'; bar.appendChild(k) } ctl.appendChild(bar);
  var sp = btn('speed', null, '1×', function () { speed = speed === 1 ? 1.5 : speed === 1.5 ? .5 : 1; sp.textContent = speed + '×'; sp.setAttribute('aria-label', 'Speed ' + speed + ' times') }, 'sp-txt'); sp.title = 'Speed'; sp.setAttribute('aria-label', 'Speed 1 times');
  var lb = btn('lab', null, 'Labels', function () { lab = !lab; lb.setAttribute('aria-pressed', lab); draw() }, 'sp-txt'); lb.setAttribute('aria-pressed', 'true');
  var hd = btn('hold', null, 'Stop at each step', function () { hold = !hold; hd.setAttribute('aria-pressed', hold) }, 'sp-txt'); hd.setAttribute('aria-pressed', 'false');
  var fs = btn('big', 'big', 'Larger view', function () { var on = box.classList.toggle('sp-full'); document.documentElement.classList.toggle('sp-lock', on); fs.setAttribute('aria-label', on ? 'Close larger view' : 'Larger view'); fs.title = on ? 'Close larger view' : 'Larger view'; draw() });
  var low = el('div', 'sp-low'), card = el('div', 'sp-card'), sideB = el('figure', 'sp-side'); card.id = u;
  var dots = el('div', 'sp-dots'); dots.setAttribute('role', 'group'); dots.setAttribute('aria-label', 'Steps'); S.forEach(function (s, i) { var b = el('button', 'sp-dot', '' + (i + 1)); b.type = 'button'; b.title = s.t; b.setAttribute('aria-label', 'Step ' + (i + 1) + ': ' + s.t); b.onclick = function () { jump(i, true) }; dots.appendChild(b) });
  if (side) { sideB.appendChild(side.c); sideB.appendChild(el('figcaption', null, op.sideTitle)) } low.appendChild(card); if (side) low.appendChild(sideB); else low.classList.add('sp-one');
  box.appendChild(stage); box.appendChild(ctl); box.appendChild(dots); box.appendChild(low); host.appendChild(box);
  var cA, cB; if (op.compare) { var cw = el('div', 'sp-cmp'); cw.appendChild(el('p', 'sp-h', op.compare.title || 'Before and after')); var gr = el('div', 'sp-two'); cA = mkCanvas(500, 400, 'Before: ' + op.compare.before); cB = mkCanvas(500, 400, 'After: ' + op.compare.after);[[cA, 'Before', op.compare.before], [cB, 'After', op.compare.after]].forEach(function (z) { var f = el('figure'); f.appendChild(z[0].c); f.appendChild(el('figcaption', null, '<b>' + z[1] + '.</b> ' + z[2])); gr.appendChild(f) }); cw.appendChild(gr); host.appendChild(cw) }
  function pos() { var s = 0; while (s < n - 1 && t >= start[s + 1]) s++; return { s: s, p: clamp((t - start[s]) / dur[s], 0, 1) } }
  function text(s) { if (s === shown) return; shown = s; var q = S[s]; card.innerHTML = '<p class="sp-n">Step ' + (s + 1) + ' of ' + n + '</p><p class="sp-t">' + q.t + '</p><p>' + q.say + '</p>' + (q.pearl ? '<p class="sp-pearl"><b>Pearl.</b> ' + q.pearl + '</p>' : '') + (q.trap ? '<p class="sp-trap"><b>Avoid.</b> ' + q.trap + '</p>' : '') + (q.tools ? '<p class="sp-tools"><b>Instruments:</b> ' + q.tools + '</p>' : '');[].forEach.call(dots.children, function (b, i) { b.setAttribute('aria-current', i === s ? 'step' : 'false'); b.classList.toggle('done', i < s) }) }
  function view(cv, f, E, L) { var g = begin(cv); g.sv(function () { f(g, E) }); if (lab) g.labels(E, L); return g }
  function draw() { var q = pos(), E = mkE(q.s, q.p, amb), s = S[q.s]; api.g = view(main, op.main, E, s.ml); if (side) api.gs = view(side, op.side, E, s.sl); text(q.s); rng0.value = Math.round(t / total * 1000); rng0.setAttribute('aria-valuetext', 'Step ' + (q.s + 1) + ', ' + s.t); rng0.style.setProperty('--f', (t / total * 100) + '%') }
  function cmp() { [[cA, op.compare.drawBefore], [cB, op.compare.drawAfter]].forEach(function (z) { var g = begin(z[0]); g.sv(function () { z[1](g, amb) }) }) }
  function ui() { var end = t >= total - .001; B.play.innerHTML = ic(playing ? 'pause' : end ? 'again' : 'play'); var l = playing ? 'Pause' : end ? 'Play again' : 'Play'; B.play.setAttribute('aria-label', l); B.play.title = l; big.hidden = playing || t > 0 }
  function toggle() { if (!playing && t >= total - .001) t = 0; playing = !playing; ui(); kick() }
  function jump(s, stay) { t = start[s] + (still || (stay && !playing) ? dur[s] * (still ? .98 : .55) : .001); if (t > total) t = total; ui(); draw(); kick() }
  function nextStep() { var s = pos().s; if (s < n - 1) { t = start[s + 1] + (still ? dur[s + 1] * .98 : .001); if (!still) playing = true } else { t = total; playing = false } ui(); draw(); kick() }
  function kick() { if (!raf && !dead) { last = 0; raf = requestAnimationFrame(tick) } }
  function tick(now) {
    raf = 0; if (dead) return; if (!host.isConnected) { dead = true; return } var dt = last ? Math.min(.1, (now - last) / 1000) : 0; last = now; amb += dt;
    if (playing && seen) { var s0 = pos().s; t += dt * speed; if (hold && (t >= start[s0 + 1])) { t = start[s0 + 1] - .002; playing = false; ui() } if (t >= total) { t = total; playing = false; ui() } draw() }
    if (cmpSeen && !still) cmp();
    if ((playing && seen) || (cmpSeen && !still)) raf = requestAnimationFrame(tick);
  }
  rng0.oninput = function () { t = rng0.value / 1000 * total; ui(); draw() }; big.onclick = toggle; main.c.onclick = function () { if (t > 0 || playing) toggle() };
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('sp-full')) fs.click(); if (e.target.tagName === 'INPUT') return; if (e.key === 'ArrowRight') { nextStep(); e.preventDefault() } if (e.key === 'ArrowLeft') { B.prev.click(); e.preventDefault() } });
  var io; if (window.IntersectionObserver) { io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.target === stage) seen = e.isIntersecting; else { cmpSeen = e.isIntersecting; if (cmpSeen) cmp() } }); kick() }, { threshold: .05 }); io.observe(stage); if (cA) io.observe(cA.c.parentNode.parentNode) } else { seen = cmpSeen = true }
  var ro; if (window.ResizeObserver) { ro = new ResizeObserver(function () { if (!dead) { draw(); if (cA) cmp() } }); ro.observe(stage) }
  var api = { stop: function () { dead = true; if (io) io.disconnect(); if (ro) ro.disconnect(); document.documentElement.classList.remove('sp-lock') }, set: function (s, p, T) { playing = false; if (T != null) amb = T; t = start[s] + clamp(p, 0, .9999) * dur[s]; ui(); draw() }, where: function () { var q = pos(); q.on = t > 0; return q }, cmp: function (T) { amb = T || 0; if (cA) cmp() }, n: n, op: op };
  ui(); if (op.poster) { t = 0 } draw(); if (cA) cmp(); return api;
}
return { op: function (i, d) { OPS[i] = d }, ops: OPS, mount: mount, clamp: clamp, ease: ease, mix: mix, rng: rng, sample: sample, along: along, part: part, morph: morph, arc: arc, vessels: vessels, tools: TOOLS, G: G, co: co, ci: ci, crv: crv, SCO: SCO, SCI: SCI, gp: gp, ring: ring, piv: function (P, x, y, s) { return [x, y, Math.atan2(P[1] - y, P[0] - x) * 180 / Math.PI, s] } };
})();
if (typeof module !== 'undefined') module.exports = SP;
