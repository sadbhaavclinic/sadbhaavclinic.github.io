import sys,re,json,html
sys.path.insert(0,'/home/claude/tools')
import build_trials as BT
from pages_cfg import AUD
AUD=dict(AUD); AUD['H']='<a href="eye-health-guides-for-patients.html">Patients and families</a>'; AUD['A']='<a href="allied-eye-care.html">Allied eye-care staff</a>'
BT.AUD.update(AUD)
BT.HUBS['optom']=('RPC Rounds for Optometrists','optometry.html','eyedepartment.html','the Eye Department at Sadbhaav')
E=lambda s: html.escape(s,quote=False)
def S(u,t): return f'<a href="{u}" target="_blank" rel="noopener">{E(t)}</a>'
PAGES=[
 dict(file='starting-private-eye-practice-india.html',content='g1-practice.html',hub='misc',aud='O',
  title='Starting a Private Eye Practice in India: Model, Location, Money, Staff, Pricing and Ethical Growth',short='Starting a Private Eye Practice',
  desc='A step-by-step guide to starting a private eye practice in India: choosing a model, location and space, capital and running costs, staff, services and prices, insurance and PM-JAY, and ethical growth under the NMC 2026 advertising guidelines.',
  cards=[{"f":"Order of decisions","b":["Model, location, money, registrations, staff, services, payment, reach"]},{"f":"NMC advertising guidelines (6 Oct 2026)","b":["Restrict testimonials and reviews for promotion, superlatives, paid rankings and AI-generated promotion"]},{"f":"GST in an eye practice","b":["Healthcare services generally exempt","Spectacles and lenses 5% since September 2025"]}],
  sources=['NMC Guidelines on Ethical Advertising and Public Communication by Hospitals/Medical Institutions and Registered Medical Practitioners, 6 October 2026 (Notification R-13014/01/2024-Ethics)','National Health Authority: AB PM-JAY hospital empanelment guidelines; NABH AB PM-JAY quality certification','Indian eye hospital set-up cost guides, 2025–26','Press Information Bureau: GST rate changes, September 2025'],
  related=[('starting-eye-clinic-india-registrations-licences.html','Registrations and licences'),('eye-clinic-equipment-buying-guide.html','Equipment buying guide'),('emr-software-eye-clinic-paper-vs-electronic.html','EMR for eye clinics'),('medico-legal-basics-eye-surgeons.html','Medico-legal basics')]),
 dict(file='near-point-accommodation-convergence-npa-npc.html',content='g2-npa-npc.html',hub='optom',aud='PT',optom=True,
  title='Near Point of Accommodation and Convergence (NPA and NPC): Methods, Normal Values, Uses and Pitfalls',short='NPA and NPC Testing',
  desc='How to measure near point of accommodation and near point of convergence: push-up, push-down, minus lens and RAF rule, Hofstetter norms, CI and concussion cut-offs, uses, common errors and fixes.',
  cards=[{"f":"Amplitude from NPA","b":["Amplitude (D) = 100 ÷ NPA (cm), with distance correction"]},{"f":"Hofstetter minimum amplitude","b":["15 − 0.25 × age"]},{"f":"Receded NPC","b":["Break further than about 6 cm (CITT cut-off)","5 cm or more is abnormal in concussion screening"]},{"f":"Push-up vs minus lens","b":["Push-up overestimates amplitude by about 1–2 D"]},{"f":"Near add rule","b":["Keep half the amplitude in reserve: add = working distance demand − ½ amplitude"]}],
  sources=['Hofstetter HW. Useful age-amplitude formula. Optom World 1950','Scheiman M, Wick B. Clinical Management of Binocular Vision. 5th ed. 2019','Convergence Insufficiency Treatment Trial Study Group. Arch Ophthalmol 2008','Mucha A et al. Vestibular/Ocular Motor Screening (VOMS) for concussion. Am J Sports Med 2014'],
  related=[('accommodation-testing.html','Accommodation testing'),('accommodative-anomalies-vision-therapy.html','Accommodative anomalies and vision therapy'),('subjective-refraction-routine.html','Subjective refraction routine'),('optometry.html','RPC Rounds for Optometrists')]),
 dict(file='artificial-tears-guide.html',content='g3-tears.html',hub='cornea',aud='POT',
  title='Artificial Tears: Ingredients, Preservatives and Which Drop for Which Patient',short='Artificial Tears Guide',
  desc='How to choose artificial tears: polymers, hyaluronic acid, lipids and osmoprotectants, BAK and other preservatives, preservative-free options, which drop suits which patient, and the 2026 study of drops for screen users.',
  cards=[{"f":"When to use preservative-free tears","b":["More than about 4 times a day, with glaucoma drops, contact lenses, after surgery"]},{"f":"Evaporative dry eye","b":["Lipid-containing drops plus lid hygiene and warm compresses"]},{"f":"Most toxic preservative","b":["Benzalkonium chloride (BAK)"]},{"f":"Drops for screen users (Sci Rep 2026)","b":["Symptoms improved; tear stability and reading performance did not"]}],
  sources=['Ortiz-Toquero S et al. Effects of artificial tears on ocular surface symptoms and visual task performance in digital device users. Sci Rep 2026','TFOS DEWS II and DEWS III management and therapy reports','Wolffsohn JS et al. TFOS Lifestyle: impact of the digital environment on the ocular surface. Ocul Surf 2023'],
  related=[('tfos-dews-iii-dry-eye.html','TFOS DEWS III'),('bandage-contact-lens-punctal-plugs-guide.html','Bandage lenses and punctal plugs'),('autologous-serum-eye-drops-preparation.html','Autologous serum drops'),('dry-eye-hindi.html','Dry eye (Hindi)')]),
 dict(file='lumps-and-bumps-on-the-eye.html',content='g4-bumps.html',hub='cornea',aud='PT',
  title='Lumps and Bumps on the Eye: Pinguecula, Cysts, Concretions, Axenfeld Loops and the Red Flags',short='Lumps and Bumps on the Eye',
  desc='A guide to lumps on the white of the eye and lids: pinguecula, pterygium, conjunctival cyst, concretions, nerve loop of Axenfeld, naevus, phlycten and dermoid, and the red flags of OSSN, melanoma and lymphoma.',
  cards=[{"f":"Nerve loop of Axenfeld","b":["Grey or pigmented scleral dot 2.5–4 mm behind the limbus, tender to touch","Normal anatomy: not a foreign body"]},{"f":"OSSN features","b":["Gelatinous or leukoplakic limbal mass with feeder vessels; UV and HIV are risk factors"]},{"f":"Pinguecula vs pterygium","b":["Pinguecula does not cross the limbus; pterygium grows onto the cornea"]},{"f":"Salmon-pink fornix patch","b":["Think conjunctival lymphoma: biopsy"]}],
  sources=['EyeWiki (AAO): Axenfeld nerve loop','University of Iowa EyeRounds atlas: Axenfeld nerve loops','Shields CL, Shields JA. Tumors of the conjunctiva and cornea. Surv Ophthalmol 2004'],
  related=[('pterygium-treatment.html','Pterygium treatment'),('eyelid-tumours.html','Eyelid tumours'),('slit-lamp-examination-technique.html','Slit-lamp examination technique'),('osce-cornea-external-eye.html','Cornea OSCE stations')]),
 dict(file='eye-myths-and-facts.html',content='g5-myths.html',hub='misc',aud='H',
  title='Eye Myths and Facts: Glasses, Screens, Kajal, Carrots, Cataract and Squint',short='Eye Myths and Facts',
  desc='Common eye myths answered for patients and families: do glasses weaken the eyes, does reading in dim light harm, are blue-light glasses useful, is kajal safe, must a cataract ripen, and do children outgrow a squint.',
  cards=[{"f":"Do glasses weaken the eyes?","b":["No. Under-correcting does not slow myopia and may worsen it"]},{"f":"Blue-light glasses","b":["Cochrane 2023: probably little or no effect on screen eye strain"]},{"f":"Must a cataract ripen?","b":["No: operate when it affects daily life"]}],
  sources=['Singh S, Downie LE, Anderson AJ. Blue-light filtering spectacles for visual performance, sleep and macular health in adults. Cochrane Database Syst Rev 2023','Walline JJ et al. Interventions to slow progression of myopia in children. Cochrane Database Syst Rev 2020','WHO: lead poisoning and traditional cosmetics (surma, kohl)'],
  related=[('eye-health-guides-for-patients.html','Eye health guides for patients'),('childrens-first-glasses.html','Your child\'s first glasses'),('myopia-control-2026.html','Myopia control'),('eyefacts.html','Interesting eye facts')]),
]

