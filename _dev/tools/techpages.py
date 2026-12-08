import sys, json, html
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
ST = '<style>.grad-table td:first-child{white-space:normal}.grad-table{table-layout:auto}</style>\n'
T = '<div class="table-responsive"><table class="table table-bordered table-sm grad-table">'
def k60(items): return '<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul></div>\n'
SERIES = ('<div class="dr-note"><p><b>Ophthalmic technician and eye OT assistant series:</b> '
          '<a href="ophthalmic-technician-curriculum.html">full curriculum</a> · '
          '<a href="ophthalmic-technician-exams-india-world.html">exams in India and worldwide</a> · '
          '<a href="ophthalmic-technician-career-guide.html">career and courses</a> · '
          '<a href="ophthalmic-technician-exam-guide.html">study plan</a> · '
          'mock tests <a href="ophthalmic-technician-mock-test.html">1</a>, <a href="ophthalmic-technician-mock-test-2.html">2</a>, <a href="ophthalmic-technician-mock-test-3.html">3</a>, <a href="ophthalmic-technician-mock-test-4.html">4</a>, <a href="ophthalmic-technician-mock-test-5.html">5</a> · '
          '<a href="eye-ot-assistant-guide.html">eye OT assistant guide</a> · '
          '<a href="ophthalmic-technician-viva-practical.html">practical and viva</a></p></div>\n')
REL = [('ophthalmic-technician-curriculum.html', 'Ophthalmic technician curriculum'), ('ophthalmic-technician-exams-india-world.html', 'Technician exams in India and worldwide'), ('ophthalmic-technician-career-guide.html', 'Ophthalmic technician: career and courses'), ('ophthalmic-technician-exam-guide.html', 'Recruitment exams and study plan'),
       ('ophthalmic-technician-mock-test.html', 'Ophthalmic technician mock test'), ('eye-ot-assistant-guide.html', 'Eye OT assistant guide'), ('ophthalmic-technician-viva-practical.html', 'Practical and viva questions')]
def rel(me): return [r for r in REL if r[0] != me][:4]
P = []

