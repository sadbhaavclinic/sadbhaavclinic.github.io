from ortho_a import tb
M = []

M.append(dict(n=1, slug='definitions-causes-classification', title='Low Vision: Definitions, Causes and Classification',
 crno='Foundations: definitions, epidemiology, causes, functional classification, disability certification',
 k60=['Low vision: impairment that cannot be fully corrected by glasses, medicine or surgery and limits daily activities, with usable residual vision.', 'India (since 2017, aligned to WHO): blindness = presenting VA worse than 3/60 in the better eye; visual impairment worse than 6/18.',
      'Leading causes of low vision in adults: AMD, glaucoma, diabetic retinopathy, cataract (when untreated), high myopia, retinitis pigmentosa; in children: cerebral visual impairment, retinal and optic nerve disorders, ROP, congenital cataract or glaucoma sequelae.', 'Function matters more than numbers: two people with 6/60 can have very different needs.'],
 body='''
<h2 class="grad-section">Definitions</h2>
''' + tb(['Category (presenting VA, better eye)', 'WHO / India (2017)'], [['Mild visual impairment', 'Worse than 6/12 to 6/18'], ['Moderate visual impairment', 'Worse than 6/18 to 6/60'], ['Severe visual impairment', 'Worse than 6/60 to 3/60'], ['Blindness', 'Worse than 3/60, or central field under 10° radius']]) + '''
<ul><li><b>Functional definition of low vision:</b> a person with impaired vision even after treatment and refraction, who uses or could use vision to plan or carry out tasks.</li><li><b>Legal blindness</b> definitions differ by country (e.g. 20/200 or field 20° or less in the USA).</li>
<li><b>Disability certification in India:</b> visual impairment is assessed and certified by a medical board using the guidelines notified under the Rights of Persons with Disabilities Act, 2016 (percentages based on best-corrected acuity and fields); a Unique Disability ID (UDID) card gives access to benefits. See <a href="disability-certificate-eyes.html">disability certificate for eyes</a>.</li></ul>
<h2 class="grad-section">Patterns of vision loss</h2>
''' + tb(['Pattern', 'Typical conditions', 'Main difficulties'], [['Central loss', 'AMD, Stargardt, macular holes, myopic maculopathy', 'Reading, faces, fine detail'], ['Peripheral loss', 'Glaucoma (advanced), retinitis pigmentosa', 'Mobility, bumping into things, night vision'], ['Hemianopia', 'Stroke, tumours', 'Reading, navigation, neglect'], ['Overall blur and glare', 'Cataract, corneal scars, albinism', 'Glare, contrast, outdoor vision'], ['Fluctuating', 'Diabetic macular oedema', 'Unpredictable tasks'], ['Cerebral visual impairment', 'Brain injury, prematurity', 'Visual processing, crowded scenes']]) + '''
<h2 class="grad-section">Burden</h2>
<ul><li>Most people with low vision are older adults; many also have hearing loss, arthritis or cognitive decline.</li><li>Vision loss increases falls, depression, social isolation and dependence; rehabilitation reduces these.</li><li>Uptake of low vision services is low worldwide, including India; integrating referral into eye clinics improves access.</li></ul>
<p class="small">Go deeper: <a href="living-with-low-vision.html">living with low vision</a>, <a href="low-vision-assessment.html">low vision assessment</a>.</p>
''',
 practice=[('Define blindness by WHO/India criteria.', 'Presenting VA worse than 3/60 in the better eye, or central field under 10° radius.'),
  ('What difficulties does central field loss cause?', 'Reading, recognising faces, fine detail tasks.'),
  ('What difficulties does peripheral loss cause?', 'Mobility, bumping into objects, poor night vision.'),
  ('What gives access to disability benefits in India?', 'A disability certificate from a medical board and the UDID card.'),
  ('Why is function more important than acuity alone?', 'People with the same acuity can have very different abilities and goals.')],
 test=[("Moderate visual impairment is presenting VA worse than:", ["6/12", "6/18 to 6/60", "3/60", "1/60"], 1, "WHO."),
  ("Peripheral field loss is typical of:", ["AMD", "Retinitis pigmentosa", "Macular hole", "Stargardt"], 1, "Tunnel vision."),
  ("Central field loss is typical of:", ["Glaucoma early", "AMD", "RP", "Hemianopia"], 1, "Macula."),
  ("Blindness also includes a central field radius under:", ["30°", "10°", "60°", "5° only"], 1, "Field criterion."),
  ("UDID stands for:", ["Universal Drug ID", "Unique Disability ID", "Unified Diagnosis ID", "None"], 1, "India."),
  ("Vision loss increases risk of:", ["Falls and depression", "Myopia", "Hearing gain", "Height"], 0, "Rehabilitation helps."),
  ("Cerebral visual impairment arises from:", ["Corneal disease", "Brain visual pathway damage", "Lens", "Eyelids"], 1, "Children."),
  ("US legal blindness is VA of:", ["20/40", "20/200 or worse (or field ≤20°)", "20/20", "20/70"], 1, "Different definitions.")]))

