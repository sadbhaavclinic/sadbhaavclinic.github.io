import sys
sys.path.insert(0,'/home/claude/tools')
import batche as E
import build_generic as G
P0=len(E.P)
add=E.add
add('corneal-laceration-suturing-simulator.html','cornea','PO','Corneal Laceration Suturing Simulator: Bite Length, Depth, Spacing and a Watertight Seidel Test','Corneal Suturing Simulator',
 'Practise suturing corneal and corneoscleral lacerations: place each 10-0 nylon bite with the mouse, choose its depth, and get feedback on equal bites, length, orientation, visual axis, spacing and a Seidel test for leaks.',
 [{"f":"Corneal laceration sutures","b":["10-0 nylon, about 90% depth","Equal bites, perpendicular to the wound"]},{"f":"Bite length","b":["Shorter centrally (about 1 mm each side)","Longer peripherally (1.5–2 mm)"]},{"f":"Corneoscleral wound","b":["First suture at the limbus"]},{"f":"Finish","b":["Rotate and bury the knots; Seidel test"]}],
 ['Hamill MB. Repair of the traumatized cornea. In: Krachmer JH, Mannis MJ, Holland EJ, eds. Cornea. Elsevier','Eisner G. Eye Surgery: An Introduction to Operative Technique. Springer','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 8: External Disease and Cornea'],
 [('oculartrauma.html','Ocular trauma'),('keratoplasty-suturing-simulator.html','Keratoplasty suturing simulator'),('lid-laceration-repair-simulator.html','Lid laceration repair'),('surgery-simulator.html','Surgery Simulator')],
 key=['10-0 nylon at about 90% depth: shallow bites gape inside, full-thickness bites leak and let infection in.','Equal bites on both sides, perpendicular to the wound.','Shorter bites centrally, longer peripherally; keep sutures out of the visual axis where possible.','In a corneoscleral wound, close the limbus first to restore the landmark.','Bury the knots and check with a Seidel test.'],
 lead='Click where the needle enters and exits for each suture. Every bite is checked for length, symmetry, orientation, depth and the visual axis, and a Seidel test shows any leak.',mod='suture',lib='surgsim',
 how=['Choose a laceration.','Set the bite depth, then click the entry point and the exit point on the other side of the wound.','Repeat until the wound is closed, rotate and bury the knots, then run the Seidel test.'],
 teach='<p>Real repairs start with the essentials this simulator does not show: protect the globe, reposit or excise prolapsed uvea, restore the chamber with OVD, and give systemic antibiotics and tetanus cover.</p>',
 mistakes=['Unequal bites, which make the edges override.','Full-thickness bites.','Long sutures across the visual axis.','Leaving knots exposed.'])
add('keratoplasty-suturing-simulator.html','cornea','PO','Keratoplasty Suturing Simulator: Cardinal Sutures, Even Spacing and Suture-Induced Astigmatism','Keratoplasty Suturing Simulator',
 'Place 16 interrupted 10-0 nylon sutures in a penetrating keratoplasty: learn the cardinal order (12, 6, 3, 9), even spacing and tension, and see the astigmatism a tight suture creates.',
 [{"f":"Cardinal sutures","b":["12, then 6 (decides tissue distribution), then 3 and 9"]},{"f":"16 interrupted sutures","b":["Radial, equally spaced, even tension"]},{"f":"Tight suture","b":["Steepens its meridian","Selective removal later, guided by topography"]}],
 ['Krachmer JH, Mannis MJ, Holland EJ, eds. Cornea. Elsevier (penetrating keratoplasty technique)','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 8: External Disease and Cornea'],
 [('keratoplasty-types.html','Types of keratoplasty'),('dmek-dsaek-simulator.html','DMEK and DSAEK simulator'),('corneal-laceration-suturing-simulator.html','Corneal suturing simulator'),('surgery-simulator.html','Surgery Simulator')],
 key=['Place the four cardinal sutures first: 12, 6, 3 and 9.','The second (6 o’clock) suture decides how evenly the graft tissue is distributed.','16 interrupted sutures, radial and evenly spaced (22.5° apart), with even tension.','Tight sutures steepen their meridian; remove them selectively later, guided by topography.'],
 lead='Place each suture on the graft–host junction and choose its tension. The simulator checks the cardinal order and spacing and estimates the astigmatism your pattern would produce.',mod='pk',lib='surgsim',
 how=['Choose the tension for the next suture (even, loose or tight).','Click on the graft–host junction: first 12, then 6, 3 and 9, then fill the gaps.','Finish and assess: order, spacing, leak and expected astigmatism.'],
 teach='<p>Running sutures and combined techniques are alternatives; the principles of symmetry and even tension are the same.</p>',
 mistakes=['Skipping the 6 o’clock suture as the second suture.','Uneven spacing that leaves a leaking gap.','Tying some sutures much tighter than others.'])
