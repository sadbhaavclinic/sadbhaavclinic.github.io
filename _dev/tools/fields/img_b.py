from ortho_a import tb
M = []

M.append(dict(n=6, slug='oct-interpretation-macula-glaucoma', title='OCT Interpretation: Macula, Glaucoma and Anterior Segment',
 crno='Recognising common OCT findings and producing useful reports for clinicians',
 k60=['Look at the B-scans, not just the maps: fluid, layers, interfaces, RPE and choroid.', 'Intraretinal fluid (cysts), subretinal fluid and pigment epithelial detachment (PED) are key in AMD and DME follow-up.',
      'Glaucoma: RNFL and ganglion cell thinning in typical patterns (inferior and superior temporal first); compare with fields and disc.', 'Imagers flag urgent findings (e.g. new fluid, macular hole, detachment) to the clinician per protocol, but do not diagnose.'],
 body='''
<h2 class="grad-section">Systematic review of a macular scan</h2>
<ol><li>Quality: signal, centration, segmentation.</li><li>Vitreoretinal interface: posterior hyaloid, traction, epiretinal membrane, macular hole.</li><li>Inner retina: thickening, cysts, hyper-reflective foci.</li><li>Outer retina: ELM, ellipsoid zone integrity, subretinal fluid, deposits.</li><li>RPE: drusen, PED (drusenoid, serous, fibrovascular), atrophy (hypertransmission).</li><li>Choroid: thickness (thick in pachychoroid/CSC, thin in high myopia).</li><li>Thickness map and change from baseline.</li></ol>
<h2 class="grad-section">Common findings</h2>
''' + tb(['Condition', 'OCT features'], [['Wet AMD (neovascular)', 'Subretinal fluid, intraretinal fluid, PED, subretinal hyper-reflective material'], ['Dry AMD', 'Drusen (RPE elevations), atrophy with hypertransmission into choroid'], ['Diabetic macular oedema', 'Intraretinal cysts (INL/OPL), thickening, hyper-reflective foci, sometimes subretinal fluid'], ['Central serous chorioretinopathy', 'Dome of subretinal fluid, thick choroid, small PEDs'], ['Epiretinal membrane', 'Hyper-reflective line on surface, wrinkling, loss of foveal pit'], ['Vitreomacular traction', 'Hyaloid attached at fovea pulling it up'], ['Full-thickness macular hole', 'Defect through all layers, often with cystic edges'], ['Lamellar hole', 'Partial defect with irregular foveal contour'], ['Retinal vein occlusion', 'Macular oedema, inner retinal hyper-reflectivity acutely'], ['Hydroxychloroquine toxicity', 'Parafoveal outer retinal thinning, “flying saucer” sign']]) + '''
<h2 class="grad-section">Glaucoma OCT</h2>
<ul><li>RNFL thickness: global and sectoral, compared with age-matched normative data (green/yellow/red), with the TSNIT curve.</li><li>Ganglion cell–inner plexiform layer (GCIPL) or GCC in the macula: early damage, especially in high myopia where RNFL is hard to read.</li>
<li>Disc: rim area, cup volume, Bruch’s membrane opening–minimum rim width (BMO-MRW).</li><li>Progression analysis: same device and protocol over time; event or trend analysis.</li><li>Red disease (false positive): high myopia, tilted discs, segmentation errors. Green disease (false negative): large discs, early damage.</li></ul>
<h2 class="grad-section">Anterior segment OCT</h2>
<ul><li>Angle width (angle opening distance, trabecular-iris space), iris configuration (plateau iris), lens vault.</li><li>Corneal thickness maps, epithelial thickness, LASIK flap and residual stromal bed, ICL vault, graft interfaces (DMEK detachment).</li></ul>
<h2 class="grad-section">Reporting and escalation</h2>
<p>Label scans correctly, note quality issues, compare with previous scans, and alert the clinician per protocol for findings such as new fluid in an injection patient, full-thickness macular hole, or retinal detachment. Diagnosis remains the clinician’s responsibility.</p>
<p class="small">Go deeper: <a href="dme-oct-biomarkers.html">DME OCT biomarkers</a>, <a href="amd.html">AMD</a>, <a href="retinal-layers-oct-made-easy.html">retinal layers and OCT</a>.</p>
''',
 practice=[('List the order for reviewing a macular OCT.', 'Quality; vitreoretinal interface; inner retina; outer retina; RPE; choroid; maps and change.'),
  ('What OCT features suggest active wet AMD?', 'Subretinal or intraretinal fluid, PED, subretinal hyper-reflective material.'),
  ('What is “red disease” in glaucoma OCT?', 'False-positive abnormal results, e.g. in high myopia or segmentation errors.'),
  ('Why use ganglion cell analysis in myopes?', 'RNFL measurement is less reliable in myopic and tilted discs; macular GCIPL helps.'),
  ('What does anterior segment OCT show in angle closure?', 'Narrow angle width, iris configuration, lens vault.')],
 test=[("Subretinal fluid in a dome with a thick choroid suggests:", ["DME", "Central serous chorioretinopathy", "Glaucoma", "ERM"], 1, "CSC."),
  ("Hypertransmission into the choroid indicates:", ["Fluid", "RPE atrophy", "Membrane", "Haemorrhage"], 1, "Geographic atrophy."),
  ("A hyper-reflective line on the retinal surface with wrinkling is:", ["Macular hole", "Epiretinal membrane", "CNV", "Drusen"], 1, "ERM."),
  ("DME cysts are usually in the:", ["RNFL", "INL and OPL", "Choroid", "Vitreous"], 1, "Inner retina."),
  ("The 'flying saucer' sign suggests:", ["Glaucoma", "Hydroxychloroquine toxicity", "CSC", "Retinoblastoma"], 1, "Parafoveal loss."),
  ("Progression analysis requires:", ["Different devices", "Same device and protocol over time", "Only one scan", "Paper prints"], 1, "Comparability."),
  ("DMEK graft detachment is assessed with:", ["Fundus photo", "Anterior segment OCT", "B-scan", "FAF"], 1, "Interface."),
  ("Who makes the diagnosis from OCT?", ["Imager alone", "Clinician", "Patient", "Software only"], 1, "Escalate findings.")]))

