from ortho_a import tb
M = []

M.append(dict(n=6, slug='iris-sclera-painting-colour-matching', title='Iris and Sclera Painting, Colour Matching',
 crno='Artistic skills: colour theory, lighting, iris painting, scleral tint and veining',
 k60=['Paint under standardised daylight-quality lighting and check under the patient’s usual lighting too.', 'Build the iris in layers: base colour, stroma pattern, collarette, limbal ring, then pupil.',
      'Pupil size is chosen for average room lighting (it will not change); compare with the fellow eye at the fitting distance.', 'Sclera is rarely pure white: match the tint (often slightly yellow or grey) and veins of the fellow eye.'],
 body='''
<h2 class="grad-section">Colour basics</h2>
<ul><li>Hue, value (lightness) and saturation (chroma). Matching value is often more important than hue for a natural look at conversational distance.</li><li>Colours look different under daylight, warm indoor bulbs and cool LEDs (metamerism). Use a colour-corrected lamp (around 5,000–6,500 K, high colour rendering) for painting and check under other lights.</li>
<li>Iris colour comes from melanin in the anterior border layer and stroma: brown irises have more melanin; blue irises show scattered light from a low-melanin stroma.</li></ul>
<h2 class="grad-section">Iris painting</h2>
<ol><li><b>Iris disc or button:</b> a clear or black acrylic disc of the measured iris diameter (often 11–12.5 mm horizontally in adults), with a pupil of chosen size.</li>
<li><b>Base layer:</b> the dominant background colour.</li><li><b>Stroma detail:</b> radial fibres, crypts, flecks; darker and lighter strokes.</li><li><b>Collarette</b> and pupillary zone colour change.</li>
<li><b>Limbal ring:</b> darker outer ring, important for a youthful appearance; softer in older patients.</li><li>Compare frequently with the fellow eye at about 1 metre and closer; photograph both side by side.</li></ol>
<p>Many Indian patients have dark brown irises: the challenge is subtle variation, limbal ring and correct value rather than colour patterns.</p>
<h2 class="grad-section">Pupil</h2>
<ul><li>Choose a size matching the fellow pupil in typical indoor light (often about 3–4 mm in adults; smaller in elderly).</li><li>Some patients choose a slightly different size for photographs or work settings; explain the trade-off.</li></ul>
<h2 class="grad-section">Sclera</h2>
<ul><li>Scleral shade is set by the base acrylic (white with tints of yellow, grey, blue in children) and by surface tinting.</li><li><b>Veins:</b> fine red fibres or painted lines following the pattern of the fellow eye, more near the corners (canthi) and fewer near the iris.</li>
<li>Pinguecula or pigment spots may be added for realism if present on the other eye.</li></ul>
<h2 class="grad-section">Corneal clarity and depth</h2>
<p>A clear PMMA layer over the iris forms the “cornea”; its thickness and curvature create depth and highlights. Too flat looks dull; too thick magnifies the iris.</p>
<h2 class="grad-section">Records</h2>
<p>Record pigments, layer order, pupil size, iris diameter and photographs, so the next prosthesis can be matched quickly.</p>
''',
 practice=[('Why paint under colour-corrected light?', 'Colours change with lighting (metamerism); a standard daylight lamp gives consistent matching.'),
  ('List the layers of a painted iris.', 'Base colour, stroma detail, collarette and pupillary zone, limbal ring, then pupil.'),
  ('Why does a limbal ring matter?', 'It defines the iris edge and gives a natural, youthful appearance.'),
  ('How do you choose pupil size?', 'Match the fellow pupil in typical indoor lighting.'),
  ('Why is the sclera not painted pure white?', 'Real sclera is slightly tinted and veined; pure white looks artificial.')],
 test=[("For colour matching, use lighting of about:", ["2,000 K", "5,000–6,500 K with high colour rendering", "UV light", "Red light"], 1, "Daylight quality."),
  ("Blue iris colour mainly results from:", ["Blue pigment", "Light scattering in a low-melanin stroma", "Blood", "Lens"], 1, "Structural colour."),
  ("The darker ring at the edge of the iris is the:", ["Collarette", "Limbal ring", "Pupil", "Sclera"], 1, "Important for realism."),
  ("Scleral veins are usually more prominent:", ["Near the iris", "Near the canthi", "Absent", "Only in children"], 1, "Corners."),
  ("Value refers to:", ["Hue", "Lightness/darkness", "Price", "Saturation"], 1, "Often most important."),
  ("Metamerism means:", ["Two colours match under one light but not another", "Colour fading", "Paint drying", "Iris growth"], 0, "Check under several lights."),
  ("An overly thick clear corneal layer will:", ["Shrink the iris", "Magnify the iris", "Have no effect", "Change hue"], 1, "Optical effect."),
  ("Pigment formulas and photographs are recorded to:", ["Satisfy law only", "Reproduce the match in future prostheses", "Sell more", "Nothing"], 1, "Consistency.")]))

