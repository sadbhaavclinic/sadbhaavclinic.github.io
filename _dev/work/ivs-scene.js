/* IOL vision simulator: original drawn street scene (driver's view, Ahmedabad-style road).
   Three depth layers: far (road, buildings, signs), mid (dashboard, about 70 cm), near (phone, about 40 cm). */
var IVS_W = 1200, IVS_H = 675;
function ivsCanvas(w, h) { var c = document.createElement('canvas'); c.width = w || IVS_W; c.height = h || IVS_H; return c; }
function ivsRng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

var IVS_SCENE = (function () {
  var W = IVS_W, H = IVS_H, VX = 600, VY = 298;
  function P(s, xb) { return { x: VX + s * (xb - VX), y: VY + s * (H - VY) }; } // point on a ground line, s = 0 at horizon, 1 at bottom
  var XB = { bld: -1300, kerbL: -800, laneL: -120, med0: 1350, med1: 1440, laneR: 2300, kerbR: 3100, bldR: 3600, tree: -1050, lamp: -900 };

  function shade(hex, f) { // f < 1 darker
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r * f) + ',' + Math.round(g * f) + ',' + Math.round(b * f) + ')';
  }
  function poly(c, pts, fill) { c.beginPath(); c.moveTo(pts[0].x, pts[0].y); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } }
  // text on a parallelogram: o = origin (bottom-left), u = along, v = up
  function skewText(c, txt, o, u, v, col, bold) {
    c.save();
    var lu = Math.hypot(u.x, u.y), lv = Math.hypot(v.x, v.y);
    c.setTransform(u.x / lu, u.y / lu, -v.x / lv, -v.y / lv, o.x, o.y);
    var fs = lv * 0.72; c.font = (bold ? 'bold ' : '') + fs.toFixed(1) + 'px Arial, sans-serif';
    c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillStyle = col;
    var tw = c.measureText(txt).width, sc = Math.min(1, lu * 0.9 / tw);
    c.translate(lu / 2, -lv / 2); c.scale(sc, 1); c.fillText(txt, 0, 0);
    c.restore();
  }

  var SHOPS = ['MEDICAL', 'SWEETS', 'OPTICAL', 'MOBILE', 'TEA HOUSE', 'TAILOR', 'BANK', 'HARDWARE', 'BAKERY', 'PHARMACY', 'CLOTHES', 'BOOKS'];
  var SIGNC = ['#c0392b', '#1f6fb2', '#1e8449', '#b9770e', '#6c3483', '#117a65', '#a04000', '#1a5276'];
  var WALLC = ['#d9c9a8', '#cfd6d9', '#e3d3c1', '#c9b9a3', '#d7c4b0', '#bfc9c2', '#e0cfa9', '#c2b4a6'];

  function buildings(c, night, R, lights, side) {
    var xb = side < 0 ? XB.bld : XB.bldR, smax = side < 0 ? 0.36 : 0.24, s = 0.015;
    var list = [];
    while (s < smax) { var len = 0.025 + R() * 0.05 * (0.4 + s * 3); list.push([s, Math.min(smax + 0.02, s + len)]); s += len; }
    list.forEach(function (seg, i) {
      var s0 = seg[0], s1 = seg[1], hb = 650 + R() * 650, wall = WALLC[Math.floor(R() * WALLC.length)];
      function pt(u, v) { var ss = s0 + u * (s1 - s0), b = P(ss, xb); return { x: b.x, y: b.y - ss * hb * v }; }
      var f = night ? 0.22 : (side < 0 ? 1 : 0.88);
      poly(c, [pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)], shade(wall, f));
      // roof line
      c.strokeStyle = night ? '#0b0d14' : shade(wall, 0.7); c.lineWidth = Math.max(1, s1 * 5);
      c.beginPath(); var a = pt(0, 1), b2 = pt(1, 1); c.moveTo(a.x, a.y); c.lineTo(b2.x, b2.y); c.stroke();
      // windows
      var cols = Math.max(2, Math.round((s1 - s0) * 40)), rows = Math.max(2, Math.round(hb / 220));
      for (var r = 0; r < rows; r++) for (var k = 0; k < cols; k++) {
        var u0 = (k + 0.25) / cols, u1 = (k + 0.75) / cols, v0 = 0.34 + r * (0.6 / rows), v1 = v0 + 0.55 * (0.6 / rows);
        var lit = night && R() < 0.45;
        poly(c, [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)], lit ? (R() < 0.5 ? '#ffd98a' : '#fff2c4') : (night ? '#141824' : '#5d6d7e'));
      }
      // shop sign band
      var sc = SIGNC[Math.floor(R() * SIGNC.length)], v0 = 0.12, v1 = 0.24;
      poly(c, [pt(0.06, v0), pt(0.94, v0), pt(0.94, v1), pt(0.06, v1)], sc);
      if (night) { c.save(); c.globalAlpha = 0.25; poly(c, [pt(0.04, v0 - 0.02), pt(0.96, v0 - 0.02), pt(0.96, v1 + 0.02), pt(0.04, v1 + 0.02)], sc); c.restore(); }
      var o = side < 0 ? pt(0.94, v0) : pt(0.06, v0), e = side < 0 ? pt(0.06, v0) : pt(0.94, v0), t = side < 0 ? pt(0.94, v1) : pt(0.06, v1);
      // text reads left to right on screen
      var L = o.x < e.x ? o : e, Rt = o.x < e.x ? e : o, top = o.x < e.x ? t : (side < 0 ? pt(0.06, v1) : pt(0.94, v1));
      skewText(c, SHOPS[(i * 5 + (side < 0 ? 0 : 3)) % SHOPS.length], L, { x: Rt.x - L.x, y: Rt.y - L.y }, { x: top.x - L.x, y: top.y - L.y }, night ? '#fff8e0' : '#ffffff', true);
      // shop opening (shutter / dark doorway)
      poly(c, [pt(0.1, 0), pt(0.9, 0), pt(0.9, 0.11), pt(0.1, 0.11)], night ? (R() < 0.6 ? '#f3c66b' : '#1a1a1a') : '#4a4440');
    });
  }

  function lampPost(c, s, xb, dir, night, lights, far) {
    var b = P(s, xb), h = s * 950, top = { x: b.x, y: b.y - h };
    c.strokeStyle = night ? '#1c1f26' : '#59606a'; c.lineWidth = Math.max(1.2, s * 14);
    c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(top.x, top.y); c.lineTo(top.x + dir * s * 160, top.y + s * 20); c.stroke();
    var lx = top.x + dir * s * 160, ly = top.y + s * 26;
    c.fillStyle = night ? '#ffd08a' : '#cfd3d6'; c.beginPath(); c.ellipse(lx, ly, Math.max(2, s * 26), Math.max(1, s * 8), 0, 0, 6.283); c.fill();
    if (night) {
      lights.push({ x: lx, y: ly + 1, s: Math.max(2.2, s * 18), c: [255, 196, 120], k: 'lamp' });
      // pool of light on the road
      var g = P(s, xb + dir * 250), gr = c.createRadialGradient(g.x, g.y, 1, g.x, g.y, s * 600);
      gr.addColorStop(0, 'rgba(255,190,110,0.30)'); gr.addColorStop(1, 'rgba(255,190,110,0)');
      c.fillStyle = gr; c.beginPath(); c.ellipse(g.x, g.y, s * 650, s * 160, 0, 0, 6.283); c.fill();
    }
  }

  function tree(c, s, xb, night, R) {
    var b = P(s, xb), h = s * 420;
    c.fillStyle = night ? '#120e0a' : '#6b4f35'; c.fillRect(b.x - s * 12, b.y - h, s * 24, h);
    for (var i = 0; i < 6; i++) {
      var r = s * (90 + R() * 70), x = b.x + (R() - 0.5) * s * 220, y = b.y - h - s * (40 + R() * 150);
      c.fillStyle = night ? '#0b130d' : ['#3f7d3a', '#4d8f45', '#35693a', '#5a9a4c'][i % 4];
      c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
    }
  }

  function carRear(c, x, yb, w, col, night, lights) {
    var h = w * 0.78;
    c.fillStyle = night ? '#121317' : col; roundRect(c, x - w / 2, yb - h, w, h * 0.92, w * 0.12); c.fill();
    c.fillStyle = night ? '#07080a' : '#2b3a46'; roundRect(c, x - w * 0.38, yb - h * 0.95, w * 0.76, h * 0.36, w * 0.08); c.fill(); // rear glass
    c.fillStyle = night ? '#151515' : '#e8e8e8'; c.fillRect(x - w * 0.16, yb - h * 0.42, w * 0.32, h * 0.13); // number plate (blank)
    c.fillStyle = night ? '#ff2a1a' : '#b3261e';
    c.fillRect(x - w * 0.47, yb - h * 0.5, w * 0.16, h * 0.1); c.fillRect(x + w * 0.31, yb - h * 0.5, w * 0.16, h * 0.1);
    c.fillStyle = '#111'; c.fillRect(x - w * 0.46, yb - h * 0.1, w * 0.18, h * 0.12); c.fillRect(x + w * 0.28, yb - h * 0.1, w * 0.18, h * 0.12);
    if (night) { var ts = Math.max(2, w * 0.05); lights.push({ x: x - w * 0.39, y: yb - h * 0.45, s: ts, c: [255, 40, 25], k: 'tail' }); lights.push({ x: x + w * 0.39, y: yb - h * 0.45, s: ts, c: [255, 40, 25], k: 'tail' }); }
  }
  function autoRear(c, x, yb, w, night, lights) {
    var h = w * 1.1;
    c.fillStyle = night ? '#0d0d0d' : '#1d1d1d'; roundRect(c, x - w / 2, yb - h, w, h * 0.5, w * 0.3); c.fill(); // canvas hood
    c.fillStyle = night ? '#232a12' : '#e8c51a'; c.fillRect(x - w / 2, yb - h * 0.52, w, h * 0.4); // yellow body
    c.fillStyle = night ? '#141a0c' : '#2f8a3a'; c.fillRect(x - w / 2, yb - h * 0.16, w, h * 0.08);
    c.fillStyle = '#111'; c.fillRect(x - w * 0.5, yb - h * 0.08, w * 0.2, h * 0.08); c.fillRect(x + w * 0.3, yb - h * 0.08, w * 0.2, h * 0.08);
    if (night) { lights.push({ x: x - w * 0.36, y: yb - h * 0.3, s: Math.max(1.8, w * 0.05), c: [255, 50, 30], k: 'tail' }); lights.push({ x: x + w * 0.36, y: yb - h * 0.3, s: Math.max(1.8, w * 0.05), c: [255, 50, 30], k: 'tail' }); }
  }
  function carFront(c, x, yb, w, col, night, lights) {
    var h = w * 0.75;
    c.fillStyle = night ? '#101114' : col; roundRect(c, x - w / 2, yb - h, w, h * 0.9, w * 0.12); c.fill();
    c.fillStyle = night ? '#08090b' : '#33424e'; roundRect(c, x - w * 0.4, yb - h * 0.95, w * 0.8, h * 0.34, w * 0.06); c.fill();
    c.fillStyle = night ? '#fffbe8' : '#dfe6ea'; c.fillRect(x - w * 0.46, yb - h * 0.45, w * 0.2, h * 0.11); c.fillRect(x + w * 0.26, yb - h * 0.45, w * 0.2, h * 0.11);
    if (night) { var s = Math.max(3, w * 0.08); lights.push({ x: x - w * 0.36, y: yb - h * 0.4, s: s, c: [255, 252, 235], k: 'head' }); lights.push({ x: x + w * 0.36, y: yb - h * 0.4, s: s, c: [255, 252, 235], k: 'head' }); }
  }
  function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  function drawFar(c, night, lights) {
    var R = ivsRng(7);
    var g = c.createLinearGradient(0, 0, 0, VY + 30);
    if (night) { g.addColorStop(0, '#050916'); g.addColorStop(1, '#1c2742'); } else { g.addColorStop(0, '#7fb2df'); g.addColorStop(1, '#dbe7ee'); }
    c.fillStyle = g; c.fillRect(0, 0, W, VY + 40);
    // distant skyline
    for (var x = 330; x < 900; x += 14 + R() * 26) {
      var hh = 18 + R() * 60, ww = 16 + R() * 34;
      c.fillStyle = night ? '#121a2c' : '#b8c6cf'; c.fillRect(x, VY - hh, ww, hh + 4);
      if (night) for (var k = 0; k < 4; k++) if (R() < 0.5) { c.fillStyle = '#e9c77e'; c.fillRect(x + 3 + R() * (ww - 6), VY - hh + 4 + R() * (hh - 8), 2, 2); }
    }
    // ground
    var road = [P(0, XB.kerbL), P(0, XB.kerbR), P(1, XB.kerbR), P(1, XB.kerbL)];
    var rg = c.createLinearGradient(0, VY, 0, H);
    if (night) { rg.addColorStop(0, '#20232a'); rg.addColorStop(1, '#0d0e11'); } else { rg.addColorStop(0, '#a3a5a7'); rg.addColorStop(1, '#5f6264'); }
    poly(c, road, rg);
    poly(c, [P(0, XB.bld), P(0, XB.kerbL), P(1, XB.kerbL), P(1, XB.bld)], night ? '#16171a' : '#b9ad98'); // footpath left
    poly(c, [P(0, XB.kerbR), P(0, XB.bldR), P(1, XB.bldR), P(1, XB.kerbR)], night ? '#16171a' : '#b9ad98');
    // kerbs with black/yellow stripes
    function kerb(xb, xb2) {
      for (var i = 0; i < 40; i++) {
        var s0 = Math.pow(i / 40, 1.6), s1 = Math.pow((i + 1) / 40, 1.6);
        poly(c, [P(s0, xb), P(s1, xb), P(s1, xb2), P(s0, xb2)], night ? (i % 2 ? '#2a2610' : '#0c0c0c') : (i % 2 ? '#e2c12a' : '#1d1d1d'));
      }
    }
    kerb(XB.kerbL, XB.kerbL + 60);
    kerb(XB.med0, XB.med1);
    poly(c, [P(0, XB.med0 + 10), P(0, XB.med1 - 10), P(1, XB.med1 - 10), P(1, XB.med0 + 10)], night ? '#0f170f' : '#6f8f4a'); // median green
    kerb(XB.med0, XB.med0 + 18); kerb(XB.med1 - 18, XB.med1);
    // lane dashes
    function dashes(xb) {
      for (var i = 0; i < 24; i++) {
        var s0 = Math.pow(i / 24, 1.9), s1 = s0 + (Math.pow((i + 1) / 24, 1.9) - s0) * 0.5;
        poly(c, [P(s0, xb - 14), P(s1, xb - 14), P(s1, xb + 14), P(s0, xb + 14)], night ? '#5a5a52' : '#f1f1ea');
      }
    }
    dashes(XB.laneL); dashes(XB.laneR);
    // buildings (right first, small), then trees and lamps
    buildings(c, night, R, lights, 1);
    buildings(c, night, R, lights, -1);
    [0.06, 0.1, 0.15].forEach(function (s) { lampPost(c, s, XB.med0 + 45, -1, night, lights); lampPost(c, s, XB.med0 + 45, 1, night, lights); });
    [0.07, 0.13, 0.2, 0.29].forEach(function (s) { tree(c, s, XB.tree, night, R); });
    [0.05, 0.1, 0.17, 0.26].forEach(function (s) { lampPost(c, s, XB.lamp, 1, night, lights); });
    // oncoming traffic (right of the median)
    [[0.05, 2050, '#c9ccd0'], [0.09, 2650, '#8a1f1f'], [0.14, 1900, '#2c3e50']].forEach(function (a) { var p = P(a[0], a[1]); carFront(c, p.x, p.y, a[0] * 760, a[2], night, lights); });
    // traffic ahead
    var t = P(0.06, 600); c.fillStyle = night ? '#0e0f12' : '#d4d8db'; c.fillRect(t.x - 38, t.y - 62, 76, 60); c.fillStyle = night ? '#0a0a0a' : '#2a6db0'; c.fillRect(t.x - 38, t.y - 64, 76, 12); // truck
    if (night) { lights.push({ x: t.x - 32, y: t.y - 12, s: 2.2, c: [255, 40, 25], k: 'tail' }); lights.push({ x: t.x + 32, y: t.y - 12, s: 2.2, c: [255, 40, 25], k: 'tail' }); }
    var a = P(0.15, -470); autoRear(c, a.x, a.y, 0.15 * 600, night, lights);
    var cc = P(0.17, 600); carRear(c, cc.x, cc.y, 0.17 * 760, '#eef0f2', night, lights);
    // overhead direction sign (gantry)
    c.fillStyle = night ? '#15181c' : '#7d858c';
    c.fillRect(436, 160, 9, 200); c.fillRect(778, 160, 9, 186);
    c.fillStyle = night ? '#0d3b22' : '#1b7a43'; roundRect(c, 420, 78, 384, 118, 8); c.fill();
    c.strokeStyle = night ? '#9fb7a8' : '#ffffff'; c.lineWidth = 3; roundRect(c, 426, 84, 372, 106, 6); c.stroke();
    c.fillStyle = night ? '#c9dccf' : '#ffffff'; c.font = 'bold 25px Arial, sans-serif'; c.textBaseline = 'middle';
    c.textAlign = 'left'; c.fillText('Sabarmati', 470, 115); c.textAlign = 'right'; c.fillText('Gandhinagar', 766, 115);
    c.textAlign = 'center'; c.fillText('Motera Stadium', 612, 162);
    c.lineWidth = 4; c.strokeStyle = c.fillStyle;
    arrow(c, 450, 115, -1); arrow(c, 784, 115, 1); upArrow(c, 500, 162);
    if (night) { lights.push({ x: 470, y: 72, s: 2.4, c: [255, 245, 220], k: 'lamp' }); lights.push({ x: 755, y: 72, s: 2.4, c: [255, 245, 220], k: 'lamp' }); }
  }
  function arrow(c, x, y, d) { c.beginPath(); c.moveTo(x - d * 8, y); c.lineTo(x + d * 6, y); c.moveTo(x + d * 6, y); c.lineTo(x, y - 6); c.moveTo(x + d * 6, y); c.lineTo(x, y + 6); c.stroke(); }
  function upArrow(c, x, y) { c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x, y - 10); c.lineTo(x - 7, y - 3); c.moveTo(x, y - 10); c.lineTo(x + 7, y - 3); c.stroke(); }

  function drawMid(c, night, lights) {
    // A-pillars and roof edge
    c.fillStyle = night ? '#050506' : '#26272b';
    poly(c, [{ x: 0, y: 0 }, { x: 70, y: 0 }, { x: 175, y: 470 }, { x: 0, y: 470 }]);
    c.fill();
    poly(c, [{ x: 1200, y: 0 }, { x: 1130, y: 0 }, { x: 1040, y: 460 }, { x: 1200, y: 460 }]); c.fill();
    c.fillRect(0, 0, 1200, 14);
    // rear-view mirror
    c.fillStyle = night ? '#08080a' : '#2d2e32'; c.fillRect(596, 12, 8, 18);
    roundRect(c, 520, 26, 160, 50, 12); c.fill();
    var mg = c.createLinearGradient(0, 32, 0, 70); mg.addColorStop(0, night ? '#1a2133' : '#c6d6e2'); mg.addColorStop(1, night ? '#0b0f18' : '#8ea4b3');
    c.fillStyle = mg; roundRect(c, 528, 32, 144, 38, 9); c.fill();
    // dashboard
    var dg = c.createLinearGradient(0, 440, 0, H);
    if (night) { dg.addColorStop(0, '#141416'); dg.addColorStop(1, '#060607'); } else { dg.addColorStop(0, '#4a4a4f'); dg.addColorStop(1, '#1f1f22'); }
    c.fillStyle = dg; c.beginPath(); c.moveTo(0, 470); c.bezierCurveTo(300, 440, 900, 436, 1200, 462); c.lineTo(1200, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.strokeStyle = night ? '#1f1f22' : '#6a6a70'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 470); c.bezierCurveTo(300, 440, 900, 436, 1200, 462); c.stroke();
    // instrument cluster hood
    c.fillStyle = night ? '#09090a' : '#2a2a2e'; c.beginPath(); c.moveTo(270, 620); c.bezierCurveTo(270, 455, 650, 455, 650, 620); c.closePath(); c.fill();
    dial(c, 385, 548, 70, 0, 140, 20, 'km/h', 0.42, night, lights);
    dial(c, 545, 556, 54, 0, 7, 1, 'x1000 rpm', 0.3, night, lights);
    // centre screen (radio / AC)
    c.fillStyle = night ? '#0c1626' : '#15202e'; roundRect(c, 700, 488, 190, 82, 8); c.fill();
    c.fillStyle = night ? '#9fd2ff' : '#d9ecff'; c.font = 'bold 22px Arial, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('FM 93.5', 716, 514); c.font = '17px Arial, sans-serif'; c.fillText('AC  24\u00b0C   Fan 2', 716, 546);
    // steering wheel
    c.strokeStyle = night ? '#030304' : '#18181b'; c.lineWidth = 46;
    c.beginPath(); c.ellipse(460, 900, 360, 262, 0, 3.6, 5.82); c.stroke();
    c.lineWidth = 3; c.strokeStyle = night ? '#151517' : '#3a3a3f'; c.beginPath(); c.ellipse(460, 900, 384, 286, 0, 3.65, 5.77); c.stroke();
  }
  function dial(c, x, y, r, a0, a1, step, unit, val, night, lights) {
    c.fillStyle = night ? '#050608' : '#101114'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
    c.strokeStyle = night ? '#4a6a8a' : '#9aa0a6'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r - 2, 0, 6.283); c.stroke();
    var A0 = Math.PI * 0.75, A1 = Math.PI * 2.25, n = (a1 - a0) / step;
    c.fillStyle = night ? '#d6ecff' : '#f2f2f2'; c.strokeStyle = c.fillStyle;
    c.font = 'bold ' + Math.round(r * 0.2) + 'px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (var i = 0; i <= n; i++) {
      var a = A0 + (A1 - A0) * i / n, cs = Math.cos(a), sn = Math.sin(a);
      c.lineWidth = 2.5; c.beginPath(); c.moveTo(x + cs * (r - 4), y + sn * (r - 4)); c.lineTo(x + cs * (r - 13), y + sn * (r - 13)); c.stroke();
      c.fillText(String(a0 + i * step), x + cs * (r - 26), y + sn * (r - 26));
    }
    c.font = Math.round(r * 0.15) + 'px Arial, sans-serif'; c.fillText(unit, x, y + r * 0.45);
    var va = A0 + (A1 - A0) * val; c.strokeStyle = '#ff3b2f'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(va) * (r - 14), y + Math.sin(va) * (r - 14)); c.stroke();
    c.fillStyle = '#333'; c.beginPath(); c.arc(x, y, 6, 0, 6.283); c.fill();
  }

  function drawNear(c, night) {
    // phone in a holder on the right air vent (about 40 cm)
    c.fillStyle = night ? '#060607' : '#1c1c1e';
    c.fillRect(960, 640, 60, 35); roundRect(c, 900, 610, 180, 40, 10); c.fill();
    c.save(); c.translate(990, 520); c.rotate(-0.035);
    c.fillStyle = '#0b0b0c'; roundRect(c, -100, -150, 200, 300, 22); c.fill();
    c.fillStyle = night ? '#1b1d22' : '#f7f7f9'; roundRect(c, -90, -138, 180, 276, 14); c.fill();
    c.fillStyle = night ? '#2a2d34' : '#e4e6ea'; c.fillRect(-90, -112, 180, 30);
    c.fillStyle = night ? '#e9ecf1' : '#111'; c.font = 'bold 15px Arial, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('Messages', -78, -97);
    function bubble(y, lines, mine) {
      var h = lines.length * 17 + 12, x = mine ? -40 : -82, w = 152;
      c.fillStyle = mine ? (night ? '#1f5f3a' : '#d7f5df') : (night ? '#33363e' : '#e9ebef'); roundRect(c, x, y, w, h, 9); c.fill();
      c.fillStyle = night ? '#eef1f5' : '#1c1c1c'; c.font = '13px Arial, sans-serif';
      lines.forEach(function (t, i) { c.fillText(t, x + 8, y + 14 + i * 17); });
      return y + h + 8;
    }
    var y = -74;
    y = bubble(y, ['Reminder: eye check-up', 'tomorrow at 10:30 am.'], false);
    y = bubble(y, ['Bring your old glasses', 'and your medicine list.'], false);
    y = bubble(y, ['Thank you, I will', 'come on time.'], true);
    c.restore();
  }

  var cache = {};
  function get(night) {
    var k = night ? 'n' : 'd';
    if (cache[k]) return cache[k];
    var lights = [], far = ivsCanvas(), mid = ivsCanvas(), near = ivsCanvas();
    drawFar(far.getContext('2d'), night, lights);
    drawMid(mid.getContext('2d'), night, lights);
    drawNear(near.getContext('2d'), night);
    // drop far lights hidden behind the dashboard, A-pillars or mirror
    var mc = mid.getContext('2d'), md = mc.getImageData(0, 0, W, H).data;
    lights = lights.filter(function (L) { var x = Math.round(L.x), y = Math.round(L.y); if (x < 0 || y < 0 || x >= W || y >= H) return false; return md[(y * W + x) * 4 + 3] < 20; });
    cache[k] = { far: far, mid: mid, near: near, lights: lights };
    return cache[k];
  }
  return { get: get, W: W, H: H };
})();
