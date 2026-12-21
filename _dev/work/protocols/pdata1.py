# Clinical protocols 1-9 (21 Dec 2026). Original text; third-party protocols used only as topic checklists.
from ph import ul, ol, chk, tbl, flag, note
P = []

# ---------------------------------------------------------------- 1 Allergic eye disease
P.append(dict(
 file='allergic-eye-disease-protocol.html', short='Allergic Eye Disease Protocol', hub='cornea', aud='POT', subs=['C', 'P'], uses=['F', 'H'],
 title='Allergic Eye Disease in Children: Clinical Protocol for SAC, PAC, VKC and AKC (Printable)',
 desc='A step-by-step clinic protocol for allergic eye disease in children in India: telling seasonal and perennial allergic conjunctivitis from VKC and AKC, grading, first-line drops, steroid pulses with pressure checks, cyclosporine and tacrolimus, shield ulcer, follow-up and a print-ready page.',
 meta=('Children and teenagers with itchy, red or watery eyes thought to be allergic', 'Eye OPD, paediatric OPD, school and camp screening', 'Ophthalmologist, optometrist, paediatrician, family'),
 key=[('Itch is the key symptom', 'no itch, think again: infection, blepharitis, dry eye or a foreign body.'),
      ('Sort the type first', 'mild seasonal or perennial allergy is treated with drops in primary care; VKC and AKC need an ophthalmologist because they threaten the cornea.'),
      ('Steroid drops are for short pulses only', 'every child on a steroid drop needs a pressure check at 2–4 weeks and a written stop date. Chemist refills of dexamethasone are a common cause of glaucoma in Indian children.'),
      ('Steroid-sparing drops are the long-term answer in VKC', 'cyclosporine 0.05–0.1% or tacrolimus 0.03–0.1% control most moderate and severe disease.'),
      ('Shield ulcer is urgent', 'a plaque ulcer under a giant papilla needs same-day or next-day ophthalmology review.')],
 lead='Allergic eye disease is one of the commonest reasons Indian children come to the eye OPD, and vernal keratoconjunctivitis (VKC) is far more frequent in hot, dry parts of India than in Europe. Most children have mild seasonal or perennial allergic conjunctivitis that settles with a dual-acting drop. A smaller group has VKC or atopic keratoconjunctivitis (AKC), where the cornea is at risk and treatment runs for years. The commonest harm we see is not from the allergy but from its treatment: steroid drops bought again and again without a pressure check. This protocol sorts the child into the right group at the first visit and gives a clear plan for each.',
 flags=('Refer the same or next day if', 'Reduced vision, a shield ulcer or a corneal plaque', 'Severe pain or photophobia that stops the child opening the eye', 'Raised pressure or a cupped disc in a child using steroid drops', 'A white corneal infiltrate (suspect infection) or a hazy cornea'),
 flow=[('start', 'Child with itchy, red, watery eyes'),
       ('do', 'History: itch, season, rubbing, atopy (asthma, eczema), drops used so far and where they were bought'),
       ('do', 'Examine: vision, lid eversion for papillae, limbus for Horner–Trantas dots, cornea with fluorescein, pressure if on steroids'),
       ('q', 'Giant papillae, limbal nodules or corneal involvement?'),
       ('br', [('No', [('do', 'Seasonal or perennial allergic conjunctivitis'), ('do', 'Cold compresses, avoid rubbing, dual-acting drop (olopatadine or ketotifen)'), ('ok', 'Review in 4–6 weeks or as needed; no steroid')]),
               ('Yes', [('do', 'VKC or AKC: grade it'), ('do', 'Dual-acting drop plus cyclosporine or tacrolimus'), ('q', 'Active flare or shield ulcer?'),
                        ('br', [('Flare', [('do', 'Short steroid pulse, pressure check in 2–4 weeks')]), ('Shield ulcer', [('urgent', 'Same-day ophthalmology: steroid plus antibiotic; debride plaque if not healing')])]),
                        ('ok', 'Long-term follow-up every 1–3 months in season')])])],
 secs=[
  ('types', 'Step 1: which type of allergic eye disease', tbl(['Type', 'Typical child', 'Signs', 'Risk to sight'], [
     ['Seasonal allergic conjunctivitis (SAC)', 'Any age; worse in spring or after rains', 'Mild redness, watering, small papillae, lid puffiness', 'None'],
     ['Perennial allergic conjunctivitis (PAC)', 'Dust-mite or pet allergy; year-round', 'As SAC, milder and longer', 'None'],
     ['Vernal keratoconjunctivitis (VKC)', 'Boys 4–14 years, hot climate, worse March to July', 'Giant cobblestone papillae on the upper lid (palpebral), limbal gelatinous nodules and Horner–Trantas dots (limbal), punctate keratitis, shield ulcer', 'Shield ulcer, scarring, keratoconus, steroid glaucoma and cataract'],
     ['Atopic keratoconjunctivitis (AKC)', 'Teenagers and adults with eczema', 'Thickened lids with eczema, lower-lid papillae, scarring of the conjunctiva, punctate keratitis', 'Corneal scarring and infection, keratoconus, cataract']]) +
   '<p>Also look for <strong>contact dermatitis</strong> from a drop (red, scaly lid skin that started after a new drop) and <strong>giant papillary conjunctivitis</strong> in contact-lens wearers. If there is a discharge without itch, think of infection or blepharokeratoconjunctivitis instead (see the <a href="blepharokeratoconjunctivitis-protocol.html">BKC protocol</a>).</p>'),
  ('grade', 'Step 2: grade VKC and AKC', tbl(['Grade', 'Findings', 'Plan'], [
     ['Mild', 'Itch and redness, small papillae, no corneal staining', 'Dual-acting drop; cold compresses'],
     ['Moderate', 'Papillae over 1 mm or limbal nodules, light punctate staining, symptoms most days', 'Add cyclosporine 0.05–0.1% four times a day, or tacrolimus 0.03% ointment at night'],
     ['Severe', 'Giant papillae, heavy punctate staining, symptoms disturb sleep or school', 'Steroid pulse plus steroid-sparing drop; see in 1–2 weeks'],
     ['Blinding', 'Shield ulcer, corneal plaque, falling vision', 'Urgent ophthalmology: see the shield ulcer step below']])),
  ('treat', 'Step 3: treatment', ul(
     '<strong>For every child:</strong> stop rubbing (it worsens papillae and can lead to keratoconus); cold compresses; wash the face and hair after outdoor play; dark glasses and a cap in summer; lubricant drops kept in the fridge.',
     '<strong>Dual-acting drops</strong> (antihistamine plus mast-cell stabiliser): olopatadine 0.1% twice a day or 0.2% once a day, ketotifen 0.025% twice a day, or bepotastine. They can be used for months. Plain mast-cell stabilisers take about two weeks to work.',
     '<strong>Steroid pulse for flares:</strong> loteprednol 0.5% or fluorometholone 0.1% four times a day for 5–7 days, then taper over 1–2 weeks. Prednisolone acetate 1% only for severe flares and only under an ophthalmologist. Write the stop date on the prescription and do not allow repeat refills. Use the <a href="steroid-eye-drop-taper-schedule-maker.html">steroid taper maker</a> to print the plan.',
     '<strong>Steroid-sparing drops:</strong> cyclosporine 0.05% or 0.1% (including the cationic 0.1% emulsion) four times a day; tacrolimus 0.03% or 0.1% ointment once or twice a day, or tacrolimus 0.1% suspension. They sting at first; warn the family. Continue through the season and taper rather than stop.',
     '<strong>Oral antihistamines</strong> help itch elsewhere (nose, skin) but dry the eyes; use for sleep only when needed. Ask the paediatrician to manage asthma and eczema.',
     '<strong>Supratarsal steroid injection</strong> (triamcinolone or dexamethasone above the upper tarsus) is a reserve option for giant papillae with a shield ulcer that will not settle; it carries the same pressure risk.')),
  ('shield', 'Step 4: shield ulcer and corneal plaque', ol(
     'See the child the same day. Record vision and the size of the ulcer.',
     'Start a steroid drop (prednisolone acetate 1% or loteprednol 0.5%) four to six times a day together with a preservative-free antibiotic (moxifloxacin) four times a day.',
     'Add cyclosporine or tacrolimus to control the papillae that cause the ulcer.',
     'If the ulcer has a raised plaque and does not start to heal in 1–2 weeks, remove the plaque by superficial keratectomy under the microscope, with or without an amniotic membrane graft or a bandage contact lens.',
     'Review every 3–7 days until healed. Check the pressure at every visit while on steroids.')),
  ('follow', 'Step 5: follow-up and safety checks', tbl(['Situation', 'When to review', 'What to check'], [
     ['SAC or PAC on dual-acting drops', '4–6 weeks, then as needed', 'Symptoms, drop use'],
     ['VKC or AKC on steroid-sparing drops', 'Every 1–3 months in season; every 3–6 months out of season', 'Vision, papillae, cornea, pressure, refraction and topography for keratoconus'],
     ['Any steroid drop', '2–4 weeks after starting, then monthly while used', 'Pressure, disc, lens'],
     ['Shield ulcer', 'Every 3–7 days', 'Epithelial healing, infection, pressure']]) +
   '<p>Measure refraction and look for keratoconus (corneal topography if available) at least once a year in VKC and AKC, because rubbing and chronic inflammation make keratoconus more likely.</p>'),
  ('counsel', 'What to tell the family', ul(
     'VKC usually burns out after puberty. The aim is to keep the cornea and the optic nerve safe until then.',
     'Steroid drops are powerful and safe for short courses only. Using them for months without checks can cause glaucoma and cataract without any pain.',
     'Never buy the same drop again from the chemist without the doctor seeing the child.',
     'Rubbing the eyes makes the disease worse and can damage the shape of the cornea.'))],
 docs=['Type (SAC, PAC, VKC palpebral, limbal or mixed, AKC) and grade', 'Vision in each eye', 'Corneal staining, shield ulcer or plaque', 'Pressure and disc if any steroid is used', 'Steroid name, dose and stop date', 'Next review date and who checks the pressure'],
 sources=['Leonardi A, Silva D, Perez Formigo D et al. Management of ocular allergy. Allergy 2019;74:1611-30', 'Bremond-Gignac D, Doan S, Amrane M et al. Twelve-month results of cyclosporine A cationic emulsion in severe vernal keratoconjunctivitis (VEKTIS). Am J Ophthalmol 2020;212:116-26', 'Bonini S, Bonini S, Lambiase A et al. Vernal keratoconjunctivitis revisited: a case series of 195 patients with long-term followup. Ophthalmology 2000;107:1157-63', 'Saboo US, Jain M, Reddy JC, Sangwan VS. Demographic and clinical profile of vernal keratoconjunctivitis at a tertiary eye care centre in India. Indian J Ophthalmol 2013;61:486-9'],
 topic='<a href="allergic-conjunctivitis-vkc.html">Allergic conjunctivitis and VKC</a>',
 related=[('allergic-conjunctivitis-vkc.html', 'Allergic conjunctivitis and VKC'), ('steroid-induced-glaucoma.html', 'Steroid-induced glaucoma'), ('steroid-eye-drop-taper-schedule-maker.html', 'Steroid taper schedule maker'), ('blepharokeratoconjunctivitis-protocol.html', 'Blepharokeratoconjunctivitis protocol')]))

