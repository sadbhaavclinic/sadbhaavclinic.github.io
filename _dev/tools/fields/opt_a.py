from ortho_a import tb
M = []

M.append(dict(n=1, slug='optics-for-dispensing', title='Optics for Dispensing: Light, Lenses, Vergence and Prisms',
 crno='Optics: refraction of light, lens power, vergence, prisms and Prentice’s rule',
 k60=['Power (dioptres) = 1 ÷ focal length (metres). A +4.00 D lens focuses parallel light at 25 cm.', 'Refractive index n = speed of light in vacuum ÷ speed in material; higher n gives thinner lenses.',
      'Prentice’s rule: prism (Δ) = decentration (cm) × power (D).', 'Plus lenses: base towards the optical centre; minus lenses: apex towards the centre.'],
 body='''
<h2 class="grad-section">Light and refraction</h2>
<ul><li>Light slows in denser media and bends at surfaces: <b>Snell’s law</b> n₁ sin i = n₂ sin r.</li><li><b>Refractive index</b> (n): air 1.00, water 1.33, CR-39 1.50, crown glass 1.523, polycarbonate 1.59, high-index plastics 1.60–1.74, high-index glass up to about 1.9.</li>
<li><b>Dispersion</b>: different wavelengths bend by different amounts, causing colour fringes (chromatic aberration). Measured by the <b>Abbe number</b> (V): higher V = less dispersion. CR-39 about 58, crown glass about 59, Trivex about 43–45, 1.60 plastic about 40–42, 1.67 about 32, polycarbonate about 30, 1.74 about 33.</li>
<li><b>Reflection</b> at each surface: about 4% for n = 1.5 and more for higher index, given by ((n−1)/(n+1))². Anti-reflection coatings reduce this.</li></ul>
<h2 class="grad-section">Lens power and vergence</h2>
<ul><li><b>Vergence</b> L = n ÷ distance (m); diverging light is negative, converging positive. Lens equation: L′ = L + F.</li>
<li><b>Surface power</b> F = (n − 1) ÷ r (r in metres). Thin lens power ≈ front surface + back surface.</li>
<li><b>Lens measure (Geneva clock)</b> reads surface power calibrated for n = 1.523; correct for other materials by multiplying by (n − 1)/0.523.</li>
<li><b>Plus (convex)</b> lenses converge light, magnify, are thicker in the centre. <b>Minus (concave)</b> lenses diverge light, minify, are thicker at the edge.</li>
<li><b>Hand neutralisation:</b> move the lens across a line: “against” movement = plus; “with” movement = minus; rotate to find cylinder axes (scissors movement).</li></ul>
<h2 class="grad-section">Cylinders and toric lenses</h2>
<ul><li>A <b>cylinder</b> has power in one meridian only, at 90° to its axis. A <b>sphero-cylinder</b> (toric) has two principal meridians of different power.</li>
<li><b>Power cross:</b> e.g. +1.00 / −2.00 × 90 has +1.00 D along 90 and −1.00 D along 180.</li><li>Axis notation uses the standard (TABO) system: 0–180°, measured anticlockwise from the right as you face the patient.</li></ul>
<h2 class="grad-section">Prisms</h2>
<ul><li>A prism deviates light towards its base; the image appears displaced towards the apex.</li><li>1 prism dioptre (Δ) deviates light 1 cm at 1 m.</li>
<li><b>Prentice’s rule:</b> P = c × F, where c is decentration in cm. Example: a −5.00 D lens decentred 4 mm out gives 0.4 × 5 = 2.0Δ.</li>
<li><b>Base direction from decentration:</b> plus lens: base in the same direction as the optical centre is moved; minus lens: base opposite. (Or think: plus = base towards optical centre.)</li>
<li><b>Prism splitting:</b> 4Δ base in can be prescribed as 2Δ base in each eye. Vertical prism: 2Δ base up right = 2Δ base down left (equivalent effect).</li><li><b>Compound prism:</b> horizontal and vertical components combine by Pythagoras; base direction by tan⁻¹.</li></ul>
''' + tb(['Worked example', 'Answer'], [['Right lens −4.00 D, optical centre 3 mm too far out (temporal)', '1.2Δ; minus lens base opposite to OC shift → base in'], ['Left lens +6.00 D, eye looks 8 mm below OC (reading)', '4.8Δ base up'], ['R +2.00 D, L +5.00 D, reading 10 mm below OCs', 'R 2Δ BU, L 5Δ BU → 3Δ vertical imbalance']]) + '''
<h2 class="grad-section">Magnification and aberrations</h2>
<ul><li>Spectacle magnification depends on power, vertex distance, centre thickness and front curve: plus lenses magnify, minus minify; more so with greater vertex distance.</li>
<li>Main aberrations in spectacle lenses: <b>oblique astigmatism</b> and <b>curvature of field</b> (controlled by lens form and asphericity), <b>distortion</b> (pincushion with plus, barrel with minus), <b>transverse chromatic aberration</b> (low Abbe materials, off-axis).</li></ul>
<p class="small">Go deeper: <a href="spectacle-dispensing-reference.html">spectacle dispensing reference</a>, <a href="opticslectures.html">optics lectures</a>.</p>
''',
 practice=[('What is the focal length of a −2.50 D lens?', '−0.40 m (40 cm), a virtual focus in front of the lens.'),
  ('Calculate the prism from a +3.00 D lens decentred 5 mm.', '0.5 × 3 = 1.5Δ.'),
  ('How do you identify a minus lens by hand neutralisation?', 'The image moves with the lens.'),
  ('What does a high Abbe number mean?', 'Low dispersion: less chromatic aberration.'),
  ('What is the reflection from one surface of n = 1.5?', 'About 4%.')],
 test=[("A +5.00 D lens has a focal length of:", ["5 cm", "20 cm", "50 cm", "2 m"], 1, "1/5 m."),
  ("Prentice's rule gives prism as:", ["F ÷ c", "c (cm) × F", "c (mm) × F", "F²"], 1, "Decentration in cm."),
  ("A minus lens moved 4 mm nasally relative to the pupil produces:", ["Base in", "Base out", "Base up", "No prism"], 1, "Minus: base opposite to OC shift."),
  ("Image movement 'with' the lens indicates:", ["Plus lens", "Minus lens", "Plano", "Prism"], 1, "Hand neutralisation."),
  ("Polycarbonate's Abbe number is about:", ["58", "30", "45", "70"], 1, "High dispersion."),
  ("The refractive index of CR-39 is:", ["1.33", "1.50", "1.59", "1.74"], 1, "Standard plastic."),
  ("Plus lenses produce which distortion?", ["Barrel", "Pincushion", "None", "Chromatic only"], 1, "Magnification increases off-axis."),
  ("A lens measure calibrated for 1.523 used on a 1.6 lens will read power that is:", ["Correct", "Too low", "Too high", "Zero"], 1, "Multiply by (n−1)/0.523.")]))

