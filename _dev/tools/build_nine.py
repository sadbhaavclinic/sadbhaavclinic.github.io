# 23 Dec 2026: builds make-my-own-test, my-progress, journal club guide and surgical skill score sheet; extends the daily cases to 100;
# bumps versions of the changed scripts. Bodies are in _dev/work/nine/. Usage: python3 build_nine.py
import sys, re, json, html, random, glob, os
sys.path.insert(0, '/home/claude/tools'); sys.path.insert(0, '/home/claude/work/nine')
import build_generic as G, batchv as B
SITE = B.SITE; V = '20261223'; N = '/home/claude/work/nine/'
CSS = open('/home/claude/work/newtools/common.css', encoding='utf-8').read().strip()
idx = json.load(open(SITE + '/js/qbank/index.json', encoding='utf-8'))
SUB = {'C': 'Cornea', 'L': 'Lens and cataract', 'G': 'Glaucoma', 'R': 'Retina', 'U': 'Uvea', 'N': 'Neuro', 'P': 'Paediatrics and squint', 'O': 'Oculoplasty', 'T': 'Trauma', 'X': 'Optics and refraction', 'B': 'Basic sciences', 'Z': 'General and community'}
NQ = f"{idx['n'] // 100 * 100:,}+"
def body(f):
    t = open(N + f, encoding='utf-8').read()
    chips = ''.join(f'<button type="button" class="ot-chip" data-s="{k}" aria-pressed="true">{v}<small></small></button>' for k, v in SUB.items())
    return t.replace('@@CSS@@', CSS).replace('@@V@@', V).replace('@@NQ@@', NQ).replace('@@CHIPS@@', chips)
C = lambda f, *b: {'f': f, 'b': list(b)}
PAGES = [
 dict(file='make-my-own-test.html', b='owntest.html', hub='misc', aud='PTMA', cards=None, short='Make My Own Test',
  title='Make My Own Test: Build a Custom Ophthalmology MCQ Test by Subject, Length and Time',
  desc=f'Build your own ophthalmology or optometry test from {NQ} free MCQs: choose the subspecialty, number of questions and time limit, practise only new questions, or bring back the ones you got wrong. Explanations for every question, no login.',
  sources=['Questions come from the mock tests and page quizzes on RPC Rounds, written by Dr Dhaval Patel. The sources for each topic are listed on its page.'],
  related=[('mock-tests.html', 'Free mock tests'), ('my-progress.html', 'My progress'), ('flashcard-review.html', 'Daily flashcards'), ('viva-hot-seat.html', 'Viva Hot Seat')]),
 dict(file='my-progress.html', b='progress.html', hub='misc', aud='PTMA', cards=None, short='My Progress',
  title='My Progress: Mock Scores, Flashcards, Weak Subjects and Backup in One Place',
  desc='Track your ophthalmology or optometry revision on RPC Rounds: questions answered, mock test scores, flashcards due, pages read and your weakest subjects, with a backup file to move your progress to a new phone. Private and free, no login.',
  sources=['Your own answers and ticks on this site, read from this browser only.'],
  related=[('make-my-own-test.html', 'Make my own test'), ('resident-learning-dashboard.html', 'Learning Dashboard'), ('flashcard-review.html', 'Daily flashcards'), ('mock-tests.html', 'Free mock tests')]),
 dict(file='ophthalmology-journal-club-critical-appraisal.html', b='journal.html', hub='misc', aud='PO', short='Journal Club Guide',
  title='Ophthalmology Journal Club: How to Read and Appraise a Paper, with a Fill-in Sheet',
  desc='How to run an ophthalmology journal club and appraise a paper: a one-hour plan, questions for treatment trials, diagnostic tests, cohorts and reviews, number needed to treat worked out, ten traps in eye studies, and a fill-in appraisal sheet you can save and print.',
  cards=[C('PICO', 'Patients, Intervention, Comparison, Outcome'), C('Number needed to treat', '100 divided by the absolute difference in percentage points'), C('Non-inferiority trial: what must the confidence interval do?', 'Lie fully on the acceptable side of the margin'),
         C('Two eyes of one patient', 'Are not independent: the analysis must allow for it'), C('Reporting guide for randomised trials', 'CONSORT 2025, 30 items'), C('Bias tool for diagnostic test studies', 'QUADAS-2'), C('Why does a good test fail at a village camp?', 'Low disease frequency gives a low positive predictive value')],
  sources=['Hopewell S et al. CONSORT 2025 statement: updated guideline for reporting randomised trials. 2025', 'Sterne JAC et al. RoB 2: a revised tool for assessing risk of bias in randomised trials. BMJ 2019;366:l4898', 'Bossuyt PM et al. STARD 2015. BMJ 2015;351:h5527', 'Whiting PF et al. QUADAS-2. Ann Intern Med 2011;155:529-36', 'Page MJ et al. PRISMA 2020. BMJ 2021;372:n71', 'Murdoch IE, Morris SS, Cousens SN. People and eyes: statistical approaches in ophthalmology. Br J Ophthalmol 1998;82:971-3'],
  related=[('biostatistics-for-ophthalmologists.html', 'Biostatistics for ophthalmologists'), ('landmark-trials.html', 'Landmark trials'), ('sample-size-calculator.html', 'Sample size calculator'), ('nice-vs-aao-eye-guidelines-compared.html', 'NICE and AAO guidelines compared')]),
 dict(file='surgical-skill-score-sheet-eye-surgery-trainers.html', b='scoresheet.html', hub='lens', aud='PO', short='Surgical Skill Score Sheet',
  title='Surgical Skill Score Sheet for Eye Surgery Trainers: Phaco, MSICS, Pterygium, Trabeculectomy, Squint and Injections',
  desc='A step-by-step skill score sheet for eye surgery training: five clear levels for each step of phaco, MSICS, pterygium with graft, trabeculectomy, squint surgery and intravitreal injection, linked to your surgical logbook, with trends, practice tasks, printing and CSV download.',
  cards=[C('Level 3 on the score sheet', 'Trainee did the step with spoken prompts only'), C('When to hand a step over', 'Level 4 to 5 in about five routine cases in a row, if the unit allows'), C('Best time to fill in the sheet', 'Within an hour of the case, trainee first'), C('Every feedback talk ends with', 'One thing done well', 'One thing to practise, with a task for it')],
  sources=['Golnik KC et al. International Council of Ophthalmology Ophthalmology Surgical Competency Assessment Rubrics (ICO-OSCAR), for the published validated rubrics', 'Saleh GM et al. Objective structured assessment of cataract surgical skill. Arch Ophthalmol 2007;125:363-6', 'Original step lists and level descriptions by Dr Dhaval Patel'],
  related=[('surgical-logbook-cataract-outcome-audit.html', 'Surgical logbook and outcome audit'), ('wet-lab-training-guide.html', 'Wet lab training guide'), ('eye-simulators.html', 'Eye simulators'), ('phaco-steps-beginners.html', 'Phaco steps for beginners')]),
]
G.AUD.setdefault('M', '<a href="medical-students.html">MBBS students</a>')
def pages():
    for P in PAGES:
        P = dict(P); b = B.label(body(P.pop('b'))); tool = P['cards'] is None
        P['cards'] = P['cards'] or [C('x', 'y')]; P['body'] = b
        P['related'] = [(h, t + (' (patient page)' if B.is_clinic(h) else '')) for h, t in P['related']]
        G.build(SITE, P, B.TPL); B.finish(P['file'], P['title'])
        p = f"{SITE}/{P['file']}"; t = open(p, encoding='utf-8').read()
        if tool: t = re.sub(r'<div class="selftest" data-mode="cards">.*?</script>\s*</div>', '', t, count=1, flags=re.S)
        t = t.replace('<div class="text pl-8 pp-host">', '<div class="text pl-8">')
        open(p, 'w', encoding='utf-8').write(t)
