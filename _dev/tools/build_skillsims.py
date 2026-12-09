# Eleven hands-on skill simulators (SKSIM, js/skillsim.js; sources _dev/work/sk-*.js). Same page pattern as build_loadsims.py.
# Each page is built from the matching surgery-simulator page (same hub and breadcrumb), the practical guide is written into
# the same page (no separate guide page, so nothing repeats iol-injectors-cartridges-guide.html).
# Also: sitemap, search index, dashboard entries, Simulators hub tiles and count, "Practise it" boxes on related blog
# articles (class ld-ptr; bv-ptr boxes are left alone), and the site-wide counts (dashboard page count, subject and use-tag
# counts, "All simulators: N hands-on tools"). Idempotent. Usage: python3 -I _dev/tools/build_loadsims.py <site>
# Afterwards: python3 -I _dev/tools/hub_index_sync.py <site>; python3 -I _dev/tools/selfhost_heads.py <site>; check.py.
import sys, os, re, json, html, glob
os.chdir(sys.argv[1]); B = 'https://www.sadbhaavclinic.com/'
VER = 'skillsim.js?v=20261209'; DATE = '2026-12-09'
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
AUDL = {'P': ('for-pg-residents.html', 'PG residents'), 'O': ('for-practising-ophthalmologists.html', 'Practising ophthalmologists'),
        'T': ('optometry.html', 'Optometrists'), 'A': ('allied-eye-care.html', 'Allied eye-care staff')}
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'

W = '_dev/work/'
parts = ['sk-core.js', 'sk-a.js', 'sk-b.js', 'sk-c.js', 'sk-tail.js']
js = '\n'.join(open(W + f, encoding='utf-8').read() for f in parts)
open('js/skillsim.js', 'w', encoding='utf-8').write(js); print('js/skillsim.js', len(js), 'bytes')

def A(title, body, tips, limit): return {'title': title, 'body': body, 'tips': tips, 'limit': limit}

P = json.load(open('_dev/work/sk-pages.json', encoding='utf-8'))
for p in P:
    p['analogy'] = A(*p['analogy'])
    p['related'] = [tuple(r) for r in p['related']]
    p['tile'] = tuple(p['tile'])
STYLE = open('_dev/work/bv-analogy-style.html', encoding='utf-8').read().strip()
def ul(items): return '<ul>' + ''.join('<li>' + i + '</li>' for i in items) + '</ul>'
def ol(items): return '<ol>' + ''.join('<li>' + i + '</li>' for i in items) + '</ol>'
def analogy(p):
    a = p['analogy']; aid = 'an-sk-' + p['mod']
    return ('<aside class="analogy-box" aria-labelledby="' + aid + '">\n<p class="analogy-tag"><span class="fa fa-lightbulb-o" aria-hidden="true"></span>Think of it this way</p>\n'
            '<h3 id="' + aid + '">' + a['title'] + '</h3>\n<p>' + a['body'] + '</p><div class="analogy-tips"><p style="margin:0 0 4px"><strong>Remember</strong></p>' + ul(a['tips']) + '</div>\n'
            '<p class="analogy-limit"><strong>Where the comparison stops:</strong> ' + a['limit'] + '</p>\n</aside>\n')
def body(p):
    return ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n'
     '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p>' + ul(p['key']) + '</div>\n'
     '<p class="lead">' + p['lead'] + '</p>\n' + p['grad'] + '\n'
     '<h2 id="sim" class="grad-section">The simulator</h2>\n<div id="sim-sk-' + p['mod'] + '"></div>\n'
     '<script src="js/' + VER + '"></script>\n<script>SKSIM.' + p['mod'] + '(document.getElementById("sim-sk-' + p['mod'] + '"));</script>\n'
     '<noscript><p>The simulator needs JavaScript. The guide below still explains every step.</p></noscript>\n'
     '<p class="grad-note"><strong>A teaching model.</strong> This simulator reproduces the steps, checks and common errors, not the feel of real instruments, and the drawings are not to scale. Always follow your unit’s protocols and the instructions for each product and device. It does not replace wet-lab practice or supervised surgery. Original drawings and code.</p>\n'
     '<h2 id="how" class="grad-section">How to use it</h2>' + ol(p['how']) + '\n'
     + analogy(p) +
     '<h2 id="guide" class="grad-section">' + p['tech_h'] + '</h2>' + ol(p['tech']) + '\n' + p['extra'] + '\n'
     '<h2 id="mistakes" class="grad-section">Common mistakes</h2>' + ul(p['mistakes']) + '\n'
     '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + json.dumps(p['cards'], ensure_ascii=False) + '</script></div>\n'
     '<script src="js/selftest.js?v=20261106" defer></script>\n'
     '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>\n<ul style="font-size:14px;">\n' + ''.join('<li>' + s + '</li>\n' for s in p['src']) + '</ul>\n</div><!--/s3-add-->\n')

