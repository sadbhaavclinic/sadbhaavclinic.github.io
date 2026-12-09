# Thirteen binocular vision, refraction and clinic-test simulators (BVSIM, js/bvsim.js; sources _dev/work/bv-*.js).
# Builds each page from cover-test-simulator.html, assembles js/bvsim.js, then adds sitemap, search index, dashboard entries,
# Simulators hub tiles (eye-simulators.html, edited in place) and "Practise it" pointers on the matching articles. Idempotent.
# Usage: python3 -I _dev/tools/build_bvsims.py <site>. Sidebar page counts are NOT bumped here (sitewide pass later).
import sys, os, re, json, html
os.chdir(sys.argv[1]); B = 'https://www.sadbhaavclinic.com/'
TPL = 'cover-test-simulator.html'; VER = 'bvsim.js?v=20261208'; DATE = '2026-12-08'
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
AUDL = {'P': ('for-pg-residents.html', 'PG residents'), 'O': ('for-practising-ophthalmologists.html', 'Practising ophthalmologists'),
        'T': ('optometry.html', 'Optometrists'), 'A': ('allied-eye-care.html', 'Allied eye-care staff')}
HUBN = {'pediatricophthalmology.html': 'Paediatric Ophthalmology', 'opticslectures.html': 'Optics &amp; Refraction', 'neurophthalmology.html': 'Neuro-Ophthalmology'}
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'

# assemble the script
W = '_dev/work/'
parts = ['bv-core.js'] + sorted(f for f in os.listdir(W) if f.startswith('bv-') and f.endswith('.js') and f not in ('bv-core.js', 'bv-tail.js')) + ['bv-tail.js']
js = '\n'.join(open(W + f, encoding='utf-8').read() for f in parts)
open('js/bvsim.js', 'w', encoding='utf-8').write(js); print('js/bvsim.js', len(js), 'bytes from', len(parts), 'parts')

def A(title, body, tips, limit):
    return {'title': title, 'body': body, 'tips': tips, 'limit': limit}

