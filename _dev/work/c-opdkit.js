 /* ---------- OPD kit: shared case shell and face drawing for the OPD simulators ---------- */
 function opdShell(root,cfg){css();
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);
  var left=el('div');g.appendChild(left);var cv=canvas(left,cfg.W,cfg.H);
  var cap=el('p',{'class':'ss-meta'},cfg.note||'');left.appendChild(cap);
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);
  var api={cv:cv,st:null,panel:panel,reset:reset,
   say:function(t){var st=api.st;st.msg=t;if(st.log.indexOf(t)<0)st.log.push(t)}};
  cfg.cases.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var cs=cfg.cases[i];api.st={i:i,cs:cs,c:cs.c,si:0,err:0,done:false,msg:'',t:0,log:[]};if(cfg.init)cfg.init(api.st,api);
   [].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel()}
  function panel(){var st=api.st,cs=st.cs;pan.innerHTML='<div class="ss-case"><b>Case '+(st.i+1)+'.</b> '+cs.h+'</div>';
   (cfg.tools(st,api)||[]).forEach(function(row){if(!row)return;var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,row.l));
    row.b.forEach(function(b){if(!b)return;var e=el('button',{'class':'ss-b'+(b.cls?' '+b.cls:''),type:'button','aria-pressed':b.on?'true':'false'},b.t);if(b.dis)e.disabled=true;e.onclick=function(){b.f();panel()};r.appendChild(e)});pan.appendChild(r)});
   if(st.msg)pan.appendChild(el('div',{'class':'ss-fb info','aria-live':'polite'},st.msg));
   if(cfg.extra)cfg.extra(st,api,pan);
   if(st.log.length>1){var d=el('details',{style:'margin:6px 0;font-size:14px'});d.appendChild(el('summary',null,'Findings so far ('+st.log.length+')'));d.appendChild(el('ul',{style:'margin:4px 0 0 18px'},st.log.map(function(t){return '<li>'+t+'</li>'}).join('')));pan.appendChild(d)}
   var s=cs.steps[st.si];pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:10px'},st.done?'Case complete':'Step '+(st.si+1)+' of '+cs.steps.length+': '+s.q));
   if(!st.done){var ob=el('div',{'class':'ss-opts'});pan.appendChild(ob);var fbx=el('div');pan.appendChild(fbx);var n=s.o.length;
    var ord=s.o.map(function(_,k){return k}).filter(function(k){return k!==s.a});ord.splice(1+((st.si*2+st.i)%(n-1)),0,s.a);
    ord.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){
      if(k===s.a){b.classList.add('ok');fbx.innerHTML='<div class="ss-fb ok"><b>Correct.</b> '+s.e+'</div>';var nb=el('button',{'class':'ss-b pri',type:'button'},st.si+1<cs.steps.length?'Next step':'Finish');nb.onclick=function(){if(st.si+1<cs.steps.length)st.si++;else st.done=true;panel()};fbx.appendChild(nb);[].forEach.call(ob.children,function(q){q.disabled=true})}
      else{st.err++;b.classList.add('no');b.disabled=true;fbx.innerHTML='<div class="ss-fb no"><b>Not this.</b> '+((s.w&&s.w[k])||cfg.hint||'Examine again, then choose again.')+'</div>'}};ob.appendChild(b)})}
   else{pan.appendChild(el('div',{'class':'ss-fb '+(st.err?'warn':'ok')},(st.err?st.err+' wrong choice'+(st.err>1?'s':'')+'. ':'No wrong choices. ')+'<b>Signs in this case:</b><ul style="margin:4px 0 0 18px">'+cs.find.map(function(q){return '<li>'+q+'</li>'}).join('')+'</ul>'));
    var rp=el('button',{'class':'ss-b pri',type:'button'},'Repeat this case');rp.onclick=function(){reset(st.i)};pan.appendChild(rp)}}
  var last=0;function loop(ts){var dt=last?Math.min(0.1,(ts-last)/1000):0;last=ts;var st=api.st;st.t+=dt;if(cfg.tick&&cfg.tick(st,dt,api))panel();
   if(root.isConnected){cv.x.clearRect(0,0,cfg.W,cfg.H);cfg.draw(cv.x,st,api)}requestAnimationFrame(loop)}
  function h(name){return function(e){var f=cfg[name];if(!f)return;var p=(e.touches&&!e.touches.length)?null:ptr(cv,e);var lock=cfg.lock&&cfg.lock(api.st);if(e.touches&&lock)e.preventDefault();if(f(p,api.st,api))panel()}}
  cv.c.addEventListener('mousedown',h('down'));cv.c.addEventListener('mousemove',h('move'));window.addEventListener('mouseup',function(e){if(cfg.up&&cfg.up(null,api.st,api))panel()});
  cv.c.addEventListener('touchstart',h('down'),{passive:false});cv.c.addEventListener('touchmove',h('move'),{passive:false});cv.c.addEventListener('touchend',h('up'));
  reset(0);requestAnimationFrame(loop);return api}
 function opdBez(a,b,c,d,t){var u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d}
 /* One eye drawn in millimetres. ox,oy = eye centre (px); s = px per mm; side 'R' or 'L' (patient's).
    E: up (upper margin peak above eye centre, mm), lo (lower margin below centre, mm), gx,gy (corneal centre offset, mm, up positive),
    pupil (mm), iris, crease (mm above margin; 0 = absent), hood (mm the skin fold hangs below the margin), fw (fissure width),
    ocDrop (lateral canthus drop, mm), sshape (lateral upper lid droop), red (0-1 injection), closed, reflex, tele (mm medial canthus moved out),
    lowerOut (ectropion, mm), puncta, lashUp/lashDn (0 = none; -1 = lashes turned in) */
 function opdEye(x,ox,oy,s,side,E){var med=side==='R'?1:-1,hw=(E.fw||28)/2;
  var ic=ox+med*(hw-(E.tele||0))*s,oc=ox-med*hw*s,icY=oy+0.6*s,ocY=oy+(-0.8+(E.ocDrop||0))*s;
  var U=oy-E.up*s,L=oy+E.lo*s,sh=(E.sshape||0)*s;
  function up(t){return {x:opdBez(ic,ic+(oc-ic)*0.28,ic+(oc-ic)*0.66,oc,t),y:opdBez(icY,U,U+sh*1.6,ocY,t)}}
  function lo(t){return {x:opdBez(ic,ic+(oc-ic)*0.3,ic+(oc-ic)*0.72,oc,t),y:opdBez(icY,L,L,ocY,t)}}
  function fis(){x.beginPath();x.moveTo(ic,icY);x.bezierCurveTo(ic+(oc-ic)*0.28,U,ic+(oc-ic)*0.66,U+sh*1.6,oc,ocY);x.bezierCurveTo(ic+(oc-ic)*0.72,L,ic+(oc-ic)*0.3,L,ic,icY);x.closePath()}
  if(E.closed){x.strokeStyle='#5d3826';x.lineWidth=Math.max(2,s*0.3);x.beginPath();x.moveTo(ic,icY);x.bezierCurveTo(ic+(oc-ic)*0.3,oy+2*s,ic+(oc-ic)*0.7,oy+2*s,oc,ocY);x.stroke();
   if(E.gap){x.save();x.beginPath();x.moveTo(ic,icY);x.bezierCurveTo(ic+(oc-ic)*0.3,oy+(2-E.gap)*s,ic+(oc-ic)*0.7,oy+(2-E.gap)*s,oc,ocY);x.bezierCurveTo(ic+(oc-ic)*0.7,oy+2.2*s,ic+(oc-ic)*0.3,oy+2.2*s,ic,icY);x.fillStyle='#f3ede4';x.fill();x.restore()}
   x.strokeStyle='rgba(30,18,10,.85)';x.lineWidth=Math.max(1,s*0.12);for(var j=2;j<13;j++){var t=j/14,px=opdBez(ic,ic+(oc-ic)*0.3,ic+(oc-ic)*0.7,oc,t),py=opdBez(icY,oy+2*s,oy+2*s,ocY,t);x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px-med*s*0.3,py+s*0.8,px-med*s*0.8,py+s*1.4);x.stroke()}
   return {ic:ic,icY:icY,oc:oc,ocY:ocY,cx:ox,cy:oy,U:oy,L:oy,up:up,lo:lo}}
  x.save();fis();x.clip();
  var sg=x.createRadialGradient(ox,oy,2*s,ox,oy,15*s);sg.addColorStop(0,'#f8f4ee');sg.addColorStop(1,E.red?'rgba(236,'+(200-80*E.red)+','+(190-80*E.red)+',1)':'#eadfd3');x.fillStyle=sg;x.fillRect(ox-20*s,oy-15*s,40*s,30*s);
  if(E.red){x.strokeStyle='rgba(200,40,40,'+(0.25+0.5*E.red)+')';x.lineWidth=Math.max(0.8,s*0.08);for(var v=0;v<22;v++){var a=v/22*6.283,r0=7*s,r1=13*s;x.beginPath();x.moveTo(ox+Math.cos(a)*r1,oy+Math.sin(a)*r1*0.7);x.quadraticCurveTo(ox+Math.cos(a+0.12)*(r0+r1)/2,oy+Math.sin(a+0.12)*(r0+r1)/2*0.7,ox+Math.cos(a)*r0,oy+Math.sin(a)*r0*0.75);x.stroke()}}
  x.fillStyle='rgba(232,170,165,.9)';x.beginPath();x.ellipse(ic-med*1.6*s,icY-0.3*s,1.5*s,1.2*s,0,0,6.283);x.fill();
  var cx=ox+(E.gx||0)*s,cy=oy-(E.gy||0)*s,ir=5.75*s;var gr=x.createRadialGradient(cx,cy,s,cx,cy,ir);gr.addColorStop(0,'#2e1a0e');gr.addColorStop(.55,E.iris||'#6a4426');gr.addColorStop(1,'#3a2212');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,ir,0,6.283);x.fill();
  x.strokeStyle='rgba(20,10,4,.3)';x.lineWidth=Math.max(0.6,s*0.07);for(var k=0;k<40;k++){var an=k/40*6.283;x.beginPath();x.moveTo(cx+Math.cos(an)*ir*0.35,cy+Math.sin(an)*ir*0.35);x.lineTo(cx+Math.cos(an)*ir*0.95,cy+Math.sin(an)*ir*0.95);x.stroke()}
  x.fillStyle='#060606';x.beginPath();x.arc(cx,cy,(E.pupil||3.5)/2*s,0,6.283);x.fill();
  if(E.reflex!==false){x.fillStyle='rgba(255,255,255,.96)';x.beginPath();x.arc(cx,cy,Math.max(1.6,0.45*s),0,6.283);x.fill()}
  if(E.meniscus){x.fillStyle=E.dye?'rgba(120,255,110,.75)':'rgba(220,235,255,.55)';x.beginPath();for(var q=0;q<=20;q++){var p=lo(0.05+q*0.045);q?x.lineTo(p.x,p.y-E.meniscus*s):x.moveTo(p.x,p.y-E.meniscus*s)}for(var q2=20;q2>=0;q2--){var p2=lo(0.05+q2*0.045);x.lineTo(p2.x,p2.y+0.2*s)}x.closePath();x.fill()}
  x.restore();
  x.strokeStyle='#6b3f2a';x.lineWidth=Math.max(1.6,s*0.22);fis();x.stroke();
  if(E.lowerOut){x.fillStyle='rgba(205,95,90,.85)';x.beginPath();for(var q3=0;q3<=20;q3++){var p3=lo(0.04+q3*0.046);q3?x.lineTo(p3.x,p3.y):x.moveTo(p3.x,p3.y)}for(var q4=20;q4>=0;q4--){var p4=lo(0.04+q4*0.046),f=Math.sin(Math.PI*(0.04+q4*0.046));x.lineTo(p4.x,p4.y+E.lowerOut*s*(0.35+0.65*(side==='R'?1-q4/20:q4/20))*f*1.4)}x.closePath();x.fill()}
  var lw=Math.max(1,s*0.12);x.strokeStyle='rgba(30,18,10,.88)';x.lineWidth=lw;
  function gapAt(G,tt){return G&&tt>=G[0]&&tt<=G[1]}
  if(E.lashUp!==0)for(var j2=1;j2<16;j2++){var t2=j2/16;if(gapAt(E.gapUp,t2))continue;var p5=up(t2),dir=E.lashUp===-1&&t2>0.25&&t2<0.75?1:-1;x.beginPath();x.moveTo(p5.x,p5.y);x.quadraticCurveTo(p5.x-med*s*0.4,p5.y+dir*s*1.1,p5.x-med*s*1.0,p5.y+dir*s*(dir>0?1.6:2.1));x.stroke()}
  if(E.lashDn!==0)for(var j3=3;j3<15;j3++){var t3=j3/16;if(gapAt(E.gapDn,t3))continue;var p6=lo(t3),d2=E.lashDn===-1?-1:1;x.beginPath();x.moveTo(p6.x,p6.y+(E.lowerOut||0)*s*0.6*Math.sin(Math.PI*t3));x.quadraticCurveTo(p6.x-med*s*0.2,p6.y+d2*s*0.7,p6.x-med*s*0.5,p6.y+d2*s*1.2);x.stroke()}
  if(E.puncta){x.fillStyle='rgba(60,25,20,.9)';var pu=up(0.07),pl=lo(0.08),pr=Math.max(1.2,(E.punctumR||0.3)*s);
   x.beginPath();x.arc(pu.x,pu.y+0.2*s,pr,0,6.283);x.fill();x.beginPath();x.arc(pl.x,pl.y-0.15*s+(E.lowerOut||0)*s*0.9,pr,0,6.283);x.fill();
   if(E.pout){x.strokeStyle='rgba(200,60,60,.9)';x.lineWidth=Math.max(1.5,0.35*s);x.beginPath();x.arc(pl.x,pl.y-0.15*s,pr+0.6*s,0,6.283);x.stroke()}}
  x.strokeStyle='rgba(120,70,45,.55)';x.lineWidth=Math.max(1,s*0.15);
  if(E.crease){x.beginPath();for(var q5=0;q5<=20;q5++){var t5=0.15+q5*0.035,p7=up(t5);var yy=p7.y-E.crease*s*Math.sin(Math.PI*(t5-0.05)/0.9);q5?x.lineTo(p7.x,yy):x.moveTo(p7.x,yy)}x.stroke()}
  if(E.hood){var top=Math.max(E.crease||6,5);x.fillStyle='rgba(196,140,108,.97)';x.beginPath();for(var q6=0;q6<=20;q6++){var t6=0.1+q6*0.04,p8=up(t6);x[q6?'lineTo':'moveTo'](p8.x,p8.y-top*s*Math.sin(Math.PI*t6))}
   for(var q7=20;q7>=0;q7--){var t7=0.1+q7*0.04,p9=up(t7),hh=E.hood*Math.pow(Math.sin(Math.PI*(t7-0.05)/0.95),1.3)*(side==='R'?0.6+0.6*t7:0.6+0.6*t7);x.lineTo(p9.x,p9.y+hh*s)}x.closePath();x.fill();x.strokeStyle='rgba(110,60,40,.6)';x.stroke()}
  return {ic:ic,icY:icY,oc:oc,ocY:ocY,cx:cx,cy:cy,U:U,L:L,up:up,lo:lo}}
 /* Whole face. F: cx, ey (eye line), s (px/mm), ipd. P: R,L (eye params), browR,browL (mm raised), wrinkles (0-1), mouth ('closed','open','side'), skin */
 function opdFace(x,W,H,F,P){var s=F.s,cx=F.cx,ey=F.ey,half=(F.ipd||62)/2*s;
  x.fillStyle='#0c0f14';x.fillRect(0,0,W,H);
  var sk=x.createRadialGradient(cx,ey,20,cx,ey+20*s,90*s);sk.addColorStop(0,P.skin||'#dcab8a');sk.addColorStop(1,'#c18a68');x.fillStyle=sk;x.beginPath();x.ellipse(cx,ey+16*s,70*s,82*s,0,0,6.283);x.fill();
  if(P.wrinkles){x.strokeStyle='rgba(120,70,45,'+(0.25+0.35*P.wrinkles)+')';x.lineWidth=Math.max(1,s*0.22);for(var w=0;w<3;w++){var yy=ey-(30+w*6)*s;x.beginPath();x.moveTo(cx-34*s,yy+2*s);x.quadraticCurveTo(cx,yy-2*s,cx+34*s,yy+2*s);x.stroke()}}
  x.fillStyle='rgba(70,42,26,.88)';[['R',-1],['L',1]].forEach(function(e){var bx=cx+e[1]*half,by=ey-(14+(P['brow'+e[0]]||0))*s;x.beginPath();x.moveTo(bx-e[1]*14*s,by+3*s);x.quadraticCurveTo(bx,by-3*s,bx+e[1]*15*s,by+2*s);x.quadraticCurveTo(bx,by-0.8*s,bx-e[1]*14*s,by+4.6*s);x.fill()});
  x.strokeStyle='rgba(120,70,45,.45)';x.lineWidth=Math.max(1.5,s*0.3);x.beginPath();x.moveTo(cx-3*s,ey+2*s);x.quadraticCurveTo(cx-5*s,ey+22*s,cx-7*s,ey+28*s);x.quadraticCurveTo(cx,ey+32*s,cx+7*s,ey+28*s);x.stroke();
  x.strokeStyle='rgba(120,60,50,.75)';x.lineWidth=Math.max(2,s*0.45);var my=ey+44*s,mx=cx+(P.mouth==='side'?8*s:0);
  if(P.mouth==='open'||P.mouth==='side'){x.fillStyle='rgba(70,20,20,.9)';x.beginPath();x.ellipse(mx,my,9*s,5*s,0,0,6.283);x.fill();x.stroke()}else{x.beginPath();x.moveTo(cx-13*s,my);x.quadraticCurveTo(cx,my+3*s,cx+13*s,my);x.stroke()}
  var r={R:null,L:null};if(P.R)r.R=opdEye(x,cx-half,ey,s,'R',P.R);if(P.L)r.L=opdEye(x,cx+half,ey,s,'L',P.L);return r}
 function opdLabel(x,t,px,py,al){x.save();x.font='12px sans-serif';x.textAlign=al||'left';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText(t,px,py);x.fillStyle='#f2f5f9';x.fillText(t,px,py);x.restore()}
