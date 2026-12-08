import re, os
S = '/home/claude/site/sad website copy 12'
os.chdir(S)

def urgent(txt):
    return f'<div class="cr-visit-card" style="border-left:4px solid #C9530C;margin:18px 0"><h3 style="font-size:17px;color:#7A3212;margin:0 0 6px">When to come the same day</h3><p style="margin:0">{txt}</p></div>'

INS = '<p class="small">Treatment covered by health insurance, including GIC cashless empanelment, is <a href="cashless-facilities.html">subject to policy terms and pre-authorisation</a>.</p>'

C = {}

C['glaucoma-treatment.html'] = ('''<p class="lead">Glaucoma is a disease of the optic nerve, the "cable" that carries pictures from the eye to the brain. It usually damages side vision first, slowly and without pain, so most people do not notice anything until a lot of vision is lost. Treatment cannot bring back lost vision, but it can protect the vision you still have for the rest of your life.</p>
{IMG}
<h3 class="mt-4">Who is at higher risk</h3>
<ul><li>Age over 40, and especially over 60</li><li>A parent, brother or sister with glaucoma</li><li>High eye pressure found at an eye check</li><li>High minus (short-sighted) or high plus (long-sighted) glasses</li><li>Diabetes, or long-term use of steroid tablets, inhalers, creams or eye drops</li><li>A previous eye injury</li></ul>
<p>If any of these apply to you, have a full eye check every 1 to 2 years. See <a href="how-often-eye-check-adults.html">how often to have an eye check</a>.</p>
<h3 class="mt-4">The main types, in simple words</h3>
<ul><li><b>Open-angle glaucoma</b> (the most common): the eye's drainage channel works poorly, pressure rises slowly, and there are no symptoms for years.</li>
<li><b>Angle-closure glaucoma:</b> the drainage angle is narrow and can close. It may come on slowly, or suddenly as an emergency with a painful red eye.</li>
<li><b>Normal-tension glaucoma:</b> the optic nerve is damaged even though the pressure reads "normal".</li>
<li><b>Secondary glaucoma:</b> caused by something else, such as steroids, injury, inflammation, diabetes or an advanced cataract.</li></ul>
<h3 class="mt-4">Tests that find and follow glaucoma</h3>
<p>None of these tests hurts. Together they tell us whether you have glaucoma, how advanced it is, and later whether treatment is working.</p>
<ul><li><a href="eye-pressure-test.html">Eye pressure test</a> (tonometry): a quick measurement of the pressure inside the eye.</li>
<li><b>Gonioscopy:</b> a special contact lens on the numbed eye lets the doctor see whether the drainage angle is open or narrow.</li>
<li><b>Optic nerve check and OCT scan:</b> a picture of the optic nerve and its nerve fibre layer, which shows early damage before you notice it.</li>
<li><a href="perimetry-test.html">Visual field test</a> (perimetry): you press a button when you see small lights; it maps your side vision.</li>
<li><b>Corneal thickness</b> (pachymetry): a thick or thin cornea can make the pressure reading look higher or lower than it really is.</li></ul>
<h3 class="mt-4">Treatment option 1: eye drops</h3>
<p>Daily eye drops lower the pressure, either by reducing the fluid the eye makes or by helping it drain. For many people, one or two drops a day keep the pressure safe for years.</p>
<ul><li>Use the drops at the same time every day; link them to a daily habit such as brushing your teeth.</li>
<li>After a drop, close the eye and press gently on the inner corner for 1 to 2 minutes. This helps the drop work and reduces side effects in the rest of the body.</li>
<li>If you use more than one drop, wait 5 minutes between them.</li>
<li>Tell us about side effects such as red or itchy eyes, darkening of the eyelid skin, longer eyelashes, tiredness or breathlessness. There is almost always another drop that suits you better.</li>
<li>Bring your drops to each visit and tell us honestly if you miss doses. It changes what we advise.</li></ul>
<p>See <a href="how-to-put-eye-drops.html">how to put in eye drops</a> and our <a href="eye-drop-timetable.html">eye drop timetable maker</a>.</p>
<h3 class="mt-4">Treatment option 2: laser</h3>
<ul><li><b>SLT (selective laser trabeculoplasty)</b> for open-angle glaucoma: a gentle laser treats the drainage channel so fluid leaves the eye more easily. It takes a few minutes in the clinic with numbing drops. A large UK study (the LiGHT trial) found SLT as a first treatment worked as well as drops, and most people treated with it did not need drops for several years. Its effect can wear off with time, and it can be repeated.</li>
<li><b>Laser iridotomy (PI)</b> for narrow angles and angle-closure glaucoma: the laser makes a tiny opening in the iris (the coloured part of the eye) so fluid can flow freely and the angle is less likely to close. It protects against a sudden attack.</li></ul>
<p>After either laser you can usually go home within an hour and return to normal activities the next day. Vision may be a little blurred and the eye slightly achy for a day. We check the pressure afterwards because it can rise briefly.</p>
<h3 class="mt-4">Treatment option 3: surgery</h3>
<p>If drops and laser do not control the pressure, or the glaucoma is advanced, an operation makes a new drainage path for the fluid. The main options are:</p>
<ul><li><b>Trabeculectomy:</b> creates a small, protected drainage opening under the upper eyelid.</li>
<li><b>Glaucoma drainage devices (tubes):</b> a fine tube carries fluid to a small plate placed under the eye's outer skin.</li>
<li><b>Minimally invasive glaucoma surgery (MIGS):</b> tiny devices or procedures, often combined with cataract surgery, for mild to moderate glaucoma.</li>
<li><b>Cataract surgery</b> itself can deepen a narrow angle and lower pressure in some people with angle-closure.</li></ul>
<p>We explain which option suits your eye, its benefits and risks, and how many follow-up visits it needs, before you decide.</p>
''' + urgent('Sudden severe eye pain, a red eye, blurred vision, rainbow haloes around lights, headache, nausea or vomiting can be an attack of angle-closure glaucoma. It can damage the optic nerve within hours: come to the clinic or go to an emergency department the same day.') + '''
<h3 class="mt-4">Living with glaucoma</h3>
<ul><li>Glaucoma is lifelong, like diabetes or high blood pressure. Regular follow-up (often every 3 to 6 months at first) is the treatment as much as the drops are.</li>
<li>Never stop drops on your own because you "see well": glaucoma damage is silent.</li>
<li>Tell every doctor you have glaucoma, and check before taking steroids or some cold, allergy and anxiety medicines if you have narrow angles.</li>
<li>Ask your brothers, sisters and grown-up children to have an eye check.</li>
<li>Walking, yoga and normal exercise are fine; avoid long head-down yoga positions (such as headstands) if you have glaucoma.</li></ul>
''' + INS,
'''<h3 class="mt-4">Why choose Sadbhaav for glaucoma treatment</h3>
            <p>Dr. Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), does the full set of glaucoma tests, explains your results in plain words, and adjusts treatment at each visit rather than treating it as a one-time fix. Read about <a href="dr-dhaval-patel.html">Dr. Patel's credentials and experience</a>, or see <a href="your-visit-eye.html">what happens at your visit</a>.</p>''')

