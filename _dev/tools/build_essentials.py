# Residency Essentials (25 Dec 2026). Usage: python3 _dev/tools/build_essentials.py <site folder>
# 1. writes images/essentials/*.svg  2. adds sections to 11 core pages  3. writes 4 new pages (from the steroid-induced-glaucoma.html template).
# Safe to run again: earlier insertions sit between ess markers and are replaced.
import sys, re, os, json, html, urllib.parse, subprocess
SITE = os.path.abspath(sys.argv[1]); W = os.path.join(SITE, '_dev/work/essentials'); sys.path.insert(0, W); os.chdir(SITE)
os.makedirs('images/essentials', exist_ok=True)
subprocess.run([sys.executable, '-I', os.path.join(W, 'figs.py'), 'images/essentials'], check=True, stdout=subprocess.DEVNULL)
import lib
for f in os.listdir('images/essentials'):
    if f.endswith('.svg'): lib.HGT[f[:-4]] = int(float(re.search(r'viewBox="0 0 560 ([\d.]+)"', open('images/essentials/' + f, encoding='utf-8').read(400)).group(1)))
from deep import DEEP
from newpages import NEWPAGES
from hub import HUB, ORDER
DATE = '2026-12-25'; SELF = '<script src="js/selftest.js?v=20261223" defer></script>'
B, E_ = '<!-- ess:begin -->', '<!-- ess:end -->'
def esc_json(o): return json.dumps(o, ensure_ascii=False).replace('</', '<\\/')
def strip_nav(f):
    if f not in [o[0] for o in ORDER]: return ''
    i = [o[0] for o in ORDER].index(f); p = ORDER[i - 1] if i else None; n = ORDER[i + 1] if i + 1 < len(ORDER) else None
    s = f'<strong><a href="residency-essentials.html">Residency Essentials</a>, topic {i + 1} of {len(ORDER)}.</strong>'
    if p: s += f' Before this: <a href="{p[0]}">{p[1]}</a>.'
    if n: s += f' Next: <a href="{n[0]}">{n[1]}</a>.'
    return f'\n{B}<div class="dr-note"><p style="margin:0">{s}</p></div>{E_}\n'
def quizhtml(qz, head): return f'\n{head}\n<div class="selftest" data-mode="quiz"><script type="application/json">{esc_json(qz)}</script></div>\n'
def key60_end(t): i = t.index('class="key60"'); return t.index('</ul></div>', i) + len('</ul></div>')
def heading(t, key):
    for m in re.finditer(r'<h[23]\b[^>]*>.*?</h[23]>', t, re.S):
        if key in m.group(0): return m
    raise SystemExit('heading not found: ' + key)

