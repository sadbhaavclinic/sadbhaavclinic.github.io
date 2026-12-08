# Seven procedure practice pages (SURGSIM modules in _dev/work/m-pq.js ... m-rgp.js; assemble js/surgsim.js with build_surgsim.py first).
# Builds each page from the retinal laser simulator page, then adds sitemap entries, surgery-simulator tiles and pointers. Idempotent.
# Usage: python3 -I _dev/tools/build_procsims.py [site]; then run bk/register.py (dashboard, search, counts) and hub_index_sync.py.
import sys, os, re, json, html
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'); B = 'https://www.sadbhaavclinic.com/'
TPL = 'retinal-laser-prp-barrage-simulator.html'; VER = 'surgsim.js?v=20261207'; DATE = '2026-12-07'
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
AUDL = {'P': ('for-pg-residents.html', 'PG residents'), 'O': ('for-practising-ophthalmologists.html', 'Practising ophthalmologists'),
        'T': ('optometry.html', 'Optometrists'), 'A': ('allied-eye-care.html', 'Allied eye-care staff')}
HUBN = {'lens.html': 'Lens &amp; Cataract', 'retina.html': 'Retina', 'glaucoma.html': 'Glaucoma', 'cornea.html': 'Cornea &amp; Refractive',
        'pediatricophthalmology.html': 'Paediatric Ophthalmology', 'oculartrauma.html': 'Ocular Trauma'}
TREAT = {'lens.html': ('cataract-surgery.html', 'Cataract Surgery'), 'retina.html': ('retina-treatment.html', 'Retina Treatment'), 'glaucoma.html': ('glaucoma-treatment.html', 'Glaucoma Treatment'),
         'cornea.html': ('lasik-treatment.html', 'Cornea and LASIK Treatment'), 'pediatricophthalmology.html': ('squint-treatment.html', 'Children’s Eye and Squint Treatment'),
         'oculartrauma.html': ('eye-injury-emergency-treatment.html', 'Eye Injury Treatment')}

