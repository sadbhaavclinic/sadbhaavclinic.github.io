from ortho_a import tb
M = []

M.append(dict(n=6, slug='paralytic-strabismus-nerve-palsies', title='Incomitant Strabismus: III, IV and VI Nerve Palsies',
 crno='Investigation and management: incomitant deviations, diplopia, neurogenic palsies',
 k60=['Incomitant = deviation changes with gaze; largest in the field of action of the weak muscle.', 'III palsy with a dilated pupil is an emergency until an aneurysm is excluded.',
      'IV palsy: hypertropia worse on looking down and to the opposite side and with head tilt to the same side (Parks three-step test).', 'VI palsy: eso worse at distance and on looking to the affected side; check for raised intracranial pressure.'],
 body='''
<h2 class="grad-section">Recognising a paretic deviation</h2>
<ul><li>Recent onset diplopia (in adults), worse in one direction.</li><li>Compensatory head posture: turned towards the field of action of the paretic muscle.</li>
<li>Secondary deviation > primary deviation (Hering).</li><li>Over time, “spread of comitance” from contracture of the antagonist and overaction of the yoke.</li>
<li>Hess/Lees chart: smaller field in the affected eye; underaction of the paretic muscle and overaction of its yoke.</li></ul>
<h2 class="grad-section">Third (oculomotor) nerve palsy</h2>
<ul><li><b>Complete:</b> ptosis, eye “down and out”, limited elevation, depression and adduction, dilated non-reacting pupil, loss of accommodation.</li>
<li><b>Pupil-involving</b> (especially painful) = posterior communicating artery aneurysm until proven otherwise: urgent imaging (CT/MR angiography).</li>
<li><b>Pupil-sparing</b> complete palsy in a patient over 50 with diabetes or hypertension is often microvascular and recovers in 3–6 months, but needs close follow-up and imaging if atypical.</li>
<li><b>Aberrant regeneration</b> (lid lifting on adduction or downgaze, pupil constricting on adduction) follows compressive or traumatic lesions, not microvascular ones.</li></ul>
<h2 class="grad-section">Fourth (trochlear) nerve palsy</h2>
<ul><li>Commonest cause of acquired vertical diplopia; causes include head trauma (often bilateral), congenital (decompensating in adulthood), microvascular.</li>
<li>Hypertropia of the affected eye, worse in adduction and downgaze; excyclotorsion (subjective; measure with double Maddox rod).</li>
<li>Head tilt to the opposite shoulder, face turn to the opposite side, chin down.</li>
<li><b>Parks–Bielschowsky three-step test:</b> (1) which eye is higher in primary position; (2) is it worse on looking right or left; (3) worse on head tilt right or left. Right SO palsy: right hyper, worse on left gaze, worse on right head tilt.</li>
<li><b>Congenital:</b> large vertical fusional amplitudes (over about 10Δ) and old photographs with a head tilt.</li>
<li><b>Bilateral:</b> V pattern esotropia, excyclotorsion over 10°, alternating hypertropia on side gaze, reversing on head tilt.</li></ul>
<h2 class="grad-section">Sixth (abducens) nerve palsy</h2>
<ul><li>Esotropia worse for distance and on looking to the affected side; limited abduction; face turn towards the affected side.</li>
<li>Causes: microvascular (adults), raised intracranial pressure, tumours, trauma, post-viral in children (benign, but a child needs imaging to exclude tumour).</li>
<li>Look for papilloedema; ask about headache and vomiting.</li></ul>
<h2 class="grad-section">Management of palsies</h2>
''' + tb(['Phase', 'Options'], [['Acute (first 6 months)', 'Investigate the cause; relieve diplopia: occlusion (patch or frosted lens), Fresnel prisms; botulinum toxin to the antagonist (e.g. medial rectus in VI palsy) to prevent contracture; measure regularly (cover test, Hess, field of BSV)'], ['Stable (no change over about 6 months)', 'Permanent prisms or surgery: recession/resection; transpositions for complete palsy (e.g. vertical rectus transposition for VI)'], ['Children', 'Prevent amblyopia with part-time occlusion of the non-paretic eye as needed']]) + '''
<h2 class="grad-section">Multiple cranial nerve palsies</h2>
<p>Involvement of III, IV, VI and V1 together suggests a lesion in the cavernous sinus or superior orbital fissure (tumour, carotid–cavernous fistula, Tolosa–Hunt syndrome, infection). Urgent imaging.</p>
<p class="small">Go deeper: <a href="mbbs-optic-nerve-pupils-visual-pathway.html">optic nerve, pupils and pathways</a>, <a href="anisocoria.html">anisocoria</a>.</p>
''',
 practice=[('Why is a pupil-involving III palsy urgent?', 'It may be caused by a posterior communicating artery aneurysm, which can rupture.'),
  ('Describe the three-step test for right SO palsy.', 'Right hypertropia; worse in left gaze; worse on right head tilt.'),
  ('Which head posture is typical of VI palsy?', 'Face turn towards the side of the palsy.'),
  ('What is the role of botulinum toxin in acute VI palsy?', 'Injected into the ipsilateral medial rectus to reduce contracture and diplopia while waiting for recovery.'),
  ('Name two features of congenital IV palsy.', 'Large vertical fusional amplitude and long-standing head tilt in old photographs.')],
 test=[("A complete III palsy places the eye:", ["Up and in", "Down and out", "Straight ahead", "Up and out"], 1, "Unopposed LR and SO."),
  ("Commonest cause of acquired vertical diplopia:", ["III palsy", "IV palsy", "VI palsy", "Myasthenia"], 1, "Often trauma."),
  ("In a right IV palsy the head tilts to the:", ["Right", "Left", "Back", "Forward"], 1, "Opposite shoulder."),
  ("VI palsy esotropia is worse:", ["At near", "At distance", "In upgaze", "In downgaze only"], 1, "And to the affected side."),
  ("Aberrant regeneration of III suggests:", ["Microvascular cause", "Compressive or traumatic cause", "Myasthenia", "Thyroid disease"], 1, "Not ischaemic."),
  ("Excyclotorsion is measured with:", ["Prism bar", "Double Maddox rod", "Worth four-dot", "Cover test"], 1, "Subjective torsion."),
  ("Cavernous sinus lesions can affect:", ["Only VII", "III, IV, VI and V1", "Only II", "VIII"], 1, "Multiple palsies."),
  ("A child with acute VI palsy needs:", ["Reassurance only", "Imaging to exclude tumour or raised ICP", "Glasses only", "Patching only"], 1, "Even if post-viral likely.")]))

