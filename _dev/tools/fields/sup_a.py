from ortho_a import tb
M = []

M.append(dict(n=1, slug='eye-basics-common-diseases', title='Eye Basics and Common Eye Diseases for Support Staff',
 crno='Basic knowledge: eye anatomy, how we see, common conditions, red flags',
 k60=['Know the main parts of the eye in plain words: cornea (clear window), lens (focuses), retina (camera film), optic nerve (cable to the brain).', 'Common problems: refractive error, cataract, glaucoma, diabetic eye disease, conjunctivitis, dry eye, squint and lazy eye in children.',
      'Red flags needing same-day attention: sudden vision loss, painful red eye, injury or chemical splash, flashes with a curtain, new double vision, white pupil in a child.', 'Support staff are often the first to hear symptoms: listening and escalating quickly saves sight.'],
 body='''
<h2 class="grad-section">How the eye works (plain language)</h2>
''' + tb(['Part', 'What it does', 'Simple comparison'], [['Cornea', 'Clear front window; bends light', 'Camera front glass'], ['Iris and pupil', 'Coloured part; pupil lets light in', 'Camera aperture'], ['Lens', 'Fine focus; clouding = cataract', 'Camera lens'], ['Retina and macula', 'Light-sensitive layer; macula gives sharp centre vision', 'Camera sensor'], ['Optic nerve', 'Carries signals to the brain; damage in glaucoma', 'Cable'], ['Tear film and eyelids', 'Protect and keep eye wet', 'Wipers and washer']]) + '''
<h2 class="grad-section">Common eye conditions</h2>
''' + tb(['Condition', 'What patients notice', 'Usual care'], [['Refractive error (myopia, hypermetropia, astigmatism, presbyopia)', 'Blur at distance or near, headaches', 'Glasses, contact lenses, surgery'], ['Cataract', 'Gradual painless blur, glare', 'Surgery with lens implant'], ['Glaucoma', 'Usually nothing until late', 'Lifelong drops, laser, surgery; regular checks'], ['Diabetic eye disease', 'Often nothing early', 'Yearly screening; laser, injections'], ['Age-related macular degeneration', 'Central blur, distortion', 'Injections for wet type; low vision help'], ['Conjunctivitis', 'Red, sticky or watery eyes', 'Hygiene; drops if bacterial'], ['Dry eye', 'Grittiness, burning', 'Lubricants, lid care'], ['Squint and lazy eye in children', 'Eyes not straight; poor vision in one eye', 'Glasses, patching, surgery – early'], ['Eye injuries', 'Pain, redness, blurred vision', 'Urgent care; chemicals need immediate washing']]) + '''
<h2 class="grad-section">Red flags</h2>
<div class="dr-flag"><p><strong>Tell a clinician immediately</strong></p><ul><li>Chemical in the eye: start washing with clean water at once.</li><li>Sudden loss of vision, or a curtain or shadow.</li><li>Painful red eye, especially with blurred vision or after surgery or injection.</li><li>Injury, especially with metal hammering or sharp objects.</li><li>New double vision, drooping lid, or unequal pupils with headache.</li><li>A child with a white pupil or a new squint.</li></ul></div>
<p>See the <a href="eye-symptom-checker.html">eye symptom checker</a> used for patients, and the <a href="eye-health-guides-for-patients.html">patient guides</a> for simple explanations you can share.</p>
''',
 practice=[('Explain cataract to a patient in one sentence.', 'The natural lens inside the eye has become cloudy, and an operation can replace it with a clear artificial lens.'),
  ('Why is glaucoma called a silent disease?', 'It usually causes no symptoms until vision is badly damaged.'),
  ('What should be done first for a chemical splash?', 'Start washing the eye with plenty of clean water immediately and call a clinician.'),
  ('Name three red flags.', 'Sudden vision loss, painful red eye, injury (also flashes and curtain, double vision, white pupil in a child).'),
  ('Why do people with diabetes need yearly eye checks?', 'Diabetic eye disease can damage sight before symptoms appear.')],
 test=[("The part that becomes cloudy in cataract is the:", ["Cornea", "Lens", "Retina", "Optic nerve"], 1, "Replaced in surgery."),
  ("Glaucoma damages the:", ["Lens", "Optic nerve", "Eyelid", "Tear duct"], 1, "Often silent."),
  ("A chemical splash needs:", ["Waiting for the doctor", "Immediate washing with water", "Eye pad", "Ointment"], 1, "Emergency."),
  ("A white pupil in a child's photo should be:", ["Ignored", "Referred urgently", "Treated with drops", "Checked next year"], 1, "Possible cancer."),
  ("Presbyopia causes difficulty with:", ["Distance", "Near reading after about 40", "Colours", "Night only"], 1, "Age."),
  ("Wet AMD is treated with:", ["Glasses", "Injections", "Antibiotics", "Patching"], 1, "Anti-VEGF."),
  ("Which needs same-day attention?", ["Mild itching", "Painful red eye with blur", "Glasses check", "Routine follow-up"], 1, "Red flag."),
  ("Lazy eye treatment works best:", ["In adults", "In young children", "After 20", "Never"], 1, "Early.")]))

