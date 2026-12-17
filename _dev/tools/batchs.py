# Blunt trauma set (2026-12-18): posterior segment, traumatic cataract, angle recession, laser/solar retinopathy.
# Usage: python3 -I batchs.py   (then run register for NEW_S, hubsync, selfhost_heads)
import sys, re
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
import batchd as D
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
DATE = '2026-12-18'
PAGES = [
 dict(file='commotio-retinae-choroidal-rupture-retinal-dialysis.html', content='h7-blunt-posterior.html', hub='retina', aud='PO',
  title='Blunt Eye Injury of the Retina: Commotio Retinae, Choroidal Rupture and Retinal Dialysis (with Quiz)',
  short='Commotio, Choroidal Rupture and Dialysis',
  desc='Posterior segment injuries after a blunt blow: commotio retinae and Berlin oedema on OCT, direct and indirect choroidal rupture and late CNV, retinal dialysis and vitreous base avulsion, sclopetaria and other injuries, the examination and follow-up plan, and an 8-question quiz.',
  cards=[{'f': 'Berlin oedema on OCT', 'b': ['Bright outer retina (ellipsoid and interdigitation zones)', 'Broken ellipsoid zone predicts poor recovery']},
         {'f': 'Indirect choroidal rupture', 'b': ['Crescent concentric to the disc at the posterior pole']},
         {'f': 'Late risk after choroidal rupture', 'b': ['CNV, mostly in the first year; Amsler grid and OCT']},
         {'f': 'Typical traumatic retinal break', 'b': ['Retinal dialysis at the ora; superonasal or inferotemporal', 'Slow detachment; buckle in young eyes']},
         {'f': 'Bucket-handle sign', 'b': ['Avulsion of the vitreous base: marker of blunt trauma']}],
  sources=['EyeWiki (AAO): Choroidal rupture; Commotio retinae; Retinal dialysis', 'Secretan M, Sickenberg M, Zografos L et al. Morphometric characteristics of traumatic choroidal ruptures associated with neovascularization. Retina 1998;18:62-9',
           'Ahn SJ, Woo SJ, Kim KE et al. Optical coherence tomography morphologic grading of macular commotio retinae and its association with anatomic and visual outcomes. Am J Ophthalmol 2013;156:994-1001',
           'Ross WH. Traumatic retinal dialyses. Arch Ophthalmol 1981;99:1371-4', 'Kuhn F, Morris R, Witherspoon CD et al. A standardized classification of ocular trauma (BETT). Ophthalmology 1996;103:240-3'],
  related=[('traumatic-macular-hole.html', 'Traumatic macular hole'), ('retinal-detachment-guide.html', 'Retinal detachment guide'), ('ocular-trauma-score-calculator.html', 'Ocular Trauma Score calculator'),
           ('bscan-ultrasound-patterns.html', 'B-scan patterns'), ('angle-recession-glaucoma.html', 'Angle recession glaucoma'), ('oculartrauma.html', 'Ocular trauma notes')],
  reg=(['R', 'T'], ['H', 'I', 'E', 'Q'], 'PO'), link='Commotio retinae, choroidal rupture and retinal dialysis',
  on=['traumatic-macular-hole.html', 'retinal-detachment-guide.html', 'oculartrauma.html', 'openglobe.html', 'hyphema.html', 'ocular-trauma-score-calculator.html', 'md-ophthalmology-theory-questions-ocular-trauma.html', 'bscan-ultrasound-patterns.html']),
 dict(file='traumatic-cataract-lens-subluxation.html', content='h8-traumatic-cataract.html', hub='lens', aud='PO',
  title='Traumatic Cataract and Lens Subluxation: Signs, Timing of Surgery, Zonular Support and IOL Choice (with Quiz)',
  short='Traumatic Cataract and Lens Subluxation',
  desc='Traumatic cataract and subluxated or dislocated lenses: Vossius ring and rosette cataract, signs of zonular damage, Marfan and homocystinuria look-alikes, when to operate, CTR, segments and hooks, IOL choice without capsule support, children and amblyopia, and an 8-question quiz.',
  cards=[{'f': 'Vossius ring', 'b': ['Iris pigment imprint on the anterior capsule after a blow']},
         {'f': 'Rosette cataract', 'b': ['Flower-shaped cortical opacity along the sutures; blunt trauma']},
         {'f': 'Lens in the anterior chamber', 'b': ['Remove urgently: endothelial damage and pupil block']},
         {'f': 'Zonular loss up to about 4 clock hours', 'b': ['Capsular tension ring; more needs a sutured segment or modified ring']},
         {'f': 'Marfan vs homocystinuria', 'b': ['Marfan: up and out', 'Homocystinuria: down and in']}],
  sources=['EyeWiki (AAO): Traumatic cataract; Ectopia lentis', 'Shah MA, Shah SM, Shah SB et al. Morphology of traumatic cataract: does it play a role in final visual outcome? BMJ Open 2011;1:e000060',
           'Hoffman RS, Snyder ME, Devgan U et al. Management of the subluxated crystalline lens. J Cataract Refract Surg 2013;39:1904-15', 'American Academy of Ophthalmology. Basic and Clinical Science Course, Section 11: Lens and Cataract'],
  related=[('cataract-devices-ctr-malyugin-iris-hooks.html', 'CTR, Malyugin ring and hooks'), ('glued-iol-yamane-scleral-fixation-simulator.html', 'Glued IOL and Yamane simulator'), ('ctr-malyugin-ring-iris-hooks-simulator.html', 'CTR and hooks simulator'),
           ('difficult-cataract-surgery-tips.html', 'Difficult cataract surgery tips'), ('lens-induced-secondary-glaucoma.html', 'Lens-induced glaucomas'), ('angle-recession-glaucoma.html', 'Angle recession glaucoma')],
  reg=(['L', 'T'], ['S', 'H', 'Q'], 'PO'), link='Traumatic cataract and lens subluxation',
  on=['difficult-cataract-surgery-tips.html', 'cataract-devices-ctr-malyugin-iris-hooks.html', 'lens-induced-secondary-glaucoma.html', 'oculartrauma.html', 'openglobe.html', 'glued-iol-yamane-scleral-fixation-simulator.html', 'md-ophthalmology-theory-questions-ocular-trauma.html']),
 dict(file='angle-recession-glaucoma.html', content='h9-angle-recession.html', hub='glaucoma', aud='PO',
  title='Angle Recession Glaucoma: Gonioscopy, Risk After Eye Injury, Follow-up and Treatment (with Quiz)',
  short='Angle Recession Glaucoma',
  desc='Angle recession after blunt eye injury: what tears, gonioscopy signs compared with cyclodialysis and iridodialysis, glaucoma risk and the 180-degree rule, fellow-eye risk, lifelong follow-up, drops to use and avoid, SLT, trabeculectomy with MMC and tubes, and an 8-question quiz.',
  cards=[{'f': 'Angle recession: plane of the tear', 'b': ['Between longitudinal and circular ciliary muscle fibres']},
         {'f': 'Key gonioscopy sign', 'b': ['Wider ciliary body band than the fellow eye']},
         {'f': 'High-risk extent', 'b': ['Over 180 degrees']},
         {'f': 'Fellow eye', 'b': ['About half develop open-angle glaucoma (Tesluk and Spaeth)']},
         {'f': 'Drop to avoid', 'b': ['Pilocarpine: may raise the pressure']}],
  sources=['EyeWiki (AAO): Angle recession glaucoma', 'Kaufman JH, Tolpin DW. Glaucoma after traumatic angle recession: a ten-year prospective study. Am J Ophthalmol 1974;78:648-54',
           'Tesluk GC, Spaeth GL. The occurrence of primary open-angle glaucoma in the fellow eye of patients with unilateral angle-cleavage glaucoma. Ophthalmology 1985;92:904-11',
           'Girkin CA, McGwin G, Long C et al. Glaucoma after ocular contusion: a cohort study of the United States Eye Injury Registry. J Glaucoma 2005;14:470-3',
           'Manners T, Salmon JF, Barron A et al. Trabeculectomy with mitomycin C in the treatment of post-traumatic angle recession glaucoma. Br J Ophthalmol 2001;85:159-63'],
  related=[('gonioscopy-grading.html', 'Gonioscopy grading'), ('gonioscopy-grading-practice.html', 'Gonioscopy grading practice'), ('hyphema.html', 'Traumatic hyphaema'),
           ('lens-induced-secondary-glaucoma.html', 'Lens-induced and secondary glaucomas'), ('ahmed-valve-glaucoma-drainage-device-simulator.html', 'Ahmed valve simulator'), ('glaucoma-medications-chart.html', 'Glaucoma medications chart')],
  reg=(['G', 'T'], ['H', 'K', 'Q'], 'PO'), link='Angle recession glaucoma',
  on=['hyphema.html', 'gonioscopy-grading.html', 'gonioscopy-grading-practice.html', 'lens-induced-secondary-glaucoma.html', 'oculartrauma.html', 'angle.html', 'md-ophthalmology-theory-questions-ocular-trauma.html', 'md-ophthalmology-theory-questions-glaucoma.html']),
 dict(file='laser-pointer-solar-retinopathy.html', content='h10-laser-solar.html', hub='retina', aud='PO',
  title='Laser Pointer and Solar Retinopathy: Light Injuries of the Macula, OCT Signs, Look-alikes and Prevention (with Quiz)',
  short='Laser Pointer and Solar Retinopathy',
  desc='Light injuries of the macula: laser pointer burns (laser classes, green lasers, children), solar and eclipse retinopathy, welding arc and operating microscope injury, OCT signs, look-alikes such as MacTel and AMN, management of holes, haemorrhage and CNV, prevention, and a 7-question quiz.',
  cards=[{'f': 'Hazardous laser classes', 'b': ['Class 3B (5–500 mW) and class 4', 'Many pointers are mislabelled']},
         {'f': 'OCT sign of a light injury', 'b': ['Focal outer retinal defect at the fovea (ellipsoid and interdigitation zones)']},
         {'f': 'Solar retinopathy mechanism', 'b': ['Photochemical (blue and near-UV), usually both eyes']},
         {'f': 'Treatment of the burn', 'b': ['None proven; treat hole, haemorrhage or CNV']}],
  sources=['Linton E, Walkden A, Steeples LR et al. Retinal burns from laser pointers: a risk in children with behavioural problems. Eye 2019;33:492-504',
           'Birtel J, Harmening WM, Krohne TU et al. Retinal injury following laser pointer exposure: a systematic review and case series. Dtsch Arztebl Int 2017;114:831-7',
           'Wu CY, Jansen ME, Andrade J et al. Acute solar retinopathy imaged with adaptive optics, OCT angiography and en face OCT. JAMA Ophthalmol 2018;136:82-5',
           'International Electrotechnical Commission. IEC 60825-1: Safety of laser products, equipment classification'],
  related=[('solar-eclipse-eye-safety-2027.html', 'Solar eclipse eye safety'), ('traumatic-macular-hole.html', 'Traumatic macular hole'), ('oct-macula-reference.html', 'OCT macula reference'),
           ('inherited-retinal-dystrophies.html', 'Inherited retinal dystrophies'), ('commotio-retinae-choroidal-rupture-retinal-dialysis.html', 'Commotio, choroidal rupture and dialysis'), ('amsler-grid-test.html', 'Amsler grid (patient page)')],
  reg=(['R', 'T'], ['H', 'I', 'Q'], 'PO'), link='Laser pointer and solar retinopathy',
  on=['solar-eclipse-eye-safety-2027.html', 'traumatic-macular-hole.html', 'oct-macula-reference.html', 'oculartrauma.html', 'md-ophthalmology-theory-questions-retina.html']),
]
def related_line(g, f, txt):
    t = open(f'{SITE}/{g}', encoding='utf-8').read()
    if 'href="' + f + '"' in t: return
    m = re.search(r'<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*<ul class="list-unstyled">', t)
    if not m: print('  no related list', g); return
    t = t[:m.end()] + '\n          <li><a href="' + f + '">' + txt + '</a></li>' + t[m.end():]
    open(f'{SITE}/{g}', 'w', encoding='utf-8').write(t); print('  related', g)
if __name__ == '__main__':
    from selfhost_heads import share_block, page_url, page_title
    for P in PAGES:
        p = {k: v for k, v in P.items() if k not in ('reg', 'link', 'on')}; p['content'] = D.C(p['content']); G.build(SITE, p, TPL)
        f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
        t = re.sub(r'Last updated: \w+ 2026', 'Last updated: December 2026', t)
        t = re.sub(r'"datePublished": "[0-9-]+"', f'"datePublished": "{DATE}"', t); t = re.sub(r'"dateModified": "[0-9-]+"', f'"dateModified": "{DATE}"', t)
        t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(P['file'], t), page_title(t), True), t, count=1, flags=re.S)
        open(f, 'w', encoding='utf-8').write(t)
    for P in PAGES:
        for g in P['on']: related_line(g, P['file'], P['link'])
