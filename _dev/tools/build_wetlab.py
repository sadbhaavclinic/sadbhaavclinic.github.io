import html,re
E=lambda s: html.escape(s,quote=False)
DR=[
('Microscope and two-hand control','Get comfortable with focus, centring, the foot pedal and using both hands under the microscope.',
 ['Set eyepieces to your refraction and the interpupillary distance; adjust seat height so your forearms rest on the table.',
  'Place a goat eye in the holder. Centre and focus on the cornea with the foot pedal, without looking away from the eyepieces.',
  'With fine forceps in each hand, pick up and transfer a small piece of suture from one side of the cornea to the other, ten times.',
  'Repeat with your non-dominant hand leading.'],
 [('Image drifts out of focus','Rest your wrists; use the pedal, not your head, to refocus.'),('Tremor','Support the ulnar side of both hands on the eye holder or wrist rest.')],
 ['Field stays centred and focused throughout','Ten transfers without dropping the suture','Both hands used equally']),
('Clear corneal incision','Make a three-plane, self-sealing clear corneal incision and side ports.',
 ['Firm the globe (inject saline or viscoelastic through a side port if soft).','Make a 1 mm side port with a 15° knife about 60–90° from the main wound.',
  'With the keratome, make a shallow vertical groove, then advance in the plane of the cornea for about 2 mm, then dip into the chamber.',
  'Fill the chamber with saline; press on the posterior lip with a cannula and check for leaks with fluorescein.'],
 [('Tunnel too short or leaks','Keep the blade flat for longer before dipping in.'),('Premature entry','Keep the heel of the blade up and the eye firm.'),('Descemet detachment','Advance the blade fully into the chamber before withdrawing; do not enter twice.')],
 ['Wound width matches the keratome','Tunnel length about 1.75–2 mm','Watertight on pressure ten times in a row']),
('Scleral tunnel for small-incision surgery','Make a frown or straight scleral tunnel and a corneal pocket for manual small-incision surgery.',
 ['Fornix-based conjunctival flap; light cautery.','Partial-thickness scleral groove (about one-third depth) 1.5–2 mm behind the limbus, about 6–7 mm long.',
  'Dissect forward with a crescent knife in one plane, 1–1.5 mm into clear cornea; widen the inner pocket.','Enter with a keratome and enlarge the internal opening wider than the external.'],
 [('Button-holing the roof','Groove deeper; keep the crescent bevel up and flat.'),('Premature entry','Do not dip the tip; sweep side to side.'),('Too deep (scleral perforation)','Stop, regroove more superficially.')],
 ['Even thickness of the roof','Internal opening wider than external','Self-sealing at the end']),
('Capsulorhexis','Make a round, centred, continuous curvilinear capsulorhexis of 5–5.5 mm.',
 ['Stain the capsule with trypan blue under air, then fill with viscoelastic.','Start a central flap with a cystitome (bent 26G needle).',
  'Fold the flap over and tear in small steps, regrasping close to the tear front every 90°.','Mark the target size first with a corneal marker or use the pupil as a guide.'],
 [('Run-out to the periphery','Deepen the chamber with more viscoelastic, flatten the lens, pull the flap back towards the centre (Little technique).'),('Too small','Enlarge with a second spiral tear after IOL insertion.'),('Elastic capsule in young goat eyes','Use more viscoelastic and smaller steps; this capsule is harder than in a human cataract.')],
 ['Round and centred','Size within 0.5 mm of target','No run-out in ten consecutive eyes']),
('Hydrodissection and rotation','Free the nucleus from the cortex and rotate it in the bag.',
 ['Lift the capsulorhexis edge with the cannula tip just under the anterior capsule.','Inject a slow steady stream of saline until a fluid wave crosses the red reflex.',
  'Press gently on the centre of the nucleus to push fluid round and release the bag.','Rotate the nucleus with a second instrument in both directions.'],
 [('No fluid wave','Move the cannula further under the capsule edge.'),('Capsule blow-out','Inject slowly, and decompress the nucleus between injections.')],
 ['Visible fluid wave','Nucleus rotates freely 360° both ways','No capsule damage']),
('Nucleus management: groove and chop','Practise phaco sculpting and chopping on a hardened lens.',
 ['Harden the lens following your wet lab\'s protocol (for example brief microwave heating or a fixative injection).','Sculpt a central groove one and a half phaco-tip widths wide and deep enough to crack.',
  'Crack into two halves; rotate and chop each half into quadrants.','Bring each fragment to the centre and emulsify it away from the endothelium and posterior capsule.'],
 [('Groove too shallow to crack','Sculpt deeper centrally where the nucleus is thickest.'),('Chopper catching the capsule','Keep the chopper under the anterior capsule edge, tip horizontal until it reaches the nucleus edge.'),('Wound burn','Keep flow up; use pulse or burst mode; do not occlude the sleeve.')],
 ['Clean crack in two','Four quadrants removed with the posterior capsule intact','Energy used falls across sessions']),
('IOL injection and dialling','Load and inject a foldable IOL and centre it in the bag.',
 ['Load the IOL into the cartridge with viscoelastic, haptics in the correct orientation.','Insert the cartridge bevel-down into the wound and inject slowly, guiding the leading haptic into the bag.',
  'Dial the trailing haptic into the bag with a Sinskey hook.','Remove the viscoelastic from behind and in front of the IOL.'],
 [('IOL flips upside down','Check haptic orientation in the cartridge before injecting.'),('Trailing haptic stuck in the wound','Push it down and in with the hook, then rotate.')],
 ['IOL in the bag and centred','Correct side up','No capsule tear']),
('Corneal suturing','Place and bury interrupted 10-0 nylon sutures in the cornea.',
 ['Make a 3 mm full-thickness corneal laceration on a firm eye.','Enter perpendicular to the cornea about 1 mm from the wound edge at about 90% depth; exit at the same depth and distance on the other side.',
  'Tie a 3-1-1 knot (or 2-1-1) with tying forceps; tension just enough to close the wound.','Trim close to the knot and rotate it into the needle track to bury it.'],
 [('Sutures too shallow (leak)','Enter vertically, then turn the needle along its curve.'),('Too tight (flattening, astigmatism)','Close with gentle tension; check the wound with fluorescein.'),('Knot will not bury','Rotate towards the side where the suture is longer.')],
 ['Equal bites both sides','Depth about 90%','Watertight wound with buried knots']),
]
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
o=['<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'
   f'<li>{len(DR)} wet-lab drills, each with a clear aim, steps, common faults with fixes, and a self-check list.</li>'
   '<li>Do one drill many times rather than many drills once; move on only when you pass the self-check several times in a row.</li>'
   '<li>Record your session through the microscope and review it with a senior.</li>'
   '<li>Treat animal eyes as biological waste and wear eye protection.</li></ul></div>',
   '<p class="lead">These drills turn wet-lab time into measurable progress. Use them alongside the <a href="wet-lab-training-guide.html">wet-lab training guide</a>, which covers practice eyes, setting up a station and the overall skill ladder.</p>',
   '<nav class="grad-toc" aria-label="Drills"><p class="mb-1"><strong>Drills</strong>: '+', '.join(f'<a href="#wd-{slug(t)}">{i}. {E(t)}</a>' for i,(t,*_ ) in enumerate(DR,1))+'</p></nav>']
