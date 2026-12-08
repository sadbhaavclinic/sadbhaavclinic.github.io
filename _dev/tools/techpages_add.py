# appended to techpages.py P list (exec'd inside techpages namespace)
import techmocks as TM

def L(u, t): return f'<a href="{u}">{t}</a>'

# ---------------- mocks 2-5 ----------------
MOCKS = [
 ('ophthalmic-technician-mock-test-2.html', 'Mock Test 2: Anatomy, Physiology, Microbiology and Eye Drugs', 'Technician Mock Test 2', TM.M2, 2,
  'anatomy of the cornea, lens, retina and nerves, tear film and aqueous, pupils and visual pathway, microbiology and infection, and eye drugs and dyes',
  [{"f": "LR6 SO4", "b": ["Lateral rectus: sixth nerve; superior oblique: fourth nerve; rest: third nerve"]}, {"f": "Tear film", "b": ["Lipid (meibomian), aqueous (lacrimal), mucin (goblet cells)"]}, {"f": "Tropicamide", "b": ["Short-acting mydriatic, about 4–6 hours"]}]),
 ('ophthalmic-technician-mock-test-3.html', 'Mock Test 3: Optics, Visual Acuity, Refraction, Dispensing, Contact Lenses and Low Vision', 'Technician Mock Test 3', TM.M3, 3,
  'lens power, refractive errors, transposition, retinoscopy, cross cylinder and duochrome, prism, acuity notation, dispensing, contact lenses and low vision aids',
  [{"f": "Power", "b": ["D = 1 ÷ focal length in metres"]}, {"f": "Spherical equivalent", "b": ["Sphere + half the cylinder"]}, {"f": "Magnifier", "b": ["Magnification ≈ power ÷ 4"]}]),
 ('ophthalmic-technician-mock-test-4.html', 'Mock Test 4: Ophthalmic Instruments and Investigations', 'Technician Mock Test 4', TM.M4, 4,
  'slit lamp illuminations, ophthalmoscopes, tonometers, biometry, perimetry, OCT, angiography, B-scan, topography, pachymetry, specular microscopy and tear tests',
  [{"f": "Contact A-scan", "b": ["Corneal compression gives a falsely short axial length"]}, {"f": "Field reliability", "b": ["Fixation losses, false positives, false negatives"]}, {"f": "After FFA", "b": ["Yellow skin and urine for a day; watch for allergy"]}]),
 ('ophthalmic-technician-mock-test-5.html', 'Mock Test 5: Eye Diseases, Emergencies, Children, OT and Community Eye Health', 'Technician Mock Test 5', TM.M5, 5,
  'lid and corneal conditions, cataract, glaucoma, retina, uveitis, injuries, squint and children, OT safety and sterilisation, biomedical waste, eye banking and national programmes',
  [{"f": "Leukocoria", "b": ["White pupil in a child: refer urgently"]}, {"f": "WHO checklist", "b": ["Sign in, time out, sign out"]}, {"f": "Eye donation", "b": ["Ideally within 4–6 hours of death"]}]),
]
for f, title, short, Qs, seed, topics, cards in MOCKS:
    P.append(dict(file=f, hub='optom', optom=True, aud='A', title='Ophthalmic Technician ' + title + ' (40 MCQs with Answers)', short=short,
      desc=f'Free 40-question ophthalmic technician mock test with answers and explanations: {topics}. For ophthalmic assistant, technician and refractionist exams in India and abroad.',
      cards=cards, sources=['Original questions written for this site; facts checked against standard ophthalmology, optics and pharmacology texts', 'Bio-Medical Waste Management Rules, 2016 (India)', 'WHO Surgical Safety Checklist'],
      related=rel(f),
      body=ST + k60([f'40 original questions on {topics}.', 'Answer all of them, then press "Check my score": correct answers turn green and wrong ones red.', 'Open "Show answer" for the explanation.', 'Then try the other mock tests in the series.']) + SERIES +
      '<p class="lead">Set a timer for 40 minutes. The option order is mixed, so read every choice carefully.</p>\n' + render(Qs, seed) + MOCKJS +
      '<p class="mt-3">See the <a href="ophthalmic-technician-curriculum.html">full curriculum</a> to revise the topics behind these questions.</p>'))