M.append(dict(n=7, slug='restrictive-mechanical-special-syndromes', title='Restrictive and Special Motility Disorders',
 crno='Investigation and management: mechanical restrictions, congenital cranial dysinnervation, myopathies, neuromuscular junction',
 k60=['Restriction: limitation with positive forced duction, raised IOP on looking into the restricted field, little or no saccadic slowing.',
      'Thyroid eye disease: inferior rectus most often restricted (limited elevation), then medial rectus.', 'Duane type 1: limited abduction with globe retraction and fissure narrowing on adduction.',
      'Myasthenia: variable, fatigable ptosis and diplopia; can mimic any pattern; ask about swallowing and breathing.'],
 body='''
<h2 class="grad-section">Paretic versus restrictive</h2>
''' + tb(['Feature', 'Paretic', 'Restrictive'], [['Forced duction test', 'Free', 'Restricted'], ['Saccades into affected field', 'Slow', 'Normal speed then sudden stop'], ['IOP on looking into limited field', 'No change', 'Rises'], ['Hess chart', 'Paretic muscle underaction, yoke overaction', 'Compressed field, often limitation in opposite directions too']]) + '''
<h2 class="grad-section">Thyroid eye disease</h2>
<ul><li>Enlarged, inflamed then fibrotic muscles: IR > MR > SR > LR.</li><li>Typical: hypotropia and esotropia with limited elevation and abduction; diplopia worse in the morning; proptosis, lid retraction.</li>
<li>Orthoptic role: measure deviation and field of BSV regularly; Fresnel prisms in the active phase; surgery once stable for about 6 months (after decompression if needed).</li><li>Smoking cessation; refer urgently if vision or colour vision falls (optic neuropathy).</li></ul>
<h2 class="grad-section">Orbital floor (blow-out) fracture</h2>
<ul><li>Limited elevation (and sometimes depression) from entrapment of IR and soft tissue; numb cheek; enophthalmos later.</li><li>Children: “white-eyed” blow-out with nausea, bradycardia and little bruising needs urgent release.</li>
<li>Orthoptic monitoring of field of BSV and Hess chart helps decide on surgery when diplopia persists after swelling settles.</li></ul>
<h2 class="grad-section">Congenital cranial dysinnervation disorders</h2>
''' + tb(['Condition', 'Features'], [['Duane retraction syndrome', 'Type 1 (commonest): limited abduction; type 2: limited adduction; type 3: both. Globe retraction and fissure narrowing on adduction, up- or downshoots. Usually left eye, more in girls. Often no amblyopia; face turn. Surgery for face turn or large deviation (recessions, not resections)'], ['Brown syndrome', 'Limited elevation in adduction from SO tendon restriction; may click; congenital or acquired (inflammation, trauma). Often observed; surgery if hypotropia in primary position or large head posture'], ['Möbius syndrome', 'VI and VII palsies, facial weakness'], ['Congenital fibrosis of extraocular muscles', 'Ptosis and fixed eyes, usually downgaze']]) + '''
<h2 class="grad-section">Myopathies and neuromuscular disorders</h2>
<ul><li><b>Myasthenia gravis:</b> fatigable ptosis and diplopia, Cogan lid twitch, ice-pack test; antibody tests (AChR, MuSK), single-fibre EMG; risk of generalisation and respiratory crisis.</li>
<li><b>Chronic progressive external ophthalmoplegia (CPEO):</b> slow symmetrical limitation and ptosis, usually little diplopia; mitochondrial; Kearns–Sayre if heart block and retinopathy (cardiac review).</li>
<li><b>Orbital myositis:</b> painful, acute; responds to steroids.</li><li><b>Myotonic dystrophy, oculopharyngeal dystrophy:</b> ptosis and limitation.</li></ul>
<h2 class="grad-section">After surgery or injury</h2>
<ul><li>Diplopia after cataract surgery: decompensated phoria, anaesthetic myotoxicity (often IR or SR), uncorrected aniseikonia.</li><li>After retinal buckling: restriction from the buckle.</li>
<li>After sinus surgery: MR damage.</li><li>High myopia: “heavy eye” (esotropia and hypotropia from displaced muscles).</li></ul>
<p class="small">Go deeper: <a href="thyroid-eye-disease.html">thyroid eye disease</a>, <a href="myasthenia-gravis-eye.html">myasthenia gravis</a>, <a href="practical-exam-case-proptosis.html">proptosis case</a>.</p>
''',
 practice=[('How do you distinguish restriction from palsy clinically?', 'Forced duction is positive and saccades are of normal speed with a sudden stop in restriction; IOP rises looking into the restricted field.'),
  ('Which muscle is most often affected in thyroid eye disease?', 'Inferior rectus (limited elevation).'),
  ('Describe Duane type 1.', 'Limited abduction with globe retraction and narrowing of the palpebral fissure on adduction.'),
  ('What is Brown syndrome?', 'Limited elevation in adduction due to restriction of the superior oblique tendon.'),
  ('Name a bedside test for myasthenia.', 'Ice-pack test (improvement of ptosis after cooling); also fatigue and Cogan lid twitch.')],
 test=[("Forced duction positive suggests:", ["Palsy", "Restriction", "Normal muscle", "Amblyopia"], 1, "Mechanical limitation."),
  ("Thyroid eye disease most commonly limits:", ["Depression", "Elevation", "Adduction", "Intorsion"], 1, "IR fibrosis."),
  ("Globe retraction on adduction is typical of:", ["Brown syndrome", "Duane syndrome", "IV palsy", "Myasthenia"], 1, "Co-contraction."),
  ("Brown syndrome limits:", ["Abduction", "Elevation in adduction", "Depression in abduction", "Convergence"], 1, "SO tendon."),
  ("Fatigable ptosis suggests:", ["CPEO", "Myasthenia gravis", "Horner", "III palsy"], 1, "Variable."),
  ("Kearns–Sayre syndrome needs review for:", ["Kidney stones", "Heart block", "Hearing only", "Diabetes"], 1, "Cardiac conduction."),
  ("Diplopia after peribulbar anaesthesia for cataract may come from:", ["Myotoxicity to a rectus muscle", "Myopia", "Dry eye", "Presbyopia"], 0, "Often IR."),
  ("A 'white-eyed' blow-out fracture in a child needs:", ["Observation", "Urgent surgery", "Glasses", "Prisms"], 1, "Trapped muscle.")]))

