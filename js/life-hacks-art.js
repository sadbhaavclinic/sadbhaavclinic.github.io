/* Daily Life Hacks: drawings and the small player (Jan 2027). Original drawings and code, no outside pictures.
   A scene is one line of text (see _dev/work/life-hacks/README.txt): "room> key@60,40|30:160,90,.7; tick@200,60#40-97".
   Each picture is drawn once; a frame only changes transform and opacity, and only for pictures on the screen. */
var LH = (function () {
'use strict';
var K = '#1B1A3B', W = '#fff', C = { red: '#EF3E36', blue: '#1D7BD8', green: '#16A45C', gold: '#FFB703', pink: '#EC2C82', orange: '#FF7A1A', black: '#3A3A55', white: '#fff', clear: '#DDF3FA', dal: '#F2B632', sky: '#8ED8F8', skin: '#C98A5E', wood: '#B5692F', steel: '#C9D3DF', lilac: '#9C6ADE' };
function r(x, y, w, h, q, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + q + '" fill="' + f + '"/>'; }
function c(x, y, q, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"/>'; }
function e(x, y, a, b, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"/>'; }
function p(d, f) { return '<path d="' + d + '" fill="' + f + '"/>'; }
function l(d, s, w) { return '<path d="' + d + '" fill="none"' + (s ? ' stroke="' + s + '"' : '') + (w ? ' stroke-width="' + w + '"' : '') + '/>'; }
function n(s) { return '<g stroke="none">' + s + '</g>'; }
function t(x, y, s, v, f) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" fill="' + (f || K) + '" stroke="none" text-anchor="middle" font-weight="800">' + v + '</text>'; }
function g(tr, s) { return '<g transform="' + tr + '">' + s + '</g>'; }
function col(a, d) { return C[a] || d; }
function wheel(x, y, q) { return c(x, y, q, '#2B2B40') + c(x, y, q * .45, '#DDE4EC'); }
/* people: head about 24 wide, feet at y 45 */
function person(shirt, legs, hair, extra) {
  return p('M-13 22L-11 45H-2L0 26L2 45H11L13 22Z', legs) + p('M-16 24V-2Q-16-13-4-13H4Q16-13 16-2V24Z', shirt) + l('M-16-2L-22 18M16-2L22 18', K, 9) + l('M-16-2L-22 18M16-2L22 18', C.skin, 4) + c(0, -28, 14, C.skin) + hair + n(c(-5, -27, 1.9, K) + c(5, -27, 1.9, K)) + l('M-5-21Q0-17 5-21', K, 2) + (extra || '');
}
var FACE = {
  happy: ['', 'M-12 6Q0 20 12 6'], sad: ['', 'M-10 13Q0 3 10 13'], plain: ['', 'M-8 10H8'], grin: ['', ''], sick: ['', 'M-10 10Q-5 5 0 10T10 10'], think: ['', 'M-6 11Q0 8 8 9'], calm: ['shut', 'M-9 7Q0 15 9 7'], sleepy: ['shut', 'M-5 11H5'], droop: ['', 'M-12 5Q0 9 11 16']
};
function face(a) {
  var f = FACE[a] || FACE.happy, sk = a === 'sick' ? '#A9C07A' : C.skin;
  return c(0, 0, 30, sk) + p('M-30-2C-34-40 34-40 30-2C22-14 12-20 0-20S-22-14-30-2Z', '#2A1A14') +
    (f[0] ? l('M-16-3Q-10 3-5-3M5-3Q10 3 16-3', K, 3) : n(c(-10, -3, 3.6, K) + (a === 'droop' ? '' : c(10, -3, 3.6, K))) + (a === 'droop' ? l('M5 1H15', K, 3) : '')) + (a === 'grin' ? p('M-12 6Q0 24 12 6Z', W) : l(f[1], K, 3)) + (a === 'sad' ? n(p('M16 3q5 8 0 11q-5-3 0-11', '#4BB4EE')) : '');
}
function carBody(f) { return p('M-48 14V0Q-46-7-36-8L-24-26Q-21-30-14-30H14Q20-30 24-25L36-8Q48-6 48 4V14Z', f) + p('M-20-24L-29-8H-3V-24ZM3-24V-8H29L19-24Z', '#C9EEFB') + n(c(44, 1, 3.5, '#FFF3B0') + c(-45, 2, 3, '#B3151B')) + wheel(-27, 15, 11) + wheel(27, 15, 11); }
function shirt(f) { return p('M-13-24L-32-12L-25 2L-17-3V26H17V-3L25 2L32-12L13-24Q0-14-13-24Z', f) + l('M0-16V24', K, 2); }
function bag(f) { return l('M-10-24V-31H10V-24', K, 4) + r(-24, -25, 48, 50, 10, f) + r(-16, 0, 32, 18, 5, 'rgba(255,255,255,.35)') + l('M-24-8H24', K, 2); }
function bottle(f) { return r(-6, -32, 12, 9, 2, K) + p('M-7-23H7Q13-18 13-10V28H-13V-10Q-13-18-7-23Z', f) + n(r(-13, -2, 26, 14, 0, 'rgba(255,255,255,.55)')); }
function scooter() { return p('M-40 8Q-40-10-20-10H2L14 14H22L26-26', 'none') + p('M-42 10Q-40-12-18-12H0Q4 12 24 12L30 18H-10Q-14 2-28 2Q-38 4-42 10Z', '#12B5A6') + r(-32, -18, 34, 8, 4, '#3A2A2A') + l('M24 14L27-28L16-32', K, 6) + c(30, -22, 5, '#FFF3B0') + wheel(-28, 20, 12) + wheel(36, 20, 12); }
function calendar(a) { return r(-26, -22, 52, 48, 5, W) + r(-26, -22, 52, 15, 5, C.red) + l('M-13-28V-17M13-28V-17', K, 4) + t(0, 18, a && a.length > 1 ? 20 : 24, a || ''); }
function glasses() { return c(-17, 0, 13, 'rgba(190,235,250,.75)') + c(17, 0, 13, 'rgba(190,235,250,.75)') + l('M-4-2Q0-6 4-2M-30-3L-36-8M30-3L36-8', K, 4); }
function gas() { return r(-44, -12, 88, 24, 5, C.steel) + n(c(-20, 2, 5, K) + c(20, 2, 5, K)) + l('M-20-18H20M-12-18V-12M12-18V-12', K, 4); }
function socks(f) { return g('translate(-9 0) rotate(8)', p('M-8-22H6V4L-6 20Q-16 20-16 11L-8 2Z', f)) + g('translate(13 2) rotate(8)', p('M-8-22H6V4L-6 20Q-16 20-16 11L-8 2Z', f)); }
var S = {
  man: function () { return person(C.blue, '#33406B', p('M-15-29Q-15-46 1-45Q16-45 15-29Q8-38-4-37Q-12-36-15-29Z', '#2A1A14')); },
  woman: function () { return person(C.pink, '#7A2CB8', p('M-15-20Q-20-46 0-46Q20-46 15-20L12-32Q0-40-12-32Z', '#2A1A14') + n(c(0, -34, 2, C.red))); },
  child: function () { return g('translate(0 8) scale(.8)', person(C.gold, C.green, p('M-15-28Q-16-45 0-45Q16-45 15-28Q0-40-15-28Z', '#2A1A14'))); },
  elder: function () { return person('#F4E3C1', '#E9E2D0', p('M-15-28Q-16-44 0-44Q16-44 15-28Q8-37 0-37T-15-28Z', '#EDEDF2') + l('M-8-27a4 4 0 1 0 .1 0M8-27a4 4 0 1 0 .1 0M-4-27H4', K, 1.6)) + l('M26 45V8Q26 0 18 3', K, 4); },
  police: function () { return person('#C9A15A', '#8A6A33', p('M-17-33Q-16-48 0-48T17-33L20-30H-17Z', '#5A3E1B')); },
  people: function () { return g('translate(-22 2) scale(.8)', S.woman()) + g('translate(22 2) scale(.8)', S.man()); },
  bent: function () { return p('M-10 42L-8 8H6L8 42Z', '#33406B') + p('M-8 12Q-14-8 6-16L44-8L42 6L10 6L6 14Z', C.red) + c(52, 2, 12, C.skin) + l('M32 0L50 30', K, 7); },
  squat: function () { return p('M-16 42L-20 20L6 14L10 42Z', '#33406B') + p('M-18 20V-8Q-16-18-4-18H2Q12-16 12-6V20Z', C.blue) + c(0, -31, 13, C.skin) + l('M10-4L42 12', K, 7); },
  face: face,
  hand: function () { return p('M-12 26V6L-20-4Q-22-12-14-10L-9-5V-24Q-5-30-1-24V-8V-27Q4-32 8-26V-7V-22Q13-27 16-21V8Q16 18 11 26Z', C.skin) + l('M-1-24V-6M8-24V-6', K, 2); },
  finger: function () { return p('M-16 26V-10Q-16-28 0-28T16-10V26Z', C.skin) + l('M-9 14V-8Q-8-20 0-20T9-8V14M-3 18V-7Q-2-12 0-12T3-7V18', '#7A4526', 2.4); },
  finger2: function () { return p('M-30 14Q-34 6-24 2L-2-7Q6-7 4 1L-16 14Z', C.skin); },
  foot: function () { return p('M-14-26H6V0L32 8Q38 20 28 20H-14Z', C.skin) + l('M-14-14H6', C.blue, 8); },
  eye: function () { return p('M-32 0Q0-30 32 0Q0 30-32 0Z', W) + c(0, 0, 13, '#7A4A24') + n(c(0, 0, 6, K) + c(4, -4, 2.6, W)); },
  eyeshut: function () { return p('M-32 0Q0-30 32 0Q0 14-32 0Z', C.skin) + l('M-20 6L-24 13M-8 9L-9 17M8 9L9 17M20 6L24 13', K, 3); },
  eyes: function () { return e(-13, 0, 12, 15, W) + e(13, 0, 12, 15, W) + n(c(-10, 2, 6, K) + c(16, 2, 6, K)); },
  tooth: function () { return p('M-17-14Q-15-25-4-20Q0-18 4-20Q15-25 17-14Q18-2 11 6L8 25Q4 29 1 12H-1Q-4 29-8 25L-11 6Q-18-2-17-14Z', W); },
  heart: function () { return p('M0 18C-34-4-18-26 0-10C18-26 34-4 0 18Z', C.pink); },
  tick: function () { return c(0, 0, 15, C.green) + l('M-7 0L-2 6L8-6', W, 5); },
  cross: function () { return c(0, 0, 15, C.red) + l('M-6-6L6 6M6-6L-6 6', W, 5); },
  cross24: function () { return r(-22, -20, 44, 40, 5, W) + n(r(-5, -14, 10, 28, 0, C.red) + r(-14, -5, 28, 10, 0, C.red)); },
  stop: function () { return p('M-9-22H9L22-9V9L9 22H-9L-22 9V-9Z', C.red) + n(r(-13, -4, 26, 8, 2, W)); },
  ask: function () { return c(0, 0, 16, C.gold) + t(0, 9, 26, '?'); },
  arrow: function () { return p('M-22-6H4V-17L24 0L4 17V6H-22Z', C.gold); },
  spark: function () { return n(p('M0-24L5-6L23 0L5 6L0 24L-5 6L-23 0L-5-6Z', '#FFD60A') + p('M24-26L26-19L33-17L26-15L24-8L22-15L15-17L22-19Z', W)); },
  flash: function () { return n(p('M0-46L9-16L38-32L20-5L48 6L18 12L26 42L2 20L-20 42L-16 12L-48 8L-20-5L-38-30L-9-16Z', '#FFF7C2')); },
  shine: function () { return l('M0-26V-14M-22-16L-13-7M22-16L13-7M-30 4H-18M30 4H18', '#FFE45C', 5); },
  zap: function () { return p('M6-26L-16 4H-2L-8 26L16-6H2Z', '#FFD60A'); },
  zzz: function () { return t(-14, 12, 20, 'Z', '#5E4BD8') + t(4, 2, 26, 'Z', '#5E4BD8') + t(24, -12, 32, 'Z', '#5E4BD8'); },
  say: function (a) { var w = a.length * 11 + 18; return r(-w / 2, -15, w, 30, 8, '#FFF3B0') + t(0, 7, 20, a); },
  tag: function (a) { var w = Math.max(30, a.length * 12 + 12); return r(-w / 2, -15, w, 30, 15, C.gold) + t(0, 7, 20, a); },
  dot: function (a) { return c(0, 0, 8, col(a, C.red)); },
  note: function (a) { return p('M-22-28H14L24-18V28H-22Z', W) + (a ? t(0, 10, 24, a) : l('M-13-12H13M-13 0H13M-13 12H6', '#8F9BB8', 3)); },
  list: function () { return r(-20, -27, 40, 54, 4, W) + n(c(-11, -14, 3, C.red) + c(-11, 0, 3, C.green) + c(-11, 14, 3, C.blue)) + l('M-3-14H13M-3 0H13M-3 14H8', '#8F9BB8', 3); },
  speech: function (a) {
    var i = { lock: g('scale(.62)', S.lock()), call: g('scale(1)', p('M-10-10Q-4-14-2-6L-5-2Q-1 6 5 6L9 2Q16 5 11 11Q2 16-7 5T-10-10Z', C.green)), name: l('M-16-4H16M-16 6H6', K, 4), heart: g('scale(.7)', S.heart()), wave: l('M-16-3V3M-8-9V9M0-5V5M8-11V11M16-4V4', C.pink, 4) }[a] || t(0, 10, 28, a);
    return p('M-28-22H28Q34-22 34-16V14Q34 20 28 20H-8L-20 33L-18 20H-28Q-34 20-34 14V-16Q-34-22-28-22Z', W) + i;
  },
  phone: function () { return r(-18, -32, 36, 64, 7, '#2A2A44') + n(r(-14, -26, 28, 50, 2, '#BEEBFF') + c(0, 28, 1.8, W)); },
  purse: function () { return r(-26, -18, 52, 36, 7, '#A4502A') + p('M-26-6H8Q16-6 16 1T8 8H-26Z', '#C96A3A') + c(7, 1, 3.5, C.gold); },
  key: function () { return p('M-9-5H30V4H25V11H18V4H12V9H6V4H-9Z', C.gold) + c(-18, 0, 13, C.gold) + c(-20, 0, 4.5, W); },
  glasses: glasses,
  'case': function () { return p('M-30 0Q-30-18-10-18H10Q30-18 30 0Z', '#7A2CB8') + p('M-30 2H30Q28 18 10 18H-10Q-28 18-30 2Z', '#9C6ADE') + c(0, 1, 3, C.gold); },
  umbrella: function () { return l('M0-20V26Q0 34 8 32', K, 4) + p('M-34-4Q-28-32 0-32T34-4Q26-12 17-4Q8-12 0-4Q-8-12-17-4Q-26-12-34-4Z', C.pink); },
  bag: function (a) { return bag(col(a, C.orange)); },
  suitcase: function (a) { var f = col(a, C.blue); return l('M-8-24V-36H8V-24', K, 4) + r(-24, -25, 48, 52, 6, f) + l('M-10-20V22M10-20V22', 'rgba(255,255,255,.5)', 3) + c(-15, 31, 4, K) + c(15, 31, 4, K); },
  tote: function () { return l('M-10-22Q-10-36 0-36T10-22', K, 3) + p('M-22-22H22L26 28H-26Z', '#FFE9B8') + n(p('M0 16C-16 6-8-6 0 2C8-6 16 6 0 16Z', C.green)); },
  cloth: function () { return p('M-24-10Q-10-18 0-10T24-12L22 12Q8 6-2 13T-24 11Z', C.sky); },
  cloth2: function () { return r(-26, -10, 52, 20, 10, C.red) + c(26, 0, 10, '#FF8A80') + l('M26 0m-5 0a5 5 0 1 0 5-5', K, 2); },
  towel: function () { return p('M-16-26H16V26H-16Z', C.pink) + l('M-16 14H16M-16 20H16', W, 3); },
  shirt: function () { return shirt(C.green); },
  socks: function (a) { return socks(col(a, C.red)); },
  shoes: function () { return p('M-32 12V-10H-18L-2 4Q2 12-2 12Z', C.red) + p('M2 12V-10H16L32 4Q36 12 32 12Z', C.red) + l('M-32 13H-1M2 13H34', W, 4); },
  hanger: function () { return l('M0-8V-14Q0-20 6-19M0-8L-30 8H30Z', K, 4); },
  rope: function () { return l('M-170-4Q0 10 170-4', K, 3); },
  door: function () { return r(-27, -66, 54, 134, 3, '#7B3F1D') + r(-21, -60, 42, 128, 2, '#E0703A') + r(-14, -52, 28, 42, 2, '#F49A5E') + r(-14, 6, 28, 46, 2, '#F49A5E') + c(14, -1, 4, C.gold); },
  lock: function () { return l('M-12-4V-14Q-12-27 0-27T12-14V-4', K, 7) + r(-20, -6, 40, 32, 6, C.gold) + n(c(0, 7, 5, K) + r(-2, 8, 4, 11, 1, K)); },
  mat: function () { return r(-34, -6, 68, 12, 4, '#9E5A2B') + l('M-24-6V6M-8-6V6M8-6V6M24-6V6', C.gold, 3); },
  table: function () { return r(-52, -14, 104, 10, 3, C.wood) + l('M-42-4V26M42-4V26', K, 9) + l('M-42-4V26M42-4V26', C.wood, 4); },
  shelf: function () { return r(-62, -12, 124, 8, 2, C.wood) + r(-62, 34, 124, 8, 2, C.wood) + l('M-60-46V42M60-46V42', K, 7) + l('M-60-46V42M60-46V42', '#8A4B1F', 3); },
  chair: function () { return l('M-18 36V4M18 36V4', K, 6) + r(-22, -34, 8, 44, 3, C.orange) + r(-22, 2, 44, 9, 3, C.orange); },
  sofa: function () { return r(-46, -24, 92, 36, 12, C.lilac) + r(-54, -6, 20, 32, 9, '#B68CEB') + r(34, -6, 20, 32, 9, '#B68CEB') + r(-34, 4, 68, 18, 5, '#B68CEB'); },
  bed: function () { return r(-54, -26, 8, 50, 3, C.wood) + r(-50, 0, 104, 18, 4, W) + r(-46, -12, 26, 14, 6, C.sky) + p('M-16 0Q0-14 20-10T54 0V14H-16Z', C.pink) + l('M52 14V24', K, 6); },
  box: function (a) { return r(-30, -22, 60, 46, 3, '#D9964F') + p('M-30-22L-20-32H20L30-22Z', '#EDB473') + (a ? t(0, 11, 26, a) : l('M0-22V24', '#A8682B', 5)); },
  basket: function () { return p('M-38-12H38L30 24H-30Z', '#E0A04A') + l('M-34 0H34M-32 12H32M-16-12L-12 24M0-12V24M16-12L12 24', '#9C5F1C', 2.5) + l('M-30-12Q0-44 30-12', K, 4); },
  bowl: function () { return p('M-34-8H34Q32 22 12 24H-12Q-32 22-34-8Z', C.orange) + e(0, -8, 34, 7, '#FFD9A8') + l('M-24 6Q0 14 24 6', W, 3); },
  jar: function (a) { var f = col(a, C.red), cl = a === 'clear'; return r(-15, -28, 30, 9, 3, cl ? C.blue : K) + r(-19, -20, 38, 46, 8, cl ? 'rgba(221,243,250,.55)' : W) + (cl ? '' : n(r(-16, a === 'dal' ? 2 : -10, 32, a === 'dal' ? 21 : 33, 6, f))); },
  screw: function () { return p('M-4-6H4L2 16L0 20L-2 16Z', C.steel) + r(-9, -12, 18, 7, 2, '#8F9BB8'); },
  button: function () { return c(0, 0, 11, C.pink) + n(c(-3, -3, 1.7, K) + c(3, -3, 1.7, K) + c(-3, 3, 1.7, K) + c(3, 3, 1.7, K)); },
  battery: function () { return r(-4, -24, 8, 6, 1, K) + r(-12, -19, 24, 40, 4, C.green) + t(0, 9, 22, '+', W); },
  scissors: function () { return l('M-16-22L9 12M16-22L-9 12', K, 8) + l('M-16-22L9 12M16-22L-9 12', C.steel, 4) + c(-12, 19, 8, C.red) + c(12, 19, 8, C.red) + n(c(-12, 19, 3.5, W) + c(12, 19, 3.5, W)); },
  tape: function () { return c(0, 0, 20, C.gold) + c(0, 0, 9, W) + p('M0 20H28V12H16Z', '#FFD76A'); },
  torch: function () { return p('M-12-8L-26-18V18L-12 8Z', C.gold) + r(-13, -8, 40, 16, 3, C.red) + r(0, -11, 9, 5, 2, W); },
  ribbon: function () { return p('M0 0L-22-14V12ZM0 0L22-14V12Z', C.pink) + p('M-4 4L-14 30L-4 26L0 32L4 26L14 30L4 4Z', C.pink) + c(0, 0, 6, '#FF7AB3'); },
  feet: function () { return n(e(-7, 0, 9, 4, 'rgba(27,26,59,.55)') + e(9, -6, 9, 4, 'rgba(27,26,59,.55)')); },
  wires: function () { return l('M-34 10C-20-40 10 40 20-10S-30-20-10 14S40 20 30-16', K, 8) + l('M-34 10C-20-40 10 40 20-10S-30-20-10 14S40 20 30-16', C.red, 4) + l('M-30-16C0 30 20-30 34 14', K, 8) + l('M-30-16C0 30 20-30 34 14', C.blue, 4); },
  roll: function (a) { return r(-18, -28, 36, 56, 6, '#E3BE8C') + e(0, -28, 18, 6, '#8A5A2B') + l('M-8-28Q-12-44 0-42T8-28', K, 7) + l('M-8-28Q-12-44 0-42T8-28', col(a, C.red), 3.5); },
  clock: function () { return c(0, 0, 25, W) + l('M0-19V-15M0 15V19M-19 0H-15M15 0H19', K, 3) + l('M0 0L-9-6', K, 4) + '<g class="lh-sp">' + l('M0 0V-15', C.red, 3) + '</g>' + n(c(0, 0, 3, K)); },
  alarm: function () { return l('M-14 20L-20 28M14 20L20 28', K, 5) + c(-16, -22, 9, C.red) + c(16, -22, 9, C.red) + c(0, 0, 24, W) + l('M0-13V0L9 5', K, 4); },
  bell: function () { return p('M0-24Q17-22 17 0L23 13H-23L-17 0Q-17-22 0-24Z', C.gold) + c(0, 18, 5, C.red) + l('M-30-16Q-36-4-30 8M30-16Q36-4 30 8', K, 3); },
  calendar: calendar,
  bigcal: function () { return r(-46, -36, 92, 76, 5, W) + r(-46, -36, 92, 17, 5, C.red) + l('M-46-2H46M-46 18H46M-23-19V40M0-19V40M23-19V40', '#B9C2D6', 2); },
  sun: function () { return l('M0-34V-26M0 26V34M-34 0H-26M26 0H34M-24-24L-18-18M24-24L18-18M-24 24L-18 18M24 24L18 18', C.orange, 5) + c(0, 0, 20, '#FFD60A'); },
  moon: function () { return p('M8-24A25 25 0 1 0 24 10A20 20 0 0 1 8-24Z', '#FFE9A3'); },
  cloud: function () { return p('M-34 14Q-44-4-26-8Q-20-28 0-22Q18-32 26-10Q44-8 36 14Z', '#9FB2CC'); },
  rain: function () { var s = '', i; for (i = 0; i < 26; i++) s += 'M' + (-150 + (i * 47) % 300) + ' ' + (-50 + (i * 31) % 120) + 'l-6 18'; return l(s, '#3F9BE0', 3); },
  water: function () { return p('M-90-8Q-75-16-60-8T-30-8T0-8T30-8T60-8T90-8V40H-90Z', '#4BB4EE') + l('M-60 8Q-45 0-30 8M10 12Q25 4 40 12', W, 3); },
  puddle: function () { return e(0, 0, 40, 8, '#7CCBF4') + l('M-16-1H6', W, 3); },
  drop: function () { return p('M0-15C9-3 11 2 11 7A11 11 0 0 1-11 7C-11 2-9-3 0-15Z', '#4BB4EE'); },
  redrop: function () { return p('M0-10C6-2 7 1 7 5A7 7 0 0 1-7 5C-7 1-6-2 0-10Z', C.red); },
  wind: function () { return l('M-34-10H14Q26-10 24-18T12-22M-26 2H28M-34 14H10Q20 14 18 21T8 25', '#5CB8E6', 5); },
  hot: function () { return l('M-22 20Q-32 8-22-4T-22-24M0 20Q-10 8 0-4T0-24M22 20Q12 8 22-4T22-24', C.red, 5); },
  steam: function () { return l('M-10 12Q-18 4-10-4T-10-18M8 12Q0 4 8-4T8-18', '#A9B6CC', 4); },
  cool: function () { return l('M0-22V22M-19-11L19 11M-19 11L19-11', '#3F9BE0', 5); },
  smoke: function () { return c(-8, 8, 12, '#B9C2D0') + c(8, -2, 14, '#D5DBE5') + c(-4, -18, 10, '#E8ECF2'); },
  gas2: function () { return n(c(-22, 8, 18, 'rgba(150,200,60,.75)') + c(4, -6, 22, 'rgba(190,220,70,.8)') + c(26, 10, 16, 'rgba(150,200,60,.75)')) + n(c(-3, -8, 3.5, K) + c(9, -8, 3.5, K)) + l('M-3 4Q3-1 9 4', K, 3); },
  dust: function () { return n(c(-20, 0, 7, '#B59A78') + c(-4, -8, 9, '#CDB693') + c(12, 2, 8, '#B59A78') + c(26, -6, 5, '#CDB693') + c(2, 9, 5, '#B59A78')); },
  dark: function () { return n(r(-400, -300, 800, 600, 0, 'rgba(12,14,52,.72)')); },
  beam: function () { return n(p('M40 40L-90-50V90L40 56Z', 'rgba(255,240,150,.75)')); },
  beam2: function () { return n(p('M-44 2L60-40V30L-44 12Z', 'rgba(255,240,150,.7)')); },
  beam3: function () { return n(p('M50-4L-70-44V26L50 8Z', 'rgba(255,240,150,.65)')); },
  fridge: function () { return r(-30, -56, 60, 112, 7, '#DFF3F7') + l('M-30-16H30M-20-40V-26M-20-4V14', K, 4); },
  tiffin: function () { return l('M-16-18V-28H16V-18', K, 4) + r(-20, -18, 40, 14, 4, C.steel) + r(-20, -4, 40, 14, 4, '#E6ECF3') + r(-20, 10, 40, 14, 4, C.steel); },
  gas: gas,
  flame: function () { return p('M0-30C16-12 22-2 16 12Q10 24 0 24T-16 12Q-20 0-8-10Q-6-2-2-4Q-6-16 0-30Z', C.orange) + n(p('M0-6Q10 6 6 14Q0 22-6 14Q-8 6 0-6Z', '#FFD60A')); },
  cylinder: function () { return r(-10, -46, 20, 10, 3, K) + c(0, -50, 7, C.gold) + p('M-12-36H12Q26-32 26-18V34Q26 42 18 42H-18Q-26 42-26 34V-18Q-26-32-12-36Z', C.red) + l('M-26 6H26', W, 4); },
  geyser: function () { return r(-24, -32, 48, 58, 14, W) + n(c(0, 8, 7, C.red)) + l('M-10 26V36M10 26V36', K, 5) + l('M-12-14H12', C.blue, 4); },
  iron: function () { return p('M-34 16Q-30-8 2-8H30V16Z', C.blue) + l('M-14-8Q-12-24 6-24H26V-8', K, 6) + r(-38, 15, 72, 7, 2, C.steel); },
  heater: function () { return r(-26, -28, 52, 52, 6, '#596080') + l('M-16-14H16M-16-2H16M-16 10H16', C.orange, 6); },
  tap: function () { return l('M0-26V-14M-12-26H12', K, 6) + p('M-28-14H22V2H-8V14H-22V2Q-28 0-28-14Z', C.steel); },
  stream: function () { return n(r(-6, -32, 12, 70, 5, '#4BB4EE') + r(-2, -30, 3, 64, 1, '#CDEFFF')); },
  splash: function () { return n(p('M0-20L8-6L24-14L16 4L30 14L8 12L0 26L-8 12L-30 14L-16 4L-24-14L-8-6Z', '#A8D93A')); },
  bulb: function () { return c(0, -6, 18, '#FFE45C') + r(-8, 11, 16, 12, 3, C.steel) + l('M-5 3L0-6L5 3', K, 2.5); },
  lamp: function () { return p('M-10-26H10L22-4H-22Z', C.red) + l('M0-4V36M-14 38H14', K, 5); },
  lampsmall: function () { return n(c(0, 0, 30, 'rgba(255,228,92,.35)')) + c(0, 0, 9, '#FFE45C'); },
  fan: function () { var b = p('M0-4Q24-18 46-6Q48 4 30 6Q12 8 0 4Z', C.steel); return '<g class="lh-sp">' + b + g('rotate(120)', b) + g('rotate(240)', b) + '</g>' + c(0, 0, 8, C.red); },
  switch: function () { return r(-20, -24, 40, 48, 5, W) + r(-9, -14, 18, 28, 3, '#E5EAF2') + n(c(0, -7, 3, C.red)); },
  socket: function () { return r(-20, -20, 40, 40, 5, W) + n(c(-7, 4, 3.4, K) + c(7, 4, 3.4, K) + c(0, -8, 4, K)); },
  board: function () { return r(-40, -32, 80, 66, 5, '#FFF8E6') + l('M-40-32H40', C.red, 5); },
  extension: function () { return r(-48, -12, 96, 24, 6, W) + n(c(-30, 0, 5, K) + c(0, 0, 5, K) + c(30, 0, 5, K)) + l('M48 0Q66 0 66 18', K, 5); },
  charger: function () { return r(-14, -12, 28, 24, 5, W) + l('M-6-12V-20M6-12V-20', K, 4) + l('M0 12Q0 30 16 28T34 38', K, 4); },
  cart: function () { return l('M-38-26H-26L-16 12H24', K, 5) + p('M-24-18H34L26 6H-18Z', C.orange) + l('M-10-18L-6 6M6-18V6M22-18L18 6', K, 2) + c(-10, 21, 6, K) + c(18, 21, 6, K); },
  note500: function () { return r(-28, -15, 56, 30, 3, '#9DB58B') + c(0, 0, 9, '#CFE0BE') + t(0, 5, 13, '₹') + t(-19, 12, 9, '500') + t(19, -5, 9, '500'); },
  coin: function () { return c(0, 0, 11, C.gold) + t(0, 5, 14, '₹'); },
  mask: function () { return g('translate(0 0)', p('M-24 46V14Q-24-4 0-4T24 14V46Z', '#3A3A55') + p('M-20-22Q-20-46 0-46T20-22V-8Q10 4 0 4T-20-8Z', '#3A3A55') + e(0, -20, 14, 12, C.skin) + r(-15, -28, 30, 12, 5, K) + n(c(-6, -22, 3, W) + c(6, -22, 3, W))); },
  shield: function () { return p('M0-26L24-17V2Q24 20 0 30Q-24 20-24 2V-17Z', C.blue) + l('M-10 1L-3 9L11-7', W, 5); },
  shop: function () { return r(-44, -18, 88, 84, 3, '#FFF1D6') + p('M-50-44H50L56-18H-56Z', C.red) + n(p('M-33-44H-17L-19-18H-37ZM0-44H17L19-18H0ZM34-44H50L56-18H38Z', W)) + r(-32, 0, 64, 24, 2, '#BEEBFF'); },
  qr: function () { return r(-24, -24, 48, 48, 4, W) + n(r(-18, -18, 14, 14, 0, K) + r(4, -18, 14, 14, 0, K) + r(-18, 4, 14, 14, 0, K) + r(4, 4, 6, 6, 0, K) + r(12, 12, 6, 6, 0, K) + r(12, 2, 5, 5, 0, K) + r(3, 13, 5, 5, 0, K)); },
  bars: function () { return r(-20, 6, 8, 10, 1, C.green) + r(-8, -2, 8, 18, 1, C.green) + r(4, -10, 8, 26, 1, C.green) + r(16, -18, 8, 34, 1, C.green); },
  ticket: function () { return p('M-26-15H26V-4Q20 0 26 4V15H-26V4Q-20 0-26-4Z', C.gold) + l('M-14-5H6M-14 5H0', K, 3); },
  gate: function () { return r(-30, -4, 12, 46, 3, '#596080') + r(-24, -6, 64, 10, 4, C.red) + n(r(-6, -6, 12, 10, 0, W) + r(16, -6, 12, 10, 0, W)); },
  pen: function () { return g('rotate(35)', r(-5, -28, 10, 38, 2, C.blue) + p('M-5 10H5L0 22Z', '#FFE0B0')); },
  book: function () { return p('M0-20Q-16-28-34-22V18Q-16 12 0 20Q16 12 34 18V-22Q16-28 0-20Z', W) + l('M0-20V20M-26-10Q-16-14-8-9M8-9Q16-14 26-10M-26 0Q-16-4-8 1', K, 2.5); },
  file: function (a) { return p('M-30-22H-8L-2-14H30V24H-30Z', col(a, C.blue)) + r(-16, -2, 32, 12, 2, W); },
  idcard: function () { return r(-32, -21, 64, 42, 5, W) + n(r(-32, -19, 64, 8, 0, C.orange)) + c(-17, 3, 8, C.skin) + l('M-2-2H24M-2 7H18', '#7D89A8', 3); },
  scrib: function () { return l('M-40 0Q-34-12-28 0T-14 0T0 0T14 0T28 0L42-6', C.red, 5); },
  bin: function () { return p('M-20-14H20L16 28H-16Z', '#7D89A8') + r(-24, -21, 48, 8, 3, '#596080') + l('M-8-4L-6 18M8-4L6 18', K, 3); },
  pot: function (a) { return a === 'tall' ? r(-28, -38, 56, 76, 6, C.steel) + n(r(-22, -32, 44, 64, 3, 'rgba(255,255,255,.55)')) + l('M-28-12H-38M28-12H38', K, 7) : p('M-32-16H32V12Q32 24 20 24H-20Q-32 24-32 12Z', C.steel) + e(0, -16, 32, 7, '#F2B632') + l('M-32-6H-42M32-6H42', K, 7); },
  milk: function () { return n(p('M-26 0Q-13-7 0 0T26 0V34H-26Z', W)) + l('M-26 0Q-13-7 0 0T26 0', '#9FB2CC', 3); },
  pan: function () { return p('M-26-10H26Q26 14 12 14H-12Q-26 14-26-10Z', '#596080') + r(-66, -8, 42, 9, 4, K); },
  pan2: function () { return p('M-26-10H26Q26 14 12 14H-12Q-26 14-26-10Z', '#596080') + l('M8-10L26-34', K, 8); },
  onion: function () { return p('M0-28Q4-18 16-10Q26 0 18 14Q10 22 0 22T-18 14Q-26 0-16-10Q-4-18 0-28Z', '#D84C8C') + l('M0-16Q-14 2-6 20M0-16Q14 2 6 20', '#8C2050', 2.5); },
  knife: function () { return p('M-6-34Q10-20 8 8H-6Z', '#E6ECF3') + r(-7, 8, 15, 24, 4, '#7B3F1D'); },
  veg: function () { return p('M-28 4Q-30-10-16-10Q0-8 14 4Q0 20-16 18Q-26 16-28 4Z', '#6B2FA0') + p('M-28 2Q-40-4-38-12L-26-10Z', C.green) + c(18, 6, 14, C.red) + p('M18-8L12-14H24Z', C.green); },
  peel: function () { return p('M-16-6Q0 12 16-6Q12 14 0 14T-16-6Z', '#8FCF4B'); },
  salt: function () { return g('rotate(160)', r(-12, -10, 24, 32, 5, W) + r(-12, -20, 24, 11, 4, '#8F9BB8')) + n(c(-4, 34, 2.4, K) + c(6, 40, 2.4, K) + c(-10, 44, 2.4, K) + c(0, 52, 2.4, K)); },
  rice: function () { return p('M-28 0Q-22-26 0-26T28 0Z', W) + p('M-34 0H34Q30 26 10 26H-10Q-30 26-34 0Z', C.blue); },
  chana: function () { var s = '', i; for (i = 0; i < 9; i++) s += c(-26 + (i % 5) * 13 + (i > 4 ? 6 : 0), i > 4 ? -8 : 2, 7.5, '#E8B45A'); return s; },
  cup: function () { return l('M18-8H26Q30 4 17 8', K, 4) + p('M-20-14H20L15 18H-15Z', W) + e(0, -14, 20, 5, '#B5692F'); },
  tray: function () { return p('M-46-6H46L38 8H-38Z', C.gold); },
  spoon: function () { return e(-18, 0, 15, 10, C.steel) + l('M-4 0H34', K, 8) + l('M-4 0H34', C.steel, 3) + n(e(-18, -4, 11, 6, W)); },
  thali: function () { return c(0, 0, 32, C.steel) + c(0, 0, 26, '#EDF2F7') + c(-10, -9, 8, '#F2B632') + c(10, -9, 8, C.green) + c(0, 11, 10, '#F4DDB0'); },
  packet: function () { return p('M-20-28L-16-24L-10-28L-5-24L0-28L5-24L10-28L16-24L20-28V28H-20Z', C.red) + c(0, 0, 12, '#FFD60A') + l('M-12 19H12', W, 4); },
  cold: function () { return g('scale(.9)', bottle('#6B2A1A')); },
  glasswater: function () { return p('M-16-24H16L12 24H-12Z', 'rgba(221,243,250,.8)') + n(p('M-13-8H13L10.5 22H-10.5Z', '#4BB4EE')); },
  fill: function () { return n(p('M-13-16H13L10 18H-10Z', '#4BB4EE')); },
  milkglass: function () { return p('M-18-26H18L14 26H-14Z', 'rgba(221,243,250,.5)') + n(p('M-16-12H16L12.5 24H-12.5Z', 'rgba(255,255,255,.88)')); },
  broom: function () { return g('rotate(14)', l('M0-58V2', K, 7) + l('M0-58V2', C.gold, 3) + p('M-10 2H10L20 34H-20Z', '#E0A04A') + l('M-8 12L-12 32M0 12V32M8 12L12 32', '#9C5F1C', 2.5)); },
  bottle: function (a) { return bottle(col(a, C.blue)); },
  stain: function () { return n(p('M-14-6Q-8-18 4-13Q18-14 15 0Q18 12 4 12Q-10 18-14 6Z', '#9C5A22')); },
  washer: function () { return r(-34, -40, 68, 84, 6, W) + c(0, 8, 23, '#596080') + c(0, 8, 17, '#8ED8F8') + n('<g transform="translate(0 8)"><g class="lh-sp">' + p('M-14 2Q0-14 14 0Q4 14-14 2Z', W) + '</g></g>') + l('M-26-28H-8', K, 4) + n(c(20, -28, 4, C.red)); },
  net: function () { return p('M-30-20H30L36 24Q0 38-36 24Z', 'rgba(255,255,255,.35)') + l('M-22-20L-12 28M-6-20L0 30M10-20L16 28M-32-4H32M-34 12H34M-36-20H36', '#5E6B90', 2.5) + l('M30-20L44-32', C.red, 5); },
  ball: function () { return c(0, 0, 14, C.red) + l('M-14 0Q0-8 14 0', W, 3); },
  note8: function () { return l('M-8 16V-18L14-24V10', K, 5) + e(-14, 17, 8, 6, C.pink) + e(8, 11, 8, 6, C.pink); },
  bucket: function () { return l('M-22-14Q0-44 22-14', K, 4) + p('M-24-14H24L18 24H-18Z', C.blue) + e(0, -14, 24, 6, '#9BDCF7'); },
  brush2: function () { return r(-34, 2, 68, 9, 4, C.pink) + p('M-32 2V-12H-8V2Z', W) + l('M-26 2V-11M-20 2V-11M-14 2V-11', '#4BB4EE', 3); },
  school: function () { return r(-34, -18, 68, 62, 2, '#FFD76A') + p('M-40-18L0-44L40-18Z', C.red) + r(-9, 16, 18, 28, 2, '#7B3F1D') + r(-26, -6, 14, 14, 1, '#BEEBFF') + r(12, -6, 14, 14, 1, '#BEEBFF') + l('M0-44V-60L14-55L0-50', C.green, 4); },
  house: function () { return r(-28, -10, 56, 50, 2, '#FFE9B8') + p('M-36-8L0-40L36-8Z', C.orange) + r(-8, 12, 16, 28, 2, '#7B3F1D') + r(12, 2, 11, 11, 1, '#BEEBFF'); },
  window: function () { return r(-32, -28, 64, 54, 2, '#BEEBFF') + p('M-32-28L-52-36V34L-32 26ZM32-28L52-36V34L32 26Z', '#E0703A'); },
  tree: function () { return l('M0 36V0', K, 12) + l('M0 36V0', '#8A4B1F', 6) + c(-14, -12, 18, C.green) + c(14, -12, 18, C.green) + c(0, -28, 18, '#3CC27A'); },
  mountain: function () { return p('M-50 34L-14-26L6 6L20-12L50 34Z', '#6F8FB8') + n(p('M-14-26L-24-9L-14-13L-6-7Z', W)); },
  leaf: function () { return p('M-18 18Q-22-18 20-20Q22 18-18 18Z', C.green) + l('M-18 18L8-8', K, 2.5); },
  pots: function () { return p('M-16 0H16L12 22H-12Z', '#D9662F') + e(0, 24, 22, 5, '#A04D2A') + p('M0 0Q-18-10-14-28Q2-22 0 0Q4-26 18-24Q18-6 0 0Z', C.green); },
  mosquito: function () { return l('M-4 4L-12 16M0 5L0 18M4 4L12 16M14 0L26 4', K, 2) + e(0, 0, 14, 5, '#596080') + e(-4, -9, 11, 5, 'rgba(200,230,245,.85)') + e(6, -10, 10, 5, 'rgba(200,230,245,.85)'); },
  snail: function () { return p('M-32 14Q-30 4-10 6H18Q20-10 28-10T36 2Q34 14 20 14Z', '#F2B98C') + c(0, -4, 17, C.lilac) + l('M0-4m-9 0a9 9 0 1 1 9 9a5 5 0 1 1 0-9', K, 2.5) + l('M26-10L24-20M31-10L34-20', K, 2.5); },
  snailfast: function () { return S.snail() + wheel(-16, 15, 7) + wheel(18, 15, 7) + l('M-40-6H-54M-40 4H-60', K, 3); },
  flag: function () { return l('M-14 44V-36', K, 5) + p('M-14-36H24L14-22L24-8H-14Z', C.green); },
  link: function () { return l('M-6 9H-20Q-32 9-32 0T-20-9H-6Q4-9 4 0', K, 11) + l('M-6 9H-20Q-32 9-32 0T-20-9H-6Q4-9 4 0', C.gold, 5) + l('M6-9H20Q32-9 32 0T20 9H6Q-4 9-4 0', K, 11) + l('M6-9H20Q32-9 32 0T20 9H6Q-4 9-4 0', C.pink, 5); },
  watch: function () { return r(-9, -18, 18, 36, 4, '#3A3A55') + c(0, 0, 12, W) + l('M0-7V0L5 3', K, 2.5); },
  play: function () { return c(0, 0, 14, C.pink) + n(p('M-4-7L8 0L-4 7Z', W)); },
  drill: function () { return p('M-22-18H18Q24-18 24-10V0H4L8 26H-10L-12 0H-22Z', C.orange) + l('M24-9H44', K, 5); },
  balance: function () { return l('M0-26V34M-22 36H22', K, 6) + l('M-38-10L38-30', K, 5) + l('M-38-10L-50 14H-26ZM38-30L26-6H50Z', K, 2.5) + p('M-52 14H-24Q-26 24-38 24T-52 14Z', C.gold) + p('M24-6H52Q50 4 38 4T24-6Z', C.gold); },
  laptop: function () { return r(-26, -28, 52, 36, 4, '#3A3A55') + n(r(-21, -23, 42, 26, 1, '#BEEBFF')) + p('M-34 8H34L38 16H-38Z', C.steel); },
  dropper: function () { return p('M-5-32H5L8-20H-8Z', W) + r(-12, -20, 24, 9, 2, C.blue) + p('M-13-11H13V26Q13 30 9 30H-9Q-13 30-13 26Z', W) + n(r(-13, 0, 26, 14, 0, '#BEEBFF')); },
  pills: function () { return r(-28, -17, 56, 34, 5, C.steel) + n(c(-15, -6, 5, C.red) + c(0, -6, 5, C.red) + c(15, -6, 5, C.red) + c(-15, 7, 5, C.red) + c(0, 7, 5, C.red) + c(15, 7, 5, C.red)); },
  pillbox: function () { var s = r(-38, -12, 76, 24, 4, '#BEEBFF'), i, q = [C.red, C.gold, C.green, C.blue, C.pink, C.orange, C.lilac]; for (i = 0; i < 7; i++) s += n(r(-36 + i * 10.4, -10, 9, 7, 1, q[i]) + c(-31.5 + i * 10.4, 4, 2.8, K)); return s; },
  syringe: function () { return g('rotate(40)', r(-7, -18, 14, 34, 2, '#DDF3FA') + n(r(-5, 0, 10, 14, 0, C.green)) + l('M0 16V32M0-18V-30M-8-30H8', K, 3.5)); },
  paste: function () { return g('rotate(20)', p('M-26-12H14L24-5V5L14 12H-26Z', W) + n(r(-20, -6, 26, 12, 0, C.red)) + r(24, -6, 9, 12, 2, C.blue)); },
  ring: function () { return '<circle r="52" fill="none" stroke="#4BB4EE" stroke-width="5" opacity=".65"/>'; },
  car: function (a) { return carBody(col(a, C.red)); },
  carside: function () { return p('M-62 20V-2Q-60-12-44-14L-28-40Q-24-46-14-46H20Q28-46 34-38L48-14Q62-12 62 2V20Z', C.blue) + p('M-24-38L-38-14H-2V-38ZM4-38V-14H40L28-38Z', '#C9EEFB') + l('M1-38V16', K, 2.5) + wheel(-36, 21, 13) + wheel(36, 21, 13); },
  cardoor: function () { return g('translate(0 4)', p('M0-38H-14L-34-4H0Z', '#C9EEFB') + p('M-34-4H0V30H-30Z', '#3F97EA') + l('M-28 6H-18', K, 4)); },
  scooter: scooter,
  rider: function () { return p('M-26-18V-44Q-24-56-12-56T2-44V-20Z', C.pink) + l('M-14-46L14-30L24-29', K, 9) + l('M-14-46L14-30L24-29', C.skin, 4) + c(-9, -68, 12, C.skin) + p('M-23-64Q-24-86-8-86T9-68L8-64H-4L-6-72Z', C.gold) + scooter() + l('M-6-14L10 0L8 14', K, 11) + l('M-6-14L10 0L8 14', '#33406B', 6); },
  cycle: function () { return l('M-20 14L-4-10H16L22 14M-4-10L4 14H-20M4 14L16-10M-8-16H2M14-20H22', C.red, 4) + '<g fill="none">' + c(-20, 14, 14, 'none') + c(22, 14, 14, 'none') + '</g>' + g('translate(2 -28) scale(.62)', S.man()); },
  truck: function () { return r(-58, -46, 74, 56, 3, C.gold) + n(r(-54, -42, 66, 8, 0, C.green) + r(-54, -2, 66, 8, 0, C.red) + p('M-21-24l5 8 9 1-7 6 2 9-9-5-9 5 2-9-7-6 9-1z', C.pink)) + p('M18 10V-32H38L52-10V10Z', C.red) + p('M24-26H36L45-10H24Z', '#C9EEFB') + wheel(-38, 14, 11) + wheel(-10, 14, 11) + wheel(36, 14, 11); },
  train: function () { return r(-110, -42, 220, 62, 8, C.blue) + n(r(-110, -4, 220, 9, 0, C.gold)) + r(-94, -32, 30, 22, 3, '#FFF3B0') + r(-52, -32, 30, 22, 3, '#FFF3B0') + r(-10, -32, 30, 22, 3, '#FFF3B0') + r(32, -32, 30, 22, 3, '#FFF3B0') + r(74, -34, 24, 50, 2, '#135A9E') + wheel(-80, 24, 9) + wheel(-40, 24, 9) + wheel(20, 24, 9) + wheel(60, 24, 9); },
  plane: function () { return p('M-46 4L44-16Q56-16 52-6L10 10L-12 34H-22L-12 14L-34 18L-44 12Z', W) + p('M2-7L-20-28H-10L22-12Z', C.red); },
  tyre: function () { return c(0, 0, 30, '#2B2B40') + '<circle r="24" fill="none" stroke="#6A6A86" stroke-width="3" stroke-dasharray="6 5"/>' + c(0, 0, 15, '#DDE4EC') + n(c(0, 0, 4, K)); },
  gauge: function () { return l('M-8 20L-24 34', K, 6) + c(0, 0, 22, W) + l('M-12 8A14 14 0 1 1 12 8', C.green, 5) + l('M0 2L8-9', C.red, 4); },
  fuel: function () { return c(0, 0, 34, '#2B2B40') + l('M-22 12A25 25 0 0 1-12-22', C.red, 7) + l('M-4-25A25 25 0 0 1 22 12', C.green, 7) + t(-16, 26, 13, 'E', W) + t(16, 26, 13, 'F', W); },
  needle: function () { return g('rotate(0)', l('M0 0V-22', C.gold, 5) + c(0, 0, 5, W)); },
  pump: function () { return r(-24, -44, 48, 86, 5, C.red) + r(-16, -36, 32, 22, 2, W) + l('M24-20H34V18Q34 26 40 22', K, 5) + n(p('M0-6C6 3 8 6 8 10A8 8 0 0 1-8 10C-8 6-6 3 0-6Z', C.gold)); },
  triangle: function () { return p('M0-24L26 20H-26Z', C.red) + p('M0-8L12 12H-12Z', W); },
  cone: function () { return p('M-5-26H5L16 20H-16Z', C.orange) + r(-22, 18, 44, 7, 2, C.orange) + n(p('M-9-8H9L12 4H-12Z', W)); },
  zebra: function () { return n(p('M-40-14H-26L-34 20H-50ZM-16-14H-2L-8 20H-24ZM8-14H22L18 20H2ZM32-14H46L44 20H28Z', W)); },
  manhole: function () { return e(0, 0, 24, 8, '#7D89A8') + l('M-14-2H14M-14 3H14', K, 2); },
  slip: function () { return l('M-30-4Q-20-14-10-4T10-4T30-4', C.red, 5); },
  helmetf: function () { return p('M-35 16Q-40-40 0-40Q40-40 35 16L25 18Q29-8 18-10H-18Q-29-8-25 18Z', C.red) + l('M-22-20Q-16-31-4-32', W, 5); },
  helmet: function () { return p('M-30 12Q-36-34 4-34Q34-32 32 4L30 12H8Q6-4 20-8H-4Q-12 0-10 12Z', C.red) + l('M-22-16Q-6-28 16-22', W, 5); },
  visor: function () { return p('M-14-10H26Q30 6 24 12H-10Q-16 2-14-10Z', 'rgba(142,216,248,.6)'); },
  strap: function () { return l('M-18-20Q-16 4 0 4T18-20', K, 8) + r(6, -4, 14, 12, 3, C.gold); },
  stand: function () { return l('M0 0H-20', K, 8) + l('M0 0H-20', C.red, 4); },
  brakes: function () { return c(0, 0, 18, C.steel) + c(0, 0, 7, W) + p('M4-22H20V-2Q10-4 4-10Z', C.red); },
  scarf: function () { return p('M36-16Q10-26-6-10T-44 6L-40 20Q-16 18 0 4T40-2Z', C.pink) + l('M-38 10L-46 16M-34 14L-40 22', C.gold, 3); },
  raincoat: function () { return p('M-12-28H12L28-8L20 4L16 0V32H-16V0L-20 4L-28-8Z', '#FFD60A') + p('M-12-28Q0-44 12-28Q0-18-12-28Z', '#FFE45C') + l('M0-22V32', K, 2); },
  pouch: function () { return r(-20, -28, 40, 56, 5, 'rgba(221,243,250,.75)') + r(-20, -28, 40, 8, 3, C.blue); },
  gloves: function () { return g('translate(-14 0) scale(.75)', p('M-12 26V6L-20-4Q-22-12-14-10L-9-5V-24H16V26Z', '#3A3A55')) + g('translate(16 0) scale(-.75 .75)', p('M-12 26V6L-20-4Q-22-12-14-10L-9-5V-24H16V26Z', '#3A3A55')); },
  maskf: function () { return l('M-22-8Q-36 0-22 10M22-8Q36 0 22 10', K, 3) + p('M-24-12Q0-20 24-12V10Q0 24-24 10Z', '#8ED8F8') + l('M-16-4Q0-8 16-4M-16 4Q0 8 16 4', W, 2.5); },
  fly: function () { return e(-5, -8, 9, 5, 'rgba(200,230,245,.9)') + e(6, -8, 9, 5, 'rgba(200,230,245,.9)') + e(0, 0, 10, 6, '#3A3A55'); },
  mirror: function () { return l('M0 18V30', K, 6) + r(-28, -20, 56, 38, 12, '#3A3A55') + r(-22, -14, 44, 26, 8, '#BEEBFF') + g('translate(0 4) scale(.3)', face('happy')); },
  seat: function () { return p('M-22-46Q-10-52-4-40L4 8H30Q36 10 34 20H-14Z', C.red) + r(-8, 20, 40, 14, 3, '#3A3A55'); },
  belt: function () { return l('M-24-30L18 22', K, 12) + l('M-24-30L18 22', '#7D89A8', 7) + r(8, 12, 26, 22, 4, '#3A3A55') + r(15, 17, 12, 7, 2, C.red); },
  belt2: function () { return r(-120, -5, 240, 12, 6, '#3A3A55') + l('M-100 1H100', '#8F9BB8', 2); },
  glass: function () { return p('M-60-30H60L72 32H-72Z', '#8ED8F8'); },
  smear: function () { return n(p('M-60-20Q-20-44 30-26T62 10Q20 40-20 24T-60-20Z', 'rgba(255,255,255,.72)')); },
  pillar: function (a) { return r(-16, -44, 32, 90, 2, '#D5DBE5') + n(r(-16, -30, 32, 30, 0, C.gold)) + t(0, -8, 19, a); },
  map: function () { return p('M-36-22L-12-30L12-22L36-30V22L12 30L-12 22L-36 30Z', '#CFF0C2') + l('M-12-30V22M12-22V30', K, 2) + l('M-28 12Q-10-16 4 4T28-12', C.red, 4); },
  pin: function () { return p('M0 26Q-18 2-18-8A18 18 0 0 1 18-8Q18 2 0 26Z', C.red) + c(0, -8, 6, W); }
};
/* ---------- backgrounds, 320 x 200 ---------- */
var BG = {
  room: function (q) { return r(0, 0, 320, 200, 0, q[0]) + r(0, 166, 320, 34, 0, q[1]); },
  kitchen: function (q) { var s = r(0, 0, 320, 200, 0, q[0]), x; for (x = 0; x < 320; x += 40) s += r(x, 0, 39, 39, 0, 'rgba(255,255,255,.28)') + r(x, 80, 39, 39, 0, 'rgba(255,255,255,.28)'); return s + r(0, 160, 320, 40, 0, q[1]) + r(0, 160, 320, 7, 0, K); },
  out: function (q) { return r(0, 0, 320, 200, 0, '#A9E4FF') + e(70, 168, 130, 40, '#8EDB8B') + e(260, 172, 120, 46, '#6FCB7C') + r(0, 164, 320, 36, 0, q[1]); },
  road: function () { var s = r(0, 0, 320, 200, 0, '#A9E4FF') + r(0, 118, 320, 30, 0, '#7BD088') + r(0, 140, 320, 60, 0, '#55597A'), x; for (x = 8; x < 320; x += 54) s += r(x, 176, 30, 6, 0, '#FFE45C'); return s; },
  night: function () { var s = r(0, 0, 320, 200, 0, '#2C2A6B') + r(0, 150, 320, 50, 0, '#45437F'), i; for (i = 0; i < 14; i++) s += c((i * 71 + 20) % 320, (i * 37 + 9) % 90, 1.8, '#FFF3B0'); return s; }
};
/* ---------- scene text to parts ---------- */
function keys(s) { return s.split('|').map(function (k) { var a = k.split(':'), v = (a.length > 1 ? a[1] : a[0]).split(',').map(Number); return { t: a.length > 1 ? +a[0] / 100 : 0, x: v[0], y: v[1], s: v[2] == null ? 1 : v[2], r: v[3] || 0, o: v[4] == null ? 1 : v[4] }; }); }
function parse(sc) {
  var i = sc.indexOf('>'), o = { bg: sc.slice(0, i).trim(), a: [] };
  sc.slice(i + 1).split(';').forEach(function (q) {
    q = q.trim(); if (!q) return;
    var m = /^([a-z0-9]+)(?::([\s\S]*?))?@([^@]*)$/i.exec(q); if (!m || !S[m[1]]) throw new Error('scene part: ' + q);
    var z = m[3], h = /#([\d.]+)-([\d.]+)/.exec(z), w = /~([wbs])(?:([\d.]+)-([\d.]+))?/.exec(z);
    o.a.push({ n: m[1], p: m[2], k: keys(z.replace(/#[\d.]+-[\d.]+/, '').replace(/~[wbs](?:[\d.]+-[\d.]+)?/, '')), on: h && +h[1] / 100, off: h && +h[2] / 100, m: w && w[1], ma: w && w[2] ? +w[2] / 100 : 0, mb: w && w[3] ? +w[3] / 100 : 1 });
  });
  return o;
}
function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
function pop(x) { if (x <= 0) return 0; if (x >= 1) return 1; var q = x - 1; return 1 + 2.7 * q * q * q + 1.7 * q * q; }
function state(a, T, sec) {
  var k = a.k, i = 0, b, d, u, v, o;
  while (i < k.length - 1 && T >= k[i + 1].t) i++;
  b = k[i]; d = k[i + 1] || b; u = d === b ? 0 : ease((T - b.t) / (d.t - b.t));
  v = { x: b.x + (d.x - b.x) * u, y: b.y + (d.y - b.y) * u, s: b.s + (d.s - b.s) * u, r: b.r + (d.r - b.r) * u }; o = b.o + (d.o - b.o) * u;
  if (a.on != null) { if (T < a.on || T > a.off + .03) o = 0; else { v.s *= pop((T - a.on) / .05); if (T > a.off) o *= 1 - (T - a.off) / .03; } }
  else if (k.length > 1) { if (T > .965) o *= Math.max(0, 1 - (T - .965) / .03); else if (T < .03) o *= T / .03; }
  if (a.m && T >= a.ma && T <= a.mb) { if (a.m === 'w') v.r += Math.sin(sec * 11) * 8; else if (a.m === 'b') v.y += Math.sin(sec * 5) * 3.5; }
  v.o = o; return v;
}
function tf(v) { return 'translate(' + v.x.toFixed(1) + ' ' + v.y.toFixed(1) + ') rotate(' + v.r.toFixed(1) + ') scale(' + Math.max(.001, v.s).toFixed(3) + ')'; }
function build(sc, q, T) {
  var o = typeof sc === 'string' ? parse(sc) : sc;
  return '<svg viewBox="0 0 320 200" aria-hidden="true" focusable="false"><g>' + BG[o.bg](q || ['#FFE3B3', '#F2A65A']) + '</g><g stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
    o.a.map(function (a) { var v = state(a, T || 0, 0); return '<g class="lh-a" transform="' + tf(v) + '" opacity="' + v.o.toFixed(2) + '">' + S[a.n](a.p) + '</g>'; }).join('') + '</g></svg>';
}
/* one moving picture in an element */
function Player(el, sc, q, ms) {
  this.o = parse(sc); this.ms = ms || 6000; this.at = 0; el.innerHTML = build(this.o, q, 0);
  this.g = [].slice.call(el.querySelectorAll('.lh-a')); this.sp = [].slice.call(el.querySelectorAll('.lh-sp')); this.last = [];
}
Player.prototype.frame = function (T, sec) {
  var me = this; me.T = T;
  me.o.a.forEach(function (a, i) {
    if (a.k.length < 2 && a.on == null && !a.m && me.last[i]) return;
    var v = state(a, T, sec), w = tf(v) + v.o.toFixed(2); if (w === me.last[i]) return; me.last[i] = w;
    if (v.o <= 0) { me.g[i].setAttribute('opacity', 0); return; }
    me.g[i].setAttribute('transform', tf(v)); me.g[i].setAttribute('opacity', v.o.toFixed(2));
  });
  me.sp.forEach(function (s) { s.setAttribute('transform', 'rotate(' + ((sec * 200) % 360).toFixed(0) + ')'); });
};
Player.prototype.step = function (dt, sec) { this.at = (this.at + dt) % this.ms; this.frame(this.at / this.ms, sec); };
return { S: S, build: build, parse: parse, Player: Player };
})();
if (typeof module !== 'undefined') module.exports = LH;