M.append(dict(n=2, slug='prescriptions-transposition-effective-power', title='Prescriptions, Transposition and Effective Power',
 crno='Prescription analysis: notation, transposition, spherical equivalent, vertex distance, near adds',
 k60=['Transposition: add sphere and cylinder for the new sphere, change cylinder sign, rotate axis by 90°.', 'Spherical equivalent = sphere + half the cylinder.',
      'Vertex distance matters above about ±4.00 D: plus lenses moved further from the eye act stronger; minus lenses act weaker.', 'Check every prescription for date, signature, add, prism, PD and any notes (e.g. “bal” or “+0.50 for computer”).'],
 body='''
<h2 class="grad-section">Reading a prescription</h2>
''' + tb(['Item', 'Meaning'], [['R / L (OD / OS)', 'Right / left eye'], ['Sph', 'Spherical power'], ['Cyl and Axis', 'Cylinder power and its orientation (1–180)'], ['Add', 'Extra plus for near (or intermediate), same for both eyes usually'], ['Prism and base', 'Δ with base direction: in, out, up, down (or 0–360° notation)'], ['VA', 'Acuity achieved'], ['BVD', 'Back vertex distance at which refraction was done'], ['Bal', 'Balance lens for a poorly seeing eye (match appearance and weight)'], ['PD', 'Pupillary distance (may be given)']]) + '''
<h2 class="grad-section">Transposition</h2>
<ol><li>New sphere = old sphere + cylinder.</li><li>New cylinder = same value, opposite sign.</li><li>New axis = old axis ± 90 (keep within 1–180).</li></ol>
''' + tb(['Plus cylinder form', 'Minus cylinder form'], [['+1.00 / +2.00 × 90', '+3.00 / −2.00 × 180'], ['−2.00 / +0.75 × 45', '−1.25 / −0.75 × 135'], ['+0.50 / +1.00 × 170', '+1.50 / −1.00 × 80']]) + '''
<p>Most labs and many countries use minus-cylinder form; some ophthalmologists write plus cylinder. Use the <a href="spectacle-transposition-tool.html">transposition tool</a> to practise.</p>
<h2 class="grad-section">Spherical equivalent and crossed cylinders</h2>
<ul><li><b>Spherical equivalent (SE)</b> = sph + cyl/2. Example −2.00 / −1.00 × 180 → −2.50 D. Used for contact lenses, comparing prescriptions and some ready-made readers.</li>
<li><b>Mixed astigmatism</b>: one meridian plus, one minus (e.g. +1.00 / −2.00 × 90).</li><li><b>Near Rx</b> = distance + add: R −1.00 / −0.50 × 90, add +2.00 → near R +1.00 / −0.50 × 90.</li><li><b>Intermediate</b> often about half the add (depends on working distance).</li></ul>
<h2 class="grad-section">Effective power and vertex distance</h2>
<ul><li>Effective power at a new position: F<sub>e</sub> = F ÷ (1 − dF), where d (in metres) is the distance moved <b>towards</b> the eye (positive) and F the original power.</li>
<li><b>Spectacles to contact lenses</b> (lens moved 12 mm closer): −8.00 D → −8.00 ÷ (1 + 0.096) ≈ −7.30 D; +8.00 D → +8.00 ÷ (1 − 0.096) ≈ +8.85 D.</li>
<li>Practical rule: if a frame sits further from the eye than the refraction BVD, a high plus lens acts stronger and a high minus weaker. Measure BVD and state it on the order for powers above about ±5.00 D.</li>
<li>Pantoscopic tilt and wrap change the effective power and induce cylinder; free-form lenses can compensate if the measurements are supplied.</li></ul>
<h2 class="grad-section">Checking a new prescription</h2>
<ul><li>Large changes (e.g. over 1.00 D sphere, axis change in high cylinder, new prism) may cause adaptation problems: warn the patient and record.</li>
<li>Unexpected findings (e.g. a sudden myopic shift in an older adult may be cataract; fluctuating power with diabetes) should be referred back.</li><li>Prescriptions have validity periods set by law or practice policy (often 1–2 years); check local rules.</li></ul>
<p class="small">Go deeper: <a href="how-to-read-glasses-prescription.html">how to read a glasses prescription</a>, <a href="mbbs-refractive-errors.html">refractive errors</a>, <a href="anisometropia-aniseikonia.html">anisometropia</a>.</p>
''',
 practice=[('Transpose +2.00 / −1.50 × 30.', '+0.50 / +1.50 × 120.'),
  ('What is the SE of +1.00 / −3.00 × 180?', '−0.50 D.'),
  ('A −10.00 D spectacle lens at 12 mm: what contact lens power?', 'About −8.93 D (−10 ÷ 1.12).'),
  ('Distance R +2.50, add +2.25: near power?', '+4.75 D.'),
  ('Why measure BVD for high powers?', 'Effective power changes with lens position; the lab can compensate.')],
 test=[("Transpose −1.00 / −2.00 × 180:", ["−3.00 / +2.00 × 90", "+1.00 / +2.00 × 90", "−3.00 / −2.00 × 90", "−1.00 / +2.00 × 90"], 0, "Sum, change sign, rotate."),
  ("SE of −4.00 / −2.00 × 90 is:", ["−4.00", "−5.00", "−6.00", "−3.00"], 1, "Half the cylinder added."),
  ("A plus lens moved further from the eye acts:", ["Weaker", "Stronger", "The same", "As minus"], 1, "Effective power rises."),
  ("A +12.00 D spectacle lens at 12 mm corresponds to a contact lens of about:", ["+12.00", "+14.0", "+10.6", "+9.0"], 1, "12 ÷ (1−0.144)."),
  ("'Bal' on a prescription means:", ["Bifocal", "Balance lens for the poorly seeing eye", "Blue light filter", "Base-in"], 1, "Appearance only."),
  ("Near Rx for distance −3.00 with add +2.00 is:", ["−5.00", "−1.00", "+2.00", "−3.00"], 1, "Add plus."),
  ("Axis notation in the standard system runs:", ["0–360", "1–180", "0–90", "−90 to +90"], 1, "TABO."),
  ("Mixed astigmatism has:", ["Both meridians plus", "Both minus", "One plus and one minus meridian", "No cylinder"], 2, "Focal lines either side of retina.")]))

