# Model answer outlines, Glaucoma (GL). HTML fragments. Written fresh; British spelling.
def S(t): return f'<p class="mb-1"><strong>{t}</strong></p>'
def L(*xs): return '<ul>' + ''.join(f'<li>{x}</li>' for x in xs) + '</ul>'

A = {}
A[1] = (S('Development') + L('Angle structures form from neural crest mesenchyme in the 3rd–4th month; the trabecular meshwork differentiates and the iris root recedes posteriorly until after birth.',
        'Failure of this posterior migration or of trabecular differentiation leaves a high iris insertion and an immature meshwork: the basis of primary congenital glaucoma and angle dysgenesis.')
 + S('Anatomy (from behind forwards on gonioscopy)') + L('Iris root → ciliary body band → scleral spur → trabecular meshwork (posterior pigmented, functional part) → Schwalbe’s line.',
        'Trabecular meshwork: uveal, corneoscleral and juxtacanalicular (cribriform) layers; the juxtacanalicular tissue and inner wall of Schlemm’s canal give most outflow resistance.',
        'Schlemm’s canal → 25–35 collector channels → aqueous and episcleral veins.')
 + S('Outflow pathways') + L('Conventional (trabecular): about 80–90%, pressure-dependent.', 'Uveoscleral: about 10–20% (higher in the young), largely pressure-independent; increased by prostaglandin analogues, reduced by pilocarpine.')
 + S('Anomalies and application') + L('Axenfeld–Rieger (prominent Schwalbe’s line with iris strands), Peters anomaly, aniridia, primary congenital glaucoma.',
        'Applied: gonioscopy and grading, angle closure mechanisms, target sites of drugs (PGAs uveoscleral, ROCK inhibitors and netarsudil trabecular), laser trabeculoplasty and MIGS that bypass the juxtacanalicular resistance.'))
A[2] = (S('Formation (about 2–3 µL/min)') + L('Diffusion and ultrafiltration (passive) and active secretion by the non-pigmented ciliary epithelium (about 80%).',
        'Key enzymes and pumps: Na⁺/K⁺-ATPase, carbonic anhydrase II (HCO₃⁻ formation), Cl⁻ channels.', 'Composition differs from plasma: high ascorbate and lactate, low protein (blood-aqueous barrier).')
 + S('Circulation') + L('Posterior chamber → pupil → anterior chamber (thermal convection currents) → trabecular and uveoscleral outflow.', 'Goldmann equation: IOP = (F − U)/C + Pv.')
 + S('In disease') + L('Reduced outflow facility in POAG; pupil block in angle closure; reduced secretion in uveitis and cyclodialysis (hypotony); misdirection in malignant glaucoma.')
 + S('Drugs and mechanisms') + L('Reduce formation: β-blockers (cAMP), α2-agonists, carbonic anhydrase inhibitors.',
        'Increase uveoscleral outflow: prostaglandin analogues (matrix metalloproteinases), α2-agonists (partly).', 'Increase trabecular outflow: pilocarpine (ciliary muscle pull on the spur), ROCK inhibitors, NO-donating latanoprostene bunod.',
        'Lower episcleral venous pressure: netarsudil.', 'Hyperosmotics: dehydrate the vitreous.'))
A[3] = (S('Factors maintaining IOP') + L('Rate of aqueous formation, outflow facility (C), uveoscleral outflow and episcleral venous pressure (Goldmann equation).',
        'Other influences: posture (higher lying down), age, BP, Valsalva, corneal thickness (measurement), drugs (steroids), season.')
 + S('Diurnal variation') + L('Normal fluctuation about 3–5 mmHg; often highest in early morning or on waking (supine nocturnal peaks).', 'Fluctuation over 8–10 mmHg suggests glaucoma; a diurnal curve or 24-hour monitoring is used in normal-tension glaucoma and progression despite “normal” IOP.')
 + S('Outflow facility and tonography') + L('C = ease of outflow; normal about 0.25–0.3 µL/min/mmHg; under 0.18 is abnormal.',
        'Tonography (Grant): a Schiøtz-type tonometer rests on the cornea for 4 minutes; the fall in IOP is used to calculate C.', 'Pressure-outflow ratio Po/C over 100 suggests glaucoma.',
        'Now largely of historical and research value; limited by ocular rigidity, pseudofacility and patient co-operation.'))
