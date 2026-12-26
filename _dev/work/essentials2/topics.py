# Order, tiles and pointers for the everyday topics (Part 3 of residency-essentials.html).
from lib import *
# file, short name, aim, sentence for the strip under the 60-second box
_T = [
 ('Front of the eye and lids', [
  ('blepharitis-meibomian-gland-dysfunction.html', 'Blepharitis and MGD', 'Six lid margins; how to press the glands'), ('conjunctivitis-bacterial-viral-chlamydial-allergic.html', 'Conjunctivitis', 'Follicle or papilla; which cannot wait'),
  ('marginal-keratitis-phlycten-thygeson-slk.html', 'Marginal and superficial keratitis', 'White spots that are not ulcers'), ('dendrites.html', 'Dendrites and look-alikes', 'Six stains, one test: sensation'), ('scleritis-episcleritis.html', 'Episcleritis and scleritis', 'Daylight, touch and phenylephrine'),
  ('minor-eye-injuries-clinic-guide.html', 'Minor eye injuries', 'Prove that it is minor, then treat'), ('eyelid-malpositions.html', 'Lids that turn in or out', 'From the test to the operation'), ('blepharoptosis.html', 'Drooping lid', 'Four measurements and the dangerous causes'),
  ('eyelid-tumours.html', 'Lid lumps', 'Benign or not; the Indian order'), ('dacryocystitis-canaliculitis-adults.html', 'Tear sac and canaliculus', 'Where the swelling is; reading the syringing'), ('orbital-cellulitis.html', 'Swollen lid: orbital or not?', 'Five-minute examination and ward chart'),
  ('corneal-graft-follow-up-suture-removal.html', 'Corneal graft follow-up', 'Loose sutures, tight sutures and rejection')]),
 ('Glaucoma and cataract clinic', [('gonioscopy-grading.html', 'Gonioscopy', 'Name every line; what you must not miss'), ('angleclosure.html', 'Angle closure', 'Six mechanisms and the first two hours'), ('trabeculectomy-aftercare-bleb-leak-suture-lysis.html', 'After trabeculectomy', 'Read the bleb; too low, too high'),
  ('post-operative-cataract-visits-day-1-week-1-month-1.html', 'After cataract surgery', 'Day 1, week 1 and month 1')]),
 ('Retina', [('posterior-vitreous-detachment-lattice-peripheral-retina.html', 'PVD, lattice and breaks', 'What to laser and what to leave'), ('retinal-vein-occlusion.html', 'Vein occlusion', 'Four pictures and the first visit'), ('rao.html', 'Artery occlusion', 'The first ten minutes'),
  ('hypertensive-retinopathy.html', 'Hypertensive retinopathy', 'What to do with each grade'), ('cscr.html', 'Central serous disease', 'Four tests, mimics and a plan by time'), ('macular-hole-staging.html', 'Macular hole', 'Six OCT pictures and the plan'), ('epiretinal-membrane.html', 'Epiretinal membrane', 'Four stages and who needs surgery'),
  ('ocular-ischaemic-syndrome.html', 'Ocular ischaemia', 'The carotid artery seen through the eye'), ('incidental-fundus-findings-guide.html', 'Found by chance in the fundus', 'Eight spots and streaks')]),
 ('Injuries', [('hyphema.html', 'Hyphaema', 'Grades, daily visits and later checks'), ('openglobe.html', 'Open globe', 'Types, zones and the first ten minutes'), ('orbitalfracture.html', 'Orbital fracture', 'The white eye that cannot wait')]),
 ('Children', [('esotropia-exotropia-types.html', 'Squint in a child: examine', 'Light reflex and eight steps'), ('childhood-squint-infantile-accommodative-intermittent.html', 'Squint in a child: treat', 'Three common types and their plans'), ('amblyopia.html', 'Amblyopia', 'Find the cause, then a plan by visit'),
  ('albinism-foveal-hypoplasia.html', 'Albinism', 'Iris glow, OCT grades and real help'), ('aniridia-anterior-segment-dysgenesis.html', 'Aniridia and odd pupils', 'Six look-alikes; the kidney question'), ('ectopia-lentis-marfan-homocystinuria.html', 'Displaced lens', 'Two tests before any anaesthetic'), ('persistent-fetal-vasculature.html', 'Persistent fetal vasculature', 'Not retinoblastoma: how to be sure')]),
 ('Nerves and brain', [('opticneuritis.html', 'Optic neuritis or something else', 'Six discs side by side'), ('idiopathic-intracranial-hypertension-eye-clinic.html', 'Intracranial hypertension', 'Grade the disc, protect the field'), ('cnpalsies.html', 'Third, fourth and sixth nerve palsies', 'Pictures, and who needs a scan'),
  ('gaze-palsies-ino-parinaud-skew.html', 'Gaze palsies and HINTS', 'INO, Parinaud, skew: name the site'), ('nystagmus.html', 'Nystagmus', 'Six traces and which test comes first')]),
]
FLAT = [x for _, g in _T for x in g]
TOPICS = []
for i, (f, n, a) in enumerate(FLAT):
    s = ''
    if i + 1 < len(FLAT): s = f'Next: <a href="{FLAT[i + 1][0]}">{FLAT[i + 1][1]}</a>.'
    else: s = 'This is the last one. Try the <a href="make-my-own-test.html">build-your-own test</a>.'
    TOPICS.append((f, n, a, s))
