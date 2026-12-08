import sys, html
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
ST = '<style>.grad-table td:first-child{white-space:normal}.grad-table{table-layout:auto}</style>\n'
T = '<div class="table-responsive"><table class="table table-bordered table-sm grad-table">'
def k60(items): return '<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul></div>\n'
def ul(items): return '<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'
def table(head, rows): return T + '<thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table></div>'
def qa(items): return ''.join(f'<details class="fest-faq"><summary>{html.escape(q, quote=False)}</summary><p>{a}</p></details>' for q, a in items)
CAREERS = [('eye-care-careers.html', 'Careers in eye care (all roles)'), ('ophthalmic-nurse-career-guide.html', 'Ophthalmic nurse'), ('orthoptist-career-guide.html', 'Orthoptist'),
           ('optician-dispensing-career-guide.html', 'Optician / dispensing optician'), ('ocularist-artificial-eye-career-guide.html', 'Ocularist'), ('eye-bank-technician-career-guide.html', 'Eye bank technician'),
           ('ophthalmic-photographer-imaging-career-guide.html', 'Ophthalmic photographer'), ('low-vision-rehabilitation-career-guide.html', 'Low vision and rehabilitation'),
           ('eye-care-support-roles-careers.html', 'Camps, scribes, counsellors, engineers'), ('ophthalmic-technician-curriculum.html', 'Ophthalmic technician')]
BAR = '<div class="dr-note"><p><b>Careers in eye care:</b> ' + ' · '.join(f'<a href="{u}">{t}</a>' for u, t in CAREERS) + '</p></div>\n'
def rel(me): return [r for r in CAREERS if r[0] != me][:4]
DISC = '<div class="dr-flag"><p>Course names, fees, eligibility and registration rules change and differ between states and countries. Use this page to plan, and confirm details with the official council, board or institution before you apply or pay.</p></div>'

def role(file, title, short, desc, cards, sources, keys, lead, sections, questions, extra_rel=None):
    body = ST + k60(keys) + BAR + f'<p class="lead">{lead}</p>\n'
    for h, content in sections:
        body += f'<h2 class="grad-section">{h}</h2>\n{content}\n'
    SL = {'ophthalmic-nurse-career-guide.html': 'ophthalmic-nurse', 'orthoptist-career-guide.html': 'orthoptics', 'optician-dispensing-career-guide.html': 'optician', 'ocularist-artificial-eye-career-guide.html': 'ocularist', 'eye-bank-technician-career-guide.html': 'eye-bank', 'ophthalmic-photographer-imaging-career-guide.html': 'ophthalmic-imaging', 'low-vision-rehabilitation-career-guide.html': 'low-vision', 'eye-care-support-roles-careers.html': 'eye-care-support'}
    if file in SL:
        body += f'<h2 class="grad-section">Study course and mock test</h2><div class="dr-grid"><a class="dr-tile" href="{SL[file]}-study-course.html"><strong>Study course</strong><span>10 module notes pages with self-tests, syllabus map, references, logbook</span></a><a class="dr-tile" href="{SL[file]}-mock-test.html"><strong>Mock tests</strong><span>Mock 1 here; more mocks, viva and OSCE in the course</span></a></div>'
    body += '<h2 class="grad-section">Practice questions (interview and viva)</h2><p>Tap a question to see a model answer.</p>' + qa(questions) + DISC
    return dict(file=file, hub='optom', optom=True, aud='A', title=title, short=short, desc=desc, cards=cards, sources=sources, related=extra_rel or rel(file), body=body)

