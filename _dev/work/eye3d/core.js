/* Shared parts of the RPC Rounds 3D eye simulators: page styles, the 3D stage
   (renderer, camera, orbit controls, labels, drawing only when something changes). Original code. */
import { WebGLRenderer, Scene, PerspectiveCamera, Color, HemisphereLight, DirectionalLight, AmbientLight, Vector3, Spherical, SRGBColorSpace, MOUSE, TOUCH } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

var CSS = '.ss{font-size:16px;color:#1b2a3a}.ss *{box-sizing:border-box}'
 + '.ss .ss-wrap{display:grid;grid-template-columns:1fr;gap:14px}@media(min-width:900px){.ss .ss-wrap{grid-template-columns:minmax(320px,520px) 1fr}}'
 + '.ss .ss-panel{border:1px solid #d5e3f3;border-radius:10px;padding:10px 12px;background:#fff}'
 + '.ss .ss-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}'
 + '.ss .ss-row>label{font-size:14px;font-weight:600;min-width:120px}'
 + '.ss .ss-b{border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:16px;padding:5px 12px;font-size:13.5px;cursor:pointer;line-height:1.3}'
 + '.ss .ss-b.pri{background:#1D4E89;color:#fff}.ss .ss-b.warn{border-color:#b3261e;color:#b3261e}.ss .ss-b:disabled{opacity:.45;cursor:default}'
 + '.ss .ss-b[aria-pressed=true]{background:#1D4E89;color:#fff}'
 + '.ss .ss-meta{font-size:13px;color:#5f6b7a}.ss .ss-h{font-weight:700;font-size:15px;margin:8px 0 4px}'
 + '.ss .ss-case{background:#f6f9fd;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:0 8px 8px 0;margin:0 0 8px;font-size:15px}'
 + '.ss .ss-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:6px;margin:0 0 12px}'
 + '.ss .ss-item{text-align:left;border:1px solid #d5e3f3;background:#fff;border-radius:8px;padding:7px 10px;font-size:13.5px;cursor:pointer;color:#1b2a3a}'
 + '.ss .ss-item[aria-current=true]{border-color:#1D4E89;background:#eef4fb;font-weight:600}'
 + '.ss .ss-fb{border-radius:8px;padding:8px 12px;margin:8px 0;font-size:14.5px}.ss .ss-fb.ok{background:#E8F5E9;border:1px solid #2E7D32}'
 + '.ss .ss-fb.no{background:#FDECEA;border:1px solid #C62828}.ss .ss-fb.warn{background:#FFF8E1;border:1px solid #F9A825}.ss .ss-fb.info{background:#f6f9fd;border:1px solid #c9d6e6}'
 + '.ss table.ss-t{border-collapse:collapse;font-size:14px;margin:6px 0;width:100%}.ss table.ss-t td,.ss table.ss-t th{border:1px solid #d5e3f3;padding:4px 8px;text-align:left}'
 + '.ss .ss-good{color:#1B5E20;font-weight:700}.ss .ss-bad{color:#8E1B1B;font-weight:700}.ss .ss-mid{color:#8a5a00;font-weight:700}'
 + '.ss input[type=range]{flex:1;min-width:140px}.ss .ss-val{min-width:70px;font-weight:700;color:#1D4E89;font-variant-numeric:tabular-nums}'
 + '.ss .ss-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}'
 + '[data-theme=dark] .ss{color:#e8edf3}[data-theme=dark] .ss .ss-panel,[data-theme=dark] .ss .ss-item{background:#1d2430;color:#e8edf3;border-color:#3a4a5e}'
 + '[data-theme=dark] .ss .ss-case,[data-theme=dark] .ss .ss-fb.info{background:#1a2230;color:#e8edf3}'
 + '.r3-stage{position:relative;border-radius:12px;overflow:hidden;background:#0c0f14;aspect-ratio:1/1;width:100%;max-height:78vh}'
 + '.r3-stage canvas{display:block;width:100%!important;height:100%!important;touch-action:none;cursor:grab}'
 + '.r3-lab{position:absolute;left:0;top:0;pointer-events:none;font:600 12px/1.2 system-ui,sans-serif;color:#fff;background:rgba(10,14,20,.72);border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:2px 6px;white-space:nowrap;transform:translate(-50%,-50%)}'
 + '.r3-lab.role{font-size:11.5px;border-width:2px}'
 + '.r3-hud{position:absolute;left:8px;top:8px;pointer-events:none;font:600 12px/1.3 system-ui,sans-serif;color:#dfe8f2;background:rgba(10,14,20,.6);border-radius:6px;padding:3px 7px;max-width:70%}'
 + '.r3-views{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}'
 + '.r3-inset{position:absolute;right:8px;bottom:8px;border:2px solid rgba(255,255,255,.6);border-radius:8px;pointer-events:none}'
 + '.r3-inlab{position:absolute;pointer-events:none;font:600 11px/1.2 system-ui,sans-serif;color:#fff;background:rgba(10,14,20,.72);border-radius:5px;padding:2px 6px}';

export function el(t, a, h) { var e = document.createElement(t); if (a) for (var k in a) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
export function css() { if (document.getElementById('e3-css')) return; var s = document.createElement('style'); s.id = 'e3-css'; s.textContent = CSS; document.head.appendChild(s); }
export function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
export function btn(label, cls, fn, pressed) { var b = el('button', { 'class': 'ss-b' + (cls ? ' ' + cls : ''), type: 'button' }, label); if (pressed != null) b.setAttribute('aria-pressed', pressed ? 'true' : 'false'); if (fn) b.onclick = fn; return b; }
export function webglOK() { try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } }

