 /* ---------- Watering eye: lacrimal examination, syringing and probing ---------- */
 M.watering=function(root){
  var W=600,H=400,K=9;
  var LP={x:270,y:178},UP={x:272,y:108};
  var PATH={lower:[LP,{x:270,y:196},{x:345,y:188},{x:356,y:184},{x:383,y:180}],upper:[UP,{x:272,y:90},{x:345,y:160},{x:356,y:170},{x:383,y:174}]};
  var NLDP=[{x:371,y:178},{x:371,y:200},{x:375,y:318},{x:377,y:334}];
  var THROAT=[{x:371,y:190},{x:373,y:250},{x:375,y:318},{x:392,y:332},{x:470,y:338},{x:575,y:330}];
  function plen(p){var L=0;for(var k=1;k<p.length;k++)L+=Math.hypot(p[k].x-p[k-1].x,p[k].y-p[k-1].y);return L}
  function at(p,d){for(var k=1;k<p.length;k++){var a=p[k-1],b=p[k],l=Math.hypot(b.x-a.x,b.y-a.y);if(d<=l||k===p.length-1){var u=l?Math.min(1,d/l):0;return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,dx:(b.x-a.x)/(l||1),dy:(b.y-a.y)/(l||1)}}d-=l}return p[p.length-1]}
  function proj(p,q){var best=1e9,bd=0,acc=0;for(var k=1;k<p.length;k++){var a=p[k-1],b=p[k],vx=b.x-a.x,vy=b.y-a.y,l2=vx*vx+vy*vy,u=clamp(((q.x-a.x)*vx+(q.y-a.y)*vy)/l2,0,1),px=a.x+vx*u,py=a.y+vy*u,dd=Math.hypot(q.x-px,q.y-py);if(dd<best){best=dd;bd=acc+Math.sqrt(l2)*u}acc+=Math.sqrt(l2)}return {d:bd,dist:best}}
  function C0(o){var d={punct:'normal',men:0.25,fddt:'normal',sac:'none',ropl:'none',can:'none',block:'none',content:'clear',j1:'pos',j2:'na',dist:'4 mm (normal)',snap:'brisk',gap:0,bell:'good',blink:'full and regular',tbut:'12 seconds',schirmer:'18 mm in 5 minutes',nose:'normal nasal mucosa and septum',out:0,red:0,lashes:'normal, none touching the eye',infant:false,lid:'lid margins healthy'};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Baby with a watery, sticky eye since birth',c:C0({infant:true,men:0.8,fddt:'delayed',ropl:'mucoid',block:'nld',content:'mucoid',j1:'neg'}),
   h:'Girl, 13 months. Right eye watery and sticky since the first weeks of life; lashes crusted in the mornings; the eye itself is never red. Massage has not helped. Probing is done under general anaesthesia.',
   steps:[{q:'What is the diagnosis?',o:['Congenital nasolacrimal duct obstruction (CNLDO)','Congenital glaucoma','Bacterial conjunctivitis','Punctal agenesis'],a:0,e:'Watering and mucoid discharge since birth, a white eye, a raised tear meniscus, delayed dye disappearance and mucoid reflux on pressing over the sac: the membrane at the valve of Hasner has not opened.',w:{1:'Congenital glaucoma also waters, but with photophobia, a large hazy cornea and raised pressure. Always look for it.',2:'Conjunctivitis gives a red eye and does not last for a year.',3:'The puncta are present.'}},
    {q:'What must you exclude in every watering infant?',o:['Congenital glaucoma: corneal size and clarity, photophobia, pressure','Retinoblastoma','Amblyopia only','Nothing else'],a:0,e:'Epiphora with photophobia and a large or cloudy cornea is glaucoma until proved otherwise.'},
    {q:'Management?',o:['Most resolve by 12 months with lacrimal sac massage (Crigler); probing at about 12–13 months if it persists (success about 80–90%); then repeat probing with intubation or balloon dacryoplasty; DCR rarely','DCR at 6 months','Long-term topical antibiotics until school age','Syringing in the clinic every week'],a:0,e:'Topical antibiotics only for episodes of infected discharge. An acute dacryocystitis in an infant needs systemic antibiotics.'}],
   find:['Raised tear meniscus with mucoid discharge on the lashes.','Delayed fluorescein disappearance.','Mucoid reflux from the puncta on pressing over the sac.','At probing: a hard stop, then a "give" as the membrane at the valve of Hasner opens; fluorescein recovered from the nose.']},
  {t:'Watering and sticky discharge for 2 years',c:C0({men:0.9,fddt:'delayed',ropl:'mucopus',block:'nld',content:'mucopus',j1:'neg',j2:'na'}),
   h:'Woman, 56. Right eye watering for 2 years, now with sticky discharge that comes back after every course of drops. Booked for cataract surgery next month.',
   steps:[{q:'What is the diagnosis?',o:['Primary acquired nasolacrimal duct obstruction with chronic dacryocystitis','Canalicular obstruction','Lacrimal pump failure','Dry eye with reflex watering'],a:0,e:'Regurgitation of mucopus on pressure over the sac, a hard stop on syringing and reflux through the opposite punctum with nothing reaching the throat.',w:{1:'A canalicular block gives a soft stop, and the sac is empty.',2:'In pump failure the system is patent on syringing.',3:'Dry eye does not give mucopus from the sac.'}},
    {q:'What does a hard stop tell you?',o:['The cannula has crossed the canaliculi and the sac and reached the bone of the lacrimal fossa, so the block is below the sac (nasolacrimal duct)','The block is in the canaliculus','The punctum is closed','The system is normal'],a:0,e:'A soft (spongy) stop means the tip has not reached the sac: canalicular or common canalicular block.'},
    {q:'Management?',o:['Dacryocystorhinostomy (external or endonasal); treat the infected sac before intraocular surgery (a source of endophthalmitis)','Probing','Long-term topical antibiotics','Punctal plugs'],a:0,e:'Cataract surgery should wait until the sac is dealt with, or at least until regurgitation has stopped.'}],
   find:['Raised tear meniscus; delayed dye disappearance.','Mucopus regurgitates on pressing over the sac.','Syringing: hard stop; mucopus refluxes from the opposite punctum; nothing to the throat.']},
  {t:'Painful red swelling at the inner corner',c:C0({men:0.8,fddt:'delayed',sac:'acute',ropl:'pain',block:'nld',content:'mucopus',red:0.4,noSyr:'Do not syringe or probe an acutely inflamed sac: it is very painful and can spread the infection. Treat first; syringe later.'}),
   h:'Man, 62. Two days of a painful, hot swelling below the inner corner of the right eye, fever. Watery eye for a year before this.',
   steps:[{q:'What is the diagnosis?',o:['Acute dacryocystitis','Preseptal cellulitis from a stye','Ethmoid sinusitis with orbital cellulitis','Lacrimal sac tumour'],a:0,e:'A tender, red, fluctuant swelling below the medial canthal tendon over the lacrimal sac, after a long history of watering.',w:{1:'The swelling is centred on the sac, below the medial canthal tendon.',2:'Check eye movements, vision and proptosis to make sure the orbit is not involved; here they are normal.',3:'A tumour is usually painless and may extend above the tendon, with bloody tears.'}},
    {q:'What should you NOT do now?',o:['Syringe or probe the system','Give systemic antibiotics','Check vision and eye movements','Apply warm compresses'],a:0,e:'Syringing an acute dacryocystitis is painful and risks spreading infection.'},
    {q:'Management?',o:['Systemic antibiotics (covering staphylococci and streptococci), warm compresses, incision and drainage if pointing; DCR once it has settled','Topical antibiotics alone','Immediate probing','Steroid drops'],a:0,e:'Admit and image if there is any sign of orbital spread (proptosis, restricted movements, reduced vision).'}],
   find:['Red, hot, tender swelling below the medial canthal tendon.','Raised tear meniscus.','Pressure over the sac: too painful; no syringing in the acute phase.']},
  {t:'Bloody tears and a lump at the inner corner',c:C0({men:0.6,fddt:'delayed',sac:'mass',ropl:'blood',block:'nld',content:'blood',j1:'neg'}),
   h:'Man, 58. Watering for 6 months; twice noticed blood-stained tears. A firm painless lump at the inner corner of the right eye, growing slowly.',
   steps:[{q:'What should you suspect?',o:['Lacrimal sac tumour','Simple mucocele','Acute dacryocystitis','Canaliculitis'],a:0,e:'Bloody tears, a firm mass extending above the medial canthal tendon and blood on syringing are red flags for a sac tumour (squamous or transitional cell carcinoma, lymphoma, melanoma).',w:{1:'A mucocele lies below the tendon, is soft and regurgitates clear mucus.',2:'There is no pain or redness.',3:'Canaliculitis affects the lid near the punctum.'}},
    {q:'Next step?',o:['CT or MRI of the orbit and sac, nasal endoscopy, then biopsy','Routine DCR straight away','Probing','Topical antibiotics and review in 6 months'],a:0,e:'A DCR without suspicion can open the tumour into the nose and delay diagnosis.'},
    {q:'Which finding is the key warning sign?',o:['A mass extending above the medial canthal tendon, with bloody tears','A raised tear meniscus','Mucoid regurgitation','Watering only in the wind'],a:0,e:'Inflammatory sac swellings stay below the tendon; growth above it suggests a tumour.'}],
   find:['Firm mass at the medial canthus extending above the medial canthal tendon.','Blood-stained regurgitation on pressure.','Syringing: hard stop, blood-tinged reflux.']},
  {t:'Watering since a viral red eye last year',c:C0({men:0.7,fddt:'delayed',block:'commonCan',content:'clear',j1:'neg',j2:'neg'}),
   h:'Woman, 34. Right eye has watered constantly since a severe viral conjunctivitis 8 months ago. No discharge, no swelling.',
   steps:[{q:'Where is the block?',o:['Common canalicular obstruction','Nasolacrimal duct obstruction','Punctal stenosis','No block: reflex watering'],a:0,e:'A soft stop at about 10 mm from either punctum, with clear fluid regurgitating from the opposite punctum, means the cannula cannot enter the sac: the common canaliculus is blocked.',w:{1:'An NLD block gives a hard stop (the cannula reaches the sac).',2:'The puncta are normal and easy to enter.',3:'Syringing would be patent.'}},
    {q:'Why does fluid come back from the other punctum?',o:['Both canaliculi join before the block, so fluid passes from one into the other','The cannula went into the other canaliculus','The sac is full','The punctum is everted'],a:0,e:'If fluid returns from the same punctum, the block is in that canaliculus.'},
    {q:'Management?',o:['Depends on where the block is: canalicular trephination with silicone intubation, or DCR with retrograde canaliculostomy; if less than about 8 mm of canaliculus is open, a conjunctivo-DCR with a Lester Jones tube','Probing in the clinic','Punctoplasty','Topical steroids only'],a:0,e:'Canalicular blocks also follow herpes, trauma and drugs such as docetaxel or S-1.'}],
   find:['Normal puncta.','Syringing from either punctum: soft stop at about 10 mm; clear reflux from the opposite punctum.']},
  {t:'Elderly man, watering worse indoors too',c:C0({punct:'stenosed',men:0.6,fddt:'delayed',block:'punctum',content:'clear',j1:'neg',j2:'neg'}),
   h:'Man, 74. Both eyes water, right worse, for a year; no discharge. Uses glaucoma drops. Look closely at the puncta.',
   steps:[{q:'What is the cause?',o:['Punctal stenosis','Nasolacrimal duct obstruction','Lacrimal pump failure','Canaliculitis'],a:0,e:'The puncta are pinpoint and the cannula cannot enter until they are dilated; after dilation the system is patent.',w:{1:'After dilation, saline passes freely to the throat.',2:'The blink and lid tone are normal.',3:'There is no pouting punctum or discharge.'}},
    {q:'Which factor may have contributed?',o:['Long-term topical glaucoma drops (and their preservatives) and chronic blepharitis','Thyroid disease','A previous stye','High myopia'],a:0,e:'Other causes: ageing, ectropion with punctal eversion, herpes, radiation and topical antivirals.'},
    {q:'Management?',o:['Punctal dilation, then punctoplasty (for example a three-snip procedure) if it recurs; treat blepharitis; consider preservative-free drops','DCR','Probing of the NLD','Punctal plugs'],a:0,e:'Plugs would make the watering worse.'}],
   find:['Pinpoint puncta: the cannula cannot enter.','After dilation: hard stop, saline to the throat.']},
  {t:'Recurrent "conjunctivitis" with a red inner lid',c:C0({punct:'pouting',men:0.4,fddt:'normal',can:'granules',block:'none',content:'clear',red:0.3,j1:'pos'}),
   h:'Woman, 52. Six months of watering and discharge from the inner corner of the right eye, treated as conjunctivitis three times. The inner part of the lower lid is red and slightly swollen.',
   steps:[{q:'What is the diagnosis?',o:['Canaliculitis','Nasolacrimal duct obstruction','Chalazion','Acute dacryocystitis'],a:0,e:'A pouting, red punctum, swelling along the canaliculus and gritty yellow "sulphur granules" expressed on pressure; syringing is usually patent.',w:{1:'The system is patent on syringing.',2:'A chalazion is a nodule in the tarsus, away from the punctum.',3:'The sac is not swollen or tender.'}},
    {q:'Most common organism?',o:['Actinomyces israelii (a Gram-positive anaerobic bacterium)','Herpes simplex virus','Chlamydia trachomatis','Staphylococcus epidermidis alone'],a:0,e:'Propionibacterium (Cutibacterium) and fungi also cause it. Previous punctal plugs are a risk factor.'},
    {q:'Management?',o:['Canaliculotomy and curettage to remove the concretions (topical antibiotics alone rarely cure it); send the material for microbiology','Topical antibiotics only','DCR','Probing of the NLD'],a:0,e:'Concretions must be removed or it keeps recurring.'}],
   find:['Pouting, red punctum.','Yellow granules expressed on pressing along the canaliculus.','Syringing patent.']},
  {t:'Watering eye with a sagging lower lid',c:C0({punct:'everted',out:1.6,men:0.7,fddt:'delayed',block:'none',content:'clear',dist:'10 mm (lax)',snap:'slow',j1:'neg',j2:'neg',lid:'medial lower lid turned out; punctum not touching the tear lake'}),
   h:'Man, 79. Right eye waters constantly and he keeps wiping it downwards; inner part of the lower lid looks red.',
   steps:[{q:'What is the cause?',o:['Medial ectropion with punctal eversion (lower lid laxity)','Nasolacrimal duct obstruction','Canaliculitis','Lacrimal pump failure from facial palsy'],a:0,e:'The punctum is turned away from the globe, the lid is lax on distraction and snap-back, and syringing is patent.',w:{1:'Syringing is patent.',2:'The punctum is everted, not pouting with granules.',3:'Blink and closure are normal.'}},
    {q:'Which tests confirm the laxity?',o:['Distraction test (more than 6 mm is lax) and snap-back test','Schirmer test','Jones II test','Hertel exophthalmometry'],a:0,e:'Wiping downwards makes the ectropion worse.'},
    {q:'Management?',o:['Medial spindle (tarso-conjunctival excision) with a lateral tarsal strip to correct the laxity; advise wiping upwards and inwards','DCR','Punctal plugs','Probing'],a:0,e:'Treat the lid position; the drainage system is open.'}],
   find:['Medial ectropion; punctum everted.','Distraction 10 mm; slow snap-back.','Syringing patent.']},
  {t:'Watering after a facial palsy',c:C0({men:0.7,fddt:'delayed',block:'none',content:'clear',gap:3,bell:'good (cornea covered when the eye rolls up)',blink:'weak and incomplete on the right',dist:'8 mm',snap:'slow',j1:'neg',j2:'neg',lid:'lower lid slightly sagging'}),
   h:'Man, 45. Right Bell’s palsy 3 months ago, recovering slowly. Right eye waters, especially outdoors, and feels gritty.',
   steps:[{q:'Why does the eye water?',o:['Lacrimal pump failure (weak orbicularis) with exposure and reflex tearing','Nasolacrimal duct obstruction','Punctal stenosis','Canaliculitis'],a:0,e:'The blink is weak and incomplete, the lid does not close fully (lagophthalmos), and syringing is patent: tears are not pumped into the sac.',w:{1:'Syringing is patent.',2:'The puncta are normal.',3:'No discharge or pouting punctum.'}},
    {q:'What matters most for this eye?',o:['Protecting the cornea: check closure, Bell’s phenomenon, corneal sensation and staining','Measuring the tear meniscus','Syringing every month','Nasal endoscopy'],a:0,e:'Poor Bell’s phenomenon or reduced sensation greatly increases the risk of exposure ulcers.'},
    {q:'Management?',o:['Lubricant drops by day and ointment at night, taping at night; if closure stays poor, upper lid loading (gold or platinum weight), lateral tarsal strip or tarsorrhaphy','DCR','Punctal dilation','Probing'],a:0,e:'Do not do a DCR: the drainage system is not blocked.'}],
   find:['Weak, incomplete blink; lagophthalmos 3 mm.','Raised meniscus and delayed dye disappearance despite a patent system.','Syringing patent.']},
  {t:'Watering in the wind, burning and gritty',c:C0({men:0.25,fddt:'normal',block:'none',content:'clear',tbut:'4 seconds (short)',schirmer:'12 mm in 5 minutes',lid:'capped meibomian glands, thick toothpaste secretion on pressure, lid margin telangiectasia',j1:'pos'}),
   h:'Woman, 50. Both eyes water outdoors and when reading, with burning and grittiness that is worse in the evening. Uses a computer all day.',
   steps:[{q:'What is the cause of the watering?',o:['Reflex tearing from evaporative dry eye due to meibomian gland dysfunction','Nasolacrimal duct obstruction','Punctal stenosis','Lacrimal pump failure'],a:0,e:'A normal tear meniscus, normal dye disappearance, a patent system, a short tear break-up time and blocked meibomian glands.',w:{1:'Syringing is patent and the dye clears normally.',2:'The puncta are normal.',3:'Blink and closure are normal.'}},
    {q:'Which simple test shows the problem?',o:['Tear break-up time with fluorescein (under 10 seconds is abnormal)','Syringing','Jones II test','Dacryocystography'],a:0,e:'Always look at the lids and tear film before investigating the drainage system.'},
    {q:'Management?',o:['Warm compresses and lid hygiene, lubricants, screen breaks; treat MGD (for example doxycycline or azithromycin in severe cases; thermal pulsation or intense pulsed light where available)','DCR','Punctal plugs as first step','Probing'],a:0,e:'Plugs help aqueous-deficient dry eye, not watering from MGD.'}],
   find:['Normal meniscus and normal dye disappearance.','Short tear break-up time (4 s).','Capped meibomian glands with thick secretion.','Syringing patent.']},
  {t:'Watering only, no discharge; syringing goes through',c:C0({men:0.6,fddt:'delayed',block:'partial',content:'clear',j1:'neg',j2:'pos'}),
   h:'Woman, 48. Right eye waters most of the time for a year; no discharge, no swelling. Syringing elsewhere was "patent".',
   steps:[{q:'What is the diagnosis?',o:['Partial (functional) nasolacrimal duct obstruction','Normal system: no treatment needed','Common canalicular block','Punctal stenosis'],a:0,e:'Delayed dye disappearance and a negative Jones I, but saline passes on syringing with pressure and the Jones II test recovers dye from the nose: dye reached the sac, so the narrowing is in the duct.',w:{1:'The delayed dye disappearance and negative Jones I show the system is not working normally.',2:'Syringing reaches a hard stop.',3:'The puncta are normal.'}},
    {q:'What does a positive Jones II (dye recovered on syringing) mean?',o:['Dye had entered the sac, so the puncta and canaliculi work; the partial block is in the nasolacrimal duct','The canaliculi are blocked','The system is completely normal','The pump has failed'],a:0,e:'A negative Jones II (clear saline) points to a punctal, canalicular or pump problem.'},
    {q:'Management?',o:['If symptoms justify it: DCR (success is lower than for complete blocks); intubation or balloon dacryoplasty are options; exclude dry eye and lid causes first','Punctoplasty','Probing in the clinic','Nothing can be done'],a:0,e:'Dacryoscintigraphy can show delayed transit when the anatomy is open.'}],
   find:['Delayed dye disappearance; Jones I negative.','Syringing: hard stop; fluid to the throat only with pressure, some reflux.','Jones II positive (dye in the nose).']}
  ];
  function init(st){st.view='face';st.p='lower';st.s=0;st.drag=false;st.anaes=false;st.dil=false;st.pull=false;st.push=0;st.flow=null;st.press=0;st.closeE=false;st.probe=false;st.rot=false;st.s2=0;st.pop=false;st.push2=0;st.lastFeel='';st.res=null}
  function path(st){return st.probe?PATH.upper:PATH[st.p]}
  function capS(st){var c=st.c,L=plen(path(st))/K;if(st.probe)return L;if(c.block==='commonCan')return 10.3;if(c.block==='lowerCan'&&st.p==='lower')return 6;return L}
  function feel(st){var L=plen(path(st))/K,cp=capS(st);if(st.s<cp-0.05)return '';return cp<L-0.2?'Soft stop: spongy feel, and the medial canthus moves when you push (the tip has not reached the sac), at about '+cp.toFixed(0)+' mm.':'Hard stop: you feel bone through the sac (the tip is in the sac).'}
  function result(st){var c=st.c,other=st.p==='lower'?'upper':'lower',ct={clear:'clear saline',mucoid:'clear mucus',mucopus:'mucopus',blood:'blood-stained fluid'}[c.content];
   if(st.s<2.2)return {t:'The tip is still in the vertical ampulla: fluid refluxes around the cannula from the same punctum. This tells you nothing; advance horizontally first.',f:'same',col:'clear'};
   var b=c.block;if(b==='punctum'||b==='none')return {t:'Saline passes freely; the patient tastes salt and swallows. The system is patent'+(b==='punctum'?' once the punctum has been dilated.':'.'),f:'throat',col:'clear'};
   if(b==='partial')return {t:'Saline reaches the throat only with extra pressure, and some refluxes from the '+other+' punctum: partial obstruction.',f:'partial',col:'clear'};
   if(b==='commonCan')return {t:'Nothing reaches the throat; clear saline refluxes from the '+other+' punctum.',f:'other',col:'clear'};
   if(b==='lowerCan'&&st.p==='upper')return {t:'Saline passes to the throat from the upper punctum.',f:'throat',col:'clear'};
   if(b==='lowerCan'&&st.p==='lower')return {t:'Nothing reaches the throat; clear saline refluxes from the same (lower) punctum.',f:'same',col:'clear'};
   return {t:'Nothing reaches the throat; '+ct+' refluxes from the '+other+' punctum.',f:'other',col:c.content}}
  var COL={clear:'rgba(150,200,255,.95)',mucoid:'rgba(235,235,225,.95)',mucopus:'rgba(235,205,90,.95)',blood:'rgba(200,40,40,.95)'};
  function tools(st,api){var c=st.c;var R=[];
   R.push({l:'View',b:[{t:'Patient',on:st.view==='face',f:function(){st.view='face';st.probe=false}},{t:'Drainage system (schematic)',on:st.view==='sys',f:function(){st.view='sys'}}]});
   if(st.view==='face'){
    R.push({l:'Look and test',b:[{t:'Tear meniscus',f:function(){api.say('Tear meniscus: '+(c.men>=0.5?'raised, about '+c.men.toFixed(1)+' mm (normal under 0.3 mm)':'normal height (about 0.2–0.3 mm)')+'.')}},
     {t:'Puncta and lid',f:function(){api.say('Puncta: '+{normal:'normal size, apposed to the globe',stenosed:'pinpoint (stenosed)',everted:'lower punctum everted, away from the tear lake',pouting:'lower punctum pouting and red'}[c.punct]+'. Lids: '+c.lid+'.')}},
     {t:'Dye disappearance (5 min)',on:st.fddt,f:function(){st.fddt=!st.fddt;if(st.fddt)api.say('Fluorescein dye disappearance at 5 minutes: '+(c.fddt==='normal'?'dye cleared (normal).':'dye retained in a high meniscus (delayed).'))}},
     {t:'Press over the sac',f:function(){st.press=2.5;api.say({none:'Pressure over the sac: nothing regurgitates.',mucoid:'Pressure over the sac: clear mucoid fluid regurgitates through the puncta.',mucopus:'Pressure over the sac: mucopus regurgitates through the puncta.',blood:'Pressure over the sac: firm mass; blood-stained fluid regurgitates.',pain:'Pressure over the sac: very tender; the patient pulls away.'}[c.ropl])}},
     {t:'Press along the canaliculus',f:function(){st.press=2.5;api.say(c.can==='granules'?'Pressure along the lower canaliculus: yellow gritty granules and pus come out of the punctum.':'Pressure along the canaliculus: nothing comes out.')}}]});
    R.push({l:'Lids and tears',b:[{t:'Close eyes gently',on:st.closeE,f:function(){st.closeE=!st.closeE;if(st.closeE)api.say('Closure: '+(c.gap?'lagophthalmos of '+c.gap+' mm':'complete')+'. Bell’s phenomenon: '+c.bell+'. Blink: '+c.blink+'.')}},
     {t:'Lid laxity',f:function(){api.say('Lower lid distraction: '+c.dist+'; snap-back: '+c.snap+'.')}},
     {t:'Tear film',f:function(){api.say('Tear break-up time: '+c.tbut+'. Schirmer (no anaesthetic): '+c.schirmer+'.')}},
     {t:'Lashes',f:function(){api.say('Lashes: '+c.lashes+'.')}},
     {t:'Jones I',f:function(){api.say('Jones I (primary dye test, cotton bud under the inferior turbinate at 5 minutes): '+(c.j1==='pos'?'dye recovered (positive: physiologically patent).':'no dye (negative).'))}},
     {t:'Nose',f:function(){api.say('Anterior rhinoscopy / endoscopy: '+c.nose+'.')}}]})}
   else{
    if(!st.probe)R.push({l:'Syringing',b:[{t:'Lower punctum',on:st.p==='lower',f:function(){st.p='lower';st.s=0;st.flow=null}},{t:'Upper punctum',on:st.p==='upper',f:function(){st.p='upper';st.s=0;st.flow=null}},
     {t:'Anaesthetic drop',on:st.anaes,f:function(){st.anaes=true}},{t:'Dilate punctum',on:st.dil,f:function(){st.dil=true;api.say('Punctum dilated with a Nettleship dilator (vertical, then horizontal).')}},
     {t:'Pull lid laterally',on:st.pull,f:function(){st.pull=!st.pull}},
     {t:'Push saline',cls:'pri',dis:st.s<0.5,f:function(){var r=result(st);st.res=r;st.flow={t:0,f:r.f,col:r.col};api.say('Syringing via the '+st.p+' punctum: '+(feel(st)?feel(st)+' ':'')+r.t);if(c.block==='partial')st.jones2=true}},
     {t:'Jones II',dis:!st.flow,f:function(){api.say(c.j2==='na'?'Jones II is done only when Jones I is negative and the system is patent or partly patent.':'Jones II (syringing after Jones I): '+(c.j2==='pos'?'fluorescein-stained saline recovered from the nose (positive: dye had entered the sac).':'clear saline recovered (negative: dye never entered the sac).'))}},
     {t:'Start again',f:function(){st.s=0;st.flow=null}}]});
    R.push({l:'Probing',b:[{t:st.probe?'Probe in use (Bowman 0)':'Probe (under anaesthesia)',on:st.probe,f:function(){if(!c.infant){api.say('Probing does not cure acquired nasolacrimal duct obstruction in adults; syringing gives the diagnosis.');return}st.probe=true;st.s=0;st.rot=false;st.s2=0;st.pop=false;st.push2=0;st.flow=null;api.say('Bowman probe 0 in the upper punctum; the baby is under general anaesthesia.')}},
     st.probe?{t:'Pull lid laterally',on:st.pull,f:function(){st.pull=!st.pull}}:null,
     st.probe?{t:'Rotate probe 90° down',on:st.rot,dis:st.s<capS(st)-0.1,f:function(){st.rot=true;api.say('Probe rotated 90° against the brow and passed down the nasolacrimal duct, slightly backwards and laterally.')}}:null,
     st.probe?{t:'Irrigate with fluorescein',dis:!st.pop,f:function(){st.flow={t:0,f:'throat',col:'clear',dye:true};api.say('Fluorescein irrigated through the system is recovered from the nose with suction: patent.')}}:null]})}
   return R}
  function down(p,st,api){if(!p)return;st.drag=true;return move(p,st,api)}
  function move(p,st,api){if(!p||!st.drag||st.view!=='sys')return;var c=st.c;
   if(c.noSyr&&!st.probe){st.drag=false;api.say(c.noSyr);return true}
   if(c.infant&&!st.probe){st.drag=false;api.say('Syringing is not done in an awake infant. The diagnosis is clinical; probing is done under anaesthesia.');return true}
   if(c.block==='punctum'&&!st.dil&&!st.probe){st.drag=false;api.say('The punctum is too small for the cannula. Dilate it first.');return true}
   if(st.probe&&st.rot){var q=proj(NLDP,p),T=q.d/K,cap=st.pop?plen(NLDP)/K:plen(NLDP)/K-1.6;var nv=clamp(T,st.s2-1.2,st.s2+1.2);
    if(nv>cap&&!st.pop){st.push2+=Math.max(0,nv-cap);st.s2=cap;if(st.push2>2.2){st.pop=true;api.say('A "give" as the probe passes through the membrane at the valve of Hasner.');return true}if(st.lastFeel!=='m'){st.lastFeel='m';api.say('Resistance low in the duct: the membranous obstruction. Push gently.');return true}return}
    st.s2=Math.max(0,nv);return}
   var P=path(st),q2=proj(P,p),T2=q2.d/K;if(q2.dist>60)return;var ns=clamp(T2,st.s-1.2,st.s+1.2);
   if(ns>2.3&&!st.pull&&st.s<=2.3){st.s=2.3;if(st.lastFeel!=='pull'){st.lastFeel='pull';api.say('Pull the lid laterally to straighten the canaliculus before turning the cannula horizontal; otherwise you may make a false passage.');return true}return}
   var cp=capS(st);if(ns>=cp-0.06){st.s=cp;var f=feel(st);if(f&&st.lastFeel!==f){st.lastFeel=f;api.say(f);return true}return}
   st.s=Math.max(0,ns)}
  function up(p,st){st.drag=false}
  function tick(st,dt){if(st.flow)st.flow.t+=dt;if(st.press>0)st.press-=dt}
  function drawSys(x,st){var c=st.c;x.fillStyle='#10161e';x.fillRect(0,0,W,H);
   // eye outline (right eye from the front)
   x.fillStyle='#e9e1d6';x.beginPath();x.moveTo(60,150);x.bezierCurveTo(120,70,240,70,296,146);x.bezierCurveTo(240,212,120,214,60,150);x.fill();
   x.fillStyle='#5a3a22';x.beginPath();x.arc(178,146,50,0,6.283);x.fill();x.fillStyle='#080808';x.beginPath();x.arc(178,146,17,0,6.283);x.fill();
   x.strokeStyle='#7a4a34';x.lineWidth=3;x.beginPath();x.moveTo(60,150);x.bezierCurveTo(120,70,240,70,296,146);x.bezierCurveTo(240,212,120,214,60,150);x.stroke();
   // bone, nose
   x.fillStyle='#3a3f48';x.fillRect(384,90,10,230);opdLabel(x,'bone (lacrimal fossa)',398,104);
   x.fillStyle='#4b3640';x.beginPath();x.moveTo(380,330);x.quadraticCurveTo(440,300,520,318);x.quadraticCurveTo(470,348,390,345);x.closePath();x.fill();opdLabel(x,'inferior turbinate',440,312);
   x.strokeStyle='#5d6878';x.lineWidth=2;x.beginPath();x.moveTo(372,360);x.lineTo(590,360);x.stroke();opdLabel(x,'nasal floor',500,376);
   // drainage tubes
   function tube(P,w,col){x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();P.forEach(function(q,k){k?x.lineTo(q.x,q.y):x.moveTo(q.x,q.y)});x.stroke()}
   [PATH.lower.slice(0,4),PATH.upper.slice(0,4)].forEach(function(P){tube(P,9,'#b77a7a');tube(P,5,'#f0c4c0')});
   x.fillStyle='#b77a7a';x.beginPath();x.roundRect?x.roundRect(356,112,28,92,12):x.rect(356,112,28,92);x.fill();x.fillStyle='#f0c4c0';x.beginPath();x.roundRect?x.roundRect(360,116,20,84,9):x.rect(360,116,20,84);x.fill();
   tube(NLDP.slice(1),12,'#b77a7a');tube(NLDP.slice(1),7,'#f0c4c0');
   x.strokeStyle='#d8c9a0';x.lineWidth=3;x.beginPath();x.moveTo(296,146);x.lineTo(384,146);x.stroke();x.strokeStyle='rgba(216,201,160,.7)';x.lineWidth=1;x.beginPath();x.moveTo(330,62);x.lineTo(340,144);x.stroke();opdLabel(x,'medial canthal tendon',300,58);
   x.fillStyle='#401818';[LP,UP].forEach(function(q){x.beginPath();x.arc(q.x,q.y,3.2,0,6.283);x.fill()});
   opdLabel(x,'upper punctum',UP.x-6,UP.y-24,'right');opdLabel(x,'lower punctum',LP.x-8,LP.y+30,'right');opdLabel(x,'lacrimal sac',406,170);opdLabel(x,'nasolacrimal duct',388,262);opdLabel(x,'valve of Hasner',300,352);opdLabel(x,'canaliculi',300,214);opdLabel(x,'to throat →',520,300);
   // flow
   if(st.flow){var f=st.flow,col=f.dye?'rgba(120,255,110,.95)':COL[f.col],P=path(st),tip=at(P,st.s*K),lines=[];
    var back=P.slice(0).reverse();var tipBack=[tip].concat(back.filter(function(q){return Math.hypot(q.x-tip.x,q.y-tip.y)>3&&(q.x<tip.x+1)}));
    var other=st.p==='lower'?PATH.upper:PATH.lower;var oth=[tip,{x:360,y:172}].concat(other.slice(0,4).reverse());
    if(f.f==='throat'||f.f==='partial')lines.push([tip].concat(THROAT));
    if(f.f==='same')lines.push(tipBack);if(f.f==='other'||f.f==='partial')lines.push(oth);
    lines.forEach(function(L){var len=plen(L);for(var k=0;k<26;k++){var d=((f.t*90+k*len/26)%len);if(f.t*90<d)continue;var q=at(L,d);x.fillStyle=col;x.beginPath();x.arc(q.x,q.y,2.6,0,6.283);x.fill()}
     var end=L[L.length-1];if(f.t*90>len&&end.x<300){x.fillStyle=col;for(var j=0;j<5;j++){x.beginPath();x.arc(end.x-6-j*3,end.y+((f.t*40+j*9)%60),2.4,0,6.283);x.fill()}}})}
   // instrument
   var P2=path(st);if(st.view==='sys'){var t2=at(P2,st.s*K);
    if(st.probe&&st.rot){var q=at(NLDP,st.s2*K);x.strokeStyle='#cfd6de';x.lineWidth=3;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-8,10);x.stroke()}
    else{var dx=t2.dx||0,dy=t2.dy||1;var bx=t2.x-dx*220,by=t2.y-dy*220;if(st.s<2.2){bx=t2.x;by=st.p==='upper'?t2.y-220:t2.y+220}
     x.strokeStyle=st.probe?'#cfd6de':'#b9c3cf';x.lineWidth=st.probe?3:4;x.beginPath();x.moveTo(t2.x,t2.y);x.lineTo(bx,by);x.stroke();if(!st.probe){x.fillStyle='#8996a6';x.beginPath();x.arc(bx,by,7,0,6.283);x.fill()}}
    var lbl=st.probe?(st.rot?(st.pop?'Probe through the valve of Hasner':'Probe in the duct: '+st.s2.toFixed(0)+' mm'):'Probe: '+st.s.toFixed(1)+' mm'):'Cannula tip: '+st.s.toFixed(1)+' mm from the punctum';opdLabel(x,lbl,12,22)}
   opdLabel(x,'Right eye, schematic, not to scale. Drag the tip along the canaliculus.',12,H-10)}
  function drawFace(x,st){var c=st.c;x.fillStyle='#c48c6c';x.fillRect(0,0,W,H);
   var s=11,ox=220,oy=190;var sk=x.createRadialGradient(330,180,30,330,200,420);sk.addColorStop(0,'#d9a886');sk.addColorStop(1,'#bb8564');x.fillStyle=sk;x.fillRect(0,0,W,H);
   x.fillStyle='rgba(70,42,26,.85)';x.beginPath();x.moveTo(40,58);x.quadraticCurveTo(200,10,410,52);x.quadraticCurveTo(220,34,40,72);x.fill();
   x.strokeStyle='rgba(120,70,45,.35)';x.lineWidth=5;x.beginPath();x.moveTo(470,40);x.quadraticCurveTo(460,200,500,330);x.stroke();
   var E={up:4.5,lo:5.2,gx:0,gy:0,pupil:3.4,crease:7,puncta:true,punctumR:c.punct==='stenosed'?0.12:(c.punct==='pouting'?0.45:0.3),pout:c.punct==='pouting',lowerOut:c.out,meniscus:st.fddt?(c.fddt==='normal'?0.12:0.55+c.men*0.3):c.men*0.55,dye:st.fddt,red:c.red,closed:st.closeE,gap:c.gap};
   var g=opdEye(x,ox,oy,s,'R',E);var sx=g.ic+30,sy=g.icY+30;
   if(c.sac==='acute'){var rg=x.createRadialGradient(sx,sy,6,sx,sy,90);rg.addColorStop(0,'rgba(215,70,60,.85)');rg.addColorStop(1,'rgba(215,70,60,0)');x.fillStyle=rg;x.beginPath();x.arc(sx,sy,90,0,6.283);x.fill();x.fillStyle='rgba(245,220,170,.8)';x.beginPath();x.arc(sx,sy+2,7,0,6.283);x.fill()}
   if(c.sac==='mass'){var mg=x.createRadialGradient(sx-6,sy-30,4,sx,sy-18,40);mg.addColorStop(0,'rgba(240,205,180,.9)');mg.addColorStop(1,'rgba(160,100,75,0)');x.fillStyle=mg;x.beginPath();x.ellipse(sx,sy-18,30,40,0,0,6.283);x.fill()}
   if(st.press>0){var col={mucoid:'rgba(245,245,235,.95)',mucopus:'rgba(235,205,90,.95)',blood:'rgba(190,30,30,.95)'}[c.ropl]||(c.can==='granules'?'rgba(240,200,60,1)':null);
    if(col){var pl=g.lo(0.08);x.fillStyle=col;x.beginPath();x.ellipse(pl.x-4,pl.y+(c.out||0)*s+4,7,5,0,0,6.283);x.fill();if(c.can==='granules'){x.fillStyle='rgba(200,150,30,1)';[[-8,6],[-2,9],[-12,10]].forEach(function(d){x.beginPath();x.arc(pl.x+d[0],pl.y+d[1],2.2,0,6.283);x.fill()})}}
    x.fillStyle='rgba(235,200,180,.6)';x.beginPath();x.arc(sx,sy,16,0,6.283);x.fill()}
   if(c.infant){opdLabel(x,'Infant: lashes crusted with mucoid discharge',12,22);x.fillStyle='rgba(240,235,200,.85)';for(var k=0;k<7;k++){var p=g.up(0.2+k*0.09);x.beginPath();x.arc(p.x,p.y-10,3,0,6.283);x.fill()}}
   if(st.fddt){x.fillStyle='rgba(20,30,90,.18)';x.fillRect(0,0,W,H);opdLabel(x,'Fluorescein 2% in both eyes, 5 minutes later (cobalt blue light)',12,H-30)}
   opdLabel(x,'Right eye; nose to your right',12,H-10)}
  function draw(x,st){if(st.view==='sys')drawSys(x,st);else drawFace(x,st)}
  opdShell(root,{W:W,H:H,cases:C,init:init,tools:tools,draw:draw,down:down,move:move,up:up,tick:tick,lock:function(st){return st.view==='sys'},
   hint:'Use the tests again (meniscus, dye, pressure over the sac, syringing), then choose again.',
   note:'Right eye. Examine the patient, then switch to the drainage system to syringe (or probe the infant). A teaching model; drawings are original and not to scale.'})};
