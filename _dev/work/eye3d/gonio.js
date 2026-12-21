/* 3D gonioscopy simulator: the angle in 3D, a gonioscopy mirror you can turn, the view in the mirror,
   indentation, and why a lens is needed at all (total internal reflection). Units mm; +y towards the cornea. Original code. */
import { Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, LatheGeometry, Vector2, Vector3, SphereGeometry, TorusGeometry, CylinderGeometry, PlaneGeometry, ConeGeometry, BufferGeometry, Float32BufferAttribute, Line, LineBasicMaterial, CanvasTexture, PerspectiveCamera, Plane, DoubleSide, SRGBColorSpace, TubeGeometry, CatmullRomCurve3 } from 'three';
import { el, css, clamp, btn, makeStage } from './core.js';

var D2R = Math.PI / 180;
var LIMB = 5.75, GLOBE = 12, GY = -9.4, LIMB_Y = GY + Math.sqrt(GLOBE * GLOBE - LIMB * LIMB), CR = 7.8, CY = LIMB_Y - Math.sqrt(CR * CR - LIMB * LIMB), CRI = 7.25;
var SL = [5.5, CY + Math.sqrt(CRI * CRI - 5.5 * 5.5)];
var DEEP = ['None (closed)', 'Schwalbe’s line', 'Trabecular meshwork', 'Scleral spur', 'Ciliary body band'];
var CASES = [
  { t: 'Routine check, myope', gr: 4, pig: 1, iris: 'flat', h: 'Age 35, myope, normal pressure.', dx: 0, o: ['Wide open angle, no abnormality', 'Angle recession', 'Primary angle closure', 'Neovascularisation of the angle'], e: 'A wide open angle with all structures to the ciliary body band; light pigment.' },
  { t: 'Hyperope, shallow chamber', gr: 1, pig: 2, iris: 'convex', app: 1, h: 'Age 62, hyperope (+3.50 D), shallow peripheral chamber on van Herick.', dx: 0, o: ['Narrow, occludable angle (primary angle closure suspect): consider laser iridotomy', 'Wide open angle', 'Pigment dispersion', 'Angle recession'], e: 'Only Schwalbe’s line is visible over a convex iris: an occludable angle. Indent: the angle opens, so the closure is appositional, not synechial.' },
  { t: 'Acute red eye, pressure 52', gr: 0, pig: 2, iris: 'convex', pas: 1, h: 'Age 66, acute painful red eye, fixed mid-dilated pupil; the other eye is narrow.', dx: 0, o: ['Angle closure with peripheral anterior synechiae', 'Open angle with high pigment', 'Angle recession', 'Normal angle'], e: 'No structures visible, and indentation does not open the angle where tented peripheral anterior synechiae (PAS) hold the iris to the meshwork: synechial angle closure.' },
  { t: 'Moderately narrow', gr: 2, pig: 2, iris: 'convex', h: 'Age 55, routine examination.', dx: 0, o: ['Narrow angle: trabecular meshwork visible, spur hidden', 'Wide open angle', 'Closed angle with PAS', 'Angle neovascularisation'], e: 'Shaffer grade 2 (about 20°): meshwork visible but not the scleral spur. Closure is possible; follow up or consider iridotomy depending on other findings.' },
  { t: 'Glaucoma with flaky white material', gr: 3, pig: 3, iris: 'flat', sam: 1, patchy: 1, h: 'Age 72, white flaky deposits on the lens capsule; pressure 30.', dx: 0, o: ['Pseudoexfoliation: patchy heavy pigment and a Sampaolesi line', 'Pigment dispersion syndrome', 'Angle recession', 'Normal angle'], e: 'Patchy, heavy meshwork pigment with a wavy pigment line in front of Schwalbe’s line (Sampaolesi line): typical of pseudoexfoliation.' },
  { t: 'Young myope, pressure spikes after exercise', gr: 4, pig: 4, iris: 'concave', h: 'Age 28, myope; Krukenberg spindle on the cornea; spoke-like iris transillumination.', dx: 0, o: ['Pigment dispersion: dense, even pigment band and a concave iris', 'Pseudoexfoliation', 'Angle closure', 'Angle recession'], e: 'A wide open angle, a concave (backward-bowing) iris and a dense, even pigment band: pigment dispersion syndrome. Turn the eye to see how the concave iris rubs on the lens zonules.' },
  { t: 'Old cricket ball injury', gr: 4, pig: 1, iris: 'flat', rec: 1, h: 'Age 40, the right eye was hit by a cricket ball years ago; right pressure 28.', dx: 0, o: ['Angle recession: an abnormally wide ciliary body band', 'Wide normal angle', 'Pseudoexfoliation', 'Neovascularisation'], e: 'The ciliary body band is much wider and irregular, with torn iris processes: angle recession. In the cutaway you can see the tear between the longitudinal and circular ciliary muscle. It carries a lifelong glaucoma risk.' },
  { t: 'Diabetic, recent vision loss', gr: 3, pig: 1, iris: 'flat', nv: 1, h: 'Age 59, proliferative diabetic retinopathy; pressure 34.', dx: 0, o: ['Neovascularisation of the angle crossing the scleral spur', 'Normal iris processes', 'Angle recession', 'Pigment dispersion'], e: 'Fine, branching vessels crossing the scleral spur onto the meshwork are new vessels (normal vessels do not cross the spur). Urgent anti-VEGF and panretinal photocoagulation.' },
  { t: 'Open angle, normal pigment', gr: 3, pig: 2, iris: 'flat', h: 'Age 50, ocular hypertension, open angle on van Herick.', dx: 0, o: ['Open angle: scleral spur visible', 'Closed angle', 'Angle recession', 'Pigment dispersion'], e: 'Shaffer grade 3 (about 20 to 35°): structures to the scleral spur.' }
];