# 1 ------------------------------------------------------------------
P.append(dict(file='ophthalmic-technician-career-guide.html', hub='optom', optom=True, aud='A',
 title='Ophthalmic Technician and Ophthalmic Assistant: Role, Courses, Skills and Career Paths in India and Abroad', short='Ophthalmic Technician Career Guide',
 desc='What ophthalmic technicians and assistants do, how they differ from optometrists, diploma and B.Sc courses in India, skills to master, jobs in hospitals and government, and international certification such as the IJCAHPO COA.',
 cards=[{"f": "Common Indian routes", "b": ["Diploma in Ophthalmic Technology / Ophthalmic Assistant: usually 2 years after 12th science", "B.Sc Ophthalmic Techniques or B.Optom: degree routes"]},
        {"f": "Core skills", "b": ["Visual acuity, refraction support, tonometry, biometry, perimetry, OCT, drops and dilation, patient counselling"]},
        {"f": "International certification", "b": ["IJCAHPO COA (entry), COT, COMT; OSA for surgical assisting"]}],
 sources=['National Commission for Allied and Healthcare Professions Act, 2021 (Act No. 14 of 2021), Ministry of Health and Family Welfare',
          'IJCAHPO: Certified Ophthalmic Assistant (COA) and Criteria for Certification handbook',
          'AIIMS Common Recruitment Examination (CRE) advertisements, 2025–2026: essential qualifications annexure'],
 related=rel('ophthalmic-technician-career-guide.html'),
 body=ST + k60(['Ophthalmic technicians and assistants do the tests and measurements that let the ophthalmologist diagnose and treat: vision, refraction support, eye pressure, biometry, fields, scans and OT help.',
   'In India the usual routes are a 2-year diploma after 12th science, or a degree (B.Sc Ophthalmic Techniques or B.Optom).',
   'Government posts (AIIMS, central and state hospitals) are filled through written recruitment exams; private hospitals usually interview and test practical skills.',
   'Abroad, the US-based IJCAHPO certifications (COA, COT, COMT) are the best-known credentials.']) + SERIES + '''
<p class="lead">Behind every busy eye clinic is a team of technicians who measure, test, record and reassure. Good technicians save the ophthalmologist time, make results reliable and make patients feel looked after. This guide explains the role, the courses, the skills and the career paths.</p>

<h2 id="role" class="grad-section">What does an ophthalmic technician do?</h2>
<ul><li><b>History and vision:</b> recording the complaint, medicines and allergies; distance and near visual acuity, pinhole, colour vision.</li>
<li><b>Refraction support:</b> autorefraction, lensometry (focimetry) of old glasses, retinoscopy and subjective refraction where trained and permitted.</li>
<li><b>Measurements:</b> non-contact and applanation tonometry, pachymetry, keratometry, A-scan and optical biometry, PD.</li>
<li><b>Diagnostics:</b> automated perimetry, OCT, fundus photography, topography, specular microscopy, B-scan assistance.</li>
<li><b>Drops and dilation:</b> instilling dilating and anaesthetic drops after checking for allergies and the angle as instructed; recording times.</li>
<li><b>Patient care:</b> explaining tests, counselling on drops and follow-up, guiding elderly and disabled patients.</li>
<li><b>Clinic and OT support:</b> instrument cleaning and sterilisation, minor procedure set-up, OT assistance (see the <a href="eye-ot-assistant-guide.html">eye OT assistant guide</a>).</li>
<li><b>Records:</b> accurate, legible documentation and data entry in the EMR; equipment calibration logs.</li></ul>

<h2 id="vs" class="grad-section">Technician, assistant, optometrist, OT assistant: who is who?</h2>
''' + T + '''<thead><tr><th>Role</th><th>Typical training in India</th><th>Main work</th></tr></thead><tbody>
<tr><td>Ophthalmic assistant / technician</td><td>Certificate or 2-year diploma after 10th or 12th (varies by state and board)</td><td>Vision, tonometry, dilation, basic tests, clinic and OT support under supervision</td></tr>
<tr><td>Ophthalmic technologist (B.Sc Ophthalmic Techniques)</td><td>3–4 year degree after 12th science</td><td>Advanced diagnostics (biometry, OCT, fields, angiography), refraction, supervision of juniors</td></tr>
<tr><td>Optometrist (B.Optom)</td><td>4-year degree including internship</td><td>Independent refraction, binocular vision, contact lenses, low vision, primary eye care</td></tr>
<tr><td>OT technician / OT assistant</td><td>Diploma or B.Sc in OT technology; many eye hospitals train in-house</td><td>Sterilisation, OT set-up, machine and microscope set-up, scrub or circulating role</td></tr>
</tbody></table></div>
<p>Titles differ between hospitals and states, so read the job description rather than the title. The National Commission for Allied and Healthcare Professions Act, 2021 brings allied health professions, including ophthalmic sciences, under a national regulator with professional councils; registration rules are still being put in place, so keep certificates and internship records safe.</p>

<h2 id="courses" class="grad-section">Courses in India</h2>
<ul><li><b>Diploma in Ophthalmic Technology / Ophthalmic Assistant (DOT/DOA):</b> usually 2 years after 12th science (PCB or PCM, some boards accept 10th), run by state paramedical boards, universities and eye hospitals. Includes a long hospital posting.</li>
<li><b>B.Sc Ophthalmic Techniques / Ophthalmic Technology:</b> 3 years plus internship at many universities, including AIIMS-type institutes. Many government "Technical Officer (Ophthalmology)" posts ask for this degree.</li>
<li><b>B.Optom:</b> 4 years including internship; a separate profession with a wider independent role. See <a href="boptom-mock-test.html">B.Optom mock test</a>.</li>
<li><b>Short certificate courses</b> (3–12 months) by eye hospitals and skill programmes: useful for entry-level work, but check whether they are recognised for government jobs.</li></ul>
<div class="dr-flag"><p><b>Before you pay fees:</b> check that the course is recognised by a state paramedical board or a university, that it includes real hospital training with patients, and that its certificate is accepted in the job notifications you want to apply for.</p></div>

<h2 id="skills" class="grad-section">Skills that make a technician stand out</h2>
<ol><li><b>Accurate vision recording</b> (Snellen, LogMAR, near, pinhole) and knowing when vision does not fit the complaint.</li>
<li><b>Reliable biometry:</b> the most important number for cataract surgery. Know when to repeat (axial length difference between eyes over 0.3 mm, K difference over 1 D, unusual values).</li>
<li><b>Clean, comfortable tonometry</b> and correct calibration.</li>
<li><b>Good perimetry and OCT:</b> correct patient set-up, fixation monitoring, recognising artefacts.</li>
<li><b>Infection control:</b> hand hygiene, tonometer prism disinfection, drop bottle hygiene.</li>
<li><b>Red-flag awareness:</b> sudden vision loss, painful red eye, chemical injury, flashes with curtain, new double vision: inform the doctor straight away. See the <a href="eye-symptom-checker.html">eye symptom checker</a>.</li>
<li><b>Communication</b> in the patient's language, with patience for elderly and anxious patients.</li></ol>

<h2 id="jobs" class="grad-section">Where technicians work</h2>
<ul><li>Private eye hospitals and clinics (most jobs), chains and trust hospitals.</li>
<li>Government: AIIMS and central institutes (through the AIIMS Common Recruitment Examination), state health departments, district hospitals, ESIC, railway and defence hospitals, the National Programme for Control of Blindness and Visual Impairment.</li>
<li>Diagnostic centres (OCT, fields, biometry), outreach camps and vision centres.</li>
<li>Industry: application specialists for equipment companies, clinical research coordinators.</li></ul>

<h2 id="abroad" class="grad-section">Working abroad</h2>
<ul><li><b>USA and many international clinics:</b> IJCAHPO certifications. COA (Certified Ophthalmic Assistant) is the entry level, then COT (technician) and COMT (technologist); OSA certifies ophthalmic surgical assisting. The COA is a computer-based multiple-choice exam taken at Pearson VUE centres; check the current eligibility pathways and fees on the IJCAHPO website.</li>
<li><b>UK:</b> ophthalmic technician and ophthalmic science practitioner roles in the NHS, often through apprenticeships or degrees; overseas qualifications are assessed by the employer.</li>
<li><b>Gulf countries:</b> licensing through the health authority of each country, usually with document verification and sometimes an exam.</li></ul>
<p>Next: <a href="ophthalmic-technician-exam-guide.html">recruitment exams and a 12-week study plan</a>.</p>
'''))