add('lid-laceration-repair-simulator.html','oculo','PO','Lid Laceration Repair Simulator: Margin Alignment, Tarsus, Skin and Canalicular Injuries','Lid Laceration Repair Simulator',
 'Hands-on simulator: suture a full-thickness lid margin laceration yourself (grey line first, then tarsus, then skin) and see the margin at one week, plus decisions for canalicular lacerations.',
 [{"f":"Order of repair","b":["Margin (grey line) first, then tarsus, then skin"]},{"f":"Margin sutures","b":["Long ends tied away from the cornea"]},{"f":"Canalicular laceration","b":["Repair within about 24–48 hours over a stent"]}],
 ['Nerad JA. Techniques in Ophthalmic Plastic Surgery. Elsevier','Collin JRO. A Manual of Systematic Eyelid Surgery. Butterworth-Heinemann','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 7: Oculofacial Plastic and Orbital Surgery'],
 [('iofb-adnexal-trauma.html','Adnexal trauma'),('oculartrauma.html','Ocular trauma'),('corneal-laceration-suturing-simulator.html','Corneal suturing simulator'),('surgery-simulator.html','Surgery Simulator')],
 key=['Examine the globe before the lid.','Align the margin first through the grey line.','Close the tarsus with partial-thickness absorbable sutures.','Tie margin sutures with long ends away from the cornea.','Medial lacerations may divide the canaliculus: repair early over a stent.'],
 lead='Three cases: two margin lacerations you repair suture by suture (one with a step in the margin), and a medial laceration through the canaliculus.',mod='lid',lib='surgsim',
 how=['Choose a case.','Pick the best step each time; wrong choices are explained.'],
 teach='<p>A notch after repair almost always means imperfect margin alignment or missing tarsal support.</p>',
 mistakes=['Closing the skin first.','Full-thickness tarsal sutures that rub the cornea.','Missing a canalicular laceration.'])
add('retinal-detachment-surgery-choice-simulator.html','retina','PO','Retinal Detachment Surgery Simulator: Pneumatic Retinopexy, Scleral Buckle or Vitrectomy?','RD Surgery Choice Simulator',
 'Decide how to repair retinal detachments: pneumatic retinopexy, scleral buckle or vitrectomy, with tamponade choice and positioning, across four cases including PVR and a giant retinal tear.',
 [{"f":"Pneumatic retinopexy","b":["Single break (or within one clock hour) in the superior two-thirds, no PVR"]},{"f":"Scleral buckle","b":["Young phakic eyes, no PVD, atrophic holes, inferior breaks"]},{"f":"Vitrectomy","b":["Pseudophakia, PVR, multiple or posterior breaks, giant tears"]}],
 ['Hillier RJ et al. The pneumatic retinopexy versus vitrectomy for the management of primary rhegmatogenous retinal detachment outcomes randomized trial (PIVOT). Ophthalmology 2019','Heimann H et al. Scleral buckling versus primary vitrectomy in rhegmatogenous retinal detachment (SPR study). Ophthalmology 2007','Silicone Study Group. Vitrectomy with silicone oil or perfluoropropane gas in eyes with severe proliferative vitreoretinopathy. Arch Ophthalmol 1992'],
 [('practical-exam-case-retinal-detachment.html','Practical exam case: retinal detachment'),('retinal-detachment-guide.html','Retinal detachment guide'),('vitrectomy-steps-simulator.html','Vitrectomy simulator'),('surgery-simulator.html','Surgery Simulator')],
 key=['Macula-on detachments are urgent.','Pneumatic retinopexy suits a single superior break without PVR in a cooperative patient.','A buckle suits young phakic eyes without a PVD and inferior atrophic holes.','Vitrectomy suits pseudophakia, PVR, multiple or posterior breaks and giant tears.','Gas means no flying or nitrous oxide until it has gone.'],
 lead='Four detachments, each with the decision that matters: which operation, which tamponade and how to position.',mod='rd',lib='surgsim',
 how=['Choose a case and study the retinal drawing.','Pick the best decision at each step; wrong choices are explained.'],
 teach='<p>Choices overlap and vary between surgeons and units; the drill teaches the reasoning rather than one fixed answer.</p>',
 mistakes=['Pneumatic retinopexy for inferior breaks.','A primary vitrectomy in a young phakic eye that suits a buckle.','Forgetting the gas warnings.'])
