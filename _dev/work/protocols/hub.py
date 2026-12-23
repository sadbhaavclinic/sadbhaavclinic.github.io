# Hub page for the clinical protocols: clinical-protocols.html
from ph import ul
GROUPS = [
 ('em', 'Emergencies and trauma', 'Start here in eye casualty. These protocols begin at triage and the first phone call.',
  ['chemical-eye-injury-protocol.html', 'open-globe-injury-protocol.html', 'corneal-abrasion-foreign-body-protocol.html', 'traumatic-hyphaema-protocol.html',
   'acute-red-eye-triage-protocol.html', 'acute-angle-closure-protocol.html', 'sudden-painless-vision-loss-protocol.html', 'orbital-preseptal-cellulitis-protocol.html',
   'post-cataract-endophthalmitis-protocol.html']),
 ('pa', 'Babies and children', 'Newborn to teenager: screening, timing of surgery and the amblyopia that follows.',
  ['ophthalmia-neonatorum-protocol.html', 'rop-screening-protocol.html', 'congenital-cataract-protocol.html', 'leukocoria-retinoblastoma-protocol.html',
   'congenital-nasolacrimal-duct-obstruction-protocol.html', 'congenital-dacryocystocele-protocol.html', 'periocular-infantile-haemangioma-protocol.html',
   'craniosynostosis-eye-protocol.html']),
 ('co', 'Cornea, lids and external eye', 'Keratitis, allergy and the lid margin, in children and adults.',
  ['microbial-keratitis-protocol.html', 'herpes-zoster-ophthalmicus-protocol.html', 'corneal-graft-rejection-protocol.html', 'allergic-eye-disease-protocol.html', 'blepharokeratoconjunctivitis-protocol.html', 'chalazion-protocol.html']),
 ('ne', 'Neuro-ophthalmology', 'Double vision, swollen discs, concussion and vision loss that does not add up.',
  ['diplopia-protocol.html', 'papilloedema-protocol.html', 'unexplained-vision-loss-protocol.html', 'concussion-vision-triage-protocol.html']),
 ('re', 'Retina', 'Flashes and floaters, diabetic macular oedema, wet AMD and vein occlusion.',
  ['flashes-floaters-retinal-detachment-protocol.html', 'diabetic-macular-oedema-protocol.html', 'wet-amd-protocol.html', 'retinal-vein-occlusion-protocol.html']),
 ('gl', 'Glaucoma and uveitis', 'The suspect, the high pressure and the painful light-sensitive eye. Acute angle closure is under emergencies.',
  ['glaucoma-suspect-ocular-hypertension-protocol.html', 'acute-anterior-uveitis-protocol.html']),
]
EMERG = set(GROUPS[0][3]) | {'concussion-vision-triage-protocol.html', 'ophthalmia-neonatorum-protocol.html', 'leukocoria-retinoblastoma-protocol.html', 'flashes-floaters-retinal-detachment-protocol.html', 'papilloedema-protocol.html', 'herpes-zoster-ophthalmicus-protocol.html', 'corneal-graft-rejection-protocol.html', 'wet-amd-protocol.html'}
def page(ALL):
    by = {P['file']: P for P in ALL}
    o = ['<link rel="stylesheet" href="css/protocols.css?v=20261221">',
         '<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'
         f'<li><strong>{len(ALL)} step-by-step clinical protocols:</strong> each has a flowchart, the checks to do, treatment with doses, follow-up and what to write in the notes.</li>'
         '<li><strong>Read on screen or print:</strong> every protocol has a Print this protocol button that gives a clean A4 page with only the protocol; choose Save as PDF to keep a copy.</li>'
         '<li><strong>Written for Indian eye clinics:</strong> lime and cement injuries, fungal keratitis after farm injuries, chemist-bought steroid drops, RBSK and national ROP screening rules.</li>'
         '<li><strong>Teaching guides, not orders:</strong> adapt each one to the patient, your hospital and your referral routes.</li></ul></div>',
         '<p class="lead">Protocols turn good intentions into the same safe care at 3 a.m. as at 11 a.m. These clinical protocols are written for eye casualty, the everyday eye OPD and the paediatric eye clinic. Each one starts with the red flags, shows the pathway as a flowchart, then sets out the examination, the treatment with doses, follow-up intervals, what to tell the patient and a checklist for the notes. Print one for the casualty wall, save one as a PDF on your phone, or use them to teach new residents and optometrists.</p>',
         '<div class="pp-card"><p style="margin:0"><strong>How to use these protocols.</strong> Open a protocol to read it with links. The <strong>Print this protocol</strong> button on each page prints only the protocol, without menus and sidebars, on A4; choose Save as PDF in the print window to keep a copy on your phone or computer. These protocols are teaching guides written to support, not replace, clinical judgement: adapt each one to the patient, your hospital\'s formulary and local referral routes, and check every dose against the patient\'s weight, age, kidney and liver function and allergies.</p></div>']
    o.append('<p><strong>Jump to:</strong> ' + ' · '.join(f'<a href="#pp-{k}">{h}</a>' for k, h, _, fs in GROUPS if any(f in by for f in fs)) + '</p>')
    for k, h, intro, fs in GROUPS:
        fs = [f for f in fs if f in by]
        if not fs: continue
        o.append(f'<h2 id="pp-{k}" class="grad-section">{h}</h2><p>{intro}</p><div class="pp-grid">')
        for f in fs:
            P = by[f]; t = P['short'].replace(' Protocol', '')
            tag = '<span class="pp-tag em">Urgent pathway</span>' if f in EMERG else '<span class="pp-tag">Clinic pathway</span>'
            o.append(f'<div class="pp-tile">{tag}<p class="pp-tt"><a href="{f}">{t}</a></p><p>{P["blurb"] if P.get("blurb") else P["meta"][0]}.</p>'
                     f'<div class="pp-tl"><a class="pp-btn pri" href="{f}">Open</a><a class="pp-btn" href="{f}#print" title="Opens the protocol and its print window"><span class="fa fa-print" aria-hidden="true"></span> Print</a></div></div>')
        o.append('</div>')
    o.append('<h2 id="pp-more" class="grad-section">More for the clinic</h2>' + ul(
        '<a href="ophthalmic-emergencies.html">Ophthalmic emergencies</a>: the full emergency list with background.',
        '<a href="eye-emergency-drug-dose-calculator.html">Eye emergency drug dose calculator</a>.',
        '<a href="desk-reference.html">Clinic desk reference</a> and <a href="clinic-print-tools.html">clinic print tools</a>.',
        '<a href="steroid-eye-drop-taper-schedule-maker.html">Steroid eye drop taper schedule maker</a>.'))
    body = '\n'.join(o)
    return dict(file='clinical-protocols.html', short='Clinical Protocols', hub='misc', aud='POT',
                title='Clinical Protocols for Eye Care: Step-by-Step Pathways with Flowcharts (Printable)',
                desc=f'{len(ALL)} step-by-step clinical protocols for eye casualty, the eye OPD and the paediatric eye clinic in India, each with a flowchart, examination checklist, treatment and doses, follow-up and a print-ready page: chemical injury, open globe, keratitis, diplopia, papilloedema, glaucoma suspect, diabetic macular oedema, wet AMD, ROP and more.',
                cards=[{'f': 'What each protocol contains', 'b': ['Red flags, flowchart, examination, treatment and doses, follow-up, counselling, notes checklist']},
                       {'f': 'Printing a protocol', 'b': ['Print this protocol button on each page; Save as PDF to keep a copy']}],
                sources=['Royal College of Ophthalmologists: clinical guidelines and commissioning guidance', 'American Academy of Ophthalmology Preferred Practice Patterns', 'Indian Journal of Ophthalmology: practice guidelines and consensus statements'],
                related=[('ophthalmic-emergencies.html', 'Ophthalmic emergencies'), ('desk-reference.html', 'Clinic desk reference'), ('clinic-print-tools.html', 'Clinic print tools'), ('eye-emergency-drug-dose-calculator.html', 'Eye emergency drug dose calculator')],
                body=body)
def ph_disc():
    import ph; return ph.DISC
