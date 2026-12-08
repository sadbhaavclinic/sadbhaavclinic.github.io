from ortho_a import tb
M = []

M.append(dict(n=1, slug='corneal-anatomy-physiology-endothelium', title='Corneal Anatomy, Physiology and the Endothelium',
 crno='Basic sciences: corneal layers, transparency, endothelial pump, cell counts and ageing',
 k60=['Cornea: epithelium, Bowman layer, stroma (about 90% of thickness), Descemet membrane, endothelium (single layer).', 'Endothelial cells pump water out to keep the cornea clear; they do not divide in adults.',
      'Endothelial cell density falls with age (roughly 3,500 cells/mm² in childhood to about 2,500 in older adults) and with surgery or disease.', 'Donor tissue quality is judged mainly by the endothelium for optical grafts.'],
 body='''
<h2 class="grad-section">Layers of the cornea</h2>
''' + tb(['Layer', 'Key facts', 'Eye bank relevance'], [['Epithelium', '5–7 cell layers; regenerates; nerve endings', 'Defects and drying are common after death; less important for grafts as host epithelium replaces it'], ['Bowman layer', 'Acellular; does not regenerate', 'Scars indicate past disease'], ['Stroma', 'About 90% of thickness; collagen fibrils in regular arrangement; keratocytes', 'Scars, opacities, oedema; previous refractive surgery'], ['Pre-Descemet (Dua) layer', 'Thin tough layer described in 2013', 'Relevant to DALK big-bubble'], ['Descemet membrane', 'Basement membrane of endothelium; thickens with age; guttae in Fuchs dystrophy', 'Transplanted in DMEK'], ['Endothelium', 'Single layer of hexagonal cells; Na⁺/K⁺-ATPase pump', 'Main determinant of graft survival']]) + '''
<h2 class="grad-section">Transparency and the endothelial pump</h2>
<ul><li>The stroma tends to absorb water; the endothelium pumps ions (and water follows) back into the aqueous, keeping stromal water content about 78% and the cornea clear.</li><li>Below a critical density (about 400–700 cells/mm²) the cornea swells and clouds (decompensation).</li>
<li>Cold storage slows metabolism; warming can reveal folds and swelling that improve as tissue returns to physiological temperature.</li></ul>
<h2 class="grad-section">Endothelial cell density and morphology</h2>
''' + tb(['Parameter', 'Meaning', 'Typical good donor'], [['Endothelial cell density (ECD)', 'Cells per mm²', 'Many eye banks require ≥2,000–2,500 for optical PK/EK (standards vary)'], ['Coefficient of variation (CV)', 'Variation in cell size (polymegethism)', 'Below about 0.35–0.40'], ['Hexagonality', 'Percentage of six-sided cells (pleomorphism)', 'Above about 50–60%']]) + '''
<ul><li>ECD declines with age (about 0.5% per year in adults), after cataract surgery, trauma, glaucoma, diabetes and inflammation.</li><li>Guttae (dark spots on specular) suggest Fuchs dystrophy: usually unsuitable for endothelial grafts.</li></ul>
<h2 class="grad-section">Dimensions</h2>
<ul><li>Horizontal diameter about 11.5–12 mm, vertical about 10.5–11 mm; central thickness about 520–550 µm in living eyes (donor corneas in storage swell thicker).</li><li>The limbus contains epithelial stem cells: relevant for limbal grafts.</li></ul>
<p class="small">Go deeper: <a href="specular-microscopy-reference.html">specular microscopy reference</a>, <a href="corneal-dystrophies-made-easy.html">corneal dystrophies</a>.</p>
''',
 practice=[('Which corneal layer is most important for optical graft success?', 'The endothelium.'),
  ('Why do endothelial cells matter so much?', 'They pump water out to keep the cornea clear and do not regenerate in adults.'),
  ('What is the CV on specular microscopy?', 'Coefficient of variation of cell area: a measure of polymegethism.'),
  ('What do guttae suggest?', 'Fuchs endothelial dystrophy; tissue usually unsuitable for endothelial grafts.'),
  ('Roughly how fast does ECD fall with age?', 'About 0.5% per year in adults.')],
 test=[("The thickest corneal layer is:", ["Epithelium", "Stroma", "Descemet", "Endothelium"], 1, "About 90%."),
  ("Endothelial cells in adults:", ["Divide rapidly", "Do not regenerate significantly", "Are multilayered", "Are absent"], 1, "Finite reserve."),
  ("Normal hexagonality in good donor tissue is above about:", ["10%", "50–60%", "95% always", "0%"], 1, "Pleomorphism."),
  ("Corneal decompensation occurs below about:", ["2,000 cells/mm²", "400–700 cells/mm²", "3,000 cells/mm²", "5,000 cells/mm²"], 1, "Critical density."),
  ("The layer transplanted in DMEK is:", ["Stroma", "Descemet membrane with endothelium", "Epithelium", "Bowman"], 1, "Thin graft."),
  ("High CV indicates:", ["Uniform cells", "Polymegethism (stress)", "Hexagonality", "Thickness"], 1, "Variation in size."),
  ("Limbal stem cells are found at the:", ["Central cornea", "Limbus", "Retina", "Lens"], 1, "Corneoscleral junction."),
  ("Dua's layer is relevant to:", ["DMEK", "DALK big-bubble technique", "Cataract", "Glaucoma"], 1, "Pre-Descemet.")]))

