/* Patient animations: player and shared drawings (Jan 2027). Original drawings and code, no outside pictures.
   Every picture is a pure function of (progress 0..1, seconds) that returns SVG text, so any moment can be redrawn, printed or saved as a still.
   One file per topic in js/patient-play/<id>.js, which calls PP.add(id, {...}). Text order everywhere: English, Hindi, Gujarati.
   Page: <div class="pp" data-topic="cataract" data-lang="en"></div>. With data-page-lang the language follows <html data-sl>. */
var PP = (function () {
'use strict';
var OPS = {}, L = ['en', 'hi', 'gu'], W = 800, H = 560, me = typeof document !== 'undefined' && document.currentScript, BASE = me ? me.src.replace(/patient-play\.js.*$/, 'patient-play/') : '', VER = me ? (me.src.split('?')[1] || '') : '';
/* ---------- numbers ---------- */
function cl(v, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return v < a ? a : v > b ? b : v }
function ea(t) { t = cl(t); return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2 }
function sg(p, a, b) { return ea((p - a) / (b - a)) }
function mx(a, b, t) { return a + (b - a) * t }
function n(v) { return Math.round(v * 10) / 10 }
/* ---------- shapes ---------- */
function at(o) { var s = '', k; for (k in o || {}) s += ' ' + k + '="' + o[k] + '"'; return s }
function pa(d, f, o) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + at(o) + '/>' }
function ln(d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + at(o) + '/>' }
function el(x, y, a, b, f, o) { return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(Math.max(0, a)) + '" ry="' + n(Math.max(0, b)) + '" fill="' + (f || 'none') + '"' + at(o) + '/>' }
function rc(x, y, w, h, r, f, o) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(Math.max(0, w)) + '" height="' + n(Math.max(0, h)) + '" rx="' + r + '" fill="' + (f || 'none') + '"' + at(o) + '/>' }
function g(t, s, o) { return '<g' + (t ? ' transform="' + t + '"' : '') + at(o) + '>' + s + '</g>' }
function op(a, s) { return a <= .01 ? '' : '<g opacity="' + n(cl(a) * 100) / 100 + '">' + s + '</g>' }
function mv(x, y, s, r) { return 'translate(' + n(x) + ' ' + n(y) + ')' + (r ? ' rotate(' + n(r) + ')' : '') + (s != null && s !== 1 ? ' scale(' + (Math.round(s * 1000) / 1000) + ')' : '') }
/* smooth curve through points */
function cv(P, closed) {
  var m = P.length, d = 'M' + n(P[0][0]) + ' ' + n(P[0][1]), i, q = function (i) { return closed ? P[(i + m) % m] : P[cl(i, 0, m - 1)] };
  for (i = 0; i < (closed ? m : m - 1); i++) { var a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += 'C' + n(b[0] + (c[0] - a[0]) / 6) + ' ' + n(b[1] + (c[1] - a[1]) / 6) + ' ' + n(c[0] - (e[0] - b[0]) / 6) + ' ' + n(c[1] - (e[1] - b[1]) / 6) + ' ' + n(c[0]) + ' ' + n(c[1]) }
  return d + (closed ? 'Z' : '');
}
var D = { cl: cl, ea: ea, sg: sg, mx: mx, n: n, pa: pa, ln: ln, el: el, rc: rc, g: g, op: op, mv: mv, cv: cv };
var DEFS = '<defs><linearGradient id="ppBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4FAFB"/><stop offset="1" stop-color="#DDECEF"/></linearGradient>' +
  '<radialGradient id="ppIris"><stop offset=".3" stop-color="#9A6232"/><stop offset=".75" stop-color="#6E4120"/><stop offset="1" stop-color="#40240F"/></radialGradient>' +
  '<radialGradient id="ppGlobe" cx=".45" cy=".4"><stop offset="0" stop-color="#FFF8F1"/><stop offset="1" stop-color="#FBE2D2"/></radialGradient>' +
  '<linearGradient id="ppSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A27A"/><stop offset="1" stop-color="#C48A62"/></linearGradient>' +
  '<linearGradient id="ppSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7FAFB"/><stop offset=".5" stop-color="#B9C6CC"/><stop offset="1" stop-color="#8C9CA4"/></linearGradient>' +
  '<linearGradient id="ppTooth" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#EFE8DA"/><stop offset=".35" stop-color="#FFFEFA"/><stop offset="1" stop-color="#E9E0CF"/></linearGradient>' +
  '<radialGradient id="ppGlow"><stop offset="0" stop-color="#FFF6CF"/><stop offset=".5" stop-color="#FFE48A" stop-opacity=".7"/><stop offset="1" stop-color="#FFE48A" stop-opacity="0"/></radialGradient>' +
  '<clipPath id="ppRound"><circle r="120"/></clipPath></defs>';
