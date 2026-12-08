 /* ---------- Goldmann three-mirror lens examination (original drawings) ---------- */
 M.threemirror=function(root){css();
  /* World: an upright map of the right fundus as if seen straight on. 1 unit = ora serrata; the equator is at 0.62.
     Clock positions as the examiner sees them (12 up, 3 to the right; for the right eye 3 o'clock is nasal, 9 temporal).
     The angle is drawn as a ring outside the fundus (iris inner, cornea outer) so one mirror rule serves both.
     Mirror rule: a mirror shows the part of the eye opposite it; the image is flipped along the mirror's radial line
     (top to bottom in the 12 and 6 o'clock mirrors, side to side in the 3 and 9 o'clock mirrors), not along the clock. */
  var LV=600,TS=1400,TR=1.45,S=TS/(2*TR),TC=TS/2;
  var MIR=[
   {k:'73',n:'73° mirror',d:0,rc:0.47,r1:0.28,r2:0.66,hw:24,Z:276,R:196,hr:52,wi:120,wo:176,col:'#1e88e5',shows:'posterior to the equator (mid-periphery)'},
   {k:'67',n:'67° mirror',d:120,rc:0.84,r1:0.6,r2:1.08,hw:20,Z:198,R:198,hr:48,wi:116,wo:152,col:'#2e9d57',shows:'from the equator to the ora serrata'},
   {k:'59',n:'59° mirror',d:240,rc:1.27,r1:1.15,r2:1.4,hw:18,Z:440,R:204,hr:38,wi:96,wo:120,col:'#8e44ad',shows:'the angle (and the extreme periphery with indentation)'}];
  var CEN={n:'central lens',Z:380,R:96};
  function rad(a){return a*Math.PI/180}
  function pol(clock,r){var a=rad(clock*30);return {x:r*Math.sin(a),y:-r*Math.cos(a)}}
  function clk(deg){deg=((deg%360)+360)%360;var h=Math.round(deg/15)/2;h=h%12;if(h===0)h=12;var i=Math.floor(h);return h===i?i+' o’clock':(i===0?12:i)+':30'}
  function adiff(a,b){var d=((a-b)%360+540)%360-180;return Math.abs(d)}
  function rng(seed){var s=seed||1;return function(){s=(s*9301+49297)%233280;return s/233280}}
  /* ---------- cases ---------- */
  function A(o){var d={rec:null,pas:null,nva:null,fb:null,closed:false,pig:1};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Free practice: a normal right eye',h:'Rotate the lens and watch what each mirror shows. Find the yellow long posterior ciliary nerve at 9 o’clock, a vortex vein ampulla near the equator, the scalloped ora serrata and the trabecular meshwork.',les:[],ang:A({}),finds:[],steps:[]},
  {t:'Flashes and floaters for two days',h:'Woman, 58, myope (−3.00 D). New flashes and a shower of floaters in the right eye; vision 6/6. The central lens shows a Weiss ring. Search the periphery.',
   les:[['tear',10.5,0.8],['weiss']],ang:A({}),
   finds:[{c:10.5,r:0.8,m:'67',p:'Find the retinal break.'}],
   steps:[{q:'What have you found?',o:['A horseshoe (flap) tear with a small cuff of subretinal fluid, from an acute posterior vitreous detachment','Lattice degeneration','An operculated hole with no traction','A retinal dialysis'],a:0,e:'A U-shaped tear whose flap is pulled forward by the vitreous. Its apex points to the posterior pole and the base of the flap is towards the ora.'},
    {q:'Where did you put the mirror to see it?',o:['The 67° mirror at 4:30: a mirror shows the retina opposite it','The 67° mirror at 10:30, over the tear','The central lens','The 59° mirror at 10:30'],a:0,e:'The tear is at 10:30 and anterior to the equator, so the 67° mirror is placed at the opposite position, 4:30.'},
    {q:'Management?',o:['Laser retinopexy (barrage) around the tear within 24 to 72 hours, and warn about a curtain or shadow','Review in 6 months','Vitrectomy today','No treatment because vision is 6/6'],a:0,e:'Symptomatic horseshoe tears progress to detachment in up to half of eyes; barrage laser or cryotherapy seals them. A superotemporal tear threatens the macula early.'}]},
  {t:'Routine check in a high myope',h:'Man, 30, myope (−6.50 D), no symptoms. Dilated check before contact-lens fitting.',
   les:[['lattice',7.5,0.64]],ang:A({}),
   finds:[{c:7.5,r:0.64,m:'73|67',p:'Find the peripheral degeneration.'}],
   steps:[{q:'What is it?',o:['Lattice degeneration with small atrophic round holes','A horseshoe tear','Retinoschisis','Cobblestone (paving-stone) degeneration'],a:0,e:'A circumferential band of white criss-cross lines with pigment, near the equator, with two small round holes inside it.'},
    {q:'Which mirror(s) show the equator?',o:['The 73° mirror (up to the equator) and the 67° mirror (from the equator forwards) overlap there','Only the central lens','Only the 59° mirror','None: the equator needs indentation'],a:0,e:'Lesions at the equator appear at the outer edge of the 73° mirror view and the inner edge of the 67° view.'},
    {q:'Management?',o:['No laser for asymptomatic lattice with atrophic holes; explain the symptoms of a tear or detachment and review','Prophylactic 360° laser','Vitrectomy','Stop contact lens wear'],a:0,e:'Atrophic holes in lattice rarely cause detachment without symptoms; treatment is usually reserved for symptomatic tears or special risk (fellow eye detachment, Stickler syndrome).'}]},
  {t:'Hit in the eye by a cricket ball',h:'Man, 22, blunt injury to the right eye 3 weeks ago. Vision 6/9, pressure 28 mmHg. Examine the periphery and the angle.',
   les:[['dialysis',7.5,0.98]],ang:A({rec:[5,8.5]}),
   finds:[{c:7.5,r:0.98,m:'67',p:'Find the retinal injury.'},{c:6.5,r:1.22,m:'59',p:'Now find the angle injury.'}],
   steps:[{q:'What is the retinal lesion?',o:['A retinal dialysis: a disinsertion of the retina at the ora serrata, typically inferotemporal after blunt trauma','A giant retinal tear (more than 3 clock hours)','Lattice','Commotio retinae'],a:0,e:'Dialysis is the classic traumatic break; it is at the ora, so it is seen at the very outer edge of the 67° view.'},
    {q:'What does the angle show?',o:['Angle recession: an abnormally wide ciliary body band over several clock hours','Neovascularisation of the angle','Peripheral anterior synechiae','A normal angle'],a:0,e:'Torn ciliary muscle makes the ciliary body band wider and the iris root sit further back. Compare the same sector with the other eye.'},
    {q:'What does angle recession mean for the future?',o:['A lifelong risk of glaucoma, higher with more than 180° of recession: check the pressure every year','Nothing: it heals in weeks','It needs urgent surgery','It means the lens will dislocate'],a:0,e:'Recession glaucoma can appear years later, so the patient needs yearly pressure checks for life.'}]},
  {t:'Floaters in a young adult',h:'Woman, 24. Floaters and blurred vision in both eyes for months, little pain or redness. Vision 6/12. Look at the inferior periphery.',
   les:[['snowbank',6,1.04],['snowballs']],ang:A({}),
   finds:[{c:6,r:1.03,m:'67',p:'Find the inflammatory signs at the far periphery.'}],
   steps:[{q:'Diagnosis?',o:['Intermediate uveitis (pars planitis) with inferior snowbanking and vitreous snowballs','Retinal detachment','Endophthalmitis','Asteroid hyalosis'],a:0,e:'White exudate over the inferior pars plana and ora, with snowballs in the inferior vitreous.'},
    {q:'Which associations should you ask about or test for?',o:['Multiple sclerosis, sarcoidosis and tuberculosis (in India), and look for cystoid macular oedema','Diabetes only','Thyroid eye disease','None'],a:0,e:'Macular oedema is the main cause of visual loss; check it with the central lens and OCT.'},
    {q:'How do you see the pars plana best?',o:['The 67° mirror (and the 59° mirror) with scleral indentation','The central lens','A 90D lens without indentation','Direct ophthalmoscope'],a:0,e:'The pars plana is anterior to the ora; it comes into view at the far edge of the 67° mirror, more easily with indentation.'}]},
  {t:'Diabetic: planning panretinal laser',h:'Man, 52, proliferative diabetic retinopathy, booked for panretinal photocoagulation with the three-mirror lens. Find the peripheral new vessels first.',
   les:[['nve',1.5,0.46],['dr']],ang:A({}),
   finds:[{c:1.5,r:0.46,m:'73',p:'Find the new vessels elsewhere (NVE).'}],
   steps:[{q:'Which part of the lens treats the mid-periphery and which the far periphery?',o:['73° mirror for the mid-periphery up to the equator, 67° mirror for the equator forwards; central lens for the posterior pole (avoid the macula)','59° mirror for all of it','Central lens for everything','67° mirror for the posterior pole'],a:0,e:'Many surgeons prefer a wide-field lens for PRP; with the three-mirror you move from the 73° to the 67° mirror.'},
    {q:'What must you avoid at 3 and 9 o’clock?',o:['The long posterior ciliary nerves and arteries along the horizontal meridian: laser there is painful and can damage accommodation and the pupil','Vortex veins at 3 and 9','The ora serrata','Nothing in particular'],a:0,e:'The yellow lines at 3 and 9 o’clock mark the long ciliary nerves; skip a narrow band over them.'},
    {q:'Where is the lesion compared with the mirror you used?',o:['Opposite: NVE at 1:30, seen in the 73° mirror at 7:30','In the same place: mirror at 1:30','At 90° to the mirror','It depends on the lens power'],a:0,e:'Every mirror looks across the eye to the opposite side.'}]},
  {t:'Red painful eye after a vein occlusion',h:'Woman, 66, central retinal vein occlusion 3 months ago, now a painful red eye. Pressure 46 mmHg. Check the angle before dilating.',
   les:[['crvo']],ang:A({nva:[0,12],pig:2}),
   finds:[{c:6,r:1.25,m:'59',p:'Look at the inferior angle.'}],
   steps:[{q:'What do you see?',o:['Neovascularisation of the angle: fine red vessels crossing the scleral spur onto the trabecular meshwork','Normal radial iris vessels','Angle recession','Pigment dispersion'],a:0,e:'Normal vessels do not cross the scleral spur; new vessels do, and they can appear in the angle before the iris.'},
    {q:'Which mirror and where?',o:['The 59° mirror at 12 o’clock to see the 6 o’clock angle','The 59° mirror at 6 o’clock','The central lens','The 73° mirror'],a:0,e:'The smallest, thumbnail mirror is the gonioscopy mirror; it shows the angle opposite it.'},
    {q:'Management?',o:['Neovascular glaucoma: intravitreal anti-VEGF and panretinal laser, pressure-lowering drops, then surgery if the pressure stays high','Laser iridotomy','Pilocarpine','Observation'],a:0,e:'Treat the ischaemic drive (anti-VEGF, PRP) and the pressure; avoid pilocarpine, which worsens inflammation.'}]},
  {t:'A grey dome in an elderly hyperope',h:'Man, 70, hyperope (+2.50 D), no symptoms. A smooth dome is seen inferotemporally on routine check.',
   les:[['schisis',7.5,0.82]],ang:A({}),
   finds:[{c:7.5,r:0.82,m:'67',p:'Find the elevated lesion.'}],
   steps:[{q:'Which features favour retinoschisis over detachment?',o:['A smooth, thin, dome-shaped, immobile elevation with an absolute field defect, no pigment in the vitreous and no break','Corrugated mobile retina with pigment (tobacco dust)','A U-shaped tear','A demarcation line'],a:0,e:'Degenerative retinoschisis is a split within the retina; it is usually bilateral and inferotemporal in hyperopes.'},
    {q:'Management?',o:['Observe and document; treat only if it progresses with outer-layer breaks and becomes a detachment','Urgent vitrectomy','Barrage laser now','Scleral buckle now'],a:0,e:'Most schisis never threatens the macula.'}]},
  {t:'A shadow coming down from above',h:'Woman, 50, myope. A dark shadow in the lower field for 2 days. The superotemporal retina is detached from 9 to 1 o’clock. Find the break.',
   les:[['rrd',11,0.85]],ang:A({}),
   finds:[{c:11.5,r:0.85,m:'67',p:'Find the primary break (use Lincoff’s rules).'}],
   steps:[{q:'Where does Lincoff’s rule tell you to look?',o:['Within 1.5 clock hours of the highest border of a superior temporal or nasal detachment','At 6 o’clock','At the disc','Anywhere: the rules apply only to buckles'],a:0,e:'In 98% of superior detachments that extend to one side, the break lies within 1.5 clock hours of the highest border.'},
    {q:'How urgent is repair?',o:['Urgent (same or next day) while the macula is still attached','Within a month','Only if the vision falls','No treatment'],a:0,e:'A superior, macula-on detachment can spread to the macula within hours to days.'}]},
  {t:'Hammering metal on metal',h:'Man, 35, felt something hit the right eye while hammering. Small self-sealed corneal entry wound. Vision 6/9. Check the angle.',
   les:[],ang:A({fb:6}),
   finds:[{c:6,r:1.19,m:'59',p:'Find the foreign body.'}],
   steps:[{q:'Where is it and which mirror showed it?',o:['In the inferior angle at 6 o’clock, seen in the 59° mirror placed at 12 o’clock','In the superior angle, mirror at 6','In the vitreous, central lens','On the iris, no lens needed'],a:0,e:'Small metallic foreign bodies sink to the inferior angle; the gonioscopy mirror opposite them shows them.'},
    {q:'Which imaging is safe to look for other foreign bodies?',o:['CT orbits (thin slices); never MRI when a metallic foreign body is possible','MRI orbits','Ultrasound with pressure on the globe','No imaging needed'],a:0,e:'An iron foreign body can move in an MRI scanner; left in the eye it can cause siderosis.'}]},
  {t:'A narrow angle in a hyperope',h:'Woman, 60, hyperope (+3.50 D), shallow peripheral chamber on van Herick. Look at the superior angle.',
   les:[],ang:A({closed:true,pas:[11,1]}),
   finds:[{c:12,r:1.27,m:'59',p:'Look at the superior angle.'}],
   steps:[{q:'What do you see at 12 o’clock?',o:['Peripheral anterior synechiae: the iris is stuck to the trabecular meshwork in tent-like bands','A wide open angle','Angle recession','Neovascularisation'],a:0,e:'Elsewhere the angle is closed by the iris without synechiae (appositional).'},
    {q:'How do you tell appositional from synechial closure?',o:['Indentation (dynamic) gonioscopy with a four-mirror lens: appositional closure opens, synechiae stay','Use the 73° mirror','Dilate the pupil','Brighter light'],a:0,e:'The three-mirror lens is large and cannot indent; Zeiss, Posner or Sussman four-mirror lenses can. Keep the slit short and the room dark.'},
    {q:'First-line treatment?',o:['Laser peripheral iridotomy or lens extraction, with pressure control','Pilocarpine alone for life','Trabeculectomy first','Observation'],a:0,e:'Lens extraction is increasingly preferred (EAGLE trial), especially with a cataract or high pressure.'}]}
  ];
  /* ---------- world drawing ---------- */
  var tex=document.createElement('canvas');tex.width=TS;tex.height=TS;var T=tex.getContext('2d');
  function world(ci){var c=C[ci],x=T,R=rng(17);x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,TS,TS);x.setTransform(S,0,0,S,TC,TC);
   // fundus
   var g=x.createRadialGradient(0,0,0.02,0,0,1.0);g.addColorStop(0,'#c4542f');g.addColorStop(0.55,'#b9472a');g.addColorStop(1,'#8f3a24');x.fillStyle=g;x.beginPath();x.arc(0,0,1.0,0,7);x.fill();
   // pars plana
   x.fillStyle='#5b3b2c';x.beginPath();x.arc(0,0,1.1,0,7);x.arc(0,0,1.0,0,7,true);x.fill();
   // choroidal texture and tigroid periphery
   for(var i=0;i<5200;i++){var a=R()*6.283,r=Math.sqrt(R())*0.99,px=r*Math.sin(a),py=-r*Math.cos(a);x.fillStyle=R()<0.5?'rgba(80,20,10,.16)':'rgba(255,170,120,.10)';x.fillRect(px,py,0.008,0.008)}
   x.lineCap='round';
   for(i=0;i<160;i++){a=R()*6.283;var r0=0.55+R()*0.35;x.strokeStyle='rgba(70,25,12,.22)';x.lineWidth=0.012;x.beginPath();x.moveTo(r0*Math.sin(a),-r0*Math.cos(a));x.lineTo((r0+0.08)*Math.sin(a+0.02),-(r0+0.08)*Math.cos(a+0.02));x.stroke()}
   // ora serrata: scalloped edge with dentate processes
   x.strokeStyle='#e0b48e';x.lineWidth=0.006;x.beginPath();for(i=0;i<=360;i+=2){var rr=1.0+0.012*Math.abs(Math.sin(rad(i*9)));var pp={x:rr*Math.sin(rad(i)),y:-rr*Math.cos(rad(i))};if(i===0)x.moveTo(pp.x,pp.y);else x.lineTo(pp.x,pp.y)}x.stroke();
   // long posterior ciliary nerves (3 and 9 o'clock)
   [3,9].forEach(function(h){var p1=pol(h,0.33),p2=pol(h,0.96);x.strokeStyle='rgba(240,205,110,.85)';x.lineWidth=0.012;x.beginPath();x.moveTo(p1.x,p1.y);x.lineTo(p2.x,p2.y);x.stroke()});
   // vortex ampullae
   [1.5,4.5,7.5,10.5].forEach(function(h){var p=pol(h,0.62);for(var k=0;k<7;k++){var an=rad(h*30)+(k-3)*0.35;x.strokeStyle='rgba(60,20,10,.55)';x.lineWidth=0.008;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x+0.09*Math.sin(an+Math.PI),p.y-0.09*Math.cos(an+Math.PI));x.stroke()}x.fillStyle='#4a1a0e';x.beginPath();x.ellipse(p.x,p.y,0.025,0.018,rad(h*30),0,7);x.fill()});
   // macula and disc
   var DX=0.15;g=x.createRadialGradient(0,0,0,0,0,0.07);g.addColorStop(0,'rgba(80,25,10,.75)');g.addColorStop(1,'rgba(80,25,10,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,0.07,0,7);x.fill();
   x.fillStyle='rgba(255,240,200,.9)';x.beginPath();x.arc(0,0,0.004,0,7);x.fill();
   // vessels from the disc
   var Rv=rng(5);
   function vessel(ang,col,w,len){var px=DX,py=0,a=ang;x.strokeStyle=col;x.beginPath();x.moveTo(px,py);var steps=40;for(var k=0;k<steps;k++){var t=k/steps;a+=(Rv()-0.5)*0.12;var step=len/steps;px+=step*Math.cos(a);py+=step*Math.sin(a);x.lineWidth=w*(1-0.75*t);x.lineTo(px,py);x.stroke();x.beginPath();x.moveTo(px,py)}}
   [[-2.15,1],[2.15,1],[-1.7,0.95],[1.7,0.95],[-2.5,1.1],[2.5,1.1],[-0.6,0.9],[0.6,0.9],[-1.2,0.95],[1.2,0.95],[0.05,0.85]].forEach(function(v,k){vessel(v[0]+(k%2?0.04:-0.04),'#7d1a14',0.011,v[1]);vessel(v[0]+0.08,'#c4423a',0.008,v[1]*0.97)});
   // arcade curves around the macula
   [[-1,'#7d1a14',0.012],[1,'#7d1a14',0.012],[-1,'#c4423a',0.009],[1,'#c4423a',0.009]].forEach(function(v,k){x.strokeStyle=v[1];x.lineWidth=v[2];x.beginPath();x.moveTo(DX,0);x.bezierCurveTo(DX-0.05,v[0]*(0.13+k*0.01),-0.12,v[0]*(0.17+k*0.01),-0.35,v[0]*(0.2+k*0.01));x.stroke()});
   x.fillStyle='#f2d8a8';x.beginPath();x.ellipse(DX,0,0.032,0.036,0,0,7);x.fill();x.fillStyle='#fff6dc';x.beginPath();x.ellipse(DX+0.004,0,0.011,0.013,0,0,7);x.fill();
   c.les.forEach(function(l){lesion(l,R)});
   angle(c.ang);
   x.setTransform(1,0,0,1,0,0)}
  function lesion(l,R){var x=T,t=l[0],p=l[1]!=null?pol(l[1],l[2]):null,a=l[1]!=null?rad(l[1]*30):0,n=p?{x:Math.sin(a),y:-Math.cos(a)}:null,tg=n?{x:-n.y,y:n.x}:null,i;
   function P(u,v){return {x:p.x+n.x*u+tg.x*v,y:p.y+n.y*u+tg.y*v}}
   if(t==='tear'){x.fillStyle='rgba(190,200,205,.45)';x.beginPath();x.ellipse(p.x,p.y,0.075,0.075,0,0,7);x.fill();
    x.fillStyle='#e8653c';x.beginPath();var q=P(0.035,-0.035);x.moveTo(q.x,q.y);for(i=0;i<=20;i++){var an=Math.PI*i/20;q=P(0.035-0.06*Math.sin(an),-0.035*Math.cos(an));x.lineTo(q.x,q.y)}x.closePath();x.fill();
    x.fillStyle='rgba(225,225,215,.9)';x.beginPath();q=P(0.032,-0.03);x.moveTo(q.x,q.y);q=P(0.05,0);x.quadraticCurveTo(q.x,q.y,P(0.032,0.03).x,P(0.032,0.03).y);q=P(0.012,0);x.quadraticCurveTo(q.x,q.y,P(0.032,-0.03).x,P(0.032,-0.03).y);x.fill();
    x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=0.004;x.beginPath();q=P(0.035,-0.036);x.moveTo(q.x,q.y);for(i=0;i<=20;i++){an=Math.PI*i/20;q=P(0.035-0.062*Math.sin(an),-0.036*Math.cos(an));x.lineTo(q.x,q.y)}x.stroke()}
   else if(t==='weiss'){x.strokeStyle='rgba(230,230,220,.55)';x.lineWidth=0.006;x.beginPath();x.ellipse(0.17,0.05,0.04,0.03,0.3,0,6);x.stroke()}
   else if(t==='lattice'){for(i=-14;i<=14;i++){var b=rad(l[1]*30+i*1.0),r=l[2];var u={x:r*Math.sin(b),y:-r*Math.cos(b)};x.fillStyle='rgba(235,225,210,.55)';x.beginPath();x.arc(u.x,u.y,0.022,0,7);x.fill()}
    x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=0.003;for(i=-13;i<=13;i+=1.3){b=rad(l[1]*30+i);var u1={x:(l[2]-0.02)*Math.sin(b),y:-(l[2]-0.02)*Math.cos(b)},b2=rad(l[1]*30+i+1.5),u2={x:(l[2]+0.02)*Math.sin(b2),y:-(l[2]+0.02)*Math.cos(b2)};x.beginPath();x.moveTo(u1.x,u1.y);x.lineTo(u2.x,u2.y);x.stroke();x.beginPath();x.moveTo(u2.x,u1.y+(u2.y-u1.y)*0.1);x.stroke()}
    for(i=0;i<9;i++){b=rad(l[1]*30+(R()-0.5)*26);r=l[2]+(R()-0.5)*0.035;x.fillStyle='#2b140c';x.beginPath();x.arc(r*Math.sin(b),-r*Math.cos(b),0.005+R()*0.004,0,7);x.fill()}
    [-5,6].forEach(function(d){var b=rad(l[1]*30+d);x.fillStyle='#e0552f';x.beginPath();x.arc(l[2]*Math.sin(b),-l[2]*Math.cos(b),0.008,0,7);x.fill()})}
   else if(t==='dialysis'){for(i=-22;i<=22;i++){var b3=rad(l[1]*30+i);x.fillStyle='rgba(185,195,200,.45)';x.beginPath();x.arc(0.88*Math.sin(b3),-0.88*Math.cos(b3),0.07,0,7);x.fill()}
    x.fillStyle='#e8653c';x.beginPath();for(i=-20;i<=20;i++){b3=rad(l[1]*30+i);var rr=0.995;x.lineTo(rr*Math.sin(b3),-rr*Math.cos(b3))}for(i=20;i>=-20;i--){b3=rad(l[1]*30+i);rr=0.955-0.012*Math.cos(rad(i*4.5));x.lineTo(rr*Math.sin(b3),-rr*Math.cos(b3))}x.closePath();x.fill();
    x.strokeStyle='rgba(235,235,225,.85)';x.lineWidth=0.007;x.beginPath();for(i=-20;i<=20;i++){b3=rad(l[1]*30+i);rr=0.952-0.012*Math.cos(rad(i*4.5));x.lineTo(rr*Math.sin(b3),-rr*Math.cos(b3))}x.stroke()}
   else if(t==='snowbank'){for(i=-60;i<=60;i++){var b4=rad(l[1]*30+i),w=1-Math.abs(i)/70;x.fillStyle='rgba(250,250,240,'+(0.35+0.5*w)+')';x.beginPath();x.arc(1.03*Math.sin(b4),-1.03*Math.cos(b4),0.02+0.03*w*R(),0,7);x.fill()}}
   else if(t==='snowballs'){for(i=0;i<16;i++){var p2=pol(4.5+R()*3,0.6+R()*0.35);x.fillStyle='rgba(250,250,240,.8)';x.beginPath();x.arc(p2.x,p2.y,0.007+R()*0.008,0,7);x.fill()}}
   else if(t==='nve'){x.strokeStyle='#d8302a';x.lineWidth=0.0035;for(i=0;i<26;i++){var an2=R()*6.28,rr2=0.01+R()*0.035;x.beginPath();x.moveTo(p.x,p.y);x.quadraticCurveTo(p.x+rr2*1.6*Math.cos(an2+0.8),p.y+rr2*1.6*Math.sin(an2+0.8),p.x+rr2*Math.cos(an2),p.y+rr2*Math.sin(an2));x.stroke()}
    x.fillStyle='rgba(150,10,10,.6)';x.beginPath();x.ellipse(p.x+0.03,p.y+0.03,0.025,0.015,0.5,0,7);x.fill()}
   else if(t==='dr'){for(i=0;i<70;i++){var p3=pol(R()*12,0.08+R()*0.4);x.fillStyle=R()<0.6?'#8a0f0f':'#f2e08a';x.beginPath();x.arc(p3.x,p3.y,0.004+R()*0.006,0,7);x.fill()}}
   else if(t==='crvo'){for(i=0;i<140;i++){var p4=pol(R()*12,0.06+R()*0.55),an3=Math.atan2(p4.y,p4.x-0.15);x.fillStyle='rgba(130,8,8,.85)';x.beginPath();x.ellipse(p4.x,p4.y,0.018,0.006,an3,0,7);x.fill()}
    for(i=0;i<8;i++){var p5=pol(R()*12,0.1+R()*0.2);x.fillStyle='rgba(250,250,235,.85)';x.beginPath();x.arc(p5.x,p5.y,0.012,0,7);x.fill()}}
   else if(t==='schisis'){x.fillStyle='rgba(205,215,225,.35)';x.strokeStyle='rgba(235,240,245,.8)';x.lineWidth=0.004;x.beginPath();var q2=P(0,0);x.ellipse(q2.x,q2.y,0.12,0.09,a,0,7);x.fill();x.stroke();
    for(i=0;i<22;i++){var q3=P((R()-0.5)*0.16,(R()-0.5)*0.2);x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(q3.x,q3.y,0.0035,0,7);x.fill()}}
   else if(t==='rrd'){x.save();x.beginPath();for(i=-3*30;i<=1*30;i+=2){var b5=rad(i);x.lineTo(1.0*Math.sin(b5),-1.0*Math.cos(b5))}for(i=1*30;i>=-3*30;i-=2){b5=rad(i);var rr3=0.42+0.08*Math.sin(rad((i+90)*1.5));x.lineTo(rr3*Math.sin(b5),-rr3*Math.cos(b5))}x.closePath();x.fillStyle='rgba(185,195,205,.55)';x.fill();x.clip();
    x.strokeStyle='rgba(240,240,245,.55)';x.lineWidth=0.006;for(i=0;i<16;i++){x.beginPath();var b6=rad(-90+i*7.5);for(var k=0;k<=12;k++){var rk=0.45+k*0.045;x.lineTo(rk*Math.sin(b6+0.03*Math.sin(k*1.7)),-rk*Math.cos(b6+0.03*Math.sin(k*1.7)))}x.stroke()}x.restore();
    lesion(['tear',11.5,0.85],R)}}
  function angle(g){var x=T;x.save();
   for(var d=0;d<360;d+=0.5){var h=d/30,inS=function(s){if(!s)return false;var a=s[0],b=s[1];return a<=b?(h>=a&&h<=b):(h>=a||h<=b)};
    var iris=1.2,cbb=1.235,ss=1.25,tm=1.30,sl=1.31,rec=inS(g.rec),pas=inS(g.pas),nva=inS(g.nva);
    if(rec){iris=1.175}
    var irisTop=g.closed?1.27:iris;if(pas&&Math.floor(d*2)%14<8)irisTop=1.305;
    function band(r1,r2,col){x.fillStyle=col;x.beginPath();x.arc(0,0,r2,rad(d-90),rad(d-89.4));x.arc(0,0,r1,rad(d-89.4),rad(d-90),true);x.closePath();x.fill()}
    band(1.15,irisTop,'#6b4428');band(Math.max(irisTop,iris),cbb,rec?'#5b4a43':'#4e3c34');if(irisTop<ss)band(Math.max(irisTop,cbb),ss,'#ece4d6');
    if(irisTop<tm)band(Math.max(irisTop,ss),tm,g.pig>1?'#5e4232':'#8a6a55');band(Math.max(irisTop,tm),sl,'#f3efe6');band(sl,1.45,'#9fb3bd')}
   // iris surface texture
   x.strokeStyle='rgba(40,20,10,.35)';x.lineWidth=0.003;for(d=0;d<360;d+=3){x.beginPath();x.moveTo(1.152*Math.sin(rad(d)),-1.152*Math.cos(rad(d)));x.lineTo(1.19*Math.sin(rad(d+1)),-1.19*Math.cos(rad(d+1)));x.stroke()}
   // corneal wedge line
   x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=0.004;x.beginPath();x.arc(0,0,1.37,0,7);x.stroke();
   if(g.nva){var R=rng(3);x.strokeStyle='#d0262a';x.lineWidth=0.0028;for(var i=0;i<140;i++){var dd=R()*360,h2=dd/30;if(!(g.nva[0]<=g.nva[1]?(h2>=g.nva[0]&&h2<=g.nva[1]):(h2>=g.nva[0]||h2<=g.nva[1])))continue;var b=rad(dd);x.beginPath();x.moveTo(1.18*Math.sin(b),-1.18*Math.cos(b));for(var k=1;k<6;k++){var r=1.18+k*0.023,bb=b+(R()-0.5)*0.02;x.lineTo(r*Math.sin(bb),-r*Math.cos(bb))}x.stroke()}}
   if(g.fb!=null){var p=pol(g.fb,1.195);var gr=x.createRadialGradient(p.x-0.004,p.y-0.004,0.001,p.x,p.y,0.014);gr.addColorStop(0,'#f4f6f8');gr.addColorStop(1,'#3d4650');x.fillStyle=gr;x.beginPath();x.ellipse(p.x,p.y,0.016,0.011,rad(g.fb*30),0,7);x.fill()}
   x.restore()}
  /* ---------- UI ---------- */
  var wrap=el('div',{'class':'ss tm'});root.appendChild(wrap);
  var st=el('style',null,'.tm .tm-lens{position:relative}.tm .tm-map{max-width:260px;margin:8px auto 0}.tm .tm-map canvas{background:#fff;border:1px solid #d5e3f3}'
   +'.tm .tm-key{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:13px;margin:6px 0}.tm .tm-key i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:-1px}'
   +'.tm .tm-now{font-size:13.5px;margin:6px 0;line-height:1.45}.tm .tm-now b{color:#1D4E89}');wrap.appendChild(st);
  var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div',{'class':'tm-lens'});g.appendChild(left);
  var cv=canvas(left,LV,LV);
  var ctl=el('div',{'class':'ss-panel',style:'margin-top:8px'});left.appendChild(ctl);
  ctl.innerHTML='<div class="ss-row"><label for="tm-rot">Rotate the lens</label><button type="button" class="ss-b" data-r="-15" aria-label="Rotate anticlockwise">⟲</button><input type="range" id="tm-rot" min="0" max="345" step="15" value="0"><button type="button" class="ss-b" data-r="15" aria-label="Rotate clockwise">⟳</button></div>'
   +'<div class="ss-row"><button type="button" class="ss-b" id="tm-lab" aria-pressed="true">Mirror labels</button><button type="button" class="ss-b" id="tm-mapb" aria-pressed="true">Map</button><button type="button" class="ss-b" id="tm-hint">Hint</button></div>'
   +'<div class="tm-now" id="tm-now"></div><div class="tm-key">'+MIR.map(function(m){return '<span><i style="background:'+m.col+'"></i>'+m.n+': '+m.shows+'</span>'}).join('')+'<span><i style="background:#999"></i>Central lens: posterior pole, upright</span></div>';
  var mapBox=el('div',{'class':'tm-map'});left.appendChild(mapBox);var mv=canvas(mapBox,300,300);
  mapBox.appendChild(el('p',{'class':'ss-meta'},'Map: the eye seen straight on, upright. Coloured areas are what each mirror shows now; the dots on the rim mark where each mirror sits.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);
  var ci=0,rot=0,labels=true,showMap=true,fi=0,si=0,err=0,found=false;
  C.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},(i?'<b>'+i+'.</b> ':'')+c.t);b.onclick=function(){start(i)};list.appendChild(b)});
  function mdir(m){return rot+m.d}
  function view(m){var a=rad(mdir(m)+180);return {n:{x:Math.sin(a),y:-Math.cos(a)},a:mdir(m)+180}}
  function draw(){var x=cv.x;x.save();x.fillStyle='#0c0f14';x.fillRect(0,0,LV,LV);
   var cx=LV/2,cy=LV/2;var gr=x.createRadialGradient(cx,cy,100,cx,cy,290);gr.addColorStop(0,'#2a3038');gr.addColorStop(0.8,'#1a1e24');gr.addColorStop(1,'#545b63');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,288,0,7);x.fill();
   x.strokeStyle='#6d757e';x.lineWidth=3;x.beginPath();x.arc(cx,cy,288,0,7);x.stroke();
   // central lens: upright posterior pole
   x.save();x.beginPath();x.arc(cx,cy,CEN.R,0,7);x.clip();place(x,{x:cx,y:cy},CEN.Z,null,{x:0.05,y:0});x.drawImage(tex,0,0);x.restore();
   vign(x,cx,cy,CEN.R);x.strokeStyle='#aab3bc';x.lineWidth=2;x.beginPath();x.arc(cx,cy,CEN.R,0,7);x.stroke();
   MIR.forEach(function(m){var v=view(m),mm={x:-v.n.x,y:-v.n.y},C0={x:cx+mm.x*m.R,y:cy+mm.y*m.R};
    x.save();shape(x,C0,mm,m);x.clip();x.fillStyle='#000';x.fillRect(0,0,LV,LV);
    var P={x:v.n.x*m.rc,y:v.n.y*m.rc};place(x,C0,m.Z,v.n,P);x.drawImage(tex,0,0);x.restore();
    x.save();shape(x,C0,mm,m);x.strokeStyle=m.col;x.lineWidth=3;x.stroke();x.restore();
    if(labels){x.fillStyle='#fff';x.font='bold 15px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';var L={x:cx+mm.x*(m.R+m.hr+18),y:cy+mm.y*(m.R+m.hr+18)};x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.arc(L.x,L.y,17,0,7);x.fill();x.fillStyle='#fff';x.fillText(m.k+'°',L.x,L.y)}});
   x.restore();drawMap();now()}
  function vign(x,cx,cy,r){var gr=x.createRadialGradient(cx,cy,r*0.6,cx,cy,r);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
  function shape(x,C0,m,M){var t={x:-m.y,y:m.x},a=M.hr,wi=M.wi/2,wo=M.wo/2;function p(u,v){return [C0.x+m.x*u+t.x*v,C0.y+m.y*u+t.y*v]}
   var q=[p(-a,-wi),p(-a,wi),p(a,wo),p(a,-wo)];x.beginPath();x.moveTo(q[0][0],q[0][1]);x.lineTo(q[1][0],q[1][1]);var c1=p(a*0.2,wo*1.02);x.quadraticCurveTo(c1[0],c1[1],q[2][0],q[2][1]);var c2=p(a*1.25,0);x.quadraticCurveTo(c2[0],c2[1],q[3][0],q[3][1]);var c3=p(a*0.2,-wo*1.02);x.quadraticCurveTo(c3[0],c3[1],q[0][0],q[0][1]);x.closePath()}
  function place(x,C0,Z,n,P){var M=n?[1-2*n.x*n.x,-2*n.x*n.y,-2*n.x*n.y,1-2*n.y*n.y]:[1,0,0,1];var A0=Z*M[0],A1=Z*M[1],A2=Z*M[2],A3=Z*M[3];
   var AP={x:A0*P.x+A1*P.y,y:A2*P.x+A3*P.y};x.transform(A0/S,A2/S,A1/S,A3/S,C0.x-AP.x-(A0+A1)*TC/S,C0.y-AP.y-(A2+A3)*TC/S)}
  function drawMap(){var x=mv.x,c=150,k=88;x.clearRect(0,0,300,300);mapBox.style.display=showMap?'':'none';if(!showMap)return;
   x.fillStyle='#fbe9e2';x.beginPath();x.arc(c,c,k*1.0,0,7);x.fill();x.strokeStyle='#c98a74';x.lineWidth=1.5;x.stroke();
   x.strokeStyle='#d9b9ad';x.setLineDash([4,4]);x.beginPath();x.arc(c,c,k*0.62,0,7);x.stroke();x.setLineDash([]);
   x.strokeStyle='#b9a8a0';x.lineWidth=6;x.beginPath();x.arc(c,c,k*1.27,0,7);x.stroke();
   x.fillStyle='#f2d8a8';x.beginPath();x.arc(c+15,c,4,0,7);x.fill();x.fillStyle='#8a4a35';x.beginPath();x.arc(c,c,3,0,7);x.fill();
   x.fillStyle='rgba(120,120,120,.28)';x.beginPath();x.arc(c+5,c,k*0.25,0,7);x.fill();
   MIR.forEach(function(m){var v=view(m),a0=v.a;x.fillStyle=m.col+'55';x.strokeStyle=m.col;x.lineWidth=1.5;x.beginPath();
    x.arc(c,c,k*m.r2,rad(a0-m.hw-90),rad(a0+m.hw-90));x.arc(c,c,k*m.r1,rad(a0+m.hw-90),rad(a0-m.hw-90),true);x.closePath();x.fill();x.stroke();
    var mp=pol(mdir(m)/30,1.42);x.fillStyle=m.col;x.beginPath();x.arc(c+k*mp.x,c+k*mp.y,6,0,7);x.fill()});
   x.fillStyle='#333';x.font='12px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';[[12,'12'],[3,'3'],[6,'6'],[9,'9']].forEach(function(h){var p=pol(h[0]+0.55,1.55);x.fillText(h[1],c+k*p.x,c+k*p.y)});
   x.font='10px Arial, sans-serif';x.fillStyle='#7a5a50';x.fillText('equator',c,c-k*0.62+9);x.fillText('ora',c,c-k*1.0+9);x.fillText('angle',c,c+k*1.27+12)}
  function now(){var h=MIR.map(function(m){return '<b>'+m.n+'</b> at '+clk(mdir(m))+' → shows '+clk(mdir(m)+180)+', '+m.shows.replace(/ \(.*\)/,'')}).join('<br>');document.getElementById('tm-now').innerHTML=h}
  function seen(f){return MIR.filter(function(m){var v=view(m);return f.m.split('|').indexOf(m.k)>=0&&f.r>=m.r1-0.02&&f.r<=m.r2+0.02&&adiff(f.c*30,v.a)<=m.hw*0.9})[0]}
  function check(){var c=C[ci],f=c.finds[fi];if(!f||found)return;
   var ok=seen(f);
   if(ok){found=true;fb2('ok','<b>Found.</b> It is at '+clk(f.c*30)+', in the '+ok.n+', which sits at '+clk(mdir(ok))+' on the lens: the opposite side.');setTimeout(function(){fi++;found=false;if(fi<c.finds.length)panel();else{si=0;panel()}},1600)}}
  var fbBox=null;function fb2(cls,h){if(fbBox)fbBox.innerHTML='<div class="ss-fb '+cls+'">'+h+'</div>'}
  function panel(){var c=C[ci];[].forEach.call(list.children,function(b,i){b.setAttribute('aria-current',i===ci?'true':'false')});
   pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';fbBox=el('div');
   if(!c.finds.length&&!c.steps.length){pan.appendChild(el('div',{'class':'ss-fb info'},'Rotate the lens (drag on it, use the slider or the arrows). Watch the map: each mirror looks across the eye. In the 12 and 6 o’clock positions the image is upside down; in the 3 and 9 o’clock positions it is reversed side to side.'));pan.appendChild(fbBox);return}
   if(fi<c.finds.length){pan.appendChild(el('p',{'class':'ss-h'},c.finds[fi].p+(c.finds.length>1?' ('+(fi+1)+' of '+c.finds.length+')':'')));pan.appendChild(el('p',{'class':'ss-meta'},'Rotate the lens until it comes into one of the mirrors. Then you can answer the questions.'));pan.appendChild(fbBox);check();return}
   if(si>=c.steps.length){pan.appendChild(el('div',{'class':'ss-fb '+(err?'warn':'ok')},'<b>Case complete.</b> '+(err?err+' wrong choice'+(err>1?'s':'')+'; read the explanations and repeat the case.':'No wrong choices. Try the next case.')));var r=el('button',{'class':'ss-b pri',type:'button'},'Repeat this case');r.onclick=function(){start(ci)};pan.appendChild(r);return}
   var s=c.steps[si];pan.appendChild(el('div',{'class':'ss-meta'},'Question '+(si+1)+' of '+c.steps.length));pan.appendChild(el('p',{'class':'ss-h'},s.q));
   var o=el('div',{'class':'ss-opts'});pan.appendChild(o);var f=el('div');pan.appendChild(f);var done=false;
   var ord=s.o.map(function(_,k){return k}),rest=ord.filter(function(k){return k!==s.a});rest.splice((si+ci)%s.o.length,0,s.a);
   rest.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){if(done)return;if(k===s.a){done=true;b.classList.add('ok');f.innerHTML='<div class="ss-fb ok"><b>Correct.</b> '+s.e+'</div>';var n=el('button',{'class':'ss-b pri',type:'button'},si+1<c.steps.length?'Next question':'Finish');n.onclick=function(){si++;panel()};f.appendChild(n)}else{err++;b.classList.add('no');b.disabled=true;f.innerHTML='<div class="ss-fb no"><b>Not this.</b> Think about where the mirror sits and what it shows, then choose again.</div>'}};o.appendChild(b)})}
  function start(i){ci=i;fi=0;si=0;err=0;found=false;world(i);
   var f=C[i].finds[0];if(f){var tries=[0,90,180,270,45,135,225,315];for(var k=0;k<tries.length;k++){rot=tries[(k+i)%tries.length];if(!seen(f))break}}else rot=0;
   document.getElementById('tm-rot').value=rot;panel();draw()}
  function setRot(v){rot=((Math.round(v/15)*15)%360+360)%360;document.getElementById('tm-rot').value=rot;draw();check()}
  ctl.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){setRot(rot+(+b.getAttribute('data-r')))}});
  document.getElementById('tm-rot').oninput=function(){setRot(+this.value)};
  document.getElementById('tm-lab').onclick=function(){labels=!labels;this.setAttribute('aria-pressed',labels);draw()};
  document.getElementById('tm-mapb').onclick=function(){showMap=!showMap;this.setAttribute('aria-pressed',showMap);drawMap()};
  document.getElementById('tm-hint').onclick=function(){var c=C[ci],f=c.finds[fi];if(!f){fb2('info','Rotate freely: there is nothing to find in this case.');return}var m=MIR.filter(function(q){return f.m.split('|').indexOf(q.k)>=0})[0];fb2('info','It is at about '+clk(f.c*30)+'. Put the '+m.n+' at '+clk(f.c*30+180)+'.')};
  var drag=null;function ang(e){var p=ptr(cv,e);return Math.atan2(p.x-LV/2,-(p.y-LV/2))*180/Math.PI}
  cv.c.addEventListener('pointerdown',function(e){drag={a:ang(e),r:rot};cv.c.setPointerCapture(e.pointerId)});
  cv.c.addEventListener('pointermove',function(e){if(!drag)return;var d=ang(e)-drag.a;var v=drag.r+d;var nr=((Math.round(v/15)*15)%360+360)%360;if(nr!==rot){rot=nr;document.getElementById('tm-rot').value=rot;draw();check()}});
  ['pointerup','pointercancel'].forEach(function(t){cv.c.addEventListener(t,function(){drag=null})});
  var drill=el('div',{style:'margin-top:16px'});wrap.appendChild(drill);
  quiz(drill,[
   {q:'The 59° (thumbnail) mirror is placed at 12 o’clock. What do you see?',o:['The inferior (6 o’clock) angle','The superior angle','The inferior retina at the equator','The macula'],a:0,e:'Each mirror shows the part of the eye opposite it; the smallest mirror is the gonioscopy mirror.'},
   {q:'Which part of the three-mirror lens shows the posterior pole, and how?',o:['The central lens: an upright, virtual image','The 73° mirror: inverted','The 67° mirror: reversed','The 59° mirror: upright'],a:0,e:'The central contact lens neutralises the cornea and gives an upright image of about 30° around the posterior pole.'},
   {q:'A tear at 1:30 near the ora: where do you put which mirror?',o:['The 67° mirror at 7:30','The 67° mirror at 1:30','The 73° mirror at 1:30','The 59° mirror at 4:30'],a:0,e:'Equator-to-ora lesions are in the 67° mirror; place it opposite the lesion.'},
   {q:'How is the image in the 12 o’clock mirror oriented?',o:['Upside down (the far periphery is at the top of the mirror) but not reversed side to side','Reversed side to side only','Rotated by 90°','Exactly as in the eye'],a:0,e:'Mirrors flip the image along their own radial line: top to bottom in the 12 and 6 o’clock positions, side to side in the 3 and 9 o’clock positions.'},
   {q:'Which mirror is the largest and shows the mid-periphery up to the equator?',o:['73°','67°','59°','None: the central lens'],a:0,e:'73° (largest, oblong) → mid-periphery; 67° (rectangular) → equator to ora; 59° (smallest, thumbnail) → angle and ora.'},
   {q:'Why can the three-mirror lens not be used for indentation gonioscopy?',o:['Its contact surface is larger than the cornea and needs coupling gel, so pressing pushes on the sclera and does not open the angle','It has no mirror for the angle','It is only for laser','It magnifies too much'],a:0,e:'Use a four-mirror lens (Zeiss, Posner, Sussman) for indentation.'},
   {q:'The yellow lines along 3 and 9 o’clock in the periphery are:',o:['Long posterior ciliary nerves and arteries: avoid them during PRP','Vortex veins','Lattice','Laser scars'],a:0,e:'They mark the horizontal meridian; laser on them is painful.'},
   {q:'What must you do before using a three-mirror lens?',o:['Topical anaesthetic, a coupling gel in the lens, and check there is no open globe injury or corneal epithelial problem','Dilate only; no anaesthetic needed','Apply pressure to the globe','Nothing: it does not touch the eye'],a:0,e:'It is a contact lens: anaesthetise, use gel, and avoid it when the globe may be open.'}],'Mirror rules');
  start(0);
 };
