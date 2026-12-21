/* RPC Rounds 3D capsulorhexis trainer (pilot, December 2026).
   A teaching model of the decisions and the visible signs, not of real tissue. Original code.
   Source: _dev/work/rhexis3d.js. Build: see _dev/tools/build_rhexis3d.md (esbuild bundle of this file + Three.js -> js/rhexis3d.js).
   Units are millimetres. The anterior pole of the lens is at y = 0; +y points towards the cornea and the surgeon.
   The tear model works in the lens plane (x, z) exactly as the 2D trainer does (2D x,y = 3D x,z). */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, HemisphereLight, DirectionalLight, AmbientLight,
  Mesh, Group, LatheGeometry, Vector2, Vector3, MeshStandardMaterial, MeshBasicMaterial,
  CanvasTexture, SphereGeometry, CylinderGeometry, TorusGeometry, BufferGeometry, Float32BufferAttribute,
  LineSegments, LineBasicMaterial, LineDashedMaterial, Line, LineLoop, Raycaster, Plane, DoubleSide, SRGBColorSpace,
  MOUSE, TOUCH, ShapeUtils, Shape, ShapeGeometry, Spherical
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

var CSS = '.ss{font-size:16px;color:#1b2a3a}.ss *{box-sizing:border-box}'
 + '.ss .ss-wrap{display:grid;grid-template-columns:1fr;gap:14px}@media(min-width:900px){.ss .ss-wrap{grid-template-columns:minmax(320px,520px) 1fr}}'
 + '.ss .ss-panel{border:1px solid #d5e3f3;border-radius:10px;padding:10px 12px;background:#fff}'
 + '.ss .ss-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}'
 + '.ss .ss-row>label{font-size:14px;font-weight:600;min-width:130px}'
 + '.ss .ss-b{border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:16px;padding:5px 12px;font-size:13.5px;cursor:pointer;line-height:1.3}'
 + '.ss .ss-b.pri{background:#1D4E89;color:#fff}.ss .ss-b.warn{border-color:#b3261e;color:#b3261e}.ss .ss-b:disabled{opacity:.45;cursor:default}'
 + '.ss .ss-b[aria-pressed=true]{background:#1D4E89;color:#fff}'
 + '.ss .ss-meta{font-size:13px;color:#5f6b7a}.ss .ss-h{font-weight:700;font-size:15px;margin:2px 0 6px}'
 + '.ss .ss-case{background:#f6f9fd;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:0 8px 8px 0;margin:0 0 8px;font-size:15px}'
 + '.ss .ss-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px;margin:0 0 12px}'
 + '.ss .ss-item{text-align:left;border:1px solid #d5e3f3;background:#fff;border-radius:8px;padding:7px 10px;font-size:13.5px;cursor:pointer;color:#1b2a3a}'
 + '.ss .ss-item[aria-current=true]{border-color:#1D4E89;background:#eef4fb;font-weight:600}'
 + '.ss .ss-fb{border-radius:8px;padding:8px 12px;margin:8px 0;font-size:14.5px}.ss .ss-fb.ok{background:#E8F5E9;border:1px solid #2E7D32}'
 + '.ss .ss-fb.no{background:#FDECEA;border:1px solid #C62828}.ss .ss-fb.warn{background:#FFF8E1;border:1px solid #F9A825}.ss .ss-fb.info{background:#f6f9fd;border:1px solid #c9d6e6}'
 + '.ss .ss-bar{height:10px;border-radius:5px;background:#e6edf5;overflow:hidden;flex:1;min-width:120px}.ss .ss-bar>span{display:block;height:100%;background:#2E7D32;transition:width .2s}'
 + '.ss table.ss-t{border-collapse:collapse;font-size:14px;margin:6px 0;width:100%}.ss table.ss-t td,.ss table.ss-t th{border:1px solid #d5e3f3;padding:4px 8px;text-align:left}'
 + '.ss .ss-good{color:#1B5E20;font-weight:700}.ss .ss-bad{color:#8E1B1B;font-weight:700}.ss .ss-mid{color:#8a5a00;font-weight:700}'
 + '[data-theme=dark] .ss{color:#e8edf3}[data-theme=dark] .ss .ss-panel,[data-theme=dark] .ss .ss-item{background:#1d2430;color:#e8edf3;border-color:#3a4a5e}'
 + '[data-theme=dark] .ss .ss-case,[data-theme=dark] .ss .ss-fb.info{background:#1a2230;color:#e8edf3}';
var CSS3 = '.r3-stage{position:relative;border-radius:12px;overflow:hidden;background:#0c0f14;aspect-ratio:1/1;width:100%;max-height:78vh}'
 + '.r3-stage canvas{display:block;width:100%!important;height:100%!important;touch-action:none;cursor:crosshair}'
 + '.r3-stage.view canvas{cursor:grab}'
 + '.r3-lab{position:absolute;left:0;top:0;pointer-events:none;font:600 12px/1.2 system-ui,sans-serif;color:#fff;background:rgba(10,14,20,.72);border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:2px 6px;white-space:nowrap;transform:translate(-50%,-50%)}'
 + '.r3-hud{position:absolute;left:8px;top:8px;pointer-events:none;font:600 12px/1.3 system-ui,sans-serif;color:#dfe8f2;background:rgba(10,14,20,.6);border-radius:6px;padding:3px 7px}'
 + '.r3-views{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}';

function el(t, a, h) { var e = document.createElement(t); if (a) for (var k in a) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
function css() {
  if (!document.getElementById('ss-css')) { var s = document.createElement('style'); s.id = 'ss-css'; s.textContent = CSS; document.head.appendChild(s); }
  if (!document.getElementById('r3-css')) { var s2 = document.createElement('style'); s2.id = 'r3-css'; s2.textContent = CSS3; document.head.appendChild(s2); }
}
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function len(v) { return Math.sqrt(v.x * v.x + v.y * v.y); }
function angleOf(p) { return Math.atan2(p.y, p.x); }

export function webglOK() {
  try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; }
}

var CASES = [
  { t: 'Routine cataract', pr: 4.0, k0: 0.05, leak: 0.5, refl: 'red', R: 10, acd: 0, h: 'Age 64, nuclear cataract, pupil dilates to 8 mm, normal chamber.', tip: 'Keep the forceps close to the tear front and pull slightly inward of the circle you want. Use Side cutaway to see how the capsule curves away from you towards the equator.' },
  { t: 'Young, elastic capsule', pr: 4.0, k0: 0.15, leak: 0.6, refl: 'red', R: 10, acd: 0, h: 'Age 32, traumatic cataract. Young capsules are elastic and tend to run outward.', tip: 'Regrasp often (every clock hour or so) and keep the pull centripetal.' },
  { t: 'White intumescent cataract', pr: 3.8, k0: 0.24, leak: 0.6, refl: 'white', white: 1, R: 7.6, acd: 0.35, h: 'Age 70, mature white cataract, swollen lens. No red reflex; high pressure inside the bag pushes the anterior capsule forward into a steeper dome.', tip: 'Stain the capsule with trypan blue, fill the chamber with high-viscosity OVD, and decompress the lens before tearing. Watch the dome flatten in Side cutaway when you decompress.' },
  { t: 'Small pupil', pr: 2.6, k0: 0.06, leak: 0.5, refl: 'red', small: 1, R: 10, acd: 0, h: 'Age 71 on tamsulosin; pupil dilates to only 5 mm.', tip: 'A 5 mm pupil hides the edge of a 5.5 mm rhexis. Expand the pupil first, or aim for a smaller rhexis you can see. Tilt the view: the iris still hides the tear front, just as it does under the microscope.' },
  { t: 'Shallow chamber, short eye', pr: 3.6, k0: 0.09, leak: 1.6, refl: 'red', R: 10, acd: 0.85, h: 'Age 58, hyperope (axial length 21.2 mm), shallow chamber.', tip: 'OVD leaks out quickly in a shallow chamber; top it up whenever the chamber shallows. In Side cutaway, watch the lens and iris move forward as the OVD falls.' },
  { t: 'Free practice', pr: 4.2, k0: 0.03, leak: 0.3, refl: 'red', R: 10, acd: 0, h: 'Ideal conditions to learn the feel of the tear.', tip: 'Try a full circle in four or five regrasps.' }
];