A[4] = (S('Optical principle') + L('Angle structures are hidden by total internal reflection at the cornea–air interface (critical angle about 46°); a contact lens with similar refractive index eliminates the air interface.')
 + S('Types') + L('Direct (goniolenses): Koeppe, Barkan, Swan-Jacob (surgical); patient supine.', 'Indirect (gonioprisms/mirrors): Goldmann single- and three-mirror (coupling fluid), Zeiss/Posner/Sussman four-mirror (no fluid, allow indentation gonioscopy).')
 + S('Grading systems') + L('Shaffer: angle width grade 0–4 (0° closed to 35–45° wide open); grade 0–1 likely to close.', 'Spaeth: insertion of iris (A–E), angle width in degrees, iris configuration (r, s, q) and pigmentation.',
        'Scheie: structures visible and pigment; RP Centre (AIIMS) grading in the Indian context.', 'Also van Herick (slit-lamp limbal depth) as a screening grade.')
 + S('Other modalities') + L('Anterior segment OCT (angle opening distance, trabecular-iris space area), UBM (ciliary body, plateau iris), Pentacam/Scheimpflug, gonio-photography.'))
A[5] = (S('Optic disc evaluation') + L('Disc size first (small discs hide cupping; large discs have large physiological cups).', 'ISNT rule (Inferior ≥ Superior ≥ Nasal ≥ Temporal neuroretinal rim) and its violation.',
        'Glaucomatous signs: vertical cup elongation, notching, rim thinning, disc haemorrhage (Drance), bayoneting, baring of circumlinear vessels, laminar dot sign, beta-zone peripapillary atrophy, cup-disc asymmetry over 0.2.')
 + S('Retinal nerve fibre layer') + L('Red-free photography: wedge or slit defects, diffuse loss.', 'OCT RNFL thickness (inferior and superior quadrants first), ganglion cell complex; scanning laser polarimetry, confocal laser tomography (HRT) historically.')
 + S('Unilateral disc cupping: causes') + L('Asymmetric POAG, secondary glaucomas (pseudoexfoliation, pigmentary, traumatic angle recession, steroid, uveitic, neovascular).',
        'Non-glaucomatous: compressive optic neuropathy, previous AION (especially arteritic), optic neuritis, physiological asymmetry (disc size), coloboma and optic pit.', 'Pallor out of proportion to cupping suggests a non-glaucomatous cause: image the brain.'))
A[6] = (S('Humphrey field analyser') + L('Static automated threshold perimetry; 24-2 or 30-2 (and 10-2 for central defects), SITA strategies, size III white stimulus.',
        'Reliability: fixation losses, false positives, false negatives.')
 + S('Field changes in open-angle glaucoma') + L('Early: generalised depression, paracentral scotomas, nasal step, temporal wedge.', 'Moderate: arcuate (Bjerrum) and Seidel scotomas, double arcuate (ring) defect.',
        'Advanced: central and temporal islands; split fixation.', 'Defects respect the horizontal midline (arrangement of the RNFL at the raphe).')
 + S('Pathogenesis') + L('Selective loss of ganglion cell axons at the superior and inferior poles of the disc corresponds to arcuate bundles.')
 + S('Global indices') + L('MD (mean deviation), PSD (pattern standard deviation), VFI (visual field index, %), GHT (glaucoma hemifield test).')
 + S('Documentation and limitations') + L('Hodapp–Parrish–Anderson staging; Guided Progression Analysis (event) and VFI/MD trend analysis.', 'Limitations: learning effect, fatigue, cataract and small pupils (generalised depression), long-term fluctuation; about 25–35% of ganglion cells may be lost before a defect appears.'))
