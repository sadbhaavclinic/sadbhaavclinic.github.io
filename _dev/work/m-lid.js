 /* ---------- Lid margin laceration repair (hands-on) ---------- */
 M.lid=function(root){css();
  var W=480,H=380,S=22,OX=240,OY=118,L=9.5; // px per mm; wound at X=0; grey line of the medial piece at Y=0; wound length in mm
  var CASES=[
   {t:'Lateral lower lid margin laceration',h:'Age 28, cut by glass. Full-thickness laceration through the right lower lid margin, 8 mm lateral to the punctum. Vision 6/6; no other injury found yet.',step:0.25},
   {t:'Margin laceration with a step',h:'Age 45, punched by a hand wearing a ring. Full-thickness laceration of the right lower lid; the lateral piece has dropped, so the margin is out of line by about 0.7 mm.',step:0.7},
   {t:'Medial laceration (canaliculus)',canal:1}];
  var TOOLS={m:{n:'Margin suture',d:'6-0 silk, vertical mattress through the grey line',col:'#161616'},t:{n:'Tarsal suture',d:'6-0 absorbable (polyglactin), partial thickness',col:'#7b4fd6'},s:{n:'Skin suture',d:'7-0 nylon, interrupted',col:'#1f5fd1'}};
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,W,H);
  var meta=el('p',{'class':'ss-meta'},'Surgeon’s view of the right lower lid (nose to the right). Choose a suture, click where the needle enters on one side of the wound, then where it exits on the other. Each suture is tied as you place it.');left.appendChild(meta);
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var drill=el('div');wrap.appendChild(drill);var st;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=CASES[i];[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});
   if(c.canal){g.style.display='none';drill.style.display='';drill.innerHTML='';canal(drill);return}
   g.style.display='';drill.style.display='none';
   st={i:i,c:c,sut:[],pend:null,tool:'m',full:false,globe:false,canal:false,ends:'',msg:'',review:null,order:[],labels:true};panel();draw()}
  function len(x,y){return Math.sqrt(x*x+y*y)}
  // ---- geometry: half-gap of the wound at depth Y, after the sutures placed so far
  function g0(Y){return Y<-0.35||Y>L?0:1.35*(1-Math.max(Y,0)/L)}
  function closeF(Y,deep){var f=1;st.sut.forEach(function(s){if(s.bad==='miss'||deep&&s.k==='s')return;var r=s.k==='s'?1.6:2.3;var d=Math.abs(Y-s.Y);f=Math.min(f,Math.max(0,(d-0.5)/r))});return f}
  function half(Y){return st.healed?0:g0(Y)*closeF(Y)}
  function stepNow(){var ms=st.sut.filter(function(s){return s.k==='m'&&!s.bad});if(ms.length)return Math.min.apply(null,ms.map(function(s){return s.dh}));
   var ts=st.sut.filter(function(s){return s.k==='t'&&!s.bad});if(ts.length)return st.c.step*0.6;return st.c.step} // lateral piece sits this much low
  function P(X,Y){return [OX+X*S,OY+Y*S]}
  var LASH=(function(){var a=[],sd=7,r=function(){sd=(sd*9301+49297)%233280;return sd/233280};for(var k=3;k<428;k+=3+r()*4){a.push([k,8+r()*9,r(),r()<0.35?2:0])}return a})();
  function side(m){var X=m.x,Y=m.y;var sp=stepNow();var Yl=Y; // which piece is under the pointer
   if(X<0){var hw=half(Y);if(X>-hw-0.05&&Y>=sp-0.3&&Y<=L)return null;return {side:'L',rel:Y-sp,bite:Math.max(0,-X-half(Y))}}
   var hw2=half(Y);if(X<hw2+0.05&&Y>=-0.3&&Y<=L)return null;return {side:'R',rel:Y,bite:Math.max(0,X-half(Y))}}
  // ---- placing a suture
  function place(a,b){if(!a||!b||a.side===b.side){st.msg='Enter on one side of the wound and exit on the other.';panel();return}
   var Lp=a.side==='L'?a:b,Rp=a.side==='L'?b:a;var k=st.tool,p=[],bad='';var Y=(Lp.rel+stepNow()+Rp.rel)/2;var dh=Math.abs(Lp.rel-Rp.rel);
   var deep=Math.max(Lp.rel,Rp.rel),shallow=Math.min(Lp.rel,Rp.rel);
   if(deep>L-0.3){st.msg='That is below the end of the wound.';panel();return}
   if(shallow<-0.6){st.msg='That is above the lid margin, on the eye.';panel();return}
   if(k==='m'){if(shallow<-0.45||deep>0.6){p.push('not at the margin: a margin suture enters and exits in the grey line, about 1 to 2 mm from the cut edge');bad='miss'}
     else if(dh>0.25)p.push('the two bites are at different heights ('+dh.toFixed(1)+' mm): the margin will be tied with a step');}
   if(k==='t'){if(shallow<0.4||deep>4.3){p.push('outside the tarsal plate (it lies from the lash line to about 4 mm below it)');bad='miss'}
     else if(dh>0.4)p.push('bites at different heights on the two sides ('+dh.toFixed(1)+' mm): the tarsus will be tied out of line');
     if(st.full)p.push('full thickness through the conjunctiva: the knot and suture will rub the cornea');}
   if(k==='s'){if(shallow<0.6){p.push('too close to the margin: a skin suture here catches the lashes and its ends rub the eye; the margin suture does this job');bad='miss'}
     else if(dh>0.5)p.push('uneven heights on the two sides: the skin will heal with a ridge');}
   var bl=[Lp.bite,Rp.bite],lo=k==='m'?0.8:k==='t'?1.0:0.7,hi=k==='m'?2.2:k==='t'?2.6:1.8;
   if(Math.min(bl[0],bl[1])<lo)p.push('a bite is too close to the cut edge (aim '+lo+' to '+hi+' mm): it will cheese through');
   else if(Math.max(bl[0],bl[1])>hi)p.push('a bite is too far from the edge (aim '+lo+' to '+hi+' mm)');
   if(Math.abs(bl[0]-bl[1])>0.8)p.push('unequal bites ('+bl[0].toFixed(1)+' and '+bl[1].toFixed(1)+' mm)');
   if(k==='t'&&st.full&&!bad)bad='full';
   var s={k:k,Lp:Lp,Rp:Rp,Y:Y,dh:dh,p:p,bad:bad};
   if(!bad&&k!=='m'&&!st.sut.some(function(q){return q.k==='m'&&!q.bad}))p.push('placed before the margin is aligned: deeper sutures tied first often lock the margin out of line');
   st.order.push(k);st.sut.push(s);st.msg='';st.review=null;panel();draw()}
  // ---- panel
  function panel(){var c=st.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   var r0=el('div',{'class':'ss-row'});r0.appendChild(el('label',null,'Before you repair'));
   var gb=el('button',{'class':'ss-b',type:'button','aria-pressed':st.globe?'true':'false'},'Examine the globe');gb.onclick=function(){st.globe=true;st.msg='Globe examined: no laceration, normal pressure, no hyphaema. An open globe would have come first.';panel()};r0.appendChild(gb);
   var cb=el('button',{'class':'ss-b',type:'button','aria-pressed':st.canal?'true':'false'},'Check the canaliculus');cb.onclick=function(){st.canal=true;st.msg='The wound is lateral to the punctum; probing shows an intact canaliculus.';panel()};r0.appendChild(cb);pan.appendChild(r0);
   var r1=el('div',{'class':'ss-row'});r1.appendChild(el('label',null,'Suture'));
   Object.keys(TOOLS).forEach(function(k){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st.tool===k?'true':'false',title:TOOLS[k].d},TOOLS[k].n);b.onclick=function(){st.tool=k;st.pend=null;panel();draw()};r1.appendChild(b)});pan.appendChild(r1);
   if(st.tool==='t'){var r2=el('div',{'class':'ss-row'});r2.appendChild(el('label',null,'Tarsal bite'));
    [['Partial thickness',false],['Full thickness',true]].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st.full===o[1]?'true':'false'},o[0]);b.onclick=function(){st.full=o[1];panel()};r2.appendChild(b)});pan.appendChild(r2)}
   pan.appendChild(el('p',{style:'font-size:14px;margin:4px 0'},'<b>'+TOOLS[st.tool].n+'</b> ('+TOOLS[st.tool].d+'). '+(st.pend?'Now click the <b>exit</b> point on the other side of the wound.':'Click the <b>entry</b> point.')));
   if(st.msg)pan.appendChild(el('div',{'class':'ss-fb '+(/^Globe|^The wound is lateral/.test(st.msg)?'info':'warn')},st.msg));
   if(st.sut.length){var s=st.sut[st.sut.length-1];pan.appendChild(el('div',{'class':'ss-fb '+(s.bad?'no':s.p.length?'warn':'ok')},'<b>'+TOOLS[s.k].n+' '+st.sut.filter(function(q){return q.k===s.k}).length+':</b> '+(s.p.length?s.p.join('; ')+'.':'good: right layer, equal bites at the same height.')))}
   if(st.sut.some(function(q){return q.k==='m'&&!q.bad})){var r3=el('div',{'class':'ss-row'});r3.appendChild(el('label',null,'Margin suture ends'));
    [['long','Leave long, tuck under a skin suture'],['short','Cut short']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st.ends===o[0]?'true':'false'},o[1]);b.onclick=function(){st.ends=o[0];st.review=null;st.healed=false;panel();draw()};r3.appendChild(b)});pan.appendChild(r3)}
   var r4=el('div',{'class':'ss-row'});
   var fin=el('button',{'class':'ss-b pri',type:'button'},'Finish and review at one week');fin.onclick=review;r4.appendChild(fin);
   var un=el('button',{'class':'ss-b',type:'button'},'Remove last suture');un.onclick=function(){st.sut.pop();st.order.pop();st.review=null;st.healed=false;st.msg='';panel();draw()};r4.appendChild(un);
   var lb=el('button',{'class':'ss-b',type:'button','aria-pressed':st.labels?'true':'false'},'Labels');lb.onclick=function(){st.labels=!st.labels;panel();draw()};r4.appendChild(lb);
   var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=function(){reset(st.i)};r4.appendChild(rs);pan.appendChild(r4);
   if(st.review)pan.appendChild(st.review);
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'<b>Order:</b> margin first (it decides whether a notch remains), then tarsus, then skin. Evert the margin slightly so it does not heal with a notch as the scar contracts.'))}
  function closedOver(a,b,deep){for(var Y=a;Y<=b;Y+=0.2){if(g0(Y)*closeF(Y,deep)>0.2)return false}return true}
  function review(){var good=function(k){return st.sut.filter(function(s){return s.k===k&&!s.bad})};
   var m=good('m'),tt=good('t'),sk=good('s');var step=stepNow();var rows=[],ok=0,tot=0;
   function row(lbl,pass,txt){tot++;if(pass)ok++;rows.push('<tr><td>'+lbl+'</td><td>'+(pass?'<span class="ss-good">':'<span class="ss-bad">')+txt+'</span></td></tr>')}
   row('Globe and canaliculus checked first',st.globe&&st.canal,st.globe&&st.canal?'Yes':'No: '+(!st.globe?'examine the globe (an open globe takes priority)':'probe the canaliculus'));
   row('Margin aligned',m.length&&step<=0.25,m.length?(step<=0.25?'Yes (step '+step.toFixed(1)+' mm)':'Step of '+step.toFixed(1)+' mm: a visible notch'):'No margin suture: the margin heals notched');
   row('Margin sutured first',st.order[0]==='m',st.order[0]==='m'?'Yes':'No');
   row('Tarsus closed (partial thickness)',tt.length>=1&&closedOver(0.4,3.6,1)&&!st.sut.some(function(s){return s.bad==='full'}),st.sut.some(function(s){return s.bad==='full'})?'Full-thickness tarsal suture: corneal abrasion':tt.length?(closedOver(0.4,3.6,1)?'Yes ('+tt.length+')':'Gaps remain in the tarsal plate'):'Not closed: the lid is weak and the notch widens');
   row('Skin closed',sk.length&&closedOver(0.7,L-1.2),sk.length?(closedOver(0.7,L-1.2)?'Yes ('+sk.length+')':'Gaps remain in the skin'):'Not closed');
   row('Margin suture ends',st.ends==='long',st.ends==='long'?'Long, tucked under a skin suture':st.ends==='short'?'Cut short: the stiff ends rub the cornea':'Not decided');
   var notch=!(m.length&&step<=0.25&&tt.length&&closedOver(0.4,3.6,1));
   var t=el('div');t.innerHTML='<div class="ss-h" style="margin-top:8px">One week later</div><table class="ss-t">'+rows.join('')+'</table>';
   t.appendChild(el('div',{'class':'ss-fb '+(ok===tot?'ok':notch?'no':'warn')},ok===tot?'Smooth, well-aligned margin with no notch. Remove the skin sutures at about 5 to 7 days and the margin suture at about 10 to 14 days.':notch?'The margin has healed with a notch. Notches come from an unaligned margin or an unsupported tarsus; a late notch may need a wedge excision and repair.':'The margin is smooth, but see the points above.'));
   st.review=t;st.notch=notch;st.healed=true;panel();draw(true)}
  // ---- drawing
  function draw(rev){var x=cv.x;x.clearRect(0,0,W,H);var sp=stepNow();var showRev=st.review;
   // globe
   x.fillStyle='#f3efe8';x.fillRect(0,0,W,OY);var ic=P(-0.6,-5.1);
   var ig=x.createRadialGradient(ic[0],ic[1],10,ic[0],ic[1],5.6*S);ig.addColorStop(0,'#4a2c18');ig.addColorStop(.6,'#6b4426');ig.addColorStop(1,'#3a2212');x.fillStyle=ig;x.beginPath();x.arc(ic[0],ic[1],5.6*S,0,2*Math.PI);x.fill();
   x.fillStyle='#0d0d0d';x.beginPath();x.arc(ic[0],ic[1],1.9*S,0,2*Math.PI);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(ic[0]-18,ic[1]-14,6,0,2*Math.PI);x.fill();
   x.strokeStyle='rgba(190,60,60,.25)';x.lineWidth=1;for(var v=0;v<7;v++){x.beginPath();x.moveTo(20+v*60,OY-4);x.quadraticCurveTo(40+v*60,OY-30,10+v*65,OY-60);x.stroke()}
   // each lid piece: skin, margin band, lashes, tarsus outline
   function piece(sideL){var dy=sideL?sp:0;x.save();x.beginPath();
    if(sideL){x.moveTo(0,P(0,-0.3+dy)[1]);for(var Y=-0.3+dy;Y<=L+0.01;Y+=0.1){var q=P(-half(Y),Y);x.lineTo(q[0],q[1])}x.lineTo(OX,H);x.lineTo(0,H)}
    else{x.moveTo(W,P(0,-0.3)[1]);for(var Y2=-0.3;Y2<=L+0.01;Y2+=0.1){var q2=P(half(Y2),Y2);x.lineTo(q2[0],q2[1])}x.lineTo(OX,H);x.lineTo(W,H)}
    x.closePath();x.clip();
    var sg=x.createLinearGradient(0,OY,0,H);sg.addColorStop(0,'#d9a383');sg.addColorStop(1,'#e8bc9c');x.fillStyle=sg;x.fillRect(0,OY-30,W,H);
    x.strokeStyle='rgba(150,90,60,.25)';x.lineWidth=1.2;for(var c=0;c<5;c++){var yy=P(0,5.5+c*1.6+dy)[1];x.beginPath();x.moveTo(0,yy);x.quadraticCurveTo(W/2,yy+10,W,yy-2);x.stroke()}
    // tarsal plate seen through the skin
    var t0=P(-9,0.45+dy),t1=P(9,4.2+dy);x.fillStyle='rgba(255,236,220,.20)';x.strokeStyle='rgba(150,95,65,.18)';x.lineWidth=1;x.beginPath();x.moveTo(t0[0],t0[1]);x.lineTo(t1[0],t0[1]);x.lineTo(t1[0],t1[1]-14);x.quadraticCurveTo(t1[0],t1[1],t1[0]-30,t1[1]);x.lineTo(t0[0]+30,t1[1]);x.quadraticCurveTo(t0[0],t1[1],t0[0],t1[1]-14);x.closePath();x.fill();x.stroke();
    // margin band: posterior border, meibomian orifices, grey line, lash line
    var m0=P(0,-0.3+dy)[1],m1=P(0,0.42+dy)[1];x.fillStyle='#c9826a';x.fillRect(0,m0,W,m1-m0);x.fillStyle='rgba(255,220,210,.45)';x.fillRect(0,m0,W,3);
    x.fillStyle='rgba(250,240,200,.9)';for(var k=8;k<W;k+=13){x.beginPath();x.arc(k,P(0,-0.12+dy)[1],1.4,0,2*Math.PI);x.fill()}
    x.strokeStyle='#8a8f94';x.lineWidth=1.3;x.beginPath();x.moveTo(0,P(0,dy)[1]);x.lineTo(W,P(0,dy)[1]);x.stroke();
    x.lineCap='round';LASH.forEach(function(l){var lx=l[0],ly=m1-1+l[3];x.strokeStyle='rgba(28,16,10,'+(0.75+0.25*l[2])+')';x.lineWidth=1.1+0.6*l[2];x.beginPath();x.moveTo(lx,ly);x.quadraticCurveTo(lx-1-l[2]*2,ly+l[1]*0.65,lx-3-l[2]*5,ly+l[1]);x.stroke()});
    x.restore()}
   piece(true);piece(false);
   // punctum (medial, on the margin)
   var pu=P(8.8,-0.1);x.fillStyle='#e6b19c';x.beginPath();x.arc(pu[0],pu[1],5,0,2*Math.PI);x.fill();x.fillStyle='#2b1510';x.beginPath();x.arc(pu[0],pu[1],1.8,0,2*Math.PI);x.fill();
   // wound interior: raw tissue with the cut tarsus in its walls
   if(!(showRev&&!st.notch)){x.beginPath();var pts=[];for(var Y=sp-0.3;Y<=L;Y+=0.1)pts.push(P(-half(Y),Y));for(var Y3=L;Y3>=-0.3;Y3-=0.1)pts.push(P(half(Y3),Y3));
    x.moveTo(pts[0][0],pts[0][1]);pts.forEach(function(q){x.lineTo(q[0],q[1])});x.closePath();var wg=x.createLinearGradient(OX-30,0,OX+30,0);wg.addColorStop(0,'#6e140c');wg.addColorStop(.5,'#3c0904');wg.addColorStop(1,'#6e140c');x.fillStyle=wg;x.fill();
    x.strokeStyle='#f1dccb';x.lineWidth=3;[[-1,sp],[1,0]].forEach(function(o){x.beginPath();for(var Y=0.45+o[1];Y<=4.2+o[1];Y+=0.1){var q=P(o[0]*half(Y)*0.82,Y);Y===0.45+o[1]?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1])}if(half(2+o[1])>0.15)x.stroke()})}
   if(showRev&&st.notch){var nq=P(0,0);x.fillStyle='#f3efe8';x.beginPath();x.moveTo(nq[0]-16,nq[1]-8);x.quadraticCurveTo(nq[0],nq[1]+16,nq[0]+16,nq[1]-8);x.closePath();x.fill()}
   if(showRev&&!st.notch){x.strokeStyle='rgba(170,80,60,.45)';x.lineWidth=1.2;x.beginPath();var a0=P(0,0.5),a1=P(0,L-0.8);x.moveTo(a0[0],a0[1]);x.lineTo(a1[0],a1[1]);x.stroke()}
   // sutures
   if(!showRev)st.sut.forEach(function(s){var aL=P(-half(s.Lp.rel+sp)-s.Lp.bite,s.Lp.rel+sp),aR=P(half(s.Rp.rel)+s.Rp.bite,s.Rp.rel);var col=s.bad?'#ff8a3d':TOOLS[s.k].col;
    x.strokeStyle=col;x.lineWidth=s.k==='m'?2.6:2;if(s.k==='t')x.setLineDash([4,3]);x.beginPath();x.moveTo(aL[0],aL[1]);x.lineTo(aR[0],aR[1]);x.stroke();x.setLineDash([]);
    x.fillStyle=col;[aL,aR].forEach(function(q){x.beginPath();x.arc(q[0],q[1],2.6,0,2*Math.PI);x.fill()});
    if(s.k==='m'&&!s.bad){var mid=[(aL[0]+aR[0])/2,(aL[1]+aR[1])/2];x.lineWidth=1.6;x.beginPath();x.moveTo(mid[0],mid[1]);if(st.ends==='long'){x.quadraticCurveTo(mid[0]+10,mid[1]+30,mid[0]+4,mid[1]+62);x.moveTo(mid[0],mid[1]);x.quadraticCurveTo(mid[0]+18,mid[1]+28,mid[0]+16,mid[1]+60)}else{x.lineTo(mid[0]+4,mid[1]+6)}x.stroke()}
    if(s.k==='s'){var md=[(aL[0]+aR[0])/2,(aL[1]+aR[1])/2];x.lineWidth=1.4;x.beginPath();x.moveTo(md[0],md[1]);x.lineTo(md[0]+7,md[1]+6);x.moveTo(md[0],md[1]);x.lineTo(md[0]+8,md[1]+1);x.stroke()}});
   if(st.pend){var pq=st.pend;var pp=P(pq.x,pq.y);x.fillStyle='#ffcf5a';x.strokeStyle='#5a4300';x.lineWidth=1;x.beginPath();x.arc(pp[0],pp[1],4.5,0,2*Math.PI);x.fill();x.stroke()}
   // labels
   if(st.labels){x.font='12px sans-serif';function lab(t,X,Y,tx,ty){var a=P(X,Y);x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=1;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(tx,ty);x.stroke();
     var w=x.measureText(t).width+8;var bx=Math.max(4,Math.min(W-w-4,tx-w/2));x.fillStyle='rgba(12,15,20,.78)';x.fillRect(bx,ty-9,w,17);x.fillStyle='#fff';x.fillText(t,bx+4,ty+4)}
    lab('grey line',-7.5,sp,50,OY-30);lab('meibomian orifices',-4.2,-0.12+sp,140,OY-62);lab('lash line',5.4,0.6,380,OY+44);lab('tarsal plate (under the skin)',5.2,2.8,350,OY+104);lab('punctum',8.8,-0.1,430,OY-46);
    if(!showRev&&half(2)>0.2)lab('cut tarsus',0.5,2.4,300,OY+170)}
   if(showRev){x.fillStyle='rgba(12,15,20,.78)';x.fillRect(12,H-36,150,24);x.fillStyle='#fff';x.font='13px sans-serif';x.fillText('One week later',20,H-19)}
   x.fillStyle='rgba(20,20,20,.75)';x.fillRect(W-16-S,H-20,S,3);x.font='12px sans-serif';x.fillText('1 mm',W-16-S,H-26)}
  cv.c.addEventListener('click',function(e){if(st.review){st.review=null;st.healed=false;panel();draw();return}var p=ptr(cv,e);var m={x:(p.x-OX)/S,y:(p.y-OY)/S};
   if(!st.globe||!st.canal){st.msg='First examine the globe and check the canaliculus (buttons on the right).';panel();return}
   var sd=side(m);if(!sd){st.msg='Click on the lid either side of the wound, not in the gap.';panel();return}
   if(!st.pend){st.pend={x:m.x,y:m.y,sd:sd};st.msg='';panel();draw()}else{var a=st.pend.sd;st.pend=null;place(a,sd)}});
  // ---- canalicular laceration: decisions, with a matching drawing
  function cfig(o){var s='<svg viewBox="0 0 480 300" role="img" aria-label="Medial lower lid laceration through the canaliculus"><defs><linearGradient id="lsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a383"/><stop offset="1" stop-color="#e8bc9c"/></linearGradient></defs>';
   s+='<rect width="480" height="300" fill="#f3efe8"/><circle cx="170" cy="-10" r="120" fill="#6b4426"/><circle cx="170" cy="-10" r="42" fill="#0d0d0d"/>';
   s+='<path d="M0 100 L480 100 L480 300 L0 300 Z" fill="url(#lsk)"/><rect x="0" y="92" width="480" height="16" fill="#c9826a"/><line x1="0" y1="99" x2="480" y2="99" stroke="#8a8f94" stroke-width="1.3"/>';
   LASH.forEach(function(l){if(l[0]>300)return;s+='<path d="M'+l[0].toFixed(1)+' '+(107+l[3])+' q'+(-1-l[2]*2).toFixed(1)+' '+(l[1]*0.65).toFixed(1)+' '+(-3-l[2]*5).toFixed(1)+' '+l[1].toFixed(1)+'" stroke="rgba(28,16,10,'+(0.75+0.25*l[2]).toFixed(2)+')" stroke-width="'+(1.1+0.6*l[2]).toFixed(2)+'" stroke-linecap="round" fill="none"/>'});
   s+='<circle cx="330" cy="98" r="6" fill="#e6b19c"/><circle cx="330" cy="98" r="2" fill="#2b1510"/>';
   s+='<path d="M330 104 L330 122 L470 122" stroke="'+(o.stent?'#2f6bff':'rgba(90,40,30,.45)')+'" stroke-width="'+(o.stent?3:2)+'" stroke-dasharray="'+(o.stent?'0':'5 4')+'" fill="none"/>';
   if(!o.closed)s+='<path d="M372 92 L364 240 L384 240 L392 92 Z" fill="#5a0f08"/>';else s+='<path d="M380 108 L376 236" stroke="rgba(170,80,60,.5)" stroke-width="1.4"/>';
   if(o.ends)s+='<circle cx="370" cy="122" r="4" fill="none" stroke="#ffcf5a" stroke-width="2"/><circle cx="388" cy="122" r="4" fill="none" stroke="#ffcf5a" stroke-width="2"/>';
   s+='<g font-size="12" font-family="sans-serif" fill="#fff"><rect x="236" y="54" width="62" height="17" fill="rgba(12,15,20,.78)"/><text x="241" y="66">punctum</text><line x1="298" y1="64" x2="326" y2="94" stroke="#fff"/>';
   s+='<rect x="404" y="148" width="72" height="17" fill="rgba(12,15,20,.78)"/><text x="409" y="160">canaliculus</text><line x1="430" y1="148" x2="430" y2="124" stroke="#fff"/>';
   s+='<rect x="18" y="270" width="160" height="17" fill="rgba(12,15,20,.78)"/><text x="23" y="282">nose to the right</text>';
   if(o.label)s+='<rect x="190" y="270" width="'+(o.label.length*6.6+12)+'" height="17" fill="rgba(12,15,20,.78)"/><text x="196" y="282">'+o.label+'</text>';
   return s+'</g></svg>'}
  var CC=[{t:'Medial laceration through the canaliculus',h:'Age 6, dog bite; a full-thickness laceration of the right lower lid 4 mm medial to the punctum. The globe is intact.',
    f:[cfig({}),cfig({label:'Probe the punctum'}),cfig({ends:1,label:'Find both cut ends'}),cfig({stent:1,label:'Stent through both ends'}),cfig({stent:1,closed:1,label:'Lid closed over the stent'})],
    steps:[
    {s:'Suspect the canaliculus',q:'A laceration medial to the punctum suggests:',o:['A canalicular laceration: probe the punctum to confirm','Only a skin cut','A lacrimal gland injury','An orbital floor fracture'],a:0,e:'Medial lid lacerations, especially from dog bites, often divide the canaliculus.'},
    {s:'Find the cut ends',q:'Where is the medial cut end usually found?',o:['Deep in the wound, pale and rolled, with a pouting mucosal ring; a microscope and irrigation through the upper punctum help','On the skin surface','In the lacrimal sac only','It cannot be found; ligate it'],a:0,e:'The medial end retracts and lies deep; magnification and good lighting make the repair.'},
    {s:'Repair early over a stent',q:'How and when do you repair it?',o:['Within about 24 to 48 hours, with a mono- or bicanalicular stent through both cut ends','Wait a month for the swelling to settle','Close the skin only','Probe and syringe weekly instead'],a:0,e:'Early repair over a stent gives the best chance of a patent canaliculus; the stent usually stays for several weeks to a few months.'},
    {s:'Close the lid over the stent',q:'After the canaliculus, the lid is closed:',o:['With the medial lid repositioned to the posterior lacrimal crest (pericanalicular sutures), then skin','Skin only, the canaliculus will hold','With tight full-thickness sutures through the stent','Left open to drain'],a:0,e:'Pericanalicular sutures take tension off the anastomosis and keep the medial lid against the globe.'},
    {s:'Bites: wider care',q:'Additional care after a dog bite?',o:['Tetanus cover, antibiotic prophylaxis and rabies risk assessment','Nothing more','Steroids only','Delay all treatment'],a:0,e:'Bites are contaminated wounds; check tetanus and rabies risk and give antibiotic prophylaxis.'}]}];
  function canal(box){var r=proc(box,{cases:CC,fig:function(ci,si){var f=CC[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawing of the right lower lid; not to scale.'});var l=box.querySelector('.ss-list');if(l)l.style.display='none'}
  reset(0)};
