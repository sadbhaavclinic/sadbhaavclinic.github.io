from ortho_a import tb
M = []

M.append(dict(n=1, slug='orbit-eyelids-socket-anatomy', title='Anatomy of the Orbit, Eyelids and Anophthalmic Socket',
 crno='Basic sciences: orbital and adnexal anatomy, physiology of the socket',
 k60=['The orbit holds the globe, muscles, fat, nerves and vessels; after the eye is removed, an implant replaces lost volume.', 'The conjunctival fornices hold the prosthesis: shallow fornices cause instability.',
      'The upper lid is lifted by the levator (III nerve) and Müller’s muscle; lid position over the prosthesis depends on volume and support.', 'Tears and mucus keep the socket moist; too much handling or deposits increase discharge.'],
 body='''
<h2 class="grad-section">Bony orbit</h2>
<ul><li>A pyramid of seven bones (frontal, zygomatic, maxilla, sphenoid, ethmoid, lacrimal, palatine), volume about 30 mL in adults; the eyeball is about 7 mL.</li><li>Openings: optic canal (optic nerve, ophthalmic artery), superior orbital fissure (III, IV, VI, V1, ophthalmic veins), inferior orbital fissure.</li>
<li>The orbit grows with the eye in childhood: losing an eye early, without volume replacement, leads to a small orbit and facial asymmetry. This is why children need implants and progressively larger conformers and prostheses.</li></ul>
<h2 class="grad-section">Orbital contents</h2>
<ul><li>Globe, six extraocular muscles (four recti, two obliques), levator, fat in compartments, Tenon’s capsule (fascial sheath around the globe), nerves and vessels, lacrimal gland.</li><li><b>Tenon’s capsule</b> becomes important in surgery: implants are placed within it, and its closure over the implant protects against exposure.</li></ul>
<h2 class="grad-section">Eyelids and conjunctiva</h2>
''' + tb(['Structure', 'Relevance to the ocularist'], [['Levator and Müller’s muscle', 'Upper lid height; ptosis common after enucleation (volume loss, levator stretch)'], ['Orbicularis (VII)', 'Lid closure; blink spreads tears over the prosthesis'], ['Tarsal plates and canthal tendons', 'Support; lax lower lid lets the prosthesis sag or fall out'], ['Conjunctiva and fornices', 'Lining that holds the prosthesis; inferior fornix depth is crucial'], ['Lacrimal gland and drainage', 'Tears continue; drainage may be reduced']]) + '''
<h2 class="grad-section">The anophthalmic socket</h2>
<ul><li>After removal of the eye, volume is replaced partly by an orbital implant and partly by the prosthesis. Too little volume → sunken upper lid sulcus, enophthalmos, ptosis.</li>
<li><b>Post-enucleation socket syndrome:</b> deep upper sulcus, ptosis, lower lid laxity, backward tilt of the prosthesis, enophthalmos. Managed by volume augmentation (larger implant or secondary implant), lid surgery and prosthesis modification.</li><li>Movement of the prosthesis comes from the muscles attached to the implant moving the conjunctiva and the prosthesis back surface.</li></ul>
<h2 class="grad-section">Normal secretions</h2>
<p>The socket produces some mucus. Increased discharge suggests deposits on the prosthesis, poor fit, allergy, over-handling, infection, or lid problems. Healthy socket lining is pink and moist, without raw areas or exposed implant.</p>
<p class="small">Go deeper: <a href="mbbs-lids-lacrimal-orbit.html">lids, lacrimal and orbit</a>, <a href="artificial-eye-care-patients.html">artificial eye care for patients</a>.</p>
''',
 practice=[('Why do children need orbital volume replacement after eye removal?', 'The orbit grows with the eye; without volume, the orbit and face grow small and asymmetric.'),
  ('What is post-enucleation socket syndrome?', 'Deep upper sulcus, ptosis, lower lid laxity, backward tilt of the prosthesis and enophthalmos from volume loss.'),
  ('Which structure mainly holds the prosthesis in place?', 'The conjunctival fornices, especially the inferior fornix, with lid support.'),
  ('What is the approximate volume of the adult globe?', 'About 7 mL.'),
  ('Name causes of increased socket discharge.', 'Deposits, poor fit, over-handling, allergy, infection, lid malposition.')],
 test=[("The adult orbit volume is about:", ["7 mL", "30 mL", "100 mL", "3 mL"], 1, "Globe ~7 mL."),
  ("The upper lid is mainly lifted by the:", ["Orbicularis", "Levator palpebrae", "Inferior rectus", "Frontalis only"], 1, "III nerve."),
  ("A lax lower lid may cause the prosthesis to:", ["Move better", "Sag or fall out", "Change colour", "Grow"], 1, "Poor support."),
  ("The fascial sheath around the globe is:", ["Periosteum", "Tenon's capsule", "Dura", "Descemet"], 1, "Implant placed within."),
  ("A deep upper lid sulcus after enucleation indicates:", ["Excess volume", "Volume deficiency", "Infection", "Normal healing"], 1, "Socket syndrome."),
  ("Prosthesis movement comes from:", ["The optic nerve", "Muscles attached to the implant moving tissues", "Tears", "Lids only"], 1, "Motility transfer."),
  ("Losing an eye in infancy without volume replacement leads to:", ["A larger orbit", "Orbital and facial hypoplasia", "No change", "Myopia"], 1, "Growth stimulus lost."),
  ("Healthy socket lining appears:", ["White and dry", "Pink and moist", "Black", "Yellow"], 1, "Normal conjunctiva.")]))