P = [
 dict(f='ocular-anaesthesia-block-simulator.html', mod='block', aud='PO', hub='lens.html', crumb='Ocular Anaesthesia Block Simulator',
  h1='Ocular Anaesthesia Block Simulator: Peribulbar, Sub-Tenon’s and Retrobulbar Practice',
  title='Ocular Block Simulator: Peribulbar, Sub-Tenon’s and Retrobulbar | RPC Rounds',
  desc='Give eye blocks yourself on a front and side view of the orbit: choose the site, needle, path, depth and volume. 5 cases: inferotemporal peribulbar, medial canthal, high myope, anticoagulated patient and retrobulbar block.',
  key=['Check axial length, anticoagulants and bleeding risk first; have IV access, monitoring and resuscitation ready.',
       'Peribulbar: inferotemporal, at the junction of the lateral third and medial two-thirds of the lower rim; straight back along the floor, no deeper than 25 mm; 5–8 ml.',
       'Retrobulbar: pass the equator first, then up and in to the cone; no deeper than 31 mm; 3–4 ml.',
       'Long eyes (staphyloma) and anticoagulants: prefer a blunt sub-Tenon’s cannula or topical anaesthesia.',
       'Watch for brainstem anaesthesia for at least 15 minutes after a needle block.'],
  lead='Every resident gives blocks early, and a sharp needle in the orbit can perforate the globe, injure the optic nerve or spread to the brainstem. Choose the site on the front view, then advance the needle on a side view that shows the globe, the muscle cone and the optic nerve.',
  how=['Choose a case and answer the opening question.', 'Click the entry site on the front view of the eye.', 'Pick the needle or cannula, set the first pass, any upward angle and the depth, and the volume; then inject and read the feedback.'],
  tech_h='Technique in brief', tech=['Explain the block, confirm the eye and the axial length, start monitoring and give oxygen if needed.',
       'Peribulbar: ask the patient to look straight ahead; enter through the lower lid (or conjunctiva) at the junction of the lateral third and medial two-thirds, just above the rim; keep the needle parallel to the orbital floor and do not pass the hub beyond the rim; aspirate and inject slowly.',
       'Medial canthal supplement: between the caruncle and the medial canthus, straight back, 15 mm or less, 3–5 ml.',
       'Sub-Tenon’s: after topical anaesthetic and povidone-iodine, lift the conjunctiva and Tenon’s capsule 5 mm from the limbus inferonasally, snip, pass the curved blunt cannula back along the globe beyond the equator and inject 3–5 ml.',
       'Retrobulbar: go straight back until the needle is past the equator, then direct it up and in towards the apex to enter the cone; inject 3–4 ml slowly after aspiration.',
       'Apply gentle ocular compression, then check eye movements and lid closure before starting.'],
  mistakes=['Angling up before the needle has passed the equator.', 'A sharp needle in a long or staphylomatous eye.', 'Going too deep (towards the apex) or injecting a large volume quickly.',
       'Leaving the patient unmonitored after a retrobulbar block.', 'A sharp needle in sub-Tenon’s space, or skipping the conjunctival snip.'],
  cards=[{'f': 'Peribulbar entry', 'b': ['Inferotemporal: junction of the lateral third and medial two-thirds of the lower rim', 'Parallel to the floor, ≤25 mm, 5–8 ml']},
       {'f': 'Retrobulbar path', 'b': ['Past the equator first, then up and in', '≤31 mm, 3–4 ml']},
       {'f': 'Sub-Tenon’s', 'b': ['Inferonasal, 5 mm from the limbus, blunt cannula', '3–5 ml; safest with long eyes and anticoagulants']},
       {'f': 'Brainstem anaesthesia', 'b': ['Drowsiness, apnoea, contralateral amaurosis within minutes', 'Support breathing; monitor ≥15 minutes']}],
  src=['Royal College of Anaesthetists and Royal College of Ophthalmologists. Local Anaesthesia for Ophthalmic Surgery. Joint guidelines 2012',
       'Kumar CM, Dowd TC. Complications of ophthalmic regional blocks: their treatment and prevention. Ophthalmologica 2006',
       'Stevens JD. A new local anesthesia technique for cataract extraction by one quadrant sub-Tenon’s infiltration. Br J Ophthalmol 1992'],
  related=[('ocular-anaesthesia.html', 'Ocular anaesthesia'), ('antithrombotics-eye-surgery.html', 'Antithrombotics and eye surgery'), ('eye-clinic-medical-emergencies-crash-cart.html', 'Medical emergencies in the eye clinic'), ('surgery-simulator.html', 'Surgery Simulator')],
  ptr='Place the needle yourself in 5 cases: peribulbar, medial canthal, sub-Tenon’s and retrobulbar blocks, with globe and optic nerve risks shown.',
  ptr_on=['ocular-anaesthesia', 'antithrombotics-eye-surgery', 'practical-exam-case-cataract', 'osce-cataract', 'eye-clinic-medical-emergencies-crash-cart'],
  tile=('cataract', 'Eye blocks', 'Peribulbar, sub-Tenon’s, retrobulbar: site, path, depth'), reg=(['L'], ['S', 'A'])),
 dict(f='rop-laser-treatment-simulator.html', mod='rop', aud='PO', hub='pediatricophthalmology.html', crumb='ROP Laser Simulator',
  h1='ROP Laser Simulator: Treating Retinopathy of Prematurity with Indirect Diode Laser',
  title='ROP Laser Simulator: Type 1 ROP, Laser and Anti-VEGF Decisions | RPC Rounds',
  desc='Decide whether to treat ROP, then laser the avascular retina yourself on an infant fundus map: near-confluent burns from ridge to ora, skip areas, ridge and power. 4 cases: zone II stage 3+, posterior zone II, type 2 ROP and A-ROP.',
  key=['Type 1 ROP needs treatment within 72 hours: zone I any stage with plus; zone I stage 3; zone II stage 2 or 3 with plus.',
       'Type 2 ROP is observed closely and treated if it becomes type 1.',
       'Laser: near-confluent burns (half a burn width apart) over all the avascular retina, ridge to ora, 360°.',
       'Skip areas are the main cause of failure; do not treat the ridge or vascularised retina.',
       'Anti-VEGF is often preferred for zone I and A-ROP but needs long follow-up for reactivation.'],
  lead='Decide whether each baby needs treatment, then treat the grey avascular retina on a fundus map by dragging the indirect laser across it. The simulator measures coverage, skip areas, burns on the ridge or behind it, and burn strength.',
  how=['Choose a case and answer the decision question.', 'Set the power and spacing, then drag across the avascular retina from the ridge to the ora, all the way round.', 'Assess the treatment; undo strokes or try again to close the gaps.'],
  tech_h='Technique in brief', tech=['Treat in a neonatal unit with monitoring, under sedation or anaesthesia, with the neonatal team present.',
       'Use an indirect ophthalmoscope delivery system (810 nm diode), a 20D or 28D lens and a scleral depressor; dilate fully.',
       'Start at the ora and work back to the ridge (or the reverse), in rows, aiming for grey-white burns half a burn width apart.',
       'Cover 360° of avascular retina; check each clock hour for skip areas before stopping.',
       'Review in about a week; fill in skip areas if plus disease or the ridge persists.'],
  mistakes=['Leaving skip areas, especially temporally and near the ora.', 'Treating the ridge or the vascularised retina behind it.', 'Burns too white (haemorrhage) or too light (no effect).', 'Missing A-ROP, which can skip the classic stages.'],
  cards=[{'f': 'Type 1 ROP (treat)', 'b': ['Zone I: any stage with plus, or stage 3', 'Zone II: stage 2 or 3 with plus']},
       {'f': 'Type 2 ROP (observe)', 'b': ['Zone I stage 1–2 without plus', 'Zone II stage 3 without plus']},
       {'f': 'Laser pattern', 'b': ['Near-confluent, ½ burn width apart', 'All avascular retina, ridge to ora, 360°']},
       {'f': 'Anti-VEGF', 'b': ['Often for zone I and A-ROP (BEAT-ROP, RAINBOW)', 'Late reactivation: follow up for months']}],
  src=['Early Treatment for Retinopathy of Prematurity Cooperative Group. Revised indications for the treatment of retinopathy of prematurity. Arch Ophthalmol 2003',
       'Chiang MF et al. International Classification of Retinopathy of Prematurity, Third Edition (ICROP3). Ophthalmology 2021',
       'Mintz-Hittner HA et al. Efficacy of intravitreal bevacizumab for stage 3+ retinopathy of prematurity (BEAT-ROP). N Engl J Med 2011',
       'Stahl A et al. Ranibizumab versus laser therapy for the treatment of very low birthweight infants with retinopathy of prematurity (RAINBOW). Lancet 2019'],
  related=[('rop.html', 'Retinopathy of prematurity'), ('rop-screening-calculator.html', 'ROP screening calculator'), ('fundus-grading-dr-rop-practice.html', 'DR and ROP grading practice'), ('retinal-laser-prp-barrage-simulator.html', 'Retinal laser simulator')],
  ptr='Decide on treatment and laser the avascular retina yourself in 4 cases, with coverage and skip areas measured.',
  ptr_on=['rop', 'rop-screening-calculator', 'fundus-grading-dr-rop-practice'],
  tile=('s1', 'ROP laser', 'Treat or observe; laser ridge to ora without skip areas'), reg=(['P', 'R'], ['S', 'A'])),
 dict(f='corneal-foreign-body-removal-simulator.html', mod='cfb', aud='POT', hub='oculartrauma.html', crumb='Corneal Foreign Body Simulator',
  h1='Corneal Foreign Body Removal Simulator: Needle Technique, Rust Ring and When Not to Remove',
  title='Corneal Foreign Body and Rust Ring Removal Simulator | RPC Rounds',
  desc='Remove a corneal foreign body at the slit lamp yourself: instrument, needle angle and bevel, then burr the rust ring without drilling healthy cornea. 4 cases, including a foreign body on the visual axis, a penetrating injury and a subtarsal foreign body.',
  key=['History first: hammering metal on metal means a possible intraocular foreign body.', 'Before removal: depth on a thin slit, Seidel test, iris, lens and fundus.',
       'Needle bevel up, nearly tangential (30° or less), from the side, with your hand resting on the cheek.', 'Burr the rust lightly; on the visual axis leave a faint remnant and review.',
       'Positive Seidel or a deep foreign body: shield, no pressure, CT, refer to theatre.'],
  lead='Corneal foreign bodies are among the commonest eye emergencies, and the commonest mistakes are pointing the needle at the eye and drilling too much healthy cornea. Practise the decision, the needle and the burr in four cases.',
  how=['Choose a case and answer the questions on history and examination.', 'Choose the instrument and its angle, then click the foreign body.', 'Drag the burr over the rust ring, then finish and read the feedback.'],
  tech_h='Technique in brief', tech=['Topical anaesthetic in both eyes; fluorescein; examine with a thin slit for depth; do a Seidel test.',
       'Sit the patient firmly against the headrest, ask them to fixate a target, and rest your hand on their cheek.',
       'Approach from the side with a 26G (or 25G) needle on a syringe or cotton bud stick, bevel up, almost tangential, and lift the particle out.',
       'Remove the rust ring with a battery burr using light strokes, or leave a small central remnant for 24–48 hours.',
       'Give antibiotic ointment and a cycloplegic if needed; review if a rust remnant or a large defect remains.'],
  mistakes=['Missing an intraocular foreign body after a high-velocity injury.', 'Pointing the needle at the eye or digging with the bevel down.', 'Over-drilling the visual axis.',
       'Removing a deep or penetrating foreign body at the slit lamp.', 'Not everting the upper lid when there are vertical scratches.', 'Giving topical anaesthetic drops to take home.'],
  cards=[{'f': 'High-velocity history', 'b': ['Hammering metal on metal, chiselling', 'Dilate, check the fundus, X-ray or CT orbits']},
       {'f': 'Needle technique', 'b': ['Bevel up, ≤30°, from the side', 'Hand resting on the cheek']},
       {'f': 'Positive Seidel', 'b': ['Full-thickness wound', 'Shield, no pressure, CT, theatre']},
       {'f': 'Vertical linear abrasions', 'b': ['Subtarsal foreign body: evert the upper lid']}],
  src=['American Academy of Ophthalmology. Basic and Clinical Science Course, Section 8: External Disease and Cornea (ocular trauma)',
       'Royal College of Ophthalmologists. Ophthalmic Services Guidance: Emergency Eye Care',
       'Camodeca AJ, Anderson EP. Corneal Foreign Body. StatPearls (updated)'],
  related=[('corneal-laceration-suturing-simulator.html', 'Corneal laceration suturing simulator'), ('ophthalmic-emergencies.html', 'Ophthalmic emergencies'), ('slit-lamp-examination-simulator.html', 'Slit-lamp examination simulator'), ('surgery-simulator.html', 'Surgery Simulator')],
  ptr='Remove a foreign body and rust ring yourself at the slit lamp, and decide when not to, in 4 cases.',
  ptr_on=['ophthalmic-emergencies', 'ophthalmic-nursing-m7-triage-eye-emergencies-trauma', 'corneal-laceration-suturing-simulator', 'slit-lamp-examination-simulator'],
  tile=('s3', 'Corneal foreign body', 'Needle angle, rust ring burr, when to refer'), reg=(['T', 'C'], ['E', 'S', 'A'])),
 dict(f='endophthalmitis-tap-and-inject-simulator.html', mod='endo', aud='PO', hub='retina.html', crumb='Endophthalmitis Tap and Inject Simulator',
  h1='Endophthalmitis Tap and Inject Simulator: Antibiotic Dilution, Vitreous Tap and EVS Decisions',
  title='Endophthalmitis Tap and Inject Simulator: Doses, Dilution, Site | RPC Rounds',
  desc='Prepare intravitreal vancomycin and ceftazidime step by step, then tap the vitreous and inject at the right site and distance from the limbus. 4 cases: post-cataract, light perception only (EVS), post-injection and bleb-related endophthalmitis.',
  key=['EVS: hand movements or better, tap and inject; light perception only, vitrectomy (do not delay the antibiotics).',
       'Vancomycin 1 mg in 0.1 ml and ceftazidime 2 mg in 0.1 ml (amikacin 0.4 mg if allergic), in separate syringes.',
       'Tap 3.5 mm behind the limbus if pseudophakic, 4 mm if phakic; withdraw 0.1–0.2 ml with a 23G or 25G needle.',
       'Send samples at once for Gram stain, culture and PCR.', 'Bleb-related infection is often streptococcal: inject away from the bleb.'],
  lead='When endophthalmitis is suspected, the tap and inject is a timed emergency, and a dilution slip can be as harmful as the infection. Work through the decision, the dilutions and the injection in four cases.',
  how=['Choose a case and answer the decision question.', 'Prepare each antibiotic by choosing the diluent volume, the concentration and the volume to inject.', 'Click the entry site, choose the tap needle and the volume to withdraw, then tap and inject.'],
  tech_h='Technique in brief', tech=['Explain, consent and examine; B-scan if there is no view. Anaesthetise (topical plus subconjunctival or sub-Tenon’s lidocaine).',
       'Povidone-iodine 5% to the lashes and conjunctiva, speculum, caliper mark at 3.5 or 4 mm.',
       'Tap with a 23G or 25G needle (or a vitreous cutter) aimed at the mid-vitreous; withdraw 0.1–0.2 ml.',
       'Inject each antibiotic slowly with its own 30G needle; consider intravitreal dexamethasone 0.4 mg.',
       'Check optic disc perfusion and the pressure; start intensive topical treatment; review within 24 hours.'],
  mistakes=['Delaying antibiotics while waiting for theatre.', 'Tenfold dilution errors.', 'Mixing the antibiotics in one syringe.', 'Entering too close to the limbus in a phakic eye, or through a bleb.', 'Withdrawing a large volume of vitreous with a needle.'],
  cards=[{'f': 'EVS rule', 'b': ['HM or better: tap and inject', 'PL only: vitrectomy']},
       {'f': 'Vancomycin', 'b': ['1 mg in 0.1 ml', '500 mg + 10 ml = 50 mg/ml; 1 ml + 4 ml = 10 mg/ml']},
       {'f': 'Ceftazidime', 'b': ['2 mg in 0.1 ml', '1 g + 10 ml = 100 mg/ml; 1 ml + 4 ml = 20 mg/ml']},
       {'f': 'Entry site', 'b': ['3.5 mm pseudophakic, 4 mm phakic', 'Away from 3 and 9 o’clock and any bleb']}],
  src=['Endophthalmitis Vitrectomy Study Group. Results of the Endophthalmitis Vitrectomy Study. Arch Ophthalmol 1995',
       'European Society of Cataract and Refractive Surgeons. ESCRS Guidelines for Prevention and Treatment of Endophthalmitis Following Cataract Surgery',
       'Royal College of Ophthalmologists. Intravitreal injection therapy guidance'],
  related=[('endophthalmitis-guide.html', 'Endophthalmitis guide'), ('intravitreal-injection-simulator.html', 'Intravitreal injection simulator'), ('ocular-microbiology.html', 'Ocular microbiology'), ('surgery-simulator.html', 'Surgery Simulator')],
  ptr='Prepare the antibiotics and do the tap and inject yourself in 4 cases, with the EVS decisions.',
  ptr_on=['endophthalmitis-guide', 'blurred-vision-after-cataract-surgery-approach', 'ocular-microbiology', 'intravitreal-injection-simulator', 'ophthalmic-emergencies'],
  tile=('s1', 'Endophthalmitis tap and inject', 'EVS decision, antibiotic dilution, tap site'), reg=(['R', 'U'], ['E', 'S', 'A'])),
 dict(f='cyclodiode-laser-simulator.html', mod='cyclo', aud='PO', hub='glaucoma.html', crumb='Cyclodiode Laser Simulator',
  h1='Cyclodiode Laser Simulator: Transscleral Cyclophotocoagulation with the G-Probe',
  title='Cyclodiode Simulator: G-Probe Placement, Energy and Pops | RPC Rounds',
  desc='Place G-probe applications around the limbus yourself, titrate power and duration, react to pops and spare 3 and 9 o’clock. 3 cases: blind painful neovascular glaucoma, a seeing eye after failed trabeculectomy and a darkly pigmented eye.',
  key=['Under a regional block: the treatment is painful.', 'G-probe footplate edge at the limbus; the fibre then sits over the ciliary body, about 1.2 mm behind it.',
       'Typical: 16–20 applications over about 270°, 1,500–2,000 mW for 2 s; less in seeing and pigmented eyes.', 'Spare 3 and 9 o’clock (long posterior ciliary vessels and nerves).',
       'After a pop, reduce the power by about 250 mW.'],
  lead='Cyclodiode lowers the pressure by destroying part of the ciliary body. The skill is dosing: enough to work, not so much that the eye becomes hypotonous. Place each application, listen for pops and judge the extent for three very different eyes.',
  how=['Choose a case and answer the questions.', 'Set the power and duration, then click around the limbus to place each application.', 'Assess the treatment for extent, number, position, pops and power.'],
  tech_h='Technique in brief', tech=['Give a peribulbar, sub-Tenon’s or retrobulbar block; transilluminate if the anatomy is unusual.',
       'Place the G-probe footplate with its edge at the limbus and the probe perpendicular to the sclera.',
       'Start around 1,500–1,750 mW for 2 s (lower in pigmented eyes); reduce by 250 mW after a pop.',
       'Treat 180–270° depending on the eye, sparing 3 and 9 o’clock and any thin sclera or bleb.',
       'Give topical steroid and a cycloplegic; keep glaucoma drops; review the pressure in 1–4 weeks.'],
  mistakes=['Treating 3 and 9 o’clock.', 'Ignoring repeated pops.', 'Overtreating a seeing eye.', 'Placing the probe too far forward (corneal burns) or too far back.'],
  cards=[{'f': 'G-probe position', 'b': ['Footplate edge at the limbus', 'Fibre about 1.2 mm behind it, over the ciliary body']},
       {'f': 'A pop', 'b': ['Tissue boiling and bursting', 'Reduce the power by about 250 mW']},
       {'f': 'Spare', 'b': ['3 and 9 o’clock', 'Thin sclera, blebs, tubes']},
       {'f': 'Risks', 'b': ['Hypotony, phthisis, inflammation, vision loss', 'About a third need a repeat']}],
  src=['Bloom PA et al. Cyclodiode: trans-scleral diode laser cyclophotocoagulation in the treatment of advanced refractory glaucoma. Ophthalmology 1997',
       'Ndulue JK et al. Evolution of cyclophotocoagulation. J Ophthalmic Vis Res 2018',
       'European Glaucoma Society. Terminology and Guidelines for Glaucoma, 5th edition 2020'],
  related=[('glaucoma-laser-slt-iridotomy.html', 'Glaucoma lasers: SLT and iridotomy'), ('yag-capsulotomy-lpi-slt-laser-simulator.html', 'YAG, LPI and SLT laser simulator'), ('ahmed-valve-glaucoma-drainage-device-simulator.html', 'Ahmed valve simulator'), ('surgery-simulator.html', 'Surgery Simulator')],
  ptr='Place G-probe applications, titrate power and react to pops yourself in 3 cases.',
  ptr_on=['lasers', 'lasers-in-ophthalmology-made-easy', 'glaucoma-drug-delivery-migs', 'yag-capsulotomy-lpi-slt-laser-simulator'],
  tile=('s3', 'Cyclodiode', 'G-probe position, extent, power and pops'), reg=(['G'], ['S', 'A'])),
 dict(f='ahmed-valve-glaucoma-drainage-device-simulator.html', mod='ahmed', aud='PO', hub='glaucoma.html', crumb='Ahmed Valve Simulator',
  h1='Ahmed Glaucoma Valve Simulator: Plate Placement, Priming and Tube Position',
  title='Ahmed Valve Simulator: Glaucoma Drainage Device Surgery Steps | RPC Rounds',
  desc='Place the Ahmed valve plate between the recti, prime it, and set the tube entry, angle, length and bevel on a cross-section of the angle. 3 cases: neovascular glaucoma, uveitic glaucoma in a phakic eye and a sulcus tube after keratoplasty.',
  key=['Plate superotemporal, between the superior and lateral recti, front edge 8–10 mm from the limbus.', 'Prime the valve with balanced salt solution before implanting.',
       'Enter the anterior chamber with a 23G needle parallel to the iris; 2–3 mm of tube, bevel up, clear of cornea and iris.', 'Cover the tube with a patch graft or a long scleral tunnel.',
       'Expect a hypertensive phase between about 1 and 6 months.'],
  lead='A glaucoma drainage device fails most often from a badly placed plate or tube. Place the plate, prime the valve, and adjust the tube until it lies in the middle of the chamber in three cases.',
  how=['Choose a case and answer the questions.', 'Click where the front edge of the plate should sit.', 'Adjust the needle entry, angle, tube length and bevel on the cross-section, then insert the tube.'],
  tech_h='Technique in brief', tech=['Fornix-based conjunctival flap superotemporally; isolate the superior and lateral recti.',
       'Prime the valve with balanced salt solution through a 27G or 30G cannula.',
       'Slide the plate back between the recti and fix it 8–10 mm from the limbus with non-absorbable sutures.',
       'Trim the tube bevel up to leave 2–3 mm in the chamber; enter with a 23G needle 1.5–2 mm behind the limbus, parallel to the iris.',
       'Insert the tube, secure it, cover it with a patch graft, and close the conjunctiva.'],
  mistakes=['Forgetting to prime the valve.', 'A plate on a muscle, too far forward or in the superonasal quadrant.', 'Tube touching the cornea, iris or lens.', 'A bare tube without a patch graft.', 'A tube in the anterior chamber of an eye with a fragile graft.'],
  cards=[{'f': 'Plate position', 'b': ['Superotemporal, between SR and LR', '8–10 mm from the limbus']},
       {'f': 'Before implanting', 'b': ['Prime the valve with BSS']},
       {'f': 'Tube in the AC', 'b': ['Parallel to the iris, 2–3 mm, bevel up', 'Clear of cornea, iris and lens']},
       {'f': 'Hypertensive phase', 'b': ['1–6 months; thick capsule', 'Aqueous suppressants; often settles']}],
  src=['Budenz DL et al. Five-year treatment outcomes in the Ahmed Baerveldt Comparison Study. Ophthalmology 2015',
       'Christakis PG et al. The Ahmed Versus Baerveldt Study: five-year treatment outcomes. Ophthalmology 2016',
       'Gedde SJ et al. Treatment outcomes in the Tube Versus Trabeculectomy (TVT) study after five years of follow-up. Am J Ophthalmol 2012'],
  related=[('trabeculectomy-steps-simulator.html', 'Trabeculectomy simulator'), ('bleb-grading-hypotony.html', 'Bleb grading and hypotony'), ('cyclodiode-laser-simulator.html', 'Cyclodiode simulator'), ('surgery-simulator.html', 'Surgery Simulator')],
  ptr='Place the plate, prime the valve and position the tube yourself in 3 cases.',
  ptr_on=['glaucoma-drug-delivery-migs', 'bleb-grading-hypotony', 'trabeculectomy-steps-simulator'],
  tile=('s3', 'Ahmed valve', 'Plate between the recti, priming, tube position'), reg=(['G'], ['S', 'A'])),
 dict(f='rgp-contact-lens-fitting-simulator.html', mod='rgp', aud='POT', hub='cornea.html', crumb='RGP Lens Fitting Simulator',
  h1='RGP Contact Lens Fitting Simulator: Fluorescein Patterns for Spherical, Astigmatic and Keratoconic Corneas',
  title='RGP Fitting Simulator: Fluorescein Patterns and BOZR Choice | RPC Rounds',
  desc='Change the back optic zone radius and watch the fluorescein pattern change: steep, alignment, flat, with-the-rule bands and keratoconus three-point touch. 3 cases with tear-lens power questions.',
  key=['Start near flat K for a spherical cornea; each 0.05 mm steeper adds about +0.25 D of tear lens.', 'Steep: central pooling and peripheral bearing (bubbles, poor tear exchange). Flat: central touch, wide edge clearance, decentration.',
       'With-the-rule cornea: a band of touch along the flat meridian with pooling above and below.', 'Keratoconus: aim for three-point touch, not heavy apical bearing or a deep vault.',
       'Check centration and 1–2 mm of movement with each blink.'],
  lead='Reading the fluorescein pattern is the core skill of rigid lens fitting. Change the back optic zone radius and see the tear layer change in real time for a spherical cornea, a with-the-rule cornea and a cone.',
  how=['Choose a case.', 'Move the BOZR slider and watch the pattern: bright green is a thick tear layer, dark is touch.', 'Order the lens you would choose, then answer the power question.'],
  tech_h='Fitting in brief', tech=['Measure keratometry (and topography for irregular corneas); choose a total diameter (often 9.2–9.8 mm).',
       'Choose a trial lens near flat K (slightly steeper for larger diameters or astigmatic corneas).',
       'Wait for reflex tearing to settle, instil fluorescein and view with cobalt blue light and a yellow filter.',
       'Judge the central, mid-peripheral and edge zones, centration and movement; change the BOZR in 0.05–0.10 mm steps.',
       'Work out the power: over-refraction, or spectacle power at the corneal plane minus the tear lens.'],
  mistakes=['Judging the pattern before reflex tearing settles.', 'Accepting a steep fit with a central bubble.', 'Fitting keratoconus flat with heavy apical bearing.', 'Forgetting the tear lens when calculating power.'],
  cards=[{'f': 'Tear lens', 'b': ['0.05 mm steeper than K ≈ +0.25 D', 'Cancel it in the lens power']},
       {'f': 'Steep fit', 'b': ['Central pool, peripheral bearing', 'Bubbles, poor tear exchange']},
       {'f': 'Flat fit', 'b': ['Central touch, wide edge clearance', 'Decentres, rocks']},
       {'f': 'Keratoconus', 'b': ['Three-point touch', 'Avoid heavy apical bearing']}],
  src=['Efron N. Contact Lens Practice. 3rd ed. Elsevier 2018',
       'Phillips AJ, Speedwell L. Contact Lenses. 6th ed. Elsevier 2018',
       'Romero-Jiménez M et al. Keratoconus: a review. Cont Lens Anterior Eye 2010'],
  related=[('contact-lens-calculator.html', 'Contact lens calculator'), ('contact-lens-quick-reference.html', 'Contact lens quick reference'), ('keratoconus.html', 'Keratoconus'), ('contact-lens-materials-care.html', 'Contact lens materials and care')],
  ptr='Change the BOZR and read the fluorescein pattern yourself in 3 cases, including keratoconus.',
  ptr_on=['contact-lens-calculator', 'contact-lens-quick-reference', 'keratoconus', 'contact-lens-materials-care', 'bandage-contact-lens-punctal-plugs-guide'],
  tile=('s3', 'RGP lens fitting', 'Fluorescein patterns, BOZR and tear lens'), reg=(['C', 'X'], ['S', 'A'])),
]

