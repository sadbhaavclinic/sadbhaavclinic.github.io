from ortho_a import tb
M = []

M.append(dict(n=6, slug='frames-facial-measurements-selection', title='Frames, Facial Measurements and Frame Selection',
 crno='Frame materials and construction, boxing system, facial measurements, frame selection and fit',
 k60=['Boxing system: horizontal box size (A), vertical (B), distance between lenses (DBL); box centre distance = A + DBL.',
      'Measure monocular PDs with a pupillometer for distance and near; heights from the lowest point of the lens shape.', 'Frame fit: bridge carries the weight, temples straight back and bent behind the ear, eyes near the horizontal box centre, lashes clear.',
      'Choose frames to suit the prescription: high minus small and round, high plus small with good centration, progressives deep enough for the corridor.'],
 body='''
<h2 class="grad-section">Frame materials</h2>
''' + tb(['Material', 'Properties'], [['Cellulose acetate', 'Most common plastic; many colours; adjustable with heat; can shrink with age'], ['Nylon / polyamide (e.g. TR90)', 'Light, flexible, sports and children’s frames; limited adjustment'], ['Optyl (epoxy)', 'Light, memory when heated'], ['Nickel silver, Monel', 'Traditional metals; nickel allergy possible'], ['Stainless steel', 'Strong, hypoallergenic, thin'], ['Titanium and beta-titanium', 'Very light, strong, hypoallergenic, flexible; specialist repair'], ['Rimless and semi-rimless (supra)', 'Light, discreet; need impact-resistant lens materials; edges show']]) + '''
<h2 class="grad-section">Frame parts and the boxing system</h2>
<ul><li>Front, rims, bridge (fixed or with pad arms), endpieces, joints/hinges (including sprung), sides/temples (straight, curl, drop-end).</li>
<li><b>Boxing system:</b> a box drawn around each lens shape. A = horizontal box length, B = vertical depth, DBL = distance between lenses (at box), C = box centre distance (A + DBL). Marked on the frame, e.g. 52□18 140 (A□DBL side length).</li>
<li><b>Effective diameter (ED)</b>: twice the longest radius from the box centre to the lens edge; used for blank size.</li></ul>
<h2 class="grad-section">Facial measurements</h2>
''' + tb(['Measurement', 'How', 'Use'], [['Distance PD (binocular and monocular)', 'Pupillometer or PD rule (patient fixes your open eye at 40 cm, you close the opposite eye)', 'Centration'], ['Near PD', 'Pupillometer near setting or measured at reading distance', 'Near centration, segment inset'], ['Fitting/segment heights', 'From the lowest point of the lens shape to the pupil centre (PAL) or lower lid (bifocal), frame adjusted', 'Vertical centration'], ['Back vertex distance', 'Distance gauge or rule through the closed lid (add about 1 mm)', 'High powers'], ['Pantoscopic tilt and wrap (face-form)', 'Protractor or measuring device', 'Free-form compensation'], ['Head width, temple length, bridge measurements (crest height, splay and frontal angles)', 'Facial gauges', 'Frame fit']]) + '''
<p>Centration rule: optical centres should be in front of the pupils in the direction of gaze for the main task; lower OCs about 1 mm per 2° of pantoscopic tilt to keep the optical axis through the eye’s centre of rotation.</p>
<h2 class="grad-section">Frame selection</h2>
<ul><li><b>Prescription:</b> high minus: small, round, thick rims, box centre close to PD; high plus: small round with accurate centration; strong cylinder: avoid large wraps; progressives: depth adequate for corridor.</li>
<li><b>Face and lifestyle:</b> bridge fit for nose shape (Asian and African nose bridges often need adjustable pads or low-bridge designs), skin allergy, sports, occupation, budget.</li><li><b>Children:</b> fit the bridge first; curl sides or bands for toddlers; flexible hinges; impact-resistant lenses.</li>
<li><b>Appearance:</b> respect the patient’s taste; advise honestly on lens thickness and suitability.</li></ul>
<h2 class="grad-section">Standard alignment</h2>
<ul><li>Fronts straight and flat; sides parallel and opening equally; pads symmetrical; let-back (side angle) and pantoscopic tilt equal on both sides.</li><li>Check on a flat surface (four-point touch for flat fronts) and from above.</li></ul>
<p class="small">Go deeper: <a href="spectacle-dispensing-reference.html">dispensing reference</a>.</p>
''',
 practice=[('Explain the frame marking 54□16 140.', 'Horizontal box length 54 mm, DBL 16 mm, side length 140 mm.'),
  ('How do you measure monocular PD with a rule?', 'Patient fixes your open eye at about 40 cm; measure from bridge centre to each pupil centre, closing your opposite eye for each.'),
  ('Which frame suits a −9.00 D myope?', 'Small, round, thick-rimmed with box centre distance close to the PD.'),
  ('What is the effective diameter?', 'Twice the longest radius from the box centre to the edge of the lens shape.'),
  ('How much should OCs be lowered for pantoscopic tilt?', 'About 1 mm per 2° of tilt.')],
 test=[("In the boxing system, DBL is:", ["Lens width", "Distance between lenses", "Side length", "Lens depth"], 1, "Bridge size."),
  ("Box centre distance equals:", ["A − DBL", "A + DBL", "B + DBL", "ED"], 1, "Frame PD."),
  ("Titanium frames are valued for being:", ["Heavy and rigid", "Light, strong and hypoallergenic", "Cheap", "Easy to heat-adjust"], 1, "Specialist repair."),
  ("Fitting heights are measured with the frame:", ["Unadjusted", "Adjusted to the face", "On the table", "Upside down"], 1, "Accuracy."),
  ("Nickel allergy suggests avoiding:", ["Titanium", "Nickel silver/Monel", "Acetate", "Nylon"], 1, "Use titanium or steel."),
  ("BVD is measured through the closed lid with an addition of about:", ["1 mm", "5 mm", "10 mm", "0 mm"], 0, "Lid thickness."),
  ("For toddlers, sides are often:", ["Straight", "Curl sides or bands", "Removed", "Extra long"], 1, "Secure fit."),
  ("Pantoscopic tilt correction lowers OCs by about:", ["1 mm per 2°", "5 mm per 1°", "None", "1 cm per 1°"], 0, "Centre of rotation.")]))

