/* RPC Rounds pathway explorers (sadbhaavclinic.com). Original code and drawings, teaching models only.
   PATHW.fields(root): visual pathway, tap a lesion and see the field defect; "Spot the lesion" quiz.
   PATHW.pupils(root): pupil light reflex and sympathetic pathway, tap a lesion and test the pupils; quiz. */
var PATHW = (function () {
  var CSS = '.pw{font-size:16px;color:#1b2a3a}.pw *{box-sizing:border-box}.pw .pw-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}'
    + '.pw .pw-b{border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:16px;padding:5px 12px;font-size:13.5px;cursor:pointer;line-height:1.3}.pw .pw-b[aria-pressed=true]{background:#1D4E89;color:#fff}.pw .pw-b.pri{background:#1D4E89;color:#fff}.pw .pw-b:disabled{opacity:.5;cursor:default}'
    + '.pw .pw-wrap{display:grid;grid-template-columns:1fr;gap:12px}@media(min-width:900px){.pw .pw-wrap{grid-template-columns:minmax(300px,440px) 1fr}}'
    + '.pw svg.pw-map{width:100%;height:auto;background:#0f141b;border-radius:10px;display:block;touch-action:manipulation}'
    + '.pw .pw-panel{border:1px solid #d5e3f3;border-radius:10px;padding:10px 12px;background:#fff}.pw .pw-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.pw .pw-row>label{font-size:14px;font-weight:600;min-width:110px}'
    + '.pw .pw-h{font-weight:700;font-size:15px;margin:8px 0 4px}.pw .pw-fb{border-radius:8px;padding:8px 12px;margin:8px 0;font-size:14.5px;line-height:1.5}.pw .pw-fb.ok{background:#E8F5E9;border:1px solid #2E7D32}.pw .pw-fb.no{background:#FDECEA;border:1px solid #C62828}.pw .pw-fb.info{background:#f6f9fd;border:1px solid #c9d6e6}'
    + '.pw .pw-meta{font-size:13px;color:#5f6b7a;margin:4px 0}.pw .pw-fields{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.pw .pw-fields figure{margin:0;text-align:center;font-size:13px;font-weight:600}.pw canvas{display:block;max-width:100%;height:auto}'
    + '.pw .site{cursor:pointer}.pw .site circle{transition:r .15s}.pw .site:hover circle,.pw .site:focus circle{stroke:#fff;stroke-width:2.5}'
    + '[data-theme=dark] .pw{color:#e8edf3}[data-theme=dark] .pw .pw-panel{background:#1d2430;border-color:#3a4a5e}[data-theme=dark] .pw .pw-fb.info{background:#1a2230;color:#e8edf3}[data-theme=dark] .pw .pw-b{background:#1d2430;color:#9cc3f0;border-color:#5a7ca8}[data-theme=dark] .pw .pw-b[aria-pressed=true],[data-theme=dark] .pw .pw-b.pri{background:#2d5d9a;color:#fff}';
  function css() { if (document.getElementById('pw-css')) return; var s = document.createElement('style'); s.id = 'pw-css'; s.textContent = CSS; document.head.appendChild(s); }
  function el(t, a, h) { var e = document.createElement(t); if (a) for (var k in a) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
  function btn(t, fn, pressed, cls) { var b = el('button', { type: 'button', 'class': 'pw-b' + (cls ? ' ' + cls : '') }, t); if (pressed != null) b.setAttribute('aria-pressed', pressed ? 'true' : 'false'); b.onclick = fn; return b; }
  var NS = 'http://www.w3.org/2000/svg';
  function sv(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function pick(a, prev) { var x; do { x = a[Math.floor(Math.random() * a.length)]; } while (a.length > 1 && x === prev); return x; }
  var BLUE = '#4fa3ff', ORANGE = '#ff9f43', RED = '#ff4d4d', DIM = '#4a5668';

  /* =========================== visual fields =========================== */
  /* field coordinates: x > 0 = the patient's right, y > 0 = up, radius 1 = edge of the field */
  var LES = {
    onL: { n: 'Left optic nerve', d: function (e) { return e === 'L' ? 1 : 0; }, f: 'Left eye: no vision (or a dense central scotoma in optic neuritis). Right eye: normal.', x: 'Left RAPD. Causes: optic neuritis, ischaemic optic neuropathy, compression, trauma.' },
    onR: { n: 'Right optic nerve', d: function (e) { return e === 'R' ? 1 : 0; }, f: 'Right eye: no vision. Left eye: normal.', x: 'Right RAPD. Only one eye is affected: the fibres have not yet crossed.' },
    jL: { n: 'Left optic nerve at the chiasm (junction)', d: function (e, x, y, r) { return e === 'L' ? (r < 0.45 ? 1 : 0.35) : (x < 0 && y > 0 ? 1 : 0); }, f: 'Left eye: central scotoma. Right eye: upper temporal defect (junctional scotoma).', x: 'Crossing nasal fibres from the right eye loop forward into the end of the left optic nerve (Wilbrand’s knee, a classic teaching idea), so a lesion here touches both eyes. Think of a mass at the junction (meningioma, pituitary tumour).' },
    ch: { n: 'Optic chiasm', d: function (e, x) { return e === 'L' ? (x < 0 ? 1 : 0) : (x > 0 ? 1 : 0); }, f: 'Bitemporal hemianopia: the outer half of each field is lost.', x: 'The crossing nasal fibres of both eyes are cut. Pituitary tumours press from below, so the defect often starts in the upper temporal fields; craniopharyngiomas press from above (lower fields first).' },
    tL: { n: 'Left optic tract', d: function (e, x, y) { if (x <= 0) return 0; return e === 'L' ? 1 : (y < -0.3 && x < 0.7 ? 0 : 1); }, f: 'Right homonymous hemianopia, incongruous (the two eyes’ defects are not the same shape).', x: 'Fibres from the two eyes are not yet lined up point for point, so tract defects are incongruous. A small RAPD in the right eye (the eye with the temporal field loss) and later band atrophy of the disc are clues.' },
    tR: { n: 'Right optic tract', d: function (e, x, y) { if (x >= 0) return 0; return e === 'R' ? 1 : (y < -0.3 && x > -0.7 ? 0 : 1); }, f: 'Left homonymous hemianopia, incongruous.', x: 'A small RAPD in the left eye. Tract lesions are rare: think of tumours, aneurysms and demyelination.' },
    mL: { n: 'Left temporal lobe (Meyer’s loop)', d: function (e, x, y) { if (x <= 0 || y <= 0) return 0; var a = Math.atan2(y, x); return a > (e === 'L' ? 0.25 : 0.4) ? 1 : 0; }, f: 'Right upper homonymous quadrantanopia (“pie in the sky”).', x: 'Fibres for the upper field loop forward round the temporal horn of the lateral ventricle (Meyer’s loop). Temporal lobe tumours, strokes and temporal lobe surgery for epilepsy.' },
    mR: { n: 'Right temporal lobe (Meyer’s loop)', d: function (e, x, y) { if (x >= 0 || y <= 0) return 0; var a = Math.atan2(y, -x); return a > (e === 'R' ? 0.25 : 0.4) ? 1 : 0; }, f: 'Left upper homonymous quadrantanopia (“pie in the sky”).', x: 'The upper field is carried by the lower radiation fibres, which loop through the temporal lobe.' },
    pL: { n: 'Left parietal lobe (upper radiation)', d: function (e, x, y) { return x > 0 && y < 0 ? 1 : 0; }, f: 'Right lower homonymous quadrantanopia (“pie on the floor”).', x: 'The lower field is carried by the upper radiation fibres through the parietal lobe. Look for other parietal signs, and for asymmetric optokinetic nystagmus.' },
    pR: { n: 'Right parietal lobe (upper radiation)', d: function (e, x, y) { return x < 0 && y < 0 ? 1 : 0; }, f: 'Left lower homonymous quadrantanopia (“pie on the floor”).', x: 'A right parietal lesion may also cause neglect of the left side.' },
    oL: { n: 'Left occipital cortex', d: function (e, x, y, r) { return x > 0 && r > 0.17 ? 1 : 0; }, f: 'Right homonymous hemianopia, congruous (identical in the two eyes), with macular sparing.', x: 'By the cortex the two eyes’ fibres lie side by side, so the defects match. The macula is often spared because the occipital pole has a dual blood supply (posterior and middle cerebral arteries). Usually a posterior cerebral artery stroke.' },
    oR: { n: 'Right occipital cortex', d: function (e, x, y, r) { return x < 0 && r > 0.17 ? 1 : 0; }, f: 'Left homonymous hemianopia, congruous, with macular sparing.', x: 'Pupils and discs are normal: the lesion is behind the lateral geniculate body.' }
  };
  var SITES = [ // id, x, y on the map
    ['onL', 140, 128], ['onR', 260, 128], ['jL', 176, 176], ['ch', 200, 196], ['tL', 160, 248], ['tR', 240, 248],
    ['mL', 82, 330], ['mR', 318, 330], ['pL', 132, 360], ['pR', 268, 360], ['oL', 168, 462], ['oR', 232, 462]];

  function fieldMap(svg, teach, lesion, showLesion, onSite) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.appendChild(sv('rect', { x: 0, y: 0, width: 400, height: 520, fill: '#0f141b' }));
    function txt(t, x, y, o) { o = o || {}; var e = sv('text', { x: x, y: y, fill: o.c || '#c9d3df', 'font-size': o.s || 11, 'font-family': 'system-ui,sans-serif', 'text-anchor': o.a || 'middle', 'font-weight': o.b ? 700 : 400 }); e.textContent = t; svg.appendChild(e); }
    // brain outline and occipital lobes
    svg.appendChild(sv('path', { d: 'M200 150 C 60 150 30 260 40 360 C 50 460 120 505 200 505 C 280 505 350 460 360 360 C 370 260 340 150 200 150 Z', fill: '#161d27', stroke: '#2c3746', 'stroke-width': 1.5 }));
    svg.appendChild(sv('line', { x1: 200, y1: 220, x2: 200, y2: 505, stroke: '#2c3746', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
    // eyes
    [['L', 120], ['R', 280]].forEach(function (q) { svg.appendChild(sv('circle', { cx: q[1], cy: 62, r: 30, fill: '#e9e4da', stroke: '#8a96a3', 'stroke-width': 1.5 })); svg.appendChild(sv('circle', { cx: q[1], cy: 34, r: 9, fill: '#3b2a1c' })); txt(q[0] === 'L' ? 'Left eye' : 'Right eye', q[1], 112, { b: 1 }); });
    // fibre routes: blue = right half of the field (left halves of both retinas, left brain); orange = left half of the field (right brain)
    function route(d, col, w) { svg.appendChild(sv('path', { d: d, fill: 'none', stroke: teach ? col : '#8a96a3', 'stroke-width': w || 3.2, 'stroke-linecap': 'round', opacity: teach ? 0.95 : 0.6 })); }
    // left eye temporal retina (uncrossed) -> left tract: blue
    route('M100 82 C 120 140 160 170 186 200 C 172 230 160 250 150 285', BLUE);
    // left eye nasal retina (crosses) -> right tract: orange
    route('M134 88 C 150 140 180 180 200 200 C 220 220 235 250 250 285', ORANGE);
    // right eye temporal retina (uncrossed) -> right tract: orange
    route('M300 82 C 280 140 240 170 214 200 C 228 230 240 250 250 285', ORANGE);
    // right eye nasal retina (crosses) -> left tract: blue
    route('M266 88 C 250 140 220 180 200 200 C 180 220 165 250 150 285', BLUE);
    // LGN
    [[150, 292, BLUE], [250, 292, ORANGE]].forEach(function (g) { svg.appendChild(sv('ellipse', { cx: g[0], cy: g[1], rx: 13, ry: 8, fill: teach ? g[2] : '#8a96a3', opacity: 0.8 })); });
    txt('LGN', 118, 296, { s: 10 }); txt('LGN', 282, 296, { s: 10 });
    // radiations: Meyer's loop (lower fibres, upper field) and parietal (upper fibres, lower field) to the occipital cortex
    route('M146 298 C 70 300 60 350 92 380 C 120 410 150 440 170 470', BLUE, 3); route('M154 300 C 150 340 150 400 172 470', BLUE, 3);
    route('M254 298 C 330 300 340 350 308 380 C 280 410 250 440 230 470', ORANGE, 3); route('M246 300 C 250 340 250 400 228 470', ORANGE, 3);
    // cortex
    [[170, 478], [230, 478]].forEach(function (c) { svg.appendChild(sv('path', { d: 'M' + (c[0] - 26) + ' ' + c[1] + ' q 26 22 52 0', fill: 'none', stroke: '#d6dde6', 'stroke-width': 2 })); });
    txt('Optic nerves', 200, 140, { s: 10 }); txt('Chiasm', 200, 222, { s: 10 }); txt('Optic tracts', 200, 270, { s: 10 }); txt('Temporal (Meyer’s loop)', 70, 412, { s: 9.5 }); txt('Temporal (Meyer’s loop)', 330, 412, { s: 9.5 });
    txt('Parietal', 132, 384, { s: 9.5 }); txt('Parietal', 268, 384, { s: 9.5 }); txt('Occipital cortex', 200, 500, { s: 10 });
    // lesion sites
    SITES.forEach(function (s) {
      var g = sv('g', { 'class': 'site', tabindex: '0', role: 'button', 'aria-label': LES[s[0]].n });
      var hit = showLesion && lesion === s[0];
      g.appendChild(sv('circle', { cx: s[1], cy: s[2], r: 14, fill: 'transparent' }));
      g.appendChild(sv('circle', { cx: s[1], cy: s[2], r: hit ? 10 : 7, fill: hit ? RED : 'rgba(255,255,255,.14)', stroke: hit ? '#fff' : '#cfd8e3', 'stroke-width': hit ? 2.5 : 1.2 }));
      if (hit) { svg.appendChild(sv('path', { d: 'M' + (s[1] - 6) + ' ' + (s[2] - 6) + ' l12 12 m0 -12 l-12 12', stroke: '#fff', 'stroke-width': 2.4 })); }
      g.onclick = function () { onSite(s[0]); }; g.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSite(s[0]); } };
      svg.insertBefore(g, null);
    });
  }
  function drawField(cv, eye, lesion, teach) {
    var x = cv.getContext('2d'), S = cv.width, c = S / 2, R = S / 2 - 6, img = x.createImageData(S, S), d = img.data, L = lesion ? LES[lesion] : null;
    for (var py = 0; py < S; py++) for (var px = 0; px < S; px++) {
      var fx = (px - c) / R, fy = (c - py) / R, r = Math.hypot(fx, fy), k = (py * S + px) * 4;
      if (r > 1) { d[k + 3] = 0; continue; }
      var col = teach ? (fx > 0 ? [205, 228, 255] : [255, 229, 200]) : [236, 240, 245];
      var den = L ? L.d(eye, fx, fy, r) : 0; if (den) { var g = 1 - den; col = [30 + (col[0] - 30) * g, 34 + (col[1] - 34) * g, 40 + (col[2] - 40) * g]; }
      d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    x.strokeStyle = '#8a96a3'; x.lineWidth = 1; x.beginPath(); x.arc(c, c, R, 0, 6.283); x.moveTo(c - R, c); x.lineTo(c + R, c); x.moveTo(c, c - R); x.lineTo(c, c + R); x.stroke();
    x.fillStyle = '#1D4E89'; x.beginPath(); x.arc(c, c, 2.5, 0, 6.283); x.fill();
    // blind spot: temporal to fixation
    var bs = eye === 'R' ? 1 : -1; x.fillStyle = 'rgba(40,40,40,.7)'; x.beginPath(); x.ellipse(c + bs * R * 0.5, c + R * 0.05, R * 0.06, R * 0.08, 0, 0, 6.283); x.fill();
    x.fillStyle = '#5f6b7a'; x.font = '11px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText(eye === 'L' ? 'temporal' : 'nasal', c - R * 0.62, cv.height - 2); x.fillText(eye === 'L' ? 'nasal' : 'temporal', c + R * 0.62, cv.height - 2);
  }

  function fields(root) {
    css(); root.classList.add('pw');
    var st = { mode: 'explore', les: 'ch', teach: true, quiz: null, score: [0, 0] };
    var tabs = el('div', { 'class': 'pw-tabs' }); root.appendChild(tabs);
    var wrap = el('div', { 'class': 'pw-wrap' }); root.appendChild(wrap);
    var left = el('div'); wrap.appendChild(left);
    var svg = sv('svg', { 'class': 'pw-map', viewBox: '0 0 400 520', role: 'img', 'aria-label': 'Visual pathway seen from above, with lesion sites to tap' }); left.appendChild(svg);
    left.appendChild(el('p', { 'class': 'pw-meta' }, 'Seen from above, with the patient looking up the page. Tap a white dot to place a lesion there.'));
    var pan = el('div', { 'class': 'pw-panel' }); wrap.appendChild(pan);
    var modes = {};
    [['explore', 'Explore: tap a lesion'], ['quiz', 'Spot the lesion']].forEach(function (m) { var b = btn(m[1], function () { st.mode = m[0]; if (m[0] === 'quiz' && !st.quiz) newQ(); draw(); }); tabs.appendChild(b); modes[m[0]] = b; });
    function newQ() { st.quiz = { les: pick(Object.keys(LES), st.quiz && st.quiz.les), ans: null }; }
    function site(id) { if (st.mode === 'explore') { st.les = id; } else if (!st.quiz.ans) { st.quiz.ans = id; st.score[1]++; if (id === st.quiz.les) st.score[0]++; } draw(); }
    function draw() {
      for (var k in modes) modes[k].setAttribute('aria-pressed', k === st.mode ? 'true' : 'false');
      var Q = st.quiz, les = st.mode === 'explore' ? st.les : Q.les, reveal = st.mode === 'explore' || !!Q.ans;
      fieldMap(svg, st.teach, les, reveal, site);
      pan.innerHTML = '';
      var r0 = el('div', { 'class': 'pw-row' }); r0.appendChild(btn('Teaching colours', function () { st.teach = !st.teach; draw(); }, st.teach)); pan.appendChild(r0);
      if (st.teach) pan.appendChild(el('p', { 'class': 'pw-meta' }, '<span style="color:' + BLUE + '">■</span> Blue fibres carry the <b>right half</b> of the field (they come from the left half of each retina and end in the left brain). <span style="color:' + ORANGE + '">■</span> Orange fibres carry the <b>left half</b>. Nasal fibres cross at the chiasm; temporal fibres do not.'));
      var fl = el('div', { 'class': 'pw-fields' });
      ['L', 'R'].forEach(function (e) { var f = el('figure'); var cv = el('canvas', { width: '170', height: '178' }); f.appendChild(cv); f.appendChild(el('figcaption', null, e === 'L' ? 'Left eye field' : 'Right eye field')); fl.appendChild(f); drawField(cv, e, les, st.teach); });
      pan.appendChild(el('div', { 'class': 'pw-h' }, st.mode === 'explore' ? 'Fields (as the patient sees them)' : 'This patient’s fields'));
      pan.appendChild(fl);
      if (st.mode === 'explore') { var L = LES[st.les]; pan.appendChild(el('div', { 'class': 'pw-fb info' }, '<b>' + L.n + '.</b> ' + L.f + '<br>' + L.x)); }
      else {
        if (!Q.ans) pan.appendChild(el('div', { 'class': 'pw-fb info' }, 'Where is the lesion? Look at which half of the field is lost, whether it respects the vertical midline, whether one eye or both are affected, and whether the two eyes match. Then tap the site on the pathway.'));
        else { var ok = Q.ans === Q.les, A = LES[Q.les]; pan.appendChild(el('div', { 'class': 'pw-fb ' + (ok ? 'ok' : 'no') }, (ok ? '<b>Correct.</b> ' : '<b>Not quite.</b> You chose the ' + LES[Q.ans].n.toLowerCase() + '. ') + 'The lesion is in the <b>' + A.n.toLowerCase() + '</b> (red cross). ' + A.f + ' ' + A.x)); }
        pan.appendChild(el('p', { 'class': 'pw-meta' }, 'Score: ' + st.score[0] + ' of ' + st.score[1]));
        pan.appendChild(btn('Next patient', function () { newQ(); draw(); }, null, 'pri'));
      }
      pan.appendChild(el('p', { 'class': 'pw-meta' }, 'Rules: one eye only = in front of the chiasm. Both temporal halves = chiasm. The same half in both eyes (homonymous) = behind the chiasm; the more alike the two eyes, the further back the lesion. Teaching model, not drawn to scale.'));
    }
    draw();
  }

  /* =========================== pupils =========================== */
  var PL = {
    none: { n: 'No lesion', a: { R: 1, L: 1 }, x: 'Both pupils are equal and react briskly to light (direct and consensual) and to near.' },
    onR: { n: 'Right optic nerve', a: { R: 0.35, L: 1 }, x: 'Right relative afferent pupillary defect (RAPD). The pupils are equal in size, because both are driven by the shared signal; when the light swings to the right eye, both pupils dilate.' },
    onL: { n: 'Left optic nerve', a: { R: 1, L: 0.35 }, x: 'Left RAPD. Equal pupils; both dilate when the light reaches the left eye.' },
    tR: { n: 'Right optic tract', a: { R: 0.95, L: 0.75 }, x: 'A small RAPD in the LEFT eye (the eye that loses its larger temporal field), with a left homonymous hemianopia.' },
    mb: { n: 'Dorsal midbrain (pretectal)', a: { R: 1, L: 1 }, mid: true, x: 'Light-near dissociation: pupils react poorly to light but well to near (Parinaud syndrome, also Argyll Robertson pupils in neurosyphilis). Look for upgaze palsy, lid retraction and convergence–retraction nystagmus.' },
    c3: { n: 'Right third nerve', a: { R: 1, L: 1 }, sph: { R: 0.1 }, near: { R: 0.1 }, ptR: 'big', x: 'Right pupil large and poorly reactive to light and near, with ptosis and the eye down and out. The anisocoria is greater in bright light. A painful pupil-involving third nerve palsy is a posterior communicating artery aneurysm until proved otherwise.' },
    adie: { n: 'Right ciliary ganglion (Adie tonic pupil)', a: { R: 1, L: 1 }, sph: { R: 0.12 }, near: { R: 0.65 }, tonic: 'R', x: 'Right pupil large, with little reaction to light but a slow, sustained (tonic) reaction to near and slow redilation. Anisocoria greater in light. Dilute pilocarpine 0.1% constricts it (denervation supersensitivity). Benign; often a young woman with reduced tendon reflexes.' },
    h1: { n: 'Right sympathetic, first neuron (brainstem or cord)', a: { R: 1, L: 1 }, dil: { R: 0.5 }, ptR: 'small', x: 'Right Horner syndrome: small right pupil, mild ptosis, anisocoria greater in the dark (dilation lag). First-order: stroke (lateral medulla), demyelination, syrinx; anhidrosis of the whole side.' },
    h2: { n: 'Right sympathetic, second neuron (chest and neck)', a: { R: 1, L: 1 }, dil: { R: 0.5 }, ptR: 'small', x: 'Right Horner syndrome. Second-order (preganglionic): apical lung tumour (Pancoast), neck surgery or trauma; anhidrosis of the face.' },
    h3: { n: 'Right sympathetic, third neuron (along the carotid)', a: { R: 1, L: 1 }, dil: { R: 0.5 }, ptR: 'small', x: 'Right Horner syndrome. Third-order (postganglionic): carotid artery dissection (painful, urgent), cavernous sinus, cluster headache; little or no anhidrosis.' },
    drop: { n: 'Right iris: dilating drops', a: { R: 1, L: 1 }, sph: { R: 0 }, near: { R: 0 }, x: 'A widely dilated right pupil that does not react to light or near, with no ptosis and normal eye movements. 1% pilocarpine does not constrict it: pharmacological blockade (for example a scopolamine patch or a plant). Not a third nerve palsy.' }
  };
  var PSITES = [['onL', 128, 140], ['onR', 272, 140], ['tR', 240, 226], ['mb', 200, 286], ['c3', 262, 330], ['adie', 300, 116], ['drop', 318, 62], ['h1', 330, 376], ['h2', 350, 290], ['h3', 344, 196]];
  function pupilMap(svg, teach, les, show, onSite) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.appendChild(sv('rect', { x: 0, y: 0, width: 400, height: 440, fill: '#0f141b' }));
    function txt(t, x, y, o) { o = o || {}; var e = sv('text', { x: x, y: y, fill: o.c || '#c9d3df', 'font-size': o.s || 10.5, 'font-family': 'system-ui,sans-serif', 'text-anchor': o.a || 'middle', 'font-weight': o.b ? 700 : 400 }); e.textContent = t; svg.appendChild(e); }
    function path(d, col, w, dash) { var a = { d: d, fill: 'none', stroke: teach ? col : '#8a96a3', 'stroke-width': w || 3, 'stroke-linecap': 'round', opacity: teach ? 0.95 : 0.6 }; if (dash) a['stroke-dasharray'] = dash; svg.appendChild(sv('path', a)); }
    [['L', 120], ['R', 280]].forEach(function (q) { svg.appendChild(sv('circle', { cx: q[1], cy: 62, r: 30, fill: '#e9e4da', stroke: '#8a96a3', 'stroke-width': 1.5 })); svg.appendChild(sv('circle', { cx: q[1], cy: 34, r: 9, fill: '#3b2a1c' })); txt(q[0] === 'L' ? 'Left eye' : 'Right eye', q[1], 108, { b: 1 }); });
    var AFF = '#ffd54f', PARA = '#4fc3f7', SYM = '#ef9a9a';
    // afferent: optic nerves, chiasm, tracts, to the pretectal nuclei
    path('M120 90 C 140 150 180 190 200 200 C 220 210 238 228 244 250 C 238 268 222 280 214 286', AFF); path('M280 90 C 260 150 220 190 200 200 C 180 210 162 228 156 250 C 162 268 178 280 186 286', AFF);
    // pretectal to both Edinger–Westphal nuclei
    path('M186 286 C 192 300 196 304 200 308', AFF, 2); path('M214 286 C 208 300 204 304 200 308', AFF, 2);
    svg.appendChild(sv('ellipse', { cx: 200, cy: 314, rx: 26, ry: 9, fill: teach ? PARA : '#8a96a3', opacity: 0.85 })); txt('Edinger–Westphal', 200, 334, { s: 9.5 });
    txt('Pretectal', 150, 290, { s: 9.5 }); txt('Midbrain', 200, 352, { s: 9.5 });
    // efferent parasympathetic: third nerves to the ciliary ganglia and the sphincters
    path('M214 316 C 260 320 290 250 300 130 L 296 92', PARA); path('M186 316 C 140 320 110 250 100 130 L 104 92', PARA);
    [[300, 126], [100, 126]].forEach(function (g) { svg.appendChild(sv('circle', { cx: g[0], cy: g[1], r: 5, fill: teach ? PARA : '#8a96a3' })); }); txt('Ciliary ganglion', 340, 128, { s: 9 }); txt('Third nerve', 280, 360, { s: 9.5 });
    // sympathetic (right side): hypothalamus -> cord C8–T2 -> superior cervical ganglion -> along the carotid -> dilator
    path('M318 410 L 362 410 C 372 380 372 330 360 300 C 352 270 350 240 344 200 C 340 160 330 100 306 70', SYM, 2.6, '6 4');
    txt('Sympathetic chain (right side): hypothalamus → cord → lung apex → neck → carotid → dilator', 200, 432, { s: 9 });
    txt('Afferent (yellow)', 10, 368, { s: 9.5, a: 'start', c: teach ? AFF : '#c9d3df' }); txt('Parasympathetic (blue)', 10, 382, { s: 9.5, a: 'start', c: teach ? PARA : '#c9d3df' }); txt('Sympathetic (pink)', 10, 396, { s: 9.5, a: 'start', c: teach ? SYM : '#c9d3df' });
    PSITES.forEach(function (s) {
      var g = sv('g', { 'class': 'site', tabindex: '0', role: 'button', 'aria-label': PL[s[0]].n }), hit = show && les === s[0];
      g.appendChild(sv('circle', { cx: s[1], cy: s[2], r: 14, fill: 'transparent' }));
      g.appendChild(sv('circle', { cx: s[1], cy: s[2], r: hit ? 10 : 7, fill: hit ? RED : 'rgba(255,255,255,.14)', stroke: hit ? '#fff' : '#cfd8e3', 'stroke-width': hit ? 2.5 : 1.2 }));
      g.onclick = function () { onSite(s[0]); }; g.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSite(s[0]); } };
      svg.appendChild(g);
      if (hit) svg.appendChild(sv('path', { d: 'M' + (s[1] - 6) + ' ' + (s[2] - 6) + ' l12 12 m0 -12 l-12 12', stroke: '#fff', 'stroke-width': 2.4, 'pointer-events': 'none' }));
    });
  }
  /* pupil sizes in mm for one lesion and one test condition */
  function pupils(les, cond, torch, t) {
    var P = PL[les], out = {};
    var room = cond === 'dark' ? 0 : cond === 'bright' ? 0.75 : 0.35;
    var aff = 0; if (cond === 'torch') aff = 0.3 + 0.65 * (P.a[torch] || 0); else aff = room * ((P.a.R + P.a.L) / 2);
    if (P.mid) aff *= 0.2;
    ['R', 'L'].forEach(function (e) {
      var sph = P.sph && P.sph[e] != null ? P.sph[e] : 1, nr = P.near && P.near[e] != null ? P.near[e] : 1, dil = P.dil && P.dil[e] != null ? P.dil[e] : 1;
      var maxd = 2.4 + 4.8 * dil, drive = aff * sph; if (cond === 'near') drive = Math.max(room * sph * (P.mid ? 0.2 : 1), 0.7 * nr);
      if (P.tonic === e && cond === 'near') drive *= Math.min(1, (t || 0) / 3);
      out[e] = maxd - (maxd - 1.8) * Math.min(1, drive);
    });
    return out;
  }
  function drawPupils(cv, les, cond, torch, t, ptR) {
    var x = cv.getContext('2d'), W = cv.width, H = cv.height, P = pupils(les, cond, torch, t);
    x.fillStyle = cond === 'dark' ? '#1a1712' : '#d9b394'; x.fillRect(0, 0, W, H);
    [['R', W * 0.28], ['L', W * 0.72]].forEach(function (q) {
      var e = q[0], cx = q[1], cy = H * 0.5, pt = (e === 'R' && ptR === 'big') ? 22 : (e === 'R' && ptR === 'small') ? 7 : 0;
      x.fillStyle = '#f6f2ec'; x.beginPath(); x.ellipse(cx, cy, 70, 34, 0, 0, 6.283); x.fill();
      x.save(); x.beginPath(); x.ellipse(cx, cy, 70, 34, 0, 0, 6.283); x.clip();
      x.fillStyle = '#6a4426'; x.beginPath(); x.arc(cx, cy, 28, 0, 6.283); x.fill();
      x.fillStyle = '#070707'; x.beginPath(); x.arc(cx, cy, P[e] * 3.4, 0, 6.283); x.fill();
      x.fillStyle = cond === 'dark' ? 'rgba(10,8,5,.55)' : 'rgba(0,0,0,0)'; x.fillRect(cx - 80, cy - 40, 160, 80);
      x.fillStyle = '#c99272'; x.fillRect(cx - 80, cy - 46, 160, 12 + pt); x.restore();
      x.strokeStyle = '#6b3f2a'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy, 70, 34, 0, 0, 6.283); x.stroke();
      x.fillStyle = cond === 'dark' ? '#cfd8e3' : '#1b2a3a'; x.font = 'bold 12px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText((e === 'R' ? 'Right eye ' : 'Left eye ') + P[e].toFixed(1) + ' mm', cx, H - 10);
      if (cond === 'torch' && torch === e) { x.fillStyle = 'rgba(255,240,170,.35)'; x.beginPath(); x.arc(cx, cy - 2, 44, 0, 6.283); x.fill(); x.fillStyle = '#ffe08a'; x.beginPath(); x.arc(cx + 40, cy - 38, 7, 0, 6.283); x.fill(); }
    });
    x.fillStyle = cond === 'dark' ? '#cfd8e3' : '#33414f'; x.font = '12px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText('As you face the patient', W / 2, 16);
    return P;
  }
  function pupilsSim(root) {
    css(); root.classList.add('pw');
    var st = { mode: 'explore', les: 'onR', teach: true, cond: 'room', torch: 'R', swing: false, t: 0, quiz: null, score: [0, 0] };
    var tabs = el('div', { 'class': 'pw-tabs' }); root.appendChild(tabs);
    var wrap = el('div', { 'class': 'pw-wrap' }); root.appendChild(wrap);
    var left = el('div'); wrap.appendChild(left);
    var svg = sv('svg', { 'class': 'pw-map', viewBox: '0 0 400 440', role: 'img', 'aria-label': 'Pupil pathways seen from above, with lesion sites to tap' }); left.appendChild(svg);
    left.appendChild(el('p', { 'class': 'pw-meta' }, 'Seen from above. Tap a white dot to place a lesion there.'));
    var pan = el('div', { 'class': 'pw-panel' }); wrap.appendChild(pan);
    var cv = el('canvas', { width: '440', height: '150', 'aria-label': 'The patient’s pupils' });
    var modes = {};
    [['explore', 'Explore: tap a lesion'], ['quiz', 'Spot the lesion']].forEach(function (m) { var b = btn(m[1], function () { st.mode = m[0]; if (m[0] === 'quiz' && !st.quiz) newQ(); st.cond = 'room'; st.swing = false; draw(); }); tabs.appendChild(b); modes[m[0]] = b; });
    function newQ() { st.quiz = { les: pick(Object.keys(PL).filter(function (k) { return k !== 'none'; }), st.quiz && st.quiz.les), ans: null }; }
    function lesNow() { return st.mode === 'explore' ? st.les : st.quiz.les; }
    function site(id) { if (st.mode === 'explore') st.les = id; else if (!st.quiz.ans) { st.quiz.ans = id; st.score[1]++; if (id === st.quiz.les) st.score[0]++; } draw(); }
    var raf = 0, t0 = 0;
    function anim(ts) { if (!root.isConnected) return; if (!t0) t0 = ts; st.t = (ts - t0) / 1000;
      if (st.swing) { var ph = Math.floor(st.t / 2) % 2; st.torch = ph ? 'L' : 'R'; }
      var P = drawPupils(cv, lesNow(), st.cond, st.torch, st.t, ptosis());
      if (st.swing || (st.cond === 'near' && st.t < 4)) raf = requestAnimationFrame(anim); else raf = 0; }
    function ptosis() { var p = PL[lesNow()]; return p.ptR; }
    function setCond(c, torch) { st.cond = c; st.swing = false; if (torch) st.torch = torch; t0 = 0; st.t = 0; draw(); }
    function draw() {
      for (var k in modes) modes[k].setAttribute('aria-pressed', k === st.mode ? 'true' : 'false');
      var Q = st.quiz, les = lesNow(), reveal = st.mode === 'explore' || !!Q.ans;
      pupilMap(svg, st.teach, les, reveal, site);
      pan.innerHTML = '';
      var r0 = el('div', { 'class': 'pw-row' }); r0.appendChild(btn('Teaching colours', function () { st.teach = !st.teach; draw(); }, st.teach)); pan.appendChild(r0);
      pan.appendChild(cv);
      var r1 = el('div', { 'class': 'pw-row' }); r1.appendChild(el('label', null, 'Test'));
      [['room', 'Room light'], ['dark', 'Dark'], ['bright', 'Bright light'], ['near', 'Near target']].forEach(function (c) { r1.appendChild(btn(c[1], function () { setCond(c[0]); }, st.cond === c[0] && !st.swing)); });
      pan.appendChild(r1);
      var r2 = el('div', { 'class': 'pw-row' }); r2.appendChild(el('label', null, 'Torch'));
      r2.appendChild(btn('On the right eye', function () { setCond('torch', 'R'); }, st.cond === 'torch' && !st.swing && st.torch === 'R'));
      r2.appendChild(btn('On the left eye', function () { setCond('torch', 'L'); }, st.cond === 'torch' && !st.swing && st.torch === 'L'));
      r2.appendChild(btn('Swing between them', function () { st.cond = 'torch'; st.swing = true; t0 = 0; draw(); }, st.swing));
      pan.appendChild(r2);
      var P = pupils(les, 'room'), Pd = pupils(les, 'dark'), Pb = pupils(les, 'bright');
      var ad = Math.abs(Pd.R - Pd.L), ab = Math.abs(Pb.R - Pb.L);
      if (st.teach && reveal) pan.appendChild(el('p', { 'class': 'pw-meta' }, 'Anisocoria in the dark ' + ad.toFixed(1) + ' mm, in bright light ' + ab.toFixed(1) + ' mm' + (ad > 0.4 || ab > 0.4 ? (ad > ab ? ': greater in the dark, so the <b>small</b> pupil is the abnormal one (weak dilator).' : ': greater in the light, so the <b>large</b> pupil is the abnormal one (weak sphincter).') : '.')));
      if (st.mode === 'explore') pan.appendChild(el('div', { 'class': 'pw-fb info' }, '<b>' + PL[les].n + '.</b> ' + PL[les].x));
      else {
        if (!Q.ans) pan.appendChild(el('div', { 'class': 'pw-fb info' }, 'Examine the pupils: compare them in the dark and in bright light, swing the torch, and test near. Then tap where you think the lesion is.'));
        else { var ok = Q.ans === Q.les; pan.appendChild(el('div', { 'class': 'pw-fb ' + (ok ? 'ok' : 'no') }, (ok ? '<b>Correct.</b> ' : '<b>Not quite.</b> You chose: ' + PL[Q.ans].n.toLowerCase() + '. ') + 'The lesion: <b>' + PL[Q.les].n.toLowerCase() + '</b> (red cross). ' + PL[Q.les].x)); }
        pan.appendChild(el('p', { 'class': 'pw-meta' }, 'Score: ' + st.score[0] + ' of ' + st.score[1]));
        pan.appendChild(btn('Next patient', function () { newQ(); st.cond = 'room'; st.swing = false; draw(); }, null, 'pri'));
      }
      pan.appendChild(el('p', { 'class': 'pw-meta' }, 'Rules: an afferent lesion never makes the pupils unequal; it shows only on the swinging torch (RAPD). Unequal pupils mean an efferent problem: more unequal in the dark = Horner (small pupil abnormal); more unequal in the light = third nerve, Adie or drops (large pupil abnormal). Teaching model; sizes are illustrative.'));
      t0 = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(anim);
    }
    draw();
  }
  return { fields: fields, pupils: pupilsSim, _LES: LES, _PL: PL, _pupils: pupils };
})();
if (typeof module !== 'undefined') module.exports = PATHW;