# 2 ------------------------------------------------------------------
P.append(dict(file='ophthalmic-technician-exam-guide.html', hub='optom', optom=True, aud='A',
 title='Ophthalmic Technician and Refractionist Recruitment Exams: AIIMS CRE, State Posts, Syllabus and a 12-Week Study Plan', short='Ophthalmic Technician Exam Guide',
 desc='How to prepare for ophthalmic technician, refractionist and ophthalmic assistant recruitment exams in India (AIIMS CRE, state and central posts) and private hospital interviews: syllabus by topic, high-yield facts, a 12-week plan and exam-day tips.',
 cards=[{"f": "AIIMS CRE", "b": ["Common Recruitment Examination for Group B and C posts at AIIMS and other central institutes", "Ophthalmology posts: Technical Officer (Refractionist), Optometrist, Ophthalmic Assistant (titles vary)"]},
        {"f": "High-yield topics", "b": ["Optics and refraction, anatomy, instruments, tonometry, biometry, perimetry, common diseases, drugs, sterilisation"]},
        {"f": "Always", "b": ["Read the current notification for pattern, negative marking and qualification"]}],
 sources=['All India Institute of Medical Sciences: Common Recruitment Examination (CRE) notifications and syllabus annexures, 2025–2026 (aiimsexams.ac.in)',
          'AIIMS Raipur: syllabus for Technical Officer Ophthalmology (Refractionist), 2017 recruitment scheme',
          'Khurana AK. Comprehensive Ophthalmology; Elkington AR et al. Clinical Optics (topic checklists only)'],
 related=rel('ophthalmic-technician-exam-guide.html'),
 body=ST + k60(['Government ophthalmology technician posts are filled through written computer-based exams; AIIMS and other central institutes use the Common Recruitment Examination (CRE).',
   'Most questions are on optics and refraction, anatomy and physiology, instruments and investigations, common eye diseases, eye drugs and sterilisation, plus general aptitude.',
   'Patterns, negative marking and qualifications change: always read the current official notification.',
   'Use the 12-week plan below and finish with timed mock tests.']) + SERIES + '''
<p class="lead">Whether you are applying to AIIMS, a state health department or a large private eye hospital, the knowledge tested is much the same. This page gives you a syllabus map, a realistic study plan and exam-day tips.</p>

<h2 id="exams" class="grad-section">Which exams and selections?</h2>
''' + T + '''<thead><tr><th>Employer</th><th>How they select</th><th>Notes</th></tr></thead><tbody>
<tr><td>AIIMS and other central institutes</td><td>Common Recruitment Examination (CRE): computer-based test, sometimes followed by a skill test</td><td>Ophthalmology posts appear under titles such as Technical Officer Ophthalmology (Refractionist), Optometrist, Refractionist or Ophthalmic Assistant. Essential qualification is usually a B.Sc in ophthalmic techniques or optometry (or as stated in the annexure).</td></tr>
<tr><td>State health departments and medical colleges</td><td>State recruitment board or service selection board written test, sometimes with a practical</td><td>Post names include Ophthalmic Assistant, Refractionist and Optometrist; many ask for state paramedical registration.</td></tr>
<tr><td>ESIC, railways, defence hospitals</td><td>Their own notifications and CBTs</td><td>Watch for "paramedical" categories in the notification.</td></tr>
<tr><td>Private eye hospitals</td><td>Interview, written test and practical demonstration</td><td>Expect to record vision, use the autorefractor, NCT and biometer, and explain a test to a patient.</td></tr>
</tbody></table></div>
<div class="dr-flag"><p>Pattern, number of questions, negative marking, age limits and qualifications change from notification to notification. Use this page to prepare, but follow only the current official notification for rules.</p></div>

<h2 id="syllabus" class="grad-section">Syllabus map (what to study)</h2>
''' + T + '''<thead><tr><th>Area</th><th>High-yield topics</th></tr></thead><tbody>
<tr><td>Anatomy and physiology of the eye</td><td>Layers of the eye, cornea and its layers, lens, angle structures and aqueous outflow, retina layers and macula, optic nerve and visual pathway, extraocular muscles and nerves, lacrimal system, pupil pathways, accommodation, tear film</td></tr>
<tr><td>Optics and refraction</td><td>Lenses and prisms, prism dioptre and Prentice's rule, vergence, myopia, hypermetropia, astigmatism types, presbyopia and add, transposition, retinoscopy principle and working distance, cycloplegics, Jackson cross cylinder, duochrome, lensometry, spherical equivalent, magnification, aphakia</td></tr>
<tr><td>Visual acuity and colour</td><td>Snellen and LogMAR, 6/6 and 20/20, near charts, pinhole, contrast sensitivity, Ishihara, testing children and illiterate patients</td></tr>
<tr><td>Instruments and investigations</td><td>Slit lamp and illuminations, direct and indirect ophthalmoscope, tonometers (Goldmann, NCT, Schiotz, rebound), keratometer, A-scan and optical biometry, SRK/T and newer formulae (concept), perimetry (HFA strategies, reliability indices), OCT, fundus camera, FFA, B-scan, pachymetry, topography, specular microscopy</td></tr>
<tr><td>Common diseases</td><td>Cataract types, glaucoma types and acute angle closure, conjunctivitis, keratitis and corneal ulcer, uveitis signs, diabetic and hypertensive retinopathy, retinal detachment warning signs, AMD, squint and amblyopia, chalazion and stye, dry eye, pterygium, ocular injuries and chemical burns</td></tr>
<tr><td>Eye drugs</td><td>Mydriatics and cycloplegics (tropicamide, phenylephrine, cyclopentolate, atropine and their durations), topical anaesthetics, glaucoma drugs by class, steroids and their risks, antibiotics, antifungals, lubricants, fluorescein and other dyes</td></tr>
<tr><td>Contact lenses and low vision</td><td>Soft vs RGP, hygiene, complications; low vision aids, magnifiers, legal blindness and visual impairment categories</td></tr>
<tr><td>Community eye health</td><td>Leading causes of blindness in India, NPCBVI, vision centres, school screening, eye donation and eye banking</td></tr>
<tr><td>OT and infection control</td><td>Sterilisation methods (autoclave, ETO, plasma), cleaning of phaco handpieces, OT asepsis, biomedical waste colour codes, hand hygiene; see the <a href="eye-ot-assistant-guide.html">eye OT assistant guide</a></td></tr>
<tr><td>General section</td><td>Aptitude, reasoning, general awareness, English, basic computer knowledge (as listed in the notification)</td></tr>
</tbody></table></div>

<h2 id="plan" class="grad-section">12-week study plan</h2>
''' + T + '''<thead><tr><th>Weeks</th><th>Focus</th><th>Daily target</th></tr></thead><tbody>
<tr><td>1–2</td><td>Anatomy and physiology; visual pathway and pupils</td><td>One topic, make one-page notes and draw the diagram</td></tr>
<tr><td>3–4</td><td>Optics and refraction; transposition, prism, retinoscopy numericals</td><td>20 numerical questions a day</td></tr>
<tr><td>5–6</td><td>Instruments and investigations; biometry and perimetry in depth</td><td>Practise on real machines at your workplace; note settings and artefacts</td></tr>
<tr><td>7–8</td><td>Diseases: cataract, glaucoma, cornea, retina, uvea, squint, injuries</td><td>One disease group a day; signs, tests and emergencies</td></tr>
<tr><td>9</td><td>Drugs, dyes, contact lenses, low vision</td><td>Drug tables by class and side effect</td></tr>
<tr><td>10</td><td>Community eye health, sterilisation, OT, waste management</td><td>Lists and colour codes; programme names</td></tr>
<tr><td>11</td><td>General section and revision of weak areas</td><td>30 aptitude questions a day</td></tr>
<tr><td>12</td><td>Timed mock tests and analysis</td><td>One full mock every two days; review every wrong answer</td></tr>
</tbody></table></div>

<h2 id="tips" class="grad-section">Exam-day and interview tips</h2>
<ul><li>If there is negative marking, do not guess wildly: eliminate two options first.</li>
<li>Do numericals (transposition, prism, add, axial length) with care; a sign error is the commonest mistake.</li>
<li>In practical tests, greet the patient, explain the test, maintain hygiene and record results clearly; examiners notice manners as much as speed.</li>
<li>In interviews, describe your hands-on experience with specific machines and the numbers of tests you have done.</li>
<li>Carry certificates, internship records and registration documents in order.</li></ul>
<p>Now try the <a href="ophthalmic-technician-mock-test.html">40-question mock test</a> and the <a href="ophthalmic-technician-viva-practical.html">practical and viva questions</a>.</p>
'''))