M.append(dict(n=7, slug='oct-angiography', title='OCT Angiography (OCTA)',
 crno='OCTA principles, slabs, artefacts and clinical uses',
 k60=['OCTA detects blood flow by motion contrast between repeated scans at the same location: no dye needed.', 'It shows vessels in slabs (superficial, deep capillary plexus, outer retina, choriocapillaris) but cannot show leakage.',
      'Projection artefacts, motion and segmentation errors are common; always check structural B-scans with flow overlay.', 'Uses: CNV detection, diabetic non-perfusion and FAZ, vein occlusion, glaucoma disc perfusion.'],
 body='''
<h2 class="grad-section">How OCTA works</h2>
<ul><li>Multiple B-scans are taken at each position; moving red blood cells change the signal (decorrelation), static tissue does not.</li><li>Algorithms (e.g. SSADA, OMAG, split-spectrum) create flow images; slabs are defined by segmentation boundaries.</li>
<li>Scan sizes: 3×3 mm (high detail), 6×6 mm, wider montages; larger areas have lower density of sampling.</li></ul>
<h2 class="grad-section">Standard slabs</h2>
''' + tb(['Slab', 'What it shows'], [['Superficial capillary plexus', 'RNFL/GCL vessels; FAZ outline'], ['Deep capillary plexus', 'INL/OPL vessels; diabetic and vein occlusion changes'], ['Avascular outer retina', 'Normally no vessels: flow here suggests CNV (type 2/3)'], ['Choriocapillaris', 'Flow voids; type 1 CNV networks just above'], ['Radial peripapillary capillaries', 'Disc perfusion in glaucoma']]) + '''
<h2 class="grad-section">Artefacts</h2>
''' + tb(['Artefact', 'Description'], [['Projection', 'Superficial vessels appear in deeper slabs; projection-removal algorithms help'], ['Motion (lines, doubling)', 'Eye movements; use tracking'], ['Segmentation errors', 'Pathology distorts layer boundaries; slabs wrong'], ['Shadowing', 'Media opacities, haemorrhage, pigment cause flow voids'], ['Low signal', 'As for OCT']]) + '''
<h2 class="grad-section">Clinical uses</h2>
<ul><li>Neovascular AMD: CNV networks; non-exudative CNV.</li><li>Diabetic retinopathy: enlarged irregular FAZ, capillary dropout, microaneurysms, intraretinal microvascular abnormalities, neovascularisation (widefield OCTA).</li>
<li>Vein and artery occlusions: non-perfusion areas.</li><li>Glaucoma and optic neuropathies: peripapillary vessel density.</li><li>Limitations: no leakage, staining or pooling information; small field; artefacts; quantitative metrics differ between devices.</li></ul>
<p class="small">Go deeper: <a href="ffa-icg-angiography-practice-interpretation.html">angiography practice</a>.</p>
''',
 practice=[('How does OCTA detect flow?', 'By motion contrast (decorrelation) between repeated B-scans at the same location.'),
  ('What can FFA show that OCTA cannot?', 'Leakage, staining and pooling.'),
  ('What is projection artefact?', 'Superficial vessel patterns appearing falsely in deeper slabs.'),
  ('Which slab is normally avascular?', 'The outer retina.'),
  ('Name two OCTA findings in diabetic retinopathy.', 'Enlarged irregular FAZ and capillary non-perfusion (also microaneurysms, IRMA).')],
 test=[("OCTA requires:", ["IV dye", "No dye", "Oral dye", "Contact lens"], 1, "Non-invasive."),
  ("Flow in the outer retina slab suggests:", ["Normal", "CNV", "Glaucoma", "Cataract"], 1, "Abnormal."),
  ("OCTA cannot show:", ["Vessels", "Leakage", "FAZ", "Capillary dropout"], 1, "Static image of flow."),
  ("A 3×3 mm scan compared with 6×6 mm gives:", ["Less detail", "Higher detail over a smaller area", "Same", "No image"], 1, "Sampling density."),
  ("Shadowing artefacts come from:", ["Clear media", "Haemorrhage or media opacity", "Fast scans", "Small FAZ"], 1, "Signal blockage."),
  ("Radial peripapillary capillaries are studied in:", ["Cataract", "Glaucoma", "Keratoconus", "Strabismus"], 1, "Disc perfusion."),
  ("Projection removal algorithms address:", ["Motion", "Projection artefacts", "Cost", "Pupil size"], 1, "Deeper slabs."),
  ("Quantitative OCTA metrics between devices are:", ["Identical", "Not directly comparable", "Always wrong", "Not available"], 1, "Device-specific.")]))

