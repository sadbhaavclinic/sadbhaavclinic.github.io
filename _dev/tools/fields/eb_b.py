from ortho_a import tb
M = []

M.append(dict(n=6, slug='tissue-retrieval-technique', title='Tissue Retrieval: Whole Globe and In-Situ Corneoscleral Excision',
 crno='Recovery: timing, preparation, aseptic technique, enucleation and in-situ excision, restoration of the body, documentation',
 k60=['Retrieve as soon as possible after death (ideally within about 6 hours); record time of death, retrieval and preservation.', 'Two methods: whole globe enucleation (preserved in a moist chamber) or in-situ corneoscleral rim excision directly into storage medium.',
      'Strict asepsis: povidone-iodine preparation, sterile instruments, gloves and drapes.', 'Restore the donor’s appearance: eye caps or cotton, close lids, clean the face.'],
 body='''
<h2 class="grad-section">Before retrieval</h2>
<ul><li>Confirm consent document, death certificate or doctor’s note, identity, and screening information.</li><li>Check time of death; body cooling and eyelid care since death.</li><li>Kit: sterile instruments, povidone-iodine, saline, specimen containers, storage media (cool box), blood sample tubes, labels, forms, eye caps, gloves, mask, drapes.</li></ul>
<h2 class="grad-section">Methods</h2>
''' + tb(['Feature', 'Whole globe enucleation', 'In-situ corneoscleral excision'], [['What is removed', 'Entire eyeball', 'Cornea with 2–4 mm scleral rim'], ['Storage', 'Moist chamber at 2–8 °C; cornea excised later in the lab', 'Directly into storage medium (e.g. MK, Optisol-type) at 2–8 °C'], ['Advantages', 'Sclera available; lab excision under laminar flow', 'Less disfigurement concern for families; immediate preservation'], ['Disadvantages', 'Must be processed quickly; appearance concerns', 'Requires skill to avoid endothelial damage; less sclera']]) + '''
<h2 class="grad-section">Aseptic technique</h2>
<ol><li>Hand hygiene, gloves, mask; clean the face and lids.</li><li>Irrigate the ocular surface with sterile saline; apply povidone-iodine 5% to the eye and lids (contact time per protocol), then rinse as required.</li>
<li>Sterile drape; lid speculum.</li><li><b>Enucleation:</b> 360° conjunctival peritomy, cut the four rectus muscles, cut the optic nerve with curved scissors leaving a stump, lift the globe without pressing on the cornea, place in a sterile moist chamber with the cornea up and not touching.</li>
<li><b>In-situ excision:</b> peritomy, partial-thickness scleral incision about 2–4 mm behind the limbus, enter the suprachoroidal space carefully, complete the circle, gently separate the corneoscleral button from the uvea without folding the cornea, place endothelium up into medium.</li></ol>
<h2 class="grad-section">After retrieval</h2>
<ul><li>Restore appearance: place cotton or an eye cap in the socket (after enucleation), close lids; clean any blood.</li><li>Take the blood sample for serology if not already taken.</li>
<li>Label containers immediately: donor ID, eye (right/left), date and times.</li><li>Transport in a cool box at 2–8 °C to the eye bank; record temperature.</li><li>Thank the family; leave contact details.</li></ul>
<h2 class="grad-section">Key times to record</h2>
<p>Time of death, time of cooling (if any), time of retrieval (enucleation or excision), time of preservation in medium, and arrival at the eye bank. Death-to-preservation time is a key quality indicator.</p>
<h2 class="grad-section">Safety</h2>
<p>Standard precautions, sharps safety, post-exposure protocol for needle-stick injuries, biomedical waste segregation (yellow and red bags, white sharps box as per Indian rules).</p>
''',
 practice=[('Compare whole globe enucleation with in-situ excision.', 'Enucleation removes the whole eye into a moist chamber; in-situ removes the corneoscleral rim directly into storage medium.'),
  ('How is the donor’s appearance restored?', 'Eye caps or cotton in the socket, lids closed, face cleaned.'),
  ('What times must be recorded?', 'Death, cooling, retrieval, preservation, arrival at the bank.'),
  ('Why avoid pressure on the cornea during retrieval?', 'It damages the endothelium.'),
  ('How is tissue transported?', 'In labelled containers in a cool box at 2–8 °C with temperature recorded.')],
 test=[("A moist chamber is used for:", ["In-situ corneas", "Whole globes", "Blood samples", "Sclera in alcohol"], 1, "Globe storage."),
  ("The scleral rim in in-situ excision is about:", ["0.5 mm", "2–4 mm", "10 mm", "None"], 1, "For suturing."),
  ("Povidone-iodine 5% is applied to:", ["The donor's hands", "The ocular surface and lids", "The recipient", "Instruments only"], 1, "Asepsis."),
  ("Corneas in storage media are placed with the endothelium:", ["Down touching the vial", "Up", "Folded", "Irrelevant"], 1, "Protect cells."),
  ("Death-to-preservation time is:", ["Irrelevant", "A key quality indicator", "Only for sclera", "Not recorded"], 1, "Affects cells."),
  ("Transport temperature for corneas is:", ["Room temperature", "2–8 °C", "−20 °C", "37 °C"], 1, "Cool box."),
  ("After enucleation, the optic nerve is cut:", ["Flush with the globe", "Leaving a stump", "Not cut", "Through the cornea"], 1, "Handling."),
  ("Needle-stick injury during retrieval requires:", ["Ignoring", "Post-exposure protocol", "Continuing silently", "Antibiotic drops"], 1, "Safety.")]))

