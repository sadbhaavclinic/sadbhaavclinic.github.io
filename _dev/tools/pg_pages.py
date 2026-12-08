# Postgraduate international pages
import sys,re
sys.path.insert(0,'/home/claude/tools')
from intl_common import *
UKO=('uk','us','ca','au','in'); US=('us','ca','uk','au','in')

# ---------------- UK working guide ----------------
def ukwork():
    b=key60(['To work as a consultant ophthalmologist in the UK you must be on the GMC Specialist Register.',
             'Doctors who did not train on a UK programme can join it through the Portfolio Pathway (formerly CESR), by showing the knowledge, skills and experience of a UK specialist.',
             'To apply you need at least six months of specialist training or a specialist qualification in ophthalmology; in practice, strong evidence across the curriculum is needed.',
             'Other routes include clinical fellow and specialty doctor (SAS) posts, and the RCOphth sponsorship scheme for fixed-term training before returning home.',
             'FRCOphth exams are not required for the Portfolio Pathway but are strong evidence of knowledge, and they open training posts.'])
    b+='<p class="lead">A step-by-step guide for international ophthalmologists who want to work in the UK: registration, the main job routes, the Portfolio Pathway to the Specialist Register, and how the FRCOphth exams fit in.</p>'
    b+=h2('uk-steps','The main steps')
    b+=table(['Step','What it involves'],[
        ('1. GMC registration with a licence to practise','Evidence of English (IELTS or OET at GMC levels), primary medical qualification checks, and passing the UKMLA/PLAB or another accepted route such as an acceptable postgraduate qualification or College sponsorship'),
        ('2. A first UK post','Often a clinical fellow, trust grade or specialty doctor post; some come with College sponsorship'),
        ('3. Build UK evidence','Logbook, workplace assessments, audits and quality improvement, teaching, feedback from colleagues and patients'),
        ('4. Specialist registration','Through the Portfolio Pathway, or by completing UK specialty training (ophthalmic specialist training, OST)'),
        ('5. Consultant posts','Open once you are on the Specialist Register')])
    b+='<p style="font-size:14px">Rules change: always check the GMC and RCOphth websites before you apply.</p>'
    b+=h2('uk-routes','Job routes compared')
    b+=table(['Route','Good for','Points to know'],[
        ('Clinical fellow or trust grade','Getting into the NHS, building UK experience','Not training posts; choose ones with study leave and assessments'),
        ('Specialty doctor (SAS)','Long-term service roles; Portfolio Pathway evidence','Stable posts; protected time for development varies'),
        ('Ophthalmic specialist training (OST)','A full UK training programme leading to a CCT','Highly competitive national recruitment; Part 1 FRCOphth and Refraction Certificate strengthen applications'),
        ('RCOphth sponsorship schemes (for example the Dual Sponsorship Scheme)','Fixed-term targeted training before returning home','Needs a UK sponsor and an approved post; registration recommended by the College')])
    b+=h2('uk-portfolio','The Portfolio Pathway in practice')
    b+=ul(['Read the GMC Specialty Specific Guidance for ophthalmology and the current curriculum before you start.','Map your evidence to every part of the curriculum; gaps are the commonest reason for delay.',
           'Collect anonymised logbooks, outcome audits, workplace assessments, multi-source feedback, teaching and quality improvement work.','Get structured references from UK consultants who know your work.',
           'Expect the process to take many months; keep evidence organised from your first UK day.'])
    b+=h2('uk-exams','Where the FRCOphth exams fit')
    b+=table(['Exam','Use'],[('Part 1 FRCOphth','Basic sciences; can be sat online from abroad; strengthens OST applications'),('Refraction Certificate','Practical refraction; sat in the UK and overseas centres'),
        ('Part 2 Written and Oral','Clinical knowledge and skills; full FRCOphth is strong Portfolio Pathway evidence')])
    b+=promo('frc1','Start with Part 1: it can be sat from home and is the first step for most routes.',UKO,sample='frcophth-part-1-ico-mock-test.html')
    b+=promo('frc2','For the Part 2 Written: clinical questions across every subspecialty.',UKO)
    b+=traps('Common mistakes',['Taking a post with no assessments or study leave, so evidence never builds.','Starting the Portfolio Pathway with gaps in the curriculum.','Relying on overseas logbooks without verification.','Not checking current GMC rules before booking exams.'])
    b+='<p>Also: <a href="frcophth-part-1-high-yield.html">Part 1 FRCOphth high-yield</a>, <a href="refraction-certificate-guide.html">Refraction Certificate</a>, <a href="frcophth-part-2-oral-guide.html">Part 2 oral guide</a>, <a href="ophthalmology-fellowship-application-kit.html">fellowship application kit</a>.</p>'
    return dict(file='working-as-ophthalmologist-in-uk.html',body=b,hub='misc',aud='PO',
        title='Working as an Ophthalmologist in the UK: GMC Registration, Job Routes, Portfolio Pathway and FRCOphth for International Doctors',short='Working in the UK',
        desc='Guide for international ophthalmologists moving to the UK: GMC registration, clinical fellow, SAS and training routes, the Portfolio Pathway (formerly CESR) to the Specialist Register, College sponsorship and where FRCOphth exams fit.',
        cards=[{"f":"Portfolio Pathway","b":["Formerly CESR: evidence of UK specialist knowledge, skills and experience"]},{"f":"Eligibility","b":["Six months of specialist training or a specialist qualification in ophthalmology"]}],
        sources=['Royal College of Ophthalmologists: Specialist registration via the Portfolio Pathway route; Working in the UK for non-UK doctors','General Medical Council: Portfolio pathway specialty specific guidance for ophthalmology','RCOphth: Dual Sponsorship Scheme booklet (2026)'],
        related=[('frcophth-decoded.html','FRCOphth Decoded'),('ophthalmology-exams-abroad.html','Exams abroad'),('ophthalmology-fellowship-application-kit.html','Fellowship application kit')])

