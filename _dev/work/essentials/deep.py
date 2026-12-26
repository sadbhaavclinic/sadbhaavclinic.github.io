# Sections added to the 11 existing core pages (Residency Essentials, 25 Dec 2026).
# DEEP[page] = list of (anchor text, 'before' or 'after', html). Helpers come from lib.py.
from lib import *
DEEP = {}

# ---------------------------------------------------------------- 1 slit lamp
DEEP['slit-lamp-examination-technique.html'] = dict(style='h2', sources=[
 'Goldmann H, Schmidt T. Über Applanationstonometrie. Ophthalmologica 1957;134:221-42',
 S('Wallace DK et al. Comprehensive Adult Medical Eye Evaluation Preferred Practice Pattern. Ophthalmology 2026;133:P202-P236', '10.1016/j.ophtha.2025.12.031')],
 cards=[('Applanation end point', ['Inner edges of the two half rings just touch', 'Rings equal in size and thin']), ('Thick fluorescein rings', ['Reads falsely high: dry the lid margin and the prism, repeat']), ('More than 3 D of corneal astigmatism', ['Line the red mark on the holder up with the minus cylinder axis'])],
 blocks=[('id="sl-measure"', 'before', fig('slit-lamp-illumination', 'Six drawings of one eye under diffuse light, optic section, parallelepiped, conical beam, retroillumination and sclerotic scatter', 'The same eye under six kinds of light. Each one answers a different question, so change the light when the question changes.')),
 ('id="sl-posterior"', 'before', H2('sl-applanation', 'Goldmann applanation, step by step') + '''
<ol>
<li><strong>Check first:</strong> no open globe, no corneal ulcer. Look for astigmatism, scars and oedema, because they change the reading.</li>
<li><strong>Prepare:</strong> a drop of topical anaesthetic and a touch of fluorescein. Wipe away extra tears. Use a clean, dry prism.</li>
<li><strong>Set the lamp:</strong> cobalt blue light, slit wide open, arm swung out to about 60°, low magnification, drum at 1 (10 mmHg).</li>
<li><strong>Position:</strong> forehead on the band, eyes wide open and looking straight ahead, breathing normally. If you must hold the lids, press on the orbital rim, never on the globe.</li>
<li><strong>Touch</strong> the centre of the cornea with the prism. Two green half rings appear.</li>
<li><strong>Centre</strong> the pattern so the halves are equal, then turn the drum until the inner edges just touch.</li>
<li><strong>Read</strong> the drum and multiply by 10. Repeat; two readings should agree within 1 to 2 mmHg. Write the time.</li>
<li><strong>Clean</strong> the prism by your unit's protocol after every patient, and check the cornea for a scratch.</li>
</ol>
''' + fig('applanation-mires', 'Six drawings of applanation mires: correct end point, rings apart, rings overlapping, thick rings, thin rings and unequal halves', 'Read the pressure only in the first picture. The other five tell you what to correct.') + table(['What changes the reading', 'Effect', 'What to do'], [
 ['Thick cornea', 'Reads high', 'Record the central thickness once and judge the pressure with it. Do not rely on a correction formula.'],
 ['Thin cornea, or after LASIK or PRK', 'Reads low', 'Use the trend. A normal number does not rule out glaucoma.'],
 ['Corneal oedema', 'Reads low', 'Repeat with a rebound or other device once the cornea clears.'],
 ['More than 3 D of astigmatism', 'About 1 mmHg wrong for every 3 to 4 D', 'Turn the prism so the red mark on the holder meets the minus cylinder axis, or average a horizontal and a vertical reading.'],
 ['Squeezing, breath-holding, tight collar, fingers on the globe', 'Reads high', 'Settle the patient, loosen the collar and repeat.']]) + '<p>Practise the end point in the <a href="goldmann-applanation-tonometry-simulator.html">Goldmann tonometry simulator</a>.</p>'
 + H2('sl-meaning', 'From a sign to a short list') + '<p>Seeing a sign is half the work. This table gives the first things to think of, and the next thing to look at while the patient is still at the slit lamp.</p>' + table(['You see', 'Think of', 'Look next at'], [
 ['Collarettes (clear sleeves) on the lashes', 'Demodex blepharitis', 'Lid margin, meibomian glands: <a href="demodex-blepharitis.html">Demodex page</a>'],
 ['Follicles on the lower lid', 'Viral, chlamydial or toxic conjunctivitis', 'Preauricular node, drop history'],
 ['Large papillae under the upper lid', 'Vernal or lens-related allergy, loose suture', 'Limbus for dots, cornea for a shield ulcer'],
 ['Redness deepest at the limbus', 'Keratitis, uveitis or acute angle closure', 'Stain, cells, pressure and pupil'],
 ['White corneal spot that stains', 'Ulcer until proved otherwise', 'Size, depth, hypopyon: <a href="microbialkeratitis.html">keratitis work-up</a>'],
 ['Brown spindle on the endothelium', 'Pigment dispersion', 'Iris transillumination, angle, pressure'],
 ['White flakes at the pupil edge or on the lens', 'Pseudoexfoliation', 'Pressure, angle, loose lens: <a href="pseudoexfoliation-cataract-surgery.html">PXF and surgery</a>'],
 ['New vessels at the pupil edge', 'Eye ischaemia: diabetes, vein occlusion, carotid disease', 'Gonioscopy before dilating, then the retina'],
 ['Brown dust in the anterior vitreous', 'Retinal tear', 'Indirect ophthalmoscopy with depression, same day']])
 + H2('sl-write', 'Write it like this') + write('Normal eye', 'Lids and lashes clean. Conjunctiva white. Cornea clear, no stain. Chamber deep and quiet, van Herick 4. Iris flat, no new vessels. Pupil round and brisk, no RAPD. Lens clear. Anterior vitreous: no cells, no pigment. IOP 14 mmHg (Goldmann, 10:40 am).')
 + write('Eye with a problem', 'Right eye: circumcorneal redness. Cornea: 20 fine keratic precipitates in the lower third, no stain. Chamber deep, cells 2+, flare 1+, no hypopyon. Posterior synechiae at 5 and 7 o’clock. Lens clear. Anterior vitreous: 0.5+ cells. IOP 11 mmHg.')
 + '<p>Sizes in millimetres, places in clock hours and grades by a named scale. Avoid "AC normal": write what you looked for and did not find.</p>')])

