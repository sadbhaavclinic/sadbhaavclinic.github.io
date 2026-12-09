 /* ---------- IOL loading and delivery (manual cartridge, three-piece, high power, preloaded) ---------- */
 var HAP='#bfe3ff',HAP3='#6fb6ff';
 /* single-piece or three-piece C-loop IOL; flip=true draws the upside-down (S) form; same geometry as the IOL insertion simulator */
 function iolShape(x,cx,cy,r,flip,rot,o){o=o||{};var k=flip?1:-1,col=o.col||HAP;x.save();x.translate(cx,cy);x.rotate((rot||0)*Math.PI/180);x.translate(-cx,-cy);
  x.lineCap='round';x.strokeStyle=o.three?HAP3:col;x.lineWidth=o.three?2.5:Math.max(3,r*0.09);
  if(!o.noLead){x.beginPath();x.moveTo(cx-k*r*0.35,cy-r*0.92);x.bezierCurveTo(cx+k*r*0.6,cy-r*2.0,cx+k*r*1.9,cy-r*1.3,cx+k*r*1.85,cy-r*0.2);x.stroke()}
  if(o.trailFold){x.beginPath();x.moveTo(cx+k*r*0.35,cy+r*0.92);x.bezierCurveTo(cx-k*r*0.1,cy+r*0.4,cx-k*r*0.3,cy,cx-k*r*0.1,cy-r*0.3);x.stroke()}
  else{x.beginPath();x.moveTo(cx+k*r*0.35,cy+r*0.92);x.bezierCurveTo(cx-k*r*0.6,cy+r*2.0,cx-k*r*1.9,cy+r*1.3,cx-k*r*1.85,cy+r*0.2);x.stroke()}
  x.fillStyle='rgba(200,235,255,.25)';x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();x.restore()}
 function boxesView(x,st){lab(x,'Lens boxes on the trolley. Plan: '+st.plan,14,26,'#ffcf5a',13);
  st.boxes.forEach(function(b,k){var X=18+k*152,Y=70;x.fillStyle='#e9eef5';rr(x,X,Y,140,170,8);x.fill();x.fillStyle='#1D4E89';x.fillRect(X,Y,140,26);
   lab(x,'Box '+String.fromCharCode(65+k),X+70,Y+18,'#fff',13,'center');
   b.forEach(function(l,j){lab(x,l,X+70,Y+52+j*24,/EXPIRED|OPENED|OTHER/.test(l)?'#C62828':'#1b2a3a',12.5,'center')});
   if(st.mark&&st.mark.x>X&&st.mark.x<X+140){x.strokeStyle='#ffcf5a';x.lineWidth=3;rr(x,X-3,Y-3,146,176,10);x.stroke()}})}
 function cartView(x,st){var open=!st.closed;lab(x,'Cartridge, top view (open)'.replace('(open)',open?'(open)':'(wings closed)'),14,22);
  if(open){x.fillStyle='#cfd8e3';x.beginPath();x.moveTo(80,120);x.lineTo(270,120);x.lineTo(250,62);x.lineTo(100,62);x.closePath();x.fill();
   x.beginPath();x.moveTo(80,200);x.lineTo(270,200);x.lineTo(250,258);x.lineTo(100,258);x.closePath();x.fill();lab(x,'wing',165,95,'#5f6b7a',12,'center');lab(x,'wing',165,235,'#5f6b7a',12,'center')}
  x.fillStyle='#aebccc';rr(x,70,open?120:138,210,open?80:44,10);x.fill();
  x.fillStyle='#aebccc';x.beginPath();x.moveTo(280,146);x.lineTo(420,153);x.lineTo(450,156);x.lineTo(440,166);x.lineTo(420,167);x.lineTo(280,174);x.closePath();x.fill();
  lab(x,'tip',440,190,'#c9d4e0',12,'center');lab(x,open?'loading bay':'',175,open?214:0,'#5f6b7a',12,'center');
  if(st.fluid){var f=st.ovdAmt==null?0.8:st.ovdAmt;x.fillStyle=st.fluid==='ovd'?'rgba(120,220,255,.45)':'rgba(220,240,255,.22)';
   var tubeLen=170,bay=210,fillLen=(tubeLen+bay)*f;var tl=Math.min(tubeLen,fillLen);x.fillRect(450-tl,153,tl,14);
   if(fillLen>tubeLen){var bl=Math.min(bay,fillLen-tubeLen);rr(x,280-bl,open?126:142,bl,open?68:36,6);x.fill()}
   if(f>0.97){x.fillStyle='rgba(120,220,255,.35)';x.fillRect(90,open?110:128,170,12);lab(x,'overflow onto the wings',175,open?108:126,'#9fe3ff',11,'center')}}
  if(st.lens){iolShape(x,175,160,open?24:18,st.flip,90,{three:st.three,trailFold:st.trail==='fold',col:open?HAP:'#9fd0f5'})}}
 function zoomView(x,st){lab(x,st.zoomLab||'Looking down on the lens through the microscope',14,22);iolShape(x,240,165,55,st.flip,0,{three:st.three});
  if(st.mark){x.strokeStyle='#ffcf5a';x.lineWidth=3;x.beginPath();x.arc(st.mark.x,st.mark.y,10,0,7);x.stroke();
   x.strokeStyle='#d8dde4';x.lineWidth=4;x.beginPath();x.moveTo(st.mark.x+6,st.mark.y-4);x.lineTo(st.mark.x+120,st.mark.y-90);x.moveTo(st.mark.x+6,st.mark.y+4);x.lineTo(st.mark.x+130,st.mark.y-78);x.stroke()}}
 function sideView(x,st){lab(x,'Side view of the closed cartridge, through the microscope',14,22);
  x.fillStyle='#aebccc';rr(x,60,140,300,50,10);x.fill();x.beginPath();x.moveTo(360,148);x.lineTo(440,156);x.lineTo(450,160);x.lineTo(440,174);x.lineTo(360,182);x.closePath();x.fill();
  x.strokeStyle='#7d8da0';x.lineWidth=1.5;x.beginPath();x.moveTo(70,140);x.lineTo(355,140);x.stroke();lab(x,'seam where the wings meet (top edge)',200,214,'#9fb3c8',12,'center');
  x.fillStyle='rgba(160,210,250,.55)';rr(x,150,150,120,30,12);x.fill();
  if(st.caught){x.strokeStyle=HAP;x.lineWidth=3;x.beginPath();x.moveTo(228,141);x.bezierCurveTo(232,118,252,116,256,138);x.stroke()}
  if(st.view2==='fixed'){lab(x,'Re-seated: nothing outside the seam',200,230,'#9fe3a0',13,'center')}}
 function plungerView(x,st){lab(x,'Cut-away of the loaded cartridge in the handpiece',14,22);
  x.strokeStyle='#aebccc';x.lineWidth=2;rr(x,40,135,360,60,10);x.stroke();x.beginPath();x.moveTo(400,140);x.lineTo(450,155);x.lineTo(450,175);x.lineTo(400,190);x.stroke();
  x.fillStyle='rgba(160,210,250,.6)';rr(x,260,145,90,40,14);x.fill();lab(x,'folded optic',305,215,'#9fd0f5',12,'center');
  var tipX=st.override?300:256,tipY=st.override?150:165;x.fillStyle='#8f9aa8';x.fillRect(40,158,tipX-50,14);x.fillStyle='#e6c28a';x.beginPath();x.ellipse(tipX-4,tipY,10,st.override?6:9,0,0,7);x.fill();
  lab(x,'plunger',90,152,'#c9d4e0',12,'left');if(st.override)lab(x,'',0,0)}
 function preView(x,st){lab(x,'Preloaded injector, side view',14,22);
  x.fillStyle='#e3e8ef';rr(x,60,140,330,50,12);x.fill();x.fillStyle='#aebccc';x.beginPath();x.moveTo(390,148);x.lineTo(445,157);x.lineTo(452,162);x.lineTo(445,172);x.lineTo(390,182);x.closePath();x.fill();
  x.fillStyle='#8f9aa8';var pl=st.adv==null?0:st.adv;x.fillRect(10,158,60+pl*2.4,14);lab(x,'plunger',30,150,'#c9d4e0',12);
  x.fillStyle='#5f6b7a';rr(x,300,122,22,20,4);x.fill();lab(x,'OVD port',311,114,'#c9d4e0',12,'center');
  if(st.stopper){x.fillStyle='#ff9f43';rr(x,110,128,26,74,5);x.fill();lab(x,'shipping stop',123,220,'#ffb36b',12,'center')}
  x.strokeStyle='#5f6b7a';x.lineWidth=2;rr(x,200,146,90,38,8);x.stroke();lab(x,'window',245,206,'#9fb3c8',12,'center');
  var lx=245+(pl>60?Math.min(120,(pl-60)*3):0);if(lx<300){x.save();x.beginPath();rr(x,200,146,90,38,8);x.clip();iolShape(x,lx,165,13,false,90,{trailFold:pl>40});x.restore()}
  if(st.fluid==='ovd'){x.fillStyle='rgba(120,220,255,.35)';x.fillRect(200,150,250,30)}
  if(pl>100)lab(x,'Lens pushed out of the tip in the air',240,262,'#ff8a80',13,'center')}
 function eyeView(x,st){var cx=230,cy=170;x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,150,0,7);x.fill();
  x.fillStyle='#6a4a32';x.beginPath();x.arc(cx,cy,118,0,7);x.fill();x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,78,0,7);x.fill();
  x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([4,5]);x.beginPath();x.arc(cx,cy,56,0,7);x.stroke();x.setLineDash([]);
  lab(x,'Surgeon’s view; temporal clear corneal wound on the right',14,22);
  var done=st.res==='done';if(!done){x.fillStyle='#cfd8e3';x.save();x.translate(372,cy);x.rotate(0.02);x.fillRect(0,-8,110,16);x.restore();
   lab(x,st.bevel==='up'?'bevel up':'bevel down',420,cy+30,'#c9d4e0',12,'center')}
  if(done){var fl=st.upside;iolShape(x,cx,cy,52,fl,0,{three:st.three,col:st.crushed?'#ffb3a7':HAP});
   if(st.crushed){x.strokeStyle='#ff6b5a';x.lineWidth=3;x.beginPath();x.arc(cx+92,cy+12,10,0,7);x.stroke()}
   if(st.cracked){x.strokeStyle='#ff6b5a';x.lineWidth=2;x.beginPath();x.moveTo(380,cy-10);x.lineTo(392,cy-2);x.lineTo(386,cy+6);x.lineTo(398,cy+12);x.stroke();lab(x,'cracked tip',395,cy-18,'#ff8a80',12,'center')}
   if(st.dm){x.strokeStyle='#ffd27e';x.lineWidth=3;x.beginPath();x.arc(cx,cy,140,-0.25,0.25);x.stroke();lab(x,'Descemet stripped at the wound',330,60,'#ffd27e',12,'center')}
   if(st.scratch){x.strokeStyle='#ffd27e';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-20,cy-10);x.lineTo(cx+18,cy+6);x.moveTo(cx-12,cy+12);x.lineTo(cx+20,cy-14);x.stroke()}}}
 function iolDraw(cv,st){var x=cv.x,v=st.view;
  if(v==='boxes')boxesView(x,st);else if(v==='cart')cartView(x,st);else if(v==='zoom')zoomView(x,st);else if(v==='side')sideView(x,st);
  else if(v==='plunger')plungerView(x,st);else if(v==='pre')preView(x,st);else eyeView(x,st)}
 /* common step makers */
 function stBoxes(right,wrongs){return function(st){var b=[right].concat(wrongs);st.right=0;var r=Math.floor(Math.random()*3);var t=b[0];b[0]=b[r];b[r]=t;st.boxes=b;st.right=r}}
 function pickBox(note){return {s:'Check the lens',v:'boxes',kind:'pick',t:'Which box do you open?',
   zones:[0,1,2].map(function(k){return {x:18+k*152,y:70,w:140,h:170,p:function(st){return k===st.right?2:0},after:function(st){if(k!==st.right)st.wrongLens=true},e:function(st){return k===st.right?'Model, power and expiry match the plan, and the seal is intact. Read it aloud with the circulating nurse.':'Look again: '+note}}})}}
 function stOVD(){return {s:'Lubricate the cartridge',v:'cart',kind:'choice',t:'The cartridge is open on the tray. What goes in first?',pre:function(st){st.closed=false;st.lens=false},
   o:[{t:'Viscoelastic (OVD) into the tube and loading bay, as the cartridge instructions say',p:2,e:'OVD lubricates the tube so the folded lens glides through without scratching, sticking or cracking the tip.',set:{fluid:'ovd'}},
      {t:'Balanced salt solution only',p:0,e:'Most cartridges need OVD; BSS alone lets the lens drag and the tip can crack or the optic mark. Only use BSS where the insert asks for it.',set:{fluid:'bss',dry:true}},
      {t:'Nothing: a dry cartridge holds the lens still',p:0,e:'A dry cartridge is the commonest cause of a jammed lens, a cracked tip and optic damage.',set:{fluid:null,dry:true}},
      {t:'OVD only on top of the lens after it is loaded',p:0,e:'The tube must be lubricated before the lens is folded into it; OVD on top does not reach the tube.',set:{fluid:null,dry:true}}]}}
 function stAmount(){return {s:'OVD amount',v:'cart',kind:'slider',t:'Fill the cartridge: how much OVD?',lab:'OVD fill',min:0,max:100,step:5,val:20,go:'Fill to this level',
   fmt:function(v){return v+'% of tube and bay'},live:function(st,v){st.ovdAmt=v/100;if(!st.fluid)st.fluid='ovd'},
   pre:function(st){if(!st.fluid)st.fluid='ovd'},
   grade:function(v){if(v<40)return {p:0,e:'Too little: the front of the tube stays dry and the lens drags. Fill the tube to the tip and the floor of the bay.',set:{dry:true}};
    if(v<60)return {p:1,e:'Borderline: make sure the tube is filled right to the tip.'};if(v>95)return {p:1,e:'Too much: OVD spills onto the wings, the lens floats and slips while you close. Fill the tube and the floor of the bay, no more.'};
    return {p:2,e:'Tube filled to the tip and a bed of OVD in the bay.'}}}}
 function stGrasp(){return {s:'Grasp the lens',v:'zoom',kind:'pick',t:'Lift the lens out of its case with smooth (non-toothed) forceps. Where do you hold it?',pre:function(st){st.flip=false;st.zoomLab='The lens in its case, seen from above'},
   zones:[{x:213,y:138,w:54,h:54,p:0,e:'Not on the centre of the optic: forceps marks there are in the visual axis and cause glare.',set:{scratch:true}},
    {x:180,y:118,w:34,h:96,p:2,e:'Optic edge, gently: the safest place to hold a lens.'},{x:266,y:118,w:34,h:96,p:2,e:'Optic edge, gently: the safest place to hold a lens.'},
    {x:205,y:104,w:70,h:30,p:2,e:'Optic edge: good.'},{x:205,y:196,w:70,h:30,p:2,e:'Optic edge: good.'},
    {x:120,y:40,w:130,h:66,p:0,e:'Never by a haptic: haptics bend, kink or snap, especially the trailing one.',set:{crushed:true}},{x:120,y:104,w:58,h:66,p:0,e:'That is a haptic: hold the optic edge instead.',set:{crushed:true}},
    {x:236,y:222,w:130,h:66,p:0,e:'Never by a haptic: haptics bend, kink or snap, especially the trailing one.',set:{crushed:true}},{x:300,y:160,w:60,h:64,p:0,e:'That is a haptic: hold the optic edge instead.',set:{crushed:true}}]}}
 function stFlip(){return {s:'Anterior side up',v:'zoom',kind:'flip',t:'Before it goes into the cartridge, is it the right way up (anterior side up)? Turn it over if needed.',flipLab:'Turn the lens over',okLab:'Anterior side up: place it',
   pre:function(st){st.flip=Math.random()<0.5;st.flip0=st.flip;st.mark=null;st.zoomLab='Lens held over the cartridge, seen from above'},
   grade:function(st){if(!st.flip)return {p:2,e:'Right way up: seen from above, the haptics form a Z (reverse S). Loaded this way, it unfolds anterior side up in the eye.'+(st.flip0?' Good catch: it started upside down.':'')};
    return {p:0,e:'Upside down: the haptics form an S. Loaded like this, it unfolds upside down, and the angulated haptics push the optic forward (myopic shift).',set:{upside:true}}}}}
 function stTime(){return {s:'Timing',v:'cart',kind:'slider',t:'The lens is loaded. How long before you inject?',lab:'Wait',min:0,max:10,step:1,val:5,go:'Inject after this wait',fmt:function(v){return v===0?'straight away':v+' min'},
   grade:function(v){if(v<=2)return {p:2,e:'Load at the last moment and inject promptly: a lens left folded can take a set (crease), stick, or stay folded in the eye.'};
    if(v<=5)return {p:1,e:'Within some manufacturers’ limits (one says within 5 minutes), but load at the last moment, when the eye is ready.'};return {p:0,e:'Too long folded: the lens may not unfold properly, and OVD in the cartridge dries. Reload if in doubt.',set:{stiff:true}}}}}
 function stBevel(){return {s:'Bevel and wound',v:'inject',kind:'choice',t:'The chamber and bag are full of cohesive OVD. How do you enter the wound?',pre:function(st){st.res=''},
   o:[{t:'Bevel down, tip just through the inner lip of the wound, in the plane of the tunnel',p:2,e:'Bevel down directs the leading haptic into the bag and keeps the tip off Descemet membrane.',set:{bevel:'down'}},
      {t:'Wound-assisted: tip held at the mouth of the wound, pushing the lens through the tunnel',p:1,e:'Used with small incisions and some lenses, but it stretches the wound; it needs a well-built tunnel and practice.',set:{bevel:'down'}},
      {t:'Bevel up, tilted towards the cornea',p:0,e:'The tip can slip under and strip Descemet membrane, and the lens unfolds towards the endothelium.',set:{bevel:'up',dm:true}},
      {t:'Push the tip deep across the chamber to the far angle',p:0,e:'Deep entry risks the iris, the capsule and the angle; the tip only needs to be through the wound.',set:{bevel:'down'}}]}}
 function stInject(){return {s:'Inject',v:'inject',kind:'slider',t:'Advance the plunger. How fast?',lab:'Speed',min:1,max:10,step:1,val:8,go:'Inject',
   fmt:function(v){return v<=1?'very slow, stop-start':v<=4?'slow and steady':v<=6?'brisk':'fast'},
   grade:function(v,st){if(v>=7)return {p:0,e:'Too fast: the lens can shoot across the chamber, tear the capsule or crack the tip, especially in a dry cartridge.',set:{shoot:true}};
    if(v>=5)return {p:1,e:'A little brisk: slow down as the optic leaves the tip so it unfolds gently in the bag.'};
    if(v<=1)return {p:1,e:'Very slow, stop-start pushing can let the lens catch; aim for slow and steady.'};
    return {p:2,e:'Slow and steady, slowing further as the optic leaves the tip, with the leading haptic directed into the bag.'}},
   post:function(st){st.res='done';if(st.shoot&&st.dry)st.cracked=true;if(st.wrongCart&&!st.dry&&st.shoot)st.cracked=true;if(st.wrongCart&&(st.dry||st.highPower))st.cracked=true}}}
 function stClose(){return {s:'Close the wings',v:'cart',kind:'choice',t:'The lens sits in the bay. How do you close the wings?',
   o:[{t:'Slowly and evenly, keeping the lens centred in the bay and the haptics inside',p:2,e:'Slow, even closure folds the optic symmetrically and keeps the haptics clear of the seam.',set:{closed:true}},
      {t:'Snap them shut quickly so the lens cannot slip',p:0,e:'Snapping catches haptics or the optic edge in the seam.',set:{closed:true,caught:true}},
      {t:'Close one wing hard, then the other',p:0,e:'Uneven closure rolls the lens to one side and can trap the optic edge.',set:{closed:true,caught:true}}]}}
 function stSide(){return {s:'Side check',v:'side',kind:'choice',t:'Look at the closed cartridge from the side. What now?',pre:function(st){if(st.trap==='caught')st.caught=true;st.view2=''},
   o:[{t:'Nothing caught: seat it in the handpiece',p:function(st){return st.caught?0:2},e:function(st){return st.caught?'Look again: a haptic loop is sticking out of the seam. Injecting now crushes or snaps it.':'Clean closure: nothing outside the seam.'},
       after:function(st){if(st.caught)st.crushed=true}},
      {t:'Something is caught: re-open slowly, re-seat it and close again',p:function(st){return st.caught?2:1},e:function(st){return st.caught?'Right: the haptic was trapped in the seam. Re-open, tuck it in and close slowly.':'Nothing was caught. Re-opening when unsure is safer than injecting, but every extra handling risks damage.'},
       after:function(st){if(st.caught){st.caught=false;st.view2='fixed'}}},
      {t:'Push the plunger hard: it will free anything caught',p:0,e:'Force crushes a caught haptic and can crack the cartridge.',after:function(st){if(st.caught)st.crushed=true}}]}}
 function stPlunger(){return {s:'Plunger check',v:'plunger',kind:'choice',t:'The cartridge is in the handpiece and you advance the plunger until it meets the lens. Look at the cut-away.',
   pre:function(st){st.override=st.trap==='override'||!!st.dry},
   o:[{t:'Plunger squarely behind the optic: advance until the lens is just inside the tip, then stop',p:function(st){return st.override?0:2},e:function(st){return st.override?'Look again: the plunger tip has ridden up over the optic. Pushing on tears or scars the optic.':'Plunger behind the optic edge; the lens waits just inside the tip.'},after:function(st){if(st.override)st.scratch=true}},
      {t:'Plunger riding over the optic: back it off, re-advance, or reload with fresh OVD',p:function(st){return st.override?2:0},e:function(st){return st.override?'Right: an overriding plunger damages the optic. Withdraw and re-advance; if it rides over again, reload a fresh lens with more OVD.':'The plunger was in the right place; there was nothing to correct.'},after:function(st){st.override=false}},
      {t:'Advance it to the very tip now, so the lens is ready',p:0,set:{early:true},e:'Pushing the lens to the end of the tip outside the eye can expel it or let it start unfolding in the air.'}]}}
 function stPlace(three){return {s:'Place in the bay',v:'cart',kind:'choice',t:three?'Three-piece lens: how does it sit in the cartridge?':'Single-piece lens: how does it sit in the cartridge?',pre:function(st){st.lens=true;st.closed=false},
   o:three?[{t:'Optic centred in the bay, leading haptic into the tube, trailing haptic outside behind the optic (or on the peg), as the cartridge diagram shows',p:2,e:'Three-piece haptics are thin and springy; the trailing haptic usually stays out and is placed in the bag with forceps or a dialler after injection.',set:{trail:'out'}},
     {t:'Both haptics folded over the optic like a single-piece lens',p:0,e:'Thin PMMA or PVDF haptics kink when folded over the optic and the plunger can catch them.',set:{crushed:true}},
     {t:'Trailing haptic pointing towards the tip',p:0,e:'Backwards: the trailing haptic would enter first and the lens would come out the wrong way round.',set:{upsideRisk:true}}]
    :[{t:'Optic centred in the bay, leading haptic towards the tip, trailing haptic folded over the optic as the diagram shows',p:2,e:'Single-piece haptics fold over the optic so the plunger pushes on the optic edge, not the haptic.',set:{trail:'fold'}},
     {t:'Trailing haptic left lying free behind the optic',p:0,e:'A loose trailing haptic of a single-piece lens is caught by the plunger and crushed or torn.',set:{trail:'out',crushed:true}},
     {t:'Leading haptic pointing back towards the plunger',p:0,e:'The lens would be delivered back to front; follow the diagram on the cartridge.',set:{trail:'fold'}}]}}
 M.iol=function(root){css();
  var common=function(three,wrongCart){return function(st){return [
   pickBox(three?'one box is a single-piece lens, and the third has the wrong power.':'one box is the wrong power and the other is expired.'),
   {s:'Choose the cartridge',v:'cart',kind:'choice',t:'Which cartridge and injector do you use?',pre:function(st){st.closed=false;st.lens=false},
    o:[{t:wrongCart?'The larger cartridge that the lens insert lists for this power':'The cartridge and injector the lens insert lists for this model and power',p:2,e:wrongCart?'High-power lenses are thicker: a smaller tip cracks or the lens jams. The insert is the authority, not habit.':'Lens, cartridge and injector are a qualified system: the insert lists which cartridge suits which lens and power range.'},
     {t:'The smallest-tip cartridge on the shelf, for the smallest wound',p:0,e:'A tip too small for the lens cracks or splits, or the lens is damaged on the way through.',set:{wrongCart:true}},
     {t:'Any cartridge that clicks into the handpiece',p:0,e:'Fitting the handpiece does not make it right for the lens.',set:{wrongCart:true}}]},
   stOVD(),stAmount(),stGrasp(),stFlip(),stPlace(three),stClose(),stSide(),stPlunger(),stTime(),stBevel(),stInject()]}};
  var C=[
   {t:'Single-piece acrylic, manual cartridge',h:'Uneventful phaco, intact capsule. Plan: single-piece hydrophobic acrylic IOL, +21.5 D, in the bag.',init:function(st){st.plan='single-piece acrylic +21.5 D';st.trap=rnd(['none','caught','override']);stBoxes(['Single-piece acrylic','+21.5 D','In date','Seal intact'],[['Single-piece acrylic','+12.5 D','In date','Seal intact'],['Single-piece acrylic','+21.5 D','EXPIRED','Seal intact']])(st)},steps:common(false,false)},
   {t:'Three-piece lens for the sulcus',h:'Posterior capsule tear, anterior vitrectomy done, rhexis intact. Plan: three-piece acrylic IOL +20.5 D for the sulcus with optic capture.',init:function(st){st.three=true;st.plan='three-piece +20.5 D';st.trap=rnd(['none','caught']);stBoxes(['Three-piece acrylic','+20.5 D','In date','Seal intact'],[['Single-piece acrylic','+20.5 D','In date','Seal intact'],['Three-piece acrylic','+25.5 D','In date','Seal intact']])(st)},steps:common(true,false)},
   {t:'High-power lens (+30 D) in a short eye',h:'Short eye, axial length 20.6 mm. Plan: single-piece acrylic +30.0 D in the bag.',init:function(st){st.highPower=true;st.plan='single-piece acrylic +30.0 D';st.trap=rnd(['none','override']);stBoxes(['Single-piece acrylic','+30.0 D','In date','Seal intact'],[['Single-piece acrylic','+13.0 D','In date','Seal intact'],['Single-piece acrylic','+30.0 D','In date','SEAL OPENED']])(st)},steps:common(false,true)},
   {t:'Preloaded injector',h:'Uneventful phaco. Plan: a preloaded single-piece acrylic IOL, +22.0 D. The lens comes already inside the injector.',
    init:function(st){st.plan='preloaded single-piece +22.0 D';st.stopper=true;st.adv=0;st.trap=rnd(['none','window']);stBoxes(['Preloaded injector','+22.0 D','In date','Seal intact'],[['Preloaded injector','+12.0 D','In date','Seal intact'],['Preloaded injector','+22.0 D','EXPIRED','Seal intact']])(st)},
    steps:function(st){return [pickBox('one box is the wrong power and the other is expired.'),
     {s:'OVD through the port',v:'pre',kind:'choice',t:'The preloaded injector is out of its tray. First step?',
      o:[{t:'Fill OVD through the port until it reaches the tip, as the instructions say',p:2,e:'The port lubricates the lens chamber and nozzle; the instructions say which OVD and how much.',set:{fluid:'ovd'}},
       {t:'Take the lens out and load it into a cartridge you prefer',p:0,e:'A preloaded lens is not meant to be unloaded; doing so loses the advantages (less handling, sterility) and may damage it.'},
       {t:'Skip the OVD: preloaded lenses are already lubricated',p:0,e:'Most preloaded systems need OVD through the port before advancing.',set:{dry:true}}]},
     {s:'Shipping stop',v:'pre',kind:'choice',t:'There is an orange part across the body of the injector. What is it for?',
      o:[{t:'A shipping stop that holds the lens: remove it only when you are ready, as the instructions say',p:2,e:'It stops the plunger moving in transit. Remove it at the step the instructions give, not earlier.',set:{stopper:false}},
       {t:'A grip: leave it on and push harder',p:0,e:'Pushing against the stop damages the lens or the plunger.'},
       {t:'A spare part: throw away the injector',p:0,e:'It is a normal part of the device.',set:{stopper:false}}]},
     {s:'Advance to fold',v:'pre',kind:'slider',t:'Advance the plunger to fold the lens and move it forward. Where do you stop?',lab:'Plunger travel',min:0,max:120,step:5,val:0,go:'Stop here',
      fmt:function(v){return v<35?'not yet folded':v<=75?'folded, waiting near the nozzle':v<=100?'at the end of the nozzle':'past the tip'},live:function(st,v){st.adv=v},
      grade:function(v){if(v<35)return {p:0,e:'Not advanced enough: the lens is not folded and the haptic is not tucked. Advance to the point the instructions mark.'};if(v<=75)return {p:2,e:'Folded and waiting near the nozzle, ready for the eye.'};
       if(v<=100)return {p:1,e:'A little far: the lens should not reach the very end of the nozzle outside the eye.'};return {p:0,e:'Too far: the lens has come out of the tip in the air. It is no longer sterile-safe to use; open a new lens.',set:{lost:true}}}},
     {s:'Check the window',v:'pre',kind:'choice',t:function(st){return st.trap==='window'?'Through the window, the lens looks tilted and one haptic is not tucked behind the optic.':'Through the window, the folded lens sits straight with the haptic tucked.'},
      o:[{t:'It looks right: go to the eye',p:function(st){return st.trap==='window'?0:2},e:function(st){return st.trap==='window'?'A tilted lens with an untucked haptic in a preloaded device can jam or crush the haptic. Do not use it: open a new device and report the fault.':'Straight and tucked: ready to inject.'},after:function(st){if(st.trap==='window')st.crushed=true}},
       {t:'Something is wrong: do not inject; open a new device and keep this one for the company',p:function(st){return st.trap==='window'?2:0},e:function(st){return st.trap==='window'?'Right: a preloaded device that looks wrong is not fixed at the table. Keep it and report it.':'Nothing was wrong; a good lens has been wasted.'}}]},
     stTime(),stBevel(),stInject()]}}];
  var Q=[
   {q:'While injecting, you feel firm resistance and the plunger will not move.',o:['Stop; take the injector out; check for a dry or wrong cartridge or a jammed lens; reload a new lens if needed','Push harder in one firm movement','Rotate the injector while pushing','Enlarge the wound and keep pushing'],a:0,e:'Forcing a jammed lens cracks the cartridge, tears the optic or makes the lens shoot into the eye. Most jams come from too little OVD, the wrong cartridge or a caught haptic.'},
   {q:'The lens unfolds in the bag and the haptics form an S.',o:['It is upside down: rotate or flip it carefully in the OVD-filled bag, or explant and reload','Leave it: the power is the same','Push it into the sulcus','Add a second lens'],a:0,e:'Upside down, angulated haptics push the optic forward, causing a myopic shift and sometimes iris chafe. Fill the bag and chamber with OVD before any manoeuvre.'},
   {q:'The cartridge tip splits as the optic comes out.',o:['Stop, withdraw, check the lens and the wound for fragments; reload with the right cartridge and enough OVD','Carry on: the lens is already in','Inject faster to finish','Cut the tip off and reuse it'],a:0,e:'Look for plastic fragments in the chamber. Cracks come from too small a cartridge for the power, too little OVD, a cold lens or fast injection.'},
   {q:'After injection, the trailing haptic of a single-piece lens is bent and kinked.',o:['If it will not sit in the bag or the lens decentres, exchange it; prevent it by folding the trailing haptic over the optic and checking from the side before injecting','It always straightens by itself','Cut the haptic off','Suture the haptic to the iris'],a:0,e:'Crushed trailing haptics come from the plunger or the wings catching them. The side check before injecting prevents most.'},
   {q:'The leading haptic goes above the anterior capsule instead of into the bag.',o:['Stop advancing, refill the bag with OVD, and direct the haptic under the rhexis edge (or dial it in after the optic is in)','Keep injecting fast','Leave it in the sulcus without thinking about the lens type','Remove the lens immediately'],a:0,e:'Bevel down and tip just inside the wound direct the leading haptic down into the bag. A single-piece acrylic must not stay in the sulcus.'},
   {q:'Shortly after injection, a clear membrane is seen hanging at the inner lip of the wound.',o:['Descemet membrane detachment from the cartridge tip: recognise early, avoid further entry trauma, and tamponade with air if it does not settle','OVD strand: ignore it','Iris prolapse','Normal fibrin'],a:0,e:'A tip entered bevel up or under Descemet strips it. Keep the bevel in the plane of the tunnel.'},
   {q:'A three-piece lens comes out with its optic marked by the plunger.',o:['The plunger rode over the optic: check plunger position after advancing; withdraw and re-advance if it overrides','Normal with three-piece lenses','Caused by too much OVD','Caused by the microscope light'],a:0,e:'Look at the cut-away (or through a clear cartridge) after the first advance. An overriding plunger damages the optic.'},
   {q:'The preloaded injector has been advanced too far and the lens pops out onto the drape.',o:['Do not use it; open a new lens and report it','Rinse it in BSS and reload','Put it back with forceps','Inject it anyway'],a:0,e:'A lens that has touched the drape is not used. Advance preloaded systems only to the point the instructions mark.'}];
  var w=el('div',{'class':'ss'});root.appendChild(w);
  tabs(w,[['Load and deliver',function(p){bench(p,{cases:C,draw:iolDraw,outcome:function(st){var o=[];
     if(st.wrongLens)o.push(['no','The wrong lens box was opened: wrong power, out of date or not sealed. Check model, power, expiry and seal aloud before opening.']);
     if(st.lost)o.push(['no','The lens was lost before it reached the eye: a new lens had to be opened.']);
     if(st.cracked)o.push(['no','The cartridge tip cracked: wrong cartridge or too little OVD, with too much force.']);
     if(st.crushed)o.push(['no','A haptic was crushed or kinked: check how the trailing haptic sits and look from the side before injecting.']);
     if(st.upside)o.push(['no','The lens unfolded upside down (S shape): it must be flipped or exchanged.']);
     if(st.scratch)o.push(['warn','The optic was marked by forceps or the plunger.']);
     if(st.dm)o.push(['warn','Descemet membrane was stripped at the wound by a bevel-up tip.']);
     if(st.shoot)o.push(['warn','The lens came out too fast: risk to the capsule and endothelium.']);
     if(st.stiff)o.push(['warn','The lens sat folded too long and opened slowly.']);
     if(st.early)o.push(['warn','The lens was pushed to the end of the tip outside the eye and began to open.']);
     if(!o.length)o.push(['ok','The lens is in the bag, the right way up, undamaged, with a clean wound.']);return o}})}],
   ['Fix the problem',function(p){quiz(p,Q,'IOL loading problems')}]])};