M.append(dict(n=3, slug='lens-materials-coatings-tints', title='Lens Materials, Coatings, Tints and UV Protection',
 crno='Ophthalmic lens materials, surface treatments, absorptive and protective lenses',
 k60=['Material choice balances thickness (index), weight (density), clarity (Abbe), impact resistance and cost.', 'Children, one-eyed patients, sports and safety: polycarbonate or Trivex.',
      'Anti-reflection coating: less glare and ghost images, better appearance; needs a hard coat underneath on plastics.', 'Blue-filter lenses: no proven benefit for eye strain, sleep or eye disease (Cochrane 2023): advise honestly.'],
 body='''
<h2 class="grad-section">Lens materials</h2>
''' + tb(['Material', 'Index', 'Abbe', 'Density (g/cm³)', 'Notes'], [['Crown glass', '1.523', '59', '2.54', 'Scratch resistant, heavy, shatters'], ['High-index glass', '1.6–1.9', '30–42', '2.6–4.0', 'Thin but heavy; rarely used now'], ['CR-39 (allyl diglycol carbonate)', '1.498', '58', '1.32', 'Standard plastic; good optics; needs hard coat'], ['Trivex', '1.53', '43–45', '1.11', 'Lightest; impact resistant; good optics; drill mounts'], ['Polycarbonate', '1.586', '30', '1.20', 'Very impact resistant; UV-blocking; chromatic aberration off-axis'], ['Mid-index plastics', '1.56', '35–38', '≈1.2', 'Budget thinning'], ['High-index plastics', '1.60, 1.67, 1.74', '42, 32, 33', '1.3–1.47', 'Thinner for higher powers; more reflection (always AR coat)']]) + '''
<h3>Choosing a material</h3>
<ul><li>Low powers: CR-39 or 1.56 is adequate.</li><li>Moderate to high minus: 1.60–1.67 reduces edge thickness; 1.74 for very high powers.</li><li>High plus: aspheric design plus 1.60–1.67; small frames help more than index.</li>
<li>Impact: polycarbonate or Trivex for children, sports, safety and anyone with one useful eye.</li><li>Rimless/drill mounts: Trivex or polycarbonate (less cracking).</li></ul>
<h2 class="grad-section">Surface treatments</h2>
<ul><li><b>Hard coat</b> (scratch resistance) on plastic lenses.</li><li><b>Anti-reflection (AR)</b>: multilayer coating using destructive interference (quarter-wavelength layers) reduces reflections from about 8% (two surfaces, n = 1.5) to under 1%. Benefits: less night glare, clearer appearance, less ghosting. Includes hydrophobic and oleophobic top coats.</li>
<li><b>Mirror coatings</b> for sunglasses; <b>anti-fog</b>; <b>anti-static</b>.</li><li>Care: microfibre and lens cleaner; avoid heat (car dashboards), solvents, and dry wiping of dusty lenses.</li></ul>
<h2 class="grad-section">Tints, filters and UV</h2>
<ul><li><b>UV</b>: aim to block UV to 400 nm. Polycarbonate, Trivex and high-index plastics absorb UV inherently; CR-39 needs a UV additive. UV exposure is linked to pterygium, cataract and lid cancers.</li>
<li><b>Sunglass categories</b> (ISO 12312-1): 0 (clear) to 4 (very dark). Category 4 is not suitable for driving.</li><li><b>Polarised lenses</b>: block horizontally polarised glare from water and roads; great for driving and fishing; may hide LCD displays.</li>
<li><b>Photochromic lenses</b>: darken with UV; less in cars (windscreen blocks UV) unless specific visible-light-activated versions; slower in heat to darken fully, slower in cold to clear.</li><li><b>Blue-filter lenses</b>: evidence does not show benefit for eye strain, sleep or macular health. Some patients prefer them; explain honestly.</li>
<li><b>Specialist tints</b>: amber/yellow for contrast in some low vision conditions; red-tinted contact lenses for achromatopsia; precision tints for some reading difficulties (limited evidence).</li></ul>
<h2 class="grad-section">Impact resistance and safety</h2>
<ul><li>Dress lenses must meet national impact standards (e.g. a drop-ball test in some countries).</li><li><b>Safety eyewear</b> standards (e.g. EN 166 in Europe, ANSI Z87.1 in the USA, IS 5983 in India) specify frames, lenses, side shields and markings.</li>
<li>Sports: polycarbonate lenses in sports frames meeting the relevant standard (e.g. ASTM F803 for racquet sports).</li></ul>
<p class="small">Go deeper: <a href="spectacle-lens-types-order-guide.html">spectacle lens types and order guide</a>.</p>
''',
 practice=[('Which lens materials are best for a 6-year-old?', 'Polycarbonate or Trivex for impact resistance.'),
  ('How does an AR coating work?', 'Thin layers cause destructive interference of reflected light, reducing reflections.'),
  ('Why do photochromic lenses darken less in cars?', 'Windscreens block most UV, which activates many photochromics.'),
  ('What is the downside of polycarbonate optically?', 'Low Abbe number: chromatic aberration (colour fringes) in the periphery.'),
  ('Which sunglass category is unsuitable for driving?', 'Category 4.')],
 test=[("The lightest common lens material is:", ["Glass", "Trivex", "1.74 plastic", "CR-39"], 1, "Density about 1.11."),
  ("Which material needs a UV additive to block UV fully?", ["Polycarbonate", "CR-39", "Trivex", "1.67"], 1, "Others absorb inherently."),
  ("Polarised lenses reduce glare from:", ["All light equally", "Horizontal reflecting surfaces", "UV only", "Screens"], 1, "Water, roads."),
  ("An AR coating mainly reduces:", ["Weight", "Reflections", "Scratches", "UV"], 1, "Interference."),
  ("High-index lenses without AR coating:", ["Reflect less", "Reflect more", "Reflect the same", "Never reflect"], 1, "Higher n, more reflection."),
  ("Current evidence on blue-filter lenses for eye strain shows:", ["Strong benefit", "No meaningful benefit", "Harm", "Cure of AMD"], 1, "Cochrane 2023."),
  ("Drill-mounted rimless lenses are best made in:", ["Glass", "CR-39 always", "Trivex or polycarbonate", "1.9 glass"], 2, "Less cracking."),
  ("Sunglass category 0 means:", ["Very dark", "Clear or very light", "Polarised", "Mirror"], 1, "ISO 12312-1.")]))

