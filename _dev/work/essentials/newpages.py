# The four new Residency Essentials pages (25 Dec 2026).
from lib import *
NEWPAGES = []
def q(*r): return [dict(q=a, o=b, a=c, e=d) for a, b, c, d in r]

# ================================================================= CATARACT
NEWPAGES.append(dict(file='cataract-diagnosis-grading-work-up.html',
 title='Cataract: Diagnosis, Grading and Work-up Before Surgery (with Quiz)', short='Cataract Work-up',
 desc='Cataract for ophthalmology residents: types with labelled drawings, symptoms that match each type, how to grade, when cataract does not explain the vision, tests when the fundus is hidden, indications for surgery, biometry checks, counselling, post-operative visits, a model note and a quiz.',
 hub=('Lens & Cataract', 'lens.html'), aud='PO', subs=['L'], use=['K', 'Q'],
 key=['<strong>Match the symptom to the opacity:</strong> glare and poor reading mean posterior subcapsular; distance blur with easier reading means nuclear; glare from headlights means cortical.',
  '<strong>Ask whether the cataract explains the vision.</strong> If it does not, look for the macula, the nerve or the cornea before you book surgery.',
  '<strong>Operate for need, not for the grade:</strong> surgery is right when vision no longer meets the patient’s needs and is likely to improve.',
  '<strong>Never miss</strong> pseudoexfoliation, a posterior polar opacity, a loose lens, a small pupil, corneal guttae and a past or present tamsulosin prescription.',
  '<strong>No fundus view means a B-scan,</strong> light projection in four quadrants and a RAPD check.'],
 body='''
<p class="lead">Cataract is the condition you will see most and operate on first. The diagnosis is easy. The skill is in saying how much of the blur it explains, spotting the eye that will be difficult, and helping the patient choose. This page covers the clinic side, from the first look to the first visits after surgery. For the operation itself, start with the <a href="phaco-steps-beginners.html">phaco steps</a>.</p>
''' + H2('cw-history', 'History: seven questions') + '''
<ol>
<li><strong>What can you no longer do?</strong> Reading, driving at night, cooking, stairs, work. Write the answer in the patient's words: it is the reason for surgery.</li>
<li><strong>How fast?</strong> Cataract takes months to years. A change over days or weeks needs another explanation.</li>
<li><strong>One eye or both?</strong> One eye only: ask about injury, uveitis, steroid drops, retinal surgery, and vision in childhood.</li>
<li><strong>Glare, haloes, faded colour, double vision in one eye?</strong></li>
<li><strong>Glasses changed often?</strong> A growing minus is a nuclear cataract until proved otherwise.</li>
<li><strong>Health and drugs:</strong> diabetes, steroids, tamsulosin or a similar prostate drug even years ago, blood thinners, breathlessness lying flat, tremor, hearing.</li>
<li><strong>Eye history:</strong> laser for glasses, squint, injury, glaucoma, injections, the result in the first eye.</li>
</ol>''' + H2('cw-types', 'Types: what they look like and how they feel') + fig('cataract-types', 'Six drawings: nuclear sclerosis, cortical spokes, posterior subcapsular plaque, posterior polar opacity with rings, white mature cataract and pseudoexfoliation on the lens', 'Use a slit beam for the nucleus and retroillumination for everything else. The last picture is not a cataract, but it changes the operation.')
 + table(['Type', 'Complaint', 'Clue on testing', 'Think of'], [
 ['Nuclear', 'Distance blur, faded blues; reading may become easier', 'Myopic shift; pinhole helps early', 'Age, smoking, past vitrectomy'],
 ['Cortical', 'Glare from headlights, double vision in one eye', 'Often good acuity until spokes reach the centre; astigmatism may change', 'Age, sunlight, diabetes'],
 ['Posterior subcapsular', 'Glare, poor reading, worse in bright light', 'Near worse than distance; acuity falls with a bright light; easy to miss without dilating', 'Steroids, diabetes, uveitis, radiation, younger age'],
 ['Posterior polar', 'Glare, often since youth', 'Round dense central plaque with rings', 'May be inherited; the capsule can be weak or open'],
 ['White or mature', 'Hand movements or light perception', 'No red glow. Swollen lens: shallow chamber, high pressure', 'Capsule under pressure; B-scan needed'],
 ['Christmas tree, star or rosette', 'Few or mild', 'Coloured crystals; petals under the capsule', 'Myotonic dystrophy; injury']])
 + H2('cw-exam', 'Examination in order') + '''
<ol>
<li><strong>Vision:</strong> unaided, with glasses, with pinhole, and near. Then a fresh refraction: new glasses may be enough for now.</li>
<li><strong>Glare test</strong> if the complaint is bigger than the acuity loss. Repeat the acuity with a bright light beside the chart.</li>
<li><strong>Pupils before drops:</strong> cataract alone, even a white one, does not cause a RAPD. If there is one, find the reason.</li>
<li><strong>Lids and tear sac:</strong> treat blepharitis and a discharging sac first. Dry eye spoils both the biometry and the result.</li>
<li><strong>Cornea:</strong> guttae, scars, old refractive surgery flaps.</li>
<li><strong>Chamber and pressure:</strong> depth, gonioscopy if shallow, uveitis.</li>
<li><strong>Dilate:</strong> write the pupil size. Look for white flakes, a trembling lens, a missing segment of zonule.</li>
<li><strong>Grade the lens</strong> by layer and say which scale. Practise in the <a href="cataract-grading-locs-iii-simulator.html">LOCS III simulator</a>.</li>
<li><strong>Fundus:</strong> disc, macula, periphery, both eyes. A macular OCT before surgery finds membranes and early AMD that the view through a cataract hides.</li>
</ol>''' + H2('cw-explain', 'Does the cataract explain the vision?') + '<p>A simple rule helps: if your view of the fundus is much better than the patient’s vision, the cataract is not the whole story.</p>'
 + table(['Finding', 'Look for'], [
 ['RAPD', 'Glaucoma, optic neuropathy, large retinal disease'], ['Mild cataract, vision 6/36, pinhole does not help', 'Macular disease on OCT, amblyopia, keratoconus, optic nerve disease'],
 ['Lines look bent', 'Epiretinal membrane or wet AMD: scan before surgery'], ['Pinhole makes vision worse', 'Central opacity or macular disease'],
 ['One eye never saw well', 'Amblyopia: promise less'], ['Loss over days', 'Vein occlusion, haemorrhage, detachment, wet AMD']])
 + H2('cw-noview', 'When you cannot see the fundus') + '''
<ul>
<li><strong>Light perception and projection</strong> in all four quadrants, one eye at a time, with the other fully covered.</li>
<li><strong>Pupil reactions,</strong> using the reverse method if one pupil is stuck.</li>
<li><strong>B-scan</strong> for detachment, vitreous blood, mass and a deep staphyloma: see <a href="bscan-ultrasound-patterns.html">B-scan patterns</a>.</li>
<li><strong>Colour and two-light separation</strong> give a rough idea of the macula. No test promises it.</li>
<li><strong>Ask about the past:</strong> "Did this eye read before the cataract?" is often the best test.</li>
</ul>''' + H2('cw-when', 'When to operate') + '''
<p>These points follow the American Academy of Ophthalmology’s cataract guidance.</p>
<ul>
<li><strong>Main reason:</strong> vision no longer meets the patient’s needs, and surgery offers a reasonable chance of improvement.</li>
<li><strong>Other reasons:</strong> a large difference between the two eyes; a lens that hides a retina needing care; inflammation, glaucoma or angle closure caused by the lens.</li>
<li><strong>Not now if:</strong> glasses give the vision the patient needs; surgery is not expected to help; the patient cannot safely have it, cannot arrange aftercare, or has not agreed.</li>
</ul>
<p>There is no need to wait for a cataract to be "ripe". A harder nucleus means more ultrasound energy and more risk to the cornea.</p>'''
 + H2('cw-tests', 'Tests before surgery') + table(['Test', 'Why', 'Check'], [
 ['Optical biometry, both eyes', 'Power of the lens implant', 'Two eyes within 0.3 mm in length and 1 D in corneal power, or explain why. Repeat if the signal is poor'],
 ['Topography', 'Regular or irregular astigmatism', 'Needed for toric and premium lenses, and after refractive surgery'],
 ['Endothelial count', 'Guttae, past surgery, a very hard lens', 'Look at shape as well as number'], ['Macular OCT', 'Hidden macular disease', 'Before any promise about vision, and always before a multifocal lens'],
 ['B-scan', 'No fundus view', 'As above'], ['Blood pressure, blood sugar, INR if on warfarin', 'Safety on the day', 'Follow local rules']])
 + '''<p><strong>Routine blood tests and ECG for everyone do not make surgery safer.</strong> A Cochrane review of 21,531 operations found the same number of medical problems with or without them (353 against 354). Ask, examine, and test those who need it: see <a href="medical-fitness-before-eye-surgery.html">fitness for eye surgery</a>.</p>
<p>Details on lens power: <a href="biometry-checklist.html">biometry checklist</a>, <a href="biometry-rules-of-thumb.html">rules of thumb</a>, <a href="post-refractive-iol-calculation.html">after LASIK</a>.</p>'''
 + '<div class="dr-flag"><p><strong>Write these on the front of the case sheet</strong></p><ul><li>Pseudoexfoliation or loose lens</li><li>Tamsulosin, or a pupil under 5 to 6 mm when dilated</li><li>Posterior polar cataract: no hydrodissection</li><li>White or brown lens; guttae; very short or very long eye</li><li>Only seeing eye; cannot lie flat; blood thinner</li></ul></div><p>What to do about each one is in the <a href="cataract-preop-risk-checklist.html">pre-operative risk checklist</a>.</p>'
 + H2('cw-talk', 'The talk before surgery') + '''
<ul>
<li><strong>Aim:</strong> "Would you like to see far without glasses and use glasses to read, or the other way round?" Explain that most people still need glasses for something.</li>
<li><strong>Benefit:</strong> what is likely in this eye, with this macula and nerve.</li>
<li><strong>Risk in plain numbers from your own unit’s audit:</strong> infection, capsule tear, dropped lens, detachment, swelling of the macula, a second operation, and very rarely loss of the eye.</li>
<li><strong>Later:</strong> clouding behind the implant is common and is cleared by a short laser treatment.</li>
<li><strong>Drops,</strong> no rubbing, no water in the eye, and the four warning signs: pain, redness, falling vision, more floaters.</li>
</ul>''' + H2('cw-post', 'After surgery: what to look for and when') + table(['Visit', 'Look for', 'Act on'], [
 ['Within 24 hours in high-risk or only eyes, within 48 hours in others', 'Vision, wound, pressure, corneal swelling, depth of the chamber, implant in place', 'Pressure over 30: treat. Leak: shield, lens or suture'],
 ['Days 2 to 7', 'Pain, falling vision, cells, hypopyon', 'Endophthalmitis until proved otherwise: <a href="post-cataract-endophthalmitis-protocol.html">protocol</a>, same hour'],
 ['Weeks 3 to 6', 'Refraction, cells, pressure on steroid drops, macula', 'Vision drops at 4 to 8 weeks: OCT for macular oedema'],
 ['Months to years', 'Slow blur or glare', 'Clouding of the capsule: YAG laser, after a dilated retinal check']])
 + H2('cw-write', 'Write it like this') + write('Clinic note', 'Right eye worse than left, 18 months. Cannot read a newspaper or drive at night. On tamsulosin 3 years; diabetes, HbA1c 7.4%. VA right 6/24, pinhole 6/18, N12; left 6/12. Refraction right −2.50 (was −0.75). No RAPD. Right lens: NO 3.5, NC 3.2, C 1.0, P 1.8. Pupil 5 mm dilated, no PXF, no phacodonesis. Cornea clear, IOP 15. Disc 0.4, no retinopathy, OCT normal. Cataract explains the vision. Plan: right phaco and IOL, aim −0.25, topical, iris hooks ready for floppy iris. Risks discussed, leaflet given.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Booking surgery on the grade, without asking what the patient cannot do.</li><li>Missing a posterior subcapsular plaque because the pupil was not dilated.</li><li>Blaming the cataract when there is a RAPD.</li><li>Accepting biometry in which the two eyes differ, without repeating it.</li><li>Promising "no glasses".</li></ul></div>',
 quiz=q(('A 45-year-old on long-term prednisolone reads poorly and is blinded by sunlight, but sees 6/9 in a dim room. Which opacity fits?', ['Nuclear', 'Posterior subcapsular', 'Cortical at the edge', 'Anterior polar'], 1, 'It sits at the nodal point of the eye, and a small pupil in bright light or reading makes it worse.'),
  ('A patient with a white cataract has a definite RAPD in that eye. The best conclusion is:', ['Normal with a dense cataract', 'There is retinal or optic nerve disease as well', 'The pupil was dilated', 'The other eye has a cataract'], 1, 'A cataract alone does not cause a RAPD.'),
  ('Which finding means you should avoid hydrodissection?', ['Nuclear sclerosis', 'Posterior polar cataract', 'Cortical spokes', 'Arcus'], 1, 'The posterior capsule may be weak or already open.'),
  ('An 80-year-old has a new myopic shift of −2 D and says reading is easier. The cause is most likely:', ['Diabetes tablets', 'Nuclear sclerosis', 'Macular hole', 'Keratoconus'], 1, 'The denser nucleus bends light more: "second sight".'),
  ('The fundus cannot be seen. Which set of tests is most useful before surgery?', ['ECG and chest X-ray', 'B-scan, pupils and light projection', 'Colour vision only', 'Gonioscopy only'], 1, 'They look for a detachment, a mass and poor nerve or retinal function.'),
  ('Routine blood tests and ECG for every cataract patient:', ['Halve the risk of a heart attack', 'Do not reduce medical problems around surgery', 'Are required by law everywhere', 'Prevent endophthalmitis'], 1, 'Cochrane review of 21,531 operations: 353 against 354 events.')),
 cards=[('Nuclear cataract: typical refraction', ['Myopic shift', 'Reading gets easier for a time']), ('Posterior subcapsular: four causes', ['Steroids, diabetes, uveitis, radiation']), ('RAPD in an eye with cataract', ['Not from the cataract: look at the nerve and retina']), ('Biometry: when to repeat', ['Length differs by more than 0.3 mm between eyes', 'Corneal power differs by more than 1 D']), ('Main indication for surgery', ['Vision no longer meets the patient’s needs, and surgery is likely to help']), ('Five things to write on the front sheet', ['PXF or loose lens, tamsulosin or small pupil, posterior polar, hard lens or guttae, only eye or blood thinner'])],
 sources=['American Academy of Ophthalmology. Cataract in the Adult Eye Preferred Practice Pattern (2021), and Cataract and Anterior Segment summary benchmarks',
  'Chylack LT Jr et al. The Lens Opacities Classification System III. Arch Ophthalmol 1993;111:831-6',
  S('Keay L et al. Routine preoperative medical testing for cataract surgery. Cochrane Database Syst Rev 2019;CD007293', '10.1002/14651858.CD007293.pub4'),
  S('Wallace DK et al. Comprehensive Adult Medical Eye Evaluation Preferred Practice Pattern. Ophthalmology 2026;133:P202-P236', '10.1016/j.ophtha.2025.12.031')],
 rel=[('cataract-grading-locs-iii-simulator.html', 'Cataract grading simulator (LOCS III)'), ('cataract-preop-risk-checklist.html', 'Pre-operative risk checklist'), ('biometry-checklist.html', 'Biometry checklist'), ('practical-exam-case-cataract.html', 'Cataract long case for practicals'), ('difficult-cataract-surgery-tips.html', 'Difficult cataract surgery tips'), ('osce-cataract.html', 'Cataract OSCE stations')],
 cta=('Cataract Surgery at Sadbhaav', 'cataract-surgery.html')))

# ================================================================= DRY EYE
NEWPAGES.append(dict(file='dry-eye-diagnosis-management-residents.html',
 title='Dry Eye for Residents: Diagnosis, Staining Patterns and Stepwise Treatment (with Quiz)', short='Dry Eye for Residents',
 desc='Dry eye in the clinic for ophthalmology residents: a five-minute work-up in the right order, TFOS DEWS III criteria, corneal staining patterns with labelled drawings, finding the driver, mimics, a four-step treatment ladder, Sjögren red flags, a model note and a quiz.',
 hub=('Cornea & Refractive', 'cornea.html'), aud='POT', subs=['C'], use=['K', 'Q'],
 key=['<strong>Dry eye needs symptoms and a sign.</strong> In TFOS DEWS III (2025): OSDI-6 of 4 or more, plus a short break-up time, high osmolarity or surface staining.',
  '<strong>Read the staining pattern:</strong> between the lids, the lower third, a horizontal band, the top or all over. Each points to a different cause.',
  '<strong>Find the driver and treat that:</strong> oil, water, mucin, blink and lids, or the surface itself. Most patients have more than one.',
  '<strong>Go gentle to invasive:</strong> questions, break-up time, staining, lids, and Schirmer last.',
  '<strong>Dry mouth, joint pain or a Schirmer of 5 mm or less:</strong> look for Sjögren syndrome.'],
 body='''
<p class="lead">Dry eye fills clinics and frustrates everyone when it is treated with one bottle for all. This page gives a work-up you can finish in five minutes, shows what each staining pattern means, and sets treatment out in steps. For what changed in the 2025 report, see <a href="tfos-dews-iii-dry-eye.html">TFOS DEWS III</a>.</p>
''' + H2('de-ask', 'Ask') + '''
<ul>
<li><strong>What does it feel like?</strong> Burning, grit, tired eyes, blur that clears with a blink, and watering in wind. Itch suggests allergy or Demodex.</li>
<li><strong>When?</strong> Worse on waking: eyelid closure, Demodex, recurrent erosion. Worse by evening: evaporation, screens, low tear volume.</li>
<li><strong>Where?</strong> Air conditioning, fans, two-wheelers, screens, contact lenses.</li>
<li><strong>Drugs:</strong> antihistamines, antidepressants, isotretinoin, hormone treatment, diuretics, glaucoma drops, and eye drops bought without a prescription.</li>
<li><strong>Surgery:</strong> LASIK, cataract, lid surgery.</li>
<li><strong>Body:</strong> dry mouth, joints, rash, thyroid, diabetes, bone marrow transplant, facial palsy, sleep apnoea.</li>
<li><strong>Score it</strong> with a questionnaire, so that you can show change later.</li>
</ul>''' + H2('de-exam', 'The five-minute examination, in the right order') + '<p>Each test disturbs the tear film a little. Do the gentle ones first, or the first test spoils the next.</p>' + table(['Step', 'What to do', 'Abnormal'], [
 ['1. Watch', 'Count blinks while the patient talks. Look for incomplete blinks, exposed white below, floppy or turned lids', 'Lids do not meet; fewer than about 10 blinks a minute'],
 ['2. Break-up time, no dye', 'Placido rings or topographer', 'Under 10 seconds'],
 ['3. Osmolarity, if you have it', 'Both eyes, before any drop', '308 mOsm/L or more in either eye, or a difference over 8'],
 ['4. Tear meniscus', 'Height at the centre of the lower lid', 'Under about 0.2 mm'],
 ['5. Fluorescein', 'Wet a strip, touch the lower lid, ask for three blinks. Time the first dark spot, then grade the cornea in blue light with a yellow filter', 'Break-up under 10 seconds; more than 5 corneal spots'],
 ['6. Lissamine green', 'Wait 1 to 2 minutes, white light', 'More than 9 conjunctival spots; lid margin stain 2 mm or longer and 25% or more of its width'],
 ['7. Lids', 'Press the central lower glands with a finger. Look at the lash bases with the patient looking down', 'Cloudy or toothpaste-like oil, blocked glands, sleeves on lashes'],
 ['8. Sensation', 'Wisp of cotton, before any anaesthetic', 'Reduced: herpes, diabetes, past surgery'],
 ['9. Schirmer, last', 'Strip at the outer third of the lower lid for 5 minutes', '5 mm or less without anaesthetic is clearly low']])
 + '''<p>DEWS III needs one questionnaire and one sign: the OSDI-6 at 4 or more, with a non-invasive break-up time under 10 seconds, high osmolarity, or staining past the limits above. Let the <a href="dry-eye-diagnosis-checker-tfos-dews.html">diagnosis checker</a> do the arithmetic, and practise in the <a href="dry-eye-workup-simulator.html">work-up simulator</a>.</p>'''
 + H2('de-stain', 'What the staining pattern tells you') + fig('dry-eye-staining-patterns', 'Six drawings of corneal staining: between the lids, lower third, horizontal band, upper cornea, all over, and filaments', 'The place of the dots matters more than their number. Draw the pattern every time.')
 + H2('de-driver', 'Find the driver') + '<p>The older split into "watery" and "evaporative" has given way to a list of drivers. Tick every one that applies: each gets its own treatment.</p>' + table(['Driver', 'Clues', 'First treatment'], [
 ['Oil layer (meibomian glands)', 'Fast break-up, thick oil, foamy tears, red lid edge, rosacea', 'Heat for 10 minutes, then massage; lid cleaning; lipid drops; oral doxycycline or azithromycin if stubborn'],
 ['Water layer', 'Low meniscus, low Schirmer, filaments', 'Frequent preservative-free drops, plugs once inflammation is under control, anti-inflammatory drops'],
 ['Mucin layer', 'Breaks up at once even with a good volume; scarring; low vitamin A', 'Treat the scar disease; hyaluronate; vitamin A if low'],
 ['Blink and closure', 'Horizontal band, dry on waking, thyroid, facial palsy', 'Blink training, ointment and tape at night, lid surgery'],
 ['Lid margin disease', 'Crusts, collarettes', 'Lid cleaning; <a href="demodex-blepharitis.html">treat Demodex</a>'],
 ['Surface inflammation', 'Redness, more staining than the volume explains', 'Short steroid course, then ciclosporin or lifitegrast'],
 ['Drop toxicity', 'All-over stain, worse below; on many preserved drops', 'Stop or change to preservative-free'],
 ['Nerve pain', 'Severe pain, clear cornea; still hurts after an anaesthetic drop', 'Do not keep adding drops: treat as neuropathic pain'],
 ['Folds and shape', 'Loose conjunctival folds, pterygium, raised scar', 'Lubricate, then surgery if needed']])
 + H2('de-mimic', 'What else could it be?') + '''
<ul>
<li><strong>Allergy:</strong> itch, papillae, ropy discharge.</li>
<li><strong>Recurrent erosion:</strong> sudden sharp pain on waking, one eye. See <a href="recurrent-corneal-erosion.html">recurrent corneal erosion</a>.</li>
<li><strong>Superior limbic keratoconjunctivitis:</strong> stain and redness on top only; check the thyroid.</li>
<li><strong>Loose upper lid and snoring:</strong> floppy eyelid syndrome.</li>
<li><strong>Convergence or focusing trouble:</strong> eye strain with a healthy surface.</li>
<li><strong>One eye only:</strong> not ordinary dry eye. Look for exposure, herpes, a foreign body, canaliculitis or a lid tumour.</li>
</ul>''' + '<div class="dr-flag"><p><strong>Red flags</strong></p><ul><li>Pain with falling vision, a white spot, or thinning: treat as an ulcer.</li><li>Scarring or bands between lid and eye: pemphigoid or Stevens–Johnson syndrome.</li><li>Dry mouth, swollen glands, joint pain, Schirmer 5 mm or less: test for Sjögren syndrome (anti-Ro/SSA, ANA, rheumatoid factor) and refer. These patients have a higher risk of lymphoma.</li><li>Severe dry eye after a bone marrow transplant: graft-versus-host disease.</li></ul></div>'
 + H2('de-steps', 'Treatment in steps') + '<p>Based on the American Academy of Ophthalmology guideline (2024). Start at the step that fits the severity, and add to it; do not drop the earlier steps.</p>' + table(['Step', 'What to use'], [
 ['1', 'Explain that this is a long-term condition. Change the setting: fan, screen height, blinking, humidity. Stop drugs that dry the eye where possible. Lubricants. Warm compresses and lid cleaning'],
 ['2', 'Preservative-free lubricants. Treat Demodex (tea tree oil; lotilaner where available). Punctal plugs or moisture goggles. Ointment at night. Heating or light treatment of the glands in the clinic. Prescription drops: a short steroid course, ciclosporin, lifitegrast, perfluorohexyloctane; varenicline nasal spray; an oral macrolide or tetracycline'],
 ['3', 'Tablets that raise secretion (pilocarpine, cevimeline). <a href="autologous-serum-eye-drops-preparation.html">Serum drops</a>. Bandage or scleral lens'],
 ['4', 'Longer steroid course under close watch. Amniotic membrane. Permanent punctal closure. Lid surgery to narrow the opening']])
 + H3('de-evidence', 'What the evidence says, in plain words') + '''
<ul>
<li><strong>Omega-3 capsules:</strong> in the DREAM trial they did no better than olive oil over a year. Both groups improved (13.9 and 12.5 points on the OSDI).</li>
<li><strong>Plugs:</strong> a Cochrane review of 18 trials could not show a clear benefit. They still help some patients with low volume. Avoid them while the surface is inflamed.</li>
<li><strong>Heat devices:</strong> in the trials reviewed for DEWS III, thermal pulsation was not clearly better than warm compresses done properly. Try the cheap version first, and check that it is being done.</li>
<li><strong>Light treatment (IPL):</strong> most studies show benefit in gland disease, but more independent trials are needed. Choose settings by skin type; darker skin burns more easily.</li>
<li><strong>Ciclosporin and lifitegrast</strong> take weeks to months. Tell the patient about the sting, and that stopping at two weeks tells you nothing.</li>
</ul>''' + H2('de-surgery', 'Before cataract or laser surgery') + '''
<p>A dry surface gives false keratometry and an unhappy patient. If the stain touches the centre, or two keratometry readings differ, treat for 2 to 4 weeks and measure again. Tell the patient about the dry eye before surgery: afterwards it sounds like a complication.</p>'''
 + H2('de-talk', 'What to say to the patient') + '''
<ul>
<li>"Your eyes water because they are dry. The surface is irritated and sends out a flood of thin tears that do not stay."</li>
<li>"We can control this, but we rarely cure it. Think of it like skin that needs moisturiser."</li>
<li>"Use the drops by the clock, not only when it hurts."</li>
<li>"Heat for ten minutes, then massage towards the lashes. Two minutes under a tap does nothing."</li>
</ul>''' + H2('de-write', 'Write it like this') + write('Clinic note', 'Both eyes, 2 years, burning by evening, 9 hours of screen work. No dry mouth or joint pain. No drying drugs. OSDI-6 score 11. Blink incomplete. NIBUT right 4 s, left 5 s. Meniscus 0.3 mm. Lower third corneal stain, 12 spots each eye. Glands: thick oil, 3 of 8 open. No collarettes. Schirmer 14 mm both. Dry eye, driven by gland disease and poor blinking. Plan: heat and massage twice a day (shown), lid cleaning, lipid drops four times a day, blink breaks. Review 6 weeks with a repeat score; doxycycline if no better.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Doing Schirmer first and then calling the staining abnormal.</li><li>Adding a fifth preserved drop to an eye that is already toxic from four.</li><li>Never pressing the glands.</li><li>Putting plugs in an inflamed eye.</li><li>Missing Sjögren syndrome because nobody asked about the mouth.</li></ul></div>',
 quiz=q(('Which test should come last?', ['Non-invasive break-up time', 'Schirmer test', 'Tear meniscus', 'Fluorescein staining'], 1, 'The strip irritates the eye and would change the other tests.'),
  ('Punctate staining over the whole cornea in a patient on three preserved glaucoma drops suggests:', ['Sjögren syndrome', 'Drop toxicity', 'Exposure', 'Thyroid eye disease'], 1, 'Take away the preservative before adding more drops.'),
  ('A horizontal band of stain on the lower cornea, worse on waking, suggests:', ['Allergy', 'Incomplete closure of the lids', 'Fungal keratitis', 'High pressure'], 1, 'Check the blink, Bell’s phenomenon and closure in sleep.'),
  ('In the DREAM trial, omega-3 capsules compared with olive oil were:', ['Much better', 'No better', 'Harmful', 'Better only in men'], 1, 'Both groups improved to a similar degree.'),
  ('Severe eye pain, clear cornea, normal tears, and no relief from an anaesthetic drop. Think of:', ['Aqueous deficiency', 'Neuropathic pain', 'MGD', 'Conjunctivochalasis'], 1, 'Pain that stays after the surface is numb does not come from the surface.'),
  ('Schirmer 2 mm, filaments, dry mouth and joint pain. The next step is:', ['Stronger preserved tears', 'Tests for Sjögren syndrome and a rheumatology referral', 'LASIK', 'Antibiotic drops only'], 1, 'Send anti-Ro/SSA, ANA and rheumatoid factor.')),
 cards=[('DEWS III: two things needed', ['OSDI-6 of 4 or more', 'One sign: break-up under 10 s, osmolarity 308 or more (or difference over 8), or staining']), ('Staining positive when', ['More than 5 corneal spots', 'More than 9 conjunctival spots', 'Lid margin 2 mm or longer and 25% wide']), ('Lower third stain', ['Lid margin and gland disease', 'Drops pooling']), ('Upper cornea stain', ['Superior limbic keratoconjunctivitis', 'Particle under the lid', 'Floppy lid']), ('Filaments', ['Severe water deficiency, ptosis or patching, exposure']), ('Order of tests', ['Watch, break-up time, osmolarity, meniscus, fluorescein, lissamine, lids, Schirmer'])],
 sources=[S('Wolffsohn JS et al. TFOS DEWS III: Diagnostic Methodology. Am J Ophthalmol 2025;279:387-450', '10.1016/j.ajo.2025.05.033'),
  S('Jones L et al. TFOS DEWS III: Management and Therapy. Am J Ophthalmol 2025;279:289-386', '10.1016/j.ajo.2025.05.039'),
  S('Amescua G et al. Dry Eye Syndrome Preferred Practice Pattern. Ophthalmology 2024;131:P1-P49', '10.1016/j.ophtha.2023.12.041'),
  S('Dry Eye Assessment and Management Study Research Group. n-3 fatty acid supplementation for the treatment of dry eye disease (DREAM). N Engl J Med 2018;378:1681-90', '10.1056/NEJMoa1709691'),
  'Ervin AM, Law A, Pucker AD. Punctal occlusion for dry eye syndrome. Cochrane Database Syst Rev 2017;CD006775'],
 rel=[('dry-eye-workup-simulator.html', 'Dry eye work-up simulator'), ('dry-eye-diagnosis-checker-tfos-dews.html', 'Dry eye diagnosis checker'), ('tfos-dews-iii-dry-eye.html', 'TFOS DEWS III: what changed'), ('artificial-tears-guide.html', 'Artificial tears guide'), ('demodex-blepharitis.html', 'Demodex blepharitis'), ('recurrent-corneal-erosion.html', 'Recurrent corneal erosion')],
 cta=('Dry Eye Treatment at Sadbhaav', 'dry-eye-treatment.html')))

# ================================================================= AMD
NEWPAGES.append(dict(file='age-related-macular-degeneration-diagnosis-staging.html',
 title='Age-Related Macular Degeneration: Diagnosis, Staging and Follow-up for Residents (with Quiz)', short='AMD Diagnosis and Staging',
 desc='AMD for ophthalmology residents: how to size drusen against a vein, the Beckman stages with labelled drawings, dry against wet AMD, which scan to order, AREDS2 and who should take it, mimics, treatment in outline, follow-up intervals, a model note and a quiz.',
 hub=('Retina', 'retina.html'), aud='PO', subs=['R'], use=['K', 'Q'],
 key=['<strong>Size the drusen.</strong> A large vein at the disc edge is about 125 µm wide: a druse that wide or wider is large.',
  '<strong>Stage by drusen and pigment (Beckman):</strong> small only is normal ageing; medium is early; large, or pigment change with medium drusen, is intermediate; atrophy or new vessels are late.',
  '<strong>New distortion is wet AMD until an OCT says otherwise.</strong> Scan the same day.',
  '<strong>AREDS2 supplements are for intermediate AMD, or late AMD in one eye.</strong> Not for early disease, and not for prevention in healthy eyes.',
  '<strong>In Indian and other Asian eyes</strong> with a large bleed and few drusen, think of polypoidal disease.'],
 body='''
<p class="lead">Two questions decide what happens to a patient with drusen: what stage is it, and is it wet? This page answers both, then covers supplements, follow-up and the conditions that imitate AMD. Injection drugs and trial results are on the <a href="amd.html">AMD treatment</a> page, and the step-by-step pathway is in the <a href="wet-amd-protocol.html">wet AMD protocol</a>.</p>
''' + H2('am-what', 'What is going wrong') + '''
<p>With age, the RPE clears the waste from the photoreceptors less well. Fat and protein collect between the RPE and Bruch’s membrane as drusen. The RPE over them clumps, moves and dies. From there the disease can go two ways. In <strong>geographic atrophy</strong>, patches of RPE and photoreceptors disappear over years. In <strong>neovascular (wet) AMD</strong>, vessels grow in from the choroid, leak and bleed within days or weeks. One eye can have both.</p>
<p><strong>Risk:</strong> age, smoking (the main one the patient can change), family history and complement genes, a diet poor in leafy vegetables and fish, and high blood pressure.</p>'''
 + H2('am-ask', 'Ask and test') + '''
<ul>
<li><strong>Distortion:</strong> "Do door frames or lines of print look bent?" Test each eye alone with an <a href="amsler-grid-test.html">Amsler grid</a> (patient page).</li>
<li><strong>Slow adaptation:</strong> trouble when coming indoors or in dim light is an early complaint.</li>
<li><strong>Missing letters</strong> with good acuity: a ring of atrophy around a spared fovea.</li>
<li><strong>Speed:</strong> days or weeks means wet; years means dry.</li>
<li><strong>Smoking</strong> in pack-years, supplements already taken, and family.</li>
<li><strong>Examine both eyes</strong> with a 90D, dilated. The quiet eye is the one you can still protect.</li>
</ul>''' + H2('am-stage', 'Stage it: the Beckman classification') + '<p>It applies to people over 55, and to lesions within two disc diameters of the fovea in either eye.</p>' + fig('amd-stages', 'Drawn drusen sizes measured against a vein, then normal ageing, early, intermediate, geographic atrophy and neovascular AMD', 'Measure first, then name the stage. The vein at the disc edge is your ruler.')
 + table(['Stage', 'What you see', 'What to do'], [
 ['Normal ageing', 'Only small drusen (under 63 µm), no pigment change', 'Reassure. Routine eye checks'],
 ['Early AMD', 'Medium drusen (63 to under 125 µm), no AMD pigment change', 'Stop smoking, diet. No supplement'],
 ['Intermediate AMD', 'Large drusen (125 µm or more), or pigment change with at least medium drusen', 'AREDS2, home Amsler, OCT'],
 ['Late: geographic atrophy', 'Sharp pale patch with choroidal vessels showing', 'Autofluorescence and OCT, low-vision help, discuss newer drugs where available'],
 ['Late: neovascular', 'Grey lesion, blood, exudate, fluid', 'OCT the same day; first injection within days']])
 + '<p>In the study behind this scale, the 5-year risk of late AMD ran from about 0.5% with normal ageing changes to about 50% in the highest-risk group. <strong>Reticular pseudodrusen</strong> (a pale network above the RPE, best seen on OCT and infrared) add to the risk and are easily missed on the colour view.</p>'
 + H2('am-wet', 'Is it wet? Signs and scans') + '''
<ul>
<li><strong>On the fundus:</strong> blood at any level, a grey-green patch, yellow exudate, a blister of the RPE, or a macula that looks raised.</li>
<li><strong>OCT first:</strong> fluid inside the retina, under it or under the RPE; grey material above the RPE; an irregular raised RPE. The <a href="oct-interpretation-tips.html#oct-ten">ten OCT patterns</a> show the shapes.</li>
<li><strong>OCT angiography</strong> shows the vessels without dye. It cannot show leakage.</li>
<li><strong>Fluorescein</strong> when the OCT and the fundus disagree, or before a first injection if the cause is not clear.</li>
<li><strong>ICG</strong> for suspected polyps, or a poor response to injections.</li>
</ul>''' + table(['Type of new vessel', 'Where it lies', 'OCT', 'Fluorescein'], [
 ['Type 1', 'Under the RPE', 'Shallow irregular RPE lift, double-layer sign', 'Late stippled leak (occult)'], ['Type 2', 'Above the RPE', 'Bright material under the retina', 'Early lacy net, strong leak (classic)'],
 ['Type 3', 'Starts in the retina', 'Cysts and bright spot over an RPE lift', 'Focal hot spot'], ['Polypoidal', 'Under the RPE, polyps', 'Tall or notched RPE lift, thick choroid', 'Often occult; ICG shows the polyps']])
 + H2('am-mimic', 'What else has drusen, fluid or a pale macula?') + table(['Condition', 'How to tell'], [
 ['Central serous chorioretinopathy', 'Age 30 to 50, clear dome, no drusen, no blood, thick choroid: <a href="cscr.html">CSC</a>'], ['Polypoidal vasculopathy', 'Orange nodules, big bleeds, few drusen: <a href="polypoidal-choroidal-vasculopathy-pcv.html">PCV</a>'],
 ['Myopic new vessels', 'Long eye, lacquer cracks, small lesion with little fluid'], ['Macular telangiectasia type 2', 'Grey sheen on the temporal side, both eyes, cavities on OCT without thickening'],
 ['Adult vitelliform lesion', 'Single yellow spot at the fovea, bright on autofluorescence, little loss of vision'], ['Stargardt disease', 'Younger; flecks; dark choroid on fluorescein'],
 ['Hydroxychloroquine damage', 'Ring of outer retinal loss, drug history'], ['Hard exudates', 'Sharp, shiny, with microaneurysms or a vein occlusion nearby']])
 + H2('am-treat', 'Treatment in outline') + H3('am-areds', 'AREDS2: who, what and why') + '''
<ul>
<li><strong>Who:</strong> intermediate AMD in one or both eyes, or late AMD in one eye (to protect the other).</li>
<li><strong>What, daily:</strong> vitamin C 500 mg, vitamin E 400 IU, lutein 10 mg, zeaxanthin 2 mg, zinc 80 mg (some products use 25 mg) and copper 2 mg. Read the label: many "eye vitamins" hold far less.</li>
<li><strong>No beta-carotene.</strong> At 10 years, people first given beta-carotene had more lung cancer (odds ratio 1.82), nearly all of it in former smokers. Lutein and zeaxanthin showed no clear rise and did slightly better against progression (hazard ratio 0.85).</li>
<li><strong>What it does:</strong> lowers the 5-year risk of late AMD by about a quarter in these groups. It does not restore vision or shrink drusen.</li>
</ul>''' + H3('am-dry', 'Dry and atrophic') + '''
<p>Stop smoking, eat leafy greens and fish, control blood pressure, use good light and magnifiers. In geographic atrophy, two injected complement inhibitors slow the growth of the patch by roughly 15 to 20% but do not improve vision, and raise the chance of turning wet. See <a href="geographic-atrophy-complement-inhibitors.html">geographic atrophy drugs</a>.</p>''' + H3('am-wetrx', 'Wet') + '''
<ol>
<li><strong>Start within days</strong>, and within two weeks at the most: vision at the start is the strongest guide to vision at the end.</li>
<li><strong>Three monthly anti-VEGF injections,</strong> then lengthen the gap by 2 to 4 weeks while the macula stays dry (treat and extend).</li>
<li><strong>Fluid inside the retina matters more</strong> than a thin stable layer under it.</li>
<li><strong>Explain the plan:</strong> the injections hold the disease and do not cure it. Missed visits cost vision.</li>
<li><strong>After every injection:</strong> pain, redness or falling vision means come the same day.</li>
</ol>''' + H2('am-follow', 'When to see the patient again') + table(['Situation', 'Review'], [
 ['Early or intermediate, no symptoms', '6 to 24 months, by risk; home Amsler every week'], ['Intermediate in both eyes, or late AMD in the other eye', 'About every 6 months with OCT'], ['Any new distortion or blur', 'Within days, OCT'],
 ['Geographic atrophy', 'About 6 to 12 months, or before each injection if treated'], ['Wet, on injections', 'About 4 weeks after each loading injection, then by the plan. Scan both eyes']])
 + H2('am-write', 'Write it like this') + write('Dry', 'Both eyes: soft drusen over 125 µm within one disc diameter of the fovea, with pigment clumping on the right. OCT: drusen, no fluid, no atrophy. VA 6/9 both. Intermediate AMD, both eyes. Smokes 10 a day: referred to stop. AREDS2 formula without beta-carotene. Amsler grid given and shown. Review 6 months, or at once if lines bend.')
 + write('Wet', 'Right eye: 10 days of bent lines. VA 6/24. Blood and grey lesion below the fovea. OCT: subretinal fluid 180 µm, irregular RPE lift, two cysts. Left: large drusen, dry. New neovascular AMD right, few signs of polyps. First anti-VEGF injection booked for tomorrow, loading three. Consent and warning signs given. Left on AREDS2.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Calling every yellow dot AMD, without measuring.</li><li>Giving AREDS2 to everyone over 60.</li><li>Sending a patient with new distortion home with an appointment in a month.</li><li>Scanning only the bad eye.</li><li>Treating tubulation or old cysts over a scar as active fluid.</li></ul></div>',
 quiz=q(('Several drusen are as wide as the vein at the disc edge, and there is no fluid or atrophy. The stage is:', ['Normal ageing', 'Early', 'Intermediate', 'Late'], 2, 'The vein is about 125 µm wide: these are large drusen.'),
  ('Medium drusen only, no pigment change. The supplement advice is:', ['Start AREDS2', 'No supplement; stop smoking, diet', 'Beta-carotene', 'Monthly injections'], 1, 'This is early AMD. The trials did not show benefit at this stage.'),
  ('A former smoker with intermediate AMD should avoid a tablet containing:', ['Lutein', 'Zinc', 'Beta-carotene', 'Vitamin C'], 2, 'Beta-carotene was linked to more lung cancer.'),
  ('A 68-year-old from Ahmedabad has a large bleed under the macula, a tall notched RPE lift and almost no drusen. The most useful extra test is:', ['ICG angiography', 'ERG', 'Topography', 'B-scan only'], 0, 'This picture suggests polypoidal vasculopathy; ICG shows the polyps.'),
  ('Stippled late leakage with a shallow irregular RPE lift is:', ['Type 1 vessels', 'Type 2 vessels', 'A window defect', 'Central serous disease'], 0, 'Type 1 lies under the RPE: "occult" on fluorescein.'),
  ('The first test when a patient over 55 reports new distortion in one eye:', ['Visual field next week', 'OCT of both eyes the same day', 'Blood sugar', 'New glasses'], 1, 'Early treatment decides the final vision.')),
 cards=[('Large druse', ['125 µm or more', 'As wide as the vein at the disc edge']), ('Intermediate AMD', ['Large drusen', 'Or pigment change with at least medium drusen']), ('AREDS2: who', ['Intermediate AMD, or late AMD in one eye']), ('Why not beta-carotene?', ['More lung cancer, mostly in former smokers (odds ratio 1.82)']), ('Type 1, 2 and 3 vessels', ['Under the RPE; above the RPE; starting in the retina']), ('Clues to polyps', ['Orange nodule, large bleed, tall or notched RPE lift, few drusen'])],
 sources=[S('Ferris FL 3rd et al. Clinical classification of age-related macular degeneration. Ophthalmology 2013;120:844-51', '10.1016/j.ophtha.2012.10.036'),
  S('Vemulakonda GA et al. Age-Related Macular Degeneration Preferred Practice Pattern. Ophthalmology 2025;132:P1-P74', '10.1016/j.ophtha.2024.12.018'),
  S('Chew EY et al. Long-term outcomes of adding lutein/zeaxanthin and omega-3 fatty acids to the AREDS supplements: AREDS2 report 28. JAMA Ophthalmol 2022;140:692-8', '10.1001/jamaophthalmol.2022.1640'),
  'Age-Related Eye Disease Study Research Group. A randomised, placebo-controlled, clinical trial of high-dose supplementation with vitamins C and E, beta carotene, and zinc for AMD and vision loss: AREDS report no. 8. Arch Ophthalmol 2001;119:1417-36'],
 rel=[('wet-amd-protocol.html', 'Wet AMD protocol'), ('amd.html', 'AMD: anti-VEGF treatment update'), ('geographic-atrophy-complement-inhibitors.html', 'Geographic atrophy drugs'), ('landmark-trials-amd.html', 'Landmark AMD trials'), ('polypoidal-choroidal-vasculopathy-pcv.html', 'Polypoidal choroidal vasculopathy'), ('oct-practice-interpretation.html', 'OCT practice module')],
 cta=('Retina Treatment at Sadbhaav', 'retina-treatment.html')))
