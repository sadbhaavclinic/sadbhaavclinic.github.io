from ortho_a import tb
M = []

M.append(dict(n=6, slug='non-optical-aids-lighting-contrast', title='Non-Optical Aids, Lighting, Contrast and the Home',
 crno='Non-optical strategies: lighting, contrast enhancement, glare control and filters, large print, tactile aids, home safety',
 k60=['Light: more light on the task (often 2–3 times more than younger people need), positioned to avoid glare.', 'Contrast: dark on light (or reversed), bold lines, contrasting tape on step edges, plain backgrounds.',
      'Glare control: filters (tinted lenses), visors, side shields, matt surfaces.', 'Home safety reduces falls: clear pathways, handrails, good stair lighting, contrasting edges.'],
 body='''
<h2 class="grad-section">Lighting</h2>
<ul><li>Older eyes need more light; low vision eyes often need even more, but some conditions (albinism, cone dystrophy, aniridia) need less glare.</li><li>Task lamps with adjustable arms (LED, cool to touch) close to the work, from the side of the better eye.</li>
<li>Even background lighting to avoid strong contrasts between bright tasks and dark rooms; night lights for corridors and bathrooms.</li><li>Daylight is good but avoid direct sun on the page or screen.</li></ul>
<h2 class="grad-section">Contrast</h2>
<ul><li>Black text on white or yellow paper, or reversed (white on black) for glare-sensitive users.</li><li>Bold-lined paper, felt-tip pens, large-button phones, high-contrast keyboards.</li><li>Kitchen: white plate on dark mat, dark cup for milk, contrasting chopping boards.</li><li>Steps and edges: contrasting tape; switches and sockets contrasting with walls.</li></ul>
<h2 class="grad-section">Filters and glare control</h2>
''' + tb(['Filter', 'Possible benefit'], [['Yellow / amber', 'Contrast enhancement, reduced blue scatter (e.g. cataract, AMD)'], ['Orange / red', 'Photophobia in cone dystrophies, achromatopsia, RP (some users)'], ['Grey / neutral', 'General glare reduction outdoors'], ['Polarised', 'Reflected glare from water and roads']]) + '''
<p>Let the person try filters in real conditions (indoors, outdoors, bright and dull days). Side shields and caps with visors help a lot.</p>
<h2 class="grad-section">Large print and tactile aids</h2>
<ul><li>Large print books, bills and bank statements (ask providers), large-print playing cards, talking watches, clocks and scales.</li><li>Tactile markers (raised dots) on appliance dials and medicine bottles; rubber bands to tell bottles apart.</li><li>Signature guides and writing frames; needle threaders; liquid level indicators.</li></ul>
<h2 class="grad-section">Home safety and falls</h2>
<ul><li>Remove loose rugs and clutter; good stair and bathroom lighting; grab rails; contrasting edges.</li><li>Organise items in fixed places; label with large print or tactile markers.</li><li>Combine vision advice with falls prevention programmes.</li></ul>
''',
 practice=[('How should a reading lamp be positioned?', 'Close to the task, from the side of the better eye, avoiding glare into the eyes.'),
  ('Give two contrast tips for the kitchen.', 'White plate on a dark mat; dark cup for milk (contrasting chopping boards).'),
  ('Which conditions often need less light and glare control?', 'Albinism, cone dystrophy, aniridia.'),
  ('What is a liquid level indicator?', 'A device that beeps or vibrates when a cup is nearly full.'),
  ('Name three home safety changes.', 'Remove rugs/clutter, good stair lighting, contrasting step edges (grab rails).')],
 test=[("Older people generally need:", ["Less light", "More light on the task", "Darkness", "Coloured light only"], 1, "Ageing eye."),
  ("Reversed contrast (white on black) can help:", ["Nobody", "Glare-sensitive users", "Only children", "Only myopes"], 1, "Less glare."),
  ("Contrasting tape on step edges reduces:", ["Cost", "Falls", "Glare", "Noise"], 1, "Safety."),
  ("Orange-red filters may help in:", ["Myopia", "Cone dystrophy photophobia", "Presbyopia", "Keratoconus"], 1, "Trial."),
  ("Tactile dots on appliance dials are:", ["Optical aids", "Non-optical tactile aids", "Electronic aids", "Telescopes"], 1, "Touch."),
  ("A visor cap mainly reduces:", ["Contrast", "Overhead glare", "Magnification", "Colour"], 1, "Glare control."),
  ("Filters should be tried:", ["Only in the clinic room", "In real lighting conditions", "Never", "At night only"], 1, "Real use."),
  ("Night lights in corridors help prevent:", ["Myopia", "Falls", "Glare", "Cataract"], 1, "Safety.")]))