# ---------------------------------------------------------------- 2 indirect
DEEP['indirect-ophthalmoscopy-scleral-depression.html'] = dict(style='h2', sources=[
 S('Kim SJ et al. Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration Preferred Practice Pattern. Ophthalmology 2025;132:P163-P196', '10.1016/j.ophtha.2024.12.023'),
 S('Hollands H et al. Acute-onset floaters and flashes: is this patient at risk for retinal detachment? JAMA 2009;302:2243-9', '10.1001/jama.2009.1714')],
 cards=[('Acute floaters or flashes: chance of a tear', ['About 1 in 7 (14%)', 'Higher with a vitreous haemorrhage or falling vision']), ('Lost the image in the 20D', ['Check the line: eye, lens, pupil, depressor', 'Move yourself, not the depressor'])],
 blocks=[('id="bio-depression"', 'before', fig('indirect-ophthalmoscopy-alignment', 'Side view of the examiner, 20D lens, pupil and depressor on one straight line, and two fundus drawings showing how the image is inverted', 'Keep everything on one line. The view in the lens is upside down and reversed: a tear that looks lower left is really upper right.')),
 ('id="bio-pitfalls"', 'before', H2('bio-trouble', 'When the view goes wrong') + table(['What you see', 'Usual reason', 'Fix'], [
 ['Only red glow, no detail', 'Lens too close to the eye', 'Draw the lens slowly back, about 5 cm for a 20D, until the retina fills it'],
 ['A thin crescent of retina', 'Lens or light off the pupil', 'Re-centre on the pupil, then tilt the lens by a few degrees'],
 ['View in one eye only', 'Headset distance wrong, or pupil too small', 'Reset the distance between the eyepieces; use the small pupil setting or a 28D lens'],
 ['White glare in the middle', 'Reflection from the lens surface', 'Tilt the lens; clean it; turn the light down'],
 ['Image lost when the patient looks to the side', 'The pupil has become an oval slit', 'Bend your head the same way as the oval, and use a higher-power lens'],
 ['Depressor in place, but no mound', 'Tip is off your line of view, or in front of the ora', 'Hold the depressor still. Move your head and lens to it. Then slide the tip 1 to 2 mm further back']])
 + H2('bio-learn', 'How to build the skill') + '''
<ol>
<li><strong>Without a patient:</strong> hold the 20D over a printed page and read it upside down. Do this until your hands find the distance by themselves.</li>
<li><strong>First 10 eyes:</strong> posterior pole only. Disc, arcades and macula, every time in the same order.</li>
<li><strong>Next 20 eyes:</strong> add the eight outer positions. Name the clock hour aloud before you draw.</li>
<li><strong>Then depress:</strong> start with the upper and lower outer quadrants, which are the easiest. Leave 3 and 9 o'clock for last.</li>
<li><strong>Check yourself:</strong> ask a senior to look at the same eye after you have drawn it, not before.</li>
</ol>
<p>These numbers are a practical guide, not a published standard. Keep going until your drawing matches the senior's.</p>'''
 + H2('bio-risk', 'Flashes and floaters: who is most likely to have a tear?') + '<p>In a pooled review, 14% of people referred with new floaters or flashes had a retinal tear. These findings change that chance:</p>' + table(['Finding', 'Effect on the chance of a tear'], [
 ['Vitreous haemorrhage', 'Raises it about tenfold (likelihood ratio 10)'], ['The patient says the vision is worse', 'Raises it (likelihood ratio 5)'],
 ['No pigment in the anterior vitreous', 'Lowers it (likelihood ratio 0.23), but does not rule it out'], ['Clean first examination', '3.4% still develop a tear within 6 weeks: repeat the look if symptoms change']])
 + H2('bio-write', 'Write it like this') + write('Normal', 'Right eye, dilated, 20D with depression 360° to the ora. Disc pink, cup 0.3. Vessels and macula normal. PVD with Weiss ring. No pigment in the vitreous. No break, no lattice. Told to return the same day for more floaters, flashes or a curtain. Review 4 to 6 weeks.')
 + write('With a tear', 'Right eye: horseshoe tear at 11 o’clock, just behind the equator, about 1 disc diameter, with a cuff of fluid. Bridging vessel seen. Lattice from 6 to 7 o’clock, no hole. Macula on. Referred to retina today.'))])

# ---------------------------------------------------------------- 3 OCT
DEEP['oct-interpretation-tips.html'] = dict(style='h3', sources=[
 'Staurenghi G et al. Proposed lexicon for anatomic landmarks in normal posterior segment spectral-domain OCT: the IN•OCT consensus. Ophthalmology 2014;121:1572-8',
 'Duker JS et al. The International Vitreomacular Traction Study Group classification of vitreomacular adhesion, traction, and macular hole. Ophthalmology 2013;120:2611-19',
 'Govetto A et al. Insights into epiretinal membranes: presence of ectopic inner foveal layers and a new OCT staging scheme. Am J Ophthalmol 2017;175:99-113'],
 quiz=[('A 38-year-old man has a smooth dome of clear fluid under the fovea, no cysts and a thick choroid. The likely diagnosis is:', ['Wet AMD', 'Central serous chorioretinopathy', 'Cystoid macular oedema', 'Macular hole'], 1, 'A smooth serous dome with a thick choroid in a younger adult is typical of central serous disease.'),
 ('Bright vertical bars reach deep into the choroid below a patch where the outer retina and RPE are missing. This is:', ['Shadowing from exudate', 'Geographic atrophy with hypertransmission', 'A mirror artefact', 'Epiretinal membrane'], 1, 'Light passes through where the RPE is lost. Shadowing would make the choroid darker.'),
 ('Which feature separates a full-thickness hole from a pseudohole?', ['Steep walls', 'An epiretinal membrane', 'Loss of every layer down to the RPE', 'A thick choroid'], 2, 'A pseudohole keeps its outer retina.'),
 ('Tubes with a bright rim lie over an old scar, and the retina is not thick. The best plan is:', ['Restart anti-VEGF at once', 'Recognise outer retinal tubulation and look for other signs of activity', 'Vitrectomy', 'Oral acetazolamide'], 1, 'Outer retinal tubulation is not active fluid.')],
 blocks=[('Artifacts you must recognise', 'before', H3('oct-ten', 'Ten patterns to know by sight') + '<p>Most macular scans in a general clinic are one of these ten. Learn the shape first, then the name.</p>' + fig('oct-ten-patterns', 'Ten drawn OCT scans: normal macula, drusen, wet AMD, diabetic macular oedema, central serous, epiretinal membrane, full-thickness hole, geographic atrophy, retinitis pigmentosa and shallow detachment', 'Drawn scans, not patient images. The top of each is vitreous; the bright double line near the bottom is the ellipsoid zone and the RPE.')
 + table(['Pattern', 'What to look for', 'What it changes'], [
 ['Drusen', 'Smooth bumps under the RPE', 'Stage the AMD by drusen size on the fundus: <a href="age-related-macular-degeneration-diagnosis-staging.html">AMD staging</a>'],
 ['Wet AMD', 'Fluid in or under the retina, a raised irregular RPE, grey material above it', 'Start treatment within days: <a href="wet-amd-protocol.html">wet AMD protocol</a>'],
 ['Diabetic macular oedema', 'Cysts and bright dots; is the centre involved?', 'Centre plus reduced vision usually means anti-VEGF: <a href="diabetic-macular-oedema-protocol.html">DME protocol</a>'],
 ['Central serous', 'Clear dome, no cysts, thick choroid', 'Ask about steroids in any form. Most acute cases settle; review in 6 to 12 weeks'],
 ['Epiretinal membrane', 'Bright line on the surface, folds, pit lost', 'Operate for symptoms, not for the scan'],
 ['Full-thickness hole', 'Gap down to the RPE; measure the narrowest width', 'Small 250 µm or less, medium over 250 to 400, large over 400. Refer for vitrectomy'],
 ['Vitreomacular traction', 'Vitreous strand lifting the fovea', 'May release by itself; surgery if vision falls or a hole forms'],
 ['Geographic atrophy', 'Outer retina and RPE lost, choroid lit up', 'Follow with autofluorescence; discuss <a href="geographic-atrophy-complement-inhibitors.html">complement inhibitors</a> where available'],
 ['Retinitis pigmentosa', 'Outer layers missing away from the fovea; short central ellipsoid zone', 'The length of the surviving zone tracks the field. Look for treatable cystoid oedema'],
 ['Shallow detachment', 'Retina lifted with folds; clear fluid that runs off the edge of the scan', 'Is the fovea on? Same-day retinal referral']])
 + H3('oct-six', 'Describe any macular scan in six lines') + '''
<ol>
<li><strong>Quality:</strong> right eye or left, signal, centred or not.</li>
<li><strong>Vitreous and surface:</strong> attached, pulling, or a membrane.</li>
<li><strong>Shape of the fovea:</strong> normal pit, flat, raised, or a gap.</li>
<li><strong>Inside the retina:</strong> cysts, bright dots, layers clear or blurred.</li>
<li><strong>Outer lines:</strong> ellipsoid zone and RPE unbroken, broken, lifted or missing.</li>
<li><strong>Under the RPE:</strong> fluid, drusen, choroid thick or thin.</li>
</ol>''' + write('Example', 'Left macula, signal 8/10, centred. Vitreous attached with no pull. Pit lost, central thickness 412 µm. Large cysts in the inner and outer nuclear layers, bright dots, small pocket of subretinal fluid. Ellipsoid zone broken over 300 µm. RPE flat, choroid normal. Centre-involving diabetic macular oedema. Vision 6/18: discuss anti-VEGF.')),
 ('Reference handbook: From Printout', 'before', None)])

