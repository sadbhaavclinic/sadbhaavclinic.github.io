 /* ---------- ICL (posterior chamber phakic lens) loading and delivery ---------- */
 /* plate lens seen from above, long axis horizontal, leading end on the right (towards the cartridge tip).
    Right way up (convex/vault up): marks on the leading RIGHT footplate (lower right on screen) and trailing LEFT footplate (upper left). */
 function iclShape(x,cx,cy,s,flip,o){o=o||{};var L=130*s,Wd=36*s,R=30*s;x.save();x.translate(cx,cy);if(o.rot)x.rotate(o.rot*Math.PI/180);
  x.fillStyle='rgba(235,215,170,.35)';x.strokeStyle='#e8d6a8';x.lineWidth=2;
  x.beginPath();x.moveTo(-L,-Wd+8*s);x.quadraticCurveTo(-L,-Wd,-L+12*s,-Wd);x.lineTo(-R-10*s,-Wd+4*s);x.quadraticCurveTo(0,-R-8*s,R+10*s,-Wd+4*s);x.lineTo(L-12*s,-Wd);x.quadraticCurveTo(L,-Wd,L,-Wd+8*s);
  x.lineTo(L,Wd-8*s);x.quadraticCurveTo(L,Wd,L-12*s,Wd);x.lineTo(R+10*s,Wd-4*s);x.quadraticCurveTo(0,R+8*s,-R-10*s,Wd-4*s);x.lineTo(-L+12*s,Wd);x.quadraticCurveTo(-L,Wd,-L,Wd-8*s);x.closePath();x.fill();x.stroke();
  x.strokeStyle='#e8d6a8';x.lineWidth=1.5;x.beginPath();x.moveTo(L-22*s,-Wd+2);x.lineTo(L-22*s,-6*s);x.moveTo(L-22*s,6*s);x.lineTo(L-22*s,Wd-2);x.moveTo(-L+22*s,-Wd+2);x.lineTo(-L+22*s,-6*s);x.moveTo(-L+22*s,6*s);x.lineTo(-L+22*s,Wd-2);x.stroke();
  x.fillStyle='rgba(200,235,255,.25)';x.strokeStyle='#d9ecff';x.lineWidth=2;x.beginPath();x.arc(0,0,R,0,7);x.fill();x.stroke();
  x.fillStyle='#0c0f14';x.beginPath();x.arc(0,0,2.2*s+0.8,0,7);x.fill();
  x.fillStyle='#ffcf5a';var my=flip?-1:1;x.beginPath();x.arc(L-11*s,my*(Wd-10*s),3.2*s+1,0,7);x.fill();x.beginPath();x.arc(-L+11*s,-my*(Wd-10*s),3.2*s+1,0,7);x.fill();
  x.fillStyle='#ffcf5a';x.fillRect(R+16*s,-2,6*s,4);x.fillRect(-R-22*s,-2,6*s,4);
  x.restore()}
 function iclDraw(cv,st){var x=cv.x,v=st.view;
  if(v==='boxes'){boxesView(x,st);return}
  if(v==='prep'){lab(x,'Preparation tray',14,22);x.fillStyle='rgba(120,180,255,.25)';rr(x,40,190,170,90,10);x.fill();x.strokeStyle='#9fb3c8';x.lineWidth=2;rr(x,40,190,170,90,10);x.stroke();lab(x,'BSS cup',125,300,'#9fb3c8',12,'center');
   x.save();x.translate(70,120);x.rotate(0.55);x.fillStyle='#cfd8e3';x.fillRect(0,-9,150,18);x.fillStyle=st.soaked?'#7fb3e8':'#f3efe6';x.fillRect(150,-7,22,14);x.restore();
   lab(x,st.soaked?'foam tip soaking, submerged':'foam tip (dry)',150,110,'#c9d4e0',12,'center');
   x.fillStyle='#aebccc';rr(x,250,130,130,60,8);x.fill();x.beginPath();x.moveTo(380,152);x.lineTo(450,157);x.lineTo(455,161);x.lineTo(450,165);x.lineTo(380,170);x.closePath();x.fill();lab(x,'cartridge in its tray',350,215,'#c9d4e0',12,'center');
   if(st.cfill){x.fillStyle=st.cfill==='dry'?'rgba(0,0,0,0)':'rgba(170,215,255,.35)';x.fillRect(255,138,120,44);x.fillRect(380,155,70,8);if(st.cfill==='bss+ovd'){x.fillStyle='rgba(120,220,255,.5)';x.fillRect(300,148,80,24);lab(x,'OVD trail',320,128,'#9fe3ff',11,'center')}}
   return}
  if(v==='lens'){lab(x,'The lens held over the cartridge, seen from above. The cartridge tip is to the right.',14,22);iclShape(x,240,165,1.25,st.flip);
   lab(x,'leading end →',420,120,'#9fb3c8',12,'center');lab(x,'trailing end',60,120,'#9fb3c8',12,'center');lab(x,'yellow dots: orientation marks',240,290,'#ffcf5a',12,'center');return}
  if(v==='chamber'||v==='pull'||v==='check'||v==='plunger'){lab(x,{chamber:'Loading bay of the cartridge, top view',pull:'Pulling the lens into the barrel',check:'Loaded lens in the barrel, under the microscope',plunger:'Cut-away: foam-tipped plunger meets the lens'}[v],14,22);
   x.fillStyle='#aebccc';rr(x,40,120,250,90,10);x.fill();x.beginPath();x.moveTo(290,148);x.lineTo(430,156);x.lineTo(455,160);x.lineTo(430,172);x.lineTo(290,182);x.closePath();x.fill();
   x.strokeStyle='#6f7e90';x.lineWidth=3;x.beginPath();x.moveTo(50,132);x.lineTo(285,132);x.moveTo(50,198);x.lineTo(285,198);x.stroke();if(v==='chamber')lab(x,'side rails',165,226,'#9fb3c8',12,'center');
   x.fillStyle='rgba(170,215,255,.3)';x.fillRect(44,126,242,78);
   if(v==='chamber'){x.save();x.beginPath();rr(x,40,110,250,110,10);x.clip();iclShape(x,165,165+(st.railBad?-10:0),0.82,st.flip,{rot:st.railBad?-3:0});x.restore();
    if(st.railBad){x.strokeStyle='#e8d6a8';x.lineWidth=2;x.beginPath();x.moveTo(70,127);x.lineTo(260,124);x.stroke()}return}
   if(v==='pull'){x.save();x.beginPath();x.rect(40,110,420,110);x.clip();iclShape(x,200,165,0.7,st.flip);x.restore();x.strokeStyle='#d8dde4';x.lineWidth=3;x.beginPath();x.moveTo(470,158);x.lineTo(285,163);x.moveTo(470,172);x.lineTo(285,167);x.stroke();lab(x,'loading forceps through the barrel',380,250,'#c9d4e0',12,'center');return}
   /* check / plunger: rolled lens in the barrel */
   x.fillStyle='rgba(235,215,170,.45)';rr(x,300,152,110,16,7);x.fill();
   if(v==='check'){var tw=st.twist;x.fillStyle='#ffcf5a';x.fillRect(330,tw?166:156,6,3);x.fillRect(380,tw?150:156,6,3);x.strokeStyle='rgba(255,207,90,.5)';x.setLineDash([3,4]);x.beginPath();x.moveTo(310,157.5);x.lineTo(420,157.5);x.stroke();x.setLineDash([]);
    lab(x,'Centre marks (yellow) should lie on the dashed line, at 12 o’clock',240,250,'#ffcf5a',12,'center');
    if(st.bubble){x.strokeStyle='#fff';x.lineWidth=1.5;[[425,160,4],[438,161,3],[316,160,3]].forEach(function(b){x.beginPath();x.arc(b[0],b[1],b[2],0,7);x.stroke()})}return}
   x.fillStyle='#8f9aa8';var tip=st.override?330:290;x.fillRect(10,156,tip-22,10);x.fillStyle=st.soaked?'#7fb3e8':'#f3efe6';rr(x,tip-24,st.override?147:152,24,st.override?12:18,4);x.fill();lab(x,'foam tip',tip-12,232,'#c9d4e0',12,'center');return}
  /* eye views */
  var cx=230,cy=170;x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,150,0,7);x.fill();x.fillStyle='#6a4a32';x.beginPath();x.arc(cx,cy,118,0,7);x.fill();x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,82,0,7);x.fill();
  lab(x,'Surgeon’s view; dilated pupil; temporal wound on the right',14,22);
  if(st.res!=='done'){x.fillStyle='#cfd8e3';x.fillRect(372,cy-7,110,14)}
  if(st.unfold||st.res==='done'){x.save();x.globalAlpha=st.res==='done'?1:0.9;iclShape(x,cx,cy,0.92,!!(st.res==='done'?st.upside:st.flipping));x.restore();if(st.unfold&&st.res!=='done')lab(x,'the lens unfolding in the chamber',cx,316,'#c9d4e0',12,'center')}
  if(st.res==='done'){if(st.scratch){x.strokeStyle='#ff8a80';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-14,cy-10);x.lineTo(cx+14,cy+8);x.stroke()}
   if(st.upside)lab(x,'Marks on leading left and trailing right: upside down',cx,316,'#ff8a80',13,'center')}}
 M.icl=function(root){css();
  function steps(toric){return function(st){var a=[
   pickBox('check the power and the size (from the sizing calculation) on every box.'),
   {s:'Foam tip',v:'prep',kind:'choice',t:'How do you prepare the injector’s foam tip?',
    o:[{t:'Fit it and soak it in BSS with the tip submerged, so it is fully hydrated',p:2,e:'A dry foam tip grips poorly and can ride over the lens or trap it between plunger and cartridge.',set:{soaked:true}},
     {t:'Use it dry: it grips the lens better',p:0,e:'Under-hydration is a recognised cause of the lens being trapped or overridden.',set:{soaked:false,dryTip:true}},
     {t:'Dip it in OVD',p:1,e:'Follow the instructions: the foam tip is soaked in BSS.',set:{soaked:true}}]},
   {s:'Fill the cartridge',v:'prep',kind:'choice',t:'How is the cartridge filled before the lens goes in?',
    o:[{t:'BSS first, then a little methylcellulose-type OVD (about 0.3 ml) with a trail out of the back of the loading area, as the instructions say',p:2,e:'This is the manufacturer’s method for its cartridge: fluid in the barrel and a lubricating OVD trail for the lens to slide on.',set:{cfill:'bss+ovd'}},
     {t:'BSS only',p:1,e:'Some surgeons load in BSS, but the instructions add a methylcellulose-type OVD to lubricate. Follow the instructions for your system.',set:{cfill:'bss'}},
     {t:'Nothing: the lens is already wet from the vial',p:0,e:'A dry cartridge lets the lens stick, twist or tear.',set:{cfill:'dry',dryCart:true}}]},
   {s:'Lens out of the vial',v:'lens',kind:'choice',t:'How do you take the lens out and handle it?',pre:function(st){st.flip=false},
    o:[{t:'Gently with smooth forceps, by the edge of a footplate, away from the optic; keep it wet and look at it under the microscope',p:2,e:'Collamer is soft and thin. Smooth instruments only, never on the optic, and never let it dry.'},
     {t:'Tip it out of the vial onto the drape',p:0,e:'The lens can stick to the drape, pick up fibres or dry out.',set:{scratch:true}},
     {t:'Hold it across the optic with toothed forceps for a firm grip',p:0,e:'Forceps marks on the optic are permanent; toothed forceps tear Collamer.',set:{scratch:true}}]},
   {s:'Right way up',v:'lens',kind:'flip',t:'Is the lens the right way up (convex, vault side up)? Turn it over if needed.',flipLab:'Turn the lens over',okLab:'Right way up: load it',
    pre:function(st){st.flip=Math.random()<0.5;st.flip0=st.flip},
    grade:function(st){if(!st.flip)return {p:2,e:'Marks on the leading right and trailing left footplates: convex side up.'+(st.flip0?' Good: it started upside down.':'')};
     return {p:0,e:'Upside down: the marks are on the leading left and trailing right. Loaded like this, it unfolds upside down in the eye.',set:{upside:true}}}},
   {s:'Seat in the bay',v:'chamber',kind:'choice',t:'How does the lens sit in the loading bay?',pre:function(st){st.railBad=false},
    o:[{t:'Each long edge tucked into the groove under a side rail, lens convex, centred: start one edge under one rail, then roll the wrist to seat the other',p:2,e:'Both edges under the rails keep the lens rolling evenly and stop it twisting as it enters the barrel.'},
     {t:'One edge under a rail and the other resting on top: it will settle as you pull',p:0,e:'An edge on top of a rail makes the lens roll unevenly and twist in the barrel.',set:{railBad:true,twistRisk:true}},
     {t:'Lens pressed flat into the bay, concave side up, so it folds more easily',p:0,e:'The lens must be convex in the cartridge; concave up means it was turned over.',set:{upside:true}}]},
   {s:'Pull it in',v:'pull',kind:'choice',t:'How do you bring the lens into the barrel?',
    o:[{t:'Closed loading forceps in from the front of the barrel; grasp the leading footplate at its mark; pull slowly while moving the cartridge the other way, watching the marks',p:2,e:'Move the cartridge more than the lens: the lens is drawn in evenly with little pull on it. Stop when the leading edge is near the end of the cartridge.'},
     {t:'Push it in from behind with a sponge, sliding it back and forth to check it moves freely',p:1,e:'A published alternative used by some surgeons. Learn one method well from your trainer and the training course.'},
     {t:'Grasp the optic and pull quickly',p:0,e:'Never on the optic; fast pulling twists or tears the lens.',set:{scratch:true,twistRisk:true}}]},
   {s:'Check the marks',v:'check',kind:'choice',t:'Look down the barrel under the microscope.',pre:function(st){st.twist=!!st.twistRisk||st.trap==='twist';st.bubble=st.trap==='bubble'},
    o:[{t:'Centre marks at 12 o’clock in a straight line down the shaft: go on',p:function(st){return st.twist?0:2},e:function(st){return st.twist?'Look again: the marks are not in line, so the lens is twisted. A twisted lens can come out sideways or upside down.':'Straight and centred.'},after:function(st){if(st.twist)st.flipRisk=true}},
     {t:'Marks out of line: the lens is twisted; put it back in the bay and load again',p:function(st){return st.twist?2:0},e:function(st){return st.twist?'Right: a twisted load is the commonest set-up for a flip. Reload.':'The marks were in line; reloading added handling for no reason.'},after:function(st){st.twist=false;st.twistRisk=false}}]},
   {s:'Air bubbles',v:'check',kind:'choice',t:function(st){return st.bubble?'There are small air bubbles at the tip and in the barrel.':'Any air in the barrel?'},
    o:[{t:'Backfill BSS into the cartridge tip with a cannula to push the air out',p:function(st){return st.bubble?2:1},e:function(st){return st.bubble?'Right: air in the chamber blurs your view and can push the lens about.':'There was no air; harmless but not needed.'},after:function(st){st.bubble=false}},
     {t:'No air: go on',p:function(st){return st.bubble?0:2},e:function(st){return st.bubble?'Air goes into the eye with the lens and spoils the view of the footplates.':'No air: go on.'}}]},
   {s:'Foam tip to the lens',v:'plunger',kind:'choice',t:'The cartridge is snapped into the injector. Advance the plunger. What do you see and do?',pre:function(st){st.override=!!st.dryTip||st.trap==='override'},
    o:[{t:'Advance until the foam tip meets the lens, back off slightly, advance again; the lens waits about 2 mm from the end',p:function(st){return st.override?0:2},e:function(st){return st.override?'Look again: the foam tip has ridden over the lens. Pushing on would crush it.':'Backing off and re-advancing prevents the plunger riding over the lens.'},after:function(st){if(st.override)st.scratch=true}},
     {t:'The foam tip is riding over the lens: withdraw and re-advance; if it happens again, reload with a fresh, soaked tip',p:function(st){return st.override?2:0},e:function(st){return st.override?'Right: an overriding tip traps and damages the lens.':'The tip was in the right place; nothing to correct.'},after:function(st){st.override=false}},
     {t:'Push the lens to the very end of the tip so it is ready',p:0,e:'A lens pushed to the end outside the eye can start to open or drop out.'}]},
   {s:'Timing',v:'check',kind:'slider',t:'How long can the loaded lens wait before injection?',lab:'Wait',min:0,max:8,step:1,val:4,go:'Inject after this wait',fmt:function(v){return v===0?'straight away':v+' min'},pre:function(st){st.twist=false;st.bubble=false},
    grade:function(v){if(v<=2)return {p:2,e:'Load just before injection, keep the tip down in BSS, and inject within 1–2 minutes.'};if(v<=3)return {p:1,e:'Slightly long: the instructions allow only 1–2 minutes folded.'};return {p:0,e:'Too long folded: the lens may not unfold, and OVD loses its slipperiness in air.',set:{stiff:true}}}}];
   if(toric)a.splice(5,0,{s:'Toric: orientation diagram',v:'lens',kind:'choice',t:'Toric ICL. What else do you check before loading?',pre:function(st){st.flip=false},
    o:[{t:'The patient’s implantation orientation diagram: which way and how many degrees to rotate the lens from horizontal after it is in, and the axis marks on the eye',p:2,e:'The toric lens is loaded like any ICL, but the diagram tells you the final rotation (within the range the manufacturer allows) and must match this eye and this lens serial number.'},
     {t:'Nothing: toric lenses always sit horizontal',p:0,e:'Many toric ICLs are rotated from horizontal according to the diagram.',set:{axisMiss:true}},
     {t:'Load it rotated in the cartridge so it comes out on axis',p:0,e:'It is loaded straight; rotation is done in the eye, gently, with the footplates under the iris.',set:{twistRisk:true}}]});
   a.push({s:'Enter and inject',v:'inject',kind:'choice',t:'Chamber filled with cohesive OVD; pupil dilated. How do you inject?',pre:function(st){st.res='';st.unfold=false},
    o:[{t:'Tip through the wound, inject slowly, rotating the injector to keep the centre marks up so the leading footplates unfold in the chamber',p:2,e:'Slow injection with the marks up lets the lens open the right way in front of the iris.',after:function(st){st.unfold=true}},
     {t:'Inject quickly in one push so the lens goes straight behind the iris',p:0,e:'Fast injection is the usual cause of an upside-down ICL; the lens should open in the chamber first.',set:{flipRisk:true},after:function(st){st.unfold=true}},
     {t:'Turn the injector on its side for a better view',p:0,e:'With the marks sideways, the footplates open sideways and the lens can turn over.',set:{flipRisk:true},after:function(st){st.unfold=true}}]});
   a.push({s:'Watch it open',v:'inject',kind:'choice',pre:function(st){st.unfold=true;st.flipping=!!st.upside||!!st.flipRisk&&Math.random()<0.8},
    t:function(st){return st.flipping?'As the lens opens, the leading mark is on the LEFT footplate and the trailing mark on the right.':'As the lens opens, the leading mark is on the right footplate and the trailing mark on the left.'},
    o:[{t:'It is opening the right way: let it unfold in the chamber, then tuck the footplates under the iris one by one with a non-touch manipulator',p:function(st){return st.flipping?0:2},e:function(st){return st.flipping?'Look at the marks: leading left means it is upside down. Never put an upside-down ICL behind the iris.':'Marks leading right and trailing left: convex up. Tuck the footplates without touching the optic or the natural lens.'},after:function(st){st.res='done';if(st.flipping)st.upside=true}},
     {t:'It is upside down: stop; do not tuck it; turn it carefully in an OVD-filled chamber if you are trained to, or take it out and replace it',p:function(st){return st.flipping?2:0},e:function(st){return st.flipping?'Right: an upside-down lens must be turned or removed before it goes behind the iris; turning risks the endothelium and the natural lens, so many surgeons explant and reload.':'It was opening the right way; there was nothing to correct.'},after:function(st){st.res='done';st.upside=false}},
     {t:'Push the plunger faster to get it in before it turns',p:0,e:'Speed makes flipping more likely and risks the endothelium.',after:function(st){st.res='done';if(st.flipping)st.upside=true}}]});
   return a}}
  var C=[
   {t:'EVO ICL (spherical)',h:'Age 26, stable −9.00 D, ACD 3.2 mm, endothelium healthy. Plan: spherical ICL with a central port, size 12.6 mm (from the sizing calculation). Temporal 3 mm wound.',
    init:function(st){st.plan='ICL −9.00 D, 12.6 mm';st.trap=rnd(['none','twist','bubble','override']);stBoxes(['ICL spherical','−9.00 D','12.6 mm','In date'],[['ICL spherical','−9.00 D','13.2 mm','In date'],['ICL spherical','−6.50 D','12.6 mm','In date']])(st)},steps:steps(false)},
   {t:'Toric ICL',h:'Age 29, −7.50 / −2.50 × 10°, ACD 3.1 mm. Plan: toric ICL, size 12.6 mm, with an implantation orientation diagram for this eye.',
    init:function(st){st.plan='toric ICL, 12.6 mm';st.trap=rnd(['none','twist','bubble']);stBoxes(['ICL toric','12.6 mm','Diagram matches','In date'],[['ICL toric','12.1 mm','Diagram matches','In date'],['ICL toric','12.6 mm','OTHER PATIENT','In date']])(st)},steps:steps(true)}];
  var Q=[
   {q:'The ICL opens in the chamber with marks on the leading left and trailing right footplates.',o:['It is upside down: do not tuck it; turn it in an OVD-filled chamber if trained, or remove and replace it','Tuck it: it will right itself','Rotate it 90°','Leave it in front of the iris'],a:0,e:'An upside-down ICL vaults abnormally and touches the natural lens. Prevent it with careful orientation, straight loading and slow injection.'},
   {q:'Under the microscope, the centre marks in the loaded barrel lie diagonally across the shaft.',o:['The lens is twisted: return it to the bay and reload','Proceed: it straightens in the eye','Rotate the injector 90° while injecting','Add more OVD and inject'],a:0,e:'Marks at 12 o’clock in a straight line show an even load. A twisted lens can come out sideways or flip.'},
   {q:'The foam tip slides over the lens when you first advance the plunger.',o:['Withdraw and re-advance; if it rides over again, reload with a fresh, fully soaked foam tip','Push harder','Inject anyway','Use a dry foam tip next time'],a:0,e:'Soak the foam tip; advance to contact, back off slightly and advance again.'},
   {q:'Six hours after an uneventful ICL, the pressure is 40 mmHg with a deep chamber and a central-port lens.',o:['Retained viscoelastic: release aqueous from the side port and give pressure-lowering treatment; wash out OVD fully next time','Pupil block: urgent iridotomy','Steroid response','Malignant glaucoma'],a:0,e:'Remove all OVD, including behind the lens. Pupil block is rare with a central port.'},
   {q:'The lens was loaded 6 minutes ago while the team set up the microscope.',o:['Unload and check it; reload just before injection, as the instructions allow only 1–2 minutes folded','Inject it now quickly','Warm the injector in your hand','Add OVD to the tip and wait'],a:0,e:'Load at the last moment, when the eye is ready.'},
   {q:'While loading, you notice a small nick at the edge of one footplate.',o:['Do not implant it: open a new lens of the same model, power and size','Implant it: the footplate is outside the optic','Trim the nick','Implant it upside down'],a:0,e:'Damaged lenses are not implanted. Order a backup lens for each case if you can.'},
   {q:'The box shows size 13.2 mm, but the plan from the sizing calculation says 12.6 mm.',o:['Stop and use the planned size; check the plan and the calculation against the eye before going on','Use it: a bigger lens is safer','Use it and plan to rotate it vertically','Use it if the power is right'],a:0,e:'Oversizing gives a high vault, angle crowding and pressure rise; undersizing gives low vault and cataract risk.'}];
  var w=el('div',{'class':'ss'});root.appendChild(w);
  tabs(w,[['Load and deliver',function(p){bench(p,{cases:C,draw:iclDraw,outcome:function(st){var o=[];
     if(st.wrongLens)o.push(['no','The wrong lens box was opened: check power, size and (for toric lenses) the diagram for this patient before opening.']);
     if(st.upside)o.push(['no','The lens ended up upside down: it must be turned or removed before it goes behind the iris.']);
     if(st.scratch)o.push(['no','The lens was damaged by forceps or the plunger.']);
     if(st.axisMiss)o.push(['warn','The toric orientation diagram was not checked: the lens may end up off axis.']);
     if(st.stiff)o.push(['warn','The lens sat folded too long and may open slowly or unevenly.']);
     if(st.dryCart)o.push(['warn','The cartridge was dry: the lens can stick and tear.']);
     if(!o.length)o.push(['ok','The ICL opened the right way up and is ready to tuck behind the iris, undamaged.']);return o}})}],
   ['Fix the problem',function(p){quiz(p,Q,'ICL loading problems')}]])};
