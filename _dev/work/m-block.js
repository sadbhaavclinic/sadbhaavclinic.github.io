 /* ---------- Ocular anaesthetic blocks: peribulbar, medial canthal, sub-Tenon's, retrobulbar ---------- */
 M.block=function(root){
  var RN=11.75,FC={x:240,y:105},RL=44,PXMM=7.6,OX=60,OY=350,K=7;
  var Q0={s:'Checks before any block',q:'What must you check before giving the block?',o:['Only the consent form','Axial length, anticoagulants and bleeding risk, allergy, ability to lie flat; IV access, monitoring and resuscitation equipment ready','Blood sugar only','Nothing: blocks are safe'],a:1,e:'Long eyes (above about 26 mm) and staphylomas raise the risk of globe perforation with sharp needles. Anticoagulants raise the risk of retrobulbar haemorrhage. A block can cause brainstem anaesthesia or a vasovagal attack, so have IV access, monitoring and resuscitation ready.'};
  var CASES=[
   {t:'Inferotemporal peribulbar block',h:'Age 68, routine phacoemulsification, axial length 23.5 mm, no anticoagulants. Give an inferotemporal peribulbar block with a 25 mm needle.',al:23.5,want:'peri',site:'IT',v:[4,10],
    stages:[Q0,{hand:'block',s:'Inferotemporal peribulbar block'},{s:'After the block',q:'The injection is done. What next?',o:['Start surgery at once','Apply gentle ocular compression (for example a Honan balloon at about 30 mmHg) for 5 to 10 minutes, then check akinesia and the lids','Inject another 10 ml straight away','Patch the eye and send the patient home'],a:1,e:'Gentle compression spreads the anaesthetic and lowers the pressure. Check eye movements and lid closure after 5 to 10 minutes; give a supplementary injection only if needed.'}]},
   {t:'Supplementary medial canthal injection',h:'Same patient 10 minutes later: good akinesia except adduction (medial rectus) and some upper lid movement. Give a medial canthal (caruncular) peribulbar injection.',al:23.5,want:'peri',site:'MED',v:[3,5],
    stages:[{s:'Choosing the supplement',q:'Which supplementary injection fits residual adduction?',o:['A second inferotemporal injection of 10 ml','A medial canthal peribulbar injection of 3 to 5 ml','A retrobulbar injection with a 38 mm needle','A facial nerve block'],a:1,e:'The medial compartment is often spared by an inferotemporal injection. A medial canthal (caruncular) injection of 3 to 5 ml, between the caruncle and the medial canthus, reaches it. Stay shallow (15 mm or less) to keep away from the optic nerve and the ethmoidal vessels.'},{hand:'block',s:'Medial canthal injection'}]},
   {t:'High myope with a staphyloma',h:'Age 55, myope, axial length 29.5 mm with a posterior staphyloma on B-scan, for cataract surgery. Choose and give the block.',al:29.5,want:'st',site:'ST',v:[3,5],
    stages:[{s:'Choosing the block',q:'Which anaesthesia is safest?',o:['Retrobulbar block with a 38 mm needle','Inferotemporal peribulbar block with a 25 mm needle','Sub-Tenon’s block with a blunt cannula (or topical anaesthesia)','General anaesthesia is mandatory'],a:2,e:'A long eye with a staphyloma fills more of the orbit, so a sharp needle is much more likely to perforate it. A blunt sub-Tenon’s cannula (or topical anaesthesia) avoids that risk.'},{hand:'block',s:'Sub-Tenon’s block'}]},
   {t:'Patient on warfarin',h:'Age 74 on warfarin for atrial fibrillation, INR 2.6 today (within the target range), axial length 24 mm, for cataract surgery.',al:24,want:'st',site:'ST',v:[3,5],
    stages:[{s:'Anticoagulant and block',q:'What do you do?',o:['Stop warfarin for 5 days and rebook','Continue warfarin; give a sub-Tenon’s block with a blunt cannula, or topical anaesthesia','Give a retrobulbar block and press hard for 20 minutes','Give vitamin K and operate today'],a:1,e:'For cataract surgery, warfarin is usually continued if the INR is within the target range (check it on the day). Sub-Tenon’s or topical anaesthesia avoids the higher risk of a sharp-needle orbital haemorrhage.'},{hand:'block',s:'Sub-Tenon’s block'}]},
   {t:'Retrobulbar block for evisceration',h:'Age 60, blind painful eye after endophthalmitis, axial length 23 mm, evisceration under local anaesthesia. Give a retrobulbar (intraconal) block with a 31 mm needle.',al:23,want:'retro',site:'IT',v:[2,5],
    stages:[{hand:'block',s:'Retrobulbar block'},{s:'A complication',q:'Five minutes after the block the patient becomes drowsy, then stops breathing; the other eye cannot see. What is happening?',o:['Vasovagal faint','Brainstem anaesthesia: anaesthetic has spread along the optic nerve sheath to the brainstem','Allergy to the anaesthetic','Retrobulbar haemorrhage'],a:1,e:'Brainstem anaesthesia usually starts within 2 to 10 minutes: drowsiness, apnoea, contralateral amaurosis or gaze palsy, fits. Support the airway and breathing, call for help; it wears off as the drug is cleared. Keep monitoring for at least 15 minutes after any needle block.'}]}];
  function itSite(){return {x:110+260/3,y:172}}
  function siteOf(p){var it=itSite();if(Math.hypot(p.x-it.x,p.y-it.y)<26)return 'IT';if(Math.hypot(p.x-352,p.y-112)<20)return 'MED';
   var dx=p.x-FC.x,dy=p.y-FC.y,r=Math.hypot(dx,dy),mm=(r-RL)/PXMM,a=Math.atan2(dy,dx)*180/Math.PI;if(dx>0&&dy>0&&a>=15&&a<=75&&mm>=2.5&&mm<=8)return 'ST';
   if(r<RL)return 'cornea';if(dy<0&&dx>0)return 'superonasal';if(dy<0)return 'superotemporal';if(dx>0)return 'inferonasal (wrong distance)';return 'other'}
  var NAMES={IT:'inferotemporal, just above the rim',MED:'medial canthus',ST:'inferonasal conjunctiva, 5 mm from the limbus'};
  function path(S){var st=S.st,c=S.c,R=c.al/2,pts=[],L=st.ndl==='n31'?31:st.ndl==='n25'?25:25;
   if(st.ndl==='blunt'&&st.site==='ST'){var Rr=R+0.4,f0=-100*Math.PI/180;for(var s=0;s<=st.d1;s+=0.25){var f=f0+s/Rr;pts.push([10+Rr*Math.cos(f),Rr*Math.sin(f)])}return {pts:pts,L:L,arc:true}}
   var y0=st.site==='MED'?-(RN+1.8):-(RN+2.5),x0=st.site==='MED'?-1:-2;var d1=Math.min(st.d1,L),d2=Math.max(0,Math.min(st.d2,L-d1)),a=st.a2*Math.PI/180;
   for(var s2=0;s2<=d1;s2+=0.25)pts.push([x0+s2,y0]);for(var t=0.25;t<=d2;t+=0.25)pts.push([x0+d1+t*Math.cos(a),y0+t*Math.sin(a)]);return {pts:pts,L:L,d1:d1,d2:d2}}
  function coneLow(x,R){return -R*0.85+(x-10)*(R*0.85-1)/35}
  function dSeg(p,a,b){var vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*vx+(p[1]-a[1])*vy)/(vx*vx+vy*vy)));return Math.hypot(p[0]-a[0]-t*vx,p[1]-a[1]-t*vy)}
  function P(p){return [OX+p[0]*K,OY-p[1]*K]}
  function draw(S){var x=S.cv.x,c=S.c,st=S.st,R=c.al/2;pqBg(x,480,480);
   x.fillStyle='#e7c2a3';x.fillRect(8,8,464,196);x.fillStyle='#f4efe8';x.beginPath();x.moveTo(110,105);x.quadraticCurveTo(240,35,370,105);x.quadraticCurveTo(240,190,110,105);x.fill();
   x.save();x.clip();pqEye(x,FC.x,FC.y,RL,{rg:200});x.restore();x.strokeStyle='#8a5a40';x.lineWidth=2;x.beginPath();x.moveTo(110,105);x.quadraticCurveTo(240,35,370,105);x.quadraticCurveTo(240,190,110,105);x.stroke();
   x.fillStyle='#e58f8f';x.beginPath();x.ellipse(356,106,8,6,0,0,2*Math.PI);x.fill();
   x.setLineDash([5,4]);x.strokeStyle='rgba(90,50,30,.7)';x.beginPath();x.moveTo(90,165);x.quadraticCurveTo(240,215,390,165);x.stroke();x.setLineDash([]);
   pqTxt(x,'Right eye from the front (lower lid drawn back)',16,24,'#3b2618');pqTxt(x,'temporal',16,110,'#3b2618');pqTxt(x,'nasal',420,110,'#3b2618');pqTxt(x,'orbital rim',300,198,'#3b2618','11px sans-serif');
   if(st.site){x.fillStyle='#1D4E89';x.beginPath();x.arc(st.sp.x,st.sp.y,5,0,2*Math.PI);x.fill();x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke()}
   x.fillStyle='#141a22';x.fillRect(8,214,464,258);pqTxt(x,'Side view along the needle path (front of the eye on the left)',16,232);
   var rimT=P([0,RN+5]),rimB=P([0,-(RN+5)]),ap=P([45,0]);x.strokeStyle='#8d97a5';x.lineWidth=3;x.beginPath();x.moveTo(rimT[0],rimT[1]);x.lineTo(ap[0],ap[1]-4);x.moveTo(rimB[0],rimB[1]);x.lineTo(ap[0],ap[1]+4);x.stroke();
   pqTxt(x,'orbital floor',250,446,'#aab4c2','11px sans-serif');pqTxt(x,'apex',ap[0]-8,ap[1]-10,'#aab4c2','11px sans-serif');
   var gc=P([10,0]);x.fillStyle='#e9e4dc';x.beginPath();x.arc(gc[0],gc[1],R*K,0,2*Math.PI);x.fill();x.fillStyle='#bcd4e6';x.beginPath();x.ellipse(gc[0]-R*K+2,gc[1],10,R*K*0.45,0,0,2*Math.PI);x.fill();
   if(c.al>28){x.fillStyle='#e9e4dc';x.beginPath();x.arc(gc[0]+R*K-4,gc[1]+6,22,0,2*Math.PI);x.fill();pqTxt(x,'staphyloma',gc[0]+R*K-30,gc[1]+44,'#ffcf5a','11px sans-serif')}
   var on1=P([10+R,0]),on2=P([45,1]);x.strokeStyle='#e2c46a';x.lineWidth=9;x.beginPath();x.moveTo(on1[0],on1[1]);x.lineTo(on2[0],on2[1]);x.stroke();pqTxt(x,'optic nerve',on1[0]+30,on1[1]-10,'#e2c46a','11px sans-serif');
   x.strokeStyle='rgba(200,80,70,.75)';x.lineWidth=3;[1,-1].forEach(function(sg){var a=P([10,sg*R*0.85]),b=P([45,sg]);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()});
   pqTxt(x,'muscle cone',250,OY-6*K,'#ff9f94','11px sans-serif');
   if(st.site&&st.site!=='cornea'){var pa=path(S),pts=pa.pts;if(pts.length>1){x.strokeStyle=st.ndl==='blunt'?'#9fd3ff':'#d7dde6';x.lineWidth=st.ndl==='blunt'?3:2;x.beginPath();var q=P(pts[0]);x.moveTo(q[0],q[1]);pts.forEach(function(p){var r=P(p);x.lineTo(r[0],r[1])});x.stroke();
     var tp=P(pts[pts.length-1]);x.fillStyle='#fff';x.beginPath();x.arc(tp[0],tp[1],3,0,2*Math.PI);x.fill();
     if(st.inj){var g2=x.createRadialGradient(tp[0],tp[1],0,tp[0],tp[1],Math.sqrt(st.vol)*14);g2.addColorStop(0,'rgba(80,160,255,.55)');g2.addColorStop(1,'rgba(80,160,255,0)');x.fillStyle=g2;x.beginPath();x.arc(tp[0],tp[1],Math.sqrt(st.vol)*14,0,2*Math.PI);x.fill()}}}
   x.fillStyle='rgba(255,255,255,.85)';x.fillRect(400,460,K*5,3);pqTxt(x,'5 mm',400,455)}
  function hand(S,s,box,done){var st=S.st,c=S.c;st.site=null;st.inj=false;st.ndl='n25';st.d1=0;st.a2=0;st.d2=0;st.vol=5;
   box.appendChild(el('p',{style:'font-size:14px'},'1. Click the entry site on the front view. 2. Choose the needle, advance it and set the volume. 3. Inject.'));
   var siteP=el('p',{'class':'ss-meta'},'Entry site: not chosen');box.appendChild(siteP);var ctl=el('div');box.appendChild(ctl);
   function controls(){ctl.innerHTML='';pqSeg(ctl,'Needle',[['n25','25 mm, 25G'],['n31','31 mm, 23G'],['blunt','Blunt sub-Tenon’s cannula']],st.ndl,function(v){st.ndl=v;st.d1=0;st.d2=0;controls();S.redraw()});
    if(st.ndl==='blunt'){pqSlider(ctl,'Advance along the globe',0,25,1,st.d1,function(v){return v+' mm'},function(v){st.d1=v;S.redraw()})}
    else{pqSlider(ctl,'1st pass: straight back, along the floor',0,31,1,st.d1,function(v){return v+' mm'},function(v){st.d1=v;S.redraw()});
     pqSlider(ctl,'Then angle up and in',0,45,5,st.a2,function(v){return v+'°'},function(v){st.a2=v;S.redraw()});
     pqSlider(ctl,'Advance further',0,20,1,st.d2,function(v){return v+' mm'},function(v){st.d2=v;S.redraw()})}
    pqSlider(ctl,'Volume to inject',1,12,0.5,st.vol,function(v){return v+' ml'},function(v){st.vol=v})}
   controls();
   S.cv.c.onclick=function(e){var p=ptr(S.cv,e);if(p.y>205)return;st.sp=p;st.site=siteOf(p);siteP.innerHTML='Entry site: <b>'+(NAMES[st.site]||st.site)+'</b>';S.redraw()};
   pqGo(box,'Inject',function(){if(!st.site){siteP.innerHTML='<b>Click the entry site on the front view first.</b>';return}st.inj=true;S.redraw();assess(S,done)})}
  function assess(S,done){var st=S.st,c=S.c,R=c.al/2,pa=path(S),pts=pa.pts,tip=pts[pts.length-1]||[0,0],rows=[],msg=[],bad=false,warn=false;
   var depth=pa.arc?st.d1:(pa.d1||0)+(pa.d2||0);
   if(st.site==='cornea'||st.site==='other'||/super|wrong/.test(st.site)){bad=true;msg.push(st.site==='superonasal'?'The superonasal quadrant holds the trochlea, superior oblique and vessels: avoid it. ':'That is not a recommended entry site. ')}
   if(st.site==='ST'&&st.ndl!=='blunt'){bad=true;msg.push('Sub-Tenon’s anaesthesia uses a blunt cannula through a small conjunctival and Tenon’s snip, never a sharp needle in that space. ')}
   if(st.site!=='ST'&&st.ndl==='blunt'){bad=true;msg.push('A blunt cannula goes through a conjunctival snip on the globe, not through the lid skin. ')}
   var clr=99;if(!pa.arc)pts.forEach(function(p){clr=Math.min(clr,Math.hypot(p[0]-10,p[1])-R)});
   var perf=clr<0,close=clr>=0&&clr<1;var on=dSeg(tip,[10+R,0],[45,1])<2.5;var deep=st.site==='MED'?depth>18:tip[0]>36;
   var intra=!pa.arc&&tip[1]>coneLow(tip[0],R)&&tip[0]>10+R*0.5;var got=pa.arc?'st':intra?'retro':'peri';
   if(perf){bad=true;msg.push('The needle path crosses the globe: <b>globe perforation</b>. Go straight back along the orbital floor until you are past the equator before angling up, and avoid sharp needles in long eyes. ')}
   else if(close){warn=true;msg.push('The needle passed within 1 mm of the globe. ')}
   if(on){bad=true;msg.push('The tip is at the optic nerve: risk of nerve injury and brainstem anaesthesia. ')}
   if(deep){bad=true;msg.push(st.site==='MED'?'Too deep for a medial injection: stay at 15 mm or less. ':'Too deep: the tip is near the orbital apex. ')}
   if(!bad&&got!==c.want){warn=true;msg.push(c.want==='retro'?'The tip stayed outside the muscle cone (a peribulbar position). For a retrobulbar block, pass the equator first, then angle up and in to enter the cone behind the globe. ':c.want==='peri'?'The tip entered the muscle cone (a retrobulbar position). A peribulbar injection stays outside the cone: go straight back, parallel to the floor, without angling up. ':'This case needs a sub-Tenon’s block. ')}
   if(!bad&&c.site!==st.site&&!(c.want==='peri'&&st.site==='IT'&&c.site==='IT')){warn=true;msg.push('For this case the entry should be at the '+NAMES[c.site]+'. ')}
   if(pa.arc&&st.d1<8){warn=true;msg.push('The cannula stayed too far forward: pass it back along the globe beyond the equator (about 10 mm or more) so the anaesthetic reaches behind the eye. ')}
   if(!pa.arc&&depth<10&&!bad){warn=true;msg.push('Too shallow: the anaesthetic will collect under the lid and conjunctiva. ')}
   var vok=st.vol>=c.v[0]&&st.vol<=c.v[1];if(!vok){warn=true;msg.push(st.vol>c.v[1]?'Too much volume raises the orbital pressure: use '+c.v[0]+' to '+c.v[1]+' ml. ':'Too little volume for a reliable block: use '+c.v[0]+' to '+c.v[1]+' ml. ')}
   rows=[['Entry site',NAMES[st.site]||st.site],['Depth from the entry',depth+' mm'],['Closest approach to the globe',pa.arc?'under Tenon’s capsule, on the globe surface':pqG(clr<0?'crossed the globe':clr.toFixed(1)+' mm',clr<0?false:clr<1?'warn':true)],
    ['Tip position',pa.arc?'sub-Tenon’s space':intra?'inside the muscle cone (retrobulbar)':'outside the cone (peribulbar)'],['Volume',pqG(st.vol+' ml',vok?true:'warn')]];
   var good={peri:st.site==='MED'?'A well placed medial canthal injection: between the caruncle and the medial canthus, straight back, 15 mm or less, 3 to 5 ml injected slowly.':'A well placed peribulbar injection: outside the cone, parallel to the floor, no deeper than 25 mm. Inject slowly, watching for proptosis or a tight orbit (haemorrhage).',retro:'A well placed retrobulbar block: past the equator, then up and in to the cone behind the globe, no deeper than 31 mm. Aspirate before injecting a small volume slowly.',st:'A good sub-Tenon’s block: a small snip of conjunctiva and Tenon’s capsule about 5 mm from the limbus inferonasally, the blunt cannula passed back along the globe, and 3 to 5 ml injected slowly. Expect some chemosis and subconjunctival haemorrhage.'}[c.want];
   done(bad?false:warn?'warn':true,pqTable(rows)+(msg.length?msg.join(''):good))}
  pqRun(root,{cap:'Click the entry site on the front view; the side view shows the needle path, the globe, the muscle cone and the optic nerve.',cases:CASES,draw:draw,hands:{block:hand}})};