P = [
 dict(f='maddox-rod-maddox-wing-simulator.html', mod='maddox', aud='POTA', hub='pediatricophthalmology.html', crumb='Maddox Rod and Wing Simulator',
  h1='Maddox Rod, Double Maddox Rod and Maddox Wing Simulator: Measure Phorias and Cyclotorsion',
  title='Maddox Rod and Maddox Wing Simulator: Phorias and Torsion | RPC Rounds',
  desc='Read the red line of a Maddox rod and neutralise it with prisms, measure cyclotorsion with the double Maddox rod, and read the arrows of a Maddox wing at near. 8 patients, from convergence insufficiency to fourth nerve palsy.',
  key=['Maddox rod: the rods turn a spot light into a line at 90° to the rods. Horizontal rods give a vertical line, which tests horizontal deviations.',
       'Red line on the same side as the rod eye = uncrossed = eso; on the other side = crossed = exo.',
       'The rod eye’s line appears below the light when that eye is higher.',
       'Double Maddox rod: turn each rod until its line looks level; excyclotorsion over about 10° suggests a bilateral fourth nerve palsy.',
       'Maddox wing (33 cm): right eye sees the arrows, left eye the scales; reads horizontal and vertical phoria and cyclophoria.'],
  lead='The Maddox rod and the Maddox wing are quick, cheap phoria tests, but reading them depends on knowing which eye sees what. Set up each test, look at what the patient reports, neutralise it with a prism, then measure 8 patients whose deviation is hidden.',
  how=['<strong>Explore</strong> each tab first: set the patient’s phoria or torsion and watch how the report changes.',
       'In <strong>Practise</strong>, choose a patient. Use the Maddox rod at 6 m with the rods horizontal, then vertical; add prism until the line runs through the light.',
       'Read the Maddox wing at near, and turn the rods of the double Maddox rod where torsion is offered.',
       'Record your readings and choose the diagnosis.'],
  tech_h='Technique in brief', tech=['Full distance correction on; room dimly lit; spot light at 6 m.',
       'Rod over the right eye by convention; rods horizontal for horizontal deviations, vertical for vertical ones.',
       'Ask where the line is in relation to the light; add prism (base out for eso, base in for exo; base down over the higher eye) until the line passes through the light.',
       'For torsion, use a red and a white rod, separate the lines with a small vertical prism, and have the patient turn each rod until its line is level.',
       'At near, use the Maddox wing with the reading correction; keep the numbers in focus.'],
  mistakes=['Forgetting that the Maddox rod dissociates: it cannot tell a phoria from a tropia.', 'Mixing up the side of the line when the rod is over the left eye.',
            'Using a red rod in front of the dominant eye in torsion testing (the red rod can understate torsion in that eye; repeat with the colours swapped if in doubt).', 'Not controlling accommodation at near.'],
  cards=[{'f': 'Line on the same side as the rod eye', 'b': ['Uncrossed diplopia', 'Esodeviation: base out to neutralise']},
         {'f': 'Line below the light (rod over right eye)', 'b': ['Right hyperdeviation', 'Base down over the right eye']},
         {'f': 'Double Maddox rod over 10° excyclotorsion', 'b': ['Suggests bilateral fourth nerve palsy']},
         {'f': 'Maddox wing', 'b': ['33 cm; right eye sees arrows, left eye scales', 'White arrow: horizontal; red arrow: vertical and cyclophoria']}],
  src=['von Noorden GK, Campos EC. Binocular Vision and Ocular Motility. 6th ed. Mosby 2002',
       'Ansons AM, Davis H. Diagnosis and Management of Ocular Motility Disorders. 4th ed. Wiley-Blackwell 2014',
       'Scheiman M, Wick B. Clinical Management of Binocular Vision. 5th ed. Wolters Kluwer 2019'],
  related=[('orthoptic-tests-made-easy.html', 'Orthoptic tests made easy'), ('fusional-reserves-prism-bar-simulator.html', 'Fusional reserves simulator'), ('parks-three-step-test-simulator.html', 'Parks three-step test simulator'), ('cover-test-simulator.html', 'Cover test simulator')],
  analogy=A('Like a spirit level for the eyes', 'A builder’s spirit level shows a slope you cannot see by eye. The Maddox rod does the same for a phoria: it breaks fusion, so the hidden drift of the eyes shows up as a line that sits to one side of the light.',
            ['Know which eye has the rod before you read anything.', 'Same side = eso; other side = exo; lower line = higher eye.', 'Prism moves the line: stop when it passes through the light.'],
            'a spirit level reads one fixed slope; the eyes move, fuse and adapt, so a single reading can vary with fatigue and accommodation.'),
  ptr='Measure phorias with the Maddox rod and wing and torsion with the double Maddox rod, in 8 patients.',
  ptr_on=['orthoptic-tests-made-easy', 'orthoptics-m4-heterophoria-binocular-vision-anomalies', 'strabismus-measurement-reference', 'convergence-insufficiency-excess', 'orthoptics-m3-orthoptic-examination-techniques'],
  tile=('binocular', 'Maddox rod and wing', 'Phorias at distance and near; torsion'), reg=(['P', 'X'], ['V', 'A'])),
 dict(f='worth-four-dot-bagolini-simulator.html', mod='worth', aud='POTA', hub='pediatricophthalmology.html', crumb='Worth 4-Dot and Bagolini Simulator',
  h1='Worth Four-Dot and Bagolini Glasses Simulator: Fusion, Suppression, Diplopia and ARC',
  title='Worth 4-Dot and Bagolini Simulator: Fusion, Suppression, Diplopia | RPC Rounds',
  desc='See what the patient sees with the Worth four-dot test at near and distance and with Bagolini striated glasses: fusion, suppression, crossed and uncrossed diplopia, harmonious ARC and monofixation. Swap the goggles, then interpret 12 results.',
  key=['Red goggle over the right eye by convention: 4 lights fusion, 2 red = left suppression, 3 green = right suppression, 5 = diplopia.',
       'Five lights with red on the side of the red-lens eye = uncrossed = eso; on the other side = crossed = exo.',
       'Fusion at 33 cm but suppression at 6 m means a small central scotoma: monofixation.',
       'Four lights with a manifest squint = harmonious anomalous retinal correspondence.',
       'Bagolini: a gap in one streak near the light = central suppression scotoma; one streak missing = suppression.'],
  lead='The Worth four-dot test and Bagolini glasses answer one question: what does the brain do with the two eyes’ images? Change the patient’s binocular state and the test, swap the goggles, and then read 12 results.',
  how=['Choose a test (Worth 4-dot or Bagolini), a distance and which eye has the red lens.', 'Choose the patient’s binocular state and read what they report and what it means.',
       'Swap the red lens to the left eye and see how every reading flips.', 'Then do the 12-question drill.'],
  tech_h='Technique in brief', tech=['Explain the test before the goggles go on; test with the patient’s glasses (goggles over them).',
       'Red over the right eye unless your unit uses another convention; write down which eye had red.',
       'Worth: ask how many lights and what colours, at 33 cm and at 6 m.', 'Bagolini: room lights on, spot light at 33 cm and 6 m; ask the patient to draw what they see.',
       'Do a cover test first, so you know whether the eyes are straight when you interpret fusion.'],
  mistakes=['Interpreting 4 lights as normal fusion without a cover test (harmonious ARC).', 'Not recording which eye had the red lens.', 'Testing only at near and missing monofixation.', 'Leading the patient with "Do you see four?"'],
  cards=[{'f': 'Worth: 2 red lights (red over right)', 'b': ['Left eye suppressed']}, {'f': 'Worth: 5 lights, red on the right (red over right)', 'b': ['Uncrossed diplopia', 'Esodeviation']},
         {'f': '4 lights at near, 2 red at distance', 'b': ['Central suppression scotoma', 'Monofixation (microtropia)']}, {'f': 'Bagolini: gap in one streak', 'b': ['Small central suppression scotoma in that eye']}],
  src=['Worth C. Squint: Its Causes, Pathology and Treatment. 1903 (original description)', 'Bagolini B. Tests for sensorial anomalies in strabismus. 1958',
       'von Noorden GK, Campos EC. Binocular Vision and Ocular Motility. 6th ed. Mosby 2002', 'Parks MM. The monofixation syndrome. Trans Am Ophthalmol Soc 1969'],
  related=[('orthoptic-tests-made-easy.html', 'Orthoptic tests made easy'), ('stereopsis-test-simulator-titmus-tno-lang.html', 'Stereopsis test simulator'), ('synoptophore-simulator.html', 'Synoptophore simulator'), ('amblyopia.html', 'Amblyopia')],
  analogy=A('Like two cameras feeding one screen', 'Think of each eye as a camera and the brain as the editor. With red and green filters you can tell which camera’s picture reached the screen: both overlapping (fusion), one only (suppression), or two pictures side by side (diplopia).',
            ['Count the lights, then ask their colours.', 'Check which eye has the red filter before you interpret.', 'Repeat at distance: small central scotomas only show there.'],
            'a camera does not adapt, but the brain can shift its correspondence (ARC), so the test can look normal with a squint.'),
  ptr='See the patient’s view with Worth four-dot and Bagolini glasses and read 12 results.',
  ptr_on=['orthoptic-tests-made-easy', 'orthoptics-m2-visual-development-amblyopia', 'orthoptics-m3-orthoptic-examination-techniques', 'amblyopia'],
  tile=('binocular', 'Worth 4-dot and Bagolini', 'Fusion, suppression, diplopia, ARC'), reg=(['P'], ['V', 'A'])),
 dict(f='stereopsis-test-simulator-titmus-tno-lang.html', mod='stereo', aud='POTA', hub='pediatricophthalmology.html', crumb='Stereopsis Test Simulator',
  h1='Stereopsis Test Simulator: Titmus Fly, TNO and Lang Stereotests, Scoring and Pitfalls',
  title='Stereopsis Test Simulator: Titmus, TNO and Lang Scoring | RPC Rounds',
  desc='Test stereopsis on 7 patients with the Titmus fly, animals and circles, the TNO random-dot test and Lang I and II: record the threshold in seconds of arc, catch monocular clues, see how distance changes the values and try a random-dot stereogram.',
  key=['Titmus fly about 3000″; animals 400–100″; circles 800–40″ at 40 cm.', 'TNO and Lang are random-dot tests: no monocular clues, so a pass is strong evidence of binocular vision.',
       'The first Titmus circles can be picked out with one eye: confirm with the book upside down or a random-dot test.', 'Normal adult stereoacuity is about 40–60″; children reach it at about 7–9 years.',
       'Holding the book twice as far away halves every disparity value.'],
  lead='Stereotests are quick, but the score is only as good as your checks. Show each plate, listen to the answer, record the finest level the patient gets right consistently, and learn to catch the child who reads the circles with one eye.',
  how=['<strong>Explore</strong> the plates and change the test distance to see how the values change.', 'Try the <strong>random-dot demo</strong>: either image alone shows nothing.',
       'In <strong>Practise</strong>, show the targets in order, use the upside-down check, record the finest level and choose the interpretation.'],
  tech_h='Technique in brief', tech=['Good light; glasses on (polarised or red-green goggles over them where needed); book at 40 cm, square to the line of sight.',
       'Start with the coarsest target and work down; stop after two wrong answers in a row.', 'Ask the patient to point or name, without leading.',
       'For Titmus circles, check suspicious answers: turn the book upside down (a true stereo response reverses) or repeat with a random-dot test.', 'Record the test, the distance and the finest level (for example "Titmus 100″ at 40 cm").'],
  mistakes=['Accepting the first Titmus circles without a monocular-clue check.', 'Testing at a distance other than the one the values are for.', 'Tilting the book (polarised tests lose the effect).', 'Calling a toddler’s failure abnormal without retesting.'],
  cards=[{'f': 'Titmus circle 9', 'b': ['40″ at 40 cm']}, {'f': 'Random-dot tests', 'b': ['TNO, Lang, Randot', 'No monocular clues']},
         {'f': 'Gross stereo only with a small squint', 'b': ['Typical of monofixation syndrome']}, {'f': 'Lang II star', 'b': ['Visible with one eye: a control, not proof of stereo']}],
  src=['Fawcett SL, Birch EE. Validity of the Titmus and Randot circles tasks in children with known binocular vision disorders. J AAPOS 2003',
       'Lang J. A new stereotest. J Pediatr Ophthalmol Strabismus 1983', 'Walraven J. TNO Test for Stereoscopic Vision: instruction manual (Lameris Ootech)',
       'Birch EE et al. Stereoacuity development for crossed and uncrossed disparities in human infants. Vision Res 1982'],
  related=[('orthoptic-tests-made-easy.html', 'Orthoptic tests made easy'), ('worth-four-dot-bagolini-simulator.html', 'Worth 4-dot and Bagolini simulator'), ('amblyopia.html', 'Amblyopia'), ('paediatric-optometry.html', 'Paediatric optometry')],
  analogy=A('Like the two cameras of a 3D film', 'A 3D film is shot with two cameras a little apart; glasses send each picture to one eye and the brain turns the small difference into depth. Stereotests do the same with tiny printed shifts, measured in seconds of arc.',
            ['Coarse to fine, like zooming in.', 'Two misses in a row: stop.', 'Doubt a result? Use a random-dot plate.'],
            'a 3D film has plenty of other depth clues; a good stereotest removes them, which is why random-dot plates are the most honest.'),
  ptr='Score Titmus, TNO and Lang stereotests on 7 patients, and catch monocular clues.',
  ptr_on=['orthoptic-tests-made-easy', 'orthoptics-m2-visual-development-amblyopia', 'paediatric-optometry'],
  tile=('binocular', 'Stereopsis tests', 'Titmus, TNO, Lang: score and check'), reg=(['P'], ['V', 'A'])),
 dict(f='synoptophore-simulator.html', mod='synopt', aud='POTA', hub='pediatricophthalmology.html', crumb='Synoptophore Simulator',
  h1='Synoptophore Simulator: Objective and Subjective Angles, Retinal Correspondence and Grades of Binocular Vision',
  title='Synoptophore Simulator: Angles, ARC and Grades of BSV | RPC Rounds',
  desc='Flash the lights to find the objective angle, put the lion in the cage for the subjective angle, decide NRC, harmonious or unharmonious ARC, and test simultaneous perception, fusion range and stereopsis on 6 patients.',
  key=['Objective angle: move the tube until alternate flashing causes no eye movement.', 'Subjective angle: where the patient puts the lion in the cage.',
       'Objective = subjective: NRC. Subjective 0 with a squint: harmonious ARC. In between: unharmonious ARC. Difference = angle of anomaly.',
       'Grades (Worth): 1 simultaneous perception, 2 fusion (with a range), 3 stereopsis.', 'The scale reads in degrees: 1° ≈ 1.75Δ.'],
  lead='The synoptophore measures the squint and shows how the brain is using the two eyes. Flash the lights, move the tube, change the slides, and work through 6 patients from normal to dense suppression.',
  how=['<strong>Explore</strong>: flash the lights and move the right tube until the eye stops moving (objective angle).', 'Use the lion and cage slides to find the subjective angle, then the fusion and stereo slides.',
       'In <strong>Practise</strong>, measure both angles, decide the correspondence and the highest grade, and check.'],
  tech_h='Technique in brief', tech=['Adjust the interpupillary distance and the chin rest; the eyes look through +6.50 D lenses so the slides are at optical infinity.',
       'Objective angle: alternate the lights and move the tube until neither eye moves.', 'Subjective angle: ask the patient to move the arm until the lion is in the cage.',
       'Fusion: superimpose the fusion pair, check both control marks, then converge and diverge the tubes to measure the range.', 'Stereopsis: use stereo slides; then check torsion and the nine gaze positions if needed.'],
  mistakes=['Calling a response NRC without comparing the objective angle.', 'Missing suppression (one picture vanishes near the objective angle).', 'Moving the tubes too fast when measuring the fusion range.', 'Forgetting the degree-to-prism conversion.'],
  cards=[{'f': 'Objective = subjective angle', 'b': ['Normal retinal correspondence']}, {'f': 'Subjective 0, objective 12°', 'b': ['Harmonious ARC', 'Angle of anomaly 12°']},
         {'f': 'Lion jumps across the cage', 'b': ['Suppression or no superimposition']}, {'f': 'Grades of BSV', 'b': ['1 SP, 2 fusion, 3 stereopsis']}],
  src=['Ansons AM, Davis H. Diagnosis and Management of Ocular Motility Disorders. 4th ed. Wiley-Blackwell 2014', 'von Noorden GK, Campos EC. Binocular Vision and Ocular Motility. 6th ed. Mosby 2002', 'Clement Clarke / Haag-Streit synoptophore user information'],
  related=[('orthoptic-tests-made-easy.html', 'Orthoptic tests made easy'), ('worth-four-dot-bagolini-simulator.html', 'Worth 4-dot and Bagolini simulator'), ('orthoptics-m5-concomitant-strabismus.html', 'Concomitant strabismus (orthoptics module 5)'), ('cover-test-simulator.html', 'Cover test simulator')],
  analogy=A('Like aligning two projectors', 'Imagine two projectors, one per eye, throwing pictures onto one screen. You move one projector until the eye stops hunting (objective angle); the patient moves it until the pictures overlap for them (subjective angle). If those two settings differ, the brain has rewired where it expects the pictures.',
            ['Find the objective angle first.', 'Then let the patient set the subjective angle.', 'Compare the two before you call the correspondence.'],
            'real eyes and brains change with fatigue and attention; a single sitting is a snapshot.'),
  ptr='Find the objective and subjective angles, decide the correspondence and grade binocular vision in 6 patients.',
  ptr_on=['orthoptic-tests-made-easy', 'orthoptics-m3-orthoptic-examination-techniques', 'orthoptics-m5-concomitant-strabismus', 'orthoptics-m9-strabismus-surgery-botulinum-prisms'],
  tile=('binocular', 'Synoptophore', 'Objective and subjective angle, ARC, grades'), reg=(['P'], ['V', 'A'])),
 dict(f='parks-three-step-test-simulator.html', mod='parks', aud='POTA', hub='neurophthalmology.html', crumb='Parks Three-Step Test Simulator',
  h1='Parks Three-Step Test Simulator: Find the Paretic Vertical Muscle Step by Step',
  title='Parks Three-Step Test Simulator: Which Vertical Muscle Is Weak? | RPC Rounds',
  desc='Measure the hypertropia straight ahead, in left and right gaze and with head tilt, rule out muscles as you go and find which of the 8 cyclovertical muscles is paretic. Explore every palsy, then diagnose hidden ones.',
  key=['Step 1: which eye is higher? Four muscles remain.', 'Step 2: worse in right or left gaze? Two remain.', 'Step 3: worse on right or left head tilt (Bielschowsky)? One remains.',
       'Right superior oblique palsy: right hyper, worse looking left and with the head tilted to the right.', 'The test assumes one paretic muscle: skew deviation, restriction (thyroid) and myasthenia can fool it.'],
  lead='The three-step test turns a confusing vertical diplopia into one muscle. Measure the patient in each position, rule muscles out step by step, then check your shortlist.',
  how=['<strong>Explore</strong> any of the 8 palsies with the answer shown.', 'In <strong>Practise</strong>, measure straight ahead, in left and right gaze, and with the head tilted to each shoulder.',
       'Tap a muscle to rule it out after each step; up and down gaze give a fourth check.', 'Press <em>Check my shortlist</em>.'],
  tech_h='Technique in brief', tech=['Measure with the alternate prism cover test (or Maddox rod) in each position, with glasses on.',
       'Step 1 in the primary position; step 2 in right and left gaze; step 3 with the head tilted about 45° to each shoulder.', 'Add up and down gaze and torsion (double Maddox rod) to confirm.',
       'Do the upright-supine test when skew deviation is possible: a vertical deviation that falls by half or more lying down suggests skew.', 'Image the brain when the history or other signs suggest a central cause.'],
  mistakes=['Forgetting that it fails with more than one weak muscle.', 'Mixing up the patient’s right and your right.', 'Not measuring the tilts carefully (the difference can be small).', 'Missing a restrictive cause: do forced ductions when in doubt.'],
  cards=[{'f': 'Right hyper, worse left gaze, worse right tilt', 'b': ['Right superior oblique (fourth nerve)']}, {'f': 'Right hyper, worse right gaze, worse left tilt', 'b': ['Right inferior rectus']},
         {'f': 'Left hyper, worse right gaze, worse left tilt', 'b': ['Left superior oblique']}, {'f': 'Upright-supine test', 'b': ['Deviation halves lying down: think of skew']}],
  src=['Parks MM. Isolated cyclovertical muscle palsy. Arch Ophthalmol 1958', 'Bielschowsky A. Lectures on motor anomalies of the eyes. Am J Ophthalmol 1935',
       'Wong AMF. Understanding skew deviation and a new clinical test to differentiate it from trochlear nerve palsy. J AAPOS 2010'],
  related=[('strabismus-motility-syndromes-simulator.html', 'Strabismus and motility simulator'), ('hess-chart-practice-interpretation.html', 'Hess chart practice'), ('maddox-rod-maddox-wing-simulator.html', 'Maddox rod and wing simulator'), ('cnpalsies.html', 'Cranial nerve palsies')],
  analogy=A('Like a game of twenty questions', 'Eight suspects, three yes-or-no questions. Each step halves the list: which eye is higher, which side gaze makes it worse, which head tilt makes it worse. The last name standing is the weak muscle.',
            ['Write down the answer to each step before the next.', 'Cross out muscles as you go.', 'Confirm with up/down gaze and torsion.'],
            'twenty questions assumes one answer; with two weak muscles, restriction or skew, the steps can point to the wrong one.'),
  ptr='Do the three steps yourself and find the paretic vertical muscle, with all 8 palsies to practise.',
  ptr_on=['orthoptics-m6-paralytic-strabismus-nerve-palsies', 'cnpalsies', 'diplopia-approach', 'hess-chart-practice-interpretation', 'strabismus-motility-syndromes-simulator'],
  tile=('binocular', 'Parks three-step test', 'Find the weak vertical muscle'), reg=(['P', 'N'], ['V', 'A'])),
 dict(f='duochrome-test-simulator.html', mod='duochrome', aud='POTA', hub='opticslectures.html', crumb='Duochrome Test Simulator',
  h1='Duochrome Test Simulator: Red-Green End Point, Accommodation and Over-Minus',
  title='Duochrome Test Simulator: Red-Green End Point Practice | RPC Rounds',
  desc='Change the trial lens and watch the red and green halves sharpen and blur: find the duochrome end point on 6 patients, see how a young patient’s accommodation hides over-minus, and why the test still works in colour deficiency.',
  key=['RAM GAP: Red clearer, Add Minus; Green clearer, Add Plus.', 'Approach from the red (slightly fogged) side and stop at the first "same", or the last lens with red slightly clearer.',
       'Young patients can accommodate away over-minus, so "same" does not prove you are right.', 'It depends on wavelength, not colour naming: it works in red-green colour deficiency.', 'With poor acuity (about 6/18 or worse) it becomes blunt.'],
  lead='The duochrome uses the eye’s own chromatic aberration to fine-tune the sphere. Change the lens and watch the two halves, then find the end point on 6 patients whose correct sphere is hidden.',
  how=['<strong>Explore</strong>: change the lens, the patient’s age and acuity, and watch which side sharpens.', 'In <strong>Practise</strong>, start from the fogged lens and move in 0.25 D steps using the patient’s answers.', 'Press <em>This is my end point</em>.'],
  tech_h='Technique in brief', tech=['Do it monocularly after the best sphere, with the other eye occluded (or binocularly with dissociation).', 'Start slightly fogged so the red side is clearer.',
       'Ask "Are the letters clearer on the red, the green, or the same?"', 'Reduce plus (add minus) in 0.25 D steps until equal; if it flips to green, go back one step.', 'Use the black rings or letters on both halves, not the colours themselves.'],
  mistakes=['Starting from the green side in a young patient (accommodation follows you into over-minus).', 'Chasing small differences in a patient with poor acuity.', 'Asking "Which colour is brighter?" instead of "Which letters are clearer?"', 'Forgetting that the test can be done binocularly only with dissociation.'],
  cards=[{'f': 'Red clearer', 'b': ['Add minus (or reduce plus)']}, {'f': 'Green clearer', 'b': ['Add plus (or reduce minus)']}, {'f': 'Colour-deficient patient', 'b': ['Test still valid: ask about left and right']}, {'f': 'Why start from red?', 'b': ['Relaxes accommodation; avoids over-minus']}],
  src=['Elliott DB. Clinical Procedures in Primary Eye Care. 5th ed. Elsevier 2020', 'Rabbetts RB. Bennett and Rabbetts’ Clinical Visual Optics. 4th ed. Butterworth-Heinemann 2007', 'Benjamin WJ. Borish’s Clinical Refraction. 2nd ed. Butterworth-Heinemann 2006'],
  related=[('duochrome-test.html', 'Duochrome test explained'), ('jackson-cross-cylinder-simulator.html', 'Jackson cross-cylinder simulator'), ('subjective-refraction-binocular-balance-simulator.html', 'Subjective refraction simulator'), ('retinoscopy-simulator-practice.html', 'Retinoscopy simulator')],
  analogy=A('Like focusing a projector on a wall', 'Red and green light come to a focus at slightly different depths, like two projectors focused a little in front of and behind the wall. When the wall sits halfway between, both look equally sharp: that is the end point.',
            ['Start with red sharper.', 'Step in 0.25 D at a time.', 'Stop at equal, or red just ahead.'], 'a projector does not refocus itself; a young eye does, which is why the direction you approach from matters.'),
  ptr='Find the duochrome end point yourself on 6 patients, including over-minus hidden by accommodation.',
  ptr_on=['duochrome-test', 'subjective-refraction-routine'],
  tile=('refraction', 'Duochrome test', 'Red-green end point, accommodation'), reg=(['X'], ['V', 'A'])),
 dict(f='jackson-cross-cylinder-simulator.html', mod='jcc', aud='POTA', hub='opticslectures.html', crumb='Jackson Cross-Cylinder Simulator',
  h1='Jackson Cross-Cylinder Simulator: Refine the Cylinder Axis, then the Power',
  title='Jackson Cross-Cylinder Simulator: Axis and Power Refinement | RPC Rounds',
  desc='Flip the cross-cylinder and listen to "one or two": refine the axis by following the red dots, refine the power while keeping the spherical equivalent, and find hidden cylinder on 6 patients.',
  key=['Axis first: the handle on the axis straddles it; turn the axis towards the red dots (minus axis) of the better position.',
       'Power next: red dots on the axis better = add −0.25 D; white dots better = reduce the cylinder.', 'Keep the spherical equivalent: +0.25 D sphere for every −0.50 D of cylinder added.',
       'Turn the axis in bigger steps for small cylinders, smaller steps for large ones.', 'No cylinder in the frame? Check for one at 90/180 and 45/135.'],
  lead='The cross-cylinder is the most precise part of subjective refraction and the easiest to get lost in. Flip it, listen to the answer and follow the rules, with a target that blurs exactly as a real patient’s would.',
  how=['<strong>Explore</strong>: the true prescription is shown, so you can see why each answer comes out as it does.', 'In <strong>Practise</strong>, start from the lens in the trial frame.',
       'Choose the axis check, compare positions 1 and 2, and turn the axis towards the red dots of the better one; repeat until equal.', 'Switch to the power check and adjust the cylinder (keep the spherical equivalent), then submit.'],
  tech_h='Technique in brief', tech=['Best sphere first, with the round letters one or two lines above the best acuity.', 'Use ±0.25 D for good acuity and ±0.50 D when acuity is poor.',
       'Axis: handle on the axis; "Which is clearer, one or two?"; move the axis towards the red dots of the better position; bracket until equal.', 'Power: red or white dots on the axis; adjust the cylinder; keep the spherical equivalent.',
       'Recheck the sphere at the end.'],
  mistakes=['Refining the power before the axis.', 'Forgetting to keep the spherical equivalent.', 'Flipping too slowly (the patient forgets the first view).', 'Accepting "same" in a patient who cannot see the difference at all (use ±0.50).'],
  cards=[{'f': 'Axis rule (minus cylinder)', 'b': ['Turn towards the red dots of the better position']}, {'f': 'Power: red dots better', 'b': ['Add −0.25 D cylinder', 'Add +0.25 D sphere every −0.50 D']},
         {'f': 'Power: white dots better', 'b': ['Reduce the cylinder']}, {'f': 'Searching for hidden cylinder', 'b': ['Check at 90/180 and 45/135']}],
  src=['Jackson E. A trial set of small lenses and a modified trial frame. Ophthalmic Record 1907', 'Elliott DB. Clinical Procedures in Primary Eye Care. 5th ed. Elsevier 2020', 'Thibos LN, Wheeler W, Horner D. Power vectors: an application of Fourier analysis to the description and statistical analysis of refractive error. Optom Vis Sci 1997'],
  related=[('jackson-cross-cylinder.html', 'Jackson cross-cylinder explained'), ('duochrome-test-simulator.html', 'Duochrome simulator'), ('subjective-refraction-binocular-balance-simulator.html', 'Subjective refraction simulator'), ('spectacle-transposition-tool.html', 'Spectacle transposition tool')],
  analogy=A('Like tuning an old radio', 'You turn the dial a little one way, then the other, and keep the side where the voice is clearer, until both sides sound the same. Axis first (which station), then volume (how much cylinder).',
            ['Small turns, then compare.', 'Follow the better side (the red dots).', 'Equal both ways: you are on the station.'], 'a radio has one dial; the cross-cylinder has two, and changing the power also shifts the sphere unless you compensate.'),
  ptr='Refine axis and power with the cross-cylinder yourself on 6 patients, including hidden cylinder.',
  ptr_on=['jackson-cross-cylinder', 'subjective-refraction-routine'],
  tile=('refraction', 'Jackson cross-cylinder', 'Axis, then power, one or two'), reg=(['X'], ['V', 'A'])),
 dict(f='subjective-refraction-binocular-balance-simulator.html', mod='subjective', aud='POTA', hub='opticslectures.html', crumb='Subjective Refraction Simulator',
  h1='Subjective Refraction Simulator: Fogging, Best Sphere and Binocular Balance',
  title='Subjective Refraction Simulator: Best Sphere and Binocular Balance | RPC Rounds',
  desc='Fog each eye and find the most plus for the best line on a chart that blurs like a real patient’s, then balance the two eyes with prism dissociation and finish binocularly. 4 patients, including a latent hyperope and an unbalanced result.',
  key=['Fog first, then reduce plus in 0.25 D steps: stop at the most plus (least minus) for the best line.', 'Extra minus that only makes the letters smaller and blacker is over-minus.',
       'Balance: 3Δ base down right, 3Δ base up left, +0.75 D fog on both; add +0.25 D to the clearer eye until equal.', 'Finish binocularly: binocular vision usually allows a little more plus.', 'If the eyes never balance, leave the dominant eye slightly clearer.'],
  lead='A good refraction is mostly about not over-minusing. Fog each eye, find the best sphere, balance the two eyes and finish binocularly, on 4 patients whose prescription is hidden. Use the cross-cylinder and duochrome simulators for the steps in between.',
  how=['Choose a patient. Stage 1 and 2: set each eye’s lens, fogged first, then reduce plus until the line stops improving.', 'Stage 3: switch the fog on, compare the two charts and add +0.25 D to the clearer eye until they are equal.',
       'Stage 4: remove the fog and reduce plus equally in both eyes to the best binocular line.', 'Submit the final prescription.'],
  tech_h='Routine in brief', tech=['Start from retinoscopy or autorefraction; occlude the left eye.', 'Fog (+0.75 to +1.00 D), then reduce plus 0.25 D at a time to the best line (MPMVA).',
       'Refine the cylinder with the cross-cylinder; check the sphere with the duochrome or ±0.25 D.', 'Repeat for the left eye; balance with prism dissociation (or alternate occlusion).', 'Finish binocularly, then check the near add.'],
  mistakes=['Giving minus that only makes letters smaller and darker.', 'Skipping the fog in young hyperopes.', 'Balancing without fogging (accommodation interferes).', 'Forcing a balance when one eye has poorer acuity.'],
  cards=[{'f': 'MPMVA', 'b': ['Maximum plus to maximum visual acuity']}, {'f': 'Balance by prism dissociation', 'b': ['3Δ BD right, 3Δ BU left', '+0.75 D fog both; equalise with +0.25 D']},
         {'f': 'Binocular finish', 'b': ['Remove fog; reduce plus equally to best vision']}, {'f': 'Eyes will not balance', 'b': ['Leave the dominant eye slightly clearer']}],
  src=['Elliott DB. Clinical Procedures in Primary Eye Care. 5th ed. Elsevier 2020', 'Benjamin WJ. Borish’s Clinical Refraction. 2nd ed. Butterworth-Heinemann 2006', 'Rabbetts RB. Bennett and Rabbetts’ Clinical Visual Optics. 4th ed. 2007'],
  related=[('subjective-refraction-routine.html', 'Subjective refraction step by step'), ('jackson-cross-cylinder-simulator.html', 'Jackson cross-cylinder simulator'), ('duochrome-test-simulator.html', 'Duochrome simulator'), ('retinoscopy-simulator-practice.html', 'Retinoscopy simulator')],
  analogy=A('Like setting two headlights', 'Each headlight is aimed on its own first, then both are checked together on the same wall so that neither is brighter or higher than the other. Refraction works the same: each eye alone, then the pair balanced.',
            ['Each eye: most plus for the best line.', 'Then balance with both fogged.', 'Finish with both eyes open.'], 'headlights do not focus themselves; eyes accommodate, so plus first and fog are what keep the result honest.'),
  ptr='Fog, find the best sphere and balance both eyes yourself on 4 patients.',
  ptr_on=['subjective-refraction-routine'],
  tile=('refraction', 'Subjective refraction', 'Fog, best sphere, binocular balance'), reg=(['X'], ['V', 'A'])),
 dict(f='prism-simulator-prescribing-decentration.html', mod='prism', aud='POTA', hub='opticslectures.html', crumb='Prism Simulator',
  h1='Prism Simulator: Base Direction, Prescribing for Diplopia, Splitting and Decentration',
  title='Prism Simulator: Base Direction, Diplopia and Decentration | RPC Rounds',
  desc='See which way a prism moves the image, join a patient’s double images with prisms in front of each eye and write the prescription, and decentre plus and minus lenses to make the prism you want. Plus an 8-question drill.',
  key=['The image moves towards the apex; the eye turns towards the apex.', 'Eso: base out. Exo: base in. Hyper: base down over the higher eye or base up over the lower eye.',
       'Split the prism equally between the eyes; over about 8–10Δ per lens, think of Fresnel prisms.', 'Plus lens: base towards the optical centre. Minus lens: base away from it.', 'Prentice: prism (Δ) = power (D) × decentration (cm).'],
  lead='Prisms are simple in theory and easy to get backwards in practice. Move the base and watch the image, join a patient’s double images and write the prescription, then make prism by decentring a lens.',
  how=['<strong>What a prism does</strong>: choose a base direction, power and distance.', '<strong>Join the double images</strong>: add prism over each eye until the patient sees one light; read the prescription and the tips on splitting.',
       '<strong>Decentration</strong>: move the optical centre until the pupil looks through the prism asked for.', 'Finish with the <strong>quick drill</strong>.'],
  tech_h='Prescribing in brief', tech=['Measure the deviation with the prism cover test, in the position of use (distance, near, down-gaze).', 'For vertical deviations, prescribe close to the full amount; for horizontal ones, the least prism that gives comfortable single vision.',
       'Try the prism in a trial frame or as a Fresnel before ordering glasses.', 'Split it between the eyes; write the base for each eye.', 'Check the finished glasses on a focimeter.'],
  mistakes=['Writing the base the wrong way round.', 'Putting base up on both eyes (they cancel).', 'Prescribing the full horizontal angle and causing adaptation (prism creep).', 'Forgetting unwanted prism from a wrong PD in high powers.'],
  cards=[{'f': 'Eso', 'b': ['Base out']}, {'f': 'Right hypertropia', 'b': ['Base down right and/or base up left']}, {'f': 'Plus lens decentred in', 'b': ['Base in']}, {'f': 'Minus lens decentred out', 'b': ['Base in']}],
  src=['Tunnacliffe AH. Introduction to Visual Optics. ABDO', 'Jalie M. Ophthalmic Lenses and Dispensing. 3rd ed. Butterworth-Heinemann 2008', 'Ansons AM, Davis H. Diagnosis and Management of Ocular Motility Disorders. 4th ed. 2014'],
  related=[('prisms-in-practice.html', 'Prisms in practice'), ('refraction-calculators.html#prism', 'Prentice calculator'), ('focimeter-lensometer-simulator.html', 'Focimeter simulator'), ('cover-test-simulator.html', 'Cover test simulator')],
  analogy=A('Like a periscope that shifts the view', 'A prism is a small sideways periscope: it shows the world shifted towards its thin edge. Put the thick edge (base) on the side where the eye is turned, and the shifted view meets the turned eye halfway.',
            ['Apex follows the eye.', 'Split between the eyes.', 'Decentring a lens makes the same shift.'], 'a periscope does not blur or tint; strong prisms add colour fringes and distortion, which limits how much you can give.'),
  ptr='See the base direction, join double images with prisms and practise decentration in a hands-on simulator.',
  ptr_on=['prisms-in-practice', 'refraction-calculators', 'orthoptics-m9-strabismus-surgery-botulinum-prisms'],
  tile=('refraction', 'Prisms', 'Base direction, diplopia, decentration'), reg=(['X'], ['V', 'A'])),
 dict(f='npa-npc-accommodation-simulator.html', mod='accom', aud='POTA', hub='opticslectures.html', crumb='NPA and NPC Simulator',
  h1='NPA, NPC and Accommodation Simulator: Push-Up, RAF Rule and Minus Lens Methods',
  title='NPA and NPC Simulator: Accommodation and Convergence Testing | RPC Rounds',
  desc='Move the target along an RAF rule until the print blurs or the target doubles: record the near point of accommodation, NPC break and recovery, compare with Hofstetter norms, and diagnose 5 patients from presbyopia to post-concussion.',
  key=['Amplitude (D) = 100 ÷ NPA (cm), with the distance correction on.', 'Hofstetter: minimum 15 − 0.25 × age; average 18.5 − 0.3 × age; maximum 25 − 0.4 × age.',
       'NPC break further than about 6–10 cm is receded; 5 cm or more is abnormal in concussion screening.', 'Record recovery as well as break.', 'Push-up overestimates the amplitude by about 1–2 D; the minus-lens method reads lower.'],
  lead='Near point testing takes a minute and catches presbyopia, accommodative insufficiency and convergence insufficiency. Move the target, record what the patient reports and compare with the norms.',
  how=['<strong>Explore</strong>: move the target in for NPA (one eye) or NPC (both eyes), and out again for the recovery.', 'In <strong>Practise</strong>, record NPA, NPC break and recovery, then choose the diagnosis.', 'Try the <strong>minus lens method</strong> at 40 cm.'],
  tech_h='Technique in brief', tech=['Distance correction on; good light; a small accommodative target (N5 or a single column of letters).', 'NPA: one eye covered; move the target slowly towards the eye until the first sustained blur.',
       'NPC: both eyes; move in until doubling (or one eye drifts out); then out until single (recovery).', 'Repeat NPC 3–5 times for fatigue in suspected convergence insufficiency.', 'Compare with age norms.'],
  mistakes=['Testing without the distance correction.', 'Moving the target too fast.', 'Not watching the eyes (a patient may suppress instead of reporting doubling).', 'Forgetting to record recovery.'],
  cards=[{'f': 'Amplitude from NPA', 'b': ['100 ÷ NPA in cm']}, {'f': 'Hofstetter minimum', 'b': ['15 − 0.25 × age']}, {'f': 'Receded NPC', 'b': ['Break beyond about 6–10 cm']}, {'f': 'Accommodative insufficiency', 'b': ['Amplitude below the minimum for age']}],
  src=['Hofstetter HW. Useful age-amplitude formula. Optom World 1950', 'Convergence Insufficiency Treatment Trial Study Group. Arch Ophthalmol 2008', 'Mucha A et al. A brief Vestibular/Ocular Motor Screening (VOMS) assessment to evaluate concussions. Am J Sports Med 2014', 'Scheiman M, Wick B. Clinical Management of Binocular Vision. 5th ed. 2019'],
  related=[('near-point-accommodation-convergence-npa-npc.html', 'NPA and NPC testing'), ('accommodation-testing.html', 'Accommodation testing'), ('convergence-insufficiency-excess.html', 'Convergence insufficiency and excess'), ('fusional-reserves-prism-bar-simulator.html', 'Fusional reserves simulator')],
  analogy=A('Like a camera’s closest focus', 'Every camera lens has a closest distance it can focus. The eye’s near point is the same, and it moves further away with age as the lens stiffens: that is presbyopia.',
            ['Measure each eye.', 'Compare with age.', 'Check convergence separately.'], 'a camera does not tire; eyes do, so repeat the NPC when symptoms suggest fatigue.'),
  ptr='Measure NPA, NPC break and recovery yourself on 5 patients and compare with age norms.',
  ptr_on=['accommodation-testing', 'near-point-accommodation-convergence-npa-npc', 'accommodative-anomalies-vision-therapy'],
  tile=('binocular', 'NPA, NPC and accommodation', 'Push-up, RAF rule, minus lens'), reg=(['X', 'P'], ['V', 'A'])),
 dict(f='fusional-reserves-prism-bar-simulator.html', mod='fusion', aud='POTA', hub='opticslectures.html', crumb='Fusional Reserves Simulator',
  h1='Fusional Reserves Simulator: Blur, Break and Recovery with the Prism Bar, and Sheard’s Criterion',
  title='Fusional Reserves Simulator: Blur, Break, Recovery and Sheard | RPC Rounds',
  desc='Increase base-out and base-in prism until the patient reports blur and doubling, then reduce for recovery. Record the reserves for 4 patients, compare with Morgan’s norms and check Sheard’s criterion and the prism it suggests.',
  key=['Base out tests convergence (positive) reserve; base in tests divergence (negative) reserve.', 'Record blur, break and recovery (blur is often absent base in at distance).',
       'Sheard: the reserve opposing the phoria should be at least twice the phoria.', 'Prism by Sheard = (2 × phoria − compensating reserve) ÷ 3.', 'Vertical reserves are only about 2–4Δ.'],
  lead='A phoria matters only if the fusional reserve cannot cope with it. Measure the reserves as you would with a prism bar, then decide whether the patient meets Sheard’s criterion.',
  how=['<strong>Explore</strong> with the answer shown; compare with Morgan’s norms below the simulator.', 'In <strong>Practise</strong>, increase the prism slowly, record blur and break, then reduce for recovery, base out and base in.', 'Press <em>Check and analyse</em>.'],
  tech_h='Technique in brief', tech=['Measure the phoria first (cover test or Maddox).', 'Use a detailed target (a column of letters) at the test distance; prism bar or rotary prism.',
       'Base in first (it disturbs accommodation less), then base out.', 'Increase about 1–2Δ per second; ask about blur, then doubling; reduce until single.', 'Watch the eyes for suppression.'],
  mistakes=['Testing base out first and tiring the vergence system.', 'Moving too fast.', 'Ignoring blur (it shows where accommodation joins in).', 'Forgetting the phoria when interpreting.'],
  cards=[{'f': 'Sheard’s criterion', 'b': ['Compensating reserve ≥ 2 × phoria']}, {'f': 'Exophoria', 'b': ['Compensating reserve: base out']}, {'f': 'Near base out (Morgan)', 'b': ['17 / 21 / 11']}, {'f': 'Distance base in (Morgan)', 'b': ['x / 7 / 4']}],
  src=['Sheard C. Zones of ocular comfort. Am J Optom 1930', 'Morgan MW. Analysis of clinical data. Am J Optom Arch Am Acad Optom 1944', 'Scheiman M, Wick B. Clinical Management of Binocular Vision. 5th ed. 2019'],
  related=[('convergence-insufficiency-excess.html', 'Convergence insufficiency and excess'), ('maddox-rod-maddox-wing-simulator.html', 'Maddox rod and wing simulator'), ('npa-npc-accommodation-simulator.html', 'NPA and NPC simulator'), ('accommodative-anomalies-vision-therapy.html', 'Accommodative anomalies and vision therapy')],
  analogy=A('Like the slack in a rope', 'The phoria is the load and the fusional reserve is the rope holding it. With plenty of slack (at least twice the load, as Sheard put it), the patient is comfortable; with too little, they strain and get symptoms.',
            ['Measure the load (phoria).', 'Measure the rope (reserve).', 'Compare: twice is comfortable.'], 'a rope does not train; fusional reserves often improve with vision therapy.'),
  ptr='Measure blur, break and recovery yourself and check Sheard’s criterion on 4 patients.',
  ptr_on=['orthoptics-m4-heterophoria-binocular-vision-anomalies', 'convergence-insufficiency-excess', 'accommodative-anomalies-vision-therapy'],
  tile=('binocular', 'Fusional reserves', 'Blur, break, recovery; Sheard'), reg=(['P', 'X'], ['V', 'A'])),
 dict(f='contrast-sensitivity-test-simulator.html', mod='contrast', aud='POTA', hub='opticslectures.html', crumb='Contrast Sensitivity Simulator',
  h1='Contrast Sensitivity Test Simulator: Pelli-Robson Style Scoring and Interpretation',
  title='Contrast Sensitivity Simulator: Pelli-Robson Scoring | RPC Rounds',
  desc='Show letter triplets of falling contrast, score the faintest triplet with 2 of 3 right, and interpret 6 patients, from early cataract and recovered optic neuritis with 6/6 vision to advanced glaucoma.',
  key=['Each triplet is 0.15 log units fainter than the one before.', 'Score: the faintest triplet with at least 2 of 3 letters right.', 'About 1.65–2.0 is normal in adults (a little lower over 60).',
       'Early cataract and recovered optic neuritis can keep 6/6 acuity but lose contrast.', 'Below about 1.0, expect real difficulty with faces, steps and driving at dusk.'],
  lead='Acuity measures the smallest letters at full contrast; daily life is mostly low contrast. Show the triplets, score them and interpret six patients.',
  how=['Choose a patient.', 'Step down the triplets and listen to the letters read.', 'Record the faintest triplet with 2 of 3 right and choose the interpretation.'],
  tech_h='Technique in brief', tech=['Chart at 1 m, evenly lit (about 85 cd/m²); distance correction plus +0.75 D for 1 m.', 'One eye at a time, then both if needed.',
       'Encourage guessing; allow time at the faint end.', 'Score by triplets (2 of 3), or letter by letter if your unit uses it.', 'Record the test and the lighting.'],
  mistakes=['Testing on a screen not calibrated for contrast.', 'Uneven lighting or glare on the chart.', 'Stopping too early (patients give up before their threshold).', 'Mixing up C and O as errors (some protocols accept them).'],
  cards=[{'f': 'One triplet step', 'b': ['0.15 log units']}, {'f': 'Normal adult', 'b': ['About 1.65–2.0 log CS']}, {'f': 'Good acuity, low contrast', 'b': ['Early cataract, optic neuritis, glaucoma']}, {'f': 'Score rule', 'b': ['Faintest triplet with 2 of 3 right']}],
  src=['Pelli DG, Robson JG, Wilkins AJ. The design of a new letter chart for measuring contrast sensitivity. Clin Vis Sci 1988', 'Elliott DB, Bullimore MA, Bailey IL. Improving the reliability of the Pelli-Robson contrast sensitivity test. Clin Vis Sci 1991', 'Mäntyjärvi M, Laitinen T. Normal values for the Pelli-Robson contrast sensitivity test. J Cataract Refract Surg 2001'],
  related=[('contrast-sensitivity-testing.html', 'Contrast sensitivity testing'), ('visual-acuity-chart-logmar-scoring-simulator.html', 'Visual acuity chart simulator'), ('neuro-ophthalmology-bedside-examination-simulator.html', 'Bedside neuro-ophthalmology simulator'), ('glasses-power-vision-simulator.html', 'Glasses power vision simulator')],
  analogy=A('Like reading road signs in fog', 'On a clear day you can read a sign a long way off; in fog the same sign, just as big, fades away. Acuity tests the clear day; contrast sensitivity tests the fog.',
            ['Big letters, fading ink.', 'Two of three right counts.', 'Compare with age.'], 'fog adds glare and scatter too; the chart measures only contrast.'),
  ptr='Score a Pelli-Robson style chart and interpret 6 patients in a hands-on simulator.',
  ptr_on=['contrast-sensitivity-testing'],
  tile=('exam', 'Contrast sensitivity', 'Pelli-Robson style triplets'), reg=(['X', 'N'], ['V', 'A'])),
 dict(f='visual-acuity-chart-logmar-scoring-simulator.html', mod='acuity', aud='POTA', hub='opticslectures.html', crumb='Visual Acuity Chart Simulator',
  h1='Visual Acuity Chart Simulator: Letter-by-Letter logMAR Scoring and Snellen Equivalents',
  title='Visual Acuity Simulator: logMAR Letter Scoring Practice | RPC Rounds',
  desc='Point to rows on a logMAR chart, listen to the letters read and score letter by letter (each letter 0.02), give the Snellen equivalent, and test at 1 m when vision is very poor. 5 patients and a quick drill.',
  key=['logMAR chart: 5 letters a row, each row 0.1 log units smaller.', 'Letter scoring: each letter = 0.02; logMAR = 1.10 − 0.02 × letters read (chart starting at 1.0).',
       'At half the distance, add 0.3; at a quarter (1 m instead of 4 m), add 0.6.', 'ETDRS letter score = 85 − 50 × logMAR.', 'A change of 0.1 logMAR (5 letters) or more is usually a real change.'],
  lead='Recording "6/9 part" loses information; letter-by-letter logMAR does not. Point to rows, count letters and score five patients, from 6/5 to vision too poor for the top row at 4 m.',
  how=['Choose a patient and point to a row (tap it, or use the buttons), then press <em>Read this row</em>.', 'Go down until most of a row is wrong.',
       'Count the letters read correctly from the top and work out the logMAR; give the nearest Snellen line.', 'For very poor vision, switch to 1 m and add 0.6.'],
  tech_h='Technique in brief', tech=['Standard distance and lighting; one eye at a time with the distance correction; then pinhole if below 6/9.', 'Start a few rows above the expected level; ask for every letter.',
       'Stop when 4 or more letters of a row are wrong.', 'Score letter by letter; record the distance if it was not standard.', 'Below the top row at 1 m: count fingers, hand movements, light perception.'],
  mistakes=['Letting the patient stop at the first difficult letter.', 'Scoring by the last full line only.', 'Forgetting the distance correction factor.', 'Allowing the patient to peep round the occluder.'],
  cards=[{'f': 'Value of one letter', 'b': ['0.02 logMAR']}, {'f': '6/12', 'b': ['0.3 logMAR']}, {'f': 'Test at 1 m instead of 4 m', 'b': ['Add 0.6']}, {'f': 'ETDRS letters at 0.0', 'b': ['85']}],
  src=['Bailey IL, Lovie JE. New design principles for visual acuity letter charts. Am J Optom Physiol Opt 1976', 'Ferris FL et al. New visual acuity charts for clinical research. Am J Ophthalmol 1982', 'Holladay JT. Proper method for calculating average visual acuity. J Refract Surg 1997'],
  related=[('visual-acuity-conversion-chart.html', 'Visual acuity conversion chart'), ('contrast-sensitivity-test-simulator.html', 'Contrast sensitivity simulator'), ('digital-vision-chart-features-guide.html', 'Digital vision chart features'), ('subjective-refraction-binocular-balance-simulator.html', 'Subjective refraction simulator')],
  analogy=A('Like marking every answer, not just whole pages', 'Scoring only the last full line is like marking an exam by whole pages: half a page right counts as nothing. Letter scoring gives a mark for every answer, so small changes show up.',
            ['Count every letter.', 'Each letter is 0.02.', 'Note the distance.'], 'more letters read is not always better vision: guessing and learning the chart can add letters, so use different charts for repeat tests.'),
  ptr='Score a logMAR chart letter by letter on 5 patients in a hands-on simulator.',
  ptr_on=['visual-acuity-conversion-chart', 'digital-vision-chart-features-guide'],
  tile=('exam', 'Visual acuity charts', 'logMAR letter scoring'), reg=(['X'], ['V', 'A'])),
]

