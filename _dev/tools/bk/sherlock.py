import re, json, sys
sys.path.insert(0, '/home/claude/tools/bk'); sys.path.insert(0, '/home/claude/tools')
from common import *

D = json.load(open('/home/claude/books_in/sherlock.json', encoding='utf-8'))

def sections(md):
    parts = re.split(r'\n### ', '\n' + md.split('\n', 1)[1])
    out = []
    for p in parts:
        if not p.strip(): continue
        head, _, body = p.partition('\n')
        out.append((head.strip(), body.strip()))
    return out

def stages(body):
    # split "**Stage N — X:**\ntext" blocks
    chunks = re.split(r'\n(?=\*\*Stage \d)', '\n' + body)
    res = []
    for c in chunks:
        c = c.strip()
        if not c: continue
        m = re.match(r'\*\*(Stage \d+ — [^*]+?):?\*\*:?\s*(.*)', c, re.S)
        if m: res.append((m.group(1).rstrip(':'), m.group(2).strip()))
        else: res.append((None, c))
    return res

BOX = 'border:1px solid #d6e0ea;border-radius:8px;padding:6px 14px;margin:8px 0;background:#fbfcfe'
def render_case(md, label):
    title = re.match(r'## (Case \d+: [^{]+)', md).group(1).strip()
    out = [f'<div class="sh-case" style="border:1px solid #c9b48a;border-radius:10px;padding:16px 20px;margin:18px 0;background:#fffdf7">',
           f'<p class="mb-1" style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#7a5c2e">{E(label)}</p>',
           f'<h3 class="mt-0" style="color:#4a2a12">{E(brit(title))}</h3>']
    secs = sections(md); reveal = []
    for head, body in secs:
        body = brit(body)
        if head.startswith('The Presenting Complaint'):
            out.append('<h4 style="font-size:17px">The presenting complaint</h4>' + md_block(body))
        elif head.startswith('Clues Gathered'):
            for st, txt in stages(body):
                if st:
                    out.append(f'<details style="{BOX}"><summary><strong>Reveal the next clue: {E(st)}</strong></summary>{md_block(txt)}</details>')
                else:
                    out.append(md_block(txt))
        elif head.startswith("Reader's Deduction Pause"):
            out.append('<div class="dr-flag" style="border-left:4px solid #7a5c2e;background:#f6efe2;padding:10px 14px;margin:12px 0">'
                       f'<p class="mb-1"><strong>Reader’s deduction pause</strong></p>{md_block(body)}</div>')
        elif head.startswith('The Reveal'):
            reveal.append('<h4 style="font-size:17px">The reveal</h4>' + md_block(body))
        elif head.startswith("Watson's Notes"):
            reveal.append('<h4 style="font-size:17px">Watson’s notes</h4>' + md_block(body))
    out.append(f'<details style="{BOX};background:#fff"><summary><strong>Made your diagnosis? Reveal Holmes’s solution and Watson’s notes</strong></summary>'
               + ''.join(reveal) + '</details></div>')
    return '\n'.join(out)

V = D['vols']
VOLDESC = {
 'Volume I: Classic Cases': 'The common, foundational diagnoses every resident must nail, told so that the “obvious” answer still has to be earned.',
 'Volume II: Cold Cases': 'Rare and frequently missed diagnoses, with longer clue chains and more room for red herrings.',
 "Volume III: Moriarty's Cases": 'Deliberately deceptive presentations built on real diagnostic mimic pairs, each closed with a bedside comparison table.',
 'Volume IV: The Unsolved Files': 'Areas where the evidence is still moving; the “reveal” is an honest account of where the field stands today.'}

def toc():
    out = [h2('all-cases', 'All 179 case files')]
    out.append('<p>The full case list from the book. Titles are given with the diagnosis, as in the book’s own contents page; open a volume to browse.</p>')
    for v in V:
        out.append(f'<details style="{BOX}"><summary><strong>{E(v["name"].replace(chr(39), "’"))}</strong> ({len(v["cases"])} cases)</summary>'
                   '<ol style="font-size:15px">' + ''.join(f'<li value="{n}">{E(brit(t.replace(chr(39), "’")))} <span style="color:#6b7785">— {E(brit(d))}</span></li>' for n, t, d in v['cases']) + '</ol></details>')
    return '\n'.join(out)

FAQ = [
 ('Who is Sherlock’s Eye Clinic for?', 'Ophthalmology residents and postgraduates first; sharp final-year medical students, optometrists and practising ophthalmologists who enjoy case-based reasoning will also find plenty in it.'),
 ('Is it a story book or an exam book?', 'Both. Each case is a short detective story, but the clues, the reasoning and Watson’s management notes are written to PG exam and clinic standard. Volume III is built entirely on the mimic pairs that exam questions like to test.'),
 ('How is it different from an MCQ book?', 'An MCQ tells you the answer options. Here you are given only a presenting complaint and then the history, examination and investigations in stages, so you practise the real skill: forming the diagnosis yourself before you are told.'),
 ('Can I read it on my phone?', 'Yes. It is a Kindle book, so it works in the free Kindle app on any phone, tablet or computer, as well as on Kindle devices.'),
 ('Can I try a case before buying?', 'Yes: two complete cases from the book are free on this page, one from Volume I and one from Volume III.'),
]

