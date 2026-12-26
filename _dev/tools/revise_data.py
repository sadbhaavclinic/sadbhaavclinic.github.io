"""What each Revise Ophthalmology checklist holds. Used by revise_topics.py.

ORDER MATTERS: readers' ticks are saved by position, so add new lines only at the END of a list
and never remove or reorder them. A line is 'Name | page page ...' (.html left out).
"""

# Further links on theory lines that already cover the page: subject, line name, pages
LINK = {
 'C': '''
Dry eye disease | dry-eye-diagnosis-management-residents dry-eye-diagnosis-checker-tfos-dews artificial-tears-guide dry-eye-workup-simulator
Red eye and conjunctivitis | eyeinjection conjunctivitis-bacterial-viral-chlamydial-allergic acute-red-eye-triage-protocol
Allergic conjunctivitis and VKC | allergic-eye-disease-protocol
Bacterial and fungal keratitis | microbial-keratitis-protocol microbial-keratitis-treatment-decision-simulator
Herpes zoster ophthalmicus | herpes-zoster-ophthalmicus-protocol
Acanthamoeba keratitis | atypical-microbial-keratitis-diagnosis-tips atypical-keratitis-diagnosis-simulator
Keratoconus and cross-linking | keratoconus-progression-cross-linking-checker
''',
 'L': '''
Cataract grading | cataract-diagnosis-grading-work-up cataract-grading-locs-iii-simulator
Biometry and IOL formulas | biometry-rules-of-thumb iol-power-calculator-srkt-holladay-hoffer-haigis
IOL types and materials | iol-models-india-quick-reference
Toric and premium IOLs | posterior-corneal-astigmatism sia-toric-calculator toric-iol-rotation-calculator
Paediatric cataract | congenital-cataract-protocol paediatric-cataract-iol-power-calculation
Endophthalmitis | post-cataract-endophthalmitis-protocol
''',
 'G': '''
IOP and corneal thickness | tonometers-compared
Visual fields in glaucoma | visual-field-reference perimetryalgorythms glaucoma-staging-progression-calculator
POAG and ocular hypertension | glaucoma-suspect-ocular-hypertension-protocol ocular-hypertension-glaucoma-risk-calculator
Angle closure | acute-angle-closure-protocol
Target IOP | glaucoma-target-iop-calculator
Trabeculectomy and bleb grading | trabeculectomy-aftercare-bleb-leak-suture-lysis
''',
 'R': '''
Retinal layers and OCT | retinallayers oct-macula-reference octreview
FFA and ICG | ffaindications icga
Electrophysiology | eog
Diabetic retinopathy and DME | diabetic-macular-oedema-protocol dme-oct-biomarkers icodec diabetic-retinopathy-grading-follow-up-calculator
Retinal vein occlusion | retinal-vein-occlusion-protocol
AMD and anti-VEGF | age-related-macular-degeneration-diagnosis-staging wet-amd-protocol
Retinal detachment and Lincoff rules | flashes-floaters-retinal-detachment-protocol
Intravitreal injections | ivdosage ivimplants anti-vegf-injection-planner anti-vegf-clinic-oct-decision-simulator
Hydroxychloroquine screening | hydroxychloroquine-dose-calculator
Eales and Coats disease | coats-disease
''',
 'U': '''
Uveitis work-up | uveitis-grading-workup-decision-simulator
Anterior uveitis and HLA-B27 | hla-b27-acute-anterior-uveitis acute-anterior-uveitis-protocol
''',
 'N': '''
Ischaemic optic neuropathy and GCA | giant-cell-arteritis-classification-calculator
Papilloedema and IIH | idiopathic-intracranial-hypertension-eye-clinic papilloedema-protocol odedema
Approach to diplopia | diplopia-protocol
INO and gaze palsies | gaze-palsies-ino-parinaud-skew
''',
 'P': '''
Paediatric refraction and glasses | cycloplegic-refraction-children paediatric-cycloplegic-eye-drops-guide
Amblyopia | amblyopia-paediatric-cataract-decision-simulator
Myopia control and atropine | red-light-therapy-myopia-children
Esotropia and exotropia | childhood-squint-infantile-accommodative-intermittent newcastle
Strabismus measurement and doses | strabismus-surgery-dosage-calculator
ROP | rop-screening-protocol rop-screening-calculator
Leukocoria and retinoblastoma | leukocoria-retinoblastoma-protocol
Congenital NLDO | congenital-nasolacrimal-duct-obstruction-protocol
''',
 'O': '''
Ptosis | ptosis-surgery-procedure-selector
Entropion, ectropion, trichiasis, chalazion | chalazion-protocol
Facial palsy and blepharospasm | eyelid-twitching-myokymia botulinum-toxin-eye-reconstitution-doses
Thyroid eye disease | hertel-exophthalmometry thyroid-eye-disease-activity-severity-calculator
Orbital cellulitis | orbital-preseptal-cellulitis-protocol
Orbital and ocular tumours | ocular-oncology-naevus-melanoma-retinoblastoma-simulator
''',
 'T': '''
Open globe injury and ocular trauma score | open-globe-injury-protocol ocular-trauma-score-calculator
Chemical injury | chemical-eye-injury-protocol chemical-eye-injury-emergency-simulator
Hyphaema | traumatic-hyphaema-protocol
Minor eye injuries | corneal-abrasion-foreign-body-protocol
''',
 'X': '''
Visual acuity and charts | digital-vision-chart-features-guide levels-of-visual-impairment
Transposition and vertex | from-autorefraction-to-prescription
Prentice rule and prisms | prisms-in-practice
Accommodation, near add, AC/A | accommodation-testing near-point-accommodation-convergence-npa-npc
Contact lenses | contact-lens-materials-care
Low vision aids | low-vision-assessment
Myopia | night-myopia-pseudomyopia-myopic-shift
''',
 'B': '''
Ocular pharmacology in depth | odds aaocolorcodes
Steroids and anti-infective regimens | steroid-eye-drop-taper-schedule-maker
Biostatistics and research | sample-size-calculator ophthalmology-journal-club-critical-appraisal
''',
}

