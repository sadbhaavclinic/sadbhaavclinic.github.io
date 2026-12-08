import re, sys
SITE = '/home/claude/site/sad website copy 12/'
DISC = ('<p style="color: var(--brand-secondary)">This page gives general information to help you understand your eyes. '
        'It does not replace an eye examination: please see an eye doctor for advice about your own eyes. &mdash; Dr Dhaval Patel, MD (AIIMS, New Delhi)</p>')
URGENT = ('<div style="background:#fff4ec;border-left:4px solid #c0392b;padding:10px 14px;margin:14px 0;border-radius:4px">'
          '<p class="mb-0"><b>{}</b></p></div>')
NOTE = ('<div style="background:#f6f8fb;border-left:4px solid var(--brand-secondary);padding:10px 14px;margin:14px 0;border-radius:4px">'
        '<p class="mb-0">{}</p></div>')
TBL = '<div class="table-responsive"><table class="table table-bordered table-sm">'

C = {}

C['floaters'] = f'''
<p>Floaters are small dots, threads, rings or cobweb-like shapes that drift across your vision. They move when your eyes move and seem to dart away when you try to look at them. They are easiest to see against a bright background, such as a white wall, a computer screen or the sky. Almost everyone sees a few floaters at some time, and most are harmless.</p>

<h2>What causes floaters?</h2>
<p>The inside of the eye is filled with a clear jelly called the <b>vitreous</b>. With age, this jelly slowly becomes more watery, and fine strands of protein (collagen) in it clump together. These clumps cast small shadows on the retina, the light-sensitive layer at the back of the eye. Those shadows are what you see as floaters.</p>
<p>Often the jelly also shrinks and peels away from the retina. This is called a <b>posterior vitreous detachment (PVD)</b>. It is a normal ageing change, usually after the age of 50, but it can cause a sudden increase in floaters, sometimes with flashes of light.</p>

<h2>Who gets floaters?</h2>
<ul>
<li>People over about 50 years of age (natural ageing of the vitreous).</li>
<li>People with short sight (myopia), especially high myopia, who often notice floaters at a younger age.</li>
<li>People who have had cataract surgery, an eye injury or inflammation inside the eye (uveitis).</li>
<li>People with diabetes or other diseases of the retina, where bleeding into the vitreous can cause floaters.</li>
</ul>
<p>Using a phone, computer or tablet does not cause floaters. A bright screen simply makes existing floaters easier to notice.</p>

<h2>Harmless floaters and warning floaters</h2>
<p>Most floaters are harmless. Long-standing floaters that look the same from month to month, with no flashes and no loss of vision, usually need only a routine eye check.</p>
<p>Sometimes, however, the vitreous pulls on the retina as it separates and makes a small tear. A retinal tear can lead to a <b>retinal detachment</b>, which causes permanent loss of vision if not treated quickly. A tear can be sealed with laser if found early.</p>
{URGENT.format('See an eye doctor the same day if you notice any of these: a sudden shower of new floaters; a sudden increase in the floaters you already have; flashes of light, especially at the side of your vision; a dark shadow or curtain spreading across part of your vision; blurred vision or loss of part of your vision; floaters after an injury to the eye or head.')}

<h2>What happens at the eye check?</h2>
<p>The doctor puts drops in your eyes to widen (dilate) the pupils and examines the whole retina, including the far edges, with special lenses. This takes a little time and your vision may be blurred for a few hours afterwards, so do not drive yourself home. If a new floater is caused by a vitreous detachment, the doctor may ask you to come back after a few weeks, because tears can appear later. If bleeding in the eye makes the retina hard to see, an ultrasound scan may be done.</p>

<h2>Treatment of floaters</h2>
<ul>
<li><b>Most floaters need no treatment.</b> Over weeks to months they usually settle lower in the eye, become fainter, and the brain learns to ignore them.</li>
<li><b>A retinal tear</b> is treated with laser or freezing treatment (cryotherapy) to seal it, usually as a quick clinic procedure.</li>
<li><b>A retinal detachment</b> needs surgery, often within days. See <a href="retinal-detachment-surgery-guide.html">retinal detachment surgery</a>.</li>
<li><b>Very troublesome floaters</b> that disturb reading or work for many months can occasionally be treated with an operation to remove the vitreous jelly (vitrectomy), or in selected cases with YAG laser. These treatments have risks, so they are considered only after careful discussion.</li>
</ul>
<p>Eye drops, tablets and eye exercises do not remove floaters.</p>
<p><b>Does eating pineapple help floaters?</b> One small study from Taiwan suggested it, but it had no comparison group, so it is not proven. Eating fresh pineapple is safe for most people, but it is not a treatment and should never delay an eye check. Read <a href="natural-remedies-for-eyes-evidence.html">natural remedies for the eyes: what the evidence says</a>.</p>

<h2>Living with floaters</h2>
<ul>
<li>Moving your eyes up and down can shift a floater out of your line of sight for a while.</li>
<li>Good lighting, sunglasses outdoors and a less bright screen background (dark mode) can make floaters less noticeable.</li>
<li>If you have high myopia or diabetes, have regular dilated eye checks even when you feel well.</li>
<li>Learn the warning signs above and act on them quickly.</li>
</ul>
'''

