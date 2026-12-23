# Clinical protocols 27-33 (23 Dec 2026): everyday adult clinic. Original text.
from ph import ul, ol, chk, tbl, flag, note
P = []
VEGF = tbl(['Drug', 'Dose in 0.05 mL', 'Usual start', 'Notes'], [
     ['Bevacizumab (off-label)', '1.25 mg', 'Monthly', 'Lowest cost. Repackaged syringes: use a trusted pharmacy, one vial per session by your policy, and record the batch'],
     ['Ranibizumab or an approved biosimilar', '0.5 mg', 'Monthly', 'Biosimilars are widely used in India; record the brand'],
     ['Aflibercept 2 mg or an approved biosimilar', '2 mg', 'Monthly', 'Common choice when vision is 6/15 or worse in diabetic oedema'],
     ['Aflibercept 8 mg', '8 mg in 0.07 mL', 'Monthly', 'Allows longer gaps in many eyes; check the local label for each disease'],
     ['Faricimab', '6 mg', 'Monthly', 'Blocks VEGF-A and Ang-2; longer gaps in many eyes'],
     ['Brolucizumab', '6 mg', 'Monthly (AMD); 6-weekly (diabetic oedema)', 'Warn about and look for inflammation and retinal vasculitis; stop at once if either appears']])
SAFE = ul('Postpone if there is active infection of the lids, conjunctiva or tear sac.',
          'Ask about a stroke or heart attack in the last 3 months, and about pregnancy: discuss with the physician before injecting.',
          'Continue blood thinners. Use povidone-iodine 5% in the conjunctival sac for every injection; routine antibiotic drops are not needed.',
          'Check that the patient can count fingers or see hand movements straight after the injection; if not, relieve the pressure at once.',
          'Tell the patient to come the same day for pain, redness or falling vision, above all on days 2 to 7. See the <a href="intravitreal-injection-protocol.html">injection protocol</a>.')

# ---------------------------------------------------------------- 27 Glaucoma suspect
P.append(dict(
 file='glaucoma-suspect-ocular-hypertension-protocol.html', short='Glaucoma Suspect Protocol', hub='glaucoma', aud='POT', subs=['G'], uses=['F', 'I'],
 title='Glaucoma Suspect and Ocular Hypertension: Clinical Protocol for Work-up, When to Treat and How Often to Review (Printable)',
 desc='A clinic protocol for the glaucoma suspect and ocular hypertension: repeat pressure readings, corneal thickness, gonioscopy, disc and OCT, two reliable fields, risk factors, who to treat and who to watch, laser trabeculoplasty or drops first, review intervals, disc suspects that are not glaucoma, a flowchart and a print-ready page.',
 meta=('Adults with raised pressure, a suspicious disc or field, a narrow angle or a strong family history', 'Eye OPD, optometry clinic', 'Ophthalmologist, optometrist, technician'),
 key=[('Never decide on one reading', 'repeat the pressure on another day, at a different time, with Goldmann applanation.'),
      ('Gonioscopy in every suspect', 'many suspects in India have a narrow angle, which changes the whole plan.'),
      ('Structure and function must agree', 'a thin rim should match the nerve fibre layer loss and the field defect. If they do not, repeat or think again.'),
      ('Treat risk, not only the number', 'a thin cornea, a larger cup, older age, higher pressure and family history raise the risk of conversion.'),
      ('Selective laser trabeculoplasty or a prostaglandin', 'both are sound first treatments when the angle is open and treatment is needed.')],
 lead='A glaucoma suspect has a finding that raises the question without answering it: a pressure above 21 mmHg, a large or uneven cup, a doubtful field, a narrow angle or an affected parent. Most suspects never go blind, and some with normal pressure already have glaucoma. This protocol helps you do the same complete work-up each time, decide who needs treatment now, and give everyone else a review date they will keep.',
 flags=('Do not label as a simple suspect if', 'The disc is pale beyond the cup, colour vision is poor, or the field loss respects the vertical midline: image the brain and orbits', 'Vision has fallen quickly, or the patient is young with rapid field loss', 'The pressure is 35 mmHg or more: treat today while you complete the work-up', 'The angle is closed or closable, or there are iris new vessels'),
 flow=[('start', 'Raised pressure, suspicious disc or field, or family history'),
       ('do', 'History, vision, pupils, Goldmann pressure, corneal thickness, gonioscopy, dilated disc examination'),
       ('q', 'Angle open?'),
       ('br', [('No', [('urgent', 'Treat as primary angle closure disease: iridotomy or lens surgery as indicated')]),
               ('Yes', [('do', 'Disc photo, OCT nerve fibre layer and ganglion cells, 24-2 field; repeat a doubtful field')])]),
       ('q', 'Matching disc and field damage?'),
       ('br', [('Yes', [('do', 'This is glaucoma: set a target pressure and treat')]),
               ('No', [('q', 'Pressure 24 mmHg or more with risk factors, or 30 mmHg or more?'),
                       ('br', [('Yes', [('do', 'Offer laser trabeculoplasty or a prostaglandin; review in 1 to 4 months')]),
                               ('No', [('ok', 'No treatment; review in 6 to 24 months by risk')])])])]),
       ('info', 'At every visit compare with the baseline photo, OCT and field')],
 secs=[
  ('hist', 'Step 1: history that changes the risk', chk(
     'Parent, brother or sister with glaucoma, and whether any relative lost sight.',
     'Steroids by any route: drops, creams near the eye, inhalers, nasal sprays, tablets, joint injections and skin-lightening creams.',
     'Injury, past eye surgery, laser refractive surgery (makes the pressure read low), high myopia or hyperopia.',
     'Migraine, cold hands, night-time low blood pressure or bedtime blood pressure tablets, sleep apnoea, major blood loss.',
     'Asthma, slow pulse, kidney stones and sulfa allergy, which decide the drops you can use.')),
  ('exam', 'Step 2: the full baseline', tbl(['Test', 'How', 'What to record'], [
     ['Pressure', 'Goldmann, both eyes, on at least two visits at different times', 'Value, time, tonometer. Highest reading so far'],
     ['Corneal thickness', 'Ultrasound or optical pachymetry', 'Value only. Do not use a correction formula; treat a thin cornea (below about 520 to 555 µm) as a risk factor'],
     ['Gonioscopy', 'Dark room, small bright beam, no light on the pupil; indent if closed', 'Structures seen in each quadrant, pigment, synechiae, recession'],
     ['Disc', 'Dilated, stereoscopic, 78 D or 90 D lens', 'Disc size, rim in each quadrant, notch, haemorrhage, nerve fibre layer wedge, parapapillary atrophy'],
     ['OCT', 'Nerve fibre layer and macular ganglion cells', 'Signal strength, segmentation errors, pattern of loss. Red can be normal in myopia and small or tilted discs'],
     ['Field', '24-2 (add 10-2 if the ganglion cells near fixation are thin)', 'Reliability, pattern deviation, hemifield test. Repeat an abnormal first field before you act']]) +
     note('Large discs have large cups. Measure the disc height with the slit beam: a cup of 0.7 can be normal in a 2.3 mm disc and abnormal in a 1.4 mm disc.')),
  ('risk', 'Step 3: decide who to treat', tbl(['Situation', 'Usual plan'], [
     ['Disc damage and a matching, repeatable field defect', 'Glaucoma at any pressure: treat to a target'],
     ['Definite progressive disc or nerve fibre layer change, normal field', 'Early (pre-perimetric) glaucoma: treat'],
     ['Pressure 30 mmHg or more, healthy disc', 'Treat in most patients'],
     ['Pressure 24 to 29 mmHg, healthy disc', 'Offer treatment if the risk of visual loss in their lifetime is real: thin cornea, larger cup, family history, long life expectancy, only one good eye, poor access to review'],
     ['Pressure 22 to 23 mmHg, healthy disc', 'Watch, unless several strong risk factors are present'],
     ['Suspicious disc, normal pressure and field', 'Baseline photo and OCT, repeat at 6 to 12 months; change decides']]) +
     '<p>In the Ocular Hypertension Treatment Study, treatment cut the 5-year conversion rate from 9.5% to 4.4%. Nine out of ten untreated patients did not convert in that time, so watching is often right. Estimate the risk with the <a href="ocular-hypertension-glaucoma-risk-calculator.html">ocular hypertension risk calculator</a>.</p>'),
  ('treat', 'Step 4: first treatment', tbl(['Option', 'How', 'Points'], [
     ['Selective laser trabeculoplasty', '360°, one or both eyes; pressure check after 1 to 3 hours if at risk of a spike and again at 4 to 8 weeks', 'Open angle only. Not for uveitic or neovascular glaucoma; use low energy in heavy pigment. The effect fades over years and can be repeated'],
     ['Prostaglandin drop', 'Latanoprost, travoprost, bimatoprost or tafluprost once at night', 'Avoid in active uveitis or macular oedema. Warn about redness, lashes and iris colour'],
     ['Beta-blocker', 'Timolol 0.5% once in the morning or twice a day', 'Not in asthma, COPD with wheeze, heart block or slow pulse'],
     ['Second line', 'Brimonidine, dorzolamide or brinzolamide, netarsudil, or a fixed combination', 'Change one thing at a time; check the technique before adding a bottle']]) +
     '<p>Aim first for a pressure 20% below baseline and under 24 mmHg in ocular hypertension. For glaucoma use the <a href="glaucoma-target-iop-calculator.html">target pressure calculator</a>.</p>'),
  ('review', 'Step 5: review intervals', tbl(['Group', 'Next review', 'Tests'], [
     ['New treatment or pressure not controlled', '1 to 4 months', 'Pressure, side effects, technique'],
     ['Suspect, doubtful change', '6 to 12 months', 'Pressure, disc, field, OCT'],
     ['Suspect, stable and controlled', '12 to 18 months', 'Pressure, disc, field, OCT'],
     ['Ocular hypertension, healthy disc and field, controlled', '18 to 24 months', 'Pressure, disc, field'],
     ['Narrow angle not lasered', '6 to 12 months', 'Repeat gonioscopy; explain attack symptoms']]) +
     '<p>These intervals follow the range used by NICE. Shorten them for one-eyed patients, high myopia, disc haemorrhage or a thin cornea.</p>'),
  ('counsel', 'What to tell the patient', ul(
     'You do not have glaucoma today, but you have a higher chance of getting it. That is why the review date matters.',
     'Glaucoma gives no early warning. Feeling well is not a reason to miss the test.',
     'Ask your brothers, sisters and children over 40 to have an eye pressure and nerve check.',
     'Tell every doctor before you take steroid drops, creams, sprays or tablets.'))],
 docs=['Highest pressure, time and tonometer; corneal thickness', 'Gonioscopy by quadrant', 'Disc size and rim; photo and OCT saved', 'Field reliability and result', 'Risk factors and the reason to treat or watch', 'Review date given and recall set'],
 sources=['Kass MA et al. The Ocular Hypertension Treatment Study. Arch Ophthalmol 2002;120:701-13', 'Gordon MO et al. Baseline factors that predict the onset of primary open-angle glaucoma. Arch Ophthalmol 2002;120:714-20', 'Gazzard G et al. LiGHT trial. Lancet 2019;393:1505-16; six-year results, Ophthalmology 2023', 'NICE guideline NG81: Glaucoma, diagnosis and management (updated 2022)', 'European Glaucoma Society. Terminology and Guidelines for Glaucoma, 6th edition'],
 topic='<a href="poag-ocular-hypertension.html">Primary open-angle glaucoma and ocular hypertension</a>',
 related=[('poag-ocular-hypertension.html', 'POAG and ocular hypertension'), ('target-iop-glaucoma.html', 'Target IOP'), ('gonioscopy-grading.html', 'Gonioscopy grading'), ('slt-first-line-light-trial.html', 'SLT as first-line treatment: the LiGHT trial')]))