# Theory: extra lines at the end of each subject list
THEORY = {
 'C': '''
Blepharitis and meibomian gland dysfunction | blepharitis-meibomian-gland-dysfunction demodex-blepharitis
Marginal keratitis, phlycten, Thygeson and SLK | marginal-keratitis-phlycten-thygeson-slk
Corneal graft follow-up and suture removal | corneal-graft-follow-up-suture-removal corneal-graft-rejection-protocol
Adenoviral conjunctivitis (EKC) | adenoviral-conjunctivitis-ekc
Blepharokeratoconjunctivitis | blepharokeratoconjunctivitis-protocol
Contact lens keratitis | contact-lens-keratitis
Mooren ulcer and peripheral ulcerative keratitis | mooren-ulcer-peripheral-ulcerative-keratitis
Exposure keratopathy | exposure-keratopathy-lagophthalmos
Band keratopathy | band-keratopathy-edta-chelation
Bullous keratopathy | bullous-keratopathy-pseudophakic
Limbal stem cell deficiency | limbal-stem-cell-deficiency-slet
Descemet membrane detachment | descemet-membrane-detachment-descemetopexy dmd
Conjunctivochalasis | conjunctivochalasis
Lumps and bumps on the eye | lumps-and-bumps-on-the-eye
Anterior segment grading scales | anterior-segment-grading-scales
''',
 'L': '''
Post-operative cataract visits | post-operative-cataract-visits-day-1-week-1-month-1
Ectopia lentis | ectopia-lentis-marfan-homocystinuria
Floppy iris syndrome (IFIS) | intraoperative-floppy-iris-syndrome-tamsulosin
Suprachoroidal haemorrhage | suprachoroidal-haemorrhage-eye-surgery
Dropped nucleus | dropped-nucleus-after-cataract-surgery
TASS or endophthalmitis | tass-vs-endophthalmitis
Cystoid macular oedema after cataract surgery | cystoid-macular-oedema-after-cataract-surgery
Capsular block syndrome | capsular-block-syndrome
UGH syndrome | ugh-syndrome-uveitis-glaucoma-hyphaema
IOL opacification | iol-opacification-calcification
Blurred vision after cataract surgery | blurred-vision-after-cataract-surgery-approach
Dysphotopsia | dysphotopsia-after-cataract-surgery
Refractive surprise | refractive-surprise-after-cataract-surgery refractive-surprise-analyser-cataract-lasik-prk refractive-surprise-iol-exchange-piggyback-calculator
Monovision | monovision-cataract-surgery
Sulcus IOL power | sulcus-iol-power-adjustment
IOL constants and the second eye | iol-a-constant-reference personalised-iol-constant-optimisation-calculator second-eye-iol-power-adjustment-calculator
''',
 'G': '''
Neovascular glaucoma | neovascular-glaucoma
Malignant glaucoma and plateau iris | malignant-glaucoma-plateau-iris
Juvenile open-angle glaucoma | juvenile-open-angle-glaucoma
Steroid-induced glaucoma | steroid-induced-glaucoma
Uveitic glaucoma | uveitic-glaucoma
Posner-Schlossman syndrome | posner-schlossman-syndrome
ICE syndrome | iridocorneal-endothelial-ice-syndrome
Ghost cell glaucoma | ghost-cell-glaucoma
High IOP in retinal detachment | hird
''',
 'R': '''
PVD, lattice and peripheral retina | posterior-vitreous-detachment-lattice-peripheral-retina
Ocular ischaemic syndrome | ocular-ischaemic-syndrome
Incidental fundus findings | incidental-fundus-findings-guide
Vitreous haemorrhage | vitreous-haemorrhage-causes-work-up ppvrebleed
Polypoidal choroidal vasculopathy | polypoidal-choroidal-vasculopathy-pcv
Pachychoroid spectrum | pachychoroid-spectrum
Macular telangiectasia type 2 | macular-telangiectasia-type-2
Lamellar hole and vitreomacular traction | lamellar-macular-hole-vitreomacular-traction
Macular hole retinal detachment | mhrd
Giant retinal tear | giant-retinal-tear
Proliferative vitreoretinopathy | pvr
Silicone oil complications | silicone-oil-complications-removal
Retinal arterial macroaneurysm | retinal-arterial-macroaneurysm
PAMM and acute macular neuroretinopathy | pamm-acute-macular-neuroretinopathy
Retinal vasculitis | retinal-vasculitis-work-up
Radiation retinopathy | radiation-retinopathy
X-linked retinoschisis | x-linked-retinoschisis
Valsalva, Terson and Purtscher retinopathy | valsalva-terson-purtscher-retinopathy
Endogenous endophthalmitis | endogenous-endophthalmitis
Dengue and the eye | dengue-and-the-eye
Choroidal naevus or melanoma | choroidal-naevus-vs-melanoma coms
OCT angiography and imaging devices | octangioenglish ophthalmic-imaging-devices-compared
Systemic drugs and diabetic retinopathy | systemic-drugs-diabetic-retinopathy weight-loss-drugs-bariatric-surgery-eye
Sudden painless loss of vision | sudden-painless-vision-loss-protocol
Retina rounds pearls | gargsirrounds
''',
 'U': '''
Acute retinal necrosis | acute-retinal-necrosis
Leprosy and the eye | eyeleprosy
Immunosuppression monitoring | uveitis-immunosuppression-monitoring-planner
''',
 'N': '''
Toxic optic neuropathy | toxic-optic-neuropathy-ethambutol-methanol
Transient loss of vision | transient-vision-loss-amaurosis-fugax
Carotid-cavernous fistula | carotid-cavernous-fistula
Migraine and visual aura | migraine-visual-aura-eye
Headache and the eyes | headache-and-the-eyes
Congenital optic disc anomalies | congenital-optic-disc-anomalies
Unexplained loss of vision | unexplained-vision-loss-protocol
Visual snow and unusual symptoms | visual-snow-and-unusual-visual-symptoms
Posterior cortical atrophy | posterior-cortical-atrophy-eye-clinic
Semaglutide and NAION | semaglutide-naion
''',
 'P': '''
Albinism and foveal hypoplasia | albinism-foveal-hypoplasia
Aniridia and anterior segment dysgenesis | aniridia-anterior-segment-dysgenesis
Persistent fetal vasculature | persistent-fetal-vasculature
Abusive head trauma | abusive-head-trauma-retinal-haemorrhages
Cortical visual impairment | cortical-visual-impairment-children
Ophthalmia neonatorum | ophthalmia-neonatorum-protocol
Congenital dacryocystocele | congenital-dacryocystocele-protocol
Infantile haemangioma | periocular-infantile-haemangioma-protocol
Craniosynostosis | craniosynostosis-eye-protocol
Anti-elevation syndrome | aes
Orthoptic tests | orthoptic-tests-made-easy
Accommodative anomalies and vision therapy | accommodative-anomalies-vision-therapy
''',
 'O': '''
Dacryocystitis and canaliculitis in adults | dacryocystitis-canaliculitis-adults
Watering eye in adults | watering-eye-adults-approach
Orbital tumours in adults and children | orbital-tumours-adults-children
Rhino-orbital-cerebral mucormycosis | rhino-orbital-cerebral-mucormycosis
''',
 'T': '''
Minor eye injuries | minor-eye-injuries-clinic-guide
Ophthalmic emergencies overview | ophthalmic-emergencies eye-emergency-drug-dose-calculator
Commotio, choroidal rupture and dialysis | commotio-retinae-choroidal-rupture-retinal-dialysis
Traumatic cataract and lens subluxation | traumatic-cataract-lens-subluxation
Angle recession glaucoma | angle-recession-glaucoma
Traumatic macular hole | traumatic-macular-hole
Post-traumatic endophthalmitis | post-traumatic-endophthalmitis
Ocular siderosis | ocularsiderosis
Laser pointer and solar retinopathy | laser-pointer-solar-retinopathy solar-eclipse-eye-safety-2027
Concussion and vision | concussion-vision-triage-protocol
Sports eye injuries | eye-care-for-athletes-sports-vision
Ward referrals and on-call | eye-on-call-ward-referrals
''',
 'X': '''
Visual optics and the schematic eye | visual-optics-schematic-eye
Geometric and physical optics | optics-for-optometrists
Subjective refraction | subjective-refraction-routine
Contrast sensitivity | contrast-sensitivity-testing
Keratometry | keratometry-in-every-patient keratometry-slit-lamp-techniques keratometry-radius-diopter-converter
Anisometropia and aniseikonia | anisometropia-aniseikonia
Lensometer (focimeter) | lensometer-focimeter-guide
Spectacle lens types and materials | spectacle-lens-types-order-guide spectacle-lens-materials-coatings spectacle-lens-designs-progressives
Spectacle non-tolerance | spectacle-non-tolerance-troubleshooting
Tints and sunglasses | sunglasses-polarised-photochromic-tints
Monocular diplopia and ghosting | monocular-diplopia-ghosting
Digital eye strain | eye-care-for-gamers-esports-digital-eye-strain
''',
 'B': '''
Blood-ocular barrier | bob
Screening schedules | ophthalmic-screening-schedules
NICE and AAO guidelines compared | nice-vs-aao-eye-guidelines-compared
Artificial intelligence in ophthalmology | ai-in-ophthalmology
Eyes in flying, diving and high altitude | eyes-flying-diving-high-altitude
''',
}

