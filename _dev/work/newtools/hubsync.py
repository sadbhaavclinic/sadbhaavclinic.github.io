# Add pages registered in the dashboard (by subspecialty code) that are missing from a hub's "Complete index".
# Group = first use-code that has a label. Updates group counts, the heading total and the jump-bar total. Idempotent.
import re, json, sys, os, html
SITE = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12'
os.chdir(SITE)
LAB = {'F': 'Clinic practice &amp; forms', 'H': 'High-yield lists', 'K': 'Classifications &amp; gradings', 'V': 'Viva &amp; exam prep',
       'I': 'Investigations &amp; imaging', 'S': 'Surgical', 'E': 'Emergencies', 'A': 'Calculators &amp; tools', 'Q': 'Quizzes &amp; self-test',
       'W': 'Videos &amp; tutorials', 'R': 'Research &amp; career'}
ORDER = ['F', 'H', 'K', 'V', 'I', 'S', 'E', 'A', 'Q', 'W', 'R']
HUBS = {'lens.html': 'L', 'glaucoma.html': 'G', 'retina.html': 'R', 'cornea.html': 'C', 'uvea.html': None, 'neurophthalmology.html': None,
        'pediatricophthalmology.html': None, 'oculoplasty.html': None, 'oculartrauma.html': None, 'opticslectures.html': 'X', 'misc.html': 'Z'}
MISC_ONLY = ['residency-essentials.html', 'eye-care-exams-worldwide.html', 'make-my-own-test.html', 'my-progress.html', 'ophthalmology-journal-club-critical-appraisal.html', 'surgical-skill-score-sheet-eye-surgery-trainers.html']
dash = open('resident-learning-dashboard.html', encoding='utf-8').read()
D = json.loads(re.search(r'DATA=(\[.*?\]);?\n', dash, re.S).group(1))
for f in HUBS:
    t = open(f, encoding='utf-8').read()
    code = HUBS[f] or (re.search(r'data-hub="(\w)"', t) or [None, None])[1]
    a = t.find('<!--hub-index-->'); b = t.find('<!--/hub-index-->')
    if a < 0 or not code: print(f, 'no index/code'); continue
    idx = t[a:b]
    have = set(re.findall(r'href="([a-z0-9\-]+\.html)"', idx))
    if f == 'misc.html': cand = [x for x in D if x['url'] in MISC_ONLY]
    else: cand = [x for x in D if code in x['s']]
    add = [x for x in cand if x['url'] not in have and x['url'] != f]
    for x in add:
        code_u = next((u for u in x['u'] if u in LAB), 'V'); g = LAB[code_u]
        li = f'<li><a href="{x["url"]}">{html.escape(html.unescape(x["t"]), quote=False)}</a></li>'
        m = re.search(r'(<div class="hub-index-group"(?: id="tools")?><h4>' + re.escape(g) + r' <span>)(\d+)(</span></h4><ul>)', idx)
        if m:
            idx = idx[:m.start()] + m.group(1) + str(int(m.group(2)) + 1) + m.group(3) + li + idx[m.end():]
        else:  # create the group before the next group in ORDER, or at the end of the columns
            new = f'<div class="hub-index-group"{" id=\"tools\"" if code_u == "A" else ""}><h4>{g} <span>1</span></h4><ul>{li}</ul></div>'
            pos = None
            for later in ORDER[ORDER.index(code_u) + 1:]:
                mm = re.search(r'<div class="hub-index-group"(?: id="tools")?><h4>' + re.escape(LAB[later]) + ' <span>', idx)
                if mm: pos = mm.start(); break
            if pos is None: pos = idx.rfind('</div></section>')
            idx = idx[:pos] + new + idx[pos:]
    total = len(set(re.findall(r'<li><a href="([a-z0-9\-]+\.html)"', idx)))
    idx = re.sub(r'(Complete index: all )(\d+)', lambda m: m.group(1) + str(total), idx, count=1)
    t = t[:a] + idx + t[b:]
    t = re.sub(r'(<a href="#all-pages">All )\d+( pages</a>)', lambda m: m.group(1) + str(total) + m.group(2), t, count=1)
    if 'id="tools"' in t and 'href="#tools"' not in t and '<nav class="hub-jump"' in t:
        j = t.find("<nav class=\"hub-jump\""); je = t.find("</nav>", j); t = t[:je] + " <a href=\"#tools\">Tools and calculators</a>" + t[je:]
    open(f, 'w', encoding='utf-8').write(t)
    print(f, code, 'added', len(add), 'total', total)