M.append(dict(n=4, slug='single-vision-design-high-powers-anisometropia', title='Lens Design, High Powers, Anisometropia and Thickness',
 crno='Ophthalmic lens design: best form, aspherics, high powers, aphakia, anisometropia, thickness and weight',
 k60=['Best-form (corrected curve) lenses choose base curves that reduce oblique astigmatism; aspherics allow flatter, thinner lenses with similar optics.',
      'Thickness depends on power, lens diameter (frame size and decentration) and index: small, well-centred frames help most.', 'Anisometropia: watch vertical prism at near, aniseikonia; options include contact lenses, slab-off, dissimilar segments, or matching base curves and thickness.',
      'High plus (aphakia, high hyperopia): lenticular or aspheric designs, small round frames, accurate vertex distance and centration.'],
 body='''
<h2 class="grad-section">Lens form</h2>
<ul><li><b>Base curve</b>: the front curve of most modern lenses, chosen from the manufacturer’s series for the power.</li><li><b>Best form</b>: curves chosen to minimise oblique astigmatism and power error away from the centre (Tscherning ellipse).</li>
<li><b>Aspheric surfaces</b> change curvature from centre to edge, letting lenses be flatter and thinner with good peripheral optics; especially useful for high plus.</li><li><b>Atoric / free-form</b> designs optimise each point of the lens for the prescription and fitting parameters (wrap, tilt, vertex).</li></ul>
<h2 class="grad-section">Thickness and weight</h2>
<ul><li>Sag formula (approximate): s = y² ÷ (2r), where y is half the lens diameter. Thickness rises with the square of the diameter: halving the effective diameter cuts sag by about four times.</li>
<li><b>Minimum blank size</b> (MBS) = effective diameter of frame + 2 × decentration per lens (+ about 2 mm for edging).</li><li>For minus lenses, the thickest edge is usually temporal when frame PD > patient PD; choose frames whose box centre distance is close to the PD.</li>
<li>Plus lenses: minimum edge thickness and knife-edge surfacing (lab calculates for the shape) reduce centre thickness.</li></ul>
<h2 class="grad-section">High minus</h2>
<ul><li>Index 1.67–1.74, AR coating, small rounded frame with thick rims to hide edges, polished or rolled edges, myodisc or lenticular designs for very high powers.</li><li>Eyes look smaller (minification); contact lenses or refractive surgery improve appearance and field.</li></ul>
<h2 class="grad-section">High plus and aphakia</h2>
<ul><li>Magnification (about 25–30% in aphakic spectacles), ring scotoma and “jack-in-the-box” effect, pincushion distortion, small field.</li><li>Dispense small round frames, precise centration (monocular PD and heights), short vertex distance with accurate BVD, aspheric or lenticular lenses.</li>
<li>Most aphakia today follows complicated surgery or childhood cataract; contact lenses or secondary IOLs are often preferred.</li></ul>
<h2 class="grad-section">Anisometropia</h2>
<ul><li>Problems: unequal magnification (aniseikonia), differential prism when looking away from optical centres, especially <b>vertical prism in downgaze when reading</b>.</li>
<li>Patients usually tolerate about 1–1.5Δ of vertical imbalance.</li></ul>
''' + tb(['Solution', 'How it works'], [['Single vision for each task', 'Reading through OCs avoids prism'], ['Lowered optical centres', 'Compromise between distance and near'], ['Slab-off (bicentric grinding)', 'Creates base-up prism in the reading area of the more minus (or least plus) lens, cancelling its extra base-down effect'], ['Reverse slab (moulded)', 'Adds base-down prism to the more plus lens'], ['Dissimilar bifocal segments', 'Different segment prism compensates'], ['Contact lenses', 'Move with the eye: no induced prism; less aniseikonia in axial anisometropia uncertain'], ['Iseikonic lens design', 'Match magnification using base curve and thickness']]) + '''
<p>Example: R −1.00, L −4.00, reading 10 mm below the optical centres. A minus lens below its centre gives base-down prism: R 1Δ base down, L 4Δ base down, an imbalance of 3Δ. A slab-off of 3Δ on the left (more minus) lens cancels it.</p>
<h2 class="grad-section">Tolerances (overview)</h2>
<p>Standards (e.g. ISO 21987 for mounted lenses, ISO 8980 series for uncut lenses) set tolerances for sphere, cylinder, axis, prism and centration, tightening for higher powers. Labs and practices apply their national standards; know the ones used where you work.</p>
<p class="small">Go deeper: <a href="spectacle-dispensing-reference.html">dispensing reference</a>, <a href="anisometropia-aniseikonia.html">anisometropia and aniseikonia</a>.</p>
''',
 practice=[('How do you reduce edge thickness for a −8.00 D patient?', 'High index (1.67–1.74), small frame with box centre close to PD, AR coating, rolled/polished edges, possibly lenticular.'),
  ('What is slab-off and which lens receives it?', 'Bicentric grinding that creates base-up prism in the reading area of the more minus (least plus) lens, cancelling the vertical imbalance.'),
  ('Why does halving lens diameter reduce sag so much?', 'Sag is proportional to the square of the semi-diameter.'),
  ('Name two problems of aphakic spectacles.', 'High magnification and ring scotoma (also distortion and jack-in-the-box effect).'),
  ('How much vertical imbalance is usually tolerated?', 'About 1–1.5Δ.')],
 test=[("Aspheric lenses mainly allow:", ["Higher power", "Flatter, thinner lenses with good peripheral optics", "UV blocking", "Tinting"], 1, "Especially plus."),
  ("Minimum blank size depends on effective diameter and:", ["Tint", "Decentration", "Coating", "Patient age"], 1, "MBS = ED + 2×dec + allowance."),
  ("Slab-off is applied to the:", ["More plus lens", "More minus (less plus) lens", "Both lenses", "Neither"], 1, "It adds base-up prism to that lens's reading area."),
  ("Reading 10 mm below OCs with R −1.00, L −4.00 gives vertical imbalance of:", ["1Δ", "3Δ", "5Δ", "0Δ"], 1, "Difference 3 D × 1 cm."),
  ("Aphakic spectacles magnify roughly:", ["5%", "25–30%", "100%", "0%"], 1, "High plus."),
  ("The ring scotoma occurs with:", ["High minus", "High plus lenses", "Plano", "Bifocals only"], 1, "Prismatic effect at edge."),
  ("For a high myope, choose frames with box centre distance:", ["Much larger than PD", "Close to the PD", "Irrelevant", "Smaller than half PD"], 1, "Less decentration."),
  ("Sag is proportional to:", ["Diameter", "Square of semi-diameter", "Index only", "Cylinder"], 1, "s = y²/2r.")]))

