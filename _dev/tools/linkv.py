# Pointer boxes (class pp-ptr) to the clinical protocols, placed after the lead paragraph of hub pages and of each protocol's topic page(s).
# Idempotent. Usage: python3 -I linkv.py <site>
import sys, re, os
sys.path.insert(0, '/home/claude/work/protocols')
import pdata1, pdata2, pdata3, pdata4
SITE = sys.argv[1]; os.chdir(SITE)
ALL = pdata1.P + pdata2.P + pdata3.P + pdata4.P
STY = 'font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;margin:0 0 16px;'
AST = 'color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500'
def box(inner): return f'<div class="pp-ptr" style="{STY}">{inner}</div><!--/pp-ptr-->'
HUBTXT = box(f'<strong>New: clinical protocols.</strong> <a href="clinical-protocols.html" style="{AST}">{len(ALL)} step-by-step clinical protocols</a> with flowcharts, doses, follow-up and a print-ready page for each, from chemical injury and open globe to diabetic macular oedema, glaucoma suspect and ROP screening.')
HUBS = ['misc.html', 'desk-reference.html', 'for-practising-ophthalmologists.html', 'for-pg-residents.html', 'ophthalmic-emergencies.html', 'clinic-print-tools.html', 'pediatricophthalmology.html', 'oculartrauma.html', 'retina.html', 'glaucoma.html', 'uvea.html', 'cornea.html']
want = {h: [HUBTXT] for h in HUBS}
for P in ALL:
    for h, _ in P['related'][:1] + [x for x in P['related'][1:] if x[0] in re.findall(r'href="([^"]+)"', P.get('topic', ''))]:
        if h.endswith('-protocol.html') or not os.path.exists(h): continue
        t = open(h, encoding='utf-8').read()
        if '<body class="theme-clinic' in t: continue
        want.setdefault(h, []).append(box(f'<strong>Clinical protocol:</strong> <a href="{P["file"]}" style="{AST}">{P["short"]}</a>: the pathway as a flowchart, with checks, doses, follow-up and a print-ready page.'))
n = 0
for h, boxes in want.items():
    t = open(h, encoding='utf-8').read(); o = t
    t = re.sub(r'<div class="pp-ptr".*?</div><!--/pp-ptr-->\s*', '', t, flags=re.S)
    m = re.search(r'<p class="lead">.*?</p>', t, re.S)
    if not m: print('no lead', h); continue
    t = t[:m.end()] + ''.join(dict.fromkeys(boxes)) + t[m.end():]
    if t != o: open(h, 'w', encoding='utf-8').write(t); n += 1
print('pages with pointer boxes', n)
