# US-aimed pages (US spelling): OKAP, ABO WQE, NBEO, medical student rotation
from intl_common import *
US=('us','ca','uk','au','in')

# ---------------- OKAP ----------------
SECT=[
('1','Update on General Medicine','Hypertension and diabetes targets, endocarditis prophylaxis, anticoagulants and surgery, vaccines, drug side effects in the eye (hydroxychloroquine, ethambutol, amiodarone, tamsulosin)'),
('2','Fundamentals and Principles of Ophthalmology','Orbital and ocular anatomy, embryology (neural crest vs surface ectoderm), genetics and inheritance patterns, biochemistry of the lens and retina, pharmacology of glaucoma and dilating drops'),
('3','Clinical Optics and Vision Rehabilitation','Vergence and lens formulas, prisms and Prentice rule, magnification, accommodation, contact lens optics, IOL power, low-vision magnifiers'),
('4','Ophthalmic Pathology and Intraocular Tumors','Classic histology (granulomas, Flexner-Wintersteiner rosettes), uveal melanoma (COMS), retinoblastoma, conjunctival tumors, lid tumors'),
('5','Neuro-Ophthalmology','Visual pathway and field defects, pupils (Horner, Adie, Argyll Robertson), cranial nerve palsies, optic neuritis (ONTT), IIH (IIHTT), nystagmus, giant cell arteritis'),
('6','Pediatric Ophthalmology and Strabismus','Amblyopia (PEDIG), esotropia and exotropia types, A and V patterns, ROP (ICROP3, ETROP), pediatric cataract (IATS), congenital glaucoma, leukocoria'),
('7','Oculofacial Plastic and Orbital Surgery','Lid anatomy, ptosis evaluation, thyroid eye disease, orbital tumors by age, lacrimal obstruction, orbital fractures and compartment syndrome'),
('8','External Disease and Cornea','Keratitis (bacterial, fungal, Acanthamoeba, HSV, HZO), dystrophies by layer, dry eye, ocular surface tumors, keratoplasty, cross-linking'),
('9','Uveitis and Ocular Inflammation','Classification (SUN), HLA-B27, sarcoidosis, VKH, Behçet disease, toxoplasmosis, CMV retinitis, masquerade syndromes, immunosuppressants'),
('10','Glaucoma','Gonioscopy, optic nerve and field interpretation, landmark trials (OHTS, EMGT, CIGTS, AGIS, LiGHT, ZAP), secondary glaucomas, drug side effects, surgery complications'),
('11','Lens and Cataract','Lens anatomy and zonules, cataract types, biometry and IOL formulas, phaco fluidics, complications (PCR, endophthalmitis, CME, TASS), pediatric and traumatic cataract'),
('12','Retina and Vitreous','AMD (AREDS, anti-VEGF trials), diabetic retinopathy (ETDRS, DRCR protocols), vein and artery occlusions, retinal detachment, inherited retinal disease, ERG and EOG'),
('13','Refractive Surgery','Corneal topography and ectasia risk, LASIK vs PRK vs SMILE, phakic IOLs, refractive lens exchange, complications and enhancements'),
]
def okap():
    b=key60(['The OKAP has 260 multiple-choice questions, spread equally across the 13 BCSC sections: about 20 questions per section.',
             'The exam is usually held in March; results come as percentiles against residents at your level.',
             'Optics (Section 3) and general medicine (Section 1) are worth as many questions as retina or glaucoma, and are the easiest points to gain.',
             'Doing questions beats re-reading: aim for at least 1,500–2,000 practice questions before the exam.',
             'The same knowledge carries straight into the ABO Written Qualifying Exam, so a good OKAP plan is also your board plan.'])
    b+='<p class="lead">A practical, week-by-week OKAP study plan for US and Canadian ophthalmology residents: what each BCSC section usually tests, how to split your time, and how to use practice questions well.</p>'
    b+=h2('ok-format','The exam in brief')
    b+=table(['Item','Detail'],[('Questions','260 multiple choice, single best answer'),('Coverage','Equal share from each of the 13 BCSC sections (about 20 each)'),
        ('Time','4 hours 30 minutes of testing plus a 10-minute break'),('When','Usually mid-March each year; your program registers you'),
        ('Scoring','Scaled score and percentile against residents in the same year of training'),('Delivery','Computer-based, remotely proctored or at your program')])
    b+='<p style="font-size:14px">Check the current year\'s details in the AAO OKAP User\'s Guide; dates and logistics change.</p>'
    b+=h2('ok-sections','What each BCSC section usually tests')
    b+=table(['Section','Title','High-yield topics'],SECT)
    b+=h2('ok-plan','A 24-week study plan')
    b+='<p>Start in late September or early October for a March exam. Spend about 6–8 hours a week in PGY-2 and 8–10 in PGY-3 and PGY-4. Each block: read the BCSC summary chapters, make short notes or flashcards, then do 100–150 questions on that section.</p>'
    b+=table(['Weeks','Focus','Tip'],[
        ('1–2','Section 3: Clinical Optics','Do every optics calculation by hand: vergence, Prentice rule, magnification. Optics questions are reliable points.'),
        ('3','Section 1: General Medicine','Short, factual and often skipped by others.'),
        ('4–5','Section 2: Fundamentals','Anatomy, embryology, genetics, pharmacology. Use tables for drugs.'),
        ('6–7','Section 11: Lens and Cataract','Link biometry with the optics you just covered.'),
        ('8–9','Section 10: Glaucoma','Learn the trials as a table: design, question, result.'),
        ('10–11','Section 12: Retina and Vitreous','The biggest section to read; focus on trials and classification.'),
        ('12','Section 8: Cornea','Dystrophies by layer and inheritance; keratitis organisms.'),
        ('13','Section 13: Refractive Surgery','Ectasia risk factors and calculations.'),
        ('14–15','Section 5: Neuro-Ophthalmology','Draw the visual pathway and pupil pathways from memory.'),
        ('16','Section 6: Pediatrics and Strabismus','Strabismus surgery numbers and PEDIG trials.'),
        ('17','Section 7: Oculoplastics','Orbital tumors by age; lid anatomy layers.'),
        ('18','Section 9: Uveitis','Make a table of HLA associations and treatments.'),
        ('19','Section 4: Pathology and Tumors','Classic slides and tumor staging.'),
        ('20–22','Mixed timed blocks','50-question blocks at exam pace (about 1 minute per question).'),
        ('23','Full-length practice exam','260 questions in one sitting; review every wrong answer.'),
        ('24','Light review','Your notes, wrong-answer log and optics formulas; sleep well.')])
    b+=h2('ok-questions','How to use practice questions')
    b+=ul(['Do questions in timed blocks; read the explanation for every option, including the ones you got right.',
           'Keep a wrong-answer log: one line per mistake, grouped by section. Review it weekly.',
           'Do not save questions for the end; they are how you learn what the exam asks.',
           'Leave one unseen full-length set for the last month to check your pace.'])
    b+=h2('ok-pgy','Adjust the plan to your year')
    b+=table(['Year','Priority'],[('PGY-2','Optics, fundamentals and general medicine; clinical sections at overview level. Percentiles are compared within your year.'),
        ('PGY-3','All sections in depth; clinical trials; start keeping notes you will reuse for the boards.'),('PGY-4','Treat the OKAP as a board rehearsal; target weak sections from previous score reports.')])
    b+=promo('okap','Use it for the question blocks in weeks 1–22 and the mixed sets at the end.',US,sample='okap-abo-decoded-sample-mock-test.html',us=True)
    b+=traps('Common mistakes',['Reading the whole BCSC once and doing few questions.','Skipping optics because it feels hard: it is about 20 questions.','Ignoring Section 1 (General Medicine).','No timed practice before exam day.'])
    b+='<p>Free practice: <a href="okap-mock-test.html">OKAP-style mock test</a>, <a href="landmark-trials.html">landmark trials by subspecialty</a>, <a href="clinical-optics-made-easy.html">clinical optics made easy</a>, <a href="abo-written-qualifying-exam-study-plan.html">ABO Written Qualifying Exam plan</a>.</p>'
    return dict(file='okap-study-plan.html',body=b,hub='misc',aud='P',
        title='OKAP Study Plan: A 24-Week Schedule Across the 13 BCSC Sections',short='OKAP Study Plan',
        desc='A practical 24-week OKAP study plan for ophthalmology residents: exam format, what each of the 13 BCSC sections tests, a week-by-week schedule, how to use practice questions, and tips by PGY year.',
        cards=[{"f":"OKAP format","b":["260 MCQs, about 20 from each of the 13 BCSC sections"]},{"f":"Easiest points to gain","b":["Clinical optics and general medicine sections"]},{"f":"Wrong-answer log","b":["One line per mistake, grouped by section, reviewed weekly"]}],
        sources=['American Academy of Ophthalmology: OKAP exam information and OKAP User\'s Guide','American Academy of Ophthalmology: Basic and Clinical Science Course, 2025–2026'],
        related=[('okap-mock-test.html','OKAP-style mock test'),('okap-abo-decoded.html','OKAP & ABO Decoded'),('abo-written-qualifying-exam-study-plan.html','ABO WQE study plan')])

