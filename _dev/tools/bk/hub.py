import sys
sys.path.insert(0, '/home/claude/tools/bk'); sys.path.insert(0, '/home/claude/tools')
from common import *

FAQ = [
 ('Are these books a replacement for a textbook?', 'No. They are for the stage after you have read the textbook: they train you to reason, recall and decide. Use them alongside your standard texts and a question bank.'),
 ('Which one should I start with?', 'If you like stories, start with Sherlock’s Eye Clinic. If you want exam-style pressure on close differentials, The Eye Court. If you enjoy quizzes, OphthalMIND. If you remember things best when they rhyme, Ophthal GITA.'),
 ('Are they only for India?', 'No. The medicine is international and the books are on Amazon India, US, UK, Canada and Australia, as Kindle editions that work in the free Kindle app.'),
 ('Can I try them free?', 'Yes. Each book page has free samples: two full Sherlock cases, a complete Eye Court trial, ten OphthalMIND puzzles, and verses and dilemmas from Ophthal GITA.'),
]

def card(k, extra):
    b = BOOKS[k]
    return (f'<div style="display:flex;flex-wrap:wrap;gap:18px;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin:14px 0;background:#fff">'
            f'<a href="{b["page"]}" style="flex:0 0 auto"><img src="{b["cover"]}" alt="{E(b["name"])} by Dr Dhaval Patel, book cover" width="600" height="{960 if k in ("sherlock","court") else 894}" loading="lazy" style="width:140px;height:auto;border-radius:5px;box-shadow:0 4px 12px rgba(0,0,0,.15)"></a>'
            f'<div style="flex:1 1 280px"><h3 class="mt-0"><a href="{b["page"]}">{E(b["name"])}</a></h3><p class="mb-1" style="color:#6b7785">{E(b["tag"])}</p>'
            f'<p>{E(b["hook"])}</p><p class="mb-2">{extra}</p>'
            f'<p class="mb-2"><a href="{b["sample"]}" style="display:inline-block;background:#1D4E89;color:#fff;border-radius:6px;padding:7px 14px;font-weight:600;text-decoration:none;margin-right:6px">Read the free sample</a>'
            f'<a href="{b["page"]}" style="display:inline-block;border:1px solid #1D4E89;color:#1D4E89;border-radius:6px;padding:6px 14px;font-weight:600;text-decoration:none">About the book</a></p>'
            + stores(b['asin']) + '</div></div>')