M.append(dict(n=7, slug='verification-focimetry-standards', title='Verification, Focimetry and Standards',
 crno='Checking finished spectacles: power, axis, prism, centration, heights, cosmetic and impact standards',
 k60=['Verify every pair before collection: sphere, cylinder, axis, add, prism, centration, segment/fitting heights, lens type, coatings, tint, frame and cosmetic quality.',
      'Focimeters measure back vertex power: place the back surface against the lens stop.', 'Measure adds on the front surface for most multifocals (front vertex) as per manufacturer.',
      'Know the tolerance standard used in your country (e.g. ISO 21987) and record verification.'],
 body='''
<h2 class="grad-section">Focimeters</h2>
<ul><li><b>Manual (projection or eyepiece):</b> focus the eyepiece first; place lens back surface on the stop, centred; find sphere (all lines sharp or first line sharp), then cylinder (second line), axis from the protractor; read prism from the target displacement on rings.</li>
<li><b>Automatic:</b> faster, prints readings; still check centration and alignment; less reliable on some progressives and tinted or coated lenses.</li><li><b>Back vertex power</b> is what the eye experiences; measure distance with the back surface against the stop.</li>
<li><b>Add measurement:</b> for front-surface multifocals, measure front vertex powers of distance and near portions with the front surface against the stop; difference = add. For progressives, use the manufacturer’s measuring circles and the engraved add.</li></ul>
<h2 class="grad-section">Checking centration and prism</h2>
<ul><li>Mark OCs with the focimeter; measure distance between OCs against the ordered PD; or check prism at the patient’s PD points.</li><li>Unwanted prism is assessed against tolerance; vertical errors are more troublesome than horizontal.</li>
<li><b>Progressives:</b> restore the temporary markings with the manufacturer’s centration chart from the permanent engravings (usually 34 mm apart, with the add and brand logo); check fitting cross heights and monocular PDs; check prism at the prism reference point (prism thinning is normal and equal in both lenses).</li></ul>
<h2 class="grad-section">Other checks</h2>
<ul><li>Segment heights and insets; lens type and design ordered; material; coatings (look at reflections), tints and photochromic activation; UV transmission (UV meter).</li><li>Surface quality (scratches, waves, crazing), edge quality and fit in rims, screws tight, frame alignment.</li>
<li><b>Thickness</b> at centre and edges matches expectations (e.g. minimum centre thickness for polycarbonate safety lenses).</li><li><b>Impact standards</b> where required (e.g. drop-ball tests in some countries); safety eyewear markings.</li></ul>
<h2 class="grad-section">Tolerances</h2>
<p>ISO 21987 (mounted spectacle lenses) sets tolerances that become wider as power increases. Examples of the principle: sphere tolerance about ±0.12 D for lower powers, rising for higher powers; cylinder axis tolerance tighter for higher cylinders (roughly ±15° for very low cylinders down to about ±3° for cylinders above 1.50 D); prism and centration limits for horizontal and vertical errors. Always use the current version of the standard adopted in your country rather than memorised numbers.</p>
<h2 class="grad-section">Neutralisation without a focimeter</h2>
<p>Hand neutralisation with trial lenses: hold the unknown lens against a trial lens of opposite power until no movement in each meridian; useful for checking old spectacles and training.</p>
<p class="small">Go deeper: <a href="spectacle-dispensing-reference.html">dispensing reference</a>, <a href="spectacle-non-tolerance-troubleshooting.html">non-tolerance troubleshooting</a>.</p>
''',
 practice=[('Which surface faces the focimeter stop for distance power?', 'The back (eye-side) surface, to measure back vertex power.'),
  ('How do you measure the add of a front-surface bifocal?', 'Turn the lens round (front surface to the stop) and measure front vertex power of distance and near; the difference is the add.'),
  ('How do you find progressive markings after they are removed?', 'Locate the engraved circles (usually 34 mm apart), place on the manufacturer’s centration chart and re-mark.'),
  ('Why is prism thinning in progressives acceptable?', 'It is equal base-down in both lenses, reducing thickness without causing vertical imbalance.'),
  ('Why are axis tolerances tighter for high cylinders?', 'An axis error causes a larger residual cylinder when the cylinder is high.')],
 test=[("Distance power is measured as:", ["Front vertex power", "Back vertex power", "Equivalent power", "Surface power"], 1, "What the eye experiences."),
  ("The first step with a manual focimeter is to:", ["Insert the lens", "Focus the eyepiece", "Read the axis", "Mark the lens"], 1, "Avoid accommodation errors."),
  ("Progressive engraving circles are usually separated by:", ["10 mm", "34 mm", "60 mm", "4 mm"], 1, "Design standard."),
  ("Prism thinning in progressives is:", ["Unequal base-out", "Equal base-down in both lenses", "A defect", "Base-in only"], 1, "Reduces thickness."),
  ("Axis tolerance is tightest for:", ["Low cylinders", "High cylinders", "Sphere only", "Plano"], 1, "Larger effect."),
  ("ISO 21987 covers:", ["Contact lenses", "Mounted spectacle lenses", "Sunglasses only", "Frames only"], 1, "Tolerances."),
  ("Which error is generally least tolerated?", ["Horizontal base-out", "Vertical prism", "Tint shade", "Frame colour"], 1, "Small vertical fusional range."),
  ("A UV meter checks:", ["Power", "UV transmission", "Axis", "Thickness"], 1, "Protection claims.")]))

