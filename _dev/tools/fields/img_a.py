from ortho_a import tb
M = []

M.append(dict(n=1, slug='anatomy-for-ophthalmic-imagers', title='Anatomy for Ophthalmic Imagers',
 crno='Ocular anatomy relevant to imaging: retina, choroid, optic disc, macula, vessels, anterior segment',
 k60=['Know the retinal layers on OCT from inside out: ILM, RNFL, GCL, IPL, INL, OPL, ONL, ELM, ellipsoid zone, interdigitation zone, RPE–Bruch’s membrane, choroid.',
      'The fovea is avascular in its centre (foveal avascular zone, about 0.5 mm), so it looks dark on angiography.', 'Retinal vessels feed the inner retina; the choriocapillaris feeds the outer retina; this explains angiography patterns.',
      'The optic disc is about 1.5–1.8 mm across; cup-to-disc ratio and rim are key in glaucoma imaging.'],
 body='''
<h2 class="grad-section">Fundus landmarks</h2>
<ul><li><b>Optic disc:</b> vertically oval, about 1.5–1.8 mm; central cup; neuroretinal rim normally follows the ISNT pattern (inferior thickest, then superior, nasal, temporal).</li><li><b>Macula:</b> about 5.5 mm area centred on the fovea, about 2.5 disc diameters temporal to the disc and slightly below it.</li>
<li><b>Fovea:</b> central pit about 1.5 mm; foveola about 0.35 mm; foveal avascular zone about 0.5 mm.</li><li><b>Vessels:</b> central retinal artery and vein branch into four arcades; arteries are narrower and lighter (artery:vein about 2:3).</li><li><b>Periphery:</b> vortex veins, ora serrata; reached by widefield imaging or montages.</li></ul>
<h2 class="grad-section">Retinal layers (OCT appearance)</h2>
''' + tb(['Layer (inner → outer)', 'Reflectivity on OCT', 'Notes'], [['Internal limiting membrane (ILM)', 'Bright line', 'Vitreoretinal interface; epiretinal membranes lie on it'], ['Retinal nerve fibre layer (RNFL)', 'Bright', 'Thickest near the disc; measured in glaucoma'], ['Ganglion cell layer (GCL)', 'Darker', 'Ganglion cell analysis (often GCL+IPL)'], ['Inner plexiform layer (IPL)', 'Bright', 'Synapses'], ['Inner nuclear layer (INL)', 'Dark', 'Cystoid spaces in macular oedema often here'], ['Outer plexiform layer (OPL)', 'Bright', 'Henle fibres near fovea'], ['Outer nuclear layer (ONL)', 'Dark', 'Photoreceptor nuclei'], ['External limiting membrane (ELM)', 'Thin bright line', 'Integrity predicts vision'], ['Ellipsoid zone (EZ)', 'Bright band', 'Photoreceptor inner segment mitochondria; disruption = damage'], ['Interdigitation zone', 'Fainter band', 'Photoreceptor tips meet RPE'], ['RPE–Bruch’s complex', 'Bright band', 'Drusen, PEDs, atrophy'], ['Choroid and sclera', 'Variable', 'Choroidal thickness (EDI or swept-source)']]) + '''
<h2 class="grad-section">Circulations</h2>
<ul><li><b>Retinal circulation:</b> inner two-thirds of the retina; tight endothelial junctions (inner blood–retinal barrier) keep fluorescein inside normal vessels.</li><li><b>Choroidal circulation:</b> outer retina; fenestrated choriocapillaris leaks fluorescein normally, but the RPE (outer barrier) blocks it, giving a background “choroidal flush”.</li>
<li><b>Retinal plexuses</b> on OCTA: superficial, intermediate and deep capillary plexuses.</li></ul>
<h2 class="grad-section">Anterior segment</h2>
<ul><li>Cornea (layers), anterior chamber, angle (Schwalbe line, trabecular meshwork, scleral spur, ciliary body band), iris, lens.</li><li>Anterior segment OCT and gonio photography image the angle; specular microscopy images endothelial cells.</li></ul>
<p class="small">Go deeper: <a href="retinal-layers-oct-made-easy.html">retinal layers and OCT made easy</a>.</p>
''',
 practice=[('List the OCT retinal layers from inner to outer.', 'ILM, RNFL, GCL, IPL, INL, OPL, ONL, ELM, ellipsoid zone, interdigitation zone, RPE–Bruch, choroid.'),
  ('Why is the fovea dark on angiography?', 'The foveal avascular zone has no retinal capillaries, and macular pigment and taller RPE cells block background fluorescence.'),
  ('Which circulation supplies the outer retina?', 'The choroid (choriocapillaris).'),
  ('What is the ISNT rule?', 'Neuroretinal rim thickness normally inferior > superior > nasal > temporal.'),
  ('Where do cysts of diabetic macular oedema usually sit?', 'Mainly in the inner nuclear and outer plexiform layers.')],
 test=[("The innermost retinal layer on OCT is the:", ["RPE", "ILM", "ONL", "Choroid"], 1, "Vitreoretinal interface."),
  ("The ellipsoid zone corresponds to:", ["Ganglion cells", "Photoreceptor inner segment mitochondria", "RPE nuclei", "Nerve fibres"], 1, "Disruption = damage."),
  ("Foveal avascular zone diameter is about:", ["0.05 mm", "0.5 mm", "5 mm", "15 mm"], 1, "Seen on OCTA."),
  ("The optic disc diameter is about:", ["0.5 mm", "1.5–1.8 mm", "4 mm", "10 mm"], 1, "Vertical oval."),
  ("The outer blood–retinal barrier is formed by:", ["Retinal capillaries", "RPE", "ILM", "Vitreous"], 1, "Tight junctions."),
  ("Choroidal flush on FFA appears because:", ["Retinal vessels leak", "Choriocapillaris is fenestrated", "RPE is absent", "Lens fluoresces"], 1, "Background."),
  ("Artery-to-vein calibre ratio is roughly:", ["1:3", "2:3", "1:1", "3:1"], 1, "Arteries narrower."),
  ("The macula lies relative to the disc:", ["Nasal", "Temporal, about 2.5 disc diameters", "Superior", "Anterior"], 1, "Landmark.")]))

