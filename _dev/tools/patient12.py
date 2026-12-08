import sys
sys.path.insert(0, '/home/claude/tools')
import build_generic as G

ST = '<style>.grad-table td:first-child{white-space:normal}.grad-table{table-layout:auto}</style>\n'
T = '<div class="table-responsive"><table class="table table-bordered table-sm grad-table">'
URG = ('<div class="dr-flag"><p><b>See an eye doctor the same day (or go to an emergency department)</b> for: sudden loss or blurring of vision, '
       'a painful red eye, new flashes with a shower of floaters or a curtain over the vision, sudden double vision, '
       'or any eye injury or chemical splash.</p></div>')
P = []

# 1 Symptom checker -------------------------------------------------------
P.append(dict(file='eye-symptom-checker.html', hub='misc', aud='H',
 title='Eye Symptom Checker: Emergency, This Week or Routine?', short='Eye Symptom Checker',
 desc='Tick your eye symptoms to see whether you need an eye doctor today, within a week, or at a routine visit. A simple guide for patients and families, with the red-flag signs explained.',
 cards=[{"f": "Go today", "b": ["Sudden vision loss, painful red eye, new flashes and floaters, curtain over vision, injury or chemical splash, sudden double vision"]},
        {"f": "Within a week", "b": ["Gradual blur, a red eye that is not painful but not settling, a lump on the lid, watering that does not stop"]},
        {"f": "Chemical in the eye", "b": ["Rinse with clean water for at least 15–20 minutes first, then go to hospital"]}],
 sources=['American Academy of Ophthalmology: eye emergencies and when to see an ophthalmologist (EyeSmart)',
          'Royal College of Ophthalmologists: patient information on eye emergencies',
          'NHS: eye problems: when to get help'],
 related=[('eye-injury-emergency-treatment.html', 'Eye injury first aid'), ('chemical-eye-injury-first-aid.html', 'Chemical splash first aid'),
          ('floaters.html', 'Floaters'), ('eye-health-guides-for-patients.html', 'Eye health guides for patients')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Sudden loss of vision, a painful red eye, new flashes and floaters, a curtain over the vision, sudden double vision, and any eye injury or chemical splash need help <b>the same day</b>.</li>
<li>For a chemical splash, rinse the eye with plenty of clean water for at least 15 to 20 minutes <b>before</b> travelling to hospital.</li>
<li>Gradual blurring, a mildly red eye that is not settling, or a lid lump usually needs an eye check within a week or two.</li>
<li>This checker is a guide, not a diagnosis. If you are worried, contact an eye doctor.</li></ul></div>

<p class="lead">Not sure whether an eye problem is urgent? Tick every symptom that applies to you (or the person you are helping), then press the button. The checker tells you how soon to see an eye doctor.</p>

<div id="esc" class="dr-note" style="padding:14px 16px">
<p class="mb-2"><b>Symptoms affecting vision</b></p>
<label class="d-block"><input type="checkbox" data-l="3"> Sudden loss of vision or sudden severe blurring in one or both eyes</label>
<label class="d-block"><input type="checkbox" data-l="3"> A shadow, curtain or veil spreading across part of the vision</label>
<label class="d-block"><input type="checkbox" data-l="3"> New flashes of light, or a sudden shower of new floaters</label>
<label class="d-block"><input type="checkbox" data-l="3"> Sudden double vision, or a drooping eyelid with double vision</label>
<label class="d-block"><input type="checkbox" data-l="3"> Vision loss with headache, jaw pain on chewing or scalp tenderness (age over 50)</label>
<label class="d-block"><input type="checkbox" data-l="2"> Gradual blurring of vision over weeks or months</label>
<label class="d-block"><input type="checkbox" data-l="2"> Straight lines look wavy or bent, or a dark spot in the centre of vision</label>
<label class="d-block"><input type="checkbox" data-l="1"> Difficulty reading small print (age over 40)</label>
<label class="d-block"><input type="checkbox" data-l="1"> Few long-standing floaters that have not changed</label>
<p class="mb-2 mt-3"><b>Red or painful eye</b></p>
<label class="d-block"><input type="checkbox" data-l="3"> Red eye with moderate or severe pain, or pain on looking at light</label>
<label class="d-block"><input type="checkbox" data-l="3"> Red eye with blurred vision or haloes around lights, headache or vomiting</label>
<label class="d-block"><input type="checkbox" data-l="3"> Red, painful eye in a contact lens wearer, or a white spot on the cornea</label>
<label class="d-block"><input type="checkbox" data-l="3"> Red, swollen eyelids with fever, pain on moving the eye or a bulging eye</label>
<label class="d-block"><input type="checkbox" data-l="3"> Red eye in a newborn baby (first month of life) with discharge</label>
<label class="d-block"><input type="checkbox" data-l="3"> Red, painful eye after recent eye surgery or an eye injection</label>
<label class="d-block"><input type="checkbox" data-l="2"> Red, sticky or watery eye with little pain and normal vision for more than a week</label>
<label class="d-block"><input type="checkbox" data-l="1"> Bright red patch on the white of the eye without pain or blurred vision (common after coughing or straining)</label>
<label class="d-block"><input type="checkbox" data-l="1"> Itchy, watery eyes with sneezing (allergy)</label>
<p class="mb-2 mt-3"><b>Injury</b></p>
<label class="d-block"><input type="checkbox" data-l="4"> Chemical splash (acid, alkali, lime, cleaning products, cement)</label>
<label class="d-block"><input type="checkbox" data-l="3"> Something hit the eye hard, or a sharp object or metal fragment entered the eye</label>
<label class="d-block"><input type="checkbox" data-l="3"> A foreign body that will not wash out, or a scratch with pain and watering</label>
<p class="mb-2 mt-3"><b>Lids, lumps and other symptoms</b></p>
<label class="d-block"><input type="checkbox" data-l="2"> A lump on the eyelid that has lasted more than 2 weeks, is growing or bleeds</label>
<label class="d-block"><input type="checkbox" data-l="2"> Watering eye that does not stop, or discharge from the corner near the nose</label>
<label class="d-block"><input type="checkbox" data-l="2"> A child whose eye turns in or out, or a white reflection in the pupil in photographs</label>
<label class="d-block"><input type="checkbox" data-l="2"> Frequent headaches with reading or screen use</label>
<label class="d-block"><input type="checkbox" data-l="1"> Gritty, tired or dry eyes, especially with screens</label>
<label class="d-block"><input type="checkbox" data-l="1"> Eyelid twitching</label>
<p class="mt-3 mb-0"><button type="button" id="esc-go" class="btn btn-primary">Check how urgent</button> <button type="button" id="esc-reset" class="btn btn-light">Clear</button></p>
<div id="esc-out" class="mt-3" aria-live="polite"></div>
</div>
<script>
(function(){
 var out=document.getElementById('esc-out');
 var R={4:'<div class="dr-flag"><p><b>Emergency: act now.</b> Rinse the eye with plenty of clean running water for at least 15 to 20 minutes, holding the eyelids open. Remove contact lenses if possible. Then go straight to the nearest eye hospital or emergency department. Do not put any other drops, oils or home remedies in the eye. See <a href="chemical-eye-injury-first-aid.html">chemical splash first aid</a>.</p></div>',
 3:'<div class="dr-flag"><p><b>See an eye doctor today.</b> One or more of your symptoms can be a sign of a serious problem (for example retinal detachment, acute glaucoma, a corneal infection, stroke affecting vision, or an eye injury) where quick treatment can save sight. Contact an eye clinic or go to an emergency department today. Do not wait to see if it settles.</p></div>',
 2:'<div class="dr-note"><p><b>Book an eye examination within the next week or two.</b> Your symptoms are not usually an emergency, but they need to be checked. If anything gets worse, or a same-day symptom appears, seek help sooner.</p></div>',
 1:'<div class="dr-note"><p><b>Routine eye check.</b> Your symptoms are usually not urgent. Mention them at your next routine eye examination, or book one if you have not had a check in the last 1 to 2 years. See <a href="how-often-eye-check-adults.html">how often to have an eye check</a>.</p></div>',
 0:'<div class="dr-note"><p>Please tick at least one symptom. If you are worried and your symptom is not listed, contact an eye doctor.</p></div>'};
 document.getElementById('esc-go').addEventListener('click',function(){var m=0;document.querySelectorAll('#esc input[type=checkbox]').forEach(function(c){if(c.checked){m=Math.max(m,+c.getAttribute('data-l'));}});out.innerHTML=R[m]+'<p class="small mt-2 mb-0">This checker gives general guidance only and cannot examine your eyes.</p>';});
 document.getElementById('esc-reset').addEventListener('click',function(){document.querySelectorAll('#esc input[type=checkbox]').forEach(function(c){c.checked=false;});out.innerHTML='';});
})();
</script>

<h2 id="why" class="grad-section">Why these symptoms are urgent</h2>
''' + T + '''<thead><tr><th>Symptom</th><th>What it can mean</th></tr></thead><tbody>
<tr><td>New flashes, a shower of floaters, a curtain over vision</td><td>A retinal tear or detachment. A tear treated early with laser can prevent a detachment; a detachment needs surgery quickly.</td></tr>
<tr><td>Painful red eye with blurred vision, haloes, headache or vomiting</td><td>Acute angle-closure glaucoma, where eye pressure rises very high. It can damage the optic nerve within hours.</td></tr>
<tr><td>Painful red eye in a contact lens wearer, or a white spot on the cornea</td><td>A corneal ulcer (infection), which can scar the cornea quickly.</td></tr>
<tr><td>Sudden painless loss of vision</td><td>A blocked artery or vein in the eye (an "eye stroke"), bleeding inside the eye, or optic nerve disease. A blocked artery is linked with stroke risk and needs urgent assessment.</td></tr>
<tr><td>Vision loss with headache, jaw pain or scalp tenderness after 50</td><td>Giant cell arteritis, an inflammation of blood vessels that can blind both eyes unless steroids are started urgently.</td></tr>
<tr><td>Sudden double vision or a drooping lid</td><td>A nerve problem, sometimes caused by stroke, an aneurysm or raised pressure in the brain.</td></tr>
<tr><td>Swollen, red lids with fever and painful eye movements</td><td>Orbital cellulitis, an infection around the eye that needs antibiotics in hospital.</td></tr>
<tr><td>Chemical splash</td><td>Alkalis (lime, cement, cleaning products) and acids can burn the eye in minutes; immediate rinsing is the most important treatment.</td></tr>
</tbody></table></div>

<h2 id="dont" class="grad-section">What not to do</h2>
<ul>
<li>Do not put home remedies (breast milk, ghee, oils, plant juices, honey, rose water) in the eye. See <a href="natural-remedies-for-eyes-evidence.html">natural remedies: what the evidence says</a>.</li>
<li>Do not use old or someone else's eye drops, especially steroid drops.</li>
<li>Do not rub an injured eye or try to remove something stuck in it.</li>
<li>Do not drive yourself if your vision is reduced or you have had dilating drops.</li>
</ul>
<p>Related: <a href="eye-injury-emergency-treatment.html">eye injury first aid</a>, <a href="conjunctivitis-red-eye-school-work.html">conjunctivitis and returning to school or work</a>, <a href="subconjunctival-haemorrhage.html">red patch on the white of the eye</a>.</p>
'''))

# 2 How often -------------------------------------------------------------
P.append(dict(file='how-often-eye-check-adults.html', hub='misc', aud='H',
 title='How Often Should Adults Have an Eye Check? Schedule by Age, Diabetes, Glaucoma Risk and Medicines', short='How Often to Have an Eye Check',
 desc='How often adults should have a full eye examination: by age, and more often with diabetes, a family history of glaucoma, high myopia, steroid or hydroxychloroquine use. A clear schedule for patients.',
 cards=[{"f": "No symptoms, no risk factors", "b": ["Baseline full eye examination at 40", "40–54: every 2–4 years; 55–64: every 1–3 years; 65+: every 1–2 years"]},
        {"f": "Diabetes", "b": ["At least once a year, more often if retinopathy is present"]},
        {"f": "Hydroxychloroquine", "b": ["Baseline, then yearly after 5 years (sooner with risk factors)"]}],
 sources=['American Academy of Ophthalmology. Comprehensive Adult Medical Eye Evaluation Preferred Practice Pattern; clinical statement: frequency of ocular examinations',
          'American Diabetes Association. Standards of Care in Diabetes: retinopathy (section 12)',
          'Royal College of Ophthalmologists. Hydroxychloroquine and chloroquine retinopathy: recommendations on monitoring (2020)'],
 related=[('child-eye-test-age-guide.html', 'Eye tests for children by age'), ('diabetes-eye-action-plan.html', 'Diabetes and your eyes'),
          ('eye-symptom-checker.html', 'Eye symptom checker'), ('eye-health-guides-for-patients.html', 'Eye health guides for patients')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Many serious eye diseases, such as glaucoma and diabetic retinopathy, cause no symptoms until vision is already lost. Regular checks find them early.</li>
<li>Adults without symptoms or risk factors: a full baseline eye examination at 40, then every 2–4 years until 54, every 1–3 years from 55 to 64, and every 1–2 years from 65.</li>
<li>Diabetes: at least once a year. Family history of glaucoma, high myopia, long-term steroids or hydroxychloroquine: more often, as your doctor advises.</li>
<li>A vision test at an optical shop checks your glasses number; a full eye examination also checks eye pressure, the optic nerve and the retina.</li></ul></div>

<p class="lead">How often you need an eye check depends on your age, your health and your family history. Here is a simple schedule you can follow, based on international guidelines.</p>

<h2 id="adults" class="grad-section">Adults with no symptoms and no risk factors</h2>
''' + T + '''<thead><tr><th>Age</th><th>How often</th></tr></thead><tbody>
<tr><td>18–39 years</td><td>Every 5 to 10 years if your eyes are healthy and you do not need glasses; sooner if you notice any change.</td></tr>
<tr><td>40 years</td><td>A full baseline eye examination, even if you see well. This is when reading difficulty (presbyopia) starts and when glaucoma becomes more common.</td></tr>
<tr><td>40–54 years</td><td>Every 2 to 4 years.</td></tr>
<tr><td>55–64 years</td><td>Every 1 to 3 years.</td></tr>
<tr><td>65 years and over</td><td>Every 1 to 2 years, even without symptoms (cataract, glaucoma and macular degeneration become more common).</td></tr>
</tbody></table></div>

<h2 id="risk" class="grad-section">People who need checks more often</h2>
''' + T + '''<thead><tr><th>Situation</th><th>Suggested eye checks</th></tr></thead><tbody>
<tr><td>Diabetes (type 1 or type 2)</td><td>Type 2: a dilated retinal check at diagnosis, then at least yearly. Type 1: within 5 years of diagnosis, then yearly. More often if any retinopathy is found, and during pregnancy. If eyes are normal for several years and sugar control is good, your doctor may allow every 1–2 years. See <a href="diabetes-eye-action-plan.html">diabetes eye action plan</a>.</td></tr>
<tr><td>Parent, brother or sister with glaucoma</td><td>From about age 35–40, every 1–2 years (glaucoma runs in families).</td></tr>
<tr><td>High myopia (above about −6 D)</td><td>Every 1–2 years with a dilated retinal check; know the warning signs of retinal detachment.</td></tr>
<tr><td>High blood pressure, high cholesterol, smoking</td><td>As for your age group, and soon if vision changes; these increase the risk of eye strokes and macular degeneration.</td></tr>
<tr><td>Long-term steroid tablets, inhalers, creams or eye drops</td><td>Eye pressure check within a few weeks of starting steroid eye drops, and at least yearly for long-term steroid use (risk of glaucoma and cataract).</td></tr>
<tr><td>Hydroxychloroquine (for rheumatoid arthritis, lupus)</td><td>Baseline examination in the first year, then yearly from 5 years of use (sooner with kidney disease, high doses or tamoxifen). See <a href="medicines-that-affect-eyes.html">medicines that affect the eyes</a>.</td></tr>
<tr><td>Thyroid eye disease, previous eye surgery or injury</td><td>As advised by your eye doctor.</td></tr>
<tr><td>Contact lens wearers</td><td>At least yearly.</td></tr>
<tr><td>Children</td><td>See <a href="child-eye-test-age-guide.html">eye tests for children by age</a>.</td></tr>
</tbody></table></div>

<h2 id="what" class="grad-section">What a full eye examination includes</h2>
<ul>
<li>Vision test for distance and near, and checking your glasses number.</li>
<li>Examination of the front of the eye with a slit lamp (microscope).</li>
<li>Eye pressure measurement (for glaucoma).</li>
<li>Examination of the optic nerve and retina, usually after dilating drops.</li>
<li>Extra tests when needed: visual field test, OCT scan, retinal photographs.</li>
</ul>
<p>After dilating drops, vision is blurred and bright light is uncomfortable for a few hours, so bring sunglasses and do not drive yourself home.</p>
''' + URG + '''
'''))

# 3 Medicines -------------------------------------------------------------
P.append(dict(file='medicines-that-affect-eyes.html', hub='misc', aud='H',
 title='Medicines That Can Affect Your Eyes: What to Tell Your Eye Doctor', short='Medicines That Affect the Eyes',
 desc='Common medicines that can affect the eyes in plain language: steroids, hydroxychloroquine, tamsulosin, topiramate, blood thinners, ethambutol, amiodarone, isotretinoin, weight-loss injections and more, with what to tell your eye doctor.',
 cards=[{"f": "Tell your eye surgeon before cataract surgery", "b": ["Tamsulosin and similar prostate medicines (floppy iris)", "Blood thinners (do not stop them yourself)"]},
        {"f": "Steroids", "b": ["Can cause cataract and raised eye pressure (glaucoma)"]},
        {"f": "Topiramate", "b": ["Rare sudden angle-closure glaucoma, usually in the first weeks"]}],
 sources=['American Academy of Ophthalmology: drugs with ocular side effects (EyeSmart patient pages)',
          'Royal College of Ophthalmologists. Hydroxychloroquine and chloroquine retinopathy monitoring, 2020',
          'European Medicines Agency: semaglutide and non-arteritic anterior ischaemic optic neuropathy (2025)',
          'Chang DF, Campbell JR. Intraoperative floppy iris syndrome associated with tamsulosin. J Cataract Refract Surg 2005'],
 related=[('how-often-eye-check-adults.html', 'How often to have an eye check'), ('hydroxychloroquine-screening.html', 'Hydroxychloroquine screening (for doctors)'),
          ('eye-drugs-pregnancy-breastfeeding.html', 'Eye medicines in pregnancy (for doctors)'), ('weight-loss-drugs-bariatric-surgery-eye.html', 'Weight-loss medicines and the eye')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Bring a list (or photographs) of all your medicines, including eye drops, inhalers, creams and supplements, to every eye visit.</li>
<li>Before cataract surgery, always tell the surgeon if you take or have ever taken tamsulosin or similar prostate medicines, and if you take blood thinners.</li>
<li>Never stop a prescribed medicine on your own because of an eye worry; ask the doctor who prescribed it.</li>
<li>Most people on these medicines have no eye problems; the aim is to catch the rare problem early.</li></ul></div>

<p class="lead">Many medicines for other parts of the body can affect the eyes. Knowing which ones matter helps your eye doctor look for problems early, plan surgery safely and avoid harmful combinations.</p>

<h2 id="table" class="grad-section">Common medicines and their possible eye effects</h2>
''' + T + '''<thead><tr><th>Medicine (used for)</th><th>Possible eye effect</th><th>What to do</th></tr></thead><tbody>
<tr><td><b>Steroids</b>: prednisolone tablets, injections, inhalers, nasal sprays, skin creams near the eyes, steroid eye drops</td><td>Cataract; raised eye pressure (steroid glaucoma), which has no symptoms; worse eye infections</td><td>Eye pressure check if you use steroid eye drops or long-term steroids. Never use steroid eye drops without a prescription.</td></tr>
<tr><td><b>Hydroxychloroquine</b> (rheumatoid arthritis, lupus)</td><td>Damage to the retina after years of use, which does not reverse</td><td>Baseline eye check, then yearly from 5 years (or earlier with kidney disease or tamoxifen). Keep the dose as prescribed for your weight.</td></tr>
<tr><td><b>Tamsulosin, alfuzosin, silodosin</b> (prostate, urine flow; sometimes kidney stones)</td><td>Floppy iris during cataract surgery, making surgery more difficult; the effect can last even after stopping</td><td>Tell your cataract surgeon, even if you took it years ago. Do not stop it before surgery unless advised.</td></tr>
<tr><td><b>Topiramate</b> (epilepsy, migraine, weight loss)</td><td>Rarely, sudden blurred vision, eye pain and red eyes from angle-closure glaucoma, usually in the first weeks</td><td>Seek urgent eye care for sudden blur with eye pain; stop only under medical advice.</td></tr>
<tr><td><b>Blood thinners</b>: aspirin, clopidogrel, warfarin, apixaban, rivaroxaban, dabigatran</td><td>Bleeding on the white of the eye (usually harmless); bleeding risk during eyelid or orbital surgery and injections</td><td>Tell your eye surgeon. Most cataract surgery is done without stopping them. Never stop them on your own.</td></tr>
<tr><td><b>Ethambutol</b> (tuberculosis)</td><td>Optic nerve damage: blurred vision and poor colour vision</td><td>Eye check before starting and if vision or colour changes; report blurring early.</td></tr>
<tr><td><b>Amiodarone</b> (heart rhythm)</td><td>Harmless deposits on the cornea; rarely optic nerve swelling</td><td>Report blurred vision or haloes.</td></tr>
<tr><td><b>Isotretinoin</b> (acne)</td><td>Dry eyes, poor night vision, contact lens discomfort</td><td>Use lubricating drops; take care driving at night.</td></tr>
<tr><td><b>Antihistamines, some antidepressants, cold and cough medicines</b></td><td>Dry eyes; in people with narrow angles, rarely angle-closure glaucoma</td><td>Tell your doctor if you have been told you have narrow angles.</td></tr>
<tr><td><b>Semaglutide and other weight-loss or diabetes injections</b></td><td>Rapid improvement in sugar can briefly worsen diabetic retinopathy; a very rare optic nerve stroke (NAION) has been reported</td><td>Eye check if you have diabetic retinopathy before starting; seek urgent care for sudden painless vision loss.</td></tr>
<tr><td><b>Tamoxifen</b> (breast cancer)</td><td>Rarely, crystal deposits in the retina or cataract</td><td>Report any vision change.</td></tr>
<tr><td><b>Sildenafil, tadalafil</b> (erectile dysfunction)</td><td>Temporary bluish tint or light sensitivity; very rarely optic nerve stroke</td><td>Seek urgent care for sudden vision loss.</td></tr>
<tr><td><b>Pentosan polysulfate</b> (bladder pain)</td><td>Long-term use can damage the macula</td><td>Regular eye checks during long-term use.</td></tr>
<tr><td><b>Newer cancer and immune treatments</b></td><td>Dry eye, uveitis (inflammation inside the eye) and other effects</td><td>Your oncologist may arrange eye checks; report red, painful eyes or blurred vision.</td></tr>
</tbody></table></div>

<h2 id="tips" class="grad-section">Simple steps that help</h2>
<ul>
<li>Keep an up-to-date medicine list on your phone and show it at every visit.</li>
<li>Mention medicines you took in the past few years, not just those you take today (especially prostate medicines).</li>
<li>If you are starting a medicine on this list, ask whether you need an eye check.</li>
<li>For eye drops: ask whether a drop contains a steroid, and never use leftover drops for a new problem.</li>
</ul>
''' + URG + '''
'''))

# 4 Ageing ----------------------------------------------------------------
P.append(dict(file='eyes-and-ageing-whats-normal.html', hub='misc', aud='H',
 title="Eyes and Ageing: What's Normal, What's Not, and How to Stay Safe at Home", short='Eyes and Ageing',
 desc='Which eye changes after 40 and 60 are normal and which need a check: reading glasses, dry eye, floaters, cataract, glaucoma, macular degeneration, plus lighting and fall prevention at home.',
 cards=[{"f": "Normal with age", "b": ["Reading difficulty after 40", "Needing more light, slower adjustment to dark, mild dryness"]},
        {"f": "Not normal: see a doctor", "b": ["Wavy lines or a dark centre spot", "Sudden vision loss, new flashes and floaters", "Losing side vision, bumping into things"]},
        {"f": "Prevent falls", "b": ["Bright, even lighting on stairs", "Single-vision distance glasses for walking outdoors"]}],
 sources=['American Academy of Ophthalmology: eye health for older adults (EyeSmart)',
          'Age-Related Eye Disease Study 2 Research Group. JAMA 2013',
          'National Institute on Aging: falls and fractures in older adults; vision and fall risk'],
 related=[('how-often-eye-check-adults.html', 'How often to have an eye check'), ('living-with-low-vision.html', 'Living with low vision'),
          ('cataract-surgery.html', 'Cataract surgery'), ('amd.html', 'Macular degeneration')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Normal ageing changes: reading difficulty after 40, needing more light, slower adjustment to the dark, mild dryness, a few floaters.</li>
<li>Not normal: wavy or missing central vision, sudden vision loss, a shower of new floaters, losing side vision, double vision. These need an eye check.</li>
<li>Cataract, glaucoma and macular degeneration become common after 60, and treatment works best early: have an eye check every 1–2 years after 65.</li>
<li>Good lighting and the right glasses reduce falls.</li></ul></div>

<p class="lead">As we get older, the eyes change, just like the rest of the body. Some changes are a normal part of ageing and easy to manage; others are signs of disease that need treatment. This page helps you tell the difference.</p>

<h2 id="normal" class="grad-section">Normal changes with age</h2>
''' + T + '''<thead><tr><th>Change</th><th>Why it happens and what helps</th></tr></thead><tbody>
<tr><td>Difficulty reading small print (after about 40)</td><td>The lens inside the eye becomes less flexible (presbyopia). Reading glasses, bifocals or progressive lenses help. It is not a sign of eye disease.</td></tr>
<tr><td>Needing more light to read</td><td>The pupil becomes smaller and the lens lets in less light. Use a good reading lamp directed at the page.</td></tr>
<tr><td>Slower adjustment from light to dark, more glare at night</td><td>Normal ageing of the retina and lens; early cataract can add to glare. Take extra care driving at night.</td></tr>
<tr><td>Dry, gritty or watery eyes</td><td>Tear production falls with age, and lid oil glands work less well. Lubricating drops and warm compresses help.</td></tr>
<tr><td>A few floaters</td><td>The jelly inside the eye becomes watery with age. Long-standing floaters are harmless; a sudden shower is not (see below).</td></tr>
<tr><td>Loose, droopy eyelids</td><td>Skin and muscles weaken. If the lid covers the pupil or turns inwards or outwards, surgery can help.</td></tr>
<tr><td>A grey-white ring around the cornea (arcus)</td><td>Common and harmless in older people; in people under 50 a cholesterol check is sensible.</td></tr>
</tbody></table></div>

<h2 id="notnormal" class="grad-section">Changes that are not normal ageing</h2>
''' + T + '''<thead><tr><th>Symptom</th><th>Possible cause</th></tr></thead><tbody>
<tr><td>Gradual cloudy, foggy vision, glare from headlights, faded colours</td><td><a href="cataract-surgery.html">Cataract</a>: treated with a safe, quick operation when it affects daily life. You do not need to wait for it to "ripen".</td></tr>
<tr><td>Straight lines look wavy, a dark or blank spot in the centre</td><td><a href="amd.html">Macular degeneration</a>. Wet AMD needs urgent treatment with injections. Check each eye with an Amsler grid.</td></tr>
<tr><td>Usually no symptoms until late; then bumping into things, missing things at the side</td><td><a href="glaucoma-treatment.html">Glaucoma</a>. Found by an eye pressure and optic nerve check. Treatment prevents further loss.</td></tr>
<tr><td>Blurred or patchy vision in a person with diabetes</td><td><a href="diabetic-retinopathy-treatment.html">Diabetic retinopathy</a>: yearly checks are essential.</td></tr>
<tr><td>Sudden shower of floaters, flashes, a curtain over vision</td><td>Retinal tear or detachment: same-day check.</td></tr>
<tr><td>Sudden loss of vision in one eye</td><td>Eye stroke (blocked artery or vein) or optic nerve stroke: same-day check, and a check for heart and stroke risk.</td></tr>
<tr><td>Double vision</td><td>Nerve or muscle problem, sometimes stroke: urgent check.</td></tr>
<tr><td>Seeing vivid, silent pictures or patterns (people, flowers) with poor vision</td><td>Charles Bonnet syndrome: harmless hallucinations caused by vision loss, not mental illness. Tell your doctor; reassurance helps.</td></tr>
</tbody></table></div>
''' + URG + '''

<h2 id="falls" class="grad-section">Preventing falls: vision at home</h2>
<ul>
<li><b>Lighting:</b> bright, even light in corridors, stairs and bathrooms; night lights between the bedroom and toilet; light switches at the top and bottom of stairs.</li>
<li><b>Contrast:</b> mark the edges of steps with bright tape; use plates and cups that contrast with the table.</li>
<li><b>Clear the floor:</b> remove loose rugs, wires and clutter; keep frequently used items within easy reach.</li>
<li><b>Glasses:</b> bifocals and progressive lenses blur the ground when looking down; a pair of single-vision distance glasses for walking outdoors and on stairs reduces falls in active older people.</li>
<li><b>After cataract surgery</b> or a change of glasses, take extra care for a few days while you adjust.</li>
<li><b>Bathroom:</b> grab rails, non-slip mats, and a seat in the shower.</li>
<li>Check vision regularly; cataract surgery reduces falls in people with cataract.</li>
</ul>

<h2 id="healthy" class="grad-section">Keeping your eyes healthy as you age</h2>
<ul>
<li>Do not smoke; smoking increases the risk of cataract and macular degeneration.</li>
<li>Control blood pressure, diabetes and cholesterol.</li>
<li>Eat green leafy vegetables, fruit and fish; the AREDS2 vitamin formula is advised only for people with intermediate AMD after an eye check.</li>
<li>Wear sunglasses and a hat in strong sunlight.</li>
<li>Stay active and keep reading, hobbies and social contact; good vision supports independence.</li>
<li>If vision is reduced despite treatment, <a href="living-with-low-vision.html">low vision aids</a> can help with reading and daily tasks.</li>
</ul>
'''))

# 5 Caring for parent -----------------------------------------------------
P.append(dict(file='caring-for-parent-after-eye-surgery.html', hub='misc', aud='H',
 title='Caring for a Parent After Eye Surgery: Drops, Do and Don’t, Warning Signs', short='Caring for a Parent After Eye Surgery',
 desc='A practical guide for family carers after cataract or other eye surgery: how to put drops in someone else’s eye, a sample drop timetable, daily care, what is allowed, warning signs and what to say when you call the clinic.',
 cards=[{"f": "Giving drops to someone else", "b": ["Wash hands, tilt head back, pull lower lid down, one drop, close eye 1–2 minutes", "Wait 5 minutes between different drops"]},
        {"f": "Call the clinic the same day", "b": ["Increasing pain, worsening vision, increasing redness, discharge, nausea or vomiting"]},
        {"f": "Protect the eye", "b": ["Shield at night for the first week or as advised; no rubbing"]}],
 sources=['Royal College of Ophthalmologists: cataract surgery patient information',
          'American Academy of Ophthalmology: cataract surgery recovery (EyeSmart)'],
 related=[('after-cataract-surgery-care.html', 'After cataract surgery care'), ('how-to-put-eye-drops.html', 'How to put in eye drops'),
          ('eye-drop-timetable.html', 'Eye drop timetable'), ('after-cataract-hindi.html', 'After cataract surgery (Hindi)')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Follow the drop schedule exactly; a simple written chart and phone alarms prevent missed doses.</li>
<li>Wash your hands, use one drop, keep the bottle tip from touching the eye, and wait 5 minutes between different drops.</li>
<li>Protect the eye from rubbing, dust and water for the period your surgeon advises.</li>
<li>Increasing pain, worsening vision, increasing redness or discharge after surgery needs a call to the clinic the same day.</li></ul></div>

<p class="lead">Most eye operations, such as cataract surgery, are quick and recovery is smooth. But many older patients rely on a son, daughter or carer for eye drops and daily care. This guide is for you, the carer. Always follow the specific instructions from your surgeon if they differ.</p>

<h2 id="drops" class="grad-section">How to put drops in someone else's eye</h2>
<ol>
<li>Wash your hands with soap and dry them.</li>
<li>Ask your parent to sit or lie down and tilt the head back, looking up.</li>
<li>Gently pull the lower eyelid down with one finger to make a small pocket. Do not press on the eye.</li>
<li>Hold the bottle above the eye (resting your hand on their forehead helps keep it steady) and squeeze <b>one drop</b> into the pocket. Do not let the tip touch the eye or lashes.</li>
<li>Ask them to close the eye gently for 1 to 2 minutes without squeezing. Pressing lightly on the inner corner of the eye reduces the drop going into the nose and throat.</li>
<li>Wipe any overflow from the cheek with a clean tissue.</li>
<li>If there is more than one drop, wait <b>5 minutes</b> before the next one. Put drops before ointment.</li>
</ol>
<p>Shake suspension drops (often the white, milky steroid drops) before use. If you are not sure whether the drop went in, it is fine to put in one more. See also <a href="how-to-put-eye-drops.html">how to put in eye drops</a>.</p>

<h2 id="chart" class="grad-section">Sample drop timetable (example only)</h2>
<p>Your surgeon will give the exact drops and frequency. A typical plan after cataract surgery looks like this; make your own with our <a href="eye-drop-timetable.html">eye drop timetable maker</a>.</p>
''' + T + '''<thead><tr><th>Drop</th><th>Week 1</th><th>Week 2</th><th>Week 3</th><th>Week 4</th></tr></thead><tbody>
<tr><td>Antibiotic drop</td><td>4 times a day</td><td>4 times a day</td><td>Stop (or as advised)</td><td>&ndash;</td></tr>
<tr><td>Steroid drop (anti-inflammatory)</td><td>4–6 times a day</td><td>4 times a day</td><td>3 times a day</td><td>2 then 1 time a day, then stop</td></tr>
<tr><td>Lubricating drop</td><td colspan="4">As needed for comfort</td></tr>
</tbody></table></div>
<ul>
<li>Use phone alarms at fixed times, for example 8 am, 12 noon, 4 pm and 8 pm.</li>
<li>Tick each dose on a printed chart, especially if more than one family member is helping.</li>
<li>Keep the drops for each eye separate if both eyes are being treated; label bottles "RIGHT" and "LEFT".</li>
<li>Do not stop steroid drops suddenly unless the doctor says so.</li>
</ul>

<h2 id="dodont" class="grad-section">Daily care: do and don't</h2>
''' + T + '''<thead><tr><th>Do</th><th>Avoid</th></tr></thead><tbody>
<tr><td>Use the eye shield at night (usually for the first week) and when sleeping during the day</td><td>Rubbing or pressing the eye</td></tr>
<tr><td>Clean the closed lids gently with cooled boiled water and clean cotton, wiping from the inner corner outwards</td><td>Splashing water directly into the eye; swimming for 2–4 weeks</td></tr>
<tr><td>Wear dark glasses outdoors for comfort and protection from dust</td><td>Dusty places, smoke and wind for the first 1–2 weeks</td></tr>
<tr><td>Walk, read, watch TV and eat normally</td><td>Heavy lifting, bending with head down for long and strenuous exercise for about a week (or as advised)</td></tr>
<tr><td>Take usual medicines (diabetes, blood pressure, blood thinners) unless told otherwise</td><td>Eye make-up and kajal for 2–4 weeks</td></tr>
<tr><td>Bath from the neck down; hair wash with head tilted back after the first few days</td><td>Driving until the surgeon confirms vision is adequate</td></tr>
</tbody></table></div>

<h2 id="warning" class="grad-section">Warning signs: call the clinic the same day</h2>
<div class="dr-flag"><p>Call the clinic the same day, even at night or on a Sunday, if your parent has: <b>increasing pain</b> (mild discomfort is common, but pain that gets worse is not); <b>vision getting worse</b> rather than better; <b>increasing redness</b> or swelling; <b>sticky yellow or green discharge</b>; nausea or vomiting with eye pain; new floaters, flashes or a curtain over the vision; or an injury to the operated eye.</p></div>

<h2 id="call" class="grad-section">What to say when you call the clinic</h2>
<p>Having this information ready helps the doctor decide quickly:</p>
<ol>
<li>Patient's name, age and phone number registered at the clinic.</li>
<li>Which eye was operated on, what operation, and the date of surgery.</li>
<li>The main problem and when it started (for example "pain since last night, getting worse").</li>
<li>Vision now compared with yesterday: better, same or worse?</li>
<li>Which drops are being used and when the last dose was given.</li>
<li>Other illnesses (diabetes, blood thinners) and any fever.</li>
</ol>
<p>Example: "My father, Ramesh Patel, aged 72, had cataract surgery in the right eye on Monday. Since this morning the eye is more painful and his vision is worse than yesterday. He is using the antibiotic and steroid drops four times a day; the last dose was at 8 am. He has diabetes."</p>

<h2 id="followup" class="grad-section">Follow-up visits</h2>
<ul>
<li>Usually the next day or within the first week, then at about 3–6 weeks when final glasses are prescribed.</li>
<li>Bring all the drop bottles, the medicine list and the discharge papers to each visit.</li>
<li>If both eyes need surgery, the second eye is usually done a few weeks after the first.</li>
</ul>
'''))

# 6 One eye ---------------------------------------------------------------
P.append(dict(file='living-with-one-eye.html', hub='misc', aud='H',
 title='Living With Vision in One Eye: Depth, Driving, Work, Sport and Protecting the Good Eye', short='Living With Vision in One Eye',
 desc='Practical advice for people who see with only one eye: adjusting to reduced depth perception, driving and licence rules, work, sport, safety glasses, and protecting the remaining eye with regular checks.',
 cards=[{"f": "Protect the good eye", "b": ["Polycarbonate safety glasses for sport, DIY and risky work", "Regular eye checks; urgent care for any problem in the good eye"]},
        {"f": "Depth perception", "b": ["Most people adapt within months using other depth clues"]},
        {"f": "Driving", "b": ["Often allowed for private vehicles if the good eye meets the standard and the field is adequate; stricter for commercial licences"]}],
 sources=['American Academy of Ophthalmology: living with vision in one eye (EyeSmart)',
          'UK DVLA: monocular vision and driving guidance',
          'Central Motor Vehicles Rules, India: Form 1A medical certificate'],
 related=[('driving-eyesight-rules-india.html', 'Driving eyesight rules in India'), ('vision-standards-driving-jobs-india.html', 'Vision standards for driving and jobs'),
          ('sports-eye-protection.html', 'Sports eye protection'), ('disability-certificate-eyes.html', 'Disability certificate for eyes')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Many people live full, active lives with vision in one eye. Most adapt to reduced depth perception within a few months.</li>
<li>Protecting the remaining eye is the most important thing: wear polycarbonate safety glasses for sport, DIY and risky work.</li>
<li>Driving a private car is often possible if the good eye meets the vision standard and the side vision is adequate; commercial driving rules are stricter.</li>
<li>Have regular eye checks and seek care the same day for any problem in the good eye.</li></ul></div>

<p class="lead">Losing vision in one eye, through injury, disease or a condition present since childhood (such as a lazy eye), changes how you see the world. The good news is that the brain is very adaptable. This guide covers the practical side of living with one seeing eye.</p>

<h2 id="adjust" class="grad-section">Adjusting to one eye</h2>
<ul>
<li><b>Depth perception:</b> two eyes give 3D vision (stereopsis), which mainly helps with near tasks such as pouring water or threading a needle. With one eye, the brain uses other clues: the size of objects, shadows, overlap and movement of the head. Most people adapt within weeks to months.</li>
<li><b>Side vision:</b> the field of vision on the side of the poor eye is reduced. Turn your head more to check that side, especially when crossing roads.</li>
<li><b>Practical tips:</b> touch the rim of a cup before pouring; reach slowly for objects; use handrails on stairs; seat guests on your seeing side; place the TV or computer slightly towards the seeing eye.</li>
<li>Feeling low or anxious after losing an eye is common; talking to your doctor, family or a counsellor helps.</li>
</ul>

<h2 id="drive" class="grad-section">Driving</h2>
<ul>
<li>Rules depend on the country and the type of licence. For private vehicles, people with one seeing eye are often allowed to drive if the good eye meets the visual acuity standard and the field of vision is adequate. Commercial and heavy vehicle licences have stricter rules in most countries.</li>
<li>In India, the medical certificate for a driving licence (Form 1A) asks about vision; discuss your situation honestly with your eye doctor. See <a href="driving-eyesight-rules-india.html">driving eyesight rules in India</a>.</li>
<li>After sudden loss of one eye, most doctors advise waiting a few months to adapt before driving.</li>
<li>Use wide-angle or extra mirrors, adjust mirrors carefully, take extra care with parking and turning your head to check the blind side, and avoid night driving if glare is a problem.</li>
</ul>

<h2 id="work" class="grad-section">Work, sport and safety</h2>
<ul>
<li><b>Always protect the good eye:</b> polycarbonate (impact-resistant) lenses in everyday glasses, and proper safety glasses or goggles for sport, gardening, DIY, grinding, welding, factory work and festivals with firecrackers.</li>
<li><b>Sport:</b> avoid high-risk sports without full eye protection (cricket without a helmet and visor, squash, hockey, boxing and martial arts are higher risk). See <a href="sports-eye-protection.html">sports eye protection</a>.</li>
<li><b>Work:</b> most jobs are possible. Some (such as commercial driving, flying, some armed forces and police roles) have specific vision standards. See <a href="vision-standards-driving-jobs-india.html">vision standards for driving and jobs</a>.</li>
<li>If your vision loss is severe, you may be eligible for a disability certificate and benefits; see <a href="disability-certificate-eyes.html">disability certificate for the eyes</a>.</li>
</ul>

<h2 id="protect" class="grad-section">Looking after your remaining eye</h2>
<ul>
<li>Have a full eye check at least once a year, or as advised.</li>
<li>Treat any eye infection or injury early; do not use home remedies or unprescribed drops.</li>
<li>Control diabetes and blood pressure; do not smoke.</li>
<li>If your other eye was lost after an injury or surgery, report any redness, pain or blurring in the good eye urgently: very rarely, inflammation can affect the second eye (sympathetic ophthalmia).</li>
<li>Cosmetic options for a blind or disfigured eye include a cosmetic contact lens, a scleral shell or an artificial eye (prosthesis) after removal; ask your eye surgeon.</li>
</ul>
''' + URG + '''
'''))

# 7 Diabetes --------------------------------------------------------------
P.append(dict(file='diabetes-eye-action-plan.html', hub='misc', aud='H',
 title='Diabetes and Your Eyes: A One-Page Action Plan', short='Diabetes and Your Eyes',
 desc='A simple action plan to protect your eyes with diabetes: yearly dilated eye checks, the sugar, blood pressure and cholesterol targets that matter, warning signs, and what treatment involves.',
 cards=[{"f": "Eye check with diabetes", "b": ["At least once a year, with dilating drops, even if you see well"]},
        {"f": "Common targets (discuss with your physician)", "b": ["HbA1c below 7% for many adults", "Blood pressure below 130/80"]},
        {"f": "Pregnancy with diabetes", "b": ["Eye check before or early in pregnancy and during each trimester as advised"]}],
 sources=['American Diabetes Association. Standards of Care in Diabetes: glycaemic goals (section 6), cardiovascular risk (section 10), retinopathy (section 12)',
          'Diabetes Control and Complications Trial; UK Prospective Diabetes Study',
          'International Council of Ophthalmology Guidelines for Diabetic Eye Care, 2017'],
 related=[('diabetic-retinopathy-treatment.html', 'Diabetic retinopathy treatment'), ('diabetes-eye-hindi.html', 'Diabetes and eyes (Hindi)'),
          ('diabeteseyegujarati.html', 'Diabetes and eyes (Gujarati)'), ('how-often-eye-check-adults.html', 'How often to have an eye check')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Diabetes can damage the retina (diabetic retinopathy) without any symptoms until vision is lost. A yearly dilated eye check finds it early.</li>
<li>Good control of sugar, blood pressure and cholesterol greatly reduces the risk and slows damage.</li>
<li>Treatment (injections, laser, surgery) works best before vision falls.</li>
<li>Print this page, fill in your numbers and bring it to every doctor's visit.</li></ul></div>

<p class="lead">Diabetes is one of the leading causes of preventable blindness in working-age adults, including in India. The good news: most vision loss from diabetes can be prevented by regular eye checks and good control. Here is your action plan.</p>

<h2 id="plan" class="grad-section">Your 5-step plan</h2>
<ol>
<li><b>Have a dilated eye check every year</b>, even if you see well. Type 2 diabetes: start at diagnosis. Type 1: within 5 years of diagnosis (and from puberty in children). More often if retinopathy is found.</li>
<li><b>Know your numbers</b> and agree targets with your physician (see the table).</li>
<li><b>Take your medicines regularly</b>, including blood pressure and cholesterol tablets.</li>
<li><b>Live healthily:</b> do not smoke, walk daily, eat a balanced diet with plenty of vegetables, and keep a healthy weight.</li>
<li><b>Know the warning signs</b> and act on them quickly.</li>
</ol>

<h2 id="numbers" class="grad-section">My numbers</h2>
''' + T + '''<thead><tr><th>Measure</th><th>Common target for many adults*</th><th>My last value and date</th></tr></thead><tbody>
<tr><td>HbA1c (3-month sugar average)</td><td>Below 7%</td><td>&nbsp;</td></tr>
<tr><td>Fasting blood sugar</td><td>About 80–130 mg/dL</td><td>&nbsp;</td></tr>
<tr><td>Blood pressure</td><td>Below 130/80 mmHg</td><td>&nbsp;</td></tr>
<tr><td>LDL cholesterol</td><td>As advised by your doctor (often below 100 mg/dL, lower with heart disease)</td><td>&nbsp;</td></tr>
<tr><td>Kidney test (urine albumin, creatinine)</td><td>Yearly</td><td>&nbsp;</td></tr>
<tr><td>Dilated eye check</td><td>Yearly (or as advised)</td><td>&nbsp;</td></tr>
</tbody></table></div>
<p class="small">*Targets are set individually by your physician; older people and those prone to low sugar may have different targets. Lower sugar slowly: a very rapid fall in sugar can briefly worsen retinopathy, so tell your eye doctor when your treatment changes a lot (for example starting insulin or weight-loss injections).</p>

<h2 id="signs" class="grad-section">Warning signs</h2>
<ul>
<li>Blurred or fluctuating vision, difficulty reading.</li>
<li>Dark spots, floaters or a sudden shower of floaters (possible bleeding inside the eye).</li>
<li>Wavy or distorted central vision.</li>
<li>Sudden loss of vision, or a painful red eye.</li>
</ul>
<p>Blurred vision that changes from day to day can also be caused by high sugar changing the lens; your glasses number may change until sugar is stable. Wait for good control before getting new glasses.</p>

<h2 id="treat" class="grad-section">If retinopathy is found</h2>
''' + T + '''<thead><tr><th>Stage</th><th>What usually happens</th></tr></thead><tbody>
<tr><td>Mild (background) retinopathy</td><td>No treatment; better control and closer checks (often every 6–12 months).</td></tr>
<tr><td>Diabetic macular oedema (swelling of the central retina)</td><td>Eye injections (anti-VEGF or steroid) and sometimes laser; usually several injections in the first year.</td></tr>
<tr><td>Proliferative retinopathy (new fragile vessels)</td><td>Laser treatment (PRP) and/or injections to prevent bleeding and detachment.</td></tr>
<tr><td>Bleeding or retinal detachment</td><td>Surgery (vitrectomy) may be needed.</td></tr>
</tbody></table></div>
<p>Diabetes also increases the risk of cataract, glaucoma and eye nerve palsies. Read more: <a href="diabetic-retinopathy-treatment.html">diabetic retinopathy treatment</a>. In pregnancy, retinopathy can worsen: have an eye check before or early in pregnancy and as advised during each trimester.</p>
'''))

# 8 Pregnancy -------------------------------------------------------------
P.append(dict(file='pregnancy-and-your-eyes.html', hub='misc', aud='H',
 title='Pregnancy and Your Eyes: Normal Changes, Contact Lenses, Eye Drops and Warning Signs', short='Pregnancy and Your Eyes',
 desc='A guide for pregnant women: normal eye changes, dry eyes and contact lenses, safe use of eye drops, warning signs of pre-eclampsia, diabetes in pregnancy, and why short sight usually does not mean a caesarean.',
 cards=[{"f": "Warning signs (call your obstetrician today)", "b": ["Blurred vision, flashing lights or spots with headache or swelling"]},
        {"f": "Myopia and delivery", "b": ["High myopia alone is not a reason for caesarean section"]},
        {"f": "Glasses number", "b": ["May change slightly; wait until a few months after delivery and breastfeeding for new glasses or laser surgery"]}],
 sources=['Royal College of Obstetricians and Gynaecologists / NICE: hypertension in pregnancy (NG133) warning symptoms',
          'Severe myopia and delivery. Klin Oczna 1996;98:129-30 (high myopia not an indication for caesarean section)',
          'Published reviews of eye disease and mode of delivery: no evidence that vaginal delivery increases the risk of retinal detachment',
          'American Diabetes Association: retinopathy screening in pregnancy'],
 related=[('eye-drugs-pregnancy-breastfeeding.html', 'Eye medicines in pregnancy (for doctors)'), ('diabetes-eye-action-plan.html', 'Diabetes and your eyes'),
          ('contact-lens-clinic.html', 'Contact lens clinic'), ('lasik-treatment.html', 'LASIK')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Mild changes such as dry eyes, contact lens discomfort and a small change in glasses number are common and usually settle after delivery.</li>
<li><b>Blurred vision, flashing lights or spots, especially with headache or swelling, can be a sign of pre-eclampsia: contact your obstetrician the same day.</b></li>
<li>Short sight (myopia), even high myopia, is not by itself a reason for a caesarean section.</li>
<li>Tell your eye doctor you are pregnant or breastfeeding before using any eye medicine.</li></ul></div>

<p class="lead">Pregnancy brings changes to the whole body, including the eyes. Most are harmless and temporary, but a few vision symptoms can signal a serious problem. This guide explains what is normal, what is not, and how to use eye medicines safely.</p>

<h2 id="normal" class="grad-section">Normal eye changes in pregnancy</h2>
''' + T + '''<thead><tr><th>Change</th><th>What helps</th></tr></thead><tbody>
<tr><td>Dry, gritty eyes</td><td>Preservative-free lubricating drops are safe. Take screen breaks and drink enough fluid.</td></tr>
<tr><td>Contact lenses feel uncomfortable</td><td>The cornea changes shape and swells slightly. Wear glasses more often, reduce wearing time, and use lubricating drops safe for lenses.</td></tr>
<tr><td>Slight change in glasses number, mild blur</td><td>Usually temporary. Wait until a few months after delivery (and after breastfeeding) before buying new glasses, unless vision is unsafe. Laser vision correction is not done during pregnancy or breastfeeding.</td></tr>
<tr><td>Puffy eyelids, dark patches around the eyes</td><td>Common with fluid retention and hormonal pigment changes; usually fade after delivery. Sudden severe swelling needs a blood pressure check.</td></tr>
<tr><td>Eye pressure is often slightly lower</td><td>Women with glaucoma need a review of their drops (see below).</td></tr>
</tbody></table></div>

<h2 id="warning" class="grad-section">Warning signs: act the same day</h2>
<div class="dr-flag"><p><b>Pre-eclampsia</b> (high blood pressure in pregnancy) can affect vision. Contact your obstetrician or go to hospital the same day if you have <b>blurred vision, flashing lights, spots or loss of part of the vision</b>, especially with a <b>severe headache, swelling of the face, hands or feet, pain below the ribs or vomiting</b>. This can happen in the second half of pregnancy and shortly after delivery.</p></div>
<p>Also seek urgent eye care for sudden vision loss, a painful red eye, new floaters with flashes, or double vision.</p>

<h2 id="conditions" class="grad-section">If you already have an eye condition</h2>
<ul>
<li><b>Diabetes:</b> diabetic retinopathy can worsen in pregnancy. Have a dilated eye check before pregnancy or early in it, and repeat checks as advised (often each trimester). See <a href="diabetes-eye-action-plan.html">diabetes and your eyes</a>.</li>
<li><b>Glaucoma:</b> some glaucoma drops are preferred in pregnancy and some are avoided; never stop them without talking to your eye doctor. Laser treatment may be an option.</li>
<li><b>High myopia or previous retinal detachment surgery:</b> evidence shows that vaginal delivery does not increase the risk of retinal detachment, so myopia alone is not an indication for caesarean section. Your obstetrician decides the mode of delivery for obstetric reasons. A dilated retinal check during pregnancy is reasonable if you have high myopia.</li>
<li><b>Central serous chorioretinopathy</b> (blurred, dim or distorted central vision) can occur in pregnancy, usually in the third trimester, and often settles after delivery.</li>
<li><b>Thyroid eye disease, uveitis, myasthenia:</b> discuss medicines with both your eye doctor and obstetrician.</li>
</ul>

<h2 id="drops" class="grad-section">Eye drops and medicines in pregnancy and breastfeeding</h2>
<ul>
<li>Lubricating drops (artificial tears) are safe.</li>
<li>Many antibiotic drops are considered safe for short courses; use what your doctor prescribes.</li>
<li>Glaucoma drops: brimonidine is often used in pregnancy but should be stopped before delivery and avoided while breastfeeding; prostaglandin drops are usually avoided in pregnancy; timolol is used at the lowest dose. Your doctor will choose for you.</li>
<li>After putting in a drop, close the eye and press gently on the inner corner for 1 to 2 minutes; this reduces the amount absorbed into the body.</li>
<li>Dilating drops for an eye examination are generally safe when needed; the dye test (FFA) is usually avoided unless essential.</li>
<li>Tell every doctor that you are pregnant or breastfeeding.</li>
</ul>
'''))

# 9 Screens family plan --------------------------------------------------
P.append(dict(file='screens-children-family-plan.html', hub='misc', aud='H',
 title='Screens, Children and Eyes: A Family Plan by Age (With a Printable Agreement)', short='Screens and Children: Family Plan',
 desc='A practical family plan for children’s screens and eyes: WHO screen-time advice for under-5s, outdoor time to prevent myopia, the 20-20-20 rule, safe distances, bedtime rules and a printable family agreement.',
 cards=[{"f": "WHO advice", "b": ["Under 1: no screens", "1–4 years: no more than 1 hour of sitting screen time a day; less is better"]},
        {"f": "Prevent myopia", "b": ["At least 2 hours outdoors in daylight every day"]},
        {"f": "Screen habits", "b": ["20-20-20 breaks; screens at least 30–40 cm away; no screens in the hour before bed"]}],
 sources=['World Health Organization. Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age, 2019',
          'He M et al. Effect of time spent outdoors at school on the development of myopia among children in China. JAMA 2015',
          'American Academy of Pediatrics: Family Media Use Plan'],
 related=[('myopia-control-2026.html', 'Myopia control'), ('tvwatch.html', 'Tips for TV watching'),
          ('computer-vision-syndrome.html', 'Digital eye strain'), ('child-eye-test-age-guide.html', 'Eye tests for children by age')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Under 1 year: no screens. Ages 1 to 4: no more than 1 hour a day of sitting screen time, and less is better (WHO).</li>
<li>Every child: at least 2 hours outdoors in daylight daily. This is the best natural way to prevent short sight.</li>
<li>Break every 20 minutes, keep screens at least 30–40 cm away, and no screens in the hour before bed.</li>
<li>Squinting, sitting close to the TV or headaches with screens: have the eyes checked.</li></ul></div>

<p class="lead">Screens are part of modern childhood for school, learning and fun. They do not damage the eyes directly, but long hours of close screen work and too little time outdoors are linked with short sight (myopia), and late-night screens disturb sleep. This plan helps families find a healthy balance.</p>

<h2 id="age" class="grad-section">Screen time by age</h2>
''' + T + '''<thead><tr><th>Age</th><th>Recommended</th></tr></thead><tbody>
<tr><td>Under 1 year</td><td>No screens (video calls with family are fine). Floor play, reading and talking together.</td></tr>
<tr><td>1–4 years</td><td>No more than 1 hour a day of sitting screen time, and less is better. Choose good-quality programmes and watch together. At least 3 hours of active play daily.</td></tr>
<tr><td>5–12 years</td><td>Set consistent limits for recreational screens (many experts suggest about 1–2 hours on school days), after homework, outdoor play and sleep are protected.</td></tr>
<tr><td>Teenagers</td><td>Agree limits together; keep phones out of the bedroom at night; protect 8–10 hours of sleep.</td></tr>
</tbody></table></div>
<p>Screen time for online classes and homework is separate, but the same eye habits apply.</p>

<h2 id="eyes" class="grad-section">Eye-friendly screen habits</h2>
<ul>
<li><b>20-20-20:</b> every 20 minutes, look at something 20 feet (6 metres) away for 20 seconds. A kitchen timer or app helps.</li>
<li><b>Distance:</b> phones and tablets at least 30–40 cm from the eyes, laptops at an arm's length; the TV across the room.</li>
<li><b>Bigger is better:</b> for long study sessions, use a laptop or TV rather than a phone, so the child does not hold it close.</li>
<li><b>Light:</b> use screens in a well-lit room; avoid using phones in the dark.</li>
<li><b>Posture:</b> sit at a table, screen slightly below eye level, feet supported.</li>
<li><b>Blink:</b> children blink less on screens; remind them, and take breaks if eyes feel dry or tired.</li>
<li><b>Bedtime:</b> no screens for at least 1 hour before sleep; charge devices outside the bedroom.</li>
</ul>

<h2 id="outdoor" class="grad-section">Outdoor time: the natural myopia shield</h2>
<p>Children who spend more time outdoors in daylight are less likely to become short-sighted. In a school trial in China, one extra 40-minute outdoor class each day reduced the number of children who became myopic over three years. Aim for <b>at least 2 hours outdoors every day</b>, spread through the day: walking to school, play in the park, sport, or simply time in the sunlight (shade and a hat are fine). If your child is already myopic, ask about treatments that slow it down: see <a href="myopia-control-2026.html">myopia control options</a>.</p>

<h2 id="signs" class="grad-section">Signs a child needs an eye check</h2>
<ul>
<li>Squinting, sitting close to the TV, holding the phone very close.</li>
<li>Headaches, rubbing the eyes, red or watery eyes after screen use.</li>
<li>Difficulty reading the board at school, or one eye turning in or out.</li>
</ul>

<h2 id="agreement" class="grad-section">Our family screen agreement (print and fill in)</h2>
<div class="dr-note" style="padding:16px">
<p><b>Our family agrees that:</b></p>
<ol>
<li>On school days, recreational screen time for ____________ is up to ______ minutes, after homework and outdoor play.</li>
<li>On holidays, it is up to ______ minutes.</li>
<li>We will spend at least 2 hours outdoors every day, for example ______________________.</li>
<li>We take a 20-second distance break every 20 minutes when using screens.</li>
<li>No screens during meals. No screens for 1 hour before bed. Devices are charged in ______________ at night.</li>
<li>Parents will also follow these rules where possible.</li>
<li>If eyes hurt, look blurry or feel tired, we stop and tell an adult.</li>
</ol>
<p>Signed: ____________________ (child) &nbsp; ____________________ (parent) &nbsp; Date: ______________</p>
</div>
<p class="no-print"><button class="dr-print" onclick="window.print()"><span class="fa fa-print"></span> Print this page</button></p>
'''))

# 10 Questions before surgery -----------------------------------------
P.append(dict(file='questions-before-eye-surgery.html', hub='misc', aud='H',
 title='Questions to Ask Before Cataract or LASIK Surgery: A Checklist for Any Surgeon', short='Questions Before Eye Surgery',
 desc='A neutral checklist of questions to ask your surgeon before cataract surgery or LASIK, SMILE, PRK or ICL: lens choices, risks, costs, insurance, recovery and follow-up. Print it and take it to your consultation, anywhere in the world.',
 cards=[{"f": "Cataract: key questions", "b": ["Which lens (IOL) and why?", "Will I need glasses afterwards, and for what?", "Total cost including lens, drops and visits"]},
        {"f": "LASIK and similar: key questions", "b": ["Am I a good candidate (corneal thickness, topography)?", "Which procedure and why?", "What if I need an enhancement?"]},
        {"f": "Always ask", "b": ["Whom do I call at night or weekends if there is a problem?"]}],
 sources=['American Academy of Ophthalmology: questions to ask your ophthalmologist about cataract surgery and LASIK (EyeSmart)',
          'Royal College of Ophthalmologists: patient information for cataract and refractive surgery',
          'US FDA: what should I expect before, during and after LASIK surgery'],
 related=[('cataract-surgery.html', 'Cataract surgery'), ('iol-types-guide.html', 'Types of lens implants'),
          ('lasik-treatment.html', 'LASIK'), ('lasik-vs-icl.html', 'LASIK vs ICL')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>A good surgeon welcomes questions. Print this list, tick the ones that matter to you and take it to your consultation.</li>
<li>For cataract surgery, the biggest choices are the type of lens implant and what glasses you will still need.</li>
<li>For laser vision correction, the key question is whether your eyes are suitable, and which procedure is safest for you.</li>
<li>Ask for the total cost in writing and who to contact if there is a problem after hours.</li></ul></div>

<p class="lead">Eye surgery is common and usually very successful, but it is still your decision. Asking the right questions helps you understand your options and set realistic expectations. These questions are useful with any surgeon, in any country.</p>

<h2 id="cataract" class="grad-section">Before cataract surgery</h2>
<p><b>About your eye</b></p>
<ul>
<li>How much is the cataract affecting my vision, and is now the right time to operate?</li>
<li>Do I have any other eye condition (glaucoma, macular degeneration, diabetic changes, astigmatism, dry eye) that may affect the result?</li>
<li>What vision can I realistically expect after surgery?</li>
</ul>
<p><b>About the lens implant (IOL)</b></p>
<ul>
<li>Which lens do you recommend for me: monofocal, toric (for astigmatism), extended depth of focus (EDOF) or multifocal? Why?</li>
<li>Will I need glasses afterwards for distance, computer or reading?</li>
<li>Should one eye be set for distance and the other for near (monovision)? Can I try this first with contact lenses?</li>
<li>What are the possible side effects of this lens, such as glare or haloes at night?</li>
</ul>
<p><b>About the operation</b></p>
<ul>
<li>Which technique will you use (phaco, manual small incision, laser-assisted) and why?</li>
<li>What anaesthesia will I have? Will I be awake?</li>
<li>How many such operations do you do, and what are your complication rates?</li>
<li>Should I stop any medicines before surgery (for example blood thinners)? Do my prostate medicines matter?</li>
<li>When will the second eye be done, or can both be done on the same day?</li>
</ul>
<p><b>About recovery, cost and follow-up</b></p>
<ul>
<li>How many follow-up visits will I need, and when can I drive, work, bathe and travel?</li>
<li>What is the total cost, including the lens, drops, tests and follow-up visits? Is it covered by my insurance (cashless or reimbursement)?</li>
<li>What will happen if there is a complication, and are further treatments included in the cost?</li>
<li>Whom do I call at night or at weekends if I have pain or reduced vision?</li>
</ul>

<h2 id="refractive" class="grad-section">Before LASIK, SMILE, PRK or ICL</h2>
<ul>
<li>Is my glasses number stable, and am I old enough for surgery?</li>
<li>Are my corneas suitable? What did the corneal topography and thickness tests show? Is there any sign of keratoconus?</li>
<li>Which procedure do you recommend for me (LASIK, SMILE, PRK or an implantable contact lens) and why not the others?</li>
<li>What results can I realistically expect? Will I still need glasses for reading after 40?</li>
<li>What are the risks for me: dry eye, night glare or haloes, under- or over-correction, infection, corneal weakening (ectasia)?</li>
<li>How long until I can return to work, screens, driving, swimming and sport?</li>
<li>If I need a touch-up (enhancement) later, is it included in the cost?</li>
<li>Will this surgery affect future cataract surgery or glaucoma checks? Will I receive a record of my pre-surgery measurements? (Keep it safe; it helps choose the lens power for cataract surgery later.)</li>
<li>What is the total cost, and what happens if I am found unsuitable on the day?</li>
</ul>

<h2 id="tips" class="grad-section">Tips for your consultation</h2>
<ul>
<li>Bring your glasses, contact lens details, a list of your medicines and previous eye reports.</li>
<li>Stop wearing soft contact lenses for about 1–2 weeks (rigid lenses longer) before measurements for refractive or cataract surgery, as advised.</li>
<li>Bring a family member to help remember the information.</li>
<li>Ask for written information and the quotation in writing.</li>
<li>It is reasonable to take time to decide, and to seek a second opinion for any major decision.</li>
</ul>
<p class="no-print"><button class="dr-print" onclick="window.print()"><span class="fa fa-print"></span> Print this checklist</button></p>
'''))

# 12 Travel ---------------------------------------------------------------
P.append(dict(file='eye-care-while-travelling.html', hub='misc', aud='H',
 title='Eye Care While Travelling: Drops, Time Zones, Contact Lenses, Climate and Getting Help Abroad', short='Eye Care While Travelling',
 desc='How to look after your eyes when travelling: carrying eye drops on flights, adjusting drop times across time zones, contact lenses on long journeys, hot, dusty and cold climates, and what to do if you have an eye problem abroad.',
 cards=[{"f": "Time zones", "b": ["For once- or twice-daily drops, shift the time gradually by 1–2 hours a day, or keep home time for short trips"]},
        {"f": "Pack", "b": ["Drops in hand luggage, a copy of your prescription, spare glasses, sunglasses"]},
        {"f": "Contact lenses", "b": ["Do not sleep in them on flights; carry daily disposables and glasses"]}],
 sources=['US Transportation Security Administration and UK government guidance on carrying liquid medicines in hand luggage',
          'American Academy of Ophthalmology: eye care tips for travellers (EyeSmart)'],
 related=[('international-patients-travel-guide.html', 'Travel guide for international patients'), ('eyes-flying-diving-high-altitude.html', 'Flying, diving and mountains'),
          ('how-to-read-glasses-prescription.html', 'How to read your glasses prescription'), ('ramadan-fasting-eye-drops.html', 'Eye drops during fasting')],
 body=ST + '''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Carry eye drops in your hand luggage (in a clear bag), with a copy of the prescription, and enough supply for delays.</li>
<li>For glaucoma drops across time zones, change the timing gradually or follow your doctor's plan; do not skip doses.</li>
<li>Do not sleep in contact lenses on flights; carry glasses and daily disposable lenses.</li>
<li>Protect your eyes from sun, dust, chlorine and seawater; know where to find an eye doctor at your destination.</li></ul></div>

<p class="lead">Whether you are travelling for work, pilgrimage, a holiday or medical treatment, a little planning keeps your eyes comfortable and your treatment on track. For travel after eye surgery, flying with gas in the eye, diving and high altitude, see <a href="eyes-flying-diving-high-altitude.html">flying, diving and mountains</a>.</p>

<h2 id="pack" class="grad-section">Packing checklist</h2>
<ul>
<li>All eye drops and tablets in your <b>hand luggage</b>, with extra supply for at least a few extra days. Medicines in quantities needed for the trip are usually allowed through airport security, even above the normal liquid limit; keep them in a clear bag and declare them if asked.</li>
<li>A copy of your <b>prescription</b> (glasses, contact lenses and medicines), with the generic names of medicines, as brand names differ between countries.</li>
<li><b>Spare glasses</b> and sunglasses; a small repair kit.</li>
<li>Contact lens case, small bottles of solution and daily disposable lenses for convenience.</li>
<li>Preservative-free lubricating drops for dry cabins.</li>
<li>A short medical summary if you have glaucoma, uveitis, diabetes or a recent eye operation.</li>
<li>Drops that need a refrigerator: carry them in a small insulated pouch (most eye drops are fine at room temperature for a few weeks; check the label).</li>
</ul>

<h2 id="timezones" class="grad-section">Eye drops and time zones</h2>
<ul>
<li><b>Once-daily drops</b> (for example many glaucoma drops): shift the time by 1–2 hours a day until it matches the local time; for short trips you can keep taking them at home time.</li>
<li><b>Twice or more daily drops:</b> keep the gap between doses roughly even; one slightly longer or shorter gap on the travel day is acceptable.</li>
<li><b>Drops after surgery or for infection:</b> follow the schedule as closely as possible; use phone alarms set to local time.</li>
<li>Never double a dose to "catch up" unless your doctor has said so.</li>
<li>If you are fasting during the journey (for example during Ramadan), see <a href="ramadan-fasting-eye-drops.html">using eye drops during fasting</a>.</li>
</ul>

<h2 id="flight" class="grad-section">On the plane</h2>
<ul>
<li>Cabin air is very dry: use lubricating drops, blink often and take breaks from screens.</li>
<li>Remove contact lenses before sleeping, and consider glasses for long flights.</li>
<li>Do not fly if you have a gas bubble in the eye after retinal surgery; the gas expands and can cause severe pain and vision loss. Ask your surgeon when it is safe.</li>
<li>After cataract surgery, flying is usually fine after a few days; ask your surgeon.</li>
</ul>

<h2 id="climate" class="grad-section">Different climates</h2>
''' + T + '''<thead><tr><th>Setting</th><th>Eye care</th></tr></thead><tbody>
<tr><td>Hot, sunny or snowy places, beaches, high altitude</td><td>UV-blocking sunglasses (wraparound if possible) and a hat; snow and water reflect UV and can burn the cornea (snow blindness).</td></tr>
<tr><td>Dusty, windy, desert places</td><td>Sunglasses or goggles; lubricating drops; avoid rubbing; rinse with clean bottled water if dust gets in.</td></tr>
<tr><td>Swimming pools, sea, rivers, hot tubs</td><td>Never swim in contact lenses (risk of Acanthamoeba infection); use prescription swimming goggles.</td></tr>
<tr><td>Cold, air-conditioned or heated rooms</td><td>Dry eyes are common; lubricating drops and breaks help.</td></tr>
<tr><td>Places with poor water hygiene</td><td>Do not rinse contact lenses or cases with tap water; wash hands carefully before touching your eyes; conjunctivitis spreads easily in crowds.</td></tr>
</tbody></table></div>

<h2 id="abroad" class="grad-section">If you have an eye problem abroad</h2>
<ul>
<li>For emergencies (sudden vision loss, painful red eye, chemical splash, injury, flashes and a curtain over vision), go to the nearest hospital emergency department; for chemicals, rinse with water for 15–20 minutes first.</li>
<li>Your travel insurance helpline, hotel or embassy can direct you to an eye specialist.</li>
<li>Show your prescription and medical summary; ask for the generic name of any new medicine.</li>
<li>Avoid buying unlabelled or steroid eye drops over the counter without a doctor's advice.</li>
<li>Keep receipts and reports for insurance and for your home doctor.</li>
</ul>
<p>Coming to India for eye treatment? See our <a href="international-patients-travel-guide.html">travel guide for international patients</a>.</p>
'''))

if __name__ == '__main__':
    TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
    only = sys.argv[1:]
    for p in P:
        if only and p['file'] not in only: continue
        G.build('/home/claude/site/sad website copy 12', p, TPL)