M.append(dict(n=8, slug='fitting-adjustments-repairs-non-tolerance', title='Fitting, Adjustments, Repairs and Non-Tolerance',
 crno='Collection and fitting, frame adjustment techniques, repairs, handling complaints and non-tolerance',
 k60=['Collection: verify, adjust to face, check vision at all distances, teach use and care, document.', 'Most complaints are fitting problems: check centration, heights, tilt, BVD and wrap before blaming the prescription.',
      'Non-tolerance work-up: compare old and new specs (power, base curves, lens type, centration), check the prescription with the prescriber if needed.', 'Heat acetate gently; never heat with lenses that can be damaged; use correct pliers for metal frames.'],
 body='''
<h2 class="grad-section">Collection (fitting)</h2>
<ol><li>Verify the spectacles (Module 7).</li><li>Adjust: frame level, pads sitting flat, sides touching behind the ears without pressure, correct tilt and vertex distance, no lash contact.</li>
<li>Check vision at distance, intermediate and near; for progressives check the zones and teach head movement.</li><li>Explain adaptation (a few days for new prescriptions, up to 1–2 weeks for progressives), care and cleaning, warranty.</li><li>Record fit and advice; arrange follow-up if needed.</li></ul>
<h2 class="grad-section">Adjustments</h2>
''' + tb(['Problem', 'Adjustment'], [['Frame sits lower on one side', 'Bend the side on the high side down at the joint (or adjust pad); or the opposite side up'], ['Frame too tight behind ears', 'Lengthen or reshape the drop of the side; widen at the joints'], ['Frame slips down', 'Increase side pressure behind ear, adjust pads closer, tighten drop'], ['Eyelashes touch lenses', 'Increase vertex distance via pads or bridge'], ['Too much pantoscopic tilt / too little', 'Angle the sides at the joints (pantoscopic angle)'], ['Red marks on nose', 'Spread pads to distribute weight; larger or silicone pads']]) + '''
<ul><li><b>Acetate:</b> warm gently with a frame warmer (salt pan or hot air); avoid overheating (bubbling, colour change) and avoid heating lenses with coatings.</li><li><b>Metal:</b> cold adjustment with the right pliers (pad arm, angling, snipe nose); protect with tape.</li>
<li><b>Titanium:</b> limited bending at hinges; spring back.</li><li><b>Rimless:</b> handle by the lens; check screws and bushes; avoid stressing drill holes.</li></ul>
<h2 class="grad-section">Repairs</h2>
<ul><li>Screw replacement, pad replacement, hinge repair (sprung hinges), soldering (specialist, not with lenses in), side replacement from stock, re-glazing when lens changed.</li><li>Explain risks of repair (breakage of old frames) and get consent.</li></ul>
<h2 class="grad-section">Non-tolerance: systematic approach</h2>
''' + tb(['Step', 'Look for'], [['History', 'Exact symptoms (blur where, headaches, distortion, double vision), when started, which tasks'], ['Compare old and new', 'Powers, cylinder axis change, add, lens type, base curve change (high), material (Abbe), index, size'], ['Check centration and heights', 'PD and fitting height errors, unwanted prism'], ['Check frame fit', 'Tilt, wrap, BVD, slipping'], ['Check prescription', 'Over-minus, large axis changes, add too strong for working distance'], ['Refer back', 'If the prescription itself is suspect or new symptoms suggest disease (diplopia, sudden blur, distortion)']]) + '''
<p>Common causes: wrong PD or heights; base curve change (especially in plus lenses); large cylinder or axis change; progressive design change; frame adjustment; chromatic aberration in polycarbonate for sensitive patients; new users of strong prescriptions.</p>
<p class="small">Go deeper: <a href="spectacle-non-tolerance-troubleshooting.html">spectacle non-tolerance troubleshooting</a>.</p>
''',
 practice=[('The frame sits higher on the right side. What do you do?', 'Bend the right side down at the joint (increase its angle) or the left side up; check pads.'),
  ('A patient says new glasses “pull” and feel strange; old ones were fine. What do you compare?', 'Powers, axis, base curves, material, lens design, centration and frame fit between old and new.'),
  ('How do you adjust acetate frames safely?', 'Warm gently with a frame warmer, avoid overheating and avoid heating coated lenses.'),
  ('When should you refer back to the prescriber?', 'If the prescription is suspect or symptoms suggest disease (diplopia, sudden blur, distortion).'),
  ('How long can progressive adaptation take?', 'Usually days, up to about 1–2 weeks.')],
 test=[("Lashes touching lenses is corrected by:", ["Lowering the frame", "Increasing vertex distance", "Shortening sides", "Changing tint"], 1, "Move lens forward."),
  ("A frame slipping down the nose needs:", ["Looser sides", "Better side grip and pad adjustment", "Heavier lenses", "New tint"], 1, "Fit."),
  ("Metal frames are usually adjusted:", ["Hot", "Cold with pliers", "Frozen", "Not at all"], 1, "Avoid damage."),
  ("A common cause of non-tolerance in new plus lenses is:", ["Tint", "Base curve change", "Case colour", "Cleaning cloth"], 1, "Magnification and distortion change."),
  ("New diplopia with new glasses may come from:", ["Unwanted prism from decentration", "AR coating", "Frame colour", "Case"], 0, "Check centration."),
  ("Before soldering, you must:", ["Leave lenses in", "Remove the lenses", "Wet the frame", "Tint it"], 1, "Heat damage."),
  ("Red marks on the nose suggest:", ["Pads too spread", "Concentrated pressure from pads or bridge", "Wrong Rx", "Myopia"], 1, "Spread load."),
  ("Over-minused distance Rx in a young person may cause:", ["No symptoms", "Headache and near strain", "Better near vision", "Diplopia always"], 1, "Accommodation.")]))