P = []
# 1 Ophthalmic nurse -------------------------------------------------
P.append(role('ophthalmic-nurse-career-guide.html',
 'Ophthalmic Nurse: Role, Courses in India, Certification Abroad and Practice Questions', 'Ophthalmic Nurse Career Guide',
 'How to become an ophthalmic (eye) nurse: the role in OPD, wards and eye OT, the Post Basic Diploma route in India, and working abroad (NCLEX and CRNO in the USA, NMC registration in the UK, Gulf licensing), with practice questions.',
 [{"f": "India", "b": ["Registered nurse (GNM or B.Sc Nursing), then ophthalmic experience or a one-year post basic specialty diploma where offered"]}, {"f": "USA", "b": ["RN licence (NCLEX-RN), then CRNO after ophthalmic nursing experience"]}, {"f": "Core skills", "b": ["Eye drops and dressings, peri-operative care, injections support, patient education, infection control"]}],
 ['Indian Nursing Council: eligibility criteria and guidelines for Post Basic Diploma specialty programmes', 'National Certifying Board for Ophthalmic Registered Nurses: CRNO certification handbook', 'Nursing and Midwifery Council (UK): registration for internationally trained nurses'],
 ['An ophthalmic nurse is a registered nurse who specialises in eye care: clinics, wards, day-care surgery, injection rooms and emergencies.',
  'In India you first qualify and register as a nurse (GNM or B.Sc Nursing); eye-care skills come from experience in an eye hospital and, where available, a one-year post basic specialty diploma.',
  'In the USA, after the NCLEX-RN licence and ophthalmic experience, nurses can take the CRNO certification.', 'Ophthalmic nurses are central to safe cataract surgery, intravitreal injection services and patient education.'],
 'Eye hospitals depend on nurses who understand eyes: who know why a patient after cataract surgery must not rub the eye, how to prepare an injection room, and which symptoms after surgery mean danger. This guide explains how to build that career.',
 [('What ophthalmic nurses do', ul(['<b>Outpatients:</b> history, vision and pressure checks, instilling drops, dressings, triage of red eyes and injuries.', '<b>Day-care and wards:</b> admission checks, pre-operative preparation (consent support, eye marking, blood sugar and blood pressure, antibiotic drops, dilation), post-operative care and discharge teaching.',
   '<b>Operation theatre:</b> scrub or circulating nurse, sterile set-up, instrument counts, safety checklist, anaesthesia support and monitoring.', '<b>Intravitreal injection service:</b> patient preparation, povidone-iodine, sterile field, post-injection checks and warning signs.',
   '<b>Emergencies:</b> chemical injury irrigation, acute glaucoma, endophthalmitis recognition, escalation.', '<b>Education:</b> drop technique, timetable, diabetes and glaucoma counselling, eye donation awareness.'])),
  ('Routes in India', ul(['<b>Step 1:</b> GNM diploma or B.Sc Nursing, and registration with the State Nursing Council.', '<b>Step 2:</b> work in an eye hospital or ophthalmology department; many large eye hospitals run in-house ophthalmic nursing training.',
   '<b>Step 3 (optional):</b> a one-year Post Basic Diploma in a specialty under Indian Nursing Council guidelines where an institution offers an ophthalmic option, or a hospital certificate course in ophthalmic nursing or OT techniques.', '<b>Step 4:</b> grow into OT in-charge, injection room lead, nurse educator or infection control nurse.'])),
  ('Working abroad', table(['Country', 'What you need', 'Eye-care credential'], [
   ['USA', 'State RN licence after the NCLEX-RN exam (credential evaluation for foreign nurses)', 'CRNO (Certified Registered Nurse in Ophthalmology) after ophthalmic nursing experience, by NCBORN'],
   ['UK', 'Registration with the Nursing and Midwifery Council (test of competence: computer-based test and OSCE for international nurses) and English language test', 'Ophthalmic nursing modules, ophthalmic practitioner training (OPT) competencies'],
   ['Gulf', 'Authority licence after document verification and Prometric nursing exam', 'Employer-based ophthalmic training'],
   ['Australia', 'AHPRA registration with the Nursing and Midwifery Board', 'Graduate certificates in ophthalmic nursing']])),
  ('Skills checklist', ul(['Correct drop instillation and punctal occlusion; cap colour codes', 'Visual acuity and non-contact tonometry', 'Eye pad, shield and dressing; lid hygiene', 'Aseptic technique for injections and OT', 'Blood sugar and blood pressure management before surgery', 'Recognising endophthalmitis, acute angle closure, retinal detachment symptoms', 'Clear discharge counselling in the patient’s language']))],
 [('What would you check before a patient goes for cataract surgery?', 'Identity, consent, correct eye marked, allergies, blood sugar and blood pressure within the agreed range, anticoagulants recorded, pupil dilated, antibiotic drops given as per protocol, jewellery and make-up removed, fasting status if sedation or general anaesthesia is planned.'),
  ('A patient calls the day after cataract surgery with increasing pain and worse vision. What do you do?', 'Treat as possible endophthalmitis: ask them to come in immediately, inform the surgeon, and do not reassure over the phone.'),
  ('How do you irrigate a chemical injury?', 'Immediately, with plenty of clean water or saline for at least 15–20 minutes, holding the lids open, sweeping the fornices, removing particles, then check pH if available and call the doctor.'),
  ('Why press the inner corner after a drop?', 'Punctal occlusion keeps the drop in the eye longer and reduces absorption into the body (important with timolol and in children).'),
  ('What signs after an intravitreal injection need urgent review?', 'Increasing pain, worsening vision, increasing redness or discharge in the days after the injection.'),
  ('What is the role of the nurse in the surgical safety checklist?', 'Leading or supporting sign in, time out and sign out: confirming patient, eye, procedure, implant and counts.')]))

# 2 Orthoptist -------------------------------------------------------
P.append(role('orthoptist-career-guide.html',
 'Orthoptist: Squint and Binocular Vision Specialist, Training in the UK, USA, Australia and India, and Practice Questions', 'Orthoptist Career Guide',
 'What orthoptists do (squint, amblyopia, double vision, eye movement and binocular vision assessment), how training and registration work in the UK (HCPC), USA (Certified Orthoptist), Australia (Australian Orthoptic Board) and India, with practice questions.',
 [{"f": "UK", "b": ["HCPC-approved orthoptics degree, then HCPC registration"]}, {"f": "USA", "b": ["Two-year orthoptic fellowship, then American Orthoptic Council exams (C.O.)"]}, {"f": "Australia", "b": ["Orthoptics degree, registration with the Australian Orthoptic Board"]}],
 ['Health and Care Professions Council: standards of proficiency for orthoptists', 'American Orthoptic Council and EyeWiki (AAO): Orthoptist', 'Orthoptics Australia and the Australian Orthoptic Board: professional registration', 'British and Irish Orthoptic Society: pre-registration curriculum framework (2023)'],
 ['Orthoptists assess and manage squint, lazy eye, double vision and eye movement disorders, mostly without surgery.', 'In the UK, Australia, the USA and Canada orthoptics is a separate profession with its own degree or fellowship and registration.',
  'In India there is no separate orthoptist register; this work is done mainly by optometrists and paediatric ophthalmologists, so orthoptic skills are a valuable specialisation.', 'Core tests: cover tests, prism measurement, ocular motility, fusion, stereopsis, Hess and field of binocular vision.'],
 'Orthoptics is the science of how the two eyes work together. Orthoptists see children with squint and lazy eye, adults with double vision after strokes or nerve palsies, and people with eye problems linked to neurological disease.',
 [('What orthoptists do', ul(['Measure squint with the cover test and prisms; assess eye movements', 'Diagnose and treat amblyopia (glasses, patching, atropine penalisation) with the ophthalmologist', 'Assess and manage double vision with prisms, occlusion and exercises where appropriate', 'Convergence insufficiency and binocular vision problems', 'Pre- and post-operative measurements for squint surgery', 'Visual field and eye movement assessment in neurology and stroke services', 'Vision screening of children (in the UK, school vision screening is orthoptist-led)'])),
  ('Training and registration', table(['Country', 'Training', 'Registration or certification'], [
   ['UK', 'Three- or four-year undergraduate degree, or two-year accelerated postgraduate route', 'Health and Care Professions Council (HCPC); professional body: British and Irish Orthoptic Society'],
   ['USA and Canada', 'Two-year orthoptic fellowship programme after a bachelor’s degree', 'Certified Orthoptist (C.O.) after American Orthoptic Council written, oral and practical exams'],
   ['Australia', 'Combined bachelor and master’s, or two-year Master of Orthoptics', 'Australian Orthoptic Board (required by public hospitals and many employers)'],
   ['India', 'B.Optom with binocular vision and paediatric postings; fellowships in paediatric optometry and binocular vision at eye institutes', 'Optometrists are expected to be regulated under the NCAHP Act 2021']]) + '<p>See also <a href="orthoptic-tests-made-easy.html">orthoptic tests made easy</a> and <a href="mbbs-squint-amblyopia.html">squint and amblyopia</a>.</p>'),
  ('Skills checklist', ul(['Cover–uncover and alternate prism cover test at near and distance', 'Ocular motility and nine positions of gaze', 'Stereo tests (TNO, Titmus, Lang), Worth four-dot, Bagolini glasses', 'Hess or Lees screen, field of binocular single vision', 'Near point of convergence and accommodation', 'Prism fitting and Fresnel prisms', 'Child-friendly testing and parent counselling']))],
 [('How do you differentiate a phoria from a tropia?', 'Cover–uncover test: if the uncovered eye moves to take up fixation when the other eye is covered, there is a tropia; if only the covered eye moves on uncovering, it is a phoria.'),
  ('What is the alternate prism cover test used for?', 'Measuring the total deviation (phoria plus tropia) in prism dioptres at near and distance.'),
  ('Name three amblyopia treatments.', 'Full optical correction, occlusion (patching) of the better eye, and atropine penalisation; newer dichoptic digital treatments in selected children.'),
  ('A patient has new double vision worse looking to the right. What could it be?', 'A right lateral rectus (sixth nerve) palsy or left medial rectus problem; measure in gaze positions, check for other neurological signs and refer urgently if new.'),
  ('What is convergence insufficiency?', 'Exophoria greater at near with a receded near point of convergence and reduced fusional convergence; treated with convergence exercises and sometimes base-in prisms.')]))

