import sys, html, random
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
import study_data as S
ST = '<style>.grad-table td:first-child{white-space:normal}.grad-table{table-layout:auto}</style>\n'
T = '<div class="table-responsive"><table class="table table-bordered table-sm grad-table">'
def k60(items): return '<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul></div>\n'
MOCKJS = '''<p><button type="button" id="tq-go" class="btn btn-primary">Check my score</button> <button type="button" id="tq-reset" class="btn btn-light">Start again</button></p><div id="tq-out" aria-live="polite"></div>
<script>(function(){var g=document.getElementById('tq-go'),o=document.getElementById('tq-out');g.addEventListener('click',function(){var s=0,t=0,u=0;document.querySelectorAll('.tq').forEach(function(q){t++;var a=q.getAttribute('data-a'),c=q.querySelector('input:checked');q.style.borderLeft='';if(!c){u++;return;}if(c.value===a){s++;q.style.borderLeft='5px solid #2e7d32';}else{q.style.borderLeft='5px solid #c62828';}});o.innerHTML='<div class="dr-note"><p class="mb-0"><b>Score: '+s+' / '+t+'</b>'+(u?' ('+u+' not answered)':'')+'. Open "Show answer" under each red question to see why.</p></div>';o.scrollIntoView({behavior:'smooth',block:'center'});});document.getElementById('tq-reset').addEventListener('click',function(){document.querySelectorAll('.tq input').forEach(function(i){i.checked=false;});document.querySelectorAll('.tq').forEach(function(q){q.style.borderLeft='';});o.innerHTML='';});})();</script>'''
def render(Q, seed):
    rnd = random.Random(seed); out = ''
    for n, (q, opts, a, ex) in enumerate(Q, 1):
        idx = list(range(len(opts))); rnd.shuffle(idx)
        o2 = [opts[i] for i in idx]; a2 = idx.index(a)
        o = ''.join(f'<label class="d-block"><input type="radio" name="q{n}" value="{i}"> {html.escape(op, quote=False)}</label>' for i, op in enumerate(o2))
        out += f'<div class="tq dr-note" data-a="{a2}" style="padding:12px 14px"><p class="mb-2"><b>{n}.</b> {html.escape(q, quote=False)}</p>{o}<details class="mt-2"><summary>Show answer</summary><p class="mb-0"><b>Answer: {html.escape(opts[a], quote=False)}.</b> {html.escape(ex, quote=False)}</p></details></div>\n'
    return out