M.append(dict(n=8, slug='nystagmus-neuro-orthoptics', title='Nystagmus, Gaze Disorders and Neuro-Orthoptics',
 crno='Foundation knowledge and investigation: nystagmus, supranuclear disorders, visual field loss and rehabilitation',
 k60=['Infantile nystagmus: onset in the first months, horizontal, often with a null point and head posture; no oscillopsia.',
      'Acquired nystagmus causes oscillopsia and needs neurological assessment.', 'INO: limited adduction with abducting nystagmus; MS in young, stroke in older patients.',
      'Orthoptists assess and rehabilitate visual problems after stroke: field loss, eye movement disorders, neglect.'],
 body='''
<h2 class="grad-section">Nystagmus</h2>
''' + tb(['Type', 'Features', 'Notes'], [['Infantile (congenital) nystagmus', 'Onset by 6 months, conjugate horizontal, increases with fixation, decreases with convergence; null point; no oscillopsia', 'Look for albinism, aniridia, optic nerve or retinal disease (ERG); idiopathic also'], ['Latent / manifest latent (fusion maldevelopment)', 'Jerk nystagmus when one eye covered, fast phase towards the uncovered eye', 'With infantile esotropia; use fogging lens or plus lens to test acuity instead of an occluder'], ['Spasmus nutans', 'Fine asymmetric nystagmus, head nodding, torticollis, infancy', 'Usually resolves; imaging to exclude optic pathway glioma'], ['Gaze-evoked', 'On eccentric gaze', 'Drugs (alcohol, anticonvulsants), cerebellar disease'], ['Vestibular (peripheral)', 'Horizontal-torsional, suppressed by fixation, with vertigo', 'Inner ear disorders'], ['Downbeat', 'Fast phase down, worse on down-and-lateral gaze', 'Craniocervical junction (Chiari), cerebellar'], ['Upbeat, see-saw, periodic alternating', 'Brainstem, chiasmal and cerebellar lesions', 'Neurology'], ['Acquired pendular', 'Multiple sclerosis, brainstem stroke', 'Oscillopsia']]) + '''
<h3>Orthoptic assessment of nystagmus</h3>
<ul><li>Binocular acuity (often better than monocular), near acuity, head posture and null zone, convergence damping.</li>
<li>Refraction (high astigmatism common), contact lenses may help.</li><li>Options: glasses, prisms (to use the null or convergence), Kestenbaum–Anderson surgery for head posture, educational support and low vision aids.</li></ul>
<h2 class="grad-section">Supranuclear and internuclear disorders</h2>
<ul><li><b>Internuclear ophthalmoplegia (INO):</b> MLF lesion; slow or limited adduction on the side of the lesion, nystagmus of the abducting eye; convergence often preserved.</li>
<li><b>One-and-a-half syndrome:</b> horizontal gaze palsy to one side plus INO; only abduction of one eye remains.</li>
<li><b>Horizontal gaze palsy:</b> PPRF or VI nucleus lesion.</li><li><b>Parinaud (dorsal midbrain) syndrome:</b> upgaze palsy, light-near dissociation of pupils, convergence-retraction nystagmus, lid retraction (pineal tumour, hydrocephalus).</li>
<li><b>Progressive supranuclear palsy:</b> vertical (especially downgaze) palsy with falls; doll’s head intact.</li><li><b>Skew deviation:</b> vertical misalignment from brainstem or cerebellar lesion; may mimic IV palsy but often with neurological signs; torsion pattern differs.</li></ul>
<h2 class="grad-section">Visual field loss and stroke</h2>
<ul><li>Hemianopia (occipital or optic radiation lesions), quadrantanopia, visual neglect (attention deficit, often right parietal lesions).</li>
<li>Many stroke survivors have visual problems: reduced acuity, field loss, eye movement disorders, perceptual problems.</li>
<li><b>Orthoptic rehabilitation:</b> screening on stroke units, compensatory scanning training, typoscopes and reading aids for hemianopic reading, prisms (Peli) in selected cases, advice on driving rules, referral to low vision and occupational therapy.</li></ul>
<h2 class="grad-section">Optic nerve and pupil links</h2>
<p>Orthoptists often perform visual fields, colour vision and RAPD checks in neuro-ophthalmology clinics: optic neuritis, papilloedema, chiasmal lesions, ischaemic optic neuropathy. Recognise red flags (papilloedema, painful III palsy, sudden vision loss) and refer urgently.</p>
<p class="small">Go deeper: <a href="nystagmus.html">nystagmus</a>, <a href="optic-neuritis-vs-naion-vs-aaion.html">optic neuritis vs NAION vs AAION</a>, <a href="disc-drusen-vs-papilloedema.html">disc drusen vs papilloedema</a>, <a href="perimetry-test.html">field test</a>.</p>
''',
 practice=[('How does infantile nystagmus differ from acquired nystagmus?', 'Infantile: early onset, conjugate horizontal, null point, no oscillopsia. Acquired: later onset, oscillopsia, neurological cause.'),
  ('How do you test acuity in latent nystagmus?', 'Fog the fellow eye with a plus lens instead of occluding, and test binocular acuity.'),
  ('Describe internuclear ophthalmoplegia.', 'Limited adduction on the side of the MLF lesion with nystagmus of the abducting eye; convergence often spared.'),
  ('What is Parinaud syndrome?', 'Dorsal midbrain syndrome: upgaze palsy, light-near dissociation, convergence-retraction nystagmus, lid retraction.'),
  ('Name two rehabilitation strategies for hemianopia.', 'Compensatory scanning training; reading strategies/typoscope (also prisms in selected cases).')],
 test=[("Oscillopsia is typical of:", ["Infantile nystagmus", "Acquired nystagmus", "Latent nystagmus always", "Pseudonystagmus"], 1, "Neurological cause."),
  ("Latent nystagmus beats towards the:", ["Covered eye", "Uncovered (fixing) eye", "Nose", "Down"], 1, "Fast phase."),
  ("Downbeat nystagmus suggests a lesion at:", ["Occipital lobe", "Craniocervical junction or cerebellum", "Retina", "Optic chiasm"], 1, "E.g. Chiari."),
  ("Convergence-retraction nystagmus with upgaze palsy suggests:", ["Parinaud syndrome", "INO", "Duane", "Myasthenia"], 0, "Dorsal midbrain."),
  ("Spasmus nutans includes:", ["Ptosis", "Head nodding and torticollis", "Proptosis", "Cataract"], 1, "Image to exclude glioma."),
  ("Infantile nystagmus often decreases with:", ["Fixation", "Convergence", "Fatigue", "Stress"], 1, "Convergence damping."),
  ("Visual neglect most often follows lesions of the:", ["Left occipital", "Right parietal", "Cerebellum", "Retina"], 1, "Attention."),
  ("One-and-a-half syndrome leaves only:", ["Adduction of both eyes", "Abduction of one eye", "Vertical gaze lost", "Convergence lost"], 1, "Gaze palsy + INO.")]))