M.append(dict(n=2, slug='keratoplasty-types-tissue-requirements', title='Corneal Transplantation: Types, Indications and Tissue Requirements',
 crno='Clinical background: keratoplasty techniques and matching tissue to surgery',
 k60=['Penetrating keratoplasty (PK) replaces the full thickness; DALK replaces the front layers; DSAEK/DMEK replace the back layers.', 'Optical grafts need healthy endothelium; tectonic (structural) grafts do not.',
      'Common indications in India: corneal scars after infection, failed grafts, bullous keratopathy, keratoconus.', 'Eye banks increasingly prepare tissue (pre-cut, pre-stripped, pre-loaded) for endothelial keratoplasty.'],
 body='''
<h2 class="grad-section">Types of keratoplasty</h2>
''' + tb(['Procedure', 'What is replaced', 'Tissue needs', 'Typical indications'], [['Penetrating keratoplasty (PK)', 'Full thickness', 'Good endothelium, clear stroma', 'Scars, failed grafts, perforations (therapeutic)'], ['Deep anterior lamellar keratoplasty (DALK)', 'Epithelium and stroma, keeping host Descemet and endothelium', 'Clear stroma; endothelium not needed (older tissue acceptable)', 'Keratoconus, stromal scars, dystrophies'], ['DSAEK (Descemet stripping automated EK)', 'Posterior stroma + Descemet + endothelium (thin lenticule)', 'Good endothelium; microkeratome-cut', 'Fuchs, pseudophakic bullous keratopathy'], ['DMEK', 'Descemet + endothelium only', 'Excellent endothelium; donors often older (easier to peel, still good cells)', 'Fuchs, bullous keratopathy'], ['Therapeutic keratoplasty', 'Infected tissue removed', 'Optical quality may be less critical', 'Severe keratitis, perforation'], ['Tectonic / patch graft', 'Restores integrity', 'Endothelium unnecessary; glycerol-preserved tissue usable', 'Perforations, thinning'], ['Limbal grafts (e.g. KLAL)', 'Limbal stem cells', 'Fresh limbal tissue', 'Limbal stem cell deficiency']]) + '''
<h2 class="grad-section">Indications in India and worldwide</h2>
<ul><li>India: healed infectious keratitis scars and active infections (therapeutic), regrafts, pseudophakic bullous keratopathy, keratoconus, trauma, chemical injury sequelae.</li><li>USA/Europe: Fuchs dystrophy (now mostly EK), bullous keratopathy, keratoconus, regrafts.</li>
<li>India has a large backlog of corneal blindness; donated tissue does not meet demand, and much donated tissue is unsuitable for optical use (quality, delays). Faster retrieval and good evaluation increase usable tissue.</li></ul>
<h2 class="grad-section">Graft outcomes and rejection</h2>
<ul><li>Graft failure causes: rejection (endothelial rejection is the main threat; signs: redness, light sensitivity, reduced vision, pain: RSVP), primary graft failure (non-functioning endothelium from donor or surgery), infection, glaucoma.</li><li><b>Primary graft failure</b> is linked to donor tissue quality, so eye bank evaluation and storage directly affect outcomes; report and investigate every case.</li>
<li>Grafts are not usually HLA-matched in India; topical steroids reduce rejection.</li></ul>
<h2 class="grad-section">Sclera</h2>
<p>Donor sclera is used for patch grafts (glaucoma tube cover, scleral thinning), orbital implant wrapping and other reconstruction. Stored in alcohol or glycerol per standards.</p>
<p class="small">Go deeper: <a href="keratoplasty-types.html">keratoplasty types</a>, <a href="corneal-transplant-guide.html">corneal transplant guide for patients</a>.</p>
''',
 practice=[('Which graft does not need healthy donor endothelium?', 'DALK and tectonic grafts.'),
  ('Why are older donors acceptable for DMEK?', 'Descemet peels more easily in older tissue and many still have good cell counts.'),
  ('What is primary graft failure?', 'A graft that never clears, due to non-functioning endothelium from donor tissue or surgical trauma.'),
  ('Name the signs of graft rejection taught to patients.', 'Redness, light sensitivity, reduced vision, pain (RSVP).'),
  ('Name two uses of donor sclera.', 'Patch grafts for glaucoma tubes and scleral thinning; implant wrapping.')],
 test=[("Full-thickness corneal transplant is:", ["DALK", "PK", "DMEK", "DSAEK"], 1, "Penetrating."),
  ("DMEK transplants:", ["Stroma", "Descemet and endothelium", "Epithelium", "Sclera"], 1, "Thinnest."),
  ("Keratoconus is commonly treated by:", ["DMEK", "DALK or PK", "Glycerol grafts", "Limbal grafts"], 1, "Stromal disease."),
  ("Glycerol-preserved cornea is suitable for:", ["Optical PK", "Tectonic grafts", "DMEK", "DSAEK"], 1, "No live cells."),
  ("Fuchs dystrophy is now mostly treated with:", ["PK", "Endothelial keratoplasty", "DALK", "Patch graft"], 1, "DSAEK/DMEK."),
  ("Primary graft failure is linked to:", ["Patient age only", "Donor tissue quality and handling", "Weather", "Spectacles"], 1, "Report all cases."),
  ("RSVP stands for:", ["A party invite", "Redness, sensitivity to light, vision loss, pain", "Retinal surgery", "None"], 1, "Rejection warning."),
  ("Limbal grafts treat:", ["Fuchs", "Limbal stem cell deficiency", "Keratoconus", "Myopia"], 1, "Stem cells.")]))

