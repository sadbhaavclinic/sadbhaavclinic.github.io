#!/usr/bin/env python3
"""Fees, booking, dental problem guide and sterilisation pages (queue 244).
Run from the site root:  python3 -I _dev/tools/build_clinic_easy.py .
Safe to run again: it rebuilds the four pages and replaces its own marked blocks elsewhere.
Change a fee in FEES below, run again, and every page that shows it is updated."""
import re, sys, json, html, os
from urllib.parse import quote
R = sys.argv[1] if len(sys.argv) > 1 else '.'
V = '20261231'
BASE = 'https://www.sadbhaavclinic.com/'
rd = lambda f: open(os.path.join(R, f), encoding='utf-8').read()
def wr(f, t): open(os.path.join(R, f), 'w', encoding='utf-8').write(t)
esc = html.escape

# key: (name, price, unit under the price, explanation)
FEES = {
 'dcon': ('Dental consultation', '₹500', '', 'Check-up and advice from Dr. Dhara Patel, MDS (Endodontics).'),
 'xray': ('Dental X-ray', '₹200', 'per X-ray', 'Taken only when the dentist needs to see the roots or the bone.'),
 'rct': ('Root canal treatment', '₹4,500', 'onwards, per tooth', 'Depends on which tooth it is, how many canals it has, and whether it was treated before. A crown, if needed, is separate.'),
 'crown': ('Crown (cap)', '₹5,000', 'onwards, per crown', 'Depends mainly on the material you choose, such as metal-ceramic or all-ceramic.'),
 'implant': ('Dental implant', '₹30,000', 'onwards, per implant', 'This is without the crown on top, which is separate. The fee depends on the implant system and whether extra bone is needed.'),
 'scale': ('Scaling (teeth cleaning)', '₹2,000', 'onwards', 'Depends on how much hard tartar there is and whether cleaning below the gum is needed.'),
 'econ': ('Eye consultation', '₹650', '', 'Eye examination and advice from Dr. Dhaval Patel, MD (AIIMS, New Delhi).'),
 'cat': ('Cataract surgery', '₹25,000', 'onwards, per eye', 'Starts with micro-incision surgery (MICS) and a basic lens. The fee depends mainly on the lens you choose. See <a href="cataract-surgery-packages.html">the cataract packages, lens by lens</a>.'),
 'lasik': ('LASIK', '₹40,000', 'onwards, both eyes', 'Depends on the laser method that suits your cornea. A check-up first shows whether <a href="lasik-treatment.html">LASIK</a> is suitable for you.'),
 'glau': ('Glaucoma package', '₹6,000', 'both eyes', 'Three tests for both eyes at one price: OCT of the nerve fibre layer (RNFL), perimetry and fundus photos. Read about <a href="glaucoma-treatment.html">glaucoma care</a>.'),
 'oct': ('Retinal OCT scan', '₹1,500', 'per eye', 'A painless light scan of the layers of the retina. <a href="oct-scan-test.html">What happens in an OCT scan</a>.'),
 'octa': ('OCT angiography', '₹2,500', 'per eye', 'Shows the tiny blood vessels of the retina, without a dye injection. <a href="octangioenglish.html">More on OCT angiography</a>.'),
 'peri': ('Perimetry (visual field test)', '₹1,500', 'per eye', 'Checks your side vision, mostly for glaucoma. <a href="perimetry-test.html">More on perimetry</a>.'),
 'bio': ('Optical biometry', '₹2,500', 'per eye', 'Measures the eye with light, to work out the lens power before cataract surgery. <a href="cataract-biometry-test.html">More on biometry</a>. When you have your operation with us, this measurement is part of the <a href="cataract-surgery-packages.html">cataract package</a>.'),
 'topo': ('Corneal topography', '₹1,500', 'per eye', 'A colour map of the shape of the cornea, used before LASIK and to look for keratoconus. <a href="corneal-topography.html">More on topography</a>.'),
 'fund': ('Fundus photo', '₹600', 'both eyes', 'Colour photos of the back of the eye: the retina and optic nerve. <a href="fundus-photography.html">More on fundus photos</a>.'),
 'yag': ('YAG laser capsulotomy', '₹3,500', 'per eye', 'Clears the cloudy membrane that can form after cataract surgery. <a href="yag-laser-capsulotomy.html">More on YAG laser</a>.'),
 'pi': ('YAG laser iridotomy (PI)', '₹7,500', 'per eye', 'Makes a tiny opening in the iris, to prevent or treat angle-closure glaucoma. <a href="glaucoma-laser-slt-iridotomy.html">More on glaucoma laser</a>.'),
 'pter': ('Pterygium surgery', '₹25,000', 'onwards, per eye', 'Depends on the size of the growth and how the graft is fixed. Read about <a href="pterygium-treatment.html">pterygium treatment</a>.'),
}
wa = lambda m: 'https://api.whatsapp.com/send?phone=917016912180&amp;text=' + quote(m)
def fee_rows(keys):
    return '<div class="fee">' + ''.join(f'<div class="fee-i"><div class="n">{FEES[k][0]}</div><div class="p">{FEES[k][1]}' + (f'<small>{FEES[k][2]}</small>' if FEES[k][2] else '') + f'</div><div class="d">{FEES[k][3]}</div></div>' for k in keys) + '</div>'
def money(k): return FEES[k][1] + (' ' + FEES[k][2] if FEES[k][2] else '')

# ---------- drawings (original) ----------
T = 'M32 14c-6-6-18-5-20 5-1 7 2 12 4 18 2 7 2 17 6 17 5 0 4-14 10-14s5 14 10 14c4 0 4-10 6-17 2-6 5-11 4-18-2-10-14-11-20-5z'
def tooth(extra='', fill='#fff', pre=''):
    return f'<svg viewBox="0 0 64 64" aria-hidden="true">{pre}<path d="{T}" fill="{fill}" stroke="#5B2410" stroke-width="2.5" stroke-linejoin="round"/>{extra}</svg>'
