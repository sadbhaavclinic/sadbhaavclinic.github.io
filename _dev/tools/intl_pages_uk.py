# UK/ANZ/international pages (British spelling)
from intl_common import *
UKO=('uk','us','ca','au','in')

# ---------------- FRCOphth Part 1 ----------------
HY=[
('Anatomy',['The optic canal transmits the optic nerve and ophthalmic artery; the superior orbital fissure transmits III, IV, V1 branches and VI.',
 'The annulus of Zinn encloses III (both divisions), nasociliary nerve and VI; the trochlear, frontal and lacrimal nerves pass outside it.',
 'Spiral of Tillaux: medial rectus inserts closest to the limbus (about 5.5 mm), then inferior, lateral and superior rectus.',
 'The superior oblique is supplied by IV (contralateral nucleus, dorsal exit); all other muscles by ipsilateral nuclei except the superior rectus subnucleus, which supplies the contralateral muscle.',
 'Retinal layers from vitreous: ILM, nerve fibre, ganglion cell, inner plexiform, inner nuclear, outer plexiform, outer nuclear, ELM, photoreceptors, RPE.']),
('Embryology',['Neural crest gives most of the corneal stroma and endothelium, trabecular meshwork, iris stroma, ciliary muscle and orbital bones.',
 'Surface ectoderm gives the lens, corneal and conjunctival epithelium, and lacrimal gland.',
 'Neuroectoderm gives the retina, RPE, iris pigment epithelium, sphincter and dilator muscles, and optic nerve.',
 'Mesoderm gives the extraocular muscles and vascular endothelium.',
 'The optic fissure closes at about week 7; failure gives a typical inferonasal coloboma.']),
('Physiology',['Aqueous is produced at about 2–3 µl/min by the non-pigmented ciliary epithelium (active secretion is the main part).',
 'Rods contain rhodopsin (peak about 498 nm); cones have three opsins (short, medium, long wavelength).',
 'Phototransduction: light activates rhodopsin, transducin, phosphodiesterase; cGMP falls, sodium channels close, the cell hyperpolarises.',
 'The corneal endothelium keeps the stroma dehydrated by a pump-leak mechanism (Na+/K+-ATPase).',
 'Tear film: lipid (meibomian), aqueous (lacrimal) and mucin (goblet cells and epithelial glycocalyx).']),
('Pathology, microbiology and immunology',['Granulomatous inflammation: epithelioid histiocytes and giant cells (sarcoidosis, TB, sympathetic ophthalmia).',
 'Flexner-Wintersteiner rosettes are typical of retinoblastoma; Homer Wright rosettes occur in neuroblastoma and retinoblastoma.',
 'Neisseria gonorrhoeae, N. meningitidis, Corynebacterium diphtheriae, Haemophilus and Listeria can invade intact corneal epithelium; Pseudomonas needs a break in it.',
 'Type I hypersensitivity: allergic conjunctivitis; type IV: contact dermatitis and phlyctenulosis.',
 'Amyloid stains with Congo red and shows apple-green birefringence (lattice dystrophy).']),
('Genetics',['Retinoblastoma: RB1 on chromosome 13q14; heritable cases follow the two-hit model.',
 'Aniridia: PAX6 on 11p13; WAGR syndrome with WT1 deletion.',
 'Leber hereditary optic neuropathy: mitochondrial DNA (commonly 11778), maternal inheritance.',
 'X-linked conditions: retinoschisis, choroideremia, red-green colour deficiency, ocular albinism type 1.']),
('Pharmacology',['Prostaglandin analogues increase uveoscleral outflow; beta blockers and carbonic anhydrase inhibitors reduce aqueous production.',
 'Tropicamide is the shortest-acting mydriatic-cycloplegic; atropine lasts up to two weeks.',
 'Ethambutol causes optic neuropathy; hydroxychloroquine causes a bull\'s-eye maculopathy; amiodarone causes vortex keratopathy.',
 'Topical steroids can raise intraocular pressure and cause posterior subcapsular cataract.']),
('Optics',['Vergence: L = 1/distance (m); a +3.00 D lens focuses parallel light at 33 cm.',
 'Prentice rule: prism dioptres = decentration (cm) × lens power (D).',
 'Decentring a plus lens outwards (temporally) gives base-out prism; decentring a minus lens outwards gives base-in.',
 'Spherical equivalent = sphere + half the cylinder.',
 'Magnification of a direct ophthalmoscope is about ×15; indirect with a 20 D lens about ×3.']),
('Statistics and investigations',['Sensitivity = true positives ÷ all with disease; specificity = true negatives ÷ all without disease.',
 'Positive predictive value depends on prevalence.','Use a t-test for comparing two means with normal data, chi-squared for proportions.',
 'Fluorescein peaks at about 490 nm absorption and 520–530 nm emission; ICG is better for choroidal circulation.',
 'ERG a-wave arises from photoreceptors, b-wave from bipolar and Müller cells.']),
]
def frc1():
    b=key60(['Part 1 FRCOphth is two papers of 90 multiple-choice questions (180 in total), two hours each, taken on the same day online with remote proctoring.',
             'It covers basic and clinical sciences, investigations, theoretical optics and some pathology; there is no clinical component.',
             'No previous ophthalmology experience is required, and international doctors can sit it from home.',
             'Pass rates are low, often reported at around 20–40% per sitting, so structured revision matters.',
             'Most candidates revise for three to four months with a question bank as the backbone.'])
    b+='<p class="lead">A high-yield hub for the Royal College of Ophthalmologists Part 1 FRCOphth exam: the format, how to plan revision, and a set of must-know facts for each part of the syllabus.</p>'
    b+=h2('f1-format','The exam in brief')
    b+=table(['Item','Detail'],[('Papers','Two, 90 MCQs each (180 total)'),('Time','2 hours per paper, one-hour break, same day'),('Delivery','Online, remotely proctored at home or work'),
        ('Pass mark','Set in advance (Ebel method)'),('Attempts','Up to six'),('Results','About four weeks after the exam')])
    b+='<p style="font-size:14px">Confirm current details in the RCOphth Part 1 information pack before booking.</p>'
    b+=h2('f1-plan','A 14-week revision plan')
    b+=table(['Weeks','Topics'],[('1','Diagnostic paper of 90 questions; list weak areas'),('2–3','Anatomy (orbit, globe, neuro-anatomy)'),('4','Embryology and genetics'),
        ('5–6','Physiology and biochemistry'),('7–8','Pathology, microbiology and immunology'),('9','Pharmacology'),('10–11','Optics and instruments'),
        ('12','Statistics, epidemiology and investigations'),('13','Two full mock papers on one day, timed'),('14','Wrong-answer log, high-yield lists, rest')])
    b+=h2('f1-hy','High-yield facts by topic')
    b+='<p>These are a starting checklist, not the whole syllabus. Tap a topic to open it.</p><ol class="vh-qs">'
    for t,pts in HY:
        b+=f'<li><details><summary>{E(t)}</summary><div class="vh-ans">'+ul(pts)+'</div></details></li>'
    b+='</ol>'
    b+=promo('frc1','Work through it topic by topic alongside the plan above, then use its mixed sets for timing.',UKO,sample='frcophth-part-1-ico-mock-test.html')
    b+=traps('Common mistakes',['Reading textbooks cover to cover and doing too few questions.','Leaving optics and statistics until the end.','Not practising two papers in one day.','Ignoring embryology: it is small but reliable.'])
    b+='<p>Free on this site: <a href="frcophth-part-1-ico-mock-test.html">Part 1 FRCOphth-style mock test</a>, <a href="eye-embryology-made-easy.html">embryology made easy</a>, <a href="ocular-anatomy-in-depth.html">ocular anatomy in depth</a>, <a href="clinical-optics-made-easy.html">clinical optics</a>, <a href="biostatistics-for-ophthalmologists.html">biostatistics</a>.</p>'
    return dict(file='frcophth-part-1-high-yield.html',body=b,hub='misc',aud='P',
        title='Part 1 FRCOphth: Exam Format, 14-Week Revision Plan and High-Yield Facts by Topic',short='Part 1 FRCOphth High-Yield',
        desc='Part 1 FRCOphth guide for UK and international candidates: two 90-question online papers, a 14-week revision plan, and high-yield facts in anatomy, embryology, physiology, pathology, genetics, pharmacology, optics and statistics.',
        cards=[{"f":"Part 1 FRCOphth format","b":["Two papers × 90 MCQs, 2 hours each, online proctored"]},{"f":"Neural crest derivatives","b":["Corneal stroma and endothelium, trabecular meshwork, iris stroma, ciliary muscle"]},{"f":"Prentice rule","b":["Prism dioptres = decentration (cm) × power (D)"]}],
        sources=['Royal College of Ophthalmologists: Part 1 FRCOphth examination information','Eye News: articles by recent candidates on Part 1 FRCOphth preparation'],
        related=[('frcophth-part-1-ico-mock-test.html','Part 1 mock test'),('frcophth-decoded.html','FRCOphth Decoded'),('refraction-certificate-guide.html','Refraction Certificate guide')])

