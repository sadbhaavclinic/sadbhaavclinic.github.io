T = '<div class="table-responsive"><table class="table table-bordered table-sm grad-table">'
def tb(head, rows): return T + '<thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table></div>'
M = []

M.append(dict(n=1, slug='anatomy-extraocular-muscles-binocular-vision', title='Anatomy of Eye Movements and Binocular Vision',
 crno='Foundation knowledge: ocular motility anatomy, physiology of binocular vision',
 k60=['Six extraocular muscles per eye; nerve supply LR6, SO4, all others III.', 'Hering: yoke muscles get equal innervation. Sherrington: when an agonist contracts, its antagonist relaxes.',
      'Binocular single vision needs normal retinal correspondence, overlapping fields, and motor and sensory fusion.', 'Stereopsis is the highest grade of binocular vision and develops in the first months of life.'],
 body='''
<h2 class="grad-section">The extraocular muscles</h2>
''' + tb(['Muscle', 'Origin and insertion', 'Primary action', 'Secondary / tertiary', 'Nerve'], [
 ['Medial rectus', 'Annulus of Zinn → 5.5 mm from limbus', 'Adduction', '–', 'III (inferior division)'],
 ['Lateral rectus', 'Annulus → 6.9 mm', 'Abduction', '–', 'VI'],
 ['Superior rectus', 'Annulus → 7.7 mm', 'Elevation', 'Intorsion, adduction', 'III (superior division)'],
 ['Inferior rectus', 'Annulus → 6.5 mm', 'Depression', 'Extorsion, adduction', 'III (inferior)'],
 ['Superior oblique', 'Sphenoid body → through trochlea → behind equator, upper temporal', 'Intorsion', 'Depression, abduction', 'IV'],
 ['Inferior oblique', 'Orbital floor near lacrimal fossa → behind equator, lower temporal', 'Extorsion', 'Elevation, abduction', 'III (inferior)']]) + '''
<p>The distances of the rectus insertions from the limbus increase in a spiral (the spiral of Tillaux: MR, IR, LR, SR). The vertical recti act best as elevators and depressors when the eye is abducted about 23°; the obliques act best as depressor (SO) and elevator (IO) when the eye is adducted about 51°. This is why the clinical test positions are: SR and IR in abduction, SO and IO in adduction.</p>
<h3>Cardinal positions and yoke muscles</h3>
''' + tb(['Gaze', 'Right eye', 'Left eye'], [['Right', 'LR', 'MR'], ['Left', 'MR', 'LR'], ['Up and right', 'SR', 'IO'], ['Up and left', 'IO', 'SR'], ['Down and right', 'IR', 'SO'], ['Down and left', 'SO', 'IR']]) + '''
<h3>Laws of innervation</h3>
<ul><li><b>Hering’s law:</b> equal and simultaneous innervation flows to yoke muscles. In a paralytic squint, fixing with the paretic eye needs extra innervation, which also goes to the yoke of the other eye, so the <b>secondary deviation is larger than the primary</b>.</li>
<li><b>Sherrington’s law:</b> reciprocal innervation: increased innervation to a muscle is matched by decreased innervation to its direct antagonist.</li></ul>
<h3>Cranial nerve pathways</h3>
<ul><li><b>III:</b> nucleus in the midbrain; supplies SR (crossed), MR, IR, IO, levator, and the pupil sphincter and ciliary muscle (parasympathetic). Pupil fibres run on the outside of the nerve, so compression (aneurysm) usually affects the pupil early.</li>
<li><b>IV:</b> the only nerve to leave the back of the brainstem and to cross completely; longest intracranial course, so often damaged in head injury.</li>
<li><b>VI:</b> long course over the petrous apex, so affected by raised intracranial pressure (a “false localising sign”).</li>
<li><b>Supranuclear control:</b> saccades (frontal eye fields, paramedian pontine reticular formation for horizontal), smooth pursuit (parieto-occipital), vergence, and the vestibulo-ocular reflex. The medial longitudinal fasciculus links the VI nucleus to the opposite III subnucleus for medial rectus: damage causes internuclear ophthalmoplegia.</li></ul>

<h2 class="grad-section">Binocular single vision (BSV)</h2>
<p>BSV is the use of both eyes together to form one percept. It needs: clear similar images in each eye, overlapping visual fields, normal retinal correspondence, a normal motor system, and an intact visual pathway and cortex.</p>
''' + tb(['Grade (Worth)', 'Meaning', 'Tested with'], [['1. Simultaneous perception', 'Seeing two dissimilar images at once', 'Synoptophore SP slides'], ['2. Fusion', 'Combining similar images into one, with a range (fusional amplitude)', 'Synoptophore fusion slides, prism bars, Bagolini, Worth four-dot'], ['3. Stereopsis', 'Depth from horizontal disparity', 'Frisby, TNO, Lang, Titmus, synoptophore']]) + '''
<ul><li><b>Retinal correspondence:</b> points in each retina that share a visual direction. The fovea of each eye shares the straight-ahead direction.</li>
<li><b>Horopter:</b> the set of points in space seen singly. <b>Panum’s fusional area</b> is a small zone around it where slightly disparate images are still fused, giving stereopsis.</li>
<li><b>Physiological diplopia:</b> objects well in front of or behind fixation are seen double; this is normal and is used in some exercises.</li>
<li><b>Motor fusion:</b> vergence movements that keep images on corresponding points. <b>Fusional reserves</b> (convergent and divergent, vertical, cyclo) are measured with prisms.</li></ul>
<h3>Development</h3>
<ul><li>Fixation and following develop in the first 2–3 months; accurate alignment by about 3–4 months; stereopsis emerges about 3–6 months and refines for years.</li>
<li>The <b>sensitive period</b> for amblyopia lasts through early childhood (roughly to 7–8 years, with some plasticity later), which is why early detection matters.</li>
<li>Intermittent misalignment in the first 3 months can be normal; a constant squint at any age, or any squint after 4 months, needs assessment.</li></ul>

<h2 class="grad-section">Sensory adaptations to squint</h2>
''' + tb(['Adaptation', 'What it does', 'Clinical clue'], [['Suppression', 'The brain ignores the deviating eye’s image to avoid diplopia', 'Worth four-dot shows 2 or 3 lights; Bagolini line missing'], ['Abnormal retinal correspondence (ARC)', 'The fovea of the fixing eye pairs with a non-foveal point in the squinting eye', 'Harmonious ARC: objective angle on cover test, but no diplopia; synoptophore angles differ'], ['Amblyopia', 'Reduced acuity from abnormal early visual experience', 'Best corrected acuity reduced, crowding'], ['Eccentric fixation', 'A non-foveal point used for fixation', 'Visuscope or ophthalmoscope target']]) + '''
<p>Adults with a new squint lack these adaptations and get diplopia. Children adapt by suppression, which explains why a child with squint rarely complains of double vision.</p>
<p class="small">Go deeper: <a href="mbbs-squint-amblyopia.html">squint and amblyopia</a>, <a href="orthoptic-tests-made-easy.html">orthoptic tests made easy</a>.</p>
''',
 practice=[('State Hering’s law and its clinical use.', 'Yoke muscles receive equal innervation; it explains why the secondary deviation (fixing with the paretic eye) exceeds the primary deviation.'),
  ('In which gaze is the superior oblique tested?', 'Depression in adduction (down and in).'),
  ('Why is VI nerve palsy a false localising sign?', 'Its long intracranial course makes it vulnerable to raised intracranial pressure anywhere.'),
  ('List Worth’s three grades of binocular vision.', 'Simultaneous perception, fusion, stereopsis.'),
  ('Why do children with squint rarely have diplopia?', 'They develop suppression (and sometimes ARC) during the sensitive period.')],
 test=[("The yoke muscle of the right superior rectus is the:", ["Left superior rectus", "Left inferior oblique", "Right inferior oblique", "Left inferior rectus"], 1, "Both elevate in right-up gaze."),
  ("The muscle tested in abduction for depression is the:", ["Superior oblique", "Inferior rectus", "Medial rectus", "Inferior oblique"], 1, "Vertical recti act best in abduction."),
  ("Which nerve crosses completely and leaves the brainstem dorsally?", ["III", "IV", "VI", "VII"], 1, "Trochlear."),
  ("Secondary deviation larger than primary is explained by:", ["Sherrington's law", "Hering's law", "Listing's law", "Panum's area"], 1, "Paralytic squint."),
  ("The highest grade of binocular vision is:", ["Simultaneous perception", "Fusion", "Stereopsis", "Suppression"], 2, "Worth's grades."),
  ("The medial longitudinal fasciculus lesion causes:", ["Ptosis", "Internuclear ophthalmoplegia", "Horner syndrome", "Papilloedema"], 1, "Limited adduction."),
  ("The closest rectus insertion to the limbus is the:", ["Superior rectus", "Medial rectus", "Lateral rectus", "Inferior rectus"], 1, "About 5.5 mm."),
  ("A child with a constant squint usually avoids diplopia by:", ["Head tilt only", "Suppression", "Closing both eyes", "Myopia"], 1, "Sensory adaptation.")]))

