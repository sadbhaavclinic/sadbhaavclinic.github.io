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
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,500,240);
  left.appendChild(el('p',{'class':'ss-meta'},'You face the patient, who looks at a target in the distance. Watch the eye that is not covered the moment the cover goes on, and the covered eye the moment it comes off.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=CASES[i];S={i:i,c:c,cover:null,fix:c.type==='T'?(c.eye==='R'?'L':'R'):'R',pos:{R:[0,0],L:[0,0]},tgt:{R:[0,0],L:[0,0]},alt:null,altT:0,peek:false,prism:0,pbase:'BO',peye:'R',ans:null,res:'',meas:''};
   [].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});update();for(var e in S.tgt)S.pos[e]=S.tgt[e].slice();panel()}
  function devVec(eye,amt){// deviation of 'eye' by amt prism dioptres, in screen px (patient facing us: right eye on our left)
   var d=S.c.dir,px=amt*1.35;var nasal=eye==='R'?1:-1;
   if(d==='eso')return [nasal*px,0];if(d==='exo')return [-nasal*px,0];
   if(d==='hyperR')return eye==='R'?[0,-px]:[0,px];if(d==='hyperL')return eye==='L'?[0,-px]:[0,px];return [0,0]}
  function eff(){// residual deviation after the prism (prism over S.peye, correct base neutralises)
   var c=S.c,need={eso:'BO',exo:'BI',hyperR:S.peye==='R'?'BD':'BU',hyperL:S.peye==='L'?'BD':'BU'}[c.dir];
   var p=S.pbase===need?S.prism:-S.prism;return c.dev-p}
  function update(){var c=S.c,e=eff();var fixing=S.fix;var other=fixing==='R'?'L':'R';
   // the non-fixing eye is deviated if tropia (manifest) or if it is covered (phoria shows under cover)
   S.tgt[fixing]=[0,0];var dev=(c.type==='T'||S.cover===other)?e:0;S.tgt[other]=devVec(other,Math.abs(dev)<0.5?0:dev)}
  function cover(eye){var c=S.c;S.alt=null;S.cover=eye;
   if(eye){if(S.fix===eye){S.fix=eye==='R'?'L':'R'}}// covered eye cannot fix: the other eye takes up fixation
   else{// uncover: fixation returns to the preferred eye unless alternating
    if(!(c.type==='T'&&c.alt)){S.fix=c.type==='T'?(c.eye==='R'?'L':'R'):'R'}}
   update();panel()}
  function alternate(){S.alt=S.alt?null:'R';S.altT=0;if(S.alt){S.cover='R';S.fix='L';update()}else{cover(null)}panel()}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Occluder'));
   [['R','Cover right eye'],['L','Cover left eye'],[null,'Uncover']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.cover===o[0]&&!S.alt?'true':'false'},o[1]);b.onclick=function(){cover(o[0])};r.appendChild(b)});
   var al=el('button',{'class':'ss-b',type:'button','aria-pressed':S.alt?'true':'false'},'Alternate cover');al.onclick=alternate;r.appendChild(al);pan.appendChild(r);
   var pk=el('label',{style:'font-size:13.5px;display:block;margin:4px 0'},'<input type="checkbox" '+(S.peek?'checked':'')+'> Show the eye behind the occluder (learning aid)');pk.querySelector('input').onchange=function(e){S.peek=e.target.checked};pan.appendChild(pk);
   var pr=el('div',{'class':'ss-row'});pr.appendChild(el('label',null,'Prism bar'));
   var sel=el('select',{'aria-label':'Prism strength'});[0,2,4,6,8,10,12,14,16,18,20,25,30,35,40,45,50].forEach(function(v){var o=el('option',{value:v},v+'Δ');if(v===S.prism)o.selected=true;sel.appendChild(o)});sel.onchange=function(){S.prism=+sel.value;update()};pr.appendChild(sel);
   var bs=el('select',{'aria-label':'Base direction'});['BO','BI','BU','BD'].forEach(function(v){var o=el('option',{value:v},{BO:'base out',BI:'base in',BU:'base up',BD:'base down'}[v]);if(v===S.pbase)o.selected=true;bs.appendChild(o)});bs.onchange=function(){S.pbase=bs.value;update()};pr.appendChild(bs);
   var es=el('select',{'aria-label':'Prism over which eye'});['R','L'].forEach(function(v){var o=el('option',{value:v},'over '+(v==='R'?'right':'left')+' eye');if(v===S.peye)o.selected=true;es.appendChild(o)});es.onchange=function(){S.peye=es.value;update()};pr.appendChild(es);pan.appendChild(pr);
   pan.appendChild(el('p',{'class':'ss-meta'},'Measure with the alternate cover test: increase the prism until the eyes no longer move as the cover swaps.'));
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
    if(S.alt){S.altT+=dt;if(S.altT>1.6){S.altT=0;S.cover=S.cover==='R'?'L':'R';S.fix=S.cover==='R'?'L':'R';update()}}
    ['R','L'].forEach(function(e){for(var k=0;k<2;k++)S.pos[e][k]+=(S.tgt[e][k]-S.pos[e][k])*(1-Math.exp(-dt/0.09))});draw()}requestAnimationFrame(loop)}
  reset(0);requestAnimationFrame(loop)};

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


 M.quiz=function(root,Q,t){css();var w=el('div',{'class':'ss'});root.appendChild(w);quiz(w,Q,t)};
 return M;
})();
