# Gujarati and Hindi editions of Bright Kids Corner and the learning plan. Run by build_bright_kids.py; do not run alone.
# Text for each language is in _dev/work/bright-kids/<gu|hi>/:
#   lab.txt, code.txt, plan.txt   wording of js/kids-lab.js, kids-code.js and kids-plan.js, same keys as their TX blocks
#   festivals.txt festival stories, crafts and puzzles, same shape as ../festivals.txt
#   coding.txt    coding lessons for the age pages, same shape as ../coding.txt
#   ages.py       same shape as ages_a.py, only the ages that are ready (key, colours and slug come from the English file)
# In _dev/work/bright-kids/, one line per phrase, English ¦ Gujarati ¦ Hindi:
#   ui.txt        page wording ({} stands for a number or a name)
#   js.txt        script wording: a piece of the English script and what replaces it (each must be found in the script)
# and _dev/work/curriculum/<gu|hi>/age-NN.txt (same format as English). Pages are made only for the ages that have text;
# links to other ages go to the English page. The build stops and lists any English left without a translation.
LANGS = {"gu": ("-gujarati", "ગુજરાતી", "gu_IN"), "hi": ("-hindi", "हिन्दी", "hi_IN")}
REST = {"gu": "અહીં 3 થી 8 વર્ષનાં પેજ ગુજરાતીમાં છે. બાકીની ઉંમરનાં પેજ:", "hi": "यहाँ 3 से 8 साल के पेज हिंदी में हैं। बाक़ी उम्र के पेज:"}
def loc(slug, l): return slug.replace(".html", LANGS[l][0] + ".html")
EN = dict(CODING=CODING, AGES=AGES, TABS=TABS, PLANS=PLANS, YEARS=YEARS, NP=NP, NX=NX, NQ=NQ, GAME=GAME)
_shell, _wr, LANG_PAGES, MADE = shell, wr, [], {l: set() for l in LANGS}
OKWORDS = r"\b(Bright Kids Corner|sadbhaavclinic\.com|AI|IQ|EQ|UNICEF|IB|PYP|MYP|DP|UN News|GOV\.UK|LSE Research Online|Psychological Science( in the Public Interest)?|Science|Journal of Educational Psychology|Psychological Bulletin|Developmental Psychology|ScratchJr|Scratch|Python|HTML|PubMed|Child Development|English|JavaScript|CAT|CAB|LASIK|[Bb]readth-first search|Binary search|two pointers|Dynamic programming|Hash table|least squares|salted hash|version control|merge sort|greedy|[Gg]radient descent|neural network|neuron|cosine similarity|DBU|def area|return|print|input|range|while|for|if|elif|else|[A-Z]|[a-z]|cm|km|nbsp|middot)\b"

def pairs(name, l):
    """Lines of ui.txt or js.txt: English ¦ Gujarati ¦ Hindi."""
    out = []; col = 1 + list(LANGS).index(l)
    for n, ln in enumerate(open(os.path.join(SRC, name), encoding="utf-8").read().split("\n"), 1):
        if not ln.strip() or ln.startswith("# "): continue
        c = ln.split(" ¦ "); assert len(c) == 3 and all(c) or ln.startswith("FILE"), (name, n, ln)
        out.append(("FILE", ln.split()[1]) if ln.startswith("FILE") else (c[0], c[col]))
    return out