M.append(dict(n=3, slug='eye-donation-programmes-grief-counselling', title='Eye Donation Programmes and Grief Counselling',
 crno='Donor procurement: voluntary donation, hospital cornea retrieval programme, grief counselling, consent, awareness',
 k60=['Most usable corneas in India come from hospital-based programmes where trained counsellors approach families after a death.', 'Consent comes from the next of kin, even if the person pledged; respect the family’s decision.',
      'Approach with empathy, at the right time and place, with clear facts: no disfigurement, no delay to funeral, no cost, no payment.', 'Myths and religious concerns should be answered respectfully; all major religions in India accept eye donation.'],
 body='''
<h2 class="grad-section">Sources of donor eyes</h2>
''' + tb(['Programme', 'How it works', 'Notes'], [['Voluntary donation', 'Family calls the eye bank after a death (often after a pledge)', 'Delays and home retrievals; tissue quality variable'], ['Hospital Cornea Retrieval Programme (HCRP)', 'Counsellors in partner hospitals identify deaths and approach families', 'Younger donors, faster retrieval, better tissue; major source'], ['Medico-legal cases', 'Deaths needing post-mortem; retrieval with police/forensic permission as per law', 'Coordination with forensic departments'], ['Pledging', 'People register intent', 'Raises awareness; family consent still needed']]) + '''
<h2 class="grad-section">Grief counselling approach</h2>
<ol><li><b>Prepare:</b> know the death details, check basic suitability with the medical team, choose a quiet private space.</li><li><b>Introduce</b> yourself and offer condolences; let the family speak; listen.</li>
<li><b>Raise eye donation</b> as an opportunity to help others see, in simple words.</li><li><b>Answer questions:</b> takes about 20–30 minutes, face is not disfigured, eyes are closed afterwards, no cost, no payment, any age, glasses or cataract surgery are no barrier, the family can meet the team.</li>
<li><b>Respect the answer</b>; never pressure. Thank the family whatever they decide.</li><li><b>If consent is given:</b> written consent signed by next of kin, witnessed; arrange retrieval quickly; keep the family informed; send a thank-you letter (without recipient details).</li></ol>
<h2 class="grad-section">Common myths and answers</h2>
''' + tb(['Myth', 'Fact'], [['The face will be disfigured', 'Careful retrieval and eye caps keep appearance natural'], ['It delays the funeral', 'Retrieval takes under an hour and is done at home or hospital'], ['Old people or those with glasses cannot donate', 'Age and glasses are usually no barrier; the bank checks suitability'], ['Religion forbids it', 'Major faiths in India support organ and tissue donation as charity'], ['Eyes are sold', 'Buying or selling is illegal; tissue is given free to patients (processing costs may be covered differently)'], ['The whole eye is transplanted', 'Only the cornea (and sometimes sclera) is used']]) + '''
<h2 class="grad-section">Awareness and community work</h2>
<ul><li>National Eye Donation Fortnight (25 August to 8 September) each year in India.</li><li>Talks in schools, colleges, religious places, workplaces; pledge drives; media.</li><li>Training doctors, nurses and mortuary staff to notify deaths early.</li>
<li>Toll-free numbers and helplines; local eye bank contacts on notices. The national organ and tissue donation helpline is run by NOTTO.</li></ul>
<h2 class="grad-section">What families should do (to teach the public)</h2>
<ul><li>Call the nearest eye bank as soon as possible after death.</li><li>Close the eyes, cover them with moist cotton, switch off ceiling fans, raise the head with a pillow, and switch on air conditioning if available.</li>
<li>Keep the death certificate or doctor’s note ready.</li></ul>
<p>Patient page: <a href="eyedonation.html">eye donation</a>.</p>
''',
 practice=[('Who gives consent for eye donation after death?', 'The next of kin, even if the person had pledged.'),
  ('What is HCRP?', 'Hospital Cornea Retrieval Programme: counsellors in hospitals approach families after deaths, improving tissue quality and numbers.'),
  ('What should families do while waiting for the eye bank team?', 'Close eyes, place moist cotton over lids, switch off fans, raise the head, keep the room cool.'),
  ('Name three myths about eye donation.', 'Disfigurement, delay of funeral, age or glasses preventing donation (also religion, selling).'),
  ('When is National Eye Donation Fortnight?', '25 August to 8 September.')],
 test=[("Most good-quality donor corneas in India come from:", ["Voluntary home calls only", "Hospital cornea retrieval programmes", "Imports", "Living donors"], 1, "HCRP."),
  ("A pledge without family consent at death:", ["Is enough", "Still needs next of kin consent", "Is illegal", "Means automatic retrieval"], 1, "Family decides."),
  ("Grief counselling should be done:", ["In a crowded corridor", "In a quiet private space with empathy", "By phone only", "Before death"], 1, "Respect."),
  ("Payment for eyes is:", ["Allowed", "Illegal", "Encouraged", "Required"], 1, "THOA prohibits commercial dealing."),
  ("While waiting for the team, ceiling fans should be:", ["On high", "Switched off", "Irrelevant", "Pointed at the face"], 1, "Prevent drying."),
  ("Eye donation takes about:", ["5 hours", "Under an hour", "2 days", "1 week"], 1, "Quick."),
  ("National Eye Donation Fortnight begins on:", ["1 January", "25 August", "14 November", "10 October"], 1, "Ends 8 September."),
  ("If the family refuses, the counsellor should:", ["Insist", "Thank them and respect the decision", "Ask the police", "Leave without a word"], 1, "Ethics.")]))