M.append(dict(n=2, slug='functional-vision-assessment', title='Functional Vision Assessment',
 crno='Assessment: history and goals, distance and near acuity, reading performance, contrast, fields, glare, colour, preferred retinal locus',
 k60=['Start with goals: what does the person want to do (read medicine labels, watch TV, travel, work, recognise faces)?', 'Use low vision charts at shorter distances (logMAR at 2 m or 1 m, ETDRS) to measure smaller changes than Snellen.',
      'Measure near acuity and reading speed (e.g. MNREAD-type charts) to find the critical print size.', 'Contrast sensitivity (Pelli-Robson) and central fields (Amsler, microperimetry) predict reading and mobility difficulties.'],
 body='''
<h2 class="grad-section">History</h2>
<ul><li>Eye diagnosis and stability; general health (hearing, tremor, arthritis, cognition, diabetes, stroke).</li><li>Current aids and glasses; what works and what does not.</li><li>Tasks: reading (what, how long), writing, TV, faces, cooking, medicines, money, phone, computer, mobility, driving, work or school, hobbies.</li>
<li>Lighting at home, glare problems, falls.</li><li>Emotional state, support, expectations.</li></ul>
<h2 class="grad-section">Distance acuity</h2>
<ul><li>logMAR or ETDRS charts at 4 m, moved to 2 m or 1 m as needed; record as test distance/size or logMAR.</li><li>Counting fingers and hand movements are poor measures: try to get a letter score at a shorter distance.</li><li>Refraction: often large changes in power detectable only with larger steps (just noticeable difference about ±1.00 D or more); trial frame and retinoscopy are best.</li></ul>
<h2 class="grad-section">Near and reading</h2>
<ul><li>N-point or M-unit continuous text charts; record print size and distance.</li><li><b>Reading speed</b> and <b>critical print size</b> (smallest print read at maximum speed) guide magnification; aim for print about 2 lines larger than threshold (acuity reserve) for fluent reading.</li></ul>
<h2 class="grad-section">Contrast sensitivity</h2>
<ul><li>Pelli-Robson chart (letter triplets decreasing in contrast; scored in log units, normal about 1.65–1.95 in adults).</li><li>Low contrast affects faces, steps, kerbs, reading on grey paper; guides lighting and contrast advice.</li></ul>
<h2 class="grad-section">Visual fields</h2>
<ul><li>Confrontation; tangent screen; automated perimetry; Amsler grid for central scotomas.</li><li><b>Microperimetry</b> maps central sensitivity and fixation: finds the <b>preferred retinal locus (PRL)</b> used for eccentric viewing.</li><li>Binocular fields matter for mobility and driving.</li></ul>
<h2 class="grad-section">Other functions</h2>
<ul><li>Glare sensitivity and photophobia (albinism, cone dystrophy, cataract).</li><li>Colour vision (for tasks, medication colours).</li><li>Binocularity: one eye may be better for reading; binocular inhibition sometimes occurs.</li></ul>
<h2 class="grad-section">Functional observation</h2>
<p>Watch the person read real materials (medicine strips, newspapers, phone), navigate the room, and use current aids. Simple questionnaires (e.g. NEI-VFQ style questions) help track outcomes.</p>
''',
 practice=[('Why measure at shorter distances with logMAR charts?', 'To obtain letter scores and measure small changes instead of crude counting fingers.'),
  ('What is critical print size?', 'The smallest print the person can read at maximum reading speed.'),
  ('What is acuity reserve?', 'Using print larger than threshold (about 2 lines) for fluent reading.'),
  ('Which test measures contrast sensitivity?', 'Pelli-Robson chart (log units).'),
  ('What is the PRL?', 'Preferred retinal locus: the area outside a central scotoma used for fixation.')],
 test=[("The first step in low vision assessment is:", ["Prescribing magnifiers", "Asking about goals and tasks", "Fields", "Charging fees"], 1, "Goal-based."),
  ("Normal Pelli-Robson scores in adults are about:", ["0.5", "1.65–1.95 log units", "3.0", "0.1"], 1, "Contrast."),
  ("Microperimetry identifies:", ["IOP", "Central sensitivity and fixation (PRL)", "Axial length", "Colour"], 1, "Eccentric viewing."),
  ("Low vision refraction often needs:", ["0.25 D steps", "Larger steps (e.g. ±1.00 D)", "No refraction", "Autorefractor only"], 1, "JND larger."),
  ("Critical print size helps choose:", ["Lighting only", "Magnification", "Colour", "Field aid"], 1, "Reading."),
  ("Pelli-Robson letters decrease in:", ["Size", "Contrast", "Colour", "Spacing"], 1, "Triplets."),
  ("A task-based observation includes:", ["Only charts", "Reading real materials and navigating", "Only history", "IOP"], 1, "Function."),
  ("Glare problems are common in:", ["Albinism and cataract", "Myopia only", "Presbyopia", "Normal eyes"], 0, "Filters help.")]))