NAVFIX=[('<a class="dropdown-item" href="mock-tests.html">Free Timed Mock Tests</a>',
 '<a class="dropdown-item" href="eye-care-exams-worldwide.html">Exams Worldwide (by region and role)</a>\n                <a class="dropdown-item" href="mock-tests.html">Free Timed Mock Tests</a>'),
('<a class="dropdown-item" href="ophthalmology-theory-short-notes.html">Theory Short Notes</a>',
 '<a class="dropdown-item" href="ophthalmology-theory-short-notes.html">Theory Short Notes</a>\n                <a class="dropdown-item" href="rpcqbank.html">MD/MS/DNB Theory Question Bank</a>'),
('<a class="dropdown-item" href="optometry.html">Optometrists (B.Optom)</a>',
 '<a class="dropdown-item" href="optometry.html">Optometrists (B.Optom)</a>\n                <a class="dropdown-item" href="allied-eye-care.html">Allied Eye Care (technicians, nurses &amp; more)</a>'),
('<a class="dropdown-item" href="viva-hot-seat.html">Viva Hot Seat (123 stations)</a>',
    '<a class="dropdown-item" href="viva-hot-seat.html">Viva Hot Seat (123 stations)</a>\n                <a class="dropdown-item" href="ophthalmology-osce-stations.html">OSCE Spot Stations (87 stations)</a>\n                <a class="dropdown-item" href="ophthalmology-practical-exam-case-kit.html">MS/DNB Practical Case Kit</a>\n                <a class="dropdown-item" href="ophthalmology-theory-short-notes.html">Theory Short Notes</a>'),
   ('<a class="dropdown-item" href="decoded-series-ophthalmology-exam-books.html">Decoded Question Banks</a>',
    '<a class="dropdown-item" href="decoded-series-ophthalmology-exam-books.html">Decoded Question Banks</a>\n                <a class="dropdown-item" href="which-exam-book-chooser.html">Which Book for Which Exam?</a>'),
   ('<a class="dropdown-item" href="eye-health-guides-for-patients.html">Patients &amp; Families</a>',
    '<a class="dropdown-item" href="eye-health-guides-for-patients.html">Patients &amp; Families</a>\n                <a class="dropdown-item" href="international-students-ophthalmology-optometry.html">International Students (UK, US, ANZ)</a>')]