# ---------------------------------------------------------------- 2 Chalazion
P.append(dict(
 file='chalazion-protocol.html', short='Chalazion Protocol', hub='oculo', aud='POT', subs=['O', 'P'], uses=['F', 'S'],
 title='Chalazion in Children and Adults: Clinical Protocol from Warm Compresses to Incision and Curettage (Printable)',
 desc='A clinic protocol for chalazion: history and examination, when a lump needs a biopsy, warm compresses and lid hygiene, when to drain, incision and curettage under local or general anaesthesia, steroid injection in darker skin, recurrent chalazion and amblyopia risk in children, with a print-ready page.',
 meta=('Children and adults with a lid lump thought to be a chalazion', 'Eye OPD and minor OT', 'Ophthalmologist, OT nurse, anaesthetist for young children'),
 key=[('Most chalazia settle without surgery', 'about half resolve with warm compresses and lid hygiene within 1–2 months.'),
      ('Drain when it lasts, grows or affects sight', 'over 4–8 weeks of compresses, a large lump, cosmetic concern or new astigmatism in a child.'),
      ('Children: check the refraction', 'a big upper-lid chalazion can induce 1 D or more of astigmatism and cause amblyopia.'),
      ('Recurrence at the same place in an adult needs a biopsy', 'sebaceous gland carcinoma is commoner in India and Asia than in the West and can look exactly like a chalazion.'),
      ('Treat the cause', 'recurrent or multiple chalazia mean meibomian gland disease, rosacea or Demodex; treat the lid margin as well as the lump.')],
 lead='A chalazion is a blocked meibomian gland whose oily secretion leaks into the tarsus and causes a firm, painless lump with lipogranulomatous inflammation. It is not an infection, so oral antibiotics alone do not shrink it. The protocol below separates the lump that can wait from the lump that needs drainage and the rare lump that needs a biopsy, and gives a plan for children, in whom the risk is to vision rather than to looks.',
 flags=('Do not assume it is a chalazion if', 'It recurs in the same place after drainage, especially in a patient over 40', 'Lashes are lost over it, the lid margin is distorted or ulcerated, or it bleeds', 'There is a yellow, thickened lid margin or a one-sided chronic "blepharitis"', 'The whole lid is red, hot and swollen with fever (preseptal cellulitis: see the <a href="orbital-preseptal-cellulitis-protocol.html">cellulitis protocol</a>)'),
 flow=[('start', 'Firm, painless lid lump'),
       ('do', 'History: duration, number, recurrence, previous drainage, rosacea, acne or blepharitis'),
       ('do', 'Examine: size, lid margin, lashes, both lids everted; in children, vision and cycloplegic refraction'),
       ('q', 'Any suspicious feature (recurrent same site, lash loss, ulcer, age over 40 with atypical look)?'),
       ('br', [('Yes', [('urgent', 'Excision or incision biopsy with histology; refer to oculoplasty')]),
               ('No', [('do', 'Warm compresses 5–10 minutes twice a day, lid massage and lid hygiene'), ('do', 'Treat lid margin disease (see BKC protocol)'), ('q', 'Settled at 4–8 weeks?'),
                       ('br', [('Yes', [('ok', 'Continue lid hygiene; review only if it returns')]), ('No', [('do', 'Incision and curettage; local anaesthesia in adults, short general anaesthesia in young children'), ('ok', 'Antibiotic–steroid ointment for 5–7 days; review in 2–4 weeks')])])])])],
 secs=[
  ('assess', 'Step 1: assessment', chk(
     'Number and site of lumps, both eyes; evert both upper and lower lids.',
     'Lid margin: capped meibomian glands, telangiectasia, scurf or cylindrical collarettes (Demodex).',
     'Skin: rosacea, acne, seborrhoeic dermatitis.',
     'Children: visual acuity and cycloplegic refraction in both eyes. Astigmatism of 1 D or more in the affected eye, or 1 D more than the fellow eye, is an indication to drain sooner.',
     'Adults over 40 or any recurrence: note features that point to a tumour (see the red box).')),
  ('cons', 'Step 2: conservative treatment (first 4–8 weeks)', ul(
     '<strong>Warm compresses</strong> with a clean cloth dipped in warm (not hot) water, or a heated eye mask, for 5–10 minutes twice a day, followed by gentle massage towards the lid margin.',
     '<strong>Lid hygiene</strong> once or twice a day with diluted baby shampoo or a commercial lid cleanser.',
     '<strong>Inflamed or tender lump:</strong> a short course of antibiotic–steroid ointment (for example tobramycin–dexamethasone, or fluorometholone drops in children) twice a day for 7–10 days can reduce inflammation. Avoid long steroid use.',
     '<strong>Recurrent or multiple chalazia:</strong> oral azithromycin (adults 500 mg on day 1 then 250 mg for 4 days, repeated monthly for 2–3 months), or doxycycline 40–100 mg daily for 6–12 weeks in adults and children over 8 years. In younger children use oral erythromycin or azithromycin (see the <a href="blepharokeratoconjunctivitis-protocol.html">BKC protocol</a> for doses).')),
  ('surg', 'Step 3: incision and curettage', ol(
     'Consent: explain bruising, recurrence (about 1 in 10), a small notch, and that the lump may take 2–3 weeks to flatten.',
     'Adults and older children: local infiltration (2% lidocaine with adrenaline) through the skin near the lump; young children usually need a short general anaesthetic.',
     'Apply a chalazion clamp, evert the lid and make a vertical incision on the conjunctival side, at right angles to the lid margin, staying 2–3 mm from the margin.',
     'Curette out the gelatinous contents and excise the cyst wall if it is thick. Send tissue for histology if there is any doubt, and always if it is a recurrence.',
     'Pressure for 5 minutes, antibiotic ointment, a pad for 1–2 hours. Antibiotic–steroid ointment twice a day for 5–7 days.',
     'A pointing lump on the skin side can be drained through a small horizontal skin incision along the lid crease lines.')),
  ('inject', 'Steroid injection: when and when not', ul(
     'Intralesional triamcinolone acetonide (10–40 mg/mL, 0.1–0.2 mL) is an alternative to surgery for a small chalazion near the lacrimal punctum or in a patient who does not want an incision.',
     '<strong>In Indian and other darker skin it can leave a pale (depigmented) patch</strong>; inject from the conjunctival side and use the lower concentration. Avoid it in young children who will not keep still.',
     'Do not inject a lump that might be a tumour.')),
  ('follow', 'Step 4: follow-up', tbl(['Situation', 'Review'], [
     ['Conservative treatment', '4–8 weeks'],
     ['After incision and curettage', '2–4 weeks; earlier if pain, fever or spreading redness'],
     ['Child with induced astigmatism', 'Refraction 4–6 weeks after the lump settles; glasses or patching if amblyopia'],
     ['Biopsy taken', 'Histology result discussed within 2 weeks; sebaceous carcinoma goes to oculoplasty and oncology']])),
  ('counsel', 'What to tell the patient or family', ul(
     'A chalazion is a blocked oil gland, not an infection or cancer in almost every case.',
     'Warm compresses work only if done every day for several weeks.',
     'Children who get repeated chalazia usually have oily, blocked lid glands; daily lid cleaning prevents new ones.'))],
 docs=['Site, size and number of lumps; lid margin findings', 'Children: vision and refraction in both eyes', 'Suspicious features present or absent', 'Plan: compresses, drainage or biopsy', 'Histology sent (yes or no) and result date'],
 sources=['Arbabi EM, Kelly RJ, Carrim ZI. Chalazion. BMJ 2010;341:c4044', 'Goawalla A, Lee V. A prospective randomised treatment study comparing three treatment options for chalazia: triamcinolone acetonide injections, incision and curettage and treatment with hot compresses. Clin Exp Ophthalmol 2007;35:706-12', 'Kaliki S, Ayyar A, Dave TV et al. Sebaceous gland carcinoma of the eyelid: clinicopathological features and outcome in Asian Indians. Eye 2015;29:958-63'],
 topic='<a href="chalazion.html">Chalazion</a>',
 related=[('chalazion.html', 'Chalazion'), ('eyelid-tumours.html', 'Eyelid tumours'), ('demodex-blepharitis.html', 'Demodex blepharitis'), ('blepharokeratoconjunctivitis-protocol.html', 'Blepharokeratoconjunctivitis protocol')]))