def make_lang(l):
    global CODING, AGES, TABS, PLANS, YEARS, NP, NX, NQ, GAME, LDIR, shell, wr
    D = os.path.join(SRC, l); names = {}
    exec(compile(open(os.path.join(D, "ages.py"), encoding="utf-8").read(), l + "/ages.py", "exec"), names)
    exact, pats, miss, used = {}, [], [], set()
    for a, b in pairs("ui.txt", l):
        if "{}" in a: pats.append((re.compile("".join((r"([\d, ]+)" if len(a) < 12 else "(.+?)") if x == "{}" else re.escape(x) for x in re.split(r"(\{\})", a)) + r"\Z", re.S), b, a))
        else: exact[a] = b
    pats.sort(key=lambda p: -len(p[2].replace("{}", "")))  # the most specific pattern first
    def tr(s):
        """One piece of plain text."""
        k = re.sub(r"\s+", " ", html.unescape(s)).strip()
        if k in exact: used.add(k); return s.replace(s.strip(), exact[k]) if s.strip() else s
        if not re.search("[A-Za-z]{2}", re.sub(OKWORDS, "", k)) or re.search("[\u0900-\u0aff]", k) and not re.search(r"[A-Za-z]{3,} [a-z]{2,}", re.sub(OKWORDS, "", k)): return s
        for rx, b, a in pats:
            m = rx.match(k)
            if m:
                used.add(a); g = [tr(x) if re.search("[A-Za-z]{2}", x) else x for x in m.groups()]
                return re.sub(r"\{(\d*)\}", lambda z, it=iter(range(9)): g[int(z.group(1)) if z.group(1) else next(it)], b)
        miss.append(k); return s
    def trh(b):
        """Page HTML: text between tags, and aria-labels."""
        b = re.sub(r'aria-label="([^"]+)"', lambda m: 'aria-label="%s"' % e(tr(m.group(1))), b)
        b = re.sub(r'data-t="(\w+ \d+): ', lambda m: 'data-t="%s: ' % tr(m.group(1)), b)  # "Month 4: theme"; the theme is already in this language
        return re.sub(r">([^<>]+)<", lambda m: ">" + tr(m.group(1)) + "<", b)
    AGES = [dict(a, **names["A%d" % i]) if "A%d" % i in names else a for i, a in enumerate(EN["AGES"])]
    TABS = [a for i, a in enumerate(AGES) if "A%d" % i in names]
    CODING = lessons(l); LDIR = l; YEARS = sorted(int(f[4:6]) for f in os.listdir(os.path.join(CDIR, l)) if re.match(r"age-\d\d\.txt$", f))
    for i, a in enumerate(EN["AGES"]):  # ticks and quiz answers are kept by position, so both editions must match
        if AGES[i] in TABS:
            t = AGES[i]
            for k in ("mind", "puzzles", "ask", "exper", "quiz", "week", "avoid", "learn"): assert len(t[k]) == len(a[k]), (l, a["key"], k, len(t[k]), len(a[k]))
            for x, y in zip(a["quiz"], t["quiz"]): assert x[2] == y[2] and len(x[1]) == len(y[1]), (l, y[0])
            for x, y in zip(a["puzzles"], t["puzzles"]): assert x[0] == y[0], (l, y)
    for i, a in enumerate(EN["AGES"]): PSTYLE[loc(a["slug"], l)] = PSTYLE.get(a["slug"], "")
    PLANS = {n: parse_year(n) for n in YEARS}
    NP = sum(len(a["puzzles"]) for a in TABS); NX = sum(len(a["exper"]) for a in TABS); NQ = sum(len(a["quiz"]) for a in TABS)
    slugs = {HUB, GAMES, FEST, PLAN} | {a["slug"] for a in TABS} | {cslug(n) for n in YEARS}; MADE[l] = slugs
    def finish(p, t):
        if not p.endswith(".html"): return _wr(p, t)
        t = t.replace('<html lang="en', '<html lang="%s' % l, 1).replace('"inLanguage": "en"', '"inLanguage": "%s"' % l).replace('content="en_IN"', 'content="%s"' % LANGS[l][2]).replace('content="en_US"', 'content="%s"' % LANGS[l][2])
        t = re.sub(r'href="([\w-]+\.html)(#[\w-]+)?"', lambda m: 'href="%s%s"' % (loc(m.group(1), l) if m.group(1) in slugs and m.group(2) != "#en" else m.group(1), m.group(2) or ""), t)
        t = t.replace('.html#en"', '.html"')
        i = t.index("bk-hero"); j = t.index("</section>", i); hero = t[i:j]
        t = t[:i] + re.sub(r">([^<>]+)<", lambda m: ">" + tr(m.group(1)) + "<", hero) + t[j:]
        for s in ("js/bright-kids.js", "js/kids-plan.js", "js/bright-kids-puzzles.js", "js/kids-lab.js", "js/kids-code.js"): t = t.replace(s, s.replace(".js", "-%s.js" % l))
        ld = lambda m: m.group(0).replace('"name": "Home"', '"name": "%s"' % tr("Home")).replace(URL + HUB, URL + loc(HUB, l)).replace('"Puzzles, activities and quiz"', '"%s"' % tr("Puzzles, activities and quiz"))
        t = re.sub(r'<script type="application/ld\+json">.*?</script>', ld, t, flags=re.S)
        _wr(p, t)
    def lshell(slug, title, desc, crumb, h1, sub, actions, body, extra_js="", age=None, after_js=""):
        s = loc(slug, l); PSTYLE[s] = PSTYLE.get(slug, "")
        title, desc, crumb, h1, sub = [tr(x) for x in (title, desc, crumb, h1, sub)]
        if slug in (HUB, PLAN) and len(YEARS) < len(EN["YEARS"]):
            body = re.sub(r'(<p class="lead">)', lambda m: '<p class="bk-src">%s <a href="%s" lang="en">English</a></p>' % (REST[l], slug + "#en") + m.group(1), body, count=1)
        LANG_PAGES.append((s, title)); assert len(desc) <= 165, (s, len(desc))
        _shell(s, title, desc, crumb, h1, sub, trh(actions), trh(body), extra_js, age, after_js)
    shell, wr = lshell, finish
    os.makedirs(os.path.join(SITE, "js/kids-plan", l), exist_ok=True)
    try:
        for i, a in enumerate(AGES):
            if a in TABS: age_page(i, a)
        hub(); games(); festivals(); plan_hub()
        for n in YEARS: year_page(n)
        _wr("js/bright-kids-puzzles-%s.js" % l, "/* Built by _dev/tools/build_bright_langs.py. Edit _dev/work/bright-kids/%s/ages.py, not here. */\nwindow.BK_PUZZLES = " % l +
            json.dumps([dict(a=a["key"], k=p[1], q=p[2], h=p[3], s=p[4], n=p[5]) for a in TABS for p in a["puzzles"]], ensure_ascii=False, separators=(",", ":")).replace("},{", "},\n{") + ";\n")
        def block(t, name):
            """A script with its TX block replaced by the wording in <lang>/<name>.txt."""
            en = t[t.index("  var TX = {"):t.index("  /* TX-END */")]; tx = open(os.path.join(D, name + ".txt"), encoding="utf-8").read()
            keys = lambda x: re.findall(r"(?:^|[\s{,])([a-z]\w*): (?=[\"\[])", re.sub(r'"(?:[^"\\]|\\.)*"', '""', x)); assert sorted(keys(en)) == sorted(keys(tx)), (l, name, set(keys(en)) ^ set(keys(tx)))
            shape = lambda x: sorted(re.findall(r"\{\d\}", x)); size = lambda x: x.count('", "')
            assert shape(en) == shape(tx) and size(en) == size(tx), (l, name, "number of {0} marks or list items differs", len(shape(en)), len(shape(tx)), size(en), size(tx))
            return t.replace(en, "  var TX = {\n    " + tx.strip().replace("\n", "\n    ") + "\n  };\n")
        for name in ("lab", "code"):
            _wr("js/kids-%s-%s.js" % (name, l), "/* Built by _dev/tools/build_bright_langs.py from kids-%s.js and _dev/work/bright-kids/%s/%s.txt. Do not edit here. */\n" % (name, l, name) + block(rd("js/kids-%s.js" % name), name))
        # scripts: the English script with its wording replaced
        cur, src, P = None, {}, {"bright-kids": [], "kids-plan": []}
        for a, b in pairs("js.txt", l):
            if a == "FILE": cur = b.strip()
            else: P[cur].append((a, b))
        left = []
        for f, L in P.items():
            t = rd("js/%s.js" % f)
            if f == "kids-plan": t = block(t, "plan")
            for a, b in sorted(L, key=lambda x: -len(x[0])):
                if a not in t: left.append("not in %s.js: %s" % (f, a)); continue
                t = t.replace(a, b)
            t = t.replace('"js/kids-plan/age-"', '"js/kids-plan/%s/age-"' % l)
            if f == "kids-plan":
                k = re.search(r"  function slug\(a\) \{.*\}\n", t).group(0)
                t = t.replace(k, '  /* years that exist in this language; the others open in English */\n  var HAVE = %s;\n  function slug(a) { var n = pageAge(a), x = HAVE.indexOf(n) < 0 ? "" : "%s"; return n === 0 ? "kids-learning-plan-0-3-years" + x + ".html" : "kids-learning-plan-age-" + n + x + ".html"; }\n' % (json.dumps(YEARS), LANGS[l][0]))
            code = re.sub(r"/\*.*?\*/", "", t, flags=re.S)
            for q in re.findall(r'"((?:[^"\\\n]|\\.)*)"', code):
                w = re.sub(OKWORDS, "", q)
                if re.search(r"[A-Z][a-z]+|[a-z]{2,} [a-z]{2,}", w) and not re.search(r"^(M[-\d]|\.kp|bk-|kp-|cr-|is-)|[{}=;()]|\.html|data-|use strict|\.bk-puz|viewBox|^\[|^#|^https?:|^(Enter|STRONG|DOMContentLoaded)$|assertive|translate", w): left.append("%s.js English: %s" % (f, q))
            _wr("js/%s-%s.js" % (f, l), t.replace("/* ", "/* Built by _dev/tools/build_bright_langs.py from %s.js: change that file or js.txt, not this one. */\n/* " % f, 1))
        un = [a for a in list(exact) + [p[2] for p in pats] if a not in used]
        if miss or left:
            open("/tmp/bk-missing-%s.txt" % l, "w", encoding="utf-8").write("\n".join(list(dict.fromkeys(miss)) + ["-- scripts"] + left) + "\n")
            print(l, "MISSING", len(set(miss)), "page texts,", len(left), "script texts: see /tmp/bk-missing-%s.txt" % l); MISSING.append(l)
        if un: print(l, "unused wording:", len(un), un[:5])
    finally:
        shell, wr = _shell, _wr; LDIR = ""
        globals().update(EN)
