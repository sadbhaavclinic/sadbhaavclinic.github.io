 /* ---------- Slit-lamp examination of the anterior segment ---------- */
 M.slitlamp=function(root){css();
  var W=600,H=400,CX=300,CY=200,S=21,LR=5.75*S;
  function rng(seed){var s=seed||1;return function(){s=(s*9301+49297)%233280;return s/233280}}
  function L(o){var d={inj:null,sch:null,discharge:null,acd:3.0,ct:0.55,cells:0,flare:0,kp:null,kpN:0,hyp:0,hyph:0,oedema:0,les:[],flei:false,vogt:false,pupil:3.2,fixed:false,syn:[],koeppe:false,lens:{nuc:0,cort:0,psc:0,mature:false,pxf:false},iop:15,sens:'normal',tarsus:'normal',blanch:false,noDilate:false,iris:'#6a4426'};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Red sticky eyes for 3 days',c:L({inj:{type:'fornix',amt:1},discharge:'puru',tarsus:'papillae',iop:14}),
   h:'Woman, 30. Both eyes red and stuck together in the mornings for 3 days, gritty, vision normal. No contact lenses. Examine the right eye.',
   steps:[{q:'What is the diagnosis?',o:['Acute bacterial conjunctivitis','Adenoviral conjunctivitis','Anterior uveitis','Episcleritis'],a:0,e:'Mucopurulent discharge, injection greatest towards the fornices, a papillary reaction and a clear cornea with normal vision.',w:{1:'Adenovirus gives watery discharge, follicles and often a tender preauricular node.',2:'Uveitis gives a ciliary flush, cells in the beam and photophobia, without discharge.',3:'Episcleritis is a sectoral redness without discharge.'}},
    {q:'Which feature would make this an emergency?',o:['Hyperacute, copious purulent discharge with lid swelling (possible gonococcal infection, which can perforate the cornea)','Mild morning crusting','Both eyes affected','Normal vision'],a:0,e:'Hyperacute conjunctivitis needs Gram stain and culture, systemic treatment and daily review.'},
    {q:'Management?',o:['Lid hygiene; a broad-spectrum topical antibiotic (for example chloramphenicol) shortens it; most cases settle in a week; avoid sharing towels','Topical steroid','Oral antivirals','Patch the eye'],a:0,e:'It is usually self-limiting; antibiotics speed recovery. Steroids are not used.'}],
   find:['Injection greatest towards the fornices (conjunctival, superficial).','Mucopurulent discharge at the lid margin.','Fine papillae on the everted upper lid.','Clear cornea, quiet anterior chamber.']},
  {t:'Watery red eye after a cold',c:L({inj:{type:'fornix',amt:0.9},discharge:'watery',tarsus:'follicles',les:[{type:'spk',x:0,y:1.5,r:3}],iop:14}),
   h:'Man, 26. Right eye red and watery for 4 days, now the left is starting. Had a sore throat last week. A tender lump in front of the right ear. Gritty, mild photophobia.',
   steps:[{q:'What is the diagnosis?',o:['Adenoviral keratoconjunctivitis','Bacterial conjunctivitis','Herpes simplex keratitis','Allergic conjunctivitis'],a:0,e:'Watery discharge, follicles, a tender preauricular node, a recent upper respiratory infection, second eye following, and punctate epithelial staining.',w:{1:'Bacterial disease gives purulent discharge and papillae, without a node.',2:'HSV usually gives a dendrite and is mostly one-sided.',3:'Allergy itches and gives papillae, not a tender node.'}},
    {q:'What is the most important advice?',o:['It is highly contagious for about 2 weeks: strict hand hygiene, separate towels, time off work; disinfect clinic equipment','Antibiotic drops will stop the spread','Wear contact lenses to protect the cornea','It cannot spread to others'],a:0,e:'Epidemic keratoconjunctivitis spreads in clinics too: clean the slit lamp and tonometer.'},
    {q:'When are topical steroids considered?',o:['For subepithelial infiltrates that reduce vision or for membranes, with a slow taper and review (they can prolong viral shedding)','In every case from day one','Never','For the itching'],a:0,e:'Supportive care (cold compresses, lubricants) is the mainstay; peel membranes.'}],
   find:['Watery discharge.','Follicles on the everted lid.','Fine punctate staining with fluorescein.']},
  {t:'Boy with itchy eyes every summer',c:L({inj:{type:'fornix',amt:0.6},discharge:'ropy',tarsus:'giant',les:[{type:'trantas',x:0,y:-5.6,r:2}],iop:15}),
   h:'Boy, 10. Intense itching and stringy white discharge every spring and summer for 3 years; rubs his eyes a lot. Asthma. Evert the upper lid.',
   steps:[{q:'What is the diagnosis?',o:['Vernal keratoconjunctivitis','Adenoviral conjunctivitis','Trachoma','Bacterial conjunctivitis'],a:0,e:'A young boy with seasonal itching, ropy mucus, giant cobblestone papillae under the upper lid and Horner–Trantas dots at the limbus.',w:{1:'Adenovirus gives follicles, not giant papillae, and does not recur seasonally.',2:'Trachoma gives follicles and scarring of the upper tarsus.',3:'Bacterial disease does not itch or cause giant papillae.'}},
    {q:'Which corneal complication must you look for?',o:['A shield ulcer (sterile oval epithelial defect in the upper cornea) and keratoconus from rubbing','Dendritic ulcer','Band keratopathy only','Corneal guttae'],a:0,e:'Shield ulcers need urgent treatment; constant rubbing is linked to keratoconus.'},
    {q:'Management?',o:['Avoid rubbing, cold compresses; dual-action antihistamine/mast-cell stabiliser drops; topical cyclosporine or tacrolimus as steroid-sparing therapy; short courses of topical steroid with pressure checks for flares','Long-term topical steroids without review','Oral antibiotics','Surgery to remove papillae first'],a:0,e:'Steroid-sparing immunomodulators are now central; steroids raise the pressure and cause cataract.'}],
   find:['Giant cobblestone papillae on the everted upper lid.','Ropy white mucus.','Horner–Trantas dots at the upper limbus.']},
  {t:'Sudden red patch on the white of the eye',c:L({sch:{ang:Math.PI*0.85,size:1},iop:15}),
   h:'Man, 64. Woke with a bright red patch on the right eye; no pain, vision normal. On aspirin; blood pressure not checked recently.',
   steps:[{q:'What is the diagnosis?',o:['Subconjunctival haemorrhage','Scleritis','Episcleritis','Conjunctivitis'],a:0,e:'A flat, sharply outlined, bright red patch with no pain, discharge or visual change.',w:{1:'Scleritis is painful and violaceous.',2:'Episcleritis shows engorged vessels, not a sheet of blood.',3:'No discharge or diffuse injection.'}},
    {q:'What should you check?',o:['Blood pressure, anticoagulant or antiplatelet use (INR if on warfarin), and any trauma history; bleeding work-up if recurrent','MRI orbits','Corneal scraping','Nothing'],a:0,e:'After trauma, look for a globe injury or a posterior limit you cannot see (orbital fracture).'},
    {q:'Management?',o:['Reassure; it clears in 1 to 3 weeks; lubricants if irritated','Topical steroids','Laser','Stop all medicines yourself'],a:0,e:'Do not stop anticoagulants without the prescribing doctor.'}],
   find:['Flat, sharply bordered bright red patch.','Quiet cornea and anterior chamber.']},
  {t:'Mild ache and a red sector, not much pain',c:L({inj:{type:'sector',ang:Math.PI,amt:1},blanch:true,iop:15}),
   h:'Woman, 35. Right eye red on the outer side for 3 days; mild discomfort, no discharge, vision normal. Not tender to touch. Try phenylephrine.',
   steps:[{q:'What is the diagnosis?',o:['Simple episcleritis','Scleritis','Bacterial conjunctivitis','Subconjunctival haemorrhage'],a:0,e:'A sectoral, salmon-pink redness of straight radial vessels that blanches with 10% phenylephrine, with mild discomfort.',w:{1:'Scleritis is painful, tender, violaceous and does not blanch.',2:'No discharge and the redness is sectoral.',3:'The vessels are engorged, not a sheet of blood.'}},
    {q:'Why does phenylephrine help you here?',o:['10% phenylephrine blanches the superficial episcleral vessels but not the deep vessels of scleritis','It tests corneal sensation','It dilates the pupil to see the fundus','It stains the cornea'],a:0,e:'Persistent redness after 10 to 15 minutes points to scleritis.'},
    {q:'Management?',o:['Reassure; lubricants and cold compresses; a short course of oral NSAID or a mild topical steroid if troublesome; it usually settles in 1 to 3 weeks','Systemic immunosuppression','Urgent CT','Antibiotic drops'],a:0,e:'Recurrent episodes may justify a search for associated systemic disease.'}],
   find:['Sectoral injection of straight radial vessels (temporal).','Blanches with phenylephrine.','No discharge, quiet anterior chamber.']},
  {t:'Severe boring pain that wakes her at night',c:L({inj:{type:'scleritis',ang:Math.PI*1.1,amt:1},blanch:false,iop:17}),
   h:'Woman, 58, rheumatoid arthritis. Deep, boring pain in the right eye radiating to the temple, waking her at night; eye tender to touch. Try phenylephrine.',
   steps:[{q:'What is the diagnosis?',o:['Diffuse anterior scleritis','Episcleritis','Acute anterior uveitis','Acute angle closure'],a:0,e:'Severe boring pain, tenderness and a deep bluish-red (violaceous) injection that does not blanch with phenylephrine, in a patient with rheumatoid arthritis.',w:{1:'Episcleritis is mild and blanches.',2:'The anterior chamber is quiet and the redness is scleral.',3:'The pressure is normal and the cornea clear.'}},
    {q:'What else do you arrange?',o:['Systemic work-up (rheumatoid factor, anti-CCP, ANCA for granulomatosis with polyangiitis, ESR/CRP, syphilis, TB where relevant) and B-scan for posterior scleritis','No tests needed','Corneal scraping','Conjunctival swab only'],a:0,e:'Necrotising scleritis and ANCA vasculitis can be life-threatening.'},
    {q:'Treatment?',o:['Systemic: oral NSAID for non-necrotising disease; oral steroids and steroid-sparing immunosuppression (or biologics) if severe or necrotising; topical steroids alone are not enough','Topical antibiotics','Reassurance only','Subconjunctival steroid injection in necrotising scleritis'],a:0,e:'Avoid periocular steroid injection in necrotising scleritis (risk of melt).'}],
   find:['Deep violaceous injection that does not blanch.','Tender globe.','Quiet anterior chamber.']},
  {t:'Painful red eye with photophobia, aching back',c:L({inj:{type:'ciliary',amt:1},cells:3,flare:2,kp:'fine',kpN:24,pupil:2.2,syn:[0.6,2.1,4.0],iop:12}),
   h:'Man, 29. Right eye painful and red for 2 days, light hurts, slightly blurred. Morning back stiffness for a year. Look at the beam in the anterior chamber, then dilate.',
   steps:[{q:'What is the diagnosis?',o:['Acute anterior uveitis (likely HLA-B27 associated)','Bacterial conjunctivitis','Acute angle closure','Episcleritis'],a:0,e:'Ciliary flush, fine keratic precipitates, cells and flare in the beam, a small pupil and posterior synechiae when dilated; back stiffness suggests ankylosing spondylitis.',w:{1:'No discharge; the redness is circumcorneal and the beam shows cells.',2:'The anterior chamber is deep and the pressure is normal.',3:'Episcleritis does not cause cells in the anterior chamber.'}},
    {q:'How do you grade the inflammation?',o:['Count cells in a 1 mm by 1 mm high-power slit beam (SUN grading) and grade the flare','By the redness of the conjunctiva','By the pressure','By visual acuity alone'],a:0,e:'SUN: 0 (<1 cell), 0.5+ (1–5), 1+ (6–15), 2+ (16–25), 3+ (26–50), 4+ (>50).'},
    {q:'Treatment?',o:['Intensive topical steroid (for example prednisolone acetate 1%, hourly at first) with a cycloplegic to relieve pain and break synechiae; HLA-B27 and rheumatology if back symptoms; taper and monitor the pressure','Antibiotic drops','Oral antivirals','Pilocarpine'],a:0,e:'Pilocarpine would worsen synechiae and pain.'}],
   find:['Ciliary flush.','Cells and flare in the slit beam.','Fine keratic precipitates inferiorly.','Small pupil; posterior synechiae on dilation.']},
  {t:'Chronic blurred vision, both eyes, little redness',c:L({inj:{type:'ciliary',amt:0.35},cells:2,flare:1,kp:'mf',kpN:12,pupil:3,koeppe:true,syn:[1.2,3.6],iop:18}),
   h:'Woman, 40. Gradual blurring in both eyes for 2 months, mild discomfort. Dry cough and breathlessness; lumps on her shins last year.',
   steps:[{q:'What is the diagnosis?',o:['Granulomatous anterior uveitis (sarcoidosis suspected)','Acute HLA-B27 uveitis','Viral conjunctivitis','Fuchs endothelial dystrophy'],a:0,e:'Large greasy “mutton-fat” keratic precipitates and Koeppe nodules at the pupil margin indicate granulomatous inflammation; cough and erythema nodosum suggest sarcoidosis.',w:{1:'HLA-B27 uveitis is acute, one-sided and non-granulomatous (fine KPs).',2:'There are cells in the beam and mutton-fat KPs.',3:'Fuchs dystrophy causes guttae and oedema, not inflammation.'}},
    {q:'In India especially, what must be excluded before systemic steroids?',o:['Tuberculosis (chest imaging, IGRA or tuberculin test) and syphilis serology','Diabetes only','Thyroid disease','Nothing'],a:0,e:'TB and syphilis mimic sarcoidosis and worsen with steroids alone.'},
    {q:'Work-up for sarcoidosis?',o:['Chest X-ray or CT, serum ACE and lysozyme, calcium; biopsy of an accessible lesion; refer to a physician','Corneal scraping','MRI orbits only','Conjunctival swab'],a:0,e:'Treat the eye with topical (and if needed systemic) steroids once infection is excluded.'}],
   find:['Mutton-fat keratic precipitates.','Koeppe nodules at the pupil margin.','Cells in the beam; posterior synechiae.']},
  {t:'Sudden painful red eye with haloes and vomiting',c:L({inj:{type:'ciliary',amt:1},acd:1.4,oedema:2,pupil:5.5,fixed:true,cells:1,flare:1,iop:58,noDilate:true}),
   h:'Woman, 62, long-sighted. Severe pain in the right eye and headache since the evening, coloured haloes around lights, vomiting. Vision blurred. Look at the beam at the limbus (van Herick).',
   steps:[{q:'What is the diagnosis?',o:['Acute primary angle closure','Acute anterior uveitis','Scleritis','Bacterial keratitis'],a:0,e:'Corneal oedema, a fixed mid-dilated pupil, a very shallow anterior chamber (van Herick grade 1), ciliary flush and a pressure of 58 mmHg.',w:{1:'In uveitis the pressure is often normal and the chamber deep.',2:'Scleritis does not cause corneal oedema and a fixed pupil.',3:'There is no infiltrate or ulcer.'}},
    {q:'First treatment?',o:['Lower the pressure: IV or oral acetazolamide, topical beta-blocker and alpha-agonist, then pilocarpine once the pressure falls; hyperosmotic agents if needed; analgesia and antiemetic','Dilate the pupil','Topical steroid only','Wait for the morning clinic'],a:0,e:'Pilocarpine works poorly while the iris is ischaemic at very high pressure.'},
    {q:'Definitive treatment?',o:['Laser peripheral iridotomy in both eyes once the cornea clears (or lens extraction in selected cases)','Trabeculectomy as the first step','Lifelong pilocarpine only','No treatment for the other eye'],a:0,e:'The fellow eye has a high risk of an attack.'}],
   find:['Corneal oedema (hazy cornea).','Fixed, mid-dilated pupil.','Very shallow chamber: van Herick grade 1.','IOP 58 mmHg.']},
  {t:'Contact lens wearer with a painful red eye',c:L({inj:{type:'mixed',amt:1},discharge:'puru',hyp:1.6,cells:3,flare:2,oedema:1,les:[{type:'ulcer',x:0.4,y:0.6,r:1.6}],iop:16}),
   h:'Woman, 24. Sleeps in her monthly contact lenses. Right eye painful, red and blurred since yesterday; a white spot on the cornea. Use the cobalt blue light.',
   steps:[{q:'What is the diagnosis?',o:['Bacterial keratitis (likely Pseudomonas) with hypopyon','Fungal keratitis','Herpes simplex dendritic keratitis','Corneal abrasion'],a:0,e:'A dense white stromal infiltrate with an overlying epithelial defect that stains, surrounding oedema, hypopyon and a contact lens history.',w:{1:'Fungal infiltrates are dry with feathery edges and satellites, typically after vegetable trauma.',2:'A dendrite is a branching epithelial lesion without a dense stromal infiltrate.',3:'An abrasion has no infiltrate or hypopyon.'}},
    {q:'What must you do before starting treatment?',o:['Corneal scraping for Gram stain and culture (and the lens and case for culture)','Start steroid drops','Patch the eye','Nothing'],a:0,e:'Scrape the base and edge of the ulcer with a sterile blade.'},
    {q:'Treatment?',o:['Intensive topical antibiotics (fortified cefazolin and tobramycin, or a fluoroquinolone for smaller peripheral ulcers), hourly day and night at first; stop contact lenses; cycloplegic; review daily','Topical steroid first','Oral antibiotics only','Bandage contact lens'],a:0,e:'Steroids may be added later once the organism is controlled (SCUT), not at the start.'}],
   find:['Dense white infiltrate with an epithelial defect (stains green).','Hypopyon.','Stromal oedema around the ulcer.']},
  {t:'Farmer hit in the eye by a plant leaf',c:L({inj:{type:'mixed',amt:0.9},hyp:1,cells:2,flare:1,les:[{type:'fungal',x:-0.8,y:0.4,r:1.8}],iop:16}),
   h:'Man, 48, farmer. A leaf scratched his right eye 10 days ago; slowly increasing pain and blurring despite antibiotic drops from a chemist.',
   steps:[{q:'What is the diagnosis?',o:['Fungal keratitis','Bacterial keratitis','Acanthamoeba keratitis','Herpes simplex keratitis'],a:0,e:'Vegetable-matter trauma, slow course, a dry grey-white infiltrate with feathery margins, satellite lesions and a hypopyon.',w:{1:'Bacterial ulcers progress faster and have well-defined edges.',2:'Acanthamoeba is linked to contact lenses and water; pain is out of proportion, with radial perineuritis.',3:'HSV gives a dendrite or disciform oedema.'}},
    {q:'How do you confirm it?',o:['Corneal scraping: KOH or calcofluor white smear and culture on Sabouraud agar; confocal microscopy if available','Blood culture','Tear osmolarity','Conjunctival swab for chlamydia'],a:0,e:'Smears give a quick answer; cultures take days.'},
    {q:'Treatment?',o:['Topical natamycin 5% hourly (better than voriconazole for Fusarium in MUTT I); stop steroids; consider therapeutic keratoplasty if it progresses or perforates','Topical steroid','Ciprofloxacin alone','Patch'],a:0,e:'Steroids make fungal keratitis worse.'}],
   find:['Dry grey-white infiltrate with feathery edges.','Satellite lesions.','Hypopyon.']},
  {t:'Watery eye with a history of cold sores',c:L({inj:{type:'ciliary',amt:0.5},les:[{type:'dendrite',x:-0.5,y:-0.3,r:2.5}],sens:'reduced',iop:14}),
   h:'Man, 35. Right eye watery, mildly red and sensitive to light for 3 days. Cold sores in the past. Use the cobalt blue light and test corneal sensation.',
   steps:[{q:'What is the diagnosis?',o:['Herpes simplex epithelial (dendritic) keratitis','Adenoviral keratoconjunctivitis','Corneal abrasion','Acanthamoeba keratitis'],a:0,e:'A branching epithelial ulcer with terminal bulbs that stains with fluorescein, and reduced corneal sensation.',w:{1:'Adenovirus gives diffuse punctate staining and follicles.',2:'An abrasion is a patch, not a branching line with end bulbs.',3:'Acanthamoeba can form pseudodendrites, but without terminal bulbs, usually in contact lens wearers.'}},
    {q:'What should you NOT give?',o:['Topical steroids (they worsen epithelial herpes)','Topical antivirals','Oral aciclovir','Cycloplegic drops'],a:0,e:'Steroids are used only for stromal (immune) keratitis, under antiviral cover.'},
    {q:'Treatment?',o:['Topical antiviral (aciclovir 3% ointment five times a day, or ganciclovir gel) or oral aciclovir; consider gentle debridement; long-term oral aciclovir prophylaxis for frequent recurrences (HEDS)','Topical steroid','Antibiotics only','Bandage contact lens'],a:0,e:'HEDS showed oral aciclovir prophylaxis halves recurrences.'}],
   find:['Branching epithelial lesion with terminal bulbs (cobalt blue).','Reduced corneal sensation.']},
  {t:'Scratched by her baby’s fingernail',c:L({inj:{type:'fornix',amt:0.5},les:[{type:'abrasion',x:0.3,y:0.5,r:1.6}],tarsus:'normal',iop:15}),
   h:'Woman, 29. Her baby’s fingernail caught her right eye an hour ago; severe pain, watering, light sensitivity. Look with white light, then cobalt blue; evert the lid.',
   steps:[{q:'What is the diagnosis?',o:['Corneal abrasion','Herpes simplex keratitis','Bacterial keratitis','Recurrent corneal erosion only'],a:0,e:'A clear-edged epithelial defect that is nearly invisible in white light and stains bright green with fluorescein, after a scratch; no infiltrate.',w:{1:'There is no branching lesion.',2:'There is no infiltrate or hypopyon.',3:'Recurrent erosion is a later complication, typically on waking.'}},
    {q:'What else must you check?',o:['Evert the upper lid for a foreign body; check for a penetrating injury (Seidel test) if the mechanism suggests it','IOP with a Schiøtz tonometer','Gonioscopy','B-scan'],a:0,e:'A subtarsal foreign body causes vertical linear abrasions.'},
    {q:'Treatment?',o:['Antibiotic ointment (and lubricants); cycloplegic for pain; no need to patch; review if not healed in 1 to 2 days','Topical anaesthetic drops to take home','Topical steroid','Bandage only'],a:0,e:'Repeated topical anaesthetic delays healing and can cause melting.'}],
   find:['Defect almost invisible in white light.','Bright green staining with fluorescein.','Lid eversion: no foreign body.']},
  {t:'Teenager whose glasses keep changing',c:L({les:[{type:'cone',x:0.3,y:1.0,r:2.2}],flei:true,vogt:true,ct:0.5,iop:13}),
   h:'Boy, 17. Vision in both eyes has worsened over 2 years; new glasses every few months, increasing astigmatism. Rubs his eyes; allergic. Look with the slit beam and cobalt blue.',
   steps:[{q:'What is the diagnosis?',o:['Keratoconus','Pellucid marginal degeneration','Corneal scar','Myopia only'],a:0,e:'Inferior paracentral thinning and protrusion in the optic section, a Fleischer ring (iron line) at the base of the cone and Vogt striae, in a teenager with progressive astigmatism and eye rubbing.',w:{1:'Pellucid thins a band in the inferior periphery, with protrusion above it.',2:'There is no opacity history; the cornea is thinned, not scarred.',3:'Changing irregular astigmatism points to an ectasia.'}},
    {q:'Which test confirms it and documents progression?',o:['Corneal tomography (for example Pentacam): posterior elevation, thinnest point, Kmax over time','Applanation tonometry','Gonioscopy','B-scan'],a:0,e:'Topography may be normal early; tomography detects it sooner.'},
    {q:'Management?',o:['Stop eye rubbing and treat allergy; corneal cross-linking if progressive; spectacles or rigid gas-permeable or scleral lenses for vision; keratoplasty for advanced scarring','LASIK','Keratoplasty at once','No treatment until 40'],a:0,e:'Cross-linking halts progression; LASIK is contraindicated.'}],
   find:['Thin, forward-bulging cornea inferior to the centre in the slit beam.','Fleischer ring (cobalt blue).','Vogt striae.']},
  {t:'Grandfather with slowly blurring distance vision',c:L({lens:{nuc:3,cort:0,psc:0},iop:16}),
   h:'Man, 72. Distance vision slowly blurring over 2 years; can now read without his reading glasses. Glare driving at night. Look at the lens in the slit beam (dilate first).',
   steps:[{q:'What is the diagnosis?',o:['Nuclear sclerotic cataract','Posterior subcapsular cataract','Cortical cataract','Pseudoexfoliation'],a:0,e:'A yellow-brown nucleus in the optic section and a myopic shift (“second sight”) in an older patient.',w:{1:'PSC shows a posterior plaque, typically in younger patients, with marked glare and near blur.',2:'Cortical cataract shows white spokes, best seen on retroillumination.',3:'There is no exfoliation material.'}},
    {q:'Why can he read without glasses now?',o:['The hardening nucleus increases the lens’s refractive index, causing a myopic shift','Accommodation has improved','His cornea has steepened','Cataract improves near vision in everyone'],a:0,e:'Index myopia; the distance prescription becomes more minus.'},
    {q:'Management?',o:['Phacoemulsification with IOL when the cataract limits his daily life (for example driving); biometry and a dilated fundus exam first','Wait until it is “ripe”','Drops to dissolve the cataract','New glasses forever'],a:0,e:'There is no need to wait for maturity; modern surgery is safer before the nucleus is very hard.'}],
   find:['Yellow-brown nucleus in the optic section.','Red reflex still present on retroillumination.']},
  {t:'Young woman with glare and poor near vision',c:L({lens:{nuc:0,cort:0,psc:3},iop:15}),
   h:'Woman, 34. Asthmatic on inhaled and frequent oral steroid courses; also diabetic. Glare in bright light and difficulty reading for 6 months. Dilate and use retroillumination.',
   steps:[{q:'What is the diagnosis?',o:['Posterior subcapsular cataract','Nuclear cataract','Corneal oedema','Keratoconus'],a:0,e:'A central granular plaque at the back of the lens, seen as a dark shadow on retroillumination; steroids and diabetes are risk factors.',w:{1:'The nucleus is clear.',2:'The cornea is clear.',3:'The cornea is normal in shape.'}},
    {q:'Why are symptoms worse in bright light and for reading?',o:['The pupil constricts, so light passes only through the central opacity near the nodal point','The opacity grows in light','Accommodation is lost','The cornea swells'],a:0,e:'Small central opacities near the nodal point disturb vision far more than peripheral ones.'},
    {q:'Management?',o:['Review the need for steroids with her physician; cataract surgery when symptomatic (often earlier than for other types); good diabetic control','Increase the steroids','Pinhole glasses only','YAG laser to the lens'],a:0,e:'PSC progresses fairly quickly and affects young, active patients.'}],
   find:['Central posterior plaque (dark on retroillumination).','Clear nucleus.']},
  {t:'Before cataract surgery: poor dilation',c:L({lens:{nuc:2,cort:0,psc:0,pxf:true},pupil:3,iop:28}),
   h:'Man, 70, booked for cataract surgery. The pupil dilated only to 5.5 mm last time. Dilate and look at the lens surface and the pupil margin.',
   steps:[{q:'What is the main finding?',o:['Pseudoexfoliation syndrome','Pigment dispersion syndrome','Posterior synechiae from uveitis','Iris atrophy only'],a:0,e:'Grey-white flaky material on the anterior lens capsule in a target pattern (central disc, clear zone, peripheral band) and at the pupil margin, with poor dilation and raised pressure.',w:{1:'Pigment dispersion gives Krukenberg spindles and iris transillumination in young myopes.',2:'There is no history of uveitis and no synechiae.',3:'The flakes on the lens are the key sign.'}},
    {q:'What does it mean for his cataract surgery?',o:['Weak zonules and a small pupil: higher risk of zonular dialysis, dropped lens and capsule complications; plan pupil expansion, capsular tension ring and capsule hooks','No special risk','Surgery is contraindicated','Only the anaesthesia changes'],a:0,e:'Also a risk of late in-the-bag IOL dislocation.'},
    {q:'And his pressure of 28 mmHg?',o:['Pseudoexfoliation glaucoma risk: assess discs and fields, treat the pressure; it tends to fluctuate and progress faster','Ignore it','Recheck in 5 years','It is normal for his age'],a:0,e:'Pseudoexfoliation is the commonest identifiable cause of open-angle glaucoma worldwide.'}],
   find:['Target pattern of flaky material on the anterior capsule (dilated).','Flakes at the pupil margin; poor dilation.','IOP 28 mmHg.']},
  {t:'Boy hit by a cricket ball, blurred vision',c:L({inj:{type:'ciliary',amt:0.6},hyph:2.2,cells:2,iop:30}),
   h:'Boy, 14. Hit on the right eye by a cricket ball 2 hours ago; blurred vision, aching. Look at the bottom of the anterior chamber.',
   steps:[{q:'What is the diagnosis?',o:['Traumatic hyphaema','Hypopyon','Subconjunctival haemorrhage','Vitreous haemorrhage'],a:0,e:'A layered red fluid level of blood in the inferior anterior chamber after blunt trauma, with raised pressure.',w:{1:'A hypopyon is white (inflammatory cells).',2:'The blood is inside the eye, in the anterior chamber.',3:'Vitreous blood is behind the lens.'}},
    {q:'Which test matters in patients of African or Mediterranean descent?',o:['Sickle cell screening: sickled cells block the meshwork and the optic nerve is more vulnerable to raised pressure (avoid carbonic anhydrase inhibitors)','Thyroid function','HLA-B27','Blood glucose'],a:0,e:'Even moderate pressure rises can damage the nerve in sickle cell disease.'},
    {q:'Management?',o:['Rest with the head raised 30 to 45°, eye shield, topical steroid and cycloplegic, treat the pressure, avoid aspirin and NSAIDs, review daily for rebleeding (days 3 to 5) and corneal blood staining; later gonioscopy for angle recession','Immediate surgery for all','Aspirin for pain','Send home with no review'],a:0,e:'Angle recession causes glaucoma years later: lifelong checks.'}],
   find:['Red fluid level in the inferior anterior chamber.','IOP 30 mmHg.']}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,W,H);
  left.appendChild(el('p',{'class':'ss-meta'},'Right eye, seen through the slit lamp (nose to your right). In slit-beam mode, move the pointer or a finger across the eye to move the beam. Drawings are original and simplified.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st;
  C.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=C[i];st={i:i,c:c.c,cs:c,mode:'diffuse',bx:CX+40,evert:false,dil:false,phen:false,msg:'',si:0,err:0,done:false,t:0,cells:[]};
   var r=rng(7+i);for(var k=0;k<200;k++)st.cells.push({u:r(),y:r()*2-1,v:r()*0.6+0.2});build();[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel()}
  // ---- static scene pieces, built once per case ----
  var VES,EPI,KPS,SAT;
  function build(){var r=rng(11+st.i);VES=[];for(var k=0;k<70;k++){var a=r()*6.283,len=0.55+r()*0.4;var pts=[],R0=LR+(1.2+r()*3)*S,R1=LR+0.3*S;var p0={x:CX+Math.cos(a)*(R0+150),y:CY+Math.sin(a)*(R0+150)*0.8};pts.push(p0);var cur=p0,ang=Math.atan2(CY-cur.y,CX-cur.x);
    for(var j=0;j<10;j++){ang+=(r()-0.5)*0.9;var step=18+r()*14;var nx=cur.x+Math.cos(ang)*step,ny=cur.y+Math.sin(ang)*step;var dd=Math.hypot(nx-CX,ny-CY);if(dd<R1)break;pts.push({x:nx,y:ny});cur={x:nx,y:ny};ang=ang*0.7+Math.atan2(CY-cur.y,CX-cur.x)*0.3}
    VES.push({p:pts,w:0.6+r()*1.1,a:a})}
   EPI=[];for(var e=0;e<80;e++){var aa=r()*6.283,r0=LR+0.4*S,r1=LR+(2+r()*3.5)*S;EPI.push({a:aa,r0:r0,r1:r1,w:0.8+r()*0.8})}
   KPS=[];var n=st.c.kpN;for(var q=0;q<n;q++){var yy=CY+LR*(0.1+0.75*Math.sqrt(r())),half=(yy-CY)/LR*LR*0.55;KPS.push({x:CX+(r()*2-1)*half,y:yy,s:st.c.kp==='mf'?3+r()*3:1+r()*1.2})}
   SAT=[];for(var s2=0;s2<6;s2++)SAT.push({a:r()*6.283,d:2.6+r()*0.8,s:0.25+r()*0.25})}
  function injW(a,rad){var c=st.c,inj=c.inj;if(!inj)return {conj:0.15,cil:0,sec:0,deep:0};var amt=inj.amt*(st.phen&&c.blanch?0.2:1),o={conj:0.15,cil:0,sec:0,deep:0};
   var periph=clamp((rad-LR)/(5*S),0,1);
   if(inj.type==='fornix')o.conj=0.15+amt*(0.3+0.7*periph);
   if(inj.type==='ciliary'){o.cil=amt;o.conj=0.15+0.25*amt}
   if(inj.type==='mixed'){o.cil=amt;o.conj=0.2+0.6*amt*(0.4+0.6*periph)}
   var da=Math.abs(Math.atan2(Math.sin(a-(inj.ang||0)),Math.cos(a-(inj.ang||0))));var inSec=clamp(1-da/0.75,0,1);
   if(inj.type==='sector')o.sec=amt*inSec;if(inj.type==='scleritis')o.deep=inj.amt*clamp(1-da/1.1,0,1);return o}
  function fissure(x){x.beginPath();x.moveTo(30,CY+6);x.bezierCurveTo(180,CY-150,420,CY-150,570,CY-4);x.bezierCurveTo(430,CY+152,170,CY+152,30,CY+6);x.closePath()}
  function pupilR(){var c=st.c;var p=c.pupil;if(st.dil&&!c.fixed)p=c.lens.pxf?5.5:(c.syn.length?5.2:7.5);return p*S/2}
  function pupilPath(x,pr){var c=st.c;x.beginPath();for(var a=0;a<=6.3;a+=0.05){var rr=pr;if(st.dil&&c.syn.length){c.syn.forEach(function(s){var d=Math.abs(Math.atan2(Math.sin(a-s),Math.cos(a-s)));if(d<0.35)rr=Math.min(rr,pr*(0.62+0.38*d/0.35))})}if(c.fixed)rr*=1+0.08*Math.cos(2*a);var px=CX+Math.cos(a)*rr,py=CY+Math.sin(a)*rr;a?x.lineTo(px,py):x.moveTo(px,py)}x.closePath()}
  function drawScene(x){var c=st.c,r=rng(3);
   x.fillStyle='#c48c6c';x.fillRect(0,0,W,H);
   x.save();fissure(x);x.clip();
   var sg=x.createRadialGradient(CX,CY,LR,CX,CY,330);sg.addColorStop(0,'#f6f2ea');sg.addColorStop(1,'#efd9cf');x.fillStyle=sg;x.fillRect(0,0,W,H);
   // ciliary flush, sector and deep injection washes
   if(c.inj){var t=c.inj.type,amt=c.inj.amt;
    if(t==='ciliary'||t==='mixed'){var cg=x.createRadialGradient(CX,CY,LR,CX,CY,LR+3.2*S);cg.addColorStop(0,'rgba(190,60,90,'+(0.55*amt)+')');cg.addColorStop(1,'rgba(190,60,90,0)');x.fillStyle=cg;x.fillRect(0,0,W,H)}
    if(t==='fornix'||t==='mixed'){var fg=x.createRadialGradient(CX,CY,LR+2*S,CX,CY,320);fg.addColorStop(0,'rgba(220,80,70,0)');fg.addColorStop(1,'rgba(220,80,70,'+(0.45*amt)+')');x.fillStyle=fg;x.fillRect(0,0,W,H)}
    if(t==='sector'){var am=amt*(st.phen&&c.blanch?0.2:1);x.fillStyle='rgba(230,110,90,'+(0.35*am)+')';x.beginPath();x.moveTo(CX,CY);x.arc(CX,CY,330,c.inj.ang-0.7,c.inj.ang+0.7);x.closePath();x.fill()}
    if(t==='scleritis'){var sg2=x.createRadialGradient(CX+Math.cos(c.inj.ang)*200,CY+Math.sin(c.inj.ang)*60,10,CX+Math.cos(c.inj.ang)*200,CY+Math.sin(c.inj.ang)*60,220);sg2.addColorStop(0,'rgba(120,50,110,'+(0.6*amt)+')');sg2.addColorStop(1,'rgba(120,50,110,0)');x.fillStyle=sg2;x.fillRect(0,0,W,H)}}
   // deep episcleral/scleral vessels
   EPI.forEach(function(v){var w=injW(v.a,v.r1);var al=0.12+0.6*w.cil+0.75*w.sec+0.8*w.deep;if(al<0.13)return;x.strokeStyle=w.deep>0.2?'rgba(110,30,80,'+al+')':'rgba(170,40,40,'+al+')';x.lineWidth=v.w*(1+w.sec*1.2+w.deep);x.beginPath();x.moveTo(CX+Math.cos(v.a)*v.r0,CY+Math.sin(v.a)*v.r0);x.lineTo(CX+Math.cos(v.a)*v.r1,CY+Math.sin(v.a)*v.r1);x.stroke()});
   // conjunctival vessels: tortuous, superficial
   VES.forEach(function(v){var p0=v.p[0];var rad=Math.hypot(p0.x-CX,p0.y-CY);var w=injW(v.a,rad);var al=Math.min(0.95,0.25+w.conj*0.9+w.sec*0.3);x.strokeStyle='rgba(200,40,40,'+al+')';x.lineWidth=v.w*(0.7+w.conj*1.4);x.beginPath();v.p.forEach(function(p,j){j?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y)});x.stroke()});
   if(c.sch){var a0=c.sch.ang,bx=CX+Math.cos(a0)*(LR+70),by=CY+Math.sin(a0)*(LR+20);x.fillStyle='rgba(196,22,24,.88)';x.beginPath();for(var k=0;k<=24;k++){var aa=k/24*6.283,rr=90*(0.85+0.25*Math.sin(aa*3+1)+0.1*Math.sin(aa*7));x.lineTo(bx+Math.cos(aa)*rr*1.1,by+Math.sin(aa)*rr*0.75)}x.closePath();x.fill();
    x.save();x.globalCompositeOperation='destination-over';x.restore()}
   // trantas dots
   c.les.forEach(function(l){if(l.type==='trantas'){x.fillStyle='rgba(255,255,240,.95)';[-2.45,-2.25,-2.05,-1.1,-0.9,-0.7].forEach(function(aa){x.beginPath();x.arc(CX+Math.cos(aa)*(LR+5),CY+Math.sin(aa)*(LR+5),3.4,0,6.283);x.fill()})}});
   // iris
   var ig=x.createRadialGradient(CX,CY,pupilR(),CX,CY,LR);ig.addColorStop(0,'#3a2212');ig.addColorStop(.35,c.iris);ig.addColorStop(1,'#4a2c18');x.fillStyle=ig;x.beginPath();x.arc(CX,CY,LR-2,0,6.283);x.fill();
   x.strokeStyle='rgba(25,12,5,.35)';x.lineWidth=1;var rr2=rng(5);for(var q=0;q<90;q++){var aa2=rr2()*6.283;x.beginPath();x.moveTo(CX+Math.cos(aa2)*pupilR()*1.05,CY+Math.sin(aa2)*pupilR()*1.05);x.lineTo(CX+Math.cos(aa2+0.05)*(LR-4),CY+Math.sin(aa2+0.05)*(LR-4));x.stroke()}
   x.strokeStyle='rgba(200,150,90,.35)';x.lineWidth=2;x.beginPath();x.arc(CX,CY,pupilR()+0.38*(LR-pupilR()),0,6.283);x.stroke();
   // pupil and lens
   var pr=pupilR();pupilPath(x,pr);x.fillStyle='#060606';x.fill();
   x.save();pupilPath(x,pr);x.clip();var Ln=c.lens;
   if(Ln.nuc){x.fillStyle='rgba('+(110+20*Ln.nuc)+','+(80+8*Ln.nuc)+',20,'+(0.12*Ln.nuc)+')';x.fillRect(0,0,W,H)}
   if(Ln.mature){x.fillStyle='rgba(235,232,220,.9)';x.fillRect(0,0,W,H)}
   if(Ln.pxf&&st.dil){x.fillStyle='rgba(215,215,205,.55)';x.beginPath();x.arc(CX,CY,1.6*S,0,6.283);x.fill();x.strokeStyle='rgba(215,215,205,.55)';x.lineWidth=0.9*S;x.beginPath();x.arc(CX,CY,2.6*S,0,6.283);x.stroke()}
   x.restore();
   if(c.koeppe){x.fillStyle='rgba(225,220,205,.9)';[0.3,1.4,2.6,3.9,5.1].forEach(function(a){x.beginPath();x.arc(CX+Math.cos(a)*pr,CY+Math.sin(a)*pr,3.2,0,6.283);x.fill()})}
   if(c.lens.pxf){x.fillStyle='rgba(230,230,220,.9)';for(var f=0;f<14;f++){var aa3=f*0.45;x.beginPath();x.arc(CX+Math.cos(aa3)*pr,CY+Math.sin(aa3)*pr,1.6,0,6.283);x.fill()}}
   // anterior chamber levels and KPs
   if(c.hyp){x.save();x.beginPath();x.arc(CX,CY,LR-3,0,6.283);x.clip();x.fillStyle='rgba(250,248,235,.95)';x.fillRect(0,CY+LR-3-c.hyp*S,W,H);x.restore()}
   if(c.hyph){x.save();x.beginPath();x.arc(CX,CY,LR-3,0,6.283);x.clip();x.fillStyle='rgba(150,10,10,.92)';x.fillRect(0,CY+LR-3-c.hyph*S,W,H);x.restore()}
   KPS.forEach(function(k){x.fillStyle=c.kp==='mf'?'rgba(245,235,200,.9)':'rgba(240,240,240,.75)';x.beginPath();x.arc(k.x,k.y,k.s,0,6.283);x.fill()});
   // cornea: lesions in white light
   c.les.forEach(function(l){var lx=CX+l.x*S,ly=CY+l.y*S,lr=l.r*S;
    if(l.type==='ulcer'){var ug=x.createRadialGradient(lx,ly,2,lx,ly,lr*1.8);ug.addColorStop(0,'rgba(250,250,240,.97)');ug.addColorStop(.45,'rgba(245,245,235,.9)');ug.addColorStop(.7,'rgba(220,225,225,.45)');ug.addColorStop(1,'rgba(220,225,225,0)');x.fillStyle=ug;x.beginPath();x.arc(lx,ly,lr*1.8,0,6.283);x.fill()}
    if(l.type==='fungal'){var fg2=x.createRadialGradient(lx,ly,2,lx,ly,lr);fg2.addColorStop(0,'rgba(215,215,200,.95)');fg2.addColorStop(1,'rgba(215,215,200,.25)');x.fillStyle=fg2;x.beginPath();x.arc(lx,ly,lr,0,6.283);x.fill();x.strokeStyle='rgba(215,215,200,.7)';x.lineWidth=1;for(var h=0;h<36;h++){var ha=h/36*6.283,hl=lr*(1+0.35+0.3*Math.sin(h*2.3));x.beginPath();x.moveTo(lx+Math.cos(ha)*lr*0.8,ly+Math.sin(ha)*lr*0.8);x.quadraticCurveTo(lx+Math.cos(ha+0.15)*hl*0.9,ly+Math.sin(ha+0.15)*hl*0.9,lx+Math.cos(ha+0.05)*hl,ly+Math.sin(ha+0.05)*hl);x.stroke()}
     SAT.forEach(function(s){x.fillStyle='rgba(215,215,200,.85)';x.beginPath();x.arc(lx+Math.cos(s.a)*s.d*S,ly+Math.sin(s.a)*s.d*S,s.s*S,0,6.283);x.fill()})}
    if(l.type==='dendrite'){x.strokeStyle='rgba(210,215,215,.35)';x.lineWidth=2;dendPath(x,lx,ly,lr);x.stroke()}
    if(l.type==='cone'&&c.vogt){x.strokeStyle='rgba(235,235,230,.3)';x.lineWidth=0.8;for(var v=-4;v<=4;v++){x.beginPath();x.moveTo(lx+v*4,ly-lr*0.5);x.lineTo(lx+v*4,ly+lr*0.5);x.stroke()}}
    if(l.type==='cone'&&c.flei){x.strokeStyle='rgba(140,100,50,.35)';x.lineWidth=2.5;x.beginPath();x.arc(lx,ly,lr,0.2,5.5);x.stroke()}});
   if(c.oedema){x.fillStyle='rgba(205,215,225,'+(0.22*c.oedema)+')';x.beginPath();x.arc(CX,CY,LR,0,6.283);x.fill();var rm=rng(9);x.fillStyle='rgba(255,255,255,.25)';for(var m=0;m<120;m++){var ma=rm()*6.283,md=Math.sqrt(rm())*LR*0.95;x.beginPath();x.arc(CX+Math.cos(ma)*md,CY+Math.sin(ma)*md,1,0,6.283);x.fill()}}
   x.strokeStyle='rgba(120,135,150,.55)';x.lineWidth=2;x.beginPath();x.arc(CX,CY,LR,0,6.283);x.stroke();
   x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(CX+34,CY-46,9,6,-0.4,0,6.283);x.fill();
   // discharge and tear meniscus
   if(c.discharge==='puru'){x.fillStyle='rgba(235,220,150,.9)';[[70,CY+30],[100,CY+80],[520,CY+70],[60,CY-10]].forEach(function(p){x.beginPath();x.ellipse(p[0],p[1],16,6,0.4,0,6.283);x.fill()})}
   if(c.discharge==='ropy'){x.strokeStyle='rgba(250,250,245,.9)';x.lineWidth=4;x.beginPath();x.moveTo(80,CY+60);x.bezierCurveTo(140,CY+120,220,CY+90,260,CY+128);x.stroke()}
   if(c.discharge==='watery'){x.strokeStyle='rgba(230,240,255,.6)';x.lineWidth=5;x.beginPath();x.moveTo(60,CY+40);x.bezierCurveTo(180,CY+150,420,CY+150,540,CY+60);x.stroke()}
   x.restore();
   // lid margins and lashes
   x.strokeStyle='#7a4a34';x.lineWidth=3;fissure(x);x.stroke();
   x.strokeStyle='rgba(30,18,10,.9)';x.lineWidth=1.6;var rl=rng(4);for(var u=0.05;u<0.97;u+=0.022){var mx=bez(30,180,420,570,u),my=bez(CY+6,CY-150,CY-150,CY-4,u)+2;var L2=14+rl()*10;x.beginPath();x.moveTo(mx,my-2);x.quadraticCurveTo(mx-3,my-L2*0.7,mx-6+rl()*4,my-L2);x.stroke()}
   for(var u2=0.08;u2<0.92;u2+=0.04){var mx2=bez(570,430,170,30,u2),my2=bez(CY-4,CY+152,CY+152,CY+6,u2)-2;x.beginPath();x.moveTo(mx2,my2+2);x.quadraticCurveTo(mx2-2,my2+8,mx2-4,my2+12);x.stroke()}}
  function bez(a,b,c2,d,t){var u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c2+t*t*t*d}
  function dendPath(x,lx,ly,lr){x.beginPath();x.moveTo(lx-lr,ly+lr*0.2);x.bezierCurveTo(lx-lr*0.5,ly-lr*0.3,lx,ly+lr*0.25,lx+lr*0.6,ly-lr*0.15);x.moveTo(lx-lr*0.1,ly+0.05*lr);x.quadraticCurveTo(lx+0.05*lr,ly+0.5*lr,lx+0.3*lr,ly+0.75*lr);x.moveTo(lx+lr*0.6,ly-lr*0.15);x.lineTo(lx+lr*0.95,ly-lr*0.55);x.moveTo(lx+lr*0.6,ly-lr*0.15);x.lineTo(lx+lr*1.0,ly+lr*0.1)}
  function dendBulbs(){var l=st.c.les.find(function(q){return q.type==='dendrite'});if(!l)return[];var lx=CX+l.x*S,ly=CY+l.y*S,lr=l.r*S;return [[lx-lr,ly+lr*0.2],[lx+0.3*lr,ly+0.75*lr],[lx+lr*0.95,ly-lr*0.55],[lx+lr,ly+lr*0.1]]}
  function cobalt(x){var c=st.c;x.fillStyle='rgba(8,14,70,.8)';x.fillRect(0,0,W,H);
   x.save();x.beginPath();x.arc(CX,CY,LR,0,6.283);x.clip();x.fillStyle='rgba(60,200,90,.08)';x.fillRect(0,0,W,H);
   x.shadowColor='rgba(120,255,120,.9)';x.shadowBlur=8;
   c.les.forEach(function(l){var lx=CX+l.x*S,ly=CY+l.y*S,lr=l.r*S;
    if(l.type==='abrasion'){x.fillStyle='rgba(110,255,110,.85)';x.beginPath();for(var k=0;k<=20;k++){var a=k/20*6.283,rr=lr*(0.9+0.15*Math.sin(a*3+0.5));x.lineTo(lx+Math.cos(a)*rr*1.2,ly+Math.sin(a)*rr*0.8)}x.closePath();x.fill()}
    if(l.type==='ulcer'){x.fillStyle='rgba(110,255,110,.8)';x.beginPath();x.arc(lx,ly,lr*0.9,0,6.283);x.fill()}
    if(l.type==='fungal'){x.fillStyle='rgba(110,255,110,.5)';x.beginPath();x.arc(lx,ly,lr*0.6,0,6.283);x.fill()}
    if(l.type==='dendrite'){x.strokeStyle='rgba(120,255,120,.95)';x.lineWidth=3;x.lineCap='round';dendPath(x,lx,ly,lr);x.stroke();x.fillStyle='rgba(120,255,120,.95)';dendBulbs().forEach(function(b){x.beginPath();x.arc(b[0],b[1],3.6,0,6.283);x.fill()})}
    if(l.type==='spk'){var r=rng(21);x.fillStyle='rgba(130,255,130,.85)';for(var k2=0;k2<90;k2++){var a2=r()*6.283,d=Math.sqrt(r())*lr*S/S;x.beginPath();x.arc(lx+Math.cos(a2)*d*1.6,ly+Math.sin(a2)*d*0.9,1.2,0,6.283);x.fill()}}});
   x.shadowBlur=0;
   c.les.forEach(function(l){if(l.type==='cone'&&c.flei){x.strokeStyle='rgba(20,10,5,.85)';x.lineWidth=3;x.beginPath();x.arc(CX+l.x*S,CY+l.y*S,l.r*S,0.2,5.5);x.stroke()}});
   x.restore();x.fillStyle='#d8e4ff';x.font='12px sans-serif';x.fillText('Cobalt blue filter, fluorescein 2% instilled',12,H-12)}
  function retro(x){var c=st.c;x.fillStyle='rgba(0,0,0,.9)';x.fillRect(0,0,W,H);var pr=pupilR();x.save();pupilPath(x,pr);x.clip();
   var Ln=c.lens;var rg=x.createRadialGradient(CX,CY,4,CX,CY,pr);if(Ln.mature){rg.addColorStop(0,'#1a0a05');rg.addColorStop(1,'#0a0402')}else{rg.addColorStop(0,'#f08a3c');rg.addColorStop(.8,'#c2461b');rg.addColorStop(1,'#7a2410')}x.fillStyle=rg;x.fillRect(0,0,W,H);
   if(Ln.nuc>=2){var ng=x.createRadialGradient(CX,CY,4,CX,CY,2.4*S);ng.addColorStop(0,'rgba(40,15,5,'+(0.12*Ln.nuc)+')');ng.addColorStop(1,'rgba(40,15,5,0)');x.fillStyle=ng;x.fillRect(0,0,W,H)}
   if(Ln.psc){var r=rng(13);x.fillStyle='rgba(25,10,4,.6)';for(var k=0;k<260;k++){var a=r()*6.283,d=Math.sqrt(r())*Ln.psc*0.55*S;x.beginPath();x.arc(CX+Math.cos(a)*d,CY+Math.sin(a)*d,1.6,0,6.283);x.fill()}}
   if(Ln.cort){x.fillStyle='rgba(25,10,4,.7)';for(var s=0;s<7;s++){var a2=s*0.9+0.3;x.beginPath();x.moveTo(CX+Math.cos(a2-0.12)*pr,CY+Math.sin(a2-0.12)*pr);x.lineTo(CX+Math.cos(a2)*pr*(0.9-0.15*Ln.cort),CY+Math.sin(a2)*pr*(0.9-0.15*Ln.cort));x.lineTo(CX+Math.cos(a2+0.12)*pr,CY+Math.sin(a2+0.12)*pr);x.fill()}}
   c.les.forEach(function(l){if(l.type==='cone'){x.strokeStyle='rgba(30,10,5,.6)';x.lineWidth=5;x.beginPath();x.arc(CX+l.x*S,CY+l.y*S,l.r*S*0.8,0,6.283);x.stroke()}
    if(l.type==='ulcer'||l.type==='fungal'){x.fillStyle='rgba(20,8,4,.9)';x.beginPath();x.arc(CX+l.x*S,CY+l.y*S,l.r*S,0,6.283);x.fill()}});
   if(c.oedema){x.fillStyle='rgba(60,40,30,'+(0.25*c.oedema)+')';x.fillRect(0,0,W,H)}
   x.restore();x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('Retroillumination off the fundus'+(st.dil?' (dilated)':' (undilated: dilate for a better view)'),12,H-12)}
  function beam(x){var c=st.c;x.fillStyle='rgba(0,0,0,.78)';x.fillRect(0,0,W,H);var bx=st.bx,pr=pupilR();
   x.save();fissure(x);x.clip();
   for(var y=CY-118;y<=CY+118;y+=2){var dy=y-CY,rho=Math.hypot(bx-CX,dy);
    if(rho>LR){x.fillStyle='rgba(255,250,235,.55)';x.fillRect(bx-4,y,8,2);continue}
    var rmm=rho/S,ct=c.ct,shift=0,white=0,haze=c.oedema*0.12;
    c.les.forEach(function(l){var d=Math.hypot(bx-(CX+l.x*S),y-(CY+l.y*S))/S;if(d<l.r){var f=1-d/l.r;
      if(l.type==='cone'){ct=c.ct-(c.ct-0.28)*f;shift=0.35*f}if(l.type==='ulcer'||l.type==='fungal'){ct+=0.35*f;white=Math.max(white,0.8*f)}if(l.type==='sei')white=Math.max(white,0.4*f)}});
    ct*=1+0.5*c.oedema*0.6;var tpx=Math.max(4,ct*S*1.25),xc=bx+shift*S;
    var acd=Math.max(0.15,c.acd*(1-Math.pow(rmm/5.75,2))+0.25),gap=acd*S*0.8,xi=xc-tpx-gap;
    x.fillStyle='rgba('+(225+30*white)+','+(235+20*white)+','+(240)+','+(0.8+0.15*white)+')';x.fillRect(xc-tpx,y,tpx,2);
    x.fillStyle='rgba(255,255,255,.95)';x.fillRect(xc-1,y,1.5,2);
    if(haze){x.fillStyle='rgba(200,210,220,'+haze+')';x.fillRect(xc-tpx-4,y,tpx+8,2)}
    // fluid levels in the beam
    var lvl=c.hyp?CY+LR-3-c.hyp*S:(c.hyph?CY+LR-3-c.hyph*S:9999);
    if(y>lvl){x.fillStyle=c.hyp?'rgba(250,248,230,.9)':'rgba(170,20,20,.95)';x.fillRect(xi,y,gap,2)}
    else if(c.flare){x.fillStyle='rgba(235,240,255,'+(0.06*c.flare)+')';x.fillRect(xi,y,gap,2)}
    var inP=Math.hypot(xi-CX,dy)<pr;
    if(inP){var Ln=c.lens,lw=4.0*S*0.55,nuc=Ln.nuc;x.fillStyle='rgba(235,240,245,.7)';x.fillRect(xi-1.5,y,1.5,2);
     x.fillStyle=Ln.mature?'rgba(240,238,228,.9)':'rgba(170,185,195,.18)';x.fillRect(xi-lw,y,lw,2);
     if(nuc&&!Ln.mature){x.fillStyle='rgba('+(150+18*nuc)+','+(120+5*nuc)+','+(40)+','+(0.18+0.14*nuc)+')';x.fillRect(xi-lw*0.78,y,lw*0.56,2)}
     if(Ln.psc&&Math.abs(dy)<Ln.psc*0.55*S){x.fillStyle='rgba(250,250,245,.85)';x.fillRect(xi-lw-3,y,5,2)}
     if(Ln.pxf&&st.dil&&Math.abs(dy)<1.6*S){x.fillStyle='rgba(240,240,232,.8)';x.fillRect(xi-1,y,4,2)}
     x.fillStyle='rgba(235,240,245,.6)';x.fillRect(xi-lw-1,y,1.2,2)}
    else{x.fillStyle='rgba(210,150,95,.9)';x.fillRect(xi-5,y,6,2)}
    KPS.forEach(function(k){if(Math.abs(k.y-y)<2&&Math.abs(k.x-bx)<10){x.fillStyle=c.kp==='mf'?'rgba(255,245,210,1)':'rgba(255,255,255,1)';x.beginPath();x.arc(xc-tpx-k.s*0.6,y,Math.max(1.4,k.s*0.7),0,6.283);x.fill()}});
    st._g=st._g||{};st._g[y]={xc:xc,tpx:tpx,gap:gap,xi:xi}}
   // cells, drifting with convection (up near the iris, down near the cornea)
   if(c.cells){var n=[0,8,25,60,120][Math.min(4,Math.round(c.cells))];for(var k=0;k<n;k++){var p=st.cells[k];var yy=CY+p.y*90;var row=st._g&&st._g[Math.round(yy/2)*2];if(!row)continue;if(Math.hypot(bx-CX,yy-CY)>LR-6)continue;var xx=row.xc-row.tpx-p.u*row.gap;x.fillStyle='rgba(255,255,255,.95)';x.fillRect(xx,yy,1.6,1.6)}}
   x.restore();x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('Slit beam (optic section), light from your right: cornea, then the dark anterior chamber, then iris or lens',12,H-12)}
  function evert(x){var c=st.c,r=rng(31+st.i);x.fillStyle='#0c0f14';x.fillRect(0,0,W,H);x.fillStyle='#c48c6c';x.beginPath();x.ellipse(CX,CY+40,280,200,0,0,6.283);x.fill();
   x.save();x.beginPath();x.moveTo(70,CY+60);x.bezierCurveTo(120,CY-120,480,CY-120,530,CY+60);x.closePath();x.clip();
   var tg=x.createLinearGradient(0,CY-100,0,CY+60);tg.addColorStop(0,'#d9786e');tg.addColorStop(1,'#e8a197');x.fillStyle=tg;x.fillRect(0,0,W,H);
   x.strokeStyle='rgba(170,40,40,.45)';x.lineWidth=1;for(var v=0;v<26;v++){var vx=90+v*17;x.beginPath();x.moveTo(vx,CY+60);x.bezierCurveTo(vx+6,CY,vx-6,CY-40,vx+4,CY-90);x.stroke()}
   if(c.tarsus==='papillae'){for(var k=0;k<380;k++){var px=90+r()*420,py=CY-90+r()*150;x.fillStyle='rgba(200,60,60,.55)';x.beginPath();x.arc(px,py,2.2,0,6.283);x.fill();x.fillStyle='rgba(150,20,30,.8)';x.fillRect(px-0.5,py-0.5,1,1)}}
   if(c.tarsus==='giant'){for(var gx=110;gx<500;gx+=30)for(var gy=CY-80;gy<CY+50;gy+=28){var ox=gx+(r()-0.5)*8,oy=gy+(r()-0.5)*8;x.fillStyle='rgba(225,160,150,.95)';x.strokeStyle='rgba(255,255,250,.8)';x.lineWidth=2;x.beginPath();for(var q=0;q<6;q++){var a=q/6*6.283+0.3;x.lineTo(ox+Math.cos(a)*14,oy+Math.sin(a)*12)}x.closePath();x.fill();x.stroke();x.fillStyle='rgba(170,50,50,.6)';x.beginPath();x.arc(ox,oy,2,0,6.283);x.fill()}
    x.strokeStyle='rgba(255,255,250,.9)';x.lineWidth=3;x.beginPath();x.moveTo(150,CY+30);x.bezierCurveTo(250,CY+60,330,CY-10,450,CY+40);x.stroke()}
   if(c.tarsus==='follicles'){for(var f=0;f<70;f++){var fx=95+r()*410,fy=CY-80+r()*140,fr=4+r()*4;var fg=x.createRadialGradient(fx-1,fy-1,1,fx,fy,fr);fg.addColorStop(0,'rgba(250,235,220,.95)');fg.addColorStop(1,'rgba(230,180,170,.4)');x.fillStyle=fg;x.beginPath();x.arc(fx,fy,fr,0,6.283);x.fill();x.strokeStyle='rgba(180,40,40,.5)';x.lineWidth=0.8;x.beginPath();x.arc(fx,fy,fr+1.5,0,6.283);x.stroke()}}
   x.restore();x.strokeStyle='#7a4a34';x.lineWidth=4;x.beginPath();x.moveTo(70,CY+60);x.bezierCurveTo(120,CY-120,480,CY-120,530,CY+60);x.stroke();
   x.strokeStyle='rgba(30,18,10,.9)';x.lineWidth=1.5;for(var lx=80;lx<520;lx+=8){x.beginPath();x.moveTo(lx,CY+62);x.lineTo(lx-2,CY+78);x.stroke()}
   x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('Upper lid everted: tarsal conjunctiva',12,H-12)}
  function frame(){var x=cv.x;x.clearRect(0,0,W,H);if(st.evert){evert(x);return}drawScene(x);if(st.mode==='beam')beam(x);if(st.mode==='cobalt')cobalt(x);if(st.mode==='retro')retro(x);
   if(st.phen&&st.c.inj){x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('10% phenylephrine applied 10 minutes ago',12,22)}}
  function btn(t,on,fn,cls){var b=el('button',{'class':'ss-b'+(cls?' '+cls:''),type:'button','aria-pressed':on?'true':'false'},t);b.onclick=fn;return b}
  function panel(){var c=st.c,cs=st.cs;pan.innerHTML='<div class="ss-case"><b>Case '+(st.i+1)+'.</b> '+cs.h+'</div>';
   var r1=el('div',{'class':'ss-row'});r1.appendChild(el('label',null,'Illumination'));
   [['diffuse','Diffuse'],['beam','Slit beam'],['cobalt','Cobalt blue + fluorescein'],['retro','Retroillumination']].forEach(function(m){r1.appendChild(btn(m[1],st.mode===m[0]&&!st.evert,function(){st.mode=m[0];st.evert=false;panel()}))});pan.appendChild(r1);
   var r2=el('div',{'class':'ss-row'});r2.appendChild(el('label',null,'Examine'));
   r2.appendChild(btn('Evert upper lid',st.evert,function(){st.evert=!st.evert;panel()}));
   r2.appendChild(btn('Dilate pupil',st.dil,function(){if(c.noDilate&&!st.dil){st.msg='Do not dilate: dilation can worsen angle closure.';panel();return}st.dil=!st.dil;st.msg='';panel()}));
   r2.appendChild(btn('Phenylephrine 10%',st.phen,function(){st.phen=!st.phen;panel()}));
   r2.appendChild(btn('Corneal sensation',false,function(){st.msg='Corneal sensation (cotton wisp): '+c.sens+'.';panel()}));
   r2.appendChild(btn('IOP',false,function(){st.msg='IOP (Goldmann applanation): '+c.iop+' mmHg.';panel()}));pan.appendChild(r2);
   if(st.msg)pan.appendChild(el('div',{'class':'ss-fb info'},st.msg));
   var s=cs.steps[st.si];pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:10px'},st.done?'Case complete':'Step '+(st.si+1)+' of '+cs.steps.length+': '+s.q));
   if(!st.done){var ob=el('div',{'class':'ss-opts'});pan.appendChild(ob);var fbx=el('div');pan.appendChild(fbx);var ord=[0,1,2,3].filter(function(k){return k!==s.a});ord.splice(1+((st.si*2+st.i)%3),0,s.a);
    ord.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){if(k===s.a){b.classList.add('ok');fbx.innerHTML='<div class="ss-fb ok"><b>Correct.</b> '+s.e+'</div>';var n=el('button',{'class':'ss-b pri',type:'button'},st.si+1<cs.steps.length?'Next step':'Finish');n.onclick=function(){if(st.si+1<cs.steps.length)st.si++;else st.done=true;panel()};fbx.appendChild(n);[].forEach.call(ob.children,function(x){x.disabled=true})}
      else{st.err++;b.classList.add('no');b.disabled=true;fbx.innerHTML='<div class="ss-fb no"><b>Not this.</b> '+((s.w&&s.w[k])||'Look again with each illumination, then choose again.')+'</div>'}};ob.appendChild(b)})}
   else{pan.appendChild(el('div',{'class':'ss-fb '+(st.err?'warn':'ok')},(st.err?st.err+' wrong choice'+(st.err>1?'s':'')+'. ':'No wrong choices. ')+'<b>Signs in this case:</b><ul style="margin:4px 0 0 18px">'+cs.find.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'));
    var rp=el('button',{'class':'ss-b pri',type:'button'},'Repeat this case');rp.onclick=function(){reset(st.i)};pan.appendChild(rp)}}
  var last=0;function loop(ts){var dt=last?Math.min(0.1,(ts-last)/1000):0;last=ts;st.t+=dt;
   st.cells.forEach(function(p){p.y+=(p.u<0.5?-1:1)*p.v*dt*0.25;if(p.y<-1)p.y+=2;if(p.y>1)p.y-=2});
   if(root.isConnected)frame();requestAnimationFrame(loop)}
  function move(e){var p=ptr(cv,e);st.bx=clamp(p.x,CX-LR-40,CX+LR+40);if(e.touches&&st.mode==='beam')e.preventDefault()}
  cv.c.addEventListener('mousemove',move);cv.c.addEventListener('touchmove',move,{passive:false});cv.c.addEventListener('touchstart',move,{passive:false});
  reset(0);requestAnimationFrame(loop)};