add('vitrectomy-steps-simulator.html','retina','PO','Vitrectomy Simulator: Pars Plana Vitrectomy Step by Step for Retinal Detachment','Vitrectomy Simulator',
 'Step-by-step pars plana vitrectomy simulator: port placement, checking the infusion, core vitrectomy, posterior hyaloid with triamcinolone, peripheral shave, fluid–air exchange, endolaser and tamponade.',
 [{"f":"Ports","b":["3.5 mm (pseudophakic) or 4 mm (phakic) behind the limbus"]},{"f":"Infusion","b":["See the tip inside the vitreous cavity before opening it"]},{"f":"Tamponade","b":["SF6, C3F8 or silicone oil; positioning; gas warnings"]}],
 ['Machemer R, Buettner H, Norton EW, Parel JM. Vitrectomy: a pars plana approach. Trans Am Acad Ophthalmol Otolaryngol 1971','Ryan SJ, ed. Retina. 6th ed. Elsevier','Royal College of Ophthalmologists. Guidance on gas tamponade and air travel'],
 [('vitrectomy-dyes-triamcinolone-guide.html','Vitrectomy dyes and triamcinolone'),('retinal-detachment-surgery-choice-simulator.html','RD surgery choice'),('macular-hole-surgery-simulator.html','Macular hole simulator'),('surgery-simulator.html','Surgery Simulator')],
 key=['Place ports through the pars plana: 3.5 mm (pseudophakic) or 4 mm (phakic) behind the limbus.','Always see the infusion tip inside the eye before you open it.','Core vitrectomy, then make sure the posterior hyaloid is off (triamcinolone).','Shave the base with indentation; relieve traction on the flap.','Flatten, laser, tamponade; position and give gas warnings.'],
 lead='Eight steps of a vitrectomy for a pseudophakic detachment, each with the reason it matters.',mod='ppv',lib='surgsim',
 how=['Pick the best step each time; wrong choices are explained.','The cross-section updates as you go.'],
 teach='<p>Instruments, gauges and tamponades vary between units; the safety checks do not.</p>',
 mistakes=['Opening an infusion that is not in the vitreous cavity.','Leaving the posterior hyaloid attached.','Inadequate peripheral shave around the break.'])
add('macular-hole-surgery-simulator.html','retina','PO','Macular Hole Surgery Simulator: Vitrectomy, ILM Peel, Gas and Positioning','Macular Hole Simulator',
 'Step-by-step simulator for full-thickness macular hole surgery: vitrectomy and PVD, ILM staining and peeling, gas tamponade, positioning and gas safety.',
 [{"f":"Key steps","b":["Vitrectomy and PVD; ILM peel; gas"]},{"f":"ILM peel","b":["Improves closure; inverted flaps for large holes"]},{"f":"After surgery","b":["Positioning as advised; no flying or nitrous oxide with gas"]}],
 ['Kelly NE, Wendel RT. Vitreous surgery for idiopathic macular holes. Arch Ophthalmol 1991','Michalewska Z et al. Inverted internal limiting membrane flap technique for large macular holes. Ophthalmology 2010','Duker JS et al. The International Vitreomacular Traction Study Group classification. Ophthalmology 2013'],
 [('macular-hole-staging.html','Macular hole staging'),('vitrectomy-steps-simulator.html','Vitrectomy simulator'),('vitrectomy-dyes-triamcinolone-guide.html','Vitrectomy dyes'),('surgery-simulator.html','Surgery Simulator')],
 key=['Relieve traction: vitrectomy and posterior vitreous detachment.','Stain and peel the internal limiting membrane.','Gas tamponade (SF6, C2F6 or air).','Positioning varies; gas warnings do not.'],
 lead='Four steps of macular hole surgery and the reasons behind them.',mod='mh',lib='surgsim',
 how=['Pick the best step each time; wrong choices are explained.'],teach='<p>Large or chronic holes may need an inverted ILM flap.</p>',
 mistakes=['Skipping the ILM peel.','Flying or nitrous oxide anaesthesia with gas in the eye.'])
