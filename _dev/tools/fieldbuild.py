# Generic builder for a full field study course: hub, module notes pages, extra mocks, viva/OSCE page
import sys, html
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
from study import render, MOCKJS, k60, ST, T

def esc(s): return html.escape(s, quote=False)

def qcards(Q, k=5):
    return [{"f": q, "b": [opts[a] + '. ' + ex if ex else opts[a]]} for q, opts, a, ex in Q[:k]]

def pcards(pairs, k=5):
    return [{"f": q, "b": [a]} for q, a in pairs[:k]]

def short_sub(t, n=120):
    t = t.replace(' (', ': ').replace(')', '') if len(t.split(' (')[0]) < 40 else t.split(' (')[0]
    if len(t) <= n: return t
    cut = t[:n].rsplit(',', 1)[0].rsplit(' ', 1)[0]
    return cut + '…'

def build(cfg, site, TPL):
    pre, short, aud = cfg['prefix'], cfg['short'], 'A'
    hub = cfg['hub_file']
    mods = cfg['modules']
    mf = lambda m: f"{pre}-m{m['n']}-{m['slug']}.html"
    mocks = [(cfg['mock1'], 'Mock 1 (mixed, 30 MCQs)')] + [(f"{cfg['mock_prefix']}-{k}.html", f"Mock {k}: {v[0]} ({len(v[1])} MCQs)") for k, v in sorted(cfg['mocks'].items())]
    viva = cfg['viva_file']
    nav = ('<div class="dr-note"><p class="mb-1"><b>' + esc(short) + ' course:</b> <a href="' + hub + '">Course home</a> · ' +
           ' · '.join(f'<a href="{mf(m)}">M{m["n"]}</a>' for m in mods) + '</p><p class="mb-0"><b>Practise:</b> ' +
           ' · '.join(f'<a href="{u}">{n.split(":")[0].split(" (")[0]}</a>' for u, n in mocks) + f' · <a href="{viva}">Viva and OSCE</a> · <a href="{cfg["role"]}">Career guide</a></p></div>\n')
    P = []
    # module pages
    for i, m in enumerate(mods):
        prev = f'<a href="{mf(mods[i-1])}">← M{mods[i-1]["n"]}. {mods[i-1]["title"]}</a>' if i else f'<a href="{hub}">← Course home</a>'
        nxt = f'<a href="{mf(mods[i+1])}">M{mods[i+1]["n"]}. {mods[i+1]["title"]} →</a>' if i + 1 < len(mods) else f'<a href="{mocks[1][0] if len(mocks) > 1 else mocks[0][0]}">Mock tests →</a>'
        prac = ''.join(f'<details class="fest-faq"><summary>{q}</summary><p>{a}</p></details>' for q, a in m['practice'])
        body = (ST + k60(m['k60']) + nav +
                f'<p class="small"><b>Exam map:</b> {m["crno"]}.</p>' + m['body'] +
                '<h2 class="grad-section">Practice questions (short answer and viva)</h2>' + prac +
                f'<h2 class="grad-section">Self-test: {len(m["test"])} MCQs</h2><p>Answer all, then press “Check my score”. Option order is mixed.</p>' + render(m['test'], 500 + m['n']) + MOCKJS +
                f'<div class="dr-note mt-3"><p class="mb-0">{prev} &nbsp;|&nbsp; {nxt}</p></div>')
        P.append(dict(file=mf(m), hub='optom', optom=True, aud=aud,
            title=f'{short} Module {m["n"]}: {m["title"]}', short=f'{short} M{m["n"]}',
            desc=f'{short} study notes, module {m["n"]}: {m["title"].lower()}. Plain-language notes, tables, practice questions and a self-test for training and certification.',
            cards=pcards(m['practice']),
            sources=cfg['sources'], related=[(hub, f'{short} course home')] + ([(mf(mods[i+1]), f'Next: module {mods[i+1]["n"]}')] if i + 1 < len(mods) else []) + [(mocks[0][0], 'Mock test 1'), (cfg['role'], 'Career guide')], body=body))
    # extra mocks
    for k, (name, Q) in sorted(cfg['mocks'].items()):
        f = f"{cfg['mock_prefix']}-{k}.html"
        body = (ST + k60([f'{len(Q)} original questions on {name.lower()}.', 'Answer all, then press "Check my score": correct answers turn green, wrong ones red.', 'Open "Show answer" for the explanation.', f'Revise from the <a href="{hub}">course modules</a>.']) + nav +
                f'<p class="lead">Set a timer for {len(Q)} minutes. The option order is mixed, so read every choice.</p>\n' + render(Q, 700 + k) + MOCKJS)
        P.append(dict(file=f, hub='optom', optom=True, aud=aud, title=f'{short} Mock Test {k}: {name} ({len(Q)} MCQs)', short=f'{short} Mock {k}',
            desc=f'Free {short.lower()} mock test {k}: {len(Q)} original MCQs on {name.lower()}, with answers and explanations.',
            cards=qcards(Q[::8]),
            sources=['Original questions written for this site; facts checked against the course references'], related=[(hub, f'{short} course home'), (mocks[0][0], 'Mock test 1'), ('mock-tests.html', 'All mock tests')], body=body))
    # viva / OSCE
    st = ''
    for title, steps in cfg['osce']:
        st += f'<h3 class="mt-4" style="color: var(--brand-accent);">{title}</h3><ol>' + ''.join(f'<li>{s}</li>' for s in steps) + '</ol>'
    vq = ''.join(f'<details class="fest-faq"><summary>{q}</summary><p>{a}</p></details>' for q, a in cfg['viva'])
    body = (ST + k60(['Practical exams check that you can do common tasks safely, step by step, while talking to the patient.', f'{len(cfg["osce"])} skill checklists below, written as marking points.', f'{len(cfg["viva"])} viva questions with short model answers.', 'Practise aloud with a colleague acting as the patient.']) + nav +
            '<h2 class="grad-section">Skill stations (OSCE checklists)</h2><p>Each list is a marking checklist: introduce yourself, identify the patient, explain, gain consent and wash hands at the start of every station, and document at the end.</p>' + st +
            '<h2 class="grad-section">Viva questions</h2>' + vq)
    P.append(dict(file=viva, hub='optom', optom=True, aud=aud, title=f'{short} Viva and OSCE: Skill Checklists and Questions', short=f'{short} Viva and OSCE',
        desc=f'{short} practical exam preparation: {len(cfg["osce"])} OSCE skill checklists and {len(cfg["viva"])} viva questions with model answers.',
        cards=pcards(cfg['viva'], 6),
        sources=cfg['sources'], related=[(hub, f'{short} course home'), (mocks[0][0], 'Mock test 1'), (cfg['role'], 'Career guide')], body=body))
    # hub
    cov = ''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a, b in cfg['coverage'])
    tiles = ''.join(f'<a class="dr-tile" href="{mf(m)}"><strong>M{m["n"]}. {m["title"]}</strong><span>{short_sub(m["crno"])}</span></a>' for m in mods)
    mt = ''.join(f'<a class="dr-tile" href="{u}"><strong>{n.split(" (")[0]}</strong><span>{n[n.find("(")+1:-1] if "(" in n else ""}</span></a>' for u, n in mocks) + f'<a class="dr-tile" href="{viva}"><strong>Viva and OSCE</strong><span>{len(cfg["osce"])} skill checklists, {len(cfg["viva"])} questions</span></a>'
    nq = 30 + sum(len(v[1]) for v in cfg['mocks'].values()) + sum(len(m['test']) for m in mods)
    body = (ST + k60(cfg['hub_k60'] + [f'{len(mods)} module notes pages, {len(mocks)} mock tests and a viva and OSCE page: {nq} MCQs in all.']) +
            cfg['hub_intro'] +
            '<h2 class="grad-section">Modules (study notes)</h2><div class="dr-grid">' + tiles + '</div>'
            '<h2 class="grad-section">Mock tests and practical exam</h2><div class="dr-grid">' + mt + '</div>'
            '<h2 class="grad-section">Syllabus coverage map</h2>' + cfg['coverage_intro'] + T + '<thead><tr><th>Official syllabus area</th><th>Where it is covered</th></tr></thead><tbody>' + cov + '</tbody></table></div>' +
            '<h2 class="grad-section">Recommended references</h2><ul>' + ''.join(f'<li>{r}</li>' for r in cfg['refs']) + '</ul><p class="small">Books are listed as study references only; use the latest editions and your course’s prescribed texts.</p>'
            '<h2 class="grad-section">Practical logbook (suggested minimum)</h2><ul>' + ''.join(f'<li>{r}</li>' for r in cfg['log']) + '</ul>'
            '<h2 class="grad-section">12-week self-study plan</h2>' + T + '<thead><tr><th>Week</th><th>Study</th></tr></thead><tbody>' + ''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a, b in cfg['plan']) + '</tbody></table></div>' +
            f'<p>Career routes and exams by country: <a href="{cfg["role"]}">career guide</a> · <a href="eye-care-careers.html">all eye-care careers</a>.</p>')
    P.append(dict(file=hub, hub='optom', optom=True, aud=aud, title=cfg['hub_title'], short=f'{short} Course',
        desc=cfg['hub_desc'], cards=pcards([m['practice'][0] for m in mods], 6),
        sources=cfg['sources'], related=[(cfg['role'], 'Career guide'), (mf(mods[0]), 'Start with module 1'), (mocks[0][0], 'Mock test 1'), ('eye-care-careers.html', 'All eye-care careers')], body=body))
    for p in P: G.build(site, p, TPL)
    return [p['file'] for p in P]