M.append(dict(n=7, slug='tissue-evaluation-slit-lamp-specular', title='Tissue Evaluation: Slit Lamp, Specular Microscopy and Grading',
 crno='Evaluation: gross and slit lamp examination, specular microscopy, pachymetry, tissue grading and suitability',
 k60=['Evaluate every cornea by slit lamp (epithelium, stroma, Descemet folds, endothelium) and specular microscopy (ECD, CV, hexagonality).',
      'Grade tissue and match it to use: optical PK, EK, DALK, therapeutic, tectonic, research.', 'Stromal folds and oedema increase with storage time and donor factors; warming and correct technique improve imaging.',
      'Medical director reviews screening, serology and evaluation before release.'],
 body='''
<h2 class="grad-section">Slit lamp evaluation</h2>
''' + tb(['Structure', 'Look for'], [['Epithelium', 'Defects, exposure keratopathy, sloughing (common after death)'], ['Stroma', 'Clarity, scars, infiltrates, oedema, arcus, foreign bodies, previous refractive surgery'], ['Descemet', 'Folds (striae), breaks, guttae'], ['Endothelium', 'Specular reflection, cell dropout, guttae, pigment, damage'], ['Sclera and limbus', 'Width of rim, tears']]) + '''
<h2 class="grad-section">Specular microscopy</h2>
<ul><li>Eye bank specular microscopes image corneas inside the viewing chamber in storage medium.</li><li>Measure several areas (centre and periphery) and count enough cells (often 50–100 or more) for reliable ECD.</li>
<li>Report ECD, CV, hexagonality, and qualitative notes (guttae, dark areas, uneven cells).</li><li>Images may be poor if the cornea is swollen or folded; let tissue reach the correct temperature as per protocol.</li></ul>
<h2 class="grad-section">Grading and allocation</h2>
''' + tb(['Grade (example scheme)', 'Description', 'Suitable for'], [['Excellent', 'Clear stroma, no folds, ECD high (e.g. ≥2,500), good morphology', 'PK, DSAEK, DMEK'], ['Very good / good', 'Minor folds, ECD adequate (e.g. ≥2,000)', 'PK, EK as per surgeon'], ['Fair', 'Moderate folds or lower ECD', 'Therapeutic PK, DALK'], ['Poor', 'Opacities, low ECD', 'Tectonic, DALK, research/training']]) + '''
<p>Grading schemes differ between banks; follow your standard operating procedures and surgeon requirements.</p>
<h2 class="grad-section">Other measurements</h2>
<ul><li>Pachymetry (OCT or ultrasound) for thickness, especially for pre-cut EK tissue.</li><li>Anterior segment OCT for previous refractive surgery or scars.</li></ul>
<h2 class="grad-section">Release</h2>
<ul><li>Checklist: consent, screening, serology, evaluation, labelling, storage times.</li><li>Medical director signs release; tissue sent with a report (donor age, cause of death category, death-to-preservation time, ECD, grade, medium, expiry).</li></ul>
<p class="small">Go deeper: <a href="specular-microscopy-reference.html">specular microscopy reference</a>.</p>
''',
 practice=[('What does slit lamp evaluation of donor cornea check?', 'Epithelium, stroma clarity and scars, Descemet folds, endothelium, scleral rim.'),
  ('Which specular parameters are reported?', 'ECD, CV, hexagonality and qualitative notes.'),
  ('Why might specular images be poor?', 'Swelling and folds, low temperature, debris; warm tissue per protocol and adjust focus.'),
  ('What tissue is suitable for tectonic grafts?', 'Tissue with poor endothelium but adequate stroma, including glycerol-preserved tissue.'),
  ('What information goes with released tissue?', 'Donor age, cause of death category, times, medium, ECD, grade, expiry.')],
 test=[("Striae on donor cornea indicate:", ["Folds in Descemet/stroma", "Infection", "Guttae", "Normal epithelium"], 0, "Often oedema."),
  ("ECD is measured by:", ["Slit lamp", "Specular microscopy", "Keratometry", "B-scan"], 1, "Cell count."),
  ("Excellent tissue is generally allocated to:", ["Research", "Optical PK or EK", "Tectonic only", "Training"], 1, "Best use."),
  ("Who signs the release of tissue?", ["Driver", "Medical director", "Counsellor", "Family"], 1, "Responsibility."),
  ("Previous LASIK in donor tissue may be detected with:", ["Specular", "Slit lamp and anterior segment OCT", "Serology", "Smell"], 1, "Flap interface."),
  ("A cornea with guttae is usually unsuitable for:", ["Tectonic graft", "Endothelial keratoplasty", "Research", "DALK"], 1, "Endothelial disease."),
  ("Pachymetry before pre-cut DSAEK measures:", ["Cell count", "Thickness", "Colour", "Curvature"], 1, "Lenticule planning."),
  ("Grading schemes:", ["Are identical worldwide", "Differ between banks; follow your SOPs", "Are not needed", "Are set by patients"], 1, "Local standards.")]))

