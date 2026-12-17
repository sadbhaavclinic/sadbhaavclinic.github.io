import re,os,sys,html,json
os.chdir(sys.argv[1])
T=open('which-exam-book-chooser.html',encoding='utf-8').read()
OLD='which-exam-book-chooser.html'
F='ophthalmology-books-outside-india.html'
URL='https://www.sadbhaavclinic.com/'+F
TITLE="Ophthalmology and Optometry Books for Readers Outside India: UK, US, Canada, Australia, Europe and the Gulf"
SHORT="Books for Readers Outside India"
DESC="Dr Dhaval Patel's Kindle books for readers in the UK, US, Canada, Australia, Europe, the Gulf and beyond: which book fits your exam, which Amazon store to use, free samples and how to read without a Kindle."
E=lambda s: html.escape(s,quote=True)
TAGS={'com':'dhavalb20-20','co.uk':'dhavalb2007-21','ca':'dhavalb200c-20','in':'dhavalb20-21','com.au':''}
NAMES=[('com','Amazon US'),('co.uk','Amazon UK'),('ca','Amazon Canada'),('com.au','Amazon Australia'),('in','Amazon India')]
def link(st,a): t=TAGS[st]; return 'https://www.amazon.%s/dp/%s%s'%(st,a,('?tag='+t) if t else '')
import glob as _g
_ALL=' '.join(open(x,encoding='utf-8',errors='ignore').read() for x in _g.glob('*.html') if x!='ophthalmology-books-outside-india.html')
def cover(img):
    # the working copy has no images folder: use a thumbnail only if other pages already use it (so it is on the live site)
    b=img.rsplit('.',1)[0]; th=b.replace('-cover','')+'-thumb.jpg'
    for c in (th, b+'-thumb.jpg'):
        if c in _ALL: return c
    return img
def book(asin,img,title,blurb,page=None,extra=None):
    btns=''.join('<a class="bp-btn%s" href="%s" target="_blank" rel="noopener sponsored">%s</a>'%('' if i==0 else ' bp-ghost',link(st,asin),n) for i,(st,n) in enumerate(NAMES))
    if extra: btns+='<a class="bp-btn bp-ghost" href="%s">%s</a>'%extra
    h=('<a href="%s">%s</a>'%(page,E(title))) if page else E(title)
    ci='<img src="%s" alt="%s book cover" width="74" height="118" loading="lazy">'%(cover(img),E(title))
    if page: ci='<a href="%s">%s</a>'%(page,ci)
    return '<div class="book-promo"><div class="bp-covers">%s</div><div><h3>%s</h3><p>%s</p><div class="bp-btns">%s</div></div></div>\n'%(ci,h,blurb,btns)
