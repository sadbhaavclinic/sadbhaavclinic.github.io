 /* ---------- ROP laser: indirect diode laser to avascular retina ---------- */
 M.rop=function(root){
  var S0=8,CX=240,CY=240,BR=0.6,IDEAL=220;// px per mm, disc centre, burn radius (mm)
  var Q_TREAT='Treat within 72 hours: laser to all the avascular retina',Q_VEGF='Intravitreal anti-VEGF injection',Q_OBS1='Observe: examine again within 1 week',Q_OBS2='Observe: examine again in 2 to 3 weeks';
  var CASES=[
   {t:'Zone II, stage 3 with plus disease',h:'Born at 27 weeks, 900 g; now 36 weeks postmenstrual age. Right eye: zone II, stage 3 ROP over 6 clock hours with plus disease.',b:14,a:2,stage:3,plus:2,
    stages:[{s:'Decision',q:'What do you do?',o:[Q_OBS1,Q_TREAT,Q_OBS2,'Refer for vitrectomy'],a:1,e:'Zone II, stage 3 with plus disease is type 1 ROP: treat within 72 hours (ETROP). Laser to all the avascular retina is the standard; anti-VEGF is an alternative.'},
     {hand:'laser',s:'Laser to the avascular retina'},
     {s:'After the laser',q:'When do you examine again?',o:['In 4 to 6 weeks','In 5 to 7 days, looking for regression of plus disease and the ridge','Only at the 1-year visit','Not needed after laser'],a:1,e:'Examine about 1 week after treatment. Plus disease should settle first; fill in any skip areas if activity persists. Treated babies need long-term review for myopia, strabismus and amblyopia.'}]},
   {t:'Posterior zone II, stage 3 with plus: laser chosen',h:'Born at 25 weeks, 680 g; now 34 weeks. Right eye: posterior zone II stage 3 ROP close to zone I, with plus disease. The family lives far away and cannot return reliably, so you choose laser.',b:10,a:1.5,stage:3,plus:3,
    stages:[{s:'Treatment choice',q:'Which statement about treatment is right?',o:['Only laser is acceptable','Anti-VEGF is often preferred for zone I and posterior zone II, but it needs long follow-up because ROP can come back; laser is a good choice when follow-up is uncertain','Observation is enough','Cryotherapy is now first choice'],a:1,e:'BEAT-ROP and RAINBOW support anti-VEGF for posterior disease, but late reactivation means weekly to fortnightly checks for months. Laser gives a more permanent result when follow-up cannot be relied on.'},
     {hand:'laser',s:'Laser to the larger avascular area'}]},
   {t:'Zone II, stage 2 without plus',h:'Born at 29 weeks, 1,150 g; now 35 weeks. Right eye: zone II, stage 2 ROP over 4 clock hours, no plus disease and no pre-plus.',b:15,a:2,stage:2,plus:0,
    stages:[{s:'Decision',q:'What do you do?',o:[Q_TREAT,Q_VEGF,Q_OBS1,'Discharge from screening'],a:2,e:'Zone II, stage 2 without plus is type 2 ROP: observe closely (within 1 week for stage 2 in zone II) and treat if it becomes type 1, for example if plus disease appears.'},
     {s:'What would change your plan',q:'Which finding would make this type 1 ROP needing treatment?',o:['Stage 1 in zone III','Plus disease (dilated, tortuous posterior pole vessels in at least 2 quadrants)','A small ridge in zone III without plus','Vessels reaching the ora nasally'],a:1,e:'Type 1 ROP: zone I any stage with plus; zone I stage 3 without plus; zone II stage 2 or 3 with plus. Any of these needs treatment within 72 hours.'}]},
   {t:'Aggressive ROP (A-ROP)',h:'Born at 24 weeks, 590 g; now 32 weeks. Both eyes: flat, ill-defined neovascular network in zone I with severe plus disease and no clear ridge.',b:7,a:0.5,stage:3,plus:4,
    stages:[{s:'Recognising A-ROP',q:'What is this?',o:['Type 2 ROP','Aggressive ROP (A-ROP, formerly AP-ROP): rapid, posterior and severe; treat urgently','Stage 5 ROP','Normal immature retina'],a:1,e:'A-ROP progresses fast and can skip the usual stages. It needs treatment within 24 to 48 hours.'},
     {s:'Treatment',q:'Which is the usual first treatment for zone I A-ROP?',o:['Observe weekly','Intravitreal anti-VEGF (with laser available as rescue), and close follow-up','Scleral buckle','Cryotherapy to the ora only'],a:1,e:'Anti-VEGF works quickly and treats the posterior vessels without destroying a large area of zone I retina; laser of zone I is extensive and causes high myopia and field loss. Follow up weekly for reactivation.'}]}];
  function rR(c,th){return c.b+c.a*(-Math.cos(th))}function rO(th){return 23-3*Math.cos(th)}
  function pol(p){return {r:Math.hypot(p.x,p.y),th:Math.atan2(p.y,p.x)}}
  function draw(S){var x=S.cv.x,c=S.c,st=S.st;pqBg(x,480,480);x.save();x.beginPath();x.arc(CX,CY,228,0,2*Math.PI);x.clip();
   x.fillStyle='#6b5548';x.fillRect(0,0,480,480);x.fillStyle='#cdb7a6';x.beginPath();for(var j=0;j<=72;j++){var t0=j/72*2*Math.PI,r0=rO(t0);x.lineTo(CX+Math.cos(t0)*r0*S0,CY+Math.sin(t0)*r0*S0)}x.fill();
   x.fillStyle='#d98a5b';x.beginPath();for(var i=0;i<=72;i++){var th=i/72*2*Math.PI,r=rR(c,th);var px=CX+Math.cos(th)*r*S0,py=CY+Math.sin(th)*r*S0;if(i)x.lineTo(px,py);else x.moveTo(px,py)}x.fill();
   x.strokeStyle='rgba(70,60,55,.8)';x.lineWidth=1.5;x.setLineDash([2,4]);x.beginPath();for(i=0;i<=72;i++){th=i/72*2*Math.PI;r=rO(th);px=CX+Math.cos(th)*r*S0;py=CY+Math.sin(th)*r*S0;if(i)x.lineTo(px,py);else x.moveTo(px,py)}x.stroke();
   x.setLineDash([5,5]);x.strokeStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(CX,CY,9*S0,0,2*Math.PI);x.stroke();x.beginPath();x.arc(CX,CY,20*S0,0,2*Math.PI);x.stroke();x.setLineDash([]);
   x.lineCap='round';for(var v=0;v<12;v++){var a0=v/12*2*Math.PI+0.13;x.strokeStyle=v%2?'#8e1a0a':'#6d1004';x.lineWidth=v%2?2+c.plus*0.5:2.6+c.plus*0.6;x.beginPath();x.moveTo(CX,CY);
    var rr=rR(c,a0)-0.3;for(var s=0.6;s<=rr;s+=0.3){var w=c.plus*0.035*Math.sin(s*1.7+v)*Math.min(1,s/2)*(1-0.6*s/rr);var aa=a0+w;x.lineTo(CX+Math.cos(aa)*s*S0,CY+Math.sin(aa)*s*S0)}x.stroke()}
   x.strokeStyle=c.stage>=3?'rgba(214,74,74,.95)':'rgba(240,200,200,.95)';x.lineWidth=c.stage>=3?6:4;x.beginPath();for(i=0;i<=120;i++){th=i/120*2*Math.PI;r=rR(c,th);px=CX+Math.cos(th)*r*S0;py=CY+Math.sin(th)*r*S0;if(i)x.lineTo(px,py);else x.moveTo(px,py)}x.stroke();
   if(c.stage>=3){x.fillStyle='rgba(190,30,30,.6)';for(i=0;i<60;i++){th=i/60*2*Math.PI;if(Math.cos(th)>0.2)continue;r=rR(c,th)+0.35;x.beginPath();x.arc(CX+Math.cos(th)*r*S0,CY+Math.sin(th)*r*S0,3,0,2*Math.PI);x.fill()}}
   x.fillStyle='#f3d2a0';x.beginPath();x.arc(CX,CY,0.75*S0,0,2*Math.PI);x.fill();x.fillStyle='rgba(90,20,6,.55)';x.beginPath();x.arc(CX-4.5*S0,CY,0.7*S0,0,2*Math.PI);x.fill();
   (st.b||[]).forEach(function(b){var q=[CX+b.x*S0,CY+b.y*S0],I=b.I;x.fillStyle=I<0.7?'rgba(255,240,225,.35)':I<=1.4?'rgba(250,250,245,.9)':'#fff';x.beginPath();x.arc(q[0],q[1],BR*S0,0,2*Math.PI);x.fill();if(I>1.4){x.strokeStyle='rgba(150,0,0,.8)';x.lineWidth=1.2;x.stroke()}});
   x.restore();pqTxt(x,'zone I',CX+9*S0*0.7-14,CY-9*S0*0.7-4,'#fff');pqTxt(x,'zone II',CX+20*S0-46,CY-6,'#fff');pqTxt(x,'← temporal',10,20);pqTxt(x,'nasal →',420,20);
   x.fillStyle='rgba(255,255,255,.85)';x.fillRect(16,462,5*S0,3);pqTxt(x,'5 mm',16,456)}
  function hand(S,s,box,done){var st=S.st,c=S.c;st.b=[];st.strokes=[];st.pw=180;st.gap=0.5;
   box.appendChild(el('p',{style:'font-size:14px'},'Indirect diode laser (810 nm), 0.2 s. Titrate to a grey-white burn, then drag across the grey avascular retina, from the ridge out to the ora, all the way round.'));
   pqSlider(box,'Power',80,500,10,st.pw,function(v){return v+' mW'},function(v){st.pw=v});
   pqSeg(box,'Spacing',[[0.5,'½ burn width'],[1,'1 burn width'],[2,'2 burn widths']],st.gap,function(v){st.gap=v});
   var cnt=el('p',{'class':'ss-meta'},'Burns: 0');box.appendChild(cnt);
   var r2=el('div',{'class':'ss-row'});var un=el('button',{'class':'ss-b',type:'button'},'Undo last stroke');un.onclick=function(){var k=st.strokes.pop();if(k!=null)st.b.length=k;cnt.textContent='Burns: '+st.b.length;S.redraw()};r2.appendChild(un);
   var all=el('button',{'class':'ss-b warn',type:'button'},'Clear all');all.onclick=function(){st.b=[];st.strokes=[];cnt.textContent='Burns: 0';S.redraw()};r2.appendChild(all);box.appendChild(r2);
   var down=false,last=null;function mm(e){var p=ptr(S.cv,e);return {x:(p.x-CX)/S0,y:(p.y-CY)/S0}}
   function add(p){if(Math.hypot(p.x,p.y)>28)return;var b={x:p.x,y:p.y,I:st.pw/IDEAL};var q=pol(p);b.rid=Math.abs(q.r-rR(c,q.th))<0.7;b.post=q.r<rR(c,q.th)-0.7;b.ora=q.r>rO(q.th)+0.3;st.b.push(b);last=p}
   var cvc=S.cv.c;cvc.onpointerdown=function(e){e.preventDefault();down=true;st.strokes.push(st.b.length);add(mm(e));cnt.textContent='Burns: '+st.b.length;S.redraw()};
   cvc.onpointermove=function(e){if(!down)return;var p=mm(e),step=2*BR*(1+st.gap);var dx=p.x-last.x,dy=p.y-last.y,d=Math.hypot(dx,dy);if(d<step)return;var n=Math.floor(d/step);var l0=last;for(var i=1;i<=n;i++)add({x:l0.x+dx*i*step/d,y:l0.y+dy*i*step/d});cnt.textContent='Burns: '+st.b.length;S.redraw()};
   cvc.onpointerup=cvc.onpointerleave=function(){down=false};
   pqGo(box,'Assess the treatment',function(){var B=st.b,n=B.length;if(!n){cnt.innerHTML='<b>Place some burns first.</b>';return}
    var tot=0,cov=0;for(var th=0;th<2*Math.PI;th+=0.05){var r0=rR(c,th)+0.8,r1=rO(th)-0.4;for(var r=r0;r<=r1;r+=1){var px=Math.cos(th)*r,py=Math.sin(th)*r;tot++;for(var k=0;k<n;k++){if(Math.abs(B[k].x-px)<1.35&&Math.abs(B[k].y-py)<1.35&&Math.hypot(B[k].x-px,B[k].y-py)<1.35){cov++;break}}}}
    var C=cov/tot,rid=B.filter(function(b){return b.rid}).length,post=B.filter(function(b){return b.post}).length,light=B.filter(function(b){return b.I<0.7}).length,hot=B.filter(function(b){return b.I>1.4}).length;
    var rows=[['Burns',n],['Avascular retina covered',pqG(Math.round(C*100)+'%',C>=0.9?true:C>=0.75?'warn':false)],['Burns on vascularised retina behind the ridge',pqG(post,post?false:true)],['Burns on the ridge itself',pqG(rid,rid>n*0.05?'warn':true)],['Too light / too hot',light+' / '+hot]];
    var m='';if(C<0.9)m+='Skip areas are the main cause of laser failure in ROP: cover every part of the avascular retina, from the ridge to the ora, 360°, with burns half a burn width apart. ';
    if(post)m+='Do not treat vascularised retina behind the ridge: it is healthy, perfused retina. ';if(rid>n*0.05)m+='Avoid treating the ridge itself: it can bleed. Start just in front of it. ';
    if(light>n/3)m+='Many burns are too light to ablate the retina: increase the power until you see a grey-white burn. ';if(hot>n/5)m+='Very white burns can cause retinal or choroidal haemorrhage and rupture: reduce the power. ';
    done(m?(post||C<0.6?false:'warn'):true,pqTable(rows)+(m||'Near-confluent treatment of all the avascular retina. Real treatment of zone II ROP often needs 1,000 to 2,000 burns with a 20D or 28D lens and scleral depression to reach the ora, under sedation or anaesthesia with neonatal monitoring.'))})}
  pqRun(root,{cap:'Right eye fundus map centred on the disc. Grey: avascular retina beyond the ridge. Dashed circles: zone I and zone II; dotted line: ora serrata.',cases:CASES,draw:draw,hands:{laser:hand},init:function(S){S.st.b=[]}})};
