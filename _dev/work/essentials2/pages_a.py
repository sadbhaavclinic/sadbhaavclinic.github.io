# More everyday topics, part A (25 Dec 2026): blepharitis, conjunctivitis, small corneal inflammations, PVD and peripheral retina.
from lib import *
from cites import C
PAGES_A = []
def q(*r): return [dict(q=a, o=b, a=c, e=d) for a, b, c, d in r]

# ================================================================= BLEPHARITIS
PAGES_A.append(dict(file='blepharitis-meibomian-gland-dysfunction.html',
 title='Blepharitis and Meibomian Gland Dysfunction: Six Lid Margin Patterns and Treatment (with Quiz)', short='Blepharitis and MGD',
 desc='Blepharitis for ophthalmology residents: six lid margin patterns with labelled drawings, a two-minute examination, how to press the glands, lid cleaning that works, tablets and doses, corneal complications, when to biopsy, a model note and a quiz.',
 hub=('Cornea & Refractive', 'cornea.html'), aud='POT', subs=['C', 'O'], use=['K', 'Q'],
 key=['<strong>Look at the lid edge before the eye.</strong> Most burning, gritty, crusted eyes are explained there.',
  '<strong>Sort front from back.</strong> Crusts, flakes and sleeves on the lashes are anterior. Blocked or thick oil is posterior, called meibomian gland dysfunction (MGD). Many patients have both.',
  '<strong>Press the glands every time.</strong> If you did not press, you did not examine for MGD.',
  '<strong>It is controlled, not cured.</strong> Heat, massage and lid cleaning go on for life, in shorter routines once it settles.',
  '<strong>One lid, one side, lashes gone:</strong> think of sebaceous carcinoma and take a biopsy.'],
 body='''
<p class="lead">Blepharitis is in almost every clinic list and is often written off in one word. It deserves two minutes. It causes much of the dry eye you treat, it can inflame the cornea, it raises the risk around cataract surgery, and now and then it is a cancer in disguise.</p>
''' + H2('bl-history', 'History: six questions') + '''
<ol>
<li><strong>When is it worst?</strong> Worse on waking fits blepharitis. Worse in the evening fits dry eye from low tear volume.</li>
<li><strong>Crusts, itching at the lash roots, lids stuck together?</strong></li>
<li><strong>Repeated chalazia or styes?</strong></li>
<li><strong>Flushing, red cheeks or nose, dandruff, eczema?</strong> Rosacea is easy to miss in darker skin: ask about burning and sudden warmth of the face.</li>
<li><strong>Drugs and make-up:</strong> glaucoma drops, isotretinoin, kajal or eyeliner on the lid edge.</li>
<li><strong>Is it only one eye?</strong> Then it is not ordinary blepharitis until you have looked for something else.</li>
</ol>''' + H2('bl-patterns', 'Six pictures of the lid margin') + fig('lid-margin-six-pictures', 'Six drawings of the lid margin: healthy, staphylococcal with hard crusts and missing lashes, seborrhoeic with greasy flakes, Demodex with clear sleeves, plugged meibomian glands, and toothpaste-like oil on pressing', 'Look at the lash base, then the row of oil gland openings behind it, then press.')
 + table(['Type', 'What you see', 'Goes with', 'First step'], [
 ['Staphylococcal', 'Hard scales, small collars round lashes, tiny ulcers, lost or white lashes', 'Styes, marginal keratitis, eczema', 'Lid cleaning; antibiotic ointment to the lid edge at night'],
 ['Seborrhoeic', 'Soft greasy flakes, little redness', 'Dandruff, scaling at the brows and nose folds', 'Lid cleaning; treat the scalp'],
 ['Demodex', 'Clear sleeves at the lash base, itching', 'Older age, rosacea', '<a href="demodex-blepharitis.html">Treat the mite</a>: tea tree oil products or lotilaner'],
 ['Meibomian gland dysfunction', 'Capped openings, fine vessels across the edge, cloudy or paste-like oil, foam', 'Rosacea, chalazia, fast tear break-up', 'Heat, then massage; tablets if stubborn'],
 ['Allergic or contact', 'Red, scaly, wrinkled skin; itch', 'New drops, cosmetics', 'Stop the cause'],
 ['Angular', 'Cracked skin at the outer corner', '<em>Moraxella</em> or staphylococcus', 'Antibiotic ointment']])
 + H2('bl-exam', 'The two-minute examination') + '''
<ol>
<li><strong>Look at the face without the slit lamp:</strong> cheeks, nose, scalp, brows.</li>
<li><strong>Ask the patient to look down.</strong> The sleeves of Demodex show best at the upper lash bases.</li>
<li><strong>Run along each lid edge:</strong> lashes missing, white or turned in; ulcers; notches; the line of gland openings.</li>
<li><strong>Press.</strong> Use a finger or cotton bud on the middle of the lower lid for 10 to 15 seconds. Watch about eight openings.</li>
<li><strong>Turn the upper lid.</strong> Look for papillae, scarring and a hidden chalazion.</li>
<li><strong>Stain the cornea.</strong> Dots in the lower third are typical. Look also for infiltrates near the edge, new vessels and thinning.</li>
<li><strong>Time the tear break-up.</strong></li>
</ol>''' + H3('bl-grade', 'A simple way to record the oil') + table(['Score', 'Oil on pressing', 'Openings that give oil, out of about eight'], [
 ['0', 'Clear', 'All'], ['1', 'Cloudy', 'Most'], ['2', 'Cloudy with grains', 'Some'], ['3', 'Thick, like toothpaste', 'Few or none']])
 + '<p>Write both the quality and the number of open glands. You then have something to compare at the next visit.</p>'
 + H2('bl-treat', 'Treatment that patients can keep up') + table(['Step', 'What to prescribe', 'How to explain it'], [
 ['1. Heat', 'A warm compress on closed lids for 5 to 10 minutes, once or twice a day', 'It must stay warm. A cloth goes cold in two minutes: use a heated mask or re-warm it. Test it on the wrist first'],
 ['2. Massage', 'Straight after the heat', 'Stroke towards the lashes: down on the upper lid, up on the lower lid'],
 ['3. Clean', 'Lid wipes, or a clean cotton bud with diluted baby shampoo or a lid cleanser', 'Clean the lash roots, not the skin. No kajal on the lid edge'],
 ['4. Lubricate', 'Preservative-free drops, with lipid if the oil is poor', 'By the clock, not only when it burns'],
 ['5. Antibiotic at the lid edge', 'Azithromycin or erythromycin ointment, or bacitracin, at night for a few weeks', 'Rub a small amount along the lash base'],
 ['6. Short steroid course', 'Low-strength drops or ointment for 2 to 3 weeks for flares or corneal involvement', 'Check the pressure. Never an open repeat prescription'],
 ['7. Tablets', 'See below', 'Weeks to months; improvement is slow']])
 + '<p>The American Academy of Ophthalmology guideline (2024) says that the treatments help but that no single one is proven to cure. Start with steps 1 to 4 and review at 4 to 6 weeks before adding more.</p>'
 + H3('bl-tabs', 'Tablets: which and how') + table(['Drug', 'Course', 'Care'], [
 ['Doxycycline', '100 mg once or twice a day for about a month; some continue at a lower dose', 'Not in pregnancy, breast-feeding or young children. Sun protection. Swallow with water, sitting up. Raises the effect of warfarin'],
 ['Azithromycin', '500 mg on day 1, then 250 mg a day for 4 days', 'Ask about heart rhythm problems and other drugs that prolong the QT interval']])
 + '<p>In a randomised trial of 110 patients with stubborn MGD, five days of azithromycin did slightly better on signs than a month of doxycycline 200 mg a day, with fewer stomach complaints. Symptoms improved in both groups.</p>'
 + H2('bl-cornea', 'When the cornea joins in') + '''
<ul>
<li><strong>Dots on the lower third:</strong> treat the lids and lubricate.</li>
<li><strong>White spots near the edge with a clear gap:</strong> <a href="marginal-keratitis-phlycten-thygeson-slk.html">marginal keratitis</a>.</li>
<li><strong>Nodule with a leash of vessels:</strong> phlycten. Ask about tuberculosis.</li>
<li><strong>Vessels and thinning below, in rosacea:</strong> can perforate. Needs tablets and a cornea opinion.</li>
<li><strong>Children with light sensitivity and repeated red eye:</strong> <a href="blepharokeratoconjunctivitis-protocol.html">blepharokeratoconjunctivitis</a>. It is often labelled allergy for years.</li>
</ul>''' + '<div class="dr-flag"><p><strong>Biopsy or refer: it may not be blepharitis</strong></p><ul><li>One side only, or one lid only, and not better after treatment.</li><li>Lashes lost in one area, with a thick or yellow lid edge.</li><li>A chalazion that returns in the same place.</li><li>An ulcer that does not heal.</li><li>Scarring of the lining under the lid.</li></ul><p style="margin-top:8px">Sebaceous carcinoma spreads along the surface and can look just like this. See <a href="eyelid-tumours.html">eyelid tumours</a>.</p></div>'
 + H2('bl-surgery', 'Before cataract surgery') + '<p>Treat active blepharitis first, for 2 to 4 weeks if you can. The lid edge is the usual source of the bacteria in endophthalmitis, and a poor tear film spoils the keratometry. On the day, drape the lashes out of the field and use povidone-iodine. Lid cleaning does not replace either.</p>'
 + H2('bl-talk', 'What to say to the patient') + '''
<ul>
<li>"The oil glands in your eyelids are blocked. Without oil, your tears dry up too fast."</li>
<li>"This is like dandruff. We control it. If you stop everything, it comes back."</li>
<li>"Do it properly for ten minutes a day for a month. After that, a few times a week may be enough."</li>
<li>"It is not from dirt, and you did not catch it from anyone."</li>
</ul>''' + H2('bl-write', 'Write it like this') + write('Clinic note', 'Both eyes burning on waking, 8 months, two chalazia last year. Cheeks flush with hot tea. No new drops. Upper and lower lid edges: fine vessels, capped openings, foam; no sleeves, no lash loss, no ulcer. Pressing: score 3 oil, 2 of 8 open, both lower lids. Break-up 4 s. Dots on the lower third of both corneas, no infiltrate. MGD with probable rosacea. Plan: heated mask 10 minutes and massage twice a day (shown), lid wipes at night, lipid drops four times a day, doxycycline 100 mg once a day for 4 weeks (not pregnant, cautions given). Skin opinion. Review 6 weeks: count open glands again.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Writing "lids normal" without pressing.</li><li>Giving steroid and antibiotic drops on repeat for a lid problem.</li><li>Saying "hot fomentation" without showing how.</li><li>Missing Demodex because the patient was not asked to look down.</li><li>Treating one-sided disease for a year without a biopsy.</li></ul></div>',
 quiz=q(('Clear sleeves round the base of the upper lashes, seen when the patient looks down, mean:', ['Seborrhoea', 'Demodex', 'Head lice eggs', 'Trachoma'], 1, 'These are collarettes, also called cylindrical dandruff.'),
  ('The test that shows meibomian gland dysfunction is:', ['Schirmer test', 'Pressing the lower lid and watching the openings', 'Rose Bengal', 'Lash culture'], 1, 'Record the quality of the oil and how many openings give any.'),
  ('Burning that is worst on waking points to:', ['Low tear volume', 'Blepharitis', 'Presbyopia', 'Glaucoma'], 1, 'Low volume is usually worse as the day goes on.'),
  ('One lid has a thick yellow edge with lost lashes and has not improved in 4 months. Next step:', ['Stronger steroid', 'Another month of doxycycline', 'Biopsy', 'Lid scrubs three times a day'], 2, 'Sebaceous carcinoma copies chronic blepharitis.'),
  ('Doxycycline should not be given to:', ['A 60-year-old with rosacea', 'A pregnant woman', 'A man with dandruff', 'Someone allergic to penicillin'], 1, 'Tetracyclines are avoided in pregnancy, breast-feeding and young children.')),
 cards=[('Anterior against posterior blepharitis', ['Lash bases: crusts, flakes, sleeves', 'Oil glands: capped openings, thick oil']), ('How to look for Demodex', ['Patient looks down; look at the upper lash bases']), ('MGD treatment in order', ['Heat, massage, clean, lubricate', 'Then lid ointment, tablets']), ('Azithromycin course for MGD', ['500 mg on day 1, then 250 mg a day for 4 days']), ('One-sided blepharitis with lash loss', ['Sebaceous carcinoma until biopsy says no'])],
 sources=[C('10.1016/j.ophtha.2023.12.036'),
  C('10.1136/bjophthalmol-2014-305410'),
  C('10.1159/000491549')],
 rel=[('demodex-blepharitis.html', 'Demodex blepharitis'), ('dry-eye-diagnosis-management-residents.html', 'Dry eye for residents'), ('chalazion-protocol.html', 'Chalazion protocol'), ('blepharokeratoconjunctivitis-protocol.html', 'Blepharokeratoconjunctivitis in children'), ('marginal-keratitis-phlycten-thygeson-slk.html', 'Marginal keratitis and other small corneal inflammations'), ('eyelid-tumours.html', 'Eyelid tumours')],
 cta=('our Eye Department', 'eyedepartment.html')))

# ================================================================= CONJUNCTIVITIS
PAGES_A.append(dict(file='conjunctivitis-bacterial-viral-chlamydial-allergic.html',
 title='Conjunctivitis: Bacterial, Viral, Chlamydial or Allergic? Signs and Treatment (with Quiz)', short='Conjunctivitis',
 desc='Conjunctivitis for ophthalmology residents: follicles against papillae, six signs with labelled drawings, a comparison table of causes, when to culture, who needs an antibiotic, gonococcal and chlamydial treatment, red flags, a model note and a quiz.',
 hub=('Cornea & Refractive', 'cornea.html'), aud='POT', subs=['C'], use=['K', 'Q'],
 key=['<strong>First prove it is conjunctivitis:</strong> normal vision after a blink, normal pupil, clear cornea, no deep pain. If one fails, it is something else.',
  '<strong>Turn the lid.</strong> Follicles (pale, vessels round them) suggest a virus, chlamydia or drops. Papillae (red, vessel in the centre) suggest allergy, bacteria or lens wear.',
  '<strong>Most cases are viral</strong> and need no antibiotic. Mild bacterial cases also settle without one.',
  '<strong>Pus that returns within minutes of wiping is gonococcus:</strong> same-day injection, because it can perforate a cornea.',
  '<strong>Follicles for more than three or four weeks:</strong> chlamydia, molluscum or a drop the patient is using.'],
 body='''
<p class="lead">Every doctor treats conjunctivitis, and that is why the dangerous red eyes are missed. This page gives you a way to prove that it is conjunctivitis, name the cause from the lining of the lid, and know the few cases that cannot wait. For the whole red eye list, see <a href="redeye.html">red eye: differential diagnosis</a>.</p>
''' + H2('cj-prove', 'Step 1: is it conjunctivitis at all?') + table(['Check', 'Conjunctivitis', 'If not, think of'], [
 ['Vision after a blink or pinhole', 'Normal or nearly so', 'Cornea, uveitis, angle closure'], ['Pain', 'Gritty, itchy, burning', 'Deep ache: scleritis, uveitis, angle closure'], ['Light hurts', 'Little, unless the cornea is involved', 'Keratitis, uveitis'],
 ['Redness', 'Most in the fornix, fades towards the cornea', 'Ring round the cornea: uveitis or keratitis'], ['Pupil', 'Equal and brisk', 'Mid-dilated: angle closure; small: uveitis'], ['Cornea with fluorescein', 'Clear, or fine dots', 'Ulcer, dendrite, abrasion'],
 ['Contact lens', 'No', 'Any red eye in a lens wearer is keratitis until you have looked']])
 + H2('cj-signs', 'Step 2: six signs that name the cause') + fig('conjunctivitis-six-signs', 'Six drawings: follicles, papillae, cobblestones under the upper lid, copious pus, a pseudomembrane and subepithelial infiltrates in the cornea', 'Turn the upper lid and pull down the lower one in every red eye. It takes ten seconds and decides the treatment.')
 + '<p><strong>How to tell a follicle from a papilla:</strong> look at the vessel. In a follicle it runs over and round a pale bump, like water round a stone. In a papilla it comes up through the middle, like a stalk. A few small follicles in the lower fornix are normal in children.</p>'
 + H2('cj-table', 'Step 3: compare the causes') + table(['', 'Viral', 'Bacterial', 'Chlamydial (adult)', 'Allergic'], [
 ['Discharge', 'Watery', 'Yellow, lids glued on waking', 'Stringy, scanty', 'Watery or ropy'], ['Main complaint', 'Watering, burning', 'Stickiness', 'Mild, for weeks', 'Itch'], ['Lid lining', 'Follicles', 'Papillae', 'Large follicles, lower lid', 'Papillae'],
 ['Eyes', 'One, then the other in days', 'One or both', 'Often one', 'Both'], ['Node in front of the ear', 'Common', 'Rare, except gonococcus', 'Common', 'No'], ['Ask about', 'Cold, sick contact, clinic visit', 'Child at school, blocked tear duct', 'New partner, urine or genital symptoms', 'Season, asthma, eczema'],
 ['Course', '1 to 3 weeks', '1 week', 'Months if missed', 'Comes and goes']])
 + '<p>No single sign is certain. In a review of the evidence, glued lids, no itch and no past conjunctivitis together were the best pointers to bacteria.</p>'
 + H2('cj-treat', 'Step 4: treat the cause') + H3('cj-viral', 'Viral') + '''
<ul>
<li>Cold compresses and lubricants. No antibiotic unless you truly suspect bacteria.</li>
<li><strong>It spreads for about 10 to 14 days from the start.</strong> Separate towel and pillow, hand washing, time off work or school while the eye waters.</li>
<li><strong>Clean the clinic too:</strong> the slit lamp, the tonometer tip, the door handle and your hands. Eye clinics start outbreaks.</li>
<li><strong>A membrane:</strong> peel it with a cotton bud under anaesthetic drops, and see the patient again in a few days.</li>
<li><strong>Steroid drops</strong> only for membranes or infiltrates that lower vision, with regular review and pressure checks. They bring relief, but can prolong shedding of the virus, and infiltrates often return when they stop. Exclude herpes first.</li>
</ul>
<p>More on this in <a href="adenoviral-conjunctivitis-ekc.html">adenoviral conjunctivitis and EKC</a>. Ganciclovir gel and povidone-iodine drops have been tried; the evidence is not strong enough to make either routine.</p>''' + H3('cj-bact', 'Bacterial') + '''
<ul>
<li>Mild cases clear on their own in about a week. A topical antibiotic shortens this a little and lets a child return to school sooner.</li>
<li>No antibiotic has been shown to be better than another. Choose a cheap one such as chloramphenicol or azithromycin, for 5 to 7 days. Keep fluoroquinolones for lens wearers and severe cases.</li>
<li><strong>Not better in 3 to 5 days:</strong> stop, look again, take a swab.</li>
<li><strong>Repeated on one side:</strong> press over the tear sac. See <a href="dacryocystitis-canaliculitis-adults.html">dacryocystitis and canaliculitis</a>.</li>
</ul>''' + H3('cj-gono', 'Gonococcal: an emergency') + '''
<ul>
<li>Hours to days, swollen lids, thick pus that refills, tender node.</li>
<li><strong>Look for a corneal ulcer, above all under the upper lid.</strong> It can perforate within days.</li>
<li>Gram stain and culture before treatment, but do not wait for the result.</li>
<li><strong>Adult without corneal involvement:</strong> ceftriaxone 1 g into the muscle once, with azithromycin 1 g by mouth once (doxycycline 100 mg twice a day for 7 days if azithromycin is not possible). Wash the eye with saline often.</li>
<li><strong>Corneal involvement:</strong> admit, and plan intravenous ceftriaxone with the infection team.</li>
<li>Do not use a fluoroquinolone: resistance is common. Test and treat partners.</li>
</ul>''' + H3('cj-chlam', 'Chlamydial') + '<p>Send a swab for a nucleic acid test. Give tablets, not only drops: azithromycin 1 g once, or doxycycline 100 mg twice a day for 7 days if not pregnant. Partners need treatment, and the patient needs a check for other infections. Follicles with scarring under the <em>upper</em> lid mean <a href="trachoma.html">trachoma</a>.</p>'
 + H3('cj-all', 'Allergic') + '<p>Cold compress, avoid rubbing, and a drop that both blocks histamine and steadies mast cells, such as olopatadine, twice a day. Cobblestones or a shield ulcer mean vernal disease: go to <a href="allergic-conjunctivitis-vkc.html">allergic conjunctivitis and VKC</a>.</p>'
 + H2('cj-long', 'Red for more than four weeks') + table(['Clue', 'Cause', 'Do'], [
 ['Follicles, lower lid', 'Chlamydia', 'Swab, tablets'], ['Pearly lump with a dimple on the lid edge', 'Molluscum', 'Remove it: the conjunctivitis then clears'], ['Many drops, worse with each new one', 'Drop toxicity', 'Stop all that you can for two weeks'], ['Pus on pressing the punctum', 'Canaliculitis', 'Open and clear it'],
 ['Red on top only', 'Superior limbic keratoconjunctivitis', 'Stain; check the thyroid'], ['Loose upper lids, snores', 'Floppy eyelid', 'Ask about sleep apnoea'], ['Shrinking fornix, bands', '<a href="cicatrising-conjunctivitis-neurotrophic-keratopathy.html">Pemphigoid</a>', 'Biopsy; urgent cornea opinion'], ['One eye, thick lid', 'Sebaceous carcinoma', 'Biopsy']])
 + H2('cj-culture', 'When to take a swab') + '<p>You do not need one in ordinary cases. Take one in a newborn, in very purulent disease, in weak immunity, when it keeps returning, and when it does not respond. In a baby under a month old, follow the <a href="ophthalmia-neonatorum-protocol.html">newborn conjunctivitis protocol</a> the same day.</p>'
 + '<div class="dr-flag"><p><strong>Not simple conjunctivitis: see today</strong></p><ul><li>Vision down, or light hurts.</li><li>Contact lens wearer.</li><li>Pus that returns within minutes.</li><li>A baby in the first month.</li><li>Recent eye surgery or injury.</li><li>Blisters on the lid or forehead.</li></ul></div>'
 + H2('cj-write', 'Write it like this') + write('Viral', 'Right eye 4 days, left since yesterday. Watering, no itch. Colleague had the same. No lens wear. VA 6/6 both. Pupils normal. Right: follicles lower lid, small haemorrhages, no membrane. Cornea: a few dots, no infiltrate, no dendrite. Tender node right. Viral conjunctivitis, probable adenovirus. Lubricants, cold compress. No antibiotic. Off work 10 days, own towel, hand washing. Return if light hurts, vision falls or pain starts.')
 + write('Gonococcal', 'Left eye 24 hours. Pus refills in 2 minutes, lids tense, node tender. VA 6/12. Cornea clear, checked under the upper lid. Gram stain and culture sent. Ceftriaxone 1 g IM and azithromycin 1 g given at 11:20. Saline washing hourly. See again tomorrow. Partner to attend.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Not staining the cornea.</li><li>Not turning the lid.</li><li>Giving an antibiotic and steroid mixture for "red eye".</li><li>Forgetting to ask about contact lenses.</li><li>Touching the next patient with the same tonometer tip.</li></ul></div>',
 quiz=q(('Pale bumps on the lower lid lining with vessels running round them are:', ['Papillae', 'Follicles', 'Concretions', 'Cobblestones'], 1, 'Follicles: viral, chlamydial or drop toxicity.'),
  ('Pus refills minutes after wiping in a 24-year-old. The treatment is:', ['Moxifloxacin drops only', 'Review in a week', 'Ceftriaxone injection plus azithromycin the same day', 'Steroid drops'], 2, 'Hyperacute conjunctivitis is gonococcal until proved otherwise.'),
  ('How long should a patient with adenoviral conjunctivitis be treated as contagious?', ['1 day', '3 days', 'About 10 to 14 days from the start', '6 weeks'], 2, 'Longer than most patients expect.'),
  ('Follicles in one eye for 7 weeks, new partner, scanty stringy discharge. Best test:', ['Nucleic acid swab for chlamydia', 'Schirmer test', 'Skin prick test', 'B-scan'], 0, 'Treatment is by tablet, for the partner as well.'),
  ('Which finding means that this is NOT simple conjunctivitis?', ['Watering', 'Lids stuck in the morning', 'Mid-dilated pupil', 'Itching'], 2, 'Measure the pressure: angle closure.'),
  ('Glare and blur two weeks after viral conjunctivitis, with round grey spots under the epithelium. The spots are mostly:', ['Bacteria', 'Immune infiltrates', 'Fungus', 'Scars from drops'], 1, 'Mild cases are watched. Steroids work, but relapse on stopping is common.')),
 cards=[('Follicle against papilla', ['Vessels round a pale bump', 'Vessel up through a red bump']), ('Follicular conjunctivitis: four causes', ['Virus, chlamydia, drop toxicity, molluscum']), ('Gonococcal conjunctivitis, adult', ['Ceftriaxone 1 g IM once plus azithromycin 1 g by mouth', 'Check the cornea under the upper lid']), ('When to swab', ['Newborn, very purulent, weak immunity, recurrent, no response']), ('Four checks before calling it conjunctivitis', ['Vision, pupil, cornea with stain, no deep pain'])],
 sources=[C('10.1016/j.ophtha.2023.12.037'),
  C('10.1001/jama.2013.280318'),
  C('10.2147/OPTH.S191275'),
  'MSD Manual, Professional Edition. Acute bacterial conjunctivitis (gonococcal dosing)'],
 rel=[('redeye.html', 'Red eye: differential diagnosis'), ('acute-red-eye-triage-protocol.html', 'Acute red eye triage'), ('adenoviral-conjunctivitis-ekc.html', 'Adenoviral conjunctivitis and EKC'), ('allergic-conjunctivitis-vkc.html', 'Allergic conjunctivitis and VKC'), ('ophthalmia-neonatorum-protocol.html', 'Conjunctivitis in the newborn'), ('trachoma.html', 'Trachoma')],
 cta=('our Eye Department', 'eyedepartment.html')))

# ================================================================= SMALL CORNEAL INFLAMMATIONS
PAGES_A.append(dict(file='marginal-keratitis-phlycten-thygeson-slk.html',
 title='Marginal Keratitis, Phlycten, Thygeson, SLK, Filaments and Interstitial Keratitis (with Quiz)', short='Marginal and Superficial Keratitis',
 desc='The small corneal inflammations residents confuse with ulcers: marginal keratitis, phlyctenular disease, Thygeson, superior limbic and filamentary keratitis, interstitial keratitis, and how to tell them from infection and peripheral ulcerative keratitis, with drawings, tables, a model note and a quiz.',
 hub=('Cornea & Refractive', 'cornea.html'), aud='PO', subs=['C'], use=['K', 'Q'],
 key=['<strong>Two questions sort most white spots:</strong> is there a clear gap to the limbus, and does the surface over the spot stain?',
  '<strong>Marginal keratitis:</strong> gap present, surface whole or a defect smaller than the spot, blepharitis on the lid. A weak steroid and lid care.',
  '<strong>Peripheral ulcerative keratitis:</strong> no gap, thinning, pain. Look for vasculitis the same day.',
  '<strong>Phlycten:</strong> nodule with a leash of vessels. In India, ask about and test for tuberculosis.',
  '<strong>When unsure, treat as infection first.</strong> Scrape, give antibiotics, and add steroid later.'],
 body='''
<p class="lead">These six conditions fill the space between "dry eye" and "corneal ulcer". They are common, they look alarming, and the treatment for most of them is the opposite of the treatment for an ulcer. The safe habit is to rule out infection first, then give the steroid.</p>
''' + H2('mk-pictures', 'Six pictures') + fig('superficial-immune-keratitis', 'Six drawings: marginal keratitis with a clear gap, phlycten with a leash of vessels, Thygeson dots in a white eye, superior limbic keratoconjunctivitis, old interstitial keratitis with ghost vessels, and peripheral ulcerative keratitis', 'The last picture is the one you must not miss: no gap, and the cornea is melting.')
 + H2('mk-infect', 'Is it infection? Ask this first') + table(['', 'Marginal, immune', 'Microbial ulcer', 'Peripheral ulcerative keratitis'], [
 ['Place', '1 to 2 mm inside the limbus, where the lids cross: 2, 4, 8 and 10 o’clock', 'Anywhere, often central', 'Touching the limbus, crescent'], ['Epithelial defect', 'None, or smaller than the white area', 'As large as the white area, or larger', 'Large, with an undermined edge'], ['Pain', 'Mild', 'Moderate to severe', 'Often severe'],
 ['Chamber', 'Quiet', 'Cells, sometimes hypopyon', 'Variable; scleritis nearby'], ['Thinning', 'No', 'Late', 'Yes'], ['Number', 'Often several', 'Usually one', 'One long crescent'], ['Lids', 'Blepharitis', 'Any; contact lens', 'Any; joints, chest, kidneys']])
 + '<div class="dr-flag"><p><strong>Scrape before steroid if any of these is present</strong></p><ul><li>Contact lens wear.</li><li>An epithelial defect as large as the infiltrate.</li><li>Cells in the chamber, or more than mild pain.</li><li>Central place, or larger than about 2 mm.</li><li>Injury with plant matter, or weak immunity.</li></ul><p style="margin-top:8px">See <a href="microbialkeratitis.html">corneal abrasion and ulcer</a>.</p></div>'
 + H2('mk-each', 'One by one') + H3('mk-marginal', 'Marginal keratitis') + '''
<ul>
<li><strong>Cause:</strong> a reaction to staphylococcal products from the lid edge. The spot itself is sterile.</li>
<li><strong>Treat:</strong> a mild steroid such as fluorometholone or loteprednol four times a day, tapered over 1 to 2 weeks, plus an antibiotic drop if any surface is broken. Then treat the <a href="blepharitis-meibomian-gland-dysfunction.html">blepharitis</a>, or it returns.</li>
<li><strong>See again in 2 to 3 days.</strong> A marginal spot is better by then. If it is worse, it was an infection: stop the steroid and scrape.</li>
</ul>''' + H3('mk-phly', 'Phlyctenular disease') + '''
<ul>
<li><strong>Who:</strong> children and young adults, more often girls. Watering and marked dislike of light if the cornea is involved.</li>
<li><strong>Look:</strong> a pinkish-white nodule at the limbus that ulcerates and heals. It may march towards the centre with vessels behind it, leaving a wedge-shaped scar with its base at the limbus.</li>
<li><strong>Cause:</strong> a delayed reaction to staphylococcus or to tuberculosis. Worms and other infections are less common triggers.</li>
<li><strong>Do:</strong> ask about cough, fever, weight and contacts; chest X-ray and a skin or blood test for tuberculosis. Treat the lids.</li>
<li><strong>Drops:</strong> a topical steroid works within days. Taper; use ciclosporin if it keeps returning.</li>
</ul>''' + H3('mk-thyg', 'Thygeson superficial punctate keratitis') + '''
<ul>
<li><strong>Clue:</strong> the patient has plenty of symptoms, both corneas have grey crumb-like dots in the epithelium, and the eyes are white.</li>
<li>The dots are slightly raised, stain little, and come and go for years. Sensation is normal, unlike herpes.</li>
<li><strong>Treat:</strong> lubricants first; a low-dose weak steroid for flares; ciclosporin or tacrolimus to avoid long steroid use. It does not scar.</li>
</ul>''' + H3('mk-slk', 'Superior limbic keratoconjunctivitis') + '''
<ul>
<li><strong>You will miss it unless you lift the lid.</strong> Ask the patient to look down: the upper bulbar conjunctiva is red, loose and stains with lissamine green or rose Bengal. Filaments often hang from the upper cornea.</li>
<li>Middle-aged women, often with thyroid disease: check TSH and look for <a href="thyroid-eye-disease.html">thyroid eye disease</a>.</li>
<li><strong>Treat:</strong> lubricants, a short steroid course, ciclosporin or tacrolimus, a large bandage lens, plugs. Surgery on the loose conjunctiva is for those who do not settle.</li>
</ul>''' + H3('mk-fil', 'Filamentary keratitis') + '''
<ul>
<li>Strings of mucus and epithelium stuck to the cornea. Every blink pulls them, so it feels like a foreign body.</li>
<li><strong>Read the place:</strong> on top, superior limbic disease or a drooping lid; between the lids, dry eye; all over, after surgery, patching or in coma.</li>
<li><strong>Treat:</strong> remove them with fine forceps under anaesthetic drops, then preservative-free lubricants, acetylcysteine 5 to 10% drops, and a bandage lens in stubborn cases. Treat the cause.</li>
</ul>''' + H3('mk-ik', 'Interstitial keratitis') + '''
<ul>
<li>Inflammation in the stroma with a whole surface. Active: haze and red vessels, sometimes a "salmon patch". Old: grey scar and empty ghost vessels.</li>
<li><strong>Causes:</strong> herpes simplex and zoster, syphilis, tuberculosis, leprosy, Epstein–Barr virus.</li>
<li><strong>Cogan syndrome:</strong> interstitial keratitis with hearing loss, ringing or giddiness. Send to ENT and rheumatology that day: the hearing can be lost for good.</li>
<li><strong>Tests:</strong> syphilis serology in every case, tuberculosis tests, and a hearing test if there is any ear complaint.</li>
<li><strong>Treat:</strong> topical steroid with cover for the cause, for example an antiviral in herpes. See <a href="granulomatous-uveitis-tb-sarcoid-syphilis.html">TB, sarcoid and syphilis</a>.</li>
</ul>''' + H2('mk-puk', 'The one not to miss: peripheral ulcerative keratitis') + '<p>A crescent of melting cornea at the limbus can be the first sign of rheumatoid vasculitis or granulomatosis with polyangiitis, both of which threaten life. Topical steroid alone can speed the melt. Admit or refer the same day: ANCA, rheumatoid factor, anti-CCP, urine for blood and protein, creatinine, chest imaging. See <a href="mooren-ulcer-peripheral-ulcerative-keratitis.html">Mooren ulcer and peripheral ulcerative keratitis</a>.</p>'
 + H2('mk-write', 'Write it like this') + write('Marginal keratitis', 'Left eye sore 2 days. No lens wear, no injury. VA 6/9. Two grey-white infiltrates at 4 and 8 o’clock, each 1 mm, clear gap of 1 mm to the limbus. No epithelial defect. No thinning. Chamber quiet. Hard crusts on both lower lids. Marginal keratitis from staphylococcal blepharitis. Fluorometholone four times a day, lid cleaning, azithromycin ointment to the lid edge at night. Review in 3 days: if larger or staining, stop steroid and scrape.')
 + write('Phlycten', 'Girl, 9. Right eye watering, light hurts, 5 days. Nodule 1.5 mm at 3 o’clock on the limbus with a leash of vessels, small stain on top. Third episode. Grandfather treated for TB last year. Phlyctenular keratoconjunctivitis. Chest X-ray and TB test requested, paediatric referral. Steroid drops with antibiotic cover, taper over 2 weeks. Pressure at each visit.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Calling every peripheral spot an ulcer, and every ulcer in a lens wearer marginal.</li><li>Not lifting the upper lid.</li><li>Giving a child steroid drops for phlycten again and again, without a TB test.</li><li>Not asking about hearing in interstitial keratitis.</li><li>Not checking whether there is a clear gap.</li></ul></div>',
 quiz=q(('Two small infiltrates at 4 and 8 o’clock, clear gap to the limbus, no staining, crusted lids. Most likely:', ['Fungal ulcer', 'Marginal keratitis', 'Peripheral ulcerative keratitis', 'Herpes simplex'], 1, 'Gap, whole surface and blepharitis.'),
  ('A crescent of thinning that touches the limbus in a woman with swollen hand joints. The next step:', ['Topical steroid and review in 2 weeks', 'Same-day work-up for vasculitis', 'Lid cleaning', 'Bandage lens and discharge'], 1, 'Peripheral ulcerative keratitis can be the first sign of life-threatening vasculitis.'),
  ('Marked symptoms, grey dots in both corneas, white eyes, years of coming and going:', ['Thygeson keratitis', 'Acanthamoeba', 'Adenovirus', 'Trachoma'], 0, 'White eyes with raised epithelial dots.'),
  ('Superior limbic keratoconjunctivitis should make you test:', ['Blood sugar', 'Thyroid function', 'Rheumatoid factor', 'Liver function'], 1, 'The link with thyroid disease is strong.'),
  ('Interstitial keratitis with new ringing in the ears. This is:', ['Unrelated', 'Cogan syndrome until proved otherwise', 'A drop side effect', 'Migraine'], 1, 'Urgent referral: early steroid tablets may save the hearing.'),
  ('Three days after a mild steroid, a "marginal" infiltrate is larger and now stains. Do this:', ['Double the steroid', 'Stop steroid, scrape, start antibiotics', 'Wait another week', 'Add ciclosporin'], 1, 'It behaves like infection, so treat it as infection.')),
 cards=[('Marginal keratitis: place', ['2, 4, 8 and 10 o’clock, with a clear gap to the limbus']), ('Phlycten: two causes to look for', ['Staphylococcal lids', 'Tuberculosis']), ('Thygeson', ['Crumb-like epithelial dots, both eyes, white eyes']), ('SLK', ['Lift the lid, stain, check TSH']), ('Ghost vessels', ['Old interstitial keratitis: syphilis serology']), ('Interstitial keratitis and hearing loss', ['Cogan syndrome'])],
 sources=[C('10.5501/wjv.v15.i1.117124'),
  C('10.1097/ICL.0000000000000891'),
  C('10.1016/j.jtos.2024.06.001'),
  C('10.1016/j.jtos.2023.03.004'),
  'American Academy of Ophthalmology. EyeWiki: Marginal keratitis'],
 rel=[('microbialkeratitis.html', 'Corneal abrasion and ulcer'), ('mooren-ulcer-peripheral-ulcerative-keratitis.html', 'Mooren ulcer and PUK'), ('blepharitis-meibomian-gland-dysfunction.html', 'Blepharitis and MGD'), ('dendrites.html', 'Dendrites and pseudodendrites'), ('contact-lens-keratitis.html', 'Contact lens keratitis'), ('eye-steroids-infection-regimens.html', 'Eye steroids and infection regimens')],
 cta=('our Eye Department', 'eyedepartment.html')))

# ================================================================= PVD
PAGES_A.append(dict(file='posterior-vitreous-detachment-lattice-peripheral-retina.html',
 title='Posterior Vitreous Detachment, Lattice and Peripheral Retinal Breaks: What to Treat (with Quiz)', short='PVD, Lattice and Breaks',
 desc='Flashes and floaters for ophthalmology residents: posterior vitreous detachment in four drawings, six peripheral retinal lesions, which breaks need laser and which to watch, risk figures from large studies, when to review, what to tell the patient, a model note and a quiz.',
 hub=('Retina', 'retina.html'), aud='PO', subs=['R'], use=['K', 'Q'],
 key=['<strong>New flashes or floaters mean a dilated examination with depression, the same day or the next.</strong>',
  '<strong>About one in six</strong> had a retinal break at the first visit in a study of 7,999 eyes with acute PVD.',
  '<strong>Pigment in the front vitreous or a vitreous haemorrhage</strong> means a tear is there until you have found it or ruled it out.',
  '<strong>Treat the horseshoe tear with symptoms at once.</strong> Without treatment at least half go on to detach.',
  '<strong>Leave alone</strong> most atrophic holes, lattice without symptoms, paving-stone patches and white without pressure. Warn, do not laser.'],
 body='''
<p class="lead">The gel comes away from the retina in most people with age. Usually nothing follows. Sometimes it takes a piece of retina with it, and you have a few days to find it. This page covers the patient with flashes and floaters, and the spots in the far periphery that you will see for years without knowing which ones matter.</p>
''' + H2('pv-how', 'How the gel comes away') + fig('pvd-four-steps', 'Four drawings: vitreous gel attached, gel pulling on the retina where it is stuck, complete detachment with a Weiss ring, and brown pigment in the front vitreous', 'A Weiss ring shows that the gel has left the disc. It does not show that the retina is whole.')
 + '<p>The gel shrinks and turns to liquid from the forties onward. It lets go of the macula first and the disc later. It stays stuck at the vitreous base, along vessels, and at the edges of lattice. That is where tears form. It happens earlier with myopia, injury, uveitis and cataract surgery.</p>'
 + H2('pv-ask', 'Ask') + '''
<ul>
<li><strong>Flashes:</strong> brief arcs at the side, seen in the dark, on moving the eye. A zigzag that spreads for 20 minutes and then clears, in both eyes, is migraine.</li>
<li><strong>Floaters:</strong> one large ring or cobweb is the usual PVD. A sudden shower of black dots is blood.</li>
<li><strong>A curtain or shadow</strong> that stays: detachment.</li>
<li><strong>Risk:</strong> myopia, detachment in the other eye or in the family, cataract surgery, YAG laser, injury.</li>
</ul>''' + H2('pv-exam', 'Examine: a fixed order') + '''
<ol>
<li><strong>Vision and pupils</strong> before you dilate.</li>
<li><strong>Front vitreous</strong> with a narrow bright beam behind the lens. Ask the patient to look up, down and ahead. Brown dust is Shafer sign, also called "tobacco dust".</li>
<li><strong>Pressure:</strong> low in detachment.</li>
<li><strong>Weiss ring,</strong> disc and macula.</li>
<li><strong>Indirect ophthalmoscope with depression, all round, both eyes.</strong> Revise the method in <a href="indirect-ophthalmoscopy-scleral-depression.html">indirect ophthalmoscopy and depression</a>. A wide-field photograph does not replace it.</li>
<li><strong>Blood hides the view?</strong> <a href="bscan-ultrasound-patterns.html">B-scan</a> now, and again within days.</li>
</ol>''' + H2('pv-risk', 'How likely is a tear?') + table(['Finding', 'Figure', 'Source'], [
 ['Acute PVD, break at the first visit', '16.0%', '7,999 eyes, Uhr 2020'], ['Acute PVD, detachment at the first visit', '6.2%', 'Same'], ['First visit clear, break found later', '2.6%; nearly half of these after 6 weeks', 'Same'], ['First visit clear, detachment later', '1.0%', 'Same'],
 ['Vitreous haemorrhage at the first visit', '42% had a break', 'Patel 2023'], ['Flashes or floaters in general', '14% had a tear', 'Hollands 2009, review']])
 + '<p>In the largest study, a haemorrhage raised the chance of a later break by about two and a half times. Lattice also raises it.</p>'
 + H2('pv-lesions', 'Six things in the periphery') + fig('peripheral-retina-six-lesions', 'Six drawings of the peripheral retina: lattice, horseshoe tear, operculated hole, round holes in lattice, paving-stone degeneration and white without pressure', 'Ask one thing of each: is the gel still pulling on it?')
 + H2('pv-treat', 'Treat or watch?') + '<p>Based on the American Academy of Ophthalmology guideline. Good trials do not exist: a Cochrane review found none for lattice and breaks without symptoms. These rules rest on case series.</p>' + table(['Lesion', 'New symptoms', 'No symptoms'], [
 ['Horseshoe tear', '<strong>Treat promptly</strong>', 'Usually watch; treat if other risks. About 5% detach'], ['Dialysis', '<strong>Treat promptly</strong>', 'Usually treat'], ['Operculated hole', 'Watch, unless a vessel or gel still pulls on it', 'Watch'],
 ['Atrophic round hole', 'Watch', 'Watch'], ['Lattice, no hole', 'Watch', 'Watch'], ['Lattice with holes', 'Watch, treat in special cases', 'Watch'], ['Paving-stone, white without pressure, snail-track without holes', 'Nothing', 'Nothing']])
 + '''<p><strong>Reasons to lower the threshold:</strong> detachment in the other eye, high myopia, a strong family history or Stickler syndrome, a patient who cannot come back, and cataract surgery soon.</p>
<p><strong>Lattice is common:</strong> 6 to 10% of people have it. In a long follow-up of 423 eyes with lattice, only three went on to a clinical detachment from it. Laser to every patch has not been shown to prevent detachment.</p>'''
 + H3('pv-laser', 'If you treat') + '<p>Surround the break with three rows of laser that touch each other, in flat retina, and carry it to the ora if you cannot get in front of the tear. Use cryotherapy if blood or a cataract blocks the laser. The scar needs about 2 to 3 weeks to hold. Laser lowers the risk of detachment from a symptomatic tear to under 5%. Practise in the <a href="retinal-laser-prp-barrage-simulator.html">retinal laser simulator</a>.</p>'
 + H2('pv-follow', 'When to see the patient again') + table(['Situation', 'Review'], [
 ['Acute PVD, no break, no blood', 'About 4 to 6 weeks, or sooner if anything changes'], ['Acute PVD with blood or pigment but no break found', 'Within days to a week, repeat until you can see everything'], ['After laser', '1 to 2 weeks, 4 to 6 weeks, 3 to 6 months, then yearly'], ['Lattice, no symptoms', 'Yearly'], ['White without pressure, paving-stone', 'Routine']])
 + '<div class="dr-flag"><p><strong>Same-day surgical opinion</strong></p><ul><li>A curtain in the field, or fluid under the retina with the macula still on.</li><li>Vitreous haemorrhage with no fundus view and no diabetes.</li><li>A giant tear: more than 90 degrees. See <a href="giant-retinal-tear.html">giant retinal tear</a>.</li></ul></div>'
 + H2('pv-talk', 'What to say to the patient') + '''
<ul>
<li>"The jelly in your eye has come loose. This is normal ageing. I have checked, and there is no tear today."</li>
<li>"A tear can still form in the next few weeks. Come the same day if you see more floaters, more flashes, or a shadow from the side."</li>
<li>"Cover one eye, then the other, every morning for six weeks."</li>
<li>"The floater will not vanish, but your brain will learn to ignore it over some months."</li>
</ul>
<p>Give this in writing, and record that you did. You need not forbid work, reading or flights: there is no evidence that they cause tears. Contact sport is best avoided for the first few weeks.</p>'''
 + H2('pv-write', 'Write it like this') + write('No tear', 'Left eye, 3 days of flashes and one ring floater. Myopia −4. VA 6/6 both. No RAPD. No pigment in the front vitreous. Weiss ring left. 360 degree depression both eyes: lattice at 11 o’clock left, 2 disc diameters, no hole, no fluid. No break seen. Acute PVD left. Written warning given. Review 4 weeks with repeat depression, sooner if new symptoms.')
 + write('Tear', 'Right eye, shower of dots since yesterday. VA 6/9. Pigment 2+ in the front vitreous. Horseshoe tear at 10 o’clock near the equator, one disc diameter, small bridging vessel, no fluid. Consent taken. Three rows of laser all round today. Left eye: no break. Review 1 week, then 4 weeks.')
 + '<div class="dr-note"><p><strong>Where residents slip</strong></p><ul><li>Seeing a Weiss ring and stopping.</li><li>Not looking at the front vitreous before the periphery.</li><li>Skipping depression because "the wide-field photo is normal".</li><li>Lasering lattice because it is there.</li><li>Not examining the other eye.</li></ul></div>',
 quiz=q(('Acute PVD, no blood, no pigment, depression normal. The best plan is:', ['Discharge', 'Laser 360 degrees', 'Written warning and review in about 4 to 6 weeks', 'MRI'], 2, 'A small number form a break later, many of them after six weeks.'),
  ('Brown dust in the front vitreous, with flashes for two days, means:', ['Uveitis', 'A tear is likely: find it', 'A normal finding', 'Asteroid hyalosis'], 1, 'Shafer sign. Pigment has escaped through a break.'),
  ('A horseshoe tear with new symptoms and no fluid. Do this:', ['Review in a month', 'Laser or cryotherapy promptly', 'Vitrectomy', 'Steroid drops'], 1, 'At least half would detach without treatment.'),
  ('Lattice with two small round holes, found by chance in a myope of −3. Usual advice:', ['Laser today', 'Scleral buckle', 'Watch and warn', 'Never review'], 2, 'The risk is low and no trial shows that laser helps.'),
  ('Fresh vitreous haemorrhage in PVD: about what share had a break in a large series?', ['2%', '10%', '42%', '90%'], 2, 'So blood means look, scan and look again.'),
  ('Pale squares with choroidal vessels showing through, near the ora:', ['Paving-stone degeneration: harmless', 'Horseshoe tears', 'CMV retinitis', 'Schisis'], 0, 'No treatment and no special review.')),
 cards=[('Shafer sign', ['Brown pigment in the front vitreous', 'Suggests a retinal break']), ('Weiss ring', ['Gel has left the disc', 'Does not rule out a tear']), ('Break at first visit in acute PVD', ['About 16%']), ('Which break is treated at once?', ['Horseshoe tear or dialysis with symptoms']), ('How often is lattice found?', ['6 to 10% of people; most never detach']), ('Laser for a tear', ['Three touching rows all round, in flat retina'])],
 sources=[C('10.1016/j.ophtha.2024.12.023'),
  C('10.1016/j.ophtha.2019.10.020'),
  C('10.1016/j.oret.2022.11.009'),
  C('10.1016/j.oret.2022.10.012'),
  C('10.1001/jama.2009.1714'),
  C('10.1002/14651858.CD003170.pub4')],
 rel=[('flashes-floaters-retinal-detachment-protocol.html', 'Flashes and floaters protocol'), ('retinal-detachment-guide.html', 'Retinal detachment'), ('indirect-ophthalmoscopy-scleral-depression.html', 'Indirect ophthalmoscopy and depression'), ('giant-retinal-tear.html', 'Giant retinal tear'), ('vitreous-haemorrhage-causes-work-up.html', 'Vitreous haemorrhage work-up'), ('incidental-fundus-findings-guide.html', 'Incidental fundus findings')],
 cta=('Retina Treatment at Sadbhaav', 'retina-treatment.html')))