# ---------------------------------------------------------------- 28 DME
P.append(dict(
 file='diabetic-macular-oedema-protocol.html', short='Diabetic Macular Oedema Protocol', hub='retina', aud='POT', subs=['R'], uses=['F', 'I'],
 title='Diabetic Macular Oedema: Clinical Protocol for OCT, Choosing Injection, Steroid or Laser, and Follow-up (Printable)',
 desc='A clinic protocol for diabetic macular oedema: centre-involved or not, vision threshold for treatment, anti-VEGF choice and loading, when to switch, dexamethasone implant and laser, cataract surgery with macular oedema, blood sugar, blood pressure and kidney checks, a flowchart and a print-ready page.',
 meta=('Adults with diabetes and retinal thickening at the macula', 'Eye OPD, retina clinic', 'Ophthalmologist, optometrist, OCT technician, physician'),
 key=[('Ask two questions', 'is the centre of the macula swollen on OCT, and is the vision 6/9 or worse?'),
      ('Centre-involved with reduced vision', 'start anti-VEGF injections, monthly until stable, then lengthen the gap.'),
      ('Centre-involved with vision 6/7.5 or better', 'watching closely is safe in most eyes; treat if vision falls.'),
      ('Baseline vision guides the drug', 'at 6/15 or worse, aflibercept 2 mg gained more letters than bevacizumab in the first year.'),
      ('Treat the patient too', 'blood sugar, blood pressure, lipids, kidney function and anaemia all affect the macula.')],
 lead='Diabetic macular oedema is the commonest reason people with diabetes lose reading and driving vision, and it often affects patients of working age. Injections work, but only when the patient keeps coming. This protocol sets out who needs an injection, who can wait, what to do when the macula stays wet, and how to plan the visits so that the family can manage them.',
 flags=('Act today or refer the same week if', 'New vessels, vitreous haemorrhage or a tractional detachment threatening the macula', 'New vessels on the iris or in the angle', 'Pain, redness or falling vision within 2 weeks of an injection', 'Blood pressure 180/110 mmHg or more, or swollen discs'),
 flow=[('start', 'Diabetes with macular thickening or exudates'),
       ('do', 'Best corrected vision, dilated fundus, OCT; grade the retinopathy; blood pressure and HbA1c'),
       ('q', 'Centre of the macula involved on OCT?'),
       ('br', [('No', [('ok', 'No injection. Review in 3 to 6 months; consider focal laser to leaking microaneurysms away from the centre')]),
               ('Yes', [('q', 'Vision reduced by the oedema (6/9 or worse)?'),
                        ('br', [('No', [('ok', 'Watch every 2 to 4 months; treat if vision drops a line or more')]),
                                ('Yes', [('do', 'Anti-VEGF monthly, usually 5 or more, until vision and OCT are stable')])])])]),
       ('q', 'Dry or stable after 5 to 6 injections?'),
       ('br', [('Yes', [('ok', 'Treat and extend by 2 to 4 weeks at a time')]),
               ('No', [('do', 'Check compliance, traction and ischaemia; switch drug or use a dexamethasone implant')])])],
 secs=[
  ('exam', 'Step 1: what to examine', chk(
     'Best corrected vision with a fresh refraction: blood sugar swings change the glasses number.',
     'Pupil and iris for new vessels before dilating; pressure.',
     'Dilated fundus: retinopathy grade, new vessels, pre-retinal blood, traction.',
     'OCT: centre thickness, cysts, subretinal fluid, hyperreflective dots, disorganised inner layers, vitreomacular traction, epiretinal membrane.',
     'OCT angiography or fluorescein angiography if vision is worse than the OCT explains (ischaemia), or before laser.')),
  ('body', 'Step 2: the general check', tbl(['Check', 'Usual aim (agree with the physician)', 'Why it matters for the eye'], [
     ['HbA1c', 'About 7% for most adults, higher in the frail', 'Very fast improvement can briefly worsen retinopathy: examine before and at 3 months after a big change in treatment'],
     ['Blood pressure', 'Below about 130/80 mmHg if tolerated', 'High pressure drives leakage'],
     ['Kidneys', 'Creatinine, urine albumin', 'Fluid overload and dialysis change the OCT'],
     ['Lipids', 'By heart risk', 'Hard exudates; fenofibrate slowed progression in trials'],
     ['Haemoglobin', 'Correct anaemia', 'Common and often missed in India'],
     ['Medicines', 'Pioglitazone', 'Can cause fluid retention and macular oedema: ask the physician about stopping']])),
  ('vegf', 'Step 3: anti-VEGF', VEGF + '<p><strong>Which drug first?</strong> In Protocol T, eyes starting at about 6/15 or worse gained 19 letters with aflibercept 2 mg, 14 with ranibizumab and 12 with bevacizumab at one year. With better starting vision the three were alike. Protocol AC showed that starting with bevacizumab and switching the poor responders to aflibercept gave similar 2-year vision to aflibercept from the start, which is useful when cost decides.</p><p><strong>How many?</strong> Plan 8 to 10 injections in the first year and far fewer later. Tell the family this on day one.</p>' + SAFE),
  ('other', 'Step 4: when injections are not enough', tbl(['Problem', 'What to do'], [
     ['Still swollen after 5 to 6 monthly injections', 'Confirm the visits were kept; repeat OCT and angiography; switch to aflibercept or faricimab, or use a steroid'],
     ['Cannot attend monthly, pseudophakic, or recent stroke or heart attack', 'Dexamethasone 0.7 mg implant, lasting about 3 to 4 months. Avoid in advanced glaucoma, ocular infection, and a torn posterior capsule or anterior chamber lens (the implant can move forward)'],
     ['Steroid treatment', 'Check pressure at 4 to 8 weeks each time; expect cataract in a phakic eye'],
     ['Leaking microaneurysms away from the centre', 'Focal laser'],
     ['Vitreomacular traction or a thick epiretinal membrane', 'Vitrectomy opinion'],
     ['Proliferative retinopathy too', 'Anti-VEGF first or together with pan-retinal laser, because laser alone can worsen the oedema. Do not rely on injections alone if the patient may miss visits'],
     ['Cataract', 'Treat centre-involved oedema before or at surgery; see <a href="cataract-surgery-uveitis-diabetes.html">cataract surgery in diabetes</a>']])),
  ('follow', 'Step 5: follow-up', tbl(['Stage', 'Interval'], [
     ['Loading', 'Every 4 weeks with vision and OCT'],
     ['Stable for two visits', 'Extend by 2 to 4 weeks, up to 12 to 16 weeks'],
     ['Worse on OCT or 5 letters lost', 'Inject and shorten the gap by 2 to 4 weeks'],
     ['Stable without treatment', 'Every 3 to 4 months in the first year, then 4 to 6 months'],
     ['Untreated, centre not involved', 'Every 3 to 6 months']])),
  ('counsel', 'What to tell the patient and family', ul(
     'The swelling comes from leaking blood vessels damaged by diabetes. The injections stop the leak; they do not cure the diabetes.',
     'Most people need several injections in the first year and fewer after that. Stopping early is the main reason sight is lost.',
     'Good sugar and blood pressure control protects both eyes.',
     'Come the same day if the eye becomes painful, red or blurred after an injection.') +
     '<p>Leaflets to hand over: <a href="intravitreal-injection-patient-guide.html">eye injections</a> and the <a href="diabetes-eye-action-plan.html">diabetes eye action plan</a>.</p>')],
 docs=['Vision (best corrected), pressure, retinopathy grade in each eye', 'OCT: centre involved or not, thickness, type of fluid', 'HbA1c, blood pressure, kidney function', 'Drug, dose, batch, eye and injection number', 'Response and next interval', 'Letter to the physician'],
 sources=['Wells JA et al. Protocol T. N Engl J Med 2015;372:1193-203', 'Baker CW et al. Protocol V. JAMA 2019;321:1880-94', 'Jhaveri CD et al. Protocol AC. N Engl J Med 2022;387:692-703', 'American Academy of Ophthalmology. Diabetic Retinopathy Preferred Practice Pattern and retina summary benchmarks', 'Schmidt-Erfurth U et al. EURETINA guidelines for diabetic macular edema. Ophthalmologica 2017;237:185-222'],
 topic='<a href="dme-oct-biomarkers.html">OCT biomarkers in diabetic macular oedema</a>',
 related=[('dme-oct-biomarkers.html', 'OCT biomarkers in DME'), ('diabetic-retinopathy-grading-follow-up-calculator.html', 'Diabetic retinopathy grading and follow-up'), ('treat-and-extend-anti-vegf.html', 'Treat and extend'), ('intravitreal-injection-protocol.html', 'Intravitreal injection protocol')]))