def ul(items): return '<ul>' + ''.join('<li>' + i + '</li>' for i in items) + '</ul>'
def ol(items): return '<ol>' + ''.join('<li>' + i + '</li>' for i in items) + '</ol>'
def analogy(p):
    a = p['analogy']; aid = 'an-' + p['mod']
    return ('<aside class="analogy-box" aria-labelledby="' + aid + '">\n<p class="analogy-tag"><span class="fa fa-lightbulb-o" aria-hidden="true"></span>Think of it this way</p>\n'
            '<h3 id="' + aid + '">' + a['title'] + '</h3>\n<p>' + a['body'] + '</p><div class="analogy-tips"><p style="margin:0 0 4px"><strong>Remember</strong></p>' + ul(a['tips']) + '</div>\n'
            '<p class="analogy-limit"><strong>Where the comparison stops:</strong> ' + a['limit'] + '</p>\n</aside>\n')
def body(p):
    return ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n'
     '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p>' + ul(p['key']) + '</div>\n'
     '<p class="lead">' + p['lead'] + '</p>\n'
     '<p class="grad-note"><strong>Part of</strong> <a href="eye-simulators.html">All Eye Simulators</a>: every simulator and practice tool on one page, from vision tests to surgery.</p>\n'
     '<h2 id="sim" class="grad-section">The simulator</h2>\n<div id="sim-' + p['mod'] + '"></div>\n'
     '<script src="js/' + VER + '"></script>\n<script>BVSIM.' + p['mod'] + '(document.getElementById("sim-' + p['mod'] + '"));</script>\n'
     '<noscript><p>The simulator needs JavaScript. The notes below still explain every step.</p></noscript>\n'
     '<p class="grad-note"><strong>A teaching model.</strong> This simulator reproduces the decisions and what the patient reports, not exact optics or real instruments. It does not replace supervised clinical practice. Original drawings and code.</p>\n'
     '<h2 id="how" class="grad-section">How to use it</h2>' + ol(p['how']) + '\n'
     + analogy(p) +
     '<h2 id="technique" class="grad-section">' + p['tech_h'] + '</h2>' + ol(p['tech']) + '\n'
     '<h2 id="mistakes" class="grad-section">Common mistakes</h2>' + ul(p['mistakes']) + '\n'
     '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + json.dumps(p['cards'], ensure_ascii=False) + '</script></div>\n'
     '<script src="js/selftest.js?v=20261106" defer></script>\n'
     '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>\n<ul style="font-size:14px;">\n' + ''.join('<li>' + s + '</li>\n' for s in p['src']) + '</ul>\n</div><!--/s3-add-->\n')

