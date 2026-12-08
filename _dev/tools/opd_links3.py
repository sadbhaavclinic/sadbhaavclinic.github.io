# Links to the children's eye examination simulator (idempotent)
import os, sys
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
S = ' style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
a = lambda u, t: f'<a href="{u}"{S}>{t}</a>'
PD = a('childrens-eye-examination-simulator.html', 'children’s eye examination simulator'); HUB = a('opd-simulator.html', 'OPD Simulator')
PTR = {'rop.html': f'Classify zone, stage and plus, and decide treat or review, in the {PD}.',
 'leukocoria.html': f'Do the red reflex test yourself on a child with leukocoria in the {PD}.',
 'mbbs-paediatric-eye-leukocoria-rop.html': f'Practise the red reflex and ROP screening in the {PD}.',
 'amblyopia.html': f'Find anisometropic and strabismic amblyopia with the Brückner test and fixation preference in the {PD}.',
 'patching-for-amblyopia.html': f'Diagnose the amblyopia first in the {PD}.',
 'orthoptics-m2-visual-development-amblyopia.html': f'Use grating cards and fixation preference on infants in the {PD}.',
 'osce-paediatric-strabismus.html': f'Rehearse the red reflex, Hirschberg and fixation preference in the {PD}.',
 'pediatricophthalmology.html': f'Practise the examination of babies and children in the {PD}.',
 'paediatric-cataract-iol-power-calculation.html': f'Spot congenital cataract on the red reflex in the {PD}.'}
n = 0
for f, txt in PTR.items():
    if not os.path.exists(f): print('missing', f); continue
    t = open(f, encoding='utf-8').read()
    if 'id="sim-ptr6"' in t or 'theme-clinic' in t: continue
    if '<p class="lead"' in t: i = t.index('</p>', t.index('<p class="lead"')) + 4
    else: i = t.index('<h2', t.index('<div class="text'))
    t = t[:i] + f'\n<p class="grad-note" id="sim-ptr6"><span class="fa fa-gamepad mr-1" aria-hidden="true"></span>{txt} All the clinic simulators are in the {HUB}.</p>\n' + t[i:]
    open(f, 'w', encoding='utf-8').write(t); n += 1
print('pointers', n)
def edit(f, fn):
    t = open(f, encoding='utf-8').read(); o = t; t = fn(t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); print('edited', f)
NB = '<a class="dr-tile" href="neuro-ophthalmology-bedside-examination-simulator.html"><strong>Bedside neuro-ophthalmology simulator</strong><span>11 cases: confrontation fields, colour, Amsler, pupils</span></a>'
edit('diagnostics-lab.html', lambda t: t if 'childrens-eye-examination-simulator.html' in t else t.replace(NB, NB + '<a class="dr-tile" href="childrens-eye-examination-simulator.html"><strong>Children’s eye examination simulator</strong><span>10 cases: red reflex, fixation, gratings, ROP</span></a>', 1))
NL = '<li><a href="neuro-ophthalmology-bedside-examination-simulator.html">Bedside neuro-ophthalmology (11 cases)</a></li>'
edit('surgery-simulator.html', lambda t: t if 'childrens-eye-examination-simulator.html' in t else t.replace(NL, NL + '<li><a href="childrens-eye-examination-simulator.html">Children’s eye examination (10 cases)</a></li>', 1))
NA = a('neuro-ophthalmology-bedside-examination-simulator.html', 'bedside neuro-ophthalmology (11)') + ', '
for f in ['ophthalmology.html', 'for-pg-residents.html']:
    edit(f, lambda t: t if 'childrens-eye-examination-simulator.html' in t else t.replace(NA, NA + a('childrens-eye-examination-simulator.html', 'children’s eye examination (10)') + ', ', 1))