M.append(dict(n=4, slug='law-regulation-standards', title='Law, Regulation and Standards for Eye Banking',
 crno='Regulatory framework: Indian law (THOA and rules), NOTTO network, EBAI standards; international standards (EBAA, EEBA)',
 k60=['India: Transplantation of Human Organs and Tissues Act, 1994 (amended 2011) and Rules 2014 govern donation, retrieval and eye bank registration.', 'Commercial dealing in human tissue is a crime; consent and documentation are mandatory.',
      'NOTTO (national), ROTTOs (regional) and SOTTOs (state) coordinate donation and registries.', 'Professional standards: Eye Bank Association of India (EBAI) medical standards; EBAA Medical Standards (USA); EEBA (Europe).'],
 body='''
<h2 class="grad-section">Indian law</h2>
<ul><li><b>Transplantation of Human Organs Act, 1994</b>, amended in 2011 to include tissues (now the Transplantation of Human Organs and Tissues Act, THOA), with the <b>Transplantation of Human Organs and Tissues Rules, 2014</b>.</li>
<li>Key points: consent by the person in life or next of kin after death; registration of eye banks and retrieval centres with the appropriate authority; trained technicians may retrieve corneas under the rules; records and reporting; prohibition of commercial dealing with penalties.</li>
<li>Medico-legal cases: retrieval coordinated so it does not interfere with post-mortem, with permissions as required.</li><li>The <b>National Organ and Tissue Transplant Organisation (NOTTO)</b> under the Ministry of Health maintains the national network and registry with regional (ROTTO) and state (SOTTO) organisations.</li>
<li>The <b>National Programme for Control of Blindness and Visual Impairment</b> provides grant support for eye banks and eye donation centres in the public and NGO sectors.</li></ul>
<h2 class="grad-section">Standards</h2>
''' + tb(['Body', 'Scope'], [['Eye Bank Association of India (EBAI)', 'Medical standards, training, accreditation guidance for Indian eye banks'], ['Eye Bank Association of America (EBAA)', 'Medical Standards and Procedures Manual; accreditation; CEBT certification'], ['European Eye Bank Association (EEBA)', 'Minimum medical standards in Europe; EU tissue directives'], ['FDA (USA)', 'Regulations for human cells and tissues (donor screening, testing)']]) + '''
<h2 class="grad-section">Eye bank structure in India</h2>
<ul><li><b>Eye donation centre:</b> retrieves and sends tissue to an eye bank.</li><li><b>Eye bank:</b> retrieves, evaluates, processes, stores and distributes tissue, with a medical director and trained staff, laminar flow, slit lamp, specular microscope and refrigeration.</li>
<li>Links with corneal surgeons and hospitals for distribution; records and reports to authorities.</li></ul>
<h2 class="grad-section">Ethical principles</h2>
<ul><li>Informed, voluntary consent; respect for the donor body; confidentiality of donor and recipient identities; fair and transparent allocation; no commercial gain.</li><li>Tissue should go first to optical needs where suitable; surplus or unsuitable tissue to research or training with consent.</li></ul>
<p class="small">The details of rules change: always follow the latest notification and your state authority’s guidance.</p>
''',
 practice=[('Which Indian law governs eye donation?', 'The Transplantation of Human Organs and Tissues Act, 1994 (amended 2011) and the 2014 Rules.'),
  ('What is NOTTO?', 'The National Organ and Tissue Transplant Organisation, which coordinates the national network and registry.'),
  ('Is selling corneas legal?', 'No; commercial dealing is prohibited with penalties.'),
  ('Name two professional standards bodies.', 'EBAI (India), EBAA (USA) (also EEBA).'),
  ('What is the difference between an eye donation centre and an eye bank?', 'A donation centre retrieves and sends tissue; an eye bank evaluates, processes, stores and distributes.')],
 test=[("THOA was amended to include tissues in:", ["1994", "2011", "2020", "1980"], 1, "Rules 2014."),
  ("NOTTO is a:", ["Private company", "National government organisation for organ and tissue transplant", "Eye drop brand", "Hospital"], 1, "Under MoHFW."),
  ("Commercial dealing in corneas is:", ["Encouraged", "A criminal offence", "Allowed for NGOs", "Allowed abroad only"], 1, "Prohibited."),
  ("EBAA publishes:", ["Driving rules", "Medical Standards and Procedures Manual", "Spectacle standards", "Drug prices"], 1, "USA."),
  ("Recipient identity should be shared with donor families:", ["Always", "Not without consent and policy", "On social media", "By phone"], 1, "Confidentiality."),
  ("Eye banks in India must be:", ["Unregistered", "Registered with the appropriate authority", "Run by police", "Abroad"], 1, "Under THOA rules."),
  ("Grant support for eye banks in India comes partly from:", ["NPCBVI", "Income tax", "WHO only", "None"], 0, "National programme."),
  ("Tissue unsuitable for transplant may be used for research:", ["Without consent", "With appropriate consent", "Never", "For sale"], 1, "Ethics.")]))