def ul(items): return '<ul>' + ''.join('<li>' + i + '</li>' for i in items) + '</ul>'
def ol(items): return '<ol>' + ''.join('<li>' + i + '</li>' for i in items) + '</ol>'
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'

def body(p):
    return ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n'
     '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p>' + ul(p['key']) + '</div>\n'
     '<p class="lead">' + p['lead'] + '</p>\n'
     '<p class="grad-note"><strong>Part of the</strong> <a href="surgery-simulator.html">Surgery Simulator</a>: practise procedures step by step, from cataract surgery to lasers and emergencies.</p>\n'
     '<h2 id="sim" class="grad-section">The simulator</h2>\n<div id="sim-' + p['mod'] + '"></div>\n'
     '<script src="js/' + VER + '"></script>\n<script>SURGSIM.' + p['mod'] + '(document.getElementById("sim-' + p['mod'] + '"));</script>\n'
     '<noscript><p>The simulator needs JavaScript. The notes below still explain every step.</p></noscript>\n'
     '<p class="grad-note"><strong>A teaching model.</strong> This simulator reproduces the decisions and the visible signs, not the feel of real tissue or exact anatomy. It does not replace supervised practice. Doses and settings vary: follow your own unit’s protocol. Original drawings and code.</p>\n'
     '<h2 id="how" class="grad-section">How to use it</h2>' + ol(p['how']) + '\n'
     '<h2 id="technique" class="grad-section">' + p['tech_h'] + '</h2>' + ol(p['tech']) + '\n'
     '<h2 id="mistakes" class="grad-section">Common mistakes</h2>' + ul(p['mistakes']) + '\n'
     '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + json.dumps(p['cards'], ensure_ascii=False) + '</script></div>\n'
     '<script src="js/selftest.js?v=20261106" defer></script>\n'
     '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>\n<ul style="font-size:14px;">\n' + ''.join('<li>' + s + '</li>\n' for s in p['src']) + '</ul>\n</div><!--/s3-add-->\n')