# ---------------------------------------------------------------- 4 fields
DEEP['perimetry-interpretation-tips.html'] = dict(style='h3', sources=[
 'Hodapp E, Parrish RK, Anderson DR. Clinical Decisions in Glaucoma. Mosby; 1993',
 S('Gedde SJ et al. Primary Open-Angle Glaucoma Preferred Practice Pattern. Ophthalmology 2026;133:P1-P103', '10.1016/j.ophtha.2025.12.029')],
 quiz=[('A right-eye field shows an upper arc from the blind spot to the nasal side. Where should the disc be damaged?', ['Upper rim', 'Lower rim', 'Nasal rim', 'Nowhere'], 1, 'The field is upside down compared with the retina: lower rim loss gives an upper defect.'),
 ('A central scotoma in the left eye and an upper temporal defect in the right eye places the lesion at:', ['The left occipital lobe', 'The junction of the left optic nerve and the chiasm', 'The right optic tract', 'The left macula'], 1, 'This is a junctional scotoma. Image the pituitary region.'),
 ('Both eyes have lost the left upper quarter. The lesion is most likely in the:', ['Right temporal lobe', 'Left temporal lobe', 'Right parietal lobe', 'Chiasm'], 0, 'Lower fibres loop through the temporal lobe; the loss is on the opposite side and upper: "pie in the sky".'),
 ('A dense ring at the very edge of a 24-2 with an even centre, in a +6 D patient, is most likely:', ['Retinitis pigmentosa', 'Trial lens rim', 'Papilloedema', 'Advanced glaucoma'], 1, 'Re-centre the lens close to the eye, or use a contact lens, and repeat.')],
 blocks=[('Detecting progression', 'before', H3('vf-atlas', 'The patterns side by side') + fig('visual-field-patterns', 'Ten drawn visual fields: nasal step, arcuate, advanced glaucoma, altitudinal, central scotoma, rim artefact, bitemporal hemianopia, junctional scotoma, left homonymous hemianopia and left upper quadrant loss', 'Drawn fields. Single fields are right eyes. Always read both eyes together: one eye points to the retina or nerve, both eyes to the chiasm or behind it.')
 + H3('vf-site', 'From the pattern to the place') + '<p>Ask three questions. One eye or both? Does it stop at the horizontal line or the vertical line? Does the disc match?</p>' + table(['Pattern', 'Place', 'Next step'], [
 ['Nasal step, arc, paracentral spot', 'Nerve fibre layer: glaucoma', 'Match to the rim and OCT. Repeat the field'],
 ['Upper or lower half, sharp edge, one eye', 'Optic nerve head (NAION) or a branch artery', 'If sudden and over 50: ask about headache and jaw pain, and send ESR, CRP and platelets the same day for <a href="gca.html">giant cell arteritis</a>'],
 ['Central or centrocaecal spot', 'Macula or optic nerve', 'OCT macula, colour vision, pupils. Diet, alcohol, ethambutol, family history'],
 ['Outer halves of both eyes', 'Chiasm', 'MRI of the pituitary region. Check hormones and headache'],
 ['Central loss one eye, upper outer loss the other', 'Nerve meets chiasm', 'MRI. Always test the "good" eye'],
 ['Same side in both eyes, unequal', 'Optic tract', 'MRI; look for a RAPD in the eye with more field loss'],
 ['Same upper quarter in both eyes', 'Temporal lobe', 'MRI; ask about seizures'],
 ['Same lower quarter in both eyes', 'Parietal lobe', 'MRI; ask about reading and neglect'],
 ['Same side, identical, centre spared', 'Occipital lobe', 'Stroke pathway if new. Stop driving'],
 ['Ring in the mid-periphery', 'Rod disease such as retinitis pigmentosa', 'Fundus, ERG'],
 ['Tight tunnel that does not widen with distance', 'Functional loss', 'Test at 1 m and 2 m; exclude organic disease first']])
 + '<div class="dr-flag"><p><strong>Do not wait for a repeat field</strong></p><ul><li>New loss on the same side in both eyes, or new bitemporal loss with headache: arrange urgent imaging.</li><li>Sudden altitudinal loss over the age of 50: think of giant cell arteritis the same day.</li></ul></div>'
 + H3('vf-write', 'Write it like this') + write('Glaucoma', 'Right 24-2 SITA Fast, second field. False positives 3%, gaze steady. Upper arc joined to a nasal step, not crossing the horizontal. GHT outside normal limits. MD −5.2 dB, PSD 6.1 dB, VFI 86%. Matches the thin lower rim at 7 o’clock. Early glaucoma by MD. Two points inside 5° are affected: add a 10-2.')
 + write('Neurological', 'Both eyes, reliable. Complete loss of the left half in each eye with a sharp vertical edge, equal in both. No RAPD, discs healthy. Right-sided lesion behind the chiasm. Onset 2 days: sent to the stroke team today, told not to drive.'))])