M.append(dict(n=7, slug='processing-flasking-curing-polishing', title='Processing: Flasking, Curing, Finishing and Polishing',
 crno='Laboratory processes: investing, flasking, packing, curing, deflasking, finishing, polishing and quality control',
 k60=['The wax pattern is invested in stone in a flask, wax eliminated, then acrylic packed in dough stage.', 'The painted iris is positioned in the mould and encapsulated with clear acrylic in a second stage.',
      'Cure under pressure with controlled heat to avoid porosity; cool slowly to avoid stress.', 'Finish with progressively finer abrasives and polish to a high gloss, especially the back surface.'],
 body='''
<h2 class="grad-section">Steps</h2>
''' + tb(['Step', 'Key points'], [['Investing', 'Wax pattern embedded in dental stone in the lower half of a flask; separating medium; upper half poured'], ['Wax elimination', 'Boil out wax; clean mould; apply separating medium (e.g. alginate-based)'], ['Packing (sclera)', 'Scleral acrylic mixed to correct powder–liquid ratio; packed at dough stage; trial closures to remove excess (flash)'], ['Iris placement', 'Painted iris disc positioned at marked centre and angle'], ['Curing', 'Water bath curing cycle under clamp pressure; avoid rapid heating (gaseous porosity)'], ['Cooling and deflasking', 'Slow bench cooling; careful removal to avoid fractures'], ['Clear (corneal) layer', 'Front surface cut back over the iris, veins added, clear acrylic applied and cured'], ['Finishing', 'Trim flash; shape edges; smooth with burs, then sandpapers of increasing grit'], ['Polishing', 'Pumice slurry on rag wheel, then polishing compound to high gloss; avoid overheating'], ['Quality control', 'Check for bubbles, cracks, sharp edges, colour, dimensions; clean and disinfect']]) + '''
<h2 class="grad-section">Common faults</h2>
''' + tb(['Fault', 'Cause'], [['Porosity (internal bubbles)', 'Overheating, too rapid curing, undermixing'], ['Surface porosity', 'Insufficient pressure, insufficient dough'], ['Crazing', 'Solvent contact, stress, alcohol'], ['Colour shift', 'Wrong curing, self-cure use, contamination'], ['Warping', 'Rapid cooling, uneven heating'], ['Rough back surface', 'Inadequate finishing; causes discharge']]) + '''
<h2 class="grad-section">Polishing schedule for patients</h2>
<ul><li>Professional polishing is commonly advised about once a year (more often if deposits form quickly), with full assessment.</li><li>Remaking every few years in adults (often 5 years or so, depending on wear, socket changes and fit), more often in children.</li>
<li>Never polish with household abrasives, alcohol or solvents.</li></ul>
<h2 class="grad-section">Repairs and modifications</h2>
<ul><li>Adding to edges or back surface with self-cure or light-cure acrylic for minor fit changes; full remake when major changes are needed.</li><li>Ensure modified areas are polished to the same smoothness.</li></ul>
''',
 practice=[('At what stage is acrylic packed?', 'Dough stage.'),
  ('What causes porosity in cured acrylic?', 'Overheating or too rapid curing, undermixing, insufficient pressure.'),
  ('Why cool the flask slowly?', 'To avoid stress and warping.'),
  ('What causes crazing?', 'Solvents (including alcohol) and stress.'),
  ('How often is professional polishing advised?', 'About once a year, more often if needed.')],
 test=[("Wax is removed from the mould by:", ["Freezing", "Boiling out", "Sanding", "Leaving it"], 1, "Wax elimination."),
  ("Excess material squeezed out during trial closure is called:", ["Porosity", "Flash", "Crazing", "Stroma"], 1, "Trim later."),
  ("Rapid heating during cure causes:", ["Better gloss", "Gaseous porosity", "Colour accuracy", "Nothing"], 1, "Monomer boils."),
  ("The final high gloss uses:", ["Coarse burs", "Polishing compound on a soft wheel", "Sandpaper only", "Alcohol"], 1, "After pumice."),
  ("Patients should not clean prostheses with:", ["Mild soap and water", "Alcohol or solvents", "Saline", "Clean cloth"], 1, "Crazing."),
  ("A rough back surface leads to:", ["Better retention", "Discharge and irritation", "Better colour", "Nothing"], 1, "Polish well."),
  ("The clear corneal layer is added:", ["Before painting", "Over the iris after cutting back the front", "Never", "On the back"], 1, "Encapsulation."),
  ("Typical adult remake interval is about:", ["Every month", "Every few years (often around 5)", "Never", "Every 20 years"], 1, "Depends on fit and wear.")]))