# ---------------------------------------------------------------- 3 BKC
P.append(dict(
 file='blepharokeratoconjunctivitis-protocol.html', short='Blepharokeratoconjunctivitis Protocol', hub='cornea', aud='POT', subs=['C', 'P'], uses=['F', 'H'],
 title='Blepharokeratoconjunctivitis (BKC) in Children: Clinical Protocol with Lid Hygiene, Antibiotic Doses and Steroid Safety (Printable)',
 desc='A clinic protocol for paediatric blepharokeratoconjunctivitis: recognising it behind recurrent styes, red eyes and phlyctens, grading corneal involvement, lid hygiene, oral azithromycin, erythromycin and doxycycline doses by age, low-strength steroids with pressure checks, amblyopia follow-up and a print-ready page.',
 meta=('Children (and young adults) with chronic lid margin disease and a red or irritable eye', 'Eye OPD', 'Ophthalmologist, optometrist, paediatrician'),
 key=[('BKC is often missed', 'it hides behind "recurrent conjunctivitis", repeated styes or chalazia, photophobia and a child who rubs the eyes.'),
      ('Look at the lid margin and the cornea together', 'meibomian gland plugging and telangiectasia with phlyctens, marginal infiltrates or inferior punctate staining clinch it.'),
      ('Treat in layers', 'lid hygiene for all, oral antibiotics for moderate disease, and low-strength steroid drops for active corneal disease.'),
      ('No tetracyclines under 8 years', 'use azithromycin or erythromycin in young children.'),
      ('Vision can be lost', 'corneal scarring and vascularisation cause astigmatism and amblyopia; check the refraction.')],
 lead='Blepharokeratoconjunctivitis (BKC) is chronic inflammation of the lid margin (blepharitis and meibomian gland disease) that spills over onto the conjunctiva and cornea. In children it is under-diagnosed, especially in South Asian children, in whom it tends to be more severe. The child may have been treated for months with antibiotic drops for "conjunctivitis". The key is to look at the lid margin, stain the cornea, and treat both. This protocol is for the eye OPD; children with corneal scarring or vascularisation should be followed by an ophthalmologist.',
 flags=('See the same or next day if', 'A corneal infiltrate with an epithelial defect (rule out infective keratitis: scrape if needed)', 'Corneal thinning or perforation', 'Severe photophobia with falling vision'),
 flow=[('start', 'Child with red, irritable eyes, styes or chalazia'),
       ('do', 'Examine lid margin: plugged glands, telangiectasia, scurf, lash loss; evert lids'),
       ('do', 'Stain the cornea: punctate keratitis, phlyctens, marginal infiltrates, vessels, scars'),
       ('q', 'Is the cornea involved?'),
       ('br', [('No (blepharitis only)', [('do', 'Warm compresses and lid hygiene twice a day'), ('ok', 'Review in 6–8 weeks')]),
               ('Yes', [('do', 'Lid hygiene plus oral azithromycin or erythromycin (doxycycline if 8 years or older)'), ('q', 'Active infiltrates, phlyctens or vessels?'),
                        ('br', [('Yes', [('do', 'Low-strength steroid drop (fluorometholone or loteprednol), taper; pressure check at 2–4 weeks')]), ('No', [('do', 'Lubricants; continue lids and antibiotic')])]),
                        ('ok', 'Review every 2–6 weeks until quiet; refraction for amblyopia')])])],
 secs=[
  ('signs', 'Step 1: signs to look for', tbl(['Where', 'Signs'], [
     ['Lid margin', 'Plugged or capped meibomian glands, thick or toothpaste-like secretion, telangiectasia, scurf or collarettes, lash loss, recurrent styes and chalazia'],
     ['Conjunctiva', 'Redness, papillae, phlyctens (small white-pink nodules) at or near the limbus'],
     ['Cornea', 'Inferior punctate staining, marginal infiltrates with a clear zone, phlyctens on the cornea, superficial vessels, scars, rarely thinning'],
     ['Skin', 'Facial rosacea, acne or eczema in the child or a parent']]) +
   '<p>Differential diagnosis: allergic eye disease (itch, papillae: see the <a href="allergic-eye-disease-protocol.html">allergic eye disease protocol</a>), herpes simplex keratitis (one-sided, dendrite, reduced sensation), adenoviral conjunctivitis (acute, follicles, contacts with the same illness) and tuberculosis-related phlyctens (ask about cough and contacts in India).</p>'),
  ('treat', 'Step 2: treatment by layer', ul(
     '<strong>Lid hygiene for every child:</strong> warm compresses for 5 minutes then lid massage and cleaning with diluted baby shampoo or a lid wipe, twice a day for at least 2–3 months, then once a day as maintenance.',
     '<strong>Topical antibiotic ointment</strong> to the lid margin at night for 4–6 weeks (azithromycin 1% drops twice a day for 2 days then once a day for up to 4 weeks, or erythromycin or chloramphenicol ointment).',
     '<strong>Oral antibiotics</strong> for moderate or severe disease, recurrent chalazia or any corneal involvement (see dose table).',
     '<strong>Steroid drops for active corneal disease:</strong> fluorometholone 0.1% or loteprednol 0.5% four times a day for 1 week, then taper over 4–8 weeks to the lowest dose that keeps the cornea quiet. Pressure check within 2–4 weeks and regularly after. Some children need a very low maintenance dose for months.',
     '<strong>Lubricants</strong> (preservative-free) for punctate staining.',
     '<strong>Demodex</strong> (cylindrical collarettes): tea tree oil lid wipes in older children, or lotilaner where available.')),
  ('doses', 'Oral antibiotic doses', tbl(['Drug', 'Age', 'Dose and length'], [
     ['Azithromycin', 'Any age', '10 mg/kg once a day for 3 days, repeated every week or every 2 weeks for 3 cycles (one common regimen); or 5 mg/kg once a day for 4–6 weeks'],
     ['Erythromycin (ethylsuccinate)', 'Any age', '30–50 mg/kg/day in 2–4 divided doses for 4–6 weeks, then reduce'],
     ['Doxycycline', '8 years and older only', '2 mg/kg/day (maximum 100 mg) once a day for 6–12 weeks; take with water, sitting up, and avoid strong sunlight']]) +
   note('Doses differ between published regimens; these are typical ranges. Check with the child\'s paediatrician for liver disease, heart rhythm problems (azithromycin, erythromycin) and drug interactions.')),
  ('follow', 'Step 3: follow-up', tbl(['Stage', 'Review'], [
     ['Lid disease only', '6–8 weeks'],
     ['Corneal involvement, starting treatment', '1–2 weeks, then every 2–6 weeks'],
     ['On steroid drops', 'Pressure at 2–4 weeks and every visit'],
     ['Quiet, on maintenance', 'Every 3–6 months; refraction yearly or earlier if vision drops']]) +
   '<p>Corneal scars and vessels can cause astigmatism and amblyopia. Do a cycloplegic refraction once the eye is quiet and patch or prescribe glasses as needed (see <a href="patching-for-amblyopia.html">patching for amblyopia</a>).</p>'),
  ('counsel', 'What to tell the family', ul(
     'BKC is a long-term condition of the oil glands of the lids; it comes and goes but can be controlled.',
     'Daily lid cleaning is the most important treatment and must continue after the eye feels better.',
     'Steroid drops are used for short periods with pressure checks; do not buy them again without the doctor.'))],
 docs=['Lid margin findings and corneal involvement (map of infiltrates, vessels, scars)', 'Vision in each eye; refraction when quiet', 'Oral antibiotic, dose by weight and length', 'Steroid drop, taper and date of pressure check', 'Next review date'],
 sources=['Viswalingam M, Rauz S, Morlet N, Dart JKG. Blepharokeratoconjunctivitis in children: diagnosis and treatment. Br J Ophthalmol 2005;89:400-3', 'O\'Gallagher M, Banteka M, Bunce C et al. Systemic treatment for blepharokeratoconjunctivitis in children. Cochrane Database Syst Rev 2016;(5):CD011750', 'Hammersmith KM, Cohen EJ, Blake TD et al. Blepharokeratoconjunctivitis in children. Arch Ophthalmol 2005;123:1667-70', 'Jones SM, Weinstein JM, Cumberland P et al. Visual outcome and corneal changes in children with chronic blepharokeratoconjunctivitis. Ophthalmology 2007;114:2271-80'],
 topic='<a href="demodex-blepharitis.html">Demodex blepharitis</a> and <a href="chalazion.html">chalazion</a>',
 related=[('demodex-blepharitis.html', 'Demodex blepharitis'), ('chalazion-protocol.html', 'Chalazion protocol'), ('allergic-eye-disease-protocol.html', 'Allergic eye disease protocol'), ('patching-for-amblyopia.html', 'Patching for amblyopia')]))