# 3 mock test -------------------------------------------------------
Q = [
 ("The refractive power of the cornea is about:", ["+16 D", "+43 D", "+60 D", "+20 D"], 1, "The cornea provides about two-thirds of the eye's total power of about +60 D, roughly +43 D."),
 ("Aqueous humour is produced by the:", ["Trabecular meshwork", "Ciliary epithelium (non-pigmented)", "Iris stroma", "Choroid"], 1, "The non-pigmented ciliary epithelium of the ciliary processes secretes aqueous."),
 ("The commonest cause of blindness in India is:", ["Glaucoma", "Cataract", "Diabetic retinopathy", "Corneal blindness"], 1, "Cataract remains the leading cause of blindness in national surveys."),
 ("Transpose −1.00 / +2.00 × 90 into minus cylinder form:", ["+1.00 / −2.00 × 180", "+1.00 / −2.00 × 90", "−3.00 / −2.00 × 180", "+2.00 / −1.00 × 180"], 0, "Add the cylinder to the sphere (−1 + 2 = +1), change the cylinder sign, and rotate the axis by 90°."),
 ("Prentice's rule: a 4 D lens decentred by 5 mm produces:", ["0.8 prism D", "2 prism D", "20 prism D", "1.25 prism D"], 1, "Prism (Δ) = decentration in cm × power: 0.5 × 4 = 2Δ."),
 ("6/60 vision is equivalent to:", ["20/60", "20/200", "20/400", "20/100"], 1, "6/60 equals 20/200 (decimal 0.1)."),
 ("The pinhole test improving vision suggests:", ["Optic nerve disease", "Refractive error", "Amblyopia", "Macular disease"], 1, "A pinhole reduces blur from refractive error; little improvement suggests another cause."),
 ("The red–green duochrome test is based on:", ["Diffraction", "Chromatic aberration", "Spherical aberration", "Polarisation"], 1, "Red light focuses behind green light because of chromatic aberration, so the balance shows over- or under-correction."),
 ("In retinoscopy at 66 cm, the working distance correction is:", ["−0.66 D", "−1.50 D", "−1.00 D", "−2.00 D"], 1, "1 ÷ 0.66 m ≈ 1.50 D, subtracted from the gross retinoscopy result."),
 ("Goldmann applanation tonometry measures pressure by flattening a corneal area of diameter:", ["1.06 mm", "3.06 mm", "5 mm", "7 mm"], 1, "At 3.06 mm, corneal rigidity and tear-film attraction roughly cancel out."),
 ("A thin cornea causes Goldmann IOP readings to be:", ["Overestimated", "Underestimated", "Unchanged", "Unmeasurable"], 1, "Thin corneas are easier to flatten, so pressure reads falsely low."),
 ("In A-scan biometry, an error of 1 mm in axial length causes an IOL power error of about:", ["0.5 D", "1 D", "2.5–3 D", "5 D"], 2, "Roughly 2.5–3 D per mm, which is why biometry must be meticulous."),
 ("Biometry should be repeated if axial lengths of the two eyes differ by more than:", ["0.1 mm", "0.3 mm", "1 mm", "2 mm"], 1, "A difference over 0.3 mm (without a known reason) needs re-measurement."),
 ("The fluorescein filter used with Goldmann tonometry is:", ["Red-free", "Cobalt blue", "Yellow", "Neutral density"], 1, "Cobalt blue light makes the fluorescein mires glow."),
 ("In Humphrey perimetry, a fixation-loss rate above about this value makes the test unreliable:", ["5%", "20%", "50%", "80%"], 1, "More than about 20% fixation losses suggests unreliable fixation."),
 ("The 24-2 Humphrey programme tests points within:", ["10° of fixation", "24° of fixation", "30° of fixation", "60° of fixation"], 1, "24-2 tests points within 24° (with nasal points to 30°)."),
 ("Which drug produces the longest-lasting cycloplegia?", ["Tropicamide", "Cyclopentolate", "Atropine", "Phenylephrine"], 2, "Atropine's effect lasts 1–2 weeks; tropicamide a few hours."),
 ("Phenylephrine dilates the pupil by acting on the:", ["Sphincter pupillae", "Dilator pupillae", "Ciliary muscle", "Trabecular meshwork"], 1, "It is an alpha-agonist stimulating the dilator muscle; it does not cause cycloplegia."),
 ("Before dilating an elderly patient's pupils, the technician should check for:", ["Colour vision", "A shallow anterior chamber", "Contrast sensitivity", "Stereopsis"], 1, "A shallow chamber (narrow angle) carries a risk of angle closure; inform the doctor."),
 ("A patient with a chemical splash in the eye should first:", ["Be sent for slit-lamp examination", "Have immediate copious irrigation", "Have an antibiotic drop", "Have the eye patched"], 1, "Immediate irrigation for at least 15–20 minutes is the most important step."),
 ("Sudden flashes with a curtain over vision suggests:", ["Cataract", "Retinal detachment", "Dry eye", "Presbyopia"], 1, "This is a same-day emergency."),
 ("Which glaucoma drug class should be avoided in asthma?", ["Prostaglandin analogues", "Beta-blockers", "Carbonic anhydrase inhibitors", "Alpha-agonists"], 1, "Topical beta-blockers such as timolol can cause bronchospasm."),
 ("The cap colour of prostaglandin analogue bottles in the AAO colour code is:", ["Yellow", "Teal (turquoise)", "Red", "Pink"], 1, "Yellow is for beta-blockers, red for mydriatics, pink for steroids."),
 ("Long-term topical steroid use can cause:", ["Raised IOP and cataract", "Myopia only", "Night blindness", "Ptosis only"], 0, "Steroid response glaucoma and posterior subcapsular cataract."),
 ("Ishihara plates mainly test:", ["Blue–yellow defects", "Red–green defects", "Contrast", "Stereopsis"], 1, "Ishihara screens red–green (protan and deutan) defects."),
 ("The near point of accommodation increases (recedes) with age because of:", ["Corneal flattening", "Loss of lens elasticity", "Retinal ageing", "Pupil enlargement"], 1, "Presbyopia results from the lens becoming less elastic."),
 ("The keratometer measures:", ["Corneal thickness", "Anterior corneal curvature", "Axial length", "Endothelial count"], 1, "Keratometry gives the corneal curvature (K readings) used in IOL calculation."),
 ("Specular microscopy is used to assess the:", ["Corneal endothelium", "Lens", "Retina", "Vitreous"], 0, "It counts and photographs endothelial cells."),
 ("OCT is based on:", ["Ultrasound", "Low-coherence interferometry with light", "X-rays", "Magnetic resonance"], 1, "OCT uses light interferometry, giving micrometre-level images."),
 ("Fluorescein angiography carries a small risk of:", ["Hair loss", "Allergic reactions including anaphylaxis", "Cataract", "Myopia"], 1, "Nausea is common; serious allergy is rare but resuscitation equipment must be ready."),
 ("The standard autoclave cycle for wrapped instruments is commonly:", ["121 °C for about 15–30 minutes or 134 °C for a few minutes", "60 °C for 1 hour", "100 °C for 5 minutes", "200 °C for 1 minute"], 0, "Exact times depend on the machine and load; follow the manufacturer's validated cycle."),
 ("Biomedical waste: used sharps and needles go in the:", ["Yellow bag", "White puncture-proof container", "Black bag", "Red bag"], 1, "India's BMW rules use a white (translucent) puncture-proof container for sharps."),
 ("Contaminated recyclable plastic waste such as tubing and gloves goes in the:", ["Red bag", "Yellow bag", "Black bag", "Blue box"], 0, "Red is for contaminated recyclable plastics; yellow for anatomical and soiled waste; blue for glassware."),
 ("A tonometer prism should be disinfected between patients mainly to prevent:", ["Corneal abrasion", "Spread of adenovirus and other infections", "Calibration drift", "Fogging"], 1, "Adenoviral conjunctivitis spreads easily through instruments."),
 ("An adult with a sudden painful red eye, haloes and vomiting most likely has:", ["Conjunctivitis", "Acute angle-closure glaucoma", "Subconjunctival haemorrhage", "Dry eye"], 1, "An ophthalmic emergency; inform the doctor immediately."),
 ("Amblyopia is best treated:", ["After 20 years of age", "In early childhood", "Only with surgery", "Only with eye exercises"], 1, "Treatment works best while the visual system is developing."),
 ("A child's glasses prescription is most accurate when refraction is done:", ["Without drops", "With cycloplegic drops", "After eye exercises", "Only with autorefractor"], 1, "Children accommodate strongly; cycloplegia reveals the true error."),
 ("The blind spot on a visual field corresponds to the:", ["Macula", "Optic disc", "Ora serrata", "Fovea"], 1, "The optic disc has no photoreceptors."),
 ("For legal purposes in India, blindness is currently defined (NPCBVI, 2017) as presenting visual acuity worse than:", ["6/18", "3/60", "6/60", "1/60"], 1, "India revised its definition to below 3/60 in the better eye (in line with WHO)."),
 ("A patient with diabetes should have a dilated retinal check:", ["Only when vision drops", "At least once a year", "Every 5 years", "Only during pregnancy"], 1, "Retinopathy is silent in early stages; yearly checks find it in time."),
]
import random
def render(Q, seed):
    rnd = random.Random(seed); out = ''
    for n, (q, opts, a, ex) in enumerate(Q, 1):
        idx = list(range(len(opts))); rnd.shuffle(idx)
        opts2 = [opts[i] for i in idx]; a2 = idx.index(a)
        o = ''.join(f'<label class="d-block"><input type="radio" name="q{n}" value="{i}"> {html.escape(op, quote=False)}</label>' for i, op in enumerate(opts2))
        out += f'<div class="tq dr-note" data-a="{a2}" style="padding:12px 14px"><p class="mb-2"><b>{n}.</b> {html.escape(q, quote=False)}</p>{o}<details class="mt-2"><summary>Show answer</summary><p class="mb-0"><b>Answer: {html.escape(opts[a], quote=False)}.</b> {html.escape(ex, quote=False)}</p></details></div>\n'
    return out