M.append(dict(n=3, slug='optics-of-magnification', title='Optics of Magnification',
 crno='Optics: relative size, relative distance, angular and electronic magnification; equivalent power; field of view; calculations',
 k60=['Four types: relative size (bigger print), relative distance (move closer), angular (telescopes and lenses), electronic (screens).', 'Magnification needed ≈ current threshold print size ÷ target print size (e.g. N24 → N6 = 4×).',
      'Equivalent power F ≈ 4 × M (for M referenced to 25 cm); working distance = 1/F.', 'Higher magnification narrows the field of view and shortens working distance.'],
 body='''
<h2 class="grad-section">Types of magnification</h2>
''' + tb(['Type', 'How', 'Example'], [['Relative size', 'Increase object size', 'Large print, bigger phone font'], ['Relative distance', 'Bring object closer', 'Halving distance doubles retinal image'], ['Angular', 'Optical system increases angle subtended', 'Telescopes, magnifiers'], ['Projection/electronic', 'Display enlarged image', 'CCTV, tablets']]) + '''
<h2 class="grad-section">Calculating magnification</h2>
<ul><li><b>Near:</b> M = present threshold ÷ target size. Reads N20, wants N5 → 4×. Add acuity reserve for comfortable reading.</li><li><b>Kestenbaum rule (estimate of add):</b> add (D) = inverse of Snellen fraction (e.g. 6/60 → 60/6 = +10.00 D). A starting point only.</li>
<li><b>Equivalent viewing power</b> (EVP): total dioptric power of the system; for a reading add alone, F = add + any accommodation used.</li><li><b>Working distance</b> = 1/F (m): +10 D → 10 cm; +20 D → 5 cm.</li><li><b>Trade magnification</b> M = F/4 (reference 25 cm); manufacturers may use other formulas, so compare by dioptres.</li></ul>
<h2 class="grad-section">Field of view</h2>
<ul><li>For hand magnifiers, the field is largest when the eye is close to the lens; moving the magnifier away from the eye reduces field.</li><li>For telescopes, field narrows with increasing magnification (e.g. 2× wide; 6× narrow).</li><li>Electronic magnifiers trade screen size against magnification and scanning effort.</li></ul>
<h2 class="grad-section">Stand magnifiers</h2>
<ul><li>Fixed lens-to-page distance, usually placing the image within the focal length (divergent light), so a reading add or accommodation is needed.</li><li>Enlargement ratio and image position are specified by manufacturers; choose the add according to viewing distance from the image.</li></ul>
<h2 class="grad-section">Telescopes (introduction)</h2>
<ul><li>Galilean: plus objective, minus eyepiece, upright image, short, up to about 4×.</li><li>Keplerian: two plus lenses with prism for an upright image, longer, higher magnification and better optics.</li><li>Magnification M = −Feyepiece/Fobjective. Focusing for near with reading caps (plus lens on the objective).</li></ul>
<p>Practice with the <a href="low-vision-aids-calculator.html">low vision aids calculator</a>.</p>
''',
 practice=[('A patient reads N24 and wants N8. Magnification?', '3×.'),
  ('Estimate the add for 6/36 by the Kestenbaum rule.', '+6.00 D.'),
  ('Working distance for +16 D?', 'About 6 cm.'),
  ('Why does field shrink with higher magnification?', 'Angular magnification spreads a smaller area across the visual field.'),
  ('Describe a Galilean telescope.', 'Plus objective and minus eyepiece, giving an upright image, short and light.')],
 test=[("Moving print from 40 cm to 20 cm gives magnification of:", ["0.5×", "2×", "4×", "1×"], 1, "Relative distance."),
  ("Reads N32, target N8: magnification needed:", ["2×", "4×", "8×", "32×"], 1, "32/8."),
  ("Kestenbaum add for 6/60 is:", ["+6 D", "+10 D", "+60 D", "+4 D"], 1, "60/6."),
  ("A +20 D lens working distance is:", ["20 cm", "5 cm", "2 cm", "50 cm"], 1, "1/20 m."),
  ("Trade magnification 3× corresponds to about:", ["+3 D", "+12 D", "+30 D", "+1 D"], 1, "F = 4M."),
  ("Galilean telescopes give:", ["Inverted images", "Upright images with a minus eyepiece", "No magnification", "Microscopic views"], 1, "Common spectacle type."),
  ("Field of view in a hand magnifier is largest when:", ["Eye is far from lens", "Eye is close to lens", "Lens touches page", "Never"], 1, "Field geometry."),
  ("Electronic magnification is an example of:", ["Relative distance", "Projection/electronic magnification", "Angular only", "None"], 1, "Screens.")]))