HUB_SECTION = H2('re-more', 'Part 3: everyday topics to read next') + '<p>These fill the clinic list between the big fourteen. Read them in any order, or look one up when the patient is in front of you. Each has drawings, a table to use in clinic, a model note and a short quiz.</p>\n' + ''.join(
    H3(f're-more-{k + 1}', g) + '<div class="dr-grid">' + ''.join(f'<a class="dr-tile" href="{f}"><strong>{n}</strong><span>{a}</span></a>' for f, n, a in rows) + '</div>\n' for k, (g, rows) in enumerate(_T))
# page, heading to stand before (None = under the 60-second box), text
POINTERS = [
 ('redeye.html', None, '<strong>Named the cause? Read on:</strong> <a href="conjunctivitis-bacterial-viral-chlamydial-allergic.html">conjunctivitis</a>, <a href="marginal-keratitis-phlycten-thygeson-slk.html">marginal and superficial keratitis</a>, <a href="blepharitis-meibomian-gland-dysfunction.html">blepharitis</a>, <a href="scleritis-episcleritis.html">episcleritis and scleritis</a>.'),
 ('demodex-blepharitis.html', None, 'For all types of lid margin disease, with drawings, see <a href="blepharitis-meibomian-gland-dysfunction.html">blepharitis and meibomian gland dysfunction</a>.'),
 ('adenoviral-conjunctivitis-ekc.html', None, 'Not sure that it is viral? See <a href="conjunctivitis-bacterial-viral-chlamydial-allergic.html">bacterial, viral, chlamydial or allergic conjunctivitis</a>.'),
 ('allergic-conjunctivitis-vkc.html', None, 'Compare with infection in <a href="conjunctivitis-bacterial-viral-chlamydial-allergic.html">conjunctivitis: which kind?</a>'),
 ('dry-eye-diagnosis-management-residents.html', None, 'Thick oil or crusted lashes? Go to <a href="blepharitis-meibomian-gland-dysfunction.html">blepharitis and meibomian gland dysfunction</a>.'),
 ('cataract-diagnosis-grading-work-up.html', None, 'After the operation: <a href="post-operative-cataract-visits-day-1-week-1-month-1.html">what to check on day 1, week 1 and month 1</a>.'),
 ('retinal-detachment-guide.html', None, 'Before it detaches: <a href="posterior-vitreous-detachment-lattice-peripheral-retina.html">PVD, lattice and retinal breaks, and which to treat</a>.'),
 ('indirect-ophthalmoscopy-scleral-depression.html', None, 'What the spots in the periphery mean: <a href="posterior-vitreous-detachment-lattice-peripheral-retina.html">PVD, lattice and retinal breaks</a>.'),
 ('choroidal-naevus-vs-melanoma.html', None, 'Other marks found by chance: <a href="incidental-fundus-findings-guide.html">incidental fundus findings</a>.'),
 ('oculartrauma.html', None, 'For the everyday injury in casualty: <a href="minor-eye-injuries-clinic-guide.html">minor eye injuries</a>.'),
 ('conjunctivochalasis.html', None, 'Watering with pus on pressing the inner corner: <a href="dacryocystitis-canaliculitis-adults.html">dacryocystitis and canaliculitis</a>.'),
 ('papilledema.html', None, 'High pressure with no tumour and no clot? Go to <a href="idiopathic-intracranial-hypertension-eye-clinic.html">idiopathic intracranial hypertension in the eye clinic</a>: grades in drawings, acetazolamide and follow-up.'),
 ('ino.html', None, 'See INO beside one-and-a-half, Parinaud and skew, with the HINTS test, in <a href="gaze-palsies-ino-parinaud-skew.html">gaze palsies</a>.'),
 ('bleb-grading-hypotony.html', None, 'Six blebs in drawings, suture lysis and leaks: <a href="trabeculectomy-aftercare-bleb-leak-suture-lysis.html">trabeculectomy aftercare</a>.'),
 ('trabeculectomy-steps-simulator.html', None, 'After the operation: <a href="trabeculectomy-aftercare-bleb-leak-suture-lysis.html">trabeculectomy aftercare, visit by visit</a>.'),
 ('corneal-graft-rejection-protocol.html', None, 'Routine visits, loose sutures and which suture to remove: <a href="corneal-graft-follow-up-suture-removal.html">corneal graft follow-up</a>.'),
 ('keratoplasty-types.html', None, 'Looking after the graft: <a href="corneal-graft-follow-up-suture-removal.html">corneal graft follow-up</a>.'),
 ('leukocoria.html', None, 'White pupil in one small eye from birth: <a href="persistent-fetal-vasculature.html">persistent fetal vasculature</a>.'),
 ('strabismus-motility-syndromes-simulator.html', None, 'The three common squints of childhood and their plans: <a href="childhood-squint-infantile-accommodative-intermittent.html">childhood squint by type</a>.'),
 ('traumatic-cataract-lens-subluxation.html', None, 'No injury, or both eyes? Look for a general disease: <a href="ectopia-lentis-marfan-homocystinuria.html">ectopia lentis</a>.'),
 ('neovascular-glaucoma.html', None, 'New vessels with a quiet retina? Check the carotid: <a href="ocular-ischaemic-syndrome.html">ocular ischaemic syndrome</a>.'),
 ('iridocorneal-endothelial-ice-syndrome.html', None, 'Both eyes, or from childhood? Compare <a href="aniridia-anterior-segment-dysgenesis.html">aniridia and anterior segment dysgenesis</a>.'),
 ('congenitalglaucoma.html', None, 'Odd iris or white cornea as well: <a href="aniridia-anterior-segment-dysgenesis.html">aniridia, Axenfeld-Rieger and Peters anomaly</a>.'),
]