# ---------------------------------------------------------------- 29 wet AMD
P.append(dict(
 file='wet-amd-protocol.html', short='Wet AMD Protocol', hub='retina', aud='POT', subs=['R'], uses=['F', 'E'],
 title='Wet (Neovascular) AMD: Clinical Protocol for Fast Referral, Anti-VEGF Loading, Treat and Extend and Polypoidal Disease (Printable)',
 desc='A clinic protocol for neovascular age-related macular degeneration: distortion as a warning, referral within a week, OCT and angiography, polypoidal choroidal vasculopathy in Asian eyes, monthly loading, treat and extend, when to switch or stop, submacular haemorrhage, the fellow eye, a flowchart and a print-ready page.',
 meta=('Adults over 50 with new distortion, a central blur or macular fluid or blood', 'Optometry clinic, eye OPD, retina clinic', 'Ophthalmologist, optometrist, OCT technician'),
 key=[('New distortion is urgent', 'dilate and scan the same day; first injection within about 2 weeks of referral.'),
      ('Think of polypoidal disease', 'it is common in Indian and other Asian eyes: orange nodules, large or recurrent bleeds, a peaked or notched pigment epithelial detachment.'),
      ('Load, then extend', 'three monthly injections, then lengthen the gap by 2 to 4 weeks while the macula stays dry.'),
      ('Some fluid matters more', 'new intraretinal fluid or fresh blood needs a shorter gap; a little stable subretinal fluid can often be accepted.'),
      ('Watch the other eye', 'home Amsler grid and an OCT of both eyes at every visit.')],
 lead='In wet age-related macular degeneration, new vessels grow under or into the retina, leak and bleed. Untreated, central vision is usually lost within months. Treated early, many people keep reading vision for years. Two things decide the result: how quickly the first injection is given, and whether the visits continue. This protocol covers both, with a section on polypoidal choroidal vasculopathy, which is common in India.',
 flags=('Refer the same day if', 'A large new bleed under the macula, especially if less than 1 to 2 weeks old', 'Sudden loss of vision in the only good eye', 'Pain, redness or falling vision after an injection', 'Acute bulging of the retina or a vitreous haemorrhage with no view (ultrasound)'),
 flow=[('start', 'Over 50 with distortion, a central blur or macular blood'),
       ('do', 'Vision, Amsler grid, dilated fundus and OCT of both eyes the same day'),
       ('q', 'Fluid or blood from new vessels?'),
       ('br', [('Unsure', [('do', 'OCT angiography or fluorescein; add ICG if polyps are likely')]),
               ('No', [('ok', 'Dry AMD: Amsler grid, stop smoking, supplements if intermediate AMD; review 6 to 12 months')]),
               ('Yes', [('urgent', 'First anti-VEGF injection as soon as possible, within 2 weeks')])]),
       ('do', 'Three monthly injections, then assess'),
       ('q', 'Macula dry, no new blood, vision stable?'),
       ('br', [('Yes', [('ok', 'Inject and extend by 2 to 4 weeks, up to 12 to 16 weeks or more')]),
               ('No', [('do', 'Keep at 4 weeks or shorten; look for polyps; consider switching')])]),
       ('info', 'Scan the fellow eye at every visit')],
 secs=[
  ('confirm', 'Step 1: confirm the diagnosis', chk(
     'Symptoms: straight lines look bent, a grey patch in the centre, sudden trouble reading with one eye.',
     'Fundus: grey-green lesion, blood, exudate, drusen in either eye, orange-red nodules.',
     'OCT: intraretinal cysts, subretinal fluid, pigment epithelial detachment, hyperreflective material.',
     'OCT angiography or fluorescein angiography before the first injection if the cause is in doubt; ICG for suspected polyps.',
     'Think of other causes: myopic new vessels, central serous chorioretinopathy in a younger patient, punctate inner choroidopathy, macular telangiectasia, angioid streaks.')),
  ('treat', 'Step 2: treatment', VEGF + SAFE),
  ('extend', 'Step 3: treat and extend', tbl(['Finding at the visit', 'Plan'], [
     ['Dry, vision stable', 'Inject; next gap 2 to 4 weeks longer'],
     ['Small amount of stable subretinal fluid, good vision', 'Inject; keep the same gap or extend with care'],
     ['New intraretinal fluid, new blood or 5 letters lost because of activity', 'Inject; shorten the gap by 2 to 4 weeks'],
     ['Still wet after three injections at 4-week gaps', 'Continue to about 6 injections, look for polyps or another diagnosis, then switch drug'],
     ['Dry at 12 to 16 weeks for three visits', 'Discuss longer gaps or a pause with OCT every 4 to 8 weeks at first; many recur within a year'],
     ['Scar or atrophy at the centre and no chance of benefit', 'Discuss stopping; offer <a href="low-vision-aids-calculator.html">low vision help</a>']]) +
     '<p>Print the visit plan with the <a href="anti-vegf-injection-planner.html">anti-VEGF injection planner</a>.</p>'),
  ('pcv', 'Step 4: polypoidal choroidal vasculopathy', ul(
     '<strong>Suspect it</strong> with an orange nodule, a tall or notched pigment epithelial detachment, a "double-layer" sign on OCT, or a large bleed with few drusen.',
     '<strong>Confirm</strong> with ICG angiography where available.',
     '<strong>Treat</strong> with anti-VEGF loading. Aflibercept alone gave good two-year vision in the PLANET trial.',
     '<strong>Add photodynamic therapy</strong> if active polyps persist: in EVEREST II, ranibizumab with verteporfin closed more polyps and gained more letters than ranibizumab alone. Supply of verteporfin varies, so check before you promise it.')),
  ('blood', 'Step 5: a big bleed under the macula', ul(
     'Refer the same day to a vitreoretinal surgeon. Options within about 1 to 2 weeks are gas displacement with or without tissue plasminogen activator, or vitrectomy with subretinal treatment, always with anti-VEGF.',
     'If surgery is not possible, continue anti-VEGF injections.',
     'Do not stop blood thinners without the physician: the heart or brain risk is usually greater.')),
  ('counsel', 'What to tell the patient and family', ul(
     'The injections aim to keep the sight you have. About one in three people gain a useful amount of vision; most hold steady.',
     'Treatment often goes on for years. The gaps become longer when the eye stays dry.',
     'Cover each eye in turn once a week and look at the Amsler grid. New bending or a dark patch means come within a day or two.',
     'Stopping smoking is the most useful thing you can do for the other eye.') +
     '<p>Hand over the <a href="amsler-grid-test.html">Amsler grid</a> and the <a href="intravitreal-injection-patient-guide.html">eye injection leaflet</a>.</p>')],
 docs=['Date symptoms began and date of first injection', 'Vision each eye; lesion type; polyps suspected or confirmed', 'OCT: fluid type and place, in both eyes', 'Drug, batch, injection number, gap', 'Next date booked before the patient leaves', 'Low vision or support referral if needed'],
 sources=['CATT Research Group. N Engl J Med 2011;364:1897-908', 'Heier JS et al. VIEW 1 and VIEW 2. Ophthalmology 2012;119:2537-48', 'Silva R et al. TREND study of treat and extend. Ophthalmology 2018;125:57-65', 'Koh A et al. EVEREST II. JAMA Ophthalmol 2017;135:1206-13; Lee WK et al. PLANET. JAMA Ophthalmol 2018;136:786-93', 'NICE guideline NG82: Age-related macular degeneration', 'American Academy of Ophthalmology. Age-Related Macular Degeneration Preferred Practice Pattern'],
 topic='<a href="amd.html">Age-related macular degeneration</a>',
 related=[('amd.html', 'Age-related macular degeneration'), ('treat-and-extend-anti-vegf.html', 'Treat and extend'), ('anti-vegf-injection-planner.html', 'Anti-VEGF injection planner'), ('landmark-trials-amd.html', 'Landmark trials: AMD')]))