# ---------------- ABO WQE ----------------
def abo():
    b=key60(['The ABO Written Qualifying Exam (WQE) is a 250-question multiple-choice exam taken after residency; passing it admits you to the Oral Exam.',
             'Questions follow the ABO content outline, which weights each subspecialty; retina, glaucoma, cataract and cornea carry the largest shares.',
             'Each question addresses an aspect of patient care: presentation, diagnosis, management or complications.',
             'Most candidates study for 4–6 months; build on your OKAP notes and score reports.',
             'Practice applying knowledge to patients, not just recalling facts.'])
    b+='<p class="lead">A study plan for the American Board of Ophthalmology Written Qualifying Exam, built around the official content outline and the way board questions are written.</p>'
    b+=h2('abo-format','The exam in brief')
    b+=table(['Item','Detail'],[('Questions','250 multiple choice, in two sections'),('Who sits it','Graduates of an accredited US ophthalmology residency (or approved equivalents)'),
        ('Where','Pearson VUE test centers, usually once a year'),('Next step','Passing admits you to the ABO Oral Examination'),('Blueprint','The ABO WQE Content Outline (PDF on abop.org) lists every domain and its percentage')])
    b+='<p style="font-size:14px">Fees, dates and the outline are updated by the ABO; always confirm on abop.org before you plan.</p>'
    b+=h2('abo-weights','How to split your time')
    b+='<p>Download the current content outline and give each domain study time in proportion to its percentage. As a rough guide, the four largest domains (retina and tumors, glaucoma, lens and cataract, cornea and anterior segment) together account for over half of the exam; neuro-ophthalmology, oculoplastics and pediatrics form a middle group; uveitis and optics are smaller but easy to score in.</p>'
    b+=table(['Domain group','Share of your time','Focus'],[
        ('Retina, vitreous and tumors','About 15%','Anti-VEGF and diabetic retinopathy trials, vein occlusions, detachment, tumors'),
        ('Glaucoma','About 14%','Disc and field interpretation, angle closure, trials, surgery complications'),
        ('Lens and cataract','About 13%','Biometry, complications, special cases (PXF, small pupil, pediatric)'),
        ('Cornea and anterior segment','About 13%','Keratitis, dystrophies, ocular surface disease, refractive surgery'),
        ('Neuro, oculoplastics, pediatrics','About 10% each','Localization, ptosis and orbit, amblyopia and strabismus'),
        ('Uveitis; optics and refractive management','About 8% each','Work-up patterns; optics calculations and prescribing')],)
    b+='<p style="font-size:13px;color:#6b7785">These shares are approximate, rounded from published summaries of the outline; use the official PDF for exact figures.</p>'
    b+=h2('abo-plan','A 20-week plan')
    b+=table(['Weeks','Plan'],[('1','Diagnostic test: 100 mixed questions, timed. List your three weakest domains.'),
        ('2–5','Retina and glaucoma: reading in the morning, 50 questions a day at night.'),('6–8','Cataract and cornea, including refractive surgery.'),
        ('9–10','Neuro-ophthalmology.'),('11','Oculoplastics and orbit.'),('12','Pediatrics and strabismus.'),('13','Uveitis.'),('14','Optics and refractive management.'),
        ('15–17','Mixed timed blocks; revisit your weakest domains.'),('18','Full-length practice exam (250 questions), then review.'),('19','Wrong-answer log and trial tables.'),('20','Rest, light review, logistics.')])
    b+=h2('abo-style','How board questions are written')
    b+=ul(['Most questions start with a patient: age, symptoms, findings, sometimes an image. Read the last line first to see what is asked.',
           'Expect "next best step" questions: choose the safest correct action now, not the final treatment.',
           'Watch for contraindications (beta blockers in asthma, steroids in fungal keratitis).',
           'When two answers seem right, pick the one supported by a landmark trial or a guideline.'])
    b+=promo('okap','Its questions are grouped by BCSC section, so you can match your weekly domain.',US,sample='okap-abo-decoded-sample-mock-test.html',us=True)
    b+=h2('abo-oral','After the written exam: the oral boards')
    b+='<p>The Oral Exam tests how you apply knowledge to patient cases: describe, diagnose, investigate and manage. Practice by presenting cases aloud to a colleague. The <a href="ophthalmology-osce-stations.html">OSCE stations</a> and <a href="ophthalmology-practical-exam-case-kit.html">case kit</a> on this site are good drills for this.</p>'
    b+=traps('Common mistakes',['Studying evenly instead of by the outline weights.','Memorizing facts without working through case-based questions.','Leaving the full-length practice exam until the last week.','Forgetting to confirm dates and deadlines with the ABO.'])
    b+='<p>Free practice: <a href="abo-written-qualifying-exam-mock-test.html">ABO WQE-style mock test</a>, <a href="okap-study-plan.html">OKAP study plan</a>, <a href="landmark-trials.html">landmark trials</a>.</p>'
    return dict(file='abo-written-qualifying-exam-study-plan.html',body=b,hub='misc',aud='P',
        title='ABO Written Qualifying Exam (WQE) Study Plan: A 20-Week Schedule Weighted by the Content Outline',short='ABO WQE Study Plan',
        desc='A 20-week study plan for the American Board of Ophthalmology Written Qualifying Exam: format, how to weight your time by the content outline, how board questions are written, and moving on to the oral exam.',
        cards=[{"f":"WQE format","b":["250 MCQs in two sections; passing admits you to the Oral Exam"]},{"f":"Biggest domains","b":["Retina and tumors, glaucoma, lens and cataract, cornea"]},{"f":"Next best step questions","b":["Choose the safest correct action now"]}],
        sources=['American Board of Ophthalmology: Written Qualifying Examination and WQE Content Outline (abop.org)','American Board of Ophthalmology: Oral Examination preparation guidance'],
        related=[('abo-written-qualifying-exam-mock-test.html','ABO WQE mock test'),('okap-study-plan.html','OKAP study plan'),('okap-abo-decoded.html','OKAP & ABO Decoded')])

