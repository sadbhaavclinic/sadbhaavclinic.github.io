import sys, re, json, glob, os
sys.path.insert(0, '/home/claude/tools/bk'); sys.path.insert(0, '/home/claude/tools')
from common import BOOKS, HUB, E
SITE = '/home/claude/site/sad website copy 12'; os.chdir(SITE)
SH = json.load(open('/home/claude/books_in/sherlock.json', encoding='utf-8'))['vols']
CT = {c: t for s in json.load(open('/home/claude/books_in/court.json', encoding='utf-8')) for c, t in s['cases']}
VOLN = {1: 'Volume I', 2: 'Volume II', 3: 'Volume III', 4: 'Volume IV'}
FREE_S = {(1, 1), (3, 1)}; FREE_C = {'D1'}
from common import brit
def stitle(v, n):
    t = SH[v - 1]['cases'][n - 1]; assert t[0] == n
    return brit(t[1].replace("'", '’'))
def ctitle(c): return brit(CT[c].split(' — ')[0])

MAP = {
 'angleclosure.html': ([(1, 1)], ['D1']), 'uveitis.html': ([(3, 1)], ['H1']), 'uveitis-made-easy.html': ([(3, 1)], ['H1', 'H45']),
 'retinal-detachment-guide.html': ([(1, 2)], ['D31']), 'practical-exam-case-retinal-detachment.html': ([(1, 2)], ['D31']),
 'allergic-conjunctivitis-vkc.html': ([(1, 4)], ['D3']), 'congenitalglaucoma.html': ([(1, 6)], []), 'fuchsdystrophy.html': ([(1, 7)], []),
 'thyroid-eye-disease.html': ([(1, 13)], ['H11', 'CA3']), 'myasthenia-gravis-eye.html': ([(1, 16)], ['H39']),
 'diabetic-retinopathy-guide.html': ([(1, 17)], ['D23', 'CA1']), 'pterygium-surgery-residents.html': ([(1, 19)], ['D6']),
 'poag-ocular-hypertension.html': ([(1, 22)], ['D33', 'D12']), 'amd.html': ([(1, 23), (1, 24)], ['H32']),
 'chemicalinjury.html': ([(1, 26)], ['H21']), 'nasolacrimal.html': ([(1, 27)], ['D14']),
 'congenital-nasolacrimal-duct-obstruction.html': ([(1, 37)], ['D13']), 'esotropia-exotropia-types.html': ([(1, 29)], ['D10', 'D30']),
 'hyphema.html': ([(1, 32)], ['H17']), 'rop.html': ([(1, 36)], ['H34']), 'trachoma.html': ([(1, 39)], []),
 'pseudoexfoliation-cataract-surgery.html': ([(1, 41)], ['H28']), 'hypertensive-retinopathy.html': ([(1, 44)], ['CA2']),
 'congenitalcataract.html': ([(1, 45)], ['H14']), 'amblyopia.html': ([(1, 46)], ['D34']), 'gca.html': ([(2, 1)], ['H20']),
 'inherited-retinal-dystrophies.html': ([(2, 4)], []), 'microbialkeratitis.html': ([(2, 10)], ['D8', 'H3']), 'vkh.html': ([(2, 15)], ['H19', 'S2']),
 'sympathetic-ophthalmia.html': ([(2, 16)], []), 'valsalva-terson-purtscher-retinopathy.html': ([(2, 8), (2, 19)], ['H58']),
 'behcet.html': ([(2, 20)], ['S12']), 'granulomatous-uveitis-tb-sarcoid-syphilis.html': ([(2, 24)], ['S20', 'CA5']),
 'choroidal-naevus-vs-melanoma.html': ([(2, 22)], ['S23']), 'optic-neuritis-vs-naion-vs-aaion.html': ([(3, 2)], ['H7']),
 'opticneuritis.html': ([(3, 3)], ['S26']), 'orbital-cellulitis.html': ([], ['D18', 'H10']), 'disc-drusen-vs-papilloedema.html': ([], ['H8']),
 'papilledema.html': ([], ['H8', 'H37']), 'acanthamoeba-keratitis.html': ([], ['H4']), 'endophthalmitis-guide.html': ([], ['H12', 'H49']),
 'cscr.html': ([], ['H31']), 'keratoconus.html': ([], ['H15']), 'herpes-zoster-ophthalmicus.html': ([], ['H2']),
 'jia-uveitis-screening.html': ([], ['H48']), 'orbitalfracture.html': ([], ['H56', 'AP7']), 'semaglutide-naion.html': ([(4, 10)], ['H7']),
 'lens-induced-secondary-glaucoma.html': ([], ['H18']), 'practical-exam-case-glaucoma.html': ([(1, 22)], ['D33']),
 'osce-uveitis.html': ([(3, 1)], ['H1']), 'osce-glaucoma.html': ([(1, 1)], ['D1']),
}
QUIZ = {'trivia.html', 'history.html', 'fathers.html', 'eponymoussigns.html', 'instruments.html', 'ophthalmic-instruments-atlas.html', 'ophthalmic-history-case-presentation.html'}
VERSE = {'thoughts.html', 'cataractprayer.html'}
REASON = {'spot-the-diagnosis.html', 'viva-hot-seat.html', 'ophthalmology-osce-stations.html', 'ophthalmology-practical-exam-case-kit.html', 'for-pg-residents.html', 'start-here.html', 'mock-tests.html'}

