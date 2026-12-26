# More everyday topics, the second Residency Essentials set (25 Dec 2026). Usage: python3 _dev/tools/build_essentials2.py <site folder>
# 1. writes 41 drawings into images/essentials/  2. adds sections to 22 existing pages  3. writes 18 new pages  4. adds Part 3 to residency-essentials.html.
# Safe to run again: earlier insertions sit between ess2 markers and are replaced. Run it after build_essentials.py, never before.
import sys, re, os, json, html, urllib.parse, subprocess
SITE = os.path.abspath(sys.argv[1]); W1 = os.path.join(SITE, '_dev/work/essentials'); W2 = os.path.join(SITE, '_dev/work/essentials2')
sys.dont_write_bytecode = True
sys.path[:0] = [W2, W1]; os.chdir(SITE)
subprocess.run([sys.executable, '-B', os.path.join(W2, 'figs2.py'), 'images/essentials'], check=True, stdout=subprocess.DEVNULL)
import lib
for f in os.listdir('images/essentials'):
    if f.endswith('.svg'): lib.HGT[f[:-4]] = int(float(re.search(r'viewBox="0 0 560 ([\d.]+)"', open('images/essentials/' + f, encoding='utf-8').read(400)).group(1)))
from deep import DEEP
from pages_a import PAGES_A
from pages_b import PAGES_B
from deep2 import DEEP2
from pages_c import PAGES_C
from pages_d import PAGES_D
DEEP.update(DEEP2)
from topics import TOPICS, HUB_SECTION
NEWPAGES = PAGES_A + PAGES_B + PAGES_C + PAGES_D
_n = [0]
def spread(o, a):
    """move the right answer so that it is not always B; options that are numbers, grades or sizes keep their order"""
    if all(re.match(r'(about |only )?[\d<>−-]|(I|II|III|None|No|Small|Medium|Large|Giant)\b', x, re.I) for x in o): return o, a
    _n[0] += 1; k = (0, 2, 3, 1, 2, 0, 3)[_n[0] % 7] % len(o); o = list(o); r = o.pop(a); o.insert(k, r); return o, k
for _d in DEEP.values(): _d['quiz'] = [(x[0], *spread(x[1], x[2]), x[3]) for x in _d['quiz']]
for _p in NEWPAGES:
    for _q in _p['quiz']: _q['o'], _q['a'] = spread(_q['o'], _q['a'])
DATE = '2026-12-25'; SELF = '<script src="js/selftest.js?v=20261223" defer></script>'
B, E_ = '<!-- ess2:begin -->', '<!-- ess2:end -->'
def rd(f): return open(f, encoding='utf-8').read()
def wr(f, t): open(f, 'w', encoding='utf-8').write(t)
def esc_json(o): return json.dumps(o, ensure_ascii=False).replace('</', '<\\/')
def strip(t): return re.sub(re.escape(B) + r'.*?' + re.escape(E_) + r'\n?', '', t, flags=re.S)
def quizhtml(qz, head): return f'\n{head}\n<div class="selftest" data-mode="quiz"><script type="application/json">{esc_json(qz)}</script></div>\n'
def heading(t, key):
    for m in re.finditer(r'<h[23]\b[^>]*>.*?</h[23]>', t, re.S):
        if key in m.group(0): return m
    raise SystemExit('heading not found: ' + key)
def nav(f): return '\n<div class="dr-note"><p style="margin:0"><strong>Part of <a href="residency-essentials.html#re-more">Residency Essentials, everyday topics</a>.</strong> ' + next(x[3] for x in TOPICS if x[0] == f) + '</p></div>\n'

for f, d in DEEP.items():
    t = strip(rd(f))
    for key, where, body in d['blocks']:
        m = heading(t, key)
        if where == 'before': pos = m.start()
        else: pos = min(x.start() + m.end() for x in [re.search(p, t[m.end():]) for p in (r'<h[23]\b', r'<div class="dr-note', r'<div class="s3-add', r'<div class="selftest')] if x)
        t = t[:pos] + f'{B}{body}{E_}\n' + t[pos:]
    tail = ''
    if d.get('cards'):
        m = re.search(r'(<div class="selftest" data-mode="cards">.*?<script type="application/json">)(.*?)(</script>)', t, re.S)
        if m:
            old = json.loads(m.group(2)); have = {c['f'] for c in old}; old += [dict(f=a, b=b) for a, b in d['cards'] if a not in have]
            t = t[:m.start(2)] + esc_json(old) + t[m.end(2):]
        else: tail += '\n<div class="selftest" data-mode="cards">' + lib.H3('ess-cards', 'Revise with flip cards').strip() + '<script type="application/json">' + esc_json([dict(f=a, b=b) for a, b in d['cards']]) + '</script></div>\n'
    tail += quizhtml([dict(q=a, o=b, a=c, e=e) for a, b, c, e in d['quiz']], lib.H3('ess-quiz', 'Check yourself: three cases'))
    ks = re.search(r'<h[23]\b[^>]*>Key sources</h[23]>', t)
    if ks:
        ul = t.index('</ul>', ks.end()); t = t[:ul] + B + ''.join(f'<li>{s}</li>' for s in d['sources']) + E_ + t[ul:]; pos = ks.start()
    else:
        tail += lib.H3('ess-sources', 'Key sources') + '<ul style="font-size:14px;">' + ''.join(f'<li>{s}</li>' for s in d['sources']) + '</ul>\n'
        h1 = t.index('<h1'); pos = min(x for x in [t.find('<div class="dr-note" id="desk-ref-link"', h1), t.find('<div class="rpc-cta" style', h1), t.find('<div class="cite-box"', h1)] if x > 0)
        kr = re.search(r'<p[^>]*>\s*(?:<(?:strong|em|small)>)?\s*Key references', t[h1:pos])
        if kr: pos = h1 + kr.start()
    if 'js/selftest.js' not in t: tail += SELF + '\n'
    t = t[:pos] + B + tail + E_ + '\n' + t[pos:]
    i = t.index('class="key60"'); k = t.index('</ul></div>', i) + len('</ul></div>'); t = t[:k] + B + nav(f) + E_ + '\n' + t[k:]
    t = re.sub(r'(Last updated: )\w+ 2026', r'\1December 2026', t, count=1); t = re.sub(r'(class="cite-text".*?Updated )\w+ 2026', r'\1December 2026', t, count=1, flags=re.S)
    t = re.sub(r'("dateModified": *")[\d-]+', r'\g<1>' + DATE, t)
    wr(f, t)

