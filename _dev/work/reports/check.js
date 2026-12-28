/* Checks the limits and texts of Understand Your Reports. Run: node _dev/work/reports/check.js <site> */
const path = require('path'), site = path.resolve(process.argv[2] || '.');
const R = require(site + '/js/reports-rules.js'); global.window = {}; require(site + '/js/reports-data.js'); const D = window.RPT_DATA;
let bad = 0, n = 0; const fail = m => { bad++; console.log('FAIL', m); };
const C = (age, sex, preg, q) => ({ age, sex, preg: !!preg, q: Object.assign({ fast: 'y', dm: 'n', risk: 'n', fever: 'n', war: 'n' }, q) });
const W = C(35, 'f'), M = C(35, 'm'), P = C(28, 'f', 1), K = C(8, 'm'), DM = C(50, 'm', 0, { dm: 'y' });
// [test, value, person, level, text key]: each limit from its source, on both sides
const cases = [
 ['fbs',53,W,4],['fbs',54,W,2],['fbs',54,DM,3],['fbs',69,P,3],['fbs',70,W,0],['fbs',99,W,0],['fbs',100,W,1],['fbs',125,W,1],['fbs',126,W,2],['fbs',250,W,3],['fbs',400,W,4],['fbs',91,P,0],['fbs',92,P,2],['fbs',126,P,3],['fbs',126,K,3],['fbs',250,K,4],['fbs',130,DM,0],['fbs',131,DM,1],['fbs',150,C(35,'f',0,{fast:'n'}),1,'nfpre'],['fbs',118,C(35,'f',0,{fast:'n'}),0,'nfok'],['fbs',150,C(35,'f',0,{fast:'u'}),2],
 ['ppbs',139,W,0],['ppbs',140,W,1],['ppbs',200,W,2],['ppbs',140,P,2],['ppbs',200,P,3],['ppbs',179,DM,0],['ppbs',180,DM,1],['rbs',199,W,1],['rbs',200,W,2],['rbs',200,K,3],['rbs',400,DM,4],
 ['a1c',5.6,W,0],['a1c',5.7,W,1],['a1c',6.4,W,1],['a1c',6.5,W,2],['a1c',11,W,3],['a1c',6.5,P,3],['a1c',6.9,DM,0],['a1c',7,DM,1],['a1c',9,DM,2],['a1c',6.5,K,3],
 ['tc',199,W,0],['tc',200,W,1],['tc',300,W,2],['ldl',99,W,0],['ldl',100,W,1],['ldl',190,W,2],['ldl',69,C(50,'m',0,{risk:'y'}),0],['ldl',70,C(50,'m',0,{risk:'y'}),1],['hdl',39,M,1],['hdl',40,M,0],['hdl',49,W,1],['hdl',50,W,0],['tg',149,W,0],['tg',150,W,1],['tg',170,C(35,'f',0,{fast:'n'}),0],['tg',500,W,2],['tg',500,P,3],['tg',1000,W,3],
 ['tsh',0.05,W,2],['tsh',0.4,W,0],['tsh',4,W,0],['tsh',4.5,W,1],['tsh',10,W,2],['tsh',100,W,3],['tsh',2.4,P,0],['tsh',4.5,P,2],['tsh',10,P,3],['ft4',0.9,W,0],['ft4',1.7,W,0],['ft4',4,W,3],
 ['hb',4.9,W,4],['hb',7.9,W,3],['hb',8,W,2],['hb',10.9,W,2],['hb',11,W,1],['hb',11.9,W,1],['hb',12,W,0],['hb',12.9,M,1],['hb',13,M,0],['hb',6.9,P,4],['hb',9.9,P,2],['hb',10.9,P,1],['hb',11,P,0],['hb',11.4,K,2],['hb',11.5,K,0],['hb',10.9,C(3,'f'),2],['hb',11,C(3,'f'),0],['hb',10.5,C(1,'f'),0],['hb',20,M,3],
 ['wbc',900,W,4],['wbc',1500,W,3],['wbc',1500,C(35,'f',0,{fever:'y'}),4],['wbc',1500,C(35,'f',0,{fever:'u'}),4],['wbc',4000,W,0],['wbc',11000,W,0],['wbc',12000,P,0],['wbc',20000,W,3],['wbc',100000,W,4],['wbc',900,K,4],
 ['plt',19000,W,4],['plt',49000,W,3],['plt',99000,W,2],['plt',149000,W,1],['plt',150000,W,0],['plt',450000,W,0],['plt',140000,C(35,'f',0,{fever:'y'}),3],['plt',90000,P,3],['plt',1000000,W,3],
 ['mcv',79,W,1],['mcv',80,W,0],['mcv',100,W,0],['esr',15,M,0],['esr',16,M,1],['esr',20,C(60,'m'),0],['esr',30,C(60,'f'),0],['esr',100,W,2],
 ['inr',1.1,W,0],['inr',2.5,W,3],['inr',2.5,C(60,'m',0,{war:'y'}),0],['inr',1.4,C(60,'m',0,{war:'y'}),3],['inr',5,C(60,'m',0,{war:'y'}),3],['inr',8,C(60,'m',0,{war:'y'}),4],['inr',2.5,C(28,'f',1,{war:'y'}),3,'wpreg'],
 ['fer',14,W,1],['fer',30,W,1],['fer',31,W,0],['fer',30,P,2],['b12',179,W,2],['b12',180,W,1],['b12',350,W,1],['b12',351,W,0],['vitd',11,W,1],['vitd',20,W,0],['vitd',50,W,0],['vitd',151,W,3],
 ['cre',1.1,W,0],['cre',1.2,W,1],['cre',1.3,M,0],['cre',1.5,M,2],['cre',3,M,3],['cre',0.87,P,0],['cre',0.88,P,2],['cre',2.3,K,3],['egfr',14,M,3],['egfr',29,M,2],['egfr',59,M,1],['egfr',60,M,0],['urea',45,M,0],['urea',180,M,3],['urea',60,K,3],['uric',7,M,0],['uric',6.1,W,1],['uric',6.1,P,2],
 ['acr',29,W,0],['acr',30,W,1],['acr',301,W,2],['acr',70,P,3],['upro',0,W,0],['upro',2,P,3],['upro',3,K,3],['pus',2,C(35,'f',0,{fever:'y'}),3],['pus',1,K,3],['pus',1,P,2],
 ['na',119,W,4],['na',124,W,3],['na',129,W,2],['na',134,W,1],['na',135,W,0],['na',145,W,0],['na',150,W,3],['na',155,W,4],['na',129,K,3],['k',2.4,W,4],['k',2.9,W,3],['k',3.4,W,2],['k',3.5,W,0],['k',5,W,0],['k',5.5,W,2],['k',6,W,3],['k',6.5,W,4],['k',6.5,K,4],
 ['ca',7.5,W,4],['ca',8.5,W,0],['ca',10.5,W,0],['ca',12,W,3],['ca',14,W,4],['bil',1.2,W,0],['bil',3,W,3],['bil',1.3,P,3],['bil',2,K,3],['alt',40,W,0],['alt',41,W,1],['alt',200,W,3],['alt',41,P,3],['ast',200,W,3],['alp',130,W,0],['alp',390,W,2],
 ['hbs',1,W,2],['hbs',1,P,2,'ppos'],['crp',10,W,0],['crp',100,W,3],['fev',1,W,3],['fev',2,W,3],['fev',3,P,4],['fev',2,K,3],['fev',2,C(3,'m'),4],['fev',3,C(70,'m'),4],['psa',2.6,C(45,'m'),2],['psa',3.5,C(55,'m'),0],['psa',4.6,C(65,'m'),2],['psa',6.5,C(75,'m'),0],
 ['spo2',95,W,0],['spo2',94,W,3],['spo2',92,W,4],['iop',21,W,0],['iop',22,W,2],['iop',30,W,3],['iop',40,W,4],['hb',12,C(0,'m'),3,'baby'],['tsh',5,C(0,'f'),3,'baby'],['na',110,C(0,'f'),4] ];