C['eyedonation'] = f'''
<h2>Why is eye donation needed?</h2>
<p>The <b>cornea</b> is the clear window at the front of the eye. When it becomes cloudy or scarred, from infection, injury, vitamin A deficiency or some inherited diseases, light cannot enter the eye properly and the person cannot see clearly. This is called <b>corneal blindness</b>. In India it is one of the leading causes of blindness after cataract, and many of the people affected are young.</p>
<p>A corneal transplant (keratoplasty) replaces the damaged cornea with a healthy cornea from a donor. The only source of these corneas is eye donation after death.</p>

<h2>Who can donate their eyes?</h2>
<p>Almost anyone can donate their eyes after death, whatever their age, gender, blood group or religion. All major religions support eye donation.</p>
<ul>
<li>People who wear glasses or contact lenses <b>can</b> donate.</li>
<li>People who have had cataract surgery <b>can</b> donate.</li>
<li>People with diabetes, high blood pressure or asthma <b>can</b> donate.</li>
<li>People who could not see because of a retinal or optic nerve disease can often still donate, if their cornea is healthy.</li>
</ul>
<p><b>Who cannot donate?</b> Eye banks do not use corneas from people who had certain infections or illnesses, such as HIV/AIDS, hepatitis B or C, rabies, septicaemia (blood infection), acute leukaemia, tetanus, cholera, meningitis or encephalitis, or when the cause of death is unknown. The eye bank team checks this, so the family should still call the eye bank and let the team decide. A blood sample is taken from the donor to test for infections.</p>

<h2>Facts about eye donation</h2>
<ul>
<li>Eyes can be donated <b>only after death</b>.</li>
<li>The eyes should be collected as soon as possible, ideally <b>within 4 to 6 hours</b> of death, so call the eye bank immediately.</li>
<li>The eye bank team comes to the home or hospital. The procedure takes about 15 to 20 minutes and <b>does not disfigure the face</b>; the eyelids are closed afterwards and there is no visible change.</li>
<li>Eye donation is <b>completely free</b>. Donated eyes are never bought or sold, and the donor family is never charged.</li>
<li>One donor can give sight to <b>two people</b> (one cornea each). With modern partial-thickness transplants, parts of a single cornea can sometimes help more than one patient.</li>
<li>The identity of the donor and the recipient is kept confidential.</li>
</ul>

<h2>How to pledge your eyes</h2>
<ol>
<li><b>Tell your family.</b> This is the most important step. After death, the family must call the eye bank and give consent; even with a pledge card, the eyes cannot be donated without the family's agreement.</li>
<li><b>Fill in a pledge form</b> at an eye bank or eye hospital, or pledge online on the government portal (<a href="https://notto.abdm.gov.in" target="_blank" rel="noopener">notto.abdm.gov.in</a>). Keep the donor card with you.</li>
<li>If a person did not pledge, the family can still decide to donate the eyes after death.</li>
</ol>

<h2>What the family should do after death</h2>
<ul>
<li>Call the nearest eye bank as soon as possible.</li>
<li>Close the eyelids gently and place moist cotton or a wet cloth over them.</li>
<li>Switch off the fan overhead (an air conditioner may be left on) so the eyes do not dry out.</li>
<li>Raise the head slightly with a pillow.</li>
<li>Keep the death certificate ready if available. In accident or police cases, donation is usually still possible after legal formalities.</li>
</ul>

<h2>Common myths about eye donation</h2>
{TBL}
<thead><tr><th>Myth</th><th>Fact</th></tr></thead><tbody>
<tr><td>"The donor will be born blind in the next life."</td><td>There is no such effect. All major religions support eye donation as an act of charity.</td></tr>
<tr><td>"Old people cannot donate because their eyes are weak."</td><td>Age does not matter. Even after cataract surgery or with glasses, the cornea can often be used.</td></tr>
<tr><td>"The face looks disfigured after donation."</td><td>Only the cornea or the front part of the eye is removed, carefully, and the eyelids are closed. There is no visible change.</td></tr>
<tr><td>"It delays the funeral."</td><td>The team takes only about 15 to 20 minutes.</td></tr>
<tr><td>"Eyes are sold."</td><td>Eye donation is free at every step; selling human tissue is illegal.</td></tr>
<tr><td>"Doctors will not try to save a person who has pledged."</td><td>Doctors always try their best to save every life. Eye donation is considered only after death.</td></tr>
<tr><td>"Without a pledge card, eyes cannot be donated."</td><td>The family can give consent even without a pledge.</td></tr>
</tbody></table></div>

<h2>National Eye Donation Fortnight</h2>
<p>India observes the National Eye Donation Fortnight every year from <b>25 August to 8 September</b> to raise awareness and encourage people to pledge their eyes.</p>

<h2>Whom to contact</h2>
<ul>
<li><b>National Organ and Tissue Transplant Organisation (NOTTO)</b> 24&times;7 toll-free helpline: <b>1800-11-4770</b>. Pledge online at <a href="https://notto.abdm.gov.in" target="_blank" rel="noopener">notto.abdm.gov.in</a>.</li>
<li>Your nearest eye bank or government medical college eye department.</li>
</ul>
{NOTE.format('<b>Eye banks in Gujarat:</b> the list below was compiled some years ago. Telephone numbers change, so please confirm with the eye bank or the NOTTO helpline before relying on it in an emergency.')}
{TBL}
<thead><tr><th>City</th><th>Eye bank</th><th>Address and phone</th></tr></thead><tbody>
<tr><td>Ahmedabad</td><td>C.H. Nagri Municipal Eye Hospital</td><td>Ellisbridge, Ahmedabad 380006. Phone: 079-2646 6724 / 079-2646 0176 / 079-2646 9540</td></tr>
<tr><td>Vadodara</td><td>Medical Care Centre Trust Elmex Eye Bank, Children Hospital</td><td>Karelibaug, Jalaram Marg, Vadodara 390018. Phone: 0265-246 3906 / 0265-246 4130</td></tr>
<tr><td>Vadodara</td><td>S.S.G. Hospital Eye Bank</td><td>Department of Ophthalmology, Surgical Building, 4th Floor, SSG Hospital, Vadodara 390001</td></tr>
<tr><td>Vadodara</td><td>Sheth M.L. Vaduwala Eye Hospital</td><td>Haribhakti Complex, Vinoba Bhave Road, Salatwada, Vadodara 390001. Phone: 0265-241 0932 / 242 6311</td></tr>
<tr><td>Surat</td><td>Divya Jyoti Trust</td><td>Opposite Hanuman Temple, Suthar Faliya, Mandvi, Surat 394160. Phone: 02623-221180 / 221090</td></tr>
<tr><td>Surat</td><td>Gayatri Hospital</td><td>26 Rangavdhut Society, Matawadi, L.H. Road, Surat 395001. Phone: 0261-255 3653 / 254 7450</td></tr>
<tr><td>Surat</td><td>Surat Municipal Institute of Medical Education and Research (SMIMER)</td><td>Opposite Bombay Market, Umarwada, Surat 395010. Phone: 0261-236 8030 / 236 8040</td></tr>
<tr><td>Rajkot</td><td>Arham Eye Hospital and Cornea Care Centre</td><td>Panchvati Main Road, beside HDFC Bank, near Laxmi Nagar Main Road, Rajkot 360001. Phone: 0281-245 6656</td></tr>
<tr><td>Rajkot</td><td>Keshubhai Mehta Eye Hospital</td><td>Karanpara, Rajkot 360001. Phone: 0281-222 5348 / 223 9659</td></tr>
<tr><td>Rajkot</td><td>Shivananda Mission Saurashtra Central Hospital</td><td>Virnagar, Rajkot 360060. Phone: 02821-283731 / 283729 / 283726</td></tr>
<tr><td>Mehsana</td><td>Jyoti Hospital</td><td>Visnagar, Mehsana 384315</td></tr>
<tr><td>Surendranagar</td><td>Lions Club of Surendranagar</td><td>Jyoti Medical Stores, near Handloom House, Old Junction Road, Surendranagar 363001</td></tr>
<tr><td>Valsad</td><td>R.N.C. Free Eye Hospital and Eye Bank</td><td>Dr Paragji Desai Road, opposite Mamlatdar Office, Valsad 396001. Phone: 02632-244263 / 254886</td></tr>
<tr><td>Bhavnagar</td><td>Red Cross Bhavan</td><td>Diwanpara Road, Bhavnagar 364001</td></tr>
<tr><td>Navsari</td><td>Smt. Lilavatiben Mohanlal Shah (Bilimora) Eye Hospital</td><td>Dudhia Talav, Navsari 396445. Phone: 02637-258920 / 258931</td></tr>
</tbody></table></div>
<p>Let us pledge today. Donate your eyes after death and give the gift of sight.</p>
'''

