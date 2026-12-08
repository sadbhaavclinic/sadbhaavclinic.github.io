 /* ---------- Retinal laser: PRP, sectoral PRP, PRP fill-in, barrage, demarcation, focal macular laser ---------- */
 M.prp=function(root){css();
  var CASES=[
   {t:'PRP for proliferative diabetic retinopathy',k:'prp',ideal:260,h:'Age 52, new vessels on the disc; first session of panretinal photocoagulation (right eye, light fundus).'},
   {t:'PRP in a darkly pigmented fundus',k:'prp',ideal:170,h:'Age 47, severe NPDR progressing to PDR; darkly pigmented fundus absorbs more energy.'},
   {t:'Sectoral PRP for a branch vein occlusion',k:'sector',ideal:240,h:'Age 64, hypertensive; superotemporal branch retinal vein occlusion 5 months ago, with wide capillary non-perfusion on angiography and new vessels elsewhere (NVE) near the arcade. Treat the affected sector only.'},
   {t:'PRP fill-in (second session)',k:'fill',ideal:230,h:'Age 55, PDR with persistent disc new vessels 6 weeks after a first session to the inferior retina. Complete the superior retina and fill gaps without re-treating old scars.'},
   {t:'Barrage of a horseshoe tear',k:'bar',ideal:220,h:'Age 58, acute PVD with a flat horseshoe tear at 11 o’clock in the periphery; no subretinal fluid.'},
   {t:'Demarcation laser for a localised detachment',k:'dem',ideal:220,h:'Age 34, myope (−6 D); asymptomatic atrophic hole with a shallow, localised subclinical detachment reaching the ora, found on routine examination; macula far away and attached. Wall it off with a line of laser.'},
   {t:'Focal laser for diabetic macular oedema',k:'focal',ideal:110,h:'Age 60; clinically significant macular oedema that spares the centre, from leaking microaneurysms temporal to the fovea inside a ring of hard exudate (matched to the fluorescein angiogram). Treat the leaking microaneurysms directly (modified ETDRS).'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,480);var cap=el('p',{'class':'ss-meta'});left.appendChild(cap);
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st,S=16,FX=200,FY=240;// fovea screen position, px per mm
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  var VES=[[[4.5,-0.3],[3,-2.2],[0,-3.4],[-3.5,-3.4],[-7,-2.6],[-10,-1.8]],[[4.5,0.3],[3,2.2],[0,3.4],[-3.5,3.4],[-7,2.6],[-10,1.8]],[[4.6,-0.6],[6,-3.5],[7,-7]],[[4.6,0.6],[6,3.5],[7,7]],[[4.2,-0.4],[2.6,-4.2],[1.6,-8.5]],[[4.2,0.4],[2.6,4.2],[1.6,8.5]]];
  VES=VES.map(function(L){var o=[];var P2=[L[0]].concat(L,[L[L.length-1]]);for(var i=1;i<P2.length-2;i++){for(var s=0;s<8;s++){var u=s/8,u2=u*u,u3=u2*u;var f=function(k){return 0.5*((2*P2[i][k])+(-P2[i-1][k]+P2[i+1][k])*u+(2*P2[i-1][k]-5*P2[i][k]+4*P2[i+1][k]-P2[i+2][k])*u2+(-P2[i-1][k]+3*P2[i][k]-3*P2[i+1][k]+P2[i+2][k])*u3)};o.push([f(0),f(1)])}}o.push(L[L.length-1]);return o});
  function d(a,b){return Math.sqrt((a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y))}
  function onVessel(p){for(var v=0;v<VES.length;v++){var L=VES[v];for(var i=1;i<L.length;i++){var A={x:L[i-1][0],y:L[i-1][1]},B={x:L[i][0],y:L[i][1]};var vx=B.x-A.x,vy=B.y-A.y,l2=vx*vx+vy*vy;var t=Math.max(0,Math.min(1,((p.x-A.x)*vx+(p.y-A.y)*vy)/l2));if(d(p,{x:A.x+t*vx,y:A.y+t*vy})<0.18)return true}}return false}
  function rng(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
  var F0={x:0,y:0},DISC={x:4.5,y:0},TEAR={x:0,y:0,r:0.9},DET={x:0,y:-2.2,rx:2.6,ry:2.3},HOLE={x:0.4,y:-3.0,r:0.28},ORA=-4.5,EXU={x:-1.9,y:0.15,r:1.55};
  var OLD=[],HEM=[],CWS=[];(function(){var r=rng(7);for(var y=0.8;y<13;y+=1.0)for(var x=-13;x<13;x+=1.0){var p={x:x+(r()-0.5)*0.3,y:y+(r()-0.5)*0.3};if(d(p,F0)>3.4&&d(p,DISC)>1.8&&d(p,F0)<12.8&&!onVessel(p)&&r()>0.12)OLD.push({x:p.x,y:p.y,r:0.25})}
   var r2=rng(11);while(HEM.length<46){var q={x:-11+r2()*15,y:-11+r2()*10.6};if(d(q,F0)>1.2&&d(q,F0)<12.5&&d(q,DISC)>1.2)HEM.push({x:q.x,y:q.y,a:Math.atan2(q.y,q.x-4.5)})}
   CWS=[{x:-2.2,y:-2.6},{x:-5.5,y:-1.7},{x:0.8,y:-4.6}]})();
  var MA=[[-1.2,-0.6],[-1.6,0.4],[-2.1,-0.2],[-1.0,1.1],[-2.5,0.9],[-1.8,-1.3],[-2.7,-0.9],[-1.2,-1.2],[-2.2,1.6],[-1.5,1.5],[-3.0,0.2],[-0.7,0.6]].map(function(a){return {x:a[0],y:a[1]}}),MAF={x:-0.3,y:0.15};
  function view(k){return k==='bar'||k==='dem'?[40,240]:k==='focal'?[56,240]:[16,200]}
  function reset(i){var c=CASES[i],v=view(c.k);S=v[0];FX=v[1];FY=240;st={i:i,c:c,b:[],pw:c.k==='focal'?150:200,sp:c.k==='focal'?100:(c.k==='bar'||c.k==='dem')?300:500,gap:1,pat:1,res:''};
   [].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});
   cap.textContent={prp:'Right eye: macula at the left of the disc. The dashed circle is 3 mm from the fovea (stay outside it); the small circle is 0.5 mm from the disc margin.',
    sector:'Right eye. Superotemporal vein occlusion: flame haemorrhages, cotton wool spots and a dilated vein above the horizontal raphe (dashed line). Stay outside the 3 mm circle and the disc circle.',
    fill:'Right eye. Pigmented scars from the first session cover the inferior retina; the superior retina is untreated.',
    bar:'Peripheral view centred on the tear (1 mm scale shown). Place burns on attached retina around the tear.',
    dem:'Peripheral view (1 mm scale). The grey, elevated area is the shallow detachment running up to the ora; the red spot is the atrophic hole.',
    focal:'Macular view (1 mm scale). Inner dashed circle: 500 µm from the foveal centre. Outer circle: 3 mm. Red dots: leaking microaneurysms inside a ring of hard exudate.'}[c.k];panel();draw()}
  function ell(p){var dx=p.x-DET.x,dy=p.y-DET.y,e=Math.sqrt(dx*dx/(DET.rx*DET.rx)+dy*dy/(DET.ry*DET.ry)),L=Math.sqrt(dx*dx+dy*dy);var a=Math.atan2(dy/DET.ry,dx/DET.rx);if(a<-Math.PI/2)a+=2*Math.PI;return {e:e,o:e?L*(1-1/e):-9,a:a}}
  function addBurn(p){var c=st.c,sp=st.sp/1000,I=st.pw/c.ideal;var b={x:p.x,y:p.y,r:sp/2,I:I};
   if(c.k==='prp'||c.k==='sector'||c.k==='fill'){b.mac=d(p,F0)<3.0;b.disc=d(p,DISC)<1.4;b.ves=onVessel(p);b.out=d(p,F0)>13.5;b.outT=!(p.y<0.2&&p.x<4.5);b.old=OLD.some(function(o){return d(o,b)<o.r+b.r*0.85});b.sup=p.y<0}
   else if(c.k==='bar')b.inTear=d(p,TEAR)<TEAR.r;else if(c.k==='dem'){var E=ell(p);b.det=E.e<1;b.o=E.o;b.a=E.a}else b.fov=d(p,F0)<0.5;
   b.ovl=st.b.some(function(o){return d(o,b)<(o.r+b.r)*0.85});st.b.push(b)}
  function place(p){var n=st.pat,step=(st.sp/1000)*(1+st.gap);var off=(n-1)/2;for(var i=0;i<n;i++)for(var j=0;j<n;j++)addBurn({x:p.x+(i-off)*step,y:p.y+(j-off)*step});st.res='';panel();draw()}
  function panel(){var c=st.c,fo=c.k==='focal';pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   function seg(lbl,key,opts){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));opts.forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st[key]===o[0]?'true':'false'},o[1]);b.onclick=function(){st[key]=o[0];panel()};r.appendChild(b)});pan.appendChild(r)}
   seg('Spot size (retina)','sp',fo?[[50,'50 µm'],[100,'100 µm'],[200,'200 µm']]:[[200,'200 µm'],[300,'300 µm'],[500,'500 µm']]);
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Power'));var i=el('input',{type:'range',min:40,max:500,step:10,value:st.pw,'aria-label':'Laser power'});var v=el('span',{'class':'ss-val'},st.pw+' mW (0.1 s)');i.oninput=function(){st.pw=+i.value;v.textContent=st.pw+' mW (0.1 s)'};r.appendChild(i);r.appendChild(v);pan.appendChild(r);
   seg('Spacing','gap',[[0.5,'½ burn width'],[1,'1 burn width'],[2,'2 burn widths']]);seg('Pattern','pat',fo?[[1,'Single'],[3,'3 × 3']]:[[1,'Single'],[3,'3 × 3'],[4,'4 × 4']]);
   var r2=el('div',{'class':'ss-row'});var ck=el('button',{'class':'ss-b pri',type:'button'},'Assess the treatment');ck.onclick=assess;r2.appendChild(ck);
   var un=el('button',{'class':'ss-b',type:'button'},'Undo last click');un.onclick=function(){st.b.splice(st.b.length-st.pat*st.pat,st.pat*st.pat);st.res='';panel();draw()};r2.appendChild(un);
   var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=function(){reset(st.i)};r2.appendChild(rs);pan.appendChild(r2);
   pan.appendChild(el('p',{style:'font-size:14px'},'Burns placed: <b>'+st.b.length+'</b>. '+(fo?'Titrate first: aim for a barely visible, light grey burn.':'Titrate first: aim for a light grey-white burn.')));
   if(st.res)pan.appendChild(el('div',null,st.res))}
  function LT(){return st.c.k==='focal'?0.6:0.75}function HT(){return st.c.k==='focal'?1.15:1.35}
  function bad(n){return n?'<span class="ss-bad">'+n+'</span>':'<span class="ss-good">0</span>'}function mid(n){return n?'<span class="ss-mid">'+n+'</span>':'<span class="ss-good">0</span>'}
  function out(rows,cls,t){st.res='<table class="ss-t">'+rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</table><div class="ss-fb '+cls+'">'+t+'</div>'}
  function cnt(f){return st.b.filter(f).length}
  function assess(){var c=st.c,B=st.b,n=B.length;if(!n){st.res='<div class="ss-fb warn">Place some burns first.</div>';panel();return}
   var lt=LT(),ht=HT(),light=cnt(function(b){return b.I<lt}),hot=cnt(function(b){return b.I>ht}),ov=cnt(function(b){return b.ovl}),rows,t='',warn=false;
   if(c.k==='prp'||c.k==='sector'||c.k==='fill'){var mac=cnt(function(b){return b.mac}),disc=cnt(function(b){return b.disc}),ves=cnt(function(b){return b.ves});var stop=mac+disc;
    rows=[['Burns',n],['In the macular zone (within 3 mm of the fovea)',bad(mac)],['Within 0.5 mm of the disc',bad(disc)],['On a major vessel',mid(ves)],['Overlapping burns',mid(ov)],['Too light / too hot',light+' / '+hot]];
    t=mac?'Burns inside the macular zone can destroy central vision: stay at least 2 disc diameters (about 3 mm) from the fovea, outside the arcades temporally. ':'';
    t+=disc?'Keep 0.5 mm from the disc margin to spare the nerve fibre layer. ':'';t+=ves?'Avoid major vessels: burns on them bleed or occlude them. ':'';t+=ov?'Overlapping burns add up to large scars: leave about one burn width between them. ':'';t+=hot?'Very white burns (too much power) risk Bruch membrane rupture and pain: reduce the power. ':'';t+=light>n/3?'Many burns are too light to work: increase the power until you see a light grey-white burn. ':'';
    var ok='Well placed burns. A full PRP is usually about 1,200 to 1,600 burns of 500 µm (or more with short-pulse pattern lasers), often over 2 or 3 sessions; the inferior retina is often treated first in case vitreous haemorrhage later blocks the view.';
    if(c.k==='prp'){var Q=[0,0,0,0];B.forEach(function(b){if(b.mac||b.disc||b.out)return;Q[(b.y<0?0:2)+(b.x<0?0:1)]++});rows.push(['By quadrant (ST, SN, IT, IN)',Q.join(', ')])}
    else if(c.k==='sector'){var oT=cnt(function(b){return b.outT}),inT=n-oT-mac;rows.push(['In the ischaemic superotemporal sector',inT]);rows.push(['Outside the sector (below the raphe or nasal to the disc)',mid(oT)]);
     t+=oT?'Sectoral PRP treats only the non-perfused territory drained by the blocked vein: keep above the horizontal raphe and temporal to the disc. ':'';t+=inT<60?'Cover the whole affected sector, from just outside the arcade (beyond 3 mm) out to the periphery, with burns about one width apart. ':'';
     ok='Good sectoral PRP. In a branch vein occlusion, scatter laser is given once new vessels appear (not just for non-perfusion), and only to the territory of the blocked vein outside the arcade; the new vessels usually regress over 4 to 6 weeks. Macular oedema is treated separately, usually with anti-VEGF injections.'}
    else{var oo=cnt(function(b){return b.old}),su=cnt(function(b){return b.sup&&!b.mac&&!b.disc}),gp=cnt(function(b){return !b.sup&&!b.old&&!b.mac&&!b.disc});rows.push(['New burns in the untreated superior retina',su]);rows.push(['Gap burns between old inferior scars',gp]);rows.push(['Burns on old scars',mid(oo)]);
     t+=oo?'Do not re-treat old scars: they are already treated retina, and repeat burns there give larger atrophy and more pain. Place burns in the untreated spaces between them. ':'';t+=su<80?'Most of the untreated retina is superior: complete the superior half out to the periphery. ':'';
     ok='Good fill-in session. Review 4 to 6 weeks later: new vessels that become thinner, fewer or fibrosed mean the treatment is working; persistent or growing new vessels need more fill-in laser or anti-VEGF injections.'}
    warn=!!t;out(rows,stop?'no':warn?'warn':'ok',t||ok)}
   else if(c.k==='bar'){var inT2=cnt(function(b){return b.inTear});var sec=new Array(24).fill(0);B.forEach(function(b){var dd=d(b,TEAR);if(dd>=TEAR.r+0.1&&dd<=TEAR.r+1.6){var a=Math.atan2(b.y-TEAR.y,b.x-TEAR.x);sec[Math.floor(((a+Math.PI)/(2*Math.PI))*24)%24]++}});
    var cov=sec.filter(function(x){return x>=2}).length/24;rows=[['Burns',n],['Burns on the tear or its flap',bad(inT2)],['Surrounded (2 or more burns in each sector)',Math.round(cov*100)+'%'],['Too light / too hot',light+' / '+hot]];
    var okb=cov>=0.9&&!inT2&&light<n/3&&hot<n/4;out(rows,okb?'ok':'warn',okb?'A complete barrage: 2 to 3 rows of closely spaced burns all the way round the tear on attached retina, including in front of it. The scar takes about 10 to 14 days to become strong.':(cov<0.9?'Gaps in the barrage let fluid track under the retina: surround the tear completely, including the anterior side towards the ora. ':'')+(inT2?'Do not treat the tear or the flap itself: treat the attached retina around it. ':'')+(light>=n/3?'Burns are too light: increase the power. ':'')+(hot>=n/4?'Burns are too white: reduce the power. ':''))}
   else if(c.k==='dem'){var det=cnt(function(b){return b.det}),far=cnt(function(b){return b.o>1.4});var A0=-0.71,A1=Math.PI+0.71,NS=20,sc=new Array(NS).fill(0);
    B.forEach(function(b){if(b.o>=0.05&&b.o<=1.4&&b.a>A0&&b.a<A1)sc[Math.min(NS-1,Math.floor((b.a-A0)/(A1-A0)*NS))]++});var cv2=sc.filter(function(x){return x>=2}).length/NS;
    rows=[['Burns',n],['On detached retina (inside the grey area)',bad(det)],['Line complete round the back and sides (2 or more burns in each sector)',Math.round(cv2*100)+'%'],['More than 1.4 mm from the edge',mid(far)],['Too light / too hot',light+' / '+hot]];
    var okd=cv2>=0.85&&!det&&light<n/3&&hot<n/4;
    t=(cv2<0.85?'Leave no gap: the line must run without a break round the back and both sides of the detachment, up to the ora on each side, or fluid will escape through the gap. ':'')+(det?'Burns on detached retina do not take (the retina is lifted off the pigment epithelium) and can tear it: treat the attached retina just outside the edge. ':'')+(far>n/3?'Burns far from the edge waste healthy retina: keep the line within about 1 mm of the border. ':'')+(light>=n/3?'Burns are too light: increase the power. ':'')+(hot>=n/4?'Burns are too white: reduce the power. ':'');
    out(rows,det?'no':okd?'ok':'warn',okd?'A complete demarcation line: 2 to 3 rows of burns on attached retina just outside the detachment, from the ora on one side, round the back, to the ora on the other. Laser cannot seal detached retina. Warn the patient about symptoms; if fluid crosses the line, retinal detachment surgery is needed.':t)}
   else{var fov=cnt(function(b){return b.fov}),hit=MA.filter(function(m){return B.some(function(b){return d(b,m)<b.r+0.08})}).length,big=B.some(function(b){return b.r>=0.1});
    rows=[['Burns',n],['Within 500 µm of the foveal centre',bad(fov)],['Leaking microaneurysms treated',hit+' of '+MA.length],['Overlapping burns',mid(ov)],['Too light / too white',light+' / '+hot]];
    t=(fov?'Never treat within 500 µm of the foveal centre: a burn there leaves a permanent central blind spot, and laser scars can widen over the years. Leave microaneurysms that close to the centre alone. ':'')+(hot?'Focal burns should be barely visible (a light greying round the microaneurysm, or darkening of the microaneurysm itself); white burns damage the photoreceptors and widen into atrophy. ':'')+(big?'Use 50 to 100 µm spots to treat microaneurysms directly; 200 µm spots are too large this close to the fovea. ':'')+(hit<MA.length*0.75?'Treat all the leaking microaneurysms inside the exudate ring, especially those feeding it. ':'')+(ov?'Avoid stacking burns on top of each other. ':'')+(light>n/2?'Most burns are too light to have any effect: increase the power a little. ':'');
    out(rows,fov?'no':t?'warn':'ok',t||'Good focal treatment. Modified ETDRS focal laser uses 50 to 100 µm burns of 0.05 to 0.1 s aimed at leaking microaneurysms 500 to 3,000 µm from the centre. Today, anti-VEGF injections come first for oedema involving the centre; focal laser is still used for clinically significant oedema that spares the centre and for persistent focal leaks. Review at 3 to 4 months: exudates take months to clear.')}
   panel()}
  function P(p){return [FX+p.x*S,FY+p.y*S]}
  function vessels(x,w1,w2){x.lineCap='round';VES.forEach(function(L,k){var w0=k<2?w1:w2;for(var i=1;i<L.length;i++){var a=P({x:L[i-1][0],y:L[i-1][1]}),b=P({x:L[i][0],y:L[i][1]});x.strokeStyle=k%2?'#8e1a0a':'#741206';x.lineWidth=w0-(w0-1.4)*i/L.length;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}})}
  function draw(){var x=cv.x,c=st.c,k=c.k;x.clearRect(0,0,480,480);x.fillStyle='#050505';x.fillRect(0,0,480,480);
   x.save();x.beginPath();x.arc(240,240,228,0,2*Math.PI);x.clip();var gr=x.createRadialGradient(FX,FY,10,240,240,260);gr.addColorStop(0,c.ideal<200?'#9a3a1a':'#e0783e');gr.addColorStop(1,c.ideal<200?'#5a1f0c':'#a64320');x.fillStyle=gr;x.fillRect(0,0,480,480);
   if(k==='prp'||k==='sector'||k==='fill'){var dp=P(DISC);x.fillStyle='#f3c99a';x.beginPath();x.arc(dp[0],dp[1],0.9*S,0,2*Math.PI);x.fill();
    vessels(x,4.2,3.2);
    if(k==='sector'){var L0=VES[0];x.strokeStyle='#4f0a03';for(var i=1;i<L0.length;i++){var a=P({x:L0[i-1][0],y:L0[i-1][1]+Math.sin(i*1.3)*0.15}),b=P({x:L0[i][0],y:L0[i][1]+Math.sin((i+1)*1.3)*0.15});x.lineWidth=5.6-2.6*i/L0.length;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
     x.strokeStyle='rgba(150,12,8,.85)';x.lineWidth=2.2;HEM.forEach(function(h){var q=P(h),l=0.32*S;x.beginPath();x.moveTo(q[0]-Math.cos(h.a)*l,q[1]-Math.sin(h.a)*l);x.lineTo(q[0]+Math.cos(h.a)*l,q[1]+Math.sin(h.a)*l);x.stroke()});
     CWS.forEach(function(w){var q=P(w),g2=x.createRadialGradient(q[0],q[1],0,q[0],q[1],0.45*S);g2.addColorStop(0,'rgba(255,250,235,.9)');g2.addColorStop(1,'rgba(255,250,235,0)');x.fillStyle=g2;x.beginPath();x.arc(q[0],q[1],0.45*S,0,2*Math.PI);x.fill()});
     var nv=P({x:-5.2,y:-3.6});x.strokeStyle='rgba(200,30,20,.95)';x.lineWidth=1;for(var j=0;j<14;j++){var an=j*0.45;x.beginPath();x.moveTo(nv[0],nv[1]);x.quadraticCurveTo(nv[0]+Math.cos(an)*9,nv[1]+Math.sin(an)*4,nv[0]+Math.cos(an+0.6)*12,nv[1]+Math.sin(an+0.6)*9);x.stroke()}
     x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('NVE',nv[0]-14,nv[1]-14);
     x.setLineDash([3,4]);x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1;x.beginPath();x.moveTo(FX-3*S,FY);x.lineTo(0,FY);x.stroke();x.setLineDash([])}
    if(k==='fill')OLD.forEach(function(o){var q=P(o),r=o.r*S;x.fillStyle='rgba(235,210,170,.55)';x.beginPath();x.arc(q[0],q[1],r+1.2,0,2*Math.PI);x.fill();x.fillStyle='#2b140a';x.beginPath();x.arc(q[0],q[1],r*0.7,0,2*Math.PI);x.fill()});
    x.fillStyle='rgba(90,20,6,.5)';x.beginPath();x.arc(FX,FY,0.8*S,0,2*Math.PI);x.fill();
    x.setLineDash([5,5]);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1.2;x.beginPath();x.arc(FX,FY,3*S,0,2*Math.PI);x.stroke();x.beginPath();x.arc(dp[0],dp[1],1.4*S,0,2*Math.PI);x.stroke();x.setLineDash([])}
   else if(k==='bar'){var tp=P(TEAR);x.fillStyle='rgba(160,50,30,.9)';x.beginPath();x.moveTo(tp[0]-TEAR.r*S,tp[1]);x.quadraticCurveTo(tp[0],tp[1]-TEAR.r*S*1.6,tp[0]+TEAR.r*S,tp[1]);x.quadraticCurveTo(tp[0],tp[1]+TEAR.r*S*0.7,tp[0]-TEAR.r*S,tp[1]);x.fill();x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke();
    x.fillStyle='rgba(200,180,170,.55)';x.beginPath();x.ellipse(tp[0],tp[1]+TEAR.r*S*0.35,TEAR.r*S*0.8,TEAR.r*S*0.35,0,0,2*Math.PI);x.fill();
    x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('ora serrata (anterior) ↑',150,30);x.fillText('posterior ↓',200,470)}
   else if(k==='dem'){var oy=FY+ORA*S;x.fillStyle='rgba(60,25,12,.75)';x.beginPath();x.moveTo(0,0);x.lineTo(480,0);x.lineTo(480,oy);for(var xx=480;xx>=0;xx-=12)x.lineTo(xx,oy+((xx/12)%2?5:-3));x.closePath();x.fill();
    x.save();x.beginPath();x.rect(0,oy+2,480,480);x.clip();var dc=P(DET);x.fillStyle='rgba(205,210,220,.38)';x.beginPath();x.ellipse(dc[0],dc[1],DET.rx*S,DET.ry*S,0,0,2*Math.PI);x.fill();x.strokeStyle='rgba(235,240,248,.55)';x.lineWidth=1.2;x.stroke();
    x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=1;[-1.2,0,1.2].forEach(function(f){x.beginPath();x.moveTo(dc[0]+f*S,dc[1]-1.2*S);x.quadraticCurveTo(dc[0]+f*S+10,dc[1],dc[0]+f*S,dc[1]+1.6*S);x.stroke()});x.restore();
    var hp=P(HOLE);x.fillStyle='#b0200f';x.beginPath();x.arc(hp[0],hp[1],HOLE.r*S,0,2*Math.PI);x.fill();x.strokeStyle='rgba(255,240,230,.8)';x.lineWidth=1.5;x.stroke();
    x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('ora serrata (anterior) ↑',150,oy-10);x.fillText('posterior ↓',200,470)}
   else{var dp2=P(DISC);x.fillStyle='#f3c99a';x.beginPath();x.arc(dp2[0],dp2[1],0.9*S,0,2*Math.PI);x.fill();vessels(x,6,4.5);
    var g3=x.createRadialGradient(FX,FY,0,FX,FY,1.2*S);g3.addColorStop(0,'rgba(80,15,5,.75)');g3.addColorStop(1,'rgba(80,15,5,0)');x.fillStyle=g3;x.beginPath();x.arc(FX,FY,1.2*S,0,2*Math.PI);x.fill();
    x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.arc(FX,FY,2,0,2*Math.PI);x.fill();
    x.fillStyle='rgba(255,236,150,.12)';x.beginPath();x.arc(P(EXU)[0],P(EXU)[1],EXU.r*S,0,2*Math.PI);x.fill();
    var r3=rng(5);x.fillStyle='#f4dc6a';for(var e=0;e<90;e++){var an2=-2.6+e*0.058,rr=EXU.r+(r3()-0.5)*0.25,ep=P({x:EXU.x+Math.cos(an2)*rr,y:EXU.y+Math.sin(an2)*rr});x.beginPath();x.arc(ep[0],ep[1],1.2+r3()*1.8,0,2*Math.PI);x.fill()}
    x.fillStyle='#c4160c';MA.concat([MAF]).forEach(function(m){var q=P(m);x.beginPath();x.arc(q[0],q[1],2.6,0,2*Math.PI);x.fill()});
    x.setLineDash([4,4]);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1.1;x.beginPath();x.arc(FX,FY,0.5*S,0,2*Math.PI);x.stroke();x.strokeStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(FX,FY,3*S,0,2*Math.PI);x.stroke();x.setLineDash([])}
   var lt=LT(),ht=HT();st.b.forEach(function(b){var q=P(b),r=Math.max(2,b.r*S);var I=b.I;var col=I<lt?'rgba(255,235,210,'+(0.15+I*0.3)+')':I<=ht?'rgba(240,240,235,.85)':'rgba(255,255,255,1)';x.fillStyle=col;x.beginPath();x.arc(q[0],q[1],r,0,2*Math.PI);x.fill();
    if(I>ht){x.strokeStyle='rgba(150,0,0,.8)';x.lineWidth=1.5;x.beginPath();x.arc(q[0],q[1],r+1.5,0,2*Math.PI);x.stroke()}});
   x.restore();x.fillStyle='rgba(255,255,255,.85)';x.fillRect(16,462,S,3);x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('1 mm',16,456)}
  cv.c.addEventListener('click',function(e){var p=ptr(cv,e);if((p.x-240)*(p.x-240)+(p.y-240)*(p.y-240)>228*228)return;place({x:(p.x-FX)/S,y:(p.y-FY)/S})});
  reset(0)};