B={}
B['frc1']=book('B0HQ4VCV5W','images/frcophth-decoded-part1.jpg','FRCOphth Part 1 Decoded','3,484 original single-best-answer questions on the basic sciences and investigations, each with the reasoning, a "why not" for every wrong option and a one-line pearl.','frcophth-decoded.html',('frcophth-part-1-ico-mock-test.html','Free Part 1 mock'))
B['frc2']=book('B0HQ4V5XZK','images/frcophth-decoded-part2.jpg','FRCOphth Part 2 Written Decoded','4,725 original single-best-answer questions across clinical ophthalmology, written in the style of the Part 2 written paper.','frcophth-decoded.html',('frcophth-part-2-written-mock-test.html','Free Part 2 mock'))
B['okap']=book('B0HRWNZWJL','images/okap-abo-decoded-cover.jpg','OKAP &amp; ABO Decoded'.replace('&amp;','&'),'3,721 original questions for the OKAP and the ABO Written Qualifying Examination, arranged by the BCSC sections.','okap-abo-decoded.html',('okap-abo-decoded-sample-mock-test.html','Free sample mock'))
B['febo']=book('B0HRWWWGK3','images/febo-decoded-cover.jpg','FEBO Decoded','3,721 original questions for the European Board of Ophthalmology Diploma (FEBO), across basic science and clinical ophthalmology.','febo-decoded.html',('febo-decoded-sample-mock-test.html','Free sample mock'))
B['fico']=book('B0HQZ5ZC13','images/fico-decoded-cover.jpg','FICO Decoded','3,336 original questions for the International Council of Ophthalmology (ICO) examinations: basic science, optics and clinical ophthalmology. The ICO examinations are held in many countries.','fico-decoded.html',('fico-decoded-sample-mock-test.html','Free sample mock'))
B['optom']=book('B0HSMNPPMD','images/optom-decoded-cover.jpg','OptomDecoded','5,885 original questions, 150 OSCE stations and 800 viva questions for optometry licensing: NBEO (US), OEBC (Canada), OCANZ (Australia and New Zealand), the UK and India.','optom-decoded.html',('optom-decoded.html#free-mocks','4 free sample mocks'))
B['tech']=book('B0HQYBNSG9','images/ophthtech-decoded-cover.jpg','OphthTech Decoded','3,140 original questions, 78 OSCE stations and 375 viva questions for ophthalmic technicians, assistants and imaging staff: COA, COT, COMT, CRA, OCT-C and technician exams in the Gulf.','ophthtech-decoded.html',('ophthtech-decoded-sample-mock-test-1.html','Free sample mock'))
B['nurse']=book('B0GX33F84L','images/eye-nurse-decoded-cover.jpg','Eye Nurse Decoded','3,000 original questions (including 2 full CRNO-format mock exams), 70 OSCE stations and 350 viva questions for ophthalmic nurses.','eye-nurse-decoded.html')
B['sher']=book('B0GX2SPV68','images/sherlocks-eye-clinic-cover.jpg',"Sherlock's Eye Clinic",'179 detective-style case files with clues in stages. Good practice for vivas, clinical cases and oral exams such as the FRCOphth Part 2 oral.','sherlocks-eye-clinic.html')
B['court']=book('B0HKHK1PW2','images/eye-court-ophthal-adalat-cover.jpg','The Eye Court','160 differential diagnoses argued out like court cases, to train the thinking that oral and clinical exams test.','eye-court-ophthal-adalat.html')
B['mind']=book('B0HJ8GB9WY','images/ophthalmind-cover.jpg','OphthalMIND','1,188 ophthalmology puzzles for revision that does not feel like revision.','ophthalmind.html')
B['expl']=book('B0HJ1Q47XS','images/oe2.jpg','Ophthalmology Explorer','A high-yield clinical reference for residents, fellows and board exams: tables, lists and facts in one place.')
PEC=[('B0HL984HVR','images/from-autorefraction-to-prescription-cover.jpg','From Autorefraction to Prescription','Clinical refraction, step by step: from the autorefractor reading to the final prescription.','from-autorefraction-to-prescription.html'),
     ('B0HMRSBGJV','images/from-printout-to-diagnosis-cover.jpg','From Printout to Diagnosis','How to read an OCT printout and turn it into a diagnosis.',None),
     ('B0GX33VX5M','images/from-biometry-to-the-right-iol-cover.jpg','From Biometry to the Right IOL','Biometry and IOL planning: checking the numbers and choosing the lens.',None),
     ('B0HQYYPLZY','images/from-grey-scale-to-decision-cover.jpg','From Grey Scale to Decision','Visual field testing: reading the printout and deciding what to do.',None),
     ('B0HSP6FG1P','images/from-corneal-map-to-decision-cover.jpg','From Corneal Map to Decision','Corneal topography and tomography: reading the maps for keratoconus, refractive surgery and contact lenses.',None)]
B['pec']=''.join(book(*p) for p in PEC)

STORES=[('United Kingdom and Ireland','Amazon.co.uk'),('United States','Amazon.com'),('Canada','Amazon.ca'),('Australia and New Zealand','Amazon.com.au'),
 ('Germany, Austria and Switzerland','Amazon.de'),('France, Spain, Italy and the Netherlands','Your own Amazon store (Amazon.fr, .es, .it, .nl)'),
 ('Japan, Brazil and Mexico','Your own Amazon store (Amazon.co.jp, .com.br, .com.mx)'),
 ('UAE, Saudi Arabia, Oman, Qatar, Kuwait, Bahrain, Egypt, Singapore, Turkey, Poland, Sweden, Belgium','Amazon.com (the local Amazon stores there do not sell Kindle eBooks)'),
 ('Pakistan, Bangladesh, Nepal, Sri Lanka, Africa, the rest of Asia and other countries','Amazon.com'),
 ('India','Amazon.in until 26 February 2027; Amazon.com from 27 February 2027')]
tbl='<div class="table-responsive"><table class="table table-sm" style="font-size:14.5px"><thead><tr><th>Where you live</th><th>Buy the Kindle edition on</th></tr></thead><tbody>'+''.join('<tr><td>%s</td><td>%s</td></tr>'%(E(a),E(b)) for a,b in STORES)+'</tbody></table></div>\n'