M.append(dict(n=2, slug='vision-screening-referral', title='Vision Screening and Referral',
 crno='Screening skills: visual acuity, pinhole, near vision, torch examination, referral criteria, school and community screening',
 k60=['Test each eye separately at the correct distance with glasses on; use an E chart for people who cannot read.', 'Use a pinhole if vision is worse than 6/12 (or programme cut-off): improvement suggests glasses will help.',
      'Refer according to the programme’s written criteria; when in doubt, refer.', 'Record findings clearly: right and left, with or without glasses, pinhole, near vision, referral decision and reason.'],
 body='''
<h2 class="grad-section">Visual acuity screening</h2>
<ol><li>Chart at 6 m (or 3 m version) with good lighting.</li><li>Patient wears current distance glasses.</li><li>Cover one eye with an occluder or palm (not fingers pressing the eye).</li><li>Test the right eye then the left; record the smallest line read with most letters correct.</li><li>If below the cut-off, repeat with a pinhole.</li><li>If the top line is not read: walk closer (3/60, 1/60), then counting fingers, hand movements, light perception.</li></ol>
<p>Use tumbling E or picture charts for those who cannot read letters. Near vision: reading card at 33–40 cm (N6, N8).</p>
<h2 class="grad-section">Torch examination (basic)</h2>
<ul><li>Look for redness, discharge, white spot on the cornea, cloudy pupil (cataract), white reflex in children, squint (light reflections not centred), drooping lid, swelling.</li><li>Do not press on the eye; do not put any drops unless trained and authorised.</li></ul>
<h2 class="grad-section">Typical referral criteria (examples – follow your programme)</h2>
''' + tb(['Finding', 'Referral'], [['Vision worse than 6/12 (school) or 6/18 (adults) in either eye', 'Refer for refraction/eye examination'], ['Vision improves with pinhole', 'Likely glasses: refer for refraction'], ['No improvement with pinhole', 'Refer to eye doctor'], ['White pupil, squint, nystagmus in a child', 'Urgent referral'], ['Painful red eye, injury', 'Same-day referral'], ['Diabetes', 'Refer for retinal examination if not checked in the past year'], ['Near vision difficulty over 40', 'Near glasses (programme may provide readers)']]) + '''
<h2 class="grad-section">School screening</h2>
<ul><li>Plan with schools; consent and information for parents; screen in a quiet, well-lit area.</li><li>Teachers can do first-level screening after training; optometrists confirm and prescribe glasses.</li><li>Follow up that children actually receive and wear glasses: compliance is often poor.</li></ul>
<h2 class="grad-section">Community and vision centres</h2>
<p>Vision centres linked to base hospitals provide screening, refraction, glasses and referral, and support follow-up after surgery. Keep registers and referral slips; track whether referred people reached the hospital.</p>
<p class="small">Go deeper: <a href="mbbs-community-ophthalmology-blindness-programme.html">community ophthalmology and blindness programme</a>.</p>
''',
 practice=[('How do you test vision in someone who cannot read?', 'Use a tumbling E or picture chart; record the same way.'),
  ('What does improvement with pinhole suggest?', 'Glasses are likely to help (refractive error).'),
  ('What must never be done during a torch examination?', 'Pressing on the eye or putting drops without authorisation.'),
  ('Why track referrals?', 'Many referred people do not reach the hospital; follow-up improves outcomes.'),
  ('What should a referral slip contain?', 'Name, age, contact, findings for each eye, reason and urgency, date, screener name.')],
 test=[("Each eye should be tested:", ["Together", "Separately with the other covered", "Only the better one", "Only with pinhole"], 1, "Standard."),
  ("If a patient reads nothing at 6 m, the next step is:", ["Record blind", "Move closer and record distance", "Stop", "Use drops"], 1, "Then CF, HM, PL."),
  ("Pinhole no improvement suggests:", ["Glasses will fix it", "Eye disease needing examination", "Normal vision", "Cheating"], 1, "Refer."),
  ("Near vision is tested at about:", ["6 m", "33–40 cm", "1 m", "10 cm"], 1, "Reading distance."),
  ("A child with a squint should be:", ["Reassured", "Referred", "Given readers", "Ignored"], 1, "Exclude serious causes."),
  ("Tumbling E charts are for:", ["Colour testing", "People who cannot read letters", "Fields", "IOP"], 1, "Illiterate or children."),
  ("School screening success depends on:", ["Screening only", "Follow-up that glasses are provided and worn", "Charts colour", "Weather"], 1, "Compliance."),
  ("Vision centres are linked to:", ["Pharmacies", "Base hospitals", "Schools only", "Police"], 1, "Referral network.")]))