ALL = [(k, v) for k, v in S.F.items()]
FULL = {'nurse', 'ortho', 'optician', 'ocularist', 'eyebank', 'photo', 'lowvision', 'support'}  # fields with a full course built by fieldbuild.py
BAR = '<div class="dr-note"><p><b>Study courses for eye-care careers:</b> ' + ' · '.join(f'<a href="{v["slug"]}-study-course.html">{v["name"].split(" (")[0]}</a>' for k, v in ALL) + ' · <a href="ophthalmic-technician-curriculum.html">Ophthalmic technician</a> · <a href="eye-care-careers.html">All careers</a></p></div>\n'
P = []
for i, (k, v) in enumerate(ALL):
    name, slug = v['name'], v['slug']
    course, mock = f'{slug}-study-course.html', f'{slug}-mock-test.html'
    short = name.split(' (')[0]
    rows = ''.join(f'<tr><td><a href="#m{j}">M{j}. {m[0]}</a></td><td>{"Part 1" if j <= 5 else "Part 2"}</td></tr>' for j, m in enumerate(v['modules'], 1))
    mods = ''
    for j, (title, topics) in enumerate(v['modules'], 1):
        mods += f'<h3 id="m{j}" class="mt-4" style="color: var(--brand-accent);">M{j}. {title}</h3><ul>' + ''.join(f'<li>{t}</li>' for t in topics) + '</ul>'
    body = (ST + k60([f'A structured {len(v["modules"])}-module study course for {short.lower()}, in two parts.', 'Each module lists the topics to learn; recommended references and a practical logbook follow.',
            f'Test yourself with the <a href="{mock}">30-question mock test</a>.', 'Course content, exams and registration vary by country and institution: use this alongside your official syllabus.']) + BAR +
            f'<p class="lead">This page is a study plan for anyone training or working in {short.lower()}: what to learn, which books and guidelines to use, and which practical skills to log. For the job itself, training routes and exams, see the <a href="{v["role"]}">career guide</a>.</p>'
            '<h2 class="grad-section">Course overview</h2>' + T + '<thead><tr><th>Module</th><th>Part</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
            '<h2 class="grad-section">Syllabus by module</h2>' + mods +
            '<h2 class="grad-section">Recommended references (sources)</h2><ul>' + ''.join(f'<li>{r}</li>' for r in v['refs']) + '</ul><p class="small">Books are listed as study references only; use the latest editions and your institution’s prescribed texts.</p>'
            '<h2 class="grad-section">Practical logbook (suggested minimum)</h2><ul>' + ''.join(f'<li>{r}</li>' for r in v['log']) + '</ul><p class="small">Adjust numbers to your course or employer requirements; record date, number and supervisor signature.</p>'
            '<h2 class="grad-section">Suggested 12-week self-study plan</h2>' + T + '<thead><tr><th>Weeks</th><th>Focus</th></tr></thead><tbody>'
            '<tr><td>1–2</td><td>Modules 1–2</td></tr><tr><td>3–4</td><td>Modules 3–4</td></tr><tr><td>5–6</td><td>Modules 5–6</td></tr><tr><td>7–8</td><td>Modules 7–8</td></tr><tr><td>9–10</td><td>Modules 9–10 and logbook skills</td></tr><tr><td>11</td><td>Revision of weak areas</td></tr><tr><td>12</td><td><a href="' + mock + '">Mock test</a>, review every wrong answer, then repeat</td></tr></tbody></table></div>'
            f'<p>Next: <a href="{mock}">{short} mock test (30 MCQs)</a> · <a href="{v["role"]}">career guide</a> · <a href="eye-care-careers.html">all eye-care careers</a>.</p>')
    if k not in FULL: P.append(dict(file=course, hub='optom', optom=True, aud='A', title=f'{name} Study Course: Syllabus, References, Logbook and Mock Test', short=f'{short} Study Course',
        desc=f'A structured study course for {short.lower()}: {len(v["modules"])} modules with topics, recommended references, a practical logbook, a 12-week plan and a 30-question mock test with answers.',
        cards=[{"f": "Modules", "b": [m[0] for m in v['modules'][:3]]}, {"f": "Practise", "b": ["30-question mock test with explanations"]}, {"f": "Career", "b": ["See the career guide for training routes and exams"]}],
        sources=[r for r in v['refs'] if 'This site' not in r], related=[(v['role'], f'{short}: career guide'), (mock, f'{short} mock test'), ('eye-care-careers.html', 'All eye-care careers'), ('ophthalmic-technician-curriculum.html', 'Ophthalmic technician curriculum')], body=body))
    mbody = (ST + k60([f'30 original questions covering the {short.lower()} study course.', 'Answer all, then press "Check my score": correct answers turn green, wrong ones red.', 'Open "Show answer" for the explanation.', f'Revise with the <a href="{course}">study course</a>.']) + BAR +
             '<p class="lead">Set a timer for 30 minutes. The option order is mixed, so read every choice.</p>\n' + render(v['Q'], 100 + i) + MOCKJS +
             f'<p class="mt-3">Back to the <a href="{course}">{short.lower()} study course</a> or the <a href="{v["role"]}">career guide</a>.</p>')
    P.append(dict(file=mock, hub='optom', optom=True, aud='A', title=f'{name} Mock Test' + (' 1 (Mixed)' if k in FULL else '') + ': 30 MCQs with Answers', short=f'{short} Mock Test',
        desc=f'Free 30-question {short.lower()} mock test with answers and explanations, for training, interviews and certification preparation in India and abroad.',
        cards=[{"f": q, "b": [o[a] + '. ' + e]} for q, o, a, e in v['Q'][::6][:5]],
        sources=['Original questions written for this site; facts checked against the references listed on the study course page'], related=[(course, f'{short} study course'), (v['role'], f'{short}: career guide'), ('eye-care-careers.html', 'All eye-care careers'), ('mock-tests.html', 'All mock tests')], body=mbody))

if __name__ == '__main__':
    TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
    for p in P: G.build('/home/claude/site/sad website copy 12', p, TPL)
    print(' '.join(p['file'] for p in P))
