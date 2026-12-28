/* Family Eye Health: language switch, ?age= links and the family planner. Months here must agree with AGES in _dev/tools/build_family_eyes.py */
(function () {
  'use strict';
  var root = document.documentElement, KEY = 'fe-family-v1', L = ['en', 'hi', 'gu'];
  function $(i) { return document.getElementById(i); }
  function all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function lang() { var l = root.getAttribute('data-sl'); return l === 'hi' || l === 'gu' ? l : 'en'; }
  function t(a) { return a[L.indexOf(lang())]; }

  /* text: English, Hindi, Gujarati */
  var TX = {
    month: ['Month', 'महीना', 'મહિનો'], year: ['Year', 'साल', 'વર્ષ'], never: ['Never / not sure', 'नहीं / याद नहीं', 'નહીં / યાદ નથી'],
    person: ['Family member', 'परिवार के सदस्य', 'પરિવારના સભ્ય'], remove: ['Remove', 'हटाएँ', 'કાઢો'],
    needBorn: ['Please choose the month and year of birth.', 'कृपया जन्म का महीना और साल चुनें।', 'કૃપા કરી જન્મનો મહિનો અને વર્ષ પસંદ કરો.'],
    future: ['That date is in the future. Please check it.', 'यह तारीख आगे की है। कृपया जाँच लें।', 'આ તારીખ ભવિષ્યની છે. કૃપા કરી ચકાસો.'],
    beforeBirth: ['The last check is before the birth date. Please check the dates.', 'पिछली जाँच जन्म से पहले की है। कृपया तारीखें जाँच लें।', 'છેલ્લી તપાસ જન્મ પહેલાંની છે. કૃપા કરી તારીખો ચકાસો.'],
    lastMonth: ['Please choose the month of the last check too.', 'कृपया पिछली जाँच का महीना भी चुनें।', 'કૃપા કરી છેલ્લી તપાસનો મહિનો પણ પસંદ કરો.'],
    clear: ['Press again to clear the whole plan', 'पूरी योजना मिटाने के लिए फिर दबाएँ', 'આખી યોજના ભૂંસવા ફરી દબાવો'],
    now: ['Due now', 'अभी करानी है', 'હમણાં કરાવવાની છે'], by: ['Next check by {m}', 'अगली जाँच {m} तक', 'આગલી તપાસ {m} સુધીમાં'], own: ['On the date your eye doctor gave', 'आँख के डॉक्टर की दी हुई तारीख पर', 'આંખના ડૉક્ટરે આપેલી તારીખે'],
    title: ['Our family eye check plan', 'हमारे परिवार की आँखों की जाँच की योजना', 'અમારા પરિવારની આંખની તપાસની યોજના'],
    foot: ['Sadbhaav Eye & Dental Clinic, Motera, Ahmedabad. +91 70169 12180. A date from your own doctor always comes first.', 'Sadbhaav Eye & Dental Clinic, मोटेरा, अहमदाबाद। +91 70169 12180। आपके डॉक्टर की दी हुई तारीख हमेशा पहले मानें।', 'Sadbhaav Eye & Dental Clinic, મોટેરા, અમદાવાદ. +91 70169 12180. તમારા ડૉક્ટરે આપેલી તારીખ હંમેશાં પહેલાં માનો.']
  };
  var WHY = {
    preterm: ['Born early or small: the retina (ROP) check is due within 4 weeks of birth, or at 2 to 3 weeks for the smallest babies. If it has not been done, see an eye doctor now.', 'समय से पहले या कम वज़न का जन्म: रेटिना (ROP) की जाँच जन्म के 4 सप्ताह के भीतर, और सबसे छोटे शिशुओं में 2 से 3 सप्ताह पर होनी चाहिए। न हुई हो तो अभी आँख के डॉक्टर को दिखाएँ।', 'વહેલો કે ઓછા વજનનો જન્મ: રેટિના (ROP)ની તપાસ જન્મના 4 અઠવાડિયાંની અંદર, અને સૌથી નાનાં બાળકોમાં 2થી 3 અઠવાડિયે થવી જોઈએ. ન થઈ હોય તો હમણાં જ આંખના ડૉક્ટરને બતાવો.'],
    baby: ['One check by an eye doctor before the third birthday. Ask the baby\'s doctor whether the red reflex test was done at birth.', 'तीसरे जन्मदिन से पहले आँख के डॉक्टर से एक जाँच। शिशु के डॉक्टर से पूछें कि जन्म के समय रेड रिफ्लेक्स जाँच हुई थी या नहीं।', 'ત્રીજા જન્મદિવસ પહેલાં આંખના ડૉક્ટર પાસે એક તપાસ. જન્મ વખતે રેડ રિફ્લેક્સ તપાસ થઈ હતી કે નહીં તે બાળકના ડૉક્ટરને પૂછો.'],
    toThree: ['The next one is the first full examination, between 3 and 5 years, before school if possible.', 'अगली जाँच पहली पूरी जाँच है, 3 से 5 साल के बीच, हो सके तो स्कूल से पहले।', 'આગલી તપાસ એ પહેલી પૂરી તપાસ છે, 3થી 5 વર્ષની વચ્ચે, બને તો શાળા પહેલાં.'],
    preschool: ['First full eye examination, even if nothing seems wrong.', 'आँखों की पहली पूरी जाँच, भले ही सब ठीक लगे।', 'આંખની પહેલી પૂરી તપાસ, ભલે બધું બરાબર લાગે.'],
    toFive: ['After the first full examination, checks are yearly from the age of 5.', 'पहली पूरी जाँच के बाद, 5 साल की उम्र से हर साल जाँच।', 'પહેલી પૂરી તપાસ પછી, 5 વર્ષની ઉંમરથી દર વર્ષે તપાસ.'],
    school: ['An eye check every year in the school years.', 'स्कूल के सालों में हर साल आँखों की जाँच।', 'શાળાનાં વર્ષોમાં દર વર્ષે આંખની તપાસ.'],
    young: ['About every 2 years.', 'लगभग हर 2 साल में।', 'આશરે દર 2 વર્ષે.'],
    forty: ['Every 1 to 2 years from 40, with eye pressure and optic nerve.', '40 से हर 1 से 2 साल में, आँख के दबाव और नस की जाँच के साथ।', '40થી દર 1થી 2 વર્ષે, આંખના દબાણ અને નસની તપાસ સાથે.'],
    at40: ['A full examination is due at 40, with eye pressure and optic nerve.', '40 की उम्र में पूरी जाँच, आँख के दबाव और नस की जाँच के साथ।', '40 વર્ષે પૂરી તપાસ, આંખના દબાણ અને નસની તપાસ સાથે.'],
    senior: ['A full examination every year from 60.', '60 से हर साल पूरी जाँच।', '60થી દર વર્ષે પૂરી તપાસ.'],
    dm: ['Diabetes: a retina check every year. With type 1, the first is due within 5 years of diagnosis.', 'डायबिटीज़: हर साल रेटिना की जाँच। टाइप 1 में पहली जाँच बीमारी का पता चलने के 5 साल के भीतर।', 'ડાયાબિટીસ: દર વર્ષે રેટિનાની તપાસ. ટાઇપ 1માં પહેલી તપાસ નિદાનનાં 5 વર્ષની અંદર.'],
    gl40: ['Glaucoma in the family: every year from 40.', 'परिवार में काला मोतिया: 40 से हर साल।', 'પરિવારમાં ઝામર: 40થી દર વર્ષે.'],
    gl: ['Glaucoma in the family: tell the eye doctor and ask when yearly checks should start.', 'परिवार में काला मोतिया: आँख के डॉक्टर को बताएँ और पूछें कि हर साल की जाँच कब से हो।', 'પરિવારમાં ઝામર: આંખના ડૉક્ટરને કહો અને પૂછો કે દર વર્ષની તપાસ ક્યારથી કરાવવી.'],
    hm: ['High minus number: a retina check with drops every year.', 'ज़्यादा माइनस नंबर: हर साल बूँदें डालकर रेटिना की जाँच।', 'વધારે માઇનસ નંબર: દર વર્ષે ટીપાં નાખીને રેટિનાની તપાસ.'],
    sp3: ['Glasses under 3 years: a check every 6 months.', '3 साल से कम में चश्मा: हर 6 महीने में जाँच।', '3 વર્ષથી નાનામાં ચશ્માં: દર 6 મહિને તપાસ.'],
    sp: ['A child with glasses: every 6 to 12 months. This is the latest date.', 'चश्मा पहनने वाला बच्चा: हर 6 से 12 महीने में। यह आखिरी तारीख है।', 'ચશ્માં પહેરતું બાળક: દર 6થી 12 મહિને. આ છેલ્લી તારીખ છે.'],
    cl: ['Contact lenses: every year.', 'कॉन्टैक्ट लेंस: हर साल।', 'કૉન્ટેક્ટ લેન્સ: દર વર્ષે.'],
    rx: ['Steroid or hydroxychloroquine: ask the eye doctor for your own dates, as they depend on the dose and on how long you have taken it.', 'स्टेरॉयड या हाइड्रॉक्सीक्लोरोक्विन: अपनी तारीखें आँख के डॉक्टर से पूछें, क्योंकि ये खुराक और दवा के समय पर निर्भर हैं।', 'સ્ટેરૉઇડ કે હાઇડ્રોક્સીક્લોરોક્વિન: તમારી તારીખો આંખના ડૉક્ટરને પૂછો, કારણ કે તે ડોઝ અને દવાના સમય પર આધાર રાખે છે.'],
    ed: ['With an eye disease or after an operation, follow your own doctor\'s dates. If you have none, or missed one, go now.', 'आँख की बीमारी हो या ऑपरेशन हुआ हो तो अपने डॉक्टर की तारीखें मानें। तारीख न मिली हो या छूट गई हो तो अभी दिखाएँ।', 'આંખનો રોગ હોય કે ઓપરેશન થયું હોય તો તમારા ડૉક્ટરની તારીખો પાળો. તારીખ ન મળી હોય કે ચૂકી ગયા હો તો હમણાં બતાવો.']
  };

  /* all dates are counted in months: year * 12 + month (0 to 11) */
  function today() { var d = new Date(); return d.getFullYear() * 12 + d.getMonth(); }
  /* p: {b: birth, l: last check or null, r: [ticks]}. Returns {k: 'now' | 'by' | 'own', m: month, why: [keys]} */
  function plan(p, now) {
    var a = now - p.b, has = function (k) { return p.r.indexOf(k) >= 0; }, why = [], due, step, at = p.l === null ? null : p.l - p.b;
    if (has('ed')) return { k: 'own', why: ['ed'] };
    if (has('pt') && a < 6 && p.l === null) return { k: 'now', why: ['preterm'] };
    if (a < 36) {
      if (p.l === null) { due = p.b + 35; why.push('baby'); } else { due = p.b + 48; why.push('toThree'); }
    } else if (a < 60) {
      if (at === null || at < 36) { due = Math.max(now, p.b + 48); why.push('preschool'); } else { due = Math.max(p.b + 60, p.l + 12); why.push('toFive'); }
    } else {
      step = a < 216 ? 12 : a < 720 ? 24 : 12;
      why.push(a < 216 ? 'school' : a < 480 ? 'young' : a < 720 ? 'forty' : 'senior');
      due = p.l === null ? now : p.l + step;
      /* the examination at 40 must not be missed */
      if (p.l !== null && a < 480 && due > p.b + 480) { due = p.b + 480; why = ['at40']; }
      if (p.l !== null && a >= 480 && at < 480) { due = Math.min(due, p.b + 480); why = [a < 720 ? 'at40' : 'senior']; }
      /* yearly from 60 */
      if (p.l !== null && a >= 480 && a < 720) due = Math.min(due, Math.max(p.b + 720, p.l + 12));
    }
    function cap(n, k) { due = Math.min(due, p.l === null ? now : p.l + n); why.push(k); }
    if (has('dm')) cap(12, 'dm');
    if (has('gl')) { if (a >= 480) cap(12, 'gl40'); else why.push('gl'); }
    if (has('hm')) cap(12, 'hm');
    if (has('sp') && a < 216) { if (a < 36) cap(6, 'sp3'); else cap(12, 'sp'); }
    if (has('cl')) cap(12, 'cl');
    /* a yearly reason replaces the longer age rule, so that the lines never disagree */
    if ((why[0] === 'young' || why[0] === 'forty') && why.some(function (k) { return ['dm', 'hm', 'cl', 'gl40'].indexOf(k) >= 0; })) why.shift();
    if (has('rx')) { if (p.l === null) due = now; why.push('rx'); }
    return { k: due <= now ? 'now' : 'by', m: due, why: why };
  }
  function name(m) {
    var d = new Date(Math.floor(m / 12), m % 12, 1);
    try { return d.toLocaleDateString({ en: 'en-GB', hi: 'hi-IN-u-nu-latn', gu: 'gu-IN-u-nu-latn' }[lang()], { month: 'long', year: 'numeric' }); } catch (e) { return (m % 12 + 1) + '/' + Math.floor(m / 12); }
  }
  window.FamilyEyes = { plan: plan };

  var people = [];
  function valid(p) { return p && typeof p.b === 'number' && (p.l === null || typeof p.l === 'number') && Array.isArray(p.r); }
  try { people = (JSON.parse(localStorage.getItem(KEY)) || []).filter(valid); } catch (e) { people = []; }
  function save() { try { if (people.length) localStorage.setItem(KEY, JSON.stringify(people)); else localStorage.removeItem(KEY); } catch (e) { /* private mode: the plan lasts until the page is closed */ } }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function draw() {
    var ul = $('fe-list'), now = today(); ul.textContent = '';
    people.forEach(function (p, i) {
      var r = plan(p, now), li = el('li'), top = el('div', 'fe-who'), rm = el('button', 'fe-rm', t(TX.remove)), who = p.n || t(TX.person) + ' ' + (i + 1);
      rm.type = 'button'; rm.setAttribute('aria-label', t(TX.remove) + ': ' + who);
      rm.addEventListener('click', function () { people.splice(i, 1); save(); draw(); $('fe-name').focus(); });
      top.appendChild(el('b', '', who)); top.appendChild(rm); li.appendChild(top);
      li.appendChild(el('span', 'fe-when' + (r.k === 'now' ? ' now' : ''), r.k === 'by' ? t(TX.by).replace('{m}', name(r.m)) : t(TX[r.k])));
      r.why.forEach(function (k) { li.appendChild(el('span', 'fe-why', t(WHY[k]))); });
      ul.appendChild(li);
    });
    $('fe-empty').hidden = people.length > 0; $('fe-acts').hidden = !people.length;
  }
  function fill() {
    var y = new Date().getFullYear();
    function opts(s, first, list) { var v = s.value; s.textContent = ''; s.appendChild(new Option(first, '')); list.forEach(function (o) { s.appendChild(new Option(o[0], o[1])); }); s.value = v; if (s.selectedIndex < 0) s.selectedIndex = 0; }
    var ms = [], i, yb = [], yl = [];
    for (i = 0; i < 12; i++) { ms.push([name(24000 + i).replace(/[\s,]*2000[\s,]*/, ''), String(i)]); }
    for (i = y; i > y - 110; i--) yb.push([String(i), String(i)]);
    for (i = y; i > y - 30; i--) yl.push([String(i), String(i)]);
    opts($('fe-bm'), t(TX.month), ms); opts($('fe-by'), t(TX.year), yb); opts($('fe-lm'), t(TX.month), ms); opts($('fe-ly'), t(TX.never), yl);
    $('fe-lm').disabled = !$('fe-ly').value;
  }
  function setLang(l) {
    root.setAttribute('data-sl', l); root.lang = l;
    try { localStorage.setItem('sg-lang', l); } catch (e) { /* private mode */ }
    paint();
  }
  function paint() {
    all('.fe-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === lang())); });
    $('fe-msg').textContent = ''; fill(); draw();
  }
  all('.fe-lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-l')); }); });

  $('fe-ly').addEventListener('change', function () { $('fe-lm').disabled = !this.value; if (!this.value) $('fe-lm').value = ''; });
  $('fe-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var bm = $('fe-bm').value, by = $('fe-by').value, lm = $('fe-lm').value, ly = $('fe-ly').value, now = today(), msg = $('fe-msg');
    var b = +by * 12 + +bm, l = ly ? +ly * 12 + +lm : null;
    if (!bm || !by) { msg.textContent = t(TX.needBorn); return; }
    if (ly && !lm) { msg.textContent = t(TX.lastMonth); return; }
    if (b > now || (l !== null && l > now)) { msg.textContent = t(TX.future); return; }
    if (l !== null && l < b) { msg.textContent = t(TX.beforeBirth); return; }
    msg.textContent = '';
    people.push({ n: $('fe-name').value.trim(), b: b, l: l, r: all('.fe-tick input:checked').map(function (c) { return c.value; }) });
    save(); this.reset(); $('fe-lm').disabled = true; draw();
  });
  var armed = 0;
  $('fe-clear').addEventListener('click', function () {
    var b = this, old = b.innerHTML;
    if (armed) { clearTimeout(armed); armed = 0; b.innerHTML = b.dataset.old; people = []; save(); draw(); return; }
    b.dataset.old = old; b.textContent = t(TX.clear); armed = setTimeout(function () { armed = 0; b.innerHTML = old; }, 5000);
  });
  $('fe-print').addEventListener('click', function () {
    var s = el('div', 'fe-sheet'); s.appendChild(el('h1', '', t(TX.title))); s.appendChild($('fe-list').cloneNode(true)); s.lastChild.removeAttribute('id'); s.appendChild(el('p', '', t(TX.foot)));
    document.body.appendChild(s); document.body.classList.add('fe-printing');
    function done() { document.body.classList.remove('fe-printing'); if (s.parentNode) s.parentNode.removeChild(s); window.removeEventListener('afterprint', done); }
    window.addEventListener('afterprint', done); window.print();
  });

  /* family-eye-health.html?age=60 marks the age that was asked for */
  var q = location.search.match(/[?&]age=(\d{1,3})/), id = location.hash.match(/^#age-\w+$/) ? location.hash.slice(1) : '';
  if (q) { var n = +q[1]; id = 'age-' + (n < 3 ? 'baby' : n < 5 ? 'preschool' : n < 8 ? 'school' : n < 18 ? 'teen' : n < 40 ? 'young' : n < 60 ? 'forty' : 'senior'); }
  if (id && $(id)) { $(id).classList.add('on'); if (q) $(id).scrollIntoView({ block: 'center' }); }
  $('fe-plan').hidden = false; paint();
})();
