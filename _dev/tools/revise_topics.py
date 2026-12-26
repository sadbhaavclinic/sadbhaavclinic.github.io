#!/usr/bin/env python3
"""Revise Ophthalmology: write the checklists from revise_data.py and correct every total.

Usage: python3 -I _dev/tools/revise_topics.py <site folder>     (safe to repeat)

- Theory lists sit on the subject hub pages. Lines and links are added, never removed or moved,
  because readers' ticks are saved by position (js/revise.js).
- Exam and surgical lists sit on revise-ophthalmology.html between the rev-parts markers.
- Counts are read from the lists, then written on every page that shows one.
- Stops if a learning dashboard page is on no list and not left out on purpose (SKIP).
"""
import html, json, os, re, sys
from importlib.util import module_from_spec, spec_from_file_location

sys.dont_write_bytecode = True
spec = spec_from_file_location('revise_data', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'revise_data.py'))
D = module_from_spec(spec)
spec.loader.exec_module(D)

HUBS = {'C': ['cornea.html'], 'L': ['lens.html'], 'G': ['glaucoma.html'], 'R': ['retina.html'], 'U': ['uvea.html'],
        'N': ['neurophthalmology.html'], 'P': ['pediatricophthalmology.html', 'strabismus.html'], 'O': ['oculoplasty.html'],
        'T': ['oculartrauma.html'], 'X': ['opticslectures.html'], 'B': ['basicsciences.html']}
MASTER = 'revise-ophthalmology.html'
TOTAL_PAGES = [MASTER, 'about-rpc-rounds.html', 'ophthalmology.html', 'start-here.html', 'dr-dhaval-patel.html']
LIST = re.compile(r'(<ol class="rev-list">)(.*?)(</ol>)', re.S)

os.chdir(sys.argv[1])


def read(f):
    return open(f, encoding='utf-8', newline='').read()


def write(f, old, new):
    if new != old:
        open(f, 'w', encoding='utf-8', newline='').write(new)
        print('changed', f)


def lines(text):
    for row in text.strip().splitlines():
        name, pages = row.split(' | ')
        yield name.strip(), [p + '.html' for p in pages.split()]


def page_title(f):
    t = html.unescape(re.search(r'<title>(.*?)</title>', read(f), re.S)[1]).split(' | ')[0]
    return html.escape(t.replace(' (with Quiz)', '').strip())


def link(f, first):
    if 'mock-test' in f or f == 'faico-decoded-books.html':
        word = 'start'
    elif re.search(r'simulator|practice|spot-the|viva-hot|daily-case', f) and 'informed' not in f:
        word = 'practise'
    elif first:
        word = 'read'
    elif 'protocol' in f:
        word = 'protocol'
    elif re.search(r'calculator|planner|checker|maker|selector|analyser', f):
        word = 'tool'
    else:
        word = 'more'
    href = f + '#mock-test' if f == 'faico-decoded-books.html' else f
    return f'<a href="{href}" title="{page_title(f)}">{word} &rarr;</a>'


def item(key, k, name, pages):
    i = f'rv-{key}-{k}'
    return (f'<li><input type="checkbox" id="{i}" aria-label="Mark {name} as revised"><span><label for="{i}" class="rv-t">{name}</label> '
            + ' '.join(link(p, n == 0) for n, p in enumerate(pages)) + '</span></li>')


def count_text(t, n):
    art = 'an' if n in (8, 11, 18) or 80 <= n < 90 else 'a'
    t = re.sub(r'\ban? \d+-topic( revision)? checklist', lambda x: f'{art} {n}-topic{x[1] or ""} checklist', t)
    t = re.sub(r'here: \d+-topic syllabus', f'here: {n}-topic syllabus', t)
    return re.sub(r'Show the \d+ topics and tick', f'Show the {n} topics and tick', t)


# Theory lists on the subject hubs
counts, listed = {}, set()
for hub, files in HUBS.items():
    for f in files:
        old = t = read(f)
        m = LIST.search(t)
        assert m and f'data-hub="{hub}"' in t, f
        body = m[2]
        for src, may_add in ((D.LINK[hub], False), (D.THEORY[hub], True)):
            for name, pages in lines(src):
                at = body.find(f'class="rv-t">{name}</label>')
                if at < 0:
                    assert may_add, f'{f}: no line called {name}'
                    k = max(int(x) for x in re.findall(rf'id="rv-{hub}-(\d+)"', body)) + 1
                    body += item(hub, k, name, pages)
                    continue
                for p in pages:
                    end = body.index('</span></li>', at)
                    if f'href="{p}"' not in body[at:end]:
                        body = body[:end] + ' ' + link(p, False) + body[end:]
        n = body.count('<input type="checkbox"')
        assert counts.setdefault(hub, n) == n, f'{f}: the shared list differs between its pages'
        listed |= set(re.findall(r'href="([^"#]+)', body))
        t = t[:m.start(2)] + body + t[m.end(2):]
        if 'class="rev-fold"' not in t:
            t = LIST.sub(lambda x: f'<details class="rev-fold"><summary>Show the {n} topics and tick them off</summary>{x[0]}</details>', t, count=1)
        if '.rev-fold summary{' not in t:
            t = t.replace('</head>', '<style>.rev-fold summary{cursor:pointer;font-weight:600;color:var(--brand-secondary,#1D4E89);margin:6px 0}</style>\n</head>', 1)
        write(f, old, count_text(t, n))
