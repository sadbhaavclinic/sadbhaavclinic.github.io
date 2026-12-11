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
 /* ---------- Refractive decision trainers (2026-12-11): LASIK flap decisions (microkeratome, striae, DLK) and lenticule extraction decisions.
    Built on the proc() engine; original schematic drawings (front view of the cornea), not to scale. ---------- */
 function rfv(o){o=o||{};var W=360,H=300,cx=180,cy=145,R=110,s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(o.label||'Front view of the cornea')+'">';
  s+='<rect width="'+W+'" height="'+H+'" fill="#0c0f14"/>';
  s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="168" ry="128" fill="#f3e6e0"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#6b8fb3"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(o.pupil||34)+'" fill="#111"/>';
  if(o.ring){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+14)+'" fill="none" stroke="#c9d4e0" stroke-width="12" opacity=".85"/>';
   s+='<text x="'+cx+'" y="'+(cy-R-24)+'" fill="#1b1b1b" font-size="13" text-anchor="middle">'+o.ring+'</text>'}
  if(o.dock){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+6)+'" fill="#9fd3ff" opacity=".18" stroke="#9fd3ff" stroke-width="3"/>'}
  if(o.meniscus){s+='<path d="M'+(cx+R-4)+' '+(cy-60)+' A'+R+' '+R+' 0 0 1 '+(cx+R-4)+' '+(cy+60)+'" fill="none" stroke="#e8edf3" stroke-width="7" opacity=".9"/>'}
  if(o.zone){var z=o.zone;s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+z+'" fill="none" stroke="#ffcf5a" stroke-width="2" stroke-dasharray="6 4"/>'}
  if(o.flap){var f=o.flap,hy=o.hinge==='nasal';
   if(o.free){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+f+'" fill="none" stroke="#fff" stroke-width="2.5"/>'}
   else if(hy){s+='<path d="M'+(cx-f*0.55)+' '+(cy-f*0.83)+' A'+f+' '+f+' 0 1 1 '+(cx-f*0.55)+' '+(cy+f*0.83)+'" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="'+(cx-f*0.55)+'" y1="'+(cy-f*0.83)+'" x2="'+(cx-f*0.55)+'" y2="'+(cy+f*0.83)+'" stroke="#a8f0c6" stroke-width="3"/>'}
   else{s+='<path d="M'+(cx-f*0.83)+' '+(cy-f*0.55)+' A'+f+' '+f+' 0 1 0 '+(cx+f*0.83)+' '+(cy-f*0.55)+'" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="'+(cx-f*0.83)+'" y1="'+(cy-f*0.55)+'" x2="'+(cx+f*0.83)+'" y2="'+(cy-f*0.55)+'" stroke="#a8f0c6" stroke-width="3"/>'}}
  if(o.short){s+='<rect x="'+(cx-90)+'" y="'+(cy+20)+'" width="180" height="70" fill="#f3e6e0" opacity=".0"/><line x1="'+(cx-80)+'" y1="'+(cy+22)+'" x2="'+(cx+80)+'" y2="'+(cy+22)+'" stroke="#ffb0b0" stroke-width="3" stroke-dasharray="5 4"/>'}
  if(o.button){s+='<ellipse cx="'+(cx+8)+'" cy="'+(cy-6)+'" rx="22" ry="15" fill="#3b2d2d" stroke="#ffb0b0" stroke-width="2.5"/>'}
  if(o.striae){for(var i=-3;i<=3;i++){var x=cx+i*14;s+='<path d="M'+(x-18)+' '+(cy-70)+' Q'+(x+8)+' '+cy+' '+(x-18)+' '+(cy+70)+'" fill="none" stroke="#e8edf3" stroke-width="'+(o.striae==='micro'?1:2.4)+'" opacity=".75"/>'}}
  if(o.gutter){s+='<path d="M'+(cx+92)+' '+(cy-40)+' A100 100 0 0 1 '+(cx+92)+' '+(cy+40)+'" fill="none" stroke="#1b1b1b" stroke-width="6"/>'}
  if(o.dlk){var n=o.dlk*18;for(var k=0;k<n;k++){var a=k*2.39996,r=(o.dlk>2?14+((k*37)%40):30+((k*53)%70));s+='<circle cx="'+(cx+r*Math.cos(a)).toFixed(1)+'" cy="'+(cy+r*Math.sin(a)).toFixed(1)+'" r="'+(o.dlk>2?3:2)+'" fill="#f5f5f0" opacity=".85"/>'}}
  if(o.lent){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+o.lent+'" fill="#a8f0c6" opacity=".22" stroke="#a8f0c6" stroke-width="2"/>'}
  if(o.cap){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+o.cap+'" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/>'}
  if(o.inc){s+='<path d="M'+(cx+o.cap*0.5)+' '+(cy-o.cap*0.87)+' A'+o.cap+' '+o.cap+' 0 0 1 '+(cx+o.cap*0.87)+' '+(cy-o.cap*0.5)+'" fill="none" stroke="#ffcf5a" stroke-width="4"/>'}
  if(o.spots){[[-30,-20],[25,10],[-5,35],[40,-35]].forEach(function(p){s+='<circle cx="'+(cx+p[0])+'" cy="'+(cy+p[1])+'" r="7" fill="#000" stroke="#fff" stroke-width="1"/>'})}
  if(o.obl){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(o.lent||70)+'" fill="#fff" opacity=".45"/>'}
  if(o.frag){s+='<path d="M'+(cx+40)+' '+(cy+20)+' l18 8 l-6 16 z" fill="#ffb0b0" stroke="#fff"/>'}
  if(o.dissector){s+='<line x1="'+(cx+150)+'" y1="'+(cy-120)+'" x2="'+(cx+30)+'" y2="'+(cy-20)+'" stroke="#c9d4e0" stroke-width="5" stroke-linecap="round"/>'}
  if(o.whitering){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(o.lent||70)+'" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/>'}
  if(o.label)s+='<text x="'+cx+'" y="'+(H-10)+'" fill="#e8edf3" font-size="14" text-anchor="middle">'+o.label+'</text>';
  return s+'</svg>'}
 M.lasikflap=function(root){css();
  var C=[
  {t:'Choosing the Moria ring',h:'Age 26; myopia −5.00 D; Ks 43.2 / 44.4 D; white-to-white 11.6 mm; central pachymetry 540 µm; normal tomography. You will use an M2 Single Use 90 head.',
   f:[rfv({label:'Plan the flap before the patient lies down'}),rfv({label:'Steepest K 44.4 D rounds to 44 D'}),rfv({ring:'+1 ring',label:'Highest ring offered for 44 D on the SU 90 chart'}),rfv({ring:'+1 ring',label:'Speed 2: no reason for Speed 1 here'}),rfv({flap:92,zone:70,label:'Flap must be larger than the total ablation zone'}),rfv({flap:92,zone:70,label:'Plan the bed with a worst-case flap'})],
   steps:[{s:'Use the steepest K',q:'Which keratometry reading does the Moria M2 / M2 Single Use chart use?',o:['The steepest K, rounded to the nearest whole dioptre','The average K','The flattest K','Keratometry is not needed'],a:0,e:'The M2 charts go by steepest K. The One Use-Plus plastic-ring chart uses the average K: know which chart you are reading.'},
    {s:'Round to 44 D',q:'Steepest K is 44.4 D. Which row do you read?',o:['44 D','45 D','43 D','Average the two rows'],a:0,e:'Round to the nearest whole dioptre: 43.5 to under 44.5 counts as 44.'},
    {s:'+1 ring for the SU 90 head',q:'Moria advises the highest ring offered for that K with the SU 90 head. At 44 D the chart offers 0 or +1. Which?',o:['+1','0','−1','+3'],a:0,e:'With the single-use 90 head, take the highest ring for the K. Always confirm against the printed chart supplied with your set.',w:{1:'0 is offered for 44 D on the reusable M2, but the SU 90 rule is the highest ring proposed.',2:'−1 would make a larger flap than the chart intends at 44 D.',3:'+3 is for much steeper corneas (about 47–49 D).'}},
    {s:'Speed 2',q:'Which speed?',o:['Speed 2: pachymetry is over 530 µm, K is under 45 D and the cornea is normal','Speed 1 always','Speed 1 because the patient is young','It makes no difference'],a:0,e:'Moria advises Speed 1 for pachymetry under 530 µm, steepest K over 45 D or a suspect cornea. Speed 1 gives a slightly thicker flap.'},
    {s:'Flap covers the zone',q:'What must you check against the laser plan?',o:['That the flap diameter is comfortably larger than the total ablation zone (optical plus transition zone), with the hinge outside it','That the flap equals the optical zone','Only the flap thickness','Nothing: the laser adapts'],a:0,e:'If the ablation runs onto the hinge or beyond the flap edge you get irregular astigmatism. Hyperopic plans need the largest flaps.'},
    {s:'Worst-case bed',q:'Ablation 75 µm. With a worst-case flap of 140 µm, is the bed safe?',o:['540 − 140 − 75 = 325 µm bed; PTA (140 + 75) ÷ 540 = 40%: at the limit, so discuss a slightly smaller zone, thinner head or PRK','Bed 375 µm, no concern','The head says 90 µm, so use 90 µm','Bed under 250 µm: cancel'],a:0,e:'Real SU 90 flaps averaged about 134 ± 20 µm in one study. Plan with your own mean plus 2 SD, and measure your flaps.'}]},
  {t:'Flat cornea: free cap',h:'Age 30; myopia −3.50 D; Ks 39.4 / 40.1 D; white-to-white 11.2 mm; pachymetry 555 µm.',
   f:[rfv({label:'Flat cornea: small flaps'}),rfv({ring:'−1 ring',label:'Lowest ring, low stop'}),rfv({flap:80,free:1,label:'The flap comes off as a free cap'}),rfv({flap:80,free:1,label:'Cap epithelium up on a drop of BSS'}),rfv({flap:80,label:'Replaced by the ink marks; bandage lens'})],
   steps:[{s:'Know the risk',q:'What is the main microkeratome risk in this eye?',o:['A small flap or a free cap','A buttonhole','Limbal bleeding from a large flap','None'],a:0,e:'Flat corneas bulge less through the ring, so flaps are small and the hinge can be lost. Corneas under about 40 D are the classic risk.'},
    {s:'−1 ring, low stop; consider PRK',q:'Best plan?',o:['−1 ring with a low stop (larger hinge), or choose surface ablation instead','+2 ring','Highest stop for the biggest bed','Femtosecond is impossible here'],a:0,e:'A lower ring gives the largest flap the chart allows; a lower stop keeps a bigger hinge. PRK avoids the flap altogether.'},
    {s:'Free cap: protect it',q:'The pass ends and the cap is free on the head. First?',o:['Keep the cap epithelium side up on a drop of BSS on a moist surface; do not let it dry','Throw it away','Put it straight back without checking which side is which','Leave it on the dry drape'],a:0,e:'A dry cap contracts and scars. Identify the epithelial side (smoother, shinier).'},
    {s:'Laser only if the bed is regular',q:'The bed is smooth and regular and the cap is of normal thickness. Ablate?',o:['Yes, the laser may proceed; then replace the cap','Never ablate under a free cap','Ablate twice the planned amount','Only PTK'],a:0,e:'With a regular bed and a normal cap, ablation may proceed. If the bed is irregular, replace the cap without ablation.'},
    {s:'Replace by the marks',q:'How do you put the cap back?',o:['Align the asymmetric ink marks, let it settle for several minutes, bandage contact lens','Suture it upside down','Any orientation is fine','Leave it off and let it heal'],a:0,e:'This is why the marks are made before every pass. Watch later for ingrowth and irregular astigmatism.'}]},
  {t:'Steep cornea: buttonhole',h:'Age 24; myopia −6.00 D; Ks 46.8 / 47.6 D; pachymetry 515 µm; tomography normal on repeat.',
   f:[rfv({label:'Steep cornea'}),rfv({ring:'+3 ring',label:'Higher ring, Speed 1, or PRK'}),rfv({flap:96,button:1,label:'A central buttonhole'}),rfv({flap:96,button:1,label:'Lay the flap back; no laser'}),rfv({label:'Later: surface ablation with mitomycin C'})],
   steps:[{s:'First, rule out ectasia',q:'Ks of 47–48 D. Before any flap planning?',o:['Make sure this is not keratoconus: tomography (posterior elevation, pachymetry progression), repeat scans, family history','Nothing extra','Use the flattest K','Start the laser'],a:0,e:'Steep corneas are where early keratoconus hides. If in doubt, no LASIK.'},
    {s:'Higher ring, Speed 1; consider PRK',q:'Tomography is normal. Flap plan?',o:['A higher ring for this K (about +2 to +3 on the M2 chart), Speed 1 (K over 45 D, pachymetry under 530 µm), well lubricated; or choose PRK','−1 ring for a big flap','Speed 2 for a thinner flap','Skip the lubrication'],a:0,e:'Steep corneas make big flaps and risk buttonholes; Moria advises Speed 1 here.'},
    {s:'Buttonhole: stop',q:'After the pass you see a central buttonhole. Next?',o:['Do not lift further and do not ablate; lay the flap back','Lift and ablate anyway','Cut a second flap now','Remove the flap'],a:0,e:'Ablating through a buttonhole causes scarring and irregular astigmatism.'},
    {s:'Bandage lens, wait',q:'Afterwards?',o:['Bandage contact lens, antibiotic and steroid; later (weeks to months, once stable) surface ablation with mitomycin C','Recut next week','LASIK on the other plane tomorrow','No follow-up needed'],a:0,e:'Surface ablation with mitomycin C is usually preferred to a recut.'}]},
  {t:'Suction loss during the pass',h:'Mid-pass, the patient squeezes, the console alarms and the globe softens. The head is a third of the way across.',
   f:[rfv({ring:'Suction lost',label:'The globe softens'}),rfv({ring:'Stop',label:'Stop the pass at once'}),rfv({flap:80,short:1,label:'An incomplete, irregular cut'}),rfv({label:'Reschedule; surface ablation later'})],
   steps:[{s:'Stop immediately',q:'First action?',o:['Stop the pass; do not continue cutting on a soft eye','Push the head on quickly to finish','Increase the speed','Ask the patient to look up'],a:0,e:'Cutting without suction gives thin, irregular flaps and buttonholes.'},
    {s:'Do not reverse and re-advance',q:'The blade has entered the cornea. Re-apply suction and continue?',o:['No: abort, lay back what has been cut, and do not re-cut today','Yes, re-apply and continue','Reverse and re-advance at a new depth','Lift the partial flap and ablate whatever bed is exposed whatever its quality'],a:0,e:'If the cut has begun, usually abort. Only if the exposed bed is regular and the hinge clear of the axis is limited ablation considered; when in doubt, do not.'},
    {s:'Plan for later',q:'Next step?',o:['Bandage lens; at least 3 months; then surface ablation (often with mitomycin C) or a deeper recut','Repeat LASIK tomorrow','Nothing further possible','Cross-linking'],a:0,e:'Prevention: firm, confirmed suction, a calm patient, conjunctiva clear of the ring.'}]},
  {t:'Day 1: flap striae',h:'Day 1 after LASIK for −7.00 D. Vision 6/12, was expected 6/6. The patient rubbed the eye on waking.',
   f:[rfv({flap:92,striae:'macro',gutter:1,label:'Parallel folds; gutter wide on one side'}),rfv({flap:92,striae:'macro',gutter:1,label:'Macrostriae: fix today'}),rfv({flap:92,label:'Lift, refloat, stroke at right angles to the folds'}),rfv({flap:92,label:'Bandage lens; review tomorrow'}),rfv({flap:92,striae:'micro',label:'Fine microstriae: watch if vision is good'})],
   steps:[{s:'Recognise macrostriae',q:'Slit lamp: parallel folds across the flap and an uneven gutter. These are…',o:['Macrostriae: full-thickness folds from flap slippage','Microstriae','DLK','Normal after LASIK'],a:0,e:'An uneven gutter points to slippage. Microstriae are fine Bowman folds best seen on retro-illumination or fluorescein.'},
    {s:'Fix today',q:'When to treat?',o:['Today: the earlier the easier, ideally within 24 hours','After a month','Only if they persist a year','Never'],a:0,e:'After about a day the epithelium fills the folds and holds them.'},
    {s:'Lift, refloat, stroke',q:'How?',o:['Lift the flap, irrigate the interface, float it back, stroke it smooth from the hinge and at right angles to the folds, check the gutters and ink marks','Press hard on the flap through the lids','Add steroid drops only','Excimer the folds away'],a:0,e:'Let it settle a few minutes before removing the speculum.'},
    {s:'Bandage lens and review',q:'Finish with?',o:['Bandage contact lens, shield, no rubbing, review the next day','Patch for a week','Discharge for a month','Remove the flap'],a:0,e:'If folds recur or were treated late: remove the epithelium over the folds, hydrate (some use hypotonic solution) and stretch, and suture with 10-0 nylon if needed.'},
    {s:'Microstriae: watch',q:'Another patient has fine microstriae with 6/6 vision. Treatment?',o:['Observe with lubricants','Lift and suture today','PTK today','Regraft'],a:0,e:'Treat microstriae only if they reduce vision. Prevention: ink marks, no over-irrigation, check gutters, warn against rubbing.'}]},
  {t:'Day 2: interface haze',h:'Day 2 after uneventful LASIK. Mild grittiness. Slit lamp: fine white granular cells in the interface, now reaching the centre. Vision 6/9.',
   f:[rfv({flap:92,dlk:1,label:'Stage 1: peripheral cells'}),rfv({flap:92,dlk:2,label:'Stage 2: cells across the visual axis'}),rfv({flap:92,dlk:3,label:'Stage 3: dense central clumps'}),rfv({flap:92,label:'Late "DLK" on steroids? Check the IOP'})],
   steps:[{s:'DLK, stage 2',q:'Diagnosis?',o:['Diffuse lamellar keratitis, stage 2','Infectious keratitis','Epithelial ingrowth','Normal healing'],a:0,e:'DLK is sterile, confined to the interface, in a quiet eye with little pain. Infection is painful, focal and often with an anterior chamber reaction.'},
    {s:'Intensive steroid',q:'Treatment?',o:['Intensive topical steroid (for example prednisolone acetate 1% hourly) and daily review','Stop all drops','Lift the flap at once','Antibiotic only'],a:0,e:'Stages 1–2 respond to intensive steroid.'},
    {s:'Stage 3: lift and irrigate',q:'Next day: dense central clumps and vision 6/24. Now?',o:['Lift the flap and irrigate the interface promptly, with intensive steroid (rule out infection)','Continue the same drops for a week','Stop steroids','PRK'],a:0,e:'Stage 3–4 can progress within 24 hours to melting and scarring.'},
    {s:'Think of PISK',q:'Another patient, week 2 on steroids: interface fluid cleft, central applanation 12 mmHg. Concern?',o:['Pressure-induced interface keratitis: central applanation reads falsely low; measure IOP away from the flap, stop or reduce steroids, lower the IOP','Worsening DLK: double the steroid','Normal','Infection'],a:0,e:'Escalating steroid makes PISK worse.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original schematic drawings: front view of the cornea; hinge shown in green; not to scale. Ring and stop values are teaching examples: use the chart supplied with your microkeratome.'})};
 M.lenticule=function(root){css();
  var C=[
  {t:'Docking',h:'First lenticule extraction of the list: −5.50 D, normal tomography. You are docking the contact glass.',
   f:[rfv({label:'Clean, dry surface first'}),rfv({dock:1,spots:1,label:'Black spots under the glass'}),rfv({dock:1,meniscus:1,label:'A fluid meniscus at the edge'}),rfv({dock:1,lent:70,cap:84,label:'Centred and clear: start'})],
   steps:[{s:'Clean the surface',q:'Before docking?',o:['Wipe mucus and meibum off the cornea, remove excess fluid, choose the right contact glass size','Instil many anaesthetic drops','Flood the cornea with BSS','Nothing'],a:0,e:'Debris causes black spots; excess fluid causes suction loss; excess anaesthetic loosens the epithelium.'},
    {s:'Black spots: re-dock',q:'Several black spots under the glass, one central. Fire?',o:['No: release, clean the cornea and glass, re-dock','Yes, they will not matter','Increase the energy','Fire and dissect around them'],a:0,e:'Air or debris blocks the laser. Small peripheral spots may be harmless; large central ones are not.'},
    {s:'Meniscus: re-dock',q:'A fluid meniscus creeps in at the edge. Meaning?',o:['A warning of suction loss: release and re-dock before starting','Normal','A sign of good suction','Ignore it'],a:0,e:'Fix it before the laser starts.'},
    {s:'Centre and fire',q:'Centred, clear, patient fixing. Last check?',o:['Centration (pupil or vertex as planned, or the centration aid) and cyclotorsion alignment, then fire and talk the patient through','Ask the patient to look away','Increase suction by hand','Skip centration'],a:0,e:'SMILE pro (VISUMAX 800) offers CentraLign and OcuLign; CLEAR lets you re-centre and rotate after suction.'}]},
  {t:'Suction loss: when?',h:'VisuMax SMILE. Suction is lost during the laser. Decide by the stage reached.',
   f:[rfv({dock:1,lent:70,label:'Lost under 10% of the lenticule cut'}),rfv({dock:1,lent:70,label:'Lost after 10% of the lenticule cut'}),rfv({dock:1,lent:70,cap:84,label:'Lost during the lenticule side cut'}),rfv({dock:1,cap:84,label:'Lost during the cap cut'}),rfv({dock:1,cap:84,inc:1,label:'Lost during the cap side cut'})],
   steps:[{s:'Under 10%: restart',q:'Lost at 5% of the lenticule cut. Action?',o:['Re-dock and restart the full treatment','Convert to LASIK','Abandon surgery for good','Finish manually'],a:0,e:'Published VisuMax rule; the software guides you.'},
    {s:'Over 10%: convert',q:'Lost at 40% of the lenticule cut. Action?',o:['Do not continue SMILE: convert to femto-LASIK (flap option) or surface ablation, the same day or later','Re-dock and restart SMILE','Re-dock and finish the remaining 60%','Dissect what was cut'],a:0,e:'Re-cutting the lenticule after a large part is done risks a double plane.'},
    {s:'Lenticule side cut: smaller',q:'Lost during the lenticule side cut?',o:['Re-dock and repeat the side cut, reducing the lenticule diameter by about 0.2–0.4 mm','Convert to PRK','Restart from the beginning at the same size','Stop'],a:0,e:'The smaller diameter keeps the new cut inside the old one.'},
    {s:'Cap cut: repeat',q:'Lost during the cap cut?',o:['Re-dock, re-centre, clear any central bubble and repeat from the cap cut','Convert to LASIK','Abandon','Dissect immediately'],a:0,e:'The lenticule is already complete.'},
    {s:'Cap side cut: smaller',q:'Lost during the cap side cut (incision)?',o:['Re-dock and repeat only the cap side cut, reducing the cap diameter by about 0.2–0.4 mm','Repeat everything','Convert to PRK','Leave without an incision'],a:0,e:'Other lasers (SILK, CLEAR, SmartSight) have their own rules: learn yours.'}]},
  {t:'Finding the planes',h:'Laser complete. You open the incision. The lenticule is −4.00 D (moderately thin).',
   f:[rfv({cap:84,inc:1,lent:70,label:'Open the incision'}),rfv({cap:84,inc:1,lent:70,dissector:1,label:'Anterior plane first'}),rfv({cap:84,inc:1,lent:70,dissector:1,whitering:1,label:'White ring sign'}),rfv({cap:84,inc:1,lent:70,dissector:1,label:'Then the posterior plane'}),rfv({cap:84,inc:1,label:'Lenticule out: check it is complete'})],
   steps:[{s:'Find the edge',q:'After opening the incision?',o:['Find the lenticule edge with a fine spatula before entering either plane','Sweep blindly across the pocket','Grasp the cap with forceps','Irrigate hard'],a:0,e:'Knowing the edge tells you which plane you enter.'},
    {s:'Anterior plane first',q:'Which plane first?',o:['Anterior (between cap and lenticule)','Posterior (between lenticule and bed)','Either, it makes no difference','Both together'],a:0,e:'Freeing the posterior plane first leaves the lenticule stuck to the cap: the commonest learning-curve problem.'},
    {s:'White ring sign',q:'How do you know you are in the anterior plane?',o:['The white ring at the lenticule edge is seen beneath the dissector (above it in the posterior plane); the meniscus sign also helps','The patient feels pain','Bleeding','You cannot tell'],a:0,e:'Anterior segment or intraoperative OCT can confirm the plane in doubtful cases.'},
    {s:'Posterior, gently',q:'The lenticule is thin. Posterior plane technique?',o:['Short, gentle sweeps; sequential segmental dissection leaving a small attachment so it does not fold','Fast wide sweeps','Pull with forceps before it is free','Lever on the incision'],a:0,e:'Levering on the incision tears the cap edge.'},
    {s:'Check it is complete',q:'After extraction?',o:['Spread the lenticule and check it is complete and round; irrigate gently; smooth the cap','Discard it unchecked','Leave a piece for healing','Apply mitomycin C'],a:0,e:'A missing piece must be found and removed.'}]},
  {t:'Trouble in the pocket',h:'Three problems from different lists.',
   f:[rfv({cap:84,inc:1,lent:70,obl:1,label:'Opaque bubble layer hides the planes'}),rfv({cap:84,inc:1,lent:70,dissector:1,label:'Cap stuck to the lenticule'}),rfv({cap:84,inc:1,frag:1,label:'A piece of lenticule left behind'}),rfv({cap:84,inc:1,label:'Need an enhancement later'})],
   steps:[{s:'OBL: do not dissect blind',q:'A dense opaque bubble layer hides the planes. Do what?',o:['Wait or gently massage it out; if the planes still cannot be seen, stop rather than dissect in a false plane','Dissect fast before it clears','Raise the energy and fire again','Irrigate under pressure'],a:0,e:'False planes cause severe irregular astigmatism. Frequent OBL: review energy settings.'},
    {s:'Adhesion: re-find the plane',q:'The cap is stuck to the lenticule (posterior plane opened first). Now?',o:['Re-identify the anterior plane from the edge (white ring sign, OCT), use a Sinskey hook or separator gently, and ask for help early','Pull the lenticule out with forceps','Abandon and leave it','Lift the cap off'],a:0,e:'Forceful pulling tears the lenticule and leaves fragments.'},
    {s:'Fragment: remove today',q:'The removed lenticule has a missing wedge. Next?',o:['Find and remove the fragment with micro-forceps now; if a whole lenticule is retained, convert the cap to a flap (CIRCLE) to remove it','Leave it','Laser over it','Wait a year'],a:0,e:'Retained pieces cause irregular astigmatism.'},
    {s:'Enhancement options',q:'At 6 months, a stable residual −0.75 D. Options?',o:['Surface ablation on the cap with mitomycin C, CIRCLE (convert the cap to a flap, then excimer) or thin-flap LASIK in the cap','Repeat SMILE in the same plane','Re-dissect the old pocket and ablate','No option exists'],a:0,e:'Check stability, the bed and ectasia signs first.'}]}];
  proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:'Original schematic drawings: front view; green = lenticule, dashed = cap, yellow = incision; not to scale. Suction-loss rules are those published for VisuMax: other lasers have their own.'})};


 M.quiz=function(root,Q,t){css();var w=el('div',{'class':'ss'});root.appendChild(w);quiz(w,Q,t)};
 return M;
})();