# ---------------- NBEO ----------------
def nbeo():
    b=key60(['NBEO Part I Applied Basic Science (ABS) has 370 items in two sessions of 185; about 10–15% are multiple-response questions with no partial credit.',
             'Part II Patient Assessment and Management (PAM) has the TMOD exam embedded in it; Part III PEPS is the clinical exam.',
             'Commercial prep courses can cost hundreds to well over a thousand dollars; a structured self-study plan with good questions can work just as well for many students.',
             'Base your plan on the NBEO content matrix, and practice multiple-response questions on purpose.',
             'Start Part I study 4–6 months before the exam, alongside third-year clinics.'])
    b+='<p class="lead">How to prepare for the NBEO optometry boards on a student budget: what each part tests, a 16-week Part I plan, and where to spend money and where not to.</p>'
    b+=h2('nb-parts','The three parts')
    b+=table(['Part','What it tests','Format'],[
        ('Part I ABS','Applied basic science: anatomy, physiology, pathology, pharmacology, optics, and their clinical use','370 items (350 scored), two 4-hour sessions, Pearson test centers'),
        ('Part II PAM (with TMOD)','Clinical decision-making through patient cases; TMOD covers treatment and management of ocular disease','Case-based computer exam; TMOD scored separately'),
        ('Part III PEPS','Clinical skills and patient encounters','Practical exam'),
        ('ISE','Injection skills','Practical exam')])
    b+='<p style="font-size:14px">Exam fees are around $1,490 per part from August 2026 (NBEO fee schedule). Check optometry.org for current dates and fees.</p>'
    b+=h2('nb-budget','Where to spend and where to save')
    b+=table(['Resource','Cost','Worth it?'],[
        ('NBEO content matrix and outlines','Free','Essential: build your plan from it'),
        ('Your school\'s lecture notes','Free','Yes: they match how you learned it'),
        ('NBEO practice items databank','About $199 a month','Useful in the last month for exam-style timing'),
        ('One good question bank or question book','Low to moderate','Essential: questions are how you learn what is asked'),
        ('Full commercial course','Hundreds to well over a thousand dollars','Helpful for some; not required if you are disciplined')])
    b+=h2('nb-plan','A 16-week Part I plan')
    b+='<p>About 10–12 hours a week during clinics, more in the last month. Each week: review notes, make flashcards for facts you keep missing, and do 150–250 questions.</p>'
    b+=table(['Weeks','Focus'],[('1','Diagnostic: 150 mixed questions; rank your weakest subjects'),('2–3','Ocular anatomy and neuroanatomy (visual pathway, cranial nerves, pupils)'),
        ('4','Ocular physiology and biochemistry'),('5–6','Geometric, physical and ophthalmic optics; do every calculation by hand'),('7','Visual perception, color vision, psychophysics'),
        ('8–9','Pharmacology: autonomic drugs, anti-infectives, glaucoma drugs, side effects'),('10–11','Ocular and systemic pathology, immunology, microbiology'),
        ('12','Binocular vision and accommodation'),('13','Contact lenses and low vision'),('14','Mixed timed blocks with multiple-response practice'),
        ('15','Full-length practice: two sessions of 185 in one day'),('16','Wrong-answer log, formulas and rest')])
    b+=h2('nb-mr','Multiple-response questions')
    b+=ul(['The stem tells you how many answers to choose (2, 3 or 4). Choose exactly that number.',
           'There is no partial credit, so treat each option as true or false before you choose.',
           'Practice them on purpose: write some yourself from your notes.'])
    b+=promo('optom','Its MCQs and OSCE stations cover the basic science and clinical topics NBEO candidates need, at a student-friendly price.',US,sample='optom-decoded-sample-mock-test-1.html',us=True)
    b+=traps('Common mistakes',['Starting too late because clinics are busy.','Avoiding optics calculations.','Never sitting a full-length practice session for stamina.','Choosing the wrong number of answers in multiple-response items.'])
    b+='<p>Free practice: <a href="optometry-mock-test-nbeo-style.html">NBEO-style mock test</a>, <a href="optom-decoded-sample-mock-test-1.html">OptomDecoded sample mocks</a>, <a href="optics-for-optometrists.html">optics for optometrists</a>, <a href="optometry-exams-abroad.html">optometry exams in other countries</a>.</p>'
    return dict(file='nbeo-study-plan-on-a-budget.html',body=b,hub='optom',aud='T',optom=True,
        title='NBEO on a Budget: A 16-Week Part I ABS Study Plan for Optometry Students',short='NBEO Study Plan on a Budget',
        desc='How to prepare for the NBEO optometry boards without overspending: Part I ABS, Part II PAM and Part III PEPS explained, a 16-week Part I study plan, multiple-response question tips and which resources are worth paying for.',
        cards=[{"f":"Part I ABS format","b":["370 items (350 scored), two sessions of 185"]},{"f":"Multiple-response items","b":["About 10–15%; no partial credit; choose exactly the number asked"]},{"f":"TMOD","b":["Embedded in Part II PAM, scored separately"]}],
        sources=['National Board of Examiners in Optometry: Part I ABS exam information, exam fees and FAQs (optometry.org)','NBEO 2026–2027 exam schedule'],
        related=[('optometry-mock-test-nbeo-style.html','NBEO-style mock test'),('optom-decoded.html','OptomDecoded'),('optometry-exams-abroad.html','Optometry exams abroad')])