C['retina-treatment.html'] = ('''<p class="lead">The retina is the thin, light-sensitive layer at the back of the eye, like the film in a camera. When it is damaged, vision can be lost quickly and sometimes permanently, so early diagnosis and the right treatment make a real difference.</p>
{IMG}
<h3 class="mt-4">Conditions we check and treat</h3>
<ul><li><a href="diabetic-retinopathy-treatment.html">Diabetic retinopathy</a>: damage to the retina's blood vessels from diabetes.</li>
<li><b>Retinal tears and detachment:</b> the retina tears or peels away from the back of the eye.</li>
<li><a href="amd.html">Age-related macular degeneration (AMD)</a>: wear of the macula, the centre of the retina used for reading and recognising faces.</li>
<li><b>Retinal vein or artery blockage</b> (an "eye stroke").</li>
<li><b>Central serous chorioretinopathy:</b> fluid under the centre of the retina, often linked to stress or steroid use.</li>
<li><a href="floaters.html">Floaters and flashes</a>, which need a check to rule out a tear.</li>
<li>Retinal changes from high blood pressure, high myopia, some medicines (such as hydroxychloroquine) and inflammation.</li></ul>
<h3 class="mt-4">Tests, explained</h3>
<ul><li><b>Dilated retina examination:</b> drops widen the pupil so the doctor can see the whole retina. Vision stays blurred for a few hours, so do not drive yourself home.</li>
<li><a href="fundus-photography.html">Fundus photography</a>: colour photographs of the retina to record and compare over time.</li>
<li><b>OCT scan:</b> a quick, painless scan (like an ultrasound with light) that shows the layers of the retina and any swelling or fluid.</li>
<li><b>OCT angiography:</b> shows the blood vessels of the retina without an injection.</li>
<li><b>Fluorescein angiography (FFA):</b> a dye injected in the arm lights up the retinal blood vessels in photographs; used when needed.</li>
<li><b>B-scan ultrasound:</b> used when bleeding or a dense cataract blocks the view.</li></ul>
<h3 class="mt-4">Laser treatment</h3>
<p>Laser light is focused on the retina to seal a tear, stop leaking vessels, or calm a retina that is growing fragile new vessels (as in advanced diabetic retinopathy). It is done sitting at a machine in the clinic after numbing drops. You may see bright flashes and feel mild discomfort. Vision is usually blurry for the rest of the day, so bring someone with you. Some conditions need more than one session.</p>
<h3 class="mt-4">Injections into the eye</h3>
<p>For swelling or abnormal blood vessels at the centre of the retina (wet AMD, diabetic macular oedema, vein blockage), medicines called anti-VEGF (for example ranibizumab, bevacizumab, aflibercept, faricimab) or steroid implants are injected into the eye.</p>
<ul><li>The eye is numbed and cleaned; the injection itself takes a few seconds and most people feel only pressure.</li>
<li>Most people need a series of injections, often monthly at first, then spaced out according to the OCT scan.</li>
<li>Afterwards the eye may feel gritty and have a small red patch; this settles in a few days.</li>
<li>Come back the same day if pain increases, vision gets worse or the eye becomes very red in the days after an injection, because infection, though rare, needs urgent treatment.</li></ul>
<h3 class="mt-4">Surgery</h3>
<p>A retinal detachment, a large bleed inside the eye that does not clear, scar tissue pulling on the retina, or a macular hole may need an operation called vitrectomy, sometimes with a gas bubble or silicone oil inside the eye. After a gas bubble you must keep a set head position for some days and <b>must not fly or go to high mountains</b> until the gas has gone. We explain the options and plan the operation with you.</p>
''' + urgent('Sudden loss of vision, a curtain or shadow over part of your vision, new flashes, or a sudden shower of floaters can mean a retinal tear, detachment or eye stroke. Come the same day: early treatment can save sight.') + '''
<h3 class="mt-4">Protecting your retina</h3>
<ul><li>Control diabetes, blood pressure and cholesterol, and do not smoke.</li>
<li>If you have AMD, check each eye separately with an Amsler grid each week and report any new wavy lines.</li>
<li>If you are very short-sighted, know the warning signs of detachment and have regular dilated checks.</li></ul>
''' + INS,
'''<h3 class="mt-4">Why choose Sadbhaav for retina care</h3>
            <p>Dr. Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), examines the retina with dilated examination, photographs and OCT, explains what the scan shows on screen, and recommends the treatment that suits your eye. Read about <a href="dr-dhaval-patel.html">Dr. Patel's credentials and experience</a>.</p>''')