M.append(dict(n=2, slug='visual-development-amblyopia', title='Visual Development, Vision Testing in Children and Amblyopia',
 crno='Foundation knowledge and investigation: visual development, paediatric acuity, amblyopia management',
 k60=['Use the right test for the age: fixation behaviour and preferential looking in infants, Kay pictures or Lea at 2–3 years, crowded logMAR letters (Keeler, Sonksen) from about 3–4.',
      'Amblyopia types: strabismic, anisometropic, ametropic (bilateral), deprivation (cataract, ptosis). Deprivation is the most urgent.',
      'First treatment: full-time optimal glasses (refractive adaptation), then patching or atropine if needed.',
      'Measure progress with crowded logMAR acuity and watch for reverse amblyopia and loss of compliance.'],
 body='''
<h2 class="grad-section">Visual development milestones</h2>
''' + tb(['Age', 'Typical vision behaviour'], [['Birth', 'Blinks to light, brief fixation on faces'], ['6–8 weeks', 'Fixes and follows a face; social smile'], ['3–4 months', 'Steady alignment; reaches for objects'], ['6 months', 'Acuity about 6/30–6/18 equivalent on preferential looking'], ['3–5 years', 'Approaches adult acuity on crowded tests']]) + '''
<h2 class="grad-section">Vision tests by age</h2>
''' + tb(['Age', 'Test', 'Notes'], [['Birth–2 years', 'Fixing and following, objection to occlusion, preferential looking (Keeler, Cardiff cards)', 'Strong objection to covering one eye suggests reduced vision in the other'], ['2–3 years', 'Kay pictures, Lea symbols, matching tests', 'Crowded versions preferred'], ['3–5 years', 'Crowded logMAR letters (Keeler, Sonksen), HOTV', 'Matching card for children who cannot name'], ['School age', 'logMAR or Snellen letters', 'Test each eye; record test and distance'], ['Non-verbal / special needs', 'Cardiff cards, preferential looking, VEP', 'Patience and repeat visits']]) + '''
<p><b>logMAR</b> charts have equal steps (0.1 log units per line, 5 letters each, 0.02 per letter), so changes are measurable: 0.0 = 6/6, 0.3 = 6/12, 1.0 = 6/60. Crowding (letters surrounded by others) makes tests more sensitive to amblyopia.</p>

<h2 class="grad-section">Amblyopia</h2>
<p>Amblyopia is reduced best-corrected acuity in one or both eyes caused by abnormal visual experience during development, without (or beyond) structural disease. It is commonly defined as a two-line or greater interocular difference, or acuity worse than the age norm.</p>
''' + tb(['Type', 'Cause', 'Notes'], [['Strabismic', 'Constant unilateral squint (usually esotropia)', 'Eccentric fixation possible'], ['Anisometropic', 'Unequal refraction, especially hypermetropic anisometropia ≥1 D or astigmatic ≥1.5 D', 'Often missed as eyes look straight'], ['Mixed', 'Squint plus anisometropia', 'Common'], ['Bilateral refractive (ametropic)', 'High bilateral hypermetropia or astigmatism', 'Usually responds to glasses alone'], ['Stimulus deprivation', 'Congenital cataract, ptosis covering pupil, corneal opacity, vitreous haemorrhage', 'Most severe; treat the cause within weeks'], ['Occlusion (reverse)', 'Too much patching of the good eye', 'Monitor fellow eye acuity']]) + '''
<h3>Assessment</h3>
<ul><li>Full history (family history of squint or amblyopia, birth history, developmental delay).</li>
<li>Crowded acuity each eye; cover test; motility; binocular function (stereo).</li>
<li><b>Cycloplegic refraction</b> (cyclopentolate 1%, 0.5% in infants) and fundus examination to exclude structural disease.</li></ul>
<h3>Treatment</h3>
<ol><li><b>Glasses:</b> full-time optimal correction; acuity often improves over 12–18 weeks (refractive adaptation). Many children need nothing else.</li>
<li><b>Patching (occlusion) of the better eye:</b> 2 hours a day is as effective as 6 hours for moderate amblyopia; 6 hours as effective as full time for severe amblyopia (PEDIG trials). Adhesive patches on the skin, not on glasses, unless tolerated.</li>
<li><b>Atropine penalisation:</b> atropine 1% to the better eye (daily or weekends) blurs near vision; similar results to patching for moderate amblyopia; good when patching fails.</li>
<li><b>Dichoptic and binocular treatments:</b> games or films showing different images to each eye; growing evidence; used as adjuncts.</li>
<li><b>Treat the cause:</b> remove cataract, lift ptosis, correct significant squint later for alignment.</li></ol>
<ul><li><b>Compliance</b> is the biggest problem: explain why, involve teachers, use reward charts, check patches at visits, consider occlusion dose monitors in research settings.</li>
<li><b>Follow-up:</b> every 6–12 weeks; check fellow eye; stop when acuity is equal or plateaus over 2–3 visits; taper to reduce recurrence (about a quarter recur in the first year).</li>
<li><b>Older children:</b> treatment can still help up to about 12–17 years, especially if never treated before.</li></ul>
<h3>Screening</h3>
<p>Orthoptist-led vision screening at about 4–5 years is a model in the UK; in India, school screening under the national programme mostly detects refractive error. Red reflex checks in newborns and infant checks detect cataract and retinoblastoma.</p>
<p class="small">Go deeper: <a href="amblyopia-treatment-updates.html">amblyopia treatment updates</a>, <a href="cycloplegic-refraction-children.html">cycloplegic refraction in children</a>, <a href="anisometropia-aniseikonia.html">anisometropia</a>.</p>
''',
 practice=[('What is refractive adaptation?', 'Improvement of amblyopic acuity with full-time glasses alone, often over 12–18 weeks.'),
  ('How many hours of patching for moderate amblyopia?', 'About 2 hours a day was as effective as 6 hours in PEDIG trials.'),
  ('Which amblyopia is most urgent and why?', 'Stimulus deprivation (e.g. congenital cataract): profound and irreversible unless the cause is removed within weeks.'),
  ('Why use crowded tests?', 'Crowding effects are stronger in amblyopia, so crowded tests detect it better.'),
  ('What is reverse amblyopia?', 'Reduced acuity in the patched good eye from over-occlusion.')],
 test=[("logMAR 0.3 is equivalent to:", ["6/6", "6/12", "6/24", "6/60"], 1, "Each 0.1 is one line."),
  ("Most severe amblyopia type is:", ["Anisometropic", "Stimulus deprivation", "Bilateral refractive", "Mixed"], 1, "Treat urgently."),
  ("First-line treatment of amblyopia with refractive error is:", ["Patching", "Full-time optimal glasses", "Surgery", "Exercises"], 1, "Refractive adaptation."),
  ("Atropine penalisation is placed in the:", ["Amblyopic eye", "Fellow (better) eye", "Both eyes", "Neither"], 1, "Blurs near vision."),
  ("Cardiff cards are used for:", ["Colour vision", "Preferential looking acuity", "Stereo", "Fields"], 1, "Infants and non-verbal children."),
  ("Cycloplegic refraction in children commonly uses:", ["Tropicamide only", "Cyclopentolate", "Phenylephrine only", "Pilocarpine"], 1, "0.5% in infants."),
  ("A logMAR chart line has:", ["3 letters", "5 letters", "8 letters", "1 letter"], 1, "Equal design."),
  ("About what proportion of treated amblyopia recurs in the first year after stopping?", ["Almost none", "About a quarter", "All", "Three quarters"], 1, "Taper treatment.")]))

