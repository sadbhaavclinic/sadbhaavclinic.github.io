import re, json, sys
sys.path.insert(0, '/home/claude/tools/bk'); sys.path.insert(0, '/home/claude/tools')
from common import *

CH = [('Rachana', 'The Chapter of Structure', 'Anatomy of the eye'), ('Prakasha', 'The Chapter of Light', 'Optics and refraction'),
      ('Marga', 'The Chapter of the Pathway', 'The visual pathway'), ('Netra-Rakshaka', 'The Chapter of the Eye’s Guardians', 'Eyelids, lacrimal system and ocular surface'),
      ('Bahya Vyadhi', 'The Chapter of Surface Disease', 'Conjunctiva, cornea and sclera'), ('Uvea Vyadhi', 'The Chapter of the Middle Coat’s Disease', 'Uveitis'),
      ('Lens Vyadhi', 'The Chapter of the Lens’s Disease', 'Cataract and lens'), ('Kacha Roga', 'The Chapter of the Silent Thief', 'Glaucoma'),
      ('Drishti-Patala Vyadhi', 'The Chapter of the Retina’s Disease', 'Retina and vitreous'), ('Bala Netra', 'The Chapter of the Child’s Eye', 'Paediatric ophthalmology and strabismus'),
      ('Kaksha Vyadhi', 'The Chapter of the Orbit’s Disease', 'Orbit'), ('Netra-Mastishka', 'The Chapter of Eye and Brain', 'Neuro-ophthalmology'),
      ('Aapatkalin', 'The Chapter of the Emergency', 'Trauma and emergencies'), ('Aushadhi', 'The Chapter of Medicine', 'Ocular pharmacology'),
      ('Sharira Vyapaka Roga', 'The Chapter of the Body’s Disease', 'Systemic disease and the eye'), ('Arbuda', 'The Chapter of the Growth', 'Ocular oncology'),
      ('Punarsthapana', 'The Chapter of Restoration', 'Refractive surgery and restoration'), ('Pariksha-Jnana', 'The Chapter of Examination and Wisdom', 'Examination and clinical wisdom')]

VBOX = 'border:1px solid #e3cfa0;border-radius:10px;padding:14px 18px;margin:14px 0;background:#fffaf0'
def sloka(dev, iast, eng):
    return (f'<div style="text-align:center;margin:10px 0"><p class="mb-1" lang="sa" style="font-size:19px;line-height:1.7">{dev}</p>'
            f'<p class="mb-1" style="font-style:italic;color:#6b5320">{iast}</p><p class="mb-0" style="font-size:15px">“{eng}”</p></div>')
def verse(num, lines, flag=False):
    return (f'<div style="display:flex;gap:10px;margin-bottom:10px"><span style="flex:0 0 58px;font-weight:700;color:#8a5a00">{"⚠ " if flag else ""}{num}</span>'
            '<div>' + '<br>'.join(E(l) for l in lines) + '</div></div>')