M.append(dict(n=9, slug='special-dispensing-children-sport-low-vision-contact-lenses', title='Special Dispensing: Children, Sport and Safety, Low Vision and Contact Lens Basics',
 crno='Paediatric dispensing, sports and safety eyewear, low vision aids, contact lens basics',
 k60=['Children: impact-resistant lenses, bridge fit first, flexible hinges, curl sides; prescriptions for squint and amblyopia must be worn as advised.',
      'Safety eyewear must meet the relevant standard and be marked; dress glasses are not safety glasses.', 'Low vision aids: magnification = required print size ÷ achieved print size; working distance = 1 ÷ lens power.',
      'Contact lens basics: hygiene, no water, no sleeping unless prescribed, painful red eye = remove and seek help.'],
 body='''
<h2 class="grad-section">Children</h2>
<ul><li>Frame: bridge fit first (low, flat bridges need moulded pads or adjustable pad arms), adequate lens depth, sides long enough, curl sides or straps for toddlers, sprung hinges.</li>
<li>Lenses: polycarbonate or Trivex; AR coating optional; photochromic for outdoors if desired.</li><li>Myopia control spectacle lenses (defocus designs) need precise centration and full-time wear.</li><li>Bifocals for accommodative esotropia: high segments (Module 5).</li><li>Encourage wear: involve the child in choosing; explain to parents and teachers.</li></ul>
<h2 class="grad-section">Sport and safety</h2>
<ul><li>Sports frames with impact-tested lenses; wraps need free-form compensation; prescription swim goggles; straps for contact sports.</li>
<li>Safety eyewear: standards (EN 166, ANSI Z87.1, IS 5983 in India) for impact level, splash, dust, welding filters; side shields; markings on frame and lenses.</li><li>Industrial hazards: grinding, welding (filter shade per process), chemicals (goggles); employers often provide safety eyewear.</li></ul>
<h2 class="grad-section">Low vision aids</h2>
''' + tb(['Aid', 'Use and notes'], [['High reading adds / spectacle magnifiers', 'Hands free; short working distance (1/F)'], ['Hand magnifiers', 'Portable; hold at focal distance for maximum field'], ['Stand magnifiers', 'Fixed focus; good with tremor; use reading add'], ['Telescopes', 'Distance tasks (TV, boards); narrow field'], ['Electronic magnifiers and apps', 'Variable magnification and contrast'], ['Non-optical', 'Lighting, typoscope, large print, filters']]) + '''
<p>Magnification estimate: if the patient reads N24 and needs N6, magnification ≈ 4×; equivalent power ≈ 4 × 4 = +16 D; working distance about 6 cm. See the <a href="low-vision-study-course.html">low vision course</a>.</p>
<h2 class="grad-section">Contact lens basics for opticians</h2>
<ul><li>Types: soft (daily disposable, two-weekly, monthly; silicone hydrogel), rigid gas-permeable, toric, multifocal, orthokeratology, scleral lenses for irregular corneas.</li>
<li>Spectacle to contact lens power: vertex conversion above about ±4.00 D (Module 2).</li><li>Care: hand washing, recommended solution, rub and rinse, fresh solution every time, case replaced monthly, no tap water, no swimming without goggles, no sleeping in lenses unless prescribed.</li>
<li>Red flags: pain, redness, light sensitivity, blurred vision → remove lenses and see an eye professional the same day (keratitis risk).</li><li>Legal note: in many countries contact lenses are fitted only by qualified practitioners; know your country’s rules.</li></ul>
<h2 class="grad-section">Occupational and special prescriptions</h2>
<ul><li>Computer glasses, double-D segments, safety prescription eyewear, shooting glasses with adjustable apertures, musicians and pilots.</li><li>Balance lenses and cosmetic tinted lenses for disfigured eyes; prosthetic shells (with ocularists).</li></ul>
<p class="small">Go deeper: <a href="contact-lens-materials-care.html">contact lens materials and care</a>, <a href="low-vision-aids-calculator.html">low vision aids calculator</a>, <a href="myopia-control-2026.html">myopia control</a>.</p>
''',
 practice=[('What lens material should children have?', 'Polycarbonate or Trivex.'),
  ('A patient reads N20 and needs N5. Magnification and lens power?', 'About 4×; about +16 D (working distance about 6 cm).'),
  ('What should a contact lens wearer do with a painful red eye?', 'Remove lenses and see an eye professional the same day.'),
  ('Are ordinary dress spectacles acceptable as safety glasses?', 'No; safety eyewear must meet the relevant standard and be marked.'),
  ('Why do stand magnifiers suit people with tremor?', 'They rest on the page at a fixed focus.')],
 test=[("Working distance for a +10 D reading lens is:", ["40 cm", "10 cm", "25 cm", "1 m"], 1, "1/F."),
  ("Safety eyewear in India is covered by:", ["IS 5983", "ISO 12312 only", "Drugs Act", "None"], 0, "Indian standard for eye protectors."),
  ("A toddler's frame usually needs:", ["Straight sides", "Curl sides or a strap", "No bridge", "Glass lenses"], 1, "Secure fit."),
  ("Myopia control spectacle lenses need:", ["Loose centration", "Accurate centration and full-time wear", "Part-time wear only", "Tinting"], 1, "Defocus design."),
  ("Contact lens cases should be replaced:", ["Every year", "Monthly (or as advised)", "Never", "Daily"], 1, "Biofilm risk."),
  ("Hand magnifiers give the largest field when held:", ["Against the eye", "At their focal distance from the page", "Far away", "Any distance"], 1, "Parallel light."),
  ("Scleral lenses are used for:", ["Normal myopia only", "Irregular corneas and severe dry eye", "Colour change", "Children only"], 1, "Vault the cornea."),
  ("Welding needs:", ["Clear lenses", "Filters of a shade suited to the process", "Polarised lenses", "Photochromics"], 1, "Standards.")]))