# ---------------------------------------------------------------- 30 RVO
P.append(dict(
 file='retinal-vein-occlusion-protocol.html', short='Retinal Vein Occlusion Protocol', hub='retina', aud='POT', subs=['R'], uses=['F', 'E'],
 title='Retinal Vein Occlusion: Clinical Protocol for Blood Tests, Macular Oedema, Ischaemia and Neovascular Glaucoma (Printable)',
 desc='A clinic protocol for branch and central retinal vein occlusion: blood pressure and blood tests, who needs clotting tests, ischaemic or not, anti-VEGF for macular oedema, steroid implant, sectoral or pan-retinal laser for new vessels, monthly gonioscopy to catch the 100-day glaucoma, a flowchart and a print-ready page.',
 meta=('Adults with a new branch, hemi or central retinal vein occlusion', 'Eye OPD, eye casualty, retina clinic', 'Ophthalmologist, optometrist, physician'),
 key=[('Measure the blood pressure today', 'a vein occlusion is often the first sign of untreated hypertension or diabetes.'),
      ('Two separate problems', 'macular oedema blurs the vision now; ischaemia causes new vessels and neovascular glaucoma later.'),
      ('Anti-VEGF first for macular oedema', 'monthly until stable. Early treatment gives the best result.'),
      ('Look at the undilated pupil and the angle', 'every month for 6 months in central vein occlusion, before you dilate.'),
      ('Laser for new vessels, not to prevent them', 'pan-retinal or sectoral laser as soon as new vessels appear.')],
 lead='A retinal vein occlusion is a blockage in the vein that drains the retina. It usually brings painless blurring in one eye over hours to days. The eye needs two kinds of care: treatment of the swollen macula, and a watch for new vessels that can cause painful, blinding glaucoma. The patient needs a third: a check of the heart and circulation, because the cause is usually high blood pressure, diabetes or raised lipids.',
 flags=('Same-day action if', 'New vessels on the iris or in the angle, or raised pressure in a painful eye', 'Blood pressure 180/110 mmHg or more, or swollen discs in both eyes', 'Vein occlusion with new headache, neurological signs or a rash', 'A pale, cloudy retina as well (combined artery occlusion): use the stroke pathway'),
 flow=[('start', 'Sudden painless blur; retinal haemorrhages in one sector or all four quadrants'),
       ('do', 'Vision, pupils (RAPD), pressure, undilated iris and gonioscopy, dilated fundus, OCT; blood pressure and glucose'),
       ('q', 'New vessels on the iris, angle, disc or retina?'),
       ('br', [('Yes', [('urgent', 'Pan-retinal laser (sectoral for a branch occlusion) with anti-VEGF; control pressure')]),
               ('No', [('q', 'Macular oedema with vision 6/9 or worse?'),
                       ('br', [('Yes', [('do', 'Anti-VEGF monthly until stable, then extend')]),
                               ('No', [('ok', 'Watch: monthly at first')])])])]),
       ('q', 'Central vein occlusion with poor vision, RAPD or wide non-perfusion?'),
       ('br', [('Yes', [('urgent', 'High risk: iris and gonioscopy every 4 weeks for 6 months')]),
               ('No', [('ok', 'Every 1 to 2 months for 6 months, then 3 to 6 monthly')])])],
 secs=[
  ('exam', 'Step 1: examine and classify', tbl(['Finding', 'Points to ischaemia'], [
     ['Vision', 'Worse than 6/60 in central vein occlusion'],
     ['Pupil', 'A clear relative afferent pupil defect'],
     ['Fundus', 'Dark blot haemorrhages, many cotton-wool spots, very dilated veins'],
     ['Angiography (fluorescein or wide-field OCT angiography)', 'Non-perfusion of 10 disc areas or more in central, 5 or more in branch occlusion'],
     ['Field or ERG', 'Constricted field; reduced b-wave']]) +
     '<p>About a third of non-ischaemic central vein occlusions become ischaemic within 3 years, most within the first 4 months. Re-check if the vision drops.</p>'),
  ('tests', 'Step 2: find the cause', tbl(['Who', 'Tests'], [
     ['Everyone', 'Blood pressure, HbA1c or glucose, full blood count, ESR, lipids, kidney function, ECG by the physician; pressure and discs for glaucoma in both eyes'],
     ['Under 50, both eyes, past or family clots, or no usual risk factor', 'Clotting opinion: homocysteine, antiphospholipid antibodies, thrombophilia tests as the physician advises. Ask about the contraceptive pill, hormone treatment, dehydration and recent severe infection'],
     ['Vasculitis or uveitis signs', 'TB tests, syphilis serology, ACE, chest X-ray, autoimmune screen. Eales disease and Behçet disease are important in young Indian men'],
     ['Very high ESR, raised protein, or both eyes', 'Protein electrophoresis for myeloma or Waldenström disease']]) +
     note('There is no proven benefit from starting aspirin or a blood thinner for the vein occlusion itself. Leave that decision to the physician, who treats the general risk.')),
  ('oedema', 'Step 3: macular oedema', VEGF +
     '<ul><li>Start soon. In the trials, patients who waited 6 months never fully caught up.</li><li>Give monthly injections until vision and OCT are stable on two or three visits, then extend by 2 to 4 weeks. The United States label for aflibercept 8 mg in vein occlusion is 3 to 5 monthly doses, then every 8 weeks.</li><li><strong>Dexamethasone 0.7 mg implant</strong> is an option when visits are difficult, after a recent stroke or heart attack, or if anti-VEGF fails. Check pressure at 6 to 8 weeks.</li><li><strong>Grid laser</strong> is a second choice for branch occlusion with a well-perfused macula. It does not help vision in central vein occlusion.</li><li>If vision is 6/60 or worse with wide macular ischaemia, explain that the scan may improve more than the sight.</li></ul>' + SAFE),
  ('nv', 'Step 4: new vessels and neovascular glaucoma', ul(
     '<strong>Do not laser to prevent.</strong> Watch closely, unless the patient cannot return for monthly checks, when early laser in a clearly ischaemic eye is reasonable.',
     '<strong>New vessels on the iris or angle:</strong> pan-retinal laser at once, 1,500 to 2,500 burns over one or two sessions, with an anti-VEGF injection for a quick effect.',
     '<strong>New vessels on the disc or retina in branch occlusion:</strong> laser to the affected sector.',
     '<strong>High pressure:</strong> timolol, brimonidine, a carbonic anhydrase inhibitor, atropine and steroid drops for pain. Avoid pilocarpine. Early glaucoma opinion.',
     'Anti-VEGF delays new vessels. The risk returns when injections stop, so restart monthly iris and angle checks at that point.') + '<p>Practise the laser plan on the <a href="retinal-laser-prp-barrage-simulator.html">retinal laser simulator</a>.</p>'),
  ('follow', 'Step 5: follow-up', tbl(['Type', 'First 6 months', 'After that'], [
     ['Ischaemic central vein occlusion', 'Every 4 weeks, undilated iris and gonioscopy first', 'Every 3 months to 1 year, then 6 monthly'],
     ['Non-ischaemic central vein occlusion', 'Every 4 to 8 weeks', 'Every 3 to 6 months to 2 years'],
     ['Branch occlusion', 'Every 4 to 8 weeks if treated or ischaemic', 'Every 3 to 6 months to 2 years'],
     ['On injections', 'Every 4 weeks, then extend', 'By response']])),
  ('counsel', 'What to tell the patient', ul(
     'A vein at the back of the eye is blocked. It is a circulation problem, so your blood pressure, sugar and cholesterol need checking this week.',
     'The swelling can be treated with injections, often several in the first year.',
     'Come at once if the eye becomes painful and red, or if the sight drops again, above all in the first 3 to 4 months.',
     'The other eye has a small extra risk. Control of blood pressure and not smoking protect it.'))],
 docs=['Date of onset; type and quadrant', 'Vision, RAPD, pressure, undilated iris, gonioscopy', 'OCT and perfusion', 'Blood pressure and tests sent; physician letter', 'Drug, batch, injection number', 'Date of next iris and angle check'],
 sources=['Central Vein Occlusion Study Group. Natural history and clinical management. Arch Ophthalmol 1997;115:486-91; N report, Ophthalmology 1995;102:1434-44', 'Branch Vein Occlusion Study Group. Am J Ophthalmol 1984;98:271-82; Arch Ophthalmol 1986;104:34-41', 'Campochiaro PA et al. BRAVO; Brown DM et al. CRUISE. Ophthalmology 2010;117', 'Scott IU et al. SCORE2. JAMA 2017;317:2072-87', 'Royal College of Ophthalmologists. Retinal Vein Occlusion clinical guideline', 'Aflibercept 8 mg: US FDA approval for macular oedema after retinal vein occlusion, November 2025'],
 topic='<a href="retinal-vein-occlusion.html">Retinal vein occlusion</a>',
 related=[('retinal-vein-occlusion.html', 'Retinal vein occlusion'), ('landmark-trials-retinal-vein-occlusion.html', 'Landmark trials: retinal vein occlusion'), ('neovascular-glaucoma.html', 'Neovascular glaucoma'), ('sudden-painless-vision-loss-protocol.html', 'Sudden painless vision loss protocol')]))

