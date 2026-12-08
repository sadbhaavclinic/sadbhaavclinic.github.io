from ortho_a import tb
M = []

M.append(dict(n=6, slug='front-office-patient-flow-telephone', title='Front Office, Patient Flow and Telephone Triage',
 crno='Clinic operations: appointments, registration, queue management, telephone handling and red-flag escalation, billing',
 k60=['Correct registration (two identifiers, phone, address) prevents record mix-ups and lost follow-up.', 'Plan appointment slots by visit type (new, follow-up, dilation, tests, injections, post-op) to reduce waiting.',
      'On the phone, ask about red flags and escalate immediately; document advice given.', 'Explain waiting times honestly; keep patients informed; prioritise urgent cases.'],
 body='''
<h2 class="grad-section">Registration</h2>
<ul><li>Name, date of birth/age, gender, phone (verified), address, ID if needed, insurance details, referral source.</li><li>Check for an existing record to avoid duplicates.</li><li>Collect previous reports, glasses and medicines list.</li></ul>
<h2 class="grad-section">Appointments and flow</h2>
''' + tb(['Visit type', 'Planning tip'], [['New patient', 'Longer slot; history, vision, tests, dilation'], ['Post-operative day 1', 'Morning slots; quick flow'], ['Dilation patients', 'Start drops early; seat in a waiting area; warn about driving'], ['Injection clinic', 'Scheduled sessions; pre-checks; consent'], ['Tests only (OCT, fields)', 'Separate queue'], ['Emergencies', 'Always slotted in; triage first']]) + '''
<ul><li>Token systems and display screens reduce crowding; estimate waits and update patients.</li><li>Track common bottlenecks (dilation, doctor time, billing) and adjust.</li><li>Accessibility: seating, ramps or lifts, large-print signs, help for elderly and visually impaired patients.</li></ul>
<h2 class="grad-section">Telephone handling</h2>
<ol><li>Greet; identify the caller and patient; take a callback number.</li><li>Ask the reason; for symptoms, ask red-flag questions: sudden vision loss, pain, redness, injury or chemical, flashes or curtain, recent surgery or injection, double vision.</li><li>Any red flag: inform a clinician immediately or advise to come now/emergency as per protocol; chemical splash: wash with water now.</li><li>Routine: book the right appointment type.</li><li>Document the call and advice.</li></ol>
<p>Never diagnose or give medical advice beyond the protocol; when in doubt, ask a clinician.</p>
<h2 class="grad-section">Billing and estimates</h2>
<ul><li>Clear written estimates; itemised bills; receipts.</li><li>Insurance and package explanations (Module 4).</li><li>Handle money accurately; daily reconciliation.</li></ul>
''',
 practice=[('Which red-flag questions are asked on the phone?', 'Sudden vision loss, pain, redness, injury or chemical, flashes/curtain, recent surgery or injection, double vision.'),
  ('Why verify the phone number at registration?', 'To contact patients for results, follow-up and emergencies.'),
  ('How can dilation waiting be reduced?', 'Start drops early in a separate waiting area and schedule doctor review accordingly.'),
  ('What should be documented after a phone call?', 'Caller, patient, symptoms, advice given, time, staff name.'),
  ('How do you help a visually impaired patient in the clinic?', 'Offer guidance, large-print signs, seating, explain the process.')],
 test=[("Two identifiers are used to:", ["Speed billing", "Prevent record mix-ups", "Decorate files", "Avoid tests"], 1, "Safety."),
  ("A caller reports a chemical splash. Advice:", ["Book next week", "Wash with plenty of water now and come immediately", "Use eye drops at home", "Wait"], 1, "Emergency."),
  ("Post-op day 1 patients are best seen:", ["Late evening", "In early morning slots", "Never", "Any time"], 1, "Flow."),
  ("Token systems help:", ["Increase crowding", "Organise queues", "Diagnose", "Billing only"], 1, "Order."),
  ("Phone staff should:", ["Diagnose conditions", "Follow protocol and escalate red flags", "Prescribe drops", "Ignore symptoms"], 1, "Role."),
  ("Estimates for surgery should be:", ["Verbal only", "Clear and written", "Hidden", "Changed later"], 1, "Transparency."),
  ("Duplicate records cause:", ["Better care", "Missing history and errors", "Faster care", "Nothing"], 1, "Check first."),
  ("Accessible clinics provide:", ["Small signs", "Large-print signs and assistance", "Stairs only", "Dim lighting"], 1, "Inclusion.")]))