M.append(dict(n=8, slug='fluorescein-icg-angiography', title='Fluorescein and Indocyanine Green Angiography',
 crno='Angiography: indications, safety, procedure, phases, normal and abnormal patterns, ICG',
 k60=['FFA: 5 mL of 10% (or 3 mL of 20%) sodium fluorescein IV; photographs from injection through early, mid and late phases (about 10 minutes).', 'Safety: consent, allergy history, IV access, emergency drugs and a doctor nearby; nausea common, anaphylaxis rare.',
      'Hyperfluorescence: leakage, pooling, staining, window defect. Hypofluorescence: blocked fluorescence or filling defect (non-perfusion).', 'ICG (near-infrared) shows the choroid: polypoidal vasculopathy, CSC, choroiditis.'],
 body='''
<h2 class="grad-section">Before the test</h2>
<ul><li>Indication from the clinician; consent explaining side effects (nausea, vomiting, yellow skin and orange urine for about a day, rare allergy).</li><li>History: previous reactions, allergies, asthma, heart disease, pregnancy (usually avoided unless essential), kidney disease, for ICG iodine allergy and liver disease.</li>
<li>Dilate pupils; IV cannula in a good vein; emergency kit (adrenaline, antihistamine, steroids, oxygen) and doctor available.</li><li>Take colour and red-free photos first; check camera filters and timer.</li></ul>
<h2 class="grad-section">Phases of FFA</h2>
''' + tb(['Phase', 'Approximate time after injection', 'What is seen'], [['Pre-arterial (choroidal flush)', '10–12 s', 'Patchy choroidal filling; cilioretinal artery fills'], ['Arterial', '~1 s later', 'Retinal arteries fill'], ['Arteriovenous (capillary)', 'Following seconds', 'Capillaries fill; laminar flow in veins'], ['Venous', 'Up to about 30 s', 'Full venous filling; peak fluorescence'], ['Late (recirculation)', '5–10 minutes', 'Dye fades; leakage and staining remain']]) + '''
<p>Arm-to-retina time is typically about 10–15 seconds (longer in poor circulation).</p>
<h2 class="grad-section">Patterns</h2>
''' + tb(['Pattern', 'Mechanism', 'Examples'], [['Leakage', 'Dye escapes from abnormal vessels; increases in size and intensity, blurred edges', 'CNV, NVD/NVE, CSC (smoke-stack/ink-blot), macular oedema'], ['Pooling', 'Dye collects in a defined space', 'Serous PED, CSC'], ['Staining', 'Dye in tissue, borders stay fixed', 'Drusen, scars, sclera'], ['Window (transmission) defect', 'RPE loss shows choroidal fluorescence; early, fades with choroid, size unchanged', 'Geographic atrophy, RPE atrophy'], ['Blocked fluorescence', 'Something in front blocks view', 'Haemorrhage, pigment, exudates'], ['Filling defect / non-perfusion', 'Vessels or capillaries not filling', 'Ischaemic diabetic retinopathy, vein occlusion, artery occlusion']]) + '''
<h2 class="grad-section">Widefield angiography</h2>
<p>Ultra-widefield FFA shows peripheral non-perfusion and neovascularisation in diabetes, vein occlusion, vasculitis and retinopathy of prematurity.</p>
<h2 class="grad-section">ICG angiography</h2>
<ul><li>Dye highly protein-bound, stays in choroidal vessels; excited and emits in near infrared (about 805/835 nm), visible through RPE, pigment and thin haemorrhage.</li><li>Dose typically 25 mg (adult) in water for injection; contains iodide.</li>
<li>Uses: polypoidal choroidal vasculopathy (polyps), CSC (choroidal hyperpermeability), choroiditis (hypofluorescent dots), tumours.</li></ul>
<h2 class="grad-section">Adverse reactions</h2>
''' + tb(['Reaction', 'Frequency', 'Action'], [['Nausea, vomiting', 'Common', 'Reassure; vomit bowl; slow injection'], ['Vasovagal faint', 'Uncommon', 'Lie flat, legs up'], ['Urticaria, itch', 'Uncommon', 'Antihistamine as ordered'], ['Bronchospasm, anaphylaxis', 'Rare', 'Emergency protocol: adrenaline IM, oxygen, call team'], ['Extravasation', 'Uncommon', 'Stop injection; elevate limb; cold compress; document']]) + '''
<p class="small">Go deeper: <a href="ffa-icg-patterns.html">FFA and ICG patterns</a>, <a href="ffaindications.html">FFA indications</a>, <a href="ffa-icg-angiography-practice-interpretation.html">angiography practice</a>.</p>
''',
 practice=[('What is the usual fluorescein dose?', '5 mL of 10% (500 mg) or 3 mL of 20% intravenously.'),
  ('Name the FFA phases.', 'Choroidal (pre-arterial), arterial, arteriovenous, venous, late.'),
  ('Differentiate a window defect from leakage.', 'Window defect appears early and fades without changing size; leakage increases in size and intensity with blurred edges.'),
  ('When is ICG preferred?', 'For choroidal disease such as polypoidal choroidal vasculopathy, CSC, choroiditis.'),
  ('What should you do if dye extravasates?', 'Stop injecting, elevate the limb, cold compress, document and inform the doctor.')],
 test=[("Typical arm-to-retina time is about:", ["2 s", "10–15 s", "60 s", "5 min"], 1, "Longer with poor circulation."),
  ("Pooling is seen in:", ["Drusen", "Serous PED", "Haemorrhage", "Scar"], 1, "Defined space."),
  ("Hypofluorescence from haemorrhage is:", ["Leakage", "Blocked fluorescence", "Window defect", "Staining"], 1, "Blockage."),
  ("Capillary non-perfusion appears:", ["Hyperfluorescent", "Hypofluorescent", "Normal", "Yellow"], 1, "Filling defect."),
  ("ICG is especially useful for:", ["Retinal capillaries", "Polypoidal choroidal vasculopathy", "Cornea", "Cataract"], 1, "Choroid."),
  ("ICG contains:", ["Iodide", "Penicillin", "Latex", "Fluorescein"], 0, "Ask about iodine allergy."),
  ("Smoke-stack leakage is classic for:", ["DME", "Central serous chorioretinopathy", "Glaucoma", "AMD always"], 1, "CSC."),
  ("Late phase FFA is at about:", ["30 s", "5–10 minutes", "1 hour", "1 day"], 1, "Leakage persists.")]))