M.append(dict(n=2, slug='eye-removal-surgery-implants', title='Eye Removal Surgery, Orbital Implants and Their Complications',
 crno='Surgical background: enucleation, evisceration, exenteration, implants, conformers, complications',
 k60=['Enucleation removes the whole globe (needed for intraocular tumours); evisceration removes the contents keeping the sclera (often better motility, not for tumours).',
      'Implants: PMMA or silicone spheres (non-integrated) or porous polyethylene/hydroxyapatite (integrated, allow tissue ingrowth).', 'A conformer is placed at surgery to keep the fornices open while healing.',
      'Exposure and extrusion of the implant, contracted socket and infection are the main complications the ocularist must recognise.'],
 body='''
<h2 class="grad-section">Operations</h2>
''' + tb(['Operation', 'What is removed', 'Typical reasons', 'Notes'], [['Enucleation', 'Whole globe, muscles detached and reattached to implant', 'Intraocular tumour (retinoblastoma, melanoma), blind painful eye, severe trauma (and fear of sympathetic ophthalmia)', 'Optic nerve cut; implant inside Tenon’s'], ['Evisceration', 'Contents (cornea may be kept or removed), sclera retained', 'Blind painful eye, endophthalmitis', 'Not for suspected tumour; muscles stay attached; good motility'], ['Exenteration', 'Orbital contents, often lids', 'Orbital or eyelid cancers', 'Needs an orbital prosthesis (often silicone) or reconstruction']]) + '''
<h2 class="grad-section">Orbital implants</h2>
''' + tb(['Type', 'Examples', 'Features'], [['Non-integrated', 'PMMA, silicone spheres', 'Smooth, cheaper, low exposure risk; may migrate'], ['Integrated (porous)', 'Porous polyethylene, hydroxyapatite, aluminium oxide', 'Tissue grows into pores; muscles can be sutured directly; better stability; can be pegged (less common now because of complications)'], ['Wrapped implants', 'Covered with donor sclera, fascia or synthetic mesh', 'Allows muscle attachment to non-porous spheres'], ['Dermis-fat graft', 'Patient’s own tissue', 'Used in children (grows) and contracted sockets']]) + '''
<p>Implant size: typically 18–22 mm in adults; too large causes exposure, too small causes volume deficiency.</p>
<h2 class="grad-section">Conformers</h2>
<ul><li>Clear plastic shells placed at surgery to maintain fornices; some have holes for drainage and drop instillation.</li><li>Kept in until the ocularist fits the first prosthesis, usually about 4–8 weeks after surgery when swelling settles.</li>
<li>Children: progressively larger conformers expand the socket.</li><li>If a conformer falls out, it should be cleaned and replaced promptly (or the patient seen), as fornices can shrink quickly.</li></ul>
<h2 class="grad-section">Complications</h2>
''' + tb(['Complication', 'Signs', 'Ocularist action'], [['Implant exposure', 'Grey/white implant visible through a conjunctival defect, discharge', 'Stop wearing if advised; refer to surgeon; may need modification to remove pressure'], ['Extrusion / migration', 'Implant pushing forward or shifting; prosthesis tilting', 'Refer'], ['Contracted socket', 'Shallow fornices, prosthesis cannot be retained', 'Refer for grafting (mucous membrane, dermis-fat); expansion with progressive conformers'], ['Infection', 'Pain, swelling, heavy purulent discharge, fever', 'Urgent medical review'], ['Pyogenic granuloma', 'Red fleshy lump on the lining', 'Refer; smooth the prosthesis back surface'], ['Ptosis and sulcus deformity', 'Lid droop, deep sulcus', 'Modify prosthesis shape; refer for surgery'], ['Giant papillary conjunctivitis', 'Itch, mucus, papillae under upper lid', 'Polish, clean, anti-allergy treatment']]) + '''
<h2 class="grad-section">Sympathetic ophthalmia</h2>
<p>A rare inflammation of the healthy eye after injury or surgery to the other eye. It is one reason early enucleation is considered after severe penetrating injury with no vision. Patients with one eye should report any redness, pain or blur in the remaining eye promptly.</p>
<p class="small">Go deeper: <a href="enucleation-evisceration-exenteration.html">enucleation, evisceration and exenteration</a>, <a href="oculoplasty-treatment.html">oculoplasty</a>.</p>
''',
 practice=[('When is evisceration contraindicated?', 'When an intraocular tumour is suspected (and in some cases of severe phthisis).'),
  ('What is the advantage of porous implants?', 'Tissue ingrowth and direct muscle attachment give stability and good motility.'),
  ('When is the first prosthesis usually fitted?', 'About 4–8 weeks after surgery once swelling settles.'),
  ('What should a patient do if the conformer falls out?', 'Clean and replace it promptly or be seen quickly, since fornices can shrink.'),
  ('How does implant exposure appear?', 'A defect in the lining showing white or grey implant material, often with discharge.')],
 test=[("Retinoblastoma requires which operation if the eye is removed?", ["Evisceration", "Enucleation", "Exenteration always", "Iridectomy"], 1, "Tumour."),
  ("Exenteration needs a:", ["Shell", "Orbital prosthesis or reconstruction", "Contact lens", "Glasses only"], 1, "Contents removed."),
  ("Hydroxyapatite implants are:", ["Non-porous", "Porous and integrated", "Made of glass", "Temporary"], 1, "Tissue ingrowth."),
  ("A dermis-fat graft is useful in:", ["Adults only", "Children and contracted sockets", "Tumour cases always", "Never"], 1, "Grows with child."),
  ("Typical adult implant diameter is:", ["10 mm", "18–22 mm", "30 mm", "5 mm"], 1, "Volume replacement."),
  ("A conformer's main purpose is to:", ["Treat infection", "Maintain the fornices", "Improve vision", "Colour the eye"], 1, "Prevents contraction."),
  ("A red fleshy lump on the socket lining is likely:", ["Melanoma", "Pyogenic granuloma", "Normal", "Implant"], 1, "Refer."),
  ("Sympathetic ophthalmia affects:", ["The removed eye", "The healthy fellow eye", "The lids", "The orbit bone"], 1, "Rare.")]))

