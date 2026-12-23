# Clinical protocols section (2026-12-21): protocol pages with HTML flowcharts and a print-ready view (Print this protocol), plus the hub clinical-protocols.html.
# Data: _dev/work/protocols/pdata1.py .. pdata4.py (helpers in ph.py, hub in hub.py). CSS: css/protocols.css.
# Usage: python3 -I batchv.py   then add the pages to register.py NEW, run register.py, hubsync, selfhost_heads,
#        No PDFs are hosted on the site. make_pdfs.js can make PDFs for the owner's own use (output folder given as 2nd argument).
import sys, re, os, html
sys.path.insert(0, '/home/claude/tools'); sys.path.insert(0, '/home/claude/work/protocols')
import build_generic as G
import ph, pdata1, pdata2, pdata3, pdata4, hub
SITE = '/home/claude/site/sad website copy 12'
WORK = '/home/claude/work'
TPL = open('/home/claude/site/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
DATE = '2026-12-23'  # use file names as arguments to build only new pages; earlier protocols keep their own dates
ALL = pdata1.P + pdata2.P + pdata3.P + pdata4.P
ONLY = set(sys.argv[1:])
def cards(P): return [{'f': a, 'b': [re.sub(r'<[^>]+>', '', b)]} for a, b in P['key']]
def related_line(g, f, txt):
    p = f'{SITE}/{g}'
    if not os.path.exists(p): print('  missing', g); return
    t = open(p, encoding='utf-8').read()
    if 'href="' + f + '"' in t: return
    m = re.search(r'<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*<ul class="list-unstyled">', t)
    if not m: print('  no related list', g); return
    t = t[:m.end()] + '\n          <li><a href="' + f + '">' + txt + '</a></li>' + t[m.end():]
    open(p, 'w', encoding='utf-8').write(t)
def finish(f, title):
    from selfhost_heads import share_block, page_url, page_title
    p = f'{SITE}/{f}'; t = open(p, encoding='utf-8').read()
    t = re.sub(r'Last updated: \w+ 2026', 'Last updated: December 2026', t)
    t = re.sub(r'"datePublished": "[0-9-]+"', f'"datePublished": "{DATE}"', t); t = re.sub(r'"dateModified": "[0-9-]+"', f'"dateModified": "{DATE}"', t)
    t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(f, t), page_title(t), True), t, count=1, flags=re.S)
    t = t.replace('<div class="text pl-8">', '<div class="text pl-8 pp-host">', 1)
    open(p, 'w', encoding='utf-8').write(t)
_CL = {}
def is_clinic(h):
    if h not in _CL:
        f = f'{SITE}/{h}'
        _CL[h] = os.path.exists(f) and '<body class="theme-clinic' in open(f, encoding='utf-8').read()
    return _CL[h]
def label(body):
    # blog pages label links to clinic pages "(patient page)"
    def r(m):
        if is_clinic(m.group(1)) and not body[m.end():m.end() + 15].startswith(' (patient page)') and '(patient page)' not in m.group(2):
            return m.group(0) + ' (patient page)'
        return m.group(0)
    return re.sub(r'<a href="([^"#]+\.html)">(.*?)</a>', r, body)
def build(P, body):
    body = label(body)
    P = dict(P); P['related'] = [(h, t + (' (patient page)' if is_clinic(h) and '(patient page)' not in t else '')) for h, t in P['related']]
    cf = 'protocols/out/' + P['file']
    os.makedirs(f'{WORK}/protocols/out', exist_ok=True)
    open(f'{WORK}/{cf}', 'w', encoding='utf-8').write(body)
    p = dict(file=P['file'], content=cf, hub=P['hub'], aud=P['aud'], title=P['title'], short=P['short'], desc=P['desc'],
             cards=P.get('cards') or cards(P), sources=P['sources'], related=P['related'])
    G.build(SITE, p, TPL); finish(P['file'], P['title'])
if __name__ == '__main__':
    for P in ALL:
        if ONLY and P['file'] not in ONLY: continue
        build(P, ph.page(P))
    H = hub.page(ALL)
    if not ONLY or H['file'] in ONLY: build(H, H['body'])
    if not ONLY:
        for P in ALL:
            for g, _ in P['related']:
                if g.endswith('-protocol.html') or is_clinic(g): continue
                related_line(g, P['file'], P['short'] + ' (clinical protocol)')