M.append(dict(n=9, slug='strabismus-surgery-botulinum-prisms', title='Pre- and Post-Operative Orthoptics, Botulinum Toxin and Surgery',
 crno='Management: surgical planning measurements, diplopia risk, botulinum toxin, post-operative assessment',
 k60=['Orthoptists provide the measurements surgery is planned on: near, distance and far-distance deviations, gaze measurements, patterns, torsion, fusion potential.',
      'Weakening procedures: recession, myectomy, posterior fixation; strengthening: resection, plication, tucks; transpositions for palsies.',
      'Diplopia risk in adults: prism adaptation and simulated correction help predict post-operative diplopia.',
      'Botulinum toxin temporarily weakens a muscle (effect from about 2 days, lasting about 3 months).'],
 body='''
<h2 class="grad-section">Pre-operative orthoptic assessment</h2>
<ul><li>Stable measurements on at least two visits (prism cover test near, distance, far distance; nine-position or at least primary and 25° up/down for patterns).</li>
<li>Refraction up to date; amblyopia treated as far as possible.</li><li>Binocular potential: fusion range on synoptophore or prisms, stereo, retinal correspondence.</li>
<li><b>Post-operative diplopia test:</b> prisms correcting the deviation in free space; if intractable diplopia occurs, warn the patient or consider botulinum toxin trial first.</li>
<li><b>Prism adaptation test:</b> wearing prisms for some time to see if the angle builds up (used in some esotropias).</li><li>Torsion (double Maddox rod, synoptophore, fundus torsion) for oblique surgery.</li>
<li>Expectations: function and appearance goals, likely need for further surgery or glasses.</li></ul>
<h2 class="grad-section">Surgical procedures (for understanding)</h2>
''' + tb(['Procedure', 'Effect', 'Typical use'], [['Recession', 'Moves insertion back: weakens', 'Medial rectus recession for esotropia; LR recession for exotropia'], ['Resection / plication', 'Shortens the muscle: strengthens', 'LR resection in esotropia; MR in exotropia'], ['Adjustable sutures', 'Fine-tune alignment after the patient wakes', 'Adults, restrictive cases, reoperations'], ['Inferior oblique weakening (recession, anterior transposition)', 'Reduces IO overaction', 'V pattern, IV palsy, DVD'], ['Superior oblique tuck or Harada–Ito', 'Strengthens SO / corrects excyclotorsion', 'IV palsy'], ['Transposition (e.g. Hummelsheim, Jensen, superior rectus transposition)', 'Uses healthy vertical recti to abduct', 'Complete VI palsy'], ['Posterior fixation (Faden)', 'Weakens in field of action', 'High AC/A, DVD, nystagmus'], ['Vertical offsets of horizontal muscles', 'Correct A/V patterns', 'MR moved towards the apex of the pattern, LR towards the open end']]) + '''
<p>Complications to recognise: over- or under-correction, diplopia, slipped or lost muscle (sudden limitation), anterior segment ischaemia (three or more recti operated on one eye), infection, scleral perforation, oculocardiac reflex during surgery, conjunctival cysts.</p>
<h2 class="grad-section">Post-operative orthoptics</h2>
<ul><li>Day one: alignment, motility, diplopia; adjust sutures if used.</li><li>Weeks 1–6: measure deviation, check for slipped muscle, monitor binocular function, continue amblyopia treatment, update glasses.</li>
<li>Manage residual deviations with prisms, glasses, exercises, botulinum toxin or further surgery.</li></ul>
<h2 class="grad-section">Botulinum toxin</h2>
<ul><li>Injected into a muscle under EMG guidance or direct vision; blocks acetylcholine release.</li>
<li>Uses: acute VI palsy (into MR), small-angle esotropia, diagnostic test of post-operative diplopia risk, consecutive deviations, adults unsuitable for surgery, infantile esotropia in some centres.</li>
<li>Side effects: ptosis (often temporary), vertical deviation from spread, temporary overcorrection.</li><li>The orthoptist measures before, at about 1–2 weeks, and at about 3 months.</li></ul>
<h2 class="grad-section">Prisms in practice</h2>
<ul><li>Fresnel prisms (temporary, cheap, slight blur), ground-in prisms (cosmetic and clearer; limited to about 5–6Δ per lens before weight and thickness matter).</li><li>Split prism between eyes when large; base direction must match the correction.</li></ul>
<p class="small">Go deeper: <a href="squint-treatment.html">squint treatment</a>, <a href="esotropia-exotropia-types.html">esotropia and exotropia types</a>.</p>
''',
 practice=[('What measurements are needed before horizontal squint surgery?', 'Stable prism cover test at near, distance and far distance, primary and up/down gaze for patterns, refraction, amblyopia status, binocular potential.'),
  ('Why might a botulinum toxin injection be given before surgery in an adult?', 'To test the risk of post-operative diplopia by temporarily simulating the correction.'),
  ('Which procedure treats complete VI palsy?', 'Vertical rectus transposition (e.g. Hummelsheim, Jensen or superior rectus transposition).'),
  ('What is anterior segment ischaemia?', 'Ischaemia of the iris and anterior segment after surgery on three or more rectus muscles of one eye (anterior ciliary arteries).'),
  ('How long does botulinum toxin act on extraocular muscles?', 'Onset in about 2 days, peak at 1–2 weeks, lasting about 3 months.')],
 test=[("Recession of a muscle:", ["Strengthens it", "Weakens it", "Has no effect", "Transposes it"], 1, "Moves insertion back."),
  ("Esotropia is commonly corrected by:", ["MR resection", "MR recession and/or LR resection", "IO tuck", "SO tuck"], 1, "Weaken MR."),
  ("A slipped muscle after surgery presents with:", ["Improved motility", "Sudden limitation in its field of action", "Ptosis only", "Better stereo"], 1, "Urgent re-exploration."),
  ("Anterior segment ischaemia risk rises with surgery on:", ["One rectus", "Three or more recti of one eye", "Oblique only", "Eyelid"], 1, "Ciliary arteries."),
  ("Botulinum toxin acts by:", ["Destroying muscle", "Blocking acetylcholine release", "Stimulating the nerve", "Increasing blood flow"], 1, "Temporary paralysis."),
  ("A common side effect of botulinum toxin for squint is:", ["Cataract", "Temporary ptosis", "Myopia", "Retinal detachment"], 1, "Spread to levator."),
  ("Adjustable sutures are used to:", ["Speed surgery", "Fine-tune alignment after surgery", "Prevent infection", "Avoid anaesthesia"], 1, "Adults and reoperations."),
  ("Inferior oblique weakening treats:", ["A pattern", "V pattern with IO overaction", "Exotropia only", "Ptosis"], 1, "Also DVD (anterior transposition).")]))

