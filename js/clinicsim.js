/* RPC Rounds Clinic Simulators: teaching models of clinical tests (not physical simulations).
   Original drawings and code. One file for all modules; each page calls one CLINSIM.<module>(root). */
var CLINSIM=(function(){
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
 /* ---------- Swinging flashlight test (RAPD) ---------- */
 M.rapd=function(root){css();
  // aR/aL: afferent defect in log units (0 = normal); eff: 'R'/'L' efferent (fixed dilated) ; horner: 'R'/'L'
  var CASES=[
   {t:'Blurred right eye, pain on eye movement',h:'Age 27, right eye vision 6/36 over 5 days, pain on moving the eye.',aR:0.6,aL:0,ans:'R',g:0.6,dx:'Right optic neuritis: a moderate right RAPD.'},
   {t:'Sudden painless loss, left eye',h:'Age 71, sudden loss of vision in the left eye an hour ago; vision perception of light.',aR:0,aL:1.2,ans:'L',g:1.2,dx:'Left central retinal artery occlusion: a dense left RAPD.'},
   {t:'Routine check',h:'Age 45, presbyopia, no complaints.',aR:0,aL:0,ans:'N',g:0,dx:'Normal: equal responses whichever eye is lit.'},
   {t:'Dense cataract right eye',h:'Age 76, mature cataract right eye, vision hand movements.',aR:0,aL:0,ans:'N',g:0,dx:'A dense cataract does not cause an RAPD (it scatters light rather than blocking it). An RAPD here would mean retinal or optic nerve disease behind the cataract: scan the posterior segment.'},
   {t:'Advanced glaucoma, worse left eye',h:'Age 64, primary open-angle glaucoma; left cup–disc ratio 0.9, right 0.6.',aR:0,aL:0.3,ans:'L',g:0.3,dx:'Asymmetric glaucoma: a mild left RAPD (about 0.3 log units).'},
   {t:'Droopy right lid, dilated pupil',h:'Age 58, sudden double vision; right ptosis; right eye down and out; right pupil fixed and dilated.',aR:0,aL:0,eff:'R',ans:'N',g:0,dx:'Right third nerve palsy: an efferent defect. The right pupil cannot react, so judge the RAPD from the left pupil only (reverse RAPD): the left pupil responds equally from both sides, so there is no RAPD.'},
   {t:'Small right pupil, mild ptosis',h:'Age 50, after neck surgery; right upper lid 2 mm lower.',aR:0,aL:0,horner:'R',ans:'N',g:0,dx:'Right Horner syndrome: anisocoria, but both pupils react normally and there is no RAPD.'},
   {t:'Bilateral optic atrophy',h:'Age 33, slowly falling vision in both eyes for a year; both discs pale.',aR:0.6,aL:0.6,ans:'N',g:0,dx:'Symmetric bilateral optic neuropathy: no RAPD, because the test compares the two eyes. Both pupils react sluggishly.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,500,250);
  left.appendChild(el('p',{'class':'ss-meta'},'You face the patient in a dim room: the patient’s right eye is on your left. Watch the pupils the moment the light arrives on each eye.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S,raf;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],light:null,fR:0,fL:0,dR:6.5,dL:6.5,auto:false,tAuto:0,show:false,ans:null,res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel()}
  function base(eye){return S.c.horner===eye?-1.6:0}
  function target(){var c=S.c;if(!S.light)return 6.8;var a=S.light==='R'?c.aR+S.fR:c.aL+S.fL;var drive=Math.pow(10,-a);return 6.9-3.4*Math.sqrt(drive)}
  function step(dt){var t=target();['R','L'].forEach(function(e){var k='d'+e;var tt=S.c.eff===e?7.2:t+base(e);var tau=tt<S[k]?0.18:0.7;S[k]+=(tt-S[k])*(1-Math.exp(-dt/tau))});
   if(S.auto){S.tAuto+=dt;if(S.tAuto>2.2){S.tAuto=0;S.light=S.light==='R'?'L':'R'}}}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Torch'));
   [['R','On right eye'],['L','On left eye']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.light===o[0]&&!S.auto?'true':'false'},o[1]);b.onclick=function(){S.auto=false;S.light=o[0];panel()};r.appendChild(b)});
   var sw=el('button',{'class':'ss-b',type:'button','aria-pressed':S.auto?'true':'false'},'Swing (every 2 s)');sw.onclick=function(){S.auto=!S.auto;if(S.auto&&!S.light)S.light='R';panel()};r.appendChild(sw);
   var off=el('button',{'class':'ss-b',type:'button'},'Torch off');off.onclick=function(){S.auto=false;S.light=null;panel()};r.appendChild(off);pan.appendChild(r);
   ['R','L'].forEach(function(e){var rr=el('div',{'class':'ss-row'});rr.appendChild(el('label',null,'Filter over '+(e==='R'?'right':'left')+' eye'));[0,0.3,0.6,0.9,1.2].forEach(function(v){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S['f'+e]===v?'true':'false'},v?v.toFixed(1)+' log':'none');b.onclick=function(){S['f'+e]=v;panel()};rr.appendChild(b)});pan.appendChild(rr)});
   var sh=el('label',{style:'font-size:13.5px;display:block;margin:6px 0'},'<input type="checkbox" '+(S.show?'checked':'')+'> Show pupil sizes in mm (learning aid)');sh.querySelector('input').onchange=function(e){S.show=e.target.checked};pan.appendChild(sh);
   pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:8px'},'Your finding'));
   var a=el('div',{'class':'ss-row'});[['N','No RAPD'],['R','Right RAPD'],['L','Left RAPD']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.ans===o[0]?'true':'false'},o[1]);b.onclick=function(){S.ans=o[0];panel()};a.appendChild(b)});pan.appendChild(a);
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check');ck.onclick=check;pan.appendChild(ck);
   if(S.res)pan.appendChild(el('div',null,S.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'To grade an RAPD, put filters over the <b>good</b> eye until the response is equal from both sides: the filter strength is the RAPD in log units.'))}
  function check(){var c=S.c;if(!S.ans){S.res='<div class="ss-fb warn">Choose your finding first.</div>';panel();return}
   var ok=S.ans===c.ans;var t=(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+c.dx;
   if(ok&&c.ans!=='N'){var good=c.ans==='R'?'L':'R';var f=S['f'+good];if(f>0)t+=' Your filter over the '+(good==='R'?'right':'left')+' eye: '+f.toFixed(1)+' log units; the defect was '+c.g.toFixed(1)+'. '+(Math.abs(f-c.g)<0.05?'Exactly balanced.':(Math.abs(f-c.g)<=0.3?'Close.':'Try again: increase the filter until swinging produces no change in pupil size.'));else t+=' Now grade it: place filters over the good eye until both sides give equal responses.'}
   S.res='<div class="ss-fb '+(ok?'ok':'no')+'">'+t+'</div>';panel()}
  function draw(){var x=cv.x;x.clearRect(0,0,500,250);x.fillStyle='#14100c';x.fillRect(0,0,500,250);
   [['R',140],['L',360]].forEach(function(o){var e=o[0],X=o[1],Y=120;var lit=S.light===e;
    x.fillStyle='#d8a98a';x.beginPath();x.ellipse(X,Y,100,62,0,0,2*Math.PI);x.fill();x.fillStyle=lit?'#fbf7f1':'#cfc8bd';x.beginPath();x.ellipse(X,Y,90,52,0,0,2*Math.PI);x.fill();
    if(S.c.horner===e){x.fillStyle='#d8a98a';x.fillRect(X-100,Y-62,200,16)}if(S.c.eff===e){x.fillStyle='#d8a98a';x.fillRect(X-100,Y-62,200,40)}
    var irisR=42;x.fillStyle='#5b3a22';x.beginPath();x.arc(X,Y,irisR,0,2*Math.PI);x.fill();
    var d=S['d'+e];var pr=irisR*d/11.5*1.5;x.fillStyle='#050505';x.beginPath();x.arc(X,Y,pr,0,2*Math.PI);x.fill();
    if(lit){x.fillStyle='rgba(255,250,220,.95)';x.beginPath();x.arc(X+10,Y-10,4,0,2*Math.PI);x.fill();var gr=x.createRadialGradient(X,Y,10,X,Y,120);gr.addColorStop(0,'rgba(255,245,200,.25)');gr.addColorStop(1,'rgba(255,245,200,0)');x.fillStyle=gr;x.beginPath();x.arc(X,Y,120,0,2*Math.PI);x.fill()}
    var f=S['f'+e];if(f){x.fillStyle='rgba(40,40,40,'+(0.18+f*0.4)+')';x.fillRect(X-70,Y-48,140,96);x.fillStyle='#fff';x.font='12px sans-serif';x.fillText(f.toFixed(1)+' log filter',X-36,Y+70)}
    x.fillStyle='#e8edf3';x.font='13px sans-serif';x.textAlign='center';x.fillText(e==='R'?'Patient’s right eye':'Patient’s left eye',X,228);if(S.show)x.fillText(d.toFixed(1)+' mm',X,30);x.textAlign='left'});
   if(S.light){var X=S.light==='R'?140:360;x.fillStyle='#ffe9a0';x.beginPath();x.moveTo(X-8,248);x.lineTo(X+8,248);x.lineTo(X+3,196);x.lineTo(X-3,196);x.fill()}}
  var last=performance.now();function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;if(S){step(dt);draw()}raf=requestAnimationFrame(loop)}
  reset(0);requestAnimationFrame(loop)};

 /* ---------- Cover tests and prism measurement ---------- */
 M.cover=function(root){css();
  // dev: total deviation in prism dioptres; type 'T' tropia (manifest) or 'P' phoria; eye: deviating eye for tropia; dir: 'eso','exo','hyperR','hyperL'; alt: alternating fixation
  var CASES=[
   {t:'Child with an inward turn',h:'Age 3; parents notice the right eye turning in.',type:'T',eye:'R',dir:'eso',dev:30,ans:'RET',dx:'Right esotropia, about 30Δ. Check refraction under cycloplegia (accommodative element) and amblyopia.'},
   {t:'Headaches with reading',h:'Age 19; eyes straight; headaches after long study.',type:'P',dir:'exo',dev:10,ans:'XP',dx:'Exophoria about 10Δ: no movement on cover–uncover of the fixing eye, but a recovery movement on uncovering, and movement on alternate cover.'},
   {t:'Left eye drifts out',h:'Age 8; left eye turns out when tired or day-dreaming; constant now at the clinic.',type:'T',eye:'L',dir:'exo',dev:25,ans:'LXT',dx:'Left exotropia, about 25Δ.'},
   {t:'Straight eyes',h:'Age 30; routine examination.',type:'P',dir:'eso',dev:0,ans:'ORTHO',dx:'Orthophoria: no movement on any cover test.'},
   {t:'Either eye turns in',h:'Age 4; each eye seems to turn in at different times.',type:'T',eye:'R',dir:'eso',dev:35,alt:true,ans:'AET',dx:'Alternating esotropia, about 35Δ: fixation stays with whichever eye last fixed. Equal vision in both eyes is likely.'},
   {t:'Mild inward pull',h:'Age 24; eyes straight; vague eye strain.',type:'P',dir:'eso',dev:6,ans:'EP',dx:'Esophoria about 6Δ: the covered eye drifts in and moves out on uncovering.'},
   {t:'Vertical double vision after a fall',h:'Age 42; vertical diplopia after a head injury; head tilted to the left.',type:'T',eye:'R',dir:'hyperR',dev:10,ans:'RHT',dx:'Right hypertropia about 10Δ. With a head tilt to the opposite side, think of a right fourth nerve palsy; do the Parks three-step test.'},
   {t:'Left eye turns in',h:'Age 6; left eye turns in; poor vision in the left eye.',type:'T',eye:'L',dir:'eso',dev:20,ans:'LET',dx:'Left esotropia about 20Δ; strong fixation preference for the right eye suggests left amblyopia.'},
   {t:'Exotropia that comes and goes',h:'Age 5; the left eye drifts out in bright sunlight; straight most of the time.',type:'P',dir:'exo',dev:20,ans:'XP',dx:'Here the deviation is controlled (latent) at near: it behaves like an exophoria of about 20Δ. Intermittent exotropia breaks down with fatigue or a long cover; record control as well as size.'}];
  var ANS=[['ORTHO','Orthophoria'],['EP','Esophoria'],['XP','Exophoria'],['RET','Right esotropia'],['LET','Left esotropia'],['RXT','Right exotropia'],['LXT','Left exotropia'],['AET','Alternating esotropia'],['RHT','Right hypertropia'],['LHT','Left hypertropia']];
  var MODE='explore',EX={t:'Explore',h:'',type:'T',eye:'R',dir:'eso',dev:20,alt:false,ans:'',dx:''};
  var tabs=el('div',{'class':'ss-row',style:'margin-bottom:8px'});root.appendChild(tabs);
  [['explore','1. Explore: set a deviation and watch'],['cases','2. Practise: 9 patients']].forEach(function(m){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':m[0]===MODE?'true':'false'},m[1]);b.onclick=function(){MODE=m[0];[].forEach.call(tabs.children,function(q){q.setAttribute('aria-pressed',q===b?'true':'false')});list.style.display=MODE==='cases'?'':'none';reset(MODE==='cases'?0:-1)};tabs.appendChild(b)});
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list',style:'display:none'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,500,240);
  left.appendChild(el('p',{'class':'ss-meta'},'You face the patient, who looks at a target in the distance. Watch the eye that is not covered the moment the cover goes on, and the covered eye the moment it comes off.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=i<0?EX:CASES[i];S={i:i,c:c,spct:null,lastAct:'',cover:null,fix:c.type==='T'?(c.eye==='R'?'L':'R'):'R',pos:{R:[0,0],L:[0,0]},tgt:{R:[0,0],L:[0,0]},alt:null,altT:0,peek:false,prism:0,pbase:'BO',peye:'R',ans:null,res:'',meas:''};
   [].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});update();for(var e in S.tgt)S.pos[e]=S.tgt[e].slice();panel()}
  function devVec(eye,amt){// deviation of 'eye' by amt prism dioptres, in screen px (patient facing us: right eye on our left)
   var d=S.c.dir,px=amt*1.35;var nasal=eye==='R'?1:-1;
   if(d==='eso')return [nasal*px,0];if(d==='exo')return [-nasal*px,0];
   if(d==='hyperR')return eye==='R'?[0,-px]:[0,px];if(d==='hyperL')return eye==='L'?[0,-px]:[0,px];return [0,0]}
  function eff(){// residual deviation after the prism (prism over S.peye, correct base neutralises)
   var c=S.c,need={eso:'BO',exo:'BI',hyperR:S.peye==='R'?'BD':'BU',hyperL:S.peye==='L'?'BD':'BU'}[c.dir];
   var p=S.pbase===need?S.prism:-S.prism;if(S.spct)return (c.type==='T'?c.dev:0)-p;return c.dev-p}
  function update(){var c=S.c,e=eff();var fixing=S.fix;var other=fixing==='R'?'L':'R';
   // the non-fixing eye is deviated if tropia (manifest) or if it is covered (phoria shows under cover)
   S.tgt[fixing]=[0,0];var dev=(c.type==='T'||S.cover===other)?e:0;if(S.spct&&S.cover!==other)dev=e;if(S.spct&&S.cover===other)dev=c.dev;S.tgt[other]=devVec(other,Math.abs(dev)<0.5?0:dev)}
  function cover(eye){var c=S.c;S.alt=null;S.cover=eye;if(!S.spctRun)S.spct=null;S.lastAct=eye?'cover'+eye:'uncover';
   if(eye){if(S.fix===eye){S.fix=eye==='R'?'L':'R'}}// covered eye cannot fix: the other eye takes up fixation
   else{// uncover: fixation returns to the preferred eye unless alternating
    if(!(c.type==='T'&&c.alt)){S.fix=c.type==='T'?(c.eye==='R'?'L':'R'):'R'}}
   update();panel()}
  function spct(){var c=S.c,pref=c.type==='T'?(c.eye==='R'?'L':'R'):'R',dv=pref==='R'?'L':'R';S.alt=null;S.cover=null;S.fix=pref;S.peye=dv;S.spct={t:0};S.lastAct='spct';update();panel()}
  function explain(){var c=S.c,a=S.lastAct;if(!a)return 'Cover one eye and watch the other eye; then uncover and watch the eye that was covered.';
   var dirW={eso:'in',exo:'out',hyperR:'up or down',hyperL:'up or down'}[c.dir],mv={eso:'outwards',exo:'inwards',hyperR:'vertically',hyperL:'vertically'}[c.dir];
   if(c.dev===0)return 'Orthophoria: nothing moves on any cover test.';
   if(a==='spct')return 'Simultaneous prism and cover test: the prism goes over the deviating eye at the moment the fixing eye is covered. Any movement of the uncovered eye is the tropia left unneutralised by the prism. It measures the manifest deviation only (a phoria is not revealed), so it is the measurement to use in monofixation and before surgery for the tropia alone.';
   var pref=c.type==='T'?(c.eye==='R'?'L':'R'):null;
   if(a==='coverR'||a==='coverL'){var cov=a.slice(-1),oth=cov==='R'?'L':'R',nm={R:'right',L:'left'};
    if(c.type==='T'){if(cov===pref&&!c.alt)return 'Cover–uncover: you covered the fixing '+nm[cov]+' eye, so the deviated '+nm[oth]+' eye moved '+mv+' to take up fixation: a manifest deviation (tropia) of the '+nm[oth]+' eye.';
     if(c.alt)return 'Either eye can fix: the uncovered eye moved '+mv+' to take up fixation, and fixation stays with it when the cover comes off (alternating tropia).';
     return 'You covered the deviated '+nm[cov]+' eye: the fixing '+nm[oth]+' eye does not move. Now cover the other eye.'}
    return 'Phoria: the uncovered '+nm[oth]+' eye does not move. Behind the occluder the covered '+nm[cov]+' eye drifts '+dirW+' (switch on “Show the eye behind the occluder”). Watch it as you uncover.'}
   if(a==='uncover')return c.type==='P'?'On uncovering, the eye that was covered moves back '+mv+' to restore single vision: the recovery movement of a phoria.':(c.alt?'Fixation stays with the eye that fixed under the cover.':'The preferred eye takes up fixation again and the deviated eye returns to its deviated position.');
   if(a==='alt')return 'Alternate cover: the cover moves straight from eye to eye so the eyes never see together. This shows the whole deviation (tropia plus phoria). Add prism until the movement stops to measure it.';return ''}
  function alternate(){S.lastAct='alt';S.spct=null;S.alt=S.alt?null:'R';S.altT=0;if(S.alt){S.cover='R';S.fix='L';update()}else{cover(null)}panel()}
  function panel(){var c=S.c;pan.innerHTML=MODE==='cases'?'<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>':'';
   if(MODE==='explore'){var xr=el('div',{'class':'ss-row'});xr.appendChild(el('label',null,'Deviation'));
    function sel(opts,val,fn,lab){var s=el('select',{'aria-label':lab});opts.forEach(function(o){var q=el('option',{value:o[0]},o[1]);if(String(o[0])===String(val))q.selected=true;s.appendChild(q)});s.onchange=function(){fn(s.value);reset(-1)};xr.appendChild(s)}
    sel([['T','Tropia (manifest)'],['P','Phoria (latent)']],EX.type,function(v){EX.type=v},'Type');
    sel([['eso','eso'],['exo','exo'],['hyperR','right hyper'],['hyperL','left hyper']],EX.dir,function(v){EX.dir=v;if(v==='hyperL')EX.eye='L';if(v==='hyperR')EX.eye='R'},'Direction');
    sel([['R','right eye deviates'],['L','left eye deviates']],EX.eye,function(v){EX.eye=v},'Deviating eye');
    sel([[0,'0Δ'],[6,'6Δ'],[10,'10Δ'],[20,'20Δ'],[30,'30Δ'],[45,'45Δ']],EX.dev,function(v){EX.dev=+v},'Size');
    sel([['0','one eye fixes'],['1','alternating']],EX.alt?'1':'0',function(v){EX.alt=v==='1'},'Fixation');pan.appendChild(xr)}
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Occluder'));
   [['R','Cover right eye'],['L','Cover left eye'],[null,'Uncover']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.cover===o[0]&&!S.alt?'true':'false'},o[1]);b.onclick=function(){cover(o[0])};r.appendChild(b)});
   var al=el('button',{'class':'ss-b',type:'button','aria-pressed':S.alt?'true':'false'},'Alternate cover');al.onclick=alternate;r.appendChild(al);
   var sp=el('button',{'class':'ss-b',type:'button','aria-pressed':S.spct?'true':'false'},'Simultaneous prism cover');sp.onclick=spct;r.appendChild(sp);pan.appendChild(r);
   if(MODE==='explore')pan.appendChild(el('div',{'class':'ss-fb info','aria-live':'polite'},explain()));
   var pk=el('label',{style:'font-size:13.5px;display:block;margin:4px 0'},'<input type="checkbox" '+(S.peek?'checked':'')+'> Show the eye behind the occluder (learning aid)');pk.querySelector('input').onchange=function(e){S.peek=e.target.checked};pan.appendChild(pk);
   var pr=el('div',{'class':'ss-row'});pr.appendChild(el('label',null,'Prism bar'));
   var sel=el('select',{'aria-label':'Prism strength'});[0,2,4,6,8,10,12,14,16,18,20,25,30,35,40,45,50].forEach(function(v){var o=el('option',{value:v},v+'Δ');if(v===S.prism)o.selected=true;sel.appendChild(o)});sel.onchange=function(){S.prism=+sel.value;update()};pr.appendChild(sel);
   var bs=el('select',{'aria-label':'Base direction'});['BO','BI','BU','BD'].forEach(function(v){var o=el('option',{value:v},{BO:'base out',BI:'base in',BU:'base up',BD:'base down'}[v]);if(v===S.pbase)o.selected=true;bs.appendChild(o)});bs.onchange=function(){S.pbase=bs.value;update()};pr.appendChild(bs);
   var es=el('select',{'aria-label':'Prism over which eye'});['R','L'].forEach(function(v){var o=el('option',{value:v},'over '+(v==='R'?'right':'left')+' eye');if(v===S.peye)o.selected=true;es.appendChild(o)});es.onchange=function(){S.peye=es.value;update()};pr.appendChild(es);pan.appendChild(pr);
   pan.appendChild(el('p',{'class':'ss-meta'},'Measure with the alternate cover test: increase the prism until the eyes no longer move as the cover swaps.'));
   if(MODE==='explore')return;
   pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:6px'},'Your diagnosis'));
   var a=el('div',{'class':'ss-row'});ANS.forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.ans===o[0]?'true':'false'},o[1]);b.onclick=function(){S.ans=o[0];panel()};a.appendChild(b)});pan.appendChild(a);
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check diagnosis and measurement');ck.onclick=check;pan.appendChild(ck);
   if(S.res)pan.appendChild(el('div',null,S.res))}
  function check(){var c=S.c;if(!S.ans){S.res='<div class="ss-fb warn">Choose a diagnosis first.</div>';panel();return}
   var ok=S.ans===c.ans;var t=(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+c.dx;
   if(c.dev>0){var e=eff();if(Math.abs(e)<=2)t+=' <b>Measurement:</b> '+S.prism+'Δ '+{BO:'base out',BI:'base in',BU:'base up',BD:'base down'}[S.pbase]+' neutralises it: well measured.';else t+=' <b>Measurement:</b> with your prism there is still about '+Math.round(Math.abs(e))+'Δ of '+(e>0?'residual':'over-corrected')+' movement on alternate cover. '+(c.dir==='eso'?'Esodeviations are measured base out.':c.dir==='exo'?'Exodeviations are measured base in.':'A right hyperdeviation is measured base down over the right eye (or base up over the left).')}
   S.res='<div class="ss-fb '+(ok?'ok':'no')+'">'+t+'</div>';panel()}
  function draw(){var x=cv.x;x.clearRect(0,0,500,240);x.fillStyle='#14100c';x.fillRect(0,0,500,240);
   ['R','L'].forEach(function(e){var X=e==='R'?140:360,Y=115;var p=S.pos[e];
    x.fillStyle='#d8a98a';x.beginPath();x.ellipse(X,Y,100,60,0,0,2*Math.PI);x.fill();x.fillStyle='#f4efe8';x.beginPath();x.ellipse(X,Y,90,50,0,0,2*Math.PI);x.fill();
    x.save();x.beginPath();x.ellipse(X,Y,90,50,0,0,2*Math.PI);x.clip();x.fillStyle='#5b3a22';x.beginPath();x.arc(X+p[0],Y+p[1],36,0,2*Math.PI);x.fill();x.fillStyle='#070707';x.beginPath();x.arc(X+p[0],Y+p[1],13,0,2*Math.PI);x.fill();
    x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(X+3,Y-4,3.2,0,2*Math.PI);x.fill();x.restore();
    if(S.cover===e){x.fillStyle=S.peek?'rgba(30,40,55,.55)':'rgb(30,40,55)';x.beginPath();x.roundRect?x.roundRect(X-105,Y-70,210,140,18):x.rect(X-105,Y-70,210,140);x.fill();x.fillStyle='#9fb2c8';x.font='13px sans-serif';x.textAlign='center';x.fillText('occluder',X,Y+90);x.textAlign='left'}
    x.fillStyle='#e8edf3';x.font='13px sans-serif';x.textAlign='center';x.fillText(e==='R'?'Patient’s right eye':'Patient’s left eye',X,226);x.textAlign='left'});
   if(S.prism){var X=S.peye==='R'?140:360;x.fillStyle='rgba(180,220,255,.35)';x.beginPath();x.moveTo(X-40,20);x.lineTo(X+40,20);x.lineTo(X,58);x.fill();x.fillStyle='#cfe8ff';x.font='12px sans-serif';x.fillText(S.prism+'Δ '+S.pbase,X-22,16)}}
  var last=performance.now();function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;if(S){
    if(S.spct&&S.spct.t>=0){S.spct.t+=dt;if(S.spct.t>0.9&&!S.cover){S.spctRun=true;var pf=S.fix;cover(pf);S.lastAct='spct';S.spctRun=false;S.spct.t=-1;update();panel()}}
    if(S.alt){S.altT+=dt;if(S.altT>1.6){S.altT=0;S.cover=S.cover==='R'?'L':'R';S.fix=S.cover==='R'?'L':'R';update()}}
    ['R','L'].forEach(function(e){for(var k=0;k<2;k++)S.pos[e][k]+=(S.tgt[e][k]-S.pos[e][k])*(1-Math.exp(-dt/0.09))});draw()}requestAnimationFrame(loop)}
  reset(-1);requestAnimationFrame(loop)};

 /* ---------- Goldmann applanation tonometry mires ---------- */
 M.applan=function(root){css();
  var CASES=[
   {t:'Routine reading',iop:16,h:'Age 52, routine glaucoma check. Fluorescein and anaesthetic drops in; cobalt blue filter on.'},
   {t:'Thick mires',iop:19,thick:1,h:'Age 61. A generous drop of fluorescein was just instilled.'},
   {t:'Thin mires',iop:22,thin:1,h:'Age 47, dry eye. The fluorescein has nearly gone.'},
   {t:'Uneven semicircles',iop:14,vert:1,h:'Age 38. The two semicircles do not look the same size.'},
   {t:'Pulsating mires',iop:24,pulse:2.2,h:'Age 66, on treatment for glaucoma. The mires move rhythmically with the pulse.'},
   {t:'High astigmatism',iop:18,astig:1,h:'Age 40, keratoconus; corneal astigmatism 4.5 D with the steep meridian at 90°.'},
   {t:'After LASIK',iop:12,cct:470,h:'Age 34, myopic LASIK 5 years ago; central corneal thickness 470 µm.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,420,420);
  left.appendChild(el('p',{'class':'ss-meta'},'The view through the slit lamp eyepiece with the cobalt blue filter. Turn the dial until the inner edges of the two semicircles just touch.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S,t0=performance.now();
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],dial:6,blot:false,add:false,cent:false,rot:false,res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel()}
  function err(){var c=S.c;return (c.thick&&!S.blot?3:0)+(c.thin&&!S.add?-2:0)+(c.vert&&!S.cent?2:0)+(c.astig&&!S.rot?-1.5:0)}
  function eff(now){var c=S.c;return c.iop+err()+(c.pulse?c.pulse*Math.sin(2*Math.PI*1.15*(now-t0)/1000):0)}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+(c.cct?' ':'')+'</div>';
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Dial'));var i=el('input',{type:'range',min:0,max:60,step:0.5,value:S.dial,'aria-label':'Tonometer dial'});var v=el('span',{'class':'ss-val'},(S.dial/10).toFixed(2)+' g = '+S.dial+' mmHg');
   i.oninput=function(){S.dial=+i.value;v.textContent=(S.dial/10).toFixed(2)+' g = '+S.dial+' mmHg'};r.appendChild(i);r.appendChild(v);pan.appendChild(r);
   var f=el('div',{'class':'ss-row'});
   [['blot','Blot excess fluorescein'],['add','Add a little fluorescein'],['cent','Re-centre the probe vertically'],['rot','Rotate the prism: red 43° mark to the minus-cylinder axis']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S[o[0]]?'true':'false'},o[1]);b.onclick=function(){S[o[0]]=!S[o[0]];S.res='';panel()};f.appendChild(b)});pan.appendChild(f);
   var rr=el('div',{'class':'ss-row'});rr.appendChild(el('label',null,'Your reading'));var n=el('input',{type:'number',min:0,max:60,step:1,id:'apR','aria-label':'Your reading in mmHg',style:'width:90px'});rr.appendChild(n);rr.appendChild(el('span',null,'mmHg'));
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Record');ck.onclick=function(){check(+n.value)};rr.appendChild(ck);pan.appendChild(rr);
   if(S.res)pan.appendChild(el('div',null,S.res))}
  function check(rd){var c=S.c,p=[];if(!rd&&rd!==0){return}
   var probs=[];if(c.thick&&!S.blot)probs.push('the mires were too thick (excess fluorescein makes the reading too high: blot or wait)');
   if(c.thin&&!S.add)probs.push('the mires were too thin (too little fluorescein makes the reading too low)');
   if(c.vert&&!S.cent)probs.push('the semicircles were unequal (the probe was not centred vertically)');
   if(c.astig&&!S.rot)probs.push('with more than 3 D of corneal astigmatism, rotate the prism so the minus-cylinder axis lies at the red 43° mark');
   if(!c.thick&&S.blot||!c.thin&&S.add||!c.vert&&S.cent||!c.astig&&S.rot)p.push('(Some corrections you made were not needed here.)');
   var d=rd-c.iop;var ok=Math.abs(d)<=1&&!probs.length;var t;
   if(ok)t='<b>Accurate.</b> True pressure '+c.iop+' mmHg; you recorded '+rd+'.';
   else t='<b>'+(Math.abs(d)<=1?'Right number, but':'Off by '+Math.abs(d)+' mmHg')+(probs.length?':</b> '+probs.join('; ')+'.':'.</b> Turn the dial until the inner edges just touch'+(c.pulse?', and read at the midpoint of the pulsation.':'.'));
   if(c.pulse&&ok)t+=' Reading at the midpoint of the pulsation is right.';
   if(c.cct)t+=' <br><b>Note:</b> after LASIK the cornea is thinner and weaker, so applanation <b>underestimates</b> the true pressure. No correction formula is reliable enough to adjust the number; record the thickness and consider a less corneal-dependent tonometer.';
   S.res='<div class="ss-fb '+(ok?'ok':'no')+'">'+t+' '+p.join(' ')+'</div>';panel()}
  function draw(now){var x=cv.x,W=420,cx=210,cy=210;x.clearRect(0,0,W,W);x.fillStyle='#03050c';x.fillRect(0,0,W,W);
   var gr=x.createRadialGradient(cx,cy,20,cx,cy,200);gr.addColorStop(0,'#16247a');gr.addColorStop(1,'#050a2a');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,200,0,2*Math.PI);x.fill();
   var c=S.c,D=150,e=Math.max(1,eff(now));var ri=(D/2)*Math.sqrt(Math.max(0,S.dial)/e);
   var k=(c.thick&&!S.blot)?0.32:(c.thin&&!S.add)?0.05:0.13;var th=Math.max(2,ri*k+2);
   var up=(c.vert&&!S.cent)?1.15:1,dn=(c.vert&&!S.cent)?0.86:1,dy=(c.vert&&!S.cent)?14:0;
   x.strokeStyle='#9bff6a';x.shadowColor='#9bff6a';x.shadowBlur=8;
   x.lineWidth=th;x.beginPath();x.arc(cx-D/2,cy-dy,ri*up+th/2,Math.PI,2*Math.PI);x.stroke();
   x.beginPath();x.arc(cx+D/2,cy+dy,ri*dn+th/2,0,Math.PI);x.stroke();x.shadowBlur=0;
   x.strokeStyle='rgba(200,220,255,.25)';x.lineWidth=1;x.beginPath();x.moveTo(cx-190,cy);x.lineTo(cx+190,cy);x.stroke();
   x.fillStyle='#cfe0ff';x.font='13px sans-serif';x.fillText('Dial: '+S.dial+' mmHg',14,410);
   if(c.cct){x.fillText('CCT '+c.cct+' µm',320,410)}}
  function loop(now){if(S)draw(now);requestAnimationFrame(loop)}
  reset(0);requestAnimationFrame(loop)};

 /* ---------- Manual focimeter (lensometer) ---------- */
 M.foci=function(root){css();
  // S, C (minus cyl), A; prism: [dioptres, direction 'in','out','up','down'] for the eye given
  var CASES=[
   {t:'Single vision, sphere',eye:'R',S:-2.00,C:0,A:180,h:'Right lens of a patient’s distance glasses.'},
   {t:'Spherocylinder',eye:'R',S:1.50,C:-1.00,A:90,h:'Right lens of reading glasses.'},
   {t:'Myopic astigmatism',eye:'L',S:-3.25,C:-1.50,A:180,h:'Left lens of a student’s glasses.'},
   {t:'Oblique cylinder',eye:'R',S:2.00,C:-0.75,A:45,h:'Right lens.'},
   {t:'With prism',eye:'L',S:-1.00,C:0,A:180,pr:[2,'out'],h:'Left lens; the prescription includes a prism.'},
   {t:'High cylinder with prism',eye:'R',S:0.50,C:-2.00,A:135,pr:[1,'up'],h:'Right lens from an old prescription.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,420,420);
  left.appendChild(el('p',{'class':'ss-meta'},'View through the eyepiece. Thin lines: the sphere lines; thick lines: the cylinder lines. Rings are 1Δ apart. Back surface of the lens against the lens stop, as for spectacles.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],p:0,ax:90,res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel();draw()}
  function n180(a){a=a%180;if(a<0)a+=180;return a}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   function ctl(lbl,key,steps,fmt){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));steps.forEach(function(d){var b=el('button',{'class':'ss-b',type:'button'},(d>0?'+':'')+d);b.onclick=function(){S[key]=key==='ax'?n180(S[key]+d):Math.round((S[key]+d)*4)/4;draw();v.textContent=fmt(S[key])};r.appendChild(b)});var v=el('span',{'class':'ss-val'},fmt(S[key]));r.appendChild(v);pan.appendChild(r)}
   ctl('Power wheel','p',[-1,-0.25,0.25,1],function(v){return (v>0?'+':'')+v.toFixed(2)+' D'});
   ctl('Axis wheel','ax',[-10,-1,1,10],function(v){return Math.round(v)+'°'});
   pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:8px'},'Record the lens'));
   var r=el('div',{'class':'ss-row'});r.innerHTML='<label>Prescription</label>Sph <input id="fS" type="number" step="0.25" style="width:80px"> Cyl <input id="fC" type="number" step="0.25" style="width:80px"> × <input id="fA" type="number" step="1" min="0" max="180" style="width:70px">';pan.appendChild(r);
   var r2=el('div',{'class':'ss-row'});r2.innerHTML='<label>Prism</label><input id="fP" type="number" step="0.5" min="0" style="width:70px"> Δ base <select id="fB"><option value="">none</option><option value="in">in</option><option value="out">out</option><option value="up">up</option><option value="down">down</option></select>';pan.appendChild(r2);
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check');ck.onclick=check;pan.appendChild(ck);
   if(S.res)pan.appendChild(el('div',null,S.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'Method: rotate the axis wheel until the lines are continuous (not broken). Focus the thin lines: that power is the sphere and the axis reading is the axis. Focus the thick lines: the difference is the cylinder (minus-cylinder form).'))}
  function check(){var c=S.c,q=function(id){return document.getElementById(id).value};var aS=+q('fS'),aC=+q('fC')||0,aA=+q('fA')||0;
   if(aC>0){aS=aS+aC;aC=-aC;aA=n180(aA+90)}
   var okS=Math.abs(aS-c.S)<=0.13,okC=Math.abs(aC-c.C)<=0.13,dA=Math.abs(((aA-c.A)%180+270)%180-90),okA=c.C===0||dA<=3;
   var pd=+q('fP')||0,pb=q('fB');var okP=c.pr?(Math.abs(pd-c.pr[0])<=0.5&&pb===c.pr[1]):(pd===0||!pb);
   var fmt=function(v){return (v>0?'+':'')+v.toFixed(2)};var truth=fmt(c.S)+(c.C?' / '+fmt(c.C)+' × '+c.A:' DS')+(c.pr?', '+c.pr[0]+'Δ base '+c.pr[1]:'');
   var ok=okS&&okC&&okA&&okP;var t=(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+'The lens is '+truth+'.';
   if(!okS)t+=' Sphere: focus the thin lines.';if(!okC)t+=' Cylinder: the power at which the thick lines focus minus the sphere.';if(!okA)t+=' Axis: read it when the thin lines are clear and unbroken.';
   if(!okP)t+=' Prism: count the rings from the centre to the target centre; for this '+(c.eye==='R'?'right':'left')+' lens the target has moved towards the '+(c.pr?{'in':'nasal','out':'temporal','up':'top','down':'bottom'}[c.pr[1]]:'centre')+' side.';
   S.res='<div class="ss-fb '+(ok?'ok':'no')+'">'+t+'</div>';panel()}
  function draw(){var x=cv.x,W=420,cx=210,cy=210,c=S.c;x.clearRect(0,0,W,W);x.fillStyle='#020305';x.fillRect(0,0,W,W);
   x.fillStyle='#0d1a10';x.beginPath();x.arc(cx,cy,200,0,2*Math.PI);x.fill();
   // reticle: prism rings and protractor
   x.strokeStyle='rgba(160,200,170,.45)';x.lineWidth=1;for(var k=1;k<=5;k++){x.beginPath();x.arc(cx,cy,k*34,0,2*Math.PI);x.stroke()}
   x.beginPath();x.moveTo(cx-200,cy);x.lineTo(cx+200,cy);x.moveTo(cx,cy-200);x.lineTo(cx,cy+200);x.stroke();
   x.fillStyle='rgba(180,220,190,.8)';x.font='11px sans-serif';for(var k2=1;k2<=5;k2++)x.fillText(k2,cx+k2*34-4,cy-4);
   var nas=c.eye==='R'?'left':'right';x.fillStyle='#ffd27e';x.font='12px sans-serif';x.fillText('N',nas==='left'?12:400,cy+4);x.fillText('T',nas==='left'?400:12,cy+4);
   // target position (prism)
   var ox=0,oy=0;if(c.pr){var d=c.pr[0]*34;var dir=c.pr[1];var nasSign=nas==='left'?-1:1;if(dir==='in')ox=nasSign*d;if(dir==='out')ox=-nasSign*d;if(dir==='up')oy=-d;if(dir==='down')oy=d}
   // blur of each line set
   var axE=S.ax*Math.PI/180;var mis=Math.abs(((S.ax-c.A)%180+270)%180-90);var brk=c.C?Math.sin(2*mis*Math.PI/180)*Math.min(3,Math.abs(c.C))*6:0;
   var bSph=Math.abs(S.p-c.S),bCyl=Math.abs(S.p-(c.S+c.C));if(!c.C)bCyl=bSph;
   function lines(angle,widthBase,blur,n,gap,len,broken){var ux=Math.cos(angle),uy=-Math.sin(angle),vx=-uy,vy=ux;var spread=Math.min(14,blur*9);
    for(var i=-(n-1)/2;i<=(n-1)/2;i++){var mx=cx+ox+vx*i*gap,my=cy+oy+vy*i*gap;
     for(var s=0;s<=4;s++){var a=spread?(0.6/(1+s))*(1/(1+spread*0.15)):1;if(!spread&&s>0)break;x.strokeStyle='rgba(120,255,150,'+a+')';x.lineWidth=widthBase+s*spread*0.5;
      if(broken){[[-len,-6],[6,len]].forEach(function(seg,j){var off=j?broken:-broken;x.beginPath();x.moveTo(mx+ux*seg[0]+vx*off,my+uy*seg[0]+vy*off);x.lineTo(mx+ux*seg[1]+vx*off,my+uy*seg[1]+vy*off);x.stroke()})}
      else{x.beginPath();x.moveTo(mx-ux*len,my-uy*len);x.lineTo(mx+ux*len,my+uy*len);x.stroke()}}}}
   // thin sphere lines lie along the axis wheel angle; thick cylinder lines perpendicular
   lines(axE,1.6,bSph,3,9,70,brk>1.5?brk:0);lines(axE+Math.PI/2,5,bCyl,3,16,46,brk>1.5?brk:0);
   x.fillStyle='#cfe8d4';x.font='13px sans-serif';x.fillText('Power '+(S.p>0?'+':'')+S.p.toFixed(2)+' D   Axis '+Math.round(S.ax)+'°',14,412)}
  reset(0)};

 /* ---------- Gonioscopy grading (original drawings) ---------- */
 M.gonio=function(root){css();
  var DEEP=['None (closed)','Schwalbe’s line','Trabecular meshwork','Scleral spur','Ciliary body band'];
  var CASES=[
   {t:'Routine check, myope',gr:4,pig:1,iris:'flat',h:'Age 35, myope, normal pressure.',dx:0,o:['Wide open angle, no abnormality','Angle recession','Primary angle closure','Neovascularisation of the angle'],e:'A wide open angle with all structures to the ciliary body band; light pigment.'},
   {t:'Hyperope, shallow chamber',gr:1,pig:2,iris:'convex',h:'Age 62, hyperope (+3.50 D), shallow peripheral chamber on van Herick.',dx:0,o:['Narrow, occludable angle (primary angle closure suspect): consider laser iridotomy','Wide open angle','Pigment dispersion','Angle recession'],e:'Only Schwalbe’s line is visible over a convex iris: an occludable angle. Indentation shows whether it opens (appositional) or not (synechial).'},
   {t:'Acute red eye, pressure 52',gr:0,pig:2,iris:'convex',pas:1,h:'Age 66, acute painful red eye, fixed mid-dilated pupil; the other eye is narrow.',dx:0,o:['Angle closure with peripheral anterior synechiae','Open angle with high pigment','Angle recession','Normal angle'],e:'No structures visible and tented peripheral anterior synechiae (PAS) over the meshwork: synechial angle closure.'},
   {t:'Moderately narrow',gr:2,pig:2,iris:'convex',h:'Age 55, routine examination.',dx:0,o:['Narrow angle: trabecular meshwork visible, spur hidden','Wide open angle','Closed angle with PAS','Angle neovascularisation'],e:'Shaffer grade 2 (about 20°): meshwork visible but not the scleral spur. Closure is possible; follow up or consider iridotomy depending on other findings.'},
   {t:'Glaucoma with flaky white material',gr:3,pig:3,iris:'flat',sam:1,patchy:1,h:'Age 72, white flaky deposits on the lens capsule; pressure 30.',dx:0,o:['Pseudoexfoliation: patchy heavy pigment and a Sampaolesi line','Pigment dispersion syndrome','Angle recession','Normal angle'],e:'Patchy, heavy meshwork pigment with a wavy pigment line in front of Schwalbe’s line (Sampaolesi line): typical of pseudoexfoliation.'},
   {t:'Young myope, pressure spikes after exercise',gr:4,pig:4,iris:'concave',h:'Age 28, myope; Krukenberg spindle on the cornea; spoke-like iris transillumination.',dx:0,o:['Pigment dispersion: dense, even pigment band and a concave iris','Pseudoexfoliation','Angle closure','Angle recession'],e:'A wide open angle, a concave (backward-bowing) iris and a dense, homogeneous pigmented meshwork: pigment dispersion syndrome.'},
   {t:'Old cricket ball injury',gr:4,pig:1,iris:'flat',rec:1,h:'Age 40, the right eye was hit by a cricket ball years ago; right pressure 28.',dx:0,o:['Angle recession: an abnormally wide ciliary body band','Wide normal angle','Pseudoexfoliation','Neovascularisation'],e:'Compared with the other eye, the ciliary body band is much wider and irregular, with torn iris processes: angle recession. It carries a lifelong glaucoma risk.'},
   {t:'Diabetic, recent vision loss',gr:3,pig:1,iris:'flat',nv:1,h:'Age 59, proliferative diabetic retinopathy; pressure 34.',dx:0,o:['Neovascularisation of the angle crossing the scleral spur','Normal iris processes','Angle recession','Pigment dispersion'],e:'Fine, branching vessels crossing the scleral spur onto the meshwork are new vessels (normal vessels do not cross the spur). Urgent anti-VEGF and panretinal photocoagulation.'},
   {t:'Open angle, normal pigment',gr:3,pig:2,iris:'flat',h:'Age 50, ocular hypertension, open angle on van Herick.',dx:0,o:['Open angle: scleral spur visible','Closed angle','Angle recession','Pigment dispersion'],e:'Shaffer grade 3 (about 20 to 35°): structures to the scleral spur.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var fig=el('div',{'class':'ss-panel',style:'padding:6px'});left.appendChild(fig);
  left.appendChild(el('p',{'class':'ss-meta'},'Original drawings: a cross-section of the angle (top) and the view in a gonioscopy mirror (bottom), cornea at the top and iris at the bottom. Not to scale.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],gr:null,dp:null,dx:null,res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});fig.innerHTML=draw(S.c);panel()}
  function draw(c){var W=480,s='<svg viewBox="0 0 '+W+' 470" role="img" aria-label="Angle drawings"><rect width="'+W+'" height="470" rx="12" fill="#0c0f14"/>';
   // cross-section
   var ang={4:40,3:28,2:20,1:10,0:2}[c.gr];var ax=110,ay=160;s+='<text x="14" y="22" fill="#c9d4e0" font-size="12">Cross-section</text>';
   s+='<path d="M'+ax+' '+ay+' L470 30" stroke="#9fd3ff" stroke-width="16" opacity=".55"/><text x="360" y="40" fill="#9fd3ff" font-size="12">cornea</text>';
   var irisEnd=[ax+340*Math.cos(ang*Math.PI/180*0)+0,ay];var a2=(Math.atan2(130,360)*180/Math.PI)-ang;var r2=a2*Math.PI/180;
   var ix=ax+360*Math.cos(r2),iy=ay-360*Math.sin(r2);var bow=c.iris==='convex'?-26:c.iris==='concave'?22:0;
   s+='<path d="M'+ax+' '+ay+' Q'+((ax+ix)/2)+' '+((ay+iy)/2+bow)+' '+ix+' '+iy+'" stroke="#8a6240" stroke-width="14" fill="none"/><text x="'+(ix-30)+'" y="'+(iy+28)+'" fill="#d9b48c" font-size="12">iris</text>';
   s+='<text x="'+(ax+26)+'" y="'+(ay-8)+'" fill="#ffcf5a" font-size="13">~'+ang+'°</text><circle cx="'+ax+'" cy="'+ay+'" r="4" fill="#ffcf5a"/>';
   // gonioscopy strip
   var y0=220,H=230;s+='<text x="14" y="'+(y0-6)+'" fill="#c9d4e0" font-size="12">Gonioscopy mirror view</text><rect x="10" y="'+y0+'" width="460" height="'+H+'" rx="8" fill="#a9c7d9"/>';
   var y=y0+70;var bands=[];
   var tmCol=['#d8c2a0','#c9a57c','#9a6c45','#6b4426','#3b2414'][c.pig];
   if(c.sam)s+='<path d="M10 '+(y-8)+' q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#4a2c18" stroke-width="3" fill="none"/>';
   s+='<rect x="10" y="'+y+'" width="460" height="5" fill="#f8f8f2"/>';var ySL=y;y+=5;
   s+='<rect x="10" y="'+y+'" width="460" height="16" fill="#e7dccb"/><rect x="10" y="'+(y+16)+'" width="460" height="22" fill="'+tmCol+'"/>';
   if(c.patchy)for(var k=0;k<16;k++)s+='<ellipse cx="'+(28+k*28)+'" cy="'+(y+27)+'" rx="'+(6+(k*7)%9)+'" ry="5" fill="#2a170a" opacity=".85"/>';
   var yTM=y;y+=38;s+='<rect x="10" y="'+y+'" width="460" height="8" fill="#fbfbf6"/>';var ySS=y;y+=8;
   var cbb=c.rec?70:26;s+='<rect x="10" y="'+y+'" width="460" height="'+cbb+'" fill="#5d5552"/>';if(c.rec)for(var k2=0;k2<9;k2++)s+='<path d="M'+(30+k2*50)+' '+(y+cbb)+' l6 -'+(cbb-10)+'" stroke="#8a6240" stroke-width="3"/>';
   var yCB=y;y+=cbb;
   if(c.nv)[[60,0],[170,1],[300,0],[390,1]].forEach(function(p){var X=p[0];s+='<path d="M'+X+' '+(yCB+cbb)+' q'+(8+p[1]*6)+' -30 -4 -50 t10 -40 q-10 -10 4 -20" stroke="#d01e1e" stroke-width="1.6" fill="none"/>'});
   var irisTop={4:yCB+cbb,3:yCB,2:ySS,1:yTM,0:ySL-2}[c.gr];
   var hump=c.iris==='convex'?-14:c.iris==='concave'?12:0;
   s+='<path d="M10 '+(irisTop+8)+' Q240 '+(irisTop+8+hump)+' 470 '+(irisTop+8)+' L470 '+(y0+H)+' L10 '+(y0+H)+' Z" fill="#7a5536"/>';
   for(var k3=0;k3<24;k3++)s+='<line x1="'+(16+k3*19)+'" y1="'+(irisTop+16)+'" x2="'+(22+k3*19)+'" y2="'+(y0+H-6)+'" stroke="#5e3f27" stroke-width="2"/>';
   if(c.pas)[90,250,380].forEach(function(X){s+='<path d="M'+(X-26)+' '+(irisTop+10)+' L'+X+' '+(yTM+4)+' L'+(X+26)+' '+(irisTop+10)+' Z" fill="#7a5536"/>'});
   s+='<text x="14" y="'+(y0+16)+'" fill="#2f4a5e" font-size="12">cornea</text></svg>';return s}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   function pick(lbl,key,opts,mix){pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:6px'},lbl));var r=el('div',{'class':'ss-row'});var ord=opts.map(function(_,k){return k});if(mix){var rr=(S.i%3)+1;ord=ord.map(function(k){return (k+rr)%opts.length})}
    ord.forEach(function(k){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S[key]===k?'true':'false'},opts[k]);b.onclick=function(){S[key]=k;panel()};r.appendChild(b)});pan.appendChild(r)}
   pick('Shaffer grade','gr',['0','1','2','3','4']);pick('Deepest structure seen','dp',DEEP);pick('Main finding','dx',c.o,true);
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check');ck.onclick=check;pan.appendChild(ck);if(S.res)pan.appendChild(el('div',null,S.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'Shaffer: 4 = 35–45°, ciliary body band seen; 3 = 20–35°, scleral spur; 2 = about 20°, meshwork; 1 = 10° or less, Schwalbe’s line only; 0 = closed.'))}
  function check(){var c=S.c;if(S.gr===null||S.dp===null||S.dx===null){S.res='<div class="ss-fb warn">Answer all three.</div>';panel();return}
   var okG=S.gr===c.gr,okD=S.dp===c.gr,okX=S.dx===c.dx;var n=okG+okD+okX;
   var t='<b>'+n+' of 3 correct.</b> Shaffer grade '+c.gr+'; deepest structure: '+DEEP[c.gr].toLowerCase()+'. '+c.e;
   S.res='<div class="ss-fb '+(n===3?'ok':n===2?'warn':'no')+'">'+t+'</div>';panel()}
  reset(0)};

 /* ---------- Fundus grading: diabetic retinopathy and ROP (original drawings) ---------- */
 M.fundus=function(root){css();
  var DRL=['No retinopathy','Mild non-proliferative','Moderate non-proliferative','Severe non-proliferative','Proliferative','Proliferative with high-risk features'];
  var DME=['No macular oedema','Macular oedema not involving the centre','Centre-involving macular oedema'];
  var ZN=['Zone I','Zone II','Zone III'],ST=['Stage 1','Stage 2','Stage 3','Stage 4A','Stage 4B','Stage 5'],PL=['No plus','Pre-plus','Plus'],TX=['Treat within 48–72 hours (type 1 ROP)','Review weekly (type 2 ROP)','Continue routine screening (every 1–2 weeks as per stage)'];
  var CASES=[
   {k:'dr',t:'Type 2 diabetes, 6 years',h:'Annual screening; vision 6/6.',L:{},dr:0,dme:0,e:'No lesions: no retinopathy. Annual screening.'},
   {k:'dr',t:'Type 2 diabetes, 9 years',h:'Annual screening; vision 6/6.',L:{ma:[3,2,1,2]},dr:1,dme:0,e:'Microaneurysms only: mild non-proliferative retinopathy. Review in about 12 months; optimise glucose and blood pressure.'},
   {k:'dr',t:'Type 1 diabetes, 15 years',h:'Vision 6/9.',L:{ma:[6,5,4,5],hem:[5,6,3,4],cws:2,ex:'ring'},dr:2,dme:1,e:'Microaneurysms, haemorrhages and cotton-wool spots, but fewer than 20 haemorrhages per quadrant and no venous beading or IRMA: moderate non-proliferative. The exudate ring lies outside the centre: oedema not involving the centre. Review in 3 to 6 months; OCT the macula.'},
   {k:'dr',t:'Poorly controlled diabetes',h:'HbA1c 11%; vision 6/12.',L:{ma:[8,8,7,8],hem:[24,23,22,25]},dr:3,dme:0,e:'More than 20 haemorrhages in each of the four quadrants: severe non-proliferative retinopathy by the 4-2-1 rule. Close review (2 to 4 months) or early panretinal photocoagulation, especially if follow-up is unreliable.'},
   {k:'dr',t:'Long-standing diabetes, kidney disease',h:'Vision 6/9.',L:{ma:[6,6,5,5],hem:[8,7,6,6],vb:[1,1,0,0]},dr:3,dme:0,e:'Venous beading in two quadrants: severe non-proliferative retinopathy (the "2" of the 4-2-1 rule).'},
   {k:'dr',t:'New floaters',h:'Vision 6/9; occasional floaters.',L:{ma:[6,6,5,5],hem:[8,8,6,6],nve:1},dr:4,dme:0,e:'New vessels elsewhere without haemorrhage and without large disc vessels: proliferative retinopathy. Panretinal photocoagulation (or anti-VEGF) soon.'},
   {k:'dr',t:'Disc new vessels',h:'Vision 6/12.',L:{ma:[6,6,5,5],hem:[10,9,8,8],nvd:1},dr:5,dme:0,e:'New vessels at the disc of a third of a disc area or more: high-risk proliferative retinopathy (Diabetic Retinopathy Study). Treat promptly with PRP, anti-VEGF or both.'},
   {k:'dr',t:'Sudden shower of floaters',h:'Vision 6/24.',L:{ma:[6,6,5,5],hem:[10,8,8,8],nve:1,pre:1},dr:5,dme:0,e:'New vessels with a preretinal (boat-shaped) haemorrhage: high-risk proliferative retinopathy. Treat promptly.'},
   {k:'dr',t:'Blurred central vision',h:'Vision 6/24; metamorphopsia.',L:{ma:[7,6,6,6],hem:[7,7,5,5],ex:'centre'},dr:2,dme:2,e:'Hard exudates and thickening at the centre of the macula: centre-involving macular oedema, with moderate non-proliferative retinopathy. Anti-VEGF injections are first-line when vision is reduced.'},
   {k:'rop',t:'Born at 27 weeks, 960 g',h:'Postmenstrual age 34 weeks; first screen.',z:1,s:0,p:0,tx:2,e:'A flat white demarcation line in zone II, no plus: stage 1, zone II. Continue screening (every 1 to 2 weeks).'},
   {k:'rop',t:'Born at 26 weeks, 820 g',h:'Postmenstrual age 35 weeks.',z:1,s:1,p:0,tx:2,e:'A raised ridge in zone II without plus: stage 2, zone II. Continue screening closely.'},
   {k:'rop',t:'Born at 25 weeks, 700 g',h:'Postmenstrual age 36 weeks; ridge with tufts.',z:1,s:2,p:2,tx:0,e:'Stage 3 in zone II with plus disease: type 1 ROP (ETROP). Treat within 48 to 72 hours: laser or anti-VEGF.'},
   {k:'rop',t:'Born at 24 weeks, 640 g',h:'Postmenstrual age 33 weeks.',z:0,s:0,p:0,tx:1,e:'Stage 1 in zone I without plus: type 2 ROP. Review at least weekly; it can progress fast.'},
   {k:'rop',t:'Born at 24 weeks, 600 g, unwell',h:'Postmenstrual age 34 weeks; on oxygen.',z:0,s:1,p:2,tx:0,e:'Zone I, any stage, with plus: type 1 ROP. Treat within 48 to 72 hours.'},
   {k:'rop',t:'Born at 26 weeks, 900 g',h:'Postmenstrual age 37 weeks.',z:1,s:2,p:0,tx:1,e:'Stage 3 in zone II without plus: type 2 ROP. Weekly review; treat if plus appears.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var fig=el('div',{'class':'ss-panel',style:'padding:6px'});left.appendChild(fig);
  var cap=el('p',{'class':'ss-meta'});left.appendChild(cap);var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+(c.k==='dr'?'DR: ':'ROP: ')+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function rnd(seed){var s=seed;return function(){s=(s*9301+49297)%233280;return s/233280}}
  function drFig(c,i){var L=c.L,R=rnd(1000+i*17),W=480,H=400,cx=240,cy=200,dx=110;// disc at cx-dx (right eye: disc on the left of the macula as drawn)
   var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Fundus drawing"><rect width="'+W+'" height="'+H+'" rx="12" fill="#050505"/><defs><radialGradient id="fd'+i+'" cx="55%" cy="50%" r="60%"><stop offset="0" stop-color="#e2783e"/><stop offset=".8" stop-color="#b44a22"/><stop offset="1" stop-color="#6e2410"/></radialGradient></defs>';
   s+='<clipPath id="fc'+i+'"><circle cx="'+cx+'" cy="'+cy+'" r="190"/></clipPath><circle cx="'+cx+'" cy="'+cy+'" r="190" fill="url(#fd'+i+')"/><g clip-path="url(#fc'+i+')">';var Dx=cx-dx,Dy=cy;
   // macula
   s+='<circle cx="'+(cx+40)+'" cy="'+cy+'" r="34" fill="#8e2f14" opacity=".55"/><circle cx="'+(cx+40)+'" cy="'+cy+'" r="4" fill="#5c1c0a"/>';
   // vessels: veins thick dark, arteries thin lighter
   function ves(col,w,arr){arr.forEach(function(p){s+='<path d="M'+Dx+' '+Dy+' '+p+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>'})}
   ves('#7d1508',4.5,['C 40 -70, 160 -110, 300 -60'.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)}),'C 40 70, 160 110, 300 60'.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)}),'C -20 -60, -40 -120, -70 -160'.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)}),'C -20 60, -40 120, -70 160'.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)})]);
   ves('#c9361c',2.5,['C 50 -55, 170 -90, 310 -40','C 50 55, 170 90, 310 40','C -30 -50, -60 -100, -90 -140','C -30 50, -60 100, -90 140'].map(function(p){return p.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)})}));
   if(L.vb){var BZ=function(p0,p1,p2,p3,u){var m=1-u;return [m*m*m*p0[0]+3*m*m*u*p1[0]+3*m*u*u*p2[0]+u*u*u*p3[0],m*m*m*p0[1]+3*m*m*u*p1[1]+3*m*u*u*p2[1]+u*u*u*p3[1]]};
    var V=[[[40,-70],[160,-110],[300,-60]],[[40,70],[160,110],[300,60]],[[-20,-60],[-40,-120],[-70,-160]],[[-20,60],[-40,120],[-70,160]]];
    [0,1,2,3].forEach(function(q){if(!L.vb[q])return;var v=V[q];for(var k=0;k<7;k++){var u=0.35+k*0.08;var P=BZ([Dx,Dy],[Dx+v[0][0],Dy+v[0][1]],[Dx+v[1][0],Dy+v[1][1]],[Dx+v[2][0],Dy+v[2][1]],u);s+='<ellipse cx="'+P[0]+'" cy="'+P[1]+'" rx="6.5" ry="5" fill="#6a1006"/>'}})}
   // disc
   s+='<circle cx="'+Dx+'" cy="'+Dy+'" r="26" fill="#f3c99a"/><circle cx="'+Dx+'" cy="'+Dy+'" r="10" fill="#fbe7cf"/>';
   if(L.nvd)for(var k=0;k<14;k++){var a=R()*6.28,r1=6+R()*18;s+='<path d="M'+(Dx+Math.cos(a)*r1)+' '+(Dy+Math.sin(a)*r1)+' q'+(R()*14-7)+' '+(R()*14-7)+' '+(R()*20-10)+' '+(R()*20-10)+'" stroke="#e0281a" stroke-width="1.3" fill="none"/>'}
   // quadrant lesions: quadrants ST, IT, SN, IN
   var QC=[[cx+60,cy-100],[cx+60,cy+100],[cx-150,cy-95],[cx-150,cy+95]];
   function scatter(n,q,fn){for(var k=0;k<n;k++){var X=QC[q][0]+(R()-0.5)*150,Y=QC[q][1]+(R()-0.5)*110;var d=Math.hypot(X-cx,Y-cy);if(d>180)continue;if(Math.hypot(X-Dx,Y-Dy)<34)continue;fn(X,Y)}}
   [0,1,2,3].forEach(function(q){if(L.ma)scatter(L.ma[q],q,function(X,Y){s+='<circle cx="'+X+'" cy="'+Y+'" r="1.8" fill="#5a0a02"/>'});
    if(L.hem)scatter(L.hem[q],q,function(X,Y){var r=2.5+R()*4;s+='<circle cx="'+X+'" cy="'+Y+'" r="'+r+'" fill="#6c0c04" opacity=".9"/>'})});
   if(L.cws)for(var k2=0;k2<L.cws;k2++){var X=cx-60+k2*90,Y=cy-70+k2*120;s+='<ellipse cx="'+X+'" cy="'+Y+'" rx="11" ry="7" fill="#f6efe2" opacity=".85"/>'}
   if(L.ex==='ring')for(var k3=0;k3<18;k3++){var a3=-1.2+k3*0.14;s+='<circle cx="'+(cx+40+Math.cos(a3)*70)+'" cy="'+(cy+Math.sin(a3)*70)+'" r="2.6" fill="#f2df7a"/>'}
   if(L.ex==='centre')for(var k4=0;k4<26;k4++){var a4=R()*6.28,r4=4+R()*30;s+='<circle cx="'+(cx+40+Math.cos(a4)*r4)+'" cy="'+(cy+Math.sin(a4)*r4)+'" r="2.6" fill="#f2df7a"/>'}
   if(L.nve)for(var k5=0;k5<12;k5++){var a5=R()*6.28,r5=R()*16;s+='<path d="M'+(cx+120+Math.cos(a5)*r5)+' '+(cy-95+Math.sin(a5)*r5)+' q'+(R()*12-6)+' '+(R()*12-6)+' '+(R()*16-8)+' '+(R()*16-8)+'" stroke="#e0281a" stroke-width="1.3" fill="none"/>'}
   if(L.pre)s+='<path d="M'+(cx+70)+' '+(cy+80)+' q50 -26 100 0 l0 14 q-50 18 -100 0 z" fill="#6c0c04"/>';
   s+='</g><text x="14" y="'+(H-12)+'" fill="#c9d4e0" font-size="12">Left eye (original drawing; not to scale)</text></svg>';return s}
  function ropFig(c,i){var W=480,H=420,cx=240,cy=210,R=190,Dx=cx-40,Dy=cy;var zI=70,zII=150;// radii centred on the disc
   var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="ROP zone diagram"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#d88a5a"/>';
   s+='<circle cx="'+Dx+'" cy="'+Dy+'" r="'+zII+'" fill="none" stroke="#fff" stroke-dasharray="6 6" opacity=".7"/><circle cx="'+Dx+'" cy="'+Dy+'" r="'+zI+'" fill="none" stroke="#fff" stroke-dasharray="6 6" opacity=".7"/>';
   s+='<text x="'+(Dx-14)+'" y="'+(Dy-zI+18)+'" fill="#fff" font-size="13" font-weight="700">I</text><text x="'+(Dx-10)+'" y="'+(Dy-zII+20)+'" fill="#fff" font-size="13" font-weight="700">II</text><text x="'+(cx+R-40)+'" y="'+(cy+6)+'" fill="#fff" font-size="13" font-weight="700">III</text>';
   for(var h=1;h<=12;h++){var a=(h*30-90)*Math.PI/180;s+='<text x="'+(cx+Math.cos(a)*(R+12)-5)+'" y="'+(cy+Math.sin(a)*(R+12)+4)+'" fill="#c9d4e0" font-size="11">'+h+'</text>'}
   // vessels (plus = dilated tortuous)
   for(var k=0;k<6;k++){var a2=(k*60+15)*Math.PI/180,len=c.z===0?zI-6:zII*0.85;var w=c.p===2?4:c.p===1?3:2;var amp=c.p===2?10:c.p===1?5:1.5;var d='M'+Dx+' '+Dy;for(var t=1;t<=6;t++){var r=len*t/6;var px=Dx+Math.cos(a2)*r+Math.cos(a2+1.57)*Math.sin(t*2.2)*amp,py=Dy+Math.sin(a2)*r+Math.sin(a2+1.57)*Math.sin(t*2.2)*amp;d+=' L'+px+' '+py}s+='<path d="'+d+'" stroke="#9a1e0e" stroke-width="'+w+'" fill="none"/>'}
   s+='<circle cx="'+Dx+'" cy="'+Dy+'" r="13" fill="#f3d9b5"/>';
   // the ridge at the vascular/avascular junction, temporal clock hours 2–5
   var rr=c.z===0?zI-12:c.z===1?zII-30:zII+20;var a0=-50*Math.PI/180,a1=40*Math.PI/180;
   var sw=[3,7,9,10,10,10][c.s];var col=c.s===0?'#f8f4ee':'#f6d2cf';
   s+='<path d="M'+(Dx+Math.cos(a0)*rr)+' '+(Dy+Math.sin(a0)*rr)+' A'+rr+' '+rr+' 0 0 1 '+(Dx+Math.cos(a1)*rr)+' '+(Dy+Math.sin(a1)*rr)+'" stroke="'+col+'" stroke-width="'+sw+'" fill="none" stroke-linecap="round"/>';
   if(c.s>=2)for(var k2=0;k2<14;k2++){var a3=a0+(a1-a0)*k2/13;s+='<circle cx="'+(Dx+Math.cos(a3)*(rr-9))+'" cy="'+(Dy+Math.sin(a3)*(rr-9))+'" r="4" fill="#e45a5a" opacity=".85"/>'}
   s+='<rect x="'+(Dx+Math.cos(a0)*rr)+'" y="10" width="1" height="1" fill="none"/>';
   s+='<text x="14" y="'+(H-12)+'" fill="#c9d4e0" font-size="12">Left eye, ICROP-style zone diagram (original drawing; not to scale)</text></svg>';return s}
  function reset(i){var c=CASES[i];S={i:i,c:c,a:{},res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});
   fig.innerHTML=c.k==='dr'?drFig(c,i):ropFig(c,i);cap.textContent=c.k==='dr'?'Lesions are drawn larger than life so you can see them. In this left eye the macula is to the right of the disc (temporal).':'Zone I: a circle centred on the disc, radius twice the disc–fovea distance. Zone II: out to the nasal ora serrata. Zone III: the remaining temporal crescent.';panel()}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   function pick(lbl,key,opts){pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:6px'},lbl));var r=el('div',{'class':'ss-row'});opts.forEach(function(o,k){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.a[key]===k?'true':'false'},o);b.onclick=function(){S.a[key]=k;panel()};r.appendChild(b)});pan.appendChild(r)}
   var Q=c.k==='dr'?[['Retinopathy level','dr',DRL],['Macular oedema','dme',DME]]:[['Zone','z',ZN],['Stage','s',ST],['Plus disease','p',PL],['Decision','tx',TX]];
   Q.forEach(function(q){pick(q[0],q[1],q[2])});
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check');ck.onclick=function(){var miss=Q.filter(function(q){return S.a[q[1]]===undefined});if(miss.length){S.res='<div class="ss-fb warn">Answer every question.</div>';panel();return}
    var n=Q.filter(function(q){return S.a[q[1]]===c[q[1]]}).length;var t='<b>'+n+' of '+Q.length+' correct.</b> '+Q.map(function(q){return q[0]+': '+q[2][c[q[1]]]}).join(' · ')+'. '+c.e;
    S.res='<div class="ss-fb '+(n===Q.length?'ok':n>=Q.length-1?'warn':'no')+'">'+t+'</div>';panel()};pan.appendChild(ck);
   if(S.res)pan.appendChild(el('div',null,S.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},c.k==='dr'?'4-2-1 rule for severe non-proliferative: more than 20 haemorrhages in each of 4 quadrants, or venous beading in 2 or more, or prominent IRMA in 1 or more.':'Type 1 (treat): zone I any stage with plus; zone I stage 3 without plus; zone II stage 2 or 3 with plus. Type 2 (watch weekly): zone I stage 1 or 2 without plus; zone II stage 3 without plus.'))}
  reset(0)};

 /* ---------- Ocular motility and strabismus syndromes ---------- */
 M.motility=function(root){css();
  var W=600,H=380,FX=300,FY=190,K=52,EY=176,EXR=205,EXL=395;
  function D(o){var d={abd:1,add:1,upA:1,upD:1,dnA:1,dnD:1,h0:0,v0:0,io:0,so:0,vpat:0,vAdd:0,vDnAdd:0,tilt:0,ptosis:0,mgPt:0,lidRet:0,lidLag:0,prop:0,enoph:0,retract:0,pupil:3.2,pupLight:true,pupNear:true,conv:1,nearH:0,glH0:null,glNearH:null,bifNearH:null,phoH:0,phoNear:null,dvd:0,nyst:0};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Child, left eye does not turn out',fix:'R',E:{R:D({}),L:D({abd:0.03,retract:0.45,io:3,h0:-3})},
   h:'Girl, 6. Parents noticed that her left eye does not move outwards and looks smaller when she looks to the right. She turns her face to the left to watch television. No double vision. Normal development.',
   steps:[{q:'What is the diagnosis?',o:['Left Duane retraction syndrome type 1','Left sixth nerve palsy','Möbius syndrome','Infantile esotropia'],a:0,e:'Absent abduction with globe retraction and narrowing of the fissure on adduction, a small deviation in the primary position and no diplopia: Duane type 1 (absent sixth nerve nucleus; the lateral rectus is supplied by a branch of the third nerve, so both horizontal recti contract on adduction).',w:{1:'A sixth nerve palsy gives a larger esotropia in the primary position, diplopia in an older child, and no retraction on adduction.',2:'Möbius is bilateral with facial palsy.',3:'Infantile esotropia is a large constant esotropia from early infancy with full abduction on testing.'}},
    {q:'Why does she turn her face to the left?',o:['To keep the eyes in the field where they are straight (gaze to the right of the face), so she keeps binocular vision','To use the better-seeing eye','Because of a fourth nerve palsy','Because the left eye is amblyopic'],a:0,e:'A face turn towards the affected side places the eyes in gaze away from the limited field, where the deviation is smallest.'},
    {q:'Management?',o:['Observe; correct refractive error and treat amblyopia; surgery only for a significant primary-position deviation or head turn, usually by recessing the medial rectus of the affected eye; avoid lateral rectus resection','Early lateral rectus resection to restore abduction','Botulinum toxin to the lateral rectus','Urgent MRI of the brain'],a:0,e:'Surgery cannot create abduction. Medial rectus recession reduces the esotropia and head turn; resection of the lateral rectus worsens retraction.'}],
   find:['Abduction absent in the left eye.','Fissure narrows and the globe retracts on adduction (look to her left side of the face, i.e. your left as you face her: move the target to your left).','Small upshoot in adduction.','Little or no deviation in the primary position.']},
  {t:'Boy whose right eye drifts out',fix:'L',E:{R:D({add:0.15,retract:0.45,h0:4,io:2}),L:D({})},
   h:'Boy, 9. The right eye drifts out slightly and does not move in fully; the right eye looks smaller when he looks to the left. Face turned slightly to the left. Pupils and lids normal.',
   steps:[{q:'What is the diagnosis?',o:['Right Duane retraction syndrome type 2','Right internuclear ophthalmoplegia','Partial right third nerve palsy','Intermittent exotropia'],a:0,e:'Limited adduction with retraction and fissure narrowing on attempted adduction, normal abduction and a small exotropia: Duane type 2.',w:{1:'INO gives nystagmus of the abducting left eye and preserved convergence; there is no retraction.',2:'A third nerve palsy involves the lid, pupil or vertical movements.',3:'Intermittent exotropia has full ductions.'}},
    {q:'Which sign is shared by all types of Duane syndrome?',o:['Globe retraction with narrowing of the palpebral fissure on attempted adduction','Ptosis','Abducting nystagmus of the other eye','A dilated pupil'],a:0,e:'Co-contraction of the medial and lateral recti on adduction pulls the globe back.'},
    {q:'Management of a troublesome exotropia or head turn?',o:['Recession of the lateral rectus of the affected eye (a Y-split of the lateral rectus if there are marked upshoots)','Medial rectus resection of the affected eye','Prisms for life','No treatment is ever possible'],a:0,e:'Weakening the co-contracting lateral rectus reduces the exotropia, head turn and upshoots; resection increases retraction.'}],
   find:['Adduction limited in the right eye with retraction.','Abduction normal.','Small exotropia in the primary position.']},
  {t:'Child, right eye will not look up and in',fix:'L',E:{R:D({upD:0.05,upA:0.95,vAdd:-2,v0:-1}),L:D({})},
   h:'Child, 5. The right eye does not go up when looking up and to the left; parents sometimes hear a click. Chin slightly up in photographs.',
   steps:[{q:'What is the diagnosis?',o:['Right Brown syndrome','Right inferior oblique palsy','Right monocular elevation deficit','Right orbital floor fracture'],a:0,e:'Elevation is limited in adduction but nearly normal in abduction, with a downshoot in adduction: Brown syndrome (restricted superior oblique tendon–trochlea complex).',w:{1:'Possible on movements alone; the next question shows how to tell them apart.',2:'In monocular elevation deficit elevation is limited in all positions.',3:'There is no trauma, and a fracture also limits depression.'}},
    {q:'Which test separates Brown syndrome from inferior oblique palsy?',o:['Forced duction test: restriction to passive elevation in adduction in Brown syndrome','Bielschowsky head tilt test','Pupil reactions','Ice pack test'],a:0,e:'Brown syndrome is restrictive (positive forced duction); inferior oblique palsy is paretic, often with superior oblique overaction and an A pattern.'},
    {q:'Management?',o:['Observe (many improve, especially acquired or clicking cases); treat inflammation if acquired; surgery (superior oblique lengthening) only for hypotropia in the primary position or a marked head posture','Inferior oblique recession','Immediate superior oblique tenotomy in all children','Patch the left eye'],a:0,e:'Surgery is kept for a deviation in the primary position or an abnormal head posture.'}],
   find:['Elevation of the right eye limited in adduction, almost normal in abduction.','Downshoot of the right eye in adduction.','Little or no deviation in the primary position.']},
  {t:'Child, right eye lower and right lid droops',fix:'L',E:{R:D({upA:0.08,upD:0.08,v0:-6}),L:D({})},
   h:'Child, 4. The right eye sits lower and the right lid looks droopy. The right eye does not go up in any direction. Bell’s phenomenon is present on that side.',
   steps:[{q:'What is the diagnosis?',o:['Right monocular elevation deficit (double elevator palsy)','Right Brown syndrome','Right third nerve palsy','Right fourth nerve palsy'],a:0,e:'Elevation is limited equally in abduction and adduction with a right hypotropia; pupils and horizontal movements are normal.',w:{1:'Brown syndrome limits elevation mainly in adduction.',2:'A third nerve palsy also affects adduction, depression and the pupil.',3:'A fourth nerve palsy causes a hypertropia of the affected eye.'}},
    {q:'Make the right eye fix (the “Fixing eye” button). What happens to the ptosis?',o:['It largely disappears: much of it is pseudoptosis, because the lid follows the hypotropic eye','It gets worse','It does not change at all','The pupil dilates'],a:0,e:'When the hypotropic eye fixes, the lid rises with it. Any remaining true ptosis is treated only after the vertical deviation.'},
    {q:'Management of a hypotropia in the primary position?',o:['Forced duction test: if the inferior rectus is tight, recess it; if not, transpose the medial and lateral recti to the superior rectus (Knapp procedure)','Ptosis surgery first','Inferior oblique myectomy','Observation only, always'],a:0,e:'Restriction from a tight inferior rectus is released first; a pure elevation deficit is treated with the Knapp transposition.'}],
   find:['Elevation of the right eye limited in all upward positions.','Right hypotropia in the primary position.','Pseudoptosis that improves when the right eye fixes.']},
  {t:'Sudden drooping right lid with headache',fix:'L',opt:{lift:1},E:{R:D({add:0.05,upA:0.1,upD:0.1,dnA:0.25,dnD:0.15,h0:18,v0:-6,ptosis:30,pupil:6.5,pupLight:false,pupNear:false,conv:0}),L:D({})},
   h:'Woman, 55. Sudden severe headache this morning, then the right lid dropped. When she lifts the lid she sees double. Hypertensive.',
   steps:[{q:'What is the diagnosis?',o:['Right third nerve palsy with pupil involvement','Right Horner syndrome','Myasthenia gravis','Right Duane syndrome type 2'],a:0,e:'Ptosis, an eye that is down and out, limited adduction, elevation and depression, and a dilated pupil that does not react: a complete third nerve palsy involving the pupil.',w:{1:'Horner syndrome gives mild ptosis and a small pupil, with full movements.',2:'Myasthenia never involves the pupil.',3:'Duane syndrome is congenital and does not affect the lid or pupil.'}},
    {q:'What must happen next?',o:['Same-day CT or MR angiography for a posterior communicating artery aneurysm','Recheck in 3 months','Start pyridostigmine','Order a blood sugar and send her home'],a:0,e:'A painful pupil-involving third nerve palsy is an aneurysm until proved otherwise; rupture can be fatal.'},
    {q:'If she recovers partly, when is strabismus surgery considered?',o:['When the deviation has been stable for 6 to 12 months; ptosis surgery last and cautiously (poor Bell’s phenomenon risks exposure)','At once, before imaging','Never','Ptosis surgery first, then squint surgery'],a:0,e:'Wait for recovery to finish. Typical options are a large lateral rectus recession with medial rectus resection, or transposition procedures.'}],
   find:['Right ptosis (use “Lift the lids”).','Right eye down and out in the primary position.','Adduction, elevation and depression limited; abduction normal.','Right pupil dilated, not reacting to light or near.']},
  {t:'Vertical double vision, worse when reading',fix:'L',opt:{tilt:1},E:{R:D({v0:2,vAdd:3,vDnAdd:3,io:1.5,tilt:3}),L:D({})},
   h:'Man, 40. Vertical double vision for 3 months, worse when reading and walking downstairs. Old photographs show his head tilted to the left since childhood.',
   steps:[{q:'Use the three steps (which eye is higher; worse in which side gaze; worse with which head tilt). What is the diagnosis?',o:['Right fourth nerve (superior oblique) palsy','Left fourth nerve palsy','Right inferior rectus restriction (thyroid eye disease)','Skew deviation'],a:0,e:'Right hypertropia, worse on gaze to the left and down, and worse on head tilt to the right: right superior oblique palsy (Parks–Bielschowsky three-step test).',w:{1:'The right eye is the higher one.',2:'Thyroid restriction gives a hypotropia of the affected eye and limited elevation.',3:'Skew usually comes with other brainstem signs and often lessens when lying down.'}},
    {q:'What suggests that this is a congenital palsy that has decompensated?',o:['Long-standing head tilt in old photographs, large vertical fusional amplitudes and facial asymmetry','Pain on eye movement','A dilated pupil','Sudden onset after a fall yesterday'],a:0,e:'Congenital palsies are compensated by a head tilt and large vertical fusion for years before they decompensate.'},
    {q:'Management if prisms are not enough?',o:['Weaken the right inferior oblique when the hypertropia is largest in up-and-left gaze (inferior oblique overaction); tuck the superior oblique if its tendon is lax','Left superior rectus resection','Botulinum toxin to the left medial rectus','Patch the left eye permanently'],a:0,e:'Choose the muscle by the gaze in which the deviation is largest (Knapp classification).'}],
   find:['Right hypertropia, larger in left gaze and in down-left gaze.','Larger on head tilt to the right (Bielschowsky), smaller on tilt to the left.','Right inferior oblique overaction.']},
  {t:'Double vision at distance in a diabetic',fix:'R',E:{R:D({}),L:D({abd:0.15,h0:-9,nearH:3})},
   h:'Man, 62, diabetic and hypertensive. Horizontal double vision for 3 days, worse looking far and to the left. No headache, no other symptoms.',
   steps:[{q:'What is the diagnosis?',o:['Left sixth nerve palsy','Left Duane syndrome type 1','Left internuclear ophthalmoplegia','Divergence insufficiency'],a:0,e:'Esotropia larger at distance and on gaze to the left, with limited abduction of the left eye: left sixth nerve palsy.',w:{1:'Duane syndrome is congenital, rarely causes diplopia and shows retraction on adduction.',2:'INO limits adduction, not abduction.',3:'Divergence insufficiency has full abduction.'}},
    {q:'What is the next step?',o:['Check blood pressure, glucose and (over 50) ESR/CRP for giant cell arteritis; examine the fundi for papilloedema and the other cranial nerves; MRI if it is not isolated, he is young, or it is not recovering by about 3 months','Immediate lateral rectus resection','No assessment needed','Start steroids at once'],a:0,e:'An isolated vasculopathic palsy usually recovers within 3 months; anything atypical needs imaging.'},
    {q:'Meanwhile, how do you relieve the diplopia?',o:['Occlusion or a base-out Fresnel prism; botulinum toxin to the left medial rectus if needed; surgery only after 6 months of stability','Base-in prism','Bifocals','Strabismus surgery this week'],a:0,e:'Base-out prisms correct an esodeviation. If no recovery, surgery is planned when stable (recession-resection, or transposition when abduction is absent).'}],
   find:['Left esotropia, larger at distance than near.','Limited abduction of the left eye; the deviation increases on left gaze.']},
  {t:'Young woman, double vision on side gaze',fix:'L',E:{R:D({add:0.15}),L:D({nyst:4})},
   h:'Woman, 28. Blurred or double vision when she looks to the left, for a week. Tingling in one leg last year that settled.',
   steps:[{q:'What is the diagnosis?',o:['Right internuclear ophthalmoplegia','Right sixth nerve palsy','Right Duane syndrome type 2','Myasthenia gravis'],a:0,e:'On gaze to the left the right eye fails to adduct while the left eye shows abducting nystagmus: right INO (lesion of the right medial longitudinal fasciculus).',w:{1:'A sixth nerve palsy limits abduction.',2:'Duane syndrome is congenital, with retraction and no nystagmus.',3:'Myasthenia can mimic INO, but this history and the nystagmus fit MLF disease; check convergence.'}},
    {q:'Which movement is usually preserved in INO? (Try “Near”.)',o:['Convergence','Abduction of the affected eye only','Elevation','None'],a:0,e:'Convergence uses a different pathway, so adduction on convergence is usually intact in an anterior INO.'},
    {q:'What is the next step?',o:['MRI brain with contrast and neurology referral: demyelination (multiple sclerosis) is most likely at her age; stroke in older patients','Strabismus surgery','Glasses with prisms only','Observe without investigation'],a:0,e:'A young patient with INO and a previous sensory episode: think multiple sclerosis.'}],
   find:['Right eye adduction limited on gaze to the left.','Abducting nystagmus of the left eye.','Convergence preserved.']},
  {t:'Droopy lids, worse in the evening',fix:'R',opt:{ice:1},mg:1,E:{R:D({ptosis:2,mgPt:8}),L:D({ptosis:4,mgPt:22})},
   h:'Woman, 45. Droopy lids, worse in the evening; double vision that comes and goes. No pain. Pupils normal. Try holding the target up for a few seconds.',
   steps:[{q:'What is the most likely diagnosis?',o:['Ocular myasthenia gravis','Left third nerve palsy','Bilateral involutional (aponeurotic) ptosis','Chronic progressive external ophthalmoplegia'],a:0,e:'Fatigable, variable ptosis with variable ocular misalignment and normal pupils: ocular myasthenia.',w:{1:'A third nerve palsy is not fatigable and may involve the pupil.',2:'Aponeurotic ptosis is not fatigable and does not cause diplopia.',3:'CPEO is slowly progressive, symmetrical and not variable; diplopia is uncommon.'}},
    {q:'Which bedside test supports it? (Try the ice pack.)',o:['Ice pack test (improvement of ptosis after 2 minutes); also sustained upgaze and Cogan’s lid twitch','Forced duction test','Bielschowsky head tilt test','Swinging flashlight test'],a:0,e:'Cooling improves neuromuscular transmission, so the ptosis improves.'},
    {q:'What else do you arrange?',o:['Acetylcholine receptor (and MuSK) antibodies, single-fibre EMG if negative, CT chest for thymoma, thyroid function; pyridostigmine; neurology; warn about swallowing or breathing difficulty','Ptosis surgery now','MRI orbits only','Nothing: it is benign'],a:0,e:'Many ocular cases become generalised; swallowing or breathing problems are an emergency.'}],
   find:['Ptosis worse after sustained upgaze, better after the ice pack.','Variable limitation of the left eye’s abduction.','Normal pupils.']},
  {t:'Staring eyes, double vision looking up',fix:'L',E:{R:D({upA:0.25,upD:0.45,v0:-3,lidRet:9,lidLag:0.7,prop:5}),L:D({lidRet:4,lidLag:0.4,prop:1})},
   h:'Woman, 42, smoker. Gritty eyes and a staring look for 6 months; vertical double vision when looking up. Weight loss and tremor last year.',
   steps:[{q:'What is the diagnosis?',o:['Thyroid eye disease with restriction of the right inferior rectus','Right superior rectus palsy','Right orbital floor fracture','Right Brown syndrome'],a:0,e:'Lid retraction, lid lag on downgaze, proptosis and limited elevation of the right eye with a right hypotropia: restrictive thyroid myopathy (inferior rectus most often).',w:{1:'A paresis does not cause lid retraction or proptosis.',2:'There was no trauma.',3:'Brown syndrome limits elevation mainly in adduction and has no lid signs.'}},
    {q:'Which assessment matters most at this visit?',o:['Activity (Clinical Activity Score) and the optic nerve (acuity, colour, fields, RAPD) for dysthyroid optic neuropathy; thyroid function and TSH receptor antibodies; CT or MRI of the orbits','Forced duction test only','Ice pack test','Cycloplegic refraction'],a:0,e:'Sight-threatening optic neuropathy must not be missed.'},
    {q:'When and how is the squint operated?',o:['Only when the disease has been inactive and stable for about 6 months; recess the tight muscle (never resect), often with adjustable sutures; order: decompression, then squint, then lids','Now, by resecting the right superior rectus','Lid surgery first','Never'],a:0,e:'Operate on stable, inactive disease. Meanwhile: stop smoking, selenium for mild disease, IV methylprednisolone or newer agents for active moderate-to-severe disease.'}],
   find:['Lid retraction (sclera above the cornea), worse on the right.','Lid lag on downgaze.','Right proptosis.','Limited elevation of the right eye with a right hypotropia.']},
  {t:'Boy hit by a cricket ball',fix:'L',E:{R:D({upA:0.12,upD:0.12,dnA:0.35,dnD:0.35,v0:-2,enoph:3}),L:D({})},
   h:'Boy, 12. Hit on the right eye by a cricket ball 3 hours ago. Nausea and vomiting, pain on looking up, pulse 52. The eye looks white and quiet; numb right cheek.',
   steps:[{q:'What is the diagnosis?',o:['Right orbital floor (trapdoor) fracture with entrapment of the inferior rectus','Right fourth nerve palsy','Concussion only','Right Brown syndrome'],a:0,e:'Limited up and down gaze of the right eye after blunt trauma, numbness of the cheek, and nausea with bradycardia (oculocardiac reflex): a trapdoor fracture, typical in children, often with a “white eye”.',w:{1:'A fourth nerve palsy does not limit elevation and depression together.',2:'The motility signs and bradycardia demand imaging.',3:'There is trauma and restriction of both elevation and depression.'}},
    {q:'How urgent is treatment?',o:['Urgent CT orbits and surgical release within 24 to 48 hours: the trapped muscle can become ischaemic and the oculocardiac reflex can be dangerous','Repair after 2 to 3 weeks when the swelling settles','No surgery in children','Only if enophthalmos appears'],a:0,e:'In adults with no entrapment, repair is considered within about 2 weeks for persistent diplopia, enophthalmos over 2 mm or a large floor defect.'},
    {q:'Advice until surgery?',o:['No nose-blowing (orbital emphysema); ice packs; check vision and pupils for a retrobulbar haemorrhage or globe injury','Blow the nose firmly to clear blood','Hot compresses','Contact sport is fine'],a:0,e:'Always examine the globe fully after orbital trauma.'}],
   find:['Elevation and depression of the right eye limited.','Mild enophthalmos (deeper upper lid sulcus).','Small right hypotropia.']},
  {t:'Infant with a mask-like face',fix:'R',E:{R:D({abd:0.05,add:0.1,h0:-6}),L:D({abd:0.05,add:0.1,h0:-6})},
   h:'Baby, 8 months. Poor sucking as a newborn, a face that does not smile, and eyes that do not move to the sides. Talipes of one foot.',
   steps:[{q:'What is the diagnosis?',o:['Möbius syndrome','Bilateral Duane syndrome','Infantile esotropia','Bilateral sixth nerve palsy from raised intracranial pressure'],a:0,e:'Congenital facial palsy with a horizontal gaze palsy (or bilateral abduction deficit), preserved vertical movements and convergence: Möbius syndrome (VI and VII nerve nuclei).',w:{1:'Duane syndrome does not cause facial palsy.',2:'Infantile esotropia has full ductions and a normal face.',3:'Raised pressure does not cause a congenital facial palsy; still look at the discs.'}},
    {q:'Which other problems do you look for?',o:['Corneal exposure from the facial palsy; feeding and speech problems; tongue, limb and chest wall anomalies (Poland syndrome)','Lens dislocation','Retinoblastoma','Optic atrophy only'],a:0,e:'Care is multidisciplinary.'},
    {q:'Eye management?',o:['Protect the cornea; treat refractive error and amblyopia; for esotropia, medial rectus recessions (transposition in some)','Lateral rectus resections','No treatment possible','Botulinum toxin to both lateral recti'],a:0,e:'Surgery aims at straight eyes in the primary position; ductions will not become normal.'}],
   find:['Horizontal movements almost absent in both eyes; vertical movements full.','Esotropia in the primary position.','Convergence present (try “Near”).']},
  {t:'Teenager with headaches, cannot look up',fix:'R',par:1,E:{R:D({upA:0.1,upD:0.1,lidRet:7,pupil:5,pupLight:false}),L:D({upA:0.1,upD:0.1,lidRet:7,pupil:5,pupLight:false})},
   h:'Boy, 16. Morning headaches and vomiting for a month; difficulty looking up. Try upgaze, the penlight and near.',
   steps:[{q:'What is the diagnosis?',o:['Dorsal midbrain (Parinaud) syndrome','Bilateral Brown syndrome','Myasthenia gravis','Bilateral thyroid eye disease'],a:0,e:'Upgaze palsy, convergence-retraction nystagmus on attempted upgaze, lid retraction (Collier sign) and light-near dissociation of the pupils.',w:{1:'Brown syndrome is restrictive in adduction and not bilateral like this; pupils are normal.',2:'Myasthenia spares the pupils and causes ptosis.',3:'Thyroid eye disease does not affect the pupils.'}},
    {q:'What is the next step?',o:['Urgent MRI brain with contrast and fundus examination: pineal region tumour or hydrocephalus','Prisms and review in 6 months','Ice pack test','Strabismus surgery'],a:0,e:'In a teenager with morning headaches and vomiting, think pineal tumour with hydrocephalus.'},
    {q:'Pupil finding to record?',o:['Light-near dissociation: poor reaction to light, better constriction on near','Afferent pupillary defect only','Pinpoint pupils','Normal pupils'],a:0,e:'The pretectal light pathway is affected; the near pathway lies more ventral.'}],
   find:['Upgaze limited in both eyes; downgaze normal.','Convergence-retraction jerks on attempted upgaze.','Lid retraction.','Pupils react poorly to light but constrict on near.']},
  {t:'Baby, eyes crossed since 3 months',fix:'R',E:{R:D({h0:-11,io:3,dvd:7}),L:D({h0:-11,io:3,dvd:7})},
   h:'Baby, 9 months. Eyes crossed since about 3 months of age; he looks to the left with the right eye and to the right with the left eye. Cycloplegic refraction +1.50 both eyes. Try covering each eye.',
   steps:[{q:'What is the diagnosis?',o:['Infantile (congenital) esotropia','Refractive accommodative esotropia','Bilateral sixth nerve palsy','Möbius syndrome'],a:0,e:'A large, constant esotropia starting before 6 months, with cross-fixation and small hyperopia; often with inferior oblique overaction, dissociated vertical deviation (DVD) and latent nystagmus later.',w:{1:'Accommodative esotropia starts later (around 2 to 3 years) with more hyperopia.',2:'Abduction is full when tested with the doll’s head manoeuvre or after patching one eye.',3:'The face moves normally.'}},
    {q:'How do you show that abduction is full in a cross-fixing baby?',o:['Doll’s head manoeuvre, or patch one eye for a short time and test the other','Forced duction test in clinic','MRI','Ice pack test'],a:0,e:'Cross-fixation makes abduction look limited; it is not.'},
    {q:'Management?',o:['Correct significant hyperopia, treat amblyopia, then early surgery (bilateral medial rectus recession), usually between about 6 and 24 months','Wait until age 8','Glasses alone will cure it','Botulinum toxin is never used'],a:0,e:'Early alignment gives a better chance of some binocular vision; botulinum toxin is an alternative in some centres. DVD shows as an upward drift under cover.'}],
   find:['Large esotropia in the primary position.','Cross-fixation.','Under cover, the covered eye drifts up (DVD).','Upshoot in adduction (inferior oblique overaction).']},
  {t:'Toddler whose eyes cross over books',fix:'R',opt:{glasses:1},E:{R:D({h0:-7,glH0:0,nearH:-3,glNearH:0}),L:D({h0:-7,glH0:0,nearH:-3,glNearH:0})},
   h:'Girl, 3. Eyes started crossing at age 2½, more when looking at picture books. Cycloplegic refraction +4.50 both eyes. Try “Glasses”.',
   steps:[{q:'What is the diagnosis?',o:['Fully refractive accommodative esotropia','Infantile esotropia','High AC/A esotropia','Sixth nerve palsy'],a:0,e:'Onset at 2 to 3 years, moderate hyperopia, and an esotropia that is fully corrected by glasses at distance and near.',w:{1:'Infantile esotropia starts before 6 months and is not corrected by glasses.',2:'In high AC/A the near deviation persists with distance glasses.',3:'Ductions are full.'}},
    {q:'Which test is essential before deciding?',o:['Cycloplegic refraction','Forced duction test','MRI','Hess chart'],a:0,e:'The full hyperopia must be found and corrected.'},
    {q:'Management?',o:['Full cycloplegic hyperopic correction worn all the time; treat amblyopia; no surgery','Bilateral medial rectus recession now','Under-correct the hyperopia','Bifocals only'],a:0,e:'Surgery would cause an exotropia when she wears her glasses.'}],
   find:['Esotropia without glasses at distance and near.','Straight eyes with full glasses.']},
  {t:'Child whose eyes cross only for near',fix:'R',opt:{glasses:1,bifocal:1},E:{R:D({h0:-2,glH0:0,nearH:-7,glNearH:-6,bifNearH:0}),L:D({h0:-2,glH0:0,nearH:-7,glNearH:-6,bifNearH:0})},
   h:'Boy, 4. Already wears +2.00 glasses (full correction). With glasses his eyes are straight in the distance but cross when he reads. Try Near with and without the +3.00 add.',
   steps:[{q:'What is the diagnosis?',o:['High AC/A (convergence excess) accommodative esotropia','Fully refractive accommodative esotropia','Convergence insufficiency','Divergence insufficiency'],a:0,e:'Straight at distance with full correction, esotropic at near: excess accommodative convergence for each dioptre of accommodation.',w:{1:'In fully refractive cases the eyes are straight at near too.',2:'Convergence insufficiency is an exodeviation at near.',3:'Divergence insufficiency is an esotropia larger at distance.'}},
    {q:'Which test confirms it?',o:['Measure the near deviation through +3.00 lenses: it falls (gradient AC/A)','Forced duction test','Ice pack test','Head tilt test'],a:0,e:'A large drop with plus lenses shows the high AC/A.'},
    {q:'Management?',o:['Executive bifocals (about +2.50 to +3.00 add) with the segment top at the lower pupil edge; surgery (medial rectus recession, augmented or with posterior fixation) if bifocals fail','Remove the glasses','Lateral rectus resection','Base-in prisms'],a:0,e:'Many children wean off the bifocal over years.'}],
   find:['Straight at distance with glasses.','Esotropia at near with glasses, gone with the +3.00 add.']},
  {t:'Girl whose eye drifts out when tired',fix:'R',ixt:1,E:{R:D({phoH:10,phoNear:4}),L:D({phoH:10,phoNear:4})},
   h:'Girl, 6. One eye drifts out when she is tired or looking far away; she shuts one eye in bright sunlight. Watch the eyes at distance for a while, then cover each eye.',
   steps:[{q:'What is the diagnosis?',o:['Intermittent exotropia (distance or basic type)','Convergence insufficiency','Duane syndrome type 2','Third nerve palsy'],a:0,e:'An exodeviation that becomes manifest at distance, with fatigue and bright light, and is controlled at near.',w:{1:'Convergence insufficiency is worse at near.',2:'Ductions are full.',3:'No ptosis, pupil change or limited movements.'}},
    {q:'What do you record at each visit?',o:['Control (for example the Newcastle control score) at distance and near, and the deviation at distance, near and after a patch test or with +3.00 lenses','Intraocular pressure only','Colour vision only','Forced ductions'],a:0,e:'Deteriorating control is the main reason to intervene.'},
    {q:'Management?',o:['Observe if control is good; part-time patching or overminus lenses in young children; surgery (bilateral lateral rectus recession, or recess-resect) if control deteriorates','Surgery immediately in every case','Base-out prisms for life','Bifocals'],a:0,e:'Many children stay stable; the PEDIG trials support observation for good control.'}],
   find:['Eyes straight at near; at distance one eye drifts out from time to time.','Under cover, the covered eye drifts out (exodeviation larger at distance).']},
  {t:'Student with eyestrain when reading',fix:'R',npc:'14 cm (normal: under about 6 to 10 cm)',E:{R:D({phoNear:6}),L:D({phoNear:6})},
   h:'Woman, 19, student. Eyestrain, headaches and words swimming after 20 minutes of reading. Glasses not needed. Try Near and cover each eye.',
   steps:[{q:'What is the diagnosis?',o:['Convergence insufficiency','Intermittent exotropia','High AC/A esotropia','Accommodative insufficiency only'],a:0,e:'Symptoms with near work, an exophoria larger at near than distance and a receded near point of convergence.',w:{1:'Intermittent exotropia is worse at distance.',2:'That is an esodeviation at near.',3:'It can coexist, but the receded convergence near point and near exophoria point to convergence insufficiency.'}},
    {q:'Which measurements support it?',o:['Receded near point of convergence, exophoria greater at near, and reduced positive (convergent) fusional vergence at near','Hypertropia on head tilt','Positive forced duction','Light-near dissociation'],a:0,e:'These are the core signs used in the CITT studies.'},
    {q:'Best-supported treatment?',o:['Office-based vergence and accommodative therapy with home exercises; base-in prisms for reading if needed; surgery rarely','Strabismus surgery first','Base-out prisms','Bifocals'],a:0,e:'The CITT trial found office-based therapy most effective; home pencil push-ups alone were less so.'}],
   find:['Straight at distance.','Exodeviation at near on cover.','Near point of convergence receded (shown with Near).']},
  {t:'Child with an inward turn, worse looking down',fix:'R',E:{R:D({h0:-5,vpat:5,io:6}),L:D({h0:-5,vpat:5,io:6})},
   h:'Boy, 5. Eyes turn in, more when looking down; he tends to read with his chin down. Compare up gaze and down gaze, and look at the oblique positions.',
   steps:[{q:'What is the diagnosis?',o:['V-pattern esotropia with bilateral inferior oblique overaction','A-pattern esotropia with superior oblique overaction','Bilateral fourth nerve palsy only','Infantile esotropia without a pattern'],a:0,e:'The esotropia is larger in downgaze than upgaze, with upshoots of each eye in adduction.',w:{1:'In an A pattern the eso is larger in upgaze.',2:'Bilateral fourth nerve palsy gives a V pattern with excyclotorsion and alternating hypertropia; here the main finding is the horizontal pattern with overacting inferior obliques.',3:'Measure up and down gaze: the difference is large.'}},
    {q:'When is a V pattern significant?',o:['When the horizontal deviation differs by 15Δ or more between upgaze and downgaze (10Δ or more for an A pattern)','Any difference at all','Only when it is over 40Δ','Only with diplopia'],a:0,e:'Measure about 25° up and 25° down.'},
    {q:'Surgery?',o:['Bilateral medial rectus recession with bilateral inferior oblique weakening; without oblique overaction, move the medial recti down (towards the apex of the V)','Lateral rectus resection only','Superior oblique tenotomy','No surgery for patterns'],a:0,e:'“MALE”: Medial recti to the Apex, Lateral recti to the Empty end of the letter.'}],
   find:['Esotropia larger in downgaze than in upgaze.','Upshoot of each eye in adduction.']}];

  /* teaching map: w weak (palsy), t tight (restricts), l limited by a tight muscle elsewhere, o overacting; fd: forced duction result */
  var NEG='Free (negative): the muscle is weak, nothing is tight.',TM=[
   {L:{LR:'w',IO:'o'},fd:'Usually free: the limit comes from miswiring of the lateral rectus (it is supplied by a branch of the third nerve), not from a tight muscle. The medial rectus can tighten later.'},
   {R:{MR:'w',IO:'o'},fd:'Usually free: the lateral rectus contracts with the medial rectus on adduction, which blocks adduction and pulls the globe back.'},
   {R:{SO:'t',IO:'l'},fd:'<b>Positive:</b> resistance when you try to lift the right eye up and in. The superior oblique tendon cannot slide through the trochlea, so the inferior oblique is blocked, not weak. This separates Brown syndrome from an inferior oblique palsy.'},
   {R:{SR:'w',IO:'w'},fd:'May be <b>positive</b> (a tight inferior rectus: recess it) or <b>free</b> (a true weakness of both elevators: transpose the horizontal recti upwards). The test decides the operation.'},
   {R:{MR:'w',SR:'w',IR:'w',IO:'w'},fd:NEG+' The lateral rectus and superior oblique still work, so the eye rests down and out.'},
   {R:{SO:'w',IO:'o'},fd:NEG+' The inferior oblique overacts because its antagonist is weak.'},
   {L:{LR:'w'},fd:NEG+' If the palsy lasts for months, the medial rectus can tighten (contracture).'},
   {R:{MR:'w'},fd:'Free: the muscle is normal. The lesion is in the medial longitudinal fasciculus, which is why convergence (a different pathway) is often spared.'},
   {fd:'Free. No single muscle or nerve fits: the weakness varies and fatigues (neuromuscular junction).',none:'Myasthenia can mimic any muscle or nerve palsy, and the pattern changes from visit to visit.'},
   {R:{IR:'t',SR:'l'},fd:'<b>Positive:</b> resistance when you try to lift the right eye. The enlarged, stiff inferior rectus tethers it; the superior rectus is blocked, not weak.'},
   {R:{IR:'t',SR:'l',IO:'l'},fd:'<b>Positive:</b> resistance to passive elevation: the inferior rectus is trapped in the floor fracture, so the elevators are blocked, and down gaze is limited too (the trapped muscle cannot move freely). Urgent release in a child with a trapdoor fracture.'},
   {R:{LR:'w',MR:'w'},L:{LR:'w',MR:'w'},fd:'Usually free at first; the medial recti can tighten later.'},
   {R:{SR:'w',IO:'w'},L:{SR:'w',IO:'w'},fd:'Free: the muscles are normal. This is a supranuclear upgaze palsy (doll’s head movements and Bell’s phenomenon may still lift the eyes).'},
   {R:{IO:'o'},L:{IO:'o'},none:'Infantile esotropia: all muscles work; the inferior obliques often overact later, with dissociated vertical deviation.'},
   {none:'Comitant: every muscle works, and the deviation is the same in all directions of gaze. The cause is accommodation, not a muscle.'},
   {none:'Comitant: every muscle works. The near deviation comes from a high AC/A ratio.'},
   {none:'Comitant: every muscle works. Fusion control, not a muscle, is the problem.'},
   {none:'Every muscle works. Convergence, a near reflex, is weak.'},
   {R:{IO:'o'},L:{IO:'o'},none:'A V pattern: the inferior obliques overact, so the eyes turn up and out as they adduct and the pattern opens in upgaze.'}];
  var TCOL={w:['#d32f2f','#fff','weak (palsy)'],t:['#7b1fa2','#fff','tight (restricts)'],l:['#f8bbd0','#6a1b4d','blocked by a tight muscle'],o:['#f9a825','#1b1b1b','overacting']},MN={LR:'lateral rectus',MR:'medial rectus',SR:'superior rectus',IR:'inferior rectus',SO:'superior oblique',IO:'inferior oblique'};
  function muscleMap(i){var T=TM[i]||{},d=el('div',{'class':'ss-fb info'});var POS={R:[['SR','','IO'],['LR','R','MR'],['IR','','SO']],L:[['IO','','SR'],['MR','L','LR'],['SO','','IR']]};
   var h='<b>Muscle map</b> (as you face the patient; each muscle sits in the direction where it moves the eye most, and yoke muscles share a box):<div style="display:flex;gap:14px;flex-wrap:wrap;margin:6px 0">';
   ['R','L'].forEach(function(e){h+='<table style="border-collapse:separate;border-spacing:3px">';POS[e].forEach(function(row){h+='<tr>'+row.map(function(m){if(m==='R'||m==='L')return'<td style="text-align:center;font-size:12px;font-weight:700;padding:0 4px">'+(m==='R'?'Right eye':'Left eye')+'</td>';if(!m)return'<td></td>';var c=(T[e]||{})[m],k=c?TCOL[c]:null;
     return'<td title="'+MN[m]+(k?': '+k[2]:'')+'" style="min-width:42px;text-align:center;border-radius:6px;padding:4px 6px;font-size:12.5px;font-weight:700;'+(k?'background:'+k[0]+';color:'+k[1]:'background:#e9eef4;color:#5f6b7a')+'">'+m+'</td>'}).join('')+'</tr>'});h+='</table>'});
   h+='</div>';var used={};['R','L'].forEach(function(e){for(var m in(T[e]||{}))used[T[e][m]]=1});
   h+=Object.keys(TCOL).filter(function(k){return used[k]}).map(function(k){return'<span style="display:inline-block;width:11px;height:11px;border-radius:3px;background:'+TCOL[k][0]+';margin-right:4px;vertical-align:-1px"></span>'+TCOL[k][2]}).join(' &nbsp; ');
   var lst=[];['R','L'].forEach(function(e){for(var m in(T[e]||{}))lst.push((e==='R'?'right ':'left ')+MN[m]+': '+TCOL[T[e][m]][2])});if(lst.length)h+='<div style="margin-top:4px">'+lst.join('; ')+'.</div>';
   if(T.none)h+='<div style="margin-top:4px">'+T.none+'</div>';d.innerHTML=h;return d}
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,W,H);
  left.appendChild(el('p',{'class':'ss-meta'},'You are facing the patient: the patient’s right eye is on your left. Move the mouse or a finger over the face to move the target (a penlight), or use the nine-gaze grid. The occluder is drawn see-through for teaching.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st;
  C.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=C[i];st={i:i,c:c,T:{x:0,y:0},cur:{R:{x:0,y:0},L:{x:0,y:0}},near:false,light:false,cover:null,fix:c.fix,tilt:0,lift:false,glasses:false,bif:false,ice:0,fat:0,t:0,si:0,err:0,done:false,meas:'',ixtT:0};
   [].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel()}
  function lerp(a,b,u){return a+(b-a)*u}
  function eyePos(eye,cmd,o){var p=st.c.E[eye],abdC=eye==='R'?-cmd.x:cmd.x,gA=clamp(abdC/30,0,1),f=clamp(-abdC/30,0,1);
   var abdLim=p.abd;if(st.c.mg&&eye==='L')abdLim=0.5+0.3*Math.sin(st.t/5);
   var a=abdC>=0?abdC*abdLim:abdC*p.add;
   var um=(p.upA+p.upD)/2,dm=(p.dnA+p.dnD)/2,upL=abdC>=0?lerp(um,p.upA,gA):lerp(um,p.upD,f),dnL=abdC>=0?lerp(dm,p.dnA,gA):lerp(dm,p.dnD,f);
   var e=cmd.y>=0?cmd.y*upL:cmd.y*dnL;
   e+=p.io*f*(cmd.y>-8?1:0.4)-p.so*f*(cmd.y<8?1:0.4)+p.v0+p.vAdd*f+p.vDnAdd*f*clamp(-cmd.y/25,0,1);
   e+=p.tilt*(eye==='R'?st.tilt:-st.tilt);
   a+=(st.glasses&&p.glH0!==null?p.glH0:p.h0)+p.vpat*(cmd.y/25);
   if(st.near){a-=7*p.conv;a+=(st.bif&&p.bifNearH!==null)?p.bifNearH:(st.glasses&&p.glNearH!==null?p.glNearH:p.nearH)}
   if(o&&o.diss){a+=st.near&&p.phoNear!==null?p.phoNear:p.phoH;e+=p.dvd}
   return {x:eye==='R'?-a:a,y:e,abd:abdC}}
  function solve(o){o=o||{};var F=o.fix||(st.cover?(st.cover==='R'?'L':'R'):st.fix),O=F==='R'?'L':'R';
   var goal={x:st.T.x+(st.near?(F==='R'?7:-7):0),y:st.T.y};var cmd={x:st.T.x,y:st.T.y},pf;
   for(var k=0;k<14;k++){pf=eyePos(F,cmd);cmd.x=clamp(cmd.x+(goal.x-pf.x)*0.9,-60,60);cmd.y=clamp(cmd.y+(goal.y-pf.y)*0.9,-60,60)}
   var diss=o.diss||st.cover===O||(st.c.ixt&&!st.near&&st.ixtOn);var po=eyePos(O,cmd,{diss:diss});var r={};r[F]=pf;r[O]=po;r.F=F;r.cmd=cmd;return r}
  function gazeName(x,y){var h=x>8?'to the patient’s left':x<-8?'to the patient’s right':'',v=y>8?'up':y<-8?'down':'';return (v&&h?v+' and '+h:v||h)||'straight ahead'}
  function measure(){var r=solve({diss:true});var dh=(r.R.x-r.L.x)-(st.near?14:0),dv=r.R.y-r.L.y;
   var pd=function(d){return Math.round(100*Math.tan(Math.abs(d)*Math.PI/180))};var h=pd(dh),v=pd(dv),s=[];
   if(h>=4)s.push((dh>0?'Esodeviation ':'Exodeviation ')+(Math.round(h/5)*5||h)+'Δ');if(v>=2)s.push((dv>0?'Right hyper ':'Left hyper ')+v+'Δ');
   st.meas='<b>Alternate prism cover test</b> ('+(st.near?'near':'distance')+', '+gazeName(st.T.x,st.T.y)+(st.tilt?', head tilted to the '+(st.tilt>0?'right':'left'):'')+(st.glasses?', with glasses':'')+(st.bif&&st.near?', +3.00 add':'')+'): '+(s.length?s.join(', '):'no measurable deviation')+'.';panel()}
  function btn(t,on,fn,cls){var b=el('button',{'class':'ss-b'+(cls?' '+cls:''),type:'button','aria-pressed':on?'true':'false'},t);b.onclick=fn;return b}
  function panel(){var c=st.c;pan.innerHTML='<div class="ss-case"><b>Case '+(st.i+1)+'.</b> '+c.h+'</div>';
   var r0=el('div',{'class':'ss-row'});r0.appendChild(el('label',null,'Nine gazes'));var grid=el('div',{style:'display:grid;grid-template-columns:repeat(3,34px);gap:3px'});
   [[1,-1],[1,0],[1,1],[0,-1],[0,0],[0,1],[-1,-1],[-1,0],[-1,1]].forEach(function(q){var b=el('button',{'class':'ss-b',type:'button',style:'padding:2px 0;min-width:0;width:34px',title:gazeName(q[1]*30,q[0]*25)},q[0]===0&&q[1]===0?'•':'');b.innerHTML=['↖','↑','↗','←','•','→','↙','↓','↘'][(1-q[0])*3+(q[1]+1)];b.onclick=function(){st.T={x:q[1]*30,y:q[0]*25}};grid.appendChild(b)});r0.appendChild(grid);pan.appendChild(r0);
   var r1=el('div',{'class':'ss-row'});r1.appendChild(el('label',null,'Examine'));
   r1.appendChild(btn(st.near?'Near (33 cm)':'Distance (6 m)',st.near,function(){st.near=!st.near;st.meas='';panel()}));
   r1.appendChild(btn('Penlight on pupils',st.light,function(){st.light=!st.light;panel()}));
   r1.appendChild(btn('Measure in this gaze',false,measure,'pri'));pan.appendChild(r1);
   var r2=el('div',{'class':'ss-row'});r2.appendChild(el('label',null,'Cover'));
   r2.appendChild(btn('Right eye',st.cover==='R',function(){st.cover=st.cover==='R'?null:'R';panel()}));r2.appendChild(btn('Left eye',st.cover==='L',function(){st.cover=st.cover==='L'?null:'L';panel()}));
   r2.appendChild(btn('Fixing eye: '+(st.fix==='R'?'right':'left'),false,function(){st.fix=st.fix==='R'?'L':'R';panel()}));pan.appendChild(r2);
   var r3=el('div',{'class':'ss-row'});r3.appendChild(el('label',null,'More'));var o=c.opt||{};
   r3.appendChild(btn('Head tilt: '+(st.tilt>0?'right':st.tilt<0?'left':'none'),!!st.tilt,function(){st.tilt=st.tilt===0?1:st.tilt===1?-1:0;st.meas='';panel()}));
   if(o.lift)r3.appendChild(btn('Lift the lids',st.lift,function(){st.lift=!st.lift;panel()}));
   if(o.glasses)r3.appendChild(btn('Glasses',st.glasses,function(){st.glasses=!st.glasses;st.meas='';panel()}));
   if(o.bifocal)r3.appendChild(btn('+3.00 near add',st.bif,function(){st.bif=!st.bif;st.meas='';panel()}));
   if(o.ice)r3.appendChild(btn('Ice pack (2 min)',st.ice>0,function(){st.ice=20;st.fat=0;panel()}));
   if(TM[st.i]&&TM[st.i].fd)r3.appendChild(btn('Forced duction test',false,function(){st.meas='<b>Forced duction test</b> (under topical anaesthesia, grasp the limbus with forceps and move the eye where it will not go): '+TM[st.i].fd;st.fdDone=true;panel()}));
   r3.appendChild(btn(st.map?'Hide muscle map':'Show muscle map',st.map,function(){st.map=!st.map;panel()}));pan.appendChild(r3);
   if(st.map)pan.appendChild(muscleMap(st.i));
   if(c.npc&&st.near)pan.appendChild(el('p',{'class':'ss-meta'},'Near point of convergence: '+c.npc+'.'));else if(st.near)pan.appendChild(el('p',{'class':'ss-meta'},'Near point of convergence: 6 cm.'));
   if(st.meas)pan.appendChild(el('div',{'class':'ss-fb info'},st.meas));
   // decisions
   var s=c.steps[st.si];pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:10px'},st.done?'Case complete':'Step '+(st.si+1)+' of '+c.steps.length+': '+s.q));
   if(!st.done){var ob=el('div',{'class':'ss-opts'});pan.appendChild(ob);var fbx=el('div');pan.appendChild(fbx);var ord=[0,1,2,3].filter(function(k){return k!==s.a});ord.splice(1+((st.si*2+st.i)%3),0,s.a);
    ord.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){if(k===s.a){b.classList.add('ok');fbx.innerHTML='<div class="ss-fb ok"><b>Correct.</b> '+s.e+'</div>';var n=el('button',{'class':'ss-b pri',type:'button'},st.si+1<c.steps.length?'Next step':'Finish');n.onclick=function(){if(st.si+1<c.steps.length)st.si++;else{st.done=true;st.map=true}panel()};fbx.appendChild(n);[].forEach.call(ob.children,function(x){x.disabled=true})}
      else{st.err++;b.classList.add('no');b.disabled=true;fbx.innerHTML='<div class="ss-fb no"><b>Not this.</b> '+((s.w&&s.w[k])||'Look again at the movements, lids and pupils, then choose again.')+'</div>'}};ob.appendChild(b)})}
   else{pan.appendChild(el('div',{'class':'ss-fb '+(st.err?'warn':'ok')},(st.err?st.err+' wrong choice'+(st.err>1?'s':'')+'. ':'No wrong choices. ')+'<b>Signs in this case:</b><ul style="margin:4px 0 0 18px">'+c.find.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'));
    var rp=el('button',{'class':'ss-b pri',type:'button'},'Repeat this case');rp.onclick=function(){reset(st.i)};pan.appendChild(rp)}}
  // ---- drawing ----
  function drawEye(x,cx,eye,pos,info){var p=st.c.E[eye];var sY=function(d){return K*Math.sin(d*Math.PI/180)};
   var f=clamp(-pos.abd/30,0,1),ret=p.retract*f+(info.cr||0);
   var pt=(st.lift?0:p.ptosis+p.mgPt*st.fat*(st.ice>0?0.25:1));var follow=pos.y<0?(1-p.lidLag):1;
   var up=EY-24-p.prop-p.lidRet-sY(pos.y)*0.8*follow+pt+12*ret+p.enoph,lo=EY+22+p.prop*0.6-sY(pos.y)*0.25-7*ret-p.enoph*0.5;up=Math.min(up,lo-3);
   var a=cx-64,b=cx+64,ic=eye==='R'?b:a,oc=eye==='R'?a:b;
   function fis(){x.beginPath();x.moveTo(ic,EY+2);x.bezierCurveTo(ic+(oc-ic)*0.25,up,ic+(oc-ic)*0.7,up-2,oc,EY-3);x.bezierCurveTo(ic+(oc-ic)*0.7,lo+2,ic+(oc-ic)*0.3,lo,ic,EY+2);x.closePath()}
   if(p.enoph){x.fillStyle='rgba(120,70,45,.35)';x.beginPath();x.ellipse(cx,EY-34,58,10,0,0,2*Math.PI);x.fill()}
   x.save();fis();x.fillStyle='#f6f2ec';x.fill();x.clip();
   x.fillStyle='rgba(235,190,185,.8)';x.beginPath();x.ellipse(ic+(eye==='R'?-8:8),EY+1,10,8,0,0,2*Math.PI);x.fill();
   var px=cx+sY(pos.x),py=EY-sY(pos.y),ir=24+p.prop*0.3;var gr=x.createRadialGradient(px,py,4,px,py,ir);gr.addColorStop(0,'#3b2414');gr.addColorStop(.6,'#6a4426');gr.addColorStop(1,'#3a2212');x.fillStyle=gr;x.beginPath();x.arc(px,py,ir,0,2*Math.PI);x.fill();
   x.strokeStyle='rgba(20,10,4,.35)';x.lineWidth=1;for(var k=0;k<36;k++){var an=k/36*6.283;x.beginPath();x.moveTo(px+Math.cos(an)*8,py+Math.sin(an)*8);x.lineTo(px+Math.cos(an)*(ir-2),py+Math.sin(an)*(ir-2));x.stroke()}
   var pu=p.pupil;if(st.light&&p.pupLight)pu*=0.6;if(st.near&&p.pupNear)pu*=0.75;x.fillStyle='#070707';x.beginPath();x.arc(px,py,pu*2.6,0,2*Math.PI);x.fill();
   // corneal light reflex from the penlight at the target
   var rx=px+(st.T.x-pos.x)*0.55,ry=py-(st.T.y-pos.y)*0.55;x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(rx,ry,2.6,0,2*Math.PI);x.fill();
   x.restore();
   x.strokeStyle='#6b3f2a';x.lineWidth=2.5;fis();x.stroke();
   // lashes along the upper lid
   x.strokeStyle='rgba(30,18,10,.85)';x.lineWidth=1.3;for(var j=1;j<14;j++){var u=j/14,mx=Math.pow(1-u,3)*ic+3*Math.pow(1-u,2)*u*(ic+(oc-ic)*0.25)+3*(1-u)*u*u*(ic+(oc-ic)*0.7)+u*u*u*oc,my=Math.pow(1-u,3)*(EY+2)+3*Math.pow(1-u,2)*u*up+3*(1-u)*u*u*(up-2)+u*u*u*(EY-3);
    var dx=(oc>ic?1:-1)*(2+u*4);x.beginPath();x.moveTo(mx,my);x.quadraticCurveTo(mx+dx*0.4,my-6,mx+dx,my-10);x.stroke()}
   x.strokeStyle='rgba(140,90,60,.5)';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-48,up-14+pt*0.2);x.quadraticCurveTo(cx,up-24+pt*0.2,cx+48,up-14+pt*0.2);x.stroke();
   if(st.cover===eye){x.fillStyle='rgba(30,40,55,.55)';x.beginPath();x.ellipse(cx,EY,74,46,0,0,2*Math.PI);x.fill();x.fillStyle='rgba(30,40,55,.8)';x.fillRect(cx-6,EY+44,12,90)}}
  function frame(){var x=cv.x;x.clearRect(0,0,W,H);x.fillStyle='#0c0f14';x.fillRect(0,0,W,H);
   x.save();x.translate(FX,FY);x.rotate(-st.tilt*0.2);x.translate(-FX,-FY);
   var sk=x.createRadialGradient(FX,FY-30,40,FX,FY,300);sk.addColorStop(0,'#dcab8a');sk.addColorStop(1,'#c99272');x.fillStyle=sk;x.beginPath();x.ellipse(FX,FY+40,250,250,0,0,2*Math.PI);x.fill();
   x.fillStyle='rgba(70,42,26,.85)';[EXR,EXL].forEach(function(cx,i){x.beginPath();x.moveTo(cx-70,EY-58);x.quadraticCurveTo(cx,EY-80,cx+70,EY-58);x.quadraticCurveTo(cx,EY-70,cx-70,EY-52);x.fill()});
   x.strokeStyle='rgba(120,70,45,.45)';x.lineWidth=2;x.beginPath();x.moveTo(FX-14,EY+10);x.quadraticCurveTo(FX-24,EY+110,FX-28,EY+130);x.quadraticCurveTo(FX,EY+146,FX+28,EY+130);x.stroke();
   x.strokeStyle='rgba(120,60,50,.7)';x.lineWidth=3;x.beginPath();x.moveTo(FX-50,EY+186);x.quadraticCurveTo(FX,EY+(st.i===11?186:198),FX+50,EY+186);x.stroke();
   var r=solve();var sm=0.35;['R','L'].forEach(function(e){st.cur[e].x+=(r[e].x-st.cur[e].x)*sm;st.cur[e].y+=(r[e].y-st.cur[e].y)*sm});
   var info={R:{},L:{}};var tt=st.t;
   ['R','L'].forEach(function(e){var p=st.c.E[e],q={x:st.cur[e].x,y:st.cur[e].y,abd:e==='R'?-st.cur[e].x:st.cur[e].x};
    if(p.nyst&&q.abd>12){var fr=(tt*3)%1;q.x+=(e==='R'?1:-1)*p.nyst*fr}
    if(st.c.par&&st.T.y>12){var pl=Math.sin(tt*11)>0.55?1:0;q.x+=(e==='R'?1:-1)*4*pl;info[e].cr=0.3*pl}
    drawEye(x,e==='R'?EXR:EXL,e,q,info[e])});
   x.restore();
   // target (penlight) or near card
   var tx=FX+st.T.x/30*230,ty=FY-10-st.T.y/25*150;if(st.near){x.fillStyle='#ffe08a';x.fillRect(tx-14,ty-10,28,20);x.fillStyle='#333';x.font='10px sans-serif';x.textAlign='center';x.fillText('E',tx,ty+4);x.textAlign='left'}
   else{x.fillStyle='rgba(255,240,170,.25)';x.beginPath();x.arc(tx,ty,14,0,2*Math.PI);x.fill();x.fillStyle='#ffe08a';x.beginPath();x.arc(tx,ty,5,0,2*Math.PI);x.fill()}
   x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('Patient’s right',12,20);x.textAlign='right';x.fillText('Patient’s left',W-12,20);x.textAlign='left';
   if(st.lift){x.fillText('Lids held up',12,H-12)}}
  var last=0;function loop(ts){var dt=last?Math.min(0.1,(ts-last)/1000):0;last=ts;st.t+=dt;
   if(st.c.mg){if(st.T.y>12)st.fat=Math.min(1,st.fat+dt/3);else st.fat=Math.max(0,st.fat-dt/10)}if(st.ice>0)st.ice=Math.max(0,st.ice-dt);
   if(st.c.ixt){st.ixtT+=dt;var cyc=st.ixtT%8;st.ixtOn=cyc>4.5}
   if(root.isConnected)frame();requestAnimationFrame(loop)}
  function move(e){var p=ptr(cv,e);st.T={x:clamp((p.x-FX)/230,-1,1)*30,y:clamp(-(p.y-FY+10)/150,-1,1)*25};if(e.touches)e.preventDefault()}
  cv.c.addEventListener('mousemove',move);cv.c.addEventListener('touchmove',move,{passive:false});cv.c.addEventListener('touchstart',move,{passive:false});
  reset(0);requestAnimationFrame(loop)};

 /* ---------- Slit-lamp examination of the anterior segment ---------- */
 M.slitlamp=function(root){css();
  var W=600,H=400,CX=300,CY=200,S=21,LR=5.75*S;
  function rng(seed){var s=seed||1;return function(){s=(s*9301+49297)%233280;return s/233280}}
  function L(o){var d={inj:null,sch:null,discharge:null,acd:3.0,ct:0.55,cells:0,flare:0,kp:null,kpN:0,hyp:0,hyph:0,oedema:0,les:[],flei:false,vogt:false,pupil:3.2,fixed:false,syn:[],koeppe:false,lens:{nuc:0,cort:0,psc:0,mature:false,pxf:false},iop:15,sens:'normal',tarsus:'normal',blanch:false,noDilate:false,iris:'#6a4426'};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Red sticky eyes for 3 days',c:L({inj:{type:'fornix',amt:1},discharge:'puru',tarsus:'papillae',iop:14}),
   h:'Woman, 30. Both eyes red and stuck together in the mornings for 3 days, gritty, vision normal. No contact lenses. Examine the right eye.',
   steps:[{q:'What is the diagnosis?',o:['Acute bacterial conjunctivitis','Adenoviral conjunctivitis','Anterior uveitis','Episcleritis'],a:0,e:'Mucopurulent discharge, injection greatest towards the fornices, a papillary reaction and a clear cornea with normal vision.',w:{1:'Adenovirus gives watery discharge, follicles and often a tender preauricular node.',2:'Uveitis gives a ciliary flush, cells in the beam and photophobia, without discharge.',3:'Episcleritis is a sectoral redness without discharge.'}},
    {q:'Which feature would make this an emergency?',o:['Hyperacute, copious purulent discharge with lid swelling (possible gonococcal infection, which can perforate the cornea)','Mild morning crusting','Both eyes affected','Normal vision'],a:0,e:'Hyperacute conjunctivitis needs Gram stain and culture, systemic treatment and daily review.'},
    {q:'Management?',o:['Lid hygiene; a broad-spectrum topical antibiotic (for example chloramphenicol) shortens it; most cases settle in a week; avoid sharing towels','Topical steroid','Oral antivirals','Patch the eye'],a:0,e:'It is usually self-limiting; antibiotics speed recovery. Steroids are not used.'}],
   find:['Injection greatest towards the fornices (conjunctival, superficial).','Mucopurulent discharge at the lid margin.','Fine papillae on the everted upper lid.','Clear cornea, quiet anterior chamber.']},
  {t:'Watery red eye after a cold',c:L({inj:{type:'fornix',amt:0.9},discharge:'watery',tarsus:'follicles',les:[{type:'spk',x:0,y:1.5,r:3}],iop:14}),
   h:'Man, 26. Right eye red and watery for 4 days, now the left is starting. Had a sore throat last week. A tender lump in front of the right ear. Gritty, mild photophobia.',
   steps:[{q:'What is the diagnosis?',o:['Adenoviral keratoconjunctivitis','Bacterial conjunctivitis','Herpes simplex keratitis','Allergic conjunctivitis'],a:0,e:'Watery discharge, follicles, a tender preauricular node, a recent upper respiratory infection, second eye following, and punctate epithelial staining.',w:{1:'Bacterial disease gives purulent discharge and papillae, without a node.',2:'HSV usually gives a dendrite and is mostly one-sided.',3:'Allergy itches and gives papillae, not a tender node.'}},
    {q:'What is the most important advice?',o:['It is highly contagious for about 2 weeks: strict hand hygiene, separate towels, time off work; disinfect clinic equipment','Antibiotic drops will stop the spread','Wear contact lenses to protect the cornea','It cannot spread to others'],a:0,e:'Epidemic keratoconjunctivitis spreads in clinics too: clean the slit lamp and tonometer.'},
    {q:'When are topical steroids considered?',o:['For subepithelial infiltrates that reduce vision or for membranes, with a slow taper and review (they can prolong viral shedding)','In every case from day one','Never','For the itching'],a:0,e:'Supportive care (cold compresses, lubricants) is the mainstay; peel membranes.'}],
   find:['Watery discharge.','Follicles on the everted lid.','Fine punctate staining with fluorescein.']},
  {t:'Boy with itchy eyes every summer',c:L({inj:{type:'fornix',amt:0.6},discharge:'ropy',tarsus:'giant',les:[{type:'trantas',x:0,y:-5.6,r:2}],iop:15}),
   h:'Boy, 10. Intense itching and stringy white discharge every spring and summer for 3 years; rubs his eyes a lot. Asthma. Evert the upper lid.',
   steps:[{q:'What is the diagnosis?',o:['Vernal keratoconjunctivitis','Adenoviral conjunctivitis','Trachoma','Bacterial conjunctivitis'],a:0,e:'A young boy with seasonal itching, ropy mucus, giant cobblestone papillae under the upper lid and Horner–Trantas dots at the limbus.',w:{1:'Adenovirus gives follicles, not giant papillae, and does not recur seasonally.',2:'Trachoma gives follicles and scarring of the upper tarsus.',3:'Bacterial disease does not itch or cause giant papillae.'}},
    {q:'Which corneal complication must you look for?',o:['A shield ulcer (sterile oval epithelial defect in the upper cornea) and keratoconus from rubbing','Dendritic ulcer','Band keratopathy only','Corneal guttae'],a:0,e:'Shield ulcers need urgent treatment; constant rubbing is linked to keratoconus.'},
    {q:'Management?',o:['Avoid rubbing, cold compresses; dual-action antihistamine/mast-cell stabiliser drops; topical cyclosporine or tacrolimus as steroid-sparing therapy; short courses of topical steroid with pressure checks for flares','Long-term topical steroids without review','Oral antibiotics','Surgery to remove papillae first'],a:0,e:'Steroid-sparing immunomodulators are now central; steroids raise the pressure and cause cataract.'}],
   find:['Giant cobblestone papillae on the everted upper lid.','Ropy white mucus.','Horner–Trantas dots at the upper limbus.']},
  {t:'Sudden red patch on the white of the eye',c:L({sch:{ang:Math.PI*0.85,size:1},iop:15}),
   h:'Man, 64. Woke with a bright red patch on the right eye; no pain, vision normal. On aspirin; blood pressure not checked recently.',
   steps:[{q:'What is the diagnosis?',o:['Subconjunctival haemorrhage','Scleritis','Episcleritis','Conjunctivitis'],a:0,e:'A flat, sharply outlined, bright red patch with no pain, discharge or visual change.',w:{1:'Scleritis is painful and violaceous.',2:'Episcleritis shows engorged vessels, not a sheet of blood.',3:'No discharge or diffuse injection.'}},
    {q:'What should you check?',o:['Blood pressure, anticoagulant or antiplatelet use (INR if on warfarin), and any trauma history; bleeding work-up if recurrent','MRI orbits','Corneal scraping','Nothing'],a:0,e:'After trauma, look for a globe injury or a posterior limit you cannot see (orbital fracture).'},
    {q:'Management?',o:['Reassure; it clears in 1 to 3 weeks; lubricants if irritated','Topical steroids','Laser','Stop all medicines yourself'],a:0,e:'Do not stop anticoagulants without the prescribing doctor.'}],
   find:['Flat, sharply bordered bright red patch.','Quiet cornea and anterior chamber.']},
  {t:'Mild ache and a red sector, not much pain',c:L({inj:{type:'sector',ang:Math.PI,amt:1},blanch:true,iop:15}),
   h:'Woman, 35. Right eye red on the outer side for 3 days; mild discomfort, no discharge, vision normal. Not tender to touch. Try phenylephrine.',
   steps:[{q:'What is the diagnosis?',o:['Simple episcleritis','Scleritis','Bacterial conjunctivitis','Subconjunctival haemorrhage'],a:0,e:'A sectoral, salmon-pink redness of straight radial vessels that blanches with 10% phenylephrine, with mild discomfort.',w:{1:'Scleritis is painful, tender, violaceous and does not blanch.',2:'No discharge and the redness is sectoral.',3:'The vessels are engorged, not a sheet of blood.'}},
    {q:'Why does phenylephrine help you here?',o:['10% phenylephrine blanches the superficial episcleral vessels but not the deep vessels of scleritis','It tests corneal sensation','It dilates the pupil to see the fundus','It stains the cornea'],a:0,e:'Persistent redness after 10 to 15 minutes points to scleritis.'},
    {q:'Management?',o:['Reassure; lubricants and cold compresses; a short course of oral NSAID or a mild topical steroid if troublesome; it usually settles in 1 to 3 weeks','Systemic immunosuppression','Urgent CT','Antibiotic drops'],a:0,e:'Recurrent episodes may justify a search for associated systemic disease.'}],
   find:['Sectoral injection of straight radial vessels (temporal).','Blanches with phenylephrine.','No discharge, quiet anterior chamber.']},
  {t:'Severe boring pain that wakes her at night',c:L({inj:{type:'scleritis',ang:Math.PI*1.1,amt:1},blanch:false,iop:17}),
   h:'Woman, 58, rheumatoid arthritis. Deep, boring pain in the right eye radiating to the temple, waking her at night; eye tender to touch. Try phenylephrine.',
   steps:[{q:'What is the diagnosis?',o:['Diffuse anterior scleritis','Episcleritis','Acute anterior uveitis','Acute angle closure'],a:0,e:'Severe boring pain, tenderness and a deep bluish-red (violaceous) injection that does not blanch with phenylephrine, in a patient with rheumatoid arthritis.',w:{1:'Episcleritis is mild and blanches.',2:'The anterior chamber is quiet and the redness is scleral.',3:'The pressure is normal and the cornea clear.'}},
    {q:'What else do you arrange?',o:['Systemic work-up (rheumatoid factor, anti-CCP, ANCA for granulomatosis with polyangiitis, ESR/CRP, syphilis, TB where relevant) and B-scan for posterior scleritis','No tests needed','Corneal scraping','Conjunctival swab only'],a:0,e:'Necrotising scleritis and ANCA vasculitis can be life-threatening.'},
    {q:'Treatment?',o:['Systemic: oral NSAID for non-necrotising disease; oral steroids and steroid-sparing immunosuppression (or biologics) if severe or necrotising; topical steroids alone are not enough','Topical antibiotics','Reassurance only','Subconjunctival steroid injection in necrotising scleritis'],a:0,e:'Avoid periocular steroid injection in necrotising scleritis (risk of melt).'}],
   find:['Deep violaceous injection that does not blanch.','Tender globe.','Quiet anterior chamber.']},
  {t:'Painful red eye with photophobia, aching back',c:L({inj:{type:'ciliary',amt:1},cells:3,flare:2,kp:'fine',kpN:24,pupil:2.2,syn:[0.6,2.1,4.0],iop:12}),
   h:'Man, 29. Right eye painful and red for 2 days, light hurts, slightly blurred. Morning back stiffness for a year. Look at the beam in the anterior chamber, then dilate.',
   steps:[{q:'What is the diagnosis?',o:['Acute anterior uveitis (likely HLA-B27 associated)','Bacterial conjunctivitis','Acute angle closure','Episcleritis'],a:0,e:'Ciliary flush, fine keratic precipitates, cells and flare in the beam, a small pupil and posterior synechiae when dilated; back stiffness suggests ankylosing spondylitis.',w:{1:'No discharge; the redness is circumcorneal and the beam shows cells.',2:'The anterior chamber is deep and the pressure is normal.',3:'Episcleritis does not cause cells in the anterior chamber.'}},
    {q:'How do you grade the inflammation?',o:['Count cells in a 1 mm by 1 mm high-power slit beam (SUN grading) and grade the flare','By the redness of the conjunctiva','By the pressure','By visual acuity alone'],a:0,e:'SUN: 0 (<1 cell), 0.5+ (1–5), 1+ (6–15), 2+ (16–25), 3+ (26–50), 4+ (>50).'},
    {q:'Treatment?',o:['Intensive topical steroid (for example prednisolone acetate 1%, hourly at first) with a cycloplegic to relieve pain and break synechiae; HLA-B27 and rheumatology if back symptoms; taper and monitor the pressure','Antibiotic drops','Oral antivirals','Pilocarpine'],a:0,e:'Pilocarpine would worsen synechiae and pain.'}],
   find:['Ciliary flush.','Cells and flare in the slit beam.','Fine keratic precipitates inferiorly.','Small pupil; posterior synechiae on dilation.']},
  {t:'Chronic blurred vision, both eyes, little redness',c:L({inj:{type:'ciliary',amt:0.35},cells:2,flare:1,kp:'mf',kpN:12,pupil:3,koeppe:true,syn:[1.2,3.6],iop:18}),
   h:'Woman, 40. Gradual blurring in both eyes for 2 months, mild discomfort. Dry cough and breathlessness; lumps on her shins last year.',
   steps:[{q:'What is the diagnosis?',o:['Granulomatous anterior uveitis (sarcoidosis suspected)','Acute HLA-B27 uveitis','Viral conjunctivitis','Fuchs endothelial dystrophy'],a:0,e:'Large greasy “mutton-fat” keratic precipitates and Koeppe nodules at the pupil margin indicate granulomatous inflammation; cough and erythema nodosum suggest sarcoidosis.',w:{1:'HLA-B27 uveitis is acute, one-sided and non-granulomatous (fine KPs).',2:'There are cells in the beam and mutton-fat KPs.',3:'Fuchs dystrophy causes guttae and oedema, not inflammation.'}},
    {q:'In India especially, what must be excluded before systemic steroids?',o:['Tuberculosis (chest imaging, IGRA or tuberculin test) and syphilis serology','Diabetes only','Thyroid disease','Nothing'],a:0,e:'TB and syphilis mimic sarcoidosis and worsen with steroids alone.'},
    {q:'Work-up for sarcoidosis?',o:['Chest X-ray or CT, serum ACE and lysozyme, calcium; biopsy of an accessible lesion; refer to a physician','Corneal scraping','MRI orbits only','Conjunctival swab'],a:0,e:'Treat the eye with topical (and if needed systemic) steroids once infection is excluded.'}],
   find:['Mutton-fat keratic precipitates.','Koeppe nodules at the pupil margin.','Cells in the beam; posterior synechiae.']},
  {t:'Sudden painful red eye with haloes and vomiting',c:L({inj:{type:'ciliary',amt:1},acd:1.4,oedema:2,pupil:5.5,fixed:true,cells:1,flare:1,iop:58,noDilate:true}),
   h:'Woman, 62, long-sighted. Severe pain in the right eye and headache since the evening, coloured haloes around lights, vomiting. Vision blurred. Look at the beam at the limbus (van Herick).',
   steps:[{q:'What is the diagnosis?',o:['Acute primary angle closure','Acute anterior uveitis','Scleritis','Bacterial keratitis'],a:0,e:'Corneal oedema, a fixed mid-dilated pupil, a very shallow anterior chamber (van Herick grade 1), ciliary flush and a pressure of 58 mmHg.',w:{1:'In uveitis the pressure is often normal and the chamber deep.',2:'Scleritis does not cause corneal oedema and a fixed pupil.',3:'There is no infiltrate or ulcer.'}},
    {q:'First treatment?',o:['Lower the pressure: IV or oral acetazolamide, topical beta-blocker and alpha-agonist, then pilocarpine once the pressure falls; hyperosmotic agents if needed; analgesia and antiemetic','Dilate the pupil','Topical steroid only','Wait for the morning clinic'],a:0,e:'Pilocarpine works poorly while the iris is ischaemic at very high pressure.'},
    {q:'Definitive treatment?',o:['Laser peripheral iridotomy in both eyes once the cornea clears (or lens extraction in selected cases)','Trabeculectomy as the first step','Lifelong pilocarpine only','No treatment for the other eye'],a:0,e:'The fellow eye has a high risk of an attack.'}],
   find:['Corneal oedema (hazy cornea).','Fixed, mid-dilated pupil.','Very shallow chamber: van Herick grade 1.','IOP 58 mmHg.']},
  {t:'Contact lens wearer with a painful red eye',c:L({inj:{type:'mixed',amt:1},discharge:'puru',hyp:1.6,cells:3,flare:2,oedema:1,les:[{type:'ulcer',x:0.4,y:0.6,r:1.6}],iop:16}),
   h:'Woman, 24. Sleeps in her monthly contact lenses. Right eye painful, red and blurred since yesterday; a white spot on the cornea. Use the cobalt blue light.',
   steps:[{q:'What is the diagnosis?',o:['Bacterial keratitis (likely Pseudomonas) with hypopyon','Fungal keratitis','Herpes simplex dendritic keratitis','Corneal abrasion'],a:0,e:'A dense white stromal infiltrate with an overlying epithelial defect that stains, surrounding oedema, hypopyon and a contact lens history.',w:{1:'Fungal infiltrates are dry with feathery edges and satellites, typically after vegetable trauma.',2:'A dendrite is a branching epithelial lesion without a dense stromal infiltrate.',3:'An abrasion has no infiltrate or hypopyon.'}},
    {q:'What must you do before starting treatment?',o:['Corneal scraping for Gram stain and culture (and the lens and case for culture)','Start steroid drops','Patch the eye','Nothing'],a:0,e:'Scrape the base and edge of the ulcer with a sterile blade.'},
    {q:'Treatment?',o:['Intensive topical antibiotics (fortified cefazolin and tobramycin, or a fluoroquinolone for smaller peripheral ulcers), hourly day and night at first; stop contact lenses; cycloplegic; review daily','Topical steroid first','Oral antibiotics only','Bandage contact lens'],a:0,e:'Steroids may be added later once the organism is controlled (SCUT), not at the start.'}],
   find:['Dense white infiltrate with an epithelial defect (stains green).','Hypopyon.','Stromal oedema around the ulcer.']},
  {t:'Farmer hit in the eye by a plant leaf',c:L({inj:{type:'mixed',amt:0.9},hyp:1,cells:2,flare:1,les:[{type:'fungal',x:-0.8,y:0.4,r:1.8}],iop:16}),
   h:'Man, 48, farmer. A leaf scratched his right eye 10 days ago; slowly increasing pain and blurring despite antibiotic drops from a chemist.',
   steps:[{q:'What is the diagnosis?',o:['Fungal keratitis','Bacterial keratitis','Acanthamoeba keratitis','Herpes simplex keratitis'],a:0,e:'Vegetable-matter trauma, slow course, a dry grey-white infiltrate with feathery margins, satellite lesions and a hypopyon.',w:{1:'Bacterial ulcers progress faster and have well-defined edges.',2:'Acanthamoeba is linked to contact lenses and water; pain is out of proportion, with radial perineuritis.',3:'HSV gives a dendrite or disciform oedema.'}},
    {q:'How do you confirm it?',o:['Corneal scraping: KOH or calcofluor white smear and culture on Sabouraud agar; confocal microscopy if available','Blood culture','Tear osmolarity','Conjunctival swab for chlamydia'],a:0,e:'Smears give a quick answer; cultures take days.'},
    {q:'Treatment?',o:['Topical natamycin 5% hourly (better than voriconazole for Fusarium in MUTT I); stop steroids; consider therapeutic keratoplasty if it progresses or perforates','Topical steroid','Ciprofloxacin alone','Patch'],a:0,e:'Steroids make fungal keratitis worse.'}],
   find:['Dry grey-white infiltrate with feathery edges.','Satellite lesions.','Hypopyon.']},
  {t:'Watery eye with a history of cold sores',c:L({inj:{type:'ciliary',amt:0.5},les:[{type:'dendrite',x:-0.5,y:-0.3,r:2.5}],sens:'reduced',iop:14}),
   h:'Man, 35. Right eye watery, mildly red and sensitive to light for 3 days. Cold sores in the past. Use the cobalt blue light and test corneal sensation.',
   steps:[{q:'What is the diagnosis?',o:['Herpes simplex epithelial (dendritic) keratitis','Adenoviral keratoconjunctivitis','Corneal abrasion','Acanthamoeba keratitis'],a:0,e:'A branching epithelial ulcer with terminal bulbs that stains with fluorescein, and reduced corneal sensation.',w:{1:'Adenovirus gives diffuse punctate staining and follicles.',2:'An abrasion is a patch, not a branching line with end bulbs.',3:'Acanthamoeba can form pseudodendrites, but without terminal bulbs, usually in contact lens wearers.'}},
    {q:'What should you NOT give?',o:['Topical steroids (they worsen epithelial herpes)','Topical antivirals','Oral aciclovir','Cycloplegic drops'],a:0,e:'Steroids are used only for stromal (immune) keratitis, under antiviral cover.'},
    {q:'Treatment?',o:['Topical antiviral (aciclovir 3% ointment five times a day, or ganciclovir gel) or oral aciclovir; consider gentle debridement; long-term oral aciclovir prophylaxis for frequent recurrences (HEDS)','Topical steroid','Antibiotics only','Bandage contact lens'],a:0,e:'HEDS showed oral aciclovir prophylaxis halves recurrences.'}],
   find:['Branching epithelial lesion with terminal bulbs (cobalt blue).','Reduced corneal sensation.']},
  {t:'Scratched by her baby’s fingernail',c:L({inj:{type:'fornix',amt:0.5},les:[{type:'abrasion',x:0.3,y:0.5,r:1.6}],tarsus:'normal',iop:15}),
   h:'Woman, 29. Her baby’s fingernail caught her right eye an hour ago; severe pain, watering, light sensitivity. Look with white light, then cobalt blue; evert the lid.',
   steps:[{q:'What is the diagnosis?',o:['Corneal abrasion','Herpes simplex keratitis','Bacterial keratitis','Recurrent corneal erosion only'],a:0,e:'A clear-edged epithelial defect that is nearly invisible in white light and stains bright green with fluorescein, after a scratch; no infiltrate.',w:{1:'There is no branching lesion.',2:'There is no infiltrate or hypopyon.',3:'Recurrent erosion is a later complication, typically on waking.'}},
    {q:'What else must you check?',o:['Evert the upper lid for a foreign body; check for a penetrating injury (Seidel test) if the mechanism suggests it','IOP with a Schiøtz tonometer','Gonioscopy','B-scan'],a:0,e:'A subtarsal foreign body causes vertical linear abrasions.'},
    {q:'Treatment?',o:['Antibiotic ointment (and lubricants); cycloplegic for pain; no need to patch; review if not healed in 1 to 2 days','Topical anaesthetic drops to take home','Topical steroid','Bandage only'],a:0,e:'Repeated topical anaesthetic delays healing and can cause melting.'}],
   find:['Defect almost invisible in white light.','Bright green staining with fluorescein.','Lid eversion: no foreign body.']},
  {t:'Teenager whose glasses keep changing',c:L({les:[{type:'cone',x:0.3,y:1.0,r:2.2}],flei:true,vogt:true,ct:0.5,iop:13}),
   h:'Boy, 17. Vision in both eyes has worsened over 2 years; new glasses every few months, increasing astigmatism. Rubs his eyes; allergic. Look with the slit beam and cobalt blue.',
   steps:[{q:'What is the diagnosis?',o:['Keratoconus','Pellucid marginal degeneration','Corneal scar','Myopia only'],a:0,e:'Inferior paracentral thinning and protrusion in the optic section, a Fleischer ring (iron line) at the base of the cone and Vogt striae, in a teenager with progressive astigmatism and eye rubbing.',w:{1:'Pellucid thins a band in the inferior periphery, with protrusion above it.',2:'There is no opacity history; the cornea is thinned, not scarred.',3:'Changing irregular astigmatism points to an ectasia.'}},
    {q:'Which test confirms it and documents progression?',o:['Corneal tomography (for example Pentacam): posterior elevation, thinnest point, Kmax over time','Applanation tonometry','Gonioscopy','B-scan'],a:0,e:'Topography may be normal early; tomography detects it sooner.'},
    {q:'Management?',o:['Stop eye rubbing and treat allergy; corneal cross-linking if progressive; spectacles or rigid gas-permeable or scleral lenses for vision; keratoplasty for advanced scarring','LASIK','Keratoplasty at once','No treatment until 40'],a:0,e:'Cross-linking halts progression; LASIK is contraindicated.'}],
   find:['Thin, forward-bulging cornea inferior to the centre in the slit beam.','Fleischer ring (cobalt blue).','Vogt striae.']},
  {t:'Grandfather with slowly blurring distance vision',c:L({lens:{nuc:3,cort:0,psc:0},iop:16}),
   h:'Man, 72. Distance vision slowly blurring over 2 years; can now read without his reading glasses. Glare driving at night. Look at the lens in the slit beam (dilate first).',
   steps:[{q:'What is the diagnosis?',o:['Nuclear sclerotic cataract','Posterior subcapsular cataract','Cortical cataract','Pseudoexfoliation'],a:0,e:'A yellow-brown nucleus in the optic section and a myopic shift (“second sight”) in an older patient.',w:{1:'PSC shows a posterior plaque, typically in younger patients, with marked glare and near blur.',2:'Cortical cataract shows white spokes, best seen on retroillumination.',3:'There is no exfoliation material.'}},
    {q:'Why can he read without glasses now?',o:['The hardening nucleus increases the lens’s refractive index, causing a myopic shift','Accommodation has improved','His cornea has steepened','Cataract improves near vision in everyone'],a:0,e:'Index myopia; the distance prescription becomes more minus.'},
    {q:'Management?',o:['Phacoemulsification with IOL when the cataract limits his daily life (for example driving); biometry and a dilated fundus exam first','Wait until it is “ripe”','Drops to dissolve the cataract','New glasses forever'],a:0,e:'There is no need to wait for maturity; modern surgery is safer before the nucleus is very hard.'}],
   find:['Yellow-brown nucleus in the optic section.','Red reflex still present on retroillumination.']},
  {t:'Young woman with glare and poor near vision',c:L({lens:{nuc:0,cort:0,psc:3},iop:15}),
   h:'Woman, 34. Asthmatic on inhaled and frequent oral steroid courses; also diabetic. Glare in bright light and difficulty reading for 6 months. Dilate and use retroillumination.',
   steps:[{q:'What is the diagnosis?',o:['Posterior subcapsular cataract','Nuclear cataract','Corneal oedema','Keratoconus'],a:0,e:'A central granular plaque at the back of the lens, seen as a dark shadow on retroillumination; steroids and diabetes are risk factors.',w:{1:'The nucleus is clear.',2:'The cornea is clear.',3:'The cornea is normal in shape.'}},
    {q:'Why are symptoms worse in bright light and for reading?',o:['The pupil constricts, so light passes only through the central opacity near the nodal point','The opacity grows in light','Accommodation is lost','The cornea swells'],a:0,e:'Small central opacities near the nodal point disturb vision far more than peripheral ones.'},
    {q:'Management?',o:['Review the need for steroids with her physician; cataract surgery when symptomatic (often earlier than for other types); good diabetic control','Increase the steroids','Pinhole glasses only','YAG laser to the lens'],a:0,e:'PSC progresses fairly quickly and affects young, active patients.'}],
   find:['Central posterior plaque (dark on retroillumination).','Clear nucleus.']},
  {t:'Before cataract surgery: poor dilation',c:L({lens:{nuc:2,cort:0,psc:0,pxf:true},pupil:3,iop:28}),
   h:'Man, 70, booked for cataract surgery. The pupil dilated only to 5.5 mm last time. Dilate and look at the lens surface and the pupil margin.',
   steps:[{q:'What is the main finding?',o:['Pseudoexfoliation syndrome','Pigment dispersion syndrome','Posterior synechiae from uveitis','Iris atrophy only'],a:0,e:'Grey-white flaky material on the anterior lens capsule in a target pattern (central disc, clear zone, peripheral band) and at the pupil margin, with poor dilation and raised pressure.',w:{1:'Pigment dispersion gives Krukenberg spindles and iris transillumination in young myopes.',2:'There is no history of uveitis and no synechiae.',3:'The flakes on the lens are the key sign.'}},
    {q:'What does it mean for his cataract surgery?',o:['Weak zonules and a small pupil: higher risk of zonular dialysis, dropped lens and capsule complications; plan pupil expansion, capsular tension ring and capsule hooks','No special risk','Surgery is contraindicated','Only the anaesthesia changes'],a:0,e:'Also a risk of late in-the-bag IOL dislocation.'},
    {q:'And his pressure of 28 mmHg?',o:['Pseudoexfoliation glaucoma risk: assess discs and fields, treat the pressure; it tends to fluctuate and progress faster','Ignore it','Recheck in 5 years','It is normal for his age'],a:0,e:'Pseudoexfoliation is the commonest identifiable cause of open-angle glaucoma worldwide.'}],
   find:['Target pattern of flaky material on the anterior capsule (dilated).','Flakes at the pupil margin; poor dilation.','IOP 28 mmHg.']},
  {t:'Boy hit by a cricket ball, blurred vision',c:L({inj:{type:'ciliary',amt:0.6},hyph:2.2,cells:2,iop:30}),
   h:'Boy, 14. Hit on the right eye by a cricket ball 2 hours ago; blurred vision, aching. Look at the bottom of the anterior chamber.',
   steps:[{q:'What is the diagnosis?',o:['Traumatic hyphaema','Hypopyon','Subconjunctival haemorrhage','Vitreous haemorrhage'],a:0,e:'A layered red fluid level of blood in the inferior anterior chamber after blunt trauma, with raised pressure.',w:{1:'A hypopyon is white (inflammatory cells).',2:'The blood is inside the eye, in the anterior chamber.',3:'Vitreous blood is behind the lens.'}},
    {q:'Which test matters in patients of African or Mediterranean descent?',o:['Sickle cell screening: sickled cells block the meshwork and the optic nerve is more vulnerable to raised pressure (avoid carbonic anhydrase inhibitors)','Thyroid function','HLA-B27','Blood glucose'],a:0,e:'Even moderate pressure rises can damage the nerve in sickle cell disease.'},
    {q:'Management?',o:['Rest with the head raised 30 to 45°, eye shield, topical steroid and cycloplegic, treat the pressure, avoid aspirin and NSAIDs, review daily for rebleeding (days 3 to 5) and corneal blood staining; later gonioscopy for angle recession','Immediate surgery for all','Aspirin for pain','Send home with no review'],a:0,e:'Angle recession causes glaucoma years later: lifelong checks.'}],
   find:['Red fluid level in the inferior anterior chamber.','IOP 30 mmHg.']}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,W,H);
  left.appendChild(el('p',{'class':'ss-meta'},'Right eye, seen through the slit lamp (nose to your right). In slit-beam mode, move the pointer or a finger across the eye to move the beam. Drawings are original and simplified.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st;
  C.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=C[i];st={i:i,c:c.c,cs:c,mode:'diffuse',bx:CX+40,evert:false,dil:false,phen:false,msg:'',si:0,err:0,done:false,t:0,cells:[]};
   var r=rng(7+i);for(var k=0;k<200;k++)st.cells.push({u:r(),y:r()*2-1,v:r()*0.6+0.2});build();[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel()}
  // ---- static scene pieces, built once per case ----
  var VES,EPI,KPS,SAT;
  function build(){var r=rng(11+st.i);VES=[];for(var k=0;k<70;k++){var a=r()*6.283,len=0.55+r()*0.4;var pts=[],R0=LR+(1.2+r()*3)*S,R1=LR+0.3*S;var p0={x:CX+Math.cos(a)*(R0+150),y:CY+Math.sin(a)*(R0+150)*0.8};pts.push(p0);var cur=p0,ang=Math.atan2(CY-cur.y,CX-cur.x);
    for(var j=0;j<10;j++){ang+=(r()-0.5)*0.9;var step=18+r()*14;var nx=cur.x+Math.cos(ang)*step,ny=cur.y+Math.sin(ang)*step;var dd=Math.hypot(nx-CX,ny-CY);if(dd<R1)break;pts.push({x:nx,y:ny});cur={x:nx,y:ny};ang=ang*0.7+Math.atan2(CY-cur.y,CX-cur.x)*0.3}
    VES.push({p:pts,w:0.6+r()*1.1,a:a})}
   EPI=[];for(var e=0;e<80;e++){var aa=r()*6.283,r0=LR+0.4*S,r1=LR+(2+r()*3.5)*S;EPI.push({a:aa,r0:r0,r1:r1,w:0.8+r()*0.8})}
   KPS=[];var n=st.c.kpN;for(var q=0;q<n;q++){var yy=CY+LR*(0.1+0.75*Math.sqrt(r())),half=(yy-CY)/LR*LR*0.55;KPS.push({x:CX+(r()*2-1)*half,y:yy,s:st.c.kp==='mf'?3+r()*3:1+r()*1.2})}
   SAT=[];for(var s2=0;s2<6;s2++)SAT.push({a:r()*6.283,d:2.6+r()*0.8,s:0.25+r()*0.25})}
  function injW(a,rad){var c=st.c,inj=c.inj;if(!inj)return {conj:0.15,cil:0,sec:0,deep:0};var amt=inj.amt*(st.phen&&c.blanch?0.2:1),o={conj:0.15,cil:0,sec:0,deep:0};
   var periph=clamp((rad-LR)/(5*S),0,1);
   if(inj.type==='fornix')o.conj=0.15+amt*(0.3+0.7*periph);
   if(inj.type==='ciliary'){o.cil=amt;o.conj=0.15+0.25*amt}
   if(inj.type==='mixed'){o.cil=amt;o.conj=0.2+0.6*amt*(0.4+0.6*periph)}
   var da=Math.abs(Math.atan2(Math.sin(a-(inj.ang||0)),Math.cos(a-(inj.ang||0))));var inSec=clamp(1-da/0.75,0,1);
   if(inj.type==='sector')o.sec=amt*inSec;if(inj.type==='scleritis')o.deep=inj.amt*clamp(1-da/1.1,0,1);return o}
  function fissure(x){x.beginPath();x.moveTo(30,CY+6);x.bezierCurveTo(180,CY-150,420,CY-150,570,CY-4);x.bezierCurveTo(430,CY+152,170,CY+152,30,CY+6);x.closePath()}
  function pupilR(){var c=st.c;var p=c.pupil;if(st.dil&&!c.fixed)p=c.lens.pxf?5.5:(c.syn.length?5.2:7.5);return p*S/2}
  function pupilPath(x,pr){var c=st.c;x.beginPath();for(var a=0;a<=6.3;a+=0.05){var rr=pr;if(st.dil&&c.syn.length){c.syn.forEach(function(s){var d=Math.abs(Math.atan2(Math.sin(a-s),Math.cos(a-s)));if(d<0.35)rr=Math.min(rr,pr*(0.62+0.38*d/0.35))})}if(c.fixed)rr*=1+0.08*Math.cos(2*a);var px=CX+Math.cos(a)*rr,py=CY+Math.sin(a)*rr;a?x.lineTo(px,py):x.moveTo(px,py)}x.closePath()}
  function drawScene(x){var c=st.c,r=rng(3);
   x.fillStyle='#c48c6c';x.fillRect(0,0,W,H);
   x.save();fissure(x);x.clip();
   var sg=x.createRadialGradient(CX,CY,LR,CX,CY,330);sg.addColorStop(0,'#f6f2ea');sg.addColorStop(1,'#efd9cf');x.fillStyle=sg;x.fillRect(0,0,W,H);
   // ciliary flush, sector and deep injection washes
   if(c.inj){var t=c.inj.type,amt=c.inj.amt;
    if(t==='ciliary'||t==='mixed'){var cg=x.createRadialGradient(CX,CY,LR,CX,CY,LR+3.2*S);cg.addColorStop(0,'rgba(190,60,90,'+(0.55*amt)+')');cg.addColorStop(1,'rgba(190,60,90,0)');x.fillStyle=cg;x.fillRect(0,0,W,H)}
    if(t==='fornix'||t==='mixed'){var fg=x.createRadialGradient(CX,CY,LR+2*S,CX,CY,320);fg.addColorStop(0,'rgba(220,80,70,0)');fg.addColorStop(1,'rgba(220,80,70,'+(0.45*amt)+')');x.fillStyle=fg;x.fillRect(0,0,W,H)}
    if(t==='sector'){var am=amt*(st.phen&&c.blanch?0.2:1);x.fillStyle='rgba(230,110,90,'+(0.35*am)+')';x.beginPath();x.moveTo(CX,CY);x.arc(CX,CY,330,c.inj.ang-0.7,c.inj.ang+0.7);x.closePath();x.fill()}
    if(t==='scleritis'){var sg2=x.createRadialGradient(CX+Math.cos(c.inj.ang)*200,CY+Math.sin(c.inj.ang)*60,10,CX+Math.cos(c.inj.ang)*200,CY+Math.sin(c.inj.ang)*60,220);sg2.addColorStop(0,'rgba(120,50,110,'+(0.6*amt)+')');sg2.addColorStop(1,'rgba(120,50,110,0)');x.fillStyle=sg2;x.fillRect(0,0,W,H)}}
   // deep episcleral/scleral vessels
   EPI.forEach(function(v){var w=injW(v.a,v.r1);var al=0.12+0.6*w.cil+0.75*w.sec+0.8*w.deep;if(al<0.13)return;x.strokeStyle=w.deep>0.2?'rgba(110,30,80,'+al+')':'rgba(170,40,40,'+al+')';x.lineWidth=v.w*(1+w.sec*1.2+w.deep);x.beginPath();x.moveTo(CX+Math.cos(v.a)*v.r0,CY+Math.sin(v.a)*v.r0);x.lineTo(CX+Math.cos(v.a)*v.r1,CY+Math.sin(v.a)*v.r1);x.stroke()});
   // conjunctival vessels: tortuous, superficial
   VES.forEach(function(v){var p0=v.p[0];var rad=Math.hypot(p0.x-CX,p0.y-CY);var w=injW(v.a,rad);var al=Math.min(0.95,0.25+w.conj*0.9+w.sec*0.3);x.strokeStyle='rgba(200,40,40,'+al+')';x.lineWidth=v.w*(0.7+w.conj*1.4);x.beginPath();v.p.forEach(function(p,j){j?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y)});x.stroke()});
   if(c.sch){var a0=c.sch.ang,bx=CX+Math.cos(a0)*(LR+70),by=CY+Math.sin(a0)*(LR+20);x.fillStyle='rgba(196,22,24,.88)';x.beginPath();for(var k=0;k<=24;k++){var aa=k/24*6.283,rr=90*(0.85+0.25*Math.sin(aa*3+1)+0.1*Math.sin(aa*7));x.lineTo(bx+Math.cos(aa)*rr*1.1,by+Math.sin(aa)*rr*0.75)}x.closePath();x.fill();
    x.save();x.globalCompositeOperation='destination-over';x.restore()}
   // trantas dots
   c.les.forEach(function(l){if(l.type==='trantas'){x.fillStyle='rgba(255,255,240,.95)';[-2.45,-2.25,-2.05,-1.1,-0.9,-0.7].forEach(function(aa){x.beginPath();x.arc(CX+Math.cos(aa)*(LR+5),CY+Math.sin(aa)*(LR+5),3.4,0,6.283);x.fill()})}});
   // iris
   var ig=x.createRadialGradient(CX,CY,pupilR(),CX,CY,LR);ig.addColorStop(0,'#3a2212');ig.addColorStop(.35,c.iris);ig.addColorStop(1,'#4a2c18');x.fillStyle=ig;x.beginPath();x.arc(CX,CY,LR-2,0,6.283);x.fill();
   x.strokeStyle='rgba(25,12,5,.35)';x.lineWidth=1;var rr2=rng(5);for(var q=0;q<90;q++){var aa2=rr2()*6.283;x.beginPath();x.moveTo(CX+Math.cos(aa2)*pupilR()*1.05,CY+Math.sin(aa2)*pupilR()*1.05);x.lineTo(CX+Math.cos(aa2+0.05)*(LR-4),CY+Math.sin(aa2+0.05)*(LR-4));x.stroke()}
   x.strokeStyle='rgba(200,150,90,.35)';x.lineWidth=2;x.beginPath();x.arc(CX,CY,pupilR()+0.38*(LR-pupilR()),0,6.283);x.stroke();
   // pupil and lens
   var pr=pupilR();pupilPath(x,pr);x.fillStyle='#060606';x.fill();
   x.save();pupilPath(x,pr);x.clip();var Ln=c.lens;
   if(Ln.nuc){x.fillStyle='rgba('+(110+20*Ln.nuc)+','+(80+8*Ln.nuc)+',20,'+(0.12*Ln.nuc)+')';x.fillRect(0,0,W,H)}
   if(Ln.mature){x.fillStyle='rgba(235,232,220,.9)';x.fillRect(0,0,W,H)}
   if(Ln.pxf&&st.dil){x.fillStyle='rgba(215,215,205,.55)';x.beginPath();x.arc(CX,CY,1.6*S,0,6.283);x.fill();x.strokeStyle='rgba(215,215,205,.55)';x.lineWidth=0.9*S;x.beginPath();x.arc(CX,CY,2.6*S,0,6.283);x.stroke()}
   x.restore();
   if(c.koeppe){x.fillStyle='rgba(225,220,205,.9)';[0.3,1.4,2.6,3.9,5.1].forEach(function(a){x.beginPath();x.arc(CX+Math.cos(a)*pr,CY+Math.sin(a)*pr,3.2,0,6.283);x.fill()})}
   if(c.lens.pxf){x.fillStyle='rgba(230,230,220,.9)';for(var f=0;f<14;f++){var aa3=f*0.45;x.beginPath();x.arc(CX+Math.cos(aa3)*pr,CY+Math.sin(aa3)*pr,1.6,0,6.283);x.fill()}}
   // anterior chamber levels and KPs
   if(c.hyp){x.save();x.beginPath();x.arc(CX,CY,LR-3,0,6.283);x.clip();x.fillStyle='rgba(250,248,235,.95)';x.fillRect(0,CY+LR-3-c.hyp*S,W,H);x.restore()}
   if(c.hyph){x.save();x.beginPath();x.arc(CX,CY,LR-3,0,6.283);x.clip();x.fillStyle='rgba(150,10,10,.92)';x.fillRect(0,CY+LR-3-c.hyph*S,W,H);x.restore()}
   KPS.forEach(function(k){x.fillStyle=c.kp==='mf'?'rgba(245,235,200,.9)':'rgba(240,240,240,.75)';x.beginPath();x.arc(k.x,k.y,k.s,0,6.283);x.fill()});
   // cornea: lesions in white light
   c.les.forEach(function(l){var lx=CX+l.x*S,ly=CY+l.y*S,lr=l.r*S;
    if(l.type==='ulcer'){var ug=x.createRadialGradient(lx,ly,2,lx,ly,lr*1.8);ug.addColorStop(0,'rgba(250,250,240,.97)');ug.addColorStop(.45,'rgba(245,245,235,.9)');ug.addColorStop(.7,'rgba(220,225,225,.45)');ug.addColorStop(1,'rgba(220,225,225,0)');x.fillStyle=ug;x.beginPath();x.arc(lx,ly,lr*1.8,0,6.283);x.fill()}
    if(l.type==='fungal'){var fg2=x.createRadialGradient(lx,ly,2,lx,ly,lr);fg2.addColorStop(0,'rgba(215,215,200,.95)');fg2.addColorStop(1,'rgba(215,215,200,.25)');x.fillStyle=fg2;x.beginPath();x.arc(lx,ly,lr,0,6.283);x.fill();x.strokeStyle='rgba(215,215,200,.7)';x.lineWidth=1;for(var h=0;h<36;h++){var ha=h/36*6.283,hl=lr*(1+0.35+0.3*Math.sin(h*2.3));x.beginPath();x.moveTo(lx+Math.cos(ha)*lr*0.8,ly+Math.sin(ha)*lr*0.8);x.quadraticCurveTo(lx+Math.cos(ha+0.15)*hl*0.9,ly+Math.sin(ha+0.15)*hl*0.9,lx+Math.cos(ha+0.05)*hl,ly+Math.sin(ha+0.05)*hl);x.stroke()}
     SAT.forEach(function(s){x.fillStyle='rgba(215,215,200,.85)';x.beginPath();x.arc(lx+Math.cos(s.a)*s.d*S,ly+Math.sin(s.a)*s.d*S,s.s*S,0,6.283);x.fill()})}
    if(l.type==='dendrite'){x.strokeStyle='rgba(210,215,215,.35)';x.lineWidth=2;dendPath(x,lx,ly,lr);x.stroke()}
    if(l.type==='cone'&&c.vogt){x.strokeStyle='rgba(235,235,230,.3)';x.lineWidth=0.8;for(var v=-4;v<=4;v++){x.beginPath();x.moveTo(lx+v*4,ly-lr*0.5);x.lineTo(lx+v*4,ly+lr*0.5);x.stroke()}}
    if(l.type==='cone'&&c.flei){x.strokeStyle='rgba(140,100,50,.35)';x.lineWidth=2.5;x.beginPath();x.arc(lx,ly,lr,0.2,5.5);x.stroke()}});
   if(c.oedema){x.fillStyle='rgba(205,215,225,'+(0.22*c.oedema)+')';x.beginPath();x.arc(CX,CY,LR,0,6.283);x.fill();var rm=rng(9);x.fillStyle='rgba(255,255,255,.25)';for(var m=0;m<120;m++){var ma=rm()*6.283,md=Math.sqrt(rm())*LR*0.95;x.beginPath();x.arc(CX+Math.cos(ma)*md,CY+Math.sin(ma)*md,1,0,6.283);x.fill()}}
   x.strokeStyle='rgba(120,135,150,.55)';x.lineWidth=2;x.beginPath();x.arc(CX,CY,LR,0,6.283);x.stroke();
   x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(CX+34,CY-46,9,6,-0.4,0,6.283);x.fill();
   // discharge and tear meniscus
   if(c.discharge==='puru'){x.fillStyle='rgba(235,220,150,.9)';[[70,CY+30],[100,CY+80],[520,CY+70],[60,CY-10]].forEach(function(p){x.beginPath();x.ellipse(p[0],p[1],16,6,0.4,0,6.283);x.fill()})}
   if(c.discharge==='ropy'){x.strokeStyle='rgba(250,250,245,.9)';x.lineWidth=4;x.beginPath();x.moveTo(80,CY+60);x.bezierCurveTo(140,CY+120,220,CY+90,260,CY+128);x.stroke()}
   if(c.discharge==='watery'){x.strokeStyle='rgba(230,240,255,.6)';x.lineWidth=5;x.beginPath();x.moveTo(60,CY+40);x.bezierCurveTo(180,CY+150,420,CY+150,540,CY+60);x.stroke()}
   x.restore();
   // lid margins and lashes
   x.strokeStyle='#7a4a34';x.lineWidth=3;fissure(x);x.stroke();
   x.strokeStyle='rgba(30,18,10,.9)';x.lineWidth=1.6;var rl=rng(4);for(var u=0.05;u<0.97;u+=0.022){var mx=bez(30,180,420,570,u),my=bez(CY+6,CY-150,CY-150,CY-4,u)+2;var L2=14+rl()*10;x.beginPath();x.moveTo(mx,my-2);x.quadraticCurveTo(mx-3,my-L2*0.7,mx-6+rl()*4,my-L2);x.stroke()}
   for(var u2=0.08;u2<0.92;u2+=0.04){var mx2=bez(570,430,170,30,u2),my2=bez(CY-4,CY+152,CY+152,CY+6,u2)-2;x.beginPath();x.moveTo(mx2,my2+2);x.quadraticCurveTo(mx2-2,my2+8,mx2-4,my2+12);x.stroke()}}
  function bez(a,b,c2,d,t){var u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c2+t*t*t*d}
  function dendPath(x,lx,ly,lr){x.beginPath();x.moveTo(lx-lr,ly+lr*0.2);x.bezierCurveTo(lx-lr*0.5,ly-lr*0.3,lx,ly+lr*0.25,lx+lr*0.6,ly-lr*0.15);x.moveTo(lx-lr*0.1,ly+0.05*lr);x.quadraticCurveTo(lx+0.05*lr,ly+0.5*lr,lx+0.3*lr,ly+0.75*lr);x.moveTo(lx+lr*0.6,ly-lr*0.15);x.lineTo(lx+lr*0.95,ly-lr*0.55);x.moveTo(lx+lr*0.6,ly-lr*0.15);x.lineTo(lx+lr*1.0,ly+lr*0.1)}
  function dendBulbs(){var l=st.c.les.find(function(q){return q.type==='dendrite'});if(!l)return[];var lx=CX+l.x*S,ly=CY+l.y*S,lr=l.r*S;return [[lx-lr,ly+lr*0.2],[lx+0.3*lr,ly+0.75*lr],[lx+lr*0.95,ly-lr*0.55],[lx+lr,ly+lr*0.1]]}
  function cobalt(x){var c=st.c;x.fillStyle='rgba(8,14,70,.8)';x.fillRect(0,0,W,H);
   x.save();x.beginPath();x.arc(CX,CY,LR,0,6.283);x.clip();x.fillStyle='rgba(60,200,90,.08)';x.fillRect(0,0,W,H);
   x.shadowColor='rgba(120,255,120,.9)';x.shadowBlur=8;
   c.les.forEach(function(l){var lx=CX+l.x*S,ly=CY+l.y*S,lr=l.r*S;
    if(l.type==='abrasion'){x.fillStyle='rgba(110,255,110,.85)';x.beginPath();for(var k=0;k<=20;k++){var a=k/20*6.283,rr=lr*(0.9+0.15*Math.sin(a*3+0.5));x.lineTo(lx+Math.cos(a)*rr*1.2,ly+Math.sin(a)*rr*0.8)}x.closePath();x.fill()}
    if(l.type==='ulcer'){x.fillStyle='rgba(110,255,110,.8)';x.beginPath();x.arc(lx,ly,lr*0.9,0,6.283);x.fill()}
    if(l.type==='fungal'){x.fillStyle='rgba(110,255,110,.5)';x.beginPath();x.arc(lx,ly,lr*0.6,0,6.283);x.fill()}
    if(l.type==='dendrite'){x.strokeStyle='rgba(120,255,120,.95)';x.lineWidth=3;x.lineCap='round';dendPath(x,lx,ly,lr);x.stroke();x.fillStyle='rgba(120,255,120,.95)';dendBulbs().forEach(function(b){x.beginPath();x.arc(b[0],b[1],3.6,0,6.283);x.fill()})}
    if(l.type==='spk'){var r=rng(21);x.fillStyle='rgba(130,255,130,.85)';for(var k2=0;k2<90;k2++){var a2=r()*6.283,d=Math.sqrt(r())*lr*S/S;x.beginPath();x.arc(lx+Math.cos(a2)*d*1.6,ly+Math.sin(a2)*d*0.9,1.2,0,6.283);x.fill()}}});
   x.shadowBlur=0;
   c.les.forEach(function(l){if(l.type==='cone'&&c.flei){x.strokeStyle='rgba(20,10,5,.85)';x.lineWidth=3;x.beginPath();x.arc(CX+l.x*S,CY+l.y*S,l.r*S,0.2,5.5);x.stroke()}});
   x.restore();x.fillStyle='#d8e4ff';x.font='12px sans-serif';x.fillText('Cobalt blue filter, fluorescein 2% instilled',12,H-12)}
  function retro(x){var c=st.c;x.fillStyle='rgba(0,0,0,.9)';x.fillRect(0,0,W,H);var pr=pupilR();x.save();pupilPath(x,pr);x.clip();
   var Ln=c.lens;var rg=x.createRadialGradient(CX,CY,4,CX,CY,pr);if(Ln.mature){rg.addColorStop(0,'#1a0a05');rg.addColorStop(1,'#0a0402')}else{rg.addColorStop(0,'#f08a3c');rg.addColorStop(.8,'#c2461b');rg.addColorStop(1,'#7a2410')}x.fillStyle=rg;x.fillRect(0,0,W,H);
   if(Ln.nuc>=2){var ng=x.createRadialGradient(CX,CY,4,CX,CY,2.4*S);ng.addColorStop(0,'rgba(40,15,5,'+(0.12*Ln.nuc)+')');ng.addColorStop(1,'rgba(40,15,5,0)');x.fillStyle=ng;x.fillRect(0,0,W,H)}
   if(Ln.psc){var r=rng(13);x.fillStyle='rgba(25,10,4,.6)';for(var k=0;k<260;k++){var a=r()*6.283,d=Math.sqrt(r())*Ln.psc*0.55*S;x.beginPath();x.arc(CX+Math.cos(a)*d,CY+Math.sin(a)*d,1.6,0,6.283);x.fill()}}
   if(Ln.cort){x.fillStyle='rgba(25,10,4,.7)';for(var s=0;s<7;s++){var a2=s*0.9+0.3;x.beginPath();x.moveTo(CX+Math.cos(a2-0.12)*pr,CY+Math.sin(a2-0.12)*pr);x.lineTo(CX+Math.cos(a2)*pr*(0.9-0.15*Ln.cort),CY+Math.sin(a2)*pr*(0.9-0.15*Ln.cort));x.lineTo(CX+Math.cos(a2+0.12)*pr,CY+Math.sin(a2+0.12)*pr);x.fill()}}
   c.les.forEach(function(l){if(l.type==='cone'){x.strokeStyle='rgba(30,10,5,.6)';x.lineWidth=5;x.beginPath();x.arc(CX+l.x*S,CY+l.y*S,l.r*S*0.8,0,6.283);x.stroke()}
    if(l.type==='ulcer'||l.type==='fungal'){x.fillStyle='rgba(20,8,4,.9)';x.beginPath();x.arc(CX+l.x*S,CY+l.y*S,l.r*S,0,6.283);x.fill()}});
   if(c.oedema){x.fillStyle='rgba(60,40,30,'+(0.25*c.oedema)+')';x.fillRect(0,0,W,H)}
   x.restore();x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('Retroillumination off the fundus'+(st.dil?' (dilated)':' (undilated: dilate for a better view)'),12,H-12)}
  function beam(x){var c=st.c;x.fillStyle='rgba(0,0,0,.78)';x.fillRect(0,0,W,H);var bx=st.bx,pr=pupilR();
   x.save();fissure(x);x.clip();
   for(var y=CY-118;y<=CY+118;y+=2){var dy=y-CY,rho=Math.hypot(bx-CX,dy);
    if(rho>LR){x.fillStyle='rgba(255,250,235,.55)';x.fillRect(bx-4,y,8,2);continue}
    var rmm=rho/S,ct=c.ct,shift=0,white=0,haze=c.oedema*0.12;
    c.les.forEach(function(l){var d=Math.hypot(bx-(CX+l.x*S),y-(CY+l.y*S))/S;if(d<l.r){var f=1-d/l.r;
      if(l.type==='cone'){ct=c.ct-(c.ct-0.28)*f;shift=0.35*f}if(l.type==='ulcer'||l.type==='fungal'){ct+=0.35*f;white=Math.max(white,0.8*f)}if(l.type==='sei')white=Math.max(white,0.4*f)}});
    ct*=1+0.5*c.oedema*0.6;var tpx=Math.max(4,ct*S*1.25),xc=bx+shift*S;
    var acd=Math.max(0.15,c.acd*(1-Math.pow(rmm/5.75,2))+0.25),gap=acd*S*0.8,xi=xc-tpx-gap;
    x.fillStyle='rgba('+(225+30*white)+','+(235+20*white)+','+(240)+','+(0.8+0.15*white)+')';x.fillRect(xc-tpx,y,tpx,2);
    x.fillStyle='rgba(255,255,255,.95)';x.fillRect(xc-1,y,1.5,2);
    if(haze){x.fillStyle='rgba(200,210,220,'+haze+')';x.fillRect(xc-tpx-4,y,tpx+8,2)}
    // fluid levels in the beam
    var lvl=c.hyp?CY+LR-3-c.hyp*S:(c.hyph?CY+LR-3-c.hyph*S:9999);
    if(y>lvl){x.fillStyle=c.hyp?'rgba(250,248,230,.9)':'rgba(170,20,20,.95)';x.fillRect(xi,y,gap,2)}
    else if(c.flare){x.fillStyle='rgba(235,240,255,'+(0.06*c.flare)+')';x.fillRect(xi,y,gap,2)}
    var inP=Math.hypot(xi-CX,dy)<pr;
    if(inP){var Ln=c.lens,lw=4.0*S*0.55,nuc=Ln.nuc;x.fillStyle='rgba(235,240,245,.7)';x.fillRect(xi-1.5,y,1.5,2);
     x.fillStyle=Ln.mature?'rgba(240,238,228,.9)':'rgba(170,185,195,.18)';x.fillRect(xi-lw,y,lw,2);
     if(nuc&&!Ln.mature){x.fillStyle='rgba('+(150+18*nuc)+','+(120+5*nuc)+','+(40)+','+(0.18+0.14*nuc)+')';x.fillRect(xi-lw*0.78,y,lw*0.56,2)}
     if(Ln.psc&&Math.abs(dy)<Ln.psc*0.55*S){x.fillStyle='rgba(250,250,245,.85)';x.fillRect(xi-lw-3,y,5,2)}
     if(Ln.pxf&&st.dil&&Math.abs(dy)<1.6*S){x.fillStyle='rgba(240,240,232,.8)';x.fillRect(xi-1,y,4,2)}
     x.fillStyle='rgba(235,240,245,.6)';x.fillRect(xi-lw-1,y,1.2,2)}
    else{x.fillStyle='rgba(210,150,95,.9)';x.fillRect(xi-5,y,6,2)}
    KPS.forEach(function(k){if(Math.abs(k.y-y)<2&&Math.abs(k.x-bx)<10){x.fillStyle=c.kp==='mf'?'rgba(255,245,210,1)':'rgba(255,255,255,1)';x.beginPath();x.arc(xc-tpx-k.s*0.6,y,Math.max(1.4,k.s*0.7),0,6.283);x.fill()}});
    st._g=st._g||{};st._g[y]={xc:xc,tpx:tpx,gap:gap,xi:xi}}
   // cells, drifting with convection (up near the iris, down near the cornea)
   if(c.cells){var n=[0,8,25,60,120][Math.min(4,Math.round(c.cells))];for(var k=0;k<n;k++){var p=st.cells[k];var yy=CY+p.y*90;var row=st._g&&st._g[Math.round(yy/2)*2];if(!row)continue;if(Math.hypot(bx-CX,yy-CY)>LR-6)continue;var xx=row.xc-row.tpx-p.u*row.gap;x.fillStyle='rgba(255,255,255,.95)';x.fillRect(xx,yy,1.6,1.6)}}
   x.restore();x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('Slit beam (optic section), light from your right: cornea, then the dark anterior chamber, then iris or lens',12,H-12)}
  function evert(x){var c=st.c,r=rng(31+st.i);x.fillStyle='#0c0f14';x.fillRect(0,0,W,H);x.fillStyle='#c48c6c';x.beginPath();x.ellipse(CX,CY+40,280,200,0,0,6.283);x.fill();
   x.save();x.beginPath();x.moveTo(70,CY+60);x.bezierCurveTo(120,CY-120,480,CY-120,530,CY+60);x.closePath();x.clip();
   var tg=x.createLinearGradient(0,CY-100,0,CY+60);tg.addColorStop(0,'#d9786e');tg.addColorStop(1,'#e8a197');x.fillStyle=tg;x.fillRect(0,0,W,H);
   x.strokeStyle='rgba(170,40,40,.45)';x.lineWidth=1;for(var v=0;v<26;v++){var vx=90+v*17;x.beginPath();x.moveTo(vx,CY+60);x.bezierCurveTo(vx+6,CY,vx-6,CY-40,vx+4,CY-90);x.stroke()}
   if(c.tarsus==='papillae'){for(var k=0;k<380;k++){var px=90+r()*420,py=CY-90+r()*150;x.fillStyle='rgba(200,60,60,.55)';x.beginPath();x.arc(px,py,2.2,0,6.283);x.fill();x.fillStyle='rgba(150,20,30,.8)';x.fillRect(px-0.5,py-0.5,1,1)}}
   if(c.tarsus==='giant'){for(var gx=110;gx<500;gx+=30)for(var gy=CY-80;gy<CY+50;gy+=28){var ox=gx+(r()-0.5)*8,oy=gy+(r()-0.5)*8;x.fillStyle='rgba(225,160,150,.95)';x.strokeStyle='rgba(255,255,250,.8)';x.lineWidth=2;x.beginPath();for(var q=0;q<6;q++){var a=q/6*6.283+0.3;x.lineTo(ox+Math.cos(a)*14,oy+Math.sin(a)*12)}x.closePath();x.fill();x.stroke();x.fillStyle='rgba(170,50,50,.6)';x.beginPath();x.arc(ox,oy,2,0,6.283);x.fill()}
    x.strokeStyle='rgba(255,255,250,.9)';x.lineWidth=3;x.beginPath();x.moveTo(150,CY+30);x.bezierCurveTo(250,CY+60,330,CY-10,450,CY+40);x.stroke()}
   if(c.tarsus==='follicles'){for(var f=0;f<70;f++){var fx=95+r()*410,fy=CY-80+r()*140,fr=4+r()*4;var fg=x.createRadialGradient(fx-1,fy-1,1,fx,fy,fr);fg.addColorStop(0,'rgba(250,235,220,.95)');fg.addColorStop(1,'rgba(230,180,170,.4)');x.fillStyle=fg;x.beginPath();x.arc(fx,fy,fr,0,6.283);x.fill();x.strokeStyle='rgba(180,40,40,.5)';x.lineWidth=0.8;x.beginPath();x.arc(fx,fy,fr+1.5,0,6.283);x.stroke()}}
   x.restore();x.strokeStyle='#7a4a34';x.lineWidth=4;x.beginPath();x.moveTo(70,CY+60);x.bezierCurveTo(120,CY-120,480,CY-120,530,CY+60);x.stroke();
   x.strokeStyle='rgba(30,18,10,.9)';x.lineWidth=1.5;for(var lx=80;lx<520;lx+=8){x.beginPath();x.moveTo(lx,CY+62);x.lineTo(lx-2,CY+78);x.stroke()}
   x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('Upper lid everted: tarsal conjunctiva',12,H-12)}
  function frame(){var x=cv.x;x.clearRect(0,0,W,H);if(st.evert){evert(x);return}drawScene(x);if(st.mode==='beam')beam(x);if(st.mode==='cobalt')cobalt(x);if(st.mode==='retro')retro(x);
   if(st.phen&&st.c.inj){x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('10% phenylephrine applied 10 minutes ago',12,22)}}
  function btn(t,on,fn,cls){var b=el('button',{'class':'ss-b'+(cls?' '+cls:''),type:'button','aria-pressed':on?'true':'false'},t);b.onclick=fn;return b}
  function panel(){var c=st.c,cs=st.cs;pan.innerHTML='<div class="ss-case"><b>Case '+(st.i+1)+'.</b> '+cs.h+'</div>';
   var r1=el('div',{'class':'ss-row'});r1.appendChild(el('label',null,'Illumination'));
   [['diffuse','Diffuse'],['beam','Slit beam'],['cobalt','Cobalt blue + fluorescein'],['retro','Retroillumination']].forEach(function(m){r1.appendChild(btn(m[1],st.mode===m[0]&&!st.evert,function(){st.mode=m[0];st.evert=false;panel()}))});pan.appendChild(r1);
   var r2=el('div',{'class':'ss-row'});r2.appendChild(el('label',null,'Examine'));
   r2.appendChild(btn('Evert upper lid',st.evert,function(){st.evert=!st.evert;panel()}));
   r2.appendChild(btn('Dilate pupil',st.dil,function(){if(c.noDilate&&!st.dil){st.msg='Do not dilate: dilation can worsen angle closure.';panel();return}st.dil=!st.dil;st.msg='';panel()}));
   r2.appendChild(btn('Phenylephrine 10%',st.phen,function(){st.phen=!st.phen;panel()}));
   r2.appendChild(btn('Corneal sensation',false,function(){st.msg='Corneal sensation (cotton wisp): '+c.sens+'.';panel()}));
   r2.appendChild(btn('IOP',false,function(){st.msg='IOP (Goldmann applanation): '+c.iop+' mmHg.';panel()}));pan.appendChild(r2);
   if(st.msg)pan.appendChild(el('div',{'class':'ss-fb info'},st.msg));
   var s=cs.steps[st.si];pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:10px'},st.done?'Case complete':'Step '+(st.si+1)+' of '+cs.steps.length+': '+s.q));
   if(!st.done){var ob=el('div',{'class':'ss-opts'});pan.appendChild(ob);var fbx=el('div');pan.appendChild(fbx);var ord=[0,1,2,3].filter(function(k){return k!==s.a});ord.splice(1+((st.si*2+st.i)%3),0,s.a);
    ord.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){if(k===s.a){b.classList.add('ok');fbx.innerHTML='<div class="ss-fb ok"><b>Correct.</b> '+s.e+'</div>';var n=el('button',{'class':'ss-b pri',type:'button'},st.si+1<cs.steps.length?'Next step':'Finish');n.onclick=function(){if(st.si+1<cs.steps.length)st.si++;else st.done=true;panel()};fbx.appendChild(n);[].forEach.call(ob.children,function(x){x.disabled=true})}
      else{st.err++;b.classList.add('no');b.disabled=true;fbx.innerHTML='<div class="ss-fb no"><b>Not this.</b> '+((s.w&&s.w[k])||'Look again with each illumination, then choose again.')+'</div>'}};ob.appendChild(b)})}
   else{pan.appendChild(el('div',{'class':'ss-fb '+(st.err?'warn':'ok')},(st.err?st.err+' wrong choice'+(st.err>1?'s':'')+'. ':'No wrong choices. ')+'<b>Signs in this case:</b><ul style="margin:4px 0 0 18px">'+cs.find.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'));
    var rp=el('button',{'class':'ss-b pri',type:'button'},'Repeat this case');rp.onclick=function(){reset(st.i)};pan.appendChild(rp)}}
  var last=0;function loop(ts){var dt=last?Math.min(0.1,(ts-last)/1000):0;last=ts;st.t+=dt;
   st.cells.forEach(function(p){p.y+=(p.u<0.5?-1:1)*p.v*dt*0.25;if(p.y<-1)p.y+=2;if(p.y>1)p.y-=2});
   if(root.isConnected)frame();requestAnimationFrame(loop)}
  function move(e){var p=ptr(cv,e);st.bx=clamp(p.x,CX-LR-40,CX+LR+40);if(e.touches&&st.mode==='beam')e.preventDefault()}
  cv.c.addEventListener('mousemove',move);cv.c.addEventListener('touchmove',move,{passive:false});cv.c.addEventListener('touchstart',move,{passive:false});
  reset(0);requestAnimationFrame(loop)};

 /* ---------- Fundus examination with 90D and 20D lenses ---------- */
 M.funduscopy=function(root){css();
  var W=600,H=420,VX=300,VY=205,VR=188,WS=1200,FX=600,FY=600,DD=60,DX=FX+2.5*DD,DY=FY-6,ORA=575;
  function rng(seed){var s=seed||1;return function(){s=(s*9301+49297)%233280;return s/233280}}
  function F(o){var d={cdr:0.3,notch:false,discHaem:false,pale:0,swell:0,atten:1,vdil:1,tort:0,avnick:false,les:[],elev:[],hole:null,haze:null,foveal:true,needs20:false};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Diabetic with sudden floaters',f:F({les:[['ma',40],['dot',30],['blot',14],['he',30],['cws',5],['nvd'],['nve',FX-150,FY-200],['prh',FX-40,FY+150,60],['beading']]}),
   h:'Man, 50, type 2 diabetes for 12 years, poor control. Sudden shower of floaters in the right eye yesterday. Look at the disc and the arcades with the 90D, then sweep with the 20D.',
   steps:[{q:'What is the diagnosis?',o:['Proliferative diabetic retinopathy with new vessels at the disc and elsewhere, and a preretinal haemorrhage','Severe non-proliferative diabetic retinopathy','Central retinal vein occlusion','Hypertensive retinopathy'],a:0,e:'Fine new vessels on the disc (NVD) and along the arcade (NVE) with a boat-shaped preretinal haemorrhage, on a background of microaneurysms, blots, exudates and cotton-wool spots.',w:{1:'New vessels and a preretinal haemorrhage make it proliferative.',2:'CRVO gives haemorrhages in all four quadrants with dilated tortuous veins, without new vessels this early.',3:'Hypertensive retinopathy gives flame haemorrhages, cotton-wool spots and AV nicking without NVD.'}},
    {q:'How urgent is treatment?',o:['Urgent (days): high-risk PDR (NVD with haemorrhage) carries a high risk of severe visual loss','Routine, in 6 months','Only if vision drops below 6/60','No treatment; just control sugar'],a:0,e:'DRS high-risk characteristics: NVD ≥ 1/4–1/3 disc area, or any NVD or large NVE with vitreous or preretinal haemorrhage.'},
    {q:'Treatment?',o:['Panretinal photocoagulation, or intravitreal anti-VEGF (Protocol S) with close follow-up; vitrectomy for non-clearing vitreous haemorrhage or tractional detachment; optimise glucose, blood pressure and lipids','Focal macular laser only','Oral steroids','Observation'],a:0,e:'Anti-VEGF needs reliable follow-up; PRP is durable for patients who may not return.'}],
   find:['New vessels on the disc and along the superotemporal arcade.','Boat-shaped preretinal haemorrhage.','Microaneurysms, blot haemorrhages, hard exudates, cotton-wool spots.']},
  {t:'Diabetic with blurred reading vision',f:F({les:[['ma',30],['dot',14],['circinate',FX+40,FY-30,55],['he',8]],elev:[[FX,FY,70,1.2]],foveal:false}),
   h:'Woman, 58, type 2 diabetes. Reading vision blurred for 2 months, 6/18. Look at the macula with the 90D and the slit beam.',
   steps:[{q:'What is the diagnosis?',o:['Centre-involving diabetic macular oedema','Dry AMD','Central serous chorioretinopathy','Epiretinal membrane'],a:0,e:'Macular thickening (the slit beam is displaced over the macula) with a ring of hard exudates close to the fovea, in a diabetic.',w:{1:'There are no drusen; the exudates are diabetic.',2:'CSR is a smooth serous blister in a young patient without exudates.',3:'An ERM wrinkles the surface and drags vessels.'}},
    {q:'Which test confirms and measures it?',o:['OCT of the macula (central subfield thickness)','B-scan','Visual fields','Gonioscopy'],a:0,e:'OCT replaced clinical CSMO criteria for treatment decisions.'},
    {q:'First-line treatment for centre-involving DMO with reduced vision?',o:['Intravitreal anti-VEGF injections; focal laser for non-centre-involving leaking microaneurysms; steroid implants for non-responders or pseudophakic eyes','Panretinal photocoagulation','Observation only','Vitrectomy'],a:0,e:'Protocols I and T established anti-VEGF as first line.'}],
   find:['Thickened macula (beam displaced).','Circinate ring of hard exudates near the fovea.','Microaneurysms and dot haemorrhages.']},
  {t:'Elderly woman, slow loss of central vision',f:F({les:[['drusen',FX,FY,90,40],['ga',FX-10,FY+5,42]],foveal:false}),
   h:'Woman, 78. Gradual difficulty reading and recognising faces over several years. No sudden change. Look at the macula with the 90D.',
   steps:[{q:'What is the diagnosis?',o:['Dry (non-neovascular) AMD with geographic atrophy','Wet AMD','Macular hole','Diabetic maculopathy'],a:0,e:'Soft confluent drusen with a sharply outlined area of atrophy through which large choroidal vessels are seen.',w:{1:'There is no haemorrhage, exudate or grey-green membrane.',2:'A hole is a small round red defect with a cuff of fluid.',3:'No microaneurysms or exudates.'}},
    {q:'What reduces the risk of progression in intermediate AMD?',o:['AREDS2 supplements (vitamins C and E, zinc, copper, lutein and zeaxanthin), and stopping smoking','High-dose vitamin A','Laser to the drusen','Aspirin'],a:0,e:'Beta-carotene was replaced by lutein/zeaxanthin (lung cancer risk in smokers).'},
    {q:'What else do you give her?',o:['An Amsler grid with instructions to return urgently if new distortion appears (conversion to wet AMD); low-vision aids; complement inhibitors for geographic atrophy where licensed','Anti-VEGF every month','Nothing','Cataract surgery as the treatment'],a:0,e:'New distortion may mean neovascular AMD, which is treatable.'}],
   find:['Soft confluent drusen.','Geographic atrophy with visible choroidal vessels.']},
  {t:'Sudden distortion in one eye, age 74',f:F({les:[['drusen',FX,FY,80,22],['cnv',FX+8,FY+6,34]],elev:[[FX+8,FY+6,50,1.5]],foveal:false}),
   h:'Man, 74. Straight lines look bent in the right eye for 10 days; a grey patch in the centre. Vision 6/24. Use the 90D and the slit beam.',
   steps:[{q:'What is the diagnosis?',o:['Neovascular (wet) AMD','Dry AMD','Central serous chorioretinopathy','Branch retinal vein occlusion'],a:0,e:'A grey-green subretinal membrane with surrounding haemorrhage, exudate and elevation, on a background of drusen, with sudden distortion.',w:{1:'Haemorrhage and elevation mean neovascular disease.',2:'CSR occurs in younger patients without haemorrhage or drusen.',3:'BRVO haemorrhages follow a vessel sector from a crossing.'}},
    {q:'Which tests guide treatment?',o:['OCT (fluid), and OCT angiography or fluorescein angiography to confirm the neovascular membrane','Visual fields','Gonioscopy','ERG'],a:0,e:'OCT is used at every visit to guide re-treatment.'},
    {q:'Treatment?',o:['Urgent intravitreal anti-VEGF (within about 2 weeks), loading then treat-and-extend','AREDS supplements only','Laser photocoagulation to the fovea','Observation'],a:0,e:'Delay costs vision; aim to treat within 2 weeks of referral.'}],
   find:['Grey-green membrane under the macula with haemorrhage and exudate.','Drusen.','Elevation in the slit beam.']},
  {t:'Woke with blurred vision, hypertensive',f:F({les:[['flame',90,'all'],['dot',30],['cws',8],['he',6]],vdil:1.5,tort:1,swell:1,elev:[[FX,FY,60,0.8],[DX,DY,40,1]],foveal:false}),
   h:'Man, 66, hypertensive and diabetic. Woke with blurred vision in the right eye; 6/36. Look at all four quadrants.',
   steps:[{q:'What is the diagnosis?',o:['Central retinal vein occlusion','Proliferative diabetic retinopathy','Hypertensive retinopathy','Central retinal artery occlusion'],a:0,e:'Flame and dot haemorrhages in all four quadrants, dilated tortuous veins, disc swelling, cotton-wool spots and macular oedema: “blood and thunder”.',w:{1:'There are no new vessels; the haemorrhages are in all quadrants with dilated veins.',2:'Hypertensive retinopathy is bilateral, with AV nicking and fewer haemorrhages.',3:'CRAO gives a pale retina with a cherry-red spot.'}},
    {q:'Which investigations?',o:['Blood pressure, glucose/HbA1c, lipids, full blood count and ESR; IOP and gonioscopy of both eyes (glaucoma is a risk factor); thrombophilia only in the young','MRI brain','Carotid surgery','None'],a:0,e:'Treat the risk factors; examine the other eye.'},
    {q:'Management?',o:['Anti-VEGF for macular oedema; monthly review for iris or angle neovascularisation (the “90-day glaucoma”) and PRP if it appears','Immediate PRP in every eye','Aspirin alone','Oral steroids'],a:0,e:'Ischaemic CRVO carries a high risk of neovascular glaucoma.'}],
   find:['Haemorrhages in all four quadrants.','Dilated, tortuous veins.','Disc swelling; cotton-wool spots.']},
  {t:'Blurred lower half of vision for a week',f:F({les:[['brvo',FX+45,FY-55]],elev:[[FX+5,FY-35,55,0.8]]}),
   h:'Woman, 62, hypertensive. The lower half of her vision in the right eye has been blurred for a week. Look along the superotemporal arcade.',
   steps:[{q:'What is the diagnosis?',o:['Superotemporal branch retinal vein occlusion','Central retinal vein occlusion','Retinal detachment','Diabetic retinopathy'],a:0,e:'A wedge of flame haemorrhages and cotton-wool spots beyond an arteriovenous crossing on the superotemporal vein; the superior retina is affected, so the inferior field is lost.',w:{1:'The haemorrhages are confined to one sector.',2:'There is no grey elevated retina.',3:'The haemorrhages follow one vein from a crossing.'}},
    {q:'Where does a BRVO usually start?',o:['At an arteriovenous crossing, where a thickened artery compresses the vein in their shared sheath','At the disc','At the ora serrata','At the fovea'],a:0,e:'Hypertension and arteriosclerosis are the main risk factors.'},
    {q:'Management?',o:['Treat risk factors; anti-VEGF for macular oedema; sector laser if new vessels develop','PRP for all','Vitrectomy for all','Oral anticoagulation'],a:0,e:'BVOS: sector laser for neovascularisation; grid laser was the old treatment for oedema.'}],
   find:['Sector of flame haemorrhages beyond a crossing on the superotemporal vein.','Cotton-wool spots; macular oedema.']},
  {t:'Sudden painless total loss of vision',f:F({les:[['cherry']],atten:0.5,foveal:false}),
   h:'Man, 70, atrial fibrillation, smoker. Sudden painless loss of vision in the right eye 3 hours ago; counts fingers only. Look at the posterior pole.',
   steps:[{q:'What is the diagnosis?',o:['Central retinal artery occlusion','Central retinal vein occlusion','Retinal detachment','Vitreous haemorrhage'],a:0,e:'A pale, oedematous posterior pole with a cherry-red spot at the fovea and attenuated arteries (box-carring in places).',w:{1:'CRVO shows widespread haemorrhages.',2:'There is no grey elevated retina.',3:'The fundus is clearly seen.'}},
    {q:'What must happen now?',o:['Treat as a stroke: urgent referral to a stroke unit (thrombolysis may be considered in some centres within 4.5 hours); ESR/CRP for giant cell arteritis if over 50','Ocular massage and send home','Book a routine clinic','Prescribe eye drops'],a:0,e:'CRAO is a stroke of the eye: it shares the causes and the risk of a cerebral stroke soon after.'},
    {q:'Which tests find the source?',o:['Carotid Doppler, ECG and echocardiography, blood pressure, glucose and lipids','MRI orbits only','ERG','Gonioscopy'],a:0,e:'Embolic sources: carotid plaque, atrial fibrillation, valvular disease.'}],
   find:['Pale, swollen retina at the posterior pole.','Cherry-red spot at the fovea.','Thin arteries.']},
  {t:'Central blur and a missing letter in words',f:F({hole:[FX,FY,11],les:[['mh',FX,FY]],foveal:false}),
   h:'Woman, 68. Gradual central blur in the right eye over 3 months; letters drop out of words. Vision 6/36. Use the 90D slit beam over the fovea (Watzke–Allen test).',
   steps:[{q:'What is the diagnosis?',o:['Full-thickness macular hole','Dry AMD','Central serous chorioretinopathy','Lamellar hole only'],a:0,e:'A round, punched-out red defect at the fovea with a grey cuff of fluid and yellow deposits at its base; the patient sees a break in the slit beam (positive Watzke–Allen sign).',w:{1:'There are no drusen or atrophy.',2:'There is no serous blister.',3:'In a lamellar hole the beam is thinned, not broken.'}},
    {q:'Which test stages it?',o:['OCT (size, vitreomacular traction, stage)','Fluorescein angiography','Visual fields','ERG'],a:0,e:'OCT shows the full-thickness defect and measures the minimum diameter.'},
    {q:'Treatment?',o:['Vitrectomy with internal limiting membrane peel and gas tamponade, with posturing as advised','Anti-VEGF injections','Laser','Observation is the only option'],a:0,e:'Closure rates are over 90% for small and medium holes.'}],
   find:['Round red defect at the fovea with a grey cuff.','Watzke–Allen: the patient sees a break in the beam.']},
  {t:'Young man, dim central patch, stressful job',f:F({les:[['csr',FX+10,FY+5,70]],elev:[[FX+10,FY+5,70,1.4]],foveal:false}),
   h:'Man, 36, works night shifts; used a steroid skin cream for a month. Central dim, distorted patch in the right eye for 2 weeks; objects look smaller. Vision 6/12, improves with a plus lens.',
   steps:[{q:'What is the diagnosis?',o:['Central serous chorioretinopathy','Wet AMD','Macular hole','Diabetic macular oedema'],a:0,e:'A smooth, round serous detachment at the macula (the slit beam bows over it) in a young man with stress and steroid use; micropsia and a hyperopic shift.',w:{1:'He is young, with no drusen or haemorrhage.',2:'The beam is bowed, not broken.',3:'He is not diabetic and there are no exudates.'}},
    {q:'What is the most important first step?',o:['Stop all steroids (including skin creams, inhalers and nasal sprays) where possible','Start oral steroids','Laser at once','Anti-VEGF'],a:0,e:'Steroids of any route are the strongest modifiable risk factor.'},
    {q:'Management?',o:['Observe for about 3 months (most resolve); for persistent or recurrent disease, half-dose photodynamic therapy or micropulse laser; OCT to monitor','Vitrectomy','Panretinal laser','Oral eplerenone as proven first-line'],a:0,e:'The VICI trial found eplerenone ineffective.'}],
   find:['Round serous detachment at the macula.','Slit beam bowed over it.']},
  {t:'Flashes, floaters, then a shadow rising from below',needs20:true,f:F({les:[['rd',FX-60,FY-420,1],['horseshoe',FX-170,FY-470,0]],elev:[[FX-90,FY-380,260,2]],needs20:true}),
   h:'Man, 55, myope. Flashes and floaters for 4 days, now a dark shadow rising from below in the right eye. Central vision still good. The posterior pole looks normal with the 90D: use the 20D and scleral depression.',
   steps:[{q:'What is the diagnosis?',o:['Macula-on rhegmatogenous retinal detachment from a superotemporal horseshoe tear','Posterior vitreous detachment only','Vitreous haemorrhage','Choroidal melanoma'],a:0,e:'Grey, corrugated, elevated retina in the superior periphery with a horseshoe tear; the macula is still attached. The shadow rises from below because the superior retina is detached (the field is inverted).',w:{1:'The retina is detached and there is a tear.',2:'The view is clear.',3:'The elevation is a thin mobile retina, not a solid pigmented mass.'}},
    {q:'Why did you need the 20D?',o:['The 90D shows the posterior pole well, but the periphery (and the tear) needs the wide field of the indirect ophthalmoscope with scleral depression','The 90D cannot see the disc','The 20D magnifies more','It does not matter'],a:0,e:'Always examine the whole periphery in a patient with flashes and floaters.'},
    {q:'How urgent?',o:['Same-day referral: surgery within about 24 hours to save the macula (pneumatic, buckle or vitrectomy)','Routine, in 6 weeks','Laser the tear and observe','Bed rest only'],a:0,e:'Superior macula-on detachments can progress quickly.'}],
   find:['Grey, corrugated, elevated retina superotemporally (20D).','Horseshoe tear at the posterior edge of lattice.','Macula attached.']},
  {t:'Headaches and transient blurring when standing',f:F({swell:2.2,les:[['papill']],elev:[[DX,DY,55,2.2]],vdil:1.3}),
   h:'Woman, 26, gained 12 kg this year. Daily headaches worse in the morning; vision greys out for seconds when she stands up; pulsing noise in the ears. Vision 6/6. Look at the disc with the 90D.',
   steps:[{q:'What is the main finding?',o:['Papilloedema (bilateral disc swelling from raised intracranial pressure)','Optic neuritis','Glaucomatous cupping','Normal disc'],a:0,e:'A swollen, elevated disc with blurred margins, obscured vessels at the margin, peripapillary flame haemorrhages and engorged veins, with normal vision and transient obscurations.',w:{1:'Optic neuritis causes painful loss of vision and colour, usually with a normal-looking disc.',2:'The disc is swollen, not cupped.',3:'The margins are blurred and vessels obscured.'}},
    {q:'What next?',o:['Urgent MRI brain with MR venography (exclude a mass or venous sinus thrombosis), then lumbar puncture with opening pressure; check blood pressure and fields','Reassure; recheck in a year','Glasses','Oral steroids alone'],a:0,e:'Idiopathic intracranial hypertension is a diagnosis of exclusion.'},
    {q:'If it is idiopathic intracranial hypertension?',o:['Weight loss and acetazolamide, with close monitoring of visual fields and the discs; surgery (optic nerve sheath fenestration, CSF shunt or venous sinus stenting) if vision is threatened','No treatment','Ptosis surgery','Antibiotics'],a:0,e:'Field loss can be silent: monitor perimetry.'}],
   find:['Swollen, elevated disc with blurred margins.','Peripapillary flame haemorrhages; engorged veins.']},
  {t:'Routine check, father had glaucoma',f:F({cdr:0.82,notch:true,discHaem:true}),
   h:'Man, 60. Routine eye check; his father went blind from glaucoma. No symptoms. IOP 24 mmHg in the right eye. Look at the disc with the 90D.',
   steps:[{q:'What is the finding?',o:['Glaucomatous optic neuropathy: large vertical cup (0.8), inferior notch and a disc haemorrhage','Normal physiological cup','Papilloedema','Optic atrophy from a compressive lesion'],a:0,e:'Vertical cup enlargement with focal inferior rim loss (ISNT rule broken), a splinter haemorrhage at the disc margin and vessels bayoneting over the rim.',w:{1:'A physiological cup is round with an intact, ISNT-respecting rim.',2:'The disc is not swollen.',3:'Compressive atrophy shows pallor exceeding the cupping.'}},
    {q:'Which tests complete the assessment?',o:['Gonioscopy, central corneal thickness, visual fields (24-2, and 10-2 if central), OCT of the nerve fibre layer and ganglion cells, and disc photographs','MRI brain only','ERG','B-scan'],a:0,e:'Gonioscopy decides open versus closed angle.'},
    {q:'Treatment?',o:['Lower the pressure (target about 25 to 30% below baseline): prostaglandin analogue drops or selective laser trabeculoplasty first line (LiGHT); surgery if progression continues','Observation only','Oral steroids','Pilocarpine as first choice in all'],a:0,e:'A disc haemorrhage is a marker of progression risk.'}],
   find:['Vertical cup-to-disc ratio about 0.8.','Inferior rim notch.','Splinter haemorrhage at the disc margin.']},
  {t:'Severe headache and very high blood pressure',f:F({swell:1.5,atten:0.65,avnick:true,les:[['flame',30,'post'],['cws',10],['star']],elev:[[DX,DY,45,1.4]]}),
   h:'Man, 42. Severe headache and blurred vision in both eyes; BP 230/140 mmHg. Look at the disc, vessels and macula.',
   steps:[{q:'What is the diagnosis?',o:['Hypertensive retinopathy with disc swelling (malignant hypertension)','Central retinal vein occlusion','Papilloedema from a brain tumour only','Diabetic retinopathy'],a:0,e:'Narrowed arteries with AV nicking, flame haemorrhages, cotton-wool spots, a macular star of exudates and disc swelling, with a BP of 230/140.',w:{1:'The findings are bilateral with a macular star and narrowed arteries.',2:'The blood pressure explains the disc swelling; still image the brain if it does not settle.',3:'No microaneurysms or new vessels.'}},
    {q:'What does it mean for the patient?',o:['A hypertensive emergency: urgent medical admission with controlled BP lowering and assessment of kidneys, heart and brain','Routine GP review in a month','Eye drops','Nothing urgent'],a:0,e:'Lower the pressure gradually; a rapid fall can cause optic nerve and brain ischaemia.'},
    {q:'Expected course of the retinopathy?',o:['It resolves over weeks to months once the BP is controlled; exudates clear slowly; vision depends on macular and optic nerve damage','It never improves','Laser treatment is needed','Vitrectomy is needed'],a:0,e:'Choroidal infarcts (Elschnig spots) may leave pigment.'}],
   find:['Narrow arteries with AV nicking.','Flame haemorrhages and cotton-wool spots.','Macular star; disc swelling.']},
  {t:'Night blindness since childhood',needs20:true,f:F({pale:0.8,atten:0.45,les:[['spicules']],needs20:true}),
   h:'Man, 30. Poor night vision since childhood; bumps into things at dusk. His maternal uncle had the same. Look at the disc with the 90D and the mid-periphery with the 20D.',
   steps:[{q:'What is the diagnosis?',o:['Retinitis pigmentosa','Glaucoma','Choroideremia only','Vitamin A deficiency'],a:0,e:'Bone-spicule pigmentation in the mid-periphery, attenuated arterioles and waxy disc pallor, with night blindness and a family history.',w:{1:'The disc is pale and waxy, not cupped.',2:'Choroideremia shows scalloped chorioretinal atrophy with bare sclera, in males.',3:'Vitamin A deficiency gives night blindness with conjunctival xerosis, not bone spicules.'}},
    {q:'Which test confirms retinal dysfunction?',o:['Full-field ERG (reduced, rod more than cone); genetic testing','Gonioscopy','B-scan','Fluorescein angiography only'],a:0,e:'Genetic diagnosis matters: voretigene treats RPE65 disease.'},
    {q:'What else should be treated or checked?',o:['Cystoid macular oedema (carbonic anhydrase inhibitors) and posterior subcapsular cataract; low-vision support and genetic counselling','Nothing can help','Laser to the spicules','Oral steroids'],a:0,e:'CMO and cataract are treatable causes of central vision loss in RP.'}],
   find:['Bone-spicule pigment in the mid-periphery (20D).','Attenuated arterioles.','Waxy disc pallor.']},
  {t:'Floaters and blur after eating undercooked meat',f:F({les:[['toxo',FX-110,FY-40]],haze:{col:'rgba(220,225,230,',a:0.35},foveal:true}),
   h:'Woman, 22. Floaters and blurred vision in the right eye for a week; mild redness. Look through the haze with the 90D.',
   steps:[{q:'What is the diagnosis?',o:['Ocular toxoplasmosis (reactivated retinochoroiditis)','CMV retinitis','Choroidal melanoma','Diabetic retinopathy'],a:0,e:'A white, fluffy focus of retinochoroiditis next to an old pigmented scar, seen through a dense vitritis: “headlight in the fog”.',w:{1:'CMV retinitis occurs with immunosuppression, with haemorrhagic necrosis along vessels and little vitritis.',2:'Melanoma is a pigmented elevated mass without vitritis.',3:'No diabetic findings.'}},
    {q:'When is treatment needed?',o:['Lesions threatening the macula or optic disc, large lesions, severe vitritis, or immunocompromised patients','Every lesion, always, for life','Never','Only if both eyes are affected'],a:0,e:'Small peripheral lesions in healthy patients may be observed.'},
    {q:'Treatment when indicated?',o:['Antimicrobials (trimethoprim–sulfamethoxazole, or pyrimethamine with sulfadiazine and folinic acid), adding oral steroids after 24 to 48 hours; never steroids alone or periocular depot steroid','Oral steroids alone','Topical antibiotics','Anti-VEGF'],a:0,e:'Steroids without antimicrobials can cause fulminant necrosis.'}],
   find:['White fluffy retinitis next to a pigmented scar.','Vitreous haze (headlight in the fog).']},
  {t:'Shadow in the vision, a dark lesion on a check-up',f:F({les:[['mel',FX+70,FY+170]],elev:[[FX+70,FY+170,90,3]]}),
   h:'Woman, 59. Seeing a shadow in the upper vision of the right eye for 2 months. Search the whole fundus with the 90D and 20D.',
   steps:[{q:'What is the most likely diagnosis?',o:['Choroidal melanoma','Choroidal naevus only','Retinal detachment','Vitreous haemorrhage'],a:0,e:'An elevated grey-brown dome-shaped choroidal mass with orange pigment and surrounding subretinal fluid; symptoms and fluid suggest melanoma (TFSOM: thickness, fluid, symptoms, orange pigment, margin near disc).',w:{1:'A naevus is flat (under 2 mm), without fluid or orange pigment.',2:'The elevation is a solid pigmented mass with secondary fluid.',3:'The view is clear.'}},
    {q:'Key investigation?',o:['B-scan ultrasound: thickness, low-to-medium internal reflectivity, choroidal excavation, a mushroom shape if Bruch’s membrane is broken; then ocular oncology referral','Visual fields only','Gonioscopy','ERG'],a:0,e:'Also photograph and OCT the lesion.'},
    {q:'Management?',o:['Ocular oncology: plaque brachytherapy (or proton beam) for most, enucleation for large tumours; systemic staging (especially the liver) and long-term surveillance','Observation for 5 years','Laser only','Anti-VEGF'],a:0,e:'Metastasis is mainly to the liver.'}],
   find:['Elevated grey-brown dome (slit beam strongly displaced).','Orange pigment on its surface; subretinal fluid around it.']},
  {t:'HIV patient with floaters and a field defect',f:F({les:[['cmv',FX-40,FY-130]]}),
   h:'Man, 38, HIV with a CD4 count of 30, not on treatment. Floaters and a patchy field loss in the right eye for 2 weeks. Little redness. Look along the superior arcade.',
   steps:[{q:'What is the diagnosis?',o:['Cytomegalovirus retinitis','Ocular toxoplasmosis','Acute retinal necrosis from herpes zoster','Diabetic retinopathy'],a:0,e:'Full-thickness white granular necrosis with haemorrhages along the vascular arcade (“pizza pie”), with little vitritis, in a patient with CD4 below 50.',w:{1:'Toxoplasmosis has dense vitritis and a pigmented scar.',2:'ARN is peripheral, circumferential, with marked vitritis, in otherwise healthy patients.',3:'No diabetic features.'}},
    {q:'Treatment?',o:['Systemic valganciclovir or ganciclovir (with intravitreal ganciclovir for sight-threatening lesions) and starting antiretroviral therapy with the HIV team','Oral steroids','Topical antibiotics','Observation'],a:0,e:'Watch for immune recovery uveitis once CD4 rises.'},
    {q:'What complication must you watch for?',o:['Rhegmatogenous retinal detachment through atrophic necrotic retina','Angle closure','Keratoconus','Cataract only'],a:0,e:'Examine the periphery regularly.'}],
   find:['White granular retinal necrosis with haemorrhages along the arcade.','Little vitritis.']},
  {t:'Healthy volunteer: learn the normal fundus',f:F({}),
   h:'Woman, 25, normal eyes, for practice. Find the disc, the macula and the four arcades with the 90D, then look at the periphery with the 20D. Notice that the image in the lens is upside down and reversed.',
   steps:[{q:'In the 90D and 20D lens, the image is:',o:['Inverted and laterally reversed (a real image formed by a condensing lens)','Upright, like a direct ophthalmoscope','Upright but reversed left to right only','Inverted only for the 20D'],a:0,e:'Both lenses form an inverted, reversed image: a lesion seen at the top of the lens is in the inferior retina. Use the mini-map or the upright aid while you learn.',w:{1:'The direct ophthalmoscope gives an upright image.',2:'It is reversed in both directions.',3:'Both condensing lenses invert the image.'}},
    {q:'What does each lens do best?',o:['90D (slit lamp): magnified stereoscopic view of the posterior pole with a slit beam; 20D (indirect): wide field to the periphery, with scleral depression','90D for the periphery, 20D for the macula','They are the same','20D for anterior chamber angles'],a:0,e:'The 90D sees to the mid-periphery; the 20D with depression reaches the ora serrata.'},
    {q:'What is the normal disc-to-fovea distance and cup?',o:['About 2.5 disc diameters temporal to the disc; a cup-to-disc ratio of about 0.3 with a healthy rim following the ISNT rule','1 disc diameter; CDR 0.8','5 disc diameters; no cup','Nasal to the disc'],a:0,e:'The fovea is slightly below the level of the disc.'}],
   find:['Pink disc with a small central cup.','Arcades curving around the macula; foveal reflex.']}];
  // ---------- world (fundus map, upright, right eye) ----------
  var world=document.createElement('canvas');world.width=WS;world.height=WS;var V=[];
  function vessels(f){var r=rng(17);V=[];
   function grow(pts,type,w0,w1,depth){V.push({p:pts,t:type,w0:w0,w1:w1});if(depth>1)return;
    for(var i=4;i<pts.length-3;i+=4+Math.floor(r()*4)){var p=pts[i],q=pts[i+1];var dir=Math.atan2(q.y-p.y,q.x-p.x);var away=Math.atan2(p.y-FY,p.x-FX);var side=Math.sin(away-dir)>0?1:-1;if(r()<0.5)side=-side;
     var a=dir+side*(0.5+r()*0.6),len=8+Math.floor(r()*14),cur={x:p.x,y:p.y},bp=[cur];for(var k=0;k<len;k++){a+=(r()-0.5)*0.35;var awy=Math.atan2(cur.y-FY,cur.x-FX);a=a*0.85+awy*0.15;cur={x:cur.x+Math.cos(a)*14,y:cur.y+Math.sin(a)*14};if(Math.hypot(cur.x-FX,cur.y-FY)<0.55*DD||Math.hypot(cur.x-FX,cur.y-FY)>ORA-20)break;bp.push(cur)}
     if(bp.length>3){var wi=w0+(w1-w0)*i/pts.length;grow(bp,type,wi*0.65,0.9,depth+1)}}}
   function arc(sign,type,dr,dth){var pts=[{x:DX,y:DY+sign*4}];for(var t=0;t<=1.0001;t+=0.025){var th=sign*(0.22+dth+2.35*t),rr=2.25*DD+dr+4.3*DD*Math.pow(t,1.5);var wob=f.tort*Math.sin(t*60)*4;pts.push({x:FX+Math.cos(th)*(rr+wob),y:FY+Math.sin(th)*(rr+wob)})}return pts}
   function radial(ang,len,type){var pts=[{x:DX,y:DY}],a=ang,cur={x:DX,y:DY};for(var k=0;k<len;k++){a+=(r()-0.5)*0.18;cur={x:cur.x+Math.cos(a)*14+f.tort*Math.sin(k)*2,y:cur.y+Math.sin(a)*14};pts.push(cur)}return pts}
   [-1,1].forEach(function(s){grow(arc(s,'a',0,0),'a',5.2,1.2,0);grow(arc(s,'v',10,0.06),'v',7,1.6,0);grow(radial(s*0.75,26,'a'),'a',4,1,0);grow(radial(s*0.85,25,'v'),'v',5.5,1.4,0);grow(radial(s*0.15,18,'a'),'a',3,1,1);grow(radial(s*0.22,17,'v'),'v',4,1.2,1)});
   // small macular twigs
   for(var m=0;m<10;m++){var a0=m/10*6.283,cur={x:FX+Math.cos(a0)*2.2*DD,y:FY+Math.sin(a0)*2.2*DD},bp=[cur];for(var k=0;k<6;k++){cur={x:cur.x-Math.cos(a0)*14+(r()-0.5)*6,y:cur.y-Math.sin(a0)*14+(r()-0.5)*6};if(Math.hypot(cur.x-FX,cur.y-FY)<0.6*DD)break;bp.push(cur)}V.push({p:bp,t:m%2?'a':'v',w0:1.4,w1:0.7})}}
  function drawVessels(x,f){V.forEach(function(v){var n=v.p.length;for(var i=1;i<n;i++){var u=i/n,w=v.w0+(v.w1-v.w0)*u;if(v.t==='a')w*=f.atten;else w*=f.vdil;
     x.strokeStyle=v.t==='a'?'#c7341f':'#7c1209';x.lineWidth=Math.max(0.6,w);x.lineCap='round';x.beginPath();x.moveTo(v.p[i-1].x,v.p[i-1].y);x.lineTo(v.p[i].x,v.p[i].y);x.stroke()}
    if(v.t==='a'&&v.w0>2.5){x.strokeStyle='rgba(255,220,190,.45)';x.lineWidth=Math.max(0.5,v.w0*0.25*f.atten);x.beginPath();v.p.forEach(function(p,i){i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y)});x.stroke()}})}
  function buildWorld(f){vessels(f);var x=world.getContext('2d'),r=rng(23);x.clearRect(0,0,WS,WS);
   x.save();x.beginPath();x.arc(FX,FY,ORA,0,6.283);x.clip();
   var bg=x.createRadialGradient(FX,FY,10,FX,FY,ORA);bg.addColorStop(0,'#9c2d12');bg.addColorStop(0.12,'#c2471c');bg.addColorStop(0.5,'#d0602a');bg.addColorStop(0.92,'#b9532a');bg.addColorStop(1,'#7c3a24');x.fillStyle=bg;x.fillRect(0,0,WS,WS);
   for(var k=0;k<900;k++){var a=r()*6.283,d=Math.sqrt(r())*ORA,px=FX+Math.cos(a)*d,py=FY+Math.sin(a)*d;x.fillStyle='rgba('+(150+r()*40|0)+',50,20,.12)';x.beginPath();x.ellipse(px,py,10+r()*16,4+r()*6,r()*3,0,6.283);x.fill()}
   var mg=x.createRadialGradient(FX,FY,2,FX,FY,1.6*DD);mg.addColorStop(0,'rgba(80,20,8,.55)');mg.addColorStop(1,'rgba(80,20,8,0)');x.fillStyle=mg;x.beginPath();x.arc(FX,FY,1.6*DD,0,6.283);x.fill();
   x.fillStyle='rgba(130,80,60,.35)';x.beginPath();x.arc(FX,FY,ORA,0,6.283);x.arc(FX,FY,ORA-28,6.283,0,true);x.fill();
   paint(x,f,'under');drawVessels(x,f);disc(x,f);paint(x,f,'over');
   if(f.foveal){x.fillStyle='rgba(255,250,230,.9)';x.beginPath();x.arc(FX,FY,2.2,0,6.283);x.fill();x.strokeStyle='rgba(255,240,220,.25)';x.lineWidth=1.5;x.beginPath();x.ellipse(FX,FY,0.75*DD,0.6*DD,0,0,6.283);x.stroke()}
   x.restore()}
  function disc(x,f){var rx=27,ry=31;if(f.swell){var sw=x.createRadialGradient(DX,DY,ry*0.6,DX,DY,ry*(1.7+0.25*f.swell));sw.addColorStop(0,'rgba(240,190,160,.9)');sw.addColorStop(1,'rgba(230,150,120,0)');x.fillStyle=sw;x.beginPath();x.arc(DX,DY,ry*(1.7+0.25*f.swell),0,6.283);x.fill()}
   var dg=x.createRadialGradient(DX-3,DY,4,DX,DY,ry);var pal=f.pale;dg.addColorStop(0,pal?'#f4ead2':'#f2c39c');dg.addColorStop(0.7,pal?'#efdcc0':'#eaa97e');dg.addColorStop(1,pal?'#e6cfae':'#de936a');x.fillStyle=dg;x.beginPath();x.ellipse(DX,DY,rx,ry,0,0,6.283);x.fill();
   x.fillStyle='rgba(255,250,235,.95)';var cy=f.cdr*ry,cx=f.cdr*rx*(f.cdr>0.6?0.85:1);x.beginPath();x.ellipse(DX-2,DY+(f.notch?cy*0.12:0),cx,cy*(f.notch?1.12:1),0,0,6.283);x.fill();
   if(f.notch){x.beginPath();x.ellipse(DX-4,DY+ry*0.72,5,6,0,0,6.283);x.fill()}
   if(!f.swell){x.strokeStyle='rgba(120,60,40,.45)';x.lineWidth=1.5;x.beginPath();x.ellipse(DX,DY,rx,ry,0,0,6.283);x.stroke()}
   if(f.discHaem){x.strokeStyle='#8a0f05';x.lineWidth=3;x.beginPath();x.moveTo(DX-6,DY+ry-2);x.lineTo(DX-11,DY+ry+12);x.stroke()}
   if(f.swell){x.fillStyle='rgba(240,200,175,.45)';x.beginPath();x.ellipse(DX,DY,rx*1.25,ry*1.25,0,0,6.283);x.fill()}}
  function flameAt(x,px,py,len){var a=Math.atan2(py-DY,px-DX);x.save();x.translate(px,py);x.rotate(a);var gr=x.createLinearGradient(-len/2,0,len/2,0);gr.addColorStop(0,'rgba(140,10,5,0)');gr.addColorStop(0.3,'rgba(140,10,5,.9)');gr.addColorStop(0.7,'rgba(140,10,5,.9)');gr.addColorStop(1,'rgba(140,10,5,0)');x.fillStyle=gr;x.beginPath();x.ellipse(0,0,len/2,len/7,0,0,6.283);x.fill();x.restore()}
  function cwsAt(x,px,py,s){var g=x.createRadialGradient(px,py,1,px,py,s);g.addColorStop(0,'rgba(250,248,240,.95)');g.addColorStop(1,'rgba(250,248,240,0)');x.fillStyle=g;x.beginPath();for(var k=0;k<=10;k++){var a=k/10*6.283,rr=s*(0.8+0.35*Math.sin(k*2.7));x.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr*0.8)}x.fill()}
  function postPt(r,minR,maxR){var a=r()*6.283,d=minR+r()*(maxR-minR);return {x:FX+Math.cos(a)*d+60,y:FY+Math.sin(a)*d*0.85}}
  function paint(x,f,layer){var r=rng(41);f.les.forEach(function(L){var k=L[0];
   if(layer==='under'){
    if(k==='drusen'){for(var i=0;i<L[4];i++){var a=r()*6.283,d=Math.sqrt(r())*L[3];var px=L[1]+Math.cos(a)*d,py=L[2]+Math.sin(a)*d;var s=3+r()*6;var g=x.createRadialGradient(px,py,0,px,py,s);g.addColorStop(0,'rgba(245,215,120,.95)');g.addColorStop(1,'rgba(245,215,120,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,s,0,6.283);x.fill()}}
    if(k==='ga'){var gap=function(){x.beginPath();for(var j=0;j<=40;j++){var a2=j/40*6.283,rr=L[3]*(0.9+0.12*Math.sin(j*0.9)+0.07*Math.sin(j*2.3));x.lineTo(L[1]+Math.cos(a2)*rr*1.1,L[2]+Math.sin(a2)*rr*0.9)}x.closePath()};x.save();x.shadowColor='rgba(235,165,120,.8)';x.shadowBlur=6;gap();x.fillStyle='rgba(232,160,118,.9)';x.fill();x.restore();x.save();gap();x.clip();x.strokeStyle='rgba(190,85,50,.22)';x.lineWidth=10;for(var v=0;v<3;v++){x.beginPath();x.moveTo(L[1]-60,L[2]-26+v*18);x.bezierCurveTo(L[1]-20,L[2]-40+v*20,L[1]+15,L[2]-6+v*12,L[1]+60,L[2]-22+v*16);x.stroke()}x.restore()}
    if(k==='spicules'){for(var i2=0;i2<520;i2++){var a3=r()*6.283,d3=4.0*DD+r()*4.2*DD,px3=FX+60+Math.cos(a3)*d3,py3=FY+Math.sin(a3)*d3;x.strokeStyle='rgba(20,12,8,'+(0.6+r()*0.35)+')';x.lineWidth=1.4+r()*1.2;x.lineCap='round';var arms=3+Math.floor(r()*3);for(var b=0;b<arms;b++){var ba=r()*6.283,bl=5+r()*9;x.beginPath();x.moveTo(px3,py3);var mx3=px3+Math.cos(ba)*bl*0.6,my3=py3+Math.sin(ba)*bl*0.6;x.lineTo(mx3,my3);x.lineTo(mx3+Math.cos(ba+0.6)*bl*0.5,my3+Math.sin(ba+0.6)*bl*0.5);x.stroke()}}}
   }
   if(layer==='over'){
    if(k==='ma')for(var i4=0;i4<L[1];i4++){var p=postPt(r,0.6*DD,4*DD);x.fillStyle='#9e1208';x.beginPath();x.arc(p.x,p.y,1.6,0,6.283);x.fill()}
    if(k==='dot')for(var i5=0;i5<L[1];i5++){var p2=postPt(r,0.8*DD,5*DD);x.fillStyle='#7c0a04';x.beginPath();x.arc(p2.x,p2.y,2.8,0,6.283);x.fill()}
    if(k==='blot')for(var i6=0;i6<L[1];i6++){var p3=postPt(r,1*DD,6*DD);x.fillStyle='rgba(110,8,4,.9)';x.beginPath();x.ellipse(p3.x,p3.y,6+r()*4,5+r()*3,r()*3,0,6.283);x.fill()}
    if(k==='he')for(var i7=0;i7<L[1];i7++){var p4=postPt(r,0.8*DD,4*DD);x.fillStyle='rgba(250,225,110,.95)';for(var c2=0;c2<4;c2++){x.beginPath();x.arc(p4.x+r()*8,p4.y+r()*6,1.6+r()*1.5,0,6.283);x.fill()}}
    if(k==='cws')for(var i8=0;i8<L[1];i8++){var a8=r()*6.283,d8=(1+r()*2.2)*DD;cwsAt(x,DX+Math.cos(a8)*d8-40,DY+Math.sin(a8)*d8,8+r()*5)}
    if(k==='flame'){var n=L[1];for(var i9=0;i9<n;i9++){var a9=r()*6.283,d9=L[2]==='all'?(0.7+r()*5)*DD:(0.8+r()*2.5)*DD;flameAt(x,DX+Math.cos(a9)*d9-30,DY+Math.sin(a9)*d9,14+r()*14)}}
    if(k==='nvd'){x.strokeStyle='rgba(205,45,35,.75)';x.lineWidth=0.9;for(var q=0;q<9;q++){var a10=q*0.83+r()*0.4,l1=14+r()*16;x.beginPath();x.moveTo(DX+Math.cos(a10)*6,DY+Math.sin(a10)*6);x.bezierCurveTo(DX+Math.cos(a10)*l1,DY+Math.sin(a10)*l1*1.1,DX+Math.cos(a10+0.5)*(l1+10),DY+Math.sin(a10+0.5)*(l1+8),DX+Math.cos(a10+0.9)*(l1*0.6),DY+Math.sin(a10+0.9)*(l1*0.6));x.stroke()}}
    if(k==='nve'){x.strokeStyle='rgba(200,40,30,.9)';x.lineWidth=1;for(var q2=0;q2<12;q2++){var a11=q2/12*6.283;x.beginPath();x.moveTo(L[1],L[2]);x.quadraticCurveTo(L[1]+Math.cos(a11)*26,L[2]+Math.sin(a11)*20,L[1]+Math.cos(a11+0.8)*14,L[2]+Math.sin(a11+0.8)*12);x.stroke()}}
    if(k==='prh'){x.fillStyle='rgba(170,10,5,.95)';x.beginPath();x.moveTo(L[1]-L[3],L[2]);x.lineTo(L[1]+L[3],L[2]);x.quadraticCurveTo(L[1],L[2]+L[3]*1.3,L[1]-L[3],L[2]);x.fill()}
    if(k==='beading'){var vv=V.find(function(v){return v.t==='v'&&v.w0>6});if(vv){x.fillStyle='#6a0e06';for(var b2=4;b2<16;b2+=3){var pp=vv.p[b2];x.beginPath();x.arc(pp.x,pp.y,5,0,6.283);x.fill()}}}
    if(k==='circinate'){for(var c3=0;c3<34;c3++){var a12=0.4+c3/34*5.0+r()*0.15;var rr3=L[3]*(0.75+0.45*r());var cxp=L[1]+Math.cos(a12)*rr3,cyp=L[2]+Math.sin(a12)*rr3*0.85;var nn=1+Math.floor(r()*4);for(var z=0;z<nn;z++){x.fillStyle='rgba(248,222,110,'+(0.7+0.3*r())+')';x.beginPath();x.arc(cxp+(r()-0.5)*7,cyp+(r()-0.5)*6,1.2+r()*2.2,0,6.283);x.fill()}}}
    if(k==='cnv'){var g2=x.createRadialGradient(L[1],L[2],2,L[1],L[2],L[3]);g2.addColorStop(0,'rgba(95,110,80,.95)');g2.addColorStop(1,'rgba(95,110,80,.2)');x.fillStyle=g2;x.beginPath();x.arc(L[1],L[2],L[3],0,6.283);x.fill();x.strokeStyle='rgba(120,10,5,.9)';x.lineWidth=7;x.beginPath();x.arc(L[1],L[2],L[3]*1.05,2.2,5.4);x.stroke();for(var e=0;e<22;e++){var a13=r()*6.283,re=L[3]*(1.25+r()*0.6);x.fillStyle='rgba(248,222,110,'+(0.6+0.4*r())+')';x.beginPath();x.arc(L[1]+Math.cos(a13)*re,L[2]+Math.sin(a13)*re*0.9,1.4+r()*2.2,0,6.283);x.fill()}}
    if(k==='cherry'){var g3=x.createRadialGradient(FX+40,FY,10,FX+40,FY,5*DD);g3.addColorStop(0,'rgba(240,235,225,.85)');g3.addColorStop(0.6,'rgba(240,235,225,.6)');g3.addColorStop(1,'rgba(240,235,225,0)');x.fillStyle=g3;x.beginPath();x.arc(FX+40,FY,5*DD,0,6.283);x.fill();x.fillStyle='#b0200c';x.beginPath();x.arc(FX,FY,10,0,6.283);x.fill()}
    if(k==='mh'){x.fillStyle='rgba(210,200,195,.55)';x.beginPath();x.arc(FX,FY,22,0,6.283);x.fill();x.fillStyle='#a51c0b';x.beginPath();x.arc(FX,FY,11,0,6.283);x.fill();x.fillStyle='rgba(250,230,140,.95)';for(var y2=0;y2<6;y2++){x.beginPath();x.arc(FX-5+r()*10,FY-5+r()*10,1.3,0,6.283);x.fill()}}
    if(k==='csr'){x.fillStyle='rgba(120,40,20,.28)';x.beginPath();x.arc(L[1],L[2],L[3],0,6.283);x.fill();x.strokeStyle='rgba(255,230,210,.45)';x.lineWidth=2;x.beginPath();x.arc(L[1],L[2],L[3],0,6.283);x.stroke()}
    if(k==='brvo'){var cx=L[1],cy=L[2];x.fillStyle='rgba(255,255,255,0)';for(var i12=0;i12<60;i12++){var a14=-3.1+r()*1.6,d14=(0.2+r()*3.0)*DD;flameAt(x,cx+Math.cos(a14)*d14,cy+Math.sin(a14)*d14,12+r()*12)}for(var i13=0;i13<4;i13++){cwsAt(x,cx-30-r()*90,cy-10-r()*70,9)}x.strokeStyle='rgba(255,230,200,.5)';x.lineWidth=2;x.beginPath();x.arc(cx+8,cy+4,5,0,6.283);x.stroke()}
    if(k==='rd'){var rdp=function(){x.beginPath();x.moveTo(FX-ORA,FY-ORA);x.lineTo(FX+ORA*0.6,FY-ORA);x.bezierCurveTo(FX+300,FY-360,FX+120,FY-250,FX-60,FY-262);x.bezierCurveTo(FX-240,FY-275,FX-360,FY-170,FX-ORA,FY-90);x.closePath()};
     x.save();x.shadowColor='rgba(190,180,175,.9)';x.shadowBlur=28;rdp();x.fillStyle='rgba(190,182,176,.62)';x.fill();x.restore();
     x.save();rdp();x.clip();V.forEach(function(v){x.strokeStyle=v.t==='a'?'rgba(120,40,30,.75)':'rgba(70,20,15,.85)';x.lineWidth=Math.max(0.8,v.w0*0.7);x.beginPath();v.p.forEach(function(q,ii){var wy=Math.sin(q.x/22)*3;ii?x.lineTo(q.x,q.y+wy):x.moveTo(q.x,q.y+wy)});x.stroke()});
     x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1.2;for(var w2=0;w2<14;w2++){x.beginPath();var yy=FY-540+w2*24;x.moveTo(FX-560,yy);for(var xx=-560;xx<=420;xx+=60)x.bezierCurveTo(FX+xx+15,yy+10,FX+xx+45,yy-10,FX+xx+60,yy);x.stroke()}x.restore()}
    if(k==='horseshoe'){x.fillStyle='#b8320f';x.beginPath();x.moveTo(L[1]-20,L[2]+12);x.quadraticCurveTo(L[1],L[2]-34,L[1]+20,L[2]+12);x.quadraticCurveTo(L[1],L[2]-6,L[1]-20,L[2]+12);x.fill();x.fillStyle='rgba(210,200,195,.9)';x.beginPath();x.moveTo(L[1]-14,L[2]+8);x.quadraticCurveTo(L[1],L[2]+22,L[1]+14,L[2]+8);x.quadraticCurveTo(L[1],L[2]+4,L[1]-14,L[2]+8);x.fill();
     x.strokeStyle='rgba(245,245,240,.9)';x.lineWidth=1.5;for(var l2=0;l2<8;l2++){x.beginPath();x.moveTo(L[1]-70+l2*8,L[2]-10);x.lineTo(L[1]-55+l2*8,L[2]+12);x.stroke()}x.fillStyle='rgba(30,20,15,.8)';for(var l3=0;l3<10;l3++){x.beginPath();x.arc(L[1]-70+r()*60,L[2]-8+r()*18,1.8,0,6.283);x.fill()}}
    if(k==='papill'){for(var i14=0;i14<16;i14++){var a15=r()*6.283;flameAt(x,DX+Math.cos(a15)*42,DY+Math.sin(a15)*46,16+r()*8)}for(var i15=0;i15<3;i15++){cwsAt(x,DX+(r()-0.5)*80,DY+(r()-0.5)*80,7)}}
    if(k==='star'){x.fillStyle='rgba(250,225,110,.95)';for(var s2=0;s2<18;s2++){var a16=s2/18*6.283;for(var t2=0;t2<5;t2++){x.beginPath();x.arc(FX+Math.cos(a16)*(12+t2*7),FY+Math.sin(a16)*(12+t2*7),1.8,0,6.283);x.fill()}}}
    if(k==='toxo'){var tx=L[1],ty=L[2];x.fillStyle='rgba(40,25,15,.9)';x.beginPath();x.ellipse(tx+30,ty+8,26,22,0.3,0,6.283);x.fill();x.fillStyle='rgba(230,215,190,.8)';x.beginPath();x.ellipse(tx+32,ty+8,13,10,0.3,0,6.283);x.fill();cwsAt(x,tx-12,ty-6,28)}
    if(k==='mel'){var mx=L[1],my=L[2];x.fillStyle='rgba(170,150,140,.4)';x.beginPath();x.arc(mx,my,110,0,6.283);x.fill();var mg=x.createRadialGradient(mx-20,my-20,8,mx,my,85);mg.addColorStop(0,'#6b6a62');mg.addColorStop(1,'#3e3a34');x.fillStyle=mg;x.beginPath();x.ellipse(mx,my,85,72,0.2,0,6.283);x.fill();x.fillStyle='rgba(225,120,40,.85)';for(var o=0;o<24;o++){x.beginPath();x.arc(mx-50+r()*100,my-40+r()*80,2+r()*3,0,6.283);x.fill()}}
    if(k==='cmv'){var cx3=L[1],cy3=L[2];x.fillStyle='rgba(245,240,225,.85)';for(var m2=0;m2<160;m2++){var a17=-2.9+r()*1.5,d17=r()*150;x.beginPath();x.arc(cx3+Math.cos(a17)*d17,cy3+Math.sin(a17)*d17*0.6,3+r()*4,0,6.283);x.fill()}for(var m3=0;m3<20;m3++){var a18=-2.9+r()*1.5,d18=r()*150;flameAt(x,cx3+Math.cos(a18)*d18,cy3+Math.sin(a18)*d18*0.6,14)}}
   }});
   if(layer==='over'&&f.avnick){x.fillStyle='#d0602a';for(var n2=0;n2<10;n2++){var vv2=V[(n2*7)%V.length];if(vv2.t!=='v'||vv2.p.length<8)continue;var pq=vv2.p[5];x.beginPath();x.arc(pq.x,pq.y,4,0,6.283);x.fill()}}}
  // ---------- UI ----------
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,W,H);
  left.appendChild(el('p',{'class':'ss-meta'},'Right eye. Move the pointer or a finger over the lens to look around the fundus. As with a real condensing lens the image is upside down and reversed; the mini-map (bottom right) shows where you are looking, upright. Original drawings, not photographs.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var st;
  C.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=C[i];st={i:i,cs:c,f:c.f,lens:'90',up:false,beam:false,red:false,dep:false,vc:{x:FX+60,y:FY},si:0,err:0,done:false,msg:''};buildWorld(c.f);[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel()}
  function M(){return st.lens==='90'?1.7:0.62}
  function toWorld(sx,sy){var m=M(),s=st.up?1:-1;return {x:st.vc.x+(sx-VX)/(s*m),y:st.vc.y+(sy-VY)/(s*m)}}
  function frame(){var x=cv.x,f=st.f,m=M(),s=st.up?1:-1;x.fillStyle='#050608';x.fillRect(0,0,W,H);
   x.save();x.beginPath();x.arc(VX,VY,VR,0,6.283);x.clip();x.fillStyle='#000';x.fillRect(0,0,W,H);
   x.save();x.translate(VX,VY);x.scale(s*m,s*m);x.translate(-st.vc.x,-st.vc.y);x.drawImage(world,0,0);
   if(st.lens==='20'&&!st.dep){x.fillStyle='rgba(0,0,0,.72)';x.beginPath();x.arc(FX,FY,ORA+50,0,6.283);x.arc(FX,FY,470,6.283,0,true);x.fill()}
   x.restore();
   if(f.haze){x.fillStyle=f.haze.col+f.haze.a+')';x.fillRect(0,0,W,H)}
   if(st.red){x.globalCompositeOperation='multiply';x.fillStyle='rgb(70,255,110)';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over'}
   if(st.beam&&st.lens==='90'){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,W,H);var rep='The line looks straight and unbroken.';
    for(var sy=VY-VR;sy<VY+VR;sy+=2){var w=toWorld(VX,sy),shift=0,gap=false;
     (f.elev||[]).forEach(function(e){var d=Math.hypot(w.x-e[0],w.y-e[1]);if(d<e[2])shift+=e[3]*(1-Math.pow(d/e[2],2))*7*m*0.6});
     if(f.hole&&Math.hypot(w.x-f.hole[0],w.y-f.hole[1])<f.hole[2]){gap=true}
     if(!gap){x.fillStyle='rgba(255,250,230,.9)';x.fillRect(VX-2+shift,sy,4,2)}}
    var fw=toWorld(VX,VY);if(Math.hypot(fw.x-FX,fw.y-FY)<DD){if(f.hole)rep='Patient: “the line is broken in the middle.”';else if((f.elev||[]).some(function(e){return Math.hypot(FX-e[0],FY-e[1])<e[2]}))rep='Patient: “the line bends” (distorted, not broken).'}else rep='Centre the beam on the fovea to ask the patient.';
    st.beamRep=rep}else st.beamRep='';
   x.restore();
   x.strokeStyle='#2b2f36';x.lineWidth=14;x.beginPath();x.arc(VX,VY,VR+7,0,6.283);x.stroke();x.strokeStyle='#8b939e';x.lineWidth=2;x.beginPath();x.arc(VX,VY,VR+14,0,6.283);x.stroke();
   // mini-map
   var mx=W-78,my=H-78,mr=62,k=mr/ORA;x.save();x.beginPath();x.arc(mx,my,mr,0,6.283);x.clip();x.drawImage(world,FX-ORA,FY-ORA,2*ORA,2*ORA,mx-mr,my-mr,2*mr,2*mr);x.restore();
   x.strokeStyle='#e8edf3';x.lineWidth=1;x.beginPath();x.arc(mx,my,mr,0,6.283);x.stroke();var fr=VR/m*k;x.strokeStyle='#ffcf5a';x.lineWidth=1.5;x.beginPath();x.arc(mx+(st.vc.x-FX)*k,my+(st.vc.y-FY)*k,fr,0,6.283);x.stroke();
   x.fillStyle='#e8edf3';x.font='11px sans-serif';x.textAlign='center';x.fillText('upright map',mx,my-mr-4);x.fillText('S',mx,my-mr+10);x.textAlign='left';
   x.font='12px sans-serif';x.fillText((st.lens==='90'?'90D at the slit lamp':'20D indirect')+(st.up?' · upright (learning aid)':' · image inverted'),12,20);
   if(st.beamRep){x.fillStyle='#ffe08a';x.fillText(st.beamRep,12,H-12)}}
  function btn(t,on,fn,cls){var b=el('button',{'class':'ss-b'+(cls?' '+cls:''),type:'button','aria-pressed':on?'true':'false'},t);b.onclick=fn;return b}
  function panel(){var cs=st.cs;pan.innerHTML='<div class="ss-case"><b>Case '+(st.i+1)+'.</b> '+cs.h+'</div>';
   var r1=el('div',{'class':'ss-row'});r1.appendChild(el('label',null,'Lens'));
   r1.appendChild(btn('90D (posterior pole)',st.lens==='90',function(){st.lens='90';st.dep=false;clampVc();panel()}));r1.appendChild(btn('20D (wide field)',st.lens==='20',function(){st.lens='20';st.beam=false;panel()}));pan.appendChild(r1);
   var r2=el('div',{'class':'ss-row'});r2.appendChild(el('label',null,'Tools'));
   r2.appendChild(btn('Upright view (aid)',st.up,function(){st.up=!st.up;panel()}));
   if(st.lens==='90')r2.appendChild(btn('Slit beam',st.beam,function(){st.beam=!st.beam;panel()}));
   if(st.lens==='20')r2.appendChild(btn('Scleral depression',st.dep,function(){st.dep=!st.dep;panel()}));
   r2.appendChild(btn('Red-free',st.red,function(){st.red=!st.red;panel()}));
   r2.appendChild(btn('Centre on disc',false,function(){st.vc={x:DX,y:DY};panel()}));r2.appendChild(btn('Centre on fovea',false,function(){st.vc={x:FX,y:FY};panel()}));pan.appendChild(r2);
   var s=cs.steps[st.si];pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:10px'},st.done?'Case complete':'Step '+(st.si+1)+' of '+cs.steps.length+': '+s.q));
   if(!st.done){var ob=el('div',{'class':'ss-opts'});pan.appendChild(ob);var fbx=el('div');pan.appendChild(fbx);var ord=[0,1,2,3].filter(function(k){return k!==s.a});ord.splice(1+((st.si*2+st.i)%3),0,s.a);
    ord.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){if(k===s.a){b.classList.add('ok');fbx.innerHTML='<div class="ss-fb ok"><b>Correct.</b> '+s.e+'</div>';var n=el('button',{'class':'ss-b pri',type:'button'},st.si+1<cs.steps.length?'Next step':'Finish');n.onclick=function(){if(st.si+1<cs.steps.length)st.si++;else st.done=true;panel()};fbx.appendChild(n);[].forEach.call(ob.children,function(x){x.disabled=true})}
      else{st.err++;b.classList.add('no');b.disabled=true;fbx.innerHTML='<div class="ss-fb no"><b>Not this.</b> '+((s.w&&s.w[k])||'Look again with both lenses, then choose again.')+'</div>'}};ob.appendChild(b)})}
   else{pan.appendChild(el('div',{'class':'ss-fb '+(st.err?'warn':'ok')},(st.err?st.err+' wrong choice'+(st.err>1?'s':'')+'. ':'No wrong choices. ')+'<b>Signs in this case:</b><ul style="margin:4px 0 0 18px">'+cs.find.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'));
    var rp=el('button',{'class':'ss-b pri',type:'button'},'Repeat this case');rp.onclick=function(){reset(st.i)};pan.appendChild(rp)}}
  function clampVc(){var lim=st.lens==='90'?330:540;var dx=st.vc.x-FX,dy=st.vc.y-FY,d=Math.hypot(dx,dy);if(d>lim){st.vc.x=FX+dx/d*lim;st.vc.y=FY+dy/d*lim}}
  function move(e){var p=ptr(cv,e);var k=st.lens==='90'?1.7:2.9;st.vc={x:FX+60+(p.x-VX)*k,y:FY+(p.y-VY)*k};clampVc();if(e.touches)e.preventDefault()}
  cv.c.addEventListener('mousemove',move);cv.c.addEventListener('touchmove',move,{passive:false});cv.c.addEventListener('touchstart',move,{passive:false});
  function loop(){if(root.isConnected)frame();requestAnimationFrame(loop)}
  reset(0);requestAnimationFrame(loop)};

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

 /* ---------- Watering eye: lacrimal examination, syringing and probing ---------- */
 M.watering=function(root){
  var W=600,H=400,K=9;
  var LP={x:270,y:178},UP={x:272,y:108};
  var PATH={lower:[LP,{x:270,y:196},{x:345,y:188},{x:356,y:184},{x:383,y:180}],upper:[UP,{x:272,y:90},{x:345,y:160},{x:356,y:170},{x:383,y:174}]};
  var NLDP=[{x:371,y:178},{x:371,y:200},{x:375,y:318},{x:377,y:334}];
  var THROAT=[{x:371,y:190},{x:373,y:250},{x:375,y:318},{x:392,y:332},{x:470,y:338},{x:575,y:330}];
  function plen(p){var L=0;for(var k=1;k<p.length;k++)L+=Math.hypot(p[k].x-p[k-1].x,p[k].y-p[k-1].y);return L}
  function at(p,d){for(var k=1;k<p.length;k++){var a=p[k-1],b=p[k],l=Math.hypot(b.x-a.x,b.y-a.y);if(d<=l||k===p.length-1){var u=l?Math.min(1,d/l):0;return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,dx:(b.x-a.x)/(l||1),dy:(b.y-a.y)/(l||1)}}d-=l}return p[p.length-1]}
  function proj(p,q){var best=1e9,bd=0,acc=0;for(var k=1;k<p.length;k++){var a=p[k-1],b=p[k],vx=b.x-a.x,vy=b.y-a.y,l2=vx*vx+vy*vy,u=clamp(((q.x-a.x)*vx+(q.y-a.y)*vy)/l2,0,1),px=a.x+vx*u,py=a.y+vy*u,dd=Math.hypot(q.x-px,q.y-py);if(dd<best){best=dd;bd=acc+Math.sqrt(l2)*u}acc+=Math.sqrt(l2)}return {d:bd,dist:best}}
  function C0(o){var d={punct:'normal',men:0.25,fddt:'normal',sac:'none',ropl:'none',can:'none',block:'none',content:'clear',j1:'pos',j2:'na',dist:'4 mm (normal)',snap:'brisk',gap:0,bell:'good',blink:'full and regular',tbut:'12 seconds',schirmer:'18 mm in 5 minutes',nose:'normal nasal mucosa and septum',out:0,red:0,lashes:'normal, none touching the eye',infant:false,lid:'lid margins healthy'};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Baby with a watery, sticky eye since birth',c:C0({infant:true,men:0.8,fddt:'delayed',ropl:'mucoid',block:'nld',content:'mucoid',j1:'neg'}),
   h:'Girl, 13 months. Right eye watery and sticky since the first weeks of life; lashes crusted in the mornings; the eye itself is never red. Massage has not helped. Probing is done under general anaesthesia.',
   steps:[{q:'What is the diagnosis?',o:['Congenital nasolacrimal duct obstruction (CNLDO)','Congenital glaucoma','Bacterial conjunctivitis','Punctal agenesis'],a:0,e:'Watering and mucoid discharge since birth, a white eye, a raised tear meniscus, delayed dye disappearance and mucoid reflux on pressing over the sac: the membrane at the valve of Hasner has not opened.',w:{1:'Congenital glaucoma also waters, but with photophobia, a large hazy cornea and raised pressure. Always look for it.',2:'Conjunctivitis gives a red eye and does not last for a year.',3:'The puncta are present.'}},
    {q:'What must you exclude in every watering infant?',o:['Congenital glaucoma: corneal size and clarity, photophobia, pressure','Retinoblastoma','Amblyopia only','Nothing else'],a:0,e:'Epiphora with photophobia and a large or cloudy cornea is glaucoma until proved otherwise.'},
    {q:'Management?',o:['Most resolve by 12 months with lacrimal sac massage (Crigler); probing at about 12–13 months if it persists (success about 80–90%); then repeat probing with intubation or balloon dacryoplasty; DCR rarely','DCR at 6 months','Long-term topical antibiotics until school age','Syringing in the clinic every week'],a:0,e:'Topical antibiotics only for episodes of infected discharge. An acute dacryocystitis in an infant needs systemic antibiotics.'}],
   find:['Raised tear meniscus with mucoid discharge on the lashes.','Delayed fluorescein disappearance.','Mucoid reflux from the puncta on pressing over the sac.','At probing: a hard stop, then a "give" as the membrane at the valve of Hasner opens; fluorescein recovered from the nose.']},
  {t:'Watering and sticky discharge for 2 years',c:C0({men:0.9,fddt:'delayed',ropl:'mucopus',block:'nld',content:'mucopus',j1:'neg',j2:'na'}),
   h:'Woman, 56. Right eye watering for 2 years, now with sticky discharge that comes back after every course of drops. Booked for cataract surgery next month.',
   steps:[{q:'What is the diagnosis?',o:['Primary acquired nasolacrimal duct obstruction with chronic dacryocystitis','Canalicular obstruction','Lacrimal pump failure','Dry eye with reflex watering'],a:0,e:'Regurgitation of mucopus on pressure over the sac, a hard stop on syringing and reflux through the opposite punctum with nothing reaching the throat.',w:{1:'A canalicular block gives a soft stop, and the sac is empty.',2:'In pump failure the system is patent on syringing.',3:'Dry eye does not give mucopus from the sac.'}},
    {q:'What does a hard stop tell you?',o:['The cannula has crossed the canaliculi and the sac and reached the bone of the lacrimal fossa, so the block is below the sac (nasolacrimal duct)','The block is in the canaliculus','The punctum is closed','The system is normal'],a:0,e:'A soft (spongy) stop means the tip has not reached the sac: canalicular or common canalicular block.'},
    {q:'Management?',o:['Dacryocystorhinostomy (external or endonasal); treat the infected sac before intraocular surgery (a source of endophthalmitis)','Probing','Long-term topical antibiotics','Punctal plugs'],a:0,e:'Cataract surgery should wait until the sac is dealt with, or at least until regurgitation has stopped.'}],
   find:['Raised tear meniscus; delayed dye disappearance.','Mucopus regurgitates on pressing over the sac.','Syringing: hard stop; mucopus refluxes from the opposite punctum; nothing to the throat.']},
  {t:'Painful red swelling at the inner corner',c:C0({men:0.8,fddt:'delayed',sac:'acute',ropl:'pain',block:'nld',content:'mucopus',red:0.4,noSyr:'Do not syringe or probe an acutely inflamed sac: it is very painful and can spread the infection. Treat first; syringe later.'}),
   h:'Man, 62. Two days of a painful, hot swelling below the inner corner of the right eye, fever. Watery eye for a year before this.',
   steps:[{q:'What is the diagnosis?',o:['Acute dacryocystitis','Preseptal cellulitis from a stye','Ethmoid sinusitis with orbital cellulitis','Lacrimal sac tumour'],a:0,e:'A tender, red, fluctuant swelling below the medial canthal tendon over the lacrimal sac, after a long history of watering.',w:{1:'The swelling is centred on the sac, below the medial canthal tendon.',2:'Check eye movements, vision and proptosis to make sure the orbit is not involved; here they are normal.',3:'A tumour is usually painless and may extend above the tendon, with bloody tears.'}},
    {q:'What should you NOT do now?',o:['Syringe or probe the system','Give systemic antibiotics','Check vision and eye movements','Apply warm compresses'],a:0,e:'Syringing an acute dacryocystitis is painful and risks spreading infection.'},
    {q:'Management?',o:['Systemic antibiotics (covering staphylococci and streptococci), warm compresses, incision and drainage if pointing; DCR once it has settled','Topical antibiotics alone','Immediate probing','Steroid drops'],a:0,e:'Admit and image if there is any sign of orbital spread (proptosis, restricted movements, reduced vision).'}],
   find:['Red, hot, tender swelling below the medial canthal tendon.','Raised tear meniscus.','Pressure over the sac: too painful; no syringing in the acute phase.']},
  {t:'Bloody tears and a lump at the inner corner',c:C0({men:0.6,fddt:'delayed',sac:'mass',ropl:'blood',block:'nld',content:'blood',j1:'neg'}),
   h:'Man, 58. Watering for 6 months; twice noticed blood-stained tears. A firm painless lump at the inner corner of the right eye, growing slowly.',
   steps:[{q:'What should you suspect?',o:['Lacrimal sac tumour','Simple mucocele','Acute dacryocystitis','Canaliculitis'],a:0,e:'Bloody tears, a firm mass extending above the medial canthal tendon and blood on syringing are red flags for a sac tumour (squamous or transitional cell carcinoma, lymphoma, melanoma).',w:{1:'A mucocele lies below the tendon, is soft and regurgitates clear mucus.',2:'There is no pain or redness.',3:'Canaliculitis affects the lid near the punctum.'}},
    {q:'Next step?',o:['CT or MRI of the orbit and sac, nasal endoscopy, then biopsy','Routine DCR straight away','Probing','Topical antibiotics and review in 6 months'],a:0,e:'A DCR without suspicion can open the tumour into the nose and delay diagnosis.'},
    {q:'Which finding is the key warning sign?',o:['A mass extending above the medial canthal tendon, with bloody tears','A raised tear meniscus','Mucoid regurgitation','Watering only in the wind'],a:0,e:'Inflammatory sac swellings stay below the tendon; growth above it suggests a tumour.'}],
   find:['Firm mass at the medial canthus extending above the medial canthal tendon.','Blood-stained regurgitation on pressure.','Syringing: hard stop, blood-tinged reflux.']},
  {t:'Watering since a viral red eye last year',c:C0({men:0.7,fddt:'delayed',block:'commonCan',content:'clear',j1:'neg',j2:'neg'}),
   h:'Woman, 34. Right eye has watered constantly since a severe viral conjunctivitis 8 months ago. No discharge, no swelling.',
   steps:[{q:'Where is the block?',o:['Common canalicular obstruction','Nasolacrimal duct obstruction','Punctal stenosis','No block: reflex watering'],a:0,e:'A soft stop at about 10 mm from either punctum, with clear fluid regurgitating from the opposite punctum, means the cannula cannot enter the sac: the common canaliculus is blocked.',w:{1:'An NLD block gives a hard stop (the cannula reaches the sac).',2:'The puncta are normal and easy to enter.',3:'Syringing would be patent.'}},
    {q:'Why does fluid come back from the other punctum?',o:['Both canaliculi join before the block, so fluid passes from one into the other','The cannula went into the other canaliculus','The sac is full','The punctum is everted'],a:0,e:'If fluid returns from the same punctum, the block is in that canaliculus.'},
    {q:'Management?',o:['Depends on where the block is: canalicular trephination with silicone intubation, or DCR with retrograde canaliculostomy; if less than about 8 mm of canaliculus is open, a conjunctivo-DCR with a Lester Jones tube','Probing in the clinic','Punctoplasty','Topical steroids only'],a:0,e:'Canalicular blocks also follow herpes, trauma and drugs such as docetaxel or S-1.'}],
   find:['Normal puncta.','Syringing from either punctum: soft stop at about 10 mm; clear reflux from the opposite punctum.']},
  {t:'Elderly man, watering worse indoors too',c:C0({punct:'stenosed',men:0.6,fddt:'delayed',block:'punctum',content:'clear',j1:'neg',j2:'neg'}),
   h:'Man, 74. Both eyes water, right worse, for a year; no discharge. Uses glaucoma drops. Look closely at the puncta.',
   steps:[{q:'What is the cause?',o:['Punctal stenosis','Nasolacrimal duct obstruction','Lacrimal pump failure','Canaliculitis'],a:0,e:'The puncta are pinpoint and the cannula cannot enter until they are dilated; after dilation the system is patent.',w:{1:'After dilation, saline passes freely to the throat.',2:'The blink and lid tone are normal.',3:'There is no pouting punctum or discharge.'}},
    {q:'Which factor may have contributed?',o:['Long-term topical glaucoma drops (and their preservatives) and chronic blepharitis','Thyroid disease','A previous stye','High myopia'],a:0,e:'Other causes: ageing, ectropion with punctal eversion, herpes, radiation and topical antivirals.'},
    {q:'Management?',o:['Punctal dilation, then punctoplasty (for example a three-snip procedure) if it recurs; treat blepharitis; consider preservative-free drops','DCR','Probing of the NLD','Punctal plugs'],a:0,e:'Plugs would make the watering worse.'}],
   find:['Pinpoint puncta: the cannula cannot enter.','After dilation: hard stop, saline to the throat.']},
  {t:'Recurrent "conjunctivitis" with a red inner lid',c:C0({punct:'pouting',men:0.4,fddt:'normal',can:'granules',block:'none',content:'clear',red:0.3,j1:'pos'}),
   h:'Woman, 52. Six months of watering and discharge from the inner corner of the right eye, treated as conjunctivitis three times. The inner part of the lower lid is red and slightly swollen.',
   steps:[{q:'What is the diagnosis?',o:['Canaliculitis','Nasolacrimal duct obstruction','Chalazion','Acute dacryocystitis'],a:0,e:'A pouting, red punctum, swelling along the canaliculus and gritty yellow "sulphur granules" expressed on pressure; syringing is usually patent.',w:{1:'The system is patent on syringing.',2:'A chalazion is a nodule in the tarsus, away from the punctum.',3:'The sac is not swollen or tender.'}},
    {q:'Most common organism?',o:['Actinomyces israelii (a Gram-positive anaerobic bacterium)','Herpes simplex virus','Chlamydia trachomatis','Staphylococcus epidermidis alone'],a:0,e:'Propionibacterium (Cutibacterium) and fungi also cause it. Previous punctal plugs are a risk factor.'},
    {q:'Management?',o:['Canaliculotomy and curettage to remove the concretions (topical antibiotics alone rarely cure it); send the material for microbiology','Topical antibiotics only','DCR','Probing of the NLD'],a:0,e:'Concretions must be removed or it keeps recurring.'}],
   find:['Pouting, red punctum.','Yellow granules expressed on pressing along the canaliculus.','Syringing patent.']},
  {t:'Watering eye with a sagging lower lid',c:C0({punct:'everted',out:1.6,men:0.7,fddt:'delayed',block:'none',content:'clear',dist:'10 mm (lax)',snap:'slow',j1:'neg',j2:'neg',lid:'medial lower lid turned out; punctum not touching the tear lake'}),
   h:'Man, 79. Right eye waters constantly and he keeps wiping it downwards; inner part of the lower lid looks red.',
   steps:[{q:'What is the cause?',o:['Medial ectropion with punctal eversion (lower lid laxity)','Nasolacrimal duct obstruction','Canaliculitis','Lacrimal pump failure from facial palsy'],a:0,e:'The punctum is turned away from the globe, the lid is lax on distraction and snap-back, and syringing is patent.',w:{1:'Syringing is patent.',2:'The punctum is everted, not pouting with granules.',3:'Blink and closure are normal.'}},
    {q:'Which tests confirm the laxity?',o:['Distraction test (more than 6 mm is lax) and snap-back test','Schirmer test','Jones II test','Hertel exophthalmometry'],a:0,e:'Wiping downwards makes the ectropion worse.'},
    {q:'Management?',o:['Medial spindle (tarso-conjunctival excision) with a lateral tarsal strip to correct the laxity; advise wiping upwards and inwards','DCR','Punctal plugs','Probing'],a:0,e:'Treat the lid position; the drainage system is open.'}],
   find:['Medial ectropion; punctum everted.','Distraction 10 mm; slow snap-back.','Syringing patent.']},
  {t:'Watering after a facial palsy',c:C0({men:0.7,fddt:'delayed',block:'none',content:'clear',gap:3,bell:'good (cornea covered when the eye rolls up)',blink:'weak and incomplete on the right',dist:'8 mm',snap:'slow',j1:'neg',j2:'neg',lid:'lower lid slightly sagging'}),
   h:'Man, 45. Right Bell’s palsy 3 months ago, recovering slowly. Right eye waters, especially outdoors, and feels gritty.',
   steps:[{q:'Why does the eye water?',o:['Lacrimal pump failure (weak orbicularis) with exposure and reflex tearing','Nasolacrimal duct obstruction','Punctal stenosis','Canaliculitis'],a:0,e:'The blink is weak and incomplete, the lid does not close fully (lagophthalmos), and syringing is patent: tears are not pumped into the sac.',w:{1:'Syringing is patent.',2:'The puncta are normal.',3:'No discharge or pouting punctum.'}},
    {q:'What matters most for this eye?',o:['Protecting the cornea: check closure, Bell’s phenomenon, corneal sensation and staining','Measuring the tear meniscus','Syringing every month','Nasal endoscopy'],a:0,e:'Poor Bell’s phenomenon or reduced sensation greatly increases the risk of exposure ulcers.'},
    {q:'Management?',o:['Lubricant drops by day and ointment at night, taping at night; if closure stays poor, upper lid loading (gold or platinum weight), lateral tarsal strip or tarsorrhaphy','DCR','Punctal dilation','Probing'],a:0,e:'Do not do a DCR: the drainage system is not blocked.'}],
   find:['Weak, incomplete blink; lagophthalmos 3 mm.','Raised meniscus and delayed dye disappearance despite a patent system.','Syringing patent.']},
  {t:'Watering in the wind, burning and gritty',c:C0({men:0.25,fddt:'normal',block:'none',content:'clear',tbut:'4 seconds (short)',schirmer:'12 mm in 5 minutes',lid:'capped meibomian glands, thick toothpaste secretion on pressure, lid margin telangiectasia',j1:'pos'}),
   h:'Woman, 50. Both eyes water outdoors and when reading, with burning and grittiness that is worse in the evening. Uses a computer all day.',
   steps:[{q:'What is the cause of the watering?',o:['Reflex tearing from evaporative dry eye due to meibomian gland dysfunction','Nasolacrimal duct obstruction','Punctal stenosis','Lacrimal pump failure'],a:0,e:'A normal tear meniscus, normal dye disappearance, a patent system, a short tear break-up time and blocked meibomian glands.',w:{1:'Syringing is patent and the dye clears normally.',2:'The puncta are normal.',3:'Blink and closure are normal.'}},
    {q:'Which simple test shows the problem?',o:['Tear break-up time with fluorescein (under 10 seconds is abnormal)','Syringing','Jones II test','Dacryocystography'],a:0,e:'Always look at the lids and tear film before investigating the drainage system.'},
    {q:'Management?',o:['Warm compresses and lid hygiene, lubricants, screen breaks; treat MGD (for example doxycycline or azithromycin in severe cases; thermal pulsation or intense pulsed light where available)','DCR','Punctal plugs as first step','Probing'],a:0,e:'Plugs help aqueous-deficient dry eye, not watering from MGD.'}],
   find:['Normal meniscus and normal dye disappearance.','Short tear break-up time (4 s).','Capped meibomian glands with thick secretion.','Syringing patent.']},
  {t:'Watering only, no discharge; syringing goes through',c:C0({men:0.6,fddt:'delayed',block:'partial',content:'clear',j1:'neg',j2:'pos'}),
   h:'Woman, 48. Right eye waters most of the time for a year; no discharge, no swelling. Syringing elsewhere was "patent".',
   steps:[{q:'What is the diagnosis?',o:['Partial (functional) nasolacrimal duct obstruction','Normal system: no treatment needed','Common canalicular block','Punctal stenosis'],a:0,e:'Delayed dye disappearance and a negative Jones I, but saline passes on syringing with pressure and the Jones II test recovers dye from the nose: dye reached the sac, so the narrowing is in the duct.',w:{1:'The delayed dye disappearance and negative Jones I show the system is not working normally.',2:'Syringing reaches a hard stop.',3:'The puncta are normal.'}},
    {q:'What does a positive Jones II (dye recovered on syringing) mean?',o:['Dye had entered the sac, so the puncta and canaliculi work; the partial block is in the nasolacrimal duct','The canaliculi are blocked','The system is completely normal','The pump has failed'],a:0,e:'A negative Jones II (clear saline) points to a punctal, canalicular or pump problem.'},
    {q:'Management?',o:['If symptoms justify it: DCR (success is lower than for complete blocks); intubation or balloon dacryoplasty are options; exclude dry eye and lid causes first','Punctoplasty','Probing in the clinic','Nothing can be done'],a:0,e:'Dacryoscintigraphy can show delayed transit when the anatomy is open.'}],
   find:['Delayed dye disappearance; Jones I negative.','Syringing: hard stop; fluid to the throat only with pressure, some reflux.','Jones II positive (dye in the nose).']}
  ];
  function init(st){st.view='face';st.p='lower';st.s=0;st.drag=false;st.anaes=false;st.dil=false;st.pull=false;st.push=0;st.flow=null;st.press=0;st.closeE=false;st.probe=false;st.rot=false;st.s2=0;st.pop=false;st.push2=0;st.lastFeel='';st.res=null}
  function path(st){return st.probe?PATH.upper:PATH[st.p]}
  function capS(st){var c=st.c,L=plen(path(st))/K;if(st.probe)return L;if(c.block==='commonCan')return 10.3;if(c.block==='lowerCan'&&st.p==='lower')return 6;return L}
  function feel(st){var L=plen(path(st))/K,cp=capS(st);if(st.s<cp-0.05)return '';return cp<L-0.2?'Soft stop: spongy feel, and the medial canthus moves when you push (the tip has not reached the sac), at about '+cp.toFixed(0)+' mm.':'Hard stop: you feel bone through the sac (the tip is in the sac).'}
  function result(st){var c=st.c,other=st.p==='lower'?'upper':'lower',ct={clear:'clear saline',mucoid:'clear mucus',mucopus:'mucopus',blood:'blood-stained fluid'}[c.content];
   if(st.s<2.2)return {t:'The tip is still in the vertical ampulla: fluid refluxes around the cannula from the same punctum. This tells you nothing; advance horizontally first.',f:'same',col:'clear'};
   var b=c.block;if(b==='punctum'||b==='none')return {t:'Saline passes freely; the patient tastes salt and swallows. The system is patent'+(b==='punctum'?' once the punctum has been dilated.':'.'),f:'throat',col:'clear'};
   if(b==='partial')return {t:'Saline reaches the throat only with extra pressure, and some refluxes from the '+other+' punctum: partial obstruction.',f:'partial',col:'clear'};
   if(b==='commonCan')return {t:'Nothing reaches the throat; clear saline refluxes from the '+other+' punctum.',f:'other',col:'clear'};
   if(b==='lowerCan'&&st.p==='upper')return {t:'Saline passes to the throat from the upper punctum.',f:'throat',col:'clear'};
   if(b==='lowerCan'&&st.p==='lower')return {t:'Nothing reaches the throat; clear saline refluxes from the same (lower) punctum.',f:'same',col:'clear'};
   return {t:'Nothing reaches the throat; '+ct+' refluxes from the '+other+' punctum.',f:'other',col:c.content}}
  var COL={clear:'rgba(150,200,255,.95)',mucoid:'rgba(235,235,225,.95)',mucopus:'rgba(235,205,90,.95)',blood:'rgba(200,40,40,.95)'};
  function tools(st,api){var c=st.c;var R=[];
   R.push({l:'View',b:[{t:'Patient',on:st.view==='face',f:function(){st.view='face';st.probe=false}},{t:'Drainage system (schematic)',on:st.view==='sys',f:function(){st.view='sys'}}]});
   if(st.view==='face'){
    R.push({l:'Look and test',b:[{t:'Tear meniscus',f:function(){api.say('Tear meniscus: '+(c.men>=0.5?'raised, about '+c.men.toFixed(1)+' mm (normal under 0.3 mm)':'normal height (about 0.2–0.3 mm)')+'.')}},
     {t:'Puncta and lid',f:function(){api.say('Puncta: '+{normal:'normal size, apposed to the globe',stenosed:'pinpoint (stenosed)',everted:'lower punctum everted, away from the tear lake',pouting:'lower punctum pouting and red'}[c.punct]+'. Lids: '+c.lid+'.')}},
     {t:'Dye disappearance (5 min)',on:st.fddt,f:function(){st.fddt=!st.fddt;if(st.fddt)api.say('Fluorescein dye disappearance at 5 minutes: '+(c.fddt==='normal'?'dye cleared (normal).':'dye retained in a high meniscus (delayed).'))}},
     {t:'Press over the sac',f:function(){st.press=2.5;api.say({none:'Pressure over the sac: nothing regurgitates.',mucoid:'Pressure over the sac: clear mucoid fluid regurgitates through the puncta.',mucopus:'Pressure over the sac: mucopus regurgitates through the puncta.',blood:'Pressure over the sac: firm mass; blood-stained fluid regurgitates.',pain:'Pressure over the sac: very tender; the patient pulls away.'}[c.ropl])}},
     {t:'Press along the canaliculus',f:function(){st.press=2.5;api.say(c.can==='granules'?'Pressure along the lower canaliculus: yellow gritty granules and pus come out of the punctum.':'Pressure along the canaliculus: nothing comes out.')}}]});
    R.push({l:'Lids and tears',b:[{t:'Close eyes gently',on:st.closeE,f:function(){st.closeE=!st.closeE;if(st.closeE)api.say('Closure: '+(c.gap?'lagophthalmos of '+c.gap+' mm':'complete')+'. Bell’s phenomenon: '+c.bell+'. Blink: '+c.blink+'.')}},
     {t:'Lid laxity',f:function(){api.say('Lower lid distraction: '+c.dist+'; snap-back: '+c.snap+'.')}},
     {t:'Tear film',f:function(){api.say('Tear break-up time: '+c.tbut+'. Schirmer (no anaesthetic): '+c.schirmer+'.')}},
     {t:'Lashes',f:function(){api.say('Lashes: '+c.lashes+'.')}},
     {t:'Jones I',f:function(){api.say('Jones I (primary dye test, cotton bud under the inferior turbinate at 5 minutes): '+(c.j1==='pos'?'dye recovered (positive: physiologically patent).':'no dye (negative).'))}},
     {t:'Nose',f:function(){api.say('Anterior rhinoscopy / endoscopy: '+c.nose+'.')}}]})}
   else{
    if(!st.probe)R.push({l:'Syringing',b:[{t:'Lower punctum',on:st.p==='lower',f:function(){st.p='lower';st.s=0;st.flow=null}},{t:'Upper punctum',on:st.p==='upper',f:function(){st.p='upper';st.s=0;st.flow=null}},
     {t:'Anaesthetic drop',on:st.anaes,f:function(){st.anaes=true}},{t:'Dilate punctum',on:st.dil,f:function(){st.dil=true;api.say('Punctum dilated with a Nettleship dilator (vertical, then horizontal).')}},
     {t:'Pull lid laterally',on:st.pull,f:function(){st.pull=!st.pull}},
     {t:'Push saline',cls:'pri',dis:st.s<0.5,f:function(){var r=result(st);st.res=r;st.flow={t:0,f:r.f,col:r.col};api.say('Syringing via the '+st.p+' punctum: '+(feel(st)?feel(st)+' ':'')+r.t);if(c.block==='partial')st.jones2=true}},
     {t:'Jones II',dis:!st.flow,f:function(){api.say(c.j2==='na'?'Jones II is done only when Jones I is negative and the system is patent or partly patent.':'Jones II (syringing after Jones I): '+(c.j2==='pos'?'fluorescein-stained saline recovered from the nose (positive: dye had entered the sac).':'clear saline recovered (negative: dye never entered the sac).'))}},
     {t:'Start again',f:function(){st.s=0;st.flow=null}}]});
    R.push({l:'Probing',b:[{t:st.probe?'Probe in use (Bowman 0)':'Probe (under anaesthesia)',on:st.probe,f:function(){if(!c.infant){api.say('Probing does not cure acquired nasolacrimal duct obstruction in adults; syringing gives the diagnosis.');return}st.probe=true;st.s=0;st.rot=false;st.s2=0;st.pop=false;st.push2=0;st.flow=null;api.say('Bowman probe 0 in the upper punctum; the baby is under general anaesthesia.')}},
     st.probe?{t:'Pull lid laterally',on:st.pull,f:function(){st.pull=!st.pull}}:null,
     st.probe?{t:'Rotate probe 90° down',on:st.rot,dis:st.s<capS(st)-0.1,f:function(){st.rot=true;api.say('Probe rotated 90° against the brow and passed down the nasolacrimal duct, slightly backwards and laterally.')}}:null,
     st.probe?{t:'Irrigate with fluorescein',dis:!st.pop,f:function(){st.flow={t:0,f:'throat',col:'clear',dye:true};api.say('Fluorescein irrigated through the system is recovered from the nose with suction: patent.')}}:null]})}
   return R}
  function down(p,st,api){if(!p)return;st.drag=true;return move(p,st,api)}
  function move(p,st,api){if(!p||!st.drag||st.view!=='sys')return;var c=st.c;
   if(c.noSyr&&!st.probe){st.drag=false;api.say(c.noSyr);return true}
   if(c.infant&&!st.probe){st.drag=false;api.say('Syringing is not done in an awake infant. The diagnosis is clinical; probing is done under anaesthesia.');return true}
   if(c.block==='punctum'&&!st.dil&&!st.probe){st.drag=false;api.say('The punctum is too small for the cannula. Dilate it first.');return true}
   if(st.probe&&st.rot){var q=proj(NLDP,p),T=q.d/K,cap=st.pop?plen(NLDP)/K:plen(NLDP)/K-1.6;var nv=clamp(T,st.s2-1.2,st.s2+1.2);
    if(nv>cap&&!st.pop){st.push2+=Math.max(0,nv-cap);st.s2=cap;if(st.push2>2.2){st.pop=true;api.say('A "give" as the probe passes through the membrane at the valve of Hasner.');return true}if(st.lastFeel!=='m'){st.lastFeel='m';api.say('Resistance low in the duct: the membranous obstruction. Push gently.');return true}return}
    st.s2=Math.max(0,nv);return}
   var P=path(st),q2=proj(P,p),T2=q2.d/K;if(q2.dist>60)return;var ns=clamp(T2,st.s-1.2,st.s+1.2);
   if(ns>2.3&&!st.pull&&st.s<=2.3){st.s=2.3;if(st.lastFeel!=='pull'){st.lastFeel='pull';api.say('Pull the lid laterally to straighten the canaliculus before turning the cannula horizontal; otherwise you may make a false passage.');return true}return}
   var cp=capS(st);if(ns>=cp-0.06){st.s=cp;var f=feel(st);if(f&&st.lastFeel!==f){st.lastFeel=f;api.say(f);return true}return}
   st.s=Math.max(0,ns)}
  function up(p,st){st.drag=false}
  function tick(st,dt){if(st.flow)st.flow.t+=dt;if(st.press>0)st.press-=dt}
  function drawSys(x,st){var c=st.c;x.fillStyle='#10161e';x.fillRect(0,0,W,H);
   // eye outline (right eye from the front)
   x.fillStyle='#e9e1d6';x.beginPath();x.moveTo(60,150);x.bezierCurveTo(120,70,240,70,296,146);x.bezierCurveTo(240,212,120,214,60,150);x.fill();
   x.fillStyle='#5a3a22';x.beginPath();x.arc(178,146,50,0,6.283);x.fill();x.fillStyle='#080808';x.beginPath();x.arc(178,146,17,0,6.283);x.fill();
   x.strokeStyle='#7a4a34';x.lineWidth=3;x.beginPath();x.moveTo(60,150);x.bezierCurveTo(120,70,240,70,296,146);x.bezierCurveTo(240,212,120,214,60,150);x.stroke();
   // bone, nose
   x.fillStyle='#3a3f48';x.fillRect(384,90,10,230);opdLabel(x,'bone (lacrimal fossa)',398,104);
   x.fillStyle='#4b3640';x.beginPath();x.moveTo(380,330);x.quadraticCurveTo(440,300,520,318);x.quadraticCurveTo(470,348,390,345);x.closePath();x.fill();opdLabel(x,'inferior turbinate',440,312);
   x.strokeStyle='#5d6878';x.lineWidth=2;x.beginPath();x.moveTo(372,360);x.lineTo(590,360);x.stroke();opdLabel(x,'nasal floor',500,376);
   // drainage tubes
   function tube(P,w,col){x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();P.forEach(function(q,k){k?x.lineTo(q.x,q.y):x.moveTo(q.x,q.y)});x.stroke()}
   [PATH.lower.slice(0,4),PATH.upper.slice(0,4)].forEach(function(P){tube(P,9,'#b77a7a');tube(P,5,'#f0c4c0')});
   x.fillStyle='#b77a7a';x.beginPath();x.roundRect?x.roundRect(356,112,28,92,12):x.rect(356,112,28,92);x.fill();x.fillStyle='#f0c4c0';x.beginPath();x.roundRect?x.roundRect(360,116,20,84,9):x.rect(360,116,20,84);x.fill();
   tube(NLDP.slice(1),12,'#b77a7a');tube(NLDP.slice(1),7,'#f0c4c0');
   x.strokeStyle='#d8c9a0';x.lineWidth=3;x.beginPath();x.moveTo(296,146);x.lineTo(384,146);x.stroke();x.strokeStyle='rgba(216,201,160,.7)';x.lineWidth=1;x.beginPath();x.moveTo(330,62);x.lineTo(340,144);x.stroke();opdLabel(x,'medial canthal tendon',300,58);
   x.fillStyle='#401818';[LP,UP].forEach(function(q){x.beginPath();x.arc(q.x,q.y,3.2,0,6.283);x.fill()});
   opdLabel(x,'upper punctum',UP.x-6,UP.y-24,'right');opdLabel(x,'lower punctum',LP.x-8,LP.y+30,'right');opdLabel(x,'lacrimal sac',406,170);opdLabel(x,'nasolacrimal duct',388,262);opdLabel(x,'valve of Hasner',300,352);opdLabel(x,'canaliculi',300,214);opdLabel(x,'to throat →',520,300);
   // flow
   if(st.flow){var f=st.flow,col=f.dye?'rgba(120,255,110,.95)':COL[f.col],P=path(st),tip=at(P,st.s*K),lines=[];
    var back=P.slice(0).reverse();var tipBack=[tip].concat(back.filter(function(q){return Math.hypot(q.x-tip.x,q.y-tip.y)>3&&(q.x<tip.x+1)}));
    var other=st.p==='lower'?PATH.upper:PATH.lower;var oth=[tip,{x:360,y:172}].concat(other.slice(0,4).reverse());
    if(f.f==='throat'||f.f==='partial')lines.push([tip].concat(THROAT));
    if(f.f==='same')lines.push(tipBack);if(f.f==='other'||f.f==='partial')lines.push(oth);
    lines.forEach(function(L){var len=plen(L);for(var k=0;k<26;k++){var d=((f.t*90+k*len/26)%len);if(f.t*90<d)continue;var q=at(L,d);x.fillStyle=col;x.beginPath();x.arc(q.x,q.y,2.6,0,6.283);x.fill()}
     var end=L[L.length-1];if(f.t*90>len&&end.x<300){x.fillStyle=col;for(var j=0;j<5;j++){x.beginPath();x.arc(end.x-6-j*3,end.y+((f.t*40+j*9)%60),2.4,0,6.283);x.fill()}}})}
   // instrument
   var P2=path(st);if(st.view==='sys'){var t2=at(P2,st.s*K);
    if(st.probe&&st.rot){var q=at(NLDP,st.s2*K);x.strokeStyle='#cfd6de';x.lineWidth=3;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-8,10);x.stroke()}
    else{var dx=t2.dx||0,dy=t2.dy||1;var bx=t2.x-dx*220,by=t2.y-dy*220;if(st.s<2.2){bx=t2.x;by=st.p==='upper'?t2.y-220:t2.y+220}
     x.strokeStyle=st.probe?'#cfd6de':'#b9c3cf';x.lineWidth=st.probe?3:4;x.beginPath();x.moveTo(t2.x,t2.y);x.lineTo(bx,by);x.stroke();if(!st.probe){x.fillStyle='#8996a6';x.beginPath();x.arc(bx,by,7,0,6.283);x.fill()}}
    var lbl=st.probe?(st.rot?(st.pop?'Probe through the valve of Hasner':'Probe in the duct: '+st.s2.toFixed(0)+' mm'):'Probe: '+st.s.toFixed(1)+' mm'):'Cannula tip: '+st.s.toFixed(1)+' mm from the punctum';opdLabel(x,lbl,12,22)}
   opdLabel(x,'Right eye, schematic, not to scale. Drag the tip along the canaliculus.',12,H-10)}
  function drawFace(x,st){var c=st.c;x.fillStyle='#c48c6c';x.fillRect(0,0,W,H);
   var s=11,ox=220,oy=190;var sk=x.createRadialGradient(330,180,30,330,200,420);sk.addColorStop(0,'#d9a886');sk.addColorStop(1,'#bb8564');x.fillStyle=sk;x.fillRect(0,0,W,H);
   x.fillStyle='rgba(70,42,26,.85)';x.beginPath();x.moveTo(40,58);x.quadraticCurveTo(200,10,410,52);x.quadraticCurveTo(220,34,40,72);x.fill();
   x.strokeStyle='rgba(120,70,45,.35)';x.lineWidth=5;x.beginPath();x.moveTo(470,40);x.quadraticCurveTo(460,200,500,330);x.stroke();
   var E={up:4.5,lo:5.2,gx:0,gy:0,pupil:3.4,crease:7,puncta:true,punctumR:c.punct==='stenosed'?0.12:(c.punct==='pouting'?0.45:0.3),pout:c.punct==='pouting',lowerOut:c.out,meniscus:st.fddt?(c.fddt==='normal'?0.12:0.55+c.men*0.3):c.men*0.55,dye:st.fddt,red:c.red,closed:st.closeE,gap:c.gap};
   var g=opdEye(x,ox,oy,s,'R',E);var sx=g.ic+30,sy=g.icY+30;
   if(c.sac==='acute'){var rg=x.createRadialGradient(sx,sy,6,sx,sy,90);rg.addColorStop(0,'rgba(215,70,60,.85)');rg.addColorStop(1,'rgba(215,70,60,0)');x.fillStyle=rg;x.beginPath();x.arc(sx,sy,90,0,6.283);x.fill();x.fillStyle='rgba(245,220,170,.8)';x.beginPath();x.arc(sx,sy+2,7,0,6.283);x.fill()}
   if(c.sac==='mass'){var mg=x.createRadialGradient(sx-6,sy-30,4,sx,sy-18,40);mg.addColorStop(0,'rgba(240,205,180,.9)');mg.addColorStop(1,'rgba(160,100,75,0)');x.fillStyle=mg;x.beginPath();x.ellipse(sx,sy-18,30,40,0,0,6.283);x.fill()}
   if(st.press>0){var col={mucoid:'rgba(245,245,235,.95)',mucopus:'rgba(235,205,90,.95)',blood:'rgba(190,30,30,.95)'}[c.ropl]||(c.can==='granules'?'rgba(240,200,60,1)':null);
    if(col){var pl=g.lo(0.08);x.fillStyle=col;x.beginPath();x.ellipse(pl.x-4,pl.y+(c.out||0)*s+4,7,5,0,0,6.283);x.fill();if(c.can==='granules'){x.fillStyle='rgba(200,150,30,1)';[[-8,6],[-2,9],[-12,10]].forEach(function(d){x.beginPath();x.arc(pl.x+d[0],pl.y+d[1],2.2,0,6.283);x.fill()})}}
    x.fillStyle='rgba(235,200,180,.6)';x.beginPath();x.arc(sx,sy,16,0,6.283);x.fill()}
   if(c.infant){opdLabel(x,'Infant: lashes crusted with mucoid discharge',12,22);x.fillStyle='rgba(240,235,200,.85)';for(var k=0;k<7;k++){var p=g.up(0.2+k*0.09);x.beginPath();x.arc(p.x,p.y-10,3,0,6.283);x.fill()}}
   if(st.fddt){x.fillStyle='rgba(20,30,90,.18)';x.fillRect(0,0,W,H);opdLabel(x,'Fluorescein 2% in both eyes, 5 minutes later (cobalt blue light)',12,H-30)}
   opdLabel(x,'Right eye; nose to your right',12,H-10)}
  function draw(x,st){if(st.view==='sys')drawSys(x,st);else drawFace(x,st)}
  opdShell(root,{W:W,H:H,cases:C,init:init,tools:tools,draw:draw,down:down,move:move,up:up,tick:tick,lock:function(st){return st.view==='sys'},
   hint:'Use the tests again (meniscus, dye, pressure over the sac, syringing), then choose again.',
   note:'Right eye. Examine the patient, then switch to the drainage system to syringe (or probe the infant). A teaching model; drawings are original and not to scale.'})};

 /* ---------- Ptosis and lid examination ---------- */
 M.ptosis=function(root){
  var W=600,H=420;
  function E0(o){var d={mrd1:4,mrd2:5,lf:15,browX:0,browLift:0,hb:0,crease:8,lag:'normal',pL:3.2,pD:5.5,apr:null,phen:0.5,fat:0,ice:0,jaw:0,hood:0,sshape:0,gy0:0,gx0:0,mot:1,lowerUp:0,fw:28,tele:0,heringDrop:0,fixed:false};for(var k in o)d[k]=o[k];return d}
  function C0(o){var d={bell:'good: the eyes roll up on closure',orb:'strong',mot:'full in all directions; no diplopia',palp:'nothing abnormal felt in the lid',cogan:false,wrinkle:0};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Right lid has dropped over a few years',c:C0({R:E0({mrd1:1,lf:14,crease:11,phen:2.2,browLift:1.5}),L:E0({mrd1:3.4,lf:15,crease:8.5,heringDrop:1.2,browLift:1}),wrinkle:0.6}),
   h:'Woman, 72. Right upper lid gradually lower for 3 years, worse since cataract surgery; she lifts her brows to see. Measure MRD1 and levator function, then try phenylephrine 2.5% in the right eye.',
   steps:[{q:'What type of ptosis is this?',o:['Involutional (aponeurotic) ptosis','Congenital myogenic ptosis','Myasthenic ptosis','Third nerve palsy'],a:0,e:'Acquired in an older patient, good levator function (14 mm), a high skin crease (levator aponeurosis dehiscence) and no fatigue.',w:{1:'Congenital ptosis has poor levator function and lid lag on downgaze.',2:'There is no fatigue or variability.',3:'Eye movements and pupils are normal.'}},
    {q:'What did lifting the right lid (or phenylephrine) show in the left eye?',o:['The left lid fell (Hering’s law): bilateral surgery may be needed or the left lid will drop after the right is corrected','Nothing','The left pupil dilated','The left eye turned out'],a:0,e:'Equal innervation to both levators: when one lid is lifted, the effort falls and the other lid drops.'},
    {q:'Management?',o:['Phenylephrine raised the lid about 2 mm, so a posterior approach (Müller muscle–conjunctival resection) is suitable; otherwise anterior levator advancement','Frontalis sling','Observation only, never surgery','Botulinum toxin'],a:0,e:'A frontalis sling is for poor levator function.'}],
   find:['Right MRD1 about 1 mm; left about 3.5 mm.','Levator function good (14–15 mm).','High skin crease on the right (11 mm).','Phenylephrine 2.5%: right lid rises about 2 mm.','Hering’s law: left lid drops when the right is lifted.']},
  {t:'Boy with a droopy lid since birth',c:C0({R:E0({mrd1:0.5,lf:4,browX:3,browLift:3.5,hb:1.2,crease:0,lag:'cong'}),L:E0({mrd1:4,lf:14,crease:7,browLift:0.5}),wrinkle:0.8}),
   h:'Boy, 4. Right upper lid has drooped since birth; he tilts his chin up and wrinkles his forehead. Hold the brow when you measure levator function. Look down too.',
   steps:[{q:'What is the diagnosis?',o:['Congenital (simple myogenic) ptosis','Involutional ptosis','Marcus Gunn jaw-winking','Horner syndrome'],a:0,e:'Present from birth, poor levator function (about 4 mm), an absent skin crease and lid lag on downgaze (the poorly developed muscle cannot relax).',w:{1:'Involutional ptosis has good levator function and a high crease.',2:'The lid does not move with the jaw.',3:'Pupils are equal.'}},
    {q:'Why must you hold the brow when measuring levator function?',o:['Frontalis action lifts the lid and inflates the reading','To stop blinking','To see the pupil','It is not necessary'],a:0,e:'Without the brow fixed, this boy seemed to have 7 mm of excursion instead of 4 mm.'},
    {q:'Management?',o:['Check for amblyopia (refraction, occlusion of the axis, astigmatism); frontalis sling (levator function 4 mm or less), timed earlier if the lid covers the visual axis','Levator advancement through the skin crease','Müller muscle resection','No need to check vision'],a:0,e:'Levator resection suits fair function (5 mm or more); a sling for poor function.'}],
   find:['Right MRD1 about 0.5 mm.','Levator function 4 mm with the brow held (about 7 mm if not).','Absent skin crease.','Lid lag in downgaze (right lid higher than the left).','Brow raised and forehead wrinkled (frontalis overaction).']},
  {t:'Lid that jumps up when she feeds',c:C0({R:E0({mrd1:4,lf:14,crease:7}),L:E0({mrd1:1.5,lf:8,crease:4,jaw:4}),mot:'full; no strabismus'}),
   h:'Girl, 3. Left lid droops; her mother noticed it “winks” upwards when she sucks a bottle or chews. Open the mouth and move the jaw to the side.',
   steps:[{q:'What is the diagnosis?',o:['Marcus Gunn jaw-winking ptosis','Congenital myogenic ptosis without synkinesis','Third nerve palsy','Myasthenia'],a:0,e:'The ptotic lid rises when the jaw opens or moves to the opposite side: aberrant connection between the trigeminal (pterygoid) and levator nerve supply.',w:{1:'Look at the lid while the jaw moves.',2:'Movements and pupils are normal.',3:'There is no fatigue.'}},
    {q:'What else should you check?',o:['Amblyopia, strabismus (including double elevator palsy) and anisometropia','Hearing','Thyroid function','Blood sugar'],a:0,e:'Amblyopia is common with congenital ptosis.'},
    {q:'Management if the wink and ptosis are significant?',o:['Levator excision (to remove the wink) with a frontalis sling, often bilateral for symmetry; mild cases are observed','Levator advancement alone (the wink stays)','Botulinum toxin to the jaw','Müller muscle resection'],a:0,e:'Many children learn to control the wink as they grow.'}],
   find:['Left MRD1 about 1.5 mm; levator function 8 mm.','The left lid rises about 4 mm when the mouth opens or the jaw moves.']},
  {t:'Small droop and a small pupil after neck pain',c:C0({R:E0({mrd1:2.2,lf:14,crease:8,lowerUp:1,pL:3,pD:4,apr:{pD:5.8,lid:1.5},phen:1.8}),L:E0({mrd1:4,lf:15,crease:8,pL:3.6,pD:6.4,apr:{pD:6.4,lid:0}}),mot:'full; no diplopia'}),
   h:'Man, 44. Noticed his right lid slightly lower 5 days ago after severe right-sided neck pain while lifting at the gym. Compare the pupils in bright and dim light. Apraclonidine 0.5% is available.',
   steps:[{q:'What is the diagnosis?',o:['Right Horner syndrome','Right third nerve palsy','Physiological anisocoria with involutional ptosis','Adie tonic pupil'],a:0,e:'Mild ptosis (1–2 mm) with the lower lid raised (“upside-down ptosis”), a smaller right pupil, anisocoria greater in dim light, and reversal with apraclonidine (the denervated pupil dilates and the lid rises).',w:{1:'Third nerve palsy gives a large pupil, marked ptosis and restricted movements.',2:'Physiological anisocoria does not increase in the dark and has no ptosis.',3:'An Adie pupil is larger and reacts poorly to light.'}},
    {q:'Why is this urgent?',o:['Painful acute Horner syndrome suggests carotid artery dissection, a stroke risk: same-day CT or MR angiography of the head and neck','It is not urgent','Risk of angle closure','It means myasthenia'],a:0,e:'Other causes: apical lung tumour (Pancoast), neck surgery or trauma, cluster headache; in children, neuroblastoma.'},
    {q:'How does apraclonidine work here?',o:['Denervated muscle becomes supersensitive to its weak alpha-1 action: the Horner pupil dilates and the lid rises, reversing the anisocoria','It constricts the normal pupil','It blocks noradrenaline reuptake','It paralyses the sphincter'],a:0,e:'Cocaine 10% (no dilation of the Horner pupil) is the older test; hydroxyamphetamine localises the lesion.'}],
   find:['Right MRD1 about 2 mm; levator function normal.','Right lower lid raised by about 1 mm.','Right pupil smaller; anisocoria greater in dim light.','Apraclonidine: right pupil dilates and the lid rises (reversal).']},
  {t:'Sudden complete droop and a severe headache',c:C0({R:E0({mrd1:4,lf:15,crease:8}),L:E0({mrd1:-4,lf:1,crease:0,gx0:4,gy0:-2,pL:7,pD:7.2,fixed:true,mot:0.3}),mot:'left eye: cannot adduct, elevate or depress (down and out at rest); right normal',bell:'right good; left eye cannot elevate'}),
   h:'Woman, 55. Sudden severe headache this morning, then her left lid closed completely. When she lifts it she sees double. Lift the left lid to look at the eye and pupil.',
   steps:[{q:'What is the diagnosis?',o:['Left pupil-involving third nerve palsy','Left Horner syndrome','Myasthenia','Left involutional ptosis'],a:0,e:'Complete ptosis, the eye down and out, inability to adduct, elevate or depress, and a large unreactive pupil.',w:{1:'Horner gives mild ptosis and a small pupil.',2:'Myasthenia never affects the pupil.',3:'Involutional ptosis does not move the eye or the pupil.'}},
    {q:'What is the immediate step?',o:['Emergency CT angiography (or MRA) for a posterior communicating artery aneurysm','Review in a week','Ptosis surgery','Check blood sugar and send home'],a:0,e:'A painful pupil-involving third nerve palsy is an aneurysm until proved otherwise; rupture can be fatal.'},
    {q:'Why should ptosis surgery wait in a third nerve palsy?',o:['Many recover partly over 6 months, and lifting the lid early exposes the diplopia; surgery (and strabismus surgery) only after stable measurements','It never needs surgery','The lid is too thick','Surgery causes aneurysm rupture'],a:0,e:'Aberrant regeneration (the lid rising on adduction or downgaze) can appear during recovery.'}],
   find:['Left complete ptosis.','Left eye down and out; cannot adduct, elevate or depress.','Left pupil 7 mm, does not react.']},
  {t:'Lids droop by evening; double vision on and off',c:C0({R:E0({mrd1:1.6,lf:12,crease:8,fat:2.6,ice:2.4}),L:E0({mrd1:3,lf:14,crease:8,fat:1,ice:0.8}),cogan:true,orb:'weak: you can open her closed eyes easily',mot:'variable; diplopia after sustained gaze'}),
   h:'Woman, 32. Lids droop more in the evening and after reading; intermittent double vision. Pupils normal. Ask her to look up for 60 seconds, then try an ice pack for 2 minutes.',
   steps:[{q:'What is the diagnosis?',o:['Ocular myasthenia gravis','Involutional ptosis','CPEO','Horner syndrome'],a:0,e:'Variable ptosis with fatigue on sustained upgaze, a Cogan lid twitch, improvement with ice, weak orbicularis and normal pupils.',w:{1:'Involutional ptosis does not vary or fatigue.',2:'CPEO is slowly progressive and symmetrical, without variability.',3:'Pupils are equal.'}},
    {q:'What does the ice pack test show?',o:['Cooling improves neuromuscular transmission: an improvement of 2 mm or more supports myasthenia','It tests the levator nerve','It shows Horner syndrome','It is a test for thyroid eye disease'],a:0,e:'Rest and ice tests are simple bedside tests; serology and electrophysiology confirm.'},
    {q:'Next steps?',o:['Acetylcholine receptor (and MuSK) antibodies, single-fibre EMG, CT chest for thymoma, thyroid tests; neurology referral; pyridostigmine; warn about breathing or swallowing difficulty','Ptosis surgery now','Frontalis sling','No investigations'],a:0,e:'About half of ocular cases become generalised, mostly within 2 years.'}],
   find:['Right MRD1 1.5 mm, left 3 mm; levator function fair to good.','Fatigue: the lids fall after 60 s of upgaze; Cogan lid twitch.','Ice pack: right lid rises more than 2 mm.','Weak orbicularis; normal pupils.']},
  {t:'Both lids slowly lower over 10 years',c:C0({R:E0({mrd1:1,lf:6,crease:6,mot:0.3}),L:E0({mrd1:1.2,lf:6,crease:6,mot:0.3}),bell:'poor: the eyes barely roll up on closure',orb:'weak',mot:'reduced in all directions, symmetrically; no diplopia',wrinkle:0.9}),
   h:'Man, 38. Both lids have dropped slowly over 10 years; no double vision. Raises his brows and tilts his head back. A cousin has a similar problem. Check eye movements and Bell’s phenomenon.',
   steps:[{q:'What is the diagnosis?',o:['Chronic progressive external ophthalmoplegia (CPEO)','Bilateral involutional ptosis','Myasthenia','Bilateral third nerve palsy'],a:0,e:'Slowly progressive, symmetrical ptosis with reduced levator function and limited eye movements in all directions without diplopia, weak orbicularis and poor Bell’s phenomenon: a mitochondrial myopathy.',w:{1:'Involutional ptosis has good levator function and full movements.',2:'There is no fatigue or variability.',3:'Pupils are normal and there is no diplopia.'}},
    {q:'Which test must not be missed?',o:['ECG: heart block in Kearns–Sayre syndrome (with pigmentary retinopathy, onset before 20) can be fatal','Chest X-ray','Thyroid scan','Skull X-ray'],a:0,e:'Also look at the fundus for pigmentary retinopathy; genetics or muscle biopsy (ragged red fibres) confirm.'},
    {q:'How do you approach surgery?',o:['Cautiously: undercorrect (for example a frontalis sling) because poor Bell’s phenomenon and weak closure risk exposure keratopathy','Maximal levator resection','Never operate','Müller muscle resection with full correction'],a:0,e:'Lubricants and night-time protection after surgery.'}],
   find:['Bilateral symmetrical ptosis; levator function about 6 mm.','Eye movements limited in all directions; no diplopia.','Poor Bell’s phenomenon; weak orbicularis.']},
  {t:'Baby girl with small, narrow eyes',c:C0({R:E0({mrd1:0,lf:3,crease:0,fw:21,tele:3,browLift:2.5}),L:E0({mrd1:0.2,lf:3,crease:0,fw:21,tele:3,browLift:2.5}),bpes:true,wrinkle:0.7}),
   h:'Girl, 2. Narrow eyes since birth; her father has the same look. She tilts her head back and raises her brows. Look at the width of the fissures and the inner corners.',
   steps:[{q:'What is the diagnosis?',o:['Blepharophimosis–ptosis–epicanthus inversus syndrome (BPES)','Simple congenital ptosis','Marcus Gunn jaw-winking','CPEO'],a:0,e:'Four features: short horizontal fissures (blepharophimosis), bilateral ptosis with poor levator function, epicanthus inversus (a fold rising from the lower lid) and telecanthus; autosomal dominant (FOXL2).',w:{1:'Simple ptosis has normal fissure width and no telecanthus.',2:'No jaw-related movement.',3:'CPEO starts later and limits eye movements.'}},
    {q:'What should the family be told about this girl’s health?',o:['Type I BPES is linked to premature ovarian insufficiency: genetic counselling and endocrine follow-up','Nothing else is linked','It causes deafness','It causes heart disease'],a:0,e:'Type II affects the eyelids only.'},
    {q:'Management?',o:['Treat amblyopia; staged surgery: medial canthoplasty for telecanthus and epicanthus, then frontalis sling for the ptosis (or ptosis first if the visual axis is blocked)','Levator advancement alone','Wait until adulthood for any treatment','Müller muscle resection'],a:0,e:'Levator function is poor, so a sling is needed.'}],
   find:['Horizontal fissures about 21 mm (short).','Bilateral ptosis, levator function about 3 mm.','Telecanthus and epicanthus inversus.','Brows raised (frontalis).']},
  {t:'“My left lid is drooping”',c:C0({R:E0({mrd1:7,lf:16,crease:9,lag:'cong'}),L:E0({mrd1:3.6,lf:15,crease:8}),mot:'mild restriction of elevation in the right eye',palp:'right eye resists gentle pressure (retropulsion)'}),
   h:'Woman, 38. Says her left eyelid has been drooping for 4 months, and her eyes feel gritty. Lost weight and feels anxious. Look at both lids in primary gaze and downgaze.',
   steps:[{q:'What is the explanation?',o:['Right upper lid retraction from thyroid eye disease (the left lid is normal: pseudoptosis)','Left involutional ptosis','Left Horner syndrome','Left myasthenic ptosis'],a:0,e:'The left MRD1 is normal; the right lid is retracted (MRD1 about 7 mm, sclera visible above the limbus) with lid lag on downgaze.',w:{1:'Left MRD1 and levator function are normal.',2:'The pupils are equal and the lower lid is normal.',3:'There is no fatigue.'}},
    {q:'What sign confirms the lid problem?',o:['Lid lag on downgaze (von Graefe sign) on the right','Lid rising with jaw movement','Fatigue on upgaze','Small pupil'],a:0,e:'Also check proptosis, motility, the optic nerve and the Clinical Activity Score.'},
    {q:'Management?',o:['Thyroid function and antibodies, stop smoking, lubricants and selenium for mild active disease; lid surgery only when stable; do not operate on the normal left lid','Left ptosis surgery','Frontalis sling','Botulinum to the left lid'],a:0,e:'Pseudoptosis: treat the other eye’s cause (retraction, hypotropia, enophthalmos).'}],
   find:['Right MRD1 about 7 mm with superior scleral show; left MRD1 normal.','Lid lag on downgaze on the right.','Right eye resists retropulsion; mild restriction of elevation.']},
  {t:'Heavy upper lids blocking the top of his vision',c:C0({R:E0({mrd1:3.4,lf:14,crease:7,hood:2.4}),L:E0({mrd1:3.6,lf:14,crease:7,hood:2.6}),palp:'thin skin, no mass; fat pads medially'}),
   h:'Man, 66. Both upper lids feel heavy; he cannot see the top shelf and his eyes tire by evening. Lift the excess skin to see the lid margin.',
   steps:[{q:'What is the cause?',o:['Dermatochalasis (excess upper lid skin) with a normal lid margin position: pseudoptosis','Bilateral involutional ptosis','CPEO','Myasthenia'],a:0,e:'With the skin fold lifted, the lid margins are at a normal height (MRD1 about 3.5 mm) and levator function is good.',w:{1:'The margins are at a normal height once the skin is lifted.',2:'Levator function and movements are normal.',3:'No fatigue.'}},
    {q:'How do you document that it affects function?',o:['Visual fields with and without the excess skin taped up (superior field improves), plus photographs','Schirmer test','Hertel exophthalmometry','Tensilon test'],a:0,e:'Also check the brow: brow ptosis can add to the hooding.'},
    {q:'Management?',o:['Upper lid blepharoplasty (with brow lift if the brow has dropped); combine with ptosis repair only if the margin is also low','Frontalis sling','Müller muscle resection','Nothing helps'],a:0,e:'Check for dry eye before surgery.'}],
   find:['Skin fold hangs over the lid margin.','Lifting the skin: MRD1 about 3.5 mm both sides; levator function 14 mm.']},
  {t:'Boy with an S-shaped left lid',c:C0({R:E0({mrd1:4,lf:14,crease:7}),L:E0({mrd1:2,lf:9,crease:5,sshape:2.6,ocDrop:1.2}),palp:'left upper lid thick, soft, with “bag of worms” cords; café-au-lait patches on the trunk',mot:'full'}),
   h:'Boy, 8. The outer part of his left upper lid droops and looks swollen, slowly increasing for 2 years. Feel the lid.',
   steps:[{q:'What is the likely cause?',o:['Plexiform neurofibroma of the lid (neurofibromatosis type 1): mechanical ptosis','Congenital myogenic ptosis','Chalazion','Capillary haemangioma'],a:0,e:'An S-shaped lid with lateral droop and a soft thick lid with cords (“bag of worms”) in a child with café-au-lait spots.',w:{1:'Congenital ptosis is present from birth with a straight lid contour.',2:'A chalazion is a discrete nodule.',3:'Haemangiomas appear in infancy and are red or bluish.'}},
    {q:'What else should you examine in this eye?',o:['Iris (Lisch nodules), intraocular pressure (ipsilateral glaucoma), optic nerve (optic pathway glioma), and refraction for amblyopia','Only visual acuity','Corneal sensation only','Nothing else'],a:0,e:'Sphenoid wing dysplasia can cause pulsatile proptosis.'},
    {q:'Management?',o:['MRI of the orbit; NF1 clinic; treat amblyopia; debulking with ptosis surgery when needed; MEK inhibitors (selumetinib) for symptomatic inoperable plexiform neurofibromas','Frontalis sling only','Radiotherapy','Steroid injection'],a:0,e:'Recurrence after debulking is common.'}],
   find:['S-shaped left upper lid with lateral droop.','Thick soft lid with palpable cords.','Left MRD1 about 2 mm; levator function 9 mm.']}
  ];
  function init(st){st.view='face';st.g=0;st.brow=false;st.mouth='closed';st.dark=false;st.phen=false;st.apr=false;st.lift=null;st.fatT=0;st.fatDone=false;st.ice=false;st.close=false;st.skin=false;st.ce='R';st.rec={};st.chk=null;st.tw=0}
  function lid(st,e){var c=st.c,p=c[e],o=e==='R'?'L':'R';var tot=p.lf+(st.brow?0:p.browX),df=p.lag==='cong'?0.15:0.5;
   var g=st.g,cy=p.gy0+g*6*p.mot;var U=p.gy0+p.mrd1-(st.brow?p.hb:0);U+=g>0?g*tot*(1-df):g*tot*df;
   var fat=p.fat*Math.min(1,st.fatT/4);if(st.ice&&p.ice)fat=0;U-=fat;if(st.ice&&p.ice)U+=p.ice*(st.fatDone?0.4:1);
   if(st.tw>0&&c.cogan)U+=1.5*Math.sin(st.tw*Math.PI);
   if(st.phen===e)U+=p.phen;if(st.phen===o)U-=p.heringDrop;
   if(st.apr&&p.apr)U+=p.apr.lid;if(st.mouth!=='closed')U+=p.jaw;
   if(st.lift===o)U-=p.heringDrop;if(st.lift===e)U=cy+6.2;
   var lo=(p.gy0+st.g*6*p.mot*0.35-(p.mrd2-p.lowerUp));var pu=st.dark?(st.apr&&p.apr?p.apr.pD:p.pD):p.pL;
   return {up:U,lo:-lo-0.0,gx:p.gx0,gy:cy,pupil:pu,crease:p.crease?(p.crease+(U<p.mrd1?0:0)):0,hood:st.skin?0:p.hood,sshape:p.sshape,ocDrop:p.ocDrop||0,fw:p.fw,tele:p.tele,closed:st.close,reflex:true}}
  function tools(st,api){var c=st.c;return [
   {l:'View',b:[{t:'Both eyes',on:st.view==='face',f:function(){st.view='face'}},{t:'Close-up with ruler: right',on:st.view==='cu'&&st.ce==='R',f:function(){st.view='cu';st.ce='R'}},{t:'Close-up: left',on:st.view==='cu'&&st.ce==='L',f:function(){st.view='cu';st.ce='L'}}]},
   {l:'Gaze',b:[{t:'Look up',on:st.g===1,f:function(){st.g=1}},{t:'Straight ahead',on:st.g===0,f:function(){if(st.g===1&&st.fatT>=4&&c.cogan)st.tw=1;st.g=0}},{t:'Look down',on:st.g===-1,f:function(){st.g=-1}},
    {t:'Look up for 60 s',f:function(){st.g=1;st.fatT=0.01;st.fatDone=false;api.say('Sustained upgaze for 60 seconds (shown speeded up). Watch the lids, then bring the eyes back to primary.')}}]},
   {l:'Hands',b:[{t:'Hold the brow',on:st.brow,f:function(){st.brow=!st.brow}},{t:'Lift right lid',on:st.lift==='R',f:function(){st.lift=st.lift==='R'?null:'R'}},{t:'Lift left lid',on:st.lift==='L',f:function(){st.lift=st.lift==='L'?null:'L'}},
    {t:'Lift excess skin',on:st.skin,f:function(){st.skin=!st.skin}},{t:'Feel the lids',f:function(){api.say('Palpation: '+c.palp+'.')}}]},
   {l:'Tests',b:[{t:'Open mouth / jaw to the side',on:st.mouth!=='closed',f:function(){st.mouth=st.mouth==='closed'?'side':'closed'}},{t:'Dim light',on:st.dark,f:function(){st.dark=!st.dark}},
    {t:'Pupils',f:function(){var R=c.R,L=c.L;api.say('Pupils in '+(st.dark?'dim':'bright')+' light: right '+(st.dark?(st.apr&&R.apr?R.apr.pD:R.pD):R.pL)+' mm, left '+(st.dark?(st.apr&&L.apr?L.apr.pD:L.pD):L.pL)+' mm. '+(R.fixed||L.fixed?'The '+(R.fixed?'right':'left')+' pupil does not react to light.':'Both react to light.'))}},
    {t:'Phenylephrine 2.5% right',on:st.phen==='R',f:function(){st.phen=st.phen==='R'?false:'R'}},{t:'Phenylephrine left',on:st.phen==='L',f:function(){st.phen=st.phen==='L'?false:'L'}},
    {t:'Apraclonidine both',on:st.apr,f:function(){st.apr=!st.apr;if(st.apr)api.say('Apraclonidine 0.5% in both eyes, 45 minutes later. Look at the pupils in dim light and the lids.')}},
    {t:'Ice pack 2 min',on:st.ice,f:function(){st.ice=!st.ice}},
    {t:'Close eyes (Bell’s, orbicularis)',on:st.close,f:function(){st.close=!st.close;if(st.close)api.say('Bell’s phenomenon: '+c.bell+'. Orbicularis: '+c.orb+'.')}},
    {t:'Eye movements',f:function(){api.say('Eye movements: '+c.mot+'.')}}]}]}
  function extra(st,api,pan){var c=st.c,box=el('div',{style:'margin:8px 0;padding:6px 0;border-top:1px solid rgba(127,127,127,.3);border-bottom:1px solid rgba(127,127,127,.3)'});box.appendChild(el('div',{'class':'ss-h'},'Record your measurements (mm)'));
   var t=el('table',{'class':'ss-t',style:'width:100%;font-size:13px'});t.innerHTML='<tr><th></th><th>Right</th><th>Left</th></tr>';var keys=[['mrd1','MRD1'],['lf','Levator function']];
   keys.forEach(function(k){var tr=el('tr');tr.appendChild(el('td',null,k[1]));['R','L'].forEach(function(e){var td=el('td');var inp=el('input',{type:'number',step:'0.5',style:'width:56px','aria-label':k[1]+' '+(e==='R'?'right':'left')});var id=k[0]+e;if(st.rec[id]!=null)inp.value=st.rec[id];inp.oninput=function(){st.rec[id]=inp.value===''?null:+inp.value};td.appendChild(inp);
     if(st.chk&&st.chk[id]){td.appendChild(el('span',{'class':st.chk[id].ok?'ss-good':'ss-bad',style:'margin-left:6px'},st.chk[id].ok?'✓':'✗'))}tr.appendChild(td)});t.appendChild(tr)});box.appendChild(t);
   var b=el('button',{'class':'ss-b',type:'button'},'Check my readings');b.onclick=function(){st.chk={};keys.forEach(function(k){['R','L'].forEach(function(e){var v=c[e][k[0]],u=st.rec[k[0]+e],tol=k[0]==='mrd1'?1:2,ok=u!=null&&(k[0]==='mrd1'&&v<0?u<=0:Math.abs(u-v)<=tol);st.chk[k[0]+e]={ok:ok,v:(k[0]==='mrd1'&&v<0?'reflex covered: record 0 or negative':'about '+v)}})});api.panel()};box.appendChild(b);
   box.appendChild(el('div',{'class':'ss-meta'},'A ✗ means your reading is off; the true values are in the signs at the end. Use the close-up ruler. MRD1 (primary gaze, brow relaxed): corneal light reflex to the upper lid margin. Levator function: lid margin in full downgaze to full upgaze, with the brow held.'));pan.appendChild(box)}
  function tick(st,dt){if(st.fatT>0&&st.fatT<4){st.fatT+=dt;if(st.fatT>=4){st.fatDone=true}}if(st.tw>0)st.tw=Math.max(0,st.tw-dt*2.5)}
  function face(x,st){var c=st.c,R=lid(st,'R'),L=lid(st,'L'),bR=st.brow?0:c.R.browLift,bL=st.brow?0:c.L.browLift;
   var r=opdFace(x,W,H,{cx:300,ey:150,s:4.8},{R:R,L:L,browR:bR,browL:bL,wrinkles:st.brow?0:c.wrinkle,mouth:st.mouth});
   if(c.bpes){x.strokeStyle='rgba(140,85,60,.75)';x.lineWidth=2;[['R',r.R],['L',r.L]].forEach(function(q){var g=q[1];x.beginPath();x.moveTo(g.ic,g.icY+14);x.quadraticCurveTo(g.ic+(q[0]==='R'?6:-6),g.icY,g.ic+(q[0]==='R'?2:-2),g.icY-12);x.stroke()})}
   if(st.lift){var g2=r[st.lift];x.fillStyle='rgba(225,180,150,.95)';x.beginPath();x.ellipse(g2.cx,g2.U-14,22,10,0,0,6.283);x.fill();opdLabel(x,'finger lifting the lid',g2.cx-50,g2.U-30)}
   if(st.brow){x.fillStyle='rgba(225,180,150,.95)';[-1,1].forEach(function(sg){x.beginPath();x.ellipse(300+sg*149,150-22*4.8,36,12,0,0,6.283);x.fill()});opdLabel(x,'thumbs holding the brows',230,40)}
   var lab=[];if(st.g)lab.push(st.g>0?'looking up':'looking down');if(st.fatT>0&&st.fatT<4)lab.push('sustained upgaze: '+Math.round(st.fatT/4*60)+' s');if(st.ice)lab.push('after ice pack');if(st.phen)lab.push('phenylephrine '+(st.phen==='R'?'right':'left'));if(st.apr)lab.push('apraclonidine');if(st.dark)lab.push('dim light');
   opdLabel(x,'Patient’s right',12,20);opdLabel(x,'Patient’s left',W-12,20,'right');if(lab.length)opdLabel(x,lab.join(' · '),12,H-12)}
  function closeup(x,st){var e=st.ce,P=lid(st,e),s=14,ox=W/2,oy=225;x.fillStyle='#0c0f14';x.fillRect(0,0,W,H);
   var sk=x.createRadialGradient(ox,oy,40,ox,oy,420);sk.addColorStop(0,'#dcab8a');sk.addColorStop(1,'#bf8a68');x.fillStyle=sk;x.fillRect(0,0,W,H);
   var by=oy-(14+(st.brow?0:st.c[e].browLift))*s;x.fillStyle='rgba(70,42,26,.88)';x.beginPath();x.moveTo(ox-200,by+40);x.quadraticCurveTo(ox,by-30,ox+210,by+30);x.quadraticCurveTo(ox,by-6,ox-200,by+58);x.fill();
   if(st.brow){x.fillStyle='rgba(225,180,150,.97)';x.beginPath();x.ellipse(ox,by+10,90,24,0,0,6.283);x.fill();opdLabel(x,'thumb fixing the brow',ox-60,by-20)}
   var g=opdEye(x,ox,oy,s,e,P);
   if(st.lift===e){x.fillStyle='rgba(225,180,150,.97)';x.beginPath();x.ellipse(g.cx,g.U-26,60,22,0,0,6.283);x.fill()}
   // ruler
   var rx=ox+(P.gx+7.2)*s,top=oy-15*s,bot=oy+10*s;x.fillStyle='rgba(250,250,240,.82)';x.fillRect(rx,top,26,bot-top);x.strokeStyle='#222';x.fillStyle='#222';x.font='10px sans-serif';
   for(var mm=0;mm<=25;mm++){var y=bot-mm*s;x.lineWidth=1;x.beginPath();x.moveTo(rx,y);x.lineTo(rx+(mm%5?7:13),y);x.stroke();if(mm%5===0)x.fillText(String(mm),rx+15,y+4)}
   opdLabel(x,(e==='R'?'Right':'Left')+' eye, close-up with a millimetre ruler',12,20);var lab=st.g?(st.g>0?'full upgaze':'full downgaze'):'primary gaze';opdLabel(x,lab+(st.brow?' · brow held':' · brow free'),12,H-12)}
  function draw(x,st){if(st.view==='cu')closeup(x,st);else face(x,st)}
  opdShell(root,{W:W,H:H,cases:C,init:init,tools:tools,extra:extra,draw:draw,tick:tick,
   hint:'Measure again (MRD1, levator function with the brow held), look at the pupils and try the tests, then choose again.',
   note:'Examiner’s view. Use the gaze buttons, hold the brow, lift a lid and try the tests; read MRD1 and levator function on the ruler in the close-up. A teaching model; drawings are original.'})};

 /* ---------- Lid lumps and lid position ---------- */
 M.lids=function(root){
  var W=600,H=400,S=12,OX=290,OY=205;
  function C0(o){var d={E:{},les:null,palp:'no lump felt',lashes:'normal lashes, none touching the eye',lax:'distraction 4 mm, brisk snap-back (normal)',stain:'no staining',nodes:'no preauricular or submandibular nodes',closure:'complete',pull:'the upper lid does not evert with a gentle upward pull',ev:'normal',evt:'tarsal conjunctiva smooth and pink'};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Painless lump in the upper lid for 3 weeks',c:C0({les:{type:'chalazion',lid:'U',t:0.55,d:4.2,r:3},palp:'firm, round, non-tender 6 mm nodule within the tarsal plate; the skin moves over it',ev:'granuloma',evt:'localised red, slightly raised area of the tarsal conjunctiva under the lump'}),
   h:'Woman, 28. A painless pea-sized lump in the right upper lid for 3 weeks; it was red and sore at first. Blepharitis for years.',
   steps:[{q:'What is the diagnosis?',o:['Chalazion (meibomian cyst)','Hordeolum externum (stye)','Basal cell carcinoma','Sebaceous gland carcinoma'],a:0,e:'A firm, painless nodule in the tarsus, away from the lash line, after a tender phase, in a patient with blepharitis: a lipogranuloma from a blocked meibomian gland.',w:{1:'A stye is acute, tender and points at the lash base.',2:'BCC is a pearly nodule with telangiectasia, usually on the lower lid.',3:'Consider sebaceous carcinoma if it recurs at the same site in an older patient.'}},
    {q:'First-line treatment?',o:['Warm compresses and lid massage for several weeks; treat blepharitis','Oral antibiotics','Excision biopsy at once','Topical steroids'],a:0,e:'Many settle in 1–2 months.'},
    {q:'If it persists?',o:['Incision and curettage through the conjunctiva, or intralesional triamcinolone; send tissue for histology if it is recurrent or atypical','Radiotherapy','Leave it forever','Antibiotic ointment for 6 months'],a:0,e:'Recurrent “chalazion” in an older adult needs histology to exclude sebaceous carcinoma.'}],
   find:['Firm, non-tender nodule in the tarsal plate, away from the margin.','Localised granuloma on the everted lid.']},
  {t:'Tender red spot on the lid margin',c:C0({les:{type:'stye',lid:'L',t:0.6,d:0.6,r:2.2},E:{red:0.25},palp:'tender, warm, localised swelling at the lash base with a yellow point',evt:'mild redness of the tarsal conjunctiva'}),
   h:'Man, 22. Two days of a painful red swelling on the right lower lid margin with a yellow head.',
   steps:[{q:'What is the diagnosis?',o:['Hordeolum externum (stye)','Chalazion','Molluscum contagiosum','Basal cell carcinoma'],a:0,e:'An acute, tender, pointing abscess of a lash follicle or its glands (Zeis or Moll), usually staphylococcal.',w:{1:'A chalazion is painless and in the tarsus, away from the lashes.',2:'Molluscum is a painless pearly umbilicated papule.',3:'BCC is slow and painless.'}},
    {q:'Management?',o:['Warm compresses; epilate the lash to let it drain; topical antibiotic if it discharges; oral antibiotics only if there is preseptal cellulitis','Incision through the conjunctiva at once','Oral steroids','Excision biopsy'],a:0,e:'Most drain and settle within a week.'},
    {q:'What would need urgent attention?',o:['Spreading lid swelling with fever, proptosis or restricted movements (orbital cellulitis)','A small yellow head','Mild tenderness','A second stye later'],a:0,e:'Check movements, vision and pupils if the lid is very swollen.'}],
   find:['Tender red swelling at the lash base with a yellow point.']},
  {t:'Slow-growing pearly lump with a crust',c:C0({les:{type:'bcc',lid:'L',t:0.28,d:2.4,r:3.2},E:{gapDn:[0.18,0.38]},palp:'firm, non-tender, fixed to the skin; edges rolled',lashes:'lashes lost over the lesion (madarosis)',nodes:'no nodes'}),
   h:'Man, 70, farmer. A small lump near the inner corner of the right lower lid for a year; it bleeds and crusts, then heals, then bleeds again.',
   steps:[{q:'What is the most likely diagnosis?',o:['Nodular basal cell carcinoma','Chalazion','Seborrhoeic keratosis','Xanthelasma'],a:0,e:'A pearly nodule with rolled edges, telangiectatic vessels, a central crust or ulcer and loss of lashes, on the lower lid of a sun-exposed older man.',w:{1:'A chalazion lies in the tarsus and does not ulcerate or remove lashes.',2:'Seborrhoeic keratosis is a stuck-on, greasy, warty plaque.',3:'Xanthelasma is a soft, flat yellow plaque.'}},
    {q:'Why does a lesion near the medial canthus worry you more?',o:['Medial canthal BCCs can spread deeply into the orbit and lacrimal system and recur more often','They are always benign','They respond to drops','They never recur'],a:0,e:'Also be suspicious of sclerosing (morphoeic) BCC, which has ill-defined edges.'},
    {q:'Management?',o:['Biopsy, then excision with histological margin control (frozen section or Mohs) and reconstruction; imaging if fixed or deep','Cryotherapy without biopsy','Observe for 5 years','Topical antibiotic'],a:0,e:'BCC rarely spreads to distant sites, but local invasion can be destructive.'}],
   find:['Pearly nodule with rolled edges and telangiectasia.','Central crust; loss of lashes over the lesion.','Lower lid, medial third.']},
  {t:'The same “chalazion” keeps coming back',c:C0({les:{type:'seb',lid:'U',t:0.55,d:0.8,r:3},E:{red:0.45,gapUp:[0.38,0.72]},palp:'firm, yellowish thickening of the upper lid, diffuse, non-tender',lashes:'lashes lost along the middle of the upper lid',ev:'yellow',evt:'yellow nodular mass in the tarsal conjunctiva, with surrounding injection',nodes:'a small firm preauricular node on the right'}),
   h:'Woman, 66. A “chalazion” in the right upper lid was incised three times in 2 years and has come back each time. The right eye has been red and irritable for months despite treatment for blepharitis.',
   steps:[{q:'What must you suspect?',o:['Sebaceous gland carcinoma','Recurrent chalazion','Chronic blepharitis only','Basal cell carcinoma'],a:0,e:'Recurrence at the same site in an older patient, a yellowish lid thickening, loss of lashes and a one-sided chronic blepharoconjunctivitis (pagetoid spread) are warning signs.',w:{1:'A chalazion should not recur at the same site three times.',2:'Blepharitis is usually bilateral and does not destroy lashes.',3:'BCC is a pearly nodule, usually lower lid.'}},
    {q:'What biopsy is needed?',o:['Full-thickness wedge biopsy of the lid, with conjunctival map biopsies for pagetoid spread','Superficial shave biopsy','Fine-needle aspiration only','No biopsy'],a:0,e:'Ask the pathologist to look for sebaceous carcinoma (lipid stains if needed).'},
    {q:'Management?',o:['Wide excision with margin control, reconstruction; examine and image regional nodes (sentinel node biopsy in some); exenteration if the orbit is invaded','Repeat incision and curettage','Topical steroids','Warm compresses'],a:0,e:'It is relatively common in South and East Asia and can metastasise.'}],
   find:['Diffuse yellowish upper lid thickening; loss of lashes.','Yellow tarsal mass on eversion.','Unilateral chronic conjunctival injection.','Preauricular node.']},
  {t:'Yellow patches near the inner corners',c:C0({les:{type:'xan'},palp:'soft, flat plaques',evt:'normal'}),
   h:'Woman, 45. Soft yellow patches above and below the inner corners of both eyes, slowly enlarging for 2 years. No symptoms.',
   steps:[{q:'What is the diagnosis?',o:['Xanthelasma palpebrarum','Sebaceous gland carcinoma','Basal cell carcinoma','Chalazion'],a:0,e:'Soft, flat, yellow plaques at the medial upper and lower lids, often bilateral.',w:{1:'Sebaceous carcinoma is a firm lid margin thickening with lash loss.',2:'BCC is a pearly nodule.',3:'A chalazion is a nodule in the tarsus.'}},
    {q:'What should you check?',o:['Fasting lipids, blood sugar and thyroid function; cardiovascular risk','Nothing','Chest X-ray','Lid biopsy in every case'],a:0,e:'About half have abnormal lipids; it is linked with a higher cardiovascular risk.'},
    {q:'Treatment, if she wants it removed?',o:['Excision, laser or chemical peel (trichloroacetic acid); warn about recurrence and scarring','Radiotherapy','Topical steroids','Oral antibiotics'],a:0,e:'Treatment is cosmetic.'}],
   find:['Soft yellow plaques at the medial upper and lower lids.']},
  {t:'Child with one red eye for 2 months',c:C0({les:{type:'mollus',lid:'L',t:0.5,d:0.4,r:1.2},E:{red:0.4},palp:'small, firm, painless, waxy papule',ev:'follicles',evt:'follicles in the lower fornix and on the tarsus (follicular conjunctivitis)'}),
   h:'Boy, 6. Right eye mildly red and irritable for 2 months; drops have not helped. Look closely at the lid margins.',
   steps:[{q:'What is the cause of the red eye?',o:['Molluscum contagiosum on the lid margin causing a chronic follicular conjunctivitis','Adenoviral conjunctivitis','Allergic conjunctivitis','Chalazion'],a:0,e:'A small pearly, umbilicated papule on the lid margin shedding virus into the tear film, with follicles on the same side.',w:{1:'Adenoviral infection does not last 2 months, and the lid lesion is the clue.',2:'Allergy itches and is bilateral with papillae.',3:'A chalazion is in the tarsus.'}},
    {q:'Treatment?',o:['Remove the lesion (curettage, shave or cryotherapy); the conjunctivitis then settles','Topical antibiotics','Topical steroids','Oral aciclovir'],a:0,e:'The conjunctivitis can take a few weeks to settle after removal.'},
    {q:'When should you think further?',o:['Many or large lesions in an adult: consider immunosuppression (HIV)','A single lesion in a child','After one week','Never'],a:0,e:'Molluscum is common and harmless in children.'}],
   find:['Pearly umbilicated papule on the lower lid margin.','Follicular conjunctivitis on the same side.']},
  {t:'Gritty, watery eye, lashes rubbing',c:C0({E:{lashDn:-1,red:0.35},palp:'lax lower lid',lashes:'lower lashes turned in against the cornea; the whole lid margin rolls in',lax:'distraction 9 mm, slow snap-back; the lid turns in more on forced closure',stain:'punctate staining of the inferior cornea'}),
   h:'Woman, 78. Right eye gritty and watery for months; better when she pulls the lower lid down.',
   steps:[{q:'What is the diagnosis?',o:['Involutional entropion of the lower lid','Trichiasis with a normal lid position','Ectropion','Distichiasis'],a:0,e:'The whole lower lid margin rolls inwards, the lid is lax, and it worsens on forced closure; the lashes rub the cornea.',w:{1:'In trichiasis the lid position is normal; only some lashes are misdirected.',2:'Ectropion turns the lid out.',3:'Distichiasis is an extra row of lashes from the meibomian orifices.'}},
    {q:'What causes it?',o:['Horizontal lid laxity, dehiscence of the lower lid retractors and overriding of the preseptal orbicularis','Scarring of the conjunctiva','Facial nerve palsy','Thyroid eye disease'],a:0,e:'Cicatricial entropion (trachoma, pemphigoid, chemical injury) has a different cause and repair.'},
    {q:'Management?',o:['Lubricants and taping or everting (Quickert) sutures for the short term; lateral tarsal strip with lower lid retractor reinsertion for a lasting repair','Epilation of all lashes every week','Botulinum toxin to the levator','Frontalis sling'],a:0,e:'Protect the cornea in the meantime; a bandage contact lens can help.'}],
   find:['Lower lid margin turned in; lashes on the cornea.','Lax lid (distraction 9 mm); worse on forced closure.','Inferior corneal staining.']},
  {t:'Lashes scratching the eye in an older woman from a village',c:C0({E:{lashUp:-1,red:0.35},lashes:'several upper lashes touching the cornea; the lid margin is slightly rounded',ev:'arlt',evt:'a white linear scar (Arlt line) across the upper tarsus, parallel to the margin; old follicle scars (Herbert pits) at the upper limbus',stain:'punctate staining and a faint superior corneal opacity'}),
   h:'Woman, 62, from a rural area where many relatives had “eye infections” as children. Constant grittiness in both eyes; she pulls out lashes with tweezers. Evert the upper lid.',
   steps:[{q:'What is the diagnosis?',o:['Trachomatous trichiasis (cicatricial trachoma)','Involutional entropion','Distichiasis','Blepharitis only'],a:0,e:'Upper lid lashes rubbing the cornea, tarsal scarring (Arlt line) and Herbert pits from repeated childhood Chlamydia trachomatis infection.',w:{1:'Involutional entropion usually affects the lower lid and has no tarsal scar.',2:'Distichiasis is congenital or follows chemical injury, without trachoma scars.',3:'Blepharitis does not cause tarsal scarring.'}},
    {q:'Why does it matter?',o:['Corneal abrasion, infection and scarring lead to blindness; trachoma is the leading infectious cause of blindness','It only causes cosmetic problems','It always settles alone','It causes cataract'],a:0,e:'The WHO SAFE strategy: Surgery, Antibiotics, Facial cleanliness, Environmental improvement.'},
    {q:'Treatment?',o:['Lid surgery: bilamellar tarsal rotation (or posterior lamellar tarsal rotation); epilation is a temporary measure for a few lashes','Topical steroids','Punctal plugs','Repeated epilation for life as the main treatment'],a:0,e:'Community azithromycin treats active infection.'}],
   find:['Upper lashes touching the cornea.','Arlt line on the everted upper lid; Herbert pits.','Corneal staining.']},
  {t:'Overweight man waking with sore, red eyes',c:C0({E:{red:0.4},palp:'soft, rubbery upper tarsal plate',ev:'papillae',evt:'diffuse velvety papillary reaction on the upper tarsus',pull:'the upper lid everts with a gentle upward pull (floppy eyelid)',lax:'upper lids very lax and stretchy',stain:'mild punctate staining'}),
   h:'Man, 52, overweight; snores and is sleepy in the day. Both eyes red and irritated, worse on waking, with mucous discharge. Pull the upper lid gently upwards.',
   steps:[{q:'What is the diagnosis?',o:['Floppy eyelid syndrome','Allergic conjunctivitis','Bacterial conjunctivitis','Trachoma'],a:0,e:'A rubbery, lax upper lid that everts with a gentle pull, a papillary conjunctivitis worse on waking (the lid everts against the pillow at night), in an obese man.',w:{1:'Allergy itches and the tarsus is not floppy.',2:'No purulent discharge.',3:'No tarsal scarring.'}},
    {q:'Which systemic condition is strongly linked?',o:['Obstructive sleep apnoea: arrange a sleep study','Thyroid eye disease','Diabetes insipidus','Sarcoidosis'],a:0,e:'Also linked with keratoconus, glaucoma and NAION.'},
    {q:'Management?',o:['Treat sleep apnoea (CPAP); eye shield or taping at night, lubricants; horizontal lid shortening (wedge resection or lateral tarsal strip) if it persists','Topical steroids long term','Ptosis surgery','Antibiotic ointment only'],a:0,e:'Sleeping on the other side helps too.'}],
   find:['Upper lid everts easily with a gentle pull.','Papillary reaction on the upper tarsus.','Lax, rubbery tarsal plate.']},
  {t:'Baby with a red swelling of the upper lid',c:C0({les:{type:'haem',lid:'U',t:0.48,d:4,r:5},E:{up:1.2},palp:'soft, compressible; it swells when she cries and blanches on pressure',lashes:'normal',evt:'normal'}),
   h:'Girl, 3 months. A red raised swelling of the right upper lid that appeared at 3 weeks and has grown quickly; the lid now covers half the pupil.',
   steps:[{q:'What is the diagnosis?',o:['Infantile (capillary) haemangioma','Rhabdomyosarcoma','Port-wine stain','Chalazion'],a:0,e:'A strawberry-red, soft, compressible lesion appearing in the first weeks, growing fast, swelling with crying.',w:{1:'Rhabdomyosarcoma is a rapidly growing firm mass in an older child, not a red surface lesion.',2:'A port-wine stain is flat and present at birth, and does not grow fast.',3:'A chalazion is a small firm nodule.'}},
    {q:'What is the main threat to the eye?',o:['Amblyopia from the lid covering the pupil or from astigmatism induced by pressure on the cornea','Cataract','Glaucoma in every case','Retinal detachment'],a:0,e:'Check refraction and fixation; patch if needed.'},
    {q:'Treatment?',o:['Oral propranolol (with paediatric assessment), plus amblyopia treatment; imaging if deep or orbital; most involute over years','Surgery in every case','Radiotherapy','Observe without checking vision'],a:0,e:'Periocular haemangiomas threatening vision are an indication for treatment.'}],
   find:['Red, raised, compressible upper lid lesion; swells with crying.','Lid covering part of the pupil.']},
  {t:'Lump that grew in 6 weeks with a central plug',c:C0({les:{type:'ka',lid:'L',t:0.66,d:3,r:3.4},E:{gapDn:[0.55,0.75]},palp:'firm dome with a central keratin-filled crater; not tender',nodes:'no nodes'}),
   h:'Man, 67, outdoor worker. A lump on the right lower lid appeared and grew quickly over 6 weeks.',
   steps:[{q:'What is the most likely diagnosis?',o:['Keratoacanthoma (squamous cell carcinoma must be excluded)','Chalazion','Molluscum contagiosum','Xanthelasma'],a:0,e:'A rapidly growing, firm dome with a central keratin plug in sun-exposed skin; it can look identical to a well-differentiated squamous cell carcinoma.',w:{1:'A chalazion is in the tarsus and does not have a keratin crater.',2:'Molluscum is small and umbilicated, mostly in children.',3:'Xanthelasma is a flat yellow plaque.'}},
    {q:'Management?',o:['Complete excision with margins for histology (it cannot be reliably told apart from SCC clinically)','Wait for it to regress','Topical antibiotics','Incision and curettage like a chalazion'],a:0,e:'Even though some regress, treat as SCC until histology says otherwise.'},
    {q:'Which feature would suggest squamous cell carcinoma spreading?',o:['Perineural spread (numbness, pain, double vision) and enlarged regional nodes','A central plug','Being on the lower lid','Rapid growth only'],a:0,e:'SCC can spread along nerves into the orbit and to nodes.'}],
   find:['Firm dome with a central keratin plug.','Rapid growth over weeks; lashes lost over it.']}
  ];
  function init(st){st.view='front';st.pull=false}
  function eyeParams(st){var c=st.c,E={up:4.3,lo:5,gx:0,gy:0,pupil:3.4,crease:7,puncta:true};for(var k in c.E)E[k]=c.E[k];if(st.view==='closed'){E.closed=true;E.gap=0}return E}
  function bump(x,px,py,r,c0,c1,c2){var g=x.createRadialGradient(px-r*0.3,py-r*0.35,r*0.1,px,py,r);g.addColorStop(0,c0);g.addColorStop(0.7,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,6.283);x.fill()}
  function lesion(x,st,g){var L=st.c.les;if(!L)return;
   if(L.type==='xan'){x.fillStyle='rgba(232,200,110,.8)';x.beginPath();x.ellipse(g.ic-50,g.icY-48,44,16,-0.15,0,6.283);x.fill();x.beginPath();x.ellipse(g.ic-38,g.icY+52,30,11,0.2,0,6.283);x.fill();return}
   var p=L.lid==='U'?g.up(L.t):g.lo(L.t),py=p.y+(L.lid==='U'?-1:1)*L.d*S,px=p.x,r=L.r*S;
   if(L.type==='chalazion'){bump(x,px,py,r*1.15,'rgba(235,190,160,1)','rgba(214,160,128,.95)','rgba(200,140,110,0)');x.strokeStyle='rgba(150,90,70,.35)';x.lineWidth=1.5;x.beginPath();x.arc(px,py+r*0.15,r*0.9,0.3,2.8);x.stroke()}
   if(L.type==='stye'){bump(x,px,py,r*1.6,'rgba(225,90,80,.95)','rgba(215,110,95,.7)','rgba(215,110,95,0)');x.fillStyle='rgba(250,225,120,1)';x.beginPath();x.arc(px,p.y+2,r*0.32,0,6.283);x.fill()}
   if(L.type==='bcc'){bump(x,px,py,r,'rgba(246,226,214,1)','rgba(232,196,182,.95)','rgba(205,150,130,.9)');x.strokeStyle='rgba(250,240,232,.9)';x.lineWidth=4;x.beginPath();x.arc(px,py,r*0.9,0,6.283);x.stroke();
    x.strokeStyle='rgba(200,40,50,.8)';x.lineWidth=1.2;for(var k=0;k<6;k++){var a=k*1.1;x.beginPath();x.moveTo(px+Math.cos(a)*r*0.85,py+Math.sin(a)*r*0.85);x.quadraticCurveTo(px+Math.cos(a+0.4)*r*0.55,py+Math.sin(a+0.4)*r*0.55,px+Math.cos(a+0.2)*r*0.3,py+Math.sin(a+0.2)*r*0.3);x.stroke()}
    x.fillStyle='rgba(110,45,35,.9)';x.beginPath();x.ellipse(px+2,py+1,r*0.32,r*0.24,0.3,0,6.283);x.fill()}
   if(L.type==='seb'){x.fillStyle='rgba(232,205,130,.75)';x.beginPath();for(var q=0;q<=20;q++){var tt=0.36+q*0.019,pp=g.up(tt);x[q?'lineTo':'moveTo'](pp.x,pp.y-1)}for(var q2=20;q2>=0;q2--){var t2=0.36+q2*0.019,p2=g.up(t2);x.lineTo(p2.x,p2.y-(2.4+0.8*Math.sin(q2))*S*Math.sin(Math.PI*q2/20))}x.closePath();x.fill()}
   if(L.type==='mollus'){bump(x,px,py,r,'rgba(252,245,235,1)','rgba(238,220,205,.95)','rgba(210,170,150,.8)');x.fillStyle='rgba(150,110,90,.8)';x.beginPath();x.arc(px,py,r*0.22,0,6.283);x.fill()}
   if(L.type==='haem'){x.fillStyle='rgba(205,30,50,.92)';for(var h=0;h<9;h++){var a2=h*0.7,rr=r*(0.45+0.15*Math.sin(h*2));x.beginPath();x.arc(px+Math.cos(a2)*r*0.45,py+Math.sin(a2)*r*0.35,rr,0,6.283);x.fill()}x.fillStyle='rgba(255,140,150,.35)';for(var h2=0;h2<30;h2++){x.beginPath();x.arc(px+Math.cos(h2)*r*0.7*Math.sin(h2*1.7),py+Math.sin(h2*1.3)*r*0.5,2.2,0,6.283);x.fill()}}
   if(L.type==='ka'){bump(x,px,py,r,'rgba(240,205,185,1)','rgba(225,175,150,.95)','rgba(200,140,115,.9)');x.fillStyle='rgba(245,235,190,1)';x.beginPath();x.arc(px,py,r*0.42,0,6.283);x.fill();x.strokeStyle='rgba(150,120,70,.8)';x.lineWidth=2;x.beginPath();x.arc(px,py,r*0.42,0,6.283);x.stroke()}}
  function evert(x,st){var c=st.c;x.fillStyle='#c48c6c';x.fillRect(0,0,W,H);var cx=W/2,cy=H/2+10;
   x.save();x.beginPath();x.moveTo(70,cy+60);x.bezierCurveTo(120,cy-120,480,cy-120,530,cy+60);x.closePath();x.clip();
   var tg=x.createLinearGradient(0,cy-100,0,cy+60);tg.addColorStop(0,'#d9786e');tg.addColorStop(1,'#e8a197');x.fillStyle=tg;x.fillRect(0,0,W,H);
   x.strokeStyle='rgba(170,40,40,.4)';x.lineWidth=1;for(var v=0;v<26;v++){var vx=90+v*17;x.beginPath();x.moveTo(vx,cy+60);x.bezierCurveTo(vx+6,cy,vx-6,cy-40,vx+4,cy-90);x.stroke()}
   var r=(function(s){return function(){s=(s*9301+49297)%233280;return s/233280}})(5+st.i);
   if(c.ev==='granuloma'){bump(x,cx+20,cy-20,34,'rgba(220,70,70,.95)','rgba(205,80,80,.6)','rgba(205,80,80,0)')}
   if(c.ev==='yellow'){bump(x,cx+10,cy-10,48,'rgba(240,215,120,.95)','rgba(225,195,110,.8)','rgba(220,150,120,0)');for(var k=0;k<8;k++){bump(x,cx-30+k*10,cy+(k%3)*8-20,10,'rgba(245,225,140,.95)','rgba(230,200,120,.7)','rgba(230,200,120,0)')}}
   if(c.ev==='arlt'){x.strokeStyle='rgba(250,250,245,.95)';x.lineWidth=4;x.beginPath();x.moveTo(120,cy+20);x.bezierCurveTo(240,cy+8,360,cy+8,480,cy+20);x.stroke();x.lineWidth=1.5;for(var a=0;a<14;a++){x.beginPath();x.moveTo(150+a*24,cy+10);x.lineTo(160+a*24,cy-20+(a%3)*6);x.stroke()}}
   if(c.ev==='papillae'){for(var p=0;p<420;p++){var px=90+r()*420,py=cy-90+r()*150;x.fillStyle='rgba(205,70,70,.55)';x.beginPath();x.arc(px,py,2.4,0,6.283);x.fill()}}
   if(c.ev==='follicles'){for(var f=0;f<40;f++){var fx=100+r()*400,fy=cy-70+r()*120;bump(x,fx,fy,5,'rgba(250,235,220,.95)','rgba(235,190,175,.6)','rgba(235,190,175,0)')}}
   x.restore();x.strokeStyle='#7a4a34';x.lineWidth=4;x.beginPath();x.moveTo(70,cy+60);x.bezierCurveTo(120,cy-120,480,cy-120,530,cy+60);x.stroke();
   x.strokeStyle='rgba(30,18,10,.9)';x.lineWidth=1.5;for(var lx=80;lx<520;lx+=8){if(c.E.gapUp&&lx>230&&lx<400)continue;x.beginPath();x.moveTo(lx,cy+62);x.lineTo(lx-2,cy+78);x.stroke()}
   opdLabel(x,st.pull?'Gentle upward pull on the upper lid: it everts on its own':'Upper lid everted: tarsal conjunctiva',12,22)}
  function draw(x,st){var c=st.c;if(st.view==='evert'){evert(x,st);return}
   var sk=x.createRadialGradient(OX,OY,30,OX,OY,420);sk.addColorStop(0,'#dcab8a');sk.addColorStop(1,'#bd8766');x.fillStyle=sk;x.fillRect(0,0,W,H);
   x.fillStyle='rgba(70,42,26,.88)';x.beginPath();x.moveTo(110,78);x.quadraticCurveTo(300,22,500,70);x.quadraticCurveTo(300,44,110,96);x.fill();
   var E=eyeParams(st);var g=opdEye(x,OX,OY,S,'R',E);lesion(x,st,g);
   if(c.E.lashDn===-1&&st.view==='front'){x.fillStyle='rgba(205,95,90,.6)';var p=g.lo(0.5);x.fillRect(p.x-70,p.y-1,140,0)}
   opdLabel(x,'Right eye; nose to your right',12,22);if(st.view==='closed')opdLabel(x,'Eyes gently closed',12,H-12)}
  function tools(st,api){var c=st.c;return [
   {l:'View',b:[{t:'Front',on:st.view==='front',f:function(){st.view='front';st.pull=false}},{t:'Evert upper lid',on:st.view==='evert'&&!st.pull,f:function(){st.view='evert';st.pull=false;api.say('Everted upper lid: '+c.evt+'.')}},{t:'Close eyes',on:st.view==='closed',f:function(){st.view='closed';api.say('Closure: '+c.closure+'.')}}]},
   {l:'Examine',b:[{t:'Feel the lump/lid',f:function(){api.say('Palpation: '+c.palp+'.')}},{t:'Lashes (loupe)',f:function(){api.say('Lashes: '+c.lashes+'.')}},{t:'Lid laxity',f:function(){api.say('Lid laxity: '+c.lax+'.')}},
    {t:'Fluorescein',f:function(){api.say('Fluorescein: '+c.stain+'.')}},{t:'Lymph nodes',f:function(){api.say('Lymph nodes: '+c.nodes+'.')}},
    {t:'Pull upper lid up',f:function(){if(/everts/.test(c.pull)){st.view='evert';st.pull=true}api.say('Upward pull: '+c.pull+'.')}}]}]}
  opdShell(root,{W:W,H:H,cases:C,init:init,tools:tools,draw:draw,
   hint:'Look again (feel the lesion, check the lashes, evert the lid), then choose again.',
   note:'Right eye. Look, feel, evert and test, then decide. A teaching model; lesions are original drawings, not photographs.'})};

 /* ---------- Orbit and proptosis ---------- */
 M.orbit=function(root){
  var W=600,H=400;
  function E0(o){var d={prop:16,dx:0,dy:0,mrd1:4,mrd2:5,lagDown:false,red:0,chem:0,swell:0,cork:false,pupil:3.4,mass:null};for(var k in o)d[k]=o[k];return d}
  function C0(o){var d={base:100,va:'6/6 both eyes',colour:'normal both eyes',pupils:'equal and reactive; no RAPD',mot:'full; no diplopia',retro:'normal resistance both sides',palp:'orbital rims smooth; no mass felt',bruit:'no bruit',valsalva:'no change',vitals:'afebrile; well',iop:'15 mmHg both eyes',fundus:'normal discs and maculae',cas:null,skin:'#dcab8a'};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Staring eyes, gritty and red',c:C0({R:E0({prop:23,mrd1:7,mrd2:6.5,lagDown:true,red:0.45,chem:0.35,swell:0.35}),L:E0({prop:21,mrd1:6,mrd2:6,lagDown:true,red:0.3,chem:0.2,swell:0.25}),mot:'painful upgaze; mild restriction of elevation in the right eye; diplopia on looking up',retro:'increased resistance both sides',va:'6/6 both eyes',iop:'19 mmHg in primary gaze, 25 mmHg in upgaze (right)',cas:'pain behind the eye, pain on eye movement, lid redness, lid swelling, conjunctival redness, chemosis: 6 of 7 items present (caruncle swelling absent)'}),
   h:'Woman, 41, smoker; hyperthyroidism treated 6 months ago. Both eyes staring, gritty and red for 3 months, aching behind the eyes; double vision looking up. Measure with the Hertel exophthalmometer (base 100 mm).',
   steps:[{q:'What is the diagnosis?',o:['Active, moderate-to-severe thyroid eye disease','Orbital cellulitis','Idiopathic orbital inflammation','Carotid-cavernous fistula'],a:0,e:'Bilateral (asymmetric) proptosis above 21 mm, lid retraction with lag, redness, chemosis, restriction and a Clinical Activity Score of 3 or more out of 7.',w:{1:'No fever, and it is bilateral and gradual.',2:'Idiopathic inflammation is usually acute, painful and one-sided; thyroid disease must be excluded first.',3:'No bruit or corkscrew vessels.'}},
    {q:'What does a Clinical Activity Score of 3 or more of 7 mean?',o:['The disease is active (inflamed) and likely to respond to immunosuppression','The disease is burnt out','Surgery is needed now','The thyroid is underactive'],a:0,e:'Items: spontaneous retrobulbar pain, pain on eye movement, lid redness, lid swelling, conjunctival redness, chemosis, caruncle swelling.'},
    {q:'Management?',o:['Stop smoking, restore normal thyroid function, lubricants; intravenous methylprednisolone (EUGOGO weekly regimen) for active moderate-to-severe disease (alternatives include mycophenolate, tocilizumab or teprotumumab); surgery only when inactive','Immediate decompression','Radioactive iodine alone without steroid cover','Ptosis surgery'],a:0,e:'Selenium helps mild active disease. Rehabilitative surgery order: decompression, then squint, then lids.'}],
   find:['Hertel: right 23 mm, left 21 mm (base 100).','Lid retraction and lid lag on downgaze.','Redness and chemosis; CAS 6/7.','Painful, restricted upgaze; IOP rises in upgaze.']},
  {t:'Thyroid eye disease and dimmer vision',c:C0({R:E0({prop:22,mrd1:5.5,mrd2:6,lagDown:true,red:0.3,chem:0.2,swell:0.3}),L:E0({prop:21,mrd1:5,mrd2:5.5,lagDown:true,red:0.2,swell:0.2}),va:'right 6/18, left 6/6',colour:'right eye reads 6 of 15 colour plates; reds look washed out',pupils:'right relative afferent pupillary defect',fundus:'right disc mildly swollen; left normal',mot:'restricted in all directions, more on the right',retro:'tight, increased resistance on the right',cas:'4 of 7 items'}),
   h:'Man, 63, diabetic smoker with thyroid eye disease for a year. Right vision has become dim and colours look faded over 3 weeks. Proptosis is only moderate.',
   steps:[{q:'What is the diagnosis?',o:['Dysthyroid (compressive) optic neuropathy','Cataract','Diabetic macular oedema','Corneal exposure'],a:0,e:'Reduced acuity, colour loss, a right RAPD and disc swelling in thyroid eye disease: the enlarged muscles compress the optic nerve at the orbital apex, often without marked proptosis.',w:{1:'Cataract does not cause an RAPD or colour loss of this kind.',2:'DMO does not cause an RAPD.',3:'Exposure causes staining, not an RAPD.'}},
    {q:'Which imaging finding supports it?',o:['Apical crowding by enlarged extraocular muscles on CT or MRI','A dilated superior ophthalmic vein','A lacrimal gland mass','Sinus opacification'],a:0,e:'Visual fields and colour vision help follow the response.'},
    {q:'Management?',o:['Urgent high-dose intravenous methylprednisolone; orbital decompression (medial wall and floor) if vision does not recover within 1–2 weeks','Observation','Lid surgery','Oral antibiotics'],a:0,e:'This is a sight-threatening emergency.'}],
   find:['Right acuity and colour reduced; right RAPD.','Right disc mildly swollen.','Muscle restriction; tight orbit on retropulsion.']},
  {t:'Child with a swollen eye and fever',c:C0({R:E0({prop:19,mrd1:0.5,red:0.55,chem:0.45,swell:1,dy:-1}),L:E0({prop:15}),va:'right 6/12, left 6/6',pupils:'no RAPD (check repeatedly)',mot:'painful, restricted in all directions on the right',vitals:'temperature 38.9 °C; blocked nose and runny for a week',retro:'right firm and tender',fundus:'normal'}),
   h:'Boy, 9. Cold for a week; for 2 days his right eye has been swollen, red and painful, with fever. Lift the lids gently to look at the eye and movements.',
   steps:[{q:'What is the diagnosis?',o:['Orbital (postseptal) cellulitis, usually from ethmoid sinusitis','Preseptal cellulitis','Allergic lid swelling','Thyroid eye disease'],a:0,e:'Lid swelling with proptosis, chemosis, painful restricted eye movements and reduced vision with fever: infection behind the orbital septum.',w:{1:'Preseptal cellulitis does not cause proptosis, chemosis or restricted movements.',2:'No itching; there is fever and pain.',3:'Acute, febrile, one-sided.'}},
    {q:'What must be done now?',o:['Admit; intravenous antibiotics; contrast CT of the orbits and sinuses; ENT review; check vision, colour and pupils every few hours','Oral antibiotics and review next week','Warm compresses only','Steroid drops'],a:0,e:'Complications: subperiosteal or orbital abscess, optic neuropathy, cavernous sinus thrombosis, meningitis and brain abscess.'},
    {q:'When is surgical drainage needed?',o:['A large subperiosteal or orbital abscess, worsening vision or RAPD, or no improvement in 24–48 hours','Never','Always on the first day','Only if fever lasts a week'],a:0,e:'Small medial subperiosteal abscesses in young children often settle with antibiotics.'}],
   find:['Right proptosis (Hertel 19 vs 15 mm), chemosis, lid swelling.','Painful restriction in all gazes.','Fever; recent upper respiratory infection.']},
  {t:'Swollen red lid after an insect bite',c:C0({R:E0({prop:15,mrd1:1,swell:0.9,red:0.1}),L:E0({prop:15}),va:'6/6 both eyes',mot:'full and painless',vitals:'temperature 37.6 °C; otherwise well',palp:'the lid is warm and tender; small bite mark at the brow'}),
   h:'Girl, 7. Insect bite at the right brow 2 days ago; now the lids are swollen and red. She can open the eye when asked.',
   steps:[{q:'What is the diagnosis?',o:['Preseptal (periorbital) cellulitis','Orbital cellulitis','Dacryoadenitis','Rhabdomyosarcoma'],a:0,e:'Swollen, red, tender lids with a white eye, no proptosis, full painless movements and normal vision.',w:{1:'There is no proptosis, chemosis or restriction.',2:'Dacryoadenitis swells the outer upper lid (S-shaped) over the lacrimal gland.',3:'A tumour grows over weeks and is not red and tender.'}},
    {q:'Management?',o:['Oral antibiotics (e.g. co-amoxiclav) with review in 24–48 hours; admit if the child is unwell, very young, or if signs of orbital spread appear','Intravenous antibiotics and CT for every case','No treatment','Steroids alone'],a:0,e:'Safety-net advice: return at once if the eye bulges, movements hurt or vision drops.'},
    {q:'Which finding would change your plan?',o:['Proptosis, painful or restricted movements, reduced vision or an RAPD','Lid redness','Mild fever','A bite mark'],a:0,e:'Those are signs of orbital cellulitis.'}],
   find:['Lid swelling and redness; white eye.','No proptosis; full painless movements; normal vision.']},
  {t:'Red bulging eye and a whooshing noise after a fall',c:C0({R:E0({prop:22,mrd1:5,red:0.7,chem:0.5,cork:true,swell:0.3}),L:E0({prop:16}),bruit:'a loud bruit over the right eye in time with the pulse; the patient hears it too',va:'right 6/12',iop:'right 32 mmHg with large ocular pulsation, left 15 mmHg',mot:'right sixth nerve palsy (cannot abduct)',retro:'pulsating',fundus:'right dilated tortuous veins and a few haemorrhages'}),
   h:'Man, 34. Motorbike fall with a head injury 3 weeks ago. Since then the right eye has become red and bulging, and he hears a whooshing noise in his head. Listen over the eye.',
   steps:[{q:'What is the diagnosis?',o:['Direct (high-flow) carotid-cavernous fistula','Thyroid eye disease','Orbital cellulitis','Conjunctivitis'],a:0,e:'After trauma: pulsatile proptosis, an orbital bruit, arterialised corkscrew episcleral vessels, chemosis, raised IOP and a sixth nerve palsy.',w:{1:'TED does not give a bruit or pulsation.',2:'No fever.',3:'Conjunctivitis does not cause proptosis or a bruit.'}},
    {q:'Why is the IOP raised?',o:['Raised episcleral venous pressure from arterial blood in the cavernous sinus and orbital veins','Angle closure from a cataract','Steroid response','Pupil block'],a:0,e:'CT shows an enlarged superior ophthalmic vein.'},
    {q:'Management?',o:['CT or MR angiography, then catheter angiography and endovascular closure by interventional neuroradiology; treat the IOP meanwhile','Observation for a year','Orbital decompression','Antibiotics'],a:0,e:'Low-flow (dural) fistulas in older women are milder and may close on their own.'}],
   find:['Right proptosis (22 vs 16 mm), pulsatile.','Corkscrew episcleral vessels, chemosis.','Orbital bruit; raised IOP with large pulsation.','Sixth nerve palsy.']},
  {t:'Slowly bulging eye in a middle-aged woman',c:C0({R:E0({prop:16}),L:E0({prop:20.5,mrd1:4.5,mrd2:5.5}),va:'right 6/6, left 6/9; left now needs +1.00 more for distance',fundus:'left choroidal folds at the posterior pole; disc normal',palp:'no mass felt; smooth retropulsion resistance on the left',retro:'increased resistance on the left',mot:'full'}),
   h:'Woman, 46. Her left eye has slowly become more prominent over 2 years; no pain, no redness. Recently her left distance glasses seem weaker.',
   steps:[{q:'What is the most likely diagnosis?',o:['Orbital cavernous venous malformation (cavernous haemangioma)','Thyroid eye disease','Lacrimal gland tumour','Orbital cellulitis'],a:0,e:'Slow, painless, axial proptosis in a middle-aged woman with a hyperopic shift and choroidal folds from a well-circumscribed intraconal mass.',w:{1:'No lid retraction or lag, and one-sided.',2:'The eye is pushed straight forward, not down and in.',3:'No pain, fever or redness.'}},
    {q:'Why has her refraction changed?',o:['The mass flattens the back of the globe (shorter axial length): hyperopic shift and choroidal folds','The lens has changed','The cornea has thinned','Accommodation spasm'],a:0,e:'Choroidal folds are horizontal light and dark lines at the posterior pole.'},
    {q:'Management?',o:['MRI of the orbit; observe if small and vision is normal; surgical excision if vision, field or the optic nerve is affected','Radiotherapy first','Biopsy through the conjunctiva','Steroids'],a:0,e:'These lesions are well encapsulated and usually shell out whole.'}],
   find:['Left axial proptosis (20.5 vs 16 mm), painless.','Hyperopic shift; choroidal folds.']},
  {t:'Eye pushed down and in by a painless lump',c:C0({R:E0({prop:16}),L:E0({prop:19,dx:-2.5,dy:-3,sshape:1.6}),palp:'firm, smooth, non-tender mass under the outer part of the left upper orbital rim',mot:'mildly restricted elevation and abduction on the left',va:'6/6 both eyes'}),
   h:'Man, 50. Over 18 months his left eye has moved down and towards the nose; the outer part of the upper lid looks full. No pain.',
   steps:[{q:'Where is the mass?',o:['In the lacrimal gland fossa (superotemporal orbit): likely pleomorphic adenoma','Intraconal space','Medial orbit','Orbital floor'],a:0,e:'Inferonasal displacement of the globe, an S-shaped upper lid and a firm mass under the superotemporal rim, growing slowly and painlessly for over a year.',w:{1:'An intraconal mass pushes the eye straight forward.',2:'A medial mass pushes the eye outwards.',3:'A floor mass pushes the eye up.'}},
    {q:'What is the key rule in managing a suspected pleomorphic adenoma?',o:['Excise it whole with its capsule (en bloc) without prior incisional biopsy, because spilling cells causes recurrence and malignant change','Always biopsy first','Treat with steroids','Radiotherapy first'],a:0,e:'CT shows a well-defined mass with smooth bony fossa expansion.'},
    {q:'Which features would suggest a malignant lacrimal tumour instead?',o:['Short history (months), pain, numbness and bone erosion on CT (e.g. adenoid cystic carcinoma)','Slow painless growth','A smooth fossa on CT','Normal vision'],a:0,e:'Adenoid cystic carcinoma spreads along nerves.'}],
   find:['Left eye displaced down and in.','S-shaped upper lid.','Firm, non-tender mass at the superotemporal rim.']},
  {t:'Toddler with a lump at the outer brow',c:C0({R:E0({prop:15,mass:'dermoid'}),L:E0({prop:15}),palp:'smooth, round, rubbery 12 mm mass at the outer end of the right brow, attached to the bone at the suture, not to the skin; non-tender',mot:'full',va:'fixes and follows well with each eye'}),
   h:'Boy, 2. A painless round lump at the outer end of the right brow, noticed since infancy and slowly bigger.',
   steps:[{q:'What is the diagnosis?',o:['Dermoid cyst at the frontozygomatic suture','Capillary haemangioma','Rhabdomyosarcoma','Chalazion'],a:0,e:'A smooth, firm, painless mass at the superotemporal rim, fixed to the bone at the frontozygomatic suture, present since infancy.',w:{1:'A haemangioma is red or bluish, soft and grows fast in the first months.',2:'Rhabdomyosarcoma grows over weeks and displaces the eye.',3:'A chalazion is in the lid tarsus.'}},
    {q:'What should you check before surgery?',o:['Imaging (CT or MRI) if the back edge is not felt, to look for a dumbbell extension through the bone','Biopsy first','Thyroid function','Nothing'],a:0,e:'Superficial typical ones may not need imaging.'},
    {q:'Management?',o:['Elective complete excision without rupturing the cyst (spilled keratin causes inflammation); or observe if small','Needle aspiration','Steroid injection','Radiotherapy'],a:0,e:'Ruptured dermoids cause a marked granulomatous reaction.'}],
   find:['Smooth, rubbery mass at the right frontozygomatic suture.','Fixed to bone, mobile under the skin; non-tender.']},
  {t:'Sudden painful bulging eye in a young woman',c:C0({R:E0({prop:16}),L:E0({prop:19.5,red:0.5,chem:0.3,swell:0.5}),mot:'painful; restricted abduction of the left eye (the medial rectus is tight)',vitals:'afebrile; well',retro:'tender',va:'6/6 both eyes',pupils:'no RAPD'}),
   h:'Woman, 29. Two days of severe pain around the left eye, worse on moving it, with redness and swelling. No fever. Thyroid tests last month were normal.',
   steps:[{q:'What is the most likely diagnosis?',o:['Idiopathic orbital inflammation (orbital myositis)','Orbital cellulitis','Thyroid eye disease','Carotid-cavernous fistula'],a:0,e:'Acute painful proptosis with redness and pain on movement, restriction in the field of the inflamed muscle (here the medial rectus), no fever and normal thyroid tests. CT shows an enlarged muscle including its tendon.',w:{1:'No fever or sinus disease.',2:'Thyroid tests are normal, and TED spares the tendon and is not this acutely painful.',3:'No bruit or pulsation.'}},
    {q:'What must be done before treating it as idiopathic?',o:['Exclude infection, thyroid eye disease, IgG4-related disease, sarcoidosis, granulomatosis with polyangiitis and lymphoma (bloods, imaging; biopsy if atypical or not responding)','Nothing: give steroids','Biopsy every case before any treatment','Start antibiotics only'],a:0,e:'It is a diagnosis of exclusion.'},
    {q:'Treatment?',o:['Oral corticosteroids (a rapid, dramatic response is typical) tapered over weeks; steroid-sparing agents or radiotherapy if it recurs','Surgical decompression','Antibiotics alone','Observation'],a:0,e:'Failure to respond quickly should prompt a biopsy.'}],
   find:['Left painful proptosis (19.5 vs 16 mm), redness, chemosis.','Pain on movement; restricted abduction.','No fever.']},
  {t:'Child whose eye bulged within a few weeks',c:C0({R:E0({prop:15}),L:E0({prop:21,dx:-1,dy:-2.5,red:0.25,swell:0.4,mrd1:3}),palp:'firm mass felt under the upper orbital rim, nasal half',mot:'left elevation restricted',va:'right 6/6, left 6/9',vitals:'well; no fever'}),
   h:'Girl, 7. Her left eye has bulged and been pushed down over 3 weeks; mild lid swelling, no fever, no injury.',
   steps:[{q:'What must you suspect?',o:['Rhabdomyosarcoma','Dermoid cyst','Orbital cellulitis','Capillary haemangioma'],a:0,e:'Rapidly progressive proptosis with displacement and a superior orbital mass in a child of about 7: the commonest primary orbital malignancy of childhood.',w:{1:'A dermoid grows slowly over years.',2:'No fever or sinus infection.',3:'Haemangiomas appear in infancy.'}},
    {q:'What is the next step?',o:['Urgent MRI and CT, then urgent biopsy for histology','Antibiotics and review','Observation','Steroids'],a:0,e:'Do not wait: these tumours double in size quickly.'},
    {q:'Treatment?',o:['Chemotherapy and radiotherapy under a paediatric oncology team (orbital disease has a good prognosis); exenteration rarely','Excision alone','Steroids','Observation'],a:0,e:'Also consider neuroblastoma metastasis (periorbital bruising) and leukaemia (chloroma).'}],
   find:['Left proptosis (21 vs 15 mm) over weeks, displaced down.','Firm superior orbital mass.','No fever.']},
  {t:'Eye bulges when he bends down',c:C0({R:E0({prop:15.5}),L:E0({prop:14}),valsalva:'on bending and holding the breath, the left eye bulges about 4 mm and he feels pressure; it settles when he sits up',mot:'full',va:'6/6 both eyes'}),
   h:'Man, 30. His left eye feels full and pushes forward when he bends to tie his shoes or lifts weights. At rest it looks normal, perhaps slightly sunken. Try the Valsalva test.',
   steps:[{q:'What is the diagnosis?',o:['Orbital varix (venous distensible malformation)','Thyroid eye disease','Carotid-cavernous fistula','Dermoid cyst'],a:0,e:'Intermittent proptosis with Valsalva, bending or straining; at rest the eye can even be slightly enophthalmic (fat atrophy).',w:{1:'TED does not vary with posture.',2:'No bruit or pulsation.',3:'A dermoid is a fixed mass.'}},
    {q:'How do you image it?',o:['CT or MRI with and without Valsalva (or prone), to show the distensible lesion; phleboliths on CT','Plain X-ray only','Ultrasound of the neck','No imaging needed'],a:0,e:'Images at rest can be normal.'},
    {q:'Management?',o:['Usually observation and advice to avoid straining; treat complications (thrombosis, haemorrhage, optic nerve compression) surgically or by embolisation in a specialist centre','Excision in every case','Steroids','Antibiotics'],a:0,e:'Surgery is difficult and can bleed.'}],
   find:['Hertel at rest: left 14 mm, right 15.5 mm.','Left eye bulges about 4 mm on Valsalva.']},
  {t:'“One eye looks bigger”',c:C0({R:E0({prop:19,mrd1:4.6,mrd2:5.6}),L:E0({prop:15.5}),va:'right 6/9 with −12.00 D, left 6/6 with −1.00 D',fundus:'right tilted disc, peripapillary atrophy, posterior staphyloma; left normal',mot:'full',retro:'normal and equal'}),
   h:'Student, 20. Friends say his right eye looks bigger. No pain or double vision. He wears glasses.',
   steps:[{q:'What is the likely explanation?',o:['Pseudoproptosis from a long, highly myopic right eye (axial length about 29 mm)','Thyroid eye disease','Orbital tumour','Carotid-cavernous fistula'],a:0,e:'A large globe sits further forward: the Hertel reading differs, but the orbit is normal (equal retropulsion, normal movements), and the right eye is highly myopic with a staphyloma.',w:{1:'No lid retraction, lag or redness.',2:'No displacement, no mass, normal retropulsion.',3:'No bruit or redness.'}},
    {q:'What else can make an eye look proptosed when it is not?',o:['Contralateral enophthalmos (old floor fracture), lid retraction, facial asymmetry','A small pupil','A cataract','Dry eye'],a:0,e:'Always compare biometry and look at the other side.'},
    {q:'What should be done?',o:['Confirm with biometry (axial length); no orbital imaging needed if everything else is normal; regular retinal checks for myopic complications','CT of the orbit','Steroids','Orbital decompression'],a:0,e:'Pathological myopia needs follow-up for retinal tears and choroidal neovascularisation.'}],
   find:['Hertel: right 19 mm, left 15.5 mm.','Right high myopia with staphyloma.','Normal retropulsion and movements.']}
  ];
  function init(st){st.view='face';st.val=false;st.lift=false;st.al=st.i%2?3:-3;st.rec={};st.chk=null}
  function eyeE(p,st){var big=st.val&&p===st.c.L&&/bulges/.test(st.c.valsalva);var pr=p.prop+(big?4:0),ex=Math.max(0,(pr-17)*0.22);
   return {up:(st.lift&&p.swell>0.6?4.5:p.mrd1),lo:p.mrd2+ex*0.6,gx:0,gy:0,pupil:p.pupil,crease:p.swell>0.6?0:7,red:p.red,sshape:p.sshape||0}}
  function face(x,st){var c=st.c,s=4.8,cx=300,ey=150,half=31*s;opdFace(x,W,H,{cx:cx,ey:ey,s:s},{skin:c.skin});
   [['R',-1],['L',1]].forEach(function(q){var p=c[q[0]],E=eyeE(p,st),ox=cx+q[1]*half+q[1]*p.dx*s*-1*-1,oy=ey-p.dy*s;ox=cx+q[1]*(half+p.dx*s*(-1));
    // dx: positive = temporal shift; for patient's R (viewer left) temporal = left (-), so x = cx - half - dx*s; for L: cx + half + dx*s
    ox=q[0]==='R'?cx-half-p.dx*s:cx+half+p.dx*s;
    var g=opdEye(x,ox,oy,s,q[0],E);
    if(p.chem){x.fillStyle='rgba(250,230,215,'+(0.35+0.4*p.chem)+')';x.beginPath();x.ellipse(ox,g.L-4,30*0.5*s,3.2*s*p.chem+3,0,Math.PI,0);x.fill()}
    if(p.cork){x.strokeStyle='rgba(190,20,30,.9)';x.lineWidth=1.6;for(var k=0;k<5;k++){var sx=ox+(k-2)*20,sy=oy+(k%2?14:-6);x.beginPath();x.moveTo(sx,sy);for(var j=0;j<8;j++)x.lineTo(sx+Math.sin(j*1.9)*5,sy+j*3*(k%2?-1:1));x.stroke()}}
    if(p.swell){var sw=p.swell;function puff(yc,rx,ry){var gg=x.createRadialGradient(ox,yc,2,ox,yc,rx);gg.addColorStop(0,'rgba(214,'+(120-35*sw)+','+(100-35*sw)+','+(0.25+0.5*sw)+')');gg.addColorStop(1,'rgba(214,130,105,0)');x.save();x.translate(0,0);x.fillStyle=gg;x.beginPath();x.ellipse(ox,yc,rx,ry,0,0,6.283);x.fill();x.restore()}
     puff(g.U-4*s*(st.lift?0.5:1),17*s,(5+4*sw)*s);if(sw>0.6&&!st.lift)puff(g.L+4*s,15*s,4*s)}
    if(p.mass==='dermoid'){var mx=ox-15*s,my=oy-13*s,mg=x.createRadialGradient(mx-4,my-4,2,mx,my,30);mg.addColorStop(0,'rgba(240,205,180,.95)');mg.addColorStop(1,'rgba(190,130,100,0)');x.fillStyle=mg;x.beginPath();x.arc(mx,my,30,0,6.283);x.fill()}
   });
   if(st.lift)opdLabel(x,'lids gently held open',12,H-30);if(st.val)opdLabel(x,'Valsalva: bending and holding the breath',12,H-12);opdLabel(x,'Patient’s right',12,20);opdLabel(x,'Patient’s left',W-12,20,'right')}
  function above(x,st){var c=st.c;x.fillStyle='#0c0f14';x.fillRect(0,0,W,H);var by=150;x.fillStyle='#c9946f';
   x.beginPath();x.moveTo(40,by-120);x.lineTo(560,by-120);x.lineTo(560,by);x.quadraticCurveTo(470,by+16,385,by+4);x.quadraticCurveTo(300,by+40,215,by+4);x.quadraticCurveTo(130,by+16,40,by);x.closePath();x.fill();
   x.strokeStyle='rgba(90,55,35,.8)';x.lineWidth=2;x.stroke();opdLabel(x,'brow and forehead (you are looking down from above and behind the patient)',40,by-128);
   x.fillStyle='#c9946f';x.beginPath();x.moveTo(282,by+30);x.lineTo(300,by+120);x.lineTo(318,by+30);x.fill();opdLabel(x,'nose',306,by+110);
   [['R',145],['L',455]].forEach(function(q){var p=c[q[0]],pr=p.prop+((st.val&&q[0]==='L'&&/bulges/.test(c.valsalva))?4:0),ty=by+(pr-12)*9,gy=ty-62;
    x.save();x.beginPath();x.rect(0,by+2,W,H);x.clip();x.fillStyle='#ece5da';x.beginPath();x.arc(q[1],gy,56,0,6.283);x.fill();
    x.fillStyle='#5a3a22';x.beginPath();x.ellipse(q[1],gy+48,26,10,0,0,Math.PI);x.fill();x.fillStyle='rgba(200,225,245,.55)';x.beginPath();x.ellipse(q[1],gy+52,28,10,0,0,Math.PI);x.fill();x.restore();
    x.strokeStyle='rgba(255,255,255,.5)';x.setLineDash([4,4]);x.beginPath();x.moveTo(q[1]-70,ty);x.lineTo(q[1]+70,ty);x.stroke();x.setLineDash([]);opdLabel(x,q[0]==='R'?'right cornea':'left cornea',q[1]-38,ty+22)});
   opdLabel(x,'Compare how far each cornea projects beyond the brow (worm’s-eye or bird’s-eye view).',12,H-12)}
  function hertel(x,st){var c=st.c;x.fillStyle='#1b222c';x.fillRect(0,0,W,H);x.fillStyle='#8b95a3';x.fillRect(30,40,540,18);opdLabel(x,'Hertel exophthalmometer, base '+c.base+' mm (bar)',36,34);
   [['R',40],['L',320]].forEach(function(q){var p=c[q[0]],ox=q[1],oy=90,w=240,h=230;x.fillStyle='#0f141a';x.fillRect(ox,oy,w,h);x.strokeStyle='#596473';x.strokeRect(ox,oy,w,h);
    var k=9,zx=ox+20;x.fillStyle='#e8ecf2';x.font='11px sans-serif';for(var mm=10;mm<=32;mm++){var X=zx+(mm-10)*k;x.strokeStyle='#e8ecf2';x.lineWidth=1;x.beginPath();x.moveTo(X,oy+40);x.lineTo(X,oy+40+(mm%5?8:16));x.stroke();if(mm%5===0)x.fillText(String(mm),X-6,oy+32)}
    var par=st.al*0.6,pr=p.prop+((st.val&&q[0]==='L'&&/bulges/.test(c.valsalva))?4:0),ax=zx+(pr-10)*k+par*k;
    x.fillStyle='#d8c9b4';x.beginPath();x.moveTo(ox,oy+140);x.lineTo(ax-60,oy+140);x.quadraticCurveTo(ax+4,oy+150,ax,oy+185);x.quadraticCurveTo(ax+4,oy+220,ax-60,oy+228);x.lineTo(ox,oy+228);x.fill();
    x.strokeStyle='#ff4a4a';x.lineWidth=2;var m1=ox+w-30,m2=m1+st.al*7;x.beginPath();x.moveTo(m1,oy+64);x.lineTo(m1,oy+120);x.stroke();x.beginPath();x.moveTo(m2,oy+70);x.lineTo(m2,oy+126);x.stroke();
    opdLabel(x,(q[0]==='R'?'Right':'Left')+' mirror: corneal apex against the scale',ox+6,oy+h-6);
    x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([3,3]);x.beginPath();x.moveTo(ax,oy+50);x.lineTo(ax,oy+185);x.stroke();x.setLineDash([])});
   opdLabel(x,st.al===0?'The two red lines overlap: no parallax. Read each apex on the scale.':'Parallax: move your eye until the two red lines overlap before reading.',30,H-40)}
  function draw(x,st){if(st.view==='above')above(x,st);else if(st.view==='hertel')hertel(x,st);else face(x,st)}
  function tools(st,api){var c=st.c;return [
   {l:'View',b:[{t:'Front',on:st.view==='face',f:function(){st.view='face'}},{t:'From above',on:st.view==='above',f:function(){st.view='above'}},{t:'Hertel',on:st.view==='hertel',f:function(){st.view='hertel'}}]},
   st.view==='hertel'?{l:'Your eye',b:[{t:'◀ Move left',f:function(){st.al=Math.max(-5,st.al-1)}},{t:'Move right ▶',f:function(){st.al=Math.min(5,st.al+1)}}]}:null,
   {l:'Look and feel',b:[{t:'Hold lids open',on:st.lift,f:function(){st.lift=!st.lift}},{t:'Eye movements',f:function(){api.say('Eye movements: '+c.mot+'.')}},{t:'Retropulsion',f:function(){api.say('Retropulsion: '+c.retro+'.')}},{t:'Feel the rims',f:function(){api.say('Palpation: '+c.palp+'.')}},{t:'Listen (bruit)',f:function(){api.say('Auscultation over the closed eye: '+c.bruit+'.')}},{t:'Valsalva',on:st.val,f:function(){st.val=!st.val;if(st.val)api.say('Valsalva: '+c.valsalva+'.')}}]},
   {l:'Function',b:[{t:'Vision',f:function(){api.say('Visual acuity: '+c.va+'.')}},{t:'Colour',f:function(){api.say('Colour vision: '+c.colour+'.')}},{t:'Pupils',f:function(){api.say('Pupils: '+c.pupils+'.')}},{t:'IOP',f:function(){api.say('IOP: '+c.iop+'.')}},{t:'Fundus',f:function(){api.say('Fundus: '+c.fundus+'.')}},{t:'Temperature',f:function(){api.say('General: '+c.vitals+'.')}},
    c.cas?{t:'Activity score (CAS)',f:function(){api.say('Clinical Activity Score: '+c.cas+'.')}}:null]}]}
  function extra(st,api,pan){var c=st.c,box=el('div',{style:'margin:8px 0;padding:6px 0;border-top:1px solid rgba(127,127,127,.3);border-bottom:1px solid rgba(127,127,127,.3)'});box.appendChild(el('div',{'class':'ss-h'},'Hertel readings (mm), base '+c.base));
   var row=el('div',{'class':'ss-row'});['R','L'].forEach(function(e){var inp=el('input',{type:'number',step:'0.5',style:'width:70px','aria-label':'Hertel '+(e==='R'?'right':'left')});if(st.rec[e]!=null)inp.value=st.rec[e];inp.oninput=function(){st.rec[e]=inp.value===''?null:+inp.value};row.appendChild(el('label',null,e==='R'?'Right':'Left'));row.appendChild(inp);
    if(st.chk)row.appendChild(el('span',{'class':st.chk[e].ok?'ss-good':'ss-bad'},st.chk[e].ok?'✓':'✗ (about '+st.chk[e].v+')'))});
   var b=el('button',{'class':'ss-b',type:'button'},'Check');b.onclick=function(){st.chk={};['R','L'].forEach(function(e){var v=c[e].prop,u=st.rec[e];st.chk[e]={ok:u!=null&&Math.abs(u-v)<=1,v:v}});api.panel()};row.appendChild(b);box.appendChild(row);
   box.appendChild(el('div',{'class':'ss-meta'},'Normal is about 12–20 mm (varies with ethnicity); a difference of more than 2 mm between the eyes is abnormal.'));pan.appendChild(box)}
  opdShell(root,{W:W,H:H,cases:C,init:init,tools:tools,extra:extra,draw:draw,
   hint:'Measure with the Hertel, look from above, check movements, vision, pupils and the other tests, then choose again.',
   note:'Look from the front and from above, measure with the Hertel exophthalmometer (remove parallax first), then test function. A teaching model; drawings are original.'})};

 /* ---------- Dry eye and ocular surface work-up ---------- */
 M.dryeye=function(root){
  var W=600,H=400,S=12,OX=300,OY=200;
  function C0(o){var d={tbut:12,sch:18,meib:'clear',stain:'none',grade:0,liss:0,sup:false,sens:'normal',osdi:'8 (normal)',osm:'296 mOsm/L both eyes',lid:'clean lid margins',red:0,men:0.3,coll:false,chal:false,sym:false,gap:0,meds:'none',other:''};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Burning, gritty eyes, worse by evening',c:C0({tbut:4,sch:14,meib:'paste',stain:'inferior',grade:1,red:0.2,lid:'thickened, rounded lid margins with telangiectasia; capped meibomian orifices',osdi:'34 (moderate)',osm:'312 mOsm/L right, 302 left'}),
   h:'Woman, 52, office worker. Both eyes burn and feel gritty, worse in the evening and in air conditioning; vision blurs and clears with blinking.',
   steps:[{q:'What type of dry eye is this?',o:['Evaporative dry eye from meibomian gland dysfunction','Aqueous-deficient dry eye (Sjögren)','Neurotrophic keratopathy','Exposure keratopathy'],a:0,e:'Short tear break-up time, a normal Schirmer test, capped glands expressing thick toothpaste-like secretion and lid margin telangiectasia.',w:{1:'The Schirmer test is normal and there is little conjunctival staining.',2:'Corneal sensation is normal.',3:'Closure is complete.'}},
    {q:'Which test best shows the problem?',o:['Tear break-up time and meibomian gland expression','Schirmer test alone','Corneal sensation','Hertel exophthalmometry'],a:0,e:'TFOS DEWS: symptoms (OSDI) plus a sign (TBUT under 10 s, raised or unequal osmolarity, or ocular surface staining).'},
    {q:'Management?',o:['Warm compresses and lid hygiene, lubricants (lipid-containing or perfluorohexyloctane), screen breaks and blinking; doxycycline or azithromycin for moderate disease; thermal pulsation or intense pulsed light where available','Punctal plugs first','Long-term topical steroids','Bandage contact lens'],a:0,e:'Treat associated rosacea; omega-3 supplements did not beat placebo in the DREAM trial.'}],
   find:['TBUT about 4 s.','Schirmer about 14 mm (normal).','Thick toothpaste-like meibum; capped glands, telangiectasia.','Mild inferior punctate staining.']},
  {t:'Dry eyes and a dry mouth',c:C0({tbut:5,sch:3,meib:'clear',stain:'inferior',grade:3,liss:3,men:0.1,red:0.25,osdi:'52 (severe)',other:'Dry mouth (needs water to swallow food), joint pains, salivary gland swelling in the past.',osm:'328 mOsm/L right, 316 left'}),
   h:'Woman, 48. Constant dry, sandy feeling in both eyes for a year, worse with fans; cannot cry properly. Also a dry mouth and aching joints.',
   steps:[{q:'What type of dry eye is this?',o:['Aqueous-deficient dry eye, likely Sjögren syndrome','Evaporative dry eye from meibomian gland dysfunction','Allergic conjunctivitis','Exposure keratopathy'],a:0,e:'A very low Schirmer test, a thin tear meniscus, marked interpalpebral lissamine green staining of the conjunctiva and corneal staining, with a dry mouth and joint pain.',w:{1:'The glands express clear oil; the tear volume is the problem.',2:'No itching or papillae.',3:'Closure is complete.'}},
    {q:'Which investigations confirm Sjögren syndrome?',o:['Anti-Ro (SSA) and anti-La (SSB) antibodies, ANA, rheumatoid factor; salivary flow; minor salivary gland biopsy; refer to rheumatology','Thyroid function only','CT of the orbit','Conjunctival swab'],a:0,e:'Sjögren carries a raised risk of lymphoma; follow-up is needed.'},
    {q:'Management?',o:['Preservative-free lubricants used often, gels at night; punctal plugs; anti-inflammatory drops (ciclosporin, short courses of mild steroid); autologous serum for severe disease; treat the systemic disease','Lid warm compresses alone','Oral antibiotics alone','Stop all drops'],a:0,e:'Moisture-chamber spectacles and humidifiers help.'}],
   find:['Schirmer about 3 mm (low); thin meniscus.','Marked lissamine staining of the interpalpebral conjunctiva.','Inferior corneal staining; TBUT short.']},
  {t:'Painless sore after shingles round the eye',c:C0({tbut:6,sch:10,meib:'clear',stain:'ped',grade:3,sens:'absent in the right cornea; normal in the left',red:0.3,osdi:'14 (mild): she has little discomfort',other:'Shingles around the right eye 1 year ago. Uses several drops a day from a chemist.'}),
   h:'Woman, 70. Right eye vision has blurred for 3 weeks; surprisingly little discomfort. Had shingles around this eye last year.',
   steps:[{q:'What is the diagnosis?',o:['Neurotrophic keratopathy with a persistent epithelial defect','Dry eye from meibomian gland dysfunction','Herpes simplex dendritic ulcer','Bacterial keratitis'],a:0,e:'An oval central epithelial defect with smooth rolled edges, absent corneal sensation and little pain after herpes zoster ophthalmicus.',w:{1:'MGD does not cause a large central defect or loss of sensation.',2:'Dendrites are branching with end bulbs.',3:'No infiltrate or discharge, and it is painless.'}},
    {q:'Which bedside test is key?',o:['Corneal sensation (cotton wisp or aesthesiometer), compared with the other eye','Schirmer test','Hertel','Jones test'],a:0,e:'Mackie stages: 1 punctate, 2 persistent epithelial defect, 3 ulcer (risk of melting and perforation).'},
    {q:'Management?',o:['Stop toxic and preserved drops; preservative-free lubricants; protect the surface (bandage lens, botulinum-induced ptosis, tarsorrhaphy, amniotic membrane); cenegermin where available; treat infection promptly','Topical steroids alone','Frequent topical anaesthetic drops','Observation'],a:0,e:'Topical anaesthetic abuse is itself a cause of neurotrophic ulcers.'}],
   find:['Central oval epithelial defect with rolled edges.','Absent corneal sensation in the right eye.','Little pain despite the defect.']},
  {t:'Morning grittiness after eyelid surgery',c:C0({tbut:8,sch:16,meib:'clear',stain:'band',grade:2,gap:2,red:0.2,osdi:'28 (moderate)',other:'Upper lid blepharoplasty 4 months ago; her husband says her eyes stay slightly open in sleep.'}),
   h:'Woman, 58. Both eyes very gritty on waking, improving during the day, since cosmetic upper lid surgery 4 months ago.',
   steps:[{q:'What is the cause?',o:['Exposure keratopathy from lagophthalmos','Evaporative dry eye from MGD','Sjögren syndrome','Allergic conjunctivitis'],a:0,e:'Incomplete closure (lagophthalmos about 2 mm) after blepharoplasty, with a horizontal band of staining across the lower cornea and symptoms worst on waking.',w:{1:'The glands are healthy.',2:'The Schirmer test is normal.',3:'No itching or papillae.'}},
    {q:'Which examination shows it?',o:['Ask the patient to close the eyes gently and measure the gap; check Bell’s phenomenon','Schirmer test','Jones test','Hertel'],a:0,e:'Nocturnal lagophthalmos also follows facial palsy and thyroid eye disease.'},
    {q:'Management?',o:['Lubricant gels by day and ointment at night, night-time taping or moisture goggles; surgical repair (skin graft, lid lengthening) if it persists','Punctal plugs alone','Steroid drops','Antibiotics'],a:0,e:'Mild lagophthalmos after blepharoplasty may improve over months with massage.'}],
   find:['Lagophthalmos about 2 mm on gentle closure.','Inferior horizontal band of corneal staining.','Symptoms worst on waking.']},
  {t:'Itchy lid margins and crusty lashes',c:C0({tbut:7,sch:15,meib:'cloudy',stain:'inferior',grade:1,coll:true,red:0.2,lid:'cylindrical “sleeves” (collarettes) around the base of many lashes; lid margin redness',osdi:'26 (moderate)'}),
   h:'Man, 64. Itchy lid margins and crusting at the base of the lashes for a long time, worse in the mornings; occasional loss of lashes.',
   steps:[{q:'What is the diagnosis?',o:['Demodex blepharitis','Staphylococcal blepharitis','Allergic conjunctivitis','Molluscum contagiosum'],a:0,e:'Cylindrical dandruff (collarettes) at the base of the lashes is characteristic of Demodex mites.',w:{1:'Staphylococcal blepharitis gives hard crusts and ulceration, not cylindrical sleeves.',2:'Allergy causes papillae and itchy conjunctiva rather than lash collarettes.',3:'Molluscum is a pearly papule.'}},
    {q:'How can you confirm it at the slit lamp?',o:['Epilate a lash and look at it under the microscope, or rotate the lash to see mites at its base','Schirmer test','Corneal sensation','Gonioscopy'],a:0,e:'Demodex is also linked to chalazia and rosacea.'},
    {q:'Treatment?',o:['Lotilaner 0.25% drops where available, or tea tree oil (terpinen-4-ol) lid wipes; lid hygiene; treat the face for rosacea','Antibiotic drops for a week','Steroid drops','Epilation of all lashes'],a:0,e:'Treat for several weeks to cover the mite life cycle.'}],
   find:['Collarettes (cylindrical dandruff) at the base of the lashes.','Lid margin redness; cloudy meibum.']},
  {t:'Glaucoma patient with red, sore eyes',c:C0({tbut:5,sch:12,meib:'cloudy',stain:'diffuse',grade:2,red:0.5,meds:'latanoprost, timolol and brimonidine, all preserved with benzalkonium chloride, for 6 years',osdi:'40 (severe)'}),
   h:'Man, 71, on three glaucoma drops for 6 years. Both eyes red, burning and stinging after every drop, getting worse.',
   steps:[{q:'What is the most likely cause?',o:['Toxic keratoconjunctivitis from preserved glaucoma drops (benzalkonium chloride)','Bacterial conjunctivitis','Uveitis','Allergy to pollen'],a:0,e:'Diffuse punctate staining, a red eye and stinging with drops in a patient using several preserved medicines for years.',w:{1:'No discharge; long history.',2:'The anterior chamber is quiet.',3:'Itching is not the main symptom, and it is linked to the drops.'}},
    {q:'Ask about all medicines. What does he use?',o:['Several preserved drops every day (benzalkonium chloride accumulates)','No drops','Only oral tablets','Artificial tears only'],a:0,e:'Brimonidine also causes a follicular allergic reaction.'},
    {q:'Management?',o:['Switch to preservative-free formulations or combination drops to reduce the dose; consider SLT or surgery to cut drops; preservative-free lubricants','Add another preserved drop','Stop glaucoma treatment without a plan','Long-term steroids'],a:0,e:'Surface disease also lowers trabeculectomy success.'}],
   find:['Diffuse punctate corneal staining.','Red eyes; stinging after drops.','Long-term use of preserved drops.']},
  {t:'Watery, irritable eyes in an older man',c:C0({tbut:9,sch:20,meib:'clear',stain:'inferior',grade:1,chal:true,red:0.1,men:0.5,osdi:'24 (moderate)',lid:'loose folds of conjunctiva lying over the lower lid margin, blocking the tear meniscus'}),
   h:'Man, 76. Both eyes watery and irritable, worse when looking down to read. Syringing elsewhere was patent.',
   steps:[{q:'What is the cause?',o:['Conjunctivochalasis','Nasolacrimal duct obstruction','Sjögren syndrome','Entropion'],a:0,e:'Redundant, loose bulbar conjunctiva folds over the lower lid margin, disrupting the tear meniscus and the drainage at the punctum; worse in downgaze.',w:{1:'Syringing was patent.',2:'Schirmer is normal.',3:'The lid position is normal.'}},
    {q:'How is it graded?',o:['By how high the folds rise above the lid margin and how much of the lid length they cover, and whether they block the punctum','By Schirmer','By Hertel','By OSDI only'],a:0,e:'Fluorescein shows the disrupted meniscus well.'},
    {q:'Management?',o:['Lubricants and treat lid disease; if symptomatic, conjunctival cautery, or excision with or without an amniotic membrane or fibrin glue','DCR','Punctal plugs','Oral antibiotics'],a:0,e:'Do not plug the puncta: the problem is tear flow, not volume.'}],
   find:['Folds of loose conjunctiva over the lower lid margin.','Disrupted tear meniscus; normal Schirmer.']},
  {t:'Sore upper eyes in a woman with thyroid disease',c:C0({tbut:8,sch:16,meib:'clear',stain:'superior',grade:2,liss:2,sup:true,red:0.2,lid:'normal margins; upper lids tight against the globe',osdi:'30 (moderate)',other:'Hyperthyroidism on treatment.'}),
   h:'Woman, 45. Burning and foreign-body feeling in both eyes, mostly at the top; looks red above the cornea when she looks down. Has thyroid disease.',
   steps:[{q:'What is the diagnosis?',o:['Superior limbic keratoconjunctivitis (SLK)','Evaporative dry eye from MGD','Vernal keratoconjunctivitis','Episcleritis'],a:0,e:'A sector of injected, thickened superior bulbar conjunctiva with staining of the superior limbus and conjunctiva, often with thyroid disease.',w:{1:'The staining is superior, not inferior.',2:'VKC is in children and young adults, with giant papillae.',3:'Episcleritis is a sector of redness, not staining.'}},
    {q:'Where must you look to find it?',o:['Lift the upper lid and ask the patient to look down; stain with lissamine green or rose bengal','Only the lower fornix','Only the cornea centre','The fundus'],a:0,e:'Filaments may be present on the upper cornea.'},
    {q:'Management?',o:['Lubricants, treat dry eye; silver nitrate 0.5% to the superior conjunctiva, bandage contact lens, or resection or cautery of the superior conjunctiva for persistent cases; check thyroid status','Steroid drops long term','Antibiotics','Punctal plugs alone'],a:0,e:'The loose superior conjunctiva rubbing against the upper lid is thought to be the cause.'}],
   find:['Injected, thickened superior bulbar conjunctiva.','Superior limbal and conjunctival staining (lissamine green).']},
  {t:'Shrinking lower fornix in an elderly woman',c:C0({tbut:3,sch:2,meib:'none',stain:'diffuse',grade:3,liss:2,sym:true,red:0.45,lid:'keratinised lid margin; lashes partly misdirected; the lower fornix is shallow, with bands of scar tissue joining the lid to the globe (symblepharon)',osdi:'58 (severe)',other:'Mouth ulcers and blisters in the mouth; on medicines for blood pressure only.'}),
   h:'Woman, 73. Both eyes red, dry and sore for 2 years, slowly getting worse; she has had recurrent mouth ulcers. Pull the lower lid down to look at the fornix.',
   steps:[{q:'What is the diagnosis?',o:['Ocular mucous membrane pemphigoid (cicatrising conjunctivitis)','Sjögren syndrome','Evaporative dry eye','Trachoma'],a:0,e:'Progressive conjunctival scarring with fornix shortening and symblepharon, severe dry eye and oral mucosal disease in an older adult.',w:{1:'Sjögren does not scar the fornix.',2:'MGD does not cause symblepharon.',3:'Trachoma scars the upper tarsus (Arlt line) and starts in childhood.'}},
    {q:'How is it confirmed?',o:['Conjunctival (or oral mucosa) biopsy with direct immunofluorescence showing linear deposits at the basement membrane','Schirmer test','Conjunctival swab culture','Corneal sensation'],a:0,e:'Negative immunofluorescence does not rule it out; clinical diagnosis is often needed.'},
    {q:'Management?',o:['Systemic immunosuppression (dapsone, mycophenolate, cyclophosphamide or rituximab) with dermatology or immunology; lubricants; treat trichiasis; avoid unnecessary surgery, which can trigger flares','Topical steroids alone','Surgery to divide the symblepharon first','Punctal plugs only'],a:0,e:'Drug-induced pseudopemphigoid (for example from long-term glaucoma drops) looks similar.'}],
   find:['Shallow lower fornix with symblepharon.','Very low Schirmer, short TBUT, diffuse staining.','Keratinised lid margin; mouth ulcers.']}
  ];
  function init(st){st.mode='white';st.tb=-1;st.tbStop=null;st.sc=-1;st.mp=0;st.pull=false;st.close=false;st.lift=false;st.rec={};st.chk=null}
  function rnd(seed){return function(){seed=(seed*9301+49297)%233280;return seed/233280}}
  function tick(st,dt){var r=false;if(st.tb>=0&&st.tbStop==null)st.tb+=dt;if(st.sc>=0&&st.sc<5){st.sc+=dt;if(st.sc>=5){st.sc=5;r=true}}if(st.mp>0)st.mp-=dt;return r}
  function stainDots(x,st,g,col){var c=st.c,R=rnd(11+st.i),cr=5.75*S,cx=g.cx,cy=g.cy;if(c.stain==='none')return;
   if(c.stain==='ped'){x.fillStyle=col;x.beginPath();x.ellipse(cx,cy+6,cr*0.42,cr*0.3,0,0,6.283);x.fill();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=2;x.stroke();return}
   var n=c.grade*45;for(var k=0;k<n;k++){var a=R()*6.283,rr=Math.sqrt(R())*cr*0.95,px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr;
    if(c.stain==='inferior'&&py<cy+cr*0.2)continue;if(c.stain==='band'&&(py<cy+cr*0.25||py>cy+cr*0.65))continue;if(c.stain==='superior'&&py>cy-cr*0.45)continue;
    x.fillStyle=col;x.beginPath();x.arc(px,py,1.7,0,6.283);x.fill()}}
  function lissDots(x,st,g){var c=st.c,R=rnd(31+st.i);if(!c.liss)return;x.fillStyle='rgba(30,120,90,.85)';var n=c.liss*70;
   for(var k=0;k<n;k++){var side=k%2?1:-1,px,py;if(c.sup){if(!st.lift)continue;var tp=g.U+5,bt=g.cy-6*S,u=R()*2-1;px=g.cx+u*7*S*Math.sqrt(R());py=bt-R()*(bt-tp)*(1-0.6*u*u)}else{px=g.cx+side*(6.5+R()*6)*S;py=g.cy+(R()-0.5)*(3.5-R()*1.5)*S}x.beginPath();x.arc(px,py,1.8,0,6.283);x.fill()}}
  function draw(x,st){var c=st.c;var sk=x.createRadialGradient(OX,OY,30,OX,OY,420);sk.addColorStop(0,'#dcab8a');sk.addColorStop(1,'#bd8766');x.fillStyle=sk;x.fillRect(0,0,W,H);
   if(st.mode==='meib'){meib(x,st);return}
   x.fillStyle='rgba(70,42,26,.88)';x.beginPath();x.moveTo(110,78);x.quadraticCurveTo(300,22,500,70);x.quadraticCurveTo(300,44,110,96);x.fill();
   var E={up:st.lift?8.5:(st.pull?5.6:4.3),lo:st.pull?7:5,gx:0,gy:st.lift?-3.2:0,pupil:3.4,crease:7,puncta:true,red:c.red+(c.sup&&!st.close?0:0),meniscus:c.men,closed:st.close,gap:c.gap};
   if(st.mode==='fluor'){E.dye=true;E.meniscus=Math.max(0.12,c.men)}
   var g=opdEye(x,OX,OY,S,'R',E);if(st.close){opdLabel(x,'Gentle closure'+(c.gap?': a '+c.gap+' mm gap remains':': complete'),12,H-12);return}
   if(c.sup&&st.lift){var top=g.U+3,bot=g.cy-5.8*S;x.save();x.beginPath();x.ellipse(g.cx,(top+bot)/2,8.5*S,Math.max(4,(bot-top)/2),0,0,6.283);x.clip();x.fillStyle='rgba(205,55,55,.4)';x.beginPath();x.ellipse(g.cx,g.cy-8*S,8*S,3.2*S,0,0,6.283);x.fill();x.restore()}
   if(c.coll){x.fillStyle='rgba(245,240,220,.95)';for(var j=2;j<15;j++){var p=g.up(j/16);x.beginPath();x.ellipse(p.x-1,p.y-4,2.4,5,0.2,0,6.283);x.fill()}}
   if(c.chal){x.fillStyle='rgba(250,226,218,.95)';x.strokeStyle='rgba(205,120,110,.8)';x.lineWidth=1;for(var k=0;k<3;k++){x.beginPath();for(var q=0;q<=20;q++){var pp=g.lo(0.12+q*0.038);x[q?'lineTo':'moveTo'](pp.x,pp.y-(5+k*3)-Math.sin(q*0.9+k)*3)}for(var q2=20;q2>=0;q2--){var p2=g.lo(0.12+q2*0.038);x.lineTo(p2.x,p2.y+1)}x.closePath();x.fill();x.stroke()}}
   if(c.sym&&st.pull){x.fillStyle='rgba(235,170,165,.85)';[0.35,0.6].forEach(function(t){var p=g.lo(t);x.beginPath();x.moveTo(p.x-10,p.y+2);x.quadraticCurveTo(p.x-3,p.y-8,p.x-5,p.y-16);x.lineTo(p.x+5,p.y-16);x.quadraticCurveTo(p.x+3,p.y-8,p.x+10,p.y+2);x.fill()})}
   if(st.mode==='fluor'){x.fillStyle='rgba(15,25,110,.45)';x.fillRect(0,0,W,H);x.save();x.beginPath();x.arc(g.cx,g.cy,5.75*S,0,6.283);x.clip();x.fillStyle='rgba(90,220,90,.18)';x.fillRect(0,0,W,H);
    if(st.tb>=0){var tt=st.tbStop!=null?st.tbStop:st.tb;if(tt>=c.tbut){var R=rnd(7+st.i),gr=Math.min(1,(tt-c.tbut)/3+0.25);x.fillStyle='rgba(10,20,60,.85)';for(var d=0;d<5;d++){x.beginPath();x.ellipse(g.cx+(R()-0.5)*7*S,g.cy+(R()-0.3)*5*S,(6+R()*10)*gr,(4+R()*7)*gr,R()*3,0,6.283);x.fill()}}}
    x.restore();stainDots(x,st,g,'rgba(150,255,130,.95)');opdLabel(x,'Cobalt blue light with fluorescein'+(st.tb>=0?' · '+(st.tbStop!=null?'stopped at '+st.tbStop.toFixed(1):st.tb.toFixed(1))+' s since the blink':''),12,H-12)}
   else if(st.mode==='liss'){lissDots(x,st,g);opdLabel(x,'White light with lissamine green',12,H-12)}
   else if(st.mode==='sch'){var p3=g.lo(0.8),sx=p3.x-10,sy=p3.y-6,len=35*4.2;x.fillStyle='#f4f6f8';x.fillRect(sx,sy,18,len+20);x.fillStyle='#e3e6ea';x.fillRect(sx,sy,18,14);
    var wet=st.sc>=0?Math.min(1,st.sc/5)*c.sch:0;x.fillStyle='rgba(80,140,230,.55)';x.fillRect(sx,sy+14,18,wet*4.2);x.fillStyle='#333';x.font='9px sans-serif';
    for(var mm=0;mm<=35;mm+=5){var yy=sy+14+mm*4.2;x.fillRect(sx+18,yy,6,1);x.fillText(String(mm),sx+26,yy+3)}
    opdLabel(x,st.sc<0?'Schirmer strip ready':(st.sc<5?'Schirmer: '+Math.round(st.sc)+' of 5 minutes (speeded up)':'5 minutes: read the wetting from the notch'),12,H-12)}
   else opdLabel(x,st.pull?'Lower lid pulled down':'White light',12,H-12);
   opdLabel(x,'Right eye; nose to your right',12,22)}
  function meib(x,st){var c=st.c;x.fillStyle='#d9a080';x.fillRect(0,0,W,H);x.fillStyle='#e9c8b4';x.fillRect(0,150,W,90);x.fillStyle='#f1e6df';x.fillRect(0,240,W,160);
   x.strokeStyle='rgba(30,18,10,.85)';x.lineWidth=2;for(var lx=20;lx<W;lx+=14){x.beginPath();x.moveTo(lx,150);x.lineTo(lx-4,110);x.stroke()}
   if(/telangiectasia/.test(c.lid)){x.strokeStyle='rgba(200,40,40,.7)';x.lineWidth=1.2;for(var v=0;v<12;v++){var vx=30+v*48;x.beginPath();x.moveTo(vx,160);x.bezierCurveTo(vx+10,180,vx-6,200,vx+12,228);x.stroke()}}
   for(var k=0;k<22;k++){var ox=26+k*26,oy=212;x.fillStyle='rgba(120,70,50,.75)';x.beginPath();x.arc(ox,oy,3.4,0,6.283);x.fill();
    if(c.meib==='paste'&&st.mp<=0){x.fillStyle='rgba(245,235,200,.95)';x.beginPath();x.arc(ox,oy,3.6,0,6.283);x.fill()}
    if(st.mp>0){if(c.meib==='clear'){x.fillStyle='rgba(255,250,210,.7)';x.beginPath();x.arc(ox,oy-2,5,0,6.283);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(ox-1,oy-3,1.5,0,6.283);x.fill()}
     else if(c.meib==='cloudy'){x.fillStyle='rgba(235,225,190,.9)';x.beginPath();x.arc(ox,oy-2,5,0,6.283);x.fill()}
     else if(c.meib==='paste'){x.fillStyle='rgba(245,232,180,1)';x.beginPath();x.ellipse(ox,oy-8,4,10,0,0,6.283);x.fill()}}}
   opdLabel(x,'Lower lid margin, high magnification. Lashes above, meibomian orifices along the margin, conjunctiva below.',12,22);
   opdLabel(x,st.mp>0?{clear:'Pressure: clear oil from most glands (normal)',cloudy:'Pressure: cloudy, turbid secretion',paste:'Pressure: thick toothpaste-like secretion; several glands blocked',none:'Pressure: almost nothing expressed (gland dropout)'}[c.meib]:'Press on the lower lid to express the glands',12,H-12)}
  function down(p,st,api){if(st.mode==='meib'&&p){st.mp=3;api.say('Meibomian expression: '+{clear:'clear oil from most glands (normal).',cloudy:'cloudy, turbid secretion.',paste:'thick toothpaste-like secretion; capped orifices.',none:'little or nothing expressed: gland dropout.'}[st.c.meib]);return true}}
  function tools(st,api){var c=st.c;return [
   {l:'History',b:[{t:'Symptom score (OSDI)',f:function(){api.say('OSDI: '+c.osdi+'.')}},{t:'Medicines and general health',f:function(){api.say('Medicines: '+c.meds+'.'+(c.other?' '+c.other:''))}}]},
   {l:'Light',b:[{t:'White',on:st.mode==='white',f:function(){st.mode='white'}},{t:'Fluorescein (cobalt)',on:st.mode==='fluor',f:function(){st.mode='fluor'}},{t:'Lissamine green',on:st.mode==='liss',f:function(){st.mode='liss';api.say('Lissamine green: '+(c.liss?(c.sup?'staining of the superior bulbar conjunctiva':'interpalpebral conjunctival staining, nasal and temporal (grade '+c.liss+')'):'no conjunctival staining')+'.')}},{t:'Meibomian glands',on:st.mode==='meib',f:function(){st.mode='meib'}}]},
   st.mode==='fluor'?{l:'Tear break-up time',b:[{t:'Patient blinks: start',cls:'pri',f:function(){st.tb=0;st.tbStop=null}},{t:'Stop: first dry spot',dis:st.tb<0||st.tbStop!=null,f:function(){st.tbStop=st.tb;st.rec.tbut=+st.tb.toFixed(1)}},{t:'Corneal staining',f:function(){api.say('Corneal staining: '+{none:'none',inferior:'punctate, inferior third',band:'horizontal band across the lower cornea',diffuse:'diffuse punctate over the whole cornea',superior:'superior cornea and limbus',ped:'oval central epithelial defect with rolled edges'}[c.stain]+'.')}}]}:null,
   {l:'Tests',b:[{t:'Schirmer (5 min)',on:st.mode==='sch',f:function(){st.mode='sch';st.sc=0}},{t:'Corneal sensation',f:function(){api.say('Corneal sensation: '+c.sens+'.')}},{t:'Osmolarity',f:function(){api.say('Tear osmolarity: '+c.osm+'.')}},{t:'Lid margins',f:function(){api.say('Lid margins: '+c.lid+'.')}},{t:'Pull lower lid down',on:st.pull,f:function(){st.pull=!st.pull;st.lift=false;if(st.mode!=='liss')st.mode='white'}},{t:'Lift upper lid, look down',on:st.lift,f:function(){st.lift=!st.lift;st.pull=false}},{t:'Close gently',on:st.close,f:function(){st.close=!st.close;if(st.close)api.say('Closure: '+(c.gap?'lagophthalmos of '+c.gap+' mm':'complete')+'.')}}]}]}
  function extra(st,api,pan){var c=st.c,box=el('div',{style:'margin:8px 0;padding:6px 0;border-top:1px solid rgba(127,127,127,.3);border-bottom:1px solid rgba(127,127,127,.3)'});box.appendChild(el('div',{'class':'ss-h'},'Record your readings'));
   var row=el('div',{'class':'ss-row'});[['tbut','TBUT (s)'],['sch','Schirmer (mm)']].forEach(function(k){row.appendChild(el('label',null,k[1]));var inp=el('input',{type:'number',step:'0.5',style:'width:70px','aria-label':k[1]});if(st.rec[k[0]]!=null)inp.value=st.rec[k[0]];inp.oninput=function(){st.rec[k[0]]=inp.value===''?null:+inp.value};row.appendChild(inp);
    if(st.chk)row.appendChild(el('span',{'class':st.chk[k[0]].ok?'ss-good':'ss-bad'},st.chk[k[0]].ok?'✓':'✗ (about '+st.chk[k[0]].v+')'))});
   var b=el('button',{'class':'ss-b',type:'button'},'Check');b.onclick=function(){st.chk={tbut:{v:c.tbut,ok:st.rec.tbut!=null&&Math.abs(st.rec.tbut-c.tbut)<=1.5},sch:{v:c.sch,ok:st.rec.sch!=null&&Math.abs(st.rec.sch-c.sch)<=2}};api.panel()};row.appendChild(b);box.appendChild(row);
   box.appendChild(el('div',{'class':'ss-meta'},'TBUT under 10 s is abnormal. Schirmer without anaesthetic: under 10 mm in 5 minutes is low; under 5 mm is severe.'));pan.appendChild(box)}
  opdShell(root,{W:W,H:H,cases:C,init:init,tools:tools,extra:extra,draw:draw,tick:tick,down:down,
   hint:'Measure TBUT and Schirmer, stain, express the glands and check sensation, then choose again.',
   note:'Time the tear break-up yourself, read the Schirmer strip, stain and press the glands. A teaching model; drawings are original.'})};

 /* ---------- Bedside neuro-ophthalmology: acuity, colour, red desaturation, confrontation fields, Amsler, photostress, pupils ---------- */
 M.neurobed=function(root){
  var W=600,H=420;
  function C0(o){var d={va:'6/6 both eyes',ph:'no change with pinhole',near:'N6 both eyes',pupils:'equal, brisk; no RAPD',lnd:'pupils constrict equally to light and near',plates:[15,15],red:'equal in both eyes',stress:'recovery about 30 s in each eye (normal)',fundus:'normal discs and maculae',mot:'full; no diplopia',field:{R:'normal',L:'normal'},ams:{R:'normal',L:'normal'},extra:'',pilo:null};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Blurred vision and pain on moving the eye',c:C0({va:'right 6/36, left 6/6',ph:'no improvement',plates:[3,15],red:'the red cap looks “washed out, about 40% as red” to the right eye',pupils:'right relative afferent pupillary defect',field:{R:'central',L:'normal'},ams:{R:'scotoma',L:'normal'},stress:'about 30 s in each eye (normal)',fundus:'normal discs (retrobulbar)',extra:'Woman, 27. Tingling in her legs for a week last year that resolved.'}),
   h:'Woman, 27. Right vision has dimmed over 4 days, with an ache behind the eye that is worse when she moves it. Colours look faded in that eye.',
   steps:[{q:'What is the diagnosis?',o:['Right optic neuritis (demyelinating)','Central serous chorioretinopathy','Non-arteritic anterior ischaemic optic neuropathy','Functional visual loss'],a:0,e:'A young woman with subacute visual loss, pain on eye movement, reduced colour vision, red desaturation, a central scotoma and an RAPD; the disc looks normal (retrobulbar).',w:{1:'Macular disease does not give an RAPD or pain on movement, and the photostress test is normal here.',2:'NAION is painless, in older vasculopaths, with a swollen disc and an altitudinal defect.',3:'An RAPD is objective evidence of optic nerve disease.'}},
    {q:'Which investigation matters most for her future?',o:['MRI brain and orbits with contrast: white matter lesions predict multiple sclerosis','CT of the orbits only','ESR','Carotid Doppler'],a:0,e:'Also consider aquaporin-4 and MOG antibodies if atypical (severe, bilateral, no recovery, or very swollen disc).'},
    {q:'Management?',o:['Intravenous methylprednisolone speeds recovery but does not change the final vision (ONTT); oral prednisolone alone at low dose is avoided; neurology referral for disease-modifying therapy if MRI shows lesions','Oral low-dose prednisolone alone','No follow-up needed','Antibiotics'],a:0,e:'Most recover good acuity within weeks; colour and contrast may stay reduced.'}],
   find:['Right acuity 6/36; colour plates 3/15.','Red desaturation; right RAPD.','Central scotoma; normal disc.','Pain on eye movement.']},
  {t:'Bumping into things on both sides',c:C0({va:'6/9 both eyes',plates:[12,13],field:{R:'bitemp',L:'bitemp'},fundus:'mild pallor of both discs, more nasal and temporal (band atrophy)',extra:'Man, 49. Headaches; his ring and shoe size have increased over years.'}),
   h:'Man, 49. Over a year he has walked into door frames and people on both sides; recently had a minor car accident. Test each eye’s field by confrontation.',
   steps:[{q:'What field defect is present?',o:['Bitemporal hemianopia','Right homonymous hemianopia','Inferior altitudinal defect','Bilateral central scotomas'],a:0,e:'Both eyes miss the temporal half of the field: the crossing fibres at the optic chiasm are compressed.',w:{1:'In a homonymous defect the same side is lost in both eyes (temporal in one, nasal in the other).',2:'The defect respects the vertical, not the horizontal, line.',3:'Central vision is largely spared.'}},
    {q:'What is the likely cause?',o:['Pituitary macroadenoma (here with features of acromegaly)','Occipital stroke','Glaucoma','Optic neuritis'],a:0,e:'Other chiasmal causes: craniopharyngioma, meningioma, aneurysm.'},
    {q:'Next steps?',o:['MRI of the pituitary, pituitary hormone tests, formal perimetry and OCT; neurosurgery and endocrinology referral','Spectacles','Observation','Steroids'],a:0,e:'Sudden headache and worse vision suggests pituitary apoplexy: an emergency.'}],
   find:['Temporal half of the field missing in each eye.','Both discs mildly pale.']},
  {t:'Sudden loss to one side after a dizzy spell',c:C0({va:'6/6 both eyes',field:{R:'homR',L:'homR'},fundus:'normal',plates:[15,15],extra:'Man, 68, with atrial fibrillation; stopped his anticoagulant last month.'}),
   h:'Man, 68. Yesterday he suddenly could not see things on his right side and walked into a parked car. Reading is fine. Test each eye.',
   steps:[{q:'What field defect is present?',o:['Right homonymous hemianopia (macula spared)','Bitemporal hemianopia','Left eye optic neuropathy','Right eye retinal detachment'],a:0,e:'The right half of the field is missing in both eyes (temporal field of the right eye, nasal field of the left), sparing the centre: a left occipital lesion.',w:{1:'Bitemporal loss affects opposite halves.',2:'Acuity, colour and pupils are normal.',3:'Both eyes are affected.'}},
    {q:'Where is the lesion?',o:['Left occipital lobe (posterior cerebral artery territory); macular sparing from dual blood supply','Optic chiasm','Right optic nerve','Right occipital lobe'],a:0,e:'The more congruous the defect, the further back the lesion.'},
    {q:'Management?',o:['Stroke pathway now (urgent brain imaging, stroke team); he must not drive; later, field tests and rehabilitation (scanning training)','Spectacles','Routine review','Steroids'],a:0,e:'Driving standards require a field of 120° horizontally with no significant central defect.'}],
   find:['Right half of the field missing in both eyes; centre spared.','Normal acuity, colour, pupils and fundus.']},
  {t:'Woke with the lower half of vision missing',c:C0({va:'right 6/12, left 6/6',plates:[9,15],red:'mild in the right eye',pupils:'right relative afferent pupillary defect',field:{R:'altInf',L:'normal'},fundus:'right disc swollen, mostly superiorly, with splinter haemorrhages; left disc small and crowded (“disc at risk”)',extra:'Man, 62, diabetic and hypertensive; snores. No headache, no jaw pain; ESR 14, CRP normal.'}),
   h:'Man, 62. Woke yesterday with the lower half of his right eye’s vision missing. No pain.',
   steps:[{q:'What is the diagnosis?',o:['Non-arteritic anterior ischaemic optic neuropathy (NAION)','Arteritic AION (giant cell arteritis)','Optic neuritis','Branch retinal artery occlusion'],a:0,e:'Painless sudden visual loss on waking in an older vasculopath, an inferior altitudinal defect, an RAPD and a swollen disc, with a small crowded fellow disc; normal inflammatory markers and no GCA symptoms.',w:{1:'No GCA symptoms and normal ESR and CRP (always check them).',2:'Painless, older patient, swollen disc.',3:'The retina is normal apart from the disc; BRAO shows retinal whitening and emboli.'}},
    {q:'What must you always exclude in this age group?',o:['Giant cell arteritis: ask about headache, jaw claudication, scalp tenderness; check ESR and CRP','Multiple sclerosis','Pituitary tumour','Thyroid disease'],a:0,e:'Arteritic AION causes devastating, often bilateral loss.'},
    {q:'Management?',o:['No proven treatment; control vascular risk factors, assess for sleep apnoea, review nocturnal hypotension and erectile dysfunction drugs; monitor the other eye','High-dose steroids for all','Optic nerve sheath fenestration','Aspirin cures it'],a:0,e:'The fellow eye is affected in about 15% within 5 years.'}],
   find:['Inferior altitudinal defect in the right eye.','Right RAPD; swollen right disc with splinter haemorrhages.','Small crowded left disc.']},
  {t:'Older woman, sudden loss with headache and jaw pain',c:C0({va:'right counting fingers, left 6/6',plates:[0,15],red:'right eye sees almost no colour',pupils:'right marked RAPD',field:{R:'altInf',L:'normal'},fundus:'right disc pale and swollen (chalky white); left normal',extra:'Woman, 76. Scalp tender when combing; jaw aches when chewing; weight loss; ESR 88 mm/h, CRP 64 mg/L. Saw double briefly last week.'}),
   h:'Woman, 76. Sudden severe loss of vision in the right eye this morning. For a month: new headaches, pain in the jaw when chewing, tiredness.',
   steps:[{q:'What is the diagnosis?',o:['Arteritic anterior ischaemic optic neuropathy from giant cell arteritis','Non-arteritic AION','Central retinal vein occlusion','Optic neuritis'],a:0,e:'Severe loss, a chalky white swollen disc and systemic symptoms (headache, jaw claudication, scalp tenderness, weight loss) with high ESR and CRP.',w:{1:'NAION does not have systemic symptoms or raised markers, and loss is less severe.',2:'CRVO shows widespread haemorrhages.',3:'Optic neuritis affects younger patients with pain on movement.'}},
    {q:'What do you do today?',o:['Start high-dose steroids at once (intravenous methylprednisolone if vision is lost), then arrange temporal artery biopsy or ultrasound within 1–2 weeks','Wait for the biopsy before treating','Aspirin only','Review next week'],a:0,e:'The main aim is to protect the other eye; untreated, it can be lost within days.'},
    {q:'Which drug can reduce steroid needs long term?',o:['Tocilizumab (an IL-6 receptor blocker)','Methotrexate eye drops','Acetazolamide','Timolol'],a:0,e:'Steroid side-effects need protection: bone, stomach, blood sugar.'}],
   find:['Right acuity counting fingers; marked RAPD.','Chalky white swollen right disc.','Headache, jaw claudication, scalp tenderness; ESR 88, CRP 64.']},
  {t:'Both eyes slowly dimmer on TB treatment',c:C0({va:'6/24 both eyes',plates:[4,5],red:'reduced in both eyes, equally',pupils:'sluggish but symmetrical; no RAPD',field:{R:'cc',L:'cc'},ams:{R:'scotoma',L:'scotoma'},fundus:'normal discs now (temporal pallor can follow)',extra:'Man, 45. On ethambutol (25 mg/kg) for tuberculosis for 3 months; also drinks heavily and eats poorly.'}),
   h:'Man, 45. Over 4 weeks reading and recognising faces have become hard in both eyes; colours look dull.',
   steps:[{q:'What is the diagnosis?',o:['Toxic optic neuropathy from ethambutol (with possible nutritional deficiency)','Bilateral optic neuritis','Pituitary tumour','Cataract'],a:0,e:'Painless, bilateral, symmetrical loss with poor colour vision and centrocaecal scotomas, no RAPD (symmetrical), in a patient on ethambutol.',w:{1:'Optic neuritis is usually one-sided and painful.',2:'The field defect is central, not bitemporal.',3:'Cataract does not reduce colour plates like this or cause scotomas.'}},
    {q:'What field defect is typical?',o:['Bilateral centrocaecal scotomas (from fixation to the blind spot)','Bitemporal hemianopia','Homonymous hemianopia','Altitudinal defects'],a:0,e:'The papillomacular bundle is most vulnerable.'},
    {q:'Management?',o:['Stop ethambutol in liaison with the TB physician (replace it); check B12, folate and thiamine; advise stopping alcohol and smoking; monitor; recovery may be partial','Continue ethambutol at the same dose','Steroids','Spectacles'],a:0,e:'Baseline and monthly vision and colour checks are advised on ethambutol.'}],
   find:['Bilateral symmetrical loss; colour plates 4–5/15.','Centrocaecal scotomas; no RAPD.']},
  {t:'Headaches and brief greying of vision',c:C0({va:'6/6 both eyes',plates:[15,15],field:{R:'bs',L:'bs'},fundus:'both discs swollen with blurred margins and no spontaneous venous pulsation; no haemorrhage at the macula',stress:'normal',mot:'full; mild bilateral sixth nerve weakness on far lateral gaze',extra:'Woman, 26, BMI 36; put on 12 kg this year; pulsatile noise in the ears; on no medicines.'}),
   h:'Woman, 26. Daily headaches for 2 months, worse lying down; vision greys out for seconds when she bends over.',
   steps:[{q:'What is the most likely diagnosis?',o:['Idiopathic intracranial hypertension (papilloedema)','Migraine with aura','Optic neuritis','Pseudopapilloedema (disc drusen)'],a:0,e:'Headache, transient visual obscurations, pulsatile tinnitus and bilateral disc swelling with enlarged blind spots in a young woman who has gained weight.',w:{1:'Migraine does not swell the discs.',2:'Acuity and colour are normal and both discs are swollen.',3:'Drusen do not cause headaches and obscurations; OCT or ultrasound would show them.'}},
    {q:'What must be done first?',o:['Urgent MRI brain with MR venography to exclude a mass or venous sinus thrombosis, then lumbar puncture with opening pressure','Lumbar puncture before imaging','Reassure and review in 6 months','Spectacles'],a:0,e:'Check blood pressure (malignant hypertension also swells discs).'},
    {q:'Management?',o:['Weight loss, acetazolamide, regular perimetry and OCT; urgent surgery (optic nerve sheath fenestration, shunt or venous stenting) if vision deteriorates','Steroids long term','Observation only','Ptosis surgery'],a:0,e:'Vision loss in IIH is often silent: follow the fields.'}],
   find:['Bilateral disc swelling; enlarged blind spots.','Normal acuity and colour.','Transient obscurations; pulsatile tinnitus.']},
  {t:'One pupil larger, blurred reading',c:C0({va:'6/6 both eyes',near:'right N10, left N5',pupils:'right pupil 6 mm, left 3.5 mm in bright light; right barely reacts to light',lnd:'right pupil constricts slowly but well to a near target, and re-dilates slowly (light–near dissociation, tonic)',plates:[15,15],extra:'Woman, 32. Knee jerks are reduced on both sides.'}),
   h:'Woman, 32. Noticed in the mirror that her right pupil is large; reading with the right eye is blurred and bright light dazzles.',
   steps:[{q:'What is the diagnosis?',o:['Right Adie tonic pupil','Right third nerve palsy','Pharmacological mydriasis','Argyll Robertson pupil'],a:0,e:'A large pupil with poor light reaction, slow but better near reaction and slow re-dilation (tonic), reduced accommodation; with reduced tendon reflexes this is Holmes–Adie syndrome.',w:{1:'No ptosis or eye movement problem.',2:'A drug-dilated pupil does not constrict to near or to pilocarpine.',3:'Argyll Robertson pupils are small and irregular, usually both.'}},
    {q:'Which test confirms it?',o:['Dilute pilocarpine 0.125%: the Adie pupil constricts (denervation supersensitivity); a normal pupil does not','Pilocarpine 2% only','Apraclonidine','Cocaine 10%'],a:0,e:'Pilocarpine 1% does not constrict a pharmacologically blocked pupil.'},
    {q:'Management?',o:['Reassurance; reading glasses (add) for the right eye; tinted lenses or dilute pilocarpine for glare','Urgent CT angiography','Steroids','Surgery'],a:0,e:'The other eye can become affected over years; the pupil gets smaller with time.'}],
   pilo:'Dilute pilocarpine 0.125% in both eyes, 30 minutes later: the right pupil has constricted to 3 mm; the left is unchanged.',
   find:['Right pupil larger, poor light reaction.','Slow near reaction and slow re-dilation.','Constriction with dilute pilocarpine 0.125%.','Reduced accommodation; reduced tendon reflexes.']},
  {t:'Straight lines look bent in one eye',c:C0({va:'right 6/18, left 6/6',ph:'no improvement',plates:[13,15],red:'equal',pupils:'no RAPD',ams:{R:'wavy',L:'normal'},field:{R:'normal',L:'normal'},stress:'right eye takes about 120 s to read again after the bright light; left 30 s',fundus:'right macula: grey-green lesion with a small haemorrhage and fluid; discs normal',extra:'Woman, 74. Smoker.'}),
   h:'Woman, 74. For 2 weeks door frames look bent and the centre of vision is blurred in the right eye. Is this the optic nerve or the macula?',
   steps:[{q:'Where is the problem?',o:['Macula (neovascular AMD), not the optic nerve','Optic nerve (optic neuritis)','Optic chiasm','Occipital cortex'],a:0,e:'Metamorphopsia on the Amsler grid, a prolonged photostress recovery, near-normal colour vision and no RAPD point to the macula.',w:{1:'No RAPD, colour nearly normal, no pain; photostress recovery is prolonged.',2:'One eye only, no field defect.',3:'One eye only.'}},
    {q:'What does the photostress test show?',o:['After a bright light, a diseased macula takes longer to recover (over 60 s is abnormal); optic nerve disease recovers normally','It tests the optic nerve only','It measures IOP','It is a colour test'],a:0,e:'A useful bedside way to separate maculopathy from optic neuropathy.'},
    {q:'Management?',o:['Same-week OCT and anti-VEGF injections (neovascular AMD); stop smoking','Steroids','Observation','Spectacles'],a:0,e:'Delay in treating wet AMD loses vision permanently.'}],
   find:['Metamorphopsia on the Amsler grid (right).','Photostress recovery prolonged (right).','Colour near normal; no RAPD.']},
  {t:'Young man losing vision in one eye, then the other',c:C0({va:'right 3/60, left 6/36',plates:[0,2],red:'both reduced',pupils:'pupils react relatively well; no clear RAPD now that both eyes are affected',field:{R:'cc',L:'cc'},ams:{R:'scotoma',L:'scotoma'},fundus:'left disc hyperaemic with tortuous small vessels around it (telangiectatic microangiopathy) but no leakage; right disc now slightly pale temporally',extra:'Man, 21. Maternal uncle went blind in his twenties. Smokes and drinks.'}),
   h:'Man, 21. Painless loss of central vision in the right eye 2 months ago; now the left eye is going the same way.',
   steps:[{q:'What is the most likely diagnosis?',o:['Leber hereditary optic neuropathy (LHON)','Bilateral optic neuritis','Toxic optic neuropathy','Pituitary tumour'],a:0,e:'A young man with painless, sequential central loss weeks apart, centrocaecal scotomas, peripapillary telangiectatic vessels without leakage, and an affected maternal uncle.',w:{1:'Optic neuritis is painful and usually recovers.',2:'No toxin or drug exposure, and the family history points elsewhere.',3:'The field loss is central, not bitemporal.'}},
    {q:'How is it confirmed?',o:['Mitochondrial DNA testing (m.11778G>A, m.3460G>A, m.14484T>C)','Lumbar puncture','Temporal artery biopsy','Visual evoked potential only'],a:0,e:'Inheritance is maternal; males are affected more often.'},
    {q:'Management?',o:['Idebenone (licensed in some countries), stop smoking and limit alcohol; genetic counselling; low-vision support; gene therapy trials','High-dose steroids','Surgery','No help available'],a:0,e:'The m.14484 mutation has the best chance of spontaneous recovery.'}],
   find:['Sequential painless central loss.','Centrocaecal scotomas; colour very poor.','Peripapillary telangiectatic microangiopathy.']},
  {t:'Sees only a small circle, after a stressful month',c:C0({va:'6/6 both eyes',plates:[15,15],pupils:'normal; no RAPD',field:{R:'tube',L:'tube'},fundus:'normal',extra:'Woman, 24. Recent exams and family stress. Walks around the clinic room without bumping into chairs.'}),
   h:'Woman, 24. Says she can only see “through a tube” in both eyes for 3 weeks. Test the field at 1 m, then at 2 m.',
   steps:[{q:'What does the field show?',o:['A tubular (non-expanding) field: the same width at 2 m as at 1 m, which is not physiological','Bitemporal hemianopia','Homonymous hemianopia','Enlarged blind spots'],a:0,e:'A true constricted field (a cone) widens with distance. A tunnel of the same width at every distance, with normal acuity, colour, pupils and fundus, and normal navigation, suggests functional visual loss.',w:{1:'Both halves are affected equally.',2:'Both halves are affected equally.',3:'The blind spots are normal.'}},
    {q:'What must still be excluded?',o:['Organic disease that can be missed: retinitis pigmentosa, glaucoma, bilateral occipital lesions; confirm with perimetry, OCT, electrophysiology if needed','Nothing','Only cataract','Only refractive error'],a:0,e:'Functional loss can coexist with organic disease.'},
    {q:'How is it managed?',o:['Explain that the eyes and brain pathways are healthy and that vision can recover; reassurance and follow-up; address stress with support','Tell her she is lying','Steroids','Surgery'],a:0,e:'Most recover, especially with a kind explanation.'}],
   find:['Field equally constricted at 1 m and 2 m (tubular).','Normal acuity, colour, pupils and fundus.']}
  ];
  function seen(type,eye,x,y){var tx=eye==='R'?x:-x,r=Math.hypot(x,y);
   if(Math.hypot(tx-15,y+1.5)<2.5)return false;
   switch(type){case 'bitemp':return tx<=1;case 'homR':return x<=0||r<5;case 'altInf':return y>=1;case 'central':return r>=9;
    case 'cc':return ((tx-7)*(tx-7))/110+(y*y)/40>=1;case 'bs':return Math.hypot(tx-15,y+1.5)>=9;case 'tube':return r<=10;default:return true}}
  var plate=null;function makePlate(n){var cv=document.createElement('canvas');cv.width=220;cv.height=220;var x=cv.getContext('2d');x.font='bold 120px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(n,110,116);var d=x.getImageData(0,0,220,220).data;
   var out=document.createElement('canvas');out.width=220;out.height=220;var o=out.getContext('2d');var s=17+n.charCodeAt(0);function R(){s=(s*9301+49297)%233280;return s/233280}
   for(var k=0;k<1400;k++){var a=R()*6.283,rr=Math.sqrt(R())*104,px=110+Math.cos(a)*rr,py=110+Math.sin(a)*rr,ins=d[((py|0)*220+(px|0))*4+3]>80;var l=48+R()*14;
    o.fillStyle=ins?'hsl('+(18+R()*16)+',70%,'+l+'%)':'hsl('+(70+R()*40)+',38%,'+l+'%)';o.beginPath();o.arc(px,py,2.2+R()*3.2,0,6.283);o.fill()}return out}
  function init(st){st.view='face';st.eye='R';st.pts=[];st.dist=1;st.plateN=['12','57','8','29','45','6','73'][st.i%7];plate=makePlate(st.plateN);st.pilo=false}
  function field(x,st){var c=st.c,cx=300,cy=210,R=170;x.fillStyle='#10161e';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1;
   [15,30,45,60].forEach(function(d){x.beginPath();x.arc(cx,cy,d/60*R,0,6.283);x.stroke()});x.beginPath();x.moveTo(cx-R,cy);x.lineTo(cx+R,cy);x.moveTo(cx,cy-R);x.lineTo(cx,cy+R);x.stroke();
   var tR=st.eye==='R';opdLabel(x,tR?'nasal':'temporal',cx-R+4,cy-6);opdLabel(x,tR?'temporal':'nasal',cx+R-4,cy-6,'right');opdLabel(x,'superior',cx+4,cy-R+14);opdLabel(x,'inferior',cx+4,cy+R-6);
   opdLabel(x,(tR?'Right':'Left')+' eye field, as the patient sees it (other eye covered). Click to show a target; rings every 15°.',12,20);
   if(st.done){var t=c.field[st.eye];x.fillStyle='rgba(220,60,60,.18)';for(var gx=-60;gx<=60;gx+=3)for(var gy=-60;gy<=60;gy+=3){if(gx*gx+gy*gy>3600)continue;if(!seen(t,st.eye,gx*(st.dist===2&&t==='tube'?1:1),gy))x.fillRect(cx+gx/60*R-4,cy-gy/60*R-4,8,8)}opdLabel(x,'Red shading: the true defect (shown after the case)',12,H-30)}
   st.pts.filter(function(p){return p.e===st.eye&&p.d===st.dist}).forEach(function(p){x.fillStyle=p.s?'#4cd07d':'#ff5a5a';x.beginPath();x.arc(cx+p.x/60*R,cy-p.y/60*R,6,0,6.283);x.fill()});
   opdLabel(x,'Testing distance '+st.dist+' m · green = seen, red = not seen',12,H-12)}
  function amsler(x,st){var t=st.c.ams[st.eye];x.fillStyle='#fff';x.fillRect(0,0,W,H);var ox=150,oy=60,sz=300,n=20,cs=sz/n;x.strokeStyle='#111';x.lineWidth=1;
   function warp(px,py){if(t!=='wavy')return [px,py];var dx=px-(ox+sz/2),dy=py-(oy+sz/2),r=Math.hypot(dx,dy),k=Math.exp(-r*r/(2*55*55));return [px+Math.sin(py/9)*7*k,py+Math.sin(px/11)*6*k]}
   for(var i=0;i<=n;i++){x.beginPath();for(var j=0;j<=60;j++){var p=warp(ox+i*cs,oy+j*sz/60);j?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.stroke();x.beginPath();for(var j2=0;j2<=60;j2++){var q=warp(ox+j2*sz/60,oy+i*cs);j2?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}x.stroke()}
   x.fillStyle='#111';x.beginPath();x.arc(ox+sz/2,oy+sz/2,4,0,6.283);x.fill();
   if(t==='scotoma'){var g=x.createRadialGradient(ox+sz/2+12,oy+sz/2,4,ox+sz/2+12,oy+sz/2,70);g.addColorStop(0,'rgba(120,120,120,.95)');g.addColorStop(1,'rgba(120,120,120,0)');x.fillStyle=g;x.beginPath();x.arc(ox+sz/2+12,oy+sz/2,70,0,6.283);x.fill()}
   opdLabel(x,'Amsler grid as the '+(st.eye==='R'?'right':'left')+' eye sees it (drawn from the patient’s description)',12,20)}
  function plates(x,st){x.fillStyle='#e9e4d8';x.fillRect(0,0,W,H);x.drawImage(plate,190,90,220,220);var c=st.c;
   opdLabel(x,'Pseudo-isochromatic plate (an original design for practice; not a test plate). A normal eye reads “'+st.plateN+'”.',12,20);
   opdLabel(x,'Plates read: right '+c.plates[0]+'/15, left '+c.plates[1]+'/15',12,H-12)}
  function face(x,st){var c=st.c,big=/right pupil 6/.test(c.pupils);var r=opdFace(x,W,H,{cx:300,ey:150,s:4.8},{R:{up:4,lo:5,pupil:big?(st.pilo?3:6):3.4},L:{up:4,lo:5,pupil:3.5}});
   if(st.eye){var oc=st.eye==='R'?'L':'R',g=r[oc];x.fillStyle='rgba(30,30,35,.92)';x.beginPath();x.ellipse(g.cx,g.cy,80,58,0,0,6.283);x.fill();opdLabel(x,'occluder',g.cx-24,g.cy+4)}
   opdLabel(x,'Patient’s right',12,20);opdLabel(x,'Patient’s left',W-12,20,'right');opdLabel(x,'Testing the '+(st.eye==='R'?'right':'left')+' eye (other covered)',12,H-12)}
  function draw(x,st){({face:face,field:field,amsler:amsler,plates:plates})[st.view](x,st)}
  function down(p,st,api){if(st.view!=='field'||!p)return;var gx=(p.x-300)/170*60,gy=-(p.y-210)/170*60;if(gx*gx+gy*gy>3600)return;var t=st.c.field[st.eye];
   var s=t==='tube'&&st.dist===2?Math.hypot(gx,gy)<=10:seen(t,st.eye,gx,gy);st.pts.push({x:gx,y:gy,s:s,e:st.eye,d:st.dist});api.say(s?'“Yes, I see your hand move.”':'“No, I can’t see anything there.”');return true}
  function tools(st,api){var c=st.c;return [
   {l:'Eye tested',b:[{t:'Right (cover left)',on:st.eye==='R',f:function(){st.eye='R'}},{t:'Left (cover right)',on:st.eye==='L',f:function(){st.eye='L'}}]},
   {l:'View',b:[{t:'Patient',on:st.view==='face',f:function(){st.view='face'}},{t:'Confrontation field',on:st.view==='field',f:function(){st.view='field'}},{t:'Amsler grid',on:st.view==='amsler',f:function(){st.view='amsler';api.say('Amsler grid, '+(st.eye==='R'?'right':'left')+' eye: '+{normal:'all lines straight, no gaps',wavy:'lines wavy and bent near the centre (metamorphopsia)',scotoma:'a grey blurred patch over the centre'}[c.ams[st.eye]]+'.')}},{t:'Colour plates',on:st.view==='plates',f:function(){st.view='plates';api.say('Colour plates: right '+c.plates[0]+'/15, left '+c.plates[1]+'/15.')}}]},
   st.view==='field'?{l:'Field test',b:[{t:'Test at 1 m',on:st.dist===1,f:function(){st.dist=1}},{t:'Test at 2 m',on:st.dist===2,f:function(){st.dist=2}},{t:'Clear marks',f:function(){st.pts=[]}}]}:null,
   {l:'Bedside tests',b:[{t:'Acuity',f:function(){api.say('Acuity: '+c.va+'. Pinhole: '+c.ph+'. Near: '+c.near+'.')}},{t:'Red desaturation',f:function(){api.say('Red cap comparison: '+c.red+'.')}},{t:'Swinging light',f:function(){api.say('Pupils: '+c.pupils+'.')}},{t:'Near reaction',f:function(){api.say('Near response: '+c.lnd+'.')}},
    {t:'Photostress',f:function(){api.say('Photostress recovery: '+c.stress+'.')}},{t:'Eye movements',f:function(){api.say('Eye movements: '+c.mot+'.')}},{t:'Fundus',f:function(){api.say('Fundus: '+c.fundus+'.')}},{t:'History and general',f:function(){api.say(c.extra||'No other relevant history.')}},
    st.cs.pilo?{t:'Pilocarpine 0.125%',on:st.pilo,f:function(){st.pilo=true;api.say(st.cs.pilo)}}:null]}]}
  opdShell(root,{W:W,H:H,cases:C,init:init,tools:tools,draw:draw,down:down,
   hint:'Test each eye: acuity, colour, red desaturation, pupils, the field and the Amsler grid, then choose again.',
   note:'Test one eye at a time. In the confrontation field, click where you show your hand; the patient answers. A teaching model; drawings are original.'})};

 /* ---------- Children's eye examination: red reflex, fixation, gratings, corneal size, ROP screening ---------- */
 M.paeds=function(root){
  var W=600,H=400;
  var CPD=[0.32,0.43,0.64,0.86,1.3,1.6,2.4,3.2,4.8,6.5,9.8,13,19,26];
  function E0(o){var d={rr:'normal',hx:0,hy:0,cd:10.5,haze:0,pupil:4,nyst:false};for(var k in o)d[k]=o[k];return d}
  function C0(o){var d={age:'',R:E0({}),L:E0({}),fix:'central, steady and maintained in each eye; no preference',cover:'no movement on cover–uncover',va:'',grat:{R:6.5,L:6.5},iop:'',pupils:'equal and reactive',ant:'clear corneas and lenses',fundus:'normal',rop:null,hist:'',epic:false,skin:'#e3b896',eyeFollow:true,poke:false};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'White glow in photos',c:C0({age:'18 months',L:E0({rr:'white',hx:-1.2}),cover:'the left eye turns in when the right is fixing; the left eye takes up fixation poorly',fix:'right eye: central, steady, maintained. Left eye: does not hold fixation',grat:{R:9.8,L:0.86},fundus:'left: a large white elevated retinal mass with dilated feeding vessels and calcified flecks; right normal',hist:'Parents noticed a white pupil in flash photos for 2 months, and now a turn of the left eye. No family history.'}),
   h:'Girl, 18 months. A white glow in the left pupil in flash photographs; recently the left eye turns in. Do the red reflex test with the ophthalmoscope from about 1 m in a dim room.',
   steps:[{q:'What must you suspect?',o:['Retinoblastoma','Congenital cataract','Coats disease','Pseudostrabismus'],a:0,e:'Leukocoria with a new squint in a toddler: retinoblastoma until proved otherwise. The fundus shows a white elevated mass with calcification and feeding vessels.',w:{1:'A cataract is in the lens; here the lens is clear and the white reflex comes from the retina.',2:'Coats disease is usually yellow exudation in boys, without calcification.',3:'There is a true deviation and an abnormal reflex.'}},
    {q:'What is the next step?',o:['Same-week referral to an ocular oncology centre; examination under anaesthesia, ultrasound and MRI of the orbits and brain; never biopsy or open the eye','Patch the right eye for amblyopia','Review in 6 months','Prescribe glasses'],a:0,e:'Needle biopsy risks spreading the tumour outside the eye.'},
    {q:'Why is the red reflex test done in every baby?',o:['It picks up cataract, retinoblastoma, large refractive errors and squint early, when treatment saves sight and life','It measures pressure','It tests colour vision','It is a test for glaucoma only'],a:0,e:'Check at birth, at 6–8 weeks and whenever parents mention a white or odd reflex.'}],
   find:['Left white pupillary reflex (leukocoria).','Left esotropia; poor left fixation.','White elevated retinal mass with calcification.']},
  {t:'Six-week-old who does not look at faces',c:C0({age:'6 weeks',R:E0({rr:'cataract'}),L:E0({rr:'cataract'}),fix:'does not fix or follow a face with either eye; no nystagmus yet',grat:{R:0.43,L:0.43},ant:'dense central lens opacities in both eyes; corneas clear',fundus:'no clear view through either pupil',hist:'Mother had a rash in early pregnancy? No; father had cataract surgery as a child.'}),
   h:'Boy, 6 weeks. Parents say he does not look at their faces. Father had “cataract operations as a child”.',
   steps:[{q:'What is the diagnosis?',o:['Bilateral congenital cataract','Retinoblastoma','Delayed visual maturation','Congenital glaucoma'],a:0,e:'Dull red reflexes with central dark opacities in both eyes, poor fixation, and an affected father (autosomal dominant inheritance is common).',w:{1:'The reflex is dark with a central shadow, not white from the retina.',2:'Delayed visual maturation has normal reflexes and normal eyes.',3:'The corneas are clear and not enlarged.'}},
    {q:'How urgent is surgery?',o:['Urgent: visually significant bilateral cataracts are removed by about 8–10 weeks of age (unilateral by about 6 weeks) to prevent deprivation amblyopia and nystagmus','Wait until age 2','Wait until school age','Surgery is never needed'],a:0,e:'Infant Aphakia Treatment Study: in infants, aphakia with contact lenses is often preferred over an IOL under 7 months.'},
    {q:'What else is needed?',o:['Optical correction after surgery (contact lenses or glasses), amblyopia treatment, glaucoma follow-up for life, and paediatric review for systemic causes when not inherited','Nothing after surgery','Only an annual check','Patching both eyes'],a:0,e:'Aphakic glaucoma develops in a significant proportion over the years.'}],
   find:['Dull red reflexes with central dark opacities in both eyes.','No fixation or following.','Family history.']},
  {t:'Baby who hides from the light',c:C0({age:'3 months',R:E0({cd:12.5,haze:0.6,rr:'dull'}),L:E0({cd:11,haze:0.2}),iop:'right 32 mmHg, left 22 mmHg (under sedation; examination under anaesthesia needed)',ant:'right cornea enlarged and hazy with horizontal breaks in Descemet membrane (Haab striae); left mildly hazy',fix:'fixes and follows with the left eye; poorly with the right',grat:{R:0.86,L:3.2},hist:'Watery eyes since birth; screws up his eyes in daylight; rubs them.'}),
   h:'Boy, 3 months. Watering eyes, dislikes light and keeps his eyes shut outdoors. The right eye looks bigger. Measure the corneal diameter.',
   steps:[{q:'What is the diagnosis?',o:['Primary congenital glaucoma','Nasolacrimal duct obstruction','Megalocornea (benign)','Congenital cataract'],a:0,e:'The triad of epiphora, photophobia and blepharospasm with an enlarged (over 12 mm), hazy cornea, Haab striae and raised pressure.',w:{1:'A blocked duct waters but does not cause photophobia, a big hazy cornea or raised pressure.',2:'Megalocornea is clear, without striae or raised pressure.',3:'The lens is not the problem.'}},
    {q:'What corneal diameter is abnormal at this age?',o:['More than about 11.5–12 mm in the first year','More than 9 mm','More than 15 mm only','Corneal size does not matter'],a:0,e:'Measure horizontal visible iris diameter with calipers or a ruler.'},
    {q:'Management?',o:['Examination under anaesthesia (pressure, corneal diameter, axial length, gonioscopy, optic disc), then angle surgery (goniotomy or trabeculotomy); treat amblyopia and refractive error','Lubricants and review','Probing of the tear duct','Topical steroids'],a:0,e:'Medicines only bridge to surgery in primary congenital glaucoma.'}],
   find:['Right corneal diameter 12.5 mm, hazy, with Haab striae.','Photophobia and watering.','Raised IOP.']},
  {t:'Failed school vision screening, eyes look straight',c:C0({age:'5 years',R:E0({rr:'aniso'}),L:E0({}),fix:'objects strongly when the left eye is covered; happy when the right is covered',grat:{R:6.5,L:26},va:'right 6/36, left 6/6 (crowded letters)',cover:'no movement on cover test',hist:'Never complained. Cycloplegic refraction: right +5.00 DS, left +0.50 DS.'}),
   h:'Boy, 5. Failed vision screening at school; eyes look straight. Look at the red reflexes together (Brückner test) and test fixation preference.',
   steps:[{q:'What is the diagnosis?',o:['Right anisometropic amblyopia (right hyperopia)','Right esotropia','Bilateral cataract','Normal eyes'],a:0,e:'Unequal red reflexes (a brighter crescent in the right pupil), straight eyes, a strong objection to covering the good eye, and right acuity 6/36 with +5.00 D of right hyperopia.',w:{1:'There is no movement on the cover test.',2:'The reflexes are bright, not dark.',3:'Acuity and the reflexes are unequal.'}},
    {q:'What does the Brückner test show?',o:['Both red reflexes seen together through the ophthalmoscope at about 1 m: asymmetry in brightness or crescents suggests anisometropia, squint or media opacity','The pressure','Colour vision','Corneal sensation'],a:0,e:'A brighter reflex in one eye can also mean that eye is deviated.'},
    {q:'Management?',o:['Full cycloplegic glasses worn for about 16 weeks (many improve with glasses alone), then patching of the left eye (2 hours a day is often enough for moderate amblyopia) or atropine penalisation','Patch the right eye','Surgery','Wait until age 8'],a:0,e:'PEDIG trials: glasses first; 2 hours of daily patching is as good as 6 for moderate amblyopia.'}],
   find:['Asymmetric red reflexes (Brückner).','Strong objection to covering the good left eye.','Right 6/36; right hyperopia +5.00 D.']},
  {t:'Left eye turns in, vision poor in that eye',c:C0({age:'4 years',L:E0({hx:-2.2}),fix:'right eye fixes; the left eye does not take up or hold fixation when the right is covered (fixation preference)',cover:'covering the right eye: the left eye moves outwards to fix, and the right takes up fixation again as soon as it is uncovered',grat:{R:26,L:3.2},va:'right 6/6, left 6/24',hist:'Left eye has turned in since age 2. Cycloplegic refraction: +2.00 both eyes.'}),
   h:'Girl, 4. Left eye turns in all the time since age 2. Look at the corneal light reflexes and test fixation.',
   steps:[{q:'What is the diagnosis?',o:['Left esotropia with left strabismic amblyopia','Pseudostrabismus','Right exotropia','Anisometropic amblyopia without squint'],a:0,e:'The left corneal reflex is displaced temporally (Hirschberg), the left eye moves outwards to fix when the right is covered, and fixation returns at once to the right eye: a strong preference, meaning amblyopia of the left eye.',w:{1:'The reflexes are not symmetrical and the cover test shows movement.',2:'The deviated eye is the left, turning in.',3:'There is a manifest squint.'}},
    {q:'How do you estimate the angle from the corneal reflex?',o:['Hirschberg: about 1 mm of decentration is roughly 7° (about 15Δ); at the pupil margin about 15°, mid-iris about 30°, limbus about 45°','Count the lashes','Measure pupil size','Use the Schirmer test'],a:0,e:'Krimsky (prisms until the reflexes are centred) is more accurate in children who cannot do the cover test.'},
    {q:'Management?',o:['Glasses for any significant refractive error, patching of the right eye to treat the amblyopia, then surgery for the remaining squint once vision is equal or stable','Surgery first, then glasses','Patch the left eye','No treatment'],a:0,e:'Treat amblyopia before surgery so fusion has the best chance.'}],
   find:['Left corneal reflex displaced temporally (esotropia).','Left eye moves out to fix; fixation preference for the right.','Left 6/24.']},
  {t:'“His eyes look crossed”',c:C0({age:'10 months',R:E0({}),L:E0({}),epic:true,fix:'central, steady and maintained in each eye; alternates freely',cover:'no movement on cover–uncover or alternate cover',grat:{R:9.8,L:9.8},hist:'Parents and grandmother think his eyes cross, especially when he looks to the side.'}),
   h:'Boy, 10 months. Parents think his eyes cross, especially when he looks to the side. Broad nasal bridge.',
   steps:[{q:'What is the diagnosis?',o:['Pseudostrabismus from epicanthal folds and a broad nasal bridge','Infantile esotropia','Sixth nerve palsy','Duane syndrome'],a:0,e:'The epicanthal folds hide the nasal sclera, so the eyes look turned in, but the corneal reflexes are centred and symmetrical and the cover test shows no movement.',w:{1:'Infantile esotropia shows displaced reflexes and movement on cover testing.',2:'Movements are full.',3:'No retraction or limited abduction.'}},
    {q:'Which simple test shows the eyes are straight?',o:['Symmetrical corneal light reflexes (Hirschberg) and no movement on cover test','Schirmer test','Colour vision','Visual fields'],a:0,e:'Pinching the skin over the bridge of the nose shows the hidden sclera.'},
    {q:'What should you tell the parents?',o:['The eyes are straight; the appearance improves as the nasal bridge develops; return if they see a real turn, as pseudostrabismus does not protect against true squint later','Surgery is needed','Patch one eye','Glasses are needed'],a:0,e:'Do a cycloplegic refraction if there is any doubt.'}],
   find:['Symmetrical, centred corneal reflexes.','No movement on any cover test.','Epicanthal folds; broad nasal bridge.']},
  {t:'ROP screening: 34 weeks, baby born at 27 weeks',c:C0({age:'born at 27 weeks, 900 g; now 34 weeks postmenstrual age',rop:{zone:2,stage:3,plus:true,ar:false},hist:'Ventilated for 3 weeks; sepsis once. Third screening examination.'}),
   h:'Baby born at 27 weeks weighing 900 g, now 34 weeks postmenstrual age. Indirect ophthalmoscopy with a 28D lens and a speculum. Switch on the zone overlay to judge the zone.',
   steps:[{q:'Classify the ROP (ICROP3).',o:['Zone II, stage 3, with plus disease','Zone I, stage 1, no plus','Zone III, stage 2, no plus','Stage 5 (total detachment)'],a:0,e:'Extraretinal fibrovascular proliferation along the ridge (stage 3) in zone II, with dilated, tortuous posterior pole vessels in at least two quadrants (plus disease).',w:{1:'The junction lies beyond the zone I circle, and there is proliferation on the ridge.',2:'The temporal retina is not vascularised to the ora in this eye, and plus is present.',3:'The retina is attached.'}},
    {q:'Does this need treatment?',o:['Yes: this is type 1 ROP (zone II, stage 2 or 3 with plus): treat within 48–72 hours','No: review in 2 weeks','No: discharge','Only if it reaches stage 5'],a:0,e:'ETROP type 1: zone I any stage with plus; zone I stage 3 without plus; zone II stage 2 or 3 with plus.'},
    {q:'Which treatments are used?',o:['Laser photocoagulation to the avascular retina, or intravitreal anti-VEGF (e.g. ranibizumab, as in RAINBOW), with long follow-up for reactivation after anti-VEGF','Oral steroids','Cryotherapy only after detachment','Observation'],a:0,e:'After anti-VEGF, reactivation can occur late: screen until vascularisation is complete.'}],
   find:['Ridge with extraretinal fibrovascular proliferation (stage 3).','Junction in zone II.','Plus disease: dilated, tortuous posterior pole vessels.']},
  {t:'ROP screening: ridge without plus',c:C0({age:'born at 29 weeks, 1150 g; now 35 weeks postmenstrual age',rop:{zone:2,stage:2,plus:false,ar:false},hist:'Second screening examination.'}),
   h:'Baby born at 29 weeks, now 35 weeks. Examine the periphery and the posterior pole vessels.',
   steps:[{q:'Classify the ROP.',o:['Zone II, stage 2, no plus','Zone II, stage 3, with plus','Zone I, stage 3','No ROP'],a:0,e:'An elevated ridge (stage 2) at the junction in zone II with normal posterior pole vessels.',w:{1:'There is no proliferation on the ridge and no plus.',2:'The junction lies outside zone I.',3:'There is a ridge.'}},
    {q:'What is the plan?',o:['Not type 1: re-examine in about 1–2 weeks (sooner if signs worsen)','Laser today','Discharge from screening','Re-examine in 3 months'],a:0,e:'Zone II stage 2 without plus can regress or progress; it needs close review.'},
    {q:'When can screening stop?',o:['When the retina is fully vascularised to zone III with no risk of progression, or ROP has regressed (local guidelines give criteria, often around 45 weeks postmenstrual age)','After the first normal exam','At discharge from the neonatal unit only','Never'],a:0,e:'Babies treated with anti-VEGF need longer follow-up.'}],
   find:['Ridge (stage 2) in zone II.','No plus disease.']},
  {t:'ROP screening: very small baby, flat vessels',c:C0({age:'born at 24 weeks, 600 g; now 31 weeks postmenstrual age',rop:{zone:1,stage:0,plus:true,ar:true},hist:'First screening examination; very unwell neonatal course.'}),
   h:'Baby born at 24 weeks weighing 600 g, now 31 weeks. The posterior pole vessels look abnormal. Look at the zone overlay.',
   steps:[{q:'What is this?',o:['Aggressive ROP (A-ROP) in zone I','Zone III stage 1','Normal immature retina','Stage 5 ROP'],a:0,e:'A posterior, flat network of abnormal vessels at an indistinct junction in zone I, with marked plus disease, in a very premature baby; it may not show the classic stages.',w:{1:'The junction is posterior, inside zone I.',2:'There is severe plus disease.',3:'The retina is attached.'}},
    {q:'How urgent is treatment?',o:['Urgent: treat as soon as possible (within 24–48 hours), often with anti-VEGF or dense laser','Review in 2 weeks','Treat only if a ridge appears','No treatment needed'],a:0,e:'A-ROP can progress to detachment rapidly.'},
    {q:'Why does zone I matter?',o:['The more posterior the disease, the higher the risk of an unfavourable outcome; zone I disease is the most dangerous','Zone I is the least important','Zone does not matter','Zone I means the periphery'],a:0,e:'Zone I: a circle centred on the disc with a radius twice the disc–fovea distance.'}],
   find:['Posterior zone I junction, flat neovascular network.','Severe plus disease.']},
  {t:'Baby who pokes his eyes and does not look at lights',c:C0({age:'5 months',R:E0({nyst:true}),L:E0({nyst:true}),fix:'does not fix or follow; roving, wandering eye movements (nystagmus)',grat:{R:0.32,L:0.32},pupils:'sluggish reaction to light; pupils may constrict in the dark (paradoxical response)',ant:'clear corneas and lenses',fundus:'near-normal fundi with slightly narrow vessels',poke:true,hist:'Parents note he presses his fingers into his eyes; no response to lights. Parents are first cousins.'}),
   h:'Boy, 5 months. Does not look at faces or lights; eyes wander; he pokes his fists into his eyes. Parents are cousins.',
   steps:[{q:'What is the most likely diagnosis?',o:['Leber congenital amaurosis (a severe inherited retinal dystrophy)','Delayed visual maturation','Bilateral congenital cataract','Cortical visual impairment from a birth injury'],a:0,e:'Very poor vision from birth with roving nystagmus, sluggish or paradoxical pupils, eye poking (the oculodigital sign) and a near-normal fundus in a child of a consanguineous marriage.',w:{1:'Delayed visual maturation has normal pupils and no nystagmus, and improves by about 6 months.',2:'The lenses are clear.',3:'There is no history of birth injury, and pupils are usually normal in cortical impairment.'}},
    {q:'Which test confirms it?',o:['Electroretinogram (ERG): severely reduced or flat; then genetic testing','CT of the brain','Schirmer test','Corneal topography'],a:0,e:'Gene therapy (voretigene neparvovec) is approved for RPE65-related disease.'},
    {q:'Management?',o:['Genetic diagnosis and counselling; early-intervention and low-vision services; refraction (often high hyperopia); check for associated systemic disease','Patching','Cataract surgery','Observation only'],a:0,e:'Early sensory and developmental support matters for every visually impaired infant.'}],
   find:['No fixation; roving nystagmus.','Sluggish or paradoxical pupils.','Eye poking (oculodigital sign).','Near-normal fundus.']}
  ];
  function init(st){st.view=st.c.rop?'rop':'face';st.rr=false;st.pen=false;st.cov=null;st.ci=4;st.side=1;st.zones=false;st.close=null;st.rec={}}
  function eyeP(st,e){var p=st.c[e],nx=p.nyst?Math.sin(st.t*2.2+(e==='R'?0:0.3))*1.5:0;return {up:4,lo:5,gx:p.hx+nx,gy:p.hy,pupil:p.pupil,crease:5,fw:p.cd>11.5?26:25,iris:'#4a2c18',reflex:false}}
  function reflexCol(t){return {normal:['rgba(235,90,40,.95)','rgba(255,170,90,.9)'],white:['rgba(245,245,240,.98)','rgba(255,255,255,1)'],cataract:['rgba(150,50,20,.9)','rgba(170,80,40,.9)'],dull:['rgba(150,60,30,.85)','rgba(180,90,50,.8)'],aniso:['rgba(245,110,45,.95)','rgba(255,235,170,1)']}[t]}
  function face(x,st){var c=st.c,dark=st.rr;var r=opdFace(x,W,H,{cx:300,ey:160,s:4.6,ipd:52},{R:eyeP(st,'R'),L:eyeP(st,'L'),skin:c.skin,mouth:'closed'});
   if(c.epic){x.fillStyle=c.skin;[['R',r.R],['L',r.L]].forEach(function(q){var g=q[1],d=q[0]==='R'?1:-1;x.beginPath();x.moveTo(g.ic+d*4,g.icY-16);x.quadraticCurveTo(g.ic-d*10,g.icY,g.ic+d*4,g.icY+12);x.lineTo(g.ic+d*14,g.icY);x.closePath();x.fill();x.strokeStyle='rgba(140,90,60,.5)';x.lineWidth=1.5;x.beginPath();x.moveTo(g.ic+d*4,g.icY-16);x.quadraticCurveTo(g.ic-d*10,g.icY,g.ic+d*4,g.icY+12);x.stroke()})}
   ['R','L'].forEach(function(e){var p=c[e],g=r[e];if(p.haze){x.fillStyle='rgba(210,225,235,'+(0.45*p.haze)+')';x.beginPath();x.arc(g.cx,g.cy,5.75*4.6*(p.cd/11),0,6.283);x.fill()}});
   if(dark){x.fillStyle='rgba(5,8,12,.78)';x.fillRect(0,0,W,H);['R','L'].forEach(function(e){var p=c[e],g=r[e],pr=Math.max(p.pupil,5.5)/2*4.6,col=reflexCol(p.rr);
     var gr=x.createRadialGradient(g.cx-pr*0.2,g.cy-pr*0.2,1,g.cx,g.cy,pr);gr.addColorStop(0,col[1]);gr.addColorStop(1,col[0]);x.fillStyle=gr;x.beginPath();x.arc(g.cx,g.cy,pr,0,6.283);x.fill();
     if(p.rr==='cataract'){x.fillStyle='rgba(30,20,15,.85)';x.beginPath();x.arc(g.cx,g.cy,pr*0.55,0,6.283);x.fill()}
     if(p.rr==='aniso'){x.fillStyle='rgba(255,245,200,.95)';x.beginPath();x.arc(g.cx,g.cy+pr*0.55,pr*0.6,Math.PI*1.1,Math.PI*1.9,true);x.fill()}
     if(Math.abs(p.hx)>0.5){x.fillStyle='rgba(255,210,150,.35)';x.beginPath();x.arc(g.cx,g.cy,pr,0,6.283);x.fill()}});opdLabel(x,'Dim room; direct ophthalmoscope from about 1 m, both pupils together (Brückner)',12,H-12)}
   if(st.pen&&!dark){['R','L'].forEach(function(e){var g=r[e],p=c[e];x.fillStyle='rgba(255,255,255,.97)';x.beginPath();x.arc(g.cx-p.hx*4.6+(e==='R'?2:-2),g.cy+p.hy*4.6,2.6,0,6.283);x.fill()})}
   if(st.cov){var g2=r[st.cov];x.fillStyle='rgba(30,30,35,.94)';x.beginPath();x.ellipse(g2.cx,g2.cy,70,50,0,0,6.283);x.fill();opdLabel(x,'occluder',g2.cx-24,g2.cy+4)}
   if(c.poke){x.fillStyle='rgba(225,170,140,.95)';x.strokeStyle='rgba(140,90,60,.8)';x.lineWidth=2;x.beginPath();x.ellipse(r.R.cx-6,r.R.cy+30,24,17,0.3,0,6.283);x.fill();x.stroke();opdLabel(x,'fist pressing on the eye',r.R.cx-60,r.R.cy+78)}
   opdLabel(x,'Patient’s right',12,20);opdLabel(x,'Patient’s left',W-12,20,'right');if(st.pen&&!dark)opdLabel(x,'Penlight held in front: look at the corneal reflexes',12,H-12)}
  function close(x,st){var e=st.close,p=st.c[e],s=14,ox=W/2,oy=210;x.fillStyle='#e3b896';x.fillRect(0,0,W,H);var g=opdEye(x,ox,oy,s*(p.cd/11)*0.9,e,{up:5.5,lo:6,pupil:p.pupil,crease:5,fw:25,iris:'#4a2c18'});
   if(p.haze){x.fillStyle='rgba(215,228,238,'+(0.5*p.haze)+')';x.beginPath();x.arc(g.cx,g.cy,5.75*s*(p.cd/11)*0.9,0,6.283);x.fill();if(p.cd>12){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;[-14,8].forEach(function(dy){x.beginPath();x.moveTo(g.cx-50,g.cy+dy);x.quadraticCurveTo(g.cx,g.cy+dy-6,g.cx+46,g.cy+dy+2);x.stroke()})}}
   var rad=5.75*s*(p.cd/11)*0.9,ry=g.cy+rad+18,k=rad*2/p.cd;x.fillStyle='rgba(250,250,240,.92)';x.fillRect(g.cx-rad-30,ry,2*rad+60,30);x.fillStyle='#222';x.font='10px sans-serif';
   for(var mm=0;mm<=Math.ceil(p.cd)+4;mm++){var X=g.cx-rad-2*k+mm*k;if(X>g.cx+rad+28)break;x.fillRect(X,ry,1,mm%5?7:13);if(mm%5===0)x.fillText(String(mm),X-3,ry+25)}
   opdLabel(x,(e==='R'?'Right':'Left')+' cornea, close-up with a millimetre ruler (zero 2 mm left of the limbus)',12,20)}
  function cards(x,st){var c=st.c,cp=CPD[st.ci],eye=st.cov?(st.cov==='R'?'L':'R'):'R',thr=c.grat[eye],seen=cp<=thr;x.fillStyle='#8a8a88';x.fillRect(0,0,W,H);
   x.fillStyle='#a7a7a5';x.fillRect(40,200,520,170);var gx=st.side>0?80:380,per=Math.max(2,Math.round(80/(cp*2.2)));x.save();x.beginPath();x.rect(gx,225,140,120);x.clip();
   if(per<3){x.fillStyle='#a7a7a5';x.fillRect(gx,225,140,120)}else{for(var X=gx;X<gx+140;X+=per*2){x.fillStyle='#111';x.fillRect(X,225,per,120);x.fillStyle='#f2f2f2';x.fillRect(X+per,225,per,120)}}x.restore();
   x.fillStyle='#333';x.beginPath();x.arc(300,285,5,0,6.283);x.fill();opdLabel(x,'peephole',282,305);
   var fy=110;x.fillStyle=c.skin;x.beginPath();x.ellipse(300,fy,90,80,0,0,6.283);x.fill();var look=seen?(st.side>0?-6:6):Math.sin(st.t*1.3)*4;
   [-1,1].forEach(function(d){var ex=300+d*34;x.fillStyle='#f6f1ea';x.beginPath();x.ellipse(ex,fy-8,18,10,0,0,6.283);x.fill();x.fillStyle='#3a2414';x.beginPath();x.arc(ex+look,fy-8+(seen?6:0),7,0,6.283);x.fill()});
   if(st.cov){var cx2=300+(st.cov==='R'?-34:34);x.fillStyle='rgba(30,30,35,.94)';x.beginPath();x.ellipse(cx2,fy-8,24,16,0,0,6.283);x.fill()}
   opdLabel(x,'Grating card '+(st.ci+1)+' of '+CPD.length+': '+cp+' cycles/degree at 55 cm (original practice card). '+(st.cov?'Testing the '+(eye==='R'?'right':'left')+' eye.':'Both eyes open.'),12,20);
   opdLabel(x,seen?'The baby looks towards the stripes.':'No consistent look towards either side.',12,H-12)}
  function rop(x,st){var R=st.c.rop;x.fillStyle='#0b0d10';x.fillRect(0,0,W,H);var cx=190,cy=210,disc={x:cx,y:cy},fov={x:cx+70,y:cy+4},r1=140,jr=R.zone===1?110:(R.zone===2?235:330);
   x.save();x.beginPath();x.arc(cx+60,cy,300,0,6.283);x.clip();x.fillStyle='#c8735a';x.fillRect(0,0,W,H);
   x.fillStyle='rgba(205,200,190,.82)';x.beginPath();x.rect(0,0,W,H);x.arc(cx,cy,jr,6.283,0,true);x.fill();
   if(R.stage>=1&&!R.ar){x.strokeStyle=R.stage>=2?'rgba(250,235,225,.95)':'rgba(240,235,225,.85)';x.lineWidth=R.stage===1?2:(R.stage===2?7:10);x.beginPath();x.arc(cx,cy,jr,-1.2,1.2);x.stroke();
    if(R.stage===3){x.strokeStyle='rgba(200,40,50,.85)';x.lineWidth=3;for(var a=-1.1;a<1.1;a+=0.06){x.beginPath();x.moveTo(cx+Math.cos(a)*(jr-2),cy+Math.sin(a)*(jr-2));x.lineTo(cx+Math.cos(a+0.03)*(jr-9),cy+Math.sin(a+0.03)*(jr-9));x.stroke()}}}
   if(R.ar){x.strokeStyle='rgba(200,40,50,.6)';x.lineWidth=1.2;for(var b=0;b<60;b++){var a2=b/60*6.283;x.beginPath();x.moveTo(cx+Math.cos(a2)*(jr-12),cy+Math.sin(a2)*(jr-12));x.lineTo(cx+Math.cos(a2+0.05)*jr,cy+Math.sin(a2+0.05)*jr);x.lineTo(cx+Math.cos(a2+0.09)*(jr-8),cy+Math.sin(a2+0.09)*(jr-8));x.stroke()}}
   var plus=R.plus;[[-0.8,1],[0.8,1],[-2.3,0.8],[2.3,0.8],[0.2,0.6],[-0.2,0.6],[3.14,0.7]].forEach(function(v,i){var a=v[0];x.strokeStyle=i%2?'rgba(150,20,25,.95)':'rgba(120,10,20,.95)';x.lineWidth=plus?5:3;x.beginPath();x.moveTo(cx,cy);
    for(var d=10;d<jr-6;d+=8){var tw=plus?Math.sin(d*0.18+i)*(d<120?7:3):Math.sin(d*0.05+i)*1.5;x.lineTo(cx+Math.cos(a+d*0.0009*(i%2?1:-1))*d-Math.sin(a)*tw,cy+Math.sin(a+d*0.0009)*d+Math.cos(a)*tw)}x.stroke()});
   x.fillStyle='#f3d79a';x.beginPath();x.arc(cx,cy,14,0,6.283);x.fill();x.fillStyle='rgba(120,40,30,.6)';x.beginPath();x.arc(fov.x,fov.y,8,0,6.283);x.fill();x.restore();
   if(st.zones){x.strokeStyle='rgba(120,200,255,.85)';x.setLineDash([6,5]);x.lineWidth=2;x.beginPath();x.arc(cx,cy,r1,0,6.283);x.stroke();x.beginPath();x.arc(cx,cy,280,0,6.283);x.stroke();x.setLineDash([]);opdLabel(x,'zone I',cx-20,cy-r1-6);opdLabel(x,'zone II',cx+120,cy-250);opdLabel(x,'zone III',W-90,40)}
   opdLabel(x,'Right eye, temporal retina to your right (drawn upright for clarity; original drawing)',12,20)}
  function draw(x,st){({face:face,close:close,cards:cards,rop:rop})[st.view](x,st)}
  function tools(st,api){var c=st.c;if(c.rop)return [{l:'View',b:[{t:'Fundus (indirect, 28D)',on:true,f:function(){}},{t:'Zone overlay',on:st.zones,f:function(){st.zones=!st.zones}}]},{l:'Notes',b:[{t:'History',f:function(){api.say(c.hist)}},{t:'Posterior pole vessels',f:function(){api.say('Posterior pole vessels: '+(c.rop.plus?'dilated and tortuous in all four quadrants (plus disease)':'normal calibre, not tortuous (no plus)')+'.')}},{t:'Look at the junction',f:function(){api.say('Junction: '+(c.rop.ar?'flat, indistinct network of abnormal vessels close to the disc':(c.rop.stage===3?'raised ridge with extraretinal fibrovascular tissue':(c.rop.stage===2?'raised pink-white ridge':'flat white demarcation line')))+'.')}}]}];
   return [{l:'View',b:[{t:'Child',on:st.view==='face',f:function(){st.view='face'}},{t:'Grating cards',on:st.view==='cards',f:function(){st.view='cards'}},{t:'Right cornea + ruler',on:st.view==='close'&&st.close==='R',f:function(){st.view='close';st.close='R'}},{t:'Left cornea + ruler',on:st.view==='close'&&st.close==='L',f:function(){st.view='close';st.close='L'}}]},
    st.view==='cards'?{l:'Cards',b:[{t:'Coarser',f:function(){st.ci=Math.max(0,st.ci-1);st.side=Math.random()<0.5?1:-1}},{t:'Finer',f:function(){st.ci=Math.min(CPD.length-1,st.ci+1);st.side=Math.random()<0.5?1:-1}},{t:'Swap side',f:function(){st.side=-st.side}}]}:null,
    {l:'Light',b:[{t:'Red reflex (Brückner)',on:st.rr,f:function(){st.rr=!st.rr;st.pen=false;st.view='face'}},{t:'Penlight (Hirschberg)',on:st.pen,f:function(){st.pen=!st.pen;st.rr=false;st.view=st.view==='cards'?'face':st.view}}]},
    {l:'Cover',b:[{t:'Cover right',on:st.cov==='R',f:function(){st.cov=st.cov==='R'?null:'R';if(st.cov)api.say('Covering the right eye: '+c.fix+'.')}},{t:'Cover left',on:st.cov==='L',f:function(){st.cov=st.cov==='L'?null:'L';if(st.cov)api.say('Covering the left eye: '+c.fix+'.')}},{t:'Cover test',f:function(){api.say('Cover test: '+c.cover+'.')}}]},
    {l:'More',b:[{t:'History',f:function(){api.say((c.age?'Age '+c.age+'. ':'')+c.hist)}},{t:'Fixation',f:function(){api.say('Fixation: '+c.fix+'.')}},c.va?{t:'Acuity',f:function(){api.say('Visual acuity: '+c.va+'.')}}:null,{t:'Pupils',f:function(){api.say('Pupils: '+c.pupils+'.')}},{t:'Anterior segment',f:function(){api.say('Anterior segment: '+c.ant+'.')}},c.iop?{t:'IOP',f:function(){api.say('IOP: '+c.iop+'.')}}:null,{t:'Fundus',f:function(){api.say('Fundus: '+c.fundus+'.')}}]}]}
  function extra(st,api,pan){var c=st.c;if(c.rop)return;var box=el('div',{style:'margin:8px 0;padding:6px 0;border-top:1px solid rgba(127,127,127,.3);border-bottom:1px solid rgba(127,127,127,.3)'});
   box.appendChild(el('div',{'class':'ss-h'},'Record (optional)'));var row=el('div',{'class':'ss-row'});
   [['cdR','Cornea R (mm)'],['cdL','Cornea L (mm)']].forEach(function(k){row.appendChild(el('label',null,k[1]));var i=el('input',{type:'number',step:'0.5',style:'width:60px','aria-label':k[1]});if(st.rec[k[0]]!=null)i.value=st.rec[k[0]];i.oninput=function(){st.rec[k[0]]=i.value===''?null:+i.value};row.appendChild(i)});
   var b=el('button',{'class':'ss-b',type:'button'},'Check');b.onclick=function(){var t=[];['R','L'].forEach(function(e){var v=c[e].cd,u=st.rec['cd'+e];if(u!=null)t.push((e==='R'?'Right ':'Left ')+(Math.abs(u-v)<=0.5?'✓':'✗ (about '+v+' mm)'))});api.say(t.length?'Corneal diameter: '+t.join('; ')+'. Over about 12 mm in the first year is abnormal.':'Enter a reading first.');api.panel()};row.appendChild(b);box.appendChild(row);
   box.appendChild(el('div',{'class':'ss-meta'},'Grating acuity norms (approximate, binocular): 1 month about 1 cpd, 3 months about 3, 6 months about 6, 12 months about 10, adult level (about 30) by 3–5 years. Cover one eye to test each eye.'));pan.appendChild(box)}
  opdShell(root,{W:W,H:H,cases:C,init:init,tools:tools,extra:extra,draw:draw,
   hint:'Look at the red reflexes together, the corneal light reflexes, fixation with each eye covered and the corneal size, then choose again.',
   note:'Red reflex (Brückner), corneal light reflexes, fixation preference, grating cards for infants, corneal diameter, and ROP screening. A teaching model; drawings and cards are original.'})};

 /* ---------- Goldmann three-mirror lens examination (original drawings) ---------- */
 M.threemirror=function(root){css();
  /* World: an upright map of the right fundus as if seen straight on. 1 unit = ora serrata; the equator is at 0.62.
     Clock positions as the examiner sees them (12 up, 3 to the right; for the right eye 3 o'clock is nasal, 9 temporal).
     The angle is drawn as a ring outside the fundus (iris inner, cornea outer) so one mirror rule serves both.
     Mirror rule: a mirror shows the part of the eye opposite it; the image is flipped along the mirror's radial line
     (top to bottom in the 12 and 6 o'clock mirrors, side to side in the 3 and 9 o'clock mirrors), not along the clock. */
  var LV=600,TS=1400,TR=1.45,S=TS/(2*TR),TC=TS/2;
  var MIR=[
   {k:'73',n:'73° mirror',d:0,rc:0.47,r1:0.28,r2:0.66,hw:24,Z:276,R:196,hr:52,wi:120,wo:176,col:'#1e88e5',shows:'posterior to the equator (mid-periphery)'},
   {k:'67',n:'67° mirror',d:120,rc:0.84,r1:0.6,r2:1.08,hw:20,Z:198,R:198,hr:48,wi:116,wo:152,col:'#2e9d57',shows:'from the equator to the ora serrata'},
   {k:'59',n:'59° mirror',d:240,rc:1.27,r1:1.15,r2:1.4,hw:18,Z:440,R:204,hr:38,wi:96,wo:120,col:'#8e44ad',shows:'the angle (and the extreme periphery with indentation)'}];
  var CEN={n:'central lens',Z:380,R:96};
  function rad(a){return a*Math.PI/180}
  function pol(clock,r){var a=rad(clock*30);return {x:r*Math.sin(a),y:-r*Math.cos(a)}}
  function clk(deg){deg=((deg%360)+360)%360;var h=Math.round(deg/15)/2;h=h%12;if(h===0)h=12;var i=Math.floor(h);return h===i?i+' o’clock':(i===0?12:i)+':30'}
  function adiff(a,b){var d=((a-b)%360+540)%360-180;return Math.abs(d)}
  function rng(seed){var s=seed||1;return function(){s=(s*9301+49297)%233280;return s/233280}}
  /* ---------- cases ---------- */
  function A(o){var d={rec:null,pas:null,nva:null,fb:null,closed:false,pig:1};for(var k in o)d[k]=o[k];return d}
  var C=[
  {t:'Free practice: a normal right eye',h:'Rotate the lens and watch what each mirror shows. Find the yellow long posterior ciliary nerve at 9 o’clock, a vortex vein ampulla near the equator, the scalloped ora serrata and the trabecular meshwork.',les:[],ang:A({}),finds:[],steps:[]},
  {t:'Flashes and floaters for two days',h:'Woman, 58, myope (−3.00 D). New flashes and a shower of floaters in the right eye; vision 6/6. The central lens shows a Weiss ring. Search the periphery.',
   les:[['tear',10.5,0.8],['weiss']],ang:A({}),
   finds:[{c:10.5,r:0.8,m:'67',p:'Find the retinal break.'}],
   steps:[{q:'What have you found?',o:['A horseshoe (flap) tear with a small cuff of subretinal fluid, from an acute posterior vitreous detachment','Lattice degeneration','An operculated hole with no traction','A retinal dialysis'],a:0,e:'A U-shaped tear whose flap is pulled forward by the vitreous. Its apex points to the posterior pole and the base of the flap is towards the ora.'},
    {q:'Where did you put the mirror to see it?',o:['The 67° mirror at 4:30: a mirror shows the retina opposite it','The 67° mirror at 10:30, over the tear','The central lens','The 59° mirror at 10:30'],a:0,e:'The tear is at 10:30 and anterior to the equator, so the 67° mirror is placed at the opposite position, 4:30.'},
    {q:'Management?',o:['Laser retinopexy (barrage) around the tear within 24 to 72 hours, and warn about a curtain or shadow','Review in 6 months','Vitrectomy today','No treatment because vision is 6/6'],a:0,e:'Symptomatic horseshoe tears progress to detachment in up to half of eyes; barrage laser or cryotherapy seals them. A superotemporal tear threatens the macula early.'}]},
  {t:'Routine check in a high myope',h:'Man, 30, myope (−6.50 D), no symptoms. Dilated check before contact-lens fitting.',
   les:[['lattice',7.5,0.64]],ang:A({}),
   finds:[{c:7.5,r:0.64,m:'73|67',p:'Find the peripheral degeneration.'}],
   steps:[{q:'What is it?',o:['Lattice degeneration with small atrophic round holes','A horseshoe tear','Retinoschisis','Cobblestone (paving-stone) degeneration'],a:0,e:'A circumferential band of white criss-cross lines with pigment, near the equator, with two small round holes inside it.'},
    {q:'Which mirror(s) show the equator?',o:['The 73° mirror (up to the equator) and the 67° mirror (from the equator forwards) overlap there','Only the central lens','Only the 59° mirror','None: the equator needs indentation'],a:0,e:'Lesions at the equator appear at the outer edge of the 73° mirror view and the inner edge of the 67° view.'},
    {q:'Management?',o:['No laser for asymptomatic lattice with atrophic holes; explain the symptoms of a tear or detachment and review','Prophylactic 360° laser','Vitrectomy','Stop contact lens wear'],a:0,e:'Atrophic holes in lattice rarely cause detachment without symptoms; treatment is usually reserved for symptomatic tears or special risk (fellow eye detachment, Stickler syndrome).'}]},
  {t:'Hit in the eye by a cricket ball',h:'Man, 22, blunt injury to the right eye 3 weeks ago. Vision 6/9, pressure 28 mmHg. Examine the periphery and the angle.',
   les:[['dialysis',7.5,0.98]],ang:A({rec:[5,8.5]}),
   finds:[{c:7.5,r:0.98,m:'67',p:'Find the retinal injury.'},{c:6.5,r:1.22,m:'59',p:'Now find the angle injury.'}],
   steps:[{q:'What is the retinal lesion?',o:['A retinal dialysis: a disinsertion of the retina at the ora serrata, typically inferotemporal after blunt trauma','A giant retinal tear (more than 3 clock hours)','Lattice','Commotio retinae'],a:0,e:'Dialysis is the classic traumatic break; it is at the ora, so it is seen at the very outer edge of the 67° view.'},
    {q:'What does the angle show?',o:['Angle recession: an abnormally wide ciliary body band over several clock hours','Neovascularisation of the angle','Peripheral anterior synechiae','A normal angle'],a:0,e:'Torn ciliary muscle makes the ciliary body band wider and the iris root sit further back. Compare the same sector with the other eye.'},
    {q:'What does angle recession mean for the future?',o:['A lifelong risk of glaucoma, higher with more than 180° of recession: check the pressure every year','Nothing: it heals in weeks','It needs urgent surgery','It means the lens will dislocate'],a:0,e:'Recession glaucoma can appear years later, so the patient needs yearly pressure checks for life.'}]},
  {t:'Floaters in a young adult',h:'Woman, 24. Floaters and blurred vision in both eyes for months, little pain or redness. Vision 6/12. Look at the inferior periphery.',
   les:[['snowbank',6,1.04],['snowballs']],ang:A({}),
   finds:[{c:6,r:1.03,m:'67',p:'Find the inflammatory signs at the far periphery.'}],
   steps:[{q:'Diagnosis?',o:['Intermediate uveitis (pars planitis) with inferior snowbanking and vitreous snowballs','Retinal detachment','Endophthalmitis','Asteroid hyalosis'],a:0,e:'White exudate over the inferior pars plana and ora, with snowballs in the inferior vitreous.'},
    {q:'Which associations should you ask about or test for?',o:['Multiple sclerosis, sarcoidosis and tuberculosis (in India), and look for cystoid macular oedema','Diabetes only','Thyroid eye disease','None'],a:0,e:'Macular oedema is the main cause of visual loss; check it with the central lens and OCT.'},
    {q:'How do you see the pars plana best?',o:['The 67° mirror (and the 59° mirror) with scleral indentation','The central lens','A 90D lens without indentation','Direct ophthalmoscope'],a:0,e:'The pars plana is anterior to the ora; it comes into view at the far edge of the 67° mirror, more easily with indentation.'}]},
  {t:'Diabetic: planning panretinal laser',h:'Man, 52, proliferative diabetic retinopathy, booked for panretinal photocoagulation with the three-mirror lens. Find the peripheral new vessels first.',
   les:[['nve',1.5,0.46],['dr']],ang:A({}),
   finds:[{c:1.5,r:0.46,m:'73',p:'Find the new vessels elsewhere (NVE).'}],
   steps:[{q:'Which part of the lens treats the mid-periphery and which the far periphery?',o:['73° mirror for the mid-periphery up to the equator, 67° mirror for the equator forwards; central lens for the posterior pole (avoid the macula)','59° mirror for all of it','Central lens for everything','67° mirror for the posterior pole'],a:0,e:'Many surgeons prefer a wide-field lens for PRP; with the three-mirror you move from the 73° to the 67° mirror.'},
    {q:'What must you avoid at 3 and 9 o’clock?',o:['The long posterior ciliary nerves and arteries along the horizontal meridian: laser there is painful and can damage accommodation and the pupil','Vortex veins at 3 and 9','The ora serrata','Nothing in particular'],a:0,e:'The yellow lines at 3 and 9 o’clock mark the long ciliary nerves; skip a narrow band over them.'},
    {q:'Where is the lesion compared with the mirror you used?',o:['Opposite: NVE at 1:30, seen in the 73° mirror at 7:30','In the same place: mirror at 1:30','At 90° to the mirror','It depends on the lens power'],a:0,e:'Every mirror looks across the eye to the opposite side.'}]},
  {t:'Red painful eye after a vein occlusion',h:'Woman, 66, central retinal vein occlusion 3 months ago, now a painful red eye. Pressure 46 mmHg. Check the angle before dilating.',
   les:[['crvo']],ang:A({nva:[0,12],pig:2}),
   finds:[{c:6,r:1.25,m:'59',p:'Look at the inferior angle.'}],
   steps:[{q:'What do you see?',o:['Neovascularisation of the angle: fine red vessels crossing the scleral spur onto the trabecular meshwork','Normal radial iris vessels','Angle recession','Pigment dispersion'],a:0,e:'Normal vessels do not cross the scleral spur; new vessels do, and they can appear in the angle before the iris.'},
    {q:'Which mirror and where?',o:['The 59° mirror at 12 o’clock to see the 6 o’clock angle','The 59° mirror at 6 o’clock','The central lens','The 73° mirror'],a:0,e:'The smallest, thumbnail mirror is the gonioscopy mirror; it shows the angle opposite it.'},
    {q:'Management?',o:['Neovascular glaucoma: intravitreal anti-VEGF and panretinal laser, pressure-lowering drops, then surgery if the pressure stays high','Laser iridotomy','Pilocarpine','Observation'],a:0,e:'Treat the ischaemic drive (anti-VEGF, PRP) and the pressure; avoid pilocarpine, which worsens inflammation.'}]},
  {t:'A grey dome in an elderly hyperope',h:'Man, 70, hyperope (+2.50 D), no symptoms. A smooth dome is seen inferotemporally on routine check.',
   les:[['schisis',7.5,0.82]],ang:A({}),
   finds:[{c:7.5,r:0.82,m:'67',p:'Find the elevated lesion.'}],
   steps:[{q:'Which features favour retinoschisis over detachment?',o:['A smooth, thin, dome-shaped, immobile elevation with an absolute field defect, no pigment in the vitreous and no break','Corrugated mobile retina with pigment (tobacco dust)','A U-shaped tear','A demarcation line'],a:0,e:'Degenerative retinoschisis is a split within the retina; it is usually bilateral and inferotemporal in hyperopes.'},
    {q:'Management?',o:['Observe and document; treat only if it progresses with outer-layer breaks and becomes a detachment','Urgent vitrectomy','Barrage laser now','Scleral buckle now'],a:0,e:'Most schisis never threatens the macula.'}]},
  {t:'A shadow coming down from above',h:'Woman, 50, myope. A dark shadow in the lower field for 2 days. The superotemporal retina is detached from 9 to 1 o’clock. Find the break.',
   les:[['rrd',11,0.85]],ang:A({}),
   finds:[{c:11.5,r:0.85,m:'67',p:'Find the primary break (use Lincoff’s rules).'}],
   steps:[{q:'Where does Lincoff’s rule tell you to look?',o:['Within 1.5 clock hours of the highest border of a superior temporal or nasal detachment','At 6 o’clock','At the disc','Anywhere: the rules apply only to buckles'],a:0,e:'In 98% of superior detachments that extend to one side, the break lies within 1.5 clock hours of the highest border.'},
    {q:'How urgent is repair?',o:['Urgent (same or next day) while the macula is still attached','Within a month','Only if the vision falls','No treatment'],a:0,e:'A superior, macula-on detachment can spread to the macula within hours to days.'}]},
  {t:'Hammering metal on metal',h:'Man, 35, felt something hit the right eye while hammering. Small self-sealed corneal entry wound. Vision 6/9. Check the angle.',
   les:[],ang:A({fb:6}),
   finds:[{c:6,r:1.19,m:'59',p:'Find the foreign body.'}],
   steps:[{q:'Where is it and which mirror showed it?',o:['In the inferior angle at 6 o’clock, seen in the 59° mirror placed at 12 o’clock','In the superior angle, mirror at 6','In the vitreous, central lens','On the iris, no lens needed'],a:0,e:'Small metallic foreign bodies sink to the inferior angle; the gonioscopy mirror opposite them shows them.'},
    {q:'Which imaging is safe to look for other foreign bodies?',o:['CT orbits (thin slices); never MRI when a metallic foreign body is possible','MRI orbits','Ultrasound with pressure on the globe','No imaging needed'],a:0,e:'An iron foreign body can move in an MRI scanner; left in the eye it can cause siderosis.'}]},
  {t:'A narrow angle in a hyperope',h:'Woman, 60, hyperope (+3.50 D), shallow peripheral chamber on van Herick. Look at the superior angle.',
   les:[],ang:A({closed:true,pas:[11,1]}),
   finds:[{c:12,r:1.27,m:'59',p:'Look at the superior angle.'}],
   steps:[{q:'What do you see at 12 o’clock?',o:['Peripheral anterior synechiae: the iris is stuck to the trabecular meshwork in tent-like bands','A wide open angle','Angle recession','Neovascularisation'],a:0,e:'Elsewhere the angle is closed by the iris without synechiae (appositional).'},
    {q:'How do you tell appositional from synechial closure?',o:['Indentation (dynamic) gonioscopy with a four-mirror lens: appositional closure opens, synechiae stay','Use the 73° mirror','Dilate the pupil','Brighter light'],a:0,e:'The three-mirror lens is large and cannot indent; Zeiss, Posner or Sussman four-mirror lenses can. Keep the slit short and the room dark.'},
    {q:'First-line treatment?',o:['Laser peripheral iridotomy or lens extraction, with pressure control','Pilocarpine alone for life','Trabeculectomy first','Observation'],a:0,e:'Lens extraction is increasingly preferred (EAGLE trial), especially with a cataract or high pressure.'}]}
  ];
  /* ---------- world drawing ---------- */
  var tex=document.createElement('canvas');tex.width=TS;tex.height=TS;var T=tex.getContext('2d');
  function world(ci){var c=C[ci],x=T,R=rng(17);x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,TS,TS);x.setTransform(S,0,0,S,TC,TC);
   // fundus
   var g=x.createRadialGradient(0,0,0.02,0,0,1.0);g.addColorStop(0,'#c4542f');g.addColorStop(0.55,'#b9472a');g.addColorStop(1,'#8f3a24');x.fillStyle=g;x.beginPath();x.arc(0,0,1.0,0,7);x.fill();
   // pars plana
   x.fillStyle='#5b3b2c';x.beginPath();x.arc(0,0,1.1,0,7);x.arc(0,0,1.0,0,7,true);x.fill();
   // choroidal texture and tigroid periphery
   for(var i=0;i<5200;i++){var a=R()*6.283,r=Math.sqrt(R())*0.99,px=r*Math.sin(a),py=-r*Math.cos(a);x.fillStyle=R()<0.5?'rgba(80,20,10,.16)':'rgba(255,170,120,.10)';x.fillRect(px,py,0.008,0.008)}
   x.lineCap='round';
   for(i=0;i<160;i++){a=R()*6.283;var r0=0.55+R()*0.35;x.strokeStyle='rgba(70,25,12,.22)';x.lineWidth=0.012;x.beginPath();x.moveTo(r0*Math.sin(a),-r0*Math.cos(a));x.lineTo((r0+0.08)*Math.sin(a+0.02),-(r0+0.08)*Math.cos(a+0.02));x.stroke()}
   // ora serrata: scalloped edge with dentate processes
   x.strokeStyle='#e0b48e';x.lineWidth=0.006;x.beginPath();for(i=0;i<=360;i+=2){var rr=1.0+0.012*Math.abs(Math.sin(rad(i*9)));var pp={x:rr*Math.sin(rad(i)),y:-rr*Math.cos(rad(i))};if(i===0)x.moveTo(pp.x,pp.y);else x.lineTo(pp.x,pp.y)}x.stroke();
   // long posterior ciliary nerves (3 and 9 o'clock)
   [3,9].forEach(function(h){var p1=pol(h,0.33),p2=pol(h,0.96);x.strokeStyle='rgba(240,205,110,.85)';x.lineWidth=0.012;x.beginPath();x.moveTo(p1.x,p1.y);x.lineTo(p2.x,p2.y);x.stroke()});
   // vortex ampullae
   [1.5,4.5,7.5,10.5].forEach(function(h){var p=pol(h,0.62);for(var k=0;k<7;k++){var an=rad(h*30)+(k-3)*0.35;x.strokeStyle='rgba(60,20,10,.55)';x.lineWidth=0.008;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x+0.09*Math.sin(an+Math.PI),p.y-0.09*Math.cos(an+Math.PI));x.stroke()}x.fillStyle='#4a1a0e';x.beginPath();x.ellipse(p.x,p.y,0.025,0.018,rad(h*30),0,7);x.fill()});
   // macula and disc
   var DX=0.15;g=x.createRadialGradient(0,0,0,0,0,0.07);g.addColorStop(0,'rgba(80,25,10,.75)');g.addColorStop(1,'rgba(80,25,10,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,0.07,0,7);x.fill();
   x.fillStyle='rgba(255,240,200,.9)';x.beginPath();x.arc(0,0,0.004,0,7);x.fill();
   // vessels from the disc
   var Rv=rng(5);
   function vessel(ang,col,w,len){var px=DX,py=0,a=ang;x.strokeStyle=col;x.beginPath();x.moveTo(px,py);var steps=40;for(var k=0;k<steps;k++){var t=k/steps;a+=(Rv()-0.5)*0.12;var step=len/steps;px+=step*Math.cos(a);py+=step*Math.sin(a);x.lineWidth=w*(1-0.75*t);x.lineTo(px,py);x.stroke();x.beginPath();x.moveTo(px,py)}}
   [[-2.15,1],[2.15,1],[-1.7,0.95],[1.7,0.95],[-2.5,1.1],[2.5,1.1],[-0.6,0.9],[0.6,0.9],[-1.2,0.95],[1.2,0.95],[0.05,0.85]].forEach(function(v,k){vessel(v[0]+(k%2?0.04:-0.04),'#7d1a14',0.011,v[1]);vessel(v[0]+0.08,'#c4423a',0.008,v[1]*0.97)});
   // arcade curves around the macula
   [[-1,'#7d1a14',0.012],[1,'#7d1a14',0.012],[-1,'#c4423a',0.009],[1,'#c4423a',0.009]].forEach(function(v,k){x.strokeStyle=v[1];x.lineWidth=v[2];x.beginPath();x.moveTo(DX,0);x.bezierCurveTo(DX-0.05,v[0]*(0.13+k*0.01),-0.12,v[0]*(0.17+k*0.01),-0.35,v[0]*(0.2+k*0.01));x.stroke()});
   x.fillStyle='#f2d8a8';x.beginPath();x.ellipse(DX,0,0.032,0.036,0,0,7);x.fill();x.fillStyle='#fff6dc';x.beginPath();x.ellipse(DX+0.004,0,0.011,0.013,0,0,7);x.fill();
   c.les.forEach(function(l){lesion(l,R)});
   angle(c.ang);
   x.setTransform(1,0,0,1,0,0)}
  function lesion(l,R){var x=T,t=l[0],p=l[1]!=null?pol(l[1],l[2]):null,a=l[1]!=null?rad(l[1]*30):0,n=p?{x:Math.sin(a),y:-Math.cos(a)}:null,tg=n?{x:-n.y,y:n.x}:null,i;
   function P(u,v){return {x:p.x+n.x*u+tg.x*v,y:p.y+n.y*u+tg.y*v}}
   if(t==='tear'){x.fillStyle='rgba(190,200,205,.45)';x.beginPath();x.ellipse(p.x,p.y,0.075,0.075,0,0,7);x.fill();
    x.fillStyle='#e8653c';x.beginPath();var q=P(0.035,-0.035);x.moveTo(q.x,q.y);for(i=0;i<=20;i++){var an=Math.PI*i/20;q=P(0.035-0.06*Math.sin(an),-0.035*Math.cos(an));x.lineTo(q.x,q.y)}x.closePath();x.fill();
    x.fillStyle='rgba(225,225,215,.9)';x.beginPath();q=P(0.032,-0.03);x.moveTo(q.x,q.y);q=P(0.05,0);x.quadraticCurveTo(q.x,q.y,P(0.032,0.03).x,P(0.032,0.03).y);q=P(0.012,0);x.quadraticCurveTo(q.x,q.y,P(0.032,-0.03).x,P(0.032,-0.03).y);x.fill();
    x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=0.004;x.beginPath();q=P(0.035,-0.036);x.moveTo(q.x,q.y);for(i=0;i<=20;i++){an=Math.PI*i/20;q=P(0.035-0.062*Math.sin(an),-0.036*Math.cos(an));x.lineTo(q.x,q.y)}x.stroke()}
   else if(t==='weiss'){x.strokeStyle='rgba(230,230,220,.55)';x.lineWidth=0.006;x.beginPath();x.ellipse(0.17,0.05,0.04,0.03,0.3,0,6);x.stroke()}
   else if(t==='lattice'){for(i=-14;i<=14;i++){var b=rad(l[1]*30+i*1.0),r=l[2];var u={x:r*Math.sin(b),y:-r*Math.cos(b)};x.fillStyle='rgba(235,225,210,.55)';x.beginPath();x.arc(u.x,u.y,0.022,0,7);x.fill()}
    x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=0.003;for(i=-13;i<=13;i+=1.3){b=rad(l[1]*30+i);var u1={x:(l[2]-0.02)*Math.sin(b),y:-(l[2]-0.02)*Math.cos(b)},b2=rad(l[1]*30+i+1.5),u2={x:(l[2]+0.02)*Math.sin(b2),y:-(l[2]+0.02)*Math.cos(b2)};x.beginPath();x.moveTo(u1.x,u1.y);x.lineTo(u2.x,u2.y);x.stroke();x.beginPath();x.moveTo(u2.x,u1.y+(u2.y-u1.y)*0.1);x.stroke()}
    for(i=0;i<9;i++){b=rad(l[1]*30+(R()-0.5)*26);r=l[2]+(R()-0.5)*0.035;x.fillStyle='#2b140c';x.beginPath();x.arc(r*Math.sin(b),-r*Math.cos(b),0.005+R()*0.004,0,7);x.fill()}
    [-5,6].forEach(function(d){var b=rad(l[1]*30+d);x.fillStyle='#e0552f';x.beginPath();x.arc(l[2]*Math.sin(b),-l[2]*Math.cos(b),0.008,0,7);x.fill()})}
   else if(t==='dialysis'){for(i=-22;i<=22;i++){var b3=rad(l[1]*30+i);x.fillStyle='rgba(185,195,200,.45)';x.beginPath();x.arc(0.88*Math.sin(b3),-0.88*Math.cos(b3),0.07,0,7);x.fill()}
    x.fillStyle='#e8653c';x.beginPath();for(i=-20;i<=20;i++){b3=rad(l[1]*30+i);var rr=0.995;x.lineTo(rr*Math.sin(b3),-rr*Math.cos(b3))}for(i=20;i>=-20;i--){b3=rad(l[1]*30+i);rr=0.955-0.012*Math.cos(rad(i*4.5));x.lineTo(rr*Math.sin(b3),-rr*Math.cos(b3))}x.closePath();x.fill();
    x.strokeStyle='rgba(235,235,225,.85)';x.lineWidth=0.007;x.beginPath();for(i=-20;i<=20;i++){b3=rad(l[1]*30+i);rr=0.952-0.012*Math.cos(rad(i*4.5));x.lineTo(rr*Math.sin(b3),-rr*Math.cos(b3))}x.stroke()}
   else if(t==='snowbank'){for(i=-60;i<=60;i++){var b4=rad(l[1]*30+i),w=1-Math.abs(i)/70;x.fillStyle='rgba(250,250,240,'+(0.35+0.5*w)+')';x.beginPath();x.arc(1.03*Math.sin(b4),-1.03*Math.cos(b4),0.02+0.03*w*R(),0,7);x.fill()}}
   else if(t==='snowballs'){for(i=0;i<16;i++){var p2=pol(4.5+R()*3,0.6+R()*0.35);x.fillStyle='rgba(250,250,240,.8)';x.beginPath();x.arc(p2.x,p2.y,0.007+R()*0.008,0,7);x.fill()}}
   else if(t==='nve'){x.strokeStyle='#d8302a';x.lineWidth=0.0035;for(i=0;i<26;i++){var an2=R()*6.28,rr2=0.01+R()*0.035;x.beginPath();x.moveTo(p.x,p.y);x.quadraticCurveTo(p.x+rr2*1.6*Math.cos(an2+0.8),p.y+rr2*1.6*Math.sin(an2+0.8),p.x+rr2*Math.cos(an2),p.y+rr2*Math.sin(an2));x.stroke()}
    x.fillStyle='rgba(150,10,10,.6)';x.beginPath();x.ellipse(p.x+0.03,p.y+0.03,0.025,0.015,0.5,0,7);x.fill()}
   else if(t==='dr'){for(i=0;i<70;i++){var p3=pol(R()*12,0.08+R()*0.4);x.fillStyle=R()<0.6?'#8a0f0f':'#f2e08a';x.beginPath();x.arc(p3.x,p3.y,0.004+R()*0.006,0,7);x.fill()}}
   else if(t==='crvo'){for(i=0;i<140;i++){var p4=pol(R()*12,0.06+R()*0.55),an3=Math.atan2(p4.y,p4.x-0.15);x.fillStyle='rgba(130,8,8,.85)';x.beginPath();x.ellipse(p4.x,p4.y,0.018,0.006,an3,0,7);x.fill()}
    for(i=0;i<8;i++){var p5=pol(R()*12,0.1+R()*0.2);x.fillStyle='rgba(250,250,235,.85)';x.beginPath();x.arc(p5.x,p5.y,0.012,0,7);x.fill()}}
   else if(t==='schisis'){x.fillStyle='rgba(205,215,225,.35)';x.strokeStyle='rgba(235,240,245,.8)';x.lineWidth=0.004;x.beginPath();var q2=P(0,0);x.ellipse(q2.x,q2.y,0.12,0.09,a,0,7);x.fill();x.stroke();
    for(i=0;i<22;i++){var q3=P((R()-0.5)*0.16,(R()-0.5)*0.2);x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(q3.x,q3.y,0.0035,0,7);x.fill()}}
   else if(t==='rrd'){x.save();x.beginPath();for(i=-3*30;i<=1*30;i+=2){var b5=rad(i);x.lineTo(1.0*Math.sin(b5),-1.0*Math.cos(b5))}for(i=1*30;i>=-3*30;i-=2){b5=rad(i);var rr3=0.42+0.08*Math.sin(rad((i+90)*1.5));x.lineTo(rr3*Math.sin(b5),-rr3*Math.cos(b5))}x.closePath();x.fillStyle='rgba(185,195,205,.55)';x.fill();x.clip();
    x.strokeStyle='rgba(240,240,245,.55)';x.lineWidth=0.006;for(i=0;i<16;i++){x.beginPath();var b6=rad(-90+i*7.5);for(var k=0;k<=12;k++){var rk=0.45+k*0.045;x.lineTo(rk*Math.sin(b6+0.03*Math.sin(k*1.7)),-rk*Math.cos(b6+0.03*Math.sin(k*1.7)))}x.stroke()}x.restore();
    lesion(['tear',11.5,0.85],R)}}
  function angle(g){var x=T;x.save();
   for(var d=0;d<360;d+=0.5){var h=d/30,inS=function(s){if(!s)return false;var a=s[0],b=s[1];return a<=b?(h>=a&&h<=b):(h>=a||h<=b)};
    var iris=1.2,cbb=1.235,ss=1.25,tm=1.30,sl=1.31,rec=inS(g.rec),pas=inS(g.pas),nva=inS(g.nva);
    if(rec){iris=1.175}
    var irisTop=g.closed?1.27:iris;if(pas&&Math.floor(d*2)%14<8)irisTop=1.305;
    function band(r1,r2,col){x.fillStyle=col;x.beginPath();x.arc(0,0,r2,rad(d-90),rad(d-89.4));x.arc(0,0,r1,rad(d-89.4),rad(d-90),true);x.closePath();x.fill()}
    band(1.15,irisTop,'#6b4428');band(Math.max(irisTop,iris),cbb,rec?'#5b4a43':'#4e3c34');if(irisTop<ss)band(Math.max(irisTop,cbb),ss,'#ece4d6');
    if(irisTop<tm)band(Math.max(irisTop,ss),tm,g.pig>1?'#5e4232':'#8a6a55');band(Math.max(irisTop,tm),sl,'#f3efe6');band(sl,1.45,'#9fb3bd')}
   // iris surface texture
   x.strokeStyle='rgba(40,20,10,.35)';x.lineWidth=0.003;for(d=0;d<360;d+=3){x.beginPath();x.moveTo(1.152*Math.sin(rad(d)),-1.152*Math.cos(rad(d)));x.lineTo(1.19*Math.sin(rad(d+1)),-1.19*Math.cos(rad(d+1)));x.stroke()}
   // corneal wedge line
   x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=0.004;x.beginPath();x.arc(0,0,1.37,0,7);x.stroke();
   if(g.nva){var R=rng(3);x.strokeStyle='#d0262a';x.lineWidth=0.0028;for(var i=0;i<140;i++){var dd=R()*360,h2=dd/30;if(!(g.nva[0]<=g.nva[1]?(h2>=g.nva[0]&&h2<=g.nva[1]):(h2>=g.nva[0]||h2<=g.nva[1])))continue;var b=rad(dd);x.beginPath();x.moveTo(1.18*Math.sin(b),-1.18*Math.cos(b));for(var k=1;k<6;k++){var r=1.18+k*0.023,bb=b+(R()-0.5)*0.02;x.lineTo(r*Math.sin(bb),-r*Math.cos(bb))}x.stroke()}}
   if(g.fb!=null){var p=pol(g.fb,1.195);var gr=x.createRadialGradient(p.x-0.004,p.y-0.004,0.001,p.x,p.y,0.014);gr.addColorStop(0,'#f4f6f8');gr.addColorStop(1,'#3d4650');x.fillStyle=gr;x.beginPath();x.ellipse(p.x,p.y,0.016,0.011,rad(g.fb*30),0,7);x.fill()}
   x.restore()}
  /* ---------- UI ---------- */
  var wrap=el('div',{'class':'ss tm'});root.appendChild(wrap);
  var st=el('style',null,'.tm .tm-lens{position:relative}.tm .tm-map{max-width:260px;margin:8px auto 0}.tm .tm-map canvas{background:#fff;border:1px solid #d5e3f3}'
   +'.tm .tm-key{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:13px;margin:6px 0}.tm .tm-key i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:-1px}'
   +'.tm .tm-now{font-size:13.5px;margin:6px 0;line-height:1.45}.tm .tm-now b{color:#1D4E89}');wrap.appendChild(st);
  var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div',{'class':'tm-lens'});g.appendChild(left);
  var cv=canvas(left,LV,LV);
  var ctl=el('div',{'class':'ss-panel',style:'margin-top:8px'});left.appendChild(ctl);
  ctl.innerHTML='<div class="ss-row"><label for="tm-rot">Rotate the lens</label><button type="button" class="ss-b" data-r="-15" aria-label="Rotate anticlockwise">⟲</button><input type="range" id="tm-rot" min="0" max="345" step="15" value="0"><button type="button" class="ss-b" data-r="15" aria-label="Rotate clockwise">⟳</button></div>'
   +'<div class="ss-row"><button type="button" class="ss-b" id="tm-lab" aria-pressed="true">Mirror labels</button><button type="button" class="ss-b" id="tm-mapb" aria-pressed="true">Map</button><button type="button" class="ss-b" id="tm-hint">Hint</button></div>'
   +'<div class="tm-now" id="tm-now"></div><div class="tm-key">'+MIR.map(function(m){return '<span><i style="background:'+m.col+'"></i>'+m.n+': '+m.shows+'</span>'}).join('')+'<span><i style="background:#999"></i>Central lens: posterior pole, upright</span></div>';
  var mapBox=el('div',{'class':'tm-map'});left.appendChild(mapBox);var mv=canvas(mapBox,300,300);
  mapBox.appendChild(el('p',{'class':'ss-meta'},'Map: the eye seen straight on, upright. Coloured areas are what each mirror shows now; the dots on the rim mark where each mirror sits.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);
  var ci=0,rot=0,labels=true,showMap=true,fi=0,si=0,err=0,found=false;
  C.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},(i?'<b>'+i+'.</b> ':'')+c.t);b.onclick=function(){start(i)};list.appendChild(b)});
  function mdir(m){return rot+m.d}
  function view(m){var a=rad(mdir(m)+180);return {n:{x:Math.sin(a),y:-Math.cos(a)},a:mdir(m)+180}}
  function draw(){var x=cv.x;x.save();x.fillStyle='#0c0f14';x.fillRect(0,0,LV,LV);
   var cx=LV/2,cy=LV/2;var gr=x.createRadialGradient(cx,cy,100,cx,cy,290);gr.addColorStop(0,'#2a3038');gr.addColorStop(0.8,'#1a1e24');gr.addColorStop(1,'#545b63');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,288,0,7);x.fill();
   x.strokeStyle='#6d757e';x.lineWidth=3;x.beginPath();x.arc(cx,cy,288,0,7);x.stroke();
   // central lens: upright posterior pole
   x.save();x.beginPath();x.arc(cx,cy,CEN.R,0,7);x.clip();place(x,{x:cx,y:cy},CEN.Z,null,{x:0.05,y:0});x.drawImage(tex,0,0);x.restore();
   vign(x,cx,cy,CEN.R);x.strokeStyle='#aab3bc';x.lineWidth=2;x.beginPath();x.arc(cx,cy,CEN.R,0,7);x.stroke();
   MIR.forEach(function(m){var v=view(m),mm={x:-v.n.x,y:-v.n.y},C0={x:cx+mm.x*m.R,y:cy+mm.y*m.R};
    x.save();shape(x,C0,mm,m);x.clip();x.fillStyle='#000';x.fillRect(0,0,LV,LV);
    var P={x:v.n.x*m.rc,y:v.n.y*m.rc};place(x,C0,m.Z,v.n,P);x.drawImage(tex,0,0);x.restore();
    x.save();shape(x,C0,mm,m);x.strokeStyle=m.col;x.lineWidth=3;x.stroke();x.restore();
    if(labels){x.fillStyle='#fff';x.font='bold 15px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';var L={x:cx+mm.x*(m.R+m.hr+18),y:cy+mm.y*(m.R+m.hr+18)};x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.arc(L.x,L.y,17,0,7);x.fill();x.fillStyle='#fff';x.fillText(m.k+'°',L.x,L.y)}});
   x.restore();drawMap();now()}
  function vign(x,cx,cy,r){var gr=x.createRadialGradient(cx,cy,r*0.6,cx,cy,r);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
  function shape(x,C0,m,M){var t={x:-m.y,y:m.x},a=M.hr,wi=M.wi/2,wo=M.wo/2;function p(u,v){return [C0.x+m.x*u+t.x*v,C0.y+m.y*u+t.y*v]}
   var q=[p(-a,-wi),p(-a,wi),p(a,wo),p(a,-wo)];x.beginPath();x.moveTo(q[0][0],q[0][1]);x.lineTo(q[1][0],q[1][1]);var c1=p(a*0.2,wo*1.02);x.quadraticCurveTo(c1[0],c1[1],q[2][0],q[2][1]);var c2=p(a*1.25,0);x.quadraticCurveTo(c2[0],c2[1],q[3][0],q[3][1]);var c3=p(a*0.2,-wo*1.02);x.quadraticCurveTo(c3[0],c3[1],q[0][0],q[0][1]);x.closePath()}
  function place(x,C0,Z,n,P){var M=n?[1-2*n.x*n.x,-2*n.x*n.y,-2*n.x*n.y,1-2*n.y*n.y]:[1,0,0,1];var A0=Z*M[0],A1=Z*M[1],A2=Z*M[2],A3=Z*M[3];
   var AP={x:A0*P.x+A1*P.y,y:A2*P.x+A3*P.y};x.transform(A0/S,A2/S,A1/S,A3/S,C0.x-AP.x-(A0+A1)*TC/S,C0.y-AP.y-(A2+A3)*TC/S)}
  function drawMap(){var x=mv.x,c=150,k=88;x.clearRect(0,0,300,300);mapBox.style.display=showMap?'':'none';if(!showMap)return;
   x.fillStyle='#fbe9e2';x.beginPath();x.arc(c,c,k*1.0,0,7);x.fill();x.strokeStyle='#c98a74';x.lineWidth=1.5;x.stroke();
   x.strokeStyle='#d9b9ad';x.setLineDash([4,4]);x.beginPath();x.arc(c,c,k*0.62,0,7);x.stroke();x.setLineDash([]);
   x.strokeStyle='#b9a8a0';x.lineWidth=6;x.beginPath();x.arc(c,c,k*1.27,0,7);x.stroke();
   x.fillStyle='#f2d8a8';x.beginPath();x.arc(c+15,c,4,0,7);x.fill();x.fillStyle='#8a4a35';x.beginPath();x.arc(c,c,3,0,7);x.fill();
   x.fillStyle='rgba(120,120,120,.28)';x.beginPath();x.arc(c+5,c,k*0.25,0,7);x.fill();
   MIR.forEach(function(m){var v=view(m),a0=v.a;x.fillStyle=m.col+'55';x.strokeStyle=m.col;x.lineWidth=1.5;x.beginPath();
    x.arc(c,c,k*m.r2,rad(a0-m.hw-90),rad(a0+m.hw-90));x.arc(c,c,k*m.r1,rad(a0+m.hw-90),rad(a0-m.hw-90),true);x.closePath();x.fill();x.stroke();
    var mp=pol(mdir(m)/30,1.42);x.fillStyle=m.col;x.beginPath();x.arc(c+k*mp.x,c+k*mp.y,6,0,7);x.fill()});
   x.fillStyle='#333';x.font='12px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';[[12,'12'],[3,'3'],[6,'6'],[9,'9']].forEach(function(h){var p=pol(h[0]+0.55,1.55);x.fillText(h[1],c+k*p.x,c+k*p.y)});
   x.font='10px Arial, sans-serif';x.fillStyle='#7a5a50';x.fillText('equator',c,c-k*0.62+9);x.fillText('ora',c,c-k*1.0+9);x.fillText('angle',c,c+k*1.27+12)}
  function now(){var h=MIR.map(function(m){return '<b>'+m.n+'</b> at '+clk(mdir(m))+' → shows '+clk(mdir(m)+180)+', '+m.shows.replace(/ \(.*\)/,'')}).join('<br>');document.getElementById('tm-now').innerHTML=h}
  function seen(f){return MIR.filter(function(m){var v=view(m);return f.m.split('|').indexOf(m.k)>=0&&f.r>=m.r1-0.02&&f.r<=m.r2+0.02&&adiff(f.c*30,v.a)<=m.hw*0.9})[0]}
  function check(){var c=C[ci],f=c.finds[fi];if(!f||found)return;
   var ok=seen(f);
   if(ok){found=true;fb2('ok','<b>Found.</b> It is at '+clk(f.c*30)+', in the '+ok.n+', which sits at '+clk(mdir(ok))+' on the lens: the opposite side.');setTimeout(function(){fi++;found=false;if(fi<c.finds.length)panel();else{si=0;panel()}},1600)}}
  var fbBox=null;function fb2(cls,h){if(fbBox)fbBox.innerHTML='<div class="ss-fb '+cls+'">'+h+'</div>'}
  function panel(){var c=C[ci];[].forEach.call(list.children,function(b,i){b.setAttribute('aria-current',i===ci?'true':'false')});
   pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';fbBox=el('div');
   if(!c.finds.length&&!c.steps.length){pan.appendChild(el('div',{'class':'ss-fb info'},'Rotate the lens (drag on it, use the slider or the arrows). Watch the map: each mirror looks across the eye. In the 12 and 6 o’clock positions the image is upside down; in the 3 and 9 o’clock positions it is reversed side to side.'));pan.appendChild(fbBox);return}
   if(fi<c.finds.length){pan.appendChild(el('p',{'class':'ss-h'},c.finds[fi].p+(c.finds.length>1?' ('+(fi+1)+' of '+c.finds.length+')':'')));pan.appendChild(el('p',{'class':'ss-meta'},'Rotate the lens until it comes into one of the mirrors. Then you can answer the questions.'));pan.appendChild(fbBox);check();return}
   if(si>=c.steps.length){pan.appendChild(el('div',{'class':'ss-fb '+(err?'warn':'ok')},'<b>Case complete.</b> '+(err?err+' wrong choice'+(err>1?'s':'')+'; read the explanations and repeat the case.':'No wrong choices. Try the next case.')));var r=el('button',{'class':'ss-b pri',type:'button'},'Repeat this case');r.onclick=function(){start(ci)};pan.appendChild(r);return}
   var s=c.steps[si];pan.appendChild(el('div',{'class':'ss-meta'},'Question '+(si+1)+' of '+c.steps.length));pan.appendChild(el('p',{'class':'ss-h'},s.q));
   var o=el('div',{'class':'ss-opts'});pan.appendChild(o);var f=el('div');pan.appendChild(f);var done=false;
   var ord=s.o.map(function(_,k){return k}),rest=ord.filter(function(k){return k!==s.a});rest.splice((si+ci)%s.o.length,0,s.a);
   rest.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},s.o[k]);b.onclick=function(){if(done)return;if(k===s.a){done=true;b.classList.add('ok');f.innerHTML='<div class="ss-fb ok"><b>Correct.</b> '+s.e+'</div>';var n=el('button',{'class':'ss-b pri',type:'button'},si+1<c.steps.length?'Next question':'Finish');n.onclick=function(){si++;panel()};f.appendChild(n)}else{err++;b.classList.add('no');b.disabled=true;f.innerHTML='<div class="ss-fb no"><b>Not this.</b> Think about where the mirror sits and what it shows, then choose again.</div>'}};o.appendChild(b)})}
  function start(i){ci=i;fi=0;si=0;err=0;found=false;world(i);
   var f=C[i].finds[0];if(f){var tries=[0,90,180,270,45,135,225,315];for(var k=0;k<tries.length;k++){rot=tries[(k+i)%tries.length];if(!seen(f))break}}else rot=0;
   document.getElementById('tm-rot').value=rot;panel();draw()}
  function setRot(v){rot=((Math.round(v/15)*15)%360+360)%360;document.getElementById('tm-rot').value=rot;draw();check()}
  ctl.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){setRot(rot+(+b.getAttribute('data-r')))}});
  document.getElementById('tm-rot').oninput=function(){setRot(+this.value)};
  document.getElementById('tm-lab').onclick=function(){labels=!labels;this.setAttribute('aria-pressed',labels);draw()};
  document.getElementById('tm-mapb').onclick=function(){showMap=!showMap;this.setAttribute('aria-pressed',showMap);drawMap()};
  document.getElementById('tm-hint').onclick=function(){var c=C[ci],f=c.finds[fi];if(!f){fb2('info','Rotate freely: there is nothing to find in this case.');return}var m=MIR.filter(function(q){return f.m.split('|').indexOf(q.k)>=0})[0];fb2('info','It is at about '+clk(f.c*30)+'. Put the '+m.n+' at '+clk(f.c*30+180)+'.')};
  var drag=null;function ang(e){var p=ptr(cv,e);return Math.atan2(p.x-LV/2,-(p.y-LV/2))*180/Math.PI}
  cv.c.addEventListener('pointerdown',function(e){drag={a:ang(e),r:rot};cv.c.setPointerCapture(e.pointerId)});
  cv.c.addEventListener('pointermove',function(e){if(!drag)return;var d=ang(e)-drag.a;var v=drag.r+d;var nr=((Math.round(v/15)*15)%360+360)%360;if(nr!==rot){rot=nr;document.getElementById('tm-rot').value=rot;draw();check()}});
  ['pointerup','pointercancel'].forEach(function(t){cv.c.addEventListener(t,function(){drag=null})});
  var drill=el('div',{style:'margin-top:16px'});wrap.appendChild(drill);
  quiz(drill,[
   {q:'The 59° (thumbnail) mirror is placed at 12 o’clock. What do you see?',o:['The inferior (6 o’clock) angle','The superior angle','The inferior retina at the equator','The macula'],a:0,e:'Each mirror shows the part of the eye opposite it; the smallest mirror is the gonioscopy mirror.'},
   {q:'Which part of the three-mirror lens shows the posterior pole, and how?',o:['The central lens: an upright, virtual image','The 73° mirror: inverted','The 67° mirror: reversed','The 59° mirror: upright'],a:0,e:'The central contact lens neutralises the cornea and gives an upright image of about 30° around the posterior pole.'},
   {q:'A tear at 1:30 near the ora: where do you put which mirror?',o:['The 67° mirror at 7:30','The 67° mirror at 1:30','The 73° mirror at 1:30','The 59° mirror at 4:30'],a:0,e:'Equator-to-ora lesions are in the 67° mirror; place it opposite the lesion.'},
   {q:'How is the image in the 12 o’clock mirror oriented?',o:['Upside down (the far periphery is at the top of the mirror) but not reversed side to side','Reversed side to side only','Rotated by 90°','Exactly as in the eye'],a:0,e:'Mirrors flip the image along their own radial line: top to bottom in the 12 and 6 o’clock positions, side to side in the 3 and 9 o’clock positions.'},
   {q:'Which mirror is the largest and shows the mid-periphery up to the equator?',o:['73°','67°','59°','None: the central lens'],a:0,e:'73° (largest, oblong) → mid-periphery; 67° (rectangular) → equator to ora; 59° (smallest, thumbnail) → angle and ora.'},
   {q:'Why can the three-mirror lens not be used for indentation gonioscopy?',o:['Its contact surface is larger than the cornea and needs coupling gel, so pressing pushes on the sclera and does not open the angle','It has no mirror for the angle','It is only for laser','It magnifies too much'],a:0,e:'Use a four-mirror lens (Zeiss, Posner, Sussman) for indentation.'},
   {q:'The yellow lines along 3 and 9 o’clock in the periphery are:',o:['Long posterior ciliary nerves and arteries: avoid them during PRP','Vortex veins','Lattice','Laser scars'],a:0,e:'They mark the horizontal meridian; laser on them is painful.'},
   {q:'What must you do before using a three-mirror lens?',o:['Topical anaesthetic, a coupling gel in the lens, and check there is no open globe injury or corneal epithelial problem','Dilate only; no anaesthetic needed','Apply pressure to the globe','Nothing: it does not touch the eye'],a:0,e:'It is a contact lens: anaesthetise, use gel, and avoid it when the globe may be open.'}],'Mirror rules');
  start(0);
 };


 M.quiz=function(root,Q,t){css();var w=el('div',{'class':'ss'});root.appendChild(w);quiz(w,Q,t)};
 return M;
})();
