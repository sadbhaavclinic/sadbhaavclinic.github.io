import re
TOPICS=[
 ('pub','11. Public Health, Law, Ethics & Research','community-optometry-law-india.html','Community optometry and law in India',
  r'sensitivity|specificity|prevalence|odds ratio|number needed|case.control|cohort|randomi[sz]ed|trial design|study design|driving|driv|legal blindness|WHO categor|consent|confidential|guidance|GDPR|ethic|SAFE strategy|vision 2020|negligen|screening programme|p-value|confidence interval|bias|statistic|incidence|relative risk|duty of care|record'),
 ('lv','10. Low Vision & Rehabilitation','low-vision-assessment.html','Low vision assessment',
  r'low vision|magnifier|kestenbaum|telescope|eccentric viewing|M = F/4|charles bonnet|visual rehabilitation|CCTV|reading aid'),
 ('cl','3. Contact Lenses','contact-lens-materials-care.html','Contact lens materials and care',
  r'contact lens|lens wearer|soft lens|rigid lens|RGP|silicone hydrogel|ortho-?k|scleral lens|tear lens|multipurpose solution|\bDk\b|lens care|hydrogel|lens wear'),
 ('disp','2. Ophthalmic Lenses & Dispensing','spectacle-lens-types-order-guide.html','Spectacle lens types and dispensing',
  r'progressive|bifocal|frame|blank size|decentr|anti-reflection|coating|polari[sz]ed|tint|ANSI|ISO 8980|tolerance|lens measure|CR-39|polycarbonate|vertical imbalance|prism thinning|base curve|pantoscopic|fitting height|segment|lens form|high-index|photochromic|safety eyewear|PD\b'),
 ('pharm','9. Ocular Pharmacology','diagnostic-drugs-optometry.html','Diagnostic drugs in optometry',
  r'drug|atropine|cyclopentolate|tropicamide|brimonidine|timolol|beta.blocker|prostaglandin|antibiotic|steroid|aciclovir|topiramate|tamsulosin|hydroxychloroquine|anaesthetic|toxicity|contraindicated|mydriatic|cycloplegi'),
 ('neuro','8. Neuro-Optometry, Pupils & Fields','visual-field-reference.html','Visual field reference card',
  r'pupil|anisocoria|RAPD|optic neuritis|papilloedema|chiasm|pituitary|hemianopia|nystagmus|nerve palsy|third nerve|sixth nerve|fourth nerve|migraine|Horner|Adie|field defect|scotoma|optic neuropathy|disc drusen|Leber|visual field|Humphrey|false positives'),
 ('glau','7. Glaucoma','tonometry-for-optometrists.html','Tonometry for optometrists',
  r'glaucoma|IOP|intraocular pressure|gonioscop|angle closure|tonomet|GAT|Ocular Hypertension Treatment|disc haemorrhage|cup|Krukenberg|pigment dispersion|PAS\b|Schwalbe'),
 ('post','6. Posterior Segment & Retina','fundus-examination-optometrists.html','Fundus examination for optometrists',
  r'retina|macula|AMD|diabetic|CRVO|BRVO|CRAO|cherry-red|vitre|floaters|flashes|detachment|4-2-1|panretinal|photocoagulation|serous|choroid|drusen|ROP|hydroxychloroquine|cystoid|SF6|retinopathy|fundus'),
 ('bv','4. Binocular Vision, Paediatrics & Myopia','paediatric-optometry.html','Paediatric optometry',
  r'esotropia|exotropia|heterophoria|strabism|amblyopi|binocular|vergence|AC/A|convergence|fixation disparity|Worth|stereo|diplopia|child|infant|year-old|myopia control|myopia management|accommodative|squint|cover test|prism adaptation|suppression|leukocoria|white pupil'),
 ('ant','5. Anterior Segment & Ocular Surface','anterior-segment-grading-scales.html','Anterior segment grading scales',
  r'cornea|corneal|keratitis|conjunctiv|blephar|lid|eyelid|dry eye|tear|uveitis|anterior chamber|hyphaema|chemical|keratoconus|cataract|pterygium|limbal|episcleritis|scleritis|herpe|abrasion|chalazion|Sjögren|dry mouth'),
 ('opt','1. Visual Optics & Refraction','optics-for-optometrists.html','Optics for optometrists',
  r'.'),
]
ORDER=['pub', 'lv', 'cl', 'disp', 'bv', 'neuro', 'glau', 'post', 'ant', 'pharm', 'opt']
TOPICS=sorted(TOPICS,key=lambda x:ORDER.index(x[0]))
def classify(q):
    s=q['q']
    for k,t,l,lt,rx in TOPICS:
        if re.search(rx,s,re.I): return k,t,l,lt