# ---------------------------------------------------------------- 31 Acute anterior uveitis
P.append(dict(
 file='acute-anterior-uveitis-protocol.html', short='Acute Anterior Uveitis Protocol', hub='uvea', aud='POT', subs=['U'], uses=['F', 'E'],
 title='Acute Anterior Uveitis: Clinical Protocol for Grading, Steroid Taper, Work-up and Referral (Printable)',
 desc='A clinic protocol for acute anterior uveitis (iritis): SUN grading, dilated examination of the back of the eye, intensive prednisolone with a written taper, cycloplegics, pressure spikes, herpetic clues, when to order HLA-B27, TB, syphilis and sarcoid tests in India, when to refer, a flowchart and a print-ready page.',
 meta=('Adults with a new or recurrent painful, light-sensitive red eye and cells in the anterior chamber', 'Eye casualty, eye OPD', 'Ophthalmologist, optometrist, physician or rheumatologist'),
 key=[('Dilate and look at the back of the eye', 'an anterior chamber reaction can be spill-over from toxoplasma, retinal necrosis or endophthalmitis.'),
      ('Hit hard, then taper slowly', 'prednisolone acetate 1% every hour at first, then reduce over 6 to 8 weeks.'),
      ('Always add a cycloplegic', 'it eases pain and prevents or breaks synechiae.'),
      ('One eye, raised pressure, patchy iris loss', 'think of herpes virus and treat with an oral antiviral as well.'),
      ('Second attack, both eyes, granulomatous or severe', 'investigate; in India include TB and syphilis.')],
 lead='Acute anterior uveitis is a common cause of a painful red eye in young adults. The first attack in one eye, without granulomas and with a normal fundus, usually settles well with drops and needs few tests. The skill lies in spotting the exceptions: infection, herpes, disease at the back of the eye, and the patient whose back pain has never been linked to the eye.',
 flags=('Refer or discuss the same day if', 'Hypopyon after surgery, an injection or an injury, or in an ill or immunosuppressed patient: treat as endophthalmitis until excluded', 'Vitritis, retinal whitening, vasculitis or disc swelling', 'Vision 6/60 or worse, or pressure above 35 mmHg', 'A child, an only eye, or no improvement in a week of proper treatment', 'Fever, weight loss, mouth or genital ulcers, or neurological signs'),
 flow=[('start', 'Painful red eye, light sensitivity, ciliary flush, cells in the chamber'),
       ('do', 'Vision, pressure, cornea with stain, cells and flare (SUN), KPs, iris, dilated fundus'),
       ('q', 'Infection, posterior disease, recent surgery or injury?'),
       ('br', [('Yes', [('urgent', 'Same-day specialist care; no steroid alone')]),
               ('No', [('do', 'Prednisolone acetate 1% hourly; cyclopentolate 1% or homatropine 2% three times a day')])]),
       ('q', 'First attack, one eye, non-granulomatous, mild to moderate?'),
       ('br', [('Yes', [('ok', 'No routine tests, but ask about back pain, bowel, skin and joints')]),
               ('No', [('do', 'FBC, ESR or CRP, syphilis serology, TB test, chest X-ray, HLA-B27, urinalysis; others by history')])]),
       ('do', 'Review in 3 to 7 days, then every 1 to 2 weeks during the taper'),
       ('ok', 'Quiet and off drops: advise early return for the next attack')],
 secs=[
  ('grade', 'Step 1: examine and grade', tbl(['SUN grade', 'Cells in a 1 mm × 1 mm beam', 'Flare'], [
     ['0', 'Fewer than 1', 'None'], ['0.5+', '1 to 5', ''], ['1+', '6 to 15', 'Faint'], ['2+', '16 to 25', 'Moderate: iris and lens detail clear'],
     ['3+', '26 to 50', 'Marked: iris and lens detail hazy'], ['4+', 'More than 50', 'Intense: fibrin']]) +
     chk('Corneal stain and sensation: a dendrite or old scars suggest herpes.', 'Keratic precipitates: fine, mutton-fat or stellate.', 'Iris: posterior synechiae, nodules, sectoral or diffuse loss of pigment.',
         'Pressure: low in most attacks; high suggests herpes, CMV, Posner-Schlossman or a steroid response.', 'Dilated view of the vitreous, disc, macula and periphery in both eyes. Use OCT if the vision is worse than expected.')),
  ('hist', 'Step 2: five questions about the rest of the body', ul(
     '<strong>Back:</strong> pain and stiffness for over 3 months, worse in the morning and better with exercise (axial spondyloarthritis).',
     '<strong>Skin:</strong> psoriasis, painful red shin nodules, a past shingles rash, white patches.',
     '<strong>Gut and mouth:</strong> long-standing diarrhoea, blood in stool, mouth or genital ulcers.',
     '<strong>Chest:</strong> cough, TB contact, past TB, breathlessness.',
     '<strong>Medicines:</strong> rifabutin, bisphosphonates, brimonidine, cancer immunotherapy, moxifloxacin tablets.')),
  ('treat', 'Step 3: treatment (adult)', tbl(['Drug', 'Dose', 'Cautions'], [
     ['Prednisolone acetate 1%', 'Every hour while awake for the first days (every 30 minutes for a few hours if severe); shake the bottle', 'Exclude an epithelial dendrite first; check the pressure at each visit'],
     ['Steroid ointment at night', 'Dexamethasone or betamethasone ointment, if available', 'Useful in severe attacks'],
     ['Cyclopentolate 1%, homatropine 2% or atropine 1%', 'Two to three times a day (atropine once or twice)', 'Avoid if the angle is narrow; blurred near vision'],
     ['Fresh synechiae', 'In clinic: cyclopentolate 1%, tropicamide 1% and phenylephrine 2.5%, repeated every 10 to 15 minutes', 'Check blood pressure and heart disease before phenylephrine'],
     ['Subconjunctival dexamethasone', '2 to 4 mg, single dose, for severe fibrin or hypopyon not due to infection', 'Specialist decision'],
     ['Raised pressure', 'Timolol, brimonidine, dorzolamide or oral acetazolamide', 'Avoid prostaglandins and pilocarpine in the acute attack'],
     ['Herpetic anterior uveitis', 'Aciclovir 400 mg (simplex) or 800 mg (zoster) five times a day, or valaciclovir 500 mg to 1 g three times a day, with the steroid drops', 'Adjust for kidney function; long, slow steroid taper']])),
  ('taper', 'Step 4: the taper', tbl(['Week', 'Prednisolone acetate 1%', 'Cycloplegic'], [
     ['1', 'Every hour while awake', 'Two to three times a day'],
     ['2', 'Every 2 hours', 'Two to three times a day'],
     ['3', 'Four times a day', 'At night'],
     ['4', 'Three times a day', 'Stop if quiet'],
     ['5', 'Twice a day', ''], ['6', 'Once a day', ''], ['7 to 8', 'Alternate days, then stop', '']]) +
     '<p>This is an example for an attack that settles on time. Move to the next step only if the cells have fallen at least two grades or to 0.5+ or less. Print the patient\'s own version with the <a href="steroid-eye-drop-taper-schedule-maker.html">steroid taper schedule maker</a>.</p>'),
  ('tests', 'Step 5: who needs tests', tbl(['Situation', 'Tests'], [
     ['First, mild to moderate, one eye, non-granulomatous, normal fundus', 'None needed as routine. Back pain: HLA-B27 and a rheumatology opinion'],
     ['Recurrent, both eyes, granulomatous, severe or longer than 3 months', 'Blood count, ESR or CRP, syphilis serology (treponemal test), IGRA or Mantoux, chest X-ray (CT if suspicious), HLA-B27, urinalysis, creatinine; ACE and calcium if sarcoid is likely; HIV with consent'],
     ['Raised pressure with coin-shaped precipitates, or poor response', 'Aqueous PCR for HSV, VZV and CMV'],
     ['Before tablets such as methotrexate, or a biologic', 'TB, hepatitis B and C, HIV, blood count, liver and kidney function']]) +
     note('A positive Mantoux or IGRA shows exposure to TB, which is common in India. Treat the eye as tuberculous only with matching eye signs, other causes excluded, and a physician\'s agreement.')),
  ('counsel', 'What to tell the patient', ul(
     'This is inflammation inside the eye. It is not an infection you can pass on.',
     'Use the drops exactly as written, even when the eye feels well. Stopping early brings it back.',
     'It can return in either eye. Pain, redness and light sensitivity again means drops the same day, so call at once.',
     'Tell us about back pain, bowel trouble, skin rashes or mouth ulcers.'))],
 docs=['Attack number, eye, days since onset', 'SUN cells and flare, KPs, synechiae, pressure', 'Dilated fundus findings in both eyes', 'Systemic questions asked and answers', 'Taper given in writing', 'Tests sent and review date'],
 sources=['Jabs DA et al. Standardization of Uveitis Nomenclature (SUN). Am J Ophthalmol 2005;140:509-16', 'College of Optometrists. Clinical Management Guideline: Uveitis (anterior)', 'Haroon M et al. DUET: identifying spondyloarthritis in acute anterior uveitis. Ann Rheum Dis 2015;74:1990-5', 'Agrawal R et al. Collaborative Ocular Tuberculosis Study (COTS) consensus guidelines. Ophthalmology 2021', 'American Academy of Ophthalmology. Basic and Clinical Science Course: Uveitis and Ocular Inflammation'],
 topic='<a href="uveitis-made-easy.html">Uveitis made easy</a>',
 related=[('uveitis-made-easy.html', 'Uveitis made easy'), ('hla-b27-acute-anterior-uveitis.html', 'HLA-B27 acute anterior uveitis'), ('uveitis-workup.html', 'Uveitis work-up'), ('uveitic-glaucoma.html', 'Uveitic glaucoma')]))