M.append(dict(n=7, slug='infection-control-waste-first-aid', title='Infection Control, Biomedical Waste, First Aid and BLS',
 crno='Safety: hand hygiene, cleaning and disinfection, sterilisation support, biomedical waste, needle-stick, first aid, basic life support',
 k60=['Hand hygiene at the WHO five moments; alcohol rub for 20–30 seconds or soap and water for 40–60 seconds.', 'Clean chin rests, forehead bars, tonometer tips and trial frames between patients; follow the disinfection list.',
      'Indian Bio-Medical Waste Rules 2016: yellow (infectious, soiled, anatomical), red (contaminated plastics), white puncture-proof (sharps), blue (glass, metal implants).', 'Every staff member should know BLS and the clinic emergency plan.'],
 body='''
<h2 class="grad-section">Hand hygiene</h2>
<ul><li>WHO five moments: before touching a patient, before a clean/aseptic task, after body fluid exposure, after touching a patient, after touching patient surroundings.</li><li>Gloves do not replace hand hygiene.</li></ul>
<h2 class="grad-section">Cleaning and disinfection in eye clinics</h2>
''' + tb(['Item', 'How often', 'How'], [['Slit-lamp chin rest and forehead bar', 'Between patients', 'Alcohol or approved disinfectant wipes'], ['Tonometer prisms', 'Between patients', 'Manufacturer method or disposable tips'], ['Trial frames and occluders', 'Between patients', 'Wipe'], ['Contact lenses (gonio, laser)', 'Between patients', 'Clean and disinfect per protocol'], ['Waiting area surfaces', 'Daily and when soiled', 'Detergent and disinfectant'], ['Red-eye outbreak (adenovirus)', 'Extra cleaning', 'Separate waiting area, stricter hygiene']]) + '''
<h2 class="grad-section">Sterilisation support</h2>
<ul><li>Clean instruments before sterilisation; pack and label; load autoclave correctly; check indicators (chemical in each pack, Bowie-Dick daily for pre-vacuum, biological as scheduled).</li><li>Store sterile packs dry and dated; first in, first out.</li><li>See <a href="autoclave-classes-sterilisation-indicators-ot-fogging.html">autoclave and indicators guide</a>.</li></ul>
<h2 class="grad-section">Biomedical waste (India, 2016 rules)</h2>
''' + tb(['Colour', 'Waste'], [['Yellow', 'Anatomical, soiled dressings and cotton, expired medicines, chemical waste'], ['Red', 'Contaminated recyclable plastics: tubing, gloves, syringes without needles, catheters'], ['White (puncture-proof)', 'Sharps: needles, blades, scalpels'], ['Blue', 'Glassware, metallic implants']]) + '''
<h2 class="grad-section">Needle-stick and exposure</h2>
<ol><li>Wash the wound with soap and water; do not squeeze or scrub hard; rinse eyes or mouth with water if splashed.</li><li>Report immediately; risk assessment; post-exposure prophylaxis as per protocol (within hours for HIV).</li><li>Hepatitis B vaccination for all staff.</li></ol>
<h2 class="grad-section">First aid and BLS</h2>
<ul><li><b>Fainting:</b> lie flat, raise legs, check breathing and pulse.</li><li><b>Hypoglycaemia:</b> if conscious, oral glucose; call clinician.</li><li><b>Chemical eye splash:</b> irrigate immediately.</li><li><b>BLS:</b> check safety, response, breathing; call for help and defibrillator; start chest compressions (about 100–120 per minute, 5–6 cm deep in adults) and follow trained protocol.</li><li>Know where the emergency kit and oxygen are; practise drills. See <a href="eye-clinic-medical-emergencies-crash-cart.html">medical emergencies in the eye clinic</a>.</li></ul>
''',
 practice=[('List the WHO five moments for hand hygiene.', 'Before patient contact, before aseptic task, after body fluid exposure, after patient contact, after touching patient surroundings.'),
  ('Where do used gloves and tubing go?', 'Red bag (contaminated recyclable plastics).'),
  ('What is the first step after a needle-stick injury?', 'Wash with soap and water, then report immediately for risk assessment.'),
  ('How often is the chin rest cleaned?', 'Between every patient.'),
  ('What is the adult chest compression rate in BLS?', 'About 100–120 per minute.')],
 test=[("Alcohol hand rub should last about:", ["5 seconds", "20–30 seconds", "5 minutes", "1 second"], 1, "Cover all surfaces."),
  ("Soiled cotton goes into:", ["Red bag", "Yellow bag", "Blue box", "White box"], 1, "Infectious soiled."),
  ("Broken glass vials go into:", ["Yellow", "Red", "Blue box", "General"], 2, "Glassware."),
  ("Bowie-Dick test is done:", ["Monthly", "Daily for pre-vacuum autoclaves", "Never", "Yearly"], 1, "Air removal."),
  ("Gloves:", ["Replace hand hygiene", "Do not replace hand hygiene", "Are optional always", "Are reused"], 1, "Still wash."),
  ("During a red-eye outbreak, clinics should:", ["Relax cleaning", "Separate patients and clean more", "Close windows", "Share towels"], 1, "Adenovirus."),
  ("All eye clinic staff should be vaccinated against:", ["Hepatitis B", "Rabies", "Typhoid", "Cholera"], 0, "Blood exposure."),
  ("A fainting patient should be:", ["Sat upright", "Laid flat with legs raised", "Given water immediately", "Left alone"], 1, "First aid.")]))