add('retinal-laser-prp-barrage-simulator.html','retina','POTA','Retinal Laser Simulator: PRP, Barrage, Demarcation and Focal Macular Laser Practice','Retinal Laser Simulator',
 'Place laser burns yourself in 7 cases: PRP for PDR (light and dark fundus), sectoral PRP for branch vein occlusion, PRP fill-in, barrage of a horseshoe tear, demarcation laser for a localised detachment and focal laser for diabetic macular oedema.',
 [{"f":"PRP burn","b":["Light grey-white; about one burn width apart"]},{"f":"Stay away from","b":["The macula (about 3 mm from the fovea)","0.5 mm from the disc; major vessels"]},{"f":"Barrage","b":["2–3 rows all round the tear, on attached retina"]}],
 ['Diabetic Retinopathy Study Research Group. Photocoagulation treatment of proliferative diabetic retinopathy. Ophthalmology 1981','Royal College of Ophthalmologists. Diabetic Retinopathy Guidelines','American Academy of Ophthalmology. Diabetic Retinopathy Preferred Practice Pattern'],
 [('diabetic-retinopathy-guide.html','Diabetic retinopathy guide'),('fundus-grading-dr-rop-practice.html','DR and ROP grading'),('retinal-detachment-guide.html','Retinal detachment guide'),('surgery-simulator.html','Surgery Simulator')],
 key=['Titrate to a light grey-white burn; very white burns are too hot.','Leave about one burn width between burns.','Stay about 3 mm from the fovea and 0.5 mm from the disc; avoid major vessels.','A full PRP is roughly 1,200–1,600 burns of 500 µm, often in several sessions.','Barrage: 2–3 rows all round a tear on attached retina.'],
 lead='Click to place burns, singly or in patterns. The simulator checks where they landed, how strong they were and how complete the treatment is.',mod='prp',lib='surgsim',
 how=['Choose PRP or barrage.','Set spot size, power, spacing and pattern, then click to place burns.','Assess the treatment.'],
 teach='<p>Short-pulse pattern lasers use smaller, lighter burns and more of them; the zones to avoid are the same.</p>',
 mistakes=['Treating inside the arcades temporally.','Hot, overlapping burns.','Leaving gaps in a barrage.'])
add('yag-capsulotomy-lpi-slt-laser-simulator.html','glaucoma','POTA','Anterior Segment Laser Simulator: Nd:YAG Capsulotomy, Laser Iridotomy and SLT','Anterior Laser Simulator',
 'Practise Nd:YAG posterior capsulotomy (energy, focus, opening size, avoiding IOL pits), laser peripheral iridotomy (site, patency, thick irides) and selective laser trabeculoplasty (titration, spot count).',
 [{"f":"YAG capsulotomy","b":["Start about 1–1.5 mJ; focus just behind the capsule","Opening about 3.5–4 mm"]},{"f":"Laser PI","b":["Peripheral third; under the lid or temporal; avoid 12 o’clock"]},{"f":"SLT","b":["Titrate to just below bubbles; about 50 spots per 180°"]}],
 ['Gazzard G et al. Selective laser trabeculoplasty versus eye drops for first-line treatment of ocular hypertension and glaucoma (LiGHT). Lancet 2019','He M et al. Laser peripheral iridotomy for the prevention of angle closure (ZAP trial). Lancet 2019','Aslam TM et al. Use of Nd:YAG laser capsulotomy. Surv Ophthalmol 2003'],
 [('gonioscopy-grading-practice.html','Gonioscopy grading practice'),('pco-yag-iol-dislocation.html','PCO and YAG'),('slt-first-line-light-trial.html','SLT first line (LiGHT)'),('surgery-simulator.html','Surgery Simulator')],
 key=['YAG capsulotomy: low energy, focus just behind the capsule, opening about 3.5–4 mm.','Focusing on the IOL pits it.','Laser PI: peripheral third, under the lid or temporal; avoid 12 o’clock.','Thick brown irides: argon pre-treatment helps.','SLT: titrate to just below bubbles; about 50 spots per 180°.'],
 lead='Four laser cases: a capsulotomy, two iridotomies and an SLT. Every shot is yours.',mod='alaser',lib='surgsim',
 how=['Choose a case.','Set energy (and focus for YAG), then click to fire or place spots.','Assess the result.'],
 teach='<p>Check the pressure about an hour after each of these lasers.</p>',
 mistakes=['Starting with high energy.','An iridotomy too central or at 12 o’clock.','SLT with large bubbles at every spot.'])