C['myopia'] = f'''
<p><b>Myopia</b> (short sight or near-sightedness) means you can see near objects clearly but distant objects look blurred. It happens because the eyeball has grown slightly too long from front to back, so light focuses in front of the retina instead of on it. Glasses or contact lenses with a "minus" number bring distant objects back into focus.</p>

<h2>When does myopia start?</h2>
<p>Myopia usually starts in school-age children, most often between 6 and 12 years, and tends to increase each year while the eye is growing, until the late teens or early twenties. The earlier it starts, the higher the final number is likely to be. Myopia in children is becoming much more common in India, especially in cities.</p>

<h2>Signs your child may be myopic</h2>
<ul>
<li>Sitting very close to the TV or holding books and phones close.</li>
<li>Squinting or narrowing the eyes to see far.</li>
<li>Difficulty reading the board at school; copying from a friend's notebook.</li>
<li>Headaches, rubbing the eyes, or a fall in school performance.</li>
</ul>

<h2>What causes myopia?</h2>
<ul>
<li><b>Family history:</b> a child with one myopic parent is more likely to become myopic, and with two myopic parents more likely still.</li>
<li><b>Too little time outdoors:</b> children who spend less time in daylight are more likely to become myopic. Spending about 2 hours a day outdoors helps prevent myopia from starting.</li>
<li><b>Long periods of close work:</b> reading, homework, phones and tablets for long stretches, especially at very close distances, are linked with myopia.</li>
</ul>
<p>Good habits: take a short break every 20 to 30 minutes of close work, keep books and screens at least 30 to 40 cm away, read in good light and encourage outdoor play every day.</p>

<h2>Myths and facts about myopia</h2>
{TBL}
<thead><tr><th>Myth</th><th>Fact</th></tr></thead><tbody>
<tr><td>"If my child cannot read 6/6, it must be myopia."</td><td>Not always. Vision develops through early childhood and normal values differ by age; most children reach 6/6 by about 6 years. Long sight (hyperopia), astigmatism or a lazy eye can also reduce vision. An eye examination finds the real cause.</td></tr>
<tr><td>"Glasses make the eyes weaker."</td><td>Glasses only focus light; they do not make myopia worse. Not wearing them makes life harder and can cause strain.</td></tr>
<tr><td>"A lower-power (under-corrected) pair slows myopia."</td><td>No. Under-correction does not slow myopia and may even make it progress faster. Children should wear the full correct prescription.</td></tr>
<tr><td>"Eye drops, exercises, massage or yoga can cure myopia."</td><td>No treatment shortens an eye that has grown too long. Some treatments can <b>slow</b> the increase in number (see below), but they do not remove existing myopia.</td></tr>
<tr><td>"Myopic people never need reading glasses."</td><td>Everyone develops presbyopia (difficulty with near vision) after about 40. People with mild myopia can often read by taking off their distance glasses, but they still need help with near vision in some way.</td></tr>
</tbody></table></div>

<h2>Slowing myopia in children</h2>
<p>If a child's myopia is increasing, these treatments can slow it down. They work best when started early and used regularly:</p>
<ul>
<li><b>Low-dose atropine eye drops</b> (0.01% to 0.05%), one drop at bedtime. See <a href="atropinemyopia.html">atropine drops for myopia</a>.</li>
<li><b>Myopia-control spectacle lenses</b> with special designs (for example DIMS or HAL lenses).</li>
<li><b>Myopia-control contact lenses</b> and <b>orthokeratology</b> (special rigid lenses worn overnight), for suitable children with strict hygiene.</li>
<li><b>Time outdoors</b> every day, at least 2 hours, which also helps prevent myopia from starting.</li>
</ul>
<p>Your eye doctor will measure the number (under dilating drops) and often the length of the eye, and review every 6 months. For more detail, read <a href="myopia-control-2026.html">myopia control options compared</a>.</p>

<h2>Why it matters to control myopia</h2>
<p>High myopia (above about &minus;6 D) increases the lifelong risk of retinal detachment, myopic macular degeneration, glaucoma and early cataract. Keeping the final number lower reduces these risks. People with high myopia should have a dilated retinal check regularly and should know the warning signs of retinal detachment: new floaters, flashes and a shadow over the vision.</p>

<h2>Pseudo-myopia (false myopia)</h2>
<p>Sometimes the focusing muscle inside the eye goes into spasm after a lot of near work, making the eye behave as if it were myopic. This is called <b>pseudo-myopia</b>. An eye test after dilating drops (cycloplegic refraction) relaxes the focusing muscle and shows the true number, so children should always have their first glasses prescribed after such a test.</p>
<p>Blurry only at night, or a sudden jump in your number? Read <a href="night-myopia-pseudomyopia-myopic-shift.html">blurry at night or a sudden change in glasses number</a>.</p>
<p>Correcting myopia in adults: glasses and contact lenses are the simplest options; once the number is stable, laser surgery (LASIK, SMILE, PRK) or an implantable contact lens (ICL) may be suitable. See <a href="lasik-treatment.html">LASIK</a> and <a href="phakic-iol-icl.html">ICL</a>.</p>
'''