/* stage: a square 3D view with orbit controls, labels, a HUD line and view buttons below */
export function makeStage(parent, opt) {
  opt = opt || {};
  var stage = el('div', { 'class': 'r3-stage' }); parent.appendChild(stage);
  var hud = el('div', { 'class': 'r3-hud' }); stage.appendChild(hud);
  var views = el('div', { 'class': 'r3-views', role: 'group', 'aria-label': 'View' }); parent.appendChild(views);
  var renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.outputColorSpace = SRGBColorSpace; renderer.localClippingEnabled = true;
  renderer.autoClear = false;
  stage.appendChild(renderer.domElement);
  var scene = new Scene(); scene.background = new Color(0x0c0f14);
  var camera = new PerspectiveCamera(opt.fov || 30, 1, 0.5, 400);
  camera.position.fromArray(opt.pos || [0, 0, 60]);
  var controls = new OrbitControls(camera, renderer.domElement);
  controls.target.fromArray(opt.target || [0, 0, 0]); controls.enablePan = false; controls.minDistance = opt.minD || 10; controls.maxDistance = opt.maxD || 120;
  controls.touches = { ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE }; controls.mouseButtons = { LEFT: MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.ROTATE };
  controls.update();
  scene.add(new HemisphereLight(0xffffff, 0x3a3a46, 0.9)); scene.add(new AmbientLight(0xffffff, 0.15));
  var key = new DirectionalLight(0xffffff, 1.15); key.position.set(4, 20, 30); scene.add(key);
  var rim = new DirectionalLight(0xbcd4ff, 0.5); rim.position.set(-20, 6, -10); scene.add(rim);
  var labs = [], showLabels = opt.labels !== false, anim = {}, queued = false, hooks = [], insets = [];
  function label(text, getPos, always) { var d = el('div', { 'class': 'r3-lab' }, text); d.style.display = 'none'; stage.appendChild(d); var L = { d: d, pos: getPos, on: true, always: !!always }; labs.push(L); return L; }
  function placeLabels() {
    var w = stage.clientWidth, h = stage.clientHeight;
    labs.forEach(function (L) { var d = L.d; if ((!showLabels && !L.always) || !L.on) { d.style.display = 'none'; return; }
      var p = L.pos(); if (!p) { d.style.display = 'none'; return; } var v = p.clone().project(camera);
      if (v.z > 1 || v.x < -1 || v.x > 1 || v.y < -1 || v.y > 1) { d.style.display = 'none'; return; }
      d.style.display = ''; d.style.left = ((v.x + 1) / 2 * w) + 'px'; d.style.top = ((1 - v.y) / 2 * h) + 'px'; });
  }
  function render() { if (queued) return; queued = true; requestAnimationFrame(frame); }
  function frame(now) {
    queued = false; var more = false;
    if (anim.cam) { var A = anim.cam, k = clamp((now - A.t0) / 650, 0, 1), e = k * k * (3 - 2 * k);
      var sp = new Spherical(A.s0.radius + (A.s1.radius - A.s0.radius) * e, A.s0.phi + (A.s1.phi - A.s0.phi) * e, A.s0.theta + A.dth * e);
      controls.target.lerpVectors(A.q0, A.q1, e); camera.position.setFromSpherical(sp).add(controls.target); controls.update(); if (k < 1) more = true; else anim.cam = null; }
    hooks.forEach(function (f) { if (f(now)) more = true; });
    var w = stage.clientWidth, h = stage.clientHeight;
    renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h); renderer.clear(); renderer.render(scene, camera);
    insets.forEach(function (I) { if (!I.on()) return; var r = I.rect(w, h); renderer.setScissorTest(true); renderer.setScissor(r[0], h - r[1] - r[3], r[2], r[3]); renderer.setViewport(r[0], h - r[1] - r[3], r[2], r[3]); renderer.setClearColor(I.bg || 0x000000, 1); renderer.clear(); I.draw(renderer, r); renderer.setClearColor(0x0c0f14, 1); });
    renderer.setScissorTest(false);
    placeLabels();
    if (more) render();
  }
  function fly(pos, target) {
    var q1 = new Vector3().fromArray(target), s0 = new Spherical().setFromVector3(camera.position.clone().sub(controls.target)), s1 = new Spherical().setFromVector3(new Vector3().fromArray(pos).sub(q1));
    var dth = s1.theta - s0.theta; dth = Math.atan2(Math.sin(dth), Math.cos(dth));
    anim.cam = { t0: performance.now(), s0: s0, s1: s1, dth: dth, q0: controls.target.clone(), q1: q1 }; render();
  }
  controls.addEventListener('change', render);
  function size() { var w = stage.clientWidth, h = stage.clientHeight || w; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); render(); }
  if (window.ResizeObserver) new ResizeObserver(size).observe(stage); else window.addEventListener('resize', size);
  setTimeout(size, 0);
  function viewBtn(lbl, fn, pressed) { var b = btn(lbl, '', fn, pressed); views.appendChild(b); return b; }
  return { stage: stage, hud: hud, views: views, renderer: renderer, scene: scene, camera: camera, controls: controls, render: render, fly: fly, label: label, viewBtn: viewBtn,
    onFrame: function (f) { hooks.push(f); }, inset: function (I) { insets.push(I); },
    labels: function (v) { if (v == null) return showLabels; showLabels = v; render(); } };
}