M.append(dict(n=2, slug='photography-optics-principles', title='Photography and Optics Principles for Eye Imaging',
 crno='Photographic science: light, exposure, aperture, depth of field, sensors, colour, illumination and filters',
 k60=['Exposure depends on flash/illumination intensity, aperture and sensor gain (ISO); balance brightness against noise and patient comfort.',
      'Smaller aperture = greater depth of field but less light; larger aperture = shallow focus.', 'Filters select wavelengths: blue excitation and yellow-green barrier filters for fluorescein; red-free (green) for vessels and nerve fibre layer.',
      'Keep files in full resolution with correct metadata (patient ID, eye, date) for comparison over time.'],
 body='''
<h2 class="grad-section">Light and colour</h2>
<ul><li>Visible light about 400–700 nm; shorter wavelengths scatter more in media and are absorbed by macular pigment; longer (red, infrared) penetrate deeper into choroid.</li><li><b>Colour temperature and white balance</b>: set consistently so colours compare over time.</li>
<li><b>Fluorescence:</b> a dye absorbs light of one wavelength (excitation) and emits a longer wavelength (emission). Filters separate them.</li></ul>
<h2 class="grad-section">Exposure</h2>
''' + tb(['Control', 'Effect', 'Trade-off'], [['Illumination/flash power', 'Brighter image', 'Patient discomfort, pupil constriction, reflections'], ['Aperture (f-number)', 'Larger aperture lets in more light', 'Shallower depth of field'], ['Sensor gain (ISO)', 'Brighter image without more light', 'More noise'], ['Exposure time', 'Longer = brighter', 'Motion blur (eye movements)']]) + '''
<ul><li>Use the histogram: avoid clipped highlights (disc) and crushed shadows (periphery).</li><li><b>Depth of field</b> increases with smaller apertures and lower magnification; useful in external and slit-lamp photography.</li></ul>
<h2 class="grad-section">Sensors and files</h2>
<ul><li>Resolution (megapixels), pixel size, dynamic range, bit depth.</li><li>RAW vs JPEG: RAW keeps more data; most fundus systems save to DICOM or proprietary formats.</li><li>Avoid excessive compression; keep originals; any enhancement (contrast, sharpening) is applied to copies and documented.</li></ul>
<h2 class="grad-section">Illumination techniques (slit lamp and external)</h2>
''' + tb(['Technique', 'Use'], [['Diffuse', 'Overview of lids, conjunctiva, cornea'], ['Direct focal (slit beam)', 'Corneal thickness, depth of lesions, anterior chamber'], ['Retro-illumination', 'Lens opacities, corneal deposits, iris transillumination'], ['Specular reflection', 'Endothelium, tear film'], ['Sclerotic scatter', 'Subtle corneal opacities'], ['Tangential', 'Iris surface and raised lesions'], ['Cobalt blue with fluorescein', 'Epithelial defects, Seidel test, contact lens fit']]) + '''
<h2 class="grad-section">Filters in fundus imaging</h2>
<ul><li><b>Red-free (green, about 540 nm):</b> vessels, haemorrhages, nerve fibre layer defects stand out.</li><li><b>Blue (about 490 nm) excitation + yellow-green barrier:</b> fluorescein angiography and autofluorescence (some systems use green excitation for AF).</li>
<li><b>Near-infrared (about 790–835 nm):</b> ICG angiography and infrared reflectance; good through cataract and in dim light.</li></ul>
<h2 class="grad-section">Patient factors</h2>
<p>Pupil size, media clarity (cataract, vitreous haemorrhage), tear film, fixation, comfort and cooperation all affect image quality. Explain each step, keep sessions short and let the patient blink.</p>
<p class="small">Go deeper: <a href="slit-lamp-examination-technique.html">slit-lamp technique</a>, <a href="ophthalmic-imaging-devices-compared.html">imaging devices compared</a>.</p>
''',
 practice=[('How does aperture affect depth of field?', 'Smaller aperture (higher f-number) increases depth of field but reduces light.'),
  ('Why use red-free imaging?', 'Green light increases contrast of vessels, haemorrhages and nerve fibre layer defects.'),
  ('What is fluorescence?', 'Absorption of light at one wavelength and emission at a longer wavelength.'),
  ('Which slit-lamp technique shows lens opacities best?', 'Retro-illumination against the red reflex.'),
  ('Why keep original files unedited?', 'For accurate comparison and medico-legal integrity; edits go on copies.')],
 test=[("Higher ISO gain causes:", ["Less noise", "More noise", "Sharper images", "Larger pupils"], 1, "Trade-off."),
  ("Infrared imaging is useful through:", ["Clear media only", "Cataract and in dim light", "Closed lids", "Metal"], 1, "Penetration."),
  ("Fluorescein excitation light is:", ["Red", "Blue", "Infrared", "UV-C"], 1, "About 490 nm."),
  ("Specular reflection technique images the:", ["Retina", "Endothelium", "Optic disc", "Choroid"], 1, "Mirror reflex."),
  ("Clipped highlights on a histogram mean:", ["Underexposure", "Overexposure with lost detail", "Correct exposure", "Noise"], 1, "Reduce flash."),
  ("Sclerotic scatter shows:", ["Retinal holes", "Subtle corneal opacities", "Lens colour", "IOP"], 1, "Internal reflection."),
  ("Longer exposure times risk:", ["Noise", "Motion blur", "Colour shift", "Overexposure only"], 1, "Eye movements."),
  ("A barrier filter's job is to:", ["Excite dye", "Pass emitted fluorescence and block excitation light", "Dilate pupil", "Focus"], 1, "Separation.")]))