# 3 Optician ---------------------------------------------------------
P.append(role('optician-dispensing-career-guide.html',
 'Optician and Dispensing Optician: Role, Training in India, UK (FBDO), USA (ABO-NCLE) and Australia, and Practice Questions', 'Optician Career Guide',
 'What opticians and dispensing opticians do (frames, lenses, measurements, fitting and adjustments), how to train in India and qualify abroad (ABDO FBDO and GOC registration in the UK, ABO and NCLE in the USA, Certificate IV in Australia), with practice questions.',
 [{"f": "UK", "b": ["GOC-approved qualification (FBDO via ABDO), registration with the General Optical Council"]}, {"f": "USA", "b": ["ABO (spectacles) and NCLE (contact lenses) exams; licence in some states"]}, {"f": "Core skills", "b": ["PD, fitting height, frame fit, lens choice, verification, adjustments, children and high powers"]}],
 ['General Optical Council: international dispensing opticians; UK regulated professions register', 'Association of British Dispensing Opticians (ABDO): Level 6 Diploma in Ophthalmic Dispensing', 'American Board of Opticianry and National Contact Lens Examiners (ABO-NCLE)', 'Certificate IV in Optical Dispensing (HLT47815), Australia'],
 ['A dispensing optician turns a prescription into glasses that see well, fit well and suit the wearer.', 'In India most dispensing is done in optical shops by trained staff and optometrists; short optical dispensing courses and optometry degrees teach the skills.',
  'In the UK, "dispensing optician" is a protected title: you need a GOC-approved qualification and GOC registration.', 'Good dispensing prevents most complaints of "I can’t get used to my new glasses".'],
 'A perfect prescription can still fail if the lens centre is wrong, the frame tilts or the progressive lens is fitted too low. Dispensing opticians make prescriptions work in real life.',
 [('What opticians do', ul(['Interpret prescriptions and advise on lens type, material, coatings and frame', 'Measure PD (monocular), fitting height, vertex distance, pantoscopic tilt and wrap', 'Verify finished glasses against the prescription with a focimeter', 'Adjust and repair frames; fit children’s and sports eyewear', 'Dispense low vision aids and, where trained, contact lenses', 'Troubleshoot non-tolerance'])),
  ('Training and qualifications', table(['Country', 'Route', 'Title or credential'], [
   ['India', 'Certificate or diploma courses in optical dispensing or opticianry; optometry degrees (B.Optom) include dispensing; industry training by lens companies', 'No separate national register yet; optometrists expected to be regulated under NCAHP Act 2021'],
   ['UK', 'GOC-approved three-year course (full-time, day-release or distance learning) with supervised practice; ABDO Level 6 Diploma or approved degree', 'GOC registration; FBDO post-nominal for ABDO members'],
   ['USA', 'Apprenticeship or associate degree, depending on state', 'ABO (spectacle) and NCLE (contact lens) certification; state licence where required'],
   ['Australia and NZ', 'Certificate IV in Optical Dispensing', 'Industry accreditation (no national licence)']]) + '<p>See the <a href="spectacle-dispensing-reference.html">spectacle dispensing reference</a>, <a href="spectacle-lens-types-order-guide.html">spectacle lens guide</a> and <a href="how-to-read-glasses-prescription.html">how to read a glasses prescription</a>.</p>'),
  ('Skills checklist', ul(['Monocular PD with pupillometer and ruler', 'Fitting height for progressives and bifocals', 'Focimetry including prism and axis check', 'Transposition and vertex distance compensation', 'Frame adjustment: temples, pads, face-form', 'Prentice’s rule and decentration', 'Choosing polycarbonate or Trivex for children and one-eyed patients']))],
 [('A patient’s new progressives give blur when reading. What do you check?', 'Fitting height and monocular PD, frame position (has it slipped?), pantoscopic tilt and vertex distance, the add power and the prescription itself.'),
  ('How do you calculate induced prism from decentration?', 'Prentice’s rule: prism (Δ) = decentration (cm) × lens power (D).'),
  ('Which lens material for a child or one-eyed patient?', 'Polycarbonate or Trivex for impact resistance.'),
  ('When is vertex distance compensation needed?', 'For powers above about ±4.00 D, when the fitted vertex distance differs from the refraction distance.'),
  ('What is the difference between ABO and NCLE?', 'In the USA, ABO certifies spectacle dispensing competence and NCLE certifies contact lens competence.')]))