M.append(dict(n=3, slug='orthoptic-examination-techniques', title='The Orthoptic Examination: Cover Tests, Prisms, Motility and Binocular Tests',
 crno='Investigation: history, cover test, prism measurement, motility, convergence and accommodation, sensory tests',
 k60=['Order: history → acuity → observation (head posture, lids) → corneal reflections → cover test near and distance → ocular movements → convergence → prism measurement → binocular function.',
      'Cover/uncover detects a tropia; alternate cover reveals the total deviation (tropia + phoria). Prism cover test measures it.',
      'Prism dioptres: 1Δ deviates light 1 cm at 1 m; about 2Δ ≈ 1°.', 'Record with a standard notation: e.g. “Near: R ET 20Δ; Distance: R ET 15Δ”.'],
 body='''
<h2 class="grad-section">History</h2>
<p>Onset and duration, constant or intermittent, diplopia, head posture, family history, birth and development, previous glasses, patching or surgery, general health (thyroid, myasthenia, diabetes, neurology), and the patient’s main concern.</p>
<h2 class="grad-section">Observation and corneal reflections</h2>
<ul><li>Abnormal head posture: face turn (horizontal), head tilt (often IV palsy), chin up or down (A/V pattern, vertical palsies, nystagmus null point).</li>
<li>Facial asymmetry, ptosis, epicanthus (pseudo-squint).</li>
<li><b>Hirschberg test:</b> each 1 mm decentration of the corneal light reflex ≈ 7° (about 15Δ). Reflex at the pupil margin ≈ 15°, mid-iris ≈ 30°, limbus ≈ 45°.</li>
<li><b>Krimsky test:</b> prisms in front of the fixing eye until the reflexes are centred; used when cover test is impossible.</li></ul>
<h2 class="grad-section">Cover tests</h2>
''' + tb(['Test', 'Method', 'Finding'], [['Cover/uncover', 'Cover one eye; watch the other', 'Movement of the uncovered eye = tropia (in = exotropia corrected, out = esotropia)'], ['Uncover', 'Watch the covered eye as cover is removed', 'Recovery movement = phoria'], ['Alternate cover', 'Move cover from eye to eye without allowing binocular view', 'Total deviation; dissociates phorias'], ['Prism cover test', 'Alternate cover with increasing prism until no movement', 'Measures total deviation in prism dioptres']]) + '''
<ul><li>Test at near (33 cm) with an accommodative target and at distance (6 m), and in some cases far distance (window).</li>
<li>Note speed and quality of recovery of a phoria (rapid, slow, or breaks down = decompensating).</li>
<li><b>Prism placement:</b> base opposite to the direction of deviation (base out for eso, base in for exo, base down before a hyper eye).</li></ul>
<h2 class="grad-section">Ocular movements</h2>
<ul><li>Versions (both eyes) in the nine positions, then ductions (one eye) if limited.</li>
<li>Grade under- and overactions (−4 to +4); note retraction, narrowing of palpebral fissure (Duane), pain on movement, nystagmus, diplopia position.</li>
<li><b>Saccades and pursuits</b> for neurological cases; <b>doll’s head</b> to separate supranuclear from nuclear palsies.</li>
<li><b>Hess or Lees screen:</b> dissociated charts plotting each eye’s position; the smaller field belongs to the paretic eye; shows under/overactions and progress.</li>
<li><b>Field of binocular single vision:</b> plotted on a perimeter; useful for documenting diplopia for driving and surgery.</li></ul>
<h2 class="grad-section">Convergence and accommodation</h2>
<ul><li><b>Near point of convergence (NPC):</b> RAF rule or target; normal break within about 6–10 cm.</li>
<li><b>Near point of accommodation / amplitude:</b> push-up method; minimum amplitude (Hofstetter) = 15 − 0.25 × age.</li>
<li><b>AC/A ratio:</b> heterophoria method or gradient method (change in deviation with +/− lenses); normal about 3–5Δ per dioptre. High AC/A explains convergence excess esotropia.</li></ul>
<h2 class="grad-section">Binocular sensory tests</h2>
''' + tb(['Test', 'Use', 'Interpretation'], [['Worth four-dot', 'Fusion, suppression, diplopia', '4 lights = fusion (or harmonious ARC); 2 red = suppression of eye with green filter; 3 green = suppression of eye with red; 5 = diplopia'], ['Bagolini striated glasses', 'Least dissociating fusion test', 'Cross = fusion; missing line = suppression; gap = central suppression scotoma'], ['4Δ base-out test', 'Small central scotoma (microtropia)', 'No refixation when prism is placed before the affected eye'], ['Synoptophore', 'Grades of BSV, retinal correspondence, fusion range, angle measurement', 'Objective vs subjective angle (ARC if different)'], ['Stereo tests: Frisby (real depth), TNO (random dot, red-green), Lang (random dot, no glasses), Titmus (polarised)', 'Stereoacuity in seconds of arc', 'Normal adult about 40–60″; random-dot tests harder to pass with monocular cues'], ['Prism fusion range (prism bar)', 'Fusional reserves', 'Blur, break, recovery points']]) + '''
<h2 class="grad-section">Recording</h2>
<p>Use clear standard notation: test, distance, with/without glasses, fixing eye, type and size of deviation (e.g. “c Rx, near: L ET 25Δ, dist: L ET 20Δ; alternate fixation”). Draw motility as a nine-position diagram. Write “right” and “left” fully where ambiguity is possible.</p>
<p class="small">Go deeper: <a href="orthoptic-tests-made-easy.html">orthoptic tests made easy</a>, <a href="near-point-accommodation-convergence-npa-npc.html">NPA and NPC</a>, <a href="accommodation-testing.html">accommodation testing</a>.</p>
''',
 practice=[('How do you distinguish a tropia from a phoria?', 'Cover/uncover: movement of the uncovered eye shows a tropia; uncover/alternate cover shows a phoria that is controlled binocularly.'),
  ('How is a 30Δ esotropia corrected with prisms?', 'Base-out prism (split between eyes if large) in the prism cover test.'),
  ('What is the Hirschberg estimate for a reflex at the pupil margin?', 'About 15° (roughly 30Δ).'),
  ('What does a negative 4Δ base-out response suggest?', 'A central suppression scotoma, as in microtropia.'),
  ('What is the normal AC/A ratio?', 'About 3–5Δ per dioptre of accommodation.')],
 test=[("Alternate cover test measures:", ["Tropia only", "Total deviation (tropia + phoria)", "Stereopsis", "Accommodation"], 1, "Dissociates fully."),
  ("For exotropia, prism base is placed:", ["Out", "In", "Up", "Down"], 1, "Apex toward deviation."),
  ("Worth four-dot: patient with red glass on right sees 2 red lights. This is:", ["Fusion", "Suppression of left eye", "Diplopia", "Suppression of right eye"], 1, "Only the right (red) eye seen."),
  ("Bagolini striated glasses are:", ["Highly dissociating", "Minimally dissociating", "For acuity", "For colour"], 1, "Near natural viewing."),
  ("1 mm of corneal reflex decentration ≈:", ["1°", "7°", "20°", "45°"], 1, "Hirschberg."),
  ("Hofstetter minimum amplitude at age 20 is:", ["5 D", "10 D", "15 D", "2 D"], 1, "15 − 5 = 10 D."),
  ("The Frisby stereotest uses:", ["Polarised glasses", "Real depth plates", "Red-green glasses", "Mirrors"], 1, "No glasses needed."),
  ("On a Hess chart the smaller field belongs to the:", ["Normal eye", "Eye with the underacting (paretic) muscle", "Dominant eye", "Amblyopic eye always"], 1, "Paretic eye.")]))