# Lists that sit on revise-ophthalmology.html itself: key, heading, lines
EXAM = [
 ('PE1', 'Theory papers', '''
Basic sciences questions | md-ophthalmology-theory-questions-basic-sciences
Optics and refraction questions | md-ophthalmology-theory-questions-optics-refraction
Instruments and investigations questions | md-ophthalmology-theory-questions-instruments-investigations
Cornea questions | md-ophthalmology-theory-questions-cornea
Lens and cataract questions | md-ophthalmology-theory-questions-lens-cataract
Glaucoma questions | md-ophthalmology-theory-questions-glaucoma
Retina questions | md-ophthalmology-theory-questions-retina
Uvea questions | md-ophthalmology-theory-questions-uvea
Neuro-ophthalmology questions | md-ophthalmology-theory-questions-neuro-ophthalmology
Strabismus and paediatrics questions | md-ophthalmology-theory-questions-strabismus-paediatrics
Oculoplasty and orbit questions | md-ophthalmology-theory-questions-oculoplasty-orbit
Ocular oncology questions | md-ophthalmology-theory-questions-ocular-oncology
Ocular trauma questions | md-ophthalmology-theory-questions-ocular-trauma
Systemic disease questions | md-ophthalmology-theory-questions-systemic-disease
Community ophthalmology questions | md-ophthalmology-theory-questions-community-ophthalmology
Short notes | ophthalmology-theory-short-notes
RPC MD exam question bank | rpcqbank
FRCOphth Part 1 high-yield facts | frcophth-part-1-high-yield
'''),
 ('PE2', 'Viva, OSCE and practical cases', '''
History taking and case presentation | ophthalmic-history-case-presentation
Practical exam case kit | ophthalmology-practical-exam-case-kit
Case: cataract | practical-exam-case-cataract
Case: corneal ulcer | practical-exam-case-corneal-ulcer
Case: glaucoma | practical-exam-case-glaucoma
Case: retinal detachment | practical-exam-case-retinal-detachment
Case: squint | practical-exam-case-squint
Case: ptosis | practical-exam-case-ptosis
Case: proptosis | practical-exam-case-proptosis
Viva Hot Seat | viva-hot-seat
OSCE stations overview | ophthalmology-osce-stations
OSCE: cornea and external eye | osce-cornea-external-eye
OSCE: cataract | osce-cataract
OSCE: glaucoma | osce-glaucoma
OSCE: retina | osce-retina
OSCE: uveitis | osce-uveitis
OSCE: neuro-ophthalmology | osce-neuro-ophthalmology
OSCE: paediatrics and strabismus | osce-paediatric-strabismus
OSCE: oculoplasty and orbit | osce-oculoplasty-orbit
Spot the Diagnosis | spot-the-diagnosis
Ophthalmic instruments atlas | ophthalmic-instruments-atlas
Examination lenses | ophthalmic-examination-lenses
Daily eye OPD case | today-in-the-eye-opd-daily-case
OPD simulator | opd-simulator
'''),
 ('PE3', 'Reading investigations', '''
OCT | oct-practice-interpretation
OCT angiography | oct-angiography-practice-interpretation
Visual fields | perimetry-practice-visual-field-interpretation
FFA and ICG angiography | ffa-icg-angiography-practice-interpretation
B-scan ultrasound | bscan-ultrasound-practice-interpretation
Corneal topography | corneal-topography-practice-interpretation
Specular microscopy | specular-microscopy-practice-interpretation
Biometry printout | biometry-printout-practice-interpretation
ERG, EOG and VEP | erg-eog-vep-practice-interpretation
Hess chart | hess-chart-practice-interpretation
Fundus grading: DR and ROP | fundus-grading-dr-rop-practice
'''),
 ('PE4', 'Examination skills', '''
Slit lamp examination | slit-lamp-examination-technique slit-lamp-examination-simulator
Direct ophthalmoscopy | direct-ophthalmoscopy-practice
Indirect ophthalmoscopy and depression | indirect-ophthalmoscopy-scleral-depression
90D and 20D fundus examination | fundus-examination-90d-20d-simulator
Three-mirror lens | three-mirror-goldmann-lens-simulator
Gonioscopy | gonioscopy-grading-practice gonioscopy-3d-simulator
Goldmann applanation tonometry | goldmann-applanation-tonometry-simulator
Schiotz and rebound tonometry | schiotz-rebound-tonometry-simulator
Cup-disc ratio | optic-disc-cup-disc-ratio-glaucoma-simulator
Pupils and RAPD | rapd-swinging-flashlight-simulator
Neuro-ophthalmology at the bedside | neuro-ophthalmology-bedside-examination-simulator
Extraocular muscles in 3D | extraocular-muscles-3d-simulator
Cover test | cover-test-simulator
Parks three-step test | parks-three-step-test-simulator
Maddox rod and wing | maddox-rod-maddox-wing-simulator
Worth four-dot and Bagolini | worth-four-dot-bagolini-simulator
Stereopsis tests | stereopsis-test-simulator-titmus-tno-lang
Synoptophore | synoptophore-simulator
Fusional reserves | fusional-reserves-prism-bar-simulator
NPA and NPC | npa-npc-accommodation-simulator
Strabismus and motility syndromes | strabismus-motility-syndromes-simulator
Examining a child | childrens-eye-examination-simulator
Ptosis examination | ptosis-examination-simulator
Proptosis and orbit examination | proptosis-orbit-examination-simulator
Lid lumps and lid position | eyelid-lumps-lid-position-simulator
Syringing and probing | watering-eye-syringing-probing-simulator
Visual acuity and logMAR scoring | visual-acuity-chart-logmar-scoring-simulator
Contrast sensitivity test | contrast-sensitivity-test-simulator
Retinoscopy | retinoscopy-simulator-practice
Cross-cylinder | jackson-cross-cylinder-simulator
Duochrome | duochrome-test-simulator
Subjective refraction and binocular balance | subjective-refraction-binocular-balance-simulator
Prisms and decentration | prism-simulator-prescribing-decentration
Focimeter | focimeter-lensometer-simulator
Keratometry and A-scan | keratometry-a-scan-technique-simulator
RGP contact lens fitting | rgp-contact-lens-fitting-simulator
'''),
 ('PE5', 'Landmark trials', '''
Landmark trials cheat sheet | landmark-trials
Diabetic retinopathy trials | landmark-trials-diabetic-retinopathy
AMD trials | landmark-trials-amd
Retinal vein occlusion trials | landmark-trials-retinal-vein-occlusion
Vitreoretinal and macula trials | landmark-trials-vitreoretinal-macula
Glaucoma trials | landmark-trials-glaucoma
Cornea and cataract trials | landmark-trials-cornea-cataract
Neuro-ophthalmology trials | landmark-trials-neuro-ophthalmology
Paediatric and strabismus trials | landmark-trials-paediatric-strabismus
Uveitis and oncology trials | landmark-trials-uveitis-oncology
'''),
 ('PE6', 'Quick recall before the exam', '''
Classifications | classifications
Diagnostic criteria | criteria
Triads | triads
Pathognomonic signs | pathognomonic
Eponymous signs | eponymoussigns
Dots and spots | dotsspots
Lines and rings | linesrings
Laws in ophthalmology | laws
Ratios | ratios
Most commons | mco
Confusing terms | confusers
Look-alike pairs | contrastfeatures
Clinical pearls | clinical-pearls
Fathers of ophthalmology | fathers
Who invented which instrument | instruments
'''),
 ('PE7', 'Mock tests', '''
DNB and MS mock test | dnb-ms-ophthalmology-mock-test
OKAT: foundational knowledge | okat-mock-test-foundational-knowledge
OKAT: clinical knowledge | okat-mock-test-clinical-knowledge
OKAT: clinical skills | okat-mock-test-clinical-skills
FAICO subspecialty mock tests | faico-decoded-books
FICO sample mock test | fico-decoded-sample-mock-test
ICO optics, refraction and instruments | ico-optics-refraction-instruments-mock-test
FRCOphth Part 1 and ICO | frcophth-part-1-ico-mock-test
FRCOphth Part 2 written | frcophth-part-2-written-mock-test
FRCS Glasgow and Edinburgh | frcs-ophthalmology-glasgow-edinburgh-mock-test
FEBO sample mock test | febo-decoded-sample-mock-test
OKAP mock test | okap-mock-test
OKAP and ABO sample mock test | okap-abo-decoded-sample-mock-test
ABO written qualifying exam | abo-written-qualifying-exam-mock-test
Gulf licensing exams | gulf-ophthalmology-licensing-mock-test
NEET PG ophthalmology | neet-pg-ophthalmology-mock-test
'''),
]
SURGERY = [
 ('PS1', 'Theatre basics and anaesthesia', '''
Theatre work and the assistant's role | eye-ot-assistant-guide
Scrubbing, gowning and draping | scrubbing-gowning-gloving-draping-simulator
Surgical instruments | surgical-instruments-identification
Blades, knives and trocars | ophthalmic-blades-knives-trocars-guide
Local anaesthetic blocks | ocular-anaesthesia-block-simulator
Intracameral drugs | intracameral-drugs-preparation-guide intracameral-antibiotic-mmc-dilution-simulator
Mitomycin C and 5-FU | mitomycin-c-5fu-preparation-guide
Wet lab training | wet-lab-training-guide wet-lab-drills-ophthalmology
Canthotomy, paracentesis and other bedside procedures | resident-procedures
Skill score sheet and logbook | surgical-skill-score-sheet-eye-surgery-trainers surgical-logbook-cataract-outcome-audit
'''),
 ('PS2', 'Cataract surgery', '''
Machine and microscope set-up | phaco-machine-microscope-setup-simulator
Phaco settings and fluidics | phaco-machine-settings-fluidics phaco-fluidics-surge-simulator
Viscoelastics | viscoelastic-ovd-guide-cataract
Incision architecture | cataract-incision-architecture-simulator
Capsulorhexis | capsulorhexis-simulator capsulorhexis-3d-simulator
Hydrodissection | hydrodissection-simulator
Phaco steps and nucleus management | phaco-steps-beginners phaco-nucleus-management-simulator
Manual SICS steps | manual-small-incision-cataract-surgery msics-steps-simulator
IOL injectors and loading | iol-injectors-cartridges-guide iol-loading-delivery-simulator
IOL insertion and orientation | iol-insertion-orientation-simulator iol-icl-placement-3d-simulator
Toric IOL alignment | toric-iol-alignment-simulator
CTR, Malyugin ring and iris hooks | cataract-devices-ctr-malyugin-iris-hooks ctr-malyugin-ring-iris-hooks-simulator
Posterior capsule rupture drill | posterior-capsule-rupture-management posterior-capsule-rupture-simulator pct
Glued and Yamane IOL fixation | glued-iol-yamane-scleral-fixation-simulator
'''),
 ('PS3', 'Cornea and refractive surgery', '''
Corneal foreign body removal | corneal-foreign-body-removal-simulator
Corneal scraping and culture | corneal-scraping-culture-simulator
Punctal plugs and bandage lenses | bandage-contact-lens-punctal-plugs-guide punctal-plug-bandage-contact-lens-simulator
Pterygium surgery | pterygium-surgery-simulator
Fibrin glue | fibrin-glue-pterygium-reliseal-fibroseal-tisseel
Amniotic membrane | amniotic-membrane-handling-guide
Autologous serum drops | autologous-serum-eye-drops-preparation
Corneal cross-linking | corneal-cross-linking-steps-simulator
Keratoplasty suturing | keratoplasty-suturing-simulator
DMEK and DSAEK | dmek-dsaek-simulator
LASIK, PRK and SMILE steps | lasik-prk-smile-silk-surgery-simulator
LASIK and PRK planning | lasik-prk-tips-optical-zone-mitomycin-c refractive-surgery-calculator
Microkeratome and ring selection | lasik-microkeratome-ring-selection-mel-90-tips
LASIK flap complications | lasik-flap-complications-decision-simulator
SMILE and SILK | smile-silk-lenticule-extraction-tips lenticule-extraction-smile-silk-decision-simulator
Excimer laser platforms | refractive-laser-platforms-wavelight-visx-nidek-tips
Phakic IOL and ICL | phakic-iol-icl-ipcl-surgery-simulator icl-loading-delivery-simulator phakic-iol-planner
Limbal relaxing incisions | lricalculator
'''),
 ('PS4', 'Glaucoma surgery and lasers', '''
YAG capsulotomy, iridotomy and SLT | yag-capsulotomy-lpi-slt-laser-simulator
Types of iridectomy | iridectomy
Trabeculectomy steps | trabeculectomy-steps-simulator
Trabeculectomy aftercare and MIGS decisions | trabeculectomy-aftercare-migs-decision-simulator
Glaucoma drainage device | ahmed-valve-glaucoma-drainage-device-simulator
Cyclodiode laser | cyclodiode-laser-simulator
'''),
 ('PS5', 'Retinal surgery and lasers', '''
Intravitreal injection technique | intravitreal-injection-simulator
Endophthalmitis: tap and inject | endophthalmitis-tap-and-inject-simulator
PRP and barrage laser | retinal-laser-prp-barrage-simulator
ROP laser | rop-laser-treatment-simulator
Retinal detachment: which operation | retinal-detachment-surgery-choice-simulator
Vitrectomy steps | vitrectomy-steps-simulator
Macular hole surgery | macular-hole-surgery-simulator
Vitrectomy dyes and triamcinolone | vitrectomy-dyes-triamcinolone-guide
Intraocular gas | intraocular-gas-calculator
'''),
 ('PS6', 'Lids, lacrimal, squint and trauma surgery', '''
Chalazion, evisceration and enucleation | chalazion-evisceration-enucleation-simulator
Entropion and ectropion surgery | entropion-ectropion-surgery-simulator
Ptosis surgery | ptosis-surgery-simulator
DCR and lacrimal surgery | lacrimal-dcr-surgery-simulator
Lid tumour and orbital fracture decisions | eyelid-tumour-orbital-fracture-decision-simulator
Lid laceration repair | lid-laceration-repair-simulator
Corneal laceration suturing | corneal-laceration-suturing-simulator
Strabismus surgery steps | strabismus-surgery-steps-simulator
'''),
]