M.append(dict(n=8, slug='equipment-care-daily-checks', title='Equipment Care and Daily Checks (for Clinic Staff)',
 crno='Equipment handling: slit lamp, autorefractor, non-contact tonometer, lensometer, charts, trial sets, OCT and fundus cameras; daily checks and fault reporting',
 k60=['Switch on and check equipment before clinic; clean optics with proper materials; cover when not in use.', 'Calibration and verification checks (e.g. tonometer calibration, lensometer with a known lens) keep readings accurate; record them in logs.',
      'Report faults immediately with details; label faulty equipment “do not use”; never improvise repairs on electrical devices.', 'Power protection (UPS, stabilisers) and dust control extend equipment life.'],
 body='''
<h2 class="grad-section">Daily start-up checklist</h2>
''' + tb(['Equipment', 'Daily check'], [['Vision chart', 'Lighting even, correct distance marked, chart clean'], ['Slit lamp', 'Bulb/LED works, filters and slit move smoothly, chin rest paper, clean eyepieces'], ['Autorefractor/keratometer', 'Self-test passes; model eye check if provided'], ['Non-contact tonometer', 'Self-calibration; air puff working; clean nozzle window'], ['Applanation tonometer', 'Calibration check with bar as scheduled; prism clean'], ['Lensometer', 'Zero check; known lens reading'], ['Trial set', 'All lenses present and clean; frames adjusted'], ['OCT/fundus camera', 'Start-up test; date/time correct; storage space; network'], ['Autoclave', 'Water level, test cycles as per schedule']]) + '''
<h2 class="grad-section">Cleaning optics</h2>
<ul><li>Use air blowers and lens tissue or microfibre with recommended cleaner; never use rough paper or solvents on coated optics.</li><li>Do not touch lenses and mirrors with fingers.</li><li>Keep dust covers on when not in use; control humidity to prevent fungus on optics.</li></ul>
<h2 class="grad-section">Logs and calibration</h2>
<ul><li>Keep logs of daily checks, calibration, cleaning, faults and service visits.</li><li>Calibration intervals follow manufacturer guidance and quality standards (NABH in India expects maintenance and calibration records).</li></ul>
<h2 class="grad-section">Fault reporting</h2>
<ol><li>Stop using the device if unsafe; label “Do not use”.</li><li>Record: device, serial number, fault description, error message, time.</li><li>Inform supervisor/biomedical engineer/vendor.</li><li>Arrange backup to continue patient care.</li></ol>
<h2 class="grad-section">Electrical and environmental care</h2>
<ul><li>Use UPS/stabilisers; avoid extension boards overloaded; no liquids near devices.</li><li>Air conditioning and dehumidifiers protect optics and electronics.</li></ul>
''',
 practice=[('How do you check a lensometer daily?', 'Zero check and reading a known lens.'),
  ('How should optics be cleaned?', 'Air blower, then lens tissue or microfibre with recommended cleaner; no fingers or solvents.'),
  ('What do you do with a faulty device?', 'Stop use, label “do not use”, record details, inform engineer/vendor, arrange backup.'),
  ('Why control humidity?', 'To prevent fungal growth on optics and electronic damage.'),
  ('Why keep calibration logs?', 'To ensure accurate readings and meet quality standards.')],
 test=[("Optics should be cleaned with:", ["Newspaper", "Lens tissue or microfibre with proper cleaner", "Fingers", "Acetone"], 1, "Protect coatings."),
  ("A faulty device should be:", ["Used carefully", "Labelled 'do not use' and reported", "Opened by any staff", "Hidden"], 1, "Safety."),
  ("Fungus on optics is prevented by:", ["Humidity control and covers", "Heat", "Water spray", "Nothing"], 0, "Environment."),
  ("Daily equipment checks should be:", ["Remembered only", "Recorded in logs", "Done monthly", "Optional"], 1, "Documentation."),
  ("A UPS protects against:", ["Dust", "Power cuts and surges", "Fungus", "Theft"], 1, "Electrical."),
  ("Applanation tonometer calibration uses:", ["A ruler", "A calibration bar/weights", "A lens", "A thermometer"], 1, "Accuracy."),
  ("Liquids near electronic devices:", ["Are fine", "Should be kept away", "Help cooling", "Clean them"], 1, "Damage risk."),
  ("NABH in India expects:", ["No records", "Maintenance and calibration records", "Only billing records", "Nothing"], 1, "Quality.")]))