M.append(dict(n=4, slug='heterophoria-binocular-vision-anomalies', title='Heterophoria, Convergence and Accommodative Anomalies',
 crno='Management: binocular vision anomalies, decompensated heterophoria, convergence insufficiency, orthoptic exercises',
 k60=['Most phorias are normal. Treat only when they decompensate: symptoms (asthenopia, blur, diplopia) with poor recovery or reduced fusional reserves.',
      'Convergence insufficiency: exophoria greater at near, remote NPC, reduced positive fusional reserves; office-based vergence therapy works best (CITT).',
      'Sheard’s criterion: the opposing fusional reserve should be at least twice the phoria.',
      'Options: correct refractive error, exercises, prisms, occlusion, surgery for large or persistent cases.'],
 body='''
<h2 class="grad-section">Heterophoria</h2>
<p>A latent deviation held in check by fusion. Esophoria, exophoria, hyperphoria and cyclophoria are possible. Small phorias are present in most people.</p>
<h3>Signs of decompensation</h3>
<ul><li>Symptoms: headache, eye strain, intermittent blur or diplopia, difficulty with prolonged near work, closing one eye.</li>
<li>Slow or absent recovery on cover test; intermittent tropia.</li>
<li>Reduced fusional reserves (fails Sheard’s or Percival’s criterion); poor NPC.</li>
<li>Associated: uncorrected refractive error, presbyopia, illness, stress, new near tasks.</li></ul>
<h2 class="grad-section">Convergence and accommodative anomalies</h2>
''' + tb(['Condition', 'Findings', 'Management'], [['Convergence insufficiency', 'Exo greater at near; remote NPC; low positive (base-out) reserves; near symptoms', 'Office-based vergence therapy with home reinforcement (CITT evidence); pencil push-ups alone less effective; base-in prism for some adults'], ['Convergence excess', 'Eso greater at near; high AC/A', 'Plus lenses for near (bifocals), exercises'], ['Divergence insufficiency', 'Eso greater at distance; adults; exclude VI palsy', 'Base-out prisms; neurology review if acute'], ['Divergence excess', 'Exo greater at distance (intermittent exotropia type)', 'See intermittent exotropia (Module 5)'], ['Accommodative insufficiency', 'Amplitude below Hofstetter minimum; near blur', 'Correct hyperopia, plus for near, accommodative exercises'], ['Accommodative infacility', 'Slow change between near and far (flipper lens)', 'Accommodative facility training'], ['Accommodative spasm (pseudomyopia)', 'Variable myopia, normal cycloplegic refraction', 'Cycloplegic refraction; relaxation; treat cause']]) + '''
<h2 class="grad-section">Orthoptic exercises</h2>
''' + tb(['Exercise', 'Purpose'], [['Dot card / bead (Brock) string', 'Convergence awareness and NPC'], ['Stereograms and free-space fusion cards', 'Fusional amplitudes'], ['Prism bar / vergence facility', 'Increase fusional reserves'], ['Computer-based vergence programs', 'Structured in-office therapy'], ['Jump convergence', 'Quick changes of vergence']]) + '''
<p>Exercises are useful only for patients with good binocular potential and motivation. Review every 2–4 weeks; stop if not improving.</p>
<h2 class="grad-section">Prisms</h2>
<ul><li>Relieving prisms for decompensated phoria or small tropias with diplopia; often a third to half of the phoria for horizontal (Sheard/Percival guidelines) and the full vertical phoria where needed.</li>
<li><b>Fresnel press-on prisms</b> for temporary use (palsies), at the cost of some blur.</li>
<li>Incorporated prisms in glasses for long-term small deviations.</li></ul>
<h2 class="grad-section">Vertical and cyclo deviations</h2>
<ul><li>Small vertical phorias often decompensate; patients are less tolerant of vertical than horizontal deviations.</li>
<li>Cyclodeviation measured with double Maddox rod; typical of IV nerve palsy (excyclotorsion).</li></ul>
<p class="small">Go deeper: <a href="accommodative-anomalies-vision-therapy.html">accommodative anomalies and vision therapy</a>, <a href="near-point-accommodation-convergence-npa-npc.html">NPA and NPC</a>.</p>
''',
 practice=[('What is Sheard’s criterion?', 'The opposing fusional reserve (to the blur point) should be at least twice the phoria.'),
  ('Which treatment of convergence insufficiency has the best evidence in children?', 'Office-based vergence/accommodative therapy with home reinforcement (CITT).'),
  ('How is convergence excess with high AC/A managed?', 'Full hyperopic correction plus near add (bifocals), sometimes exercises.'),
  ('When are Fresnel prisms used?', 'As temporary prisms, e.g. for recovering nerve palsies or before deciding on permanent prism or surgery.'),
  ('What test measures cyclodeviation?', 'Double Maddox rod (also synoptophore torsion slides).')],
 test=[("Convergence insufficiency shows:", ["Eso greater at near", "Exo greater at near with remote NPC", "Eso at distance", "Vertical deviation"], 1, "Near symptoms."),
  ("Pseudomyopia is confirmed by:", ["Manifest refraction only", "Cycloplegic refraction showing less myopia", "Fields", "OCT"], 1, "Accommodative spasm."),
  ("Fusional reserves are measured with:", ["Maddox wing", "Prism bar", "Ishihara", "Retinoscope"], 1, "Blur, break, recovery."),
  ("Convergence excess esotropia typically has:", ["Low AC/A", "High AC/A", "Normal AC/A always", "No accommodation"], 1, "Treated with bifocals."),
  ("Fresnel prisms are:", ["Permanent ground-in prisms", "Temporary press-on prisms", "Contact lenses", "Filters"], 1, "Some blur."),
  ("Accommodative amplitude below age norm indicates:", ["Convergence excess", "Accommodative insufficiency", "Myopia", "Nystagmus"], 1, "Hofstetter minimum."),
  ("A decompensated phoria shows:", ["Rapid recovery", "Slow recovery and symptoms", "No symptoms", "Large stereo"], 1, "Plus reduced reserves."),
  ("The Brock string is used to train:", ["Colour", "Convergence and suppression awareness", "Field", "Acuity"], 1, "Bead positions.")]))