M.append(dict(n=3, slug='fundus-photography-widefield-autofluorescence', title='Fundus Photography, Widefield Imaging and Autofluorescence',
 crno='Fundus imaging: camera types, fields and montages, stereo, widefield, red-free, autofluorescence, artefacts',
 k60=['Good fundus photos need: dilated pupil (if possible), correct working distance and alignment, sharp focus on the retina, no artefacts, correct field and eye labelled.',
      'Standard fields: disc-centred and macula-centred 45°; ETDRS 7-field for diabetic retinopathy research; widefield (up to about 200°) for periphery.', 'Fundus autofluorescence maps lipofuscin in the RPE: bright = stressed RPE, dark = RPE loss (geographic atrophy).',
      'Artefacts (lashes, reflections, dust, eyelid shadows, crescents) should be recognised and avoided.'],
 body='''
<h2 class="grad-section">Camera types</h2>
''' + tb(['Type', 'Features'], [['Mydriatic fundus camera', 'Best quality; 20–50° fields; FFA/ICG capable in many models'], ['Non-mydriatic camera', 'Works with pupils about 3.5–4 mm in a dark room; infrared alignment; widely used for screening'], ['Scanning laser ophthalmoscope (SLO)', 'Laser scanning; confocal; good through small pupils; used in widefield, AF, angiography'], ['Ultra-widefield', 'Up to about 200° in one image; peripheral pathology; some distortion of the periphery'], ['Handheld and smartphone-based', 'Portable; screening and children; variable quality']]) + '''
<h2 class="grad-section">Technique</h2>
<ol><li>Identify patient and eye; enter data correctly.</li><li>Dilate if ordered; explain flash and fixation.</li><li>Adjust chin and forehead rest; align the camera to the pupil; set working distance (crescent artefacts disappear when correct).</li>
<li>Focus on retinal vessels using split lines or auto-focus.</li><li>Direct fixation for the required field (disc, macula, peripheral fields).</li><li>Capture; check each image immediately; repeat if poor.</li></ol>
<h2 class="grad-section">Fields and montages</h2>
<ul><li>Routine: macula-centred and disc-centred 45° per eye.</li><li>Diabetic screening: commonly two fields per eye (macula and disc) in many programmes.</li><li>ETDRS seven standard fields (30°) for research grading of diabetic retinopathy.</li><li>Montage software stitches multiple images for wider views.</li></ul>
<h2 class="grad-section">Stereo photography</h2>
<p>Two images taken from slightly different angles (shifting the camera horizontally or using a stereo separator) give depth when viewed together: useful for disc cupping and macular thickening.</p>
<h2 class="grad-section">Red-free and colour channels</h2>
<p>Red-free (green) images enhance vessels, haemorrhages, microaneurysms and nerve fibre layer defects. Software can also split colour images into channels.</p>
<h2 class="grad-section">Fundus autofluorescence (FAF)</h2>
''' + tb(['Pattern', 'Meaning', 'Examples'], [['Hypo-autofluorescence', 'Loss of RPE/lipofuscin, or blockage', 'Geographic atrophy, haemorrhage, pigment'], ['Hyper-autofluorescence', 'Increased lipofuscin or loss of masking', 'Stressed RPE at GA margins, Best disease, Stargardt flecks, subretinal fluid (chronic)'], ['Normal', 'Dark disc and vessels, dark fovea (macular pigment)', '–']]) + '''
<p>FAF is used to measure geographic atrophy growth (important now that complement inhibitor treatments exist), inherited retinal diseases, and drug toxicity (e.g. hydroxychloroquine patterns).</p>
<h2 class="grad-section">Artefacts</h2>
''' + tb(['Artefact', 'Cause', 'Fix'], [['Bright crescent or haze at edge', 'Wrong working distance or alignment', 'Adjust distance; centre on pupil'], ['Dark shadow at top', 'Eyelid or lashes', 'Hold lid gently; ask patient to open wide'], ['Central bright spot', 'Corneal reflex/dust on lens', 'Clean lens; realign'], ['Overall blur', 'Focus, cataract, movement, dry cornea', 'Refocus, blink, lubricate, dilate'], ['Dark image', 'Small pupil, low flash', 'Dilate; adjust exposure']]) + '''
<p class="small">Go deeper: <a href="fundus-photography.html">fundus photography</a>, <a href="geographic-atrophy-complement-inhibitors.html">geographic atrophy treatments</a>.</p>
''',
 practice=[('How do you remove a crescent artefact?', 'Correct the working distance and centre the camera on the pupil.'),
  ('What does hypo-autofluorescence in geographic atrophy mean?', 'Loss of RPE and its lipofuscin.'),
  ('What are the ETDRS seven fields used for?', 'Standardised research grading of diabetic retinopathy.'),
  ('Why is red-free imaging useful in diabetic retinopathy?', 'It highlights microaneurysms, haemorrhages and vessels.'),
  ('What minimum pupil size do many non-mydriatic cameras need?', 'About 3.5–4 mm.')],
 test=[("Ultra-widefield imaging captures up to about:", ["30°", "200°", "360°", "10°"], 1, "Periphery."),
  ("Lipofuscin is imaged by:", ["FFA", "Fundus autofluorescence", "OCTA", "B-scan"], 1, "Natural fluorophore."),
  ("A dark top edge on a fundus photo is usually from:", ["Cataract", "Eyelid or lashes", "Glaucoma", "Flash"], 1, "Lift lid gently."),
  ("Stereo fundus photos assess:", ["Colour", "Depth (cupping, thickening)", "IOP", "Field"], 1, "Two angles."),
  ("SLO imaging uses:", ["Flash only", "A scanning laser", "Ultrasound", "X-ray"], 1, "Confocal."),
  ("Normal FAF shows the fovea as:", ["Bright", "Dark (macular pigment)", "Absent", "Red"], 1, "Masking."),
  ("Diabetic screening programmes commonly capture:", ["10 fields", "Two fields per eye", "No fields", "Only disc"], 1, "Macula and disc."),
  ("Blur from a dry cornea is fixed by:", ["Higher flash", "Blinking or lubricant", "Lower ISO", "Changing field"], 1, "Tear film.")]))

