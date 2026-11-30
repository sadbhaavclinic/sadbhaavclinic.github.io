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
 +'[data-theme=dark] .ss .ss-case,[data-theme=dark] .ss .ss-fb.info{background:#1a2230;color:#e8edf3}';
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
   q.o.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){if(done)return;done=true;if(k===q.a){score++;b.classList.add('ok')}else{b.classList.add('no');o.children[q.a].classList.add('ok')}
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
   var order=s.o.map(function(_,k){return k});if(!s.fixed)order.sort(function(a,b){return ((a*7+si*3+ci)%5)-((b*7+si*3+ci)%5)});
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
   if(p==='tear')return st.grab?'Tearing. Move in the direction you want the tear to go. Release and regrasp near the tear front to keep control.':'Step 2. <b>Grasp the flap</b>: press within 1 mm of the tear front (the white dot), then pull. The tear goes where you pull, but drifts outward the further you are from the tear front.';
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
   line(st.path,'rgba(255,255,255,'+vis+')',2.4);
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
  function advance(target){ // move tear front toward target by small steps
   var guard=0;while(guard++<40){var v={x:target.x-st.T.x,y:target.y-st.T.y};var d=len(v);if(d<0.35)break;
    var r=len(st.T)||1e-6;var rh={x:st.T.x/r,y:st.T.y/r};var vh={x:v.x/d,y:v.y/d};
    var lever=0.55*clamp((st.arc-1.3)/3,0,1);var ovdT=Math.max(0,(60-st.ovd)/110);var k=clamp(st.k0+lever+ovdT,0,0.88);
    var dir={x:vh.x*(1-k)+rh.x*k,y:vh.y*(1-k)+rh.y*k};var dl=len(dir);dir.x/=dl;dir.y/=dl;
    // the tear cannot turn more than ~25 degrees per 0.1 mm (it follows its own momentum)
    if(st.head){var a0=Math.atan2(st.head.y,st.head.x),a1=Math.atan2(dir.y,dir.x);var da=a1-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;da=clamp(da,-0.45,0.45);dir={x:Math.cos(a0+da),y:Math.sin(a0+da)}}
    st.head=dir;var step=0.06;var nT={x:st.T.x+dir.x*step,y:st.T.y+dir.y*step};
    var aOld=angleOf(st.T),aNew=angleOf(nT);var dA=aNew-aOld;while(dA>Math.PI)dA-=2*Math.PI;while(dA<-Math.PI)dA+=2*Math.PI;st.sweep+=dA;
    st.T=nT;st.path.push(nT);st.arc+=step;st.ovd=Math.max(0,st.ovd-st.c.leak*step*1.6);
    var rr=len(nT);
    if(rr>5.0){st.phase='fail';st.grab=false;st.warn='';panel();return}
    if(rr>4.5)st.warn='<b>The tear is heading to the periphery.</b> Pull back towards the centre now (and top up the OVD).';
    else if(rr>st.pr+0.05&&!st.ring)st.warn='The tear front is behind the iris: you cannot see it. Bring it back inside the pupil.';
    else if(st.warn&&st.warn.indexOf('periphery')>0)st.warn='';
    if(Math.abs(st.sweep)>2*Math.PI-0.5){var s0=st.path[0];var dd=len({x:nT.x-s0.x,y:nT.y-s0.y});
     if(dd<0.3||Math.abs(st.sweep)>2*Math.PI+0.35){finish(rr>=len(s0)-0.06&&dd<0.3);return}}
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
   if(st.phase==='tear'){var d=len({x:m.x-st.T.x,y:m.y-st.T.y});if(d>1.0){note('Grasp the flap close to the tear front: within 1 mm of the white dot.');return}st.grab=true;st.arc=0;st.regr++;e.preventDefault();panel();draw()}}
  function move(e){if(!st)return;var p=ptr(cv,e),m=mm(p);st.m=p;
   if(st.cutting){st.C=m;draw();e.preventDefault();return}
   if(st.grab&&st.phase==='tear'){advance(m);e.preventDefault();var w=st.warn;draw();if(st.phase==='tear'&&pan.querySelector('.ss-bar span'))pan.querySelector('.ss-bar span').style.width=Math.round(st.ovd)+'%';if(w!==st._lw){st._lw=w;panel()}}}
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
  s+='<defs><radialGradient id="rr'+(o.rh||'')+'" cx="45%" cy="42%" r="60%"><stop offset="0" stop-color="#f08a3c"/><stop offset=".75" stop-color="#c2461b"/><stop offset="1" stop-color="#7a2410"/></radialGradient></defs>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="180" fill="#8a6240"/><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="url(#rr'+(o.rh||'')+')"/>';
  if(!o.hide){
   var q=[[0,-1,1,0],[1,0,0,1],[0,1,-1,0],[-1,0,0,-1]];// quadrants via angles
   var rem=o.rem||0;
   for(var i=0;i<4;i++){if(i<rem)continue;var a0=-Math.PI/2+i*Math.PI/2,a1=a0+Math.PI/2,g=(o.cr?5:0);
    var gx=Math.cos(a0+Math.PI/4)*g,gy=Math.sin(a0+Math.PI/4)*g;
    s+='<path d="M'+(cx+gx)+' '+(cy+gy)+' L'+(cx+gx+Math.cos(a0)*rn)+' '+(cy+gy+Math.sin(a0)*rn)+' A'+rn+' '+rn+' 0 0 1 '+(cx+gx+Math.cos(a1)*rn)+' '+(cy+gy+Math.sin(a1)*rn)+' Z" fill="'+col+'" stroke="rgba(60,30,10,.35)"/>'}
   if(o.tr>=1&&!o.cr)s+='<rect x="'+(cx-14)+'" y="'+(cy-95)+'" width="28" height="190" rx="12" fill="rgba(90,40,15,.45)"/>';
   if(o.tr>=2&&!o.cr)s+='<rect x="'+(cx-95)+'" y="'+(cy-14)+'" width="190" height="28" rx="12" fill="rgba(90,40,15,.45)"/>';
   if(o.chop>=1)s+='<path d="M'+cx+' '+(cy-rn)+' L'+(cx+4)+' '+(cy-30)+' L'+(cx-3)+' '+(cy+40)+' L'+cx+' '+(cy+rn)+'" stroke="#2a1405" stroke-width="5" fill="none"/>';
   if(o.chop>=2)[30,150,210,330].forEach(function(d){var a=d*Math.PI/180;s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+Math.cos(a)*rn)+'" y2="'+(cy+Math.sin(a)*rn)+'" stroke="#2a1405" stroke-width="4"/>'});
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
    S.inj=true;clearInterval(timer);timer=setInterval(function(){if(!S.inj)return;S.p=Math.min(1.4,S.p+0.012*(S.c.k==='pxf'?0.8:1));S.trap+=0.012;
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
  left.appendChild(el('p',{'class':'ss-meta'},'Surgeon’s view. Degrees run anticlockwise from 3 o’clock, as on the planning printout. Drag on the image to rotate the IOL.'));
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
   x.textAlign='left';x.fillStyle='#fff';x.font='13px sans-serif';x.fillText('Blue: reference marks made sitting up',14,18)}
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
    f:[fig({hide:1,tear:1}),fig({hide:1,tear:1,ovd:1,label:'OVD over the tear'}),fig({hide:1,tear:1,ovd:1,label:'Cortex removed dry or bimanually'}),fig({hide:1,tear:1,label:'One-piece IOL in the bag, gently'})],
    steps:[
    {s:'Release vacuum; do not pull',q:'The capsule is caught in the I/A port. What do you do first?',o:['Release vacuum (reflux) to let the capsule go, keeping irrigation on','Pull the I/A tip back quickly','Increase vacuum to aspirate the capsule','Switch off the infusion'],a:0,e:'Reflux releases the capsule. Pulling extends the tear.'},
    {s:'OVD over the tear',q:'A small round tear without vitreous. Next?',o:['Fill the chamber with dispersive OVD over the tear before you continue','Carry on with the same settings','Perform a large vitrectomy at once','Close the eye and refer'],a:0,e:'OVD holds the vitreous face back while you finish.'},
    {s:'Remaining cortex: dry or bimanual, low flow',q:'How do you remove the remaining cortex?',o:['Low flow; dry aspiration with a cannula or bimanual I/A, working away from the tear','High vacuum straight over the tear','Leave all of it','Polish the capsule'],a:0,e:'Strip cortex towards the tear, not away from it, and keep flow low.'},
    {s:'IOL by the capsule left',q:'The tear is small, round and central; rhexis intact. Which IOL?',o:['A one-piece IOL placed gently in the bag (or a three-piece in the sulcus with optic capture if in doubt)','A one-piece acrylic in the sulcus','No IOL','An anterior chamber IOL'],a:0,e:'A small round tear is stable and can support an in-the-bag lens if you avoid stressing it. Never put a one-piece acrylic lens in the sulcus.'}]},
   {t:'Dropped nucleus',h:'During chop, a large piece of nucleus falls back through a posterior capsule tear and is now in the vitreous.',
    f:[fig({hide:1,tear:1,drop:1}),fig({hide:1,tear:1,drop:1,label:'Do not chase it'}),fig({hide:1,tear:1,cut:1,label:'Anterior vitrectomy, remove what is in front'}),fig({hide:1,tear:1,label:'IOL by support; refer'}),fig({hide:1,label:'Vitreoretinal surgery planned'})],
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
   s+='<rect x="0" y="40" width="'+W+'" height="190" fill="#e9e4dc"/><path d="M0 230 Q240 200 480 230 L480 360 L0 360 Z" fill="#9fd3ff" opacity=".35"/><text x="14" y="350" fill="#c9d4e0" font-size="12">cornea</text><text x="14" y="62" fill="#5a4a3a" font-size="12">sclera (12 o’clock)</text>';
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
   x.fillStyle='#e8edf3';x.font='13px sans-serif';x.textAlign='center';x.fillText('12',cx,22);x.fillText('6',cx,432);x.fillText('3',470,cy+4);x.fillText('9',10,cy+4);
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
   x.fillStyle='#e9e4dc';x.beginPath();x.arc(cx,cy,235,0,2*Math.PI);x.fill();x.fillStyle='rgba(190,210,225,.9)';x.beginPath();x.arc(cx,cy,5.75*S,0,2*Math.PI);x.fill();
   x.fillStyle='rgba(225,240,255,.95)';x.beginPath();x.arc(cx,cy,GR*S,0,2*Math.PI);x.fill();x.strokeStyle='#5a6a7a';x.lineWidth=2;x.beginPath();x.arc(cx,cy,GR*S,0,2*Math.PI);x.stroke();
   x.fillStyle='#e8edf3';x.font='12px sans-serif';x.textAlign='center';[[12,90],[3,0],[6,270],[9,180]].forEach(function(o){var a=o[1]*Math.PI/180;x.fillText(o[0],cx+Math.cos(a)*222,cy-Math.sin(a)*222+4)});x.textAlign='left';
   st.s.forEach(function(s,i){var a=s.a*Math.PI/180,r1=(GR-0.9)*S,r2=(GR+0.9)*S;x.strokeStyle=s.t>1.2?'#ff6b6b':s.t<0.8?'#ffcf5a':'#2f6bff';x.lineWidth=s.t>1.2?3:2;x.beginPath();x.moveTo(cx+Math.cos(a)*r1,cy-Math.sin(a)*r1);x.lineTo(cx+Math.cos(a)*r2,cy-Math.sin(a)*r2);x.stroke();
    x.fillStyle='#1b2a3a';x.font='10px sans-serif';x.fillText(i+1,cx+Math.cos(a)*(r2+8)-4,cy-Math.sin(a)*(r2+8)+4)});
   x.fillStyle='#c9d4e0';x.font='12px sans-serif';x.fillText('Blue: even  ·  red: tight  ·  yellow: loose',14,470)}
  cv.c.addEventListener('click',function(e){var p=ptr(cv,e);var dx=(p.x-cx)/S,dy=(cy-p.y)/S;var r=Math.sqrt(dx*dx+dy*dy);if(Math.abs(r-GR)>1.1){st.msg='Click on the graft–host junction.';st.msgc='warn';panel();return}if(st.s.length>=24)return;add(((Math.atan2(dy,dx)*180/Math.PI)+360)%360)});
  reset()};
 /* ---------- Lid margin laceration repair (drill) ---------- */
 M.lid=function(root){css();
  function fig(o){o=o||{};var s='<svg viewBox="0 0 480 340" role="img" aria-label="Lower lid laceration"><rect width="480" height="340" rx="12" fill="#0c0f14"/>';
   s+='<path d="M20 120 Q240 60 460 120 L460 300 L20 300 Z" fill="#d8a98a"/><path d="M20 120 Q240 60 460 120" stroke="#5a3a2a" stroke-width="3" fill="none"/>';
   s+='<path d="M40 112 Q240 56 440 112" stroke="#f2eee8" stroke-width="14" fill="none" opacity=".7"/><text x="30" y="60" fill="#c9d4e0" font-size="12">eye (above)</text>';
   for(var k=0;k<18;k++)s+='<line x1="'+(50+k*22)+'" y1="'+(125-Math.sin((k+2)/20*3.14)*44)+'" x2="'+(46+k*22)+'" y2="'+(140-Math.sin((k+2)/20*3.14)*44)+'" stroke="#2a1a10" stroke-width="2"/>';
   if(!o.closed){s+='<path d="M236 80 L222 300 L262 300 L248 80 Z" fill="#7a1d12"/>';if(o.notch)s+='<text x="280" y="200" fill="#7a0d05" font-size="13" font-weight="700">notched margin</text>'}
   if(o.canal)s+='<circle cx="120" cy="104" r="5" fill="#2a1a10"/><text x="70" y="160" fill="#5a2a00" font-size="13" font-weight="700">punctum and canaliculus</text>';
   if(o.margin)s+='<path d="M222 92 C232 86 252 86 262 92" stroke="#2f6bff" stroke-width="3" fill="none"/><text x="270" y="86" fill="#0d2a5c" font-size="13" font-weight="700">grey line suture</text>';
   if(o.tarsus)s+='<g stroke="#2f6bff" stroke-width="2"><line x1="228" y1="130" x2="256" y2="130"/><line x1="228" y1="150" x2="256" y2="150"/></g><text x="270" y="150" fill="#0d2a5c" font-size="13" font-weight="700">tarsal sutures (partial thickness)</text>';
   if(o.skin)s+='<g stroke="#111" stroke-width="2"><line x1="226" y1="190" x2="258" y2="190"/><line x1="226" y1="220" x2="258" y2="220"/><line x1="226" y1="250" x2="258" y2="250"/></g><text x="270" y="240" fill="#1b1b1b" font-size="13" font-weight="700">skin sutures</text>';
   if(o.label)s+='<text x="14" y="328" fill="#e8edf3" font-size="14">'+o.label+'</text>';return s+'</svg>'}
  var C=[{t:'Full-thickness lower lid margin laceration',h:'Age 28, cut by glass; full-thickness laceration through the lower lid margin, lateral to the punctum; globe intact.',
   f:[fig({}),fig({label:'Globe examined first'}),fig({margin:1,label:'Margin aligned first'}),fig({margin:1,tarsus:1,label:'Tarsus approximated'}),fig({margin:1,tarsus:1,skin:1,label:'Skin closed; margin sutures tied away from the cornea'}),fig({closed:1,label:'Smooth margin, no notch'})],
   steps:[
   {s:'Examine the globe first',q:'Before repairing the lid, what must you do?',o:['Examine the globe for an open injury, and check the canaliculus','Repair the lid at once','Give a tetanus booster only','Patch both eyes'],a:0,e:'A lid laceration can hide a ruptured globe; an open globe takes priority. Lacerations medial to the punctum often cut the canaliculus.'},
   {s:'Align the margin first (grey line)',q:'Which structure do you suture first?',o:['The margin: a suture through the grey line (or the meibomian gland line) to align it exactly','The skin','The tarsus','The conjunctiva'],a:0,e:'Exact alignment of the margin decides whether a notch remains. Place it first, leave it long, and use it to align the rest.'},
   {s:'Tarsus: partial thickness, absorbable',q:'How do you close the tarsal plate?',o:['Partial-thickness absorbable sutures (for example 6-0) so nothing rubs the cornea','Full-thickness nylon through the conjunctiva','Leave the tarsus open','Skin glue'],a:0,e:'The tarsus gives the lid its strength. Full-thickness sutures through the conjunctiva would rub the cornea.'},
   {s:'Skin last; tie margin sutures away from the cornea',q:'And finally?',o:['Close the skin, and tie the margin sutures with long ends held away from the cornea (tucked under a skin suture)','Leave the skin open','Tie margin sutures with short ends on the conjunctival side','Close skin before the margin'],a:0,e:'Long ends secured under a skin suture cannot rub the cornea.'},
   {s:'Result',q:'A week later the margin shows a small notch. The most likely cause?',o:['The margin was not aligned exactly, or the tarsus was not closed','Too many skin sutures','Using absorbable tarsal sutures','Removing the sutures at 1 to 2 weeks'],a:0,e:'Notches come from poor margin alignment or missing tarsal support; eversion of the edges at the margin helps prevent them.'}]},
   {t:'Medial laceration through the canaliculus',h:'Age 6, dog bite; laceration medial to the lower punctum.',
    f:[fig({canal:1}),fig({canal:1,label:'Canalicular laceration suspected'}),fig({canal:1,label:'Repair within about 48 hours'}),fig({canal:1,closed:1,label:'Stent in place; lid closed'})],
    steps:[
    {s:'Suspect the canaliculus',q:'A laceration medial to the punctum suggests:',o:['A canalicular laceration: probe the punctum to confirm','Only a skin cut','A lacrimal gland injury','An orbital fracture always'],a:0,e:'Medial lid lacerations, especially from dog bites, often divide the canaliculus.'},
    {s:'Repair early with a stent',q:'How and when do you repair it?',o:['Within about 24 to 48 hours, finding both cut ends and placing a mono- or bicanalicular stent','Wait a month for swelling to settle','Close the skin only','Probe and syringe weekly instead'],a:0,e:'Early repair over a stent gives the best chance of a working canaliculus; the stent is usually left for several weeks to a few months.'},
    {s:'Antibiotics and tetanus for bites',q:'Additional care after a dog bite?',o:['Tetanus cover, antibiotic prophylaxis and rabies risk assessment','Nothing more','Steroids only','Delay all treatment'],a:0,e:'Bites are contaminated wounds; check tetanus and rabies risk and give antibiotic prophylaxis.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings of the lower lid; not to scale.'})};

 /* ---------- Retina: RD repair choice, vitrectomy steps, macular hole ---------- */
 function rdFig(o){o=o||{};var W=480,H=400,cx=240,cy=200,R=180;// right eye, as drawn on a retinal chart (12 at top)
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Retinal drawing"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#c8673a"/><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#e8edf3" stroke-dasharray="4 5" opacity=".5"/>';
  for(var h=1;h<=12;h++){var a=(h*30-90)*Math.PI/180;s+='<text x="'+(cx+Math.cos(a)*(R+12)-5)+'" y="'+(cy+Math.sin(a)*(R+12)+4)+'" fill="#c9d4e0" font-size="11">'+h+'</text>'}
  if(o.det&&o.det[0]%12===o.det[1]%12){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="rgba(170,190,210,.75)"/>';o=Object.assign({},o,{det:null})}
  if(o.det){var a0=(o.det[0]*30-90)*Math.PI/180,a1=(o.det[1]*30-90)*Math.PI/180,r0=o.mac?0:(o.det[2]||70);
   s+='<path d="M'+(cx+Math.cos(a0)*r0)+' '+(cy+Math.sin(a0)*r0)+' L'+(cx+Math.cos(a0)*R)+' '+(cy+Math.sin(a0)*R)+' A'+R+' '+R+' 0 '+(((o.det[1]-o.det[0]+12)%12)>6?1:0)+' 1 '+(cx+Math.cos(a1)*R)+' '+(cy+Math.sin(a1)*R)+' L'+(cx+Math.cos(a1)*r0)+' '+(cy+Math.sin(a1)*r0)+' Z" fill="rgba(170,190,210,.75)" stroke="#e8edf3" stroke-width="1"/>'}
  s+='<circle cx="'+(cx+48)+'" cy="'+cy+'" r="16" fill="#f3c99a"/><circle cx="'+(cx-30)+'" cy="'+cy+'" r="6" fill="'+(o.mac?'rgba(170,190,210,1)':'#7a2410')+'"/>';
  (o.br||[]).forEach(function(b){var a=(b[0]*30-90)*Math.PI/180,r=b[1]||150;var X=cx+Math.cos(a)*r,Y=cy+Math.sin(a)*r;if(b[2]==='giant'){s+='<path d="M'+(cx+Math.cos(a-0.5)*165)+' '+(cy+Math.sin(a-0.5)*165)+' A165 165 0 0 1 '+(cx+Math.cos(a+0.6)*165)+' '+(cy+Math.sin(a+0.6)*165)+'" stroke="#d01e1e" stroke-width="6" fill="none"/>'}
   else s+='<path d="M'+(X-7)+' '+(Y-3)+' q7 -10 14 0 q-7 12 -14 0z" fill="#d01e1e" stroke="#fff" stroke-width=".8"/>'});
  if(o.pvr)for(var k=0;k<5;k++){var a2=(k*0.6+2.3),r2=120;s+='<path d="M'+(cx+Math.cos(a2)*r2-8)+' '+(cy+Math.sin(a2)*r2)+' l16 0 M'+(cx+Math.cos(a2)*r2)+' '+(cy+Math.sin(a2)*r2-8)+' l0 16" stroke="#fff" stroke-width="2"/>'}
  if(o.buckle)s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R-26)+'" fill="none" stroke="#9fd3ff" stroke-width="12" opacity=".55"/>';
  if(o.label)s+='<text x="14" y="'+(H-12)+'" fill="#e8edf3" font-size="13">'+o.label+'</text>';
  s+='<text x="14" y="22" fill="#c9d4e0" font-size="12">Retinal chart, right eye (grey = detached; red = breaks)</text>';return s+'</svg>'}
 function ppvFig(o){o=o||{};var W=480,H=380,cx=240,cy=200,R=150;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Section through the eye during vitrectomy"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/><defs><clipPath id="gl'+(o.k||0)+'"><circle cx="'+cx+'" cy="'+cy+'" r="'+(R-8)+'"/></clipPath></defs>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#e9e4dc"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(R-8)+'" fill="'+(o.vit===0?'#1a2433':'rgba(200,215,230,.35)')+'"/>';
  s+='<g clip-path="url(#gl'+(o.k||0)+')">';
  if(o.vit!==0&&o.core)s+='<circle cx="'+cx+'" cy="'+cy+'" r="80" fill="#1a2433"/>';
  if(o.fill)s+=o.fill>=1?'<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="'+(o.oil?'rgba(255,214,120,.55)':'rgba(255,255,255,.55)')+'"/>':'<circle cx="'+cx+'" cy="'+(cy+10)+'" r="'+(R*o.fill)+'" fill="rgba(255,255,255,.55)" stroke="#fff"/>';
  var rr=R-11,ra=15*Math.PI/180,rb=165*Math.PI/180;s+='</g><path d="M'+(cx+rr*Math.cos(ra))+' '+(cy+rr*Math.sin(ra))+' A'+rr+' '+rr+' 0 0 1 '+(cx+rr*Math.cos(rb))+' '+(cy+rr*Math.sin(rb))+'" stroke="#c8673a" stroke-width="5" fill="none"/>';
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
   f:[ppvFig({iol:1}),ppvFig({iol:1,ports:1,label:'Three 23 or 25 gauge ports'}),ppvFig({iol:1,ports:1,label:'Infusion checked inside the eye'}),ppvFig({iol:1,ports:1,tools:1,core:1,label:'Core vitrectomy'}),ppvFig({iol:1,ports:1,tools:1,core:1,tri:1,label:'Triamcinolone shows the hyaloid'}),ppvFig({iol:1,ports:1,tools:1,core:1,label:'Peripheral shave with indentation'}),ppvFig({iol:1,ports:1,tools:1,vit:0,fill:1,label:'Fluid–air exchange'}),ppvFig({iol:1,ports:1,vit:0,fill:1,laser:1,label:'Endolaser around the break'}),ppvFig({iol:1,vit:0,fill:0.7,label:'Gas tamponade; position as advised'})],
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
   f:[ppvFig({mh:1,label:'Full-thickness macular hole'}),ppvFig({mh:1,ports:1,tools:1,core:1,label:'Vitrectomy and PVD'}),ppvFig({mh:1,ports:1,tools:1,core:1,peel:1,label:'ILM stained and peeled'}),ppvFig({ports:1,tools:1,vit:0,fill:1,label:'Fluid–gas exchange'}),ppvFig({vit:0,fill:0.8,label:'Gas; posture as advised'})],
   steps:[
   {s:'Vitrectomy and PVD',q:'First?',o:['Vitrectomy with induction of a posterior vitreous detachment if not already present','Laser the hole','Inject anti-VEGF','Observe for a year'],a:0,e:'Relieving traction is the first step.'},
   {s:'Stain and peel the ILM',q:'What improves closure rates?',o:['Staining (for example brilliant blue) and peeling the internal limiting membrane around the hole','Laser around the hole','No peel','Peel only the outer retina'],a:0,e:'ILM peeling improves anatomical closure; inverted ILM flaps can help large or chronic holes.'},
   {s:'Fluid–gas exchange',q:'Tamponade?',o:['Fluid–air then gas (SF6 or C2F6), or air in some cases','Silicone oil for every hole','Balanced salt solution only','No tamponade'],a:0,e:'Gas holds the edges together while they close; the choice depends on hole size and surgeon preference.'},
   {s:'Positioning and gas warnings',q:'After surgery?',o:['Positioning as advised (often face down for a few days), and no flying or nitrous oxide while gas remains','Strict bed rest for a month','Fly home the same day','Remove the gas next day'],a:0,e:'Positioning regimes vary between surgeons; the gas warnings do not.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original drawings; not to scale.'})};

 /* ---------- Retinal laser: PRP and barrage ---------- */
 M.prp=function(root){css();
  var CASES=[
   {t:'PRP for proliferative diabetic retinopathy',k:'prp',ideal:260,h:'Age 52, new vessels on the disc; first session of panretinal photocoagulation (right eye, light fundus).'},
   {t:'PRP in a darkly pigmented fundus',k:'prp',ideal:170,h:'Age 47, severe NPDR progressing to PDR; darkly pigmented fundus absorbs more energy.'},
   {t:'Barrage of a horseshoe tear',k:'bar',ideal:220,h:'Age 58, acute PVD with a flat horseshoe tear at 11 o’clock in the periphery; no subretinal fluid.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,480);var cap=el('p',{'class':'ss-meta'});left.appendChild(cap);
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st,S=16,FX=200,FY=240;// fovea screen position, px per mm
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  var VES=[[[4.5,-0.3],[3,-2.2],[0,-3.4],[-3.5,-3.4],[-7,-2.6],[-10,-1.8]],[[4.5,0.3],[3,2.2],[0,3.4],[-3.5,3.4],[-7,2.6],[-10,1.8]],[[4.6,-0.6],[6,-3.5],[7,-7]],[[4.6,0.6],[6,3.5],[7,7]],[[4.2,-0.4],[2.6,-4.2],[1.6,-8.5]],[[4.2,0.4],[2.6,4.2],[1.6,8.5]]];
  function reset(i){var c=CASES[i];S=c.k==='bar'?40:16;FX=c.k==='bar'?240:200;FY=240;st={i:i,c:c,b:[],pw:200,sp:c.k==='bar'?300:500,gap:1,pat:1,res:''};
   [].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});
   cap.textContent=c.k==='bar'?'Peripheral view centred on the tear (1 mm scale shown). Place burns on attached retina around the tear.':'Right eye: macula at the left of the disc. The dashed circle is 3 mm from the fovea (stay outside it); the small circle is 0.5 mm from the disc margin.';panel();draw()}
  function d(a,b){return Math.sqrt((a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y))}
  function onVessel(p){for(var v=0;v<VES.length;v++){var L=VES[v];for(var i=1;i<L.length;i++){var A={x:L[i-1][0],y:L[i-1][1]},B={x:L[i][0],y:L[i][1]};var vx=B.x-A.x,vy=B.y-A.y,l2=vx*vx+vy*vy;var t=Math.max(0,Math.min(1,((p.x-A.x)*vx+(p.y-A.y)*vy)/l2));if(d(p,{x:A.x+t*vx,y:A.y+t*vy})<0.18)return true}}return false}
  var TEAR={x:0,y:0,r:0.9};
  function addBurn(p){var c=st.c,sp=st.sp/1000,I=st.pw/c.ideal;var b={x:p.x,y:p.y,r:sp/2,I:I};
   if(c.k==='prp'){b.mac=d(p,{x:0,y:0})<3.0;b.disc=d(p,{x:4.5,y:0})<1.4;b.ves=onVessel(p);b.out=d(p,{x:0,y:0})>13.5}else{b.inTear=d(p,TEAR)<TEAR.r}
   b.ovl=st.b.some(function(o){return d(o,b)<(o.r+b.r)*0.85});st.b.push(b)}
  function place(p){var n=st.pat,step=(st.sp/1000)*(1+st.gap);var off=(n-1)/2;for(var i=0;i<n;i++)for(var j=0;j<n;j++)addBurn({x:p.x+(i-off)*step,y:p.y+(j-off)*step});st.res='';panel();draw()}
  function panel(){var c=st.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   function seg(lbl,key,opts){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));opts.forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st[key]===o[0]?'true':'false'},o[1]);b.onclick=function(){st[key]=o[0];panel()};r.appendChild(b)});pan.appendChild(r)}
   seg('Spot size (retina)','sp',[[200,'200 µm'],[300,'300 µm'],[500,'500 µm']]);
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Power'));var i=el('input',{type:'range',min:60,max:500,step:10,value:st.pw,'aria-label':'Laser power'});var v=el('span',{'class':'ss-val'},st.pw+' mW (0.1 s)');i.oninput=function(){st.pw=+i.value;v.textContent=st.pw+' mW (0.1 s)'};r.appendChild(i);r.appendChild(v);pan.appendChild(r);
   seg('Spacing','gap',[[0.5,'½ burn width'],[1,'1 burn width'],[2,'2 burn widths']]);seg('Pattern','pat',[[1,'Single'],[3,'3 × 3'],[4,'4 × 4']]);
   var r2=el('div',{'class':'ss-row'});var ck=el('button',{'class':'ss-b pri',type:'button'},'Assess the treatment');ck.onclick=assess;r2.appendChild(ck);
   var un=el('button',{'class':'ss-b',type:'button'},'Undo last click');un.onclick=function(){st.b.splice(st.b.length-st.pat*st.pat,st.pat*st.pat);st.res='';panel();draw()};r2.appendChild(un);
   var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=function(){reset(st.i)};r2.appendChild(rs);pan.appendChild(r2);
   pan.appendChild(el('p',{style:'font-size:14px'},'Burns placed: <b>'+st.b.length+'</b>. Titrate first: aim for a light grey-white burn.'));
   if(st.res)pan.appendChild(el('div',null,st.res))}
  function assess(){var c=st.c,B=st.b,n=B.length;if(!n){st.res='<div class="ss-fb warn">Place some burns first.</div>';panel();return}
   var light=B.filter(function(b){return b.I<0.75}).length,hot=B.filter(function(b){return b.I>1.35}).length,ov=B.filter(function(b){return b.ovl}).length;var rows=[],bad=0;
   if(c.k==='prp'){var mac=B.filter(function(b){return b.mac}).length,disc=B.filter(function(b){return b.disc}).length,ves=B.filter(function(b){return b.ves}).length;bad=mac+disc;
    var Q=[0,0,0,0];B.forEach(function(b){if(b.mac||b.disc||b.out)return;var q=(b.y<0?0:2)+(b.x<0?0:1);Q[q]++});
    rows=[['Burns',n],['In the macular zone (within 3 mm of the fovea)',mac?'<span class="ss-bad">'+mac+'</span>':'<span class="ss-good">0</span>'],['Within 0.5 mm of the disc',disc?'<span class="ss-bad">'+disc+'</span>':'<span class="ss-good">0</span>'],['On a major vessel',ves?'<span class="ss-mid">'+ves+'</span>':'<span class="ss-good">0</span>'],['Overlapping burns',ov?'<span class="ss-mid">'+ov+'</span>':'<span class="ss-good">0</span>'],['Too light / too hot',light+' / '+hot],['By quadrant (ST, SN, IT, IN)',Q.join(', ')]];
    var t=mac?'Burns inside the macular zone can destroy central vision: stay at least 2 disc diameters (about 3 mm) from the fovea, outside the arcades temporally. ':'';
    t+=disc?'Keep 0.5 mm from the disc margin to spare the nerve fibre layer. ':'';t+=ves?'Avoid major vessels: burns on them bleed or occlude them. ':'';t+=ov?'Overlapping burns add up to large scars: leave about one burn width between them. ':'';t+=hot?'Very white burns (too much power) risk Bruch membrane rupture and pain: reduce the power. ':'';t+=light>n/3?'Many burns are too light to work: increase the power until you see a light grey-white burn. ':'';
    if(!t)t='Well placed burns. A full PRP is usually about 1,200 to 1,600 burns of 500 µm (or more with short-pulse pattern lasers), often over 2 or 3 sessions; the inferior retina is often treated first in case vitreous haemorrhage later blocks the view.';
    st.res='<table class="ss-t">'+rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</table><div class="ss-fb '+(bad?'no':(ves||ov||hot)?'warn':'ok')+'">'+t+'</div>'}
   else{var inT=B.filter(function(b){return b.inTear}).length;var sec=new Array(24).fill(0);B.forEach(function(b){var dd=d(b,TEAR);if(dd>=TEAR.r+0.1&&dd<=TEAR.r+1.6){var a=Math.atan2(b.y-TEAR.y,b.x-TEAR.x);sec[Math.floor(((a+Math.PI)/(2*Math.PI))*24)%24]++}});
    var cov=sec.filter(function(x){return x>=2}).length/24;rows=[['Burns',n],['Burns on the tear or its flap',inT?'<span class="ss-bad">'+inT+'</span>':'<span class="ss-good">0</span>'],['Surrounded (2 or more burns in each sector)',Math.round(cov*100)+'%'],['Too light / too hot',light+' / '+hot]];
    var ok=cov>=0.9&&!inT&&light<n/3&&hot<n/4;var t2=ok?'A complete barrage: 2 to 3 rows of closely spaced burns all the way round the tear on attached retina, including in front of it. The scar takes about 10 to 14 days to become strong.':(cov<0.9?'Gaps in the barrage let fluid track under the retina: surround the tear completely, including the anterior side towards the ora. ':'')+(inT?'Do not treat the tear or the flap itself: treat the attached retina around it. ':'')+(light>=n/3?'Burns are too light: increase the power. ':'');
    st.res='<table class="ss-t">'+rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</table><div class="ss-fb '+(ok?'ok':'warn')+'">'+t2+'</div>'}
   panel()}
  function P(p){return [FX+p.x*S,FY+p.y*S]}
  function draw(){var x=cv.x,c=st.c;x.clearRect(0,0,480,480);x.fillStyle='#050505';x.fillRect(0,0,480,480);
   x.save();x.beginPath();x.arc(240,240,228,0,2*Math.PI);x.clip();var gr=x.createRadialGradient(FX,FY,10,240,240,260);gr.addColorStop(0,c.ideal<200?'#9a3a1a':'#e0783e');gr.addColorStop(1,c.ideal<200?'#5a1f0c':'#a64320');x.fillStyle=gr;x.fillRect(0,0,480,480);
   if(c.k==='prp'){var dp=P({x:4.5,y:0});x.fillStyle='#f3c99a';x.beginPath();x.arc(dp[0],dp[1],0.9*S,0,2*Math.PI);x.fill();
    x.strokeStyle='#7d1508';x.lineCap='round';VES.forEach(function(L,k){x.lineWidth=k<2?4:3;x.beginPath();L.forEach(function(p,i){var q=P({x:p[0],y:p[1]});i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.stroke()});
    x.fillStyle='rgba(90,20,6,.5)';x.beginPath();x.arc(FX,FY,0.8*S,0,2*Math.PI);x.fill();
    x.setLineDash([5,5]);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1.2;x.beginPath();x.arc(FX,FY,3*S,0,2*Math.PI);x.stroke();x.beginPath();x.arc(dp[0],dp[1],1.4*S,0,2*Math.PI);x.stroke();x.setLineDash([])}
   else{var tp=P(TEAR);x.fillStyle='rgba(160,50,30,.9)';x.beginPath();x.moveTo(tp[0]-TEAR.r*S,tp[1]);x.quadraticCurveTo(tp[0],tp[1]-TEAR.r*S*1.6,tp[0]+TEAR.r*S,tp[1]);x.quadraticCurveTo(tp[0],tp[1]+TEAR.r*S*0.7,tp[0]-TEAR.r*S,tp[1]);x.fill();x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke();
    x.fillStyle='rgba(200,180,170,.55)';x.beginPath();x.ellipse(tp[0],tp[1]+TEAR.r*S*0.35,TEAR.r*S*0.8,TEAR.r*S*0.35,0,0,2*Math.PI);x.fill();
    x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('ora serrata (anterior) ↑',150,30);x.fillText('posterior ↓',200,470)}
   st.b.forEach(function(b){var q=P(b),r=Math.max(2,b.r*S);var I=b.I;var col=I<0.75?'rgba(255,235,210,'+(0.15+I*0.3)+')':I<=1.35?'rgba(240,240,235,.85)':'rgba(255,255,255,1)';x.fillStyle=col;x.beginPath();x.arc(q[0],q[1],r,0,2*Math.PI);x.fill();
    if(I>1.35){x.strokeStyle='rgba(150,0,0,.8)';x.lineWidth=1.5;x.beginPath();x.arc(q[0],q[1],r+1.5,0,2*Math.PI);x.stroke()}});
   x.restore();x.fillStyle='rgba(255,255,255,.85)';x.fillRect(16,462,S,3);x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('1 mm',16,456)}
  cv.c.addEventListener('click',function(e){var p=ptr(cv,e);if((p.x-240)*(p.x-240)+(p.y-240)*(p.y-240)>228*228)return;place({x:(p.x-FX)/S,y:(p.y-FY)/S})});
  reset(0)};
 /* ---------- Anterior segment lasers: YAG capsulotomy, laser PI, SLT ---------- */
 M.alaser=function(root){css();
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
   cap.textContent=c.k==='yag'?'Retroillumination through a dilated pupil: grey = opacified capsule; the circle is the 6 mm IOL optic. Click to fire.':c.k==='lpi'?'Iris through an iridotomy lens; 12 o’clock at the top. Click to choose the site, then fire.':'Gonioscopy lens view of the meshwork as a ring; click along the ring to place spots.';panel();draw()}
  function panel(){var c=st.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Energy'));var mx=c.k==='slt'?1.6:c.k==='lpi'?8:4,mn=c.k==='slt'?0.3:0.5,step=0.1;var i=el('input',{type:'range',min:mn,max:mx,step:step,value:st.E,'aria-label':'Energy'});var v=el('span',{'class':'ss-val'},st.E.toFixed(1)+' mJ');i.oninput=function(){st.E=+i.value;v.textContent=st.E.toFixed(1)+' mJ'};r.appendChild(i);r.appendChild(v);pan.appendChild(r);
   if(c.k==='yag'){var r2=el('div',{'class':'ss-row'});r2.appendChild(el('label',null,'Focus'));[['ant','On the IOL'],['cap','On the capsule'],['post','Just behind the capsule']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':st.focus===o[0]?'true':'false'},o[1]);b.onclick=function(){st.focus=o[0];panel()};r2.appendChild(b)});pan.appendChild(r2)}
   if(c.k==='lpi'&&c.thick>4){var ar=el('button',{'class':'ss-b',type:'button','aria-pressed':st.argon?'true':'false'},'Pre-treat with argon (thins the iris)');ar.onclick=function(){if(st.depth>0){st.res='<div class="ss-fb warn">Argon pre-treatment is done before the YAG shots.</div>';panel();return}st.argon=!st.argon;panel()};pan.appendChild(ar)}
   var r3=el('div',{'class':'ss-row'});var ck=el('button',{'class':'ss-b pri',type:'button'},'Assess');ck.onclick=assess;r3.appendChild(ck);var rs=el('button',{'class':'ss-b warn',type:'button'},'Start again');rs.onclick=function(){reset(st.i)};r3.appendChild(rs);pan.appendChild(r3);
   var info=c.k==='yag'?'Shots: <b>'+st.shots.length+'</b> · total energy <b>'+st.shots.reduce(function(a,s){return a+s.E},0).toFixed(1)+' mJ</b> · IOL pits <b>'+st.pits+'</b>':c.k==='lpi'?(st.site?'Site chosen. Shots: <b>'+st.shots.length+'</b>'+(st.patent?' · <b>patent</b>':''):'Click the iris to choose the site.'):'Spots: <b>'+st.spots.length+'</b>'+(st.bub?' · bubbles at this energy':'');
   pan.appendChild(el('p',{style:'font-size:14px'},info));if(st.res)pan.appendChild(el('div',null,st.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:6px'},c.k==='yag'?'Start low (about 1 to 1.5 mJ), focus just behind the capsule, and open a cruciate or circular opening of about 3.5 to 4 mm, starting away from the visual axis.':c.k==='lpi'?'Choose a crypt in the peripheral third of the iris, superiorly under the lid or temporally; avoid 12 o’clock where bubbles collect. Patency: you see the lens capsule through the hole, or a gush of pigment and aqueous.':'Titrate: raise energy until fine champagne bubbles appear, then reduce by 0.1 mJ. About 50 adjacent, non-overlapping spots per 180°.'))}
  function fire(p){var c=st.c;
   if(c.k==='yag'){var r=Math.sqrt(p.x*p.x+p.y*p.y);if(r>3.2)return;var pit=st.focus==='ant'||(st.focus==='cap'&&st.E>2.2)||st.E>3;if(pit)st.pits++;var rad=0.18+0.17*Math.sqrt(st.E);for(var gx=-3.2;gx<=3.2;gx+=0.1)for(var gy=-3.2;gy<=3.2;gy+=0.1){if((gx-p.x)*(gx-p.x)+(gy-p.y)*(gy-p.y)<=rad*rad)st.open[gx.toFixed(1)+','+gy.toFixed(1)]=1}
    st.shots.push({x:p.x,y:p.y,E:st.E,pit:pit})}
   else if(c.k==='lpi'){if(!st.site){var r2=Math.sqrt(p.x*p.x+p.y*p.y);if(r2<2.2||r2>5.6){st.res='<div class="ss-fb warn">Choose a site on the iris, not in the pupil or beyond the limbus.</div>';panel();return}st.site=p;st.res='';panel();draw();return}
    if(st.patent)return;var need=st.c.thick*(st.argon?0.5:1);st.depth+=st.E/3;st.shots.push({E:st.E});if(st.E>6||(st.c.thick>4&&!st.argon&&st.shots.length>4))st.bleed=true;if(st.depth>=need)st.patent=true}
   else{var a=Math.atan2(p.y,p.x);var r3=Math.sqrt(p.x*p.x+p.y*p.y);if(r3<4.2||r3>5.6)return;st.titr.push(st.E);st.bub=st.E>=c.thr;st.spots.push({a:a,E:st.E,bub:st.bub})}
   st.res='';panel();draw()}
  function assess(){var c=st.c,t,ok;
   if(c.k==='yag'){var cl=0;for(var r=0.1;r<=3.2;r+=0.1){var all=true;for(var a=0;a<6.28&&all;a+=0.2){var gx=(Math.round(Math.cos(a)*r*10)/10).toFixed(1),gy=(Math.round(Math.sin(a)*r*10)/10).toFixed(1);if(!st.open[gx+','+gy])all=false}if(all)cl=r;else break}
    var dia=2*cl,tot=st.shots.reduce(function(s,x){return s+x.E},0);ok=dia>=3.5&&!st.pits;
    t='<table class="ss-t"><tr><td>Clear central opening</td><td>'+dia.toFixed(1)+' mm '+(dia>=3.5?'<span class="ss-good">enough</span>':'<span class="ss-mid">too small (aim 3.5 to 4 mm)</span>')+'</td></tr><tr><td>Shots / total energy</td><td>'+st.shots.length+' / '+tot.toFixed(1)+' mJ</td></tr><tr><td>IOL pits</td><td>'+(st.pits?'<span class="ss-bad">'+st.pits+'</span>':'<span class="ss-good">0</span>')+'</td></tr></table>';
    t+='<div class="ss-fb '+(ok?'ok':'warn')+'">'+(st.pits?'Pits come from focusing on the IOL or using too much energy: focus just behind the capsule and start low. ':'')+(dia<3.5?'Open more: a small opening still scatters light and can close down. ':'')+(ok?'Good capsulotomy. Check the pressure about an hour later; a pressure rise is the commonest early problem, and warn about floaters and retinal detachment symptoms.':'')+'</div>'}
   else if(c.k==='lpi'){if(!st.site){st.res='<div class="ss-fb warn">Choose the site first.</div>';panel();return}var r2=Math.sqrt(st.site.x*st.site.x+st.site.y*st.site.y),clock=(Math.round(((Math.atan2(st.site.x,-st.site.y)*180/Math.PI)+360)%360/30)%12)||12;
    var periph=r2>=4.0,top=clock===12,goodLoc=[10,11,1,2,3,9].indexOf(clock)>=0;ok=st.patent&&periph&&!top&&goodLoc&&!st.bleed;
    t='<table class="ss-t"><tr><td>Site</td><td>'+clock+' o’clock, '+(periph?'<span class="ss-good">peripheral</span>':'<span class="ss-mid">too central</span>')+'</td></tr><tr><td>Patent</td><td>'+(st.patent?'<span class="ss-good">Yes</span>':'<span class="ss-bad">Not yet</span>')+'</td></tr><tr><td>Shots</td><td>'+st.shots.length+'</td></tr><tr><td>Bleeding</td><td>'+(st.bleed?'<span class="ss-mid">Yes: press the contact lens to stop it</span>':'<span class="ss-good">No</span>')+'</td></tr></table>';
    t+='<div class="ss-fb '+(ok?'ok':'warn')+'">'+(top?'At 12 o’clock gas bubbles gather and hide the site. ':'')+(!periph?'A central iridotomy risks the lens and visual symptoms: use the peripheral third. ':'')+(!goodLoc&&!top?'Use a site covered by the lid (about 11 or 1 o’clock) or temporally (3 or 9 o’clock) to reduce glare. ':'')+(c.thick>4&&!st.argon?'Thick brown irides are easier and bleed less with argon pre-treatment. ':'')+(!st.patent?'Keep firing at the same spot until the lens capsule shows through. ':'')+(ok?'Good iridotomy. Check pressure 1 hour later, continue steroid drops for a few days and confirm the angle has opened on gonioscopy.':'')+'</div>'}
   else{var deg=0;if(st.spots.length){var as=st.spots.map(function(s){return (s.a*180/Math.PI+360)%360}).sort(function(a,b){return a-b});var gaps=as.map(function(a,i){return ((as[(i+1)%as.length]-a)+360)%360});deg=360-Math.max.apply(null,gaps)}
    var n=st.spots.length,bubAll=st.spots.filter(function(s){return s.bub}).length,ov=0;var asr=st.spots.map(function(s){return s.a}).sort();for(var k=1;k<asr.length;k++)if(Math.abs(asr[k]-asr[k-1])<0.025)ov++;
    var per180=deg?n*180/deg:0;var titr=st.titr.length&&Math.max.apply(null,st.titr)>=c.thr;ok=deg>=170&&per180>=40&&per180<=65&&bubAll<=n*0.3&&titr;
    t='<table class="ss-t"><tr><td>Arc treated</td><td>'+Math.round(deg)+'°</td></tr><tr><td>Spots per 180°</td><td>'+Math.round(per180)+' (aim about 50)</td></tr><tr><td>Spots with large bubbles</td><td>'+bubAll+'</td></tr><tr><td>Overlapping</td><td>'+ov+'</td></tr></table>';
    t+='<div class="ss-fb '+(ok?'ok':'warn')+'">'+(!titr?'You never found the bubble threshold: titrate up until fine bubbles appear, then reduce by 0.1 mJ. ':'')+(bubAll>n*0.3?'Most spots produced bubbles: reduce the energy just below the threshold. ':'')+(deg<170?'Treat the full 180° (or 360°). ':'')+(per180>65?'Spots are crowded: place them adjacent but not overlapping. ':'')+(ok?'Good SLT. Check pressure about an hour later; full effect takes 6 to 8 weeks.':'')+'</div>'}
   st.res=t;panel()}
  function P(p){return [cx+p.x*S,cy+p.y*S]}
  function draw(){var x=cv.x,c=st.c;x.clearRect(0,0,480,480);x.fillStyle='#050505';x.fillRect(0,0,480,480);
   if(c.k==='yag'){x.fillStyle='#8a6240';x.beginPath();x.arc(cx,cy,230,0,2*Math.PI);x.fill();var gr=x.createRadialGradient(cx,cy,10,cx,cy,3.3*S);gr.addColorStop(0,'#f08a3c');gr.addColorStop(1,'#a8401c');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,3.4*S,0,2*Math.PI);x.fill();
    for(var gx=-3.2;gx<=3.2;gx+=0.1)for(var gy=-3.2;gy<=3.2;gy+=0.1){if(gx*gx+gy*gy>3.2*3.2)continue;if(st.open[gx.toFixed(1)+','+gy.toFixed(1)])continue;var q=P({x:gx,y:gy});x.fillStyle='rgba(200,200,195,'+(0.55+0.15*Math.sin(gx*7)*Math.cos(gy*5))+')';x.fillRect(q[0]-2,q[1]-2,4.2,4.2)}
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
 function lidFig(o){o=o||{};var W=480,H=300,cx=240,cy=150;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Eyelids"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
  s+='<rect x="20" y="20" width="440" height="260" rx="40" fill="#d8a98a"/>';
  var up=o.ptosis||0;// mm of ptosis, cornea radius ~ 55 px (11.5 mm), so 4.8 px/mm
  s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="150" ry="62" fill="#f4efe8"/><circle cx="'+cx+'" cy="'+cy+'" r="55" fill="#6b4a2e"/><circle cx="'+cx+'" cy="'+cy+'" r="20" fill="#111"/><circle cx="'+(cx+6)+'" cy="'+(cy-6)+'" r="4" fill="#fff"/>';
  // upper lid edge: MRD1 normally ~4 mm above the reflex; ptosis lowers it
  var ul=cy-4.5*4.8-55*0.15+up*4.8;s+='<path d="M80 '+(cy+4)+' Q'+cx+' '+(ul-58)+' 400 '+(cy+4)+' L400 20 L80 20 Z" fill="#d8a98a"/><path d="M80 '+(cy+4)+' Q'+cx+' '+(ul-58)+' 400 '+(cy+4)+'" stroke="#5a3a2a" stroke-width="3" fill="none"/>';
  if(o.crease!==0)s+='<path d="M95 '+(cy-30)+' Q'+cx+' '+(ul-95-(o.highCrease?18:0))+' 385 '+(cy-30)+'" stroke="#a87458" stroke-width="2" fill="none"/>';
  var lo=o.lower||'normal';var ly=cy+50;
  if(lo==='ectropion'||lo==='medial'||lo==='cicatricial'||lo==='paralytic'){var qx=lo==='medial'?140:cx,dep=lo==='medial'?110:(lo==='paralytic'?130:150);s+='<path d="M80 '+(cy+4)+' Q'+qx+' '+(cy+dep+40)+' 400 '+(cy+4)+'" fill="#c0392b" opacity=".85"/>';s+='<path d="M80 '+(cy+4)+' Q'+qx+' '+(cy+dep)+' 400 '+(cy+4)+' L400 280 L80 280 Z" fill="#d8a98a"/><path d="M80 '+(cy+4)+' Q'+qx+' '+(cy+dep)+' 400 '+(cy+4)+'" stroke="#5a3a2a" stroke-width="3" fill="none"/>';if(lo==='cicatricial')for(var k=0;k<4;k++)s+='<path d="M'+(170+k*30)+' 240 l12 -30" stroke="#9a6a50" stroke-width="3"/>'}
  else{s+='<path d="M80 '+(cy+4)+' Q'+cx+' '+(ly+(lo==='entropion'?-6:14))+' 400 '+(cy+4)+' L400 280 L80 280 Z" fill="#d8a98a"/><path d="M80 '+(cy+4)+' Q'+cx+' '+(ly+(lo==='entropion'?-6:14))+' 400 '+(cy+4)+'" stroke="#5a3a2a" stroke-width="3" fill="none"/>'}
  if(lo==='ectropion'||lo==='medial'||lo==='cicatricial'||lo==='paralytic'){s+='<path d="M'+(cx-150)+' '+cy+' A150 62 0 0 0 '+(cx+150)+' '+cy+' A150 62 0 0 0 '+(cx-150)+' '+cy+'Z" fill="#f4efe8"/><circle cx="'+cx+'" cy="'+cy+'" r="55" fill="#6b4a2e"/><circle cx="'+cx+'" cy="'+cy+'" r="20" fill="#111"/><circle cx="'+(cx+6)+'" cy="'+(cy-6)+'" r="4" fill="#fff"/><path d="M80 '+(cy+4)+' Q'+cx+' '+(ul-58)+' 400 '+(cy+4)+' L400 20 L80 20 Z" fill="#d8a98a"/><path d="M80 '+(cy+4)+' Q'+cx+' '+(ul-58)+' 400 '+(cy+4)+'" stroke="#5a3a2a" stroke-width="3" fill="none"/>';if(o.crease!==0)s+='<path d="M95 '+(cy-30)+' Q'+cx+' '+(ul-95)+' 385 '+(cy-30)+'" stroke="#a87458" stroke-width="2" fill="none"/>'}
  for(var k2=0;k2<12;k2++){var X=120+k2*22,Y=cy+40+(lo==='entropion'?-12:lo==='ectropion'||lo==='cicatricial'?42:lo==='paralytic'?36:lo==='medial'?(X<220?34:26):26);s+='<line x1="'+X+'" y1="'+Y+'" x2="'+(X+2)+'" y2="'+(Y+(lo==='entropion'?-14:12))+'" stroke="#2a1a10" stroke-width="2"/>'}
  if(o.tt)for(var k3=0;k3<10;k3++){var X2=140+k3*20;s+='<line x1="'+X2+'" y1="'+(ul-2)+'" x2="'+(X2+4)+'" y2="'+(ul+16)+'" stroke="#2a1a10" stroke-width="2"/>'}
  if(o.sac)s+='<ellipse cx="72" cy="'+(cy+30)+'" rx="22" ry="18" fill="#c44a3a" opacity=".85"/>';
  if(o.chalazion)s+='<ellipse cx="290" cy="'+(ul-28)+'" rx="16" ry="12" fill="#c98a6a" stroke="#9a5a40"/>';
  if(o.label)s+='<text x="14" y="294" fill="#e8edf3" font-size="13">'+o.label+'</text>';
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
 function frontEye(o){o=o||{};var W=480,H=320,cx=240,cy=160;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Front view of the eye"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/><ellipse cx="'+cx+'" cy="'+cy+'" rx="210" ry="120" fill="#f4efe8"/>';
  if(o.vessels!==0)for(var k=0;k<8;k++)s+='<path d="M'+(40+k*8)+' '+(120+k*10)+' q40 '+(k%2?8:-8)+' 80 0" stroke="#d86a6a" stroke-width="1.2" fill="none" opacity=".6"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="70" fill="#6b4a2e"/><circle cx="'+cx+'" cy="'+cy+'" r="24" fill="#111"/>';
  if(o.ptery)s+='<path d="M40 '+(cy-50)+' L'+(cx-70+o.ptery)+' '+(cy-8)+' Q'+(cx-60+o.ptery)+' '+cy+' '+(cx-70+o.ptery)+' '+(cy+8)+' L40 '+(cy+50)+' Z" fill="rgba(230,150,140,.8)" stroke="#c0605a"/>';
  if(o.bare)s+='<path d="M60 '+(cy-30)+' L'+(cx-72)+' '+(cy-14)+' L'+(cx-72)+' '+(cy+14)+' L60 '+(cy+30)+' Z" fill="#fbfaf6" stroke="#bbb" stroke-dasharray="4 3"/>';
  if(o.graft)s+='<path d="M60 '+(cy-30)+' L'+(cx-72)+' '+(cy-14)+' L'+(cx-72)+' '+(cy+14)+' L60 '+(cy+30)+' Z" fill="rgba(240,200,190,.7)" stroke="#2f6bff" stroke-width="2"/>';
  if(o.donor)s+='<path d="M'+(cx+40)+' '+(cy-120)+' L'+(cx+110)+' '+(cy-108)+' L'+(cx+95)+' '+(cy-70)+' L'+(cx+45)+' '+(cy-76)+' Z" fill="#fbfaf6" stroke="#2f6bff" stroke-dasharray="4 3"/><text x="'+(cx+48)+'" y="'+(cy-52)+'" fill="#1b3a6b" font-size="12" font-weight="700">donor site</text>';
  if(o.muscle){var x0=o.muscle==='MR'?cx-105:cx+105;s+='<rect x="'+(o.muscle==='MR'?x0-90:x0)+'" y="'+(cy-26)+'" width="90" height="52" fill="rgba(180,60,60,.55)" stroke="#8a2a2a"/>';if(o.hook)s+='<path d="M'+(o.muscle==='MR'?x0-60:x0+60)+' '+(cy-70)+' l0 100 l10 0" stroke="#5a6a7a" stroke-width="4" fill="none"/>';if(o.suture)s+='<line x1="'+x0+'" y1="'+(cy-22)+'" x2="'+x0+'" y2="'+(cy+22)+'" stroke="#7b2cbf" stroke-width="3"/>';if(o.moved)s+='<line x1="'+(o.muscle==='MR'?x0-30:x0+30)+'" y1="'+(cy-30)+'" x2="'+(o.muscle==='MR'?x0-30:x0+30)+'" y2="'+(cy+30)+'" stroke="#2f6bff" stroke-width="3" stroke-dasharray="5 3"/>'}
  if(o.label)s+='<text x="14" y="'+(H-12)+'" fill="#e8edf3" font-size="13">'+o.label+'</text>';return s+'</svg>'}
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


 M.quiz=function(root,Q,t){css();var w=el('div',{'class':'ss'});root.appendChild(w);quiz(w,Q,t)};
 return M;
})();
