# Undergraduate international pages
import sys,re
sys.path.insert(0,'/home/claude/tools')
from intl_common import *
import osce_draw as O
UKO=('uk','us','ca','au','in'); US=('us','ca','uk','au','in')

def uniq(svg,p):
    for i in set(re.findall(r'id="([^"]+)"',svg)):
        svg=svg.replace(f'id="{i}"',f'id="{p}-{i}"').replace(f'url(#{i})',f'url(#{p}-{i})')
    return svg
def fig(svg,p,cap='Original teaching drawing (schematic, not a patient photograph).'):
    return f'<figure style="max-width:520px;margin:10px 0 14px">{uniq(svg,p)}<figcaption style="font-size:12.5px;color:#6b7785;margin-top:4px">{E(cap)}</figcaption></figure>'

# ---- extra fundus drawings ----
import math,random
def fundus(extra='',gid='fx',dil=1.0,tort=False,thin=False,disc='normal'):
    s=O.fundus_bg(gid=gid)+O.clip_circle(gid+'c')+f'<g clip-path="url(#{gid}c)">'+O.vessels(330,145,dil=dil,tort=tort,thin=thin)
    s+=O.disc_small(330,145,cd=0.3 if disc=='normal' else 0.7)+'<circle cx="190" cy="148" r="14" fill="#b4471f" opacity="0.45"/>'+extra+'</g>'
    return s
def d_normal(): return O.svg(fundus(gid='fn'),'Drawing of a fundus')
def d_bdr():
    random.seed(21); e=''
    for i in range(18):
        x,y=random.uniform(150,300),random.uniform(80,215); e+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.uniform(1.6,2.6):.1f}" fill="#8f1414"/>'
    for i in range(8):
        x,y=random.uniform(160,290),random.uniform(90,205); e+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.uniform(4,6):.1f}" fill="#9e1b1b" opacity="0.9"/>'
    for i in range(14):
        a=random.uniform(0,6.28); r=random.uniform(18,34); e+=f'<ellipse cx="{190+r*math.cos(a):.0f}" cy="{148+r*math.sin(a):.0f}" rx="3.5" ry="2.5" fill="#fff2a8"/>'
    return O.svg(fundus(e,gid='fb'),'Drawing of a fundus')
def d_pdr():
    e='<path d="M318 132 q8 -14 18 -6 q10 -12 16 2 q12 -2 8 12 q12 8 -2 14 q4 12 -12 8 q-6 12 -16 2 q-14 6 -12 -8 q-14 -6 0 -24Z" fill="none" stroke="#c0211a" stroke-width="1.4"/>'
    for i in range(10): e+=f'<path d="M330 145 l{14*math.cos(i*0.63):.1f} {14*math.sin(i*0.63):.1f}" stroke="#c0211a" stroke-width="1"/>'
    e+='<path d="M200 222 l60 0 q0 22 -30 24 q-30 -2 -30 -24Z" fill="#8f1414" opacity="0.85"/>'
    for x,y in ((250,100),(270,190),(220,120)): e+=f'<circle cx="{x}" cy="{y}" r="2.5" fill="#f6e6c8" stroke="#d6b68a"/>'
    return O.svg(fundus(e,gid='fp'),'Drawing of a fundus')
def d_htn():
    random.seed(4); e=''
    for x,y,a in ((280,95,160),(290,200,200),(240,90,150),(250,210,210)): e+=O.flame(x,y,a,14)
    e+=O.cws(230,120)+O.cws(260,175)+O.cws(215,170,0.9)
    e+='<circle cx="295" cy="110" r="5" fill="#f3b48a"/>'
    for i in range(10):
        a=random.uniform(0,6.28); r=random.uniform(16,26); e+=f'<ellipse cx="{190+r*math.cos(a):.0f}" cy="{148+r*math.sin(a):.0f}" rx="3" ry="2" fill="#fff2a8"/>'
    return O.svg(fundus(e,gid='fh',thin=True),'Drawing of a fundus')