for i,(t,aim,steps,faults,check) in enumerate(DR,1):
    o.append(f'<h2 id="wd-{slug(t)}" class="grad-section">Drill {i}: {E(t)}</h2><p><strong>Aim:</strong> {E(aim)}</p><ol>'+''.join(f'<li>{E(s)}</li>' for s in steps)+'</ol>')
    o.append('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Fault</th><th>Fix</th></tr></thead><tbody>'+''.join(f'<tr><td>{E(a)}</td><td>{E(b)}</td></tr>' for a,b in faults)+'</tbody></table></div>')
    o.append('<p class="mb-1"><strong>Self-check</strong> (tick all before moving on):</p><ul style="list-style:none;padding-left:0">'+''.join(f'<li>☐ {E(c)}</li>' for c in check)+'</ul>')
o.append('<h2 id="wd-log" class="grad-section">Logbook columns</h2><div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Date</th><th>Eye type</th><th>Drill</th><th>Attempts</th><th>Passed self-check?</th><th>Main fault</th><th>Change next time</th></tr></thead><tbody><tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table></div>')
o.append('<div class="me-traps"><p><strong>Common mistakes</strong></p><ul><li>Practising on a soft eye: incisions feel nothing like theatre.</li><li>Jumping to full cases before each step is reliable.</li><li>Never watching your own video.</li><li>Practising only with the dominant hand.</li></ul></div>')
o.append('<p>Related: <a href="wet-lab-training-guide.html">wet-lab training guide</a>, <a href="ophthalmic-blades-knives-trocars-guide.html">blades, knives and trocars</a>, <a href="ophthalmic-instruments-atlas.html">Instruments Atlas</a>, <a href="osce-cataract.html">cataract OSCE stations</a>.</p>')
PAGE=dict(file='wet-lab-drills-ophthalmology.html',body='\n'.join(o),hub='lens',aud='P',
  title='Wet-Lab Drills for Ophthalmology Residents: 8 Step-by-Step Exercises with Self-Check Lists',short='Wet-Lab Drills',
  desc='Eight step-by-step wet-lab drills for ophthalmology residents: microscope control, clear corneal incision, scleral tunnel, capsulorhexis, hydrodissection, groove and chop, IOL injection and corneal suturing, each with faults, fixes and a self-check list.',
  cards=[{"f":"Capsulorhexis target size","b":["5–5.5 mm, round and centred"]},{"f":"Clear corneal tunnel length","b":["About 1.75–2 mm, three-plane"]},{"f":"Corneal suture depth","b":["About 90% depth, equal bites on both sides"]}],
  sources=['International Council of Ophthalmology: ICO-OSCAR surgical competency rubrics','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 11: Lens and Cataract, 2025–2026'],
  related=[('wet-lab-training-guide.html','Wet-lab training guide'),('ophthalmic-blades-knives-trocars-guide.html','Blades, knives and trocars'),('osce-cataract.html','Cataract OSCE stations')])
