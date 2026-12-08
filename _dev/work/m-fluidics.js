 /* ---------- Phaco fluidics and surge ---------- */
 M.fluidics=function(root){css();
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  var PRE=[
   {t:'Sculpting',p:{h:80,q:24,v:90,pump:'peri',tube:'std',tip:'std',wound:'tight'},d:'Low vacuum and flow: the tip should not grab the nucleus while you groove.'},
   {t:'Quadrant removal / chop',p:{h:95,q:32,v:400,pump:'peri',tube:'std',tip:'std',wound:'tight'},d:'High vacuum to hold fragments; the bottle must be high enough to cover the surge.'},
   {t:'Unsafe: low bottle, high vacuum',p:{h:45,q:38,v:580,pump:'peri',tube:'std',tip:'std',wound:'leaky'},d:'A recipe for surge and chamber collapse. Try it, then fix it.'},
   {t:'Weak zonules (PXF)',p:{h:70,q:22,v:250,pump:'peri',tube:'low',tip:'small',wound:'tight'},d:'Low and slow: lower flow and vacuum, low-compliance tubing, small-bore tip, moderate bottle.'},
   {t:'Venturi pump',p:{h:95,q:30,v:300,pump:'venturi',tube:'std',tip:'std',wound:'tight'},d:'Venturi sets vacuum directly: fast followability, so chamber stability depends on the infusion.'}
  ];
  var P={h:90,q:30,v:400,pump:'peri',tube:'std',tip:'std',wound:'tight'};
  var S={P:40,vac:0,occ:false,t:0,hist:[],brk:null,minP:99,log:[],run:true};
  var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  PRE.forEach(function(r,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+r.t+'</b><br><span class="ss-meta">'+r.d+'</span>');b.onclick=function(){for(var k in r.p)P[k]=r.p[k];S.P=30;S.vac=0;S.occ=false;S.brk=null;S.log=[];[].forEach.call(list.children,function(x,j){x.setAttribute('aria-current',j===i?'true':'false')});ui()};list.appendChild(b)});
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);
  var left=el('div');g.appendChild(left);
  var ac=canvas(left,500,230);var ch=canvas(left,500,250);
  left.appendChild(el('p',{'class':'ss-meta'},'Top: a section through the front of the eye; the chamber deepens or shallows with eye pressure. Bottom: the last 10 seconds of eye pressure (blue) and line vacuum (orange). A teaching model of a gravity-fed system, not a particular machine.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);
  var ctr=el('div');pan.appendChild(ctr);var occB,read,msg;
  function sl(lbl,key,min,max,step,unit,fmt){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));var i=el('input',{type:'range',min:min,max:max,step:step,value:P[key],'aria-label':lbl});var v=el('span',{'class':'ss-val'});
   function up(){v.textContent=(fmt?fmt(+i.value):i.value)+' '+unit}i.oninput=function(){P[key]=+i.value;up()};up();r.appendChild(i);r.appendChild(v);ctr.appendChild(r)}
  function seg(lbl,key,opts){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));opts.forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':P[key]===o[0]?'true':'false'},o[1]);b.onclick=function(){P[key]=o[0];ui()};r.appendChild(b)});ctr.appendChild(r)}
  function ui(){ctr.innerHTML='';
   sl('Bottle height','h',30,130,5,'',function(x){return x+' cm ≈ '+Math.round(x*0.7356)+' mmHg'});
   if(P.pump==='peri')sl('Aspiration flow','q',10,50,1,'cc/min');
   sl(P.pump==='peri'?'Vacuum limit':'Vacuum (set)','v',0,600,10,'mmHg');
   seg('Pump','pump',[['peri','Peristaltic'],['venturi','Venturi']]);
   seg('Tubing','tube',[['std','Standard'],['low','Low-compliance']]);
   seg('Phaco tip','tip',[['std','Standard bore'],['small','Small bore']]);
   seg('Wounds','wound',[['tight','Tight'],['leaky','Leaky']]);
   var r=el('div',{'class':'ss-row'});occB=el('button',{'class':'ss-b pri',type:'button'},S.occ?'Break occlusion':'Occlude the tip');occB.onclick=function(){if(S.occ){S.occ=false;S.brk={t:S.t,P0:S.P,vac:S.vac};S.minP=S.P}else{S.occ=true;S.brk=null}occB.textContent=S.occ?'Break occlusion':'Occlude the tip'};r.appendChild(occB);
   var pz=el('button',{'class':'ss-b',type:'button'},S.run?'Pause':'Run');pz.onclick=function(){S.run=!S.run;pz.textContent=S.run?'Pause':'Run'};r.appendChild(pz);ctr.appendChild(r);
   read=el('div',{style:'font-size:14.5px;margin:6px 0'});ctr.appendChild(read);msg=el('div');ctr.appendChild(msg)}
  // model constants (teaching values)
  function step(dt){var Pb=P.h*0.7356,Rin=30,Rleak=P.wound==='tight'?700:110,Ce=0.005,Ct=P.tube==='std'?0.003:0.0012,Rtip=P.tip==='std'?400:650;
   var Qin=Math.max(0,(Pb-S.P)/Rin),Qleak=Math.max(0,S.P)/Rleak,Qtip=0;
   if(P.pump==='peri'){var Qp=P.q/60;Qtip=S.occ?0:Math.max(0,(S.P+S.vac)/Rtip);var Qpump=(S.vac>=P.v&&Qtip<Qp)?Qtip:Qp;
     S.vac+=(Qpump-Qtip)/Ct*dt;if(S.vac<0)S.vac=0;if(S.vac>P.v)S.vac=P.v}
   else{S.vac+=(P.v-S.vac)/0.15*dt;Qtip=S.occ?0:Math.max(0,(S.P+S.vac)/Rtip)}
   S.P+=(Qin-Qtip-Qleak)/Ce*dt;if(S.P<-4)S.P=-4;S.t+=dt;S.Qtip=Qtip}
  var last=performance.now(),acc=0;
  function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;if(S.run){var n=Math.ceil(dt/0.0005);for(var i=0;i<n;i++)step(dt/n);
    S.hist.push([S.t,S.P,S.vac]);while(S.hist.length&&S.hist[0][0]<S.t-10)S.hist.shift();
    if(S.brk){S.minP=Math.min(S.minP,S.P);if(S.t-S.brk.t>1.5){report();S.brk=null}}}
   draw();requestAnimationFrame(loop)}
  function report(){var b=S.brk,m=S.minP,cls,t;
   if(m<=0){cls='no';t='<b>Surge: the chamber collapsed.</b> Pressure fell from '+Math.round(b.P0)+' to '+Math.max(0,Math.round(m))+' mmHg when '+Math.round(b.vac)+' mmHg of line vacuum was released. The posterior capsule bounces towards the tip: this is how capsules break.'}
   else if(m<8){cls='warn';t='<b>Surge: the chamber shallowed.</b> Pressure dipped from '+Math.round(b.P0)+' to '+Math.round(m)+' mmHg after the occlusion broke.'}
   else{cls='ok';t='<b>Stable.</b> Pressure dipped only from '+Math.round(b.P0)+' to '+Math.round(m)+' mmHg when the occlusion broke.'}
   var fix=[];if(m<8){if(P.h<90)fix.push('raise the bottle');if(P.v>300)fix.push('lower the vacuum limit');if(P.tube==='std')fix.push('use low-compliance tubing');if(P.tip==='std')fix.push('use a small-bore tip');if(P.wound==='leaky')fix.push('seal the wounds');if(P.pump==='peri'&&P.q>34)fix.push('reduce the flow')}
   if(fix.length)t+=' To reduce surge: '+fix.join(', ')+'.';S.last={cls:cls,t:t};msg.innerHTML='<div class="ss-fb '+cls+'">'+t+'</div>'}
  function draw(){var x=ac.x,W=ac.w,H=ac.h;x.clearRect(0,0,W,H);x.fillStyle='#0c0f14';x.fillRect(0,0,W,H);
   var depth=clamp((S.P+4)/48,0.04,1.15);// fraction of normal depth
   var base=170,cxp=W/2;// iris plane at y=base
   // cornea: dome whose apex height depends on depth
   var apex=base-120*depth;
   x.strokeStyle='#9fd3ff';x.lineWidth=6;x.beginPath();x.moveTo(40,base);x.quadraticCurveTo(cxp,apex-(apex<base-20?60*depth:10),W-40,base);x.stroke();
   // chamber fluid
   x.fillStyle='rgba(120,190,255,.16)';x.beginPath();x.moveTo(46,base);x.quadraticCurveTo(cxp,apex-(apex<base-20?60*depth:10)+6,W-46,base);x.closePath();x.fill();
   // iris and lens
   x.fillStyle='#7a5536';x.fillRect(40,base,150,10);x.fillRect(W-190,base,150,10);
   var lensY=base+8-(S.P<5?(5-S.P)*3:0);x.fillStyle='rgba(230,210,160,.85)';x.beginPath();x.ellipse(cxp,lensY+30,120,34,0,0,2*Math.PI);x.fill();
   x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1.5;x.beginPath();x.ellipse(cxp,lensY+30,120,34,0,0,2*Math.PI);x.stroke();
   // phaco tip
   x.strokeStyle='#d0d6de';x.lineWidth=7;x.beginPath();x.moveTo(W-30,base-70);x.lineTo(cxp+30,base-12);x.stroke();
   if(S.occ){x.fillStyle='#f2c14e';x.beginPath();x.arc(cxp+26,base-8,9,0,2*Math.PI);x.fill()}
   x.fillStyle='#fff';x.font='bold 15px sans-serif';x.fillText('Eye pressure '+Math.max(0,Math.round(S.P))+' mmHg',14,24);x.fillText('Line vacuum '+Math.round(S.vac)+' mmHg',14,46);
   var stt=S.P<=0?'CHAMBER COLLAPSED':S.P<8?'Chamber shallow':S.P>65?'Pressure high':'Chamber stable';x.fillStyle=S.P<=0?'#ff6b6b':S.P<8?'#ffcf5a':S.P>65?'#ffcf5a':'#7ee2a8';x.fillText(stt,W-200,24);
   x.fillStyle='rgba(255,255,255,.7)';x.font='13px sans-serif';x.fillText(S.occ?'Tip occluded: vacuum building':'Tip open',W-200,46);
   // chart
   var c=ch.x,w=ch.w,h=ch.h;c.clearRect(0,0,w,h);c.fillStyle='#0c0f14';c.fillRect(0,0,w,h);
   function yP(v){return h-28-(v/100)*(h-48)}function yV(v){return h-28-(v/600)*(h-48)}
   c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;[0,25,50,75,100].forEach(function(v){c.beginPath();c.moveTo(40,yP(v));c.lineTo(w-40,yP(v));c.stroke()});
   c.fillStyle='rgba(120,190,255,.9)';c.font='11px sans-serif';[0,25,50,75,100].forEach(function(v){c.fillText(v,8,yP(v)+4)});
   c.fillStyle='rgba(255,170,80,.9)';[0,300,600].forEach(function(v){c.fillText(v,w-34,yV(v)+4)});
   c.fillStyle='rgba(255,255,255,.6)';c.fillText('mmHg (eye)',40,14);c.fillText('mmHg (vacuum)',w-120,14);
   c.strokeStyle='rgba(255,90,90,.6)';c.setLineDash([4,4]);c.beginPath();c.moveTo(40,yP(0));c.lineTo(w-40,yP(0));c.stroke();c.setLineDash([]);
   function tx(t){return 40+(t-(S.t-10))/10*(w-80)}
   function plot(i,col,yf){c.strokeStyle=col;c.lineWidth=2.2;c.beginPath();S.hist.forEach(function(p,k){var X=tx(p[0]),Y=yf(p[i]);k?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke()}
   plot(1,'#6ab8ff',yP);plot(2,'#ffaa50',yV);
   if(read)read.innerHTML='Steady pressure with the tip open depends on bottle height minus the pressure lost to flow. Pressure: <b>'+Math.round(S.P)+'</b> mmHg · vacuum: <b>'+Math.round(S.vac)+'</b> mmHg'}
  ui();requestAnimationFrame(loop)};
