# Microkeratome ring selection and MEL 90 tips (2026-12-11). Usage: python3 -I batchm.py
import sys, re
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
P = dict(file='lasik-microkeratome-ring-selection-mel-90-tips.html', content='h1-microkeratome.html', hub='cornea', aud='PO',
 title='LASIK Flap Guide: Choosing the Moria Microkeratome Ring, Stop and Head, MEL 90 Tips and Other Microkeratomes',
 short='Microkeratome Ring Selection and MEL 90 Tips',
 desc='A practical guide for new refractive surgeons: how to choose the Moria M2 and One Use-Plus ring, stop, head and speed from keratometry and corneal diameter, real flap thickness, the pass step by step, flap complications and striae management, ZEISS MEL 90 tips, and notes on Hansatome, Amadeus and Nidek microkeratomes.',
 cards=[{"f": "Moria ring number and flap size", "b": ["Lower ring (-1) gives a bigger flap; higher ring (+1 to +3) a smaller flap", "About 0.5 mm per ring step"]},
        {"f": "Which K for the Moria chart?", "b": ["M2 and M2 Single Use: steepest K", "One Use-Plus plastic rings: average K", "Round to the nearest whole dioptre"]},
        {"f": "Stop value", "b": ["Lower stop = bigger hinge, smaller bed for ablation"]},
        {"f": "Moria Speed 1", "b": ["Slower, slightly thicker flap", "Pachymetry under 530 µm, steepest K over 45 D or suspect cornea"]},
        {"f": "Flat cornea (under about 40 D)", "b": ["Small flap, risk of free cap"]},
        {"f": "Steep cornea (over about 46-48 D)", "b": ["Big flap, risk of buttonhole"]},
        {"f": "Flap diameter must cover", "b": ["The total ablation zone (optical + transition zone) on the laser plan, with the hinge clear"]},
        {"f": "MEL 90 bed limit", "b": ["Residual stromal bed at least 250 µm (labelling); many aim for 300 µm", "PTA under 40%"]},
        {"f": "Buttonhole on the table", "b": ["Do not ablate; lay the flap back, bandage lens", "Later surface ablation with MMC"]},
        {"f": "Macrostriae", "b": ["Full-thickness folds from slippage: lift, refloat and stroke, ideally within 24 hours"]},
        {"f": "Microstriae", "b": ["Fine Bowman folds; negative staining with fluorescein; observe if vision is good"]}],
 sources=['Moria. M2 and M2 Single Use nomogram (ref. 65024) and One Use-Plus plastic-ring nomogram (ref. 65041); Moria refractive product brochure (moria-surgical.com)',
          'Karabela Y, Muftuoglu O, Kaya F. Corneal flap thickness with the Moria M2 single-use head 90 microkeratome. Clin Ophthalmol 2017;11:487-492',
          'ZEISS MEL 90 brochure and US Professional Use Information (FDA P060004/S006)',
          'Brincker P, Ganesh S, Montagu-Pettersen P. MEL 90 excimer laser. CRST Europe supplement, August 2014',
          'Seider MI, McLeod SD, Porco TC, Schallhorn SC. The effect of procedure room temperature and humidity on LASIK outcomes. Ophthalmology 2013;120:2204-8',
          'Santhiago MR et al. Association between the percent tissue altered and post-LASIK ectasia. Am J Ophthalmol 2014',
          'EyeWiki (AAO): LASIK complications (flap striae, DLK, PISK); Free cap after LASIK',
          'Mechanical microkeratomes (Hansatome and Zyoptix XP): review chapter, Entokey ophthalmology library',
          'Ophthalmology Management. Microkeratome update, September 2004 (Amadeus, Nidek MK-2000)'],
 related=[('lasik-prk-smile-silk-surgery-simulator.html', 'LASIK, PRK, SMILE and SILK simulator'), ('refractive-surgery-calculator.html', 'Refractive surgery calculator'),
          ('topography-keratoconus-screening.html', 'Topography for keratoconus screening'), ('refractive-surgery-residents.html', 'Refractive surgery for residents'),
          ('refractive-surprise-analyser-cataract-lasik-prk.html', 'Refractive surprise analyser'), ('lasik-prk-tips-optical-zone-mitomycin-c.html', 'LASIK and PRK tips and tricks'), ('refractive-laser-platforms-wavelight-visx-nidek-tips.html', 'Refractive laser platform tips'), ('lasik-treatment.html', 'LASIK treatment (patient page)')])
if __name__ == '__main__':
    G.build(SITE, P, TPL); print('built', P['file'])
    f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
    t = t.replace('Last updated: November 2026', 'Last updated: December 2026').replace('"datePublished": "2026-11-23"', '"datePublished": "2026-12-11"').replace('"dateModified": "2026-11-23"', '"dateModified": "2026-12-11"')
    open(f, 'w', encoding='utf-8').write(t)
    from selfhost_heads import share_block, page_url, page_title
    t = open(f, encoding='utf-8').read(); t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(P['file'], t), page_title(t), True), t, count=1, flags=re.S)
    open(f, 'w', encoding='utf-8').write(t)