MISSING = []
for l in LANGS:
    if os.path.exists(os.path.join(SRC, l, "ages.py")): make_lang(l)

# language switch and hreflang on every page that exists in more than one language
for base_slug in sorted(set().union(*MADE.values())):
    have = [("en", base_slug, "English")] + [(l, loc(base_slug, l), LANGS[l][1]) for l in LANGS if base_slug in MADE[l]]
    alt = "".join('    <link rel="alternate" hreflang="%s" href="%s%s">\n' % (l, URL, s) for l, s, _ in have) + '    <link rel="alternate" hreflang="x-default" href="%s%s">\n' % (URL, base_slug)
    for l, s, _ in have:
        sw = '<div class="lang-switch ls-light no-print" role="navigation" aria-label="Language">%s</div>\n' % "".join('<a href="%s" hreflang="%s" lang="%s"%s>%s</a>' % (x, k, k, ' aria-current="true"' if k == l else "", n) for k, x, n in have)
        t = rd(s); m = re.search(r'\s*<link rel="canonical"[^>]*>\n', t)
        t = re.sub(r'    <link rel="alternate" hreflang="[^>]*>\n', "", t); m = re.search(r'<link rel="canonical"[^>]*>\n', t)
        wr(s, (t[:m.end()] + alt + t[m.end():]).replace("<!-- bk:lang -->", sw))