# ---------------- Refraction Certificate ----------------
def refraction():
    b=key60(['The RCOphth Refraction Certificate is a 10-station OSCE; each station is worth 15 marks and the pass mark is set by the Hofstee method.',
             'Six of the ten stations are retinoscopy (four simulated, two non-cycloplegic on real patients), so retinoscopy is about 60% of the marks.',
             'The other four stations test subjective refraction (sphere and cylinder), binocular balance and lens neutralisation.',
             'Candidates repeatedly score lowest on subjective cylinder, lens neutralisation and binocular balance: practise these most.',
             'Work to the clock: use a fixed routine for each station type.'])
    b+='<p class="lead">A station-by-station guide to the Royal College of Ophthalmologists Refraction Certificate, sat in the UK and at overseas centres, with routines, common errors and a practice plan.</p>'
    b+=h2('rc-format','The stations')
    b+=table(['Code','Station','What you do'],[('SR1–SR4','Simulated retinoscopy','Retinoscopy on model eyes; record sphere, cylinder and axis'),
        ('NR1–NR2','Non-cycloplegic retinoscopy','Retinoscopy on a patient without cycloplegia, controlling accommodation'),('SS','Subjective refraction: sphere','Refine the spherical end point'),
        ('SC','Subjective refraction: cylinder','Refine cylinder axis and power with the cross cylinder'),('BB','Binocular balance','Balance accommodation between the eyes'),('LN','Lens neutralisation','Find the power of an unknown spectacle lens by hand neutralisation')])
    b+='<p style="font-size:14px">Format details are taken from recent RCOphth examination reports; confirm in the current information pack.</p>'
    b+=h2('rc-ret','Retinoscopy stations (60% of marks)')
    b+=ol(['Set your working distance and know your working-distance lens (for 66 cm, +1.50 D).','Find the principal meridians by rotating the streak until the reflex aligns.',
           'In minus-cylinder technique, neutralise the more plus (less minus) meridian first with spheres, then the other meridian with minus cylinder.',
           'Check neutrality by moving slightly forward (with movement) and back (against).','Subtract the working-distance lens and write the result clearly: sphere / cylinder × axis.',
           'In non-cycloplegic stations, keep the patient fixing in the distance and work quickly along the visual axis.'])
    b+=h2('rc-sub','Subjective stations')
    b+=table(['Station','Routine','Common errors'],[
        ('Sphere (SS)','Fog, then reduce plus in 0.25 D steps to best vision; use the duochrome to check; maximum plus for best vision','Over-minusing; ignoring patient answers on the duochrome'),
        ('Cylinder (SC)','Cross cylinder: axis first (straddle the axis, turn towards the better image), then power; adjust sphere to keep the circle of least confusion on the retina','Changing power before the axis is right; forgetting to compensate the sphere'),
        ('Binocular balance (BB)','Dissociate (prisms or occlusion), fog both eyes slightly, balance with +0.25 D steps until equally blurred, then reduce plus binocularly','Balancing without fogging; finishing without binocular end point')])
    b+=h2('rc-ln','Lens neutralisation')
    b+=ol(['Look through the lens at a cross: with movement means minus, against movement means plus.','Rotate the lens to find the principal meridians (the cross lines stay straight).',
           'Neutralise each meridian with trial lenses of opposite power held in contact.','Write the result in sphere / cylinder × axis, and mark the optical centre if asked.'])
    b+=h2('rc-plan','A six-week practice plan')
    b+=table(['Week','Practice'],[('1','Retinoscopy on model eyes daily, timed'),('2','Non-cycloplegic retinoscopy on clinic patients; working-distance arithmetic'),
        ('3','Cross-cylinder drills on colleagues'),('4','Lens neutralisation with a box of unknown lenses'),('5','Binocular balance and full subjective routines'),('6','Mock OSCE: 10 stations against the clock')])
    b+=promo('frc1','Covers the optics and refraction theory behind every station, with explanations.',UKO)
    b+=traps('Where candidates lose marks',['Forgetting to subtract the working-distance lens.','Writing cylinder axis without checking the meridian.','Rushing the cross-cylinder axis.','Mixing up with and against movement in neutralisation.'])
    b+='<p>Free on this site: <a href="retinoscopy-tips.html">retinoscopy tips</a>, <a href="jackson-cross-cylinder.html">Jackson cross cylinder</a>, <a href="duochrome-test.html">duochrome test</a>, <a href="subjective-refraction-routine.html">subjective refraction routine</a>, <a href="lensometer-focimeter-guide.html">focimeter guide</a>.</p>'
    return dict(file='refraction-certificate-guide.html',body=b,hub='misc',aud='P',
        title='RCOphth Refraction Certificate: Station-by-Station Guide to Retinoscopy, Subjective Refraction, Binocular Balance and Lens Neutralisation',short='Refraction Certificate Guide',
        desc='How to pass the Royal College of Ophthalmologists Refraction Certificate: the 10 OSCE stations, retinoscopy routine, sphere and cylinder refinement, binocular balance, lens neutralisation, common errors and a six-week plan.',
        cards=[{"f":"Retinoscopy share","b":["6 of 10 stations: about 60% of marks"]},{"f":"Working-distance lens at 66 cm","b":["+1.50 D"]},{"f":"Cross cylinder order","b":["Axis first, then power, then compensate the sphere"]}],
        sources=['Royal College of Ophthalmologists: Refraction Certificate information and examination reports (2023–2026)'],
        related=[('retinoscopy-tips.html','Retinoscopy tips'),('jackson-cross-cylinder.html','Jackson cross cylinder'),('frcophth-part-1-high-yield.html','Part 1 FRCOphth high-yield')])

