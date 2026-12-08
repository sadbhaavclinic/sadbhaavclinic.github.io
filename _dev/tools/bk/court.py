import re, json, sys
sys.path.insert(0, '/home/claude/tools/bk'); sys.path.insert(0, '/home/claude/tools')
from common import *

DK = json.load(open('/home/claude/books_in/court.json', encoding='utf-8'))
BOX = 'border:1px solid #d9c27a;border-radius:8px;padding:10px 14px;margin:10px 0;background:#fffdf5'
GOLD = '#8a6d12'
def rec(t): return f'<p class="mb-1" style="font-size:14px;border-left:3px solid {GOLD};padding-left:10px;color:#4a3b0a"><strong>Court Recorder’s margin note:</strong> {t}</p>'
def bailiff(t): return f'<p class="mb-1" style="font-size:14px;background:#fbefe3;border-radius:6px;padding:6px 10px"><strong>Bailiff’s objection:</strong> {t}</p>'
def witness(name, direct, cross, extra=''):
    return (f'<div style="{BOX}"><p class="mb-1" style="color:{GOLD};font-weight:700">{name}</p>'
            f'<p class="mb-1"><strong>Direct:</strong> {direct}</p><p class="mb-1"><strong>Cross:</strong> {cross}</p>{extra}</div>')

