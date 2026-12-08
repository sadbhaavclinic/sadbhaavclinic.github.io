# Strabismus and ocular motility simulator page (CLINSIM.motility)
import sys
sys.path.insert(0, '/home/claude/tools')
import batche as B
import build_generic as G
B.P.clear(); B.V = '20261201'
TEACH = ('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Pattern on the nine gazes</th><th>Think of</th><th>The sign that clinches it</th></tr></thead><tbody>'
 '<tr><td>No abduction, little deviation straight ahead, no diplopia</td><td>Duane type 1</td><td>Globe retraction and fissure narrowing on adduction</td></tr>'
 '<tr><td>Elevation limited only in adduction</td><td>Brown syndrome</td><td>Positive forced duction</td></tr>'
 '<tr><td>Elevation limited in every upward position</td><td>Monocular elevation deficit</td><td>Pseudoptosis that lifts when the eye fixes</td></tr>'
 '<tr><td>Hypertropia worse on opposite gaze and same-side tilt</td><td>Fourth nerve palsy</td><td>Parks–Bielschowsky three-step test</td></tr>'
 '<tr><td>Eye down and out, ptosis</td><td>Third nerve palsy</td><td>The pupil: involved means urgent angiography</td></tr>'
 '<tr><td>Esotropia worse at distance and on gaze to one side</td><td>Sixth nerve palsy</td><td>Limited abduction, no retraction</td></tr>'
 '<tr><td>Poor adduction on side gaze, nystagmus of the other eye</td><td>Internuclear ophthalmoplegia</td><td>Convergence preserved</td></tr>'
 '<tr><td>Variable, fatigable ptosis and squint</td><td>Myasthenia gravis</td><td>Ice pack test; pupils normal</td></tr>'
 '<tr><td>Lid retraction, proptosis, limited elevation</td><td>Thyroid eye disease</td><td>Restriction; check the optic nerve</td></tr>'
 '<tr><td>Limited up and down gaze after a blow</td><td>Orbital floor fracture</td><td>Nausea, bradycardia, “white eye” in children: urgent</td></tr>'
 '<tr><td>Upgaze palsy, lid retraction</td><td>Dorsal midbrain syndrome</td><td>Light-near dissociation; convergence-retraction jerks</td></tr>'
 '<tr><td>Eso larger in downgaze, upshoots in adduction</td><td>V pattern with inferior oblique overaction</td><td>15Δ or more difference up versus down</td></tr>'
 '</tbody></table></div><p>The movements are a teaching model: each eye is driven by the same command (Hering’s law) and each case limits or adds to the muscle actions. Choose which eye fixes to see the larger secondary deviation when the paretic eye fixes.</p>')
B.add('strabismus-motility-syndromes-simulator.html', 'paeds', 'POTA',
 'Strabismus and Ocular Motility Simulator: 19 Cases from Duane and Brown Syndromes to Nerve Palsies, Myasthenia and Thyroid Eye Disease',
 'Strabismus and Motility Simulator',
 'Move a penlight through the nine gaze positions and watch both eyes respond. Diagnose 19 cases (Duane, Brown, nerve palsies, INO, myasthenia, thyroid eye disease, blowout fracture, Möbius, Parinaud, childhood esotropias and exotropias, V pattern), then choose the key test and the management.',
 [{"f": "Duane type 1", "b": ["No abduction; retraction on adduction", "Little deviation straight ahead"]}, {"f": "Brown syndrome", "b": ["Elevation limited in adduction", "Positive forced duction"]},
  {"f": "Fourth nerve palsy", "b": ["Hyper worse on opposite gaze", "and on same-side head tilt"]}, {"f": "Painful third nerve palsy with a dilated pupil", "b": ["Same-day CT or MR angiography"]},
  {"f": "INO", "b": ["Adduction lag, abducting nystagmus", "Convergence preserved"]}, {"f": "Thyroid eye disease", "b": ["Recess, never resect, the tight muscle", "Operate only when inactive and stable"]}],
 ['von Noorden GK, Campos EC. Binocular Vision and Ocular Motility. 6th ed. Mosby',
  'Wright KW, Strube YNJ. Pediatric Ophthalmology and Strabismus. 3rd ed. Oxford University Press',
  'Parks MM. Isolated cyclovertical muscle palsy. Arch Ophthalmol 1958',
  'Convergence Insufficiency Treatment Trial Study Group. Randomized clinical trial of treatments for symptomatic convergence insufficiency in children. Arch Ophthalmol 2008',
  'Pediatric Eye Disease Investigator Group. A randomized trial comparing part-time patching with observation for intermittent exotropia. Ophthalmology 2014',
  'American Academy of Ophthalmology. Basic and Clinical Science Course, Section 5: Neuro-Ophthalmology, and Section 6: Pediatric Ophthalmology and Strabismus'],
 [('cover-test-simulator.html', 'Cover test simulator'), ('strabismus-measurement-reference.html', 'Strabismus measurement reference'), ('strabismus-surgery-steps-simulator.html', 'Strabismus surgery simulator'), ('diagnostics-lab.html', 'Diagnostics Lab')],
 key=['Move the target through all <strong>nine positions</strong>: the pattern of limitation names most syndromes.',
      'Check the <strong>lids, pupils and fissure width</strong> as the eyes move: retraction, ptosis and a dilated pupil change the diagnosis.',
      'Use <strong>near, cover, head tilt and the fixing eye</strong>: convergence (INO, Möbius), DVD, the three-step test and secondary deviation.',
      'A painful third nerve palsy with a dilated pupil, a child’s trapdoor fracture and a teenager with upgaze palsy and headaches are emergencies.',
      'Each case ends with the key test and the management.'],
 lead='Ocular motility is learnt by watching eyes move. This simulator puts 19 patients in front of you: move a penlight through the nine gaze positions, cover each eye, tilt the head, check the pupils and convergence, measure the deviation, then decide the diagnosis, the key test and the management.',
 mod='motility', lib='clinicsim',
 how=['Choose a case and read the history. Case titles describe the complaint, not the diagnosis.',
      'Move the mouse or a finger over the face (or use the nine-gaze grid). You face the patient: the patient’s right eye is on your left.',
      'Examine: distance and near, penlight on the pupils, cover each eye, change the fixing eye, tilt the head, and any special test the case offers (lift the lids, glasses, +3.00 add, ice pack).',
      '“Measure in this gaze” gives the alternate prism cover test result in the current position.',
      'Answer the three steps: diagnosis, key test or sign, management. The signs are listed at the end.'],
 teach=TEACH,
 mistakes=['Testing only the primary position and the four side gazes, and missing the oblique positions.',
           'Calling every abduction deficit a sixth nerve palsy without looking for retraction on adduction.',
           'Forgetting to check the pupil in a third nerve palsy.',
           'Doing the head tilt test without first noting which eye is higher and in which gaze it is worse.',
           'Operating on thyroid eye disease while it is still active, or resecting a tight muscle.'])
if __name__ == '__main__':
    for p in B.P: G.build(B.SITE, p, B.TPL)
    print('built', [p['file'] for p in B.P])