D.bg = function (c) { return rc(0, 0, W, H, 0, c || 'url(#ppBg)') };
D.drop = function (x, y, s, c) { return pa('M0-16C9-3 12 3 12 9A12 12 0 0 1-12 9C-12 3-9-3 0-16Z', c || '#4FA8D8', { transform: mv(x, y, s) }) + el(x - 4 * s, y + 8 * s, 2.6 * s, 4.4 * s, '#fff', { opacity: .8 }) };
/* round window with a picture in it: x, y, size, inside (drawn round 0,0, radius 120) */
D.win = function (x, y, s, inner) { return g(mv(x, y, s), el(0, 5, 126, 126, '#1F3A44', { opacity: .14 }) + el(0, 0, 126, 126, '#fff') + g('', inner, { 'clip-path': 'url(#ppRound)' })) };
/* what the patient sees: a smiling child in a garden. b = blur, h = haze 0..1 */
D.sight = function (b, h) {
  var s = rc(-130, -130, 260, 190, 0, '#9FD6F2') + el(70, -70, 24, 24, '#FFD34D') + rc(-130, 40, 260, 100, 0, '#7FBF6A') + rc(-104, -18, 12, 70, 3, '#7A4E2C') + el(-98, -40, 38, 36, '#4E9A4A') +
    pa('M50 52V2L88-28L126 2V52Z', '#F2C08A') + pa('M42 6L88-34L134 6Z', '#C4572B') + rc(78, 20, 20, 32, 2, '#8A4B25') +
    pa('M-52 130C-52 86-30 74 0 74S52 86 52 130Z', '#E8743B') + rc(-12, 52, 24, 30, 8, '#C48A62') + el(0, 20, 40, 44, '#D9A27A') + pa('M-42 18C-46-34 46-34 42 18C32 0 22-8 0-8S-32 0-42 18Z', '#2B1D16') +
    el(-15, 20, 5, 6, '#2B1D16') + el(15, 20, 5, 6, '#2B1D16') + pa('M-17 36C-10 54 10 54 17 36Z', '#fff', { stroke: '#8C3B2A', 'stroke-width': 3 });
  return (b > .3 ? '<filter id="ppBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + n(b) + '"/></filter>' : '') + g('', s, b > .3 ? { filter: 'url(#ppBlur)' } : {}) + op(h, rc(-130, -130, 260, 260, 0, '#E6D5A6'));
};
/* ---------- the eye cut from the side, front on the left. o: cloud 0..1, lens, iol, nerve ---------- */
D.eye = function (o) {
  var pu = o.pupil || 42, dent = o.dent || 0, cor = dent ? 'M314 171C' + n(276 + dent * 2) + ' 192 ' + n(250 + dent * 20) + ' 236 ' + n(250 + dent * 20) + ' 280S' + n(276 + dent * 2) + ' 368 314 389' : 'M314 171A125 125 0 0 0 314 389', s = '';
  s += pa('M640 262C690 262 716 270 740 276V322C710 322 690 330 636 330Z', '#F3D08A', { stroke: '#C79A48', 'stroke-width': 3 });
  s += pa('M314 171A190 190 0 1 1 314 389', 'url(#ppGlobe)', { stroke: '#9FB4BC', 'stroke-width': 20 }) + pa('M314 171A190 190 0 1 1 314 389', 'none', { stroke: '#fff', 'stroke-width': 15 });
  s += ln('M372 126A178 178 0 1 1 372 434', '#E5806A', 7);
  s += pa(cor + 'L340 372C372 340 372 220 340 188Z', '#D6EEF8') + ln(cor, '#6FA9C2', 15) + ln(cor, '#CDEBF7', 10);
  s += o.behind || '';
  s += pa('M318 178C338 172 360 172 372 190C366 206 352 212 340 212Z', '#B9744F') + pa('M318 382C338 388 360 388 372 370C366 354 352 348 340 348Z', '#B9744F');
  s += ln('M362 204L372 222M368 200L378 220M362 356L372 338M368 360L378 340', '#C9B7A4', 2);
  s += o.lens == null ? D.lens(o.cloud || 0) : o.lens;
  s += pa('M316 186C330 192 342 ' + n(280 - pu - 24) + ' 344 ' + n(280 - pu) + 'C338 ' + n(280 - pu + 3) + ' 334 ' + n(280 - pu) + ' 330 ' + n(280 - pu - 8) + 'Z', '#7A4A26', { stroke: '#4A2A12', 'stroke-width': 2 }) +
    pa('M316 374C330 368 342 ' + n(280 + pu + 24) + ' 344 ' + n(280 + pu) + 'C338 ' + n(280 + pu - 3) + ' 334 ' + n(280 + pu) + ' 330 ' + n(280 + pu + 8) + 'Z', '#7A4A26', { stroke: '#4A2A12', 'stroke-width': 2 });
  return s + (o.front || '');
};
D.mixc = function (a, b, t) { function h(c, i) { return parseInt(c.substr(1 + i * 2, 2), 16) } return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(mx(h(a, i), h(b, i), cl(t))) }).join(',') + ')' };
D.lens = function (c) { return el(380, 280, 31, 62, D.mixc('#E3F4FB', '#CDB681', c), { stroke: D.mixc('#7FB6CF', '#9C8246', c), 'stroke-width': 3 }) + op(c, el(382, 280, 18, 40, '#B5975A', { opacity: .55 }) + el(378, 262, 9, 14, '#EADBB2', { opacity: .6 })) };
/* three rays of light; foc 1 = meet on the retina, 0 = scattered */
D.rays = function (T, foc, x0) {
  var s = '', i; x0 = x0 == null ? 0 : x0;
  for (i = -1; i <= 1; i++) s += ln('M' + x0 + ' ' + n(280 + i * 30) + 'H' + n(255 + Math.abs(i) * 4) + 'L380 ' + n(280 + i * 25), '#F2A516', 6, { 'stroke-dasharray': '22 12', 'stroke-dashoffset': n(-T * 50) });
  if (foc > 0) s += op(foc, [-1, 0, 1].map(function (i) { return ln('M382 ' + n(280 + i * 25) + 'L644 280', '#F2A516', 6, { 'stroke-dasharray': '22 12', 'stroke-dashoffset': n(-T * 50) }) }).join('') + el(646, 280, 13, 13, '#FFD34D', { stroke: '#F2A516', 'stroke-width': 4 }));
  if (foc < 1) s += op((1 - foc) * .8, [-95, -58, -22, 18, 56, 98].map(function (y, i) { return ln('M' + 408 + ' ' + n(280 + y * .3) + 'L' + n(560 - Math.abs(y) * .2) + ' ' + n(280 + y), '#DDB866', 4, { 'stroke-dasharray': '7 16', 'stroke-dashoffset': n(-T * 26 - i * 7) }) }).join(''));
  return s;
};
/* eye from the front, open. o: pupil, lid 0..1 (closing), light */
D.front = function (o) {
  var l = o.lid || 0, up = mx(-92, 40, l), dn = mx(78, 44, l), a = 'M-190 20C-120 ' + n(up - 26) + ' 90 ' + n(up - 34) + ' 190 6C110 ' + n(dn + 18) + ' -100 ' + n(dn + 24) + ' -190 20Z', id = 'ppAl';
  var s = '<clipPath id="' + id + '"><path d="' + a + '"/></clipPath>' + pa(a, '#FDFBF8') +
    g('', el(0, -4, 84, 84, 'url(#ppIris)', { stroke: '#33200F', 'stroke-width': 4 }) + el(0, -4, o.pupil || 30, o.pupil || 30, '#160E0A') + el(-22, -30, 13, 10, '#fff', { opacity: .9 }) + pa('M-196 20C-120 ' + n(up - 26) + ' 90 ' + n(up - 34) + ' 196 6L190 ' + n(up) + 'C90 ' + n(up) + ' -120 ' + n(up + 6) + '-196 20Z', '#7A4B33', { opacity: .18 }) + (o.inside || ''), { 'clip-path': 'url(#' + id + ')' }) +
    ln('M-190 20C-120 ' + n(up - 26) + ' 90 ' + n(up - 34) + ' 190 6', '#3A241A', 9) + ln('M-190 20C-100 ' + n(dn + 24) + ' 110 ' + n(dn + 18) + ' 190 6', '#9C6544', 5);
  [-150, -105, -55, 0, 55, 105, 150].forEach(function (x) { var t = (x + 190) / 380, y = Math.pow(1 - t, 3) * 20 + 3 * t * Math.pow(1 - t, 2) * (up - 26) + 3 * t * t * (1 - t) * (up - 34) + Math.pow(t, 3) * 6; s += ln('M' + x + ' ' + n(y) + 'q' + n(x * .05) + ' ' + n(mx(-16, 14, l)) + ' ' + n(x * .15) + ' ' + n(mx(-26, 22, l)), '#2B1D16', 5) });
  return s;
};
/* head from the side, facing right, about 240 tall, neck at the bottom. o: hair colour, mouth open, closed eye, cap */
D.head = function (o) {
  o = o || {}; var m = o.mouth || 0, h = o.hair || '#2B1D16';
  return pa('M-10-100C40-102 66-72 68-40C68-28 62-22 64-14L86 18C88 26 80 30 70 29C76 35 78 42 70 46L' + n(66 - m * 22) + ' ' + n(50 + m * 4) + 'L' + n(70 - m * 6) + ' ' + n(54 + m * 24) + 'C76 ' + n(58 + m * 24) + ' 74 ' + n(64 + m * 24) + ' 67 ' + n(66 + m * 22) + 'C64 ' + n(72 + m * 20) + ' 68 ' + n(78 + m * 18) + ' 62 ' + n(86 + m * 16) + 'C54 ' + n(99 + m * 14) + ' 36 ' + n(100 + m * 12) + ' 18 95C8 100 6 112 8 146L-66 146C-58 104-62 80-72 58C-98 16-92-96-10-100Z', 'url(#ppSkin)') +
    (o.nohair ? '' : pa('M58-62C40-112-42-122-78-82C-106-50-98 20-72 62C-58 66-46 56-40 40C-44 26-40 8-28-2C-26-22-22-38-4-46C20-48 44-50 58-62Z', h)) +
    el(-18, 12, 12, 19, '#C48A62') + ln('M-22 4C-10 2-12 20-20 22', '#A56B47', 3) +
    (o.shut ? ln('M36-6C44 0 52 0 58-4', '#3A241A', 4) : pa('M36-8C44-18 56-18 62-12C60-2 48 2 36-8Z', '#fff') + el(54, -9, 5, 7, '#3A241A') + ln('M34-9C44-20 56-20 63-13', '#3A241A', 4)) + ln('M32-28C42-36 54-36 62-31', h, 6) + (m ? '' : ln('M70 47C64 49 58 48 54 46', '#9A4B3A', 3.5));
};
/* head and shoulders from the front. o: hair, top colour, shield, mask, cap, old */
D.bust = function (o) {
  var h = o.hair || '#2B1D16', s = '';
  if (o.long) s += pa('M-62-20C-70-100 70-100 62-20C66 30 60 62 48 76H-48C-60 62-66 30-62-20Z', h);
  s += pa('M-112 190C-112 116-74 96-28 90H28C74 96 112 116 112 190Z', o.top || '#2E8C96') + (o.tall ? rc(-112, 188, 224, 120, 0, o.top || '#2E8C96') : '') + (o.sari ? pa('M-60 98C-20 130 30 160 70 190H112C110 140 100 112 62 98L30 90C10 112-20 112-60 98Z', o.sari) : pa('M-26 90L0 122L26 90Z', '#C48A62')) +
    rc(-20, 50, 40, 52, 16, '#C48A62') + el(-52, 2, 9, 14, '#C48A62') + el(52, 2, 9, 14, '#C48A62') + pa('M-50-14C-50-74 50-74 50-14C52 36 28 66 0 66S-52 36-50-14Z', 'url(#ppSkin)');
  s += o.cap ? pa('M-56-20C-62-92 62-92 56-20C30-36-30-36-56-20Z', '#3FA0A8') : pa(o.long ? 'M-54-4C-60-82 60-82 54-4C46-34 26-46 2-50C-22-46-46-34-54-4Z' : 'M-53-8C-64-88 64-88 53-8C48-28 42-38 30-42C10-36-16-36-30-42C-42-38-48-28-53-8Z', h);
  s += ln('M-30-18C-24-23-16-23-10-19M10-19C16-23 24-23 30-18', o.old ? '#8C857E' : '#2B1D16', 4) + el(-19, -3, 4.5, 5.5, '#2B1D16') + el(19, -3, 4.5, 5.5, '#2B1D16') + ln('M1 0C-5 14-5 20 3 20', '#A56B47', 3);
  s += o.mask ? pa('M-46 8C-20 0 20 0 46 8C46 40 26 60 0 60S-46 40-46 8Z', '#BFE3E6', { stroke: '#8CC4C9', 'stroke-width': 2 }) : ln('M-16 34C-8 43 8 43 16 34', '#8C3B2A', 4);
  if (o.old) s += ln('M-34 8C-32 12-28 14-26 14M34 8C32 12 28 14 26 14', '#A56B47', 2);
  if (o.shield) s += ln('M-4-30L46 20M44-30L-2 20', '#fff', 7, { opacity: .85 }) + el(20, -4, 24, 27, '#DDF1F8', { 'fill-opacity': .72, stroke: '#7FAEBF', 'stroke-width': 3 }) + [[10, -14], [20, -18], [30, -14], [10, 6], [20, 11], [30, 6]].map(function (q) { return el(q[0], q[1], 2, 2, '#6E9DAE') }).join('');
  return s;
};
/* ---------- shared scenes ---------- */
/* open eye on a face; i = things drawn on the eye itself (0,0 = middle of the iris, the nose is on the left) */
D.face = function (o, over) { return D.bg('url(#ppSkin)') + pa('M150 150C260 84 500 72 640 132C520 112 290 122 150 150Z', '#3A241A') + ln('M206 262C300 176 500 168 606 250', '#A56B47', 5, { opacity: .6 }) + g(mv(400, 322, 1.12), D.front(o)) + (over || '') };
D.bottle = function (y, c) { return g(mv(400, y), pa('M-11 0L-20-26H20L11 0Z', '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-44, -130, 88, 106, 14, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(-43, -92, 86, 44, 0, c || '#E0662A')) };
/* drops falling from the bottle, n times during 0..1 */
D.dripping = function (p, n) { var k = (p * n) % 1, f = cl((k - .15) / .3), h = cl((k - .45) / .35); return p >= 1 ? '' : (k > .08 && k < .45 ? D.drop(400, mx(122, 300, f * f), .8) : '') + (h > 0 && h < 1 ? op(1 - h, el(400, 320, 30 + h * 60, 12 + h * 26, 'none', { stroke: '#4FA8D8', 'stroke-width': 5 })) : '') };
/* clip that holds the lids */
D.clip = function (a) { return op(a, [-1, 1].map(function (k) { return ln('M' + k * 300 + ' 0H' + k * 190 + 'C' + k * 150 + ' 0 ' + k * 140 + ' -60 ' + k * 100 + ' -92M' + k * 190 + ' 0C' + k * 150 + ' 0 ' + k * 140 + ' 60 ' + k * 100 + ' 84', '#8C9CA4', 11) + ln('M' + k * 300 + ' 0H' + k * 190 + 'C' + k * 150 + ' 0 ' + k * 140 + ' -60 ' + k * 100 + ' -92M' + k * 190 + ' 0C' + k * 150 + ' 0 ' + k * 140 + ' 60 ' + k * 100 + ' 84', '#E3EAED', 6) }).join('')) };
/* a machine with its opening on the left at 0,0; the head rest, drawn round the head's own origin; a person sitting at the machine (a = 0..1 leaning in) */
D.machine = function (screen) { return pa('M0-16H26V-34H60V34H26V16H0Z', '#DCE6EA', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(58, -92, 200, 168, 26, '#F8FBFC', { stroke: '#8FA9B2', 'stroke-width': 3 }) + rc(86, -66, 126, 84, 10, '#26424C') + (screen || '') + rc(112, 76, 92, 52, 6, '#C9D8DD') + rc(40, 126, 240, 24, 10, '#A9BEC6') + el(232, 46, 10, 10, '#2E8C96') };
D.rest = function () { return ln('M104 250V-92', '#8FA9B2', 11) + ln('M104-58H76', '#8FA9B2', 11) + rc(66, -84, 15, 52, 7, '#2E8C96') + ln('M104 112H62', '#8FA9B2', 11) + rc(20, 102, 62, 14, 7, '#2E8C96') };
D.sit = function (a, screen, o) { o = o || {}; return D.bg() + g(mv(mx(185, 262, a), 262, 1.12), pa('M-150 300C-150 190-100 146-58 138H6C50 150 72 200 74 300Z', o.top || '#2E8C96') + D.head({ hair: o.hair || '#3A2A22' }) + (o.extra || '')) + g(mv(262, 262, 1.12), D.rest()) + g(mv(430, 253, 1.2), D.machine(screen)) + rc(0, 436, 800, 150, 0, '#C9DDE2') + rc(0, 436, 800, 12, 0, '#A9BEC6') };
/* back of the eye as the doctor sees it, radius 120 */
D.fundus = function () { return rc(-130, -130, 260, 260, 0, '#E98A55') + el(-34, 0, 32, 38, '#F7C98B') + el(-36, 0, 13, 16, '#FFF0CF') + ['M-36-6C-34-44-10-76 40-84', 'M-36 6C-34 44-10 76 40 84', 'M-38-6C-46-50-70-70-100-78', 'M-38 6C-46 50-70 70-100 78'].map(function (q) { return ln(q, '#A82F22', 5) + ln(q, '#D0543F', 2, { transform: 'translate(8 3)' }) }).join('') + el(58, 2, 15, 15, '#B5502E', { opacity: .55 }) };
/* three rays that meet at fx (the retina is at 646); dist = spread drawn past that point */
D.focus = function (T, fx, w, x0) { var o = { 'stroke-dasharray': '22 12', 'stroke-dashoffset': n(-T * 50) }, c = '#F2A516'; w = w || 25; return [-1, 0, 1].map(function (i) { var y = 280 + i * w, e = 280 - i * w * (646 - fx) / (fx - 382); return ln('M' + (x0 == null ? 0 : x0) + ' ' + n(280 + i * (w + 5)) + 'H258L380 ' + n(y) + 'L' + n(Math.min(fx, 646)) + ' ' + (fx > 646 ? n(280 + i * w * (fx - 646) / (fx - 382)) : 280) + (fx < 640 ? 'L646 ' + n(e) : ''), c, 6, o) }).join('') + el(646, 280, 10, fx < 640 ? 10 + w * (646 - fx) / (fx - 382) : 12, '#FFD34D', { stroke: c, 'stroke-width': 4 }) };
D.small = function (s) { return g('translate(-95 42) scale(.85)', s) };
D.dots = function () { var s = '', i; for (i = 0; i < 6; i++) s += el(462 + i * 7.6, 276 - i * .4, 4, 4, '#8FA9B2'); return s };
/* row of round signs on the right of the last picture. kinds: drop, car, date, hand, sun, swim, brush, food, clock */
D.signs = function (p, k, x, y0, gap) { return k.map(function (q, i) { var t = sg(p, .2 + i * .17, .32 + i * .17), c = '#2E8C96', no = '', s = { drop: D.drop(0, 2, 1.7), car: pa('M-28 10C-28 0-22-2-18-2L-10-18H12L20-2C28-2 30 2 30 10Z', '#E0662A') + el(-14, 12, 7, 7, '#33444B') + el(16, 12, 7, 7, '#33444B'), date: rc(-24, -20, 48, 44, 6, '#F4F8F9', { stroke: c, 'stroke-width': 4 }) + rc(-24, -20, 48, 13, 4, c) + ln('M-10 8L-2 16L13-1', '#2F9E5B', 6),
    hand: pa('M-22-2C-10-18 12-18 22-2C12 12-10 12-22-2Z', '#fff', { stroke: '#23424C', 'stroke-width': 4 }) + el(0, -3, 7, 7, '#6E4120') + ln('M26 26L8 8', '#C48A62', 13), sun: ln('M-30-4H30', '#23424C', 5) + rc(-29, -6, 25, 19, 8, '#23424C') + rc(4, -6, 25, 19, 8, '#23424C'), swim: ln('M-26 8C-16-2-10 18 0 8S16-2 26 8M-26 22C-16 12-10 32 0 22S16 12 26 22', '#4FA8D8', 5) + el(8, -12, 8, 8, '#C48A62') + ln('M-20-2L0-8', '#C48A62', 8), brush: ln('M-28 14L26-14', c, 7) + ln('M8-18L14-6M15-21L21-9M1-15L7-3', '#8FD0EE', 5), food: pa('M-24-4H24C22 16 12 24 0 24S-22 16-24-4Z', '#E0662A') + ln('M6-10L24-28', '#8FA9B2', 5) + el(-6, -6, 14, 5, '#F7E3A6'), nut: pa('M-20-12C-20-26 20-26 20-12C20 10 8 24 0 26C-8 24-20 10-20-12Z', '#9C6544') + ln('M-10-8C-8 4-4 12 0 18', '#C48A62', 4), clock: el(0, 0, 27, 27, '#F4F8F9', { stroke: c, 'stroke-width': 4 }) + ln('M0-15V0L11 8', '#23424C', 5), smoke: rc(-30, 4, 44, 11, 2, '#FDFEFE', { stroke: '#8FA9B2', 'stroke-width': 2 }) + rc(14, 4, 13, 11, 2, '#E0662A') + ln('M20-4C14-12 26-16 20-26', '#8FA9B2', 4), retain: ln('M-26-14C-24 30 24 30 26-14', '#58B2DD', 11) + ln('M-26-14C-24 30 24 30 26-14', '#DDF1F8', 6), straw: pa('M-15-8H15L11 26H-11Z', '#CFE9F5', { stroke: c, 'stroke-width': 3 }) + ln('M2 16L10-28H20', '#E0662A', 5) }[q.replace('no-', '')];
  if (/^no-/.test(q)) no = ln('M-35 35L35-35', '#C0392B', 6); return g(mv(x == null ? 690 : x, (y0 || 150) + i * (gap || 122), mx(.7, 1, t)), op(t, el(0, 0, 50, 50, '#fff', { stroke: no ? '#C0392B' : c, 'stroke-width': 4 }) + s + no)) }).join('') };
/* ---------- a back tooth cut open, in gum and bone. Origin: middle of the neck of the tooth ---------- */
var M = { crown: 'M-98 0C-112-50-112-110-92-142C-78-160-50-152-34-140C-16-128 16-128 34-140C50-152 78-160 92-142C112-110 112-50 98 0C60 16-60 16-98 0Z', body: 'M-84 0C-92-44-90-92-74-112C-50-126-24-108 0-106C24-108 50-126 74-112C90-92 92-44 84 0C80 80 84 160 62 212C52 222 42 214 38 200C28 150 22 90 0 76C-22 90-28 150-38 200C-42 214-52 222-62 212C-84 160-80 80-84 0Z', stump: 'M-76 2C-72-40-68-80-58-96C-40-108-20-98 0-96C20-98 40-108 58-96C68-80 72-40 76 2C80 80 84 160 62 212C52 222 42 214 38 200C28 150 22 90 0 76C-22 90-28 150-38 200C-42 214-52 222-62 212C-84 160-80 80-76 2Z',
  pulp: 'M-34-60C-20-72 20-72 34-60C44-40 40 10 46 60C52 110 58 160 54 196C50 160 36 90 20 50C10 36-10 36-20 50C-36 90-50 160-54 196C-58 160-52 110-46 60C-40 10-44-40-34-60Z' };
D.M = M;
/* r = how red the gum is */
D.bed = function (r, flat) { return pa('M-700 8C-400-10-200-16-98-10' + (flat || 'L98-10') + 'C200-16 400-10 700 8V420H-700Z', D.mixc('#EE9C97', '#DF6F68', r || 0)) + pa('M-700 62C-400 46-200 44-112 50' + 'L112 50' + 'C200 44 400 46 700 62V420H-700Z', '#F3E3C6') + [[-300, 110], [-210, 190], [-330, 230], [-150, 260], [170, 120], [260, 200], [330, 120], [160, 250], [0, 270]].map(function (q) { return el(q[0], q[1], 9, 6, '#E3CDA4') }).join('') };
/* o: stump (shaped for a crown), pulp colour or '' for none, on = drawn over the tooth */
D.molar = function (o) { o = o || {}; var s = o.stump ? '' : pa(M.crown, '#FFFEFA', { stroke: '#D5C9B4', 'stroke-width': 3 }); return s + pa(o.stump ? M.stump : M.body, '#F3DFB4', { stroke: '#D9C08A', 'stroke-width': 2.5 }) + (o.pulp === '' ? '' : pa(M.pulp, o.pulp || '#EFA08F')) + (o.on || '') };
D.cap = function (c) { return pa('M-98 4C-112-50-112-110-92-142C-78-160-50-152-34-140C-16-128 16-128 34-140C50-152 78-160 92-142C112-110 112-50 98 4L76 2C72-40 68-80 58-96C40-108 20-98 0-96C-20-98-40-108-58-96C-68-80-72-40-76 2Z', c || '#F7F3EA', { stroke: '#BFB49C', 'stroke-width': 3 }) + ln('M-84-110C-90-80-88-50-84-26', '#fff', 7) };
/* numb area, drawn as a soft blue glow */
D.numb = function (a, r) { return op(a * .55, el(0, 20, r || 190, (r || 190) * .9, '#8CC9EE')) };
/* the dental scene: three back teeth in gum and bone. mid = drawn in place of the middle tooth, r = red gum */
D.jaw = function (mid, r, o) { o = o || {}; return D.bg() + g(mv(400, 262, 1.02), D.bed(r || 0, o.flat) + g(mv(-226, 0), D.molar()) + g(mv(226, 0), D.molar()) + mid) };
/* dentist's drill: the tip of the bur is at 0,0 */
D.drill = function (T) { var w = Math.sin((T || 0) * 50) * 1.2; return g(mv(w, 0), pa('M-5-4L0 0L5-4V-44H-5Z', '#C8D3D8', { stroke: '#6B7C84', 'stroke-width': 2 }) + ln('M-4-10L4-16M-4-20L4-26M-4-30L4-36', '#6B7C84', 1.6)) + rc(-22, -96, 44, 54, 12, '#F4F8F9', { stroke: '#8FA9B2', 'stroke-width': 3 }) + g(mv(0, -76, 1, -24), rc(10, -15, 400, 30, 13, 'url(#ppSteel)', { stroke: '#6B7C84', 'stroke-width': 2 })) };
/* opening in the top of the tooth */
M.open = 'M-30-150C-20-144 20-144 30-150L27-60C12-70-12-70-27-60Z';
D.star = function (x, y, s, T) { var a = .6 + .4 * Math.sin(T * 3 + x); return g(mv(x, y, s * a), pa('M0-26L6-6L26 0L6 6L0 26L-6 6L-26 0L-6-6Z', '#fff', { stroke: '#8CC4D8', 'stroke-width': 2 })) };
/* a step may be written short: [seconds, title, text, feel, warning, labels, drawing, warning heading]; a label: [x, y, label x, label y, text, from, to] */
function add(id, o) { o.steps = o.steps.map(function (a) { return Array.isArray(a) ? { s: a[0], t: a[1], c: a[2], feel: a[3] || undefined, warn: a[4] || undefined, l: a[5] || [], f: a[6], warnh: a[7] } : a }); o.steps.forEach(function (s) { (s.l || []).forEach(function (b) { if (b[5] != null) b.from = b[5]; if (b[6] != null) b.to = b[6] }) }); OPS[id] = o; if (waits[id]) { waits[id].forEach(function (f) { f() }); delete waits[id] } }
function still(id, i, p) { var s = OPS[id].steps[i]; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">' + DEFS + s.f(p == null ? .8 : p, (p == null ? .8 : p) * s.s, 0) + '</svg>' }
/* ---------- player ---------- */
var waits = {}, UI = {
  play: ['Play', 'चलाएँ', 'ચલાવો'], start: ['Watch the animation', 'एनिमेशन देखें', 'એનિમેશન જુઓ'], pause: ['Pause', 'रोकें', 'રોકો'], prev: ['Previous step', 'पिछला चरण', 'પાછળનું પગલું'], next: ['Next step', 'अगला चरण', 'આગળનું પગલું'], again: ['Watch again', 'फिर से देखें', 'ફરી જુઓ'],
  step: ['Step {a} of {b}', 'चरण {a} / {b}', 'પગલું {a} / {b}'], feel: ['What you feel', 'आपको क्या महसूस होगा', 'તમને શું લાગશે'], warn: ['Contact us the same day', 'उसी दिन हमसे संपर्क करें', 'તે જ દિવસે અમારો સંપર્ક કરો'], lang: ['Language', 'भाषा', 'ભાષા'], steps: ['Steps', 'चरण', 'પગલાં'] };
function load(id, f) {
  if (OPS[id]) return f(); if (waits[id]) return waits[id].push(f); waits[id] = [f];
  var s = document.createElement('script'); s.src = BASE + id + '.js' + (VER ? '?' + VER : ''); document.head.appendChild(s);
}
function mount(box, id) {
  var O = OPS[id], N = O.steps.length, t = 0, i = 0, T = 0, on = false, last = 0, seen = true, raf = 0, begun = false, dead = false, follow = box.hasAttribute('data-page-lang'), root = document.documentElement, lg = follow ? pageLang() : box.getAttribute('data-lang') || 'en';
  function pageLang() { var l = root.getAttribute('data-sl'); return L.indexOf(l) > 0 ? l : 'en' }
  function x(a) { return a[L.indexOf(lg)] }
  function ic(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>' }
  var PL = 'M7 4.5v15l12.5-7.5z', PS = 'M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z', AG = 'M12 5V1.5L6.5 6.5 12 11.5V8a5 5 0 1 1-5 5H4a8 8 0 1 0 8-8z';
  box.innerHTML = '<div class="pp-stage"><div class="pp-pic"></div><button type="button" class="pp-big"></button></div><div class="pp-bar"><button type="button" class="pp-b" data-k="prev"></button><button type="button" class="pp-b pp-main" data-k="play"></button><button type="button" class="pp-b" data-k="next"></button><div class="pp-segs" role="group"></div></div>' +
    '<div class="pp-txt" aria-live="polite"><p class="pp-no"></p><p class="pp-h"></p><p class="pp-c"></p><p class="pp-f"></p><p class="pp-w"></p></div>' + (follow ? '' : '<div class="pp-lang" role="group">' + [['en', 'English'], ['hi', 'हिन्दी'], ['gu', 'ગુજરાતી']].map(function (q) { return '<button type="button" lang="' + q[0] + '" data-l="' + q[0] + '">' + q[1] + '</button>' }).join('') + '</div>');
  function q(s) { return box.querySelector(s) }
  var pic = q('.pp-pic'), big = q('.pp-big'), segs = q('.pp-segs'), B = {}, a;
  [].forEach.call(box.querySelectorAll('.pp-b'), function (b) { B[b.getAttribute('data-k')] = b });
  B.prev.innerHTML = ic('M6 5h2.6v14H6zM19 5v14L9.5 12z'); B.next.innerHTML = ic('M15.4 5H18v14h-2.6zM5 5l9.5 7L5 19z');
  for (a = 0; a < N; a++) segs.innerHTML += '<button type="button" data-i="' + a + '"><i></i></button>';
  /* time to read a step: about 2.6 words a second; the drawing slows a little and then waits for the reader */
  function read(j) { var s = O.steps[j], w = (x(s.t) + ' ' + x(s.c) + ' ' + (s.feel ? x(s.feel) : '') + ' ' + (s.warn ? x(s.warn) : '')).split(/\s+/).length; return 1.5 + w / 2.6 }
  function anim(j) { return Math.min(O.steps[j].s * 1.35, Math.max(O.steps[j].s, read(j) * .8)) }
  function total(j) { return Math.max(anim(j) + .6, read(j)) }
  function draw() {
    var cov = !begun && O.cover, k0 = cov ? cov[0] : i, s = O.steps[k0], p = cov ? cov[1] : cl(t / anim(i)), k = Math.max(pic.clientWidth, 260) / W, fs = Math.max(21, 14.5 / k), lab = '';
    (cov ? [] : s.l || []).forEach(function (b) { var q = b.at ? b.at(p) : b, al = sg(p, b.from == null ? .12 : b.from, (b.from == null ? .12 : b.from) + .08) * (b.to ? 1 - sg(p, b.to, b.to + .05) : 1); if (al < .02) return; var w = x(b[4]), hgt = fs * 1.55, c = document.createElement('canvas').getContext('2d'); c.font = '600 ' + fs + 'px Hind,"Hind Vadodara",Roboto,sans-serif'; var wd = c.measureText(w).width + fs * 1.1, lx = cl(b[2] - wd / 2, 8, W - wd - 8), ly = cl(b[3] - hgt / 2, 8, H - hgt - 8);
      lab += op(al, ln('M' + b[0] + ' ' + b[1] + 'L' + n(cl(b[2], lx + 12, lx + wd - 12)) + ' ' + n(ly + hgt / 2), '#23424C', 2.6) + el(b[0], b[1], 6, 6, '#23424C') + rc(lx, ly, wd, hgt, n(hgt / 2), '#fff', { stroke: '#23424C', 'stroke-width': 2 }) + '<text x="' + n(lx + wd / 2) + '" y="' + n(ly + hgt * .69) + '" text-anchor="middle" font-size="' + n(fs) + '" font-weight="600" fill="#1C343C">' + w + '</text>') });
    pic.innerHTML = '<svg viewBox="0 0 800 560" role="img" aria-label="' + x(s.t) + '">' + DEFS + s.f(p, cov ? p * s.s : T, L.indexOf(lg)) + lab + '</svg>';
    var c = segs.children, j; for (j = 0; j < N; j++) c[j].firstChild.style.width = (j < i ? 100 : j > i || cov ? 0 : cl(t / total(i)) * 100) + '%';
  }
  function text() {
    var s = O.steps[i], end = i === N - 1 && t >= total(i); box.lang = lg; box.setAttribute('aria-label', x(O.title));
    q('.pp-no').textContent = x(UI.step).replace('{a}', i + 1).replace('{b}', N); q('.pp-h').textContent = x(s.t); q('.pp-c').textContent = x(s.c);
    q('.pp-f').innerHTML = s.feel ? '<b>' + x(UI.feel) + '</b> ' + x(s.feel) : ''; q('.pp-w').innerHTML = s.warn ? '<b>' + x(s.warnh || UI.warn) + '</b> ' + x(s.warn) : '';
    B.play.innerHTML = ic(end ? AG : on ? PS : PL) + '<span>' + x(end ? UI.again : on ? UI.pause : UI.play) + '</span>'; big.innerHTML = ic(PL) + '<span>' + x(UI.start) + '</span>'; big.hidden = begun;
    B.prev.setAttribute('aria-label', x(UI.prev)); B.next.setAttribute('aria-label', x(UI.next)); B.prev.disabled = i === 0; B.next.disabled = i === N - 1; segs.setAttribute('aria-label', x(UI.steps));
    [].forEach.call(segs.children, function (b, j) { b.setAttribute('aria-label', (j + 1) + '. ' + x(O.steps[j].t)); if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current') });
    [].forEach.call(box.querySelectorAll('.pp-lang button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-l') === lg) });
  }
  function tick(now) {
    raf = 0; if (!on || dead) return; var dt = Math.min(.1, (now - last) / 1000);
    if (now - last >= 30) { last = now; if (seen) { t += dt; T += dt; if (t >= total(i)) { if (i < N - 1) { i++; t = 0; text() } else { t = total(i); on = false; text() } } draw() } }
    if (on) raf = requestAnimationFrame(tick);
  }
  function play(v) { on = v; begun = true; if (v && i === N - 1 && t >= total(i)) { i = 0; t = 0 } last = performance.now(); text(); draw(); if (v && !raf) raf = requestAnimationFrame(tick) }
  function go(j) { i = cl(j, 0, N - 1); t = on ? 0 : anim(i) * .8; T = on ? T : t; begun = true; text(); draw() }
  big.onclick = function () { play(true); B.play.focus({ preventScroll: true }) }; B.play.onclick = function () { play(!on) }; B.prev.onclick = function () { go(i - 1) }; B.next.onclick = function () { go(i + 1) };
  segs.onclick = function (e) { var b = e.target.closest('button'); if (b) go(+b.getAttribute('data-i')) };
  box.onclick = function (e) { var b = e.target.closest('.pp-lang button'); if (b) { lg = b.getAttribute('data-l'); text(); draw() } };
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting }).observe(q('.pp-stage'));
  if (window.ResizeObserver) new ResizeObserver(function () { if (!dead) draw() }).observe(pic);
  var mo; if (follow && window.MutationObserver) { mo = new MutationObserver(function () { var l = pageLang(); if (l !== lg) { lg = l; text(); draw() } }); mo.observe(root, { attributes: true, attributeFilter: ['data-sl'] }) }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!dead) draw() });
  /* the cover picture is a finished moment of the animation */
  text(); draw();
  return { set: function (j, p, l) { on = false; begun = true; if (l) lg = l; i = j; t = p * anim(j); T = t; text(); draw() }, stop: function () { dead = true; on = false; if (mo) mo.disconnect() }, play: play };
}
function open(box, id) { load(id, function () { if (box._pp) box._pp.stop(); box._pp = mount(box, id) }) }
/* main page: tiles with data-pp open their topic in the one player above; the address keeps it (#scaling) */
function hub() {
  var box = document.querySelector('.pp[data-hub]'), T = [].slice.call(document.querySelectorAll('a[data-pp]')); if (!box) return;
  function show(id, scroll) { if (!T.some(function (a) { return a.getAttribute('data-pp') === id })) return false; T.forEach(function (a) { if (a.getAttribute('data-pp') === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current') }); [].forEach.call(document.querySelectorAll('[data-pp-more]'), function (m) { m.hidden = m.getAttribute('data-pp-more') !== id }); open(box, id); if (scroll) box.parentNode.scrollIntoView({ block: 'start' }); return true }
  T.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var id = a.getAttribute('data-pp'); try { history.replaceState(null, '', '#' + id) } catch (x) {} show(id, true) }) });
  function hash(s) { return show(location.hash.slice(1), s) }
  window.addEventListener('hashchange', function () { hash(true) }); hash(true) || show(T[0].getAttribute('data-pp'), false);
  [].forEach.call(document.querySelectorAll('.pp-page-lang button'), function (b) { function mark() { b.setAttribute('aria-pressed', b.getAttribute('data-l') === (document.documentElement.getAttribute('data-sl') || 'en')) } mark(); b.addEventListener('click', function () { var l = b.getAttribute('data-l'), r = document.documentElement; r.setAttribute('data-sl', l); r.lang = l; try { localStorage.setItem('sg-lang', l) } catch (x) {} [].forEach.call(b.parentNode.children, function (c) { c.setAttribute('aria-pressed', c === b) }) }) });
}
if (typeof document !== 'undefined') { var boot = function () { [].forEach.call(document.querySelectorAll('.pp[data-topic]'), function (b) { open(b, b.getAttribute('data-topic')) }); hub() }; document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot() }
return { add: add, ops: OPS, d: D, still: still, open: open, langs: L };
})();
if (typeof module !== 'undefined') module.exports = PP;