M.append(dict(n=9, slug='biomedical-engineering-eye-equipment', title='Biomedical Engineering for Eye Equipment',
 crno='For equipment engineers: electrical safety, preventive maintenance, phaco and vitrectomy systems, lasers, microscopes, OCT, autoclaves, documentation and vendor management',
 k60=['Electrical safety testing (earth continuity, leakage current, insulation) on schedule and after repairs, per standards (e.g. IEC 62353).', 'Preventive maintenance schedules from manufacturers; keep an asset register with service history.',
      'Laser safety: interlocks, warning signs, eyewear by wavelength and optical density, key control, Laser Safety Officer role.', 'Autoclave validation: installation, operational and performance qualification; routine tests and logs.'],
 body='''
<h2 class="grad-section">Asset management</h2>
<ul><li>Asset register: device, model, serial, location, purchase date, warranty/AMC/CMC, service history, risk class.</li><li>Planned preventive maintenance (PPM) calendar; spare parts stock for critical items (bulbs, fuses, footswitch cables, tubing).</li><li>Downtime tracking and backup plans for critical equipment (phaco, microscope, autoclave).</li></ul>
<h2 class="grad-section">Electrical safety</h2>
<ul><li>Tests: protective earth resistance, insulation resistance, equipment and patient leakage currents; visual inspection of cords and plugs.</li><li>Test after repairs and periodically; label with test date.</li><li>Isolation and lock-out before opening equipment; capacitors may hold charge.</li></ul>
<h2 class="grad-section">Key eye equipment</h2>
''' + tb(['Equipment', 'Engineering points'], [['Operating microscope', 'Illumination (LED/halogen/xenon), fibre optic cables, balance and brakes, foot pedal, camera; clean optics; check for light toxicity settings'], ['Phaco and vitrectomy systems', 'Fluidics (pumps, sensors), handpiece tuning, power settings, footswitch, consumable cassettes; test cycles before lists'], ['Ophthalmic lasers (YAG, green, diode, excimer, femtosecond)', 'Calibration of power/energy, aiming beam alignment, cooling, interlocks, gas supplies for excimer; Laser Safety Officer oversight'], ['OCT, fundus camera, biometry', 'Software updates, calibration targets, network and storage, backups'], ['Autoclaves', 'Water quality, door seals, sensors, validation (IQ/OQ/PQ), Bowie-Dick, leak tests, biological indicators'], ['Slit lamps, tonometers, refraction units', 'Mechanical alignment, bulbs, calibration']]) + '''
<h2 class="grad-section">Laser safety</h2>
<ul><li>Classify lasers (most surgical lasers are Class 4); controlled area with warning signs and lights; door interlocks where fitted.</li><li>Eyewear matched to wavelength and optical density; check for damage.</li><li>Key held by authorised user; laser register; fire safety (especially with oxygen and drapes).</li><li>Standards: IEC 60825 series; national rules as applicable.</li></ul>
<h2 class="grad-section">Documentation and vendor management</h2>
<ul><li>Service reports signed; parts replaced recorded; incident reports for failures affecting patients.</li><li>Contracts: warranty, AMC (annual maintenance contract), CMC (comprehensive, including parts); response times; uptime guarantees.</li><li>Training for users on correct operation and first-line troubleshooting; reduces breakdowns.</li></ul>
<h2 class="grad-section">Regulation (India)</h2>
<p>Medical devices are regulated under the Medical Devices Rules, 2017 (CDSCO); hospitals seeking NABH accreditation must show equipment management systems. Radiation-emitting devices are rare in eye care, but X-ray and CT follow AERB rules.</p>
''',
 practice=[('What are the main electrical safety tests?', 'Protective earth resistance, insulation resistance, leakage currents, visual inspection.'),
  ('What is the difference between AMC and CMC?', 'AMC covers maintenance service; CMC also covers parts (comprehensive).'),
  ('What does IQ/OQ/PQ mean for autoclaves?', 'Installation, operational and performance qualification: validation stages.'),
  ('Who oversees laser safety?', 'A designated Laser Safety Officer with the department.'),
  ('Why keep an asset register?', 'To plan maintenance, track history, manage warranties and replacements.')],
 test=[("IEC 62353 relates to:", ["Laser classes", "Recurrent electrical safety testing of medical equipment", "Sunglasses", "Contact lenses"], 1, "In-service testing."),
  ("Most surgical ophthalmic lasers are:", ["Class 1", "Class 4", "Class 2", "Unclassified"], 1, "Highest hazard."),
  ("Before opening equipment, engineers should:", ["Keep it on", "Isolate power and lock out", "Spray water", "Ask a patient"], 1, "Safety."),
  ("CMC includes:", ["Only labour", "Labour and parts", "Nothing", "Only software"], 1, "Comprehensive."),
  ("Phaco systems should be tested:", ["Never", "Before surgical lists", "Yearly only", "After complications only"], 1, "Readiness."),
  ("Medical devices in India are regulated under:", ["Factories Act", "Medical Devices Rules, 2017", "THOA", "RPwD Act"], 1, "CDSCO."),
  ("Laser eyewear must match the:", ["Colour of scrubs", "Wavelength and optical density", "Patient's age", "Room size"], 1, "Protection."),
  ("An asset register records:", ["Staff salaries", "Equipment details and service history", "Patient names", "Drug stock"], 1, "Management.")]))

