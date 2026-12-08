 /* ---------- Capsulorhexis trainer ---------- */
 M.rhexis=function(root){css();
  var CASES=[
   {t:'Routine cataract',pr:4.0,k0:0.05,leak:0.5,refl:'red',h:'Age 64, nuclear cataract, pupil dilates to 8 mm, normal chamber.',tip:'Keep the forceps close to the tear front and pull slightly inward of the circle you want.'},
   {t:'Young, elastic capsule',pr:4.0,k0:0.15,leak:0.6,refl:'red',h:'Age 32, traumatic cataract. Young capsules are elastic and tend to run outward.',tip:'Regrasp often (every clock hour or so) and keep the pull centripetal.'},
   {t:'White intumescent cataract',pr:3.8,k0:0.24,leak:0.6,refl:'white',white:1,h:'Age 70, mature white cataract, swollen lens. No red reflex; high pressure inside the bag.',tip:'Stain the capsule with trypan blue, fill the chamber with high-viscosity OVD, and decompress the lens before tearing.'},
   {t:'Small pupil',pr:2.6,k0:0.06,leak:0.5,refl:'red',small:1,h:'Age 71 on tamsulosin; pupil dilates to only 5 mm.',tip:'A 5 mm pupil hides the edge of a 5.5 mm rhexis. Expand the pupil first, or aim for a smaller rhexis you can see.'},
   {t:'Shallow chamber, short eye',pr:3.6,k0:0.09,leak:1.6,refl:'red',h:'Age 58, hyperope (axial length 21.2 mm), shallow chamber.',tip:'OVD leaks out quickly in a shallow chamber; top it up whenever the chamber shallows.'},
   {t:'Free practice',pr:4.2,k0:0.03,leak:0.3,refl:'red',h:'Ideal conditions to learn the feel of the tear.',tip:'Try a full circle in four or five regrasps.'}
  ];
  var S=88,W=520,H=520,cx=W/2,cy=H/2; // 88 px... set per mm below
  S=40; // px per mm
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);
  var left=el('div');g.appendChild(left);var cv=canvas(left,W,H);
  left.appendChild(el('p',{'class':'ss-meta'},'Drag with the mouse or a finger. Units are millimetres at the lens; the dashed ring is a 5.5 mm guide.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);
  var st;
  function reset(k){var c=CASES[k];st={k:k,c:c,pr:c.pr,k0:c.k0,phase:'start',ovd:100,trypan:false,dec:false,ring:false,path:[],P0:null,C:null,T:null,grab:false,arc:0,sweep:0,lastA:null,regr:0,refills:0,warn:'',res:null,guide:true,m:null,head:null};
   [].forEach.call(list.children,function(b,i){b.setAttribute('aria-current',i===k?'true':'false')});panel();draw()}
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function mm(p){return {x:(p.x-cx)/S,y:(p.y-cy)/S}}
  function len(v){return Math.sqrt(v.x*v.x+v.y*v.y)}
  function instr(){var p=st.phase;
   if(p==='start')return 'Step 1. <b>Puncture</b> the capsule near the centre with the cystitome: press and hold inside the pupil, then drag outward to make the first cut. Release when the cut reaches the size you want (2.5 to 2.75 mm from centre for a 5 to 5.5 mm rhexis).';
   if(p==='tear')return st.grab?'Tearing. Move in the direction you want the tear to go. Release and regrasp near the tear front to keep control.':'Step 2. <b>Grasp the flap</b>: press within 1 mm of the tear front (the white dot), then pull slowly round, aiming a little inside the circle you want. The capsule carries the tear slightly outside the line of your pull: more so with a young or pressurised capsule, a grasp far from the tear front, or a long pull without regrasping.';
   if(p==='done')return 'Rhexis complete. See your result below.';
   if(p==='fail')return 'The tear ran out to the periphery.';return ''}
  function panel(){var c=st.c;pan.innerHTML='';
   pan.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
   pan.appendChild(el('p',{style:'font-size:14.5px;margin:4px 0 8px'},instr()));
   var r1=el('div',{'class':'ss-row'});r1.appendChild(el('label',null,'OVD in chamber'));var bar=el('div',{'class':'ss-bar'},'<span style="width:'+Math.round(st.ovd)+'%;background:'+(st.ovd<45?'#C62828':st.ovd<70?'#F9A825':'#2E7D32')+'"></span>');r1.appendChild(bar);
   var rf=el('button',{'class':'ss-b',type:'button'},'Top up OVD');rf.onclick=function(){st.ovd=100;st.refills++;panel()};r1.appendChild(rf);pan.appendChild(r1);
   var r2=el('div',{'class':'ss-row'});
   var ty=el('button',{'class':'ss-b',type:'button','aria-pressed':st.trypan?'true':'false'},'Trypan blue');ty.onclick=function(){if(st.phase!=='start'){note('Stain the capsule before you start the rhexis.');return}st.trypan=!st.trypan;panel();draw()};r2.appendChild(ty);
   if(c.white){var dc=el('button',{'class':'ss-b',type:'button','aria-pressed':st.dec?'true':'false'},'Decompress the lens');dc.onclick=function(){if(st.dec)return;if(st.phase!=='start'){note('Decompress before you start: once the tear runs, pressure from the swollen lens drives it outward.');}st.dec=true;st.k0=Math.max(0.06,st.k0-0.14);panel()};r2.appendChild(dc)}
   if(c.small){var rg=el('button',{'class':'ss-b',type:'button','aria-pressed':st.ring?'true':'false'},'Insert pupil ring');rg.onclick=function(){if(st.phase!=='start'){note('Expand the pupil before the rhexis.');return}st.ring=!st.ring;st.pr=st.ring?3.45:c.pr;panel();draw()};r2.appendChild(rg)}
   var gd=el('button',{'class':'ss-b',type:'button','aria-pressed':st.guide?'true':'false'},'5.5 mm guide');gd.onclick=function(){st.guide=!st.guide;panel();draw()};r2.appendChild(gd);
   var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=function(){reset(st.k)};r2.appendChild(rs);pan.appendChild(r2);
   if(st.warn)pan.appendChild(el('div',{'class':'ss-fb warn'},st.warn));
   if(st.phase==='fail')pan.appendChild(el('div',{'class':'ss-fb no'},'<b>Runout.</b> The tear reached the zonules (more than 5 mm from centre). In theatre: stop, refill the chamber with OVD to flatten the lens, unfold the flap and pull it back towards the centre in the opposite direction (the Little technique). If it still runs, complete the rhexis from the other side and avoid hydrodissection pressure on that sector.'));
   if(st.res)pan.appendChild(st.res);
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'<b>Tip:</b> '+c.tip))}
  var noteT;function note(t){st.warn=t;panel();clearTimeout(noteT);noteT=setTimeout(function(){if(st.warn===t){st.warn='';panel()}},4000)}
  function draw(){var x=cv.x,c=st.c;x.clearRect(0,0,W,H);
   // sclera and limbus
   x.fillStyle='#e9e4dc';x.beginPath();x.arc(cx,cy,255,0,2*Math.PI);x.fill();
   // red reflex / lens
   var pr=st.pr*S;var gr=x.createRadialGradient(cx-20,cy-20,10,cx,cy,pr);
   if(c.refl==='white'){gr.addColorStop(0,'#f4f1ea');gr.addColorStop(1,'#d9d3c6')}else{gr.addColorStop(0,'#f08a3c');gr.addColorStop(.7,'#c2461b');gr.addColorStop(1,'#7a2410')}
   x.fillStyle=gr;x.beginPath();x.arc(cx,cy,5.6*S,0,2*Math.PI);x.fill();
   if(st.trypan){x.fillStyle='rgba(40,70,170,.42)';x.beginPath();x.arc(cx,cy,5.6*S,0,2*Math.PI);x.fill()}
   // capsulotomy inside: clear (no stain) region shows the lens below
   if(st.path.length>2&&(st.phase==='done')){x.save();x.beginPath();st.path.forEach(function(p,i){var X=cx+p.x*S,Y=cy+p.y*S;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.clip();
     var g2=x.createRadialGradient(cx,cy,5,cx,cy,3*S);if(c.refl==='white'){g2.addColorStop(0,'#fbf8f1');g2.addColorStop(1,'#e6e0d4')}else{g2.addColorStop(0,'#f7a15a');g2.addColorStop(1,'#d0562a')}x.fillStyle=g2;x.fillRect(0,0,W,H);x.restore()}
   // tear path
   var vis=(c.refl==='white'&&!st.trypan)?0.22:1;
   function line(pts,col,w){if(pts.length<2)return;x.strokeStyle=col;x.lineWidth=w;x.lineJoin='round';x.beginPath();pts.forEach(function(p,i){var X=cx+p.x*S,Y=cy+p.y*S;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}
   if(st.P0&&st.C&&st.phase!=='done')line([st.P0,st.C],'rgba(255,255,255,'+vis+')',2);
   line(st.phase==='done'?st.path.concat([st.path[0]]):st.path,'rgba(255,255,255,'+vis+')',2.4);
   // iris on top (hides anything behind it)
   x.save();x.beginPath();x.arc(cx,cy,5.75*S,0,2*Math.PI);x.arc(cx,cy,pr,0,2*Math.PI,true);x.closePath();
   var ig=x.createRadialGradient(cx,cy,pr,cx,cy,5.75*S);ig.addColorStop(0,'#5b3a22');ig.addColorStop(1,'#8a6240');x.fillStyle=ig;x.fill();
   x.clip();x.strokeStyle='rgba(30,15,5,.35)';x.lineWidth=1;for(var a=0;a<6.283;a+=0.09){x.beginPath();x.moveTo(cx+Math.cos(a)*pr,cy+Math.sin(a)*pr);x.lineTo(cx+Math.cos(a)*5.75*S,cy+Math.sin(a)*5.75*S);x.stroke()}x.restore();
   if(st.ring){x.strokeStyle='#4b9be0';x.lineWidth=3;x.strokeRect(cx-pr*0.72,cy-pr*0.72,pr*1.44,pr*1.44)}
   // limbus ring
   x.strokeStyle='rgba(120,140,160,.8)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,5.75*S,0,2*Math.PI);x.stroke();
   if(st.guide){x.setLineDash([6,6]);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.2;x.beginPath();x.arc(cx,cy,2.75*S,0,2*Math.PI);x.stroke();x.setLineDash([])}
   // centre mark
   x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.beginPath();x.moveTo(cx-6,cy);x.lineTo(cx+6,cy);x.moveTo(cx,cy-6);x.lineTo(cx,cy+6);x.stroke();
   // tear front
   if(st.T&&st.phase==='tear'){var X=cx+st.T.x*S,Y=cy+st.T.y*S;var hid=len(st.T)>st.pr;x.fillStyle=hid?'rgba(255,255,255,.35)':'#fff';x.beginPath();x.arc(X,Y,5,0,2*Math.PI);x.fill();
    x.strokeStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(X,Y,S,0,2*Math.PI);x.stroke()}
   // forceps
   if(st.m&&(st.grab||st.phase==='start'&&st.P0)){var mx=st.m.x,my=st.m.y;x.strokeStyle='#cfd8e3';x.lineWidth=3;x.beginPath();x.moveTo(mx,my);x.lineTo(mx+60,my+90);x.moveTo(mx+5,my);x.lineTo(mx+72,my+84);x.stroke()}
   // scale bar
   x.fillStyle='rgba(255,255,255,.85)';x.fillRect(16,H-22,S,3);x.font='12px sans-serif';x.fillText('1 mm',16,H-28)}
  function angleOf(p){return Math.atan2(p.y,p.x)}
  var KB=2.4,G=0.25,OF=1.2;
  function advance(hand,budget){ // the tear front moves only as far as the forceps moved in this event
   var used=0;while(used<budget-1e-6){var r=len(st.T)||1e-6;var rh={x:st.T.x/r,y:st.T.y/r};var d=len({x:hand.x-st.T.x,y:hand.y-st.T.y});if(d<0.3)break; // flap slack: no pull
    // The capsule carries the tear outside the line the forceps traces: a little for a routine capsule, more for an elastic or pressurised
    // capsule, a grasp far from the tear front, a long pull without regrasping or a shallow chamber; near the zonules it runs away.
    var th=st.k0*KB+0.55*clamp((d-1.6)/2,0,1)+0.3*clamp((st.arc-3.5)/3,0,1)+Math.max(0,(55-st.ovd)/120);
    var off=th*OF+2.2*clamp((r-3.7)/1,0,1);var hr=len(hand)||1e-6;
    var tgt={x:hand.x+hand.x/hr*off,y:hand.y+hand.y/hr*off};var v={x:tgt.x-st.T.x,y:tgt.y-st.T.y};var vd=len(v)||1e-6;var vh={x:v.x/vd,y:v.y/vd};
    var h=st.head||vh;var ha=Math.atan2(h.y,h.x);var ra=Math.atan2(rh.y,rh.x);
    var rel=ha-ra;while(rel>Math.PI)rel-=2*Math.PI;while(rel<-Math.PI)rel+=2*Math.PI;var sgn=rel>=0?1:-1; // +1: heading turns anticlockwise to go inward
    ha+=sgn*0.05/Math.max(r,1);                        // curl: follow the circle at this radius
    var err=Math.atan2(vh.y,vh.x)-ha;while(err>Math.PI)err-=2*Math.PI;while(err<-Math.PI)err+=2*Math.PI;
    if(!(st.fresh>0)&&(Math.abs(err)>1.9||Math.abs(err)>1.35&&d<0.8))break;                       // pulling sideways or backwards folds the flap: the tear does not propagate
    err=err*clamp(d/1.1,0.35,1);       // a tear cannot be turned back on itself; a very short lever steers less
    var gg=st.fresh>0?0.6:G;st.fresh=(st.fresh||0)-0.05;ha+=clamp(err*gg,-0.35,0.35); // a fresh regrasp re-aims the flap                         // steering by the pull
    var dir={x:Math.cos(ha),y:Math.sin(ha)};
    st.head=dir;var step=Math.min(0.05,budget-used);used+=step;var nT={x:st.T.x+dir.x*step,y:st.T.y+dir.y*step};
    var aOld=angleOf(st.T),aNew=angleOf(nT);var dA=aNew-aOld;while(dA>Math.PI)dA-=2*Math.PI;while(dA<-Math.PI)dA+=2*Math.PI;st.sweep+=dA;
    st.T=nT;st.path.push(nT);st.arc+=step;st.ovd=Math.max(0,st.ovd-st.c.leak*step*1.2);
    var rr=len(nT);
    if(rr>5.0){st.phase='fail';st.grab=false;st.warn='';panel();return}
    if(rr>4.2)st.warn='<b>The tear is heading to the periphery.</b> Stop, top up the OVD, regrasp close to the tear front and pull back towards the centre.';
    else if(rr>st.pr+0.05&&!st.ring)st.warn='The tear front is behind the iris: you cannot see it. Bring it back inside the pupil.';
    else if(rr>3.3)st.warn='The tear is drifting outward. Regrasp near the tear front and pull a little towards the centre.';
    else if(st.warn)st.warn='';
    if(Math.abs(st.sweep)>2*Math.PI-0.5){var s0=st.path[0];var dd=len({x:nT.x-s0.x,y:nT.y-s0.y});
     if(dd<0.35||Math.abs(st.sweep)>2*Math.PI+0.35){finish(rr>=len(s0)-0.08&&dd<0.35);return}}
   }}
  function finish(outsideIn){st.phase='done';st.grab=false;st.warn='';
   var pts=st.path,n=pts.length,mx=0,my=0;pts.forEach(function(p){mx+=p.x;my+=p.y});mx/=n;my/=n;
   var rs=pts.map(function(p){return len({x:p.x-mx,y:p.y-my})});var mean=rs.reduce(function(a,b){return a+b},0)/n;
   var rmax=Math.max.apply(null,rs),rmin=Math.min.apply(null,rs);var dia=2*mean,irr=rmax-rmin,off=len({x:mx,y:my});
   var maxFromCentre=Math.max.apply(null,pts.map(len));var overlap=maxFromCentre<=2.8;
   function g(v,a,b,c2){return v<=a?'<span class="ss-good">'+c2[0]+'</span>':v<=b?'<span class="ss-mid">'+c2[1]+'</span>':'<span class="ss-bad">'+c2[2]+'</span>'}
   var sz=dia>=4.9&&dia<=5.6?'<span class="ss-good">Ideal</span>':dia>=4.5&&dia<=6.0?'<span class="ss-mid">Acceptable</span>':dia<4.5?'<span class="ss-bad">Too small</span>':'<span class="ss-bad">Too large</span>';
   var t=el('div');t.innerHTML='<div class="ss-h" style="margin-top:8px">Your capsulorhexis</div><table class="ss-t">'
    +'<tr><td>Diameter</td><td>'+dia.toFixed(1)+' mm</td><td>'+sz+'</td></tr>'
    +'<tr><td>Roundness (widest minus narrowest radius)</td><td>'+irr.toFixed(2)+' mm</td><td>'+g(irr,0.45,0.8,['Round','Slightly oval','Irregular'])+'</td></tr>'
    +'<tr><td>Centration (offset from centre)</td><td>'+off.toFixed(2)+' mm</td><td>'+g(off,0.35,0.7,['Centred','Slightly decentred','Decentred'])+'</td></tr>'
    +'<tr><td>360° overlap of a 6 mm optic</td><td colspan="2">'+(overlap?'<span class="ss-good">Yes</span>':'<span class="ss-bad">No: part of the edge is beyond the optic</span>')+'</td></tr>'
    +'<tr><td>Closure</td><td colspan="2">'+(outsideIn?'<span class="ss-good">Outside-in: smooth join</span>':'<span class="ss-mid">Inside-out or crossed: leaves a tag that can split radially</span>')+'</td></tr>'
    +'<tr><td>Regrasps / OVD top-ups</td><td colspan="2">'+st.regr+' / '+st.refills+'</td></tr></table>';
   var adv=[];if(dia<4.5)adv.push('A small rhexis makes nucleus work harder and risks capsular phimosis; start the first cut further out.');
   if(dia>6.0||!overlap)adv.push('Without 360° overlap the optic can tilt, decentre or let lens epithelial cells grow behind it (more posterior capsule opacification).');
   if(irr>0.8)adv.push('Irregular edges come from long pulls without regrasping. Regrasp every 2 to 3 clock hours.');
   if(off>0.7)adv.push('Centre on the pupil and the visual axis, not on the first cut.');
   if(!adv.length)adv.push('Excellent. Repeat it on the harder cases.');
   t.appendChild(el('div',{'class':'ss-fb '+((dia>=4.5&&dia<=6&&overlap&&irr<=0.8)?'ok':'warn')},adv.join(' ')));st.res=t;panel();draw()}
  function down(e){var p=ptr(cv,e),m=mm(p);st.m=p;
   if(st.phase==='start'){if(len(m)>st.pr-0.3){note('Puncture inside the pupil, near the centre.');return}if(len(m)>1.2){note('Start the puncture near the centre (within about 1 mm).');return}st.P0=m;st.C=m;st.cutting=true;e.preventDefault();draw();return}
   if(st.phase==='tear'){var d=len({x:m.x-st.T.x,y:m.y-st.T.y});if(d>1.3){note('Grasp the flap close to the tear front: within about 1 mm of the white dot.');return}st.grab=true;st.arc=0;st.regr++;st.lastM=m;st.hf=m;st.fresh=0.4;e.preventDefault();panel();draw()}}
  function move(e){if(!st)return;var p=ptr(cv,e),m=mm(p);st.m=p;
   if(st.cutting){st.C=m;draw();e.preventDefault();return}
   if(st.grab&&st.phase==='tear'){var mv=st.lastM?len({x:m.x-st.lastM.x,y:m.y-st.lastM.y}):0;st.lastM=m;st.hf=st.hf?{x:st.hf.x+(m.x-st.hf.x)*0.45,y:st.hf.y+(m.y-st.hf.y)*0.45}:m;advance(st.hf,Math.min(mv*1.1,0.5));e.preventDefault();var w=st.warn;draw();if(st.phase==='tear'&&pan.querySelector('.ss-bar span'))pan.querySelector('.ss-bar span').style.width=Math.round(st.ovd)+'%';if(w!==st._lw){st._lw=w;panel()}}}
  function up(){if(st.cutting){st.cutting=false;var r=len(st.C);if(r<1.8||r>3.4){note(r<1.8?'The first cut is too short: drag out to about 2.5 to 2.75 mm from centre.':'The first cut is too long for a 5 to 5.5 mm rhexis.');st.P0=null;st.C=null;draw();return}
     st.T={x:st.C.x,y:st.C.y};st.path=[st.T];st.phase='tear';st.sweep=0;var rr=len(st.T);st.head={x:-st.T.y/rr,y:st.T.x/rr};panel();draw();return}
   if(st.grab){st.grab=false;panel();draw()}}
  cv.c.addEventListener('mousedown',down);cv.c.addEventListener('touchstart',down,{passive:false});
  window.addEventListener('mousemove',move);cv.c.addEventListener('touchmove',move,{passive:false});
  window.addEventListener('mouseup',up);window.addEventListener('touchend',up);
  reset(0)};
