 /* ---------- Maddox rod, double Maddox rod and Maddox wing ---------- */
 function glowDot(x,cx,cy,r,col){var g=x.createRadialGradient(cx,cy,0,cx,cy,r*4);g.addColorStop(0,col);g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r*4,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,r*0.8,0,7);x.fill()}
 function glowLine(x,x1,y1,x2,y2,col,w){x.save();x.lineCap='round';x.strokeStyle=col;x.globalAlpha=0.25;x.lineWidth=w*4;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();x.globalAlpha=0.6;x.lineWidth=w*2;x.stroke();x.globalAlpha=1;x.lineWidth=w;x.strokeStyle='#ffd0d0';if(col!=='#ff2a2a')x.strokeStyle='#fff';x.stroke();x.restore()}
 function hName(h){return Math.abs(h)<0.5?'orthophoria (horizontal)':(h>0?'esophoria ':'exophoria ')+Math.abs(h)+'Δ'}
 function vName(v){return Math.abs(v)<0.5?'no vertical phoria':(v>0?'right hyperphoria ':'left hyperphoria ')+Math.abs(v)+'Δ'}
 function makeRod(parent,st,hidden){
  var wrap=el('div',{'class':'ss-wrap'});parent.appendChild(wrap);var left=el('div');wrap.appendChild(left);var cv=canvas(left,480,320);
  left.appendChild(el('p',{'class':'ss-meta'},'What the patient sees at 6 m: the spot light (seen by the eye without the rod) and the red line (seen through the rod).'));
  var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
  pan.appendChild(el('div',{'class':'ss-h'},'Set up the test'));
  var rods=seg(pan,'Rods',[['h','Horizontal (line vertical)'],['v','Vertical (line horizontal)']],'h',draw);
  var eye=seg(pan,'Rod over',[['R','Right eye'],['L','Left eye']],'R',draw);
  pan.appendChild(el('div',{'class':'ss-h'},'Prism in front of the rod eye'));
  var base=seg(pan,'Base',[['BO','Out'],['BI','In'],['BU','Up'],['BD','Down']],'BO',draw);
  var pr=slider(pan,'Strength',0,30,1,0,function(v){return v+'Δ'},draw);
  var dh,dv;if(!hidden){pan.appendChild(el('div',{'class':'ss-h'},'The patient (hidden in Practise)'));
   dh=slider(pan,'Horizontal',-25,25,1,st.H,function(v){return v===0?'ortho':(v>0?'eso ':'exo ')+Math.abs(v)+'Δ'},draw);
   dv=slider(pan,'Vertical',-10,10,1,st.V,function(v){return v===0?'none':(v>0?'R hyper ':'L hyper ')+Math.abs(v)+'Δ'},draw)}
  var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);
  function eff(){var H=dh?dh.get():st.H,V=dv?dv.get():st.V,P=pr.get(),b=base.get(),e=eye.get();
   var h=H-(b==='BO'?P:b==='BI'?-P:0);var c=0;if(b==='BD')c=e==='R'?P:-P;if(b==='BU')c=e==='L'?P:-P;return {H:H,V:V,h:h,v:V-c,side:e==='R'?1:-1}}
  function draw(){var x=cv.x,E=eff(),k=8;clear(cv,'#07090d');
   x.fillStyle='#1a1f28';x.fillRect(0,250,480,70);x.fillStyle='#5f6b7a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Patient’s view',10,18);
   var cx=240,cy=150;
   if(rods.get()==='h'){var lx=clamp(cx+E.h*E.side*k,6,474);glowLine(x,lx,10,lx,310,'#ff2a2a',3)}
   else{var ly=clamp(cy+E.v*E.side*k,6,314);glowLine(x,10,ly,470,ly,'#ff2a2a',3)}
   glowDot(x,cx,cy,5,'rgba(255,255,230,0.9)');
   var t,o=rods.get()==='h'?E.h*E.side:E.v*E.side;
   if(Math.abs(o)<0.5)t='The red line runs straight through the light.';
   else if(rods.get()==='h')t='The red line is to the '+(o>0?'right':'left')+' of the light'+(Math.abs(o)>12?', well away from it.':'.');
   else t='The red line is '+(o>0?'below':'above')+' the light'+(Math.abs(o)>6?', well away from it.':'.');
   say.textContent=t;
   var s='<p class="ss-meta" style="margin:6px 0 0">';
   if(rods.get()==='h')s+='Line on the same side as the rod eye = uncrossed = <b>eso</b>; on the other side = crossed = <b>exo</b>. Add base out for eso, base in for exo, until the line runs through the light.';
   else s+='The rod eye’s line appears <b>below</b> the light when the rod eye is the <b>higher</b> eye (an eye that turns up sees its image lower). Add base down over the higher eye (or base up over the lower eye) until the line runs through the light.';
   s+='</p>';if(!hidden)s+='<p class="ss-meta" style="margin:4px 0 0">Hidden answer: '+hName(E.H)+'; '+vName(E.V)+'. A Maddox rod dissociates the eyes, so it cannot tell a phoria from a tropia: do a cover test.</p>';
   ex.innerHTML=s}
  draw();return {draw:draw,get:eff}}
 function makeDmr(parent,st,hidden){
  var wrap=el('div',{'class':'ss-wrap'});parent.appendChild(wrap);var left=el('div');wrap.appendChild(left);var cv=canvas(left,480,320);
  left.appendChild(el('p',{'class':'ss-meta'},'Red rod over the right eye, white rod over the left, both with the rods vertical, so each eye sees a horizontal line. A small vertical prism keeps the lines apart.'));
  var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
  pan.appendChild(el('div',{'class':'ss-h'},'Turn each rod until its line looks level'));
  function f(v){return v===0?'0° (rod vertical)':Math.abs(v)+'° top '+(v>0?'out (towards the temple)':'in (towards the nose)')}
  var rr=slider(pan,'Right (red) rod',-20,20,1,0,f,draw),rl=slider(pan,'Left (white) rod',-20,20,1,0,f,draw);
  var tr,tl;if(!hidden){pan.appendChild(el('div',{'class':'ss-h'},'The patient (hidden in Practise)'));
   function g(v){return v===0?'none':Math.abs(v)+'° '+(v>0?'excyclotorsion':'incyclotorsion')}
   tr=slider(pan,'Right eye',-15,15,1,st.R||0,g,draw);tl=slider(pan,'Left eye',-15,15,1,st.L||0,g,draw)}
  var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);
  function draw(){var x=cv.x;clear(cv,'#07090d');var R=tr?tr.get():st.R||0,L=tl?tl.get():st.L||0;
   var aR=R-rr.get(),aL=rl.get()-L;// counter-clockwise tilt in the patient's view
   function line(y,a,col){var d=a*Math.PI/180,c=Math.cos(d)*200,s=Math.sin(d)*200;glowLine(x,240-c,y+s,240+c,y-s,col,3)}
   x.fillStyle='#5f6b7a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Patient’s view',10,18);
   x.setLineDash([4,6]);x.strokeStyle='#2c3542';x.lineWidth=1;x.beginPath();x.moveTo(20,120);x.lineTo(460,120);x.moveTo(20,200);x.lineTo(460,200);x.stroke();x.setLineDash([]);
   line(200,aR,'#ff2a2a');line(120,aL,'#ffffff');
   x.fillStyle='#8a96a6';x.textAlign='left';x.fillText('left eye (white)',20,108);x.fillText('right eye (red)',20,228);
   function tilt(a,eye){if(Math.abs(a)<0.5)return 'level';var up=(eye==='R')===(a>0);return 'tilted, '+(up?'higher at the temple end (outer end)':'higher at the nose end (inner end)')}
   say.textContent='Red line: '+tilt(aR,'R')+'. White line: '+tilt(aL,'L')+'.';
   var s='<p class="ss-meta" style="margin:6px 0 0">An excyclotorted eye sees a level line tilted the other way (higher at its outer end). Turn that eye’s rod in the same direction as the torsion, top outwards, until the line is level; the angle turned is the torsion.</p>';
   if(Math.abs(aR)<0.5&&Math.abs(aL)<0.5){var t=function(n,v){return v===0?n+' none':n+' '+Math.abs(v)+'° '+(v>0?'excyclotorsion':'incyclotorsion')};var tot=rr.get()+rl.get();
    s='<div class="ss-fb ok">Both lines level. Reading: '+t('right eye',rr.get())+', '+t('left eye',rl.get())+(tot>0?'; total '+tot+'° excyclotorsion'+(tot>10?' (more than about 10°: think of a bilateral fourth nerve palsy)':''):'')+'.</div>'+s}
   ex.innerHTML=s}
  draw();return {draw:draw}}
 function makeWing(parent,st,hidden){
  var wrap=el('div',{'class':'ss-wrap'});parent.appendChild(wrap);var left=el('div');wrap.appendChild(left);var cv=canvas(left,480,320);
  left.appendChild(el('p',{'class':'ss-meta'},'Maddox wing at 33 cm: the septum lets the right eye see only the arrows and the left eye only the scales. Readings in prism dioptres.'));
  var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
  var lab=seg(pan,'Teaching labels',[[1,'Show'],[0,'Hide']],1,draw);
  pan.appendChild(el('div',{'class':'ss-h'},'Cyclophoria: move the red arrow until it is parallel to the white scale'));
  var turn=slider(pan,'Red arrow',-10,10,1,0,function(v){return v===0?'level':Math.abs(v)+'° '+(v>0?'tail up':'tail down')},draw);
  var dh,dv,dc;if(!hidden){pan.appendChild(el('div',{'class':'ss-h'},'The patient at near (hidden in Practise)'));
   dh=slider(pan,'Horizontal',-20,20,1,st.H,function(v){return v===0?'ortho':(v>0?'eso ':'exo ')+Math.abs(v)+'Δ'},draw);
   dv=slider(pan,'Vertical',-8,8,1,st.V,function(v){return v===0?'none':(v>0?'R hyper ':'L hyper ')+Math.abs(v)+'Δ'},draw);
   dc=slider(pan,'Cyclophoria',-6,6,1,st.C||0,function(v){return v===0?'none':Math.abs(v)+'° '+(v>0?'excyclo':'incyclo')},draw)}
  var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);
  function draw(){var x=cv.x,H=dh?dh.get():st.H,V=dv?dv.get():st.V,C=dc?dc.get():(st.C||0),k=9;clear(cv,'#20252e');
   x.fillStyle='#2b313b';x.fillRect(14,14,452,292);
   var cx=240,sy=96;x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-21*k,sy);x.lineTo(cx+21*k,sy);x.stroke();
   x.font='11px system-ui,sans-serif';x.textAlign='center';
   for(var i=-20;i<=20;i++){var px=cx+i*k,big=i%4===0;x.beginPath();x.moveTo(px,sy);x.lineTo(px,sy-(big?10:5));x.stroke();if(big)x.fillText(Math.abs(i),px,sy-14)}
   var rx=96,ry=196;x.strokeStyle='#ff5050';x.fillStyle='#ff6a6a';x.beginPath();x.moveTo(rx,ry-10*k);x.lineTo(rx,ry+10*k);x.stroke();x.textAlign='right';
   for(var j=-10;j<=10;j++){var py=ry+j*k;var b2=j%2===0;x.beginPath();x.moveTo(rx,py);x.lineTo(rx-(b2?10:5),py);x.stroke();if(b2&&j!==0)x.fillText(Math.abs(j),rx-13,py+4)}x.fillText('0',rx-13,ry+4);
   if(lab.get()){x.font='bold 12px system-ui,sans-serif';x.fillStyle='#9fd3ff';x.textAlign='left';x.fillText('ESO →',cx+120,sy+22);x.textAlign='right';x.fillText('← EXO',cx-120,sy+22);
    x.fillStyle='#ffb0b0';x.textAlign='left';x.fillText('R hyper ↓',rx+8,ry+9*k);x.fillText('L hyper ↑',rx+8,ry-9*k+4)}
   // arrows seen by the right eye
   var ax=clamp(cx+H*k,cx-21*k,cx+21*k);x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(ax,sy+70);x.lineTo(ax,sy+8);x.stroke();x.beginPath();x.moveTo(ax,sy+4);x.lineTo(ax-7,sy+16);x.lineTo(ax+7,sy+16);x.fill();
   var ay=clamp(ry+V*k,ry-10*k,ry+10*k),a=(C-turn.get())*Math.PI/180,L=150;x.save();x.translate(rx+6,ay);x.rotate(-a);x.strokeStyle='#ff4040';x.fillStyle='#ff4040';x.beginPath();x.moveTo(6,0);x.lineTo(L,0);x.stroke();x.beginPath();x.moveTo(0,0);x.lineTo(12,-7);x.lineTo(12,7);x.fill();x.restore();x.lineWidth=1;
   var hv=Math.round(H),vv=Math.round(V);
   say.textContent='The white arrow points to '+(hv===0?'0':Math.abs(hv)+' on the '+(hv>0?'right':'left'))+'. The red arrow points to '+(vv===0?'0':Math.abs(vv)+(vv>0?' below':' above')+' zero')+(Math.abs(C-turn.get())<0.5?', and it looks parallel to the white scale.':', and it looks tilted.');
   var s='<p class="ss-meta" style="margin:6px 0 0">Right eye sees the arrows, so its movement shifts them: arrow to the right = eso, to the left = exo; red arrow below zero = right hyperphoria. Keep the numbers in focus (accommodation) for a fair near reading.</p>';
   if(Math.abs(C-turn.get())<0.5&&C!==0)s='<div class="ss-fb ok">Arrow level: cyclophoria '+Math.abs(C)+'° ('+(C>0?'excyclophoria':'incyclophoria')+').</div>'+s;
   if(!hidden)s+='<p class="ss-meta" style="margin:4px 0 0">Hidden answer: '+hName(H)+'; '+vName(V)+(C?'; '+Math.abs(C)+'° '+(C>0?'excyclophoria':'incyclophoria'):'')+'.</p>';
   ex.innerHTML=s}
  draw();return {draw:draw}}
 M.maddox=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var CASES=[
   {t:'Headaches after reading',h:'Age 21, engineering student. Eyes straight. Tired eyes and words swim after 20 minutes of reading.',d:{H:-2,V:0},n:{H:-13,V:0},
    o:['Convergence insufficiency: exophoria much larger at near','Divergence excess','Basic exophoria (equal at distance and near)','Convergence excess'],a:0,e:'Exophoria small at distance and much larger at near is the convergence insufficiency pattern. Check the near point of convergence and positive fusional reserves (Sheard: the base-out reserve should be at least twice the phoria).'},
   {t:'Eye strain with close work',h:'Age 9, hypermetrope, not wearing glasses. Rubs eyes when reading; eyes look straight at distance.',d:{H:2,V:0},n:{H:12,V:0},
    o:['Convergence excess: esophoria much larger at near','Divergence insufficiency','Basic esophoria','Convergence insufficiency'],a:0,e:'Esophoria larger at near points to convergence excess (often a high AC/A ratio). Do a cycloplegic refraction; full hyperopic correction and sometimes a near add help.'},
   {t:'Vertical double vision after a fall',h:'Age 45. Fell off a scooter; now sees one image above the other, worse reading; tilts the head to the left.',d:{H:0,V:6},n:{H:0,V:7},tor:{R:6,L:0},
    o:['Right fourth nerve palsy','Left fourth nerve palsy','Right sixth nerve palsy','Skew deviation with no torsion'],a:0,e:'Right hyperdeviation, more at near (down-gaze), with right excyclotorsion under 10° and a head tilt to the left: a right superior oblique (fourth nerve) palsy. Confirm with the Parks three-step test.'},
   {t:'Both eyes after a motorbike accident',h:'Age 30. Head injury. Says level lines look tilted and objects slope; little vertical double vision.',d:{H:0,V:1},n:{H:0,V:1},tor:{R:8,L:7},
    o:['Bilateral fourth nerve palsy','Right fourth nerve palsy only','Thyroid eye disease','Normal finding'],a:0,e:'Total excyclotorsion above about 10° with only a small vertical deviation suggests a bilateral fourth nerve palsy, common after closed head injury. Look for a V pattern and reversing hypertropia on head tilt.'},
   {t:'Left eye drifts out when tired',h:'Age 12. Parents notice the left eye drifting out when she looks into the distance.',d:{H:-18,V:0},n:{H:-5,V:0},
    o:['Exodeviation larger at distance (divergence excess type)','Convergence insufficiency','Basic exophoria','Convergence excess'],a:0,e:'Exodeviation clearly larger at distance than at near is the divergence excess pattern of intermittent exotropia. Repeat the near measurement after 30–60 minutes of patching or with +3.00 D lenses to rule out a simulated divergence excess.'},
   {t:'Mild symptoms at all distances',h:'Age 28. Vague eye strain at work and while driving; eyes look straight.',d:{H:8,V:0},n:{H:8,V:0},
    o:['Basic esophoria','Convergence excess','Divergence insufficiency','Exophoria'],a:0,e:'Equal esophoria at distance and near is basic esophoria. Check the refraction, then the base-in (divergence) reserves.'},
   {t:'Routine check',h:'Age 35. No symptoms; asked for a phoria check before a driving medical.',d:{H:0,V:0},n:{H:-3,V:0},
    o:['Normal: a small exophoria at near is physiological','Convergence insufficiency','Basic exophoria','Right hyperphoria'],a:0,e:'Orthophoria at distance with a small exophoria at near (up to about 6Δ) is normal.'},
   {t:'New double vision at distance only',h:'Age 68. Two images side by side when watching television; single for reading. Hypertensive.',d:{H:10,V:0},n:{H:2,V:0},
    o:['Esodeviation larger at distance: divergence insufficiency pattern, rule out a sixth nerve palsy','Convergence excess','Basic esophoria','Exophoria'],a:0,e:'Esodeviation larger at distance, with uncrossed diplopia at distance only, is the divergence insufficiency pattern. In an older patient it is often age-related (sagging eye), but always check abduction and rule out a sixth nerve palsy or raised intracranial pressure.'}];
  tabs(W,[
   ['Maddox rod (distance)',function(p){p.appendChild(el('p',null,'Explore: set the patient’s phoria, look at what they report, then neutralise it with the prism.'));makeRod(p,{H:6,V:0},false)}],
   ['Double Maddox rod (torsion)',function(p){p.appendChild(el('p',null,'Explore: give one or both eyes some torsion, then turn the rods until both lines look level.'));makeDmr(p,{R:6,L:0},false)}],
   ['Maddox wing (near)',function(p){p.appendChild(el('p',null,'Explore: set the near phoria and read the arrows.'));makeWing(p,{H:-6,V:2,C:0},false)}],
   ['Practise: 8 patients',function(p){
    p.appendChild(el('p',null,'Choose a patient. The deviation is hidden: measure it at distance with the Maddox rod (neutralise it with the prism), at near with the Maddox wing, and the torsion where it is offered. Then record your readings and the diagnosis.'));
    var area=el('div');caseList(p,CASES,function(c){area.innerHTML='';
     area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     area.appendChild(el('div',{'class':'ss-h'},'1. Maddox rod at 6 m'));makeRod(area,c.d,true);
     area.appendChild(el('div',{'class':'ss-h'},'2. Maddox wing at 33 cm'));makeWing(area,{H:c.n.H,V:c.n.V,C:0},true);
     if(c.tor){area.appendChild(el('div',{'class':'ss-h'},'3. Double Maddox rod'));makeDmr(area,c.tor,true)}
     var f=el('div',{'class':'ss-panel'});area.appendChild(f);f.appendChild(el('div',{'class':'ss-h'},'Record your findings'));
     function rec(lab,opts){var r=row(f,lab);var s=el('select',{'aria-label':lab});opts.forEach(function(o){s.appendChild(el('option',{value:o[0]},o[1]))});var n=el('input',{type:'number',min:0,max:40,step:1,value:0,'aria-label':lab+' size in prism dioptres'});r.appendChild(s);r.appendChild(n);r.appendChild(el('span',{'class':'ss-meta'},'Δ'));return function(){return (+s.value)*(+n.value||0)}}
     var HO=[[0,'Ortho'],[1,'Eso'],[-1,'Exo']],VO=[[0,'None'],[1,'Right hyper'],[-1,'Left hyper']];
     var gdh=rec('Distance, horizontal',HO),gdv=rec('Distance, vertical',VO),gnh=rec('Near, horizontal',HO);
     var q=el('div');f.appendChild(el('p',{'class':'ss-h'},'Diagnosis'));f.appendChild(q);var ch=-1;
     c.o.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){ch=k;[].forEach.call(q.children,function(z){z.style.outline=''});b.style.outline='3px solid #1D4E89'};q.appendChild(b)});
     var res=el('div'),go=btn('Check','pri');f.appendChild(go);f.appendChild(res);
     go.onclick=function(){var out=[],ok=0,tot=4;function cmp(lab,got,want){var g=Math.abs(got-want)<=2;if(g)ok++;out.push('<li>'+lab+': you recorded '+(got===0?'0':(got>0?'+':'−')+Math.abs(got))+'Δ, answer '+want+'Δ '+(g?'✔':'✘ (within 2Δ counts)')+'</li>')}
      cmp('Distance horizontal (+ eso, − exo)',gdh(),c.d.H);cmp('Distance vertical (+ right hyper)',gdv(),c.d.V);cmp('Near horizontal',gnh(),c.n.H);
      var dx=ch===c.a;if(dx)ok++;
      fb(res,ok===tot?'ok':ok>=2?'warn':'no','<b>'+ok+' of '+tot+' correct.</b><ul style="margin:6px 0">'+out.join('')+'<li>Diagnosis: '+(ch<0?'not chosen':dx?'✔':'✘')+'</li></ul>'+c.e+(c.tor?' Torsion: right '+c.tor.R+'°, left '+c.tor.L+'° excyclotorsion.':''))};
    });p.appendChild(area)}]]);
 };