# ---------------- UK optometry OSCE ----------------
def ukosce():
    b=key60(['The Scheme for Registration final assessment is an OSCE of 17 five-minute stations, including two rest stations, with a minute of reading time before each.',
             'Stations fall into four categories: clinical skills, communication, data interpretation and history taking.',
             'Communication is marked in every patient station: relating, explaining and advising, listening and questioning, and fluency.',
             'You do not need to pass every station; each is scored and the pass mark is set by borderline regression.',
             'Bring your own retinoscope and ophthalmoscope; ophthalmoscopy appears in every sitting.'])
    b+='<p class="lead">A guide to the UK College of Optometrists Scheme for Registration OSCE: how the day runs, how each station type is marked, and practical routines you can rehearse.</p>'
    b+=h2('uo-format','How the OSCE works')
    b+=table(['Item','Detail'],[('Stations','17 in total: scored stations, one unscored pilot, and two rest stations'),('Time','5 minutes per station, warning at 30 seconds, 1 minute reading time'),
        ('Marking','3–6 hidden weighted objectives per station graded 0–4, plus an overall grade 0–5'),('Pass mark','Borderline regression for each station'),
        ('Attempts','Up to four'),('Bring','Retinoscope, ophthalmoscope and photo ID')])
    b+='<p style="font-size:14px">From the College of Optometrists candidate guidance; check the current version before your sitting.</p>'
    b+=h2('uo-types','Station types and routines')
    b+=table(['Category','Typical tasks','Routine'],[
        ('Clinical skills','Direct or indirect ophthalmoscopy, cover test, focimetry, keratometry, visual acuity, recording a prescription','Introduce yourself, explain, wash hands, perform smoothly, state findings aloud, record'),
        ('Communication','Explain a diagnosis or prescription, refer, agree management, advise on appliances, break bad news','Check understanding, plain words, structure, check questions, safety-net'),
        ('Data interpretation','Fields, charts, photographs or videos of signs, referral forms','Describe, interpret, conclude, act (urgency)'),
        ('History taking','Blurred or sudden vision loss, diplopia, red eye, headache, systemic disease','Open question, focused questions, red flags, medications, summarise')])
    b+=h2('uo-ref','Referral urgency')
    b+=table(['Category','Meaning in the guidance'],[('Emergency','Same or next day'),('Urgent','Within one week'),('Routine','In due course')])
    b+=h2('uo-sample','Practice station: sudden vision loss (history)')
    b+=qa([('What do you ask first?','An open question, then onset, one or both eyes, painful or painless, transient or persistent, curtain or shadow, flashes and floaters.'),
           ('Which red flags must you cover?','Jaw claudication, scalp tenderness and malaise in an older patient (giant cell arteritis); neurological symptoms; recent trauma.'),
           ('How do you close?','Summarise, explain the next step and urgency, and safety-net: what to do if things change.')])
    b+=h2('uo-sample2','Practice station: breaking bad news')
    b+=ol(['Prepare: check you have the right patient and results.','Ask what they already know or expect.','Give a warning shot, then the news in plain words.','Pause; respond to emotion before giving more information.','Agree the plan and support; check understanding.'])
    b+=promo('optom','Its 150 OSCE stations let you rehearse every station type against the clock.',UKO,sample='optom-decoded-sample-mock-test-1.html')
    b+=traps('Where candidates lose marks',['Running out of time by over-explaining the procedure.','Forgetting to state findings aloud.','No safety-netting at the end of communication stations.','Choosing the wrong referral urgency.'])
    b+='<p>Free on this site: <a href="lensometer-focimeter-guide.html">focimetry</a>, <a href="keratometry-slit-lamp-techniques.html">keratometry</a>, <a href="fundus-examination-optometrists.html">fundus examination</a>, <a href="optometrist-referral-guide.html">referral guide</a>, <a href="optometry-exams-abroad.html">optometry exams in other countries</a>.</p>'
    return dict(file='uk-optometry-osce-guide.html',body=b,hub='optom',aud='T',optom=True,
        title='UK Optometry OSCE (Scheme for Registration): Station Types, Marking and Practice Routines',short='UK Optometry OSCE Guide',
        desc='How to prepare for the College of Optometrists Scheme for Registration OSCE: 17 five-minute stations, the four station categories, how communication and objectives are marked, referral urgency and practice stations.',
        cards=[{"f":"OSCE structure","b":["17 five-minute stations including two rest stations"]},{"f":"Communication headings","b":["Relating, explaining and advising, listening and questioning, fluency"]},{"f":"Urgent referral","b":["Within one week"]}],
        sources=['College of Optometrists: Scheme for Registration OSCE guidance for candidates (2026)','College of Optometrists: Scheme for Registration regulations'],
        related=[('optometry-exams-abroad.html','Optometry exams abroad'),('optom-decoded.html','OptomDecoded'),('boptom-practical-viva-stations.html','Practical and viva stations')])