# ---------------- US residency for IMGs (US spelling) ----------------
def usimg():
    b=key60(['US ophthalmology residency is one of the hardest specialties for international medical graduates (IMGs) to enter.',
             'The AAO notes that only about 3 percent of positions are filled by IMGs; published SF Match analyses show much lower match rates for IMGs than for US graduates.',
             'Successful IMGs usually have US clinical experience, research in US departments, strong letters from US ophthalmologists, and strong USMLE results.',
             'Many apply widely; one analysis suggested 80 or more programs for IMGs and repeat applicants.',
             'Have a parallel plan: fellowships, research careers, or training in the UK, Canada, the Gulf or at home.'])
    b+='<p class="lead">An honest guide for international doctors who want to train in ophthalmology in the United States: the steps, what successful applicants usually have, and realistic alternatives.</p>'
    b+=h2('img-steps','The steps')
    b+=table(['Step','Notes'],[('ECFMG certification','Required for IMGs before residency: USMLE Step 1 and Step 2 CK and credential verification'),
        ('USMLE','Step 1 is pass/fail; Step 2 CK scores now carry more weight'),('US clinical experience','Observerships or externships, ideally in ophthalmology departments'),
        ('Research','Many matched IMGs spend one or more years in US research posts and publish'),('Letters','From US ophthalmologists who know your work'),
        ('Application','SF Match for ophthalmology; most programs also need an intern year matched through NRMP'),('Visa','Programs differ in J-1 or H-1B sponsorship; check each program')])
    b+=h2('img-numbers','What the numbers say')
    b+=ul(['The AAO describes a much greater challenge for IMGs, with about 3 percent of positions filled by IMGs.','A multi-year SF Match analysis found matches far more likely for US graduates than for IMGs.',
           'A probability model found that no IMG or repeat applicant fell into its "high" probability group.'])
    b+=h2('img-alt','Realistic alternatives')
    b+=table(['Option','Why consider it'],[('US fellowship after training at home','Some fellowships accept international graduates, especially research or international fellowships'),
        ('UK route','Part 1 FRCOphth can be sat online; Portfolio Pathway for experienced specialists (see our UK guide)'),('Canada, Australia, Gulf','Different exams and pathways; often more open to experienced specialists'),
        ('Research career','US research posts can lead to academic roles even without US residency')])
    b+=promo('okap','The OKAP and ABO question bank: useful if you pursue US training or fellowships.',US,us=True)
    b+=traps('Common mistakes',['Applying without US clinical experience or US letters.','Applying to too few programs.','No parallel plan after an unmatched year.','Ignoring visa sponsorship policies.'])
    b+='<p>Also: <a href="working-as-ophthalmologist-in-uk.html">working in the UK</a>, <a href="ophthalmology-exams-abroad.html">ophthalmology exams abroad</a>, <a href="ophthalmology-fellowship-application-kit.html">fellowship application kit</a>, <a href="okap-study-plan.html">OKAP study plan</a>.</p>'
    return dict(file='us-ophthalmology-residency-for-international-graduates.html',body=b,hub='misc',aud='PO',
        title='US Ophthalmology Residency for International Medical Graduates: Steps, Match Data and Realistic Alternatives',short='US Residency for IMGs',
        desc='An honest guide for international medical graduates applying to US ophthalmology residency: ECFMG and USMLE, US clinical experience, research, SF Match, match data and alternative routes.',
        cards=[{"f":"IMG share of US ophthalmology positions","b":["About 3 percent (AAO)"]},{"f":"Usual strengths of matched IMGs","b":["US clinical experience, research, US letters, strong USMLE"]}],
        sources=['American Academy of Ophthalmology: Residency match basics','Analyses of SF Match ophthalmology residency data (Journal of Academic Ophthalmology, 2018; International Ophthalmology, 2022–2023)','SF Match ophthalmology residency summary reports'],
        related=[('ophthalmology-rotation-guide-medical-students.html','Rotation guide and match'),('working-as-ophthalmologist-in-uk.html','Working in the UK'),('okap-study-plan.html','OKAP study plan')])