LINKFIX='<style id="rpc-linkfix">.text .dr-note a,.text .dr-flag a,.text .vh-ans a,.text figcaption a,.text dd a,.text th a,.text .qc-today a,.text .fl-photo-content a,.text>a,.text div>a:not([class]){color:var(--brand-secondary);text-decoration:underline;font-weight:500}</style>\n'
STORE='<script src="js/amazon-store.js?v=20261201" defer></script>\n'
def sitefix(t):
    for a,b in NAVFIX*3:
        new=[l.strip() for l in b.split('\n') if l.strip()!=a.strip()]
        if a in t and all(x not in t for x in new): t=t.replace(a,b,1)
    import sys as _s; _s.path.insert(0,'/home/claude/tools'); import menu_fun as _mf; t=_mf.fix(t)
    t=re.sub(r'<script async src="https://cse\.google\.com/cse\.js\?cx=[^"]*"></script>\s*<div class="rs-search"><div class="gcse-search"[^>]*></div></div>\s*','',t)
    if 'rpc-linkfix' not in t: t=t.replace('</head>',LINKFIX+'</head>',1)
    import re as _re
    if 'amazon-store.js' not in t and _re.search(r'href="https?://(www\.)?amazon\.',t):
        i=t.rfind('</body>'); t=t[:i]+STORE+t[i:]
    return t

def build(site,P,TPL):
    body=P['body'] if P.get('body') else open(f"/home/claude/work/{P['content']}",encoding='utf-8').read()
    fake=dict(P); fake.update(intro='',story=[],sections=[])
    BT.trials_content=lambda PP:(body,[])
    BT.build(site,fake,TPL)
    f=f"{site}/{P['file']}"; t=open(f,encoding='utf-8').read()
    t,n=re.subn(r'<p class="rpc-aud" data-aud="P">.*?</p>',f'<p class="rpc-aud" data-aud="{P["aud"]}">For: '+' · '.join(AUD[c] for c in P['aud'])+'</p>',t,count=1); assert n==1
    t,n=re.subn(r'(<div class="selftest" data-mode="cards">.*?<script type="application/json">).*?(</script>)',lambda m:m.group(1)+json.dumps(P['cards'],ensure_ascii=False)+m.group(2),t,count=1,flags=re.S); assert n==1
    if P.get('optom'):
        from optom_common import market
        t=t.replace('<body class="theme-blog">','<body class="theme-blog theme-optom">'); t,_=market(t)
    t=sitefix(t)
    open(f,'w',encoding='utf-8').write(t); print('built',P['file'])
if __name__=='__main__':
    site=sys.argv[1]; TPL=open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html',encoding='utf-8').read()
    for P in PAGES: build(site,P,TPL)
