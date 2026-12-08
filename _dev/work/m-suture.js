 /* ---------- Corneal laceration suturing ---------- */
 M.suture=function(root){css();
  var S=34,cx=240,cy=240,CR=5.75;
  var CASES=[
   {t:'Paracentral corneal laceration',h:'Age 24, struck by a wire; 5 mm full-thickness corneal laceration, iris not prolapsed, chamber formed with OVD.',w:[[-3.6,0.4],[0.6,3.6]]},
   {t:'Corneoscleral laceration',h:'Age 31, sharp injury; the wound runs from clear cornea across the limbus onto the sclera.',w:[[2.6,-1.2],[7.2,0.9]],limbus:1},
   {t:'Angled (L-shaped) laceration',h:'Age 9, scissors injury; the wound changes direction once.',w:[[-3.4,2.8],[-0.6,1.8],[2.4,3.6]]}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,480);
  left.appendChild(el('p',{'class':'ss-meta'},'Surgeon’s view. Click where the needle enters, then where it exits on the other side of the wound. The dashed circle is the central 3 mm (visual axis zone).'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){st={i:i,c:CASES[i],sut:[],pend:null,depth:90,res:'',leaks:[],buried:false,msg:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel();draw()}
  function len(v){return Math.sqrt(v.x*v.x+v.y*v.y)}
  function segX(p,q,a,b){var d=(q.x-p.x)*(b.y-a.y)-(q.y-p.y)*(b.x-a.x);if(Math.abs(d)<1e-9)return null;var t=((a.x-p.x)*(b.y-a.y)-(a.y-p.y)*(b.x-a.x))/d,u=((a.x-p.x)*(q.y-p.y)-(a.y-p.y)*(q.x-p.x))/d;return (t>=0&&t<=1&&u>=0&&u<=1)?{t:t,u:u,x:p.x+t*(q.x-p.x),y:p.y+t*(q.y-p.y)}:null}
  function wound(){return st.c.w.map(function(p){return {x:p[0],y:p[1]}})}
  function wLen(){var w=wound(),L=0;for(var i=1;i<w.length;i++)L+=len({x:w[i].x-w[i-1].x,y:w[i].y-w[i-1].y});return L}
  function place(E,X){var w=wound(),hits=[],acc=0;
   for(var i=1;i<w.length;i++){var h=segX(E,X,w[i-1],w[i]);var sl=len({x:w[i].x-w[i-1].x,y:w[i].y-w[i-1].y});if(h){h.seg=i;h.s=acc+h.u*sl;h.dir={x:(w[i].x-w[i-1].x)/sl,y:(w[i].y-w[i-1].y)/sl};hits.push(h)}acc+=sl}
   if(hits.length!==1){st.msg=hits.length?'That suture crosses the wound more than once.':'That suture does not cross the wound: the entry and exit must be on opposite sides.';panel();return}
   var h=hits[0];var a=len({x:h.x-E.x,y:h.y-E.y}),b=len({x:X.x-h.x,y:X.y-h.y});var sv={x:X.x-E.x,y:X.y-E.y};var sl2=len(sv);
   var cosang=Math.abs((sv.x*h.dir.x+sv.y*h.dir.y)/sl2);var ang=90-Math.acos(Math.min(1,cosang))*180/Math.PI;// deviation from perpendicular
   var r=len(h);var tgt=r<2.5?[0.75,1.25]:[1.25,2.0];
   // distance of the suture line segment from the centre (visual axis)
   var t0=Math.max(0,Math.min(1,-(E.x*sv.x+E.y*sv.y)/(sl2*sl2)));var near=len({x:E.x+t0*sv.x,y:E.y+t0*sv.y});
   st.sut.push({E:E,X:X,h:h,a:a,b:b,ang:ang,r:r,tgt:tgt,depth:st.depth,axis:near<1.5,limbus:Math.abs(r-CR)<0.45});st.msg='';st.res='';st.leaks=[];panel();draw()}
  function q(s){var p=[];var eq=Math.abs(s.a-s.b);
   if(eq>0.35)p.push('unequal bites ('+s.a.toFixed(1)+' and '+s.b.toFixed(1)+' mm): the wound edges will override');
   var avg=(s.a+s.b)/2;if(avg<s.tgt[0]-0.1)p.push('bites too short for this position (aim '+s.tgt[0]+'–'+s.tgt[1]+' mm each side)');if(avg>s.tgt[1]+0.15)p.push('bites too long (aim '+s.tgt[0]+'–'+s.tgt[1]+' mm each side)');
   if(s.ang>20)p.push('not perpendicular to the wound ('+Math.round(s.ang)+'° off): it will drag the edges sideways');
   if(s.depth<80)p.push('too shallow ('+s.depth+'%): the inner wound gapes');if(s.depth>95)p.push('full thickness: a track for leakage and infection');
   if(s.axis)p.push('crosses the visual axis: a scar there spoils vision');return p}
  function panel(){var c=st.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Bite depth'));[50,70,90,100].forEach(function(d){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st.depth===d?'true':'false'},d===100?'Full thickness':d+'%');b.onclick=function(){st.depth=d;panel()};r.appendChild(b)});pan.appendChild(r);
   var r2=el('div',{'class':'ss-row'});
   var sd=el('button',{'class':'ss-b pri',type:'button'},'Seidel test');sd.onclick=seidel;r2.appendChild(sd);
   var bk=el('button',{'class':'ss-b',type:'button','aria-pressed':st.buried?'true':'false'},'Rotate and bury the knots');bk.onclick=function(){st.buried=true;st.res='';panel();draw()};r2.appendChild(bk);
   var un=el('button',{'class':'ss-b',type:'button'},'Remove last suture');un.onclick=function(){st.sut.pop();st.res='';st.leaks=[];panel();draw()};r2.appendChild(un);
   var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=function(){reset(st.i)};r2.appendChild(rs);pan.appendChild(r2);
   pan.appendChild(el('p',{style:'font-size:14px;margin:4px 0'},st.pend?'Now click the <b>exit</b> point on the other side of the wound.':'Click the <b>entry</b> point for the next suture. Sutures placed: <b>'+st.sut.length+'</b>.'));
   if(st.msg)pan.appendChild(el('div',{'class':'ss-fb warn'},st.msg));
   if(st.sut.length){var s=st.sut[st.sut.length-1],p=q(s);pan.appendChild(el('div',{'class':'ss-fb '+(p.length?'warn':'ok')},'<b>Suture '+st.sut.length+':</b> '+(p.length?p.join('; ')+'.':'good: equal bites, right length, perpendicular, 90% depth.')+(st.c.limbus&&st.sut.length===1?(s.limbus?' Good: you started at the limbus, the key landmark.':' Tip: in a corneoscleral wound, place the first suture at the limbus to realign the landmark.'):'')))}
   if(st.res)pan.appendChild(el('div',null,st.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'10-0 nylon. Bites: shorter near the centre (about 1 mm each side), longer towards the periphery (1.5–2 mm), so peripheral sutures flatten the cornea and the centre stays smooth. Close gaps to about 1.5–2 mm.'))}
  function seidel(){if(!st.sut.length){st.msg='Place sutures first.';panel();return}
   var L=wLen(),ss=st.sut.map(function(s){return s.h.s}).sort(function(a,b){return a-b});var pts=[0].concat(ss,[L]);var leaks=[];
   for(var i=1;i<pts.length;i++){var gap=pts[i]-pts[i-1];var lim=(i===1||i===pts.length-1)?1.3:2.2;if(gap>lim)leaks.push((pts[i]+pts[i-1])/2)}
   var bad=st.sut.filter(function(s){return s.depth<80||s.depth>95});bad.forEach(function(s){leaks.push(s.h.s)});
   st.leaks=leaks;var probs=st.sut.map(function(s,k){var p=q(s);return p.length?'Suture '+(k+1)+': '+p.join('; ')+'.':''}).filter(Boolean);
   var ok=!leaks.length&&!probs.length&&st.buried;var t=leaks.length?'<b>Seidel positive:</b> aqueous leaks at '+leaks.length+' point'+(leaks.length>1?'s':'')+' (green streams). Close the gaps or replace shallow/full-thickness bites.':'<b>Seidel negative:</b> the wound is watertight.';
   if(!st.buried)t+=' Rotate and bury the knots before you finish: exposed knots irritate and attract infection.';
   if(probs.length)t+='<br>'+probs.join('<br>');if(ok)t+=' Excellent closure: '+st.sut.length+' sutures.';
   st.res='<div class="ss-fb '+(ok?'ok':leaks.length?'no':'warn')+'">'+t+'</div>';panel();draw()}
  function P(p){return [cx+p.x*S,cy+p.y*S]}
  function draw(){var x=cv.x;x.clearRect(0,0,480,480);x.fillStyle='#0c0f14';x.fillRect(0,0,480,480);
   x.fillStyle='#e9e4dc';x.beginPath();x.arc(cx,cy,235,0,2*Math.PI);x.fill();x.fillStyle='#6b4a2e';x.beginPath();x.arc(cx,cy,CR*S,0,2*Math.PI);x.fill();
   x.fillStyle='#111';x.beginPath();x.arc(cx,cy,1.6*S,0,2*Math.PI);x.fill();x.fillStyle='rgba(180,220,255,.22)';x.beginPath();x.arc(cx,cy,CR*S,0,2*Math.PI);x.fill();
   x.strokeStyle='rgba(150,170,190,.9)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,CR*S,0,2*Math.PI);x.stroke();
   x.setLineDash([5,5]);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.beginPath();x.arc(cx,cy,1.5*S,0,2*Math.PI);x.stroke();x.setLineDash([]);
   var w=wound();x.strokeStyle='#2a0d05';x.lineWidth=5;x.lineCap='round';x.beginPath();w.forEach(function(p,i){var q2=P(p);i?x.lineTo(q2[0],q2[1]):x.moveTo(q2[0],q2[1])});x.stroke();
   x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.beginPath();w.forEach(function(p,i){var q2=P(p);i?x.lineTo(q2[0],q2[1]):x.moveTo(q2[0],q2[1])});x.stroke();
   st.sut.forEach(function(s){var e=P(s.E),o=P(s.X),k=P(s.h);var good=!q(s).length;x.strokeStyle=good?'#2f6bff':'#ff8a3d';x.lineWidth=2.2;x.beginPath();x.moveTo(e[0],e[1]);x.lineTo(o[0],o[1]);x.stroke();
    x.fillStyle=good?'#2f6bff':'#ff8a3d';var kp=st.buried?e:k;x.beginPath();x.arc(kp[0],kp[1],3.5,0,2*Math.PI);x.fill()});
   if(st.pend){var e2=P(st.pend);x.fillStyle='#ffcf5a';x.beginPath();x.arc(e2[0],e2[1],4,0,2*Math.PI);x.fill()}
   // leaks along the wound
   if(st.leaks.length){var acc=0;st.leaks.forEach(function(s){var a=0,ww=wound();for(var i=1;i<ww.length;i++){var sl=len({x:ww[i].x-ww[i-1].x,y:ww[i].y-ww[i-1].y});if(s<=a+sl){var u=(s-a)/sl;var pt={x:ww[i-1].x+u*(ww[i].x-ww[i-1].x),y:ww[i-1].y+u*(ww[i].y-ww[i-1].y)};var pp=P(pt);x.strokeStyle='rgba(120,255,120,.9)';x.lineWidth=3;x.beginPath();x.moveTo(pp[0],pp[1]);x.bezierCurveTo(pp[0]+8,pp[1]+20,pp[0]-6,pp[1]+40,pp[0]+4,pp[1]+60);x.stroke();break}a+=sl}})}
   x.fillStyle='rgba(255,255,255,.85)';x.fillRect(16,462,S,3);x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('1 mm',16,456)}
  cv.c.addEventListener('click',function(e){var p=ptr(cv,e);var m={x:(p.x-cx)/S,y:(p.y-cy)/S};if(!st.pend){st.pend=m;st.msg='';panel();draw()}else{var E=st.pend;st.pend=null;place(E,m)}});
  reset(0)};
 /* ---------- Penetrating keratoplasty suturing ---------- */
 M.pk=function(root){css();
  var S=34,cx=240,cy=240,GR=3.75;
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,480);
  left.appendChild(el('p',{'class':'ss-meta'},'A 7.5 mm graft. Click on the graft–host junction to place each interrupted 10-0 nylon suture. 12 o’clock is at the top.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st;
  function reset(){st={s:[],tension:1,res:'',msg:''};panel();draw()}
  function clockOf(a){var h=Math.round(((90-a)%360+360)%360/30)%12;return h===0?12:h}
  function adiff(a,b){var d=Math.abs(((a-b)%360+540)%360-180);return d}
  function panel(){pan.innerHTML='<div class="ss-case"><b>Penetrating keratoplasty.</b> Age 45, keratoconus with central scarring after hydrops. The donor button is in place; place 16 interrupted sutures.</div>';
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Next suture tension'));[[0.6,'Loose'],[1,'Even'],[1.6,'Tight']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st.tension===o[0]?'true':'false'},o[1]);b.onclick=function(){st.tension=o[0];panel()};r.appendChild(b)});pan.appendChild(r);
   var r2=el('div',{'class':'ss-row'});var ck=el('button',{'class':'ss-b pri',type:'button'},'Finish and assess');ck.onclick=assess;r2.appendChild(ck);var un=el('button',{'class':'ss-b',type:'button'},'Remove last');un.onclick=function(){st.s.pop();st.res='';panel();draw()};r2.appendChild(un);var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=reset;r2.appendChild(rs);pan.appendChild(r2);
   pan.appendChild(el('p',{style:'font-size:14px'},'Sutures placed: <b>'+st.s.length+'</b> of 16.'));if(st.msg)pan.appendChild(el('div',{'class':'ss-fb '+st.msgc},st.msg));if(st.res)pan.appendChild(el('div',null,st.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'Cardinal sutures first: 12, then 6 (this one sets the tissue distribution), then 3 and 9. Then fill the gaps symmetrically, keeping sutures radial, equally spaced and evenly tight.'))}
  function add(a){var n=st.s.length,msg='',c='ok';
   var cardinal=[90,270,0,180];if(n===0&&adiff(a,90)>10){msg='Start with the first cardinal suture at 12 o’clock.';c='warn'}
   else if(n===1&&adiff(a,(st.s[0].a+180)%360)>8){msg='The second suture goes exactly opposite the first (6 o’clock). It decides how evenly the graft tissue is distributed.';c='warn'}
   else if((n===2||n===3)&&Math.min(adiff(a,0),adiff(a,180))>8){msg='Place the 3 and 9 o’clock cardinal sutures next.';c='warn'}
   else if(n<4)msg='Cardinal suture '+(n+1)+' at '+clockOf(a)+' o’clock.';
   if(n>=4){var nearest=Math.min.apply(null,st.s.map(function(s){return adiff(a,s.a)}));if(nearest<10){msg='Too close to another suture ('+Math.round(nearest)+'°). Aim for even spacing of 22.5°.';c='warn'}}
   st.s.push({a:a,t:st.tension});st.msg=msg;st.msgc=c;st.res='';panel();draw()}
  function assess(){var n=st.s.length;if(n<16){st.res='<div class="ss-fb warn">Only '+n+' sutures: a 7.5 mm graft usually needs 16 interrupted sutures (or a running suture).</div>';panel();return}
   var order=adiff(st.s[0].a,90)<=10&&adiff(st.s[1].a,270)<=8&&Math.min(adiff(st.s[2].a,0),adiff(st.s[2].a,180))<=8&&Math.min(adiff(st.s[3].a,0),adiff(st.s[3].a,180))<=8;
   var ang=st.s.map(function(s){return s.a}).sort(function(a,b){return a-b});var gaps=ang.map(function(a,i){return ((ang[(i+1)%n]-a)+360)%360});var maxg=Math.max.apply(null,gaps),ming=Math.min.apply(null,gaps);
   var mt=st.s.reduce(function(a,s){return a+s.t},0)/n;var vx=0,vy=0;st.s.forEach(function(s){var d=s.t-mt;vx+=d*Math.cos(2*s.a*Math.PI/180);vy+=d*Math.sin(2*s.a*Math.PI/180)});
   gaps.forEach(function(gp,i){var mid=ang[i]+gp/2;var d=(gp-22.5)/22.5*0.3;vx-=d*Math.cos(2*mid*Math.PI/180);vy-=d*Math.sin(2*mid*Math.PI/180)});
   var cyl=Math.sqrt(vx*vx+vy*vy)*3.0;var steep=((Math.atan2(vy,vx)*90/Math.PI)%180+180)%180;
   var leak=maxg>34;var t='<table class="ss-t"><tr><td>Cardinal order (12, 6, 3, 9)</td><td>'+(order?'<span class="ss-good">Correct</span>':'<span class="ss-bad">Not followed</span>')+'</td></tr>'
    +'<tr><td>Spacing</td><td>'+(maxg-ming<=10?'<span class="ss-good">Even</span>':'<span class="ss-mid">Uneven</span>')+' (gaps '+Math.round(ming)+'° to '+Math.round(maxg)+'°)</td></tr>'
    +'<tr><td>Wound</td><td>'+(leak?'<span class="ss-bad">Leaks through the widest gap</span>':'<span class="ss-good">Watertight</span>')+'</td></tr>'
    +'<tr><td>Expected astigmatism</td><td><b>'+cyl.toFixed(1)+' D</b>'+(cyl>=0.5?', steep at about '+Math.round(steep)+'°':'')+'</td></tr></table>';
   t+='<div class="ss-fb '+(order&&!leak&&cyl<1.5?'ok':'warn')+'">'+(cyl>=1.5?'Uneven tension or spacing has made the cornea steep along the tight sutures. Later, guided by topography, the tight suture(s) on the steep meridian can be removed selectively.':'Good balance of tension and spacing.')+'</div>';
   st.res=t;panel();draw()}
  function draw(){var x=cv.x;x.clearRect(0,0,480,480);x.fillStyle='#0c0f14';x.fillRect(0,0,480,480);
   // sclera with a few vessels, iris and pupil seen through the cornea, hazy host rim, clear donor button
   x.fillStyle='#ece6dc';x.beginPath();x.arc(cx,cy,235,0,2*Math.PI);x.fill();x.strokeStyle='rgba(180,60,50,.35)';x.lineWidth=1.2;for(var v=0;v<10;v++){var va=v*0.63+0.2;x.beginPath();x.moveTo(cx+Math.cos(va)*232,cy+Math.sin(va)*232);x.quadraticCurveTo(cx+Math.cos(va+0.12)*215,cy+Math.sin(va+0.12)*215,cx+Math.cos(va+0.05)*(5.9*S),cy+Math.sin(va+0.05)*(5.9*S));x.stroke()}
   var ir=x.createRadialGradient(cx,cy,1.6*S,cx,cy,5.75*S);ir.addColorStop(0,'#3b2414');ir.addColorStop(.5,'#6a4426');ir.addColorStop(1,'#4a2e18');x.fillStyle=ir;x.beginPath();x.arc(cx,cy,5.75*S,0,2*Math.PI);x.fill();
   x.strokeStyle='rgba(25,12,5,.35)';x.lineWidth=1;for(var a2=0;a2<6.283;a2+=0.07){x.beginPath();x.moveTo(cx+Math.cos(a2)*1.6*S,cy+Math.sin(a2)*1.6*S);x.lineTo(cx+Math.cos(a2)*5.6*S,cy+Math.sin(a2)*5.6*S);x.stroke()}
   x.fillStyle='#070707';x.beginPath();x.arc(cx,cy,1.5*S,0,2*Math.PI);x.fill();
   x.fillStyle='rgba(225,232,238,.28)';x.beginPath();x.arc(cx,cy,5.75*S,0,2*Math.PI);x.arc(cx,cy,GR*S,0,2*Math.PI,true);x.fill();
   x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.arc(cx,cy,GR*S,0,2*Math.PI);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(cx-1.6*S,cy-1.9*S,10,6,-0.6,0,2*Math.PI);x.fill();
   x.strokeStyle='rgba(235,240,245,.85)';x.lineWidth=1.6;x.beginPath();x.arc(cx,cy,GR*S,0,2*Math.PI);x.stroke();x.strokeStyle='rgba(150,165,180,.9)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,5.75*S,0,2*Math.PI);x.stroke();
   x.font='12px sans-serif';x.textAlign='center';[[12,90],[3,0],[6,270],[9,180]].forEach(function(o){var a=o[1]*Math.PI/180,lx=cx+Math.cos(a)*222,ly=cy-Math.sin(a)*222;x.fillStyle='rgba(12,15,20,.8)';x.beginPath();x.arc(lx,ly,11,0,2*Math.PI);x.fill();x.fillStyle='#e8edf3';x.fillText(o[0],lx,ly+4)});x.textAlign='left';
   st.s.forEach(function(s,i){var a=s.a*Math.PI/180,r1=(GR-0.9)*S,r2=(GR+0.9)*S;x.strokeStyle=s.t>1.2?'#ff6b6b':s.t<0.8?'#ffcf5a':'#2f6bff';x.lineWidth=s.t>1.2?3:2;x.beginPath();x.moveTo(cx+Math.cos(a)*r1,cy-Math.sin(a)*r1);x.lineTo(cx+Math.cos(a)*r2,cy-Math.sin(a)*r2);x.stroke();
    x.fillStyle='#fff';x.font='10px sans-serif';x.fillText(i+1,cx+Math.cos(a)*(r2+8)-4,cy-Math.sin(a)*(r2+8)+4)});
   x.font='12px sans-serif';x.fillStyle='rgba(12,15,20,.8)';x.fillRect(8,455,x.measureText('Blue: even  ·  red: tight  ·  yellow: loose').width+12,20);x.fillStyle='#e8edf3';x.fillText('Blue: even  ·  red: tight  ·  yellow: loose',14,470)}
  cv.c.addEventListener('click',function(e){var p=ptr(cv,e);var dx=(p.x-cx)/S,dy=(cy-p.y)/S;var r=Math.sqrt(dx*dx+dy*dy);if(Math.abs(r-GR)>1.1){st.msg='Click on the graft–host junction.';st.msgc='warn';panel();return}if(st.s.length>=24)return;add(((Math.atan2(dy,dx)*180/Math.PI)+360)%360)});
  reset()};