C['atropinemyopia'] = f'''
<h2>What is low-dose atropine?</h2>
<p>Atropine is an old, well-known eye drop. At the usual strength (1%) it widens the pupil and relaxes focusing for many days, and is used for eye tests and some eye conditions. In very low strengths (0.01% to 0.05%), used once a day, it has been shown to <b>slow the increase of myopia</b> in children with few side effects.</p>
{NOTE.format('<b>Important:</b> atropine slows myopia; it does not reverse it. Your child will still need glasses for the myopia already present.')}

<h2>What does the research show?</h2>
<ul>
<li><b>ATOM2 (Singapore, 2012):</b> 400 children used atropine 0.5%, 0.1% or 0.01%. All slowed myopia; 0.01% had the fewest side effects and the smallest rebound (catch-up increase) after stopping.</li>
<li><b>LAMP study (Hong Kong):</b> compared 0.05%, 0.025% and 0.01% with placebo. All three slowed myopia, and the effect was strongest with 0.05%, which reduced progression by about two-thirds compared with placebo in the first year, with acceptable side effects.</li>
<li>Some later trials found only a small benefit from 0.01% in some groups of children, which is why many eye doctors now choose the strength (for example 0.01%, 0.025% or 0.05%) according to the child's age and how fast the myopia is increasing.</li>
</ul>
<p>Atropine is one of several proven options; others are myopia-control spectacle lenses, special contact lenses, orthokeratology and daily time outdoors. Sometimes two are combined. See <a href="myopia-control-2026.html">myopia control options compared</a>.</p>

<h2>Who is it for?</h2>
<p>Low-dose atropine is usually considered for children (often from about 5 to 15 years old) whose myopia is increasing, particularly if it started early or the parents are myopic. Your eye doctor will check the eyes fully, measure the number under dilating drops and often measure the length of the eye before starting.</p>

<h2>How to use the drops</h2>
<ul>
<li>One drop in each eye <b>once a day at bedtime</b>, so any mild blurring or glare wears off by morning.</li>
<li>Wash hands before use; do not touch the bottle tip to the eye.</li>
<li>Check the label carefully: the strength must be the low dose prescribed (for example 0.01%). Using 1% atropine by mistake causes large pupils, blurred near vision and light sensitivity for days.</li>
<li>Store as instructed on the bottle and discard after the time stated once opened.</li>
<li>Keep the bottle out of reach of small children; swallowing atropine can be dangerous.</li>
</ul>

<h2>Side effects</h2>
<ul>
<li>Mild light sensitivity or glare, slightly larger pupils (sunglasses or a cap outdoors help).</li>
<li>Mild blurring of near vision in some children, more with higher strengths.</li>
<li>Stinging for a moment after the drop; occasionally eye redness or allergy.</li>
<li>Serious body side effects are very rare at these low strengths. Stop the drops and contact the doctor if your child has a fever, flushed face, fast heartbeat, unusual behaviour or a skin rash.</li>
</ul>

<h2>How long is treatment needed?</h2>
<p>Treatment usually continues for at least 2 years, with check-ups about every 6 months to measure the number and eye length. If myopia keeps increasing, the doctor may increase the strength or add another treatment. When myopia becomes stable (often in the mid to late teens), the drops are stopped, sometimes gradually, and the child is checked again to make sure the myopia does not rebound.</p>

<h2>Myopia care at Sadbhaav Eye &amp; Dental Clinic</h2>
<p>Controlling myopia in childhood lowers the lifelong risk of complications of high myopia, such as retinal detachment, myopic macular degeneration and glaucoma. We measure your child's eyes carefully, explain all the options, and plan regular follow-up. You can read more about <a href="myopia.html">understanding myopia</a>.</p>
'''