# ---------------- curriculum ----------------
MODS = [
 ('M1', 'Ocular anatomy and physiology', 'Year 1', ['Eyelids, conjunctiva, lacrimal system', 'Cornea and sclera, anterior chamber and angle', 'Iris, ciliary body, lens and zonules', 'Vitreous, retina, macula and choroid', 'Optic nerve, chiasm and visual pathway; pupil pathways', 'Extraocular muscles and their nerves', 'Tear film, aqueous dynamics, accommodation, colour and dark adaptation'],
  ['Identify structures on a model and slit lamp', 'Draw the visual pathway and field defects'],
  [L('ocular-anatomy-in-depth.html', 'Ocular anatomy in depth'), L('pupil-made-easy.html', 'Pupils made easy'), L('visual-pathway-field-defects-made-easy.html', 'Visual pathway')], 2),
 ('M2', 'Microbiology, pathology and infection control', 'Year 1', ['Bacteria, viruses, fungi and Acanthamoeba in eye infections', 'Specimen collection: corneal scraping, conjunctival swab', 'Hand hygiene, standard precautions, disinfection of instruments', 'Outbreak prevention (adenovirus)'],
  ['Prepare a slide and culture plates for a corneal scraping (assist)', 'Disinfect a tonometer prism correctly'],
  [L('ocular-microbiology.html', 'Ocular microbiology'), L('eye-clinic-infection-control-sterilisation-checklist.html', 'Clinic infection control checklist')], 2),
 ('M3', 'Ocular pharmacology', 'Year 1', ['Routes of drug delivery to the eye', 'Mydriatics and cycloplegics, anaesthetics, dyes', 'Glaucoma drugs by class', 'Antibiotics, antivirals, antifungals, steroids, NSAIDs, lubricants', 'Systemic drugs with eye side effects', 'Drop instillation and counselling; cap colour codes'],
  ['Instil drops and teach a patient to do so', 'Record dilation times and allergies'],
  [L('ocular-pharmacology.html', 'Ocular pharmacology'), L('aaocolorcodes.html', 'Eye drop cap colour codes'), L('medicines-that-affect-eyes.html', 'Medicines that affect the eyes')], 2),
 ('M4', 'Geometrical, physical and physiological optics', 'Year 1', ['Light, reflection, refraction, prisms and lenses', 'Lens power, vergence, magnification', 'Aberrations; the eye as an optical system; schematic eye', 'Refractive errors and accommodation'],
  ['Neutralise spherical and cylindrical lenses by hand', 'Solve transposition and prism numericals'],
  [L('clinical-optics-made-easy.html', 'Clinical optics made easy'), L('prisms-in-practice.html', 'Prisms in practice'), L('spectacle-transposition-tool.html', 'Transposition tool')], 3),
 ('M5', 'Visual acuity and refraction', 'Year 1', ['Snellen, LogMAR, near charts, paediatric tests', 'Pinhole, colour vision, contrast sensitivity', 'Autorefraction and lensometry', 'Retinoscopy, subjective refraction, cross cylinder, duochrome', 'Cycloplegic refraction in children', 'Prescription writing and transposition'],
  ['Record vision in adults, children and illiterate patients', 'Retinoscopy and subjective refraction under supervision (where permitted)'],
  [L('vision-acuity-explained.html', 'Vision and acuity explained'), L('retinoscopy-tips.html', 'Retinoscopy tips'), L('jackson-cross-cylinder.html', 'Jackson cross cylinder'), L('cycloplegic-refraction-children.html', 'Cycloplegic refraction')], 3),
 ('M6', 'Ophthalmic instruments and investigations', 'Year 2', ['Slit lamp and its illuminations; ophthalmoscopes', 'Tonometry: Goldmann, NCT, rebound, Schiotz; calibration', 'Keratometry, topography, pachymetry, specular microscopy', 'A-scan and optical biometry; IOL formulae (concept)', 'Perimetry: strategies, reliability, printouts', 'OCT, fundus photography, FFA, B-scan, ERG/VEP (assist)'],
  ['Perform biometry with repeat criteria', 'Run a reliable 24-2 field and a good-quality OCT'],
  [L('slit-lamp-examination-technique.html', 'Slit lamp technique'), L('tonometers-compared.html', 'Tonometers compared'), L('biometry-checklist.html', 'Biometry checklist'), L('perimetry-interpretation-tips.html', 'Perimetry tips'), L('retinal-layers-oct-made-easy.html', 'OCT made easy')], 4),
 ('M7', 'Common eye diseases and emergencies', 'Year 2', ['Lids, conjunctiva and cornea: infections, dry eye, pterygium, keratoconus', 'Cataract and its surgery', 'Glaucoma types and acute angle closure', 'Retina: diabetic retinopathy, AMD, detachment, vascular occlusions', 'Uveitis, neuro-ophthalmic red flags', 'Injuries and chemical burns: first aid'],
  ['Recognise and escalate red flags', 'Give first aid for chemical injury'],
  [L('eye-symptom-checker.html', 'Eye symptom checker'), L('chemical-eye-injury-first-aid.html', 'Chemical injury first aid'), L('glaucoma-treatment.html', 'Glaucoma'), L('retina-treatment.html', 'Retina')], 5),
 ('M8', 'Binocular vision, squint and children', 'Year 2', ['Binocular single vision, fusion, stereopsis', 'Phorias and tropias; cover tests; prism measurement', 'Amblyopia and its treatment', 'Paediatric vision testing and red reflex', 'Retinopathy of prematurity (awareness)'],
  ['Cover–uncover and alternate cover test', 'Stereo and Worth four-dot tests'],
  [L('mbbs-squint-amblyopia.html', 'Squint and amblyopia'), L('squint-treatment.html', 'Squint treatment'), L('child-eye-test-age-guide.html', 'Eye tests for children')], 5),
 ('M9', 'Dispensing, contact lenses and low vision', 'Year 2', ['Spectacle lens types, materials, coatings, multifocals', 'Frame selection, PD, fitting height', 'Soft, RGP and ortho-k lenses; care and complications', 'Low vision assessment and aids'],
  ['Measure PD and fitting height', 'Teach contact lens insertion, removal and hygiene'],
  [L('spectacle-lens-types-order-guide.html', 'Spectacle lens guide'), L('contactlenscare.html', 'Contact lens care'), L('low-vision-assessment.html', 'Low vision assessment')], 3),
 ('M10', 'Operation theatre technique', 'Year 2', ['OT zones, asepsis, scrubbing and gowning', 'Instrument cleaning, sterilisation and TASS prevention', 'Phaco machine and microscope set-up', 'Surgical safety checklist and IOL verification', 'OT emergencies and biomedical waste'],
  ['Set up for cataract surgery', 'Run an autoclave cycle with indicators and records'],
  [L('eye-ot-assistant-guide.html', 'Eye OT assistant guide'), L('autoclave-classes-sterilisation-indicators-ot-fogging.html', 'Autoclaves and indicators'), L('ophthalmic-sutures-needles-sterilisation.html', 'Sutures, needles and sterilisation')], 5),
 ('M11', 'Community eye health', 'Year 2', ['Causes of blindness and visual impairment in India', 'NPCBVI, vision centres and outreach camps', 'School and diabetic screening', 'Eye donation and eye banking', 'Health education'],
  ['Conduct vision screening at a camp', 'Counsel a family about eye donation'],
  [L('mbbs-community-ophthalmology-blindness-programme.html', 'Community ophthalmology'), L('eyedonation.html', 'Eye donation')], 5),
 ('M12', 'Communication, ethics, records and first aid', 'Years 1–2', ['Talking to patients and families; consent support', 'Confidentiality and patient photographs', 'Records, EMR and data entry', 'Basic life support and first aid', 'Professional conduct and teamwork'],
  ['Explain a test in the patient’s language', 'Basic life support certification'],
  [L('emr-software-eye-clinic-paper-vs-electronic.html', 'EMR in the eye clinic'), L('eye-counselling-phrasebook-english-gujarati-hindi.html', 'Counselling phrasebook (English, Gujarati, Hindi)')], 5),
]
rows = ''
for code, name, yr, topics, skills, links, mock in MODS:
    mk = 'ophthalmic-technician-mock-test.html' if mock == 1 else f'ophthalmic-technician-mock-test-{mock}.html'
    rows += (f'<h2 id="{code.lower()}" class="grad-section">{code}. {name} <small class="text-muted" style="font-size:60%">({yr})</small></h2>'
             '<p><b>Topics:</b></p><ul>' + ''.join(f'<li>{t}</li>' for t in topics) + '</ul>'
             '<p><b>Practical skills for the logbook:</b></p><ul>' + ''.join(f'<li>{t}</li>' for t in skills) + '</ul>'
             f'<p><b>Read:</b> {" · ".join(links)} · <b>Test yourself:</b> <a href="{mk}">Mock test {mock}</a></p>\n')
