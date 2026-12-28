/* Built by _dev/tools/build_bright_langs.py from kids-code.js and _dev/work/bright-kids/hi/code.txt. Do not edit here. */
/* Coding games for the Corner and the learning plan: steps in order, if-rules, bug hunts, loops, drawing with code,
   lamps (binary), sorting, secret letters, logic lamps and a small learning machine.
   Loaded after js/kids-lab.js and before js/kids-plan.js, which shows the games as tabs. */
window.KPCode = function (K) {
  "use strict";
  var B = window.BK, KIT = window.KPLab.kit, h = B.h, s = B.s, add = B.add, clear = B.clear, btn = B.btn, rnd = B.rnd, shuffle = B.shuffle, row = B.row, select = B.select, r = K.r, pickOf = K.pickOf;
  /* All wording is here. {0}, {1} are filled in by f(). The Gujarati and Hindi editions replace this block. */
  /* TX-START */
  var TX = {
    order: "क्रम से लगाओ", rule: "अगर ऐसा, तो वैसा", bug: "ग़लती ढूँढो", loop: "मोतियों के लूप", draw: "कोड से चित्र", lamps: "संख्या वाले लैंप", swap: "पट्टियाँ छाँटो", secret: "गुप्त अक्षर", gates: "तर्क के लैंप", fix: "कोड सुधारो", train: "मशीन को सिखाओ",
    i_robot: "विचार: प्रोग्राम यानी साफ़ आदेशों की सूची।", i_code: "विचार: कंप्यूटर की तरह कोड एक-एक लाइन पढ़ो।", i_order: "विचार: चरणों का क्रम ज़रूरी है।", i_rule: "विचार: कंप्यूटर पहले जाँचता है कि बात सच है या नहीं, फिर काम करता है।", i_bug: "विचार: हर प्रोग्रामर से ग़लती होती है। उसे ढूँढना एक हुनर है।", i_loop: "विचार: लूप एक हिस्से को दोहराता है, इसलिए उसे एक ही बार लिखना पड़ता है।", i_draw: "विचार: थोड़े से साफ़ आदेश पूरा चित्र बना सकते हैं।", i_lamps: "विचार: कंप्यूटर हर संख्या को सिर्फ़ चालू और बंद से रखता है।", i_swap: "विचार: अच्छा तरीक़ा वही काम कम चरणों में करता है।", i_secret: "विचार: नियम से संदेश छिपाया जा सकता है, और कमज़ोर नियम तोड़ा जा सकता है।", i_gates: "विचार: और, या, नहीं: हर कंप्यूटर इन्हीं तीन पर बना है।", i_fix: "विचार: कोड चलकर भी ग़लत हो सकता है। उसे क्या करना था, उससे मिलाओ।", i_train: "विचार: मशीन अपनी ग़लतियाँ थोड़ी-थोड़ी घटाकर सीखती है।",
    right: "सही। ", no: "फिर से देखो। ", check: "जाँचो",
    s_q: "चरणों को सही क्रम में छुओ: {0}", s_no: "अभी नहीं। पहले कुछ और होना चाहिए।", s_ok: "हाँ, यह क्रम ठीक है। एक चरण छूट जाए तो क्या होगा?", s_okm: "हो गया। अब चरण शुरू से एक बार और बोलो।",
    s_a: [["हाथ धोना", ["हाथ गीले करो", "साबुन मलो", "साबुन धो दो", "हाथ पोंछो"]], ["केला खाना", ["केला लो", "छिलका उतारो", "खाओ"]], ["जूते पहनना", ["मोज़े पहनो", "जूते पहनो", "फ़ीते बाँधो"]], ["पौधा उगता है", ["बीज मिट्टी में जाता है", "छोटा हरा अंकुर निकलता है", "पौधा लंबा होता है", "फूल खिलता है"]], ["चूज़ा निकलता है", ["मुर्ग़ी अंडा देती है", "मुर्ग़ी अंडे को गर्म रखती है", "चूज़ा खोल तोड़ता है", "चूज़ा चलने लगता है"]]],
    s_b: [["चिट्ठी भेजना", ["चिट्ठी लिखो", "लिफ़ाफ़े में रखो", "लिफ़ाफ़ा बंद करो", "डाक के डिब्बे में डालो"]], ["किसी बड़े के साथ नींबू पानी बनाना", ["नींबू के दो टुकड़े करो", "गिलास में रस निचोड़ो", "रस पर पानी डालो", "हिलाओ", "पियो"]], ["किसी बड़े के साथ सड़क पार करना", ["सड़क के किनारे रुको", "दोनों ओर देखो", "सड़क ख़ाली होने तक रुको", "चलकर पार करो"]], ["पुस्तकालय से किताब लेना", ["अलमारी में किताब ढूँढो", "उसे मेज़ पर ले जाओ", "अपने नाम पर लिखवाओ", "घर पर पढ़ो", "वापस कर आओ"]], ["रोबोट टोस्ट बनाता है", ["ब्रेड का पैकेट खोलो", "एक स्लाइस निकालो", "स्लाइस टोस्टर में रखो", "टोस्टर का हत्था दबाओ", "बाहर आने तक रुको", "टोस्ट पर मक्खन लगाओ"]]],
    s_c: [["कार्डों की क़तार में सबसे बड़ी संख्या ढूँढना", ["पहली संख्या को अब तक की सबसे बड़ी मानो", "अगला कार्ड देखो", "वह बड़ी हो तो अब वही सबसे बड़ी है", "कार्ड ख़त्म हों तो सबसे बड़ी संख्या बोलो"]], ["प्रोग्राम ठीक करना", ["चलाओ और देखो कि क्या ग़लत होता है", "पहला ग़लत चरण ढूँढो", "सिर्फ़ वही चरण बदलो", "फिर चलाकर जाँचो"]], ["47 + 38 हाथ से जोड़ना", ["इकाई जोड़ो: 7 + 8 = 15", "5 लिखो और 1 हासिल लो", "दहाई और हासिल का 1 जोड़ो: 4 + 3 + 1 = 8", "जवाब पढ़ो: 85"]], ["1 से 100 में छिपी संख्या जल्दी ढूँढना", ["बीच की संख्या 50 पूछो", "सुनो कि संख्या बड़ी है या छोटी", "जिस आधे में वह नहीं हो सकती उसे हटाओ", "बचे हुए में से बीच की संख्या पूछो"]]],
    s_d: ["4, 7 और 9 जोड़कर कुल छापो", "क्या शब्द उल्टा पढ़ने पर वही है?", "दोनों को भाग देने वाली सबसे बड़ी संख्या ढूँढो", "लिस्ट में सम संख्याएँ गिनो", "फ़ैक्टोरियल: 5 × 4 × 3 × 2 × 1"],
    f_q: "तुम कंप्यूटर बनो। नियम में आने वाले हर आकार को छुओ, फिर 'जाँचो' दबाओ।", f_if: "अगर {0}, तो छुओ।", f_and: "{0} और {1}", f_or: "{0} या {1}",
    f_c: ["वह लाल हो", "वह नीला हो", "वह हरा हो", "वह पीला हो"], f_s: ["वह गोला हो", "वह वर्ग हो", "वह त्रिभुज हो", "वह तारा हो"], f_z: ["वह बड़ा हो", "वह छोटा हो"],
    f_nc: ["वह लाल न हो", "वह नीला न हो", "वह हरा न हो", "वह पीला न हो"], f_ns: ["वह गोला न हो", "वह वर्ग न हो", "वह त्रिभुज न हो", "वह तारा न हो"],
    f_ln: ["लाल", "नीला", "हरा", "पीला"], f_ls: ["गोला", "वर्ग", "त्रिभुज", "तारा"], f_lz: ["बड़ा", "छोटा"], f_ok: "हर आकार सही है। कंप्यूटर भी ठीक यही करता।", f_no: "हरे घेरे वाले आकार नियम में आते हैं। हर एक के लिए नियम फिर से पढ़ो।",
    b_q: "इस प्रोग्राम को रोबोट को तारे तक पहुँचाना था, पर एक चरण ग़लत है। ग़लत चरण को छुओ।", b_run: "चलाओ", b_ok: "मिल गया! चरण {0} यह होना चाहिए: {1}।", b_no: "वह चरण ठीक है। 'चलाओ' दबाओ और देखो कि कहाँ ग़लत होता है।", b_step: "चरण {0}: {1}",
    l_q: "मोतियों की यह माला लूप से बनाओ।", l_unit: "ये मोती दोहराओ", l_times: "कितनी बार", l_after: "लूप के बाद जोड़ो", l_run: "माला बनाओ", l_empty: "मोती जोड़ने के लिए रंग छुओ।", l_ok: "हाँ! छोटे प्रोग्राम से {0} मोती।", l_long: "चल गया, पर लूप में ज़रूरत से ज़्यादा मोती हैं। दोहराया जाने वाला सबसे छोटा हिस्सा ढूँढो।", l_no: "अभी एक जैसी नहीं। दोनों मालाओं का एक-एक मोती मिलाओ।", l_target: "नक़ल करने की माला", l_made: "तुम्हारी माला", l_colour: ["लाल", "नीला", "हरा", "पीला"], l_less: "एक कम", l_more: "एक ज़्यादा", l_undo: "आख़िरी मोती हटाओ",
    d_q: "यह आकार कोड से बनाओ।", d_rep: "दोहराओ", d_times: "बार", d_fwd: "आगे चलो", d_turn: "दाएँ मुड़ो", d_deg: "{0} डिग्री", d_run: "बनाओ", d_help: "ये आदेश चलते हैं: forward 60, back 60, right 90, left 90, up, down, repeat 4 [ ... ]। up पेन उठाता है और down उसे वापस रखता है।", d_lab: "तुम्हारा प्रोग्राम", d_goal: "बनाने का आकार", d_mine: "तुम्हारा चित्र", d_ok: "बिलकुल वही! अब एक संख्या बदलो और देखो कि क्या होता है।", d_no: "अभी वही आकार नहीं, पर हर चित्र एक अच्छा प्रयोग है। एक चीज़ बदलकर फिर बनाओ।", d_word: "मुझे \"{0}\" आदेश नहीं पता।", d_num: "\"{0}\" के बाद संख्या चाहिए।", d_br: "[ या ] कोष्ठक छूट गया है।", d_long: "बहुत ज़्यादा चरण हो गए। छोटी संख्याएँ लो।", d_hint: "इशारा", d_hints: ["सारे मोड़ मिलकर 360 डिग्री होते हैं। 360 को कोनों की संख्या से भाग दो।", "तारे में पेन दो चक्कर घूमता है: 720 डिग्री, 5 कोनों में बाँटो।", "दोहराया जाने वाला हिस्सा ढूँढो। उसे repeat के अंदर एक ही बार लिखो।"], d_free: "कोई और चित्र भी चलेगा। आज़माओ: repeat 36 [ forward 60 right 170 ]।",
    n_q: "ऐसे लैंप जलाओ जिनका जोड़ {0} हो।", n_lamp: "लैंप {0}", n_sum: "अभी जल रहे: {0}", n_ok: "हाँ। बाइनरी में {0} को {1} लिखते हैं।", n_no: "तुम्हारे लैंप का जोड़ {0} है। सबसे बड़े लैंप से शुरू करो जो समा जाए।",
    w_q: "पट्टियों को छोटी से बड़ी के क्रम में लगाओ। अदला-बदली के लिए दो पट्टियाँ छुओ।", w_n: "अदला-बदली: {0}", w_ok: "{0} अदला-बदली में लग गईं। इससे कम में नहीं हो सकता।", w_many: "{0} अदला-बदली में लग गईं। {1} में हो सकता है। इशारा: हर बार एक पट्टी को उसकी आख़िरी जगह पर रखो।", w_bar: "पट्टी {0}, ऊँचाई {1}",
    e_q: "अंग्रेज़ी का हर अक्षर {0} जगह आगे खिसकाया गया है। शब्द क्या है?", e_q2: "अंग्रेज़ी का हर अक्षर बराबर जगह आगे खिसकाया गया है, पर कितनी, यह पता नहीं। शब्द क्या है?", e_try: "इतना पीछे खिसकाओ", e_in: "शब्द", e_ok: "हाँ, शब्द {0} है।", e_no: "शब्द {0} है। हर अक्षर को {1} पीछे खिसकाओ।", e_none: "शब्द लिखो।",
    g_q: "लैंप इस नियम से चलता है। स्विच की {0} स्थितियों में से कितनी में वह जलेगा? स्विच आज़माओ।", g_sw: "स्विच {0}: {1}", g_on: "चालू", g_off: "बंद", g_lon: "लैंप जल रहा है", g_loff: "लैंप बुझा है", g_why: "इनमें जलता है: {0}।", g_none: "किसी में नहीं",
    x_q: "एक लाइन ग़लत है। उसे छुओ। प्रोग्राम को यह करना है: {0}", x_fix: "ऐसा होना चाहिए: {0}", x_no: "हरी लाइन ग़लत थी। ",
    x: [["1 से 5 तक संख्याएँ छापना", "range आख़िरी संख्या से एक पहले रुक जाता है।"], ["तीन अंकों का औसत छापना", "भाग जोड़ से पहले होता है, इसलिए जोड़ को कोष्ठक चाहिए।"], ["लिस्ट का जोड़ निकालना", "हर चक्कर में जोड़ फिर 0 हो जाता है। उसे लूप से पहले एक ही बार लिखो।"], ["सम संख्या के लिए True कहना", "सम संख्या को 2 से भाग देने पर 0 बचता है।"], ["सबसे बड़ी संख्या ढूँढना, सब ऋणात्मक हों तब भी", "0 हर ऋणात्मक संख्या से बड़ा है। पहली संख्या से शुरू करो।"], ["लिस्ट की आख़िरी संख्या छापना", "गिनती 0 से शुरू होती है, इसलिए आख़िरी जगह लंबाई से 1 कम है।"], ["5 से 1 तक उल्टा गिनकर रुकना", "n बढ़ता जाता है, इसलिए लूप कभी ख़त्म नहीं होता।"], ["5 × 4 × 3 × 2 × 1 निकालना", "0 से गुणा करने पर सब 0 हो जाता है। रुकने के नियम को 1 देना चाहिए।"], ["क्रम से लगी लिस्ट में x ढूँढना", "जब एक ही संख्या बचे तो lo और hi बराबर होते हैं, और उसे भी जाँचना पड़ता है।"], ["सिर्फ़ admin और root को अंदर आने देना", "अकेला \"root\" हमेशा सच माना जाता है, इसलिए सब अंदर आ जाते हैं।"], ["हर बार नई लिस्ट देना", "Python शुरू की लिस्ट एक ही बार बनाता है, इसलिए पुरानी चीज़ें उसमें रह जाती हैं।"], ["नए डेटा पर मॉडल कितना अच्छा है यह नापना", "जिस डेटा से सीखा उसी पर जाँचा गया है। ऐसे डेटा पर जाँचो जो उसने कभी न देखा हो।"], ["इस्तेमाल करने वाले को सुरक्षित ढंग से ढूँढना", "अजनबी का लिखा हुआ कमांड का हिस्सा बन जाता है। उसे अलग से दो।"]],
    m_q: "रेखा को घुमाओ और खिसकाओ, ताकि सारे नीले बिंदु एक ओर और सारे नारंगी वर्ग दूसरी ओर आ जाएँ।", m_turn: "घुमाओ", m_move: "खिसकाओ", m_err: "अभी ग़लत: {0}", m_ok: "अब कोई ग़लती नहीं। जो मशीन संख्याओं से करती है, वह तुमने आँख से कर दिया।", m_auto: "कंप्यूटर को सीखने दो", m_step: "बार {0}: {1} ग़लत", m_done: "कंप्यूटर को {0} छोटे सुधार लगे। हर ग़लती पर रेखा थोड़ी खिसकी।", m_pic: "बिंदु, वर्ग और एक रेखा"
  };
  /* TX-END */
  function f(t) { var a = arguments; return t.replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); }
  function q(t) { return h("p", { "class": "kp-q" }, t); }
  function range(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); return o; }
  var COL = ["#E03131", "#1971C2", "#2F9E44", "#F2B705"];

  /* ---------- Steps in order ---------- */
  var LINES = [["total = 0", "for n in [4, 7, 9]:", "    total = total + n", "print(total)"], ["def same(word):", "    back = word[::-1]", "    return word == back", "print(same(\"level\"))"], ["def gcd(a, b):", "    while b != 0:", "        a, b = b, a % b", "    return a"], ["def evens(nums):", "    count = 0", "    for n in nums:", "        if n % 2 == 0:", "            count += 1", "    return count"], ["def fact(n):", "    if n == 0:", "        return 1", "    return n * fact(n - 1)", "print(fact(5))"]];
  function order(box, age, msg, next, score) {
    var code = age >= 13, i = rnd(age < 15 ? 3 : 5), it = code ? [TX.s_d[i], LINES[i]] : pickOf(age <= 5 ? TX.s_a : age <= 8 ? TX.s_b : TX.s_c), at = 0, bad = 0, mix;
    do { mix = shuffle(range(it[1].length)); } while (mix.every(function (v, k) { return v === k; }));
    var done = h("ol", { "class": "kc-steps" + (code ? " kc-mono" : "") }), pool = h("div", { "class": "kc-pool" + (code ? " kc-mono" : "") });
    mix.forEach(function (v) {
      var b = btn(it[1][v], function () {
        if (v !== at) { bad++; msg.textContent = TX.s_no; return; }
        at++; msg.textContent = ""; pool.removeChild(b); done.appendChild(h("li", {}, it[1][v]));
        if (at === it[1].length) { msg.textContent = bad ? TX.s_okm : TX.s_ok; score(!bad); } else pool.firstChild.focus();
      }); pool.appendChild(b);
    });
    add(box, [q(f(TX.s_q, it[0])), done, pool]);
  }

  /* ---------- If-rules ---------- */
  function shape(o) {
    var z = o.z ? 0.62 : 1, g = s("g", { transform: "translate(30,30) scale(" + z + ")", fill: COL[o.c], stroke: "#2B211C", "stroke-width": 1.5 }, [o.s === 0 ? s("circle", { r: 24 }) : o.s === 1 ? s("rect", { x: -22, y: -22, width: 44, height: 44, rx: 3 }) : o.s === 2 ? s("path", { d: "M0 -25L26 21H-26Z" }) : s("path", { d: "M0 -27L8 -9L27 -8L12 4L18 23L0 12L-18 23L-12 4L-27 -8L-8 -9Z" })]);
    return s("svg", { viewBox: "0 0 60 60" }, [g]);
  }
  function rule(box, age, msg, next, score) {
    var sm = age <= 5, all, fit, text, c = rnd(4), sh = rnd(4), z = rnd(2), n = age <= 4 ? 6 : 9, t, k, A = function (o) { return o.c === c; }, S = function (o) { return o.s === sh; }, Z = function (o) { return o.z === z; };
    var easy = [[TX.f_c[c], A], [TX.f_s[sh], S]], mid = [[f(TX.f_and, TX.f_c[c], TX.f_s[sh]), function (o) { return A(o) && S(o); }], [TX.f_nc[c], function (o) { return !A(o); }], [f(TX.f_and, TX.f_z[z], TX.f_s[sh]), function (o) { return Z(o) && S(o); }]],
      hard = [[f(TX.f_or, TX.f_c[c], TX.f_s[sh]), function (o) { return A(o) || S(o); }], [f(TX.f_and, TX.f_z[z], TX.f_nc[c]), function (o) { return Z(o) && !A(o); }], [f(TX.f_and, TX.f_c[c], TX.f_ns[sh]), function (o) { return A(o) && !S(o); }], [f(TX.f_and, TX.f_nc[c], TX.f_ns[sh]), function (o) { return !A(o) && !S(o); }]];
    t = pickOf(sm ? easy : age <= 7 ? mid : hard); text = t[0]; fit = t[1];
    do { all = range(n).map(function () { return { c: rnd(3) ? rnd(4) : c, s: rnd(3) ? rnd(4) : sh, z: age <= 4 ? 0 : rnd(2) }; }); k = all.filter(fit).length; } while (k < 2 || k > n - 2);
    var grid = h("div", { "class": "kc-grid" }), over = false;
    all.forEach(function (o) { var b = h("button", { type: "button", "aria-pressed": "false", "aria-label": TX.f_ln[o.c] + ", " + TX.f_ls[o.s] + (age <= 4 ? "" : ", " + TX.f_lz[o.z]), on: { click: function () { if (!over) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); } } }, shape(o)); grid.appendChild(b); });
    add(box, [q(TX.f_q), h("p", { "class": "kc-rule" }, f(TX.f_if, text)), grid, row([btn(TX.check, function () {
      if (over) return; over = true; this.disabled = true; var ok = true; all.forEach(function (o, i) { var b = grid.children[i], on = b.getAttribute("aria-pressed") === "true"; if (fit(o)) b.classList.add("ok"); if (on !== fit(o)) { ok = false; if (on) b.classList.add("no"); } });
      msg.textContent = ok ? TX.right + TX.f_ok : TX.f_no; score(ok);
    }, "bk-main")])]);
  }

  /* ---------- Find the bug in a robot program ---------- */
  function bug(box, age, msg, next, score) {
    var L = Math.min(age, 9), w, p, at, ops, bad, NAME, SIGN, over = false, busy = false;
    function end(a) { var c = [w.x, w.y, w.d], i; for (i = 0; i < a.length; i++) { c = KIT.step(w, c, a[i]); if (!c) return false; } return c[0] === w.gx && c[1] === w.gy; }
    function cures(a) { return range(a.length).filter(function (i) { return ops.some(function (o) { var x = a.slice(); x[i] = o; return end(x); }); }); }
    for (;;) {
      w = KIT.world(L); if (w.best.length > 9) continue; ops = w.turns ? ["F", "L", "R"] : ["U", "R", "D", "L"]; p = w.best.split(""); at = rnd(p.length); bad = p.slice(); bad[at] = pickOf(ops.filter(function (o) { return o !== p[at]; }));
      if (!end(bad) && cures(bad).length === 1) break;
    }
    NAME = window.KPLab.names(w.turns); SIGN = w.turns ? { F: "⬆", L: "↺", R: "↻" } : { L: "←", U: "↑", D: "↓", R: "→" };
    var fd = KIT.field(w), list = h("div", { "class": "kp-prog" }); fd.put([w.x, w.y, w.d]);
    bad.forEach(function (o, i) {
      var b = btn([h("span", { "aria-hidden": "true" }, SIGN[o])], function () {
        if (over || busy) return; if (i !== at) { b.classList.add("kc-no"); msg.textContent = TX.b_no; score(false); return; }
        over = true; b.classList.add("kc-ok"); b.firstChild.textContent = SIGN[p[at]]; bad = p; msg.textContent = f(TX.b_ok, at + 1, NAME[p[at]]); score(true); run();
      }, "bk-num"); b.setAttribute("aria-label", f(TX.b_step, i + 1, NAME[o])); b.title = NAME[o]; list.appendChild(b);
    });
    function run() {
      if (busy) return; busy = true; var c = [w.x, w.y, w.d], n = 0; fd.put(c);
      (function tick() { [].forEach.call(list.children, function (b, i) { b.classList.toggle("on", i === n); }); if (!document.body.contains(list) || n === bad.length) { busy = false; return; } var z = KIT.step(w, c, bad[n]); if (!z) { busy = false; return; } c = z; n++; setTimeout(function () { fd.put(c); tick(); }, 420); })();
    }
    add(box, [q(TX.b_q), fd.sv, list, row([btn(TX.b_run, run, "bk-main")])]);
  }

  /* ---------- Bead loops ---------- */
  function beads(a, label) { var o = h("div", { "class": "kc-beads", role: "img", "aria-label": label + ": " + a.map(function (c) { return TX.l_colour[c]; }).join(", ") }); a.forEach(function (c) { o.appendChild(h("span", { style: "background:" + COL[c] }, c + 1)); }); return o; }
  function loop(box, age, msg, next, score) {
    var tail = age >= 9, n = r(2, age <= 6 ? 3 : 5), len = age <= 6 ? 2 : age <= 8 ? 3 : r(3, 4), unit, goal, i, end = [], mine = [], mt = [], times = 1;
    function small(u) { for (var k = 1; k < u.length; k++) if (u.length % k === 0 && u.every(function (c, j) { return c === u[j % k]; })) return false; return true; }
    do { unit = range(len).map(function () { return rnd(age <= 6 ? 3 : 4); }); } while (!small(unit));
    goal = []; for (i = 0; i < n; i++) goal = goal.concat(unit); if (tail) { end = range(r(1, 2)).map(function () { return rnd(4); }); while (end[0] === unit[0]) end[0] = rnd(4); goal = goal.concat(end); }
    var made = h("div", {}), u = h("div", { "class": "kp-prog" }), t = h("div", { "class": "kp-prog" }), cnt = h("strong", { "class": "kc-num" }, "1");
    function show(el, a) { clear(el); a.forEach(function (c) { el.appendChild(h("span", { "class": "kc-bead", role: "img", "aria-label": TX.l_colour[c], style: "background:" + COL[c] }, c + 1)); }); if (!a.length) el.appendChild(h("span", { "class": "bk-src" }, TX.l_empty)); }
    function keys(a, el) { var o = COL.map(function (c, j) { var b = h("button", { type: "button", "class": "kc-bead", "aria-label": TX.l_colour[j], style: "background:" + c, on: { click: function () { if (a.length < 12) { a.push(j); show(el, a); } } } }, j + 1); return b; }), un = btn("⌫", function () { a.pop(); show(el, a); }); un.setAttribute("aria-label", TX.l_undo); return row(o.concat([un])); }
    function lab(x) { return h("p", { "class": "kc-lab" }, x); }
    var less = btn("−", function () { times = Math.max(1, times - 1); cnt.textContent = times; }, "bk-num"), more = btn("+", function () { times = Math.min(9, times + 1); cnt.textContent = times; }, "bk-num"); less.setAttribute("aria-label", TX.l_less); more.setAttribute("aria-label", TX.l_more);
    show(u, mine); show(t, mt);
    add(box, [q(TX.l_q), beads(goal, TX.l_target), h("div", { "class": "kc-loop" }, [lab(TX.l_unit), u, keys(mine, u), lab(TX.l_times), row([less, cnt, more])]), tail ? h("div", {}, [lab(TX.l_after), t, keys(mt, t)]) : null, row([btn(TX.l_run, function () {
      var a = [], j; if (!mine.length) { msg.textContent = TX.l_empty; return; } for (j = 0; j < times; j++) a = a.concat(mine); a = a.concat(mt); clear(made); add(made, [lab(TX.l_made), beads(a, TX.l_made)]);
      if (a.join() !== goal.join()) { msg.textContent = TX.l_no; return; } if (mine.length > unit.length || times < n) { msg.textContent = TX.l_long; return; } msg.textContent = f(TX.l_ok, goal.length); score(true);
    }, "bk-main")]), made]);
  }

  /* ---------- Draw with code ---------- */
  function parse(t) { /* words, numbers and brackets; returns a list of [order, number or list] */
    var T = t.toLowerCase().replace(/([\[\]])/g, " $1 ").replace(/#[^\n]*/g, " ").split(/[\s,()]+/).filter(Boolean), i = 0, SH = { fd: "forward", bk: "back", rt: "right", lt: "left" };
    function list(deep) {
      var o = [];
      while (i < T.length) {
        var c = SH[T[i]] || T[i++]; if (SH[T[i]] === c) i++;
        if (c === "]") { if (!deep) throw TX.d_br; return o; }
        if (c === "up" || c === "down") { o.push([c]); continue; }
        if (["forward", "back", "right", "left", "repeat"].indexOf(c) < 0) throw f(TX.d_word, c);
        var n = parseFloat(T[i]); if (isNaN(n)) throw f(TX.d_num, c); i++;
        if (c === "repeat") { if (T[i] !== "[") throw TX.d_br; i++; o.push([c, n, list(true)]); } else o.push([c, n]);
      }
      if (deep) throw TX.d_br; return o;
    }
    return list(false);
  }
  function trace(P) { /* runs the program; returns the lines it draws */
    var x = 0, y = 0, d = 0, pen = true, L = [], n = 0;
    (function go(p) { p.forEach(function (o) { if (++n > 4000) throw TX.d_long; var c = o[0], v = o[1]; if (c === "repeat") { for (var i = 0; i < v; i++) { if (++n > 4000) throw TX.d_long; go(o[2]); } } else if (c === "up" || c === "down") pen = c === "down"; else if (c === "right" || c === "left") d += c === "right" ? v : -v; else { var a = d * Math.PI / 180, m = c === "back" ? -v : v, X = x + m * Math.sin(a), Y = y - m * Math.cos(a); if (pen) L.push([x, y, X, Y]); x = X; y = Y; } }); })(P);
    return L;
  }
  function pts(L, turn) { /* evenly spaced points on the lines, moved and scaled to one common box */
    var P = [], c = Math.cos(turn), z = Math.sin(turn), tot = L.reduce(function (t, l) { return t + Math.hypot(l[2] - l[0], l[3] - l[1]); }, 0), gap = Math.max(tot / 260, 0.01);
    L.forEach(function (l) { var len = Math.hypot(l[2] - l[0], l[3] - l[1]), n = Math.max(1, Math.round(len / gap)); for (var i = 0; i <= n; i++) { var x = l[0] + (l[2] - l[0]) * i / n, y = l[1] + (l[3] - l[1]) * i / n; P.push([x * c - y * z, x * z + y * c]); } });
    var X = P.map(function (p) { return p[0]; }), Y = P.map(function (p) { return p[1]; }), a = Math.min.apply(0, X), b = Math.min.apply(0, Y), S = Math.max(Math.max.apply(0, X) - a, Math.max.apply(0, Y) - b) || 1;
    return P.map(function (p) { return [(p[0] - a) / S * 100, (p[1] - b) / S * 100]; });
  }
  function near(P, Q) { return P.every(function (p) { return Q.some(function (o) { return Math.abs(o[0] - p[0]) < 3.2 && Math.abs(o[1] - p[1]) < 3.2; }); }); }
  function alike(A, C) { /* same picture, whatever its size and whichever way it is turned or mirrored */
    if (!A.length) return false; var Q = pts(C, 0), M = pts(C.map(function (l) { return [-l[0], l[1], -l[2], l[3]]; }), 0);
    for (var k = 0; k < 24; k++) { var P = pts(A, k * Math.PI / 12); if (near(P, Q) && near(Q, P) || near(P, M) && near(M, P)) return true; } return false;
  }
  function canvas(L, label, cls) {
    var X = [], Y = []; L.forEach(function (l) { X.push(l[0], l[2]); Y.push(l[1], l[3]); }); if (!L.length) { X = [0, 1]; Y = [0, 1]; }
    var a = Math.min.apply(0, X), b = Math.min.apply(0, Y), W = Math.max.apply(0, X) - a, H = Math.max.apply(0, Y) - b, S = Math.max(W, H, 10), g = S * 0.08;
    return s("svg", { viewBox: [a - (S - W) / 2 - g, b - (S - H) / 2 - g, S + 2 * g, S + 2 * g].join(" "), "class": "kc-draw " + (cls || ""), role: "img", "aria-label": label }, [s("path", { d: L.map(function (l) { return "M" + l.map(function (v) { return v.toFixed(2); }).join(" "); }).join("").replace(/M(\S+ \S+) (\S+ \S+)/g, "M$1L$2"), fill: "none", stroke: cls ? "#A7430A" : "#1971C2", "stroke-width": S * 0.018, "stroke-linecap": "round" })]);
  }
  /* [first age, last age, program, hint] */
  var SHAPES = [[7, 12, "repeat 4 [forward 60 right 90]", 0], [7, 12, "repeat 3 [forward 60 right 120]", 0], [8, 13, "repeat 6 [forward 60 right 60]", 0], [8, 13, "repeat 5 [forward 60 right 72]", 0], [8, 14, "repeat 8 [forward 40 right 45]", 0], [9, 19, "repeat 5 [forward 80 right 144]", 1],
    [10, 15, "repeat 4 [forward 20 right 90 forward 20 left 90]", 2], [10, 15, "repeat 4 [forward 50 back 50 right 90]", 2], [12, 19, "repeat 6 [repeat 4 [forward 50 right 90] right 60]", 2], [12, 19, "repeat 6 [forward 50 back 20 right 45 forward 20 back 20 left 90 forward 20 back 20 right 45 back 30 right 60]", 2], [13, 19, "repeat 4 [forward 60 right 90] repeat 3 [forward 60 right 120]", 2], [13, 19, "repeat 8 [repeat 3 [forward 50 right 120] right 45]", 2], [14, 19, "repeat 12 [forward 60 right 150]", 2]];
  function draw(box, age, msg, next, score) {
    var g = pickOf(SHAPES.filter(function (x) { return age >= x[0] && age <= x[1]; })), goal = trace(parse(g[2])), out = h("div", { "class": "kc-out" }), get;
    function show(t) { clear(out); try { var L = trace(parse(t)); out.appendChild(canvas(L, TX.d_mine)); if (alike(L, goal)) { msg.textContent = TX.d_ok; score(true); } else msg.textContent = TX.d_no; } catch (e) { if (typeof e !== "string") throw e; msg.textContent = e; } }
    add(box, [q(TX.d_q), h("div", { "class": "kc-two" }, [canvas(goal, TX.d_goal, "kc-goal"), out])]);
    if (age <= 9) {
      var v = [2, 40, 30], sel = function (label, opts, i) { return select(label, opts, v[i], function (x) { v[i] = +x; }); };
      add(box, [h("div", { "class": "kc-loop" }, [sel(TX.d_rep, [2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (x) { return [x, x + " " + TX.d_times]; }), 0), sel(TX.d_fwd, [20, 40, 60].map(function (x) { return [x, x]; }), 1), sel(TX.d_turn, [30, 45, 60, 72, 90, 120, 144].map(function (x) { return [x, f(TX.d_deg, x)]; }), 2)])]);
      get = function () { return "repeat " + v[0] + " [forward " + v[1] + " right " + v[2] + "]"; };
    } else {
      var ta = h("textarea", { "class": "kc-ta", rows: 5, spellcheck: "false", autocapitalize: "none", autocomplete: "off", "aria-label": TX.d_lab }); ta.value = "forward 50\nright 90\n"; add(box, [ta, h("p", { "class": "bk-src" }, TX.d_help)]);
      get = function () { return ta.value; };
    }
    add(box, [row([btn(TX.d_run, function () { show(get()); }, "bk-main"), btn(TX.d_hint, function () { msg.textContent = TX.d_hints[g[3]]; })]), age > 9 ? h("p", { "class": "bk-src" }, TX.d_free) : null]);
  }

  /* ---------- Number lamps ---------- */
  function lamps(box, age, msg, next, score) {
    var n = age <= 8 ? 4 : age <= 10 ? 5 : 6, goal = r(age <= 8 ? 3 : 1 << n - 2, (1 << n) - 2), on = range(n).map(function () { return 0; }), sum = h("p", { "class": "kc-lab" }, f(TX.n_sum, 0)), over = false;
    function tot() { return on.reduce(function (t, v, i) { return t + (v ? 1 << n - 1 - i : 0); }, 0); }
    var L = h("div", { "class": "kc-lamps" }, on.map(function (x, i) { var v = 1 << n - 1 - i, b = h("button", { type: "button", "aria-pressed": "false", "aria-label": f(TX.n_lamp, v), on: { click: function () { if (over) return; on[i] = on[i] ? 0 : 1; b.setAttribute("aria-pressed", on[i] ? "true" : "false"); b.lastChild.textContent = on[i]; sum.textContent = f(TX.n_sum, tot()); } } }, [h("strong", {}, v), h("span", {}, "0")]); return b; }));
    add(box, [q(f(TX.n_q, goal)), L, age <= 9 ? sum : null, row([btn(TX.check, function () { if (over) return; var t = tot(); if (t === goal) { over = true; msg.textContent = f(TX.n_ok, goal, on.join("").replace(/^0+/, "")); score(true); } else { msg.textContent = f(TX.n_no, t); score(false); } }, "bk-main")])]);
  }

  /* ---------- Sort the bars ---------- */
  function swap(box, age, msg, next, score) {
    var n = age <= 7 ? 4 : age <= 10 ? 5 : 7, a, best, used = 0, pick = -1, over = false, cnt = h("p", { "class": "kc-lab" }, f(TX.w_n, 0)), el = h("div", { "class": "kc-bars" });
    function need(p) { var seen = {}, c = 0, i, j; for (i = 0; i < n; i++) if (!seen[i]) { c++; j = i; while (!seen[j]) { seen[j] = 1; j = p[j]; } } return n - c; }
    do { a = shuffle(range(n)); best = need(a); } while (best < Math.max(1, n - 3) || age <= 7 && best > 2);
    function show(focus) {
      clear(el); a.forEach(function (v, i) { var b = h("button", { type: "button", "aria-pressed": i === pick ? "true" : "false", "aria-label": f(TX.w_bar, i + 1, v + 1), on: { click: function () {
        if (over) return; if (pick < 0) { pick = i; show(i); return; } if (pick === i) { pick = -1; show(i); return; }
        var t = a[i]; a[i] = a[pick]; a[pick] = t; pick = -1; used++; cnt.textContent = f(TX.w_n, used); if (a.every(function (x, k) { return x === k; })) { over = true; msg.textContent = used === best ? f(TX.w_ok, used) : f(TX.w_many, used, best); score(used === best); } show(i);
      } } }, h("span", { style: "height:" + (18 + v * (n > 5 ? 17 : 25)) + "px" })); el.appendChild(b); }); if (focus !== undefined) el.children[focus].focus();
    }
    show(); add(box, [q(TX.w_q), el, cnt]);
  }

  /* ---------- Secret letters ---------- */
  var ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", W1 = ["CAT", "SUN", "BOOK", "FISH", "MILK", "STAR", "TREE", "BIRD", "RAIN", "MOON"], W2 = ["PUZZLE", "ROBOT", "PLANET", "SCHOOL", "GARDEN", "ROCKET", "MONKEY", "WINTER", "RIVER", "SCIENCE"];
  function shift(t, k) { return t.replace(/[A-Z]/g, function (c) { return ABC[(ABC.indexOf(c) + k + 26) % 26]; }); }
  function secret(box, age, msg, next, score) {
    var hard = age >= 12, w = pickOf(age <= 9 ? W1 : W2), k = hard ? r(3, 23) : r(1, age <= 9 ? 3 : 5), t = shift(w, k), over = false, tried = h("span", { "class": "kc-word" }, t);
    var inp = h("input", { type: "text", autocomplete: "off", autocapitalize: "characters", maxlength: 12, "class": "kc-in", "aria-label": TX.e_in });
    function go() { if (over) return; var v = inp.value.toUpperCase().replace(/[^A-Z]/g, ""); if (!v) { msg.textContent = TX.e_none; return; } over = true; inp.disabled = true; msg.textContent = v === w ? f(TX.e_ok, w) : f(TX.e_no, w, k); score(v === w); }
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
    add(box, [q(hard ? TX.e_q2 : f(TX.e_q, k)), h("p", { "class": "kc-word" }, t), hard ? h("div", { "class": "kc-loop" }, [select(TX.e_try, range(26).map(function (x) { return [x, x]; }), 0, function (v) { tried.textContent = shift(t, -v); }), " ", tried]) : h("p", { "class": "kc-abc" }, ABC.split("").join(" ")), row([inp, btn(TX.check, go, "bk-main")])]);
  }

  /* ---------- Logic lamps ---------- */
  function gates(box, age, msg, next, score) {
    var G2 = [["A and B", function (a, b) { return a && b; }], ["A or B", function (a, b) { return a || b; }], ["A and not B", function (a, b) { return a && !b; }], ["not A", function (a) { return !a; }], ["not (A or B)", function (a, b) { return !(a || b); }], ["A != B", function (a, b) { return a !== b; }], ["not A or B", function (a, b) { return !a || b; }]],
      G3 = [["(A and B) or C", function (a, b, c) { return a && b || c; }], ["A and (B or C)", function (a, b, c) { return a && (b || c); }], ["A and not (B or C)", function (a, b, c) { return a && !(b || c); }], ["(A or B) and not C", function (a, b, c) { return (a || b) && !c; }], ["(A and B) or (B and C) or (A and C)", function (a, b, c) { return a && b || b && c || a && c; }], ["(A != B) != C", function (a, b, c) { return (a !== b) !== c; }], ["not (A and B and C)", function (a, b, c) { return !(a && b && c); }]];
    var three = age >= 12, g = pickOf(three ? G3 : G2), N = three ? 3 : 2, on = [false, false, false].slice(0, N), yes = [], i, v;
    for (i = 0; i < 1 << N; i++) { v = on.map(function (x, j) { return !!(i >> N - 1 - j & 1); }); if (g[1].apply(0, v)) yes.push(v.map(function (x, j) { return "ABC"[j] + " " + (x ? TX.g_on : TX.g_off); }).join(", ")); }
    var bulb = s("svg", { viewBox: "0 0 60 80", "class": "kc-bulb", role: "img" }, [s("circle", { cx: 30, cy: 30, r: 25, stroke: "#2B211C", "stroke-width": 2 }), s("rect", { x: 20, y: 55, width: 20, height: 18, rx: 3, fill: "#6B4A38" })]), sw = row([]);
    function show() { var l = g[1].apply(0, on); bulb.firstChild.setAttribute("fill", l ? "#FFD43B" : "#E9E4DE"); bulb.setAttribute("aria-label", l ? TX.g_lon : TX.g_loff); [].forEach.call(sw.children, function (b, j) { b.textContent = f(TX.g_sw, "ABC"[j], on[j] ? TX.g_on : TX.g_off); b.setAttribute("aria-pressed", on[j] ? "true" : "false"); }); }
    on.forEach(function (x, j) { sw.appendChild(btn("", function () { on[j] = !on[j]; show(); }, "bk-pill")); }); show();
    add(box, [q(f(TX.g_q, 1 << N)), h("pre", { "class": "kp-code", tabindex: "0" }, "lamp = " + g[0]), h("div", { "class": "kc-two" }, [bulb, sw])]); K.answerBox(box, yes.length, false, msg, f(TX.g_why, yes.join("; ") || TX.g_none), score);
  }

  /* ---------- Fix the code ---------- */
  /* [first age, wrong line, correct line, lines]; the purpose and the reason are in TX.x, in the same order */
  var BUGS = [[12, 0, "for i in range(1, 6):", ["for i in range(1, 5):", "    print(i)"]], [12, 1, "mean = (a + b + c) / 3", ["a, b, c = 60, 70, 80", "mean = a + b + c / 3", "print(mean)"]], [12, 2, "total = 0", ["nums = [3, 5, 8]", "for n in nums:", "    total = 0", "    total = total + n", "print(total)"]], [12, 1, "    if n % 2 == 0:", ["def is_even(n):", "    if n % 2 == 1:", "        return True", "    return False"]], [12, 1, "big = nums[0]", ["nums = [-4, -9, -2]", "big = 0", "for n in nums:", "    if n > big:", "        big = n", "print(big)"]], [12, 1, "last = nums[len(nums) - 1]", ["nums = [4, 8, 15]", "last = nums[len(nums)]", "print(last)"]], [12, 3, "    n = n - 1", ["n = 5", "while n > 0:", "    print(n)", "    n = n + 1"]],
    [14, 2, "        return 1", ["def fact(n):", "    if n == 0:", "        return 0", "    return n * fact(n - 1)", "print(fact(5))"]], [15, 2, "    while lo <= hi:", ["def find(a, x):", "    lo, hi = 0, len(a) - 1", "    while lo < hi:", "        mid = (lo + hi) // 2", "        if a[mid] == x:", "            return mid", "        if a[mid] < x:", "            lo = mid + 1", "        else:", "            hi = mid - 1", "    return -1"]], [15, 1, "    if user in (\"admin\", \"root\"):", ["def allowed(user):", "    if user == \"admin\" or \"root\":", "        return True", "    return False"]], [16, 0, "def put(x, box=None):  # then: box = box or []", ["def put(x, box=[]):", "    box.append(x)", "    return box"]], [16, 1, "score = model.score(test_x, test_y)", ["model.fit(train_x, train_y)", "score = model.score(train_x, train_y)", "print(\"On new data:\", score)"]], [16, 1, "sql = \"SELECT * FROM users WHERE name = ?\"", ["name = input()", "sql = \"SELECT * FROM users WHERE name = '\" + name + \"'\"", "rows = db.execute(sql)"]]];
  function fix(box, age, msg, next, score, state) {
    var idx = range(BUGS.length).filter(function (i) { return age >= BUGS[i][0] && !(age >= 16 && i < 4); }), i, g, over = false, list = h("div", { "class": "kc-lines" });
    do { i = pickOf(idx); } while (i === state.bug); state.bug = i; g = BUGS[i];
    g[3].forEach(function (l, k) { list.appendChild(h("button", { type: "button", on: { click: function () { if (over) return; over = true; var ok = k === g[1]; if (!ok) this.className = "no"; list.children[g[1]].className = "ok"; msg.textContent = (ok ? TX.right : TX.x_no) + TX.x[i][1]; list.parentNode.insertBefore(h("p", { "class": "kc-fixed" }, f(TX.x_fix, g[2].trim())), list.nextSibling); score(ok); } } }, l)); });
    add(box, [q(f(TX.x_q, TX.x[i][0])), list]);
  }

  /* ---------- Teach a machine: a straight line between two groups ---------- */
  function train(box, age, msg, next, score) {
    var th = Math.random() * Math.PI, off = r(-15, 15), P = [], ang = 0, pos = 0, won = false, busy = false, svg, line, tone, err = h("p", { "class": "kc-lab" });
    function side(p, a, o) { return p[0] * Math.cos(a) + p[1] * Math.sin(a) - o; }
    do { th = Math.random() * Math.PI; } while (Math.abs(Math.cos(th)) > 0.93); /* never solved at the start */
    while (P.length < 18) { var x = r(-90, 90), y = r(-90, 90), d = side([x, y], th, off); if (Math.abs(d) > 13 && P.every(function (p) { return Math.hypot(p[0] - x, p[1] - y) > 15; })) P.push([x, y, d > 0 ? 1 : -1]); if (P.length === 18 && Math.abs(P.reduce(function (t, p) { return t + p[2]; }, 0)) > 6) P = []; }
    function wrong(a, o) { var n = P.filter(function (p) { return side(p, a, o) * p[2] <= 0; }).length; return n; }
    svg = s("svg", { viewBox: "-100 -100 200 200", "class": "kc-draw kc-plot", role: "img", "aria-label": TX.m_pic });
    P.forEach(function (p) { svg.appendChild(p[2] > 0 ? s("circle", { cx: p[0], cy: p[1], r: 6, fill: "#1971C2" }) : s("rect", { x: p[0] - 5.5, y: p[1] - 5.5, width: 11, height: 11, fill: "#E8590C" })); });
    line = s("path", { stroke: "#2B211C", "stroke-width": 2.5 }); svg.appendChild(line);
    function put(a, o) { var c = Math.cos(a), z = Math.sin(a); line.setAttribute("d", "M" + (c * o - z * 300) + " " + (z * o + c * 300) + "L" + (c * o + z * 300) + " " + (z * o - c * 300)); }
    function show() { var a = ang * Math.PI / 180, n = Math.min(wrong(a, pos), 18 - wrong(a, pos)); put(a, pos); err.textContent = f(TX.m_err, n); if (!n && !won && !busy) { won = true; msg.textContent = TX.m_ok; score(true); } }
    function slide(label, lo, hi, set) { var i = h("input", { type: "range", min: lo, max: hi, value: 0, step: 1 }); i.addEventListener("input", function () { if (busy) return; set(+i.value); show(); }); return h("label", { "class": "kc-slide" }, [label, i]); }
    function auto() {
      if (busy) return; busy = true; won = true; var W = [1, 0, 0], n = 0, rounds = 0, fixes = 0, X = P.map(function (p) { return [p[0] / 50, p[1] / 50, 1, p[2]]; });
      (function tick() {
        if (!document.body.contains(svg)) return; var bad = X.filter(function (p) { return (W[0] * p[0] + W[1] * p[1] + W[2]) * p[3] <= 0; }), m = Math.hypot(W[0], W[1]) || 1; put(Math.atan2(W[1], W[0]), -W[2] * 50 / m); err.textContent = f(TX.m_step, rounds, bad.length);
        if (!bad.length || ++n > 400) { busy = false; msg.textContent = f(TX.m_done, fixes); return; }
        var p = pickOf(bad); W = [W[0] + 0.3 * p[3] * p[0], W[1] + 0.3 * p[3] * p[1], W[2] + 0.3 * p[3]]; fixes++; rounds++; setTimeout(tick, n < 25 ? 220 : 40);
      })();
    }
    add(box, [q(TX.m_q), svg, slide(TX.m_turn, -90, 90, function (v) { ang = v; }), slide(TX.m_move, -90, 90, function (v) { pos = v; }), err, row([btn(TX.m_auto, auto)])]); show();
  }

  window.KPCode.test = { parse: parse, trace: trace, alike: alike, SHAPES: SHAPES, BUGS: BUGS, LINES: LINES, TX: TX };
  /* [name, label, game, first age, last age, idea]; robot and code come from js/kids-lab.js */
  return { idea: { robot: TX.i_robot, code: TX.i_code }, games: [["order", TX.order, order, 3, 19, TX.i_order], ["rule", TX.rule, rule, 3, 11, TX.i_rule], ["bug", TX.bug, bug, 5, 11, TX.i_bug], ["loop", TX.loop, loop, 5, 12, TX.i_loop], ["swap", TX.swap, swap, 6, 14, TX.i_swap], ["draw", TX.draw, draw, 7, 19, TX.i_draw], ["lamps", TX.lamps, lamps, 8, 14, TX.i_lamps], ["secret", TX.secret, secret, 8, 16, TX.i_secret], ["gates", TX.gates, gates, 10, 19, TX.i_gates], ["fix", TX.fix, fix, 12, 19, TX.i_fix], ["train", TX.train, train, 13, 19, TX.i_train]] };
};