C['contactlenscare'] = f'''
<p>Contact lenses are safe and comfortable for most people, as long as they are fitted by an eye care professional and cared for correctly. Most serious problems, especially eye infections, happen because of poor hygiene, sleeping in lenses or contact with water. These tips will help you wear your lenses safely, especially if you are new to them.</p>

<h2>Feeling nervous? That is normal</h2>
<p>[[IMG1]]</p>
<p>Most first-time wearers feel anxious. A contact lens cannot get lost behind the eye, because the thin skin lining the eyelids stops it. With a little practice, putting lenses in and taking them out becomes quick and easy, usually within a week or two.</p>

<h2>The golden rules</h2>
<ul>
<li><b>Wash and dry your hands</b> before touching your lenses or eyes.</li>
<li><b>Never let water touch your lenses</b>: do not rinse or store them in tap water, do not swim or shower in them (unless you wear swimming goggles over them and throw daily lenses away afterwards). Water can carry Acanthamoeba, which causes a severe, painful eye infection.</li>
<li><b>Do not sleep in your lenses</b> unless your eye doctor has prescribed lenses approved for overnight wear. Sleeping in lenses greatly increases the risk of infection.</li>
<li><b>Replace lenses on time</b>: daily lenses are for one day only; fortnightly or monthly lenses must be thrown away on schedule, even if they look fine.</li>
<li><b>Use fresh solution every time</b>: never top up old solution in the case.</li>
<li><b>Look after the case</b>: rinse it with solution, leave it open to air-dry face down, and replace it at least every month.</li>
<li><b>Never share lenses</b>, including coloured cosmetic lenses.</li>
</ul>

<h2>How to put a lens in</h2>
<ol>
<li>Wash and dry your hands.</li>
<li>Place the lens on the tip of your index finger. Check it is not inside out: it should look like a bowl with straight sides, not a saucer with flared edges.</li>
<li>Hold your upper eyelid up with the other hand and your lower lid down with the middle finger of the lens hand.</li>
<li>Look up or straight ahead and gently place the lens on the white of the eye or the coloured part.</li>
<li>Release the lids slowly, look around and blink gently so the lens settles.</li>
</ol>

<h2>How to take a lens out</h2>
<ol>
<li>Wash and dry your hands.</li>
<li>Look up, pull the lower lid down with the middle finger, slide the lens down onto the white of the eye with the index finger, and gently pinch it out between thumb and index finger.</li>
<li>If it is hard to hold, use the other hand to lift the upper lid so you do not blink.</li>
</ol>

<h2>Cleaning and storing reusable lenses</h2>
<ul>
<li>Use the <b>multipurpose or peroxide solution</b> recommended by your eye care professional. These clean and disinfect the lens.</li>
<li><b>Rub and rinse</b>: rub each lens gently with solution in your palm, rinse with solution, then store it in fresh solution for the time stated on the bottle.</li>
<li><b>Saline</b> (salt water) only rinses lenses; it does <b>not</b> disinfect them, so never store lenses in saline.</li>
<li>Hydrogen peroxide systems must complete their neutralising time before the lens goes back in the eye, otherwise they sting and burn.</li>
<li>Do not switch solutions without asking your eye care professional.</li>
</ul>

<h2>Comfort and dryness</h2>
<p>Lenses can feel dry during long screen use or in air-conditioned rooms. Blink fully, take breaks, and use lubricating drops that are labelled as safe with contact lenses (preferably preservative-free). If dryness continues, a different lens material or a daily disposable lens may suit you better. Ask your doctor before using any other eye drops with lenses in.</p>

<h2>Check your eyes every day</h2>
<p>[[IMG2]]</p>
<p>Ask yourself three questions: <b>Do my eyes look good? Do they feel good? Do I see well?</b> If the answer to any of these is no, take the lenses out.</p>
{URGENT.format('Remove your lenses and see an eye doctor the same day if you have a red, painful or watering eye, sensitivity to light, blurred vision, or a white spot on the cornea. These can be signs of a corneal infection, which can damage vision quickly. Keep your lenses and case and bring them with you.')}

<h2>Common problems</h2>
{TBL}
<thead><tr><th>Problem</th><th>What to do</th></tr></thead><tbody>
<tr><td>Lens feels uncomfortable just after putting it in</td><td>Take it out, rinse with solution, check it is not inside out or torn, and try again. A torn lens must be thrown away.</td></tr>
<tr><td>Vision is blurred with the lens in</td><td>The lenses may be in the wrong eyes, inside out or dirty. If it still does not clear, take them out and see your eye care professional.</td></tr>
<tr><td>Eyes feel dry by evening</td><td>Use lubricating drops safe for lenses, reduce wearing time and ask about other lens types.</td></tr>
<tr><td>Lens moved under the upper lid</td><td>Do not panic; look down, massage the upper lid gently and blink. Use a few lubricating drops. If you cannot find it, see your eye care professional.</td></tr>
</tbody></table></div>

<h2>Regular check-ups</h2>
<p>See your eye doctor at least once a year, or as advised, even if your eyes feel fine. Always buy lenses with a valid prescription; coloured or "fashion" lenses bought without a fitting can cause serious damage. Read more at our <a href="contact-lens-clinic.html">contact lens clinic</a>.</p>
'''

