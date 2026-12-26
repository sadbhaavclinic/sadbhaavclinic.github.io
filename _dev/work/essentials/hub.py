# Hub page and topic order for Residency Essentials (25 Dec 2026).
from lib import *
# file, short name, one-line aim, simulator, protocol or desk card
ORDER = [
 ('slit-lamp-examination-technique.html', 'Slit lamp', 'Six kinds of light, a fixed order, applanation', ('slit-lamp-examination-simulator.html', 'Slit-lamp simulator'), ('acute-red-eye-triage-protocol.html', 'Red eye triage')),
 ('indirect-ophthalmoscopy-scleral-depression.html', 'Indirect ophthalmoscope', 'The upside-down view, depression, finding a tear', ('fundus-examination-90d-20d-simulator.html', '90D and 20D simulator'), ('flashes-floaters-retinal-detachment-protocol.html', 'Flashes and floaters')),
 ('oct-interpretation-tips.html', 'OCT', 'Ten patterns and a six-line report', ('oct-practice-interpretation.html', 'OCT practice'), ('oct-macula-reference.html', 'OCT macula card')),
 ('perimetry-interpretation-tips.html', 'Visual fields', 'From the pattern to the place', ('perimetry-practice-visual-field-interpretation.html', 'Field practice'), ('visual-field-reference.html', 'Visual field card')),
 ('ffa-icg-patterns.html', 'Fluorescein angiography', 'Six patterns, early against late', ('ffa-icg-angiography-practice-interpretation.html', 'Angiogram practice'), ('retinal-vein-occlusion-protocol.html', 'Vein occlusion')),
 ('bscan-ultrasound-patterns.html', 'B-scan ultrasound', 'Probe positions and eight scans', ('bscan-ultrasound-practice-interpretation.html', 'B-scan practice'), ('vitreous-haemorrhage-causes-work-up.html', 'Vitreous haemorrhage work-up')),
 ('cataract-diagnosis-grading-work-up.html', 'Cataract', 'Type, grade, work-up and when to operate', ('cataract-grading-locs-iii-simulator.html', 'Grading simulator'), ('cataract-preop-risk-checklist.html', 'Risk checklist')),
 ('dry-eye-diagnosis-management-residents.html', 'Dry eye', 'Staining patterns, drivers and four treatment steps', ('dry-eye-workup-simulator.html', 'Work-up simulator'), ('dry-eye-diagnosis-checker-tfos-dews.html', 'Diagnosis checker')),
 ('microbialkeratitis.html', 'Corneal abrasion and ulcer', 'Which is it, when to scrape, what to start', ('microbial-keratitis-treatment-decision-simulator.html', 'Ulcer decisions'), ('microbial-keratitis-protocol.html', 'Keratitis')),
 ('poag-ocular-hypertension.html', 'Glaucoma', 'Read the disc, rule out the others, set a target', ('optic-disc-cup-disc-ratio-glaucoma-simulator.html', 'Optic disc simulator'), ('glaucoma-suspect-ocular-hypertension-protocol.html', 'Glaucoma suspect')),
 ('age-related-macular-degeneration-diagnosis-staging.html', 'Macular degeneration', 'Size the drusen, stage it, wet or dry', ('anti-vegf-clinic-oct-decision-simulator.html', 'Injection clinic'), ('wet-amd-protocol.html', 'Wet AMD')),
 ('diabetic-retinopathy-guide.html', 'Diabetic retinopathy', 'Eight lesions, the 4-2-1 rule, next visit', ('fundus-grading-dr-rop-practice.html', 'Grading practice'), ('diabetic-macular-oedema-protocol.html', 'Diabetic macular oedema')),
 ('retinal-detachment-guide.html', 'Retinal detachment', 'Break, pull or leak; where the hole is', ('retinal-detachment-surgery-choice-simulator.html', 'Surgery choice'), ('flashes-floaters-retinal-detachment-protocol.html', 'Flashes and floaters')),
 ('uveitis-made-easy.html', 'Uveitis', 'Count cells, name the pattern, test for it', ('uveitis-grading-workup-decision-simulator.html', 'Uveitis decisions'), ('acute-anterior-uveitis-protocol.html', 'Acute anterior uveitis')),
]
def tiles(rng): return '<div class="dr-grid">' + ''.join(f'<a class="dr-tile" href="{ORDER[i][0]}"><strong>{i + 1}. {ORDER[i][1]}</strong><span>{ORDER[i][2]}</span></a>' for i in rng) + '</div>\n'
rows = [[f'{i + 1}. {o[1]}', f'<a href="{o[0]}">Read</a>', f'<a href="{o[3][0]}">{o[3][1]}</a>', f'<a href="{o[4][0]}">{o[4][1]}</a>'] for i, o in enumerate(ORDER)]
HUB = dict(file='residency-essentials.html', title='Residency Essentials: 14 Core Ophthalmology Topics to Learn First', short='Residency Essentials',
 desc='Fourteen core topics for new ophthalmology residents in reading order: slit lamp, indirect ophthalmoscope, OCT, visual fields, angiography, B-scan, cataract, dry eye, corneal ulcer, glaucoma, AMD, diabetic retinopathy, retinal detachment and uveitis, each with drawings, a simulator and a protocol.',
 hub=('For PG Residents', 'for-pg-residents.html'), aud='P', subs=['Z'], use=['R', 'Q'],
 key=['<strong>Fourteen topics cover most of what you will meet</strong> in the first year: six examinations and tests, then eight diseases.',
  '<strong>Each topic has four parts:</strong> read the page, practise on the simulator, keep the protocol open in clinic, then test yourself.',
  '<strong>Learn the tests first.</strong> The diseases are easier once you can see, scan and describe them.',
  '<strong>Copy the model notes.</strong> Every page ends with one or two examples of how to write the finding.',
  '<strong>One topic every two or three days</strong> finishes the set in about six weeks.'],
 body='''
<p class="lead">New residents often ask what to learn first. This is our answer: fourteen topics, in order, each with labelled drawings, tables you can use in clinic, and an example of how to write it in the notes. For a month-by-month plan that also covers refraction, emergencies and theatre, use the <a href="first-six-months-ophthalmology-residency.html">first six months track</a> beside this page.</p>
''' + H2('re-tests', 'Part 1: examine and read the tests') + tiles(range(0, 6)) + H2('re-disease', 'Part 2: the common diseases') + tiles(range(6, 14))
 + H2('re-table', 'Read, practise, use in clinic') + '<p>Read a page in the evening. Do the simulator the next morning. Open the protocol or card when the first such patient sits in front of you.</p>' + table(['Topic', 'Read', 'Practise', 'In clinic'], rows)
 + H2('re-plan', 'A six-week plan') + table(['Week', 'Topics', 'Do this in the clinic'], [
 ['1', 'Slit lamp, indirect ophthalmoscope', 'Same order in every patient. Draw one normal fundus a day'], ['2', 'OCT, visual fields', 'Describe five scans and five fields aloud before reading the report'],
 ['3', 'Angiography, B-scan', 'Scan every eye with no fundus view. Sit in on one angiogram list'], ['4', 'Cataract, dry eye', 'Grade ten lenses and check with a senior. Press the glands in every dry eye'],
 ['5', 'Corneal ulcer, glaucoma', 'Watch or do one corneal scrape. Draw twenty discs before looking at the OCT'], ['6', 'AMD, diabetic retinopathy, detachment, uveitis', 'Grade ten diabetic fundi. Count cells in every uveitis, then compare with a senior']])
 + H2('re-ready', 'Are you ready? Fourteen things to be able to do') + '''
<ol>
<li>Show the cells in an anterior chamber to a junior, using the right beam.</li><li>See the ora in one quadrant with depression.</li><li>Describe a macular scan in six lines.</li><li>Say where the lesion is from a pair of fields.</li><li>Tell a leak from a window defect.</li>
<li>Tell a detachment from a PVD on B-scan.</li><li>Explain why a cataract does or does not account for 6/36.</li><li>Name the cause of a dry eye from its staining.</li><li>Scrape an ulcer and plate it.</li><li>Draw a disc with its size, rim and haemorrhages.</li>
<li>Decide who needs AREDS2 and who needs a scan today.</li><li>Apply the 4-2-1 rule and give the date of the next visit.</li><li>Predict where the break is from the shape of a detachment.</li><li>Name a uveitis in the words of the SUN group.</li></ol>
<p>Ask a senior to sign each one in your <a href="surgical-logbook-cataract-outcome-audit.html">logbook</a>. When you can do them all, move on to the <a href="make-my-own-test.html">build-your-own test</a> and the <a href="viva-hot-seat.html">viva hot seat</a>.</p>'''
 + '<div class="dr-flag"><p><strong>Six situations that never wait for reading</strong></p><ul><li>Chemical injury: wash first.</li><li>Sudden painless loss of vision, or loss with headache and jaw pain over 50.</li><li>Painful red eye with a hard globe and a mid-dilated pupil.</li><li>White corneal spot in a lens wearer.</li><li>Pain or falling vision after eye surgery or an injection.</li><li>Flashes, floaters or a curtain.</li></ul><p style="margin-top:8px">See <a href="ophthalmic-emergencies.html">emergencies on call</a>.</p></div>'
 + '<div class="dr-note"><p style="margin:0">The drawings on these pages are original teaching diagrams, not photographs of patients. Learn the pattern here, then look at real eyes and scans with your seniors. Protocols and drug choices differ between hospitals: follow your own unit.</p></div>',
 quizhead='Ten questions across the set',
 quiz=[dict(q=a, o=b, a=c, e=e) for a, b, c, e in [
  ('Which beam shows cells in the anterior chamber?', ['Wide diffuse beam', 'Short, narrow, bright beam in a dark room', 'Beam on the limbus', 'Green light'], 1, 'The conical beam. Topic 1.'),
  ('In the 20D lens a tear appears at the lower left. Where is it?', ['Lower left', 'Upper right', 'Upper left', 'Lower right'], 1, 'The image is inverted and reversed. Topic 2.'),
  ('A smooth dome of clear fluid at the fovea, thick choroid, age 36. Which diagnosis?', ['Wet AMD', 'Central serous chorioretinopathy', 'Macular hole', 'Retinitis pigmentosa'], 1, 'Topic 3.'),
  ('Loss of the same half in both eyes means the lesion is:', ['In the retina', 'In one optic nerve', 'Behind the chiasm', 'In the lens'], 2, 'Topic 4.'),
  ('On fluorescein, bright early, same size, fading late:', ['Leak', 'Window defect', 'Pooling', 'Blocking'], 1, 'Topic 5.'),
  ('A cataract with a RAPD in the same eye means:', ['The cataract is dense', 'There is also nerve or retinal disease', 'Nothing', 'The lens is loose'], 1, 'Topic 7.'),
  ('White stromal spot under an epithelial defect in a lens wearer. First step:', ['Patch', 'Steroid drops', 'Scrape and start intensive antibiotic drops', 'Review in a week'], 2, 'Topic 9.'),
  ('Drusen as wide as the vein at the disc edge are:', ['Small', 'Medium', 'Large', 'Not drusen'], 2, '125 µm or more. Topic 11.'),
  ('Prominent IRMA in one quadrant only. The grade is:', ['Mild NPDR', 'Moderate NPDR', 'Severe NPDR', 'PDR'], 2, 'The "1" in 4-2-1. Topic 12.'),
  ('12 cells in a 1 mm field is SUN grade:', ['0.5+', '1+', '2+', '3+'], 1, '6 to 15 cells. Topic 14.')]],
 cards=[('Optic section, parallelepiped, cone', ['Depth; surface and texture; cells and flare']), ('Bright on angiogram: four causes', ['Leak, pool, stain, window']), ('Membrane on B-scan that reaches the disc and stays bright at low gain', ['Retinal detachment']), ('4-2-1', ['Haemorrhages in 4 quadrants, beading in 2, IRMA in 1']), ('Upper field arc', ['Lower rim loss']), ('Mutton-fat precipitates', ['Granulomatous: TB, sarcoid, VKH, syphilis, herpes, sympathetic'])],
 sources=['Each topic page lists its own guidelines, trials and reviews', 'International Council of Ophthalmology. Residency curriculum (core knowledge and skills)',
  S('Wallace DK et al. Comprehensive Adult Medical Eye Evaluation Preferred Practice Pattern. Ophthalmology 2026;133:P202-P236', '10.1016/j.ophtha.2025.12.031')],
 rel=[('first-six-months-ophthalmology-residency.html', 'First six months track'), ('day-one-eye-opd-checklist.html', 'Day 1 in the eye OPD'), ('clinical-protocols.html', 'All clinical protocols'), ('eye-simulators.html', 'All simulators'), ('mock-tests.html', 'Mock tests'), ('spot-the-diagnosis.html', 'Spot the Diagnosis')],
 cta=('our Eye Department', 'eyedepartment.html'))
