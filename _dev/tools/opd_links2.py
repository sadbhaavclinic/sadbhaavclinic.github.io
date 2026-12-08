# Links to the OPD batch 2 simulators (watering, ptosis, lids, orbit, dry eye, bedside neuro). Idempotent.
import os, re, sys
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
S = ' style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
a = lambda u, t: f'<a href="{u}"{S}>{t}</a>'
WA = a('watering-eye-syringing-probing-simulator.html', 'watering eye simulator')
PT = a('ptosis-examination-simulator.html', 'ptosis examination simulator')
LD = a('eyelid-lumps-lid-position-simulator.html', 'lid lumps simulator')
OR = a('proptosis-orbit-examination-simulator.html', 'proptosis and orbit simulator')
DE = a('dry-eye-workup-simulator.html', 'dry eye work-up simulator')
NB = a('neuro-ophthalmology-bedside-examination-simulator.html', 'bedside neuro-ophthalmology simulator')
HUB = a('opd-simulator.html', 'OPD Simulator')
def note(txt): return f'<p class="grad-note" id="sim-ptr5"><span class="fa fa-gamepad mr-1" aria-hidden="true"></span>{txt} All the clinic simulators are in the {HUB}.</p>'
PTR = {
 'nasolacrimal.html': f'Syringe the drainage system yourself and read the result in the {WA}.',
 'congenital-nasolacrimal-duct-obstruction.html': f'Probe a baby with CNLDO under anaesthesia in the {WA}.',
 'lacrimal-dcr-surgery-simulator.html': f'Before surgery, practise the work-up (dye test, syringing, Jones tests) in the {WA}.',
 'mbbs-lids-lacrimal-orbit.html': f'Practise syringing in the {WA}, ptosis in the {PT}, lid lumps in the {LD} and proptosis in the {OR}.',
 'osce-oculoplasty-orbit.html': f'Rehearse the stations in the {WA}, {PT}, {LD} and {OR}.',
 'blepharoptosis.html': f'Measure MRD1 and levator function on 11 patients in the {PT}.',
 'ptosis-surgery-procedure-selector.html': f'Measure the patient first in the {PT}.',
 'ptosis-surgery-simulator.html': f'Practise the pre-operative measurements in the {PT}.',
 'myasthenia-gravis-eye.html': f'Try the fatigue, Cogan twitch and ice tests in the {PT}.',
 'facial-palsy-blepharospasm.html': f'Examine lacrimal pump failure in the {WA} and exposure in the {DE}.',
 'eyelid-tumours.html': f'Look, feel and evert: 11 lid lumps in the {LD}.',
 'entropion-ectropion-surgery-simulator.html': f'Examine entropion, laxity and trichiasis first in the {LD}.',
 'chalazion-evisceration-enucleation-simulator.html': f'Tell a chalazion from a sebaceous carcinoma in the {LD}.',
 'thyroid-eye-disease.html': f'Measure with the Hertel and score activity in the {OR}.',
 'hertel-exophthalmometry.html': f'Read a Hertel exophthalmometer (and remove parallax) on 12 patients in the {OR}.',
 'orbital-cellulitis.html': f'Tell orbital from preseptal cellulitis in the {OR}.',
 'orbitalfracture.html': f'Examine proptosis and pseudoproptosis in the {OR}.',
 'practical-exam-case-proptosis.html': f'Rehearse the proptosis case in the {OR}.',
 'dry-eye-diagnosis-checker-tfos-dews.html': f'Time the TBUT and read the Schirmer yourself in the {DE}.',
 'tfos-dews-iii-dry-eye.html': f'Apply the work-up to 9 patients in the {DE}.',
 'artificial-tears-guide.html': f'Work out the type of dry eye first in the {DE}.',
 'opticneuritis.html': f'Test colour, red desaturation and the field yourself in the {NB}.',
 'optic-neuritis-vs-naion-vs-aaion.html': f'Examine optic neuritis, NAION and GCA side by side in the {NB}.',
 'perimetry-practice-visual-field-interpretation.html': f'Map fields by confrontation in the {NB}.',
 'visual-field-reference.html': f'Find bitemporal, homonymous and altitudinal defects by confrontation in the {NB}.',
 'papilledema.html': f'Find the enlarged blind spots in the {NB}.',
 'pupil-made-easy.html': f'Test light–near dissociation and the Adie pupil in the {NB}, and Horner syndrome in the {PT}.',
 'mbbs-optic-nerve-pupils-visual-pathway.html': f'Practise confrontation fields, colour and pupils in the {NB}.',
}
n = 0
for f, txt in PTR.items():
    if not os.path.exists(f): print('missing', f); continue
    t = open(f, encoding='utf-8').read()
    if 'id="sim-ptr5"' in t or 'theme-clinic' in t: continue
    if '<p class="lead"' in t: i = t.index('</p>', t.index('<p class="lead"')) + 4
    else: i = t.index('<h2', t.index('<div class="text'))
    t = t[:i] + '\n' + note(txt) + '\n' + t[i:]
    open(f, 'w', encoding='utf-8').write(t); n += 1
