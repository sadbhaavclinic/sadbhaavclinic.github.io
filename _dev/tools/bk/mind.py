import re, json, sys
sys.path.insert(0, '/home/claude/tools/bk'); sys.path.insert(0, '/home/claude/tools')
from common import *

P_ = json.load(open('/home/claude/books_in/mind.json', encoding='utf-8'))
PICK = [('1.2', 'Chapter 1 · Instruments: eponyms and origins'), ('1.19', 'Chapter 1 · Instruments: eponyms and origins'),
        ('3.87', 'Chapter 3 · Basic sciences'), ('4.42', 'Chapter 4 · Optics and refraction (history of contact lenses)'),
        ('5.25', 'Chapter 5 · Cornea and external disease'), ('6.57', 'Chapter 6 · Lens and cataract'), ('7.28', 'Chapter 7 · Glaucoma'),
        ('8.24', 'Chapter 8 · Neuro-ophthalmology'), ('9.27', 'Chapter 9 · Strabismus and paediatric ophthalmology'), ('10.20', 'Chapter 10 · Retina and vitreous')]
CH = [('1', 'Ophthalmic instruments: eponyms and origins'), ('2', 'Pioneers of ophthalmology'), ('3', 'Basic sciences (anatomy and physiology)'),
      ('4', 'Optics and refraction'), ('5', 'Cornea and external disease'), ('6', 'Lens and cataract'), ('7', 'Glaucoma'),
      ('8', 'Neuro-ophthalmology'), ('9', 'Strabismus and paediatric ophthalmology'), ('10', 'Retina and vitreous'), ('11', 'Uvea'),
      ('12', 'Oculoplasty and orbit'), ('13', 'Community ophthalmology'), ('14', 'Miscellaneous (cross-subspecialty)'),
      ('15', 'Ophthalmology in unexpected places')]
BOX = 'border:1px solid #d6e0ea;border-radius:8px;padding:12px 16px;margin:12px 0;background:#fbfcfe'

def fmt_puzzle(txt):
    txt = brit(re.sub(r'[ \t]+', ' ', txt)).strip()
    lines = [l.strip() for l in txt.split('\n') if l.strip()]
    # join wrapped lines: new line starts with "Clue", "A.", "B." etc.
    items = []
    for l in lines:
        if re.match(r'(Clue \d|Clue \d \(final\)|[A-D]\.\s|Part \d|Reasoning only)', l) or not items: items.append(l)
        else: items[-1] += ' ' + l
    # options inline "A. ... B. ..." split
    out = []
    for it in items:
        parts = re.split(r'\s(?=[B-D]\.\s)', it) if re.match(r'[A-D]\.\s', it) or re.search(r'\sA\.\s.*\sB\.\s', it) else [it]
        if len(parts) == 1 and re.search(r'\sA\.\s', it):
            pre, _, rest = it.partition(' A. '); out.append(pre); parts = re.split(r'\s(?=[B-D]\.\s)', 'A. ' + rest)
        out += parts
    html_ = ''
    for o in out:
        m = re.match(r'(Clue \d(?: \(final\))?):\s*(.*)', o)
        if m: html_ += f'<p class="mb-1"><strong>{E(m.group(1))}:</strong> {E(m.group(2))}</p>'
        elif re.match(r'[A-D]\.\s', o): html_ += f'<p class="mb-1" style="padding-left:14px">{E(o)}</p>'
        else: html_ += f'<p class="mb-1">{E(o)}</p>'
    return html_

def puzzles():
    out = []
    for n, (k, ch) in enumerate(PICK, 1):
        p = P_[k]
        out.append(f'<div style="{BOX}"><p class="mb-1" style="font-size:13px;color:#6b7785">{E(ch)} · Puzzle {k} · {p["stars"]} · {E(p["type"])}</p>'
                   + fmt_puzzle(p['text']) +
                   f'<details class="mt-2"><summary><strong>Show the answer</strong></summary><div class="vh-ans" style="margin-top:6px">{E(brit(p["answer"]))}</div></details></div>')
    return '\n'.join(out)

FAQ = [
 ('Who is OphthalMIND for?', 'PG residents preparing for theory exams, vivas and conference quiz rounds; practising ophthalmologists who enjoy quizzes; and quiz-masters looking for well-checked questions.'),
 ('What kinds of puzzles are in it?', 'Case-crackers with clues that narrow down step by step, sequence puzzles, number and formula puzzles, match-the-pairs, odd-one-out, word puzzles and integrative questions, each rated one to three stars. Answers follow each chapter.'),
 ('What is in Chapter 15?', 'A chapter of surprising, verified connections between ophthalmology and world history, Nobel science, art, sport, mythology and politics: ideal for quiz rounds and conference dinners.'),
 ('Is it useful for exams or only for fun?', 'Chapters 1 to 14 cover the clinical core of every subspecialty to postgraduate depth, and the reasoning-style questions are the kind that appear in vivas. Chapter 15 is for curiosity and quiz rounds.'),
 ('Can I try it first?', 'Yes: ten puzzles from the book, with answers, are free on this page.'),
]