M.append(dict(n=3, slug='outreach-camps-organisation', title='Outreach Eye Camps: Planning, Running and Follow-Up',
 crno='Community outreach: camp planning, logistics, patient flow, consent, transport, surgery coordination, follow-up, records',
 k60=['Plan with local partners: date, venue, publicity, permissions, team, equipment, transport.', 'Camps should screen and refer; surgery should happen in a proper hospital setting (screening camps with base hospital surgery is the standard model in India).',
      'Explain procedures, costs (if any) and transport clearly in the local language; take written consent.', 'Follow-up after surgery is essential: post-operative check, glasses, complication referral.'],
 body='''
<h2 class="grad-section">Planning</h2>
''' + tb(['Task', 'Details'], [['Partner', 'Local NGO, panchayat, school, factory, religious organisation'], ['Venue', 'Space for registration, waiting, vision testing (6 m), examination (dark area), counselling'], ['Publicity', 'Posters, announcements, community workers; avoid misleading claims'], ['Team', 'Doctor or optometrist, screeners, counsellor, registration, crowd management'], ['Equipment', 'Charts, pinholes, torches, trial sets, slit lamp/portable, tonometer, glucometer, BP apparatus, registers, referral slips'], ['Transport', 'Buses to base hospital for surgery patients, with escorts'], ['Permissions', 'As required by local authorities and programme rules']]) + '''
<h2 class="grad-section">Patient flow on the day</h2>
<ol><li>Registration (name, age, address, phone, ID).</li><li>Vision testing and pinhole.</li><li>Examination by optometrist/doctor; BP and sugar where needed.</li><li>Counselling: diagnosis, treatment options, surgery details, costs, transport, what to bring, fasting instructions if any.</li><li>Glasses prescription or dispensing (some camps dispense ready-made or made-to-order glasses).</li><li>Referral or transport list for surgery; consent.</li></ol>
<h2 class="grad-section">Surgery coordination</h2>
<ul><li>Patients transported to the base hospital, admitted, examined, biometry, surgery, and returned home with clear instructions and drops.</li><li>Carry identity documents and medicines; accompany elderly patients.</li><li>Keep lists of patients by village for follow-up.</li></ul>
<h2 class="grad-section">Follow-up</h2>
<ul><li>Post-operative review (often day 1, about 1 week, and about 4–6 weeks for glasses).</li><li>Warning signs explained (pain, falling vision, redness, discharge) with a phone number.</li><li>Track outcomes: vision achieved, complications, glasses given.</li></ul>
<h2 class="grad-section">Quality and ethics</h2>
<ul><li>Outcome monitoring (e.g. percentage of patients achieving good vision after cataract surgery) is part of national programme standards.</li><li>No pressure or false promises; informed consent; dignity and privacy even in crowded camps.</li><li>Records kept for reporting under the national programme.</li></ul>
''',
 practice=[('List five items of camp equipment.', 'Vision charts, pinholes, torches, trial set, BP apparatus (also glucometer, tonometer, registers).'),
  ('Why is surgery done at the base hospital rather than at the camp?', 'Sterile operating conditions, equipment and staff ensure safety and good outcomes.'),
  ('What should counselling at a camp cover?', 'Diagnosis, options, procedure, costs, transport, what to bring, warning signs.'),
  ('When are post-operative reviews usually done?', 'Day 1, about 1 week, and about 4–6 weeks for glasses.'),
  ('What camp records are needed?', 'Registration, findings, referrals, consents, surgery lists, outcomes and follow-up.')],
 test=[("The standard Indian model is:", ["Surgery in tents", "Screening camps with surgery at base hospitals", "No camps", "Surgery at homes"], 1, "Safety."),
  ("Camp publicity should:", ["Promise miracle cures", "Give accurate information", "Exaggerate", "Hide costs"], 1, "Ethics."),
  ("A 6 m space is needed for:", ["Registration", "Distance vision testing", "Counselling", "Waiting"], 1, "Chart distance."),
  ("Consent before surgery must be:", ["Signed blank", "Explained in the patient's language and signed", "Skipped in camps", "Given by the organiser"], 1, "Informed."),
  ("Post-operative warning signs include:", ["Mild itching", "Pain and falling vision", "Better vision", "Watering for a day"], 1, "Return urgently."),
  ("Glasses after cataract surgery are usually prescribed after about:", ["1 day", "4–6 weeks", "1 year", "Never"], 1, "Healing."),
  ("Outcome monitoring tracks:", ["Number of posters", "Vision achieved and complications", "Staff attendance", "Food"], 1, "Quality."),
  ("Elderly patients travelling for surgery should be:", ["Sent alone", "Accompanied and given clear instructions", "Asked to drive", "Left at the bus stand"], 1, "Care.")]))