A[7] = (S('Definition') + L('Glaucomatous structural damage (disc or RNFL changes on examination or OCT) with a normal standard automated field.')
 + S('Diagnosis') + L('OCT RNFL and ganglion cell complex thinning, red-free RNFL defects, disc haemorrhage.', 'Function-specific tests: SWAP (short-wavelength), FDT (frequency doubling), 10-2 fields for early central involvement, pattern ERG.')
 + S('Factors in progression of field defects') + L('Higher IOP and greater IOP fluctuation, older age, thin central cornea, disc haemorrhage, beta-zone PPA, myopia.',
        'Low ocular perfusion pressure, systemic hypotension (especially nocturnal), vasospasm, pseudoexfoliation, family history, poor adherence.')
 + S('Management') + L('Risk assessment (OHTS-type calculators); treat if progression or high risk; target 20–30% IOP reduction; serial OCT and fields.'))
A[9] = (S('Definition') + L('The upper limit of IOP, judged for each patient, below which further glaucomatous damage is unlikely to occur within the patient’s lifetime.')
 + S('Setting it') + L('Start from baseline (untreated) IOP; aim for at least 20–30% reduction in early disease and 40% or more (often low teens) in advanced disease.',
        'Consider stage of damage, rate of progression, age and life expectancy, baseline IOP, central corneal thickness, risk factors (pseudoexfoliation, disc haemorrhage, family history).', 'Evidence: EMGT (each 1 mmHg ≈ 10% lower risk of progression), AGIS, CIGTS, CNTGS (30% reduction in NTG).')
 + S('Using it') + L('A range, not a fixed number; reassess at every visit against structural and functional progression; lower it if progression continues, relax it if stable for years.'))
A[14] = (S('Pathophysiology and mechanisms') + L('Pupillary block (most common), plateau iris, lens-induced (phacomorphic) and retro-lenticular (malignant) mechanisms; often combined.',
        'Risk factors: hypermetropia, short axial length, thick anteriorly placed lens, female sex, older age, Asian ethnicity, family history.')
 + S('Classification (ISGEO / AIGS)') + L('Primary angle closure suspect (PACS): 180° or more iridotrabecular contact, normal IOP and disc.', 'Primary angle closure (PAC): PACS plus raised IOP or PAS, normal disc and field.',
        'Primary angle-closure glaucoma (PACG): PAC with glaucomatous optic neuropathy.', 'Acute angle closure (attack) is a presentation, not a separate stage.')
 + S('Acute attack: features') + L('Pain, vomiting, haloes, blurred vision; ciliary flush, corneal oedema, shallow AC, mid-dilated vertically oval fixed pupil, IOP often 40–70 mmHg; glaukomflecken and iris atrophy later.')
 + S('Management of the acute attack') + L('Lie supine; topical β-blocker, α2-agonist, steroid; IV acetazolamide 500 mg then oral; IV mannitol 1–2 g/kg if needed.',
        'Pilocarpine 1–2% once IOP starts to fall; corneal indentation (Zeiss) can break the block.', 'Laser peripheral iridotomy when the cornea clears; prophylactic LPI in the fellow eye.',
        'If unresponsive: laser iridoplasty, paracentesis, early lens extraction or trabeculectomy.')
 + S('Chronic management') + L('LPI for PAC and PACG, then medical therapy if needed; clear lens extraction (EAGLE trial) for PAC with IOP ≥ 30 mmHg or PACG; trabeculectomy or phaco-trab for uncontrolled disease.'))
A[18] = (S('Pathogenesis') + L('Aqueous is misdirected posteriorly into or behind the vitreous; the expanding vitreous pushes the lens-iris (or IOL-iris) diaphragm forwards.',
        'Contributing factors: anterior rotation of the ciliary body, ciliolenticular or ciliovitreal block, reduced vitreous conductivity, choroidal expansion. Typically follows filtering surgery in eyes with angle closure.')
 + S('Features') + L('Uniformly shallow or flat AC (central and peripheral) with patent iridotomy, normal or high IOP, no choroidal detachment or suprachoroidal haemorrhage on B-scan.')
 + S('Management correlated with pathogenesis') + L('Cycloplegics (atropine 1%) to tighten zonules and pull the lens back; stop miotics (which worsen it).',
        'Aqueous suppressants and hyperosmotics to shrink the vitreous.', 'Nd:YAG laser hyaloidotomy/capsulotomy (pseudophakic or aphakic) to open a channel through the anterior hyaloid.',
        'Pars plana vitrectomy with hyaloido-zonulectomy-iridectomy (creating a single chamber): definitive.', 'Diode cyclophotocoagulation in selected cases. Fellow eye: avoid miotics; consider prophylactic LPI and early lens surgery.'))