add('entropion-ectropion-surgery-simulator.html','oculo','PO','Entropion and Ectropion Surgery Simulator: Which Operation for Which Lid?','Entropion and Ectropion Simulator',
 'Decide the operation for six lid malpositions: involutional and cicatricial entropion (including trachomatous trichiasis), involutional, medial, cicatricial and paralytic ectropion, using laxity tests and causes.',
 [{"f":"Involutional entropion","b":["Lateral tarsal strip + retractor reinsertion","Everting sutures: quick, temporary"]},{"f":"Trachomatous trichiasis","b":["Bilamellar tarsal rotation"]},{"f":"Ectropion","b":["Involutional: tarsal strip","Medial: medial spindle","Cicatricial: skin graft","Paralytic: protect cornea, tighten, gold weight"]}],
 ['Collin JRO. A Manual of Systematic Eyelid Surgery. Butterworth-Heinemann','World Health Organization. Trichiasis surgery for trachoma. 2nd ed. 2015','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 7'],
 [('blepharoptosis.html','Blepharoptosis'),('facial-palsy-blepharospasm.html','Facial palsy'),('ptosis-surgery-simulator.html','Ptosis surgery simulator'),('surgery-simulator.html','Surgery Simulator')],
 key=['Distraction more than about 6 mm means horizontal laxity: tighten the lid.','Involutional entropion: tarsal strip with retractor reinsertion lasts longest.','Cicatricial entropion (trachoma): bilamellar tarsal rotation.','Medial ectropion: medial spindle; cicatricial: add skin; paralytic: protect the cornea first.'],
 lead='Six patients with lids turning in or out. Identify the cause, then choose the operation.',mod='lidpos',lib='surgsim',
 how=['Choose a case and read the findings.','Pick the best choice at each step; wrong choices are explained.'],teach='<p>Always look for the cause: laxity, scarring, palsy or a mass.</p>',
 mistakes=['Tightening a lid that is short of skin.','Everting sutures as the only treatment in a fit patient.','Forgetting corneal protection in facial palsy.'])
add('ptosis-surgery-simulator.html','oculo','PO','Ptosis Surgery Simulator: Choosing the Operation and Levator Advancement Step by Step','Ptosis Surgery Simulator',
 'Choose the right ptosis operation by levator function and phenylephrine response (MMCR, levator advancement, levator resection, frontalis sling), then perform a levator advancement step by step.',
 [{"f":"Good levator (≥ 8 mm)","b":["Levator advancement or MMCR"]},{"f":"Fair (5–7 mm)","b":["Levator resection"]},{"f":"Poor (≤ 4 mm)","b":["Frontalis sling"]},{"f":"Landmark","b":["Preaponeurotic fat lies in front of the aponeurosis"]}],
 ['Beard C. Ptosis. 3rd ed. Mosby','Putterman AM, Urist MJ. Müller muscle–conjunctiva resection. Arch Ophthalmol 1975','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 7'],
 [('ptosis-surgery-procedure-selector.html','Ptosis procedure selector'),('blepharoptosis.html','Blepharoptosis'),('practical-exam-case-ptosis.html','Practical exam case: ptosis'),('surgery-simulator.html','Surgery Simulator')],
 key=['Exclude myasthenia, third nerve palsy and Horner before operating.','Good levator function: levator advancement or MMCR (if phenylephrine responds).','Fair: levator resection; poor: frontalis sling.','Congenital ptosis covering the axis: operate early to prevent amblyopia.'],
 lead='Three choose-the-operation cases and a step-by-step levator advancement.',mod='ptosis',lib='surgsim',
 how=['Choose a case.','Pick the best choice at each step; wrong choices are explained.'],teach='<p>The <a href="ptosis-surgery-procedure-selector.html">procedure selector</a> works through the same decision for your own patient.</p>',
 mistakes=['Operating without excluding myasthenia.','Using MMCR with poor levator function.','Not checking height and contour sitting up.'])
