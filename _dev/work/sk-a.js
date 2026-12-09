 /* ---------- 1. Scrubbing, gowning, gloving and draping ---------- */
 M.scrub=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;
   if(v==='sink'){lab(x,'Scrub sink: forearms seen from the side',14,22);x.fillStyle='#8fb3d9';rr(x,40,250,400,40,8);x.fill();lab(x,'sink',240,276,'#0c0f14',12,'center');
    var down=st.handsDown;[[150,0],[300,0]].forEach(function(p){var ex=p[0],ey=200,hx=ex+70,hy=down?240:120;x.strokeStyle='#e8c7a8';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(ex,ey);x.lineTo(hx,hy);x.stroke();
     lab(x,'elbow',ex,ey+28,'#c9d4e0',11,'center');lab(x,'hand',hx,hy-14,'#c9d4e0',11,'center');x.fillStyle='#7fc8ff';for(var k=0;k<3;k++){var tx=down?hx-8:ex+4,ty=(down?hy:ey)+14+k*9;x.beginPath();x.arc(tx,ty,2.5,0,7);x.fill()}});
    lab(x,down?'Water runs from the elbows to the hands':'Water runs off at the elbows',240,320-8,down?'#ff8a80':'#9fe3a0',13,'center');return}
   if(v==='gown'){lab(x,'Sterile zone of a gowned and gloved person',14,22);x.fillStyle='#4f7fb0';rr(x,170,60,140,230,20);x.fill();x.fillStyle='rgba(159,227,160,.45)';x.fillRect(170,90,140,110);
    x.strokeStyle='#4f7fb0';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(180,100);x.lineTo(240,175);x.moveTo(300,100);x.lineTo(240,175);x.stroke();x.fillStyle='#e6f0c8';x.beginPath();x.arc(240,175,15,0,7);x.fill();
    x.fillStyle='#e8c7a8';x.beginPath();x.arc(240,40,22,0,7);x.fill();lab(x,'sterile: chest to waist, sleeves to above the elbow',240,310,'#9fe3a0',13,'center');lab(x,'not sterile: back, below the waist, neck, shoulders',240,328-6,'#ffb3a7',12,'center');
    if(st.touch){x.strokeStyle='#ff6b5a';x.lineWidth=3;x.beginPath();x.arc(240,40,30,0,7);x.stroke();lab(x,'glove touched the mask',360,44,'#ff8a80',13,'center')}return}
   if(v==='drape'){lab(x,'Surgeon’s view after skin preparation and draping',14,22);x.fillStyle='#3d6f98';x.fillRect(20,40,440,280);x.fillStyle='rgba(220,235,250,.25)';rr(x,130,90,220,170,80);x.fill();
    eyeF(x,240,175,62,{pupil:0.33});x.strokeStyle='#c0c7cf';x.lineWidth=3;x.beginPath();x.moveTo(170,110);x.lineTo(180,160);x.moveTo(310,110);x.lineTo(300,160);x.moveTo(170,240);x.lineTo(180,190);x.moveTo(310,240);x.lineTo(300,190);x.stroke();lab(x,'speculum',350,105,'#c9d4e0',11);
    if(st.lashOut){x.strokeStyle='#2b1d12';x.lineWidth=2;for(var i=0;i<9;i++){x.beginPath();x.moveTo(195+i*11,118);x.lineTo(190+i*11,104);x.stroke()}lab(x,'lashes in the field',240,290,'#ff8a80',13,'center')}
    else lab(x,'lashes and lid margins under the drape',240,290,'#9fe3a0',13,'center');return}
   card(x,cv,st.cap||'Scrub, gown, glove, drape',[])}
  var C=[
   {t:'Scrub, gown and closed gloving',h:'You are the first assistant for a list of cataract operations. Cap and mask are on.',init:function(st){st.trap=rnd(['none','touch'])},steps:function(st){return [
    ch('Before you scrub','card','Before you start, what do you do?',[
     ['Remove rings, watch and bracelets; nails short and unpolished; cap covers all hair; mask over nose and mouth',2,'Jewellery and long or varnished nails hold bacteria that scrubbing does not remove.'],
     ['Keep a plain wedding ring on: it is smooth',0,'Rings, even plain ones, carry high bacterial counts underneath; remove them.'],
     ['Put the mask on after scrubbing',0,'Cap and mask go on before the scrub; touching them after would contaminate your hands.',{dirty:true}]],{cap:'Before scrubbing'}),
    ch('Scrub method','sink','Which hand antisepsis do you use for the first case of the day?',[
     ['A timed surgical scrub with chlorhexidine or povidone-iodine (or a surgical alcohol hand rub used as its label says), after a plain wash if hands are visibly dirty',2,'Both are accepted (WHO). Follow the product time; a nail pick or brush only for the first scrub of the day if your unit uses one.'],
     ['A 30-second social hand wash with soap',0,'Not enough for surgery: it does not reach the bacterial counts a surgical scrub does.',{dirty:true}],
     ['Alcohol rub on wet hands, straight after rinsing',1,'Alcohol rub needs clean, dry hands; wet skin dilutes it.']]),
    {s:'Scrub time',v:'sink',kind:'slider',t:'How long do you scrub with chlorhexidine or povidone-iodine soap?',lab:'Scrub time',min:0,max:10,step:0.5,val:1,go:'Scrub for this long',fmt:function(v){return v+' min'},
     grade:function(v){if(v<2)return {p:0,e:'Too short: most products need 2–5 minutes (follow the label).',set:{dirty:true}};if(v<=6)return {p:2,e:'Within the usual 2–5 minutes for antiseptic scrubs (follow the label).'};return {p:1,e:'Longer is not better: very long scrubs and hard brushing damage skin, which then carries more bacteria.'}}},
    ch('Hand position','sink','While scrubbing and rinsing, where are your hands?',[
     ['Above the elbows, so water runs off at the elbows',2,'Water flows from clean (hands) to less clean (elbows), never back.',{handsDown:false}],
     ['Below the elbows, relaxed',0,'Water from the upper arm runs down onto the scrubbed hands.',{handsDown:true,dirty:true}],
     ['It does not matter if you rinse well',0,'Direction of flow matters more than the amount of water.',{handsDown:true,dirty:true}]]),
    ch('Drying','card','How do you dry your hands?',[
     ['Sterile towel: one end for one hand and forearm, from hand to elbow; the other end for the other arm; never back towards the hand',2,'Dry from clean to less clean, with a separate part of the towel for each arm.'],
     ['Rub both hands together in the towel, then the forearms',1,'Not ideal: dry from fingers to elbow with separate ends so you do not bring the elbow back to the hand.'],
     ['Shake them dry, then put the gown on wet',0,'Wet hands soak through gown cuffs and gloves (strike-through) and are hard to glove.',{dirty:true}]],{cap:'Drying with a sterile towel'}),
    ch('Gown','gown','How do you put on the sterile gown?',[
     ['Pick it up by the inside, let it unfold away from you, slide your arms into the sleeves without your hands coming out of the cuffs; the nurse ties the back',2,'Keeps your hands inside the cuffs ready for closed gloving; you touch only the inside of the gown.'],
     ['Shake it open, pull it on and push your hands right through the cuffs',1,'Open gloving then becomes necessary; closed gloving is safer for the gown cuffs.'],
     ['Hold it against your body and tie the back yourself',0,'Your back is not sterile and you would touch the outside of the gown.',{dirty:true}]]),
    ch('Closed gloving','gown','How do you put on the gloves?',[
     ['Closed gloving: hands stay inside the sleeves; place each glove palm down on the cuff, fingers towards you, and pull it over the cuff',2,'Skin never touches the outside of the glove or gown.'],
     ['Open gloving with bare fingers, touching only the inside fold of the glove',1,'Acceptable when not gowned or when the scrub nurse is not available; closed gloving is preferred with a gown.'],
     ['Push your bare hand into the glove and adjust with the other bare hand',0,'Bare fingers touch the outside of the glove.',{dirty:true}]]),
    ch('After gloving','gown',function(st){return st.trap==='touch'?'While waiting, you adjust your mask with your gloved hand.':'You are gowned and gloved and the patient is not ready yet. What do you do with your hands?'},
     [['Change the glove (and gown sleeve if touched) before touching anything sterile',function(st){return st.trap==='touch'?2:1},function(st){return st.trap==='touch'?'Right: the mask is not sterile, so that glove is contaminated.':'Nothing was touched; only change gloves if contaminated.'},null,function(st){st.touch=false}],
      ['Keep your hands clasped in front of you, above the waist and below the shoulders',function(st){return st.trap==='touch'?0:2},function(st){return st.trap==='touch'?'You touched the mask: the glove is no longer sterile. Change it first.':'Right: hands in the sterile zone, never under the arms or below the table.'},null,function(st){if(st.trap==='touch')st.dirty=true}],
      ['Fold your arms with your hands in your armpits',0,'Armpits are not sterile.',{dirty:true}]],{pre:function(st){st.touch=st.trap==='touch'}})]}},
   {t:'Skin preparation and draping the eye',h:'Right eye, cataract surgery under topical anaesthesia. No allergy to iodine.',init:function(st){st.trap=rnd(['none','lash'])},steps:function(st){return [
    ch('Antiseptic','card','Which skin and eye antisepsis do you use?',[
     ['Povidone-iodine 5% into the conjunctival sac and 5–10% on the lids and periocular skin',2,'Povidone-iodine in the sac is the single most effective step against endophthalmitis.'],
     ['Chlorhexidine skin prep (2% in alcohol) on the lids and in the eye',0,'Alcoholic chlorhexidine is toxic to the cornea. If iodine cannot be used, aqueous chlorhexidine 0.05% is the alternative for the eye.',{tox:true}],
     ['Antibiotic drops only; no antiseptic',0,'Antibiotic drops do not replace povidone-iodine.',{nopi:true}]],{cap:'Skin and conjunctival antisepsis'}),
    {s:'Contact time',v:'card',cap:'Povidone-iodine 5% in the sac',kind:'slider',t:'How long do you leave povidone-iodine 5% in the conjunctival sac before starting?',lab:'Contact',min:0,max:5,step:0.5,val:0.5,go:'Wait this long',fmt:function(v){return v+' min'},
     grade:function(v){if(v<1)return {p:0,e:'Too short: povidone-iodine needs time to kill bacteria; most guidance says at least 2–3 minutes.',set:{nopi:true}};if(v<2.5)return {p:1,e:'Aim for about 3 minutes of contact.'};return {p:2,e:'About 3 minutes: enough contact for good bacterial kill.'}}},
    ch('Drape the lashes','drape','How do you apply the adhesive drape?',[
     ['Eye held open widely; drape applied to the open lids so the lashes and lid margins are folded under it; then cut and place the speculum',2,'Isolating the lashes and lid margins keeps their bacteria and meibum out of the wound.'],
     ['Drape over the closed eye, then cut a slit',0,'The lashes stay on the surface and end up in the field.',{lashOut:true}],
     ['No drape: the speculum holds the lashes back',0,'A speculum alone leaves lashes and margins exposed.',{lashOut:true}]]),
    ch('Check the field','drape',function(st){return st.lashOut||st.trap==='lash'?'Look at the field after the speculum is in.':'Look at the field after the speculum is in.'},[
     ['Lashes are in the field: re-tuck them under the drape (or add drape strips) before starting',function(st){return st.lashOut?2:0},function(st){return st.lashOut?'Right: never start with lashes in the field.':'The lashes were covered; nothing to fix.'},null,function(st){st.lashOut=false;st.fixed=true}],
     ['The field is clean: start',function(st){return st.lashOut?0:2},function(st){return st.lashOut?'Look again: lashes are touching the operating field.':'Clean field.'},null,function(st){if(st.lashOut)st.lashStart=true}]],{pre:function(st){if(st.trap==='lash')st.lashOut=true}}),
    ch('Breathing space','card','The patient is awake under the drapes. What about breathing?',[
     ['Lift the drape off the nose and mouth (drape bar or frame) and give air or a low oxygen flow under it; keep oxygen away from cautery',2,'Fresh air prevents carbon dioxide build-up and panic; oxygen near cautery is a fire risk.'],
     ['High-flow oxygen directly under a closed drape',0,'Oxygen collecting under drapes is a fire risk with cautery, and it is rarely needed.',{fire:true}],
     ['Nothing: the drape is thin',0,'Carbon dioxide builds up under drapes and patients become restless or claustrophobic.',{co2:true}]],{cap:'Air for the awake patient'})]}}];
  var FL={dirty:['no','Sterility was broken at least once: hands or gloves were contaminated.'],nopi:['no','Povidone-iodine antisepsis was missed or too short.'],tox:['no','A toxic antiseptic reached the eye.'],
   lashStart:['no','Surgery started with lashes in the field.'],fire:['warn','Oxygen under the drape near cautery is a fire risk.'],co2:['warn','The patient had no fresh air under the drape.']};
  var Q=[{q:'During the case, the scrub nurse sees a small tear in your glove.',o:['Step back, change the glove (add a second pair if needed), then continue','Continue: the operation is nearly over','Cover it with tape','Wipe it with alcohol'],a:0,e:'A torn glove is no longer a barrier. Change it at once.'},
   {q:'Your gowned arm brushes the unsterile microscope handle.',o:['Change that sleeve (sterile sleeve cover or new gown) or cover it, as your unit does','Carry on','Spray it with alcohol','Wipe it with the sterile towel'],a:0,e:'Anything that touches a non-sterile surface is no longer sterile.'},
   {q:'The patient reports iodine allergy (rash after an iodine scan).',o:['A true contrast reaction is not an allergy to povidone-iodine; most units still use it, but if avoided use aqueous chlorhexidine 0.05% in the sac','Use alcoholic chlorhexidine in the eye','Skip antisepsis','Cancel surgery'],a:0,e:'Contrast reactions and shellfish allergy do not predict povidone-iodine allergy. Alcoholic chlorhexidine is toxic to the cornea.'},
   {q:'A lash is seen inside the wound after the main incision.',o:['Stop, remove it, re-drape the lashes and continue with extra care','Carry on','Inject more antibiotic later','Close the wound and cancel'],a:0,e:'Prevent it with proper draping that folds lashes under the adhesive drape.'},
   {q:'Which part of a gowned scrub person is sterile?',o:['Front from chest to waist, and the sleeves from cuff to just above the elbow','The whole gown','The back and shoulders','Everything below the table'],a:0,e:'The back, neck, shoulders and below the waist are not sterile.'}];
  skill(root,C,draw,FL,'Sterile technique kept throughout; the field is clean and the patient comfortable.',Q,'Theatre sterility problems')};

 /* ---------- 2. Phaco machine and operating microscope set-up ---------- */
 M.setup=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;
   if(v==='tip'){lab(x,'Phaco tip and sleeve, top view',14,22);var e=st.tipExp==null?1:st.tipExp,px=40;x.fillStyle='#bfc8d2';x.fillRect(40,150,230,30);lab(x,'handpiece',120,200,'#c9d4e0',12,'center');
    x.fillStyle='#9fc5a8';x.beginPath();x.moveTo(270,145);x.lineTo(380,155);x.lineTo(380,175);x.lineTo(270,185);x.closePath();x.fill();lab(x,'silicone sleeve',320,210,'#9fe3a0',12,'center');
    x.fillStyle='#e0e6ee';x.fillRect(380,160,e*40,10);lab(x,'exposed tip '+e.toFixed(1)+' mm',380+e*20,140,'#ffcf5a',12,'center');
    x.fillStyle='#0c0f14';var py=st.ports==='bad'?[160,166]:[149,181];x.beginPath();x.arc(350,py[0],3.5,0,7);x.fill();x.beginPath();x.arc(350,py[1],3.5,0,7);x.fill();lab(x,'irrigation ports',350,240,'#c9d4e0',12,'center');return}
   if(v==='chamber'){lab(x,'Test chamber on the tip for priming and tuning',14,22);x.fillStyle='#bfc8d2';x.fillRect(40,150,240,30);x.strokeStyle='#c9d4e0';x.lineWidth=2;rr(x,280,120,150,90,30);x.stroke();
    if(st.filled){x.fillStyle='rgba(120,190,255,.45)';rr(x,282,122,146,86,28);x.fill()}x.fillStyle='#e0e6ee';x.fillRect(280,160,90,10);lab(x,st.filled?'chamber full of BSS':'chamber empty (air)',355,240,st.filled?'#9fe3a0':'#ff8a80',13,'center');return}
   if(v==='scope'){lab(x,'Operating microscope eyepieces',14,22);[[170,0],[310,1]].forEach(function(p){x.strokeStyle='#c9d4e0';x.lineWidth=3;x.beginPath();x.arc(p[0],140,44,0,7);x.stroke();for(var k=-4;k<=4;k++){x.fillStyle='#9fb3c8';x.fillRect(p[0]-2+k*8,196,2,k%2?6:10)}
     lab(x,['left','right'][p[1]]+' dioptre ring',p[0],230,'#c9d4e0',12,'center')});x.strokeStyle='#ffcf5a';x.beginPath();x.moveTo(170,90);x.lineTo(310,90);x.stroke();lab(x,'interpupillary distance',240,80,'#ffcf5a',12,'center');
    lab(x,st.parfocal?'Sharp at all zoom settings (parfocal)':'Image goes soft when you zoom out?',240,290,st.parfocal?'#9fe3a0':'#c9d4e0',13,'center');return}
   if(v==='pedal'){lab(x,'Phaco foot pedal: positions',14,22);var L=['0 idle','1 irrigation','2 irrigation + aspiration','3 + ultrasound'];L.forEach(function(t,i){x.fillStyle=['#5f6b7a','#5b8fc8','#3d9b70','#c9873d'][i];rr(x,60+i*95,120,88,80,8);x.fill();lab(x,t.split(' ')[0],104+i*95,155,'#fff',18,'center');lab(x,t.split(' ').slice(1).join(' '),104+i*95,182,'#fff',11,'center')});
    lab(x,'Right-handed surgeon: phaco pedal under the right foot, microscope pedal under the left',240,260,'#c9d4e0',12,'center');return}
   card(x,cv,st.cap||'Set-up',[])}
  var C=[
   {t:'Operating microscope',h:'First case of the day. The microscope was last used by a colleague with a different refraction.',steps:function(st){return [
    ch('Position','scope','Before scrubbing, how do you position yourself and the microscope?',[
     ['Chair height so thighs are level and feet reach both pedals; back straight; microscope balanced, XY centred, oculars at eye level with a slight forward tilt',2,'Good posture and a centred XY drive avoid neck strain and give room to move during the case.'],
     ['Lean forward to the eyepieces and adjust later',0,'Poor posture over a list causes neck and back pain and unsteady hands.',{posture:true}],
     ['Raise the patient’s trolley as high as it goes',1,'Trolley height is part of it, but set your chair, pedals and microscope together.']],{cap:'Posture and positioning'}),
    ch('Interpupillary distance','scope','How do you set the eyepiece spacing (IPD)?',[
     ['Look through both eyepieces and adjust until you see one round field with both eyes',2,'Correct IPD gives a single, comfortable binocular image and real depth perception.'],
     ['Use the widest setting for a bigger field',0,'Wrong IPD gives two images or monocular viewing and no stereopsis.',{stereo:true}],
     ['Close one eye and use the dominant eye only',0,'You lose depth perception, which you need in the anterior chamber.',{stereo:true}]]),
    ch('Dioptre setting','scope','How do you set each eyepiece’s dioptre ring?',[
     ['Focus on a flat target at the highest zoom with the main focus; zoom out to the lowest; then sharpen each eyepiece with its own ring (one eye at a time) without touching the main focus',2,'This makes the microscope parfocal: the image stays sharp when you zoom during surgery.',{parfocal:true}],
     ['Set both rings to zero and use the main focus only',1,'Works only if your refraction is plano and accommodation relaxed; otherwise the image drifts when you zoom.'],
     ['Adjust the rings at high zoom while looking at the eye',0,'Accommodation and the curved eye fool you; the image goes soft at other zooms.',{blurry:true}]]),
    ch('Light','scope','How bright should the illumination be?',[
     ['As low as gives a good red reflex and view; keep the light off the eye when not operating',2,'Operating microscope light can cause phototoxic macular damage in long cases.'],
     ['Maximum, for the best red reflex',0,'High light for long periods risks phototoxic retinopathy.',{photo:true}],
     ['Turn off the coaxial light and use side lights',0,'Coaxial light gives the red reflex you need for the rhexis.',{reflex:true}]]),
    ch('Pedals','pedal','Where do the foot pedals go for a right-handed surgeon?',[
     ['Phaco pedal under the dominant (right) foot; microscope pedal under the left; both within easy reach without looking',2,'You need fine, graded control of the phaco pedal with the dominant foot.'],
     ['Both pedals under the right foot',0,'You cannot use both at the same time and will hunt for pedals.',{pedal:true}],
     ['Wherever they were left',0,'Check every case: a misplaced pedal causes sudden, unintended actions.',{pedal:true}]])]}},
   {t:'Phaco machine: priming and tuning',h:'Torsional or longitudinal phaco with a new cassette and a 0.9 mm tip, 2.2 mm incision.',init:function(st){st.trap=rnd(['none','empty','ports'])},steps:function(st){return [
    ch('Bottle and tubing','card','First check?',[
     ['BSS bottle full and in date, drip chamber about half full, tubing connected without kinks, cassette seated',2,'An empty bottle or kinked tube during surgery means chamber collapse.'],
     ['Start straight away: the machine checks itself',0,'The machine cannot see a nearly empty bottle or a kink.',{collapse:true}],
     ['Use a half-used bottle from the last list',0,'Opened bottles are not used again: contamination risk.',{infect:true}]],{cap:'Fluid line check'}),
    ch('Assemble the tip','tip','How do you fit the tip and sleeve?',[
     ['Screw the tip on finger-tight, then tighten with the wrench; slide the sleeve on with its irrigation ports at 3 and 9 o’clock (to the sides)',2,'A loose tip wastes power and heats up; side ports keep flow away from the endothelium and nucleus.',{ports:'ok'}],
     ['Tip finger-tight only',0,'A loose tip vibrates poorly, heats and can come off in the eye.',{loose:true}],
     ['Sleeve ports facing up and down',0,'Flow aimed at the endothelium or the posterior capsule.',{ports:'bad',portsBad:true}]],{pre:function(st){if(st.trap==='ports')st.ports='bad'}}),
    {s:'Tip exposure',v:'tip',kind:'slider',t:'How much bare tip should stick out beyond the sleeve?',lab:'Exposed tip',min:0,max:3,step:0.25,val:2.5,go:'Set it here',fmt:function(v){return v.toFixed(2)+' mm'},live:function(st,v){st.tipExp=v},
     grade:function(v){if(v<0.5)return {p:0,e:'Too little: the sleeve gets in the way of sculpting and holds energy near the wound.',set:{tipShort:true}};if(v<=1.5)return {p:2,e:'About 1 mm: enough to sculpt and chop while the sleeve still protects the wound.'};return {p:0,e:'Too much bare tip: the sleeve sits outside the wound, flow is poor and the wound can burn.',set:{burn:true}}}},
    ch('Test chamber','chamber',function(st){return st.trap==='empty'?'You fit the test chamber and press Tune. The chamber looks like this.':'You fit the test chamber and press Prime and Tune. The chamber looks like this.'},[
     ['Fill the test chamber with BSS (prime first) before tuning; never tune in air',function(st){return st.filled?1:2},function(st){return st.filled?'It was already full; tuning was fine.':'Right: tuning in air overheats the tip and fails.'},{filled:true}],
     ['Tune now',function(st){return st.filled?2:0},function(st){return st.filled?'Full of BSS: tune.':'The chamber is empty: tuning in air damages the tip and gives a false result.'},null,function(st){if(!st.filled)st.tuneAir=true}]],{pre:function(st){st.filled=st.trap!=='empty'}}),
    ch('Irrigation check','chamber','After priming, you lift the handpiece out of the test chamber. What should you see?',[
     ['A steady stream of fluid from both sleeve ports, and the chamber collapsing on aspiration (pinch test)',2,'Confirms irrigation and aspiration both work before the tip enters the eye.'],
     ['A few drops, then nothing',0,'Poor flow: check the bottle, tubing and cassette before going into the eye.',{collapse:true}],
     ['Nothing: flow only starts in position 1 in the eye',1,'Flow starts in position 1, but you should check it outside the eye before entering.']]),
    ch('Pedal positions','pedal','You enter the eye with the phaco handpiece. Which pedal position?',[
     ['Position 1 (irrigation) before the tip goes in, so the chamber is formed before anything else',2,'Always enter with irrigation flowing.'],
     ['Position 3 straight away to save time',0,'Ultrasound in a shallow, unformed chamber burns the wound and damages the endothelium.',{burn:true}],
     ['Position 0 until the tip is at the nucleus',0,'Without irrigation the chamber collapses as you enter.',{collapse:true}]])]}}];
  var FL={posture:['warn','Poor posture: neck and back strain over a list.'],stereo:['no','Wrong eyepiece spacing: no depth perception.'],blurry:['warn','The microscope is not parfocal: the image goes soft when you zoom.'],photo:['no','Excess light: phototoxicity risk.'],reflex:['warn','Coaxial light off: poor red reflex.'],pedal:['no','Pedals in the wrong place.'],
   collapse:['no','Risk of chamber collapse from a poor fluid set-up.'],infect:['no','Contamination risk from reused fluid.'],loose:['no','Loose phaco tip.'],portsBad:['warn','Sleeve ports facing the wrong way.'],tipShort:['warn','Too little tip exposed.'],burn:['no','Wound burn risk.'],tuneAir:['no','The tip was tuned in air.']};
  var Q=[{q:'The machine fails to tune.',o:['Check the tip is tight, the sleeve fitted and the test chamber full of BSS; retighten and re-tune; change the tip or handpiece if it still fails','Use it anyway','Increase the power','Remove the sleeve'],a:0,e:'A loose tip, an empty test chamber or a faulty handpiece are the usual causes.'},
   {q:'The image goes blurred every time you zoom out during the rhexis.',o:['The eyepieces are not set parfocal: reset the dioptre rings (focus at high zoom, then adjust the rings at low zoom)','Clean the lens','Increase the light','Move the patient'],a:0,e:'A parfocal set-up keeps the eye in focus throughout the zoom range.'},
   {q:'You see two separate circles of light through the microscope.',o:['The interpupillary distance is wrong: adjust until one field is seen','The bulb is failing','The patient moved','Use one eye'],a:0,e:'Set the IPD before every case if others use the microscope.'},
   {q:'Early in sculpting, the wound turns white and the cornea around it puckers.',o:['Wound burn: stop ultrasound, check flow (sleeve position, tight wound, bottle, kinks), use OVD and lower energy','Increase power','Ignore it','Raise vacuum'],a:0,e:'Poor flow around the tip lets heat build up. A tight wound or too much bare tip are common causes.'},
   {q:'Which foot controls the phaco pedal in a right-handed surgeon?',o:['The right (dominant) foot','The left foot','Either; switch during the case','Both feet together'],a:0,e:'Fine control of positions 1–3 needs the dominant foot.'}];
  skill(root,C,draw,FL,'Microscope and phaco machine are set up safely and checked before the eye is entered.',Q,'Set-up problems')};

 /* ---------- 3. CTR, Malyugin ring and iris hooks ---------- */
 M.pupil=function(root){
  function draw(cv,st){var x=cv.x,cx=240,cy=170,R=150;lab(x,st.cap||'Surgeon’s view',14,22);
   x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.fillStyle='#6a4a32';x.beginPath();x.arc(cx,cy,118,0,7);x.fill();
   var p=st.pup||36;if(st.ring){p=Math.max(p,62)}if(st.hooks)p=Math.max(p,60);
   if(st.ring||st.hooks){x.fillStyle='#141414';x.beginPath();x.moveTo(cx,cy-p);x.lineTo(cx+p,cy);x.lineTo(cx,cy+p);x.lineTo(cx-p,cy);x.closePath();x.fill()}else{x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,p,0,7);x.fill()}
   if(st.ring){x.strokeStyle='#8fd3ff';x.lineWidth=2.5;x.beginPath();x.moveTo(cx,cy-p);x.lineTo(cx+p,cy);x.lineTo(cx,cy+p);x.lineTo(cx-p,cy);x.closePath();x.stroke();[[0,-1],[1,0],[0,1],[-1,0]].forEach(function(d,i){var on=!(st.miss&&i===2);x.fillStyle=on?'#8fd3ff':'#ff8a80';x.beginPath();x.arc(cx+d[0]*p,cy+d[1]*p,6,0,7);x.fill()});if(st.miss)lab(x,'scroll not engaged',cx,cy+p+28,'#ff8a80',12,'center')}
   if(st.hooks){x.strokeStyle='#ffd27e';x.lineWidth=2.5;[[0,-1],[1,0],[0,1],[-1,0]].forEach(function(d){x.beginPath();x.moveTo(cx+d[0]*(R-6),cy+d[1]*(R-6));x.lineTo(cx+d[0]*(p+4),cy+d[1]*(p+4));x.stroke()})}
   if(st.dial){x.strokeStyle='#ff8a80';x.lineWidth=4;x.setLineDash([5,5]);x.beginPath();x.arc(cx,cy,100,Math.PI*0.65,Math.PI*0.65+st.dial*Math.PI/6);x.stroke();x.setLineDash([]);lab(x,'zonular dialysis: '+st.dial+' clock hours',cx,cy+R+0,'#ff8a80',12,'center')}
   if(st.ctr){x.strokeStyle='#cfe8ff';x.lineWidth=2;x.beginPath();x.arc(cx,cy,104,0.3,Math.PI*2-0.3);x.stroke()}
   if(st.tear){x.strokeStyle='#ff6b5a';x.lineWidth=2;x.beginPath();x.moveTo(cx+40,cy-20);x.lineTo(cx+70,cy-48);x.stroke();lab(x,'radial tear',cx+80,cy-56,'#ff8a80',12)}}
  var C=[
   {t:'Small pupil: Malyugin ring',h:'Age 74, diabetic, pupil 3.5 mm after full dilation and intracameral mydriatic; moderately dense cataract.',init:function(st){st.pup=34;st.trap=rnd(['none','miss'])},steps:function(st){return [
    ch('Decide','pupil','The pupil stays 3.5 mm. What is your plan?',[
     ['Pupil expansion: a ring (Malyugin-type) or iris hooks, after viscomydriasis is not enough',2,'A rhexis and phaco through a 3.5 mm pupil risk a small rhexis, iris damage and capsule tears.'],
     ['Proceed through the small pupil; make a 3 mm rhexis',0,'A tiny rhexis traps the nucleus and risks capsular block and tears.',{small:true}],
     ['Multiple sphincterotomies with scissors as a first step',1,'An option, but it leaves a permanently irregular pupil; devices are reversible.']],{cap:'Pupil 3.5 mm'}),
    ch('Ring size','pupil','Which ring size?',[
     ['6.25 mm for most small pupils (7.0 mm for floppy iris or a larger rhexis)',2,'The 6.25 mm ring suits most cases and is easier to insert; 7.0 mm gives more room.'],
     ['The largest ring regardless of pupil',1,'Bigger stretches the sphincter more; choose by need.'],
     ['Any size: they are all the same',0,'Sizes differ: 6.25 and 7.0 mm.']]),
    ch('Prepare','pupil','Before inserting the ring:',[
     ['Fill the chamber with cohesive OVD, also under the iris edge, to deepen it and protect the endothelium and capsule',2,'A deep, OVD-filled chamber lets the scrolls slide onto the iris margin without catching the capsule.'],
     ['Insert into a shallow chamber filled with BSS',0,'The scrolls can catch the anterior capsule or the endothelium.',{capsule:true}]]),
    ch('Insert','pupil','How do you place the ring?',[
     ['Injector through the main incision, bevel down: engage the far (distal) scroll on the pupil edge first, release the side scrolls onto the edge, then place the near (proximal) scroll with a hook',2,'Distal first, then the sides, then the subincisional scroll: the usual sequence.',{ring:true}],
     ['Push the whole ring into the middle of the pupil and let it open',0,'Scrolls must be placed on the margin; a free ring can rotate onto the capsule.',{ring:true,capsule:true}],
     ['Place the near scroll first, then pull the ring across',1,'Possible, but the standard sequence is distal first.',{ring:true}]]),
    ch('Check','pupil',function(st){return st.miss?'Look at the ring after release.':'Look at the ring after release.'},[
     ['All four scrolls hold the iris edge: proceed',function(st){return st.miss?0:2},function(st){return st.miss?'Look again: one scroll is free; the iris can slip and the ring can drift onto the capsule.':'All four engaged.'},null,function(st){if(st.miss)st.loose=true}],
     ['One scroll is not engaged: re-engage it with a hook',function(st){return st.miss?2:0},function(st){return st.miss?'Right: fix it before the rhexis.':'All were engaged; no correction needed.'},null,function(st){st.miss=false}]],{pre:function(st){st.miss=st.trap==='miss'}}),
    ch('Removal','pupil','At the end, after the IOL is in and OVD under the iris, how is the ring removed?',[
     ['Disengage the scrolls with a hook, then pull the ring back into the injector (which folds it) and out through the main wound',2,'Remove it gently before the final OVD washout, with OVD protecting the IOL and endothelium.',{ring:false}],
     ['Pull it out with forceps while still engaged',0,'Tears the sphincter and the iris root.',{sphincter:true,ring:false}]])]}},
   {t:'Floppy iris: four iris hooks',h:'Age 68 on tamsulosin; iris billows and prolapses; pupil 4 mm after dilation.',init:function(st){st.pup=40},steps:function(st){return [
    ch('Plan','pupil','How do you place the hooks?',[
     ['Four hooks in a diamond: one directly under the main incision, one opposite and two at the sides, through small limbal stab wounds parallel to the iris',2,'The subincisional hook keeps the iris away from the phaco tip and stops prolapse.',{hooks:true}],
     ['Four hooks in a square, none under the main incision',1,'Works for the pupil, but the iris near the main incision stays floppy and can be caught.',{hooks:true}],
     ['Two hooks only',0,'Two hooks give a slit pupil, not enough room.',{small:true}]]),
    ch('Stab wounds','pupil','How are the stab wounds made?',[
     ['Peripheral clear cornea at the limbus, parallel to the iris plane, so the hooks pull the iris edge flat',2,'Wounds angled down make the hooks tent the iris towards the capsule.'],
     ['Steeply angled, aimed at the centre of the lens',0,'The hooks then tilt the iris and press on the capsule.',{capsule:true}]]),
    {s:'Stretch',v:'pupil',kind:'slider',t:'How far do you stretch the pupil with the hooks?',lab:'Pupil diagonal',min:4,max:9,step:0.5,val:9,go:'Set the hooks here',fmt:function(v){return v+' mm'},live:function(st,v){st.pup=v*8},
     grade:function(v){if(v<5)return {p:0,e:'Still too small for a safe rhexis.',set:{small:true}};if(v<=7)return {p:2,e:'About 5–6.5 mm: enough room without tearing the sphincter.'};return {p:0,e:'Over-stretched: sphincter tears, bleeding and a permanently dilated, atonic pupil.',set:{sphincter:true}}}},
    ch('Removal','pupil','At the end of surgery:',[
     ['Release tension, unhook each one from the iris edge and withdraw it through its own stab wound',2,'Gentle release avoids iris tears.',{hooks:false}],
     ['Pull them all out still hooked',0,'Tears the iris edge.',{sphincter:true,hooks:false}]])]}},
   {t:'Weak zonules: capsular tension ring',h:'Age 71, pseudoexfoliation; phacodonesis; complete 5 mm rhexis; nucleus removed; zonular dialysis found inferiorly.',init:function(st){st.pup=70;st.dial=rnd([2,3,5])},steps:function(st){return [
    ch('Check the capsule','pupil','Before a CTR, what must you confirm?',[
     ['The rhexis is complete and continuous and the posterior capsule intact',2,'A CTR in a torn bag can extend the tear or fall into the vitreous.'],
     ['Nothing: a CTR always helps',0,'A torn rhexis or posterior capsule is a contraindication.',{tear:true}]]),
    ch('Which device','pupil',function(st){return 'The dialysis spans '+st.dial+' clock hours. Which support?'},[
     ['Up to about 4 clock hours: standard CTR; more: a sutured ring (Cionni) or capsular tension segment',function(st){return 2},function(st){return st.dial>4?'Right: '+st.dial+' hours needs scleral fixation (Cionni ring or segment).':'Right: '+st.dial+' hours is within what a standard CTR supports.'},null,function(st){st.ctr=true}],
     ['Always a standard CTR',function(st){return st.dial>4?0:1},function(st){return st.dial>4?'Over about 4 clock hours a free ring cannot hold the bag; it needs fixation to the sclera.':'Fine here, but the device depends on the extent.'},null,function(st){st.ctr=true;if(st.dial>4)st.unstable=true}],
     ['No device: put the IOL in the sulcus',0,'A three-piece IOL in the sulcus is a fallback; supporting the bag is better when possible.']]),
    ch('Size','pupil','Which ring size for an average eye (axial length 23.5 mm)?',[
     ['13 mm open (11 mm compressed), e.g. Morcher 14C',2,'The ring should be larger than the bag: 14C suits average eyes; 14A for long eyes.'],
     ['12.3 mm open in every eye',1,'The smallest size suits small eyes.'],
     ['14.5 mm in every eye',1,'For large or highly myopic eyes.']]),
    ch('Insert','pupil','How do you insert it?',[
     ['Fill the bag with OVD (viscodissect cortex if any is left); inject or guide the leading eyelet along the equator, tangentially, towards the dialysis; dial in the trailing eyelet',2,'Directed tangentially, the ring stays in the bag; aiming at the dialysis lets it support the weak area last.',{ctr:true}],
     ['Push it straight at the equator opposite the incision',0,'Straight-on pressure stresses the zonules and can pass through the dialysis.',{dialysisExt:true,ctr:true}],
     ['Insert into a BSS-filled, collapsed bag',0,'The ring catches folds of capsule and cortex.',{tear:true,ctr:true}]])]}}];
  var FL={small:['no','Operating through too small a pupil or rhexis.'],capsule:['no','The device was close to catching the capsule.'],loose:['no','A scroll was left free: the ring can drift.'],sphincter:['warn','The sphincter was torn: irregular or atonic pupil.'],tear:['no','A CTR in a torn bag can extend the tear.'],unstable:['no','The bag remains unstable: a sutured ring or segment was needed.'],dialysisExt:['no','The dialysis was extended.']};
  var Q=[{q:'After a CTR in a pseudoexfoliation eye, the bag is still decentred towards the opposite side of a 6 clock-hour dialysis.',o:['Fix it to the sclera: Cionni ring or capsular tension segment sutured with 9-0 polypropylene (or similar)','Add a second CTR','Leave it','Remove the bag'],a:0,e:'Beyond about 4 clock hours a free ring cannot hold the bag centred.'},
   {q:'A ring scroll has caught the anterior capsule edge.',o:['Stop, add OVD, gently disengage it with a hook before any phaco','Pull the ring out','Continue phaco','Inject BSS'],a:0,e:'A capsule caught by a scroll tears when the ring or the nucleus moves.'},
   {q:'When is a CTR contraindicated?',o:['A torn rhexis or a posterior capsule tear','Pseudoexfoliation','High myopia','Trauma with mild phacodonesis'],a:0,e:'The ring can extend the tear or drop into the vitreous.'},
   {q:'Iris keeps prolapsing through the main incision in floppy iris syndrome even with hooks.',o:['Add a hook under the main incision (diamond pattern), lower the bottle and flow, check wound construction','Raise the bottle','Use more ultrasound','Ignore it'],a:0,e:'A subincisional hook and lower flow stop prolapse.'},
   {q:'Malyugin ring sizes are:',o:['6.25 mm and 7.0 mm','5.0 and 5.5 mm','8 and 9 mm','Only one size'],a:0,e:'6.25 mm for most small pupils; 7.0 mm for more room.'}];
  skill(root,C,draw,FL,'Pupil and bag supported safely; nothing torn.',Q,'Pupil and zonule device problems')};

 /* ---------- 4. Glued and flanged intrascleral (Yamane) IOL ---------- */
 M.sfiol=function(root){
  function draw(cv,st){var x=cv.x,cx=240,cy=170;lab(x,st.cap||'Surgeon’s view, aphakic eye, no capsule support',14,22);
   x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,150,0,7);x.fill();x.fillStyle='#6a4a32';x.beginPath();x.arc(cx,cy,104,0,7);x.fill();x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,58,0,7);x.fill();
   var a1=st.a1==null?0:st.a1,a2=st.a2==null?180:st.a2;function pt(a,r){var t=a*Math.PI/180;return [cx+Math.cos(t)*r,cy-Math.sin(t)*r]}
   if(st.marks){[a1,a2].forEach(function(a){var p=pt(a,128);x.fillStyle='#4aa3ff';x.beginPath();x.arc(p[0],p[1],5,0,7);x.fill();if(st.flaps){x.strokeStyle='#ffd27e';x.lineWidth=2;x.strokeRect(p[0]-10,p[1]-10,20,20)}})}
   if(st.iol){var tilt=Math.abs(((a2-a1)%360+360)%360-180);var dx=st.dec?14:0;x.save();x.translate(cx+dx,cy);x.rotate(-(a1)*Math.PI/180);x.strokeStyle='#bfe3ff';x.lineWidth=2.5;x.beginPath();x.ellipse(0,0,46-Math.min(14,tilt/2),46,0,0,7);x.stroke();
    x.strokeStyle='#6fb6ff';x.lineWidth=2;x.beginPath();x.moveTo(46,0);x.lineTo(124,0);x.moveTo(-46,0);x.lineTo(-124+(tilt?tilt:0),0);x.stroke();x.restore();if(tilt>5)lab(x,'tilted, decentred IOL',cx,cy+170-6,'#ff8a80',13,'center')}
   if(st.flange){[a1,a2].forEach(function(a){var p=pt(a,140);x.fillStyle=st.bigFlange?'#ff8a80':'#cfe8ff';x.beginPath();x.arc(p[0],p[1],st.bigFlange?7:4,0,7);x.fill()})}}
  var C=[
   {t:'Flanged intrascleral haptics (Yamane)',h:'Age 66, aphakic after complicated surgery, no capsule or sulcus support; vitreous already cleared. Plan: three-piece IOL, flanged intrascleral haptic fixation.',init:function(st){st.trap=rnd(['none','offset'])},steps:function(st){return [
    ch('Which IOL','sfiol','Which lens suits flanged fixation?',[
     ['A three-piece IOL whose haptics flange well when heated (e.g. PVDF haptics), with a large optic',2,'Haptics must be long, thin and able to form a flange; single-piece acrylic lenses cannot be fixed this way.'],
     ['Single-piece hydrophobic acrylic',0,'Thick, short haptics: cannot be externalised or flanged.',{wrongIol:true}],
     ['Anterior chamber IOL through the same needles',0,'A different operation altogether.']],{cap:'Choosing the IOL'}),
    ch('Vitreous','sfiol','Before any scleral work, what about the vitreous?',[
     ['A complete vitrectomy (pars plana, by a vitreoretinal surgeon or yourself) so no vitreous is caught on the haptics',2,'Vitreous traction during haptic externalisation causes retinal tears and detachment.'],
     ['A small anterior vitrectomy through the pupil is always enough',1,'Often done, but posterior vitreous can still be pulled; many surgeons do a fuller pars plana vitrectomy.'],
     ['Not needed',0,'Retinal tears and detachment risk.',{rd:true}]]),
    ch('Mark','sfiol',function(st){return st.trap==='offset'?'The marks were made with the patient lying down. Look at where they sit.':'Where do you mark the two sclerotomy sites?'},[
     ['Exactly 180° apart (a marker with degree marks), the same distance from the limbus (about 2 mm)',function(st){return st.trap==='offset'?0:2},function(st){return st.trap==='offset'?'Look again: the marks are not opposite each other. Unequal sites tilt and decentre the lens. Re-mark first.':'Opposite sites at equal distance keep the optic centred and untilted.'},null,function(st){if(st.trap==='offset')st.a2=160;st.marks=true}],
     ['The marks are not opposite: re-mark at exactly 180°',function(st){return st.trap==='offset'?2:0},function(st){return st.trap==='offset'?'Right: even 10–20° off gives tilt and induced astigmatism.':'They were already opposite.'},null,function(st){st.a2=180;st.marks=true}]],{pre:function(st){st.marks=true;st.a1=0;st.a2=st.trap==='offset'?160:180}}),
    ch('Needles','sfiol','How are the needle tunnels made?',[
     ['Thin-wall 30G needles through the conjunctiva and sclera about 2 mm behind the limbus, angled (about 20–30°) to make a long intrascleral tunnel, parallel to the iris',2,'An angled, long tunnel holds the flange and stops the IOL tilting.'],
     ['A short, straight perpendicular stab',0,'A short tunnel lets the flange slip through and the lens tilt.',{tilt:true}],
     ['5 mm behind the limbus',0,'Too far back: haptics behind the ciliary body and near the retina; bleeding.',{rd:true}]]),
    ch('Dock the haptics','sfiol','How are the haptics externalised?',[
     ['Inject the IOL into the chamber, dock the leading haptic into the lumen of the first needle with forceps, withdraw the needle to bring the haptic out; repeat for the trailing haptic with the second needle',2,'Docking each haptic in its needle and withdrawing it is the core of the technique.',{iol:true}],
     ['Pull the haptics out with toothed forceps through a large sclerotomy',0,'Crushes the haptic and leaves a leaking wound.',{iol:true,leak:true}]]),
    {s:'Make the flange',v:'sfiol',kind:'slider',t:'How much haptic do you cauterise to make each flange?',lab:'Haptic end melted',min:0,max:2.5,step:0.25,val:2,go:'Cauterise',fmt:function(v){return v.toFixed(2)+' mm'},
     grade:function(v){if(v<0.5)return {p:0,e:'Too small a flange: it slips back through the tunnel and the IOL decentres.',set:{slip:true}};if(v<=1.25)return {p:2,e:'About 1 mm of haptic melted into a small mushroom flange, then trimmed and pushed into the sclera under the conjunctiva.'};return {p:0,e:'Too much melted: shortens the haptic and pulls the optic off centre, and a big flange can erode through the conjunctiva.',set:{bigFlange:true,dec:true}}},post:function(st){st.flange=true}},
    ch('Bury the flange','sfiol','What do you do with each flange?',[
     ['Push it back into the scleral tunnel opening so it lies under the conjunctiva, not exposed',2,'An exposed flange is a route for endophthalmitis.'],
     ['Leave it on the surface; the conjunctiva will grow over it',0,'Exposed haptics cause irritation and infection.',{exposed:true}]])]}},
   {t:'Glued IOL with scleral flaps',h:'Age 58, aphakic after dropped nucleus surgery, vitreous already removed. Plan: three-piece IOL with fibrin glue fixation.',steps:function(st){return [
    ch('Flaps','sfiol','How do you prepare the sites?',[
     ['Two partial-thickness scleral flaps (about 2.5 × 2.5 mm) exactly 180° apart, then a sclerotomy under each flap about 1–1.5 mm from the limbus',2,'The flaps cover the haptic tips; opposite sites keep the lens centred.',{marks:true,flaps:true}],
     ['Full-thickness sclerotomies without flaps',0,'Haptics exposed through the sclera.',{marks:true,exposed:true}]]),
    ch('Chamber','sfiol','How is the eye kept formed while you work?',[
     ['An infusion (anterior chamber maintainer or pars plana trocar) running throughout',2,'Keeps the eye formed and the IOP steady while the haptics are brought out.'],
     ['OVD only',1,'Possible but the eye softens as OVD escapes.'],
     ['Nothing',0,'The eye collapses; haemorrhage risk.',{collapse:true}]]),
    ch('Haptics out','sfiol','How are the haptics brought out?',[
     ['Grasp the leading haptic tip with end-gripping forceps through the sclerotomy and externalise it; pass the trailing haptic from hand to hand (handshake) and externalise it at the opposite site',2,'The handshake technique avoids pulling on vitreous or dropping the lens.',{iol:true}],
     ['Pull the trailing haptic straight out with toothed forceps',0,'Kinks or breaks the haptic.',{iol:true,leak:true}]]),
    ch('Tuck and glue','sfiol','What next?',[
     ['Tuck each haptic into an intrascleral tunnel made with a 26G needle at the flap edge (Scharioth), check centration, then close flaps and conjunctiva with fibrin glue',2,'The tunnel stabilises the haptic; the glue seals the flaps and conjunctiva.'],
     ['Glue the haptics directly onto the sclera surface',0,'They move and erode.',{exposed:true}]])]}}];
  var FL={wrongIol:['no','The wrong type of IOL was chosen for scleral fixation.'],rd:['no','Risk of retinal tear or detachment from vitreous traction or posterior sclerotomies.'],tilt:['no','Tilt risk from short or unequal tunnels.'],slip:['no','The flange slipped: the IOL decentres.'],bigFlange:['warn','Over-sized flange: decentration and erosion risk.'],exposed:['no','Exposed haptic: infection risk.'],leak:['warn','Leaking or damaged sclerotomy.'],collapse:['no','The eye collapsed during surgery.']};
  var Q=[{q:'On day 1 after a Yamane IOL, the optic is tilted and there is new oblique astigmatism.',o:['Unequal or not-opposite needle sites, or unequal haptic lengths: if marked, adjust or reposition the haptics','Normal; leave it','Start drops for astigmatism','Give glasses only'],a:0,e:'Exactly opposite, equidistant sites with equal flanges prevent tilt.'},
   {q:'A month later the conjunctiva over one flange is thin and the flange is visible.',o:['Cover it (conjunctival or Tenon’s patch) or bury it deeper: exposed haptics are a route to endophthalmitis','Ignore it','Antibiotic drops for life','Remove the IOL at once'],a:0,e:'Bury the flange in the sclera at surgery to prevent exposure.'},
   {q:'Which IOL is unsuitable for flanged intrascleral fixation?',o:['Single-piece hydrophobic acrylic','Three-piece IOL with PVDF haptics','Three-piece with PMMA haptics designed for scleral fixation','A large-optic three-piece IOL'],a:0,e:'Single-piece acrylic haptics are too thick and short.'},
   {q:'During haptic externalisation, the retina is seen to tent inferiorly.',o:['Vitreous traction: stop, release the haptic, complete the vitrectomy and check the retina','Pull harder','Inject air','Carry on'],a:0,e:'Clear vitreous fully before working on the haptics.'},
   {q:'Where are the needle entries for a Yamane technique?',o:['About 2 mm behind the limbus, exactly 180° apart, angled tunnels','At the limbus','6 mm behind the limbus','Anywhere convenient'],a:0,e:'Sulcus level is about 2 mm back; equal and opposite positions keep the lens centred.'}];
  skill(root,C,draw,FL,'The IOL is centred, untilted, with haptics buried in the sclera.',Q,'Scleral-fixated IOL problems')};