# Learning dashboard pages that are left out on purpose, as patterns. revise_topics.py stops with a list
# of any other dashboard page that is on no checklist, so a new page cannot be forgotten.
SKIP = {
 'own checklist or course (MBBS, optometry, allied staff)': r'mbbs-.*|medical-students|boptom-.*|optom(etry|etrist|-decoded).*|(dispensing-optician|optician|eye-bank|eye-care-support|low-vision|ocularist|ophthalmic-imaging|ophthalmic-nurs(e|ing)|ophthalmic-technician|ophthalmic-photographer|orthopti(cs|st)|ophthtech|eye-nurse)-.*|allied-eye-care|community-optometry-law-india|diagnostic-drugs-optometry|frame-selection-spectacle-fitting|fundus-examination-optometrists|geriatric-optometry|occupational-sports-optometry|tonometry-for-optometrists|paediatric-optometry|spectacle-measurements-pd-fitting-height-simulator|uk-optometry-osce-guide|nbeo-study-plan-on-a-budget|eye-osce-stations-medical-students|ophthalmology-(for-medical-students-core-curriculum|rotation-guide-medical-students)|ukmla-ophthalmology|usmle-ophthalmology-high-yield',
 'patient information': r'artificial-eye-care-patients|caring-for-parent-.*|diabetes-eye-action-plan|eye-care-while-travelling|eye-health-guides-for-patients|eye-myths-and-facts|eye-symptom-checker|eyes-and-ageing-.*|how-often-eye-check-adults|living-with-one-eye|medicines-that-affect-eyes|natural-remedies-.*|pregnancy-and-your-eyes|questions-before-eye-surgery|screens-children-family-plan|visualimpairment',
 'running a clinic': r'autoclave-classes-.*|cashless-help-desk-.*|cataract-surgery-estimate-.*|clinic-.*|doctor-self-dispensing-.*|driving-fitness-.*|emr-software-.*|eye-clinic-.*|eye-counselling-phrasebook-.*|eye-drop-chart-maker|eye-icd-10-pcs-codes|eye-referral-letter-templates|eye-surgery-consent-form-generator|informed-consent-.*|medical-certificates-.*|medical-records-.*|medicine-dispensing-.*|mediclaim-.*|medico-legal-.*|ophthalmic-equipment-.*|spectacle-prescription-generator|starting-.*|teleophthalmology-.*|vision-standards-.*|visual-disability-certificate-.*|printouts',
 'books': r'decoded-series-.*|(okat|frcophth|fico|febo|okap-abo)-decoded|eye-court-ophthal-adalat|sherlocks-eye-clinic|ophthalmind|ophthal-gita|learn-ophthalmology-differently-books|which-exam-book-chooser|inotes',
 'exam and career guides, study plans': r'abo-written-qualifying-exam-study-plan|okap-study-plan|aios-okat-exam-guide|frcophth-part-2-oral-guide|ranzco-exams-guide|refraction-certificate-guide|international-.*|ophthalmology-(exam-resources|exams-abroad|fellowship-application-kit|thesis-topics)|eye-care-(careers|exams-worldwide)|us-ophthalmology-residency-.*|working-as-ophthalmologist-in-uk|how-to-write-case-report|first-six-months-.*|day-one-eye-opd-checklist',
 'index pages and study tools': r'about-rpc-rounds|cornea|lens|glaucoma|retina|uvea|neurophthalmology|pediatricophthalmology|strabismus|oculoplasty|oculartrauma|opticslectures|basicsciences|misc|start-here|revise-ophthalmology|residency-essentials|for-(pg-residents|practising-ophthalmologists)|clinical-protocols|desk-reference|diagnostics-lab|eye-simulators|surgery-simulator|eye-calculators|iolcalculators|made-easy-series|mock-tests|make-my-own-test|my-progress|flashcard-review|exclusive|eyenet|journals|ophthalmology-abbreviations|(glaucoma|neuro)tutorials|strabismuslectures|oculoplastyvideos|videos|eyeexam',
 'for interest': r'cataractprayer|eye-care-actors-.*|eyefacts|eyeriddles|famouspeople|history|nobelprize|originofword|thoughts|trivia|uniqueq',
}