M.append(dict(n=4, slug='near-optical-aids-prescribing', title='Near Optical Aids: Spectacle, Hand and Stand Magnifiers',
 crno='Prescribing near aids: high-add spectacles, microscopes, hand and stand magnifiers, binocularity, training',
 k60=['High-add reading spectacles: hands free, wide field, but very short working distance; binocular only up to about +10 to +12 D with base-in prism.', 'Hand magnifiers: portable, good for short spot tasks; need steady hands.',
      'Stand magnifiers: good with tremor and for longer reading; use with the right reading add.', 'Always train: working distance, lighting, posture, moving the page or magnifier.'],
 body='''
<h2 class="grad-section">Spectacle magnifiers (high adds, microscopes)</h2>
<ul><li>Full-field, half-eye, bifocal or clip-on designs; aspheric lenses for higher powers.</li><li><b>Binocular</b> use requires convergence: base-in prisms (e.g. add + 2Δ base in per eye) help up to about +10 to +12 D; beyond that, usually monocular with an occluder or balance lens.</li>
<li>Advantages: hands free, widest field for the power. Disadvantages: very close working distance, posture strain, needs good lighting (often a lamp close to the page).</li></ul>
<h2 class="grad-section">Hand magnifiers</h2>
<ul><li>Range about +5 to +40 D; illuminated versions help.</li><li>Use with distance glasses (hold at focal distance from page for parallel light) or with reading glasses (hold closer, shorter focal distance).</li><li>Good for labels, price tags, menus; tiring for long reading.</li></ul>
<h2 class="grad-section">Stand magnifiers</h2>
<ul><li>Rest on the page at a fixed distance; illuminated LED versions common.</li><li>Good for tremor, arthritis, children, long reading.</li><li>The image is usually at a finite distance behind the lens, so the user needs reading glasses or accommodation; posture can be awkward (use a reading stand).</li></ul>
<h2 class="grad-section">Choosing an aid</h2>
''' + tb(['Need', 'Likely choice'], [['Long reading, steady posture, both hands free', 'Spectacle magnifier or electronic magnifier'], ['Quick spot reading out and about', 'Pocket hand magnifier or phone camera'], ['Tremor or poor coordination', 'Stand magnifier or electronic'], ['Writing', 'Low-power spectacle magnifier with longer working distance, or video magnifier'], ['Child at school', 'Often electronic or tablet with accessibility settings; large print']]) + '''
<h2 class="grad-section">Training and follow-up</h2>
<ol><li>Demonstrate correct distance and position.</li><li>Set lighting (task lamp from the side of the better eye).</li><li>Practise with real materials; use a reading stand and typoscope.</li><li>Teach scanning along lines and return to the start of the next line.</li><li>Review in a few weeks; adjust aids; many abandon aids without training.</li></ol>
''',
 practice=[('Why add base-in prisms to binocular high adds?', 'To help convergence at very close working distances.'),
  ('When is a stand magnifier preferred?', 'For tremor or arthritis and for longer reading.'),
  ('How should a hand magnifier be used with distance glasses?', 'Held at its focal length from the page so light leaves parallel.'),
  ('What is the main disadvantage of high-add spectacles?', 'Very short working distance and posture strain.'),
  ('Why is training essential?', 'Many people abandon aids that were not demonstrated and practised.')],
 test=[("Binocular high adds are generally limited to about:", ["+3 D", "+10 to +12 D", "+40 D", "+1 D"], 1, "Convergence."),
  ("Stand magnifiers are good for:", ["Driving", "People with tremor", "Distance tasks", "Sport"], 1, "Fixed distance."),
  ("Hand magnifiers are best for:", ["Long novels", "Short spot tasks", "Watching TV", "Walking"], 1, "Portability."),
  ("A typoscope helps by:", ["Magnifying", "Reducing glare and isolating lines", "Lighting", "Colour"], 1, "Black card."),
  ("Lighting for reading should come from:", ["Behind the head into the eyes", "The side of the better eye onto the page", "Ceiling only", "Window behind page"], 1, "Avoid glare."),
  ("Stand magnifier images usually require:", ["Distance glasses only", "Reading glasses or accommodation", "No glasses", "Prisms"], 1, "Divergent light."),
  ("Illuminated magnifiers help because:", ["They are heavier", "They add light at the task", "They change colour", "They are cheaper"], 1, "Contrast."),
  ("Follow-up after prescribing aids should be:", ["Never", "Within a few weeks", "After 5 years", "Only on request"], 1, "Adjust and train.")]))