# ---------------------------------------------------------------- 5 FFA
DEEP['ffa-icg-patterns.html'] = dict(style='h3', sources=['Yannuzzi LA et al. Fluorescein angiography complication survey. Ophthalmology 1986;93:611-17'],
 quiz=[('A bright area appears early, stays the same size and fades late with the background. This is a:', ['Leak', 'Window defect', 'Pool', 'Blocked area'], 1, 'The RPE is missing, so you simply see the choroid filling and emptying.'),
 ('Several small bright dots in the first 30 seconds merge into a petal shape at 10 minutes. This is:', ['Staining', 'Cystoid macular oedema', 'Geographic atrophy', 'A filling defect'], 1, 'Dye leaks into cystic spaces and collects around the fovea.'),
 ('A dark patch on the angiogram has exactly the shape of a haemorrhage on the colour photograph. It is:', ['Non-perfusion', 'Blocked fluorescence', 'Pooling', 'Leakage'], 1, 'If the colour photograph has nothing there, think of a filling defect instead.')],
 blocks=[('ICG angiography: when and what', 'before', H3('ffa-six', 'The six patterns side by side') + fig('ffa-six-patterns', 'Six rows of paired early and late angiogram drawings: leakage, pooling, staining, window defect, blocking and filling defect', 'Compare early with late. The change between the two frames gives the diagnosis, not the brightness of one frame.')
 + '<p>Two questions settle most frames:</p><ul><li><strong>Bright: does it grow?</strong> Grows with a fuzzy edge: leak. Brighter but the same sharp shape: pool. Late glow, same size: stain. Bright early and fading: window.</li><li><strong>Dark: is there something in the way?</strong> Put the colour photograph beside it. Blood or pigment of the same shape: blocked. Nothing there: no vessels are filling.</li></ul>'
 + H3('ffa-report', 'Report an angiogram in seven steps') + '''
<ol>
<li>Look at the colour and red-free pictures first.</li>
<li>Name the eye, the lens angle and the quality.</li>
<li>Time the phases. A slow choroid or an arm-to-retina time well over 15 seconds suggests carotid or ophthalmic artery disease, but a slow injection does the same.</li>
<li>Trace the arteries, the veins and the edge of the foveal avascular zone.</li>
<li>List the bright areas, early and late, and give each a mechanism.</li>
<li>List the dark areas in the same way. State how many disc areas are not perfused.</li>
<li>Look at the outer retina and the fellow eye. Then give one conclusion and one plan.</li>
</ol>''' + write('Example', 'Right eye, 55°, good quality. Arm to retina 13 s. Multiple pinpoint dots in all quadrants by 25 s (microaneurysms). Petaloid leak at the fovea at 6 min. Capillary dropout of about 12 disc areas in the lower temporal quadrant, with one area at the arcade that is bright by 30 s and leaks strongly by 2 min (new vessel). Conclusion: proliferative diabetic retinopathy with ischaemia and macular oedema. Plan: scatter laser or anti-VEGF, OCT today.')
 + H3('ffa-safe', 'Before the needle: safety list') + '''<ul>
<li>Ask about a past reaction to the dye, asthma, severe allergies, a recent heart attack or stroke, and pregnancy. OCT angiography may answer the question without dye.</li>
<li>Explain the common effects: nausea for a minute, yellow skin for some hours, orange urine for a day or so. Many photo-exposed patients burn more easily that day.</li>
<li>Check the vein with saline first. Dye outside the vein is very painful: stop, elevate and cool the arm.</li>
<li>Have adrenaline 1 in 1,000 (0.5 mg for an adult, into the outer thigh), oxygen and a trained person in the room. In the large 1986 survey a severe reaction followed about 1 in 1,900 injections and death about 1 in 222,000.</li>
<li>Keep the patient in the department for about 30 minutes.</li></ul>''')])

# ---------------------------------------------------------------- 6 B-scan
DEEP['bscan-ultrasound-patterns.html'] = dict(style='h3', sources=[],
 quiz=[('A dense cataract hides the fundus. The scan shows a thin faint line that swings long after the eye stops. This is most likely:', ['Retinal detachment', 'Posterior vitreous detachment', 'Choroidal detachment', 'Melanoma'], 1, 'Thin, faint and very mobile. Turn the gain down: it disappears early.'),
 ('Two thick smooth domes touch in the middle and stop before the disc, two days after glaucoma surgery. This is:', ['Retinal detachment', 'Kissing choroidal detachments', 'Vitreous haemorrhage', 'Posterior scleritis'], 1, 'Choroidal domes are held by the vortex veins, so they stop short of the disc.'),
 ('You place the probe on the lower conjunctiva at 6 o’clock. Which wall is in the middle of the picture?', ['Lower', 'Upper, 12 o’clock', 'Nasal', 'Temporal'], 1, 'Sound crosses the eye: you see the wall opposite the probe.')],
 blocks=[('Membranes in the vitreous cavity', 'before', H3('bs-atlas', 'Eight scans to know by sight') + fig('bscan-eight-patterns', 'Eight drawn B-scans: normal, posterior vitreous detachment, retinal detachment, choroidal detachment, vitreous haemorrhage, choroidal melanoma, choroidal haemangioma and optic disc drusen', 'Drawn scans. The probe is on the left and the back of the eye on the right. The dark gap in the wall is the optic nerve.')
 + H3('bs-probe', 'Where to put the probe') + fig('bscan-probe-positions', 'Three drawings of probe positions on the eye: transverse, longitudinal and axial', 'Three positions cover the whole eye. The dot marks the marker on the probe, which is the top of the picture.', 640)
 + '''<ol>
<li><strong>Numb the eye</strong> or scan through closed lids with plenty of gel. On the open eye the picture is sharper.</li>
<li><strong>High gain first</strong> (about 80 to 90 dB) to pick up faint blood and thin membranes.</li>
<li><strong>Four transverse sweeps:</strong> probe at 6, 12, 3 and 9 o'clock, marker up or towards the nose, patient looking away from the probe. Rock from the limbus to the fornix to sweep from the disc to the ora.</li>
<li><strong>One axial scan</strong> through the lens for the disc and macula.</li>
<li><strong>Longitudinal scan</strong> of anything you find, to see whether it reaches the disc and the ora.</li>
<li><strong>Turn the gain down</strong> (to about 60 dB). Retina, calcium and foreign bodies stay bright; vitreous fades.</li>
<li><strong>Ask the eye to move</strong> and stop. Watch what keeps moving.</li>
<li><strong>Scan the other eye</strong> and compare.</li>
</ol>'''), ('Other common findings', 'before', H3('bs-three', 'Is this line retina? Three checks') + table(['Check', 'Retina', 'Vitreous face'], [
 ['Follow it back', 'Always joined to the disc in a total detachment', 'Free, or a light touch at the disc'], ['Turn the gain down', 'Still bright at 60 dB', 'Fades early'], ['Eye stops moving', 'Settles quickly, stiff if old', 'Swings on and on']])
 + '<p>A partial retinal detachment may not reach the disc on your slice. If two checks disagree, scan again in the longitudinal plane, repeat in a few days or ask for a second look. Do not call it a PVD to be tidy.</p>'),
 ('Key sources', 'before', H3('bs-write', 'Write it like this') + write('Dense cataract', 'Left eye, contact B-scan, no fundus view. Vitreous clear at high gain. Retina flat in all quadrants on transverse and longitudinal scans. Disc cup not deep, no mass. Axial length 23.4 mm. Conclusion: no detachment or mass; suitable for cataract surgery, macula cannot be judged.')
 + write('Vitreous haemorrhage', 'Right eye, fresh vitreous haemorrhage. Mobile dots through the whole cavity, thin mobile vitreous face with a point of attachment at 11 o’clock and a short bright flap there, bright at 60 dB. Retina otherwise flat, macula on. Conclusion: likely horseshoe tear under the blood. Same-day retinal review.'))])