overview = T + '<thead><tr><th>Module</th><th>Year</th><th>Mock test</th></tr></thead><tbody>' + ''.join(
    f'<tr><td><a href="#{c.lower()}">{c}. {n}</a></td><td>{y}</td><td><a href="{"ophthalmic-technician-mock-test.html" if m == 1 else f"ophthalmic-technician-mock-test-{m}.html"}">Mock {m}</a></td></tr>' for c, n, y, _, _, _, m in MODS) + '</tbody></table></div>'
P.insert(0, dict(file='ophthalmic-technician-curriculum.html', hub='optom', optom=True, aud='A',
 title='Ophthalmic Technician Curriculum: 12 Modules, Practical Skills Logbook and Mock Tests', short='Ophthalmic Technician Curriculum',
 desc='A complete study curriculum for ophthalmic technicians and assistants in 12 modules: anatomy, microbiology, pharmacology, optics, refraction, instruments, diseases, squint, dispensing, OT technique, community eye health and communication, each with topics, practical skills, reading links and a mock test.',
 cards=[{"f": "Year 1", "b": ["Anatomy, microbiology, pharmacology, optics, refraction, communication"]}, {"f": "Year 2", "b": ["Instruments, diseases, squint, dispensing, OT, community"]}, {"f": "Practise", "b": ["5 mock tests (200 MCQs) plus practical and viva questions"]}],
 sources=['Topic map written for this site, aligned with common topics in Indian diploma and degree programmes in ophthalmic technology and optometry and with the IJCAHPO COA content areas',
          'IJCAHPO: Certified Ophthalmic Assistant (COA) examination content areas', 'NPCBVI (India) programme documents'],
 related=rel('ophthalmic-technician-curriculum.html'),
 body=ST + k60(['A two-year curriculum in 12 modules, matching the topics most diploma courses and recruitment exams cover.', 'Each module lists topics, practical skills to log, pages to read on this site, and a mock test.', 'Five mock tests (200 original MCQs) cover the whole curriculum.', 'Exact syllabi vary by board and university: use your own course syllabus alongside this map.']) + SERIES +
 '<p class="lead">This is a study map for ophthalmic technicians, ophthalmic assistants, refractionists and eye OT assistants. Use it to plan a diploma course year by year, to revise for a recruitment exam, or to train new staff in a clinic.</p>\n'
 '<h2 id="overview" class="grad-section">Overview</h2>' + overview + rows +
 '<h2 id="internship" class="grad-section">Internship and logbook</h2><ul><li>Rotate through OPD vision and refraction, investigations (biometry, fields, OCT), OT and sterilisation, and outreach camps.</li><li>Log each skill with the date, number done and the supervisor’s signature.</li><li>Aim for real numbers: for example, at least 100 visual acuity recordings, 50 refractions (assisted), 50 biometries, 30 fields and 30 OCT scans, and 20 cataract OT set-ups before you finish (adjust to your course rules).</li></ul>'
 '<p>Next: <a href="ophthalmic-technician-exams-india-world.html">exams for technicians in India and worldwide</a>.</p>'))

