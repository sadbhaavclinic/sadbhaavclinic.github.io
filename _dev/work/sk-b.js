 /* ---------- 5. Dilution drill: intracameral antibiotics, MMC and 5-FU ---------- */
 M.dilute=function(root){
  function draw(cv,st){var x=cv.x;lab(x,st.cap||'Preparation tray',14,22);
   (st.vials||[]).forEach(function(v,i){var X=40+i*150;x.fillStyle='#dfe7ef';rr(x,X,80,90,130,10);x.fill();x.fillStyle='#9fb3c8';x.fillRect(X+25,62,40,22);x.fillStyle=v[2]||'#1D4E89';x.fillRect(X,130,90,40);
    lab(x,v[0],X+45,155,'#fff',12,'center');lab(x,v[1],X+45,230,'#c9d4e0',12,'center')});
   if(st.syr){x.fillStyle='#e9eef5';x.fillRect(60,270,250,18);x.fillStyle='#8f9aa8';x.fillRect(310,274,80,10);x.fillStyle=st.syrLab?'#fff3c4':'#e9eef5';x.fillRect(120,268,120,22);lab(x,st.syrLab||'(no label)',180,284,st.syrLab?'#1b2a3a':'#C62828',11,'center')}
   if(st.timer!=null){lab(x,'Sponge on tissue: '+st.timer+' min',360,290,'#ffcf5a',14,'center')}}
  function near(v,t,tol){return Math.abs(v-t)<=tol}
  var C=[
   {t:'Cefuroxime 1 mg in 0.1 ml (from a 750 mg vial)',h:'No ready-made intracameral product today. Pharmacy has cefuroxime 750 mg vials for injection. Target: 1 mg in 0.1 ml, two-step dilution, as your unit protocol describes.',
    init:function(st){st.vials=[['Cefuroxime','750 mg powder'],['Saline 0.9%','preservative-free','#3d9b70']];st.trap=rnd(['none','label'])},steps:function(st){return [
    {s:'Step 1 strength',v:'tray',cap:'Step 1: dissolve the vial',kind:'num',t:'You dissolve 750 mg in 7.5 ml of preservative-free saline. What is the concentration?',lab:'Concentration',unit:'mg/ml',
     grade:function(v){return near(v,100,0.5)?{p:2,e:'750 mg ÷ 7.5 ml = 100 mg/ml.'}:{p:0,e:'750 mg ÷ 7.5 ml = 100 mg/ml. Write each step down.',set:{calc:true}}}},
    {s:'Step 2 dilution',v:'tray',cap:'Step 2: dilute to 10 mg/ml',kind:'num',t:'You draw 0.1 ml of the 100 mg/ml solution. To what total volume do you make it up for 10 mg/ml?',lab:'Total volume',unit:'ml',
     grade:function(v){return near(v,1,0.02)?{p:2,e:'0.1 ml of 100 mg/ml contains 10 mg; made up to 1 ml gives 10 mg/ml.'}:{p:0,e:'0.1 ml contains 10 mg; made up to 1.0 ml it is 10 mg/ml. A wrong step here is how tenfold overdoses happen.',set:{calc:true,overdose:true}}}},
    {s:'Dose volume',v:'tray',cap:'Draw up the dose',kind:'num',t:'How much of the 10 mg/ml solution do you inject for 1 mg?',lab:'Volume',unit:'ml',
     grade:function(v){return near(v,0.1,0.005)?{p:2,e:'0.1 ml of 10 mg/ml = 1 mg.',set:{syr:true,syrLab:'Cefuroxime 1 mg/0.1 ml IC'}}:{p:0,e:'0.1 ml of 10 mg/ml = 1 mg.',set:{calc:true,syr:true}}}},
    ch('Label and check','tray',function(st){return st.trap==='label'?'Another syringe on the tray has no label. Your syringe is labelled.':'Before handing it to the surgeon:'},[
     ['Label immediately (drug, dose, route); a second person checks the calculation; discard any unlabelled syringe and left-over solution',2,'Two-person checks and immediate labels prevent wrong-drug and wrong-dose injections.'],
     ['The unlabelled one is probably the same drug: use it',0,'Never use an unlabelled syringe.',{wrongDrug:true}],
     ['Keep the leftover 100 mg/ml vial on the tray for the next case',0,'Leftover concentrated solution next to the dose syringe is the classic tenfold error.',{overdose:true}]],{pre:function(st){st.syr=true}})]}},
   {t:'Moxifloxacin, diluted',h:'Preservative-free moxifloxacin 0.5% is used, diluted 1:1 with BSS for routine cases, as your unit does.',init:function(st){st.vials=[['Moxifloxacin','0.5%, preservative-free'],['BSS','irrigating solution','#3d9b70']]},steps:function(st){return [
    {s:'Percent to mg/ml',v:'tray',cap:'Convert the percentage',kind:'num',t:'0.5% moxifloxacin is how many mg/ml?',lab:'Strength',unit:'mg/ml',grade:function(v){return near(v,5,0.05)?{p:2,e:'1% = 10 mg/ml, so 0.5% = 5 mg/ml.'}:{p:0,e:'1% = 1 g per 100 ml = 10 mg/ml, so 0.5% = 5 mg/ml.',set:{calc:true}}}},
    {s:'Dilute 1:1',v:'tray',cap:'0.5 ml moxifloxacin + 0.5 ml BSS',kind:'num',t:'You mix 0.5 ml of it with 0.5 ml BSS. Concentration?',lab:'Strength',unit:'mg/ml',grade:function(v){return near(v,2.5,0.05)?{p:2,e:'Halved: 2.5 mg/ml.'}:{p:0,e:'Equal volumes halve the strength: 2.5 mg/ml.',set:{calc:true}}}},
    {s:'Dose',v:'tray',cap:'Dose in 0.1 ml',kind:'num',t:'How many micrograms are in 0.1 ml of the diluted solution?',lab:'Dose',unit:'µg',grade:function(v){return near(v,250,1)?{p:2,e:'2.5 mg/ml × 0.1 ml = 0.25 mg = 250 µg.',set:{syr:true,syrLab:'Moxifloxacin 250 µg/0.1 ml IC'}}:{p:0,e:'2.5 mg/ml × 0.1 ml = 0.25 mg = 250 µg.',set:{calc:true,syr:true}}}},
    ch('Which product','tray','Which moxifloxacin may go into the eye?',[
     ['Only a preservative-free formulation (an intracameral product or a preservative-free solution your unit has approved)',2,'Preservatives such as benzalkonium chloride damage the endothelium (TASS).'],
     ['Any moxifloxacin eye drop bottle',0,'Multi-dose bottles may contain preservatives and are not sterile once opened.',{tass:true}]])]}},
   {t:'Mitomycin C for trabeculectomy',h:'Trabeculectomy with MMC on sponges. Pharmacy has a 2 mg MMC vial. Target strength 0.4 mg/ml, and 0.2 mg/ml for the second case.',init:function(st){st.vials=[['Mitomycin C','2 mg powder','#6b3fa0'],['Water for injection','diluent','#3d9b70']]},steps:function(st){return [
    {s:'0.4 mg/ml',v:'tray',cap:'Reconstitute the 2 mg vial',kind:'num',t:'How much diluent do you add to the 2 mg vial to make 0.4 mg/ml?',lab:'Diluent',unit:'ml',grade:function(v){return near(v,5,0.05)?{p:2,e:'2 mg ÷ 5 ml = 0.4 mg/ml (0.04%).'}:{p:0,e:'2 mg ÷ 0.4 mg/ml = 5 ml.',set:{calc:true}}}},
    {s:'0.2 mg/ml',v:'tray',cap:'Make the weaker strength',kind:'num',t:'From 0.4 mg/ml, you take 1 ml. How much diluent do you add for 0.2 mg/ml?',lab:'Diluent',unit:'ml',grade:function(v){return near(v,1,0.02)?{p:2,e:'1 ml + 1 ml halves it to 0.2 mg/ml (0.02%).'}:{p:0,e:'Halving the strength needs an equal volume: 1 ml.',set:{calc:true}}}},
    {s:'Exposure time',v:'tray',cap:'Sponges under the conjunctiva and Tenon',kind:'slider',t:'How long do the soaked sponges stay on?',lab:'Time',min:0.5,max:6,step:0.5,val:5,go:'Remove the sponges now',fmt:function(v){return v+' min'},live:function(st,v){st.timer=v},
     grade:function(v){if(v<1)return {p:1,e:'Very short; the usual exposure is 1–3 minutes, chosen by scarring risk.'};if(v<=3)return {p:2,e:'1–3 minutes: the usual range, longer for higher scarring risk.'};return {p:0,e:'Too long: thin, avascular, leaking blebs and hypotony.',set:{overdose:true}}}},
    ch('After the sponges','tray','After removing the sponges:',[
     ['Count every sponge out, irrigate the area with at least 20–30 ml BSS, and discard sponges, syringes and gloves as cytotoxic waste',2,'A retained sponge keeps releasing MMC; irrigation removes the residue.'],
     ['Irrigate briefly with 2 ml',0,'Too little to wash off MMC.',{overdose:true}],
     ['Leave one small sponge in for a longer effect',0,'Never: retained sponges cause severe toxicity.',{retained:true}]],{pre:function(st){st.timer=null}})]}},
   {t:'5-FU injection after trabeculectomy',h:'Day 7 after trabeculectomy; bleb looks injected. Plan: subconjunctival 5-FU 5 mg, away from the bleb.',init:function(st){st.vials=[['5-Fluorouracil','50 mg/ml','#c9873d']]},steps:function(st){return [
    {s:'Volume',v:'tray',cap:'5-FU 50 mg/ml, undiluted',kind:'num',t:'What volume of 50 mg/ml 5-FU gives 5 mg?',lab:'Volume',unit:'ml',grade:function(v){return near(v,0.1,0.005)?{p:2,e:'5 mg ÷ 50 mg/ml = 0.1 ml.',set:{syr:true,syrLab:'5-FU 5 mg/0.1 ml subconj'}}:{p:0,e:'5 ÷ 50 = 0.1 ml.',set:{calc:true,syr:true}}}},
    ch('Where','tray','Where is it injected?',[
     ['Subconjunctivally, 90–180° away from the bleb, with a fine needle; wipe away any reflux so it does not reach the cornea',2,'Keeps the drug off the cornea and out of the bleb itself.'],
     ['Directly into the bleb',0,'Can leak into the eye or through the bleb; toxic.',{tass:true}],
     ['On the cornea as drops',0,'5-FU damages the corneal epithelium.',{cornea:true}]])]}}];
  var FL={calc:['no','A calculation was wrong: the dose given would not be what was intended.'],overdose:['no','Risk of overdose or excess exposure (toxic to retina or ocular surface).'],wrongDrug:['no','An unlabelled syringe was used.'],tass:['no','Risk of toxic anterior segment syndrome or intraocular toxicity.'],retained:['no','A sponge was left in.'],cornea:['warn','5-FU reached the cornea.']};
  var Q=[{q:'A colleague dissolved 750 mg cefuroxime in 7.5 ml and drew 0.1 ml for intracameral use without further dilution.',o:['Do not inject: that is 10 mg, a tenfold overdose; dilute 0.1 ml to 1 ml first','Inject half','It is the right dose','Inject and warn the patient'],a:0,e:'Tenfold overdoses cause macular oedema and retinal toxicity.'},
   {q:'What does 0.02% MMC equal?',o:['0.2 mg/ml','2 mg/ml','0.02 mg/ml','20 mg/ml'],a:0,e:'1% = 10 mg/ml, so 0.02% = 0.2 mg/ml.'},
   {q:'Diffuse corneal oedema limbus to limbus on day 1, with a sterile anterior chamber reaction, after an uncomplicated case.',o:['Toxic anterior segment syndrome: check what was injected and how instruments were cleaned; intensive topical steroids','Endophthalmitis: vitreous tap','Normal','Retained lens fragment'],a:0,e:'TASS appears within 12–24 hours and is sterile.'},
   {q:'Which intracameral antibiotic is not recommended because of HORV?',o:['Vancomycin','Cefuroxime','Moxifloxacin','None'],a:0,e:'Haemorrhagic occlusive retinal vasculitis follows intracameral vancomycin.'},
   {q:'How many µg of moxifloxacin are in 0.1 ml of the 0.5% solution undiluted?',o:['500 µg','50 µg','5 µg','5000 µg'],a:0,e:'5 mg/ml × 0.1 ml = 0.5 mg = 500 µg.'}];
  skill(root,C,draw,FL,'Every dose was right, labelled and checked.',Q,'Dilution and drug safety problems')};

 /* ---------- 6. Punctal plugs and bandage contact lenses ---------- */
 M.plugs=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='lid'){x.fillStyle='#e8c7a8';x.fillRect(20,140,440,140);x.fillStyle='#d9a58a';x.fillRect(20,140,440,14);lab(x,'lower lid margin (magnified)',240,300,'#c9d4e0',12,'center');
    var r=(st.punct||0.6)*30;x.fillStyle='#5a2e1f';x.beginPath();x.ellipse(150,147,r,r*0.7,0,0,7);x.fill();lab(x,'punctum '+(st.punct||0.6)+' mm',150,190,'#c9d4e0',12,'center');
    if(st.plug){var pr=st.plug*30;x.fillStyle=st.plug<st.punct-0.05?'#ffb3a7':'#bfe3ff';x.beginPath();x.ellipse(150,144,pr+5,(pr+5)*0.5,0,0,7);x.fill();lab(x,'plug cap '+st.plug.toFixed(1)+' mm',150,120,'#bfe3ff',12,'center')}
    lab(x,'Gauge sizes: 0.4  0.5  0.6  0.7  0.8 mm',330,220,'#9fb3c8',12,'center');return}
   if(v==='lens'){var inv=st.flip;lab(x,'Lens on the fingertip, side view',14,40,'#c9d4e0',12);x.strokeStyle='#bfe3ff';x.lineWidth=3;x.beginPath();
    if(!inv){x.moveTo(140,200);x.quadraticCurveTo(240,80,340,200)}else{x.moveTo(130,190);x.quadraticCurveTo(150,205,165,185);x.quadraticCurveTo(240,80,315,185);x.quadraticCurveTo(330,205,350,190)}x.stroke();
    x.fillStyle='#e8c7a8';x.beginPath();x.ellipse(240,240,70,30,0,0,7);x.fill();lab(x,'fingertip',240,290,'#c9d4e0',12,'center');return}
   if(v==='eye'){eyeF(x,240,170,130,{pupil:0.22});x.strokeStyle=st.tight?'#ff8a80':'rgba(191,227,255,.8)';x.lineWidth=2;x.beginPath();x.arc(240+(st.dec?14:0),170,98,0,7);x.stroke();
    if(st.tight){x.strokeStyle='rgba(255,138,128,.6)';x.lineWidth=5;x.beginPath();x.arc(240,170,104,0,7);x.stroke();lab(x,'conjunctival indentation; no movement on blinking',240,320,'#ff8a80',12,'center')}else lab(x,st.dec?'lens edge decentred':'lens edge, moves about 0.5 mm on blinking',240,320,'#c9d4e0',12,'center');return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Punctal plug for dry eye',h:'Age 55, aqueous-deficient dry eye (Schirmer 4 mm) despite preservative-free lubricants and treated lid disease; no active infection.',init:function(st){st.punct=rnd([0.5,0.6,0.7])},steps:function(st){return [
    ch('Is a plug right?','card','Before plugging, what must be true?',[
     ['Aqueous deficiency confirmed, lid and surface inflammation controlled, no infection, the patient has tried preservative-free drops; consider a temporary collagen trial first',2,'Plugs keep tears (and any inflammatory mediators) on the eye; treat inflammation first.'],
     ['Plug anyone with watery, gritty eyes',0,'Epiphora or reflex tearing gets worse with plugs.',{epiphora:true}],
     ['Plug during an active conjunctivitis to keep the drops in',0,'Plugs trap infection and inflammation.',{infect:true}]],{cap:'Choosing the patient'}),
    ch('Which punctum','lid','Which punctum do you plug first?',[
     ['The lower punctum (it drains most tears)',2,'Lower first; add the upper if needed at review.'],['Both upper and lower at once in every patient',1,'Possible in severe cases, but start with the lower to avoid epiphora.'],['Upper only',0,'The lower drains most tears.']],{cap:'Which punctum first'}),
    {s:'Plug size',v:'lid',cap:'Gauge the punctum, then choose the plug',kind:'slider',t:function(st){return 'The punctal gauge passes snugly at '+st.punct+' mm. Which plug size?'},lab:'Plug size',min:0.4,max:0.9,step:0.1,val:0.4,go:'Insert this size',fmt:function(v){return v.toFixed(1)+' mm'},live:function(st,v){st.plug=v},
     grade:function(v,st){var d=Math.round((v-st.punct)*10)/10;if(d===0)return {p:2,e:'The size that the gauge passes snugly: secure without stretching.'};if(d<0)return {p:0,e:'Too small: it falls out or migrates into the canaliculus.',set:{extrude:true}};return {p:0,e:'Too large: hard to insert, can tear the punctum and is uncomfortable.',set:{punctTear:true}}}},
    ch('Insert','lid','How do you insert it?',[
     ['Topical anaesthetic; dilate the punctum gently if needed; insert the plug with its inserter vertically into the punctum, then release so the cap sits flat on the punctal opening',2,'The cap on the opening keeps it in place and easy to remove.'],
     ['Push it horizontally deep into the canaliculus',0,'An intracanalicular position is for specific plug designs only; pushing a cap plug in loses it.',{extrude:true}]]),
    ch('Advice and review','card','What do you tell the patient?',[
     ['Plugs can fall out; watering, irritation, discharge or swelling need review; review in about 4–6 weeks',2,'Plug loss, epiphora and canaliculitis are the common problems.'],['Nothing: plugs never cause trouble',0,'Canaliculitis and pyogenic granuloma can occur.',{infect:true}]],{cap:'Follow-up'})]}},
   {t:'Bandage contact lens for a corneal abrasion',h:'Age 34, large traumatic epithelial defect, very painful; no infiltrate; not a vegetable-matter or contact lens injury.',init:function(st){st.trap=rnd(['none','tight'])},steps:function(st){return [
    ch('Which lens','card','Which lens do you choose?',[
     ['Silicone hydrogel approved for therapeutic or extended wear, 14–14.5 mm, base curve 8.4–8.8 mm, plano',2,'High oxygen transmissibility under closed eyes and full corneal cover.'],
     ['A low-oxygen hydrogel daily lens from the optical shop',0,'Hypoxia under extended wear slows healing and raises infection risk.',{hypoxia:true}],
     ['A rigid gas-permeable lens',0,'RGP lenses rub an open epithelium.',{hypoxia:true}]],{cap:'Bandage lens choice'}),
    {s:'Right side out',v:'lens',kind:'flip',t:'Check the lens on your fingertip. Is it the right way out?',flipLab:'Turn it inside out',okLab:'Right way out: insert it',pre:function(st){st.flip=Math.random()<0.5;st.flip0=st.flip},
     grade:function(st){if(!st.flip)return {p:2,e:'A smooth bowl with edges pointing straight up.'+(st.flip0?' Good: it started inside out.':'')};return {p:0,e:'Inside out: the edges flare outwards like a saucer. It moves too much and is uncomfortable.',set:{dec:true}}}},
    ch('Insert','eye','How do you put it on?',[
     ['Clean hands, lens on the dry tip of the index finger; pull the lower lid down and hold the upper lid; place the lens on the cornea (or on the lower sclera and slide it up); release slowly',2,'Holding both lids stops the patient blinking it off.'],['Drop it from above onto the open eye',0,'It folds or falls off.',{dec:true}]],{cap:'Insertion'}),
    ch('Check the fit','eye',function(st){return 'Look at the lens after a few blinks.'},[
     ['Centred, covers the whole cornea, moves about 0.5 mm on blinking: good fit',function(st){return st.tight?0:2},function(st){return st.tight?'Look again: no movement and a ring of conjunctival indentation means a tight lens. It can cause hypoxia and a red, painful eye.':'Good fit.'},null,function(st){if(st.tight)st.tightLeft=true}],
     ['Tight (no movement, indentation): change to a flatter base curve or larger lens',function(st){return st.tight?2:0},function(st){return st.tight?'Right: a tight bandage lens can cause hypoxia and infection.':'The fit was fine.'},null,function(st){st.tight=false}]],{pre:function(st){st.tight=st.trap==='tight'}}),
    ch('Cover and review','card','What goes with the lens?',[
     ['Broad-spectrum antibiotic drops (preservative-free if possible) while the epithelium is open; review in 1–3 days; teach warning signs; no steroid-only drops',2,'Bandage lenses on an open epithelium are a recognised cause of microbial keratitis.'],
     ['Steroid drops for comfort and review in a month',0,'Steroid without antibiotic cover over an open epithelium invites infection.',{infect:true}],
     ['No drops; lens stays for 3 months',0,'Review and antibiotic cover are essential.',{infect:true}]],{cap:'Prophylaxis and review'})]}}];
  var FL={epiphora:['warn','Plugging the wrong patient makes watering worse.'],infect:['no','Infection risk.'],extrude:['warn','The plug is likely to fall out or migrate.'],punctTear:['warn','The punctum may tear.'],hypoxia:['no','The wrong lens type: hypoxia and infection risk.'],dec:['warn','The lens sits poorly.'],tightLeft:['no','A tight bandage lens was left in.']};
  var Q=[{q:'Two weeks after a lower punctal plug, the lid is red and tender with discharge from the punctum.',o:['Canaliculitis: remove the plug (flush if intracanalicular), culture, and treat','Add the upper plug','Ignore it','Steroid drops only'],a:0,e:'Infection around plugs needs removal of the plug.'},
   {q:'A patient with a bandage lens for 2 days now has increasing pain and a white spot under the lens.',o:['Suspect microbial keratitis: remove the lens, scrape and culture (send the lens too), start intensive antibiotics','Replace the lens','Continue and review in a week','Add steroid'],a:0,e:'Pain, redness and an infiltrate under a bandage lens are keratitis until proven otherwise.'},
   {q:'Which tells you a soft lens is inside out?',o:['The edges flare outward like a saucer','The lens is blue','It sticks to the finger','It feels thick'],a:0,e:'Right way out, the edges point straight up like a bowl.'},
   {q:'A trial dissolvable plug is made of:',o:['Collagen','Silicone','PMMA','Acrylic hydrogel'],a:0,e:'Collagen plugs dissolve over days and test whether occlusion helps.'},
   {q:'Usual bandage lens diameter:',o:['14–14.5 mm','9–10 mm','11–12 mm','18–20 mm'],a:0,e:'Covers the cornea and limbus; larger for big defects.'}];
  skill(root,C,draw,FL,'Device fitted safely, with the right cover and review.',Q,'Plug and bandage lens problems')};

 /* ---------- 7. Corneal scraping and culture plating ---------- */
 M.scrape=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='ulcer'){eyeF(x,240,175,135,{pupil:0.2,iris:'#5a4633'});x.fillStyle='rgba(240,240,225,.92)';x.beginPath();x.ellipse(205,190,42,34,0.2,0,7);x.fill();x.fillStyle='rgba(255,255,240,1)';x.beginPath();x.ellipse(205,190,18,14,0.2,0,7);x.fill();
    x.strokeStyle='#ffcf5a';x.setLineDash([4,4]);x.lineWidth=1.5;x.beginPath();x.ellipse(205,190,44,36,0.2,0,7);x.stroke();x.setLineDash([]);lab(x,'leading edge',270,140,'#ffcf5a',12);
    if(st.thin){lab(x,'Central thinning: about 30% of normal thickness',240,320,'#ff8a80',13,'center')}
    if(st.mark){x.strokeStyle='#9fe3a0';x.lineWidth=2;x.beginPath();x.arc(st.mark.x,st.mark.y,8,0,7);x.stroke()}return}
   if(v==='plates'){var P=[['Blood agar','#a83232'],['Chocolate agar','#6b3a1f'],['Sabouraud','#c9b26a']];P.forEach(function(p,i){var cx=90+i*150,cy=170;x.fillStyle=p[1];x.beginPath();x.arc(cx,cy,62,0,7);x.fill();lab(x,p[0],cx,260,'#c9d4e0',12,'center');
     x.strokeStyle='#fff';x.lineWidth=2;if(st.streak==='c'){for(var k=0;k<3;k++){x.beginPath();x.arc(cx,cy-30+k*28,10,-0.3,Math.PI+0.3,true);x.stroke()}}else if(st.streak==='cut'){x.beginPath();x.moveTo(cx-40,cy-30);x.lineTo(cx+40,cy+30);x.moveTo(cx+40,cy-30);x.lineTo(cx-40,cy+30);x.stroke()}});
    lab(x,st.streak==='c'?'Rows of small C-shaped streaks on the surface':st.streak==='cut'?'Agar cut by the blade':'Plates ready',240,300,st.streak==='cut'?'#ff8a80':'#c9d4e0',13,'center');return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Bacterial-looking ulcer',h:'Age 45, farmer, painful red eye for 3 days, 4 mm stromal infiltrate with an epithelial defect, no prior treatment.',init:function(st){st.trap=rnd(['none','thin'])},steps:function(st){return [
    ch('Anaesthetic','card','Which anaesthetic drop before scraping?',[
     ['Preservative-free (single-use) proparacaine or similar',2,'Preservatives in multi-dose drops can inhibit bacterial growth in culture.'],['Any anaesthetic bottle on the trolley',1,'Works for comfort but preservatives can reduce culture yield.'],['None: scrape quickly',0,'Painful; the patient moves, risking injury.',{injury:true}]],{cap:'Before scraping'}),
    ch('Instrument','card','What do you scrape with?',[
     ['A sterile No. 15 blade, a 26G needle bevel up, or a Kimura spatula, at the slit lamp',2,'Fine, sterile instruments give good material with control.'],['A cotton bud',0,'Picks up little material and sheds fibres.',{poor:true}],['A toothed forceps',0,'Not a scraping instrument.',{poor:true}]],{cap:'Instruments'}),
    {s:'Where to scrape',v:'ulcer',kind:'pick',t:'Click where you scrape first.',cap:'Infiltrate with an epithelial defect',pre:function(st){st.thin=st.trap==='thin'},
     zones:[{x:150,y:150,w:30,h:80,p:2,e:'The leading edge and base of the ulcer hold the most living organisms.'},{x:230,y:150,w:30,h:80,p:2,e:'The leading edge and base of the ulcer hold the most living organisms.'},{x:180,y:145,w:50,h:20,p:2,e:'Edge of the ulcer: good.'},
      {x:185,y:175,w:40,h:30,p:function(st){return st.thin?0:1},e:function(st){return st.thin?'Not over the thin centre: deep scraping there can perforate.':'The necrotic centre yields less; scrape the edge and base.'},after:function(st){if(st.thin)st.perf=true}},
      {x:0,y:0,w:480,h:145,p:0,e:'That is clear cornea or conjunctiva: scrape the ulcer itself.',set:{poor:true}},{x:290,y:145,w:190,h:190,p:0,e:'That is clear cornea: scrape the ulcer itself.',set:{poor:true}},{x:0,y:230,w:290,h:110,p:0,e:'That is clear cornea or conjunctiva: scrape the ulcer itself.',set:{poor:true}}]},
    ch('Plating','plates','How do you put the material onto the agar?',[
     ['Rows of small C-shaped streaks on the surface of each plate without cutting the agar; a fresh scrape for each medium',2,'C-streaks show that growth along them came from your sample, not contamination.',{streak:'c'}],
     ['One big smear across each plate',1,'Harder to tell true growth from contaminants.',{streak:'c'}],
     ['Stab the agar with the blade',0,'Cut agar gives poor, hard-to-read growth.',{streak:'cut',poor:true}]]),
    ch('Media and slides','plates','Which set do you send?',[
     ['Blood agar, chocolate agar, Sabouraud agar (and a broth such as brain-heart infusion); slides for Gram stain and KOH (or calcofluor)',2,'Covers bacteria, fastidious organisms and fungi; slides give a same-day answer.'],
     ['Blood agar only',0,'Misses fungi and fastidious bacteria.',{poor:true}],['A swab in a dry tube',0,'Corneal organisms die on dry swabs.',{poor:true}]]),
    ch('Label and incubate','card','Then?',[
     ['Label each plate and slide; send at once; blood and chocolate at 35–37 °C (chocolate in CO₂), Sabouraud at 25–30 °C; start empirical treatment straight after',2,'Do not delay treatment waiting for results.'],
     ['Wait for culture results before starting antibiotics',0,'Treatment must start immediately after scraping.',{delay:true}]],{cap:'Labelling and transport'})]}},
   {t:'Contact lens wearer: think Acanthamoeba',h:'Age 24, soft lens wearer who swims in lenses; pain out of proportion, patchy epithelium and a ring-shaped infiltrate.',steps:function(st){return [
    ch('Extra media','plates','What do you add for this patient?',[
     ['Non-nutrient agar with an E. coli overlay (or as your lab supplies) for Acanthamoeba, plus the usual plates; send the lenses and case too',2,'Acanthamoeba needs bacteria to feed on; the lens case often grows it.',{streak:'c'}],
     ['The usual plates are enough',0,'Acanthamoeba does not grow on routine media.',{poor:true}],['Only a viral swab',0,'Misses the likely organism.',{poor:true}]]),
    ch('Depth','ulcer','How deep do you scrape?',[
     ['Firmly enough to collect epithelium and anterior stroma; consider a corneal biopsy or confocal microscopy if scrapes are negative',2,'Cysts sit in epithelium and stroma; deeper sampling raises yield.'],['Only a light touch to the surface',1,'Low yield.',{poor:true}]],{pre:function(st){st.thin=false}}),
    ch('Lens solution','card','The patient asks about the lens solution.',[
     ['Stop wearing lenses; bring lenses, case and solution for culture; never rinse lenses in tap water or swim in them',2,'Water exposure is the main risk factor.'],['Switch solution brand and continue',0,'Lenses must stop during infection.',{delay:true}]],{cap:'Advice'})]}}];
  var FL={injury:['no','Risk of injury from a moving patient.'],poor:['no','The sample or media are poor: culture may be falsely negative.'],perf:['no','Deep scraping over a thin area risks perforation.'],delay:['no','Treatment was delayed.']};
  var Q=[{q:'Gram stain is negative and cultures show nothing at 48 hours, but the ulcer is worsening.',o:['Re-scrape (consider stopping antibiotics 12–24 h first), add fungal and Acanthamoeba media, or do a corneal biopsy','Stop treatment','Add steroid','Wait another week'],a:0,e:'Negative cultures with a worsening ulcer call for more sampling.'},
   {q:'Why streak in C-shapes?',o:['Growth on the streaks confirms it came from the sample, not airborne contamination','It looks neat','It uses less material','It is faster'],a:0,e:'Colonies off the C-streaks are probably contaminants.'},
   {q:'Which agar is for fungi?',o:['Sabouraud dextrose agar','MacConkey','Blood agar only','Non-nutrient agar'],a:0,e:'Sabouraud (without cycloheximide) grows most fungi; keep it at 25–30 °C.'},
   {q:'A deep ulcer with a descemetocele needs sampling.',o:['Sample gently from the edge, avoid the thin centre, and plan tectonic support (glue or graft)','Scrape the centre firmly','Do not sample at all','Use a cotton bud on the centre'],a:0,e:'Firm scraping over a descemetocele can perforate.'},
   {q:'Which slide preparations give a same-day answer?',o:['Gram stain and KOH (or calcofluor white)','Culture plates','PCR only','Blood test'],a:0,e:'Smears show bacteria and fungal hyphae within an hour.'}];
  skill(root,C,draw,FL,'Good material on the right media, safely taken, with treatment started at once.',Q,'Scraping and culture problems')};

 /* ---------- 8. Manual keratometry and A-scan technique ---------- */
 M.kerat=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='mires'){var cx=240,cy=170;x.strokeStyle='#9fe3a0';x.lineWidth=2;var sep=st.focus?0:10;[[cx,cy],[cx+70,cy],[cx,cy+70]].forEach(function(p,i){x.beginPath();x.arc(p[0],p[1],40,0,7);x.stroke();if(sep&&i===0){x.beginPath();x.arc(p[0]+sep,p[1]+sep,40,0,7);x.stroke()}});
    x.strokeStyle='#ffcf5a';x.lineWidth=3;var hx=st.hAligned?0:12;x.beginPath();x.moveTo(cx+40+hx,cy-8);x.lineTo(cx+40+hx,cy+8);x.moveTo(cx+32+hx,cy);x.lineTo(cx+48+hx,cy);x.stroke();x.beginPath();x.moveTo(cx+30,cy-8);x.lineTo(cx+30,cy+8);x.moveTo(cx+22,cy);x.lineTo(cx+38,cy);x.stroke();
    lab(x,st.focus?'single, sharp circle':'doubled circle: not in focus',cx,cy-60,st.focus?'#9fe3a0':'#ffcf5a',12,'center');lab(x,st.hAligned?'plus signs superimposed':'plus signs apart: turn the horizontal drum',cx+60,cy+130,'#ffcf5a',12,'center');return}
   if(v==='scan'){var T=st.traces||[];T.forEach(function(tr,i){var Y=70+i*90;x.strokeStyle='#5f6b7a';x.beginPath();x.moveTo(30,Y+60);x.lineTo(450,Y+60);x.stroke();x.strokeStyle='#9fe3a0';x.lineWidth=1.6;x.beginPath();x.moveTo(30,Y+60);
     tr.forEach(function(s){x.lineTo(s[0]-(s[2]||2),Y+60);x.lineTo(s[0],Y+60-s[1]);x.lineTo(s[0]+(s[3]||3),Y+60)});x.lineTo(450,Y+60);x.stroke();lab(x,String.fromCharCode(65+i),16,Y+40,'#fff',14)});
    if(T.length)lab(x,'spikes: cornea, front of lens, back of lens, retina, sclera',240,330-6,'#9fb3c8',11,'center');return}
   card(x,cv,st.cap||'',[])}
  var good=[[50,55],[110,55],[170,50],[360,58,1,3],[372,45]],tilt=[[50,55],[110,40],[170,15],[360,30,14,6],[378,20]],comp=[[50,55],[98,55],[158,50],[340,58,1,3],[352,45]];
  var C=[
   {t:'One-position (Bausch and Lomb type) keratometer',h:'Age 62, cataract work-up; you are checking the autokeratometer by manual keratometry.',init:function(st){st.trap=rnd(['none','focus'])},steps:function(st){return [
    ch('Eyepiece','mires','First, focus the eyepiece. How?',[
     ['Turn the eyepiece fully anticlockwise (out), then clockwise until the cross-hair is just sharp; this keeps your accommodation relaxed',2,'An unfocused eyepiece makes every reading wrong.'],['Skip it: the main focus handles it',0,'Your accommodation then changes the readings.',{err:true}]],{cap:'Eyepiece focus'}),
    ch('Patient','mires','Position the patient:',[
     ['Chin on the rest, forehead against the band, other eye covered; ask the patient to look at the reflection of their own eye in the instrument and to blink just before the reading',2,'Steady fixation and a fresh tear film give clean mires.'],['Patient looks wherever is comfortable',0,'Off-axis readings are wrong.',{err:true}]]),
    ch('Focus the mires','mires',function(st){return 'Centre the cross in the lower-right circle. The mires look like this.'},[
     ['Focus until the doubled circle becomes single and sharp, then read',function(st){return st.focus?1:2},function(st){return st.focus?'They were already single and sharp.':'Right: a doubled circle means out of focus.'},{focus:true}],
     ['Read now',function(st){return st.focus?2:0},function(st){return st.focus?'In focus: read.':'Not in focus: the readings are wrong until the circle is single.'},null,function(st){if(!st.focus)st.err=true}]],{pre:function(st){st.focus=st.trap!=='focus'}}),
    ch('Axis and drums','mires','How do you take the two readings?',[
     ['Rotate the instrument until the plus signs line up (that is the axis); horizontal drum to superimpose the pluses, vertical drum to superimpose the minuses',2,'In a two-meridian instrument the pluses give one meridian and the minuses the other.',{hAligned:true}],['Use only the horizontal drum',0,'You miss the other meridian.',{err:true}]]),
    {s:'Astigmatism',v:'card',cap:'Horizontal 43.25 D at 180°; vertical 44.50 D at 90°',kind:'num',t:'Readings: 43.25 D at 180° and 44.50 D at 90°. How much corneal astigmatism?',lab:'Astigmatism',unit:'D',grade:function(v){return Math.abs(v-1.25)<0.01?{p:2,e:'44.50 − 43.25 = 1.25 D, steeper vertically: with-the-rule.'}:{p:0,e:'44.50 − 43.25 = 1.25 D, with-the-rule (steeper at 90°).',set:{err:true}}}},
    {s:'Radius to dioptres',v:'card',cap:'K (D) = 337.5 ÷ r (mm)',kind:'num',t:'A radius of 7.50 mm is how many dioptres? (keratometric index 1.3375)',lab:'Power',unit:'D',grade:function(v){return Math.abs(v-45)<0.05?{p:2,e:'337.5 ÷ 7.5 = 45.00 D.'}:{p:0,e:'337.5 ÷ 7.5 = 45.00 D.',set:{err:true}}}}]}},
   {t:'A-scan biometry: contact and immersion',h:'Age 70, dense cataract; optical biometry failed. Ultrasound A-scan needed.',steps:function(st){return [
    ch('Method','card','Which technique gives the more accurate axial length?',[
     ['Immersion (a scleral shell filled with fluid), because the probe does not touch or press the cornea',2,'Contact scans compress the cornea and usually read about 0.1–0.3 mm short: a myopic surprise.'],['Contact, pressing firmly for stability',0,'Corneal compression shortens the reading.',{short:true}],['Either: they always agree',1,'Contact can be accurate with a light touch, but immersion avoids compression.']],{cap:'Contact or immersion'}),
    {s:'Read the scan',v:'scan',kind:'pick',t:'Which trace would you accept?',cap:'Three scans of the same eye',pre:function(st){var o=[good,tilt,comp];var r=Math.floor(Math.random()*3);st.traces=[o[r],o[(r+1)%3],o[(r+2)%3]];st.goodRow=(3-r)%3},
     zones:[0,1,2].map(function(k){return {x:0,y:60+k*90,w:480,h:88,p:function(st){return k===st.goodRow?2:0},e:function(st){var t=st.traces[k];return k===st.goodRow?'Tall, steep corneal, lens and retinal spikes, then the scleral and orbital echoes: the beam is along the visual axis.':t===tilt?'Short, sloping retinal spike and low lens spikes: the probe is off axis. Re-align.':'Spikes are fine but the eye is shorter than the other scans: corneal compression from pressing.'},after:function(st){if(k!==st.goodRow)st.short=true}}})},
    ch('Compare eyes','card','Right eye 23.10 mm, left eye 23.62 mm, similar refraction both sides. What next?',[
     ['Repeat both eyes: a difference over about 0.3 mm with similar refraction suggests a measurement error',2,'Check against keratometry and refraction before ordering lenses.'],['Accept both',0,'An unexplained 0.5 mm difference is about 1.5 D of IOL power.',{short:true}]],{cap:'Check between eyes'}),
    ch('Silicone oil','card','The other patient has silicone oil in the vitreous. What changes?',[
     ['Set the vitreous velocity for silicone oil (about 980 m/s, much slower than vitreous), or measure optically; otherwise the eye reads falsely long',2,'Sound travels more slowly in oil, so the default setting overstates length.'],['Nothing changes',0,'The axial length will be badly wrong.',{short:true}]],{cap:'Special cases'})]}}];
  var FL={err:['no','A keratometry reading or calculation was wrong.'],short:['no','The axial length is unreliable: risk of a refractive surprise.']};
  var Q=[{q:'The keratometer mires are distorted and the meridians are not 90° apart.',o:['Irregular astigmatism (e.g. keratoconus, scar): refer for corneal topography or tomography','Normal with-the-rule astigmatism','Instrument fault only','Dry eye never does this'],a:0,e:'Distorted mires mean the cornea is irregular; keratometry is unreliable there.'},
   {q:'A contact A-scan reads 0.3 mm shorter than immersion.',o:['Corneal compression in the contact scan','The immersion scan is wrong','Normal variation of 1 mm','Silicone oil'],a:0,e:'0.3 mm is about 1 D of IOL power.'},
   {q:'What is the keratometric index?',o:['1.3375','1.376','1.336','1.5'],a:0,e:'K (D) = 337.5 ÷ r (mm).'},
   {q:'An A-scan retinal spike rises slowly with a slope instead of steeply.',o:['The beam is not perpendicular to the macula: re-align','Retinal detachment','Normal','Gain too low only'],a:0,e:'A steep retinal spike shows perpendicular alignment.'},
   {q:'Why ask the patient to blink just before keratometry?',o:['A dry tear film distorts the mires','To dilate the pupil','To reduce glare for the examiner','No reason'],a:0,e:'Fresh tears give sharp, regular mires.'}];
  skill(root,C,draw,FL,'Clean, reliable keratometry and axial length.',Q,'Keratometry and biometry problems')};