# ---------------------------------------------------------------- 32 HZO
P.append(dict(
 file='herpes-zoster-ophthalmicus-protocol.html', short='Zoster Ophthalmicus Protocol', hub='cornea', aud='POT', subs=['C', 'U'], uses=['F', 'E'],
 title='Herpes Zoster Ophthalmicus: Clinical Protocol for Antivirals, Eye Checks, Keratitis, Uveitis and Nerve Pain (Printable)',
 desc='A clinic protocol for shingles around the eye: antiviral tablets within 72 hours, doses and kidney adjustment, Hutchinson sign, dendriform and stromal keratitis, uveitis with raised pressure, retinal necrosis and nerve palsies, one-year low-dose valaciclovir after the ZEDS trial, nerve pain, vaccination, a flowchart and a print-ready page.',
 meta=('Adults with a shingles rash on the forehead, eyelid or nose', 'Eye casualty, eye OPD, dermatology and general practice', 'Ophthalmologist, optometrist, physician, dermatologist'),
 key=[('Antiviral tablets within 72 hours', 'and later than that if new blisters are still coming, the eye is involved or the patient is immunosuppressed.'),
      ('Hutchinson sign', 'blisters on the side or tip of the nose make eye disease much more likely, but its absence does not exclude it.'),
      ('Steroid drops only with an antiviral and an eye examination', 'never for an undiagnosed red eye with a rash.'),
      ('Check the pressure and dilate', 'zoster causes uveitis with high pressure, and retinal necrosis in the immunosuppressed.'),
      ('Ask about pain and offer the vaccine later', 'nerve pain is the commonest long-term problem.')],
 lead='Herpes zoster ophthalmicus is shingles in the forehead branch of the fifth nerve. About half of untreated patients develop eye disease, and trouble can appear weeks or months after the skin has healed. The rash makes the diagnosis easy. What protects sight is an antiviral at once, a proper eye examination, and a plan for the months that follow.',
 flags=('Same-day senior or hospital care if', 'Immunosuppressed (HIV, transplant, chemotherapy, high-dose steroid), or rash beyond one nerve area: intravenous aciclovir', 'Reduced vision with vitreous cells or white retinal patches (acute retinal necrosis)', 'Double vision, drooping lid, severe headache, confusion or weakness', 'Swollen lids with fever and proptosis (bacterial infection on top)', 'Pregnancy or a contact who is a newborn: discuss with the physician'),
 flow=[('start', 'Painful blistering rash on one side of the forehead or nose'),
       ('do', 'Start an oral antiviral today; pain relief; ask about immune state, kidneys, pregnancy'),
       ('q', 'Red eye, reduced vision, light sensitivity or Hutchinson sign?'),
       ('br', [('No', [('ok', 'Eye check within 1 week; earlier if symptoms')]),
               ('Yes', [('do', 'Full eye examination within 24 hours: stain, sensation, cells, pressure, dilated fundus, eye movements')])]),
       ('q', 'What is involved?'),
       ('br', [('Surface', [('do', 'Lubricants; antiviral tablets; antibiotic ointment to raw skin')]),
               ('Stroma or uveitis', [('do', 'Steroid drops with a slow taper, cycloplegic, pressure control, antiviral cover')]),
               ('Retina or nerves', [('urgent', 'Urgent retina or neurology care; IV or high-dose oral antiviral')])]),
       ('ok', 'Reviews at 1 week, 1 month, 3 months; discuss suppression and vaccine')],
 secs=[
  ('av', 'Step 1: antiviral treatment (adult, normal kidneys)', tbl(['Drug', 'Dose', 'Length', 'Kidney disease'], [
     ['Valaciclovir', '1 g three times a day', '7 to 10 days', 'Creatinine clearance 30 to 49: 1 g every 12 hours; 10 to 29: 1 g every 24 hours; below 10: 500 mg every 24 hours'],
     ['Aciclovir', '800 mg five times a day', '7 to 10 days', 'Clearance 10 to 25: 800 mg every 8 hours; below 10: every 12 hours'],
     ['Famciclovir', '500 mg three times a day', '7 days', 'Reduce by the product leaflet'],
     ['Intravenous aciclovir', '10 mg/kg every 8 hours', 'Until improving, then tablets', 'Reduce the dose; keep well hydrated; physician-led']]) +
     '<p>Drink plenty of water. Aciclovir and valaciclovir can cause confusion in older people with poor kidneys, so check the creatinine. Oral steroid does not prevent long-term nerve pain and is not routine.</p>'),
  ('eye', 'Step 2: what to look for in the eye', tbl(['Part', 'Finding', 'Treatment'], [
     ['Lids and skin', 'Swelling, crusts, scarring, exposure', 'Clean with saline, antibiotic ointment, lubricants; watch for lid scarring'],
     ['Conjunctiva, episclera, sclera', 'Redness, scleritis', 'Lubricants; oral NSAID if safe; specialist care for scleritis'],
     ['Epithelium', 'Small raised pseudodendrites without end bulbs, in the first weeks', 'Oral antiviral and lubricants; ganciclovir gel 0.15% five times a day if persistent'],
     ['Stroma', 'Coin-shaped (nummular) infiltrates, disc-shaped oedema', 'Prednisolone acetate 1% four to six times a day, slow taper over months; antiviral cover'],
     ['Nerves of the cornea', 'Reduced sensation, non-healing defect', 'Preservative-free lubricants, stop toxic drops, bandage lens, tarsorrhaphy, serum drops or nerve growth factor'],
     ['Uvea', 'Cells, sectoral iris loss, raised pressure', 'Steroid drops, cycloplegic, pressure drops (avoid prostaglandins at first), oral antiviral'],
     ['Retina and optic nerve', 'Necrosis, vasculitis, disc swelling', 'Emergency referral'],
     ['Eye movements', 'Third, fourth or sixth nerve palsy', 'Usually recovers in months; image if not typical, prism or patch']])),
  ('supp', 'Step 3: preventing recurrences', ul(
     'The Zoster Eye Disease Study (2025) tested valaciclovir 1 g once a day for a year in adults with recent zoster keratitis or iritis. The main result at 12 months was not significant (28% against 33% had new or worse eye disease). At 18 months there was a 27% relative reduction, and flare-ups were fewer.',
     'Discuss a year of valaciclovir 1 g daily with patients who have had keratitis or uveitis in the last year, especially repeated attacks. The trial included people with an eGFR of 45 or more. Check kidney function before and during treatment.',
     'Taper steroid drops very slowly. Many patients need one drop a day or on alternate days for months.')),
  ('pain', 'Step 4: pain', ul(
     'Acute pain: paracetamol, with or without a weak opioid for a few days.',
     'Pain after 3 months (post-herpetic neuralgia): gabapentin, pregabalin, or amitriptyline at night, started low by the physician. Watch for sleepiness and falls in older people.',
     'Capsaicin cream must not be used near the eye.')),
  ('vax', 'Step 5: vaccination', ul(
     'The recombinant zoster vaccine is given as two doses 2 to 6 months apart. It is available in India for adults of 50 and over, and for younger adults at high risk. It is not live, so it can be used in most immunosuppressed patients.',
     'Give it after the attack has settled. The best gap is not known; many wait until the eye has been quiet for some months. Tell the patient to report a red or painful eye after the vaccine, because flare-ups have been described.',
     'A young patient with shingles: offer an HIV test and ask about immune problems.')),
  ('follow', 'Step 6: follow-up', tbl(['When', 'What to check'], [
     ['1 week', 'Vision, stain, cells, pressure, dilated fundus if vision is down'],
     ['3 to 4 weeks', 'Stromal keratitis, uveitis, corneal sensation, lids'],
     ['3 months', 'Pressure, scarring, nerve pain'],
     ['Any time', 'Red, painful or blurred eye: same-day visit, even a year later']])),
  ('counsel', 'What to tell the patient', ul(
     'This is shingles, caused by the chickenpox virus waking up in a nerve. Take every tablet, on time, for the full course.',
     'People who have not had chickenpox can catch chickenpox from the blisters. Keep away from pregnant women who are not immune, newborn babies and people with weak immunity until all the blisters have crusted.',
     'Eye trouble can come after the skin has healed. Pain, redness, light sensitivity or blur means come the same day.',
     'Do not use steroid drops or creams that were not prescribed for this eye.'))],
 docs=['Date of rash and of first antiviral dose', 'Hutchinson sign; immune state; kidney function', 'Vision, corneal sensation, stain pattern, cells, pressure, fundus', 'Drugs, doses and stop dates', 'Plan for suppression and vaccine', 'Safety advice and review dates'],
 sources=['Cohen EJ et al. Low-dose valacyclovir in herpes zoster ophthalmicus: the Zoster Eye Disease randomized clinical trial. JAMA Ophthalmol 2025', 'Colin J et al. Valacyclovir and acyclovir in herpes zoster ophthalmicus. Ophthalmology 2000;107:1507-11', 'Liesegang TJ. Herpes zoster ophthalmicus. Ophthalmology 2008;115:S3-12', 'Centers for Disease Control and Prevention. Shingrix recommendations', 'College of Optometrists. Clinical Management Guideline: Herpes zoster ophthalmicus'],
 topic='<a href="herpes-zoster-ophthalmicus.html">Herpes zoster ophthalmicus</a>',
 related=[('herpes-zoster-ophthalmicus.html', 'Herpes zoster ophthalmicus'), ('cicatrising-conjunctivitis-neurotrophic-keratopathy.html', 'Neurotrophic keratopathy'), ('acute-retinal-necrosis.html', 'Acute retinal necrosis'), ('acute-anterior-uveitis-protocol.html', 'Acute anterior uveitis protocol')]))