# 4 Ocularist ---------------------------------------------------------
P.append(role('ocularist-artificial-eye-career-guide.html',
 'Ocularist: Making and Fitting Artificial Eyes, Training and Certification, and Practice Questions', 'Ocularist Career Guide',
 'What an ocularist does (custom artificial eyes and scleral shells after enucleation, evisceration or a blind eye), how training works (apprenticeship; NEBO Board Certified Ocularist in North America), the situation in India, and practice questions.',
 [{"f": "Training", "b": ["Long apprenticeship under a certified ocularist (about 10,000 hours in the USA)"]}, {"f": "Certification", "b": ["Board Certified Ocularist (BCO) by the National Examining Board of Ocularists"]}, {"f": "Work", "b": ["Impressions, sculpting, iris painting, fitting, polishing, follow-up"]}],
 ['National Examining Board of Ocularists (NEBO): certification pathways', 'Cleveland Clinic: ocularist profile', 'American Society of Ocularists (ASO)'],
 ['Ocularists make and fit custom artificial eyes (ocular prostheses) and thin scleral shells for blind, disfigured eyes.', 'It is a craft as well as a health skill: impressions, sculpting, painting the iris and veins to match the other eye.',
  'In the USA and Canada training is a long apprenticeship; NEBO certifies Board Certified Ocularists after an exam.', 'India has few trained ocularists, mostly in large eye institutes; ophthalmologists, optometrists and dental prosthetic technicians sometimes train in this skill.'],
 'For a person who has lost an eye, a well-made artificial eye restores appearance and confidence. Ocularists combine anatomy, materials science and art.',
 [('What ocularists do', ul(['Take an impression of the socket (after enucleation or evisceration) and make a custom acrylic prosthesis', 'Paint the iris and blood vessels to match the other eye', 'Fit scleral shells over blind, shrunken (phthisical) eyes', 'Polish and refit prostheses, usually yearly, and teach care', 'Work with oculoplastic surgeons on socket problems (discharge, contracted socket, poor movement)'])),
  ('Training and certification', table(['Where', 'Route'], [
   ['USA and Canada', 'Apprenticeship under a board-approved ocularist (about 10,000 hours over five years, with coursework); then the NEBO exam to become a Board Certified Ocularist (BCO). Some US states also license ocularists.'],
   ['UK and Europe', 'Apprenticeship in hospital prosthetic departments or private practices; maxillofacial prosthetics routes'],
   ['India', 'Training at eye institutes with ocular prosthesis clinics, or hospital-based apprenticeship; no national certification']]) + '<p>Patients: see <a href="artificial-eye-care-patients.html">caring for an artificial eye</a>.</p>'),
  ('Skills checklist', ul(['Socket assessment and impression taking', 'Wax model sculpting and fitting', 'Iris painting and colour matching', 'Acrylic processing and polishing', 'Infection control and socket hygiene teaching', 'Counselling and empathy for people who have lost an eye']))],
 [('Custom versus stock artificial eye: what is the difference?', 'A custom eye is moulded to the patient’s own socket and painted to match; a stock eye is ready-made and fits less well, with poorer movement and comfort.'),
  ('When is a scleral shell used?', 'Over a blind, shrunken or disfigured eye that is not painful, to improve appearance without removing the eye.'),
  ('How often should an artificial eye be polished?', 'Usually about once a year, with remaking every few years or when the socket changes.'),
  ('What problems need referral to the oculoplastic surgeon?', 'Persistent discharge, pain, an exposed implant, a contracted socket that cannot hold the prosthesis, or eyelid problems.')]))

# 5 Eye bank ----------------------------------------------------------
P.append(role('eye-bank-technician-career-guide.html',
 'Eye Bank Technician and Grief Counsellor: Cornea Retrieval, Tissue Evaluation, Training in India and Certification', 'Eye Bank Technician Career Guide',
 'What eye bank technicians and eye donation counsellors do (counselling families, cornea retrieval, tissue evaluation with slit lamp and specular microscopy, storage and distribution, documentation), training in India and EBAA CEBT certification abroad, with practice questions.',
 [{"f": "Time", "b": ["Corneas are best retrieved within about 4–6 hours of death"]}, {"f": "India", "b": ["Hospital and eye-bank training courses; work under the Transplantation of Human Organs and Tissues Act"]}, {"f": "USA", "b": ["Certified Eye Banker – Technical (CEBT) by the Eye Bank Association of America"]}],
 ['Eye Bank Association of America: criteria for certification (CEBT and CEB)', 'Aravind Eye Care System: certificate course in eye bank techniques', 'NOTTO (National Organ and Tissue Transplant Organisation), India'],
 ['Eye bank technicians retrieve, evaluate, store and distribute donor corneas; counsellors talk to grieving families about donation.', 'Speed and sterility matter: donor tissue should be retrieved within hours, and every step is documented for safety.',
  'In India, training is through hospital eye banks and short certificate courses; work follows the Transplantation of Human Organs and Tissues Act and NOTTO processes.', 'In the USA, the Eye Bank Association of America certifies technicians (CEBT).'],
 'Every corneal transplant depends on an eye bank team that responds quickly, treats the family with dignity, and handles the tissue with care and precision.',
 [('What the eye bank team does', ul(['<b>Grief counselling:</b> approaching families in hospitals (Hospital Cornea Retrieval Programme), obtaining consent, answering questions', '<b>Donor screening:</b> medical history and contraindications (for example rabies, HIV, hepatitis B and C, septicaemia, certain cancers of the eye and blood, unknown cause of death in some protocols)', '<b>Retrieval:</b> whole globe enucleation or in-situ corneoscleral rim excision under aseptic technique; blood sample for serology', '<b>Evaluation:</b> slit lamp grading, specular microscopy (endothelial cell count), serology results', '<b>Storage and distribution:</b> McCarey-Kaufman (MK) medium, Optisol-type intermediate storage, or organ culture; cold chain; labelling and traceability', '<b>Records and quality:</b> donor files, tissue release, adverse event reporting']) + '<p>For families: see <a href="eyedonation.html">eye donation</a>.</p>'),
  ('Training and certification', table(['Where', 'Route'], [
   ['India', 'Certificate courses in eye bank techniques at major eye hospitals and eye banks (from about one month for working technicians to longer programmes); grief counselling training; optometry or paramedical background is common'],
   ['USA', 'Experience as an eye bank technician, then the EBAA certification exam: Certified Eye Banker – Technical (CEBT) also needs a witnessed practical competency; recertification every three years'],
   ['Other countries', 'National tissue bank regulations; training through national eye banks']])),
  ('Skills checklist', ul(['Compassionate counselling and consent', 'Donor history and contraindication screening', 'Aseptic retrieval technique', 'Slit lamp grading and specular microscopy', 'Storage media, temperatures and expiry', 'Documentation and traceability', 'Biomedical waste and safety']))],
 [('Within what time should corneas be retrieved after death?', 'Ideally within about 4–6 hours; cooling the body and closing the eyes help.'),
  ('Can a person who wore glasses, had cataract surgery or has diabetes donate?', 'Yes; these are not contraindications.'),
  ('Name some contraindications to corneal donation.', 'Rabies, HIV, hepatitis B or C, septicaemia, active infection or tumour of the eye, leukaemia or lymphoma, and other conditions listed in eye bank standards.'),
  ('What does specular microscopy tell the eye bank?', 'Endothelial cell density and shape, which determine whether the cornea is suitable for penetrating or endothelial keratoplasty.'),
  ('What is MK medium?', 'McCarey-Kaufman medium for short-term storage of corneas, typically up to about 4 days at 4 °C.')]))

