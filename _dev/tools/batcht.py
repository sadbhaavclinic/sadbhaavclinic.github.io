# Everyday clinic gaps (2026-12-18): CME after cataract, PCV, steroid-induced glaucoma, toxic optic neuropathy, vitreous haemorrhage.
# Usage: python3 -I batcht.py   (then register these pages, hubsync, selfhost_heads)
import sys, re
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
import batchd as D
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
DATE = '2026-12-18'
PAGES = [
 dict(file='cystoid-macular-oedema-after-cataract-surgery.html', content='h11-cme.html', hub='lens', aud='PO',
  title='Cystoid Macular Oedema After Cataract Surgery (Irvine-Gass): Risk, PREMED Prevention, Diagnosis and Treatment (with Quiz)',
  short='CME After Cataract Surgery',
  desc='Pseudophakic cystoid macular oedema (Irvine-Gass syndrome): timing, risk factors, prevention from the ESCRS PREMED trial for diabetic and non-diabetic eyes, OCT and FFA diagnosis, telling it from diabetic macular oedema, a stepwise treatment ladder and a 7-question quiz.',
  cards=[{'f': 'Typical onset of Irvine-Gass CME', 'b': ['4–12 weeks after surgery, peak about 6 weeks']},
         {'f': 'PREMED, non-diabetic eyes', 'b': ['NSAID plus steroid: about 1.5% CME at 12 weeks', 'Bromfenac alone 3.6%, dexamethasone alone 5.1%']},
         {'f': 'PREMED, diabetic eyes', 'b': ['Subconjunctival triamcinolone prevented CME; watch the pressure']},
         {'f': 'FFA sign', 'b': ['Petaloid macular leakage with late disc leakage (hot disc)']},
         {'f': 'First-line treatment', 'b': ['Topical NSAID plus steroid for 4–6 weeks']}],
  sources=['Wielders LHP, Schouten JSAG, Winkens B et al. ESCRS PREMED study report 1: prevention of macular oedema after cataract surgery in non-diabetic patients. J Cataract Refract Surg 2018;44:429-39',
           'Wielders LHP, Schouten JSAG, Winkens B et al. ESCRS PREMED study report 2: prevention of macular oedema after cataract surgery in diabetic patients. J Cataract Refract Surg 2018;44:836-47',
           'EyeWiki (AAO): Pseudophakic cystoid macular oedema (Irvine-Gass syndrome)', 'American Academy of Ophthalmology. Cataract in the Adult Eye Preferred Practice Pattern'],
  related=[('cataract-surgery-uveitis-diabetes.html', 'Cataract surgery in uveitis and diabetes'), ('oct-macula-reference.html', 'OCT macula reference'), ('dme-oct-biomarkers.html', 'DME OCT biomarkers'),
           ('ivimplants.html', 'Intravitreal implants'), ('posterior-capsule-rupture-simulator.html', 'Posterior capsule rupture simulator'), ('steroid-induced-glaucoma.html', 'Steroid-induced glaucoma')],
  reg=(['L', 'R'], ['H', 'I', 'Q'], 'PO'), link='Cystoid macular oedema after cataract surgery',
  on=['cataract-surgery-uveitis-diabetes.html', 'oct-macula-reference.html', 'dme-oct-biomarkers.html', 'difficult-cataract-surgery-tips.html', 'posterior-capsule-rupture-simulator.html', 'md-ophthalmology-theory-questions-lens-cataract.html', 'ivimplants.html']),
 dict(file='polypoidal-choroidal-vasculopathy-pcv.html', content='h12-pcv.html', hub='retina', aud='PO',
  title='Polypoidal Choroidal Vasculopathy (PCV): Signs, ICG and OCT Criteria, EVEREST II, PLANET and Treatment (with Quiz)',
  short='Polypoidal Choroidal Vasculopathy',
  desc='Polypoidal choroidal vasculopathy in Indian and Asian patients: clinical signs, ICG angiography, the 2020 OCT-based criteria without ICG, the pachychoroid link, anti-VEGF treat-and-extend, PDT combination (EVEREST II, PLANET), submacular haemorrhage displacement and a 6-question quiz.',
  cards=[{'f': 'PCV components', 'b': ['Branching neovascular network plus polypoidal lesions (type 1 CNV)']},
         {'f': 'Reference test', 'b': ['ICG angiography']},
         {'f': 'Non-ICG OCT major criteria', 'b': ['Sub-RPE ring-like lesion', 'Complex RPE elevation on en face OCT', 'Sharp-peaked PED']},
         {'f': 'EVEREST II', 'b': ['Ranibizumab plus PDT: better vision and polyp closure than ranibizumab alone']},
         {'f': 'Massive submacular haemorrhage', 'b': ['Pneumatic displacement with or without tPA, early']}],
  sources=['Cheung CMG, Lai TYY, Teo K et al. Polypoidal choroidal vasculopathy: consensus nomenclature and non-indocyanine green angiograph diagnostic criteria from the Asia-Pacific Ocular Imaging Society PCV Workgroup. Ophthalmology 2021;128:443-52',
           'Koh A, Lai TYY, Takahashi K et al. Efficacy and safety of ranibizumab with or without verteporfin photodynamic therapy for polypoidal choroidal vasculopathy (EVEREST II). JAMA Ophthalmol 2017;135:1206-13',
           'Lee WK, Iida T, Ogura Y et al. Efficacy and safety of intravitreal aflibercept for polypoidal choroidal vasculopathy in the PLANET study. JAMA Ophthalmol 2018;136:786-93',
           'EyeWiki (AAO): Polypoidal choroidal vasculopathy'],
  related=[('icga.html', 'ICG angiography indications'), ('amd.html', 'Age-related macular degeneration'), ('cscr.html', 'Central serous chorioretinopathy'),
           ('treat-and-extend-anti-vegf.html', 'Treat-and-extend anti-VEGF'), ('landmark-trials-amd.html', 'Landmark trials in AMD'), ('anti-vegf-clinic-oct-decision-simulator.html', 'Anti-VEGF clinic simulator')],
  reg=(['R'], ['H', 'I', 'Q'], 'PO'), link='Polypoidal choroidal vasculopathy (PCV)',
  on=['icga.html', 'amd.html', 'cscr.html', 'treat-and-extend-anti-vegf.html', 'landmark-trials-amd.html', 'anti-vegf-clinic-oct-decision-simulator.html', 'md-ophthalmology-theory-questions-retina.html']),
 dict(file='steroid-induced-glaucoma.html', content='h13-steroid-glaucoma.html', hub='glaucoma', aud='POT',
  title='Steroid-Induced Glaucoma: Responders, Which Steroids Raise Pressure, Monitoring and Treatment (with Quiz)',
  short='Steroid-Induced Glaucoma',
  desc='Steroid-induced pressure rise and glaucoma: Armaly and Becker responders, high-risk groups including children with VKC, relative risk of drops, injections and implants (triamcinolone, Ozurdex, fluocinolone), a monitoring plan, stopping and switching, SLT, depot excision and surgery, and a 7-question quiz.',
  cards=[{'f': 'Steroid responders (Armaly, Becker)', 'b': ['About a third moderate (6–15 mmHg)', 'About 5% high (over 15 mmHg)']},
         {'f': 'Highest-risk groups', 'b': ['POAG and OHT, children, high myopes, family history of glaucoma']},
         {'f': 'Onset with drops', 'b': ['Usually 2–6 weeks']},
         {'f': 'Lower-risk steroids', 'b': ['Loteprednol, fluorometholone, rimexolone']},
         {'f': 'Classic Indian patient', 'b': ['Child with VKC on chemist-bought steroid drops']}],
  sources=['Armaly MF. Statistical attributes of the steroid hypertensive response in the clinically normal eye. Invest Ophthalmol 1965;4:187-97',
           'Becker B. Intraocular pressure response to topical corticosteroids. Invest Ophthalmol 1965;4:198-205',
           'Roberti G, Oddone F, Agnifili L et al. Steroid-induced glaucoma: epidemiology, pathophysiology, and clinical management. Surv Ophthalmol 2020;65:458-72',
           'Boyer DS, Yoon YH, Belfort R et al. Three-year randomized, sham-controlled trial of dexamethasone intravitreal implant in diabetic macular oedema (MEAD). Ophthalmology 2014;121:1904-14'],
  related=[('allergic-conjunctivitis-vkc.html', 'Allergic conjunctivitis and VKC'), ('ivimplants.html', 'Intravitreal implants'), ('eye-steroids-infection-regimens.html', 'Eye steroids and infection regimens'),
           ('steroid-eye-drop-taper-schedule-maker.html', 'Steroid taper schedule maker'), ('glaucoma-medications-chart.html', 'Glaucoma medications chart'), ('target-iop-glaucoma.html', 'Target IOP in glaucoma')],
  reg=(['G'], ['H', 'Q'], 'POT'), link='Steroid-induced glaucoma',
  on=['allergic-conjunctivitis-vkc.html', 'ivimplants.html', 'eye-steroids-infection-regimens.html', 'steroid-eye-drop-taper-schedule-maker.html', 'lens-induced-secondary-glaucoma.html', 'md-ophthalmology-theory-questions-glaucoma.html']),
 dict(file='toxic-optic-neuropathy-ethambutol-methanol.html', content='h14-toxic-on.html', hub='neuro', aud='POT',
  title='Toxic Optic Neuropathy: Ethambutol Screening, Methanol Poisoning and Other Drugs (with Quiz)',
  short='Toxic Optic Neuropathy',
  desc='Toxic and nutritional optic neuropathy: the common pattern, ethambutol dose and risk, onset, OCT signs and a screening plan for TB patients, methanol poisoning from illicit liquor and its emergency treatment, linezolid, amiodarone, B12 and tobacco-alcohol amblyopia, and a 7-question quiz.',
  cards=[{'f': 'Toxic optic neuropathy pattern', 'b': ['Bilateral, painless, central and colour vision first', 'Central or centrocaecal scotomas']},
         {'f': 'Ethambutol risk by dose', 'b': ['Under 1% at 15 mg/kg/day; rises with dose, kidney disease and age']},
         {'f': 'Ethambutol screening', 'b': ['Baseline, then monthly acuity, colour vision and Amsler grid']},
         {'f': 'Methanol toxic metabolite', 'b': ['Formic acid; treat with fomepizole or ethanol, bicarbonate, haemodialysis']},
         {'f': 'Other drugs to ask about', 'b': ['Linezolid, amiodarone, isoniazid; check B12']}],
  sources=['EyeWiki (AAO): Ethambutol optic neuropathy; Toxic and nutritional optic neuropathy', 'Chamberlain PD, Sadaka A, Berry S, Lee AG. Ethambutol optic neuropathy. Curr Opin Ophthalmol 2017;28:545-51',
           'Sharma P, Sharma R. Toxic optic neuropathy. Indian J Ophthalmol 2011;59:137-41', 'Zakharov S, Pelclova D, Diblik P et al. Long-term visual damage after acute methanol poisonings. Clin Toxicol 2015;53:884-92'],
  related=[('optic-neuritis-vs-naion-vs-aaion.html', 'Optic neuritis vs NAION vs AAION'), ('hereditary-compressive-optic-neuropathy.html', 'Hereditary and compressive optic neuropathy'), ('colour-vision-testing-guide.html', 'Colour vision testing guide'),
           ('oct-disc-glaucoma-reference.html', 'OCT disc reference'), ('visual-field-reference.html', 'Visual field reference'), ('granulomatous-uveitis-tb-sarcoid-syphilis.html', 'TB, sarcoid and syphilis uveitis')],
  reg=(['N'], ['H', 'Q'], 'POT'), link='Toxic optic neuropathy: ethambutol and methanol',
  on=['optic-neuritis-vs-naion-vs-aaion.html', 'hereditary-compressive-optic-neuropathy.html', 'colour-vision-testing-guide.html', 'opticneuritis.html', 'granulomatous-uveitis-tb-sarcoid-syphilis.html', 'md-ophthalmology-theory-questions-neuro-ophthalmology.html']),
 dict(file='vitreous-haemorrhage-causes-work-up.html', content='h15-vh.html', hub='retina', aud='POT',
  title='Vitreous Haemorrhage: Causes, B-scan Work-up and When to Operate (with Quiz)',
  short='Vitreous Haemorrhage Work-up',
  desc='Vitreous haemorrhage work-up: causes from diabetic retinopathy and PVD tears to vein occlusion, Eales and Terson syndrome, history and examination, B-scan signs of PVD, tear and detachment, management by situation including DRCR Protocol AB, and a 7-question quiz.',
  cards=[{'f': 'First question in any vitreous haemorrhage', 'b': ['Is there a tear or detachment behind it? B-scan if no view']},
         {'f': 'Retinal detachment on B-scan', 'b': ['Bright, thick, attached at disc and ora; 100% A-scan spike']},
         {'f': 'Protocol AB (diabetic VH)', 'b': ['Aflibercept vs vitrectomy: similar vision at 2 years', 'Rebleeds 49% vs 15%']},
         {'f': 'Young man, peripheral sheathing and non-perfusion', 'b': ['Eales disease; ask about TB']},
         {'f': 'Early vitrectomy', 'b': ['Detachment, possible tear, trauma, amblyopic child, only eye']}],
  sources=['Antoszyk AN, Glassman AR, Beaulieu WT et al. Effect of intravitreous aflibercept vs vitrectomy with panretinal photocoagulation on vision in vitreous haemorrhage from proliferative diabetic retinopathy (DRCR Protocol AB). JAMA 2020;324:2383-95',
           'Spraul CW, Grossniklaus HE. Vitreous haemorrhage (review). Surv Ophthalmol 1997;42:3-39', 'Royal College of Ophthalmologists. Posterior vitreous detachment and retinal tears: commissioning guidance', 'EyeWiki (AAO): Vitreous haemorrhage'],
  related=[('bscan-ultrasound-patterns.html', 'B-scan patterns'), ('ppvrebleed.html', 'Vitreous haemorrhage after vitrectomy'), ('diabetic-retinopathy-treatment.html', 'Diabetic retinopathy treatment'),
           ('eales.html', 'Eales disease'), ('retinal-detachment-guide.html', 'Retinal detachment guide'), ('landmark-trials-diabetic-retinopathy.html', 'Landmark trials in diabetic retinopathy')],
  reg=(['R'], ['H', 'I', 'E', 'Q'], 'POT'), link='Vitreous haemorrhage: causes and work-up',
  on=['bscan-ultrasound-patterns.html', 'ppvrebleed.html', 'diabetic-retinopathy-treatment.html', 'eales.html', 'retinal-detachment-guide.html', 'landmark-trials-diabetic-retinopathy.html', 'valsalva-terson-purtscher-retinopathy.html', 'md-ophthalmology-theory-questions-retina.html']),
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
