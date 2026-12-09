 /* ---------- 9. Schiotz and rebound (iCare-type) tonometry ---------- */
 var SCH55=[41.4,34.5,29.0,24.4,20.6,17.3,14.6,12.2,10.2,8.5,7.1];/* Friedenwald 1955, 5.5 g weight, scale 0–10 */
 M.tono=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='schiotz'){var cx=240,cy=230;x.strokeStyle='#c9d4e0';x.lineWidth=2;x.beginPath();x.arc(cx,cy,150,Math.PI*1.15,Math.PI*1.85);x.stroke();
    for(var k=0;k<=10;k++){var a=Math.PI*1.15+k*(Math.PI*0.7/10);x.beginPath();x.moveTo(cx+Math.cos(a)*140,cy+Math.sin(a)*140);x.lineTo(cx+Math.cos(a)*152,cy+Math.sin(a)*152);x.stroke();lab(x,String(k),cx+Math.cos(a)*166,cy+Math.sin(a)*166+4,'#c9d4e0',12,'center')}
    if(st.read!=null){var a2=Math.PI*1.15+st.read*(Math.PI*0.7/10);x.strokeStyle='#ffcf5a';x.lineWidth=3;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a2)*138,cy+Math.sin(a2)*138);x.stroke()}
    lab(x,'Schiøtz scale; weight on the plunger: '+(st.wt||5.5)+' g',240,300,'#c9d4e0',13,'center');return}
   if(v==='rebound'){eyeF(x,120,170,90,{pupil:0.3});var d=st.dist==null?5:st.dist;var px=220+d*14;x.fillStyle='#cfd8e3';x.fillRect(px,155,180,30);x.fillStyle='#8f9aa8';x.fillRect(px-26,166,26,8);
    lab(x,'probe tip to cornea: '+d+' mm',px+60,140,(d>=4&&d<=8)?'#9fe3a0':'#ff8a80',13,'center');x.strokeStyle='#ffcf5a';x.setLineDash([3,3]);x.beginPath();x.moveTo(210,170);x.lineTo(px-26,170);x.stroke();x.setLineDash([]);return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Schiøtz indentation tonometry',h:'Rural outreach camp: no slit lamp. Age 60, suspected glaucoma; Schiøtz tonometer with 5.5, 7.5 and 10 g weights.',init:function(st){st.trap=rnd(['none','low']);st.read=st.trap==='low'?2:rnd([3,4,5,6])},steps:function(st){return [
    ch('Check the instrument','schiotz','Before use:',[
     ['Place it on its test block: the needle must read 0; clean the footplate (alcohol wipe, then let it dry fully); check the plunger moves freely',2,'A wrong zero or sticky plunger gives wrong readings; wet alcohol damages the epithelium.'],['Use it as it comes from the box',0,'Uncalibrated and possibly unclean.',{err:true,infect:true}]],{pre:function(st){st.read0=st.read;st.read=0}}),
    ch('Position','schiotz','How is the patient positioned?',[
     ['Lying flat, topical anaesthetic, looking straight up at a target (or their own raised thumb), so the cornea is horizontal',2,'The instrument must rest vertically on a horizontal cornea.'],['Sitting up, looking ahead',0,'The tonometer cannot sit vertically on the eye.',{err:true}]],{pre:function(st){st.read=null}}),
    ch('Apply','schiotz','How do you place it?',[
     ['Hold the lids apart against the orbital rims without pressing on the globe, lower the footplate gently onto the central cornea, keep the instrument vertical and read the scale',2,'Pressing on the globe raises the pressure and gives a false low scale reading.',{read:null}],['Press the lids against the eye to hold it open',0,'Pressure on the globe changes the reading.',{err:true}]],{post:function(st){st.read=st.read0}}),
    ch('Weight','schiotz',function(st){return 'With the 5.5 g weight the needle reads '+st.read0+'. What now?'},[
     ['Reading is 3 or more: use it',function(st){return st.read0<3?0:2},function(st){return st.read0<3?'Under 3 on the scale is inaccurate: add weight (7.5 g) and repeat.':'Readings of 3 to 7 are in the reliable part of the scale.'},null,function(st){if(st.read0<3)st.err=true}],
     ['Reading under 3: add the 7.5 g weight and repeat',function(st){return st.read0<3?2:0},function(st){return st.read0<3?'Right: low scale readings mean high pressure; a heavier weight brings the reading into range.':'The reading was already in range.'},null,function(st){if(st.read0<3){st.wt=7.5;st.lowFixed=true}}]],{pre:function(st){st.read=st.read0}}),
    {s:'Convert',v:'schiotz',kind:'num',t:function(st){return st.lowFixed?'With 7.5 g the scale reads 4. Using the conversion table for 7.5 g (scale 4 = 30.4 mmHg), what is the pressure?':'Using the 5.5 g table (scale 2 = 29.0, 3 = 24.4, 4 = 20.6, 5 = 17.3, 6 = 14.6 mmHg), what pressure does a reading of '+st.read0+' give?'},lab:'IOP',unit:'mmHg',
     pre:function(st){if(st.lowFixed)st.read=4},grade:function(v,st){var t=st.lowFixed?30.4:SCH55[st.read0];return Math.abs(v-t)<0.3?{p:2,e:'Correct: '+t+' mmHg from the Friedenwald table.'}:{p:0,e:'The table gives '+t+' mmHg.',set:{err:true}}}},
    ch('Limits','card','Which eye gives a falsely LOW Schiøtz reading?',[
     ['High myopia or after vitreoretinal surgery with gas (low ocular rigidity)',2,'Indentation depends on scleral rigidity; low rigidity under-reads.'],['A hypermetropic eye',0,'Small, rigid eyes tend to read high, not low.']],{cap:'Ocular rigidity'})]}},
   {t:'Rebound tonometry (iCare-type)',h:'Age 4, follow-up for congenital glaucoma; will not sit at the slit lamp.',steps:function(st){return [
    ch('Anaesthetic','card','Do you need anaesthetic drops?',[
     ['No: the probe touches the cornea too lightly to need them, which suits children',2,'One reason rebound tonometry is used in children and at the bedside.'],['Yes, always',0,'Not needed; drops upset a child.',{err:true}]],{cap:'Preparation'}),
    ch('Probe','card','Before measuring:',[
     ['Fit a new single-use probe; switch on; hold the device steady with the forehead rest adjusted',2,'Probes are single use; reusing them risks infection and bad readings.'],['Reuse the last patient’s probe after a wipe',0,'Single use only.',{infect:true}]],{cap:'Probe'}),
    {s:'Distance',v:'rebound',kind:'slider',t:'How far from the cornea should the probe tip be?',lab:'Distance',min:1,max:12,step:1,val:11,go:'Measure from here',fmt:function(v){return v+' mm'},live:function(st,v){st.dist=v},
     grade:function(v){if(v>=4&&v<=8)return {p:2,e:'About 4–8 mm (follow the device guide), perpendicular to the central cornea.'};return {p:0,e:v<4?'Too close: readings are falsely high or the probe hits the lids.':'Too far: the probe slows before it reaches the cornea and readings are wrong.',set:{err:true}}}},
    ch('Readings','rebound','How many measurements make one reading?',[
     ['A series of six quick measurements, aimed at the central cornea, accepted only if the quality indicator is good',2,'The device averages them and flags variation.'],['One quick measurement',0,'A single bounce is unreliable.',{err:true}]]),
    ch('Interpret','card','Central corneal thickness is 640 µm. What does that mean for the reading?',[
     ['Thick corneas make rebound (and Goldmann) readings read high; interpret with the thickness and the disc',2,'Rebound tonometry is also affected by corneal properties.'],['No effect',0,'Thickness matters.',{err:true}]],{cap:'Corneal thickness'})]}}];
  var FL={err:['no','A reading or technique error: the pressure recorded is unreliable.'],infect:['no','Infection-control step missed.']};
  var Q=[{q:'Schiøtz reads 2 on the scale with 5.5 g.',o:['Add the 7.5 g (or 10 g) weight and repeat','Record 2','Press harder','Use 3 g'],a:0,e:'Low scale readings are in the inaccurate, high-pressure part of the scale.'},
   {q:'Why can Schiøtz under-read in high myopia?',o:['Low scleral rigidity: the eye wall stretches rather than resisting indentation','The cornea is thicker','Myopes have low IOP','Accommodation'],a:0,e:'Indentation tonometry depends on ocular rigidity.'},
   {q:'Rebound tonometer readings in a child vary widely and the device shows a poor-quality flag.',o:['Re-position (perpendicular, central, right distance) and repeat until good quality; consider examination under anaesthesia','Record the highest','Record the lowest','Average with a guess'],a:0,e:'Only accept quality-checked readings.'},
   {q:'A Schiøtz footplate is used right after an alcohol wipe while still wet.',o:['Epithelial damage: let it dry fully','No problem','It improves accuracy','It anaesthetises'],a:0,e:'Residual alcohol injures the cornea.'},
   {q:'Which tonometer needs no topical anaesthetic?',o:['Rebound (iCare-type)','Goldmann','Schiøtz','Perkins'],a:0,e:'The light probe contact is tolerated without drops.'}];
  skill(root,C,draw,FL,'Clean technique and a reliable pressure reading.',Q,'Tonometry problems')};

 /* ---------- 10. Spectacle measurements: PD, fitting height and frame adjustment ---------- */
 M.specs=function(root){
  var K=4.4,X0=86;function mmx(m){return X0+m*K}
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='face'||v==='frame'){var pd=st.pd||64,ry=150;x.fillStyle='#e8c7a8';x.beginPath();x.ellipse(240,170,190,150,0,0,7);x.fill();
    [mmx(0),mmx(pd)].forEach(function(px){x.fillStyle='#fff';x.beginPath();x.ellipse(px,ry,32,16,0,0,7);x.fill();x.fillStyle='#6a4a32';x.beginPath();x.arc(px,ry,13,0,7);x.fill();x.fillStyle='#141414';x.beginPath();x.arc(px,ry,5,0,7);x.fill()});
    if(v==='frame'){x.strokeStyle='#2b2b2b';x.lineWidth=4;var fy=st.fh||22;[mmx(0),mmx(pd)].forEach(function(px){rr(x,px-48,ry-34,96,34+fy*K*0.62,10);x.stroke()});x.beginPath();x.moveTo(mmx(0)+48,ry-20);x.lineTo(mmx(pd)-48,ry-20);x.stroke();
     x.strokeStyle='#ffcf5a';x.lineWidth=2;x.beginPath();x.moveTo(mmx(pd)+60,ry);x.lineTo(mmx(pd)+60,ry+fy*K*0.62);x.stroke();lab(x,'fitting height',mmx(pd)+64,ry+30,'#ffcf5a',11)}
    if(v==='face'){x.fillStyle='#f4f0d8';x.fillRect(40,200,400,34);for(var m=-10;m<=80;m++){var X=mmx(m);if(X<40||X>440)continue;x.fillStyle='#333';x.fillRect(X,200,1,m%5?6:12);if(m%10===0)lab(x,String(m),X,228,'#333',10,'center')}lab(x,'PD rule held on the bridge of the nose',240,256,'#3a2a1e',12,'center')}
    if(st.mark){x.strokeStyle='#9fe3a0';x.lineWidth=2;x.beginPath();x.arc(st.mark.x,st.mark.y,9,0,7);x.stroke()}return}
   if(v==='side'){var t=st.tilt==null?0:st.tilt;x.fillStyle='#e8c7a8';x.beginPath();x.ellipse(140,170,90,130,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(205,150,14,10,0,0,7);x.fill();
    x.save();x.translate(250,150);x.rotate(t*Math.PI/180);x.strokeStyle='#2b2b2b';x.lineWidth=5;x.beginPath();x.moveTo(0,-40);x.lineTo(0,40);x.stroke();x.restore();x.strokeStyle='#2b2b2b';x.lineWidth=3;x.beginPath();x.moveTo(250,130);x.lineTo(120,120);x.stroke();
    lab(x,'pantoscopic tilt '+t+'°',330,110,'#ffcf5a',13,'center');lab(x,'vertex distance ≈ '+(st.vd||12)+' mm',330,230,'#c9d4e0',13,'center');return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Pupillary distance with a PD rule',h:'Age 30, single-vision distance glasses. You have a millimetre PD rule.',init:function(st){st.pd=rnd([60,62,63,65,66])},steps:function(st){return [
    ch('Set up','face','How do you position yourself?',[
     ['Sit at the patient’s eye level about 40 cm away; rest the rule on the bridge of the nose; your eyes about the same distance apart as the patient’s',2,'Same height and a fixed distance avoid parallax errors.'],['Stand and look down at the patient',0,'Parallax: the reading will be wrong.',{err:true}]]),
    {s:'Zero the rule',v:'face',kind:'pick',t:'Close your right eye; the patient looks at your open left eye. Click where you set the zero of the rule.',
     zones:[{x:mmx(0)-14,y:136,w:28,h:28,p:2,e:'Zero on the centre of the patient’s right pupil (or its temporal limbus).'},{x:mmx(0)-40,y:130,w:26,h:40,p:1,e:'That is the temporal edge of the iris: use the limbus method consistently for both eyes, or the pupil centre.'},{x:0,y:0,w:480,h:340,p:0,e:'The zero goes on the centre of the patient’s right pupil, which is on your left.',set:{err:true}}],pre:function(st){st.mark=null}},
    {s:'Read the PD',v:'face',kind:'num',t:'Now close your left eye and open your right; the patient looks at your right eye. Read the rule at the centre of the patient’s left pupil.',lab:'Distance PD',unit:'mm',pre:function(st){st.mark=null},
     grade:function(v,st){return Math.abs(v-st.pd)<=0.5?{p:2,e:'Correct: '+st.pd+' mm.'}:{p:Math.abs(v-st.pd)<=1.5?1:0,e:'The rule shows '+st.pd+' mm at the left pupil centre.',set:Math.abs(v-st.pd)>1.5?{err:true}:null}}},
    {s:'Near PD',v:'face',kind:'num',t:function(st){return 'Distance PD is '+st.pd+' mm. About what is the near PD for reading at 40 cm?'},lab:'Near PD',unit:'mm',
     grade:function(v,st){var t=st.pd-3.5;return Math.abs(v-t)<=1?{p:2,e:'About 3–4 mm less than the distance PD ('+(st.pd-4)+'–'+(st.pd-3)+' mm), because the eyes converge.'}:{p:0,e:'Near PD is about 3–4 mm less than distance PD: about '+t+' mm.',set:{err:true}}}},
    ch('Monocular PDs','card','When do you need monocular PDs (each eye from the nose bridge)?',[
     ['Progressives and high powers, and whenever the face is asymmetric: measure each eye separately (pupillometer or rule)',2,'A binocular PD split in half puts one centre off when the nose is not central.'],['Never: halve the PD',0,'Faces are often asymmetric by 1–2 mm.',{err:true}]],{cap:'Monocular PD'})]}},
   {t:'Progressive lenses: fitting height and frame adjustment',h:'Age 52, first progressive lenses; frame chosen (52□18 140); PD 64 mm (monocular 32/32).',init:function(st){st.pd=64;st.fh=22},steps:function(st){return [
    ch('Adjust first','frame','When do you measure the fitting height?',[
     ['After adjusting the frame to sit as it will be worn (pads, temples, tilt), with the patient in natural head posture, looking straight ahead at your eye level',2,'Heights taken in an unadjusted frame are wrong once it is adjusted.'],['Before adjusting, so the frame is “as delivered”',0,'The frame will move after adjustment and the height changes.',{err:true}]]),
    {s:'Fitting height',v:'frame',kind:'num',t:'Measure from the centre of the pupil down to the lowest inside edge of the lens in the frame. The scale bar reads 22 mm. Enter the fitting height.',lab:'Height',unit:'mm',grade:function(v){return Math.abs(v-22)<=0.5?{p:2,e:'22 mm. Most progressives need a minimum fitting height (often 14–18 mm, check the design); this frame is deep enough.'}:{p:0,e:'It reads 22 mm.',set:{err:true}}}},
    {s:'Decentration',v:'frame',kind:'num',t:'Frame 52□18. Frame PD = 52 + 18 = 70 mm. Patient PD 64 mm. Decentration per lens?',lab:'Decentration',unit:'mm in',grade:function(v){return Math.abs(v-3)<0.05?{p:2,e:'(70 − 64) ÷ 2 = 3 mm inwards per lens.'}:{p:0,e:'(70 − 64) ÷ 2 = 3 mm per lens.',set:{err:true}}}},
    {s:'Pantoscopic tilt',v:'side',kind:'slider',t:'Set the pantoscopic tilt.',lab:'Tilt',min:0,max:20,step:1,val:0,go:'Set',fmt:function(v){return v+'°'},live:function(st,v){st.tilt=v},
     grade:function(v){if(v>=8&&v<=12)return {p:2,e:'8–12° is typical: the lens follows the eye as it looks down.'};return {p:v<5||v>16?0:1,e:'Typical tilt is 8–12°; too little or too much narrows the reading area and changes effective power.',set:v<5||v>16?{err:true}:null}}},
    ch('Vertex and temples','side','Final adjustment:',[
     ['Vertex distance about 12 mm and lashes clear; temples bent just behind the ear without pressure; frame level on the face',2,'Vertex affects effective power in higher prescriptions; level frames keep both heights equal.',{vd:12}],['Leave the frame loose so it is comfortable',0,'A slipping frame drops the near zone and blurs reading.',{err:true}]])]}}];
  var FL={err:['no','A measurement or adjustment error: the lenses would be centred or fitted wrongly.']};
  var Q=[{q:'A new progressive wearer must tip their head back to read.',o:['Fitting height too low (or the frame has slipped): check the height and the frame adjustment','Add too strong','Normal for a week','PD too wide'],a:0,e:'A low fitting height moves the near zone too far down.'},
   {q:'Frame PD (boxing) is:',o:['Eye size (A) + bridge (DBL)','Eye size only','Bridge × 2','Temple length − bridge'],a:0,e:'52□18 gives 70 mm.'},
   {q:'Why measure at the patient’s eye level about 40 cm away?',o:['To avoid parallax error','For comfort only','To measure near PD','It does not matter'],a:0,e:'Looking from above or at an angle shifts the reading.'},
   {q:'Monocular PDs of 30.5 and 33.5 mm are measured. What do you order for progressives?',o:['The monocular values, each lens centred on its own eye','Halve 64 into 32 and 32','The larger value for both','Average the near PD'],a:0,e:'Asymmetric faces need monocular centration.'},
   {q:'Typical pantoscopic tilt is:',o:['8–12°','0°','20–25°','30°'],a:0,e:'Enough for the lens to follow the eye in downgaze.'}];
  skill(root,C,draw,FL,'Measurements right and the frame fitted to the face.',Q,'Spectacle measurement problems')};

 /* ---------- 11. Corneal cross-linking (epi-off Dresden and accelerated) ---------- */
 M.cxl=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='cornea'){var th=st.th||450;x.strokeStyle='#bfe3ff';x.lineWidth=2;x.beginPath();x.arc(240,560,420,Math.PI*1.32,Math.PI*1.68);x.stroke();var d=th/450*42;x.beginPath();x.arc(240,560+d,420,Math.PI*1.33,Math.PI*1.67);x.stroke();
    x.fillStyle=st.ribo?'rgba(255,215,60,.35)':'rgba(191,227,255,.15)';x.beginPath();x.arc(240,560,420,Math.PI*1.32,Math.PI*1.68);x.arc(240,560+d,420,Math.PI*1.67,Math.PI*1.33,true);x.closePath();x.fill();
    if(st.epi!==false){x.strokeStyle='#f3e7c8';x.lineWidth=5;x.beginPath();x.arc(240,556,420,Math.PI*1.32,Math.PI*1.68);x.stroke()}else{x.strokeStyle='#f3e7c8';x.lineWidth=5;x.beginPath();x.arc(240,556,420,Math.PI*1.32,Math.PI*1.43);x.stroke();x.beginPath();x.arc(240,556,420,Math.PI*1.57,Math.PI*1.68);x.stroke();lab(x,'epithelium removed centrally',240,120,'#f3e7c8',12,'center')}
    lab(x,'thinnest stroma: '+th+' µm',240,250,th<400?'#ff8a80':'#9fe3a0',14,'center');if(st.uv){x.fillStyle='rgba(170,120,255,.25)';x.beginPath();x.moveTo(200,30);x.lineTo(280,30);x.lineTo(320,140);x.lineTo(160,140);x.closePath();x.fill();lab(x,'UVA 365–370 nm',240,46,'#d7c2ff',12,'center')}
    if(st.flare)lab(x,'Slit lamp, blue light: yellow flare in the anterior chamber',240,290,'#ffe36b',13,'center');return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Progressive keratoconus: epi-off cross-linking',h:'Age 19, keratoconus; Kmax rose 1.4 D in 9 months on repeat tomography; thinnest point 450 µm with epithelium; clear cornea.',init:function(st){st.trap=rnd(['none','thin']);st.th=450},steps:function(st){return [
    ch('Indication','card','Why treat now?',[
     ['Documented progression on repeat tomography (for example a rise in Kmax of about 1 D or more, or thinning), in a young patient',2,'Cross-linking aims to stop progression; it is not for stable or advanced scarred corneas.'],['Every keratoconus at diagnosis, whatever the age or progression',1,'Many treat young patients early because progression is likely; but documented progression is the usual indication.'],['To improve vision without glasses',0,'Cross-linking stabilises; it does not restore vision.',{wrong:true}]],{cap:'Indication'}),
    ch('Epithelium','cornea','How is the epithelium removed?',[
     ['Topical anaesthetic; lid speculum; remove a central 8–9 mm zone with a blunt spatula (with or without 20% alcohol briefly), leaving the limbus untouched',2,'Riboflavin penetrates poorly through intact epithelium in the standard protocol; the limbal stem cells must be spared.',{epi:false}],['Scrape the whole cornea to the limbus',0,'Damages limbal stem cells and slows healing.',{limbus:true,epi:false}]]),
    {s:'Riboflavin soak',v:'cornea',kind:'slider',t:'Riboflavin 0.1% drops every 2 minutes. How long before UV?',lab:'Soak',min:5,max:40,step:5,val:10,go:'Start checking',fmt:function(v){return v+' min'},
     grade:function(v){if(v>=25&&v<=35)return {p:2,e:'About 30 minutes saturates the stroma.',set:{ribo:true}};if(v<25)return {p:0,e:'Too short: the stroma is not saturated and the endothelium is not shielded from UV.',set:{ribo:true,unsafe:true}};return {p:1,e:'Longer than needed, and the cornea may thin from drying; 30 minutes is standard.',set:{ribo:true}}}},
    ch('Check','cornea','Before switching on the UV:',[
     ['Check yellow riboflavin flare in the anterior chamber at the slit lamp with blue light, and measure thickness again',2,'Flare confirms saturation; thickness confirms the endothelium is protected.',{flare:true}],['Start the UV straight away',0,'Without saturation and a thickness check, the endothelium may be damaged.',{unsafe:true}]]),
    ch('Thickness','cornea',function(st){return 'After soaking, the thinnest point measures '+st.th+' µm.'},[
     ['400 µm or more: proceed',function(st){return st.th<400?0:2},function(st){return st.th<400?'Under 400 µm: UV at the standard setting risks the endothelium.':'Enough stroma to protect the endothelium.'},null,function(st){if(st.th<400)st.unsafe=true}],
     ['Under 400 µm: swell the stroma with hypo-osmolar riboflavin until it reaches 400 µm, or choose a modified protocol',function(st){return st.th<400?2:0},function(st){return st.th<400?'Right: never irradiate a stroma under 400 µm with the standard protocol.':'It was already thick enough.'},null,function(st){if(st.th<400)st.th=405}]],{pre:function(st){st.th=st.trap==='thin'?370:440}}),
    {s:'Fluence',v:'cornea',kind:'num',t:'Standard (Dresden) UV: 3 mW/cm² for 30 minutes. What is the total energy (fluence)?',lab:'Fluence',unit:'J/cm²',pre:function(st){st.uv=true},grade:function(v){return Math.abs(v-5.4)<0.05?{p:2,e:'3 mW × 1800 s = 5400 mJ = 5.4 J/cm².'}:{p:0,e:'3 mW/cm² × 1800 s = 5.4 J/cm².',set:{dose:true}}}},
    {s:'Accelerated',v:'cornea',kind:'num',t:'An accelerated protocol uses 9 mW/cm² for the same fluence. How many minutes?',lab:'Time',unit:'min',grade:function(v){return Math.abs(v-10)<0.1?{p:2,e:'5.4 J/cm² ÷ 9 mW/cm² = 600 s = 10 minutes.'}:{p:0,e:'5.4 J ÷ 0.009 W = 600 s = 10 minutes.',set:{dose:true}}}},
    ch('During and after UV','cornea','What happens during and after the UV?',[
     ['Riboflavin drops continue every few minutes during UV; afterwards a bandage contact lens, antibiotic drops and review until the epithelium heals; steroid usually after healing',2,'Keeps saturation; prevents infection while the epithelium is open.'],['Nothing during UV; steroid drops only afterwards',0,'Riboflavin washes out and infection risk rises without antibiotic cover.',{infect:true}]],{post:function(st){st.uv=false}})]}}];
  var FL={wrong:['warn','The indication was not right.'],limbus:['no','Limbal stem cells were damaged.'],unsafe:['no','The endothelium was put at risk (not saturated, or stroma too thin).'],dose:['no','The UV dose calculation was wrong.'],infect:['no','Infection risk after epithelium removal.']};
  var Q=[{q:'Day 3 after epi-off cross-linking: pain, a white infiltrate under the bandage lens.',o:['Microbial keratitis until proven otherwise: remove the lens, scrape and culture, intensive antibiotics','Normal haze','Steroid drops','Replace the lens'],a:0,e:'Infection is the most serious early complication.'},
   {q:'Why must the stroma be at least 400 µm?',o:['To keep UV energy at the endothelium below its damage threshold','To hold the bandage lens','For riboflavin colour','To reduce pain'],a:0,e:'Riboflavin-soaked stroma absorbs most of the UV; thin corneas let too much reach the endothelium.'},
   {q:'What does a fine stromal haze at 1 month usually represent?',o:['Expected post-cross-linking haze, which usually fades over months','Infection','Graft rejection','Endothelial failure'],a:0,e:'Haze is common and usually clears.'},
   {q:'Standard Dresden settings are:',o:['3 mW/cm² for 30 minutes (5.4 J/cm²)','30 mW/cm² for 30 minutes','1 mW/cm² for 5 minutes','9 mW/cm² for 30 minutes'],a:0,e:'Accelerated protocols keep the same fluence at higher irradiance.'},
   {q:'Which finding shows riboflavin saturation before UV?',o:['Yellow flare in the anterior chamber at the slit lamp with blue light','Corneal oedema','Fluorescein staining','A dilated pupil'],a:0,e:'Check before switching the UV on.'}];
  skill(root,C,draw,FL,'Safe cross-linking: right indication, thick enough stroma, saturated, correct dose and cover.',Q,'Cross-linking problems')};