# ---------------- UKMLA ----------------
COND=[
('Red eye','Acute angle-closure glaucoma','Painful red eye, haloes, nausea, hazy cornea, fixed mid-dilated pupil, very high pressure','Same-day ophthalmology; lie flat, start pressure-lowering treatment as advised'),
('Red eye','Anterior uveitis','Photophobia, ciliary injection, small pupil, cells in anterior chamber; link with HLA-B27 conditions','Same-day referral; steroid and dilating drops by ophthalmology'),
('Red eye','Bacterial or viral conjunctivitis','Gritty, sticky or watery eye, normal vision and pupil','Advice and hygiene; chloramphenicol if bacterial and not settling; refer if vision affected'),
('Red eye','Allergic conjunctivitis','Itch, bilateral, seasonal, papillae','Antihistamine or mast-cell stabiliser drops'),
('Red eye','Keratitis (bacterial, herpes simplex)','Pain, light sensitivity, reduced vision; contact lens wearer; dendrite with fluorescein','Same-day referral; never give steroid drops in primary care'),
('Red eye','Scleritis','Severe boring pain, tender globe, associated rheumatoid arthritis or vasculitis','Same-day referral'),
('Red eye','Subconjunctival haemorrhage','Painless bright red patch, normal vision','Reassure; check blood pressure and anticoagulation'),
('Red eye','Chemical injury','History of splash; alkali worst','Irrigate immediately for at least 30 minutes; emergency referral'),
('Red eye','Orbital cellulitis','Fever, painful eye movements, proptosis, reduced vision or colour vision','Emergency: IV antibiotics, CT, ENT and ophthalmology'),
('Gradual vision loss','Cataract','Gradual blur, glare, reduced red reflex','Routine referral if affecting daily life'),
('Gradual vision loss','Primary open-angle glaucoma','No symptoms early; cupped disc, field loss','Routine referral via optometry'),
('Gradual vision loss','Dry age-related macular degeneration','Gradual central blur, drusen','Low-vision support; refer if sudden change'),
('Gradual vision loss','Diabetic retinopathy','Microaneurysms, haemorrhages, exudates; new vessels if proliferative','Screening; refer by grade'),
('Sudden vision loss','Wet age-related macular degeneration','Sudden distortion and central loss','Urgent referral to a macula service'),
('Sudden vision loss','Central retinal artery occlusion','Sudden painless loss, afferent pupil defect, cherry-red spot','Emergency: treat as stroke; exclude giant cell arteritis'),
('Sudden vision loss','Central retinal vein occlusion','Sudden painless loss, haemorrhages in all quadrants','Urgent referral; manage vascular risk'),
('Sudden vision loss','Retinal detachment','Flashes, floaters, curtain','Same-day referral'),
('Sudden vision loss','Giant cell arteritis','Headache, jaw claudication, scalp tenderness, over 50','Start high-dose steroids promptly; same-day ophthalmology'),
('Sudden vision loss','Optic neuritis','Painful vision loss, poor colour vision, afferent pupil defect, young adult','Urgent referral; MRI'),
('Sudden vision loss','Vitreous haemorrhage','Sudden floaters or loss, often diabetic','Urgent referral'),
('Diplopia and neuro','Third, fourth and sixth nerve palsies','Pattern of double vision and eye position; pupil involvement in third nerve palsy','Pupil-involving third nerve palsy needs emergency imaging'),
('Diplopia and neuro','Papilloedema','Bilateral disc swelling with raised intracranial pressure','Emergency assessment and imaging'),
('Lids and other','Blepharitis, chalazion, basal cell carcinoma, herpes zoster ophthalmicus','Lid margin crusting; painless lid lump; pearly nodule; vesicles on forehead and nose tip','Lid hygiene; refer suspected cancer; antivirals and eye review for zoster'),
]
def ukmla():
    b=key60(['The UK Medical Licensing Assessment (UKMLA) has two parts: the Applied Knowledge Test (AKT) and a clinical and professional skills assessment (CPSA).',
             'Every question is drawn from the GMC MLA content map; the version for exams from September 2026 was expanded to about 430 conditions.',
             'Ophthalmology questions focus on recognising the red flags, choosing the right first step and the right referral urgency.',
             'Overseas doctors sit the same AKT as PLAB 1, so this page serves both UK students and international graduates.',
             'Learn eye conditions by presentation: red eye, gradual loss, sudden loss, double vision, lids.'])
    b+='<p class="lead">The eye conditions UK finals and PLAB candidates need, arranged by presentation, with the red flags, first steps and referral urgency that the UKMLA tests, and practice questions at the end.</p>'
    b+='<p style="font-size:14px">The definitive list is the GMC MLA content map; check it on gmc-uk.org. This page covers the eye conditions medical students are expected to know (RCOphth undergraduate curriculum) and their usual exam angles.</p>'
    for grp in ('Red eye','Gradual vision loss','Sudden vision loss','Diplopia and neuro','Lids and other'):
        b+=h2('mla-'+re.sub(r'[^a-z]+','-',grp.lower()).strip('-'),grp)
        b+=table(['Condition','Key features','First step and urgency'],[(c,f,a) for g,c,f,a in COND if g==grp])
    b+=h2('mla-q','Practice questions')+'<p style="font-size:14px">Answer first, then tap to check.</p>'
    b+=qa([('A 68-year-old woman has a painful red right eye, haloes around lights and vomiting. The pupil is fixed and mid-dilated. What is the most likely diagnosis?','Acute angle-closure glaucoma. It needs same-day ophthalmology; this is an emergency.'),
           ('A 25-year-old contact lens wearer has a painful red eye with reduced vision and light sensitivity. What must you not prescribe?','Topical steroids. Suspect microbial keratitis (including Acanthamoeba) and refer the same day.'),
           ('A 74-year-old man has sudden painless loss of vision in one eye, with jaw pain on chewing. What is the next step?','Check ESR and CRP and start high-dose steroids promptly for suspected giant cell arteritis, with same-day ophthalmology review.'),
           ('A builder has cement in his eye. What do you do first?','Irrigate with large volumes of saline or water immediately, for at least 30 minutes, before taking a detailed history.'),
           ('A child has a swollen red eyelid, fever and painful eye movements. What is the diagnosis and the key risk?','Orbital cellulitis; risk of vision loss and intracranial spread. Admit for IV antibiotics and imaging.'),
           ('A patient with a third nerve palsy has a dilated pupil. Why does this matter?','Pupil involvement suggests compression, for example a posterior communicating artery aneurysm: arrange emergency imaging.'),
           ('A 60-year-old with diabetes notices sudden floaters and loss of vision. What is likely?','Vitreous haemorrhage from proliferative diabetic retinopathy: urgent referral.'),
           ('A patient has a painless bright red patch on the white of the eye after coughing. What should you check?','Blood pressure and, if on anticoagulants, the INR; otherwise reassure.')])
    b+=promo('mc','The commonest causes, signs and treatments in quick lists: ideal for finals and PLAB revision.',UKO)
    b+=traps('Where candidates lose marks',['Treating a red eye with steroid drops before diagnosis.','Missing giant cell arteritis in sudden vision loss over 50.','Delaying irrigation in chemical injury to take a history.','Calling a pupil-involving third nerve palsy "ischaemic".'])
    b+='<p>Also on this site: <a href="ophthalmology-for-medical-students-core-curriculum.html">core curriculum for medical students</a>, <a href="eye-osce-stations-medical-students.html">eye OSCE stations</a>, <a href="direct-ophthalmoscopy-practice.html">ophthalmoscopy practice</a>, <a href="usmle-ophthalmology-high-yield.html">USMLE ophthalmology</a>.</p>'
    return dict(file='ukmla-ophthalmology.html',body=b,hub='misc',aud='P',
        title='UKMLA and PLAB Ophthalmology: Eye Conditions by Presentation, Red Flags, Referral Urgency and Practice Questions',short='UKMLA Ophthalmology',
        desc='Ophthalmology for the UK Medical Licensing Assessment (UKMLA AKT and PLAB): eye conditions by presentation with key features, first steps and referral urgency, plus practice questions.',
        cards=[{"f":"Fixed mid-dilated pupil, painful red eye","b":["Acute angle-closure glaucoma: same-day ophthalmology"]},{"f":"Chemical injury","b":["Irrigate first, for at least 30 minutes"]},{"f":"Pupil-involving third nerve palsy","b":["Emergency imaging for aneurysm"]}],
        sources=['General Medical Council: MLA content map (applies to exams from September 2026)','Royal College of Ophthalmologists: Curriculum for Undergraduates and Foundation Doctors (2020)'],
        related=[('ophthalmology-for-medical-students-core-curriculum.html','Core curriculum for medical students'),('eye-osce-stations-medical-students.html','Eye OSCE stations'),('medical-students.html','Medical students hub')])