C['diabetic-retinopathy-treatment.html'] = ('''<p class="lead">Diabetic retinopathy is damage to the small blood vessels of the retina caused by diabetes. It is one of the main causes of preventable blindness in working-age adults. In the early stages there are no symptoms at all, so a yearly eye check is the only way to catch it in time.</p>
{IMG}
<h3 class="mt-4">Who should be checked, and how often</h3>
<ul><li><b>Type 2 diabetes:</b> at diagnosis, then at least once a year.</li>
<li><b>Type 1 diabetes:</b> within 5 years of diagnosis, then yearly.</li>
<li><b>Pregnancy with diabetes:</b> before or early in pregnancy, and as advised in each trimester, because retinopathy can worsen.</li>
<li>More often if any retinopathy is found, or if your sugar control changes quickly (for example when starting insulin or weight-loss injections).</li></ul>
<p>Use our one-page <a href="diabetes-eye-action-plan.html">diabetes eye action plan</a> to keep track of your numbers and check dates.</p>
<h3 class="mt-4">The stages, in simple words</h3>
<ul><li><b>Mild to moderate (non-proliferative) retinopathy:</b> small bulges and leaks in the vessels. Usually no treatment, but closer checks.</li>
<li><b>Diabetic macular oedema:</b> fluid collects in the macula, the centre of the retina, and reading vision blurs. This is the most common cause of vision loss in diabetes and can happen at any stage.</li>
<li><b>Proliferative retinopathy:</b> the retina grows fragile new vessels that can bleed into the eye or pull the retina off. This needs treatment without delay.</li></ul>
<h3 class="mt-4">Tests, explained</h3>
<ul><li><b>Dilated retina examination</b> and <a href="fundus-photography.html">retina photographs</a> to grade the stage and compare over time.</li>
<li><b>OCT scan:</b> a painless scan that measures swelling at the centre of the retina and shows whether treatment is working.</li>
<li><b>Angiography</b> (OCT angiography, or a dye test when needed) to look at the blood vessels.</li></ul>
<h3 class="mt-4">Treatment options</h3>
<ul><li><b>Injections into the eye (anti-VEGF or steroid):</b> the main treatment for macular oedema. They reduce swelling and often improve vision. Most people need several injections, usually monthly at first, then less often as the OCT improves. The eye is numbed and the injection takes seconds.</li>
<li><b>Laser:</b> for proliferative retinopathy, laser treatment across the outer retina (called PRP) stops new vessels growing and greatly lowers the risk of severe vision loss. It can be done in one or more sittings; side vision and night vision may be slightly reduced afterwards. Focal laser is sometimes used for leaking spots.</li>
<li><b>Vitrectomy surgery:</b> for a bleed that does not clear, or scar tissue pulling on the retina.</li>
<li><b>Cataract surgery</b> in people with diabetes needs the retina to be stable first; we check and treat any swelling before and after the operation.</li></ul>
<h3 class="mt-4">What you can do</h3>
<ul><li>Keep HbA1c, blood pressure and cholesterol in the range agreed with your physician. Good control lowers the risk of retinopathy starting and slows it if it has.</li>
<li>Do not smoke; stay active; keep a healthy weight.</li>
<li>Take your tablets or insulin regularly, and keep kidney checks up to date.</li>
<li>Keep every eye appointment, even if you see well.</li></ul>
''' + urgent('A sudden shower of floaters, a dark curtain, or sudden loss of vision in a person with diabetes can mean bleeding inside the eye or retinal detachment. Come the same day.') + '''
<p>Read more: <a href="diabetes-eye-hindi.html" hreflang="hi" lang="hi">मधुमेह और आँखें</a> · <a href="diabeteseyegujarati.html" hreflang="gu" lang="gu">ડાયાબિટીસ અને આંખ</a></p>
''' + INS,
'''<h3 class="mt-4">Why choose Sadbhaav for diabetic retinopathy care</h3>
            <p>Dr. Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), grades your retina with dilated examination, photographs and OCT, shows you the results, and works with your physician on sugar and blood pressure control. Read about <a href="dr-dhaval-patel.html">Dr. Patel's credentials and experience</a>.</p>''')

