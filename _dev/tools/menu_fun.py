# Move Eye Riddles, Fun with Eyes and Cases, Puzzles & Verse Books from Exam Prep to Learn ("Learn for fun"). Idempotent.
# Also imported by build_generic.sitefix so newly built pages get the same menu.
import re, sys, os, glob
I = '                '
RIDDLE = '<a class="dropdown-item" href="eyeriddles.html">Eye Riddles</a>'
FUN = '<a class="dropdown-item" href="eyefun.html">Fun with Eyes</a>'
BOOKS = '<a class="dropdown-item" href="learn-ophthalmology-differently-books.html">Cases, Puzzles &amp; Verse Books</a>'
EXPL = '<a class="dropdown-item" href="exclusive.html">Ophthalmology Explorer (tables &amp; trivia)</a>'
BLOCK = (EXPL + '\n' + I + '<div class="dropdown-divider"></div>\n' + I + '<h6 class="dropdown-header">Learn for fun</h6>\n' +
         I + RIDDLE + '\n' + I + FUN + '\n' + I + BOOKS)

RENAME = [('<a class="dropdown-item" href="ophthalmology-theory-short-notes.html">Theory Short Notes</a>',
           '<a class="dropdown-item" href="ophthalmology-theory-short-notes.html">Theory: 40 Most-Asked Short Notes (start here)</a>'),
          ('<a class="dropdown-item" href="rpcqbank.html">MD/MS/DNB Theory Question Bank</a>',
           '<a class="dropdown-item" href="rpcqbank.html">Theory: RPC Past Questions (727, with outlines)</a>')]

SIXM = '<a class="dropdown-item" href="first-six-months-ophthalmology-residency.html">First 6 Months Track</a>'
SURG = '<a class="dropdown-item" href="surgery-simulator.html">Surgery Simulator (rhexis, phaco, PCR and more)</a>'
OPD = '<a class="dropdown-item" href="opd-simulator.html">OPD Simulator (slit lamp, fundus, squint and more)</a>'

def fix(t):
    for a, b in RENAME: t = t.replace(a, b)
    if SIXM in t and SURG not in t: t = t.replace(SIXM, SIXM + '\n' + I + SURG, 1)
    if SURG in t and OPD not in t: t = t.replace(SURG, SURG + '\n' + I + OPD, 1)
    if 'Learn for fun</h6>' in t or EXPL not in t or RIDDLE not in t: return t
    # remove from Exam Prep: the divider just before the riddles, plus the three items
    t = re.sub(r'\s*<div class="dropdown-divider"></div>\s*' + re.escape(RIDDLE) + r'\s*' + re.escape(FUN), '', t, count=1)
    t = re.sub(r'\s*' + re.escape(RIDDLE), '', t, count=1)
    t = re.sub(r'\s*' + re.escape(FUN), '', t, count=1)
    t = re.sub(r'\s*' + re.escape(BOOKS), '', t, count=1)
    return t.replace(EXPL, BLOCK, 1)

if __name__ == '__main__':
    os.chdir(sys.argv[1]); n = 0
    for f in glob.glob('*.html'):
        t = open(f, encoding='utf-8').read(); u = fix(t)
        if u != t: open(f, 'w', encoding='utf-8').write(u); n += 1
    print('pages updated', n)