# ---------------- Core curriculum ----------------
CUR=[
('The red eye',['Acute angle-closure glaucoma','Infective endophthalmitis','Orbital cellulitis','Trauma: corneal abrasion, corneal or subtarsal foreign body, hyphaema, chemical injury, penetrating injury','Conjunctivitis (viral, bacterial, allergic)','Anterior uveitis','Keratitis (herpetic or bacterial)','Scleritis']),
('Gradual loss of vision',['Cataract (age-related and pre-senile: steroids, diabetes, trauma, uveitis)','Age-related macular degeneration (dry and wet)','Primary open-angle glaucoma','Diabetic eye disease (retinopathy and maculopathy)','Presbyopia']),
('Sudden or subacute loss of vision',['Central retinal artery occlusion','Anterior ischaemic optic neuropathy (non-arteritic and arteritic)','Vitreous haemorrhage','Wet age-related macular degeneration','Retinal vein occlusion','Rhegmatogenous retinal detachment','Optic neuritis']),
('Double vision',['Third, fourth and sixth cranial nerve palsies','Orbital blow-out fracture','Thyroid eye disease','Myasthenia gravis']),
('Transient visual symptoms',['Migraine','Amaurosis fugax','Papilloedema']),
('Other diagnoses',['Blepharitis','Dry eye','Meibomian cyst (chalazion)','Basal cell carcinoma','Herpes zoster ophthalmicus','Subconjunctival haemorrhage','Posterior vitreous detachment','Choroidal naevus and melanoma']),
]
TIPS={'The red eye':'Ask: is vision reduced, is it painful, is there light sensitivity? Any yes means same-day referral.',
 'Gradual loss of vision':'Pinhole improves refractive blur but not cataract-dense or macular loss; check the red reflex and the fundus.',
 'Sudden or subacute loss of vision':'Painless and sudden in an older patient: think vascular, and always think giant cell arteritis.',
 'Double vision':'Cover one eye: if double vision goes, it is binocular (muscle or nerve); if not, it is in the eye itself.',
 'Transient visual symptoms':'Amaurosis fugax is a TIA of the eye: arrange urgent stroke assessment.',
 'Other diagnoses':'A lid lump that bleeds, ulcerates or distorts the lashes needs referral for possible cancer.'}
