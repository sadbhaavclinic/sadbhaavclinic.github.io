/* Animated procedures: chalazion, injection into the vitreous, needle and sub-Tenon's blocks, YAG capsulotomy, laser iridotomy.
   Needs core.js (chalazion also needs lids.js). */
(function () {
'use strict';
var mix = SP.mix, along = SP.along, part = SP.part, clamp = SP.clamp, arc = SP.arc, V = SP.vessels, piv = SP.piv, RD = Math.PI / 180, gp = SP.gp;
function face(g, x, y, w) { g.skin(-300, -300, 1700, 1300); g.sv(function (c) { c.translate(x, y - 30); c.scale(1.35, .7); g.ell(0, 0, w * .43, w * .43, g.rad(0, 0, 40, w * .43, ['rgba(110,50,30,.2)', 'rgba(110,50,30,0)'])) }) }
function frame(g, w, h, f) { var a = g.w, b = g.h; g.w = w; g.h = h; f(); g.w = a; g.h = b }
function Ec(v, s, T) { var E = function (k) { return typeof v === 'function' ? v(k) : v }; E.s = s; E.p = .5; E.T = T || 0; return E }
/* ================= CHALAZION ================= */
var CX = 560, CY = 330;
function chFront(g, E, heal) {
  g.cam(500, 340, 1); face(g, 500, 340, 640); var s = E.s, sq = s === 6 ? E(6, .1, .3) * (1 - E(6, .55, .75)) : 0, sh = sq;
  var up = null; if (sh > .01) up = [[-.5, -9], [-.36, -66], [-.18, -102], [0, -110], [.2, -86], [.36, -36], [.45, 8], [.5, 32]].map(function (p) { return [500 + p[0] * 640, 340 + mix(p[1], [-9, 50, 92, 108, 94, 64, 42, 32][[-.5, -.36, -.18, 0, .2, .36, .45, .5].indexOf(p[0])], sh)] });
  g.eyeFront({ x: 500, y: 340, w: 640, med: 1, mrd1: 108, mrd2: 108, up: up });
  var b = heal ? 0 : s === 6 ? .28 * (1 - E(6, .6, 1)) : 1; if (b > 0) { g.al(b, function () { g.ell(548, 202, 52, 30, g.rad(540, 190, 3, 54, ['rgba(255,214,190,.95)', 'rgba(222,150,122,.85)', 'rgba(190,96,76,.35)', 'rgba(190,96,76,0)'])); g.ell(538, 190, 14, 6, 'rgba(255,245,235,.65)', null, 0, -14) }) }
  if (s === 0) g.use(E, 0, .35, .85, 'sponge', function (t) { return [548 + 12 * Math.sin(t * 14), 186, -70] });
  g.use(E, 1, .1, .7, 'cannula', function (t) { return [mix(474, 500, t), mix(196, 200, t), 200, t] });
  if (E(1, .3, .6) && s === 1) g.al(E(1, .3, .6) * .5, function () { g.ell(544, 190, 86, 34, 'rgba(255,225,205,.6)') });
  if (sq > 0) g.at(520, 330, 0, 1, function () { g.al(clamp(sq * 1.5, 0, 1), function () { g.sv(function () { g.shadow(14, 'rgba(60,20,10,.5)', 0, 6); g.shape([[-210, -120], [0, -150], [210, -120], [240, 20], [190, 140], [0, 170], [-190, 140], [-240, 20]], g.lin(0, -150, 0, 170, ['#ffffff', '#f3efe6', '#dcd6c8']), '#c9c1ae', 2) }); for (var i = 0; i < 9; i++) g.line([[-190 + i * 48, -110], [-180 + i * 46, 130]], 'rgba(170,160,140,.25)', 2) }) });
}
function chal(g, E) {
  var s = E.s; if (s < 2 || s > 5) return chFront(g, E);
  g.cam(500, 340, 1); face(g, 500, 340, 640); var ev = E(2, .1, .45), cl = E(2, .5, .8) - E(5, .75, .95), cut = E(3, .2, .7), cur = E(4, .1, .9), cap = E(5, .1, .6), i;
  /* eye looking down, below the turned lid */
  g.clip([[170, 300], [830, 300], [830, 640], [170, 640]], function () { g.shape([[190, 330], [330, 430], [500, 462], [680, 430], [820, 340], [700, 250], [300, 250]], '#f6eee8', '#b5705a', 5); g.clip([[190, 330], [330, 430], [500, 462], [680, 430], [820, 340], [700, 250], [300, 250]], function () { g.iris(500, 500, 130, 42) }) }, false);
  var top = 190 + 60 * (1 - ev), S = [[206, 332], [240, top + 60], [340, top + 8], [500, top - 10], [660, top + 8], [764, top + 60], [806, 332], [720, 392], [600, 418], [500, 424], [390, 418], [280, 390]];
  g.sv(function () { g.shadow(14, 'rgba(70,20,10,.55)', 0, 5); g.shape(S, g.lin(0, top, 0, 420, ['#f0a79c', '#e58b82', '#cf6b66']), '#a5524d', 2) });
  g.clip(S, function () { for (i = 0; i < 24; i++) g.line([[250 + i * 23, top + 14], [252 + i * 22.5, 400]], 'rgba(250,220,170,.32)', 5); g.vess(V(71, 250, 400, -40, 190, 2.6, 3), 'rgba(170,25,30,.5)'); g.vess(V(73, 760, 390, 220, 190, 2.6, 3), 'rgba(170,25,30,.5)'); g.vess(V(79, 500, 420, 270, 150, 2.4, 3), 'rgba(170,25,30,.45)') }, true);
  g.line([S[1], S[2], S[3], S[4], S[5]], '#f3cdb8', 13); var L = SP.sample([S[1], S[2], S[3], S[4], S[5]]); for (i = 2; i < L.length - 1; i += 2) g.line([L[i], [L[i][0] + (L[i][0] - 500) * .04, L[i][1] - 24], [L[i][0] + (L[i][0] - 500) * .09, L[i][1] - 40]], '#23130d', 2.8);
  /* lump */
  var k = 1 - .85 * cur; g.ell(CX, CY, 56, 50, g.rad(CX - 8, CY - 8, 4, 58, ['rgba(250,232,190,' + (.95 * k + .05) + ')', 'rgba(222,170,140,' + .8 * k + ')', 'rgba(190,80,80,.12)', 'rgba(190,80,80,0)']));
  if (cut > 0) { var y0 = CY - 38, y1 = mix(y0, CY + 36, cut), w = 4 + 11 * E(4, 0, .3) - 4 * cap; g.shape([[CX, y0 - 4], [CX + w, mix(y0, y1, .35)], [CX + w * .8, mix(y0, y1, .7)], [CX, y1 + 4], [CX - w * .8, mix(y0, y1, .7)], [CX - w, mix(y0, y1, .35)]], '#7d1b18', '#f3c0b4', 2);
    if (s === 3) g.drops([[CX, CY + 10], [CX + 8, CY + 60], [CX + 12, CY + 96]], 4, E.T, .3, 5, '#e9d9a8') }
  if (cl > 0) { g.al(clamp(cl * 1.4, 0, 1), function () { g.sv(function () { g.shadow(9, 'rgba(40,10,5,.55)', 1, 4); g.ell(CX, CY, 88, 80, null, '#59636c', 17) }); g.ell(CX, CY, 88, 80, null, '#cfd7dd', 12); g.ell(CX - 2, CY - 3, 88, 80, null, '#ffffff', 3); [-11, 11].forEach(function (d) { g.line([[CX - 88, CY + d * .5], [CX - 230, CY + 60 + d], [-60, CY + 150 + d * 2.4]], '#59636c', 15); g.line([[CX - 88, CY + d * .5], [CX - 230, CY + 60 + d], [-60, CY + 150 + d * 2.4]], '#dfe5ea', 9) }); g.ell(CX - 190, CY + 45, 13, 13, g.rad(CX - 192, CY + 42, 1, 13, ['#fff', '#8d979f']), '#59636c', 1.5) }) }
  g.use(E, 2, .04, .44, 'sponge', function (t) { return [500, mix(250, 220, t), -88] });
  g.use(E, 3, .14, .76, 'blade', function (t) { return [CX, mix(CY - 38, CY + 36, t), 38] });
  g.use(E, 4, .08, .92, 'scoop', function (t, u) { return [CX - 6 + 16 * Math.cos(u * 26), CY + 6 + 20 * Math.sin(u * 26), 42] }, { s: .8 });
  if (s === 4) for (i = 0; i < 9; i++) { var a = E(4, .1 + i * .08, .2 + i * .08); if (a > 0) g.al(a, function () { g.ell(CX + 128 + (i % 3) * 22, CY + 60 + Math.floor(i / 3) * 18, 10, 7, '#efe0b4', '#c4ad70', 1) }) }
  g.use(E, 5, .06, .3, 'forceps', function () { return [CX + 8, CY - 6, -40, .1] }); g.use(E, 5, .16, .62, 'scissors', function (t) { return [CX - 4 + 8 * t, CY + 22 - 30 * t, 48, Math.abs(Math.sin(t * 12))] }, { s: .85 });
}
function chalSide(g, E) {
  var s = E.s, cur = s >= 4 ? E(4, .1, .9) : 0, cut = E(3, .2, .7); g.tf = [90, 330, 1.35]; g.c.translate(90, 330); g.c.scale(1.35, 1.35); if (!SP.lidSec) return;
  var r = SP.lidSec(g, { up: -26, lo: 22 }), f = r.U, c = f(17, 146), k = 1 - .8 * cur;
  g.at(c[0], c[1], -43, 1, function () { g.ell(0, 0, 21 * k + 4, 15 * k + 2, g.rad(-3, -3, 1, 22, ['#fbeec0', '#e8c987', '#c98d62']), '#9c6a45', 1.3); if (cut > 0) g.shape([[-6 * cut, -4], [6, -4], [4, -17 * cut - 2], [-4, -17 * cut - 2]].map(function (p) { return [p[1] - 2, p[0]] }), '#7d1b18') });
}
SP.op('chalazion', {
  name: 'Chalazion', mainTitle: 'Upper lid, right eye', sideTitle: 'The lid and eye from the side', main: chal, side: chalSide,
  steps: [
    { t: 'Be sure of the diagnosis', d: 9, say: 'A firm, painless lump in the lid that has not settled after weeks of warm compresses. The skin slides over it.', pearl: 'Many small ones settle on their own. A steroid injection into the lump is another option, best avoided in dark skin over the front because it can leave a pale patch.', trap: 'A lump that keeps coming back, loses lashes or looks odd may be sebaceous carcinoma. Take a biopsy.', tools: 'Torch, a careful look at both sides of the lid', ml: [['Firm lump, skin moves freely', 548, 196, 790, 120, .1]], sl: [['Lump inside the tarsus', 98, -110, 440, 60]] },
    { t: 'Numb the lid', d: 8, say: 'Put anaesthetic drops in the eye. Inject lignocaine with adrenaline under the skin around the lump.', pearl: 'Keep the needle parallel to the lid and pointed away from the eye. Wait five minutes.', tools: 'Fine needle, lignocaine with adrenaline', ml: [['Around the lump, not into it', 520, 196, 790, 110, .35]] },
    { t: 'Clamp and turn the lid', d: 10, say: 'Turn the lid inside out. Place the clamp with its open ring on the inner side, round the lump, and tighten it just enough.', pearl: 'The clamp does three jobs: it steadies the lid, protects the eye and stops the bleeding.', tools: 'Chalazion clamp', ml: [['Clamp ring round the lump', 640, 384, 840, 520, .8], ['Lid margin', 500, 184, 760, 90, .5]] },
    { t: 'Cut in line with the glands', d: 9, say: 'Cut the conjunctiva and tarsus vertically, at right angles to the lid margin. Stop 2 to 3 mm short of the margin.', pearl: 'The glands run vertically. A cut along them spares their neighbours.', trap: 'Cutting through the margin leaves a notch. Cutting right through the lid leaves a hole in the skin.', tools: 'No. 11 or No. 15 blade', ml: [['Vertical cut', CX, 350, 820, 470, .6], ['Stop short of the margin', CX, 288, 800, 110, .7]] },
    { t: 'Scoop it out', d: 10, say: 'Pass the curette in and turn it against every wall until no more soft material comes.', pearl: 'Feel for pockets on each side. A missed pocket is why it comes back.', tools: 'Chalazion curette', ml: [['Soft, greasy contents', 710, 402, 850, 560, .4]], sl: [['Cavity emptied', 98, -110, 440, 60, .8]] },
    { t: 'Remove thick walls', d: 9, say: 'Snip away thick capsule that stays behind. Leave the cut open; it needs no stitch. Release the clamp slowly.', pearl: 'Send the tissue to the laboratory if the lump came back, looks unusual, or the patient is older.', tools: 'Fine scissors, toothed forceps', ml: [['Capsule trimmed', CX, 336, 820, 500, .3]] },
    { t: 'Press', d: 9, say: 'Turn the lid back and press firmly for 5 to 10 minutes. Give antibiotic ointment for a week.', pearl: 'Tell the patient the lid stays swollen for days, and that new ones can form. Lid hygiene lowers the chance.', trap: 'Sending the patient off before the bleeding stops.', tools: 'Gauze pad, antibiotic ointment', ml: [['Lid flat again', 548, 200, 790, 120, .85]] }
  ],
  compare: { title: 'Before and after', before: 'A firm lump in the upper lid.', after: 'A smooth lid. The cut is on the inside, so there is no skin scar.', drawBefore: function (g, T) { g.sv(function (c) { c.scale(.5, .588); frame(g, 1000, 680, function () { chFront(g, Ec(0, -1, T)) }) }) }, drawAfter: function (g, T) { g.sv(function (c) { c.scale(.5, .588); frame(g, 1000, 680, function () { chFront(g, Ec(0, -1, T), 1) }) }) } }
});
/* ================= INTRAVITREAL INJECTION ================= */
var VX = 540, VY = 300, VR = 150, MM = 25.6, SA = 135;
function pt(a, r) { return [VX + Math.cos(a * RD) * r, VY + Math.sin(a * RD) * r] }
var SITE = pt(SA, VR + 4 * MM);
function ivt(g, E) {
  var s = E.s, z = 1 + .3 * (E(3, 0, .15) - E(7, 0, .2)), i; g.cam(mix(500, 440, (z - 1) / .3), mix(340, 370, (z - 1) / .3), z);
  var spec = E(2, .3, .7) - E(7, .1, .3), pv = E(1, .1, .3) * (1 - E(2, 0, .2)) + (E(5, .02, .1) - E(5, .25, .4)) * .4;
  if (s < 2) { face(g, 540, 300, 640); g.eyeFront({ x: 540, y: 300, w: 660, med: 1, mrd1: 110, mrd2: 118 }) } else {
    g.field(520, 330, 235, { kx: 2.05, ky: 1.6, inside: function () { g.globe({ x: VX, y: VY, r: VR, R: 720, pr: 50 }) } }); if (spec > .02) g.al(spec, function () { g.speculum(VX, VY + 10, VR * 1.25, 1) }) }
  if (s === 0) g.al(E(0, .2, .35), function () { g.line([[250, 96], [300, 120]], '#7b46b8', 7); g.line([[262, 86], [300, 120], [286, 82]], '#7b46b8', 7) });
  if (s === 1) { g.al(pv * .5, function () { g.ell(540, 300, 430, 250, 'rgba(178,100,20,.65)') }); g.drops([[600, 30], [580, 130], [545, 260]], 4, E.T, .5, 9, 'rgba(178,96,18,.9)') }
  if (s === 5 && pv > 0) g.al(pv, function () { g.ell(SITE[0], SITE[1], 60, 48, 'rgba(178,100,20,.6)') });
  if (s >= 3 && s < 7) { var m = E(3, .15, .45); if (s === 3) { g.al(m, function () { g.line([pt(SA, VR), SITE], '#1D4E89', 4) }); if (E(3, .5, .55)) g.ell(SITE[0], SITE[1], 6, 6, '#2f55b8') } }
  if (s >= 5 && s < 7 || s === 4 && E.p > .5) { }
  if (s === 6 || s === 7) g.al(s === 6 ? E(6, .5, .7) * .9 : .7, function () { g.blood(SITE[0] - 4, SITE[1] + 4, 15, .55, 4) });
  if (s === 7) { var f = Math.floor(E.p * 6) % 3 + 2; g.al(E(7, .25, .35), function () { g.sv(function () { g.shadow(14, 'rgba(0,0,0,.4)', 0, 5); g.rect(700, 430, 250, 190, 16, '#f7fafc', '#1D4E89', 3) }); for (i = 0; i < f; i++) { var a = [-16, -5, 6, 17][i]; g.at(822 + a * 2, 560, a, 1, function () { g.rect(-9, -96 + Math.abs(a), 18, 100, 9, '#dca584', '#a8704f', 1.6) }) } g.shape([[780, 552], [864, 552], [868, 606], [776, 606]], '#dca584', '#a8704f', 1.6) }) }
  g.use(E, 2, .02, .3, 'sponge', function (t) { return [mix(330, 720, t), mix(170, 160, Math.sin(t * 3)), -60] }, { col: '#c98a3a' });
  g.use(E, 3, .1, .5, 'caliper', function () { var p = pt(SA, VR + 2 * MM); return [p[0], p[1], 45, 4 * MM] });
  var dep = E(4, .3, .7) * 26 * (s === 6 ? 1 - E(6, .05, .2) : 1);
  g.use(E, 4, .02, .95, 'sponge', function (t) { var p = pt(SA + 26, VR + 4 * MM + 20); return [p[0] + 14 * E(4, .02, .25), p[1] - 12 * E(4, .02, .25), 200] }, { s: .9 });
  g.use(E, 4, .28, 1.2, 'cannula', function () { return [SITE[0], SITE[1], SA, 0] }, { fluid: 'rgba(120,90,220,.75)' });
  g.use(E, 5, -.1, 1.2, 'cannula', function () { return [SITE[0], SITE[1], SA, E(5, .25, .75)] }, { slide: .0001, fluid: 'rgba(120,90,220,.75)' });
  g.use(E, 6, -.1, .16, 'cannula', function (t) { return [SITE[0] - 30 * t, SITE[1] + 30 * t, SA, 1] });
  g.use(E, 6, .2, .8, 'sponge', function (t) { return [SITE[0] + 2, SITE[1] - 2 + 5 * Math.sin(t * 12), 120] });
}
function ivtSide(g, E) {
  var s = E.s; g.cam(0, -10, 1.02); g.rect(-500, -400, 1000, 900, 0, '#eef3f6'); var a = -47, P = gp(a, 200), inn = E(4, .3, .7) * (s === 6 ? 1 - E(6, .05, .2) : s > 6 ? 0 : 1), med = E(5, .25, .75), dif = E(6, .1, 1), T0 = [mix(P[0] - 10, -56, inn), mix(P[1] - 10, -26, inn)];
  g.globeSec({ lens: 1, fluid: function () { if (med > 0) { var r = 20 + 34 * med + 90 * dif; g.al(.85 - .35 * dif, function () { g.ell(-46, mix(-8, 34, dif), r, r * .8, g.rad(-46, mix(-8, 34, dif), 2, r, ['rgba(120,90,220,.8)', 'rgba(130,120,235,.45)', 'rgba(130,120,235,0)'])) }); if (s === 7) g.drops([[-40, 30], [-20, 90], [0, 168]], 6, E.T, .3, 5, 'rgba(110,80,215,.85)') } } });
  if (inn > 0) { var d = Math.atan2(P[1] - T0[1], P[0] - T0[0]); }
  if (s === 4 && E.p > .2 || s === 5 || s === 6 && E.p < .22) { var q = piv(P, T0[0], T0[1], E(5, .25, .75)); g.at(q[0], q[1], q[2], .8, function () { SP.tools.cannula(g, q[3], { fluid: 'rgba(120,90,220,.75)' }) }) }
  if (s === 3) { var M = E(3, .15, .45); g.al(M, function () { g.line(SP.ring(214, -29, a), '#1D4E89', 5) }) }
}
SP.op('intravitreal', {
  name: 'Injection into the eye', mainTitle: 'Right eye, seen from the front', sideTitle: 'The eye in section, cornea at the top', main: ivt, side: ivtSide,
  steps: [
    { t: 'Check', d: 8, say: 'Read aloud the name, the eye, the drug and its expiry date. Mark the side. Ask about infection today, a recent stroke or heart attack, and pregnancy.', pearl: 'Pink eye, a stye or a watering sac means wait and treat that first.', trap: 'The wrong eye. It happens in busy lists, and a mark above the brow prevents it.', tools: 'Checklist, skin marker', ml: [['Mark above the correct eye', 290, 104, 560, 90, .35]] },
    { t: 'Numb and clean', d: 9, say: 'Anaesthetic drops, then 5% povidone-iodine on the eye and lashes. Wait at least 30 seconds, longer if you can.', pearl: 'Povidone-iodine is the step that prevents endophthalmitis. Antibiotic drops before or after are not needed.', trap: 'Gel before iodine. It keeps the iodine off the surface.', tools: 'Anaesthetic drops, 5% povidone-iodine' },
    { t: 'Keep the lashes away', d: 8, say: 'Place the speculum. Everyone wears a mask, or stays silent, while the needle is open.', pearl: 'Do not press or scrub the lid margins. That squeezes germs out of the glands.', tools: 'Speculum, mask, sterile gloves', ml: [['Lids and lashes held back', 620, 90, 860, 90, .7]] },
    { t: 'Measure', d: 9, say: 'Choose the lower outer part of the eye. Measure back from the limbus: 4 mm if the eye has its own lens, 3.5 to 4 mm if it has an implant.', pearl: 'Avoid 3 and 9 o’clock, where the long ciliary vessels and nerves run.', tools: 'Caliper', ml: [['3.5 to 4 mm from the limbus', pt(SA, VR + 50)[0], pt(SA, VR + 50)[1], 260, 180, .3]], sl: [['Pars plana', gp(-47, 190)[0], gp(-47, 190)[1], 90, 60, .3], ['Lens', -40, -128, 480, 40], ['Retina starts further back', gp(-62, 184)[0], gp(-62, 184)[1], 130, 420, .5]] },
    { t: 'Put the needle in', d: 9, say: 'Slide the conjunctiva a little to one side. Aim the needle at the middle of the eye and pass it in smoothly.', pearl: 'The shifted conjunctiva slides back afterwards and covers the hole.', trap: 'Tilting the needle forwards. It can touch the lens and cause a cataract.', tools: '30 or 32 gauge short needle', ml: [['Aim at the centre of the eye', SITE[0], SITE[1], 250, 160, .4]], sl: [['Tip in the vitreous, behind the lens', -56, -26, 440, 60, .7]] },
    { t: 'Inject', d: 8, say: 'Push the plunger slowly. The usual volume is 0.05 ml.', pearl: 'Ask the patient to look up and away and keep still. Tell them they may see swirls or a few black bubbles.', tools: 'Drug by the product’s own instructions', ml: [['Slow and steady', SITE[0], SITE[1], 260, 160, .2]], sl: [['Medicine', -46, 0, 480, 430, .4]] },
    { t: 'Withdraw and press', d: 8, say: 'Take the needle out and roll a sterile cotton bud over the spot.', pearl: 'A small red patch is common and harmless. Say so before the patient sees it in the mirror.', tools: 'Sterile cotton bud', ml: [['Press for a few seconds', SITE[0], SITE[1], 260, 160, .3]] },
    { t: 'Check the eye sees', d: 9, say: 'Ask the patient to count fingers. If vision has gone, look at the central artery: a very high pressure needs fluid let out of the front chamber at once.', pearl: 'Give one clear rule: pain, falling vision or more redness in the next few days means come the same day.', trap: 'Letting the patient leave without that rule and a phone number.', ml: [['Counts fingers', 822, 500, 700, 380, .4]], sl: [['Medicine reaches the macula', 0, 172, 460, 430, .3]] }
  ]
});
/* ================= ORBIT FROM THE SIDE ================= */
var GX = 262, GY = 232, GR = 104;
function on(a, r) { return [GX - r * Math.cos(a * RD), GY - r * Math.sin(a * RD)] } /* 0 = cornea, + up */
function orb(g, o) {
  g.rect(-50, -50, 720, 560, 0, '#eef3f6');
  g.shape([[120, -40], [150, 40], [300, 34], [470, 120], [640, 196], [640, -40]], '#e8dcc3', '#b8a37c', 2); g.shape([[120, 500], [150, 424], [300, 430], [470, 344], [640, 270], [640, 500]], '#e8dcc3', '#b8a37c', 2);
  var F = [[140, 52], [300, 46], [470, 130], [620, 200], [620, 266], [470, 334], [300, 418], [140, 412], [150, 330], [160, 232], [150, 130]]; g.shape(F, g.lin(0, 40, 0, 420, ['#f7dfa6', '#f3d28c', '#f7dfa6']));
  if (o.la) g.clip(F, function () { o.la(g) });
  g.shape([[60, -40], [84, 60], [92, 130], [104, 186], [122, 192], [140, 150], [152, 60], [150, -40]], g.lin(70, 0, 150, 0, ['#cf9670', '#e2b08c', '#eec7ac'])); g.shape([[60, 500], [84, 404], [94, 330], [106, 286], [122, 280], [140, 318], [152, 404], [150, 500]], g.lin(70, 0, 150, 0, ['#cf9670', '#e2b08c', '#eec7ac']));
  var n = [[GX + GR - 6, GY + 4], [470, GY + 8], [620, GY + 2]]; g.line(n, '#a98a4c', 26); g.line(n, '#f0dcae', 20);
  [1, -1].forEach(function (k) { var p = [[620, GY - k * 22], [470, GY - k * 84], [360, GY - k * 112], on(k * 100, GR + 9), on(k * 66, GR + 5)]; g.line(p, '#7c1f1b', 19); g.line(p, o.mus || '#c24a40', 14); g.line(p.slice(-2), '#f3e8d8', 9) });
  if (o.mid) o.mid(g);
  g.at(GX, GY, -90 + (o.tilt || 0), GR / 200, function () { g.globeSec({ noNerve: 1 }) });
  if (o.fn) o.fn(g);
}
function cloud(g, x, y, rx, ry, a) { g.al(a, function () { g.ell(x, y, rx, ry, g.rad(x, y, 4, Math.max(rx, ry), ['rgba(90,160,240,.85)', 'rgba(110,180,245,.5)', 'rgba(110,180,245,0)'])) }) }
/* ================= NEEDLE BLOCKS ================= */
var BX = 520, BY = 270, BW = 620, IP = [BX - BW / 6, 432];
function nb(g, E) {
  var s = E.s, z = 1; g.cam(500, 340, z); face(g, BX, BY, BW); var pr = s === 5 ? E(5, .1, .25) * (1 - E(5, .6, .75)) : 0, dead = E(6, .1, .4), pto = E(3, .5, 1) * .22, gz = s === 6 ? 0 : 0;
  g.eyeFront({ x: BX, y: BY, w: BW, med: 1, mrd1: 104 * (1 - pto * 1.6 * (s >= 3 ? 1 : 0)), mrd2: 104, gx: s === 0 ? 34 * Math.sin(E.p * 9) : s === 6 ? 34 * Math.sin(E.p * 9) * (1 - dead) : 0 });
  g.al(.6, function () { g.line([[230, 440], [360, 486], [540, 498], [700, 470], [790, 400]], 'rgba(255,235,215,.8)', 9); g.line([[230, 446], [360, 493], [540, 505], [700, 477], [790, 407]], 'rgba(110,55,35,.45)', 6) });
  if (s < 3 && s > 0) g.al(E(1, .3, .5), function () { g.ell(IP[0], IP[1], 8, 8, '#7b46b8'); });
  if (s === 1) g.al(E(1, .1, .3), function () { g.line([[BX - BW / 2, 560], [BX + BW / 2, 560]], '#1D4E89', 4); [-3, -1, 1, 3].forEach(function (k) { g.line([[BX + k * BW / 6, 546], [BX + k * BW / 6, 574]], '#1D4E89', 4) }); g.line([[IP[0], 546], [IP[0], IP[1] + 14]], '#1D4E89', 3, [8, 8]) });
  if (s >= 3 && s < 5) g.al(E(3, .4, .9) * .5, function () { g.ell(IP[0] + 60, IP[1] - 20, 200, 60, 'rgba(255,225,205,.5)') });
  g.use(E, 0, .3, .7, 'sponge', function (t) { return [IP[0] + 60 * Math.cos(t * 12), IP[1] + 24 * Math.sin(t * 12), 80] }, { col: '#c98a3a' });
  var inn = E(2, .3, .85); g.use(E, 2, .1, 1.2, 'cannula', function () { return [IP[0], IP[1], mix(100, 112, inn), 0] }, { s: 1 }); g.use(E, 3, -.1, .9, 'cannula', function () { return [IP[0], IP[1], 112, E(3, .25, .8)] }); g.use(E, 4, .12, .85, 'cannula', function () { return [IP[0], IP[1], mix(102, 132, E(4, .3, .6)), E(4, .6, .85)] });
  if (pr > 0) g.at(BX, BY + 10, 0, 1, function () { g.al(pr, function () { g.sv(function () { g.shadow(16, 'rgba(60,20,10,.5)', 0, 6); g.ell(0, 0, 190, 150, g.rad(-40, -40, 10, 200, ['#7fb1dc', '#4a86c8', '#2d5f98']), '#234a78', 3) }); g.rect(-420, -26, 260, 52, 10, '#dfe8f0', '#9fb0bf', 2); g.rect(160, -26, 420, 52, 10, '#dfe8f0', '#9fb0bf', 2) }) });
}
function nbSide(g, E) {
  var s = E.s, inn = E(2, .3, .85), v = E(3, .25, .8), sp = E(5, .1, .9), rb = s === 4, u = E(4, .15, .5), w = E(4, .6, .85), pul = s >= 5;
  orb(g, { la: function () { if (!rb && v > 0) { cloud(g, mix(270, 360, sp), mix(384, 330, sp), 70 + 60 * v + 90 * sp, 26 + 14 * v + 110 * sp, .95 - .25 * sp) } if (rb && w > 0) cloud(g, 420, 276, 40 + 60 * w, 20 + 34 * w, .95) }, mus: s === 6 ? '#b98a80' : null });
  function nd(path, st) { g.sv(function () { var q = path[path.length - 1], p0 = path[0]; g.line(path, '#59636c', 6); g.line(path, '#eef2f5', 3.2); g.at(p0[0], p0[1], Math.atan2(p0[1] - path[1][1], p0[0] - path[1][0]) / RD, .8, function () { g.raw([[-4, -5], [20, -9], [20, 9], [-4, 5]], '#e8c677', '#8d6b28', 1); g.rect(18, -15, 200, 30, 5, 'rgba(225,238,248,.9)', '#8aa0b4', 1.2); g.rect(22, -12, 120 * (1 - .8 * st), 24, 3, 'rgba(90,160,240,.75)') }) }) }
  if (s === 2 && E.p > .1 || s === 3 && E.p < .95) { var t = s === 2 ? E(2, .1, .85) : 1 - E(3, .85, .95); nd([[mix(30, 62, t), 356], [mix(70, 176, t), mix(362, 378, t)], [mix(90, 252, t), mix(364, 386, t)]], v) }
  if (rb && E.p > .1 && E.p < .92) { var a = E(4, .1, .35), b = E(4, .38, .6); nd([[mix(20, 58, a), mix(350, mix(356, 376, b), a)], [mix(60, mix(180, 220, b), a), mix(360, mix(378, 350, b), a)], [mix(84, mix(250, 392, b), a), mix(362, mix(386, 284, b), a)]], w) }
  if (s === 1) g.al(E(1, .4, .6), function () { g.line([[64, 356], [252, 386]], '#1D4E89', 4, [10, 8]) });
}
SP.op('needleblock', {
  name: 'Peribulbar and retrobulbar block', mainTitle: 'Right eye, seen from the front', sideTitle: 'The orbit from the side', main: nb, side: nbSide,
  steps: [
    { t: 'Prepare', d: 9, say: 'Check the eye, the length of the eye on biometry and the blood thinners. Attach a monitor and a drip, with resuscitation drugs ready. Clean the lid.', pearl: 'A long eye, over about 26 mm, has a thin and bulging back wall. Choose a sub-Tenon’s or topical method instead.', trap: 'Blocking a patient without a monitor. Problems are rare and arrive fast.', tools: 'Monitor, drip, antiseptic', sl: [['Muscle cone', 440, 170, 520, 60], ['Optic nerve', 480, 240, 540, 420]] },
    { t: 'Find the entry point', d: 8, say: 'Feel the lower orbital rim. Go in just above it, where the outer third meets the inner two thirds.', pearl: 'The eye looks straight ahead. Looking up and in brings the optic nerve and its vessels into the path of the needle.', tools: 'A fingertip', ml: [['Junction of outer third and inner two thirds', IP[0], IP[1], 560, 600, .5], ['Orbital rim', 700, 474, 850, 400, .2]], sl: [['Path along the floor', 160, 372, 420, 420, .6]] },
    { t: 'Peribulbar: along the floor', d: 11, say: 'Pass a short needle of 25 mm or less, bevel towards the eye, straight back along the floor of the orbit. It stays outside the muscle cone.', pearl: 'Watch the eye as you go. If it turns with the needle, you are touching it. Stop.', trap: 'Angling up too early. The eye bulges lowest just behind the lid.', tools: '25 gauge needle, 25 mm or shorter', ml: [['Eye must not move', BX, BY, 830, 120, .5]], sl: [['Below the eye, outside the cone', 252, 386, 430, 425, .75]] },
    { t: 'Draw back, then inject', d: 10, say: 'Draw back to exclude blood. Inject 5 to 8 ml slowly. The lid fills and droops a little.', pearl: 'Injecting should be easy. High resistance or sharp pain means stop: the tip may be in the eye wall or a muscle.', tools: 'Lignocaine and bupivacaine, often with hyaluronidase', ml: [['Fullness of the lower lid', IP[0] + 60, IP[1] - 20, 270, 590, .5]], sl: [['Anaesthetic outside the cone', 280, 392, 430, 425, .4]] },
    { t: 'Compare: retrobulbar', d: 12, say: 'The retrobulbar needle also starts along the floor, but once past the widest part of the eye it turns up and in, into the cone. The needle is up to 31 mm and the volume 3 to 4 ml.', pearl: 'It works fast and well with little volume.', trap: 'It has the higher risk: bleeding behind the eye, a hole in the eye, damage to the nerve, and anaesthetic reaching the brainstem. Many units now prefer the other methods.', tools: '25 gauge needle, 31 mm at most', sl: [['Turns up past the equator', 300, 340, 130, 440, .4, .62], ['Inside the cone', 410, 280, 500, 430, .65]] },
    { t: 'Press and wait', d: 9, say: 'Close the lids and press gently, or use a pressure-reducing ball, with short releases. The anaesthetic spreads through the fat.', pearl: 'Peribulbar needs about 10 to 15 minutes. Use the time to watch the patient.', trap: 'Hard, unbroken pressure on an eye with poor blood flow.', tools: 'Pad and gentle pressure', sl: [['Spreads into the cone', 400, 290, 500, 430, .6]] },
    { t: 'Test it', d: 9, say: 'Ask the patient to look in four directions. The eye should barely move, and the lid should not lift.', pearl: 'Keep watching for 15 minutes. Drowsiness, a numb throat, a wide pupil on the other side or slow breathing means brainstem anaesthesia: call for help and support breathing.', trap: 'A tight, bulging eye with a hard lid is bleeding behind the eye. Check vision, and open the outer canthus if sight is at risk.', ml: [['Eye stays still', BX, BY, 830, 120, .5]] }
  ]
});
/* ================= SUB-TENON ================= */
var TX = 420, TY = 270, TR = 165, TM = 28, TA = 45; function tp(a, r) { return [TX + Math.cos(a * RD) * r, TY + Math.sin(a * RD) * r] } var TS = tp(TA, TR + 5 * TM);
function st(g, E) {
  var s = E.s; g.cam(500, 340, 1); var op = E(2, .3, .8), bal = E(5, .2, .8), i;
  g.field(500, 340, 235, { kx: 2.1, ky: 1.65, inside: function () { g.globe({ x: TX, y: TY, r: TR, R: 720, pr: 56 });
    if (bal > 0) g.al(bal * .6, function () { g.line(arc(TX, TY, TR + 80, TR + 80, -20, 150), 'rgba(190,225,245,.6)', 60) });
    if (op > 0) { g.at(TS[0], TS[1], TA, 1, function () { g.sv(function () { g.shadow(6, 'rgba(90,20,15,.6)', 0, 0); g.ell(0, 0, 13 * op + 3, 30 * op, '#fdf8ef', '#e09a8e', 4) }); g.ell(3, 0, 6 * op, 18 * op, '#e4ded6') }) } } });
  g.speculum(TX, TY + 30, TR * 1.3, 1);
  g.use(E, 1, .1, 1.2, 'forceps', function (t) { return [TS[0] - 10, TS[1] - 8, 6, mix(.8, .05, Math.min(1, t * 2))] });
  if (s === 1 && E.p > .3) g.sv(function () { g.shadow(6, 'rgba(90,20,15,.5)', 1, 3); g.shape([[TS[0] - 34, TS[1] - 6], [TS[0] - 12, TS[1] - 26], [TS[0] + 10, TS[1] - 10], [TS[0] - 4, TS[1] + 16]], 'rgba(255,240,234,.9)', 'rgba(220,150,140,.8)', 2) });
  g.use(E, 2, -.05, 1.2, 'forceps', function () { return [TS[0] - 6, TS[1] - 22, 4, .05] }, { slide: .001 });
  g.use(E, 2, .2, .85, 'scissors', function (t) { return [TS[0] + 2, TS[1] + 6, 70, Math.abs(Math.sin(t * 9))] });
  var ad = E(3, .15, .9); g.use(E, 3, .08, 1.2, 'cannula', function () { var p = tp(TA, TR + (5 + 1) * TM); return [TS[0] + 4, TS[1] + 4, 45, 0] }, { s: 1.15 }); g.use(E, 4, -.1, .95, 'cannula', function () { return [TS[0] + 4, TS[1] + 4, 45, E(4, .15, .8)] }, { s: 1.15 });
}
function stSide(g, E) {
  var s = E.s, ad = E(3, .15, .9), v = E(4, .15, .8), sp = E(5, .1, .9);
  orb(g, { mus: s > 5 ? '#b98a80' : null, mid: function () { /* Tenon space */ if (v > 0) { g.al(.85, function () { g.line(arc(GX, GY, GR + 9, GR + 9, mix(100, 40, v), mix(110, 135, v)), 'rgba(90,160,240,.85)', 8 + 14 * v) }); cloud(g, 400, 262, 30 + 60 * v + 40 * sp, 20 + 40 * v + 30 * sp, .8 * v) } },
    fn: function () { g.line(arc(GX, GY, GR + 17, GR + 17, 18, 145), 'rgba(250,250,240,.95)', 4); g.line(arc(GX, GY, GR + 17, GR + 17, 18, 145), 'rgba(150,140,110,.7)', 1);
      if (s === 3 || s === 4 && E.p < .95) { var a1 = mix(136, 52, ad), path = arc(GX, GY, GR + 8, GR + 8, 138, a1, 20), P0 = path[0]; g.line([[P0[0] - 70, P0[1] + 10], P0].concat(path), '#59636c', 8); g.line([[P0[0] - 70, P0[1] + 10], P0].concat(path), '#eef2f5', 4.6); g.at(P0[0] - 70, P0[1] + 10, 172, .7, function () { g.raw([[-4, -5], [20, -9], [20, 9], [-4, 5]], '#a7c8ea', '#3b6796', 1); g.rect(18, -15, 200, 30, 5, 'rgba(225,238,248,.9)', '#8aa0b4', 1.2); g.rect(22, -12, 120 * (1 - .8 * v), 24, 3, 'rgba(90,160,240,.75)') }) }
      if (s === 2) { var p = [GX + Math.cos(138 * RD) * (GR + 12), GY + Math.sin(138 * RD) * (GR + 12)]; g.ell(p[0], p[1], 9 * E(2, .3, .8), 9 * E(2, .3, .8), '#eef3f6', '#c86a60', 2) } } });
}
SP.op('subtenon', {
  name: 'Sub-Tenon’s block', mainTitle: 'Right eye, seen from the front', sideTitle: 'The orbit from the side', main: st, side: stSide,
  steps: [
    { t: 'Prepare', d: 7, say: 'Anaesthetic drops, povidone-iodine and a speculum. Ask the patient to look up and out.', pearl: 'No sharp needle goes behind the eye, so this suits long eyes and most people on blood thinners.', tools: 'Anaesthetic drops, povidone-iodine, speculum', ml: [['Lower inner quarter', TS[0], TS[1], 830, 560, .2]], sl: [['Tenon’s layer round the eye', GX - 40, GY + 114, 180, 440, .2]] },
    { t: 'Pick up the two layers', d: 8, say: 'In the lower inner quarter, about 5 mm from the limbus, take a firm fold of conjunctiva and Tenon’s layer together.', pearl: 'This quarter lies clear of the muscles and is easy to reach.', tools: 'Blunt toothed forceps', ml: [['5 mm from the limbus', tp(TA, TR + 70)[0], tp(TA, TR + 70)[1], 240, 560, .3]] },
    { t: 'Snip down to white', d: 9, say: 'Make one small cut through both layers. You should see bare white sclera.', pearl: 'If you do not see clean white, you are still in the layers and the fluid will only swell the surface.', trap: 'A big cut. The anaesthetic runs straight back out.', tools: 'Blunt spring scissors', ml: [['Bare sclera', TS[0], TS[1], 830, 200, .8]] },
    { t: 'Slide the cannula round', d: 10, say: 'Pass a blunt curved cannula through the hole and follow the curve of the eye, past the equator.', pearl: 'Hug the sclera. If it catches, draw back a little, lift the tip and go again.', trap: 'Force. A thin or scarred sclera can still be damaged by a blunt tip.', tools: 'Blunt curved sub-Tenon’s cannula, 19 gauge, 25 mm', sl: [['Between Tenon’s and sclera', GX + 40, GY + 106, 430, 430, .75]] },
    { t: 'Inject', d: 9, say: 'Give 3 to 5 ml slowly. The fluid runs round the eye and back into the cone.', pearl: 'Ease the cannula forward as you inject: the fluid opens the space ahead of it.', tools: 'Lignocaine, with or without bupivacaine and hyaluronidase', sl: [['Reaches the nerves in the cone', 400, 262, 500, 430, .55]] },
    { t: 'Press for a few minutes', d: 7, say: 'Take the cannula out and press gently. A little swelling of the conjunctiva is common and settles.', pearl: 'Works within about 5 minutes. It can be topped up during surgery through the same hole.', ml: [['Mild swelling, harmless', TX + 40, TY + 238, 760, 590, .6]] },
    { t: 'Test', d: 7, say: 'Check that the eye is comfortable and moves little. Some movement and lid lift can remain.', pearl: 'A red patch around the hole is usual. Warn the patient.', trap: 'Assuming that a blunt cannula is free of risk. Keep the same monitoring as for a needle block.' }
  ]
});
/* ================= YAG CAPSULOTOMY ================= */
var KX = 500, KY = 340, KR = 238, OP = [[0, -84], [0, -42], [0, 0], [0, 42], [0, 84], [84, 0], [44, 0], [-44, 0], [-84, 0]];
function capHaze(g, x, y, r, a) { g.al(a, function () { g.ell(x, y, r, r, 'rgba(236,232,222,.34)'); var q = SP.rng(12), i; for (i = 0; i < 90; i++) { var an = q() * 6.283, d = Math.sqrt(q()) * r, R = 7 + q() * 17; g.ell(x + Math.cos(an) * d, y + Math.sin(an) * d, R, R * .9, 'rgba(250,248,240,.17)', 'rgba(255,255,255,.4)', 1.4) } for (i = 0; i < 9; i++) { var b = q() * 6.283, z = q() * r * .7; g.line([[x + Math.cos(b) * z - 60, y + Math.sin(b) * z - 20], [x + Math.cos(b) * z, y + Math.sin(b) * z], [x + Math.cos(b) * z + 70, y + Math.sin(b) * z + 26]], 'rgba(255,255,255,.35)', 3) } }) }
function yagShots(E) { return E(3, .1, .9) * 5 + E(4, .1, .9) * 4 }
function yag(g, E) {
  var s = E.s, n = yagShots(E), i, dil = E(1, .1, .5); g.cam(500, 340, 1); g.rect(0, 0, 1000, 680, 0, '#0c0d11'); var pr = mix(96, 190, dil);
  g.sv(function (c) { c.beginPath(); c.ellipse(500, 340, 470, 330, 0, 0, 7); c.clip(); g.globe({ x: KX, y: KY, r: 300, R: 700, pr: pr, gloss: 0 });
    g.clipEll(KX, KY, pr, pr, function () { g.ell(KX, KY, pr + 4, pr + 4, g.rad(KX, KY, 10, 190, ['#f4934a', '#dd6026', '#93300f'])); g.sv(function () { capHaze(g, KX, KY, 230, 1) });
      /* clear opening */
      var v = Math.min(1, n / 5), h = Math.max(0, (n - 5) / 4), H = [[0, -92 * v], [18 * v + 62 * h, -40 * v - 26 * h], [22 * v + 84 * h, 0], [18 * v + 62 * h, 40 * v + 26 * h], [0, 92 * v], [-18 * v - 62 * h, 40 * v + 26 * h], [-22 * v - 84 * h, 0], [-18 * v - 62 * h, -40 * v - 26 * h]].map(function (p) { return [KX + p[0], KY + p[1]] }); if (v > .05) { g.sv(function () { g.shape(H, g.rad(KX, KY, 6, 110, ['#ffb062', '#f27b34', '#cf551f']), 'rgba(255,255,255,.75)', 3) }); if (h > .2) [[KX + 60, KY - 70, 30], [KX - 64, KY + 66, 200], [KX + 58, KY + 72, 120], [KX - 60, KY - 70, 300]].forEach(function (q) { g.al(h, function () { g.at(q[0], q[1], q[2], 1, function () { g.shape([[-20, 0], [0, -14], [22, -4], [10, 14], [-10, 12]], 'rgba(255,250,240,.35)', 'rgba(255,255,255,.7)', 1.6) }) }) }) }
      g.ell(KX, KY, 172, 172, null, 'rgba(200,235,255,.5)', 4); g.line(arc(KX, KY, 150, 150, 205, 250), 'rgba(255,255,255,.35)', 8) });
    g.gloss(KX, KY, 300) });
  g.ell(500, 340, 470, 330, null, '#23262e', 10);
  if (s >= 1 && s < 5 && E.p > .5 || s === 2) { g.ell(KX, KY, 288, 288, null, 'rgba(190,215,235,.45)', 9) }
  /* aiming beams: meet when in focus */
  if (s >= 2 && s < 5) { var f = s === 2 ? 1 - E(2, .15, .7) : 0, k = Math.min(8, Math.floor(n)), a = s === 2 ? OP[0] : OP[k], d = 34 * f; [-1, 1].forEach(function (q) { g.ell(KX + a[0] + q * d, KY + a[1], 8 + 6 * f, 8 + 6 * f, 'rgba(255,40,40,' + (.95 - .4 * f) + ')') }); if (s > 2) { var u = n % 1; if (u < .45 && n > .02 && n < 8.98) g.ell(KX + a[0], KY + a[1], 54 * (1 - u), 54 * (1 - u), g.rad(KX + a[0], KY + a[1], 0, 54, ['rgba(255,255,255,.98)', 'rgba(180,220,255,.6)', 'rgba(180,220,255,0)'])) } }
}
function yagSide(g, E) {
  var s = E.s, n = yagShots(E), op = n / 9, p = mix(66, 118, E(1, .1, .5)); g.cam(0, 95, 1.12); g.rect(-500, -400, 1000, 1000, 0, '#eef3f6');
  function cap(x) { return 116 + 22 * (1 - x * x / 24000) } var h = 78 * op, i;
  g.antSec({ pupil: p, lens: function () { g.shape([[-104, 96], [-50, 82], [0, 78], [50, 82], [104, 96], [50, 110], [0, 114], [-50, 110]], 'rgba(170,220,248,.85)', '#3f7fa6', 1.8); [-1, 1].forEach(function (k) { g.line([[k * 102, 96], [k * 130, 92], [k * 150, 86]], '#3f7fa6', 5); g.line([[k * 156, 84], [k * 130, 66], [k * 96, 62]], '#8b7b3d', 3); var L = [], x; for (x = h; x <= 150; x += 10) L.push([k * x, cap(x)]); L.push([k * 156, 84]); g.line(L, 'rgba(240,236,220,.95)', 9); g.line(L, '#a08f58', 2.4) }) } });
  if (s >= 2 && s < 5) { var a = s === 2 ? 0 : [0, 0, 0, 0, 0, 74, 40, -40, -74][Math.min(8, Math.floor(n))], fy = s === 2 ? mix(20, cap(a) + 6, E(2, .15, .7)) : cap(a) + 6; g.al(.5, function () { g.raw([[a - 74, -210], [a + 74, -210], [a, fy]], 'rgba(255,70,70,.35)', 'rgba(230,40,40,.7)', 2) }); if (s > 2 && n % 1 < .45 && n > .02) { g.ell(a, fy, 26, 26, g.rad(a, fy, 0, 26, ['#fff', 'rgba(140,200,255,.7)', 'rgba(140,200,255,0)'])) } }
  if (s >= 5) for (i = -2; i <= 2; i++) { var x = i * 26; g.line([[x, -200], [x, -60], [x * .8, 96], [x * .1, 330]], 'rgba(240,162,28,.9)', 3) }
}
SP.op('yagcaps', {
  name: 'YAG capsulotomy', mainTitle: 'View at the laser slit lamp', sideTitle: 'The front of the eye in section', main: yag, side: yagSide,
  steps: [
    { t: 'Is the capsule the cause?', d: 9, say: 'Months or years after cataract surgery, vision or glare worsens. Look for a hazy sheet behind the lens implant, and check the macula first.', pearl: 'If the haze is mild and the sight poor, look for another reason before you treat.', trap: 'Treating early for a complaint about the lens implant. Once the capsule is open, changing the lens is much harder.', tools: 'Slit lamp, OCT if in doubt', ml: [['Cloudy capsule', 470, 300, 230, 130]], sl: [['Lens implant', -60, 96, 130, 60], ['Hazy capsule behind it', 40, 136, 460, 420]] },
    { t: 'Dilate and settle', d: 8, say: 'Dilate the pupil. Give a drop to prevent a pressure rise. Numb the eye and place the capsulotomy lens.', pearl: 'Mark where the pupil centre is before you dilate; it often shifts.', tools: 'Dilating drop, apraclonidine or brimonidine, contact lens', ml: [['Contact lens', 700, 550, 860, 610, .6]] },
    { t: 'Focus just behind', d: 9, say: 'Bring the two aiming spots together on the capsule, then move the focus slightly backwards, into the space behind it.', pearl: 'The shock wave travels forwards. A focus just behind the capsule opens it and spares the implant.', trap: 'Focusing in front. The implant is pitted.', tools: 'Nd:YAG laser, 1064 nm', ml: [['Aiming spots meet', 500, 256, 790, 110, .6]], sl: [['Focus a little behind the capsule', 0, 144, 440, 420, .65]] },
    { t: 'First shots', d: 11, say: 'Start low, about 1 mJ, and go up in small steps until a shot opens the capsule. Work from 12 o’clock down to 6.', pearl: 'Aim at lines of tension. One good shot there opens more than five on a slack area.', tools: 'Single pulses, lowest energy that works', ml: [['Shots down the middle', 500, 382, 800, 560, .5]] },
    { t: 'Finish the cross', d: 11, say: 'Now shoot from 3 to 9 o’clock. The corners fold back and leave a clear opening of about 3.5 to 4 mm.', pearl: 'Fewer pulses, less debris, less pressure. Cut across the middle last if you worry about a mark on the implant.', trap: 'Big loose flaps left floating in the visual axis.', ml: [['Corners fold back', 440, 406, 220, 580, .7], ['Clear centre', 500, 340, 800, 130, .85]], sl: [['Gap in the capsule', 30, 136, 460, 420, .8]] },
    { t: 'Check and warn', d: 9, say: 'Measure the pressure after about an hour. Give anti-inflammatory drops for a few days if your unit does.', pearl: 'Explain floaters for a day or two. Then give the rule: flashes, a shower of new floaters or a curtain means come the same day.', trap: 'Forgetting that short-sighted eyes have a higher risk of retinal detachment.', ml: [['Clear path for light', 500, 340, 800, 130, .2]], sl: [['Light reaches the retina', 0, 200, 460, 420, .3]] }
  ],
  compare: { title: 'The view through the pupil', before: 'Cloudy capsule: blur and glare.', after: 'A clear central opening.', drawBefore: function (g, T) { g.sv(function (c) { c.scale(.5, .588); frame(g, 1000, 680, function () { yag(g, Ec(function (k) { return k < 2 ? 1 : 0 }, 1.5, T)) }) }) }, drawAfter: function (g, T) { g.sv(function (c) { c.scale(.5, .588); frame(g, 1000, 680, function () { yag(g, Ec(1, 6, T)) }) }) } }
});
/* ================= LASER IRIDOTOMY ================= */
var HS = [584, 176], ER = 250;
function lpi(g, E) {
  var s = E.s, br = E(3, .1, .9), hole = E(4, .35, .75), z = 1 + .55 * (E(3, 0, .15) - E(6, .05, .25)); g.cam(mix(500, 560, (z - 1) / .55), mix(340, 236, (z - 1) / .55), z); var i;
  g.skin(-300, -300, 1700, 1300); g.sv(function (c) { c.beginPath(); c.ellipse(500, 350, 440, 300, 0, 0, 7); c.clip(); g.globe({ x: 500, y: 360, r: ER, R: 700, pr: mix(74, 38, E(1, .1, .7)), gloss: 0, icol: ['#4a2810', '#6f421d', '#56300f', '#2a170a'] });
    /* crypt */
    g.ell(HS[0], HS[1], 26, 18, 'rgba(25,10,4,.35)', null, 0, 20);
    if (br > 0) for (i = 0; i < 8 * br; i++) g.ell(HS[0] + Math.cos(i * .8) * 10, HS[1] + Math.sin(i * .8) * 8, 9, 8, 'rgba(60,34,20,.8)', 'rgba(220,180,140,.45)', 1.4);
    if (hole > 0) { g.ell(HS[0], HS[1], 13 * hole, 9 * hole, '#0a0708', 'rgba(235,200,160,.7)', 2); }
    if (s === 4 && hole > 0) { g.al(hole * (1 - E(4, .85, 1) * .6), function () { for (i = 0; i < 26; i++) { var u = (E.p * 2.2 + i / 26) % 1; g.ell(HS[0] + (i % 5 - 2) * 14 * u + 20 * u, HS[1] + 150 * u, 9 * (1 - u) + 3, 7 * (1 - u) + 3, 'rgba(120,70,34,' + .85 * (1 - u) + ')') } }) }
    g.gloss(500, 360, ER) });
  g.ell(500, 350, 442, 302, null, '#a5664c', 10); g.shape([[20, 330], [120, 120], [320, 20], [500, -10], [690, 24], [880, 124], [980, 330], [1040, -200], [-40, -200]], 'rgba(0,0,0,0)');
  if (s >= 2 && s < 5) g.ell(500, 360, 268, 268, null, 'rgba(190,215,235,.5)', 9);
  if (s === 2) { var a = E(2, .2, .6); g.al(a, function () { g.ell(HS[0], HS[1], 26, 26, null, '#ffd54a', 5); [[500, 118]].forEach(function (p) { g.ell(p[0], p[1], 20, 20, null, '#e0352b', 5); g.seg([[p[0] - 14, p[1] - 14], [p[0] + 14, p[1] + 14]], '#e0352b', 5) }) }) }
  if (s === 3 || s === 4) { var fl = s === 3 ? E.p * 9 % 1 < .4 && br > .02 && br < .98 : E.p > .15 && E.p < .7 && E.p * 9 % 1 < .4, c = s === 3 ? '120,255,140' : '190,225,255'; g.ell(HS[0], HS[1], 5, 5, 'rgba(255,50,50,.95)'); if (fl) g.ell(HS[0], HS[1], 42, 42, g.rad(HS[0], HS[1], 0, 42, ['rgba(255,255,255,.98)', 'rgba(' + c + ',.6)', 'rgba(' + c + ',0)'])) }
}
function bow(b, hole, k, mio) { var p = mix(80, 52, mio); /* returns the iris outline for one side; b 0..1 bowed forwards */
  var U = [[192, 30], [172, mix(20, -4, b)], [140, mix(12, -24, b)], [104, mix(7, -20, b)], [p + 10, 6], [p, 11]], D = [[p + 8, 17], [104, mix(19, -6, b)], [140, mix(25, -10, b)], [172, mix(33, 12, b)], [190, 44]]; return { U: U, D: D } }
function lpiSec(g, o) { /* b: bow 0..1, hole 0..1, mio, flow */
  var B = bow(o.b, o.hole, 1, o.mio || 0);
  g.antSec({ pupil: 60, irisPts: function (k) { return B.U.concat(B.D).map(function (p) { return [p[0] * k, p[1]] }) }, lens: function () { g.lensSec({ y: 86, ry: 74 }) }, over: function () { if (o.hole > 0) { var a = along(B.U, .32), d = along(B.D, .68); g.line([[a[0] + 1, a[1] - 3], [d[0] - 2, d[1] + 4]], '#cfe7f4', 13 * o.hole) } } });
  if (o.T != null) { var H = along(B.U, .32); if (o.block) { g.drops([[178, 58], [150, 30], [110, 14], [84, 14]], 6, o.T, .1, 5, 'rgba(60,150,225,.95)'); g.drops([[-178, 58], [-150, 30], [-110, 14], [-84, 14]], 6, o.T, .1, 5, 'rgba(60,150,225,.95)') } else if (o.hole >= 1) { g.drops([[178, 58], [160, 44], [H[0] + 2, H[1] + 10], [H[0] - 4, H[1] - 26], [170, -8], [190, 14]], 8, o.T, .16, 5, 'rgba(60,150,225,.95)'); g.drops([[-178, 58], [-120, 34], [-50, 14], [0, -10], [60, -40], [150, -20], [190, 14]], 9, o.T, .1, 4.4, 'rgba(60,150,225,.8)') } }
}
function lpiSide(g, E) {
  var s = E.s; g.cam(20, 40, 1.2); g.rect(-500, -400, 1000, 1000, 0, '#eef3f6'); var h = E(4, .35, .75), b = 1 - E(5, .1, .7);
  lpiSec(g, { b: b, hole: h, mio: E(1, .1, .7), T: E.T, block: h < 1 });
  if (s === 3 || s === 4) { var y = along(bow(b, 0, 1, 1).U, .32); g.al(.5, function () { g.raw([[y[0] - 30, -200], [y[0] + 60, -200], [y[0], y[1]]], s === 3 ? 'rgba(80,220,110,.4)' : 'rgba(255,70,70,.35)', s === 3 ? 'rgba(40,170,70,.8)' : 'rgba(230,40,40,.7)', 2) }) }
}
SP.op('lpi', {
  name: 'Laser iridotomy', mainTitle: 'View at the laser slit lamp', sideTitle: 'The angle in section', main: lpi, side: lpiSide,
  steps: [
    { t: 'Who needs it', d: 9, say: 'The iris rests on the lens and fluid struggles to reach the front. It collects behind the iris, pushes it forwards and narrows the angle.', pearl: 'Prove it with gonioscopy in a dark room, with a short beam that does not cross the pupil.', trap: 'Not everyone with a narrow angle needs laser. Treat angle closure with raised pressure or adhesions, an attack in either eye, and suspects at high risk.', tools: 'Gonioscopy lens', sl: [['Iris bows forwards', 140, -22, 440, 50], ['Fluid trapped behind', 150, 36, 480, 420], ['Narrow angle', 184, 6, 540, 140]] },
    { t: 'Make the iris thin', d: 8, say: 'Pilocarpine 2% makes the pupil small and stretches the iris. Add a drop against a pressure rise, and an anaesthetic drop.', pearl: 'A stretched iris is thinner and opens with less energy.', tools: 'Pilocarpine, apraclonidine or brimonidine', ml: [['Small pupil, stretched iris', 470, 330, 230, 120, .5]] },
    { t: 'Choose the spot', d: 9, say: 'Place the contact lens. Pick a crypt, where the iris is thin, in its outer third. Stay under the upper lid, or choose the temporal side.', pearl: 'A crypt can save you half the energy.', trap: 'Straight up at 12 o’clock: gas bubbles gather there and hide the view. A hole at the lid edge can let in a line of stray light.', tools: 'Iridotomy contact lens', ml: [['Crypt in the outer third', HS[0], HS[1], 820, 90, .4], ['Not at 12 o’clock', 500, 118, 250, 90, .55]] },
    { t: 'Brown iris: thin it first', d: 9, say: 'A thick brown iris is best thinned with short argon or green burns. They also seal the small vessels.', pearl: 'This two-step method uses less YAG energy and bleeds less. Light irides can go straight to YAG.', tools: 'Argon or green laser, short pulses', ml: [['Thinned crater', HS[0], HS[1], 800, 520, .5]] },
    { t: 'Break through with YAG', d: 11, say: 'Focus within the iris and fire single YAG pulses. Success is sudden: a plume of pigment pours through and the chamber deepens.', pearl: 'If it bleeds, press on the contact lens for a minute. The bleeding stops.', trap: 'Firing on once it is open. The next pulse hits the lens.', tools: 'Nd:YAG laser, a few mJ, single pulses', ml: [['Pigment plume', HS[0] + 20, HS[1] + 60, 830, 480, .55]], sl: [['Hole through the iris', 142, -14, 470, 50, .8]] },
    { t: 'The iris falls back', d: 9, say: 'Fluid takes the new short cut, the pressure on both sides of the iris evens out, and the angle opens.', pearl: 'Aim for a hole of at least 0.2 mm. Confirm it by seeing the lens through it, not only by a red glow.', ml: [['Full-thickness hole', HS[0], HS[1], 800, 480, .2]], sl: [['Fluid through the hole', 140, 10, 470, 420, .3], ['Angle opens', 186, 16, 540, 90, .7]] },
    { t: 'Check afterwards', d: 8, say: 'Measure the pressure at about one hour. Give a short course of steroid drops. See the patient again and repeat the gonioscopy.', pearl: 'If the angle is still closed with an open hole, think of plateau iris or a bulky lens.', trap: 'Forgetting the other eye.', ml: [['Iridotomy under the upper lid', HS[0], HS[1], 820, 110, .4]] }
  ],
  compare: { title: 'The angle before and after', before: 'Fluid is trapped behind the iris and the angle is narrow.', after: 'Fluid passes through the hole; the iris lies flat and the angle is open.', drawBefore: function (g, T) { g.cam(20, 40, 1); g.rect(-500, -400, 1000, 1000, 0, '#eef3f6'); lpiSec(g, { b: 1, hole: 0, block: 1, T: T }) }, drawAfter: function (g, T) { g.cam(20, 40, 1); g.rect(-500, -400, 1000, 1000, 0, '#eef3f6'); lpiSec(g, { b: 0, hole: 1, T: T }) } }
});
SP.irisSec = lpiSec; SP.capHaze = capHaze;
})();
