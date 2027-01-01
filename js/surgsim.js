/* RPC Rounds Surgery Simulator: teaching models of surgical steps (not a physical or haptic simulation).
   Original drawings and code. One file for all modules; each page calls one SURGSIM.<module>(root). */
var SURGSIM=(function(){
 var CSS='.ss{font-size:16px;color:#1b2a3a}.ss *{box-sizing:border-box}'
 +'.ss .ss-wrap{display:grid;grid-template-columns:1fr;gap:14px}@media(min-width:900px){.ss .ss-wrap{grid-template-columns:minmax(320px,500px) 1fr}}'
 +'.ss canvas{width:100%;height:auto;border-radius:12px;background:#0c0f14;display:block;touch-action:none}'
 +'.ss .ss-panel{border:1px solid #d5e3f3;border-radius:10px;padding:10px 12px;background:#fff}'
 +'.ss .ss-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}'
 +'.ss .ss-row>label{font-size:14px;font-weight:600;min-width:130px}'
 +'.ss .ss-b{border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:16px;padding:5px 12px;font-size:13.5px;cursor:pointer;line-height:1.3}'
 +'.ss .ss-b.pri{background:#1D4E89;color:#fff}.ss .ss-b.warn{border-color:#b3261e;color:#b3261e}.ss .ss-b:disabled{opacity:.45;cursor:default}'
 +'.ss .ss-b[aria-pressed=true]{background:#1D4E89;color:#fff}'
 +'.ss .ss-meta{font-size:13px;color:#5f6b7a}.ss .ss-h{font-weight:700;font-size:15px;margin:2px 0 6px}'
 +'.ss .ss-case{background:#f6f9fd;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:0 8px 8px 0;margin:0 0 8px;font-size:15px}'
 +'.ss .ss-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px;margin:0 0 12px}'
 +'.ss .ss-item{text-align:left;border:1px solid #d5e3f3;background:#fff;border-radius:8px;padding:7px 10px;font-size:13.5px;cursor:pointer;color:#1b2a3a}'
 +'.ss .ss-item[aria-current=true]{border-color:#1D4E89;background:#eef4fb;font-weight:600}'
 +'.ss .ss-fb{border-radius:8px;padding:8px 12px;margin:8px 0;font-size:14.5px}.ss .ss-fb.ok{background:#E8F5E9;border:1px solid #2E7D32}'
 +'.ss .ss-fb.no{background:#FDECEA;border:1px solid #C62828}.ss .ss-fb.warn{background:#FFF8E1;border:1px solid #F9A825}.ss .ss-fb.info{background:#f6f9fd;border:1px solid #c9d6e6}'
 +'.ss .ss-bar{height:10px;border-radius:5px;background:#e6edf5;overflow:hidden;flex:1;min-width:120px}.ss .ss-bar>span{display:block;height:100%;background:#2E7D32;transition:width .2s}'
 +'.ss table.ss-t{border-collapse:collapse;font-size:14px;margin:6px 0;width:100%}.ss table.ss-t td,.ss table.ss-t th{border:1px solid #d5e3f3;padding:4px 8px;text-align:left}'
 +'.ss .ss-good{color:#1B5E20;font-weight:700}.ss .ss-bad{color:#8E1B1B;font-weight:700}.ss .ss-mid{color:#8a5a00;font-weight:700}'
 +'.ss input[type=range]{flex:1;min-width:140px}.ss select{border:1px solid #c9d6e6;border-radius:6px;padding:4px 6px;font-size:14px}'
 +'.ss .ss-val{min-width:150px;font-weight:700;color:#1D4E89;font-variant-numeric:tabular-nums}'
 +'.ss .ss-opts{display:grid;gap:6px;margin:6px 0}.ss .ss-opt{text-align:left;border:1px solid #c9d6e6;background:#fff;border-radius:8px;padding:8px 12px;font-size:15px;cursor:pointer;color:#1b2a3a}'
 +'.ss .ss-opt.ok{border-color:#2E7D32;background:#E8F5E9;color:#1B5E20;font-weight:600}.ss .ss-opt.no{border-color:#C62828;background:#FDECEA;color:#8E1B1B}'
 +'.ss .ss-steps{counter-reset:s;list-style:none;padding:0;margin:6px 0}.ss .ss-steps li{counter-increment:s;padding:4px 0 4px 30px;position:relative;font-size:14.5px}'
 +'.ss .ss-steps li:before{content:counter(s);position:absolute;left:0;top:4px;width:22px;height:22px;border-radius:50%;background:#1D4E89;color:#fff;font-size:12px;text-align:center;line-height:22px}'
 +'.ss .ss-steps li.todo{color:#8a96a6}.ss .ss-steps li.todo:before{background:#c9d6e6}'
 +'.ss svg{max-width:100%;height:auto;display:block}'
 +'[data-theme=dark] .ss{color:#e8edf3}[data-theme=dark] .ss .ss-panel,[data-theme=dark] .ss .ss-item,[data-theme=dark] .ss .ss-opt{background:#1d2430;color:#e8edf3;border-color:#3a4a5e}'
 +'[data-theme=dark] .ss .ss-case,[data-theme=dark] .ss .ss-fb.info{background:#1a2230;color:#e8edf3}'
  +'.ss svg text{paint-order:stroke;stroke-linejoin:round}.ss svg text[fill="#c9d4e0"],.ss svg text[fill="#e8edf3"],.ss svg text[fill="#fff"],.ss svg text[fill="#ffffff"],.ss svg text[fill="#ffb0b0"],.ss svg text[fill="#ffcf5a"],.ss svg text[fill="#a8f0c6"],.ss svg text[fill="#9fd3ff"]{stroke:rgba(10,12,16,.8);stroke-width:3.5px}.ss svg text[fill="#5a4a3a"],.ss svg text[fill="#a04040"],.ss svg text[fill="#2a4a6a"],.ss svg text[fill="#1b3a6b"],.ss svg text[fill="#0d2a5c"],.ss svg text[fill="#1b1b1b"],.ss svg text[fill="#5a2a00"],.ss svg text[fill="#7a0d05"]{stroke:rgba(255,255,255,.8);stroke-width:3.5px}';
 function el(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
 function css(){if(document.getElementById('ss-css'))return;var s=document.createElement('style');s.id='ss-css';s.textContent=CSS;document.head.appendChild(s)}
 function canvas(root,w,h){var c=el('canvas');var r=window.devicePixelRatio||1;c.width=w*r;c.height=h*r;c.style.aspectRatio=w+'/'+h;var x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);root.appendChild(c);return {c:c,x:x,w:w,h:h}}
 function ptr(cv,e){var b=cv.c.getBoundingClientRect();var t=e.touches?e.touches[0]:e;return {x:(t.clientX-b.left)*cv.w/b.width,y:(t.clientY-b.top)*cv.h/b.height}}
 function fb(box,cls,html){box.innerHTML='<div class="ss-fb '+cls+'">'+html+'</div>'}
 function clamp(v,a,b){return v<a?a:v>b?b:v}
 /* generic single-best-answer drill used by several modules */
 function quiz(root,Q,title){
  var i=0,score=0,box=el('div',{'class':'ss-panel'});root.appendChild(box);
  function show(){if(i>=Q.length){box.innerHTML='<div class="ss-h">'+(title||'Drill')+': done</div><p>Score: <b>'+score+' / '+Q.length+'</b></p>';var r=el('button',{'class':'ss-b pri',type:'button'},'Start again');r.onclick=function(){i=0;score=0;show()};box.appendChild(r);return}
   var q=Q[i];box.innerHTML='<div class="ss-meta">'+(title||'Drill')+' · question '+(i+1)+' of '+Q.length+'</div><p class="ss-h">'+q.q+'</p>';
   var o=el('div',{'class':'ss-opts'});box.appendChild(o);var f=el('div');box.appendChild(f);var done=false;
   var ord=q.o.map(function(_,k){return k});if(!q.fixed&&ord.length>1){var rest=ord.filter(function(k){return k!==q.a});ord=rest;ord.splice(1+(i*2)%(q.o.length-1),0,q.a)}var cb=null;
   ord.forEach(function(k){var t=q.o[k];var b=el('button',{'class':'ss-opt',type:'button'},t);if(k===q.a)cb=b;b.onclick=function(){if(done)return;done=true;if(k===q.a){score++;b.classList.add('ok')}else{b.classList.add('no');cb.classList.add('ok')}
     fb(f,k===q.a?'ok':'no',(k===q.a?'<b>Correct.</b> ':'<b>Not quite.</b> ')+q.e);var n=el('button',{'class':'ss-b pri',type:'button'},i+1<Q.length?'Next':'See score');n.onclick=function(){i++;show()};f.appendChild(n)};o.appendChild(b)})}
  show()}
 /* generic step-by-step procedure drill: cfg={cases:[{t,h,steps:[{s:'short step name',q,o:[],a,e}]}],fig:function(ci,si,state)->svg} */
 function proc(root,cfg){var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  var list=el('div',{'class':'ss-list'});wrap.appendChild(list);var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);
  var figBox=el('div',{'class':'ss-panel',style:'padding:6px'});var left=el('div');left.appendChild(figBox);g.appendChild(left);
  if(cfg.note)left.appendChild(el('p',{'class':'ss-meta'},cfg.note));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var ci=0,si=0,err=0,first=true;
  cfg.cases.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){ci=i;si=0;err=0;show()};list.appendChild(b)});
  function steps(c){return '<ol class="ss-steps">'+c.steps.map(function(s,k){return '<li class="'+(k<si?'':'todo')+'">'+(k<si?s.s:(k===si?'<b>?</b>':'&nbsp;'))+'</li>'}).join('')+'</ol>'}
  function show(){var c=cfg.cases[ci];[].forEach.call(list.children,function(b,i){b.setAttribute('aria-current',i===ci?'true':'false')});
   figBox.innerHTML=cfg.fig?cfg.fig(ci,si):'';pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   var cols=el('div');pan.appendChild(cols);
   if(si>=c.steps.length){pan.appendChild(el('div',{'class':'ss-fb '+(err?'warn':'ok')},'<b>Procedure complete.</b> '+(err?err+' wrong choice'+(err>1?'s':'')+' on the way: read the explanations again, then repeat the case.':'No wrong choices. Try the next case.')));pan.appendChild(el('div',null,steps(c)));
    var r=el('button',{'class':'ss-b pri',type:'button'},'Repeat this case');r.onclick=function(){si=0;err=0;show()};pan.appendChild(r);return}
   var s=c.steps[si];pan.appendChild(el('div',{'class':'ss-meta'},'Step '+(si+1)+' of '+c.steps.length+(err?' · wrong choices so far: '+err:'')));
   pan.appendChild(el('p',{'class':'ss-h'},s.q));var o=el('div',{'class':'ss-opts'});pan.appendChild(o);var f=el('div');pan.appendChild(f);var done=false;
   var order=s.o.map(function(_,k){return k});if(!s.fixed&&order.length>1){var rest=order.filter(function(k){return k!==s.a});rest.sort(function(a,b){return ((a*7+si*3+ci)%5)-((b*7+si*3+ci)%5)});var pos=1+((si*2+ci)%(order.length-1));rest.splice(pos,0,s.a);order=rest}
   order.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){if(done)return;
     if(k===s.a){done=true;b.classList.add('ok');f.innerHTML='<div class="ss-fb ok"><b>Correct.</b> '+s.e+'</div>';var n=el('button',{'class':'ss-b pri',type:'button'},si+1<c.steps.length?'Next step':'Finish');n.onclick=function(){si++;show()};f.appendChild(n);figBox.innerHTML=cfg.fig?cfg.fig(ci,si+1):''}
     else{err++;b.classList.add('no');b.disabled=true;f.innerHTML='<div class="ss-fb no"><b>Not this.</b> '+(s.w&&s.w[k]?s.w[k]:'Think about what keeps the eye safe at this stage, then choose again.')+'</div>'}};o.appendChild(b)});
   pan.appendChild(el('div',{style:'margin-top:10px'},steps(c)))}
  show()}
 var M={};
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

 /* ---------- Incision architecture ---------- */
 M.incision=function(root){css();
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  var P={loc:'cc',w:2.2,L:2.0,arch:'bi',blade:'sharp',entry:'parallel',site:'temporal'};
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);
  var left=el('div');g.appendChild(left);var fig=el('div',{'class':'ss-panel',style:'padding:6px'});left.appendChild(fig);
  left.appendChild(el('p',{'class':'ss-meta'},'Cross-section through the wound, from outside (left: sclera and limbus) to inside (right: clear cornea). Not to exact scale; thickness exaggerated for clarity.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var ctr=el('div');pan.appendChild(ctr);var out=el('div');pan.appendChild(out);
  function seg(lbl,key,opts){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));opts.forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':String(P[key])===String(o[0])?'true':'false'},o[1]);b.onclick=function(){P[key]=o[0];if(key==='loc'){if(o[0]==='scl'){P.w=6;P.L=3}else if(P.w>3.2){P.w=2.4;P.L=2}}ui()};r.appendChild(b)});ctr.appendChild(r)}
  function ui(){ctr.innerHTML='';
   seg('Location','loc',[['cc','Clear corneal'],['lim','Limbal (near clear)'],['scl','Scleral tunnel (SICS)']]);
   seg('Meridian','site',[['temporal','Temporal'],['superior','Superior']]);
   if(P.loc==='scl')seg('Width','w',[[5.5,'5.5 mm'],[6,'6.0 mm'],[6.5,'6.5 mm'],[7,'7.0 mm']]);
   else seg('Width','w',[[1.8,'1.8'],[2.2,'2.2'],[2.4,'2.4'],[2.8,'2.8'],[3.2,'3.2 mm']]);
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Tunnel length'));var i=el('input',{type:'range',min:0.5,max:P.loc==='scl'?4.5:3.5,step:0.25,value:P.L,'aria-label':'Tunnel length'});var v=el('span',{'class':'ss-val'},P.L.toFixed(2)+' mm');
   i.oninput=function(){P.L=+i.value;v.textContent=P.L.toFixed(2)+' mm';calc()};r.appendChild(i);r.appendChild(v);ctr.appendChild(r);
   if(P.loc!=='scl')seg('Architecture','arch',[['uni','Uniplanar'],['bi','Biplanar'],['tri','Triplanar']]);
   seg('Blade','blade',[['sharp','Sharp keratome'],['blunt','Blunt or reused']]);
   seg('Entry into the chamber','entry',[['parallel','Parallel to the iris'],['steep','Steeply downward']]);
   calc()}
  function sia(){var s=P.site==='superior'?1.5:1;var v;if(P.loc==='scl')v=P.site==='superior'?[0.8,1.5]:[0.4,0.9];else{var b={1.8:[0.1,0.3],2.2:[0.2,0.4],2.4:[0.25,0.5],2.8:[0.35,0.7],3.2:[0.5,0.9]}[P.w]||[0.3,0.6];if(P.loc==='lim')b=[b[0]*0.8,b[1]*0.8];v=[b[0]*s,b[1]*s]}return v}
  function badge(c,t){return '<span class="'+(c==='ok'?'ss-good':c==='mid'?'ss-mid':'ss-bad')+'">'+t+'</span>'}
  function calc(){var res=[],L=P.L,W=P.w,ratio=L/W,eff=ratio+(P.arch==='bi'?0.1:P.arch==='tri'?0.15:0);
   var seal,sealT;
   if(P.loc==='scl'){var intoClear=L-1.75;seal=intoClear>=1?'ok':intoClear>=0.5?'mid':'no';sealT=seal==='ok'?'Self-sealing: the internal lip reaches well into clear cornea (a funnel-shaped tunnel).':seal==='mid'?'Borderline: the internal lip barely reaches clear cornea; check at the end and suture if it leaks.':'Will leak: the tunnel does not reach clear cornea. Suture it, and make the tunnel longer next time.'}
   else{seal=(eff>=0.75&&L>=1.5)?'ok':eff>=0.55?'mid':'no';sealT=seal==='ok'?'Self-sealing: the tunnel is about as long as it is wide (a "square" wound), so eye pressure closes it like a valve. Still hydrate the stroma and check.':seal==='mid'?'Borderline: hydrate the stroma at the end and check with dry fluorescein (Seidel test); suture if it leaks.':'Will leak: the tunnel is too short for its width. Place a 10-0 nylon suture. Leaking wounds raise the risk of endophthalmitis.'}
   res.push(['Wound seal',badge(seal,{ok:'Good',mid:'Borderline',no:'Leaks'}[seal]),sealT]);
   var intX=(P.loc==='cc'?0.6:P.loc==='lim'?0:-1.75)+L;// internal opening relative to limbus (mm)
   var pro=P.loc==='scl'?(intX<0.5?'no':intX<1?'mid':'ok'):((intX<0.9||L<1.25||P.entry==='steep'&&L<1.75)?'no':(intX<1.3?'mid':'ok'));
   res.push(['Iris prolapse',badge(pro,{ok:'Low risk',mid:'Some risk',no:'High risk'}[pro]),pro==='ok'?'The internal opening sits well in front of the iris root.':'A short tunnel or an internal opening near the iris root lets the iris come out with every pressure rise. Lengthen the tunnel or make the internal entry more central.']);
   var oar=(P.loc!=='scl'&&L>2.5)||(P.loc==='scl'&&L>4)?'no':(P.loc!=='scl'&&L>2.25?'mid':'ok');
   res.push(['Oar-locking and striae',badge(oar,{ok:'None',mid:'Mild',no:'Likely'}[oar]),oar==='ok'?'Instruments pivot freely.':'A very long corneal tunnel restricts instrument movement and causes striae that spoil the view; it also stretches Descemet membrane.']);
   var dm=P.blade==='blunt'?'no':P.entry==='steep'?'mid':'ok';
   res.push(['Descemet detachment',badge(dm,{ok:'Low risk',mid:'Some risk',no:'High risk'}[dm]),dm==='ok'?'A sharp blade entering parallel to the iris cuts Descemet cleanly.':(P.blade==='blunt'?'A blunt blade pushes Descemet ahead of it instead of cutting it. ':'')+(P.entry==='steep'?'A steep final entry can strip Descemet; dimple down gently and keep the blade tip parallel to the iris. ':'')+'Small detachments: air or gas tamponade; avoid re-entering the same wound with blunt instruments.']);
   var s=sia();res.push(['Induced astigmatism (typical)','<b>'+s[0].toFixed(2)+' to '+s[1].toFixed(2)+' D</b>','Flattens the incised meridian: a '+P.site+' wound shifts towards '+(P.site==='temporal'?'with-the-rule':'against-the-rule')+'. Typical published ranges; measure your own SIA. Placing the wound on the steep meridian reduces existing astigmatism.']);
   out.innerHTML='<div class="ss-h" style="margin-top:6px">Assessment</div><table class="ss-t">'+res.map(function(r){return '<tr><td style="width:28%"><b>'+r[0]+'</b></td><td style="width:18%">'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</table>';
   draw(intX)}
  function draw(intX){var Wd=500,Hd=230,sx=P.loc==='scl'?62:88,x0=P.loc==='scl'?205:150,top=70,th=55;// px per mm, limbus at x0
   function X(mm){return x0+mm*sx}
   var ext=P.loc==='cc'?0.6:P.loc==='lim'?0:-1.75;
   var s='<svg viewBox="0 0 '+Wd+' '+Hd+'" role="img" aria-label="Wound cross-section"><rect width="'+Wd+'" height="'+Hd+'" fill="#0c0f14" rx="10"/>';
   s+='<rect x="0" y="'+top+'" width="'+X(0)+'" height="'+(th+25)+'" fill="#e9e4dc"/>';
   s+='<rect x="'+X(0)+'" y="'+top+'" width="'+(Wd-X(0))+'" height="'+th+'" fill="#9fd3ff" opacity=".35"/>';
   s+='<line x1="'+X(0)+'" y1="'+(top-12)+'" x2="'+X(0)+'" y2="'+(top+th+40)+'" stroke="#9aa7b6" stroke-dasharray="4 4"/><text x="'+(X(0)-24)+'" y="'+(top-16)+'" fill="#c9d4e0" font-size="12">limbus</text>';
   s+='<text x="10" y="'+(top-16)+'" fill="#c9d4e0" font-size="12">sclera</text><text x="'+(Wd-110)+'" y="'+(top-16)+'" fill="#c9d4e0" font-size="12">clear cornea</text>';
   s+='<rect x="'+(X(-0.3))+'" y="'+(top+th+48)+'" width="'+(X(1.2)-X(-0.3))+'" height="10" fill="#7a5536"/><text x="'+X(1.3)+'" y="'+(top+th+58)+'" fill="#c9d4e0" font-size="12">iris</text>';
   var pts=[];var d=th;
   if(P.loc==='scl'){pts=[[X(ext),top],[X(ext),top+d*0.45],[X(ext+P.L),top+d*0.45],[X(ext+P.L)+12,top+d]]}
   else if(P.arch==='uni'){pts=[[X(ext),top],[X(ext+P.L),top+d]]}
   else if(P.arch==='bi'){pts=[[X(ext),top],[X(ext),top+d*0.5],[X(ext+P.L),top+d]]}
   else{pts=[[X(ext),top],[X(ext),top+d*0.5],[X(ext+P.L*0.8),top+d*0.5],[X(ext+P.L),top+d]]}
   if(P.entry==='steep'){var lp=pts[pts.length-1],pp=pts[pts.length-2];pts[pts.length-1]=[pp[0]+(lp[0]-pp[0])*0.45,lp[1]]}
   s+='<polyline points="'+pts.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="#ffcf5a" stroke-width="4" stroke-linejoin="round"/>';
   var e=pts[pts.length-1];s+='<circle cx="'+e[0]+'" cy="'+e[1]+'" r="5" fill="#ff6b6b"/><text x="'+(e[0]+8)+'" y="'+(e[1]+16)+'" fill="#ffb0b0" font-size="12">internal opening</text>';
   s+='<circle cx="'+pts[0][0]+'" cy="'+pts[0][1]+'" r="5" fill="#7ee2a8"/><text x="'+Math.max(6,pts[0][0]-30)+'" y="'+(top-30)+'" fill="#a8f0c6" font-size="12">external entry</text>';
   s+='<text x="12" y="'+(Hd-12)+'" fill="#c9d4e0" font-size="12">Tunnel '+P.L.toFixed(2)+' mm × width '+P.w+' mm</text></svg>';fig.innerHTML=s}
  ui();
  var Q=[
   {q:'At the end of surgery the 2.8 mm clear corneal wound leaks when you press on the globe. Stromal hydration does not stop it. Next step?',o:['Leave it: it will seal by itself overnight','Place a 10-0 nylon suture','Inject air into the chamber','Increase the eye pressure with more fluid'],a:1,e:'A wound that still leaks after hydration needs a suture. Leaking wounds let surface fluid enter the eye and raise the endophthalmitis risk.'},
   {q:'Which tunnel is most likely to self-seal for a 2.2 mm wound?',o:['0.75 mm uniplanar','1.0 mm uniplanar','2.0 mm biplanar','3.5 mm triplanar'],a:2,e:'A tunnel roughly as long as it is wide (a "square" wound) seals best. 3.5 mm is too long: it causes oar-locking and striae.'},
   {q:'The iris keeps prolapsing through the main wound during phaco. The most likely wound fault is:',o:['A tunnel that is too long','An internal opening too close to the iris root','A side port that is too small','Too much OVD'],a:1,e:'A short tunnel or a posterior (peripheral) internal opening lets the iris escape with every pressure rise. Lower the bottle a little, reposit the iris, and consider a new, better-built wound.'},
   {q:'A patient has 1.25 D of with-the-rule corneal astigmatism (steep at 90°). Where should the main incision go to reduce it?',o:['Temporal','Superior','Inferior temporal','It makes no difference'],a:1,e:'An incision flattens its own meridian. A superior wound flattens the steep vertical meridian. For larger cylinders, use a toric IOL.'},
   {q:'A white membrane is seen hanging from the inner lip of the wound after entry with a reused keratome. What is it?',o:['Anterior capsule','Detached Descemet membrane','Fibrin','Vitreous'],a:1,e:'Blunt blades push Descemet ahead instead of cutting it. Avoid re-entering through it with blunt instruments; air or gas tamponade usually reattaches it.'},
   {q:'In MSICS, where should the internal lip of the scleral tunnel end for a self-sealing wound?',o:['At the limbus','1 to 1.5 mm into clear cornea','In the sclera, 1 mm behind the limbus','At the iris root'],a:1,e:'The tunnel runs from a groove about 1.5 to 2 mm behind the limbus to 1 to 1.5 mm into clear cornea, creating a funnel-shaped self-sealing valve.'}];
  var qd=el('div',{style:'margin-top:14px'});wrap.appendChild(qd);quiz(qd,Q,'Wound drill')};

 /* ---------- Nucleus management (decision drill with drawings) ---------- */
 function eyeTop(o){/* o: {hard,tr,cr,rem,chop,tip,chopper,label,hide,ovd,rh} */
  var W=480,H=380,cx=240,cy=190,R=150,rn=128;o=o||{};
  var col={soft:'#f3e6b5',norm:'#e0b45c',hard:'#9a6326'}[o.hard||'norm'];
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Surgeon\'s view of the lens"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
  var nid='nu'+(o.rh||'')+(o.hard||'');s+='<defs><radialGradient id="rr'+(o.rh||'')+'" cx="45%" cy="42%" r="60%"><stop offset="0" stop-color="#f08a3c"/><stop offset=".75" stop-color="#c2461b"/><stop offset="1" stop-color="#7a2410"/></radialGradient><radialGradient id="'+nid+'" cx="'+cx+'" cy="'+cy+'" r="'+rn+'" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="'+col+'" stop-opacity="1"/><stop offset=".7" stop-color="'+col+'" stop-opacity=".92"/><stop offset="1" stop-color="#f6e7bf" stop-opacity=".8"/></radialGradient></defs>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="180" fill="#8a6240"/><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="url(#rr'+(o.rh||'')+')"/>';
  if(!o.hide){
   var q=[[0,-1,1,0],[1,0,0,1],[0,1,-1,0],[-1,0,0,-1]];// quadrants via angles
   var rem=o.rem||0;
   if(!o.cr&&!rem&&!o.chop)s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rn+'" fill="url(#'+nid+')"/>';else for(var i=0;i<4;i++){if(i<rem)continue;var a0=-Math.PI/2+i*Math.PI/2,a1=a0+Math.PI/2,g=(o.cr?5:0);
    var gx=Math.cos(a0+Math.PI/4)*g,gy=Math.sin(a0+Math.PI/4)*g;
    s+='<path d="M'+(cx+gx)+' '+(cy+gy)+' L'+(cx+gx+Math.cos(a0)*rn)+' '+(cy+gy+Math.sin(a0)*rn)+' A'+rn+' '+rn+' 0 0 1 '+(cx+gx+Math.cos(a1)*rn)+' '+(cy+gy+Math.sin(a1)*rn)+' Z" fill="url(#'+nid+')" stroke="'+(o.cr||o.chop||rem?'rgba(60,30,10,.35)':'none')+'"/>'}
   if(o.tr>=1&&!o.cr)s+='<rect x="'+(cx-14)+'" y="'+(cy-95)+'" width="28" height="190" rx="12" fill="rgba(90,40,15,.45)"/>';
   if(o.tr>=2&&!o.cr)s+='<rect x="'+(cx-95)+'" y="'+(cy-14)+'" width="190" height="28" rx="12" fill="rgba(90,40,15,.45)"/>';
   if(o.chop>=1&&rem<4)s+='<path d="M'+cx+' '+(cy-rn)+' L'+(cx+4)+' '+(cy-30)+' L'+(cx-3)+' '+(cy+40)+' L'+cx+' '+(cy+rn)+'" stroke="#2a1405" stroke-width="5" fill="none"/>';
   if(o.chop>=2&&rem<4)[30,150,210,330].forEach(function(d){var a=d*Math.PI/180;s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+Math.cos(a)*rn)+'" y2="'+(cy+Math.sin(a)*rn)+'" stroke="#2a1405" stroke-width="4"/>'});
  }
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="112" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2" stroke-dasharray="7 5"/>';
  if(o.tip)s+='<line x1="470" y1="40" x2="'+(cx+18)+'" y2="'+(cy-6)+'" stroke="#cfd8e3" stroke-width="9" stroke-linecap="round"/><circle cx="'+(cx+16)+'" cy="'+(cy-5)+'" r="6" fill="#9aa6b4"/>';
  if(o.chopper)s+='<polyline points="10,330 '+(cx-110)+','+(cy+40)+' '+(cx-128)+','+(cy+20)+'" fill="none" stroke="#cfd8e3" stroke-width="5" stroke-linecap="round"/>';
  if(o.ovd)s+='<text x="14" y="24" fill="#9fd3ff" font-size="13">Dispersive OVD coating the endothelium</text>';
  if(o.label)s+='<text x="14" y="'+(H-14)+'" fill="#e8edf3" font-size="14">'+o.label+'</text>';
  return s+'</svg>'}
 M.nucleus=function(root){css();
  var C=[
   {t:'Divide and conquer',h:'Age 66, nuclear sclerosis grade 2 to 3. Good dilation, complete 5.5 mm rhexis, hydrodissection done.',
    f:[{},{},{},{tr:1,tip:1,label:'First groove'},{tr:2,tip:1,label:'Cross: two grooves'},{tr:2,cr:1,label:'Cracked into four quadrants'},{tr:2,cr:1,tip:1},{tr:2,cr:1,rem:3,tip:1,label:'Three quadrants removed'},{tr:2,cr:1,rem:4,label:'Nucleus removed'}],
    steps:[
    {s:'Check free rotation',q:'Hydrodissection is done. Before you sculpt, what do you check?',o:['The nucleus rotates freely in the bag','The pupil is at least 5 mm','The bottle is at 120 cm','The IOL is loaded'],a:0,e:'If the nucleus does not rotate, every turn you make pulls on the zonules. Repeat hydrodissection in another quadrant first.'},
    {s:'Low vacuum and flow for sculpting',q:'Which settings for sculpting the first groove?',o:['Vacuum 60 to 90 mmHg, flow 20 to 26 cc/min, linear power','Vacuum 400 mmHg, flow 40 cc/min, burst power','No vacuum, irrigation only','Vacuum 250 mmHg with the pedal fully down at all times'],a:0,e:'Low vacuum and flow let the tip shave the nucleus without occluding and grabbing it; linear power lets you titrate.',w:{1:'High vacuum during sculpting makes the tip grab and pull the nucleus, stressing the zonules.'}},
    {s:'Groove: deep, within the rhexis',q:'How deep and long should the first groove be?',o:['Until the red reflex brightens at its floor (about 2 to 3 tip widths deep), staying inside the rhexis edge','Right through the posterior plate','A shallow scratch across the whole lens','Under the rhexis edge on both sides'],a:0,e:'Depth makes the crack possible; a brighter reflex at the floor means the posterior plate is thin. Staying inside the rhexis keeps the tip off the capsule edge.'},
    {s:'Rotate 90° and second groove',q:'What next?',o:['Rotate 90° and sculpt a second groove at right angles','Remove nucleus from the first groove','Crack with one groove','Raise vacuum to 400 and keep sculpting'],a:0,e:'Two grooves in a cross let you crack the nucleus into four quadrants.'},
    {s:'Crack with cross-action',q:'How do you crack the nucleus?',o:['Place the tip and second instrument deep in the groove against opposite walls and push them apart','Push down on the centre with the tip','Pull both halves towards the wound','Fill the groove with OVD'],a:0,e:'Cross-action deep in the groove splits the posterior plate. Pressing down transmits force to the zonules and posterior capsule.'},
    {s:'Higher vacuum for quadrants',q:'Before removing quadrants, which change do you make?',o:['Raise vacuum (about 250 to 400 mmHg) and flow; use pulse or burst power; keep the bottle high enough','Keep sculpting settings','Lower the bottle to 40 cm','Switch off irrigation'],a:0,e:'Fragments must be held by occlusion so the energy goes into the fragment. More vacuum needs more infusion to avoid surge.'},
    {s:'Emulsify in the safe zone',q:'Where should you emulsify each quadrant?',o:['At the centre of the pupil, in the iris plane, away from capsule and endothelium','Where it lies, at the rhexis edge','Close to the endothelium for a better view','Deep in the bag on the posterior capsule'],a:0,e:'Tilt the apex of each quadrant into the tip, occlude, draw it to the centre and emulsify there: the safe zone.'},
    {s:'Guard the last quadrant',q:'One quadrant is left. What protects the posterior capsule now?',o:['Reduce vacuum and flow slightly and keep the second instrument under the fragment','Go to maximum vacuum to finish fast','Take the second instrument out','Lower the bottle'],a:0,e:'With no nucleus left to hold it back, the capsule is exposed to surge during the last fragment.'}]},
   {t:'Horizontal chop',h:'Age 62, nuclear sclerosis grade 2 to 3. Complete rhexis, nucleus rotates freely.',
    f:[{},{},{tip:1},{tip:1,chopper:1},{tip:1,chop:1,label:'Two halves'},{chop:2,tip:1,label:'Chopped into small fragments'},{chop:2,rem:4,label:'Nucleus removed'}],
    steps:[
    {s:'High vacuum, adequate bottle',q:'Chopping relies on holding the nucleus with the tip. Which settings?',o:['High vacuum (300 to 400 mmHg) with the bottle high enough','Sculpting settings (vacuum 60)','No vacuum, power only','Vacuum 600 with the bottle at 40 cm'],a:0,e:'You must hold the nucleus while you chop; that needs vacuum, which needs enough infusion to prevent surge.'},
    {s:'Impale and hold',q:'How do you hold the nucleus?',o:['Bury the tip in the centre with a short burst of power, then hold with vacuum (pedal position 2)','Press the tip on the surface without power','Hold it with the chopper','Push it with irrigation'],a:0,e:'Burst power embeds the tip; staying in aspiration lets vacuum hold the nucleus.'},
    {s:'Chopper to the equator',q:'Where does the chopper go?',o:['Under the rhexis edge, around the equator of the nucleus, opposite the tip','On top of the nucleus at the centre','Behind the posterior capsule','Into the angle'],a:0,e:'In horizontal chop the chopper passes under the anterior capsule to the equator and is pulled towards the tip.'},
    {s:'Chop: pull to the tip, then separate',q:'How do you split the nucleus?',o:['Pull the chopper towards the phaco tip, then move the two instruments slightly apart','Push the chopper away from the tip','Lift the nucleus out of the bag','Rotate first'],a:0,e:'Compression towards the held tip splits the lens along its lamellae; separating the instruments completes the split.'},
    {s:'Rotate and chop smaller',q:'You have two halves. Next?',o:['Rotate, impale one half and chop it into smaller pieces','Emulsify one half whole','Remove halves with forceps','Stop and add OVD'],a:0,e:'Small fragments need less energy and are safer to remove.'},
    {s:'Remove fragments centrally',q:'How do you remove the fragments?',o:['Draw each into the tip at the centre of the pupil with pulse or burst power','Push them into the angle for later','Emulsify them on the posterior capsule','Continuous maximum power'],a:0,e:'Central, occlusion-based removal with pulsed energy is efficient and protects the endothelium.'}]},
   {t:'Hard brunescent nucleus',h:'Age 78, brunescent nuclear cataract, vision hand movements. Endothelial count 1,900 cells/mm².',
    f:[{hard:'hard'},{hard:'hard',ovd:1},{hard:'hard',ovd:1,tip:1,chopper:1},{hard:'hard',ovd:1,chop:1,tip:1},{hard:'hard',ovd:1,chop:2,tip:1,chopper:1},{hard:'hard',ovd:1,chop:2,rem:2,label:'If the cornea clouds: convert early'}],
    steps:[
    {s:'Dispersive OVD (soft shell)',q:'Before you start, how do you protect the endothelium?',o:['Dispersive OVD (soft-shell technique), re-injected during the case','A cohesive OVD only, once','No OVD','Lower the bottle'],a:0,e:'Dispersive OVD coats the endothelium and stays in the eye longer; top it up as it is aspirated.'},
    {s:'Chop to save energy',q:'Which strategy suits a rock-hard nucleus?',o:['Chop (vertical or horizontal) to reduce ultrasound energy','Long deep sculpting with continuous power','Phaco flip into the chamber','Hydrodelineation and aspiration only'],a:0,e:'Chopping uses mechanical force instead of ultrasound, so less energy reaches the cornea.'},
    {s:'Modulated power, good flow',q:'Which power setting?',o:['Torsional or pulsed/burst power with good cooling flow','Continuous longitudinal power at 100%','No power','Maximum power with very low flow'],a:0,e:'Modulated power reduces heat and chatter; adequate flow keeps the wound cool (prevents wound burn).'},
    {s:'Split the posterior plate',q:'The fragments stay joined by a leathery posterior plate. What do you do?',o:['Chop again deeper, or separate the plate with the chopper before removing pieces','Pull the pieces apart with high vacuum and flow','Leave the plate behind','Press down on the centre'],a:0,e:'The plate must be split completely; pulling hard transfers force to the zonules and capsule.'},
    {s:'Convert early if needed',q:'The cornea is clouding and half the nucleus is left. A safe option is:',o:['Convert to manual small incision (MSICS) or extracapsular extraction','Keep going with more energy','Close and stop','Lower the bottle and carry on'],a:0,e:'Converting early is good judgement. A hard nucleus is often safer to deliver manually.'}]},
   {t:'Soft nucleus, young patient',h:'Age 35, posterior subcapsular cataract with a soft nucleus.',
    f:[{hard:'soft'},{hard:'soft',tip:1},{hard:'soft',rem:4,label:'Nucleus aspirated'},{hide:1,label:'Cortex clean-up'}],
    steps:[
    {s:'Hydrodelineate, aspirate with low power',q:'What is the best approach?',o:['Hydrodelineation, then aspirate most of it with low power; little or no chopping','Divide and conquer with deep grooves','Vertical chop with high power','Convert to extracapsular extraction'],a:0,e:'Soft lenses do not crack; the tip simply bores through. The epinucleus cushions the capsule while you aspirate.'},
    {s:'Bring it forward over OVD',q:'The soft nucleus will not stay on the tip. What helps?',o:['Flip or prolapse it into the iris plane over a cushion of OVD and aspirate it there','Power at 100%','Vacuum to zero','Push it back into the bag'],a:0,e:'Working away from the capsule makes aspiration quick and safe.'},
    {s:'Patient cortex removal',q:'The cortex is sticky and adherent. What do you do?',o:['Strip it tangentially with the port facing up; use bimanual I/A for subincisional cortex','Leave it','Polish the posterior capsule with the phaco tip','High vacuum with the port facing the capsule'],a:0,e:'Young cortex is adherent: tangential strokes, port up, and bimanual I/A for the 12 o’clock cortex.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return eyeTop(Object.assign({rh:ci},f[Math.min(si,f.length-1)]))},note:'Surgeon’s view through the microscope (original drawing). The dashed ring is the capsulorhexis.'})};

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

 /* ---------- IOL loading, orientation and placement ---------- */
 function iolDraw(cx,cy,r,flip,rot,col){/* returns svg for a single-piece C-loop IOL; flip=true draws the upside-down (S) form */
  var s='<g transform="rotate('+(rot||0)+' '+cx+' '+cy+')">';col=col||'#bfe3ff';
  var k=flip?1:-1;// Z (reverse S), right way up: trace from one haptic tip through the optic to the other reads left-top-right, centre, left-bottom-right
  s+='<path d="M'+(cx-k*r*0.35)+' '+(cy-r*0.92)+' C'+(cx+k*r*0.6)+' '+(cy-r*2.0)+' '+(cx+k*r*1.9)+' '+(cy-r*1.3)+' '+(cx+k*r*1.85)+' '+(cy-r*0.2)+'" fill="none" stroke="'+col+'" stroke-width="5" stroke-linecap="round"/>';
  s+='<path d="M'+(cx+k*r*0.35)+' '+(cy+r*0.92)+' C'+(cx-k*r*0.6)+' '+(cy+r*2.0)+' '+(cx-k*r*1.9)+' '+(cy+r*1.3)+' '+(cx-k*r*1.85)+' '+(cy+r*0.2)+'" fill="none" stroke="'+col+'" stroke-width="5" stroke-linecap="round"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="rgba(200,235,255,.28)" stroke="'+col+'" stroke-width="3"/></g>';return s}
 M.iol=function(root){css();
  function both(){var s='<svg viewBox="0 0 480 380" role="img" aria-label="Two IOLs: A and B"><rect width="480" height="380" rx="12" fill="#0c0f14"/>';
   s+=iolDraw(130,180,48,false)+iolDraw(350,180,48,true);s+='<text x="120" y="350" fill="#fff" font-size="22" font-weight="700">A</text><text x="340" y="350" fill="#fff" font-size="22" font-weight="700">B</text><text x="14" y="26" fill="#c9d4e0" font-size="13">Surgeon’s view of the IOL in the chamber</text></svg>';return s}
  function inEye(o){o=o||{};var s=eyeTop({hide:1,rh:'i'+(o.k||0),label:o.label});var add='';
   if(o.iol)add+=iolDraw(240,190,58,!!o.flip,o.rot||0,o.col);
   if(o.cart)add+='<rect x="380" y="70" width="90" height="22" rx="8" fill="#cfd8e3" transform="rotate(35 380 70)"/>';
   if(o.sulcus)add+='<circle cx="240" cy="190" r="150" fill="none" stroke="#ffcf5a" stroke-width="2" stroke-dasharray="4 6"/><text x="14" y="24" fill="#ffcf5a" font-size="13">Haptics in the sulcus, optic captured through the rhexis</text>';
   return s.replace('</svg>',add+'</svg>')}
  var C=[
   {t:'Single-piece IOL in the bag',h:'Uneventful phaco; intact capsule; a single-piece hydrophobic acrylic IOL is loaded in a cartridge.',
    f:[inEye({label:'Bag ready for the IOL'}),inEye({label:'Cohesive OVD fills the bag'}),both(),inEye({cart:1,label:'Cartridge bevel down, at the wound'}),inEye({iol:1,rot:-20,label:'Leading haptic in the bag'}),inEye({iol:1,label:'Trailing haptic dialled in'}),inEye({iol:1,label:'OVD removed, IOL centred'})],
    steps:[
    {s:'Fill the bag with cohesive OVD',q:'Before injecting the IOL, the capsular bag should be:',o:['Filled with cohesive OVD so the bag is open and deep','Empty, so the IOL unfolds freely','Filled with air','Dispersive OVD at the wound only'],a:0,e:'An open, OVD-filled bag lets the IOL unfold without rubbing the capsule. Friction against a collapsed bag can tear it.'},
    {s:'Right way up: Z, not S',q:'Which IOL is right way up, as seen through the microscope?',o:['A: the haptics form a "Z" (a reverse S)','B: the haptics form an "S"'],a:0,fixed:1,e:'Seen from the surgeon’s side, a correctly oriented IOL has its haptics in a “Z” (reverse S). An “S” means it is upside down (“S is for silly mistake”). Upside down, the angulated haptics push the optic forward and change the refraction; flip it or explant it.'},
    {s:'Cartridge bevel down, steady push',q:'How do you inject through the wound without damaging Descemet membrane?',o:['Bevel of the cartridge facing down, tip just inside the wound, steady advance','Push the cartridge deep into the chamber','Inject as fast as possible','Bevel up, tilted towards the cornea'],a:0,e:'A bevel-down tip points the unfolding lens towards the bag rather than the cornea and avoids stripping Descemet at the wound roof.'},
    {s:'Leading haptic into the bag',q:'Where should the leading haptic and optic go?',o:['Under the rhexis edge, into the bag','Leave it in the chamber for now','In the sulcus','Under the iris at 6 o’clock'],a:0,e:'Direct the leading haptic into the bag as it unfolds; then the optic follows.'},
    {s:'Dial the trailing haptic in',q:'The trailing haptic is still outside the bag. Next?',o:['Dial it in with a hook (rotating the IOL), or tuck it under the rhexis edge','Leave it in the chamber','Pull the IOL out','Cover it with more OVD'],a:0,e:'Dialling rotates the trailing haptic under the rhexis into the bag.'},
    {s:'Remove all OVD and check',q:'Final step?',o:['Remove all OVD, including behind the optic; check centration and seal the wounds','Leave OVD in to protect the cornea','Spin the IOL several turns','Inject a miotic only'],a:0,e:'Retained OVD causes a pressure spike on the first day. Check the optic is centred and the wounds are watertight.'}]},
   {t:'Sulcus IOL after a capsule tear',h:'The posterior capsule tore during cortex removal; anterior vitrectomy is done. The rhexis is intact, 5.5 mm. The planned IOL was a single-piece 21.0 D acrylic.',
    f:[inEye({label:'Posterior capsule torn; rhexis intact',k:2}),inEye({iol:1,col:'#ffd27e',label:'Three-piece IOL for the sulcus',k:2}),inEye({iol:1,col:'#ffd27e',label:'Power reduced for sulcus position',k:2}),inEye({iol:1,col:'#ffd27e',sulcus:1,label:'Optic capture',k:2}),inEye({label:'If no capsule support at all',k:2})],
    steps:[
    {s:'Three-piece IOL for the sulcus',q:'Which IOL do you place in the sulcus?',o:['A three-piece IOL with thin haptics','The single-piece acrylic IOL you planned','A plate-haptic IOL','No IOL, ever'],a:0,e:'A single-piece acrylic IOL in the sulcus chafes the back of the iris: pigment dispersion, uveitis, raised pressure and bleeding (UGH syndrome). Use a three-piece IOL.',w:{1:'Single-piece acrylic IOLs have thick haptics that rub the iris when placed in the sulcus.'}},
    {s:'Reduce the power',q:'How do you adjust the power for the sulcus?',o:['Use slightly less power: about 0.5 to 1.0 D less (around 1 D less for a 21 D lens)','Add 1 D','No change','Use 3 D less'],a:0,e:'A sulcus lens sits further forward, so it acts stronger. If the optic is captured back through the rhexis into the bag, keep the in-the-bag power instead.'},
    {s:'Optic capture through the rhexis',q:'How do you best stabilise and centre it?',o:['Optic capture: haptics in the sulcus, optic pushed back through the intact rhexis','Leave it free in the sulcus','Always suture it to the iris','Place it in the angle'],a:0,e:'Optic capture centres the lens and stops it moving forward; it also helps keep vitreous back.'},
    {s:'No support: other fixation or refer',q:'In another eye there is no capsule rim at all. Options?',o:['An anterior chamber IOL, an iris- or scleral-fixated IOL, or leave the eye aphakic and plan a secondary IOL','A single-piece acrylic in the sulcus','A three-piece IOL in the bag','A plate IOL on the iris surface'],a:0,e:'Without capsule support, the IOL must be fixed elsewhere. It is acceptable to leave the eye aphakic and refer for a planned secondary IOL.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings, surgeon’s view.'})};

 /* ---------- Toric IOL alignment and cyclotorsion ---------- */
 M.toric=function(root){css();
  var CASES=[
   {t:'No torsion',tg:90,cyl:1.5,tau:0,h:'Target axis 90°. Cylinder at the corneal plane 1.50 D. Reference marks were made at 0° and 180° with the patient sitting up.'},
   {t:'Excyclotorsion when lying down',tg:90,cyl:1.5,tau:8,h:'Target axis 90°. Cylinder at the corneal plane 1.50 D. Under the microscope the reference marks no longer sit on the 0–180 line of the microscope.'},
   {t:'Large torsion, oblique target',tg:25,cyl:2.25,tau:-12,h:'Target axis 25°. Cylinder at the corneal plane 2.25 D. Look carefully at where the reference marks are.'},
   {t:'Low cylinder',tg:170,cyl:1.0,tau:5,h:'Target axis 170°. Cylinder at the corneal plane 1.00 D.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,440);
  left.appendChild(el('p',{'class':'ss-meta'},'Surgeon’s view. Degrees run anticlockwise from 3 o’clock, as on the planning printout. Blue marks: reference marks made with the patient sitting up. Drag on the image to rotate the IOL.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function n180(a){a=a%180;if(a<0)a+=180;return a}
  function reset(i){S={i:i,c:CASES[i],gauge:0,iol:0,res:null};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel();draw()}
  function reading(){return n180(S.iol-S.gauge)}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   pan.appendChild(el('p',{style:'font-size:14.5px'},'1. Rotate the <b>degree gauge</b> so its 0–180 line passes through the blue reference marks. 2. Rotate the <b>IOL</b> until its axis dots read the target on the gauge. 3. Check.'));
   function ctl(lbl,key,steps){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));steps.forEach(function(d){var b=el('button',{'class':'ss-b',type:'button'},(d>0?'+':'')+d+'°');b.onclick=function(){S[key]=key==='iol'?n180(S[key]+d):S[key]+d;S.res=null;panel();draw()};r.appendChild(b)});pan.appendChild(r)}
   ctl('Degree gauge',"gauge",[-5,-1,1,5]);ctl('IOL',"iol",[-10,-1,1,10]);
   pan.appendChild(el('p',{style:'font-size:15px'},'IOL axis reads <b class="tr-read">'+Math.round(reading())+'°</b> on the gauge · target <b>'+c.tg+'°</b>'));
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check alignment');ck.onclick=check;pan.appendChild(ck);
   if(S.res)pan.appendChild(S.res)}
  function check(){var c=S.c;var trueAxis=n180(S.iol-c.tau);var err=n180(trueAxis-c.tg);if(err>90)err-=180;var ae=Math.abs(err);
   var resid=2*c.cyl*Math.sin(ae*Math.PI/180);var lost=Math.min(100,ae*100/30);
   var gErr=n180(S.gauge-c.tau);if(gErr>90)gErr-=180;
   var cls=ae<=3?'ok':ae<=7?'warn':'no';
   var t='<b>True IOL axis: '+Math.round(trueAxis)+'°</b> (target '+c.tg+'°): off by <b>'+ae.toFixed(0)+'°</b>. Residual cylinder about <b>'+resid.toFixed(2)+' D</b> of the '+c.cyl.toFixed(2)+' D you meant to correct; about '+Math.round(lost)+'% of the toric effect lost.';
   if(Math.abs(gErr)>2)t+=' <br>Your gauge was '+Math.abs(Math.round(gErr))+'° away from the reference marks: the eye had rotated '+Math.abs(c.tau)+'° '+(c.tau>0?'anticlockwise':'clockwise')+' when the patient lay down (cyclotorsion), so aligning to the microscope instead of the marks puts the lens off axis.';
   else if(ae>3)t+=' The gauge was right; the IOL itself was not turned far enough.';
   t+=' Rule of thumb: each degree off axis loses about 3.3% of the effect; at 30° off there is no net correction.';
   S.res=el('div',{'class':'ss-fb '+cls},t);panel();draw(true)}
  function P(r,a){return [240+r*Math.cos(a*Math.PI/180),220-r*Math.sin(a*Math.PI/180)]}
  function draw(showTrue){var x=cv.x,c=S.c;x.clearRect(0,0,480,440);x.fillStyle='#0c0f14';x.fillRect(0,0,480,440);
   x.fillStyle='#e9e4dc';x.beginPath();x.arc(240,220,205,0,2*Math.PI);x.fill();x.fillStyle='#8a6240';x.beginPath();x.arc(240,220,165,0,2*Math.PI);x.fill();
   var gr=x.createRadialGradient(210,190,10,240,220,135);gr.addColorStop(0,'#f08a3c');gr.addColorStop(.75,'#c2461b');gr.addColorStop(1,'#7a2410');x.fillStyle=gr;x.beginPath();x.arc(240,220,135,0,2*Math.PI);x.fill();
   // reference marks (on the eye, rotated by torsion)
   [c.tau,c.tau+180].forEach(function(a){var p1=P(178,a),p2=P(198,a);x.strokeStyle='#2f6bff';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(p1[0],p1[1]);x.lineTo(p2[0],p2[1]);x.stroke()});
   // gauge ticks (rotated by user)
   x.font='11px sans-serif';x.textAlign='center';x.textBaseline='middle';
   for(var a=0;a<360;a+=10){var A=a+S.gauge;var r1=208,r2=a%30===0?222:216;var p1=P(r1,A),p2=P(r2,A);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=a%90===0?2.5:1.2;x.beginPath();x.moveTo(p1[0],p1[1]);x.lineTo(p2[0],p2[1]);x.stroke();
    if(a%30===0&&a<180){var pl=P(232,A);x.fillStyle='#fff';x.fillText(String(a),pl[0],pl[1])}if(a%30===0&&a>=180){var pm=P(232,A);x.fillStyle='rgba(255,255,255,.55)';x.fillText(String(a-180),pm[0],pm[1])}}
   var g0=P(200,S.gauge),g1=P(200,S.gauge+180);x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([5,6]);x.lineWidth=1.2;x.beginPath();x.moveTo(g0[0],g0[1]);x.lineTo(g1[0],g1[1]);x.stroke();x.setLineDash([]);
   // IOL
   x.save();x.translate(240,220);x.rotate(-S.iol*Math.PI/180);x.strokeStyle='#bfe3ff';x.lineWidth=5;x.lineCap='round';
   x.beginPath();x.moveTo(20,-58);x.bezierCurveTo(-40,-120,-120,-80,-118,-12);x.stroke();x.beginPath();x.moveTo(-20,58);x.bezierCurveTo(40,120,120,80,118,12);x.stroke();
   x.fillStyle='rgba(200,235,255,.28)';x.beginPath();x.arc(0,0,62,0,2*Math.PI);x.fill();x.lineWidth=3;x.stroke();
   x.fillStyle='#fff';[-52,-44,-36,36,44,52].forEach(function(d){x.beginPath();x.arc(d,0,3,0,2*Math.PI);x.fill()});x.restore();
   if(showTrue){var t0=P(150,c.tg+c.tau),t1=P(150,c.tg+c.tau+180);x.strokeStyle='#7ee2a8';x.setLineDash([8,6]);x.lineWidth=2;x.beginPath();x.moveTo(t0[0],t0[1]);x.lineTo(t1[0],t1[1]);x.stroke();x.setLineDash([]);x.fillStyle='#7ee2a8';x.textAlign='left';x.fillText('true target axis',14,430)}
   x.textAlign='left'}
  var drag=false;function ang(e){var p=ptr(cv,e);return n180(Math.atan2(220-p.y,p.x-240)*180/Math.PI)}
  cv.c.addEventListener('mousedown',function(e){drag=true;S.iol=Math.round(ang(e));S.res=null;draw();panel()});
  cv.c.addEventListener('touchstart',function(e){drag=true;S.iol=Math.round(ang(e));S.res=null;draw();e.preventDefault()},{passive:false});
  window.addEventListener('mousemove',function(e){if(!drag)return;S.iol=Math.round(ang(e));draw();var b=pan.querySelector('.tr-read');if(b)b.textContent=Math.round(reading())+'°'});
  cv.c.addEventListener('touchmove',function(e){if(!drag)return;S.iol=Math.round(ang(e));draw();var b=pan.querySelector('.tr-read');if(b)b.textContent=Math.round(reading())+'°';e.preventDefault()},{passive:false});
  window.addEventListener('mouseup',function(){if(drag){drag=false;panel()}});window.addEventListener('touchend',function(){if(drag){drag=false;panel()}});
  reset(0)};

 /* ---------- Posterior capsule rupture and dropped nucleus (decision drill) ---------- */
 M.pcr=function(root){css();
  function fig(o){var s=eyeTop(Object.assign({rh:'p'+(o.k||0)},o));var add='';
   if(o.tear)add+='<path d="M200 230 q20 -18 46 -6 q24 10 34 -4 q4 26 -20 34 q-34 12 -60 -24z" fill="rgba(20,10,5,.55)" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/>';
   if(o.vit)add+='<path d="M250 240 C 300 200, 330 150, 420 70" stroke="rgba(230,240,255,.8)" stroke-width="2" fill="none"/><path d="M240 245 C 290 210, 320 160, 412 64" stroke="rgba(230,240,255,.55)" stroke-width="1.5" fill="none"/>';
   if(o.tri)add+='<g fill="rgba(255,255,255,.9)">'+[[230,232],[246,226],[262,236],[238,250],[256,246],[270,224]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.2"/>'}).join('')+'</g>';
   if(o.ovd)add+='<ellipse cx="240" cy="232" rx="70" ry="22" fill="rgba(120,190,255,.35)" stroke="#9fd3ff"/>';
   if(o.cut)add+='<line x1="470" y1="350" x2="'+262+'" y2="'+236+'" stroke="#cfd8e3" stroke-width="6" stroke-linecap="round"/><line x1="10" y1="60" x2="200" y2="170" stroke="#9fd3ff" stroke-width="4"/>';
   if(o.drop)add+='<text x="14" y="24" fill="#ffb0b0" font-size="13">Nucleus fragment sinking into the vitreous</text><ellipse cx="300" cy="300" rx="34" ry="16" fill="rgba(224,180,92,.5)" stroke="rgba(255,255,255,.4)" stroke-dasharray="4 4"/>';
   if(o.iol)add+='<g><path d="M'+(240-52)+' '+(190-22)+' C 170 90, 250 60, 312 92" stroke="#cfe3ff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M'+(240+52)+' '+(190+22)+' C 310 290, 230 320, 168 288" stroke="#cfe3ff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="240" cy="190" r="58" fill="rgba(255,226,205,.28)" stroke="#e6f0ff" stroke-width="2.5"/><ellipse cx="222" cy="170" rx="14" ry="7" fill="rgba(255,255,255,.35)" transform="rotate(-30 222 170)"/></g>';
   return s.replace('</svg>',add+'</svg>')}
  var C=[
   {t:'Tear during phaco, nucleus still in the bag',h:'Halfway through quadrant removal the chamber suddenly deepens and the pupil dilates. Two quadrants are left.',
    f:[fig({tr:2,cr:1,rem:2,tear:1}),fig({tr:2,cr:1,rem:2,tear:1,ovd:1,label:'Dispersive OVD before the tip comes out'}),fig({tr:2,cr:1,rem:2,tear:1,ovd:1,label:'Bottle lowered, tear assessed'}),fig({tr:2,cr:1,rem:2,tear:1,ovd:1,label:'Fragments supported on OVD'}),fig({hide:1,tear:1,vit:1,tri:1,label:'Triamcinolone shows the vitreous'}),fig({hide:1,tear:1,cut:1,label:'Bimanual anterior vitrectomy'}),fig({hide:1,tear:1,label:'Chamber and wounds clear of vitreous'})],
    steps:[
    {s:'Stop phaco; keep irrigation; foot to position 1',q:'You recognise the signs of a posterior capsule tear. What is your very first action?',o:['Stop phaco power but keep the tip in the eye with irrigation on (pedal position 1)','Pull the phaco tip out at once','Keep emulsifying quickly to finish','Turn the bottle up to maximum'],a:0,e:'Pulling the tip out collapses the chamber and vitreous rushes forward through the tear. Keep irrigating while you prepare.',w:{1:'Taking the tip out lets the chamber collapse, and vitreous comes forward into the wound.'}},
    {s:'Dispersive OVD through the side port, then withdraw',q:'Next?',o:['Inject dispersive OVD through the side port over the tear and under the fragments, then withdraw the tip','Withdraw first, then inject OVD','Inject air','Inject BSS through the main wound'],a:0,e:'OVD tamponades the vitreous and holds the fragments before the infusion stops.'},
    {s:'Lower the bottle; assess tear and vitreous',q:'With the chamber formed, what do you assess?',o:['The size of the tear and whether vitreous has come forward; lower the bottle','Nothing: carry on as before','Only the pupil size','The endothelial count'],a:0,e:'A small tear without vitreous may allow careful completion; vitreous in the chamber needs vitrectomy before you continue.'},
    {s:'Protect and remove the remaining nucleus',q:'How do you deal with the two remaining quadrants?',o:['Support them on OVD (or a lens glide) and remove them with low flow, or enlarge the wound and express them','Emulsify them with high vacuum where they lie','Push them back into the bag and leave them','Chase them if they sink'],a:0,e:'Low flow and an OVD cushion stop fragments from falling through the tear. Converting to a larger incision is acceptable.'},
    {s:'Stain vitreous with triamcinolone',q:'You suspect vitreous is in the chamber but cannot see it. What helps?',o:['Inject preservative-free triamcinolone to stain the vitreous','Increase the microscope light','Inject trypan blue','Sweep the chamber with a spatula'],a:0,e:'Triamcinolone particles stick to vitreous and make it visible, so you can remove all of it.'},
    {s:'Bimanual vitrectomy: high cut, low vacuum',q:'Which vitrectomy approach and settings?',o:['Bimanual (separate infusion and cutter through side ports), high cut rate, low vacuum and flow','Coaxial through the main wound with high vacuum','Cut the vitreous with scissors at the wound','I/A with high vacuum'],a:0,e:'Separating infusion from the cutter avoids hydrating and pushing more vitreous forward. High cut rate with low vacuum cuts without pulling on the retina.'},
    {s:'Clear the wounds; IOL by capsule support',q:'The vitreous is cleared. Before choosing the IOL, check:',o:['No vitreous in the wounds and a round pupil; then choose the IOL by the capsule support left','Nothing more is needed','The cornea only','The IOL power only'],a:0,e:'A peaked pupil means vitreous is still tracking to a wound. Then decide: one-piece in the bag for a small round tear, three-piece in the sulcus with optic capture for a larger tear with intact rhexis, or another fixation method if there is no support.'}]},
   {t:'Tear during cortex removal',h:'Removing 6 o’clock cortex with I/A, the capsule catches in the port and a small central tear appears. No vitreous is visible yet.',
    f:[fig({hide:1,tear:1}),fig({hide:1,tear:1,ovd:1,label:'OVD over the tear'}),fig({hide:1,tear:1,ovd:1,label:'Cortex removed dry or bimanually'}),fig({hide:1,tear:1,iol:1,label:'One-piece IOL in the bag, gently'})],
    steps:[
    {s:'Release vacuum; do not pull',q:'The capsule is caught in the I/A port. What do you do first?',o:['Release vacuum (reflux) to let the capsule go, keeping irrigation on','Pull the I/A tip back quickly','Increase vacuum to aspirate the capsule','Switch off the infusion'],a:0,e:'Reflux releases the capsule. Pulling extends the tear.'},
    {s:'OVD over the tear',q:'A small round tear without vitreous. Next?',o:['Fill the chamber with dispersive OVD over the tear before you continue','Carry on with the same settings','Perform a large vitrectomy at once','Close the eye and refer'],a:0,e:'OVD holds the vitreous face back while you finish.'},
    {s:'Remaining cortex: dry or bimanual, low flow',q:'How do you remove the remaining cortex?',o:['Low flow; dry aspiration with a cannula or bimanual I/A, working away from the tear','High vacuum straight over the tear','Leave all of it','Polish the capsule'],a:0,e:'Strip cortex towards the tear, not away from it, and keep flow low.'},
    {s:'IOL by the capsule left',q:'The tear is small, round and central; rhexis intact. Which IOL?',o:['A one-piece IOL placed gently in the bag (or a three-piece in the sulcus with optic capture if in doubt)','A one-piece acrylic in the sulcus','No IOL','An anterior chamber IOL'],a:0,e:'A small round tear is stable and can support an in-the-bag lens if you avoid stressing it. Never put a one-piece acrylic lens in the sulcus.'}]},
   {t:'Dropped nucleus',h:'During chop, a large piece of nucleus falls back through a posterior capsule tear and is now in the vitreous.',
    f:[fig({hide:1,tear:1,drop:1}),fig({hide:1,tear:1,drop:1,label:'Do not chase it'}),fig({hide:1,tear:1,cut:1,label:'Anterior vitrectomy, remove what is in front'}),fig({hide:1,tear:1,iol:1,label:'IOL by support; refer'}),fig({hide:1,label:'Vitreoretinal surgery planned'})],
    steps:[
    {s:'Do not chase the fragment',q:'The piece sinks into the vitreous. What do you do?',o:['Do not chase it: leave it for a vitreoretinal surgeon','Go after it with the phaco tip','Try to float it up with a jet of fluid','Press on the globe to bring it forward'],a:0,e:'Chasing a dropped nucleus with phaco or irrigation pulls on the vitreous base and causes retinal tears and detachment.',w:{1:'Phaco in the vitreous causes giant retinal tears and detachment.'}},
    {s:'Anterior vitrectomy; remove lens matter in front',q:'What do you do in the front of the eye?',o:['Clear vitreous from the chamber and wounds with an anterior vitrectomy, and remove lens matter that is safely accessible in front of the capsule','Nothing; close at once','Remove all the vitreous through the front','Inject a large volume of air'],a:0,e:'A clean anterior segment makes the vitreoretinal surgery easier and reduces inflammation and pressure.'},
    {s:'IOL by support, or leave aphakic',q:'Should you place an IOL?',o:['Yes if the support allows (for example a three-piece in the sulcus); otherwise leave the eye aphakic','Never put an IOL in this situation','Always place an anterior chamber IOL','Put a one-piece acrylic in the sulcus'],a:0,e:'A sulcus IOL does not prevent later vitrectomy. If support is doubtful, leaving the eye aphakic is acceptable.'},
    {s:'Close, treat, refer early',q:'After surgery?',o:['Secure the wounds, control pressure and inflammation, explain honestly, and refer for vitrectomy, usually within one to two weeks','Wait months to see if it dissolves','Discharge without follow-up','Start oral steroids only'],a:0,e:'Retained nucleus causes inflammation and glaucoma. Early vitrectomy (often within one to two weeks) gives better results; warn about retinal detachment symptoms.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings, surgeon’s view. The dark area marks the posterior capsule tear.'})};

 /* ---------- MSICS step by step ---------- */
 M.sics=function(root){css();
  function fig(o){o=o||{};var W=480,H=380,cx=240,cy=215;
   var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Superior view of the eye for MSICS"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="200" fill="#e9e4dc"/>';
   if(o.peri)s+='<path d="M90 120 Q240 20 390 120" stroke="#d87b7b" stroke-width="10" fill="none" opacity=".6"/>';
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="135" fill="#8a6240"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(o.ring?'112':'105')+'" fill="#c2461b"/>';
   if(o.nuc!=='out'){var ny=o.nuc==='ac'?cy-35:cy;s+='<circle cx="'+cx+'" cy="'+ny+'" r="'+(o.nuc==='ac'?92:98)+'" fill="'+(o.nuc==='ac'?'rgba(214,170,80,.95)':'rgba(214,170,80,.8)')+'" stroke="rgba(60,30,10,.4)"/>'}
   if(o.groove)s+='<path d="M165 '+(cy-160)+' Q240 '+(cy-145)+' 315 '+(cy-160)+'" stroke="#2a1405" stroke-width="4" fill="none"/>';
   if(o.tunnel)s+='<path d="M165 '+(cy-160)+' Q240 '+(cy-145)+' 315 '+(cy-160)+' L330 '+(cy-118)+' Q240 '+(cy-104)+' 150 '+(cy-118)+' Z" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-dasharray="4 4"/>';
   if(o.cap)s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+o.cap+'" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="7 5"/>';
   if(o.vectis)s+='<path d="M240 30 L240 '+(cy-60)+'" stroke="#cfd8e3" stroke-width="10" stroke-linecap="round"/><ellipse cx="240" cy="'+(cy-40)+'" rx="18" ry="34" fill="none" stroke="#cfd8e3" stroke-width="4"/>';
   if(o.iol)s+=iolDraw(cx,cy,50,false,0,'#bfe3ff');
   if(o.label)s+='<text x="14" y="'+(H-14)+'" fill="#e8edf3" font-size="14">'+o.label+'</text>';
   s+='<text x="14" y="24" fill="#c9d4e0" font-size="12">Superior approach (12 o’clock at the top)</text>';
   return s+'</svg>'}
  var C=[{t:'MSICS for a mature cataract',h:'Age 69, mature white cataract, vision hand movements; no phaco machine at the outreach centre.',
   f:[fig({}),fig({peri:1,label:'Fornix-based peritomy, light cautery'}),fig({peri:1,groove:1,label:'Frown groove 6–7 mm, 1.5–2 mm behind the limbus'}),fig({peri:1,tunnel:1,label:'Tunnel 1–1.5 mm into clear cornea, side pockets'}),fig({peri:1,tunnel:1,label:'Side port; enter under OVD'}),fig({peri:1,tunnel:1,cap:115,label:'Large capsulotomy (trypan blue)'}),fig({peri:1,tunnel:1,cap:115,nuc:'ac',label:'Nucleus prolapsed into the chamber'}),fig({peri:1,tunnel:1,cap:115,nuc:'ac',vectis:1,label:'Delivery with an irrigating vectis'}),fig({peri:1,tunnel:1,cap:115,nuc:'out',iol:1,label:'Cortex out, PCIOL in the bag'})],
   steps:[
   {s:'Peritomy and cautery',q:'First step for a superior MSICS?',o:['A fornix-based conjunctival peritomy and light cautery of bleeding vessels','Enter the chamber with a keratome','Make a capsulotomy','Inject trypan blue straight away'],a:0,e:'Expose the sclera where the tunnel will be. Light cautery only: heavy cautery shrinks sclera and adds astigmatism.'},
   {s:'Scleral groove: frown, 6–7 mm, 1.5–2 mm back',q:'Where and how long is the scleral groove?',o:['A frown or straight groove 6 to 7 mm long, about 1.5 to 2 mm behind the limbus, partial thickness','A 3 mm groove at the limbus','A full-thickness cut 4 mm behind the limbus','A clear corneal incision'],a:0,e:'A frown shape induces less astigmatism; the length must let the nucleus out.'},
   {s:'Tunnel 1–1.5 mm into clear cornea, funnel',q:'How do you dissect the tunnel?',o:['With a crescent blade in one plane at about half scleral depth, 1 to 1.5 mm into clear cornea, with side pockets (wider inside)','As deep as possible to the choroid','Only to the limbus','Very superficial, just under the conjunctiva'],a:0,e:'The funnel (wider inside than outside) lets the nucleus out yet seals itself. Too superficial buttonholes; too deep enters early.',w:{1:'Too deep a tunnel enters the chamber prematurely and risks iris prolapse and bleeding.'}},
   {s:'Side port; enter under OVD',q:'How do you enter the chamber?',o:['Make a side port, fill the chamber with OVD, then enter at the end of the tunnel with a keratome, keeping it parallel to the iris','Enter through the groove directly','Enter without OVD','Enter with a blunt blade'],a:0,e:'OVD keeps the chamber formed and protects the endothelium; a parallel entry avoids Descemet detachment.'},
   {s:'Large capsulotomy',q:'Which capsulotomy?',o:['A large one (about 6 mm or more): continuous curvilinear, can-opener or envelope; stain with trypan blue in a white cataract','A 4 mm rhexis','No capsulotomy','A posterior capsulotomy'],a:0,e:'The whole nucleus must come out through it. A small rhexis splits or traps the nucleus.'},
   {s:'Hydrodissect; prolapse into the chamber',q:'How do you get the nucleus out of the bag?',o:['Hydrodissect, then prolapse it into the anterior chamber (rotate with a Sinskey hook), protecting the endothelium with OVD','Pull it out with forceps from the bag','Press hard on the globe','Phaco it in the bag'],a:0,e:'Prolapse with one pole first, then rotate the rest out. Put OVD above and below it.'},
   {s:'Delivery: vectis or viscoexpression',q:'How do you deliver the nucleus?',o:['An irrigating vectis under the nucleus (or viscoexpression or fish-hook) with gentle pressure on the posterior lip of the tunnel','Push it out by pressing on the cornea','Pull it with forceps','Cut it into tiny pieces with scissors'],a:0,e:'The vectis lifts and irrigates while gentle pressure opens the internal lip. Never press on the posterior capsule.'},
   {s:'Cortex; PCIOL; check the seal',q:'Final steps?',o:['Remove cortex with a Simcoe cannula, place the PCIOL in the bag, remove OVD and check the tunnel seals','Leave cortex for later','Close without an IOL','Suture every MSICS wound tightly'],a:0,e:'A good funnel tunnel seals without sutures. Check the wound and reposit the conjunctiva.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings. Superior approach shown; a temporal approach induces less astigmatism.'})};

 /* ---------- Trabeculectomy step by step ---------- */
 M.trab=function(root){css();
  function fig(o){o=o||{};var W=480,H=360;
   var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Superior limbus during trabeculectomy"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
   s+='<rect x="0" y="40" width="'+W+'" height="190" fill="#e9e4dc"/><path d="M0 230 Q240 200 480 230 L480 360 L0 360 Z" fill="#5f3c21"/><path d="M0 232 Q240 202 480 232 L480 360 L0 360 Z" fill="rgba(25,12,5,.0)" stroke="rgba(30,15,5,.3)"/>'+(function(){var q="";for(var k=0;k<26;k++){var xx=k*19+4;q+='<line x1="'+xx+'" y1="'+(240-Math.sin(xx/480*Math.PI)*28)+'" x2="'+(xx+6)+'" y2="360" stroke="rgba(30,15,5,.28)" stroke-width="1.2"/>'}return q})()+'<path d="M0 230 Q240 200 480 230 L480 260 Q240 232 0 260 Z" fill="rgba(210,230,245,.18)"/><text x="14" y="350" fill="#c9d4e0" font-size="12">cornea</text><text x="14" y="62" fill="#5a4a3a" font-size="12">sclera (12 o’clock)</text>';
   s+='<path d="M0 226 Q240 196 480 226" stroke="#7a8a9a" stroke-width="2" fill="none" stroke-dasharray="5 5"/>';
   if(o.conj)s+='<path d="M60 224 Q240 194 420 224" stroke="#d87b7b" stroke-width="8" fill="none" opacity=".7"/><text x="262" y="64" fill="#a04040" font-size="12">conjunctiva reflected (fornix-based)</text>';
   if(o.mmc)s+='<g fill="rgba(255,255,255,.95)" stroke="#999"><rect x="130" y="70" width="60" height="26" rx="4"/><rect x="210" y="66" width="60" height="26" rx="4"/><rect x="290" y="70" width="60" height="26" rx="4"/></g><text x="130" y="120" fill="#5a4a3a" font-size="12">MMC sponges: wide area, away from the limbus</text>';
   if(o.flap)s+='<path d="M200 214 L195 140 L285 140 L280 214" fill="rgba(200,180,160,.6)" stroke="#5a3a20" stroke-width="2"/>';
   if(o.lift)s+='<path d="M200 214 L195 140 L285 140 L280 214 Z" fill="rgba(160,120,90,.35)" stroke="#5a3a20" stroke-dasharray="4 3"/><path d="M195 140 L190 90 L290 90 L285 140" fill="rgba(200,180,160,.85)" stroke="#5a3a20" stroke-width="2"/>';
   if(o.ost)s+='<rect x="226" y="190" width="28" height="18" rx="4" fill="#1a1008"/>';
   if(o.pi)s+='<path d="M222 214 q18 22 36 0" fill="#3a2414"/>';
   if(o.sut)s+='<g stroke="#111" stroke-width="2"><line x1="190" y1="138" x2="205" y2="150"/><line x1="290" y1="138" x2="275" y2="150"/><path d="M205 175 q-30 20 -40 60" fill="none"/><path d="M275 175 q30 20 40 60" fill="none"/></g><text x="300" y="300" fill="#e8edf3" font-size="12">releasable sutures to the cornea</text>';
   if(o.closed)s+='<path d="M60 224 Q240 194 420 224" stroke="#d87b7b" stroke-width="8" fill="none" opacity=".7"/><ellipse cx="240" cy="160" rx="90" ry="50" fill="rgba(160,210,255,.25)" stroke="#9fd3ff"/><text x="300" y="120" fill="#2a4a6a" font-size="12">diffuse bleb</text>';
   if(o.label)s+='<text x="14" y="30" fill="#e8edf3" font-size="14">'+o.label+'</text>';
   return s+'</svg>'}
  var C=[{t:'Trabeculectomy with mitomycin C',h:'Age 58, primary open-angle glaucoma progressing on maximal medical therapy; target pressure not reached.',
   f:[fig({}),fig({conj:1,label:'Fornix-based conjunctival flap'}),fig({conj:1,mmc:1,label:'Mitomycin C, wide and posterior'}),fig({conj:1,flap:1,label:'Partial-thickness scleral flap'}),fig({conj:1,lift:1,ost:1,label:'Sclerostomy under the flap'}),fig({conj:1,lift:1,ost:1,pi:1,label:'Peripheral iridectomy'}),fig({conj:1,flap:1,sut:1,label:'Flap sutures; titrate the flow'}),fig({closed:1,label:'Watertight conjunctival closure'})],
   steps:[
   {s:'Fornix-based conjunctival flap',q:'Which conjunctival flap do most surgeons now prefer?',o:['Fornix-based (opened at the limbus): gives diffuse, posterior blebs','Limbus-based for everyone','No conjunctival flap','A flap over the cornea'],a:0,e:'Fornix-based flaps give diffuse, less cystic blebs with fewer leaks and infections (the "safer surgery" approach).'},
   {s:'MMC: wide area, away from the limbus',q:'How do you apply mitomycin C?',o:['Sponges soaked in MMC (commonly 0.2 to 0.4 mg/mL for 1 to 3 minutes) over a wide area, kept away from the cut conjunctival edge and limbus, then washed out well','A single drop on the cornea','MMC directly into the chamber','Leave the sponges in overnight'],a:0,e:'A wide, posterior treatment gives a diffuse bleb; MMC near the limbus gives thin, avascular, leaky blebs. Dose depends on the risk of scarring.'},
   {s:'Partial-thickness scleral flap',q:'How do you make the scleral flap?',o:['About half thickness, roughly 3 × 3 to 4 × 3 mm, dissected forward into clear cornea','Full thickness','Very thin, a few cells deep','A flap behind the ciliary body'],a:0,e:'The flap resists outflow; its thickness and sutures control the pressure after surgery.'},
   {s:'Sclerostomy under the flap',q:'Where do you make the sclerostomy?',o:['Under the flap, just anterior to the scleral spur (with a punch or blade)','At the edge of the flap, outside it','Behind the scleral spur over the ciliary body','In the cornea away from the flap'],a:0,e:'An anterior sclerostomy avoids the ciliary body (bleeding) and is covered by the flap.'},
   {s:'Peripheral iridectomy',q:'Next?',o:['A peripheral iridectomy opposite the sclerostomy','No iridectomy is ever needed','A large sector iridectomy','Laser the iris after surgery instead, always'],a:0,e:'The iridectomy prevents the iris plugging the sclerostomy and relieves pupil block. Some surgeons omit it in deep phakic chambers or pseudophakia.'},
   {s:'Releasable sutures; titrate flow',q:'How do you close the scleral flap?',o:['10-0 nylon sutures (including releasable ones), tied to give slow flow when you fill the chamber through the side port','Leave the flap open','Glue it shut','Tie it tightly so no fluid flows'],a:0,e:'Titrating the flow on the table prevents a flat chamber (too loose) or failure (too tight). Releasable sutures let you raise flow in clinic later.'},
   {s:'Watertight conjunctival closure',q:'Final step?',o:['Close the conjunctiva watertight at the limbus and check for leaks with fluorescein','Leave the conjunctiva open','Cover with a bandage lens only','Glue the cornea'],a:0,e:'A leak means a flat bleb, low pressure and a risk of infection.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings of the superior limbus, surgeon’s view; not to scale.'})};

 /* ---------- Intravitreal injection: site and technique ---------- */
 M.ivi=function(root){css();
  var CASES=[{t:'Pseudophakic right eye',eye:'R',phakic:0,h:'Age 72, wet AMD, right eye, previous cataract surgery.'},{t:'Phakic left eye',eye:'L',phakic:1,h:'Age 56, diabetic macular oedema, left eye, own lens.'},{t:'Pseudophakic left eye',eye:'L',phakic:0,h:'Age 81, retinal vein occlusion, left eye, previous cataract surgery.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,440);
  left.appendChild(el('p',{'class':'ss-meta'},'You are facing the patient. Click where the needle should enter. Scale: the cornea is 11.5 mm across; rings mark 3.5 and 4.0 mm behind the limbus.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S,K=18,cx=240,cy=220,LR=5.75;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],pt:null,fb:'',cls:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel();draw()}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div><p style="font-size:14.5px">Click the injection site on the eye. Think about the distance from the limbus for '+(c.phakic?'a phakic':'a pseudophakic')+' eye, and which quadrant is safest and easiest.</p>';
   if(S.fb)pan.appendChild(el('div',{'class':'ss-fb '+S.cls},S.fb))}
  function clock(ax,ay){var a=Math.atan2(ax,-ay)*180/Math.PI;if(a<0)a+=360;var h=Math.round(a/30)%12;return h===0?12:h}
  function quad(ax,ay){var temporal=S.c.eye==='R'?ax<0:ax>0;return (ay<0?'supero':'infero')+(temporal?'temporal':'nasal')}
  function judge(p){var dx=(p.x-cx)/K,dy=(p.y-cy)/K;var r=Math.sqrt(dx*dx+dy*dy)-LR;var h=clock(dx,dy);var q=quad(dx,dy);var c=S.c;
   var lo=c.phakic?3.75:3.5,hi=c.phakic?4.25:4.0;var dOk=r>=lo-0.05&&r<=hi+0.05;
   var horiz=Math.abs(Math.atan2(dy,Math.abs(dx))*180/Math.PI)<20;var t=[];var cls='ok';
   t.push('Entry <b>'+r.toFixed(1)+' mm</b> behind the limbus at about <b>'+h+' o’clock</b> ('+q+' quadrant).');
   if(r<0){cls='no';t.push('That is on the cornea.')}
   else if(r<lo-0.05){cls='no';t.push(r<3?'Too anterior: through the ciliary body (pars plicata) it can bleed'+(c.phakic?' and the needle can hit the lens.':'.'):'A little too anterior'+(c.phakic?': in a phakic eye use 4.0 mm to keep clear of the lens.':'.'))}
   else if(r>hi+0.05){cls=r>5?'no':'warn';t.push(r>5?'Too posterior: beyond the pars plana you risk a retinal break.':'A little further back than needed. '+(c.phakic?'Use 4.0 mm in phakic eyes.':'3.5 to 4.0 mm is enough in a pseudophakic eye.'))}
   else t.push('Good distance: '+(c.phakic?'4.0 mm in a phakic eye clears the lens.':'3.5 to 4.0 mm is right for a pseudophakic eye.'));
   if(r>=0){if(horiz){if(cls==='ok')cls='warn';t.push('Avoid the 3 and 9 o’clock meridians: the long posterior ciliary arteries and nerves run there.')}
    else if(q==='inferotemporal')t.push('Inferotemporal is the usual choice: easy access, away from the lid, and any vitreous reflux or bubble stays out of the visual axis.');
    else if(q==='superotemporal')t.push('Superotemporal is acceptable; most injectors prefer inferotemporal.');
    else{if(cls==='ok')cls='warn';t.push('Nasal quadrants are harder to reach past the nose; temporal is preferred.')}}
   t.push('Then aim the 30 or 32 gauge needle at the centre of the globe, inject slowly, withdraw and press with a sterile cotton bud.');
   S.fb=t.join(' ');S.cls=cls;S.pt=p;panel();draw()}
  function draw(){var x=cv.x;x.clearRect(0,0,480,440);x.fillStyle='#0c0f14';x.fillRect(0,0,480,440);
   // lids (opened with a speculum)
   x.fillStyle='#d8a98a';x.beginPath();x.ellipse(cx,cy,232,178,0,0,2*Math.PI);x.fill();
   x.fillStyle='#f2eee8';x.beginPath();x.ellipse(cx,cy,220,165,0,0,2*Math.PI);x.fill();
   // rings at 3.5 and 4.0 mm
   x.setLineDash([4,5]);x.strokeStyle='rgba(30,100,200,.55)';x.lineWidth=1.3;[3.5,4.0].forEach(function(d){x.beginPath();x.arc(cx,cy,(LR+d)*K,0,2*Math.PI);x.stroke()});x.setLineDash([]);
   // iris and cornea
   x.fillStyle='#6b4a2e';x.beginPath();x.arc(cx,cy,LR*K,0,2*Math.PI);x.fill();x.fillStyle='#111';x.beginPath();x.arc(cx,cy,2*K,0,2*Math.PI);x.fill();
   x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.beginPath();x.arc(cx,cy,LR*K,0,2*Math.PI);x.stroke();
   // labels
   x.fillStyle='#e8edf3';x.font='13px sans-serif';x.textAlign='center';[['12',cx,22],['6',cx,432],['3',466,cy+4],['9',14,cy+4]].forEach(function(l){x.fillStyle='rgba(12,15,20,.8)';x.beginPath();x.arc(l[1],l[2]-4,11,0,2*Math.PI);x.fill();x.fillStyle='#e8edf3';x.fillText(l[0],l[1],l[2])});
   var tl=S.c.eye==='R'?'temporal':'nasal',tr=S.c.eye==='R'?'nasal':'temporal';x.fillStyle='#c9d4e0';x.fillText(tl,60,40);x.fillText(tr,420,40);
   x.fillStyle='#3a4656';x.font='bold 14px sans-serif';x.fillText((S.c.eye==='R'?'Right':'Left')+' eye',cx,cy+LR*K+30);x.font='13px sans-serif';x.textAlign='left';
   if(S.pt){x.fillStyle=S.cls==='ok'?'#2E7D32':S.cls==='warn'?'#F9A825':'#C62828';x.beginPath();x.arc(S.pt.x,S.pt.y,7,0,2*Math.PI);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke()}
   x.fillStyle='rgba(255,255,255,.85)';x.fillRect(16,420,K*2,3);x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('2 mm',16,414)}
  cv.c.addEventListener('click',function(e){judge(ptr(cv,e))});
  reset(0);
  var Q=[{q:'Which single step most reduces the risk of endophthalmitis after an intravitreal injection?',o:['Povidone-iodine 5% on the conjunctiva and lid margins, allowed time to act','Topical antibiotics for a week afterwards','Sterile gloves','Dilating the pupil'],a:0,e:'Povidone-iodine is the most important step. Topical antibiotics before or after do not reduce endophthalmitis and promote resistance.'},
   {q:'Why should the injector and the patient wear masks or not talk?',o:['Streptococcal endophthalmitis after injections is linked to oral flora','Masks keep the room cool','They reduce lid squeezing','There is no reason'],a:0,e:'Droplets from the mouth carry streptococci, which cause the most severe infections.'},
   {q:'After the injection the patient cannot see hand movements. What do you check first?',o:['Perfusion of the optic disc (central retinal artery) and the eye pressure','Nothing: vision returns in a week','Refraction','Colour vision'],a:0,e:'A sudden pressure rise can stop retinal perfusion. Check the disc and pressure; paracentesis may be needed.'},
   {q:'A patient on warfarin needs an injection. What do you do?',o:['Continue the warfarin and inject','Stop warfarin for 5 days','Switch to heparin','Refuse to inject'],a:0,e:'Antiplatelets and anticoagulants are continued; the bleeding risk from an injection is minimal.'}];
  var qd=el('div',{style:'margin-top:14px'});wrap.appendChild(qd);quiz(qd,Q,'Asepsis and aftercare')};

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

 /* ---------- Retina: RD repair choice, vitrectomy steps, macular hole ---------- */
 function rdFig(o){o=o||{};var W=480,H=400,cx=240,cy=200,R=180;// right eye, as drawn on a retinal chart (12 at top)
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Retinal drawing"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#c8673a"/><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#e8edf3" stroke-dasharray="4 5" opacity=".5"/>';
  for(var h=1;h<=12;h++){var a=(h*30-90)*Math.PI/180;s+='<text x="'+(cx+Math.cos(a)*(R+12)-5)+'" y="'+(cy+Math.sin(a)*(R+12)+4)+'" fill="#c9d4e0" font-size="11">'+h+'</text>'}
  if(o.det&&o.det[0]%12===o.det[1]%12){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="rgba(170,190,210,.75)"/>';o=Object.assign({},o,{det:null})}
  if(o.det){var a0=(o.det[0]*30-90)*Math.PI/180,a1=(o.det[1]*30-90)*Math.PI/180,r0=o.mac?0:(o.det[2]||70);var span=((o.det[1]-o.det[0]+12)%12)*Math.PI/6,am=a0+span/2;
   var pt=function(a,r){return (cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)};var rm=(r0+R)/2,bw=0.09;
   s+='<path d="M'+pt(a0,r0)+' Q'+pt(a0-bw,rm)+' '+pt(a0,R)+' A'+R+' '+R+' 0 '+(span>Math.PI?1:0)+' 1 '+pt(a1,R)+' Q'+pt(a1+bw,rm)+' '+pt(a1,r0)+(r0>0?' Q'+pt(am,r0*0.55)+' '+pt(a0,r0):'')+' Z" fill="rgba(170,190,210,.75)" stroke="#e8edf3" stroke-width="1"/>';
   if(r0>0)for(var f2=0;f2<3;f2++){var af=a0+span*(0.25+f2*0.25);s+='<path d="M'+pt(af-0.05,r0*0.9+12)+' Q'+pt(af,(r0+R)/2)+' '+pt(af+0.04,R-6)+'" stroke="rgba(255,255,255,.45)" stroke-width="1.2" fill="none"/>'}}
  s+='<circle cx="'+(cx+48)+'" cy="'+cy+'" r="16" fill="#f3c99a"/><circle cx="'+(cx-30)+'" cy="'+cy+'" r="6" fill="'+(o.mac?'rgba(170,190,210,1)':'#7a2410')+'"/>';
  (o.br||[]).forEach(function(b){var a=(b[0]*30-90)*Math.PI/180,r=b[1]||150;var X=cx+Math.cos(a)*r,Y=cy+Math.sin(a)*r;if(b[2]==='giant'){s+='<path d="M'+(cx+Math.cos(a-0.5)*165)+' '+(cy+Math.sin(a-0.5)*165)+' A165 165 0 0 1 '+(cx+Math.cos(a+0.6)*165)+' '+(cy+Math.sin(a+0.6)*165)+'" stroke="#d01e1e" stroke-width="6" fill="none"/>'}
   else s+='<path d="M'+(X-7)+' '+(Y-3)+' q7 -10 14 0 q-7 12 -14 0z" fill="#d01e1e" stroke="#fff" stroke-width=".8"/>'});
  if(o.pvr)for(var k=0;k<5;k++){var a2=(k*0.6+2.3),r2=120;s+='<path d="M'+(cx+Math.cos(a2)*r2-8)+' '+(cy+Math.sin(a2)*r2)+' l16 0 M'+(cx+Math.cos(a2)*r2)+' '+(cy+Math.sin(a2)*r2-8)+' l0 16" stroke="#fff" stroke-width="2"/>'}
  if(o.buckle)s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R-26)+'" fill="none" stroke="#9fd3ff" stroke-width="12" opacity=".55"/>';
  if(o.label)s+='<text x="14" y="'+(H-12)+'" fill="#e8edf3" font-size="13">'+o.label+'</text>';
  s+='<text x="'+(W-12)+'" y="'+(H-30)+'" text-anchor="end" fill="#c9d4e0" font-size="12">Retinal chart, right eye</text><text x="'+(W-12)+'" y="'+(H-14)+'" text-anchor="end" fill="#c9d4e0" font-size="12">grey = detached; red = breaks</text>';return s+'</svg>'}
 function ppvFig(o){o=o||{};var W=480,H=380,cx=240,cy=200,R=150;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Section through the eye during vitrectomy"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/><defs><clipPath id="gl'+(o.k||0)+'"><circle cx="'+cx+'" cy="'+cy+'" r="'+(R-8)+'"/></clipPath></defs>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#e9e4dc"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(R-8)+'" fill="'+(o.vit===0?'#1a2433':'rgba(200,215,230,.35)')+'"/>';
  s+='<g clip-path="url(#gl'+(o.k||0)+')">';
  if(o.vit!==0&&o.core)s+='<circle cx="'+cx+'" cy="'+cy+'" r="80" fill="#1a2433"/>';
  if(o.fill)s+=o.fill>=1?'<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="'+(o.oil?'rgba(255,214,120,.55)':'rgba(255,255,255,.55)')+'"/>':(function(){var ym=cy+R-2*R*o.fill*0.9;return '<rect x="0" y="'+ym+'" width="'+W+'" height="'+(H-ym)+'" fill="rgba(255,255,255,.55)"/><line x1="0" y1="'+ym+'" x2="'+W+'" y2="'+ym+'" stroke="#fff" stroke-width="1.5"/>'})();
  var rr=R-11,ra=15*Math.PI/180,rb=165*Math.PI/180;s+='</g><path d="M'+(cx+rr*Math.cos(ra))+' '+(cy+rr*Math.sin(ra))+' A'+rr+' '+rr+' 0 0 1 '+(cx+rr*Math.cos(rb))+' '+(cy+rr*Math.sin(rb))+'" stroke="#c8673a" stroke-width="5" fill="none"/>';
  if(o.down)s+='<g stroke="#ffcf5a" fill="#ffcf5a"><line x1="440" y1="150" x2="440" y2="280" stroke-width="2.5"/><path d="M432 272 L440 290 L448 272 Z"/></g><text x="466" y="126" text-anchor="end" fill="#ffcf5a" font-size="12">up, when</text><text x="466" y="140" text-anchor="end" fill="#ffcf5a" font-size="12">face down</text><text x="466" y="310" text-anchor="end" fill="#ffcf5a" font-size="12">bubble on</text><text x="466" y="324" text-anchor="end" fill="#ffcf5a" font-size="12">the macula</text>';
  if(o.mh)s+='<rect x="'+(cx-6)+'" y="'+(cy+R-16)+'" width="12" height="10" fill="#0c0f14"/>';
  if(o.peel)s+='<path d="M'+(cx-40)+' '+(cy+R-18)+' Q'+cx+' '+(cy+R-28)+' '+(cx+40)+' '+(cy+R-18)+'" stroke="#2f6bff" stroke-width="3" fill="none"/>';
  if(o.laser)for(var k=0;k<9;k++){var a=Math.PI*0.2+k*0.08;s+='<circle cx="'+(cx-Math.cos(a)*(R-14))+'" cy="'+(cy-Math.sin(a)*(R-14)+60)+'" r="4" fill="#fff"/>'}
  s+='<ellipse cx="'+cx+'" cy="'+(cy-R+18)+'" rx="44" ry="14" fill="'+(o.iol?'rgba(190,225,255,.8)':'rgba(230,210,160,.85)')+'"/>';
  var PA=[-135,-45,-150];function pp(a,r){a=a*Math.PI/180;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]}
  if(o.ports){PA.forEach(function(a){var q=pp(a,R);s+='<rect x="'+(q[0]-6)+'" y="'+(q[1]-6)+'" width="12" height="12" fill="#5a6a7a"/>'})}
  if(o.tools){var a1=pp(-135,R+70),b1=pp(-135,R),a2=pp(-45,R+70),b2=pp(-45,R);s+='<line x1="'+a1[0]+'" y1="'+a1[1]+'" x2="'+(cx-10)+'" y2="'+(cy+40)+'" stroke="#cfd8e3" stroke-width="5"/><line x1="'+a2[0]+'" y1="'+a2[1]+'" x2="'+(cx+20)+'" y2="'+(cy+20)+'" stroke="#ffe9a0" stroke-width="5"/>'}
  if(o.tri)for(var k2=0;k2<16;k2++)s+='<circle cx="'+(cx-60+(k2*37)%120)+'" cy="'+(cy-40+(k2*53)%110)+'" r="2" fill="#fff"/>';
  if(o.label)s+='<text x="14" y="'+(H-12)+'" fill="#e8edf3" font-size="13">'+o.label+'</text>';
  s+='<text x="14" y="22" fill="#c9d4e0" font-size="12">Section through the eye (front at the top)</text>';return s+'</svg>'}
 M.rd=function(root){css();
  var C=[
   {t:'Superior single break, phakic',h:'Age 52, phakic, flashes and floaters for 5 days; superior bullous detachment from 11 to 1 o’clock with one horseshoe tear at 12 o’clock; macula on; no PVR.',f:[rdFig({det:[10.5,1.5,90],br:[[12]]}),rdFig({det:[10.5,1.5,90],br:[[12]],label:'Urgent: macula threatened'}),rdFig({det:[10.5,1.5,90],br:[[12]],label:'Pneumatic retinopexy is an option'}),rdFig({br:[[12]],label:'Attached'})],
    steps:[{s:'Macula on: urgent',q:'How urgent is surgery?',o:['Urgent (within about 24 hours): a superior bullous detachment threatens the macula','Routine, within 6 weeks','No treatment needed','Only if vision falls below 6/60'],a:0,e:'Macula-on detachments, especially superior bullous ones, should be repaired urgently to keep the macula attached.'},
     {s:'Choose the repair',q:'Which repair suits this eye?',o:['Pneumatic retinopexy (gas plus cryotherapy or laser) or vitrectomy; a buckle is also reasonable','Observation','Laser barrage alone through the detached retina','Silicone oil vitrectomy is mandatory'],a:0,e:'A single superior break within one clock hour, in the upper two-thirds, without PVR, in a cooperative patient fits pneumatic retinopexy. Vitrectomy or a buckle are alternatives depending on local practice.'},
     {s:'Positioning',q:'After pneumatic retinopexy for a 12 o’clock break, how should the patient position?',o:['So the bubble sits against the break: head positioned with the break uppermost (here upright, slightly tilted as instructed)','Lying flat on the back','Face down always','No positioning needed'],a:0,e:'The gas bubble floats up; positioning puts it against the break until the retinopexy seals it. Avoid flying and nitrous oxide anaesthesia while gas remains.'}]},
   {t:'Young myope, inferior detachment',h:'Age 22, high myope, phakic, no posterior vitreous detachment; slowly spreading inferior detachment with atrophic round holes at 5 and 6 o’clock and demarcation lines.',f:[rdFig({det:[4,8,100],br:[[5,165],[6,165]]}),rdFig({det:[4,8,100],br:[[5,165],[6,165]],buckle:1,label:'Scleral buckle'}),rdFig({br:[[5,165],[6,165]],buckle:1,label:'Attached'})],
    steps:[{s:'Scleral buckle',q:'Which repair suits this eye best?',o:['Scleral buckle (segmental or encircling) with cryotherapy','Pneumatic retinopexy','Vitrectomy with heavy liquid','Laser only'],a:0,e:'Young phakic eyes without a posterior vitreous detachment and with atrophic holes are classic buckle cases: vitrectomy would need a PVD to be induced and causes cataract; pneumatic retinopexy does not work for inferior breaks.',w:{1:'Gas floats up, so it cannot tamponade inferior breaks with normal positioning.'}},
     {s:'Drain only if needed',q:'Subretinal fluid is shallow. Must you drain it?',o:['Not necessarily: a non-drainage buckle often works when fluid is shallow','Always drain','Inject silicone oil','Perform a retinotomy'],a:0,e:'Many buckles are done without drainage; the pigment epithelium pumps the fluid out once the hole is closed.'}]},
   {t:'Pseudophakic detachment with PVR',h:'Age 68, pseudophakic, 3 weeks of a curtain; total detachment with several breaks and fixed folds (PVR grade C) inferiorly.',f:[rdFig({det:[0,12,0],mac:1,br:[[2],[8],[10]],pvr:1}),ppvFig({k:1,ports:1,tools:1,iol:1,label:'Vitrectomy'}),ppvFig({k:1,iol:1,fill:1,oil:1,vit:0,label:'Silicone oil tamponade'})],
    steps:[{s:'Vitrectomy',q:'Which repair?',o:['Pars plana vitrectomy (often with a buckle), membrane peeling, endolaser and tamponade','Pneumatic retinopexy','Scleral buckle alone','Observation'],a:0,e:'PVR, multiple breaks and pseudophakia favour vitrectomy so membranes can be removed and the retina flattened.'},
     {s:'Long-acting tamponade',q:'Which tamponade suits established PVR?',o:['Silicone oil (or a long-acting gas such as C3F8)','Air only','Balanced salt solution','SF6 always'],a:0,e:'Silicone oil gives long-term support and allows early vision and flying; it needs a second operation to remove. C3F8 is the long-acting gas alternative (Silicone Study).'}]},
   {t:'Giant retinal tear',h:'Age 35, Stickler syndrome; a tear running more than 3 clock hours from 1 to 5 o’clock; retina folded over.',f:[rdFig({det:[12,6,60],br:[[2.5,0,'giant']]}),ppvFig({k:2,ports:1,tools:1,label:'Vitrectomy and heavy liquid'}),ppvFig({k:2,fill:1,oil:1,vit:0,label:'Oil or long-acting gas'})],
    steps:[{s:'Vitrectomy with heavy liquid',q:'What is the usual repair?',o:['Vitrectomy, perfluorocarbon heavy liquid to unroll and flatten the retina, laser, then oil or long-acting gas','Pneumatic retinopexy','Buckle alone','Laser demarcation'],a:0,e:'Heavy liquid unfolds the giant tear from behind; it is exchanged for oil or gas at the end.'},
     {s:'Protect the other eye',q:'What about the fellow eye in Stickler syndrome?',o:['Examine it carefully and consider prophylactic treatment (for example 360° laser or cryotherapy) as per specialist advice','Nothing','Prophylactic vitrectomy always','Patch it'],a:0,e:'Stickler syndrome carries a high risk of detachment in both eyes; prophylaxis is often offered.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings. Retinal charts are drawn as for a right eye.'})};
 M.ppv=function(root){css();
  var C=[{t:'Vitrectomy for a rhegmatogenous detachment',h:'Age 61, pseudophakic, macula-off detachment with a superotemporal horseshoe tear; no PVR.',
   f:[ppvFig({iol:1}),ppvFig({iol:1,ports:1,label:'Three 23 or 25 gauge ports'}),ppvFig({iol:1,ports:1,label:'Infusion checked inside the eye'}),ppvFig({iol:1,ports:1,tools:1,core:1,label:'Core vitrectomy'}),ppvFig({iol:1,ports:1,tools:1,core:1,tri:1,label:'Triamcinolone shows the hyaloid'}),ppvFig({iol:1,ports:1,tools:1,core:1,label:'Peripheral shave with indentation'}),ppvFig({iol:1,ports:1,tools:1,vit:0,fill:1,label:'Fluid–air exchange'}),ppvFig({iol:1,ports:1,vit:0,fill:1,laser:1,label:'Endolaser around the break'}),ppvFig({iol:1,vit:0,fill:1,label:'Gas tamponade; position as advised'})],
   steps:[
   {s:'Ports 3.5–4 mm behind the limbus',q:'Where do the sclerotomy ports go in a pseudophakic eye?',o:['3.5 mm behind the limbus (4 mm in phakic eyes), through the pars plana','1 mm behind the limbus','8 mm behind the limbus','Through the cornea'],a:0,e:'The pars plana is safe: anterior entry risks the ciliary body and lens, posterior entry the retina.'},
   {s:'Check the infusion tip inside',q:'Before turning on the infusion, you must:',o:['See the infusion cannula tip inside the vitreous cavity (not under the choroid or retina)','Just turn it on','Fill the eye with air first','Remove the IOL'],a:0,e:'Infusing into the suprachoroidal or subretinal space causes a choroidal or retinal detachment. Look before you open it.'},
   {s:'Core vitrectomy',q:'Next?',o:['Core vitrectomy with a high cut rate','Peel the internal limiting membrane','Laser the break','Inject oil'],a:0,e:'Removing the central gel first gives room and a view.'},
   {s:'Induce or confirm a PVD (triamcinolone)',q:'How do you make sure the posterior hyaloid is separated?',o:['Stain with triamcinolone and lift the hyaloid with suction if it is attached','Assume it is detached','Peel with forceps from the macula only','Skip this step'],a:0,e:'Residual hyaloid causes later traction and PVR; triamcinolone makes it visible.'},
   {s:'Shave the base with indentation',q:'How do you deal with the vitreous base and the tear flap?',o:['Shave the periphery with scleral indentation and relieve traction on the flap','Leave the periphery','Cut the retina at the ora','Pull the flap with forceps'],a:0,e:'Traction at the base and on the flap must be relieved or the retina will redetach.'},
   {s:'Flatten: fluid–air exchange',q:'How do you flatten the retina?',o:['Fluid–air exchange, draining subretinal fluid through the break (or with heavy liquid first)','Inject oil straight away','Laser first, then flatten','Leave subretinal fluid'],a:0,e:'Air pushes the retina back as fluid is drained through the break or a drainage retinotomy.'},
   {s:'Retinopexy around the break',q:'Next?',o:['Endolaser (or cryotherapy) 2 to 3 rows around the break and any other breaks','No retinopexy is needed','Laser the macula','Laser only in detached retina'],a:0,e:'Laser on attached retina seals the break as the scar forms.'},
   {s:'Tamponade and positioning',q:'Which tamponade, and what advice?',o:['A gas such as SF6 or C3F8 (or oil), with positioning, and no flying or nitrous oxide while gas remains','Balanced salt solution only','Air and lie flat on the back','Oil always, and fly the next day'],a:0,e:'Expanding gases are dangerous at altitude and with nitrous oxide anaesthesia: a gas warning wristband is standard.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings; not to scale.'})};
 M.mh=function(root){css();
  var C=[{t:'Full-thickness macular hole',h:'Age 66, 3 months of central distortion; OCT shows a 380 µm full-thickness macular hole with vitreomacular traction released.',
   f:[ppvFig({mh:1,label:'Full-thickness macular hole'}),ppvFig({mh:1,ports:1,tools:1,core:1,label:'Vitrectomy and PVD'}),ppvFig({mh:1,ports:1,tools:1,core:1,peel:1,label:'ILM stained and peeled'}),ppvFig({ports:1,tools:1,vit:0,fill:1,label:'Fluid–gas exchange'}),ppvFig({vit:0,fill:0.8,down:1,label:'Gas; posture as advised'})],
   steps:[
   {s:'Vitrectomy and PVD',q:'First?',o:['Vitrectomy with induction of a posterior vitreous detachment if not already present','Laser the hole','Inject anti-VEGF','Observe for a year'],a:0,e:'Relieving traction is the first step.'},
   {s:'Stain and peel the ILM',q:'What improves closure rates?',o:['Staining (for example brilliant blue) and peeling the internal limiting membrane around the hole','Laser around the hole','No peel','Peel only the outer retina'],a:0,e:'ILM peeling improves anatomical closure; inverted ILM flaps can help large or chronic holes.'},
   {s:'Fluid–gas exchange',q:'Tamponade?',o:['Fluid–air then gas (SF6 or C2F6), or air in some cases','Silicone oil for every hole','Balanced salt solution only','No tamponade'],a:0,e:'Gas holds the edges together while they close; the choice depends on hole size and surgeon preference.'},
   {s:'Positioning and gas warnings',q:'After surgery?',o:['Positioning as advised (often face down for a few days), and no flying or nitrous oxide while gas remains','Strict bed rest for a month','Fly home the same day','Remove the gas next day'],a:0,e:'Positioning regimes vary between surgeons; the gas warnings do not.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings; not to scale.'})};

 /* ---------- Retinal laser: PRP, sectoral PRP, PRP fill-in, barrage, demarcation, focal macular laser ---------- */
 M.prp=function(root){css();
  var CASES=[
   {t:'PRP for proliferative diabetic retinopathy',k:'prp',ideal:260,h:'Age 52, new vessels on the disc; first session of panretinal photocoagulation (right eye, light fundus).'},
   {t:'PRP in a darkly pigmented fundus',k:'prp',ideal:170,dark:1,h:'Age 47, severe NPDR progressing to PDR; darkly pigmented fundus absorbs more energy.'},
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
  var F0={x:0,y:0},DISC={x:4.5,y:0},TEAR={x:0,y:0,r:0.9},DET={x:0,y:-2.2,rx:2.6,ry:2.3},HOLE={x:0.4,y:-3.0,r:0.28},ORA=-4.5,EXU={x:-2.0,y:0.1,r:1.48};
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
    else if(c.k==='sector'){var oT=cnt(function(b){return b.outT}),inT=cnt(function(b){return !b.outT&&!b.mac&&!b.disc});rows.push(['In the ischaemic superotemporal sector',inT]);rows.push(['Outside the sector (below the raphe or nasal to the disc)',mid(oT)]);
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
   x.save();x.beginPath();x.arc(240,240,228,0,2*Math.PI);x.clip();var gr=x.createRadialGradient(FX,FY,10,240,240,260);gr.addColorStop(0,c.dark?'#9a3a1a':'#e0783e');gr.addColorStop(1,c.dark?'#5a1f0c':'#a64320');x.fillStyle=gr;x.fillRect(0,0,480,480);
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
    x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('ora serrata (anterior) ↑',150,30);x.fillText('posterior ↓',212,452)}
   else if(k==='dem'){var oy=FY+ORA*S;x.fillStyle='rgba(60,25,12,.75)';x.beginPath();x.moveTo(0,0);x.lineTo(480,0);x.lineTo(480,oy);for(var xx=480;xx>=0;xx-=12)x.lineTo(xx,oy+((xx/12)%2?5:-3));x.closePath();x.fill();
    x.save();x.beginPath();x.rect(0,oy+2,480,480);x.clip();var dc=P(DET);x.fillStyle='rgba(205,210,220,.38)';x.beginPath();x.ellipse(dc[0],dc[1],DET.rx*S,DET.ry*S,0,0,2*Math.PI);x.fill();x.strokeStyle='rgba(235,240,248,.55)';x.lineWidth=1.2;x.stroke();
    x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=1;[-1.2,0,1.2].forEach(function(f){x.beginPath();x.moveTo(dc[0]+f*S,dc[1]-1.2*S);x.quadraticCurveTo(dc[0]+f*S+10,dc[1],dc[0]+f*S,dc[1]+1.6*S);x.stroke()});x.restore();
    var hp=P(HOLE);x.fillStyle='#b0200f';x.beginPath();x.arc(hp[0],hp[1],HOLE.r*S,0,2*Math.PI);x.fill();x.strokeStyle='rgba(255,240,230,.8)';x.lineWidth=1.5;x.stroke();
    x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('ora serrata (anterior) ↑',150,oy-10);x.fillText('posterior ↓',212,452)}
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
 /* ---------- Anterior segment lasers: YAG capsulotomy, laser PI, SLT ---------- */
 M.alaser=function(root){css();
  var PCO=null;
  var CASES=[{t:'Nd:YAG posterior capsulotomy',k:'yag',h:'Age 70, 3 years after cataract surgery; vision 6/18 from posterior capsule opacification; acrylic IOL in the bag; pupil dilated.'},
   {t:'Laser peripheral iridotomy (light iris)',k:'lpi',thick:2,h:'Age 61, primary angle closure suspect, blue-grey iris; pilocarpine 2% instilled.'},
   {t:'Laser peripheral iridotomy (thick brown iris)',k:'lpi',thick:6,h:'Age 58, Indian patient with a thick brown iris; narrow angles with appositional closure.'},
   {t:'Selective laser trabeculoplasty (SLT)',k:'slt',thr:0.9,h:'Age 63, primary open-angle glaucoma; moderately pigmented meshwork; 180° planned.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,480);var cap=el('p',{'class':'ss-meta'});left.appendChild(cap);
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st,S=36,cx=240,cy=240;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=CASES[i];st={i:i,c:c,E:c.k==='yag'?1.5:c.k==='lpi'?3:0.6,focus:'post',shots:[],open:{},pits:0,site:null,depth:0,patent:false,bleed:false,argon:false,spots:[],bub:false,titr:[],res:''};
   [].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});
   cap.textContent=c.k==='yag'?'Retroillumination through a dilated pupil: grey = opacified capsule; the circle is the 6 mm IOL optic. Click to fire: each shot splits the taut capsule into a linear tear; aim the next shot at the end of the tear to extend it (a cross gives a cruciate opening).':c.k==='lpi'?'Iris through an iridotomy lens; 12 o’clock at the top. Click to choose the site, then fire.':'Gonioscopy lens view of the meshwork as a ring; click along the ring to place spots.';panel();draw()}
  function panel(){var c=st.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Energy'));var mx=c.k==='slt'?1.6:c.k==='lpi'?8:4,mn=c.k==='slt'?0.3:0.5,step=0.1;var i=el('input',{type:'range',min:mn,max:mx,step:step,value:st.E,'aria-label':'Energy'});var v=el('span',{'class':'ss-val'},st.E.toFixed(1)+' mJ');i.oninput=function(){st.E=+i.value;v.textContent=st.E.toFixed(1)+' mJ'};r.appendChild(i);r.appendChild(v);pan.appendChild(r);
   if(c.k==='yag'){var r2=el('div',{'class':'ss-row'});r2.appendChild(el('label',null,'Focus'));[['ant','On the IOL'],['cap','On the capsule'],['post','Just behind the capsule']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st.focus===o[0]?'true':'false'},o[1]);b.onclick=function(){st.focus=o[0];panel()};r2.appendChild(b)});pan.appendChild(r2)}
   if(c.k==='lpi'&&c.thick>4){var ar=el('button',{'class':'ss-b',type:'button','aria-pressed':st.argon?'true':'false'},'Pre-treat with argon (thins the iris)');ar.onclick=function(){if(st.depth>0){st.res='<div class="ss-fb warn">Argon pre-treatment is done before the YAG shots.</div>';panel();return}st.argon=!st.argon;panel()};pan.appendChild(ar)}
   var r3=el('div',{'class':'ss-row'});var ck=el('button',{'class':'ss-b pri',type:'button'},'Assess');ck.onclick=assess;r3.appendChild(ck);var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=function(){reset(st.i)};r3.appendChild(rs);pan.appendChild(r3);
   var info=c.k==='yag'?'Shots: <b>'+st.shots.length+'</b> · total energy <b>'+st.shots.reduce(function(a,s){return a+s.E},0).toFixed(1)+' mJ</b> · IOL pits <b>'+st.pits+'</b>':c.k==='lpi'?(st.site?'Site chosen. Shots: <b>'+st.shots.length+'</b>'+(st.patent?' · <b>patent</b>':''):'Click the iris to choose the site.'):'Spots: <b>'+st.spots.length+'</b>'+(st.bub?' · bubbles at this energy':'');
   pan.appendChild(el('p',{style:'font-size:14px'},info));if(st.res)pan.appendChild(el('div',null,st.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:6px'},c.k==='yag'?'Start low (about 1 to 1.5 mJ), focus just behind the capsule, and open a cruciate or circular opening of about 3.5 to 4 mm, starting away from the visual axis.':c.k==='lpi'?'Choose a crypt in the peripheral third of the iris, superiorly under the lid or temporally; avoid 12 o’clock where bubbles collect. Patency: you see the lens capsule through the hole, or a gush of pigment and aqueous.':'Titrate: raise energy until fine champagne bubbles appear, then reduce by 0.1 mJ. About 50 adjacent, non-overlapping spots per 180°.'))}
  function fire(p){var c=st.c;
   if(c.k==='yag'){var r=Math.sqrt(p.x*p.x+p.y*p.y);if(r>3.2)return;var pit=st.focus==='ant'||(st.focus==='cap'&&st.E>2.2)||st.E>3;if(pit)st.pits++;// a taut capsule splits into a linear rent: a shot next to the last one continues its line; an isolated shot splits radially
    var L=0.75+0.5*Math.sqrt(st.E),Wd=0.3+0.15*Math.sqrt(st.E),ang;var near=null,nd=1e9;st.shots.forEach(function(s){if(s.L){var dx=p.x-s.x,dy=p.y-s.y,u=dx*Math.cos(s.ang)+dy*Math.sin(s.ang),v=-dx*Math.sin(s.ang)+dy*Math.cos(s.ang);if(Math.abs(v)<0.45&&Math.abs(u)<s.L+1.2&&Math.abs(v)<nd){nd=Math.abs(v);near=s}}});
    var last=null;for(var li=st.shots.length-1;li>=0;li--)if(st.shots[li].L){last=st.shots[li];break}var ld=last?Math.sqrt((p.x-last.x)*(p.x-last.x)+(p.y-last.y)*(p.y-last.y)):99;
    if(near)ang=near.ang;else if(last&&ld<1.4&&ld>0.2)ang=Math.atan2(p.y-last.y,p.x-last.x);else if(r>0.4)ang=Math.atan2(p.y,p.x);else ang=Math.PI/2;
    var ca=Math.cos(ang),sa=Math.sin(ang);for(var gx=-3.2;gx<=3.2;gx+=0.1)for(var gy=-3.2;gy<=3.2;gy+=0.1){var dx=gx-p.x,dy=gy-p.y,u=dx*ca+dy*sa,v=-dx*sa+dy*ca;if((u*u)/(L*L)+(v*v)/(Wd*Wd)<=1&&gx*gx+gy*gy<=3.25*3.25)st.open[(Math.round(gx*10)/10).toFixed(1)+','+(Math.round(gy*10)/10).toFixed(1)]=1}
    st.shots.push({x:p.x,y:p.y,E:st.E,pit:pit,L:L,W:Wd,ang:ang})}
   else if(c.k==='lpi'){if(!st.site){var r2=Math.sqrt(p.x*p.x+p.y*p.y);if(r2<2.2||r2>5.6){st.res='<div class="ss-fb warn">Choose a site on the iris, not in the pupil or beyond the limbus.</div>';panel();return}st.site=p;st.res='';panel();draw();return}
    if(st.patent)return;var need=st.c.thick*(st.argon?0.5:1);st.depth+=st.E/3;st.shots.push({E:st.E});if(st.E>6||(st.c.thick>4&&!st.argon&&st.shots.length>4))st.bleed=true;if(st.depth>=need)st.patent=true}
   else{var a=Math.atan2(p.y,p.x);var r3=Math.sqrt(p.x*p.x+p.y*p.y);if(r3<4.2||r3>5.6)return;st.titr.push(st.E);st.bub=st.E>=c.thr;st.spots.push({a:a,E:st.E,bub:st.bub})}
   st.res='';panel();draw()}
  function assess(){var c=st.c,t,ok;
   if(c.k==='yag'){// capsule cut free from the periphery (a disc inside a ring of tears) drops back: count it as open
    var key=function(x,y){return x.toFixed(1)+','+y.toFixed(1)},seen={},q=[];for(var a0=0;a0<6.283;a0+=0.03){var ex=Math.round(Math.cos(a0)*3.2*10)/10,ey=Math.round(Math.sin(a0)*3.2*10)/10,k0=key(ex,ey);if(!st.open[k0]&&!seen[k0]){seen[k0]=1;q.push([ex,ey])}}
    while(q.length){var cc=q.pop();[[0.1,0],[-0.1,0],[0,0.1],[0,-0.1]].forEach(function(d){var nx=Math.round((cc[0]+d[0])*10)/10,ny=Math.round((cc[1]+d[1])*10)/10,k1=key(nx,ny);if(nx*nx+ny*ny<=3.2*3.2&&!seen[k1]&&!st.open[k1]){seen[k1]=1;q.push([nx,ny])}})}
    for(var ix=-32;ix<=32;ix++)for(var iy=-32;iy<=32;iy++){var fx=ix/10,fy=iy/10,k2=key(fx,fy);if(fx*fx+fy*fy<=3.2*3.2&&!seen[k2]&&!st.open[k2])st.open[k2]=2}
    var cl=0;for(var r=0.1;r<=3.2;r+=0.1){var all=true;for(var a=0;a<6.28&&all;a+=0.2){var gx=(Math.round(Math.cos(a)*r*10)/10).toFixed(1),gy=(Math.round(Math.sin(a)*r*10)/10).toFixed(1);if(!st.open[gx+','+gy])all=false}if(all)cl=r;else break}
    // a cruciate opening: its four flaps retract, so the clear zone is about as wide as the shortest arm allows
    var reach=function(a){var r=0;for(var rr=0.1;rr<=3.2;rr+=0.1){var gx=(Math.round(Math.cos(a)*rr*10)/10).toFixed(1),gy=(Math.round(Math.sin(a)*rr*10)/10).toFixed(1);if(st.open[gx+','+gy])r=rr;else break}return r};
    [0,Math.PI/4].forEach(function(a0){var m=Math.min(reach(a0),reach(a0+Math.PI/2),reach(a0+Math.PI),reach(a0+1.5*Math.PI));cl=Math.max(cl,m*0.85)});
    var dia=2*cl,tot=st.shots.reduce(function(s,x){return s+x.E},0);ok=dia>=3.5&&!st.pits;
    t='<table class="ss-t"><tr><td>Clear central opening</td><td>'+dia.toFixed(1)+' mm '+(dia>=3.5?'<span class="ss-good">enough</span>':'<span class="ss-mid">too small (aim 3.5 to 4 mm)</span>')+'</td></tr><tr><td>Shots / total energy</td><td>'+st.shots.length+' / '+tot.toFixed(1)+' mJ</td></tr><tr><td>IOL pits</td><td>'+(st.pits?'<span class="ss-bad">'+st.pits+'</span>':'<span class="ss-good">0</span>')+'</td></tr></table>';
    t+='<div class="ss-fb '+(ok?'ok':'warn')+'">'+(st.pits?'Pits come from focusing on the IOL or using too much energy: focus just behind the capsule and start low. ':'')+(dia<3.5?'Open more: a small opening still scatters light and can close down. ':'')+(dia>4.6?'Larger than needed: an opening near the optic edge adds energy and risk (IOL movement, vitreous prolapse) for no visual gain. ':'')+(ok?'Good capsulotomy. Check the pressure about an hour later; a pressure rise is the commonest early problem, and warn about floaters and retinal detachment symptoms.':'')+'</div>'}
   else if(c.k==='lpi'){if(!st.site){st.res='<div class="ss-fb warn">Choose the site first.</div>';panel();return}var r2=Math.sqrt(st.site.x*st.site.x+st.site.y*st.site.y),clock=(Math.round(((Math.atan2(st.site.x,-st.site.y)*180/Math.PI)+360)%360/30)%12)||12;
    var periph=r2>=4.0,top=clock===12,goodLoc=[10,11,1,2,3,9].indexOf(clock)>=0;ok=st.patent&&periph&&!top&&goodLoc&&!st.bleed;
    t='<table class="ss-t"><tr><td>Site</td><td>'+clock+' o’clock, '+(periph?'<span class="ss-good">peripheral</span>':'<span class="ss-mid">too central</span>')+'</td></tr><tr><td>Patent</td><td>'+(st.patent?'<span class="ss-good">Yes</span>':'<span class="ss-bad">Not yet</span>')+'</td></tr><tr><td>Shots</td><td>'+st.shots.length+'</td></tr><tr><td>Bleeding</td><td>'+(st.bleed?'<span class="ss-mid">Yes: press the contact lens to stop it</span>':'<span class="ss-good">No</span>')+'</td></tr></table>';
    t+='<div class="ss-fb '+(ok?'ok':'warn')+'">'+(top?'At 12 o’clock gas bubbles gather and hide the site. ':'')+(!periph?'A central iridotomy risks the lens and visual symptoms: use the peripheral third. ':'')+(!goodLoc&&!top?'Use a site covered by the lid (about 11 or 1 o’clock) or temporally (3 or 9 o’clock) to reduce glare. ':'')+(c.thick>4&&!st.argon?'Thick brown irides are easier and bleed less with argon pre-treatment. ':'')+(!st.patent?'Keep firing at the same spot until the lens capsule shows through. ':'')+(ok?'Good iridotomy. Check pressure 1 hour later, continue steroid drops for a few days and confirm the angle has opened on gonioscopy.':'')+'</div>'}
   else{var deg=0;if(st.spots.length){var as=st.spots.map(function(s){return (s.a*180/Math.PI+360)%360}).sort(function(a,b){return a-b});var gaps=as.map(function(a,i){return ((as[(i+1)%as.length]-a)+360)%360});deg=360-Math.max.apply(null,gaps)}
    var n=st.spots.length,bubAll=st.spots.filter(function(s){return s.bub}).length,ov=0;var asr=st.spots.map(function(s){return s.a}).sort();for(var k=1;k<asr.length;k++)if(Math.abs(asr[k]-asr[k-1])<0.025)ov++;
    var per180=deg?n*180/deg:0;var titr=st.titr.length&&Math.max.apply(null,st.titr)>=c.thr;ok=deg>=170&&per180>=40&&per180<=65&&bubAll<=n*0.3&&titr;
    t='<table class="ss-t"><tr><td>Arc treated</td><td>'+Math.round(deg)+'°</td></tr><tr><td>Spots per 180°</td><td>'+Math.round(per180)+' (aim about 50)</td></tr><tr><td>Spots with large bubbles</td><td>'+bubAll+'</td></tr><tr><td>Overlapping</td><td>'+ov+'</td></tr></table>';
    t+='<div class="ss-fb '+(ok?'ok':'warn')+'">'+(!titr?'You never found the bubble threshold: titrate up until fine bubbles appear, then reduce by 0.1 mJ. ':'')+(bubAll>n*0.3?'Most spots produced bubbles: reduce the energy just below the threshold. ':'')+(deg<170?'Treat the full 180° (or 360°). ':'')+(per180>65?'Spots are crowded: place them adjacent but not overlapping. ':'')+(ok?'Good SLT. Check pressure about an hour later; full effect takes 6 to 8 weeks.':'')+'</div>'}
   st.res=t;panel();draw()}
  function P(p){return [cx+p.x*S,cy+p.y*S]}
  function draw(){var x=cv.x,c=st.c;x.clearRect(0,0,480,480);x.fillStyle='#050505';x.fillRect(0,0,480,480);
   if(c.k==='yag'){x.fillStyle='#8a6240';x.beginPath();x.arc(cx,cy,230,0,2*Math.PI);x.fill();var gr=x.createRadialGradient(cx,cy,10,cx,cy,3.3*S);gr.addColorStop(0,'#f08a3c');gr.addColorStop(1,'#a8401c');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,3.4*S,0,2*Math.PI);x.fill();
    if(!PCO){PCO=document.createElement('canvas');PCO.width=480;PCO.height=480;var y=PCO.getContext('2d');var sd=11,R=function(){sd=(sd*9301+49297)%233280;return sd/233280};
     y.save();y.beginPath();y.arc(cx,cy,3.2*S,0,2*Math.PI);y.clip();var hz=y.createRadialGradient(cx,cy,0.5*S,cx,cy,3.2*S);hz.addColorStop(0,'rgba(196,196,188,.55)');hz.addColorStop(1,'rgba(214,212,204,.78)');y.fillStyle=hz;y.fillRect(0,0,480,480);
     for(var k=0;k<330;k++){var a=R()*6.283,r=Math.sqrt(R())*3.25*S,px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r,rr=2.5+R()*7;var pg=y.createRadialGradient(px-rr*.3,py-rr*.3,0.5,px,py,rr);pg.addColorStop(0,'rgba(250,250,244,.55)');pg.addColorStop(.7,'rgba(222,222,214,.35)');pg.addColorStop(1,'rgba(140,140,130,.25)');y.fillStyle=pg;y.beginPath();y.arc(px,py,rr,0,2*Math.PI);y.fill()}
     y.strokeStyle='rgba(250,250,246,.35)';y.lineWidth=1.4;for(var k2=0;k2<14;k2++){var a2=R()*6.283,r2=(0.6+R()*2.2)*S;y.beginPath();y.moveTo(cx+Math.cos(a2)*r2,cy+Math.sin(a2)*r2);y.quadraticCurveTo(cx+Math.cos(a2+0.4)*(r2+20),cy+Math.sin(a2+0.4)*(r2+20),cx+Math.cos(a2+0.7)*(r2-10),cy+Math.sin(a2+0.7)*(r2-10));y.stroke()}y.restore()}
    var tmp=document.createElement('canvas');tmp.width=480;tmp.height=480;var tx=tmp.getContext('2d');tx.drawImage(PCO,0,0);tx.globalCompositeOperation='destination-out';tx.fillStyle='#000';
    st.shots.forEach(function(s){if(!s.L)return;var q=P(s),ca=Math.cos(s.ang),sa=Math.sin(s.ang);tx.beginPath();for(var a=0;a<=6.3;a+=0.2){var j=0.88+0.14*Math.sin(a*5+s.x*7+s.y*3);var u=Math.cos(a)*s.L*S*j,v=Math.sin(a)*s.W*S*j;tx.lineTo(q[0]+u*ca-v*sa,q[1]+u*sa+v*ca)}tx.closePath();tx.fill()});Object.keys(st.open).forEach(function(kk){if(st.open[kk]!==2)return;var v=kk.split(',');var q=P({x:+v[0],y:+v[1]});tx.fillRect(q[0]-0.06*S,q[1]-0.06*S,0.12*S,0.12*S)});x.drawImage(tmp,0,0,480,480);
    x.strokeStyle='rgba(190,225,255,.9)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,3*S,0,2*Math.PI);x.stroke();st.shots.forEach(function(s){if(s.pit){var q=P(s);x.fillStyle='#fff';x.beginPath();x.arc(q[0]+3,q[1]-3,2.5,0,2*Math.PI);x.fill()}})}
   else if(c.k==='lpi'){x.fillStyle='#e9e4dc';x.beginPath();x.arc(cx,cy,230,0,2*Math.PI);x.fill();x.fillStyle=c.thick>4?'#5b3a22':'#7c8ea0';x.beginPath();x.arc(cx,cy,5.75*S,0,2*Math.PI);x.fill();
    for(var k=0;k<40;k++){var a=k*0.157,r1=2.6*S,r2=5.6*S;x.strokeStyle=c.thick>4?'rgba(30,15,5,.35)':'rgba(40,50,70,.35)';x.lineWidth=2;x.beginPath();x.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);x.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);x.stroke()}
    [[1.2,4.6],[2.4,4.4],[4.0,4.7],[5.3,4.5],[0.5,3.9]].forEach(function(cr){x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(cx+Math.cos(cr[0])*cr[1]*S,cy+Math.sin(cr[0])*cr[1]*S,7,4,cr[0],0,2*Math.PI);x.fill()});
    x.fillStyle='#050505';x.beginPath();x.arc(cx,cy,2.0*S,0,2*Math.PI);x.fill();
    if(st.site){var q=P(st.site);var hole=Math.min(1,st.depth/(st.c.thick*(st.argon?0.5:1)));x.strokeStyle='#ffcf5a';x.lineWidth=2;x.beginPath();x.arc(q[0],q[1],10,0,2*Math.PI);x.stroke();if(hole>0){x.fillStyle=st.patent?'#c2461b':'rgba(20,10,5,'+(0.3+hole*0.6)+')';x.beginPath();x.arc(q[0],q[1],3+hole*4,0,2*Math.PI);x.fill()}if(st.bleed){x.fillStyle='rgba(200,0,0,.7)';x.beginPath();x.ellipse(q[0],q[1]+14,6,10,0,0,2*Math.PI);x.fill()}}
    x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('12',cx-6,14)}
   else{x.fillStyle='#1a1f2a';x.beginPath();x.arc(cx,cy,230,0,2*Math.PI);x.fill();x.lineWidth=0.8*S;x.strokeStyle='#8a6a4a';x.beginPath();x.arc(cx,cy,4.9*S,0,2*Math.PI);x.stroke();x.lineWidth=2;x.strokeStyle='#f2efe6';x.beginPath();x.arc(cx,cy,5.4*S,0,2*Math.PI);x.stroke();
    st.spots.forEach(function(s){var q=[cx+Math.cos(s.a)*4.9*S,cy+Math.sin(s.a)*4.9*S];x.fillStyle='rgba(120,255,120,.7)';x.beginPath();x.arc(q[0],q[1],5,0,2*Math.PI);x.fill();if(s.bub){x.fillStyle='rgba(255,255,255,.9)';for(var k=0;k<4;k++){x.beginPath();x.arc(q[0]+(k-1.5)*4,q[1]-6-k%2*3,1.8,0,2*Math.PI);x.fill()}}});
    x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('meshwork band; Schwalbe’s line (white) outside it',14,470)}}
  cv.c.addEventListener('click',function(e){var p=ptr(cv,e);fire({x:(p.x-cx)/S,y:(p.y-cy)/S})});
  reset(0)};

 /* ---------- Oculoplasty decision drills ---------- */
 function lidFig(o){o=o||{};var W=480,H=300,cx=250,cy=150,k=9.6;// px per mm: the cornea (11.5 mm) is 110 px across
  var lab=o.label||'',lo=o.lower||'normal';
  var lac=o.lac||(/nasolacrimal|Massage|Probing|DCR|Dacryocystorhinostomy|Osteotomy|Flaps joined/i.test(lab)?1:0);
  var sock=/Enucleation|Evisceration/.test(lab),blind=/Blind painful/.test(lab),water=lac&&/obstruction|Massage|Probing|planned/i.test(lab);
  var rnd=(function(){var sd=5;return function(){sd=(sd*9301+49297)%233280;return sd/233280}})();
  var MC=[104,cy+8],LC=[392,cy-6];
  var ul=cy-4.5*k+(o.ptosis||0)*k;          // upper lid margin at the pupil (MRD1 about 4.5 mm)
  var drop={normal:0,entropion:-4,ectropion:26,medial:0,cicatricial:30,paralytic:22}[lo]||0;
  var ll=cy+5.4*k+drop;                      // lower lid margin (MRD2 about 5.5 mm)
  function upper(){return 'M'+MC[0]+' '+MC[1]+' C'+(MC[0]+60)+' '+(ul-24)+' '+(cx+40)+' '+(ul-6)+' '+LC[0]+' '+LC[1]}
  function lower(y){return 'C'+(cx+70)+' '+(y+8)+' '+(MC[0]+(lo==='medial'?40:60))+' '+(lo==='medial'?y+58:y+6)+' '+MC[0]+' '+(lo==='medial'?MC[1]+14:MC[1])}
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="External view of the eyelids"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4a07f"/><stop offset=".5" stop-color="#dcaa8a"/><stop offset="1" stop-color="#d09a78"/></linearGradient>'
   +'<radialGradient id="ir" cx="50%" cy="50%" r="50%"><stop offset=".35" stop-color="#3b2414"/><stop offset=".75" stop-color="#6a4426"/><stop offset="1" stop-color="#3f2716"/></radialGradient>'
   +'<clipPath id="fis'+(o.ptosis||0)+lo+'"><path d="'+upper()+' C'+(cx+70)+' '+(cy+5.4*k+8)+' '+(MC[0]+60)+' '+(cy+5.4*k+6)+' '+MC[0]+' '+MC[1]+' Z"/></clipPath></defs>';
  s+='<rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/><rect x="12" y="12" width="'+(W-24)+'" height="'+(H-24)+'" rx="30" fill="url(#sk)"/>';
  // brow
  for(var b=0;b<70;b++){var bx=120+b*3.6+rnd()*3,by=40-Math.sin((bx-120)/260*Math.PI)*14+(lo==='paralytic'?10:0)+rnd()*6;s+='<line x1="'+bx.toFixed(1)+'" y1="'+by.toFixed(1)+'" x2="'+(bx+7+rnd()*3).toFixed(1)+'" y2="'+(by-3-rnd()*3).toFixed(1)+'" stroke="rgba(60,36,22,.75)" stroke-width="1.6" stroke-linecap="round"/>'}
  // red conjunctiva exposed below the globe when the lower lid falls away
  if(drop>8||lo==='medial')s+='<path d="M'+MC[0]+' '+MC[1]+' C'+(MC[0]+60)+' '+(cy+5.4*k+6)+' '+(cx+70)+' '+(cy+5.4*k+8)+' '+LC[0]+' '+LC[1]+' '+lower(ll).replace(/^C/,'C')+'" fill="#c2463a"/>';
  if(sock){s+='<path d="'+upper()+' '+lower(ll)+' Z" fill="#c9776c"/><ellipse cx="'+cx+'" cy="'+(cy+4)+'" rx="120" ry="40" fill="rgba(235,235,235,.85)" stroke="#bbb"/><text x="'+cx+'" y="'+(cy+9)+'" text-anchor="middle" font-size="12" fill="#5a4a3a">conformer in the socket</text>'}
  else{
   s+='<g clip-path="url(#fis'+(o.ptosis||0)+lo+')"><rect x="0" y="0" width="'+W+'" height="'+H+'" fill="'+(blind?'#f0d6cf':'#f5f1ea')+'"/>';
   s+='<ellipse cx="'+(MC[0]+6)+'" cy="'+MC[1]+'" rx="16" ry="12" fill="'+(blind?'#e2b0a8':'#f1dcd6')+'"/>';
   if(blind)for(var v=0;v<14;v++){var va=rnd()*6.28;s+='<path d="M'+(cx+Math.cos(va)*150).toFixed(0)+' '+(cy+Math.sin(va)*60).toFixed(0)+' Q'+(cx+Math.cos(va+0.2)*100).toFixed(0)+' '+(cy+Math.sin(va+0.2)*40).toFixed(0)+' '+(cx+Math.cos(va)*62).toFixed(0)+' '+(cy+Math.sin(va)*58).toFixed(0)+'" stroke="rgba(190,40,30,.6)" stroke-width="1.4" fill="none"/>'}
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="55" fill="url(#ir)"/>';for(var a=0;a<6.28;a+=0.16)s+='<line x1="'+(cx+Math.cos(a)*20).toFixed(1)+'" y1="'+(cy+Math.sin(a)*20).toFixed(1)+'" x2="'+(cx+Math.cos(a)*53).toFixed(1)+'" y2="'+(cy+Math.sin(a)*53).toFixed(1)+'" stroke="rgba(20,10,4,.3)" stroke-width="1"/>';
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="19" fill="#0a0a0a"/>'+(blind?'<circle cx="'+cx+'" cy="'+cy+'" r="55" fill="rgba(230,235,240,.55)"/>':'')+'<ellipse cx="'+(cx+14)+'" cy="'+(cy-16)+'" rx="7" ry="5" fill="rgba(255,255,255,.9)"/>';
   if(water)s+='<rect x="0" y="'+(cy+5.4*k-9)+'" width="'+W+'" height="12" fill="rgba(200,230,250,.55)"/>';
   s+='</g>'}
  // upper lid skin (covers above the margin), crease, margin and lashes
  s+='<path d="'+upper()+' L'+LC[0]+' 12 L'+MC[0]+' 12 Z" fill="url(#sk)" opacity="0"/>';
  if(o.crease!==0){var cr=ul-(o.highCrease?15:9)*k*0.85;s+='<path d="M'+(MC[0]+14)+' '+(MC[1]-22)+' C'+(MC[0]+70)+' '+(cr-6)+' '+(cx+40)+' '+(cr+2)+' '+(LC[0]-10)+' '+(LC[1]-22)+'" stroke="rgba(130,80,55,.7)" stroke-width="2" fill="none"/>'}
  s+='<path d="'+upper()+'" stroke="#6b3f2a" stroke-width="3" fill="none"/>';
  // lower lid margin
  s+='<path d="M'+LC[0]+' '+LC[1]+' '+lower(ll)+'" stroke="#8a5038" stroke-width="'+(lo==='entropion'?2:3)+'" fill="none"/>';
  function onCurve(t,P0,P1,P2,P3){var u=1-t;return [u*u*u*P0[0]+3*u*u*t*P1[0]+3*u*t*t*P2[0]+t*t*t*P3[0],u*u*u*P0[1]+3*u*u*t*P1[1]+3*u*t*t*P2[1]+t*t*t*P3[1]]}
  var U=[MC,[MC[0]+60,ul-24],[cx+40,ul-6],LC],Lw=[LC,[cx+70,ll+8],[MC[0]+(lo==='medial'?40:60),lo==='medial'?ll+58:ll+6],[MC[0],lo==='medial'?MC[1]+14:MC[1]]];
  // puncta
  if(!sock){var pu=onCurve(0.07,U[0],U[1],U[2],U[3]),pl=onCurve(0.93,Lw[0],Lw[1],Lw[2],Lw[3]);s+='<circle cx="'+pu[0]+'" cy="'+pu[1]+'" r="2.2" fill="#3a1d12"/><circle cx="'+pl[0]+'" cy="'+(pl[1]+(lo==='medial'||drop>8?3:0))+'" r="2.2" fill="#3a1d12"/>'}
  // upper lashes: curve up and out; in trichiasis many turn down onto the eye
  for(var i=0;i<46;i++){var t=0.12+i*0.0185+rnd()*0.008,p=onCurve(t,U[0],U[1],U[2],U[3]),L=12+rnd()*8,lat=(t-0.5)*10;var tt=o.tt&&rnd()<0.45;
   var ex=p[0]+lat+(tt?2:4),ey=tt?p[1]+L:p[1]-L,cx2=p[0]+lat*0.4,cy2=tt?p[1]+L*0.4:p[1]-L*0.75;s+='<path d="M'+p[0].toFixed(1)+' '+p[1].toFixed(1)+' Q'+cx2.toFixed(1)+' '+cy2.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'" stroke="rgba(28,16,10,.9)" stroke-width="'+(1.1+rnd()*0.7).toFixed(2)+'" fill="none" stroke-linecap="round"/>'}
  // lower lashes: shorter, curve down; turned in (entropion) they point up onto the eye
  for(var j=0;j<30;j++){var t2=0.06+j*0.026+rnd()*0.01;if(t2>0.86)break;var q=onCurve(t2,Lw[0],Lw[1],Lw[2],Lw[3]),L2=7+rnd()*5,inw=lo==='entropion';
   s+='<path d="M'+q[0].toFixed(1)+' '+q[1].toFixed(1)+' q'+(-1).toFixed(1)+' '+(inw?-L2*0.6:L2*0.6).toFixed(1)+' '+(-2-rnd()*2).toFixed(1)+' '+(inw?-L2:L2).toFixed(1)+'" stroke="rgba(28,16,10,.85)" stroke-width="'+(1+rnd()*0.5).toFixed(2)+'" fill="none" stroke-linecap="round"/>'}
  if(lo==='cicatricial')for(var c2=0;c2<4;c2++)s+='<path d="M'+(190+c2*34)+' 268 q6 -16 2 -34" stroke="rgba(150,95,70,.8)" stroke-width="3" fill="none"/>';
  if(o.chalazion)s+='<ellipse cx="300" cy="'+(ul-16)+'" rx="17" ry="12" fill="rgba(214,150,120,.9)" stroke="rgba(150,90,60,.7)"/>';
  if(o.sac)s+='<ellipse cx="66" cy="'+(cy+30)+'" rx="26" ry="22" fill="rgba(200,80,62,.85)"/><ellipse cx="60" cy="'+(cy+24)+'" rx="8" ry="5" fill="rgba(255,220,200,.45)"/>';
  // lacrimal drainage system seen through the skin
  if(lac){var sacY=cy-6,ac='rgba(70,140,220,.85)';var lu=onCurve(0.07,U[0],U[1],U[2],U[3]),lw=onCurve(0.93,Lw[0],Lw[1],Lw[2],Lw[3]);
   s+='<g fill="none" stroke="'+ac+'" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M'+lu[0]+' '+lu[1]+' l0 -9 L68 '+(sacY+6)+'"/><path d="M'+lw[0]+' '+lw[1]+' l0 9 L68 '+(sacY+12)+'"/><path d="M62 '+(sacY+34)+' L70 '+(H-26)+'" stroke-width="7"/></g><ellipse cx="62" cy="'+(sacY+12)+'" rx="12" ry="24" fill="rgba(70,140,220,.35)" stroke="'+ac+'" stroke-width="2"/>';
   s+='<text x="88" y="'+(H-34)+'" font-size="11" fill="#1b3a6b">lacrimal sac and duct (under the skin)</text>';
   if(/obstruction|Massage|Probing|planned|Dacryocystorhinostomy/i.test(lab))s+='<g stroke="#c62828" stroke-width="3"><line x1="58" y1="'+(H-46)+'" x2="78" y2="'+(H-32)+'"/><line x1="78" y1="'+(H-46)+'" x2="58" y2="'+(H-32)+'"/></g>';
   if(/Massage/.test(lab))s+='<path d="M30 '+(sacY-10)+' L50 '+(sacY+6)+'" stroke="#1b1b1b" stroke-width="3"/><path d="M50 '+(sacY+6)+' l-9 -2 l5 -7 z" fill="#1b1b1b"/><text x="20" y="'+(sacY-16)+'" font-size="11" fill="#1b1b1b">press</text>';
   if(/Probing/.test(lab))s+='<path d="M'+(lu[0]+46)+' '+(lu[1]-58)+' L'+lu[0]+' '+(lu[1]-2)+' L'+lu[0]+' '+(lu[1]-9)+' L64 '+(sacY+6)+' L68 '+(H-40)+'" stroke="#2d3640" stroke-width="2.5" fill="none" stroke-linejoin="round"/><rect x="'+(lu[0]+40)+'" y="'+(lu[1]-74)+'" width="10" height="20" rx="3" fill="#2d3640" transform="rotate(40 '+(lu[0]+45)+' '+(lu[1]-64)+')"/><text x="'+(lu[0]+58)+'" y="'+(lu[1]-60)+'" font-size="11" fill="#1b1b1b">probe</text>';
   if(/incision/.test(lab))s+='<path d="M44 '+(cy-50)+' Q36 '+(cy-10)+' 44 '+(cy+40)+'" stroke="#7a1d12" stroke-width="2.5" fill="none"/>';
   if(/Osteotomy/.test(lab))s+='<ellipse cx="44" cy="'+(sacY+14)+'" rx="14" ry="20" fill="rgba(120,30,20,.55)" stroke="#5a1408"/><text x="20" y="'+(sacY-22)+'" font-size="11" fill="#1b1b1b">bone window</text>';
   if(/Flaps joined|settled/.test(lab)){s+='<path d="M50 '+(sacY+12)+' L28 '+(sacY+12)+'" stroke="#2e7d32" stroke-width="3"/><path d="M28 '+(sacY+12)+' l8 -5 l0 10 z" fill="#2e7d32"/><text x="16" y="'+(sacY-8)+'" font-size="11" fill="#1b1b1b">to the nose</text>';
    if(/Flaps joined/.test(lab))for(var sct=0;sct<5;sct++)s+='<line x1="38" y1="'+(cy-44+sct*20)+'" x2="50" y2="'+(cy-44+sct*20)+'" stroke="#1f3f8f" stroke-width="2"/>';else s+='<path d="M44 '+(cy-50)+' Q36 '+(cy-10)+' 44 '+(cy+40)+'" stroke="rgba(150,90,70,.45)" stroke-width="1.5" fill="none"/>'}}
  if(o.label)s+='<rect x="10" y="'+(H-26)+'" width="'+(o.label.length*7+14)+'" height="20" rx="4" fill="rgba(12,15,20,.8)"/><text x="17" y="'+(H-11)+'" fill="#e8edf3" font-size="13">'+o.label+'</text>';
  return s+'</svg>'}
 M.lidpos=function(root){css();
  var C=[
   {t:'Lower lid turning in, age 78',h:'Watery, gritty right eye; the lower lid rolls in on squeezing; lashes rub the cornea. Distraction test 9 mm (normal under 6), slow snap-back; no scarring.',f:[lidFig({lower:'entropion'}),lidFig({lower:'entropion',label:'Involutional entropion with laxity'}),lidFig({label:'Lateral tarsal strip + retractor reinsertion'})],
    steps:[{s:'Involutional entropion',q:'What type of entropion is this?',o:['Involutional: horizontal laxity, retractor dehiscence and overriding orbicularis','Cicatricial','Congenital','Spastic from a foreign body only'],a:0,e:'Age, laxity on the distraction test and no scarring point to involutional entropion.'},
     {s:'Tighten and reinsert',q:'Which operation gives the most durable result?',o:['A lateral tarsal strip to correct laxity, combined with lower lid retractor reinsertion (Jones procedure)','Everting (Quickert) sutures alone','A skin graft','Botulinum toxin only'],a:0,e:'Correcting all three causes (laxity, retractor dehiscence, orbicularis override) lasts longest. Everting sutures alone are quick but recur more often; they suit frail patients or as a temporary measure.'}]},
   {t:'Upper lid lashes rubbing, trachoma area',h:'Age 55, from a trachoma-endemic region; upper lid margin rolled in with several lashes touching the cornea; scarred conjunctiva on eversion.',f:[lidFig({tt:1}),lidFig({tt:1,label:'Cicatricial upper lid entropion (trichiasis)'}),lidFig({label:'Bilamellar tarsal rotation'})],
    steps:[{s:'Cicatricial entropion (trachomatous trichiasis)',q:'What is the cause?',o:['Cicatricial: conjunctival scarring shortens the posterior lamella and turns the margin in','Involutional laxity','Lid retraction','Facial palsy'],a:0,e:'Trachoma scars the tarsal conjunctiva and rotates the lid margin inwards.'},
     {s:'Bilamellar tarsal rotation',q:'Which operation?',o:['Bilamellar tarsal rotation (or posterior lamellar tarsal rotation): the WHO-recommended trichiasis surgery','Lateral tarsal strip','Epilation every month forever','Lid tightening with a wedge excision'],a:0,e:'Rotating the distal tarsus outward turns the lashes away. Epilation is a stop-gap; azithromycin and face washing are part of the SAFE strategy.'}]},
   {t:'Lower lid turning out, age 80',h:'Watering eye; the whole lower lid sags away from the eye; red exposed conjunctiva. Distraction 10 mm; medial canthal tendon firm; skin not tight.',f:[lidFig({lower:'ectropion'}),lidFig({lower:'ectropion',label:'Involutional ectropion'}),lidFig({label:'Lateral tarsal strip'})],
    steps:[{s:'Involutional ectropion',q:'Type?',o:['Involutional (horizontal laxity)','Cicatricial','Paralytic','Mechanical'],a:0,e:'Laxity without scarring, palsy or a mass.'},
     {s:'Lateral tarsal strip',q:'Operation?',o:['Lateral tarsal strip to tighten the lid horizontally','Full-thickness skin graft','Gold weight','Levator advancement'],a:0,e:'The tarsal strip tightens and re-anchors the lid to the lateral orbital rim.'}]},
   {t:'Only the inner part turns out',h:'Age 75; the punctum faces away from the eye, causing watering; the rest of the lid is in position. Mild laxity.',f:[lidFig({lower:'medial'}),lidFig({lower:'medial',label:'Medial ectropion with punctal eversion'}),lidFig({label:'Medial spindle (± tarsal strip)'})],
    steps:[{s:'Medial ectropion',q:'Which procedure?',o:['Medial spindle (a diamond of tarsoconjunctiva removed below the punctum), with a lateral tarsal strip if there is laxity','Full-thickness skin graft','Frontalis sling','Dacryocystorhinostomy'],a:0,e:'The medial spindle inverts the punctum; check the medial canthal tendon too (if the punctum pulls past the medial limbus, the tendon needs attention).'}]},
   {t:'Lid pulled down by scarring',h:'Age 60, after a facial burn; the lower lid is pulled away from the eye, worse when opening the mouth; vertical shortage of skin.',f:[lidFig({lower:'cicatricial'}),lidFig({lower:'cicatricial',label:'Cicatricial ectropion'}),lidFig({label:'Scar release, skin graft, tightening'})],
    steps:[{s:'Cicatricial ectropion',q:'Type?',o:['Cicatricial: shortage of the anterior lamella (skin)','Involutional','Paralytic','Mechanical'],a:0,e:'Opening the mouth (which pulls the cheek skin) worsens it: a sign of skin shortage.'},
     {s:'Release and graft',q:'Operation?',o:['Release the scar and add skin (full-thickness graft from the upper lid or behind the ear), usually with horizontal tightening','Tarsal strip alone','Retractor reinsertion','Botulinum toxin'],a:0,e:'Tightening alone pulls a short lid further down; skin must be added.'}]},
   {t:'Facial palsy',h:'Age 45, Bell’s palsy for 8 months; lagophthalmos 6 mm; lower lid sags; inferior corneal staining.',f:[lidFig({lower:'paralytic'}),lidFig({lower:'paralytic',label:'Paralytic ectropion with lagophthalmos'}),lidFig({label:'Protect the cornea; tighten; load the upper lid'})],
    steps:[{s:'Protect the cornea first',q:'Immediate priority?',o:['Protect the cornea: lubricants, night taping or a moisture chamber; consider a temporary tarsorrhaphy or botulinum-induced ptosis if needed','Wait for recovery without treatment','Operate immediately','Topical steroids'],a:0,e:'Exposure keratopathy is the main threat.'},
     {s:'Lower lid support and upper lid loading',q:'If the palsy persists, surgery?',o:['Lateral tarsal strip or canthoplasty for the lower lid, and an upper lid gold or platinum weight for lagophthalmos','Frontalis sling','Entropion repair','Enucleation'],a:0,e:'Weighting helps closure; tightening supports the lower lid; refer for facial reanimation where appropriate.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings; not to scale. Distraction test: pull the lid away from the eye; more than about 6 mm means significant horizontal laxity.'})};
 M.ptosis=function(root){css();
  var C=[
   {t:'Aponeurotic ptosis, good levator',h:'Age 68; right ptosis for 3 years, constant (no fatigability or variability). MRD1 1 mm, levator function 14 mm, high skin crease; phenylephrine test lifts the lid 2 mm.',f:[lidFig({ptosis:3,highCrease:1}),lidFig({ptosis:3,highCrease:1,label:'Aponeurotic ptosis: good function, high crease'}),lidFig({ptosis:0,label:'After surgery'})],
    steps:[{s:'Rule out myasthenia and other causes',q:'Before planning surgery, what do you check?',o:['Fatigability and variability (myasthenia), pupils and motility (third nerve, Horner), and dry eye and Bell’s phenomenon','Nothing; just operate','Only the visual acuity','The axial length'],a:0,e:'Treatable neurological causes must be excluded, and corneal protection assessed before lifting a lid.'},
     {s:'Levator advancement or Müller muscle resection',q:'Which operation?',o:['External levator advancement (or Müller muscle–conjunctival resection, since phenylephrine lifts the lid)','Frontalis sling','Levator resection of 20 mm','No surgery is ever indicated'],a:0,e:'Good levator function and a disinserted aponeurosis (high crease) suit levator advancement; a good phenylephrine response also allows a posterior approach (MMCR).'}]},
   {t:'Congenital ptosis, poor levator',h:'Age 4; left ptosis since birth; MRD1 −1 mm (lid over the visual axis); levator function 3 mm; no crease; chin-up head posture.',f:[lidFig({ptosis:6,crease:0}),lidFig({ptosis:6,crease:0,label:'Congenital ptosis: poor levator function'}),lidFig({ptosis:1,label:'After a frontalis sling'})],
    steps:[{s:'Amblyopia risk: operate early',q:'How urgent is this?',o:['Early surgery, because the lid covers the visual axis and causes amblyopia; check refraction and patch as needed','Wait until age 18','Glasses only','Never operate in children'],a:0,e:'Occlusion and induced astigmatism cause amblyopia; manage both.'},
     {s:'Frontalis sling',q:'Which operation suits poor levator function (4 mm or less)?',o:['Frontalis sling (silicone, or autogenous fascia lata in older children)','Müller muscle resection','Levator advancement','Lateral tarsal strip'],a:0,e:'With almost no levator action, the brow muscle (frontalis) is used to lift the lid.'}]},
   {t:'Moderate levator function',h:'Age 14; congenital ptosis; levator function 7 mm; MRD1 1 mm.',f:[lidFig({ptosis:3}),lidFig({ptosis:3,label:'Fair levator function'}),lidFig({ptosis:0,label:'After levator resection'})],
    steps:[{s:'Levator resection',q:'Operation?',o:['Levator resection, the amount guided by levator function and the degree of ptosis','Frontalis sling only','Müller muscle resection','Brow lift'],a:0,e:'Fair function (5 to 7 mm) usually allows a levator resection; the poorer the function, the more resection is needed.'}]},
   {t:'Levator advancement: steps',h:'Age 70; aponeurotic ptosis; local anaesthetic.',f:[lidFig({ptosis:3,highCrease:1,label:'Mark the crease'}),lidFig({ptosis:3,highCrease:1,label:'Septum opened; fat seen'}),lidFig({ptosis:3,highCrease:1,label:'Aponeurosis advanced onto tarsus'}),lidFig({ptosis:1,label:'Height and contour checked sitting up'}),lidFig({ptosis:0,label:'Crease reformed'})],
    steps:[{s:'Mark the crease, local anaesthetic',q:'First?',o:['Mark the skin crease to match the other side, then infiltrate local anaesthetic sparingly','General anaesthetic always','Incise at the lid margin','Start on the conjunctival side'],a:0,e:'Local anaesthesia lets the patient open the eye during surgery so you can judge height.'},
     {s:'Find the aponeurosis behind the fat',q:'How do you find the levator aponeurosis?',o:['Open the orbital septum: the preaponeurotic fat lies just in front of the aponeurosis','It lies just under the skin','Cut through the tarsus','Look for it in the conjunctiva'],a:0,e:'Preaponeurotic fat is the key landmark.'},
     {s:'Advance and suture to tarsus',q:'Where do you attach it?',o:['To the upper third of the tarsal plate with partial-thickness sutures','Through full-thickness tarsus into the conjunctiva','To the brow','To the lateral canthus'],a:0,e:'Partial-thickness bites avoid sutures rubbing the cornea.'},
     {s:'Check height and contour',q:'Before tying permanently?',o:['Sit the patient up, check height and contour against the other eye, and adjust','Tie and close','Check only after a week','Measure the axial length'],a:0,e:'Adjusting on the table gives the best symmetry.'},
     {s:'Reform the crease and close',q:'Finally?',o:['Close the skin, picking up the aponeurosis to reform the crease','Leave the wound open','Tie with tarsal sutures only','Pad for a week'],a:0,e:'A crisp crease improves the cosmetic result.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings. Levator function: good ≥ 8 mm, fair 5–7 mm, poor ≤ 4 mm (see the ptosis procedure selector).'})};
 M.lacrimal=function(root){css();
  var C=[
   {t:'Watery eye in an infant',h:'Age 7 months; watering and sticky discharge from birth; no swelling over the sac; normal cornea and pressure.',f:[lidFig({label:'Congenital nasolacrimal duct obstruction'}),lidFig({label:'Massage and wait'}),lidFig({label:'Probing if it persists'})],
    steps:[{s:'Massage and wait',q:'What do you advise now?',o:['Lacrimal sac massage and hygiene; most cases resolve by about 12 months','Immediate dacryocystorhinostomy','Oral antibiotics for months','Probing under general anaesthetic today'],a:0,e:'Spontaneous resolution is common in the first year.'},
     {s:'Probing if persistent',q:'At 13 months it persists. Next?',o:['Probing (with irrigation); intubation or balloon dacryoplasty if it fails','External DCR','Wait until school age','Nothing'],a:0,e:'Probing is the first procedure; DCR is reserved for failures in older children. Rule out congenital glaucoma (large cornea, photophobia) in any watery infant.'}]},
   {t:'Adult with a watery eye',h:'Age 58; constant watering; regurgitation of mucus on pressing the sac; syringing shows a hard stop and reflux through the opposite punctum: nasolacrimal duct obstruction.',f:[lidFig({label:'Acquired nasolacrimal duct obstruction'}),lidFig({label:'Dacryocystorhinostomy planned'}),lidFig({label:'External DCR: incision'}),lidFig({label:'Osteotomy and flaps'}),lidFig({label:'Flaps joined; skin closed'})],
    steps:[{s:'DCR',q:'Which treatment?',o:['Dacryocystorhinostomy (external or endonasal)','Probing as in infants','Punctal plugs','Oral antibiotics only'],a:0,e:'A hard stop with regurgitation means a blocked duct; DCR bypasses it.'},
     {s:'External DCR: incision medial to the angular vessels',q:'Where is the skin incision?',o:['About 8 to 10 mm from the medial canthus, avoiding the angular vessels','Through the lower lid margin','Over the lacrimal gland','Through the caruncle'],a:0,e:'The angular vein lies close; the incision runs along the anterior lacrimal crest.'},
     {s:'Osteotomy; open the sac and nasal mucosa as flaps',q:'Next?',o:['Remove the bone of the lacrimal fossa (osteotomy), then open the sac and nasal mucosa as flaps','Cut the medial canthal tendon permanently','Remove the sac completely','Drill through the orbit floor'],a:0,e:'The sac is joined to the nasal mucosa through the bony window.'},
     {s:'Join the flaps (with or without tubes)',q:'Finally?',o:['Suture the posterior then anterior flaps (silicone intubation if needed) and close in layers','Leave the flaps unsutured always','Pack the sac','Close the skin only'],a:0,e:'Mucosa-to-mucosa flaps reduce scarring of the new opening.'}]},
   {t:'Painful red swelling at the inner corner',h:'Age 63; 3 days of a tender red swelling over the lacrimal sac; fever.',f:[lidFig({sac:1,label:'Acute dacryocystitis'}),lidFig({sac:1,label:'Antibiotics; no probing now'}),lidFig({label:'DCR once settled'})],
    steps:[{s:'Systemic antibiotics, no probing',q:'Immediate management?',o:['Systemic antibiotics and warm compresses; drain an abscess if pointing; do not probe or syringe now','Probe the duct immediately','Topical steroids','Excise the sac today'],a:0,e:'Probing an acutely infected sac spreads infection. Watch for orbital cellulitis.'},
     {s:'DCR when quiet',q:'Long term?',o:['DCR once the infection has settled, because the duct remains blocked','No further treatment','Punctal plugs','Repeated probing'],a:0,e:'Recurrent dacryocystitis is likely without DCR.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings; not to scale.'})};
 M.minorop=function(root){css();
  var C=[
   {t:'Chalazion',h:'Age 30; firm painless upper lid lump for 2 months; failed warm compresses.',f:[lidFig({chalazion:1}),lidFig({chalazion:1,label:'Clamp and evert'}),lidFig({chalazion:1,label:'Vertical incision on the conjunctival side'}),lidFig({label:'Curetted'})],
    steps:[{s:'Clamp and evert',q:'First?',o:['Local anaesthetic, chalazion clamp, evert the lid','Incise through the skin horizontally','Inject steroid into the cornea','Excise the lid margin'],a:0,e:'Most chalazia are drained from the conjunctival side.'},
     {s:'Vertical incision',q:'How do you incise?',o:['Vertically (perpendicular to the lid margin) on the conjunctival side, avoiding the margin','Horizontally across the tarsus','Through the lid margin','Through the skin always'],a:0,e:'A vertical incision follows the meibomian glands and avoids cutting several of them.'},
     {s:'Curette; biopsy recurrences',q:'After curettage, when should you send tissue for histology?',o:['If it recurs in the same place or looks atypical, especially in older patients (rule out sebaceous carcinoma)','Never','Only in children','Only if it bleeds'],a:0,e:'Recurrent “chalazion” can be sebaceous gland carcinoma.'}]},
   {t:'Blind painful eye after endophthalmitis',h:'Age 70; no perception of light after endophthalmitis; painful; no suspicion of tumour.',f:[lidFig({label:'Blind painful eye'}),lidFig({label:'Evisceration'})],
    steps:[{s:'Evisceration',q:'Which operation?',o:['Evisceration (remove the contents, keep the sclera) with an implant','Enucleation is mandatory','Leave it','Exenteration'],a:0,e:'With infection and no tumour, evisceration is commonly chosen: it keeps the sclera and muscle attachments for good implant movement.'}]},
   {t:'Blind eye with a suspected tumour',h:'Age 55; blind eye with a large pigmented intraocular mass on ultrasound.',f:[lidFig({label:'Suspected intraocular tumour'}),lidFig({label:'Enucleation'})],
    steps:[{s:'Enucleation, never evisceration',q:'Which operation?',o:['Enucleation (remove the whole globe), never evisceration, which could spread tumour','Evisceration','Laser','Observation'],a:0,e:'Any suspicion of intraocular malignancy rules out evisceration. Send the eye for histology.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings; not to scale.'})};

 /* ---------- Pterygium, endothelial keratoplasty, strabismus surgery (drills) ---------- */
 function frontEye(o){o=o||{};var W=480,H=320,cx=250,cy=160,k=12.2,LR=70;// px per mm; cornea 11.5 mm
  var sd=3,R=function(){sd=(sd*9301+49297)%233280;return sd/233280};var id='fe'+Math.round(R()*1e6);
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Surgeon’s view of the exposed eye"><defs><clipPath id="'+id+'"><path d="M8 '+(cy-6)+' C 90 22, 410 22, 472 '+(cy-6)+' C 410 300, 90 300, 8 '+(cy-6)+' Z"/></clipPath>'
   +'<radialGradient id="'+id+'i"><stop offset=".3" stop-color="#3b2414"/><stop offset=".75" stop-color="#6a4426"/><stop offset="1" stop-color="#3f2716"/></radialGradient></defs>';
  s+='<rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/><g clip-path="url(#'+id+')"><rect width="'+W+'" height="'+H+'" fill="#f2ede4"/>';
  // conjunctival vessels running towards the limbus
  if(o.vessels!==0||o.ptery)for(var v=0;v<22;v++){var a=R()*6.283,r0=LR+20+R()*30,r1=200;s+='<path d="M'+(cx+Math.cos(a)*r1).toFixed(0)+' '+(cy+Math.sin(a)*r1*0.62).toFixed(0)+' Q'+(cx+Math.cos(a+0.2)*(r0+50)).toFixed(0)+' '+(cy+Math.sin(a+0.2)*(r0+50)*0.7).toFixed(0)+' '+(cx+Math.cos(a)*r0).toFixed(0)+' '+(cy+Math.sin(a)*r0*0.8).toFixed(0)+'" stroke="rgba(200,70,60,'+(0.25+R()*0.3).toFixed(2)+')" stroke-width="'+(0.8+R()*1.2).toFixed(1)+'" fill="none"/>'}
  // extraocular muscle (nasal = left: medial rectus 5.5 mm from the limbus; lateral rectus 6.9 mm)
  if(o.muscle){var MR=o.muscle==='MR',ins=(MR?5.5:6.9)*k,dir=MR?-1:1,back=o.moved?(MR?5:0)*k:0,res=o.muscle==='LR'&&/Reattached/.test(o.label||'');
   var x0=cx+dir*(LR+ins+back),hw=5.2*k,vis=/incision|hook|Hook|Disinserted|Measured|Reattached|Locking|Sutures|Checked/.test(o.label||'')?1:0.45;
   var x1=x0+dir*150;s+='<g opacity="'+vis+'"><path d="M'+x0+' '+(cy-hw)+' L'+x1+' '+(cy-hw-16)+' L'+x1+' '+(cy+hw+16)+' L'+x0+' '+(cy+hw)+' Z" fill="#b8574a"/>';
   for(var f=0;f<12;f++){var yy=cy-hw+6+f*(2*hw-12)/11;s+='<line x1="'+(x0+dir*14)+'" y1="'+yy.toFixed(1)+'" x2="'+x1+'" y2="'+(yy+(yy-cy)*0.25).toFixed(1)+'" stroke="rgba(120,30,25,.45)" stroke-width="1.2"/>'}
   s+='<rect x="'+(MR?x0-14:x0)+'" y="'+(cy-hw)+'" width="14" height="'+(2*hw)+'" fill="#efe2d6"/>';// tendon
   if(res)for(var c=0;c<3;c++)s+='<line x1="'+(x0+dir*(20+c*4))+'" y1="'+(cy-hw+4)+'" x2="'+(x0+dir*(20+c*4))+'" y2="'+(cy+hw-4)+'" stroke="rgba(90,20,15,.5)" stroke-width="1.2"/>';s+='</g>';
   if(o.moved&&MR)s+='<line x1="'+(cx-LR-ins)+'" y1="'+(cy-hw)+'" x2="'+(cx-LR-ins)+'" y2="'+(cy+hw)+'" stroke="#2f6bff" stroke-width="2" stroke-dasharray="5 4"/><text x="'+(cx-LR-ins+6)+'" y="'+(cy+hw+16)+'" font-size="11" fill="#1b3a6b">old insertion</text>';
   if(/incision/.test(o.label||''))s+='<path d="M'+(cx+dir*(LR+6))+' '+(cy-hw-30)+' Q'+(cx+dir*(LR+2))+' '+cy+' '+(cx+dir*(LR+6))+' '+(cy+hw+30)+'" stroke="#8a2a2a" stroke-width="2" fill="none"/>';
   if(o.hook){var hx=x0+dir*40;s+='<path d="M'+hx+' 10 L'+hx+' '+(cy+hw+6)+' q0 10 '+(-dir*10)+' 10" stroke="#55606c" stroke-width="4" fill="none" stroke-linecap="round"/>'}
   if(o.suture){var sx=x0+dir*(res?40:6);[cy-hw+5,cy+hw-5].forEach(function(y){s+='<path d="M'+sx+' '+(y-6)+' l'+(dir*8)+' 6 l'+(-dir*8)+' 6" stroke="#7b2cbf" stroke-width="2.5" fill="none"/><path d="M'+sx+' '+y+' q'+(dir*30)+' '+(y<cy?-30:30)+' '+(dir*60)+' '+(y<cy?-40:40)+'" stroke="#7b2cbf" stroke-width="1.5" fill="none"/>'})}}
  // cornea over iris
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+LR+'" fill="url(#'+id+'i)"/>';for(var a2=0;a2<6.283;a2+=0.12)s+='<line x1="'+(cx+Math.cos(a2)*26).toFixed(1)+'" y1="'+(cy+Math.sin(a2)*26).toFixed(1)+'" x2="'+(cx+Math.cos(a2)*67).toFixed(1)+'" y2="'+(cy+Math.sin(a2)*67).toFixed(1)+'" stroke="rgba(20,10,4,.3)" stroke-width="1"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="24" fill="#080808"/><circle cx="'+cx+'" cy="'+cy+'" r="'+LR+'" fill="rgba(220,235,245,.08)" stroke="rgba(160,175,190,.7)" stroke-width="2"/><ellipse cx="'+(cx+20)+'" cy="'+(cy-26)+'" rx="10" ry="6" fill="rgba(255,255,255,.85)"/>';
  // pterygium: a fleshy vascular wing from the nasal conjunctiva onto the cornea, grey cap ahead of the head
  if(o.ptery){var hx2=cx-LR+o.ptery,inf=o.ptery>40;s+='<path d="M'+(hx2-6)+' '+(cy-14)+' Q'+(hx2+8)+' '+cy+' '+(hx2-6)+' '+(cy+14)+'" stroke="rgba(190,200,205,.8)" stroke-width="7" fill="none"/>';
   s+='<path d="M0 '+(cy-62)+' C 120 '+(cy-58)+', '+(hx2-40)+' '+(cy-22)+', '+hx2+' '+(cy-8)+' Q'+(hx2+8)+' '+cy+' '+hx2+' '+(cy+8)+' C '+(hx2-40)+' '+(cy+22)+', 120 '+(cy+58)+', 0 '+(cy+62)+' Z" fill="rgba(228,160,145,'+(inf?.92:.82)+')"/>';
   for(var pv=0;pv<14;pv++){var yy2=cy-50+pv*7.5;s+='<path d="M0 '+yy2.toFixed(0)+' Q'+(hx2/2)+' '+(cy+(yy2-cy)*0.45).toFixed(0)+' '+(hx2-8)+' '+(cy+(yy2-cy)*0.12).toFixed(0)+'" stroke="rgba('+(inf?'180,30,25':'190,60,50')+','+(0.45+R()*0.3).toFixed(2)+')" stroke-width="'+(1+R()).toFixed(1)+'" fill="none"/>'}}
  // bare sclera after excision (with small bleeding points), autograft, donor site
  var bed='M40 '+(cy-36)+' C 110 '+(cy-30)+', '+(cx-LR-10)+' '+(cy-20)+', '+(cx-LR+2)+' '+(cy-16)+' L'+(cx-LR+2)+' '+(cy+16)+' C '+(cx-LR-10)+' '+(cy+20)+', 110 '+(cy+30)+', 40 '+(cy+36)+' Z';
  if(o.bare){s+='<path d="'+bed+'" fill="#faf6ee" stroke="rgba(180,90,80,.6)" stroke-width="1.5"/>';for(var b=0;b<7;b++)s+='<circle cx="'+(70+R()*90).toFixed(0)+'" cy="'+(cy-18+R()*36).toFixed(0)+'" r="1.8" fill="rgba(180,30,20,.7)"/>';s+='<path d="M'+(cx-LR+4)+' '+(cy-12)+' Q'+(cx-LR+14)+' '+cy+' '+(cx-LR+4)+' '+(cy+12)+'" stroke="rgba(255,255,255,.5)" stroke-width="5" fill="none"/>'}
  if(o.graft){s+='<path d="'+bed+'" fill="rgba(240,200,188,.88)" stroke="rgba(150,80,70,.8)" stroke-width="1.5"/>';for(var g=0;g<6;g++){var gx=50+g*((cx-LR-60)/5),gy=cy-30+Math.abs(g-2.5)*1.5;s+='<path d="M'+gx.toFixed(0)+' '+(gy-6).toFixed(0)+' l0 12" stroke="#1f3f8f" stroke-width="2"/><path d="M'+gx.toFixed(0)+' '+(2*cy-gy-6).toFixed(0)+' l0 12" stroke="#1f3f8f" stroke-width="2"/>'}}
  if(o.donor)s+='<path d="M'+(cx+60)+' 44 C '+(cx+110)+' 40, '+(cx+150)+' 52, '+(cx+160)+' 70 C '+(cx+130)+' 84, '+(cx+90)+' 84, '+(cx+62)+' 78 Z" fill="#faf6ee" stroke="rgba(180,90,80,.6)" stroke-dasharray="4 3"/><text x="'+(cx+70)+'" y="100" fill="#1b3a6b" font-size="12" font-weight="700">donor site (superior)</text>';
  s+='</g>';
  // lids held open by a speculum
  s+='<path d="M8 '+(cy-6)+' C 90 22, 410 22, 472 '+(cy-6)+'" stroke="#a9745a" stroke-width="10" fill="none"/><path d="M8 '+(cy-6)+' C 90 300, 410 300, 472 '+(cy-6)+'" stroke="#a9745a" stroke-width="10" fill="none"/>';
  s+='<path d="M60 40 Q 40 20 20 30" stroke="#9aa6b2" stroke-width="4" fill="none"/><path d="M60 280 Q 40 300 20 290" stroke="#9aa6b2" stroke-width="4" fill="none"/>';
  s+='<text x="20" y="22" fill="#c9d4e0" font-size="12">nasal</text><text x="'+(W-20)+'" y="22" text-anchor="end" fill="#c9d4e0" font-size="12">temporal</text>';
  if(o.label)s+='<rect x="10" y="'+(H-28)+'" width="'+(o.label.length*7+14)+'" height="20" rx="4" fill="rgba(12,15,20,.8)"/><text x="17" y="'+(H-13)+'" fill="#e8edf3" font-size="13">'+o.label+'</text>';return s+'</svg>'}
 function corneaX(o){o=o||{};var W=480,H=260,s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Section through the cornea"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
  s+='<path d="M30 200 Q240 20 450 200" stroke="rgba(170,210,240,'+(o.oedema?'.95':'.6')+')" stroke-width="'+(o.oedema?34:26)+'" fill="none"/>';
  if(o.dm!==0)s+='<path d="M48 214 Q240 50 432 214" stroke="#f2c14e" stroke-width="2" fill="none"'+(o.dm==='strip'?' stroke-dasharray="3 10"':'')+'/>';
  if(o.graft==='scroll')s+='<circle cx="240" cy="160" r="16" fill="none" stroke="#2f6bff" stroke-width="3"/><circle cx="240" cy="160" r="8" fill="none" stroke="#2f6bff" stroke-width="2"/>';
  if(o.graft==='flat')s+='<path d="M120 152 Q240 74 360 152" stroke="#2f6bff" stroke-width="'+(o.thick?8:3)+'" fill="none"/>';
  if(o.air)s+='<path d="M90 190 Q240 80 390 190 Z" fill="rgba(255,255,255,.35)"/>';
  s+='<path d="M60 230 L190 222 M290 222 L420 230" stroke="#8a6240" stroke-width="8"/>';if(o.pi)s+='<rect x="404" y="222" width="12" height="10" fill="#0c0f14"/>';
  if(o.label)s+='<text x="14" y="'+(H-10)+'" fill="#e8edf3" font-size="13">'+o.label+'</text>';return s+'</svg>'}
 M.pterygium=function(root){css();
  var C=[{t:'Primary nasal pterygium',h:'Age 42, outdoor worker; nasal pterygium 3 mm onto the cornea, growing over 2 years, with 2 D of induced astigmatism.',
   f:[frontEye({ptery:30}),frontEye({ptery:30,label:'Indication: growing, astigmatism'}),frontEye({bare:1,label:'Head and body excised'}),frontEye({bare:1,label:'Cornea smoothed; bare sclera measured'}),frontEye({bare:1,donor:1,label:'Thin, Tenon-free graft harvested'}),frontEye({graft:1,donor:1,label:'Graft placed limbus to limbus'}),frontEye({graft:1,label:'Secured with glue or sutures'})],
   steps:[{s:'Indication',q:'Which of these is a good indication to operate?',o:['Progressive growth towards the visual axis, induced astigmatism, restricted movement or persistent symptoms','Any pinguecula','A small stable pterygium without symptoms','Only for cosmetic reasons in every case'],a:0,e:'Operate before the head reaches the visual axis; early surgery also reduces the astigmatism.'},
    {s:'Excise head and body',q:'How do you remove it?',o:['Lift the head off the cornea in the right plane, then excise the body and abnormal subconjunctival Tenon’s tissue, protecting the medial rectus','Cut only the head and leave the body','Excise down to bare muscle without identifying it','Laser it'],a:0,e:'Removing the fibrovascular Tenon’s tissue reduces recurrence; know where the medial rectus is.'},
    {s:'Smooth the cornea',q:'Next?',o:['Smooth the corneal bed gently (blade or diamond burr) and measure the bare sclera','Leave residual tissue on the cornea','Glue the cornea','Apply mitomycin to the cornea'],a:0,e:'A smooth bed reduces recurrence and astigmatism.'},
    {s:'Harvest a conjunctival autograft',q:'Where and how do you take the graft?',o:['From the superotemporal (superior) bulbar conjunctiva, thin and free of Tenon’s tissue, slightly larger than the defect','From the inferior fornix with thick Tenon’s','From the other eye always','No graft: leave bare sclera'],a:0,e:'Bare sclera alone has a high recurrence rate; a conjunctival autograft reduces it markedly.',w:{3:'Bare sclera excision alone recurs often (commonly quoted at a third or more).'}},
    {s:'Limbus to limbus',q:'How do you orient the graft?',o:['Keep its limbal edge at the limbus (limbus to limbus), epithelial side up','Rotate it 90°','Place it epithelium down','Any orientation is fine'],a:0,e:'The limbal edge contains stem cells that act as a barrier to regrowth.'},
    {s:'Secure: glue or sutures',q:'How do you secure it?',o:['Fibrin glue or fine sutures (for example 10-0 nylon or 8-0 polyglactin)','Leave it unsecured','Cyanoacrylate on the cornea','Staples'],a:0,e:'Fibrin glue is quicker and more comfortable; sutures work well too. A short course of topical steroid follows.'}]},
   {t:'Recurrent pterygium',h:'Age 50; second recurrence, now inflamed and thick, with restricted abduction.',
   f:[frontEye({ptery:45}),frontEye({ptery:45,label:'Recurrent, inflamed, restricting'}),frontEye({graft:1,label:'Wide excision with graft and an adjunct'})],
   steps:[{s:'Free the muscle; wide excision',q:'What is different in recurrent disease?',o:['More scarring: free the medial rectus carefully, excise widely and cover the defect (autograft; amniotic membrane if conjunctiva must be saved)','Same as primary with bare sclera','Avoid any graft','Treat with radiotherapy only'],a:0,e:'Recurrences are more fibrotic and can tether the muscle.'},
    {s:'Consider an adjunct',q:'Which adjunct may reduce another recurrence?',o:['Intraoperative mitomycin C (low concentration, brief application) or anti-fibrotic measures, used with caution','High-dose beta radiation in everyone','No adjunct is ever used','Topical antibiotics for a year'],a:0,e:'MMC reduces recurrence but can cause scleral melt; use the lowest effective dose, never on bare sclera without a graft.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings; nasal side on the left; not to scale.'})};
 M.ek=function(root){css();
  var C=[{t:'DMEK for Fuchs dystrophy',h:'Age 64; Fuchs endothelial dystrophy with morning blur and corneal oedema; vision 6/24; pseudophakic.',
   f:[corneaX({oedema:1}),corneaX({oedema:1,label:'Fuchs: oedematous cornea'}),corneaX({oedema:1,dm:'strip',label:'Descemetorhexis'}),corneaX({oedema:1,dm:0,pi:1,label:'Inferior peripheral iridotomy'}),corneaX({oedema:1,dm:0,pi:1,graft:'scroll',label:'Stained graft injected as a scroll'}),corneaX({oedema:1,dm:0,pi:1,graft:'flat',label:'Unfolded, right side up'}),corneaX({dm:0,pi:1,graft:'flat',air:1,label:'Air or gas tamponade; lie flat'})],
   steps:[{s:'DMEK (or DSAEK)',q:'Which keratoplasty suits this patient?',o:['Endothelial keratoplasty: DMEK (best visual results) or DSAEK','Penetrating keratoplasty','Deep anterior lamellar keratoplasty','No surgery ever helps'],a:0,e:'Only the endothelium is diseased, so only Descemet membrane and endothelium need replacing. DALK would keep the diseased endothelium.'},
    {s:'Descemetorhexis',q:'First step inside the eye?',o:['Score and strip the central host Descemet membrane (about 8 to 9 mm), then remove all OVD if used','Remove the whole cornea','Strip Descemet to the limbus','Leave Descemet in place always'],a:0,e:'Residual OVD prevents the graft from attaching.'},
    {s:'Inferior peripheral iridotomy',q:'Why make an inferior peripheral iridotomy?',o:['To prevent pupil block from the air or gas bubble','To improve vision','To lower pressure permanently','It is cosmetic'],a:0,e:'A large bubble can block the pupil and raise pressure; an inferior PI stays clear of the bubble.'},
    {s:'Inject the stained scroll',q:'How is the graft delivered?',o:['Stained with trypan blue and injected as a scroll through a small incision with a glass or plastic injector','Folded with forceps like a taco','Sutured in place','Pushed in with an IOL cartridge without staining'],a:0,e:'The thin DMEK graft scrolls naturally with the endothelium on the outside.'},
    {s:'Unfold, right side up',q:'How do you unfold and check orientation?',o:['Shallow the chamber and tap on the cornea (no-touch), confirming orientation with a stamp, an intraoperative OCT or the shape of the scroll before adding air','Grab and open it with forceps','Use high-flow irrigation','Assume it is correct'],a:0,e:'An upside-down graft will not attach; check orientation before you fill with air.'},
    {s:'Air or gas; lie flat',q:'Finally?',o:['Fill the chamber with air or SF6 to press the graft up; the patient lies flat on the back; check pressure for pupil block','Leave the chamber with fluid','Face-down positioning','Discharge immediately without a pressure check'],a:0,e:'The bubble pushes the graft against the stroma; the patient lies supine. A rebubble is sometimes needed for a detachment.'}]},
   {t:'DSAEK in a complex eye',h:'Age 72; corneal decompensation after complicated cataract surgery; anterior chamber IOL and a glaucoma tube.',
   f:[corneaX({oedema:1}),corneaX({oedema:1,graft:'flat',thick:1,label:'Thicker DSAEK graft: easier in complex eyes'}),corneaX({graft:'flat',thick:1,air:1,label:'Air bubble; venting incisions'})],
   steps:[{s:'DSAEK for complex anatomy',q:'Why might DSAEK be preferred here?',o:['A thicker graft is easier to handle and keep in place in eyes with an AC IOL, tubes or poor capsular support','DSAEK always gives better vision than DMEK','DMEK is impossible in pseudophakia','Because the cornea is scarred'],a:0,e:'DMEK gives better vision, but DSAEK is more forgiving when the anatomy is complex.'},
    {s:'Insert, air, vent',q:'After inserting the graft?',o:['Fill with air to press it up, make small venting incisions to release fluid from the interface, and keep the patient supine','Suture it','Inject OVD to hold it','Face down'],a:0,e:'Draining the interface fluid helps the graft adhere.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings: a section through the cornea, front at the top; not to scale.'})};
 M.squint=function(root){css();
  var C=[{t:'Medial rectus recession for esotropia',h:'Age 5; 30Δ esotropia after full hypermetropic correction; plan: bilateral medial rectus recession of 5 mm (check your dosage table).',
   f:[frontEye({muscle:'MR',vessels:0}),frontEye({muscle:'MR',vessels:0,label:'Limbal or fornix conjunctival incision'}),frontEye({muscle:'MR',hook:1,vessels:0,label:'Muscle isolated on a hook'}),frontEye({muscle:'MR',hook:1,suture:1,vessels:0,label:'Locking sutures at the insertion'}),frontEye({muscle:'MR',suture:1,vessels:0,label:'Disinserted'}),frontEye({muscle:'MR',suture:1,moved:1,vessels:0,label:'Measured back with calipers'}),frontEye({muscle:'MR',moved:1,vessels:0,label:'Reattached: partial-thickness scleral bites'}),frontEye({muscle:'MR',moved:1,vessels:0,label:'Checked; conjunctiva closed'})],
   steps:[{s:'Expose the muscle',q:'First?',o:['A limbal or fornix conjunctival incision to expose the medial rectus','Cut the muscle through the skin','Inject botulinum toxin','Remove the conjunctiva completely'],a:0,e:'Both approaches work; fornix incisions hide the scar.'},
    {s:'Isolate on a hook',q:'Next?',o:['Pass a squint hook under the muscle and clear Tenon’s capsule and the intermuscular septum','Grab the muscle with toothed forceps only','Cut the insertion straight away','Cauterise the muscle belly'],a:0,e:'Make sure you have the whole muscle on the hook.'},
    {s:'Secure with locking sutures',q:'Before disinserting the muscle?',o:['Place a double-armed absorbable suture (for example 6-0 polyglactin) with locking bites at each edge, just behind the insertion','Disinsert first, then suture','Use a single unlocked bite','Use nylon through full-thickness sclera'],a:0,e:'Secure the muscle before you cut it, or it can be lost.',w:{1:'A disinserted muscle without sutures can retract into the orbit: a lost muscle.'}},
    {s:'Disinsert',q:'Next?',o:['Cut the muscle from its insertion, flush with the sclera, without cutting the sutures','Cut through the middle of the belly','Leave it attached','Excise a segment'],a:0,e:'Cut between the sutures and the insertion.'},
    {s:'Measure with calipers',q:'How do you place it 5 mm back?',o:['Measure 5 mm from the original insertion (or from the limbus, as your table specifies) with calipers','Estimate by eye','Measure from the optic nerve','Use the length of the hook'],a:0,e:'Use the same reference point as the dosage table you follow.'},
    {s:'Partial-thickness scleral bites',q:'How do you reattach it safely?',o:['Shallow, partial-thickness scleral bites with a spatulated needle, the needle visible through the sclera','Full-thickness bites for strength','Deep bites into the choroid','Glue only'],a:0,e:'Sclera behind the insertion is thin (about 0.3 mm); deep bites perforate the globe. If perforation is suspected, examine the retina and treat any break.'},
    {s:'Check and close',q:'Finally?',o:['Check the muscle is attached at the right place, tie securely, and close the conjunctiva','Close without checking','Leave the conjunctiva open always','Patch for a week without review'],a:0,e:'Review alignment early; a slipped muscle shows as reduced action in its field.'}]},
   {t:'Lateral rectus resection',h:'Age 9; exotropia; plan includes a lateral rectus resection.',
   f:[frontEye({muscle:'LR',vessels:0}),frontEye({muscle:'LR',hook:1,vessels:0,label:'Muscle on a hook; measure the resection'}),frontEye({muscle:'LR',suture:1,vessels:0,label:'Sutures placed behind the resection'}),frontEye({muscle:'LR',suture:1,vessels:0,label:'Reattached at the original insertion'})],
   steps:[{s:'Measure and secure behind the resection',q:'In a resection, where do you place the locking sutures?',o:['At the measured distance behind the insertion (the amount to be resected), then excise the segment in front','At the insertion, as in a recession','On the sclera only','In the belly at random'],a:0,e:'A resection shortens the muscle: the sutures go behind the segment you remove.'},
    {s:'Reattach at the original insertion',q:'Where does the shortened muscle go?',o:['Back to its original insertion','5 mm behind the insertion','To the limbus','To the superior rectus'],a:0,e:'Reattaching at the insertion tightens the muscle and strengthens its action.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings; front view; not to scale. Use your own dosage table: see the strabismus surgery calculator.'})};

 /* ---------- Hands-on step runner (shared by the phakic IOL and corneal refractive simulators) ---------- */
 function taskSim(root,cfg){css();
  var W=cfg.W||600,H=cfg.H||420;var top=el('div',{'class':'ss-row',style:'margin-bottom:8px'});root.appendChild(top);
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);
  var left=el('div');g.appendChild(left);var cv=canvas(left,W,H);var cap=el('p',{'class':'ss-meta'},cfg.note||'');left.appendChild(cap);
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var quizBox=el('div',{style:'display:none'});root.appendChild(quizBox);
  var st=null,keys=Object.keys(cfg.procs);
  keys.forEach(function(k){var b=el('button',{'class':'ss-b',type:'button'},cfg.procs[k].name);b.onclick=function(){start(k)};top.appendChild(b)});
  if(cfg.quiz){var qb=el('button',{'class':'ss-b',type:'button'},cfg.quizName||'Complications and tips');qb.onclick=function(){wrap.style.display='none';quizBox.style.display='';quizBox.innerHTML='';[].forEach.call(top.children,function(b){b.setAttribute('aria-pressed',b===qb?'true':'false')});quiz(quizBox,cfg.quiz,cfg.quizName||'Complications and tips')};top.appendChild(qb)}
  function start(k){wrap.style.display='';quizBox.style.display='none';var P=cfg.procs[k];st={k:k,P:P,i:0,err:0,t:0,msg:'',cls:'info',drag:null,anim:null,done:false,f:{}};if(P.init)P.init(st);
   [].forEach.call(top.children,function(b,i){b.setAttribute('aria-pressed',keys[i]===k?'true':'false')});enter();panel()}
  function step(){return st.P.steps[st.i]}
  function enter(){var s=step();if(s&&s.enter)s.enter(st)}
  function say(t,c){st.msg=t;st.cls=c||'info'}
  function next(){st.i++;st.drag=null;if(st.i>=st.P.steps.length){st.done=true}else enter();panel()}
  function bad(t){st.err++;say(t,'no');panel()}
  st={};var api={say:say,next:next,bad:bad,panel:function(){panel()}};
  function panel(){var P=st.P;pan.innerHTML='<div class="ss-case">'+P.intro+'</div>';
   if(st.done){pan.appendChild(el('div',{'class':'ss-fb '+(st.err?'warn':'ok')},'<b>Procedure complete.</b> '+(st.err?st.err+' error'+(st.err>1?'s':'')+' on the way; read the notes and repeat.':'No errors.')+(P.tips?'<br><b>Tips:</b><ul style="margin:4px 0 0 18px">'+P.tips.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>':'')));
    var r=el('button',{'class':'ss-b pri',type:'button'},'Repeat');r.onclick=function(){start(st.k)};pan.appendChild(r);progress();return}
   var s=step();pan.appendChild(el('div',{'class':'ss-meta'},'Step '+(st.i+1)+' of '+P.steps.length+(st.err?' · errors so far: '+st.err:'')));
   pan.appendChild(el('p',{'class':'ss-h'},s.t));if(s.hint)pan.appendChild(el('p',{style:'font-size:14.5px;margin:0 0 6px'},s.hint));
   if(s.kind==='choice'){var o=el('div',{'class':'ss-opts'});pan.appendChild(o);var n=s.o.length,ord=s.o.map(function(_,k){return k}).filter(function(k){return k!==s.a});ord.splice(1+((st.i*2+keys.indexOf(st.k))%(n-1)),0,s.a);
    ord.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){if(k===s.a){say('<b>Correct.</b> '+s.e,'ok');if(s.after)s.after(st);next()}else{b.disabled=true;bad('<b>Not this.</b> '+((s.w&&s.w[k])||'Think about safety at this stage and choose again.'))}};o.appendChild(b)})}
   if(s.btns){var r2=el('div',{'class':'ss-row'});s.btns(st).forEach(function(b){if(!b)return;if(b.range){var lab=el('label',null,b.l);r2.appendChild(lab);var inp=el('input',{type:'range',min:b.min,max:b.max,step:b.step,value:b.v(st),'aria-label':b.l});var out=el('span',{'class':'ss-meta'},b.fmt(b.v(st)));inp.oninput=function(){b.set(st,+inp.value);out.textContent=b.fmt(+inp.value)};r2.appendChild(inp);r2.appendChild(out);return}
     var e=el('button',{'class':'ss-b'+(b.pri?' pri':''),type:'button','aria-pressed':b.on?'true':'false'},b.t);if(b.dis)e.disabled=true;e.onclick=function(){var res=b.f(st,api);if(res!==false)panel()};r2.appendChild(e)});pan.appendChild(r2)}
   if(st.msg)pan.appendChild(el('div',{'class':'ss-fb '+st.cls,'aria-live':'polite'},st.msg));progress()}
  function progress(){var P=st.P;pan.appendChild(el('ol',{'class':'ss-steps',style:'margin-top:10px'},P.steps.map(function(s,k){return '<li class="'+(k<st.i||st.done?'':'todo')+'">'+(k<st.i||st.done?s.s:(k===st.i?'<b>?</b>':'&nbsp;'))+'</li>'}).join('')))}
  function P2(e){return ptr(cv,e)}
  function down(e){if(!st||st.done)return;var s=step(),p=P2(e);if(!s)return;
   if(s.kind==='click'){var r=s.hit(p,st,api);if(r==='ok'){if(s.ok)say(s.ok(st),'ok');if(s.complete(st))next();else panel()}else if(r){bad(r)}if(e.cancelable)e.preventDefault();return}
   if(s.kind==='drag'){if(s.start(p,st)){st.drag={p0:p,p:p,t0:st.t,last:st.t,pause:0,path:[p]};if(e.cancelable)e.preventDefault()}else if(s.startBad){bad(s.startBad(p,st))}}}
  function move(e){if(!st||!st.drag)return;var s=step(),p=P2(e);var d=st.drag;var gap=st.t-d.last;if(gap>d.pause)d.pause=gap;d.last=st.t;d.p=p;d.path.push(p);if(s.move)s.move(p,st);if(e.cancelable)e.preventDefault()}
  function up(){if(!st||!st.drag)return;var s=step();var r=s.end(st,api);st.drag=null;if(r==='ok'){if(s.ok)say(s.ok(st),'ok');next()}else if(r){bad(r)}else panel()}
  cv.c.addEventListener('mousedown',down);cv.c.addEventListener('mousemove',move);window.addEventListener('mouseup',up);
  cv.c.addEventListener('touchstart',down,{passive:false});cv.c.addEventListener('touchmove',move,{passive:false});cv.c.addEventListener('touchend',up);
  var last=0;function loop(ts){var dt=last?Math.min(0.1,(ts-last)/1000):0;last=ts;if(st&&st.P){st.t+=dt;var s=step();if(s&&s.tick&&s.tick(st,dt,api))panel();if(root.isConnected){cv.x.clearRect(0,0,W,H);st.P.draw(cv.x,st,W,H)}}requestAnimationFrame(loop)}
  start(keys[0]);requestAnimationFrame(loop)}
 function sLabel(x,t,px,py,al){x.save();x.font='12px sans-serif';x.textAlign=al||'left';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText(t,px,py);x.fillStyle='#f2f5f9';x.fillText(t,px,py);x.restore()}
 /* ---------- Phakic IOL implantation ---------- */
 M.phakic=function(root){
  var CX=300,CY=205,K=25,LR=150;// 1 mm = 25 px; limbus radius 6 mm
  var LENS={icl:{name:'ICL (EVO / EVO+)',len:12.6,w:7,optic:5.5,feet:4,port:true,mat:'Collamer (collagen copolymer), plate haptic, central port 0.36 mm',sizes:'12.1, 12.6, 13.2, 13.7 mm',marks:'two orientation marks on the leading right and trailing left footplates'},
   ipcl:{name:'IPCL',len:12.75,w:7,optic:5.5,feet:6,port:true,mat:'hydrophilic acrylic, plate haptic with six points of contact, central hole',sizes:'11.0 to 14.0 mm in 0.25 mm steps',marks:'the manufacturer’s orientation marks (check the package insert)'},
   eye:{name:'Eyecryl Phakic',len:12.5,w:7,optic:5.2,feet:4,port:true,mat:'hydrophilic acrylic, plate haptic, central hole',sizes:'12.0 to 13.5 mm in 0.5 mm steps (check the current range)',marks:'the manufacturer’s orientation marks (check the package insert)'}};
  function eyeBase(x,W,H,pup){x.fillStyle='#0b0d10';x.fillRect(0,0,W,H);var sg=x.createRadialGradient(CX,CY,LR,CX,CY,280);sg.addColorStop(0,'#f1ebe2');sg.addColorStop(1,'#d9cfc2');x.fillStyle=sg;x.beginPath();x.arc(CX,CY,270,0,6.283);x.fill();
   x.strokeStyle='rgba(190,60,60,.35)';x.lineWidth=1.2;for(var v=0;v<26;v++){var a=v/26*6.283;x.beginPath();x.moveTo(CX+Math.cos(a)*265,CY+Math.sin(a)*265);x.quadraticCurveTo(CX+Math.cos(a+0.1)*210,CY+Math.sin(a+0.1)*210,CX+Math.cos(a)*LR*1.05,CY+Math.sin(a)*LR*1.05);x.stroke()}
   x.fillStyle='#120a06';x.beginPath();x.arc(CX,CY,LR,0,6.283);x.fill();return pup||70}
  function iris(x,pup,col){x.save();x.beginPath();x.arc(CX,CY,LR,0,6.283);x.arc(CX,CY,pup,6.283,0,true);x.clip();var g=x.createRadialGradient(CX,CY,pup,CX,CY,LR);g.addColorStop(0,col||'#6b4325');g.addColorStop(1,'#3d2414');x.fillStyle=g;x.fillRect(CX-LR,CY-LR,2*LR,2*LR);
   x.strokeStyle='rgba(20,10,4,.35)';x.lineWidth=1;for(var k=0;k<60;k++){var a=k/60*6.283;x.beginPath();x.moveTo(CX+Math.cos(a)*pup,CY+Math.sin(a)*pup);x.lineTo(CX+Math.cos(a)*LR,CY+Math.sin(a)*LR);x.stroke()}x.restore();
   x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=2;x.beginPath();x.arc(CX,CY,LR,0,6.283);x.stroke()}
  function inc(x,w,sup){var c=sup?-Math.PI/2:Math.PI;x.strokeStyle='rgba(120,40,30,.9)';x.lineWidth=4;x.beginPath();x.arc(CX,CY,LR+4,c-w/2,c+w/2);x.stroke();if(sup)sLabel(x,'superior tunnel incision',CX-60,CY-LR-14);else sLabel(x,'main incision (temporal)',CX-LR-120,CY-34)}
  function pcLens(x,st,alpha){var L=st.L,f=st.f,sc=f.scale==null?1:f.scale,rot=(f.rot||0)*Math.PI/180;x.save();x.translate(CX+(f.dx||0),CY);x.rotate(rot);x.scale(sc,sc);x.globalAlpha=alpha;
   var hl=L.len*K/2,hw=L.w*K/2;x.fillStyle='rgba(215,235,250,.28)';x.strokeStyle='rgba(235,245,255,.85)';x.lineWidth=1.6;
   x.beginPath();x.moveTo(-hl+18,-hw);x.lineTo(hl-18,-hw);x.quadraticCurveTo(hl,-hw,hl,-hw+18);x.lineTo(hl,hw-18);x.quadraticCurveTo(hl,hw,hl-18,hw);x.lineTo(-hl+18,hw);x.quadraticCurveTo(-hl,hw,-hl,hw-18);x.lineTo(-hl,-hw+18);x.quadraticCurveTo(-hl,-hw,-hl+18,-hw);x.closePath();x.fill();x.stroke();
   x.beginPath();x.arc(0,0,L.optic*K/2,0,6.283);x.stroke();if(L.port){x.beginPath();x.arc(0,0,3,0,6.283);x.stroke()}
   var fl=st.f.flip?-1:1;x.fillStyle='rgba(255,230,120,.95)';// orientation marks: leading right (+x,+y?) and trailing left as seen by the surgeon
   [[hl-14,-hw+12*fl],[-hl+14,hw-12*fl]].forEach(function(m){x.beginPath();x.arc(m[0],m[1],4,0,6.283);x.fill()});
   if(st.toric){x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;[-1,1].forEach(function(s){x.beginPath();x.moveTo(s*(L.optic*K/2+4),0);x.lineTo(s*(L.optic*K/2+16),0);x.stroke()})}
   x.restore()}
  function feet(st){var L=st.L,f=st.f,rot=(f.rot||0)*Math.PI/180,hl=L.len*K/2-10,hw=L.w*K/2-10,pts=L.feet===6?[[hl,-hw],[hl,hw],[-hl,-hw],[-hl,hw],[0,-hw-4],[0,hw+4]]:[[hl,-hw],[hl,hw],[-hl,-hw],[-hl,hw]];
   return pts.map(function(q){return {x:CX+q[0]*Math.cos(rot)-q[1]*Math.sin(rot),y:CY+q[0]*Math.sin(rot)+q[1]*Math.cos(rot)}})}
  function drawPC(x,st,W,H){var f=st.f,pup=eyeBase(x,W,H,f.miosis?40:70);
   x.fillStyle='rgba(200,180,150,.12)';x.beginPath();x.arc(CX,CY,pup,0,6.283);x.fill();
   var shown=f.phase>=1;if(shown&&f.tucked){pcLens(x,st,0.95)}
   iris(x,pup);
   if(shown){if(!f.tucked){pcLens(x,st,0.95)}else{var ft=feet(st);ft.forEach(function(q,k){if(!f.tuck[k]){x.save();x.globalAlpha=0.95;x.fillStyle='rgba(215,235,250,.5)';x.beginPath();x.arc(q.x,q.y,10,0,6.283);x.fill();x.restore()}})
     x.save();x.beginPath();x.arc(CX,CY,pup,0,6.283);x.clip();pcLens(x,st,0.95);x.restore();
     feet(st).forEach(function(q,k){if(!f.tuck[k]){x.fillStyle='rgba(215,235,250,.55)';x.strokeStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(q.x,q.y,11,0,6.283);x.fill();x.stroke()}})}}
   if(f.phase===0.5){var pr=Math.min(1,f.inj||0);x.save();x.translate(CX-LR+10+pr*130,CY);x.fillStyle='rgba(215,235,250,.5)';x.strokeStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(0,0,20+pr*120,8+pr*60,0,0,6.283);x.fill();x.stroke();x.restore()}
   inc(x,0.5);if(st.toric&&f.phase>=1){x.strokeStyle='rgba(120,220,255,.9)';x.setLineDash([6,5]);x.lineWidth=2;var a=st.axis*Math.PI/180;x.beginPath();x.moveTo(CX-Math.cos(a)*195,CY+Math.sin(a)*195);x.lineTo(CX+Math.cos(a)*195,CY-Math.sin(a)*195);x.stroke();x.setLineDash([]);sLabel(x,'planned axis '+st.axis+'°',CX+Math.cos(a)*150-30,CY-Math.sin(a)*150-12)}
   if(f.cart){x.fillStyle='rgba(200,210,220,.95)';x.fillRect(CX-LR-110,CY-7,110,14);sLabel(x,'cartridge',CX-LR-100,CY+26)}
   sLabel(x,'Surgeon’s view, right eye; 1 mm ≈ '+K+' px; original drawing',12,20);if(f.view)sLabel(x,f.view,12,H-12)}
  function vaultFig(x,st,W,H){var v=st.f.vault;x.fillStyle='#0b0d10';x.fillRect(0,0,W,H);sLabel(x,'Anterior segment OCT (cross-section, original drawing): vault = gap between the back of the phakic lens and the front of the natural lens',12,20);
   var yC=120,s=0.18;x.strokeStyle='#cfd8e3';x.lineWidth=3;x.beginPath();x.ellipse(300,yC+260,330,250,0,Math.PI*1.2,Math.PI*1.8);x.stroke();
   var lensTop=yC+250;x.fillStyle='rgba(200,200,190,.35)';x.beginPath();x.ellipse(300,lensTop+80,170,80,0,0,6.283);x.fill();x.strokeStyle='rgba(230,230,220,.9)';x.lineWidth=2;x.stroke();
   x.fillStyle='rgba(140,90,60,.8)';x.fillRect(60,lensTop-40,140,10);x.fillRect(400,lensTop-40,140,10);
   var pl=lensTop-v*s;x.strokeStyle='rgba(120,220,255,.95)';x.lineWidth=4;x.beginPath();x.moveTo(120,lensTop+8);x.quadraticCurveTo(300,pl-30,480,lensTop+8);x.stroke();
   x.strokeStyle='rgba(255,220,120,.9)';x.lineWidth=1;x.beginPath();x.moveTo(300,pl-14);x.lineTo(300,lensTop);x.stroke();sLabel(x,'vault',306,(pl+lensTop)/2);
   var ang=st.f.angle;sLabel(x,'Angle: '+ang,12,H-36);sLabel(x,'Measure on the OCT and grade it.',12,H-12)}
  var VC=[{v:520,a:'open, grade 3–4',g:0},{v:120,a:'open',g:1},{v:1350,a:'narrow; iris pushed forward',g:2},{v:640,a:'open',g:0},{v:210,a:'open',g:1},{v:980,a:'mildly narrowed',g:2}];
  function pcSteps(key){var L=LENS[key];return [
   {s:'Patient selection confirmed',kind:'choice',t:'Before the day of surgery, which set of findings makes this eye suitable?',o:['Stable refraction, anterior chamber depth (endothelium to lens) at or above the minimum for the lens (about 2.8–3.0 mm), endothelial count above the age-related minimum, open angle, no cataract or uveitis','Any myope over 18 who dislikes glasses','An eye with early cataract and a shallow chamber','An eye with a narrow angle if the cornea is thin'],a:0,e:'For the EVO ICL, labelling sets minimum endothelial counts by age and ACD; sizes come from white-to-white (or sulcus-to-sulcus) and ACD. Confirm with the manufacturer’s calculator.'},
   {s:'Pupil dilated, lens loaded',kind:'choice',t:'How is the '+L.name+' loaded into the cartridge?',o:['Right way up, checking '+L.marks+', with the lens bathed in viscoelastic or saline and no twist','Upside down, so it flips into place in the eye','Dry, to stop it slipping','Folded with the optic creased'],a:0,e:'A lens loaded upside down unfolds upside down and must be removed or flipped. '+L.name+': '+L.mat+'; sizes '+L.sizes+'.',after:function(st){st.f.cart=true;st.f.view='Pupil dilated; anterior chamber filled with cohesive viscoelastic'}},
   {s:'Injected and unfolded',kind:'act',t:'Inject the lens through the main incision.',hint:'Set a slow, steady injection speed, then press Inject. Watch it unfold.',
    btns:function(st){return [{range:1,l:'Speed',min:1,max:10,step:1,v:function(s){return s.f.spd||4},set:function(s,v){s.f.spd=v},fmt:function(v){return v<=4?'slow':(v<=7?'medium':'fast')}},{t:'Inject',pri:1,dis:st.f.phase>=0.5,f:function(s,api){s.f.phase=0.5;s.f.inj=0;s.f.flip=(s.f.spd||4)>7;s.f.cart=false;api.say('Injecting…')}}]},
    tick:function(st,dt,api){if(st.f.phase!==0.5)return;st.f.inj+=dt*0.6;if(st.f.inj>=1){st.f.phase=1;st.f.scale=1;st.f.tucked=false;if(st.f.flip){api.say('The lens shot in fast and opened with a twist. Check the marks!','warn')}else api.say('The lens unfolded slowly in the anterior chamber, in front of the iris.','ok');api.next();return true}}},
   {s:'Orientation checked',kind:'act',t:'Is the lens the right way up?',hint:'Look at the yellow orientation marks. Right way up: '+L.marks+' (as you look from above).',
    btns:function(st){return [{t:'Right way up',f:function(s,api){if(s.f.flip){api.bad('No: the marks are on the leading left and trailing right footplates, so it is upside down. An upside-down lens vaults badly and must be removed and reloaded.');s.f.flip=false;s.f.view='Lens removed, reloaded and re-injected the right way up';return}api.say('<b>Correct.</b> Marks on the leading right and trailing left.','ok');api.next();return false}},
     {t:'Upside down',f:function(s,api){if(!s.f.flip){api.bad('Look again: the marks are on the leading right and trailing left footplates. It is the right way up.');return}s.f.flip=false;s.f.view='Lens removed, reloaded and re-injected the right way up';api.say('<b>Correct.</b> It was upside down; it has been removed, reloaded and re-injected the right way up.','ok');api.next();return false}}]}},
   {s:'Footplates under the iris',kind:'click',t:'Tuck each footplate under the iris.',hint:'Click each footplate with the manipulator (one at a time). Never press on the optic: it can touch the natural lens and cause a cataract.',
    enter:function(st){st.f.tucked=true;st.f.tuck=feet(st).map(function(){return false})},
    hit:function(p,st){var d=Math.hypot(p.x-CX-(st.f.dx||0),p.y-CY);if(d<st.L.optic*K/2+8)return 'Do not touch the optic: pressure on the centre of the lens can damage the natural lens. Work on the footplates at the edges.';var ft=feet(st),hit=-1;ft.forEach(function(q,k){if(Math.hypot(p.x-q.x,p.y-q.y)<22)hit=k});if(hit<0)return null;if(st.f.tuck[hit])return null;st.f.tuck[hit]=true;return 'ok'},
    ok:function(st){var n=st.f.tuck.filter(Boolean).length;return n+' of '+st.f.tuck.length+' footplates under the iris.'},complete:function(st){return st.f.tuck.every(Boolean)}},
   {s:'Toric axis aligned',kind:'drag',t:'Toric lens: rotate it to the planned axis.',hint:'Drag around the lens to rotate it until the white marks lie on the blue dashed line (within 5°). Rotate gently with the footplates under the iris.',
    enter:function(st){if(!st.toric){st.f.skipT=true}},
    start:function(p,st){if(!st.toric)return false;st.f.a0=Math.atan2(-(p.y-CY),p.x-CX)*180/Math.PI;st.f.r0=st.f.rot;return true},
    move:function(p,st){var a=Math.atan2(-(p.y-CY),p.x-CX)*180/Math.PI;st.f.rot=st.f.r0-(a-st.f.a0)},
    end:function(st){var d=((-st.f.rot-st.axis)%180+270)%180-90;return Math.abs(d)<=5?'ok':null},ok:function(){return 'Aligned within 5°.'},
    tick:function(st,dt,api){if(!st.toric&&st.f.skipT){st.f.skipT=false;api.say('Spherical lens: no rotation needed.','ok');api.next();return true}}},
   {s:'Viscoelastic removed; port checked',kind:'choice',t:'Before closing, what about the viscoelastic and an iridotomy?',o:['Remove all the viscoelastic (including behind the lens); with a central-port or central-hole design a peripheral iridotomy is usually not needed','Leave viscoelastic in to keep the chamber deep','Always do two surgical iridectomies even with a central port','Skip checking the pressure'],a:0,e:'Retained viscoelastic causes pressure spikes in the first hours. Central-port lenses (EVO ICL, IPCL and Eyecryl designs with a central hole) were designed to avoid the need for a preoperative iridotomy; older ICLs without a port needed one.',after:function(st){st.f.view='Chamber washed; pupil constricted; wounds hydrated'}},
   {s:'Vault graded',kind:'act',t:'Two hours and one week after surgery: grade the vault.',hint:'Ideal vault is about 250–750 µm (one guide: about 0.5–1.5 times the central corneal thickness).',enter:function(st){var c=VC[(st.k.length+st.i)%VC.length];st.f.vault=c.v;st.f.angle=c.a;st.f.g=c.g;st.f.view='';st.fig='vault'},
    btns:function(st){return [['Low (under about 250 µm)',1],['Ideal (about 250–750 µm)',0],['High (over about 750–1000 µm)',2]].map(function(o){return {t:o[0],f:function(s,api){if(o[1]!==s.f.g){api.bad('Measure again: the vault here is about '+s.f.vault+' µm.');return}
      var m=['Ideal: routine follow-up of vault, pressure, endothelium and lens.','Low vault: watch for anterior subcapsular cataract (less of a problem with central-port designs); if very low or the lens is opacifying, exchange for a larger size.','High vault with a narrowed angle: check pressure and angle; observe if stable, or rotate the lens vertically/obliquely or exchange for a smaller size if the angle closes or pressure rises.'][o[1]];api.say('<b>Correct.</b> '+m,'ok');api.next();return false}}})}}]}
  var IC=[{s:'Patient selected',kind:'choice',t:'Which eye suits an iris-claw (Artisan/Verisyse) lens?',o:['Anterior chamber depth (epithelium to lens) of at least about 3.2 mm, healthy endothelium, a round, reactive pupil and a normal iris; stable myopia (or hyperopia/toric models)','A shallow chamber with a peaked pupil','Any eye with endothelial cells under 2000','An eye with chronic uveitis'],a:0,e:'The lens has a fixed overall length of 8.5 mm with a 5 or 6 mm optic, so no sizing is needed; the chamber depth and endothelium matter most.'},
   {s:'Pupil constricted',kind:'choice',t:'How do you prepare the pupil?',o:['Constrict it (pilocarpine) to protect the natural lens and give an iris surface for enclavation','Dilate it fully','Leave it as it is','Constrict one eye and dilate the other'],a:0,e:'The opposite of a posterior chamber phakic lens, which needs a dilated pupil.',after:function(st){st.f.miosis=true}},
   {s:'Incisions made',kind:'choice',t:'Incisions for the rigid PMMA lens?',o:['A superior corneoscleral or corneal tunnel of about 5.2–6.2 mm (for the 5 or 6 mm optic) and two side ports aimed at the enclavation sites','A 2.2 mm clear corneal incision only','No side ports','A single paracentesis'],a:0,e:'The foldable Artiflex/Veriflex goes through a smaller (about 3.2 mm) incision. Close the large wound with sutures.'},
   {s:'Lens inserted and centred',kind:'act',t:'Insert the lens and rotate it so the claws lie horizontally at 3 and 9 o’clock.',btns:function(st){return [{t:'Insert and rotate',pri:1,f:function(s,api){s.f.claw=true;s.f.enc=[false,false];api.say('Lens in the chamber, centred over the pupil, claws at 3 and 9 o’clock.','ok');api.next();return false}}]}},
   {s:'Iris enclavated',kind:'click',t:'Enclavate the iris into each claw.',hint:'Click the mid-peripheral iris just beside each claw (not at the pupil edge and not at the root).',
    hit:function(p,st){var r=Math.hypot(p.x-CX,p.y-CY),a=Math.atan2(p.y-CY,p.x-CX);var side=Math.cos(a)>0?0:1;if(Math.abs(Math.sin(a))>0.4)return null;if(r<62)return 'Too close to the pupil edge: enclavating there distorts the pupil and the claw can slip.';if(r>128)return 'Too peripheral: the iris root bleeds and is thin; use the mid-periphery.';if(st.f.enc[side])return null;st.f.enc[side]=true;return 'ok'},
    ok:function(st){return st.f.enc.filter(Boolean).length+' of 2 claws enclavated.'},complete:function(st){return st.f.enc.every(Boolean)}},
   {s:'Iridotomy and closure',kind:'choice',t:'What completes the operation?',o:['A peripheral iridectomy or iridotomy (to prevent pupil block), remove the viscoelastic, suture the wound and check centration','No iridotomy is needed for an iris-claw lens','Leave the viscoelastic','Leave the wound unsutured'],a:0,e:'Long term: monitor the endothelium (lens-endothelium distance), the pupil and claw fixation; disenclavation after trauma needs re-enclavation.'}];
  function drawIC(x,st,W,H){var f=st.f,pup=eyeBase(x,W,H,f.miosis?42:70);iris(x,pup);inc(x,0.9,true);
   if(f.claw){x.save();x.fillStyle='rgba(215,235,250,.3)';x.strokeStyle='rgba(235,245,255,.9)';x.lineWidth=1.8;x.beginPath();x.arc(CX,CY,3*K,0,6.283);x.fill();x.stroke();
    [-1,1].forEach(function(s,k){var cx=CX+s*3.9*K;x.beginPath();x.moveTo(CX+s*3*K,CY-18);x.quadraticCurveTo(cx,CY-26,cx+s*10,CY-6);x.lineTo(cx+s*10,CY+6);x.quadraticCurveTo(cx,CY+26,CX+s*3*K,CY+18);x.stroke();
     if(f.enc&&f.enc[k]){x.fillStyle='rgba(120,75,45,1)';x.strokeStyle='rgba(60,35,20,1)';x.lineWidth=1.5;x.beginPath();x.ellipse(cx+s*4,CY,10,7,0,0,6.283);x.fill();x.stroke();x.strokeStyle='rgba(235,245,255,.9)';x.lineWidth=1.8}});x.restore()}
   sLabel(x,'Surgeon’s view; iris-claw lens (8.5 mm long, 6 mm optic); original drawing',12,20)}
  var Q=[{q:'Six hours after an ICL, pressure is 42 mmHg and the chamber is deep with a central-port lens. Most likely cause?',o:['Retained viscoelastic','Pupil block','Malignant glaucoma','Steroid response'],a:0,e:'Early spikes are usually from viscoelastic; release fluid from the side port and give pressure-lowering drugs. Pupil block is rare with a central port.'},
   {q:'A lens without a central port and no iridotomy: the iris bulges forward and the chamber is shallow peripherally on day 1. Cause and treatment?',o:['Pupil block: laser or surgical iridotomy','Retained viscoelastic: wait','Low vault: exchange','Normal'],a:0,e:'This is why port-less designs and iris-claw lenses need an iridotomy.'},
   {q:'Vault 80 µm at 1 month with a new anterior subcapsular opacity in line with the lens.',o:['Exchange for a larger size (or remove and consider lens surgery if the cataract is significant)','Observe for 10 years','Rotate the lens 180°','Laser iridotomy'],a:0,e:'Low vault with lens opacity is an indication to act.'},
   {q:'Toric phakic lens: 25° off axis on day 1 with residual astigmatism.',o:['Rotate it back to the planned axis early','Leave it','Exchange for a spherical lens','Give glasses for life'],a:0,e:'Check the vault too: misalignment with low vault suggests undersizing (exchange for a larger lens); otherwise realign.'},
   {q:'Iris-claw lens: one claw has come free after a blow to the eye.',o:['Re-enclavate the iris into the claw surgically','Observe','Laser the claw','Give steroid drops only'],a:0,e:'A dislocated rigid lens can damage the endothelium.'},
   {q:'Which test must be repeated regularly for life after a phakic lens?',o:['Endothelial cell count (specular microscopy), with vault or lens–endothelium distance, pressure and lens clarity','Schirmer test','Colour vision','Corneal sensation'],a:0,e:'Explant if there is progressive endothelial loss.'}];
  var procs={};
  ['icl','ipcl','eye'].forEach(function(k){[false,true].forEach(function(tor){procs[k+(tor?'t':'')]={name:LENS[k].name+(tor?' toric':''),intro:'<b>'+LENS[k].name+(tor?' toric':'')+'.</b> '+LENS[k].mat+'. Sizes: '+LENS[k].sizes+'. Myope, −9.00 D'+(tor?' with 2.50 D of astigmatism (planned axis 15°)':'')+'; temporal approach.',
    init:function(st){st.L=LENS[k];st.toric=tor;st.axis=15;st.f.rot=tor?-40:0;st.f.phase=0;st.f.tuck=[]},steps:pcSteps(k),draw:function(x,st,W,H){if(st.fig==='vault')vaultFig(x,st,W,H);else drawPC(x,st,W,H)},
    tips:['Size from white-to-white (or sulcus-to-sulcus) and ACD with the manufacturer’s calculator; check the result against your own vault outcomes.','Load carefully and inject slowly: most upside-down lenses come from fast injection.','Never press on the optic; work on the footplates.','Remove all viscoelastic; check the pressure at 1–3 hours.','Follow the vault, pressure, lens and endothelium for life.']}})});
  procs.artisan={name:'Iris-claw (Artisan/Verisyse)',intro:'<b>Iris-claw lens.</b> One-piece PMMA, fixed 8.5 mm length, 5 or 6 mm optic; enclavated on the mid-peripheral iris. Myope, −14.00 D.',init:function(st){st.f={}},steps:IC,draw:drawIC,
   tips:['No sizing needed, but the anterior chamber must be deep enough.','Constrict the pupil before insertion.','Enclavate mid-peripheral iris symmetrically so the optic is centred.','Do a peripheral iridotomy and suture the large wound.','Monitor the endothelium for life.']};
  taskSim(root,{procs:procs,quiz:Q,quizName:'Complications quiz',note:'Choose a lens at the top; each has its own steps. A teaching model: original drawings; sizes and features summarised from published data and labelling (check the current package insert).'})};

 /* ---------- Corneal refractive surgery: LASIK (microkeratome or femtosecond), PRK, SMILE, SILK ---------- */
 M.kerato=function(root){
  var CX=230,CY=200,K=24,CR=138,OZ=6.5,CCT=540,SE=-5,DEPTH=Math.round(Math.abs(SE)*OZ*OZ/3);
  function grid(r){var g=[];for(var x=-r;x<=r;x+=12)for(var y=-r;y<=r;y+=12)if(x*x+y*y<=r*r)g.push({x:x,y:y,c:false});return g}
  function cover(st,key,p,rad){var G=st.f[key];if(!G)return;G.forEach(function(q){if(!q.c&&Math.hypot(CX+q.x-p.x,CY+q.y-p.y)<rad)q.c=true})}
  function coverSeg(st,key,p,rad){var d=st.drag,a=d&&d.path.length>1?d.path[d.path.length-2]:p,n=Math.max(1,Math.ceil(Math.hypot(p.x-a.x,p.y-a.y)/6));for(var i=0;i<=n;i++)cover(st,key,{x:a.x+(p.x-a.x)*i/n,y:a.y+(p.y-a.y)*i/n},rad)}
  function frac(st,key){var G=st.f[key];return G.filter(function(q){return q.c}).length/G.length}
  function eye(x,st,W,H){x.fillStyle='#0b0d10';x.fillRect(0,0,W,H);var sg=x.createRadialGradient(CX,CY,CR,CX,CY,195);sg.addColorStop(0,'#f1ebe2');sg.addColorStop(1,'#d5cabd');x.fillStyle=sg;x.beginPath();x.arc(CX,CY,190,0,6.283);x.fill();
   var g=x.createRadialGradient(CX,CY,40,CX,CY,CR);g.addColorStop(0,'#3a2516');g.addColorStop(0.3,'#6b4325');g.addColorStop(1,'#2c1a0e');x.fillStyle=g;x.beginPath();x.arc(CX,CY,CR,0,6.283);x.fill();
   var px=CX+(st.f.eyeDx||0),py=CY+(st.f.eyeDy||0);x.fillStyle='#050505';x.beginPath();x.arc(px,py,40,0,6.283);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(px+6,py-6,3,0,6.283);x.fill();
   if(st.f.ring){x.strokeStyle='rgba(170,180,190,.95)';x.lineWidth=12;x.beginPath();x.arc(CX,CY,CR+18,0,6.283);x.stroke();sLabel(x,st.f.ringLab||'suction ring',CX+CR-20,CY-CR-8)}}
  function section(x,st,W,H){var P=st.P,x0=W-215,y0=H-150,w=200,s=0.22;x.fillStyle='rgba(15,20,27,.92)';x.fillRect(x0-8,y0-22,w+16,165);sLabel(x,'Cross-section (µm)',x0,y0-8);
   var layers=P.layers(st),y=y0;layers.forEach(function(L){var h=Math.max(6,L.t*s);x.fillStyle=L.c;x.fillRect(x0,y,w,h);sLabel(x,L.n+' '+L.t,x0+4,y+h/2+4);y+=h});
   var m=P.metrics(st);sLabel(x,m,x0,y0+138)}
  function tracker(x,st){if(!st.f.abl)return;var pr=st.f.abl;x.save();x.beginPath();x.arc(CX+(st.f.offX||0),CY,OZ/2*K,0,6.283);x.clip();x.fillStyle='rgba(120,200,255,'+(0.08+0.25*pr)+')';x.fillRect(0,0,600,420);x.restore();
   x.strokeStyle=st.f.jump?'rgba(255,80,80,.95)':'rgba(120,255,140,.9)';x.lineWidth=2;var px=CX+(st.f.eyeDx||0),py=CY;x.beginPath();x.moveTo(px-50,py);x.lineTo(px+50,py);x.moveTo(px,py-50);x.lineTo(px,py+50);x.stroke();x.beginPath();x.arc(CX,CY,OZ/2*K,0,6.283);x.setLineDash([5,4]);x.stroke();x.setLineDash([]);
   sLabel(x,'Ablation '+Math.round(pr*100)+'%'+(st.f.paused?' · PAUSED':'')+(st.f.jump?' · eye moved!':''),12,40)}
  function flap(x,st){var f=st.f.flap;if(!f)return;var r=4.5*K,sup=st.f.sup,h0=sup?-Math.PI/2:0;/* hinge: nasal = right, superior = top */
   if(f==='cut'||f==='down'){x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.5;x.beginPath();x.arc(CX,CY,r,h0+0.55,h0+5.73);x.stroke();if(f==='down'&&st.f.striae){x.strokeStyle='rgba(255,255,255,.4)';[-20,0,20].forEach(function(d){x.beginPath();x.moveTo(CX-60,CY+d);x.lineTo(CX+40,CY+d-8);x.stroke()})}}
   if(f==='lifted'){x.fillStyle='rgba(230,225,215,.55)';x.strokeStyle='rgba(255,255,255,.8)';x.beginPath();if(sup)x.ellipse(CX,CY-r-24,r*0.95,38,0,0,6.283);else x.ellipse(CX+r+38,CY,40,r*0.95,0,0,6.283);x.fill();x.stroke();if(sup)sLabel(x,'flap folded over the superior hinge',CX+r*0.95+8,CY-r-20);else sLabel(x,'flap folded over the nasal hinge',CX+r-30,CY-r-14);x.strokeStyle='rgba(255,255,255,.3)';x.beginPath();x.arc(CX,CY,r,0,6.283);x.stroke()}}
  function epi(x,st){var G=st.f.epi;if(!G)return;x.fillStyle='rgba(235,240,245,.35)';G.forEach(function(q){if(!q.c){x.beginPath();x.arc(CX+q.x,CY+q.y,8,0,6.283);x.fill()}});x.strokeStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(CX,CY,4.25*K,0,6.283);x.stroke()}
  function lent(x,st){if(!st.f.lent)return;var r=OZ/2*K;if(!st.f.out){x.strokeStyle='rgba(255,255,255,.7)';x.setLineDash([4,4]);x.lineWidth=1.5;x.beginPath();x.arc(CX,CY,r,0,6.283);x.stroke();x.setLineDash([]);x.strokeStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(CX,CY,3.75*K,0,6.283);x.stroke()}
   var ia=-2.1,ir=3.75*K;x.strokeStyle=st.f.inc?'rgba(255,210,120,.95)':'rgba(255,210,120,.5)';x.lineWidth=st.f.inc?4:2;x.beginPath();x.arc(CX,CY,ir,ia-0.25,ia+0.25);x.stroke();if(!st.f.inc)sLabel(x,'planned incision',CX+Math.cos(ia)*ir-40,CY+Math.sin(ia)*ir-12);
   ['ant','post'].forEach(function(k,i){var G=st.f[k];if(!G)return;x.fillStyle=i?'rgba(120,200,255,.12)':'rgba(255,200,120,.12)';G.forEach(function(q){if(q.c){x.beginPath();x.arc(CX+q.x,CY+q.y,8,0,6.283);x.fill()}})});
   if(st.f.out){x.fillStyle='rgba(240,240,230,.85)';x.beginPath();x.ellipse(CX+CR+90,CY-110,38,30,0.3,0,6.283);x.fill();sLabel(x,'lenticule spread out: edges complete?',CX+CR+10,CY-60)}}
  function draw(x,st,W,H){eye(x,st,W,H);epi(x,st);flap(x,st);lent(x,st);tracker(x,st);section(x,st,W,H);sLabel(x,st.P.name+' · right eye, surgeon’s view; original drawing',12,20)}
  var lasikLayers=function(st){var ft=st.f.ft||110;return [{n:'flap',t:ft,c:'rgba(230,200,170,.9)'},{n:'ablation',t:DEPTH,c:'rgba(120,200,255,.85)'},{n:'residual bed',t:CCT-ft-DEPTH,c:'rgba(200,160,130,.9)'}]};
  var lasikMet=function(st){var ft=st.f.ft||110;return 'RSB '+(CCT-ft-DEPTH)+' µm · PTA '+Math.round((ft+DEPTH)/CCT*100)+'%'};
  function screen(proc){return {s:'Eye screened and plan checked',kind:'choice',t:'Patient: 26 years, −5.00 D stable for 2 years, CCT '+CCT+' µm, normal tomography. Planned optical zone '+OZ+' mm; ablation about '+DEPTH+' µm (Munnerlyn estimate D × OZ² / 3). Is '+proc+' reasonable?',
   o:['Yes: normal tomography, residual stromal bed well above 300 µm and percent tissue altered under 40%','No: every −5.00 D eye needs a phakic IOL','No: CCT must be over 600 µm','Yes, even if tomography showed inferior steepening'],a:0,e:'Screening rules: abnormal topography or tomography, thin corneas, young age, high myopia, residual stromal bed under about 300 µm and PTA (flap or cap + ablation) / CCT of 40% or more raise ectasia risk. Use the planner page for your own numbers.'}}
  function ablStep(){return {s:'Ablation centred',kind:'act',t:'Excimer ablation with the eye tracker on.',hint:'Ask the patient to look at the fixation light, then start. If the eye makes a large jump (red cross), pause at once, re-centre and resume.',
   btns:function(st){return [{t:st.f.ablOn?'Running…':'Start laser',pri:1,dis:st.f.ablOn,f:function(s){s.f.ablOn=true;s.f.abl=s.f.abl||0;s.f.jumpAt=0.4}},{t:'Pause',dis:!st.f.ablOn||st.f.paused,f:function(s,api){s.f.paused=true;if(s.f.jump){api.say('Paused in time. Re-centre on the pupil and resume.','ok')}else api.say('Paused.','info')}},{t:'Re-centre and resume',dis:!st.f.paused,f:function(s){s.f.paused=false;s.f.jump=false;s.f.eyeDx=0}}]},
   tick:function(st,dt,api){if(!st.f.ablOn||st.f.paused)return;st.f.abl=Math.min(1,st.f.abl+dt/7);
    if(!st.f.jumped&&st.f.abl>st.f.jumpAt){st.f.jumped=true;st.f.jump=true;st.f.eyeDx=34;st.f.jT=0;return true}
    if(st.f.jump){st.f.jT+=dt;if(st.f.jT>1.2){st.f.jump=false;st.f.offX=10;st.f.eyeDx=0;api.bad('The eye moved and the laser was not paused: the tracker cannot follow a large jump, so part of the ablation is decentred. Always keep a finger on the pause.');return true}}
    if(st.f.abl>=1){st.f.ablOn=false;api.say('Ablation complete.','ok');api.next();return true}}}}
  function ldrag(fromLeft,okMsg,startBad){return {kind:'drag',start:function(p,st){var r=4.5*K,inLeft=p.x<CX-r*0.5&&Math.abs(p.y-CY)<r;var inRight=p.x>CX+r*0.4&&Math.abs(p.y-CY)<r+40;return fromLeft?inLeft:inRight},
   startBad:function(p,st){return startBad},end:function(st){var d=st.drag;var dx=d.p.x-d.p0.x;if(fromLeft?dx>150:dx<-150)return 'ok';return null},ok:function(){return okMsg}}}
  function vdrag(up,okMsg,startBad){return {kind:'drag',start:function(p,st){var r=4.5*K;return Math.abs(p.x-CX)<r+20&&(up?p.y>CY+r*0.4&&p.y<CY+r+40:p.y<CY-r*0.4)},
   startBad:function(){return startBad},end:function(st){var dy=st.drag.p.y-st.drag.p0.y;return (up?dy<-130:dy>130)?'ok':null},ok:function(){return okMsg}}}
  var LQ=[{q:'Day 1 after LASIK: fine wavy lines across the visual axis, vision 6/12.',o:['Flap striae: lift, refloat and stretch the flap promptly','Normal: wait a month','DLK: steroids only','Ectasia'],a:0,e:'Visually significant striae should be treated early, before they become fixed.'},
   {q:'Day 2: white granular haze confined to the interface, spreading from the periphery to the centre.',o:['Diffuse lamellar keratitis: intensive topical steroids; lift and irrigate for stage 3–4','Infection: always start antifungals','Epithelial ingrowth','Normal healing'],a:0,e:'Distinguish from infectious keratitis (focal, painful, anterior chamber reaction, culture). Pressure-induced interface fluid (from steroid response) looks similar and needs pressure lowering, not more steroid.'},
   {q:'A buttonhole appears during the microkeratome pass.',o:['Lay the flap back, do not ablate, and plan surface ablation (PRK) months later','Ablate through the hole','Cut a deeper flap at once','Remove the flap'],a:0,e:'Ablating a buttonhole causes scarring and irregular astigmatism.'},
   {q:'Free cap after the microkeratome pass.',o:['Place it epithelium-up in a moist chamber, ablate if the bed is regular, then replace it using the alignment marks','Discard it','Replace it upside down','Suture it immediately without alignment'],a:0,e:'Pre-op corneal marks are essential to realign a free cap.'},
   {q:'Grey cells nested at the flap edge 3 months later, growing towards the centre.',o:['Epithelial ingrowth: lift the flap and scrape (with flap suturing or glue if recurrent) if progressive or threatening vision','Ignore always','Laser it with the excimer','Antibiotics'],a:0,e:'Small, stable peripheral ingrowth can be watched.'},
   {q:'Progressive steepening and thinning a year after LASIK.',o:['Post-LASIK ectasia: corneal cross-linking; rigid or scleral lenses for vision','More LASIK','Observation only','Phakic IOL immediately'],a:0,e:'Prevention is better screening: tomography, PTA and residual bed.'},
   {q:'PRK at 3 months: reticular subepithelial haze reducing vision after a deep ablation.',o:['Topical steroids; if persistent, PTK with mitomycin C','Repeat PRK without MMC','Nothing ever helps','Contact lenses only'],a:0,e:'Mitomycin C 0.02% during higher-correction PRK reduces haze.'},
   {q:'SMILE: suction is lost during the lenticule cut.',o:['Stop; follow the platform’s restart rules (in many cases the lenticule cut is not resumed and LASIK or PRK is planned later)','Continue without suction','Re-dock and cut at a different depth without checking','Pull the lenticule out anyway'],a:0,e:'Suction loss during the cap or side cut can usually be restarted; know your platform’s guidance.'},
   {q:'After SMILE extraction, the lenticule edge looks incomplete.',o:['Look for and remove the retained fragment before ending','Leave it','Apply a bandage lens only','Laser it'],a:0,e:'Retained lenticule tissue causes irregular astigmatism.'},
   {q:'Why is SMILE or SILK sometimes preferred to LASIK?',o:['No flap (small incision): fewer cut corneal nerves and no flap complications; often less dry eye early on','It corrects every refraction','No screening is needed','It removes no tissue'],a:0,e:'Enhancements are less straightforward than LASIK (often PRK on the cap or a CIRCLE-type conversion).'}];
  var post={s:'Post-operative care given',kind:'choice',t:'Post-operative care?',o:['Topical antibiotic and steroid, lubricants, a shield at night, no rubbing; review on day 1 and day 7','No drops','Oral steroids only','Patch for a week'],a:0,e:'Day 1: look for striae, DLK, epithelial defects and infection.'};
  var procs={
   lmk:{name:'LASIK (microkeratome, nasal hinge)',intro:'<b>LASIK with a linear microkeratome</b> (such as the Moria One Use-Plus), nasal hinge, intended flap 110 µm. Nose on the right.',layers:lasikLayers,metrics:lasikMet,init:function(st){st.f.ft=110},
    steps:[screen('LASIK'),
     {s:'Suction on and confirmed',kind:'act',t:'Place the suction ring and confirm suction before cutting.',btns:function(st){return [{t:'Apply suction',pri:1,dis:st.f.ring,f:function(s,api){s.f.ring=true;api.say('Ring on, suction applied.')}},{t:'Confirm suction pressure',dis:!st.f.ring,f:function(s,api){api.say('<b>Good.</b> The patient’s vision dims, the eye is firm, and the ring does not move: suction is adequate.','ok');api.next();return false}},{t:'Start the pass now',dis:!st.f.ring,f:function(s,api){api.bad('Confirm suction first: low pressure gives thin, irregular or buttonholed flaps.')}}]}},
     (function(){var d={s:'Flap cut',kind:'drag',t:'Make the microkeratome pass.',hint:'Drag from the temporal side (left) across the cornea to the hinge side (right) in one smooth movement. Do not stop half-way.',
      start:function(p,st){return p.x<CX-CR*0.6&&Math.abs(p.y-CY)<CR},startBad:function(){return 'Start the pass on the temporal side (left of the cornea).'},
      end:function(st){var d=st.drag;if(d.p.x-d.p0.x<200)return null;if(d.pause>0.6){st.f.flap='cut';return 'You stopped mid-pass: this gives an irregular flap (a “stop” ridge). A smooth, continuous pass is essential.'}st.f.flap='cut';st.f.ring=false;return 'ok'},ok:function(){return 'Smooth pass: a 9 mm flap with a nasal hinge.'}};return d})(),
     (function(){var d=ldrag(true,'Flap lifted and reflected onto the nasal hinge.','Lift from the edge opposite the hinge (temporal, on the left).');d.s='Flap lifted';d.t='Lift the flap.';d.hint='Drag from the temporal flap edge (left) towards the hinge (right).';var e=d.end;d.end=function(st){var r=e(st);if(r==='ok')st.f.flap='lifted';return r};return d})(),
     ablStep(),
     (function(){var d=ldrag(false,'Flap replaced.','Start on the folded flap (right) and float it back.');d.s='Flap replaced';d.t='Float the flap back into place.';d.hint='Drag from the folded flap (right) back over the bed (to the left).';var e=d.end;d.end=function(st){var r=e(st);if(r==='ok'){st.f.flap='down';st.f.striae=true}return r};return d})(),
     {s:'Interface checked',kind:'choice',t:'You see a few fine lines in the flap and an uneven gutter.',o:['Irrigate the interface, realign the flap so the gutters are even, smooth it from the hinge outwards and wait for it to adhere','Leave it; striae always vanish','Press hard on the centre','Lift and discard the flap'],a:0,e:'Even gutters and a smooth flap prevent striae; check again at the slit lamp before the patient leaves.',after:function(st){st.f.striae=false}},post],
    tips:['Confirm suction before every pass; abort if the ring moves.','Make one smooth pass; stopping causes a ridge.','Keep a finger on the pause during ablation.','Check gutters and striae before the patient leaves and on day 1.']},
   lfs:{name:'LASIK (femtosecond, superior hinge)',intro:'<b>Femtosecond LASIK</b>, 9 mm flap, 110 µm, superior hinge. The laser can also place the hinge on the nasal side. Top of the eye at the top.',layers:lasikLayers,metrics:lasikMet,init:function(st){st.f.ft=110;st.f.sup=true},
    steps:[screen('femtosecond LASIK'),
     {s:'Docked and flap cut',kind:'act',t:'Dock the interface, check centration and the meniscus or applanation, then fire the femtosecond laser.',btns:function(st){return [{t:'Dock and centre',pri:1,dis:st.f.ring,f:function(s,api){s.f.ring=true;s.f.ringLab='patient interface';api.say('Docked; the pupil is centred and applanation is even.')}},{t:'Fire laser',dis:!st.f.ring,f:function(s,api){s.f.flap='cut';s.f.ring=false;api.say('Flap cut. A little opaque bubble layer (OBL) is visible at the edge.','ok');api.next();return false}}]}},
     {s:'OBL handled',kind:'choice',t:'There is opaque bubble layer over part of the bed.',o:['Lift the flap gently; most OBL clears within minutes; wait for it to clear before tracking if it blocks the pupil view','Ablate through it immediately whatever the tracking','Cut a second flap','Abandon surgery'],a:0,e:'Dense OBL can interfere with the eye tracker and iris registration.'},
     (function(){var d=vdrag(true,'Flap dissected along the lamellar plane and reflected onto the superior hinge.','Start at the edge opposite the hinge (inferior, at the bottom).');d.s='Flap lifted';d.t='Open the side cut and lift the flap.';d.hint='Drag from the inferior edge (bottom) up towards the hinge (top).';var e=d.end;d.end=function(st){var r=e(st);if(r==='ok')st.f.flap='lifted';return r};return d})(),
     ablStep(),
     (function(){var d=vdrag(false,'Flap replaced; gutters even.','Start on the folded flap (top).');d.s='Flap replaced';d.t='Replace the flap.';d.hint='Drag from the folded flap (top) down over the bed.';var e=d.end;d.end=function(st){var r=e(st);if(r==='ok')st.f.flap='down';return r};return d})(),post],
    tips:['Centre the dock carefully; decentred flaps limit the ablation zone.','Let OBL clear before ablation if it affects tracking.','Femtosecond flaps have fewer buttonholes and free caps, but watch for DLK and transient light sensitivity.']},
   prk:{name:'PRK',intro:'<b>PRK (surface ablation)</b>: epithelium removed, no flap. Same eye (CCT '+CCT+' µm).',layers:function(){return [{n:'epithelium removed',t:50,c:'rgba(240,240,240,.6)'},{n:'ablation',t:DEPTH,c:'rgba(120,200,255,.85)'},{n:'residual stroma',t:CCT-50-DEPTH,c:'rgba(200,160,130,.9)'}]},metrics:function(){return 'Residual stroma '+(CCT-50-DEPTH)+' µm'},init:function(st){st.f.epi=grid(4.25*K)},
    steps:[{s:'Indication confirmed',kind:'choice',t:'When is PRK preferred over LASIK?',o:['Thinner corneas, epithelial basement membrane disease, contact sports or risk of trauma, previous flap problems','Always, because recovery is faster','Only for hyperopia over +6 D','Never'],a:0,e:'PRK keeps more stroma but recovery is slower and painful for a few days.'},
     {s:'Epithelium removed',kind:'drag',t:'Remove the epithelium over the treatment zone.',hint:'Alcohol 20% in a well for about 20–40 seconds, then sweep the loosened epithelium off. Drag across the zone until it is all clear (or choose transepithelial ablation on some lasers).',
      start:function(p,st){return Math.hypot(p.x-CX,p.y-CY)<CR},move:function(p,st){coverSeg(st,'epi',p,18)},end:function(st){return frac(st,'epi')>0.92?'ok':null},ok:function(){return 'Epithelium cleared over 8.5 mm; edges neat.'}},
     ablStep(),
     {s:'Mitomycin C decision',kind:'choice',t:'Ablation depth is about '+DEPTH+' µm. Mitomycin C?',o:['Yes: MMC 0.02% on a sponge for a short time (often 12–30 s) for deeper ablations or haze risk, then irrigate thoroughly','Never use MMC','Leave MMC on for 5 minutes','Inject MMC into the stroma'],a:0,e:'MMC reduces haze after higher corrections; thorough irrigation protects the endothelium.'},
     {s:'Bandage lens and drops',kind:'choice',t:'Finish the case.',o:['Cold balanced salt solution, a bandage contact lens, antibiotic and steroid drops, oral pain relief; review until the epithelium heals (about 3–4 days)','No bandage lens','Patch tightly for a week','Topical anaesthetic drops to take home'],a:0,e:'Never give anaesthetic drops to take home: they delay healing and can cause ulcers.'}],
    tips:['Keep alcohol exposure short and contained in the well.','Use MMC for deeper ablations and irrigate well.','Check epithelial healing and remove the bandage lens when healed.','Taper steroids according to haze risk; watch pressure.']},
   smile:{name:'SMILE',intro:'<b>SMILE (lenticule extraction)</b>: cap 120 µm, lenticule '+OZ+' mm, 3 mm superior incision.',layers:function(){return [{n:'cap',t:120,c:'rgba(230,200,170,.9)'},{n:'lenticule',t:DEPTH+15,c:'rgba(255,200,120,.85)'},{n:'residual bed',t:CCT-120-DEPTH-15,c:'rgba(200,160,130,.9)'}]},metrics:function(){return 'Lenticule ≈ ablation + ~15 µm base · RSB '+(CCT-120-DEPTH-15)+' µm'},
    init:function(st){st.f.lent=true;st.f.ant=grid(OZ/2*K);st.f.post=grid(OZ/2*K)},
    steps:[screen('SMILE'),
     {s:'Docked; laser done; suction loss handled',kind:'act',t:'Dock, centre on the patient’s fixation, and run the laser.',btns:function(st){return [{t:'Dock and fire',pri:1,dis:st.f.ring,f:function(s,api){s.f.ring=true;s.f.ringLab='curved contact glass';s.f.las=0;api.say('Lenticule cut in progress…')}},{t:'Stop: follow the restart rules',dis:!st.f.lost,f:function(s,api){s.f.ring=false;s.f.lost=false;api.say('<b>Correct.</b> Suction loss: stop. On many platforms a loss during the cap or side cut can be re-docked and completed; a loss during the lenticule cut often means stopping and doing LASIK or PRK later. Here the loss was during the side cut: re-docked and completed.','ok');api.next();return false}},{t:'Keep going',dis:!st.f.lost,f:function(s,api){api.bad('Never continue after suction loss: the planes will not match.')}}]},
      tick:function(st,dt,api){if(st.f.ring&&st.f.las!=null&&!st.f.lost&&st.f.las<0.8){st.f.las+=dt/4;if(st.f.las>=0.8){st.f.lost=true;api.say('Suction lost near the end, during the side cut!','warn');return true}}}},
     {s:'Incision opened',kind:'click',t:'Open the small incision.',hint:'Click the planned incision (dashed orange arc, superior).',hit:function(p,st){var a=Math.atan2(p.y-CY,p.x-CX),r=Math.hypot(p.x-CX,p.y-CY);if(Math.abs(r-3.75*K)<18&&Math.abs(a+2.1)<0.35){st.f.inc=true;return 'ok'}return 'That is not the incision: find the dashed orange arc.'},ok:function(){return 'Incision opened with a spatula.'},complete:function(st){return st.f.inc}},
     {s:'Dissection order chosen',kind:'choice',t:'Which plane do you separate first?',o:['The anterior (cap–lenticule) plane first, then the posterior plane','The posterior plane first','Both at once by pulling the lenticule','Neither: pull it out'],a:0,e:'Commonly taught: free the anterior surface first. If the posterior plane is opened first, the lenticule can stay stuck to the cap and is hard to find and remove. Identify the lenticule edge before each plane.'},
     {s:'Anterior plane freed',kind:'drag',t:'Separate the anterior plane.',hint:'Sweep the dissector across the whole lenticule area (drag back and forth inside the dashed circle).',start:function(p,st){return Math.hypot(p.x-CX,p.y-CY)<CR},move:function(p,st){coverSeg(st,'ant',p,16)},end:function(st){return frac(st,'ant')>0.85?'ok':null},ok:function(){return 'Anterior plane free.'}},
     {s:'Posterior plane freed',kind:'drag',t:'Now separate the posterior plane.',hint:'Sweep again across the whole area.',start:function(p,st){return Math.hypot(p.x-CX,p.y-CY)<CR},move:function(p,st){coverSeg(st,'post',p,16)},end:function(st){return frac(st,'post')>0.85?'ok':null},ok:function(){return 'Posterior plane free.'}},
     {s:'Lenticule extracted',kind:'drag',t:'Extract the lenticule through the incision.',hint:'Grasp it in the centre and drag it out through the incision (upwards and out of the cornea).',start:function(p,st){return Math.hypot(p.x-CX,p.y-CY)<OZ/2*K},end:function(st){var p=st.drag.p;if(Math.hypot(p.x-CX,p.y-CY)>CR){st.f.out=true;return 'ok'}return null},ok:function(){return 'Lenticule out.'}},
     {s:'Lenticule inspected',kind:'choice',t:'What do you check now?',o:['Spread the lenticule and check that its edge is complete all round; irrigate the pocket','Nothing: finish','Throw it away unseen','Apply a bandage lens and stop'],a:0,e:'A missing piece means a retained fragment that must be found.'},post],
    tips:['Centre on the patient’s fixation (no iris registration on many platforms; manual cyclotorsion alignment for astigmatism).','Know the suction-loss rules for your platform.','Free the anterior plane first; find the edge before each plane.','Always check the lenticule is complete.']},
   silk:{name:'SILK',intro:'<b>SILK (smooth incision lenticular keratomileusis)</b>: lenticule extraction on the ELITA femtosecond laser.',layers:function(){return [{n:'cap',t:120,c:'rgba(230,200,170,.9)'},{n:'biconvex lenticule',t:DEPTH+10,c:'rgba(255,200,120,.85)'},{n:'residual bed',t:CCT-120-DEPTH-10,c:'rgba(200,160,130,.9)'}]},metrics:function(){return 'RSB '+(CCT-120-DEPTH-10)+' µm (illustrative)'},
    init:function(st){st.f.lent=true;st.f.ant=grid(OZ/2*K);st.f.post=grid(OZ/2*K)},
    steps:[{s:'Differences understood',kind:'choice',t:'What is distinctive about SILK compared with SMILE?',o:['A biconvex lenticule; the ELITA system allows centration and cyclotorsion adjustment after docking, and in the published study most lenticules needed little or no dissection','No incision is needed','It uses an excimer laser','It makes a flap'],a:0,e:'Other KLEx platforms include SMILE (VisuMax), SmartSight (Schwind) and CLEAR (Ziemer).'},
     {s:'Docked and treated',kind:'act',t:'Dock, adjust centration and cyclotorsion, and run the laser.',btns:function(st){return [{t:'Dock, adjust and fire',pri:1,f:function(s,api){s.f.ring=false;api.say('Treatment complete.','ok');api.next();return false}}]}},
     {s:'Incision opened',kind:'click',t:'Open the small incision.',hint:'Click the planned incision (dashed orange arc).',hit:function(p,st){var a=Math.atan2(p.y-CY,p.x-CX),r=Math.hypot(p.x-CX,p.y-CY);if(Math.abs(r-3.75*K)<18&&Math.abs(a+2.1)<0.35){st.f.inc=true;return 'ok'}return 'Find the dashed orange arc.'},ok:function(){return 'Incision opened.'},complete:function(st){return st.f.inc}},
     {s:'Planes separated',kind:'drag',t:'Separate the planes gently.',hint:'Usually only light separation is needed: sweep across part of the area.',start:function(p,st){return Math.hypot(p.x-CX,p.y-CY)<CR},move:function(p,st){coverSeg(st,'ant',p,22)},end:function(st){return frac(st,'ant')>0.5?'ok':null},ok:function(){return 'Planes free with little dissection.'}},
     {s:'Lenticule extracted',kind:'drag',t:'Extract the lenticule.',hint:'Drag it out through the incision.',start:function(p,st){return Math.hypot(p.x-CX,p.y-CY)<OZ/2*K},end:function(st){var p=st.drag.p;if(Math.hypot(p.x-CX,p.y-CY)>CR){st.f.out=true;return 'ok'}return null},ok:function(){return 'Lenticule out; check it is complete.'}},post],
    tips:['The same screening rules as other corneal refractive procedures apply.','Check lenticule completeness every time.','Follow the platform’s guidance for suction loss.']}};
  Object.keys(procs).forEach(function(k){procs[k].draw=draw});
  taskSim(root,{procs:procs,quiz:LQ,quizName:'Complications quiz',note:'Choose LASIK (microkeratome or femtosecond), PRK, SMILE or SILK. Ablation depth uses the Munnerlyn estimate; real platforms differ. A teaching model with original drawings.'})};

 /* ---------- Procedure practice engine (blocks, ROP laser, corneal FB, endophthalmitis, cyclodiode, Ahmed valve, RGP fitting):
    each case is a list of stages: {q,o,a,e,s} single-best-answer questions and {hand:'name'} hands-on stages drawn on one canvas ---------- */
 function pqRun(root,cfg){css();var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,cfg.w||480,cfg.h||480);var cap=el('p',{'class':'ss-meta'});left.appendChild(cap);
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S={cv:cv,cap:cap,pan:pan};
  cfg.cases.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){start(i)};list.appendChild(b)});
  function start(i){S.ci=i;S.si=0;S.score=0;S.n=0;S.log=[];S.c=cfg.cases[i];S.st={};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});if(cfg.init)cfg.init(S);stage()}
  function head(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div><div class="ss-meta">Step '+(S.si+1)+' of '+c.stages.length+(S.n?' · score so far '+S.score+' / '+S.n:'')+'</div>'}
  function off(){var c=cv.c;c.onclick=c.onpointerdown=c.onpointermove=c.onpointerup=c.onpointerleave=null}
  function stage(){var c=S.c;off();S.stage=c.stages[S.si];
   if(S.si>=c.stages.length){S.stage=null;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div><div class="ss-h">Case complete: '+S.score+' / '+S.n+'</div><ol class="ss-steps">'+S.log.map(function(l){return '<li>'+l+'</li>'}).join('')+'</ol>';
    var r=el('button',{'class':'ss-b pri',type:'button'},'Try the case again');r.onclick=function(){start(S.ci)};pan.appendChild(r);
    if(S.ci+1<cfg.cases.length){var nx=el('button',{'class':'ss-b',type:'button',style:'margin-left:6px'},'Next case');nx.onclick=function(){start(S.ci+1)};pan.appendChild(nx)}cfg.draw(S);return}
   var s=S.stage;head();cap.textContent=s.cap||c.cap||cfg.cap||'';
   if(s.q){pan.appendChild(el('p',{'class':'ss-h'},s.q));var o=el('div',{'class':'ss-opts'});pan.appendChild(o);var f=el('div');pan.appendChild(f);var done=false,cb=null;
    var ord=s.o.map(function(_,k){return k}),sd=(S.ci*7919+S.si*104729+12345)%2147483647;sd=(sd*16807)%2147483647;sd=(sd*16807)%2147483647;for(var z=ord.length-1;z>0;z--){sd=(sd*16807)%2147483647;var w=Math.floor(sd/256)%(z+1),tmp=ord[z];ord[z]=ord[w];ord[w]=tmp}
    ord.forEach(function(k){var t=s.o[k];var b=el('button',{'class':'ss-opt',type:'button'},t);if(k===s.a)cb=b;b.onclick=function(){if(done)return;done=true;var ok=k===s.a;mark(ok,s.s);
     if(ok)b.classList.add('ok');else{b.classList.add('no');cb.classList.add('ok')}fb(f,ok?'ok':'no',(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+s.e);nextBtn(f,null)};o.appendChild(b)});cfg.draw(S)}
   else{var box=el('div');pan.appendChild(box);cfg.hands[s.hand](S,s,box,function(ok,html){off();mark(ok,s.s);var f=el('div');box.appendChild(f);fb(f,ok===true?'ok':ok==='warn'?'warn':'no',html);nextBtn(f,ok);
     [].forEach.call(box.querySelectorAll('button.pq-go'),function(b){b.disabled=true})});cfg.draw(S)}}
  function mark(ok,label){S.n++;if(ok===true)S.score++;S.log.push((ok===true?'✔ ':ok==='warn'?'△ ':'✘ ')+label)}
  function nextBtn(f,ok){var n=el('button',{'class':'ss-b pri',type:'button'},S.si+1<S.c.stages.length?'Next step':'Finish the case');n.onclick=function(){S.si++;stage()};f.appendChild(n);
   if(ok!==null&&ok!==true){var r=el('button',{'class':'ss-b',type:'button',style:'margin-left:6px'},'Try this step again');r.onclick=function(){S.n--;S.log.pop();if(cfg.retry)cfg.retry(S);stage()};f.appendChild(r)}}
  S.redraw=function(){cfg.draw(S)};start(0);return S}
 function pqSlider(box,lbl,min,max,step,val,fmt,on){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));var i=el('input',{type:'range',min:min,max:max,step:step,value:val,'aria-label':lbl});var v=el('span',{'class':'ss-val'},fmt(val));
  i.oninput=function(){v.textContent=fmt(+i.value);on(+i.value)};r.appendChild(i);r.appendChild(v);box.appendChild(r);return i}
 function pqSeg(box,lbl,opts,val,on){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));var bs=[];opts.forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':o[0]===val?'true':'false'},o[1]);
  b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');on(o[0])};bs.push(b);r.appendChild(b)});box.appendChild(r);return r}
 function pqGo(box,txt,on){var r=el('div',{'class':'ss-row'});var b=el('button',{'class':'ss-b pri pq-go',type:'button'},txt);b.onclick=on;r.appendChild(b);box.appendChild(r);return r}
 function pqTable(rows){return '<table class="ss-t">'+rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</table>'}
 function pqG(v,ok){return '<span class="'+(ok===true?'ss-good':ok==='warn'?'ss-mid':'ss-bad')+'">'+v+'</span>'}
 function pqBg(x,w,h){x.clearRect(0,0,w,h);x.fillStyle='#0c0f14';x.fillRect(0,0,w,h)}
 function pqEye(x,cx,cy,rl,o){o=o||{};x.fillStyle=o.sclera||'#f4efe8';x.beginPath();x.arc(cx,cy,o.rg||rl*2.3,0,2*Math.PI);x.fill();
  var gr=x.createRadialGradient(cx,cy,rl*0.2,cx,cy,rl);gr.addColorStop(0,o.iris2||'#8a5a2b');gr.addColorStop(1,o.iris||'#4e2f14');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,rl*0.97,0,2*Math.PI);x.fill();
  x.fillStyle='#090909';x.beginPath();x.arc(cx,cy,rl*(o.pupil||0.33),0,2*Math.PI);x.fill();x.strokeStyle='rgba(120,140,160,.6)';x.lineWidth=1.5;x.beginPath();x.arc(cx,cy,rl,0,2*Math.PI);x.stroke();
  x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(cx-rl*0.3,cy-rl*0.35,rl*0.07,0,2*Math.PI);x.fill()}
 function pqTxt(x,t,px,py,c,f){x.fillStyle=c||'#e8edf3';x.font=f||'12px sans-serif';x.fillText(t,px,py)}

 /* ---------- Ocular anaesthetic blocks: peribulbar, medial canthal, sub-Tenon's, retrobulbar ---------- */
 M.block=function(root){
  var RN=11.75,FC={x:240,y:105},RL=44,PXMM=7.6,OX=60,OY=350,K=7;
  var Q0={s:'Checks before any block',q:'What must you check before giving the block?',o:['Only the consent form','Axial length, anticoagulants and bleeding risk, allergy, ability to lie flat; IV access, monitoring and resuscitation equipment ready','Blood sugar only','Nothing: blocks are safe'],a:1,e:'Long eyes (above about 26 mm) and staphylomas raise the risk of globe perforation with sharp needles. Anticoagulants raise the risk of retrobulbar haemorrhage. A block can cause brainstem anaesthesia or a vasovagal attack, so have IV access, monitoring and resuscitation ready.'};
  var CASES=[
   {t:'Inferotemporal peribulbar block',h:'Age 68, routine phacoemulsification, axial length 23.5 mm, no anticoagulants. Give an inferotemporal peribulbar block with a 25 mm needle.',al:23.5,want:'peri',site:'IT',v:[4,10],
    stages:[Q0,{hand:'block',s:'Inferotemporal peribulbar block'},{s:'After the block',q:'The injection is done. What next?',o:['Start surgery at once','Apply gentle ocular compression (for example a Honan balloon at about 30 mmHg) for 5 to 10 minutes, then check akinesia and the lids','Inject another 10 ml straight away','Patch the eye and send the patient home'],a:1,e:'Gentle compression spreads the anaesthetic and lowers the pressure. Check eye movements and lid closure after 5 to 10 minutes; give a supplementary injection only if needed.'}]},
   {t:'Supplementary medial canthal injection',h:'Same patient 10 minutes later: good akinesia except adduction (medial rectus) and some upper lid movement. Give a medial canthal (caruncular) peribulbar injection.',al:23.5,want:'peri',site:'MED',v:[3,5],
    stages:[{s:'Choosing the supplement',q:'Which supplementary injection fits residual adduction?',o:['A second inferotemporal injection of 10 ml','A medial canthal peribulbar injection of 3 to 5 ml','A retrobulbar injection with a 38 mm needle','A facial nerve block'],a:1,e:'The medial compartment is often spared by an inferotemporal injection. A medial canthal (caruncular) injection of 3 to 5 ml, between the caruncle and the medial canthus, reaches it. Stay shallow (15 mm or less) to keep away from the optic nerve and the ethmoidal vessels.'},{hand:'block',s:'Medial canthal injection'}]},
   {t:'High myope with a staphyloma',h:'Age 55, myope, axial length 29.5 mm with a posterior staphyloma on B-scan, for cataract surgery. Choose and give the block.',al:29.5,want:'st',site:'ST',v:[3,5],
    stages:[{s:'Choosing the block',q:'Which anaesthesia is safest?',o:['Retrobulbar block with a 38 mm needle','Inferotemporal peribulbar block with a 25 mm needle','Sub-Tenon’s block with a blunt cannula (or topical anaesthesia)','General anaesthesia is mandatory'],a:2,e:'A long eye with a staphyloma fills more of the orbit, so a sharp needle is much more likely to perforate it. A blunt sub-Tenon’s cannula (or topical anaesthesia) avoids that risk.'},{hand:'block',s:'Sub-Tenon’s block'}]},
   {t:'Patient on warfarin',h:'Age 74 on warfarin for atrial fibrillation, INR 2.6 today (within the target range), axial length 24 mm, for cataract surgery.',al:24,want:'st',site:'ST',v:[3,5],
    stages:[{s:'Anticoagulant and block',q:'What do you do?',o:['Stop warfarin for 5 days and rebook','Continue warfarin; give a sub-Tenon’s block with a blunt cannula, or topical anaesthesia','Give a retrobulbar block and press hard for 20 minutes','Give vitamin K and operate today'],a:1,e:'For cataract surgery, warfarin is usually continued if the INR is within the target range (check it on the day). Sub-Tenon’s or topical anaesthesia avoids the higher risk of a sharp-needle orbital haemorrhage.'},{hand:'block',s:'Sub-Tenon’s block'}]},
   {t:'Retrobulbar block for evisceration',h:'Age 60, blind painful eye after endophthalmitis, axial length 23 mm, evisceration under local anaesthesia. Give a retrobulbar (intraconal) block with a 31 mm needle.',al:23,want:'retro',site:'IT',v:[2,5],
    stages:[{hand:'block',s:'Retrobulbar block'},{s:'A complication',q:'Five minutes after the block the patient becomes drowsy, then stops breathing; the other eye cannot see. What is happening?',o:['Vasovagal faint','Brainstem anaesthesia: anaesthetic has spread along the optic nerve sheath to the brainstem','Allergy to the anaesthetic','Retrobulbar haemorrhage'],a:1,e:'Brainstem anaesthesia usually starts within 2 to 10 minutes: drowsiness, apnoea, contralateral amaurosis or gaze palsy, fits. Support the airway and breathing, call for help; it wears off as the drug is cleared. Keep monitoring for at least 15 minutes after any needle block.'}]}];
  function itSite(){return {x:110+260/3,y:172}}
  function siteOf(p){var it=itSite();if(Math.hypot(p.x-it.x,p.y-it.y)<26)return 'IT';if(Math.hypot(p.x-352,p.y-112)<20)return 'MED';
   var dx=p.x-FC.x,dy=p.y-FC.y,r=Math.hypot(dx,dy),mm=(r-RL)/PXMM,a=Math.atan2(dy,dx)*180/Math.PI;if(dx>0&&dy>0&&a>=15&&a<=75&&mm>=2.5&&mm<=8)return 'ST';
   if(r<RL)return 'cornea';if(dy<0&&dx>0)return 'superonasal';if(dy<0)return 'superotemporal';if(dx>0)return 'inferonasal (wrong distance)';return 'other'}
  var NAMES={IT:'inferotemporal, just above the rim',MED:'medial canthus',ST:'inferonasal conjunctiva, 5 mm from the limbus'};
  function path(S){var st=S.st,c=S.c,R=c.al/2,pts=[],L=st.ndl==='n31'?31:st.ndl==='n25'?25:25;
   if(st.ndl==='blunt'&&st.site==='ST'){var Rr=R+0.4,f0=-100*Math.PI/180;for(var s=0;s<=st.d1;s+=0.25){var f=f0+s/Rr;pts.push([10+Rr*Math.cos(f),Rr*Math.sin(f)])}return {pts:pts,L:L,arc:true}}
   var y0=st.site==='MED'?-(RN+1.8):-(RN+2.5),x0=st.site==='MED'?-1:-2;var d1=Math.min(st.d1,L),d2=Math.max(0,Math.min(st.d2,L-d1)),a=st.a2*Math.PI/180;
   for(var s2=0;s2<=d1;s2+=0.25)pts.push([x0+s2,y0]);for(var t=0.25;t<=d2;t+=0.25)pts.push([x0+d1+t*Math.cos(a),y0+t*Math.sin(a)]);return {pts:pts,L:L,d1:d1,d2:d2}}
  function coneLow(x,R){return -R*0.85+(x-10)*(R*0.85-1)/35}
  function dSeg(p,a,b){var vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*vx+(p[1]-a[1])*vy)/(vx*vx+vy*vy)));return Math.hypot(p[0]-a[0]-t*vx,p[1]-a[1]-t*vy)}
  function P(p){return [OX+p[0]*K,OY-p[1]*K]}
  function draw(S){var x=S.cv.x,c=S.c,st=S.st,R=c.al/2;pqBg(x,480,480);
   x.fillStyle='#e7c2a3';x.fillRect(8,8,464,196);x.fillStyle='#f4efe8';x.beginPath();x.moveTo(110,105);x.quadraticCurveTo(240,35,370,105);x.quadraticCurveTo(240,190,110,105);x.fill();
   x.save();x.clip();pqEye(x,FC.x,FC.y,RL,{rg:200});x.restore();x.strokeStyle='#8a5a40';x.lineWidth=2;x.beginPath();x.moveTo(110,105);x.quadraticCurveTo(240,35,370,105);x.quadraticCurveTo(240,190,110,105);x.stroke();
   x.fillStyle='#e58f8f';x.beginPath();x.ellipse(356,106,8,6,0,0,2*Math.PI);x.fill();
   x.setLineDash([5,4]);x.strokeStyle='rgba(90,50,30,.7)';x.beginPath();x.moveTo(90,165);x.quadraticCurveTo(240,215,390,165);x.stroke();x.setLineDash([]);
   pqTxt(x,'Right eye from the front (lower lid drawn back)',16,24,'#3b2618');pqTxt(x,'temporal',16,110,'#3b2618');pqTxt(x,'nasal',420,110,'#3b2618');pqTxt(x,'orbital rim',300,198,'#3b2618','11px sans-serif');
   if(st.site){x.fillStyle='#1D4E89';x.beginPath();x.arc(st.sp.x,st.sp.y,5,0,2*Math.PI);x.fill();x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke()}
   x.fillStyle='#141a22';x.fillRect(8,214,464,258);pqTxt(x,'Side view along the needle path (front of the eye on the left)',16,232);
   var rimT=P([0,RN+5]),rimB=P([0,-(RN+5)]),ap=P([45,0]);x.strokeStyle='#8d97a5';x.lineWidth=3;x.beginPath();x.moveTo(rimT[0],rimT[1]);x.lineTo(ap[0],ap[1]-4);x.moveTo(rimB[0],rimB[1]);x.lineTo(ap[0],ap[1]+4);x.stroke();
   pqTxt(x,'orbital floor',250,446,'#aab4c2','11px sans-serif');pqTxt(x,'apex',ap[0]-8,ap[1]-10,'#aab4c2','11px sans-serif');
   var gc=P([10,0]);x.fillStyle='#e9e4dc';x.beginPath();x.arc(gc[0],gc[1],R*K,0,2*Math.PI);x.fill();x.fillStyle='#bcd4e6';x.beginPath();x.ellipse(gc[0]-R*K+2,gc[1],10,R*K*0.45,0,0,2*Math.PI);x.fill();
   if(c.al>28){x.fillStyle='#e9e4dc';x.beginPath();x.arc(gc[0]+R*K-4,gc[1]+6,22,0,2*Math.PI);x.fill();pqTxt(x,'staphyloma',gc[0]+R*K-30,gc[1]+44,'#ffcf5a','11px sans-serif')}
   var on1=P([10+R,0]),on2=P([45,1]);x.strokeStyle='#e2c46a';x.lineWidth=9;x.beginPath();x.moveTo(on1[0],on1[1]);x.lineTo(on2[0],on2[1]);x.stroke();pqTxt(x,'optic nerve',on1[0]+30,on1[1]-10,'#e2c46a','11px sans-serif');
   x.strokeStyle='rgba(200,80,70,.75)';x.lineWidth=3;[1,-1].forEach(function(sg){var a=P([10,sg*R*0.85]),b=P([45,sg]);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()});
   pqTxt(x,'muscle cone',250,OY-6*K,'#ff9f94','11px sans-serif');
   if(st.site&&st.site!=='cornea'){var pa=path(S),pts=pa.pts;if(pts.length>1){x.strokeStyle=st.ndl==='blunt'?'#9fd3ff':'#d7dde6';x.lineWidth=st.ndl==='blunt'?3:2;x.beginPath();var q=P(pts[0]);x.moveTo(q[0],q[1]);pts.forEach(function(p){var r=P(p);x.lineTo(r[0],r[1])});x.stroke();
     var tp=P(pts[pts.length-1]);x.fillStyle='#fff';x.beginPath();x.arc(tp[0],tp[1],3,0,2*Math.PI);x.fill();
     if(st.inj){var g2=x.createRadialGradient(tp[0],tp[1],0,tp[0],tp[1],Math.sqrt(st.vol)*14);g2.addColorStop(0,'rgba(80,160,255,.55)');g2.addColorStop(1,'rgba(80,160,255,0)');x.fillStyle=g2;x.beginPath();x.arc(tp[0],tp[1],Math.sqrt(st.vol)*14,0,2*Math.PI);x.fill()}}}
   x.fillStyle='rgba(255,255,255,.85)';x.fillRect(400,460,K*5,3);pqTxt(x,'5 mm',400,455)}
  function hand(S,s,box,done){var st=S.st,c=S.c;st.site=null;st.inj=false;st.ndl='n25';st.d1=0;st.a2=0;st.d2=0;st.vol=5;
   box.appendChild(el('p',{style:'font-size:14px'},'1. Click the entry site on the front view. 2. Choose the needle, advance it and set the volume. 3. Inject.'));
   var siteP=el('p',{'class':'ss-meta'},'Entry site: not chosen');box.appendChild(siteP);var ctl=el('div');box.appendChild(ctl);
   function controls(){ctl.innerHTML='';pqSeg(ctl,'Needle',[['n25','25 mm, 25G'],['n31','31 mm, 23G'],['blunt','Blunt sub-Tenon’s cannula']],st.ndl,function(v){st.ndl=v;st.d1=0;st.d2=0;controls();S.redraw()});
    if(st.ndl==='blunt'){pqSlider(ctl,'Advance along the globe',0,25,1,st.d1,function(v){return v+' mm'},function(v){st.d1=v;S.redraw()})}
    else{pqSlider(ctl,'1st pass: straight back, along the floor',0,31,1,st.d1,function(v){return v+' mm'},function(v){st.d1=v;S.redraw()});
     pqSlider(ctl,'Then angle up and in',0,45,5,st.a2,function(v){return v+'°'},function(v){st.a2=v;S.redraw()});
     pqSlider(ctl,'Advance further',0,20,1,st.d2,function(v){return v+' mm'},function(v){st.d2=v;S.redraw()})}
    pqSlider(ctl,'Volume to inject',1,12,0.5,st.vol,function(v){return v+' ml'},function(v){st.vol=v})}
   controls();
   S.cv.c.onclick=function(e){var p=ptr(S.cv,e);if(p.y>205)return;st.sp=p;st.site=siteOf(p);siteP.innerHTML='Entry site: <b>'+(NAMES[st.site]||st.site)+'</b>';S.redraw()};
   pqGo(box,'Inject',function(){if(!st.site){siteP.innerHTML='<b>Click the entry site on the front view first.</b>';return}st.inj=true;S.redraw();assess(S,done)})}
  function assess(S,done){var st=S.st,c=S.c,R=c.al/2,pa=path(S),pts=pa.pts,tip=pts[pts.length-1]||[0,0],rows=[],msg=[],bad=false,warn=false;
   var depth=pa.arc?st.d1:(pa.d1||0)+(pa.d2||0);
   if(st.site==='cornea'||st.site==='other'||/super|wrong/.test(st.site)){bad=true;msg.push(st.site==='superonasal'?'The superonasal quadrant holds the trochlea, superior oblique and vessels: avoid it. ':'That is not a recommended entry site. ')}
   if(st.site==='ST'&&st.ndl!=='blunt'){bad=true;msg.push('Sub-Tenon’s anaesthesia uses a blunt cannula through a small conjunctival and Tenon’s snip, never a sharp needle in that space. ')}
   if(st.site!=='ST'&&st.ndl==='blunt'){bad=true;msg.push('A blunt cannula goes through a conjunctival snip on the globe, not through the lid skin. ')}
   var clr=99;if(!pa.arc)pts.forEach(function(p){clr=Math.min(clr,Math.hypot(p[0]-10,p[1])-R)});
   var perf=clr<0,close=clr>=0&&clr<1;var on=dSeg(tip,[10+R,0],[45,1])<2.5;var deep=st.site==='MED'?depth>18:tip[0]>36;
   var intra=!pa.arc&&tip[1]>coneLow(tip[0],R)&&tip[0]>10+R*0.5;var got=pa.arc?'st':intra?'retro':'peri';
   if(perf){bad=true;msg.push('The needle path crosses the globe: <b>globe perforation</b>. Go straight back along the orbital floor until you are past the equator before angling up, and avoid sharp needles in long eyes. ')}
   else if(close){warn=true;msg.push('The needle passed within 1 mm of the globe. ')}
   if(on){bad=true;msg.push('The tip is at the optic nerve: risk of nerve injury and brainstem anaesthesia. ')}
   if(deep){bad=true;msg.push(st.site==='MED'?'Too deep for a medial injection: stay at 15 mm or less. ':'Too deep: the tip is near the orbital apex. ')}
   if(!bad&&got!==c.want){warn=true;msg.push(c.want==='retro'?'The tip stayed outside the muscle cone (a peribulbar position). For a retrobulbar block, pass the equator first, then angle up and in to enter the cone behind the globe. ':c.want==='peri'?'The tip entered the muscle cone (a retrobulbar position). A peribulbar injection stays outside the cone: go straight back, parallel to the floor, without angling up. ':'This case needs a sub-Tenon’s block. ')}
   if(!bad&&c.site!==st.site&&!(c.want==='peri'&&st.site==='IT'&&c.site==='IT')){warn=true;msg.push('For this case the entry should be at the '+NAMES[c.site]+'. ')}
   if(pa.arc&&st.d1<8){warn=true;msg.push('The cannula stayed too far forward: pass it back along the globe beyond the equator (about 10 mm or more) so the anaesthetic reaches behind the eye. ')}
   if(!pa.arc&&depth<10&&!bad){warn=true;msg.push('Too shallow: the anaesthetic will collect under the lid and conjunctiva. ')}
   var vok=st.vol>=c.v[0]&&st.vol<=c.v[1];if(!vok){warn=true;msg.push(st.vol>c.v[1]?'Too much volume raises the orbital pressure: use '+c.v[0]+' to '+c.v[1]+' ml. ':'Too little volume for a reliable block: use '+c.v[0]+' to '+c.v[1]+' ml. ')}
   rows=[['Entry site',NAMES[st.site]||st.site],['Depth from the entry',depth+' mm'],['Closest approach to the globe',pa.arc?'under Tenon’s capsule, on the globe surface':pqG(clr<0?'crossed the globe':clr.toFixed(1)+' mm',clr<0?false:clr<1?'warn':true)],
    ['Tip position',pa.arc?'sub-Tenon’s space':intra?'inside the muscle cone (retrobulbar)':'outside the cone (peribulbar)'],['Volume',pqG(st.vol+' ml',vok?true:'warn')]];
   var good={peri:st.site==='MED'?'A well placed medial canthal injection: between the caruncle and the medial canthus, straight back, 15 mm or less, 3 to 5 ml injected slowly.':'A well placed peribulbar injection: outside the cone, parallel to the floor, no deeper than 25 mm. Inject slowly, watching for proptosis or a tight orbit (haemorrhage).',retro:'A well placed retrobulbar block: past the equator, then up and in to the cone behind the globe, no deeper than 31 mm. Aspirate before injecting a small volume slowly.',st:'A good sub-Tenon’s block: a small snip of conjunctiva and Tenon’s capsule about 5 mm from the limbus inferonasally, the blunt cannula passed back along the globe, and 3 to 5 ml injected slowly. Expect some chemosis and subconjunctival haemorrhage.'}[c.want];
   done(bad?false:warn?'warn':true,pqTable(rows)+(msg.length?msg.join(''):good))}
  pqRun(root,{cap:'Click the entry site on the front view; the side view shows the needle path, the globe, the muscle cone and the optic nerve.',cases:CASES,draw:draw,hands:{block:hand}})};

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

 /* ---------- Corneal foreign body and rust ring removal at the slit lamp ---------- */
 M.cfb=function(root){
  var CX=240,CY=240,RC=200;
  var Q_CHECK={s:'Checks before removal',q:'After topical anaesthetic and fluorescein, what must you check before touching the foreign body?',o:['Nothing: remove it quickly','Its depth on a thin slit beam, a Seidel test, and the iris, lens and fundus for signs of penetration','Intraocular pressure with an applanation tonometer pressed on it','Corneal sensation'],a:1,e:'A thin, bright slit shows how deep it is. A positive Seidel test (aqueous diluting the fluorescein), an iris hole, a lens opacity or a shallow chamber means penetration: do not remove it at the slit lamp. Dilate and look at the fundus if the history is high velocity.'};
  var Q_AFTER={s:'After care',q:'What do you give after removal?',o:['Steroid drops four times a day','Antibiotic ointment (for example chloramphenicol), a cycloplegic if painful, and review in 24 to 48 hours if rust or a large defect remains; never anaesthetic drops to take home','A bottle of topical anaesthetic for the pain','Nothing; no follow-up is ever needed'],a:1,e:'Topical anaesthetic used at home delays healing and can cause severe keratitis. Steroids are avoided on a fresh epithelial defect. Advise safety glasses for grinding and hammering.'};
  var CASES=[
   {t:'Metal foreign body with a rust ring',h:'Age 34, welder; angle grinder without goggles yesterday; gritty, watery right eye. VA 6/9. A metallic speck sits paracentrally at 8 o’clock with a brown rust ring.',fb:{x:170,y:282},d:0.08,rust:1,
    stages:[{s:'History',q:'Which history would make you suspect an intraocular foreign body?',o:['Rubbing the eye after gardening','Hammering metal on metal (or a chisel) without goggles: a small, high-velocity fragment','Sand blown into the eye on a windy day','An eyelash'],a:1,e:'Hammering and chiselling throw tiny fragments at high velocity that can enter the eye with little pain. Dilate and examine the fundus, and get an X-ray or CT of the orbits (not MRI if metal is possible).'},
     Q_CHECK,{hand:'remove',s:'Removing the foreign body'},{hand:'rust',s:'Removing the rust ring'},Q_AFTER]},
   {t:'Foreign body on the visual axis',h:'Age 28, metal grinding at home 2 days ago; a superficial foreign body exactly over the pupil centre with a dense rust ring. VA 6/12.',fb:{x:244,y:236},d:0.06,rust:1,central:1,
    stages:[{hand:'remove',s:'Removing the foreign body'},{hand:'rust',s:'Rust ring on the visual axis'},{s:'Residual rust',q:'Some faint rust is left in the centre. What do you do?',o:['Keep drilling until the cornea is completely clear','Stop; review in 24 to 48 hours, when residual rust often loosens and can be removed easily, or migrates out','Start steroid drops','Refer for a corneal transplant'],a:1,e:'Aggressive drilling on the visual axis leaves a scar that blurs vision more than a little residual rust. Remove the loose rust and review.'}]},
   {t:'Penetrating foreign body',h:'Age 41, hammering a chisel; a small foreign body is visible deep in the cornea at 10 o’clock. On fluorescein, a stream of dilute (bright green) fluid flows from the site.',fb:{x:178,y:178},d:0.85,seidel:1,
    stages:[{s:'The sign',q:'What does the stream of dilute fluorescein show?',o:['A normal tear film','A positive Seidel test: aqueous is leaking through a full-thickness wound','Dry eye','Fluorescein allergy'],a:1,e:'Aqueous leaking through the wound dilutes the fluorescein to bright green. The cornea is perforated.'},
     {s:'Management',q:'What do you do?',o:['Remove it with a needle at the slit lamp','Do not remove it at the slit lamp: put a rigid shield on (no pad, no pressure), keep nil by mouth, give an anti-emetic, tetanus cover and systemic antibiotics, arrange CT of the orbits and refer for repair in theatre','Patch firmly and review in a week','Give steroid drops'],a:1,e:'A penetrating injury needs repair in theatre, where the foreign body can be removed without the anterior chamber collapsing. Look for an intraocular foreign body, lens injury and endophthalmitis.'}]},
   {t:'Foreign body under the upper lid',h:'Age 22; something blew into the left eye on a motorbike. Fluorescein shows several fine vertical scratches on the upper cornea; no foreign body is seen on the cornea.',fb:null,sub:1,
    stages:[{s:'The sign',q:'What do the vertical linear scratches suggest?',o:['Herpes simplex','A subtarsal foreign body scratching the cornea with each blink','Contact lens overwear','Dry eye'],a:1,e:'Vertical linear abrasions in the upper cornea are the classic sign of a foreign body under the upper lid.'},
     {s:'What to do',q:'How do you find and remove it?',o:['Order a CT scan','Evert the upper lid (with a cotton bud on the lid crease), remove the particle with a moistened cotton bud and sweep the upper fornix','Prescribe antibiotic drops only','Patch the eye for 24 hours'],a:1,e:'Always evert the upper lid when a foreign body is suspected. Double eversion with a retractor shows the upper fornix if particles may be hiding there.'}]}];
  function init(S){var c=S.c,st=S.st;st.cells=[];st.gone=false;st.excess=0;if(!c.rust)return;var s=7;for(var y=-22;y<=22;y+=2)for(var x=-22;x<=22;x+=2){var r=Math.hypot(x,y);s=(s*16807)%2147483647;var n=(s%1000)/1000;if(r>6&&r<20-n*5)st.cells.push([c.fb.x+x,c.fb.y+y,1])}}
  function draw(S){var x=S.cv.x,c=S.c,st=S.st;pqBg(x,480,480);x.fillStyle='#d9b8b0';x.beginPath();x.arc(CX,CY,236,0,2*Math.PI);x.fill();
   var gr=x.createRadialGradient(CX,CY,30,CX,CY,RC);gr.addColorStop(0,'#7d5531');gr.addColorStop(1,'#4b2f18');x.fillStyle=gr;x.beginPath();x.arc(CX,CY,RC-4,0,2*Math.PI);x.fill();
   x.fillStyle='#0a0a0a';x.beginPath();x.arc(CX,CY,62,0,2*Math.PI);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.beginPath();x.arc(CX,CY,RC,0,2*Math.PI);x.stroke();
   x.fillStyle='rgba(255,255,255,.2)';x.fillRect(300,60,8,360);
   if(c.sub){x.strokeStyle='rgba(120,255,120,.85)';x.lineWidth=2;[[200,70,130],[226,62,140],[252,64,128],[280,72,120],[236,90,150]].forEach(function(l){x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(l[0]+3,l[2]);x.stroke()})}
   if(c.seidel){x.fillStyle='rgba(140,255,140,.8)';x.beginPath();x.moveTo(c.fb.x-4,c.fb.y);x.quadraticCurveTo(c.fb.x-10,c.fb.y+60,c.fb.x+6,c.fb.y+120);x.lineTo(c.fb.x+12,c.fb.y+118);x.quadraticCurveTo(c.fb.x,c.fb.y+60,c.fb.x+4,c.fb.y);x.fill()}
   (st.cells||[]).forEach(function(p){if(p[2]){x.fillStyle='rgba(165,80,25,.85)';x.fillRect(p[0]-1,p[1]-1,2.4,2.4)}});
   if(c.fb&&!st.gone){x.fillStyle='#1d1a17';x.beginPath();x.moveTo(c.fb.x-6,c.fb.y-2);x.lineTo(c.fb.x-1,c.fb.y-6);x.lineTo(c.fb.x+6,c.fb.y-3);x.lineTo(c.fb.x+4,c.fb.y+5);x.lineTo(c.fb.x-3,c.fb.y+5);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.fillRect(c.fb.x-1,c.fb.y-3,2,2)}
   if(st.gone){x.fillStyle='rgba(120,255,120,.35)';x.beginPath();x.arc(c.fb.x,c.fb.y,7,0,2*Math.PI);x.fill()}
   if(st.burr){x.strokeStyle='#cfd8e3';x.lineWidth=2;x.beginPath();x.arc(st.burr.x,st.burr.y,6,0,2*Math.PI);x.stroke()}
   x.fillStyle='rgba(10,14,20,.88)';x.fillRect(10,370,170,100);pqTxt(x,'Slit section (depth)',18,388);x.fillStyle='#8fb3c9';x.fillRect(20,402,150,40);x.fillStyle='#bfe0f0';x.fillRect(20,402,150,4);
   pqTxt(x,'epithelium',24,400,'#bfe0f0','10px sans-serif');pqTxt(x,'endothelium',24,456,'#8fb3c9','10px sans-serif');
   if(c.fb&&!st.gone){x.fillStyle='#1d1a17';x.fillRect(90,402+40*c.d-3,8,6)}pqTxt(x,'← temporal',10,20);pqTxt(x,'nasal →',420,20)}
  function hand(S,s,box,done){var st=S.st,c=S.c;st.tool='n26';st.ang=20;
   box.appendChild(el('p',{style:'font-size:14px'},'Rest your hand on the patient’s cheek, ask them to look at a fixation target, and come in from the side. Choose the instrument and its angle, then click on the foreign body.'));
   pqSeg(box,'Instrument',[['bud','Cotton bud'],['n26','26G needle, bevel up'],['n26d','26G needle, bevel down']],st.tool,function(v){st.tool=v});
   pqSlider(box,'Angle to the corneal surface',5,90,5,st.ang,function(v){return v+'°'},function(v){st.ang=v});
   var info=el('p',{'class':'ss-meta'},'Click on the foreign body.');box.appendChild(info);
   S.cv.c.onclick=function(e){var p=ptr(S.cv,e);var dd=Math.hypot(p.x-c.fb.x,p.y-c.fb.y);if(dd>14){info.innerHTML='<b>Missed: that is clear cornea.</b> Every touch on healthy cornea leaves an abrasion. Aim for the dark speck.';st.excess++;return}
    var rows=[['Instrument',{bud:'cotton bud',n26:'26G needle, bevel up',n26d:'26G needle, bevel down'}[st.tool]],['Angle',pqG(st.ang+'°',st.ang<=30?true:st.ang<=45?'warn':false)]],m='',ok=true;
    if(st.tool==='bud'){ok=false;m='A cotton bud will not lift an embedded foreign body and rubs off a large area of epithelium. Use it only for loose surface particles. '}
    else{if(st.ang>45){ok=false;m='The needle is pointing at the eye: a sudden movement could push it through the cornea. Keep it nearly tangential (30° or less). '}else if(st.ang>30){ok=ok&&'warn';m='Flatten the needle a little: 30° or less to the surface. '}
     if(st.tool==='n26d'){ok=ok===true?'warn':ok;m+='Keep the bevel up so the tip lifts the particle out instead of digging in. '}}
    if(ok!==false){st.gone=true;S.redraw()}done(ok,pqTable(rows)+(m||'Clean removal: the tip, bevel up and nearly flat, flicks the particle out from the side. Then stain again to see the size of the defect.'))}}
  function rust(S,s,box,done){var st=S.st,c=S.c;var tot=st.cells.length;st.excess=0;st.hc={};
   box.appendChild(el('p',{style:'font-size:14px'},'Use the battery burr with light, painting strokes: drag over the rust. Avoid healthy cornea'+(c.central?', and remember this is the visual axis.':'.')));
   var info=el('p',{'class':'ss-meta'},'Rust removed: 0%');box.appendChild(info);var down=false;
   function at(e){var p=ptr(S.cv,e);st.burr=p;var hit=0;st.cells.forEach(function(q){if(q[2]&&Math.hypot(q[0]-p.x,q[1]-p.y)<6){q[2]=0;hit++}});
    if(!hit&&Math.hypot(p.x-c.fb.x,p.y-c.fb.y)>22&&Math.hypot(p.x-CX,p.y-CY)<RC){st.hc[Math.round(p.x/6)+','+Math.round(p.y/6)]=1;st.excess=Object.keys(st.hc).length}var left=st.cells.filter(function(q){return q[2]}).length;info.textContent='Rust removed: '+Math.round((1-left/tot)*100)+'%';S.redraw()}
   S.cv.c.onpointerdown=function(e){e.preventDefault();down=true;at(e)};S.cv.c.onpointermove=function(e){if(down)at(e)};S.cv.c.onpointerup=S.cv.c.onpointerleave=function(){down=false;st.burr=null;S.redraw()};
   pqGo(box,'Finish with the burr',function(){var left=st.cells.filter(function(q){return q[2]}).length,rem=1-left/tot,need=c.central?0.6:0.85;var ex=st.excess;
    var rows=[['Rust removed',pqG(Math.round(rem*100)+'%',rem>=need?true:'warn')],['Healthy cornea touched (small areas)',pqG(ex,ex>20?false:ex>8?'warn':true)]],m='';
    if(rem<need)m+=c.central?'Remove the loose rust; a faint central remnant can wait, but most of the ring should go. ':'Rust left behind keeps the eye inflamed and delays healing: remove most of the ring. ';
    if(ex>8)m+='Drilling healthy cornea enlarges the defect and can scar: keep the burr on the rust. ';
    if(c.central&&rem>0.97)m+='On the visual axis, aim to stop before the cornea is perfectly clear: deep drilling here leaves a scar that blurs vision. ';
    done(m?(ex>20?false:'warn'):true,pqTable(rows)+(m||'Good: most of the rust removed with light strokes and little damage to healthy cornea.'))})}
  pqRun(root,{cap:'Slit-lamp view of the right cornea (11.5 mm). The inset shows the depth of the foreign body on a thin slit.',cases:CASES,draw:draw,hands:{remove:hand,rust:rust},init:init,retry:function(S){if(S.stage&&S.stage.hand==='rust'){init(S);S.st.gone=true}else if(S.stage&&S.stage.hand==='remove')init(S)}})};

 /* ---------- Endophthalmitis: vitreous tap and intravitreal antibiotics ---------- */
 M.endo=function(root){
  var CX=240,CY=240,RL=96,PX=16;// limbus radius px, px per mm
  var Q_SAMPLES={s:'Samples',q:'What do you do with the vitreous sample?',o:['Discard it','Send it at once for Gram stain, culture and sensitivity (and PCR if available); an aqueous tap can be added','Freeze it for next week','Send it for histology only'],a:1,e:'Inoculate directly onto culture media or send at once. PCR raises the yield, especially after antibiotics. Do not delay the antibiotics while waiting.'};
  var CASES=[
   {t:'Acute endophthalmitis after cataract surgery',h:'Age 72, day 5 after phacoemulsification (right eye, pseudophakic): pain, VA hand movements, hypopyon 2 mm, vitreous haze with no red reflex.',pk:0,
    stages:[{s:'Tap and inject or vitrectomy',q:'Vision is hand movements. Following the Endophthalmitis Vitrectomy Study (EVS), what is the first treatment?',o:['Topical antibiotics only','Vitreous tap and intravitreal antibiotics now','Oral steroids and review in 2 days','Remove the IOL'],a:1,e:'In the EVS, for vision of hand movements or better, an immediate tap and inject did as well as vitrectomy. Vitrectomy was better when vision was light perception only.'},
     {hand:'dilute',s:'Preparing the antibiotics'},{hand:'tap',s:'Vitreous tap and injection'},Q_SAMPLES]},
   {t:'Light perception only',h:'Age 66, day 3 after cataract surgery (pseudophakic): VA light perception, dense hypopyon, no view of the fundus; B-scan shows dense vitreous opacities, retina attached.',pk:0,
    stages:[{s:'Decision',q:'What does the EVS suggest at this level of vision?',o:['Tap and inject only','Immediate pars plana vitrectomy with intravitreal antibiotics; if vitrectomy cannot be done within a few hours, tap and inject first','Topical treatment and review','Observation'],a:1,e:'With light perception only, early vitrectomy gave better results in the EVS (diabetic patients may benefit at better vision too). Do not let the wait for theatre delay intravitreal antibiotics.'},
     {hand:'tap',s:'Tap and inject while theatre is arranged'}]},
   {t:'After an intravitreal injection (phakic)',h:'Age 58, phakic left eye; 3 days after an anti-VEGF injection: pain, VA counting fingers, hypopyon, vitritis.',pk:1,
    stages:[{hand:'tap',s:'Vitreous tap and injection (phakic)'},
     {s:'Prevention',q:'Endophthalmitis after intravitreal injection is often caused by oral streptococci. What prevention does this point to?',o:['Routine post-injection oral antibiotics','Povidone-iodine 5% to the lashes and conjunctiva, a lid speculum, and no talking (or masks) during the injection','Injecting without a speculum','Using a larger needle'],a:1,e:'Povidone-iodine is the key step. Droplets from talking can carry oral flora, so masks and silence help. Routine post-injection antibiotics are not recommended.'}]},
   {t:'Bleb-related endophthalmitis',h:'Age 70, trabeculectomy 6 years ago with a thin cystic bleb; 1 day of pain, a milky bleb, hypopyon and vitritis. VA hand movements.',pk:1,
    stages:[{s:'Organisms',q:'Which organisms are typical in late bleb-related endophthalmitis?',o:['Coagulase-negative staphylococci only','Streptococci and Haemophilus influenzae: aggressive, fast-moving organisms','Fungi only','Acanthamoeba'],a:1,e:'Late bleb-related infection is often streptococcal or caused by H. influenzae, and the outcome is worse than after cataract surgery.'},
     {s:'Treatment',q:'What is the treatment?',o:['Topical antibiotics alone','Urgent tap and intravitreal antibiotics (or vitrectomy), with intensive topical and usually systemic antibiotics; treat the bleb leak','Bleb needling','Steroid drops only'],a:1,e:'Treat it as an emergency, like post-operative endophthalmitis. Avoid passing the needle through the bleb: inject in an inferior quadrant.'}]}];
  function draw(S){var x=S.cv.x,st=S.st,c=S.c,stg=S.stage;pqBg(x,480,480);
   if(stg&&stg.hand==='dilute'){x.fillStyle='#f6f9fd';x.fillRect(8,8,464,464);
    [['Vancomycin','500 mg vial',100,'#6a8fc7'],['Ceftazidime','1 g vial',320,'#7fbf8a']].forEach(function(v){x.fillStyle=v[3];x.fillRect(v[2]-30,120,60,110);x.fillStyle='#9aa7b6';x.fillRect(v[2]-20,100,40,22);x.fillStyle='#fff';x.fillRect(v[2]-26,150,52,46);
     pqTxt(x,v[0],v[2]-26,170,'#1b2a3a','bold 10px sans-serif');pqTxt(x,v[1],v[2]-24,186,'#1b2a3a','10px sans-serif')});
    x.strokeStyle='#1b2a3a';x.lineWidth=2;[[90,300],[310,300]].forEach(function(p){x.strokeRect(p[0],p[1],90,18);x.beginPath();x.moveTo(p[0]+90,p[1]+9);x.lineTo(p[0]+130,p[1]+9);x.stroke()});
    pqTxt(x,'Two drugs, two separate syringes and needles',100,380,'#1b2a3a','14px sans-serif');pqTxt(x,'Check your own hospital protocol and pharmacy guidance',100,404,'#5f6b7a','12px sans-serif');return}
   x.fillStyle='#e7c2a3';x.fillRect(8,8,464,464);x.fillStyle='#f4efe8';x.beginPath();x.ellipse(CX,CY,226,170,0,0,2*Math.PI);x.fill();x.save();x.clip();
   pqEye(x,CX,CY,RL,{rg:300,pupil:0.4});if(c.t.indexOf('Bleb')===0){x.fillStyle='rgba(245,245,240,.95)';x.beginPath();x.ellipse(CX,CY-RL-28,46,26,0,0,2*Math.PI);x.fill();x.strokeStyle='rgba(200,170,120,.9)';x.stroke();pqTxt(x,'bleb',CX-12,CY-RL-24,'#5f4a2a')}
   if(c.t.indexOf('Acute')===0||c.t.indexOf('Light')===0||c.t.indexOf('After')===0||c.t.indexOf('Bleb')===0){x.fillStyle='rgba(250,245,225,.92)';x.beginPath();x.moveTo(CX-RL*0.75,CY+RL*0.62);x.quadraticCurveTo(CX,CY+RL*0.98,CX+RL*0.75,CY+RL*0.62);x.closePath();x.fill()}
   x.setLineDash([3,4]);x.strokeStyle='rgba(30,80,140,.55)';x.lineWidth=1;[3.5,4].forEach(function(mm){x.beginPath();x.arc(CX,CY,RL+mm*PX,0,2*Math.PI);x.stroke()});x.setLineDash([]);x.restore();
   x.strokeStyle='#8a5a40';x.lineWidth=2;x.beginPath();x.ellipse(CX,CY,226,170,0,0,2*Math.PI);x.stroke();
   pqTxt(x,(c.pk?'Left':'Right')+' eye with a speculum. Dashed circles: 3.5 and 4 mm from the limbus',16,26,'#3b2618');pqTxt(x,c.pk?'nasal':'temporal',16,246,'#3b2618');pqTxt(x,c.pk?'temporal':'nasal',420,246,'#3b2618');
   if(st.site){x.fillStyle='#1D4E89';x.beginPath();x.arc(st.site.x,st.site.y,5,0,2*Math.PI);x.fill();x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke()}}
  function dilute(S,s,box,done){var A={};box.appendChild(el('p',{style:'font-size:14px'},'Target doses: <b>vancomycin 1 mg in 0.1 ml</b> and <b>ceftazidime 2 mg in 0.1 ml</b> (amikacin 0.4 mg in 0.1 ml if allergic to penicillin). One common method with sodium chloride 0.9%:'));
   var R=[['v1','Vancomycin 500 mg vial: add',[[2,'2 ml'],[5,'5 ml'],[10,'10 ml']],10],['v2','That gives',[[10,'10 mg/ml'],[50,'50 mg/ml'],[100,'100 mg/ml']],50],['v3','Take 1 ml of it and add',[[1,'1 ml'],[4,'4 ml'],[9,'9 ml']],4],['v4','Now 10 mg/ml: inject',[[0.05,'0.05 ml'],[0.1,'0.1 ml'],[0.2,'0.2 ml']],0.1],
    ['c1','Ceftazidime 1 g vial: add',[[5,'5 ml'],[10,'10 ml'],[20,'20 ml']],10],['c2','That gives',[[50,'50 mg/ml'],[100,'100 mg/ml'],[200,'200 mg/ml']],100],['c3','Take 1 ml of it and add',[[1,'1 ml'],[4,'4 ml'],[9,'9 ml']],4],['c4','Now 20 mg/ml: inject',[[0.05,'0.05 ml'],[0.1,'0.1 ml'],[0.2,'0.2 ml']],0.1]];
   R.forEach(function(r){pqSeg(box,r[1],r[2],null,function(v){A[r[0]]=v})});
   pqGo(box,'Check my preparation',function(){var wrong=R.filter(function(r){return A[r[0]]!==r[3]});var rows=R.map(function(r){var ok=A[r[0]]===r[3];return [r[1],pqG(A[r[0]]==null?'not chosen':(r[2].filter(function(o){return o[0]===A[r[0]]})[0]||[0,''])[1],ok)+(ok?'':' (correct: '+r[2].filter(function(o){return o[0]===r[3]})[0][1]+')')]});
    done(wrong.length?false:true,pqTable(rows)+(wrong.length?'A tenfold dilution error can destroy the retina (vancomycin and aminoglycosides are toxic in overdose; aminoglycosides cause macular infarction). Work it through: 500 mg in 10 ml is 50 mg/ml; 1 ml plus 4 ml is 10 mg/ml; 0.1 ml is 1 mg.':'Correct. Label each syringe, use a fresh filter needle to draw up and a 30G needle to inject, and inject the two drugs separately because they can precipitate together.'))})}
  function tap(S,s,box,done){var st=S.st,c=S.c,want=c.pk?4:3.5;st.site=null;st.ndl='23';st.vol=0.2;
   box.appendChild(el('p',{style:'font-size:14px'},'After povidone-iodine 5% and a speculum: click the entry site, choose the needle for the tap and the volume to withdraw, then inject.'));
   var sp=el('p',{'class':'ss-meta'},'Entry site: not chosen');box.appendChild(sp);
   pqSeg(box,'Tap needle',[['23','23G or 25G needle'],['30','30G needle'],['vit','Vitreous cutter (if available)']],st.ndl,function(v){st.ndl=v});
   pqSlider(box,'Volume to withdraw',0.05,0.6,0.05,st.vol,function(v){return v.toFixed(2)+' ml'},function(v){st.vol=v});
   function info(p){var dx=p.x-CX,dy=p.y-CY,r=Math.hypot(dx,dy),mm=(r-RL)/PX,a=Math.atan2(-dy,dx)*180/Math.PI;var tempo=c.pk?dx>0:dx<0;var horiz=Math.abs(dy)/r<0.26;var inf=dy>0;return {mm:mm,tempo:tempo,horiz:horiz,inf:inf,sup:dy<0}}
   S.cv.c.onclick=function(e){var p=ptr(S.cv,e);st.site=p;var I=info(p);sp.innerHTML='Entry site: <b>'+(I.mm<0?'on the cornea':I.mm.toFixed(1)+' mm from the limbus')+'</b>, '+(I.sup?'superior':'inferior')+(I.tempo?'-temporal':'-nasal');S.redraw()};
   pqGo(box,'Tap and inject',function(){if(!st.site){sp.innerHTML='<b>Click the entry site first.</b>';return}var I=info(st.site),m='',bad=false,warn=false;
    var dOk=Math.abs(I.mm-want)<=0.4;if(I.mm<0.5){bad=true;m+='That is the cornea or limbus. '}else if(I.mm<want-0.4){bad=true;m+=(c.pk?'In a phakic eye, entry closer than 3.5 to 4 mm risks hitting the lens. ':'Too close to the limbus: the needle passes through the ciliary body, which bleeds. ')}else if(I.mm>want+0.4){bad=I.mm>5.5;warn=true;m+='Too far back: beyond the pars plana you risk the peripheral retina. '}
    if(I.horiz){warn=true;m+='Avoid 3 and 9 o’clock, where the long posterior ciliary vessels and nerves run. '}
    if(c.t.indexOf('Bleb')===0&&I.sup){bad=true;m+='Never pass the needle near the bleb: use an inferior quadrant. '}
    if(st.ndl==='30'){warn=true;m+='A 30G needle is too thin to aspirate vitreous gel: use a 23G or 25G needle (or a vitreous cutter); keep 30G for injecting. '}
    var vOk=st.vol>=0.1&&st.vol<=0.3;if(!vOk){warn=true;m+=st.vol>0.3?'Withdrawing more than about 0.3 ml risks vitreous traction and a retinal tear: 0.1 to 0.2 ml is enough. ':'Too little for culture: aim for 0.1 to 0.2 ml. '}
    var rows=[['Distance from the limbus',pqG(I.mm.toFixed(1)+' mm (aim '+want+' mm, '+(c.pk?'phakic':'pseudophakic')+')',dOk?true:bad?false:'warn')],['Quadrant',(I.sup?'superior':'inferior')+(I.tempo?'-temporal':'-nasal')],['Tap needle',{'23':'23G or 25G','30':'30G',vit:'vitreous cutter'}[st.ndl]],['Volume withdrawn',pqG(st.vol.toFixed(2)+' ml',vOk?true:'warn')]];
    done(bad?false:warn?'warn':true,pqTable(rows)+(m||'Good tap: through the pars plana, needle aimed at the mid-vitreous, 0.1 to 0.2 ml withdrawn. Then inject each antibiotic slowly with its own syringe and needle, and check perfusion of the optic disc afterwards.'))})}
  pqRun(root,{cap:'',cases:CASES,draw:draw,hands:{dilute:dilute,tap:tap}})};

 /* ---------- Cyclodiode: transscleral diode cyclophotocoagulation with a G-probe ---------- */
 M.cyclo=function(root){
  var CX=240,CY=240,RL=140,PX=24;
  var Q_BLOCK={s:'Anaesthesia',q:'What anaesthesia does cyclodiode need?',o:['Topical drops only','A peribulbar, sub-Tenon’s or retrobulbar block (or general anaesthesia): the treatment is painful','None','Oral analgesia only'],a:1,e:'Each application heats the ciliary body and is painful, so a regional block (or general anaesthesia) is needed. Transillumination can show the ciliary body band when the anatomy is unusual.'};
  var Q_AFTER={s:'After care',q:'What do you give after treatment?',o:['Nothing','Topical steroid and a cycloplegic (for example atropine), continue glaucoma drops, check the pressure in 1 to 4 weeks; warn about pain, inflammation and possible repeat treatment','Pilocarpine to constrict the pupil','A pressure patch for a week'],a:1,e:'Inflammation is expected. The pressure falls over weeks; about a third of eyes need a repeat. Hypotony and phthisis are the serious risks, more so with high total energy.'};
  var CASES=[
   {t:'Blind painful eye with neovascular glaucoma',h:'Age 66; central retinal vein occlusion; no perception of light, IOP 48 mmHg on maximal drops, painful. Goal: comfort.',thr:2050,ext:[240,300],n:[16,22],pw:[1750,2250],
    stages:[Q_BLOCK,{hand:'laser',s:'Cyclodiode over about 270°'},Q_AFTER]},
   {t:'Seeing eye after failed trabeculectomy',h:'Age 59; POAG, VA 6/12, IOP 28 mmHg after a failed trabeculectomy; the patient is not fit for more surgery. Treat cautiously to protect vision.',thr:2000,ext:[150,210],n:[8,14],pw:[1250,1750],
    stages:[{s:'Choosing the treatment',q:'Why treat a seeing eye cautiously?',o:['It is less painful','Too much treatment can cause hypotony, macular oedema and loss of vision; start with a smaller dose and repeat if needed (micropulse cyclophotocoagulation is a gentler option)','Seeing eyes need more energy','There is no difference'],a:1,e:'Titrate: treat less (for example 180°, lower energy) and repeat later rather than overtreat. Micropulse transscleral laser sweeps the probe over each hemisphere with a lower, interrupted energy.'},
     {hand:'laser',s:'Cautious cyclodiode over about 180°'}]},
   {t:'Darkly pigmented brown eye',h:'Age 52, Indian patient with a dark brown iris and refractory secondary glaucoma after vitrectomy with silicone oil; poor vision. Pigmented eyes absorb more energy.',thr:1550,ext:[240,300],n:[16,22],pw:[1250,1750],
    stages:[{hand:'laser',s:'Cyclodiode in a pigmented eye'},{s:'Pops',q:'You hear repeated pops. What does a pop mean?',o:['The treatment is working best','Tissue has boiled and burst (ciliary body or scleral explosion): reduce the power by about 250 mW','The probe is broken','The pressure is now normal'],a:1,e:'A pop means too much energy for that tissue: more inflammation, haemorrhage and risk of scleral damage. Reduce the power until pops stop.'}]}];
  function rnd(S){S.st.seed=(S.st.seed*16807)%2147483647;return (S.st.seed%10000)/10000}
  function draw(S){var x=S.cv.x,st=S.st;pqBg(x,480,480);x.fillStyle='#f3eee6';x.beginPath();x.arc(CX,CY,232,0,2*Math.PI);x.fill();
   pqEye(x,CX,CY,RL,{rg:0,iris:S.c.thr<1600?'#2a170a':'#4e2f14',iris2:S.c.thr<1600?'#4a2a12':'#8a5a2b'});
   x.fillStyle='rgba(120,60,40,.15)';x.beginPath();x.arc(CX,CY,RL+3.5*PX,0,2*Math.PI);x.arc(CX,CY,RL+0.5*PX,0,2*Math.PI,true);x.fill();
   x.setLineDash([4,5]);x.strokeStyle='rgba(180,40,40,.7)';x.lineWidth=1.5;[0,Math.PI].forEach(function(a){x.beginPath();x.moveTo(CX+Math.cos(a)*(RL+6),CY);x.lineTo(CX+Math.cos(a)*230,CY);x.stroke()});x.setLineDash([]);
   pqTxt(x,'3 o’clock',406,232,'#8E1B1B');pqTxt(x,'9 o’clock',16,232,'#8E1B1B');pqTxt(x,'12',234,20,'#1b2a3a');pqTxt(x,'Shaded band: ciliary body, 0.5 to 3.5 mm behind the limbus',16,470,'#1b2a3a');
   (st.apps||[]).forEach(function(a){var r=a.r;x.save();x.translate(CX+Math.cos(a.a)*r,CY+Math.sin(a.a)*r);x.rotate(a.a);x.fillStyle=a.pop?'rgba(200,30,30,.9)':'rgba(40,90,160,.75)';x.fillRect(-10,-6,20,12);x.restore();
    if(a.pop){pqTxt(x,'pop',CX+Math.cos(a.a)*(r+26)-10,CY+Math.sin(a.a)*(r+26)+4,'#8E1B1B','bold 11px sans-serif')}})}
  function hand(S,s,box,done){var st=S.st,c=S.c;st.apps=[];st.pw=1750;st.dur=2000;st.seed=11;st.ign=0;st.lastPop=false;
   box.appendChild(el('p',{style:'font-size:14px'},'G-probe: its footplate edge sits at the limbus, so the fibre is about 1.2 mm behind it. Click around the limbus to place each application; set the power first.'));
   pqSlider(box,'Power',1000,2500,50,st.pw,function(v){return v+' mW'},function(v){st.pw=v});
   pqSeg(box,'Duration',[[1500,'1.5 s'],[2000,'2 s'],[4000,'4 s']],st.dur,function(v){st.dur=v});
   var log=el('p',{'class':'ss-meta'},'Applications: 0');box.appendChild(log);
   var un=el('button',{'class':'ss-b',type:'button'},'Undo last');un.onclick=function(){st.apps.pop();log.textContent='Applications: '+st.apps.length;S.redraw()};box.appendChild(un);
   S.cv.c.onclick=function(e){var p=ptr(S.cv,e),dx=p.x-CX,dy=p.y-CY,r=Math.hypot(dx,dy);if(r<RL*0.9||r>232)return;var a=Math.atan2(dy,dx);
    var E=st.pw*st.dur/2000,pp=Math.max(0,Math.min(0.92,(E-c.thr)/450+0.08*(E>c.thr-150)));var pop=rnd(S)<pp;
    var prev=st.apps[st.apps.length-1];if(prev&&prev.pop&&st.pw>=prev.pw)st.ign++;st.apps.push({a:a,r:r,pw:st.pw,dur:st.dur,pop:pop});
    log.innerHTML='Applications: '+st.apps.length+(pop?' · <b style="color:#8E1B1B">Pop!</b> Reduce the power by about 250 mW.':'');S.redraw()};
   pqGo(box,'Assess the treatment',function(){var A=st.apps,n=A.length;if(!n){log.innerHTML='<b>Place some applications first.</b>';return}
    var near=A.filter(function(a){var d=Math.abs(Math.sin(a.a));return d<Math.sin(12*Math.PI/180)}).length;
    var mm=A.map(function(a){return (a.r-RL)/PX});var ant=mm.filter(function(v){return v<0.6}).length,post=mm.filter(function(v){return v>2.2}).length;
    var sec={};A.forEach(function(a){sec[Math.floor(((a.a+2*Math.PI)%(2*Math.PI))/(Math.PI/12))]=1});var ext=Object.keys(sec).length*15;
    var pops=A.filter(function(a){return a.pop}).length,pwOk=A.filter(function(a){return a.pw>=c.pw[0]&&a.pw<=c.pw[1]}).length;
    var rows=[['Applications',pqG(n,n>=c.n[0]&&n<=c.n[1]?true:'warn')+' (aim '+c.n[0]+'–'+c.n[1]+')'],['Extent treated',pqG(ext+'°',ext>=c.ext[0]&&ext<=c.ext[1]?true:'warn')+' (aim '+c.ext[0]+'–'+c.ext[1]+'°)'],
     ['At 3 or 9 o’clock',pqG(near,near?false:true)],['Probe too far forward / too far back',pqG(ant+' / '+post,ant+post?'warn':true)],['Pops',pops+(st.ign?' ('+st.ign+' times the power was not reduced after a pop)':'')],['Applications in the suggested power range',pwOk+' of '+n+' ('+c.pw[0]+'–'+c.pw[1]+' mW)']];
    var m='';if(near)m+='Spare 3 and 9 o’clock, where the long posterior ciliary arteries and nerves run: burns there risk anterior segment ischaemia and pain. ';
    if(ant)m+='Applications placed too far forward burn the cornea and limbus; keep the footplate edge at the limbus. ';if(post)m+='Too far back misses the ciliary body (it lies 0.5 to 3.5 mm behind the limbus). ';
    if(ext>c.ext[1]||n>c.n[1])m+='Too much treatment raises the risk of hypotony and phthisis'+(c.t.indexOf('Seeing')===0?', and of losing vision in this seeing eye':'')+'. ';
    if(ext<c.ext[0]||n<c.n[0])m+='Too little treatment is unlikely to lower the pressure enough. ';if(st.ign)m+='After a pop, lower the power by about 250 mW before the next application. ';
    if(pwOk<n*0.7)m+='Most applications should be in the suggested power range for this eye. ';
    done(near?false:m?'warn':true,pqTable(rows)+(m||'Well judged: the right extent and energy, 3 and 9 o’clock spared, and power titrated to avoid pops.'))})}
  pqRun(root,{cap:'Limbus seen from the front. Each blue mark is one G-probe application; red ones popped.',cases:CASES,draw:draw,hands:{laser:hand}})};

 /* ---------- Ahmed glaucoma valve: plate placement, priming, tube entry ---------- */
 M.ahmed=function(root){
  var CX=240,CY=240,S=12,RL=6;// px per mm, limbus radius mm
  var MUS=[[90,7.7,'SR'],[180,6.9,'LR'],[270,6.5,'IR'],[0,5.5,'MR']];// right eye from the front: temporal (LR) on the left
  var Q_PRIME={s:'Priming',q:'Before you fix the plate, what must you do with the Ahmed valve?',o:['Nothing: it opens by itself','Prime it: flush balanced salt solution through the tube with a 27G or 30G cannula until fluid flows out of the valve','Cut the tube to its final length first','Soak it in povidone-iodine'],a:1,e:'The valve leaflets stick together when dry. Without priming, the valve may not open, and the pressure stays high after surgery.'};
  var Q_PATCH={s:'Covering the tube',q:'How do you protect the tube where it runs over the sclera?',o:['Leave it bare under conjunctiva','Cover it with a patch graft (donor sclera, cornea or pericardium) or a long scleral tunnel, then close the conjunctiva','Tie it down with a tight suture around the tube','Cover it with Tenon’s capsule only'],a:1,e:'A bare tube erodes through the conjunctiva, which risks endophthalmitis. A patch graft or long scleral tunnel prevents exposure.'};
  var Q_HYP={s:'The hypertensive phase',q:'Six weeks later the IOP has risen to 26 mmHg and the bleb over the plate is thick and tense. What is this?',o:['Tube blockage by iris in every case','The hypertensive phase: a thick fibrous capsule round the plate; it often settles; treat with drops and sometimes massage or needling','Endophthalmitis','Normal: ignore it'],a:1,e:'The hypertensive phase is common with the Ahmed valve between about 1 and 6 months. Aqueous suppressants usually control it while the capsule remodels.'};
  var CASES=[
   {t:'Neovascular glaucoma after PRP and anti-VEGF',h:'Age 62, right eye, pseudophakic; neovascular glaucoma from diabetic retinopathy, IOP 38 mmHg on maximal drops after PRP and anti-VEGF; vision 6/36.',tube:'ac',
    stages:[{s:'Why a tube',q:'Why choose an Ahmed valve rather than a trabeculectomy here?',o:['A trabeculectomy is always better','Trabeculectomy often fails in neovascular glaucoma; a valved tube gives a fairly immediate, more predictable pressure drop with less early hypotony','The Ahmed needs no follow-up','It is cheaper than drops'],a:1,e:'Active neovascularisation and inflammation scar a trabeculectomy. The Ahmed valve restricts flow at low pressures, so early hypotony is less common than with non-valved tubes.'},
     {hand:'plate',s:'Placing the plate'},Q_PRIME,{hand:'tube',s:'Tube entry into the anterior chamber'},Q_PATCH,Q_HYP]},
   {t:'Uveitic glaucoma, phakic',h:'Age 35, right eye; chronic anterior uveitis with steroid-related glaucoma, IOP 32 mmHg; clear lens; two previous episodes of synechiae.',tube:'ac',
    stages:[{hand:'plate',s:'Placing the plate'},{hand:'tube',s:'Tube entry in a phakic eye'},{s:'Phakic eye',q:'What is the main extra risk of a tube in the anterior chamber of a phakic eye?',o:['None','Tube touching the lens, causing a cataract, if it lies too close to the iris and lens','Corneal astigmatism only','Endophthalmitis is certain'],a:1,e:'Keep the tube parallel to the iris, in front of it, and away from both the lens and the cornea.'}]},
   {t:'After a corneal graft: tube in the sulcus',h:'Age 70, right eye; pseudophakic, failed then repeat penetrating keratoplasty; glaucoma uncontrolled; endothelial cell count 900 cells/mm².',tube:'sulcus',
    stages:[{s:'Where to put the tube',q:'Where is the safest place for the tube in this eye?',o:['Anterior chamber close to the graft','Ciliary sulcus (behind the iris, in front of the IOL) or pars plana if vitrectomised, away from the corneal endothelium','Through the graft itself','Suprachoroidal space'],a:1,e:'A tube in the anterior chamber speeds endothelial cell loss and graft failure. In a pseudophakic eye the sulcus keeps it away from the cornea.'},{hand:'plate',s:'Placing the plate'},Q_PRIME]}];
  function pol(a,mm){var t=a*Math.PI/180;return [CX+Math.cos(t)*mm*S,CY-Math.sin(t)*mm*S]}// angle 0 = nasal (right of image), 90 = up, 180 = temporal (left)
  function drawFront(S0){var x=S0.cv.x,st=S0.st;pqBg(x,480,480);x.fillStyle='#f3eee6';x.beginPath();x.arc(CX,CY,232,0,2*Math.PI);x.fill();
   MUS.forEach(function(m){var a=m[0],ins=RL+m[1];var p0=pol(a,ins),p1=pol(a,19.5);var w=10*S/2;x.save();x.translate(p0[0],p0[1]);x.rotate(Math.atan2(p1[1]-p0[1],p1[0]-p0[0]));x.fillStyle='rgba(190,70,60,.55)';x.fillRect(0,-w/2,Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),w);x.restore();
    var lp=pol(a,ins+3);pqTxt(x,m[2],lp[0]-8,lp[1]+4,'#5a1510','bold 12px sans-serif')});
   var so=pol(52,14);x.fillStyle='rgba(150,90,170,.45)';x.beginPath();x.ellipse(so[0],so[1],30,10,-0.7,0,2*Math.PI);x.fill();pqTxt(x,'SO tendon',so[0]-10,so[1]-14,'#4a2a5a','11px sans-serif');
   pqEye(x,CX,CY,RL*S,{rg:0});x.setLineDash([4,5]);x.strokeStyle='rgba(30,80,140,.5)';[8,10].forEach(function(mm){x.beginPath();x.arc(CX,CY,(RL+mm)*S,0,2*Math.PI);x.stroke()});x.setLineDash([]);
   pqTxt(x,'← temporal',8,16);pqTxt(x,'nasal →',422,16);pqTxt(x,'Dashed: 8 and 10 mm',8,462);pqTxt(x,'from the limbus',8,476);
   if(st.pl){var a=st.pl.a,d=st.pl.mm,t=a*Math.PI/180;var p=pol(a,RL+d+6.5);x.save();x.beginPath();x.arc(CX,CY,232,0,2*Math.PI);x.clip();x.save();x.translate(p[0],p[1]);x.rotate(Math.atan2(p[1]-CY,p[0]-CX));x.fillStyle='rgba(60,60,70,.7)';x.beginPath();x.ellipse(0,0,6.5*S,6.5*S,0,0,2*Math.PI);x.fill();x.restore();x.restore();
    var e=pol(a,RL+d);x.strokeStyle='#2a2a33';x.lineWidth=3;x.beginPath();x.moveTo(e[0],e[1]);var l=pol(a,RL-0.5);x.lineTo(l[0],l[1]);x.stroke()}}
  function hAC(xm,ph){return Math.min(0.7*xm,3*(1-Math.pow((6-xm)/6,2)))}
  function tubePts(st){var y0=0.9-0.3*st.e,a=st.ang*Math.PI/180,pts=[];for(var l=0;l<=st.L;l+=0.05)pts.push([l*Math.cos(a),y0+l*Math.sin(a)]);return pts}
  function drawCS(S0){var x=S0.cv.x,st=S0.st,ph=S0.c.t.indexOf('phakic')>0;pqBg(x,480,480);var K=60,OX=70,OY=330;function Q(p){return [OX+p[0]*K,OY-p[1]*K]}
   x.fillStyle='#141a22';x.fillRect(8,8,464,464);pqTxt(x,'Cross-section through the anterior chamber angle (1 mm grid)',16,28);
   x.strokeStyle='rgba(255,255,255,.06)';for(var g=0;g<7;g++){x.beginPath();x.moveTo(OX+g*K,40);x.lineTo(OX+g*K,460);x.stroke()}
   x.fillStyle='#bcd4e6';x.beginPath();var q=Q([0,0]);x.moveTo(q[0],q[1]);for(var xm=0;xm<=6.2;xm+=0.1){q=Q([xm,hAC(xm)]);x.lineTo(q[0],q[1])}for(xm=6.2;xm>=0;xm-=0.1){q=Q([xm,hAC(xm)+0.55+xm*0.02]);x.lineTo(q[0],q[1])}x.lineTo(OX-60,OY-80);x.lineTo(OX-60,OY-40);x.closePath();x.fill();
   x.fillStyle='#e9e4dc';x.fillRect(8,OY-40,OX-8,200);pqTxt(x,'sclera',14,OY+60,'#1b2a3a');
   x.fillStyle='#6b4423';var i0=Q([0,0]),i1=Q([6.4,0]);x.fillRect(i0[0],i0[1],i1[0]-i0[0],16);pqTxt(x,'iris',OX+200,OY+30,'#e8edf3');
   if(ph){x.fillStyle='rgba(220,220,190,.5)';x.beginPath();x.ellipse(OX+6.3*K,OY+78,3.2*K*0.8,62,0,0,2*Math.PI);x.fill();pqTxt(x,'lens',OX+300,OY+90,'#e8edf3')}
   pqTxt(x,'cornea',OX+250,OY-3.6*K,'#bcd4e6');pqTxt(x,'limbus →',8,OY-58,'#e8edf3','11px sans-serif');pqTxt(x,'anterior chamber',OX+170,OY-1.2*K,'#9fb3c8');
   var pts=tubePts(st);x.strokeStyle='#f5f5f5';x.lineWidth=5;x.lineCap='butt';x.beginPath();q=Q([-2.2,0.9-0.3*st.e-2.2*Math.tan(st.ang*Math.PI/180)]);x.moveTo(q[0],q[1]);pts.forEach(function(p){var r=Q(p);x.lineTo(r[0],r[1])});x.stroke();
   var tp=Q(pts[pts.length-1]);x.fillStyle=st.bev==='up'?'#9fd3ff':'#ffcf5a';x.beginPath();x.arc(tp[0],tp[1],4,0,2*Math.PI);x.fill()}
  function draw(S0){var h=S0.stage&&S0.stage.hand;if(h==='tube')drawCS(S0);else drawFront(S0)}
  function plate(S0,s,box,done){var st=S0.st;st.pl=null;box.appendChild(el('p',{style:'font-size:14px'},'Click where the front edge of the plate should sit (the plate lies behind it, towards the back of the eye).'));
   var inf=el('p',{'class':'ss-meta'},'Plate: not placed');box.appendChild(inf);
   S0.cv.c.onclick=function(e){var p=ptr(S0.cv,e),dx=p.x-CX,dy=CY-p.y,r=Math.hypot(dx,dy)/S-RL;var a=Math.atan2(dy,dx)*180/Math.PI;if(a<0)a+=360;if(r<1)return;st.pl={a:a,mm:r};
    var q=a<90?'superonasal':a<180?'superotemporal':a<270?'inferotemporal':'inferonasal';st.pl.q=q;inf.innerHTML='Plate: <b>'+q+'</b>, front edge '+r.toFixed(1)+' mm from the limbus';S0.redraw()};
   pqGo(box,'Fix the plate here',function(){if(!st.pl){inf.innerHTML='<b>Click to place the plate first.</b>';return}var p=st.pl,m='',bad=false,warn=false;
    var mus=MUS.filter(function(mm){var d=Math.abs(((p.a-mm[0])+540)%360-180);return d<18})[0];
    if(p.q==='superonasal'){warn=true;m+='The superonasal quadrant puts the plate against the superior oblique tendon and trochlea, which can cause diplopia (a Brown-like syndrome), and is close to the optic nerve. '}
    if(p.q.indexOf('inferior')===0){warn=true;m+='Inferior quadrants are used only when the superior ones are not available: the plate is more exposed and infection risk is higher. '}
    if(mus){bad=true;m+='The plate sits on the '+mus[2]+' muscle: place it between two recti and pass its wings under the muscle bellies, not on top of a muscle. '}
    if(p.mm<7){bad=p.mm<6;warn=true;m+='Too far forward: the plate edge would show and erode the conjunctiva, and may block lid closure. '}else if(p.mm>11){warn=true;m+='Too far back: the plate edge approaches the optic nerve. '}
    var rows=[['Quadrant',pqG(p.q,p.q==='superotemporal'?true:'warn')],['Front edge from the limbus',pqG(p.mm.toFixed(1)+' mm',p.mm>=7.5&&p.mm<=10.5?true:'warn')+' (aim 8 to 10 mm)'],['Clear of the recti',pqG(mus?'no ('+mus[2]+')':'yes',!mus)]];
    done(bad?false:warn?'warn':true,pqTable(rows)+(m||'Good: superotemporal, between the superior and lateral recti, 8 to 10 mm from the limbus. Fix it to the sclera with two non-absorbable sutures through the eyelets.'))})}
  function tube(S0,s,box,done){var st=S0.st;st.e=1;st.ang=10;st.L=4;st.bev='down';
   box.appendChild(el('p',{style:'font-size:14px'},'Trim the tube and enter the anterior chamber with a 23G needle, parallel to the iris. Adjust until the tube lies in the middle of the chamber.'));
   pqSlider(box,'Needle entry behind the limbus',0.5,3,0.25,st.e,function(v){return v+' mm'},function(v){st.e=v;S0.redraw()});
   pqSlider(box,'Angle to the iris plane',-10,25,1,st.ang,function(v){return v+'°'},function(v){st.ang=v;S0.redraw()});
   pqSlider(box,'Tube length in the chamber',0.5,5,0.25,st.L,function(v){return v+' mm'},function(v){st.L=v;S0.redraw()});
   pqSeg(box,'Bevel',[['up','Bevel up (towards the cornea)'],['down','Bevel down']],st.bev,function(v){st.bev=v;S0.redraw()});
   pqGo(box,'Insert the tube',function(){var pts=tubePts(st),ph=S0.c.t.indexOf('phakic')>0,ct=0,it=0,minC=9,minI=9;pts.forEach(function(p){if(p[0]<1.0)return;var c=hAC(p[0])-p[1];minC=Math.min(minC,c);minI=Math.min(minI,p[1]);if(c<0.25)ct++;if(p[1]<0.15)it++});
    var m='',bad=false,warn=false;if(ct){bad=minC<0.1;warn=true;m+='The tube runs too close to the cornea: endothelial touch causes corneal decompensation. Enter further back or flatten the angle. '}
    if(it){bad=bad||minI<0.02;warn=true;m+='The tube rests on the iris'+(ph?' and points at the lens':'')+': it can block or cause '+(ph?'a cataract':'inflammation')+'. Enter further forward or angle slightly up. '}
    if(st.L>3.25){warn=true;m+='Too long: it may touch the cornea or the pupil margin. Leave 2 to 3 mm in the chamber. '}else if(st.L<1.75){warn=true;m+='Too short: it can retract out of the chamber or be blocked by iris. Leave 2 to 3 mm. '}
    if(st.bev!=='up'){warn=true;m+='Cut the tube with the bevel facing up, towards the cornea, so iris does not block the opening. '}
    var rows=[['Closest to the cornea',pqG(minC<0?'touching':minC.toFixed(2)+' mm',minC>=0.25?true:minC>=0.1?'warn':false)],['Closest to the iris',pqG(minI.toFixed(2)+' mm',minI>=0.15?true:'warn')],['Length in the chamber',pqG(st.L+' mm',st.L>=2&&st.L<=3?true:'warn')],['Bevel',pqG(st.bev,st.bev==='up'?true:'warn')]];
    done(bad?false:warn?'warn':true,pqTable(rows)+(m||'Good position: the tube enters through the angle parallel to the iris, lies in the middle of the chamber away from the cornea and iris, with 2 to 3 mm inside and the bevel up.'))})}
  pqRun(root,{cap:'',cases:CASES,draw:draw,hands:{plate:plate,tube:tube}})};

 /* ---------- RGP contact lens fitting: fluorescein patterns ---------- */
 M.rgp=function(root){
  var CX=240,CY=240,PXM=44;// px per mm
  var CASES=[
   {t:'Spherical cornea',h:'Age 24, myope; keratometry 7.80 mm along 180 and 7.80 mm along 90 (43.25 D); spectacles −3.00 DS. First RGP fit with a 9.60 mm lens.',kf:7.8,ks:7.8,td:9.6,ok:[7.75,7.9],
    stages:[{hand:'fit',s:'Choosing the back optic zone radius'},
     {s:'Lens power',q:'You order BOZR 7.70 mm (0.10 mm steeper than K). Spectacles −3.00 DS. What lens power?',o:['−3.00 D','−3.50 D: a lens 0.10 mm steeper than K makes a +0.50 D tear lens, which you cancel','−2.50 D','−4.00 D'],a:1,e:'Each 0.05 mm steeper than K adds about +0.25 D of tear lens power. Vertex distance is negligible below 4 D.'}]},
   {t:'With-the-rule astigmatism',h:'Age 30; keratometry 7.80 mm along 180 and 7.50 mm along 90 (43.25 D and 45.00 D: 1.75 D with-the-rule); spectacles −2.00 / −1.75 × 180. 9.60 mm lens.',kf:7.8,ks:7.5,td:9.6,ok:[7.65,7.85],
    stages:[{hand:'fit',s:'Fitting an astigmatic cornea'},
     {s:'Residual astigmatism',q:'Why does a spherical RGP correct most of this astigmatism?',o:['It does not','The tear lens fills the space between the spherical lens back and the toric cornea, neutralising almost all corneal astigmatism','The lens bends to the cornea','The lens rotates'],a:1,e:'When the spectacle astigmatism comes from the cornea, a spherical RGP corrects it. Residual (lenticular) astigmatism remains if spectacle and corneal astigmatism differ. Above about 2.50 to 3.00 D of corneal astigmatism, a back-toric lens rocks less.'}]},
   {t:'Keratoconus',h:'Age 21; moderate keratoconus, cone below the centre; simulated K 7.00 mm and 6.60 mm; spectacles give 6/18. A 9.20 mm keratoconus lens (this model draws a simplified cone).',kf:7.1,ks:7.1,kc:1,td:9.2,ok:[6.9,7.15],
    stages:[{s:'The aim',q:'What fluorescein pattern do you aim for in keratoconus?',o:['Heavy central pooling with no touch','Three-point touch: light feather touch at the cone apex, with light bearing in the mid-periphery and some edge clearance','Heavy apical touch','Edge touch only'],a:1,e:'Heavy apical bearing can scar the cone; a vaulting lens with a large central pool traps bubbles and decentres. Three-point touch spreads the load.'},
     {hand:'fit',s:'Fitting the cone'}]}];
  function sagC(c,x,y){var h2=x*x+y*y,th=Math.atan2(y,x);var cs=Math.cos(th),sn=Math.sin(th);var r=1/(cs*cs/c.kf+sn*sn/c.ks);var p=c.kc?0.5:0.8;var s=(h2/r)/(1+Math.sqrt(Math.max(0.01,1-p*h2/(r*r))));
   if(c.kc){var dx=x-0.2,dy=y-1.0;s-=0.085*Math.exp(-(dx*dx+dy*dy)/(2*1.5*1.5))}return s}
  function sagL(rb,td,h){var z=(td-1.6)/2,h2=h*h;var s=(h2/rb)/(1+Math.sqrt(Math.max(0.01,1-h2/(rb*rb))));if(h>z){var u=(h-z)/(td/2-z);s-=0.11*u*u}return s}
  function field(c,rb){var td=c.td,R=td/2,N=96,g=[],mn=9;for(var j=0;j<=N;j++)for(var i=0;i<=N;i++){var x=-R+2*R*i/N,y=-R+2*R*j/N,h=Math.hypot(x,y);if(h>R)continue;var t=sagC(c,x,y)-sagL(rb,td,h);g.push([x,y,t,h]);if(t<mn)mn=t}
   g.forEach(function(p){p[2]=p[2]-mn+0.002});return g}
  function classify(c,g){var R=c.td/2,ctr=[],mid=[],edge=[];var apex=c.kc?[0.2,1.0]:[0,0];g.forEach(function(p){var da=Math.hypot(p[0]-apex[0],p[1]-apex[1]);if(da<0.9)ctr.push(p[2]);else if(p[3]>R*0.45&&p[3]<R*0.7)mid.push(p[2]);else if(p[3]>R-0.4)edge.push(p[2])});
   function avg(a){return a.reduce(function(s,v){return s+v},0)/a.length}function mn(a){return Math.min.apply(null,a)}
   var tc=avg(ctr),tm=avg(mid),tmin=mn(mid),te=avg(edge);var k;if(c.kc){k=tc>0.03?'steep':te>0.08?'flat':'align'}else if(tc>tm+0.010&&tc>0.025)k='steep';else if(tc<0.006&&tm>tc+0.005)k='flat';else k='align';return {tc:tc,tm:tm,tmin:tmin,te:te,k:k}}
  function draw(S){var x=S.cv.x,c=S.c,st=S.st;pqBg(x,480,480);x.fillStyle='#0a1430';x.fillRect(0,0,480,480);
   x.fillStyle='rgba(40,60,120,.6)';x.beginPath();x.arc(CX,CY,5.9*PXM,0,2*Math.PI);x.fill();
   if(st.rb){var g=st.g||(st.g=field(c,st.rb)),N=96,cell=c.td*PXM/N+1;g.forEach(function(p){var v=Math.min(1,p[2]/0.045);x.fillStyle='rgba('+Math.round(40+90*v)+','+Math.round(60+195*v)+','+Math.round(40+60*v)+','+(0.25+0.75*v)+')';x.fillRect(CX+p[0]*PXM-cell/2,CY+p[1]*PXM-cell/2,cell,cell)});
    x.strokeStyle='rgba(220,240,255,.7)';x.lineWidth=1.5;x.beginPath();x.arc(CX,CY,c.td/2*PXM,0,2*Math.PI);x.stroke();x.setLineDash([3,4]);x.beginPath();x.arc(CX,CY,(c.td-1.6)/2*PXM,0,2*Math.PI);x.stroke();x.setLineDash([])}
   pqTxt(x,'Cobalt blue light with a yellow filter: bright green = thick tear layer, dark = touch',10,20);pqTxt(x,'Dashed circle: back optic zone. 1 mm:',10,470);x.fillStyle='#fff';x.fillRect(250,465,PXM,3)}
  function hand(S,s,box,done){var st=S.st,c=S.c;st.rb=+(c.kf).toFixed(2);if(c.kc)st.rb=7.0;st.g=null;
   box.appendChild(el('p',{style:'font-size:14px'},'Change the back optic zone radius (BOZR) and watch the fluorescein pattern. Choose the fit you would order.'));
   var info=el('p',{'class':'ss-meta'});box.appendChild(info);
   function upd(){st.g=field(c,st.rb);var k=classify(c,st.g);info.innerHTML='BOZR '+st.rb.toFixed(2)+' mm ('+(337.5/st.rb).toFixed(2)+' D) · '+(Math.abs(st.rb-c.kf)<0.001?'on flat K':(st.rb<c.kf?'steeper':'flatter')+' than flat K by '+Math.abs(st.rb-c.kf).toFixed(2)+' mm');S.redraw();return k}
   pqSlider(box,'BOZR',6.0,8.4,0.05,st.rb,function(v){return v.toFixed(2)+' mm'},function(v){st.rb=v;upd()});upd();
   pqGo(box,'Order this lens',function(){var k=classify(c,st.g),ok=st.rb>=c.ok[0]-1e-6&&st.rb<=c.ok[1]+1e-6;var name={steep:c.kc?'steep (vaulting the cone, central pool)':'steep (central pooling, peripheral bearing)',flat:c.kc?'flat (heavy apical bearing, wide edge lift)':'flat (central touch, wide edge clearance)',align:c.kc?'three-point touch / near alignment':'alignment'}[k.k];
    var rows=[['BOZR',st.rb.toFixed(2)+' mm'],['Pattern',pqG(name,ok?true:'warn')],['Central tear layer',Math.round(k.tc*1000)+' µm'],['Mid-peripheral tear layer',Math.round(k.tm*1000)+' µm'],['Edge clearance',Math.round(k.te*1000)+' µm']];
    var m=ok?'':(st.rb<c.ok[0]?'Too steep: a central pool with peripheral bearing traps bubbles, can seal off tear exchange and gives fluctuating vision. Flatten the BOZR. ':'Too flat: central touch with a wide edge clearance makes the lens decentre (often high) and rock, and can mark the cornea. Steepen the BOZR. ');
    var good=c.kc?'Good: light apical feather touch with light mid-peripheral bearing, a narrow pool between, and edge clearance. Check the lens centres and moves 1 to 2 mm with each blink.':c.ks<c.kf?'Good: on or just steeper than flat K. On a with-the-rule cornea you see a band of light touch along the flat (horizontal) meridian and pooling above and below. Check the lens centres and moves 1 to 2 mm with each blink.':'Good: a thin, even tear layer (alignment) with a 0.4 to 0.6 mm band of edge clearance. Check the lens centres and moves 1 to 2 mm with each blink.';
    done(ok?true:'warn',pqTable(rows)+(m||good))})}
  pqRun(root,{cap:'Simulated fluorescein pattern of the lens on the eye.',cases:CASES,draw:draw,hands:{fit:hand},retry:function(S){S.st.g=null}})};


 M.quiz=function(root,Q,t){css();var w=el('div',{'class':'ss'});root.appendChild(w);quiz(w,Q,t)};
 return M;
})();