STYLE = open('_dev/work/bv-analogy-style.html', encoding='utf-8').read().strip()
TPLT = open(TPL, encoding='utf-8').read()
OLD_H1 = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', TPLT).group(1)
OLD_HUB = 'pediatricophthalmology.html'
for p in P:
    t = TPLT
    t = t.replace(OLD_H1, p['h1'])
    t = re.sub(r'<title>.*?</title>', '<title>' + html.escape(p['title'], quote=False) + '</title>', t, count=1, flags=re.S)
    d = html.escape(p['desc'])
    for k in ['name="description"', 'property="og:description"', 'name="twitter:description"']:
        t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), t, count=1)
    for k in ['property="og:title"', 'name="twitter:title"']:
        t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(p['h1']) + m.group(2), t, count=1)
    t = re.sub(r'("description": ")[^"]*(")', lambda m: m.group(1) + p['desc'].replace('"', '') + m.group(2), t, count=1)
    t = re.sub(r'"datePublished": "[^"]*"', '"datePublished": "' + DATE + '"', t, count=1)
    t = re.sub(r'"dateModified": "[^"]*"', '"dateModified": "' + DATE + '"', t, count=1)
    hubn = HUBN[p['hub']]
    t = re.sub(r'("position": 3,\s*"name": ")[^"]*(",\s*"item": ")[^"]*(")', lambda m: m.group(1) + html.unescape(hubn) + m.group(2) + B + p['hub'] + m.group(3), t, count=1)
    t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + p['crumb'] + m.group(2), t, count=1)
    t = t.replace('<span class="mr-2"><a href="' + OLD_HUB + '">Paediatric Ophthalmology <i', '<span class="mr-2"><a href="' + p['hub'] + '">' + hubn + ' <i', 1)
    t = t.replace(B + TPL, B + p['f'])
    aud = '<p class="rpc-aud" data-aud="' + p['aud'] + '">For: ' + ' · '.join('<a href="' + AUDL[c][0] + '">' + AUDL[c][1] + '</a>' for c in p['aud']) + '</p>'
    t = re.sub(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>', aud, t, count=1)
    a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:')
    b = t.index('<div class="cite-box"'); t = t[:a] + body(p) + t[b:]
    t = re.sub(r'(<p class="cite-text"[^>]*>Patel D\. ).*?(\. RPC Rounds)', lambda m: m.group(1) + html.escape(p['h1'], quote=False) + m.group(2), t, count=1)
    t = t.replace('Updated November 2026.', 'Updated December 2026.')
    rel = '  <ul class="list-unstyled">\n' + ''.join('          <li><a href="' + h + '">' + n + '</a></li>\n' for h, n in p['related']) + '  </ul>'
    t = re.sub(r'(<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + rel, t, count=1, flags=re.S)
    if 'id="analogy-box"' not in t: t = t.replace('</head>', STYLE + '\n</head>', 1)
    if 'range-steps.js' not in t:
        i = t.rfind('</body>'); t = t[:i] + '<script src="js/range-steps.js?v=20261207" defer></script>\n' + t[i:]
    left = t.replace('href="' + TPL + '"', '')
    assert TPL not in left, (p['f'], left[left.index(TPL) - 200:left.index(TPL) + 80])
    assert 'Cover Test' not in t.replace('Cover test simulator', '').replace('cover test', ''), (p['f'], t[t.index('Cover Test') - 150:t.index('Cover Test') + 60])
    open(p['f'], 'w', encoding='utf-8').write(t)
print('pages', len(P))

# sitemap
sm = open('sitemap.xml', encoding='utf-8').read(); o = sm
for p in P:
    if '/' + p['f'] + '</loc>' not in sm:
        sm = sm.replace('</urlset>', '  <url>\n    <loc>' + B + p['f'] + '</loc>\n    <lastmod>' + DATE + '</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>')
if sm != o: open('sitemap.xml', 'w', encoding='utf-8').write(sm); print('sitemap updated')
# search index
sp = 'site-search/search-index.json'; si = json.load(open(sp, encoding='utf-8')); have = {x['url'] for x in si}; n = 0
for p in P:
    if p['f'] not in have: si.append({'title': p['h1'], 'url': p['f'], 'desc': p['desc']}); n += 1
if n: json.dump(si, open(sp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('search index +', n)
# learning dashboard (entries only; sidebar counts are left for the next sitewide pass)
dp = 'resident-learning-dashboard.html'; t = open(dp, encoding='utf-8').read(); o = t
m = re.search(r'DATA=(\[.*?\]);?\n', t, re.S); DATA = json.loads(m.group(1)); urls = {x['url'] for x in DATA}
for p in P:
    if p['f'] not in urls: DATA.append({'url': p['f'], 't': p['h1'], 's': p['reg'][0], 'u': p['reg'][1]})
DATA.sort(key=lambda x: x['url']); t = t[:m.start(1)] + json.dumps(DATA, ensure_ascii=False) + t[m.end(1):]
m2 = re.search(r'var AUD=(\{.*?\});', t, re.S); AUDD = json.loads(m2.group(1))
for p in P: AUDD[p['f']] = p['aud']
AUDD = dict(sorted(AUDD.items())); t = t[:m2.start(1)] + json.dumps(AUDD, ensure_ascii=False, separators=(',', ':')) + t[m2.end(1):]
if t != o: open(dp, 'w', encoding='utf-8').write(t); print('dashboard now', len(DATA), 'pages')

# Simulators hub: new "Binocular vision and orthoptic tests" section after Examine; refraction and exam tiles appended
hp = 'eye-simulators.html'; s = open(hp, encoding='utf-8').read(); o = s
def tile(p): return '<a class="dr-tile" href="' + p['f'] + '"><strong>' + p['tile'][1] + '</strong><span>' + p['tile'][2] + '</span></a>'
if '<h2 id="binocular" class="grad-section">' not in s:
    i = s.index('<h2 id="tests" class="grad-section">')
    s = s[:i] + '<h2 id="binocular" class="grad-section">Binocular vision and orthoptic tests</h2><p>Phorias, fusion, stereopsis, the synoptophore, vertical palsies and near point testing.</p><div class="dr-grid"></div>\n' + s[i:]
    s = s.replace('<a href="#tests">', '<a href="#binocular">Binocular vision</a> · <a href="#tests">', 1)
for p in P:
    if 'href="' + p['f'] + '"' in s: continue
    i = s.index('<h2 id="' + p['tile'][0] + '" class="grad-section">'); j = s.index('</div>', s.index('<div class="dr-grid">', i))
    s = s[:j] + tile(p) + s[j:]
nall = len(set(re.findall(r'<a class="dr-tile" href="([^"#]+)"', s.split('<h2 id="vision"')[1].split('<h2 id="more"')[0])))
s = re.sub(r'<li>\d+ free simulators and practice tools', '<li>' + str(nall) + ' free simulators and practice tools', s, count=1)
for pat in [r'(Eye Simulators: )\d+( Free Hands-On)', r'(All )\d+( free RPC Rounds simulators)', r'(<small>)\d+( hands-on tools)']:
    s = re.sub(pat, lambda m: m.group(1) + str(nall) + m.group(2), s)
if s != o: open(hp, 'w', encoding='utf-8').write(s); print('hub updated, tools listed:', nall)

# "Practise it" pointers: one box per article listing every matching simulator. Idempotent.
from collections import OrderedDict
on = OrderedDict()
for p in P:
    for f in p['ptr_on']: on.setdefault(f, []).append(p)
n = 0
for f, ps in on.items():
    fn = f + '.html'; s = open(fn, encoding='utf-8').read(); o = s
    s = re.sub(r'\n?<div class="bv-ptr".*?</div><!--/bv-ptr-->', '', s, flags=re.S)
    items = ''.join('<li><a href="' + p['f'] + '" ' + LS + '>' + p['crumb'] + '</a>: ' + p['ptr'] + '</li>' for p in ps)
    box = ('<div class="bv-ptr" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;margin:0 0 16px;">'
           '<strong>Practise it:</strong>' + ('<ul style="margin:4px 0 0;padding-left:20px">' + items + '</ul>' if len(ps) > 1 else ' ' + items[4:-5]) + '</div><!--/bv-ptr-->')
    if '<p class="lead">' in s:
        i = s.index('<p class="lead">'); i = s.index('</p>', i) + 4; s = s[:i] + '\n' + box + s[i:]
    else:
        i = s.find('<div class="cite-box'); assert i > 0, fn; s = s[:i] + box + '\n' + s[i:]
    if s != o: open(fn, 'w', encoding='utf-8').write(s); n += 1
print('pointer boxes on', n, 'pages')