qs = render(Q, 1)
for n, (q, opts, a, ex) in []:
    o = ''.join(f'<label class="d-block"><input type="radio" name="q{n}" value="{i}"> {html.escape(op, quote=False)}</label>' for i, op in enumerate(opts))
    qs += f'<div class="tq dr-note" data-a="{a}" style="padding:12px 14px"><p class="mb-2"><b>{n}.</b> {html.escape(q, quote=False)}</p>{o}<details class="mt-2"><summary>Show answer</summary><p class="mb-0"><b>Answer: {html.escape(opts[a], quote=False)}.</b> {html.escape(ex, quote=False)}</p></details></div>\n'
MOCKJS = '''<p><button type="button" id="tq-go" class="btn btn-primary">Check my score</button> <button type="button" id="tq-reset" class="btn btn-light">Start again</button></p><div id="tq-out" aria-live="polite"></div>
<script>(function(){var g=document.getElementById('tq-go'),o=document.getElementById('tq-out');g.addEventListener('click',function(){var s=0,t=0,u=0;document.querySelectorAll('.tq').forEach(function(q){t++;var a=q.getAttribute('data-a'),c=q.querySelector('input:checked');q.style.borderLeft='';if(!c){u++;return;}if(c.value===a){s++;q.style.borderLeft='5px solid #2e7d32';}else{q.style.borderLeft='5px solid #c62828';}});o.innerHTML='<div class="dr-note"><p class="mb-0"><b>Score: '+s+' / '+t+'</b>'+(u?' ('+u+' not answered)':'')+'. Open "Show answer" under each red question to see why.</p></div>';o.scrollIntoView({behavior:'smooth',block:'center'});});document.getElementById('tq-reset').addEventListener('click',function(){document.querySelectorAll('.tq input').forEach(function(i){i.checked=false;});document.querySelectorAll('.tq').forEach(function(q){q.style.borderLeft='';});o.innerHTML='';});})();</script>'''
P.append(dict(file='ophthalmic-technician-mock-test.html', hub='optom', optom=True, aud='A',
 title='Ophthalmic Technician Mock Test 1 (Mixed): 40 MCQs with Answers', short='Technician Mock Test 1',
 desc='Free 40-question mock test for ophthalmic technician, ophthalmic assistant and refractionist exams and interviews: optics and refraction, tonometry, biometry, perimetry, eye drugs, common diseases, sterilisation and biomedical waste, with explanations.',
 cards=[{"f": "Transposition", "b": ["Add cyl to sphere, change cyl sign, rotate axis 90°"]}, {"f": "Prentice's rule", "b": ["Prism (Δ) = decentration (cm) × lens power (D)"]}, {"f": "Biometry", "b": ["1 mm axial length error ≈ 2.5–3 D IOL error"]}],
 sources=['Original questions written for this site; facts checked against standard ophthalmology and optics texts',
          'Bio-Medical Waste Management Rules, 2016 (India), and amendments: colour coding',
          'NPCBVI: revised definition of blindness, 2017'],
 related=rel('ophthalmic-technician-mock-test.html'),
 body=ST + k60(['40 original questions in the style of technician and refractionist recruitment exams.', 'Choose your answers, then press "Check my score": correct answers turn green, wrong ones red.', 'Open "Show answer" for the explanation.', 'Aim for 30 or more before your exam.']) + SERIES +
 '<p class="lead">Set a timer for 40 minutes and answer every question before checking. The questions are original and cover the topics most often tested.</p>\n' + qs + MOCKJS +
 '<p class="mt-3">More practice: <a href="boptom-mock-test.html">B.Optom mock test</a> · <a href="ophthalmic-technician-viva-practical.html">practical and viva questions</a> · <a href="aaocolorcodes.html">eye drop cap colour codes</a>.</p>'))