def trial():
    o = ['<div class="ec-trial" style="border:2px solid #1b1b1b;border-radius:10px;padding:16px 20px;margin:16px 0;background:#fff">',
         f'<p class="mb-1" style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:{GOLD}">District Court of Ophthal Adalat · Case No. D1</p>',
         '<h3 class="mt-0">The Red Eye Rush</h3><p style="font-style:italic">The State vs. One Red, Painful Eye</p>',
         '<h4 style="font-size:17px">I. The FIR <span style="font-weight:400;font-size:14px">(filed at Casualty, 9:40 PM)</span></h4>',
         '<p><strong>Complainant:</strong> Mrs Kamala Devi, 52, homemaker. Sudden severe pain in the right eye since 6:30 PM, with diminished vision, right-sided headache and two episodes of vomiting. '
         'Reports “coloured rings” around the casualty tube-light for the past hour. No trauma, no previous similar episodes, no fever. BP 150/92, pulse 96, afebrile. '
         'Right eye red, watering, unable to keep it open in light. Left eye quiet.</p>',
         '<p>The duty resident glances at the chart, glances at the clock and, as duty residents have done since the invention of casualties, reaches for the chloramphenicol drops. <em>The Court will now decide if that reach was lawful.</em></p>',
         '<h4 style="font-size:17px">II. Opening statements</h4>',
         '<p><strong>Public Prosecutor Dr Sherlock Rao:</strong> “Your Honour. Vomiting. Halos. Headache. A red eye that arrived after dark and brought its own drama. My esteemed opponent will tell you this is ‘just conjunctivitis’. I will show you this patient’s pressure is trying to blow out her eye like an overfilled tyre. I allege <strong>acute primary angle-closure glaucoma</strong>, right eye.”</p>',
         '<p><strong>Defence Counsel Dr Occam Mehta:</strong> “A red, watering eye at night, in a patient without prior ocular history: nine times out of ten, in any casualty in this country, this is <strong>acute conjunctivitis</strong>. Before we rush this woman into a laser machine, let us actually examine her.”</p>',
         '<p><em>The Judge (that’s you) settles in.</em></p>',
         '<h4 style="font-size:17px">III. Witness examination</h4>',
         witness('Witness 1: The Pain', '“Severe, boring, radiating to the forehead and temple. Not the gritty, foreign-body ache of conjunctivitis: a deep, sickening pain, bad enough that the patient vomited.”',
                 '“Conjunctivitis can also cause discomfort, can it not?” “As grittiness, yes, but not pain severe enough to cause vomiting. That is the pressure talking, not the conjunctiva.”',
                 rec('Pain out of proportion to redness is a red flag. Conjunctivitis should never make a patient vomit.')),
         witness('Witness 2: The Halo Sign', '“Coloured rings around lights, from corneal epithelial microcystic oedema scattering light, a direct result of acutely raised IOP overwhelming the endothelial pump.”',
                 '“Could this not simply be migraine aura? Migraine also brings visual symptoms and vomiting.”',
                 bailiff('“MCQ trap ahead! ‘Halos + headache + vomiting’ and the exam wants you to tick migraine. Before you do: does a migraine aura affect only ONE eye, and does it come with a RED eye?”')
                 + rec('A red, painful eye with halos is glaucoma until proven otherwise. A quiet white eye with bilateral visual symptoms: think migraine, not angle closure.')),
         witness('Witness 4: The Pupil', '“Mid-dilated, vertically oval, sluggish to fixed. The iris sphincter is ischaemic from the pressure.”',
                 '“A fixed pupil also occurs in third nerve palsy. How do we know this isn’t a neurological case in disguise?”',
                 bailiff('“Classic distractor! Check for ptosis and eye movement restriction before you call a neurologist!”')
                 + rec('Mid-dilated fixed oval pupil + red painful eye = angle closure. Mid-dilated fixed pupil + ptosis + diplopia = look for an aneurysm, not a tonometer.')),
         witness('Witness 7: Intraocular Pressure, the star witness', '“Digitally, the right eye feels rock-hard. On applanation: 52 mmHg right eye, 16 mmHg left eye.”',
                 '<em>(No further questions.)</em> The courtroom goes quiet. Even the Bailiff stops fidgeting.',
                 rec('If you have a tonometer within reach and are still arguing “conjunctivitis vs glaucoma”, check the pressure. This is not a difficult diagnosis; it is a delayed one.')),
         witness('Witness 8: Anterior Chamber Depth', '“Van Herick grade 1 in the affected eye. And the LEFT eye, though quiet, is grade 2: an anatomically predisposed angle in BOTH eyes.”',
                 '<em>The Bailiff objects to the defence not asking about the other eye: the fellow eye is always a witness, whether or not it is complaining.</em>',
                 rec('Never examine only the symptomatic eye in suspected angle closure.')),
         '<p style="font-size:14px;color:#6b7785">Witnesses 3 (the discharge), 5 (the pattern of redness) and 6 (corneal clarity) are examined in the book.</p>',
         '<h4 style="font-size:17px">IV. Closing arguments</h4>',
         '<p><strong>Defence:</strong> “Your Honour, I concede. My diagnosis explains the redness. It does not explain the pressure, the pupil, or the cornea. Occam’s razor cuts both ways.”</p>',
         '<div class="dr-flag" style="border-left:4px solid #1b1b1b;background:#f4f1e8;padding:10px 14px;margin:12px 0"><p class="mb-0"><strong>The Judge’s turn.</strong> Before you open the verdict: what is your diagnosis, and what are the first three things you do?</p></div>',
         f'<details style="{BOX};background:#fff"><summary><strong>Read the verdict, the sentencing and the contempt of court</strong></summary>',
         '<h4 style="font-size:17px" class="mt-2">V. Verdict</h4>',
         '<p><strong>The Court finds: acute primary angle-closure glaucoma, right eye, with an anatomically narrow angle; fellow eye at risk.</strong></p>',
         '<p><strong>Reasoning chain:</strong> sudden unilateral onset → pain severe enough to cause vomiting → coloured halos from corneal oedema → ciliary (not conjunctival) flush → steamy cornea → mid-dilated, vertically oval, poorly reactive pupil → IOP 52 vs 16 mmHg → shallow anterior chamber on Van Herick in both eyes. Not a diagnosis of exclusion: a diagnosis of convergence.</p>',
         '<h4 style="font-size:17px">VI. Sentencing: management protocol</h4>',
         '<ol><li>Analgesic and antiemetic first.</li>'
         '<li>Topical: timolol 0.5% and apraclonidine 1% or brimonidine 0.2%. Pilocarpine 2% is held while IOP is very high (the ischaemic sphincter will not respond) and added once IOP starts to fall.</li>'
         '<li>Systemic: IV mannitol 20%, 1–2 g/kg over 30–45 minutes (check cardiac and renal status), or oral glycerol; acetazolamide 500 mg stat then 250 mg four times a day (check sulfa allergy, sickle cell disease, renal function).</li>'
         '<li>Recheck IOP at 30–60 minutes.</li>'
         '<li>Once the cornea clears: Nd:YAG laser peripheral iridotomy in the affected eye.</li>'
         '<li>Prophylactic laser iridotomy in the fellow eye.</li>'
         '<li>Gonioscopy once inflammation settles; consider early lens extraction in selected patients.</li></ol>',
         '<h4 style="font-size:17px">VII. Contempt of court: common resident mistakes</h4>',
         '<ul><li>Prescribing a steroid–antibiotic combination for “conjunctivitis” without checking IOP.</li>'
         '<li>Reaching for pilocarpine first, before IOP has begun to fall.</li>'
         '<li>Giving acetazolamide without asking about sulfa allergy or sickle cell status.</li>'
         '<li>Sending the patient home without examining and counselling about the fellow eye.</li>'
         '<li>Blaming the vomiting on gastroenteritis and referring to medicine before an eye examination.</li>'
         '<li>Rushing to laser before the cornea is clear: treat the pressure first, laser second.</li></ul>',
         '<h4 style="font-size:17px">VIII. Case law</h4>',
         '<p><strong>The fellow-eye precedent:</strong> an untreated narrow, occludable fellow eye carries a substantial long-term risk of an acute attack, which is why prophylactic iridotomy is standard. '
         '<strong>Van Herick’s technique (1969):</strong> the oblique slit-beam estimate of peripheral chamber depth. <strong>The lens-extraction question:</strong> large randomised trials of early clear-lens extraction have moved some practice towards earlier lens surgery in selected patients.</p>',
         '</details></div>']
    return '\n'.join(o)