add('lacrimal-dcr-surgery-simulator.html','oculo','PO','Lacrimal Surgery Simulator: Congenital Blockage, DCR Steps and Acute Dacryocystitis','Lacrimal Surgery Simulator',
 'Manage watery eyes: congenital nasolacrimal duct obstruction by age, external dacryocystorhinostomy step by step, and acute dacryocystitis (antibiotics first, no probing).',
 [{"f":"Congenital NLDO","b":["Massage; most resolve by about 12 months","Probing if it persists"]},{"f":"Adult NLDO","b":["Dacryocystorhinostomy"]},{"f":"Acute dacryocystitis","b":["Antibiotics; no probing; DCR later"]}],
 ['Pediatric Eye Disease Investigator Group. Resolution of congenital nasolacrimal duct obstruction with nonsurgical management. Arch Ophthalmol 2012','Tarbet KJ, Custer PL. External dacryocystorhinostomy: surgical success, patient satisfaction, and economic cost. Ophthalmology 1995','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 7'],
 [('congenital-nasolacrimal-duct-obstruction.html','Congenital NLDO'),('mbbs-lids-lacrimal-orbit.html','Lids, lacrimal and orbit'),('nasolacrimal.html','Nasolacrimal system'),('surgery-simulator.html','Surgery Simulator')],
 key=['Infants: massage; most clear by about 12 months; probe if not.','Rule out congenital glaucoma in any watery infant.','Adults with a hard stop and regurgitation: DCR.','Acute dacryocystitis: antibiotics, no probing; DCR when quiet.'],
 lead='Three watery-eye cases from infancy to an infected sac.',mod='lacrimal',lib='surgsim',
 how=['Choose a case.','Pick the best choice at each step; wrong choices are explained.'],teach='<p>Endonasal DCR avoids a skin scar; success rates are similar in experienced hands.</p>',
 mistakes=['Probing an acutely infected sac.','Missing congenital glaucoma.','Early DCR in an infant.'])
add('chalazion-evisceration-enucleation-simulator.html','oculo','PO','Chalazion Surgery and Evisceration vs Enucleation Simulator','Chalazion and Enucleation Simulator',
 'Step-by-step chalazion incision and curettage (and when to biopsy), and the choice between evisceration and enucleation, including the rule never to eviscerate an eye with a suspected tumour.',
 [{"f":"Chalazion","b":["Vertical incision on the conjunctival side","Biopsy recurrences"]},{"f":"Evisceration","b":["Blind painful eye, no tumour"]},{"f":"Enucleation","b":["Any suspected intraocular tumour"]}],
 ['Collin JRO. A Manual of Systematic Eyelid Surgery','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 7'],
 [('chalazion.html','Chalazion (patient page)'),('enucleation-evisceration-exenteration.html','Enucleation, evisceration, exenteration'),('lid-laceration-repair-simulator.html','Lid laceration repair'),('surgery-simulator.html','Surgery Simulator')],
 key=['Chalazion: clamp, evert, vertical conjunctival incision, curette.','Recurrent chalazion: biopsy to exclude sebaceous carcinoma.','Blind painful eye without tumour: evisceration is often chosen.','Suspected intraocular tumour: enucleation, never evisceration.'],
 lead='A chalazion step by step and two blind eyes needing removal.',mod='minorop',lib='surgsim',
 how=['Choose a case.','Pick the best choice at each step.'],teach='<p>Send every removed eye for histology.</p>',
 mistakes=['A horizontal tarsal incision.','Evisceration with a suspected tumour.'])
add('pterygium-surgery-simulator.html','cornea','PO','Pterygium Surgery Simulator: Excision with Conjunctival Autograft Step by Step','Pterygium Surgery Simulator',
 'Step-by-step pterygium surgery: indications, excision of head and body, smoothing the cornea, harvesting a thin Tenon-free conjunctival autograft, limbus-to-limbus orientation, fibrin glue or sutures, and recurrent pterygium.',
 [{"f":"Recurrence","b":["Bare sclera alone: high","Conjunctival autograft: much lower"]},{"f":"Graft","b":["Superotemporal, thin, Tenon-free","Limbus to limbus"]},{"f":"Recurrent pterygium","b":["Free the muscle; consider low-dose MMC with a graft"]}],
 ['Kenyon KR, Wagoner MD, Hettinger ME. Conjunctival autograft transplantation for advanced and recurrent pterygium. Ophthalmology 1985','Clearfield E et al. Conjunctival autograft for pterygium. Cochrane Database Syst Rev 2016','Koranyi G et al. Cut and paste: a no suture, small incision approach to pterygium surgery. Br J Ophthalmol 2004'],
 [('pterygium-surgery-residents.html','Pterygium surgery notes'),('fibrin-glue-pterygium-reliseal-fibroseal-tisseel.html','Fibrin glue for pterygium'),('dmek-dsaek-simulator.html','DMEK and DSAEK simulator'),('surgery-simulator.html','Surgery Simulator')],
 key=['Operate before the head reaches the visual axis or when astigmatism or symptoms progress.','Remove the head, body and abnormal Tenon’s tissue; protect the medial rectus.','Cover the bare sclera with a thin, Tenon-free conjunctival autograft, limbus to limbus.','Secure with fibrin glue or fine sutures.','Recurrent disease: wider excision, graft, cautious MMC.'],
 lead='A primary and a recurrent pterygium, step by step.',mod='pterygium',lib='surgsim',
 how=['Choose a case.','Pick the best choice at each step; wrong choices are explained.'],teach='<p>Never use mitomycin C on bare sclera without covering it.</p>',
 mistakes=['Bare sclera excision alone.','A thick graft with Tenon’s tissue.','Placing the graft upside down or rotated.'])