M.append(dict(n=7, slug='electronic-digital-aids-accessibility', title='Electronic and Digital Aids, Accessibility and Braille',
 crno='Video magnifiers, smartphones and tablets, screen readers, OCR, AI apps, computers, Braille and audio',
 k60=['Video magnifiers (CCTV): variable magnification, contrast reversal, colour modes; desktop for reading and writing, portable for travel.', 'Smartphones are powerful low vision tools: magnifier app, zoom, large text, high contrast, voice assistants, screen readers (TalkBack, VoiceOver).',
      'OCR and AI apps read printed text aloud and describe scenes; teach privacy and accuracy limits.', 'Braille and audio remain essential for people with very little vision; start early in children.'],
 body='''
<h2 class="grad-section">Video magnifiers</h2>
<ul><li><b>Desktop:</b> large screen, magnification from about 2× to 60×+, X-Y table, line markers, writing under the camera.</li><li><b>Portable/handheld:</b> 3.5–10 inch screens, freeze frame, for shopping and labels.</li>
<li><b>Distance-capable</b> cameras for classrooms; <b>head-mounted displays</b> (emerging).</li><li>Choose by tasks, screen size, controls the person can manage, and budget.</li></ul>
<h2 class="grad-section">Smartphones and tablets</h2>
''' + tb(['Feature', 'Use'], [['Camera magnifier with light and filters', 'Labels, menus, prices'], ['Zoom and display size, bold text, high contrast, colour inversion', 'Readability'], ['Screen readers (TalkBack on Android, VoiceOver on iOS)', 'Full phone use without sight'], ['Voice assistants and dictation', 'Calls, messages, reminders'], ['OCR and AI description apps', 'Reading documents, identifying money and objects, describing scenes'], ['Navigation apps', 'Walking routes, bus information']]) + '''
<p>Many free apps exist (including Indian language support); teach one or two well rather than many. Note privacy (photos of documents) and accuracy (AI can be wrong; verify money and medicine labels).</p>
<h2 class="grad-section">Computers</h2>
<ul><li>Built-in magnifiers and screen readers (Windows Narrator and Magnifier, macOS VoiceOver and Zoom); third-party screen readers such as NVDA (free) and JAWS.</li><li>Large-print or high-contrast keyboards; touch typing training.</li><li>Accessible documents (real text, headings) work far better with screen readers than scanned images.</li></ul>
<h2 class="grad-section">Braille and audio</h2>
<ul><li>Braille: six-dot cells; Grade 1 (letter by letter) and Grade 2 (contracted); Bharati Braille for Indian languages.</li><li>Refreshable Braille displays connect to computers and phones.</li><li>Audio books (e.g. DAISY format), talking books libraries, podcasts, newspapers by audio.</li></ul>
<h2 class="grad-section">Choosing technology</h2>
<ol><li>Match to tasks and goals.</li><li>Check vision, hearing, dexterity and learning ability.</li><li>Trial before buying; consider cost and support available.</li><li>Train and follow up; update as vision or technology changes.</li></ol>
''',
 practice=[('What are the advantages of a desktop video magnifier?', 'High variable magnification, contrast reversal, colour modes, writing under the camera.'),
  ('Name the built-in screen readers on Android and iOS.', 'TalkBack (Android) and VoiceOver (iOS).'),
  ('What cautions apply to AI reading apps?', 'Privacy of photographed documents and possible errors; verify money and medicine labels.'),
  ('What is Bharati Braille?', 'Braille adapted for Indian languages.'),
  ('Why are accessible documents important?', 'Screen readers read real text and headings, not scanned images.')],
 test=[("CCTV in low vision refers to:", ["Security cameras", "Video magnifiers", "TV only", "CT scans"], 1, "Closed-circuit TV magnifiers."),
  ("Contrast reversal on video magnifiers shows:", ["Colour photos", "White text on black", "Bigger fonts only", "Audio"], 1, "Glare reduction."),
  ("NVDA is:", ["A magnifier lens", "A free screen reader for Windows", "A telescope", "A filter"], 1, "Software."),
  ("VoiceOver is the screen reader for:", ["Android", "Apple devices", "Windows only", "Linux only"], 1, "iOS/macOS."),
  ("OCR apps:", ["Magnify only", "Convert printed text to speech/text", "Measure fields", "Treat disease"], 1, "Reading."),
  ("Grade 2 Braille is:", ["Letter by letter", "Contracted", "Printed large", "Audio"], 1, "Abbreviations."),
  ("DAISY is a format for:", ["Video", "Accessible audio books", "Photos", "Prescriptions"], 1, "Talking books."),
  ("Before buying expensive technology the user should:", ["Buy immediately", "Trial it for their tasks", "Avoid training", "Ignore support"], 1, "Fit to need.")]))