C['squint-treatment.html'] = ('''<p class="lead">A squint (strabismus) means the two eyes do not point at the same place at the same time: one eye may turn in, out, up or down. It affects about 3 to 5 in every 100 children and also many adults. Most squints can be treated, and early treatment in children also protects the development of vision.</p>
{IMG}
<h3 class="mt-4">Is it really a squint? A common false alarm</h3>
<p>Many babies and young children look as if their eyes turn in, especially in photographs, because of a broad, flat bridge of the nose and extra skin at the inner corners of the eyes. This is called pseudo-squint and the eyes are actually straight. When a child looks at something very close, the eyes also turn in normally. Only an examination can tell for sure, so if you are worried, come for a check.</p>
<h3 class="mt-4">When to get it checked</h3>
<ul><li>Eyes that still wander or turn after 3 to 4 months of age.</li>
<li>An eye that turns constantly, or turns when the child is tired or ill.</li>
<li>Head tilting or turning, closing one eye in bright light, or bumping into things.</li>
<li>In adults: new double vision, or a squint that is getting worse.</li>
<li>A white reflex in the pupil in photographs: this needs an <b>urgent</b> check.</li></ul>
<h3 class="mt-4">Why squint matters in children</h3>
<p>When one eye turns, the brain starts to ignore it to avoid double vision. That eye can then become "lazy" (amblyopia) and may not see well for life unless treated while the child is young, ideally before about 7 to 8 years of age. Squint can also affect depth perception, confidence and how others see the child.</p>
<h3 class="mt-4">Tests, explained</h3>
<ul><li><b>Vision test</b> suited to the child's age (pictures or letters).</li>
<li><b>Cover test:</b> covering each eye in turn shows the type and size of squint.</li>
<li><b>Prism measurement:</b> measures the angle of the squint accurately before any surgery.</li>
<li><b>Glasses check with dilating drops</b> (cycloplegic refraction): children's eyes focus strongly, so drops are needed to find the true glasses number.</li>
<li><b>Eye movement and retina check</b>, to rule out other causes.</li></ul>
<h3 class="mt-4">Treatment without surgery</h3>
<ul><li><b>Glasses:</b> in some children (especially with an inward squint and long sight) glasses alone straighten the eyes. They must be worn all the time.</li>
<li><b>Patching or atropine drops for a lazy eye:</b> covering or blurring the stronger eye for some hours a day makes the weaker eye work. See <a href="amblyopia-treatment-updates.html">amblyopia treatment</a> (written for doctors).</li>
<li><b>Eye exercises</b> help a specific problem called convergence insufficiency (difficulty with near work), not most childhood squints.</li>
<li><b>Prisms in glasses</b> can relieve small amounts of double vision in adults.</li>
<li><b>Botulinum toxin injection</b> into an eye muscle is an option in selected cases.</li></ul>
<h3 class="mt-4">Squint surgery</h3>
<p>When glasses and patching are not enough, surgery moves the attachment of one or more eye muscles to straighten the eyes. The eye is <b>never taken out</b> during the operation; the surgeon works on the muscles on the surface of the eye.</p>
<ul><li>Children have general anaesthesia; adults can often have local anaesthesia.</li>
<li>Most people go home the same day. The eye is red and sore for 1 to 2 weeks; drops are used for a few weeks.</li>
<li>Some people need more than one operation over the years, and glasses or patching often continue after surgery.</li>
<li>Adults can have squint surgery at any age; it often improves appearance, confidence and sometimes double vision.</li></ul>
''' + INS,
'''<h3 class="mt-4">Why choose Sadbhaav for squint treatment</h3>
            <p>Dr. Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), examines children and adults for squint, measures it accurately, and explains every option (glasses, patching or surgery) honestly before recommending one. Read about <a href="dr-dhaval-patel.html">Dr. Patel's credentials and experience</a> and our <a href="child-eye-test-age-guide.html">eye test guide for children</a>.</p>''')

