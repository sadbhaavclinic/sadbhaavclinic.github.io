# Lens chooser and glasses pictures in Gujarati and Hindi (1 Jan 2027, queue 252).
# Usage: python3 -I _dev/tools/build_iol_glasses_langs.py <site>    Safe to repeat. Order: build_iol_glasses.py, this, link_lens_chooser.py.
# Words: _dev/work/iol-glasses-langs.json. Writes js/iol-glasses-gu.js, js/iol-glasses-hi.js, which-lens-fits-me-gujarati.html, which-lens-fits-me-hindi.html,
# their sitemap and search entries, and the language links on iol-vision-simulator.html (ig:lang, ig:alt marks).
import html, json, os, re, sys
os.chdir(sys.argv[1]); VER = '20270101'; B = 'https://www.sadbhaavclinic.com/'
rd = lambda f: open(f, encoding='utf-8').read()
def wr(f, t): open(f, 'w', encoding='utf-8').write(t)
W = json.loads(rd('_dev/work/iol-glasses-langs.json')); J = rd('js/iol-glasses.js')
D = json.loads(re.search(r'/\*json\*/(.*?)/\*end\*/', J, re.S).group(1))
PG = {'gu': 'which-lens-fits-me-gujarati.html', 'hi': 'which-lens-fits-me-hindi.html'}; EN = 'iol-vision-simulator.html'
# every English text in the script must have a translation, and no translation may be left over
need = {x for t in D['tasks'] for x in t[2:]} | {x for L in D['lenses'].values() for x in [L['n'], L['s'], L['sum'], L['night'], L['mind'], *L['notes'].values()]}
need |= set(re.findall(r"_\('([^']+)'\)", J)) | {x for x in re.findall(r"\bt\([^()']*(?:\([^()]*\)[^()']*)*'#[0-9A-Fa-f]+', '([^']+)'", J)}
have = {r[0] for r in W['text']}; only = set(W['english_page_only'])
assert need - only == have, ('missing', need - only - have, 'not used', have - need)
ALT = ''.join('<link rel="alternate" hreflang="%s" href="%s%s">\n' % (l, B, f) for l, f in [('en', EN), *PG.items()])
src = re.search(r'Where this comes from</summary>.*?(<ol>.*?</ol>)', rd(EN), re.S).group(1)
for n, (l, f) in enumerate(PG.items(), 1):
    T = {r[0]: r[n] for r in W['text']}; P = W['page'][l]; e = lambda s: html.escape(s, quote=True)
    assert all(T.values()), l
    wr('js/iol-glasses-%s.js' % l, '/* Written by _dev/tools/build_iol_glasses_langs.py from _dev/work/iol-glasses-langs.json */\nwindow.IOLG_T = %s;\n' % json.dumps(T, ensure_ascii=False, indent=1))
    t = rd('intravitreal-injection-%s.html' % {'gu': 'gujarati', 'hi': 'hindi'}[l])
    t = re.sub(r'<link rel="stylesheet" href="css/patient-play\.css[^>]*>\n?|<script src="js/patient-play\.js[^>]*></script>\n?|<!--pp-->.*?<!--/pp-->\n?', '', t, flags=re.S)  # that page has an animation, this one does not
    old = 'intravitreal-injection-%s.html' % {'gu': 'gujarati', 'hi': 'hindi'}[l]
    full = P['title'] + ' | Sadbhaav'
    t = re.sub(r'<title>.*?</title>', lambda m: '<title>%s</title>' % e(full), t, count=1, flags=re.S)
    t = re.sub(r'(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*', lambda m: m.group(1) + e(P['title']), t)
    t = re.sub(r'(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*', lambda m: m.group(1) + e(P['desc']), t)
    t = re.sub(r'<meta name="keywords"[^>]*>\n?', '', t)
    t = re.sub(r'<script type="application/ld\+json">(?:(?!</script>).)*?"@type": "FAQPage".*?</script>\n?', '', t, flags=re.S)
    crumb = re.search(r'"position": 4,\s*"name": "([^"]+)"', t).group(1)
    t = re.sub(r'("position": 4,\s*"name": ")[^"]+', lambda m: m.group(1) + P['short'], t)
    t = t.replace('<span>%s <i class="fa fa-chevron-right"></i></span></p>' % crumb, '<span>%s <i class="fa fa-chevron-right"></i></span></p>' % P['short'])
    t = re.sub(r'<h1 class="mb-0 bread">.*?</h1>', lambda m: '<h1 class="mb-0 bread">%s</h1>' % P['h1'], t, flags=re.S)
    t = re.sub(r'<h2 class="mb-0 bread h3">.*?</h2>', lambda m: '<h2 class="mb-0 bread h3">%s</h2>' % P['h2'], t, flags=re.S)
    t = re.sub(r'(<link rel="alternate" hreflang=[^>]*>\s*)+', '', t)
    t = t.replace(old, PG[l]).replace('</head>', ALT + '<link rel="stylesheet" href="css/iol-glasses.css?v=%s">\n</head>' % VER, 1)
    a = t.index('<section class="ftco-section intl-page">'); z = t.index('</section>', a) + len('</section>'); body = t[a:z]
    strip = re.search(r'<nav class="fest-strip".*?</nav>', body, re.S).group(0).replace(' class="on" aria-current="page"', '')
    strip = re.sub(r'<a href="%s">.*?</a>' % PG[l], '', strip)      # the template's own link, renamed above
    tpl = re.search(r'<a href="(%s)"[^>]*>(.*?)</a>' % re.escape(old), rd(old).split('class="fest-strip"')[1])
    strip = strip.replace('<div>', '<div><a href="%s" class="on" aria-current="page">%s</a>%s' % (PG[l], P['short'], '<a href="%s">%s</a>' % (old, tpl.group(2)) if tpl else ''), 1)
    call = re.search(r'<div class="intl-contact.*?</div></div>', body, re.S).group(0)
    Y = D['lenses'].values()
    tab = '<table class="ig-tab"><thead><tr><th scope="col">%s</th>%s</tr></thead><tbody>%s</tbody></table>' % (P['task'], ''.join('<th scope="col">%s</th>' % T[L['s']] for L in Y),
        ''.join('<tr><th scope="row">%s</th>%s</tr>' % (T[q[2]], ''.join('<td class="%s">%s</td>' % (L['r'][i], P[L['r'][i]]) for L in Y)) for i, q in enumerate(D['tasks'])))
    head = lambda i, h, s: '<section class="ftco-section pt-4 pb-0" id="%s"><div class="container"><div class="row justify-content-center pb-3"><div class="col-md-10 heading-section text-center"><h2>%s</h2><p>%s</p></div></div>' % (i, h, s)
    new = '''<section class="ftco-section intl-page pb-0"><div class="container"><div class="row justify-content-center"><div class="col-lg-10">
<p class="grad-note no-print ig-lang">%s</p>
<p class="lead">%s</p>
<p class="text-center mb-0"><a class="cr-btn ig-ghost" href="#glasses">%s</a></p>
</div></div></div></section>
%s<div id="ic"><noscript><p>%s</p></noscript></div></div></section>
%s<div id="ig"></div>
<div class="ig-foot"><p class="ig-note">%s</p>
<details class="ig-all"><summary>%s</summary><div class="ig-scroll" tabindex="0" role="region" aria-label="%s">%s</div><p class="ig-note mt-2 mb-0">%s</p></details>
<details class="ig-all"><summary>%s</summary><p class="ig-note mt-2 mb-0">%s</p><div lang="en">%s</div></details></div></div></section>
<section class="ftco-section intl-page pt-4"><div class="container"><div class="row justify-content-center"><div class="col-lg-10">
<p class="mt-3">%s</p>
<p class="text-muted" style="font-size:15px;">%s</p>
%s
%s
</div></div></div></section>''' % (P['other'], P['lead'], P['jump'], head('choose', P['short'], P['chs']), P['nos'], head('glasses', P['gh'], P['gs']), P['note'], P['tabs'], P['tabaria'], tab, P['tabn'], P['srcs'], P['srcp'], src, P['rel'], P['gen'], strip, call)
    t = t[:a] + new + t[z:]
    t = t.replace('</body>', '<script src="js/iol-glasses-%s.js?v=%s" defer></script><script src="js/iol-glasses.js?v=%s" defer></script>\n</body>' % (l, VER, VER), 1)
    wr(PG[l], t)
    s = rd('sitemap.xml')
    if PG[l] not in s: wr('sitemap.xml', s.replace('</urlset>', '  <url>\n    <loc>%s%s</loc>\n    <lastmod>2027-01-01</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>' % (B, PG[l])))
    raw = rd('site-search/search-index.json')
    ent = ' {\n  "title": %s,\n  "url": "%s",\n  "desc": %s\n }' % (json.dumps(P['title'], ensure_ascii=False), PG[l], json.dumps(P['desc'], ensure_ascii=False))
    if PG[l] in raw: raw = re.sub(r' \{\s*"title": "[^"]*",\s*"url": "%s",\s*"desc": "[^"]*"\s*\}' % PG[l], lambda m: ent, raw)
    else: i = raw.rindex('}') + 1 if raw.rstrip().endswith(']') else None; raw = raw[:i] + ',\n' + ent + raw[i:]
    json.loads(raw); wr('site-search/search-index.json', raw)
# language links on the English page
t = rd(EN); t = re.sub(r'<!-- ig:(lang|alt) -->.*?<!-- /ig:\1 -->\n?', '', t, flags=re.S)
assert 'hreflang="gu"' not in t
t = t.replace('</head>', '<!-- ig:alt -->' + ALT + '<!-- /ig:alt -->\n</head>', 1)
for i in ('choose', 'glasses'):
    m = re.search(r'id="%s">.*?</h2>\s*<p>.*?</p>' % i, t, re.S)
    t = t[:m.end()] + '<!-- ig:lang --><p class="ig-lang"><a href="%s#%s" hreflang="gu" lang="gu">ગુજરાતીમાં જુઓ</a> &middot; <a href="%s#%s" hreflang="hi" lang="hi">हिंदी में देखें</a></p><!-- /ig:lang -->' % (PG['gu'], i, PG['hi'], i) + t[m.end():]
wr(EN, t)
print('ok', len(have), 'texts')