M.append(dict(n=3, slug='patient-assessment-counselling-children', title='Patient Assessment, Counselling and Children',
 crno='Patient care: history, socket examination, expectations, psychosocial support, consent, paediatric care',
 k60=['Assess the socket, lids, implant and the fellow eye before every fitting; refer problems first.', 'Losing an eye involves grief; listen, explain, set realistic expectations about appearance and movement.',
      'Children need early fitting and regular enlargement to support orbital growth; involve parents and teachers.', 'Protect the remaining eye: polycarbonate glasses and regular eye checks.'],
 body='''
<h2 class="grad-section">History</h2>
<ul><li>Cause and date of eye loss (trauma, tumour, infection, congenital), type of surgery and implant, previous prostheses and problems.</li><li>General health: diabetes, allergies, skin conditions, dexterity (arthritis, tremor), cognitive ability.</li>
<li>Symptoms: discharge, discomfort, prosthesis falling out, appearance concerns.</li><li>Vision and health of the other eye; glasses use; occupation and hobbies (sports, swimming).</li><li>Emotional impact and support at home.</li></ul>
<h2 class="grad-section">Examination</h2>
''' + tb(['Look at', 'Note'], [['Lids', 'Ptosis, retraction, laxity, entropion/ectropion, lash position, closure'], ['Socket lining', 'Colour, moisture, papillae, granulomas, ulcers'], ['Implant', 'Coverage, exposure, position, motility'], ['Fornices', 'Depth, especially inferior; bands or adhesions'], ['Existing prosthesis', 'Fit, deposits, scratches, crazing, colour match, movement'], ['Fellow eye', 'Iris colour, pupil size, scleral colour and vessels, position, any disease']]) + '''
<p>Photograph with consent for records and colour matching. Refer infections, exposure, granulomas, or fellow-eye symptoms before fitting.</p>
<h2 class="grad-section">Counselling and expectations</h2>
<ul><li>Explain what an artificial eye can and cannot do: it restores appearance, not vision; movement is usually less than a natural eye; the pupil does not change size.</li>
<li>Discuss care routines, polishing and replacement schedules, costs.</li><li>Recognise grief, anxiety, depression and social withdrawal; offer support and peer contacts; refer to counselling when needed.</li>
<li>Driving: many countries allow private driving with one eye if the remaining eye meets vision and field standards, often after an adaptation period; commercial licences have stricter rules. Advise checking local rules.</li><li>Adaptation to monocular vision: judging depth improves with time; use head movement.</li></ul>
<h2 class="grad-section">Consent and records</h2>
<p>Explain procedures (impression, fitting), materials, costs and follow-up; obtain consent (parents for children); document findings, photographs, materials, colour formulas and appointments.</p>
<h2 class="grad-section">Children</h2>
<ul><li>Fit as early as possible after surgery or diagnosis (e.g. after enucleation for retinoblastoma, or in congenital microphthalmia/anophthalmia).</li><li><b>Congenital anophthalmia/microphthalmia:</b> early, serial expansion with conformers of increasing size (and sometimes orbital expanders) to stimulate orbital and lid growth.</li>
<li>Review every few months in early years; enlarge or remake frequently; teach parents insertion, removal and cleaning; school support.</li><li>Retinoblastoma survivors need lifelong follow-up for second cancers and the remaining eye; genetic counselling for families.</li></ul>
<h2 class="grad-section">Protecting the remaining eye</h2>
<p>Polycarbonate glasses (even plano) for daily wear and sports; safety eyewear at work; regular eye examinations; urgent review for any pain, redness or blur in the seeing eye.</p>
<p class="small">Go deeper: <a href="living-with-one-eye.html">living with one eye</a>, <a href="artificial-eye-care-patients.html">artificial eye care</a>.</p>
''',
 practice=[('What do you examine before taking an impression?', 'Lids, socket lining, implant coverage and motility, fornix depth, existing prosthesis and fellow eye.'),
  ('What realistic expectations should a new patient have?', 'Good appearance, some movement but less than a natural eye, a pupil that does not change size, and regular care and review.'),
  ('How are children with congenital anophthalmia managed?', 'Early serial expansion with increasing conformers (and sometimes expanders), then prostheses enlarged as the child grows.'),
  ('How do you protect the remaining eye?', 'Polycarbonate glasses, safety eyewear and regular eye checks.'),
  ('What emotional reactions are common after eye loss?', 'Grief, anxiety, low mood, self-consciousness and social withdrawal.')],
 test=[("Before fitting, an exposed implant should be:", ["Ignored", "Referred to the surgeon", "Covered with paint", "Polished"], 1, "Medical problem."),
  ("A prosthetic eye restores:", ["Vision", "Appearance", "Depth perception", "Colour vision"], 1, "Not sight."),
  ("Congenital anophthalmia needs:", ["Waiting until adulthood", "Early serial socket expansion", "No treatment", "Glasses only"], 1, "Growth."),
  ("The remaining eye should be protected with:", ["Glass lenses", "Polycarbonate lenses", "No glasses", "Tinted glass"], 1, "Impact."),
  ("Retinoblastoma survivors need lifelong follow-up because of:", ["Myopia", "Second cancers and remaining eye risk", "Glaucoma only", "Dry eye"], 1, "Especially heritable cases."),
  ("Photographs for records require:", ["Nothing", "Consent", "Payment", "Police approval"], 1, "Privacy."),
  ("Depth judgement with one eye:", ["Never improves", "Improves with time and head movement", "Is unaffected", "Is lost completely forever"], 1, "Monocular cues."),
  ("A child's prosthesis is usually reviewed:", ["Every 10 years", "Every few months in early years", "Never", "Only if it falls out"], 1, "Growth.")]))