C['ifeye'] = f'''
<p><b>Intermittent fasting</b> means eating only within certain hours or on certain days, for example a 16:8 pattern (eating within an 8-hour window) or fasting on two days a week. Religious fasts such as Ramadan, Navratri and Jain fasts are other forms of fasting. Many people ask whether fasting is good or bad for the eyes. Here is what is known, and what is not yet proven.</p>

<h2>What the research shows so far</h2>
<p>Most of the evidence about fasting and eye health comes from <b>animal studies or small, short human studies</b>. There are no large trials showing that intermittent fasting prevents or treats eye disease, so it should not replace your eye treatment.</p>
{TBL}
<thead><tr><th>Eye condition</th><th>What is known</th></tr></thead><tbody>
<tr><td>Diabetic retinopathy</td><td>Weight loss and better blood sugar control protect the eyes, and fasting can help some people achieve them. In animal studies, fasting reduced inflammation and abnormal blood vessel changes in the retina. In people, the eye benefit is not proven directly. A very rapid fall in blood sugar can sometimes make diabetic retinopathy worse for a while, so people with retinopathy should have their eyes checked when changing their diet or medicines.</td></tr>
<tr><td>Glaucoma and eye pressure</td><td>Studies during Ramadan fasting found only small changes in eye pressure, which are not important for most people. Fasting is not a treatment for glaucoma. Glaucoma drops must still be used on time; if you are fasting, ask your doctor how to time them.</td></tr>
<tr><td>Dry eye</td><td>Long fasts without water can reduce tear production and make dry eyes feel worse. Drink enough fluids when you are allowed to, and use lubricating drops if needed.</td></tr>
<tr><td>Macular degeneration (AMD)</td><td>A healthy weight and a diet rich in green vegetables and fish are linked with lower AMD risk. There is no proof that fasting itself prevents AMD.</td></tr>
<tr><td>Uveitis and other inflammation</td><td>Early research in animals suggests diet and gut bacteria may affect inflammation, but this is not ready for use in patients.</td></tr>
<tr><td>Spectacle number (refractive error)</td><td>Fasting does not change your glasses number, though very high or low blood sugar can make vision fluctuate for a short time.</td></tr>
</tbody></table></div>

<h2>Who should be careful</h2>
<ul>
<li><b>People with diabetes on insulin or tablets</b> that can cause low blood sugar must talk to their physician before fasting. Low blood sugar can cause blurred vision, dizziness and falls.</li>
<li><b>People with glaucoma</b> should not skip drops during a fast; ask your eye doctor how to schedule them. See <a href="ramadan-fasting-eye-drops.html">using eye drops during fasting</a>.</li>
<li><b>People with dry eye</b> may feel worse during long fasts without water.</li>
<li><b>Pregnant or breastfeeding women, children, older people who are frail, and people with eating disorders</b> should not fast for health reasons without medical advice.</li>
<li>If you are planning eye surgery, follow the fasting instructions your surgeon gives and tell them about any diet you are following.</li>
</ul>

<h2>The bottom line</h2>
<p>Intermittent fasting may help some people lose weight and control blood sugar and blood pressure, and these help protect the eyes. But fasting has not been proven to treat any eye disease. Keep taking your eye treatment, have regular eye check-ups, and discuss any big change in diet with your doctor, especially if you have diabetes.</p>
'''