GUM = '<path d="M2 34q15-9 30 0t30 0v28H2z" fill="#F2A0A0"/>'
ICON = {
 'tooth-pain': tooth('<path d="M37 19l-8 11h7l-6 11" fill="none" stroke="#B3261E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),
 'sensitive': tooth('<g stroke="#1769AA" stroke-width="2.6" stroke-linecap="round"><path d="M32 18v18M24 22.500l16 9M40 22.500l-16 9"/></g>'),
 'decay': tooth('<path d="M25 17c4-3 10-2 13 1 1 4-3 8-7 7-4 0-8-4-6-8z" fill="#3B2416"/>'),
 'broken-tooth': '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 19c2-10 12-11 18-6l-3 8 7 4-3 7 9 1 10-8c1 5-2 8-3 12-2 7-2 17-6 17-5 0-4-14-10-14s-5 14-10 14c-4 0-4-10-6-17-1-6-4-11-3-18z" fill="#fff" stroke="#5B2410" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 8l11 5-1 8-9 5-5-1 2-6-5-4z" fill="#FBEFE4" stroke="#5B2410" stroke-width="2.2" stroke-linejoin="round"/></svg>',
 'swelling': tooth('<circle cx="47" cy="46" r="10" fill="#E05B5B" stroke="#8C1D18" stroke-width="2"/><circle cx="47" cy="45" r="4" fill="#FFF3B0"/>', pre=GUM),
 'bleeding-gums': tooth('<path d="M12 41c-4 6-6 8-6 11a6 6 0 0012 0c0-3-2-5-6-11z" fill="#C62828"/><path d="M51 43c-3 5-5 7-5 9a5 5 0 0010 0c0-2-2-4-5-9z" fill="#C62828"/>', pre=GUM),
 'child-tooth': '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="25" fill="#F6CFA8" stroke="#5B2410" stroke-width="2.5"/><path d="M9 25C13 9 27 5 36 8c11 2 17 9 19 17-9-1-15-4-19-9-6 6-16 9-27 9z" fill="#3B2416"/><circle cx="23" cy="31" r="2.6" fill="#2B211C"/><circle cx="41" cy="31" r="2.600" fill="#2B211C"/><path d="M20 40q12 4 24 0-2 12-12 12T20 40z" fill="#8C1D18"/><path d="M23 41.200q9 2 18 0v4h-7v-3h-4v3h-7z" fill="#fff"/></svg>',
 'wisdom': '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M2 30h60v32H2z" fill="#F2A0A0"/><g fill="#fff" stroke="#5B2410" stroke-width="2.200" stroke-linejoin="round"><path d="M5 18c4-4 11-4 15 0 2 7-2 12-2 18s0 12-2 12-1-9-3.500-9S11 48 9 48s-1-7-2-12S3 25 5 18z"/><path d="M24 18c4-4 11-4 15 0 2 7-2 12-2 18s0 12-2 12-1-9-3.500-9S30 48 28 48s-1-7-2-12-4-11-2-18z"/><path d="M42 33c0-6 6-10 12-9 6 3 5 9 4 14s0 13-3 13-2-6-5-7-8-5-8-11z" transform="rotate(-48 50 38)"/></g><path d="M44 14l3 5M52 10v6M60 14l-3 5" stroke="#B3261E" stroke-width="2.600" stroke-linecap="round"/></svg>',
 'missing-tooth': '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M2 36h60v26H2z" fill="#F2A0A0"/><g fill="#fff" stroke="#5B2410" stroke-width="2.200"><path d="M3 38V22c0-8 16-8 16 0v16q-8 6-16 0zM45 38V22c0-8 16-8 16 0v16q-8 6-16 0z"/></g><path d="M24 38V22c0-8 16-8 16 0v16q-8 6-16 0z" fill="none" stroke="#5B2410" stroke-width="2" stroke-dasharray="4 4"/></svg>',
 'loose-tooth': tooth('<path d="M5 14q-4 8 0 16M59 14q4 8 0 16" fill="none" stroke="#C9530C" stroke-width="3" stroke-linecap="round"/>'),
 'stained': tooth('<path d="M15 20q8 5 17 1t17 2q-1 6-4 11-13-5-26 0-3-6-4-14z" fill="#D9A441" opacity=".75"/>', fill='#FFF6D8'),
 'crooked': '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="#fff" stroke="#5B2410" stroke-width="2.200"><rect x="5" y="18" width="16" height="25" rx="6" transform="rotate(-13 13 30)"/><rect x="23" y="21" width="17" height="27" rx="6" transform="rotate(9 31 34)"/><rect x="43" y="16" width="16" height="25" rx="6" transform="rotate(-9 51 28)"/></g><path d="M4 32q14 4 28 2t29-6" fill="none" stroke="#1769AA" stroke-width="2.400"/></svg>',
 'bad-breath': '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 32q14-15 28-9 14-6 28 9-14 19-28 19T4 32z" fill="#D9605E" stroke="#5B2410" stroke-width="2.500" stroke-linejoin="round"/><path d="M12 32q20-7 40 0-20 13-40 0z" fill="#5a1512"/><path d="M17 31q15-4 30 0l-3 3H20z" fill="#fff"/><path d="M20 15q-4-4 0-8M32 14q-4-5 0-10M44 15q-4-4 0-8" fill="none" stroke="#6E8B3D" stroke-width="2.800" stroke-linecap="round"/></svg>',
 'mouth-ulcer': '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 8h40v26q0 24-20 24T12 34z" fill="#EE8E8E" stroke="#5B2410" stroke-width="2.500"/><path d="M32 12v28" stroke="#C25555" stroke-width="2.500" stroke-linecap="round"/><ellipse cx="42" cy="36" rx="6.500" ry="5" fill="#FFF6D8" stroke="#B3261E" stroke-width="2.500"/></svg>',
 'grinding': '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="#fff" stroke="#5B2410" stroke-width="2.200" stroke-linejoin="round"><path d="M6 8h16v20l-4 3-4-3-4 3-4-3zM24 8h16v20l-4 3-4-3-4 3-4-3zM42 8h16v20l-4 3-4-3-4 3-4-3zM6 56h16V36l-4 3-4-3-4 3-4-3zM24 56h16V36l-4 3-4-3-4 3-4-3zM42 56h16V36l-4 3-4-3-4 3-4-3z"/></g><path d="M1 32h7M56 32h7" stroke="#B3261E" stroke-width="3" stroke-linecap="round"/></svg>',
 'cap-denture': tooth('<path d="M10 25C9 9 25 6 32 12c7-6 23-3 22 13q-11 5-22 1-11 4-22-1z" fill="#F2C14E" stroke="#5B2410" stroke-width="2.500" transform="translate(4 -5) rotate(9 32 20)"/>'),
}
# id, tile label, tag class, how soon, may be, do now, dentist may, come today if, links, fee keys
P = [
 ('tooth-pain','Tooth pain','w','See a dentist within a day or two',
  ['Deep decay that has reached or come close to the nerve inside the tooth','A crack in the tooth, or a filling that has leaked','An infection at the tip of the root, if it hurts to bite'],
  ['Rinse gently with lukewarm water and clear trapped food with floss.','A painkiller that you normally take safely can help. Follow the pack, and do not place a tablet or clove oil on the gum, as it can burn.','Do not start antibiotics on your own. They do not remove the cause.'],
  'An examination and often a small X-ray. Depending on what is found: a filling, a root canal treatment to save the tooth, or removal if it cannot be saved.',
  'the pain keeps you awake, or there is swelling or fever',
  [('root-canal-treatment.html','Root canal treatment')],['dcon','xray','rct']),
 ('sensitive','Sharp pain with cold, hot or sweet','w','Book within a week or two',
  ['Worn enamel or gums that have moved back, so the root is uncovered','Early decay, a crack or a leaking filling','Inflammation of the nerve, if the pain stays for a while after the cold has gone'],
  ['Use a soft brush, gentle pressure and a toothpaste for sensitive teeth.','Cut down on cold drinks, lemon water and colas for now.'],
  'Finding which tooth and why. It may need only a protective coating or a small filling. If the pain lingers, the nerve may need treatment.',
  'the pain starts by itself, or lasts for minutes after something cold or hot',
  [('root-canal-treatment.html','When a root canal is needed'),('scaling-polishing.html','Scaling and polishing')],['dcon','xray']),
 ('decay','Black spot, hole or food getting stuck','w','Book within a week or two',
  ['Tooth decay (a cavity)','A filling that has broken or come out','Sometimes only a stain, which an examination can tell apart'],
  ['Brush twice a day with fluoride toothpaste and clean between the teeth.','Keep sweets and sweet drinks to mealtimes.','Do not poke the hole with a pin or toothpick.'],
  'A tooth-coloured filling if the decay is small. If it has reached the nerve, a root canal treatment and usually a crown. Early treatment is simpler and costs less.',
  'the tooth starts to throb or the gum swells',
  [('dentaldepartment.html','Fillings and other treatments'),('root-canal-treatment.html','Root canal treatment')],['dcon','xray']),
 ('broken-tooth','Broken or chipped tooth','w','Within a day or two; the same day if it hurts',
  ['A chip of the outer layer only','A deeper break that has uncovered the inner tooth or the nerve','A crack under an old filling'],
  ['Rinse with lukewarm water. Keep the broken piece in milk and bring it with you.','Cover a sharp edge with sugar-free chewing gum if it cuts your tongue.','Avoid chewing on that side.'],
  'Smoothing or bonding a small chip, a filling, or a crown. If the nerve is uncovered, a root canal treatment may be needed first.',
  'the tooth bleeds from its centre, hurts badly, has moved, or broke in an accident',
  [('dental-crowns-bridges.html','Crowns and bridges'),('dental-veneers.html','Dental veneers')],['dcon','xray','crown']),
 ('swelling','Swelling or pus','t','See a dentist today',
  ['An abscess: pus from an infected tooth or gum','An infected wisdom tooth','A gum infection'],
  ['Rinse gently with lukewarm salt water.','Do not put a hot pack on the cheek, and do not press or prick the swelling.','A painkiller that you normally take safely can help until you are seen.'],
  'Letting the pus out and treating the cause, by root canal treatment, gum treatment or removing the tooth. Antibiotics are given only when they are needed, and they do not replace the treatment.',
  None,
  [('root-canal-treatment.html','Root canal treatment'),('gum-disease-treatment.html','Gum disease treatment')],['dcon','xray','rct']),
 ('bleeding-gums','Bleeding gums','r','Book within two weeks',
  ['Plaque and hard tartar along the gum line (gingivitis)','Deeper gum disease, if the gums have moved back or teeth feel loose','Pregnancy, blood thinners or uncontrolled diabetes can add to it'],
  ['Keep brushing, softly, twice a day. Stopping makes it worse.','Clean between the teeth once a day.','Do not stop a blood thinner on your own. Tell the dentist that you take it.'],
  'Scaling to remove the tartar, and showing you how to clean the difficult places. Deeper gum disease needs cleaning below the gum.',
  'bleeding does not stop after 30 minutes of firm pressure with a clean cloth',
  [('gum-disease-treatment.html','Gum disease treatment'),('scaling-polishing.html','Scaling and polishing')],['dcon','scale']),
 ('child-tooth',"Child's tooth problem",'w','Within a few days; today if there is swelling or an injury',
  ['Decay in milk teeth, which can spread quickly','A permanent tooth coming in behind a milk tooth, which is common around 6 to 8 years','A knock or a fall'],
  ['Brush for your child, or with your child, twice a day.','No milk or juice bottle in bed.','Use only the painkiller and dose that your child\'s doctor has advised. Do not give aspirin to a child.'],
  'A gentle look first. A filling, a milk-tooth nerve treatment, or protective sealants may be advised. Milk teeth matter: they hold the space for permanent teeth.',
  'your child has a swollen face, has a fever, or is not eating or drinking',
  [('pediatric-dentistry.html','Dentistry for children'),('first-aid-eye-injury-knocked-out-tooth.html','Knocked-out tooth: first aid')],['dcon']),
 ('wisdom','Pain at the very back (wisdom tooth)','w','Within a day or two',
  ['A wisdom tooth coming through with little space','Food and germs trapped under the flap of gum over it','Decay in the wisdom tooth or the one beside it'],
  ['Rinse with lukewarm salt water after meals.','Brush the area gently, even if it is sore.','Eat soft food on the other side.'],
  'An examination and X-ray to see how the tooth lies. It may need only cleaning. A tooth that keeps causing trouble may be removed.',
  'you cannot open your mouth fully, it hurts to swallow, or your cheek is swelling',
  [('tooth-extraction.html','Tooth extraction')],['dcon','xray']),
 ('missing-tooth','Missing tooth','r','Book a planned visit',
  ['The teeth beside a gap can lean in over time, and the opposite tooth can grow into it','Chewing shifts to the other side'],
  ['Bring any old X-rays.','Write down your medicines and illnesses, especially diabetes, blood thinners and bone-strengthening medicines.'],
  'You can compare the choices: a dental implant, a bridge fixed to the teeth beside it, or a removable denture. Sometimes a gap can safely be left alone.',
  'the tooth was knocked out just now: see the knocked-out tooth advice above',
  [('dental-implants.html','Dental implants'),('dental-crowns-bridges.html','Bridges'),('dentures.html','Dentures')],['dcon','implant']),
 ('loose-tooth','Loose tooth in an adult','w','Within a few days',
  ['Gum disease that has reached the bone','A knock or an accident','Grinding, or an infection at the root'],
  ['Eat soft food on the other side.','Do not wiggle the tooth.','Keep cleaning gently around it.'],
  'An X-ray to see the bone, then gum treatment. The tooth can sometimes be supported by its neighbours while it settles.',
  'it became loose after an injury',
  [('gum-disease-treatment.html','Gum disease treatment')],['dcon','xray']),
 ('stained','Yellow or stained teeth','r','Book when it suits you',
  ['Tea, coffee, tobacco or tartar on the surface','Natural colour that deepens with age','One dark tooth can mean that its nerve has died'],
  ['Avoid lemon, baking soda or charcoal powder. They can wear the enamel.','Rinse with water after tea and coffee.'],
  'Cleaning first, because it often brightens teeth. Whitening or veneers can be discussed if you want more. A single dark tooth needs an X-ray.',
  None,
  [('scaling-polishing.html','Scaling and polishing'),('teeth-whitening.html','Teeth whitening'),('dental-veneers.html','Dental veneers')],['dcon','scale']),
 ('crooked','Crooked teeth or gaps','r','Book a planned visit',
  ['Too little or too much space for the teeth','Thumb sucking, or milk teeth lost early','Teeth that have moved after a tooth was lost'],
  ['For a child, a check around 7 years helps to see how the bite is growing.','It is not too late for adults, if the gums are healthy.'],
  'An examination, photos and X-rays or a scan, then a plan with the choices, the time needed and the cost.',
  None,
  [('braces-orthodontic-treatment.html','Braces and orthodontics')],['dcon']),
 ('bad-breath','Bad breath','r','Book within a few weeks',
  ['Food and tartar between the teeth, and gum disease','Coating on the tongue, or a dry mouth','Sometimes the cause is in the sinuses, tonsils or stomach'],
  ['Brush twice a day, clean between the teeth, and clean your tongue.','Drink enough water. Take dentures out at night and clean them.','Mouthwash only hides the smell for a while.'],
  'Checking for decay and gum disease, and cleaning the tartar. If the mouth is healthy, you will be told which doctor to see next.',
  None,
  [('gum-disease-treatment.html','Gum disease treatment'),('scaling-polishing.html','Scaling and polishing')],['dcon','scale']),
 ('mouth-ulcer','Mouth ulcer or patch','w','Within a week if it has lasted 2 weeks or more',
  ['A common small ulcer, which usually heals in one to two weeks','Rubbing from a sharp tooth, braces or a denture','Rarely, a white or red patch or an ulcer that does not heal can be an early sign of mouth cancer'],
  ['Avoid spicy and very hot food until it heals.','Stop tobacco, gutka, mava and supari.','Do not wait for pain: a serious patch is often painless.'],
  'A careful look at the whole mouth, and smoothing of any sharp edge. A patch that does not heal needs a specialist and may need a small tissue test.',
  'an ulcer comes with fever, or you cannot drink',
  [],['dcon']),
 ('grinding','Grinding or jaw pain','r','Book within a few weeks',
  ['Clenching or grinding in sleep, often with stress','Strain of the jaw joint or its muscles','A tooth problem that is felt in the jaw'],
  ['Eat soft food, and avoid wide yawning and chewing gum for some days.','Keep your teeth apart and your jaw loose during the day.','A warm cloth on the jaw muscles can help, if there is no swelling.'],
  'Checking the teeth for wear and the jaw joint for movement. A night guard may be advised.',
  'your jaw is locked. If jaw pain comes with chest pain, sweating or breathlessness, call 108 at once: it can be a heart attack',
  [('night-guards-bruxism.html','Night guards for grinding')],['dcon']),
 ('cap-denture','Loose cap, bridge or denture','w','Within a few days',
  ['The cement has washed out','Decay or a break in the tooth underneath','The gum has changed shape under a denture'],
  ['Keep the cap or bridge safe and bring it with you.','Do not fix it with household glue.','Leave a denture that hurts out of your mouth at night.'],
  'If the tooth and the cap are sound, the cap can often be cemented again. Otherwise a new one is planned. A denture can often be adjusted.',
  'you may have swallowed it and are coughing or cannot breathe easily: call 108',
  [('dental-crowns-bridges.html','Crowns and bridges'),('dentures.html','Dentures')],['dcon','crown']),
]
def guide():
    tiles = ''.join(f'<button type="button" aria-controls="{p[0]}" aria-expanded="false">{ICON[p[0]]}<span>{p[1]}</span></button>' for p in P)
    ps = ''
    ul = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'
    for i, lab, c, soon, may, now, dent, today, links, fees in P:
        ps += f'<section class="pp" id="{i}" tabindex="-1" aria-labelledby="h-{i}"><h3 id="h-{i}">{lab}</h3><p class="mb-0"><span class="when {c}">{soon}</span></p>'
        if today: ps += f'<p class="mt-2 mb-0"><b>Come the same day if</b> {today}.</p>'
        if i == 'swelling': ps += '<p class="mt-2 mb-0"><b>Go to a hospital emergency department now, or call 108,</b> if it is hard to breathe or swallow, you cannot open your mouth, or the swelling is near the eye or spreading down the neck.</p>'
        ps += f'<h4>What it may be</h4>{ul(may)}<h4>What you can do now</h4>{ul(now)}<h4>What the dentist may do</h4><p class="mb-0">{dent}</p>'
        ps += '<p class="feeline"><b>Fees:</b> ' + '; '.join(f'{FEES[k][0].lower().replace("x-ray","X-ray")} {money(k)}' for k in fees) + '. <a href="clinic-fees.html">All fees</a></p>'
        if links: ps += '<p class="mt-3 mb-0">Read more: ' + ', '.join(f'<a href="{u}">{t}</a>' for u, t in links) + '</p>'
        ps += f'<div class="ce-row"><a class="ce-btn wa" href="book-appointment.html#dental/{i}">Book for this problem</a><a class="ce-btn ghost" href="tel:+917016912180">Call the clinic</a><button type="button" class="ce-btn ghost" data-back hidden>Choose another problem</button></div></section>'
    return f'''<p class="lead">Tap the picture that is closest to your problem. You will see what it may be, how soon to come, and what to do until then.</p>
<div class="ce-warn"><b class="h">Get help at once</b>
<p><b>Call 108 or go to a hospital emergency department</b> for swelling of the face or neck with trouble breathing or swallowing, bleeding that will not stop, or a blow to the face with fainting, vomiting or a jaw that will not close.</p>
<p><b>Adult tooth knocked out?</b> Hold it by the white part, not the root. If it is dirty, rinse it for a moment in milk. Put it back in its place and bite gently on a clean cloth, or keep it in milk. Reach a dentist within 30 minutes if you can. Never put a milk tooth back. <a href="first-aid-eye-injury-knocked-out-tooth.html">Full first aid steps</a></p>
<div class="ce-row mb-0"><a class="ce-btn" href="tel:+917016912180">Call the clinic: 70169 12180</a></div></div>
<h2 id="choose">What is your dental problem?</h2>
<div class="pg" id="pg" style="scroll-margin-top:90px">{tiles}</div>
{ps}
<div class="ce-note"><p><b>This guide does not replace an examination.</b> Different problems can feel the same, and only an examination, sometimes with an X-ray, can show the cause. Tell us before treatment if you are pregnant, have a heart condition or diabetes, take blood thinners, or have ever reacted to an injection or medicine.</p></div>
<p>Problem with your eyes instead? Use the <a href="eye-symptom-checker.html">eye symptom checker</a>.</p>'''

EYEP = [('eye-check','Routine eye check or glasses'),('blurred','Blurred vision'),('red-eye','Red, itchy or watery eye'),('cataract','Cataract'),('lasik','LASIK or removing glasses'),('pterygium','Pterygium (growth on the eye)'),('diabetes-eye','Diabetes eye check'),('glaucoma','Glaucoma or eye pressure'),('child-eye','Child\'s eye problem or squint'),('eye-injury','Eye injury or chemical in the eye'),('sudden-vision','Sudden loss of vision, or new flashes and floaters'),('eye-other','Something else')]
def booking():
    ch = lambda name, items: '<div class="chips">' + ''.join(items) + '</div>'
    r = lambda n, v, t, sm='', on=False, ex='': f'<label><input type="radio" name="{n}" value="{esc(v)}"{" checked" if on else ""}{ex}><span>{t}{"<small>"+sm+"</small>" if sm else ""}</span></label>'
    pr = lambda L, n='prob': ch(n, [r(n, a, esc(b), ex=f' data-t="{esc(b)}"') for a, b in L])
    dp = [(p[0], p[1]) for p in P] + [('knocked-out','Tooth knocked out'),('dental-check','Dental check-up or cleaning'),('dental-other','Something else')]
    return f'''<p class="lead">Choose the problem, a day and a time. A ready message then opens in your WhatsApp. Press send, and our staff will reply to confirm your time.</p>
<div class="ce-warn"><b class="h">Emergency? Please call, do not wait for a reply.</b><p>Call <a href="tel:+917016912180">+91 70169 12180</a> in clinic hours. At other times, or if there is trouble breathing or heavy bleeding, call 108 or go to the nearest hospital.</p></div>
<noscript><p class="ce-note">Please <a href="{wa("Hi, I'd like to book an appointment.")}">message us on WhatsApp</a> or call <a href="tel:+917016912180">+91 70169 12180</a> to book.</p></noscript>
<form class="bk" id="bk" hidden autocomplete="off">
<fieldset><legend>1. Which department?</legend>{ch('dept',[r('dept','dental','Dental',on=True),r('dept','eye','Eye'),r('dept','both','Both, same visit')])}</fieldset>
<fieldset data-dept="dental"><legend>2. What is the dental problem?</legend>{pr(dp)}<p class="mt-2 mb-0">Not sure? See the <a href="dental-problem-guide.html">dental problem guide</a>.</p></fieldset>
<fieldset data-dept="eye"><legend>2. What is the eye problem?</legend>{pr(EYEP, 'eprob')}<p class="mt-2 mb-0">Not sure how urgent it is? Use the <a href="eye-symptom-checker.html">eye symptom checker</a>.</p></fieldset>
<div class="ce-warn" id="bk-urgent" role="status" hidden><b class="h">This may need help today</b><p>Please call <a href="tel:+917016912180">+91 70169 12180</a> now instead of waiting for a WhatsApp reply. If the clinic is closed, go to the nearest hospital emergency department.</p></div>
<fieldset><legend>3. Who is the patient?</legend>{ch('who',[r('who','Adult','Adult',on=True),r('who','Child','Child'),r('who','Older person','Older person',)])}</fieldset>
<fieldset><legend>4. Which day?</legend><div class="chips" id="bk-days"></div><p class="mt-2 mb-0">The clinic is closed on Sunday.</p></fieldset>
<fieldset><legend>5. What time?</legend>{ch('time',[r('time','Any time','Any time',on=True)]+[r('time',a+' to '+b,a+' to '+b,ex=f' data-end="{e}"') for a,b,e in [('10 am','11 am',11),('11 am','12 noon',12),('12 noon','1 pm',13),('5 pm','6 pm',18),('6 pm','7 pm',19),('7 pm','8 pm',20)]])}</fieldset>
<fieldset><legend>6. Have you visited us before?</legend>{ch('old',[r('old','No','No, first visit',on=True),r('old','Yes','Yes')])}</fieldset>
<label class="f" for="bk-name">Patient's name</label><input type="text" id="bk-name" maxlength="60">
<label class="f" for="bk-note">Anything we should know? (optional)</label><input type="text" id="bk-note" maxlength="160" placeholder="For example: needs a wheelchair">
<h3 class="mt-3">Your message</h3><div class="msg" id="bk-msg"></div>
<div class="ce-row"><a class="ce-btn wa" id="bk-go" href="{wa("Hi, I'd like to book an appointment.")}" target="_blank" rel="noopener">Open in WhatsApp</a><button type="button" class="ce-btn ghost" id="bk-copy">Copy the message</button><a class="ce-btn ghost" href="tel:+917016912180">Call instead</a></div><p id="bk-copied" role="status" class="mb-1"></p>
<p class="mb-0"><b>Your time is fixed only after our staff reply.</b> This page does not save or send your details. They go only in the WhatsApp message that you send yourself.</p>
</form>
<h2>Prefer a call back?</h2><p>Leave your name and number in the <a href="index.html#callback">call-back form</a> and we will phone you during clinic hours.</p>
<h2>Before you come</h2><ul><li>Clinic hours are Monday to Saturday, 10 am to 1 pm and 5 pm to 8 pm.</li><li>Bring old reports, X-rays, your glasses and a list of your medicines.</li><li>For an eye check your pupils may be widened with drops. Vision stays blurred for a few hours, so please do not drive yourself.</li><li>See the <a href="clinic-fees.html">fees</a>, and <a href="your-visit-dental.html">what happens at a dental visit</a> or <a href="your-visit-eye.html">an eye visit</a>.</li></ul>'''

def fees():
    return f'''<p class="lead">These are our starting fees. "Onwards" means the lowest fee for that treatment. Your own cost depends on what the examination shows.</p>
<div class="ce-note"><p><b>You will get a written estimate before treatment starts.</b> It lists what is included, so that you can ask questions and decide without pressure.</p></div>
<h2 id="dental">Dental fees</h2>{fee_rows(['dcon','xray','scale','rct','crown','implant'])}
<p><b>An example:</b> a root canal treatment with a crown starts from ₹4,500 + ₹5,000 = ₹9,500, plus the consultation (₹500) and ₹200 for each X-ray.</p>
<div class="ce-row"><a class="ce-btn wa" href="book-appointment.html#dental">Book a dental visit</a><a class="ce-btn ghost" href="dental-problem-guide.html">What is your dental problem?</a></div>
<h2 id="eye">Eye fees</h2>{fee_rows(['econ','cat','lasik','pter'])}
<h2 id="eye-tests">Eye tests</h2><p>A test is done only when the doctor needs it. Most eye visits do not need all of these.</p>{fee_rows(['glau','oct','octa','peri','fund','topo','bio'])}
<h2 id="eye-laser">Eye laser</h2>{fee_rows(['yag','pi'])}
<div class="ce-row"><a class="ce-btn wa" href="book-appointment.html#eye">Book an eye visit</a><a class="ce-btn ghost" href="cataract-surgery-packages.html">Compare cataract packages</a></div>
<h2>Treatment not listed here?</h2><p>For fillings, tooth removal, braces, dentures, whitening, children's dental care, other eye tests, eye injections or retina laser, please ask us. The fee depends on what you need.</p>
<div class="ce-row"><a class="ce-btn ghost" href="{wa('Hello Sadbhaav Clinic, please tell me the fee for: ')}" target="_blank" rel="noopener">Ask a fee on WhatsApp</a></div>
<h2>Common questions</h2>
''' + ''.join(f'<h3>{q}</h3><p>{a}</p>' for q, a in FAQ) + '''
<div class="ce-note"><p>Fees as of December 2026. They can change, so please confirm at the time of your visit.</p></div>'''
FAQ = [
 ('Why does the page say "onwards"?', 'Two people with the same problem can need different work. A front tooth has one canal and a back tooth often has three or four, so a root canal treatment differs from tooth to tooth. After the examination we can tell you your own figure.'),
 ('Will I know the cost before treatment?', 'Yes. We explain the choices and give a written estimate before treatment starts. If something unexpected is found on the way, we talk to you before doing more.'),
 ('Does health insurance pay?', 'Dental treatment is usually not covered by health insurance in India. For eye surgery such as cataract, cashless treatment may be possible, subject to policy terms and pre-authorisation. See <a href="cashless-facilities.html">cashless facilities</a>.'),
 ('Can I send my reports before I come?', 'Yes. Send your X-ray or report on WhatsApp and we can give you a rough idea. The final estimate needs an examination.'),
]

S = 'fill="none" stroke="#5B2410" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"'
def art(x): return f'<svg viewBox="0 0 120 100" aria-hidden="true">{x}</svg>'
MIR = '<g stroke="#64748B" stroke-width="4" stroke-linecap="round" fill="#DCEBF5"><path d="M{0} {1}l0 34"/><circle cx="{0}" cy="{2}" r="8" stroke-width="3"/></g>'
def tools(x, y): return f'<g transform="translate({x} {y})"><path d="M6 16v34" stroke="#64748B" stroke-width="4" stroke-linecap="round"/><circle cx="6" cy="9" r="7" fill="#DCEBF5" stroke="#64748B" stroke-width="3"/><path d="M22 50V18q0-10 8-14" fill="none" stroke="#64748B" stroke-width="4" stroke-linecap="round"/></g>'
STEPS = [
 ('Soak and wash','Straight after use, instruments go into a cleaning solution that loosens blood and saliva. They are then washed. Germs can hide under dirt, so cleaning always comes first.',
  art(f'<path d="M14 44h92l-8 44H22z" fill="#CFE8F7"/><path d="M12 36h96l-9 54H21z" {S}/>{tools(44,24)}<g fill="#fff" stroke="#1769AA" stroke-width="1.800"><circle cx="32" cy="58" r="5"/><circle cx="86" cy="54" r="6"/><circle cx="82" cy="72" r="4"/><circle cx="36" cy="75" r="4"/></g>')),
 ('Ultrasonic cleaning','A small bath uses sound waves to shake dirt out of joints, grooves and tips that a brush cannot reach.',
  art(f'<rect x="14" y="40" width="92" height="46" rx="8" fill="#E7EDF2" stroke="#5B2410" stroke-width="2.500"/><rect x="24" y="48" width="72" height="18" rx="4" fill="#CFE8F7"/><circle cx="90" cy="76" r="4" fill="#0F6B66"/>{tools(46,8)}<path d="M30 57q5-7 10 0t10 0 10 0 10 0 10 0 10 0" fill="none" stroke="#1769AA" stroke-width="2.500"/>')),
 ('Dry, check and seal in a pouch','Each instrument is dried and looked at. A clean set is then sealed in its own dental pouch, before sterilising, so that it stays protected afterwards.',
  art(f'<rect x="30" y="10" width="60" height="82" rx="5" fill="#EAF6FB" stroke="#5B2410" stroke-width="2.500"/><path d="M30 24h60" stroke="#5B2410" stroke-width="2.500"/><path d="M34 17h52" stroke="#1769AA" stroke-width="3" stroke-dasharray="5 4"/>{tools(45,33)}')),
 ('Steam under pressure','The sealed pouches go into an autoclave. It works like a strong pressure cooker: very hot steam under pressure kills bacteria, viruses, fungi and even hardy spores.',
  art(f'<rect x="12" y="28" width="96" height="60" rx="9" fill="#E7EDF2" stroke="#5B2410" stroke-width="2.500"/><circle cx="48" cy="58" r="22" fill="#fff" stroke="#5B2410" stroke-width="2.500"/><path d="M36 58h24M48 46v24" stroke="#64748B" stroke-width="4" stroke-linecap="round"/><rect x="80" y="40" width="20" height="12" rx="2" fill="#0F6B66"/><circle cx="85" cy="66" r="4" fill="#C9530C"/><circle cx="97" cy="66" r="4" fill="#0F6B66"/><path d="M40 22q-5-6 0-12M54 22q-5-6 0-12M68 22q-5-6 0-12" {S} stroke="#94A3B8"/>')),
 ('Clean, dry storage','Sterilised pouches stay closed, in a clean and dry place, until they are needed. A torn or damp pouch is not used. It is sterilised again.',
  art(f'<rect x="16" y="10" width="88" height="80" rx="5" fill="#FBEFE4" stroke="#5B2410" stroke-width="2.500"/><path d="M16 50h88" stroke="#5B2410" stroke-width="2.500"/><g fill="#EAF6FB" stroke="#1769AA" stroke-width="2"><rect x="24" y="22" width="15" height="25" rx="2"/><rect x="43" y="22" width="15" height="25" rx="2"/><rect x="62" y="22" width="15" height="25" rx="2"/><rect x="81" y="22" width="15" height="25" rx="2"/><rect x="24" y="61" width="15" height="26" rx="2"/><rect x="43" y="61" width="15" height="26" rx="2"/><rect x="62" y="61" width="15" height="26" rx="2"/></g>')),
 ('A separate pouch, opened new for you','Every patient has a separate dental pouch. It is opened new for you, at the start of your treatment. You are welcome to watch it being opened.',
  art(f'<path d="M30 40h60v50a4 4 0 01-4 4H34a4 4 0 01-4-4z" fill="#EAF6FB" stroke="#5B2410" stroke-width="2.500"/><path d="M30 40l10-14 9 10 11-12 10 12 10-9 10 13" fill="#fff" stroke="#5B2410" stroke-width="2.500" stroke-linejoin="round"/>{tools(45,6)}<path d="M30 52h60v38a4 4 0 01-4 4H34a4 4 0 01-4-4z" fill="#EAF6FB"/><path d="M48 72l9 9 17-18" fill="none" stroke="#0F6B66" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')),
 ('Used once, wiped every time','Gloves, needles and suction tips are used for one patient and thrown away. The chair, light handles and work surfaces are wiped with disinfectant between patients.',
  art(f'<path d="M36 90V52l-9-16q-2-6 4-6l8 12V17q0-5 5-5t5 5v18-23q0-5 5-5t5 5v23-20q0-5 5-5t5 5v22-14q0-5 4.500-5t4.500 5v33q0 14-8 22v12z" fill="#CDE7F5" stroke="#5B2410" stroke-width="2.500" stroke-linejoin="round"/><path d="M34 80h36" stroke="#5B2410" stroke-width="2.500"/><path d="M92 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#0F6B66"/>')),
]
def steri():
    li = ''.join(f'<li{" class=key" if n==5 else ""}>{a}<div><h3>{n+1}. {t}</h3><p>{x}</p></div></li>' for n, (t, x, a) in enumerate(STEPS))
    return f'''<p class="lead">Your mouth is a delicate place, and it is natural to ask, "Are these instruments clean?" Here is what happens to them before they reach you.</p>
<div class="ce-note"><p><b>In one line:</b> every patient has a separate dental pouch of instruments, and it is opened new for that patient.</p></div>
<h2>Seven steps, every time</h2><ol class="st">{li}</ol>
<h2>Clean, disinfected, sterilised: what is the difference?</h2>
<div class="table-responsive"><table class="table table-bordered"><thead><tr><th scope="col">Word</th><th scope="col">What it means</th><th scope="col">Like at home</th></tr></thead><tbody>
<tr><td><b>Clean</b></td><td>Dirt is washed away. Some germs remain.</td><td>Washing a steel plate</td></tr>
<tr><td><b>Disinfected</b></td><td>Most germs are killed. Right for surfaces such as the chair.</td><td>Wiping the kitchen counter with a disinfectant</td></tr>
<tr><td><b>Sterilised</b></td><td>All germs are killed, spores included. Needed for instruments that go into the mouth and can be heated.</td><td>A pressure cooker is the nearest idea, but an autoclave is hotter, timed and checked</td></tr></tbody></table></div>
<h2>What you can check yourself</h2><p>You can ask these at any dental clinic, including ours.</p><ul><li>Is the pouch still sealed, dry and not torn?</li><li>Is it opened in front of me?</li><li>Are the gloves new?</li><li>Is the needle new?</li></ul>
<p>Asking is not rude. Our team will be glad to show you.</p>
<h2>How you can help</h2><ul><li>Tell us about any infection, fever or recent illness. It does not change how you are treated, and it stays private.</li><li>Tell us if you have a latex allergy, so that we can use different gloves.</li></ul>
<div class="ce-row"><a class="ce-btn wa" href="book-appointment.html#dental">Book a dental visit</a><a class="ce-btn ghost" href="your-visit-dental.html">Your dental visit, step by step</a></div>'''

PAGES = {
 'clinic-fees.html': dict(t='Dental and Eye Treatment Fees in Ahmedabad | Sadbhaav', h='Our fees, dental and eye', s='Know the starting cost before you come', n='Fees',
   d='Starting fees at Sadbhaav Clinic, Motera: dental consultation ₹500, root canal from ₹4,500, crowns from ₹5,000, eye consultation ₹650, LASIK from ₹40,000.', b=fees, dept=None),
 'dental-problem-guide.html': dict(t='What Is Your Dental Problem? A Simple Guide | Sadbhaav', h='What is your dental problem?', s='Tap a picture to see what it may be and how soon to come', n='Dental problem guide',
   d='Tooth pain, bleeding gums, a broken tooth, swelling or a child\'s tooth problem: see what it may be, how soon to see a dentist and what to do until then.', b=guide, dept='dental'),
 'book-appointment.html': dict(t='Book an Eye or Dental Appointment on WhatsApp | Sadbhaav', h='Book an appointment', s='Choose the problem, day and time, then send it on WhatsApp', n='Book an appointment',
   d='Book an eye or dental visit at Sadbhaav Clinic, Motera, Ahmedabad. Choose the problem, day and time, and send a ready WhatsApp message. Staff confirm your time.', b=booking, dept=None),
 'how-we-sterilise-dental-instruments.html': dict(t='How We Sterilise Dental Instruments | Sadbhaav Clinic', h='How we sterilise dental instruments', s='A separate pouch for every patient, opened new for you', n='How we sterilise',
   d='How dental instruments are cleaned, sealed, steam sterilised and stored at Sadbhaav Clinic, Ahmedabad, with a separate pouch opened new for each patient.', b=steri, dept='dental'),
}
CSS = f'<link rel="stylesheet" href="css/clinic-easy.css?v={V}">'
def build(f, c):
    t = rd('root-canal-treatment.html')
    t = re.sub(r'(?s)<!-- ce:links -->.*?<!-- /ce:links -->\n?', '', t); t = t.replace(CSS + '\n', '')
    url = BASE + f
    t = re.sub(r'<title>.*?</title>', lambda m: f'<title>{esc(c["t"])}</title>', t)
    for a in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
        t = re.sub(rf'(<meta {a} content=")[^"]*', lambda m: m[1] + esc(c['d']), t)
    for a in ('property="og:title"', 'name="twitter:title"'):
        t = re.sub(rf'(<meta {a} content=")[^"]*', lambda m: m[1] + esc(c['t']), t)
    t = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m[1] + url, t)
    t = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m[1] + url, t)
    t = re.sub(r'\s*<link rel="alternate" hreflang[^>]*>', '', t)
    # page JSON-LD: keep the clinic block, replace breadcrumb and procedure
    blocks = re.findall(r'(?s)<script type="application/ld\+json">.*?</script>', t)
    for b in blocks:
        if '"BreadcrumbList"' in b or '"MedicalProcedure"' in b: t = t.replace(b, '')
    crumbs = [('Home', BASE + 'index.html')] + ([('Dental Department', BASE + 'dentaldepartment.html')] if c['dept'] else [])
    il = [{"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(crumbs)] + [{"@type": "ListItem", "position": len(crumbs) + 1, "name": c['n']}]
    ld = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": il}]
    if c['b'] is fees:
        ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub('<[^>]+>', '', a)}} for q, a in FAQ]})
    t = re.sub(r'(?s)<style id="analogy-box">.*?</style>', '', t)
    t = t.replace('</head>', ''.join('<script type="application/ld+json">\n' + json.dumps(x, ensure_ascii=False, indent=1) + '\n</script>\n' for x in ld) + CSS + '\n</head>', 1)
    msg = quote("Hi, I'd like to book an appointment.")
    t = re.sub(r'Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20regarding%20Root[^"]*', msg, t)
    if not c['dept']: t = t.replace("'department':'dental'", "'department':'clinic'").replace('<li class="nav-item dropdown active">', '<li class="nav-item dropdown">')
    hs = t.index('<section class="hero-wrap'); ts = t.index('<div class="cr-trust">')
    bc = '<span class="mr-2"><a href="index.html">Home <i class="fa fa-chevron-right"></i></a></span> ' + ('<span class="mr-2"><a href="dentaldepartment.html">Dental Department <i class="fa fa-chevron-right"></i></a></span> ' if c['dept'] else '') + f'<span>{c["n"]} <i class="fa fa-chevron-right"></i></span>'
    act = '' if f == 'book-appointment.html' else '<a class="cr-btn cr-btn-primary" href="book-appointment.html' + ('#dental' if c['dept'] else '') + '">Book a visit</a>'
    hero = f'''<section class="hero-wrap hero-wrap-2" style="background-image: url('images/banner-2.jpg?v=20261124');" data-stellar-background-ratio="0.5">
      <div class="overlay"></div>
      <div class="container"><div class="row no-gutters slider-text align-items-end justify-content-center"><div class="col-md-9 ftco-animate mb-5 text-center">
        <p class="breadcrumbs mb-0">{bc}</p>
        <h1 class="mb-0 bread">{c["h"]}</h1>
        <h2 class="mb-0 bread h3">{c["s"]}</h2>
        <div class="cr-hero-actions">{act}<a class="cr-btn cr-btn-ghost" href="tel:+917016912180">Call +91 70169 12180</a></div>
      </div></div></div>
    </section>
'''
    t = t[:hs] + hero + t[ts:]
    ms = t.index('<section class="ftco-section">'); me = t.index('<section class="ftco-appointment')
    t = t[:ms] + f'<section class="ftco-section" style="padding-top:2.5rem"><div class="container"><div class="row justify-content-center"><div class="col-lg-10 ce">\n{c["b"]()}\n</div></div></div></section>\n' + t[me:]
    t = re.sub(r'(?s)<p class="cr-reviewed">.*?</p>', '<p class="cr-reviewed">This page is general information and does not replace an examination.</p>', t)
    if f in ('book-appointment.html', 'dental-problem-guide.html'):
        t = t.replace('</body>', f'<script src="js/clinic-easy.js?v={V}"></script>\n</body>')
    wr(f, t)