M.append(dict(n=10, slug='eye-health-referral-law-practice', title='Eye Health for Opticians, Referral, Law, Ethics and Practice Management',
 crno='Anatomy and common eye conditions, recognising referral signs, professional conduct, consumer law, communication and business',
 k60=['Opticians are often the first point of contact: know red flags and refer promptly.', 'Dispense only against a valid prescription where the law requires; never alter a prescription without the prescriber.',
      'Honest advice on lens options and prices builds trust; avoid pressure selling.', 'Keep records of orders, measurements, verification and advice.'],
 body='''
<h2 class="grad-section">Eye anatomy and common conditions (dispensing view)</h2>
<ul><li>Refractive errors and presbyopia (Module 2); cataract (glare, frequent Rx changes, myopic shift); glaucoma (silent; encourage eye tests over 40 and with family history); diabetic eye disease (fluctuating vision); AMD (distortion); keratoconus (rapid cylinder changes, poor acuity with glasses); dry eye (worse with screens).</li>
<li>Children: squint and amblyopia (glasses must be worn as prescribed), myopia progression (outdoor time, myopia control).</li></ul>
<h2 class="grad-section">When to refer (red flags)</h2>
''' + tb(['Symptom or sign', 'Action'], [['Sudden loss or blurring of vision', 'Same-day eye doctor'], ['Flashes, new floaters, curtain', 'Same day'], ['Painful red eye, light sensitivity', 'Same day'], ['New double vision', 'Same day / urgent'], ['Distortion of straight lines', 'Within days (possible wet AMD)'], ['Acuity not reaching expected level with the Rx', 'Refer for examination'], ['Headache with visual disturbance, unequal pupils, drooping lid', 'Urgent medical review'], ['Child with white pupil or new squint', 'Urgent']]) + '''
<h2 class="grad-section">Law and professional conduct</h2>
<ul><li><b>Regulation varies:</b> UK dispensing opticians register with the General Optical Council (GOC) after an approved qualification (e.g. FBDO via ABDO); USA: licensure in many (not all) states, with ABO and NCLE certification; Australia: no national registration for dispensing opticians (Certificate IV in Optical Dispensing); India: dispensing is largely unregulated, with optometry recognised under the National Commission for Allied and Healthcare Professions Act, 2021.</li>
<li><b>Restrictions:</b> some countries restrict sales to children, to people with low vision, and of contact lenses to registered professionals; know local rules.</li><li><b>Consumer law:</b> clear prices, honest descriptions (e.g. no false claims for blue-filter lenses), warranties, refunds as required (India: Consumer Protection Act, 2019).</li>
<li><b>Records:</b> prescription details, measurements, order, verification, collection notes, complaints.</li><li><b>Confidentiality and data protection:</b> patient records and prescriptions are personal data (India: Digital Personal Data Protection Act, 2023).</li></ul>
<h2 class="grad-section">Communication and ethics</h2>
<ul><li>Find out needs (work, hobbies, screen time, driving); explain options in plain language with pros, cons and price; let the patient choose.</li><li>Handle complaints calmly: listen, check, solve, document.</li>
<li>Do not overstate benefits (“cures eye strain”, “protects from all disease”).</li><li>Accessibility: large-print paperwork, good lighting, patience with older patients.</li></ul>
<h2 class="grad-section">Practice management basics</h2>
<ul><li>Stock control of frames and lenses, supplier relations, lab turnaround, remakes and error tracking.</li><li>Pricing transparency, packages, insurance where relevant.</li><li>Staff training, quality checks, customer feedback.</li></ul>
<p class="small">Go deeper: <a href="optician-dispensing-career-guide.html">optician career guide</a>, <a href="eye-symptom-checker.html">eye symptom checker</a>.</p>
''',
 practice=[('Name four red flags that need same-day referral.', 'Sudden vision loss, flashes and curtain, painful red eye, new double vision.'),
  ('A customer’s acuity with the new Rx is only 6/12. What do you do?', 'Check the dispensing; if correct, refer for eye examination.'),
  ('Which body registers dispensing opticians in the UK?', 'The General Optical Council (GOC).'),
  ('What should you avoid when selling blue-filter lenses?', 'Claims of proven benefit for eye strain, sleep or eye disease.'),
  ('Why keep verification records?', 'Quality assurance, complaint handling and legal protection.')],
 test=[("Rapidly increasing cylinder with poor corrected vision in a young adult suggests:", ["Presbyopia", "Keratoconus", "Cataract", "Glaucoma"], 1, "Refer."),
  ("A frequent myopic shift in an older adult may indicate:", ["Glaucoma", "Nuclear cataract", "Dry eye", "Presbyopia"], 1, "Index myopia."),
  ("Distortion of straight lines should be referred:", ["Never", "Within days (possible wet AMD)", "Next year", "Only if painful"], 1, "Treatable if early."),
  ("FBDO is a qualification of the:", ["ABO-NCLE", "ABDO (UK)", "NMC", "AIIMS"], 1, "Association of British Dispensing Opticians."),
  ("In India, consumer complaints are governed by the:", ["Consumer Protection Act, 2019", "Drugs Act", "Factories Act", "None"], 0, "Consumer rights."),
  ("An optician should alter a prescription:", ["Whenever helpful", "Only with the prescriber's agreement", "Never record it", "To sell more lenses"], 1, "Professional conduct."),
  ("A child's new squint should be:", ["Ignored", "Referred urgently", "Treated with tinted lenses", "Checked next year"], 1, "Exclude serious causes."),
  ("Good communication when presenting lens options includes:", ["Pressure selling", "Explaining benefits, limits and prices and letting the patient choose", "Hiding prices", "One option only"], 1, "Ethics.")]))