/* eye dimensions (mm) */
var EQ = 5.1;            // lens equator radius
var RP = 6.0;            // posterior lens radius of curvature
var GLOBE = 12, GY = -9.4; // sclera sphere radius and centre height
var LIMB = 5.75;         // limbus radius
var LIMB_Y = GY + Math.sqrt(GLOBE * GLOBE - LIMB * LIMB);
var CR = 7.8, CY = LIMB_Y - Math.sqrt(CR * CR - LIMB * LIMB); // cornea outer surface
var ENDO = CY + CR - 0.55; // endothelium height at the apex
var MASK = 1024, MSPAN = 5.4; // mask canvas covers x,z in [-MSPAN, MSPAN]

export function mount(root) {
  css();
  var wrap = el('div', { 'class': 'ss' }); root.appendChild(wrap);
  var list = el('div', { 'class': 'ss-list' }); wrap.appendChild(list);
  var g = el('div', { 'class': 'ss-wrap' }); wrap.appendChild(g);
  var left = el('div'); g.appendChild(left);
  var stage = el('div', { 'class': 'r3-stage' }); left.appendChild(stage);
  var hud = el('div', { 'class': 'r3-hud' }); stage.appendChild(hud);
  var views = el('div', { 'class': 'r3-views', role: 'group', 'aria-label': 'View' }); left.appendChild(views);
  left.appendChild(el('p', { 'class': 'ss-meta' }, '<b>Operate</b>: drag with one finger or the left mouse button. <b>Turn the eye</b>: two fingers, the right mouse button, or switch to Rotate. Pinch or scroll to zoom. Units are millimetres at the lens; the dashed ring is a 5.5 mm guide.'));
  var pan = el('div', { 'class': 'ss-panel' }); g.appendChild(pan);

  /* ---------- renderer, scene, camera ---------- */
  var renderer = new WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.localClippingEnabled = true;
  stage.appendChild(renderer.domElement);
  var scene = new Scene(); scene.background = new Color(0x0c0f14);
  var camera = new PerspectiveCamera(30, 1, 1, 200);
  camera.position.set(0, 29, 0.01);
  var controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, -0.6, 0); controls.enablePan = false; controls.minDistance = 9; controls.maxDistance = 55;
  controls.update();
  scene.add(new HemisphereLight(0xffffff, 0x3a3a46, 0.9));
  scene.add(new AmbientLight(0xffffff, 0.15));
  var key = new DirectionalLight(0xffffff, 1.15); key.position.set(2, 30, 6); scene.add(key);
  var rim = new DirectionalLight(0xbcd4ff, 0.6); rim.position.set(-14, 6, 10); scene.add(rim);

  var clipPlane = new Plane(new Vector3(0, 0, -1), 0); // removes the half of the eye nearest the side camera (z > 0)
  var clipMats = [];
  function cmat(m) { clipMats.push(m); return m; }
  function setCut(on) { secFixed.visible = on; glow.visible = !on && st.c.refl !== 'white'; if (secDia) secDia.visible = on; clipMats.forEach(function (m) { m.clippingPlanes = on ? [clipPlane] : null; m.side = on ? DoubleSide : (m.userData.side || m.side); m.needsUpdate = true; }); }

  /* planar UV so canvas textures map directly onto x,z millimetres */
  function planarUV(geo) {
    var p = geo.attributes.position, uv = new Float32Array(p.count * 2);
    for (var i = 0; i < p.count; i++) { uv[2 * i] = (p.getX(i) + MSPAN) / (2 * MSPAN); uv[2 * i + 1] = 1 - (p.getZ(i) + MSPAN) / (2 * MSPAN); }
    geo.setAttribute('uv', new Float32BufferAttribute(uv, 2)); return geo;
  }
  function sphereProfile(R, yc, r0, r1, n, sign) { // points (r, y) on a sphere of radius R centred at (0, yc)
    var pts = []; for (var i = 0; i <= n; i++) { var r = r0 + (r1 - r0) * i / n; pts.push(new Vector2(r, yc + sign * Math.sqrt(Math.max(0, R * R - r * r)))); } return pts;
  }

  /* fixed parts of the globe: sclera, cornea, ciliary body, red-reflex glow */
  var sclera = new Mesh(new SphereGeometry(GLOBE, 72, 36, 0, Math.PI * 2, Math.asin(LIMB / GLOBE), 1.25),
    cmat(new MeshStandardMaterial({ color: 0xebe4d8, roughness: 0.75 })));
  sclera.position.y = GY; scene.add(sclera);
  var limbus = new Mesh(new TorusGeometry(LIMB, 0.09, 8, 96), cmat(new MeshStandardMaterial({ color: 0x8fa3b8, roughness: 0.6 })));
  limbus.rotation.x = Math.PI / 2; limbus.position.y = LIMB_Y; scene.add(limbus);
  var corneaMat = cmat(new MeshStandardMaterial({ color: 0xdcefff, transparent: true, opacity: 0.05, roughness: 0.05, metalness: 0, depthWrite: false }));
  var cornea = new Mesh(new SphereGeometry(CR, 72, 24, 0, Math.PI * 2, 0, Math.asin(LIMB / CR)), corneaMat);
  cornea.position.y = CY; cornea.renderOrder = 9; scene.add(cornea);
  var cil = new Mesh(new TorusGeometry(6.35, 0.55, 12, 96), cmat(new MeshStandardMaterial({ color: 0x4a2a1c, roughness: 0.8 })));
  cil.rotation.x = Math.PI / 2; cil.position.y = -1.75; scene.add(cil);
  /* flat cross-section faces shown in the cutaway (plane z = 0) */
  function secMesh(pts, color, z, opacity) {
    var sh = new Shape(pts.map(function (q) { return new Vector2(q[0], q[1]); }));
    var m = new Mesh(new ShapeGeometry(sh), new MeshBasicMaterial({ color: color, transparent: opacity != null && opacity < 1, opacity: opacity == null ? 1 : opacity, side: DoubleSide, depthWrite: opacity == null || opacity >= 1 }));
    m.position.z = z || 0; m.renderOrder = 10; return m;
  }
  function arc(R0, cx0, cy0, a0, a1, n) { var o = []; for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; o.push([cx0 + R0 * Math.sin(a), cy0 + R0 * Math.cos(a)]); } return o; }
  var secFixed = new Group(); secFixed.visible = false; scene.add(secFixed);
  (function () {
    var aL = Math.asin(LIMB / CR), inner = CR - 0.55;
    var co = arc(CR, 0, CY, -aL, aL, 60).concat(arc(inner, 0, CY, Math.asin(5.45 / inner), -Math.asin(5.45 / inner), 60));
    secFixed.add(secMesh(co, 0x9cc9e8, 0.002, 0.75));
    [1, -1].forEach(function (sg) {
      var a0 = Math.asin(LIMB / GLOBE), a1 = 1.9, sc = arc(GLOBE, 0, GY, sg * a0, sg * a1, 40).concat(arc(GLOBE - 0.7, 0, GY, sg * a1, sg * Math.asin(5.5 / (GLOBE - 0.7)), 40));
      secFixed.add(secMesh(sc, 0xd9d0c2, 0.001));
      var cb = []; for (var i = 0; i <= 24; i++) { var t = 2 * Math.PI * i / 24; cb.push([sg * 6.35 + 0.55 * Math.cos(t), -1.75 + 0.55 * Math.sin(t)]); }
      secFixed.add(secMesh(cb, 0x5a3322, 0.003));
    });
  })();
  var glowCv = document.createElement('canvas'); glowCv.width = glowCv.height = 256;
  (function () { var x = glowCv.getContext('2d'), gr = x.createRadialGradient(128, 128, 8, 128, 128, 128); gr.addColorStop(0, '#ffb070'); gr.addColorStop(0.45, '#e0602a'); gr.addColorStop(0.85, '#8a2a10'); gr.addColorStop(1, '#2a0c05'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); })();
  var glowTex = new CanvasTexture(glowCv); glowTex.colorSpace = SRGBColorSpace;
  var glow = new Mesh(new SphereGeometry(9, 48, 16, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), cmat(new MeshBasicMaterial({ map: glowTex, side: DoubleSide })));
  glow.material.userData.side = DoubleSide;
  glow.position.y = -2.5; scene.add(glow);
  // map the glow texture radially: reuse planar UVs scaled to the glow radius
  (function () { var p = glow.geometry.attributes.position, uv = glow.geometry.attributes.uv; for (var i = 0; i < p.count; i++) { uv.setXY(i, 0.5 + p.getX(i) / 18, 0.5 + p.getZ(i) / 18); } uv.needsUpdate = true; })();

  /* the lens-iris diaphragm moves as one group (it shifts forward when the chamber shallows) */
  var dia = new Group(); scene.add(dia);
  var irisCv = document.createElement('canvas'); irisCv.width = irisCv.height = 1024;
  (function () {
    var x = irisCv.getContext('2d'), c = 512, s = 512 / MSPAN;
    var gr = x.createRadialGradient(c, c, 2 * s, c, c, 6.2 * s); gr.addColorStop(0, '#3e2414'); gr.addColorStop(0.4, '#6b4428'); gr.addColorStop(1, '#8a6240');
    x.fillStyle = gr; x.fillRect(0, 0, 1024, 1024);
    for (var a = 0; a < 6.283; a += 0.035) { var j = Math.sin(a * 37) * 0.04; x.strokeStyle = 'rgba(' + (a * 97 % 1 > .5 ? '30,15,5,.35' : '190,150,110,.18') + ')'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(c + Math.cos(a + j) * 2 * s, c + Math.sin(a + j) * 2 * s); x.lineTo(c + Math.cos(a) * 6.2 * s, c + Math.sin(a) * 6.2 * s); x.stroke(); }
    x.strokeStyle = 'rgba(30,15,5,.5)'; x.lineWidth = 6; x.beginPath(); x.arc(c, c, 4.6 * s, 0, 6.283); x.stroke(); // collarette
  })();
  var irisTex = new CanvasTexture(irisCv); irisTex.colorSpace = SRGBColorSpace;
  var irisMat = cmat(new MeshStandardMaterial({ map: irisTex, roughness: 0.85, side: DoubleSide })); irisMat.userData.side = DoubleSide;
  var lensMat = cmat(new MeshStandardMaterial({ color: 0xe6b25a, transparent: true, opacity: 0.32, roughness: 0.25, depthWrite: false }));
  var nucMat = cmat(new MeshStandardMaterial({ color: 0xb8741e, transparent: true, opacity: 0.45, roughness: 0.4, depthWrite: false }));
  var maskCv = document.createElement('canvas'); maskCv.width = maskCv.height = MASK; var mx = maskCv.getContext('2d');
  var maskTex = new CanvasTexture(maskCv); maskTex.colorSpace = SRGBColorSpace; maskTex.anisotropy = 4;
  var capMat = cmat(new MeshStandardMaterial({ map: maskTex, transparent: true, roughness: 0.6, metalness: 0, depthWrite: false }));
  var flapMat = cmat(new MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, roughness: 0.3, side: DoubleSide, depthWrite: false })); flapMat.userData.side = DoubleSide;
  var ovdMat = cmat(new MeshStandardMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.12, roughness: 0.1, depthWrite: false, side: DoubleSide })); ovdMat.userData.side = DoubleSide;
  var zonMat = cmat(new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.45 }));
  var phi = 0, secDia = null, lensMesh, nucMesh, capMesh, irisMesh, hitMesh, guide, ovdMesh, zon, flapMesh = null, discMesh = null, frontDot, frontRing, cross, ringMesh;

  var st, R = 10;
  function yA(r) { var rr = Math.min(Math.abs(r), R * 0.999); return -(R - Math.sqrt(R * R - rr * rr)); } // anterior capsule height
  function polyline(arr) { var top = [], bot = []; for (var i = 0; i < arr.length; i += 3) { top.push([arr[i], arr[i + 1] + 0.08]); bot.unshift([arr[i], arr[i + 1] - 0.02]); } var m = secMesh(top.concat(bot), st.trypan ? 0x3a64e0 : 0xffffff, 0.012); m.renderOrder = 11; return m; }
  function disposeMesh(m) { if (m) { dia.remove(m); m.geometry.dispose(); } }

  function buildDiaphragm() {
    [lensMesh, nucMesh, capMesh, irisMesh, hitMesh, guide, ovdMesh, zon, cross].forEach(disposeMesh);
    var c = st.c, i;
    // lens: anterior surface on the capsule dome, posterior surface radius 6 mm
    var lp = []; var n = 48, eqY = yA(EQ), pSag = RP - Math.sqrt(RP * RP - EQ * EQ);
    for (i = 0; i <= n; i++) { var r = EQ * i / n; lp.push(new Vector2(r, yA(r))); }
    for (i = n; i >= 0; i--) { var r2 = EQ * i / n; lp.push(new Vector2(r2, eqY - 0.25 - (pSag - (RP - Math.sqrt(RP * RP - r2 * r2))))); }
    lp.reverse(); // lathe wants the profile running from bottom pole to top pole so normals face outward
    lensMesh = new Mesh(new LatheGeometry(lp, 72), lensMat); lensMesh.renderOrder = 2; dia.add(lensMesh);
    var np = []; for (i = 0; i <= 32; i++) { var t = -Math.PI / 2 + Math.PI * i / 32; np.push(new Vector2(Math.max(0.0001, Math.cos(t) * 3.4), -1.9 + Math.sin(t) * 1.45)); }
    nucMesh = new Mesh(new LatheGeometry(np, 48), nucMat); nucMesh.renderOrder = 1; dia.add(nucMesh);
    // anterior capsule: thin shell just above the lens surface, carrying the stain / tear mask
    var cp = []; for (i = 40; i >= 0; i--) { var rc = EQ * i / 40; cp.push(new Vector2(Math.max(rc, 0.0001), yA(rc) + 0.012)); }
    capMesh = new Mesh(planarUV(new LatheGeometry(cp, 96)), capMat); capMesh.renderOrder = 3; dia.add(capMesh);
    // invisible surface for picking (continues the dome past the equator)
    var hp = []; for (i = 40; i >= 0; i--) { var rh = 7.5 * i / 40; hp.push(new Vector2(Math.max(rh, 0.0001), yA(rh))); }
    hitMesh = new Mesh(new LatheGeometry(hp, 64), new MeshBasicMaterial({ visible: false, side: DoubleSide })); dia.add(hitMesh);
    // iris: lies on the lens at the pupil margin, root on the ciliary body
    var pr = st.pr, ip = [], N = 24;
    var rootY = -1.25 - st.shift * 0.3, back = [], front = [];
    for (i = 0; i <= N; i++) { var ri = pr + (6.1 - pr) * i / N; var yl = (yA(pr) + 0.03) + (rootY - (yA(pr) + 0.03)) * i / N; var yb = ri < EQ ? Math.max(yl, yA(ri) + 0.03) : yl; var th = 0.12 + 0.3 * Math.sin(Math.PI * Math.min(1, i / N * 1.25)); back.push(new Vector2(ri, yb)); front.push(new Vector2(ri, yb + th)); }
    for (i = N; i >= 0; i--) ip.push(back[i]); for (i = 0; i <= N; i++) ip.push(front[i]); ip.push(back[0]);
    irisMesh = new Mesh(planarUV(new LatheGeometry(ip.reverse(), 96)), irisMat); irisMesh.renderOrder = 0; dia.add(irisMesh);
    // 5.5 mm guide ring and centre cross
    var gp = []; for (i = 0; i <= 96; i++) { var a = 2 * Math.PI * i / 96; gp.push(2.75 * Math.cos(a), yA(2.75) + 0.05, 2.75 * Math.sin(a)); }
    var gg = new BufferGeometry(); gg.setAttribute('position', new Float32BufferAttribute(gp, 3));
    guide = new Line(gg, new LineDashedMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, dashSize: 0.22, gapSize: 0.18, depthTest: true })); guide.computeLineDistances(); guide.visible = st.guide; guide.renderOrder = 6; dia.add(guide);
    var cg = new BufferGeometry(); cg.setAttribute('position', new Float32BufferAttribute([-0.18, 0.04, 0, 0.18, 0.04, 0, 0, 0.04, -0.18, 0, 0.04, 0.18], 3));
    cross = new LineSegments(cg, new LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })); cross.renderOrder = 6; dia.add(cross);
    // zonules: fibres from the capsule near the equator to the ciliary body
    var zp = [], zc = []; for (i = 0; i < 120; i++) { var az = 2 * Math.PI * i / 120 + (i % 2) * 0.02, ant = i % 3 !== 2;
      var r0 = ant ? 4.3 + 0.75 * ((i * 7) % 5) / 4 : EQ - 0.1, y0 = ant ? yA(r0) : yA(EQ) - 0.6 - ((i * 3) % 4) * 0.25;
      zp.push(r0 * Math.cos(az), y0, r0 * Math.sin(az), 6.0 * Math.cos(az), -1.75 - st.shift + (ant ? 0.25 : -0.25), 6.0 * Math.sin(az));
      zc.push(0.85, 0.85, 0.8, 0.85, 0.85, 0.8); }
    var zg = new BufferGeometry(); zg.setAttribute('position', new Float32BufferAttribute(zp, 3)); zg.setAttribute('color', new Float32BufferAttribute(zc, 3));
    zon = new LineSegments(zg, zonMat); zon.renderOrder = 5; dia.add(zon);
    // OVD in the anterior chamber (between the diaphragm and the endothelium)
    var op = [], k;
    var inr = CR - 0.55; for (k = 0; k <= 24; k++) { var ro = 5.45 * k / 24; op.push(new Vector2(ro, CY + Math.sqrt(inr * inr - ro * ro) - st.shift)); }
    for (k = 24; k >= 0; k--) { var rq = 5.45 * k / 24, yq = rq <= pr ? yA(rq) + 0.03 : front[Math.min(N, Math.round((rq - pr) / (6.1 - pr) * N))].y + 0.02; op.push(new Vector2(Math.max(rq, 0.0001), yq)); }
    ovdMesh = new Mesh(new LatheGeometry(op, 72), ovdMat); ovdMesh.renderOrder = 8; dia.add(ovdMesh);
    dia.position.y = st.shift;
    if (secDia) { dia.remove(secDia); secDia.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); }
    secDia = new Group(); secDia.visible = cut; secDia.rotation.y = phi; dia.add(secDia);
    var white0 = c.refl === 'white', ls = [];
    for (i = -n; i <= n; i++) { var rx = EQ * i / n; ls.push([rx, yA(Math.abs(rx))]); }
    for (i = n; i >= -n; i--) { var rx2 = EQ * i / n, ar = Math.abs(rx2); ls.push([rx2, eqY - 0.25 - (pSag - (RP - Math.sqrt(RP * RP - ar * ar)))]); }
    secDia.add(secMesh(ls, white0 ? 0xf1ece2 : 0xe7c27a, 0.004));
    var ns = []; for (i = 0; i <= 40; i++) { var tn = 2 * Math.PI * i / 40; ns.push([3.4 * Math.cos(tn), -1.9 + 1.45 * Math.sin(tn)]); }
    secDia.add(secMesh(ns, white0 ? 0xe4dccb : 0xc58a3a, 0.006));
    [1, -1].forEach(function (sg) { var is = []; back.forEach(function (q) { is.push([sg * q.x, q.y]); }); for (var j = front.length - 1; j >= 0; j--) is.push([sg * front[j].x, front[j].y]); secDia.add(secMesh(is, 0x6b4428, 0.008)); });
    var os = []; op.forEach(function (q) { os.push([q.x, q.y]); }); var os2 = os.map(function (q) { return [-q[0], q[1]]; }).reverse();
    secDia.add(secMesh(os2.concat(os), 0x9fd8ff, 0.003, 0.28 * (0.3 + 0.7 * st.ovd / 100)));
    // capsule outline in section: bright line, with the opening once the disc is out
    var gapR = 0, gapL = 0;
    secDia.userData.phi = phi; if (st.phase === 'done') st.path.forEach(function (q) { var a = Math.atan2(q.y, q.x) + phi, rq = len(q); a = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(a) < 0.1) gapR = Math.max(gapR, rq); if (Math.abs(Math.abs(a) - Math.PI) < 0.1) gapL = Math.max(gapL, rq); });
    var cl = []; for (i = -n; i <= n; i++) { var rc2 = EQ * i / n; if (st.phase === 'done' && (rc2 > -gapL && rc2 < gapR)) { if (cl.length) { secDia.add(polyline(cl)); cl = []; } continue; } cl.push(rc2, yA(Math.abs(rc2)) + 0.02, 0.01); }
    if (cl.length) secDia.add(polyline(cl));
    // colours by case
    var white = c.refl === 'white';
    lensMat.color.set(white ? 0xf2eee6 : 0xe6b25a); lensMat.opacity = white ? 0.97 : 0.18; lensMat.depthWrite = white;
    nucMat.color.set(white ? 0xe9e3d6 : 0xb8741e); nucMat.opacity = white ? 1 : 0.3;
    glow.visible = !white && !cut;
    paintZonules(null);
  }
  function paintZonules(angle) {
    var col = zon.geometry.attributes.color, pos = zon.geometry.attributes.position;
    for (var i = 0; i < col.count; i += 2) { var a = Math.atan2(pos.getZ(i), pos.getX(i)), d = angle == null ? 9 : Math.abs(Math.atan2(Math.sin(a - angle), Math.cos(a - angle)));
      var hot = d < 0.45; for (var j = 0; j < 2; j++) col.setXYZ(i + j, hot ? 1 : 0.85, hot ? 0.25 : 0.85, hot ? 0.2 : 0.8); }
    col.needsUpdate = true;
  }

  /* tear front marker and grasp zone */
  frontDot = new Mesh(new SphereGeometry(0.1, 16, 8), new MeshBasicMaterial({ color: 0xffffff })); frontDot.renderOrder = 7; dia.add(frontDot);
  (function () { var p = []; for (var i = 0; i < 48; i++) { var a = 2 * Math.PI * i / 48; p.push(Math.cos(a), 0, Math.sin(a)); } var g2 = new BufferGeometry(); g2.setAttribute('position', new Float32BufferAttribute(p, 3));
    frontRing = new LineLoop(g2, new LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 })); frontRing.renderOrder = 7; dia.add(frontRing); })();
  // pupil-expansion ring (4 scrolls joined by a square frame)
  ringMesh = new Group(); dia.add(ringMesh);

  /* instruments: shaft through the temporal main incision */
  var metal = new MeshStandardMaterial({ color: 0xd2dbe6, roughness: 0.25, metalness: 0.85 });
  var tool = new Group(); scene.add(tool); tool.visible = false;
  var shaft = new Mesh(new CylinderGeometry(0.13, 0.13, 1, 12), metal); tool.add(shaft);
  var jawA = new Mesh(new CylinderGeometry(0.05, 0.07, 1, 8), metal), jawB = jawA.clone(); tool.add(jawA); tool.add(jawB);
  var ENTRY = new Vector3(5.45, LIMB_Y + 0.05, 0.6);
  function placeCyl(m, a, b) { var d = new Vector3().subVectors(b, a), L = d.length(); m.scale.set(1, L, 1); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()); }
  function setTool(local, kind, lifted) {
    if (!local) { tool.visible = false; return; }
    var tip = new Vector3(local.x, yA(Math.hypot(local.x, local.y)) + (lifted ? 0.35 : 0.06), local.y); tip.y += dia.position.y;
    var dir = new Vector3().subVectors(ENTRY, tip).normalize();
    var outer = ENTRY.clone().addScaledVector(dir, 9), elbow = tip.clone().addScaledVector(dir, 0.9);
    elbow.y += kind === 'cyst' ? 0.35 : 0.1;
    placeCyl(shaft, elbow, outer);
    var side = new Vector3().crossVectors(dir, new Vector3(0, 1, 0)).normalize().multiplyScalar(kind === 'cyst' ? 0 : (st.grab ? 0.03 : 0.12));
    placeCyl(jawA, tip.clone().add(side), elbow); placeCyl(jawB, tip.clone().sub(side), elbow); jawB.visible = kind !== 'cyst';
    tool.visible = true;
  }

  /* ---------- labels (side and tilted views) ---------- */
  var LABS = [['Cornea', 0, CY + CR + 0.35, -1.5], ['Anterior chamber (OVD)', -2.2, 2.0, 0], ['Iris', -5.0, -0.55, 0], ['Anterior capsule', 2.6, 0.2, 0], ['Lens', 0, -2.8, 0], ['Zonules', 5.9, -1.0, 0], ['Ciliary body', -6.6, -2.4, 0]];
  var labEls = LABS.map(function (l) { var d = el('div', { 'class': 'r3-lab' }, l[0]); d.style.display = 'none'; stage.appendChild(d); return d; });
  var showLabels = false;
  function placeLabels() {
    var w = stage.clientWidth, h = stage.clientHeight;
    LABS.forEach(function (l, i) { var d = labEls[i]; if (!showLabels) { d.style.display = 'none'; return; }
      var cp = Math.cos(phi), sp = Math.sin(phi), v = new Vector3(l[1] * cp + l[3] * sp, l[2] + (i >= 1 && i <= 5 ? st.shift : 0), -l[1] * sp + l[3] * cp).project(camera);
      if (v.z > 1 || v.x < -1 || v.x > 1 || v.y < -1 || v.y > 1) { d.style.display = 'none'; return; }
      d.style.display = ''; d.style.left = ((v.x + 1) / 2 * w) + 'px'; d.style.top = ((1 - v.y) / 2 * h) + 'px'; });
  }

  /* ---------- capsule mask, flap and disc ---------- */
  function toC(p) { return [(p.x + MSPAN) / (2 * MSPAN) * MASK, (p.y + MSPAN) / (2 * MSPAN) * MASK]; }
  var PXMM = MASK / (2 * MSPAN);
  function flapW(p) { return Math.min(0.85, 0.32 * len(p)); }
  function paintMask() {
    var c = st.c, x = mx, white = c.refl === 'white';
    x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, MASK, MASK);
    var cc = MASK / 2;
    x.fillStyle = st.trypan ? 'rgba(45,80,190,0.72)' : (white ? 'rgba(250,248,242,0.10)' : 'rgba(255,240,225,0.05)');
    x.beginPath(); x.arc(cc, cc, EQ * PXMM, 0, 2 * Math.PI); x.fill();
    var vis = (white && !st.trypan) ? 0.2 : 0.95, pts = st.path;
    x.globalCompositeOperation = 'destination-out';
    if (st.phase === 'done' && pts.length > 2) { x.beginPath(); pts.forEach(function (p, i) { var q = toC(p); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); x.closePath(); x.fill(); }
    else if (pts.length > 1) { // bare band left where the flap has been folded over
      x.fillStyle = '#000';
      for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1], wa = flapW(a) / len(a), wb = flapW(b) / len(b);
        var q1 = toC(a), q2 = toC(b), q3 = toC({ x: b.x * (1 - wb), y: b.y * (1 - wb) }), q4 = toC({ x: a.x * (1 - wa), y: a.y * (1 - wa) });
        x.beginPath(); x.moveTo(q1[0], q1[1]); x.lineTo(q2[0], q2[1]); x.lineTo(q3[0], q3[1]); x.lineTo(q4[0], q4[1]); x.closePath(); x.fill(); x.stroke(); }
    }
    x.globalCompositeOperation = 'source-over';
    function line(p, w) { if (p.length < 2) return; x.strokeStyle = 'rgba(255,255,255,' + vis + ')'; x.lineWidth = w; x.lineJoin = 'round'; x.beginPath(); p.forEach(function (q, i) { var t = toC(q); i ? x.lineTo(t[0], t[1]) : x.moveTo(t[0], t[1]); }); x.stroke(); }
    if (st.P0 && st.C && st.phase !== 'done') line([st.P0, st.C], 3);
    line(st.phase === 'done' ? pts.concat([pts[0]]) : pts, 3.2);
    maskTex.needsUpdate = true;
    flapMat.color.set(st.trypan ? 0x4a6ad0 : 0xffffff); flapMat.opacity = st.trypan ? 0.8 : (white ? 0.35 : 0.45);
  }
  function buildFlap() {
    if (flapMesh) { dia.remove(flapMesh); flapMesh.geometry.dispose(); flapMesh = null; }
    var pts = st.path; if (st.phase !== 'tear' && st.phase !== 'fail' || pts.length < 3) return;
    var S = [], step = Math.max(1, Math.floor(pts.length / 160)); for (var i = 0; i < pts.length; i += step) S.push(pts[i]); if (S[S.length - 1] !== pts[pts.length - 1]) S.push(pts[pts.length - 1]);
    var K = 5, TH = 2.75, pos = [], idx = [];
    S.forEach(function (p, i) { var r = len(p), u = { x: p.x / r, y: p.y / r }, w = flapW(p), hinge = r - w;
      // the newest part of the flap, held by the forceps, is lifted less flat
      var fromEnd = (S.length - 1 - i) / Math.max(1, S.length - 1), th = TH - (st.grab ? 0.9 : 0.5) * Math.max(0, 1 - fromEnd * 6);
      for (var k = 0; k <= K; k++) { var h = w * (1 - k / K), rad = hinge + h * Math.cos(th), y = yA(rad) + 0.02 + h * Math.sin(th) + 0.004 * k;
        pos.push(u.x * rad, y, u.y * rad); } });
    for (var j = 0; j < S.length - 1; j++) for (var k2 = 0; k2 < K; k2++) { var a = j * (K + 1) + k2, b = a + 1, c = a + K + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    var g2 = new BufferGeometry(); g2.setAttribute('position', new Float32BufferAttribute(pos, 3)); g2.setIndex(idx); g2.computeVertexNormals();
    flapMesh = new Mesh(g2, flapMat); flapMesh.renderOrder = 4; dia.add(flapMesh);
  }
  function buildDisc() { // the free disc lifted out after closure
    var pts = st.path, S = [], step = Math.max(1, Math.floor(pts.length / 200)); for (var i = 0; i < pts.length; i += step) S.push(new Vector2(pts[i].x, pts[i].y));
    var tri = ShapeUtils.triangulateShape(S, []), pos = [], idx = [];
    S.forEach(function (p) { pos.push(p.x, yA(len(p)) + 0.03, p.y); }); tri.forEach(function (t) { idx.push(t[0], t[1], t[2]); });
    var g2 = new BufferGeometry(); g2.setAttribute('position', new Float32BufferAttribute(pos, 3)); g2.setIndex(idx); g2.computeVertexNormals();
    discMesh = new Mesh(g2, flapMat.clone()); discMesh.material.side = DoubleSide; discMesh.renderOrder = 4; dia.add(discMesh); anim.disc = performance.now();
  }
  function buildRing() {
    while (ringMesh.children.length) { var o = ringMesh.children.pop(); o.geometry.dispose(); }
    if (!st.ring) return; var m = new MeshStandardMaterial({ color: 0x3d8de0, roughness: 0.4 }), s = st.pr * 0.98, y = yA(s) + 0.12;
    for (var i = 0; i < 4; i++) { var a = Math.PI / 4 + i * Math.PI / 2; var t = new Mesh(new TorusGeometry(0.28, 0.05, 6, 16), m); t.position.set(Math.cos(a) * s, y, Math.sin(a) * s); t.rotation.x = Math.PI / 2; ringMesh.add(t);
      var a2 = a + Math.PI / 2, p1 = new Vector3(Math.cos(a) * s, y, Math.sin(a) * s), p2 = new Vector3(Math.cos(a2) * s, y, Math.sin(a2) * s); var b = new Mesh(new CylinderGeometry(0.04, 0.04, 1, 6), m); placeCyl(b, p1, p2); ringMesh.add(b); }
  }
  function updateFront() {
    var on = st.T && (st.phase === 'tear' || st.phase === 'fail'); frontDot.visible = !!on; frontRing.visible = !!on && st.phase === 'tear'; if (!on) return;
    frontDot.material.color.set(st.phase === 'fail' ? 0xff3b30 : 0xffffff); frontDot.scale.setScalar(st.phase === 'fail' ? 1.8 : 1);
    var y = yA(len(st.T)) + 0.05; frontDot.position.set(st.T.x, y, st.T.y); frontRing.position.set(st.T.x, y, st.T.y); frontRing.scale.setScalar(1);
  }

  /* ---------- state ---------- */
  function shiftFor() { return st.c.acd + 0.55 * clamp((70 - st.ovd) / 70, 0, 1); }        // lens-iris diaphragm moves forward as OVD falls
  function domeFor() { var b = st.c.white && !st.dec ? st.c.R : 10; return b - 2.2 * clamp((55 - st.ovd) / 55, 0, 1); } // and the capsule bulges
  function syncGeometry(force) {
    var nR = domeFor(), nS = shiftFor();
    if (force || Math.abs(nR - R) > 0.06 || Math.abs(nS - st.shift) > 0.04 || st._pr !== st.pr) { R = nR; st.shift = nS; st._pr = st.pr; buildDiaphragm(); buildRing(); paintMask(); buildFlap(); updateFront(); if (st.phase === 'fail') paintZonules(st.failA); }
  }
  function reset(k) {
    var c = CASES[k];
    if (discMesh) { dia.remove(discMesh); discMesh.geometry.dispose(); discMesh = null; }
    st = { k: k, c: c, pr: c.pr, k0: c.k0, phase: 'start', ovd: 100, trypan: false, dec: false, ring: false, path: [], P0: null, C: null, T: null, grab: false, arc: 0, sweep: 0, regr: 0, refills: 0, warn: '', res: null, guide: true, head: null, shift: 0 };
    [].forEach.call(list.children, function (b, i) { b.setAttribute('aria-current', i === k ? 'true' : 'false'); });
    tool.visible = false; syncGeometry(true); panel(); render();
  }
  CASES.forEach(function (c, i) { var b = el('button', { 'class': 'ss-item', type: 'button' }, '<b>' + (i + 1) + '.</b> ' + c.t); b.onclick = function () { reset(i); }; list.appendChild(b); });

  function instr() {
    var p = st.phase;
    if (p === 'start') return 'Step 1. <b>Puncture</b> the capsule near the centre with the cystitome: press and hold inside the pupil, then drag outward to make the first cut. Release when the cut reaches the size you want (2.5 to 2.75 mm from centre for a 5 to 5.5 mm rhexis).';
    if (p === 'tear') return st.grab ? 'Tearing. Move in the direction you want the tear to go. Release and regrasp near the tear front to keep control.' : 'Step 2. <b>Grasp the flap</b>: press within 1 mm of the tear front (the white dot inside its ring), then pull slowly round, aiming a little inside the circle you want. The torn flap folds over onto the capsule, as it does in theatre.';
    if (p === 'done') return 'Rhexis complete. The free disc of capsule has been lifted out. Turn the eye to see the opening on the curved lens surface.';
    if (p === 'fail') return 'The tear ran out to the periphery. Turn to <b>Side cutaway</b> to see where it went: over the curve of the lens towards the equator, where the zonules (shown in red) insert.';
    return '';
  }
  function panel() {
    var c = st.c; pan.innerHTML = '';
    pan.appendChild(el('div', { 'class': 'ss-case' }, '<b>' + c.t + '.</b> ' + c.h));
    pan.appendChild(el('p', { style: 'font-size:14.5px;margin:4px 0 8px' }, instr()));
    var r1 = el('div', { 'class': 'ss-row' }); r1.appendChild(el('label', null, 'OVD in chamber'));
    r1.appendChild(el('div', { 'class': 'ss-bar' }, '<span style="width:' + Math.round(st.ovd) + '%;background:' + (st.ovd < 45 ? '#C62828' : st.ovd < 70 ? '#F9A825' : '#2E7D32') + '"></span>'));
    var rf = el('button', { 'class': 'ss-b', type: 'button' }, 'Top up OVD'); rf.onclick = function () { st.ovd = 100; st.refills++; syncGeometry(); panel(); render(); }; r1.appendChild(rf); pan.appendChild(r1);
    pan.appendChild(el('p', { 'class': 'ss-meta r3-acd', style: 'margin:0 0 4px' }, acdText()));
    var r2 = el('div', { 'class': 'ss-row' });
    var ty = el('button', { 'class': 'ss-b', type: 'button', 'aria-pressed': st.trypan ? 'true' : 'false' }, 'Trypan blue'); ty.onclick = function () { if (st.phase !== 'start') { note('Stain the capsule before you start the rhexis.'); return; } st.trypan = !st.trypan; syncGeometry(true); panel(); render(); }; r2.appendChild(ty);
    if (c.white) { var dc = el('button', { 'class': 'ss-b', type: 'button', 'aria-pressed': st.dec ? 'true' : 'false' }, 'Decompress the lens'); dc.onclick = function () { if (st.dec) return; if (st.phase !== 'start') note('Decompress before you start: once the tear runs, pressure from the swollen lens drives it outward.'); st.dec = true; st.k0 = Math.max(0.06, st.k0 - 0.14); syncGeometry(true); panel(); render(); }; r2.appendChild(dc); }
    if (c.small) { var rg = el('button', { 'class': 'ss-b', type: 'button', 'aria-pressed': st.ring ? 'true' : 'false' }, 'Insert pupil ring'); rg.onclick = function () { if (st.phase !== 'start') { note('Expand the pupil before the rhexis.'); return; } st.ring = !st.ring; st.pr = st.ring ? 3.45 : c.pr; syncGeometry(true); panel(); render(); }; r2.appendChild(rg); }
    var gd = el('button', { 'class': 'ss-b', type: 'button', 'aria-pressed': st.guide ? 'true' : 'false' }, '5.5 mm guide'); gd.onclick = function () { st.guide = !st.guide; guide.visible = st.guide; panel(); render(); }; r2.appendChild(gd);
    var rs = el('button', { 'class': 'ss-b warn', type: 'button' }, 'Start again'); rs.onclick = function () { reset(st.k); }; r2.appendChild(rs); pan.appendChild(r2);
    if (st.warn) pan.appendChild(el('div', { 'class': 'ss-fb warn' }, st.warn));
    if (st.phase === 'fail') pan.appendChild(el('div', { 'class': 'ss-fb no' }, '<b>Runout.</b> The tear reached the zonules (more than 5 mm from centre, over the curve of the lens). In theatre: stop, refill the chamber with OVD to flatten the lens, unfold the flap and pull it back towards the centre in the opposite direction (the Little technique). If it still runs, complete the rhexis from the other side and avoid hydrodissection pressure on that sector.'));
    if (st.res) pan.appendChild(st.res);
    pan.appendChild(el('p', { 'class': 'ss-meta', style: 'margin-top:8px' }, '<b>Tip:</b> ' + c.tip));
  }
  function acdText() { var d = ENDO - st.shift; return 'Chamber depth at the centre: <b>' + d.toFixed(1) + ' mm</b>' + (R < 9.5 ? '. The anterior capsule is bulging forward (steeper dome).' : '') + (d < 2.4 ? ' Shallow.' : ''); }
  var noteT; function note(t) { st.warn = t; panel(); clearTimeout(noteT); noteT = setTimeout(function () { if (st.warn === t) { st.warn = ''; panel(); } }, 4000); }

  /* ---------- tear model (same rules as the 2D trainer) ---------- */
  var KB = 2.4, G = 0.25, OF = 1.2;
  function advance(hand, budget) {
    var used = 0; while (used < budget - 1e-6) {
      var r = len(st.T) || 1e-6; var rh = { x: st.T.x / r, y: st.T.y / r }; var d = len({ x: hand.x - st.T.x, y: hand.y - st.T.y }); if (d < 0.3) break;
      var th = st.k0 * KB + 0.55 * clamp((d - 1.6) / 2, 0, 1) + 0.3 * clamp((st.arc - 3.5) / 3, 0, 1) + Math.max(0, (55 - st.ovd) / 120);
      var off = th * OF + 2.2 * clamp((r - 3.7) / 1, 0, 1); var hr = len(hand) || 1e-6;
      var tgt = { x: hand.x + hand.x / hr * off, y: hand.y + hand.y / hr * off }; var v = { x: tgt.x - st.T.x, y: tgt.y - st.T.y }; var vd = len(v) || 1e-6; var vh = { x: v.x / vd, y: v.y / vd };
      var h = st.head || vh; var ha = Math.atan2(h.y, h.x); var ra = Math.atan2(rh.y, rh.x);
      var rel = ha - ra; while (rel > Math.PI) rel -= 2 * Math.PI; while (rel < -Math.PI) rel += 2 * Math.PI; var sgn = rel >= 0 ? 1 : -1;
      ha += sgn * 0.05 / Math.max(r, 1);
      var err = Math.atan2(vh.y, vh.x) - ha; while (err > Math.PI) err -= 2 * Math.PI; while (err < -Math.PI) err += 2 * Math.PI;
      if (!(st.fresh > 0) && (Math.abs(err) > 1.9 || Math.abs(err) > 1.35 && d < 0.8)) break;
      err = err * clamp(d / 1.1, 0.35, 1);
      var gg = st.fresh > 0 ? 0.6 : G; st.fresh = (st.fresh || 0) - 0.05; ha += clamp(err * gg, -0.35, 0.35);
      var dir = { x: Math.cos(ha), y: Math.sin(ha) };
      st.head = dir; var step = Math.min(0.05, budget - used); used += step; var nT = { x: st.T.x + dir.x * step, y: st.T.y + dir.y * step };
      var dA = angleOf(nT) - angleOf(st.T); while (dA > Math.PI) dA -= 2 * Math.PI; while (dA < -Math.PI) dA += 2 * Math.PI; st.sweep += dA;
      st.T = nT; st.path.push(nT); st.arc += step; st.ovd = Math.max(0, st.ovd - st.c.leak * step * 1.2);
      var rr = len(nT);
      if (rr > 5.0) { st.phase = 'fail'; st.grab = false; st.warn = ''; st.failA = angleOf(nT); paintZonules(st.failA); panel(); return; }
      if (rr > 4.2) st.warn = '<b>The tear is heading to the periphery</b>, where the zonules insert. Stop, top up the OVD, regrasp close to the tear front and pull back towards the centre.';
      else if (rr > st.pr + 0.05 && !st.ring) st.warn = 'The tear front is behind the iris: you cannot see it. Bring it back inside the pupil.';
      else if (rr > 3.3) st.warn = 'The tear is drifting outward. Regrasp near the tear front and pull a little towards the centre.';
      else if (st.warn) st.warn = '';
      if (Math.abs(st.sweep) > 2 * Math.PI - 0.5) { var s0 = st.path[0]; var dd = len({ x: nT.x - s0.x, y: nT.y - s0.y });
        if (dd < 0.35 || Math.abs(st.sweep) > 2 * Math.PI + 0.35) { finish(rr >= len(s0) - 0.08 && dd < 0.35); return; } }
    }
  }
  function finish(outsideIn) {
    st.phase = 'done'; st.grab = false; st.warn = ''; tool.visible = false;
    var pts = st.path, n = pts.length, cxm = 0, cym = 0; pts.forEach(function (p) { cxm += p.x; cym += p.y; }); cxm /= n; cym /= n;
    var rs = pts.map(function (p) { return len({ x: p.x - cxm, y: p.y - cym }); }); var mean = rs.reduce(function (a, b) { return a + b; }, 0) / n;
    var rmax = Math.max.apply(null, rs), rmin = Math.min.apply(null, rs); var diam = 2 * mean, irr = rmax - rmin, off = len({ x: cxm, y: cym });
    var overlap = Math.max.apply(null, pts.map(len)) <= 2.8;
    function gr(v, a, b, c2) { return v <= a ? '<span class="ss-good">' + c2[0] + '</span>' : v <= b ? '<span class="ss-mid">' + c2[1] + '</span>' : '<span class="ss-bad">' + c2[2] + '</span>'; }
    var sz = diam >= 4.9 && diam <= 5.6 ? '<span class="ss-good">Ideal</span>' : diam >= 4.5 && diam <= 6.0 ? '<span class="ss-mid">Acceptable</span>' : diam < 4.5 ? '<span class="ss-bad">Too small</span>' : '<span class="ss-bad">Too large</span>';
    var t = el('div'); t.innerHTML = '<div class="ss-h" style="margin-top:8px">Your capsulorhexis</div><table class="ss-t">'
      + '<tr><td>Diameter</td><td>' + diam.toFixed(1) + ' mm</td><td>' + sz + '</td></tr>'
      + '<tr><td>Roundness (widest minus narrowest radius)</td><td>' + irr.toFixed(2) + ' mm</td><td>' + gr(irr, 0.45, 0.8, ['Round', 'Slightly oval', 'Irregular']) + '</td></tr>'
      + '<tr><td>Centration (offset from centre)</td><td>' + off.toFixed(2) + ' mm</td><td>' + gr(off, 0.35, 0.7, ['Centred', 'Slightly decentred', 'Decentred']) + '</td></tr>'
      + '<tr><td>360° overlap of a 6 mm optic</td><td colspan="2">' + (overlap ? '<span class="ss-good">Yes</span>' : '<span class="ss-bad">No: part of the edge is beyond the optic</span>') + '</td></tr>'
      + '<tr><td>Closure</td><td colspan="2">' + (outsideIn ? '<span class="ss-good">Outside-in: smooth join</span>' : '<span class="ss-mid">Inside-out or crossed: leaves a tag that can split radially</span>') + '</td></tr>'
      + '<tr><td>Regrasps / OVD top-ups</td><td colspan="2">' + st.regr + ' / ' + st.refills + '</td></tr></table>';
    var adv = []; if (diam < 4.5) adv.push('A small rhexis makes nucleus work harder and risks capsular phimosis; start the first cut further out.');
    if (diam > 6.0 || !overlap) adv.push('Without 360° overlap the optic can tilt, decentre or let lens epithelial cells grow behind it (more posterior capsule opacification).');
    if (irr > 0.8) adv.push('Irregular edges come from long pulls without regrasping. Regrasp every 2 to 3 clock hours.');
    if (off > 0.7) adv.push('Centre on the pupil and the visual axis, not on the first cut.');
    if (!adv.length) adv.push('Excellent. Repeat it on the harder cases.');
    t.appendChild(el('div', { 'class': 'ss-fb ' + ((diam >= 4.5 && diam <= 6 && overlap && irr <= 0.8) ? 'ok' : 'warn') }, adv.join(' ')));
    st.res = t; buildFlap(); buildDisc(); syncGeometry(true); panel(); render();
  }

  /* ---------- pointer input ---------- */
  var ray = new Raycaster(), ndc = new Vector2(), touches = 0, mode = 'op';
  function pick(e) {
    var b = renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1);
    ray.setFromCamera(ndc, camera); var hit = ray.intersectObject(hitMesh, false)[0];
    var p = hit ? hit.point.clone() : null;
    if (!p) { p = new Vector3(); if (!ray.ray.intersectPlane(new Plane(new Vector3(0, 1, 0), -dia.position.y), p)) return null; }
    dia.worldToLocal(p); return { x: p.x, y: p.z };
  }
  function down(e) {
    if (e.pointerType === 'touch') touches++;
    var tnote = function (t) { if (e.pointerType !== 'touch') { note(t); return; } setTimeout(function () { if (touches <= 1) note(t); }, 160); }; // a second finger may follow: that is a turn, not a mistake
    if (mode !== 'op' || touches > 1 || (e.pointerType === 'mouse' && e.button !== 0)) { if (touches > 1) cancel(); return; }
    var m = pick(e); if (!m) return;
    if (st.phase === 'start') {
      if (len(m) > st.pr - 0.3) { tnote('Puncture inside the pupil, near the centre.'); return; }
      if (len(m) > 1.2) { tnote('Start the puncture near the centre (within about 1 mm).'); return; }
      st.P0 = m; st.C = m; st.cutting = true; setTool(m, 'cyst'); paintMask(); render(); return;
    }
    if (st.phase === 'tear') {
      var d = len({ x: m.x - st.T.x, y: m.y - st.T.y }); if (d > 1.3) { tnote('Grasp the flap close to the tear front: within about 1 mm of the white dot.'); return; }
      st.grab = true; st.arc = 0; st.regr++; st.lastM = m; st.hf = m; st.fresh = 0.4; setTool(st.T, 'forceps'); buildFlap(); panel(); render();
    }
  }
  function move(e) {
    if (!st || mode !== 'op' || touches > 1) return; if (!st.cutting && !st.grab) return;
    var m = pick(e); if (!m) return;
    if (st.cutting) { st.C = m; setTool(m, 'cyst'); paintMask(); render(); return; }
    if (st.grab && st.phase === 'tear') {
      var mv = st.lastM ? len({ x: m.x - st.lastM.x, y: m.y - st.lastM.y }) : 0; st.lastM = m;
      st.hf = st.hf ? { x: st.hf.x + (m.x - st.hf.x) * 0.45, y: st.hf.y + (m.y - st.hf.y) * 0.45 } : m;
      advance(st.hf, Math.min(mv * 1.1, 0.5));
      if (st.phase === 'tear') { setTool(st.T, 'forceps'); syncGeometry(); paintMask(); buildFlap(); updateFront(); var bar = pan.querySelector('.ss-bar span'); if (bar) { bar.style.width = Math.round(st.ovd) + '%'; bar.style.background = st.ovd < 45 ? '#C62828' : st.ovd < 70 ? '#F9A825' : '#2E7D32'; } var ac = pan.querySelector('.r3-acd'); if (ac) ac.innerHTML = acdText(); }
      else if (st.phase === 'fail') { tool.visible = false; paintMask(); buildFlap(); updateFront(); }
      if (st.warn !== st._lw) { st._lw = st.warn; panel(); }
      render();
    }
  }
  function up(e) {
    if (e && e.pointerType === 'touch') touches = Math.max(0, touches - 1);
    if (st.cutting) {
      st.cutting = false; var r = len(st.C);
      if (r < 1.8 || r > 3.4) { note(r < 1.8 ? 'The first cut is too short: drag out to about 2.5 to 2.75 mm from centre.' : 'The first cut is too long for a 5 to 5.5 mm rhexis.'); st.P0 = null; st.C = null; tool.visible = false; paintMask(); render(); return; }
      st.T = { x: st.C.x, y: st.C.y }; st.path = [st.T]; st.phase = 'tear'; st.sweep = 0; var rr = len(st.T); st.head = { x: -st.T.y / rr, y: st.T.x / rr };
      setTool(st.T, 'forceps', true); paintMask(); updateFront(); panel(); render(); return;
    }
    if (st.grab) { st.grab = false; if (st.phase === 'tear') setTool(st.T, 'forceps', true); buildFlap(); panel(); render(); }
  }
  function cancel() { if (st.cutting) { st.cutting = false; st.P0 = null; st.C = null; tool.visible = false; paintMask(); } if (st.grab) { st.grab = false; buildFlap(); } render(); }
  var cvs = renderer.domElement;
  cvs.addEventListener('pointerdown', down); cvs.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', function (e) { if (e.pointerType === 'touch') touches = Math.max(0, touches - 1); cancel(); });
  cvs.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  /* ---------- views ---------- */
  function setMode(m) {
    mode = m; stage.classList.toggle('view', m === 'view');
    controls.mouseButtons = m === 'op' ? { LEFT: null, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.ROTATE } : { LEFT: MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.ROTATE };
    controls.touches = m === 'op' ? { ONE: null, TWO: TOUCH.DOLLY_ROTATE } : { ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE };
    vb.op.setAttribute('aria-pressed', m === 'op' ? 'true' : 'false'); vb.view.setAttribute('aria-pressed', m === 'view' ? 'true' : 'false');
  }
  var PRESETS = { surgeon: { p: [0, 29, 0.01], t: [0, -0.6, 0], cut: false, lab: false }, tilt: { p: [9, 15, 15], t: [0, -0.8, 0], cut: false, lab: true }, side: { p: [0, 4.5, 31], t: [0, -1.2, 0], cut: true, lab: true } };
  var cut = false, anim = {};
  function preset(name) {
    var P = PRESETS[name]; cut = P.cut;
    if (name === 'side') { var az = st.phase === 'fail' ? -st.failA : 0, d0 = Math.hypot(P.p[0], P.p[2]); P = { p: [Math.sin(az) * d0, P.p[1], Math.cos(az) * d0], t: P.t, cut: true, lab: true }; } setCut(cut); showLabels = P.lab; vb.lab.setAttribute('aria-pressed', showLabels ? 'true' : 'false'); vb.cut.setAttribute('aria-pressed', cut ? 'true' : 'false');
    var q1 = new Vector3().fromArray(P.t), s0 = new Spherical().setFromVector3(camera.position.clone().sub(controls.target)), s1 = new Spherical().setFromVector3(new Vector3().fromArray(P.p).sub(q1));
    var dth = s1.theta - s0.theta; dth = Math.atan2(Math.sin(dth), Math.cos(dth));
    anim.cam = { t0: performance.now(), s0: s0, dth: dth, s1: s1, q0: controls.target.clone(), q1: q1 }; loop();
  }
  var vb = {};
  function vbtn(k, label, fn, pressed) { var b = el('button', { 'class': 'ss-b', type: 'button' }, label); if (pressed != null) b.setAttribute('aria-pressed', pressed ? 'true' : 'false'); b.onclick = fn; views.appendChild(b); vb[k] = b; return b; }
  vbtn('op', 'Operate', function () { setMode('op'); }, true);
  vbtn('view', 'Rotate', function () { setMode('view'); }, false);
  vbtn('sur', "Surgeon's view", function () { preset('surgeon'); });
  vbtn('tilt', 'Tilted view', function () { preset('tilt'); });
  vbtn('side', 'Side cutaway', function () { preset('side'); });
  vbtn('cut', 'Cutaway', function () { cut = !cut; setCut(cut); vb.cut.setAttribute('aria-pressed', cut ? 'true' : 'false'); render(); }, false);
  vbtn('lab', 'Labels', function () { showLabels = !showLabels; vb.lab.setAttribute('aria-pressed', showLabels ? 'true' : 'false'); render(); }, false);
  setMode('op');

  /* ---------- rendering on demand ---------- */
  var queued = false;
  function render() { if (queued) return; queued = true; requestAnimationFrame(frame); }
  function loop() { render(); }
  function frame(now) {
    queued = false; var more = false;
    if (anim.cam) { var k = clamp((now - anim.cam.t0) / 650, 0, 1), e = k * k * (3 - 2 * k);
      var A = anim.cam, sp = new Spherical(A.s0.radius + (A.s1.radius - A.s0.radius) * e, A.s0.phi + (A.s1.phi - A.s0.phi) * e, A.s0.theta + A.dth * e);
      controls.target.lerpVectors(A.q0, A.q1, e); camera.position.setFromSpherical(sp).add(controls.target); controls.update(); if (k < 1) more = true; else anim.cam = null; }
    if (anim.disc && discMesh) { var kd = clamp((now - anim.disc) / 1600, 0, 1); discMesh.position.set(-2.5 * kd * kd, 2.6 * kd, 0.8 * kd); discMesh.rotation.z = 0.6 * kd; discMesh.material.opacity = 0.7 * (1 - kd); if (kd < 1) more = true; else { dia.remove(discMesh); discMesh.geometry.dispose(); discMesh = null; anim.disc = null; } }
    var dx = camera.position.x - controls.target.x, dz = camera.position.z - controls.target.z;
    if (dx * dx + dz * dz > 1e-4) { phi = Math.atan2(dx, dz); }
    clipPlane.normal.set(-Math.sin(phi), 0, -Math.cos(phi)); clipPlane.constant = 0;
    secFixed.rotation.y = phi; if (secDia) { secDia.rotation.y = phi; if (cut && (st.phase === 'done') && Math.abs(Math.atan2(Math.sin(phi - secDia.userData.phi), Math.cos(phi - secDia.userData.phi))) > 0.12) syncGeometry(true); }
    var dist = camera.position.distanceTo(controls.target), elev = Math.asin(clamp((camera.position.y - controls.target.y) / dist, -1, 1));
    hud.textContent = elev > 1.3 ? "Surgeon's view (from above, through the cornea)" : cut ? 'Cutaway: near half of the eye removed' : 'Turned view';
    renderer.render(scene, camera); placeLabels();
    if (more) render();
  }
  controls.addEventListener('change', render);
  function size() { var w = stage.clientWidth, h = stage.clientHeight || w; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); render(); }
  if (window.ResizeObserver) new ResizeObserver(size).observe(stage); else window.addEventListener('resize', size);
  reset(0); size();
  var api = { pick: function (cx, cy) { return pick({ clientX: cx, clientY: cy }); }, reset: reset, state: function () { return st; }, preset: preset, render: render,
    toScreen: function (x, z) { var v = new Vector3(x, yA(Math.hypot(x, z)) + dia.position.y, z).project(camera), b = cvs.getBoundingClientRect(); return { x: b.left + (v.x + 1) / 2 * b.width, y: b.top + (1 - v.y) / 2 * b.height }; } };
  window.RHEXIS3D.last = api; return api;
}

window.RHEXIS3D = { mount: mount, webglOK: webglOK };