FAQ=[("Do I need a Kindle device?","No. The free Kindle app works on Android and iPhone phones and tablets, and on Windows and Mac computers. You can also read in a web browser with Kindle for Web. One purchase can be read on all of your devices."),
("I use an iPhone or iPad. How do I buy?","In many countries the Kindle app on iPhone and iPad does not let you buy books inside the app. Buy the book on your Amazon store in Safari or any browser, and it appears in the Kindle app a few seconds later."),
("Which currency will I pay in?","Your Amazon store shows the price in its own currency, with any local tax added at checkout. On Amazon.com, readers outside the US pay in US dollars with an international credit or debit card, or with an Amazon.com gift card."),
("Can I read part of the book before I buy?","Yes. Each book below has a “Read a free sample” button that opens Amazon's own Kindle preview in your browser, with no sign-in. Most exam books also have a free timed mock test on this site."),
("My Amazon account is registered in another country. Which store do I use?","A Kindle account belongs to one country's store. Use the store your account is set to; you can change it under Manage Your Content and Devices, Preferences, Country/Region Settings on Amazon."),
("Are there printed (paperback) editions?","Not at present. The question banks are very long, so they are published as Kindle eBooks, which also lets the search and the links between questions work.")]
faq=''.join('<h3 class="mt-4" style="font-size:1.1rem">%s</h3><p>%s</p>\n'%(E(q),E(a)) for q,a in FAQ)

body=f'''
<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>
<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul><li>All the books are Kindle eBooks, sold on Amazon in most countries.</li><li>The buttons on this page put your own Amazon store first, based on your device's time zone and language.</li><li>You do not need a Kindle: the free Kindle app works on phones, tablets and computers.</li><li>Every book has a free sample, and most exam books have a free mock test on this site.</li></ul></div>

<p>These books are written for exams around the world: the FRCOphth in the UK, the OKAP and ABO in the US, the FEBO in Europe and the ICO examinations, and licensing exams for optometrists, technicians and nurses. This page lists the books by exam and region, tells you which Amazon store to use, and answers the common questions about buying and reading a Kindle book from outside India.</p>

<h2 id="which-store" class="grad-section">Which Amazon store to use</h2>
<p>Use the Amazon store of the country your Amazon account is registered in. If a store is not listed, use Amazon.com.</p>
{tbl}
<h2 id="uk" class="grad-section">United Kingdom and Ireland: FRCOphth</h2>
<p>For the Royal College of Ophthalmologists examinations. See also the <a href="frcophth-part-1-high-yield.html">FRCOphth Part 1 high-yield guide</a>, the <a href="frcophth-part-2-oral-guide.html">Part 2 oral guide</a> and <a href="working-as-ophthalmologist-in-uk.html">working as an ophthalmologist in the UK</a>.</p>
{B['frc1']}{B['frc2']}
<h2 id="us-canada" class="grad-section">United States and Canada: OKAP, ABO, NBEO, OEBC, CRNO and technician certification</h2>
<p>For residents, the <a href="okap-study-plan.html">OKAP study plan</a> and <a href="abo-written-qualifying-exam-study-plan.html">ABO study plan</a> go with the book. International medical graduates can start with <a href="us-ophthalmology-residency-for-international-graduates.html">US ophthalmology residency for international graduates</a>.</p>
{B['okap']}{B['optom']}{B['tech']}{B['nurse']}
<h2 id="europe" class="grad-section">Europe: FEBO</h2>
{B['febo']}
<h2 id="international" class="grad-section">International, Gulf, Africa and Asia: ICO examinations and licensing</h2>
<p>For readers in the Gulf, Africa, South-East Asia and elsewhere. See <a href="international-ophthalmology-exams.html">international ophthalmology exams</a> and the free <a href="gulf-ophthalmology-licensing-mock-test.html">Gulf ophthalmology licensing mock test</a> and <a href="optometry-mock-test-gulf-licensing.html">Gulf optometry mock test</a>.</p>
{B['fico']}
<h2 id="australia" class="grad-section">Australia and New Zealand: OCANZ</h2>
<p>OptomDecoded (above, under the United States) also covers the OCANZ competency assessment for optometrists.</p>

<h2 id="clinical-reasoning" class="grad-section">For every country: clinical reasoning and oral exams</h2>
<p>A question bank tests what you know. These books train how you reach the answer, which is what vivas, orals and clinical cases reward, wherever you sit them.</p>
{B['sher']}{B['court']}{B['mind']}{B['expl']}
<h2 id="practical" class="grad-section">For every country: Practical Eye Care, from machine to decision</h2>
<p>Five short handbooks for residents, optometrists and technicians who use the machines every day.</p>
{B['pec']}
<h2 id="questions" class="grad-section">Common questions from readers outside India</h2>
{faq}
<p>See the <a href="mykindlebooks.html">full list of books</a>, or use <a href="which-exam-book-chooser.html">Which Book for Which Exam?</a> to match a book to your exam.</p>
'''
t=T
# head
t=re.sub(r'<title>.*?</title>','<title>'+E(TITLE)+' | RPC Rounds</title>',t,count=1,flags=re.S)
for k in ('description',):
    t=re.sub(r'(<meta name="description" content=")[^"]*"',lambda m:m.group(1)+E(DESC)+'"',t,1)
