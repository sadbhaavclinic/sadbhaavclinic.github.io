# OPD Simulator: children's eye examination
import sys
sys.path.insert(0, '/home/claude/tools')
import batche as B
import build_generic as G
B.P.clear(); B.V = '20261201'
T = lambda rows, head: ('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>'
                        + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table></div>')
B.add('childrens-eye-examination-simulator.html', 'paeds', 'POTA',
 'Children’s Eye Examination Simulator: Red Reflex, Fixation, Grating Acuity, Congenital Glaucoma and ROP Screening',
 'Children’s Eye Exam Simulator',
 'Examine 10 babies and children: the red reflex (Brückner) for leukocoria, cataract and anisometropia, corneal light reflexes, fixation preference, grating cards for infant acuity, corneal diameter for congenital glaucoma, and ROP screening (zone, stage, plus, treat or review).',
 [{"f": "Red reflex", "b": ["White: retinoblastoma until proved otherwise", "Dark centre: cataract; unequal: anisometropia or squint"]},
  {"f": "Hirschberg", "b": ["About 1 mm of decentration ≈ 15Δ"]},
  {"f": "Congenital glaucoma", "b": ["Watering, photophobia, blepharospasm", "Cornea over 12 mm in the first year"]},
  {"f": "ROP type 1 (treat)", "b": ["Zone I any stage with plus; zone I stage 3", "Zone II stage 2–3 with plus"]}],
 ['Early Treatment for Retinopathy of Prematurity Cooperative Group. Arch Ophthalmol 2003',
  'Chiang MF et al. International Classification of Retinopathy of Prematurity, Third Edition (ICROP3). Ophthalmology 2021',
  'Pediatric Eye Disease Investigator Group. A randomized trial of patching regimens for treatment of moderate amblyopia in children. Arch Ophthalmol 2003',
  'Infant Aphakia Treatment Study Group. Arch Ophthalmol 2010 and later reports',
  'Teller DY et al. Assessment of visual acuity in infants and children: the acuity card procedure. Dev Med Child Neurol 1986'],
 [('rop.html', 'Retinopathy of prematurity'), ('cover-test-simulator.html', 'Cover test simulator'), ('retinoscopy-simulator-practice.html', 'Retinoscopy simulator'), ('opd-simulator.html', 'OPD Simulator')],
 key=['Do the <strong>red reflex</strong> with both pupils together from about 1 m (Brückner): white, dark or unequal reflexes need action.',
      'Look at the <strong>corneal light reflexes</strong> (Hirschberg) and do a cover test; epicanthal folds can mimic a squint.',
      'In infants, judge vision by <strong>fixation</strong> and <strong>preferential looking</strong>; a strong fixation preference means amblyopia.',
      'A watery, light-shy baby with a <strong>big hazy cornea</strong> has congenital glaucoma until proved otherwise.',
      'In ROP screening record <strong>zone, stage and plus</strong>; type 1 ROP is treated within 48–72 hours.'],
 lead='Children cannot tell you what they see, so the examination has to show it. Examine 10 babies and children with the same simple tests used in clinic, then decide what is wrong and how urgent it is.',
 mod='paeds', lib='clinicsim',
 how=['Choose a case and read the history.',
      'Switch on the red reflex (Brückner) and the penlight (Hirschberg); cover each eye to see fixation and preference.',
      'Use the grating cards: make the stripes finer until the baby no longer looks towards them; cover one eye to test each eye.',
      'Measure the corneal diameter on the close-up ruler when the cornea looks large or hazy.',
      'For ROP cases, switch on the zone overlay and look at the junction and the posterior pole vessels.',
      'Answer the three steps; the signs are listed at the end.'],
 teach=T([['White reflex (leukocoria)', 'Retinoblastoma, cataract, Coats disease, ROP, persistent fetal vasculature', 'Same-week specialist referral'],
          ['Dark or absent reflex, central shadow', 'Cataract, vitreous haemorrhage', 'Urgent referral (surgery by 6–10 weeks)'],
          ['Unequal brightness or crescents', 'Anisometropia, squint', 'Cycloplegic refraction'],
          ['Big, hazy cornea; watering; photophobia', 'Congenital glaucoma', 'Examination under anaesthesia, angle surgery'],
          ['No fixation, nystagmus, poor pupils', 'Retinal dystrophy (LCA), optic nerve hypoplasia', 'ERG, genetics, low vision support']],
         ['Finding', 'Think of', 'Action']),
 mistakes=['Skipping the red reflex because the baby is crying: dim the lights and try again.',
           'Calling every apparent squint pseudostrabismus without a cover test.',
           'Missing congenital glaucoma in a watery-eyed baby (treated as a blocked duct).',
           'Forgetting to cover each eye in turn when testing an infant’s vision.',
           'Delaying ROP treatment beyond 72 hours for type 1 disease.'])
if __name__ == '__main__':
    for p in B.P: G.build(B.SITE, p, B.TPL)
    print('built', [p['file'] for p in B.P])
