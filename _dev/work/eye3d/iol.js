/* 3D IOL and ICL placement simulator: in the bag, sulcus, optic capture, asymmetric fixation, upside-down
   three-piece lens, and ICL sizing and vault. Units mm; +y towards the cornea; iris plane near y = 0. Original code. */
import { Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, LatheGeometry, Vector2, Vector3, TubeGeometry, CatmullRomCurve3, SphereGeometry, TorusGeometry, CylinderGeometry, BoxGeometry, BufferGeometry, Float32BufferAttribute, LineSegments, LineBasicMaterial, Plane, DoubleSide, Color } from 'three';
import { el, css, clamp, btn, makeStage } from './core.js';

var D2R = Math.PI / 180;
var LIMB = 5.75, GLOBE = 12, GY = -10.6, LIMB_Y = GY + Math.sqrt(GLOBE * GLOBE - LIMB * LIMB), CR = 7.8, CY = LIMB_Y - Math.sqrt(CR * CR - LIMB * LIMB);
var SUL_R = 5.8, SUL_Y = -0.75;           // ciliary sulcus ring (11.6 mm)
var BAG_R = 5.0, BAG_EQ_Y = -2.0;          // capsular bag equator (10 mm)
var CASES = [
  { t: 'Routine: intact bag', kind: 'pc', pcr: 0, h: 'Uneventful phaco; the capsular bag and a 5.5 mm rhexis are intact.', lens: 'sp', place: 'bag', tip: 'A single-piece acrylic lens belongs in the bag. Watch the haptics compress against the bag equator in Side cutaway.' },
  { t: 'Posterior capsule rupture, rhexis intact', kind: 'pc', pcr: 1, h: 'Posterior capsule tear during cortex removal; anterior vitrectomy done; the rhexis is round, intact and smaller than the optic.', lens: 'sp', place: 'sulcus', tip: 'Compare a single-piece lens in the sulcus with a three-piece lens in the sulcus, with and without optic capture.' },
  { t: 'One haptic slipped into the sulcus', kind: 'pc', pcr: 0, h: 'Intact bag, but one haptic ended up in the sulcus while the other is in the bag.', lens: 'sp', place: 'asym', tip: 'Turn the eye to see the tilt. Asymmetric fixation tilts and decentres the optic, which shows as astigmatism, glare and edge effects.' },
  { t: 'Three-piece lens put in upside down', kind: 'pc', pcr: 1, h: 'Three-piece lens in the sulcus after a posterior capsule tear, inserted upside down.', lens: '3p', place: 'sulcus', flip: 1, tip: 'The haptics of a three-piece lens are angled backwards. Upside down, the optic is pushed forwards against the iris.' },
  { t: 'ICL sizing and vault', kind: 'icl', h: 'Age 27, −11.00 D myope, chamber depth 3.2 mm. Choose the ICL size for this sulcus.', sts: 11.9, tip: 'Pick each size and watch the vault (space between the ICL and the crystalline lens) and the angle in Side cutaway.' },
  { t: 'ICL in a small sulcus', kind: 'icl', h: 'Age 31, −8.50 D; ultrasound biomicroscopy shows a small sulcus (11.4 mm).', sts: 11.4, tip: 'A small sulcus needs a smaller lens. Too big a lens vaults high and crowds the angle.' }
];
var LENS = { sp: 'Single-piece acrylic', '3p': 'Three-piece' };
var PLACE = { bag: 'In the bag', sulcus: 'Sulcus', capture: 'Sulcus, optic captured', asym: 'One in the bag, one in the sulcus' };
var ICL_SIZES = [12.1, 12.6, 13.2, 13.7];