for f, c in PAGES.items(): build(f, c)

# ---------- strip on existing pages ----------
L = {'book': ('book-appointment.html{0}', 'Book on WhatsApp', 'Choose the problem, day and time'),
     'guide': ('dental-problem-guide.html', 'What is your dental problem?', 'See how soon to come'),
     'fees': ('clinic-fees.html{1}', 'Fees', 'Starting costs, dental and eye'),
     'steri': ('how-we-sterilise-dental-instruments.html', 'How we sterilise', 'A pouch opened new for you')}
def strip(dept, keys, line=''):
    a = '#' + dept if dept else ''
    g = ''.join(f'<a href="{L[k][0].format(a, a)}"><b>{L[k][1]}</b><span>{L[k][2]}</span></a>' for k in keys)
    return f'<!-- ce:links --><section class="ce-links" aria-label="Plan your visit"><div class="container"><p class="h">Plan your visit</p>' + (f'<p class="s">{line}</p>' if line else '') + f'<div class="g">{g}</div></div></section><!-- /ce:links -->\n'
ALL = ['book', 'guide', 'fees', 'steri']; EYE = ['book', 'fees']
one = lambda k, w: f'{w} starts from <b>{FEES[k][1]}</b>' + (' per ' + FEES[k][2].split('per ')[1] if 'per ' in FEES[k][2] else '') + '. A dental consultation is ₹500.'
LINKS = {'index.html': ('', ALL, ''), 'contactus.html': ('', ALL, ''), 'patientzone.html': ('', ALL, ''), 'explore.html': ('', ALL, ''), 'faq.html': ('', ALL, ''),
 'root-canal-treatment.html': ('dental', ALL, one('rct', 'Root canal treatment')), 'dental-implants.html': ('dental', ALL, one('implant', 'A dental implant, without the crown,')),
 'dental-crowns-bridges.html': ('dental', ALL, one('crown', 'A crown')), 'scaling-polishing.html': ('dental', ALL, one('scale', 'Scaling')),
 'lasik-treatment.html': ('eye', EYE, 'LASIK starts from <b>₹40,000</b> for both eyes. An eye consultation is ₹650.'), 'pterygium-treatment.html': ('eye', EYE, 'Pterygium surgery starts from <b>₹25,000</b> per eye. An eye consultation is ₹650.')}
