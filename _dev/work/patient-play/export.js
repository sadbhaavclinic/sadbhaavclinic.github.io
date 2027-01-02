/* Writes the texts (steps.json) and the tile pictures of every patient animation.
   node _dev/work/patient-play/export.js <site> <path to the playwright module>
   Run after any change in js/patient-play/, then build_patient_play.py. */
const fs = require('fs'), path = require('path'), [, , S, PWR] = process.argv, site = path.resolve(S), PP = require(site + '/js/patient-play.js');
const ids = JSON.parse(fs.readFileSync(path.join(__dirname, 'topics.json'), 'utf8')).map(t => t.id);
ids.forEach(i => require(site + '/js/patient-play/' + i + '.js'));
const o = {}; ids.forEach(i => { const a = PP.ops[i]; o[i] = { title: a.title, line: a.line, steps: a.steps.map(s => ({ t: s.t, c: s.c, feel: s.feel, warn: s.warn, warnh: s.warnh })) };
  const all = [a.title, a.line].concat(...a.steps.map(s => [s.t, s.c].concat(s.feel ? [s.feel] : [], s.warn ? [s.warn] : [], s.warnh ? [s.warnh] : [], s.l.map(l => l[4])))); all.forEach(t => { if (t.length !== 3 || t.some(x => !x)) throw new Error(i + ': a text is missing: ' + t[0]) }) });
fs.writeFileSync(path.join(__dirname, 'steps.json'), JSON.stringify(o, null, 1));
(async () => { const { chromium } = require(PWR), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 640, height: 448 } });
  const save = async (html, f, w, h) => { await p.setViewportSize({ width: w, height: h }); await p.setContent('<body style="margin:0;font-family:Arial;background:#fff">' + html); fs.writeFileSync(path.join(site, 'images/patient-play', f), await p.screenshot({ type: 'jpeg', quality: 84 })) };
  for (const i of ids) { const c = PP.ops[i].cover || [0, .8]; await save(PP.still(i, c[0], c[1]), i + '.jpg', 640, 448) }
  const q = ['cataract', 'eye-pressure', 'scaling'].map(i => { const c = PP.ops[i].cover; return '<div style="width:400px;height:630px;overflow:hidden;position:relative"><div style="width:900px;position:absolute;left:-250px;top:0">' + PP.still(i, c[0], c[1]) + '</div></div>' }).join(''); await save('<div style="display:flex">' + q + '</div>', 'share.jpg', 1200, 630); await b.close(); console.log(ids.length, 'topics') })();