theory = sum(counts.values())


# Exam and surgical lists on the master page
def part(groups):
    out, total = '', 0
    for key, heading, text in groups:
        rows = list(lines(text))
        total += len(rows)
        for _, pages in rows:
            listed.update(pages)
        out += (f'<section class="rev-plan" data-hub="{key}" id="{key.lower()}"><div class="rev-head"><h4>{heading}</h4><span class="rev-count"></span></div>'
                f'<div class="rev-bar"><div class="rev-bar-fill"></div></div><details class="rev-fold"><summary>Show the {len(rows)} topics and tick them off</summary>'
                f'<ol class="rev-list">{"".join(item(key, k, a, b) for k, (a, b) in enumerate(rows))}</ol></details></section>\n')
    return out, total


exam_html, exam = part(D.EXAM)
surg_html, surg = part(D.SURGERY)
total = theory + exam + surg
H = '<h3 class="mt-4" style="color: var(--brand-accent);" id="{}">{}</h3>\n<p>{}</p>\n'
parts = ('<!-- rev-parts:begin -->\n'
         + H.format('exam', f'Part 2: PG exam revision ({exam} topics)', 'Theory questions, viva and OSCE stations, practical cases, investigations, examination skills, trials and mock tests. Open a group and tick each one when you have done it.')
         + exam_html
         + H.format('surgical', f'Part 3: Surgical revision ({surg} topics)', 'Steps, settings, devices and complications, most with a simulator to practise on. Revise the group before your next theatre list.')
         + surg_html
         + '<div class="dr-note" style="font-size:15px;padding:10px 14px"><b>Not a PG resident?</b> There are separate checklists for <a href="medical-students.html">MBBS students</a> and <a href="optometry.html">optometrists</a>, and study courses for <a href="allied-eye-care.html">allied eye care staff</a>.</div>\n'
         '<!-- rev-parts:end -->\n')
old = t = read(MASTER)
if '<!-- rev-parts:begin -->' in t:
    t = re.sub(r'<!-- rev-parts:begin -->.*?<!-- rev-parts:end -->\n', lambda _: parts, t, flags=re.S)
else:
    mark = '<h3 class="mt-4" style="color: var(--brand-accent);">Quick revision tools</h3>'
    assert t.count(mark) == 1
    t = t.replace(mark, parts + mark)
t = re.sub(r'(id="theory">Part 1: Theory revision \()\d+', rf'\g<1>{theory}', t)
t = re.sub(r'<b>\d+ topics in all</b>: \d+ theory, \d+ PG exam and \d+ surgical', f'<b>{total} topics in all</b>: {theory} theory, {exam} PG exam and {surg} surgical', t)
for hub, n in counts.items():
    t, c = re.subn(rf'(data-hub="{hub}" data-total=")\d+(".*?rev-sum-n">0/)\d+(<.*?>)\d+( topics</span>)', rf'\g<1>{n}\g<2>{n}\g<3>{n}\g<4>', t, count=1)
    assert c == 1, hub
write(MASTER, old, t)

for f in TOTAL_PAGES:
    old = t = read(f)
    t, k = re.subn(r'\b\d+(-topic (?:core syllabus checklist|syllabus checklist|syllabus tracker|revision checklist))', rf'{total}\1', t)
    assert k, f
    write(f, old, t)

# Nothing forgotten
dash = read('resident-learning-dashboard.html')
pages = [x['url'] for x in json.JSONDecoder().raw_decode(dash[dash.index('[{"url"'):])[0]]
skip = re.compile('|'.join(f'(?:{p})' for p in D.SKIP.values()))
left = [p for p in pages if p not in listed and not skip.fullmatch(p[:-5])]
both = [p for p in pages if p in listed and skip.fullmatch(p[:-5])]
print(counts, f'theory {theory}, exam {exam}, surgical {surg}, total {total}; {len(listed)} pages listed')
if both:
    print('listed although in SKIP:', *both)
if left:
    sys.exit('On no checklist: ' + ' '.join(left))
