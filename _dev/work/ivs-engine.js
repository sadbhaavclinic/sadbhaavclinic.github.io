/* IOL vision simulator: engine and interface. Teaching illustration only. */
(function () {
  'use strict';
  var W = IVS_W, H = IVS_H;

  /* ---------- Gaussian blur (3 box passes, premultiplied alpha) ---------- */
  function boxes(sigma) { var n = 3, wI = Math.sqrt(12 * sigma * sigma / n + 1), wl = Math.floor(wI); if (wl % 2 === 0) wl--; var wu = wl + 2, m = Math.round((12 * sigma * sigma - n * wl * wl - 4 * n * wl - 3 * n) / (-4 * wl - 4)), s = []; for (var i = 0; i < n; i++) s.push(i < m ? wl : wu); return s; }
  function passH(a, b, w, h, r) {
    var inv = 1 / (r + r + 1);
    for (var y = 0; y < h; y++) {
      var base = y * w * 4;
      for (var ch = 0; ch < 4; ch++) {
        var sum = 0, k;
        for (k = -r; k <= r; k++) sum += a[base + Math.min(w - 1, Math.max(0, k)) * 4 + ch];
        for (var x = 0; x < w; x++) {
          b[base + x * 4 + ch] = sum * inv;
          var ad = Math.min(w - 1, x + r + 1), rm = Math.max(0, x - r);
          sum += a[base + ad * 4 + ch] - a[base + rm * 4 + ch];
        }
      }
    }
  }
  function passV(a, b, w, h, r) {
    var inv = 1 / (r + r + 1), st = w * 4;
    for (var x = 0; x < w; x++) {
      for (var ch = 0; ch < 4; ch++) {
        var col = x * 4 + ch, sum = 0, k;
        for (k = -r; k <= r; k++) sum += a[Math.min(h - 1, Math.max(0, k)) * st + col];
        for (var y = 0; y < h; y++) {
          b[y * st + col] = sum * inv;
          var ad = Math.min(h - 1, y + r + 1), rm = Math.max(0, y - r);
          sum += a[ad * st + col] - a[rm * st + col];
        }
      }
    }
  }
  function blur(src, sigma) {
    var out = ivsCanvas(W, H), oc = out.getContext('2d');
    if (sigma < 0.35) { oc.drawImage(src, 0, 0); return out; }
    var sc = sigma >= 10 ? 0.25 : sigma >= 3 ? 0.5 : 1, w = Math.round(W * sc), h = Math.round(H * sc);
    var t = ivsCanvas(w, h), tc = t.getContext('2d'); tc.drawImage(src, 0, 0, w, h);
    var img = tc.getImageData(0, 0, w, h), d = img.data, n = d.length, a = new Float32Array(n), b = new Float32Array(n), i;
    for (i = 0; i < n; i += 4) { var al = d[i + 3] / 255; a[i] = d[i] * al; a[i + 1] = d[i + 1] * al; a[i + 2] = d[i + 2] * al; a[i + 3] = d[i + 3]; }
    var bx = boxes(sigma * sc);
    for (var p = 0; p < 3; p++) { var r = (bx[p] - 1) / 2; passH(a, b, w, h, r); passV(b, a, w, h, r); }
    for (i = 0; i < n; i += 4) { var A = a[i + 3]; if (A > 0.5) { var f = 255 / A; d[i] = a[i] * f; d[i + 1] = a[i + 1] * f; d[i + 2] = a[i + 2] * f; } else { d[i] = d[i + 1] = d[i + 2] = 0; } d[i + 3] = A; }
    tc.putImageData(img, 0, 0);
    oc.imageSmoothingEnabled = true; oc.imageSmoothingQuality = 'high'; oc.drawImage(t, 0, 0, W, H);
    return out;
  }
  var layerCache = {}, layerCount = 0;
  function blurredLayer(night, name, sigma) {
    var s = Math.round(sigma * 4) / 4, k = (night ? 'n' : 'd') + name + s;
    if (!layerCache[k]) { if (++layerCount > 60) { layerCache = {}; layerCount = 1; } layerCache[k] = blur(IVS_SCENE.get(night)[name], s); }
    return layerCache[k];
  }

  /* ---------- Lenses and states ---------- */
  var CAT = {
    early: { c: 1.0, haze: 0.10, yel: 0.14, ct: 0.08, g: 1, word: 'Slightly hazy' },
    intermediate: { c: 2.4, haze: 0.22, yel: 0.30, ct: 0.18, g: 2, word: 'Cloudy' },
    advanced: { c: 4.5, haze: 0.36, yel: 0.44, ct: 0.32, g: 3, word: 'Very cloudy' },
    mature: { c: 9, haze: 0.62, yel: 0.5, ct: 0.5, g: 4, word: 'Very cloudy' }
  };
  var LENS = {
    healthy: { n: 'Healthy eye', grp: 0, b: [0, 0, 0], ct: 0, halo: 'none',
      t: 'A healthy young eye focuses at every distance. After about 45, reading usually needs glasses because the natural lens stiffens.' },
    cataract: { n: 'Cataract (before surgery)', grp: 0, t: '' },
    mono: { n: 'Monofocal lens (standard)', grp: 1, b: [0, 2.1, 5.2], ct: 0, halo: 'none',
      t: 'Sharp for distance. The dashboard is a little soft, and the phone and reading need glasses. The fewest night-time effects.' },
    monoplus: { n: 'Advanced (enhanced) monofocal lens', grp: 1, b: [0, 1.4, 4.4], ct: 0.01, halo: 'none',
      t: 'Also called an enhanced monofocal. Sharp for distance, with clearer middle vision (dashboard, computer, cooking) than a standard monofocal. Reading still needs glasses. Night vision like a monofocal.' },
    mvision: { n: 'Monovision (two monofocal lenses)', grp: 1, b: [0.5, 0.7, 1.8], ct: 0.03, halo: 'none',
      t: 'Two monofocal lenses: one eye set for distance, the other slightly for near. Together they cover distance, middle and some reading. Not everyone gets used to it, so it is often tried first with contact lenses.' },
    edof: { n: 'EDOF lens', grp: 2, b: [0.25, 0.5, 2.5], ct: 0.02, halo: 'edof',
      t: 'Also called extended depth of focus. Distance plus a useful middle range (dashboard, computer, cooking). Small print usually needs light reading glasses. At night most people notice little; some designs cause mild glare or faint rings around lights.' },
    multi: { n: 'Multifocal / Trifocal lens', grp: 2, b: [0.5, 1.8, 0.7], ct: 0.06, halo: 'tri',
      t: 'Made for far and near, with the least need for glasses. A trifocal is usually better at middle distance (dashboard, computer) than a multifocal made for two distances. Halos and glare around lights at night are common; most people notice them less after a few months.' }
  };
  var IOLS = ['mono', 'monoplus', 'mvision', 'edof', 'multi'];
  var SPLIT_LENS = { multi: 1 };

  /* ---------- Eye conditions ---------- */
  var DIS = {
    none: { n: 'None', g: '' },
    dr: { n: 'Diabetic retinopathy (macula not swollen)', g: 'dr', part: 'retina', centre: 'Normal', side: 'Normal',
      t: 'Often no change in vision at this stage, which is why people with diabetes need a retina check every year. Before cataract surgery the retina is checked and, if needed, treated first.' },
    dme: { n: 'Diabetic macular oedema (swollen centre)', g: 'dr', part: 'retina', centre: 'Blurred, lines bent', side: 'Normal', heavy: 1,
      t: 'The centre of vision is blurred and lines can look wavy. It is treated with injections or laser, and is usually brought under control before cataract surgery, because surgery can make the swelling worse for a while.' },
    vh: { n: 'Bleeding inside the eye (proliferative DR)', g: 'dr', part: 'retina', centre: 'Dark clouds', side: 'Dark clouds', heavy: 1,
      t: 'Dark floating clouds or streaks and a reddish haze. It needs laser or retina surgery (vitrectomy); cataract surgery alone does not clear the blood.' },
    prp: { n: 'After laser for diabetic retinopathy (PRP)', g: 'dr', part: 'retina', centre: 'Normal', side: 'A little dimmer',
      t: 'Side vision and vision in dim light can be a little weaker after laser. The laser protects the eye from bleeding.' },
    amd1: { n: 'Early AMD (age-related macular degeneration)', g: 'amd', part: 'macula', centre: 'Slightly soft', side: 'Normal',
      t: 'Little change: you may need more light to read and straight lines can look slightly bent. Checking each eye with an Amsler grid at home helps catch changes early.' },
    amdga: { n: 'Dry AMD, advanced (geographic atrophy)', g: 'amd', part: 'macula', centre: 'Patches missing', side: 'Normal', heavy: 1,
      t: 'Grey, washed-out patches near the centre make reading and recognising faces hard. Side vision stays, so people can still walk about on their own.' },
    amdwet: { n: 'Wet AMD', g: 'amd', part: 'macula', centre: 'Dark patch, lines bent', side: 'Normal', heavy: 1,
      t: 'A dark or blurred patch in the centre and bent lines. Injections can stop the damage, so new distortion needs an eye check within days.' },
    gl1: { n: 'Early glaucoma', g: 'gl', part: 'optic nerve', centre: 'Normal', side: 'Normal (not noticed)',
      t: 'No change you would notice. Glaucoma damages side vision slowly and without pain, which is why eye pressure and optic nerve checks matter after 40.' },
    gl2: { n: 'Moderate glaucoma', g: 'gl', part: 'optic nerve', centre: 'Normal', side: 'Faded patches', heavy: 1,
      t: 'Parts of side vision fade, often above or below the centre. People do not see a black patch: the brain fills the gap, so a step, a pole or a scooter at the side can be missed.' },
    gl3: { n: 'Advanced glaucoma', g: 'gl', part: 'optic nerve', centre: 'Clear island', side: 'Mostly lost', heavy: 1,
      t: 'Only a central island of vision stays clear. Vision lost to glaucoma does not come back; treatment protects what is left.' }
  };

  /* ---------- helpers ---------- */
  function radial(cx, cy, r0, r1, inv) {
    var m = ivsCanvas(), c = m.getContext('2d'), g = c.createRadialGradient(cx, cy, r0, cx, cy, r1);
    g.addColorStop(0, inv ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)'); g.addColorStop(1, inv ? 'rgba(0,0,0,1)' : 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H); return m;
  }
  function through(dst, src, mask, alpha) { // draw src onto dst where mask is opaque
    var t = ivsCanvas(), c = t.getContext('2d'); c.drawImage(src, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0);
    dst.save(); dst.globalAlpha = alpha == null ? 1 : alpha; dst.drawImage(t, 0, 0); dst.restore();
  }
  function warp(ctx, cx, cy, R, amp) {
    var x0 = Math.max(0, Math.round(cx - R)), y0 = Math.max(0, Math.round(cy - R)), x1 = Math.min(W, Math.round(cx + R)), y1 = Math.min(H, Math.round(cy + R)), w = x1 - x0, h = y1 - y0;
    if (w < 4 || h < 4) return;
    var src = ctx.getImageData(x0, y0, w, h), out = ctx.createImageData(w, h), s = src.data, o = out.data;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var X = x + x0, Y = y + y0, dx = X - cx, dy = Y - cy, r = Math.sqrt(dx * dx + dy * dy) / R, i = (y * w + x) * 4;
      var f = r < 1 ? (1 - r) * (1 - r) * (1 + r) : 0;
      var sx = Math.round(x + f * amp * Math.sin(Y * 0.075 + X * 0.02)), sy = Math.round(y + f * amp * Math.sin(X * 0.06 - Y * 0.015) - f * amp * 0.6);
      sx = sx < 0 ? 0 : sx >= w ? w - 1 : sx; sy = sy < 0 ? 0 : sy >= h ? h - 1 : sy;
      var j = (sy * w + sx) * 4; o[i] = s[j]; o[i + 1] = s[j + 1]; o[i + 2] = s[j + 2]; o[i + 3] = 255;
    }
    ctx.putImageData(out, x0, y0);
  }
  function blobs(c, list, col) {
    list.forEach(function (b) {
      var g = c.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2]);
      g.addColorStop(0, col.replace('A', b[3] || 1)); g.addColorStop(0.6, col.replace('A', (b[3] || 1) * 0.75)); g.addColorStop(1, col.replace('A', 0));
      c.fillStyle = g; c.beginPath(); c.arc(b[0], b[1], b[2], 0, 6.283); c.fill();
    });
  }

  /* ---------- night lights ---------- */
  function halos(c, lights, kind, g) {
    // drawn on their own layer, softened, then added to the picture (light adds to light)
    var hl = ivsCanvas(), h = hl.getContext('2d');
    lights.forEach(function (L, idx) {
      var s = L.s, col = L.c, br = L.k === 'head' ? 1.2 : L.k === 'tail' ? 0.75 : 0.9;
      function rgba(c3, a) { return 'rgba(' + c3[0] + ',' + c3[1] + ',' + c3[2] + ',' + a.toFixed(3) + ')'; }
      function glow(r, a) { var gr = h.createRadialGradient(L.x, L.y, 0, L.x, L.y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(0.35, rgba(col, a * 0.35)); gr.addColorStop(1, rgba(col, 0)); h.fillStyle = gr; h.beginPath(); h.arc(L.x, L.y, r, 0, 6.283); h.fill(); }
      // soft ring with a faint colour fringe (diffractive lenses split colours slightly)
      function ring(r, w, a) {
        [[-0.25, [150, 190, 255]], [0, col], [0.25, [255, 175, 140]]].forEach(function (f) {
          var rr = r + f[0] * w * 2, R0 = Math.max(0, rr - w), R1 = rr + w, gr = h.createRadialGradient(L.x, L.y, R0, L.x, L.y, R1);
          var aa = a * (f[0] === 0 ? 1 : 0.45);
          gr.addColorStop(0, rgba(f[1], 0)); gr.addColorStop(0.5, rgba(f[1], aa)); gr.addColorStop(1, rgba(f[1], 0));
          h.fillStyle = gr; h.beginPath(); h.arc(L.x, L.y, R1, 0, 6.283); h.fill();
        });
      }
      function rays(n, len, a, seed) { var R = ivsRng(seed); h.lineCap = 'round'; for (var i = 0; i < n; i++) { var an = R() * 6.283, l = len * (0.5 + R()), gr = h.createLinearGradient(L.x, L.y, L.x + Math.cos(an) * l, L.y + Math.sin(an) * l); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(1, rgba(col, 0)); h.strokeStyle = gr; h.lineWidth = Math.max(0.8, s * 0.22); h.beginPath(); h.moveTo(L.x, L.y); h.lineTo(L.x + Math.cos(an) * l, L.y + Math.sin(an) * l); h.stroke(); } }
      glow(s * 1.5, 0.95 * br); glow(s * 4, 0.28 * br);            // bright core and normal bloom every eye sees
      if (kind === 'bi') { ring(s * 5.0, s * 0.9, 0.18 * br); glow(s * 6, 0.05 * br); }
      else if (kind === 'tri') { ring(s * 4.0, s * 0.8, 0.13 * br); ring(s * 6.8, s * 0.9, 0.085 * br); glow(s * 7, 0.04 * br); }
      else if (kind === 'edof') { ring(s * 3.6, s * 0.7, 0.06 * br); glow(s * 4.5, 0.035 * br); }
      else if (kind === 'nd') { glow(s * 4.2, 0.07 * br); rays(6, s * 3, 0.07 * br, idx + 3); }
      if (g) { glow(s * (7 + 6 * g), 0.055 * g * br); rays(10 + 4 * g, s * (3.5 + 3.5 * g), 0.09 + 0.04 * g, idx + 11); }
    });
    var soft = blur(hl, 1.3);
    c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(soft, 0, 0); c.restore();
  }

  /* ---------- one option rendered over the whole scene ---------- */
  function profile(o) {
    var L = LENS[o.lens], P = { b: [0, 0, 0], ct: 0, halo: 'none', haze: 0, yel: 0, g: 0 };
    if (o.lens === 'cataract') { var C = CAT[o.stage]; P.b = [C.c, C.c + 2.2, C.c + 4.8]; P.ct = C.ct; P.haze = C.haze; P.yel = C.yel; P.g = C.g; }
    else { P.b = L.b.slice(); P.ct = L.ct; P.halo = L.halo; }
    P.astig = (IOLS.indexOf(o.lens) >= 0 && !o.toric) ? o.cyl : 0;
    return P;
  }
  function render(o, night) {
    var S = IVS_SCENE.get(night), P = profile(o), out = ivsCanvas(), c = out.getContext('2d');
    c.drawImage(blurredLayer(night, 'far', P.b[0]), 0, 0);
    c.drawImage(blurredLayer(night, 'mid', P.b[1]), 0, 0);
    c.drawImage(blurredLayer(night, 'near', P.b[2]), 0, 0);
    if (night) halos(c, S.lights, P.halo, P.g);
    if (P.astig > 0) { // smear along the out-of-focus meridian
      var ang = ((o.axis || 180) + 90) * Math.PI / 180, len = P.astig * 7, n = Math.max(4, Math.round(len)), base = ivsCanvas(), bc = base.getContext('2d'); bc.drawImage(out, 0, 0);
      for (var k = 1; k <= n; k++) { var t = (k / n - 0.5) * len; c.globalAlpha = 1 / (k + 1); c.drawImage(base, Math.cos(ang) * t, -Math.sin(ang) * t); }
      c.globalAlpha = 1;
    }
    if (P.yel) { c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(255,' + Math.round(255 - 60 * P.yel) + ',' + Math.round(255 - 190 * P.yel) + ')'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; }
    if (P.ct) { c.fillStyle = 'rgba(128,128,128,' + P.ct + ')'; c.fillRect(0, 0, W, H); }
    if (P.haze) { c.fillStyle = night ? 'rgba(150,140,120,' + (P.haze * 0.6) + ')' : 'rgba(238,232,215,' + P.haze + ')'; c.fillRect(0, 0, W, H); }
    disease(c, out, o, night);
    return out;
  }

  function disease(c, out, o, night) {
    var d = o.dis, gx = o.gx, gy = o.gy, R;
    if (d === 'none' || d === 'dr' || d === 'gl1') return;
    if (d === 'dme') { through(c, blur(out, 6), radial(gx, gy, 55, 190)); warp(c, gx, gy, 150, 6); c.fillStyle = 'rgba(120,120,110,0.05)'; c.fillRect(0, 0, W, H); }
    else if (d === 'amd1') { through(c, blur(out, 2.5), radial(gx, gy, 40, 150)); warp(c, gx, gy, 110, 2.5); }
    else if (d === 'amdwet') {
      through(c, blur(out, 7), radial(gx, gy, 60, 200)); warp(c, gx, gy, 165, 10);
      blobs(c, [[gx, gy, 70, 0.8], [gx + 30, gy - 18, 48, 0.7], [gx - 26, gy + 20, 44, 0.65]], 'rgba(48,40,34,A)');
    }
    else if (d === 'amdga') {
      var washed = blur(out, 12), wc = washed.getContext('2d'); wc.fillStyle = night ? 'rgba(70,68,64,0.8)' : 'rgba(168,165,158,0.82)'; wc.fillRect(0, 0, W, H);
      var m = ivsCanvas(), mc = m.getContext('2d');
      blobs(mc, [[gx - 50, gy - 10, 62], [gx + 36, gy - 42, 54], [gx + 34, gy + 38, 56], [gx - 18, gy + 52, 46], [gx, gy, 40]], 'rgba(0,0,0,A)');
      through(c, washed, m);
    }
    else if (d === 'gl2' || d === 'gl3') {
      var fog = blur(out, d === 'gl3' ? 20 : 14), fc = fog.getContext('2d'); fc.fillStyle = night ? 'rgba(20,20,24,0.55)' : 'rgba(150,150,148,0.45)'; fc.fillRect(0, 0, W, H);
      var mk = ivsCanvas(), k = mk.getContext('2d');
      if (d === 'gl3') { k.fillStyle = '#000'; k.fillRect(0, 0, W, H); k.globalCompositeOperation = 'destination-out'; var gr = k.createRadialGradient(gx, gy, 85, gx, gy, 200); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = gr; k.fillRect(0, 0, W, H); }
      else {
        k.strokeStyle = '#000'; k.lineWidth = 150; k.lineCap = 'round';
        k.beginPath(); k.arc(gx, gy, 235, Math.PI * 1.08, Math.PI * 1.9); k.stroke();       // upper arcuate defect
        k.lineWidth = 120; k.beginPath(); k.moveTo(gx + 210, gy - 110); k.lineTo(gx + 520, gy - 40); k.stroke(); // nasal step
        k.lineWidth = 90; k.beginPath(); k.arc(gx, gy, 330, Math.PI * 0.2, Math.PI * 0.55); k.stroke();           // early lower patch
        mk = blur(mk, 22);
      }
      through(c, fog, mk);
    }
    else if (d === 'prp') { var dim = radial(gx, gy, 230, 620, true); var dk = ivsCanvas(), dc = dk.getContext('2d'); dc.fillStyle = night ? 'rgba(0,0,0,0.5)' : 'rgba(30,30,30,0.28)'; dc.fillRect(0, 0, W, H); through(c, dk, dim); }
    else if (d === 'vh') {
      R = ivsRng(5); var v = ivsCanvas(), vc = v.getContext('2d');
      for (var i = 0; i < 8; i++) { var x = gx + (R() - 0.45) * 620, y = gy + (R() - 0.3) * 340; blobs(vc, [[x, y, 30 + R() * 55, 0.75]], 'rgba(70,12,8,A)'); }
      vc.strokeStyle = 'rgba(60,10,6,0.8)'; vc.lineCap = 'round';
      for (i = 0; i < 6; i++) { vc.lineWidth = 6 + R() * 10; vc.beginPath(); var sx = gx + (R() - 0.5) * 560, sy = gy + (R() - 0.4) * 300; vc.moveTo(sx, sy); vc.bezierCurveTo(sx + 60 * (R() - 0.5), sy + 80, sx + 120 * (R() - 0.5), sy + 120, sx + 90 * (R() - 0.5), sy + 190); vc.stroke(); }
      c.drawImage(blur(v, 7), 0, 0);
      c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(240,214,206)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
    }
  }

  /* ---------- words for the results table ---------- */
  function word(b) { return b < 0.8 ? 'Clear' : b < 2 ? 'Slightly soft' : b < 4 ? 'Blurred' : 'Very blurred'; }
  function results(o) {
    var P = profile(o), ex = P.astig ? P.astig * 1.6 : 0, r = {};
    function eff(b) { return Math.sqrt(b * b + ex * ex); }
    r.far = word(eff(P.b[0])); r.mid = word(eff(P.b[1])); r.near = word(eff(P.b[2]));
    if (o.lens === 'cataract') { var C = CAT[o.stage]; ['far', 'mid', 'near'].forEach(function (k) { if (r[k] === 'Clear' || r[k] === 'Slightly soft') r[k] = C.word; else r[k] = r[k] + ', ' + C.word.toLowerCase(); }); r.night = C.g >= 3 ? 'Strong glare' : C.g === 2 ? 'Glare' : 'Some glare'; }
    else r.night = { none: 'Normal', nd: 'Mild glare', edof: 'Mild glare or faint rings', bi: 'Halos', tri: 'Halos' }[P.halo];
    if (P.astig) r.night = (r.night === 'Normal' ? 'Lights streaky' : r.night + ', streaky');
    r.glasses = [];
    if (['Blurred', 'Very blurred'].indexOf(word(eff(P.b[0]))) >= 0) r.glasses.push('distance');
    if (['Blurred', 'Very blurred'].indexOf(word(eff(P.b[1]))) >= 0) r.glasses.push('the dashboard or computer');
    if (['Blurred', 'Very blurred'].indexOf(word(eff(P.b[2]))) >= 0) r.glasses.push('reading and the phone');
    return r;
  }
  function advice(o) {
    var D = DIS[o.dis], L = o.lens, a = [];
    if (o.lens === 'cataract' && o.dis !== 'none') a.push({ k: 'info', t: 'Part of this blur is the cataract and part is the ' + D.part + '. Cataract surgery can clear only the cataract part.' });
    if (IOLS.indexOf(L) >= 0 && o.dis !== 'none') {
      if (SPLIT_LENS[L] && D.heavy) a.push({ k: 'warn', t: 'Usually not advised with this condition. This lens splits light between distances, which lowers contrast; an eye with ' + D.n.replace(/ \(.*\)/, '').toLowerCase() + ' has little contrast to spare. A monofocal or enhanced monofocal lens is usually preferred.' });
      else if (L === 'edof' && D.heavy) a.push({ k: 'warn', t: 'Discuss carefully: this lens can lower contrast slightly, and with ' + D.n.replace(/ \(.*\)/, '').toLowerCase() + ' a monofocal lens is often the safer choice.' });
      else if (SPLIT_LENS[L] || L === 'edof') a.push({ k: 'note', t: 'Possible, but discuss it first: this condition can progress over the years, and this lens can lower contrast a little.' });
      a.push({ k: 'info', t: 'A new lens cannot repair the ' + D.part + '. What the surgery changes is the cloudy lens.' });
    }
    if (IOLS.indexOf(L) >= 0 && o.cyl >= 1 && !o.toric) a.push({ k: 'note', t: 'With ' + o.cyl.toFixed(2) + ' D of astigmatism left uncorrected, lights look streaky and text is smeared. A toric version of the lens, or a corneal step during surgery, can correct it.' });
    if (L === 'mvision' && o.dis !== 'none' && D.g === 'amd') a.push({ k: 'note', t: 'Monovision relies on both eyes working together; with macular disease in one eye it often works poorly.' });
    return a;
  }

  /* ---------- interface ---------- */
  var VIEWS = { all: [0, 0, 1200, 675], far: [330, 60, 540, 304], mid: [292, 426, 440, 248], near: [812, 392, 384, 216] };
  var DEF = [
    { lens: 'cataract', stage: 'intermediate', cyl: 0, axis: 180, toric: true, dis: 'none' },
    { lens: 'mono', stage: 'intermediate', cyl: 0, axis: 180, toric: true, dis: 'none' },
    { lens: 'multi', stage: 'intermediate', cyl: 0, axis: 180, toric: true, dis: 'none' }
  ];
  var PRESETS = [
    { n: 'Cataract and two lens types', night: false, o: [{ lens: 'cataract' }, { lens: 'mono' }, { lens: 'multi' }] },
    { n: 'Night driving', night: true, o: [{ lens: 'mono' }, { lens: 'edof' }, { lens: 'multi' }] },
    { n: 'Reading and the phone', view: 'near', o: [{ lens: 'mono' }, { lens: 'edof' }, { lens: 'multi' }] },
    { n: 'Astigmatism: toric or not', o: [{ lens: 'mono', cyl: 2.5, toric: false }, { lens: 'mono', cyl: 2.5, toric: true }, { lens: 'multi', cyl: 2.5, toric: false }] },
    { n: 'Cataract with diabetic macular oedema', o: [{ lens: 'cataract', dis: 'dme' }, { lens: 'mono', dis: 'dme' }, { lens: 'mono', dis: 'dr' }] },
    { n: 'Choosing a lens with glaucoma', o: [{ lens: 'cataract', dis: 'gl2' }, { lens: 'mono', dis: 'gl2' }, { lens: 'multi', dis: 'gl2' }] },
    { n: 'Choosing a lens with AMD', o: [{ lens: 'cataract', dis: 'amdwet' }, { lens: 'mono', dis: 'amdwet' }, { lens: 'multi', dis: 'amdga' }] }
  ];

  function opts(sel, list) { return list.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === sel ? ' selected' : '') + '>' + x[1] + '</option>'; }).join(''); }
  function lensSelect() {
    var g = [['Before surgery', ['healthy', 'cataract']], ['After surgery: monofocal types', ['mono', 'monoplus', 'mvision']], ['After surgery: extended range', ['edof', 'multi']]];
    return g.map(function (x) { return '<optgroup label="' + x[0] + '">' + x[1].map(function (k) { return '<option value="' + k + '">' + LENS[k].n + '</option>'; }).join('') + '</optgroup>'; }).join('');
  }
  function disSelect() {
    var g = [['', ['none']], ['Diabetes', ['dr', 'dme', 'vh', 'prp']], ['Macula (AMD)', ['amd1', 'amdga', 'amdwet']], ['Glaucoma', ['gl1', 'gl2', 'gl3']]];
    return g.map(function (x) { var o = x[1].map(function (k) { return '<option value="' + k + '">' + DIS[k].n + '</option>'; }).join(''); return x[0] ? '<optgroup label="' + x[0] + '">' + o + '</optgroup>' : o; }).join('');
  }
  var MORE = { lens: ['iol-types-guide.html', 'Lens types explained'], cataract: ['cataract-surgery.html', 'About cataract surgery'], dr: ['diabetic-retinopathy-treatment.html', 'Diabetic retinopathy treatment'], amd: ['retina-treatment.html', 'Retina and macula treatment'], gl: ['glaucoma-treatment.html', 'Glaucoma treatment'] };

  function init(root) {
    var st = { night: false, view: 'all', split: [1 / 3, 2 / 3], o: DEF.map(function (x) { var y = {}; for (var k in x) y[k] = x[k]; y.gx = null; y.gy = null; y.user = false; return y; }) };
    var html = '<div class="ivs-bar"><div class="ivs-seg" role="group" aria-label="Distance">' +
      [['all', 'All'], ['far', 'Far'], ['mid', 'Middle'], ['near', 'Near']].map(function (v) { return '<button type="button" data-view="' + v[0] + '">' + v[1] + '</button>'; }).join('') +
      '</div><div class="ivs-seg" role="group" aria-label="Light"><button type="button" data-light="day">Day</button><button type="button" data-light="night">Night</button></div></div>' +
      '<div class="ivs-stage"><canvas width="1200" height="675" aria-label="Simulated view from a car: road, dashboard and phone"></canvas>' +
      '<button type="button" class="ivs-div" data-d="0" aria-label="Line between views 1 and 2 (use arrow keys)"><span></span></button>' +
      '<button type="button" class="ivs-div" data-d="1" aria-label="Line between views 2 and 3 (use arrow keys)"><span></span></button>' +
      '<div class="ivs-badges"></div><div class="ivs-busy" hidden>Updating…</div></div>' +
      '<div class="ivs-chips"></div>' +
      '<p class="ivs-hint">Drag the white lines to compare. With an eye condition chosen, tap the picture to move the centre of your gaze (the dotted ring).</p>' +
      '<div class="ivs-presets"><span>Try:</span>' + PRESETS.map(function (p, i) { return '<button type="button" data-p="' + i + '">' + p.n + '</button>'; }).join('') + '</div>' +
      '<div class="ivs-cards">' + [0, 1, 2].map(function (i) {
        return '<div class="ivs-card" data-i="' + i + '"><div class="ivs-card-h"><span class="ivs-num n' + i + '">' + (i + 1) + '</span><select class="ivs-lens" aria-label="View ' + (i + 1) + ': eye or lens">' + lensSelect() + '</select></div>' +
          '<label class="ivs-row ivs-stagec">Stage of cataract <select class="ivs-st">' + opts('', [['early', 'Early'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced'], ['mature', 'Mature (white)']]) + '</select></label>' +
          '<div class="ivs-row ivs-astig"><label>Astigmatism <select class="ivs-cyl">' + opts('', [['0', 'None'], ['0.75', '0.75 D'], ['1.5', '1.50 D'], ['2.5', '2.50 D'], ['3.5', '3.50 D']]) + '</select></label>' +
          '<label>Axis <select class="ivs-ax">' + opts('', [['180', '180°'], ['90', '90°'], ['45', '45°'], ['135', '135°']]) + '</select></label>' +
          '<label class="ivs-chk"><input type="checkbox" class="ivs-tor"> Toric version (corrects it)</label></div>' +
          '<label class="ivs-row">Other eye condition <select class="ivs-dis">' + disSelect() + '</select></label>' +
          '<table class="ivs-tab"><tbody></tbody></table><p class="ivs-sum"></p><div class="ivs-adv"></div><p class="ivs-more"></p><p class="ivs-gl" hidden><button type="button" data-gl>Where will I need glasses with this lens?</button></p></div>';
      }).join('') + '</div>';
    root.innerHTML = html;
    var cv = root.querySelector('canvas'), ctx = cv.getContext('2d'), stage = root.querySelector('.ivs-stage'), divs = root.querySelectorAll('.ivs-div'), busy = root.querySelector('.ivs-busy');
    var imgs = [null, null, null], keys = ['', '', ''];

    function crop() { return VIEWS[st.view]; }
    function stripCentre(i) { var a = i === 0 ? 0 : st.split[i - 1], b = i === 2 ? 1 : st.split[i]; return (a + b) / 2; }
    function gaze(i) { var o = st.o[i], C = crop(); if (!o.user || o.gx == null) { o.gx = C[0] + C[2] * stripCentre(i); o.gy = C[1] + C[3] * (st.view === 'all' ? 0.42 : 0.5); } }
    function key(i) { var o = st.o[i]; return [st.night, o.lens, o.stage, o.cyl, o.axis, o.toric, o.dis, o.dis === 'none' ? '' : Math.round(o.gx) + ',' + Math.round(o.gy)].join('|'); }

    function paint() {
      var C = crop(), w = cv.width;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < 3; i++) {
        if (!imgs[i]) continue;
        var a = i === 0 ? 0 : st.split[i - 1], b = i === 2 ? 1 : st.split[i];
        ctx.save(); ctx.beginPath(); ctx.rect(a * w, 0, (b - a) * w, H); ctx.clip();
        ctx.drawImage(imgs[i], C[0], C[1], C[2], C[3], 0, 0, W, H);
        var o = st.o[i];
        if (o.dis !== 'none') { var gx = (o.gx - C[0]) / C[2] * W, gy = (o.gy - C[1]) / C[3] * H; ctx.setLineDash([6, 6]); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(gx, gy, 16, 0, 6.283); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineDashOffset = 6; ctx.stroke(); ctx.setLineDash([]); }
        ctx.restore();
      }
      ctx.fillStyle = '#fff'; ctx.fillRect(st.split[0] * w - 1.5, 0, 3, H); ctx.fillRect(st.split[1] * w - 1.5, 0, 3, H);
      for (var d = 0; d < 2; d++) divs[d].style.left = (st.split[d] * 100) + '%';
      var bd = root.querySelector('.ivs-badges'); bd.innerHTML = [0, 1, 2].map(function (i) { return '<span class="ivs-num n' + i + '" style="left:' + (stripCentre(i) * 100) + '%">' + (i + 1) + '</span>'; }).join('');
      var ch = root.querySelector('.ivs-chips'); ch.innerHTML = [0, 1, 2].map(function (i) { var a = i === 0 ? 0 : st.split[i - 1], b = i === 2 ? 1 : st.split[i], o = st.o[i]; return '<span class="c' + i + '" style="width:' + ((b - a) * 100) + '%">' + (i + 1) + ' ' + label(o) + '</span>'; }).join('');
    }
    function label(o) { var s = o.lens === 'cataract' ? 'Cataract: ' + o.stage : LENS[o.lens].n; if (o.dis !== 'none') s += ' + ' + DIS[o.dis].n.replace(/ \(.*\)/, ''); return s; }

    var timer = null;
    function update() {
      for (var i = 0; i < 3; i++) gaze(i);
      var todo = [0, 1, 2].filter(function (i) { return key(i) !== keys[i]; });
      paint(); cards();
      if (!todo.length) return;
      busy.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(function step() {
        var i = todo.shift(); try { imgs[i] = render(st.o[i], st.night); keys[i] = key(i); } catch (e) { if (window.console) console.error(e); }
        paint();
        if (todo.length) timer = setTimeout(step, 0); else busy.hidden = true;
      }, 20);
    }

    function cards() {
      root.querySelectorAll('.ivs-card').forEach(function (cd, i) {
        var o = st.o[i], iol = IOLS.indexOf(o.lens) >= 0, r = results(o), D = DIS[o.dis];
        cd.querySelector('.ivs-lens').value = o.lens; cd.querySelector('.ivs-st').value = o.stage;
        cd.querySelector('.ivs-cyl').value = String(o.cyl); cd.querySelector('.ivs-ax').value = String(o.axis); cd.querySelector('.ivs-tor').checked = !!o.toric; cd.querySelector('.ivs-dis').value = o.dis;
        cd.querySelector('.ivs-stagec').hidden = o.lens !== 'cataract';
        cd.querySelector('.ivs-astig').hidden = !iol;
        cd.querySelector('.ivs-ax').parentNode.hidden = !(o.cyl > 0);
        cd.querySelector('.ivs-tor').parentNode.hidden = !(o.cyl > 0);
        var rows = [['Far (road, signs)', r.far], ['Middle (dashboard)', r.mid], ['Near (phone)', r.near], ['At night', r.night]];
        if (o.dis !== 'none') { rows.push(['Centre of vision', D.centre]); rows.push(['Side vision', D.side]); }
        cd.querySelector('tbody').innerHTML = rows.map(function (x) { var c = /^(Clear|Normal|Clear island)/.test(x[1]) ? 'ok' : /Slightly|Mild|Faint|little|not noticed/.test(x[1]) ? 'mid' : 'bad'; return '<tr><th scope="row">' + x[0] + '</th><td class="' + c + '">' + x[1] + '</td></tr>'; }).join('');
        var sum = o.lens === 'cataract' ? catText(o.stage) : LENS[o.lens].t;
        if (iol && r.glasses.length) sum += ' Glasses likely for: ' + r.glasses.join(', ') + '.';
        if (iol && !r.glasses.length) sum += ' Most daily tasks need no glasses; very small print still may.';
        cd.querySelector('.ivs-sum').textContent = sum;
        var adv = (o.dis !== 'none' ? '<p class="ivs-dis-t"><b>' + D.n + ':</b> ' + D.t + '</p>' : '') + advice(o).map(function (a) { return '<p class="ivs-' + a.k + '">' + a.t + '</p>'; }).join('');
        cd.querySelector('.ivs-adv').innerHTML = adv;
        var m = [o.lens === 'cataract' ? MORE.cataract : MORE.lens]; if (o.dis !== 'none') m.push(MORE[D.g]);
        cd.querySelector('.ivs-more').innerHTML = 'Read more: ' + m.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + '</a>'; }).join(' · ');
        cd.querySelector('.ivs-gl').hidden = !(iol && window.IOLG);
      });
      root.querySelectorAll('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === st.view); });
      root.querySelectorAll('[data-light]').forEach(function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-light') === 'night') === st.night); });
    }
    function catText(s) {
      return { early: 'Early cataract: slightly hazy and dull; more glare from headlights. Glasses may still help.', intermediate: 'Vision turns cloudy, dull and yellowish. At night, lights cause glare and starbursts.', advanced: 'Everything is foggy and colours are faded; night driving becomes unsafe.', mature: 'Only light and large shapes are seen. Surgery is needed and is more demanding at this stage.' }[s] + ' Shown with distance glasses on; near work also needs reading glasses.';
    }

    // events
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-gl')) { var go = st.o[+b.closest('.ivs-card').getAttribute('data-i')]; if (window.IOLG) IOLG.pick(go.lens, go.cyl >= 1 ? (go.toric ? 'toric' : 'no') : 'none'); }
      else if (b.hasAttribute('data-view')) { st.view = b.getAttribute('data-view'); st.o.forEach(function (o) { o.user = false; }); update(); }
      else if (b.hasAttribute('data-light')) { st.night = b.getAttribute('data-light') === 'night'; update(); }
      else if (b.hasAttribute('data-p')) {
        var p = PRESETS[+b.getAttribute('data-p')]; st.night = !!p.night; st.view = p.view || 'all'; st.split = [1 / 3, 2 / 3];
        st.o = p.o.map(function (x) { var y = { lens: 'mono', stage: 'intermediate', cyl: 0, axis: 180, toric: true, dis: 'none', gx: null, gy: null, user: false }; for (var k in x) y[k] = x[k]; return y; });
        update(); stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    root.addEventListener('change', function (e) {
      var cd = e.target.closest('.ivs-card'); if (!cd) return; var o = st.o[+cd.getAttribute('data-i')], t = e.target;
      if (t.classList.contains('ivs-lens')) o.lens = t.value;
      else if (t.classList.contains('ivs-st')) o.stage = t.value;
      else if (t.classList.contains('ivs-cyl')) { o.cyl = parseFloat(t.value); if (o.cyl > 0 && o.toric === undefined) o.toric = true; }
      else if (t.classList.contains('ivs-ax')) o.axis = +t.value;
      else if (t.classList.contains('ivs-tor')) o.toric = t.checked;
      else if (t.classList.contains('ivs-dis')) { o.dis = t.value; o.user = false; }
      update();
    });
    // dividers
    var drag = -1;
    function fromEvent(e) { var r = stage.getBoundingClientRect(), x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; return Math.min(1, Math.max(0, x / r.width)); }
    function setSplit(d, v) { if (d === 0) st.split[0] = Math.min(v, st.split[1] - 0.02); else st.split[1] = Math.max(v, st.split[0] + 0.02); st.split[0] = Math.max(0, st.split[0]); st.split[1] = Math.min(1, st.split[1]); }
    Array.prototype.forEach.call(divs, function (dv, d) {
      dv.addEventListener('pointerdown', function (e) { drag = d; dv.setPointerCapture(e.pointerId); e.preventDefault(); });
      dv.addEventListener('pointermove', function (e) { if (drag !== d) return; setSplit(d, fromEvent(e)); paint(); });
      dv.addEventListener('pointerup', function () { if (drag === d) { drag = -1; update(); } });
      dv.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { setSplit(d, st.split[d] + (e.key === 'ArrowLeft' ? -0.03 : 0.03)); update(); e.preventDefault(); } });
    });
    cv.addEventListener('click', function (e) {
      var r = cv.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, i = fx < st.split[0] ? 0 : fx < st.split[1] ? 1 : 2, o = st.o[i], C = crop();
      if (o.dis === 'none') return;
      o.gx = C[0] + fx * C[2]; o.gy = C[1] + fy * C[3]; o.user = true; update();
    });
    // used by js/iol-glasses.js: put one lens in the middle view and scroll to the picture
    window.IVS.show = function (lens, x) {
      st.night = !!x.night; st.view = 'all'; st.split = [1 / 3, 2 / 3];
      st.o[1] = { lens: lens, stage: 'intermediate', cyl: x.cyl || 0, axis: 180, toric: x.toric !== false, dis: 'none', gx: null, gy: null, user: false };
      if (st.o[2].lens === lens) st.o[2].lens = lens === 'mono' ? 'multi' : 'mono'; // never the same lens twice
      st.o.forEach(function (o) { o.user = false; });
      update(); stage.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    };
    window.addEventListener('load', cards);
    update();
  }

  window.IVS = { LENS: LENS, DIS: DIS, render: render, results: results, advice: advice };
  function boot() { var r = document.getElementById('ivs'); if (r) init(r); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