# ---------------- NICE vs AAO ----------------
def guidelines():
    b=key60(['UK (NICE and NHS) and US (AAO and ADA) guidance agree on most care but differ in thresholds, intervals and who does what.',
             'Glaucoma: NICE refers and treats ocular hypertension at 24 mmHg or more and offers 360° SLT first-line; the AAO 2026 update also strengthens SLT as first-line and emphasises OCT at baseline and follow-up.',
             'Diabetic eye screening: the NHS screens everyone with diabetes from age 12 with photographs and can extend low-risk intervals to two years; the ADA advises exams from diagnosis in type 2 and five years after onset in type 1, then every 1–2 years if no retinopathy.',
             'Cataract: NICE says do not restrict surgery by visual acuity; the decision rests on visual function and patient wishes, as in US practice.',
             'Wet AMD: NICE asks for urgent referral (within one working day) and treatment within 14 days.'])
    b+='<p class="lead">Side-by-side comparison tables of UK and US guidance for the commonest eye conditions, for doctors who move between systems or sit exams in either country. Always read the current guideline itself before applying it.</p>'
    b+=h2('gl-glaucoma','Glaucoma and ocular hypertension')
    b+=table(['Topic','UK: NICE NG81 (2017, updated 2022)','US: AAO POAG Preferred Practice Pattern (2026)'],[
        ('Referral and treatment threshold for ocular hypertension','Refer and offer treatment at IOP of 24 mmHg or more when there is a lifetime risk of sight loss','Treatment individualised by risk (age, IOP, cornea, disc, family history)'),
        ('First-line treatment','360° selective laser trabeculoplasty; generic prostaglandin analogue if SLT unsuitable or declined','SLT strengthened as a first-line option alongside medication'),
        ('Monitoring','Reassessment intervals depend on risk and control','Circumpapillary RNFL and macular ganglion cell OCT at baseline and follow-up; individualised monitoring to detect fast progression'),
        ('Corneal thickness','No longer needed to decide whether to treat ocular hypertension','Thin cornea and low corneal hysteresis listed as risk factors')])
    b+=h2('gl-dr','Diabetic retinopathy screening')
    b+=table(['Topic','UK: NHS Diabetic Eye Screening Programme','US: ADA Standards of Care (2026)'],[
        ('Who and when','Everyone with diabetes aged 12 and over','Type 1: within 5 years of onset; type 2: at diagnosis'),
        ('Method','Digital retinal photography, graded R0–R3 and M0–M1','Dilated comprehensive exam by an ophthalmologist or optometrist; approved AI systems acceptable for screening'),
        ('Interval','Annual; 24 months allowed for low-risk people where grading quality is shown','Every 1–2 years if no retinopathy and glycaemia at goal; otherwise at least yearly'),
        ('Referral','R3 (proliferative) urgently; R2 and M1 to hospital eye service or digital surveillance by risk','By severity; urgent for proliferative disease and centre-involving macular oedema')])
    b+=h2('gl-cat','Cataract')
    b+=table(['Topic','UK: NICE NG77 (2017)','US: AAO Cataract Preferred Practice Pattern'],[
        ('Referral threshold','Do not restrict access to surgery on the basis of visual acuity','Surgery when visual function no longer meets the patient\'s needs'),
        ('Biometry','Optical biometry; ultrasound if optical is not possible or not accurate','Optical biometry preferred'),('Second eye','Use 50% of the first-eye prediction error to refine second-eye IOL power (consider)','Second-eye surgery by need; immediate sequential bilateral surgery in selected patients')])
    b+=h2('gl-amd','Age-related macular degeneration')
    b+=table(['Topic','UK: NICE NG82 (2018)','US: AAO AMD Preferred Practice Pattern'],[
        ('Suspected wet AMD','Urgent referral to a macula service, normally within 1 working day','Prompt referral to a retina specialist'),
        ('Start of treatment','Within 14 days of referral','As soon as possible'),('Anti-VEGF choice','No clinically significant differences between agents in trials; choose by cost and patient factors','Any approved agent; bevacizumab widely used'),
        ('Supplements','No recommendation; antioxidant supplements listed as a research priority','AREDS2 formula for intermediate AMD or advanced AMD in one eye'),('Dry AMD','Do not call inactive wet AMD "dry AMD"','Monitor; intravitreal complement inhibitors are approved in the US for geographic atrophy')])
    b+=promo('frc2','Clinical questions that test UK guidance and best practice for the Part 2 Written.',UKO)
    b+=promo('okap','Questions grounded in BCSC and US practice patterns for OKAP and the ABO written exam.',US)
    b+='<p style="font-size:13px;color:#6b7785">Guidelines are updated; this page summarises versions current in November 2026. Check NICE (nice.org.uk), the NHS screening programme, the AAO and the ADA for the latest text.</p>'
    return dict(file='nice-vs-aao-eye-guidelines-compared.html',body=b,hub='misc',aud='PO',
        title='UK vs US Eye Guidelines Compared: NICE and NHS vs AAO and ADA for Glaucoma, Diabetic Retinopathy, Cataract and AMD',short='UK vs US Eye Guidelines',
        desc='Side-by-side tables of UK (NICE, NHS screening) and US (AAO Preferred Practice Patterns, ADA) guidance for glaucoma and ocular hypertension, diabetic retinopathy screening, cataract and AMD.',
        cards=[{"f":"NICE OHT treatment threshold","b":["IOP 24 mmHg or more with lifetime risk of sight loss"]},{"f":"NHS diabetic eye screening","b":["From age 12; annual, or 2-yearly for low risk"]},{"f":"NICE NG82 wet AMD","b":["Refer within 1 working day; treat within 14 days"]}],
        sources=['NICE NG81 Glaucoma: diagnosis and management (2017, updated 2022)','NICE NG77 Cataracts in adults (2017)','NICE NG82 Age-related macular degeneration (2018)','NHS Diabetic Eye Screening Programme guidance (2021–2025)','AAO Primary Open-Angle Glaucoma PPP (Ophthalmology 2026)','ADA Standards of Care in Diabetes—2026, section 12'],
        related=[('working-as-ophthalmologist-in-uk.html','Working in the UK'),('landmark-trials.html','Landmark trials'),('frcophth-part-2-oral-guide.html','Part 2 FRCOphth oral guide')])

