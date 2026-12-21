/* Extraocular muscle model for the 3D EOM simulator. Teaching model, not a physiological one.
   Each eye has its own frame: +x temporal, +y up, +z forward (visual axis in primary), globe centre at 0, radius 12 mm.
   A muscle rotates the eye about the axis perpendicular to the plane through the globe centre, its insertion and
   its (functional) origin: the annulus for the recti, the trochlea for the superior oblique, the orbital floor for the
   inferior oblique. Insertions move with the eye, so the actions change with gaze, which is the point of the lesson. */
export var R0 = 12;
function nrm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function sc(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
var D2R = Math.PI / 180;
function sph(deg, dir) { var a = deg * D2R; return [dir[0] * Math.sin(a) * R0, dir[1] * Math.sin(a) * R0, Math.cos(a) * R0]; }
// insertions: angle from the corneal apex = limbus (28.6 deg) + spiral of Tillaux distance / radius
export var MUS = {
  MR: { name: 'Medial rectus', nerve: 'third nerve (inferior division)', ins: sph(55, [-1, 0]), org: [-17, 0, -34], col: 0xd9534f },
  LR: { name: 'Lateral rectus', nerve: 'sixth nerve', ins: sph(61.6, [1, 0]), org: [-13, 0, -35], col: 0x2e8bd6 },
  SR: { name: 'Superior rectus', nerve: 'third nerve (superior division)', ins: sph(65.4, [0, 1]), org: [-15, 1.5, -35], col: 0x3fae5a },
  IR: { name: 'Inferior rectus', nerve: 'third nerve (inferior division)', ins: sph(59.6, [0, -1]), org: [-15, -1.5, -35], col: 0xe08a1e },
  SO: { name: 'Superior oblique', nerve: 'fourth nerve', ins: sc(nrm([0.45, 0.6, -0.66]), R0), org: [-14, 12, 6], col: 0x9b59b6, apex: [-16, 3, -34] },
  IO: { name: 'Inferior oblique', nerve: 'third nerve (inferior division)', ins: sc(nrm([0.6, -0.15, -0.78]), R0), org: [-12, -13, 6], col: 0xe0c21e }
};
export var ORDER = ['MR', 'LR', 'SR', 'IR', 'SO', 'IO'];
var PAIRS = [['LR', 'MR'], ['SR', 'IR'], ['SO', 'IO']];

/* minimal quaternions [x,y,z,w] */
export function qAxis(v) { var a = Math.hypot(v[0], v[1], v[2]); if (a < 1e-9) return [0, 0, 0, 1]; var s = Math.sin(a / 2) / a; return [v[0] * s, v[1] * s, v[2] * s, Math.cos(a / 2)]; }
export function qRot(q, v) { var x = q[0], y = q[1], z = q[2], w = q[3]; var ix = w * v[0] + y * v[2] - z * v[1], iy = w * v[1] + z * v[0] - x * v[2], iz = w * v[2] + x * v[1] - y * v[0], iw = -x * v[0] - y * v[1] - z * v[2];
  return [ix * w + iw * -x + iy * -z - iz * -y, iy * w + iw * -y + iz * -x - ix * -z, iz * w + iw * -z + ix * -y - iy * -x]; }

/* axis of rotation (unit vector) for muscle m with the eye at orientation q */
// Classical teaching model: each muscle's plane (and so its axis) stays fixed in the orbit as the eye turns
// (the muscle pulleys hold the path of the muscle). The same muscle therefore elevates, depresses or twists the eye
// by different amounts in different gazes, because the eye's own axes move relative to that fixed axis.
var AX = {}; export function axisOf(m) { return AX[m] || (AX[m] = nrm(cross(MUS[m].ins, MUS[m].org))); }
/* share of a muscle's action: elevation(+)/depression, intorsion(+)/extorsion, abduction(+)/adduction */
export function actions(m, q) { q = q || [0, 0, 0, 1]; var n = axisOf(m); return { elev: -dot(n, qRot(q, [1, 0, 0])), tors: dot(n, qRot(q, [0, 0, 1])), abd: dot(n, qRot(q, [0, 1, 0])) }; }

function det3(c) { return dot(c[0], cross(c[1], c[2])); }
function solve3(c, b) { var d = det3(c); if (Math.abs(d) < 1e-9) return [0, 0, 0]; return [det3([b, c[1], c[2]]) / d, det3([c[0], b, c[2]]) / d, det3([c[0], c[1], b]) / d]; }
/* split a required rotation vector (radians, eye frame) into pair activations; positive = first muscle of the pair */
function decompose(R, q) {
  var sg = [1, 1, 1], a = [0, 0, 0];
  for (var it = 0; it < 4; it++) {
    var cols = PAIRS.map(function (p, j) { return sg[j] >= 0 ? axisOf(p[0], q) : sc(axisOf(p[1], q), -1); });
    a = solve3(cols, R); var ch = false; for (var j = 0; j < 3; j++) { var s = a[j] >= 0 ? 1 : -1; if (s !== sg[j]) { sg[j] = s; ch = true; } } if (!ch) break;
  }
  return a;
}
function activeMuscle(j, aj) { return aj >= 0 ? PAIRS[j][0] : PAIRS[j][1]; }
function rotFromCommands(c, q, weak) { // rotation produced by pair commands c in an eye with weaknesses weak{m: 0..1}
  var r = [0, 0, 0];
  for (var j = 0; j < 3; j++) { var m = activeMuscle(j, c[j]), g = 1 - (weak[m] || 0); r = add(r, sc(axisOf(m, q), Math.abs(c[j]) * g)); }
  return r;
}
function drift(q, weak) { var r = [0, 0, 0]; for (var m in weak) if (weak[m]) r = add(r, sc(axisOf(m, q), -weak[m] * 14 * D2R)); return r; }
// world <-> eye frames: the left eye frame is the world frame (+x = patient's left); the right eye is mirrored in x.
// rotation vectors are axial, so mirroring gives (wx, -wy, -wz).
function toEye(eye, w) { return eye === 'R' ? [w[0], -w[1], -w[2]] : w.slice(); }

/* required world rotation for gaze (h: + = patient's right, v: + = up, degrees) and head tilt (+ = to the right shoulder) */
export function versionVector(h, v, tilt) {
  var t = [Math.sin(-h * D2R) * Math.cos(v * D2R), Math.sin(v * D2R), Math.cos(h * D2R) * Math.cos(v * D2R)]; // gaze direction, world
  var ax = cross([0, 0, 1], t), s = Math.hypot(ax[0], ax[1], ax[2]), ang = Math.asin(Math.min(1, s));
  var r = s > 1e-9 ? sc(ax, ang / s) : [0, 0, 0];
  // ocular counter-roll: about 10 deg of torsion for a 30 deg head tilt (top of the eyes away from the tilt)
  return add(r, [0, 0, -(tilt || 0) * 0.33 * D2R]);
}

/* positions of both eyes. weak = {R:{m:w}, L:{m:w}}; fix = 'R' or 'L'. Returns eye-frame rotation vectors and readouts. */
export function binocular(h, v, tilt, weak, fix) {
  var Vw = versionVector(h, v, tilt), out = {};
  var other = fix === 'R' ? 'L' : 'R';
  // fixing eye: commands needed to reach the target despite its own weakness (more innervation to a weak muscle)
  var Rf = toEye(fix, Vw), qf = qAxis(Rf), wf = weak[fix] || {};
  var c = decompose(add(Rf, sc(drift(qf, wf), -1)), qf);
  for (var j = 0; j < 3; j++) { var g = 1 - (wf[activeMuscle(j, c[j])] || 0); c[j] = c[j] / Math.max(0.05, g); }
  // what a normal eye would do with those commands = the version the brain asked for (Hering's law)
  var intended = rotFromCommands(c, qf, {}); var intW = fix === 'R' ? [intended[0], -intended[1], -intended[2]] : intended;
  var Ro = toEye(other, intW), qo = qAxis(Ro), wo = weak[other] || {};
  var co = decompose(Ro, qo), actualO = add(rotFromCommands(co, qo, wo), drift(qo, wo));
  out[fix] = Rf; out[other] = actualO; out.cmd = {}; out.cmd[fix] = c; out.cmd[other] = co;
  out.dev = readout(out.R, out.L);
  return out;
}
function gaze(eye, R) { var q = qAxis(R), f = qRot(q, [0, 0, 1]), up = qRot(q, [0, 1, 0]); if (eye === 'R') { f = [-f[0], f[1], f[2]]; up = [-up[0], up[1], up[2]]; } return { f: f, up: up, q: q }; }
/* deviations in prism dioptres (horizontal: + = eso; vertical: + = right hyper) and torsion in degrees (+ = intorsion) */
export function readout(RR, RL) {
  var r = gaze('R', RR), l = gaze('L', RL);
  var hr = Math.atan2(r.f[0], r.f[2]), hl = Math.atan2(l.f[0], l.f[2]), vr = Math.asin(r.f[1]), vl = Math.asin(l.f[1]);
  var eso = (hr - hl); // right eye turned towards +x (nasal for the right eye) and left towards -x = convergent
  var tr = torsion(RR), tl = torsion(RL);
  return { H: 100 * Math.tan(eso), V: 100 * Math.tan(vr - vl), TR: tr, TL: tl, gR: [hr / D2R, vr / D2R], gL: [hl / D2R, vl / D2R] };
}
function torsion(R) { // torsion about the line of sight, eye frame: + = intorsion
  var q = qAxis(R), f = qRot(q, [0, 0, 1]), up = qRot(q, [0, 1, 0]);
  // reference "up" without torsion: Listing-free approximation, world up projected perpendicular to the line of sight
  var ref = add([0, 1, 0], sc(f, -f[1])), l = Math.hypot(ref[0], ref[1], ref[2]); ref = sc(ref, 1 / l);
  var s = dot(cross(ref, up), f), c = dot(ref, up); return Math.atan2(s, c) / D2R;
}

export var CONDITIONS = [
  { k: 'none', t: 'Normal', w: {} },
  { k: 'r6', t: 'Right sixth nerve palsy', w: { R: { LR: 0.6 } }, h: 'Esotropia, worse looking right; the right eye cannot abduct past the midline. Face turn to the right.' },
  { k: 'l6', t: 'Left sixth nerve palsy', w: { L: { LR: 0.6 } }, h: 'Esotropia, worse looking left. Face turn to the left.' },
  { k: 'r4', t: 'Right fourth nerve palsy', w: { R: { SO: 0.45 } }, h: 'Right hypertropia, worse looking left and down, and on tilting the head to the right (Bielschowsky). Head tilt to the left; excyclotorsion.' },
  { k: 'l4', t: 'Left fourth nerve palsy', w: { L: { SO: 0.45 } }, h: 'Left hypertropia, worse looking right and down, and on tilting to the left. Head tilt to the right.' },
  { k: 'r3', t: 'Right third nerve palsy (complete)', w: { R: { MR: 0.65, SR: 0.65, IR: 0.65, IO: 0.65 } }, h: 'The right eye rests down and out (the lateral rectus and superior oblique are unopposed). Also ptosis, and a dilated pupil when the pupil fibres are involved: an urgent sign of an aneurysm until proved otherwise.', pupil: 'R' },
  { k: 'r3s', t: 'Right third nerve, superior division', w: { R: { SR: 0.6 } }, h: 'Weak elevation, worst looking up and right, with ptosis (levator). The pupil is spared.' },
  { k: 'r3i', t: 'Right third nerve, inferior division', w: { R: { MR: 0.65, IR: 0.65, IO: 0.65 } }, h: 'Weak adduction, depression and elevation in adduction; the pupil is often dilated (the parasympathetic fibres travel with the inferior division).', pupil: 'R' }
];
/* single cyclovertical muscles for the three-step quiz */
export var PARKS = ['RSO', 'RIR', 'RSR', 'RIO', 'LSO', 'LIR', 'LSR', 'LIO'];
export function parksWeak(code) { var w = { R: {}, L: {} }; w[code[0]][code.slice(1)] = 0.45; return w; }
