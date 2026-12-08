import sys
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
from study import k60, ST, T

F = [  # name, who, course, mocks list, viva, career, extra
 ('Ophthalmic technician and OT assistant', 'Refraction, tests, OPD and OT support', 'ophthalmic-technician-curriculum.html',
  ['ophthalmic-technician-mock-test.html'] + [f'ophthalmic-technician-mock-test-{i}.html' for i in range(2, 6)], 'ophthalmic-technician-viva-practical.html', 'ophthalmic-technician-career-guide.html',
  '<a href="ophthalmic-technician-exams-india-world.html">Exams in India and abroad</a> · <a href="eye-ot-assistant-guide.html">Eye OT assistant guide</a> · <a href="ophthalmic-technician-exam-guide.html">Exam guide</a>'),
 ('Ophthalmic nursing', 'Wards, OT, injections, emergencies', 'ophthalmic-nurse-study-course.html', ['ophthalmic-nurse-mock-test.html'] + [f'ophthalmic-nurse-mock-test-{i}.html' for i in (2, 3, 4)], 'ophthalmic-nurse-viva-osce.html', 'ophthalmic-nurse-career-guide.html', ''),
 ('Orthoptics', 'Squint, amblyopia, binocular vision', 'orthoptics-study-course.html', ['orthoptics-mock-test.html', 'orthoptics-mock-test-2.html', 'orthoptics-mock-test-3.html'], 'orthoptics-viva-osce.html', 'orthoptist-career-guide.html', ''),
 ('Dispensing optician', 'Lenses, frames, fitting', 'optician-study-course.html', ['optician-mock-test.html', 'optician-mock-test-2.html', 'optician-mock-test-3.html'], 'optician-viva-osce.html', 'optician-dispensing-career-guide.html', '<a href="spectacle-lens-types-order-guide.html">Spectacle dispensing guide</a>'),
 ('Ocularist (artificial eyes)', 'Prosthetic eyes and shells', 'ocularist-study-course.html', ['ocularist-mock-test.html', 'ocularist-mock-test-2.html', 'ocularist-mock-test-3.html'], 'ocularist-viva-osce.html', 'ocularist-artificial-eye-career-guide.html', '<a href="artificial-eye-care-patients.html">Artificial eye care for patients</a>'),
 ('Eye bank technician and counsellor', 'Donation, retrieval, corneal tissue', 'eye-bank-study-course.html', ['eye-bank-mock-test.html', 'eye-bank-mock-test-2.html', 'eye-bank-mock-test-3.html'], 'eye-bank-viva-osce.html', 'eye-bank-technician-career-guide.html', '<a href="eyedonation.html">Eye donation for families</a>'),
 ('Ophthalmic photographer and imaging', 'Fundus, OCT, OCTA, angiography', 'ophthalmic-imaging-study-course.html', ['ophthalmic-imaging-mock-test.html', 'ophthalmic-imaging-mock-test-2.html', 'ophthalmic-imaging-mock-test-3.html'], 'ophthalmic-imaging-viva-osce.html', 'ophthalmic-photographer-imaging-career-guide.html', ''),
 ('Low vision and rehabilitation', 'Magnifiers, training, services', 'low-vision-study-course.html', ['low-vision-mock-test.html', 'low-vision-mock-test-2.html', 'low-vision-mock-test-3.html'], 'low-vision-viva-osce.html', 'low-vision-rehabilitation-career-guide.html', ''),
 ('Support roles', 'Screening, camps, counselling, scribing, equipment', 'eye-care-support-study-course.html', ['eye-care-support-mock-test.html', 'eye-care-support-mock-test-2.html', 'eye-care-support-mock-test-3.html'], 'eye-care-support-viva-osce.html', 'eye-care-support-roles-careers.html', ''),
]

tiles = ''.join(f'<a class="dr-tile" href="{c}"><strong>{n}</strong><span>{w}</span></a>' for n, w, c, m, v, r, x in F)
rows = ''
for n, w, c, m, v, r, x in F:
    mk = ' '.join(f'<a href="{u}">{i}</a>' for i, u in enumerate(m, 1))
    rows += f'<tr><td><b>{n}</b>' + (f'<br><span class="small">{x}</span>' if x else '') + f'</td><td><a href="{c}">Course</a></td><td>{mk}</td><td><a href="{v}">Viva</a></td><td><a href="{r}">Career</a></td></tr>'