# ---------------------------------------------------------------- 4 Infantile haemangioma
P.append(dict(
 file='periocular-infantile-haemangioma-protocol.html', short='Periocular Infantile Haemangioma Protocol', hub='oculo', aud='PO', subs=['O', 'P'], uses=['F', 'H'],
 title='Periocular Infantile (Capillary) Haemangioma: Clinical Protocol for Amblyopia Risk, Propranolol and PHACE (Printable)',
 desc='A clinic protocol for infantile haemangioma around the eye: when it threatens vision (occlusion, astigmatism, globe displacement), urgent referral by about one month of age, cycloplegic refraction, propranolol dosing and monitoring with the paediatrician, timolol for small lesions, PHACE work-up and a print-ready page.',
 meta=('Babies with a haemangioma on or around the eyelids or orbit', 'Eye OPD with paediatrics and dermatology', 'Paediatric ophthalmologist, paediatrician, dermatologist, family'),
 key=[('The danger is amblyopia, not looks', 'a lid haemangioma can block the pupil or press on the cornea and induce astigmatism within weeks.'),
      ('Act early', 'most growth happens in the first 3–5 months. A baby with a periocular haemangioma should be seen by about 1 month of age.'),
      ('Refract every baby', 'cycloplegic refraction at the first visit; astigmatism of 1 D or more, or a difference between the eyes, needs treatment.'),
      ('Propranolol is first line', 'oral propranolol 1 mg/kg/day rising to 2–3 mg/kg/day in two doses with feeds, for at least 6 months.'),
      ('Large segmental facial lesion: think PHACE', 'MRI and MRA of the head and neck, heart echo and an eye examination.')],
 lead='Infantile haemangioma (also called capillary or strawberry haemangioma) is the commonest tumour of infancy. It is usually small at birth, grows quickly for the first few months, then slowly shrinks over years. Around the eye, a haemangioma that would be harmless elsewhere can cause amblyopia by covering the pupil (deprivation), by pressing on the globe (astigmatism and anisometropia), or by pushing the eye (strabismus). Since 2008, oral propranolol has changed treatment: it is effective and, when started with the right checks, safe. This protocol is written for the joint eye and paediatric clinic.',
 flags=('Urgent (within days)', 'The haemangioma covers or nearly covers the pupil', 'Proptosis, globe displacement or restricted eye movements (orbital component)', 'Ulceration or bleeding', 'A large segmental haemangioma on the face (possible PHACE), or haemangioma on the "beard" area (airway involvement)'),
 flow=[('start', 'Baby with a haemangioma on or around the lids'),
       ('do', 'Measure and photograph; examine pupil cover, eye position, movements, red reflex'),
       ('do', 'Cycloplegic refraction both eyes (retinoscopy)'),
       ('q', 'Threat to vision? Pupil cover, astigmatism 1 D or more or anisometropia, globe displacement'),
       ('br', [('No', [('do', 'Watch; photographs and refraction every 4–6 weeks while growing'), ('info', 'Small superficial lesion: timolol 0.5% gel can be used'), ('ok', 'Review until growth stops')]),
               ('Yes', [('do', 'Paediatric check: heart rate, BP, heart, sugar, weight; ECG if needed'), ('do', 'Start propranolol 1 mg/kg/day, increase to 2–3 mg/kg/day in 2 doses with feeds'), ('do', 'Treat amblyopia: glasses and patching'), ('ok', 'Review monthly; continue at least 6 months, usually to about 12 months of age')])]),
       ('q', 'Large segmental facial haemangioma?'),
       ('br', [('Yes', [('urgent', 'PHACE work-up before propranolol: MRI and MRA head and neck, echo')]), ('No', [('ok', 'Routine pathway')])])],
 secs=[
  ('assess', 'Step 1: assessment at the first visit', chk(
     'Age, prematurity, birth weight and current weight; when the lesion appeared and how fast it is growing.',
     'Site (upper lid, lower lid, orbit), size in millimetres, superficial (bright red), deep (bluish, under the skin) or mixed; take a dated photograph.',
     'Does the lid cover the pupil in normal gaze? Check the red reflex and fixation in each eye.',
     'Cycloplegic retinoscopy in both eyes (cyclopentolate 0.5% in infants under 1 year, or tropicamide).',
     'Eye position (strabismus), proptosis, globe displacement, movements.',
     'Other haemangiomas: five or more skin lesions suggest liver haemangiomas (ultrasound abdomen).',
     'Deep or orbital lesion, or doubt about the diagnosis: ultrasound with Doppler or MRI. Rhabdomyosarcoma and other orbital tumours can mimic a deep haemangioma.')),
  ('when', 'Step 2: who needs treatment', tbl(['Finding', 'Treatment needed?'], [
     ['Covers the pupil, even partly in a young infant', 'Yes, urgently'],
     ['Astigmatism 1 D or more, or anisometropia 1 D or more', 'Yes'],
     ['Strabismus or globe displacement', 'Yes'],
     ['Ulcerated, bleeding or rapidly growing', 'Yes'],
     ['Small, flat, superficial, no refractive effect', 'Usually watch, or timolol gel']])),
  ('prop', 'Step 3: propranolol (with the paediatrician)', ul(
     '<strong>Before starting:</strong> heart rate, blood pressure, heart examination; ECG if the heart rate is slow, there is a murmur, or a family history of heart block. Babies under 5 weeks corrected age, preterm babies or those under 2 kg often start in hospital.',
     '<strong>Dose:</strong> start at 1 mg/kg/day in two divided doses (or three), increase over 1–2 weeks to 2–3 mg/kg/day. Recheck heart rate and blood pressure 1–2 hours after the first dose and after each increase.',
     '<strong>Give with or just after a feed</strong> to prevent low blood sugar. Stop the dose if the baby is not feeding, vomiting or unwell (bronchiolitis, wheeze), and restart when well.',
     '<strong>Side effects to explain:</strong> low sugar (sweating, floppiness, fits), cold hands and feet, disturbed sleep, wheeze, slow heart rate.',
     '<strong>Length:</strong> at least 6 months, often until 12 months of age. About 1 in 10 regrow when it is stopped; taper over 2–4 weeks and review.',
     '<strong>Contraindications:</strong> heart block, low heart rate or blood pressure, asthma or active wheeze, low blood sugar, untreated PHACE with narrowed brain arteries.')),
  ('other', 'Other treatments', ul(
     '<strong>Timolol 0.5% gel or drops,</strong> one drop rubbed on twice a day, for small, thin, superficial lesions. Avoid on large or ulcerated areas and in preterm babies.',
     '<strong>Intralesional steroid</strong> was used before propranolol; it is now rarely needed because of the risk of retinal artery blockage and fat loss.',
     '<strong>Surgery</strong> for a well-defined lesion causing amblyopia that does not respond, for residual fibrofatty tissue after involution, or for lid reconstruction later.',
     '<strong>Amblyopia treatment</strong> runs alongside: full cycloplegic glasses correction and patching of the better eye as needed (see <a href="patching-for-amblyopia.html">patching for amblyopia</a>).')),
  ('phace', 'PHACE syndrome', '<p>PHACE stands for Posterior fossa brain malformations, Haemangioma (large, segmental, facial), Arterial anomalies of the head and neck, Cardiac defects (especially coarctation of the aorta) and Eye anomalies. Any segmental haemangioma larger than about 5 cm on the face or scalp needs MRI and MRA of the brain and neck, an echocardiogram and a full eye examination before propranolol, because narrowed brain arteries raise the stroke risk on beta-blockers.</p>'),
  ('follow', 'Step 4: follow-up', tbl(['Phase', 'Review', 'Check'], [
     ['Growing (first 5–6 months)', 'Every 2–4 weeks', 'Photo, size, pupil cover, refraction every 4–6 weeks'],
     ['On propranolol', 'Monthly', 'Weight (adjust dose), heart rate, feeding, side effects, refraction'],
     ['Stopping propranolol', '2–4 weeks after stopping', 'Regrowth'],
     ['Involution phase', 'Every 3–6 months until age 5–6', 'Refraction, amblyopia, strabismus']])),
  ('counsel', 'What to tell the family', ul(
     'Most haemangiomas shrink by themselves over several years, but around the eye we treat early to protect the eyesight.',
     'Give propranolol only after a feed, and skip the dose if the baby is not eating or is unwell with a chest infection.',
     'Glasses and patching may be needed even after the lump shrinks.'))],
 docs=['Size, site, type and dated photograph', 'Pupil cover, red reflex, fixation', 'Cycloplegic refraction in both eyes', 'Weight, heart rate and BP before and after propranolol doses', 'Propranolol dose in mg and mg/kg/day; planned length', 'PHACE assessment if segmental'],
 sources=['Krowchuk DP, Frieden IJ, Mancini AJ et al. Clinical practice guideline for the management of infantile haemangiomas. Pediatrics 2019;143:e20183475', 'Léauté-Labrèze C, Hoeger P, Mazereeuw-Hautier J et al. A randomised, controlled trial of oral propranolol in infantile haemangioma. N Engl J Med 2015;372:735-46', 'Garzon MC, Epstein LG, Heyer GL et al. PHACE syndrome: consensus-derived diagnosis and care recommendations. J Pediatr 2016;178:24-33', 'Schwartz SR, Blei F, Ceisler E et al. Risk factors for amblyopia in children with capillary haemangiomas of the eyelids and orbit. J AAPOS 2006;10:262-8'],
 topic='<a href="orbital-tumours-adults-children.html">orbital tumours in adults and children</a>',
 related=[('orbital-tumours-adults-children.html', 'Orbital tumours in adults and children'), ('amblyopia.html', 'Amblyopia'), ('cycloplegic-refraction-children.html', 'Cycloplegic refraction in children'), ('patching-for-amblyopia.html', 'Patching for amblyopia')]))