M.append(dict(n=8, slug='rehabilitation-training-eccentric-viewing-mobility', title='Rehabilitation Training: Eccentric Viewing, Scanning, Daily Living and Mobility',
 crno='Visual skills training, activities of daily living, orientation and mobility basics, sighted guide',
 k60=['Eccentric viewing: teach the person to look slightly away so the image falls on a healthy retinal area (PRL).', 'Steady-eye strategy: with strong magnifiers, keep the eye still and move the text.',
      'Daily living skills: cooking, money, medicines, grooming, labelling and organisation.', 'Orientation and mobility: sighted guide, long cane, protective techniques, safe road crossing, by trained instructors.'],
 body='''
<h2 class="grad-section">Eccentric viewing (central scotoma)</h2>
<ol><li>Explain the blind spot and why looking “off-centre” helps.</li><li>Find the best direction (clock-face method: look at numbers around a central target until it is clearest), or use microperimetry PRL.</li><li>Practise with single letters, then words, then sentences; then real tasks.</li><li>Short frequent sessions; progress is gradual.</li></ol>
<h2 class="grad-section">Steady-eye strategy</h2>
<p>With high-power spectacle or stand magnifiers, keep the eye and head still in the best viewing position and move the text across; prevents losing the place.</p>
<h2 class="grad-section">Scanning and tracking</h2>
<ul><li>For field loss: systematic left-to-right and top-to-bottom scanning, landmarks on the page, head turns towards the blind side.</li><li>Tracking moving objects with telescopes; tracing lines on charts or maps.</li></ul>
<h2 class="grad-section">Activities of daily living (ADL)</h2>
''' + tb(['Area', 'Strategies'], [['Medicines', 'Large-print labels, tactile marks, pill organisers, talking devices, pharmacist blister packs'], ['Money', 'Fold notes by denomination, coin purse sections, apps that identify currency (with caution)'], ['Cooking', 'Contrasting boards, measuring tools with large markings, talking timers, safe knife skills, oven gloves'], ['Self-care', 'Organised spaces, magnifying mirrors, contrasting towels'], ['Communication', 'Big-button phones, voice assistants, signature guides'], ['Leisure', 'Large-print games, audio books, adapted sports']]) + '''
<h2 class="grad-section">Orientation and mobility (O&amp;M)</h2>
<ul><li><b>Sighted guide:</b> person holds the guide’s arm just above the elbow, walks half a step behind; guide describes steps, doors and narrow spaces.</li><li><b>Protective techniques:</b> upper and lower arm protection indoors; trailing walls.</li>
<li><b>Long cane:</b> identification cane, guide cane and long cane (two-point touch, constant contact) taught by O&amp;M specialists; white cane is recognised as a mobility aid.</li><li>Guide dogs are uncommon in India; electronic travel aids (smart canes) exist.</li><li>Route planning, landmarks, public transport training, road crossing safety.</li></ul>
<h2 class="grad-section">Who provides rehabilitation?</h2>
<p>Low vision optometrists, rehabilitation therapists, O&amp;M instructors, occupational therapists, special educators, NGOs and blind welfare organisations. Refer early rather than waiting until vision is very poor.</p>
''',
 practice=[('How do you teach eccentric viewing?', 'Explain, find the best direction (clock face or PRL), practise from letters to text to tasks in short sessions.'),
  ('What is the steady-eye strategy?', 'Keep the eye still at the best viewing position and move the text, used with strong magnifiers.'),
  ('Describe the sighted guide technique.', 'Hold the guide’s arm just above the elbow and walk half a step behind; guide describes obstacles.'),
  ('Name two medicine management strategies.', 'Large-print or tactile labels; pill organisers or pharmacist blister packs.'),
  ('Who teaches long cane skills?', 'Orientation and mobility specialists.')],
 test=[("Eccentric viewing uses:", ["The fovea", "A preferred retinal locus outside the scotoma", "The blind spot", "Peripheral only for colour"], 1, "PRL."),
  ("The clock-face method helps find:", ["Time", "Best viewing direction", "IOP", "Field"], 1, "Eccentric viewing."),
  ("Steady-eye strategy means:", ["Moving the eye along text", "Moving the text with the eye still", "Closing one eye", "Using a telescope"], 1, "High-power aids."),
  ("A long cane technique is:", ["Two-point touch", "Head tilt", "Prism", "Steady eye"], 0, "O&M."),
  ("Folding notes differently helps with:", ["Cooking", "Identifying money", "Reading", "Medicines"], 1, "ADL."),
  ("Trailing technique involves:", ["Following a wall with the back of the hand", "Running", "Using a telescope", "Closing eyes"], 0, "Indoor orientation."),
  ("Referral for rehabilitation should be:", ["Only when blind", "Early, when function is affected", "Never", "After 10 years"], 1, "Earlier is better."),
  ("A talking timer is useful in:", ["Mobility", "Cooking", "Reading", "Telescopes"], 1, "ADL.")]))