# 6 Photographer ------------------------------------------------------
P.append(role('ophthalmic-photographer-imaging-career-guide.html',
 'Ophthalmic Photographer and Imaging Technician: Fundus, OCT, Angiography, Certification (CRA, OCT-C) and Practice Questions', 'Ophthalmic Photographer Career Guide',
 'What ophthalmic photographers and imaging technicians do (fundus and slit-lamp photography, OCT, fluorescein and ICG angiography, widefield imaging), how to train in India, and certification abroad (OPS CRA and OCT-C, UK ophthalmic imaging degree apprenticeship), with practice questions.',
 [{"f": "Certification (USA)", "b": ["Ophthalmic Photographers’ Society: CRA (retinal angiography) and OCT-C"]}, {"f": "UK", "b": ["Healthcare Science (Ophthalmic Imaging) degree apprenticeship; AHCS registration"]}, {"f": "Core skills", "b": ["Good images first time, artefact recognition, angiography safety, data management"]}],
 ['Ophthalmic Photographers’ Society Board of Certification: CRA and OCT-C certification guides (2026)', 'University of Gloucestershire: Healthcare Science (Ophthalmic Imaging) degree apprenticeship', 'IJCAHPO: ROUB and other specialty certifications'],
 ['Imaging technicians produce the pictures and scans that drive decisions in diabetic retinopathy, AMD and glaucoma.', 'Skills: fundus and slit-lamp photography, OCT and OCT angiography, fluorescein and ICG angiography, widefield imaging, corneal imaging.',
  'In India most imaging staff are optometrists or technicians trained on the job; in the USA the OPS offers the CRA and OCT-C credentials.', 'Good imaging also means good data management and patient confidentiality.'],
 'A sharp, well-centred image can save an injection, a laser session or a wrong decision. Ophthalmic imaging is a growing career as clinics adopt OCT, widefield cameras and teleophthalmology.',
 [('What imaging staff do', ul(['Colour, red-free and autofluorescence fundus photography; widefield imaging', 'OCT of macula and optic nerve; OCT angiography', 'Fluorescein and ICG angiography with the team (consent, cannula, allergy readiness)', 'Anterior segment and slit-lamp photography; corneal topography', 'Diabetic screening and teleophthalmology programmes', 'Image quality control, archiving and secure sharing']) + '<p>See <a href="fundus-photography.html">fundus photography</a>, <a href="retinal-layers-oct-made-easy.html">OCT made easy</a> and <a href="ffa-icg-angiography-practice-interpretation.html">angiography practice</a>.</p>'),
  ('Training and certification', table(['Where', 'Route'], [
   ['India', 'B.Optom or diploma in ophthalmic technology, then on-the-job training in imaging departments; manufacturer training courses'],
   ['USA', 'OPS Board of Certification: Certified Retinal Angiographer (CRA: experience, CPR, portfolio and written exam) and OCT-C (portfolio and written exam); IJCAHPO specialty credentials'],
   ['UK', 'Healthcare Science (Ophthalmic Imaging) degree apprenticeship; registration with the Academy for Healthcare Science']])),
  ('Skills checklist', ul(['Pupil dilation and patient positioning', 'Focus, exposure and centration; montage imaging', 'OCT scan protocols and artefact recognition', 'Angiography timing (early, mid, late phases)', 'Emergency readiness for allergic reactions', 'DICOM and secure image storage']))],
 [('What are the phases of a fluorescein angiogram?', 'Choroidal (pre-arterial), arterial, arteriovenous (capillary), venous and late (recirculation) phases.'),
  ('Name common OCT artefacts.', 'Low signal, decentration, segmentation error, motion and blink artefacts, mirror artefact, media opacity.'),
  ('What must be ready before FFA?', 'Consent, allergy history, intravenous access, and an emergency kit with adrenaline and a doctor available.'),
  ('Why is red-free photography useful?', 'It highlights the nerve fibre layer, haemorrhages and blood vessels.'),
  ('What is the CRA?', 'Certified Retinal Angiographer, the main certification of the Ophthalmic Photographers’ Society Board of Certification.')]))