# ---------------- RANZCO ----------------
def ranzco():
    b=key60(['RANZCO trainees sit Ophthalmic Sciences exams (COPEM, anatomy, optics, physiology) and the Ophthalmic Basic Competencies and Knowledge exam in basic training.',
             'Advanced training includes the Ophthalmic Pathology exam and the RANZCO Advanced Clinical Examination (RACE), the final exam.',
             'The exams are both written (online) and practical; check the RANZCO portal for current formats and timetables.',
             'Basic science content overlaps heavily with Part 1 FRCOphth and the ICO visual sciences exam, so their question banks are useful.',
             'Research on RACE outcomes points to early, structured preparation, study groups and supervisor support.'])
    b+='<p class="lead">An overview of the Royal Australian and New Zealand College of Ophthalmologists training exams for trainees and overseas-trained ophthalmologists, with a preparation plan and resources for each stage.</p>'
    b+=h2('rz-exams','The exams')
    b+=table(['Exam','Stage','What it covers'],[('Ophthalmic Sciences: COPEM, Anatomy, Optics, Physiology','Basic training, years 1–2','Basic sciences underpinning practice'),
        ('Ophthalmic Basic Competencies and Knowledge (OBCK)','Basic training, years 1–2','Initial clinical knowledge and skills'),('Ophthalmic Pathology','Advanced training, years 3–4','Ocular pathology'),
        ('RANZCO Advanced Clinical Examination (RACE)','Advanced training, years 3–4 (final)','The clinical curriculum, including professional responsibilities and evidence-based practice')])
    b+='<p style="font-size:14px">From the RANZCO Vocational Training Program examinations page; formats and dates are on the RANZCO portal.</p>'
    b+=h2('rz-basic','Preparing for the basic science exams')
    b+=ul(['Anatomy: orbit, globe, neuro-anatomy of the visual and oculomotor pathways; learn with diagrams.','Physiology: aqueous, tear film, retina and phototransduction, visual processing.',
           'Optics: vergence, lenses, prisms, aberrations, instruments; practise calculations daily.','Use Part 1 FRCOphth and ICO visual sciences question banks for practice; the content overlaps well.'])
    b+=promo('frc1','Its basic science questions overlap closely with the RANZCO Ophthalmic Sciences exams.',('au','uk','us','ca','in'))
    b+=h2('rz-race','Preparing for RACE')
    b+=ul(['Start 9–12 months ahead and join or form a study group.','Practise written answers under time and clinical stations with supervisors.',
           'Know landmark trials and current guidelines for each subspecialty.','Use OSCE-style practice for the clinical part.'])
    b+=promo('frc2','Clinical single best answer questions across every subspecialty: useful for RACE written practice.',('au','uk','us','ca','in'))
    b+=traps('Common pitfalls',['Studying alone without feedback.','Leaving clinical practice for the exam until the final months.','Underestimating the optics and pathology exams.'])
    b+='<p>Free on this site: <a href="frcophth-part-1-high-yield.html">basic sciences high-yield</a>, <a href="ophthalmology-osce-stations.html">OSCE stations</a>, <a href="landmark-trials.html">landmark trials</a>, <a href="ophthalmology-exams-abroad.html">exams in other countries</a>.</p>'
    b+='<p style="font-size:12.5px;color:#6b7785">Australian Amazon links are not affiliate links.</p>'
    return dict(file='ranzco-exams-guide.html',body=b,hub='misc',aud='P',
        title='RANZCO Exams Guide: Ophthalmic Sciences, OBCK, Ophthalmic Pathology and RACE Preparation',short='RANZCO Exams Guide',
        desc='A guide to the Royal Australian and New Zealand College of Ophthalmologists training exams: COPEM, anatomy, optics, physiology, OBCK, ophthalmic pathology and RACE, with a preparation plan and resources.',
        cards=[{"f":"RACE","b":["The final exam of the RANZCO vocational training program"]},{"f":"Basic science overlap","b":["Part 1 FRCOphth and ICO visual sciences banks are useful practice"]}],
        sources=['RANZCO: Vocational Training Program examinations','University of Tasmania: Promoting success on the RANZCO Advanced Clinical Examination (RACE) report'],
        related=[('frcophth-part-1-high-yield.html','Basic sciences high-yield'),('ophthalmology-exams-abroad.html','Exams abroad'),('fico-decoded.html','FICO Decoded')])