# ---------------- Part 2 FRCOphth oral ----------------
def frc2oral():
    b=key60(['The Part 2 FRCOphth Oral has a Structured Viva (five 10-minute stations) and an OSCE (six stations, including a communication station run alongside the vivas).',
             'You must pass the Part 2 Written before you can sit the Oral, and you have four attempts.','Recent sittings have had pass marks of roughly 60–65% for each component, with overall pass rates often between about 60% and 75%.',
             'The exam is held in the UK and at international centres such as Dubai, Singapore, Malaysia, Cairo, New Delhi and Pakistan.',
             'Most candidates need 3–4 months of focused preparation, much of it practising aloud with colleagues.'])
    b+='<p class="lead">How the Part 2 FRCOphth Oral works, how it is marked, and how to practise for the vivas and clinical stations, with sample viva questions.</p>'
    b+=h2('p2-format','Format')
    b+=table(['Component','Stations','Notes'],[('Structured Viva','Five stations of 10 minutes each, double-marked','Includes patient investigations and data interpretation, and patient management'),
        ('OSCE','Six stations, worth 198 marks in total','Five clinical stations on a separate day, plus a communication station run with the vivas'),
        ('Passing','Pass both components, or pass the OSCE with a near-pass viva and a high enough combined score','Exact marks vary by sitting (Hofstee standard setting)')])
    b+='<p style="font-size:14px">From RCOphth candidate information and recent examination reports; read the current candidate pack.</p>'
    b+=h2('p2-plan','A 12-week preparation plan')
    b+=table(['Weeks','Focus'],[('1–2','Read the curriculum outcomes and recent exam reports; list weak areas'),('3–6','Subspecialty rotation: one per week with viva practice each evening'),
        ('7–8','Investigations and data interpretation: fields, OCT, FFA, ERG, imaging'),('9–10','Clinical stations: slit lamp, fundus, motility, pupils, lids, presenting aloud'),
        ('11','Communication: breaking bad news, consent, complaints, explaining risk'),('12','Two full mock days with consultants; rest')])
    b+=h2('p2-viva','Sample viva questions')+qa([
        ('An OCT shows subretinal fluid and a pigment epithelial detachment in a 75-year-old. Talk me through it.','Describe the scan systematically, suggest wet AMD, list differentials (central serous chorioretinopathy, polypoidal choroidal vasculopathy), and outline urgent anti-VEGF treatment and monitoring.'),
        ('A patient\'s glaucoma progresses despite three drops. What next?','Check adherence and technique, confirm progression and target pressure, and discuss SLT, trabeculectomy with antimetabolite, or a tube, with the risks of each.'),
        ('A child has leukocoria. How do you proceed?','Urgent assessment for retinoblastoma: examination under anaesthesia, ultrasound and MRI, and referral to a specialist centre; counsel the family.'),
        ('Explain the consent process for cataract surgery to a patient with one seeing eye.','Discuss benefits, specific risks (including loss of the only eye), alternatives, timing and support; document capacity and understanding.'),
        ('A Humphrey field shows a junctional scotoma. Where is the lesion?','At the junction of the optic nerve and chiasm: a central scotoma in one eye with a superotemporal defect in the other. Arrange MRI.')])
    b+=promo('frc2','Practise the clinical knowledge behind every viva station.',UKO)
    b+=traps('Common mistakes',['Answering without structure: describe, interpret, conclude, act.','Not practising aloud before the exam.','Neglecting the communication station.','Freezing on a station: move on, each station is a fresh start.'])
    b+='<p>Practise with our <a href="ophthalmology-osce-stations.html">OSCE spot stations</a>, <a href="viva-hot-seat.html">Viva Hot Seat</a>, <a href="ophthalmology-practical-exam-case-kit.html">case kit</a> and <a href="landmark-trials.html">landmark trials</a>.</p>'
    return dict(file='frcophth-part-2-oral-guide.html',body=b,hub='misc',aud='PO',
        title='Part 2 FRCOphth Oral Exam: Structured Viva and OSCE Format, Marking, 12-Week Plan and Sample Viva Questions',short='Part 2 FRCOphth Oral Guide',
        desc='Guide to the Part 2 FRCOphth Oral: five 10-minute structured viva stations, six OSCE stations, how passing works, international centres, a 12-week preparation plan and sample viva questions.',
        cards=[{"f":"Structured Viva","b":["Five stations of 10 minutes each"]},{"f":"OSCE","b":["Six stations, 198 marks, including a communication station"]},{"f":"Attempts","b":["Four"]}],
        sources=['Royal College of Ophthalmologists: Part 2 FRCOphth Oral candidate information and examination reports (2024–2026)'],
        related=[('ophthalmology-osce-stations.html','OSCE spot stations'),('viva-hot-seat.html','Viva Hot Seat'),('frcophth-decoded.html','FRCOphth Decoded')])