# ---------------------------------------------------------------- 5 Chemical injury
P.append(dict(
 file='chemical-eye-injury-protocol.html', short='Chemical Eye Injury Protocol', hub='cornea', aud='POT', subs=['T', 'C'], uses=['F', 'E'],
 title='Chemical Eye Injury: Emergency Protocol for Irrigation, Dua Grading, Medical Treatment and Amniotic Membrane (Printable)',
 desc='An emergency protocol for acid and alkali eye injury in India (lime or chuna, cement, toilet cleaners, Holi colours, battery acid): immediate irrigation to a neutral pH, sweeping the fornices, Roper-Hall and Dua grading, steroids, vitamin C, doxycycline, pressure control, amniotic membrane timing, follow-up and a print-ready page.',
 meta=('Any patient with a chemical splash in the eye, adult or child', 'Emergency department, eye casualty, eye OPD, phone advice', 'Triage nurse, emergency doctor, ophthalmologist, cornea surgeon'),
 key=[('Irrigate first, ask later', 'start washing before taking a history, vision or pH. Tap water is better than waiting for saline.'),
      ('Wash to a neutral pH', 'at least 1–2 litres or 20–30 minutes, then check pH after 5 minutes; continue until pH is 7.0–7.5.'),
      ('Sweep the fornices', 'lime (chuna) and cement leave particles that keep burning; evert the upper lid twice and remove every particle.'),
      ('Grade by limbal ischaemia', 'the Dua grade (clock hours of limbus and percentage of conjunctiva) predicts outcome and guides treatment.'),
      ('Medical treatment in the first week decides the future', 'intensive steroid, vitamin C, doxycycline, cycloplegic, antibiotic and pressure control; amniotic membrane for grade III and above.')],
 lead='Chemical injuries are true eye emergencies, and in India we see a particular pattern: lime (calcium hydroxide, "chuna") from paan and whitewash, wet cement on building sites, toilet and drain cleaners (strong acids and alkalis), battery acid, firecrackers and Holi colours. Alkalis penetrate the eye quickly and destroy the limbal stem cells; acids coagulate the surface but can also cause deep damage. The single most important act is immediate, copious irrigation. This protocol starts at the first phone call and runs to the long-term clinic.',
 flags=('Treat as grade III or worse until proven otherwise if', 'Alkali, lime or cement with a white, blanched limbus or conjunctiva', 'A hazy cornea that hides iris detail', 'Raised pressure or a hard eye', 'The injury involves both eyes or the lids are burned'),
 flow=[('start', 'Chemical splash in the eye'),
       ('urgent', 'Phone or triage: wash now with clean tap water for 20–30 minutes; come to hospital while washing'),
       ('do', 'At the hospital: topical anaesthetic, lid speculum or Morgan lens, 1–2 L normal saline or Ringer lactate'),
       ('do', 'Evert upper lid (double eversion), sweep fornices with a wet cotton bud, remove particles'),
       ('q', 'pH 5 minutes after stopping: 7.0–7.5?'),
       ('br', [('No', [('urgent', 'Continue irrigation; recheck pH every 30 minutes until neutral')]),
               ('Yes', [('do', 'Vision, pressure, fluorescein, map limbal and conjunctival ischaemia; grade (Dua)')])]),
       ('q', 'Grade?'),
       ('br', [('I (no limbal ischaemia)', [('ok', 'Antibiotic, lubricants, short steroid; review in 1–3 days')]),
               ('II–III', [('do', 'Full medical treatment (steroid hourly, vitamin C, doxycycline, cycloplegic, pressure)'), ('urgent', 'Amniotic membrane in the first week for grade III; review daily')]),
               ('IV–VI', [('urgent', 'Admit; cornea specialist; amniotic membrane, glass-rod symblepharon care; plan stem-cell surgery later')])])],
 secs=[
  ('first', 'Step 1: first aid and irrigation', ol(
     '<strong>By phone:</strong> tell the patient or family to hold the eye open under a running tap, or pour clean water from a jug or bottle, for 20–30 minutes, then come to hospital. Remove contact lenses. Do not try to neutralise with milk, ghee, oil or other chemicals.',
     '<strong>At triage:</strong> chemical injury goes ahead of everyone. Instil a topical anaesthetic (proparacaine) and start irrigation before taking a history or checking vision.',
     '<strong>Fluid:</strong> normal saline or Ringer lactate through an IV set, at least 1–2 litres per eye. A lid speculum or irrigating lens helps; in a child, wrap in a sheet and use a speculum.',
     '<strong>Particles:</strong> double-evert the upper lid with a Desmarres retractor, sweep the upper and lower fornices with a moistened cotton bud and forceps. Lime and cement particles hide in the upper fornix. EDTA 0.01 M drops may help dissolve lime particles, but do not delay irrigation to find them.',
     '<strong>pH:</strong> wait 5 minutes after stopping and test the lower fornix with litmus or a urine dipstick. Normal is 7.0–7.5. If not neutral, keep irrigating. Recheck after 30 minutes because hidden particles can make it rise again.')),
  ('grade', 'Step 2: grading (Dua classification)', tbl(['Dua grade', 'Limbal involvement (clock hours)', 'Conjunctival involvement', 'Outlook'], [
     ['I', '0', '0%', 'Very good'],
     ['II', '3 or less', '30% or less', 'Good'],
     ['III', 'Over 3 up to 6', 'Over 30% up to 50%', 'Good to guarded'],
     ['IV', 'Over 6 up to 9', 'Over 50% up to 75%', 'Guarded to poor'],
     ['V', 'Over 9 up to under 12', 'Over 75% up to under 100%', 'Poor'],
     ['VI', 'Whole limbus (12)', 'Whole conjunctiva (100%)', 'Very poor']]) +
   '<p>The older Roper-Hall grade (based on corneal haze and limbal ischaemia, grades I to IV) is still used in many casualty notes; the Dua system separates the severe injuries better. Record the clock hours of limbal blanching or staining on a diagram. Use the <a href="chemical-eye-injury-emergency-simulator.html">chemical injury simulator</a> to practise grading.</p>'),
  ('treat', 'Step 3: medical treatment (first 2 weeks)', tbl(['Aim', 'Treatment'], [
     ['Prevent infection', 'Preservative-free antibiotic (moxifloxacin or chloramphenicol) four times a day until the epithelium heals'],
     ['Control inflammation', 'Prednisolone acetate 1% or dexamethasone 0.1%: hourly while awake in grades II and above for the first 7–10 days; then taper quickly, because steroids slow stromal repair after day 10–14. If the epithelium is not healing by then, switch to a progestational steroid or stop.'],
     ['Help collagen repair', 'Ascorbic acid: oral vitamin C 1–2 g a day (in divided doses) for adults; topical sodium ascorbate 10% hourly where available. Avoid oral high doses in kidney disease.'],
     ['Reduce collagenase (melting)', 'Doxycycline 100 mg twice a day for adults (avoid in pregnancy and in children under 8). Topical citrate 10% where available.'],
     ['Comfort and ciliary spasm', 'Cycloplegic (homatropine 2% or atropine 1%) two to three times a day'],
     ['Pressure', 'Timolol or oral acetazolamide 250 mg four times a day (check potassium); avoid prostaglandins in the inflamed eye'],
     ['Surface support', 'Preservative-free lubricants every hour; bandage contact lens for a slow epithelial defect']]) +
   note('Doses are for adults. In children, use weight-based vitamin C and avoid doxycycline under 8 years; ask the paediatrician.')),
  ('surg', 'Step 4: surgery and the limbus', ul(
     '<strong>Amniotic membrane transplantation (AMT)</strong> in the first 7–10 days for Dua grade III and above: as a patch over the cornea, limbus and conjunctiva (sutured, or as a sutureless ring-mounted device). It reduces pain and inflammation and promotes healing. A large membrane covering the fornices helps prevent symblepharon.',
     '<strong>Symblepharon:</strong> sweep the fornices daily with a glass rod and lubricant, or place a symblepharon ring.',
     '<strong>Tenonplasty</strong> for severe scleral ischaemia; <strong>tarsorrhaphy</strong> for persistent epithelial defects or exposure.',
     '<strong>Corneal melt or perforation:</strong> cyanoacrylate glue with a bandage lens, then a patch graft or tectonic keratoplasty.',
     '<strong>Later:</strong> limbal stem-cell deficiency after healing may need simple limbal epithelial transplantation (SLET) from the other eye, or a living-related or cadaveric graft for both eyes; then keratoplasty. These are done once the eye is quiet, usually after 6 months.')),
  ('follow', 'Step 5: follow-up', tbl(['Grade', 'Review'], [
     ['I', '1–3 days, then 1 week'],
     ['II', 'Every 1–2 days until the epithelium heals'],
     ['III–VI', 'Admit or review daily in the first week; then every few days; long-term cornea clinic']]) +
   '<p>At each visit: vision, pressure (digital or rebound if the cornea is irregular), epithelial defect size, limbal ischaemia, stromal thinning, symblepharon and lid position.</p>'),
  ('prevent', 'Prevention and counselling', ul(
     'Keep lime, toilet cleaners and battery acid away from children; never store them in drink bottles.',
     'Construction workers and whitewashers should wear protective glasses; Holi colours should be skin-safe and away from the eyes.',
     'Every family member should know: wash immediately with running water for 20–30 minutes, then come to hospital.',
     'For first-aid advice in Gujarati and Hindi see the <a href="chemical-eye-injury-first-aid.html">chemical eye injury first-aid page</a> (patient page).'))],
 docs=['Chemical (name, acid or alkali, lime or cement particles), time of injury and time irrigation began', 'Volume of fluid, pH before and after, particles removed', 'Vision, pressure, epithelial defect size', 'Limbal ischaemia in clock hours and conjunctival percentage; Dua and Roper-Hall grade', 'Treatment started with doses; plan for AMT', 'Next review date'],
 sources=['Dua HS, King AJ, Joseph A. A new classification of ocular surface burns. Br J Ophthalmol 2001;85:1379-83', 'Sharma N, Kaur M, Agarwal T, Sangwan VS, Vajpayee RB. Treatment of acute ocular chemical burns. Surv Ophthalmol 2018;63:214-35', 'Tandon R, Gupta N, Kalaivani M et al. Amniotic membrane transplantation as an adjunct to medical therapy in acute ocular burns. Br J Ophthalmol 2011;95:199-204', 'Sangwan VS, Basu S, MacNeil S, Balasubramanian D. Simple limbal epithelial transplantation (SLET): a novel surgical technique for the treatment of unilateral limbal stem cell deficiency. Br J Ophthalmol 2012;96:931-4'],
 topic='<a href="chemicalinjury.html">Chemical injury</a>',
 related=[('chemicalinjury.html', 'Chemical injury'), ('chemical-eye-injury-emergency-simulator.html', 'Chemical eye injury emergency simulator'), ('chemical-eye-injury-first-aid.html', 'Chemical eye injury first aid (patient page)'), ('ophthalmic-emergencies.html', 'Ophthalmic emergencies')]))

# ---------------------------------------------------------------- 6 Concussion
P.append(dict(
 file='concussion-vision-triage-protocol.html', short='Concussion Vision Triage Protocol', hub='neuro', aud='POT', subs=['N', 'T'], uses=['F', 'E'],
 title='Vision Problems After Concussion: Triage Protocol for Red Flags, Convergence, Accommodation and Return to School (Printable)',
 desc='A triage protocol for eye and vision symptoms after concussion (mild traumatic brain injury) in children and adults: red flags that need emergency imaging, a 10-minute vision screen (acuity, pupils, motility, NPC, accommodation, saccades, VOMS), treatment of convergence insufficiency and accommodative problems, reading and screen advice and a print-ready page.',
 meta=('Children and adults with blurred vision, double vision, headache with reading or light sensitivity after a head injury', 'Eye OPD, optometry clinic, sports and paediatric clinics', 'Ophthalmologist, optometrist or orthoptist, paediatrician or neurologist, school'),
 key=[('Rule out the dangerous causes first', 'new nerve palsy, unequal pupils, field loss, papilloedema or worsening headache with vomiting need emergency imaging, not eye exercises.'),
      ('Most post-concussion vision symptoms are functional, not structural', 'convergence insufficiency, accommodative insufficiency and poor saccades are the commonest findings.'),
      ('A 10-minute screen finds them', 'near point of convergence, accommodation amplitude, saccades and pursuits, and a vestibular–ocular screen (VOMS).'),
      ('Treat what you find', 'reading glasses or plus lenses for accommodation, office-based vergence therapy for convergence problems, tints for light sensitivity, and a graded return to screens and school.'),
      ('Most recover in weeks', 'symptoms that last beyond 4 weeks deserve a full binocular vision assessment and a team approach.')],
 lead='After a concussion (a mild traumatic brain injury from sport, a fall or a road accident), up to half of patients report a vision problem: blurred near vision, double vision, eyestrain and headache with reading, losing the place on the line, dizziness with moving targets or sensitivity to light. Most have a normal acuity and a normal fundus, so they are told the eyes are fine. This protocol first excludes the problems that need emergency care, then gives a short, repeatable vision screen and a plan that the eye clinic, school and family can follow.',
 flags=('Emergency imaging and neurosurgical or neurology review if', 'A new third, fourth or sixth nerve palsy, or unequal pupils', 'Papilloedema, a visual field defect or sudden loss of vision', 'Worsening headache, repeated vomiting, drowsiness, confusion, seizure or weakness', 'Clear fluid from the nose or ear, or a suspected orbital or skull-base fracture'),
 flow=[('start', 'Vision symptoms after a head injury'),
       ('q', 'Any red flag (nerve palsy, pupils, field loss, disc swelling, neurological signs)?'),
       ('br', [('Yes', [('urgent', 'Emergency CT or MRI and neurology or neurosurgery')]),
               ('No', [('do', 'Vision screen: acuity, refraction, pupils, cover test, motility, fundus'), ('do', 'NPC, accommodation amplitude, saccades and pursuits, VOMS')])]),
       ('q', 'What did the screen show?'),
       ('br', [('Convergence insufficiency', [('do', 'Vergence therapy (office plus home), base-in prism for near if needed')]),
               ('Accommodative problem', [('do', 'Near glasses or plus add; recheck in 4–6 weeks')]),
               ('Light sensitivity or dizziness', [('do', 'Tints or a cap, vestibular physiotherapy for VOMS-positive patients')]),
               ('Normal', [('ok', 'Graded return to school and screens; review if symptoms last over 4 weeks')])])],
 secs=[
  ('screen', 'Step 1: the 10-minute vision screen', tbl(['Test', 'How', 'Abnormal'], [
     ['Visual acuity, distance and near', 'With current glasses', 'New drop of 2 lines or more needs a full examination'],
     ['Pupils', 'Size, light reaction, swinging light test', 'Anisocoria or a relative afferent pupillary defect (RAPD) is a red flag'],
     ['Cover test and motility', 'Distance and near, nine positions', 'New tropia, nerve palsy, nystagmus'],
     ['Near point of convergence (NPC)', 'Accommodative target moved towards the nose; repeat 3 times', 'Break beyond 6 cm (5 cm in VOMS) or worsening with repeats'],
     ['Accommodation amplitude', 'Push-up with near card, each eye', 'Below the minimum for age (15 − 0.25 × age, in dioptres)'],
     ['Saccades and pursuits', 'Two targets 30 cm apart; slow target in an H pattern', 'Slow, inaccurate or symptom-provoking'],
     ['VOMS (vestibular/ocular motor screening)', 'Symptom scores after pursuits, saccades, NPC, VOR and visual motion sensitivity', 'A rise of 2 or more in headache, dizziness, nausea or fogginess'],
     ['Fundus', 'Disc and macula', 'Disc swelling, haemorrhages']]) +
   '<p>See <a href="near-point-accommodation-convergence-npa-npc.html">NPA and NPC testing</a> for technique and norms.</p>'),
  ('treat', 'Step 2: treatment by finding', ul(
     '<strong>Convergence insufficiency</strong> (receded NPC, exophoria at near, low positive fusional reserves): office-based vergence and accommodative therapy with home exercises for 8–12 weeks is the most effective treatment in the general population. Base-in prism reading glasses can help in the meantime. See <a href="convergence-insufficiency-excess.html">convergence insufficiency and excess</a>.',
     '<strong>Accommodative insufficiency:</strong> a low near add (+0.75 to +1.50 D) for reading and screens, then accommodative exercises; recheck in 4–6 weeks.',
     '<strong>Saccade and pursuit problems:</strong> line guides or a ruler for reading, larger print, then oculomotor exercises.',
     '<strong>Light sensitivity:</strong> a cap or lightly tinted glasses indoors, and gradual reduction of tint use; avoid total darkness.',
     '<strong>Dizziness on VOMS:</strong> refer for vestibular physiotherapy.',
     '<strong>New strabismus or diplopia without a red flag</strong> (for example a decompensated phoria): Fresnel prism, then reassess at 3–6 months; see the <a href="diplopia-protocol.html">diplopia protocol</a>.')),
  ('school', 'Step 3: return to school and screens', ul(
     'A short period (24–48 hours) of relative rest, then gradual return; complete rest for longer slows recovery.',
     'Screen time in short blocks (for example 15–20 minutes with breaks), larger text, lower brightness.',
     'Give the school a note: extra time for reading and exams, printed notes, a seat near the board and away from the window glare.',
     'Return to contact sport only after the doctor in charge of the concussion clears it.')),
  ('follow', 'Step 4: follow-up', tbl(['Situation', 'Review'], [
     ['Normal screen, mild symptoms', 'Only if symptoms last over 4 weeks'],
     ['Treatable binocular vision problem', 'Every 2–4 weeks during therapy; reassess at 8–12 weeks'],
     ['Persistent symptoms beyond 3 months', 'Team review: neurology or concussion clinic, psychology, vestibular therapy']])),
  ('counsel', 'What to tell the patient or family', ul(
     'The eyes themselves are healthy; the problem is in how the brain makes the two eyes work together, and it usually gets better.',
     'Exercises work only if done daily, like physiotherapy.',
     'Come back at once if double vision, drooping lid, a big pupil or loss of vision appears.'))],
 docs=['Mechanism and date of injury; loss of consciousness', 'Red flags checked: pupils, motility, fields, fundus', 'Acuity, refraction, cover test', 'NPC (cm), accommodation (D) each eye, VOMS scores', 'Diagnosis and treatment plan; school note given'],
 sources=['Mucha A, Collins MW, Elbin RJ et al. A brief vestibular/ocular motor screening (VOMS) assessment to evaluate concussions. Am J Sports Med 2014;42:2479-86', 'Master CL, Scheiman M, Gallaway M et al. Vision diagnoses are common after concussion in adolescents. Clin Pediatr 2016;55:260-7', 'Convergence Insufficiency Treatment Trial Study Group. Randomised clinical trial of treatments for symptomatic convergence insufficiency in children. Arch Ophthalmol 2008;126:1336-49', 'Patricios JS, Schneider KJ, Dvorak J et al. Consensus statement on concussion in sport: the 6th International Conference on Concussion in Sport, Amsterdam 2022. Br J Sports Med 2023;57:695-711'],
 topic='<a href="convergence-insufficiency-excess.html">convergence insufficiency and excess</a>',
 related=[('convergence-insufficiency-excess.html', 'Convergence insufficiency and excess'), ('near-point-accommodation-convergence-npa-npc.html', 'NPA and NPC testing'), ('diplopia-protocol.html', 'Diplopia protocol'), ('headache-and-the-eyes.html', 'Headache and the eyes')]))