M.append(dict(n=4, slug='materials-pmma-glass-silicone-safety', title='Materials: PMMA, Glass, Pigments and Safety',
 crno='Materials science: acrylic polymerisation, glass prostheses, silicones, pigments, laboratory safety',
 k60=['Most custom prostheses are PMMA (polymethyl methacrylate): durable, polishable, can be modified and repaired.', 'Heat-cured acrylic has less residual monomer than self-cured; residual monomer can irritate tissues.',
      'Glass (cryolite) eyes are still made in parts of Europe; they are light and smooth but break and etch with time.', 'Lab safety: ventilation, gloves, eye protection, safe storage of flammable monomer, dust control while grinding.'],
 body='''
<h2 class="grad-section">PMMA (acrylic resin)</h2>
<ul><li>Supplied as a powder (polymer beads with initiator, e.g. benzoyl peroxide, and pigments for scleral shades) and a liquid (methyl methacrylate monomer with inhibitor).</li>
<li><b>Polymerisation</b>: free-radical reaction started by heat (heat-cured) or chemical activators (self-cured, cold-cure). Mixing powder and liquid passes through sandy, stringy, dough and rubbery stages; packing is done at dough stage.</li>
<li><b>Heat curing</b> in a flask under pressure in a water bath (protocols vary, e.g. several hours at about 70 °C then a short boil) gives a dense material with low residual monomer and few bubbles.</li><li><b>Self-cure</b> acrylic is used for repairs and adjustments; more residual monomer, more porosity, slight colour instability.</li>
<li>Problems: porosity (from undermixing, overheating, insufficient pressure), crazing (solvent contact, stress), shrinkage (pure monomer shrinks about 21% by volume; a typical powder–liquid dough about 6–7%, so the correct ratio matters).</li></ul>
<h2 class="grad-section">Glass (cryolite) prostheses</h2>
<ul><li>Hand-blown from cryolite glass; traditional in Germany and some European centres.</li><li>Very smooth and well tolerated; cannot be adjusted or polished in the same way; surface etched by tears over 1–2 years; can break if dropped; replaced more often.</li></ul>
<h2 class="grad-section">Silicones</h2>
<ul><li>Medical-grade silicone elastomers are used for orbital and facial prostheses after exenteration: flexible, skin-like, intrinsically and extrinsically coloured.</li><li>Retention by adhesives, spectacles or osseointegrated implants; replaced every 1–2 years as colour and edges deteriorate.</li></ul>
<h2 class="grad-section">Pigments and fibres</h2>
<ul><li>Iris and scleral colours from artist-grade pigments in a clear acrylic binder or monomer-based paints; must be stable, non-toxic once encapsulated.</li><li>Veins imitated with fine red silk or acrylic fibres or painted lines.</li><li>All painted layers are sealed under clear PMMA so nothing touches the tissues.</li></ul>
<h2 class="grad-section">Biocompatibility and allergy</h2>
<ul><li>Fully cured PMMA is inert; residual monomer may cause irritation or, rarely, allergy (patients and technicians).</li><li>Proper curing and thorough polishing reduce irritation.</li></ul>
<h2 class="grad-section">Laboratory safety</h2>
''' + tb(['Hazard', 'Control'], [['Monomer vapour (flammable, irritant, sensitiser)', 'Fume extraction, closed containers, no flames, gloves (nitrile), store small amounts'], ['Acrylic and plaster dust', 'Dust extraction, masks, eye protection when grinding'], ['Heat (curing baths, burners)', 'Training, burn first aid'], ['Rotary tools', 'Guards, eye protection, tie back hair'], ['Chemicals (separating media, solvents)', 'Labels, safety data sheets, ventilation']]) + '''
<p class="small">Go deeper: <a href="ocularist-artificial-eye-career-guide.html">ocularist career guide</a>.</p>
''',
 practice=[('Why is heat-cured PMMA preferred for prostheses?', 'Lower residual monomer, less porosity and better colour stability than self-cured acrylic.'),
  ('At what stage is acrylic dough packed into the flask?', 'The dough stage.'),
  ('Name a cause of porosity in acrylic.', 'Overheating during curing, undermixing or insufficient pressure.'),
  ('What is the main drawback of glass eyes?', 'Surface etching over time and risk of breakage; cannot be adjusted.'),
  ('What safety measures apply to monomer?', 'Ventilation, no flames, closed storage, gloves and eye protection.')],
 test=[("Most custom artificial eyes today are made of:", ["Glass", "PMMA", "Silicone", "Metal"], 1, "Acrylic."),
  ("The initiator in PMMA powder is often:", ["Benzoyl peroxide", "Sodium chloride", "Calcium", "Iodine"], 0, "Free radicals."),
  ("Self-cure acrylic contains more:", ["Pigment", "Residual monomer", "Water", "Glass"], 1, "Irritation risk."),
  ("Mixing pre-polymerised powder with liquid monomer (rather than using monomer alone) mainly reduces:", ["Colour", "Polymerisation shrinkage", "Strength", "Weight"], 1, "Pure monomer shrinks about 21% by volume; a typical dough about 6–7%."),
  ("Cryolite is used for:", ["Silicone prostheses", "Glass eyes", "Paints", "Implants"], 1, "Traditional."),
  ("Orbital prostheses after exenteration are usually made of:", ["PMMA only", "Silicone", "Glass", "Wax"], 1, "Skin-like."),
  ("Monomer vapour is:", ["Inert", "Flammable and irritant", "Odourless", "Edible"], 1, "Ventilate."),
  ("Painted iris layers are sealed by:", ["Varnish", "Clear PMMA", "Tape", "Nothing"], 1, "Encapsulated.")]))