A[22] = (S('Genetics') + L('Mostly sporadic; recessive forms. CYP1B1 (GLC3A locus, chromosome 2p) most common, especially in consanguineous populations; also LTBP2, MYOC.')
 + S('Pathophysiology') + L('Trabeculodysgenesis: high, flat iris insertion and failure of the meshwork to mature (Barkan’s membrane theory is largely historical).')
 + S('Features') + L('Classic triad: epiphora, photophobia, blepharospasm.', 'Corneal enlargement (> 12 mm in the first year), Haab striae (horizontal breaks in Descemet’s), corneal oedema, deep AC, myopia, cupping (reversible in infants).')
 + S('Differential diagnosis') + L('Megalocornea, nasolacrimal duct obstruction, birth-trauma Descemet’s tears (vertical), congenital hereditary endothelial dystrophy, mucopolysaccharidoses, keratitis.')
 + S('Surgical management') + L('Surgery is primary; medical treatment only bridges.', 'Goniotomy (clear cornea) or trabeculotomy (ab externo, or 360° microcatheter); combined trabeculotomy–trabeculectomy for severe cases or late presenters in India.',
        'Refractory: trabeculectomy with MMC, drainage devices, cyclophotocoagulation.', 'Lifelong follow-up and amblyopia therapy; examination under anaesthesia for IOP, corneal diameter, axial length and disc.'))
A[23] = (S('Sturge–Weber syndrome') + L('Sporadic; somatic GNAQ mutation. Facial port-wine stain (V1/V2 distribution), ipsilateral leptomeningeal angioma (seizures), and ocular involvement.',
        'Roach classification: type I (facial and leptomeningeal, may have glaucoma), type II (facial only, may have glaucoma), type III (leptomeningeal only, usually no glaucoma).')
 + S('Ocular signs') + L('Glaucoma (30–70%; ipsilateral), diffuse choroidal haemangioma (“tomato-ketchup” fundus), episcleral haemangioma, iris heterochromia.')
 + S('Mechanisms of glaucoma') + L('Early onset: angle anomaly (like congenital glaucoma). Late onset: raised episcleral venous pressure.')
 + S('Management') + L('Medical first in later onset (aqueous suppressants, PGAs).', 'Goniotomy or trabeculotomy for early onset.', 'Trabeculectomy carries a high risk of choroidal effusion and suprachoroidal haemorrhage: lower IOP slowly, consider prophylactic sclerotomies; drainage devices are often preferred.'))
A[26] = (S('Classification of secondary glaucoma') + L('Open angle: pretrabecular (neovascular membrane), trabecular (pseudoexfoliation, pigment, red cells, steroids, uveitis, lens proteins), post-trabecular (raised episcleral venous pressure).',
        'Closed angle: anterior pulling (PAS from neovascular, ICE, uveitis) or posterior pushing (intumescent lens, malignant glaucoma, tumours, choroidal effusion), pupil block (seclusio pupillae, phacomorphic).')
 + S('Lens-induced glaucoma: flow chart') + '<p>Raised IOP with a cataract → is the angle open or closed?</p>'
 + L('<strong>Closed:</strong> phacomorphic (intumescent lens, unilateral shallow AC) → lower IOP medically, LPI, then cataract extraction; ectopia lentis / anterior dislocation → pupil block → LPI, lens removal.',
     '<strong>Open:</strong> phacolytic (hypermature cataract, protein-laden macrophages, no KPs) → control IOP, early cataract surgery; lens particle (after surgery or trauma) → steroids, washout of fragments; phacoanaphylactic (granulomatous uveitis after lens injury) → steroids, removal of lens matter.',
     'In all: IOP control (aqueous suppressants, hyperosmotics), steroids, then definitive lens removal; check fellow eye and the angle afterwards.'))