for f, d in DEEP.items():
    t = open(f, encoding='utf-8').read()
    t = re.sub(r'\n?' + re.escape(B) + r'.*?' + re.escape(E_) + r'\n?', '', t, flags=re.S)
    for key, where, body in d['blocks']:
        if body is None: continue
        m = heading(t, key)
        if where == 'before': pos = m.start()
        else: pos = min(x.start() + m.end() for x in [re.search(p, t[m.end():]) for p in (r'<h[23]\b', r'<div class="dr-note', r'<div class="s3-add')] if x)
        t = t[:pos] + f'{B}{body}{E_}\n' + t[pos:]
    H = (lambda i, x: lib.H2(i, x)) if d['style'] == 'h2' else (lambda i, x: lib.H3(i, x))
    tail = ''
    if d.get('cards'):
        m = re.search(r'(<div class="selftest" data-mode="cards">.*?<script type="application/json">)(.*?)(</script>)', t, re.S)
        if not m: tail += '\n<div class="selftest" data-mode="cards">' + H('ess-cards', 'Revise with flip cards').strip() + '<script type="application/json">' + esc_json([dict(f=a, b=b) for a, b in d['cards']]) + '</script></div>\n'
    if d.get('cards') and m:
        old = json.loads(m.group(2)); have = {c['f'] for c in old}; old += [dict(f=a, b=b) for a, b in d['cards'] if a not in have]
        t = t[:m.start(2)] + esc_json(old) + t[m.end(2):]
    if d.get('quiz'): tail += quizhtml([dict(q=a, o=b, a=c, e=e) for a, b, c, e in d['quiz']], H('ess-quiz', 'Check yourself'))
    ks = re.search(r'<h[23]\b[^>]*>Key sources</h[23]>', t)
    if ks:
        ul = t.index('</ul>', ks.end()); lis = [s for s in d['sources'] if re.sub(r'<[^>]+>', '', s)[:60] not in t]
        if lis: t = t[:ul] + B + ''.join(f'<li>{s}</li>' for s in lis) + E_ + t[ul:]
        pos = ks.start()
    else:
        tail += lib.H3('ess-sources', 'Key sources') + '<ul style="font-size:14px;">' + ''.join(f'<li>{s}</li>' for s in d['sources']) + '</ul>\n'
        h1 = t.index('<h1'); pos = min(x for x in [t.find('<div class="dr-note" id="desk-ref-link"', h1), t.find('<div class="rpc-cta" style', h1), t.find('<div class="cite-box"', h1)] if x > 0)
    if tail:
        if 'js/selftest.js' not in t: tail += SELF + '\n'
        t = t[:pos] + B + tail + E_ + '\n' + t[pos:]
    k = key60_end(t); t = t[:k] + strip_nav(f) + t[k:]
    t = re.sub(r'(Last updated: )\w+ 2026', r'\1December 2026', t, count=1); t = re.sub(r'(class="cite-text".*?Updated )\w+ 2026', r'\1December 2026', t, count=1, flags=re.S)
    t = re.sub(r'("dateModified": *")[\d-]+', r'\g<1>' + DATE, t)
    open(f, 'w', encoding='utf-8').write(t)

TPL = open('steroid-induced-glaucoma.html', encoding='utf-8').read()
OT = 'Steroid-Induced Glaucoma: Responders, Which Steroids Raise Pressure, Monitoring and Treatment (with Quiz)'
OD = re.search(r'<meta name="description" content="([^"]*)"', TPL).group(1)
MISCBOOK = re.search(r'<div class="rpc-cta" style=.*?</div>\n', open('poag-ocular-hypertension.html', encoding='utf-8').read(), re.S).group(0)
for p in [HUB] + NEWPAGES:
    t = TPL; e = lambda s: html.escape(s, quote=True)
    t = t.replace(urllib.parse.quote(OT + ' | RPC Rounds', safe=''), urllib.parse.quote(p['title'] + ' | RPC Rounds', safe=''))
    t = t.replace(OT, e(p['title'])).replace(OD, e(p['desc'])).replace('steroid-induced-glaucoma.html', p['file'])
    t = t.replace('"name": "Glaucoma",\n      "item": "https://www.sadbhaavclinic.com/glaucoma.html"', f'"name": "{p["hub"][0]}",\n      "item": "https://www.sadbhaavclinic.com/{p["hub"][1]}"')
    t = t.replace('"name": "Steroid-Induced Glaucoma"', f'"name": "{p["short"]}"').replace('<a href="glaucoma.html">Glaucoma <i', f'<a href="{p["hub"][1]}">{e(p["hub"][0])} <i')
    t = re.sub(r'"(datePublished|dateModified)": "[\d-]+"', lambda m: f'"{m.group(1)}": "{DATE}"', t)
    L_ = {'P': '<a href="for-pg-residents.html">PG residents</a>', 'O': '<a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a>', 'T': '<a href="optometry.html">Optometrists</a>'}
    t = re.sub(r'<p class="rpc-aud".*?</p>', f'<p class="rpc-aud" data-aud="{p["aud"]}">For: ' + ' · '.join(L_[c] for c in 'POT' if c in p['aud']) + '</p>', t, count=1)
    key = '<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>' + ''.join(f'<li>{k}</li>' for k in p['key']) + '</ul></div>\n'
    body = key + strip_nav(p['file']).replace(B, '').replace(E_, '') + p['body'].strip() + '\n' + lib.H2('quiz', p.get('quizhead', 'Check yourself')).rstrip() + '\n<div class="selftest" data-mode="quiz"><script type="application/json">' + esc_json(p['quiz']) + '</script></div>\n\n'
    body += '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + esc_json([dict(f=a, b=b) for a, b in p['cards']]) + '</script></div>\n' + SELF + '\n\n\n'
    a = t.index('<span id="grad-start"></span>') + len('<span id="grad-start"></span>'); b = t.index('<div class="s3-add">', a); t = t[:a] + '\n' + body + t[b:]
    ks = t.index('Key sources</h3>'); u0 = t.index('<ul', ks); u1 = t.index('</ul>', ks); t = t[:u0] + '<ul style="font-size:14px;">\n' + '\n'.join(f'<li>{s}</li>' for s in p['sources']) + '\n' + t[u1:]
    t = re.sub(r'<div class="rpc-cta" style=.*?</div>\n', lambda m: MISCBOOK, t, count=1, flags=re.S)
    t = re.sub(r'(class="cite-text".*?Updated )\w+ 2026', r'\1December 2026', t, count=1, flags=re.S)
    t = t.replace('<a href="glaucoma-treatment.html">Glaucoma Treatment at Sadbhaav</a>', f'<a href="{p["cta"][1]}">{p["cta"][0]}</a>', 1)
    r0 = t.index('<div class="related-posts'); u0 = t.index('<ul class="list-unstyled">', r0) + len('<ul class="list-unstyled">'); u1 = t.index('</ul>', u0)
    t = t[:u0] + ''.join(f'\n          <li><a href="{h}">{e(x)}</a></li>' for h, x in p['rel']) + '\n  ' + t[u1:]
    open(p['file'], 'w', encoding='utf-8').write(t)