add('dmek-dsaek-simulator.html','cornea','PO','DMEK and DSAEK Simulator: Endothelial Keratoplasty Step by Step','DMEK and DSAEK Simulator',
 'Step-by-step simulator for endothelial keratoplasty: when to choose DMEK or DSAEK, descemetorhexis, inferior iridotomy, graft injection and orientation, unfolding, air or gas tamponade and positioning.',
 [{"f":"DMEK","b":["Best vision; thin graft scrolls with endothelium outside"]},{"f":"Key safety steps","b":["Remove all OVD; inferior PI; check orientation before air"]},{"f":"DSAEK","b":["Thicker graft; easier in complex eyes"]}],
 ['Melles GRJ et al. Descemet membrane endothelial keratoplasty (DMEK). Cornea 2006','Price FW Jr, Price MO. Descemet’s stripping with endothelial keratoplasty in 50 eyes. J Refract Surg 2005','Deng SX et al. Descemet membrane endothelial keratoplasty: safety and outcomes. Ophthalmology 2018 (AAO Ophthalmic Technology Assessment)'],
 [('keratoplasty-types.html','Types of keratoplasty'),('keratoplasty-suturing-simulator.html','Keratoplasty suturing simulator'),('specular-microscopy-practice-interpretation.html','Specular microscopy practice'),('surgery-simulator.html','Surgery Simulator')],
 key=['Fuchs dystrophy with oedema: endothelial keratoplasty (DMEK or DSAEK).','Strip about 8–9 mm of host Descemet; remove all OVD.','Inferior iridotomy prevents pupil block from the bubble.','Confirm graft orientation before filling with air.','Air or SF6; the patient lies flat; check pressure.'],
 lead='DMEK for Fuchs dystrophy and DSAEK in a complex eye, step by step.',mod='ek',lib='surgsim',
 how=['Choose a case.','Pick the best choice at each step; wrong choices are explained.'],teach='<p>A partial detachment may need a rebubble in clinic.</p>',
 mistakes=['Leaving OVD in the interface.','Missing an upside-down graft.','Omitting the inferior iridotomy.'])
add('strabismus-surgery-steps-simulator.html','paeds','PO','Strabismus Surgery Simulator: Recession and Resection Step by Step','Strabismus Surgery Simulator',
 'Step-by-step simulator for horizontal strabismus surgery: exposing and isolating the muscle, locking sutures, disinsertion, measuring a recession, safe partial-thickness scleral bites, and resection.',
 [{"f":"Recession","b":["Secure before you cut; measure from your table’s reference"]},{"f":"Scleral bites","b":["Partial thickness: sclera is about 0.3 mm behind the insertion"]},{"f":"Resection","b":["Sutures behind the segment removed; reattach at the insertion"]}],
 ['Wright KW. Color Atlas of Strabismus Surgery. Springer','von Noorden GK, Campos EC. Binocular Vision and Ocular Motility. Mosby','American Academy of Ophthalmology. Basic and Clinical Science Course, Section 6'],
 [('strabismus-surgery-dosage-calculator.html','Strabismus surgery calculator'),('strabismus-surgery-basics.html','Strabismus surgery basics'),('cover-test-simulator.html','Cover test simulator'),('surgery-simulator.html','Surgery Simulator')],
 key=['Hook the whole muscle and clear Tenon’s capsule.','Place locking sutures before disinserting.','Measure the recession from the same reference as your table.','Shallow, partial-thickness scleral bites: the sclera is thin.','Resection: sutures behind the segment removed; reattach at the insertion.'],
 lead='A medial rectus recession and a lateral rectus resection, step by step.',mod='squint',lib='surgsim',
 how=['Choose a case.','Pick the best choice at each step; wrong choices are explained.'],teach='<p>Work out the amounts with the <a href="strabismus-surgery-dosage-calculator.html">dosage calculator</a> first.</p>',
 mistakes=['Disinserting before securing the muscle.','Deep scleral bites.','Measuring from the wrong reference point.'])