# ---------------------------------------------------------------- 33 Graft rejection
P.append(dict(
 file='corneal-graft-rejection-protocol.html', short='Corneal Graft Rejection Protocol', hub='cornea', aud='POT', subs=['C'], uses=['F', 'E', 'S'],
 title='Corneal Graft Rejection: Emergency Protocol for Recognition, Hourly Steroid, Follow-up and Prevention (Printable)',
 desc='An emergency protocol for corneal graft rejection after penetrating, DALK, DSAEK and DMEK grafts: the RSVP symptoms, epithelial, stromal and endothelial signs, rejection or infection, hourly prednisolone acetate, when to use systemic methylprednisolone, pressure checks, follow-up, prevention in high-risk grafts, a flowchart and a print-ready page.',
 meta=('Anyone with a corneal graft and new redness, light sensitivity, blur or pain, however long ago the surgery was', 'Eye casualty, eye OPD, optometry clinic', 'Ophthalmologist, optometrist, cornea specialist, eye bank counsellor'),
 key=[('A red or blurred graft is rejection until proved otherwise', 'see the patient the same day.'),
      ('RSVP', 'Redness, Sensitivity to light, Vision drop, Pain. Teach it to every graft patient.'),
      ('First exclude infection', 'stain the graft and look for an infiltrate, a loose suture and a dendrite before you start steroid.'),
      ('Endothelial rejection', 'prednisolone acetate 1% every hour, day and night at first if severe, and see again in 24 to 72 hours.'),
      ('Many rejections can be reversed', 'success depends on starting early. Never stop steroid drops suddenly in a graft patient.')],
 lead='Rejection is the body\'s immune attack on the donor cornea and a leading cause of graft failure. It can happen weeks or decades after surgery, often after a missed steroid drop, a loose suture or another operation. The donor endothelium cannot regrow, so every day of delay costs cells. In a region where donor corneas are scarce, saving a graft is far better than repeating one.',
 flags=('Think again before you call it rejection if', 'There is an epithelial defect with an infiltrate: treat as <a href="microbial-keratitis-protocol.html">microbial keratitis</a>', 'There is a dendrite, or the original disease was herpes: treat the virus as well', 'The pressure is high: high pressure alone can make a graft cloudy', 'The graft never cleared after surgery (primary failure), or the edge of a DMEK or DSAEK graft is detached: check with OCT', 'There is hypopyon or vitritis: exclude endophthalmitis'),
 flow=[('start', 'Corneal graft with redness, light sensitivity, blur or pain'),
       ('do', 'Same day: vision, stain, sutures, KPs and line, cells, pressure, graft thickness; OCT for lamellar grafts'),
       ('q', 'Infiltrate, dendrite or loose suture?'),
       ('br', [('Yes', [('urgent', 'Scrape, or treat the infection first; remove a loose suture with antibiotic cover')]),
               ('No', [('q', 'Endothelial signs: KPs on the graft, a line, swelling?'),
                       ('br', [('Yes', [('urgent', 'Prednisolone acetate 1% hourly, cycloplegic; consider systemic steroid')]),
                               ('No', [('do', 'Epithelial, subepithelial or stromal: prednisolone 4 to 6 times a day')])])])]),
       ('do', 'Review in 24 to 72 hours, then weekly'),
       ('q', 'Clearing after 2 to 4 weeks?'),
       ('br', [('Yes', [('ok', 'Slow taper over months; long-term low dose')]),
               ('No', [('do', 'Graft failure likely: plan regraft when quiet')])])],
 secs=[
  ('exam', 'Step 1: recognise the type', tbl(['Type', 'What you see', 'Urgency'], [
     ['Epithelial', 'A raised line that stains and moves across the graft; few symptoms', 'Days'],
     ['Subepithelial', 'White spots under Bowman layer, like adenovirus, but only on the graft', 'Days'],
     ['Stromal', 'Haze and vessels from the host edge, in full-thickness and DALK grafts', 'Days'],
     ['Endothelial', 'Precipitates on the graft only, a Khodadoust line, swelling behind the line, cells in the chamber', 'Same day'],
     ['Mixed', 'Any combination', 'Same day']]) +
     '<p>DALK has no donor endothelium, so endothelial rejection cannot occur, but stromal and epithelial rejection can. DMEK has the lowest rejection rate (around 2% in many series), DSAEK is in between (about 10%), and full-thickness grafts are highest. DMEK rejection can be quiet: a few precipitates in a white eye.</p>'),
  ('treat', 'Step 2: treatment', tbl(['Type', 'Steroid', 'Also'], [
     ['Epithelial or subepithelial', 'Prednisolone acetate 1% four to six times a day, taper over 6 to 8 weeks', 'Lubricants'],
     ['Stromal', 'Prednisolone acetate 1% every 1 to 2 hours, then a slow taper', 'Remove loose or vascularised sutures'],
     ['Endothelial, mild to moderate', 'Prednisolone acetate 1% every hour while awake, steroid ointment at night', 'Cycloplegic; pressure control'],
     ['Endothelial, severe or high-risk graft', 'As above, every hour through the first night, or difluprednate 0.05% every 2 hours where available', 'Discuss one dose of IV methylprednisolone 500 mg, or oral prednisolone 1 mg/kg a day for 5 to 7 days, with the physician. Best evidence is for drops; the added benefit of systemic steroid is uncertain'],
     ['Past herpes', 'As above', 'Aciclovir 400 mg five times a day or valaciclovir 500 mg to 1 g two to three times a day while on intensive steroid, then a preventive dose (aciclovir 400 mg twice a day)']]) +
     note('Before systemic steroid: ask about diabetes, TB, stomach ulcer, high blood pressure, infection and mental illness, and check blood sugar.')),
  ('review', 'Step 3: review and taper', tbl(['When', 'What to do'], [
     ['24 to 72 hours', 'Symptoms, precipitates, thickness, pressure'],
     ['Weeks 1 to 2', 'Hourly drops until clearly better, then every 2 hours'],
     ['Weeks 3 to 8', 'Six times a day, then four; pressure at each visit'],
     ['Months 3 to 6', 'Reduce by one drop a day each month'],
     ['Long term', 'Once a day or less for full-thickness and high-risk grafts, often for life in pseudophakic eyes; loteprednol or fluorometholone if the pressure rises']]) +
     '<p>Measure the central thickness each time. A graft that has not begun to clear after 4 weeks of full treatment has probably failed.</p>'),
  ('prevent', 'Step 4: prevention', ul(
     '<strong>Know the high-risk graft:</strong> two or more quadrants of deep vessels, a previous rejection or failed graft, a large or off-centre graft, a child, active inflammation, herpes, chemical injury.',
     '<strong>Loose suture:</strong> take it out the same day, with an antibiotic drop and extra steroid for 1 to 2 weeks.',
     '<strong>Before cataract surgery, suture removal, laser or vaccination:</strong> many surgeons increase the steroid drops for a few weeks around the event. Rejection after vaccines is rare and vaccines should not be refused.',
     '<strong>High-risk grafts:</strong> tacrolimus ointment 0.03% or ciclosporin drops as steroid-sparing agents; systemic immunosuppression with a physician.',
     '<strong>Matching and new vessels:</strong> treat vessels before grafting.')),
  ('counsel', 'What to tell the patient', ul(
     'Your body is attacking the new cornea. We can often stop it if we start the drops today.',
     'Use the drops every hour as written, also at night if we ask you to.',
     'Remember RSVP: Redness, Sensitivity to light, Vision drop, Pain. Any one of them for more than a few hours means come the same day, even years after the operation.',
     'Never stop or run out of the steroid drops without asking us. Keep a spare bottle.'))],
 docs=['Graft type, date, indication, previous rejections', 'Current drops and any missed doses', 'Type of rejection; map of precipitates and line', 'Vision, thickness, pressure; photo', 'Treatment and time started', 'RSVP advice given; next visit'],
 sources=['Hudde T, Minassian DC, Larkin DF. Randomised controlled trial of corticosteroid regimens in endothelial corneal allograft rejection. Br J Ophthalmol 1999;83:1348-52', 'Guilbert E et al. Long-term rejection incidence and reversibility after penetrating and lamellar keratoplasty. Am J Ophthalmol 2013;155:560-9', 'EyeWiki, American Academy of Ophthalmology: Corneal Allograft Rejection and Failure', 'Randleman JB, Stulting RD. Prevention and treatment of corneal graft rejection: current practice patterns. Cornea 2006;25:286-90'],
 topic='<a href="keratoplasty-types.html">Types of keratoplasty</a>',
 related=[('keratoplasty-types.html', 'Types of keratoplasty'), ('microbial-keratitis-protocol.html', 'Microbial keratitis protocol'), ('steroid-eye-drop-taper-schedule-maker.html', 'Steroid taper schedule maker'), ('bullous-keratopathy-pseudophakic.html', 'Pseudophakic bullous keratopathy')]))