M.append(dict(n=5, slug='concomitant-strabismus', title='Concomitant Strabismus: Esotropia, Exotropia, Vertical and Pattern Deviations',
 crno='Investigation and management: childhood and adult concomitant squint',
 k60=['Concomitant: same angle in all gazes; mostly childhood. Incomitant: varies with gaze; usually palsy or restriction.',
      'Always do cycloplegic refraction and fundus examination in a child with squint.',
      'Fully accommodative esotropia is straight with full hyperopic glasses; partly accommodative needs glasses plus surgery for the residual angle.',
      'Intermittent exotropia: observe control (Newcastle control score), treat with minus lenses, occlusion or surgery when control deteriorates.'],
 body='''
<h2 class="grad-section">Esotropia</h2>
''' + tb(['Type', 'Features', 'Management'], [['Infantile (essential) esotropia', 'Onset before 6 months, large angle (often >30Δ), cross-fixation, latent nystagmus, DVD, IO overaction later', 'Glasses if significant hyperopia; surgery usually before 2 years for better binocular outcome'], ['Fully accommodative (refractive)', 'Onset 2–3 years, hyperopia (+2 to +6 D), straight with glasses', 'Full cycloplegic correction worn constantly'], ['Partially accommodative', 'Residual eso with full glasses', 'Glasses plus surgery for the residual angle; amblyopia treatment first'], ['Convergence excess (high AC/A)', 'Straight at distance, eso at near', 'Bifocals (executive or progressive), sometimes surgery'], ['Acute concomitant esotropia', 'Sudden onset in older children or adults; may be linked with heavy near work or rarely intracranial disease', 'Neuro-imaging if atypical; prisms, botulinum toxin or surgery'], ['Sensory (secondary) esotropia', 'Poor vision in one eye (cataract, retinal disease) in young children', 'Treat the cause; exclude retinoblastoma'], ['Consecutive esotropia', 'After exotropia surgery', 'Prisms, botulinum, surgery']]) + '''
<h2 class="grad-section">Exotropia</h2>
''' + tb(['Type', 'Features', 'Management'], [['Intermittent exotropia (basic, divergence excess, convergence insufficiency type)', 'Drift outward when tired, ill, daydreaming or in bright light; closing one eye in sunlight', 'Monitor control; correct refractive error; minus lens overcorrection, part-time occlusion; surgery if control worsens'], ['Constant exotropia', 'Often from decompensated intermittent exotropia', 'Surgery'], ['Sensory exotropia', 'Poor vision in one eye in older children and adults', 'Treat cause; surgery for appearance'], ['Consecutive exotropia', 'After esotropia surgery', 'Surgery'], ['Convergence insufficiency type', 'Exo greater at near', 'Exercises, surgery rarely']]) + '''
<p><b>Distance/near disparity:</b> in divergence excess type, a prolonged occlusion (patch test, 30–60 minutes) or +3.00 lenses at near help separate true from simulated divergence excess before surgery.</p>
<h2 class="grad-section">Vertical deviations and patterns</h2>
<ul><li><b>Dissociated vertical deviation (DVD):</b> slow upward drift of either eye when covered or inattentive, without a corresponding hypotropia of the other eye (breaks Hering’s law); common with infantile esotropia.</li>
<li><b>Inferior oblique overaction:</b> eye shoots up in adduction; may be primary or secondary to SO palsy.</li>
<li><b>A pattern:</b> more eso in upgaze / more exo in downgaze (at least 10Δ difference). <b>V pattern:</b> more eso in downgaze / more exo in upgaze (at least 15Δ). Measured in 25–30° up and down gaze; affect surgical planning.</li></ul>
<h2 class="grad-section">Microtropia</h2>
<p>A small manifest squint (under about 10Δ) with harmonious ARC, often with anisometropia and mild amblyopia; may show no movement on cover test (microtropia with identity). Detected by the 4Δ base-out test and Bagolini. Treat amblyopia; surgery not indicated.</p>
<h2 class="grad-section">Pseudo-squint</h2>
<p>Broad nasal bridge and epicanthic folds make the eyes look turned in. Corneal reflections symmetrical, cover test normal. Reassure but re-check if parents are worried.</p>
<h2 class="grad-section">Adult strabismus</h2>
<ul><li>Causes: childhood squint that decompensates, sensory squint, palsies, thyroid eye disease, after retinal or cataract surgery, high myopia (“heavy eye”).</li>
<li>Surgery improves function (diplopia, field, binocularity) and psychosocial well-being; it is not merely cosmetic.</li>
<li>Pre-operative <b>prism adaptation and diplopia tests</b> estimate the risk of post-operative diplopia.</li></ul>
<p class="small">Go deeper: <a href="esotropia-exotropia-types.html">esotropia and exotropia types</a>, <a href="squint-treatment.html">squint treatment for patients</a>, <a href="mbbs-squint-amblyopia.html">squint and amblyopia</a>.</p>
''',
 practice=[('What is the first step in managing a child with esotropia?', 'Full assessment with cycloplegic refraction and fundus examination; prescribe full hyperopic correction and treat amblyopia.'),
  ('How do you recognise DVD?', 'Either eye drifts up under cover or with inattention without a hypotropia of the fellow eye.'),
  ('What defines a V pattern?', 'At least 15Δ more exo in upgaze than downgaze (or more eso in downgaze).'),
  ('Why is a patch test used in divergence excess exotropia?', 'To relax tonic fusional convergence and reveal the full near deviation (simulated vs true divergence excess).'),
  ('Name two features of microtropia.', 'Small angle with harmonious ARC; anisometropia and mild amblyopia; positive 4Δ base-out test.')],
 test=[("Infantile esotropia typically starts:", ["After age 5", "Before 6 months", "In adolescence", "In adults"], 1, "Large angle."),
  ("Fully accommodative esotropia is treated with:", ["Surgery", "Full hyperopic glasses", "Minus lenses", "Patching only"], 1, "Straight with glasses."),
  ("Intermittent exotropia is often noticed when the child is:", ["Reading", "Tired or in bright sunlight", "Asleep", "Eating"], 1, "Closes one eye in sun."),
  ("An A pattern esotropia is:", ["More eso in downgaze", "More eso in upgaze", "Same in all gazes", "Vertical only"], 1, "Eyes converge looking up."),
  ("DVD:", ["Obeys Hering's law", "Shows upward drift without hypotropia of the other eye", "Is acquired in adults", "Causes ptosis"], 1, "Dissociated."),
  ("Pseudo-esotropia shows:", ["Asymmetric reflexes", "Symmetric reflexes and normal cover test", "Limited abduction", "Diplopia"], 1, "Epicanthus."),
  ("A sensory esotropia in a toddler requires exclusion of:", ["Myopia", "Retinoblastoma and cataract", "Dry eye", "Conjunctivitis"], 1, "Poor vision cause."),
  ("Convergence excess esotropia is best treated with:", ["Minus lenses", "Bifocals", "Prisms base in", "Patching"], 1, "High AC/A.")]))