print('pointers', n)
def edit(f, fn):
    t = open(f, encoding='utf-8').read(); o = t; t = fn(t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); print('edited', f)
NEW = [('watering-eye-syringing-probing-simulator.html', 'Watering eye: syringing and probing', '11 cases: dye tests, syringing, Jones tests, probing'),
       ('ptosis-examination-simulator.html', 'Ptosis examination', '11 cases: MRD1, levator function, fatigue, pupils'),
       ('eyelid-lumps-lid-position-simulator.html', 'Lid lumps and lid position', '11 cases: chalazion to sebaceous carcinoma'),
       ('proptosis-orbit-examination-simulator.html', 'Proptosis and orbit', '12 cases: Hertel, TED, cellulitis, CCF, tumours'),
       ('dry-eye-workup-simulator.html', 'Dry eye work-up', '9 cases: TBUT, Schirmer, staining, glands'),
       ('neuro-ophthalmology-bedside-examination-simulator.html', 'Bedside neuro-ophthalmology', '11 cases: confrontation fields, colour, Amsler, pupils')]
FD_TILE = '<span>18 cases: DR, AMD, occlusions, macular hole, RD, discs</span></a>'
tiles = ''.join(f'<a class="dr-tile" href="{u}"><strong>{t} simulator</strong><span>{d}</span></a>' for u, t, d in NEW)
edit('diagnostics-lab.html', lambda t: t if NEW[0][0] in t else t.replace(FD_TILE, FD_TILE + tiles, 1))
FDL = '<li><a href="fundus-examination-90d-20d-simulator.html">Fundus with 90D and 20D (18 cases)</a></li>'
edit('surgery-simulator.html', lambda t: t if NEW[0][0] in t else t.replace(FDL, FDL + ''.join(f'<li><a href="{u}">{tt} ({d.split(":")[0]})</a></li>' for u, tt, d in NEW), 1))
FDA = a('fundus-examination-90d-20d-simulator.html', 'fundus with 90D/20D (18 cases)') + ', '
ADD = (a(NEW[0][0], 'watering eye and syringing (11)') + ', ' + a(NEW[1][0], 'ptosis (11)') + ', ' + a(NEW[2][0], 'lid lumps (11)') + ', '
       + a(NEW[3][0], 'proptosis (12)') + ', ' + a(NEW[4][0], 'dry eye (9)') + ', ' + a(NEW[5][0], 'bedside neuro-ophthalmology (11)') + ', ')
for f in ['ophthalmology.html', 'for-pg-residents.html']:
    edit(f, lambda t: t if 'ptosis-examination-simulator.html' in t else t.replace(FDA, FDA + ADD, 1))