export function iol(root) {
  css();
  var wrap = el('div', { 'class': 'ss' }); root.appendChild(wrap);
  var list = el('div', { 'class': 'ss-list' }); wrap.appendChild(list);
  var g = el('div', { 'class': 'ss-wrap' }); wrap.appendChild(g);
  var left = el('div'); g.appendChild(left);
  var S = makeStage(left, { pos: [0, 2.2, 23], target: [0, -1, 0], minD: 8, maxD: 70 });
  left.appendChild(el('p', { 'class': 'ss-meta' }, 'Drag to turn the eye, pinch or scroll to zoom. Side cutaway removes the near half of the eye; the lens itself is never cut. Units are millimetres.'));
  var pan = el('div', { 'class': 'ss-panel' }); g.appendChild(pan);
  var scene = S.scene;

  var clip = new Plane(new Vector3(0, 0, -1), 0), clipMats = [], cut = true;
  function cm(m) { clipMats.push(m); m.side = DoubleSide; return m; }
  function setCut(on) { cut = on; clipMats.forEach(function (m) { m.clippingPlanes = on ? [clip] : null; m.needsUpdate = true; }); }
  function sphProf(R, yc, r0, r1, n, s) { var p = []; for (var i = 0; i <= n; i++) { var r = r0 + (r1 - r0) * i / n; p.push(new Vector2(r, yc + s * Math.sqrt(Math.max(0, R * R - r * r)))); } return p; }
  function lathe(pts, mat, seg) { return new Mesh(new LatheGeometry(pts, seg || 72), mat); }

  /* globe, cornea, iris, ciliary body */
  var sclera = new Mesh(new SphereGeometry(GLOBE, 64, 32, 0, Math.PI * 2, Math.asin(LIMB / GLOBE), 1.4), cm(new MeshStandardMaterial({ color: 0xebe4d8, roughness: 0.75 }))); sclera.position.y = GY; scene.add(sclera);
  var cornea = lathe(sphProf(CR, CY, 0.0001, LIMB, 30, 1).reverse(), cm(new MeshStandardMaterial({ color: 0xcfe6fa, transparent: true, opacity: 0.18, roughness: 0.05, depthWrite: false }))); cornea.renderOrder = 9; scene.add(cornea);
  var cil = new Mesh(new TorusGeometry(6.4, 0.6, 12, 72), cm(new MeshStandardMaterial({ color: 0x4a2a1c, roughness: 0.8 }))); cil.rotation.x = Math.PI / 2; cil.position.y = -1.6; scene.add(cil);
  var irisMat = cm(new MeshStandardMaterial({ color: 0x6b4428, roughness: 0.85 }));
  var irisG = new Group(); scene.add(irisG); var iris = null;
  function buildIris(shiftF, lift) { lift = lift || 0; // shiftF: forward bowing of the mid-periphery (mm) when a lens behind pushes the iris
    if (iris) { irisG.remove(iris); iris.geometry.dispose(); }
    var pr = 3.4, back = [], front = [], N = 20;
    for (var i = 0; i <= N; i++) { var t = i / N, r = pr + (6.2 - pr) * t, yb = 0.05 - 1.0 * t * t + shiftF * Math.sin(Math.PI * Math.min(1, t * 1.15)) + lift * Math.pow(1 - t, 1.5); back.push(new Vector2(r, yb)); front.push(new Vector2(r, yb + 0.15 + 0.3 * Math.sin(Math.PI * Math.min(1, t * 1.25)))); }
    var p = []; for (i = N; i >= 0; i--) p.push(back[i]); for (i = 0; i <= N; i++) p.push(front[i]); p.push(back[N]);
    iris = lathe(p, irisMat, 96); irisG.add(iris); return back;
  }
  var irisBack = buildIris(0);
  function irisBackY(r) { for (var i = 0; i < irisBack.length - 1; i++) if (r >= irisBack[i].x && r <= irisBack[i + 1].x) { var t = (r - irisBack[i].x) / (irisBack[i + 1].x - irisBack[i].x); return irisBack[i].y + t * (irisBack[i + 1].y - irisBack[i].y); } return r < 3.4 ? null : irisBack[irisBack.length - 1].y; }

  /* capsular bag (after cataract removal) or the crystalline lens (ICL cases) */
  var capMat = cm(new MeshStandardMaterial({ color: 0xdfe9f2, transparent: true, opacity: 0.35, roughness: 0.3, depthWrite: false }));
  var lensMat = cm(new MeshStandardMaterial({ color: 0xe9c98a, transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false }));
  var zonMat = new LineBasicMaterial({ color: 0xd8d8cc, transparent: true, opacity: 0.55 }); clipMats.push(zonMat);
  var bagG = new Group(); scene.add(bagG);
  function clearG(G) { while (G.children.length) { var o = G.children.pop(); if (o.geometry) o.geometry.dispose(); } }
  var SUL_ICL = -1.35; function antY(r) { return SUL_ICL + 0.83 - (10 - Math.sqrt(100 - r * r)); } // crystalline lens anterior surface (phakic eye)
  function buildBag(c) {
    clearG(bagG);
    var zp = [];
    if (c.kind === 'icl') {
      var lp = []; for (var i = 0; i <= 40; i++) { var r = 4.9 * i / 40; lp.push(new Vector2(r, antY(r))); }
      for (i = 40; i >= 0; i--) { var r2 = 4.9 * i / 40, e = antY(4.9); lp.push(new Vector2(r2, e - 0.3 - (2.4 - (6 - Math.sqrt(36 - r2 * r2))))); }
      var L = lathe(lp.reverse(), lensMat); L.renderOrder = 2; bagG.add(L);
      for (i = 0; i < 90; i++) { var a = 2 * Math.PI * i / 90; zp.push(4.7 * Math.cos(a), antY(4.6) - (i % 2 ? 0.4 : 1.4), 4.7 * Math.sin(a), 6.0 * Math.cos(a), -1.6, 6.0 * Math.sin(a)); }
    } else {
      // anterior capsule rim (rhexis 5.5 mm) + posterior capsule; a central hole after a posterior capsule rupture
      var ar = []; for (i = 0; i <= 16; i++) { var rr = 2.75 + (BAG_R - 2.75) * i / 16; ar.push(new Vector2(rr, -1.25 - 0.75 * Math.pow(i / 16, 2))); }
      var A = lathe(ar.reverse(), capMat); A.renderOrder = 3; bagG.add(A);
      var pp = []; var r0 = c.pcr ? 2.3 : 0.0001; for (i = 0; i <= 24; i++) { var rp = BAG_R - (BAG_R - r0) * i / 24; pp.push(new Vector2(rp, BAG_EQ_Y - 1.4 * (1 - Math.pow(rp / BAG_R, 2)))); }
      var P = lathe(pp.reverse(), capMat); P.renderOrder = 3; bagG.add(P);
      var eq = new Mesh(new TorusGeometry(BAG_R, 0.05, 6, 96), cm(new MeshStandardMaterial({ color: 0xdfe9f2 }))); eq.rotation.x = Math.PI / 2; eq.position.y = BAG_EQ_Y; bagG.add(eq);
      for (i = 0; i < 90; i++) { var b = 2 * Math.PI * i / 90; zp.push(BAG_R * Math.cos(b), BAG_EQ_Y + (i % 2 ? 0.25 : -0.3), BAG_R * Math.sin(b), 6.0 * Math.cos(b), -1.6, 6.0 * Math.sin(b)); }
      if (c.pcr) { var vit = new Mesh(new SphereGeometry(2.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), cm(new MeshStandardMaterial({ color: 0xbfe3c8, transparent: true, opacity: 0.25, depthWrite: false }))); vit.position.y = BAG_EQ_Y - 1.6; vit.scale.y = 0.35; bagG.add(vit); }
    }
    var zg = new BufferGeometry(); zg.setAttribute('position', new Float32BufferAttribute(zp, 3)); bagG.add(new LineSegments(zg, zonMat));
  }

  /* ---------- the lens: optic + haptics, built from parameters ---------- */
  var optMat = new MeshStandardMaterial({ color: 0xbfe3ff, transparent: true, opacity: 0.6, roughness: 0.08, metalness: 0.05, depthWrite: false });
  var hapMatSP = new MeshStandardMaterial({ color: 0xbfe3ff, transparent: true, opacity: 0.85, roughness: 0.2 });
  var hapMat3P = new MeshStandardMaterial({ color: 0x3a6fd0, roughness: 0.3 });
  var iclMat = new MeshStandardMaterial({ color: 0xbfd9ff, transparent: true, opacity: 0.6, roughness: 0.1, side: DoubleSide, depthWrite: false });
  var lensG = new Group(); scene.add(lensG);
  var contactG = new Group(); scene.add(contactG);
  var injector = new Mesh(new CylinderGeometry(0.75, 0.9, 10, 16), new MeshStandardMaterial({ color: 0xcfd8e3, roughness: 0.3, metalness: 0.6 })); scene.add(injector);
  (function () { var a = new Vector3(6.0, 0.9, 0), b = new Vector3(15, 4.5, 0), d = b.clone().sub(a); injector.position.copy(a).addScaledVector(d, 0.5); injector.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()); })();

  function foldPt(x, y, z, f) { if (f < 0.01) return [x, y, z]; var th = f * 1.45, Rb = 3 / th, a = z / Rb; return [x, Rb - (Rb - y) * Math.cos(a), (Rb - y) * Math.sin(a)]; }
  function opticGeo(f, thick) {
    var R1 = 9, h = thick / 2, prof = [], n = 18, i;
    for (i = 0; i <= n; i++) { var r = 3 * i / n; prof.push(new Vector2(r, h - (R1 - Math.sqrt(R1 * R1 - r * r)) * (h - 0.12) / (R1 - Math.sqrt(R1 * R1 - 9)))); }
    for (i = n; i >= 0; i--) { var r2 = 3 * i / n; prof.push(new Vector2(r2, -(h - (R1 - Math.sqrt(R1 * R1 - r2 * r2)) * (h - 0.12) / (R1 - Math.sqrt(R1 * R1 - 9))))); }
    prof.reverse();
    var geo = new LatheGeometry(prof.map(function (p) { return new Vector2(Math.max(p.x, 0.0001), p.y); }), 48), pos = geo.attributes.position;
    for (i = 0; i < pos.count; i++) { var q = foldPt(pos.getX(i), pos.getY(i), pos.getZ(i), f); pos.setXYZ(i, q[0], q[1], q[2]); }
    geo.computeVertexNormals(); return geo;
  }
  /* C-loop haptic k (0 or 1). tipR: radius reached by the tip; tipY: tip height relative to the optic; mirror: upside down */
  function hapticPts(k, tipR, tipDY, f, mirror, ang) {
    var pts = [], a0 = (k ? Math.PI : 0) - 140 * D2R, sweep = 140 * D2R, sgn = mirror ? -1 : 1;
    for (var i = 0; i <= 16; i++) { var s = i / 16, a = a0 + s * sweep, r = 3 + (tipR - 3) * Math.sin(s * Math.PI / 2), y = ang * (r - 3) + tipDY * s * s;
      var x = r * Math.cos(a), z = sgn * r * Math.sin(a); var q = foldPt(x, y, z * (f > 0.01 ? 0.35 + 0.65 * (1 - f) : 1), f * 0.4); pts.push(new Vector3(q[0], q[1], q[2])); }
    return pts;
  }
  function buildLens(p) {
    clearG(lensG);
    if (p.icl) {
      // plate ICL: 7 mm wide, length = size, bowed so the footplates sit in the sulcus
      var Lh = p.size / 2, W = 3.5, nx = 40, nz = 10, pos = [], idx = [];
      for (var i = 0; i <= nx; i++) for (var j = 0; j <= nz; j++) { var u = -1 + 2 * i / nx, x = u * Math.min(Lh, p.span), z = (-1 + 2 * j / nz) * (W - 0.6 * Math.pow(Math.abs(u), 6) * W * 0.4), y = p.yc - p.bow * u * u; pos.push(x, y, z); }
      for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) { var a = i * (nz + 1) + j, b = a + 1, c = a + nz + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      var gg = new BufferGeometry(); gg.setAttribute('position', new Float32BufferAttribute(pos, 3)); gg.setIndex(idx); gg.computeVertexNormals();
      var plate = new Mesh(gg, iclMat); plate.renderOrder = 5; lensG.add(plate);
      var opt = new Mesh(opticGeo(0, 0.35), optMat); opt.position.y = p.yc + 0.05; opt.scale.set(0.92, 1, 0.92); opt.renderOrder = 6; lensG.add(opt);
      var hole = new Mesh(new TorusGeometry(0.18, 0.05, 6, 12), new MeshBasicMaterial({ color: 0x223344 })); hole.position.set(0, p.yc + 0.25, 0); hole.rotation.x = Math.PI / 2; lensG.add(hole);
      lensG.position.set(0, 0, 0); lensG.rotation.set(0, 0, 0); return;
    }
    var three = p.lens === '3p', mat = three ? hapMat3P : hapMatSP;
    var o = new Mesh(opticGeo(p.fold, three ? 0.75 : 0.85), optMat); o.renderOrder = 6; lensG.add(o);
    for (var k = 0; k < 2; k++) {
      var hp = hapticPts(k, p.tipR[k], p.tipDY[k], p.fold, p.flip, (three ? -Math.tan(5 * D2R) : 0) * (p.flip ? -1 : 1));
      var tube = new Mesh(new TubeGeometry(new CatmullRomCurve3(hp), 40, three ? 0.09 : 0.22, 8, false), mat); tube.renderOrder = 4; lensG.add(tube);
      if (!three) { tube.scale.set(1, 0.7, 1); }
    }
    lensG.position.set(p.x || 0, p.y, 0); lensG.rotation.set(0, 0, -(p.tilt || 0));
  }

  /* ---------- placements: where each haptic ends, and what follows ---------- */
  function finalFor(c, lens, place, flip) {
    var three = lens === '3p', angDrop = three ? (flip ? -1 : 1) * Math.tan(5 * D2R) * 3.5 : 0; // posterior vault of the optic from angulated haptics
    var bagTipR = 4.7, sulTipR = three ? 5.75 : 6.15;
    var R = { tipR: [bagTipR, bagTipR], tipDY: [0, 0], y: BAG_EQ_Y - angDrop + (three ? 0 : 0.1), x: 0, tilt: 0 };
    if (place === 'sulcus') { R.tipR = [sulTipR, sulTipR]; R.y = SUL_Y - angDrop - 0.05; }
    if (place === 'capture') { R.tipR = [sulTipR, sulTipR]; R.y = -1.65; R.tipDY = [SUL_Y - (-1.65) - (three ? Math.tan(-5 * D2R) * 2.7 : 0), 0]; R.tipDY[1] = R.tipDY[0]; }
    if (place === 'asym') { R.tipR = [bagTipR, sulTipR]; var yA = BAG_EQ_Y, yB = SUL_Y; R.y = (yA + yB) / 2 - angDrop; R.tilt = Math.atan2(yB - yA, bagTipR + sulTipR); R.x = (sulTipR - bagTipR) / 4; }
    return R;
  }
  function outcome(c, lens, place, flip, R) {
    var three = lens === '3p', front = R.y + (three ? 0.375 : 0.425), clear = (irisBackY(3.3) || 0) - front - 0.05;
    var tiltDeg = Math.abs(R.tilt) / D2R, dec = Math.abs(R.x) + (place === 'sulcus' ? (three ? 0.25 : 0.45) : 0.1);
    var o = { tilt: tiltDeg, dec: dec, clear: clear, verdict: 'ok', notes: [] };
    if (place === 'bag' && c.pcr) { o.verdict = 'no'; o.notes.push('The posterior capsule is torn: a lens put in the bag can drop through the tear into the vitreous. Use the sulcus.'); }
    if (place === 'bag' && !c.pcr) o.notes.push('Ideal: the bag holds the lens centred and away from the iris and ciliary body. Use the calculated in-the-bag power.');
    if (place === 'sulcus' && !three) { o.verdict = 'no'; o.notes.push('A single-piece acrylic lens does not belong in the sulcus: its thick, square-edged haptics and optic rub the back of the iris and the ciliary body (pigment dispersion, uveitis-glaucoma-hyphaema syndrome, recurrent bleeding) and it decentres easily.'); }
    if (place === 'sulcus' && three && !flip) { o.notes.push('Good: thin, angulated haptics in the sulcus keep the optic behind the iris. The lens sits about 0.5 mm further forward than in the bag, so reduce the power by about 0.5 to 1.0 D (more for high powers).'); }
    if (place === 'capture') { if (three) o.notes.push('Best option here: haptics in the sulcus and the optic pushed back through the intact rhexis. The capture locks centration and keeps the effective lens position close to the bag, so keep the bag power (or reduce it slightly).'); else { o.verdict = 'no'; o.notes.push('Optic capture needs a three-piece lens; a single-piece lens’s haptics would still sit in the sulcus and rub.'); } }
    if (place === 'asym') { o.verdict = 'warn'; o.notes.push('One haptic in the bag and one in the sulcus tilts and decentres the optic. Reposition both haptics into the bag (or both into the sulcus with a suitable lens).'); }
    if (flip && three) { o.verdict = 'no'; o.notes.push('Upside down, the backward angulation now points forwards: the optic moves towards the iris (myopic surprise, iris chafe, pigment dispersion). Check the haptic orientation before injecting.'); }
    if (clear < 0.15) { o.notes.push('Optic–iris clearance is only ' + Math.max(0, clear).toFixed(2) + ' mm: expect iris chafe.'); if (o.verdict === 'ok') o.verdict = 'warn'; }
    if (tiltDeg > 5 && o.verdict === 'ok') o.verdict = 'warn';
    return o;
  }
  function iclVault(size, sts) { var c = sts, L = Math.max(size, c + 0.001), h = Math.sqrt(3 * c * (L - c) / 8) * 0.75; return { vault: h - 0.83, bow: h }; }

  /* ---------- state ---------- */
  var st, playT = null;
  function reset(k) {
    var c = CASES[k]; st = { k: k, c: c, lens: c.lens || 'sp', place: c.place || 'bag', flip: !!c.flip, p: c.kind === 'icl' ? 1 : 0, size: 12.6 };
    [].forEach.call(list.children, function (b, i) { b.setAttribute('aria-current', i === k ? 'true' : 'false'); });
    buildBag(c); update(); panel();
  }
  CASES.forEach(function (c, i) { var b = el('button', { 'class': 'ss-item', type: 'button' }, '<b>' + (i + 1) + '.</b> ' + c.t); b.onclick = function () { reset(i); }; list.appendChild(b); });
  function lerp(a, b, t) { return a + (b - a) * t; }
  function update() {
    var c = st.c; clearG(contactG);
    if (c.kind === 'icl') {
      var v = iclVault(st.size, c.sts), yc = antY(0) + 0.12 + Math.max(0, v.vault);
      st.vault = v.vault; var lift = Math.max(0, yc + 0.3 - 0.05); irisBack = buildIris(lift * 0.35, lift);
      buildLens({ icl: 1, size: st.size, span: c.sts / 2 + 0.15, yc: yc, bow: Math.max(0.2, yc - SUL_ICL) });
      injector.visible = false; st.out = null; S.render(); return;
    }
    irisBack = buildIris(0);
    var R = finalFor(c, st.lens, st.place, st.flip), p = st.p;
    // insertion: 0-0.35 folded lens travels in; 0.35-0.65 optic unfolds; 0.65-1 leading then trailing haptic into place
    var t1 = clamp(p / 0.35, 0, 1), t2 = clamp((p - 0.35) / 0.3, 0, 1), tA = clamp((p - 0.65) / 0.18, 0, 1), tB = clamp((p - 0.83) / 0.17, 0, 1);
    var x = lerp(6.2, 0, t1) * (1 - t2) + R.x * t2, y = lerp(0.6, -0.9, t1) * (1 - t2) + lerp(-0.9, R.y, t2) * t2;
    if (t2 >= 1) y = R.y;
    var tipR = [lerp(3.5, R.tipR[0], tA), lerp(3.5, R.tipR[1], tB)], tipDY = [R.tipDY[0] * tA, R.tipDY[1] * tB];
    buildLens({ lens: st.lens, fold: 1 - t2, tipR: tipR, tipDY: tipDY, flip: st.flip, x: x, y: y, tilt: R.tilt * tB });
    injector.visible = p < 0.4;
    st.out = p >= 1 ? outcome(c, st.lens, st.place, st.flip, R) : null;
    if (st.out && st.out.clear < 0.15) { var ring = new Mesh(new TorusGeometry(3.2, 0.12, 8, 64), new MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.8 })); ring.rotation.x = Math.PI / 2; ring.position.set(R.x, R.y + 0.4, 0); contactG.add(ring); }
    if (st.out && st.place === 'sulcus' && st.lens === 'sp') { [0, Math.PI].forEach(function (a0) { for (var i = 0; i < 3; i++) { var a = a0 + (-0.2 + i * 0.5); var s = new Mesh(new SphereGeometry(0.35, 12, 8), new MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.75 })); s.position.set(6.0 * Math.cos(a), SUL_Y + 0.15, 6.0 * Math.sin(a)); contactG.add(s); } }); }
    S.render();
  }
  function play() { clearInterval(playT); st.p = 0; var t0 = performance.now(); playT = setInterval(function () { st.p = clamp((performance.now() - t0) / 4200, 0, 1); update(); if (st.p >= 1) { clearInterval(playT); panel(); } else { var sl = pan.querySelector('#iol-p'); if (sl) sl.value = String(st.p); } }, 40); }

  function panel() {
    var c = st.c; pan.innerHTML = '';
    pan.appendChild(el('div', { 'class': 'ss-case' }, '<b>' + c.t + '.</b> ' + c.h));
    if (c.kind === 'icl') {
      var r = el('div', { 'class': 'ss-row' }); r.appendChild(el('label', null, 'ICL size'));
      ICL_SIZES.forEach(function (s) { r.appendChild(btn(s.toFixed(1) + ' mm', '', function () { st.size = s; update(); panel(); }, st.size === s)); }); pan.appendChild(r);
      var v = st.vault, um = Math.round(Math.max(0, v) * 1000), cls, txt;
      if (v < 0.25) { cls = 'no'; txt = '<b>Low vault (' + (v <= 0 ? 'touching the lens' : um + ' µm') + ').</b> The ICL is too short for this sulcus and lies on the crystalline lens: risk of anterior subcapsular cataract. Exchange for a longer lens.'; }
      else if (v <= 0.75) { cls = 'ok'; txt = '<b>Ideal vault (' + um + ' µm).</b> About 250 to 750 µm (roughly half to one and a half corneal thicknesses) keeps the ICL off the lens without crowding the angle.'; }
      else if (v <= 1.0) { cls = 'warn'; txt = '<b>High vault (' + um + ' µm).</b> Usually acceptable; check the angle and pressure.'; }
      else { cls = 'no'; txt = '<b>Very high vault (' + um + ' µm).</b> The ICL pushes the iris forward: narrow angle, pigment dispersion and pressure rise, possibly angle closure. Exchange for a shorter lens.'; }
      pan.appendChild(el('div', { 'class': 'ss-fb ' + cls }, txt));
      pan.appendChild(el('p', { 'class': 'ss-meta' }, 'Sulcus-to-sulcus diameter in this eye: ' + c.sts.toFixed(1) + ' mm. In this model each 0.5 mm step in ICL length changes the vault by about 0.3 to 0.4 mm, and the iris is pushed forward when the vault is high. Real sizing uses the manufacturer’s calculator (white-to-white or sulcus-to-sulcus, and chamber depth).'));
    } else {
      var r1 = el('div', { 'class': 'ss-row' }); r1.appendChild(el('label', null, 'Lens'));
      Object.keys(LENS).forEach(function (k) { r1.appendChild(btn(LENS[k], '', function () { st.lens = k; st.p = 0; update(); panel(); }, st.lens === k)); }); pan.appendChild(r1);
      var r2 = el('div', { 'class': 'ss-row' }); r2.appendChild(el('label', null, 'Placement'));
      Object.keys(PLACE).forEach(function (k) { r2.appendChild(btn(PLACE[k], '', function () { st.place = k; st.p = 0; update(); panel(); }, st.place === k)); }); pan.appendChild(r2);
      var r3 = el('div', { 'class': 'ss-row' }); r3.appendChild(el('label', null, 'Orientation'));
      r3.appendChild(btn('Right way up', '', function () { st.flip = false; st.p = 0; update(); panel(); }, !st.flip)); r3.appendChild(btn('Upside down', '', function () { st.flip = true; st.p = 0; update(); panel(); }, st.flip)); pan.appendChild(r3);
      var r4 = el('div', { 'class': 'ss-row' }); r4.appendChild(el('label', null, 'Insertion'));
      var sl = el('input', { type: 'range', min: '0', max: '1', step: '0.01', value: String(st.p), id: 'iol-p', 'aria-label': 'Insertion progress' }); r4.appendChild(sl);
      sl.oninput = function () { clearInterval(playT); st.p = +sl.value; update(); if (st.p >= 1 || st._done !== (st.p >= 1)) { st._done = st.p >= 1; panel(); } };
      r4.appendChild(btn('Insert', 'pri', play)); pan.appendChild(r4);
      pan.appendChild(el('p', { 'class': 'ss-meta' }, st.p < 0.35 ? 'The folded lens leaves the injector through the main incision.' : st.p < 0.65 ? 'The optic unfolds in the chamber.' : st.p < 1 ? 'The leading haptic goes in first, then the trailing haptic is dialled into place.' : 'Lens in its final position. Turn to Side cutaway to see its depth and tilt.'));
      if (st.out) {
        var o = st.out, t = el('table', { 'class': 'ss-t' });
        t.innerHTML = '<tr><td>Position</td><td>' + LENS[st.lens] + ', ' + PLACE[st.place].toLowerCase() + (st.flip ? ', upside down' : '') + '</td></tr>'
          + '<tr><td>Tilt</td><td>' + o.tilt.toFixed(1) + '°</td></tr><tr><td>Decentration</td><td>about ' + o.dec.toFixed(1) + ' mm</td></tr>'
          + '<tr><td>Optic–iris clearance</td><td>' + Math.max(0, o.clear).toFixed(2) + ' mm</td></tr>';
        pan.appendChild(t); pan.appendChild(el('div', { 'class': 'ss-fb ' + o.verdict }, o.notes.join(' ')));
      }
    }
    pan.appendChild(el('p', { 'class': 'ss-meta', style: 'margin-top:8px' }, '<b>Tip:</b> ' + c.tip));
  }

  /* labels */
  S.label('Iris', function () { return new Vector3(-5.2, 0.4, 0); });
  S.label('Ciliary sulcus', function () { return new Vector3(-SUL_R + 1.3, (st.c.kind === 'icl' ? SUL_ICL : SUL_Y) - 0.35, 0); });
  S.label('Ciliary body', function () { return new Vector3(6.6, -2.4, 0); });
  S.label('Cornea', function () { return new Vector3(0, CY + CR + 0.4, -1); });
  var bagLab = S.label('Capsular bag', function () { return st.c.kind === 'icl' ? null : new Vector3(3.2, BAG_EQ_Y - 1.2, 0); });
  S.label('Crystalline lens', function () { return st.c.kind === 'icl' ? new Vector3(1.5, -2.2, 0) : null; });

  /* camera azimuth drives the cut */
  S.onFrame(function () { var cp = S.camera.position, tg = S.controls.target, dx = cp.x - tg.x, dz = cp.z - tg.z; if (dx * dx + dz * dz > 1e-4) { var phi = Math.atan2(dx, dz); clip.normal.set(-Math.sin(phi), 0, -Math.cos(phi)); }
    var el2 = Math.atan2(cp.y - tg.y, Math.hypot(dx, dz)); S.hud.textContent = el2 > 1.2 ? "Surgeon's view" : cut ? 'Cutaway: near half of the eye removed' : 'Turned view'; return false; });
  var cutB;
  S.viewBtn("Surgeon's view", function () { setCut(false); cutB.setAttribute('aria-pressed', 'false'); S.labels(false); S.fly([0, 30, 0.01], [0, -1, 0]); });
  S.viewBtn('Side cutaway', function () { setCut(true); cutB.setAttribute('aria-pressed', 'true'); S.labels(true); S.fly([0, 2.2, 23], [0, -1, 0]); });
  S.viewBtn('Tilted view', function () { setCut(false); cutB.setAttribute('aria-pressed', 'false'); S.labels(true); S.fly([12, 14, 22], [0, -1.2, 0]); });
  cutB = S.viewBtn('Cutaway', function () { setCut(!cut); cutB.setAttribute('aria-pressed', cut ? 'true' : 'false'); S.render(); }, true);
  var lb = S.viewBtn('Labels', function () { S.labels(!S.labels()); lb.setAttribute('aria-pressed', S.labels() ? 'true' : 'false'); }, true);
  setCut(true); S.labels(true);
  reset(0);
  return { state: function () { return st; }, reset: reset, play: play, setP: function (p) { st.p = p; update(); panel(); } };
}