def cases():
    import cases as K
    p = SITE + '/today-in-the-eye-opd-daily-case.html'; t = open(p, encoding='utf-8').read()
    m = re.search(r'(id="ocData">)(.*?)(</script>)', t, re.S); D = json.loads(m.group(2))[:30]; rnd = random.Random(2312)
    for c in K.C:
        q = [{'q': c[i], 'o': list(c[i + 1]), 'a': 0, 'e': c[i + 2]} for i in (2, 5)]
        D.append({'t': c[0], 'v': c[1], 'q': q, 'l': c[8] + '.html'})
    for c in D:                       # answers used to be nearly always the second option: shuffle all, fixed seed
        for q in c['q']:
            right = q['o'][q['a']]; q['o'] = sorted(q['o']); rnd.shuffle(q['o']); q['a'] = q['o'].index(right)
    links = {}
    for c in D:
        if c['l'] not in links: links[c['l']] = html.unescape(re.search(r'<title>(.*?)</title>', open(SITE + '/' + c['l'], encoding='utf-8').read(), re.S).group(1)).split(' | ')[0].strip()
        c['lt'] = links[c['l']]
    t = t[:m.start(2)] + json.dumps(D, ensure_ascii=False).replace('</', '<\\/') + t[m.end(2):]
    t = re.sub(r'(id="all">All) (?:\d+ )?cases</h3><ol style="font-size:14.5px;">.*?</ol>', lambda x: x.group(1) + f' {len(D)} cases</h3><ol style="font-size:14.5px;" id="ocAll">' + ''.join(f'<li><a href="#opdCase" data-c="{i}">{html.escape(c["t"], quote=False)}</a></li>' for i, c in enumerate(D)) + '</ol>', t, count=1, flags=re.S)
    t = t.replace('''"\\">"+c.l.replace(".html","").replace(/-/g," ")+"</a>"''', '''"\\">"+esc(c.lt)+"</a>"''')
    if 'ocAll")' not in t: t = t.replace('show(today)})();</script>', 'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("#ocAll a");if(a)show(+a.getAttribute("data-c"))});show(today)})();</script>', 1)
    t = t.replace('One short clinical case every day, the kind you meet in the eye OPD.', f'One short clinical case every day, the kind you meet in the eye OPD: {len(D)} cases, from the welder at 2 a.m. to the baby with a white pupil.')
    t = t.replace('you can also browse earlier ones', 'you can also open any case from the list below')
    t = t.replace('Last updated: November 2026', 'Last updated: December 2026').replace('Updated November 2026.', 'Updated December 2026.')
    t = re.sub(r'"dateModified": "[0-9-]+"', '"dateModified": "2026-12-23"', t)
    open(p, 'w', encoding='utf-8').write(t); print('daily cases', len(D), [sum(q['a'] == k for c in D for q in c['q']) for k in range(4)])
def bump():
    n = 0
    for p in glob.glob(SITE + '/*.html'):
        t = open(p, encoding='utf-8').read(); o = t
        t = re.sub(r'(js/(?:mocktest|selftest|flashcard-review)\.js\?v=)\d+[a-z]?', r'\g<1>' + V, t)
        if t != o: open(p, 'w', encoding='utf-8').write(t); n += 1
    print('script versions updated on', n)
if __name__ == '__main__':
    w = sys.argv[1:] or ['pages', 'cases', 'bump']
    for x in w: globals()[x]()