M.append(dict(n=9, slug='ultrasound-biometry-topography-teleophthalmology', title='Ultrasound, Biometry, Corneal Topography, Teleophthalmology and AI',
 crno='Other imaging and measurement: B-scan, A-scan and optical biometry, topography and tomography, specular, screening programmes, artificial intelligence',
 k60=['B-scan shows the back of the eye when media are opaque: retinal detachment, vitreous haemorrhage, tumours, foreign bodies.', 'Optical biometry is the standard for axial length; immersion or contact A-scan is used when the view is too dense.',
      'Topography (Placido) maps front curvature; tomography (Scheimpflug or OCT) maps both surfaces and thickness: key for keratoconus and refractive surgery.', 'Teleophthalmology and AI grading support diabetic screening; image quality and data security are essential.'],
 body='''
<h2 class="grad-section">Ultrasound</h2>
<ul><li><b>A-scan:</b> one-dimensional; biometry and tissue reflectivity (standardised echography).</li><li><b>B-scan:</b> two-dimensional, about 10 MHz probe on closed lids with gel; dynamic scanning (patient moves eyes) shows mobility of membranes.</li>
<li>Findings: retinal detachment (bright membrane attached to disc, limited after-movement), PVD (mobile, thin), vitreous haemorrhage (low echoes), choroidal detachment (dome-shaped, not to disc), tumours (melanoma: low internal reflectivity, collar-button), foreign bodies (bright with shadowing).</li><li><b>UBM</b> (35–50 MHz): angle, ciliary body, iris cysts.</li><li>Avoid pressure in suspected open globe.</li></ul>
<h2 class="grad-section">Biometry</h2>
<ul><li><b>Optical biometry</b> (partial coherence or swept-source): axial length, keratometry, anterior chamber depth, lens thickness, white-to-white; non-contact.</li><li><b>Ultrasound biometry</b>: for dense cataracts; immersion technique avoids corneal compression (contact technique can shorten axial length readings).</li>
<li>Check: both eyes, inter-eye difference (axial length over about 0.3 mm or keratometry over about 1 D needs re-measurement), signal quality, previous refractive surgery.</li><li>Errors in biometry cause refractive surprise after cataract surgery.</li></ul>
<h2 class="grad-section">Corneal topography and tomography</h2>
<ul><li>Placido topography: front surface curvature maps (axial, tangential).</li><li>Scheimpflug or OCT tomography: front and back elevation, pachymetry maps, keratoconus indices.</li>
<li>Stop contact lenses before measurement (soft about 1–2 weeks, rigid longer, as per protocol); check tear film; repeat for consistency.</li></ul>
<h2 class="grad-section">Specular microscopy and others</h2>
<p>Endothelial counts before cataract surgery in Fuchs or after trauma; electrophysiology (ERG, VEP) in some imaging departments; visual fields often performed by imaging technicians.</p>
<h2 class="grad-section">Teleophthalmology and screening</h2>
<ul><li>Diabetic retinopathy screening: standard fields, quality checks, grading by trained graders using a protocol (e.g. referable vs non-referable), referral pathways and timelines.</li><li>Ungradable images: repeat with dilation or refer for slit-lamp examination.</li>
<li>Store-and-forward vs real-time consultation; secure transfer and storage.</li><li><b>AI:</b> autonomous and assistive algorithms for diabetic retinopathy screening are approved in some countries; they need good-quality images and clear rules for ungradable cases and referral.</li></ul>
<p class="small">Go deeper: <a href="eye-ultrasound-bscan.html">B-scan</a>, <a href="bscan-ultrasound-patterns.html">B-scan patterns</a>, <a href="cataract-biometry-test.html">biometry</a>, <a href="corneal-topography.html">corneal topography</a>, <a href="diabetic-retinopathy-grading-follow-up-calculator.html">DR grading calculator</a>.</p>
''',
 practice=[('How does a retinal detachment look on B-scan?', 'A bright membrane attached at the disc with limited after-movement.'),
  ('Why is immersion A-scan preferred to contact?', 'Contact compresses the cornea and can shorten axial length.'),
  ('When should biometry be repeated?', 'If the axial length differs by over about 0.3 mm or keratometry by over about 1 D between eyes, or quality is poor.'),
  ('What is the difference between topography and tomography?', 'Topography maps the front surface; tomography maps both surfaces and thickness.'),
  ('What happens to ungradable screening images?', 'Repeat with dilation or refer for clinical examination.')],
 test=[("B-scan probe frequency is typically about:", ["1 MHz", "10 MHz", "100 MHz", "50 kHz"], 1, "Posterior segment."),
  ("UBM is used for:", ["Retina", "Angle and ciliary body", "Optic nerve", "Choroid only"], 1, "High frequency."),
  ("Optical biometry measures:", ["IOP", "Axial length and keratometry", "Fields", "ERG"], 1, "IOL power."),
  ("Contact lenses should be removed before topography because:", ["They change corneal shape", "They are dirty", "Law", "They tint images"], 0, "Warpage."),
  ("A choroidal detachment on B-scan is:", ["Attached to the disc", "Dome-shaped not reaching the disc", "Mobile and thin", "Absent"], 1, "Shape."),
  ("Biometry errors cause:", ["Glaucoma", "Refractive surprise after cataract surgery", "Dry eye", "Ptosis"], 1, "Wrong IOL."),
  ("AI diabetic screening depends on:", ["Poor images", "Good-quality images and clear referral rules", "No grading", "Only OCT"], 1, "Quality."),
  ("Tomography is essential before:", ["Cataract", "Refractive surgery", "Glasses", "FFA"], 1, "Keratoconus screening.")]))