# ---------------- Fellowship application kit ----------------
def fellowship():
    b=key60(['A strong ophthalmology fellowship application shows a clear focus, a logbook with outcomes, research or audit, teaching and good references.',
             'Tailor your CV to the fellowship: put relevant surgery and outputs first.','Prepare for standard interview questions with short, specific examples.',
             'Apply 12–18 months ahead for many UK, US and Australian fellowships.','Keep your logbook anonymised: never include patient-identifiable details.'])
    b+='<p class="lead">A practical kit for ophthalmologists applying for clinical or surgical fellowships at home or abroad: CV structure, portfolio checklist, cover letter outline and interview questions.</p>'
    b+=h2('fk-cv','CV structure (two to four pages)')
    b+=ol(['Name, contact, registration and current post.','Qualifications and exams (with dates).','Clinical experience: posts with dates and what you did.','Surgical logbook summary: procedure counts and complication rates.',
           'Research and publications, presentations.','Audit and quality improvement with outcomes.','Teaching and training.','Leadership and management.','Courses and prizes.','References (three, at least one from your current supervisor).'])
    b+=h2('fk-port','Portfolio checklist')
    b+=ul(['Anonymised logbook with outcomes (for example cataract posterior capsule rupture rate, visual outcomes).','Two or three audits with re-audit.','Workplace-based assessments and feedback.','Teaching feedback.','Certificates of courses and exams.','Two-minute summary of your best case or project.'])
    b+=h2('fk-letter','Cover letter outline')
    b+=ol(['Why this fellowship and this unit, specifically.','Your relevant experience in two or three sentences with numbers.','What you will bring: research, teaching, service.','What you want to learn and how it fits your career plan.','Availability and visa or registration status.'])
    b+=h2('fk-int','Interview questions')+qa([('Why this fellowship?','Name specific features (case mix, technique, mentors) and link them to your goals.'),
        ('Tell us about a complication.','Use a structure: situation, what you did, outcome, what you learnt and changed.'),('Describe your audit.','Standard, result, change made, re-audit result.'),
        ('How do you handle a disagreement with a senior?','Patient safety first, discuss privately, escalate appropriately, document.'),('Where do you see yourself in five years?','A realistic plan that the fellowship clearly supports.')])
    b+=h2('fk-time','Timeline')+table(['When','Action'],[('18 months before','Identify units, contact current fellows'),('12 months','Exams, logbook and CV up to date; ask referees'),('9–12 months','Apply; prepare for interviews'),('6 months','Registration, visa, indemnity paperwork')])
    b+=promo('frc2','Strengthen your clinical knowledge before interviews and exit exams.',UKO)
    b+='<p>Also: <a href="working-as-ophthalmologist-in-uk.html">working in the UK</a>, <a href="us-ophthalmology-residency-for-international-graduates.html">US training for international graduates</a>, <a href="eye-clinic-registers-logs-printable.html">printable registers and logs</a>.</p>'
    return dict(file='ophthalmology-fellowship-application-kit.html',body=b,hub='misc',aud='PO',
        title='Ophthalmology Fellowship Application Kit: CV Structure, Portfolio Checklist, Cover Letter and Interview Questions',short='Fellowship Application Kit',
        desc='A practical kit for ophthalmology fellowship applications in the UK, US, Australia or at home: CV structure, portfolio checklist, cover letter outline, common interview questions and a timeline.',
        cards=[{"f":"Complication question structure","b":["Situation, action, outcome, learning and change"]},{"f":"When to apply","b":["12–18 months ahead for many fellowships"]}],
        sources=['Royal College of Ophthalmologists: careers and training guidance','Original guidance written for RPC Rounds'],
        related=[('working-as-ophthalmologist-in-uk.html','Working in the UK'),('us-ophthalmology-residency-for-international-graduates.html','US training for IMGs'),('ophthalmology-exams-abroad.html','Exams abroad')])