def samples():
    o = [h2('free-verses', 'Free sample verses')]
    o.append('<p>Three short passages and two dilemmas from the book. Verse numbers follow the book’s own chapter.verse system; ⚠ marks a sight- or life-threatening presentation.</p>')
    o.append(f'<div style="{VBOX}"><p class="mb-1" style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#8a5a00">Chapter 7 · Lens Vyadhi Adhyaya · The Chapter of the Lens’s Disease</p>'
             '<p class="mb-1"><strong>Opening verse</strong></p>' +
             sloka('स्वच्छं यत्किल जन्मतः कमलवत् कालेन यत्क्लिश्यते ।<br>आलोकस्य निरोधकं भवति तत्कर्तव्यमस्योद्धृतिः ॥',
                   'svacchaṁ yat kila janmataḥ kamalavat kālēna yat kliśyatē,<br>ālōkasya nirōdhakaṁ bhavati tat kartavyam asyōddhṛtiḥ.',
                   'That which is clear from birth, like a lotus, yet is clouded in time — when it becomes an obstruction to light, its removal is then the duty at hand.') +
             '<p class="mb-1 mt-3"><strong>A second invocation: Nishkama Karma, action without attachment to its fruit</strong></p>' +
             sloka('कर्तव्यं शल्यकर्माणि कुशलेन प्रयत्नतः।<br>फलं तु नाधिकारोऽस्ति चिकित्सकस्य कर्हिचित्॥<br>सम्यक् दृष्ट्या समाचारः कार्यः शान्तमनास्तथा।<br>सिद्धिं वाऽसिद्धिमासाद्य समत्वं नैव मुञ्चति॥',
                   'kartavyaṁ śalyakarmāṇi kuśalena prayatnataḥ, phalaṁ tu nādhikāro’sti cikitsakasya karhicit.<br>samyak dṛṣṭyā samācāraḥ kāryaḥ śāntamanās tathā, siddhiṁ vā’siddhim āsādya samatvaṁ naiva muñcati.',
                   'The surgical act must be performed skilfully and with full effort; yet the physician never has a claim upon its fruit. Conduct must be carried out with right vision and a tranquil mind, and whether success or failure follows, equanimity should never be abandoned.') +
             verse('7.1', ['The lens was learned in Chapter One as crystalline and clear,', 'Capsule, cortex, nucleus, held by zonular threads so near,', 'Now learn how clarity is lost, and clouding does appear.']) +
             verse('7.2', ['Cataract remains the leading cause of blindness, curable it is true,', 'Yet millions still are blind for want of surgery’s simple due,', 'Learn the pattern, cause, and timing — for the knife is what will renew.']) +
             verse('7.3', ['Cataract formation, at its molecular root, represents a failure of the mechanisms maintaining lens protein solubility in its own array,',
                           'Crystallin proteins, detailed in Chapter One, must remain correctly folded and closely packed throughout life each day,',
                           'Oxidative stress is the central pathogenic mechanism implicated across most cataract types in its display,',
                           'Reactive oxygen species accumulate as antioxidant defences, particularly glutathione, decline with age along the way.']) + '</div>')
    o.append(f'<div style="{VBOX}"><p class="mb-1" style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#8a5a00">Chapter 8 · Kacha Roga Adhyaya · The Chapter of the Silent Thief (glaucoma)</p>' +
             sloka('चौर इवागत्य विना शब्देन दृष्टिं हरति यो रोगः ।<br>अजानतोऽपि जनस्य क्षये कालेन सर्वं तमोमयम् ॥',
                   'caura ivāgatya vinā śabdēna dṛṣṭiṁ harati yō rōgaḥ,<br>ajānatō’pi janasya kṣayē kālēna sarvaṁ tamōmayam.',
                   'That disease which, like a thief, comes without any sound and steals the sight — while the person remains unaware, in time all becomes darkness.') +
             verse('8.1', ['The angle was learned in Chapter One, aqueous flowing free,', 'Trabecular meshwork, Schlemm’s canal, uveoscleral outflow’s decree,', 'Now learn what happens when this drainage fails, and pressure comes to be.']) +
             verse('8.2', ['Glaucoma steals sight silently, peripheral field before the central falls,', 'By the time the patient notices, much damage the disease recalls,', 'Learn to find it early, for restoration never answers glaucoma’s calls.']) + '</div>')
    o.append(f'<div style="{VBOX}"><p class="mb-1" style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#8a5a00">Chapter 13 · Aapatkalin Adhyaya · The Chapter of the Emergency</p>' +
             sloka('क्षणे क्षणे यत्र कालो दृष्टेः शत्रुरिवाचरेत् ।<br>तत्र विलम्बो न कार्यः शीघ्रमेव प्रतिक्रिया ॥',
                   'kṣaṇē kṣaṇē yatra kālō dṛṣṭēḥ śatrur ivācarēt,<br>tatra vilambō na kāryaḥ śīghram ēva pratikriyā.',
                   'Where, moment by moment, time itself behaves as an enemy of sight, there no delay should be made — the response alone must be swift.') +
             verse('13.22', ['Chemical injury is a true ocular emergency, treatment begins before diagnosis’s own array,', 'Copious irrigation immediately, before history is even taken each day,', 'Litmus paper to confirm neutral pH before irrigation is discontinued along the way.'], True) +
             verse('13.23', ['Alkali injuries are generally more severe than acid injuries in their own array,', 'Alkali causes liquefactive necrosis, penetrates deeply into tissue each day,', 'Acid causes coagulative necrosis, which paradoxically limits further penetration’s display,', 'Except hydrofluoric acid, which penetrates deeply despite its acidic array.']) + '</div>')
    o.append(h2('dilemmas', 'Arjuna’s dilemmas: two free samples'))
    o.append('<p>The book closes with 108 clinical decisions in the Gita’s own dialogue form: Arjuna, the resident, brings the dilemma; Krishna answers with the reasoning and the verse it comes from. Decide what you would do before you open Krishna’s counsel.</p>')
    for title, q, a in [
        ('Dilemma 4 — Halos, Nausea, and a Cataract',
         ['Haloes ring her vision, nausea grips, pressure fifty-eight and steep,', 'Her lens sits swollen, white and intumescent, dense and deep,', 'Once the cornea clears for laser, will iridotomy let her keep', 'Her pressure tamed for good, or does some other cause still creep?'],
         ['Look again, Arjuna, at the cause before the standard blade,', 'A swollen lens that crowds the angle is a mechanism laser cannot invade,', 'Phacomorphic glaucoma, verse 8.26’s own truth displayed,', 'Extraction of the lens, not iridotomy alone, must be the trade.',
          'Begin the medical stepdown first, to bring the pressure down,', 'But let no laser’s early triumph fool thee towards a hasty crown,', 'The lens remains the engine of the storm that struck her down,', 'Remove the cause, or watch the crisis wearing calm’s own gown.']),
        ('Dilemma 5 — Sudden, Painless, and Terrifying',
         ['While tending to his garden, sudden darkness took his sight,', 'No pain accompanied the loss, a cherry spot glows red and bright,', 'His family asks if clinic follow-up this week will set it right,', 'Is this a matter for the eye alone, or a graver, wider plight?'],
         ['This is no eye-clinic matter waiting patiently in line,', 'The artery that closed within his eye may close within a vessel more malign,', 'Stroke pathways must engage at once, verse 9.29 draws the line,', 'While ocular measures, if the window still permits, combine.',
          'Ask him too of jaw and scalp before he leaves your sight this day,', 'For if the arteritic cause, not plaque, has stolen vision’s ray,', 'The second eye stands hours, not weeks, from following the first away,', 'Steroids begin on suspicion’s word — the fellow eye will not delay.'])]:
        o.append(f'<div style="{VBOX}"><p class="mb-2"><strong>{E(title)}</strong></p><p class="mb-1" style="color:#8a5a00"><strong>Arjuna’s dilemma</strong></p><p>' + '<br>'.join(E(l) for l in q) + '</p>'
                 '<details><summary><strong>Read Krishna’s counsel</strong></summary><p class="mt-2">' + '<br>'.join(E(l) for l in a) + '</p></details></div>')
    return '\n'.join(o)

