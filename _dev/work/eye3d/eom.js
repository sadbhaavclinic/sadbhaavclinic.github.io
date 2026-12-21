/* 3D extraocular muscle simulator: muscle actions, nerve palsies, Parks three-step test, Hess chart. */
import { Group, Mesh, SphereGeometry, CircleGeometry, RingGeometry, MeshStandardMaterial, MeshBasicMaterial, TubeGeometry, CatmullRomCurve3, Vector3, Quaternion, TorusGeometry, ArrowHelper, Color, DoubleSide, CylinderGeometry, BufferGeometry, Float32BufferAttribute, Line, LineBasicMaterial, LineDashedMaterial, Raycaster, Vector2 } from 'three';
import { el, css, clamp, btn, makeStage } from './core.js';
import * as M from './eom-model.js';

var IPD = 62, RAD = M.R0, D2R = Math.PI / 180;
export function eom(root) {
  css();
  var wrap = el('div', { 'class': 'ss' }); root.appendChild(wrap);
  var tabs = el('div', { 'class': 'ss-tabs', role: 'group', 'aria-label': 'Mode' }); wrap.appendChild(tabs);
  var g = el('div', { 'class': 'ss-wrap' }); wrap.appendChild(g);
  var left = el('div'); g.appendChild(left);
  var S = makeStage(left, { pos: [0, 10, 205], target: [0, 0, -6], minD: 25, maxD: 320 });
  left.appendChild(el('p', { 'class': 'ss-meta' }, 'You face the patient: the patient’s right eye is on your left. Drag to turn the view, pinch or scroll to zoom. Muscles: <span style="color:#d9534f">■</span> MR <span style="color:#2e8bd6">■</span> LR <span style="color:#3fae5a">■</span> SR <span style="color:#e08a1e">■</span> IR <span style="color:#9b59b6">■</span> SO <span style="color:#e0c21e">■</span> IO.'));
  var pan = el('div', { 'class': 'ss-panel' }); g.appendChild(pan);
  var scene = S.scene;

  /* ---------- build both eyes ---------- */
  var head = new Group(); scene.add(head);
  var scleraMat = new MeshStandardMaterial({ color: 0xf1ece3, roughness: 0.55 });
  var irisMat = new MeshStandardMaterial({ color: 0x6b4428, roughness: 0.8, side: DoubleSide });
  var pupilMat = new MeshBasicMaterial({ color: 0x050505 });
  var corneaMat = new MeshStandardMaterial({ color: 0xdcefff, transparent: true, opacity: 0.25, roughness: 0.05 });
  var greyMat = new MeshStandardMaterial({ color: 0x9aa4ae, roughness: 0.6 });
  var EYES = {};
  ['R', 'L'].forEach(function (k) {
    var E = new Group(); E.position.x = k === 'R' ? -IPD / 2 : IPD / 2; if (k === 'R') E.scale.x = -1; head.add(E);
    var G = new Group(); E.add(G);
    G.add(new Mesh(new SphereGeometry(RAD, 48, 32), scleraMat));
    var cor = new Mesh(new SphereGeometry(7.8, 32, 16, 0, Math.PI * 2, 0, 0.83), corneaMat); cor.rotation.x = Math.PI / 2; cor.position.z = RAD - 6.75; G.add(cor);
    var iris = new Mesh(new RingGeometry(1.8, 5.6, 48), irisMat); iris.position.z = RAD - 1.2; G.add(iris);
    var pupil = new Mesh(new CircleGeometry(1.8, 32), pupilMat); pupil.position.z = RAD - 1.15; G.add(pupil);
    // visual axis
    var vg = new BufferGeometry(); vg.setAttribute('position', new Float32BufferAttribute([0, 0, RAD, 0, 0, RAD + 70], 3));
    var vis = new Line(vg, new LineBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.8 })); G.add(vis);
    // trochlea and annulus
    var tro = new Mesh(new TorusGeometry(1.6, 0.45, 8, 20), greyMat); tro.position.fromArray(M.MUS.SO.org); tro.rotation.y = 0.9; E.add(tro);
    var ann = new Mesh(new TorusGeometry(3.2, 0.5, 8, 24), greyMat); ann.position.set(-15, 0, -35); ann.rotation.y = -0.4; E.add(ann);
    var mus = {}; M.ORDER.forEach(function (m) { var mat = new MeshStandardMaterial({ color: M.MUS[m].col, roughness: 0.55 }); var mesh = new Mesh(new BufferGeometry(), mat); E.add(mesh); mus[m] = { mesh: mesh, mat: mat }; });
    var soBody = new Mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3().fromArray(M.MUS.SO.apex), new Vector3().fromArray(M.MUS.SO.org)]), 8, 1.0, 8), mus.SO.mat); E.add(soBody); soBody.userData.m = 'SO'; soBody.userData.k = k; M.ORDER.forEach(function (m) { mus[m].mesh.userData = { m: m, k: k }; });
    EYES[k] = { E: E, G: G, pupil: pupil, mus: mus, R: [0, 0, 0], so: soBody };
  });
  // fixation target
  var target = new Mesh(new SphereGeometry(1.2, 16, 8), new MeshBasicMaterial({ color: 0xffcf5a })); scene.add(target);
  // dashed green line: where the non-fixing eye should be pointing (at the target); the gap to its yellow visual axis is the deviation
  var ghost = new Line(new BufferGeometry(), new LineDashedMaterial({ color: 0x6ee787, dashSize: 2.2, gapSize: 1.6 })); scene.add(ghost); ghost.visible = false;
  /* teaching colours: weak muscle red; same-eye antagonist amber (Sherrington); other-eye yoke orange (Hering) */
  var ANT = { LR: 'MR', MR: 'LR', SR: 'IR', IR: 'SR', SO: 'IO', IO: 'SO' }, YOKE = { LR: 'MR', MR: 'LR', SR: 'IO', IO: 'SR', IR: 'SO', SO: 'IR' };
  var RCOL = { weak: 0xe53935, ant: 0xffb300, yoke: 0xff7a1a, off: 0x6f7883 }, RHEX = { weak: '#e53935', ant: '#ffb300', yoke: '#ff7a1a' };
  function other(k) { return k === 'R' ? 'L' : 'R'; }
  function roles(weak) { var r = { R: {}, L: {} };
    ['R', 'L'].forEach(function (k) { for (var m in (weak[k] || {})) r[k][m] = 'weak'; });
    ['R', 'L'].forEach(function (k) { for (var m in (weak[k] || {})) { var a = ANT[m], o = other(k), y = YOKE[m]; if (!r[k][a]) r[k][a] = 'ant'; if (!r[o][y]) r[o][y] = 'yoke'; } });
    return r; }
  var curRoles = null, curSel = null;
  function eyeName(k) { return k === 'R' ? 'right' : 'left'; }
  function mName(k, m) { return eyeName(k) + ' ' + M.MUS[m].name.toLowerCase(); }

  /* muscle path: straight from the origin to where it meets the globe, then along the globe to the insertion */
  function musclePath(m, q) {
    var o = new Vector3().fromArray(M.MUS[m].org), p = new Vector3().fromArray(M.qRot(q, M.MUS[m].ins));
    var d = o.length(), u = o.clone().normalize(), v = p.clone().sub(u.clone().multiplyScalar(p.dot(u))); if (v.length() < 1e-6) v.set(0, 1, 0); v.normalize();
    var thP = Math.atan2(p.dot(v), p.dot(u)), thT = Math.acos(RAD / d), R1 = RAD + 0.45, pts = [];
    if (thP > thT) { var n = 10; for (var i = 0; i <= n; i++) { var th = thP + (thT - thP) * i / n; pts.push(u.clone().multiplyScalar(Math.cos(th) * R1).add(v.clone().multiplyScalar(Math.sin(th) * R1))); } pts.push(o); }
    else { pts.push(p.clone().multiplyScalar(R1 / RAD)); pts.push(o); }
    return pts;
  }
  var RADII = { MR: 1.1, LR: 1.1, SR: 1.1, IR: 1.1, SO: 0.5, IO: 0.9 };
  function setEye(k, R, pupilScale) {
    var e = EYES[k]; e.R = R; var q = M.qAxis(R); e.G.quaternion.set(q[0], q[1], q[2], q[3]);
    M.ORDER.forEach(function (m) { var pts = musclePath(m, q); var c = new CatmullRomCurve3(pts, false, 'centripetal'); e.mus[m].mesh.geometry.dispose(); var sl = curRoles && curRoles[k][m] === 'weak' ? 0.62 : 1; e.mus[m].mesh.geometry = new TubeGeometry(c, 24, RADII[m] * sl, 8, false); });
    e.pupil.scale.setScalar(pupilScale || 1);
  }
  function colourMuscles(weak, hide, focus, rl, glow) {
    ['R', 'L'].forEach(function (k) { M.ORDER.forEach(function (m) { var mt = EYES[k].mus[m].mat, w = (weak[k] || {})[m] || 0;
      mt.emissive = mt.emissive || new Color();
      if (rl && !hide) { var ro = rl[k][m]; mt.color.set(RCOL[ro || 'off']); mt.emissive.set(ro === 'weak' && glow ? 0x5a0000 : ro && glow === ro ? 0x4a2800 : 0x000000); return; }
      if (st.mode === 'guess' && curSel && curSel[0] === k && curSel[1] === m) { mt.color.set(0xffffff); mt.emissive.set(0x333333); return; }
      var c = new Color(hide ? 0xb7a08f : M.MUS[m].col); if (w && !hide) c.lerp(new Color(0x3a3a3a), 0.75 * w);
      if (focus && !(k === 'R' && m === focus)) c.lerp(new Color(0x30343a), 0.6);
      mt.color.copy(c); mt.emissive = mt.emissive || new Color(); mt.emissive.set(focus && k === 'R' && m === focus ? 0x222222 : 0x000000); }); });
  }
  // labels on the right eye's muscles
  M.ORDER.forEach(function (m) { S.label(m, function () { var e = EYES.R, q = M.qAxis(e.R), pts = musclePath(m, q), p = pts[Math.min(pts.length - 1, 12)].clone(); return e.E.localToWorld(p); }); });
  S.label('Trochlea', function () { return EYES.R.E.localToWorld(new Vector3().fromArray(M.MUS.SO.org).add(new Vector3(0, 2.5, 0))); });
  S.label('Annulus of Zinn', function () { return EYES.R.E.localToWorld(new Vector3(-15, -5, -35)); });
  S.labels(false);

  /* teaching overlays for the muscle-actions mode (right eye frame) */
  var axisArrow = new ArrowHelper(new Vector3(1, 0, 0), new Vector3(), 22, 0xffffff, 4, 2.4); EYES.R.E.add(axisArrow); axisArrow.visible = false;
  var planeDisc = new Mesh(new CircleGeometry(30, 48), new MeshBasicMaterial({ color: 0x9fd3ff, transparent: true, opacity: 0.12, side: DoubleSide, depthWrite: false })); EYES.R.E.add(planeDisc); planeDisc.visible = false;

  /* ---------- state and modes ---------- */
  var st = { mode: 'act', mus: 'SR', pos: 0, cond: 0, gh: 0, gv: 0, tilt: 0, fix: 'L', quiz: null, contract: 0, teach: true, guess: null, score: [0, 0], playing: false };
  var modeBtns = {};
  [['act', 'Muscle actions'], ['palsy', 'Nerve palsies and Hess chart'], ['guess', 'Spot the weak muscle'], ['parks', 'Three-step test quiz']].forEach(function (m) { var b = btn(m[1], '', function () { setMode(m[0]); }); tabs.appendChild(b); modeBtns[m[0]] = b; });
  function setMode(m) { st.mode = m; for (var k in modeBtns) modeBtns[k].setAttribute('aria-pressed', k === m ? 'true' : 'false');
    if (m === 'act') { st.gh = 0; st.gv = 0; st.tilt = 0; S.fly([-31, 112, 22], [-31, 0, -8]); } else if (m === 'parks' && !st.quiz) newQuiz(); else if (m === 'palsy') S.fly([0, 10, 205], [0, 0, -6]);
    else if (m === 'guess' && !st.guess) newGuess();
    if (m === 'parks' || m === 'guess') S.fly([0, 10, 205], [0, 0, -6]);
    update(); }

  var hessCv = null;
  function weakNow() { if (st.mode === 'palsy') return M.CONDITIONS[st.cond].w; if (st.mode === 'parks') return M.parksWeak(st.quiz.code); if (st.mode === 'guess') return guessWeak(st.guess.code); return {}; }
  function fixNow() { return st.mode === 'parks' ? (st.quiz.code[0] === 'R' ? 'L' : 'R') : st.mode === 'guess' ? other(st.guess.code[0]) : st.fix; }
  function teachOn() { return (st.mode === 'palsy' && st.teach) || (st.mode === 'guess' && !!st.guess.done); }
  /* deviation size in each of the nine gazes, for the gaze map */
  function heat() { var weak = weakNow(), fix = fixNow(), out = {}, mx = 0, D = {}, mH = 0, mV = 0;
    [-1, 0, 1].forEach(function (c) { [-1, 0, 1].forEach(function (r) { var d = M.binocular(c * 25, r * 20, st.tilt, weak, fix).dev, v = Math.hypot(d.H, d.V); D[c + ',' + r] = d; mH = Math.max(mH, Math.abs(d.H)); mV = Math.max(mV, Math.abs(d.V)); out[c + ',' + r] = v; if (v > mx) mx = v; }); });
    out.max = mx;
    // the worst gaze is judged on the main deviation (vertical for a vertical muscle, horizontal for a horizontal one)
    var sc0 = {}, m0 = 0; for (var k0 in D) { sc0[k0] = Math.abs(mV > mH ? D[k0].V : D[k0].H); m0 = Math.max(m0, sc0[k0]); }
    var best = '0,0', bs = -1; // near-ties go to the simpler gaze (a sixth nerve palsy is "worst looking right", not "down and right")
    for (var k in out) { if (k === 'max') continue; var p = k.split(','), sc = sc0[k] >= 0.94 * m0 ? 10 - Math.abs(+p[0]) - Math.abs(+p[1]) + sc0[k] / (m0 || 1) : -1; if (sc > bs) { bs = sc; best = k; } }
    out.best = best; return out; }
  function update() { place(); panel(); S.render(); }
  function place() {
    var weak = weakNow(), hide = st.mode === 'parks' || (st.mode === 'guess' && !st.guess.done);
    head.rotation.z = st.tilt * D2R; // head tilt: positive = to the patient's right shoulder (world -x)
    if (st.mode === 'act') {
      var q0 = M.qAxis([0, st.pos * D2R, 0]); // right eye frame: + = abduction
      var n = M.axisOf(st.mus), Rc = [n[0] * st.contract * D2R, n[1] * st.contract * D2R, n[2] * st.contract * D2R];
      var Rp = [0, st.pos * D2R, 0]; var qc = M.qAxis(Rc), qp = q0; // compose: contraction about the fixed axis after the starting position
      var qt = qmul(qc, qp); var Rtot = qToVec(qt);
      setEye('R', Rtot); setEye('L', [0, -st.pos * D2R * 0, 0]);
      axisArrow.visible = true; axisArrow.setDirection(new Vector3().fromArray(n)); planeDisc.visible = true; planeDisc.lookAt(new Vector3().fromArray(n)); planeDisc.position.set(0, 0, 0);
      planeDisc.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), new Vector3().fromArray(n));
      curRoles = null; colourMuscles({}, false, st.mus); target.visible = false; ghost.visible = false; showTags(null);
    } else {
      axisArrow.visible = false; planeDisc.visible = false; target.visible = true;
      var fix = fixNow();
      var b = M.binocular(st.gh, st.gv, st.tilt, weak, fix);
      var cond = st.mode === 'palsy' ? M.CONDITIONS[st.cond] : {};
      var teach = teachOn(); curRoles = teach ? roles(weak) : null;
      setEye('R', b.R, cond.pupil === 'R' ? 1.9 : 1); setEye('L', b.L, 1);
      st.dev = b.dev;
      // glow: the weak muscle lights up when the eye looks into its field of action (deviation near its largest)
      var glow = null; if (teach) { var hm = heat(), here = Math.hypot(b.dev.H, b.dev.V); st.heat = hm; if (hm.max > 3 && here >= 0.9 * hm.max) glow = fix === weakEye(weak) ? 'yoke' : true; }
      colourMuscles(weak, hide, null, curRoles, glow);
      var dir = new Vector3(Math.sin(-st.gh * D2R) * Math.cos(st.gv * D2R), Math.sin(st.gv * D2R), Math.cos(st.gh * D2R) * Math.cos(st.gv * D2R));
      target.position.copy(dir.multiplyScalar(70));
      // the non-fixing eye: dashed line to the target shows where it should point
      var nf = other(fix), c0 = new Vector3(); EYES[nf].E.getWorldPosition(c0); var dv = target.position.clone().sub(c0).normalize();
      ghost.geometry.dispose(); ghost.geometry = new BufferGeometry().setFromPoints([c0.clone().addScaledVector(dv, RAD), target.position.clone()]); ghost.computeLineDistances();
      ghost.visible = (st.mode !== 'parks') && Math.hypot(b.dev.H, b.dev.V) >= 2;
      showTags(teach ? curRoles : null, weak);
    }
  }
  var TAGS = {}; ['R', 'L'].forEach(function (k) { TAGS[k] = {}; M.ORDER.forEach(function (m) {
    var L = S.label('', function () { var e = EYES[k], pts = musclePath(m, M.qAxis(e.R)), o = pts[pts.length - 1]; return e.E.localToWorld(pts[0].clone().lerp(o, m === 'SO' ? 0.75 : 0.42)); }, true);
    L.d.className = 'r3-lab role'; L.on = false; TAGS[k][m] = L; }); });
  function showTags(rl, weak) { var nW = 0; if (rl) for (var k in weak) nW += Object.keys(weak[k] || {}).length;
    ['R', 'L'].forEach(function (k) { M.ORDER.forEach(function (m) { var L = TAGS[k][m], ro = rl && rl[k][m];
      if (!ro || nW > 1) { L.on = false; return; }
      L.on = true; L.d.textContent = ro === 'weak' ? 'Weak' : ro === 'ant' ? 'Antagonist' : 'Yoke'; L.d.style.borderColor = RHEX[ro]; }); }); }
  function weakEye(weak) { return weak.R && Object.keys(weak.R).length ? 'R' : 'L'; }
  function qmul(a, b) { return [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]]; }
  function qToVec(q) { var w = clamp(q[3], -1, 1), a = 2 * Math.acos(w), s = Math.sqrt(1 - w * w); if (s < 1e-9) return [0, 0, 0]; return [q[0] / s * a, q[1] / s * a, q[2] / s * a]; }

  /* ---------- readouts ---------- */
  function pct(x) { return Math.round(Math.abs(x) * 100) + '%'; }
  function devText(d, quiz) {
    var out = [], H = d.H, V = d.V;
    if (Math.abs(H) >= (quiz ? 6 : 1)) out.push((H > 0 ? 'Esotropia ' : 'Exotropia ') + Math.round(Math.abs(H)) + ' Δ');
    if (Math.abs(V) >= 1) out.push((V > 0 ? 'Right hypertropia ' : 'Left hypertropia ') + Math.round(Math.abs(V)) + ' Δ');
    if (!out.length) out.push('No manifest deviation (orthotropic)');
    if (!quiz) { [['Right', d.TR], ['Left', d.TL]].forEach(function (t) { if (Math.abs(t[1]) >= 1.5) out.push(t[0] + ' eye ' + (t[1] > 0 ? 'intorted ' : 'extorted ') + Math.round(Math.abs(t[1])) + '°'); }); }
    return out.join('; ');
  }
  var EXPL = {
    SR: 'The superior rectus runs forward and outward at about 23° to the visual axis. With the eye abducted 23° the visual axis lies in the muscle plane, so it is a pure elevator: that is where you test it. In adduction it mostly intorts.',
    IR: 'The inferior rectus mirrors the superior rectus: a pure depressor in 23° abduction, mostly an extorter (with some depression) in adduction.',
    SO: 'The superior oblique’s working tendon runs back from the trochlea at about 51° to the visual axis. In 51° adduction it is a pure depressor (that is where you test it, and why reading and stairs are hard in a fourth nerve palsy). In abduction it mostly intorts.',
    IO: 'The inferior oblique runs back from the orbital floor at about 51°. In adduction it is a pure elevator; in abduction it mostly extorts.',
    MR: 'The medial rectus lies almost in the horizontal plane through the visual axis: a nearly pure adductor in every position.',
    LR: 'The lateral rectus is a nearly pure abductor in every position, so a sixth nerve palsy gives an esotropia that is worse looking to the side of the palsy.'
  };
  function grid(cb, cur, hm) {
    var t = el('table', { 'class': 'ss-t', style: 'width:auto' });
    [[1, 'Up'], [0, 'Level'], [-1, 'Down']].forEach(function (r) { var tr = el('tr'); [[-1, 'left'], [0, ''], [1, 'right']].forEach(function (c) { var td = el('td', { style: 'padding:3px' });
      var lab = (r[0] === 0 && c[0] === 0) ? 'Straight' : (r[1] !== 'Level' ? r[1] : '') + (r[1] !== 'Level' && c[1] ? ' ' : '') + (c[1] ? (r[1] === 'Level' ? c[1][0].toUpperCase() + c[1].slice(1) : c[1]) : '');
      var b = btn(lab, '', function () { cb(c[0], r[0]); }, cur[0] === c[0] && cur[1] === r[0]); b.style.minWidth = '74px';
      if (hm && hm.max > 3) { var v = hm[c[0] + ',' + r[0]] / hm.max, on = cur[0] === c[0] && cur[1] === r[0]; b.style[on ? 'boxShadow' : 'background'] = (on ? '0 0 0 3px ' : '') + 'rgba(229,57,53,' + (0.08 + 0.55 * v * v).toFixed(2) + ')'; if (hm.best === c[0] + ',' + r[0]) { b.innerHTML = lab + ' <b>(most)</b>'; } b.title = Math.round(hm[c[0] + ',' + r[0]]) + ' Δ'; }
      td.appendChild(b); tr.appendChild(td); }); t.appendChild(tr); });
    return t;
  }
  function tiltRow() { var r = el('div', { 'class': 'ss-row' }); r.appendChild(el('label', null, 'Head tilt'));
    [[-30, 'To the left shoulder'], [0, 'Upright'], [30, 'To the right shoulder']].forEach(function (t) { r.appendChild(btn(t[1], '', function () { st.tilt = t[0]; update(); }, st.tilt === t[0])); }); return r; }

  function panel() {
    pan.innerHTML = '';
    if (st.mode === 'act') {
      pan.appendChild(el('div', { 'class': 'ss-case' }, '<b>Muscle actions.</b> Pick a muscle and a starting position for the right eye. The white arrow is the muscle’s axis of rotation, fixed in the orbit; the blue disc is the muscle plane. Press <b>Contract</b> to see what the muscle does from there.'));
      var r = el('div', { 'class': 'ss-row' }); M.ORDER.forEach(function (m) { r.appendChild(btn(m, '', function () { st.mus = m; st.contract = 0; update(); }, st.mus === m)); }); pan.appendChild(r);
      var r2 = el('div', { 'class': 'ss-row' }); r2.appendChild(el('label', null, 'Right eye position'));
      var sl = el('input', { type: 'range', min: '-51', max: '40', step: '1', value: String(st.pos), 'aria-label': 'Right eye horizontal position' }); r2.appendChild(sl);
      var val = el('span', { 'class': 'ss-val' }, posText(st.pos)); r2.appendChild(val); pan.appendChild(r2);
      sl.oninput = function () { st.pos = +sl.value; st.contract = 0; val.textContent = posText(st.pos); update(); };
      var r3 = el('div', { 'class': 'ss-row' });
      [[23, '23° abducted'], [0, 'Primary'], [-51, '51° adducted']].forEach(function (p) { r3.appendChild(btn(p[1], '', function () { st.pos = p[0]; st.contract = 0; update(); }, st.pos === p[0])); });
      r3.appendChild(btn('Contract', 'pri', contract)); pan.appendChild(r3);
      var a = M.actions(st.mus, M.qAxis([0, st.pos * D2R, 0]));
      var t = el('table', { 'class': 'ss-t' }); t.innerHTML = '<tr><th>Action from this position</th><th>Share</th></tr>'
        + '<tr><td>' + (a.elev >= 0 ? 'Elevation' : 'Depression') + '</td><td>' + pct(a.elev) + '</td></tr>'
        + '<tr><td>' + (a.tors >= 0 ? 'Intorsion' : 'Extorsion') + '</td><td>' + pct(a.tors) + '</td></tr>'
        + '<tr><td>' + (a.abd >= 0 ? 'Abduction' : 'Adduction') + '</td><td>' + pct(a.abd) + '</td></tr>';
      pan.appendChild(el('div', { 'class': 'ss-h' }, M.MUS[st.mus].name + ' (' + M.MUS[st.mus].nerve + ')')); pan.appendChild(t);
      pan.appendChild(el('p', { 'class': 'ss-meta' }, 'Shares are the parts of the muscle’s rotation that move the line of sight up or down, twist the eye, or turn it in or out, from the chosen position.'));
      pan.appendChild(el('div', { 'class': 'ss-fb info' }, EXPL[st.mus]));
      return;
    }
    if (st.mode === 'palsy') {
      var c = M.CONDITIONS[st.cond];
      var rr = el('div', { 'class': 'ss-list' }); M.CONDITIONS.forEach(function (cc, i) { var b = el('button', { 'class': 'ss-item', type: 'button', 'aria-current': i === st.cond ? 'true' : 'false' }, cc.t); b.onclick = function () { st.cond = i; st.fix = cc.w.R ? 'L' : 'R'; update(); }; rr.appendChild(b); }); pan.appendChild(rr);
      if (c.h) pan.appendChild(el('div', { 'class': 'ss-case' }, '<b>' + c.t + '.</b> ' + c.h));
      var tr0 = el('div', { 'class': 'ss-row' }); tr0.appendChild(btn('Teaching colours', '', function () { st.teach = !st.teach; update(); }, st.teach)); tr0.appendChild(playBtn()); pan.appendChild(tr0);
      if (st.teach && c.k !== 'none') pan.appendChild(legend(c.w));
      pan.appendChild(el('div', { 'class': 'ss-h' }, 'Gaze' + (st.teach && c.k !== 'none' ? ' (redder = bigger deviation)' : '')));
      pan.appendChild(grid(function (h, v) { st.gh = h * 25; st.gv = v * 20; update(); }, [Math.sign(st.gh), Math.sign(st.gv)], st.teach && c.k !== 'none' ? heat() : null));
      if (st.teach && c.k !== 'none') pan.appendChild(el('p', { 'class': 'ss-meta' }, worstText(c.w)));
      pan.appendChild(tiltRow());
      var fr = el('div', { 'class': 'ss-row' }); fr.appendChild(el('label', null, 'Fixing eye')); fr.appendChild(btn('Right', '', function () { st.fix = 'R'; update(); }, st.fix === 'R')); fr.appendChild(btn('Left', '', function () { st.fix = 'L'; update(); }, st.fix === 'L')); pan.appendChild(fr);
      pan.appendChild(el('div', { 'class': 'ss-fb info' }, '<b>Cover test here:</b> ' + devText(st.dev)));
      pan.appendChild(el('p', { 'class': 'ss-meta' }, 'Fixing with the weak eye makes the other eye overshoot (secondary deviation is larger than primary), because the brain sends extra drive to the weak muscle and the same drive to its yoke muscle (Hering’s law).'));
      pan.appendChild(el('div', { 'class': 'ss-h' }, 'Hess chart (made from this model)'));
      hessCv = el('canvas', { width: '640', height: '330', style: 'width:100%;height:auto;border-radius:8px;background:#fff;border:1px solid #d5e3f3', role: 'img', 'aria-label': 'Hess chart for both eyes' }); pan.appendChild(hessCv); drawHess(c.w);
      pan.appendChild(el('p', { 'class': 'ss-meta' }, 'Each chart shows where that eye points while the other eye fixes each target (inner square 15°, outer 30°), drawn as the patient sees it. The smaller field belongs to the weak eye; it is pulled in where the weak muscle acts, and the other eye’s field spreads out in the same direction (overaction of the yoke).'));
      return;
    }
    if (st.mode === 'guess') { guessPanel(); return; }
    // three-step quiz
    var Q = st.quiz;
    pan.appendChild(el('div', { 'class': 'ss-case' }, '<b>New patient with vertical double vision.</b> One cyclovertical muscle is weak. Use the cover test in different gazes and head tilts, then name the muscle. The muscles are not coloured here, so you have to reason it out.'));
    pan.appendChild(el('div', { 'class': 'ss-h' }, 'Step 1: primary position. Step 2: look right and left. Step 3: tilt the head.'));
    pan.appendChild(grid(function (h, v) { st.gh = h * 25; st.gv = v * 20; update(); }, [Math.sign(st.gh), Math.sign(st.gv)]));
    pan.appendChild(tiltRow());
    pan.appendChild(el('div', { 'class': 'ss-fb info' }, '<b>Cover test here:</b> ' + devText(st.dev, true)));
    var key = (st.gh ? (st.gh > 0 ? 'right' : 'left') : 'straight') + (st.gv ? (st.gv > 0 ? ' up' : ' down') : '') + (st.tilt ? ', tilt ' + (st.tilt > 0 ? 'right' : 'left') : '');
    Q.log[key] = devText(st.dev, true);
    var lg = el('table', { 'class': 'ss-t' }); lg.innerHTML = '<tr><th>Position</th><th>Result</th></tr>' + Object.keys(Q.log).map(function (k) { return '<tr><td>' + k + '</td><td>' + Q.log[k] + '</td></tr>'; }).join(''); pan.appendChild(lg);
    pan.appendChild(el('div', { 'class': 'ss-h' }, 'Which muscle is weak?'));
    var lst = el('div', { 'class': 'ss-list' }); M.PARKS.forEach(function (code) { var b = el('button', { 'class': 'ss-item', type: 'button', 'aria-current': Q.ans === code ? 'true' : 'false' }, (code[0] === 'R' ? 'Right ' : 'Left ') + M.MUS[code.slice(1)].name.toLowerCase()); b.onclick = function () { Q.ans = code; Q.res = check(code); panel(); }; lst.appendChild(b); }); pan.appendChild(lst);
    if (Q.res) pan.appendChild(Q.res);
    pan.appendChild(btn('New patient', 'warn', function () { newQuiz(); update(); }));
  }
  function posText(p) { return p === 0 ? 'Primary' : Math.abs(p) + '° ' + (p > 0 ? 'abducted' : 'adducted'); }
  var cT = null;
  function contract() { clearTimeout(cT); var t0 = performance.now(); S.onFrame(function (now) { if (st.mode !== 'act') return false; var k = (now - t0) / 1800; if (k > 1) { st.contract = 0; update(); return false; } st.contract = 18 * Math.sin(Math.PI * Math.min(1, k)); setEyeOnly(); return true; }); S.render(); }
  function setEyeOnly() { var n = M.axisOf(st.mus), Rc = [n[0] * st.contract * D2R, n[1] * st.contract * D2R, n[2] * st.contract * D2R]; setEye('R', qToVec(qmul(M.qAxis(Rc), M.qAxis([0, st.pos * D2R, 0])))); }

  function newQuiz() { var prev = st.quiz && st.quiz.code, code; do { code = M.PARKS[Math.floor(Math.random() * 8)]; } while (code === prev); st.quiz = { code: code, log: {}, ans: null, res: null }; st.gh = 0; st.gv = 0; st.tilt = 0; }
  function check(code) {
    var Q = st.quiz, ok = code === Q.code, w = M.parksWeak(Q.code), fix = Q.code[0] === 'R' ? 'L' : 'R';
    var V = function (h, t) { return M.binocular(h, 0, t, w, fix).dev.V; };
    var p = V(0, 0), hy = p > 0 ? 'right' : 'left', gz = Math.abs(V(25, 0)) > Math.abs(V(-25, 0)) ? 'right' : 'left', tl = Math.abs(V(0, 30)) > Math.abs(V(0, -30)) ? 'right' : 'left';
    var name = (Q.code[0] === 'R' ? 'right ' : 'left ') + M.MUS[Q.code.slice(1)].name.toLowerCase();
    var txt = 'Step 1: ' + hy + ' hypertropia, so the weak muscle is a depressor of the ' + hy + ' eye or an elevator of the other eye (4 muscles). Step 2: worse looking ' + gz + ' (2 muscles left). Step 3: worse on tilting to the ' + tl + ' shoulder: <b>' + name + '</b>.';
    var d = el('div', { 'class': 'ss-fb ' + (ok ? 'ok' : 'no') }, (ok ? '<b>Correct.</b> ' : '<b>Not this one.</b> ') + txt);
    return d;
  }

  /* ---------- Hess chart from the model ---------- */
  function drawHess(weak) {
    var x = hessCv.getContext('2d'), W = 640, H = 330; x.clearRect(0, 0, W, H);
    [['L', 'Left eye (right eye fixing)', 20], ['R', 'Right eye (left eye fixing)', 330]].forEach(function (ch) {
      var eye = ch[0], ox = ch[2], cx = ox + 145, cy = 175, sc = 3.6, fix = eye === 'R' ? 'L' : 'R';
      x.fillStyle = '#1b2a3a'; x.font = 'bold 14px system-ui,sans-serif'; x.fillText(ch[1], ox, 22);
      x.strokeStyle = '#d5e3f3'; x.lineWidth = 1; for (var i = -4; i <= 4; i++) { x.beginPath(); x.moveTo(cx + i * 7.5 * sc, cy - 30 * sc); x.lineTo(cx + i * 7.5 * sc, cy + 30 * sc); x.stroke(); x.beginPath(); x.moveTo(cx - 30 * sc, cy + i * 7.5 * sc); x.lineTo(cx + 30 * sc, cy + i * 7.5 * sc); x.stroke(); }
      x.save(); x.beginPath(); x.rect(cx - 36 * sc, cy - 36 * sc, 72 * sc, 72 * sc); x.clip();
      function pos(h, v) { var b = M.binocular(h, v, 0, weak, fix), gzz = eye === 'R' ? b.dev.gR : b.dev.gL; return [cx - gzz[0] * sc, cy - gzz[1] * sc]; } // world +x = patient's left; the chart is drawn as the patient sees it
      [[15, '#1D4E89', []], [30, '#7a8a9c', [5, 4]]].forEach(function (f) { var a = f[0], P = [[-a, a], [0, a], [a, a], [a, 0], [a, -a], [0, -a], [-a, -a], [-a, 0]];
        // target grid (where the eye should be)
        x.setLineDash([2, 3]); x.strokeStyle = '#c3cfdc'; x.beginPath(); P.forEach(function (p, i) { var X = cx + p[0] * sc, Y = cy - p[1] * sc; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.stroke();
        x.setLineDash(f[2]); x.strokeStyle = f[1]; x.lineWidth = 2; x.beginPath(); P.forEach(function (p, i) { var q = pos(p[0], p[1]); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); x.closePath(); x.stroke(); x.setLineDash([]);
        x.fillStyle = f[1]; P.forEach(function (p) { var q = pos(p[0], p[1]); x.beginPath(); x.arc(q[0], q[1], 3, 0, 6.283); x.fill(); }); });
      var c0 = pos(0, 0); x.fillStyle = '#C62828'; x.beginPath(); x.arc(c0[0], c0[1], 4, 0, 6.283); x.fill(); x.restore();
      x.fillStyle = '#5f6b7a'; x.font = '12px system-ui,sans-serif'; x.fillText('patient’s left', ox, H - 8); x.fillText('patient’s right', ox + 205, H - 8);
    });
  }

  /* ---------- teaching helpers ---------- */
  var GAZE = { '-1,1': 'up and left', '0,1': 'up', '1,1': 'up and right', '-1,0': 'to the left', '0,0': 'straight ahead', '1,0': 'to the right', '-1,-1': 'down and left', '0,-1': 'down', '1,-1': 'down and right' };
  function worstKey() { return heat().best; }
  function worstText(weak) { var k = worstKey(), ms = []; for (var e in weak) for (var m in weak[e]) ms.push(mName(e, m));
    return 'The deviation is largest looking ' + GAZE[k] + ' (the patient’s own directions). That is the direction the weak muscle' + (ms.length > 1 ? 's pull' : ' pulls') + ' the eye: when it is weak, the eye lags most there and the double vision is worst. Move the target there and watch the weak muscle light up.'; }
  function legend(weak) { var d = el('div', { 'class': 'ss-fb info' }), ws = [], h = '';
    for (var k in weak) for (var m in weak[k]) ws.push([k, m]);
    var dot = function (r) { return '<span style="color:' + RHEX[r] + '">■</span> '; };
    if (ws.length === 1) { var k = ws[0][0], m = ws[0][1], o = other(k);
      h = dot('weak') + '<b>Weak: ' + mName(k, m) + '</b>, supplied by the ' + M.MUS[m].nerve.replace(' (', ', ').replace(')', '') + '; drawn thin and slack.<br>'
        + dot('ant') + '<b>Antagonist: ' + mName(k, ANT[m]) + '.</b> Same eye, opposite pull. Normally it relaxes as the other muscle contracts (Sherrington’s law); now nothing balances it, so it turns the eye its own way, and in a long-standing palsy it can tighten (contracture).<br>'
        + dot('yoke') + '<b>Yoke: ' + mName(o, YOKE[m]) + '.</b> Other eye, same direction of gaze. When the weak eye fixes, the brain sends extra drive to the weak muscle and the same extra drive to its yoke, which overacts (Hering’s law). ' + (st.mode === 'guess' ? '' : st.fix === k ? '<b>Now the weak eye is fixing:</b> see the larger, secondary deviation.' : 'Switch the fixing eye to the ' + eyeName(k) + ' eye to see it.'); }
    else { var e = ws[0][0]; h = dot('weak') + '<b>Weak:</b> ' + ws.map(function (w) { return M.MUS[w[1]].name.toLowerCase(); }).join(', ') + ' of the ' + eyeName(e) + ' eye.<br>' + dot('ant') + '<b>Antagonists</b> that still work pull the eye their way: in a complete third nerve palsy the lateral rectus and superior oblique leave the eye down and out.<br>' + dot('yoke') + '<b>Yokes</b> in the other eye overact when the weak eye fixes (Hering’s law).'; }
    d.innerHTML = h + '<br><span style="color:#6ee787">- - -</span> Dashed green line: where the deviating eye should point. The gap to its yellow line is the deviation.'; return d; }
  /* H test: the target sweeps through the nine gazes */
  var HPATH = [[0, 0], [1, 0], [1, 1], [1, -1], [1, 0], [0, 0], [-1, 0], [-1, 1], [-1, -1], [-1, 0], [0, 0]];
  function playBtn() { return btn(st.playing ? 'Stop' : 'Play the H test', '', function () { if (st.playing) { st.playing = false; return; } playH(); }, st.playing); }
  function playH() { st.playing = true; panel(); var t0 = performance.now(), seg = 700;
    S.onFrame(function (now) { if (!st.playing || (st.mode !== 'palsy' && st.mode !== 'guess')) { st.playing = false; update(); return false; }
      var k = (now - t0) / seg, i = Math.floor(k); if (i >= HPATH.length - 1) { st.playing = false; st.gh = 0; st.gv = 0; update(); return false; }
      var f = k - i, e = f * f * (3 - 2 * f), a = HPATH[i], b = HPATH[i + 1]; st.gh = 25 * (a[0] + (b[0] - a[0]) * e); st.gv = 20 * (a[1] + (b[1] - a[1]) * e); place(); return true; });
    S.render(); }
  /* spot the weak muscle: one muscle of one eye is weak, colours hidden; pick it on the model or from the list */
  var GPOOL = []; ['R', 'L'].forEach(function (k) { M.ORDER.forEach(function (m) { GPOOL.push(k + m); }); });
  function guessWeak(code) { var w = { R: {}, L: {} }, m = code.slice(1); w[code[0]][m] = (m === 'LR' || m === 'MR') ? 0.6 : 0.45; return w; }
  function newGuess() { var prev = st.guess && st.guess.code, code; do { code = GPOOL[Math.floor(Math.random() * GPOOL.length)]; } while (code === prev); st.guess = { code: code, sel: null, done: false }; curSel = null; st.gh = 0; st.gv = 0; st.tilt = 0; }
  function selectGuess(k, m) { if (st.mode !== 'guess' || st.guess.done) return; st.guess.sel = k + m; curSel = [k, m]; update(); }
  function guessPanel() { var G = st.guess;
    pan.appendChild(el('div', { 'class': 'ss-case' }, '<b>Spot the weak muscle.</b> One muscle of one eye is weak and the colours are hidden. Move the target (or press <b>Play the H test</b>) and watch which eye lags, and in which direction. Then tap the muscle you think is weak on the model, or pick it below, and check.'));
    var r0 = el('div', { 'class': 'ss-row' }); r0.appendChild(playBtn()); pan.appendChild(r0);
    pan.appendChild(grid(function (h, v) { st.gh = h * 25; st.gv = v * 20; update(); }, [Math.sign(st.gh), Math.sign(st.gv)], G.done ? heat() : null));
    pan.appendChild(el('div', { 'class': 'ss-fb info' }, '<b>Cover test here:</b> ' + devText(st.dev, true)));
    ['R', 'L'].forEach(function (k) { var r = el('div', { 'class': 'ss-row' }); r.appendChild(el('label', null, eyeName(k)[0].toUpperCase() + eyeName(k).slice(1) + ' eye'));
      M.ORDER.forEach(function (m) { var b = btn(m, '', function () { selectGuess(k, m); }, G.sel === k + m); b.title = M.MUS[m].name; if (G.done) b.disabled = true; r.appendChild(b); }); pan.appendChild(r); });
    if (!G.done) { var cb = btn('Check', 'pri', function () { if (!G.sel) return; G.done = true; st.score[1]++; if (G.sel === G.code) st.score[0]++; curSel = null; update(); }); if (!G.sel) cb.disabled = true; pan.appendChild(cb); }
    else { var k = G.code[0], m = G.code.slice(1), ok = G.sel === G.code, w = guessWeak(G.code);
      pan.appendChild(el('div', { 'class': 'ss-fb ' + (ok ? 'ok' : 'no') }, (ok ? '<b>Correct.</b> ' : '<b>Not quite:</b> you picked the ' + mName(G.sel[0], G.sel.slice(1)) + '. ') + 'The <b>' + mName(k, m) + '</b> is weak. ' + worstText(w).replace(' Move the target there and watch the weak muscle light up.', '') + ' Now coloured: red weak, amber its antagonist, orange its yoke.'));
      pan.appendChild(legend(w)); }
    pan.appendChild(el('p', { 'class': 'ss-meta' }, 'Score: ' + st.score[0] + ' of ' + st.score[1]));
    pan.appendChild(btn('New patient', 'warn', function () { newGuess(); update(); })); }
  // tap a muscle on the model (a short tap, not a drag)
  var ray = new Raycaster(), pd = null;
  S.renderer.domElement.addEventListener('pointerdown', function (e) { pd = [e.clientX, e.clientY, performance.now()]; });
  S.renderer.domElement.addEventListener('pointerup', function (e) { if (!pd || st.mode !== 'guess' || st.guess.done) return; var dx = e.clientX - pd[0], dy = e.clientY - pd[1]; if (dx * dx + dy * dy > 64 || performance.now() - pd[2] > 600) return;
    var rc = S.renderer.domElement.getBoundingClientRect(); ray.setFromCamera(new Vector2((e.clientX - rc.left) / rc.width * 2 - 1, -(e.clientY - rc.top) / rc.height * 2 + 1), S.camera);
    var objs = []; ['R', 'L'].forEach(function (k) { M.ORDER.forEach(function (m) { objs.push(EYES[k].mus[m].mesh); }); objs.push(EYES[k].so); });
    var hit = ray.intersectObjects(objs, false)[0]; if (hit) selectGuess(hit.object.userData.k, hit.object.userData.m); });

  /* ---------- views ---------- */
  S.viewBtn('Facing the patient', function () { S.fly([0, 10, 205], [0, 0, -6]); });
  S.viewBtn('From above', function () { S.fly([-31, 112, 22], [-31, 0, -8]); });
  S.viewBtn('Right orbit, side', function () { S.fly([-120, 12, 0], [-31, 0, -10]); });
  var lb = S.viewBtn('Labels', function () { S.labels(!S.labels()); lb.setAttribute('aria-pressed', S.labels() ? 'true' : 'false'); }, false);
  S.onFrame(function () { S.hud.textContent = st.mode === 'act' ? 'Right eye: ' + M.MUS[st.mus].name.toLowerCase() : st.mode === 'parks' ? 'Three-step test: muscles not coloured' : st.mode === 'guess' ? (st.guess.done ? 'Answer: ' + mName(st.guess.code[0], st.guess.code.slice(1)) + ' is weak' : 'Spot the weak muscle: colours hidden') : M.CONDITIONS[st.cond].t; return false; });
  setMode('act');
  return { state: function () { return st; }, setMode: setMode, update: update };
}