M.append(dict(n=5, slug='impressions-modelling-fitting', title='Impressions, Wax Modelling and Fitting',
 crno='Technical skills: socket impressions, wax pattern, fitting for comfort, motility and lid contour',
 k60=['A custom impression copies the socket shape for comfort, retention and movement.', 'Alginate or silicone impression materials are used with an impression tray or stock shell with a stem.',
      'Wax pattern is modified until lid contour, sulcus, gaze direction and motility are right, checked with the patient upright looking straight ahead.', 'Iris position is aligned with the fellow pupil in primary gaze, matching height and horizontal position.'],
 body='''
<h2 class="grad-section">Impression methods</h2>
''' + tb(['Method', 'How', 'Notes'], [['External impression with tray', 'Hollow perforated tray with a stem placed in the socket; impression material injected', 'Common; patient moves eyes and blinks to mould'], ['Modified stock shell', 'Stock shell adjusted with wax or acrylic', 'Quick; less accurate'], ['Digital scanning (emerging)', 'Optical or other scanning of socket and fellow eye', 'Research and specialised centres']]) + '''
<h3>Impression materials</h3>
<ul><li><b>Alginate:</b> easy, cheap, short working time, must be poured quickly (dimensional change).</li><li><b>Silicone (addition-cure):</b> accurate, stable, more expensive.</li><li>Check for allergies; ensure the material does not run into tear ducts or wounds.</li></ul>
<h3>Procedure</h3>
<ol><li>Explain to the patient; examine socket; remove old prosthesis; clean if needed (topical anaesthetic drops if allowed by protocol).</li><li>Select a tray size; insert; inject material slowly until it fills fornices and lifts lids naturally.</li>
<li>Ask the patient to look straight, blink gently and move eyes as advised while the material sets.</li><li>Remove, inspect for voids, rinse; check the socket for retained material.</li><li>Pour stone or form a wax replica from the impression.</li></ol>
<h2 class="grad-section">Wax pattern and fitting</h2>
<ul><li>A wax (or clear acrylic) pattern is made from the impression and tried in the socket.</li><li><b>Check:</b> comfort; upper and lower lid contour matching the other side; palpebral aperture height; upper sulcus depth; projection (front-to-back position) compared with the fellow eye from the side and above; gaze direction; movement in all directions; blink closure.</li>
<li>Add wax to fill a deep sulcus or support a ptotic lid; remove wax where it pushes lids or causes pressure.</li><li><b>Iris placement:</b> patient seated upright fixing a distant target; mark the centre to match the fellow pupil horizontally and vertically, allowing for any gaze difference.</li></ul>
<h2 class="grad-section">Fitting principles</h2>
<ul><li>A thinner, lighter prosthesis is more comfortable and moves better; avoid over-filling.</li><li>Smooth, rounded edges; no sharp ridges on the back surface that could cause granulomas.</li>
<li>Correct lower edge support to prevent lower lid sagging; avoid pressure on the inferior fornix that stretches the lid.</li><li>Check that lids close over the prosthesis or nearly so; incomplete closure causes dryness and deposits.</li></ul>
<p class="small">Go deeper: <a href="artificial-eye-care-patients.html">artificial eye care</a>.</p>
''',
 practice=[('Why are custom impressions better than stock shells?', 'They match the socket shape for comfort, retention and motility, reducing pressure areas and discharge.'),
  ('What are the drawbacks of alginate?', 'Short working time and dimensional change if not poured promptly.'),
  ('How is the iris position chosen?', 'With the patient upright fixing a distant target, matching the fellow pupil horizontally and vertically.'),
  ('How do you correct a deep upper sulcus with the prosthesis?', 'Add volume to the upper part of the pattern carefully, without pushing the lid or overfilling.'),
  ('Why avoid an overfilled prosthesis?', 'It is heavy, stretches lids, reduces movement and increases discomfort and discharge.')],
 test=[("Alginate impressions must be:", ["Stored for days", "Poured promptly", "Frozen", "Heated"], 1, "Dimensional change."),
  ("Addition silicone impressions are:", ["Unstable", "Accurate and dimensionally stable", "Edible", "Glass-based"], 1, "Preferred where affordable."),
  ("During impression, the patient should:", ["Close eyes tightly", "Look straight and blink gently as instructed", "Lie face down", "Talk continuously"], 1, "Natural moulding."),
  ("Iris placement is done with the patient:", ["Lying down", "Upright fixing a distant target", "Looking down", "Eyes closed"], 1, "Primary gaze."),
  ("A heavy overfilled prosthesis causes:", ["Better motility", "Lid stretching and poor movement", "Better comfort", "Less discharge"], 1, "Keep it light."),
  ("Sharp ridges on the back surface may cause:", ["Better retention", "Granulomas and irritation", "Colour change", "Nothing"], 1, "Smooth surfaces."),
  ("Projection is compared with the fellow eye viewed:", ["Only from the front", "From the side and from above", "With a microscope", "Never"], 1, "Profile."),
  ("Digital socket scanning is:", ["Standard everywhere", "Emerging in specialised centres", "Banned", "Used for glass eyes only"], 1, "Developing.")]))
