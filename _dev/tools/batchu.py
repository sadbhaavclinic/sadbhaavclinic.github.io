# 45 gap topics (2026-12-18). Content in _dev/work/j01..j45; specs in batchu_spec.py.
# Cards come from each page's key60 bullets; Related list and Related Posts back-links come from the links in the content.
# Usage: python3 -I batchu.py   (then register, hubsync, selfhost_heads)
import sys, re, os, html
sys.path.insert(0, '/home/claude/tools'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_generic as G
import batchd as D
from batchu_spec import S
SITE = '/home/claude/site/sad website copy 12'
WORK = '/home/claude/work'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
DATE = '2026-12-18'
NEW = {s[1]: s[7] for s in S}
def strip(x): return html.unescape(re.sub(r'<[^>]+>', '', x)).strip()
def cards(c):
    k = re.search(r'<div class="key60".*?</ul></div>', c, re.S).group(0); out = []
    for li in re.findall(r'<li>(.*?)</li>', k, re.S):
        m = re.match(r'\s*<strong>(.*?)</strong>(.*)', li, re.S)
        if m: out.append({'f': strip(m.group(1)).rstrip(':'), 'b': [strip(m.group(2)).lstrip(': ').strip()]})
    return out
def ttl(f):
    if f in NEW: return NEW[f]
    t = re.search(r'<title>(.*?)</title>', open(f'{SITE}/{f}', encoding='utf-8').read(), re.S).group(1)
    t = html.unescape(t.split(' | ')[0]); t = re.sub(r'\s*\(with Quiz\)', '', t); t = t.split(':')[0].strip()
    return t + (' (patient page)' if 'theme-clinic' in open(f'{SITE}/{f}', encoding='utf-8').read() else '')
def links(c, own):
    seen = []
    for h in re.findall(r'href="([^"#]+)"', c):
        if h != own and h not in seen and (h in NEW or os.path.exists(f'{SITE}/{h}')): seen.append(h)
    return seen
PAGES = []
for (cf, f, hub, aud, subs, uses, title, short, desc, src) in S:
    c = open(f'{WORK}/{cf}', encoding='utf-8').read()
    n = len(re.findall(r'"q":', c)); L = links(c, f)
    PAGES.append(dict(file=f, content=cf, hub=hub, aud=aud, title=title, short=short, desc=desc.format(n=n), cards=cards(c), sources=src,
                      related=[(h, ttl(h)) for h in L[:6]], reg=(subs, uses, aud), link=short, on=L[:7]))
def related_line(g, f, txt):
    t = open(f'{SITE}/{g}', encoding='utf-8').read()
    if 'href="' + f + '"' in t: return
    m = re.search(r'<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*<ul class="list-unstyled">', t)
    if not m: print('  no related list', g); return
    t = t[:m.end()] + '\n          <li><a href="' + f + '">' + txt + '</a></li>' + t[m.end():]
    open(f'{SITE}/{g}', 'w', encoding='utf-8').write(t)
if __name__ == '__main__':
    from selfhost_heads import share_block, page_url, page_title
    for P in PAGES:
        p = {k: v for k, v in P.items() if k not in ('reg', 'link', 'on')}; p['content'] = D.C(p['content']); G.build(SITE, p, TPL)
        f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
        t = re.sub(r'Last updated: \w+ 2026', 'Last updated: December 2026', t)
        t = re.sub(r'"datePublished": "[0-9-]+"', f'"datePublished": "{DATE}"', t); t = re.sub(r'"dateModified": "[0-9-]+"', f'"dateModified": "{DATE}"', t)
        t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(P['file'], t), page_title(t), True), t, count=1, flags=re.S)
        open(f, 'w', encoding='utf-8').write(t); print('built', P['file'], len(P['cards']), 'cards')
    for P in PAGES:
        for g in P['on']: related_line(g, P['file'], P['link'])