M.append(dict(n=5, slug='distance-aids-telescopes-field-loss', title='Distance Aids, Telescopes and Field Loss Aids',
 crno='Telescopes (hand-held, spectacle-mounted, bioptic), field expansion and hemianopia aids',
 k60=['Hand-held monocular telescopes (2.5× to 8×) for spot tasks: bus numbers, signs, boards.', 'Spectacle-mounted and bioptic telescopes for sustained tasks such as TV or classroom; bioptic driving is allowed only in some jurisdictions.',
      'Peripheral field loss: scanning training, prism field expanders (Peli prisms for hemianopia), reverse telescopes (limited use).', 'Field loss mobility needs orientation and mobility training, not just devices.'],
 body='''
<h2 class="grad-section">Telescopes</h2>
''' + tb(['Type', 'Use', 'Notes'], [['Hand-held monocular', 'Spot viewing outdoors', 'Teach localising, focusing, tracking; neck cord'], ['Spectacle-mounted full-field', 'Watching TV seated', 'Cannot walk with it'], ['Bioptic', 'Mounted high on carrier lens; look under for normal view, tilt head for telescope', 'Classroom, sports viewing; driving only where legal'], ['Near telescopes (reading caps)', 'Reading at longer working distance', 'Narrow field'], ['Autofocus/electronic', 'Head-mounted displays', 'Developing technology']]) + '''
<h3>Training steps</h3>
<ol><li>Localisation: find the target with normal vision, then bring the telescope to it.</li><li>Focusing: turn the eyepiece; start with large distant targets.</li><li>Spotting and scanning: systematic search patterns.</li><li>Tracking moving targets.</li></ol>
<h2 class="grad-section">Peripheral field loss</h2>
<ul><li><b>Scanning training:</b> systematic head and eye movements towards the blind side.</li><li><b>Prisms:</b> Peli peripheral prisms (high-power prism segments above and below the pupil on the hemianopic side) expand awareness of the blind field; sector prisms; Fresnel prisms for trial.</li>
<li><b>Reverse telescopes / minus lenses:</b> minify the scene to fit more into a small field, at the cost of acuity; rarely tolerated for mobility.</li><li>Field loss affects driving eligibility; follow national rules.</li></ul>
<h2 class="grad-section">Hemianopia and reading</h2>
<ul><li>Right hemianopia makes reading harder (cannot see upcoming words); left hemianopia makes finding the start of the next line hard.</li><li>Strategies: line guides, typoscopes, ruler, turning text vertically, training saccades into the blind side, apps.</li></ul>
<h2 class="grad-section">Night blindness</h2>
<p>Retinitis pigmentosa and other conditions: good lighting, torches, night vision devices, white cane for night travel, orientation and mobility training.</p>
''',
 practice=[('How do you train someone to use a hand-held telescope?', 'Localise the target, focus, then practise spotting, scanning and tracking.'),
  ('What is a bioptic telescope?', 'A small telescope mounted high on a spectacle lens; the user looks under it for normal view and dips the head to use it.'),
  ('What are Peli prisms?', 'Peripheral prism segments that expand awareness of a hemianopic field.'),
  ('Why is reading harder with right hemianopia?', 'Upcoming words to the right fall in the blind field.'),
  ('What helps people with night blindness?', 'Good lighting, torches, night vision devices, cane and mobility training.')],
 test=[("Hand-held telescopes are best for:", ["Long reading", "Spot distance tasks", "Walking constantly", "Writing"], 1, "Signs, numbers."),
  ("Bioptic driving is:", ["Legal everywhere", "Legal only in some jurisdictions", "Mandatory", "Never studied"], 1, "Check rules."),
  ("The first step in telescope training is:", ["Tracking", "Localisation", "Scanning", "Driving"], 1, "Find target first."),
  ("Peli prisms are used for:", ["Central scotoma", "Hemianopia", "Myopia", "Presbyopia"], 1, "Field expansion."),
  ("Reverse telescopes:", ["Magnify", "Minify to fit more into a small field", "Correct astigmatism", "Treat glaucoma"], 1, "Acuity cost."),
  ("Left hemianopia mainly makes it hard to:", ["See upcoming words", "Find the start of the next line", "See colours", "Hear"], 1, "Line return."),
  ("Field of view with a 6× telescope compared with 2×:", ["Wider", "Narrower", "Same", "Infinite"], 1, "Trade-off."),
  ("Night blindness is common in:", ["AMD", "Retinitis pigmentosa", "Keratoconus", "Presbyopia"], 1, "Rods.")]))