t=re.sub(r'(property="og:title" content=")[^"]*"',lambda m:m.group(1)+E(TITLE)+'"',t,1)
t=re.sub(r'(name="twitter:title" content=")[^"]*"',lambda m:m.group(1)+E(TITLE)+'"',t,1)
t=re.sub(r'(property="og:description" content=")[^"]*"',lambda m:m.group(1)+E(DESC)+'"',t,1)
t=re.sub(r'(name="twitter:description" content=")[^"]*"',lambda m:m.group(1)+E(DESC)+'"',t,1)
# BlogPosting
def bp(m):
    d=json.loads(m.group(1))
    if isinstance(d,dict) and d.get('@type')=='BlogPosting':
        d['headline']=TITLE; d['description']=DESC; d['datePublished']=d['dateModified']='2026-12-09'
        return '<script type="application/ld+json">\n'+json.dumps(d,indent=2,ensure_ascii=False)+'\n</script>'
    if isinstance(d,dict) and d.get('@type')=='BreadcrumbList':
        d['itemListElement'][2]={"@type":"ListItem","position":3,"name":"My Books","item":"https://www.sadbhaavclinic.com/mykindlebooks.html"}
        d['itemListElement'][3]={"@type":"ListItem","position":4,"name":SHORT}
        return '<script type="application/ld+json">\n'+json.dumps(d,indent=2,ensure_ascii=False)+'\n</script>'
    return m.group(0)
t=re.sub(r'<script type="application/ld\+json">(.*?)</script>',bp,t,flags=re.S)
# breadcrumbs html + h1 + audience
t=re.sub(r'<p class="breadcrumbs mb-0">.*?</p>','<p class="breadcrumbs mb-0"><span class="mr-2"><a href="index.html">Home <i class="fa fa-chevron-right"></i></a></span><span class="mr-2"><a href="ophthalmology.html">Ophthalmology Blog <i class="fa fa-chevron-right"></i></a></span><span class="mr-2"><a href="mykindlebooks.html">My Books <i class="fa fa-chevron-right"></i></a></span><span>'+E(SHORT)+'</span></p>',t,1,flags=re.S)
t=re.sub(r'<h1 class="mb-3 icon-accent-orange">.*?</h1>','<h1 class="mb-3 icon-accent-orange">'+E(TITLE)+'</h1>',t,1,flags=re.S)
t=re.sub(r'<p class="rpc-aud" data-aud="[^"]*">.*?</p>','<p class="rpc-aud" data-aud="POTA">For: <a href="for-pg-residents.html">PG residents</a> · <a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a> · <a href="optometry.html">Optometrists</a> · <a href="allied-eye-care.html">Allied eye-care staff</a></p>',t,1,flags=re.S)
# main body: from after <div class="text pl-8"> up to the cite-box
i=t.index('<div class="text pl-8">')+len('<div class="text pl-8">'); j=t.index('<div class="cite-box"')
t=t[:i]+'\n'+body+'\n'+t[j:]
# cite box
t=re.sub(r'(<p class="cite-text"[^>]*>)Patel D\. .*?RPC Rounds','\\1Patel D. '+E(TITLE)+'. RPC Rounds',t,1,flags=re.S)
t=re.sub(r'Updated Novem\w* 2026','Updated December 2026',t)
# share links data-title
t=re.sub(r'(class="share-links" data-url="[^"]*" data-title=")[^"]*"',lambda m:m.group(1)+E(TITLE)+' | RPC Rounds"',t,1)
t=t.replace(OLD,F)
# keep nav dropdown link to the chooser
t=t.replace('<a class="dropdown-item" href="%s">Which Book for Which Exam?</a>'%F,'<a class="dropdown-item" href="%s">Which Book for Which Exam?</a>'%OLD)
# related posts
t=re.sub(r'(<div class="related-posts mt-5 mb-4">.*?<ul class="list-unstyled">).*?(</ul>)',lambda m:m.group(1)+'\n          <li><a href="which-exam-book-chooser.html">Which book for which exam?</a></li>\n          <li><a href="decoded-series-ophthalmology-exam-books.html">Decoded series</a></li>\n          <li><a href="international-students-ophthalmology-optometry.html">International students</a></li>\n          <li><a href="mock-tests.html">Free mock tests</a></li>\n  '+m.group(2),t,1,flags=re.S)
open(F,'w',encoding='utf-8').write(t)
print('ok',len(t))