M.append(dict(n=8, slug='preservation-storage-media', title='Preservation and Storage Media',
 crno='Preservation: moist chamber, intermediate-term media, organ culture, long-term methods, temperature control',
 k60=['Moist chamber (whole globe): short-term, process within about 24 hours.', 'MK medium: up to about 4 days at 2–8 °C; intermediate media (Optisol-GS type, Cornisol): up to about 1–2 weeks at 2–8 °C.',
      'Organ culture (Europe): 31–37 °C, up to about 4 weeks, with sterility testing.', 'Glycerol or other long-term methods preserve tissue for tectonic use only (no living endothelium).'],
 body='''
<h2 class="grad-section">Methods</h2>
''' + tb(['Method', 'Temperature', 'Typical storage time', 'Notes'], [['Moist chamber (whole globe)', '2–8 °C', 'Up to about 24–48 hours (process quickly)', 'Simple; cornea excised in lab'], ['McCarey–Kaufman (MK) medium', '2–8 °C', 'About 4 days', 'TC-199 with dextran, gentamicin; widely used in India historically'], ['Intermediate-term media (e.g. Optisol-GS-type, Cornisol, Eusol-C)', '2–8 °C', 'About 7–14 days (by product and standards)', 'Chondroitin sulphate, dextran, antibiotics, buffers'], ['Organ culture', '31–37 °C', 'Up to about 4 weeks', 'Allows sterility testing and endothelial assessment; needs deswelling medium before surgery'], ['Glycerol preservation', 'Room temperature (anhydrous glycerol)', 'Months', 'Tectonic grafts only'], ['Cryopreservation', 'Liquid nitrogen', 'Long-term', 'Specialised; rarely used']]) + '''
<h2 class="grad-section">Storage practice</h2>
<ul><li>Refrigerators dedicated to tissue, with continuous temperature monitoring, alarms and logs; backup power.</li><li>Do not freeze corneas in MK or intermediate media (ice crystals destroy cells).</li><li>Media checked for expiry, colour change (pH indicator), turbidity (contamination).</li>
<li>Label: donor ID, eye, date and time of preservation, medium lot number and expiry, tissue expiry.</li><li>Warm tissue to room temperature as per protocol before surgery or specular imaging.</li></ul>
<h2 class="grad-section">Sclera storage</h2>
<p>Sclera is cleaned of uveal tissue and stored in 70–95% alcohol or glycerol, at room temperature or refrigerated, per standards; labelled and tracked like cornea.</p>
<h2 class="grad-section">Microbiology</h2>
<ul><li>Antibiotics in media reduce bacterial contamination; fungal contamination is an increasing concern (some banks add antifungals in trials).</li><li>Rim cultures at surgery may be taken; positive results reported to surgeon and bank.</li></ul>
''',
 practice=[('How long can corneas be stored in MK medium?', 'About 4 days at 2–8 °C.'),
  ('What is the advantage of organ culture?', 'Longer storage (weeks), sterility testing and endothelial assessment.'),
  ('Why must media not be frozen?', 'Ice crystals destroy endothelial cells.'),
  ('What does a colour change in storage medium suggest?', 'pH change, possibly contamination.'),
  ('How is sclera stored?', 'In alcohol or glycerol per standards.')],
 test=[("MK medium storage is about:", ["4 hours", "4 days", "4 weeks", "4 months"], 1, "Short-term."),
  ("Organ culture temperature is about:", ["2–8 °C", "31–37 °C", "−80 °C", "Room temperature only"], 1, "Warm storage."),
  ("Glycerol-preserved corneas are used for:", ["DMEK", "Tectonic grafts", "Optical PK", "DSAEK"], 1, "No live endothelium."),
  ("Tissue refrigerators need:", ["No monitoring", "Continuous temperature monitoring and alarms", "Food storage", "Freezing"], 1, "Cold chain."),
  ("Turbid storage medium suggests:", ["Normal", "Contamination", "Better tissue", "Low ECD"], 1, "Do not use."),
  ("Before surgery, cold-stored tissue is:", ["Frozen", "Warmed as per protocol", "Boiled", "Dried"], 1, "Temperature equilibration."),
  ("Intermediate media typically allow storage of about:", ["1 day", "7–14 days", "6 months", "1 year"], 1, "Product-dependent."),
  ("Medium lot numbers are recorded for:", ["Decoration", "Traceability", "Price", "Nothing"], 1, "Recalls.")]))