# hub rebuilt with the new sections
NEW=[p for p in E.P[P0:]]
T2=[('Suturing',[('corneal-laceration-suturing-simulator.html','Corneal laceration suturing','Bite length, depth, spacing, Seidel test'),('keratoplasty-suturing-simulator.html','Keratoplasty suturing','Cardinal order, spacing, astigmatism'),('lid-laceration-repair-simulator.html','Lid laceration repair','Margin first; canalicular injuries')]),
 ('Retina and lasers',[('retinal-detachment-surgery-choice-simulator.html','Retinal detachment: which operation','Pneumatic, buckle or vitrectomy'),('vitrectomy-steps-simulator.html','Vitrectomy step by step','Ports to tamponade'),('macular-hole-surgery-simulator.html','Macular hole','ILM peel, gas, positioning'),('retinal-laser-prp-barrage-simulator.html','Retinal laser','PRP and barrage, burn by burn'),('yag-capsulotomy-lpi-slt-laser-simulator.html','YAG, iridotomy and SLT','Anterior segment lasers'),('intravitreal-injection-simulator.html','Intravitreal injection','Site, distance and asepsis')]),
 ('Oculoplasty',[('entropion-ectropion-surgery-simulator.html','Entropion and ectropion','Which operation for which lid'),('ptosis-surgery-simulator.html','Ptosis surgery','Choice and levator advancement'),('lacrimal-dcr-surgery-simulator.html','Lacrimal and DCR','Infant blockage to acute dacryocystitis'),('chalazion-evisceration-enucleation-simulator.html','Chalazion; evisceration or enucleation','Minor lid surgery and eye removal')]),
 ('Cornea, glaucoma and strabismus',[('pterygium-surgery-simulator.html','Pterygium with autograft','Excision, graft, glue'),('dmek-dsaek-simulator.html','DMEK and DSAEK','Endothelial keratoplasty'),('trabeculectomy-steps-simulator.html','Trabeculectomy','MMC, flap, sclerostomy, flow'),('strabismus-surgery-steps-simulator.html','Strabismus surgery','Recession and resection')])]
hubP=[p for p in E.P if p['file']=='surgery-simulator.html'][0]
b=hubP['body']
i=b.index('<h2 id="other" class="grad-section">');j=b.index('<h2 id="clinic"')
sec=''.join(f'<h2 id="s{k}" class="grad-section">{name}</h2><div class="dr-grid">'+''.join(f'<a class="dr-tile" href="{u}"><strong>{t}</strong><span>{d}</span></a>' for u,t,d in tiles)+'</div>\n' for k,(name,tiles) in enumerate(T2))
b=b[:i]+sec+b[j:]
b=b.replace('Eleven free browser simulators of surgical steps, from capsulorhexis to intravitreal injection.','Twenty-six free browser simulators: cataract, suturing, retina and lasers, oculoplasty, cornea, glaucoma and strabismus.')
b=b.replace('<li>Then the <a href="wet-lab-drills-ophthalmology.html">wet-lab drills</a>.</li>','<li>Corneal laceration suturing until you can close the wound watertight.</li><li>Then the <a href="wet-lab-drills-ophthalmology.html">wet-lab drills</a>.</li>')
hubP['body']=b
hubP['desc']='Free browser-based ophthalmic surgery simulators: cataract steps, phaco fluidics, PCR, suturing, retinal detachment, vitrectomy, retinal and anterior lasers, oculoplasty, pterygium, DMEK and strabismus surgery.'
hubP['title']='Ophthalmic Surgery Simulator: Free Practice for Cataract, Suturing, Retina, Lasers, Oculoplasty, Cornea and Strabismus'
if __name__=='__main__':
    for p in NEW+[hubP]: G.build(E.SITE,p,E.TPL)
    print(len(NEW),'new pages + hub')