# ---------------- exams worldwide ----------------
P.insert(1, dict(file='ophthalmic-technician-exams-india-world.html', hub='optom', optom=True, aud='A',
 title='Exams and Certification for Ophthalmic Technicians and Assistants: India, USA, Canada, UK, Gulf and Australia', short='Technician Exams Worldwide',
 desc='Which exams ophthalmic technicians and assistants take in India (AIIMS CRE, state boards such as GSSSB, central health services) and abroad (IJCAHPO COA, COT, COMT and OSA in the USA and Canada; AHCS registration in the UK; SCFHS and DHA Prometric exams in the Gulf; Australia), with eligibility, format and how to prepare.',
 cards=[{"f": "India", "b": ["AIIMS CRE for central institutes; state boards (for example GSSSB Ophthalmic Assistant)"]}, {"f": "USA and Canada", "b": ["IJCAHPO COA (entry), COT, COMT; OSA for surgical assisting"]}, {"f": "Gulf", "b": ["Authority-specific Prometric exams (SCFHS, DHA and others)"]}],
 sources=['AIIMS Common Recruitment Examination notifications (aiimsexams.ac.in), 2025–2026', 'Gujarat Subordinate Service Selection Board: Ophthalmic Assistant, Class-3, Advt. No. 344/202526, and final result (October 2026)',
          'Ministry of Health and Family Welfare: Recruitment Rules for Ophthalmic Assistant/Refractionist (Group C), 2024', 'IJCAHPO: core certifications and Criteria for Certification handbook',
          'Academy for Healthcare Science (UK): Practitioner Certificate of Competence for Ophthalmic Science Practitioners', 'Saudi Commission for Health Specialties: Optometry Technician blueprint and classification exams',
          'Canadian Society of Ophthalmic Medical Personnel (CSOMP)'],
 related=rel('ophthalmic-technician-exams-india-world.html'),
 body=ST + k60(['India has no single national licensing exam for ophthalmic technicians yet; jobs are filled through recruitment exams (AIIMS CRE, state boards, central services) and hospital interviews.',
   'In the USA and Canada, IJCAHPO certification (COA, COT, COMT) is the recognised standard.', 'The UK registers ophthalmic science practitioners through the Academy for Healthcare Science; the Gulf licenses through authority-specific Prometric exams.',
   'Rules, fees and eligibility change: always confirm on the official website before applying.']) + SERIES + '''
<p class="lead">Ophthalmic technicians work all over the world, but each country recognises the profession differently. This page lists the main exams and certifications, what they need and how to prepare, so you can plan your career.</p>

<h2 id="india" class="grad-section">India</h2>
''' + T + '''<thead><tr><th>Exam or route</th><th>Posts</th><th>Typical eligibility</th><th>Format</th></tr></thead><tbody>
<tr><td><b>AIIMS Common Recruitment Examination (CRE)</b></td><td>Technical Officer Ophthalmology (Refractionist), Optometrist, Refractionist, Ophthalmic Assistant at AIIMS and other central institutes</td><td>As per the post annexure; often a B.Sc in ophthalmic techniques or optometry</td><td>Computer-based test of subject knowledge and general sections; skill test for some posts</td></tr>
<tr><td><b>State service selection boards</b> (for example Gujarat GSSSB)</td><td>Ophthalmic Assistant (Class-3) in state health departments</td><td>Degree or diploma in optometry or ophthalmic science, as per the notification</td><td>MCQ computer-based recruitment test, merit list, document verification</td></tr>
<tr><td><b>Central government hospitals and services</b></td><td>Ophthalmic Assistant / Refractionist (Group C)</td><td>Degree in optometry with experience, or diploma in optometry, as per the recruitment rules</td><td>Written test through the recruiting agency</td></tr>
<tr><td><b>ESIC, railways, defence, municipal corporations</b></td><td>Paramedical posts including ophthalmic assistant or optometrist</td><td>As per notification</td><td>CBT or written test, sometimes a skill test</td></tr>
<tr><td><b>Private and trust eye hospitals</b></td><td>Ophthalmic technician, OT technician, optometrist</td><td>Diploma or degree; hospital-trained certificates accepted by many</td><td>Interview, written test and practical demonstration</td></tr>
<tr><td><b>University and board final exams</b></td><td>Diploma or B.Sc completion</td><td>Course enrolment</td><td>Theory papers, practical and viva</td></tr>
</tbody></table></div>
<p>The National Commission for Allied and Healthcare Professions Act, 2021 will bring registration of allied eye-care professionals under national and state councils; keep certificates, internship and experience records safe for future registration.</p>
<p><b>Gujarat example:</b> the GSSSB recruited 261 Ophthalmic Assistants (Class-3) under advertisement 344/202526 through an MCQ computer-based test, with the final result published in October 2026. Watch gsssb.gujarat.gov.in and ojas.gujarat.gov.in for the next notification.</p>

<h2 id="usa" class="grad-section">USA and Canada: IJCAHPO certification</h2>
''' + T + '''<thead><tr><th>Credential</th><th>Level</th><th>Notes</th></tr></thead><tbody>
<tr><td><b>COA</b> (Certified Ophthalmic Assistant)</td><td>Entry</td><td>Computer-based multiple-choice exam at Pearson VUE centres; eligibility through an accredited programme, supervised work experience or an approved course (check the current pathways)</td></tr>
<tr><td><b>COT</b> (Certified Ophthalmic Technician)</td><td>Intermediate</td><td>Written exam plus a skill evaluation; for COAs with experience or graduates of COT programmes</td></tr>
<tr><td><b>COMT</b> (Certified Ophthalmic Medical Technologist)</td><td>Advanced</td><td>Written exam plus performance test</td></tr>
<tr><td><b>OSA</b> (Ophthalmic Surgical Assisting)</td><td>Specialty</td><td>For surgical assistants; usually requires a core certification</td></tr>
<tr><td><b>ROUB, CDOS, CRT</b></td><td>Specialty</td><td>Biometry and ultrasound, diagnostic sonography, retina technician</td></tr>
</tbody></table></div>
<p>In Canada, the Canadian Society of Ophthalmic Medical Personnel (CSOMP) encourages IJCAHPO certification, and some colleges run accredited ophthalmic medical personnel programmes. Optometric assistants in Canada have a separate voluntary credential (CCOA) from the Canadian Association of Optometrists.</p>

<h2 id="uk" class="grad-section">United Kingdom</h2>
<ul><li>There is no single national licensing exam for ophthalmic technicians. NHS roles include ophthalmic science practitioner, ophthalmic and vision science practitioner and healthcare science assistant.</li>
<li>Training is through BSc or foundation degrees in ophthalmic science and technology, degree apprenticeships (for example healthcare science, ophthalmic imaging) and level 4 apprenticeships.</li>
<li>Ophthalmic Science Practitioners can register with the Academy for Healthcare Science (AHCS); its Practitioner Certificate of Competence route asks for a relevant degree or foundation degree plus pre-registration experience, or equivalent evidence.</li>
<li>Overseas qualifications are assessed by the employer and, for registration, by the AHCS.</li></ul>

<h2 id="gulf" class="grad-section">Gulf countries</h2>
<ul><li>Each authority (Saudi SCFHS, Dubai DHA, Abu Dhabi DOH, UAE MOHAP, Qatar, Oman, Kuwait, Bahrain) licenses health professionals after primary source verification of documents and, for most categories, a computer-based Prometric exam.</li>
<li>Saudi Arabia lists an <b>Optometry Technician</b> classification exam; its published blueprint is 150 MCQs in 3 hours, covering optics, refraction, instruments, contact lenses and eye disease. The title under which an ophthalmic technician is classified depends on the degree and experience.</li>
<li>Check the exact professional title, minimum qualification and years of experience required before applying; diplomas shorter than the minimum length may be classified at a lower grade or not accepted.</li></ul>

<h2 id="aus" class="grad-section">Australia and New Zealand</h2>
<ul><li>Ophthalmic assistants and technicians are not a registered profession; most are trained on the job in ophthalmology practices, sometimes with short courses.</li>
<li>Optical dispensers can take the Certificate IV in Optical Dispensing; orthoptists and optometrists are separate registered professions with university degrees.</li></ul>

<h2 id="others" class="grad-section">Other countries</h2>
<ul><li>In parts of Africa and South Asia, <b>ophthalmic assistants</b> or <b>ophthalmic clinical officers</b> are registered with national councils after recognised training (for example Namibia keeps a register of ophthalmic assistants).</li>
<li>International eye hospitals often accept IJCAHPO certification as proof of skills.</li></ul>

<h2 id="prepare" class="grad-section">How to prepare for any of these</h2>
<ol><li>Learn the curriculum: <a href="ophthalmic-technician-curriculum.html">12-module curriculum</a>.</li>
<li>Follow the <a href="ophthalmic-technician-exam-guide.html">12-week study plan</a>.</li>
<li>Practise MCQs: mock tests <a href="ophthalmic-technician-mock-test.html">1</a>, <a href="ophthalmic-technician-mock-test-2.html">2</a>, <a href="ophthalmic-technician-mock-test-3.html">3</a>, <a href="ophthalmic-technician-mock-test-4.html">4</a> and <a href="ophthalmic-technician-mock-test-5.html">5</a>.</li>
<li>Practise skills and answers aloud: <a href="ophthalmic-technician-viva-practical.html">practical and viva questions</a>.</li>
<li>For optometry licensing exams (NBEO, OCANZ, OEBC, UK and Gulf), see <a href="optom-decoded.html">OptomDecoded</a> and the <a href="boptom-mock-test.html">B.Optom mock test</a>.</li></ol>
<div class="dr-flag"><p>Exam rules, fees, pathways and eligibility change often. This page is a guide; always confirm the current details on the official website of the exam body or recruiting authority before you apply or pay.</p></div>
'''))