A[28] = (S('Causes of rubeosis') + L('Ischaemic retinopathies: PDR, ischaemic CRVO, ocular ischaemic syndrome (carotid disease), CRAO, chronic RD, radiation, tumours, uveitis.')
 + S('Pathogenesis') + L('Retinal ischaemia releases VEGF → new vessels on the iris and angle → fibrovascular membrane closes the angle (open-angle stage then synechial closure).')
 + S('Stages') + L('Rubeosis iridis → open-angle neovascular glaucoma → angle-closure (zipper-like PAS, ectropion uveae).')
 + S('Management') + L('Treat the cause: intravitreal anti-VEGF (rapid regression) and pan-retinal photocoagulation (definitive); carotid evaluation if no retinal cause.',
        'IOP: aqueous suppressants, atropine and steroids for comfort; avoid miotics and (often) PGAs.', 'Surgery: drainage devices (Ahmed/Baerveldt) preferred; trabeculectomy with MMC after anti-VEGF; cyclophotocoagulation in poor visual potential.',
        '<strong>PDR with dense cataract and high IOP:</strong> anti-VEGF, IOP control, B-scan; then combined phaco + vitrectomy with endolaser (± drainage device or cyclophotocoagulation), or phaco with early indirect PRP.'))
A[31] = (S('Posner–Schlossman syndrome (glaucomatocyclitic crisis)') + L('Recurrent unilateral episodes of very high IOP (40–60 mmHg) with mild anterior uveitis; usually young to middle-aged adults.',
        'Associated with cytomegalovirus in many cases (aqueous PCR).')
 + S('Features') + L('Mild discomfort, haloes; minimal ciliary flush, few fine KPs, open angle, no synechiae, corneal oedema; resolves in days to weeks; normal between attacks.')
 + S('Management') + L('Topical steroids and aqueous suppressants; avoid miotics and (often) PGAs during attacks.', 'If CMV positive: topical ganciclovir gel 0.15% or oral valganciclovir.',
        'Long-term: monitor for chronic glaucoma (cumulative damage); trabeculectomy or drainage surgery if uncontrolled.'))
A[34] = (S('Mechanisms of traumatic glaucoma') + L('Early: hyphaema, trabecular inflammation, angle closure, lens-induced, ghost cell (vitreous haemorrhage).', 'Late: angle recession, PAS, epithelial downgrowth, siderosis, retained foreign body.')
 + S('Angle recession') + L('Tear between the longitudinal and circular fibres of the ciliary muscle; gonioscopy shows a widened ciliary body band, torn iris processes, a whitened scleral spur.',
        'Glaucoma risk rises with more than 180° of recession; may occur years later (scarring of the meshwork); the fellow eye has a higher risk of POAG.')
 + S('Management') + L('Lifelong annual IOP checks; aqueous suppressants and PGAs; miotics are often ineffective and may paradoxically raise IOP.',
        'Laser trabeculoplasty works poorly; trabeculectomy with antimetabolite or a drainage device for uncontrolled IOP.'))
A[35] = (S('Definition') + L('Iridocorneal endothelial syndrome: abnormal corneal endothelium (ICE cells) proliferates and migrates over the angle and iris; unilateral, usually young to middle-aged women; HSV implicated.')
 + S('Types') + L('Chandler syndrome: corneal oedema, mild iris changes (most common).', 'Progressive (essential) iris atrophy: corectopia, iris holes, ectropion uveae.', 'Cogan–Reese (iris naevus) syndrome: pigmented iris nodules.')
 + S('Features') + L('“Beaten-metal” endothelium on slit lamp; specular microscopy shows pleomorphic ICE cells with dark-light reversal; high PAS beyond Schwalbe’s line; glaucoma in about half.')
 + S('Management') + L('Corneal oedema: hypertonic saline, IOP lowering, endothelial keratoplasty (DSAEK/DMEK).', 'Glaucoma: aqueous suppressants; drainage devices (trabeculectomy often fails because the membrane grows over the ostium).'))
