# Eight clinical decision trainers for subspecialty gaps (2026-12-11). Modules in _dev/work/m-gap.js; js/casesim.js = surgsim-core.js + m-gap.js (built at the top),
# loaded only by these eight pages, so no other page's cache tag changes. Run AFTER build_refrsims.py.
# Builds each page from the retinal laser simulator page, then adds sitemap entries, surgery-simulator tiles and pointers. Idempotent.
# Usage: python3 -I _dev/tools/build_gapsims.py [site]; then run bk/register.py (dashboard, search, counts) and hub_index_sync.py.
import sys, os, re, json, html
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'); B = 'https://www.sadbhaavclinic.com/'
TPL = 'retinal-laser-prp-barrage-simulator.html'; VER = 'casesim.js?v=20261211'; DATE = '2026-12-11'
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
AUDL = {'P': ('for-pg-residents.html', 'PG residents'), 'O': ('for-practising-ophthalmologists.html', 'Practising ophthalmologists'),
        'T': ('optometry.html', 'Optometrists'), 'A': ('allied-eye-care.html', 'Allied eye-care staff')}
HUBN = {'lens.html': 'Lens &amp; Cataract', 'retina.html': 'Retina', 'glaucoma.html': 'Glaucoma', 'cornea.html': 'Cornea &amp; Refractive',
        'pediatricophthalmology.html': 'Paediatric Ophthalmology', 'oculartrauma.html': 'Ocular Trauma', 'uvea.html': 'Uvea', 'oculoplasty.html': 'Oculoplasty'}
TREAT = {'lens.html': ('cataract-surgery.html', 'Cataract Surgery'), 'retina.html': ('retina-treatment.html', 'Retina Treatment'), 'glaucoma.html': ('glaucoma-treatment.html', 'Glaucoma Treatment'),
         'cornea.html': ('lasik-treatment.html', 'Cornea and LASIK Treatment'), 'pediatricophthalmology.html': ('squint-treatment.html', 'Children’s Eye and Squint Treatment'),
         'oculartrauma.html': ('eye-injury-emergency-treatment.html', 'Eye Injury Treatment'),
         'uvea.html': ('eyedepartment.html', 'the Eye Department'), 'oculoplasty.html': ('oculoplasty-treatment.html', 'Oculoplasty Treatment')}


W = '_dev/work/'
core = open(W + 'surgsim-core.js', encoding='utf-8').read()
open('js/casesim.js', 'w', encoding='utf-8').write(core.replace(' /*__MODULES__*/', open(W + 'm-gap.js', encoding='utf-8').read() + '\n'))
exec(open('_dev/tools/gapsims_pages.py', encoding='utf-8').read())

def ul(items): return '<ul>' + ''.join('<li>' + i + '</li>' for i in items) + '</ul>'
def ol(items): return '<ol>' + ''.join('<li>' + i + '</li>' for i in items) + '</ol>'
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'

def body(p):
    return ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n'
     '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p>' + ul(p['key']) + '</div>\n'
     '<p class="lead">' + p['lead'] + '</p>\n'
     '<p class="grad-note"><strong>Part of the</strong> <a href="surgery-simulator.html">Surgery Simulator</a>: practise procedures step by step, from cataract surgery to lasers and emergencies.</p>\n'
     '<h2 id="sim" class="grad-section">The simulator</h2>\n<div id="sim-' + p['mod'] + '"></div>\n'
     '<script src="js/' + VER + '"></script>\n<script>SURGSIM.' + p['mod'] + '(document.getElementById("sim-' + p['mod'] + '"));</script>\n'
     '<noscript><p>The simulator needs JavaScript. The notes below still explain every step.</p></noscript>\n'
     '<p class="grad-note"><strong>A teaching model.</strong> This simulator reproduces the decisions and the visible signs, not the feel of real tissue or exact anatomy. It does not replace supervised practice. Doses and settings vary: follow your own unit’s protocol. Original drawings and code.</p>\n'
     '<h2 id="how" class="grad-section">How to use it</h2>' + ol(p['how']) + '\n'
     '<h2 id="technique" class="grad-section">' + p['tech_h'] + '</h2>' + ol(p['tech']) + '\n'
     + p.get('extra', '') +
     '<h2 id="mistakes" class="grad-section">Common mistakes</h2>' + ul(p['mistakes']) + '\n'
     '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + json.dumps(p['cards'], ensure_ascii=False) + '</script></div>\n'
     '<script src="js/selftest.js?v=20261106" defer></script>\n'
     '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>\n<ul style="font-size:14px;">\n' + ''.join('<li>' + s + '</li>\n' for s in p['src']) + '</ul>\n</div><!--/s3-add-->\n')