def body():
    o = ['<p class="lead">Most revision material asks you to remember an answer. These four books by Dr Dhaval Patel ask you to <strong>arrive</strong> at it: as a detective, as a judge, as a quizzer or as a reciter of verse. '
         'Same ophthalmology, four different doors into it.</p>']
    o.append(h2('the-books', 'The four books'))
    o.append(card('sherlock', '<strong>Best for:</strong> case-based reasoning, vivas and long cases. Four volumes: Classic, Cold, Moriarty’s (mimic pairs) and the Unsolved Files.'))
    o.append(card('court', '<strong>Best for:</strong> close differentials and MCQ traps. District, High and Supreme Court, plus Double Jeopardy, Class Action Suits and The Appeal.'))
    o.append(card('mind', '<strong>Best for:</strong> rapid-fire recall, eponyms and history, quiz rounds and conference fun.'))
    o.append(card('gita', '<strong>Best for:</strong> a complete, memorable revision course, with red-flag verses and 108 clinical dilemmas.'))
    o.append(DISCLOSE)
    o.append(h2('which', 'Which book suits the way you learn?'))
    o.append('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>If you…</th><th>Start with</th><th>Why</th></tr></thead><tbody>'
             '<tr><td>Remember cases better than lists</td><td><a href="sherlocks-eye-clinic.html">Sherlock’s Eye Clinic</a></td><td>Clues in stages, then the reasoning chain</td></tr>'
             '<tr><td>Keep falling for the “obvious” option in MCQs</td><td><a href="eye-court-ophthal-adalat.html">The Eye Court</a></td><td>Every sign is cross-examined; the Bailiff calls out the traps</td></tr>'
             '<tr><td>Freeze in vivas when asked something unexpected</td><td><a href="sherlocks-eye-clinic.html">Sherlock’s Eye Clinic</a> and <a href="eye-court-ophthal-adalat.html">The Eye Court</a></td><td>Both make you commit to a diagnosis before the answer</td></tr>'
             '<tr><td>Love quizzes, eponyms and the history behind them</td><td><a href="ophthalmind.html">OphthalMIND</a></td><td>1,188 puzzles in seven formats</td></tr>'
             '<tr><td>Remember songs and rhymes long after prose</td><td><a href="ophthal-gita.html">Ophthal GITA</a></td><td>The whole subject in metre, chapter by chapter</td></tr>'
             '<tr><td>Need a big bank of exam-style MCQs</td><td>The <a href="decoded-series-ophthalmology-exam-books.html">Decoded series</a></td><td>OKAT, FICO, FRCOphth, OKAP and ABO, FEBO and OptomDecoded</td></tr>'
             '</tbody></table></div>')
    o.append(h2('plan', 'Using them together in the last three months before an exam'))
    o.append('<ol><li><strong>Daily:</strong> five OphthalMIND puzzles from the chapter you revised that day.</li>'
             '<li><strong>Three times a week:</strong> one Sherlock case and one Eye Court trial on the same topic: one teaches the pattern, the other the trap.</li>'
             '<li><strong>Weekly:</strong> read the Ophthal GITA chapter for that subspecialty aloud once; scan its ⚠ verses for emergencies.</li>'
             '<li><strong>Every fortnight:</strong> a timed <a href="mock-tests.html">mock test</a> to check what has stuck.</li></ol>')
    o.append(faq(FAQ))
    o.append('<p>See also: <a href="mykindlebooks.html">all books by Dr Dhaval Patel</a>, the <a href="which-exam-book-chooser.html">exam book chooser</a> and <a href="dr-dhaval-patel.html">about the author</a>.</p>')
    return '\n'.join(o)

PAGE = dict(file=HUB, hub='books', aud='PO', key=None, img='images/sherlocks-eye-clinic-cover.jpg',
    title='Learn Ophthalmology Differently: Detective Cases, Courtroom Trials, Puzzles and Verse (4 Books with Free Samples)',
    short='Learn Ophthalmology Differently',
    desc='Four books by Dr Dhaval Patel that teach ophthalmology reasoning in new ways: Sherlock’s Eye Clinic, The Eye Court, OphthalMIND and Ophthal GITA. Compare them and try free samples.',
    cards=[{"f": "Sherlock’s Eye Clinic", "b": ["179 detective-style cases", "Clues in stages, deduction pause, reveal, Watson’s notes"]},
           {"f": "The Eye Court: Ophthal Adalat", "b": ["160 differentials tried in court", "Prosecution vs defence, witness signs, MCQ traps"]},
           {"f": "OphthalMIND", "b": ["1,188 puzzles in 15 chapters", "Plus ophthalmology in history and culture"]},
           {"f": "Ophthal GITA", "b": ["Whole of ophthalmology in verse, 18 chapters", "108 Arjuna’s dilemmas"]}],
    sources=['Books by Dr Dhaval Patel, Kindle editions, 2026: Sherlock’s Eye Clinic (B0GX2SPV68); OphthalMIND (B0HJ8GB9WY); The Eye Court – Ophthal Adalat (B0HKHK1PW2); Ophthal GITA (B0HKJZTYJF).'],
    related=[('sherlocks-eye-clinic.html', 'Sherlock’s Eye Clinic'), ('eye-court-ophthal-adalat.html', 'The Eye Court'), ('ophthalmind.html', 'OphthalMIND'), ('ophthal-gita.html', 'Ophthal GITA')],
    faq=FAQ, body=body,
    extra_ld=[{"@context": "https://schema.org", "@type": "ItemList", "name": "Learn ophthalmology differently: four books by Dr Dhaval Patel",
               "itemListElement": [{"@type": "ListItem", "position": i, "url": "https://www.sadbhaavclinic.com/" + BOOKS[k]['page'], "name": BOOKS[k]['name']} for i, k in enumerate(['sherlock', 'court', 'mind', 'gita'], 1)]}])