A[36] = (S('Pathology') + L('Age-related systemic microfibrillopathy: fibrillary material deposited on the lens, zonules, iris, trabecular meshwork and other tissues; LOXL1 gene variants.',
        'Associated with weak zonules, poor dilation, pigment release and trabecular obstruction.')
 + S('Clinical features') + L('Central disc and peripheral band of material on the anterior capsule with a clear zone; pupillary ruff loss and transillumination defects; Sampaolesi line; phacodonesis.',
        'Glaucoma: higher IOP, larger fluctuation, faster progression than POAG; often asymmetric.')
 + S('Management') + L('Medical: PGAs and combinations; lower target IOP.', 'SLT works well initially (heavy angle pigment).', 'Trabeculectomy with MMC; combined surgery; lens extraction may lower IOP.',
        'Cataract surgery: poor dilation (iris hooks, rings), capsular tension ring for weak zonules, risk of late in-the-bag IOL dislocation.'))
A[38] = (S('Classification of antiglaucoma drugs') + L('Prostaglandin analogues (latanoprost, travoprost, bimatoprost, tafluprost); β-blockers (timolol, betaxolol); α2-agonists (brimonidine, apraclonidine); carbonic anhydrase inhibitors (topical dorzolamide, brinzolamide; oral acetazolamide); parasympathomimetics (pilocarpine); ROCK inhibitors (netarsudil, ripasudil); NO-donating PGA (latanoprostene bunod); EP2 agonist (omidenepag isopropyl); hyperosmotics (mannitol, glycerol).')
 + S('Prostaglandin analogues (latanoprost 0.005% once at night)') + L('Increase uveoscleral (and some trabecular) outflow via matrix metalloproteinases; 25–35% IOP reduction; first line.',
        'Side effects: conjunctival hyperaemia, iris and periocular pigmentation, eyelash growth, prostaglandin-associated periorbitopathy, CME and uveitis reactivation (caution in aphakia).')
 + S('Carbonic anhydrase inhibitors (dorzolamide 2% three times daily)') + L('Reduce bicarbonate and aqueous formation; 15–20% reduction; stinging, bitter taste, corneal decompensation in endothelial disease; sulfonamide.')
 + S('Newer drugs') + L('Netarsudil (trabecular outflow and episcleral venous pressure; conjunctival haemorrhages, cornea verticillata).', 'Latanoprostene bunod, omidenepag, preservative-free and fixed combinations, sustained-release implants (bimatoprost SR).'))
A[39] = (S('Prostaglandin analogues') + L('Local: hyperaemia, iris pigmentation (irreversible), periocular skin darkening, hypertrichosis, periorbitopathy (deep sulcus), CME, reactivation of HSV keratitis and uveitis. Systemic: minimal.')
 + S('β-blockers') + L('Systemic: bradycardia, heart block, bronchospasm (non-selective), masking of hypoglycaemia, fatigue, depression, reduced exercise tolerance, impotence. Local: dry eye, punctate keratopathy.')
 + S('α2-agonists') + L('Brimonidine: allergic follicular conjunctivitis (up to 15–20%), dry mouth, fatigue; contraindicated in infants (CNS depression, apnoea). Apraclonidine: tachyphylaxis, lid retraction.')
 + S('Carbonic anhydrase inhibitors') + L('Topical: stinging, bitter taste, corneal decompensation.', 'Oral: paraesthesia, metabolic acidosis, hypokalaemia, renal stones, Stevens–Johnson syndrome, aplastic anaemia; caution in sulfa allergy and sickle cell disease.')
 + S('Miotics') + L('Brow ache, myopic shift, dim vision, retinal detachment, pupil block in angle closure, cataract.')
 + S('Others and preservatives') + L('BAK: ocular surface disease, failure of later trabeculectomy.', 'Hyperosmotics: heart failure, urinary retention, hyperglycaemia (glycerol in diabetics).'))
