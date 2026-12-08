 /* ---------- Hydrodissection ---------- */
 M.hydro=function(root){css();
  var CASES=[
   {t:'Routine nucleus',h:'Age 67, grade 2 nuclear cataract, complete 5.5 mm rhexis.',k:'norm'},
   {t:'Pseudoexfoliation, weak zonules',h:'Age 74, pseudoexfoliation, phacodonesis on dilation.',k:'pxf'},
   {t:'Posterior polar cataract',h:'Age 41, dense central posterior plaque since childhood; the posterior capsule may be thin or already open under it.',k:'polar'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,380);
  left.appendChild(el('p',{'class':'ss-meta'},'Surgeon’s view. Hold “Inject” to push balanced salt solution under the rhexis edge; watch the fluid wave cross the red reflex.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S,timer=null,curStop=null;
  window.addEventListener('mouseup',function(){if(S&&S.inj&&curStop)curStop()});window.addEventListener('touchend',function(){if(S&&S.inj&&curStop)curStop()});
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],p:0,trap:0,site:0,quads:1,rot:0,done:false,fail:'',delin:false,msg:'',cls:'info',inj:false};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel();draw()}
  function say(cls,t){S.cls=cls;S.msg=t;panel()}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   var r=el('div',{'class':'ss-row'});
   var inj=el('button',{'class':'ss-b pri',type:'button'},'Inject (hold)');
   function start(e){e.preventDefault();if(S.done||S.fail)return;if(S.c.k==='polar'){S.fail='polar';say('no','<b>The posterior capsule blew out.</b> In a posterior polar cataract the capsule under the plaque is thin or already open, so a hydrodissection wave can rupture it and drop the nucleus. Never hydrodissect these: use gentle hydrodelineation (inside the nucleus) only, low flow, and keep the bottle low.');draw();return}
    S.inj=true;clearInterval(timer);timer=setInterval(function(){if(!S.inj)return;var crossed=S.p>=1;S.p=Math.min(1.4,S.p+0.016*(S.c.k==='pxf'?0.8:1));S.trap+=crossed?0.02:0.005;
     if(S.trap>(S.c.k==='pxf'?1.0:1.2)){S.inj=false;clearInterval(timer);S.fail='block';say('no','<b>Capsular block.</b> You kept injecting without letting the fluid escape. Trapped fluid behind the nucleus pushed it forward against the rhexis and the pressure split the posterior capsule. After each wave, press the centre of the nucleus to let the fluid out.')}
     var bs=pan.querySelector('.ss-bar span');if(bs){bs.style.width=Math.min(100,Math.round(S.trap/1.2*100))+'%';bs.style.background=S.trap>0.9?'#C62828':S.trap>0.6?'#F9A825':'#2E7D32'}
     draw()},30)}
   function stop(){if(!S.inj)return;S.inj=false;clearInterval(timer);if(S.fail)return;
    if(S.p>=1)say('info','The wave has crossed behind the nucleus. Now <b>decompress</b>: press gently on the centre of the nucleus to let the trapped fluid out around the equator.');
    else if(S.p>0.4)say('info','The wave is part-way across. Keep injecting slowly, or inject in another quadrant.');else say('info','Inject slowly and steadily: one smooth wave, not repeated jets.');draw()}
   curStop=stop;inj.addEventListener('mousedown',start);inj.addEventListener('touchstart',start,{passive:false});['mouseup','mouseleave','touchend'].forEach(function(ev){inj.addEventListener(ev,stop)});
   r.appendChild(inj);
   var dc=el('button',{'class':'ss-b',type:'button'},'Press the nucleus (decompress)');dc.onclick=function(){if(S.fail)return;if(S.trap<0.05){say('info','Nothing to decompress yet.');return}S.trap=0;say('ok','Fluid released around the equator; the nucleus settles back. Now test rotation.');draw()};r.appendChild(dc);
   var rt=el('button',{'class':'ss-b',type:'button'},'Rotate the nucleus');rt.onclick=function(){if(S.fail)return;
    if(S.trap>0.3){say('warn','Decompress first: rotating a nucleus floating on trapped fluid stresses the capsule.');return}
    if(S.p<1){say('warn','The nucleus will not turn: it is still stuck to the capsule. '+(S.c.k==='pxf'?'Do not force it: with weak zonules, forcing rotation tears them. ':'')+'Inject again, or inject in another quadrant.');return}
    S.done=true;S.rot=1;var t='<b>Free rotation.</b> The nucleus is separated from the capsule and turns easily. Safe to start phaco.';if(S.c.k==='pxf')t+=' With weak zonules, rotate with two instruments in opposite directions (bimanual, counter-rotation) to keep force off the zonules, and consider a capsular tension ring.';if(S.quads>1)t+=' Injecting in more than one quadrant was the right call here.';say('ok',t);draw()};r.appendChild(rt);
   var q=el('button',{'class':'ss-b',type:'button'},'Inject in another quadrant');q.onclick=function(){if(S.fail||S.done)return;S.site=(S.site+1)%4;S.quads++;S.p=Math.min(1,S.p+0.15);say('info','Cannula moved to another quadrant under the rhexis edge. Inject gently.');draw()};r.appendChild(q);
   var dl=el('button',{'class':'ss-b',type:'button'},'Hydrodelineate');dl.onclick=function(){if(S.fail)return;S.delin=true;if(S.c.k==='polar'){S.done=true;say('ok','<b>Right choice.</b> Hydrodelineation separates the endonucleus from the epinucleus, leaving a cushion over the weak posterior capsule. Remove the endonucleus gently, then the epinucleus with low flow; do not rotate forcefully. Have vitrectomy ready.')}else say('info','A golden ring marks the endonucleus. Hydrodelineation adds a cushion but does not free the nucleus from the capsule: you still need hydrodissection to rotate it.');draw()};r.appendChild(dl);
   var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=function(){reset(S.i)};r.appendChild(rs);
   pan.appendChild(r);
   pan.appendChild(el('div',{'class':'ss-row'},'<label>Fluid trapped in the bag</label><div class="ss-bar"><span style="width:'+Math.min(100,Math.round(S.trap/1.2*100))+'%;background:'+(S.trap>0.9?'#C62828':S.trap>0.6?'#F9A825':'#2E7D32')+'"></span></div>'));
   if(S.msg)pan.appendChild(el('div',{'class':'ss-fb '+S.cls},S.msg))}
  function draw(){var x=cv.x,W=480,H=380,cx=240,cy=190;x.clearRect(0,0,W,H);x.fillStyle='#0c0f14';x.fillRect(0,0,W,H);
   x.fillStyle='#8a6240';x.beginPath();x.arc(cx,cy,180,0,2*Math.PI);x.fill();
   var gr=x.createRadialGradient(cx-30,cy-30,10,cx,cy,150);gr.addColorStop(0,'#f08a3c');gr.addColorStop(.75,'#c2461b');gr.addColorStop(1,'#7a2410');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,150,0,2*Math.PI);x.fill();
   var sh=S.trap>0.6?Math.min(1,(S.trap-0.6)/0.6):0;// nucleus pushed forward looks bigger
   x.fillStyle=S.c.k==='polar'?'rgba(240,225,190,.55)':'rgba(230,190,110,.55)';x.beginPath();x.arc(cx,cy,128+sh*10,0,2*Math.PI);x.fill();
   if(S.c.k==='polar'){x.fillStyle='rgba(250,250,245,.9)';x.beginPath();x.arc(cx,cy,34,0,2*Math.PI);x.fill()}
   if(S.delin){x.strokeStyle='#ffd75e';x.lineWidth=3;x.beginPath();x.arc(cx,cy,92,0,2*Math.PI);x.stroke()}
   // wave: a bright front moving from the injection site across
   var a=S.site*Math.PI/2;var ux=Math.cos(a),uy=Math.sin(a);
   if(S.p>0&&!S.fail){var d=128-2*128*Math.min(1,S.p);x.save();x.beginPath();x.arc(cx,cy,126,0,2*Math.PI);x.clip();
    x.strokeStyle='rgba(255,240,200,.9)';x.lineWidth=4;x.beginPath();var px=cx+ux*d,py=cy+uy*d;x.moveTo(px-uy*200,py+ux*200);x.lineTo(px+uy*200,py-ux*200);x.stroke();
    x.fillStyle='rgba(255,240,200,.12)';x.beginPath();x.moveTo(px-uy*200,py+ux*200);x.lineTo(px+uy*200,py-ux*200);x.lineTo(px+uy*200+ux*300,py-ux*200+uy*300);x.lineTo(px-uy*200+ux*300,py+ux*200+uy*300);x.fill();x.restore()}
   x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;x.setLineDash([7,5]);x.beginPath();x.arc(cx,cy,112,0,2*Math.PI);x.stroke();x.setLineDash([]);
   // cannula
   var tx=cx+ux*108,ty=cy+uy*108;x.strokeStyle='#cfd8e3';x.lineWidth=4;x.beginPath();x.moveTo(cx+ux*250+uy*60,cy+uy*250-ux*60);x.lineTo(tx,ty);x.stroke();
   if(S.rot){x.strokeStyle='#7ee2a8';x.lineWidth=3;x.beginPath();x.arc(cx,cy,60,-0.3,1.6);x.stroke();x.beginPath();x.moveTo(cx+60*Math.cos(1.6),cy+60*Math.sin(1.6));x.lineTo(cx+60*Math.cos(1.6)+10,cy+60*Math.sin(1.6)-4);x.stroke()}
   if(S.fail){x.fillStyle='rgba(200,30,30,.25)';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 16px sans-serif';x.fillText(S.fail==='polar'?'Posterior capsule ruptured':'Capsular block: posterior capsule split',14,26)}
   else{x.fillStyle='#fff';x.font='14px sans-serif';x.fillText(S.p>=1?'Wave has crossed':'Wave: '+Math.round(Math.min(1,S.p)*100)+'% across',14,26)}}
  reset(0)};
