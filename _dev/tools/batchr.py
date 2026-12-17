# Traumatic macular hole guide with decision helper and quiz (2026-12-17). Usage: python3 -I batchr.py
import sys, re
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
import batchd as D
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
P = dict(file='traumatic-macular-hole.html', content='h6-traumatic-mh.html', hub='retina', aud='PO',
 title='Traumatic Macular Hole: Causes, OCT, Spontaneous Closure, When to Operate and Surgery (with Quiz)',
 short='Traumatic Macular Hole',
 desc='Traumatic macular hole after blunt or laser injury: how it forms, the examination checklist, OCT measurements, spontaneous closure rates and predictors, when to observe and when to operate, vitrectomy with ILM peel or inverted flap, prognosis, counselling, an observe-or-operate decision helper and a 10-question quiz.',
 cards=[{'f': 'Spontaneous closure of traumatic macular hole', 'b': ['About 37% (2021 meta-analysis), mostly within 3 months']},
        {'f': 'Closure after vitrectomy', 'b': ['About 90%']},
        {'f': 'Favours spontaneous closure', 'b': ['Young age, small hole, intact ellipsoid zone']},
        {'f': 'Usual observation period', 'b': ['About 3 months with OCT every 2–4 weeks', 'Operate sooner if enlarging, large, or with detachment']},
        {'f': 'Hardest surgical step in a teenager', 'b': ['Inducing a posterior vitreous detachment: stain with triamcinolone, check the periphery']},
        {'f': 'Injuries that limit final vision', 'b': ['Choroidal rupture or RPE damage under the fovea, subretinal blood, optic nerve injury']}],
 sources=['Zhou Q, Feng H, Lv H et al. Vitrectomy vs. spontaneous closure for traumatic macular hole: a systematic review and meta-analysis. Front Med 2021;8:735968',
          'Chen H, Chen W, Zheng K et al. Prediction of spontaneous closure of traumatic macular hole with spectral domain optical coherence tomography. Sci Rep 2015;5:12343',
          'Lei C, Chen L. Traumatic macular hole: clinical management and optical coherence tomography features. J Ophthalmol 2020;4819468',
          'Duker JS, Kaiser PK, Binder S et al. The International Vitreomacular Traction Study Group classification of vitreomacular adhesion, traction, and macular hole. Ophthalmology 2013;120:2611-9',
          'Michalewska Z, Michalewski J, Adelman RA, Nawrocki J. Inverted internal limiting membrane flap technique for large macular holes. Ophthalmology 2010;117:2018-25',
          'Vitrectomy in Small idiopathic MAcuLar hoLe (SMALL) study: conventional ILM peeling versus inverted flap. Eye 2024;38:3334-40'],
 related=[('macular-hole-staging.html', 'Macular hole staging'), ('macular-hole-surgery-simulator.html', 'Macular hole surgery simulator'), ('ocular-trauma-score-calculator.html', 'Ocular Trauma Score calculator'),
          ('oculartrauma.html', 'Ocular trauma notes'), ('hyphema.html', 'Traumatic hyphaema'), ('oct-macula-reference.html', 'OCT macula reference')])
if __name__ == '__main__':
    p = dict(P); p['content'] = D.C(p['content']); G.build(SITE, p, TPL)
    f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
    t = re.sub(r'Last updated: \w+ 2026', 'Last updated: December 2026', t)
    t = re.sub(r'"datePublished": "[0-9-]+"', '"datePublished": "2026-12-17"', t); t = re.sub(r'"dateModified": "[0-9-]+"', '"dateModified": "2026-12-17"', t)
    open(f, 'w', encoding='utf-8').write(t)
    from selfhost_heads import share_block, page_url, page_title
    t = open(f, encoding='utf-8').read(); t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(P['file'], t), page_title(t), True), t, count=1, flags=re.S)
    open(f, 'w', encoding='utf-8').write(t)
    # one Related Posts line on the existing macular hole and trauma articles
    for g in ['macular-hole-staging.html', 'macular-hole-surgery-simulator.html', 'oculartrauma.html', 'openglobe.html', 'hyphema.html', 'iofb-adnexal-trauma.html', 'ocular-trauma-score-calculator.html', 'valsalva-terson-purtscher-retinopathy.html', 'md-ophthalmology-theory-questions-ocular-trauma.html']:
        t = open(f'{SITE}/{g}', encoding='utf-8').read()
        if 'href="' + P['file'] + '"' in t: continue
        m = re.search(r'<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*<ul class="list-unstyled">', t)
        if not m: print('no related list', g); continue
        t = t[:m.end()] + '\n          <li><a href="' + P['file'] + '">Traumatic macular hole: when to wait, when to operate</a></li>' + t[m.end():]
        open(f'{SITE}/{g}', 'w', encoding='utf-8').write(t); print('related', g)