# ---------------------------------------------------------------- 7 Congenital cataract
P.append(dict(
 file='congenital-cataract-protocol.html', short='Congenital Cataract Protocol', hub='lens', aud='PO', subs=['L', 'P'], uses=['F', 'S'],
 title='Congenital and Infantile Cataract: Clinical Protocol from Red Reflex Screening to Surgery Timing, Work-up and Lifelong Follow-up (Printable)',
 desc='A clinic protocol for congenital and infantile cataract in India: red reflex screening at birth and 6 weeks, when a cataract is visually significant, surgery timing for unilateral and bilateral cataract, systemic work-up, IOL or aphakic contact lens choice (IATS), amblyopia therapy, glaucoma surveillance and a print-ready page.',
 meta=('Babies and children with a cataract found at screening or by the family', 'Paediatric eye clinic with neonatology and paediatrics', 'Paediatric ophthalmologist, anaesthetist, paediatrician, optometrist, family'),
 key=[('Every newborn needs a red reflex test', 'at birth (or before discharge) and again at 6–8 weeks; an abnormal or absent reflex is referred the same week.'),
      ('Time is vision', 'a dense cataract should be operated by about 4–6 weeks of age if one-sided and by about 6–10 weeks if both eyes, to avoid irreversible amblyopia and nystagmus.'),
      ('Bilateral cataract needs a systemic work-up', 'infection (TORCH), galactosaemia, calcium, metabolic and genetic causes; one-sided cataract usually does not.'),
      ('Surgery is only the start', 'glasses or contact lenses within a week or two, patching, and years of follow-up.'),
      ('Glaucoma can appear years later', 'check the pressure at every visit for life, especially after surgery in the first months of life.')],
 lead='Childhood cataract is a leading cause of treatable blindness in children in India. The outcome depends less on how well the operation is done and more on how early it is done and how well the eye is corrected and patched afterwards. A baby\'s visual brain develops in the first weeks and months; a dense cataract during that window causes deprivation amblyopia and nystagmus that surgery later cannot fully reverse. This protocol follows the child from the red reflex test to adolescence.',
 flags=('Refer within days (same week)', 'Absent, dull or white red reflex in a newborn or infant', 'Asymmetric red reflex between the eyes', 'Nystagmus or poor fixation in a baby with a cataract (already late: operate as soon as possible)', 'White pupil in an older child: rule out retinoblastoma (see the <a href="leukocoria-retinoblastoma-protocol.html">leukocoria protocol</a>)'),
 flow=[('start', 'Abnormal red reflex or cataract seen'),
       ('do', 'Paediatric ophthalmologist within a week: dilated examination, size and density, other eye, fundus or B-scan, pressure, corneal diameter'),
       ('q', 'Visually significant? (central 3 mm or more, dense, no fundus view, nystagmus or squint)'),
       ('br', [('No', [('do', 'Dilating drops or watch; refraction; patch if needed'), ('ok', 'Review every 1–3 months in infancy')]),
               ('Yes', [('q', 'One eye or both?'),
                        ('br', [('One eye', [('urgent', 'Surgery by about 4–6 weeks of age')]), ('Both eyes', [('do', 'Systemic work-up'), ('urgent', 'Surgery by about 6–10 weeks; second eye within 1–2 weeks')])]),
                        ('do', 'Optical correction within 1–2 weeks: contact lens or glasses (aphakia) or glasses over IOL'),
                        ('do', 'Patching for unilateral or asymmetric cases'),
                        ('ok', 'Lifelong follow-up: pressure, refraction, amblyopia, posterior capsule')])])],
 secs=[
  ('screen', 'Step 1: red reflex screening', ul(
     'Use a direct ophthalmoscope at arm\'s length in a dim room, looking at both pupils together (Brückner test). Compare the colour and brightness of the two reflexes.',
     'Screen before discharge from the birth hospital and again at the 6–8 week check; then at every well-baby visit in the first year. Under the national Rashtriya Bal Swasthya Karyakram (RBSK), congenital cataract is one of the defects screened at birth.',
     'Refer any absent, dull, white, dark-spotted or asymmetric reflex to an ophthalmologist within the week. Dilating drops (tropicamide 0.5% with phenylephrine 2.5% in infants) make the test easier.')),
  ('assess', 'Step 2: assessment by the ophthalmologist', chk(
     'Family history of childhood cataract; pregnancy history (fever, rash, infections), prematurity, systemic problems.',
     'Fixation and following, nystagmus, strabismus.',
     'Dilated slit-lamp or portable slit-lamp examination: type (lamellar, nuclear, polar, total, posterior lenticonus, persistent fetal vasculature), size and density.',
     'Fundus view; B-scan ultrasound if no view (retinal detachment, persistent fetal vasculature, tumour).',
     'Corneal diameter, pressure (rebound tonometer or under anaesthesia), axial length and keratometry for IOL planning.',
     'Examination of the other eye and of the parents\' lenses (inherited cataract).')),
  ('workup', 'Step 3: systemic work-up (with the paediatrician)', tbl(['Cataract', 'Tests'], [
     ['Bilateral, no family history', 'TORCH serology (toxoplasma, rubella, cytomegalovirus, herpes), VDRL; urine reducing substances and galactosaemia screen (galactose-1-phosphate uridyltransferase); blood sugar, calcium and phosphate; full blood count; consider genetic testing and paediatric assessment for syndromes (Down, Lowe, others)'],
     ['Bilateral with clear family history', 'Usually examine the family; limited tests'],
     ['Unilateral', 'Usually no systemic tests unless the history suggests infection or a syndrome']]) +
   '<p>Congenital rubella is still seen in India where vaccination is incomplete: look for microphthalmia, a pearly nuclear cataract, salt-and-pepper retinopathy, deafness and heart defects. Rubella virus can persist in the lens; surgery can cause marked inflammation.</p>'),
  ('surg', 'Step 4: surgery and optical correction', ul(
     '<strong>Timing:</strong> dense unilateral cataract at about 4–6 weeks of age; dense bilateral cataract at about 6–10 weeks, with the second eye within 1–2 weeks (some centres do both eyes on the same day when anaesthesia risk is high or follow-up is uncertain, with separate instruments for each eye). Earlier than about 4 weeks increases the risk of glaucoma.',
     '<strong>Technique:</strong> lens aspiration through small incisions, primary posterior capsulotomy and anterior vitrectomy in young children (the posterior capsule opacifies quickly), and an intensive steroid regimen afterwards.',
     '<strong>IOL or no IOL:</strong> the Infant Aphakia Treatment Study (IATS) found no better vision with a primary IOL than with an aphakic contact lens in babies operated at 1–6 months for unilateral cataract, and more reoperations with the IOL. Many surgeons leave babies under about 6–7 months aphakic, and implant an IOL from about 1–2 years. In India, where contact lens care is difficult for many families, a primary IOL in older infants is a reasonable choice. Aim for undercorrection (hyperopia) that will shift towards emmetropia with growth; see the <a href="paediatric-cataract-iol-power-calculation.html">paediatric IOL power page</a>.',
     '<strong>Optical correction within 1–2 weeks:</strong> aphakic glasses (bilateral) or silicone or rigid gas-permeable contact lenses (unilateral), with an extra near add because babies look at near; bifocals after age 2–3 with an IOL.',
     '<strong>Amblyopia therapy:</strong> for unilateral cataract, patch the better eye for about 1 hour per day per month of age up to half the waking hours, and keep going for years. See <a href="patching-for-amblyopia.html">patching for amblyopia</a>.')),
  ('follow', 'Step 5: follow-up', tbl(['Time after surgery', 'Review', 'Check'], [
     ['First week', 'Day 1 and day 7', 'Inflammation, wound, pressure, fibrin'],
     ['First 3 months', 'Every 2–4 weeks', 'Refraction and contact lens fit, patching, posterior capsule'],
     ['First year', 'Every 1–3 months', 'Vision (preferential looking), refraction, squint, visual axis opacification'],
     ['After the first year', 'Every 3–6 months until age 8, then yearly for life', 'Pressure, disc, refraction, amblyopia']]) +
   '<p>Glaucoma after childhood cataract surgery (aphakic or pseudophakic glaucoma) affects roughly 1 in 5 to 1 in 3 children over 10 years, is commoner after surgery in the first month of life and in microphthalmic eyes, and can start years later. It is often painless. Measure the pressure, the corneal diameter and the axial length at every examination under anaesthesia, and the pressure at every clinic visit.</p>'),
  ('counsel', 'What to tell the family', ul(
     'The operation removes the cloudy lens, but the brain still has to learn to see. Glasses, contact lenses and patching are as important as the surgery.',
     'Missing contact lens wear or patching for even a few weeks in the first year can cost vision for life.',
     'The eye can develop raised pressure years later; please keep coming for check-ups even when all seems well.'))],
 docs=['Red reflex finding, age at referral and at first examination', 'Type, laterality, density and size of cataract; fundus or B-scan', 'Corneal diameter, pressure, axial length, keratometry', 'Systemic work-up ordered and results', 'Date of surgery, IOL (power, type) or aphakia; capsulotomy and vitrectomy', 'Optical correction and patching plan; next review'],
 sources=['Infant Aphakia Treatment Study Group; Lambert SR, Lynn MJ, Hartmann EE et al. Comparison of contact lens and intraocular lens correction of monocular aphakia during infancy: a randomised clinical trial of HOTV optotype acuity at age 4.5 years and clinical findings at age 5 years. JAMA Ophthalmol 2014;132:676-82', 'Solebo AL, Teoh L, Rahi J. Epidemiology of blindness in children. Arch Dis Child 2017;102:853-7', 'American Academy of Pediatrics, Section on Ophthalmology. Red reflex examination in neonates, infants, and children. Pediatrics 2008;122:1401-4', 'Khokhar SK, Pillay G, Dhull C et al. Pediatric cataract. Indian J Ophthalmol 2017;65:1340-9', 'Ministry of Health and Family Welfare, Government of India. Rashtriya Bal Swasthya Karyakram (RBSK) operational guidelines'],
 topic='<a href="congenitalcataract.html">Congenital cataract</a>',
 related=[('congenitalcataract.html', 'Congenital cataract'), ('paediatric-cataract-iol-power-calculation.html', 'Paediatric cataract IOL power'), ('amblyopia-paediatric-cataract-decision-simulator.html', 'Amblyopia and paediatric cataract decision simulator'), ('leukocoria-retinoblastoma-protocol.html', 'Leukocoria and retinoblastoma protocol')]))

