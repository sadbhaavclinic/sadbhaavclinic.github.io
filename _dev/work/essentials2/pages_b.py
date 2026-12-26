# More everyday topics, part B (25 Dec 2026): post-operative cataract visits, tear sac infections, incidental fundus findings, minor injuries.
from lib import *
from cites import C
PAGES_B = []
def q(*r): return [dict(q=a, o=b, a=c, e=d) for a, b, c, d in r]

# ================================================================= POST-OP CATARACT
PAGES_B.append(dict(file='post-operative-cataract-visits-day-1-week-1-month-1.html',
 title='After Cataract Surgery: What to Check on Day 1, Week 1 and Month 1 (with Quiz)', short='Post-operative Cataract Visits',
 desc='Post-operative cataract visits for ophthalmology residents: a checklist for day 1, week 1 and month 1, six problems with labelled drawings, high pressure, corneal oedema, wound leak, endophthalmitis or TASS, poor vision by time since surgery, drops, a model note and a quiz.',
 hub=('Lens & Cataract', 'lens.html'), aud='PO', subs=['L'], use=['K', 'S', 'Q'],
 key=['<strong>Five checks at every visit:</strong> vision with pinhole, pressure, wound, cornea and chamber, lens position.',
  '<strong>Day 1 problem: pressure.</strong> Usually viscoelastic left behind. <strong>Week 1 problem: infection.</strong> <strong>Month 1 problem: the macula.</strong>',
  '<strong>Pain and falling vision after a good start is endophthalmitis</strong> until you have proved otherwise. Tap and inject the same day.',
  '<strong>A low pressure with a shallow chamber is a leak.</strong> Do a Seidel test.',
  '<strong>Lower corneal oedema that will not clear:</strong> look for a lens chip in the lower angle.'],
 body='''
<p class="lead">Most post-operative visits are normal, and that is the trap. You will see forty calm eyes, and the forty-first will need theatre today. A fixed order takes three minutes and finds it. The steps before surgery are in <a href="cataract-diagnosis-grading-work-up.html">cataract work-up</a>.</p>
''' + H2('po-order', 'The same order every time') + '''
<ol>
<li><strong>Ask:</strong> pain, falling vision, flashes, a shadow, sickness. "Is it better or worse than yesterday?" is the best question of all.</li>
<li><strong>Read the operation note:</strong> long case, vitreous loss, iris hooks, sulcus lens, suture, weak zonules.</li>
<li><strong>Vision,</strong> then pinhole.</li>
<li><strong>Pressure.</strong> Do not press on a leaking eye: do the wound first if the chamber looks shallow.</li>
<li><strong>Wound:</strong> closed, no iris in it, Seidel negative.</li>
<li><strong>Cornea and chamber:</strong> oedema, depth, cells, fibrin, hypopyon.</li>
<li><strong>Lens:</strong> centred, both haptics in the bag, toric marks on axis.</li>
<li><strong>Pupil and red glow.</strong> A dull glow in an eye that should be clear needs a B-scan.</li>
<li><strong>Dilate</strong> at the later visit, or at once if vision is unexplained or flashes began.</li>
</ol>''' + H2('po-visits', 'What to look for at each visit') + table(['Visit', 'Normal', 'Look hardest for', 'Decide'], [
 ['Day 1', 'Mild grit, a few cells, slight oedema at the wound', 'High pressure, leak, iris in the wound, oedema, retained lens, TASS', 'Safe to go home? Drops understood?'],
 ['Week 1', 'Comfortable, vision rising, cells nearly gone', 'Endophthalmitis (most often days 3 to 10), steroid response, lens tilt', 'Back to work and driving; toric axis'],
 ['Month 1', 'White eye, stable refraction', 'Macular oedema (peaks at 4 to 8 weeks), rebound iritis, early capsule opacity, retinal tear', 'Glasses, stop drops, second eye']])
 + '<p>If the operation was simple, the eye has no other disease and someone can be reached by phone, the American Academy of Ophthalmology guideline allows the first visit within 48 hours. See high-risk eyes within 24 hours: glaucoma, a single eye, a complication, or wound doubt.</p>'
 + H2('po-signs', 'Six problems you will meet') + fig('after-cataract-surgery-signs', 'Six drawings: corneal folds from the wound, wound leak in blue light, iris caught in the wound, retained lens chip in the lower angle, endophthalmitis with hypopyon, and capsule opacity in the red glow', 'Draw what you see on day 1. At week 1 you will want to compare.')
 + H2('po-iop', 'High pressure on day 1') + '''
<p>The usual cause is viscoelastic blocking the meshwork. It peaks in the first day and falls over a day or two.</p>''' + table(['Pressure', 'Do this'], [
 ['Under 30, healthy nerve', 'Watch, or one drop. Check again in a few days'], ['30 to 40', 'Drops: timolol, brimonidine, or dorzolamide, if no reason against. Check again in 1 to 2 hours or the next day'],
 ['Over 40, pain, oedema, or a damaged nerve', 'Let out a little fluid through the side port at the slit lamp, after povidone-iodine and an antibiotic drop. Add drops and acetazolamide if the kidneys and history allow. <strong>Recheck in an hour: it often climbs back</strong>']])
 + '''<p><strong>High pressure with a shallow chamber is different.</strong> Think of pupil block, aqueous misdirection or a choroidal bleed. Do not release fluid until you know. <strong>High pressure at 2 to 4 weeks</strong> is usually the steroid: see <a href="steroid-induced-glaucoma.html">steroid-induced glaucoma</a>.</p>'''
 + H2('po-low', 'Low pressure') + '<p>Do a Seidel test: paint the wound with a wet fluorescein strip and look for a dark stream in blue light, first alone and then with gentle pressure. <strong>Small leak, formed chamber:</strong> bandage lens, antibiotic drops, less steroid, review next day. <strong>Flat chamber, iris in the wound, or a leak that goes on:</strong> suture today.</p>'
 + H2('po-cornea', 'A cloudy cornea') + table(['Pattern', 'Likely cause', 'Do'], [
 ['Folds round the main wound', 'Hard lens, long surgery', 'Steroid drops, watch. Hypertonic saline may help comfort'], ['Whole cornea, edge to edge, chamber full of cells, little pain, first 24 hours', '<a href="tass-vs-endophthalmitis.html">Toxic anterior segment syndrome</a>', 'Intensive steroid, watch pressure. Treat as infection if any doubt'],
 ['Microcysts, high pressure', 'Pressure', 'Lower it'], ['Lower third, persistent', 'Lens chip in the angle', 'Gonioscopy; wash it out'], ['Sharp-edged area of oedema', '<a href="descemet-membrane-detachment-descemetopexy.html">Descemet membrane detachment</a>', 'Anterior segment OCT; air or gas'], ['Not clear at 3 months', 'Failed endothelium', 'Refer for graft']])
 + H2('po-endo', 'Endophthalmitis or TASS') + table(['', 'Endophthalmitis', 'TASS'], [
 ['Start', 'Days 3 to 10, sometimes day 1', '12 to 48 hours'], ['Pain', 'Common; absent in about a quarter', 'Little'], ['Cornea', 'Oedema near the wound', 'Oedema from edge to edge'], ['Vitreous', 'Cells, dull red glow', 'Clear'], ['Pupil', 'Normal or stuck', 'Wide, reacts poorly'], ['Treatment', 'Vitreous tap and intravitreal antibiotics now', 'Steroid drops every hour']])
 + '<div class="dr-flag"><p><strong>If you cannot tell, treat as infection</strong></p><ul><li>Call the retina team while you examine.</li><li>B-scan if there is no fundus view.</li><li>Tap, then vancomycin 1 mg and ceftazidime 2.25 mg, each in 0.1 ml, in separate syringes.</li><li>Do not send the patient home on drops to "see tomorrow".</li></ul><p style="margin-top:8px">Follow the <a href="post-cataract-endophthalmitis-protocol.html">post-cataract endophthalmitis protocol</a>. If two patients from one list are affected, stop the list and report it.</p></div>'
 + H2('po-poor', 'The vision is not good. Why?') + table(['When', 'Causes to go through'], [
 ['From day 1', 'Oedema, high pressure, wrong lens power, dilated pupil, old amblyopia, disease missed before surgery, ischaemic optic neuropathy'], ['Good, then worse in days', '<strong>Infection</strong>, retained lens, vitreous haemorrhage, detachment'], ['Good, then worse at 4 to 10 weeks', '<strong>Macular oedema</strong>: OCT. Then rebound iritis, steroid pressure rise'], ['Months to years', 'Capsule opacity, macular disease, lens shift, graft or endothelial failure']])
 + '<p><strong>Pinhole helps:</strong> it is refraction or the surface. See <a href="refractive-surprise-after-cataract-surgery.html">refractive surprise</a>. <strong>Pinhole does not help:</strong> it is the macula, the nerve or the media. More in <a href="blurred-vision-after-cataract-surgery-approach.html">blurred vision after cataract surgery</a>.</p>'
 + H2('po-drops', 'Drops and rules') + '''
<ul>
<li><strong>Antibiotic:</strong> about a week, by unit policy. The antibiotic injected into the chamber at surgery has the best evidence.</li>
<li><strong>Steroid:</strong> four to six times a day, tapered over about 4 weeks. Longer in diabetes, uveitis or a dark iris with a rough case.</li>
<li><strong>NSAID drops:</strong> in the PREMED trial of people without diabetes, clinically significant macular oedema by 12 weeks occurred in 3.6% on bromfenac, 5.1% on dexamethasone and 1.5% on both.</li>
<li><strong>Activity:</strong> walking, reading, television and bending to tie shoes are fine from day 1. No rubbing, swimming, or dirty water for about 2 to 4 weeks. Shield at night for a week.</li>
<li><strong>Glasses:</strong> about 4 weeks after a small incision, 6 to 8 weeks after small-incision manual surgery with a larger wound.</li>
</ul>
<p>For a sheet to hand out, use <a href="after-cataract-surgery-care.html">day-by-day care after cataract surgery (patient page)</a>.</p>''' + H2('po-write', 'Write it like this') + write('Day 1', 'Right eye, day 1, uneventful phaco, lens in the bag. No pain. VA 6/12, pinhole 6/9. Pressure 34. Wound closed, Seidel negative. Slight oedema at the wound. Chamber deep, cells 1+, no fibrin. Lens centred. Good red glow. Healthy disc before surgery. Retained viscoelastic likely. Timolol and brimonidine given, 24 at one hour. Prednisolone 6 times a day and moxifloxacin 4 times a day: technique seen. Warning signs given on paper with phone number. Review tomorrow.')
 + write('Week 5', 'Right eye, 5 weeks. Was 6/6, now 6/18, no pain. Chamber quiet, pressure 15. Capsule clear. OCT: cysts at the fovea, 480 µm. Macular oedema after surgery. Prednisolone and nepafenac started. Review 4 weeks with OCT and pressure.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Not measuring the pressure on day 1 because the eye "looks fine".</li><li>Releasing fluid once and not checking again.</li><li>Calling a hypopyon TASS and sending the patient home.</li><li>Not reading the operation note.</li><li>Prescribing glasses for a swollen macula.</li></ul></div>',
 quiz=q(('Day 1, pressure 46, pain, deep chamber, open angle, uneventful surgery. The most likely cause:', ['Steroid response', 'Retained viscoelastic', 'Malignant glaucoma', 'Endophthalmitis'], 1, 'Steroid response takes weeks. A deep chamber argues against misdirection.'),
  ('After you release fluid through the side port, the next step is:', ['Discharge', 'Recheck pressure in about an hour', 'Review in a week', 'Stop steroid'], 1, 'The effect is brief: the viscoelastic is still there.'),
  ('Day 5: falling vision, pain, hypopyon and a dull red glow. Treatment:', ['Hourly steroid, see tomorrow', 'Oral antibiotic', 'Vitreous tap and intravitreal antibiotics today', 'YAG laser'], 2, 'Every hour counts.'),
  ('Week 5: vision has fallen from 6/6 to 6/18, eye quiet. First test:', ['OCT macula', 'Specular count', 'MRI', 'Topography'], 0, 'Macular oedema peaks at 4 to 8 weeks.'),
  ('Lower corneal oedema that persists at 3 weeks, with mild cells. Look for:', ['Herpes', 'A lens chip in the lower angle', 'Keratoconus', 'Dry eye'], 1, 'Gonioscopy shows it.'),
  ('Shallow chamber and pressure of 4 on day 1. First test:', ['Seidel test', 'Gonioscopy', 'Visual field', 'Schirmer test'], 0, 'Low pressure with a shallow chamber is a leak until proved otherwise.')),
 cards=[('Five checks at every visit', ['Vision, pressure, wound, cornea and chamber, lens']), ('Timing of three big problems', ['Pressure: day 1', 'Infection: days 3 to 10', 'Macular oedema: weeks 4 to 8']), ('Intravitreal antibiotics', ['Vancomycin 1 mg', 'Ceftazidime 2.25 mg']), ('TASS clues', ['Within 48 hours, little pain, edge to edge oedema, clear vitreous']), ('Seidel positive', ['Dark stream in the green dye'])],
 sources=[C('10.1016/j.ophtha.2021.10.006'), C('10.1016/j.jcrs.2018.01.029'), 'American Academy of Ophthalmology EyeNet. Managing a rise in eye pressure after cataract surgery',
  'Endophthalmitis Vitrectomy Study Group. Results of the Endophthalmitis Vitrectomy Study. Arch Ophthalmol 1995;113:1479-96'],
 rel=[('cataract-diagnosis-grading-work-up.html', 'Cataract work-up before surgery'), ('post-cataract-endophthalmitis-protocol.html', 'Post-cataract endophthalmitis protocol'), ('tass-vs-endophthalmitis.html', 'TASS or endophthalmitis'), ('cystoid-macular-oedema-after-cataract-surgery.html', 'Macular oedema after cataract surgery'), ('pco-yag-iol-dislocation.html', 'Capsule opacity, YAG and lens dislocation'), ('steroid-eye-drop-taper-schedule-maker.html', 'Steroid taper schedule maker')],
 cta=('our Eye Department', 'eyedepartment.html')))

# ================================================================= LACRIMAL
PAGES_B.append(dict(file='dacryocystitis-canaliculitis-adults.html',
 title='Dacryocystitis and Canaliculitis in Adults: Diagnosis, Syringing and Treatment (with Quiz)', short='Dacryocystitis and Canaliculitis',
 desc='Tear sac and canaliculus infections in adults for ophthalmology residents: where the swelling lies with a labelled drawing, acute and chronic dacryocystitis, canaliculitis that looks like conjunctivitis, how to read syringing, antibiotics, drainage, DCR timing, red flags, a model note and a quiz.',
 hub=('Oculoplasty & Orbit', 'oculoplasty.html'), aud='PO', subs=['O'], use=['K', 'Q'],
 key=['<strong>One sticky eye that keeps coming back:</strong> press over the tear sac and look at the punctum before you give another antibiotic drop.',
  '<strong>Pus on pressing the sac:</strong> chronic dacryocystitis. <strong>Pouting punctum with grains:</strong> canaliculitis.',
  '<strong>Do not syringe or probe a hot sac.</strong> It hurts, and can spread infection into the tissues.',
  '<strong>Antibiotic drops alone do not cure</strong> any of these. The drain must be opened: DCR for the sac, clearing the stones for the canaliculus.',
  '<strong>A lump above the medial tendon, or blood in the tears,</strong> needs a scan before surgery.'],
 body='''
<p class="lead">Every eye clinic has a patient who has had "conjunctivitis" in one eye for a year. The answer is usually two centimetres away, in the drain. For watering in babies, go to <a href="congenital-nasolacrimal-duct-obstruction.html">congenital blockage</a>. This page is about adults.</p>
''' + H2('dc-where', 'Where is the swelling?') + fig('lacrimal-swelling-where', 'Front view of the right tear drainage: puncta, canaliculi, sac, duct and medial canthal tendon, with canaliculitis at the punctum, dacryocystitis below the tendon and a lump above the tendon', 'The medial canthal tendon is the landmark. Ordinary sac infection swells below it.')
 + table(['', 'Acute dacryocystitis', 'Chronic dacryocystitis', 'Canaliculitis'], [
 ['Story', 'Days: pain, fever at times', 'Months: watering, stickiness', 'Months of "one-sided conjunctivitis"'], ['Swelling', 'Hot, tender, below the tendon', 'Painless, or none', 'Inner end of the lid, near the punctum'], ['Punctum', 'Normal', 'Normal', 'Red, swollen, pouting'],
 ['Pressing', 'Very painful: do not press hard', 'Pus or mucus comes back', 'Thick pus with yellow grains'], ['Syringing', '<strong>Do not</strong>', 'Fluid returns through the other punctum with pus', 'Often passes; gritty feel'], ['Germs', 'Staphylococcus aureus, streptococci, some gram-negatives', 'Gram-positives; Pseudomonas among the gram-negatives', 'Actinomyces, staphylococci'], ['Cure', 'Antibiotic by mouth, then DCR', 'DCR', 'Open the canaliculus and remove every stone']])
 + H2('dc-exam', 'Examination in order') + '''
<ol>
<li><strong>Look from the front and the side:</strong> swelling, a fistula, an old scar, the lid position.</li>
<li><strong>Tear film with fluorescein.</strong> Put a drop in each eye, wait five minutes. Dye that stays on one side means that side does not drain.</li>
<li><strong>Puncta:</strong> open, closed, pouting, or not touching the eye?</li>
<li><strong>Press over the sac</strong> with a cotton bud, watching the puncta at the slit lamp. In a hot sac, only touch.</li>
<li><strong>Syringe</strong> if it is not acutely inflamed.</li>
<li><strong>Nose:</strong> polyps, a bent septum, a mass, past surgery. Endoscopy before a DCR.</li>
<li><strong>Eye movements, colour vision and pupils</strong> in any acute swelling.</li>
</ol>''' + H2('dc-syringe', 'How to read the syringing') + table(['What happens', 'Where the block is'], [
 ['Fluid reaches the throat easily', 'Open. If it still waters: weak pump, lid position, or a dry or irritated eye'], ['Fluid returns through the <strong>same</strong> punctum; the needle meets a soft stop', 'That canaliculus'], ['Fluid returns through the <strong>other</strong> punctum, clear; soft stop', 'Common canaliculus'],
 ['Fluid returns through the other punctum with mucus; hard stop (bone)', 'Below the sac: the duct'], ['Some to the throat, some back', 'Partial narrowing of the duct']])
 + '<p>Hard and soft stop: the cannula touches bone through the sac (hard), or meets springy tissue because it never reaches the sac (soft). Practise in the <a href="lacrimal-dcr-surgery-simulator.html">lacrimal surgery simulator</a>.</p>'
 + H2('dc-acute', 'Acute dacryocystitis: treat today') + '''
<ol>
<li><strong>Decide where:</strong> at home if well and the eye moves freely; in hospital if feverish, frail, poorly controlled diabetes, or any orbital sign.</li>
<li><strong>Antibiotic by mouth,</strong> for example amoxicillin-clavulanate 875/125 mg twice a day, or flucloxacillin 500 mg to 1 g four times a day, usually for 5 to 7 days. Ask about penicillin allergy. Change by culture. Cover MRSA where it is common.</li>
<li><strong>Warm compresses and pain relief.</strong></li>
<li><strong>Drain it if it points.</strong> A small cut in the skin over the softest part, wash out, send pus for culture. Some units go straight to endoscopic DCR.</li>
<li><strong>See again in 24 to 72 hours.</strong></li>
<li><strong>Book a DCR</strong> once it is calm, usually after a few weeks. Without it, the infection tends to return.</li>
</ol>
<p>In an Australian series the commonest germs were <em>Staphylococcus aureus</em> (42%) and streptococci (19%), with <em>E. coli</em> in 8%. In a series of long-standing cases from north-east India, about three quarters were gram-positive, and <em>Pseudomonas</em> was the main gram-negative.</p>'''
 + '<div class="dr-flag"><p><strong>This is orbital cellulitis, not only a sac</strong></p><ul><li>Bulging eye.</li><li>Pain on moving the eye, or double vision.</li><li>Falling vision, dull colours or a RAPD.</li><li>Drowsy, high fever.</li></ul><p style="margin-top:8px">Admit, scan, intravenous antibiotics: see <a href="orbital-preseptal-cellulitis-protocol.html">orbital and preseptal cellulitis protocol</a>. In uncontrolled diabetes, think of <a href="rhino-orbital-cerebral-mucormycosis.html">mucormycosis</a>.</p></div>'
 + H2('dc-chronic', 'Chronic dacryocystitis') + '''
<ul>
<li><strong>DCR</strong> (external or through the nose) is the cure. Massage and drops only empty the sac for a while.</li>
<li><strong>Before cataract surgery or any injection into the eye:</strong> press the sac. If pus comes back, treat the sac first. Leave a few weeks after the DCR. It is a source of endophthalmitis.</li>
<li><strong>Frail patient, no watering, only pus:</strong> removing the sac (dacryocystectomy) is shorter. The eye may still water.</li>
<li><strong>A corneal ulcer with a full sac</strong> will not heal well until the sac is dealt with. Pneumococcus is a classic partner.</li>
</ul>''' + H2('dc-canal', 'Canaliculitis') + '''
<ul>
<li>Older women, lower lid more often. Commonly mistaken for conjunctivitis, chalazion or blepharitis for months.</li>
<li><strong>Ask about punctal plugs,</strong> even years ago. A plug that has slipped inside is a well-known cause.</li>
<li><strong>Press the lid from the outer side towards the punctum.</strong> Cheesy pus or yellow grains confirm it. Send them for microscopy and culture, and say "Actinomyces?" on the form.</li>
<li><strong>Treatment is mechanical.</strong> Under local anaesthetic, widen or slit the punctum, scoop out every stone with a small curette, and wash the canaliculus. In a review, about three quarters of patients needed surgery.</li>
<li><strong>Then</strong> antibiotic drops for 1 to 2 weeks. Drops without clearing the stones fail.</li>
</ul>''' + H2('dc-tumour', 'When the lump is not infection') + '''
<p>Scan (CT or MRI) and arrange a biopsy before a DCR if there is:</p>
<ul><li>a firm lump that extends <strong>above</strong> the medial canthal tendon,</li><li>blood in the tears, or on syringing,</li><li>a lump that does not empty, in an eye that syringes open,</li><li>nosebleeds, or enlarged neck nodes.</li></ul>
<p>In any DCR, look at the lining of the sac and send a piece if it looks wrong.</p>''' + H2('dc-write', 'Write it like this')
 + write('Acute', 'Woman, 52. Left side painful swelling 3 days. Watered for 2 years. Temp 37.6. Red tender lump 2 cm below the medial tendon, not pointing. VA 6/6 both. No proptosis, movements full and painless, pupils and colour normal. Acute dacryocystitis left, no orbital signs. Not syringed. Amoxicillin-clavulanate twice a day for 7 days, warm compress. Sugar checked: 142. Review in 2 days. DCR to be booked once calm. To return at once with double vision, falling vision or fever.')
 + write('Canaliculitis', 'Woman, 66. Right eye sticky 9 months, four courses of drops. Lower punctum red and pouting. Pressing: thick pus with yellow grains. Sac empty on pressing, syringes open. Plugs placed in 2019. Canaliculitis right lower. Punctum opened and 6 stones removed under local anaesthetic; sent for culture. Moxifloxacin drops 10 days. Review 2 weeks.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Treating one-sided conjunctivitis for months without pressing the sac.</li><li>Syringing a hot sac.</li><li>Stopping at the antibiotic and not booking the DCR.</li><li>Operating on a cataract with pus in the sac.</li><li>Forgetting old punctal plugs.</li></ul></div>',
 quiz=q(('Pus comes back through the punctum on pressing a painless inner corner. She is listed for cataract surgery. You should:', ['Go ahead with antibiotic cover', 'Treat the sac first', 'Give lubricants', 'Put in a plug'], 1, 'The sac is a source of endophthalmitis.'),
  ('A hot tender lump below the medial tendon. Which step should you NOT do now?', ['Oral antibiotic', 'Check eye movements', 'Probe and syringe', 'Warm compress'], 2, 'Wait until it is calm.'),
  ('Fluid returns through the opposite punctum with mucus, and the cannula feels bone. The block is in the:', ['Same canaliculus', 'Common canaliculus', 'Nasolacrimal duct', 'Punctum'], 2, 'A hard stop means that you are inside the sac.'),
  ('Nine months of one-sided discharge, pouting punctum, yellow grains. Cure comes from:', ['Longer drops', 'Removing the stones', 'DCR', 'Steroid drops'], 1, 'Canaliculitis is a mechanical problem.'),
  ('A firm lump above the medial canthal tendon with blood on syringing. Next:', ['DCR this week', 'CT or MRI, and biopsy', 'Massage', 'Antibiotic for a month'], 1, 'Think of a sac tumour.')),
 cards=[('Acute dacryocystitis: do not', ['Probe or syringe']), ('Hard stop, mucus from the other punctum', ['Block in the nasolacrimal duct']), ('Soft stop, returns from the same punctum', ['Block in that canaliculus']), ('Canaliculitis: usual germ', ['Actinomyces; also staphylococci']), ('Lump above the tendon', ['Possible sac tumour: scan'])],
 sources=[C('10.1007/s10792-024-03236-0'), C('10.1080/01676830802224668'), C('10.1080/08820538.2024.2354689'), 'Royal Victorian Eye and Ear Hospital. Clinical practice guideline: dacryocystitis', 'American Academy of Ophthalmology. EyeWiki: Dacryocystitis; Lacrimal sac tumours'],
 rel=[('lacrimal-dcr-surgery-simulator.html', 'Lacrimal surgery simulator'), ('congenital-nasolacrimal-duct-obstruction.html', 'Blocked tear duct in babies'), ('orbital-cellulitis.html', 'Orbital cellulitis'), ('conjunctivitis-bacterial-viral-chlamydial-allergic.html', 'Conjunctivitis: which kind?'), ('bandage-contact-lens-punctal-plugs-guide.html', 'Punctal plugs guide'), ('conjunctivochalasis.html', 'Conjunctivochalasis and watering')],
 cta=('our Oculoplasty service', 'oculoplasty-treatment.html')))

# ================================================================= INCIDENTAL FUNDUS
PAGES_B.append(dict(file='incidental-fundus-findings-guide.html',
 title='Incidental Fundus Findings: CHRPE, Naevus, Asteroid, Angioid Streaks and More (with Quiz)', short='Incidental Fundus Findings',
 desc='Spots and streaks found by chance in the fundus, for ophthalmology residents and practitioners: CHRPE, bear tracks, choroidal naevus, myelinated fibres, asteroid hyalosis, angioid streaks, disc drusen and old scars, with drawings, what to test, whom to refer, a model note and a quiz.',
 hub=('Retina', 'retina.html'), aud='PO', subs=['R'], use=['K', 'Q'],
 key=['<strong>Three questions for any chance finding:</strong> is it flat, is the edge sharp, is there fluid or orange pigment?',
  '<strong>CHRPE is flat, dark and sharp-edged</strong> with pale windows. One is harmless.',
  '<strong>Several dark spots in both eyes with pale tails:</strong> ask about bowel cancer and polyps in the family.',
  '<strong>Angioid streaks need a body check</strong> (skin, blood, bone) and advice to protect the eyes from blows.',
  '<strong>A photograph is the best treatment</strong> for most of these. Next year you can prove that nothing changed.'],
 body='''
<p class="lead">You dilate a patient for glasses or diabetes, and there is something there. Most of the time it is harmless. This page helps you name it in a minute, know the four or five that mean something for the rest of the body, and tell the patient without frightening them.</p>
''' + H2('if-pictures', 'Eight pictures') + fig('incidental-fundus-findings', 'Eight drawings: single CHRPE, bear tracks, several fish-tail pigmented spots, choroidal naevus with drusen, myelinated nerve fibres, asteroid hyalosis, angioid streaks and an old toxoplasma scar', 'Name the depth first: gel, nerve fibre layer, pigment layer or choroid.')
 + H2('if-table', 'Name it, then decide') + table(['Finding', 'Clue', 'What it means', 'Plan'], [
 ['CHRPE', 'Flat, dark, sharp edge, pale windows', 'Harmless. Very rarely a nodule grows in it', 'Photograph; routine review'],
 ['Bear tracks (grouped CHRPE)', 'Clusters in one sector, one eye as a rule', 'Harmless', 'Photograph'],
 ['Several oval spots with pale tails, both eyes', 'Small, scattered, any quadrant', 'May mark familial adenomatous polyposis', 'Family history; refer for bowel and gene assessment'],
 ['Choroidal naevus', 'Slate grey, soft edge, under 2 mm thick, drusen on top', 'About 1 in 8,000 a year is the often quoted risk of change', 'Photograph, OCT, ultrasound if raised; yearly'],
 ['Myelinated nerve fibres', 'White, feathery, hides vessels, usually touches the disc', 'Present from infancy. If large and one-sided: myopia and amblyopia', 'Refract a child; field gap may match'],
 ['Asteroid hyalosis', 'Cream-white spots that swing back', 'Age. 0.75% of adults, about 3% over 80. Vision hardly affected', 'Reassure; it can upset optical biometry and hide the fundus'],
 ['Angioid streaks', 'Brown-red cracks from the disc, <strong>under</strong> the vessels', 'Weak Bruch membrane. A body disease in up to half', 'See below'],
 ['Old toxoplasma scar', 'White centre, black edge', 'Inactive. Can flare at its edge', 'Warn: come if floaters or blur'],
 ['Disc drusen', 'Lumpy small disc, no cup, vessels clear at the edge', 'Harmless in most; can lose field', 'Autofluorescence or ultrasound; field'],
 ['Tilted disc', 'Oval disc, pale crescent below, myopia', 'Upper outer field defect that ignores the midline', 'Do not send for a brain scan before correcting refraction'],
 ['Peripapillary atrophy, crescent', 'Pale rim round the disc', 'Myopia; more in glaucoma', 'Check disc and pressure']])
 + H2('if-naevus', 'Naevus or small melanoma?') + '''
<p>Refer when a flat grey spot has two or more of these: thicker than 2 mm, fluid under the retina, symptoms, orange pigment, an acoustically hollow look on ultrasound, or a width over 5 mm. The full list and the risk figures are in <a href="choroidal-naevus-vs-melanoma.html">choroidal naevus or melanoma</a>.</p>
<p><strong>To tell CHRPE from a naevus:</strong> CHRPE is black, flat and sharp, as if punched out. A naevus is grey and soft, and lies deeper. Infrared and autofluorescence images help: CHRPE is dark on autofluorescence.</p>'''
 + H2('if-streaks', 'Angioid streaks: think of the body') + table(['Letter', 'Cause', 'Ask and look for'], [
 ['P', 'Pseudoxanthoma elasticum (the commonest)', 'Yellowish "plucked chicken" skin on the neck and armpits, early heart or leg artery disease, stomach bleeding'], ['E', 'Ehlers–Danlos syndrome', 'Stretchy skin, loose joints'], ['P', 'Paget disease of bone', 'Growing hat size, deafness, raised alkaline phosphatase'], ['S', 'Sickle cell and thalassaemia', 'Full blood count, haemoglobin electrophoresis'], ['I', 'Idiopathic', 'About half']])
 + '''<ul>
<li><strong>The eye risk is new vessels under the macula.</strong> Give an Amsler grid. New distortion means an OCT the same day and anti-VEGF treatment.</li>
<li><strong>A modest blow can cause a large bleed.</strong> Advise polycarbonate glasses for sport and against boxing and contact games.</li>
<li><strong>Tell the physician.</strong> In pseudoxanthoma elasticum the heart and gut matter more than the eye.</li>
</ul>''' + H2('if-chrpe', 'Dark spots and bowel cancer') + '<p>Ordinary CHRPE, single or grouped, does <strong>not</strong> raise cancer risk. The spots linked to familial adenomatous polyposis look different: oval, small, scattered, in both eyes, with a pale tail at one end. A review in 2022 found that three or more such spots, in both eyes, are highly specific. A normal fundus does not rule the disease out. If the pattern fits, or a parent or brother or sister had bowel cancer young, refer to a gastroenterologist and geneticist. Untreated, this disease leads to bowel cancer in nearly everyone.</p>'
 + '<div class="dr-flag"><p><strong>Found by chance, but not harmless</strong></p><ul><li><strong>A shiny plaque in an artery:</strong> urgent stroke and carotid work-up, even without symptoms.</li><li><strong>A cotton wool spot in a person without diabetes:</strong> measure blood pressure; blood count, sugar, ESR, HIV test by history.</li><li><strong>A bleed with a white centre:</strong> leukaemia, endocarditis, anaemia.</li><li><strong>Both discs swollen:</strong> blood pressure now, then imaging the same day.</li><li><strong>A raised lesion of any colour.</strong></li><li><strong>A white pupil or white mass in a child.</strong></li></ul></div>'
 + H2('if-talk', 'What to say to the patient') + '''
<ul>
<li>"You have a freckle inside the eye. It is common and it does not affect your sight. I will take a photograph so that we can compare next year."</li>
<li>"This is a birthmark. You did nothing to cause it."</li>
<li>For asteroid: "These are tiny calcium specks in the jelly. They bother me more than they bother you."</li>
</ul>
<p>Give a printed photograph. It saves the patient from the same alarm at the next clinic.</p>''' + H2('if-write', 'Write it like this')
 + write('Naevus', 'Found on diabetic screening, no symptoms. Right fundus: slate grey flat lesion, 2.5 disc diameters, 3 disc diameters above the macula, soft edge, drusen on top. No fluid, no orange pigment. OCT: no subretinal fluid. B-scan: under 1 mm. Choroidal naevus right, no risk features. Photograph taken. Review 6 months, then yearly.')
 + write('Angioid streaks', 'Woman, 38. Brown-red streaks spreading from both discs, beneath the vessels. VA 6/6 both, macula dry on OCT. Yellow papules at the sides of the neck. Angioid streaks both eyes, probable pseudoxanthoma elasticum. Blood count and haemoglobin electrophoresis sent. Dermatology and cardiology referral. Amsler grid, protective glasses, no contact sport. Review 6 months, same day if lines bend.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Calling angioid streaks "tortuous vessels".</li><li>Ordering a colonoscopy for a single CHRPE.</li><li>Not refracting a child with myelinated fibres.</li><li>Describing without a photograph or a size.</li><li>Ignoring a plaque because the vision is 6/6.</li></ul></div>',
 quiz=q(('A flat black spot with a sharp edge and two pale windows, found by chance. It is:', ['Melanoma', 'CHRPE', 'Naevus', 'Toxoplasma'], 1, 'Flat, sharp and black. Photograph it.'),
  ('Which pattern suggests familial adenomatous polyposis?', ['One large CHRPE', 'Bear tracks in one sector', 'Several oval spots with pale tails in both eyes', 'A grey naevus'], 2, 'Three or more, in both eyes, is the specific pattern.'),
  ('Brown-red cracks spread from the disc under the vessels. The commonest body link is:', ['Pseudoxanthoma elasticum', 'Diabetes', 'Tuberculosis', 'Hypertension'], 0, 'Look at the neck.'),
  ('Vision 6/6, no symptoms, a shiny plaque at an artery fork. You should:', ['Review in a year', 'Arrange urgent stroke and carotid work-up', 'Laser', 'Give AREDS2'], 1, 'The plaque came from somewhere.'),
  ('White feathery patch next to the disc in one eye of a 4-year-old. Most useful next step:', ['Brain scan', 'Refraction and amblyopia check', 'Chemotherapy', 'Steroid'], 1, 'Large one-sided myelination goes with myopia and amblyopia.')),
 cards=[('CHRPE against naevus', ['Black, flat, sharp', 'Grey, soft edge, deeper']), ('Angioid streaks: causes', ['PXE, Ehlers–Danlos, Paget, sickle and thalassaemia, idiopathic']), ('Main eye danger of angioid streaks', ['New vessels at the macula; bleed after a small blow']), ('Asteroid hyalosis', ['Cream spots that swing back; vision hardly affected']), ('Myelinated fibres in one eye of a child', ['Myopia and amblyopia: refract'])],
 sources=[C('10.2147/OPTH.S354761'), C('10.4103/IJO.IJO_812_24'), C('10.1097/IAE.0000000000002327'), C('10.1111/aos.14465'), C('10.1016/j.survophthal.2019.01.008')],
 rel=[('choroidal-naevus-vs-melanoma.html', 'Choroidal naevus or melanoma'), ('posterior-vitreous-detachment-lattice-peripheral-retina.html', 'PVD, lattice and peripheral breaks'), ('ocular-toxoplasmosis.html', 'Ocular toxoplasmosis'), ('rao.html', 'Retinal artery occlusion'), ('hypertensive-retinopathy.html', 'Hypertensive retinopathy'), ('fundus-examination-90d-20d-simulator.html', '90D and 20D simulator')],
 cta=('Retina Treatment at Sadbhaav', 'retina-treatment.html')))

# ================================================================= MINOR INJURIES
PAGES_B.append(dict(file='minor-eye-injuries-clinic-guide.html',
 title='Minor Eye Injuries: Corneal Foreign Body, Erosion, Welder’s Flash, Traumatic Iritis (with Quiz)', short='Minor Eye Injuries',
 desc='Everyday eye injuries for ophthalmology residents and practitioners: subconjunctival haemorrhage, metal foreign body and rust ring, recurrent erosion, welder’s flash, traumatic iritis and iridodialysis, with drawings, how to exclude an open globe, removal steps, a model note and a quiz.',
 hub=('Ocular Trauma', 'oculartrauma.html'), aud='PO', subs=['T', 'C'], use=['K', 'Q'],
 key=['<strong>"Minor" is a diagnosis you make after the examination.</strong> Exclude an open globe, a foreign body inside the eye and a chemical injury first.',
  '<strong>Metal on metal (hammer, chisel, grinder):</strong> look for an entry wound and order a CT if there is any doubt. Never an MRI.',
  '<strong>Do not patch a simple abrasion.</strong> Trials found no gain in healing or comfort.',
  '<strong>Never give the patient anaesthetic drops to take home.</strong>',
  '<strong>After any real blow:</strong> gonioscopy and a dilated fundus at 2 to 4 weeks, then a yearly pressure if the angle is torn.'],
 body='''
<p class="lead">Most eye injuries in casualty are small and heal in days. The skill is to pick out the one that only looks small. Serious injuries are covered in <a href="oculartrauma.html">ocular trauma</a> and chemical burns in the <a href="chemical-eye-injury-protocol.html">chemical injury protocol</a>.</p>
''' + H2('mi-first', 'First, prove that it is minor') + '''
<ol>
<li><strong>Chemical?</strong> Wash now, ask later.</li>
<li><strong>What, how fast, how big?</strong> Hammering, grinding, a stick, a ball, a cracker, a fingernail. Were glasses worn?</li>
<li><strong>Vision,</strong> each eye, before any light or drop.</li>
<li><strong>Signs of an open globe:</strong> peaked pupil, dark tissue on the white, very shallow or very deep chamber, low pressure, bleeding all round with swelling. Stop, shield (do not pad), nil by mouth, call theatre.</li>
<li><strong>RAPD and movements.</strong></li>
<li><strong>Turn both lids.</strong> Vertical scratches on the cornea mean something is under the upper lid.</li>
<li><strong>Fluorescein</strong> and a Seidel test on any deep cut.</li>
<li><strong>Look through the pupil</strong> for a track in the iris or lens. Dilate in every high-speed injury.</li>
</ol>''' + H2('mi-six', 'Six common injuries') + fig('minor-eye-injuries-six', 'Six drawings: subconjunctival haemorrhage, metal foreign body with a rust ring, recurrent erosion in blue light, welder’s flash with fine dots, traumatic iritis with a pigment ring on the lens, and iridodialysis', 'Each has one warning attached. Learn the warning with the picture.')
 + H3('mi-sch', '1. Subconjunctival haemorrhage') + '''
<ul>
<li>Bright, flat, painless, with normal vision. It clears in 1 to 3 weeks and may turn yellow or spread first.</li>
<li><strong>No injury:</strong> measure the blood pressure. Ask about cough, straining, blood thinners (check the INR on warfarin) and other bruises. If it keeps returning, order a blood count and clotting tests.</li>
<li><strong>After injury:</strong> if you cannot see the back edge of the bleed, blood may be tracking from a skull base or orbital fracture. If it is raised all round, suspect a rupture beneath.</li>
<li>In a baby with no clear story, think of inflicted injury.</li>
</ul>
<p>To hand out: <a href="subconjunctival-haemorrhage.html">red blood spot on the eye (patient page)</a>.</p>''' + H3('mi-fb', '2. Metal foreign body and rust ring') + '''
<ol>
<li>Anaesthetic drops. Head firmly on the rest, hand resting on the cheekbone.</li>
<li>Look at the depth with a slit beam. If it reaches deep stroma or the chamber, remove it in theatre.</li>
<li>Approach from the side with a 26G needle, bevel up, or a spud, and lift the edge.</li>
<li>Remove the rust with a burr or the needle. <strong>A central or stubborn rust ring can wait 24 to 48 hours,</strong> when it softens. A faint stain does less harm than a deep scar.</li>
<li>Antibiotic drops or ointment four times a day until healed, a cycloplegic if it aches, pain tablets.</li>
<li>Review in 1 to 2 days. White round the crater means infection: scrape.</li>
</ol>
<p>Practise in the <a href="corneal-foreign-body-removal-simulator.html">foreign body removal simulator</a>. For vegetable matter, watch for fungus over the next two weeks, and do not give steroid.</p>''' + H3('mi-abr', '3. Abrasion, and the erosion that returns') + '''
<ul>
<li><strong>Fresh abrasion:</strong> antibiotic drops or ointment, pain tablets, no patch. A Cochrane review of 12 trials found that patching does not heal faster or hurt less. In a lens wearer, use a fluoroquinolone and see daily.</li>
<li><strong>Recurrent erosion:</strong> sharp pain on opening the eye in the morning, weeks to months after a fingernail, paper or twig scratch. The eye may look healed by the time you see it. Look for loose, wrinkled epithelium, and for dots or map lines of a dystrophy in both eyes.</li>
<li><strong>Steps:</strong> treat the acute episode as an abrasion; then lubricant ointment every night for 3 months or longer; then a bandage lens; then debridement with diamond burr, needle punctures away from the centre, or laser (PTK).</li>
<li>The Cochrane review of these treatments rates the evidence as weak. Polishing with a diamond burr after debridement cut recurrences in one trial.</li>
</ul>
<p>To hand out: <a href="recurrent-corneal-erosion.html">sudden eye pain on waking (patient page)</a>.</p>''' + H3('mi-uv', '4. Welder’s flash (photokeratitis)') + '''
<ul>
<li>Both eyes, severe pain, watering, 6 to 12 hours after welding, a germicidal lamp, or snow. Fine dots across the opening between the lids.</li>
<li>Cycloplegic drops, antibiotic ointment, pain tablets, dark room. Better in 24 to 48 hours.</li>
<li><strong>One eye only is not a flash:</strong> look for a foreign body.</li>
<li>If vision is still down when the cornea is clear, look at the macula for a <a href="laser-pointer-solar-retinopathy.html">light burn</a>.</li>
</ul>''' + H3('mi-iritis', '5. Traumatic iritis') + '''
<ul>
<li>Ache and light sensitivity within a day or two of a blow, with a few cells. The pupil may be small, or wide from tears in its edge. A <strong>Vossius ring</strong> is the print of the pupil on the lens.</li>
<li>Look hard for a small hyphaema and measure the pressure. If there is blood, go to the <a href="traumatic-hyphaema-protocol.html">hyphaema protocol</a>.</li>
<li>Cycloplegic for a few days; prednisolone 1% four times a day for about a week if it is more than mild and the epithelium is whole.</li>
<li>Still inflamed at two weeks: think of another uveitis, or a hidden foreign body.</li>
</ul>''' + H3('mi-dial', '6. Iridodialysis') + '''
<ul>
<li>The iris has torn from its root. The pupil is D-shaped, with a dark gap at the edge.</li>
<li>Small and under the lid: leave it. Glare or double vision in one eye: tinted lens, or surgical repair later.</li>
<li>It means a heavy blow. Look for lens damage, <a href="angle-recession-glaucoma.html">angle recession</a>, and a <a href="commotio-retinae-choroidal-rupture-retinal-dialysis.html">retinal dialysis</a>.</li>
</ul>''' + H2('mi-ct', 'Who needs a CT?') + '<p>High-speed metal, glass or stone with any of: an entry wound, a hole in the iris, a new lens opacity, low pressure, blood in the gel, or no clear view. Ask for thin cuts (1 mm or less) through the orbits. Plastic and wood can be missed: add a gentle B-scan if the globe is closed. <strong>No MRI</strong> until metal is excluded. See <a href="iofb-adnexal-trauma.html">intraocular foreign body</a>.</p>'
 + '<div class="dr-flag"><p><strong>Do not send home from casualty</strong></p><ul><li>Vision under 6/18 without an explanation.</li><li>Peaked pupil, low pressure or dark tissue on the white.</li><li>Any blood in the chamber in a child, or with sickle disease.</li><li>Pressure over 30.</li><li>A cut across the lid margin or the inner corner.</li><li>A child who vomits and will not look up: a trapped muscle.</li></ul></div>'
 + H2('mi-later', 'The second visit matters') + '<p>At 2 to 4 weeks after a blunt injury, do gonioscopy and a dilated examination with depression. This is when angle recession and dialysis are found. If more than half the angle is torn, the patient needs a pressure check every year for life. Write it in the notes and tell the patient why.</p>'
 + H2('mi-prevent', 'Say this before they leave') + '''
<ul>
<li>"Wear closed polycarbonate goggles for grinding and hammering, and make your helper wear them too."</li>
<li>"Come back if pain gets worse after tomorrow, if sight falls, or if you see a white spot."</li>
<li>"Do not use the numbing drops at home. They stop the pain and melt the cornea."</li>
</ul>
<p>Record a tetanus history for any dirty wound. For work, assault or road injuries, write the medicolegal details at the first visit: time, place, cause, and vision in both eyes.</p>''' + H2('mi-write', 'Write it like this')
 + write('Foreign body', 'Man, 29, grinding iron 6 hours ago, no goggles. Right VA 6/9, left 6/6. Pupils round and equal, no RAPD. Metal speck at 4 o’clock, 2 mm inside the limbus, anterior stroma, rust ring. Seidel negative. Chamber deep and quiet, iris and lens intact, dilated fundus normal: no sign of penetration. Removed with a 26G needle under proparacaine; rust mostly cleared. Moxifloxacin 4 times a day, homatropine twice a day for 2 days. Review tomorrow. Goggles advised.')
 + write('Blunt injury', 'Boy, 14, cricket ball yesterday, left. VA 6/12. Pupil 6 mm, slow. Cells 1+, no blood in the chamber. Pressure 17. Vossius ring. Macula flat; commotio in the lower outer periphery, no break seen. Traumatic iritis and commotio left. Cyclopentolate 3 times a day, prednisolone 4 times a day for a week. Review 1 week. Gonioscopy and depression booked at 4 weeks.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Not recording vision before treatment.</li><li>Removing the speck and never dilating the pupil.</li><li>Digging at a central rust ring.</li><li>Patching, then not seeing the patient the next day.</li><li>Forgetting gonioscopy at one month.</li></ul></div>',
 quiz=q(('Hammering injury, 6/6, tiny scleral mark, hole in the iris. Next step:', ['Antibiotic drops and discharge', 'CT of the orbits', 'MRI', 'Review in a week'], 1, 'A hole in the iris means that something went through.'),
  ('Large corneal abrasion, no lens wear. Which is best supported by trials?', ['Pressure patch', 'No patch', 'Steroid drops', 'Anaesthetic drops at home'], 1, 'Patching does not improve healing or pain.'),
  ('Vertical linear scratches on the upper cornea mean:', ['Herpes', 'A foreign body under the upper lid', 'Dry eye', 'Welder’s flash'], 1, 'Turn the lid.'),
  ('Sharp pain on opening the eyes in the morning, 3 months after a fingernail scratch:', ['Recurrent erosion', 'Scleritis', 'Angle closure', 'Marginal keratitis'], 0, 'Lubricant ointment at night for months is the first step in prevention.'),
  ('D-shaped pupil with a dark gap at the iris edge after a blow. At one month you must not miss:', ['Angle recession and retinal dialysis', 'Keratoconus', 'Dry eye', 'Trachoma'], 0, 'Gonioscopy and depression.'),
  ('Blood under the conjunctiva after a fall. Its back edge cannot be seen. Think of:', ['High blood pressure', 'A fracture', 'Conjunctivitis', 'Pterygium'], 1, 'The blood may be coming from behind.')),
 cards=[('Signs of an open globe', ['Peaked pupil, low pressure, very shallow or deep chamber, dark tissue on the white']), ('Rust ring at the centre', ['Leave 24 to 48 hours, then try again']), ('Patch for abrasion?', ['No: no gain in healing or pain']), ('Vossius ring', ['Pigment print of the pupil on the lens after a blow']), ('Welder’s flash: timing', ['6 to 12 hours later, both eyes']), ('One month after a blow', ['Gonioscopy and depression'])],
 sources=[C('10.1002/14651858.CD004764.pub3'), C('10.1002/14651858.CD001861.pub4'), 'American Academy of Ophthalmology. EyeWiki: Corneal foreign body; Photokeratitis; Iridodialysis'],
 rel=[('corneal-abrasion-foreign-body-protocol.html', 'Abrasion and foreign body protocol'), ('corneal-foreign-body-removal-simulator.html', 'Foreign body removal simulator'), ('traumatic-hyphaema-protocol.html', 'Traumatic hyphaema protocol'), ('commotio-retinae-choroidal-rupture-retinal-dialysis.html', 'Blunt injury of the retina'), ('angle-recession-glaucoma.html', 'Angle recession glaucoma'), ('iofb-adnexal-trauma.html', 'Intraocular foreign body')],
 cta=('our Eye Department', 'eyedepartment.html')))