C['oculoplasty-treatment.html'] = ('''<p class="lead">Oculoplasty is the part of eye care that treats the eyelids, the tear drainage system and the eye socket (orbit). These problems affect how the eye works and how it looks, and the two usually go together.</p>
{IMG}
<h3 class="mt-4">Drooping upper eyelid (ptosis)</h3>
<p>Ptosis can be present from birth or come with age, long-term contact lens use, eye surgery or, rarely, nerve and muscle conditions. A low lid can block the top of your vision, make you raise your eyebrows all day, and make you look tired. In children, a lid covering the pupil can cause a lazy eye and needs early attention.</p>
<p>Surgery tightens or shortens the muscle that lifts the lid, or links the lid to the forehead muscle in some children. A <b>sudden</b> droop, especially with double vision, a large pupil or headache, needs a same-day check.</p>
<h3 class="mt-4">Lids turning in or out (entropion and ectropion)</h3>
<ul><li><b>Entropion:</b> the lid rolls inwards and the lashes rub the eye, causing pain, watering and scarring of the cornea.</li>
<li><b>Ectropion:</b> the lower lid sags outwards, so the eye waters, becomes red and dries.</li>
<li><b>Ingrowing lashes (trichiasis):</b> single lashes rub the eye.</li></ul>
<p>Lubricating drops help in the short term; a short operation under local anaesthesia corrects the lid position. Single lashes can be removed or treated.</p>
<h3 class="mt-4">Watering eye and blocked tear duct</h3>
<ul><li><b>Babies:</b> a blocked tear duct is common and often opens by itself by the first birthday. Gentle massage as we show you helps. If it does not settle, a simple probing procedure opens it.</li>
<li><b>Adults:</b> a blocked duct causes constant watering and sometimes a painful swelling near the nose (dacryocystitis). An operation called DCR makes a new path for tears into the nose and usually cures it.</li>
<li>Not every watering eye is a blocked duct: dry eye, lid problems and allergy can also cause watering, so we examine the whole system first.</li></ul>
<h3 class="mt-4">Lumps on the eyelid</h3>
<p>Most lumps are harmless, such as a chalazion (a blocked oil gland) or a stye, and settle with warm compresses or a small procedure. A lump that grows, bleeds, causes lashes to fall out or does not heal can be a skin cancer and needs examination, and sometimes a biopsy. See <a href="lumps-and-bumps-on-the-eye.html">lumps and bumps on the eye</a>.</p>
<h3 class="mt-4">Eye socket (orbit) problems and injuries</h3>
<ul><li><b>Thyroid eye disease</b> can make the eyes bulge, look staring, feel gritty and cause double vision. Stopping smoking, thyroid control and selenium in mild cases help; some people need steroids, radiotherapy or surgery.</li>
<li><b>Injuries</b> to the bones around the eye (from falls, road accidents or a blow) can cause double vision or a sunken eye and may need repair, ideally within 2 weeks.</li>
<li><b>Swelling with fever and painful eye movements</b> can be orbital cellulitis, an infection that needs urgent hospital treatment.</li></ul>
<h3 class="mt-4">Before and after eyelid surgery</h3>
<ul><li>Most eyelid operations are done under local anaesthesia, and you go home the same day.</li>
<li>Tell us about blood thinners; do not stop them on your own.</li>
<li>Expect swelling and bruising for 1 to 2 weeks; cold packs and sleeping with the head raised help.</li>
<li>Stitches are usually removed after about a week.</li></ul>
''' + INS,
'''<h3 class="mt-4">Why choose Sadbhaav for oculoplasty</h3>
            <p>Dr. Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), assesses both the function and the appearance of the eyelids and tear system, explains the options with photographs, and plans treatment that suits you. Read about <a href="dr-dhaval-patel.html">Dr. Patel's credentials and experience</a>.</p>''')

