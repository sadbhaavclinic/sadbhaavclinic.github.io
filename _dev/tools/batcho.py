# Refractive Laser Platform Tips (2026-12-11). Usage: python3 -I batcho.py
import sys, re
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
P = dict(file='refractive-laser-platforms-wavelight-visx-nidek-tips.html', content='h3-laser-platforms.html', hub='cornea', aud='PO',
 title='Refractive Laser Platform Tips: WaveLight EX500 and FS200, VISX STAR S4 IR and iDesign, Nidek EC-5000, Femto Flap Pearls',
 short='Refractive Laser Platform Tips',
 desc='Platform-specific tips for new refractive surgeons: WaveLight EX500 profiles and Contoura Vision planning, FS200 flaps, J&J STAR S4 IR with iris registration and iDesign, IntraLase iFS, Nidek EC-5000 custom options, SCHWIND and ZEISS in brief, and femtosecond flap problems such as OBL and suction loss.',
 cards=[{'f': 'Axis error of 10 degrees', 'b': ['Leaves about a third of the cylinder uncorrected']}, {'f': 'Contoura Vision planning', 'b': ['Several good matching Topolyzer scans', 'Pick one method (measured, LYRA or Phorcides) and use it consistently']}, {'f': 'iDesign capture', 'b': ['Dim room, natural pupil, repeat until captures agree', 'Wavefront refraction should agree with the manifest']}, {'f': 'Nidek CATz', 'b': ['Topography-guided: irregular or decentred astigmatism, central islands']}, {'f': 'Opaque bubble layer after a femto flap', 'b': ['Lift the flap promptly; wait for it to clear if it hides the pupil']}, {'f': 'Vertical gas breakthrough', 'b': ['Do not lift the flap; reschedule']}],
 sources=['Alcon WaveLight EX500 and FS200 product information; Cummings AB. The WaveLight EX500 excimer laser. CRST Europe, February 2012', 'Rush S, Pickett CJ, Wilson BJ, Rush RB. Topography-guided LASIK: a prospective study evaluating patient-reported outcomes. Clin Ophthalmol 2023;17:2815-24', 'Johnson & Johnson Vision: STAR S4 IR excimer laser and iDESIGN Refractive Studio product information (US labelling)', 'Stanford Laser Eye Center: VISX STAR S4 IR and iFS technology pages', 'Nidek EC-5000 CX III and Navex Quest: CRST Europe, February 2012 (compiled from manufacturer information)', 'ZEISS VISUMAX 800 brochure', 'EyeWiki (AAO): LASIK complications'],
 related=[('lasik-prk-tips-optical-zone-mitomycin-c.html', 'LASIK and PRK tips and tricks'), ('lasik-microkeratome-ring-selection-mel-90-tips.html', 'LASIK flap guide: microkeratome rings and MEL 90'), ('smile-silk-lenticule-extraction-tips.html', 'Lenticule extraction tips: SMILE, SILK, CLEAR'), ('corneal-topography-tips.html', 'How to read corneal topography'), ('lasik-prk-smile-silk-surgery-simulator.html', 'LASIK, PRK, SMILE and SILK simulator'), ('refractive-surgery-residents.html', 'Refractive surgery for residents')])
if __name__ == '__main__':
    G.build(SITE, P, TPL)
    f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
    t = t.replace('Last updated: November 2026', 'Last updated: December 2026').replace('"datePublished": "2026-11-23"', '"datePublished": "2026-12-11"').replace('"dateModified": "2026-11-23"', '"dateModified": "2026-12-11"')
    open(f, 'w', encoding='utf-8').write(t)
    from selfhost_heads import share_block, page_url, page_title
    t = open(f, encoding='utf-8').read(); t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(P['file'], t), page_title(t), True), t, count=1, flags=re.S)
    open(f, 'w', encoding='utf-8').write(t)