def box(page):
    s, c = MAP[page]; parts = []
    if s:
        items = [f'“{E(stitle(v, n))}” ({VOLN[v]}, Case {n}{", free to read" if (v, n) in FREE_S else ""})' for v, n in s]
        parts.append(f'<a href="{BOOKS["sherlock"]["page"]}">Sherlock’s Eye Clinic</a> solves it as a detective case: ' + ' and '.join(items))
    if c:
        items = [f'{cc} “{E(ctitle(cc))}”{" (free sample)" if cc in FREE_C else ""}' for cc in c]
        parts.append(f'<a href="{BOOKS["court"]["page"]}">The Eye Court</a> puts it on trial: ' + ' and '.join(items))
    return ('<div class="dr-note rpc-bookcase" style="font-size:15px;padding:10px 14px"><span class="fa fa-book mr-1" aria-hidden="true"></span>'
            '<b>Test your reasoning on this topic:</b> ' + '; '.join(parts) + f'. <a href="{HUB}">Learn ophthalmology differently</a> with case, courtroom, puzzle and verse books.</div>')
QBOX = ('<div class="dr-note rpc-bookcase" style="font-size:15px;padding:10px 14px"><span class="fa fa-puzzle-piece mr-1" aria-hidden="true"></span>'
        f'<b>Enjoy eponyms, history and quiz questions?</b> <a href="{BOOKS["mind"]["page"]}">OphthalMIND</a> has 1,188 puzzles, from instrument inventors to ophthalmology in history, Nobel science and art. '
        f'<a href="{BOOKS["mind"]["sample"]}">Try ten free puzzles</a>.</div>')
VBOX = ('<div class="dr-note rpc-bookcase" style="font-size:15px;padding:10px 14px"><span class="fa fa-book mr-1" aria-hidden="true"></span>'
        f'<b>Ophthalmology in verse:</b> <a href="{BOOKS["gita"]["page"]}">Ophthal GITA</a> teaches the whole subject in 18 chapters of verse, in the manner of the Bhagavad Gita. '
        f'<a href="{BOOKS["gita"]["sample"]}">Read free sample verses</a>.</div>')

RBOX = ('<div class="dr-note rpc-bookcase" style="font-size:15px;padding:10px 14px"><span class="fa fa-book mr-1" aria-hidden="true"></span>'
        f'<b>Want whole cases to reason through?</b> <a href="{BOOKS["sherlock"]["page"]}">Sherlock’s Eye Clinic</a> gives you 179 detective-style cases with clues in stages, and '
        f'<a href="{BOOKS["court"]["page"]}">The Eye Court</a> tries 160 differentials with prosecution and defence. Read <a href="{BOOKS["sherlock"]["sample"]}">two free cases</a> and <a href="{BOOKS["court"]["sample"]}">a free trial</a>.</div>')