for f in 'dentaldepartment your-visit-dental dentalinformation dentist-ahmedabad dentist-chandkheda dentist-koteshwar dentist-sabarmati dentist-visat teeth-whitening tooth-extraction braces-orthodontic-treatment dentures gum-disease-treatment pediatric-dentistry dental-veneers night-guards-bruxism'.split():
    LINKS[f + '.html'] = ('dental', ALL, 'A dental consultation is ₹500.')
for f in 'eyedepartment your-visit-eye eye-doctor-ahmedabad eye-doctor-chandkheda eye-doctor-koteshwar eye-doctor-sabarmati eye-doctor-visat cataract-surgery'.split():
    LINKS[f + '.html'] = ('eye', EYE, 'An eye consultation is ₹650.')
for f, line in {'oct-scan-test': 'A retinal OCT scan is <b>₹1,500</b> per eye.', 'octangioenglish': 'OCT angiography is <b>₹2,500</b> per eye.', 'perimetry-test': 'Perimetry is <b>₹1,500</b> per eye.', 'cataract-biometry-test': 'Optical biometry is <b>₹2,500</b> per eye.', 'glaucoma-treatment': 'Our glaucoma package is <b>₹6,000</b> for both eyes: RNFL OCT, perimetry and fundus photos.', 'glaucoma-laser-slt-iridotomy': 'Laser iridotomy (PI) is <b>₹7,500</b> per eye.', 'corneal-topography': 'Corneal topography is <b>₹1,500</b> per eye.', 'fundus-photography': 'A fundus photo is <b>₹600</b> for both eyes.', 'yag-laser-capsulotomy': 'YAG laser capsulotomy is <b>₹3,500</b> per eye.'}.items():
    LINKS[f + '.html'] = ('eye', EYE, line + ' An eye consultation is ₹650.')
