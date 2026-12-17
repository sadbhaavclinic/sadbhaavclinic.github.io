// Builds instrument SVGs for the MBBS instruments page from the site's own DXI drawings, plus 5 new ones.
const fs = require('fs'), path = require('path');
const site = process.argv[2], out = process.argv[3];
const DXI = require(path.join(site, 'js/dx-inst.js'));
const src = fs.readFileSync(path.join(site, 'js/dx-inst-cases.js'), 'utf8');
const cases = JSON.parse(src.slice(src.indexOf('['), src.lastIndexOf(']') + 1));
const byTitle = t => cases.find(c => c.title === t).fields[0];
const MAP = {
  'bard-parker-handle-with-blade': 'Bard-Parker handle with No. 15 blade',
  'barraquer-needle-holder': 'Barraquer needle holder',
  'bowman-lacrimal-probes': 'Bowman lacrimal probe',
  'chalazion-clamp': 'Chalazion clamp',
  'chalazion-scoop': 'Chalazion curette',
  'crescent-knife': 'Crescent knife',
  'cystitome': 'Cystitome',
  'desmarres-lid-retractor': 'Desmarres lid retractor',
  'enucleation-scissors': 'Enucleation scissors',
  'evisceration-spoon': 'Evisceration spoon',
  'foreign-body-spud': 'Corneal foreign body spud',
  'iris-repositor': 'Iris repositor',
  'keratome': 'Keratome (2.2–2.8 mm)',
  'lacrimal-cannula': 'Lacrimal cannula',
  'lens-loop-vectis': 'Lens loop (vectis)',
  'maddox-rod': 'Maddox rod',
  'mcpherson-forceps': 'McPherson angled forceps',
  'nettleship-punctum-dilator': 'Nettleship punctum dilator',
  'placido-disc': 'Placido disc',
  'posterior-chamber-iol': 'Single-piece acrylic IOL',
  'schiotz-tonometer': 'Schiotz tonometer',
  'simcoe-cannula': 'Simcoe irrigation-aspiration cannula',
  'sinskey-hook': 'Sinskey hook',
  'vannas-scissors': 'Vannas capsulotomy scissors',
  'wire-speculum': 'Barraquer wire speculum',
};
const ST = '#5b6b7c', F = 'url(#stl)';
const sample = DXI.render(byTitle('Sinskey hook'));
const defs = sample.match(/<defs>[\s\S]*?<\/defs>/)[0];
const wrap = (b, label) => '<svg viewBox="0 0 900 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" style="background:#fbfcfe">' + defs + b +
  '<text x="14" y="290" font-size="12" fill="#8a96a3" font-family="Arial">RPC Rounds · schematic drawing, not to scale</text></svg>';
const P = (d, f, w) => '<path d="' + d + '" fill="' + (f || F) + '" stroke="' + ST + '" stroke-width="' + (w || 1.6) + '" stroke-linejoin="round" stroke-linecap="round"/>';
const L = (d, w, c) => '<path d="' + d + '" fill="none" stroke="' + (c || ST) + '" stroke-width="' + (w || 1.6) + '" stroke-linecap="round" stroke-linejoin="round"/>';
const T = (x, y, t, s) => '<text x="' + x + '" y="' + y + '" font-size="' + (s || 13) + '" fill="#44515e" font-family="Arial">' + t + '</text>';
const serr = (x0, x1, y, h) => { let s = ''; for (let x = x0; x < x1; x += 8) s += L('M' + x + ' ' + (y - h) + ' l4 ' + 2 * h, 0.8, '#7f8c99'); return s; };