FAQ = [
 ('Is Ophthal GITA a religious book?', 'No. It is a complete ophthalmology course written in verse, using the structure of the Bhagavad Gita (18 chapters, opening Sanskrit verses, Arjuna’s questions and Krishna’s counsel) as its frame. Readers of any background can use it.'),
 ('Why verse?', 'Metre and rhyme are a scaffold the memory holds on to long after prose is forgotten. Each chapter is written for postgraduate depth, so the verse carries real exam and clinic content, not summaries.'),
 ('Who is it for?', 'PG residents and practising ophthalmologists who want a complete revision course that is easier to remember; teachers looking for memorable lines; and anyone who loves both ophthalmology and poetry.'),
 ('What else is in the book besides verses?', 'Clinical decision tools (algorithms and differential tables), key optical formulas, an index of named trials and landmark studies, mnemonics and memorable signs, 108 Arjuna’s dilemmas, a history of pioneers and an index by chapter.verse.'),
 ('Do I need to read Sanskrit?', 'No. Each Sanskrit opening verse is given in Devanagari, in transliteration and in English; all the teaching verses are in English.'),
]

def body():
    b = BOOKS['gita']
    facts = ['<strong>18 chapters (adhyayas)</strong>, in the manner of the Bhagavad Gita, covering the whole of ophthalmology to PG depth',
             '<strong>Over 1,700 numbered verses</strong> (chapter.verse), with ⚠ marking every sight- or life-threatening presentation',
             'Each chapter opens with an original Sanskrit verse, transliterated and translated',
             '<strong>108 Arjuna’s dilemmas</strong>: real clinical decisions answered in Krishna’s counsel',
             'Appendices: decision tools, optical formulas, landmark trials index, mnemonics, pioneers and an index by verse']
    blurb = ('The Gita opens with a warrior who has the skill but cannot see the decision. So does an ordinary day at the slit lamp. '
             '<strong>Ophthal GITA</strong> teaches the whole of ophthalmology in verse, because what is memorised in metre is remembered for a lifetime of practice. '
             'Anatomy to oncology, optics to emergencies: eighteen chapters, every one pushed to postgraduate depth.')
    o = [bookhero('gita', facts, blurb)]
    o.append(h2('adhyayas', 'The 18 adhyayas'))
    o.append('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>#</th><th>Adhyaya</th><th>Meaning</th><th>Covers</th></tr></thead><tbody>' +
             ''.join(f'<tr><td>{i}</td><td>{E(a)} Adhyaya</td><td>{E(m)}</td><td>{E(c)}</td></tr>' for i, (a, m, c) in enumerate(CH, 1)) + '</tbody></table></div>')
    o.append(h2('how', 'How the book is built'))
    o.append('<ul><li><strong>Verse numbering:</strong> every verse is numbered chapter.verse (7.60, 13.22 and so on), and the appendices and index point to verses, not pages.</li>'
             '<li><strong>The ⚠ symbol</strong> marks sight- or life-threatening presentations needing same-day action; scanning a chapter for it gives a fast review of its emergencies.</li>'
             '<li><strong>Six appendices</strong>: clinical decision tools, key optical formulas and definitions, named trials and landmark studies, mnemonics and memorable signs, Arjuna’s dilemmas, and pioneers and landmark discoveries from Sushruta to OCT.</li></ul>')
    o.append(samples())
    o.append(f'<div class="intl-book" style="border:1px solid #d6e0ea;border-left:4px solid #c99a3b;border-radius:6px;padding:14px 18px;margin:22px 0;background:#fbfcfe">'
             '<p class="mb-2" style="font-size:18px"><strong>Carry the whole course in memory</strong></p>'
             '<p class="mb-2">Eighteen chapters of verse, 108 dilemmas and six appendices, on your phone in the Kindle app.</p>' + stores(b['asin']) + DISCLOSE + '</div>')
    o.append('<p>Also on the site: <a href="thoughts.html">My thoughts in ophthalmology</a> and the <a href="cataractprayer.html">Prayer of the Cataract Surgeon</a>.</p>')
    o.append(faq(FAQ))
    o.append(otherbooks('gita'))
    return '\n'.join(o)