for p in P:
    t = open(p['tpl'], encoding='utf-8').read(); TPL = p['tpl']
    OLD_H1 = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', t).group(1)
    OLD_CRUMB = re.search(r'"position": 4,\s*"name": "([^"]*)"', t).group(1)
    t = t.replace(OLD_H1, p['h1'])
    t = re.sub(r'<title>.*?</title>', '<title>' + html.escape(p['title'], quote=False) + '</title>', t, count=1, flags=re.S)
    d = html.escape(p['desc'])
    for k in ['name="description"', 'property="og:description"', 'name="twitter:description"']:
        t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), t, count=1)
    for k in ['property="og:title"', 'name="twitter:title"']:
        t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(p['h1']) + m.group(2), t, count=1)
    t = re.sub(r'("description": ")[^"]*(")', lambda m: m.group(1) + p['desc'].replace('"', '') + m.group(2), t, count=1)
    t = re.sub(r'"datePublished": "[^"]*"', '"datePublished": "' + DATE + '"', t, count=1)
    t = re.sub(r'"dateModified": "[^"]*"', '"dateModified": "' + DATE + '"', t, count=1)
    t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + p['crumb'] + m.group(2), t, count=1)
    t = t.replace(B + TPL, B + p['f'])
    t = re.sub(r'<div class="share-links".*?</div>', '<div class="sharethis-inline-share-buttons"></div>', t, count=1, flags=re.S)  # selfhost_heads.py rebuilds it for this page
    aud = '<p class="rpc-aud" data-aud="' + p['aud'] + '">For: ' + ' · '.join('<a href="' + AUDL[c][0] + '">' + AUDL[c][1] + '</a>' for c in p['aud']) + '</p>'
    t = re.sub(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>', aud, t, count=1)
    a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:')
    b = t.find('<div class="rpc-cta"', a); c = t.index('<div class="cite-box"', a)
    if b < 0 or b > c: b = c
    t = t[:a] + body(p) + t[b:]
    t = re.sub(r'(<p class="cite-text"[^>]*>Patel D\. ).*?(\. RPC Rounds)', lambda m: m.group(1) + html.escape(p['h1'], quote=False) + m.group(2), t, count=1)
    t = t.replace('Updated November 2026.', 'Updated December 2026.')
    rel = '  <ul class="list-unstyled">\n' + ''.join('          <li><a href="' + h + '">' + n + '</a></li>\n' for h, n in p['related']) + '  </ul>'
    t = re.sub(r'(<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + rel, t, count=1, flags=re.S)
    if 'id="analogy-box"' not in t: t = t.replace('</head>', STYLE + '\n</head>', 1)
    if 'range-steps.js' not in t:
        i = t.rfind('</body>'); t = t[:i] + '<script src="js/range-steps.js?v=20261207" defer></script>\n' + t[i:]
    assert 'surgsim.js' not in t and 'clinicsim.js' not in t and 'bvsim.js' not in t, p['f']
    assert OLD_H1 not in t, p['f']
    assert '"name": "' + OLD_CRUMB + '"' not in t, p['f']
    left = t.replace('href="' + TPL + '"', '')
    assert TPL not in left, (p['f'], left[left.index(TPL) - 200:left.index(TPL) + 80])
    open(p['f'], 'w', encoding='utf-8').write(t)
print('pages', len(P))

# sitemap
sm = open('sitemap.xml', encoding='utf-8').read(); o = sm
for p in P:
    if '/' + p['f'] + '</loc>' not in sm:
        sm = sm.replace('</urlset>', '  <url>\n    <loc>' + B + p['f'] + '</loc>\n    <lastmod>' + DATE + '</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>')
if sm != o: open('sitemap.xml', 'w', encoding='utf-8').write(sm); print('sitemap updated')
# search index
sp = 'site-search/search-index.json'; si = json.load(open(sp, encoding='utf-8')); have = {x['url'] for x in si}; n = 0
for p in P:
    if p['f'] not in have: si.append({'title': p['h1'], 'url': p['f'], 'desc': p['desc']}); n += 1
if n: json.dump(si, open(sp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('search index +', n)
# learning dashboard
dp = 'resident-learning-dashboard.html'; t = open(dp, encoding='utf-8').read(); o = t
m = re.search(r'DATA=(\[.*?\]);?\n', t, re.S); DATA = json.loads(m.group(1)); urls = {x['url'] for x in DATA}
for p in P:
    if p['f'] not in urls: DATA.append({'url': p['f'], 't': p['h1'], 's': p['reg'][0], 'u': p['reg'][1]})
DATA.sort(key=lambda x: x['url']); t = t[:m.start(1)] + json.dumps(DATA, ensure_ascii=False) + t[m.end(1):]
m2 = re.search(r'var AUD=(\{.*?\});', t, re.S); AUDD = json.loads(m2.group(1))
for p in P: AUDD[p['f']] = p['aud']
AUDD = dict(sorted(AUDD.items())); t = t[:m2.start(1)] + json.dumps(AUDD, ensure_ascii=False, separators=(',', ':')) + t[m2.end(1):]
if t != o: open(dp, 'w', encoding='utf-8').write(t); print('dashboard now', len(DATA), 'pages')

# Simulators hub tiles and count
hp = 'eye-simulators.html'; s = open(hp, encoding='utf-8').read(); o = s
for p in P:
    if 'href="' + p['f'] + '"' in s: continue
    sec, name, sub, where, ref = p['tile']
    tile = '<a class="dr-tile" href="' + p['f'] + '"><strong>' + name + '</strong><span>' + sub + '</span></a>'
    i0 = s.index('<h2 id="' + sec + '" class="grad-section">'); j0 = s.index('</div>', s.index('<div class="dr-grid">', i0))
    if where == 'end': k = j0
    else:
        k = s.find('<a class="dr-tile" href="' + ref + '">', i0, j0); assert k > 0, (p['f'], ref)
        if where == 'after': k = s.index('</a>', k) + 4
    s = s[:k] + tile + s[k:]
nall = len(set(re.findall(r'<a class="dr-tile" href="([^"#]+)"', s.split('<h2 id="vision"')[1].split('<h2 id="more"')[0])))
s = re.sub(r'<li>\d+ free simulators and practice tools', '<li>' + str(nall) + ' free simulators and practice tools', s, count=1)
for pat in [r'(Eye Simulators: )\d+( Free Hands-On)', r'(All )\d+( free RPC Rounds simulators)']:
    s = re.sub(pat, lambda m: m.group(1) + str(nall) + m.group(2), s)
if s != o: open(hp, 'w', encoding='utf-8').write(s)
print('hub tools listed:', nall)

# "Practise it" pointers (class sk-ptr; one box per article listing every matching skill simulator; bv-ptr and ld-ptr boxes are left alone)
from collections import OrderedDict
on = OrderedDict()
for p in P:
    for f in p['ptr_on']: on.setdefault(f, []).append(p)
n = 0
for f, ps in on.items():
    fn = f + '.html'; s = open(fn, encoding='utf-8').read(); o = s
    if 'theme-clinic' in re.search(r'<body[^>]*>', s).group(0): print('skip clinic page', fn); continue
    s = re.sub(r'\n?<div class="sk-ptr".*?</div><!--/sk-ptr-->', '', s, flags=re.S)
    ps = [q for q in ps if q['f'] != fn]
    if not ps: continue
    items = ''.join('<li><a href="' + q['f'] + '" ' + LS + '>' + q['crumb'] + '</a>: ' + q['ptr'] + '</li>' for q in ps)
    box = ('<div class="sk-ptr" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;margin:0 0 16px;">'
           '<strong>Practise it:</strong>' + ('<ul style="margin:4px 0 0;padding-left:20px">' + items + '</ul>' if len(ps) > 1 else ' ' + items[4:-5]) + '</div><!--/sk-ptr-->')
    if '<p class="lead">' in s:
        i = s.index('<p class="lead">'); i = s.index('</p>', i) + 4
        while True:
            m = re.match(r'\s*<div class="(bv|ld)-ptr".*?</div><!--/(bv|ld)-ptr-->', s[i:], re.S)
            if not m: break
            i += m.end()
    else:
        i = s.find('<div class="cite-box'); assert i > 0, fn
    s = s[:i] + '\n' + box + s[i:]
    if s != o: open(fn, 'w', encoding='utf-8').write(s); n += 1
print('pointer boxes on', n, 'pages')

# site-wide counts: dashboard pages, subject and use-tag counts (register.py count pass), "All simulators" tile
N = len(DATA); sc = {}; uc = {}
for x in DATA:
    for c in x['s']: sc[c] = sc.get(c, 0) + 1
    for c in x['u']: uc[c] = uc.get(c, 0) + 1
n = 0
for f in glob.glob('*.html'):
    t = open(f, encoding='utf-8').read(); o = t
    t = re.sub(r'Filter all \d+ pages', 'Filter all ' + str(N) + ' pages', t)
    t = re.sub(r'(href="resident-learning-dashboard\.html\?s=([A-Z])" title="See all )\d+( pages in the Learning Dashboard">)\d+',
               lambda m: m.group(1) + str(sc.get(m.group(2), 0)) + m.group(3) + str(sc.get(m.group(2), 0)), t)
    t = re.sub(r'(href="resident-learning-dashboard\.html\?u=([A-Z])"[^>]*>[^<]*<i>)\d+', lambda m: m.group(1) + str(uc.get(m.group(2), 0)), t)
    t = re.sub(r'(<small>)\d+( hands-on tools)', lambda m: m.group(1) + str(nall) + m.group(2), t)
    t = re.sub(r'(all )\d+( eye simulators)', lambda m: m.group(1) + str(nall) + m.group(2), t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); n += 1
print('dashboard pages', N, 'subjects', sc, 'uses', uc, '; pages with counts updated', n)