for f, a in LINKS.items():
    t = rd(f); t = re.sub(r'(?s)<!-- ce:links -->.*?<!-- /ce:links -->\n?', '', t)
    if 'css/clinic-easy.css' not in t: t = t.replace('</head>', CSS + '\n</head>', 1)
    s = strip(*a)
    if f == 'index.html': anchor = '<section class="ftco-intro">'
    else: anchor = '<section class="ftco-appointment' if '<section class="ftco-appointment' in t else '<footer class="ftco-footer'
    assert t.count(anchor) == 1, (f, anchor, t.count(anchor))
    wr(f, t.replace(anchor, s + anchor, 1))

# ---------- cataract: the new basic option (owner, 31 Dec 2026) ----------
# Owner, 31 Dec 2026: MICS with a basic IOL.
BASIC_EN = ('Micro-incision cataract surgery (MICS), through a very small cut, with a basic lens (IOL). The lowest-cost option.', 'Reading glasses needed; distance glasses sometimes')
BASIC_GU = ('ખૂબ નાના કાપાથી થતું ઓપરેશન (MICS), સાથે સાદો લેન્સ (IOL). સૌથી ઓછા ખર્ચનો વિકલ્પ.', 'વાંચવાના ચશ્મા જરૂરી; ક્યારેક દૂરના પણ')
def sub(f, pairs):
    t = rd(f); t = re.sub(r'<tr data-ce-basic>.*?</tr>\s*', '', t)
    t = t.replace('(basic option) to', '(MICS with a basic lens) to')
    for a, b in pairs:
        if a not in t and b not in t: raise SystemExit(f'{f}: text not found: {a[:60]}')
        if b not in t or a not in b: t = t.replace(a, b)
    wr(f, t)