export function gonio(root) {
  css();
  var wrap = el('div', { 'class': 'ss' }); root.appendChild(wrap);
  var list = el('div', { 'class': 'ss-list' }); wrap.appendChild(list);
  var g = el('div', { 'class': 'ss-wrap' }); wrap.appendChild(g);
  var left = el('div'); g.appendChild(left);
  var S = makeStage(left, { pos: [0, 5, 40], target: [0, -0.5, 0], minD: 6, maxD: 80 });
  var mirLab = el('div', { 'class': 'r3-inlab' }, 'View in the mirror'); S.stage.appendChild(mirLab);
  left.appendChild(el('p', { 'class': 'ss-meta' }, 'Drag to turn the eye, pinch or scroll to zoom. The inset (bottom right) is what you see in the gonioscopy mirror: the angle on the opposite side, cornea at the top and iris at the bottom. Not exactly to scale; the angle is enlarged a little for clarity.'));
  var pan = el('div', { 'class': 'ss-panel' }); g.appendChild(pan);
  var scene = S.scene;
  var clip = new Plane(new Vector3(0, 0, -1), 0), clipMats = [], cut = true;
  function cm(m) { clipMats.push(m); m.side = DoubleSide; return m; }
  function setCut(on) { cut = on; clipMats.forEach(function (m) { m.clippingPlanes = on ? [clip] : null; m.needsUpdate = true; }); }
  function clearG(G) { while (G.children.length) { var o = G.children.pop(); if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); } }

  /* fixed: sclera, cornea, lens */
  var sclera = new Mesh(new SphereGeometry(GLOBE, 64, 32, 0, Math.PI * 2, Math.asin(LIMB / GLOBE), 1.3), cm(new MeshStandardMaterial({ color: 0xebe4d8, roughness: 0.75 }))); sclera.position.y = GY; scene.add(sclera);
  var cp = []; for (var i = 0; i <= 30; i++) { var r = LIMB * i / 30; cp.push(new Vector2(Math.max(r, 0.0001), CY + Math.sqrt(CR * CR - r * r))); }
  for (i = 30; i >= 0; i--) { var r2 = SL[0] * i / 30; cp.push(new Vector2(Math.max(r2, 0.0001), CY + Math.sqrt(CRI * CRI - r2 * r2))); }
  var cornea = new Mesh(new LatheGeometry(cp.reverse(), 96), cm(new MeshStandardMaterial({ color: 0xcfe6fa, transparent: true, opacity: 0.16, roughness: 0.05, depthWrite: false }))); cornea.renderOrder = 9; scene.add(cornea);
  var lp = []; for (i = 0; i <= 30; i++) { var rl = 4.6 * i / 30; lp.push(new Vector2(rl, -0.35 - (9 - Math.sqrt(81 - rl * rl)))); }
  for (i = 30; i >= 0; i--) { var rl2 = 4.6 * i / 30; lp.push(new Vector2(rl2, -1.6 - 0.25 - (2.0 - (6 - Math.sqrt(36 - rl2 * rl2))))); }
  var lens = new Mesh(new LatheGeometry(lp.reverse(), 64), cm(new MeshStandardMaterial({ color: 0xe9c98a, transparent: true, opacity: 0.45, depthWrite: false }))); lens.renderOrder = 2; scene.add(lens);

  /* angle wall + iris, rebuilt per case */
  var angG = new Group(); scene.add(angG);
  var st;
  function wallProfile(c) { // inner corneoscleral wall from just in front of Schwalbe's line to the angle recess
    var cbb = c.rec ? 0.9 : 0.3, P = [];
    for (var k = 0; k <= 6; k++) { var r = 5.15 + (SL[0] - 5.15) * k / 6; P.push([r, CY + Math.sqrt(CRI * CRI - r * r), 'cor']); }
    var tmTop = [SL[0] + 0.02, SL[1] - 0.05], spur = [5.95, -0.2], cbBot = [6.02 + (c.rec ? 0.15 : 0), -0.2 - cbb];
    P.push([tmTop[0], tmTop[1], 'sl']);
    for (k = 1; k <= 6; k++) { var t = k / 6; P.push([tmTop[0] + (spur[0] - tmTop[0]) * t, tmTop[1] + (spur[1] - tmTop[1]) * t, 'tm']); }
    P.push([spur[0] + 0.03, spur[1] - 0.08, 'ss']);
    for (k = 1; k <= 4; k++) { var u = k / 4; P.push([spur[0] + 0.03 + (cbBot[0] - spur[0] - 0.03) * u, spur[1] - 0.08 + (cbBot[1] - spur[1] + 0.08) * u, 'cb']); }
    return P;
  }
  function wallTexture(c, P) {
    var cv = document.createElement('canvas'); cv.width = 2048; cv.height = 256; var x = cv.getContext('2d');
    var L = [0]; for (var k = 1; k < P.length; k++) L.push(L[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
    var tot = L[L.length - 1]; function vAt(i) { return L[i] / tot * 256; }
    var idx = function (tag) { for (var i = 0; i < P.length; i++) if (P[i][2] === tag) return i; return -1; };
    var iSL = idx('sl'), iTM = iSL, iSS = idx('ss'), iCB = iSS;
    x.fillStyle = '#b9d3e4'; x.fillRect(0, 0, 2048, 256); // cornea (endothelium)
    var pigC = ['#d8c2a0', '#c9a57c', '#9a6c45', '#6b4426', '#3b2414'][c.pig];
    x.fillStyle = '#e7dccb'; x.fillRect(0, vAt(iTM), 2048, vAt(iSS) - vAt(iTM)); // non-pigmented meshwork
    var mid = vAt(iTM) + (vAt(iSS) - vAt(iTM)) * 0.45; x.fillStyle = pigC; x.fillRect(0, mid, 2048, vAt(iSS) - mid); // pigmented (posterior) meshwork
    if (c.patchy) for (k = 0; k < 90; k++) { x.fillStyle = 'rgba(30,16,6,.85)'; x.beginPath(); x.ellipse((k * 97) % 2048, mid + 4 + (k * 13) % 14, 10 + (k * 7) % 18, 5, 0, 0, 6.283); x.fill(); }
    x.fillStyle = '#fbfbf6'; x.fillRect(0, vAt(iSL) - 3, 2048, 6); // Schwalbe's line
    if (c.sam) { x.strokeStyle = '#4a2c18'; x.lineWidth = 4; x.beginPath(); for (var X = 0; X <= 2048; X += 8) { var Y = vAt(iSL) - 16 + Math.sin(X / 30) * 5; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
    x.fillStyle = '#fafaf4'; x.fillRect(0, vAt(iSS) - 2, 2048, vAt(iSS + 1) - vAt(iSS) + 6); // scleral spur
    x.fillStyle = '#5d5552'; x.fillRect(0, vAt(iSS + 1) + 4, 2048, 256 - vAt(iSS + 1)); // ciliary body band
    if (c.rec) for (k = 0; k < 40; k++) { x.strokeStyle = '#8a6240'; x.lineWidth = 3; x.beginPath(); x.moveTo(k * 52, 256); x.lineTo(k * 52 + 8, vAt(iSS + 1) + 14); x.stroke(); }
    if (c.nv) for (k = 0; k < 26; k++) { var X0 = k * 79 + 10; x.strokeStyle = '#d01e1e'; x.lineWidth = 2; x.beginPath(); x.moveTo(X0, 250); x.quadraticCurveTo(X0 + 14, vAt(iSS) + 10, X0 - 6, vAt(iSS) - 8); x.quadraticCurveTo(X0 + 10, mid - 6, X0 + 3, vAt(iTM) + 6); x.stroke(); x.beginPath(); x.moveTo(X0 - 2, vAt(iSS) + 2); x.lineTo(X0 + 16, mid); x.stroke(); }
    var tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace; tex.anisotropy = 4; return { tex: tex, P: P };
  }
  function irisProfile(c, indent) {
    // root position on the wall by grade (what the iris leaves uncovered), and the iris shape
    var P = st.wall, idx = function (tag) { for (var i = 0; i < P.length; i++) if (P[i][2] === tag) return i; return P.length - 1; };
    var g0 = c.gr, conv = c.iris === 'convex' ? 1 : c.iris === 'concave' ? -1 : 0;
    if (indent && !c.pas && c.app) { g0 = 3; conv = 0.2; } // appositional closure opens on indentation
    if (indent && c.pas) { conv = 0.4; } // PAS hold the iris: indentation deepens the centre only
    var iRoot = { 4: P.length - 1, 3: idx('ss') + 1, 2: idx('ss') - 1, 1: idx('sl') + 1, 0: idx('sl') - 1 }[g0];
    var root = [P[iRoot][0] - 0.04, P[iRoot][1] - 0.02], pm = [2.7, -0.3 + (conv > 0 ? 0.1 : 0)];
    var bow = conv * 0.55 + (g0 <= 1 ? 0.25 : 0), front = [], back = [], N = 24;
    for (var k = 0; k <= N; k++) { var t = k / N, r = root[0] + (pm[0] - root[0]) * t, y = root[1] + (pm[1] - root[1]) * t + bow * Math.sin(Math.PI * Math.pow(t, 0.75));
      if (g0 === 4 && conv <= 0) y -= 0.25 * Math.sin(Math.PI * t); // flat or concave iris sits back from the wall
      if (conv < 0) y -= 0.25 * Math.sin(Math.PI * t);
      front.push([r, y]); back.push([r, y - (0.12 + 0.35 * Math.sin(Math.PI * Math.min(1, t * 1.2)))]); }
    return { front: front, back: back };
  }
  function build() {
    clearG(angG); var c = st.c;
    st.wall = wallProfile(c); var W = wallTexture(c, st.wall);
    var pts = st.wall.map(function (p) { return new Vector2(p[0], p[1]); }); // runs downward: front to back
    var wg = new LatheGeometry(pts.slice().reverse(), 128), uv = wg.attributes.uv; // lathe u around, v along profile
    var np = pts.length, Lc = [0]; for (i = 1; i < np; i++) Lc.push(Lc[i - 1] + pts[i].distanceTo(pts[i - 1])); var tot = Lc[np - 1];
    for (i = 0; i < uv.count; i++) { var k = np - 1 - (i % np); uv.setY(i, 1 - Lc[k] / tot); } // arc length, front (cornea) = 1
    var wm = cm(new MeshStandardMaterial({ map: W.tex, emissiveMap: W.tex, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.6 })); var wall = new Mesh(wg, wm); angG.add(wall);
    // texture v: our canvas row 0 = front (cornea); lathe v runs along reversed points (0 at the back), so flip
    W.tex.flipY = true; W.tex.needsUpdate = true;
    var ip = irisProfile(c, st.indent), prof = [];
    ip.back.slice().reverse().forEach(function (p) { prof.push(new Vector2(p[0], p[1])); });
    ip.front.forEach(function (p) { prof.push(new Vector2(p[0], p[1])); });
    var irisCv = document.createElement('canvas'); irisCv.width = 1024; irisCv.height = 64; var x = irisCv.getContext('2d'); x.fillStyle = '#7a5536'; x.fillRect(0, 0, 1024, 64);
    for (i = 0; i < 160; i++) { x.strokeStyle = i % 2 ? 'rgba(40,22,10,.45)' : 'rgba(190,150,110,.25)'; x.lineWidth = 2; x.beginPath(); x.moveTo(i * 6.4, 0); x.lineTo(i * 6.4 + 3, 64); x.stroke(); }
    var it = new CanvasTexture(irisCv); it.colorSpace = SRGBColorSpace;
    var iris = new Mesh(new LatheGeometry(prof.reverse(), 128), cm(new MeshStandardMaterial({ map: it, roughness: 0.85 }))); angG.add(iris);
    // ciliary body behind the iris root
    var cb = new Mesh(new TorusGeometry(6.25, 0.55, 10, 96), cm(new MeshStandardMaterial({ color: 0x4a2a1c, roughness: 0.8 }))); cb.rotation.x = Math.PI / 2; cb.position.y = -1.5 - (c.rec ? 0.4 : 0); angG.add(cb);
    // peripheral anterior synechiae: tents from the iris to the meshwork, near the viewed angle
    if (c.pas) { var vA = st.mirror + Math.PI, tm = st.wall.filter(function (p) { return p[2] === 'tm'; })[2];
      [-0.5, -0.05, 0.35, 0.8].forEach(function (da) { var a = vA + da, f = ip.front[3]; var tip = new Vector3(tm[0] * Math.cos(a), tm[1], tm[0] * Math.sin(a)), base = new Vector3(f[0] * Math.cos(a), f[1], f[0] * Math.sin(a));
        var cone = new Mesh(new ConeGeometry(0.22, base.distanceTo(tip), 10), cm(new MeshStandardMaterial({ color: 0x7a5536, roughness: 0.85 }))); cone.position.copy(base).lerp(tip, 0.5); cone.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), tip.clone().sub(base).normalize()); angG.add(cone); }); }
    placeLens(); S.render();
  }

  /* ---------- gonioscopy lens and mirror ---------- */
  var lensG = new Group(); scene.add(lensG);
  var cone = new Mesh(new CylinderGeometry(7.5, 4.6, 7, 48, 1, true), new MeshStandardMaterial({ color: 0xdfefff, transparent: true, opacity: 0.12, roughness: 0.05, side: DoubleSide, depthWrite: false })); cone.position.y = CY + CR + 3.4; cone.renderOrder = 10; lensG.add(cone);
  var mirror = new Mesh(new PlaneGeometry(3.4, 4.2), new MeshStandardMaterial({ color: 0xcfe0f0, metalness: 0.9, roughness: 0.12, side: DoubleSide })); lensG.add(mirror);
  var rayMat = new LineBasicMaterial({ color: 0xffcf5a }), ray = new Line(new BufferGeometry(), rayMat); scene.add(ray);
  var mark = new Mesh(new SphereGeometry(0.12, 12, 8), new MeshBasicMaterial({ color: 0xffcf5a })); scene.add(mark);
  var vcam = new PerspectiveCamera(5, 1, 0.5, 200);
  function placeLens() {
    var b = st.mirror, M = new Vector3(5.0 * Math.cos(b), CY + CR + 3.6, 5.0 * Math.sin(b));
    var aP = st.wall.filter(function (p) { return p[2] === 'tm'; })[3], A = new Vector3(-aP[0] * Math.cos(b), aP[1], -aP[0] * Math.sin(b));
    var dIn = new Vector3(0, -1, 0), r = A.clone().sub(M).normalize(), n = r.clone().sub(dIn).normalize();
    mirror.position.copy(M); mirror.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), n);
    lensG.visible = st.lensOn;
    var pts = [];
    if (st.lensOn) { pts = [M.clone().add(new Vector3(0, 14, 0)), M, A]; }
    else { // no lens: light from the angle meets the cornea-air surface beyond the critical angle (about 46 degrees) and is reflected back
      var hit = new Vector3(-1.2 * Math.cos(b), CY + Math.sqrt(CR * CR - 1.44), -1.2 * Math.sin(b)); var nn = hit.clone().sub(new Vector3(0, CY, 0)).normalize(), d = hit.clone().sub(A).normalize();
      var refl = d.clone().sub(nn.clone().multiplyScalar(2 * d.dot(nn))); pts = [A, hit, hit.clone().addScaledVector(refl, 8)];
      st.incid = Math.acos(clamp(d.dot(nn), -1, 1)) / D2R; }
    ray.geometry.dispose(); ray.geometry = new BufferGeometry().setFromPoints(pts);
    mark.position.copy(A);
    // virtual eye point: the microscope reflected in the mirror, looking at the opposite angle
    var E = M.clone().add(new Vector3(0, 24, 0)), V = E.clone().sub(n.clone().multiplyScalar(2 * E.clone().sub(M).dot(n)));
    vcam.position.copy(V); vcam.up.set(0, 1, 0); vcam.lookAt(A.clone().add(new Vector3(0, -0.32, 0))); vcam.updateProjectionMatrix();
    st.A = A; S.render();
  }
  var showInset = true, full = false;
  S.inset({ on: function () { return showInset && st.lensOn; }, bg: 0x0c0f14,
    rect: function (w, h) { if (full) return [0, 0, w, h]; var s = Math.round(w * 0.44); mirLab.style.display = ''; mirLab.style.right = '12px'; mirLab.style.bottom = (s + 14) + 'px'; return [w - s - 8, h - s - 8, s, s]; },
    draw: function (ren, r) { vcam.aspect = r[2] / r[3]; vcam.updateProjectionMatrix(); var a = lensG.visible, b = ray.visible, m = mark.visible, cl = cut; lensG.visible = false; ray.visible = false; mark.visible = false; if (cl) clipMats.forEach(function (x) { x.clippingPlanes = null; });
      cornea.visible = false; ren.render(scene, vcam); cornea.visible = true; lensG.visible = a; ray.visible = b; mark.visible = m; if (cl) clipMats.forEach(function (x) { x.clippingPlanes = [clip]; }); } });
  S.onFrame(function () { var cp2 = S.camera.position, tg = S.controls.target, dx = cp2.x - tg.x, dz = cp2.z - tg.z; if (dx * dx + dz * dz > 1e-4) { var phi = Math.atan2(dx, dz); clip.normal.set(-Math.sin(phi), 0, -Math.cos(phi)); }
    if (!(showInset && st.lensOn)) mirLab.style.display = 'none'; else if (full) { mirLab.style.display = ''; mirLab.style.right = '12px'; mirLab.style.bottom = '12px'; }
    S.hud.textContent = !st.lensOn ? 'No gonio lens: the angle cannot be seen' : full ? 'In the mirror: the ' + clockOf(st.mirror + Math.PI) + ' angle' : 'Mirror at ' + clockOf(st.mirror) + ', showing the ' + clockOf(st.mirror + Math.PI) + ' angle'; return false; });
  function clockOf(a) { var h = Math.round(((a / D2R + 90) % 360 + 360) % 360 / 30) % 12; return (h === 0 ? 12 : h) + ' o’clock'; } // surgeon's view: -z is 12 o'clock

  /* ---------- state, panel ---------- */
  function reset(k) { st = { i: k, c: CASES[k], mirror: -Math.PI / 2, lensOn: true, indent: false, gr: null, dp: null, dx: null, res: '' }; [].forEach.call(list.children, function (b, j) { b.setAttribute('aria-current', j === k ? 'true' : 'false'); }); build(); panel(); }
  CASES.forEach(function (c, i) { var b = el('button', { 'class': 'ss-item', type: 'button' }, '<b>' + (i + 1) + '.</b> ' + c.t); b.onclick = function () { reset(i); }; list.appendChild(b); });
  function panel() {
    var c = st.c; pan.innerHTML = '';
    pan.appendChild(el('div', { 'class': 'ss-case' }, '<b>' + c.t + '.</b> ' + c.h));
    var r = el('div', { 'class': 'ss-row' }); r.appendChild(el('label', null, 'Mirror position'));
    [[-90, '12'], [0, '3'], [90, '6'], [180, '9']].forEach(function (m) { r.appendChild(btn(m[1] + ' o’clock', '', function () { st.mirror = m[0] * D2R; if (c.pas) build(); else placeLens(); panel(); }, Math.abs(st.mirror - m[0] * D2R) < 0.01)); }); pan.appendChild(r);
    var r1 = el('div', { 'class': 'ss-row' }); r1.appendChild(el('label', null, 'Turn the mirror'));
    var sl = el('input', { type: 'range', min: '-180', max: '180', step: '5', value: String(Math.round(st.mirror / D2R)), 'aria-label': 'Mirror position in degrees' }); r1.appendChild(sl);
    sl.oninput = function () { st.mirror = +sl.value * D2R; placeLens(); }; sl.onchange = function () { if (c.pas) build(); panel(); }; pan.appendChild(r1);
    var r2 = el('div', { 'class': 'ss-row' });
    r2.appendChild(btn('Indent (4-mirror lens)', '', function () { st.indent = !st.indent; build(); panel(); }, st.indent));
    if (st.lensOn) r2.appendChild(btn('Mirror view full size', '', function () { full = !full; S.labels(!full && cut); S.render(); panel(); }, full));
    r2.appendChild(btn('Without a gonio lens', '', function () { st.lensOn = !st.lensOn; if (full) { full = false; S.labels(cut); } placeLens(); panel(); }, !st.lensOn)); pan.appendChild(r2);
    if (!st.lensOn) pan.appendChild(el('div', { 'class': 'ss-fb info' }, '<b>Why you need a gonio lens.</b> Light from the angle reaches the front of the cornea at about ' + Math.round(st.incid || 60) + '° to the surface normal, more than the critical angle of the tear film–air surface (about 46°), so it is totally reflected back into the eye (yellow line). A gonio lens replaces the air with a medium of similar refractive index, and its mirror sends the light out to you.'));
    if (st.indent) pan.appendChild(el('div', { 'class': 'ss-fb info' }, c.pas ? 'Indentation pushes aqueous into the angle, but here the iris stays stuck to the meshwork where there are synechiae: <b>synechial closure</b>.' : c.app ? 'Indentation pushes aqueous into the angle and the iris falls back: the angle opens, so the closure was <b>appositional</b> (no synechiae).' : 'Indentation deepens the angle a little; there is nothing stuck.'));
    function pick(lbl, key, opts, mix) { pan.appendChild(el('div', { 'class': 'ss-h' }, lbl)); var rr = el('div', { 'class': 'ss-row' }); var ord = opts.map(function (_, k) { return k; }); if (mix) { var s2 = (st.i % 3) + 1; ord = ord.map(function (k) { return (k + s2) % opts.length; }); }
      ord.forEach(function (k) { rr.appendChild(btn(opts[k], '', function () { st[key] = k; panel(); }, st[key] === k)); }); pan.appendChild(rr); }
    pick('Shaffer grade (without indentation)', 'gr', ['0', '1', '2', '3', '4']); pick('Deepest structure seen', 'dp', DEEP); pick('Main finding', 'dx', c.o, true);
    pan.appendChild(btn('Check', 'pri', check)); if (st.res) pan.appendChild(el('div', null, st.res));
    pan.appendChild(el('p', { 'class': 'ss-meta', style: 'margin-top:8px' }, 'Shaffer: 4 = 35–45°, ciliary body band seen; 3 = 20–35°, scleral spur; 2 = about 20°, meshwork; 1 = 10° or less, Schwalbe’s line only; 0 = closed.'));
  }
  function check() { var c = st.c; if (st.gr === null || st.dp === null || st.dx === null) { st.res = '<div class="ss-fb warn">Answer all three.</div>'; panel(); return; }
    var n = (st.gr === c.gr) + (st.dp === c.gr) + (st.dx === c.dx);
    st.res = '<div class="ss-fb ' + (n === 3 ? 'ok' : n === 2 ? 'warn' : 'no') + '"><b>' + n + ' of 3 correct.</b> Shaffer grade ' + c.gr + '; deepest structure: ' + DEEP[c.gr].toLowerCase() + '. ' + c.e + '</div>'; panel(); }

  /* labels and views */
  function wallPt(tag, k) { var P = st.wall.filter(function (p) { return p[2] === tag; }), p = P[Math.min(P.length - 1, k || 0)], a = 0; return new Vector3(-p[0] - 0.5, p[1], 0); }
  S.label('Schwalbe’s line', function () { return wallPt('sl').add(new Vector3(-1.4, 0.35, 0)); });
  S.label('Trabecular meshwork', function () { return wallPt('tm', 3).add(new Vector3(-2.2, 0.1, 0)); });
  S.label('Scleral spur', function () { return wallPt('ss').add(new Vector3(-1.2, -0.25, 0)); });
  S.label('Ciliary body band', function () { return wallPt('cb', 3).add(new Vector3(-1.6, -0.45, 0)); });
  S.label('Iris', function () { return new Vector3(-3.6, 0.3, 0); });
  S.label('Cornea', function () { return new Vector3(-3, CY + CR + 0.2, 0); });
  var cutB;
  S.viewBtn('Microscope view', function () { setCut(false); cutB.setAttribute('aria-pressed', 'false'); S.labels(false); full = false; S.fly([0, 34, 0.01], [0, 0, 0]); panel(); });
  S.viewBtn('Side cutaway', function () { setCut(true); cutB.setAttribute('aria-pressed', 'true'); S.labels(true); S.fly([0, 3, 40], [0, -0.3, 0]); });
  S.viewBtn('Close-up of the angle', function () { setCut(true); cutB.setAttribute('aria-pressed', 'true'); S.labels(true); S.fly([-5.2, 0.6, 7.5], [-5.6, -0.1, 0]); });
  cutB = S.viewBtn('Cutaway', function () { setCut(!cut); cutB.setAttribute('aria-pressed', cut ? 'true' : 'false'); S.render(); }, true);
  var lb = S.viewBtn('Labels', function () { S.labels(!S.labels()); lb.setAttribute('aria-pressed', S.labels() ? 'true' : 'false'); }, true);
  setCut(true); S.labels(true);
  reset(0);
  return { state: function () { return st; }, reset: reset };
}
