# "Practise this" links and short case quizzes for the clinical protocols (21 Dec 2026). Original text.
# Rendered by ph.extras(); applied to existing pages by _dev/tools/protocol_extras.py.
# prac: (simulator page, link text, what to practise there). quiz: q, o (options), a (index of the answer), e (explanation).
X = {}

X['allergic-eye-disease-protocol.html'] = dict(
 prac=[('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'evert the lid and grade papillae; tell allergy from infection'),
       ('goldmann-applanation-tonometry-simulator.html', 'Applanation tonometry', 'the pressure check every child on steroid drops needs')],
 quiz=[dict(q='A 9-year-old boy in Ahmedabad has itchy eyes every summer, ropy mucus and cobblestone papillae under the upper lids. Vision is 6/6 and the cornea is clear. Best long-term plan?', o=['Dexamethasone drops four times a day until the summer ends', 'A dual-acting drop, cold compresses and cyclosporine or tacrolimus drops, with steroid pulses only for flares', 'Oral antihistamine alone', 'Topical antibiotic drops'], a=1, e='This is vernal keratoconjunctivitis. Steroid-sparing drops control it over the years; steroids are short pulses with a stop date and a pressure check.'),
       dict(q='A girl using chemist-bought dexamethasone drops for two years has a pressure of 34 mmHg in both eyes. What is the first step?', o=['Stop the steroid (switch to a steroid-sparing drop), start pressure-lowering drops and check the discs and fields', 'Double the steroid to control the allergy', 'Observe; children do not get glaucoma', 'Book a trabeculectomy at once'], a=0, e='Steroid-induced glaucoma: remove the cause, lower the pressure, document the discs, and give the family a written plan so refills stop.'),
       dict(q='A child with VKC has a grey-white oval plaque ulcer on the upper cornea and cannot open the eye. Next step?', o=['Antihistamine drops and review in a month', 'Same-day or next-day ophthalmology review for a shield ulcer', 'Contact lens trial', 'Stop all drops'], a=1, e='A shield ulcer threatens vision; it needs intensive treatment and sometimes plaque removal.')])

X['blepharokeratoconjunctivitis-protocol.html'] = dict(
 prac=[('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'lid margins, meibomian glands and marginal infiltrates'),
       ('dry-eye-workup-simulator.html', 'Dry eye work-up simulator', 'tear break-up time and staining')],
 quiz=[dict(q='A 7-year-old has recurrent chalazia, red lid margins and a small peripheral corneal infiltrate with a clear zone from the limbus. Likely diagnosis?', o=['Bacterial keratitis', 'Blepharokeratoconjunctivitis with a marginal (immune) infiltrate', 'Herpes simplex dendrite', 'Vernal keratoconjunctivitis'], a=1, e='Marginal infiltrates with a clear zone at the limbus are immune reactions to lid-margin bacteria; lid hygiene is the base of treatment.'),
       dict(q='First-line long-term treatment for childhood blepharokeratoconjunctivitis?', o=['Daily warm compresses and lid hygiene, with topical or oral antibiotics such as erythromycin in flares', 'Lifelong steroid drops', 'Contact lenses', 'Punctal plugs'], a=0, e='Lid hygiene is daily and long term; antibiotics and short low-strength steroid courses treat flares.'),
       dict(q='Why is oral doxycycline avoided in a 6-year-old with BKC?', o=['It does not work on the lids', 'It stains developing teeth; use erythromycin or azithromycin instead', 'It causes allergy in all children', 'It is only available as drops'], a=1, e='Tetracyclines stain developing teeth, so macrolides are used in young children.')])

X['chalazion-protocol.html'] = dict(
 prac=[('eyelid-lumps-lid-position-simulator.html', 'Lid lumps and lid position simulator', 'tell a chalazion from a lump that needs a biopsy'),
       ('chalazion-evisceration-enucleation-simulator.html', 'Chalazion surgery', 'the incision and curettage steps')],
 quiz=[dict(q='A 30-year-old has a painless firm upper-lid lump for 6 weeks despite warm compresses. Next step?', o=['Incision and curettage (or a steroid injection)', 'Oral antibiotics for 6 weeks', 'Urgent CT', 'Leave it for a year'], a=0, e='A persistent chalazion after a month or more of compresses is usually drained.'),
       dict(q='A 68-year-old has a third recurrence of a "chalazion" in the same place with lash loss. What must you do?', o=['Drain it again', 'Send tissue for histology: sebaceous gland carcinoma can mimic a chalazion', 'Inject steroid', 'Prescribe lid hygiene only'], a=1, e='Recurrence in the same place, lash loss or an older patient means a biopsy.'),
       dict(q='A child with a chalazion has spreading lid swelling, fever and pain on eye movement. What is it?', o=['A large chalazion', 'Possible orbital cellulitis: urgent assessment', 'Allergy', 'A stye'], a=1, e='Pain on eye movement, fever or reduced vision with lid swelling suggests orbital cellulitis.')])

X['chemical-eye-injury-protocol.html'] = dict(
 prac=[('chemical-eye-injury-emergency-simulator.html', 'Chemical injury simulator', 'irrigation, pH checks and grading'),
       ('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'limbal ischaemia and epithelial loss')],
 quiz=[dict(q='A worker runs into the clinic after lime splashed into his eye. What do you do first?', o=['Take a full history and check visual acuity', 'Start irrigation at once and keep going until the pH is neutral', 'Instil antibiotic ointment and pad the eye', 'Refer to the hospital without treatment'], a=1, e='Irrigation comes before everything else, including measuring the vision; check the pH and sweep the fornices.'),
       dict(q='After irrigation the pH is 7.2. Ten minutes later it is 8.5. Why, and what next?', o=['Normal drift; stop', 'Particles left in the fornices: evert the lids (double-evert the upper lid), remove the particles and irrigate again', 'Measure again next day', 'Give oral vitamin C only'], a=1, e='Retained alkali particles keep releasing; clear the fornices and keep irrigating.'),
       dict(q='Which finding means a severe injury with a poor outlook?', o=['Mild conjunctival redness', 'Limbal blanching over more than half the circumference', 'Small corneal abrasion', 'Watering'], a=1, e='The extent of limbal ischaemia predicts limbal stem cell failure.')])

X['concussion-vision-triage-protocol.html'] = dict(
 prac=[('npa-npc-accommodation-simulator.html', 'NPA, NPC and accommodation', 'near point of convergence and accommodation'),
       ('neuro-ophthalmology-bedside-examination-simulator.html', 'Bedside neuro-ophthalmology simulator', 'fields, pupils and colour at the bedside')],
 quiz=[dict(q='A teenager 3 weeks after a sports concussion gets headaches and loses his place when reading. NPC is 16 cm. Most likely visual problem?', o=['Convergence insufficiency after concussion', 'Retinal detachment', 'Optic neuritis', 'Myopia'], a=0, e='Convergence and accommodation problems are common after concussion; treat with vergence therapy.'),
       dict(q='After a head injury a patient has new double vision and one pupil is larger. What next?', o=['Reading glasses', 'Urgent assessment and imaging: a third nerve palsy after trauma can mean a bleed', 'Review in 3 months', 'Eye drops'], a=1, e='A new third nerve palsy or a dilated pupil after head injury is an emergency.'),
       dict(q='Which test is simple and useful at the first concussion visit?', o=['Near point of convergence', 'Electroretinogram', 'Corneal topography', 'Specular microscopy'], a=0, e='NPC, accommodation, saccades and pursuit are quick bedside tests.')])

X['congenital-cataract-protocol.html'] = dict(
 prac=[('amblyopia-paediatric-cataract-decision-simulator.html', 'Amblyopia and congenital cataract', 'timing of surgery and patching'),
       ('childrens-eye-examination-simulator.html', 'Children’s eye examination simulator', 'the red reflex test')],
 quiz=[dict(q='A 3-week-old has a dense central cataract in one eye and a dull red reflex. When should surgery be done?', o=['At school age', 'Early, ideally by about 6 weeks of age for a dense unilateral cataract', 'Only if both eyes are affected', 'After the baby walks'], a=1, e='Dense unilateral cataract needs surgery early to avoid deep amblyopia, then optical correction and patching.'),
       dict(q='After cataract surgery in a baby, what matters most for vision?', o=['Nothing more is needed', 'Immediate optical correction (contact lens or glasses) and patching, with regular checks for glaucoma', 'Oral steroids for a year', 'Waiting for the eye to grow'], a=1, e='Aphakic correction and amblyopia treatment start at once; aphakic glaucoma is a lifelong risk.'),
       dict(q='Bilateral congenital cataracts in a baby with a family history. Which test is part of the work-up?', o=['None', 'Paediatric assessment for systemic or metabolic causes (for example galactosaemia, TORCH) when there is no family history; genetics when there is', 'Hess chart', 'Gonioscopy only'], a=1, e='Bilateral cataracts may be inherited or part of a systemic disease; the work-up depends on the history.')])

X['congenital-dacryocystocele-protocol.html'] = dict(
 prac=[('watering-eye-syringing-probing-simulator.html', 'Watering eye: syringing and probing simulator', 'probing and the anatomy of the duct')],
 quiz=[dict(q='A 5-day-old has a bluish swelling below the medial canthus and is breathing noisily. Most likely?', o=['Haemangioma', 'Dacryocystocele with an intranasal cyst blocking the nose', 'Dermoid', 'Chalazion'], a=1, e='A bluish medial canthal swelling at birth is a dacryocystocele; an intranasal cyst can block breathing in a newborn.'),
       dict(q='The swelling becomes red, hot and tender and the baby has a fever. Next step?', o=['Massage and review in a month', 'Same-day admission for intravenous antibiotics and early probing or cyst marsupialisation', 'Warm compress only', 'Topical drops only'], a=1, e='Dacryocystitis in a newborn can spread fast; treat as an emergency.'),
       dict(q='First step for an uninfected dacryocystocele in a well baby?', o=['Gentle massage and close review for 1–2 weeks; probing if it does not settle', 'Immediate DCR', 'Incise through the skin', 'Ignore it'], a=0, e='Many resolve with massage; probing is next.')])

X['congenital-nasolacrimal-duct-obstruction-protocol.html'] = dict(
 prac=[('watering-eye-syringing-probing-simulator.html', 'Watering eye: syringing and probing simulator', 'dye disappearance, probing and syringing')],
 quiz=[dict(q='A 4-month-old has had a watery eye with sticky discharge since birth; the eye is white. Plan?', o=['Lacrimal sac massage and cleaning; most resolve by 12 months', 'Immediate probing under general anaesthetic', 'Long-term antibiotic drops', 'CT of the orbits'], a=0, e='Most congenital duct obstructions open by the first birthday.'),
       dict(q='A 4-month-old with a watery eye also has photophobia and a large hazy cornea. What must you exclude?', o=['Allergy', 'Congenital glaucoma', 'Conjunctivitis', 'Blocked tear duct'], a=1, e='Watering with photophobia and a big or hazy cornea is congenital glaucoma until proved otherwise.'),
       dict(q='When is probing usually offered?', o=['At birth', 'Around 12 months if still watering, or earlier for recurrent infections', 'Only after age 10', 'Never'], a=1, e='Probing around 12 months has a high success rate.')])

X['corneal-abrasion-foreign-body-protocol.html'] = dict(
 prac=[('corneal-foreign-body-removal-simulator.html', 'Corneal foreign body simulator', 'removal and rust rings'),
       ('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'fluorescein staining')],
 quiz=[dict(q='A welder felt something hit his eye while grinding metal; vision is normal. What must you check?', o=['Nothing; give drops', 'High-velocity injury: look for a penetrating wound and consider an X-ray or CT for an intraocular foreign body', 'Intraocular pressure only', 'Colour vision'], a=1, e='Grinding or hammering metal can drive a fragment into the eye; examine carefully and image if in doubt.'),
       dict(q='A contact lens wearer has a corneal abrasion. Antibiotic choice?', o=['None', 'An anti-pseudomonal drop such as a fluoroquinolone; no patching; stop lens wear', 'Steroid drops', 'Pad the eye overnight'], a=1, e='Contact lens abrasions risk Pseudomonas keratitis; never patch them.'),
       dict(q='Which should never be given to take home after an abrasion?', o=['Lubricants', 'Topical anaesthetic drops', 'Antibiotic ointment', 'Oral painkillers'], a=1, e='Repeated anaesthetic drops delay healing and can cause severe keratopathy.')])

X['craniosynostosis-eye-protocol.html'] = dict(
 prac=[('childrens-eye-examination-simulator.html', 'Children’s eye examination simulator', 'vision, fixation and discs in young children'),
       ('strabismus-motility-syndromes-simulator.html', 'Strabismus and motility simulator', 'V patterns and oblique overaction')],
 quiz=[dict(q='A child with Crouzon syndrome has new headaches and the discs look swollen. What do you suspect?', o=['Raised intracranial pressure: urgent craniofacial and neurosurgical review', 'Migraine', 'Refractive error', 'Normal for the syndrome'], a=0, e='Raised intracranial pressure is common in syndromic craniosynostosis and threatens sight.'),
       dict(q='A child with exorbitism cannot close the eyes fully during sleep. Risk?', o=['None', 'Exposure keratopathy: lubricate, protect and watch for ulcers', 'Glaucoma', 'Cataract'], a=1, e='Shallow orbits and proptosis expose the cornea.'),
       dict(q='Which strabismus pattern is typical in craniosynostosis?', o=['A pattern with superior oblique overaction', 'V pattern with apparent inferior oblique overaction', 'Duane type 1', 'Brown syndrome'], a=1, e='Extorted orbits change the muscle pulls and give a V pattern.')])

X['diplopia-protocol.html'] = dict(
 prac=[('extraocular-muscles-3d-simulator.html', 'Eye muscles and palsies in 3D', 'see each palsy in nine gazes; spot the weak muscle'),
       ('parks-three-step-test-simulator.html', 'Parks three-step test', 'find the weak vertical muscle'),
       ('hess-chart-practice-interpretation.html', 'Hess charts', 'read the chart with teaching colours')],
 quiz=[dict(q='First question in a patient with double vision?', o=['Which eye is weaker?', 'Does it go when one eye is covered?', 'Is it worse in the morning?', 'Is there a family history?'], a=1, e='Monocular diplopia (persists with one eye covered) is optical: cataract, cornea, refractive error. Binocular diplopia is a misalignment.'),
       dict(q='A 50-year-old has sudden horizontal double vision worse at distance and on looking right; the right eye does not abduct. Most likely?', o=['Right sixth nerve palsy', 'Left sixth nerve palsy', 'Right fourth nerve palsy', 'Right third nerve palsy'], a=0, e='Esotropia worse at distance and in right gaze with poor right abduction: right lateral rectus (sixth nerve).'),
       dict(q='A painful third nerve palsy with a dilated pupil. Next step?', o=['Review in 3 months', 'Same-day CT or MR angiography for a posterior communicating artery aneurysm', 'Check glucose only', 'Prism glasses'], a=1, e='Pupil-involving third nerve palsy is an aneurysm until proved otherwise.')])

X['flashes-floaters-retinal-detachment-protocol.html'] = dict(
 prac=[('fundus-examination-90d-20d-simulator.html', 'Fundus 90D/20D simulator', 'examine the periphery'),
       ('three-mirror-goldmann-lens-simulator.html', 'Three-mirror lens simulator', 'find a tear in the far periphery'),
       ('retinal-detachment-surgery-choice-simulator.html', 'Retinal detachment: which operation', 'choose the operation')],
 quiz=[dict(q='A 58-year-old has new floaters and flashes for 2 days. Vision is normal. Next step?', o=['Reassure without examination', 'Dilated examination of the whole retina, including the periphery, within 24 hours', 'Review in 3 months', 'Glasses'], a=1, e='Acute posterior vitreous detachment can tear the retina; examine with indentation or a three-mirror lens.'),
       dict(q='Pigment cells in the anterior vitreous ("tobacco dust") after a PVD suggest:', o=['Nothing', 'A retinal tear until proved otherwise', 'Uveitis', 'Diabetes'], a=1, e='Shafer’s sign is strongly linked with a retinal break.'),
       dict(q='A horseshoe tear is found with no subretinal fluid. Treatment?', o=['Observe', 'Laser retinopexy (or cryotherapy) around the tear soon', 'Vitrectomy at once', 'Steroid drops'], a=1, e='Sealing a symptomatic tear prevents detachment.')])

X['leukocoria-retinoblastoma-protocol.html'] = dict(
 prac=[('childrens-eye-examination-simulator.html', 'Children’s eye examination simulator', 'the red reflex test'),
       ('ocular-oncology-naevus-melanoma-retinoblastoma-simulator.html', 'Ocular oncology decisions', 'retinoblastoma cases')],
 quiz=[dict(q='A mother shows a photo where her 18-month-old’s left pupil looks white. The eye is quiet. What next?', o=['Reassure: camera flash', 'Urgent dilated examination within days: retinoblastoma until proved otherwise', 'Glasses', 'Review in 6 months'], a=1, e='A white reflex in a child needs urgent specialist examination.'),
       dict(q='Which imaging is preferred to confirm retinoblastoma and look at the optic nerve?', o=['CT scan', 'Ultrasound and MRI (avoid CT radiation, especially in heritable disease)', 'X-ray', 'OCT only'], a=1, e='Ultrasound shows calcification; MRI shows optic nerve and brain involvement without radiation.'),
       dict(q='A child treated for unilateral retinoblastoma has a parent who had it. What about siblings?', o=['No need to examine them', 'Genetic counselling and regular examination of siblings from birth', 'Only if they have symptoms', 'A single check at age 10'], a=1, e='Heritable retinoblastoma (RB1) needs family screening.')])

X['microbial-keratitis-protocol.html'] = dict(
 prac=[('corneal-scraping-culture-simulator.html', 'Corneal scraping and culture', 'take the sample and read the stains'),
       ('microbial-keratitis-treatment-decision-simulator.html', 'Microbial keratitis decisions', 'choose and adjust treatment'),
       ('atypical-keratitis-diagnosis-simulator.html', 'Atypical keratitis diagnosis', 'fungi, Acanthamoeba and other organisms')],
 quiz=[dict(q='A farmer has a corneal ulcer with feathery edges and satellite lesions after a vegetable injury. Most likely organism?', o=['Pseudomonas', 'Filamentous fungus', 'Herpes simplex', 'Staphylococcus'], a=1, e='Vegetable trauma, feathery margins and satellites suggest a filamentous fungus; scrape and start natamycin.'),
       dict(q='What do you do before starting treatment for a large central ulcer?', o=['Nothing', 'Scrape for Gram and KOH stains and culture', 'Start steroids', 'Patch the eye'], a=1, e='Scraping guides treatment and helps if the ulcer does not respond.'),
       dict(q='A contact lens wearer has severe pain out of proportion to a small ulcer and a ring infiltrate. Suspect:', o=['Acanthamoeba', 'Allergy', 'Dry eye', 'Bacterial conjunctivitis'], a=0, e='Pain out of proportion, a ring infiltrate and lens wear with tap water suggest Acanthamoeba.')])

X['open-globe-injury-protocol.html'] = dict(
 prac=[('corneal-laceration-suturing-simulator.html', 'Corneal laceration suturing', 'repair steps'),
       ('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'Seidel test and signs of a penetrating injury')],
 quiz=[dict(q='A child poked by a stick has a peaked pupil and a dark spot at the limbus. What do you avoid?', o=['A rigid shield', 'Pressing on the eye, tonometry and eye drops', 'Tetanus check', 'Keeping the child fasting'], a=1, e='Suspected open globe: shield, no pressure, no drops, fast, antibiotics and urgent repair.'),
       dict(q='Which test confirms a leak from a corneal wound?', o=['Schirmer test', 'Seidel test with fluorescein', 'Applanation tonometry', 'Gonioscopy'], a=1, e='Aqueous diluting the fluorescein stream shows a leak.'),
       dict(q='A hammering injury with a tiny entry wound. Which imaging?', o=['MRI', 'CT of the orbits (never MRI when a metal foreign body is possible)', 'No imaging', 'OCT'], a=1, e='MRI can move a metal foreign body; CT finds it.')])

X['ophthalmia-neonatorum-protocol.html'] = dict(
 prac=[('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'conjunctivitis and corneal involvement')],
 quiz=[dict(q='A 3-day-old has severe purulent discharge and swollen lids. Most dangerous cause?', o=['Chlamydia', 'Gonococcus: it can perforate the cornea within days', 'Blocked tear duct', 'Chemical (silver nitrate)'], a=1, e='Gonococcal ophthalmia appears in the first days and needs urgent systemic treatment.'),
       dict(q='Treatment of gonococcal ophthalmia neonatorum?', o=['Topical antibiotic alone', 'Systemic ceftriaxone (single dose) with frequent saline irrigation, and treatment of the parents', 'Steroid drops', 'Observation'], a=1, e='Systemic treatment is essential; treat the mother and partner too.'),
       dict(q='Conjunctivitis at 10 days of age with a mild cough. Likely organism and treatment?', o=['Chlamydia trachomatis: oral erythromycin (or azithromycin), which also treats pneumonitis', 'Gonococcus: topical drops', 'Virus: no treatment', 'Allergy: antihistamine'], a=0, e='Chlamydia appears later (5–14 days) and can cause pneumonitis; treat systemically.')])

X['orbital-preseptal-cellulitis-protocol.html'] = dict(
 prac=[('proptosis-orbit-examination-simulator.html', 'Proptosis and orbit simulator', 'proptosis, eye movements and optic nerve function'),
       ('rapd-swinging-flashlight-simulator.html', 'RAPD simulator', 'the swinging torch test for optic nerve involvement')],
 quiz=[dict(q='Which sign separates orbital from preseptal cellulitis?', o=['Lid swelling', 'Pain on eye movement, limited movement, proptosis or reduced vision', 'Redness of the lid', 'Fever alone'], a=1, e='These signs mean the infection is behind the septum: admit and give intravenous antibiotics.'),
       dict(q='A child with orbital cellulitis has new reduced vision and an RAPD. Next?', o=['Continue oral antibiotics', 'Urgent CT and surgical drainage of a subperiosteal abscess', 'Steroids alone', 'Review tomorrow'], a=1, e='Optic nerve compression needs urgent imaging and drainage.'),
       dict(q='Commonest source of orbital cellulitis in children?', o=['Dental infection', 'Ethmoid sinusitis', 'Insect bite', 'Conjunctivitis'], a=1, e='The thin lamina papyracea lets ethmoid infection spread into the orbit.')])

X['papilloedema-protocol.html'] = dict(
 prac=[('perimetry-practice-visual-field-interpretation.html', 'Visual fields (perimetry)', 'enlarged blind spots and the pathway explorer'),
       ('fundus-examination-90d-20d-simulator.html', 'Fundus 90D/20D simulator', 'swollen discs'),
       ('oct-practice-interpretation.html', 'OCT', 'RNFL thickness')],
 quiz=[dict(q='A young woman with headaches has bilateral swollen discs, normal acuity and enlarged blind spots. First step?', o=['Glasses', 'Measure the blood pressure and arrange urgent brain imaging with venography', 'Lumbar puncture first', 'Reassure'], a=1, e='Exclude malignant hypertension and a mass or venous sinus thrombosis before lumbar puncture.'),
       dict(q='Imaging is normal; lumbar puncture opening pressure is 34 cm water with normal contents. Diagnosis?', o=['Idiopathic intracranial hypertension', 'Optic neuritis', 'Migraine', 'Pseudopapilloedema'], a=0, e='IIH: weight loss, acetazolamide and regular fields; surgery if vision is threatened.'),
       dict(q='Which test best tracks vision in papilloedema over time?', o=['Visual fields (and OCT RNFL)', 'Colour vision only', 'Hess chart', 'Intraocular pressure'], a=0, e='Field loss is the main sign of damage; acuity falls late.')])

X['periocular-infantile-haemangioma-protocol.html'] = dict(
 prac=[('childrens-eye-examination-simulator.html', 'Children’s eye examination simulator', 'fixation and amblyopia risk'),
       ('retinoscopy-simulator-practice.html', 'Retinoscopy simulator', 'measure induced astigmatism')],
 quiz=[dict(q='A 6-week-old has a growing upper-lid strawberry haemangioma covering the pupil. Risk?', o=['None; it will fade', 'Deprivation amblyopia (and astigmatism): treat promptly', 'Glaucoma', 'Cataract'], a=1, e='A lesion blocking the pupil or inducing astigmatism threatens vision.'),
       dict(q='First-line treatment for a sight-threatening periocular infantile haemangioma?', o=['Surgery at once', 'Oral propranolol with paediatric monitoring', 'Laser', 'Observation'], a=1, e='Propranolol shrinks most haemangiomas; monitor heart rate, blood pressure and glucose.'),
       dict(q='Which eye test matters at every visit?', o=['Retinoscopy for astigmatism and a fixation check for amblyopia', 'Gonioscopy', 'ERG', 'Tonometry'], a=0, e='Treat astigmatism and amblyopia alongside the lesion.')])

X['post-cataract-endophthalmitis-protocol.html'] = dict(
 prac=[('endophthalmitis-tap-and-inject-simulator.html', 'Endophthalmitis tap and inject', 'the vitreous tap and intravitreal antibiotics'),
       ('intracameral-antibiotic-mmc-dilution-simulator.html', 'Dilution drill', 'make up the doses')],
 quiz=[dict(q='Three days after cataract surgery a patient has pain, worse vision and a hypopyon. Next?', o=['Steroid drops and review in a week', 'Same day: vitreous tap and intravitreal vancomycin and ceftazidime', 'Oral antibiotics only', 'Cycloplegic drops only'], a=1, e='Acute endophthalmitis: tap and inject on the day of presentation.'),
       dict(q='Which antibiotic pair is standard intravitreally?', o=['Gentamicin and cefuroxime', 'Vancomycin 1 mg and ceftazidime 2.25 mg', 'Moxifloxacin and amphotericin', 'Penicillin and erythromycin'], a=1, e='Vancomycin covers Gram-positive and ceftazidime Gram-negative organisms.'),
       dict(q='When is immediate vitrectomy most clearly indicated?', o=['Vision of 6/12', 'Vision of light perception only', 'Mild pain', 'A small hypopyon with good vision'], a=1, e='The EVS found benefit from vitrectomy for light perception vision.')])

X['rop-screening-protocol.html'] = dict(
 prac=[('fundus-grading-dr-rop-practice.html', 'DR and ROP grading', 'stage, zone and plus disease'),
       ('rop-laser-treatment-simulator.html', 'ROP laser', 'treatment of type 1 ROP')],
 quiz=[dict(q='Which baby needs ROP screening in India?', o=['Only babies under 1000 g', 'Birth weight under 2000 g or under 34 weeks, and older babies with risk factors such as oxygen or sepsis', 'All term babies', 'Only babies on a ventilator'], a=1, e='Indian guidelines use wider criteria than Western ones because larger babies also develop ROP.'),
       dict(q='Zone I, any stage with plus disease. What is it and what next?', o=['Mild ROP: review in 4 weeks', 'Type 1 ROP: treat within 48–72 hours (laser or anti-VEGF)', 'Normal', 'Discharge'], a=1, e='Type 1 ROP needs prompt treatment.'),
       dict(q='When is the first screen usually done?', o=['At birth', 'By 20–30 days of life (within 4 weeks)', 'At 6 months', 'At discharge only'], a=1, e='Screening by day 20–30 catches aggressive ROP in time.')])

X['sudden-painless-vision-loss-protocol.html'] = dict(
 prac=[('rapd-swinging-flashlight-simulator.html', 'RAPD simulator', 'the swinging torch test and pupil pathway explorer'),
       ('fundus-examination-90d-20d-simulator.html', 'Fundus 90D/20D simulator', 'occlusions and haemorrhage'),
       ('ffa-icg-angiography-practice-interpretation.html', 'FFA and ICG angiography', 'perfusion and leakage')],
 quiz=[dict(q='A 70-year-old woman lost vision in one eye this morning; she has jaw pain on chewing and scalp tenderness. First action?', o=['Book an MRI', 'Check ESR and CRP and start high-dose steroids the same day for giant cell arteritis', 'Review in a week', 'Start aspirin only'], a=1, e='Giant cell arteritis can blind the other eye within days; treat on suspicion.'),
       dict(q='Sudden painless loss with a cherry-red spot. Diagnosis and urgent step?', o=['Central retinal vein occlusion: observe', 'Central retinal artery occlusion: a stroke; send for urgent stroke assessment', 'Retinal detachment: surgery', 'Optic neuritis: steroids'], a=1, e='CRAO is an eye stroke; look for its cause the same day.'),
       dict(q='A dense vitreous haemorrhage hides the retina. Which test?', o=['B-scan ultrasound to look for a retinal detachment or tear', 'OCT', 'Visual fields', 'Colour vision'], a=0, e='Ultrasound shows a detachment behind the blood.')])

X['traumatic-hyphaema-protocol.html'] = dict(
 prac=[('goldmann-applanation-tonometry-simulator.html', 'Applanation tonometry', 'pressure checks'),
       ('gonioscopy-grading-practice.html', 'Gonioscopy grading', 'angle recession later'),
       ('gonioscopy-3d-simulator.html', 'Gonioscopy in 3D', 'see angle recession in 3D')],
 quiz=[dict(q='A boy hit by a cricket ball has a 2 mm hyphaema and a pressure of 38 mmHg. He has sickle cell trait. What is special?', o=['Nothing', 'Sickled cells block the meshwork and the optic nerve is damaged at lower pressures: lower the pressure early and avoid carbonic anhydrase inhibitors', 'Give aspirin', 'Send home without review'], a=1, e='Sickle disease or trait changes the pressure targets and drug choice.'),
       dict(q='General advice for a hyphaema at home?', o=['Running and sports', 'Rest with the head raised, a shield, no aspirin or NSAIDs, and daily review for rebleeding', 'Lie flat', 'Rub the eye'], a=1, e='Rebleeding is most likely in the first 3–5 days.'),
       dict(q='Months after the injury, what should you check for?', o=['Nothing', 'Angle recession glaucoma (gonioscopy and pressure checks for life)', 'Cataract only', 'Myopia'], a=1, e='A torn ciliary body face can cause glaucoma years later.')])

X['unexplained-vision-loss-protocol.html'] = dict(
 prac=[('perimetry-practice-visual-field-interpretation.html', 'Visual fields (perimetry)', 'functional and organic field patterns'),
       ('erg-eog-vep-practice-interpretation.html', 'Electrophysiology', 'ERG and VEP'),
       ('oct-practice-interpretation.html', 'OCT', 'subtle macular disease')],
 quiz=[dict(q='Vision is 6/36 but the eye looks normal. Which simple test comes first?', o=['Pinhole and refraction', 'MRI', 'ERG', 'Fluorescein angiography'], a=0, e='Uncorrected refractive error is the commonest hidden cause.'),
       dict(q='A normal-looking fundus with central loss: which test can show subtle outer retinal or macular disease?', o=['OCT', 'Gonioscopy', 'Tonometry', 'Hess chart'], a=0, e='OCT shows macular and outer retinal changes the eye cannot see.'),
       dict(q='A tubular field that stays the same width at 1 and 2 m. What does it suggest?', o=['Glaucoma', 'Non-organic (functional) loss: physical fields widen with distance', 'Retinitis pigmentosa', 'Stroke'], a=1, e='A real constricted field widens as the testing distance grows.')])

X['acute-red-eye-triage-protocol.html'] = dict(
 prac=[('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'conjunctivitis, keratitis, uveitis and scleritis'),
       ('uveitis-grading-workup-decision-simulator.html', 'Uveitis decisions', 'grading and work-up')],
 quiz=[dict(q='Which red eye can be managed in primary care?', o=['Red eye with photophobia and reduced vision', 'Bilateral sticky red eyes with normal vision and no pain', 'A painful red eye with a fixed mid-dilated pupil', 'Red eye in a contact lens wearer with a white spot'], a=1, e='Simple conjunctivitis has normal vision, no photophobia and no corneal signs.'),
       dict(q='A painful red eye with a hazy cornea, fixed mid-dilated pupil and vomiting. Diagnosis?', o=['Acute angle closure', 'Conjunctivitis', 'Episcleritis', 'Subconjunctival haemorrhage'], a=0, e='Treat as an emergency: lower the pressure and perform laser iridotomy.'),
       dict(q='Deep boring pain that wakes the patient, with violaceous redness that does not blanch with phenylephrine. Suspect:', o=['Episcleritis', 'Scleritis: look for systemic disease', 'Dry eye', 'Allergy'], a=1, e='Scleritis is painful and often linked with rheumatoid arthritis or vasculitis.')])

X['acute-angle-closure-protocol.html'] = dict(
 prac=[('gonioscopy-3d-simulator.html', 'Gonioscopy in 3D', 'indentation: appositional or synechial closure'),
       ('yag-capsulotomy-lpi-slt-laser-simulator.html', 'YAG, iridotomy and SLT', 'laser peripheral iridotomy'),
       ('goldmann-applanation-tonometry-simulator.html', 'Applanation tonometry', 'pressure checks')],
 quiz=[dict(q='Pressure 58 mmHg, hazy cornea and a fixed mid-dilated pupil. First treatment?', o=['Dilating drops', 'Pressure-lowering drops, oral or intravenous acetazolamide (and osmotics if needed), then pilocarpine as the pressure falls', 'Iridotomy before lowering the pressure', 'Steroid drops alone'], a=1, e='Lower the pressure first so the cornea clears and the iris can respond.'),
       dict(q='After the attack is broken, what about the other eye?', o=['Nothing', 'Laser iridotomy in the fellow eye too', 'Pilocarpine for life', 'Cataract surgery at once'], a=1, e='The fellow eye has a high risk of an attack.'),
       dict(q='On gonioscopy, indentation opens the angle. What does this mean?', o=['Synechial closure', 'Appositional closure: iridotomy can help', 'Angle recession', 'Pigment dispersion'], a=1, e='If indentation opens the angle there are no synechiae there.')])

# ---- everyday adult protocols (23 Dec 2026)
X['glaucoma-suspect-ocular-hypertension-protocol.html'] = dict(
 prac=[('gonioscopy-3d-simulator.html', 'Gonioscopy 3D simulator', 'name the angle structures before you call an angle open'),
       ('optic-disc-cup-disc-ratio-glaucoma-simulator.html', 'Optic disc simulator', 'rim loss, disc size and cup-disc ratio')],
 quiz=[dict(q='A 52-year-old has pressures of 26 and 25 mmHg on two days, corneas of 510 µm, healthy discs and normal fields, and a mother blind from glaucoma. The angles are open. Best advice?', o=['Discharge; the fields are normal', 'Offer selective laser trabeculoplasty or a prostaglandin', 'Review in 3 years', 'Trabeculectomy'], a=1, e='Pressure of 24 mmHg or more with a thin cornea and a strong family history is a real lifetime risk, so treatment is offered.'),
       dict(q='A 35-year-old with −8.00 D has red sectors on the OCT nerve fibre layer map. Fields are normal twice and the rims look healthy. What does this suggest?', o=['Definite advanced glaucoma', 'Myopic anatomy outside the normal database; keep a baseline and look for change', 'A brain tumour', 'Machine failure in all cases'], a=1, e='Normal databases include few high myopes. Red does not equal disease; change over time decides.'),
       dict(q='A glaucoma suspect has a pale rim and field loss that stops at the vertical midline. Next step?', o=['Start latanoprost', 'Image the brain and optic pathway', 'Repeat the field in a year', 'Laser iridotomy'], a=1, e='Pallor beyond cupping and a vertical step point to a compressive or other neurological cause.')])
X['diabetic-macular-oedema-protocol.html'] = dict(
 prac=[('anti-vegf-clinic-oct-decision-simulator.html', 'Anti-VEGF clinic simulator', 'inject, extend, switch or stop from the OCT'),
       ('oct-practice-interpretation.html', 'OCT practice', 'spot cysts, subretinal fluid and traction')],
 quiz=[dict(q='Centre-involved macular oedema with vision 6/6 in a 50-year-old who attends reliably. What is reasonable?', o=['Watch closely and treat if vision drops', 'Vitrectomy', 'Pan-retinal laser', 'Discharge'], a=0, e='In Protocol V, starting with observation gave the same 2-year vision as starting with injections or laser in eyes with good vision.'),
       dict(q='Vision 6/24 from centre-involved oedema. Which first drug gained most letters at one year in Protocol T?', o=['Bevacizumab', 'Ranibizumab', 'Aflibercept 2 mg', 'No difference at any vision'], a=2, e='The advantage of aflibercept was in eyes starting at about 6/15 or worse.'),
       dict(q='A patient with a torn posterior capsule and an anterior chamber lens has persistent oedema. Which option should be avoided?', o=['Aflibercept', 'Faricimab', 'Dexamethasone implant', 'Focal laser'], a=2, e='The implant can migrate into the anterior chamber and damage the cornea.')])
X['wet-amd-protocol.html'] = dict(
 prac=[('anti-vegf-clinic-oct-decision-simulator.html', 'Anti-VEGF clinic simulator', 'treat and extend from the OCT'),
       ('oct-angiography-practice-interpretation.html', 'OCT angiography practice', 'recognise new vessels under the macula')],
 quiz=[dict(q='A 70-year-old says door frames look bent with one eye since last week. What should happen?', o=['New glasses', 'Dilated examination and OCT the same day', 'Review in 3 months', 'Vitamin tablets'], a=1, e='New distortion is wet AMD until the OCT shows otherwise; early injection protects vision.'),
       dict(q='A 62-year-old Indian man has a large bleed, an orange nodule and a notched pigment epithelial detachment. Best confirming test?', o=['Visual field', 'ICG angiography', 'Corneal topography', 'Fluorescein stain of the cornea'], a=1, e='The picture suggests polypoidal choroidal vasculopathy, which ICG angiography shows best.'),
       dict(q='After loading, the macula is dry and vision stable. What next in treat and extend?', o=['Stop injections', 'Inject today and lengthen the next gap by 2 to 4 weeks', 'Inject monthly for life', 'Switch drug'], a=1, e='In treat and extend you inject at each visit and lengthen the gap while the eye stays dry.')])
X['retinal-vein-occlusion-protocol.html'] = dict(
 prac=[('retinal-laser-prp-barrage-simulator.html', 'Retinal laser simulator', 'sectoral and pan-retinal laser'),
       ('gonioscopy-3d-simulator.html', 'Gonioscopy 3D simulator', 'find the first new vessels in the angle')],
 quiz=[dict(q='A central vein occlusion with vision of counting fingers and an RAPD. How often should the iris and angle be checked in the first 6 months?', o=['Every 4 weeks', 'Every 6 months', 'Only if painful', 'Once'], a=0, e='New vessels on the iris usually appear in the first 3 to 4 months in ischaemic eyes. Look before dilating.'),
       dict(q='Which is true of pan-retinal laser in ischaemic central vein occlusion?', o=['It should be done at diagnosis in all eyes', 'It is given promptly when new vessels appear', 'It improves macular oedema', 'It is never used'], a=1, e='The Central Vein Occlusion Study supported close watching and prompt laser once iris or angle vessels appear.'),
       dict(q='A 34-year-old has bilateral vein occlusions. Which addition to the work-up matters most?', o=['Colour vision', 'Clotting and blood protein tests with a physician', 'Contrast sensitivity', 'Corneal topography'], a=1, e='Young age and both eyes raise the chance of a clotting disorder, vasculitis or a blood protein disease.')])
X['acute-anterior-uveitis-protocol.html'] = dict(
 prac=[('uveitis-grading-workup-decision-simulator.html', 'Uveitis grading and work-up simulator', 'grade cells and choose tests'),
       ('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'set the beam for cells and flare')],
 quiz=[dict(q='A 28-year-old man with a first attack of unilateral anterior uveitis has had morning back stiffness for a year. What is the most useful step besides drops?', o=['CT of the brain', 'HLA-B27 and a rheumatology referral', 'Serum ACE only', 'No further action'], a=1, e='Inflammatory back pain with acute anterior uveitis often means undiagnosed axial spondyloarthritis.'),
       dict(q='Unilateral uveitis, pressure 38 mmHg and a patch of iris loss. Most likely cause?', o=['Sarcoidosis', 'Herpes virus', 'HLA-B27', 'Fuchs endothelial dystrophy'], a=1, e='High pressure and sectoral iris atrophy suggest herpes simplex or zoster: add an oral antiviral.'),
       dict(q='What must be done before calling uveitis "anterior"?', o=['HLA-B27', 'A dilated examination of the vitreous and retina', 'Chest CT', 'Corneal thickness'], a=1, e='Retinal necrosis or toxoplasma can spill cells into the front of the eye.')])
X['herpes-zoster-ophthalmicus-protocol.html'] = dict(
 prac=[('atypical-keratitis-diagnosis-simulator.html', 'Atypical keratitis simulator', 'tell a pseudodendrite from a true dendrite'),
       ('fundus-examination-90d-20d-simulator.html', 'Fundus examination simulator', 'look for peripheral retinal whitening')],
 quiz=[dict(q='A 66-year-old with normal kidneys has a forehead rash since yesterday. Correct treatment?', o=['Valaciclovir 1 g three times a day for 7 to 10 days', 'Aciclovir ointment to the skin only', 'Wait for eye signs', 'Valaciclovir 1 g once a day'], a=0, e='Full-dose oral antiviral within 72 hours lowers the risk of eye complications. The 1 g daily dose is for later suppression.'),
       dict(q='In the Zoster Eye Disease Study, one year of valaciclovir 1 g daily:', o=['Clearly met its main 12-month end point', 'Missed its main 12-month end point but showed benefit at 18 months', 'Caused harm', 'Cured nerve pain in all patients'], a=1, e='The hazard ratio at 12 months was 0.77 (not significant) and at 18 months 0.73 (significant). The authors support considering it.'),
       dict(q='Zoster patient with falling vision, vitritis and white patches in the far retina. Action?', o=['Increase steroid drops and review in 2 weeks', 'Same-day treatment for acute retinal necrosis', 'New glasses', 'Vaccinate now'], a=1, e='Acute retinal necrosis needs urgent high-dose antiviral treatment and a retina specialist.')])
X['corneal-graft-rejection-protocol.html'] = dict(
 prac=[('dmek-dsaek-simulator.html', 'DMEK and DSAEK simulator', 'know what an attached lamellar graft looks like'),
       ('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator', 'find precipitates and a rejection line')],
 quiz=[dict(q='Three years after a full-thickness graft, a patient has redness and blur for one day, with precipitates on the graft only. First treatment?', o=['Antibiotic drops and review in a week', 'Prednisolone acetate 1% every hour, starting now', 'Lubricants', 'Immediate regraft'], a=1, e='This is endothelial rejection. Early, intensive topical steroid gives the best chance of saving the graft.'),
       dict(q='What must be excluded before intensive steroid in a red graft?', o=['Cataract', 'Infection: infiltrate, dendrite or suture abscess', 'Astigmatism', 'Dry eye'], a=1, e='Steroid on an untreated corneal infection can destroy the graft and the eye.'),
       dict(q='Which graft cannot have endothelial rejection?', o=['Penetrating keratoplasty', 'DSAEK', 'DMEK', 'DALK'], a=3, e='DALK keeps the patient\'s own endothelium. Stromal and epithelial rejection are still possible.')])


def html(P):
    """HTML for the 'Practise this' box (after the lead) and the case quiz (at the end). Both are left out of print."""
    import json, html as H
    x = X.get(P if isinstance(P, str) else P['file'])
    if not x: return '', ''
    prac = ('<div class="pp-prac pp-noprint" style="border:1px solid #c9d6e6;border-left:4px solid #1D4E89;border-radius:0 8px 8px 0;padding:8px 12px;margin:10px 0">'
            '<p style="margin:0 0 4px"><strong><span class="fa fa-gamepad" aria-hidden="true"></span> Practise this in a simulator</strong></p><ul style="margin:0 0 0 18px;padding:0">'
            + ''.join(f'<li><a href="{h}">{t}</a>: {w}.</li>' for h, t, w in x['prac']) + '</ul></div>')
    q = [{'q': a['q'], 'o': a['o'], 'a': a['a'], 'e': a['e']} for a in x['quiz']]
    quiz = ('<div class="pp-quiz pp-noprint"><h2 id="pp-quiz" class="grad-section">Test yourself: short cases</h2>'
            '<p>' + str(len(q)) + ' quick cases on this protocol. Tap an answer to see why.</p>'
            '<div class="selftest" data-mode="quiz"><script type="application/json">' + json.dumps(q, ensure_ascii=False).replace('</', '<\\/') + '</script></div></div>')
    return prac, quiz