# ---------------------------------------------------------------- 7 keratitis
DEEP['microbialkeratitis.html'] = dict(style='h3', sources=[
 S('Rhee MK et al. Bacterial Keratitis Preferred Practice Pattern. Ophthalmology 2024;131:P87-P133', '10.1016/j.ophtha.2023.12.035'),
 S('Lim CHL et al. Patching for corneal abrasion. Cochrane Database Syst Rev 2016;CD004764', '10.1002/14651858.CD004764.pub3'),
 S('Sulewski M et al. Topical ophthalmic anaesthetics for corneal abrasions. Cochrane Database Syst Rev 2023;CD015091', '10.1002/14651858.CD015091.pub2')],
 cards=[('One slit-lamp sign that separates an abrasion from an ulcer', ['A white infiltrate in the stroma']), ('Scrape before treating when', ['Central, large, deep or melting', 'Cells 1+ or more in the chamber', 'After corneal surgery, unusual look, or many infiltrates']), ('Severe ulcer: first hour', ['A drop every 5 to 15 minutes, then hourly']), ('Steroid in a bacterial ulcer', ['Only after 2 to 3 days of clear improvement', 'Never with fungus, Acanthamoeba or Nocardia, or an unknown cause'])],
 blocks=[('Epidemiology: bacteria dominate', 'before', H3('mk-first', 'First question: abrasion, sterile infiltrate or ulcer?') + '<p>All three hurt, water and stain. White light at the slit lamp separates them. Look for a white spot in the stroma, then ask whether the skin over it is broken.</p>'
 + fig('corneal-abrasion-or-ulcer', 'Six drawings: simple abrasion, vertical lines from a particle under the lid, herpes simplex dendrite, bacterial ulcer, fungal ulcer and Acanthamoeba ring', 'The top row is safe to treat as an abrasion once the lid has been everted. The rest are infections until proved otherwise.')
 + table(['', 'Abrasion', 'Sterile infiltrate', 'Infective ulcer'], [
 ['Onset', 'Sudden, after a scratch', 'Hours to days, mild', 'Hours to days, getting worse'], ['Pain', 'Severe, eases with a drop of anaesthetic', 'Mild', 'Moderate to severe'],
 ['Discharge', 'Watery', 'None or watery', 'Sticky, lids stuck'], ['Stroma', 'Clear', 'Small white spots near the limbus, clear gap', 'White or yellow, often central, with haze around'],
 ['Skin over it', 'Missing', 'Intact or small stain', 'Missing over most of the white area'], ['Chamber', 'Quiet', 'Quiet', 'Cells, sometimes hypopyon'],
 ['Do', 'Antibiotic drops, evert the lid, review', 'Treat the lids, stop lenses, review in 24 to 48 hours', 'Scrape and start hourly drops today']])
 + '<div class="dr-flag"><p><strong>If you are not sure, it is an ulcer</strong></p><ul><li>Any white spot with a broken surface in a contact lens wearer is treated as Pseudomonas until the culture says otherwise.</li><li>No patch, no bandage lens and no steroid on an eye with a possible infection.</li></ul></div>'
 + H3('mk-abrasion', 'Treating a simple abrasion') + '''<ul>
<li><strong>Look for the cause:</strong> evert the upper lid and sweep the fornix. Think of a penetrating injury if metal or glass was flying: Seidel test, pupil, lens.</li>
<li><strong>Measure and draw it</strong> in millimetres in blue light.</li>
<li><strong>Antibiotic:</strong> chloramphenicol or a similar drop or ointment four times a day until healed. For lens wearers, or after a fingernail or plant injury, use a fluoroquinolone that covers Pseudomonas, and see them within 24 hours.</li>
<li><strong>Pain:</strong> oral paracetamol or ibuprofen, lubricant, and a cycloplegic drop if the light hurts.</li>
<li><strong>Do not patch.</strong> In a Cochrane review of 12 trials (1,080 people), patched eyes were not healed faster and may have been slightly less likely to be healed at 24 hours, and pain was no better.</li>
<li><strong>Do not send anaesthetic drops home as a routine.</strong> The Cochrane review of 2023 found the evidence on benefit and safety too uncertain, and misuse can melt the cornea.</li>
<li><strong>Review:</strong> next day if it is central, large, or from a lens or plant. Small ones heal in 1 to 3 days. No lenses until a week after it has healed.</li>
<li><strong>Waking with sharp pain weeks later</strong> is recurrent erosion: ointment at night for some months.</li></ul>
<p>The flowchart with doses is in the <a href="corneal-abrasion-foreign-body-protocol.html">corneal abrasion and foreign body protocol</a>.</p>'''),
 ('Clinical clues that should raise suspicion for Acanthamoeba', 'before', H3('mk-severity', 'How bad is it, and who needs a scrape?') + '<p>The American Academy guideline (2024) asks for smears and culture before treatment when any of these is present:</p><ul><li>a central or large infiltrate, or one that goes deep or is melting</li><li>cells in the chamber of 1+ or more</li><li>previous corneal surgery</li><li>an unusual look that suggests fungus, Acanthamoeba or mycobacteria</li><li>several infiltrates</li><li>no response to the first treatment</li></ul>' + table(['Severity', 'Signs', 'Where and how often'], [
 ['Mild', 'Under 2 mm, near the edge, chamber quiet', 'Home. Fluoroquinolone hourly by day. See within 24 to 48 hours'], ['Moderate', 'Central or 2 to 5 mm, cells present', 'Scrape. Hourly day and night for 48 hours. See daily'],
 ['Severe', 'Over 5 mm, deep, hypopyon, thinning, scleral spread, or an only eye', 'Admit. A drop every 5 to 15 minutes at first, then hourly fortified drops. Ask the cornea team today']]) + '<p style="font-size:14px">The size bands are a common working scale. The American guideline treats a deep infiltrate, or one over 2 mm with a lot of pus, as severe.</p>'),
 ('2026 update: what the big trials showed', 'before', H3('mk-follow', 'Day 2 to week 2: is it getting better?') + '''<ul>
<li><strong>Good signs:</strong> less pain, a sharper edge, less haze around the infiltrate, a smaller defect, less hypopyon. The white area itself is slow to shrink, so do not judge by that alone.</li>
<li><strong>Do not change drugs before 48 hours</strong> unless it is clearly worse. A new scratch on the surface from hourly drops is common.</li>
<li><strong>Not better at 48 hours:</strong> check that the drops are going in, read the culture, then think of fungus, Acanthamoeba, herpes or a resistant germ. Stop drops for 12 to 24 hours if it is safe and scrape again. Biopsy if it is deep.</li>
<li><strong>Taper</strong> as the defect closes. Fortified drops slow healing if they go on too long.</li>
<li><strong>Steroid:</strong> only for a bacterial ulcer that has improved for at least 2 to 3 days, with the germ known if possible. Check again in 1 to 2 days.</li>
<li><strong>Thinning or perforation:</strong> glue and a bandage lens for a small hole, a patch graft or keratoplasty for a large one.</li></ul>''' + H3('mk-write', 'Write it like this') + write('First visit', 'Right eye, monthly lens wearer, slept in lenses, pain 2 days. VA 6/36. Epithelial defect 3.2 × 2.8 mm, infiltrate 2.6 × 2.4 mm, centre 1 mm below the visual axis, depth about one third, dense with stromal haze. No thinning. Cells 2+, hypopyon 0.8 mm. No ring, no feathery edge, sensation normal. Scraped: Gram, KOH, blood, chocolate and Sabouraud agar; lens case sent. Hourly fortified drops day and night. Review tomorrow.'))])

