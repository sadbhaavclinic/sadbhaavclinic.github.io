import sys,re,json
site,content_path,out=sys.argv[1:4]
t=open(f'{site}/slitlamplaserlens.html',encoding='utf-8').read()
body=open(content_path,encoding='utf-8').read()
OLD_T='Slit-Lamp Laser Lenses: Magnification and Spot Size Factors'
NEW_T='Ophthalmic Examination Lenses: 90D to 20D, Gonioscopy and Laser Lenses Compared'
OLD_D='Slit-lamp laser contact lenses compared: image magnification and laser spot factors for Goldmann, Mainster, Area Centralis, SuperQuad, plus Abraham and Wise lenses.'
NEW_D='Slit-lamp, BIO, gonioscopy and laser lenses compared: field, magnification, laser spot factors, pros and cons, and India and US prices, from 90D and SuperQuad 160 to 20D.'
def rep(a,b,count=None):
    global t
    n=t.count(a)
    assert n>0,a[:60]
    if count is not None: assert n==count,(a[:60],n)
    t=t.replace(a,b)
rep('slitlamplaserlens.html','ophthalmic-examination-lenses.html')
rep(OLD_D,NEW_D)
rep(OLD_T,NEW_T)
rep('"name": "Slit Lamp Laser Lens"','"name": "Ophthalmic Examination Lenses"',1)
rep('"dateModified": "2026-10-26"','"datePublished": "2026-11-22",\n  "dateModified": "2026-11-23"',1)
# hero image
t,n=re.subn(r'\s*<p>\s*<img src="images/slitlamplaserlens\.jpeg"[^>]*>\s*</p>','',t); assert n==1
rep('Last updated: October 2026','Last updated: November 2026',1)
rep('Updated October 2026','Updated November 2026',1)
# body
a=t.index('<span id="grad-start"></span>')+len('<span id="grad-start"></span>')
b=t.index('<div class="selftest"')
t=t[:a]+'\n'+body+'\n'+t[b:]
cards=[
 {"f":"Wider field vs magnification","b":["As lens power or field rises, magnification falls and working distance shortens","SuperQuad 160: 160°/165°, 0.50× image, 2.0× laser spot","Mainster Wide Field: 118°/127°, 0.68×, 1.50×"]},
 {"f":"Non-contact screening lenses","b":["90D: 74°/89°, 0.76×, 7 mm","SuperField: 95°/116°, 0.76×, 7 mm","Digital Wide Field: 103°/124°, 0.72×, 4–5 mm","Super VitreoFundus: 103°/124°, 0.57×, pupils 3–4 mm"]},
 {"f":"20D vs Pan Retinal 2.2","b":["20D: 46°/60°, 3.13×, 50 mm","Pan Retinal 2.2: 56°/73°, 2.68×, 40 mm (about 10 mm shorter)","40D: 69°/90°, 1.67×, 20 mm, children and ROP"]},
 {"f":"Why gonioscopy needs a lens","b":["Light from the angle exceeds the critical angle (about 46°) at the tear film–air interface","Total internal reflection hides the angle","The lens replaces that interface"]},
 {"f":"Four-mirror vs Goldmann gonio lens","b":["Four-mirror: no gel, quick 360°, allows indentation","Goldmann: stable, best for laser and photos, needs gel, no indentation"]},
 {"f":"Disc size correction factors","b":["90D about 1.3","78D about 1.1","Super 66 1.0","60D 0.88–1.0"]},
 {"f":"Laser spot through a SuperQuad 160","b":["Spot factor 2.0×","200 µm setting gives about 400 µm on the retina","Four times the area: lower the power"]},
 {"f":"Who still needs indirect with depression","b":["Acute flashes/floaters, PVD, vitreous haemorrhage","High myopia; before refractive, ICL or at-risk cataract surgery","Trauma; history of RD; Stickler, Marfan","Any suspicious slit-lamp finding"]},
]
t,n=re.subn(r'(<div class="selftest" data-mode="cards">.*?<script type="application/json">).*?(</script>)',lambda m:m.group(1)+json.dumps(cards,ensure_ascii=False)+m.group(2),t,count=1,flags=re.S); assert n==1
# key sources
src='''<ul style="font-size:14px;">
<li><a href="https://www.volk.com/collections/all-volk-products" target="_blank" rel="noopener">Volk Optical: product pages and prices</a> (slit-lamp, <a href="https://www.volk.com/collections/bio-lenses" target="_blank" rel="noopener">BIO</a>, <a href="https://www.volk.com/collections/gonio-lens" target="_blank" rel="noopener">gonio</a> and <a href="https://www.volk.com/pages/treatment" target="_blank" rel="noopener">treatment</a> lenses)</li>
<li><a href="https://ocularinc.com/products/wide-angle-contact-lenses.html?mode=list" target="_blank" rel="noopener">Ocular Instruments: wide-angle contact lenses</a>, <a href="https://ocularinc.com/products/iridotomy-capsulotomy-lenses.html?mode=list" target="_blank" rel="noopener">iridotomy and capsulotomy lenses</a>, <a href="https://ocularinc.com/products/gonio-lenses/diagnostic-gonio-lenses.html" target="_blank" rel="noopener">gonio lenses</a></li>
<li><a href="https://eyewiki.aao.org/Ophthalmic_Exam_Lenses" target="_blank" rel="noopener">EyeWiki: Ophthalmic Exam Lenses</a> and <a href="https://eyewiki.aao.org/Gonioscopy" target="_blank" rel="noopener">Gonioscopy</a></li>
<li><a href="https://aao.org/disease-review/principles-of-gonioscopy" target="_blank" rel="noopener">AAO: Principles of gonioscopy</a></li>
<li>Garway-Heath DF et al. Vertical cup/disc ratio in relation to optic disc size. <em>Br J Ophthalmol</em> 1998 (disc size correction factors)</li>
<li><a href="https://www.medikabazaar.com/brands/volk" target="_blank" rel="noopener">Medikabazaar: Volk lens listings (India)</a>; Press Information Bureau, GST rate changes effective 22 September 2025</li>
</ul>'''
t,n=re.subn(r'(<h3 class="mt-4" style="color: var\(--brand-accent\);">Key sources</h3>\s*)<ul style="font-size:14px;">.*?</ul>',lambda m:m.group(1)+src,t,count=1,flags=re.S); assert n==1
t=t.replace('ophthalmologists practicing in Gujarat','ophthalmologists practising in Gujarat')
rel='''<ul class="list-unstyled">
          <li><a href="slitlamplaserlens.html">Slit-Lamp Laser Lenses: Magnification and Spot Size Factors</a></li>
          <li><a href="gonioscopy-grading.html">Gonioscopy Grading: Shaffer, Scheie and Spaeth Systems</a></li>
          <li><a href="retinal-detachment-guide.html">Retinal Detachment Guide</a></li>
          <li><a href="fundusdrawing.html">Fundus Drawing Colour Codes</a></li>
  </ul>'''
t,n=re.subn(r'(<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*)<ul class="list-unstyled">.*?</ul>',lambda m:m.group(1)+rel,t,count=1,flags=re.S); assert n==1
open(out,'w',encoding='utf-8').write(t)