M.append(dict(n=8, slug='scleral-shells-conformers-special-cases', title='Scleral Shells, Conformers and Special Cases',
 crno='Special prostheses: scleral cover shells, conformers, children, microphthalmia, exenteration, facial and orbital prostheses',
 k60=['Scleral shells cover a blind, shrunken (phthisical) but comfortable eye; a painful blind eye needs medical or surgical treatment first.',
      'Shells must be thin and fitted gently: corneal sensitivity remains in some eyes, and pressure can cause abrasions or ulcers.', 'Children with micro- or anophthalmia need staged expansion from early infancy.',
      'Exenteration patients need orbital prostheses (usually silicone) retained by adhesive, glasses or implants.'],
 body='''
<h2 class="grad-section">Scleral cover shells</h2>
<ul><li>Indications: blind eye with corneal scar, phthisis bulbi, microphthalmia, disfigured eye; also as a trial before deciding on surgery.</li><li>Contraindications: painful eye (until treated), active inflammation or infection, an eye with useful vision (unless a clear-pupil cosmetic shell or tinted contact lens is planned).</li>
<li>Fitting: start with thin trial shells; increase wearing time gradually; check the cornea with fluorescein for abrasion; teach removal if pain occurs.</li><li>Sensitive eyes may tolerate only part-time wear; topical lubricants help.</li></ul>
<h2 class="grad-section">Cosmetic (prosthetic) contact lenses</h2>
<p>Tinted soft lenses with painted iris and black or clear pupil can cover corneal scars or iris defects in eyes that tolerate contact lenses, often fitted by optometrists; ocularists may refer.</p>
<h2 class="grad-section">Conformers and socket expansion</h2>
<ul><li>Post-operative conformers maintain fornices (Module 2).</li><li><b>Congenital anophthalmia/microphthalmia:</b> start within weeks of birth; serially larger conformers every few weeks to months; hydrogel expanders in some centres; aim to stimulate orbit and lid growth; then prostheses.</li>
<li><b>Contracted sockets:</b> after grafting, conformers hold the new fornices while healing; long-term wear prevents re-contraction.</li></ul>
<h2 class="grad-section">Orbital and facial prostheses</h2>
<ul><li>After exenteration: silicone orbital prosthesis including lids, lashes and skin colour; matched to skin tone with intrinsic and extrinsic colouring.</li><li>Retention: medical adhesives, attachment to spectacles, or bone-anchored (osseointegrated) implants with magnets or clips.</li>
<li>Skin care: cleaning, avoiding adhesive irritation; replace about every 1–2 years.</li><li>Teamwork with oculoplastic, oncology, prosthodontic and maxillofacial teams.</li></ul>
<h2 class="grad-section">Other special situations</h2>
<ul><li><b>Radiotherapy-treated sockets:</b> dry, contracted, fragile; gentle fitting and lubrication.</li><li><b>Implant pegging</b> (motility coupling) is rarely done now because of exposure and infection.</li>
<li><b>Patients with dementia or poor dexterity:</b> carers trained; reduce handling; simple routines.</li></ul>
<p class="small">Go deeper: <a href="enucleation-evisceration-exenteration.html">enucleation, evisceration and exenteration</a>.</p>
''',
 practice=[('When is a scleral shell suitable?', 'For a blind, comfortable, shrunken or disfigured eye without active inflammation.'),
  ('Why must shells be fitted gently and checked with fluorescein?', 'The cornea may remain sensitive; pressure can cause abrasion or ulceration.'),
  ('How is congenital anophthalmia managed?', 'Early serial expansion with increasing conformers or expanders, then prostheses, often with plastic surgery support.'),
  ('How are orbital prostheses retained?', 'Adhesives, spectacles, or osseointegrated implants with magnets or clips.'),
  ('How often are silicone orbital prostheses replaced?', 'About every 1–2 years.')],
 test=[("A painful blind eye should first:", ["Get a shell immediately", "Be treated medically or surgically", "Be ignored", "Be painted"], 1, "Pain first."),
  ("Phthisis bulbi means:", ["Enlarged eye", "Shrunken, non-functioning eye", "Normal eye", "Tumour"], 1, "Shell candidate."),
  ("Scleral shell wear is usually started:", ["Full time immediately", "Gradually increasing wearing time", "Only at night", "Never"], 1, "Tolerance."),
  ("Exenteration prostheses are usually:", ["PMMA shells", "Silicone orbital prostheses", "Glass", "Contact lenses"], 1, "Include lids."),
  ("Osseointegrated implants are used to:", ["Colour prostheses", "Anchor facial/orbital prostheses to bone", "Replace the lens", "Treat infection"], 1, "Retention."),
  ("Serial conformer expansion in infants aims to:", ["Improve vision", "Stimulate orbital and lid growth", "Treat glaucoma", "Prevent myopia"], 1, "Growth."),
  ("Fluorescein after shell wear checks for:", ["IOP", "Corneal abrasion", "Colour", "Field"], 1, "Pressure injury."),
  ("Implant pegging is now:", ["Universal", "Rarely done because of complications", "Required by law", "Used in all children"], 1, "Exposure and infection.")]))