row = lambda n, b, w: f'<tr data-ce-basic><td>{n}</td><td>{b[0]}</td><td>{b[1]}</td><td>&#8377;25,000 {w}</td></tr>\n                '
sub('cataract-surgery-packages.html', [
 ('<tr><td>Monofocal Spheric</td>', row('Basic lens with MICS', BASIC_EN, 'onwards') + '<tr><td>Monofocal Spheric</td>'),
 ('longest track record and the most economical choice', 'longest track record, at a moderate cost'),
 ('Monofocal spheric is the most economical option and has', 'Monofocal spheric is an economical option and has'),
 ('Motera: ₹35,000 to ₹60,000 per eye by lens type', 'Motera: ₹25,000 to ₹60,000 per eye by lens type'),
 ('packages range from ₹35,000 (monofocal spheric lens) to', 'packages range from ₹25,000 (MICS with a basic lens) to'),
 ('packages range from &#8377;35,000 (monofocal spheric lens) to', 'packages range from &#8377;25,000 (MICS with a basic lens) to'),
 ('Rates last updated August 2026', 'Rates last updated December 2026'), ('last updated in August 2026', 'last updated in December 2026')])
sub('cataractpackages.html', [
 ('<tr><td>Monofocal Spheric</td>', row('Basic lens with MICS', BASIC_GU, 'થી શરૂ') + '<tr><td>Monofocal Spheric</td>'),
 ('ભરોસાપાત્ર અને સૌથી સસ્તો વિકલ્પ', 'ભરોસાપાત્ર અને કિફાયતી વિકલ્પ'), ('last updated in August 2026', 'last updated in December 2026')])
sub('cataract-hindi.html', [('Ahmedabad: ₹35,000 to', 'Ahmedabad: ₹25,000 to')])
for a in 'ahmedabad chandkheda koteshwar sabarmati visat'.split():
    sub(f'eye-doctor-{a}.html', [('package prices</strong> from &#8377;35,000 per eye', 'package prices</strong> from &#8377;25,000 per eye')])
sub('site-search/search-index.json', [('packages from ₹35,000 to', 'packages from ₹25,000 to')])

# ---------- sitemap and site search ----------
x = rd('sitemap.xml')
for f in PAGES:
    if BASE + f + '<' not in x:
        x = x.replace('</urlset>', f'  <url>\n    <loc>{BASE}{f}</loc>\n    <lastmod>2026-12-31</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>')
wr('sitemap.xml', x)
j = json.loads(rd('site-search/search-index.json'))
j = [e for e in j if e['url'] not in PAGES] + [{'title': c['t'].split(' | ')[0], 'url': f, 'desc': c['d']} for f, c in PAGES.items()]
wr('site-search/search-index.json', json.dumps(j, ensure_ascii=False, indent=1))
print('built', len(PAGES), 'pages; strips on', len(LINKS))