M.append(dict(n=9, slug='processing-distribution-quality-traceability', title='Processing, Distribution, Quality and Traceability',
 crno='Processing (pre-cut, pre-stripped, pre-loaded tissue), labelling, distribution, adverse events, quality management',
 k60=['Eye banks increasingly prepare EK tissue: pre-cut DSAEK lenticules (microkeratome) and pre-stripped or pre-loaded DMEK grafts.', 'Every tissue must be traceable from donor to recipient and back.',
      'Report adverse events (infection, primary graft failure, disease transmission) and investigate.', 'Quality management: SOPs, training records, audits, equipment validation, environmental monitoring.'],
 body='''
<h2 class="grad-section">Tissue processing for endothelial keratoplasty</h2>
<ul><li><b>Pre-cut DSAEK:</b> corneoscleral rim mounted on an artificial anterior chamber; microkeratome cut leaves a posterior lenticule of target thickness (often about 100–150 µm); post-cut ECD checked.</li>
<li><b>Pre-stripped DMEK:</b> Descemet–endothelium scroll peeled partly or fully in the lab, marked (e.g. S-stamp) for orientation, sometimes pre-loaded in an injector.</li><li>Benefits: saves surgeon time, reduces tissue wastage in the theatre; requires validated processes and skilled technicians.</li></ul>
<h2 class="grad-section">Labelling and distribution</h2>
<ul><li>Labels: unique tissue ID, tissue type, eye, preservation date and time, expiry, medium, ECD and grade; standard coding systems (e.g. ISBT 128 internationally) improve traceability.</li><li>Distribution by medical need and policy (waiting lists, urgency for perforations); fair and transparent; documented.</li>
<li>Transport in validated cool containers; chain-of-custody forms; return of unused tissue rules.</li><li>Surgeons return outcome and adverse event information.</li></ul>
<h2 class="grad-section">Adverse events</h2>
''' + tb(['Event', 'Action'], [['Post-operative endophthalmitis or keratitis', 'Report immediately; identify mate cornea from the same donor and alert; review cultures'], ['Primary graft failure', 'Report; review evaluation, storage and processing'], ['Suspected disease transmission', 'Report to authorities; trace all tissues from the donor'], ['Labelling or distribution error', 'Report; root-cause analysis; corrective action']]) + '''
<h2 class="grad-section">Quality management</h2>
<ul><li>Standard operating procedures (SOPs) for every step; controlled documents.</li><li>Staff training and competency records; periodic re-certification.</li><li>Equipment maintenance and calibration (laminar flow certification, specular microscope, refrigerators, thermometers).</li>
<li>Environmental monitoring (settle plates in the processing area).</li><li>Internal audits, key performance indicators: tissue utilisation rate, death-to-preservation time, discard reasons, primary graft failure, contamination rates.</li><li>External accreditation where available.</li></ul>
''',
 practice=[('What is pre-cut DSAEK tissue?', 'A donor posterior lamellar graft prepared by the eye bank with a microkeratome to a target thickness.'),
  ('Why is traceability essential?', 'To trace tissue from donor to recipient for recalls and infection investigations.'),
  ('What should happen if a recipient develops endophthalmitis?', 'Report immediately, alert the surgeon who received the mate cornea, review cultures and processes.'),
  ('Name three eye bank KPIs.', 'Tissue utilisation rate, death-to-preservation time, primary graft failure (also discard reasons, contamination).'),
  ('What is an SOP?', 'A standard operating procedure: a controlled written instruction for a task.')],
 test=[("Pre-loaded DMEK tissue is:", ["Frozen sclera", "Prepared and placed in an injector by the eye bank", "A glycerol graft", "Whole globe"], 1, "Saves surgical time."),
  ("A typical pre-cut DSAEK lenticule thickness target is about:", ["10 µm", "100–150 µm", "500 µm", "1 mm"], 1, "Thin."),
  ("If one cornea from a donor causes infection, the bank should:", ["Do nothing", "Alert the surgeon of the mate cornea", "Destroy records", "Sell the other"], 1, "Traceability."),
  ("ISBT 128 is a:", ["Medium", "Coding standard for labelling", "Surgical technique", "Microscope"], 1, "Traceability."),
  ("Laminar flow hoods should be:", ["Never checked", "Certified and maintained", "Turned off", "Used for food"], 1, "Asepsis."),
  ("Tissue utilisation rate measures:", ["Staff number", "Proportion of retrieved tissue transplanted", "Price", "Donor age"], 1, "Efficiency."),
  ("Root-cause analysis follows:", ["Every success", "Errors and adverse events", "Holidays", "Nothing"], 1, "Learning."),
  ("Settle plates monitor:", ["Temperature", "Airborne microbial contamination", "Cell counts", "Humidity only"], 1, "Environmental monitoring.")]))