C['eyefacts'] = f'''
<p>Our eyes are remarkable. Here are some interesting facts about human eyes and vision, and about the eyes of animals, checked against current scientific knowledge.</p>

<h2>Facts about human eyes</h2>
<ul>
<li><b>We see with the brain.</b> The eye forms an image upside down on the retina, and the brain turns it the right way up, joins the information from both eyes and fills in the gaps.</li>
<li>A large part of the brain, including much of the back of the brain (the occipital lobe), is devoted to processing vision.</li>
<li><b>The iris is unique.</b> The pattern of the coloured part of the eye has far more distinguishing features than a fingerprint, which is why iris scans are used for identification, including in Aadhaar.</li>
<li>The pupil gets smaller in bright light to protect the retina and to sharpen the image, and larger in dim light to let more light in.</li>
<li>Our sharpest vision comes from a tiny area at the centre of the retina, the <b>fovea</b>, which is only about 1.5 mm across. Side (peripheral) vision is much less detailed and poorer at seeing colour, but it is very good at noticing movement.</li>
<li>The retina is very thin, about a quarter of a millimetre near the centre, yet it has 10 distinct layers.</li>
<li>Each eye has a <b>blind spot</b> where the optic nerve leaves the eye, because there are no light-sensitive cells there. We do not notice it because the other eye and the brain fill in the gap.</li>
<li>An adult eyeball is about 24 mm across and weighs about 7 to 8 grams.</li>
<li>We blink about 15 to 20 times a minute, but much less when we concentrate on a screen, which is why screen use can make the eyes feel dry.</li>
<li>Newborn babies see best at about 20 to 30 cm, roughly the distance to a parent's face during feeding. Vision develops quickly in the first months and continues to mature until about 7 to 8 years of age.</li>
<li>The eye keeps growing through childhood; when it grows too long, myopia (short sight) results.</li>
<li>There are three kinds of tears: basal tears that keep the eye moist all the time, reflex tears produced by irritation (such as onion fumes or dust), and emotional tears. They differ slightly in composition.</li>
<li>Humans are the only animals known to shed tears because of emotions.</li>
<li>The eyes usually close automatically when we sneeze; this is a reflex.</li>
<li>The muscles that move the eyes are among the most active muscles in the body, making many small movements every second, even when we think our eyes are still.</li>
<li>Most people have a <b>dominant eye</b>, just as they have a dominant hand.</li>
<li><b>Colour blindness</b> (more correctly, colour vision deficiency) affects about 1 in 12 men but only about 1 in 200 women, because the common red-green type is passed down on the X chromosome from mother to son.</li>
<li>Blue eyes have no blue pigment; the colour comes from the way light is scattered in an iris with little brown pigment (melanin). Scientists believe blue eyes arose from a single genetic change in one ancestor about 6,000 to 10,000 years ago.</li>
<li>When we move from bright light into darkness, the eyes take about 20 to 30 minutes to adapt fully.</li>
<li>Each eyelash lasts about 3 to 5 months before falling out and being replaced. There are about 100 to 150 lashes on each upper lid and fewer on the lower lid.</li>
</ul>

<h2>Why did pirates wear eye patches?</h2>
<p>A popular theory says some sailors wore a patch over one eye so that it stayed adapted to darkness. When going below deck into the dark, they could switch the patch to the other eye and see at once, instead of waiting many minutes for their eyes to adapt. There is no historical proof that pirates actually did this, but the idea is scientifically sound: a covered eye does stay dark-adapted.</p>

<h2>Facts about animal eyes</h2>
<ul>
<li>Most spiders have 8 eyes. Insects such as dragonflies have compound eyes made of thousands of tiny units, each forming part of the picture.</li>
<li>Dogs and cats see colour, but less than we do: they have two types of colour cells instead of our three, so they cannot easily tell red from green.</li>
<li>Many insects and birds can see ultraviolet light, which is invisible to humans.</li>
<li>Animals with eyes on the sides of the head, such as horses, goats and rabbits, can see almost all the way around them, which helps them spot predators. Predators such as cats, owls and eagles have forward-facing eyes for judging distance.</li>
<li>Eagles and other birds of prey see several times more sharply than humans and can spot small prey from very high in the sky.</li>
<li>Goats and sheep have horizontal rectangular pupils, which give them a wide panoramic view of the ground around them.</li>
<li>Some animals, such as ducks and dolphins, can sleep with one eye open, resting half of the brain while the other half stays alert.</li>
<li>The colossal squid has the largest eyes known in the animal kingdom, each about the size of a football.</li>
</ul>
<p>Want to separate fact from fiction about eye health? Read <a href="eye-myths-and-facts.html">eye myths and facts</a>.</p>
'''