C['neuro-ophthalmology.html'] = ('''<p class="lead">Neuro-ophthalmology deals with vision problems that start in the optic nerve, the nerves that move the eyes, or the parts of the brain that handle vision, rather than in the eye itself. The eye may look normal, yet vision, eye movements or the pupils are affected.</p>
{IMG}
<h3 class="mt-4">Conditions in this area</h3>
<ul><li><b>Optic neuritis:</b> inflammation of the optic nerve, often in young adults, with blurred vision, dull colours and pain on moving the eye. Sometimes linked to multiple sclerosis or related conditions.</li>
<li><b>Ischaemic optic neuropathy:</b> an "optic nerve stroke", usually sudden painless loss of vision in one eye in older people.</li>
<li><b>Giant cell arteritis:</b> inflammation of blood vessels in people over 50 that can blind both eyes unless treated with steroids urgently.</li>
<li><b>Papilloedema:</b> swelling of both optic nerves from raised pressure inside the head, with headaches and brief greying of vision.</li>
<li><b>Double vision</b> from weakness of the nerves or muscles that move the eyes, including myasthenia gravis (droopy lids and double vision that get worse through the day).</li>
<li><b>Visual field loss</b> from a stroke, tumour or other brain condition, often noticed as bumping into things on one side.</li>
<li><b>Pupil differences</b> and <b>shaking eyes</b> (nystagmus).</li></ul>
<h3 class="mt-4">Symptoms that need a prompt check</h3>
<ul><li>Sudden blurred, dim or lost vision, especially in one eye.</li>
<li>New double vision, or a drooping eyelid with double vision.</li>
<li>Vision loss with headache, scalp tenderness or jaw pain on chewing, especially over 50.</li>
<li>Brief episodes of vision loss that recover (they can be a warning of stroke).</li>
<li>Headache with brief greying of vision, especially on bending or standing up.</li>
<li>Missing half the vision on one side, in both eyes.</li></ul>
<p>Not every one of these is serious, but each needs examination rather than "wait and see".</p>
<h3 class="mt-4">How we assess you</h3>
<ul><li><b>Vision, colour vision and pupil tests:</b> the pupils' reaction to light tells us a lot about the optic nerve.</li>
<li><b>Examination of the optic nerve</b> after dilating drops, with photographs.</li>
<li><b>OCT scan</b> of the optic nerve and nerve fibre layer, which measures swelling or thinning.</li>
<li><b><a href="perimetry-test.html">Visual field test</a>:</b> the pattern of field loss shows where along the vision pathway the problem lies.</li>
<li><b>Eye movement measurement</b> for double vision.</li>
<li>When needed, we arrange <b>blood tests</b> (for example ESR and CRP for giant cell arteritis) and a <b>brain MRI or CT scan</b>, and refer you to a neurologist or physician. Neuro-ophthalmology often means teamwork.</li></ul>
<h3 class="mt-4">Treatment</h3>
<p>Treatment depends on the cause: for example steroids for some kinds of optic neuritis and for giant cell arteritis, treatment of raised pressure in the head, prisms or patching for double vision, and control of blood pressure, diabetes and cholesterol after an optic nerve stroke. Many nerve palsies from diabetes or blood pressure recover over 3 to 6 months. We explain what to expect and coordinate care with your other doctors.</p>
''' + urgent('Sudden vision loss, new double vision with headache or a drooping lid, vision loss with jaw pain or scalp tenderness over 50, or weakness, numbness or difficulty speaking with any vision change: go to an emergency department or come the same day. Some of these are stroke warnings.'),
'''<h3 class="mt-4">Why choose Sadbhaav for neuro-ophthalmology</h3>
            <p>Dr. Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), examines visual symptoms carefully to find out whether the cause lies in the eye or further along the vision pathway, and arranges scans and specialist care when needed. Read about <a href="perimetry-test.html">visual field testing at Sadbhaav</a> or <a href="dr-dhaval-patel.html">Dr. Patel's credentials and experience</a>.</p>''')