M.append(dict(n=10, slug='data-management-safety-professional-practice', title='Data Management, Safety and Professional Practice',
 crno='Image management (DICOM, PACS), privacy and consent, infection control, patient care, quality, certification',
 k60=['Correct patient ID, eye and date on every image; errors propagate into wrong treatment.', 'Use DICOM and PACS or vendor archives; back up; restrict access; log changes.',
      'Consent for imaging and for teaching/publication; de-identify images used outside care.', 'Certifications: Ophthalmic Photographers’ Society CRA (retinal angiography) and OCT-C (OCT) in the USA; UK ophthalmic imaging qualifications and apprenticeships.'],
 body='''
<h2 class="grad-section">Image management</h2>
<ul><li><b>DICOM:</b> standard format holding images with metadata (patient, device, eye, date); enables sharing between systems.</li><li><b>PACS:</b> picture archiving and communication system for storage and viewing; integration with electronic medical records.</li>
<li>Backups (onsite and offsite), disaster recovery, version control, audit trails.</li><li>Do not alter originals; label processed images clearly.</li></ul>
<h2 class="grad-section">Privacy and consent</h2>
<ul><li>Consent for clinical imaging (often implied for routine tests, explicit for angiography); explicit consent for teaching, research and publication.</li><li>De-identify: remove names and IDs, crop faces where possible.</li><li>India: Digital Personal Data Protection Act, 2023 applies to digital health data; follow institutional policies.</li></ul>
<h2 class="grad-section">Patient care and safety</h2>
<ul><li>Explain procedures; manage photophobia and anxiety; help elderly and disabled patients to the instruments; children: engaging fixation targets.</li><li>Infection control: clean chin and forehead rests, contact lenses (gonio, UBM cups), probes between patients; hand hygiene.</li>
<li>Laser and light safety: imaging devices are within safety limits but avoid unnecessary repeated flashes; caution in photosensitive conditions.</li><li>Emergency readiness in angiography rooms.</li></ul>
<h2 class="grad-section">Quality</h2>
<ul><li>Daily device checks and calibration; service records.</li><li>Image quality audits (gradable rates), turnaround times, error logs (wrong eye/patient).</li><li>Standard protocols per indication (e.g. “new wet AMD” protocol: colour, FAF, OCT cube, OCTA, FFA/ICG as ordered).</li></ul>
<h2 class="grad-section">Certification and careers</h2>
''' + tb(['Credential', 'Body', 'Focus'], [['CRA (Certified Retinal Angiographer)', 'Ophthalmic Photographers’ Society (USA)', 'Fundus photography and angiography'], ['OCT-C (OCT Certified)', 'Ophthalmic Photographers’ Society', 'OCT acquisition and recognition'], ['COA/COT/COMT', 'IJCAHPO', 'Broader ophthalmic technician roles including imaging'], ['UK ophthalmic imaging qualifications', 'University and apprenticeship routes', 'Imaging and diabetic screening (e.g. screener/grader qualifications)']]) + '''
<p>In India, imaging is usually learnt within optometry or ophthalmic technician training and on the job at large eye hospitals.</p>
<p class="small">Go deeper: <a href="ophthalmic-photographer-imaging-career-guide.html">imaging career guide</a>, <a href="emr-software-eye-clinic-paper-vs-electronic.html">EMR in eye clinics</a>.</p>
''',
 practice=[('What is DICOM?', 'A standard for medical images and metadata that allows sharing between systems.'),
  ('Why must the eye be labelled correctly on every image?', 'Wrong labelling can lead to wrong-eye treatment or missed disease.'),
  ('What consent is needed for teaching use of images?', 'Explicit consent, with de-identification where possible.'),
  ('Name two quality indicators for an imaging department.', 'Gradable image rates and labelling error rates (also turnaround times).'),
  ('What does the CRA credential cover?', 'Retinal photography and angiography (Ophthalmic Photographers’ Society).')],
 test=[("PACS stands for:", ["Patient care system", "Picture archiving and communication system", "Photo adjustment software", "None"], 1, "Storage."),
  ("Original images should be:", ["Edited directly", "Kept unaltered; edits on copies", "Deleted after reading", "Printed only"], 1, "Integrity."),
  ("De-identification means:", ["Adding names", "Removing personal identifiers", "Colour correction", "Compression"], 1, "Privacy."),
  ("Chin rests should be cleaned:", ["Weekly", "Between patients", "Never", "Monthly"], 1, "Infection control."),
  ("OCT-C is offered by:", ["IJCAHPO", "Ophthalmic Photographers' Society", "GOC", "EBAA"], 1, "OCT certification."),
  ("A wrong-eye label error should be:", ["Ignored", "Corrected, reported and reviewed", "Hidden", "Deleted"], 1, "Safety."),
  ("Backups should be:", ["Optional", "Regular and include offsite copies", "Yearly only", "On staff phones"], 1, "Recovery."),
  ("India's data protection law for digital personal data is the:", ["IT Act 2000 only", "DPDP Act 2023", "THOA", "RPwD Act"], 1, "Applies to health data.")]))