for (const [t, v, c, l, k] of cases) { n++; const j = R.judge(t, v, c); if (j.level !== l || (k && j.key !== k)) fail([t, v, c.age, c.sex, c.preg, 'got', j.level, j.key, 'want', l, k || ''].join(' ')); }
for (const [s, d, c, l] of [[119,79,W,0],[129,84,W,0],[130,80,W,1],[140,80,W,1],[120,90,W,1],[160,80,W,2],[180,80,W,3],[120,120,W,3],[140,80,P,3],[120,90,P,3],[160,90,P,4],[120,110,P,4],[89,60,W,2],[79,50,W,4],[145,80,K,3]]) { n++; const j = R.judge('bp', s, c, d); if (j.level !== l) fail(['bp', s, d, c.age, c.preg, j.level, l].join(' ')); }
// every result a person can get has a text in three languages, and moving further out never gives calmer advice
const people = []; for (const a of [0,1,3,8,13,17,18,35,45,52,55,65,75,90]) for (const s of ['m','f']) for (const p of s === 'f' && a >= 12 && a <= 55 ? [0,1] : [0]) for (const y of ['y','n','u']) people.push(C(a, s, p, { fast: y, dm: y, risk: y, fever: y, war: y }));
const text = (t, k) => D.t[t].b[k] || D.g[D.t[t].g].s[k] || D.ui[k]; const used = new Set();
for (const t in R.T) for (const c of people) {
  const X = R.T[t], vs = X.opt ? X.opt.map((_, i) => i) : X.two ? [] : Array.from({ length: 801 }, (_, i) => i === 800 ? X.lim[1] : X.lim[0] + (Math.min(X.lim[1], X.bar[1] * 5) - X.lim[0]) * i / 800);
  const list = X.two ? [].concat(...[45,75,85,95,115,125,135,145,165,185,250].map(s => [30,45,55,70,87,95,105,115,125].filter(d => d < s).map(d => [s, d]))) : vs.map(v => [v]);
  const lv = []; for (const [v, d] of list) for (const lab of X.lab ? [null, [X.bar[0], X.bar[0] + (X.bar[1] - X.bar[0]) * .3]] : [null]) { n++; const j = R.judge(t, v, c, d, lab), x = text(t, j.key); used.add(t + j.key);
    if (!x || x.length !== 3 || !(j.level >= 0 && j.level <= 4)) fail('no text ' + t + ' ' + j.key); if (!lab) lv.push(j.level); if (lab && j.level < 3 && R.judge(t, v, c, d).level >= 3) fail('lab range hides danger ' + t + ' ' + v); }
  if (!X.opt && !X.two) { const m = Math.min(...lv), a = lv.indexOf(m), b = lv.lastIndexOf(m); for (let i = 1; i < lv.length; i++) if ((i <= a && lv[i] > lv[i - 1]) || (i > b && lv[i] < lv[i - 1])) { fail(['not steady', t, vs[i].toFixed(2), JSON.stringify(c), lv[i - 1], lv[i]].join(' ')); break; } }
}
for (const t in D.t) for (const k in D.t[t].b) if (!used.has(t + k)) fail('text never shown: ' + t + ' ' + k);
// units: the same result in another unit gives the same advice; a likely wrong unit is questioned
for (const [t, a, u, b] of [['fbs',5.6,1,101],['fbs',7,1,126],['rbs',11.1,1,200],['a1c',48,1,6.5],['a1c',39,1,5.7],['tc',5.2,1,201],['tg',1.7,1,151],['hb',120,1,12],['wbc',7.5,1,7500],['plt',1.5,1,150000],['plt',150,2,150000],['b12',133,1,180],['cre',77,1,.87],['urea',21,1,45],['ca',2.6,1,10.4],['bil',17,1,1],['crp',10,1,100],['vitd',50,1,20],['uric',360,1,6.1]]) { n++; if (Math.abs(R.base(t, a, u) - b) > 1e-6) fail(['unit', t, a, R.base(t, a, u), b].join(' ')); }
for (const [t, v, u, w] of [['fbs',7,0,'unit'],['fbs',110,1,'unit'],['hb',120,0,'unit'],['hb',12,1,'unit'],['wbc',7.5,0,'unit'],['wbc',7500,1,'unit'],['plt',1.5,0,'unit'],['plt',1.5,2,'unit'],['plt',250,0,'unit'],['plt',150000,1,'unit'],['cre',80,0,'unit'],['cre',1,1,'unit'],['inr',13,0,'pt'],['ca',4.8,0,'ion'],['ca',1.2,1,'ion'],['ca',2.4,0,'ion'],['a1c',48,0,'unit'],['tg',150,1,'unit'],['fbs',45,0,null],['k',7,0,null],['plt',12,2,null],['na',112,0,null]]) { n++; const d = R.doubt(t, v, u); if ((d && d.why) !== w) fail(['doubt', t, v, u, d && d.why, w].join(' ')); }
for (const [s, v] of [['1,50,000',150000],['150,000',150000],['5,6',NaN],['१२.५',12.5],['૧૨.૫',12.5],['<0.01',.01],['> 1000',1000],['12 mg',NaN],['-5',NaN],['',NaN],['1.2.3',NaN]]) { n++; if (!Object.is(R.num(s), v)) fail('num ' + s + ' ' + R.num(s)); }
console.log(n, 'checks,', bad, 'failed'); process.exit(bad ? 1 : 0);