# 7 Low vision --------------------------------------------------------
P.append(role('low-vision-rehabilitation-career-guide.html',
 'Low Vision and Vision Rehabilitation Careers: Low Vision Therapist, Rehabilitation Worker, Orientation and Mobility, and Practice Questions', 'Low Vision Career Guide',
 'Careers helping people with low vision and blindness: low vision assessment and aids, vision rehabilitation, orientation and mobility, assistive technology and special education; training in India and ACVREP certifications (CLVT, CVRT, COMS) abroad, with practice questions.',
 [{"f": "India", "b": ["Optometrists with low vision training; rehabilitation workers trained by eye institutes; special educators (visual impairment)"]}, {"f": "USA", "b": ["ACVREP: CLVT, CVRT, COMS, CATIS"]}, {"f": "Core skills", "b": ["Functional vision assessment, magnifiers and telescopes, lighting, mobility, technology, counselling"]}],
 ['Academy for Certification of Vision Rehabilitation and Education Professionals (ACVREP): CLVT eligibility and scope', 'Senjam SS et al. Guidelines for setting up low-vision and rehabilitation services in India. Indian J Ophthalmol 2024', 'L V Prasad Eye Institute: low vision and vision rehabilitation training programmes'],
 ['Low vision care helps people use the vision they have when glasses, drops or surgery cannot restore it.', 'The team includes optometrists (low vision assessment and devices), rehabilitation workers, orientation and mobility instructors, special educators and counsellors.',
  'In India, eye institutes run low vision and rehabilitation training; Indian guidelines (2024) describe the staff a service needs.', 'In the USA, ACVREP certifies low vision therapists (CLVT), vision rehabilitation therapists (CVRT) and orientation and mobility specialists (COMS).'],
 'For a child with albinism, an older person with macular degeneration, or a young adult with glaucoma, the right magnifier, lighting, phone settings and training can mean the difference between dependence and independence.',
 [('Roles in the team', table(['Role', 'Main work'], [
   ['Low vision optometrist / therapist', 'Functional vision assessment, magnifiers, telescopes, filters, electronic aids, training in their use'],
   ['Vision rehabilitation worker', 'Daily living skills, reading and writing strategies, home and work adaptations'],
   ['Orientation and mobility instructor', 'Safe travel: cane skills, route planning, public transport'],
   ['Assistive technology trainer', 'Screen readers, magnification software, phone accessibility features'],
   ['Special educator (visual impairment)', 'Braille, large print, school support'],
   ['Counsellor', 'Adjustment to vision loss, family support, disability benefits']]) + '<p>See <a href="low-vision-assessment.html">low vision assessment</a>, <a href="living-with-low-vision.html">living with low vision</a> and <a href="disability-certificate-eyes.html">disability certificate for eyes</a>.</p>'),
  ('Training and certification', table(['Where', 'Route'], [
   ['India', 'Low vision fellowships and short courses for optometrists at eye institutes; rehabilitation worker programmes; special education diplomas and degrees in visual impairment (recognised by the Rehabilitation Council of India)'],
   ['USA', 'University programmes or experience pathways, then ACVREP exams (CLVT, CVRT, COMS, CATIS)'],
   ['UK', 'Rehabilitation officers for visual impairment (degree or diploma); low vision services led by optometrists and orthoptists']])),
  ('Skills checklist', ul(['Distance and near acuity with low vision charts; contrast sensitivity', 'Calculating magnification needed', 'Hand, stand and electronic magnifiers; telescopes', 'Lighting, contrast and glare control', 'Eccentric viewing training', 'Smartphone accessibility features', 'Referral for disability certification and benefits']))],
 [('How do you estimate the magnification a patient needs?', 'Compare current near acuity with the target print size, for example from N24 to N6 needs about 4×, then refine with trial.'),
  ('What is eccentric viewing?', 'Using a healthy area of retina outside a central scotoma (as in macular degeneration) to see, trained with exercises.'),
  ('Name three non-optical low vision aids.', 'Good task lighting, high-contrast markings, large-print items, talking devices, typoscopes.'),
  ('Which phone features help people with low vision?', 'Zoom, large text, high contrast, magnifier app, screen reader (TalkBack or VoiceOver) and voice assistants.')]))

# 8 Support roles -----------------------------------------------------
P.append(role('eye-care-support-roles-careers.html',
 'Other Careers in Eye Care: Vision Centre and Camp Staff, Ophthalmic Scribes, Counsellors and Eye Equipment Engineers', 'Eye Care Support Roles',
 'Supporting roles that keep eye care running: vision centre and outreach camp workers, ophthalmic scribes and EMR assistants, patient counsellors and coordinators, and eye equipment service engineers, with skills, training routes and practice questions.',
 [{"f": "Vision centres and camps", "b": ["Screening, referral, spectacle dispensing, follow-up"]}, {"f": "Scribes and counsellors", "b": ["EMR documentation, surgery counselling, insurance and scheduling"]}, {"f": "Engineers", "b": ["Install, calibrate and repair phaco machines, lasers, OCT and microscopes"]}],
 ['NPCBVI (India): vision centres and outreach', 'IJCAHPO and ASOA: ophthalmic scribe and administrator resources', 'Senjam SS et al. Indian J Ophthalmol 2024: staffing for vision services'],
 ['Many eye-care jobs do not need a clinical degree but do need training, accuracy and kindness.', 'Vision centre and camp staff bring eye care to villages and schools; scribes and counsellors make busy clinics run smoothly.',
  'Eye equipment engineers keep high-value machines safe and calibrated.', 'Most of these roles are learned on the job with short courses; they are good entry points into eye care.'],
 'Behind every eye surgeon are people who register patients, write the notes, explain the costs, run the camps and fix the machines. These roles are a practical way to start a career in eye care.',
 [('Vision centre and outreach camp staff', ul(['Vision screening, simple refraction where trained, referral and follow-up', 'Organising camps with local partners; transport and counselling for surgery', 'School screening and spectacle distribution', 'Training: vision technician or ophthalmic assistant courses; NGO and hospital outreach training'])),
  ('Ophthalmic scribe and EMR assistant', ul(['Documenting history and findings during the consultation as the doctor dictates', 'Entering orders, prescriptions and follow-up in the EMR', 'Training: on the job; medical terminology and EMR courses; abroad, scribe certificates (for example IJCAHPO and other bodies)', 'See <a href="emr-software-eye-clinic-paper-vs-electronic.html">EMR in the eye clinic</a>.'])),
  ('Patient counsellor and coordinator', ul(['Explaining surgery options, lens choices and costs in plain language; consent support', 'Insurance and cashless pre-authorisation; scheduling', 'Follow-up calls and drop compliance', 'Training: on the job plus communication and ethics courses; see the <a href="eye-counselling-phrasebook-english-gujarati-hindi.html">counselling phrasebook</a> and <a href="questions-before-eye-surgery.html">questions before eye surgery</a>.'])),
  ('Eye equipment service engineer', ul(['Installation, calibration and preventive maintenance of slit lamps, phaco machines, lasers, OCT, biometers, autoclaves', 'Safety checks and documentation; user training', 'Training: diploma or degree in biomedical, electronics or mechanical engineering, plus manufacturer training'])),
  ('Practice administrator', ul(['Clinic operations, staff rosters, quality and accreditation', 'Abroad: Certified Ophthalmic Executive (COE) via ASOA', 'See <a href="starting-private-eye-practice-india.html">starting a private eye practice</a>.']))],
 [('What should a camp worker do for a person with a white pupil in a child?', 'Refer urgently to an eye hospital the same week; it can be retinoblastoma or cataract.'),
  ('What makes a good scribe?', 'Accuracy, speed, knowing the terminology, recording only what the doctor confirms, and protecting confidentiality.'),
  ('How should a counsellor explain lens choices?', 'Neutrally: what each lens does, the trade-offs (glasses afterwards, night haloes), and the full cost in writing, leaving the decision to the patient.'),
  ('Why is preventive maintenance of equipment important?', 'It prevents breakdowns during surgery, keeps measurements accurate (biometry, tonometry) and protects patient safety.')]))

