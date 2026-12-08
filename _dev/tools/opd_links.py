# Links to the slit-lamp and fundus simulators and the OPD Simulator hub (idempotent)
import os, re, sys
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
SL = 'slit-lamp-examination-simulator.html'; FD = 'fundus-examination-90d-20d-simulator.html'; HUB = 'opd-simulator.html'
S = ' style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
a = lambda u, t: f'<a href="{u}"{S}>{t}</a>'
sl = lambda: a(SL, 'slit-lamp simulator'); fd = lambda: a(FD, 'fundus 90D/20D simulator')
def note(txt): return f'<p class="grad-note" id="sim-ptr4"><span class="fa fa-gamepad mr-1" aria-hidden="true"></span>{txt}</p>'
PTR = {
 # slit lamp
 'slit-lamp-examination-technique.html': f'Practise each illumination on 18 patients in the {sl()}, then look at the fundus in the {fd()}.',
 'mbbs-red-eye.html': f'Examine conjunctivitis, uveitis, keratitis, scleritis and angle closure yourself in the {sl()}.',
 'allergic-conjunctivitis-vkc.html': f'Evert the lid and find the giant papillae and Trantas dots in the {sl()}.',
 'uveitis.html': f'Count cells and flare in the slit beam on real-looking cases in the {sl()}.',
 'uveitis-made-easy.html': f'Count cells and flare, and compare fine and mutton-fat KPs, in the {sl()}.',
 'osce-uveitis.html': f'Rehearse the anterior-segment station in the {sl()} (18 cases).',
 'granulomatous-uveitis-tb-sarcoid-syphilis.html': f'See mutton-fat KPs and iris nodules in the slit beam in the {sl()}.',
 'mbbs-uveitis-scleritis.html': f'Tell episcleritis from scleritis with phenylephrine, and grade uveitis, in the {sl()}.',
 'scleritis-episcleritis.html': f'Try the phenylephrine blanching test on both conditions in the {sl()}.',
 'microbialkeratitis.html': f'Compare bacterial, fungal and herpetic ulcers in white light and cobalt blue in the {sl()}.',
 'fortified-drops-keratitis.html': f'Diagnose bacterial and fungal keratitis, then choose the drops, in the {sl()}.',
 'dendrites.html': f'Stain a dendrite with fluorescein and test corneal sensation in the {sl()}.',
 'keratoconus.html': f'Find the thinning, Vogt striae and Fleischer ring in the {sl()}.',
 'mbbs-cornea-conjunctiva.html': f'Practise fluorescein staining and corneal ulcers in the {sl()}.',
 'angleclosure.html': f'Grade van Herick and examine an acute angle closure in the {sl()}.',
 'mbbs-cataract.html': f'Grade nuclear and posterior subcapsular cataract in the slit beam and retroillumination in the {sl()}.',
 'osce-cataract.html': f'Rehearse cataract grading with the slit beam and retroillumination in the {sl()}.',
 'practical-exam-case-cataract.html': f'Rehearse cataract grading and PXF in the {sl()}.',
 'pxf.html': f'Find the PXF material and poor dilation in the {sl()}.',
 # fundus
 'indirect-ophthalmoscopy-scleral-depression.html': f'Practise the inverted image and scleral depression with a 20D in the {fd()}.',
 'ophthalmic-examination-lenses.html': f'Try the 90D and the 20D on 18 fundi in the {fd()}.',
 'direct-ophthalmoscopy-practice.html': f'Next step: look at 18 fundi through a 90D and a 20D in the {fd()}.',
 'fundus-examination-optometrists.html': f'Practise with a 90D and a 20D on 18 fundi in the {fd()}.',
 'fundusdrawing.html': f'Practise finding lesions in the inverted image in the {fd()}.',
 'diabetic-retinopathy-guide.html': f'Find NVD, NVE and macular oedema with a 90D in the {fd()}.',
 'mbbs-diabetic-hypertensive-retinopathy.html': f'Look for diabetic and hypertensive retinopathy yourself in the {fd()}.',
 'hypertensive-retinopathy.html': f'Examine malignant hypertension with a 90D in the {fd()}.',
 'amd.html': f'Compare dry AMD with geographic atrophy and wet AMD in the {fd()}.',
 'retinal-vein-occlusion.html': f'Examine CRVO and BRVO with a 90D and red-free light in the {fd()}.',
 'macular-hole-staging.html': f'Try the Watzke–Allen test with the 90D slit beam in the {fd()}.',
 'retinal-detachment-guide.html': f'Find the horseshoe tear with a 20D and scleral depression in the {fd()}.',
 'practical-exam-case-retinal-detachment.html': f'Rehearse the 20D examination for a retinal break in the {fd()}.',
 'papilledema.html': f'Examine papilloedema and the glaucomatous disc with a 90D in the {fd()}.',
 'disc-drusen-vs-papilloedema.html': f'Examine a swollen disc with a 90D in the {fd()}.',
 'poag-ocular-hypertension.html': f'Assess the cup and rim with a 90D in the {fd()}.',
 'cscr.html': f'See the serous detachment in the 90D slit beam in the {fd()}.',
 'ocular-toxoplasmosis.html': f'Examine active toxoplasma retinochoroiditis in the {fd()}.',
 'cmv-retinitis.html': f'Examine CMV retinitis with a 20D in the {fd()}.',
 'choroidal-naevus-vs-melanoma.html': f'Look for the risk factors of a pigmented lesion in the {fd()}.',
}
n = 0
for f, txt in PTR.items():
    if not os.path.exists(f): print('missing', f); continue
    t = open(f, encoding='utf-8').read()
    if 'id="sim-ptr4"' in t or 'theme-clinic' in t: continue
    if '<p class="lead"' in t: i = t.index('</p>', t.index('<p class="lead"')) + 4
    else: i = t.index('<h2', t.index('<div class="text'))
    t = t[:i] + '\n' + note(txt + f' All the clinic simulators are in the {a(HUB, "OPD Simulator")}.') + '\n' + t[i:]
    open(f, 'w', encoding='utf-8').write(t); n += 1