M.append(dict(n=10, slug='screening-special-needs-professional-practice', title='Vision Screening, Special Needs, Low Vision and Professional Practice',
 crno='Professional behaviour, research and literature skills, public health and specialist roles',
 k60=['Orthoptists work in screening, paediatric and neuro clinics, stroke units, low vision, glaucoma and extended roles.',
      'Children with special needs (cerebral palsy, Down syndrome, prematurity) have high rates of refractive error, squint and cerebral visual impairment.',
      'Professional practice: consent (including for children), safeguarding, record keeping, audit, evidence-based practice.',
      'Know the regulator and standards in your country (e.g. HCPC in the UK; Australian Orthoptic Board; no separate orthoptic register in India).'],
 body='''
<h2 class="grad-section">Vision screening</h2>
<ul><li><b>Principles (Wilson and Jungner):</b> important condition, recognised early stage, effective treatment, acceptable test, agreed referral criteria, cost-effective.</li>
<li><b>Preschool screening at 4–5 years</b> (UK model): crowded logMAR acuity, referral if worse than 0.2 in either eye (local criteria vary). Detects amblyopia and squint.</li>
<li><b>Newborn and infant checks:</b> red reflex for cataract and retinoblastoma.</li><li><b>India:</b> school eye screening under the national programme (mostly refractive error), ROP screening of premature babies, vision centres.</li>
<li>Sensitivity, specificity and positive predictive value decide referral rules; false positives burden clinics, false negatives miss amblyopia.</li></ul>
<h2 class="grad-section">Children with special needs</h2>
''' + tb(['Group', 'Common eye findings', 'Approach'], [['Cerebral palsy', 'Squint, high refractive errors, cerebral visual impairment (CVI), nystagmus', 'Preferential looking, functional vision assessment, glasses tolerance plan'], ['Down syndrome', 'Refractive error (often hyperopia, astigmatism), reduced accommodation (bifocals help), esotropia, keratoconus, cataract, nystagmus', 'Regular reviews through childhood'], ['Prematurity', 'ROP, myopia, squint, CVI', 'Follow-up after ROP screening'], ['Cerebral visual impairment', 'Visual behaviour worse than eye examination suggests; variable, affected by clutter and movement', 'Advice to parents and schools: simplify environment, high contrast, time to respond']]) + '''
<h2 class="grad-section">Low vision and wider roles</h2>
<ul><li>Low vision assessment and aids for children and adults (with the <a href="low-vision-study-course.html">low vision course</a>).</li>
<li>Extended roles (country-dependent): glaucoma monitoring, visual fields, biometry, ROP imaging, injection clinics, paediatric refraction, prescribing exemptions in some countries.</li>
<li>Educational support: school reports, large-print recommendations, seating advice.</li></ul>
<h2 class="grad-section">Professional practice</h2>
<ul><li><b>Regulation:</b> UK orthoptists are registered with the HCPC and follow its Standards of Proficiency; BIOS sets the pre-registration curriculum framework. Australia: registration with the Australian Orthoptic Board (orthoptics is not one of the AHPRA-regulated professions). USA: certified orthoptists (C.O.) after a 2-year fellowship and AOC examinations. India: orthoptics is mostly practised within optometry and paediatric ophthalmology; follow your institution’s and the National Commission for Allied and Healthcare Professions rules.</li>
<li><b>Consent and children:</b> parental consent, child’s assent, Gillick competence (UK concept) for older children.</li><li><b>Safeguarding:</b> recognise signs of abuse or neglect (e.g. unexplained retinal haemorrhages in infants, missed appointments) and follow local procedures.</li>
<li><b>Records:</b> clear, standard notation, dated and signed; diagrams labelled right and left.</li><li><b>Evidence-based practice and audit:</b> critically appraise studies (PEDIG trials, CITT), audit outcomes (amblyopia success rates, surgical alignment), contribute to research.</li>
<li><b>Communication:</b> explain to parents why glasses and patches matter; involve the child; written plans for schools.</li></ul>
<p class="small">Go deeper: <a href="living-with-low-vision.html">living with low vision</a>, <a href="mbbs-paediatric-eye-leukocoria-rop.html">children: leukocoria and ROP</a>, <a href="orthoptist-career-guide.html">orthoptist career guide</a>.</p>
''',
 practice=[('List four Wilson and Jungner screening criteria.', 'Important condition, detectable early stage, effective treatment, acceptable test (also agreed referral policy, cost-effectiveness).'),
  ('What eye problems are common in Down syndrome?', 'Refractive error, reduced accommodation, esotropia, keratoconus, cataract, nystagmus.'),
  ('What is cerebral visual impairment?', 'Visual dysfunction from damage to brain visual pathways, with behaviour worse than the eye findings suggest.'),
  ('What is Gillick competence?', 'A UK legal concept: a child under 16 may consent if they have sufficient understanding and maturity.'),
  ('Name two landmark evidence sources in orthoptics.', 'PEDIG amblyopia treatment studies and the Convergence Insufficiency Treatment Trial (CITT).')],
 test=[("The main target condition of preschool vision screening is:", ["Glaucoma", "Amblyopia", "Cataract in adults", "AMD"], 1, "Treatable when young."),
  ("Children with Down syndrome often benefit from bifocals because of:", ["Myopia", "Reduced accommodation", "Glaucoma", "Ptosis"], 1, "Accommodative lag."),
  ("CVI is caused by damage to the:", ["Cornea", "Brain visual pathways", "Lens", "Extraocular muscles"], 1, "Cerebral."),
  ("UK orthoptists are regulated by the:", ["GMC", "HCPC", "GOC", "NMC"], 1, "Health and Care Professions Council."),
  ("A screening test with many false positives has low:", ["Sensitivity", "Specificity", "Prevalence", "Incidence"], 1, "Specificity."),
  ("US certified orthoptists use the credential:", ["COA", "C.O.", "CRNO", "BCO"], 1, "American Orthoptic Council."),
  ("Unexplained retinal haemorrhages in an infant raise concern for:", ["Myopia", "Abusive head trauma (safeguarding)", "Conjunctivitis", "Amblyopia"], 1, "Follow local procedures."),
  ("An audit compares practice against:", ["Patient wishes only", "An agreed standard", "Another hospital's budget", "Nothing"], 1, "Then re-audit.")]))