# 4 OT assistant -----------------------------------------------------
P.append(dict(file='eye-ot-assistant-guide.html', hub='optom', optom=True, aud='A',
 title='Eye OT Assistant and Ophthalmic Scrub Technician Guide: Sterilisation, Set-Up, Phaco Machine, Microscope and Safety', short='Eye OT Assistant Guide',
 desc='A practical guide for eye operation theatre assistants and scrub technicians: OT asepsis, cleaning and sterilising ophthalmic instruments and phaco handpieces, TASS prevention, phaco machine and microscope set-up, IOL checks, the surgical safety checklist, emergencies and biomedical waste.',
 cards=[{"f": "Never skip", "b": ["Right patient, right eye, right IOL: read the power aloud at time-out"]}, {"f": "TASS prevention", "b": ["Rinse instruments well with sterile water; no detergent or residue in cannulas"]}, {"f": "Sharps", "b": ["White puncture-proof container; never recap by hand"]}],
 sources=['ASCRS/AAO. Recommended practices for cleaning and sterilizing intraocular surgical instruments (2018 update)',
          'WHO Surgical Safety Checklist (2009) and its ophthalmic adaptations',
          'Bio-Medical Waste Management Rules, 2016 (India)',
          'Mamalis N et al. Toxic anterior segment syndrome. J Cataract Refract Surg 2006'],
 related=rel('eye-ot-assistant-guide.html'),
 body=ST + k60(['Eye surgery is short but unforgiving: one contaminated instrument or wrong lens can cost an eye.', 'Your three jobs: keep everything sterile, have everything ready before it is asked for, and keep the patient safe and calm.',
   'Clean ophthalmic instruments promptly and rinse cannulas thoroughly to prevent TASS (toxic anterior segment syndrome).', 'Use the surgical safety checklist for every case, including the IOL power read aloud.']) + SERIES + '''
<p class="lead">The eye operation theatre runs on teamwork. Surgeons can operate quickly and safely only when the OT assistant has prepared the room, instruments, machines and patient well. This guide covers the essentials for new OT assistants and scrub technicians.</p>

<h2 id="zones" class="grad-section">OT discipline and asepsis</h2>
<ul><li>Respect the zones: unrestricted (changing, reception), semi-restricted (corridors, sterile store) and restricted (operating room). OT dress, cap and mask in restricted areas.</li>
<li>Hand hygiene at the five moments; surgical scrub before gowning (for example 3–5 minutes with an approved scrub, or an alcohol-based surgical rub as per policy).</li>
<li>Keep doors closed and movement minimal; every opening disturbs air flow.</li>
<li>Check sterile packs for intact wrapping, dry packs, indicator change and expiry before opening.</li>
<li>Clean surfaces between cases and do a terminal clean at the end of the day.</li></ul>

<h2 id="instruments" class="grad-section">Instrument care and sterilisation</h2>
<ol><li><b>Point of use:</b> wipe blood and viscoelastic off instruments with sterile water during and immediately after the case; do not let material dry.</li>
<li><b>Flush cannulas and handpieces</b> (phaco, I/A, irrigation cannulas) with sterile water straight after surgery as per the manufacturer's instructions, then with air.</li>
<li><b>Clean:</b> use enzymatic detergent only if the manufacturer allows, followed by thorough rinsing with sterile or deionised water. Residue of detergent or denatured viscoelastic is a known cause of <b>TASS</b>.</li>
<li><b>Inspect</b> under magnification: bent tips, damaged blades, rust or residue.</li>
<li><b>Sterilise</b> by the validated method: steam autoclave for most metal instruments; low-temperature methods (ethylene oxide or hydrogen peroxide plasma) for heat-sensitive items. "Flash" (immediate-use) sterilisation should not be the routine.</li>
<li><b>Record</b> every load: chemical indicators each pack, Bowie-Dick test for pre-vacuum autoclaves daily, biological indicators as per policy, and load numbers traceable to patients.</li>
<li>Single-use items (blades, cannulas marked single use, IOL injectors) are never reprocessed.</li></ol>

<h2 id="setup" class="grad-section">Setting up for cataract surgery</h2>
<ul><li><b>Phaco machine:</b> switch on and self-test, correct pack and tubing, prime and tune the handpiece, check irrigation bottle height or pressure settings as the surgeon prefers, foot pedal position and cable away from feet.</li>
<li><b>Microscope:</b> clean optics, balance, focus and zoom centred, foot pedal working, bulb spare available, eyepieces set for the surgeon.</li>
<li><b>Trolley:</b> speculum, blades (keratome, side-port), viscoelastic, trypan blue if planned, cystitome or forceps, chopper, I/A, IOL and injector, BSS, intracameral antibiotic if used (exact dilution as per protocol, labelled).</li>
<li><b>Patient:</b> identity, consent, correct eye marked, allergy and blood thinner check, pupil dilated, anaesthesia as planned, position comfortable with the head stable, drape with lashes tucked away.</li></ul>

<h2 id="checklist" class="grad-section">Safety checklist: the moments that matter</h2>
''' + T + '''<thead><tr><th>Moment</th><th>What the team confirms</th></tr></thead><tbody>
<tr><td>Before anaesthesia (sign in)</td><td>Patient identity, procedure, <b>eye marked</b>, consent, allergies, anticoagulants, diabetes, any previous refractive surgery</td></tr>
<tr><td>Before incision (time out)</td><td>Correct patient and eye; <b>IOL model and power read aloud and matched to the biometry sheet</b>; a backup IOL available; equipment working</td></tr>
<tr><td>Before leaving (sign out)</td><td>Procedure recorded, IOL sticker on records, instruments and sharps counted, specimens labelled, post-op drops and instructions given</td></tr>
</tbody></table></div>

<h2 id="emerg" class="grad-section">Emergencies to be ready for</h2>
<ul><li><b>Vasovagal faint</b> or anxiety: talk to the patient, monitor pulse and oxygen, inform the anaesthetist or surgeon.</li>
<li><b>Allergic reaction</b> (including to fluorescein or drugs): resuscitation trolley and adrenaline ready and checked daily.</li>
<li><b>Posterior capsule rupture:</b> be ready with anterior vitrectomy settings and cutter, triamcinolone if used, a 3-piece IOL or AC IOL as the surgeon decides.</li>
<li><b>Power failure:</b> know where the backup and the manual instruments are.</li>
<li><b>Sharps injury:</b> wash with soap and water, report immediately and follow the post-exposure protocol.</li></ul>

<h2 id="waste" class="grad-section">Biomedical waste (India)</h2>
''' + T + '''<thead><tr><th>Container</th><th>What goes in</th></tr></thead><tbody>
<tr><td>Yellow bag</td><td>Soiled dressings, cotton, swabs and drapes contaminated with blood or body fluids; anatomical waste; discarded medicines</td></tr>
<tr><td>Red bag</td><td>Contaminated recyclable plastics: tubing, gloves, syringes without needles, IV sets</td></tr>
<tr><td>White puncture-proof container</td><td>Needles, blades, scalpels and other sharps</td></tr>
<tr><td>Blue box or container</td><td>Glassware and metallic implants</td></tr>
</tbody></table></div>
<p>Follow your hospital's policy and the current Bio-Medical Waste Management Rules. Next: <a href="ophthalmic-technician-viva-practical.html">practical and viva questions</a>.</p>
'''))