# ---------------------------------------------------------------- 8 POAG
DEEP['poag-ocular-hypertension.html'] = dict(style='h3', sources=[
 S('Gazzard G et al. Laser in Glaucoma and Ocular Hypertension (LiGHT) trial: six-year results. Ophthalmology 2023;130:139-51', '10.1016/j.ophtha.2022.09.009'),
 S('Azuara-Blanco A et al. Effectiveness of early lens extraction for the treatment of primary angle-closure glaucoma (EAGLE). Lancet 2016;388:1389-97', '10.1016/S0140-6736(16)30956-4'),
 S('Gedde SJ et al. Primary Open-Angle Glaucoma Suspect Preferred Practice Pattern. Ophthalmology 2026;133:P104-P152', '10.1016/j.ophtha.2025.12.028'),
 S('European Glaucoma Society. Terminology and Guidelines for Glaucoma, 6th edition. Br J Ophthalmol 2025;109(Suppl 1):1-212', '10.1136/bjophthalmol-2025-egsguidelines')],
 quiz=[('The first thing to measure when you see a cup of 0.7 is:', ['The IOP', 'The size of the disc', 'The colour of the rim', 'The axial length'], 1, 'A large disc has a large cup. In a small disc the same cup would be very suspicious.'),
 ('A pale rim with a small cup and poor colour vision suggests:', ['Early glaucoma', 'Another optic nerve disease: image it', 'A normal variant', 'Ocular hypertension'], 1, 'Glaucoma removes the rim; it does not leave a pale rim behind.'),
 ('In the LiGHT trial, about how many eyes treated with laser first were at target without drops or surgery at 6 years?', ['10%', '30%', '70%', '95%'], 2, '69.8% needed no drops or surgery to stay at target.'),
 ('Lower rim notch at 7 o’clock in a right eye. The field defect should be:', ['Upper nasal', 'Lower temporal', 'Central', 'Bitemporal'], 0, 'Lower temporal rim fibres serve the upper nasal field.')],
 blocks=[('When to treat OHT', 'before', H3('pg-disc', 'Read the disc in five steps') + fig('glaucoma-disc-signs', 'Six drawn optic discs: healthy rim, large healthy cup, early notch with nerve fibre layer wedge, disc haemorrhage, advanced cupping and a pale disc that is not glaucoma', 'Drawn as right eyes. Look at the rim, not at the cup.')
 + '''<ol>
<li><strong>Size:</strong> measure the disc height with the slit beam. With a 90D lens multiply by about 1.3, with a 78D by about 1.1. Under 1.5 mm is small, over 2.2 mm is large.</li>
<li><strong>Rim:</strong> in most healthy eyes it is thickest below, then above, then nasal, and thinnest on the temporal side (ISNT). Look for a notch at 6 to 8 and 10 to 12 o'clock in a right eye.</li>
<li><strong>Nerve fibre layer:</strong> use green light. A dark wedge that reaches the disc edge is damage.</li>
<li><strong>Haemorrhage:</strong> a thin splinter that crosses the disc edge. It lasts weeks, so look every time.</li>
<li><strong>Around the disc:</strong> beta-zone atrophy next to a thin rim. Compare with the other eye: a difference of 0.2 or more in the cup needs an explanation.</li>
</ol>
<p>Practise in the <a href="optic-disc-cup-disc-ratio-glaucoma-simulator.html">optic disc simulator</a>.</p>'''
 + H3('pg-ddx', 'Is it really primary open-angle glaucoma?') + '<p>"Primary" is a diagnosis you reach after ruling out the others. One extra minute at the slit lamp does it.</p>' + table(['Look for', 'If present, think of', 'Why it matters'], [
 ['Angle not visible on gonioscopy', 'Primary angle closure', 'Needs laser or lens surgery, not only drops. In EAGLE, taking out the clear lens did better than laser iridotomy in people of 50 or over with angle-closure glaucoma, or closure with IOP of 30 or more'],
 ['White flakes on the lens or pupil edge', 'Pseudoexfoliation glaucoma', 'Higher, swinging pressure; faster loss'], ['Pigment on the endothelium, dark meshwork, slits in the mid-iris', 'Pigment dispersion', 'Young myopic men; responds well to laser, with a risk of a spike'],
 ['Steroid by any route', '<a href="steroid-induced-glaucoma.html">Steroid-induced glaucoma</a>', 'Stopping it may cure the pressure'], ['Iris tear, one eye only, old injury', 'Angle recession', 'Can appear decades later'],
 ['Red episcleral veins', 'Raised venous pressure, carotid-cavernous fistula', 'Needs scans, not drops'], ['Rim pale but not lost, loss of colour, vertical edge on the field, age under 50', 'Compressive or other optic neuropathy', 'MRI of the brain and orbits']])),
 ('Follow-up</h3>', 'before', H3('pg-target', 'Setting and checking the target') + '''<ul>
<li><strong>Start from the untreated pressure</strong>, measured at least twice, at different times of day if you can.</li>
<li><strong>A first target:</strong> about 20 to 25% lower for early damage, 30% or more for moderate, and low teens for advanced damage or loss near fixation. These are starting points: age, life expectancy and the speed of loss move them.</li>
<li><strong>Review the target every year.</strong> If fields and OCT are stable, it was low enough. If not, go lower, even if the number looks good.</li>
<li><strong>Drops or laser first?</strong> In LiGHT at 6 years, 69.8% of eyes that had laser first were at target with no drops or surgery. Fewer of them got worse (19.6% against 26.8% with drops first), and fewer needed trabeculectomy (13 against 32 eyes).</li>
</ul>
<p>Work through it on the <a href="target-iop-glaucoma.html">target IOP</a> and <a href="glaucoma-medications-chart.html">glaucoma medicines</a> pages.</p>''' + H3('pg-write', 'Write it like this') + write('First assessment', 'Right eye: IOP 26 mmHg untreated (24 last week, 9 am), cornea 512 µm. Angle open to the scleral spur 360°, light pigment, no recession. Disc height 1.8 mm, cup 0.75 vertical, notch at 7 o’clock with a wedge defect, no haemorrhage. OCT thin below. 24-2: upper nasal step, MD −4.1 dB, repeated. No steroid, no PXF. Early POAG. Target 18 or less. Offered SLT or a prostaglandin; chose SLT. Review 6 weeks. Told brothers and sisters to be checked.'))])