def core():
    b=key60(['The Royal College of Ophthalmologists sets out what every medical student and foundation doctor should know about the eye.',
             'For each condition you should be able to recognise it, describe its risk factors and causes, and give basic advice on management.',
             'Conditions are grouped by how patients present: red eye, gradual loss, sudden loss, double vision, transient symptoms and other diagnoses.',
             'Eight clinical skills complete the list, from history taking to guiding a visually impaired person.',
             'Learn this list well and you will cover most eye questions in finals, the UKMLA and PLAB.'])
    b+='<p class="lead">The RCOphth undergraduate core list, presentation by presentation, with a one-line clinical tip for each group and links to deeper pages on this site. Use it as your revision checklist.</p>'
    for t,items in CUR:
        b+=h2('cc-'+re.sub(r'[^a-z]+','-',t.lower()).strip('-'),t)+ul(items)+f'<p class="grad-note" style="font-size:14px"><strong>Tip:</strong> {E(TIPS[t])}</p>'
    b+=h2('cc-brief','Topics to discuss briefly')+ul(['Amblyopia: definition, causes and principles of treatment.','Myopia and hypermetropia: definition, basic management and associated risks.',
        'The optic disc: normal colour, cup and contour, and causes of abnormality.','Low vision: causes in the UK and worldwide, sight impairment registration, Eye Clinic Liaison Officers and UK driving vision standards.'])
    b+=h2('cc-skills','Clinical skills')+ol(['Taking an ophthalmic history.','Snellen visual acuity, unaided and best corrected.','Pupil examination.','Eye movement examination.',
        'Direct ophthalmoscopy: red reflex, anterior segment and fundus.','Visual fields by confrontation.','Slit lamp examination of lids, conjunctiva, cornea, iris and lens.','Guiding a visually impaired person.'])
    b+='<p>Practise the skills with our <a href="eye-osce-stations-medical-students.html">eye OSCE stations</a> and <a href="direct-ophthalmoscopy-practice.html">ophthalmoscopy practice</a>.</p>'
    b+=promo('mc','Quick lists of the commonest causes and signs for every presentation above.',UKO)
    b+=promo('mn','Mnemonics for facts that are hard to hold in your head on exam day.',UKO)
    return dict(file='ophthalmology-for-medical-students-core-curriculum.html',body=b,hub='misc',aud='P',
        title='Ophthalmology for Medical Students: The RCOphth Core Curriculum as a Revision Checklist',short='Medical Student Core Curriculum',
        desc='The Royal College of Ophthalmologists undergraduate core curriculum as a revision checklist: conditions by presentation (red eye, gradual and sudden vision loss, double vision), brief topics and clinical skills, with tips.',
        cards=[{"f":"Red eye red flags","b":["Reduced vision, pain, light sensitivity: same-day referral"]},{"f":"Amaurosis fugax","b":["A TIA of the eye: urgent stroke assessment"]},{"f":"Monocular vs binocular diplopia","b":["Goes away when one eye is covered: binocular"]}],
        sources=['Royal College of Ophthalmologists: 2020 Curriculum for Undergraduates and Foundation Doctors'],
        related=[('ukmla-ophthalmology.html','UKMLA ophthalmology'),('eye-osce-stations-medical-students.html','Eye OSCE stations'),('medical-students.html','Medical students hub')])