def docket():
    o = [h2('docket', 'The full docket: all 160 cases')]
    o.append('<p>The case list from the book. Every case is self-contained, so you can open the book at any trial.</p>')
    for s in DK:
        nm = s['name'].title().replace('—', '–').replace('Dj', 'DJ').replace('Ca1', 'CA1').replace('Ap1', 'AP1')
        nm = re.sub(r'\(([A-Za-z]+)(\d+)–([A-Za-z]+)(\d+)\)', lambda m: f'({m.group(1).upper()}{m.group(2)}–{m.group(3).upper()}{m.group(4)})', nm)
        o.append(f'<details style="{BOX}"><summary><strong>{E(nm)}</strong> ({len(s["cases"])} cases)</summary><ul style="font-size:15px">' +
                 ''.join(f'<li><strong>{E(c)}</strong> {E(brit(t))}</li>' for c, t in s['cases']) + '</ul></details>')
    return '\n'.join(o)

FAQ = [
 ('Who is The Eye Court for?', 'Ophthalmology PG residents and exam candidates (MS, DNB, FICO, FRCOphth and similar) who know the facts but want to get better at choosing between two close diagnoses under pressure.'),
 ('How does the courtroom format help?', 'Every finding is examined twice, once by each side, so you learn what a sign really proves and what it does not. The Bailiff raises the classic MCQ distractors at the exact moment they are most tempting.'),
 ('Does the dangerous diagnosis always win?', 'No. Verdicts are split close to evenly, so “who is arguing for what” is never a shortcut to the answer. That is deliberate.'),
 ('What are Double Jeopardy, Class Action Suits and The Appeal?', 'Double Jeopardy retries a misdiagnosis to show where the reasoning failed; Class Action Suits try several eye manifestations of one systemic disease together; The Appeal follows patients back after surgery, when a complication becomes the new case.'),
 ('Can I read a full case first?', 'Yes: case D1, The Red Eye Rush, is on this page.'),
]