# 9 Patient page: artificial eye ----------------------------------------
P.append(dict(file='artificial-eye-care-patients.html', hub='misc', aud='H',
 title='Caring for an Artificial Eye (Ocular Prosthesis): Cleaning, Removal, Problems and Check-Ups', short='Caring for an Artificial Eye',
 desc='A practical guide for people with an artificial eye or scleral shell: daily care, how to remove and insert it, cleaning, polishing and replacement, protecting the other eye, and problems that need a doctor.',
 cards=[{"f": "Daily", "b": ["Most people do not need to remove it daily; wipe gently towards the nose"]}, {"f": "Yearly", "b": ["Professional polishing and check by an ocularist"]}, {"f": "Protect the other eye", "b": ["Polycarbonate glasses and regular eye checks"]}],
 sources=['American Society of Ocularists: patient care information', 'Cleveland Clinic: ocularist and ocular prosthesis care'],
 related=[('living-with-one-eye.html', 'Living with vision in one eye'), ('ocularist-artificial-eye-career-guide.html', 'What ocularists do'), ('oculoplasty-treatment.html', 'Oculoplasty'), ('eye-health-guides-for-patients.html', 'Eye health guides for patients')],
 body=ST + k60(['A well-fitted artificial eye is comfortable and can be worn all the time, including during sleep, unless your doctor advises otherwise.', 'Handle it as little as possible: frequent removal irritates the socket.',
   'Have it polished and checked by an ocularist about once a year.', 'See a doctor for pain, swelling, bleeding, heavy discharge or if the eye keeps falling out.']) + '''
<p class="lead">After an eye is removed (enucleation or evisceration), or when a blind eye is covered with a thin shell, an artificial eye restores a natural appearance. With simple care it stays comfortable for years.</p>
<h2 class="grad-section">Everyday care</h2><ul><li>Wipe tears and mucus from the outside of the eye gently, always wiping towards the nose so the eye does not rotate.</li><li>Use lubricating drops (preservative-free) if the eye feels dry or the lids stick.</li><li>Wash your hands before touching the eye or socket.</li><li>You can shower and wash your face normally; avoid rubbing.</li><li>Swim with goggles to avoid losing it.</li></ul>
<h2 class="grad-section">Removing and inserting (only when needed)</h2><ol><li>Wash your hands and work over a towel or closed sink.</li><li>Look up, pull the lower lid down and press gently on the lower edge of the eye (or use a small suction cup); it slides out over the lower lid.</li><li>Clean it with warm water or the solution your ocularist recommends; do not use alcohol or harsh chemicals that damage acrylic.</li><li>To insert, lift the upper lid, slide the top edge of the prosthesis under it, then pull the lower lid down so it settles in.</li></ol>
<h2 class="grad-section">Polishing, remaking and children</h2><ul><li>Professional polishing about once a year removes deposits and scratches that cause discharge.</li><li>Adults usually need a new prosthesis every few years; children need more frequent enlargement as the face grows.</li></ul>
<div class="dr-flag"><p><b>See your eye doctor or ocularist</b> for: pain, swelling or redness of the lids or socket; thick yellow or green discharge; bleeding; an exposed implant (white or pink material showing); a prosthesis that keeps falling out or no longer fits.</p></div>
<h2 class="grad-section">Protect your seeing eye</h2><p>Wear polycarbonate glasses for daily use and safety glasses for sport and work; have a full eye check at least yearly. See <a href="living-with-one-eye.html">living with vision in one eye</a>.</p>
'''))