# ---------------------------------------------------------------- 8 CNLDO
P.append(dict(
 file='congenital-nasolacrimal-duct-obstruction-protocol.html', short='Congenital Nasolacrimal Duct Obstruction Protocol', hub='oculo', aud='POT', subs=['O', 'P'], uses=['F', 'S'],
 title='Congenital Nasolacrimal Duct Obstruction (CNLDO): Clinical Protocol for Massage, Probing Timing, Intubation and DCR (Printable)',
 desc='A clinic protocol for the watering, sticky eye in babies: confirming CNLDO and excluding congenital glaucoma, Crigler massage technique, when to probe (around 12 months, earlier with recurrent infection), office versus general anaesthesia probing, failed probing, silicone intubation, balloon dilatation and DCR, and a print-ready page.',
 meta=('Babies and young children with a watering or sticky eye since early infancy', 'Eye OPD and paediatric OPD', 'Ophthalmologist or oculoplastic surgeon, paediatrician, family'),
 key=[('Exclude congenital glaucoma first', 'watering with light sensitivity, a large or hazy cornea or a raised pressure is glaucoma until proven otherwise.'),
      ('Most clear by themselves', 'roughly 9 in 10 cases resolve by the first birthday, and many more during the second year.'),
      ('Massage properly, clean the lids, use antibiotics only for infection', 'Crigler massage 3–4 times a day; antibiotic drops only for a frank discharge or conjunctivitis.'),
      ('Probe at about 12 months', 'earlier (6–10 months) with repeated infections or family preference; probing success is around 80–90% at this age.'),
      ('If probing fails, step up', 'repeat probing with silicone intubation or balloon dilatation; DCR for older children with complex blocks.')],
 lead='A watering eye with a mucus discharge from the first weeks of life, in an otherwise quiet eye, is almost always congenital nasolacrimal duct obstruction (CNLDO): the membrane at the lower end of the tear duct (valve of Hasner) has not opened. It affects about 1 in 20 newborns. It is benign and usually opens on its own, but families are often given months of antibiotic drops. This protocol separates the simple watery eye from the conditions that must not be missed, and gives a clear timeline for massage, probing and further surgery.',
 flags=('Same-day or urgent review if', 'Watering with light sensitivity, a large or cloudy cornea, or raised pressure (congenital glaucoma)', 'A bluish swelling below the inner corner at birth (dacryocystocele: see the <a href="congenital-dacryocystocele-protocol.html">dacryocystocele protocol</a>)', 'Red, hot, tender swelling over the lacrimal sac (acute dacryocystitis) or lid swelling with fever (cellulitis)', 'A red eye with a heavy discharge in the first month of life (ophthalmia neonatorum: see the <a href="ophthalmia-neonatorum-protocol.html">ophthalmia neonatorum protocol</a>)'),
 flow=[('start', 'Baby with watering or sticky eye'),
       ('q', 'Light sensitivity, big or hazy cornea, red eye in the first month, swelling over the sac?'),
       ('br', [('Yes', [('urgent', 'Glaucoma, ophthalmia neonatorum, dacryocystocele or dacryocystitis pathway')]),
               ('No', [('do', 'Confirm: fluorescein dye disappearance test, regurgitation on pressure over the sac'), ('do', 'Crigler massage 3–4 times a day; lid cleaning; antibiotics only for infection')])]),
       ('q', 'Still watering at about 12 months? (or repeated infections from 6 months)'),
       ('br', [('No', [('ok', 'Resolved: discharge')]),
               ('Yes', [('do', 'Probing (office under 10–12 months, or brief general anaesthesia)'), ('q', 'Better 4–6 weeks after probing?'),
                        ('br', [('Yes', [('ok', 'Discharge')]), ('No', [('do', 'Repeat probing with silicone intubation or balloon dilatation'), ('info', 'Still blocked: DCR (external or endoscopic), usually after age 3–4')])])])])],
 secs=[
  ('confirm', 'Step 1: confirm the diagnosis', chk(
     'Onset in the first weeks, watering with or without mucus discharge, matted lashes in the morning, often one side.',
     'Quiet eye, normal cornea, no light sensitivity. Measure corneal diameter if any doubt (over 11 mm in a newborn or 12 mm under 1 year is suspicious for glaucoma).',
     'Regurgitation of mucus from the punctum on gentle pressure over the lacrimal sac.',
     'Fluorescein dye disappearance test: one drop of 2% fluorescein in each eye; at 5 minutes, dye remaining in the tear meniscus on one side suggests a block.',
     'Check the puncta are present and open (punctal atresia needs a different approach).')),
  ('massage', 'Step 2: massage and hygiene', ul(
     '<strong>Crigler massage:</strong> with a clean, short-nailed index finger, press firmly over the lacrimal sac at the inner corner of the eye (to block the canaliculi), then stroke downwards along the side of the nose 5–10 times. Do it 3–4 times a day, ideally before feeds. Show the parent and watch them do it.',
     'Clean the lids with cooled boiled water and cotton, from the inner corner outwards.',
     '<strong>Antibiotic drops</strong> (moxifloxacin, tobramycin or chloramphenicol) only for a purulent discharge or red conjunctiva, for 5–7 days. Long courses do not open the duct.')),
  ('probe', 'Step 3: probing', ul(
     '<strong>Timing:</strong> at about 12 months for persistent watering. Probing earlier (6–10 months) is reasonable for frequent infections or strong family preference; about 2 in 3 of these would have cleared without it.',
     '<strong>Office probing</strong> under topical anaesthesia in a swaddled baby under about 10–12 months is quick and avoids general anaesthesia; older children need a brief general anaesthetic.',
     '<strong>Technique:</strong> dilate the upper (or lower) punctum, pass a Bowman probe horizontally into the sac until a hard stop, turn it vertically and advance down the nasolacrimal duct, slightly backwards and outwards, until the membrane gives. Confirm patency with fluorescein irrigation retrieved from the nose or metal-on-metal contact under the inferior turbinate.',
     '<strong>After probing:</strong> antibiotic–steroid drops for 1 week; review at 4–6 weeks.',
     '<strong>Success:</strong> around 80–90% at 6–24 months; lower after age 2–3 and with complex blocks.')),
  ('fail', 'Step 4: failed probing', tbl(['Next step', 'When'], [
     ['Repeat probing with nasal endoscopy and inferior turbinate infracture', 'First failure, simple block'],
     ['Silicone intubation (monocanalicular or bicanalicular), left for 2–6 months', 'Failed probing, or primary procedure in older children'],
     ['Balloon catheter dilatation', 'Failed probing; alternative to intubation'],
     ['Dacryocystorhinostomy (external or endoscopic)', 'Failure of the above, usually after age 3–4, or bony obstruction (craniofacial syndromes)']])),
  ('counsel', 'What to tell the family', ul(
     'The tear duct has a thin skin at its lower end that has not opened yet. In most babies it opens on its own by 1 year.',
     'Massage helps; daily antibiotic drops do not, unless there is an infection.',
     'Come back quickly if the eye becomes light-sensitive, the black of the eye looks big or cloudy, or there is a red, painful swelling near the nose.'))],
 docs=['Onset, side, discharge; corneal diameter and clarity; pressure if any doubt', 'Dye disappearance test result', 'Massage taught (yes or no)', 'Probing date, method (office or general anaesthesia), findings and patency confirmed', 'Review plan'],
 sources=['Pediatric Eye Disease Investigator Group. Resolution of congenital nasolacrimal duct obstruction with nonsurgical management. Arch Ophthalmol 2012;130:730-4', 'Pediatric Eye Disease Investigator Group. A randomised trial comparing the cost-effectiveness of 2 approaches for treating unilateral nasolacrimal duct obstruction. Arch Ophthalmol 2012;130:1525-33', 'Pediatric Eye Disease Investigator Group. Primary treatment of nasolacrimal duct obstruction with probing in children younger than 4 years. Ophthalmology 2008;115:577-84', 'Crigler LW. The treatment of congenital dacryocystitis. JAMA 1923;81:23-4'],
 topic='<a href="congenital-nasolacrimal-duct-obstruction.html">Congenital nasolacrimal duct obstruction</a>',
 related=[('congenital-nasolacrimal-duct-obstruction.html', 'Congenital nasolacrimal duct obstruction'), ('congenitalglaucoma.html', 'Congenital glaucoma'), ('watering-eye-syringing-probing-simulator.html', 'Watering eye, syringing and probing simulator'), ('congenital-dacryocystocele-protocol.html', 'Congenital dacryocystocele protocol')]))