print('pointers', n)
def edit(f, fn):
    t = open(f, encoding='utf-8').read(); o = t; t = fn(t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); print('edited', f)
# Diagnostics Lab: two tiles after the motility tile, and a pointer to the hub
T1 = f'<a class="dr-tile" href="{SL}"><strong>Slit-lamp examination simulator</strong><span>18 cases: conjunctivitis, uveitis, keratitis, scleritis, cataract</span></a>'
T2 = f'<a class="dr-tile" href="{FD}"><strong>Fundus 90D/20D simulator</strong><span>18 cases: DR, AMD, occlusions, macular hole, RD, discs</span></a>'
MOT = '<span>19 cases: nine gazes, cover, head tilt, pupils; diagnose and manage</span></a>'
edit('diagnostics-lab.html', lambda t: t if SL in t else t.replace(MOT, MOT + T1 + T2, 1))
edit('diagnostics-lab.html', lambda t: t if f'href="{HUB}"><strong>' in t or 'id="opd-ptr"' in t else t.replace('<p class="lead">', f'<p class="grad-note" id="opd-ptr"><span class="fa fa-gamepad mr-1" aria-hidden="true"></span>All the clinic simulators, in examination order, are in the {a(HUB, "OPD Simulator")}.</p>\n<p class="lead">', 1))
# Surgery simulator hub: clinic list
edit('surgery-simulator.html', lambda t: t if SL in t else re.sub(r'(<li><a href="strabismus-motility-syndromes-simulator.html">[^<]*</a></li>)', lambda m: m.group(1) + f'<li><a href="{SL}">Slit-lamp examination (18 cases)</a></li><li><a href="{FD}">Fundus with 90D and 20D (18 cases)</a></li>', t, count=1))
edit('surgery-simulator.html', lambda t: t if f'<a href="{HUB}">' in t else t.replace('<p>In the <a href="diagnostics-lab.html">Diagnostics Lab</a>:</p>', f'<p>All of these are gathered in examination order in the <a href="{HUB}">OPD Simulator</a>; they are also in the <a href="diagnostics-lab.html">Diagnostics Lab</a>:</p>', 1))
# Blog home and residents page
MO = f'<a href="strabismus-motility-syndromes-simulator.html"{S}>strabismus and motility (19 cases)</a>, '
for f in ['ophthalmology.html', 'for-pg-residents.html']:
    edit(f, lambda t: t if SL in t else t.replace(MO, MO + a(SL, 'slit lamp (18 cases)') + ', ' + a(FD, 'fundus with 90D/20D (18 cases)') + ', ', 1))
    edit(f, lambda t: t if f'href="{HUB}"{S}' in t else t.replace(MO, a(HUB, 'OPD Simulator') + ': ' + MO, 1))
