 /* ---------- Refraction: duochrome, Jackson cross-cylinder, best sphere and binocular balance ---------- */
 var LET='EFPTOZLDCNHRKVSU'.split('');
 function letters(n,seed){var s=seed||7,o=[];for(var i=0;i<n;i++){s=(s*9301+49297)%233280;o.push(LET[s%LET.length])}return o.join(' ')}
 /* accommodation amplitude (D) by age, Hofstetter average */
 function ampAge(a){return Math.max(0,18.5-0.3*a)}
 /* residual: E = lens still needed (D). Positive = plus needed (hyperopic / over-minused). Accommodation clears plus need up to amp. */
 function effE(E,amp){return E>0?Math.max(0,E-amp):E}
 function vaFromBlur(b){return clamp(-0.1+0.5*b,-0.1,1.3)} // logMAR
 function snellen(l){var d=Math.round(6*Math.pow(10,l)*10)/10;var t=[[5,'6/5'],[6,'6/6'],[7.5,'6/7.5'],[9,'6/9'],[12,'6/12'],[18,'6/18'],[24,'6/24'],[36,'6/36'],[60,'6/60']];for(var i=0;i<t.length;i++)if(d<=t[i][0]+0.01)return t[i][1];return 'worse than 6/60'}
 M.duochrome=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function make(p,P,hidden,onEnd){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,300);
   l.appendChild(el('p',{'class':'ss-meta'},'Black letters on red and green halves, as on a projector or digital chart. Original drawing; colours on a screen are only an approximation.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
   var lens=slider(pan,'Trial lens (sphere)',-8,8,0.25,P.start,fmtD,draw);
   var age,need,poor;if(!hidden){need=slider(pan,'Patient needs',-6,4,0.25,P.N,fmtD,draw);age=slider(pan,'Age',8,75,1,P.age,function(v){return v+' years (amplitude ≈ '+ampAge(v).toFixed(1)+' D)'},draw);poor=seg(pan,'Best vision',[[0,'6/6'],[1,'6/24 (cataract)']],0,draw)}
   var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);
   function st(){var N=need?need.get():P.N,A=ampAge(age?age.get():P.age),E=N-lens.get(),e=effE(E,A),pv=poor?poor.get():P.poor;return {N:N,E:E,e:e,acc:E>0&&A>0?Math.min(E,A):0,poor:pv}}
   function draw(){var x=cv.x,s=st();clear(cv,'#000');x.fillStyle='#d01818';x.fillRect(0,0,240,300);x.fillStyle='#129a3c';x.fillRect(240,0,240,300);
    var dR=Math.abs(s.e+0.25),dG=Math.abs(s.e-0.25),bR=(s.poor?3:0)+1+dR*10,bG=(s.poor?3:0)+1+dG*10;x.textAlign='center';x.textBaseline='middle';
    [[120,bR],[360,bG]].forEach(function(c){x.font='bold 34px Georgia,serif';blurText(x,'E Z',c[0],70,c[1],'#000');x.font='bold 24px Georgia,serif';blurText(x,'H O',c[0],150,c[1],'#000');x.lineWidth=4;
     [[c[0],235]].forEach(function(q){for(var i=0;i<3;i++){x.globalAlpha=1/(1+c[1]/6);x.strokeStyle='#000';x.beginPath();x.arc(q[0],q[1],14+i*14,0,7);x.stroke()}x.globalAlpha=1})});
    var d=dR-dG,th=s.poor?0.75:0.12,txt;
    if(Math.abs(s.E)<=0.75&&s.poor&&Math.abs(d)<1.2)txt='They look about the same.';else if(Math.abs(d)<th)txt='Both sides look the same.';else txt=(d<0?(P.cvd?'The left side':'The red side'):(P.cvd?'The right side':'The green side'))+' is clearer'+(Math.abs(d)>0.45?', much clearer.':'.');
    say.textContent=txt;
    var h='<p class="ss-meta" style="margin:6px 0 0"><b>RAM GAP:</b> Red clearer, Add Minus; Green clearer, Add Plus. Start from the red side (slightly fogged) and stop at the first "same", or the last lens with red slightly clearer.</p>';
    if(!hidden)h+='<p class="ss-meta" style="margin:4px 0 0">Still needed: '+fmtD(s.E)+(s.acc?'. The patient is accommodating '+s.acc.toFixed(2)+' D to clear the over-minus, so the chart can look equal even though the lens is too strong.':'.')+'</p>';
    ex.innerHTML=h}
   draw();if(onEnd){var b=btn('This is my end point','pri');pan.appendChild(b);var r=el('div');pan.appendChild(r);b.onclick=function(){onEnd(st(),lens.get(),r)}}}
  var C=[{t:'Young myope',h:'Student, 22; autorefraction −2.75 D. You start fogged at −2.00 D.',N:-2.50,age:22,start:-2.00},
   {t:'Hyperope at 30',h:'Teacher, 30; headaches with reading. Fogged start at +2.25 D.',N:1.50,age:30,start:2.25},
   {t:'Presbyope',h:'Retired man, 64; old glasses −1.50 D. Start at −0.50 D.',N:-1.25,age:64,start:-0.50},
   {t:'Colour-deficient man',h:'Electrician, 35, red-green colour deficient. Start at −3.25 D.',N:-4.00,age:35,start:-3.25,cvd:true},
   {t:'Over-minused start',h:'Boy, 15; was given −3.00 D elsewhere, complains of eye strain. You start at −3.00 D.',N:-2.25,age:15,start:-3.00},
   {t:'Cataract',h:'Woman, 72; nuclear cataract, best vision 6/24. Start at −0.25 D.',N:-1.00,age:72,start:-0.25,poor:1}];
  tabs(W,[['Explore (answer shown)',function(p){p.appendChild(el('p',null,'Change the trial lens and watch which side sharpens. Then make the patient younger and over-minus them: accommodation hides the error.'));make(p,{N:-2.00,age:25,start:-1.25,poor:0},false)}],
   ['Practise: 6 patients',function(p){p.appendChild(el('p',null,'The correct sphere is hidden. Change the lens in 0.25 D steps using the patient’s answers, then press "This is my end point".'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     make(area,{N:c.N,age:c.age,start:c.start,poor:c.poor||0,cvd:c.cvd},true,function(s,L,r){var E=s.E;var ok=E<=0.001&&E>=-0.251,tx;
      if(c.poor)tx='With 6/24 vision the duochrome is blunt: steps of 0.50 D or more are hard to judge. Confirm with ±0.50 D lenses or a pinhole and do not chase small changes.';
      else if(E>0.001)tx='Over-minused by '+E.toFixed(2)+' D. '+(c.age<45?'At '+c.age+' the patient can accommodate it away, so "same" or even a sharp chart does not prove you are right. Approach from the plus side and stop at the first "same".':'');
      else if(E<-0.251)tx='Under-corrected: '+fmtD(E)+' still needed. Red should no longer be clearly better at the end point.';else tx='Good end point: equal, or red only just clearer.';
      if(c.cvd)tx+=' The duochrome works in colour deficiency because it depends on wavelength, not on naming colours: ask about "left" and "right".';
      fb(r,ok||(c.poor&&Math.abs(E)<=0.5)?'ok':'no','<b>Your lens '+fmtD(L)+'; correct '+fmtD(c.N)+'.</b> '+tx)})});p.appendChild(area)}]]);
 };
 /* ----- Jackson cross-cylinder ----- */
 function pvec(S,C,A){var a=A*Math.PI/90;return {M:S+C/2,J0:-C/2*Math.cos(a),J45:-C/2*Math.sin(a)}}
 function fromVec(M,J0,J45){var C=-2*Math.hypot(J0,J45),A=C===0?180:(Math.atan2(-J45*2/C*1,-J0*2/C)*90/Math.PI);A=Math.round(((A%180)+180)%180);if(A===0)A=180;return {S:M-C/2,C:C,A:A}}
 function rxTxt(S,C,A){return fmtD(S).replace(' D','')+(Math.abs(C)<0.01?' DS':' / '+fmtD(C).replace(' D','')+' × '+A)}
 M.jcc=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function make(p,P,hidden,onEnd){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,330);
   l.appendChild(el('p',{'class':'ss-meta'},'Left: the cross-cylinder over the trial lens, as you see it facing the patient (red dots = minus axis, white dots = plus axis). Right: the round target in position 1 and position 2.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
   var mode=seg(pan,'Check',[['axis','Axis (straddle)'],['power','Power (on axis)']],'axis',draw);
   var jp=seg(pan,'Cross-cylinder',[[0.25,'±0.25'],[0.5,'±0.50']],0.25,draw);
   var keep=seg(pan,'Keep the spherical equivalent',[[1,'Yes'],[0,'No']],1,null);
   var sph=slider(pan,'Sphere',-8,6,0.25,P.L[0],fmtD,draw);var lastC=P.L[1];
   var cyl=slider(pan,'Cylinder',-5,0,0.25,P.L[1],fmtD,function(){if(keep.get()){var d=cyl.get()-lastC;sph.set(Math.round((sph.get()-d/2)*4)/4)}lastC=cyl.get();draw()});
   var ax=slider(pan,'Axis',5,180,5,P.L[2],function(v){return v+'°'},draw);
   var ts;if(!hidden){pan.appendChild(el('div',{'class':'ss-meta'},'Patient’s true refraction: '+rxTxt(P.T[0],P.T[1],P.T[2])))}
   var say=el('div',{'class':'ss-say'});pan.appendChild(say);var cr=el('div',{'class':'ss-row'});var cb=btn('Coach');cb.setAttribute('aria-pressed','true');cr.appendChild(cb);pan.appendChild(cr);var co=el('div',{'class':'ss-fb info'});pan.appendChild(co);var coachOn=true;cb.onclick=function(){coachOn=!coachOn;cb.setAttribute('aria-pressed',coachOn?'true':'false');draw()};var ex=el('div');pan.appendChild(ex);
   function blurs(){var t=pvec(P.T[0],P.T[1],P.T[2]),L=pvec(sph.get(),cyl.get(),ax.get()),p2=jp.get(),A=ax.get(),m=mode.get();
    var th1=m==='axis'?A+45:A,th2=m==='axis'?A-45:A+90;function j(th){var a=th*Math.PI/90;return [p2*Math.cos(a),p2*Math.sin(a)]}
    var dM=t.M-L.M,d0=t.J0-L.J0,d45=t.J45-L.J45;function b(th){var q=j(th);return Math.hypot(dM*0.8,Math.hypot(d0-q[0],d45-q[1])*1.6)}
    return {b1:b(th1),b2:b(th2),th1:th1,th2:th2,res:Math.hypot(d0,d45)*2,dM:dM}}
   function draw(){var x=cv.x,B=blurs(),A=ax.get();clear(cv,'#f4f6f9');
    // trial lens with JCC
    var cx=120,cy=150;x.fillStyle='#dbe7f3';x.beginPath();x.arc(cx,cy,92,0,7);x.fill();x.strokeStyle='#53657a';x.lineWidth=3;x.stroke();x.lineWidth=1;
    x.font='10px system-ui,sans-serif';x.fillStyle='#53657a';x.textAlign='center';[0,30,60,90,120,150].forEach(function(d){var a=d*Math.PI/180;x.fillText(d===0?'180':d,cx+Math.cos(a)*104,cy-Math.sin(a)*104+3)});
    function axLine(d,col,w){var a=d*Math.PI/180;x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(cx-Math.cos(a)*88,cy+Math.sin(a)*88);x.lineTo(cx+Math.cos(a)*88,cy-Math.sin(a)*88);x.stroke();x.lineWidth=1}
    axLine(A,'#1D4E89',3);var th=B.th1;function dots(d,col){var a=d*Math.PI/180;[-1,1].forEach(function(s){[38,62].forEach(function(r){x.fillStyle=col;x.strokeStyle='#333';x.beginPath();x.arc(cx+s*Math.cos(a)*r,cy-s*Math.sin(a)*r,6,0,7);x.fill();x.stroke()})})}
    dots(th,'#e03030');dots(th+90,'#fff');var ha=(mode.get()==='axis'?A:A+45)*Math.PI/180;x.strokeStyle='#8a5a2b';x.lineWidth=5;x.beginPath();x.moveTo(cx+Math.cos(ha)*92,cy-Math.sin(ha)*92);x.lineTo(cx+Math.cos(ha)*130,cy-Math.sin(ha)*130);x.stroke();x.lineWidth=1;
    x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.fillText('Position 1 (red dots shown)',cx,22);x.fillText('cylinder axis: blue line; handle: brown',cx,316);
    // targets
    [[340,90,B.b1,'1'],[340,235,B.b2,'2']].forEach(function(t){x.fillStyle='#fff';x.fillRect(t[0]-75,t[1]-60,150,120);x.strokeStyle='#c9d6e6';x.strokeRect(t[0]-75,t[1]-60,150,120);x.textAlign='center';x.textBaseline='middle';
     x.font='bold 22px Georgia,serif';blurText(x,'O C D',t[0],t[1]-20,1+t[2]*9,'#111');x.font='bold 15px Georgia,serif';blurText(x,'Z H N',t[0],t[1]+16,1+t[2]*9,'#111');x.textBaseline='alphabetic';
     x.fillStyle='#1D4E89';x.font='bold 13px system-ui,sans-serif';x.fillText('Position '+t[3],t[0],t[1]+52)});
    var d=B.b1-B.b2,txt;if(Math.abs(d)<0.03)txt='One and two look the same.';else txt=(d<0?'One':'Two')+' is better'+(Math.abs(d)>0.25?', clearly.':', just.');say.textContent=txt;
    // coach: what this answer means and what to change next (it reads only the patient's answer, never the hidden prescription)
    [mode.row,ax.row,cyl.row,sph.row].forEach(function(r){r.style.boxShadow='';r.style.borderRadius=''});function hl(r){if(coachOn){r.style.boxShadow='0 0 0 3px #f9a825';r.style.borderRadius='8px'}}
    var ct='',eq=Math.abs(d)<0.03,p1=d<0,big=Math.abs(d)>0.25;
    if(mode.get()==='axis'){if(eq){ct='<b>Equal:</b> the axis is right. Now check the power: choose <b>Power (on axis)</b>.';hl(mode.row)}
     else{var red=p1?B.th1:B.th2,step=big?15:5,na=((A+(p1?step:-step))%180+180)%180||180;ct='<b>'+(p1?'One':'Two')+' is better:</b> its red dots (minus axis) sit at '+(((red%180)+180)%180||180)+'°. Turn the cylinder axis towards them by about '+step+'° (to '+na+'°), then ask again. '+(big?'A clear preference: take a bigger step.':'Only just better: small steps now.');hl(ax.row)}}
    else{var cv0=cyl.get();if(eq){ct='<b>Equal:</b> the cylinder power is right. Recheck the best sphere, then finish.';hl(sph.row)}
     else if(p1){ct='<b>One is better</b> (red dots, the minus axis, lie along the cylinder axis): add −0.25 D of cylinder'+(keep.get()?' (the sphere moves +0.25 D for each −0.50 D added, keeping the spherical equivalent).':'.');hl(cyl.row)}
     else{ct=cv0>-0.26?'<b>Two is better with almost no cylinder left:</b> take the cylinder out; this eye may need none.':'<b>Two is better</b> (white dots, the plus axis, lie along the cylinder axis): reduce the cylinder by 0.25 D.';hl(cyl.row)}}
    co.style.display=coachOn?'':'none';co.innerHTML='<span class="ss-meta" style="display:block">Coach: next step</span>'+ct;
    var h='<p class="ss-meta" style="margin:6px 0 0">';if(mode.get()==='axis')h+='Axis: turn the cylinder axis towards the red dots (minus axis) of the better position, 5–15° at a time, until the two look the same.';
    else h+='Power: red dots on the axis better = add −0.25 D cylinder; white dots better = reduce the cylinder. Keep the spherical equivalent: +0.25 D sphere for each −0.50 D of cylinder added.';
    h+=' Before each check, make sure the best sphere is right (the target should be clear and the round letters equally blurred in both positions when the lens is right).</p>';
    if(!hidden)h+='<p class="ss-meta" style="margin:4px 0 0">In position 1 the red dots sit at '+((B.th1%180+180)%180||180)+'°. Remaining cylinder error: '+B.res.toFixed(2)+' D.</p>';ex.innerHTML=h}
   draw();if(onEnd){var b=btn('This is my final prescription','pri');pan.appendChild(b);var r=el('div');pan.appendChild(r);b.onclick=function(){onEnd(sph.get(),cyl.get(),ax.get(),r)}}}
  var C=[{t:'Axis off by 15°',h:'Woman, 30; autorefractor axis is unreliable.',T:[0,-1.00,180],L:[0,-1.00,165]},
   {t:'Against-the-rule',h:'Man, 66, pseudophakic; old glasses.',T:[-1.25,-1.50,90],L:[-1.50,-1.00,75]},
   {t:'Too little cylinder',h:'Student, 19; oblique astigmatism.',T:[1.00,-1.50,45],L:[0.75,-1.00,45]},
   {t:'Axis near 180',h:'Man, 40; high with-the-rule astigmatism.',T:[-0.50,-2.50,10],L:[-0.75,-2.00,175]},
   {t:'Cylinder that is not there',h:'Boy, 12; autorefractor shows a small cylinder.',T:[-1.75,0,180],L:[-1.50,-0.50,90]},
   {t:'Hidden cylinder',h:'Clerk, 35; sees 6/9 with sphere alone. Search at 90/180 and 45/135 with the power check.',T:[-0.25,-0.75,135],L:[-0.50,0,90]}];
  tabs(W,[['Explore (answer shown)',function(p){p.appendChild(el('p',null,'Refine the axis first, then the power. The true prescription is shown so that you can see why each answer comes out as it does.'));make(p,{T:[-1.00,-1.25,30],L:[-1.25,-0.75,15]},false)}],
   ['Practise: 6 patients',function(p){p.appendChild(el('p',null,'The true cylinder is hidden. Start from the lens in the trial frame, refine axis then power, and submit.'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h+' Trial frame: '+rxTxt(c.L[0],c.L[1],c.L[2])+'.'));
     make(area,{T:c.T,L:c.L},true,function(S,Cy,A,r){var t=c.T,dC=Math.abs(Cy-t[1]),dA=Math.min(Math.abs(A-t[2]),180-Math.abs(A-t[2])),tol=Math.abs(t[1])>=1?5:10,se=Math.abs((S+Cy/2)-(t[0]+t[1]/2));
      var okC=dC<0.26,okA=t[1]===0?Math.abs(Cy)<0.26:(dA<=tol),okS=se<0.26;
      fb(r,okC&&okA&&okS?'ok':'no','<b>Yours: '+rxTxt(S,Cy,A)+'. True: '+rxTxt(t[0],t[1],t[2])+'.</b> Cylinder '+(okC?'✔':'✘')+', axis '+(okA?'✔':'✘ (allow ±'+tol+'° for this power)')+', spherical equivalent '+(okS?'✔':'✘ (keep the SE as you change the cylinder)')+'.'+(t[1]===0?' There was no cylinder: when the power check keeps saying "reduce", take the cylinder out.':''))})});p.appendChild(area)}]]);
 };
 /* ----- Best sphere and binocular balance (subjective refraction routine) ----- */
 M.subjective=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var C=[{t:'Young myope',h:'Engineer, 24.',T:[-2.50,-2.25],start:[-1.75,-1.50],age:24},{t:'Hyperope, latent part',h:'Teacher, 32; headaches.',T:[1.25,1.75],start:[2.25,2.50],age:32},
   {t:'Unequal monocular result',h:'Banker, 38. Your monocular findings: R −3.25, L −2.75. Balance them.',T:[-3.00,-2.75],start:[-3.25,-2.75],age:38,bal:true},
   {t:'Presbyope',h:'Shopkeeper, 58.',T:[0.75,0.50],start:[1.50,1.25],age:58}];
  function eyeBlur(E,amp){return Math.abs(effE(E,amp))}
  function chartDraw(cv,rows,dual){var x=cv.x;clear(cv,'#fff');x.textAlign='center';x.textBaseline='middle';var sizes=[[40,'6/60'],[30,'6/36'],[24,'6/24'],[20,'6/18'],[16,'6/12'],[13,'6/9'],[10,'6/6'],[8,'6/5']];
   rows.forEach(function(R,k){var y=R.y;sizes.forEach(function(s,i){if(i<R.from)return;var fs=s[0];y+=fs/2;if(y>R.max)return;x.font='bold '+fs+'px Georgia,serif';blurText(x,letters(Math.min(5,i+1),i*7+k),230,y,0.4+R.b*12,'#111');x.fillStyle='#9aa7b6';x.font='10px system-ui,sans-serif';x.globalAlpha=1;x.fillText(s[1],440,y);y+=fs/2+9})});
   if(dual){x.strokeStyle='#c9d6e6';x.beginPath();x.moveTo(20,160);x.lineTo(460,160);x.stroke();x.fillStyle='#5f6b7a';x.font='11px system-ui,sans-serif';x.textAlign='left';x.fillText('Upper chart: right eye (3Δ base down)',10,14);x.fillText('Lower chart: left eye (3Δ base up)',10,174)}}
  tabs(W,[['Practise the routine',function(p){
   p.appendChild(el('p',null,'Each eye: fog, then reduce plus in 0.25 D steps to the most plus (least minus) for best vision. Then balance the two eyes with prism dissociation and finish binocularly.'));
   var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h+' Age '+c.age+'.'));var amp=ampAge(c.age);
    var wrap=el('div',{'class':'ss-wrap'});area.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,320);var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
    var stage=seg(pan,'Stage',[['R','1. Right eye'],['L','2. Left eye'],['B','3. Balance'],['U','4. Binocular finish']],'R',draw);
    var lr=slider(pan,'Right lens',-8,6,0.25,c.start[0],fmtD,draw),ll=slider(pan,'Left lens',-8,6,0.25,c.start[1],fmtD,draw);
    var fog=seg(pan,'Fog (+0.75 D both, stage 3)',[[0,'Off'],[1,'On']],0,draw);
    var say=el('div',{'class':'ss-say'});pan.appendChild(say);var tip=el('div',{'class':'ss-meta'});pan.appendChild(tip);
    var fin=btn('Submit final prescription','pri');pan.appendChild(fin);var res=el('div');pan.appendChild(res);
    function E(eye){var t=eye==='R'?c.T[0]:c.T[1],lens=(eye==='R'?lr:ll).get()+(fog.get()&&stage.get()==='B'?0.75:0);return t-lens}
    function draw(){var s=stage.get(),bR,bL;
     if(s==='R'||s==='L'){var b=eyeBlur(E(s),amp);var va=vaFromBlur(b);chartDraw(cv,[{y:30,b:b,from:0,max:310}]);say.textContent='('+(s==='R'?'left':'right')+' eye covered) I can read down to '+snellen(va)+'.';
      tip.innerHTML='Fog first (add plus until vision is about 6/12), then reduce plus 0.25 D at a time. Stop at the most plus that gives the best line: if a step of minus only makes letters smaller and blacker, do not give it.'}
     else if(s==='B'){var amB=fog.get()?0:amp;bR=eyeBlur(E('R'),amB);bL=eyeBlur(E('L'),amB);chartDraw(cv,[{y:40,b:bR,from:3,max:150},{y:200,b:bL,from:3,max:310}],true);
      var d=bR-bL;say.textContent=!fog.get()?'Please fog both eyes first.':(Math.abs(d)<0.12?'Top and bottom look equally blurred.':(d<0?'The top one':'The bottom one')+' is clearer.');
      tip.innerHTML='With both eyes fogged by +0.75 D and dissociated by vertical prism, add +0.25 D to the eye that sees more clearly until both are equal. If they never become equal, leave the dominant eye slightly clearer.'}
     else{var b2=Math.min(eyeBlur(E('R'),amp),eyeBlur(E('L'),amp))*0.8+Math.max(eyeBlur(E('R'),amp),eyeBlur(E('L'),amp))*0.2;chartDraw(cv,[{y:30,b:b2,from:0,max:310}]);say.textContent='(both eyes open) I can read down to '+snellen(vaFromBlur(b2))+'.';
      tip.innerHTML='Remove the fog and reduce plus equally in both eyes, 0.25 D at a time, to the best binocular vision. Binocular vision usually allows a little more plus than each eye alone.'}}
    fin.onclick=function(){var eR=c.T[0]-lr.get(),eL=c.T[1]-ll.get();function j(e){return Math.abs(e)<0.13?'✔ correct':e>0?'✘ '+e.toFixed(2)+' D too much minus (or too little plus)':'✘ '+(-e).toFixed(2)+' D too little minus (or too much plus)'}
     fb(res,Math.abs(eR)<0.13&&Math.abs(eL)<0.13?'ok':'no','<b>Right '+fmtD(lr.get())+': '+j(eR)+'. Left '+fmtD(ll.get())+': '+j(eL)+'.</b> True: R '+fmtD(c.T[0])+', L '+fmtD(c.T[1])+'.'+(c.age<40?' Under 40, accommodation hides over-minus: the fog and the "most plus for best vision" rule protect you.':''))};
    draw()});p.appendChild(area)}]]);
 };