C['tvwatch'] = f'''
<p>Watching television does not damage the eyes or cause blindness. But long hours in front of a screen can make the eyes tired and dry, disturb sleep and, in children, reduce the time spent playing outdoors, which is important for preventing short sight. These simple tips help you watch comfortably.</p>

<h2>What long TV watching can do</h2>
<ul>
<li><b>Eye strain:</b> tired, aching or heavy eyes, headache and blurred vision after long viewing, especially in a dark room.</li>
<li><b>Dry eyes:</b> we blink less when we concentrate on a screen, so the eyes can feel dry or gritty.</li>
<li><b>Poorer sleep:</b> bright screens and exciting programmes late at night can make it harder to fall asleep.</li>
<li><b>Less activity:</b> long hours of sitting, often with snacks, are linked with weight gain and poorer fitness.</li>
<li><b>In children:</b> too much screen time replaces outdoor play, and less outdoor time is linked with myopia.</li>
</ul>
<p>Modern flat-screen TVs do not give off harmful radiation.</p>

<h2>How far should you sit from the TV?</h2>
<p>The right distance is one where you can see the whole screen comfortably without moving your head and the picture looks sharp. As a guide:</p>
{TBL}
<thead><tr><th>Type of TV</th><th>Comfortable distance</th><th>Example for a 55-inch TV (about 140 cm diagonal)</th></tr></thead><tbody>
<tr><td>Full HD (1080p)</td><td>About 2 to 2.5 times the screen diagonal</td><td>About 2.8 to 3.5 metres</td></tr>
<tr><td>4K (Ultra HD)</td><td>About 1.5 to 2 times the screen diagonal</td><td>About 2 to 2.8 metres</td></tr>
</tbody></table></div>
<p>Sitting a little closer or further than this does not harm the eyes; it is a matter of comfort. If a child keeps sitting very close to the TV to see clearly, it can be a sign of myopia, so have the child's eyes checked.</p>
<ul>
<li>Place the TV so that the centre of the screen is at or slightly below eye level when you are seated, so you do not have to tilt your head back.</li>
<li>Sit facing the screen, not at a sharp angle.</li>
</ul>

<h2>Lighting in the room</h2>
<ul>
<li>Do not watch TV in complete darkness. Keep a soft light on in the room, ideally behind or to the side of the TV, so the contrast between the bright screen and the dark room is smaller.</li>
<li>Avoid lamps or windows that reflect on the screen.</li>
<li>Turn down very high brightness, especially at night; many TVs have a night or eye comfort setting.</li>
</ul>

<h2>Take breaks</h2>
<ul>
<li>Follow the <b>20-20-20 rule</b>: every 20 minutes, look at something about 20 feet (6 metres) away for 20 seconds.</li>
<li>Blink fully and often. If your eyes feel dry, a lubricating eye drop can help.</li>
<li>Get up, stretch or walk around at least every hour, for example during advertisements.</li>
<li>Avoid screens for about an hour before bedtime.</li>
</ul>

<h2>How much TV and screen time for children?</h2>
<p>The World Health Organization recommends:</p>
<ul>
<li><b>Under 1 year:</b> no screen time.</li>
<li><b>1 to 4 years:</b> no more than 1 hour a day of sitting screen time, and less is better. Reading, storytelling, puzzles and active play with an adult are better.</li>
</ul>
<p>For older children, there is no single number, but most experts advise limiting recreational screen time (often to about 1 to 2 hours a day), making sure screens do not replace sleep, homework, family time and at least 2 hours of outdoor play daily. Watching together and choosing good-quality programmes helps.</p>

<h2>Sit comfortably</h2>
<p>Sit upright with your back supported, a small cushion behind your lower back if needed, and your feet on the floor. Lying twisted on a sofa for hours can cause neck and back strain. Change position and move around regularly.</p>

<h2>Picture settings</h2>
<ul>
<li><b>Movie or cinema mode</b> usually gives the most natural, comfortable picture.</li>
<li><b>Vivid mode</b> is very bright and saturated, which can tire the eyes in a home setting.</li>
<li><b>Game mode</b> reduces delay for gaming.</li>
<li>Try a mode for 15 to 30 minutes to see which is most comfortable for you.</li>
</ul>

<h2>When to see an eye doctor</h2>
<p>See an eye doctor if you or your child have frequent headaches or blurred vision, sit very close to the TV, squint to see, or have eyes that stay red or painful. Glasses, if needed, make viewing much more comfortable. Read more about <a href="computer-vision-syndrome.html">digital eye strain</a>.</p>
'''

def apply(name):
    p = SITE + name + '.html'; t = open(p, encoding='utf-8').read()
    i = t.find('<div class="text pl-8">'); assert i > 0, name
    i += len('<div class="text pl-8">')
    m = re.search(r'<p[^>]*>\s*These all details.*?</p>', t[i:], re.S); assert m, name
    old = t[i:i + m.start()]
    imgs = re.findall(r'<img[^>]*>', old)
    body = C[name]
    for k, im in enumerate(imgs, 1):
        im2 = im.replace('"class=', '" class=')
        body = body.replace(f'[[IMG{k}]]', im2)
    assert '[[IMG' not in body, name
    t = t[:i] + '\n' + body + '\n' + DISC + t[i + m.end():]
    open(p, 'w', encoding='utf-8').write(t); print('rewrote', name, len(old), '->', len(body))

for n in (sys.argv[1:] or C): apply(n)