# ---------------- Ophthalmoscopy practice ----------------
def ophthalmoscopy():
    b=key60(['The GMC expects every UK graduate to perform direct ophthalmoscopy: red reflex, anterior segment and fundus.',
             'Dim the room, dilate the pupil when allowed, use your right eye for the patient\'s right eye, and get close.',
             'Find a vessel, follow it to the disc, then look at the disc, the four vessel arcades and finally the macula.',
             'Describe the disc in order: colour, cup, contour (margins), then vessels and background.',
             'Practise on the drawings below until you can name each picture in a few seconds.'])
    b+='<p class="lead">Ophthalmoscopy is the eye skill students fear most. This page gives a step-by-step technique and a practice gallery of original fundus drawings, from normal to the classic exam pictures.</p>'
    b+=h2('dop-steps','Technique step by step')
    b+=ol(['Introduce yourself, explain, gain consent; ask about driving if you will dilate.','Dim the lights; ask the patient to look at a distant target.','Set the ophthalmoscope to 0 and use the same eye as the patient\'s eye being examined (right for right).',
           'From about an arm\'s length, check the red reflex in each eye.','Move in at about 15° temporal to the line of sight; turn the dial to bring the retina into focus.',
           'Find a vessel and follow it to the disc (vessel branches point back towards the disc).','Describe the disc: colour, cup-to-disc ratio, contour of the margins.',
           'Follow the four arcades: arteries narrower and lighter than veins; look for nipping, haemorrhages, exudates.','Ask the patient to look at the light to see the macula last (it is bright and uncomfortable).',
           'Thank the patient; warn about blur and glare after dilation.'])
    b+=h2('dop-describe','How to present what you see')
    b+='<p class="grad-note" style="background:#f4f8fc;border-left:4px solid var(--brand-accent);padding:12px 16px;border-radius:4px">"The red reflex is present in both eyes. In the right fundus the optic disc is pink with a cup-to-disc ratio of about 0.3 and clear margins. The vessels are of normal calibre. There are scattered dot and blot haemorrhages and hard exudates around the macula, with no new vessels. This is consistent with background diabetic retinopathy with possible maculopathy."</p>'
    b+=h2('dop-gallery','Practice gallery')+'<p style="font-size:14px">Name each picture, then tap to check.</p>'
    G=[(d_normal(),'Normal fundus','Pink disc, cup-to-disc ratio about 0.3, clear margins, normal arcades and a darker macula.'),
       (d_bdr(),'Background (non-proliferative) diabetic retinopathy with exudates','Dot and blot haemorrhages, microaneurysms and hard exudates near the macula; no new vessels.'),
       (d_pdr(),'Proliferative diabetic retinopathy','New vessels at the disc, cotton wool spots and a pre-retinal haemorrhage.'),
       (d_htn(),'Hypertensive retinopathy','Narrowed arteries, flame haemorrhages, cotton wool spots and a macular star of exudates.'),
       (O.D['papilloedema'](),'Papilloedema','Swollen disc with blurred margins, engorged veins and peripapillary haemorrhages.'),
       (O.D['optic-atrophy'](),'Optic atrophy (temporal pallor)','Pale disc with sharp margins and thin vessels.'),
       (O.D['central-retinal-artery-occlusion'](),'Central retinal artery occlusion','Pale retina with a cherry-red spot at the macula and thin arteries.'),
       (O.D['central-retinal-vein-occlusion'](),'Central retinal vein occlusion','Tortuous dilated veins with haemorrhages in all four quadrants, cotton wool spots and disc swelling.'),
       (O.D['the-glaucomatous-disc'](),'Glaucomatous optic disc','Large vertical cup, thin inferior rim with a notch, bayoneting vessels and a disc haemorrhage.')]
    for i,(svg,ans,why) in enumerate(G,1):
        b+=f'<h3 style="font-size:17px;margin-top:18px">Picture {i}</h3>'+fig(svg,f'dop{i}')+f'<details><summary>Show answer</summary><div class="vh-ans"><strong>{E(ans)}.</strong> {E(why)}</div></details>'
    b+=traps('Common mistakes',['Using the wrong eye, so your noses meet.','Standing too far away.','Looking for the macula first (the pupil constricts).','Describing the fundus without the disc first.'])
    b+=promo('mc','Quick lists of fundus findings and their causes for exam revision.',UKO)
    return dict(file='direct-ophthalmoscopy-practice.html',body=b,hub='retina',aud='PT',
        title='Direct Ophthalmoscopy for Medical Students: Technique, How to Present and a Practice Gallery of Fundus Drawings',short='Ophthalmoscopy Practice',
        desc='Learn direct ophthalmoscopy: step-by-step technique, how to present findings, and a practice gallery of original fundus drawings (normal, diabetic and hypertensive retinopathy, papilloedema, optic atrophy, CRAO, CRVO, glaucoma).',
        cards=[{"f":"Disc description order","b":["Colour, cup, contour; then vessels and background"]},{"f":"Cherry-red spot","b":["Central retinal artery occlusion"]},{"f":"Which eye to use","b":["Your right eye for the patient's right eye"]}],
        sources=['General Medical Council: Outcomes for Graduates, practical skills and procedures','Royal College of Ophthalmologists: Curriculum for Undergraduates and Foundation Doctors (2020)'],
        related=[('eye-osce-stations-medical-students.html','Eye OSCE stations'),('fundus-examination-optometrists.html','Fundus examination'),('ophthalmology-osce-stations.html','OSCE spot stations')])

