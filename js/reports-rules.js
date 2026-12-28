/* Understand Your Reports: units, limits and advice levels for the 40 tests. No page code here, so it can be tested on its own:
   node _dev/work/reports/check.js <site>. Sources for every limit: _dev/work/reports/to-check.md. Texts: _dev/work/reports/*.txt.
   r(v, c) gives [text key, level]. v is in the first unit of the list. c = {age, sex 'm'|'f', preg, kid, q: {dm, fast, risk, fever, war}}.
   Levels: 0 usual, 1 next visit, 2 this week, 3 today, 4 hospital now.
   lab 2 = the lab's printed range comes first for small differences; lab 1 = being outside it is noted, being inside it does not calm our advice.
   kid 1 = r() handles children itself; otherwise only kd() or levels 3 and 4 speak, and the rest goes to the child's doctor. */
(function (root) {
  // [upper limit, key, level]: the first row with v below its limit is used
  function pick(v, rows) { for (var i = 0; i < rows.length; i++) if (v < rows[i][0]) return [rows[i][1], rows[i][2]]; }
  var X = Infinity, GLU = [['mg/dL', 1], ['mmol/L', 18.016]], FAT = [['mg/dL', 1], ['mmol/L', 38.67]];
  function sugar(v, c, mid) { // very low and very high are the same for every sugar test
    if (v < 54) return ['vlow', 4];
    if (v < 70) return ['low', c.preg || c.kid || c.q.dm === 'y' ? 3 : 2];
    if (v >= 400 || (c.kid && v >= 250)) return ['xhigh', 4];
    if (c.kid && v >= mid) return ['kidhigh', 3];
    if (v >= 250) return ['vhigh', 3];
  }
  function rbs(v, c) {
    return sugar(v, c, 200) || (c.preg ? pick(v, [[140, 'ok', 0], [200, 'gdm', 2], [X, 'gdmhigh', 3]])
      : c.q.dm === 'y' ? pick(v, [[181, 'dmok', 0], [X, 'dmhi', 1]]) : pick(v, [[140, 'ok', 0], [200, 'pre', c.kid ? 2 : 1], [X, 'dm', 2]]));
  }
  function liver(v, c) { return c.preg && v > 40 ? ['preg', 3] : pick(v, [[40.01, 'ok', 0], [120, 'mild', 1], [200, 'mod', 2], [X, 'high', 3]]); }
  var T = {
    fbs: { g: 'sugar', u: GLU, rd: 1, lim: [20, 1000], bar: [40, 300], q: ['fast', 'dm'], kid: 1, r: function (v, c) {
      if (c.q.fast === 'n') { var n = rbs(v, c); return n[0] === 'ok' || n[0] === 'pre' ? ['nf' + n[0], n[1]] : n; }
      return sugar(v, c, 126) || (c.preg ? pick(v, [[92, 'ok', 0], [126, 'gdm', 2], [X, 'gdmhigh', 3]])
        : c.q.dm === 'y' ? pick(v, [[131, 'dmok', 0], [180, 'dmhi', 1], [X, 'dmhi', 2]]) : pick(v, [[100, 'ok', 0], [126, 'pre', c.kid ? 2 : 1], [X, 'dm', 2]]));
    } },
    ppbs: { g: 'sugar', u: GLU, rd: 1, lim: [20, 1000], bar: [40, 300], q: ['dm'], kid: 1, r: function (v, c) {
      return sugar(v, c, 200) || (c.preg ? pick(v, [[120, 'ok', 0], [140, 'pmid', 1], [200, 'gdm', 2], [X, 'gdmhigh', 3]])
        : c.q.dm === 'y' ? pick(v, [[180, 'dmok', 0], [X, 'dmhi', 1]]) : pick(v, [[140, 'ok', 0], [200, 'pre', c.kid ? 2 : 1], [X, 'dm', 2]]));
    } },
    rbs: { g: 'sugar', u: GLU, rd: 1, lim: [20, 1000], bar: [40, 300], q: ['dm'], kid: 1, r: rbs },
    a1c: { g: 'sugar', u: [['%', 1], ['mmol/mol', 0.09148, 2.152]], rd: 0.1, lim: [3, 20], bar: [3.5, 13], q: ['dm'], kid: 1, r: function (v, c) {
      if (v < 4) return ['vlow', 1];
      if (v >= 11) return ['vhigh', 3];
      if (c.preg) return pick(v, [[5.7, 'pok', 1], [6.5, 'gdm', 2], [X, 'gdmhigh', 3]]);
      if (c.q.dm === 'y') return pick(v, [[7, 'dmok', 0], [9, 'dmhi', c.kid ? 2 : 1], [X, 'high', c.kid ? 3 : 2]]);
      if (c.kid) return pick(v, [[5.7, 'ok', 0], [6.5, 'pre', 2], [X, 'kidhigh', 3]]);
      return pick(v, [[5.7, 'ok', 0], [6.5, 'pre', 1], [X, 'dm', 2]]);
    } },
    tc: { g: 'lipid', u: FAT, rd: 1, lim: [50, 1500], bar: [100, 350], r: function (v, c) {
      return c.preg ? ['preg', 1] : pick(v, [[200, 'ok', 0], [240, 'mid', 1], [300, 'high', 1], [X, 'vhigh', 2]]); } },
    ldl: { g: 'lipid', u: FAT, rd: 1, lim: [10, 1200], bar: [30, 220], q: ['risk'], r: function (v, c) {
      if (c.preg) return ['preg', 1];
      if (v >= 190) return ['vhigh', 2];
      return c.q.risk === 'y' ? pick(v, [[70, 'r1', 0], [130, 'r2', 1], [X, 'r2', 2]]) : pick(v, [[100, 'ok', 0], [130, 'mid', 1], [X, 'high', 1]]);
    } },
    hdl: { g: 'lipid', u: FAT, rd: 1, lim: [5, 200], bar: [20, 90], r: function (v, c) {
      return c.preg ? ['preg', 1] : v < (c.sex === 'm' ? 40 : 50) ? ['low', 1] : ['ok', 0]; } },
    tg: { g: 'lipid', u: [['mg/dL', 1], ['mmol/L', 88.57]], rd: 1, lim: [10, 12000], bar: [40, 600], q: ['fast'], r: function (v, c) {
      if (v >= 1000) return ['xhigh', 3];
      if (v >= 500) return ['vhigh', c.preg ? 3 : 2];
      return c.preg ? ['preg', 1] : pick(v, [[c.q.fast === 'n' ? 175 : 150, 'ok', 0], [200, 'mid', 1], [X, 'high', 1]]);
    } },
    bp: { g: 'home', two: 1, u: [['mmHg', 1]], lim: [40, 300], lim2: [20, 200], kid: 1, r: function (s, c, d) {
      if (c.preg && (s >= 160 || d >= 110)) return ['pcrisis', 4];
      if (s >= 180 || d >= 120) return ['crisis', c.kid ? 4 : 3];
      if (c.preg && (s >= 140 || d >= 90)) return ['phigh', 3];
      if (c.kid) return s >= 140 || d >= 90 ? ['kidhigh', 3] : ['child', 1];
      if (s < 80 || d < 40) return ['vlow', 4];
      if (s >= 160 || d >= 100) return ['vhigh', 2];
      if (s >= 140 || d >= 90) return ['high', 1];
      if (s < 90) return ['low', 2];
      if (s >= 130 || d >= 85) return ['mid', 1];
      if (d < 60) return ['low', 1];
      return ['ok', 0];
    } },
    spo2: { g: 'home', u: [['%', 1]], lim: [40, 100.01], bar: [85, 100], kid: 1, r: function (v) { return pick(v, [[93, 'vlow', 4], [95, 'low', 3], [X, 'ok', 0]]); } },
    iop: { g: 'home', u: [['mmHg', 1]], lim: [0, 90], bar: [0, 50], kid: 1, r: function (v) {
      return pick(v, [[6, 'vlow', 3], [10, 'low', 1], [21.01, 'ok', 0], [30, 'mid', 2], [40, 'high', 3], [X, 'vhigh', 4]]); } },
    tsh: { g: 'thyroid', u: [['µIU/mL (mIU/L)', 1]], lim: [0, 1000], bar: [0, 15], lab: 2, kd: function (v) { return v >= 10 ? ['high', 2] : null; }, r: function (v, c) {
      if (v >= 100) return ['vhigh', 3];
      if (v < 0.1) return ['vlow', 2];
      if (c.preg) return pick(v, [[2.5, 'pok', 0], [4.01, 'pmid', 2], [10, 'phigh', 2], [X, 'phigh', 3]]);
      return pick(v, [[0.4, 'low', 1], [4.01, 'ok', 0], [10, 'mild', 1], [X, 'high', 2]]);
    } },
    ft4: { g: 'thyroid', u: [['ng/dL', 1], ['pmol/L', 1 / 12.87]], lim: [0.2, 8], bar: [0.3, 4], lab: 2, r: function (v, c) {
      return pick(v, [[0.6, 'vlow', 2], [0.9, 'low', c.preg ? 2 : 1], [1.705, 'ok', 0], [3.88, 'high', 2], [X, 'vhigh', 3]]); } },
    hb: { g: 'blood', u: [['g/dL', 1], ['g/L', 0.1]], rd: 0.1, lim: [2, 25], bar: [5, 20], lab: 1, kid: 1, r: function (v, c) {
      if (v < 5) return [c.preg ? 'psev' : 'crit', 4];
      var a = c.age, m, d, s; // no anaemia from m, moderate below d, severe below s (WHO 2024)
      if (a < 2) { m = 10.5; d = 9.5; s = 7; } else if (a < 5) { m = 11; d = 10; s = 7; } else if (a < 12) { m = 11.5; d = 11; s = 8; }
      else if (a < 15 || c.sex === 'f') { m = 12; d = 11; s = 8; } else { m = 13; d = 11; s = 8; }
      if (c.preg) return pick(v, [[7, 'psev', 4], [10, 'pmod', 2], [11, 'pmild', 1], [16.05, 'pok', 0], [X, 'high', 2]]);
      if (v < s) return ['sev', c.kid && v < 7 ? 4 : 3];
      if (v < d) return ['mod', 2];
      if (v < m) return [a < 12 ? 'kmild' : 'mild', a < 12 ? 2 : 1];
      if (v >= 20) return ['vhigh', 3];
      if (v >= 18.5) return ['vhigh', 2];
      return v > (c.sex === 'm' ? 16.5 : 16) ? ['high', 1] : ['ok', 0];
    } },
    wbc: { g: 'blood', u: [['/µL (cells/cumm)', 1], ['×10³/µL (thousand, 10⁹/L)', 1000]], big: 1, lim: [100, 900000], bar: [1000, 25000], q: ['fever'], lab: 2, r: function (v, c) {
      if (v < 1000 || (v < 2000 && c.q.fever !== 'n')) return ['crit', 4];
      if (v < 2000) return ['vlow', 3];
      if (v >= 100000) return ['xhigh', 4];
      if (v >= 20000) return ['vhigh', 3];
      return pick(v, [[4000, 'low', 2], [c.preg ? 13201 : 11001, 'ok', 0], [X, 'high', 2]]);
    } },
    plt: { g: 'blood', u: [['/µL (cells/cumm)', 1], ['lakh/µL', 100000], ['×10³/µL (thousand, 10⁹/L)', 1000]], big: 1, lim: [1000, 5000000], bar: [10000, 600000], q: ['fever'], lab: 1, kid: 1,
      amb: function (raw, u) { return u === 2 && raw < 10 ? 'unit' : null; }, r: function (v, c) {
      if (v < 20000) return ['crit', 4];
      if (v < 50000) return ['vlow', 3];
      if (v >= 1000000) return ['vhigh', 3];
      if (v < 150000 && c.q.fever !== 'n') return ['fever', 3];
      if (c.preg && v < 150000) return ['plow', v < 100000 ? 3 : 2];
      return pick(v, [[100000, 'low', 2], [150000, 'mild', c.kid ? 2 : 1], [450001, 'ok', 0], [X, 'high', 2]]);
    } },
    mcv: { g: 'blood', u: [['fL', 1]], lim: [40, 160], bar: [55, 125], lab: 2, r: function (v) { return pick(v, [[80, 'low', 1], [100.01, 'ok', 0], [115, 'high', 1], [X, 'high', 2]]); } },
    esr: { g: 'blood', u: [['mm/hour', 1]], lim: [0, 200], bar: [0, 120], lab: 2, r: function (v, c) {
      var ok = (c.sex === 'm' ? 15 : 20) + (c.age >= 50 ? (c.sex === 'm' ? 5 : 10) : 0);
      if (v >= 100) return ['vhigh', 2];
      return c.preg ? ['preg', 1] : pick(v, [[ok + 0.01, 'ok', 0], [50, 'mild', 1], [X, 'high', 2]]);
    } },
    inr: { g: 'blood', u: [['INR', 1]], lim: [0.5, 25], bar: [0.5, 9], q: ['war'], amb: function (raw) { return raw >= 9.5 ? 'pt' : null; }, r: function (v, c) {
      if (c.q.war === 'y') return v >= 8 ? ['wcrit', 4] : c.preg ? ['wpreg', 3] : pick(v, [[1.5, 'wlow', 3], [2, 'wlow', 2], [3.01, 'wok', 0], [3.51, 'wmid', 2], [X, 'whigh', 3]]);
      return pick(v, [[1.25, 'ok', 0], [1.5, 'mild', 1], [2, 'high', 2], [5, 'vhigh', 3], [X, 'wcrit', 4]]);
    } },
    fer: { g: 'vit', u: [['ng/mL (µg/L)', 1]], lim: [0.5, 100000], bar: [0, 400], lab: 1, kd: function (v) { return v < 20 ? ['low', 2] : null; }, r: function (v, c) {
      if (v < 15) return ['vlow', c.preg ? 2 : 1];
      if (v <= 30) return ['low', c.preg ? 2 : 1];
      return v >= 1000 ? ['vhigh', 2] : v > (c.sex === 'm' ? 300 : 200) ? ['high', 1] : ['ok', 0];
    } },
    b12: { g: 'vit', u: [['pg/mL (ng/L)', 1], ['pmol/L', 1.355]], rd: 1, lim: [30, 100000], bar: [50, 1000], lab: 1, r: function (v) {
      return pick(v, [[180, 'low', 2], [351, 'mid', 1], [1000, 'ok', 0], [X, 'high', 1]]); } },
    vitd: { g: 'vit', u: [['ng/mL', 1], ['nmol/L', 0.4]], lim: [1, 1000], bar: [0, 120], kid: 1, r: function (v) {
      return pick(v, [[12, 'vlow', 1], [20, 'low', 1], [50.01, 'ok', 0], [100, 'hi', 1], [150, 'high', 2], [X, 'vhigh', 3]]); } },
    cre: { g: 'kidney', u: [['mg/dL', 1], ['µmol/L', 1 / 88.4]], rd: 0.01, lim: [0.1, 30], bar: [0.3, 4], lab: 2, kd: function (v) { return v >= 2.2 ? ['vhigh', 3] : v > 1.1 ? ['high', 2] : null; }, r: function (v, c) {
      if (v >= 3) return ['vhigh', 3];
      if (c.preg) return pick(v, [[0.875, 'ok', 0], [1.1, 'phigh', 2], [X, 'phigh', 3]]);
      return pick(v, [[c.sex === 'm' ? 1.305 : 1.105, 'ok', 0], [1.5, 'mild', 1], [X, 'high', 2]]);
    } },
    egfr: { g: 'kidney', u: [['mL/min/1.73 m²', 1]], lim: [1, 200], bar: [5, 120], r: function (v, c) {
      return c.preg ? ['preg', 2] : pick(v, [[15, 'g5', 3], [30, 'g4', 2], [45, 'g3b', 2], [60, 'g3a', 1], [90, 'mid', 0], [X, 'ok', 0]]); } },
    urea: { g: 'kidney', u: [['Urea, mg/dL', 1], ['BUN, mg/dL', 2.14], ['Urea, mmol/L', 6.006]], rd: 1, lim: [3, 700], bar: [5, 200], lab: 2, kd: function (v) { return v >= 60 ? ['vhigh', 3] : null; }, r: function (v, c) {
      return pick(v, [[c.preg ? 36 : 46, 'ok', 0], [80, 'mild', c.preg ? 2 : 1], [120, 'high', 2], [X, 'vhigh', 3]]); } },
    uric: { g: 'kidney', u: [['mg/dL', 1], ['µmol/L', 1 / 59.48]], rd: 0.1, lim: [0.5, 40], bar: [1, 14], lab: 2, r: function (v, c) {
      if (c.preg && v > 6) return ['phigh', v >= 10 ? 3 : 2];
      return pick(v, [[c.sex === 'm' ? 7.05 : 6.05, 'ok', 0], [10, 'high', 1], [13, 'vhigh', 2], [X, 'vhigh', 3]]);
    } },
    acr: { g: 'kidney', u: [['mg/g', 1], ['mg/mmol', 8.84]], rd: 1, lim: [0, 30000], bar: [0, 400], r: function (v, c) {
      if (c.preg && v >= 30) return ['phigh', v >= 70 ? 3 : 2];
      return pick(v, [[30, 'ok', 0], [300, 'mid', 1], [X, 'high', 2]]);
    } },
    upro: { g: 'kidney', opt: ['nil', 'trace', '1+', '2+', '3+'], kid: 1, r: function (v, c) {
      if (c.preg) return v === 0 ? ['ok', 0] : v === 1 ? ['pmid', 2] : ['phigh', 3];
      return v === 0 ? ['ok', 0] : v < 3 ? ['mild', 1] : c.kid ? ['khigh', 3] : ['high', 2];
    } },
    pus: { g: 'kidney', opt: ['p0', 'p6', 'p11'], q: ['fever'], kid: 1, r: function (v, c) {
      if (v === 0) return ['ok', 0];
      if (c.q.fever === 'y') return ['fever', 3];
      if (c.kid) return ['kid', 3];
      return c.preg ? ['preg', 2] : v === 1 ? ['mild', 1] : ['high', 2];
    } },
    na: { g: 'kidney', u: [['mmol/L (mEq/L)', 1]], lim: [90, 200], bar: [115, 160], lab: 2, kd: function (v) { return v < 130 || v >= 150 ? [v < 130 ? 'vlow' : 'vhigh', 3] : null; }, r: function (v) {
      return pick(v, [[120, 'crit', 4], [125, 'vlow', 3], [130, 'low', 2], [135, 'mild', 1], [146.01, 'ok', 0], [150, 'high', 1], [155, 'vhigh', 3], [X, 'xhigh', 4]]); } },
    k: { g: 'kidney', u: [['mmol/L (mEq/L)', 1]], lim: [1, 12], bar: [2, 7.5], lab: 2, r: function (v) {
      return pick(v, [[2.5, 'crit', 4], [3, 'vlow', 3], [3.5, 'low', 2], [5.11, 'ok', 0], [5.5, 'mild', 1], [6, 'high', 2], [6.5, 'vhigh', 3], [X, 'xhigh', 4]]); } },
    ca: { g: 'kidney', u: [['mg/dL', 1], ['mmol/L', 4.008]], rd: 0.1, lim: [3, 25], bar: [6, 16], lab: 2,
      amb: function (raw, u) { return (u === 0 ? raw < 6 : raw < 1.5) ? 'ion' : null; }, r: function (v) {
      return pick(v, [[7.6, 'crit', 4], [8, 'low', 2], [8.5, 'mild', 1], [10.55, 'ok', 0], [12, 'high', 2], [14, 'vhigh', 3], [X, 'xhigh', 4]]); } },
    bil: { g: 'liver', u: [['mg/dL', 1], ['µmol/L', 1 / 17.1]], rd: 0.1, lim: [0, 60], bar: [0, 6], lab: 2, kd: function (v) { return v >= 1.95 ? ['kid', 3] : null; }, r: function (v, c) {
      return c.preg && v > 1.25 ? ['preg', 3] : pick(v, [[1.25, 'ok', 0], [2, 'mild', 1], [3, 'mod', 2], [X, 'high', 3]]); } },
    alt: { g: 'liver', u: [['U/L', 1]], lim: [0, 30000], bar: [0, 260], lab: 2, r: liver },
    ast: { g: 'liver', u: [['U/L', 1]], lim: [0, 30000], bar: [0, 260], lab: 2, r: liver },
    alp: { g: 'liver', u: [['U/L', 1]], lim: [3, 10000], bar: [10, 500], lab: 2, r: function (v, c) {
      return pick(v, [[30, 'low', 1], [131, 'ok', 0], [390, c.preg ? 'preg' : 'mild', 1], [X, 'high', 2]]); } },
    hbs: { g: 'liver', opt: ['neg', 'pos'], kid: 1, r: function (v, c) { return v === 0 ? ['neg', 0] : [c.preg ? 'ppos' : 'pos', 2]; } },
    crp: { g: 'infect', u: [['mg/L', 1], ['mg/dL', 10]], lim: [0, 900], bar: [0, 150], lab: 2, r: function (v) { return pick(v, [[10.01, 'ok', 0], [41, 'mild', 1], [100, 'mod', 2], [X, 'high', 3]]); } },
    fev: { g: 'infect', opt: ['fneg', 'fden', 'fpv', 'fpf'], kid: 1, r: function (v, c) {
      return v === 0 ? ['neg', 1] : v === 1 ? ['den', 3] : c.preg || c.age < 5 || c.age >= 65 ? ['malrisk', 4] : ['mal', 3]; } },
    psa: { g: 'men', u: [['ng/mL', 1]], lim: [0, 20000], bar: [0, 12], kid: 1, r: function (v, c) {
      if (c.sex === 'f') return ['women', 1];
      if (c.age < 40) return ['young', v > 2.5 ? 2 : 1];
      return v > (c.age < 50 ? 2.5 : c.age < 60 ? 3.5 : c.age < 70 ? 4.5 : 6.5) ? ['high', 2] : ['ok', 0];
    } }
  };

  // number as typed: Hindi and Gujarati digits, Indian commas, "<" or ">" in front
  function num(s) {
    s = String(s).trim().replace(/[०-९]/g, function (d) { return d.charCodeAt(0) - 0x966; }).replace(/[૦-૯]/g, function (d) { return d.charCodeAt(0) - 0xAE6; })
      .replace(/^[<>≤≥]=?\s*/, '');
    if (/^\d{1,3}(,\d{2,3})*,\d{3}(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
    return /^(\d+(\.\d*)?|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  function base(t, raw, u) {
    var U = T[t].u[u], v = raw * U[1] + (U[2] || 0), rd = T[t].rd;
    return u && rd ? Math.round(v / rd) * rd : Math.round(v * 1e6) / 1e6;
  }
  function inside(t, v) { return v >= T[t].lim[0] && v <= T[t].lim[1]; }
  // the unit question: 'unit' with the units that would fit, or a special reason (pt, ion)
  function doubt(t, raw, u) {
    var X = T[t], a = X.amb && X.amb(raw, u), v = base(t, raw, u);
    if (!a && inside(t, v)) return null;
    return { why: a || 'unit', fits: a && a !== 'unit' ? [] : X.u.map(function (_, i) { return i; }).filter(function (i) {
      return i !== u && inside(t, base(t, raw, i)) && !(X.amb && X.amb(raw, i)); }) };
  }
  // lab = [low, high] in the first unit, or null
  function judge(t, v, c, d, lab) {
    var X = T[t], r;
    c.kid = c.age < 18; c.q = c.q || {};
    r = X.r(v, c, d);
    if (c.kid && !X.kid) {
      var k = X.kd && X.kd(v);
      if (k && k[1] > r[1]) r = k;
      if (r[1] < 3 && !k) {
        if (lab) r = v >= lab[0] && v <= lab[1] ? ['inlab', 0] : ['kout', 2];
        else r = ['child', 1];
      }
    } else if (lab && X.lab) {
      var inl = v >= lab[0] && v <= lab[1];
      if (!inl && r[1] === 0) r = ['outlab', 1];
      else if (inl && r[1] === 1 && X.lab === 2 && !c.preg) r = ['nearlab', 0];
    }
    if (c.age < 1 && r[1] < 3 && !/^(spo2|hbs|fev)$/.test(t)) r = ['baby', 3];
    return { key: r[0], level: r[1] };
  }
  // the range called usual for this person, in steps of st (first unit): [low or null, high or null]
  var ST = { a1c: 0.1, tsh: 0.1, ft4: 0.1, hb: 0.1, wbc: 100, plt: 1000, inr: 0.1, cre: 0.01, uric: 0.1, k: 0.1, ca: 0.1, bil: 0.1, psa: 0.1 };
  function usual(t, c) {
    var X = T[t], st = ST[t] || 1; if (!X.bar) return null;
    var n = Math.round((X.bar[1] - X.bar[0]) / st), a = null, b = null;
    for (var i = 0; i <= n; i++) { var v = Math.round((X.bar[0] + i * st) * 1000) / 1000; if (judge(t, v, c).level === 0) { if (a === null) a = i ? v : -1; b = i < n ? v : null; } }
    return a === null ? null : [a === -1 ? null : a, b];
  }
  function strips(t, c) { // coloured pieces of the bar
    var X = T[t], n = 240, s = (X.bar[1] - X.bar[0]) / n, o = [];
    for (var i = 0; i < n; i++) { var l = judge(t, X.bar[0] + (i + 0.5) * s, c).level; if (o.length && o[o.length - 1][0] === l) o[o.length - 1][1]++; else o.push([l, 1]); }
    return o.map(function (x) { return [x[0], x[1] / n * 100]; });
  }
  var A = { T: T, num: num, base: base, doubt: doubt, judge: judge, usual: usual, strips: strips };
  if (typeof module !== 'undefined' && module.exports) module.exports = A; else root.RPT = A;
})(this);
