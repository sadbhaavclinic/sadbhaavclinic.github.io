# Lenticule Extraction Tips (2026-12-11). Usage: python3 -I batchp.py
import sys, re
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
P = dict(file='smile-silk-lenticule-extraction-tips.html', content='h4-lenticule.html', hub='cornea', aud='PO',
 title='Lenticule Extraction Tips: SMILE, SMILE pro, SILK, CLEAR and SmartSight for New Surgeons',
 short='Lenticule Extraction Tips',
 desc='Practical tips for starting lenticule extraction (KLEx): the platforms (ZEISS SMILE and SMILE pro, J&J SILK on ELITA, Ziemer CLEAR, SCHWIND SmartSight), case selection, docking, suction-loss rules, anterior-plane-first dissection, the white ring sign, complications and enhancements.',
 cards=[{'f': 'SMILE suction loss before about 10% of the lenticule cut', 'b': ['Re-dock and restart']}, {'f': 'SMILE suction loss after about 10% of the lenticule cut', 'b': ['Convert: femto-LASIK or surface ablation']}, {'f': 'Suction loss during a side cut', 'b': ['Re-dock and repeat, reducing that diameter by about 0.2-0.4 mm']}, {'f': 'Which plane to dissect first', 'b': ['Anterior plane (cap side) first, then posterior']}, {'f': 'White ring sign', 'b': ['Ring beneath the dissector in the anterior plane, above it in the posterior plane']}, {'f': 'SILK lenticule shape', 'b': ['Biconvex']}, {'f': 'Whole lenticule retained', 'b': ['Convert the cap to a flap (CIRCLE) and remove it']}],
 sources=['Titiyal JS, Kaur M, Shaikh F et al. Small incision lenticule extraction (SMILE) techniques: patient selection and perspectives. Clin Ophthalmol 2018;12:1685-99', 'Jacob S. Handling KLEx complications. EuroTimes (ESCRS), report from AAO 2025', 'ZEISS VISUMAX 800 brochure (SMILE pro, CentraLign, OcuLign, CIRCLE)', 'Mehta JS; Pradhan KR, Arba Mosquera S. New lenticule extraction platforms (CLEAR, SmartSight). CRST, February 2021', 'Lenticule extraction gaining fans (Shetty, Sekundo). EuroTimes (ESCRS), February 2024', 'Smooth as SILK: ESCRS 2025 symposium report. The Ophthalmologist, October 2025 (sponsored by Johnson & Johnson)', 'EyeWiki (AAO): Keratorefractive lenticule extraction (KLEx) surgeries'],
 related=[('lasik-prk-smile-silk-surgery-simulator.html', 'LASIK, PRK, SMILE and SILK simulator'), ('refractive-laser-platforms-wavelight-visx-nidek-tips.html', 'Refractive laser platform tips'), ('lasik-prk-tips-optical-zone-mitomycin-c.html', 'LASIK and PRK tips and tricks'), ('lasik-microkeratome-ring-selection-mel-90-tips.html', 'LASIK flap guide'), ('refractive-surgery-residents.html', 'Refractive surgery for residents'), ('lasik-treatment.html', 'LASIK treatment (patient page)')])
if __name__ == '__main__':
    G.build(SITE, P, TPL)
    f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
    t = t.replace('Last updated: November 2026', 'Last updated: December 2026').replace('"datePublished": "2026-11-23"', '"datePublished": "2026-12-11"').replace('"dateModified": "2026-11-23"', '"dateModified": "2026-12-11"')
    open(f, 'w', encoding='utf-8').write(t)
    from selfhost_heads import share_block, page_url, page_title
    t = open(f, encoding='utf-8').read(); t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(page_url(P['file'], t), page_title(t), True), t, count=1, flags=re.S)
    open(f, 'w', encoding='utf-8').write(t)