# ---------------------------------------------------------------- 9 Corneal abrasion / FB
P.append(dict(
 file='corneal-abrasion-foreign-body-protocol.html', short='Corneal Abrasion and Foreign Body Protocol', hub='cornea', aud='POT', subs=['C', 'T'], uses=['F', 'E'],
 title='Corneal Abrasion and Corneal Foreign Body: Clinical Protocol for Removal, Rust Ring, IOFB Red Flags and Follow-up (Printable)',
 desc='A clinic protocol for corneal abrasion and superficial corneal or subtarsal foreign body: history that points to a penetrating injury, fluorescein and Seidel test, lid eversion, safe removal at the slit lamp, rust ring, antibiotic choice (contact lens and vegetable-matter injuries), no patching, no anaesthetic drops to take home, follow-up and a print-ready page.',
 meta=('Adults and children with a scratch or a foreign body on the eye', 'Eye casualty, emergency department, eye OPD, optometry clinic', 'Ophthalmologist, optometrist, emergency doctor, nurse'),
 key=[('Ask how it happened', 'hammering metal on metal, grinding, drilling or an explosion means an intraocular foreign body until proven otherwise: dilate, examine and image (CT, never MRI).'),
      ('Always evert the upper lid', 'a subtarsal foreign body causes vertical linear abrasions and keeps scratching.'),
      ('Remove at the slit lamp', 'with a 26G needle or a foreign-body spud, bevel up, tangential to the cornea, after topical anaesthesia.'),
      ('Antibiotic, no patch, no anaesthetic drops to take home', 'contact lens wearers need an anti-pseudomonal antibiotic and no lens until healed.'),
      ('Vegetable matter is a red flag in India', 'a scratch from a leaf, crop or stick can seed fungal keratitis; review at 24–48 hours and warn the patient.')],
 lead='Corneal abrasions and superficial foreign bodies are among the commonest eye emergencies. In India the pattern includes iron particles from welding and grinding shops, dust and sand on two-wheelers, and agricultural injuries with paddy, sugarcane and leaves, which carry a real risk of fungal keratitis. Most heal in 24–72 hours, but three things must not be missed: a penetrating injury or intraocular foreign body, an infected ulcer that looks like an abrasion, and a chemical injury. This protocol makes those checks routine.',
 flags=('Treat as an open globe or intraocular foreign body (see the <a href="open-globe-injury-protocol.html">open globe protocol</a>) if', 'High-velocity injury (hammer and chisel, grinding, drilling, explosion, firecracker)', 'Positive Seidel test, shallow anterior chamber, peaked pupil, iris hole or lens opacity', 'Hyphaema, very low pressure or a dark subconjunctival mass', 'An infiltrate (white spot) under or around the abrasion: treat as keratitis (see the <a href="microbial-keratitis-protocol.html">microbial keratitis protocol</a>)'),
 flow=[('start', 'Painful, watering eye after a scratch or "something went in"'),
       ('q', 'Chemical? High-velocity injury? Seidel positive or other open globe sign?'),
       ('br', [('Chemical', [('urgent', 'Irrigate now: chemical injury protocol')]),
               ('Open globe or possible IOFB', [('urgent', 'Shield, no pressure on the eye, CT orbit; open globe protocol')]),
               ('No', [('do', 'Vision, fluorescein, evert both lids, slit lamp: depth of FB, infiltrate, anterior chamber')])]),
       ('q', 'Foreign body present?'),
       ('br', [('Yes', [('do', 'Topical anaesthetic; remove at slit lamp with 26G needle or spud; subtarsal FB with cotton bud'), ('do', 'Rust ring: remove with burr now or at 24–48 hours if deep or central')]),
               ('No', [('do', 'Simple abrasion')])]),
       ('do', 'Antibiotic drops or ointment; cycloplegic if painful; oral analgesic; no patch'),
       ('q', 'Contact lens wearer, vegetable matter, large or central defect?'),
       ('br', [('Yes', [('do', 'Anti-pseudomonal fluoroquinolone; review at 24 hours; scrape if infiltrate appears')]), ('No', [('ok', 'Review at 24–72 hours if not fully healed or symptoms persist')])])],
 secs=[
  ('hist', 'Step 1: history', chk(
     'What went in and how: metal (hammering, grinding, welding), glass, wood, plant material, dust; speed and distance; eye protection worn?',
     'Contact lens wear (type, overnight wear, last change).',
     'Chemical exposure.',
     'Time since injury; any treatment already used (especially steroid drops or home remedies).',
     'Previous episodes in the same eye at night or on waking (recurrent corneal erosion).')),
  ('exam', 'Step 2: examination', chk(
     'Visual acuity before anything else (after a drop of anaesthetic if pain prevents it).',
     'Fluorescein with cobalt blue light: size and position of the defect (draw it), vertical linear scratches (subtarsal foreign body), dendrites (herpes), Seidel test over any full-thickness-looking wound.',
     'Evert the upper lid; double-evert if the history suggests particles.',
     'Depth of any foreign body on slit-lamp section; anterior chamber depth and cells; iris and lens.',
     'Pressure only if the globe is intact. Dilated fundus examination after a high-velocity injury.',
     'CT orbit (thin cuts) if an intraocular or orbital foreign body is possible. Never MRI for a possible metallic foreign body.')),
  ('remove', 'Step 3: removing a foreign body', ol(
     'Topical anaesthetic in both eyes (helps blinking). Explain and seat the patient firmly with the forehead against the band; ask them to look at a fixed target.',
     'Loose or subtarsal particles: lift off with a moistened cotton bud or irrigate.',
     'Embedded particles: use a 26G or 25G needle on a syringe or a cotton bud stick, bevel up, held tangentially to the cornea and approaching from the side, with the hand resting on the patient\'s cheek. Lift the particle out rather than digging.',
     'Rust ring: remove the loose rust with the needle or a battery-powered burr. A deep or central ring can be left for 24–48 hours, when it loosens. Do not chase rust deep into the visual axis.',
     'Deep stromal foreign body or one that may be full thickness: remove in the operating theatre, ready to close a perforation.',
     'Record the size of the final epithelial defect.')),
  ('treat', 'Step 4: treatment', tbl(['Patient', 'Treatment'], [
     ['Simple abrasion or after FB removal', 'Chloramphenicol, tobramycin or moxifloxacin drops four times a day (or ointment) for 5–7 days; lubricant'],
     ['Contact lens wearer', 'Moxifloxacin or ciprofloxacin drops 4–6 times a day; no lens until healed and 1 week of no symptoms; replace lens and case'],
     ['Vegetable matter or farm injury', 'Antibiotic drops; consider natamycin prophylaxis where fungal keratitis is common; review at 24 hours'],
     ['Large abrasion with pain or ciliary spasm', 'Homatropine 2% or cyclopentolate 1% twice a day for 1–2 days'],
     ['Pain', 'Oral paracetamol or ibuprofen; a short course of topical NSAID can be used in adults with care']]) +
   ul('<strong>Do not patch</strong>: it does not speed healing or reduce pain and raises infection risk.',
      '<strong>Never give topical anaesthetic drops to take home</strong>: repeated use stops healing and can cause a melting ulcer.',
      '<strong>No steroid drops</strong> for an abrasion.')),
  ('follow', 'Step 5: follow-up', tbl(['Situation', 'Review'], [
     ['Small, peripheral, non-contact-lens abrasion', 'Only if not better in 24–48 hours'],
     ['Large or central, contact lens wearer, vegetable matter, rust ring left', '24 hours'],
     ['Any new white spot, increasing pain or falling vision', 'Same day']]) +
   '<p>Recurrent corneal erosion (sudden pain on waking weeks later) is treated with lubricant ointment at night for 2–3 months; persistent cases need debridement, a bandage contact lens, anterior stromal puncture or phototherapeutic keratectomy.</p>'),
  ('prevent', 'Prevention', ul('Safety glasses for grinding, welding, hammering and farm work; visors for two-wheeler riders.', 'Contact lens wearers: no sleeping in lenses, no tap water on lenses or cases.'))],
 docs=['Mechanism (velocity, material), time, eye protection', 'Vision; fluorescein findings drawn; Seidel test result; lids everted', 'FB removed (yes or no), rust ring status, final defect size', 'Dilated fundus and CT if high velocity', 'Treatment and review date; warning signs explained'],
 sources=['Wipperman JL, Dorsch JN. Evaluation and management of corneal abrasions. Am Fam Physician 2013;87:114-20', 'Lim CH, Turner A, Lim BX. Patching for corneal abrasion. Cochrane Database Syst Rev 2016;(7):CD004764', 'Srinivasan M, Gonzales CA, George C et al. Epidemiology and aetiological diagnosis of corneal ulceration in Madurai, south India. Br J Ophthalmol 1997;81:965-71', 'College of Optometrists. Clinical Management Guidelines: corneal abrasion; foreign body, corneal'],
 topic='<a href="corneal-abrasion.html">Corneal abrasion</a> and <a href="eye-foreign-body.html">eye foreign body</a>',
 related=[('corneal-abrasion.html', 'Corneal abrasion'), ('eye-foreign-body.html', 'Eye foreign body'), ('corneal-foreign-body-removal-simulator.html', 'Corneal foreign body removal simulator'), ('open-globe-injury-protocol.html', 'Open globe injury protocol')]))