M.append(dict(n=4, slug='anterior-segment-external-gonio-photography', title='Anterior Segment, External and Gonio Photography',
 crno='Slit-lamp photography, external and facial photography, gonio photography, specular and corneal imaging, smartphone imaging',
 k60=['Slit-lamp photography combines illumination technique, magnification and background light to show the lesion clearly.', 'External photos: standard views (primary gaze, gazes, profile), consistent background and lighting, scale reference.',
      'Gonio photography needs a gonioscopy lens and coupling gel; angle structures are photographed in each quadrant.', 'Smartphone adapters are practical but require consent, secure storage and consistent technique.'],
 body='''
<h2 class="grad-section">Slit-lamp photography</h2>
<ul><li>Choose the illumination (Module 2) to suit the lesion: diffuse for overview, slit for depth, retro for lens opacities, cobalt blue with fluorescein for staining.</li><li>Use background illumination to show context; adjust beam angle to avoid reflections.</li>
<li>Take an overview first, then details at higher magnification.</li><li>Fluorescein staining: instil dye, wait, use cobalt blue with a yellow barrier filter on the camera for best contrast.</li></ul>
<h2 class="grad-section">External and facial photography</h2>
''' + tb(['View', 'Use'], [['Primary gaze, both eyes, eyebrow to cheek', 'Ptosis, lid position, proptosis'], ['Nine gaze positions', 'Strabismus and motility'], ['Profile and worm’s-eye (chin up) views', 'Proptosis'], ['Close-up of lesion with ruler', 'Lid tumours, size'], ['Before and after surgery', 'Same lighting, distance, head position']]) + '''
<p>Use a plain neutral background, even lighting, the same camera distance and head position, and a scale. Remove spectacles unless needed.</p>
<h2 class="grad-section">Gonio photography</h2>
<ul><li>Topical anaesthetic; gonio lens with coupling gel (or non-coupling lens); dim room; patient looks straight.</li><li>Photograph each quadrant; identify Schwalbe line, trabecular meshwork, scleral spur, ciliary body band; note pigment, synechiae, new vessels, recession.</li>
<li>Clean and disinfect the lens after each patient.</li></ul>
<h2 class="grad-section">Corneal and endothelial imaging</h2>
<ul><li>Specular microscopy: endothelial cell density and shape (see <a href="specular-microscopy-reference.html">reference</a>).</li><li>Confocal microscopy: corneal layers in vivo (Acanthamoeba cysts, fungal hyphae, nerves).</li><li>Corneal topography and tomography (Module 9).</li></ul>
<h2 class="grad-section">Smartphone imaging</h2>
<ul><li>Slit-lamp adapters and handheld fundus attachments; quick documentation and teleconsultation.</li><li>Consent, secure institutional storage (not personal galleries or messaging apps), de-identification for teaching.</li></ul>
''',
 practice=[('Which illumination shows a posterior subcapsular cataract best?', 'Retro-illumination.'),
  ('What views are taken for ptosis documentation?', 'Primary gaze, up and down gaze, close-up of lids with a scale.'),
  ('What structures are identified on gonio photos?', 'Schwalbe line, trabecular meshwork, scleral spur, ciliary body band.'),
  ('Why use a yellow barrier filter for fluorescein slit-lamp photos?', 'It blocks blue light and enhances the green fluorescence.'),
  ('How should smartphone clinical images be stored?', 'In secure institutional systems with consent, not in personal galleries or messaging apps.')],
 test=[("A ruler in external photos provides:", ["Decoration", "Scale", "Colour balance", "Focus"], 1, "Measurement."),
  ("Before-and-after photos should use:", ["Different lighting", "Identical lighting, distance and position", "Filters", "Flash only after"], 1, "Comparison."),
  ("Gonio photography requires:", ["No lens", "A gonioscopy lens", "OCT only", "B-scan"], 1, "Angle view."),
  ("Confocal microscopy can show:", ["Retinal detachment", "Acanthamoeba cysts and fungal hyphae", "IOP", "Visual field"], 1, "Cornea."),
  ("Fluorescein-stained epithelial defects appear:", ["Red", "Green under cobalt blue", "Black", "White"], 1, "Staining."),
  ("Proptosis is best shown by:", ["Primary gaze only", "Profile and worm's-eye views", "Fundus", "Gonio"], 1, "Projection."),
  ("A gonio lens should be:", ["Reused unclean", "Cleaned and disinfected after each patient", "Discarded daily", "Dry"], 1, "Infection control."),
  ("Clinical photos shared on personal messaging apps:", ["Are fine", "Breach privacy policies", "Are required", "Improve care"], 1, "Security.")]))