# 5 viva -------------------------------------------------------------
V = [("Visual acuity", [("How do you record vision of a patient who cannot read letters?", "Use the E chart or Landolt C, picture charts for children; if below 1/60, record counting fingers at a distance, hand movements, perception of light with projection."),
                         ("What does 6/18 mean?", "The patient sees at 6 metres what a normal eye sees at 18 metres."),
                         ("Why test with pinhole?", "If vision improves with pinhole, a refractive error is likely; if not, look for other causes such as cataract, macular or optic nerve disease.")]),
     ("Refraction and lenses", [("How do you neutralise a lens by hand?", "Move a lens over a cross: against motion means a plus lens, with motion a minus lens; neutralise with trial lenses until no motion. Rotate to detect a cylinder."),
                                ("What is the use of the Jackson cross cylinder?", "To refine the axis and power of the cylinder during subjective refraction."),
                                ("What is the PD and how do you measure it?", "Distance between the centres of the pupils, measured with a PD ruler or pupillometer, for distance and near.")]),
     ("Tonometry", [("Describe Goldmann applanation tonometry.", "Anaesthetic and fluorescein drop, cobalt blue light, prism at 0° (or aligned for astigmatism), adjust until the inner edges of the two semicircles just touch; reading in mmHg = dial × 10."),
                    ("How do you disinfect the tonometer prism?", "Follow the manufacturer: commonly wiping and soaking in an approved disinfectant (for example dilute sodium hypochlorite or hydrogen peroxide) followed by thorough rinsing and drying, or use disposable prisms."),
                    ("When is NCT reading unreliable?", "Corneal scarring or oedema, irregular cornea, poor fixation, squeezing; confirm high or unexpected readings with Goldmann.")]),
     ("Biometry", [("What do you need for IOL power calculation?", "Axial length, keratometry (K1, K2), often anterior chamber depth, lens thickness and white-to-white with optical biometers, the IOL A-constant and the formula."),
                   ("When do you repeat biometry?", "Axial length under 22 mm or over 25 mm, a difference over 0.3 mm between eyes, K difference over 1 D between eyes, or values that do not fit the refraction."),
                   ("Immersion or contact A-scan: which is better?", "Immersion, because contact technique can compress the cornea and give a falsely short axial length.")]),
     ("Perimetry and OCT", [("What are the reliability indices on a Humphrey field?", "Fixation losses, false positives and false negatives; high values make the test unreliable."),
                            ("How do you set up a patient for perimetry?", "Correct near correction for the test distance, occlude the other eye, comfortable chin and forehead position, explain the test, monitor fixation."),
                            ("Name common OCT artefacts.", "Poor signal strength, decentration, segmentation errors, blink and motion artefacts, media opacity.")]),
     ("Drugs and dilation", [("Which drops are used for dilation?", "Tropicamide 1% (often with phenylephrine 2.5%); cyclopentolate or atropine for cycloplegic refraction in children."),
                             ("What precautions do you take before dilating?", "Check the anterior chamber depth or angle as instructed, allergy history, ask about driving, avoid strong phenylephrine in infants and in severe heart disease."),
                             ("Name the AAO cap colours.", "Red: mydriatics and cycloplegics; pink: steroids; yellow: beta-blockers; teal: prostaglandins; purple: alpha-agonists; orange: carbonic anhydrase inhibitors; grey: NSAIDs; tan: anti-infectives.")]),
     ("Sterilisation and OT", [("What is TASS and how is it prevented?", "Toxic anterior segment syndrome: sterile inflammation within 12–48 hours after surgery from toxic substances; prevent by proper rinsing of instruments, correct drug dilutions and avoiding detergent residue."),
                               ("What is the Bowie-Dick test?", "A daily test of air removal and steam penetration in pre-vacuum autoclaves."),
                               ("What is the purpose of the time-out?", "To confirm the right patient, procedure, eye and implant before the incision.")])]