M.append(dict(n=9, slug='socket-care-hygiene-complications-follow-up', title='Socket Care, Hygiene, Complications and Follow-Up',
 crno='Patient care: insertion and removal, cleaning, infection control, managing discharge and irritation, follow-up schedules',
 k60=['Teach insertion (upper edge first under upper lid) and removal (pull lower lid down, look up, let prosthesis slide out) with clean hands.',
      'Most adults do not need daily removal; remove and clean when needed, as advised (often weekly or monthly).', 'Discharge causes: deposits, rough surface, over-handling, poor fit, allergy, infection, lid problems.',
      'Red flags: pain, swelling, fever, bleeding, exposed implant, prosthesis repeatedly falling out → see the doctor.'],
 body='''
<h2 class="grad-section">Insertion and removal</h2>
''' + tb(['Step', 'Insertion', 'Removal'], [['1', 'Wash hands; moisten prosthesis', 'Wash hands; work over a soft towel'], ['2', 'Hold with notch/marked side correctly oriented (usually the narrow pointed end towards the nose)', 'Look up; pull lower lid down'], ['3', 'Lift upper lid; slide the upper edge up under it', 'Press lower lid gently inward and upward at the lower edge, or use a small suction cup'], ['4', 'Pull lower lid down; let the lower edge slip behind it', 'Let the prosthesis slide out into the hand'], ['5', 'Check position; blink', 'Clean and store moist or reinsert']]) + '''
<h2 class="grad-section">Cleaning</h2>
<ul><li>Rinse in clean (boiled and cooled) water or saline; gently rub with fingers and mild unperfumed soap if advised; rinse thoroughly.</li><li>Avoid alcohol, solvents, abrasive cleaners, boiling water (for acrylic), and dropping on hard surfaces.</li>
<li>Wipe the front surface in place with a clean tissue towards the nose, to avoid rotating the prosthesis.</li><li>Lubricant drops (e.g. silicone-based or carboxymethylcellulose) for dryness and crusting, as advised.</li><li>Swimming: goggles; avoid rubbing.</li></ul>
<h2 class="grad-section">Problems and solutions</h2>
''' + tb(['Problem', 'Likely cause', 'Action'], [['Mucoid discharge', 'Deposits, rough surface, over-handling, allergy', 'Clean, professional polish, reduce handling, lubricants, check fit'], ['Purulent discharge, pain, swelling', 'Infection', 'Medical review; swab; antibiotics'], ['Prosthesis rotates or falls out', 'Shallow fornix, lax lower lid, poor fit', 'Refit; refer for lid tightening or fornix surgery'], ['Lid irritation, crusting', 'Blepharitis, dryness', 'Lid hygiene, lubricants'], ['Giant papillary conjunctivitis', 'Deposit reaction', 'Polish, reduce wear briefly, anti-allergy drops'], ['Implant exposure', 'Pressure, thin tissue', 'Refer urgently; modify back surface'], ['Upper lid droop or deep sulcus', 'Volume loss', 'Modify prosthesis; refer for surgery']]) + '''
<h2 class="grad-section">Infection control in the ocularist clinic</h2>
<ul><li>Hand hygiene before and after each patient; gloves when handling prostheses and sockets.</li><li>Disinfect instruments, trays and impression equipment as per protocol; single-use items where possible.</li>
<li>Clean prostheses received for polishing; separate clean and dirty areas in the lab.</li><li>Biomedical waste segregation as per national rules.</li></ul>
<h2 class="grad-section">Follow-up schedule</h2>
<ul><li>First review a few weeks after fitting; then about yearly for adults (assessment and polishing); more often for children and problem sockets.</li><li>Remake when fit, colour or comfort deteriorate, or socket changes (often every few years).</li>
<li>Annual check of the remaining eye by an eye doctor or optometrist.</li></ul>
<p class="small">Patient leaflet: <a href="artificial-eye-care-patients.html">caring for your artificial eye</a>.</p>
''',
 practice=[('Describe removal of an artificial eye.', 'Wash hands, look up, pull lower lid down, press under the lower edge to let it slide out into the hand (or use a suction cup).'),
  ('Why avoid frequent removal?', 'Over-handling irritates the socket and increases discharge.'),
  ('A patient has thick yellow discharge and pain. Action?', 'Same-day medical review for infection.'),
  ('What should never be used to clean acrylic eyes?', 'Alcohol, solvents, abrasives or boiling water.'),
  ('How often should adults be reviewed?', 'About yearly with polishing, plus the remaining eye checked.')],
 test=[("When inserting, the first edge to go in is usually the:", ["Lower edge", "Upper edge under the upper lid", "Nasal edge", "Any"], 1, "Then lower lid."),
  ("Frequent daily removal often causes:", ["Better comfort", "More irritation and discharge", "Better colour", "Nothing"], 1, "Handle less."),
  ("A suction cup is used for:", ["Polishing", "Removal", "Painting", "Impressions"], 1, "Easier removal."),
  ("Mucoid discharge is commonly due to:", ["Deposits and rough surfaces", "Glaucoma", "Myopia", "Cataract"], 0, "Polish."),
  ("Purulent discharge with fever needs:", ["Polishing", "Medical review", "New paint", "Nothing"], 1, "Infection."),
  ("Wiping the prosthesis in place should be:", ["Towards the ear", "Towards the nose", "Circular", "Upwards"], 1, "Avoid rotation."),
  ("Swimming with a prosthesis is safer with:", ["No precautions", "Goggles", "Removing it", "Tinted glasses"], 1, "Prevent loss."),
  ("The remaining eye should be checked:", ["Never", "About yearly", "Every 10 years", "Only if blind"], 1, "Protect sight.")]))