# ---------------- Landing page ----------------
def landing():
    tiles=[('okap-study-plan.html','OKAP study plan','USA and Canada, residents'),('abo-written-qualifying-exam-study-plan.html','ABO Written Qualifying Exam','USA, board candidates'),
        ('nbeo-study-plan-on-a-budget.html','NBEO on a budget','USA, optometry students'),('ophthalmology-rotation-guide-medical-students.html','Ophthalmology rotation guide','Medical students'),
        ('frcophth-part-1-high-yield.html','Part 1 FRCOphth high-yield','UK and international'),('refraction-certificate-guide.html','Refraction Certificate','UK and overseas centres'),
        ('uk-optometry-osce-guide.html','UK optometry OSCE','Scheme for Registration'),('ranzco-exams-guide.html','RANZCO exams','Australia and New Zealand'),
        ('ophthalmology-exams-abroad.html','Ophthalmology exams abroad','All countries'),('optometry-exams-abroad.html','Optometry exams abroad','All countries'),
        ('which-exam-book-chooser.html','Which book for which exam?','Find your question bank'),('mock-tests.html','Free timed mock tests','Every exam')]
    grid='<div class="dr-grid">'+''.join(f'<a class="dr-tile" href="{u}"><strong>{E(t)}</strong><span>{E(s)}</span></a>' for u,t,s in tiles)+'</div>'
    b=key60(['Free study plans and exam guides for ophthalmology and optometry students in the USA, UK, Canada, Australia, New Zealand and beyond.',
             'Every guide is original and links to free mock tests on this site.','Full question banks for each exam are available as low-cost Kindle books.',
             'Book buttons show your own Amazon store first where we can detect it.'])
    b+='<p class="lead">Studying for an eye exam outside India? Start here. Choose your exam or stage below.</p>'+h2('in-exams','Choose your exam')+grid
    b+=h2('in-why','Why use RPC Rounds?')
    b+=ul(['Written by an ophthalmologist trained at AIIMS New Delhi, with original questions and explanations.','Free mock tests with timing and explanations.','Books priced for students, readable on any phone with the Kindle app.'])
    b+=promo('okap','The most popular choice for US and Canadian residents.',('us','ca','uk','au','in'))
    b+=promo('frc1','For UK, European, Middle East and ANZ candidates sitting basic science exams.',('uk','au','us','ca','in'))
    b+=promo('optom','For optometry students and graduates sitting licensing exams anywhere.',('us','uk','ca','au','in'))
    return dict(file='international-students-ophthalmology-optometry.html',body=b,hub='misc',aud='POT',
        title='For International Students: Ophthalmology and Optometry Exam Guides for the USA, UK, Canada, Australia and New Zealand',short='For International Students',
        desc='Free exam guides and study plans for ophthalmology and optometry students outside India: OKAP, ABO, NBEO, FRCOphth Part 1, Refraction Certificate, UK optometry OSCE, RANZCO and more, with free mock tests.',
        cards=[{"f":"OKAP","b":["260 MCQs across the 13 BCSC sections"]},{"f":"Part 1 FRCOphth","b":["Two online papers of 90 MCQs"]}],
        sources=['See the individual exam guides for official sources'],
        related=[('ophthalmology-exams-abroad.html','Ophthalmology exams abroad'),('optometry-exams-abroad.html','Optometry exams abroad'),('which-exam-book-chooser.html','Book chooser')])