M.append(dict(n=5, slug='donor-screening-contraindications-serology', title='Donor Screening, Contraindications and Serology',
 crno='Donor eligibility: medical and social history, physical examination, contraindications, blood testing, plasma dilution',
 k60=['Screen every donor: medical records, family interview, physical examination, blood tests.', 'Absolute exclusions include unknown cause of death, prion disease risk, rabies, HIV, hepatitis B or C, active leukaemia or lymphoma, retinoblastoma and some eye diseases.',
      'Serology: HIV-1/2, hepatitis B surface antigen, hepatitis C, syphilis (plus others by standard); sample taken as soon as possible after death.', 'Check for haemodilution if large volumes of fluids or blood were given before death.'],
 body='''
<h2 class="grad-section">Donor screening steps</h2>
<ol><li>Medical records: cause of death, diagnoses, medicines, transfusions and fluids, surgery, infections.</li><li>Family interview (medical and social history questionnaire): travel, high-risk behaviours, dementia or neurological disease, previous eye surgery.</li>
<li>Physical examination: signs of infection, injection drug use, jaundice, skin lesions, tattoos, trauma to the eyes.</li><li>Blood sample for serology.</li><li>Eye examination (pen torch, slit lamp later).</li></ol>
<h2 class="grad-section">Common contraindications (follow your bank’s current standards)</h2>
''' + tb(['Category', 'Examples'], [['Unknown cause of death', 'Death without established cause'], ['Prion and neurological', 'Creutzfeldt–Jakob disease or risk (family history, dura mater grafts, pituitary hormone), dementia of unknown cause, active encephalitis, progressive multifocal leukoencephalopathy'], ['Infections', 'Rabies, HIV, hepatitis B or C, active septicaemia (by some standards), congenital rubella, active syphilis, Reye syndrome'], ['Malignancy', 'Active leukaemia or lymphoma, retinoblastoma, malignant tumours of the anterior segment'], ['Eye conditions', 'Intrinsic eye disease (e.g. active inflammation, keratoconus, previous refractive surgery for PK/ALK use), corneal scars in the optical zone'], ['Behavioural risk', 'As defined by national standards (e.g. recent injection drug use)']]) + '''
<p>Some conditions exclude only some uses (e.g. previous LASIK excludes PK and anterior lamellar use but some standards allow EK). Age limits are set by each bank (commonly 2–75 or similar).</p>
<h2 class="grad-section">Serology</h2>
<ul><li>Tests: HIV-1/2 antibodies (± nucleic acid testing), hepatitis B surface antigen (± core antibody), hepatitis C antibodies (± NAT), syphilis; others by standard.</li><li>Sample: post-mortem blood taken as soon as possible (standards set an outer limit, often within hours to 24 hours) from a central vein or heart puncture by trained staff, or an ante-mortem sample if available.</li>
<li><b>Plasma dilution:</b> if the donor received large volumes of blood, colloids or crystalloids shortly before death, the sample may be diluted and give false negatives; use an algorithm to check and use a pre-transfusion sample if needed.</li><li>Tissue cannot be released until serology is negative and documented.</li></ul>
<h2 class="grad-section">Documentation</h2>
<p>Every screening item is recorded, signed and reviewed by the medical director before release. Keep records for the period required by law (often many years) for traceability.</p>
''',
 practice=[('Why is unknown cause of death a contraindication?', 'Unrecognised infectious or neurological disease (including prions) could be transmitted.'),
  ('Which serology tests are standard?', 'HIV-1/2, hepatitis B surface antigen, hepatitis C antibody, syphilis (plus NAT and others by standard).'),
  ('What is plasma dilution and why does it matter?', 'Large infusions before death dilute the blood sample, risking false-negative tests.'),
  ('Does previous LASIK exclude all uses?', 'It excludes PK and anterior lamellar use; some standards allow EK.'),
  ('Name a prion-risk history.', 'Family history of CJD, receipt of human pituitary hormones or dura mater grafts.')],
 test=[("Rabies in the donor is:", ["Acceptable", "An absolute contraindication", "Only a problem for sclera", "Irrelevant"], 1, "Transmitted by corneas historically."),
  ("CJD risk excludes donation because:", ["It causes myopia", "Prions may be transmitted", "It is common", "It affects only sclera"], 1, "Prion disease."),
  ("Tissue release requires:", ["Slit lamp only", "Negative documented serology and complete screening", "Family approval only", "Recipient's request"], 1, "Medical director review."),
  ("Plasma dilution can cause:", ["False positives", "False-negative serology", "Better tissue", "Nothing"], 1, "Algorithm check."),
  ("Retinoblastoma in the donor:", ["Is acceptable", "Is a contraindication", "Only excludes sclera", "Improves tissue"], 1, "Malignancy of the eye."),
  ("Previous cataract surgery in the donor is:", ["Always a contraindication", "Usually acceptable after evaluation", "Illegal", "Required"], 1, "Check endothelium."),
  ("A family interview collects:", ["Recipient details", "Medical and social history of the donor", "Payment details", "Funeral plans only"], 1, "Questionnaire."),
  ("Active leukaemia in the donor:", ["Is fine", "Is a contraindication", "Is preferred", "Needs no record"], 1, "Malignancy.")]))