# ---------------- Medical students ----------------
def medstudent():
    b=key60(['Learn one fixed order for the eye exam: vision, pupils, motility, fields, pressure, external and slit lamp, then dilated fundus.',
             'Always check vision and pupils before dilating, and write down the time and the drops used.',
             'Present an eye consult in one minute: who, what, vision, pressure, key finding, your assessment and plan.',
             'Know the emergencies that cannot wait: chemical injury, central retinal artery occlusion, open globe, endophthalmitis, acute angle closure, giant cell arteritis.',
             'Drop bottles follow a color code for their caps; learn it on day one.'])
    b+='<p class="lead">A practical survival guide for medical students on an ophthalmology rotation or sub-internship: how to examine, present and help on consults, what to read, and a short guide to the ophthalmology match.</p>'
    b+=h2('ms-exam','The eye exam in order')
    b+=ol(['<strong>Visual acuity</strong> each eye, with glasses, and pinhole if reduced.','<strong>Pupils</strong>: size, reaction, swinging flashlight test for an afferent defect (before dilation).',
           '<strong>Extraocular movements</strong> and alignment.','<strong>Confrontation fields</strong>.','<strong>Intraocular pressure</strong> (Tono-Pen or iCare; never press on a possible open globe).',
           '<strong>External and slit lamp</strong>: lids, lashes, conjunctiva, cornea (fluorescein), anterior chamber, iris, lens.','<strong>Dilated fundus</strong>: disc, vessels, macula, periphery.'],raw=True)
    b+=h2('ms-present','Presenting a consult in one minute')
    b+='<div class="grad-note" style="background:#f4f8fc;border-left:4px solid var(--brand-accent);padding:12px 16px;border-radius:4px"><p class="mb-0">"Mr S is a 64-year-old man with diabetes who noticed sudden painless loss of vision in his right eye this morning. Vision is count fingers right, 20/25 left. There is a right afferent pupillary defect. Pressures are 15 and 16. The right fundus shows a pale retina with a cherry-red spot. My assessment is a right central retinal artery occlusion; I would like to check ESR and CRP for giant cell arteritis and arrange a stroke work-up today."</p></div>'
    b+='<p style="font-size:14px">The patient is fictional. Order: who, what and when, vision, pupils, pressure, the key finding, assessment, plan.</p>'
    b+=h2('ms-consults','Common consults and what to check')
    b+=table(['Consult','Check first'],[('Red eye','Vision, pain, light sensitivity, cornea with fluorescein, pressure, anterior chamber cells'),
        ('Chemical splash','Irrigate first, check pH, then examine'),('Facial trauma','Vision, pupils, motility, globe integrity, pressure (unless open globe), orbital floor'),
        ('Sudden vision loss','Afferent defect, fundus, and giant cell arteritis questions in anyone over 50'),('Headache with disc swelling','Vision, color, fields, blood pressure, imaging'),
        ('Diabetic or HIV screen','Dilated fundus exam'),('ICU exposure keratopathy','Lid closure, cornea with fluorescein')])
    b+=h2('ms-caps','Drop cap colors')
    b+='<p>Many eye drops follow the AAO cap color code, which helps you identify drops at the bedside. Always read the label too.</p>'
    b+=table(['Cap color','Class','Example'],[('Red','Dilating and cycloplegic drops','Tropicamide, cyclopentolate, atropine, phenylephrine'),('Green','Miotics','Pilocarpine'),
        ('Pink','Steroids','Prednisolone acetate'),('Gray','NSAIDs','Ketorolac'),('Tan','Antibiotics','Moxifloxacin'),('Yellow or blue','Beta blockers','Timolol'),
        ('Purple','Alpha agonists','Brimonidine'),('Orange','Carbonic anhydrase inhibitors','Dorzolamide'),('Teal','Prostaglandin analogues','Latanoprost')])
    b+=h2('ms-emerg','Emergencies you must not miss')
    b+=ul(['Chemical injury: irrigate immediately, for at least 30 minutes, until the pH is normal.','Central retinal artery occlusion: treat as a stroke.','Open globe: shield, no pressure check, nothing by mouth, antibiotics, CT.',
           'Endophthalmitis after surgery or injection: same-day ophthalmology.','Acute angle closure: painful red eye, hazy cornea, mid-dilated pupil, very high pressure.','Giant cell arteritis: start steroids promptly when suspected.'])
    b+=h2('ms-read','What to read')
    b+=ul(['The AAO Basic Ophthalmology book or a short student guide.','The <a href="eye-examination-explained.html">eye examination explained</a> and <a href="mbbs-eye-examination-case-presentation.html">case presentation</a> pages on this site.',
           'Our <a href="ophthalmology-osce-stations.html">OSCE spot stations</a> to test yourself on common pictures.'],raw=True)
    b+=promo('mc','Pocket-sized lists of the commonest causes and signs: ideal for rounds.',US,us=True)
    b+=h2('ms-match','The ophthalmology match in brief')
    b+='<p>In the US, ophthalmology residency uses the SF Match, separate from the NRMP Main Residency Match, although most applicants also register with NRMP for the intern year. The SF Match portal usually opens around July, applications go to programs in early September, and results come out in late January or early February. Check sfmatch.org and your school\'s advisors for the current timetable.</p>'
    b+=ul(['Do a home rotation early and one or two away rotations if advised.','Get letters from ophthalmologists who have seen you work.','Research helps, but clinical commitment and good letters matter.','Practice explaining why ophthalmology in two sentences.'])
    b+=traps('Common mistakes on rotation',['Dilating before checking pupils.','Not recording which drops were used and when.','Checking pressure on a possible open globe.','Presenting every normal finding instead of the key ones.'])
    return dict(file='ophthalmology-rotation-guide-medical-students.html',body=b,hub='misc',aud='P',
        title='Ophthalmology Rotation Guide for Medical Students: Eye Exam, Consults, Drop Colors and the Match',short='Ophthalmology Rotation Guide',
        desc='A survival guide for medical students on an ophthalmology rotation: the eye exam in order, presenting consults, common consults, drop cap colors, emergencies, what to read and a short guide to the SF Match.',
        cards=[{"f":"Before dilating","b":["Check vision and pupils; record drops and time"]},{"f":"Red cap drops","b":["Dilating and cycloplegic"]},{"f":"Open globe","b":["Shield, no pressure check, NPO, antibiotics, CT"]}],
        sources=['American Academy of Ophthalmology: medical student resources and residency match basics','SF Match: ophthalmology residency timetable (sfmatch.org)','American Academy of Ophthalmology: color codes for topical ocular medications'],
        related=[('eye-examination-explained.html','Eye examination explained'),('ophthalmology-osce-stations.html','OSCE spot stations'),('medical-students.html','Medical students hub')])