TPLT = open(TPL, encoding='utf-8').read()
OLD_H1 = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', TPLT).group(1)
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
    t = t.replace('<span class="mr-2"><a href="retina.html">Retina <i', '<span class="mr-2"><a href="' + p['hub'] + '">' + hubn + ' <i', 1)
    t = t.replace(B + TPL, B + p['f'])
    aud = '<p class="rpc-aud" data-aud="' + p['aud'] + '">For: ' + ' · '.join('<a href="' + AUDL[c][0] + '">' + AUDL[c][1] + '</a>' for c in p['aud']) + '</p>'
    t = re.sub(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>', aud, t, count=1)
    a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:')
    b = t.index('<div class="cite-box"'); t = t[:a] + body(p) + t[b:]
    t = re.sub(r'(<p class="cite-text"[^>]*>Patel D\. ).*?(\. RPC Rounds)', lambda m: m.group(1) + html.escape(p['h1'], quote=False) + m.group(2), t, count=1)
    tr = TREAT[p['hub']]
    t = t.replace('<a href="retina-treatment.html">Retina Treatment at Sadbhaav</a>', '<a href="' + tr[0] + '">' + tr[1] + ' at Sadbhaav</a>', 1)
    rel = '  <ul class="list-unstyled">\n' + ''.join('          <li><a href="' + h + '">' + n + '</a></li>\n' for h, n in p['related']) + '  </ul>'
    t = re.sub(r'(<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + rel, t, count=1, flags=re.S)
    left = t.replace('href="' + TPL + '"', '')
    assert TPL not in left, (p['f'], left[left.index(TPL) - 200:left.index(TPL) + 80])
    open(p['f'], 'w', encoding='utf-8').write(t)
print('pages', len(P))

# sitemap (register.py adds only missing entries; add them here with today's date)
sm = open('sitemap.xml', encoding='utf-8').read()
for p in P:
    if '/' + p['f'] + '</loc>' not in sm:
        sm = sm.replace('</urlset>', '  <url>\n    <loc>' + B + p['f'] + '</loc>\n    <lastmod>' + DATE + '</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write(sm)

# surgery-simulator tiles
s = open('surgery-simulator.html', encoding='utf-8').read(); o = s
for p in P:
    if 'href="' + p['f'] + '"' in s: continue
    sec, name, sub = p['tile']
    i = s.index('<h2 id="' + sec + '" class="grad-section">'); j = s.index('</div>', s.index('<div class="dr-grid">', i))
    s = s[:j] + '<a class="dr-tile" href="' + p['f'] + '"><strong>' + name + '</strong><span>' + sub + '</span></a>' + s[j:]
if s != o: open('surgery-simulator.html', 'w', encoding='utf-8').write(s); print('surgery-simulator tiles')

# pointers
n = 0
for p in P:
    cls = 'pq-ptr-' + p['mod']
    PTR = ('<p class="' + cls + '" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;">'
           '<strong>Practise it:</strong> the <a href="' + p['f'] + '" ' + LS + '>' + p['crumb'][0].lower() + p['crumb'][1:] + '</a>. ' + p['ptr'] + '</p>')
    PTR = PTR.replace('>rOP laser simulator<', '>ROP laser simulator<').replace('>rGP lens fitting simulator<', '>RGP lens fitting simulator<').replace('>ahmed valve simulator<', '>Ahmed valve simulator<')
    for f in p['ptr_on']:
        f += '.html'; s = open(f, encoding='utf-8').read(); o = s
        s = re.sub(r'\n?<p class="' + cls + '".*?</p>', '', s)
        if '<p class="lead">' in s:
            i = s.index('<p class="lead">'); i = s.index('</p>', i) + 4; s = s[:i] + '\n' + PTR + s[i:]
        else:
            i = s.find('<div class="cite-box'); assert i > 0, f; s = s[:i] + PTR + '\n' + s[i:]
        if s != o: open(f, 'w', encoding='utf-8').write(s); n += 1; print('  changed', f)
print('pointers', n)
print('REG', [(p['f'],) + p['reg'] + (p['aud'],) for p in P])