ANCH = ['<div class="me-traps"', '<div class="selftest"', '<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>', '<div class="rpc-cta"', '<div class="cite-box"']
def insert(t, b):
    if 'rpc-bookcase' in t: return t, False
    m = re.search(r'<div class="dr-note rpc-dxlink"[^>]*>.*?</div>', t, re.S)
    if m: return t[:m.end()] + '\n' + b + t[m.end():], True
    pos = [t.find(a) for a in ANCH if t.find(a) > 0]
    if not pos: return t, False
    i = min(pos); return t[:i] + b + '\n' + t[i:], True

SIDECARD = (f'<a class="sidebar-okat sidebar-dec sidebar-learn" href="{HUB}" aria-label="Five books that teach ophthalmology differently, by Dr Dhaval Patel">'
            f' <div class="so-covers"><img src="{BOOKS["sherlock"]["thumb"]}" alt="" width="200" height="320" loading="lazy"><img src="{BOOKS["court"]["thumb"]}" alt="" width="200" height="320" loading="lazy"><img src="{BOOKS["mind"]["thumb"]}" alt="" width="200" height="320" loading="lazy"></div>'
            ' <strong>New: learn ophthalmology differently</strong> <span>Detective cases, courtroom trials, 1,188 puzzles, 150 paradoxes and ophthalmology in verse. Free samples inside.</span><br> <em>See the five books &rarr;</em> </a> ')
FOOT_A = '<li><a href="optom-decoded.html"><span class="fa fa-chevron-right mr-2"></span>OptomDecoded (optometry)</a></li>'
FOOT_ADD = ''.join(f'\n                <li><a href="{BOOKS[k]["page"]}"><span class="fa fa-chevron-right mr-2"></span>{E(n)}</a></li>' for k, n in
                   [('sherlock', 'Sherlock’s Eye Clinic (case files)'), ('court', 'The Eye Court (differentials)'), ('mind', 'OphthalMIND (puzzles)'), ('gita', 'Ophthal GITA (in verse)')])
NAV_A = '<a class="dropdown-item" href="which-exam-book-chooser.html">Which Book for Which Exam?</a>'
NAV_ADD = f'\n                <a class="dropdown-item" href="{HUB}">Cases, Puzzles &amp; Verse Books</a>'

cnt = dict(box=0, side=0, foot=0, nav=0)
for f in sorted(glob.glob('*.html')):
    
    t = open(f, encoding='utf-8').read(); o = t
    if f in MAP: t, ok = insert(t, box(f)); cnt['box'] += ok
    elif f in QUIZ: t, ok = insert(t, QBOX); cnt['box'] += ok
    elif f in VERSE: t, ok = insert(t, VBOX); cnt['box'] += ok
    elif f in REASON: t, ok = insert(t, RBOX); cnt['box'] += ok
    if 'sidebar-learn' not in t and '<a class="sidebar-okat sidebar-dec" href="decoded-series-ophthalmology-exam-books.html"' in t:
        t = t.replace('<a class="sidebar-okat sidebar-dec" href="decoded-series-ophthalmology-exam-books.html"', SIDECARD + '<a class="sidebar-okat sidebar-dec" href="decoded-series-ophthalmology-exam-books.html"', 1); cnt['side'] += 1
    if FOOT_A in t and BOOKS['sherlock']['page'] + '"><span class="fa fa-chevron-right' not in t:
        t = t.replace(FOOT_A, FOOT_A + FOOT_ADD, 1); cnt['foot'] += 1
    if NAV_A in t and f'href="{HUB}">Cases' not in t:
        t = t.replace(NAV_A, NAV_A + NAV_ADD, 1); cnt['nav'] += 1
    if t != o: open(f, 'w', encoding='utf-8').write(t)
print(cnt)
missing = [p for p in list(MAP) + list(QUIZ) + list(VERSE) + list(REASON) if not os.path.exists(p)]
print('missing', missing)
for p in list(MAP) + list(QUIZ) + list(VERSE) + list(REASON):
    if os.path.exists(p) and 'rpc-bookcase' not in open(p, encoding='utf-8').read(): print('no box', p)