# ---------------- Eye OSCE stations for medical students ----------------
ST=[
('Visual acuity','Measure this patient\'s distance vision.',['Introduce, consent, check glasses','Snellen chart at 6 m (or 3 m chart), good lighting','Cover one eye properly; test each eye, right first','Record as a fraction, e.g. 6/9, with letters missed (6/9 −2)','Pinhole if worse than 6/9','If cannot read top letter: move closer, then count fingers, hand movements, light perception'],
 [('What does 6/60 mean?','The patient reads at 6 m what a normal eye reads at 60 m.'),('Why use a pinhole?','To check whether reduced vision is refractive.')]),
('Pupils','Examine this patient\'s pupils.',['Inspect size, shape and symmetry in room light','Direct and consensual light reflexes','Swinging flashlight test for an afferent defect','Accommodation reflex','Summarise'],
 [('What is a relative afferent pupillary defect?','When the light swings to the affected eye, both pupils dilate: a sign of optic nerve or extensive retinal disease.'),('Causes of a small pupil with ptosis?','Horner syndrome.')]),
('Eye movements and cranial nerves III, IV, VI','Examine this patient\'s eye movements.',['Inspect position, ptosis, head tilt','H-pattern with a target at about 50 cm, asking about double vision','Hold in each position briefly; look for nystagmus','Test convergence and saccades','Cover test if alignment abnormal'],
 [('Double vision worst looking down and in: which nerve?','Fourth (trochlear) nerve.'),('Eye down and out with ptosis and a large pupil?','Third nerve palsy: urgent imaging.')]),
('Visual fields by confrontation','Examine this patient\'s visual fields.',['Sit at the same height, 1 m apart','Check for central defects with a red pin or ask about faces','Test each eye in four quadrants with a target moved from outside in','Compare with your own field','Map the blind spot if asked'],
 [('Bitemporal hemianopia: where is the lesion?','The optic chiasm, often a pituitary tumour.'),('Homonymous hemianopia with macular sparing?','Occipital lobe, often a stroke.')]),
('Direct ophthalmoscopy','Examine this patient\'s fundi.',['Explain; dim the room','Red reflex at arm\'s length','Right eye for right eye; approach from 15° temporal','Disc: colour, cup, contour','Vessels and four quadrants, macula last','Present findings'],
 [('Causes of an absent red reflex?','Dense cataract, vitreous haemorrhage, retinal detachment, retinoblastoma in a child.'),('Signs of papilloedema?','Blurred, raised disc margins, loss of venous pulsation, haemorrhages.')]),
('Red eye history','Take a history from this patient with a red eye.',['Onset, one or both eyes, pain, vision, light sensitivity, discharge','Contact lenses, trauma, chemicals','Previous episodes, systemic disease (arthritis, bowel disease)','Medications and allergies','Red flags, summary and plan'],
 [('Three red flags in a red eye?','Reduced vision, significant pain, light sensitivity (also a contact lens wearer, a fixed pupil, trauma).'),('Which red eye needs no referral?','Simple conjunctivitis or subconjunctival haemorrhage with normal vision.')]),
('Explaining cataract surgery','Explain cataract surgery to this patient.',['Check what they know and their concerns','Explain cataract in plain words','Describe the operation: day case, local anaesthetic, about 20–30 minutes','Benefits and risks (infection, retinal detachment, need for glasses)','Aftercare: drops, no rubbing, when to seek help','Check understanding and offer a leaflet'],
 [('What is the serious risk to mention?','Endophthalmitis (rare, about 1 in 1,000): urgent review if pain or worse vision.'),('When can they drive?','When they meet the driving vision standard, usually after the eye has settled and glasses are updated.')]),
]
def osce_ms():
    b=key60(['Eye OSCE stations for medical students usually test a skill (acuity, pupils, eye movements, fields, fundoscopy), a history or an explanation.',
             'Every station follows the same frame: introduce, consent, expose, examine in order, present, thank.','Practise each station against a 5–8 minute timer with a friend using the checklists below.',
             'Examiners often ask one or two questions at the end: the likely ones are given for each station.'])
    b+='<p class="lead">Seven eye OSCE stations for medical school finals and the UKMLA clinical assessment, each with candidate instructions, a mark-sheet style checklist and the questions examiners usually ask.</p>'
    for t,instr,steps,qs in ST:
        b+=h2('ms-'+re.sub(r'[^a-z0-9]+','-',t.lower()).strip('-'),'Station: '+t)
        b+=f'<p><strong>Instructions:</strong> {E(instr)}</p><p class="mb-1"><strong>Checklist</strong></p><ul style="list-style:none;padding-left:0">'+''.join(f'<li>☐ {E(s)}</li>' for s in steps)+'</ul>'
        b+='<p class="mb-1"><strong>Examiner questions</strong></p>'+qa(qs)
    b+=promo('mc','Short lists that answer most examiner questions at the end of stations.',UKO)
    b+=traps('Where students lose marks',['Forgetting to introduce themselves and gain consent.','Testing both eyes together for acuity.','No summary at the end.','Using jargon in explanation stations.'])
    b+='<p>Also: <a href="direct-ophthalmoscopy-practice.html">ophthalmoscopy practice gallery</a>, <a href="ukmla-ophthalmology.html">UKMLA ophthalmology</a>, <a href="ophthalmology-osce-stations.html">OSCE spot stations for residents</a>.</p>'
    return dict(file='eye-osce-stations-medical-students.html',body=b,hub='misc',aud='P',
        title='Eye OSCE Stations for Medical Students: Acuity, Pupils, Eye Movements, Fields, Fundoscopy, Red Eye History and Explaining Cataract Surgery',short='Eye OSCE Stations for Medical Students',
        desc='Seven eye OSCE stations for medical school finals and the UKMLA: candidate instructions, mark-sheet checklists and likely examiner questions for acuity, pupils, eye movements, visual fields, fundoscopy, red eye history and explaining cataract surgery.',
        cards=[{"f":"6/60","b":["Reads at 6 m what a normal eye reads at 60 m"]},{"f":"Bitemporal hemianopia","b":["Chiasmal lesion, often pituitary"]},{"f":"Fourth nerve palsy","b":["Diplopia worst looking down and in"]}],
        sources=['Royal College of Ophthalmologists: Curriculum for Undergraduates and Foundation Doctors (2020)','General Medical Council: MLA content map'],
        related=[('direct-ophthalmoscopy-practice.html','Ophthalmoscopy practice'),('ukmla-ophthalmology.html','UKMLA ophthalmology'),('mbbs-eye-examination-case-presentation.html','Eye examination and case presentation')])