# ---------------------------------------------------------------- 9 DR
DEEP['diabetic-retinopathy-guide.html'] = dict(style='h3', sources=[
 S('Lim JI et al. Diabetic Retinopathy Preferred Practice Pattern. Ophthalmology 2025;132:P75-P162', '10.1016/j.ophtha.2024.12.020'),
 'Wilkinson CP et al. Proposed international clinical diabetic retinopathy and diabetic macular oedema disease severity scales. Ophthalmology 2003;110:1677-82'],
 cards=[('IRMA or new vessel?', ['IRMA: inside the retina, does not cross major vessels, leaks little', 'New vessel: on the surface, crosses vessels, leaks a lot']), ('Severe NPDR: next visit', ['3 to 4 months']), ('Moderate NPDR: next visit', ['6 to 12 months'])],
 quiz=[('Definite venous beading in two quadrants with no new vessels. The grade is:', ['Mild NPDR', 'Moderate NPDR', 'Severe NPDR', 'PDR'], 2, 'Any one part of the 4-2-1 rule is enough.'),
 ('Fine twisted vessels stay within the retina and do not cross the main vessels. They are:', ['NVE', 'IRMA', 'Collaterals after laser', 'Drusen'], 1, 'New vessels lie on the surface, cross other vessels and leak.'),
 ('A patient with severe NPDR and no macular oedema should normally be seen again in:', ['2 years', '12 months', '3 to 4 months', '1 week'], 2, 'The American guideline (2025) gives 3 to 4 months.'),
 ('Centre-involving oedema with vision of 6/6. A sound first plan is:', ['Immediate vitrectomy', 'Close observation, and treat if vision falls', 'Scatter laser', 'No follow-up'], 1, 'Protocol V showed similar outcomes with observation, laser or aflibercept at 2 years.')],
 blocks=[('International (ICDR) classification', 'before', H3('dr-lesions', 'Know the eight lesions') + fig('diabetic-retinopathy-lesions', 'Eight drawings: microaneurysms, dot and blot haemorrhages, hard exudates, cotton wool spots, venous beading, IRMA, new vessels at the disc and new vessels elsewhere', 'Grading is only naming what you see. If you can name these eight, the tables below follow.')
 + table(['Lesion', 'Where it is', 'What it tells you'], [
 ['Microaneurysm', 'Capillary wall, inner retina', 'The first sign. Alone, it means mild NPDR'], ['Dot and blot haemorrhage', 'Deep retina', 'Count per quadrant for the 4-2-1 rule'],
 ['Flame haemorrhage', 'Nerve fibre layer', 'If there are many, check the blood pressure'], ['Hard exudate', 'Outer plexiform layer', 'Old leak. A ring points to the leak in its centre'],
 ['Cotton wool spot', 'Nerve fibre layer', 'A small infarct. Many of them: think of high blood pressure'], ['Venous beading', 'Large veins', 'Strong sign of ischaemia and of coming new vessels'],
 ['IRMA', 'Inside the retina', 'Ischaemia. Does not cross vessels, leaks little'], ['New vessels', 'On the surface, into the vitreous', 'PDR. Cross vessels, leak and bleed']])),
 ('High-risk PDR (Diabetic Retinopathy Study)', 'before', fig('diabetic-retinopathy-4-2-1', 'Three fundus drawings: haemorrhages in four quadrants, venous beading in two quadrants and IRMA in one quadrant', 'Go round the quadrants in the same order each time: haemorrhages, beading, IRMA. Any one of the three is enough.', 720)),
 ("Systemic control: the ophthalmologist's job too", 'before', H3('dr-follow', 'When to see the patient again') + '<p>From the American Academy guideline (2025). Shorten the gap in pregnancy, after a rapid fall in HbA1c, with poor control or poor attendance.</p>' + table(['What you found', 'Next visit'], [
 ['No retinopathy, or mild NPDR, no oedema', '12 months'], ['Moderate NPDR, no oedema', '6 to 12 months'], ['Severe NPDR', '3 to 4 months'], ['PDR, not high risk', '3 to 4 months'], ['High-risk PDR', 'Laser or anti-VEGF now, then 2 to 4 months'],
 ['Oedema away from the centre, mild or moderate NPDR', '3 to 6 months'], ['Oedema away from the centre, severe NPDR or PDR', '2 to 4 months'], ['Oedema at the centre, any grade', '1 month']]) + '<p>For a dated plan use the <a href="diabetic-retinopathy-grading-follow-up-calculator.html">grading and follow-up calculator</a>.</p>'
 + H3('dr-routine', 'A two-minute routine with the 90D') + '''<ol>
<li><strong>Before dilating:</strong> look at the pupil edge for new vessels. If in doubt, do gonioscopy.</li>
<li><strong>Disc:</strong> any fine loops on it or within one disc diameter? That is NVD.</li>
<li><strong>Four arcades:</strong> follow each vein out. Beading? A tuft crossing it?</li>
<li><strong>Four quadrants:</strong> count haemorrhages; look for IRMA next to pale, featureless retina.</li>
<li><strong>Macula:</strong> thickening in stereo, exudates, then OCT.</li>
<li><strong>Vitreous:</strong> blood, or a grey band pulling on the retina.</li></ol>''' + H3('dr-write', 'Write it like this') + write('Example', 'Type 2 diabetes 14 years, HbA1c 9.1%, BP 150/90. Right: VA 6/9. No iris vessels. Haemorrhages over 20 in all four quadrants, venous beading upper and lower temporal, no IRMA, no new vessels. OCT: no oedema at the centre, 268 µm. Severe NPDR, no centre-involving DME. Letter to physician about sugar and pressure. Laser discussed because the patient lives far away. Review 3 months.'))])

# ---------------------------------------------------------------- 10 RD
DEEP['retinal-detachment-guide.html'] = dict(style='h3', sources=[
 S('Hollands H et al. Acute-onset floaters and flashes: is this patient at risk for retinal detachment? JAMA 2009;302:2243-9', '10.1001/jama.2009.1714'),
 S('Hillier RJ et al. The Pneumatic Retinopexy versus Vitrectomy for the Management of Primary Rhegmatogenous Retinal Detachment Outcomes Randomized Trial (PIVOT). Ophthalmology 2019;126:531-9', '10.1016/j.ophtha.2018.11.014'),
 S('Kim SJ et al. Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration Preferred Practice Pattern. Ophthalmology 2025;132:P163-P196', '10.1016/j.ophtha.2024.12.023'),
 'Lincoff H, Gieser R. Finding the retinal hole. Arch Ophthalmol 1971;85:565-9'],
 cards=[('Retinal detachment or retinoschisis?', ['Schisis: smooth dome, usually lower temporal, both eyes, absolute field defect', 'Detachment: corrugated, pigment in the vitreous, relative defect']), ('PIVOT in one line', ['Gas in the clinic: 4.9 letters better at 1 year', 'But fixed at the first attempt in 81%, against 93% with vitrectomy'])],
 quiz=[('The retina is smooth and domed, the fluid moves when the patient lies down and there is no break. This is:', ['Rhegmatogenous', 'Tractional', 'Exudative', 'Retinoschisis'], 2, 'Shifting fluid means exudative. Look for a tumour, VKH, scleritis.'),
 ('A detachment reaches 1 o’clock on the temporal side and stops at 5 o’clock. Look for the break first:', ['At 6 o’clock', 'Within 1½ clock hours of the highest edge', 'At the disc', 'In the fellow eye'], 1, 'This holds in about 98% of upper one-sided detachments.'),
 ('An asymptomatic operculated hole in a healthy eye is usually:', ['Lasered at once', 'Observed', 'Treated by vitrectomy', 'Treated with gas'], 1, 'The vitreous has already let go. Teach the warning signs.')],
 blocks=[('Finding the primary break: Lincoff rules', 'before', fig('retinal-detachment-three-types', 'Three cross-section drawings of the eye: rhegmatogenous detachment with a break, tractional detachment with a membrane and exudative detachment with a leaking lesion', 'A break, a pull or a leak. The shape of the retina usually tells you which before you find the cause.')
 + H3('rd-mimic', 'What else looks like a detachment?') + table(['Condition', 'How it differs'], [
 ['Retinoschisis', 'Thin, smooth, transparent dome, often lower temporal and in both eyes. No pigment in the vitreous. Absolute field defect. OCT shows a split inside the retina'],
 ['Choroidal detachment', 'Brown, solid domes that stop at the vortex veins; ora visible without depression; low pressure. B-scan settles it'], ['Vitreous haemorrhage or membranes', 'Mobile, no vessels on the surface. B-scan'],
 ['Choroidal mass', 'Solid, does not move, colour under the retina. B-scan, and refer'], ['White without pressure', 'Flat and pale, with a sharp scalloped edge']])),
 ('Urgency: is the macula on or off?', 'before', fig('lincoff-rules', 'Four fundus drawings showing where to look for the retinal break in upper, total, lower shallow and lower bullous detachments', 'Draw the edge of the fluid first. Blue is detached retina, the red dot is the likely break and yellow marks the search area.')),
 ('Choosing the operation', 'before', H3('rd-first', 'The first hour: what the resident does') + '''<ol>
<li><strong>Ask:</strong> flashes, floaters, curtain; which side it started; the hour the centre went; myopia, injury, surgery, family; last meal and blood thinners.</li>
<li><strong>Test:</strong> vision, field to confrontation, pupils (RAPD in a large detachment), pressure (often low).</li>
<li><strong>Look:</strong> pigment behind the lens, then both eyes with the indirect and depression.</li>
<li><strong>Draw:</strong> edges of the fluid, every break, lattice, and whether the macula is on. OCT if you are unsure.</li>
<li><strong>B-scan</strong> if you cannot see in.</li>
<li><strong>Call the retina team now</strong>, keep the patient fasting if surgery could be today, and position: lie on the side of the detachment with the break lowest.</li></ol>
<p>The step-by-step pathway is in the <a href="flashes-floaters-retinal-detachment-protocol.html">flashes and floaters protocol</a>.</p>'''),
 ('Proliferative vitreoretinopathy (PVR)', 'before', H3('rd-pivot', 'Gas in the clinic or vitrectomy? The PIVOT trial') + table(['At 12 months', 'Pneumatic retinopexy', 'Vitrectomy'], [
 ['Vision', '4.9 letters better', ''], ['Fixed with the first procedure', '80.8%', '93.2%'], ['Phakic eyes that needed cataract surgery', '16%', '65%']]) + '<p>So gas gives slightly better vision and far less cataract, but one in five patients needs a second procedure. It suits a patient who can hold a head position and will come back.</p>'),
 ('Prophylaxis: which lesions to laser', 'after-section', H3('rd-breaks', 'Break by break: treat or watch?') + '<p>From the American Academy guideline (2025):</p>' + table(['Lesion', 'Usual advice'], [
 ['New horseshoe tear with symptoms', 'Treat promptly'], ['New dialysis with symptoms', 'Treat promptly'], ['Break after an injury', 'Usually treat'], ['Operculated hole with symptoms', 'May not need treatment; treat if traction remains on a vessel or the edge'],
 ['Horseshoe tear without symptoms', 'Consider treatment unless it is clearly old (pigmented)'], ['Dialysis without symptoms', 'No agreement; many treat'], ['Operculated or atrophic hole without symptoms', 'Rarely treated'],
 ['Lattice, with or without holes', 'Not treated, unless a PVD causes a horseshoe tear'], ['Lattice in the fellow eye of a detachment', 'No agreement; discuss with the retina team']])
 + H3('rd-write', 'Write it like this') + write('Example', 'Left eye, −6 D, phakic. Floaters 5 days, lower nasal curtain since yesterday, centre still clear. VA 6/9. Pigment behind the lens. Bullous detachment from 12 to 4 o’clock, horseshoe tear at 1 o’clock, one disc diameter. Macula on, OCT confirms. No PVR. Lattice at 6 o’clock, flat. Right eye: no break with depression. Retina team told at 11:15. Fasting since 8. Lying on the left side.'))])