const CUSTOM = {
  'epilation-forceps': () => {
    let b = P('M60 140 L100 132 L640 118 Q700 116 740 122 L835 128 Q850 132 835 138 L740 140 L640 136 L100 146Z');
    b += P('M60 160 L100 154 L640 164 L740 160 L835 162 Q850 168 835 174 L740 178 Q700 182 640 182 L100 168Z');
    b += serr(260, 520, 133, 4) + serr(260, 520, 168, 4);
    b += L('M60 140 Q46 150 60 160', 2);
    b += T(640, 230, 'Broad, flat, blunt tips that meet evenly');
    b += L('M780 210 L830 176', 1, '#8a96a3');
    return wrap(b, 'Line drawing of epilation forceps with broad flat blunt tips');
  },
  'superior-rectus-forceps': () => {
    let b = P('M60 140 L100 132 L600 124 Q700 122 760 142 Q800 160 810 196 L800 198 Q790 166 752 150 Q700 136 600 138 L100 146Z');
    b += P('M60 160 L100 154 L600 154 Q690 156 740 172 Q776 186 790 210 L780 214 Q764 192 730 182 Q680 168 600 168 L100 168Z');
    b += serr(250, 500, 133, 4) + serr(250, 500, 161, 4);
    b += L('M60 140 Q46 150 60 160', 2);
    b += L('M800 198 l6 8 l4 -6', 1.6) + L('M780 214 l-2 9', 1.6);
    b += T(380, 250, 'Curved shaft, toothed tip to grip the muscle and conjunctiva');
    return wrap(b, 'Line drawing of superior rectus forceps with a curved toothed tip');
  },
  'direct-ophthalmoscope': () => {
    let b = '';
    // handle (vertical)
    b += P('M400 120 L500 120 L500 280 L400 280Z');
    for (let y = 140; y < 270; y += 9) b += L('M404 ' + y + ' L496 ' + y, 0.8, '#7f8c99');
    b += P('M392 104 L508 104 L508 122 L392 122Z');
    b += '<rect x="500" y="106" width="22" height="14" rx="3" fill="#33414f"/>' + T(530, 118, 'On/off and brightness ring', 12);
    // head
    b += P('M410 14 L490 14 L496 104 L404 104Z', 'url(#plas)');
    b += '<circle cx="450" cy="36" r="9" fill="#1e2832"/>' + T(510, 40, 'Viewing hole', 12) + L('M462 36 L505 36', 1, '#8a96a3');
    b += '<circle cx="450" cy="76" r="22" fill="#e3e9ef" stroke="' + ST + '" stroke-width="1.4"/>';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; b += L('M' + (450 + 16 * Math.cos(a)).toFixed(1) + ' ' + (76 + 16 * Math.sin(a)).toFixed(1) + ' l' + (4 * Math.cos(a)).toFixed(1) + ' ' + (4 * Math.sin(a)).toFixed(1), 1); }
    b += T(510, 82, 'Lens wheel (dioptre window): + and − lenses', 12) + L('M474 76 L505 78', 1, '#8a96a3');
    return wrap(b, 'Line drawing of a direct ophthalmoscope with its head, lens wheel and battery handle');
  },
  'retinoscope': () => {
    let b = '';
    b += P('M400 130 L500 130 L500 280 L400 280Z');
    for (let y = 150; y < 270; y += 9) b += L('M404 ' + y + ' L496 ' + y, 0.8, '#7f8c99');
    b += P('M392 112 L508 112 L508 132 L392 132Z');
    // sleeve
    b += P('M414 74 L486 74 L486 112 L414 112Z', 'url(#plas)');
    for (let x = 420; x < 484; x += 7) b += L('M' + x + ' 78 l0 30', 0.8, '#7f8c99');
    b += T(520, 98, 'Sleeve: slide to change vergence, rotate to turn the streak', 12) + L('M488 94 L515 94', 1, '#8a96a3');
    // head with mirror window and peephole
    b += P('M418 14 L482 14 L486 74 L414 74Z', 'url(#plas)');
    b += '<rect x="434" y="40" width="32" height="20" rx="3" fill="#c9d6e3" stroke="' + ST + '"/>';
    b += '<circle cx="450" cy="26" r="6" fill="#1e2832"/>' + T(520, 30, 'Peephole', 12) + L('M458 26 L515 26', 1, '#8a96a3');
    b += L('M440 50 L460 50', 3, '#f2c14e') + T(520, 56, 'Streak of light from the window', 12) + L('M468 50 L515 52', 1, '#8a96a3');
    return wrap(b, 'Line drawing of a streak retinoscope with peephole, sleeve and battery handle');
  },
  'trial-set-and-trial-frame': () => {
    let b = '';
    // case of trial lenses
    b += '<rect x="40" y="40" width="440" height="220" rx="10" fill="#efe7dc" stroke="' + ST + '" stroke-width="1.6"/>';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) {
      const x = 76 + c * 46, y = 76 + r * 50;
      b += '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#e8f1f8" stroke="' + ST + '" stroke-width="2.2"/>';
      b += L('M' + (x + 17) + ' ' + y + ' l8 0', 3);
    }
    b += T(60, 278, 'Trial case: spheres, cylinders, prisms and accessories', 12);
    // trial frame
    b += L('M520 150 Q520 90 600 90 Q680 90 680 150 Q680 210 600 210 Q520 210 520 150Z', 3);
    b += L('M720 150 Q720 90 800 90 Q880 90 880 150 Q880 210 800 210 Q720 210 720 150Z', 3);
    b += L('M680 140 Q700 120 720 140', 3);
    for (let i = 0; i <= 18; i++) { const a = Math.PI + i * Math.PI / 18; b += L('M' + (600 + 66 * Math.cos(a)).toFixed(1) + ' ' + (150 + 66 * Math.sin(a)).toFixed(1) + ' l' + (6 * Math.cos(a)).toFixed(1) + ' ' + (6 * Math.sin(a)).toFixed(1), 1); b += L('M' + (800 + 66 * Math.cos(a)).toFixed(1) + ' ' + (150 + 66 * Math.sin(a)).toFixed(1) + ' l' + (6 * Math.cos(a)).toFixed(1) + ' ' + (6 * Math.sin(a)).toFixed(1), 1); }
    b += L('M520 150 L500 160 M880 150 L898 160', 3);
    b += '<rect x="690" y="226" width="20" height="10" fill="#33414f"/>' + T(560, 262, 'Trial frame: lens slots and axis scale (degrees)', 12);
    return wrap(b, 'Line drawing of a trial lens case and an adjustable trial frame');
  },
};
fs.mkdirSync(out, { recursive: true });
let n = 0;
for (const [k, t] of Object.entries(MAP)) { const f = byTitle(t); fs.writeFileSync(path.join(out, 'inst-' + k + '.svg'), DXI.render(f).replace('Line drawing of an ophthalmic instrument', 'Line drawing: ' + t)); n++; }
for (const [k, fn] of Object.entries(CUSTOM)) { fs.writeFileSync(path.join(out, 'inst-' + k + '.svg'), fn()); n++; }
console.log(n);