M.append(dict(n=4, slug='patient-counselling-costs-insurance', title='Patient Counselling: Surgery, Lenses, Costs and Insurance',
 crno='Counselling skills: communication, cataract and lens choices, costs, insurance and pre-authorisation, adherence, bad news',
 k60=['Good counselling is honest, neutral and in plain language: explain options, benefits, limits and costs, then let the patient choose.', 'For lens choice: monofocal, toric, multifocal/EDOF – explain glasses needs and side effects (glare, halos) honestly.',
      'Insurance: cashless treatment is subject to policy terms and pre-authorisation; check documents early.', 'Adherence counselling (glaucoma drops, diabetic checks) needs teach-back and simple routines.'],
 body='''
<h2 class="grad-section">Communication basics</h2>
<ul><li>Greet, introduce yourself, sit at the same level, use the patient’s language, avoid jargon.</li><li>Ask what they already know and what worries them; listen.</li><li>Give information in small chunks; use pictures or models; check understanding with teach-back.</li><li>Involve family members if the patient wishes.</li><li>Never pressure; never promise outcomes the doctor has not stated.</li></ul>
<h2 class="grad-section">Cataract surgery counselling</h2>
''' + tb(['Topic', 'What to explain'], [['Why surgery', 'Cloudy lens replaced with an artificial lens; when to operate depends on how vision affects daily life'], ['Procedure', 'Usually day care, local anaesthesia, about 15–30 minutes'], ['Lens options', 'Monofocal (clear at one distance, glasses for others); toric (corrects astigmatism); multifocal/EDOF (less dependence on glasses, possible glare and halos, not suitable for everyone)'], ['Risks', 'Infection, inflammation, raised pressure, retinal problems, need for laser later (posterior capsule opacification) – as explained by the surgeon'], ['After care', 'Drops, shield, hygiene, follow-up, warning signs'], ['Costs', 'Package contents, what is extra, payment methods']]) + '''
<p>Use neutral tools such as <a href="cataract-surgery-estimate-iol-choice-form.html">the cataract estimate and lens choice form</a> and <a href="questions-before-eye-surgery.html">questions before eye surgery</a>.</p>
<h2 class="grad-section">Insurance and cashless treatment</h2>
<ul><li>Collect policy details, ID, doctor’s advice; send pre-authorisation request with required documents to the insurer/TPA before planned surgery.</li><li>Explain that approval depends on policy terms (room rent limits, co-payment, lens limits, waiting periods) and pre-authorisation.</li><li>Keep copies and track status; inform the patient of any shortfall in writing before surgery.</li><li>For reimbursement claims, give itemised bills, discharge summary and reports. See <a href="mediclaim-health-insurance-claim-file-eye-surgery.html">mediclaim claim file guide</a>.</li></ul>
<h2 class="grad-section">Adherence counselling</h2>
<ul><li>Glaucoma: lifelong drops even without symptoms; link drops to daily routines; demonstrate technique; bring bottles to visits.</li><li>Diabetes: yearly retinal checks; sugar, BP and cholesterol control.</li><li>Children: glasses full time, patching hours, school involvement.</li></ul>
<h2 class="grad-section">Difficult conversations</h2>
<ul><li>Bad news (poor outcome, untreatable disease) is given by the doctor; the counsellor supports: private space, time, empathy, next steps, written information.</li><li>Complaints: listen, acknowledge, apologise for the experience, find facts, escalate, follow up.</li></ul>
''',
 practice=[('How do you explain a multifocal lens neutrally?', 'It can reduce dependence on glasses, but may cause glare or halos and is not suitable for everyone; the surgeon will advise.'),
  ('What does “subject to policy terms and pre-authorisation” mean?', 'Cashless approval depends on the insurer reviewing the policy conditions and approving the planned treatment before surgery.'),
  ('What is teach-back?', 'Asking the patient to explain or show what they understood.'),
  ('How do you support a patient receiving bad news?', 'Private space, time, empathy, clear next steps and written information, alongside the doctor.'),
  ('What helps glaucoma drop adherence?', 'Linking drops to routines, demonstration, reminders, bringing bottles to visits.')],
 test=[("Good counselling is:", ["Pushing the costliest option", "Neutral, honest and in plain language", "Technical", "Rushed"], 1, "Patient choice."),
  ("A toric IOL corrects:", ["Presbyopia", "Astigmatism", "Glaucoma", "Dry eye"], 1, "Cylinder."),
  ("Multifocal IOLs can cause:", ["Better night vision always", "Glare and halos", "Glaucoma", "Cataract"], 1, "Side effects."),
  ("Pre-authorisation for cashless surgery is sought:", ["After surgery", "Before planned surgery", "Never", "Only for children"], 1, "Process."),
  ("A shortfall in insurance cover should be:", ["Hidden", "Explained to the patient in writing before surgery", "Added later silently", "Ignored"], 1, "Transparency."),
  ("Glaucoma drops should be used:", ["Only when eyes hurt", "Every day as prescribed", "Weekly", "Until bottle ends"], 1, "Lifelong."),
  ("Complaints should first be met by:", ["Arguing", "Listening and acknowledging", "Ignoring", "Blaming"], 1, "Service recovery."),
  ("Who gives bad news about a diagnosis?", ["Receptionist", "Doctor, with counsellor support", "Driver", "Nobody"], 1, "Roles.")]))

