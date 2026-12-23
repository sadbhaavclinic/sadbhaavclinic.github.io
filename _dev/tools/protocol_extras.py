# Adds the "Practise this" box and the short case quiz (data: _dev/work/protocols/pextra.py) to the protocol pages.
# Usage: python3 -I _dev/tools/protocol_extras.py <site folder>. Safe to run again: it replaces its own earlier output.
# ph.page() adds the same blocks when a page is rebuilt with batchv.py.
import sys, os, re
site = sys.argv[1]
sys.path.insert(0, os.path.join(site, '_dev/work/protocols'))
import pextra
n = 0
for f in sorted(pextra.X):
    p = os.path.join(site, f); s = open(p, encoding='utf-8').read(); o = s
    s = re.sub(r'<div class="pp-prac pp-noprint".*?</ul></div>', '', s, flags=re.S)
    s = re.sub(r'<div class="pp-quiz pp-noprint">.*?</script></div></div>\n?', '', s, flags=re.S)
    prac, quiz = pextra.html(f)
    m = re.search(r'<p class="lead">.*?</p>', s, flags=re.S); assert m, f
    s = s[:m.end()] + prac + s[m.end():]
    i = s.index('<div class="pp-printfoot">'); s = s[:i] + quiz + '\n' + s[i:]
    if s != o: open(p, 'w', encoding='utf-8').write(s); n += 1
print('protocol pages updated:', n)