TPLT = open(TPL, encoding='utf-8').read()
OLD_H1 = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', TPLT).group(1)
for p in P:
    t = TPLT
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
    hubn = HUBN[p['hub']]
    t = re.sub(r'("position": 3,\s*"name": ")[^"]*(",\s*"item": ")[^"]*(")', lambda m: m.group(1) + html.unescape(hubn) + m.group(2) + B + p['hub'] + m.group(3), t, count=1)
    t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + p['crumb'] + m.group(2), t, count=1)
    t = t.replace('<span class="mr-2"><a href="retina.html">Retina <i', '<span class="mr-2"><a href="' + p['hub'] + '">' + hubn + ' <i', 1)
    t = t.replace(B + TPL, B + p['f'])
    aud = '<p class="rpc-aud" data-aud="' + p['aud'] + '">For: ' + ' · '.join('<a href="' + AUDL[c][0] + '">' + AUDL[c][1] + '</a>' for c in p['aud']) + '</p>'
    t = re.sub(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>', aud, t, count=1)
    a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:')
    b = t.index('<div class="cite-box"'); t = t[:a] + body(p) + t[b:]
    t = re.sub(r'(<p class="cite-text"[^>]*>Patel D\. ).*?(\. RPC Rounds)', lambda m: m.group(1) + html.escape(p['h1'], quote=False) + m.group(2), t, count=1)
    tr = TREAT[p['hub']]
    t = t.replace('<a href="retina-treatment.html">Retina Treatment at Sadbhaav</a>', '<a href="' + tr[0] + '">' + tr[1] + ' at Sadbhaav</a>', 1)
    rel = '  <ul class="list-unstyled">\n' + ''.join('          <li><a href="' + h + '">' + n + '</a></li>\n' for h, n in p['related']) + '  </ul>'
    t = re.sub(r'(<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + rel, t, count=1, flags=re.S)
    import sys as _s; _s.path.insert(0, '_dev/tools'); from selfhost_heads import share_block
    t = re.sub(r'<link\s+rel="canonical"\s+href="[^"]+"', '<link rel="canonical" href="' + B + p['f'] + '"', t, count=1)
    t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(B + p['f'], p['title'], True), t, count=1, flags=re.S)
    left = t.replace('href="' + TPL + '"', '')
    assert TPL not in left, (p['f'], left[left.index(TPL) - 200:left.index(TPL) + 80])
    open(p['f'], 'w', encoding='utf-8').write(t)
print('pages', len(P))

# sitemap (register.py adds only missing entries; add them here with today's date)
sm = open('sitemap.xml', encoding='utf-8').read()
for p in P:
    if '/' + p['f'] + '</loc>' not in sm:
        sm = sm.replace('</urlset>', '  <url>\n    <loc>' + B + p['f'] + '</loc>\n    <lastmod>' + DATE + '</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write(sm)

# surgery-simulator tiles
s = open('surgery-simulator.html', encoding='utf-8').read(); o = s
if 'id="decisions"' not in s:
    s = s.replace('<h2 id="clinic" class="grad-section">', '<h2 id="decisions" class="grad-section">Clinic decisions and grading</h2><p>Case-based decision trainers and grading practice: what to grade, which tests to send, what to do first.</p><div class="dr-grid"></div>\n<h2 id="clinic" class="grad-section">', 1)
for p in P:
    if 'href="' + p['f'] + '"' in s: continue
    sec, name, sub = p['tile']
    i = s.index('<h2 id="' + sec + '" class="grad-section">'); j = s.index('</div>', s.index('<div class="dr-grid">', i))
    s = s[:j] + '<a class="dr-tile" href="' + p['f'] + '"><strong>' + name + '</strong><span>' + sub + '</span></a>' + s[j:]
if s != o: open('surgery-simulator.html', 'w', encoding='utf-8').write(s); print('surgery-simulator tiles')

# eye-simulators tiles
s = open('eye-simulators.html', encoding='utf-8').read(); o = s
for p in P:
    if 'href="' + p['f'] + '"' in s: continue
    sec, name, sub = p['tile']; i = s.index('<h2 id="' + p['etile'] + '" class="grad-section">'); j = s.index('</div>', s.index('<div class="dr-grid">', i))
    s = s[:j] + '<a class="dr-tile" href="' + p['f'] + '"><strong>' + name + '</strong><span>' + sub + '</span></a>' + s[j:]
if s != o: open('eye-simulators.html', 'w', encoding='utf-8').write(s); print('eye-simulators tiles')

# related-posts links on the articles (add one line to their Related Posts list)
for p in P:
    for f in p.get('rel_on', []):
        f += '.html'; s = open(f, encoding='utf-8').read()
        if 'href="' + p['f'] + '"' in s: continue
        m = re.search(r'<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*<ul class="list-unstyled">', s)
        if not m: print('  no related list', f); continue
        s = s[:m.end()] + '\n          <li><a href="' + p['f'] + '">' + p['crumb'] + '</a></li>' + s[m.end():]
        open(f, 'w', encoding='utf-8').write(s); print('  related', f)

# pointers
n = 0
for p in P:
    cls = 'pq-ptr-' + p['mod']
    PTR = ('<p class="' + cls + '" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;">'
           '<strong>Practise it:</strong> the <a href="' + p['f'] + '" ' + LS + '>' + p['ptr_name'] + '</a>. ' + p['ptr'] + '</p>')
    PTR = PTR.replace('>rOP laser simulator<', '>ROP laser simulator<').replace('>rGP lens fitting simulator<', '>RGP lens fitting simulator<').replace('>ahmed valve simulator<', '>Ahmed valve simulator<')
    for f in p['ptr_on']:
        f += '.html'; s = open(f, encoding='utf-8').read(); o = s
        s = re.sub(r'\n?<p class="' + cls + '".*?</p>', '', s)
        if '<p class="lead">' in s:
            i = s.index('<p class="lead">'); i = s.index('</p>', i) + 4; s = s[:i] + '\n' + PTR + s[i:]
        else:
            i = s.find('<div class="cite-box'); assert i > 0, f; s = s[:i] + PTR + '\n' + s[i:]
        if s != o: open(f, 'w', encoding='utf-8').write(s); n += 1; print('  changed', f)
print('pointers', n)

# trauma hub has no index list for trainers: add the chemical injury trainer to its "Practise repairs" line
s = open('oculartrauma.html', encoding='utf-8').read()
if 'chemical-eye-injury-emergency-simulator.html' not in s:
    s = s.replace('>lid laceration repair</a>.</p>', '>lid laceration repair</a>; and the first minutes of a <a href="chemical-eye-injury-emergency-simulator.html" ' + LS + '>chemical injury</a>.</p>', 1)
    open('oculartrauma.html', 'w', encoding='utf-8').write(s); print('oculartrauma pointer')