vb = ''
for sec, items in V:
    vb += f'<h2 class="grad-section">{sec}</h2>\n'
    for q, a in items:
        vb += f'<details class="fest-faq"><summary>{html.escape(q, quote=False)}</summary><p>{html.escape(a, quote=False)}</p></details>\n'
P.append(dict(file='ophthalmic-technician-viva-practical.html', hub='optom', optom=True, aud='A',
 title='Ophthalmic Technician Practical and Viva Questions: Vision, Refraction, Tonometry, Biometry, Fields, Drugs and OT', short='Technician Practical and Viva',
 desc='Common practical stations and viva questions for ophthalmic technician, assistant and refractionist exams and interviews, with model answers: visual acuity, lens neutralisation, Goldmann tonometry, biometry, perimetry, OCT, dilation and OT sterilisation.',
 cards=[{"f": "Goldmann reading", "b": ["Inner edges of the mires just touch; dial × 10 = mmHg"]}, {"f": "Repeat biometry if", "b": ["AL < 22 or > 25 mm, inter-eye AL difference > 0.3 mm, K difference > 1 D"]}, {"f": "Practical tip", "b": ["Greet, explain, keep hygiene, record clearly"]}],
 sources=['Original questions and answers written for this site', 'Manufacturer instructions for tonometers and biometers (concepts)', 'ASCRS/AAO recommended practices for cleaning and sterilizing intraocular instruments'],
 related=rel('ophthalmic-technician-viva-practical.html'),
 body=ST + k60(['Practical exams test what you do, how safely you do it and how you treat the patient.', 'Tap a question to open the model answer.', 'Practise each station on real equipment under supervision.']) + SERIES +
 '<p class="lead">These are the questions examiners and interviewers ask most often. Read the answer, then practise saying it aloud in your own words.</p>\n' + vb +
 '<h2 class="grad-section">How a practical station is marked</h2><ul><li>Introduces self, confirms identity, explains the test and gains consent.</li><li>Hand hygiene and instrument hygiene.</li><li>Correct set-up and technique.</li><li>Correct reading, recording and interpretation.</li><li>Recognises red flags and informs the doctor.</li><li>Thanks the patient and tidies the station.</li></ul>'))

exec(open('/home/claude/tools/techpages_add.py', encoding='utf-8').read())

if __name__ == '__main__':
    TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
    for p in P: G.build('/home/claude/site/sad website copy 12', p, TPL)
