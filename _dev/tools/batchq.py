# Atypical Microbial Keratitis tips and quiz (2026-12-11). Usage: python3 -I batchq.py
import sys, re
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
P = dict(file='atypical-microbial-keratitis-diagnosis-tips.html', content='h5-atypical-keratitis.html', hub='cornea', aud='PO',
 title='Atypical Microbial Keratitis: Clues, Stains, Culture, Confocal, PCR and Traps (with Quiz)',
 short='Atypical Microbial Keratitis',
 desc='Tips for diagnosing atypical keratitis: fungi (filamentous and yeast), Pythium, Nocardia, non-tuberculous mycobacteria, microsporidia, Acanthamoeba, crystalline keratopathy and herpes mimics, with the clue, stain, culture, confocal and PCR for each, common traps and a 15-question quiz.',
 cards=[{'f': 'Ribbon-like, sparsely septate filaments, right-angle branches; fails antifungals', 'b': ['Pythium: confirm with IKI-H2SO4 or PCR']}, {'f': 'Beaded branching Gram-positive filaments, weakly acid-fast', 'b': ['Nocardia: topical amikacin, no steroid early']},
        {'f': 'Late LASIK interface infiltrates, cracked windshield', 'b': ['Non-tuberculous mycobacteria: Ziehl-Neelsen, Löwenstein-Jensen']}, {'f': 'Coarse raised punctate lesions after mud', 'b': ['Microsporidia: modified trichrome or calcofluor shows spores']},
        {'f': 'Radial keratoneuritis, pain out of proportion', 'b': ['Acanthamoeba: confocal, non-nutrient agar with E. coli overlay, PCR']}, {'f': 'Branching crystals under a graft, quiet eye', 'b': ['Infectious crystalline keratopathy: often viridans streptococci']}],
 sources=['Gurnani B, Kaur K, Agarwal S et al. Pythium insidiosum keratitis: past, present, and future. Ophthalmol Ther 2022;11:1629-53', 'Joseph J, Sridhar MS, Murthy S, Sharma S. Clinical and microbiological profile of microsporidial keratoconjunctivitis in southern India. Ophthalmology 2006;113:531-7',
          'EyeWiki (AAO): Nocardia and the eye; Microsporidia; Infectious crystalline keratopathy', 'Lalitha P, Srinivasan M, Rajaraman R et al. Nocardia keratitis: clinical course and effect of corticosteroids (SCUT). Am J Ophthalmol 2012;154:934-9',
          'Prajna NV et al. The Mycotic Ulcer Treatment Trial (MUTT I). JAMA Ophthalmol 2013;131:422-9'],
 related=[('atypical-keratitis-diagnosis-simulator.html', 'Atypical keratitis diagnosis simulator'), ('microbialkeratitis.html', 'Microbial keratitis work-up'), ('microbial-keratitis-treatment-decision-simulator.html', 'Microbial keratitis treatment simulator'),
          ('acanthamoeba-keratitis.html', 'Acanthamoeba keratitis'), ('ocular-microbiology.html', 'Ocular microbiology'), ('corneal-scraping-culture-simulator.html', 'Corneal scraping simulator')])
if __name__ == '__main__':
    G.build(SITE, P, TPL)
    f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
    t = t.replace('Last updated: November 2026', 'Last updated: December 2026').replace('"datePublished": "2026-11-23"', '"datePublished": "2026-12-11"').replace('"dateModified": "2026-11-23"', '"dateModified": "2026-12-11"')
    open(f, 'w', encoding='utf-8').write(t)
    from selfhost_heads import share_block, page_url, page_title
    t = open(f, encoding='utf-8').read(); t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(P['file'], t), page_title(t), True), t, count=1, flags=re.S)
    open(f, 'w', encoding='utf-8').write(t)
    # one Related Posts line on the existing keratitis articles
    for g in ['microbialkeratitis.html', 'ocular-microbiology.html', 'acanthamoeba-keratitis.html', 'herpes-zoster-ophthalmicus.html', 'dendrites.html', 'practical-exam-case-corneal-ulcer.html']:
        t = open(f'{SITE}/{g}', encoding='utf-8').read()
        if 'href="' + P['file'] + '"' in t: continue
        m = re.search(r'<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*<ul class="list-unstyled">', t)
        if not m: print('no related list', g); continue
        t = t[:m.end()] + '\n          <li><a href="' + P['file'] + '">Atypical microbial keratitis: tips and quiz</a></li>' + t[m.end():]
        open(f'{SITE}/{g}', 'w', encoding='utf-8').write(t); print('related', g)