def body():
    b = BOOKS['sherlock']
    facts = ['<strong>179 case files</strong> in four volumes: Classic Cases (47), Cold Cases (41), Moriarty’s Cases (81) and The Unsolved Files (10)',
             'Every case: presenting complaint → clues in stages → a <strong>reader’s deduction pause</strong> → Holmes’s reveal → Watson’s management notes',
             'Volume III: <strong>81 mimic pairs</strong> (angle closure vs uveitis, CRAO vs AION, HSV vs steroid-modified ulcer…) with bedside comparison tables',
             'Covers every subspecialty: cornea, glaucoma, retina, uvea, neuro-ophthalmology, paediatrics, oculoplasty and trauma']
    blurb = ('“Note the sequence, Watson, not merely the symptoms.” <strong>Sherlock’s Eye Clinic</strong> turns ophthalmology diagnosis into detective work. '
             'Each case opens with a bare presenting complaint, gives you the clues one stage at a time, and then stops: <em>what is your diagnosis?</em> '
             'Only then does Holmes walk through the reasoning, and Watson sums up what to do on Monday morning.')
    out = [bookhero('sherlock', facts, blurb)]
    out.append(h2('how-it-works', 'How every case works'))
    out.append('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Step</th><th>What you get</th><th>What it trains</th></tr></thead><tbody>'
               '<tr><td>The presenting complaint</td><td>A short opening, as the patient tells it</td><td>Listening for the detail that matters</td></tr>'
               '<tr><td>Clues gathered</td><td>History, then examination, then investigation when needed</td><td>Updating a differential as evidence arrives</td></tr>'
               '<tr><td>Reader’s deduction pause</td><td>A pointed question before the answer</td><td>Committing to a diagnosis yourself</td></tr>'
               '<tr><td>The reveal</td><td>Holmes’s reasoning chain, in his own voice</td><td>Why each clue counts, and the traps</td></tr>'
               '<tr><td>Watson’s notes</td><td>What happened, urgency, management and a “don’t miss”</td><td>Turning the diagnosis into action</td></tr>'
               '</tbody></table></div>')
    out.append(h2('volumes', 'The four volumes'))
    out.append('<ul>' + ''.join(f'<li><strong>{E(v["name"].replace(chr(39), "’"))}</strong> ({len(v["cases"])} cases): {E(VOLDESC[v["name"]])}</li>' for v in V) + '</ul>')
    out.append(h2('free-cases', 'Free case files from the book'))
    out.append('<p>Two complete cases, exactly as they appear in the book. Read the complaint, open the clues one at a time, and make your diagnosis before you reveal Holmes’s solution.</p>')
    out.append(render_case(D['c1'], 'Volume I · Classic Cases · Case 1'))
    out.append(render_case(D['m1'], 'Volume III · Moriarty’s Cases · Case 1'))
    out.append(f'<div class="intl-book" style="border:1px solid #d6e0ea;border-left:4px solid #7a5c2e;border-radius:6px;padding:14px 18px;margin:22px 0;background:#fbfcfe">'
               f'<p class="mb-2" style="font-size:18px"><strong>Enjoyed the chase? 177 more cases are waiting.</strong></p>'
               f'<p class="mb-2">Cold cases like Susac syndrome and the potter’s copper ring, 81 Moriarty mimic pairs, and ten Unsolved Files where the evidence is still being written.</p>'
               + stores(b['asin']) + DISCLOSE + '</div>')
    out.append(toc())
    out.append(h2('who', 'Who it is for'))
    out.append('<ul><li><strong>PG residents</strong> preparing for MS, DNB, FICO, FRCOphth and similar exams, who need to reason, not just recall.</li>'
               '<li><strong>Viva and OSCE candidates</strong>: the stepwise clue format is exactly how examiners unfold a case.</li>'
               '<li><strong>Teachers</strong> who want ready-made case discussions for teaching rounds.</li>'
               '<li><strong>Practising ophthalmologists and optometrists</strong> who enjoy a good clinical mystery.</li></ul>')
    out.append('<p>Practise the same skill for free on the site: <a href="spot-the-diagnosis.html">Spot the diagnosis</a>, the <a href="viva-hot-seat.html">Viva Hot Seat</a> and the <a href="diagnostics-lab.html">Diagnostics Lab</a>.</p>')
    out.append(faq(FAQ))
    out.append(otherbooks('sherlock'))
    return '\n'.join(out)

PAGE = dict(file='sherlocks-eye-clinic.html', hub='books', aud='PO', key='sherlock',
    title="Sherlock’s Eye Clinic: 179 Detective-Style Ophthalmology Case Files (Free Sample Cases)",
    short="Sherlock’s Eye Clinic",
    desc="Sherlock’s Eye Clinic by Dr Dhaval Patel: 179 ophthalmology cases told as detective stories, with clues in stages, a deduction pause, Holmes’s reveal and Watson’s management notes. Read two free cases.",
    alt='Detective-style ophthalmology case files: 179 diagnostic mysteries',
    cards=[{"f": "Angle closure vs anterior uveitis: the pupil", "b": ["Angle closure: mid-dilated, fixed, round", "Uveitis: small, often irregular (posterior synechiae)"]},
           {"f": "Angle closure vs anterior uveitis: IOP and angle", "b": ["Angle closure: very high IOP, narrow angle in both eyes", "Uveitis: normal to moderately raised IOP, open angle"]},
           {"f": "Why examine the fellow eye in acute angle closure?", "b": ["It shares the same crowded anatomy", "It needs laser iridotomy too"]},
           {"f": "Pilocarpine in a red, painful eye", "b": ["Confirm a shallow, occludable angle first", "In uveitis it worsens synechiae and inflammation"]}],
    sources=["Patel D. Sherlock’s Eye Clinic: Detective-style ophthalmology case files. Kindle edition, 2026. ASIN B0GX2SPV68."],
    related=[('spot-the-diagnosis.html', 'Spot the diagnosis'), ('viva-hot-seat.html', 'Viva Hot Seat'), (HUB, 'Learn ophthalmology differently'), ('mykindlebooks.html', 'All books by Dr Dhaval Patel')],
    faq=FAQ, body=body)