# ---------------------------------------------------------------- 11 uveitis
DEEP['uveitis-made-easy.html'] = dict(style='h3', sources=[
 S('Jabs DA et al. Standardization of uveitis nomenclature for reporting clinical data. Am J Ophthalmol 2005;140:509-16', '10.1016/j.ajo.2005.03.057')],
 blocks=[('Pattern → likely causes → tests', 'before', fig('uveitis-cells-and-kps', 'Drawn one millimetre slit beams with 3, 10, 20, 38 and 64 cells for SUN grades 0.5+ to 4+, and two drawings of fine and mutton-fat keratic precipitates', 'Each square holds the number of cells written below it. Count one field at the highest light in a dark room, then compare.')),
 ('Quick cause lists', 'before', H3('uv-first', 'The first visit in eight steps') + '''<ol>
<li><strong>Ask the pattern:</strong> first or repeat attack, one eye or both, sudden or slow.</li>
<li><strong>Ask the body:</strong> back pain in the morning, joints, skin, mouth or genital ulcers, cough, bowel, headache, hearing, cold sores or shingles, TB contact, sexual history, pets, travel, drugs, injury and surgery.</li>
<li><strong>Before dilating:</strong> vision, pressure, corneal sensation, iris atrophy, nodules, angle.</li>
<li><strong>Count cells and flare</strong> and draw the precipitates.</li>
<li><strong>Dilate and break synechiae.</strong> Then look at the vitreous and the whole fundus of both eyes. Anterior uveitis is a diagnosis you may make only after seeing the back of the eye.</li>
<li><strong>OCT</strong> for cystoid oedema if vision is worse than the chamber explains.</li>
<li><strong>Name it</strong> with the SUN words: site, onset, length, course, one eye or both, granulomatous or not.</li>
<li><strong>Test for the pattern,</strong> treat, and fix the next date.</li></ol>'''
 + H3('uv-pressure', 'What the pressure tells you') + table(['Pressure', 'Think of'], [
 ['Low', 'Usual in acute uveitis: the ciliary body makes less fluid. Very low: cyclitic membrane, choroidal or retinal detachment'], ['High on day one', 'Herpes simplex or zoster, CMV, toxoplasma, Posner–Schlossman, sarcoid, lens-induced'],
 ['Rises after 2 to 6 weeks of drops', 'Steroid response: <a href="steroid-induced-glaucoma.html">see the steroid page</a>'], ['High with a shallow chamber', 'Pupil block from 360° synechiae (iris bombé): laser iridotomy']])
 + H3('uv-tests', 'Who needs tests?') + '''<ul>
<li><strong>May wait:</strong> first attack, one eye, mild, not granulomatous, healthy adult, back of the eye normal. Many centres still send syphilis serology.</li>
<li><strong>Test now:</strong> both eyes, granulomatous, repeat or chronic, severe or with hypopyon, any posterior or intermediate disease, a child, or anyone who will need steroid tablets.</li>
<li><strong>Core set in India:</strong> blood count, ESR or CRP, syphilis serology (a treponemal test), chest X-ray, and a Mantoux or IGRA. Add HIV before strong immune drugs. Add the rest by pattern.</li>
<li><strong>A positive Mantoux or IGRA shows exposure, not the cause.</strong> Read it with the eye signs and the chest.</li></ul>'''
 + '<div class="dr-flag"><p><strong>Same-day senior review</strong></p><ul><li>Hypopyon after surgery or an injection: endophthalmitis until proved otherwise.</li><li>White patches in the outer retina with vitritis: acute retinal necrosis.</li><li>Any uveitis in an only eye, or vision under 6/60.</li></ul></div>'),
 ('Treatment in steps', 'after-section', H3('uv-start', 'Starting drops for acute anterior uveitis') + '''<ul>
<li><strong>Start strong.</strong> Prednisolone acetate 1%, shaken well, every hour while awake, with an ointment at night. Weak dosing is a common reason for "failure".</li>
<li><strong>Cycloplegic:</strong> cyclopentolate 1% three times a day or homatropine 2% twice a day, to ease pain and keep the pupil moving.</li>
<li><strong>See again in 3 to 7 days.</strong> A two-step fall in cells is a good response. Then taper slowly over about 6 weeks: for example 6, 4, 3, 2 and 1 drops a day, a week each.</li>
<li><strong>Do not stop suddenly,</strong> and do not chase flare. Flare can stay for months in a damaged eye; cells guide treatment.</li>
<li><strong>No response in a week or two:</strong> check that the drops are used, then think again about infection, a masquerade, or an injection beside the eye.</li>
<li><strong>Hold steroid if you suspect herpes with an epithelial defect,</strong> and cover with an antiviral.</li></ul>
<p>The full plan is in the <a href="acute-anterior-uveitis-protocol.html">acute anterior uveitis protocol</a>.</p>''' + H3('uv-write', 'Write it like this') + write('Example', 'Right eye, third attack in 2 years, last one in the left. Sudden pain 2 days. Morning back stiffness. VA 6/18, IOP 9. Fine precipitates, cells 3+, flare 2+, fibrin at the pupil, synechiae 4 to 7 o’clock, broken with drops. Vitreous 0.5+ spill-over. Fundus normal in both eyes, OCT dry. Acute, recurrent, alternating, non-granulomatous anterior uveitis, likely HLA-B27. Sent: HLA-B27, syphilis serology, chest X-ray; letter to rheumatology. Prednisolone hourly, cyclopentolate three times a day. Review 4 days.'))])