body = (ST + k60(['Everything on this site for allied eye-care staff, in one place: nine fields, each with a study course, mock tests, viva and practical checklists, and a career guide.',
                  'Each course follows its field’s official syllabus or exam outline where one exists, with Indian practice added.',
                  'Start with the course page, work through the module notes and self-tests, then take the mocks.',
                  'Optometrists have their own section: <a href="optometry.html">Optometry</a>.']) +
 '<p class="lead">Eye care depends on a whole team. This section gathers the study material for the professions that work alongside ophthalmologists and optometrists: technicians, nurses, orthoptists, opticians, ocularists, eye bank staff, imaging specialists, low vision workers and support staff.</p>'
 '<h2 class="grad-section">Choose your field</h2><div class="dr-grid">' + tiles + '</div>'
 '<h2 class="grad-section">All study material at a glance</h2>' + T + '<thead><tr><th>Field</th><th>Study course</th><th>Mock tests</th><th>Practical</th><th>Career guide</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
 '<h2 class="grad-section">Careers and exams</h2><div class="dr-grid">'
 '<a class="dr-tile" href="eye-care-careers.html"><strong>Careers in eye care</strong><span>All roles compared: training, work and credentials abroad</span></a>'
 '<a class="dr-tile" href="ophthalmic-technician-exams-india-world.html"><strong>Technician exams worldwide</strong><span>India, USA, UK, Gulf, Australia</span></a>'
 '<a class="dr-tile" href="mock-tests.html"><strong>All mock tests</strong><span>For every audience on the site</span></a>'
 '<a class="dr-tile" href="optometry.html"><strong>Optometry section</strong><span>B.Optom notes, exams and tools</span></a></div>'
 '<h2 class="grad-section">Useful for every allied role</h2><ul>'
 '<li><a href="eye-symptom-checker.html">Eye symptom checker</a>: red flags to recognise and escalate</li>'
 '<li><a href="eye-clinic-infection-control-sterilisation-checklist.html">Infection control and sterilisation checklist</a></li>'
 '<li><a href="eye-clinic-medical-emergencies-crash-cart.html">Medical emergencies in the eye clinic</a></li>'
 '<li><a href="eye-counselling-phrasebook-english-gujarati-hindi.html">Counselling phrasebook in English, Gujarati and Hindi</a></li>'
 '<li><a href="eye-calculators.html">Eye calculators and tools</a></li></ul>')

P = dict(file='allied-eye-care.html', hub='optom', optom=True, aud='A',
 title='Allied Eye Care: Study Courses, Mock Tests and Careers for Technicians, Nurses, Orthoptists and More',
 short='Allied Eye Care',
 desc='Study courses, mock tests, viva checklists and career guides for allied eye-care professionals: ophthalmic technicians, nurses, orthoptists, dispensing opticians, ocularists, eye bank staff, imaging specialists, low vision workers and support staff.',
 cards=[{"f": "US certification for ophthalmic technicians", "b": ["IJCAHPO: COA, COT, COMT"]}, {"f": "US certification for ophthalmic nurses", "b": ["CRNO (NCBORN), after 2 years / 4,000 hours of ophthalmic practice"]}, {"f": "UK regulator for orthoptists", "b": ["Health and Care Professions Council (HCPC)"]}, {"f": "UK qualification for dispensing opticians", "b": ["FBDO (ABDO), registered with the GOC"]}, {"f": "Indian law for eye donation", "b": ["Transplantation of Human Organs and Tissues Act 1994 (amended 2011), Rules 2014"]}, {"f": "US credentials for imaging and low vision", "b": ["OPS: CRA and OCT-C", "ACVREP: CLVT, CVRT, COMS"]}],
 sources=['Course pages on this site and the official syllabi and exam outlines cited on each course page'],
 related=[('eye-care-careers.html', 'Careers in eye care'), ('optometry.html', 'Optometry section'), ('mock-tests.html', 'All mock tests'), ('ophthalmic-technician-curriculum.html', 'Ophthalmic technician curriculum')], body=body)

if __name__ == '__main__':
    TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
    G.build('/home/claude/site/sad website copy 12', P, TPL)