M.append(dict(n=9, slug='children-education-psychosocial', title='Children, Education, Older Adults and Psychosocial Care',
 crno='Paediatric low vision and education, older adults and multiple disabilities, psychological impact, Charles Bonnet syndrome, family support',
 k60=['Children: early intervention, functional vision assessment, glasses first, then aids and classroom adaptations; involve parents and teachers.', 'Inclusive education under the RPwD Act and the Right to Education: large print, seating, accessible materials, Braille when needed.',
      'Older adults often have hearing, memory and mobility problems too: simplify aids and involve carers.', 'Depression is common after vision loss; screen and refer. Charles Bonnet syndrome (seeing things with insight) needs explanation and reassurance.'],
 body='''
<h2 class="grad-section">Children with low vision</h2>
<ul><li>Causes: CVI, optic atrophy, albinism, retinal dystrophies, ROP, congenital cataract and glaucoma sequelae, coloboma, nystagmus.</li><li>Assessment adapted to age (preferential looking, Lea, Cardiff), functional observation at home and school.</li><li>Children have large accommodation: many read very close without aids; do not discourage holding books close.</li>
<li>Tools: glasses, tints, hand and stand magnifiers, distance telescopes for board work, tablets and video magnifiers, large-print books, Braille if needed, slanted desks.</li><li>Early intervention programmes for infants: visual stimulation, parent guidance, developmental support.</li></ul>
<h2 class="grad-section">Education</h2>
<ul><li>Inclusive education with resource support; special schools where needed.</li><li>Classroom adaptations: seating near the board (or with a telescope/camera), good lighting without glare, enlarged or digital materials, extra exam time, scribes or readers as per rules, oral exams where appropriate.</li><li>Communication with teachers: written report of vision, what helps, and safety needs (sports, labs).</li></ul>
<h2 class="grad-section">Older adults and multiple disabilities</h2>
<ul><li>Hearing loss with vision loss (dual sensory loss): use good lighting for lip reading, hearing aids, tactile and vibrating devices.</li><li>Dementia: simple single-function aids, carers trained, routines.</li><li>Arthritis and tremor: stand or electronic magnifiers, large grips.</li><li>Falls prevention: combined approach with physiotherapy and home safety.</li></ul>
<h2 class="grad-section">Psychosocial care</h2>
<ul><li>Vision loss brings grief, anxiety, depression, loss of independence and roles. Ask about mood; use simple screening questions; refer for counselling or medical care.</li><li><b>Charles Bonnet syndrome:</b> vivid visual hallucinations (patterns, people, faces) in people with vision loss who know they are not real. Explain it is common and not a mental illness; strategies: change lighting, blink or move eyes, look away.</li>
<li>Peer support groups, family education, vocational rehabilitation.</li></ul>
<p class="small">Go deeper: <a href="living-with-low-vision.html">living with low vision</a>, <a href="mbbs-paediatric-eye-leukocoria-rop.html">children’s eye conditions</a>.</p>
''',
 practice=[('Why might children with low vision read very close?', 'Their large accommodation provides relative distance magnification; it does not harm their eyes.'),
  ('List three classroom adaptations.', 'Seating near the board or telescope, good lighting, enlarged or digital materials (also extra exam time).'),
  ('What is Charles Bonnet syndrome?', 'Visual hallucinations with insight in people with vision loss.'),
  ('How do you help someone with dual sensory loss?', 'Good lighting for lip reading, hearing aids, tactile and vibrating devices.'),
  ('Why screen for depression?', 'It is common after vision loss and treatable; it affects rehabilitation.')],
 test=[("A child holding books very close should:", ["Be stopped", "Be allowed; it is a useful strategy", "Be patched", "Be given minus lenses"], 1, "Accommodation."),
  ("Cerebral visual impairment is common in children with:", ["Myopia", "Neurological conditions", "Keratoconus", "Dry eye"], 1, "Brain-based."),
  ("Distance board work can be helped by:", ["Stand magnifier", "Telescope or camera-to-tablet", "Typoscope", "Pinhole"], 1, "Distance."),
  ("Charles Bonnet hallucinations occur with:", ["Psychosis", "Insight", "Fever", "Drugs only"], 1, "Reassure."),
  ("Dual sensory loss means:", ["Two eyes affected", "Vision and hearing loss together", "Two diseases", "Double vision"], 1, "Deafblind spectrum."),
  ("Exam accommodations for students with low vision may include:", ["Less time", "Extra time, enlarged papers, scribes as per rules", "No exams", "Group exams"], 1, "Inclusion."),
  ("Single-function simple aids suit:", ["Young tech users", "People with dementia", "Pilots", "Nobody"], 1, "Simplify."),
  ("Peer support groups help with:", ["Refraction", "Emotional adjustment", "IOP", "Surgery"], 1, "Psychosocial.")]))