# ---------------- USMLE (US spelling) ----------------
def usmle():
    b=key60(['Ophthalmology on the USMLE is mostly neuro-ophthalmology, pharmacology, eye signs of systemic disease and emergencies.',
             'Step 1 favors mechanisms: visual pathway lesions, pupil pathways, drug mechanisms and side effects.',
             'Step 2 CK favors management: what to do next for a red eye, sudden vision loss or eye trauma.',
             'Know the eye findings of diabetes, hypertension, Marfan syndrome, sarcoidosis, HIV and multiple sclerosis.',
             'Never pick topical steroids for an undiagnosed red eye, and never delay irrigation after a chemical injury.'])
    b+='<p class="lead">The high-yield ophthalmology for USMLE Step 1 and Step 2 CK in tables you can review in an evening, with practice questions at the end.</p>'
    b+=h2('us-path','Visual pathway lesions')
    b+=table(['Lesion','Field defect','Classic cause'],[('Optic nerve','Monocular vision loss, central scotoma','Optic neuritis (MS)'),('Optic chiasm','Bitemporal hemianopia','Pituitary adenoma, craniopharyngioma'),
        ('Optic tract','Contralateral homonymous hemianopia','Stroke, tumor'),('Meyer loop (temporal lobe)','Contralateral superior quadrantanopia ("pie in the sky")','MCA stroke'),
        ('Parietal radiations','Contralateral inferior quadrantanopia','MCA stroke'),('Occipital cortex','Homonymous hemianopia with macular sparing','PCA stroke')])
    b+=h2('us-pupil','Pupils and cranial nerves')
    b+=table(['Finding','Think of'],[('Ptosis, miosis, anhidrosis','Horner syndrome (Pancoast tumor, carotid dissection)'),('Eye down and out, ptosis, dilated pupil','CN III compression (posterior communicating artery aneurysm)'),
        ('Eye down and out, pupil spared','Ischemic CN III palsy (diabetes)'),('Head tilt away from the affected side, diplopia going downstairs','CN IV palsy'),('Esotropia worse on looking to the affected side','CN VI palsy (raised intracranial pressure)'),
        ('Adduction weakness with abducting nystagmus','Internuclear ophthalmoplegia (MLF lesion, multiple sclerosis)'),('Pupils that accommodate but do not react to light','Argyll Robertson pupil (neurosyphilis)'),('Afferent pupillary defect','Optic nerve or severe retinal disease')])
    b+=h2('us-drugs','Pharmacology')
    b+=table(['Drug class','Example','Mechanism','Key side effect'],[('Prostaglandin analog','Latanoprost','Increases uveoscleral outflow','Iris darkening, longer lashes'),
        ('Beta blocker','Timolol','Decreases aqueous production','Bronchospasm, bradycardia'),('Alpha-2 agonist','Brimonidine','Decreases production, increases outflow','Allergy; apnea in infants'),
        ('Carbonic anhydrase inhibitor','Acetazolamide, dorzolamide','Decreases aqueous production','Paresthesias, kidney stones, metabolic acidosis (oral)'),('Cholinergic agonist','Pilocarpine','Increases trabecular outflow (miosis)','Brow ache, myopia'),
        ('Antimuscarinic','Atropine, tropicamide','Mydriasis and cycloplegia','Can precipitate angle closure'),('Systemic drugs with eye toxicity','Hydroxychloroquine, ethambutol, amiodarone, corticosteroids','—','Bull\'s-eye maculopathy; optic neuropathy; corneal deposits; cataract and glaucoma')])
    b+=h2('us-systemic','Eye signs of systemic disease')
    b+=table(['Disease','Eye findings'],[('Diabetes','Microaneurysms, dot-blot hemorrhages, exudates, neovascularization; cataract'),('Hypertension','AV nicking, cotton wool spots, flame hemorrhages; papilledema in malignant hypertension'),
        ('Marfan syndrome','Upward lens subluxation'),('Homocystinuria','Downward lens subluxation'),('Sarcoidosis','Granulomatous uveitis'),('HLA-B27 diseases','Acute anterior uveitis'),
        ('HIV with low CD4','CMV retinitis ("pizza pie" hemorrhagic necrosis)'),('Multiple sclerosis','Optic neuritis, internuclear ophthalmoplegia'),('Giant cell arteritis','Sudden vision loss from arteritic ischemic optic neuropathy'),
        ('Neonate','Ophthalmia neonatorum: chemical day 1, gonococcal days 2–5, chlamydial days 5–14')])
    b+=h2('us-emerg','Emergencies and next best step')
    b+=table(['Scenario','Next best step'],[('Chemical splash','Irrigate immediately until pH is neutral'),('Sudden painless vision loss, cherry-red spot','Central retinal artery occlusion: emergent stroke work-up'),
        ('Painful red eye, fixed mid-dilated pupil, halos','Acute angle closure: lower pressure (acetazolamide, topical drops), then laser iridotomy'),('Over 50, headache, jaw claudication, vision loss','High-dose steroids immediately, then temporal artery biopsy'),
        ('Suspected open globe','Rigid shield, no pressure on the eye, CT, IV antibiotics, emergent ophthalmology'),('Flashes, floaters, curtain','Same-day dilated exam for retinal detachment'),('Fever, proptosis, painful eye movements','Orbital cellulitis: IV antibiotics and CT')])
    b+=h2('us-q','Practice questions')
    b+=qa([('A 30-year-old woman has painful vision loss in one eye and an afferent pupillary defect. Which test predicts her risk of multiple sclerosis?','MRI of the brain with gadolinium: white matter lesions raise the risk.'),
           ('A patient with asthma starts an eye drop and becomes wheezy. Which drug?','Timolol, a non-selective beta blocker.'),('A tall man with long fingers has a lens dislocated upward. Diagnosis?','Marfan syndrome (fibrillin-1).'),
           ('A man with HIV (CD4 below 50) has floaters and retinal hemorrhagic necrosis. Treatment?','Ganciclovir or valganciclovir (CMV retinitis).'),('Diplopia on looking down a staircase and head tilt to the opposite side: which nerve?','Trochlear nerve (CN IV).')])
    b+=promo('mc','Quick lists of eye signs and causes: easy review before Step 1 or Step 2.',US,us=True)
    b+=promo('mn','Mnemonics for the visual pathway, drug side effects and eye signs.',US,us=True)
    b+='<p>Also on this site: <a href="ophthalmology-rotation-guide-medical-students.html">ophthalmology rotation guide</a>, <a href="direct-ophthalmoscopy-practice.html">ophthalmoscopy practice</a>, <a href="ukmla-ophthalmology.html">UKMLA ophthalmology</a>.</p>'
    return dict(file='usmle-ophthalmology-high-yield.html',body=b,hub='misc',aud='P',
        title='USMLE Ophthalmology High-Yield: Visual Pathway, Pupils, Drugs, Systemic Disease and Eye Emergencies',short='USMLE Ophthalmology High-Yield',
        desc='High-yield ophthalmology for USMLE Step 1 and Step 2 CK: visual pathway lesions, pupils and cranial nerves, glaucoma drug mechanisms, eye signs of systemic disease, emergencies and practice questions.',
        cards=[{"f":"Bitemporal hemianopia","b":["Optic chiasm: pituitary adenoma"]},{"f":"Marfan vs homocystinuria","b":["Upward vs downward lens subluxation"]},{"f":"Timolol side effect","b":["Bronchospasm and bradycardia"]}],
        sources=['USMLE content outlines (usmle.org)','American Academy of Ophthalmology: Basic Ophthalmology for medical students'],
        related=[('ophthalmology-rotation-guide-medical-students.html','Ophthalmology rotation guide'),('direct-ophthalmoscopy-practice.html','Ophthalmoscopy practice'),('medical-students.html','Medical students hub')])