M.append(dict(n=5, slug='bifocals-progressives-occupational', title='Bifocals, Progressives and Occupational Lenses',
 crno='Multifocal lenses: types, segment heights, progressive designs, fitting and troubleshooting',
 k60=['Progressive fitting cross at the pupil centre in primary gaze with the frame adjusted; monocular PDs and heights are essential.',
      'Bifocal top usually at the lower lid margin (or slightly lower for distance-heavy users, higher for children with accommodative esotropia: bisecting the pupil).',
      'Image jump comes from prism at the segment top; reduced by D-segments with the optical centre near the top.', 'Office/occupational lenses give wider intermediate and near zones for screen and desk work.'],
 body='''
<h2 class="grad-section">Bifocals</h2>
''' + tb(['Type', 'Features'], [['D-segment (flat top) 25–35 mm', 'Most common; optical centre close to segment top, little image jump'], ['Round segment', 'Less visible; segment OC at its centre → more jump'], ['Executive (straight top)', 'Full-width near; for heavy near work; heavy; little jump'], ['Blended invisible', 'No visible line but blurred band'], ['Prism-controlled segments', 'Used to adjust near prism']]) + '''
<ul><li><b>Segment height:</b> top at lower lid margin for adults; at the lower pupil margin or bisecting the pupil for children with accommodative esotropia.</li><li><b>Segment inset</b> places near zone at near PD (usually 2–2.5 mm per eye nasal).</li>
<li><b>Image jump</b> = segment add (D) × distance from segment top to its OC (cm).</li><li><b>Trifocals</b> add an intermediate segment (often half the add).</li></ul>
<h2 class="grad-section">Progressive addition lenses (PALs)</h2>
<ul><li>Distance zone above the fitting cross, a corridor of increasing power, a near zone below, and peripheral zones of unwanted astigmatism.</li>
<li><b>Hard designs:</b> wider clear zones, steeper aberration gradients, shorter adaptation for some; <b>soft designs:</b> gradual periphery, easier peripheral vision.</li><li><b>Corridor length</b> selected by fitting height (short-corridor designs for shallow frames, typically minimum fitting height 14–18 mm per design).</li>
<li><b>Free-form/personalised</b> designs use wrap, pantoscopic tilt, BVD and reading distance.</li></ul>
<h3>Fitting progressives</h3>
<ol><li>Adjust the frame to the face first (tilt, wrap, nose pads, temples).</li><li>Patient at eye level, looking at your open eye (or into distance); mark the pupil centre on demo lens or use a centration device.</li>
<li>Record monocular PDs (pupillometer) and fitting heights from lowest point of the lens shape (boxing).</li><li>Check frame depth meets the design’s minimum fitting height.</li>
<li>On collection: verify the fitting cross position against pupils, check prism reference point, remove markings after confirming, teach use (move head not eyes, lower gaze for reading, nod to find the sweet spot).</li></ol>
<h3>Troubleshooting</h3>
''' + tb(['Complaint', 'Common cause', 'Fix'], [['Must tilt head back to read', 'Fitting cross set too low, or frame slipping down the nose', 'Adjust pads and temples; re-measure and refit if needed'], ['Distance blurry, chin down to see far', 'Fitting cross too high', 'Lower fitting height'], ['Narrow reading area', 'PD wrong, short corridor in deep frame, hard design not suited', 'Check monocular PDs; change design'], ['Swimming / distortion', 'New wearer, large add, wrong tilt or wrap', 'Adaptation advice; adjust frame; softer or personalised design'], ['Computer screen blurry', 'Intermediate zone too narrow', 'Office/occupational lens']]) + '''
<h2 class="grad-section">Occupational and office lenses</h2>
<ul><li><b>Near-variable / degressive</b> lenses: near power at the bottom with reduced power (e.g. −0.75 to −1.75 degression) upward for intermediate; for desk and screen work.</li>
<li><b>Room/office progressives</b>: intermediate and near with some room vision.</li><li>Special needs: double-D segments for overhead work (electricians, librarians); pilots, musicians (sheet music distance).</li></ul>
<p class="small">Go deeper: <a href="spectacle-non-tolerance-troubleshooting.html">spectacle non-tolerance troubleshooting</a>, <a href="spectacle-lens-types-order-guide.html">lens types</a>.</p>
''',
 practice=[('Where is the progressive fitting cross placed?', 'At the pupil centre in primary gaze with the frame adjusted on the face.'),
  ('Why do D-segments have little image jump?', 'Their optical centre is close to the segment top.'),
  ('A PAL wearer raises the chin to see far. Cause?', 'Fitting cross too high.'),
  ('What is a degressive lens?', 'A near-variable lens with near power at the bottom decreasing upward for intermediate tasks.'),
  ('Where is a bifocal segment set for a child with accommodative esotropia?', 'High: bisecting the pupil or at the lower pupil margin.')],
 test=[("Monocular PD is important for progressives because:", ["It is faster", "Faces are often asymmetric and corridors must align with each pupil", "It reduces cost", "It is not important"], 1, "Each corridor centred."),
  ("Image jump is greatest with:", ["D-segment", "Round segment", "Executive", "Single vision"], 1, "OC far from top."),
  ("A short-corridor progressive is chosen for:", ["Deep frames", "Shallow frames", "Children only", "Sunglasses"], 1, "Minimum fitting height."),
  ("Swimming effect in new progressives is mainly due to:", ["AR coating", "Peripheral unwanted astigmatism and adaptation", "Wrong tint", "Polycarbonate"], 1, "Adaptation and fitting."),
  ("For overhead work, a useful design is:", ["Single vision distance", "Double-D bifocal", "Executive", "Plano"], 1, "Segment at top too."),
  ("Before marking PAL heights you should first:", ["Order lenses", "Adjust the frame to the face", "Tint the lens", "Measure IOP"], 1, "Heights depend on fit."),
  ("Executive bifocals are best for:", ["Drivers", "Heavy near work needing wide near field", "Children", "Sport"], 1, "Full width."),
  ("Trifocal intermediate segment power is often:", ["Equal to add", "About half the add", "Zero", "Double the add"], 1, "Arm's length.")]))
