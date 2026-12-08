RAW={
1:"cl opt disp lv opt bv cl post neuro pharm neuro glau bv cl disp pharm opt ant pharm ant pharm disp bv post disp bv glau disp bv pub pub pub ant bv glau opt opt bv pharm ant cl post post bv glau neuro pharm pub pub cl post glau opt",
2:"cl opt opt disp bv cl ant post neuro pharm opt pub pub glau bv disp post cl opt opt bv cl ant ant post glau glau neuro bv pharm pub pub bv post neuro opt opt opt disp ant post post pharm neuro bv pharm lv pub pub pub opt disp opt",
3:"cl disp opt disp disp cl cl bv sci pub ant post glau glau pharm lv pub post opt opt bv cl bv neuro sci ant glau bv glau neuro pharm pub pub post bv opt opt opt disp disp cl bv neuro ant post post glau neuro ant lv pub pub disp",
4:"cl disp lv opt cl bv neuro post glau glau post post pharm disp opt pub ant pub opt opt bv bv bv bv sci sci neuro ant ant post post pharm lv pub opt lv opt opt disp cl bv bv sci sci ant ant post glau glau neuro pharm pub pub",
}
TOP={
 'opt':('1. Visual Optics & Refraction','optics-for-optometrists.html','Optics for optometrists'),
 'disp':('2. Ophthalmic Lenses & Dispensing','spectacle-lens-types-order-guide.html','Spectacle lens types and dispensing'),
 'cl':('3. Contact Lenses','contact-lens-materials-care.html','Contact lens materials and care'),
 'bv':('4–5. Binocular Vision, Paediatrics & Myopia','paediatric-optometry.html','Paediatric optometry'),
 'sci':('6. Anatomy, Physiology & Basic Sciences','visual-optics-schematic-eye.html','Visual optics and the schematic eye'),
 'ant':('7. Anterior Segment Disease','anterior-segment-grading-scales.html','Anterior segment grading scales'),
 'post':('8. Posterior Segment & Retina','fundus-examination-optometrists.html','Fundus examination for optometrists'),
 'glau':('9. Glaucoma','tonometry-for-optometrists.html','Tonometry for optometrists'),
 'neuro':('10. Neuro-Optometry, Pupils & Fields','visual-field-reference.html','Visual field reference card'),
 'pharm':('11. Ocular Pharmacology','diagnostic-drugs-optometry.html','Diagnostic drugs in optometry'),
 'lv':('12. Low Vision','low-vision-assessment.html','Low vision assessment'),
 'pub':('13. Practice, Public Health, Law & Research','community-optometry-law-india.html','Community optometry and law in India'),
}
LABELS={n:dict(zip(range(1,106,2),s.split())) for n,s in RAW.items()}
assert all(len(v)==53 for v in LABELS.values()), [len(v) for v in LABELS.values()]