PAGE = dict(file='ophthal-gita.html', hub='books', aud='PO', key='gita',
    title='Ophthal GITA: A Complete Course in Ophthalmology, in Verse (Free Sample Verses)',
    short='Ophthal GITA',
    desc='Ophthal GITA by Dr Dhaval Patel: the whole of ophthalmology in 18 chapters of verse, in the manner of the Bhagavad Gita, with red-flag verses, 108 clinical dilemmas and appendices. Read free sample verses.',
    alt='A Complete Course in Ophthalmology, in Verse',
    cards=[{"f": "Chemical injury: first step", "b": ["Copious irrigation immediately, before history", "Check neutral pH with litmus before stopping"]},
           {"f": "Alkali vs acid injury", "b": ["Alkali: liquefactive necrosis, penetrates deeply", "Acid: coagulative necrosis limits penetration (except hydrofluoric acid)"]},
           {"f": "Phacomorphic glaucoma", "b": ["A swollen lens crowds the angle", "Lower IOP medically, then remove the lens; iridotomy alone is not enough"]},
           {"f": "Sudden painless loss with a cherry-red spot", "b": ["Treat as a stroke pathway emergency", "Ask about jaw claudication and scalp tenderness: start steroids if GCA suspected"]}],
    sources=['Patel D. Ophthal GITA: A Complete Course in Ophthalmology, in Verse. Kindle edition, 2026. ASIN B0HKJZTYJF.'],
    related=[('thoughts.html', 'My thoughts in ophthalmology'), ('cataractprayer.html', 'Prayer of the Cataract Surgeon'), (HUB, 'Learn ophthalmology differently'), ('mykindlebooks.html', 'All books by Dr Dhaval Patel')],
    faq=FAQ, body=body)
