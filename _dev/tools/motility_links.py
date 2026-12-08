# Links to the strabismus and motility simulator (idempotent)
import os, re, sys
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
U = 'strabismus-motility-syndromes-simulator.html'
A = f'<a href="{U}" style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500">'
def note(txt): return f'<p class="grad-note" id="sim-ptr3"><span class="fa fa-gamepad mr-1" aria-hidden="true"></span>{txt}</p>'
PTR = {
 'cnpalsies.html': f'Watch third, fourth and sixth nerve palsies move through the nine gazes, with the head tilt test, in the {A}strabismus and motility simulator</a>.',
 'ino.html': f'See an INO (adduction lag, abducting nystagmus, preserved convergence) in the {A}strabismus and motility simulator</a>.',
 'myasthenia-gravis-eye.html': f'Try the fatigable ptosis and the ice pack test in the {A}strabismus and motility simulator</a>.',
 'thyroid-eye-disease.html': f'Examine lid retraction, lid lag and restricted elevation in the {A}strabismus and motility simulator</a>.',
 'convergence-insufficiency-excess.html': f'Compare convergence insufficiency, high AC/A esotropia and intermittent exotropia in the {A}strabismus and motility simulator</a>.',
 'diplopia-approach.html': f'Practise the approach on 19 patients in the {A}strabismus and motility simulator</a>: nine gazes, cover, head tilt, pupils and near.',
 'esotropia-exotropia-types.html': f'See infantile, accommodative, high AC/A, intermittent and V-pattern squints move in the {A}strabismus and motility simulator</a>.',
 'ocular-motility-made-easy.html': f'Put it into practice: move a penlight through the nine gazes on 19 patients in the {A}strabismus and motility simulator</a>.',
 'osce-paediatric-strabismus.html': f'Rehearse the motility station in the {A}strabismus and motility simulator</a> (19 cases).',
 'practical-exam-case-squint.html': f'Rehearse the motility examination in the {A}strabismus and motility simulator</a> (19 cases).',
 'strabismus.html': f'Practise diagnosing Duane, Brown, nerve palsies and other motility disorders in the {A}strabismus and motility simulator</a>.',
 'strabismuslectures.html': f'Practise diagnosing Duane, Brown, nerve palsies and other motility disorders in the {A}strabismus and motility simulator</a>.',
 'strabismus-measurement-reference.html': f'Measure deviations in each gaze on 19 patients in the {A}strabismus and motility simulator</a>.',
 'strabismus-surgery-basics.html': f'Diagnose before you operate: 19 motility cases in the {A}strabismus and motility simulator</a>.',
 'mbbs-squint-amblyopia.html': f'See squints and nerve palsies move in the {A}strabismus and motility simulator</a>.',
 'orthoptics-m5-concomitant-strabismus.html': f'Practise on infantile, accommodative, intermittent and V-pattern squints in the {A}strabismus and motility simulator</a>.',
 'orthoptics-m6-paralytic-strabismus-nerve-palsies.html': f'Practise on nerve palsies, Duane, Brown, INO and myasthenia in the {A}strabismus and motility simulator</a>.',
 'cover-test-simulator.html': f'Next: watch the eyes move through all nine gazes in the {A}strabismus and motility simulator</a> (Duane, Brown, nerve palsies and more).',
 'strabismus-surgery-steps-simulator.html': f'Diagnose first: 19 motility cases in the {A}strabismus and motility simulator</a>.',
 'orthoptics-study-course.html': f'Practise motility examination on 19 cases in the {A}strabismus and motility simulator</a>.',
}
n = 0
for f, txt in PTR.items():
    t = open(f, encoding='utf-8').read()
    if 'id="sim-ptr3"' in t: continue
    if '<p class="lead"' in t: i = t.index('</p>', t.index('<p class="lead"')) + 4
    else: i = t.index('<h2', t.index('<div class="text'))
    t = t[:i] + '\n' + note(txt) + '\n' + t[i:]; open(f, 'w', encoding='utf-8').write(t); n += 1
print('pointers', n)
def edit(f, fn):
    t = open(f, encoding='utf-8').read(); o = t; t = fn(t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); print('edited', f)
# Diagnostics Lab tile after the cover test tile
TILE = f'<a class="dr-tile" href="{U}"><strong>Strabismus and motility simulator</strong><span>19 cases: nine gazes, cover, head tilt, pupils; diagnose and manage</span></a>'
edit('diagnostics-lab.html', lambda t: t if U in t else t.replace('<span>9 squints to diagnose and measure with prisms</span></a>', '<span>9 squints to diagnose and measure with prisms</span></a>' + TILE, 1))
# Surgery simulator hub: clinic list
edit('surgery-simulator.html', lambda t: t if U in t else re.sub(r'(<li><a href="cover-test-simulator.html">[^<]*</a></li>)', lambda m: m.group(1) + f'<li><a href="{U}">Strabismus and motility (19 cases)</a></li>', t, count=1))
# Blog home and residents page: mention in the simulator notes
for f in ['ophthalmology.html', 'for-pg-residents.html']:
    S = ' style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'; o = f'<a href="cover-test-simulator.html"{S}>cover test</a>, '
    edit(f, lambda t: t if U in t else t.replace(o, o + f'<a href="{U}"{S}>strabismus and motility (19 cases)</a>, ', 1))