def body():
    b = BOOKS['court']
    facts = ['<strong>160 cases</strong> across the District Court (35), High Court (62) and Supreme Court (35)',
             'Special formats: <strong>Double Jeopardy</strong> (8 retried misdiagnoses), <strong>Class Action Suits</strong> (13 systemic diseases) and <strong>The Appeal</strong> (7 post-operative complications)',
             'Every case in nine parts: FIR, opening statements, witnesses, traps, closing arguments, verdict, sentencing (management), contempt of court (common mistakes) and case law',
             'Every case stands on its own: open the book anywhere']
    blurb = ('Differential diagnosis is an argument between two possibilities. <strong>The Eye Court</strong> holds that argument in a courtroom. '
             'Public Prosecutor <strong>Dr Sherlock Rao</strong> argues for the diagnosis you must not miss; Defence Counsel <strong>Dr Occam Mehta</strong> argues for the common one. '
             'Each symptom, sign and test takes the witness stand and is cross-examined by both. <strong>You are the Judge.</strong>')
    o = [bookhero('court', facts, blurb)]
    o.append(h2('cast', 'The cast'))
    o.append('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><tbody>'
             '<tr><th>The Judge</th><td>You. Every case asks you to weigh the evidence before the verdict.</td></tr>'
             '<tr><th>Public Prosecutor, Dr Sherlock Rao</th><td>Argues the more dangerous, must-not-miss diagnosis; concedes cleanly when the evidence goes against him.</td></tr>'
             '<tr><th>Defence Counsel, Dr Occam Mehta</th><td>Argues the simpler, statistically commoner diagnosis, armed with Occam’s razor.</td></tr>'
             '<tr><th>The Witnesses</th><td>Symptoms, signs and investigations, each examined and cross-examined.</td></tr>'
             '<tr><th>The Bailiff</th><td>Comic relief with a serious job: raising MCQ-style objections exactly when a classic distractor is most tempting.</td></tr>'
             '<tr><th>The Court Recorder</th><td>Keeps the margin notes: the teaching points and one-line takeaways.</td></tr>'
             '</tbody></table></div>')
    o.append(h2('courts', 'Three courts and three special formats'))
    o.append('<ul><li><strong>District Court (D1–D35):</strong> common, foundational differentials every PG must reason through quickly.</li>'
             '<li><strong>High Court (H1–H62):</strong> moderate complexity, where pattern recall is not enough.</li>'
             '<li><strong>Supreme Court (S1–S35):</strong> rare, complex and medicolegally weighted cases: the zebras and the eponymous syndromes.</li>'
             '<li><strong>Double Jeopardy (DJ1–DJ8):</strong> a misdiagnosis, retried, showing exactly where the reasoning went wrong.</li>'
             '<li><strong>Class Action Suits (CA1–CA13):</strong> one systemic disease, many eye findings: diabetes, hypertension, thyroid, sarcoidosis, TB, HIV, SLE and more.</li>'
             '<li><strong>The Appeal (AP1–AP7):</strong> the patient returns after surgery, and the complication is the new case.</li></ul>')
    o.append(h2('free-trial', 'Free sample trial: Case D1, The Red Eye Rush'))
    o.append('<p>Taken from the book, slightly shortened (three of the eight witnesses are left for the book). Weigh the evidence, then open the verdict.</p>')
    o.append(trial())
    o.append(f'<div class="intl-book" style="border:1px solid #d6e0ea;border-left:4px solid {GOLD};border-radius:6px;padding:14px 18px;margin:22px 0;background:#fbfcfe">'
             '<p class="mb-2" style="font-size:18px"><strong>159 more trials are waiting in the book</strong></p>'
             '<p class="mb-2">From the itch trial (VKC) and the swollen disc (pseudopapilloedema) to Kennedy’s Ghost, the masquerade ball and the class action against diabetes.</p>'
             + stores(b['asin']) + DISCLOSE + '</div>')
    o.append(docket())
    o.append('<p>Practise the same reasoning free on the site: <a href="spot-the-diagnosis.html">Spot the diagnosis</a>, <a href="viva-hot-seat.html">Viva Hot Seat</a> and <a href="ophthalmology-osce-stations.html">OSCE spot stations</a>.</p>')
    o.append(faq(FAQ))
    o.append(otherbooks('court'))
    return '\n'.join(o)

PAGE = dict(file='eye-court-ophthal-adalat.html', hub='books', aud='P', key='court',
    title='The Eye Court (Ophthal Adalat): 160 Courtroom-Style Ophthalmology Differential Diagnosis Cases (Free Sample Trial)',
    short='The Eye Court: Ophthal Adalat',
    desc='The Eye Court (Ophthal Adalat) by Dr Dhaval Patel: 160 ophthalmology differential diagnoses tried in court, with prosecution, defence, witness signs, MCQ traps, verdict and management. Read a full free trial.',
    alt='A courtroom drama approach to ophthalmology differential diagnosis: 160 cases',
    cards=[{"f": "Halos + red painful eye + vomiting", "b": ["Acute angle closure until proven otherwise", "Check IOP before anything else"]},
           {"f": "Migraine aura vs angle closure", "b": ["Migraine: binocular, white eye", "Angle closure: one red eye, high IOP"]},
           {"f": "When to give pilocarpine in acute angle closure", "b": ["After IOP starts falling", "An ischaemic sphincter will not respond at very high IOP"]},
           {"f": "Fellow eye in acute angle closure", "b": ["Examine it", "Prophylactic laser iridotomy"]}],
    sources=['Patel D. The Eye Court – Ophthal Adalat: A courtroom drama approach to ophthalmology differential diagnosis. Kindle edition, 2026. ASIN B0HKHK1PW2.'],
    related=[('spot-the-diagnosis.html', 'Spot the diagnosis'), ('viva-hot-seat.html', 'Viva Hot Seat'), (HUB, 'Learn ophthalmology differently'), ('mykindlebooks.html', 'All books by Dr Dhaval Patel')],
    faq=FAQ, body=body)