M.append(dict(n=10, slug='eye-bank-management-community-certification', title='Eye Bank Management, Community Work and Certification',
 crno='Management: staffing, data, finance, community education, ethics, biomedical waste, training and certification',
 k60=['An eye bank needs a medical director, technicians, counsellors, quality staff and administrators, available round the clock.', 'Data drive improvement: donations, utilisation, discard reasons, outcomes.',
      'Community trust depends on ethics, transparency, respectful donor care and thanking families.', 'Training routes: hospital-based certificate courses in India; EBAA CEBT certification in the USA.'],
 body='''
<h2 class="grad-section">Staffing and organisation</h2>
<ul><li>Medical director (ophthalmologist), eye bank manager, technicians (retrieval, evaluation, processing), grief counsellors, quality officer, data/records staff, drivers.</li><li>24-hour on-call rota; quick response time to death notifications.</li>
<li>Links with hospitals (HCRP), corneal surgeons, NOTTO network, NGOs.</li></ul>
<h2 class="grad-section">Data and reporting</h2>
''' + tb(['Indicator', 'Why it matters'], [['Number of donations and source', 'Plan counsellor deployment'], ['Death-to-preservation time', 'Tissue quality'], ['Utilisation rate and discard reasons', 'Waste reduction (e.g. serology positive, poor quality, expiry)'], ['Distribution by indication', 'Meeting optical vs therapeutic needs'], ['Adverse events and graft outcomes', 'Safety']]) + '''
<h2 class="grad-section">Finance</h2>
<p>Government grants (NPCBVI), hospital support, donations, processing charges as permitted. Tissue itself cannot be sold; processing fees must be transparent and lawful.</p>
<h2 class="grad-section">Community education</h2>
<ul><li>Messages: anyone can pledge; family consent is key; call promptly; no disfigurement or cost.</li><li>Partnerships: religious leaders, rotary and lions clubs, schools, workplaces, media; national fortnight events.</li><li>Thank-you letters and recognition events for donor families build trust.</li></ul>
<h2 class="grad-section">Safety and biomedical waste</h2>
<ul><li>Standard precautions, hepatitis B vaccination for staff, post-exposure protocols.</li><li>Biomedical waste rules: tissue and contaminated items (yellow), contaminated plastics (red), sharps (white puncture-proof), glass (blue) as per Indian rules.</li></ul>
<h2 class="grad-section">Training and certification</h2>
''' + tb(['Country', 'Route'], [['India', 'Certificate courses in eye bank technique and grief counselling at large eye hospitals and eye banks (e.g. 3–6 months); EBAI training programmes'], ['USA', 'Certified Eye Bank Technician (CEBT) through the Eye Bank Association of America after work experience and examination'], ['Europe', 'National tissue bank training; EEBA courses']]) + '''
<h2 class="grad-section">Ethics in practice</h2>
<ul><li>Fair allocation; no preferential treatment for payment; confidentiality of donor and recipient.</li><li>Respectful handling of the deceased; honesty with families about tissue use (including research when tissue is unsuitable, with consent).</li></ul>
<p class="small">Go deeper: <a href="eye-bank-technician-career-guide.html">eye bank technician career guide</a>, <a href="eyedonation.html">eye donation</a>.</p>
''',
 practice=[('Who leads an eye bank medically?', 'A medical director, usually an ophthalmologist (often a cornea specialist).'),
  ('Name two common reasons for tissue discard.', 'Positive or incomplete serology, poor tissue quality (also expiry).'),
  ('What vaccination should eye bank staff have?', 'Hepatitis B.'),
  ('What is CEBT?', 'Certified Eye Bank Technician, credential of the Eye Bank Association of America.'),
  ('How do eye banks build community trust?', 'Ethical practice, transparency, respectful donor care, thanking families, education.')],
 test=[("Eye banks need staff available:", ["Office hours only", "Round the clock", "Weekends only", "Never"], 1, "Deaths occur any time."),
  ("A high discard rate for poor quality suggests reviewing:", ["Logo", "Retrieval times and donor selection", "Rent", "Uniforms"], 1, "Quality."),
  ("Staff should be vaccinated against:", ["Measles only", "Hepatitis B", "Rabies always", "Typhoid only"], 1, "Blood exposure."),
  ("Tissue in India can be:", ["Sold", "Provided with lawful transparent processing charges, never sold", "Auctioned", "Exported freely"], 1, "Law."),
  ("Thank-you letters to donor families should:", ["Identify recipients", "Thank without revealing recipient identity", "Request money", "Be avoided"], 1, "Confidentiality."),
  ("The CEBT credential is from:", ["EBAI", "EBAA", "WHO", "NOTTO"], 1, "USA."),
  ("Death-to-preservation time is a:", ["Financial KPI", "Quality KPI", "Staff KPI", "Irrelevant"], 1, "Tissue quality."),
  ("Contaminated plastics in Indian BMW rules go to:", ["Yellow bag", "Red bag", "Blue box", "Black bag"], 1, "Recyclable contaminated.")]))