M.append(dict(n=10, slug='ethics-law-quality-career', title='Ethics, Law, Quality and Career Development',
 crno='Professional conduct: confidentiality and data protection, consent, NMC advertising guidance awareness, quality improvement, data, career paths and certification',
 k60=['Confidentiality: share patient information only with those involved in care or with consent; protect screens, records and phones.', 'Advertising and communication must be truthful: no false claims, no misleading comparisons (follow NMC guidance for doctors’ practices in India).',
      'Quality: measure, improve, re-measure (audits of waiting times, outcomes, infections, patient feedback).', 'Career paths: vision technician, ophthalmic assistant, optometry, counsellor, practice manager, biomedical engineer; certifications in India and abroad.'],
 body='''
<h2 class="grad-section">Confidentiality and data protection</h2>
<ul><li>Patient information (names, diagnoses, photos, reports) is private. Share only with the care team or with consent or legal requirement.</li><li>India: Digital Personal Data Protection Act, 2023 governs digital personal data, including health data.</li><li>Practical: lock screens, no patient details in personal messaging groups or social media, shred paper, careful with phone calls in public areas.</li></ul>
<h2 class="grad-section">Consent and rights</h2>
<ul><li>Patients have the right to information, privacy, dignity, a second opinion, their records, and to complain.</li><li>Support staff help with consent paperwork but the clinician explains the procedure.</li></ul>
<h2 class="grad-section">Honest communication and advertising</h2>
<ul><li>Clinic publicity, leaflets and social media must be truthful, not misleading, and respect patient privacy.</li><li>For doctors’ practices in India, the National Medical Commission’s professional conduct and advertising guidance applies; avoid unverified claims, guarantees and patient testimonials without proper consent and as permitted.</li></ul>
<h2 class="grad-section">Quality improvement</h2>
''' + tb(['Area', 'Example measure'], [['Access', 'Waiting time from arrival to doctor'], ['Safety', 'Wrong-patient/eye errors, infections, falls'], ['Effectiveness', 'Post-cataract vision outcomes'], ['Experience', 'Patient feedback and complaints'], ['Efficiency', 'Missed appointments, equipment downtime']]) + '''
<p>Use simple cycles: plan a change, do it, study the results, act (PDSA). Share results with the team.</p>
<h2 class="grad-section">Career paths and certification</h2>
''' + tb(['Role', 'Training (examples)'], [['Vision technician / ophthalmic assistant (India)', 'Certificate or diploma courses at eye hospitals; skill council (Healthcare Sector Skill Council) qualifications'], ['Optometrist', 'B.Optom (4 years) and registration as notified under the NCAHP Act'], ['Counsellor / patient coordinator', 'In-house training at eye hospitals'], ['Practice administrator', 'Hospital administration courses; ASOA Certified Ophthalmic Executive (USA)'], ['Ophthalmic technician (abroad)', 'IJCAHPO COA/COT/COMT (USA)'], ['Biomedical engineer', 'B.E./B.Tech biomedical engineering; vendor training']]) + '''
<p>Keep learning: workshops, online courses, conferences; keep a portfolio. See the <a href="eye-care-support-roles-careers.html">support roles career guide</a> and <a href="ophthalmic-technician-curriculum.html">ophthalmic technician curriculum</a>.</p>
''',
 practice=[('Can patient photos be posted on clinic social media?', 'Only with explicit consent and as permitted by professional guidance; otherwise no.'),
  ('What is a PDSA cycle?', 'Plan, Do, Study, Act: a small test of change for quality improvement.'),
  ('Name two quality measures for an eye clinic.', 'Waiting time and post-cataract outcomes (also errors, infections, feedback).'),
  ('Which Indian law covers digital personal data?', 'The Digital Personal Data Protection Act, 2023.'),
  ('What certification exists for ophthalmic practice executives in the USA?', 'ASOA Certified Ophthalmic Executive (COE).')],
 test=[("Patient details in personal messaging groups:", ["Are fine", "Breach confidentiality", "Are required", "Improve care"], 1, "Privacy."),
  ("Clinic advertisements should be:", ["Exaggerated", "Truthful and not misleading", "Anonymous", "Comparative attacks"], 1, "Guidance."),
  ("PDSA stands for:", ["Plan-Do-Study-Act", "Patient Data System Analysis", "Pay-Do-Save-Audit", "None"], 0, "Improvement."),
  ("A wrong-eye error is a:", ["Billing issue", "Safety measure to track", "Minor detail", "Normal"], 1, "Serious."),
  ("Who explains surgical risks for consent?", ["Receptionist", "Clinician", "Driver", "Any staff"], 1, "Roles."),
  ("The B.Optom degree is about:", ["1 year", "4 years", "10 years", "6 months"], 1, "Including internship."),
  ("IJCAHPO certifies:", ["Ocularists", "Ophthalmic medical personnel (COA, COT, COMT)", "Nurses", "Engineers"], 1, "USA."),
  ("Patient feedback should be:", ["Ignored", "Collected and acted on", "Deleted", "Published with names"], 1, "Quality.")]))
