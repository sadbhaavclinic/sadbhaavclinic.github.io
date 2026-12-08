 /* ---------- Ahmed glaucoma valve: plate placement, priming, tube entry ---------- */
 M.ahmed=function(root){
  var CX=240,CY=240,S=12,RL=6;// px per mm, limbus radius mm
  var MUS=[[90,7.7,'SR'],[180,6.9,'LR'],[270,6.5,'IR'],[0,5.5,'MR']];// right eye from the front: temporal (LR) on the left
  var Q_PRIME={s:'Priming',q:'Before you fix the plate, what must you do with the Ahmed valve?',o:['Nothing: it opens by itself','Prime it: flush balanced salt solution through the tube with a 27G or 30G cannula until fluid flows out of the valve','Cut the tube to its final length first','Soak it in povidone-iodine'],a:1,e:'The valve leaflets stick together when dry. Without priming, the valve may not open, and the pressure stays high after surgery.'};
  var Q_PATCH={s:'Covering the tube',q:'How do you protect the tube where it runs over the sclera?',o:['Leave it bare under conjunctiva','Cover it with a patch graft (donor sclera, cornea or pericardium) or a long scleral tunnel, then close the conjunctiva','Tie it down with a tight suture around the tube','Cover it with Tenon’s capsule only'],a:1,e:'A bare tube erodes through the conjunctiva, which risks endophthalmitis. A patch graft or long scleral tunnel prevents exposure.'};
  var Q_HYP={s:'The hypertensive phase',q:'Six weeks later the IOP has risen to 26 mmHg and the bleb over the plate is thick and tense. What is this?',o:['Tube blockage by iris in every case','The hypertensive phase: a thick fibrous capsule round the plate; it often settles; treat with drops and sometimes massage or needling','Endophthalmitis','Normal: ignore it'],a:1,e:'The hypertensive phase is common with the Ahmed valve between about 1 and 6 months. Aqueous suppressants usually control it while the capsule remodels.'};
  var CASES=[
   {t:'Neovascular glaucoma after PRP and anti-VEGF',h:'Age 62, right eye, pseudophakic; neovascular glaucoma from diabetic retinopathy, IOP 38 mmHg on maximal drops after PRP and anti-VEGF; vision 6/36.',tube:'ac',
    stages:[{s:'Why a tube',q:'Why choose an Ahmed valve rather than a trabeculectomy here?',o:['A trabeculectomy is always better','Trabeculectomy often fails in neovascular glaucoma; a valved tube gives a fairly immediate, more predictable pressure drop with less early hypotony','The Ahmed needs no follow-up','It is cheaper than drops'],a:1,e:'Active neovascularisation and inflammation scar a trabeculectomy. The Ahmed valve restricts flow at low pressures, so early hypotony is less common than with non-valved tubes.'},
     {hand:'plate',s:'Placing the plate'},Q_PRIME,{hand:'tube',s:'Tube entry into the anterior chamber'},Q_PATCH,Q_HYP]},
   {t:'Uveitic glaucoma, phakic',h:'Age 35, right eye; chronic anterior uveitis with steroid-related glaucoma, IOP 32 mmHg; clear lens; two previous episodes of synechiae.',tube:'ac',
    stages:[{hand:'plate',s:'Placing the plate'},{hand:'tube',s:'Tube entry in a phakic eye'},{s:'Phakic eye',q:'What is the main extra risk of a tube in the anterior chamber of a phakic eye?',o:['None','Tube touching the lens, causing a cataract, if it lies too close to the iris and lens','Corneal astigmatism only','Endophthalmitis is certain'],a:1,e:'Keep the tube parallel to the iris, in front of it, and away from both the lens and the cornea.'}]},
   {t:'After a corneal graft: tube in the sulcus',h:'Age 70, right eye; pseudophakic, failed then repeat penetrating keratoplasty; glaucoma uncontrolled; endothelial cell count 900 cells/mm².',tube:'sulcus',
    stages:[{s:'Where to put the tube',q:'Where is the safest place for the tube in this eye?',o:['Anterior chamber close to the graft','Ciliary sulcus (behind the iris, in front of the IOL) or pars plana if vitrectomised, away from the corneal endothelium','Through the graft itself','Suprachoroidal space'],a:1,e:'A tube in the anterior chamber speeds endothelial cell loss and graft failure. In a pseudophakic eye the sulcus keeps it away from the cornea.'},{hand:'plate',s:'Placing the plate'},Q_PRIME]}];
  function pol(a,mm){var t=a*Math.PI/180;return [CX+Math.cos(t)*mm*S,CY-Math.sin(t)*mm*S]}// angle 0 = nasal (right of image), 90 = up, 180 = temporal (left)
  function drawFront(S0){var x=S0.cv.x,st=S0.st;pqBg(x,480,480);x.fillStyle='#f3eee6';x.beginPath();x.arc(CX,CY,232,0,2*Math.PI);x.fill();
   MUS.forEach(function(m){var a=m[0],ins=RL+m[1];var p0=pol(a,ins),p1=pol(a,19.5);var w=10*S/2;x.save();x.translate(p0[0],p0[1]);x.rotate(Math.atan2(p1[1]-p0[1],p1[0]-p0[0]));x.fillStyle='rgba(190,70,60,.55)';x.fillRect(0,-w/2,Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),w);x.restore();
    var lp=pol(a,ins+3);pqTxt(x,m[2],lp[0]-8,lp[1]+4,'#5a1510','bold 12px sans-serif')});
   var so=pol(52,14);x.fillStyle='rgba(150,90,170,.45)';x.beginPath();x.ellipse(so[0],so[1],30,10,-0.7,0,2*Math.PI);x.fill();pqTxt(x,'SO tendon',so[0]-10,so[1]-14,'#4a2a5a','11px sans-serif');
   pqEye(x,CX,CY,RL*S,{rg:0});x.setLineDash([4,5]);x.strokeStyle='rgba(30,80,140,.5)';[8,10].forEach(function(mm){x.beginPath();x.arc(CX,CY,(RL+mm)*S,0,2*Math.PI);x.stroke()});x.setLineDash([]);
   pqTxt(x,'← temporal',8,16);pqTxt(x,'nasal →',422,16);pqTxt(x,'Dashed: 8 and 10 mm',8,462);pqTxt(x,'from the limbus',8,476);
   if(st.pl){var a=st.pl.a,d=st.pl.mm,t=a*Math.PI/180;var p=pol(a,RL+d+6.5);x.save();x.beginPath();x.arc(CX,CY,232,0,2*Math.PI);x.clip();x.save();x.translate(p[0],p[1]);x.rotate(Math.atan2(p[1]-CY,p[0]-CX));x.fillStyle='rgba(60,60,70,.7)';x.beginPath();x.ellipse(0,0,6.5*S,6.5*S,0,0,2*Math.PI);x.fill();x.restore();x.restore();
    var e=pol(a,RL+d);x.strokeStyle='#2a2a33';x.lineWidth=3;x.beginPath();x.moveTo(e[0],e[1]);var l=pol(a,RL-0.5);x.lineTo(l[0],l[1]);x.stroke()}}
  function hAC(xm,ph){return Math.min(0.7*xm,3*(1-Math.pow((6-xm)/6,2)))}
  function tubePts(st){var y0=0.9-0.3*st.e,a=st.ang*Math.PI/180,pts=[];for(var l=0;l<=st.L;l+=0.05)pts.push([l*Math.cos(a),y0+l*Math.sin(a)]);return pts}
  function drawCS(S0){var x=S0.cv.x,st=S0.st,ph=S0.c.t.indexOf('phakic')>0;pqBg(x,480,480);var K=60,OX=70,OY=330;function Q(p){return [OX+p[0]*K,OY-p[1]*K]}
   x.fillStyle='#141a22';x.fillRect(8,8,464,464);pqTxt(x,'Cross-section through the anterior chamber angle (1 mm grid)',16,28);
   x.strokeStyle='rgba(255,255,255,.06)';for(var g=0;g<7;g++){x.beginPath();x.moveTo(OX+g*K,40);x.lineTo(OX+g*K,460);x.stroke()}
   x.fillStyle='#bcd4e6';x.beginPath();var q=Q([0,0]);x.moveTo(q[0],q[1]);for(var xm=0;xm<=6.2;xm+=0.1){q=Q([xm,hAC(xm)]);x.lineTo(q[0],q[1])}for(xm=6.2;xm>=0;xm-=0.1){q=Q([xm,hAC(xm)+0.55+xm*0.02]);x.lineTo(q[0],q[1])}x.lineTo(OX-60,OY-80);x.lineTo(OX-60,OY-40);x.closePath();x.fill();
   x.fillStyle='#e9e4dc';x.fillRect(8,OY-40,OX-8,200);pqTxt(x,'sclera',14,OY+60,'#1b2a3a');
   x.fillStyle='#6b4423';var i0=Q([0,0]),i1=Q([6.4,0]);x.fillRect(i0[0],i0[1],i1[0]-i0[0],16);pqTxt(x,'iris',OX+200,OY+30,'#e8edf3');
   if(ph){x.fillStyle='rgba(220,220,190,.5)';x.beginPath();x.ellipse(OX+6.3*K,OY+78,3.2*K*0.8,62,0,0,2*Math.PI);x.fill();pqTxt(x,'lens',OX+300,OY+90,'#e8edf3')}
   pqTxt(x,'cornea',OX+250,OY-3.6*K,'#bcd4e6');pqTxt(x,'limbus →',8,OY-58,'#e8edf3','11px sans-serif');pqTxt(x,'anterior chamber',OX+170,OY-1.2*K,'#9fb3c8');
   var pts=tubePts(st);x.strokeStyle='#f5f5f5';x.lineWidth=5;x.lineCap='butt';x.beginPath();q=Q([-2.2,0.9-0.3*st.e-2.2*Math.tan(st.ang*Math.PI/180)]);x.moveTo(q[0],q[1]);pts.forEach(function(p){var r=Q(p);x.lineTo(r[0],r[1])});x.stroke();
   var tp=Q(pts[pts.length-1]);x.fillStyle=st.bev==='up'?'#9fd3ff':'#ffcf5a';x.beginPath();x.arc(tp[0],tp[1],4,0,2*Math.PI);x.fill()}
  function draw(S0){var h=S0.stage&&S0.stage.hand;if(h==='tube')drawCS(S0);else drawFront(S0)}
  function plate(S0,s,box,done){var st=S0.st;st.pl=null;box.appendChild(el('p',{style:'font-size:14px'},'Click where the front edge of the plate should sit (the plate lies behind it, towards the back of the eye).'));
   var inf=el('p',{'class':'ss-meta'},'Plate: not placed');box.appendChild(inf);
   S0.cv.c.onclick=function(e){var p=ptr(S0.cv,e),dx=p.x-CX,dy=CY-p.y,r=Math.hypot(dx,dy)/S-RL;var a=Math.atan2(dy,dx)*180/Math.PI;if(a<0)a+=360;if(r<1)return;st.pl={a:a,mm:r};
    var q=a<90?'superonasal':a<180?'superotemporal':a<270?'inferotemporal':'inferonasal';st.pl.q=q;inf.innerHTML='Plate: <b>'+q+'</b>, front edge '+r.toFixed(1)+' mm from the limbus';S0.redraw()};
   pqGo(box,'Fix the plate here',function(){if(!st.pl){inf.innerHTML='<b>Click to place the plate first.</b>';return}var p=st.pl,m='',bad=false,warn=false;
    var mus=MUS.filter(function(mm){var d=Math.abs(((p.a-mm[0])+540)%360-180);return d<18})[0];
    if(p.q==='superonasal'){warn=true;m+='The superonasal quadrant puts the plate against the superior oblique tendon and trochlea, which can cause diplopia (a Brown-like syndrome), and is close to the optic nerve. '}
    if(p.q.indexOf('inferior')===0){warn=true;m+='Inferior quadrants are used only when the superior ones are not available: the plate is more exposed and infection risk is higher. '}
    if(mus){bad=true;m+='The plate sits on the '+mus[2]+' muscle: place it between two recti and pass its wings under the muscle bellies, not on top of a muscle. '}
    if(p.mm<7){bad=p.mm<6;warn=true;m+='Too far forward: the plate edge would show and erode the conjunctiva, and may block lid closure. '}else if(p.mm>11){warn=true;m+='Too far back: the plate edge approaches the optic nerve. '}
    var rows=[['Quadrant',pqG(p.q,p.q==='superotemporal'?true:'warn')],['Front edge from the limbus',pqG(p.mm.toFixed(1)+' mm',p.mm>=7.5&&p.mm<=10.5?true:'warn')+' (aim 8 to 10 mm)'],['Clear of the recti',pqG(mus?'no ('+mus[2]+')':'yes',!mus)]];
    done(bad?false:warn?'warn':true,pqTable(rows)+(m||'Good: superotemporal, between the superior and lateral recti, 8 to 10 mm from the limbus. Fix it to the sclera with two non-absorbable sutures through the eyelets.'))})}
  function tube(S0,s,box,done){var st=S0.st;st.e=1;st.ang=10;st.L=4;st.bev='down';
   box.appendChild(el('p',{style:'font-size:14px'},'Trim the tube and enter the anterior chamber with a 23G needle, parallel to the iris. Adjust until the tube lies in the middle of the chamber.'));
   pqSlider(box,'Needle entry behind the limbus',0.5,3,0.25,st.e,function(v){return v+' mm'},function(v){st.e=v;S0.redraw()});
   pqSlider(box,'Angle to the iris plane',-10,25,1,st.ang,function(v){return v+'°'},function(v){st.ang=v;S0.redraw()});
   pqSlider(box,'Tube length in the chamber',0.5,5,0.25,st.L,function(v){return v+' mm'},function(v){st.L=v;S0.redraw()});
   pqSeg(box,'Bevel',[['up','Bevel up (towards the cornea)'],['down','Bevel down']],st.bev,function(v){st.bev=v;S0.redraw()});
   pqGo(box,'Insert the tube',function(){var pts=tubePts(st),ph=S0.c.t.indexOf('phakic')>0,ct=0,it=0,minC=9,minI=9;pts.forEach(function(p){if(p[0]<1.0)return;var c=hAC(p[0])-p[1];minC=Math.min(minC,c);minI=Math.min(minI,p[1]);if(c<0.25)ct++;if(p[1]<0.15)it++});
    var m='',bad=false,warn=false;if(ct){bad=minC<0.1;warn=true;m+='The tube runs too close to the cornea: endothelial touch causes corneal decompensation. Enter further back or flatten the angle. '}
    if(it){bad=bad||minI<0.02;warn=true;m+='The tube rests on the iris'+(ph?' and points at the lens':'')+': it can block or cause '+(ph?'a cataract':'inflammation')+'. Enter further forward or angle slightly up. '}
    if(st.L>3.25){warn=true;m+='Too long: it may touch the cornea or the pupil margin. Leave 2 to 3 mm in the chamber. '}else if(st.L<1.75){warn=true;m+='Too short: it can retract out of the chamber or be blocked by iris. Leave 2 to 3 mm. '}
    if(st.bev!=='up'){warn=true;m+='Cut the tube with the bevel facing up, towards the cornea, so iris does not block the opening. '}
    var rows=[['Closest to the cornea',pqG(minC<0?'touching':minC.toFixed(2)+' mm',minC>=0.25?true:minC>=0.1?'warn':false)],['Closest to the iris',pqG(minI.toFixed(2)+' mm',minI>=0.15?true:'warn')],['Length in the chamber',pqG(st.L+' mm',st.L>=2&&st.L<=3?true:'warn')],['Bevel',pqG(st.bev,st.bev==='up'?true:'warn')]];
    done(bad?false:warn?'warn':true,pqTable(rows)+(m||'Good position: the tube enters through the angle parallel to the iris, lies in the middle of the chamber away from the cornea and iris, with 2 to 3 mm inside and the bevel up.'))})}
  pqRun(root,{cap:'',cases:CASES,draw:draw,hands:{plate:plate,tube:tube}})};