M.append(dict(n=10, slug='photography-records-professional-practice', title='Photography, Records, Ethics and Professional Practice',
 crno='Professional practice: documentation, photography, consent, ethics, teamwork, training and certification',
 k60=['Keep detailed records: socket findings, impressions, materials, pigment formulas, photographs, advice and follow-up.', 'Photographs need consent and secure storage; never share identifiable images without permission.',
      'Ocularists work in teams with oculoplastic surgeons, oncologists, paediatricians and counsellors.', 'Training is usually by long apprenticeship; certification exists in some countries (e.g. Board Certified Ocularist via NEBO in the USA).'],
 body='''
<h2 class="grad-section">Documentation</h2>
<ul><li>History, socket examination, implant type and surgery dates, existing prosthesis condition.</li><li>Impression method and material, pattern adjustments, iris diameter, pupil size, pigment formulas, scleral shade, vein pattern.</li>
<li>Fitting notes, instructions given, problems and referrals, follow-up dates.</li><li>Material batch numbers where relevant (traceability).</li></ul>
<h2 class="grad-section">Clinical photography</h2>
<ul><li>Standard views: frontal primary gaze, up, down, side gazes, profile, close-up of fellow eye iris under standard lighting with a colour reference card.</li><li>Consent for clinical use, separate consent for teaching or publication; store securely; de-identify where possible.</li></ul>
<h2 class="grad-section">Ethics and communication</h2>
<ul><li>Honest information about expected appearance, movement, costs and lifespan.</li><li>Respect for patient choices (e.g. pupil size, glass vs acrylic where available).</li>
<li>Sensitivity to grief, body image and cultural factors; confidentiality.</li><li>Fair pricing; clear information on what is included (follow-up, polishing).</li></ul>
<h2 class="grad-section">Teamwork and referral</h2>
<ul><li>Oculoplastic surgeons: implant problems, lid malposition, socket reconstruction.</li><li>Ocular oncology: retinoblastoma and melanoma survivors, radiotherapy sockets.</li><li>Paediatrics and genetics: congenital anomalies, syndromes.</li><li>Counsellors, social workers, support groups.</li><li>Optometrists: remaining eye, protective eyewear, cosmetic contact lenses.</li></ul>
<h2 class="grad-section">Training and certification</h2>
''' + tb(['Country', 'Route (summary)'], [['USA', 'Apprenticeship (American Society of Ocularists; about 10,000 hours and coursework); Board Certified Ocularist (BCO) through the National Examining Board of Ocularists (NEBO)'], ['UK', 'NHS ocular prosthetics services (maxillofacial or ophthalmic departments), in-service training; Institute of Maxillofacial Prosthetists and Technologists for facial work'], ['Germany and Europe', 'Glass eye craft apprenticeships (Ocularistik)'], ['India', 'Mostly in-house training at large eye hospitals and private ocularists; no national certification at present']]) + '''
<h2 class="grad-section">Continuing development</h2>
<p>Attend workshops and conferences, keep a portfolio of cases (with consent), audit outcomes (patient satisfaction, discharge, remake rates), and keep up with digital techniques (scanning, 3D printing of moulds).</p>
<p class="small">Go deeper: <a href="ocularist-artificial-eye-career-guide.html">ocularist career guide</a>.</p>
''',
 practice=[('What standard photographs do ocularists take?', 'Frontal in primary and other gazes, profile, and close-up of the fellow iris with a colour reference under standard lighting.'),
  ('Which professionals do ocularists work with?', 'Oculoplastic surgeons, ocular oncologists, paediatricians, counsellors and optometrists.'),
  ('What does BCO stand for and who awards it?', 'Board Certified Ocularist, awarded by the National Examining Board of Ocularists (USA).'),
  ('What should records include for a new prosthesis?', 'Socket findings, impression, adjustments, iris diameter, pupil size, pigment formulas, scleral shade, photographs, advice and follow-up.'),
  ('How can outcomes be audited?', 'Patient satisfaction, discharge complaints, remake rates, complication referrals.')],
 test=[("Clinical photographs for publication need:", ["No consent", "Specific consent", "Payment", "A court order"], 1, "Separate consent."),
  ("A colour reference card in photos helps:", ["Decoration", "Consistent colour assessment", "Focus", "Speed"], 1, "Standardisation."),
  ("Implant exposure should be referred to:", ["Optician", "Oculoplastic surgeon", "Dentist", "Pharmacist"], 1, "Surgery."),
  ("US ocularist certification is by:", ["IJCAHPO", "NEBO", "GOC", "EBAA"], 1, "BCO."),
  ("Training in ocularistry is mostly by:", ["Short online course", "Long apprenticeship", "University degree only", "None"], 1, "Hands-on craft."),
  ("Pigment formulas are recorded mainly to:", ["Calculate tax", "Reproduce the match later", "Report to police", "Advertise"], 1, "Future prostheses."),
  ("Ethical practice includes:", ["Promising perfect movement", "Honest information about appearance, movement and cost", "Hiding costs", "Ignoring grief"], 1, "Trust."),
  ("Digital methods emerging in ocularistry include:", ["Telegraph", "Scanning and 3D printing", "Glassblowing only", "X-rays"], 1, "Research and practice.")]))