M.append(dict(n=10, slug='services-policy-law-practice', title='Low Vision Services, Policy, Law and Professional Practice',
 crno='Service models, referral pathways, multidisciplinary teams, Indian policy and law, benefits, certification, outcomes',
 k60=['Services are needed at primary, secondary and tertiary levels; Indian guidelines (2024) describe staffing and equipment for each.', 'Referral should happen when vision affects daily life, not only when nothing more can be done medically.',
      'Rights of Persons with Disabilities Act, 2016: 21 disabilities including blindness and low vision; reservations, accessibility, education rights; UDID card.', 'Credentials: ACVREP (USA) certifies low vision therapists (CLVT), vision rehabilitation therapists (CVRT) and O&M specialists (COMS).'],
 body='''
<h2 class="grad-section">Service models</h2>
''' + tb(['Level', 'Services'], [['Primary (vision centres, community)', 'Identify and refer; basic aids (simple magnifiers); counselling; awareness'], ['Secondary (district hospitals)', 'Low vision assessment by trained optometrist; range of optical and non-optical aids; basic training'], ['Tertiary (eye institutes)', 'Comprehensive assessment, electronic aids, rehabilitation therapy, O&M, paediatric and education services, research and training']]) + '''
<p>Indian guidelines for setting up low vision and rehabilitation services (published in 2024) describe staff, equipment and referral at each level. Outreach and home visits extend reach.</p>
<h2 class="grad-section">Multidisciplinary team</h2>
<p>Ophthalmologist, low vision optometrist, rehabilitation therapist, O&amp;M specialist, occupational therapist, special educator, counsellor/social worker, vocational trainer, and links with NGOs and disability organisations.</p>
<h2 class="grad-section">Indian law and benefits</h2>
<ul><li><b>RPwD Act, 2016:</b> recognises blindness and low vision among 21 disabilities; rights to equality, education (inclusive), employment reservations (in government jobs for benchmark disabilities, 40% or more), accessibility of buildings, transport and ICT.</li><li><b>UDID card</b> for identification and benefits; disability certificate by a medical board.</li>
<li>Benefits vary by state and scheme: travel concessions, assistive devices schemes (e.g. ADIP for aids and appliances), scholarships, pensions, tax benefits, exam accommodations.</li><li>Accessible India Campaign (Sugamya Bharat Abhiyan) for accessibility.</li></ul>
<h2 class="grad-section">International credentials</h2>
<ul><li>USA: ACVREP certifies CLVT (low vision therapist), CVRT (vision rehabilitation therapist), COMS (orientation and mobility specialist).</li><li>UK: rehabilitation officers for visual impairment (ROVI), low vision services in optometry and hospitals; certificates of vision impairment (CVI) registration.</li><li>India: optometrists trained in low vision, rehabilitation professionals registered with the Rehabilitation Council of India (RCI) for special education and O&amp;M related courses.</li></ul>
<h2 class="grad-section">Outcomes and quality</h2>
<ul><li>Measure goal achievement, reading speed, questionnaires (e.g. activity inventories), device use at follow-up.</li><li>Track referral numbers, waiting times, abandonment of aids.</li><li>Ethics: realistic promises, honest pricing, respect for choices, confidentiality.</li></ul>
<p class="small">Go deeper: <a href="disability-certificate-eyes.html">disability certificate</a>, <a href="low-vision-rehabilitation-career-guide.html">career guide</a>.</p>
''',
 practice=[('What should happen at a primary level low vision service?', 'Identification, referral, simple aids, counselling and awareness.'),
  ('How many disabilities does the RPwD Act 2016 recognise?', '21.'),
  ('What is the UDID card?', 'A Unique Disability ID card used for identification and benefits.'),
  ('Which US body certifies CLVT and COMS?', 'ACVREP.'),
  ('Name two outcome measures for low vision services.', 'Goal achievement and reading speed (also questionnaires, device use).')],
 test=[("The RPwD Act came into force in:", ["1995", "2016–2017", "2005", "2021"], 1, "Replaced the 1995 Act."),
  ("Benchmark disability means:", ["Any disability", "40% or more of a specified disability", "100% only", "None"], 1, "For reservations."),
  ("ADIP scheme provides:", ["Surgery", "Assistive aids and appliances", "Loans", "Glasses only"], 1, "Devices."),
  ("CLVT stands for:", ["Certified Low Vision Therapist", "Clinical Lens Vision Test", "None", "Cataract Lens Value"], 0, "ACVREP."),
  ("Low vision referral should occur:", ["Only after all treatment fails", "When vision affects daily tasks", "Never", "Only for children"], 1, "Early."),
  ("Indian guidelines for low vision services were published in:", ["1990", "2024", "2010", "Not yet"], 1, "Indian J Ophthalmol."),
  ("RCI registers:", ["Doctors", "Rehabilitation professionals and special educators", "Nurses", "Pharmacists"], 1, "Rehabilitation Council of India."),
  ("Aid abandonment rates measure:", ["Success of training and prescription", "Cost", "Staff", "IOP"], 0, "Quality.")]))