M.append(dict(n=5, slug='terminology-scribing-emr', title='Medical Terminology, Scribing and Electronic Records',
 crno='Documentation skills: eye terminology and abbreviations, prescriptions, scribing workflow, EMR use, coding basics',
 k60=['Learn common terms and abbreviations, but write “right” and “left” in full where errors could harm.', 'Scribes record exactly what the doctor says and confirms; they do not diagnose or change orders.',
      'EMR: correct patient selection, structured fields, no copy-paste of old findings without review, secure login.', 'Read prescriptions carefully: drug, strength, eye, frequency, duration; ask when unclear.'],
 body='''
<h2 class="grad-section">Common terms</h2>
''' + tb(['Term or abbreviation', 'Meaning'], [['RE, LE, BE (OD, OS, OU)', 'Right eye, left eye, both eyes'], ['VA, BCVA, PH', 'Visual acuity, best corrected, pinhole'], ['IOP', 'Eye pressure'], ['SLE', 'Slit-lamp examination'], ['DFE', 'Dilated fundus examination'], ['IOL, PCIOL', 'Intraocular lens, posterior chamber IOL'], ['Phaco, MSICS', 'Types of cataract surgery'], ['NPDR, PDR, DME', 'Diabetic retinopathy stages and macular oedema'], ['POAG, PACG', 'Types of glaucoma'], ['OCT, FFA', 'Retinal scans and dye test'], ['Sph, Cyl, Axis, Add', 'Glasses prescription parts'], ['OD, BD, TDS, QID, HS, SOS', 'Once, twice, three times, four times daily, at bedtime, if needed (note: OD can mean right eye or once daily: write clearly)']]) + '''
<h2 class="grad-section">Scribing workflow</h2>
<ol><li>Select the correct patient record (two identifiers).</li><li>Enter history as stated by patient/doctor.</li><li>Record examination findings dictated by the doctor in the right fields.</li><li>Enter diagnosis, orders, prescriptions and follow-up only as the doctor confirms.</li><li>Read back key items (drug names, eye, doses); doctor reviews and signs.</li><li>Print or send prescriptions, instructions and appointments.</li></ol>
<h2 class="grad-section">EMR good practice</h2>
<ul><li>Personal login; lock the screen when away; never share passwords.</li><li>Avoid copy-paste errors; update templates.</li><li>Scanned documents labelled correctly.</li><li>Corrections: use the system’s amendment function with a reason; no deletion of medical entries.</li><li>Data privacy: only access records you need for your work.</li></ul>
<p>See <a href="emr-software-eye-clinic-paper-vs-electronic.html">EMR in eye clinics</a>.</p>
<h2 class="grad-section">Coding and billing basics</h2>
<ul><li>Diagnoses may be coded with ICD codes; procedures with package or insurer codes.</li><li>Accurate coding supports billing, insurance and statistics; never code to increase payment falsely.</li></ul>
''',
 practice=[('What does “OU” mean?', 'Both eyes.'),
  ('Why write “right” and “left” in full?', 'Abbreviations can be misread and cause wrong-eye errors.'),
  ('What must a scribe never do?', 'Diagnose, change orders or add findings not stated by the doctor.'),
  ('How should an EMR error be corrected?', 'Using the amendment function with a reason, not deleting the entry.'),
  ('Why is “OD” risky in prescriptions?', 'It can mean right eye or once daily.')],
 test=[("BD means:", ["Once daily", "Twice daily", "At bedtime", "If needed"], 1, "Bis die."),
  ("HS means:", ["Every hour", "At bedtime", "Twice daily", "Both eyes"], 1, "Hora somni."),
  ("DFE is:", ["Dry eye test", "Dilated fundus examination", "Drug form entry", "Diabetes form"], 1, "Retina check."),
  ("A scribe should enter a diagnosis:", ["From own judgement", "Only as confirmed by the doctor", "From the patient's guess", "Never record"], 1, "Role."),
  ("Sharing EMR passwords is:", ["Fine for teams", "Not allowed", "Required", "Optional"], 1, "Security."),
  ("Copy-paste of previous findings without review can cause:", ["Faster accurate notes", "Errors", "Better billing", "Nothing"], 1, "Safety."),
  ("SOS on a prescription means:", ["Emergency", "If needed", "Twice daily", "Stop"], 1, "As required."),
  ("ICD codes classify:", ["Drugs", "Diagnoses", "Staff", "Equipment"], 1, "Statistics and billing.")]))