def body():
    b = BOOKS['mind']
    facts = ['<strong>1,188 puzzles</strong> in 15 chapters, each rated ★ to ★★★',
             'Case-crackers, sequences, match-the-pairs, odd-one-out, number and word puzzles, integrative questions',
             'Chapters 1–14: the clinical core, from instruments and basic sciences to community ophthalmology',
             'Chapter 15: <strong>ophthalmology in unexpected places</strong>: history, Nobel science, art, sport and politics',
             'Answer keys after every chapter, with the reasoning, not just the letter']
    blurb = ('The questions that really sharpen a clinician rarely look like a standard MCQ bank. <strong>OphthalMIND</strong> collects 1,188 of them: '
             'puzzles that connect facts across subspecialties, reward reasoning over recall, and occasionally surprise you. '
             'It grew out of years of preparing residents for exams and conference quizzes, after Dr Dhaval Patel won an ophthalmology society quiz in 2012.')
    out = [bookhero('mind', facts, blurb)]
    out.append(h2('chapters', 'The 15 chapters'))
    out.append('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Chapter</th><th>Topic</th></tr></thead><tbody>' +
               ''.join(f'<tr><td>{n}</td><td>{E(t)}</td></tr>' for n, t in CH) + '</tbody></table></div>')
    out.append(h2('formats', 'Seven puzzle formats'))
    out.append('<ul><li><strong>Case-cracker:</strong> three clues, each narrowing the field, the last one decisive.</li>'
               '<li><strong>Sequence:</strong> put steps, events or layers in the right order.</li>'
               '<li><strong>Number and formula:</strong> work out the value and explain why it matters.</li>'
               '<li><strong>Match-the-pairs:</strong> instruments to inventors, signs to diseases, drugs to effects.</li>'
               '<li><strong>Odd one out:</strong> spot the item that does not belong, and say why.</li>'
               '<li><strong>Word puzzles:</strong> unscramble the eponym from the clue.</li>'
               '<li><strong>Integrative:</strong> multi-part questions that join several subspecialties.</li></ul>')
    out.append(h2('free-puzzles', 'Ten free puzzles from the book'))
    out.append('<p>Try these exactly as they appear in the book. Answer in your head (or out loud, quiz-style) before you open the answer.</p>')
    out.append(puzzles())
    out.append(h2('unexpected', 'Chapter 15: ophthalmology in unexpected places'))
    out.append('<p>The chapter that began with one question (“is there a <em>mother</em> of ophthalmology, the way there are so many fathers?”) and kept going. Among its stories:</p>'
               '<ul><li>The Swedish Nobel laureate in medicine who stood in the way of Einstein’s Nobel Prize.</li>'
               '<li>The chemist who, purged from his research post, invented the soft contact lens at his kitchen table with his sons’ toy construction set (Puzzle 4.42 above gives you a taste).</li>'
               '<li>The Test cricketer who lost the sight of one eye in a car accident and became his country’s youngest captain within months.</li>'
               '<li>Kepler, who set aside the orbit of Mars to work out that the retina forms an inverted image.</li>'
               '<li>Ophthalmologists who became heads of government and health ministers, and the surgeon whose cryoprobe connects a British prime minister and a South African president.</li></ul>'
               '<p>Every story was checked as carefully as any clinical fact, and where a popular story did not hold up, the book says so.</p>')
    out.append(f'<div class="intl-book" style="border:1px solid #d6e0ea;border-left:4px solid #E07B4C;border-radius:6px;padding:14px 18px;margin:22px 0;background:#fbfcfe">'
               '<p class="mb-2" style="font-size:18px"><strong>1,178 more puzzles in the book</strong></p>'
               '<p class="mb-2">Use Chapters 1–14 for exam revision and Chapter 15 for your next quiz round.</p>' + stores(b['asin']) + DISCLOSE + '</div>')
    out.append('<p>More free quiz-style practice on the site: <a href="trivia.html">ophthalmology trivia</a>, <a href="history.html">history of ophthalmology</a>, '
               '<a href="mock-tests.html">mock tests</a> and the <a href="viva-hot-seat.html">Viva Hot Seat</a>.</p>')
    out.append(faq(FAQ))
    out.append(otherbooks('mind'))
    return '\n'.join(out)

PAGE = dict(file='ophthalmind.html', hub='books', aud='PO', key='mind',
    title='OphthalMIND: 1,188 Ophthalmology Puzzles for PG Exams and Quizzes (Free Sample Puzzles)',
    short='OphthalMIND',
    desc='OphthalMIND by Dr Dhaval Patel: 1,188 ophthalmology puzzles (case-crackers, sequences, match-the-pairs, odd-one-out) across 15 chapters, plus ophthalmology in history and culture. Try 10 free puzzles.',
    alt='The ophthalmology you studied, and the ophthalmology you didn’t: 1,188 puzzles',
    cards=[{"f": "Placido disc", "b": ["Antonio Placido, 1880", "Concentric rings reflected from the cornea: ancestor of corneal topography"]},
           {"f": "Siderosis bulbi vs chalcosis", "b": ["Siderosis: iron; rust-brown iris, falling ERG, worse prognosis", "Chalcosis: copper; often better tolerated"]},
           {"f": "Parinaud (dorsal midbrain) syndrome", "b": ["Upgaze palsy, light-near dissociation, convergence-retraction nystagmus", "Classically a pineal region mass"]},
           {"f": "CHARGE syndrome", "b": ["Coloboma, Heart defects, Atresia choanae, Retarded growth, Genital and Ear anomalies", "Cataract is not part of the acronym"]}],
    sources=['Patel D. OphthalMIND: The ophthalmology you studied, and the ophthalmology you didn’t. Kindle edition, 2026. ASIN B0HJ8GB9WY.'],
    related=[('trivia.html', 'Ophthalmology trivia'), ('history.html', 'History of ophthalmology'), (HUB, 'Learn ophthalmology differently'), ('mykindlebooks.html', 'All books by Dr Dhaval Patel')],
    faq=FAQ, body=body)
