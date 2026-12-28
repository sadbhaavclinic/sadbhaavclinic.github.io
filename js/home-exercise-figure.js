/* Home exercise figures (Dec 2026): a jointed person drawn on a canvas, moved by key poses. Own drawing and own code, no library.
   HXF.moves holds the poses, HXF.stage(canvas, id, options) plays one. Loaded only by the home-exercise pages.
   Axes in metres: x forward, y up, z to the person's right. Limb points are [x, y, outward], so a left and a right limb share numbers.
   Limb lengths never change: hands and feet are placed and elbows and knees are worked out, so a planted foot stays planted. */
(function (w) {
  var D = { hip: .092, thigh: .405, shin: .396, ankle: .075, low: .17, high: .27, sho: .165, up: .28, fore: .25, neck: .1 };
  var rad = Math.PI / 180;
  function V(a, b, s) { return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function unit(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function mid(a, b, t) { return V(a, sub(b, a), t); }
  /* frame = [forward, up, right] as world vectors; turn by [pitch forward, yaw to the right, lean to the right] in degrees */
  function turn(F, r) {
    var p = (r[0] || 0) * rad, y = (r[1] || 0) * rad, l = (r[2] || 0) * rad, f = F[0], u = F[1], s = F[2], a, b;
    a = V([0, 0, 0], f, Math.cos(y)); a = V(a, s, Math.sin(y)); b = V([0, 0, 0], s, Math.cos(y)); b = V(b, f, -Math.sin(y)); f = a; s = b;
    a = V([0, 0, 0], u, Math.cos(p)); a = V(a, f, Math.sin(p)); b = V([0, 0, 0], f, Math.cos(p)); b = V(b, u, -Math.sin(p)); u = a; f = b;
    a = V([0, 0, 0], u, Math.cos(l)); a = V(a, s, Math.sin(l)); b = V([0, 0, 0], s, Math.cos(l)); b = V(b, u, -Math.sin(l)); return [f, a, b];
  }
  function inF(F, v, o) { return V(V(V([0, 0, 0], F[0], v[0]), F[1], v[1]), F[2], v[2] * (o || 1)); }
  function ik(a, t, l1, l2, pole) {
    var d = sub(t, a), L = len(d), over = Math.max(0, L - (l1 + l2) * .9995), n = unit(d), q;
    if (over) { L = (l1 + l2) * .9995; t = V(a, n, L); }
    var m = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - m * m));
    q = V(pole, n, -dot(pole, n)); q = unit(q);
    return { j: V(V(a, n, m), q, h), e: t, over: over };
  }
  var W = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  function solve(p) {
    var o = { over: 0 }, S = [-1, 1];
    var P = turn(p.ax ? [unit(p.ax.slice(0, 3)), null, null] && axes(p.ax) : W, p.pr), C = turn(P, p.sp), M = turn(P, [p.sp[0] / 2, p.sp[1] / 2, p.sp[2] / 2]);
    o.P = P; o.C = C; o.M = M; o.pel = p.P; o.waist = V(p.P, M[1], D.low); o.che = V(o.waist, C[1], D.high); o.H = turn(C, p.nk);
    o.neck = V(o.che, C[1], .035); o.head = V(V(o.neck, mid(C[1], o.H[1], .5), .08), o.H[1], .08);
    o.arm = []; o.leg = []; o.sho = S.map(function (s) { return V(V(o.che, C[2], s * D.sho), C[1], -.02); });
    S.forEach(function (s, i) {
      var sh = p.sh || [0, 0], hipj = V(p.P, P[2], s * D.hip), l = i ? p.lR : p.lL, a = i ? p.aR : p.aL, r, fd, t = [l.t[0], l.t[1], l.t[2] * s], fwd, k;
      /* foot: h > 0 lifts the heel round the ball of the foot, h < 0 lifts the toes round the heel */
      if (l.fd) fd = unit([l.fd[0], l.fd[1], l.fd[2] * s]);
      else {
        var y = (l.fy || 0) * rad, h = (l.h || 0) * rad, g = [Math.cos(y), 0, Math.sin(y) * s], bx = h > 0 ? .12 : -.045, by = -.055;
        fd = V(V([0, 0, 0], g, Math.cos(h)), [0, 1, 0], -Math.sin(h));
        if (h > 0) l = { t: l.t, k: l.k, h: l.h, td: g, fp: l.fp }; t = V(V(t, g, bx - (bx * Math.cos(h) + by * Math.sin(h))), [0, 1, 0], by - (-bx * Math.sin(h) + by * Math.cos(h)));
        if (l.fp) fd = V(V([0, 0, 0], g, Math.cos(l.fp * rad)), [0, 1, 0], Math.sin(l.fp * rad));
      }
      k = l.k || [1, 0, .12]; r = ik(hipj, t, D.thigh, D.shin, [k[0], k[1], k[2] * s]); o.over = Math.max(o.over, r.over);
      o.leg.push({ a: hipj, j: r.j, e: r.e, fd: fd, s: s, td: l.td });
      var shj = V(V(V(o.che, C[2], s * D.sho), C[0], sh[0]), C[1], -.02 + sh[1]), hd;
      if (a.u) {
        var B = a.w ? W : C, u = unit(inF(B, a.u, s)), f = unit(inF(B, a.f || a.u, s)), j = V(shj, u, D.up); r = { j: j, e: V(j, f, D.fore), over: 0 }; hd = f;
      } else {
        var tt = a.r === 'p' ? V(p.P, inF(P, a.t, s), 1) : a.r === 'c' ? V(o.che, inF(C, a.t, s), 1) : [a.t[0], a.t[1], a.t[2] * s], e = a.e || [-1, -.4, .5];
        r = ik(shj, tt, D.up, D.fore, a.r ? inF(C, e, s) : [e[0], e[1], e[2] * s]); hd = unit(sub(r.e, r.j)); o.over = Math.max(o.over, r.over);
      }
      if (a.hd) hd = unit(a.r === 'c' || a.r === 'p' ? inF(C, a.hd, s) : [a.hd[0], a.hd[1], a.hd[2] * s]);
      o.arm.push({ a: shj, j: r.j, e: r.e, hd: hd, s: s, c: a.c || 0, sp: a.sp || 0, on: a.on, pn: a.pn && unit(a.r || a.u && !a.w ? inF(C, a.pn, s) : [a.pn[0], a.pn[1], a.pn[2] * s]) });
    });
    return o;
  }
  function axes(a) { var f = unit(a.slice(0, 3)), u = a.slice(3); u = unit(V(u, f, -dot(u, f))); return [f, u, cross(f, u)]; }

  /* ---- poses ---- */
  var DOWN = { u: [.02, -1, .14], f: [.14, -1, .1] }, HIPS = { r: 'p', t: [.03, .1, .165], e: [-.5, 0, 1], hd: [.6, -.3, -.6] };
  function leg(x, y, z, o) { var l = { t: [x, y === null ? D.ankle : y, z === undefined ? .1 : z] }; for (var k in o || {}) l[k] = o[k]; return l; }
  function pose(o) {
    var p = { P: o.P || [0, .872, 0], pr: o.pr || [0, 0, 0], sp: o.sp || [0, 0, 0], nk: o.nk || [0, 0, 0], sh: o.sh || [0, 0], aL: o.aL || o.A || DOWN, aR: o.aR || o.A || DOWN, lL: o.lL || o.L || leg(0, null), lR: o.lR || o.L || leg(0, null), fl: o.fl || 0 };
    if (o.ax) p.ax = o.ax; return p;
  }
  function swap(p) {
    var n = function (r) { return [r[0], -r[1], -r[2]]; };
    var q = { P: [p.P[0], p.P[1], -p.P[2]], pr: n(p.pr), sp: n(p.sp), nk: n(p.nk), sh: p.sh, aL: p.aR, aR: p.aL, lL: p.lR, lR: p.lL, fl: p.fl }; if (p.ax) q.ax = [p.ax[0], p.ax[1], -p.ax[2], p.ax[3], p.ax[4], -p.ax[5]]; return q;
  }
  function slerp(a, b, t) { a = unit(a); b = unit(b); var c = Math.max(-1, Math.min(1, dot(a, b))), h = Math.acos(c); if (h < .01) return b; var s = Math.sin(h) || 1e-6; return [0, 1, 2].map(function (i) { return (a[i] * Math.sin((1 - t) * h) + b[i] * Math.sin(t * h)) / s; }); }
  function mix(a, b, t) {
    if (a === b || b === undefined) return a; if (a === undefined) return b;
    if (typeof a === 'number') return a + (b - a) * t;
    if (Array.isArray(a)) return a.map(function (x, i) { return mix(x, b[i], t); });
    if (typeof a === 'object') { var o = {}, k; for (k in a) o[k] = (k === 'u' || k === 'f') && b[k] ? slerp(a[k], b[k], t) : mix(a[k], b[k] === undefined && typeof a[k] === 'number' ? 0 : b[k], t); for (k in b) if (!(k in a)) o[k] = typeof b[k] === 'number' ? b[k] * t : b[k]; return o; }
    return t < .5 ? a : b;
  }
  /* a body leaning in one straight line over the feet, for the wall press */
  function lean(d) { var s = Math.sin(d * rad), c = Math.cos(d * rad); return { P: [.8 * s, .075 + .797 * c, 0], pr: [d, 0, 0] }; }
  var FOUR = { P: [0, .46, 0], pr: [77, 0, 0], nk: [-12, 0, 0] }, KN = leg(-.4, .06, .1, { k: [.35, -1, 0], fd: [-1, -.12, 0] }), HAND = { t: [.43, .035, .17], e: [-.6, .2, .5], hd: [1, 0, 0], pn: [0, -1, 0] };
  var SUP = { P: [0, .11, 0], pr: [-90, 0, 0] }, BENT = leg(.34, null, .1, { k: [.1, 1, 0] });
  var FLAT = { t: [.04, .045, .3], e: [0, .8, 1], hd: [1, 0, 0], pn: [0, -1, 0] };
  function K(t, o, b) { return { t: t, p: pose(o), b: b }; }
  function M(o, x) { var r = {}; for (var k in o) r[k] = o[k]; for (k in x) r[k] = x[k]; return r; }
  /* each move: view (0 = from the side, 90 = from the front), wall, working parts, keys [seconds to reach, pose, breath: 1 in, 2 out] */
  var moves = {};
  function add(id, view, keys, o) { moves[id] = M({ view: view, keys: keys }, o || {}); }
  var MA = { u: [.75, -.75, .16], f: [.75, .75, -.1], c: 1 }, MB = { u: [-.6, -.85, .2], f: [.75, -.7, 0], c: 1 };

  add('march', 35, [K(.38, { A: { u: [.1, -1, .16], f: [.75, .1, 0], c: 1 } }), K(.38, { P: [-.01, .872, 0], lR: leg(.33, .44, .09, { fp: -12 }), aL: MA, aR: MB })], { alt: 1, m: ['thF', 'gl', 'ca'] });
  add('neck', 90, [K(.8, {}, 1), K(1.3, { nk: [0, 55, 0] }, 2), K(.7, { nk: [0, 55, 0] }), K(1.2, {}, 1), K(1.3, { nk: [0, -55, 0] }, 2), K(.7, { nk: [0, -55, 0] }), K(1.2, {}, 1), K(1.2, { nk: [0, 0, 28] }, 2), K(.7, { nk: [0, 0, 28] }), K(1.1, {}, 1), K(1.2, { nk: [0, 0, -28] }, 2), K(.7, { nk: [0, 0, -28] }), K(1.1, {}, 1)], { m: ['nk'], zoom: 'top' });
  add('shoulders', 60, [K(.5, { sh: [.035, 0] }), K(.5, { sh: [.01, .065] }, 1), K(.5, { sh: [-.05, .03] }), K(.6, { sh: [-.03, -.02] }, 2), K(.3, { sh: [0, -.02] })], { m: ['sh', 'ba'], zoom: 'top' });
  add('armcircles', 60, [K(.7, { A: { u: [.05, -1, .16] } }, 1), K(.8, { A: { u: [1, 0, .15] } }, 1), K(.8, { A: { u: [.06, 1, .2] } }, 1), K(.8, { A: { u: [-.2, .1, 1] } }, 2), K(.7, { A: { u: [-.25, -1, .3] } }, 2)], { m: ['sh', 'ba'] });
  var HA = { r: 'c', t: [.34, -.08, .16], e: [-.4, -1, .5] };
  add('hands', 90, [K(.5, { A: M(HA, { hd: [.35, 1, .1], c: 1, sp: 0 }) }), K(.5, { A: M(HA, { hd: [.3, 1, .1], c: 1, sp: 0 }) }), K(.5, { A: M(HA, { hd: [.3, 1, .1], c: 0, sp: 1 }) }), K(.5, { A: M(HA, { hd: [.3, 1, .1], c: 0, sp: 1 }) }), K(.45, { A: M(HA, { hd: [.4, 1, -.9], c: 0, sp: .4 }) }), K(.45, { A: M(HA, { hd: [1, .3, 0], c: 0, sp: .4 }) }), K(.45, { A: M(HA, { hd: [.4, 1, .9], c: 0, sp: .4 }) }), K(.45, { A: M(HA, { hd: [-.2, 1, .1], c: 0, sp: .4 }) })], { m: ['fa'], zoom: 'hands' });
  var FOLD = { r: 'c', t: [.17, -.12, -.09], e: [.6, -.5, .9], hd: [0, .15, -1] };
  add('turn', 70, [K(.9, { A: FOLD }, 1), K(1.2, { A: FOLD, pr: [0, 12, 0], sp: [0, 38, 0], nk: [0, 12, 0] }, 2), K(.4, { A: FOLD, pr: [0, 12, 0], sp: [0, 38, 0], nk: [0, 12, 0] })], { alt: 1, m: ['co', 'ba'], feet: .13 });
  var SBT = { P: [0, .87, -.03], sp: [0, 0, 26], aL: { u: [.05, 1, .12], f: [.05, .95, -.3] }, aR: { u: [.08, -1, .6] } }, SBM = { P: [0, .872, -.012], sp: [0, 0, 9], aL: { u: [.05, .15, 1], f: [.05, .3, 1] }, aR: { u: [.06, -1, .3] } };
  add('sidebend', 90, [K(.8, {}, 1), K(.8, SBM, 1), K(1.1, SBT, 2), K(.8, SBT), K(.9, SBM, 1)], { alt: 1, m: ['co'], feet: .14, armvia: 1 });
  add('hips', 70, [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4; return K(.42, { P: [Math.cos(a) * .075, .858, Math.sin(a) * .075], pr: [-Math.cos(a) * 7, 0, -Math.sin(a) * 7], sp: [-Math.cos(a) * 2, 0, -Math.sin(a) * 2], A: HIPS }); }), { m: ['gl', 'co'], feet: .15, lin: 1 });
  add('ankles', 25, [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3; return K(.45, { P: [0, .872, -.02], lR: leg(.26, .3, .11, { fp: Math.cos(a) * 28 - 8, fy: Math.sin(a) * 30 + 5 }), aL: { t: [.1, 1.18, .5], e: [-.3, -1, .3], hd: [.2, 1, 0] }, aR: HIPS }); }), { side: 1, lin: 1, wall: ['l', -.52], m: ['caR'], lL: 1 });
  add('heeldig', 40, [K(.45, { P: [0, .855, 0], A: { u: [-.35, -.9, .2], f: [.95, .1, 0], c: 1 } }), K(.45, { P: [-.05, .845, 0], lR: leg(.33, null, .1, { h: -28 }), A: { u: [.95, -.12, 0], f: [1, 0, -.05], c: 1 } })], { alt: 1, m: ['ca', 'sh'], ikfk: 1 });

  var AF = { u: [1, .02, .12], w: 1 }, SQL = leg(0, null, .15, { fy: 14, k: [1, 0, .27] });
  add('squat', 25, [K(1.2, { P: [-.01, .865, 0], L: SQL, A: { u: [.25, -1, .1], w: 1 } }, 1), K(2, { P: [-.25, .515, 0], pr: [33, 0, 0], sp: [3, 0, 0], nk: [-20, 0, 0], L: SQL, A: AF }, 1), K(.5, { P: [-.25, .515, 0], pr: [33, 0, 0], sp: [3, 0, 0], nk: [-20, 0, 0], L: SQL, A: AF }), K(.3, { P: [-.24, .53, 0], pr: [33, 0, 0], sp: [3, 0, 0], nk: [-20, 0, 0], L: SQL, A: AF }, 2)], { m: ['thF', 'gl'], up: 1.4, upb: 2 });
  add('hinge', 10, [K(1.4, { P: [0, .868, 0], A: { t: [.1, .82, .13], e: [-1, .1, .5] } }, 2), K(2, { P: [-.14, .845, 0], pr: [52, 0, 0], nk: [-8, 0, 0], A: { t: [.06, .62, .13], e: [-1, .3, .5] } }, 1), K(.5, { P: [-.14, .845, 0], pr: [52, 0, 0], nk: [-8, 0, 0], A: { t: [.06, .62, .13], e: [-1, .3, .5] } })], { m: ['thB', 'gl', 'ba'], mixr: 0 });
  add('lunge', 15, [K(.8, { A: HIPS }, 1), K(.6, { P: [-.08, .84, 0], A: HIPS, lR: leg(-.35, .16, .1, { fd: [.7, -.6, 0] }) }, 1), K(1.1, { P: [-.2, .6, 0], pr: [4, 0, 0], A: HIPS, lR: leg(-.62, .19, .1, { fd: [.62, -.78, 0], k: [.6, -1, 0] }) }, 1), K(.5, { P: [-.2, .6, 0], pr: [4, 0, 0], A: HIPS, lR: leg(-.62, .19, .1, { fd: [.62, -.78, 0], k: [.6, -1, 0] }) }), K(1, { P: [-.08, .84, 0], A: HIPS, lR: leg(-.35, .16, .1, { fd: [.7, -.6, 0] }) }, 2)], { alt: 1, m: ['thF', 'gl'] });
  var W1 = { t: [.4, 1.2, .17], e: [-.4, -1, .4], hd: [.12, 1, 0] };
  add('calf', 15, [K(1, { A: W1 }, 1), K(1.2, { P: [.045, .927, 0], A: W1, L: leg(0, null, .1, { h: 32 }) }, 2), K(.7, { P: [.045, .927, 0], A: W1, L: leg(0, null, .1, { h: 32 }) }), K(1.4, { A: W1 }, 1)], { wall: ['f', .45], m: ['ca'] });
  add('toe', 20, [K(.9, { P: [-.02, .86, 0], L: leg(.12, null, .1) }, 1), K(.9, { P: [-.02, .86, 0], L: leg(.12, null, .1, { h: -30 }) }, 2), K(.9, { P: [-.02, .86, 0], L: leg(.12, null, .1, { h: -30 }) }), K(1, { P: [-.02, .86, 0], L: leg(.12, null, .1) }, 1)], { wall: ['b', -.16], m: ['caF'] });
  var WL = { t: [.12, 1.2, .5], e: [-.4, -1, .3], hd: [.2, 1, 0] };
  add('sideleg', 90, [K(1, { aL: WL, aR: HIPS }, 1), K(1.3, { P: [0, .872, -.03], aL: WL, aR: HIPS, lR: leg(0, .165, .47) }, 2), K(.7, { P: [0, .872, -.03], aL: WL, aR: HIPS, lR: leg(0, .165, .47) }), K(1.4, { aL: WL, aR: HIPS }, 1)], { side: 1, wall: ['l', -.53], m: ['hpR'] });
  var WP = { t: [.79, 1.2, .21], e: [-.5, -1, .7], hd: [.12, 1, 0] };
  add('wallpush', 20, [K(1.6, M(lean(13.5), { A: WP, L: leg(0, null, .1) }), 2), K(1.8, M(lean(25), { A: WP, L: leg(0, null, .1) }), 1), K(.5, M(lean(25), { A: WP, L: leg(0, null, .1) }))], { wall: ['f', .83], m: ['ch', 'ua', 'sh'] });
  var KP = { t: [.72, .035, .22], e: [-.6, .25, .6], hd: [1, 0, 0], pn: [0, -1, 0] }, KS = leg(-.4, .07, .09, { k: [.35, -1, 0], fd: [-1, -.05, 0] });
  add('kneepush', 20, [K(1.6, { P: [.335, .29, 0], pr: [54, 0, 0], nk: [-10, 0, 0], A: KP, L: KS }, 2), K(1.8, { P: [.395, .15, 0], pr: [77, 0, 0], nk: [-14, 0, 0], A: KP, L: KS }, 1), K(.4, { P: [.395, .15, 0], pr: [77, 0, 0], nk: [-14, 0, 0], A: KP, L: KS })], { m: ['ch', 'ua', 'sh'] });
  var WA = { P: [-.02, .85, 0], L: leg(.13, null, .12) };
  add('wallangel', 78, [K(1.6, M(WA, { A: { u: [-.02, -.35, 1], f: [-.06, 1, .12] } }), 1), K(2, M(WA, { A: { u: [-.02, .8, .62], f: [-.02, 1, .12] } }), 2), K(.5, M(WA, { A: { u: [-.02, .8, .62], f: [-.02, 1, .12] } }))], { wall: ['b', -.14], m: ['ba', 'sh'] });
  add('bridge', 12, [K(1.4, M(SUP, { A: FLAT, L: BENT }), 1), K(1.5, { P: [-.045, .293, 0], pr: [-116, 0, 0], nk: [24, 0, 0], A: FLAT, L: BENT }, 2), K(1.2, { P: [-.045, .293, 0], pr: [-116, 0, 0], nk: [24, 0, 0], A: FLAT, L: BENT }), K(.5, M(SUP, { A: FLAT, L: BENT }), 1)], { m: ['gl', 'thB', 'co'] });
  add('birddog', 15, [K(1, M(FOUR, { L: KN, A: HAND }), 1), K(1.5, M(FOUR, { P: [0, .465, 0], lL: KN, lR: leg(-.78, .47, .09, { k: [.3, -1, 0], fd: [-.35, -1, 0] }), aR: HAND, aL: { t: [.93, .6, .17], e: [-.6, .2, .5], hd: [1, .05, 0], pn: [0, -1, 0] } }), 2), K(1.2, M(FOUR, { P: [0, .465, 0], lL: KN, lR: leg(-.78, .47, .09, { k: [.3, -1, 0], fd: [-.35, -1, 0] }), aR: HAND, aL: { t: [.93, .6, .17], e: [-.6, .2, .5], hd: [1, .05, 0], pn: [0, -1, 0] } }))], { alt: 1, m: ['ba', 'gl', 'co'] });
  var TT = leg(.4, .53, .09, { k: [-.2, 1, 0], fd: [.35, 1, 0] }), UPA = { t: [-.44, .62, .17], e: [.4, 0, 1], hd: [0, 1, 0] };
  add('deadbug', 12, [K(1.1, M(SUP, { L: TT, A: UPA }), 1), K(1.6, M(SUP, { lL: TT, lR: leg(.76, .26, .09, { k: [-.2, 1, 0], fd: [.35, 1, 0] }), aR: UPA, aL: { t: [-.9, .3, .19], e: [.4, 0, 1], hd: [-1, .1, 0] } }), 2), K(.5, M(SUP, { lL: TT, lR: leg(.76, .26, .09, { k: [-.2, 1, 0], fd: [.35, 1, 0] }), aR: UPA, aL: { t: [-.9, .3, .19], e: [.4, 0, 1], hd: [-1, .1, 0] } }))], { alt: 1, m: ['co'] });
  var FA = { t: [.665, .045, .1], e: [-.3, -1, .1], hd: [1, 0, 0], c: 1 }, PK = { P: [.014, .185, 0], pr: [71.5, 0, 0], nk: [-4, 0, 0], A: FA, L: leg(-.77, .125, .08, { k: [.3, -1, 0], fd: [.35, -.94, 0] }) }, PF = { P: [-.004, .252, 0], pr: [81.3, 0, 0], nk: [-4, 0, 0], A: FA, L: leg(-.79, .135, .08, { k: [.3, -1, 0], fd: [.35, -.94, 0] }) };
  add('plank', 15, [K(1.2, PK, 1), K(1, PF, 2), K(1.6, PF, 1), K(1.6, PF, 2), K(1, PK, 1)], { m: ['co', 'sh', 'thF'] });
  var SP = [0, 0, 1, -1, 0, 0], SL = function (x) { return { lR: leg(x, .06, -.33, { k: [1, 0, .1], fd: [.1, 0, .99] }), lL: leg(x, .17, .3, { k: [1, 0, 0], fd: [.1, 0, -.99] }) }; };
  var SA = { aR: { t: [-.42, .045, .25], e: [0, -1, -.4], hd: [0, 0, 1], c: 1 }, aL: { r: 'p', t: [.03, .1, .165], e: [-.2, 0, 1], hd: [.6, -.3, -.6] } };
  add('sideplank', 10, [K(1.2, M(M(SA, SL(.37)), { ax: [0, 0, 1, -.78, .62, 0], P: [-.05, .125, 0], sp: [0, 0, -20], nk: [0, 0, 8] }), 1), K(1.4, M(M(SA, SL(.37)), { ax: [0, 0, 1, -.906, .423, 0], P: [0, .303, 0], sp: [0, 0, 0] }), 2), K(1.4, M(M(SA, SL(.37)), { ax: [0, 0, 1, -.906, .423, 0], P: [0, .303, 0] }), 1)], { side: 1, m: ['co', 'sh', 'hp'] });
  var PR = { P: [0, .115, 0], pr: [90, 0, 0], L: leg(-.79, .075, .1, { k: [.2, -1, 0], fd: [-1, -.1, 0] }) };
  add('backlift', 20, [K(1.2, M(PR, { nk: [-4, 0, 0], A: { u: [-.1, .1, 1], f: [-.03, 1, .05] } }), 1), K(1.4, M(PR, { sp: [-17, 0, 0], nk: [7, 0, 0], A: { u: [-.4, -.15, 1], f: [-.12, 1, .15] } }), 2), K(.8, M(PR, { sp: [-17, 0, 0], nk: [7, 0, 0], A: { u: [-.4, -.15, 1], f: [-.12, 1, .15] } }))], { m: ['ba', 'gl', 'sh'] });

  var OPEN = { u: [.1, -.25, 1], f: [1, .3, .3], c: 1 }, SHUT = { u: [.9, -.35, .2], f: [.6, .8, -.2], c: 1 };
  add('steptap', 80, [K(.3, { P: [0, .86, -.2], A: SHUT, lR: leg(0, null, -.11), lL: leg(0, null, .29) }), K(.25, { P: [0, .85, -.1], A: SHUT, lR: leg(.02, .16, .14), lL: leg(0, null, .29) }), K(.25, { P: [0, .83, .03], A: OPEN, lR: leg(0, null, .29), lL: leg(0, null, .29) }), K(.25, { P: [0, .85, .12], A: OPEN, lR: leg(0, null, .29), lL: leg(.02, .16, .08) })], { alt: 1, m: ['thF', 'hp', 'ch'] });
  add('stepjack', 90, [K(.42, { A: { u: [.1, -1, .2], f: [.1, -1, .35] } }), K(.42, { P: [0, .845, -.04], lR: leg(.02, null, .36), A: { u: [.05, .6, .8], f: [.05, .9, .45] } })], { alt: 1, m: ['hp', 'sh', 'thF'] });
  var EAR = { r: 'c', t: [-.01, .14, .165], e: [.1, .2, 1], hd: [-.25, 1, -.3] };
  add('kneeelbow', 60, [K(.55, { A: EAR }, 1), K(.6, { P: [-.03, .865, 0], sp: [20, 30, 6], nk: [2, 0, 0], A: EAR, lR: leg(.24, .5, .04, { fp: -14 }) }, 2)], { alt: 1, m: ['co', 'thF'] });
  var GU = { r: 'c', t: [.2, .02, .09], e: [.1, -1, .4], hd: [.3, 1, 0], c: 1 }, ST = { P: [0, .835, 0], L: leg(0, null, .16, { fy: 10 }) };
  add('punch', 45, [K(.32, M(ST, { A: GU })), K(.3, M(ST, { pr: [0, -8, 0], sp: [2, -20, 0], nk: [0, 26, 0], aL: GU, aR: { r: 'c', t: [.5, .0, -.03], e: [0, -1, .5], hd: [1, 0, 0], c: 1 } }), 2)], { alt: 1, m: ['sh', 'ua', 'co'] });

  var BA = { u: [.25, -.35, 1], f: [.3, -.1, 1] };
  add('oneleg', 60, [K(1, {}, 1), K(1, { P: [0, .872, -.055], A: BA, lR: leg(.1, .34, .08, { fp: -20 }) }, 2), K(1.6, { P: [.008, .872, -.07], sp: [0, 0, 2], A: BA, lR: leg(.11, .36, .08, { fp: -20 }) }, 1), K(1.6, { P: [-.004, .872, -.06], sp: [0, 0, -1], A: BA, lR: leg(.1, .34, .08, { fp: -20 }) }, 2)], { side: 1, m: ['ca', 'hp', 'thF'] });
  add('heeltoe', 40, [K(.7, { P: [0, .862, 0], A: BA, lL: leg(.12, null, 0), lR: leg(-.12, null, 0), fl: 0 }), K(.6, { P: [.01, .87, -.02], A: BA, lL: leg(0, null, 0), lR: leg(.02, .17, .1, { fp: -5 }), fl: .12 }), K(.6, { P: [0, .862, 0], A: BA, lL: leg(-.12, null, 0), lR: leg(.12, null, 0, { h: -14 }), fl: .24 })], { alt: 1, m: ['ca', 'hp'], walk: .24, line: 1 });

  var CW = { t: [.56, 1.16, .17], e: [-.4, -1, .4], hd: [.12, 1, 0] };
  add('calfst', 12, [K(1.6, { P: [.04, .782, 0], pr: [10, 0, 0], A: CW, lL: leg(.26, null), lR: leg(-.335, null) }, 1), K(2, { P: [.07, .768, 0], pr: [13, 0, 0], A: CW, lL: leg(.26, null), lR: leg(-.335, null) }, 2), K(2, { P: [.07, .768, 0], pr: [13, 0, 0], A: CW, lL: leg(.26, null), lR: leg(-.335, null) }, 1)], { side: 1, wall: ['f', .61], m: ['caR'], hold: 1 });
  var TH = { P: [0, .872, -.03], aL: { t: [.42, 1.2, .2], e: [-.3, -1, .3], hd: [.12, 1, 0] } };
  add('thighst', 8, [K(1.6, M(TH, { aR: { t: [-.17, .81, .13], e: [-.6, .5, .7], hd: [.2, -1, 0], c: .8 }, lR: leg(-.23, .72, .1, { k: [.1, -1, 0], fd: [-.35, 1, 0] }) }), 1), K(2, M(TH, { aR: { t: [-.14, .82, .13], e: [-.6, .5, .7], hd: [0, -1, 0], c: .8 }, lR: leg(-.19, .745, .1, { k: [-.05, -1, 0], fd: [-.1, 1, 0] }) }), 2), K(2, M(TH, { aR: { t: [-.14, .82, .13], e: [-.6, .5, .7], hd: [0, -1, 0], c: .8 }, lR: leg(-.19, .745, .1, { k: [-.05, -1, 0], fd: [-.1, 1, 0] }) }), 1)], { side: 1, wall: ['f', .47], m: ['thFR'], hold: 1 });
  add('chestst', 30, [K(1.8, { sh: [0, 0], A: { r: 'p', t: [-.17, .02, .03], e: [-1, .2, .7], hd: [0, -1, -.6] } }, 1), K(2, { sp: [-7, 0, 0], sh: [-.05, 0], A: { r: 'p', t: [-.27, .08, .03], e: [-1, .2, .5], hd: [-.3, -1, -.6] } }, 2), K(2, { sp: [-7, 0, 0], sh: [-.05, 0], A: { r: 'p', t: [-.27, .08, .03], e: [-1, .2, .5], hd: [-.3, -1, -.6] } }, 1)], { m: ['ch', 'sh'], hold: 1 });
  var HS = function (a, x, y) { var r = a * rad; return M(SUP, { lL: BENT, lR: leg(.8 * Math.cos(r), .11 + .8 * Math.sin(r), .085, { k: [-1, .4, 0], fd: [-Math.sin(r), Math.cos(r) + .15, 0] }), A: { t: [x, y, .02], e: [.2, -.3, 1], hd: [.4, .6, -1], c: .4 } }); };
  add('hamst', 10, [K(1.6, HS(58, .035, .33), 1), K(2.2, HS(74, .02, .335), 2), K(2, HS(74, .02, .335), 1)], { side: 1, m: ['thBR'], hold: 1 });
  var BU = function (d) { return M(SUP, { nk: [3, 0, 0], lL: leg(.42 - d, .47 + d / 2, .06, { k: [-.3, 1, 0], fd: [.3, 1, 0] }), lR: leg(.02 - d * 1.05, .575 - d * .15, -.1, { k: [.1, .25, 1], fd: [-.2, 1, -.4] }), A: { t: [.085 - d * .6, .33 + d / 4, .15], e: [.2, -.2, 1], hd: [.55, .25, -1], c: .35 } }); };
  add('buttst', 28, [K(1.6, BU(0), 1), K(2.2, BU(.09), 2), K(2, BU(.09), 1)], { side: 1, m: ['glR'], hold: 1 });
  add('catcamel', 12, [K(1.7, { P: [-.01, .455, 0], pr: [37, 0, 0], sp: [48, 0, 0], nk: [20, 0, 0], L: KN, A: HAND }, 2), K(.4, { P: [-.01, .455, 0], pr: [45, 0, 0], sp: [48, 0, 0], nk: [20, 0, 0], L: KN, A: HAND }), K(1.7, { P: [.005, .455, 0], pr: [97, 0, 0], sp: [-26, 0, 0], nk: [-10, 0, 0], L: KN, A: HAND }, 1), K(.4, { P: [.005, .455, 0], pr: [92, 0, 0], sp: [-26, 0, 0], nk: [-10, 0, 0], L: KN, A: HAND })], { m: ['ba', 'co'] });
  var CA = function (d) { return { aR: { r: 'c', t: [.21 - d, -.04, -.27 - d], e: [1, -.1, 0], hd: [.1, 0, -1] }, aL: { r: 'c', t: [.33 - d, -.02, -.02 + d], e: [.4, -1, .8], hd: [-.1, .7, -.6], c: .3 }, sh: [0, 0] }; };
  add('crossarm', 78, [K(1.6, CA(0), 1), K(2, CA(.03), 2), K(2, CA(.03), 1)], { side: 1, m: ['shR'], zoom: 'top', hold: 1 });
  add('breathe', 90, [K(.5, { A: { u: [.05, -1, .2], f: [.1, -1, .15] } }), K(4, { A: { u: [.1, .05, 1], f: [.15, .15, 1] }, sp: [-2, 0, 0] }, 1), K(5, { A: { u: [.05, -1, .2], f: [.1, -1, .15] } }, 2)], { m: ['ch', 'co'] });

  function track(id) {
    var m = moves[id]; if (m.tr) return m.tr;
    var k = m.keys.slice(); if (m.feet) k.forEach(function (q) { q.p.lL = leg(0, null, m.feet, { fy: 8 }); q.p.lR = leg(0, null, m.feet, { fy: 8 }); });
    if (m.alt) k = k.concat(m.keys.map(function (q) { return { t: q.t, p: swap(q.p), b: q.b }; }));
    var T = 0; k = k.map(function (q, i) { var d = i === 0 && m.up ? m.up : q.t; T += d; return { d: d, p: q.p, b: i === 0 && m.upb ? m.upb : q.b, end: T }; });
    return (m.tr = { k: k, T: T });
  }
  /* key 0 is reached at the end of its own time, coming from the last key */
  function at(id, t) {
    var m = moves[id], tr = track(id), k = tr.k, i = 0, n = Math.floor(t / tr.T); t -= n * tr.T;
    while (i < k.length - 1 && t > k[i].end) i++;
    var a = k[(i + k.length - 1) % k.length], b = k[i], x = Math.min(1, (t - (b.end - b.d)) / b.d), s = m.lin ? x : x * x * (3 - 2 * x), p;
    p = mix(a.p, b.p, s);
    if (m.walk) { var h = i >= k.length / 2 ? 1 : 0, f0 = a.p.fl; if (i === 0 || i === k.length / 2) f0 = 0; p.fl = f0 + (b.p.fl - f0) * s + (h ? m.walk : 0); }
    return { p: p, b: b.b, i: i, n: n };
  }

  /* ---- drawing ---- */
  var PEOPLE = {
    w: { skin: '#B97A50', skinD: '#8E5835', top: '#F4F1E6', topD: '#C9C3AE', leg: '#24407C', legD: '#152A56', hair: '#2A2226', hairD: '#6E6668', shoe: '#E8ECF4', shoeD: '#8892A8', wom: 1, trim: '#1E7F63' },
    m: { skin: '#A9693F', skinD: '#7C4A29', top: '#F6D65B', topD: '#C79F1E', leg: '#2B3350', legD: '#171C30', hair: '#5A5557', hairD: '#8D8789', shoe: '#E8ECF4', shoeD: '#8892A8', trim: '#24407C' }
  };
  var HOT = '#F0452B';
  function hull(p) {
    p.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }); var lo = [], up = [], i, c = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); };
    for (i = 0; i < p.length; i++) { while (lo.length > 1 && c(lo[lo.length - 2], lo[lo.length - 1], p[i]) <= 0) lo.pop(); lo.push(p[i]); }
    for (i = p.length - 1; i >= 0; i--) { while (up.length > 1 && c(up[up.length - 2], up[up.length - 1], p[i]) <= 0) up.pop(); up.push(p[i]); }
    lo.pop(); up.pop(); return lo.concat(up);
  }
  function draw(g, s, cam, who, parts) {
    var C = PEOPLE[who[0]], q = function (p) { return cam.pt(p); }, z = cam.z, lw = Math.max(1, z * .009);
    function poly(balls) { var pts = []; balls.forEach(function (b) { var c = q(b[0]), r = b[1] * z; for (var i = 0; i < 20; i++) { var a = i * Math.PI / 10; pts.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); } }); pts = hull(pts); var P = new Path2D(); pts.forEach(function (p, i) { if (i) P.lineTo(p[0], p[1]); else P.moveTo(p[0], p[1]); }); P.closePath(); return P; }
    function blobs(path, list) { /* warm patches where the muscle works, only on the side we can see */
      list.forEach(function (b) { var f = dot(b.n, cam.to); if (f < -.35) return; var c = q(b.p), r = b.r * z, G = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], r), a = Math.min(1, .55 + f); G.addColorStop(0, HOT); G.addColorStop(.45, HOT); G.addColorStop(1, 'rgba(240,69,43,0)'); g.save(); g.clip(path); g.globalAlpha = Math.max(.35, a) * .92; g.fillStyle = G; g.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); g.restore(); });
    }
    function group(items) { /* outline first, then fills, so joints look whole */
      g.lineJoin = 'round'; items.forEach(function (i) { i.path = poly(i.b); g.lineWidth = lw * 2; g.strokeStyle = i.d; g.stroke(i.path); });
      items.forEach(function (i) { g.fillStyle = i.c; g.fill(i.path); if (i.m) blobs(i.path, i.m); if (i.x) i.x(); });
    }
    function has(k, side) { return parts.indexOf(k) >= 0 || (side === 1 && parts.indexOf(k + 'R') >= 0); }
    var Pf = s.P[0], Pu = s.P[1], Pr = s.P[2], Cf = s.C[0], Cu = s.C[1], Cr = s.C[2], neg = function (v) { return [-v[0], -v[1], -v[2]]; }, G = [];
    function dep(p) { return dot(p, cam.to3); }
    /* legs */
    s.leg.forEach(function (l) {
      var ax = unit(sub(l.j, l.a)), fr = unit(V(Pf, ax, -dot(Pf, ax))), sx = unit(sub(l.e, l.j)), bend = sub(V(l.a, sub(l.e, l.a), .5), l.j), sf = len(bend) > .06 ? unit(V(neg(bend), sx, dot(bend, sx))) : unit(V(Pf, sx, -dot(Pf, sx))), out = V([0, 0, 0], Pr, l.s), mt = [], ms = [];
      if (len(bend) > .06) fr = unit(V(neg(bend), ax, dot(bend, ax)));
      if (has('thF', l.s)) mt.push({ p: V(mid(l.a, l.j, .5), fr, .045), n: fr, r: .13 }); if (has('thB', l.s)) mt.push({ p: V(mid(l.a, l.j, .55), fr, -.045), n: neg(fr), r: .13 });
      if (has('hp', l.s)) mt.push({ p: V(mid(l.a, l.j, .12), out, .07), n: out, r: .12 }); if (has('gl', l.s)) mt.push({ p: V(mid(l.a, l.j, .02), Pf, -.08), n: neg(Pf), r: .13 });
      if (has('ca', l.s)) ms.push({ p: V(mid(l.j, l.e, .33), sf, -.03), n: neg(sf), r: .11 }); if (has('caF', l.s)) ms.push({ p: V(mid(l.j, l.e, .4), sf, .025), n: sf, r: .11 });
      var fs = l.fd, dn = unit(V(sx, fs, -dot(sx, fs))), heel = V(V(l.e, fs, -.035), dn, .035), ball = V(V(l.e, fs, .115), dn, .05), toe = V(V(l.e, fs, .165), dn, .053);
      var h = C.wom ? .1 : .09, it = [
        { b: [[l.e, .03], [heel, .038], [ball, .028], [toe, .022]], c: C.shoe, d: C.shoeD, k: dep(mid(l.e, toe, .5)) },
        { b: [[l.j, .053], [V(mid(l.j, l.e, .3), sf, -.012), .054], [l.e, .036]], c: C.leg, d: C.legD, k: dep(mid(l.j, l.e, .5)), m: ms },
        { b: [[l.a, h], [V(mid(l.a, l.j, .45), fr, .008), .078], [l.j, .056]], c: C.leg, d: C.legD, k: dep(mid(l.a, l.j, .5)), m: mt }];
      it.sort(function (a, b) { return a.k - b.k; }); G.push({ k: dep(l.a) - .12 + 2.5 * Math.max(0, dep(l.j) - dep(l.a) - .12), f: function () { group(it); } });
    });
    /* trunk */
    var wa = s.waist, pe = s.pel, ch = s.che, bel = C.wom ? .02 : .042, mc = [], mp = [], bk = neg(Cf);
    if (has('ch')) { mc.push({ p: V(V(V(ch, Cu, -.07), Cf, .09), Cr, .075), n: Cf, r: .11 }, { p: V(V(V(ch, Cu, -.07), Cf, .09), Cr, -.075), n: Cf, r: .11 }); }
    if (has('ba')) mc.push({ p: V(V(ch, Cu, -.08), Cf, -.085), n: bk, r: .17 }, { p: V(V(wa, Cu, .03), Cf, -.07), n: bk, r: .13 });
    if (has('co')) { mc.push({ p: V(V(wa, Cu, .0), Cf, .09), n: Cf, r: .14 }, { p: V(wa, Cr, .1), n: Cr, r: .1 }, { p: V(wa, Cr, -.1), n: neg(Cr), r: .1 }); }
    if (has('gl', 1)) mp.push({ p: V(V(pe, Pf, -.08), Pr, .06), n: neg(Pf), r: .12 }); if (has('gl')) mp.push({ p: V(V(pe, Pf, -.08), Pr, -.06), n: neg(Pf), r: .12 });
    if (has('sh')) mc.push({ p: V(s.arm[0].a, Cu, .02), n: Cr.map(function (v, i) { return -v + Cu[i] * .5; }), r: .09 }, { p: V(s.arm[1].a, Cu, .02), n: Cr.map(function (v, i) { return v + Cu[i] * .5; }), r: .09 });
    var hem = C.wom ? .06 : .015, sL = s.arm[0].a, sR = s.arm[1].a;
    var shirt = [[mid(ch, sL, .8), .062], [mid(ch, sR, .8), .062], [V(V(V(ch, Cu, -.1), Cf, .035), Cr, .07), .085], [V(V(V(ch, Cu, -.1), Cf, .035), Cr, -.07), .085], [V(V(V(ch, Cu, -.1), Cf, -.02), Cr, .07), .08], [V(V(V(ch, Cu, -.1), Cf, -.02), Cr, -.07), .08], [V(V(wa, Cr, .06), Cf, bel * .5), .085], [V(V(wa, Cr, -.06), Cf, bel * .5), .085], [V(V(wa, Cf, bel), Cu, -.03), .1]];
    var low = [[V(V(wa, Pr, .058), Cf, bel * .5), .086], [V(V(wa, Pr, -.058), Cf, bel * .5), .086], [V(V(wa, Cf, bel), Cu, -.03), .1], [V(V(pe, Pr, .065), Pu, .09 - hem), C.wom ? .108 : .096], [V(V(pe, Pr, -.065), Pu, .09 - hem), C.wom ? .108 : .096]];
    var hipb = [[V(V(pe, Pr, .062), Pu, .02), .1], [V(V(pe, Pr, -.062), Pu, .02), .1]];
    G.push({ k: dep(pe) * .4 + dep(ch) * .6, trunk: 1, f: function () { group([{ b: hipb, c: C.leg, d: C.legD, m: mp }]); group([{ b: low, c: C.top, d: C.topD, m: mp.concat(mc) }, { b: shirt, c: C.top, d: C.topD, m: mc }]); } });
    /* arms */
    s.arm.forEach(function (a) {
      var ua = unit(sub(a.j, a.a)), out = V([0, 0, 0], Cr, a.s), mu = [], mf = [], ea = unit(sub(a.e, a.j)), hand = V(a.e, a.hd, .055), it;
      if (has('sh', a.s)) mu.push({ p: V(V(a.a, ua, .05), out, .03), n: out, r: .1 }); if (has('ua')) mu.push({ p: V(mid(a.a, a.j, .55), Cf, -.02), n: bk, r: .11 });
      if (has('fa')) mf.push({ p: mid(a.j, a.e, .45), n: cam.to3, r: .1 });
      it = [{ b: [[a.a, .054], [mid(a.a, a.j, .5), .05], [a.j, .038]], c: C.skin, d: C.skinD, k: dep(mid(a.a, a.j, .5)), m: mu }, { b: [[a.a, .058], [mid(a.a, a.j, .52), .058]], c: C.top, d: C.topD, k: dep(mid(a.a, a.j, .5)) + .0001, m: mu }, { b: [[a.j, .038], [mid(a.j, a.e, .3), .04], [a.e, .026]], c: C.skin, d: C.skinD, k: dep(mid(a.j, a.e, .5)), m: mf }];
      /* hand: palm, then fingers that open and close */
      var side = unit(cross(a.hd, Math.abs(dot(a.hd, cam.to3)) > .9 ? Cu : cam.to3)), thumb = dot(side, Cr) * a.s > 0 ? -1 : 1, kH = dep(hand) + .001, fl = 1 - a.c;
      if (cam.fingers || a.sp > .01) {
        it.push({ b: [[V(a.e, a.hd, .02), .024], [V(V(a.e, a.hd, .07), side, .022), .017], [V(V(a.e, a.hd, .07), side, -.022), .017]], c: C.skin, d: C.skinD, k: kH });
        [-1.5, -.5, .5, 1.5].forEach(function (n, i) { var b = V(V(a.e, a.hd, .078), side, n * .0175), t = V(V(b, a.hd, .012 + .058 * fl * (i === 0 || i === 3 ? .86 : 1)), side, n * .017 * a.sp); it.push({ b: [[b, .0105], [t, .0095]], c: C.skin, d: C.skinD, k: kH + .001 }); });
        it.push({ b: [[V(V(a.e, a.hd, .035), side, thumb * .025), .0125], [V(V(a.e, a.hd, .06 + .012 * fl), side, thumb * (.035 + .035 * a.sp)), .0105]], c: C.skin, d: C.skinD, k: kH + .002 });
      } else it.push({ b: a.c > .5 ? [[V(a.e, a.hd, .04), .036]] : [[V(a.e, a.hd, .02), .025], [V(a.e, a.hd, .075), .026], [V(a.e, a.hd, .125), .017]], c: C.skin, d: C.skinD, k: kH });
      it.sort(function (x, y) { return x.k - y.k; }); G.push({ k: (dep(a.a) * .6 + dep(a.j) + dep(a.e) * 1.2) / 2.8 + .02, f: function () { group(it); } });
    });
    /* head: hair behind, face in front, features only when they face us */
    var Hf = s.H[0], Hu = s.H[1], Hr = s.H[2], hd = s.head, face = dot(Hf, cam.to3), mn = has('nk') ? [{ p: mid(s.neck, hd, .25), n: cam.to3, r: .1 }] : null;
    function at3(f, u, r) { return V(V(V(hd, Hf, f), Hu, u), Hr, r); }
    G.push({ k: dep(hd) + (dep(hd) > dep(ch) ? .05 : -.02), f: function () {
      group([{ b: [[V(s.neck, Cu, -.03), .052], [mid(s.neck, hd, .5), .046]], c: C.skin, d: C.skinD, m: mn }]);
      var hair = [[at3(-.028, .022, 0), .099], [at3(-.005, .045, 0), .088]], fc = [[at3(.018, .012, 0), .087], [at3(.03, -.045, 0), .062]], ear = Hr, eS = dot(Hr, cam.to3) > 0 ? 1 : -1;
      var bun = { b: [[at3(-.125, .015, 0), .045]], c: C.hair, d: C.hair };
      var H1 = { b: hair, c: C.hair, d: C.hair }, F1 = { b: fc, c: C.skin, d: C.skinD };
      if (C.wom && face > 0) group([bun]);
      if (face > -.25) { group([H1]); group([F1]); group([{ b: [[at3(-.012, .078, .035), .034], [at3(-.012, .078, -.035), .034], [at3(.035, .078, 0), .03], [at3(-.05, .06, 0), .04]], c: C.hair, d: C.hair }]); } else { group([F1]); group([H1]); }
      if (C.wom && face <= 0) group([bun]);
      if (Math.abs(dot(Hr, cam.to3)) > .2) { group([{ b: [[at3(-.012, -.004, eS * .083), .02]], c: C.skin, d: C.skinD }]); if (!C.wom) group([{ b: [[at3(.004, .035, eS * .08), .015]], c: C.hairD, d: C.hairD }]); }
      var dt = function (p, r, c, n) { if (dot(n, cam.to3) < .12) return; var o = q(p); g.fillStyle = c; g.beginPath(); g.arc(o[0], o[1], r * z, 0, 7); g.fill(); }, ink = '#24161A';
      [-1, 1].forEach(function (e) { var n = unit(V(Hf, Hr, e * .45)); dt(at3(.092, .008, e * .034), .0085, ink, n);
        if (dot(n, cam.to3) > .12) { g.strokeStyle = C.hair; g.lineWidth = z * .007; g.lineCap = 'round'; var a = q(at3(.09, .033, e * .018)), b = q(at3(.08, .034, e * .052)); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); if (!C.wom) { var o = q(at3(.096, .007, e * .034)); g.lineWidth = z * .005; g.strokeStyle = ink; g.beginPath(); g.ellipse(o[0], o[1], z * .022 * Math.max(.25, dot(n, cam.to3)), z * .019, 0, 0, 7); g.stroke(); } } });
      if (C.wom) dt(at3(.1, .04, 0), .006, '#B3202A', Hf);
      group([{ b: [[at3(.1, -.012, 0), .009], [at3(.108, -.024, 0), .012]], c: C.skin, d: Math.abs(face) < .5 ? C.skinD : C.skin }]);
      if (!C.wom && face > -.1) group([{ b: [[at3(.092, -.043, .02), .008], [at3(.1, -.04, 0), .009], [at3(.092, -.043, -.02), .008]], c: C.hair, d: C.hair }]);
      if (face > .05) { var a = q(at3(.083, -.062, .026)), m = q(at3(.093, -.074, 0)), b = q(at3(.083, -.062, -.026)); g.strokeStyle = '#6B2A22'; g.lineWidth = z * .007; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(m[0], m[1], b[0], b[1]); g.stroke(); }
    } });
    G.sort(function (a, b) { return a.k - b.k; }).forEach(function (x) { x.f(); });
  }
  /* where the working muscles sit on the posed body: place, direction it faces, size */
  function spots(s, parts) {
    var o = [], Pf = s.P[0], Pr = s.P[2], Cf = s.C[0], Cu = s.C[1], Cr = s.C[2], bk = V([0, 0, 0], Cf, -1), ch = s.che, wa = s.waist, pe = s.pel;
    function has(k, side) { return parts.indexOf(k) >= 0 || (side === 1 && parts.indexOf(k + 'R') >= 0); }
    function put(p, n, r) { o.push({ p: p, n: unit(n), r: r }); }
    s.leg.forEach(function (l) {
      var ax = unit(sub(l.j, l.a)), sx = unit(sub(l.e, l.j)), b = sub(ax, sx), f = len(b) > .25 ? b : Pf, fr = unit(V(f, ax, -dot(f, ax))), sf = unit(V(f, sx, -dot(f, sx))), out = V([0, 0, 0], Pr, l.s);
      if (has('thF', l.s)) put(V(mid(l.a, l.j, .52), fr, .06), fr, .15); if (has('thB', l.s)) put(V(mid(l.a, l.j, .55), fr, -.06), V([0, 0, 0], fr, -1), .15);
      if (has('hp', l.s)) put(V(mid(l.a, l.j, .05), out, .08), out, .12); if (has('gl', l.s)) put(V(V(l.a, Pf, -.1), Pr, -l.s * .01), V([0, 0, 0], Pf, -1), .125);
      if (has('ca', l.s)) put(V(mid(l.j, l.e, .33), sf, -.045), V([0, 0, 0], sf, -1), .115); if (has('caF', l.s)) put(V(mid(l.j, l.e, .4), sf, .035), sf, .12);
    });
    if (has('ch')) [-1, 0, 1].forEach(function (k) { put(V(V(V(ch, Cu, -.055 + Math.abs(k) * .012), Cf, .1), Cr, k * .085), Cf, .115); });
    if (has('ba')) { put(V(V(ch, Cu, -.1), Cf, -.1), bk, .17); put(V(V(wa, Cu, .02), Cf, -.08), bk, .13); }
    if (has('co')) { [.06, -.03, -.11].forEach(function (k) { put(V(V(wa, Cu, k), Cf, .1), Cf, .13); }); [1, -1].forEach(function (k) { put(V(V(wa, Cr, k * .12), Cf, .02), V([0, 0, 0], Cr, k), .13); }); }
    s.arm.forEach(function (a) {
      var u = unit(sub(a.j, a.a)), out = V([0, 0, 0], Cr, a.s); if (has('sh', a.s)) put(V(V(a.a, u, .03), out, .03), V(out, Cu, .5), .095);
      if (has('ua')) { var b = sub(u, unit(sub(a.e, a.j))), n = len(b) > .2 ? b : bk; n = unit(V(n, u, -dot(n, u))); put(V(mid(a.a, a.j, .55), n, .03), n, .11); } if (has('fa')) put(mid(a.j, a.e, .4), V([0, 0, 0], u, 0.001), .12);
    });
    if (has('nk')) put(mid(s.neck, s.head, .3), Cr, .09), put(mid(s.neck, s.head, .3), V([0, 0, 0], Cr, -1), .09), put(mid(s.neck, s.head, .25), bk, .1);
    return o;
  }
  function camera(az, el, W0, H0, box) {
    var a = az * rad, e = el * rad, R = [Math.cos(a), 0, -Math.sin(a)], T = [Math.sin(a), 0, Math.cos(a)], to3 = [T[0] * Math.cos(e), Math.sin(e), T[2] * Math.cos(e)], U = [-T[0] * Math.sin(e), Math.cos(e), -T[2] * Math.sin(e)], c = { to: to3, to3: to3, R: R, U: U, z: 1, ox: 0, oy: 0 };
    c.raw = function (p) { return [dot(p, R), dot(p, U)]; }; c.pt = function (p) { return [c.ox + dot(p, R) * c.z, c.oy - dot(p, U) * c.z]; };
    if (box) { var b = box(c.raw); c.z = Math.min(W0 / (b[2] - b[0]), H0 / (b[3] - b[1])); c.ox = W0 / 2 - (b[0] + b[2]) / 2 * c.z; c.oy = H0 - (H0 - (b[3] - b[1]) * c.z) * .5 + b[1] * c.z; }
    return c;
  }
  function points(s) { var o = [[s.head, .13], [s.che, .13], [s.pel, .13]]; s.leg.forEach(function (l) { o.push([l.j, .07], [l.e, .08], [V(l.e, l.fd, .17), .05]); }); s.arm.forEach(function (a) { o.push([a.j, .06], [V(a.e, a.hd, .12), .04]); }); return o; }
  function box(id) {
    var m = moves[id], tr = track(id), pts = []; for (var i = 0; i < 24; i++) pts = pts.concat(points(solve(at(id, tr.T * i / 24).p)));
    if (m.zoom === 'top') pts = pts.filter(function (p) { return p[0][1] > .95; }); if (m.zoom === 'hands') pts = pts.filter(function (p) { return p[0][1] > .98 && p[0][1] < 1.5; });
    return function (raw) { var b = [9, 9, -9, -9]; pts.forEach(function (p) { var q = raw(p[0]); b[0] = Math.min(b[0], q[0] - p[1]); b[1] = Math.min(b[1], q[1] - p[1]); b[2] = Math.max(b[2], q[0] + p[1]); b[3] = Math.max(b[3], q[1] + p[1]); }); if (!m.zoom) b[1] = Math.min(b[1], -.12); b[0] -= .06; b[2] += .06; b[3] += .05; if (m.zoom === 'top') { b[0] = Math.min(b[0], raw([0, 1.3, .3])[0], raw([0, 1.3, -.3])[0]) - .03; b[2] = Math.max(b[2], raw([0, 1.3, .3])[0], raw([0, 1.3, -.3])[0]) + .03; } return b; };
  }
  function scene(g, W0, H0, cam, m, p) {
    /* court floor with one white line, and a wall when the move needs it */
    var horizon = cam.pt([-3 * cam.to3[0], 0, -3 * cam.to3[2]]), y0 = Math.min(H0, Math.max(0, horizon[1])), F = 2.6;
    var bg = g.createLinearGradient(0, 0, 0, Math.max(1, y0)); bg.addColorStop(0, '#DCE8F6'); bg.addColorStop(1, '#F4F8FD'); g.fillStyle = bg; g.fillRect(0, 0, W0, H0); var fg = g.createLinearGradient(0, y0, 0, H0); fg.addColorStop(0, '#4C86D2'); fg.addColorStop(.6, '#2C66B8'); fg.addColorStop(1, '#25599F');
    function quad(a, c) { g.fillStyle = c; g.beginPath(); a.forEach(function (v, i) { var o = cam.pt(v); if (i) g.lineTo(o[0], o[1]); else g.moveTo(o[0], o[1]); }); g.closePath(); g.fill(); }
    var w = m.wall, wallq = null;
    if (!w || m.zoom) { g.fillStyle = fg; g.fillRect(0, y0, W0, H0); }
    else { g.fillStyle = fg; g.fillRect(0, y0, W0, H0);
      var t = .1, a = w[1], b = a + (w[0] === 'f' ? t : -t), Z = 1.0, T = 2.6;
      if (w[0] === 'l') { quad([[-Z, 0, a], [Z, 0, a], [Z, T, a], [-Z, T, a]], '#C6D3E6'); quad([[Z, 0, a], [Z, 0, b], [Z, T, b], [Z, T, a]], '#8FA5C4'); }
      else { var n = w[0] === 'f' ? -1 : 1; if (n * cam.to3[0] > -.05) quad([[a, 0, -Z], [a, 0, Z], [a, T, Z], [a, T, -Z]], '#C6D3E6'); if (n * cam.to3[0] <= -.05) wallq = 1; quad([[a, 0, Z * .55], [b, 0, Z * .55], [b, T, Z * .55], [a, T, Z * .55]], '#8FA5C4'); if (wallq) { quad([[a, 0, -Z * .55], [a, 0, Z * .55], [a, T, Z * .55], [a, T, -Z * .55]], 'rgba(143,165,196,.45)'); } }
    }
    if (m.zoom) return;
    if (m.line) { for (var i = -7; i < 9; i++) { var x = i * .24 - (p.fl % .24); quad([[x, .001, -.035], [x + .2, .001, -.035], [x + .2, .001, .035], [x, .001, .035]], '#fff'); } }
    else if (Math.abs(cam.to3[0]) < .75) quad([[-F, 0, .62], [F, 0, .62], [F, 0, .67], [-F, 0, .67]], 'rgba(255,255,255,.9)');
    else quad([[-.62, 0, -F], [-.62, 0, F], [-.68, 0, F], [-.68, 0, -F]], 'rgba(255,255,255,.9)');
  }
  function shadow(g, s, cam) {
    g.fillStyle = 'rgba(8,24,60,.28)'; var bl = [[s.pel, .15], [s.waist, .14], [s.che, .17], [s.head, .09]]; s.leg.forEach(function (l) { bl.push([mid(l.a, l.j, .5), .07], [l.j, .06], [mid(l.j, l.e, .5), .05], [V(l.e, l.fd, .06), .085]); }); s.arm.forEach(function (a) { bl.push([a.j, .045], [V(a.e, a.hd, .05), .05]); });
    var P = new Path2D(); bl.forEach(function (b) { if (b[0][1] > 1 && b[0] !== s.pel && b[0] !== s.waist || b[0][1] > .5 && b[1] < .08) return; var n = 18, i, o; for (i = 0; i <= n; i++) { var a = i / n * 2 * Math.PI; o = cam.pt([b[0][0] + Math.cos(a) * b[1], 0, b[0][2] + Math.sin(a) * b[1]]); if (i) P.lineTo(o[0], o[1]); else P.moveTo(o[0], o[1]); } P.closePath(); }); g.fill(P, 'nonzero');
  }
  function Stage(cv, id, o) {
    this.cv = cv; this.o = o || {}; this.t = 0; this.last = 0; this.on = false; this.rate = 1; this.flip = false; this.set(id);
  }
  Stage.prototype = {
    set: function (id) { this.id = id; this.m = moves[id]; this.b = box(id); this.az = this.m.view; this.goal = this.az; this.t = track(id).k[0].d; this.cam = null; this.cycles = 0; this.breath = null; if (!this.on) this.draw(); },
    look: function (az) { this.goal = az; if (!this.on) { this.az = az; this.cam = null; this.draw(); } },
    size: function () { var r = this.cv.getBoundingClientRect(), d = Math.min(2, w.devicePixelRatio || 1), W0 = Math.round((this.o.w || r.width || 300) * d), H0 = Math.round((this.o.h || r.height || 300) * d); if (this.cv.width !== W0 || this.cv.height !== H0) { this.cv.width = W0; this.cv.height = H0; this.cam = null; } },
    draw: function () {
      this.size(); var g = this.cv.getContext('2d'), W0 = this.cv.width, H0 = this.cv.height; if (!W0 || !H0) return;
      if (Math.abs(this.goal - this.az) > .4) { this.az += (this.goal - this.az) * .16; this.cam = null; }
      if (!this.cam) { this.cam = camera(this.az, 9, W0, H0, this.b); this.cam.fingers = this.m.zoom === 'hands'; }
      var a = at(this.id, this.t), s; if (!this.m.walk) a.p = mix(at(this.id, this.t + track(this.id).T - .08).p, at(this.id, this.t + .08).p, .5); s = solve(a.p); if (a.b && a.b !== this.breath) { this.breath = a.b; if (this.o.breath) this.o.breath(a.b); }
      g.setTransform(1, 0, 0, 1, 0, 0); if (this.flip) g.setTransform(-1, 0, 0, 1, W0, 0);
      if (this.o.bare) g.clearRect(0, 0, W0, H0); else scene(g, W0, H0, this.cam, this.m, a.p); var who = this.o.who || 'w', parts = this.o.parts === false ? [] : this.m.m || []; if (w.HXB) { if (!w.HXB.state(who)) w.HXB.load(who); if (w.HXB.state(who) === 'wait') { var me = this; if (!this.on && !this.hold) { this.hold = true; w.HXB.load(who).then(function () { me.hold = false; me.draw(); }); } return; } }
      if (w.HXB && w.HXB.paint(g, s, this.cam, who, spots(s, parts), !this.m.zoom)) return;
      if (!this.m.zoom) shadow(g, s, this.cam); draw(g, s, this.cam, who, parts);
    },
    tick: function (now) { var d = this.last ? Math.min(.1, (now - this.last) / 1000) : 0; this.last = now; this.t += d * this.rate; if (this.after) this.after(); this.draw(); },
    play: function () { if (this.on) return; this.on = true; this.last = 0; var me = this; (function f(n) { if (!me.on) return; if (n) me.tick(n); me.raf = w.requestAnimationFrame(f); })(0); },
    stop: function () { this.on = false; w.cancelAnimationFrame(this.raf); }
  };
  w.HXF = { moves: moves, stage: function (c, id, o) { return new Stage(c, id, o); }, solve: solve, at: at, track: track, D: D };
})(typeof window === 'undefined' ? globalThis : window);