# ---- links in from the resident pages
def edit(f, old, new, mark):
    t = open(f, encoding='utf-8').read()
    if mark in t: return
    assert old in t, (f, old[:60]); open(f, 'w', encoding='utf-8').write(t.replace(old, new, 1))
edit('for-pg-residents.html', 'id="start">Your first months</h3><div class="dr-grid">', 'id="start">Your first months</h3><div class="dr-grid"><a class="dr-tile" href="residency-essentials.html"><strong>Residency Essentials</strong><span>14 core topics with drawings, in order</span></a>', 'class="dr-tile" href="residency-essentials.html"')
edit('start-here.html', 'a month-by-month checklist covering examination, refraction, emergencies, common clinics, theatre basics and imaging.</p></div>', 'a month-by-month checklist covering examination, refraction, emergencies, common clinics, theatre basics and imaging. Then learn the 14 <a href="residency-essentials.html">Residency Essentials</a>.</p></div>', 'residency-essentials.html">Residency')
edit('first-six-months-ophthalmology-residency.html', '<p class="lead">', '<div class="dr-note"><p style="margin:0"><strong>Reading for the first months:</strong> the 14 <a href="residency-essentials.html">Residency Essentials</a>, each with drawings, a simulator and a protocol.</p></div>\n<p class="lead">', 'the 14 <a href="residency-essentials.html">')
print('built', len(DEEP), 'deepened,', 1 + len(NEWPAGES), 'new')
if '--nav' in sys.argv:  # one menu line on every blog page, after First 6 Months Track
    import glob; n = 0
    A = '<a class="dropdown-item" href="first-six-months-ophthalmology-residency.html">First 6 Months Track</a>'
    for f in glob.glob('*.html'):
        t = open(f, encoding='utf-8').read()
        if A in t and '<a class="dropdown-item" href="residency-essentials.html">' not in t:
            m = re.search(r'([ \t]*)' + re.escape(A), t)
            open(f, 'w', encoding='utf-8').write(t.replace(A, A + '\n' + m.group(1) + '<a class="dropdown-item" href="residency-essentials.html">Residency Essentials</a>')); n += 1
    print('menu link added on', n)
