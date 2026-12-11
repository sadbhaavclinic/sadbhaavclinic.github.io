# LASIK and PRK tips and tricks (2026-12-11). Usage: python3 -I batchn.py
import sys, re
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
P = dict(file='lasik-prk-tips-optical-zone-mitomycin-c.html', content='h2-lasik-prk-tips.html', hub='cornea', aud='PO',
 title='LASIK and PRK Tips and Tricks: Optical Zone, Fluence Test, PRK, Mitomycin C, Regression and Enhancements',
 short='LASIK and PRK Tips and Tricks',
 desc='Practical pearls for new refractive surgeons: choosing the optical zone, the excimer fluence test, nomograms, PRK pain control and a mitomycin C guide, screening pearls, regression and enhancements (when and how, flap lift or PRK on the flap), follow-up and red flags.',
 cards=[{"f": "Munnerlyn ablation depth", "b": ["Depth (µm) ≈ OZ (mm)² × D ÷ 3", "-6 D: about 72 µm at 6.0 mm, 85 µm at 6.5 mm"]},
        {"f": "When to choose a larger optical zone", "b": ["Large night pupil, low correction, hyperopia, higher astigmatism"]},
        {"f": "Tissue short even at 6.0 mm OZ", "b": ["Change the operation (PRK, phakic IOL), not the zone"]},
        {"f": "Failed fluence test", "b": ["Repeat once with a new card; if it fails again, do not treat"]},
        {"f": "Undercorrection from the bed", "b": ["Pooled fluid; a long wait dries the bed and overcorrects"]},
        {"f": "MMC for PRK", "b": ["0.02% (0.2 mg/mL), 12-30 s for prevention, then rinse with cold BSS", "Ablation over about 75 µm or more than about -6 D"]},
        {"f": "Topical NSAID after PRK", "b": ["Only 1-3 days and never without a steroid (sterile infiltrates)"]},
        {"f": "Anaesthetic drops to take home", "b": ["Never: non-healing defects and melts"]},
        {"f": "Myopic shift with rising irregular astigmatism after LASIK", "b": ["Think ectasia: no enhancement"]},
        {"f": "Earliest enhancement", "b": ["3 months, longer for high and hyperopic corrections, with 2 stable refractions"]},
        {"f": "Old LASIK flap needing enhancement", "b": ["Surface ablation on the flap with mitomycin C rather than a late lift"]},
        {"f": "Bed limit for enhancement", "b": ["At least 250 µm or 50% of the original thickness, whichever is greater"]}],
 sources=['Moshirfar M et al. Comparison of 6.0 mm versus 6.5 mm optical zone on visual outcomes after LASIK. J Clin Med 2021;10:3776',
          'Munnerlyn CR, Koons SJ, Marshall J. Photorefractive keratectomy: a technique for laser refractive surgery. J Cataract Refract Surg 1988;14:46-52',
          'ZEISS MEL 90 brochure, US Professional Use Information (FDA P060004/S006) and Fluence Test Card Set product information',
          'Seider MI, McLeod SD, Porco TC, Schallhorn SC. The effect of procedure room temperature and humidity on LASIK outcomes. Ophthalmology 2013;120:2204-8',
          'Management of pain after photorefractive keratectomy: a report by the American Academy of Ophthalmology. Ophthalmology 2023;130:87-98',
          'Virasch VV, Majmudar PA, Epstein RJ et al. Reduced application time for prophylactic mitomycin C in photorefractive keratectomy. Ophthalmology 2010',
          'EyeWiki (AAO): Mitomycin C for haze prophylaxis',
          'Majmudar PA. Mitomycin C in PRK. CRST, April 2023',
          'Manche E, Davis EA, Dhaliwal DK. Before enhancing post-LASIK patients. Review of Ophthalmology, October 2020',
          'Montagu-Pettersen P, in: MEL 90 excimer laser. CRST Europe supplement, August 2014 (PRESBYOND zone)'],
 related=[('lasik-microkeratome-ring-selection-mel-90-tips.html', 'LASIK flap guide: microkeratome rings and MEL 90'), ('refractive-surgery-calculator.html', 'Refractive surgery calculator'),
          ('mitomycin-c-5fu-preparation-guide.html', 'Mitomycin C preparation guide'), ('lasik-prk-smile-silk-surgery-simulator.html', 'LASIK, PRK, SMILE and SILK simulator'),
          ('refractive-surgery-residents.html', 'Refractive surgery for residents'), ('refractive-laser-platforms-wavelight-visx-nidek-tips.html', 'Refractive laser platform tips'), ('smile-silk-lenticule-extraction-tips.html', 'Lenticule extraction tips: SMILE, SILK, CLEAR'), ('lasik-treatment.html', 'LASIK treatment (patient page)')])
if __name__ == '__main__':
    G.build(SITE, P, TPL)
    f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
    t = t.replace('Last updated: November 2026', 'Last updated: December 2026').replace('"datePublished": "2026-11-23"', '"datePublished": "2026-12-11"').replace('"dateModified": "2026-11-23"', '"dateModified": "2026-12-11"')
    open(f, 'w', encoding='utf-8').write(t)
    from selfhost_heads import share_block, page_url, page_title
    t = open(f, encoding='utf-8').read(); t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(P['file'], t), page_title(t), True), t, count=1, flags=re.S)
    open(f, 'w', encoding='utf-8').write(t)