M.append(dict(n=5, slug='oct-principles-technique-artefacts', title='OCT Principles, Scanning Technique and Artefacts',
 crno='Optical coherence tomography: physics, time-domain vs spectral-domain vs swept-source, scan protocols, signal quality and artefacts',
 k60=['OCT uses low-coherence interferometry: it measures echo time delay of reflected light, like ultrasound with light.', 'Spectral-domain (about 840 nm) is fast with about 5 µm axial resolution; swept-source (about 1,050 nm) penetrates deeper into the choroid.',
      'Use the right protocol: macular cube, line or radial scans, RNFL circle, ONH and ganglion cell scans, anterior segment.', 'Check signal strength, centration and segmentation before accepting a scan.'],
 body='''
<h2 class="grad-section">Physics in brief</h2>
<ul><li>A low-coherence light source is split into a reference arm and sample arm; reflections from tissue interfere with reference light; depth is calculated from interference.</li><li><b>Axial resolution</b> depends on the light source bandwidth (wider = finer); <b>lateral resolution</b> on optics and pupil.</li>
<li>A-scan = one depth profile; B-scan = cross-section from many A-scans; volume (cube) = many B-scans.</li></ul>
''' + tb(['Type', 'Wavelength', 'Speed', 'Strengths'], [['Time-domain (older)', '~820 nm', 'Slow (hundreds of A-scans/s)', 'Historical'], ['Spectral-domain (SD-OCT)', '~840 nm', 'Tens of thousands of A-scans/s', 'High resolution retina; widely used'], ['Swept-source (SS-OCT)', '~1,050 nm', '100,000+ A-scans/s', 'Deeper choroid, less affected by cataract, wide scans']]) + '''
<ul><li><b>Enhanced depth imaging (EDI):</b> moves the zero-delay line to the choroid for better choroidal views on SD-OCT.</li><li><b>Eye tracking and averaging</b> reduce noise and motion; follow-up mode rescans the same location.</li></ul>
<h2 class="grad-section">Scan protocols</h2>
''' + tb(['Protocol', 'Use'], [['Macular cube / volume', 'Thickness maps, fluid, follow-up of AMD, DME'], ['High-resolution line or radial scans', 'Detail of holes, membranes, CNV'], ['RNFL circle scan (about 3.4–3.5 mm diameter around the disc)', 'Glaucoma'], ['Ganglion cell analysis', 'Early glaucoma, neuro-ophthalmology'], ['ONH volume / BMO-MRW', 'Disc analysis'], ['Anterior segment OCT', 'Angle, cornea, LASIK flaps, ICL vault']]) + '''
<h2 class="grad-section">Technique</h2>
<ol><li>Enter patient data correctly (date of birth matters for normative comparison).</li><li>Dim room; dilate if needed (many devices work without); patient blinks before each scan.</li><li>Align the pupil; adjust focus for refractive error; centre on fovea or disc; optimise polarisation/signal.</li>
<li>Use eye tracking; capture; check image quality and segmentation immediately; repeat if needed.</li><li>For follow-up, use the same protocol and registration to baseline.</li></ol>
<h2 class="grad-section">Artefacts</h2>
''' + tb(['Artefact', 'Cause', 'What to do'], [['Low signal strength', 'Dry cornea, cataract, small pupil, poor focus', 'Blink, lubricate, refocus, dilate'], ['Segmentation error', 'Pathology, low signal, high myopia', 'Check B-scans; manual correction if allowed'], ['Decentration', 'Poor fixation or alignment', 'Re-centre; use follow-up registration'], ['Motion artefact', 'Eye movements, blinks', 'Tracking, repeat'], ['Mirror artefact', 'Image near/past zero-delay line', 'Reposition'], ['Floater shadows', 'Vitreous opacities', 'Ask patient to move eyes then rescan'], ['Out-of-normative-database', 'High myopia, unusual discs, children, ethnicity', 'Interpret with caution']]) + '''
<p class="small">Go deeper: <a href="retinal-layers-oct-made-easy.html">retinal layers and OCT</a>, <a href="ophthalmic-imaging-devices-compared.html">imaging devices compared</a>.</p>
''',
 practice=[('What determines OCT axial resolution?', 'The bandwidth (coherence length) of the light source.'),
  ('Why does swept-source OCT image the choroid better?', 'Its longer wavelength (~1,050 nm) penetrates deeper and scatters less.'),
  ('What is EDI?', 'Enhanced depth imaging: placing the zero-delay line near the choroid on SD-OCT.'),
  ('Why is the date of birth important for OCT?', 'Normative database comparisons are age-adjusted.'),
  ('Name three causes of low OCT signal.', 'Dry cornea, cataract, small pupil (also poor focus, media opacity).')],
 test=[("OCT is based on:", ["Ultrasound", "Low-coherence interferometry", "X-ray", "MRI"], 1, "Light echo."),
  ("A B-scan in OCT is:", ["One depth profile", "A cross-sectional image", "A colour photo", "A field test"], 1, "Many A-scans."),
  ("SD-OCT commonly uses light around:", ["400 nm", "840 nm", "1,550 nm", "10 µm"], 1, "Near infrared."),
  ("RNFL circle scans are centred on the:", ["Fovea", "Optic disc", "Periphery", "Lens"], 1, "Glaucoma."),
  ("Segmentation errors are checked by:", ["Looking at the thickness map only", "Reviewing the B-scans", "Ignoring", "Printing"], 1, "Always."),
  ("Eye tracking reduces:", ["Resolution", "Motion artefacts", "Cost", "Signal"], 1, "Stability."),
  ("Normative databases may mislead in:", ["Average adults", "High myopes and children", "All patients", "None"], 1, "Outside range."),
  ("Anterior segment OCT measures:", ["Choroid", "Angle and corneal thickness", "RNFL", "Retinal vessels"], 1, "Front of eye.")]))