# 10 Hub ----------------------------------------------------------------
rows = [
 ['<a href="ophthalmologist-career-guide.html">Ophthalmologist</a>' if False else 'Ophthalmologist', 'MBBS, then MS/MD/DNB Ophthalmology (3 years)', '8–9 years', 'Diagnosis, medical and surgical treatment', 'FRCOphth, ICO, OKAP/ABO, FRCS Glasgow/Edinburgh'],
 ['<a href="optometry.html">Optometrist</a>', 'B.Optom (4 years incl. internship)', '4 years', 'Refraction, contact lenses, binocular vision, low vision, primary care', 'NBEO, OCANZ, OEBC, UK and Gulf licensing'],
 ['<a href="ophthalmic-technician-curriculum.html">Ophthalmic technician / assistant</a>', 'Diploma (2 years) or B.Sc Ophthalmic Techniques', '2–4 years', 'Tests, measurements, imaging, OT support', 'IJCAHPO COA/COT/COMT; Gulf Prometric'],
 ['<a href="eye-ot-assistant-guide.html">Eye OT technician</a>', 'OT technology diploma or B.Sc; in-house training', '1–3 years', 'Sterilisation, OT set-up, scrub role', 'IJCAHPO OSA'],
 ['<a href="ophthalmic-nurse-career-guide.html">Ophthalmic nurse</a>', 'GNM or B.Sc Nursing, then eye experience or post basic diploma', '3.5–5 years', 'OPD, ward, OT and injection nursing', 'NCLEX + CRNO (USA), NMC (UK)'],
 ['<a href="orthoptist-career-guide.html">Orthoptist</a>', 'Orthoptics degree abroad; in India via optometry', '2–4 years', 'Squint, amblyopia, double vision', 'HCPC (UK), C.O. (USA), AOB (Australia)'],
 ['<a href="optician-dispensing-career-guide.html">Optician / dispensing optician</a>', 'Dispensing courses; optometry', '6 months–3 years', 'Glasses fitting and lens advice', 'FBDO/GOC (UK), ABO-NCLE (USA)'],
 ['<a href="ocularist-artificial-eye-career-guide.html">Ocularist</a>', 'Apprenticeship', 'About 5 years', 'Artificial eyes and scleral shells', 'NEBO BCO'],
 ['<a href="eye-bank-technician-career-guide.html">Eye bank technician / counsellor</a>', 'Certificate courses and on-the-job training', 'Weeks to months', 'Donor counselling, retrieval, tissue evaluation', 'EBAA CEBT'],
 ['<a href="ophthalmic-photographer-imaging-career-guide.html">Ophthalmic photographer</a>', 'Optometry or technician background plus imaging training', '1–2 years', 'Fundus, OCT, angiography', 'OPS CRA and OCT-C'],
 ['<a href="low-vision-rehabilitation-career-guide.html">Low vision and rehabilitation</a>', 'Optometry + low vision training; rehabilitation and special education courses', '1–4 years', 'Aids, training, mobility, technology', 'ACVREP CLVT, CVRT, COMS'],
 ['<a href="eye-care-support-roles-careers.html">Camps, scribes, counsellors, engineers</a>', 'Short courses and on-the-job training; engineering degree for engineers', 'Months to 4 years', 'Outreach, documentation, counselling, equipment', 'COE (administrators), manufacturer certificates'],
]
P.insert(0, dict(file='eye-care-careers.html', hub='optom', optom=True, aud='AT',
 title='Careers in Eye Care: Every Role Compared (Training, Work, Exams in India and Abroad)', short='Careers in Eye Care',
 desc='A complete guide to careers in eye care: ophthalmologist, optometrist, ophthalmic technician, eye OT technician, ophthalmic nurse, orthoptist, optician, ocularist, eye bank technician, ophthalmic photographer, low vision and rehabilitation, and support roles, compared side by side with links to detailed guides.',
 cards=[{"f": "Shortest entry", "b": ["Eye bank, camp, scribe and counsellor roles: weeks to months of training"]}, {"f": "Clinical roles", "b": ["Technician (2–4 years), optometrist (4 years), nurse (3.5–5 years)"]}, {"f": "Abroad", "b": ["Most roles have a certification: IJCAHPO, CRNO, HCPC, GOC, NEBO, EBAA, OPS, ACVREP"]}],
 sources=['Sources are listed on each role page; registration and certification bodies named in the table'],
 related=[('ophthalmic-technician-curriculum.html', 'Ophthalmic technician curriculum'), ('ophthalmic-technician-exams-india-world.html', 'Technician exams worldwide'), ('optometry.html', 'RPC Rounds for optometrists'), ('for-pg-residents.html', 'For PG residents')],
 body=ST + k60(['Eye care needs a whole team: doctors, optometrists, technicians, nurses, orthoptists, opticians, ocularists, eye bankers, imaging staff, rehabilitation workers and support staff.',
   'This page compares every role on training, length of study, work and international credentials, with a detailed guide for each.', 'Many roles can be started after 12th science with a diploma; several can be added later as specialisations.', 'Rules differ by state and country: confirm with the official body before choosing a course.']) + BAR + '''
<p class="lead">Thinking about a career in eye care, or planning your team? This page lists every role in modern eye care, what it takes to enter, and where it can lead, in India and abroad.</p>
<h2 class="grad-section">All roles at a glance</h2>
''' + table(['Role', 'Training in India (typical)', 'Time', 'Main work', 'Exams or credentials abroad'], rows) + '''
<h2 class="grad-section">Choosing a path</h2>
<ul><li><b>Enjoy science and patient contact, want a degree?</b> Optometry, B.Sc ophthalmic techniques, or nursing then ophthalmic nursing.</li>
<li><b>Want to start working sooner?</b> A 2-year ophthalmic technician diploma, OT technician training, or eye bank and outreach roles.</li>
<li><b>Good with your hands and artistic?</b> Optician or ocularist.</li>
<li><b>Like technology and images?</b> Ophthalmic imaging, or eye equipment engineering.</li>
<li><b>Want to help people live with sight loss?</b> Low vision and rehabilitation.</li>
<li><b>Aiming abroad?</b> Pick a role with a clear international credential (IJCAHPO for technicians, CRNO or NMC for nurses, GOC for dispensing opticians) and keep all certificates and logbooks.</li></ul>
<h2 class="grad-section">Study and practice on this site</h2>
<ul><li>Study courses with syllabus, references and mock tests: <a href="ophthalmic-nurse-study-course.html">ophthalmic nursing</a>, <a href="orthoptics-study-course.html">orthoptics</a>, <a href="optician-study-course.html">dispensing</a>, <a href="ocularist-study-course.html">ocularistry</a>, <a href="eye-bank-study-course.html">eye banking</a>, <a href="ophthalmic-imaging-study-course.html">ophthalmic imaging</a>, <a href="low-vision-study-course.html">low vision</a>, <a href="eye-care-support-study-course.html">support roles</a></li><li><a href="ophthalmic-technician-curriculum.html">Ophthalmic technician curriculum</a> and five <a href="ophthalmic-technician-mock-test.html">mock tests</a></li><li><a href="optometry.html">RPC Rounds for optometrists</a> and the <a href="boptom-mock-test.html">B.Optom mock test</a></li><li><a href="mock-tests.html">All mock tests</a></li></ul>
''' + DISC))

if __name__ == '__main__':
    TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
    for p in P: G.build('/home/claude/site/sad website copy 12', p, TPL)