A[40] = (S('Concept') + L('Protecting retinal ganglion cells and their axons from death independent of IOP lowering, since some patients progress at low IOP.')
 + S('Mechanisms of ganglion cell death') + L('Excitotoxicity (glutamate), oxidative stress, neurotrophin deprivation, mitochondrial dysfunction, ischaemia, glial activation, apoptosis.')
 + S('Agents and their mechanisms') + L('Brimonidine: α2-agonist; up-regulates neurotrophic factors and anti-apoptotic genes (LoGTS trial: less field progression than timolol in NTG).',
        'Memantine: NMDA antagonist; failed in phase III trials.', 'Nicotinamide (vitamin B3): supports mitochondrial NAD⁺; promising early trials.',
        'Citicoline, calcium channel blockers, ginkgo biloba, neurotrophic factors (ciliary neurotrophic factor implant), stem cells: under study.')
 + S('Status') + L('No neuroprotective drug is yet proven in routine practice; IOP lowering remains the only established treatment.'))
A[42] = (S('Diagnosis') + L('OCT (RNFL, GCC, OCT angiography), AI-assisted disc and field analysis, home and 24-hour tonometry (iCare HOME, contact lens sensors).')
 + S('Medical') + L('ROCK inhibitors, latanoprostene bunod, omidenepag, preservative-free drops, sustained-release implants (bimatoprost SR, travoprost implant).')
 + S('Laser') + L('SLT as first-line (LiGHT trial), micropulse cyclophotocoagulation.')
 + S('Surgery') + L('MIGS: trabecular bypass (iStent, Hydrus), canal-based (GATT, Kahook dual blade, OMNI), suprachoroidal; subconjunctival (XEN, PreserFlo).', 'Newer drainage devices (Paul, Ahmed ClearPath).',
        'Neuroprotection research (nicotinamide).')
 + S('Limitations') + L('Cost and availability in India, modest IOP reduction with MIGS (best in mild to moderate disease), long-term data still limited, structural tests affected by myopia and floor effect in advanced disease.'))
A[45] = (S('Failed trabeculectomy: assess') + L('Cause: encapsulation, episcleral fibrosis, internal ostium blockage (iris, Descemet’s, fibrin), scleral flap fibrosis; gonioscopy and AS-OCT of the bleb.')
 + S('Options') + L('Early failure: digital massage, suture lysis or release, 5-FU injections, bleb needling with 5-FU or MMC.', 'Internal block: Nd:YAG laser to the ostium.',
        'Revision of trabeculectomy at a new site with MMC.', 'Glaucoma drainage device (Ahmed, Baerveldt; Ahmed Baerveldt Comparison and TVT studies).', 'Cyclophotocoagulation (diode or micropulse) for poor visual potential.')
 + S('Refractory (intractable) glaucoma') + L('Neovascular, uveitic, ICE, post-keratoplasty, previous failed surgery, aphakic and paediatric glaucomas.',
        'Drainage devices are first choice in most; antimetabolite-augmented trabeculectomy in selected eyes; cyclodestruction or cyclophotocoagulation when sight is poor; treat the underlying cause (anti-VEGF, inflammation control).'))
A[46] = (S('Shallow AC on day 1 after filtering surgery: approach by IOP') + '<p><strong>Low IOP</strong></p>'
 + L('Bleb leak (Seidel positive): pressure patch, bandage contact lens, aqueous suppressants; resuture if persistent.', 'Over-filtration (Seidel negative, large bleb): cycloplegics, observation, reformation with viscoelastic if lens-cornea touch.',
     'Choroidal detachment (serous): cycloplegics, steroids; drainage if kissing or flat AC.')
 + '<p><strong>High IOP</strong></p>' + L('Pupil block (non-patent iridectomy, iris bombé): laser iridotomy.', 'Malignant glaucoma (aqueous misdirection, patent PI, flat AC centrally and peripherally): cycloplegics, suppressants, YAG hyaloidotomy, vitrectomy.',
     'Suprachoroidal haemorrhage (pain, dark choroidal elevation on B-scan): control pain and IOP, drain later if needed.')
 + S('Grading of flat AC') + L('Grade I: peripheral iris–cornea touch; II: whole iris touches the cornea; III: lens or IOL touches the cornea (urgent reformation).'))