TPL = rd('steroid-induced-glaucoma.html')
OT = 'Steroid-Induced Glaucoma: Responders, Which Steroids Raise Pressure, Monitoring and Treatment (with Quiz)'
OD = re.search(r'<meta name="description" content="([^"]*)"', TPL).group(1)
MISCBOOK = re.search(r'<div class="rpc-cta" style=.*?</div>\n', rd('poag-ocular-hypertension.html'), re.S).group(0)
L_ = {'P': '<a href="for-pg-residents.html">PG residents</a>', 'O': '<a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a>', 'T': '<a href="optometry.html">Optometrists</a>'}
for p in NEWPAGES:
    t = TPL; e = lambda s: html.escape(s, quote=True)
    t = t.replace(urllib.parse.quote(OT + ' | RPC Rounds', safe=''), urllib.parse.quote(p['title'] + ' | RPC Rounds', safe=''))
    t = t.replace(OT, e(p['title'])).replace(OD, e(p['desc'])).replace('steroid-induced-glaucoma.html', p['file'])
    t = t.replace('"name": "Glaucoma",\n      "item": "https://www.sadbhaavclinic.com/glaucoma.html"', f'"name": "{p["hub"][0]}",\n      "item": "https://www.sadbhaavclinic.com/{p["hub"][1]}"')
    t = t.replace('"name": "Steroid-Induced Glaucoma"', f'"name": "{p["short"]}"').replace('<a href="glaucoma.html">Glaucoma <i', f'<a href="{p["hub"][1]}">{e(p["hub"][0])} <i')
    t = re.sub(r'"(datePublished|dateModified)": "[\d-]+"', lambda m: f'"{m.group(1)}": "{DATE}"', t)
    t = re.sub(r'<p class="rpc-aud".*?</p>', f'<p class="rpc-aud" data-aud="{p["aud"]}">For: ' + ' · '.join(L_[c] for c in 'POT' if c in p['aud']) + '</p>', t, count=1)
    key = '<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>' + ''.join(f'<li>{k}</li>' for k in p['key']) + '</ul></div>\n'
    body = key + nav(p['file']) + p['body'].strip() + '\n' + lib.H2('quiz', 'Check yourself').rstrip() + '\n<div class="selftest" data-mode="quiz"><script type="application/json">' + esc_json(p['quiz']) + '</script></div>\n\n'
    body += '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + esc_json([dict(f=a, b=b) for a, b in p['cards']]) + '</script></div>\n' + SELF + '\n\n\n'
    a = t.index('<span id="grad-start"></span>') + len('<span id="grad-start"></span>'); b = t.index('<div class="s3-add">', a); t = t[:a] + '\n' + body + t[b:]
    ks = t.index('Key sources</h3>'); u0 = t.index('<ul', ks); u1 = t.index('</ul>', ks); t = t[:u0] + '<ul style="font-size:14px;">\n' + '\n'.join(f'<li>{s}</li>' for s in p['sources']) + '\n' + t[u1:]
    t = re.sub(r'<div class="rpc-cta" style=.*?</div>\n', lambda m: MISCBOOK, t, count=1, flags=re.S)
    t = re.sub(r'(class="cite-text".*?Updated )\w+ 2026', r'\1December 2026', t, count=1, flags=re.S)
    t = t.replace('<a href="glaucoma-treatment.html">Glaucoma Treatment at Sadbhaav</a>', f'<a href="{p["cta"][1]}">{p["cta"][0]}</a>', 1)
    r0 = t.index('<div class="related-posts'); u0 = t.index('<ul class="list-unstyled">', r0) + len('<ul class="list-unstyled">'); u1 = t.index('</ul>', u0)
    t = t[:u0] + ''.join(f'\n          <li><a href="{h}">{e(x)}</a></li>' for h, x in p['rel']) + '\n  ' + t[u1:]
    wr(p['file'], t)

t = strip(rd('residency-essentials.html')); i = t.index('<h2 id="re-table"'); wr('residency-essentials.html', t[:i] + B + HUB_SECTION + E_ + '\n' + t[i:])

# ---- one line on older pages that send the reader to the new ones
from topics import POINTERS
for f, key, txt in POINTERS:
    t = strip(rd(f)); k = t.index('</ul></div>', t.index('class="key60"')) + len('</ul></div>') if key is None else heading(t, key).start()
    wr(f, t[:k] + f'{B}<div class="dr-note"><p style="margin:0">{txt}</p></div>{E_}\n' + t[k:])
print('built', len(DEEP), 'deepened,', len(NEWPAGES), 'new,', len(POINTERS), 'pointers')