C['dry-eye-treatment.html'] = ('''<p class="lead">Dry eye happens when the eyes do not make enough tears, or the tears dry up too quickly. The surface of the eye then becomes irritated. It is very common, especially with screens, air conditioning, age and some medicines, and it can almost always be made better.</p>
{IMG}
<h3 class="mt-4">Common symptoms</h3>
<ul><li>Stinging, burning or a gritty, sandy feeling</li><li>Redness and tired eyes, worse in the evening or after screen use</li><li>Blurred vision that clears when you blink</li><li>Sensitivity to light and wind</li><li><b>Watery eyes:</b> surprisingly common, because the irritated eye makes extra "reflex" tears that do not protect it well</li><li>Difficulty wearing contact lenses</li></ul>
<h3 class="mt-4">Common causes</h3>
<ul><li><b>Blocked oil glands in the eyelids</b> (meibomian gland dysfunction): the most common cause. Without the oil layer, tears evaporate quickly.</li>
<li>Long screen use (we blink much less when concentrating), air conditioning, dust and wind.</li>
<li>Age, menopause, and contact lens wear.</li>
<li>Medicines such as some allergy tablets, antidepressants, blood pressure and acne medicines (isotretinoin). See <a href="medicines-that-affect-eyes.html">medicines that affect the eyes</a>.</li>
<li>Diabetes, thyroid disease, rheumatoid arthritis and Sjögren's syndrome (dry eyes and dry mouth).</li>
<li>After LASIK or cataract surgery, usually for a few months.</li>
<li>Eyelids that do not close fully, and surface problems such as pterygium.</li></ul>
<h3 class="mt-4">Tests, explained</h3>
<ul><li><b>Slit lamp examination</b> of the lids, oil glands and eye surface.</li>
<li><b>Tear break-up time:</b> a harmless yellow dye shows how quickly the tear film breaks after a blink.</li>
<li><b>Schirmer test:</b> a small paper strip at the edge of the lid measures tear production.</li>
<li><b>Surface staining</b> with dye shows dry spots on the cornea.</li></ul>
<h3 class="mt-4">Treatment step by step</h3>
<ol><li><b>Daily habits:</b> the 20-20-20 rule (every 20 minutes look 20 feet away for 20 seconds), full blinks, screen slightly below eye level, no fan or AC blowing at the face, enough water to drink.</li>
<li><b>Lubricating drops (artificial tears):</b> use them regularly, not only when it hurts; preservative-free drops are best if you need them more than 4 times a day. A gel or ointment at night helps. See <a href="artificial-tears-guide.html">choosing artificial tears</a>.</li>
<li><b>Lid care for blocked oil glands:</b> warm compresses for 5 to 10 minutes, gentle lid massage and lid cleaning once or twice a day.</li>
<li><b>Prescription treatment</b> for more persistent dry eye: anti-inflammatory drops (such as cyclosporine, or a short course of mild steroid drops), and sometimes antibiotic tablets in low dose for lid inflammation.</li>
<li><b>Punctal plugs:</b> tiny plugs in the tear drainage openings keep your own tears on the eye longer.</li>
<li><b>Treating the cause:</b> changing a medicine with your doctor, managing thyroid or rheumatoid disease, correcting lid position or treating pterygium.</li></ol>
<p>Omega-3 supplements did not help more than placebo in a large trial (the DREAM study), so we do not routinely advise them. Dry eye usually needs ongoing care rather than a single course of drops.</p>
''' + urgent('A painful red eye with reduced vision or sensitivity to light, especially in a contact lens wearer, is not simple dry eye: it may be an infection or ulcer. Remove contact lenses and come the same day.'),
'''<h3 class="mt-4">Why choose Sadbhaav for dry eye treatment</h3>
            <p>Dr. Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), looks for the cause of your dry eye (oil glands, tear production, medicines or lid problems) and builds a plan that fits your day, rather than just prescribing drops. Read our <a href="dryeye.html">dry eye patient guide</a> or about <a href="dr-dhaval-patel.html">Dr. Patel's credentials and experience</a>.</p>''')

for f, (body, why) in C.items():
    t = open(f, encoding='utf-8').read()
    i = t.index('<p class="lead">')
    j = t.index('<h3 class="mt-4">Frequently Asked Questions')
    old = t[i:j]
    img = re.search(r'<p><img [^>]*></p>', old)
    new = body.replace('{IMG}', img.group(0) if img else '') + '\n\n            '
    t = t[:i] + new + t[j:]
    k = t.index('<h3 class="mt-4">Why choose', i)
    e = t.index('</p>', k) + 4
    t = t[:k] + why + t[e:]
    open(f, 'w', encoding='utf-8').write(t)
    print(f, 'ok')
