# OPD Simulator: slit-lamp simulator, 90D/20D fundus simulator and the OPD hub
import sys
sys.path.insert(0, '/home/claude/tools')
import batche as B
import build_generic as G
B.P.clear(); B.V = '20261201'
T = lambda rows, head: ('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>'
                        + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table></div>')
SL_TEACH = T([['Diffuse', 'Lids, conjunctiva, pattern of redness, cornea, iris, pupil', 'Fornix versus ciliary injection; sectoral or violaceous redness; hypopyon, hyphaema'],
              ['Slit beam (optic section)', 'Corneal thickness and shape; anterior chamber depth; cells and flare; the lens layers', 'Keratoconus thinning, van Herick grade, uveitis grading, nuclear colour'],
              ['Cobalt blue with fluorescein', 'Epithelial defects and tear film', 'Abrasion, dendrite with end bulbs, ulcer, punctate staining, Fleischer ring'],
              ['Retroillumination', 'Opacities against the red reflex', 'Posterior subcapsular and cortical cataract, keratoconus reflex'],
              ['Lid eversion', 'Upper tarsal conjunctiva', 'Papillae, giant papillae, follicles, foreign body'],
              ['Phenylephrine 10%', 'Blanches superficial episcleral vessels', 'Episcleritis blanches; scleritis does not']],
             ['Illumination or test', 'What it shows', 'Use it for'])
B.add('slit-lamp-examination-simulator.html', 'cornea', 'POTA',
 'Slit-Lamp Examination Simulator: 18 Cases from Conjunctivitis and Uveitis to Keratitis, Angle Closure and Cataract',
 'Slit-Lamp Simulator',
 'Examine 18 patients at a virtual slit lamp: diffuse light, a movable slit beam (cells, flare, van Herick, corneal thickness, lens), cobalt blue with fluorescein, retroillumination, lid eversion, phenylephrine, corneal sensation and IOP. Diagnose, choose the key sign and the management.',
 [{"f": "Conjunctival vs ciliary injection", "b": ["Fornix-predominant: conjunctivitis", "Circumcorneal flush: keratitis, uveitis, angle closure"]},
  {"f": "Episcleritis vs scleritis", "b": ["Episcleritis blanches with phenylephrine 10%", "Scleritis: violaceous, tender, does not blanch"]},
  {"f": "Uveitis grading (SUN)", "b": ["Count cells in a 1 × 1 mm beam", "Fine KPs vs mutton-fat KPs"]},
  {"f": "Fluorescein patterns", "b": ["Dendrite with terminal bulbs: HSV", "Patch: abrasion; punctate: adenovirus"]},
  {"f": "Van Herick", "b": ["Peripheral AC depth vs corneal thickness", "Grade 1 (<1/4): occludable angle"]}],
 ['American Academy of Ophthalmology. Basic and Clinical Science Course, Section 8: External Disease and Cornea, and Section 9: Uveitis and Ocular Inflammation',
  'Standardization of Uveitis Nomenclature (SUN) Working Group. Am J Ophthalmol 2005',
  'Prajna NV et al. The Mycotic Ulcer Treatment Trial (MUTT I). JAMA Ophthalmol 2013',
  'Herpetic Eye Disease Study Group. Oral acyclovir for herpes simplex virus eye disease. Arch Ophthalmol 2000',
  'Van Herick W, Shaffer RN, Schwartz A. Estimation of width of angle of anterior chamber. Am J Ophthalmol 1969'],
 [('slit-lamp-examination-technique.html', 'Slit-lamp examination technique'), ('fundus-examination-90d-20d-simulator.html', 'Fundus 90D/20D simulator'), ('opd-simulator.html', 'OPD Simulator'), ('diagnostics-lab.html', 'Diagnostics Lab')],
 key=['Start with <strong>diffuse light</strong>: where is the redness, is there discharge, is the cornea clear?',
      'Use the <strong>slit beam</strong> for depth: corneal thickness, the anterior chamber (cells, flare, van Herick) and the lens.',
      '<strong>Cobalt blue with fluorescein</strong> shows what white light misses: abrasions, dendrites, ulcers.',
      '<strong>Evert the lid</strong> for papillae, follicles and foreign bodies; use <strong>phenylephrine</strong> to separate episcleritis from scleritis.',
      'Each case ends with the key test and the management.'],
 lead='Most diagnoses in the eye OPD are made at the slit lamp. This simulator lets you examine 18 patients with the same illuminations you use in clinic, then decide the diagnosis, the key sign and the management.',
 mod='slitlamp', lib='clinicsim',
 how=['Choose a case and read the history. Case titles describe the complaint, not the diagnosis.',
      'Start with diffuse illumination, then switch to the slit beam and move it across the eye with the pointer or a finger.',
      'Use cobalt blue (fluorescein is instilled for you), retroillumination (dilate first), lid eversion, phenylephrine, corneal sensation and IOP as needed.',
      'Answer the three steps: diagnosis, key sign or test, management. The signs are listed at the end.'],
 teach=SL_TEACH + '<p>The slit beam is drawn as an optic section with the light coming from your right: the bright band is the cornea, the dark gap is the anterior chamber, and the band beyond it is the iris or, through the pupil, the lens.</p>',
 mistakes=['Calling every red eye conjunctivitis without looking for a ciliary flush, cells in the beam or a corneal lesion.',
           'Examining a corneal lesion only in white light and missing the fluorescein pattern.',
           'Dilating a patient with a shallow chamber or acute angle closure.',
           'Forgetting to evert the lid after a foreign-body sensation or abrasion.',
           'Starting steroids before excluding herpes simplex or fungal keratitis.'])
FD_TEACH = T([['Lens', '90D at the slit lamp', '20D indirect'], ['Image', 'Inverted and reversed', 'Inverted and reversed'],
              ['Field and magnification', 'Narrower field, high magnification, stereoscopic', 'Wide field, lower magnification, stereoscopic'],
              ['Best for', 'Disc, macula, posterior pole; slit beam for thickness, elevation and holes', 'Periphery to the ora with scleral depression: tears, detachments, peripheral lesions'],
              ['Useful extras', 'Watzke–Allen test for a macular hole; red-free light', 'Scleral depression; examining both eyes through dilated pupils']],
             ['', '90D', '20D'])
B.add('fundus-examination-90d-20d-simulator.html', 'retina', 'POTA',
 'Fundus Examination Simulator with 90D and 20D Lenses: 18 Cases from Diabetic Retinopathy and AMD to Retinal Detachment and Papilloedema',
 'Fundus 90D/20D Simulator',
 'Look around 18 drawn fundi through a 90D lens at the slit lamp and a 20D indirect lens: inverted images, an upright learning aid, a slit beam (Watzke–Allen), red-free light and scleral depression. Diagnose, choose the key test and the management.',
 [{"f": "Both lenses invert the image", "b": ["A lesion at the top of the lens is in the inferior retina"]},
  {"f": "90D", "b": ["Posterior pole in detail", "Slit beam: elevation, thickening, Watzke–Allen"]},
  {"f": "20D", "b": ["Wide field to the periphery", "Scleral depression for tears and the ora"]},
  {"f": "High-risk PDR", "b": ["NVD with haemorrhage: treat urgently"]},
  {"f": "CRAO", "b": ["Cherry-red spot: stroke pathway, ESR/CRP if over 50"]}],
 ['Diabetic Retinopathy Study and ETDRS Research Groups (high-risk characteristics; macular oedema)',
  'DRCR Retina Network. Protocol S (panretinal photocoagulation vs ranibizumab for PDR), JAMA 2015; Protocol T, N Engl J Med 2015',
  'Age-Related Eye Disease Study 2 Research Group. JAMA 2013',
  'Watzke RC, Allen L. Subjective slitbeam sign for macular disease. Am J Ophthalmol 1969',
  'Shields CL et al. Choroidal nevus transformation into melanoma (TFSOM risk factors). Arch Ophthalmol 2009',
  'American Academy of Ophthalmology. Basic and Clinical Science Course, Section 12: Retina and Vitreous'],
 [('indirect-ophthalmoscopy-scleral-depression.html', 'Indirect ophthalmoscopy and scleral depression'), ('ophthalmic-examination-lenses.html', 'Examination lenses'), ('slit-lamp-examination-simulator.html', 'Slit-lamp simulator'), ('opd-simulator.html', 'OPD Simulator')],
 key=['Both the 90D and the 20D give an <strong>inverted, reversed image</strong>; the mini-map shows where you are looking, upright.',
      'Use the <strong>90D</strong> for the disc and macula; turn on the <strong>slit beam</strong> to see thickening, a serous detachment or a macular hole (Watzke–Allen).',
      'Use the <strong>20D</strong> with <strong>scleral depression</strong> for the periphery: tears, detachments and bone spicules hide there.',
      'Red-free light makes haemorrhages and vessels stand out.',
      'Each case ends with the key test and the management.'],
 lead='Fundus examination is a skill of orientation as much as recognition. Look around 18 fundi with a 90D at the slit lamp and a 20D indirect lens, find the lesion, then decide the diagnosis, the key test and the management.',
 mod='funduscopy', lib='clinicsim',
 how=['Choose a case and read the history.',
      'With the 90D, move the pointer or a finger over the lens to look around; use “Centre on disc” and “Centre on fovea” to start.',
      'Turn on the slit beam over the macula, and red-free light for haemorrhages and vessels.',
      'Switch to the 20D for the periphery; add scleral depression to see out to the ora serrata.',
      'Use the upright view only while learning: in clinic the image is always inverted.',
      'Answer the three steps; the signs are listed at the end.'],
 teach=FD_TEACH + '<p>The fundi are original drawings with lesions exaggerated for clarity, not photographs. Confirm real findings with OCT, angiography or ultrasound as the case requires.</p>',
 mistakes=['Examining only the posterior pole in a patient with flashes and floaters.',
           'Forgetting that the image is inverted when describing where a lesion is.',
           'Missing a macular hole without the slit beam or OCT.',
           'Calling a swollen disc papilloedema without checking the other eye, the vision and the history.',
           'Treating toxoplasmosis with steroids alone.'])
# ---- OPD hub ----
def tiles(items): return '<div class="dr-grid">' + ''.join(f'<a class="dr-tile" href="{u}"><strong>{t}</strong><span>{d}</span></a>' for u, t, d in items) + '</div>'
hub = ('<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'
 '<li>Free browser simulators for the eye OPD, in the order you examine a patient.</li><li>Real cases: examine, decide the diagnosis, the key test and the management.</li>'
 '<li>Original drawings and teaching models: they do not replace supervised clinics.</li></ul></div>\n'
 '<p class="lead">A good OPD examination follows the same order every time: vision and refraction, pupils and eye movements, the slit lamp and pressure, then the fundus. These simulators let you practise each step on patients drawn for the purpose, as often as you like.</p>\n'
 '<h2 id="refraction" class="grad-section">1. Vision and refraction</h2>' + tiles([('retinoscopy-simulator-practice.html', 'Retinoscopy', 'Neutralise 36 cases; judge the reflex'), ('focimeter-lensometer-simulator.html', 'Focimeter', 'Read spectacle powers and prism')]) + '\n'
 '<h2 id="pupils-motility" class="grad-section">2. Pupils, eye movements and children’s eyes</h2>' + tiles([('rapd-swinging-flashlight-simulator.html', 'RAPD', 'Swinging flashlight with filter grading'), ('cover-test-simulator.html', 'Cover test', 'Cover–uncover, alternate cover and prisms'), ('strabismus-motility-syndromes-simulator.html', 'Strabismus and motility', '19 cases: nine gazes, head tilt, Duane, Brown, palsies'), ('neuro-ophthalmology-bedside-examination-simulator.html', 'Bedside neuro-ophthalmology', '11 cases: confrontation fields, colour, Amsler, pupils'), ('childrens-eye-examination-simulator.html', 'Children’s eye examination', '10 cases: red reflex, fixation, gratings, ROP')]) + '\n'
 '<h2 id="lids-orbit" class="grad-section">3. Lids, tears and orbit</h2>' + tiles([('watering-eye-syringing-probing-simulator.html', 'Watering eye: syringing and probing', '11 cases: dye tests, syringing, Jones tests, probing'), ('ptosis-examination-simulator.html', 'Ptosis examination', '11 cases: MRD1, levator function, fatigue, pupils'), ('eyelid-lumps-lid-position-simulator.html', 'Lid lumps and lid position', '11 cases: chalazion to sebaceous carcinoma, entropion'), ('proptosis-orbit-examination-simulator.html', 'Proptosis and orbit', '12 cases: Hertel, TED, cellulitis, CCF, tumours')]) + '\n'
 '<h2 id="slit-lamp" class="grad-section">4. Slit lamp, ocular surface, pressure and angle</h2>' + tiles([('slit-lamp-examination-simulator.html', 'Slit-lamp examination', '18 cases: conjunctivitis to uveitis, keratitis, cataract'), ('dry-eye-workup-simulator.html', 'Dry eye work-up', '9 cases: TBUT, Schirmer, staining, meibomian glands'), ('goldmann-applanation-tonometry-simulator.html', 'Applanation tonometry', 'Mires, fluorescein and error sources'), ('gonioscopy-grading-practice.html', 'Gonioscopy', 'Grade 9 angles')]) + '\n'
 '<h2 id="fundus" class="grad-section">5. Fundus</h2>' + tiles([('fundus-examination-90d-20d-simulator.html', 'Fundus with 90D and 20D', '18 cases: DR, AMD, occlusions, holes, RD, discs'), ('fundus-grading-dr-rop-practice.html', 'DR and ROP grading', 'Grade diabetic retinopathy and ROP')]) + '\n'
 '<h2 id="investigations" class="grad-section">6. Reading the investigations</h2><p>OCT, visual fields, topography, biometry and more in the <a href="diagnostics-lab.html">Diagnostics Lab</a>.</p>\n'
 '<h2 id="plan" class="grad-section">A suggested order for new residents</h2><ol><li>Slit lamp: one case a day until you can name the illumination you need before you reach for it.</li><li>Fundus: the normal case first, until you can find the disc, fovea and arcades in the inverted image without the aid.</li>'
 '<li>Pupils and motility: RAPD and cover test, then the nine-gaze cases and the bedside neuro cases.</li><li>Lids and orbit: watering eye and ptosis first (the commonest), then lid lumps and proptosis.</li><li>Pressure, angle and surface: applanation errors, gonioscopy, then the dry eye work-up.</li><li>Refraction: retinoscopy and the focimeter, a few cases each week.</li></ol>\n'
 '<p>For theatre skills, see the <a href="surgery-simulator.html">Surgery Simulator</a> (capsulorhexis, phaco, PCR, suturing, retina, lasers and more).</p>\n')
B.P.append(dict(file='opd-simulator.html', hub='misc', aud='POTA', title='Eye OPD Simulator: Slit Lamp, Fundus (90D/20D), Squint, Ptosis, Watering Eye, Orbit, Dry Eye, Fields and More',
 short='OPD Simulator', desc='Free eye OPD simulators in examination order: refraction, pupils, squint and bedside neuro-ophthalmology; watering eye (syringing and probing), ptosis, lid lumps and proptosis; slit lamp, dry eye, tonometry and gonioscopy; 90D/20D fundus. Over 180 cases.',
 cards=[{"f": "Examination order", "b": ["Vision and refraction, pupils and motility", "Slit lamp and pressure, then fundus"]}, {"f": "Slit lamp", "b": ["Diffuse, slit beam, cobalt blue, retroillumination"]},
        {"f": "Fundus lenses", "b": ["90D: posterior pole; 20D: periphery", "Both invert the image"]}, {"f": "Motility", "b": ["Nine gazes, cover, head tilt"]}, {"f": "Lids and orbit", "b": ["Syringing, MRD1 and levator function, Hertel"]}],
 sources=['Original teaching simulations by Dr Dhaval Patel; see each simulator page for references'],
 related=[('surgery-simulator.html', 'Surgery Simulator'), ('diagnostics-lab.html', 'Diagnostics Lab'), ('first-six-months-ophthalmology-residency.html', 'First 6 Months Track'), ('for-pg-residents.html', 'For PG residents')], body=hub))
if __name__ == '__main__':
    for p in B.P: G.build(B.SITE, p, B.TPL)
    print('built', [p['file'] for p in B.P])
