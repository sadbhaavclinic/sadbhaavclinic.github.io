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
 /* ---------- Subspecialty decision trainers (2026-12-11): uveitis, ocular oncology, chemical injury, keratitis treatment,
    anti-VEGF clinic, after trabeculectomy and MIGS, amblyopia and paediatric cataract, eyelid tumours and orbital fractures.
    Built on the proc() engine; original schematic drawings, not to scale. ---------- */
 function gx(o){o=o||{};var W=360,H=280,s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(o.label||'Schematic drawing')+'"><rect width="'+W+'" height="'+H+'" fill="#0c0f14"/>';
  var cx=180,cy=132;
  if(o.k==='eye'||!o.k){
   s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="165" ry="112" fill="'+(o.red?'#e9b3ab':'#f3e6e0')+'"/>';
   if(o.red)for(var i=0;i<10;i++){var a=i*0.63;s+='<path d="M'+(cx+150*Math.cos(a)).toFixed(0)+' '+(cy+100*Math.sin(a)).toFixed(0)+' Q'+(cx+120*Math.cos(a+.2)).toFixed(0)+' '+(cy+80*Math.sin(a+.2)).toFixed(0)+' '+(cx+102*Math.cos(a)).toFixed(0)+' '+(cy+95*Math.sin(a)).toFixed(0)+'" stroke="#b3261e" stroke-width="1.6" fill="none"/>'}
   if(o.ischaemia)s+='<path d="M'+(cx-60)+' '+(cy-90)+' A100 100 0 0 1 '+(cx+86)+' '+(cy-52)+'" stroke="#fdfdfb" stroke-width="22" fill="none" opacity=".95"/>';
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="96" fill="'+(o.haze?'#a9b4bd':'#6b8fb3')+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(o.pupil||30)+'" fill="'+(o.haze>1?'#8d969c':'#111')+'"/>';
   if(o.haze)s+='<circle cx="'+cx+'" cy="'+cy+'" r="96" fill="#fff" opacity="'+(o.haze*0.2)+'"/>';
   if(o.cells){for(var c=0;c<o.cells*12;c++){var aa=c*2.4,rr=10+(c*29)%70;s+='<circle cx="'+(cx+rr*Math.cos(aa)).toFixed(1)+'" cy="'+(cy+rr*Math.sin(aa)).toFixed(1)+'" r="1.6" fill="#fff"/>'}}
   if(o.kp)for(var k=0;k<9;k++)s+='<circle cx="'+(cx-30+(k%3)*30)+'" cy="'+(cy+40+Math.floor(k/3)*14)+'" r="'+(o.kp==='big'?7:3)+'" fill="#f4efe3" opacity=".9"/>';
   if(o.hypopyon)s+='<path d="M'+(cx-60)+' '+(cy+76)+' L'+(cx+60)+' '+(cy+76)+' A96 96 0 0 1 '+(cx-60)+' '+(cy+76)+' Z" fill="#f4efe3"/>';
   if(o.ulcer)s+='<ellipse cx="'+(cx+6)+'" cy="'+(cy-8)+'" rx="'+(o.ulcer==='fungal'?30:26)+'" ry="22" fill="#f1ece0" opacity=".95"/>'+(o.ulcer==='fungal'?'<path d="M'+(cx+34)+' '+(cy-10)+' l14 -6 M'+(cx-22)+' '+(cy+6)+' l-14 6 M'+(cx+10)+' '+(cy-30)+' l4 -14" stroke="#f1ece0" stroke-width="2"/><circle cx="'+(cx+58)+'" cy="'+(cy-30)+'" r="5" fill="#f1ece0"/><circle cx="'+(cx-50)+'" cy="'+(cy+24)+'" r="4" fill="#f1ece0"/>':'');
   if(o.ring)s+='<circle cx="'+cx+'" cy="'+cy+'" r="48" fill="none" stroke="#f1ece0" stroke-width="5"/>';
   if(o.epi)s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+o.epi+'" fill="#58d68d" opacity=".45"/>';
   if(o.perf)s+='<circle cx="'+(cx+4)+'" cy="'+(cy-4)+'" r="5" fill="#111" stroke="#58d68d" stroke-width="2"/>';
   if(o.glue)s+='<circle cx="'+(cx+4)+'" cy="'+(cy-4)+'" r="12" fill="#e8edf3" opacity=".7"/>';
   if(o.amt)s+='<circle cx="'+cx+'" cy="'+cy+'" r="112" fill="#e8edf3" opacity=".25" stroke="#e8edf3" stroke-width="2"/>';
   if(o.bleb)s+='<ellipse cx="'+cx+'" cy="'+(cy-104)+'" rx="'+(o.bleb==='cyst'?34:48)+'" ry="'+(o.bleb==='flat'?6:o.bleb==='cyst'?20:16)+'" fill="'+(o.bleb==='infect'?'#f5f0d0':'#f7ecea')+'" stroke="#c9d4e0" stroke-width="1.5"/>';
   if(o.seidel)s+='<path d="M'+(cx+10)+' '+(cy-100)+' q4 30 -2 60" stroke="#58d68d" stroke-width="5" fill="none"/>';
   if(o.flat)s+='<text x="'+cx+'" y="'+(cy+6)+'" fill="#ffcf5a" font-size="14" text-anchor="middle">shallow AC</text>';
  }
  if(o.k==='fundus'){s+='<circle cx="'+cx+'" cy="'+cy+'" r="120" fill="#b5532f"/><circle cx="'+(cx-55)+'" cy="'+cy+'" r="16" fill="#f2d38b"/><circle cx="'+(cx+35)+'" cy="'+cy+'" r="10" fill="#7a2d17"/>';
   ['M'+(cx-55)+' '+(cy-12)+' Q'+(cx+10)+' '+(cy-90)+' '+(cx+110)+' '+(cy-60),'M'+(cx-55)+' '+(cy+12)+' Q'+(cx+10)+' '+(cy+90)+' '+(cx+110)+' '+(cy+60)].forEach(function(d){s+='<path d="'+d+'" stroke="#7a1a10" stroke-width="3" fill="none"/>'});
   if(o.naevus)s+='<ellipse cx="'+(cx+60)+'" cy="'+(cy+40)+'" rx="'+(o.naevus==='big'?38:20)+'" ry="'+(o.naevus==='big'?32:16)+'" fill="#3b3226"/>';
   if(o.drusen)for(var d=0;d<6;d++)s+='<circle cx="'+(cx+50+(d%3)*8)+'" cy="'+(cy+34+Math.floor(d/3)*9)+'" r="2.4" fill="#e9d79b"/>';
   if(o.orange)for(var q=0;q<7;q++)s+='<circle cx="'+(cx+42+(q*11)%40)+'" cy="'+(cy+24+(q*7)%30)+'" r="3.5" fill="#ff8c1a"/>';
   if(o.srf)s+='<ellipse cx="'+(cx+60)+'" cy="'+(cy+86)+'" rx="44" ry="14" fill="#e8c0a0" opacity=".6"/>';
   if(o.mass)s+='<circle cx="'+(cx+20)+'" cy="'+(cy-10)+'" r="46" fill="#f2efe6"/><circle cx="'+(cx+10)+'" cy="'+(cy-18)+'" r="6" fill="#fff"/><circle cx="'+(cx+34)+'" cy="'+(cy+4)+'" r="5" fill="#fff"/>';
   if(o.blood)s+='<ellipse cx="'+(cx+35)+'" cy="'+(cy+6)+'" rx="50" ry="38" fill="#4a0d07" opacity=".85"/>';
   if(o.leuko){s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Leukocoria"><rect width="'+W+'" height="'+H+'" fill="#0c0f14"/><ellipse cx="110" cy="130" rx="60" ry="36" fill="#f3e6e0"/><ellipse cx="250" cy="130" rx="60" ry="36" fill="#f3e6e0"/><circle cx="110" cy="130" r="28" fill="#5a3b25"/><circle cx="250" cy="130" r="28" fill="#5a3b25"/><circle cx="110" cy="130" r="12" fill="#c0392b"/><circle cx="250" cy="130" r="12" fill="#f5f5f0"/>'}
  }
  if(o.k==='oct'){var y0=170;s+='<rect x="20" y="'+(y0+30)+'" width="320" height="16" fill="#c0392b" opacity=".8"/>';
   var top='M20 '+(y0-50)+' Q120 '+(y0-50)+' 160 '+(y0-20)+' Q180 '+(y0-6)+' 200 '+(y0-20)+' Q240 '+(y0-50)+' 340 '+(y0-50);
   if(o.pedd)s+='<path d="M120 '+(y0+30)+' Q180 '+(y0-10)+' 240 '+(y0+30)+'" fill="#3a2b2b" stroke="#c0392b" stroke-width="5"/>';
   s+='<path d="'+top+' L340 '+(y0+28)+' L20 '+(y0+28)+' Z" fill="#7f8c8d" opacity=".75"/>';
   if(o.srf)s+='<path d="M130 '+(y0+22)+' Q180 '+(y0-14)+' 230 '+(y0+22)+' Z" fill="#0c0f14"/>';
   if(o.irf)[[150,y0-28],[175,y0-20],[205,y0-30]].forEach(function(p){s+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="9" ry="7" fill="#0c0f14"/>'});
   if(o.heme)s+='<ellipse cx="180" cy="'+(y0+10)+'" rx="70" ry="18" fill="#4a0d07"/>';
  }
  if(o.k==='lid'){s+='<path d="M40 130 Q180 60 320 130 Q180 200 40 130 Z" fill="#f3e6e0"/><circle cx="180" cy="130" r="40" fill="#6b8fb3"/><circle cx="180" cy="130" r="16" fill="#111"/><path d="M40 130 Q180 200 320 130" stroke="#5a4a3a" stroke-width="6" fill="none"/>';
   if(o.bcc)s+='<ellipse cx="190" cy="170" rx="'+(o.bcc==='big'?55:20)+'" ry="12" fill="#e8c3b9" stroke="#b3261e" stroke-width="2"/>';
   if(o.defect){var w=o.defect*2.6;s+='<rect x="'+(180-w/2)+'" y="155" width="'+w+'" height="30" fill="#0c0f14" stroke="#ffcf5a" stroke-dasharray="4 3"/><text x="180" y="225" fill="#ffcf5a" font-size="14" text-anchor="middle">defect '+o.defect+'% of lid</text>'}
  }
  if(o.k==='ct'){s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="150" ry="110" fill="#2a2f36"/><circle cx="110" cy="120" r="40" fill="#cfd8dc" stroke="#9aa6ad"/><circle cx="250" cy="120" r="40" fill="#cfd8dc" stroke="#9aa6ad"/>';
   s+='<path d="M60 170 Q110 180 160 170" stroke="#e8edf3" stroke-width="5" fill="none"/>';
   s+='<path d="M200 170 '+(o.frac?'L225 195 L250 200 L280 172':'Q250 180 300 170')+'" stroke="#e8edf3" stroke-width="5" fill="none"/>';
   if(o.trap)s+='<ellipse cx="240" cy="190" rx="14" ry="7" fill="#c0392b"/>';
   s+='<rect x="'+(o.frac?228:238)+'" y="'+(o.frac?178:156)+'" width="24" height="10" rx="4" fill="#c0392b"/>';
  }
  if(o.k==='child'){s+='<circle cx="180" cy="130" r="95" fill="#e8c3a0"/><ellipse cx="145" cy="115" rx="22" ry="13" fill="#fff"/><ellipse cx="215" cy="115" rx="22" ry="13" fill="#fff"/><circle cx="145" cy="115" r="8" fill="#3b2a1a"/><circle cx="215" cy="115" r="8" fill="#3b2a1a"/><path d="M150 175 Q180 195 210 175" stroke="#7a3b2a" stroke-width="4" fill="none"/>';
   if(o.patch)s+='<ellipse cx="'+(o.patch==='L'?215:145)+'" cy="115" rx="30" ry="22" fill="#d9c7a0" stroke="#9e8a62" stroke-width="2"/>';
   if(o.glasses)s+='<circle cx="145" cy="115" r="30" fill="none" stroke="#1b1b1b" stroke-width="4"/><circle cx="215" cy="115" r="30" fill="none" stroke="#1b1b1b" stroke-width="4"/><line x1="175" y1="115" x2="185" y2="115" stroke="#1b1b1b" stroke-width="4"/>';
   if(o.cat)s+='<circle cx="145" cy="115" r="6" fill="#f5f5f0"/><circle cx="215" cy="115" r="6" fill="#f5f5f0"/>';
  }
  if(o.label)s+='<text x="'+cx+'" y="'+(H-10)+'" fill="#e8edf3" font-size="14" text-anchor="middle">'+o.label+'</text>';
  return s+'</svg>'}
 function gcase(C,root,note){proc(root,{cases:C,fig:function(ci,si){var f=C[ci].f;return f[Math.min(si,f.length-1)]},note:note})}

 /* 1. Uveitis: SUN grading, work-up, treatment */
 M.uveitis=function(root){css();gcase([
  {t:'Acute anterior uveitis, first attack',h:'Man, 28; 2 days of a painful red right eye with photophobia; morning back stiffness for a year. Vision 6/9. Fine KPs; in a 1 × 1 mm beam you count about 20 cells; flare: iris details clear.',
   f:[gx({red:1,cells:2,kp:1,label:'Fine KPs; cells in the beam'}),gx({red:1,cells:2,kp:1,label:'SUN: 16–25 cells = 2+'}),gx({red:1,cells:2,kp:1,label:'Flare 2+: iris details still clear'}),gx({red:1,cells:2,label:'Non-granulomatous, unilateral'}),gx({cells:1,label:'Steroid + cycloplegic, taper, check IOP'})],
   steps:[{s:'Count in a 1 × 1 mm beam',q:'How do you grade anterior chamber cells (SUN)?',o:['Count cells in a 1 mm × 1 mm slit beam at high magnification and intensity','Count cells across the whole chamber','Estimate from the redness','Count keratic precipitates'],a:0,e:'SUN grades: 0 (&lt;1), 0.5+ (1–5), 1+ (6–15), 2+ (16–25), 3+ (26–50), 4+ (&gt;50).'},
    {s:'2+ cells',q:'About 20 cells. Grade?',o:['2+','1+','3+','4+'],a:0,e:'16–25 cells is 2+.'},
    {s:'Flare 2+',q:'Flare with the iris details still clear?',o:['2+ (moderate)','1+ (faint)','3+ (marked: iris details hazy)','4+ (intense, fibrin)'],a:0,e:'Flare: 1+ faint, 2+ moderate with iris details clear, 3+ marked with iris details hazy, 4+ intense with fibrin.'},
    {s:'Targeted work-up',q:'Typical first unilateral non-granulomatous attack with back pain. Investigations?',o:['HLA-B27 and refer for the back pain (spondyloarthritis); syphilis serology is reasonable in every uveitis; no broad screen','Full "uveitis screen" of every test','No history needed','MRI brain'],a:0,e:'Tailor tests to the pattern. A shotgun screen gives false positives.'},
    {s:'Treat and taper',q:'Treatment?',o:['Topical prednisolone acetate 1% frequently (for example hourly), a cycloplegic, then a slow taper over weeks; check IOP','Antibiotic drops','Oral steroid first','Observe only'],a:0,e:'Steroid drops can raise IOP: check at each visit. Tell him to return quickly with any recurrence.'}]},
  {t:'Granulomatous uveitis in India',h:'Woman, 40; both eyes blurred for a month; mutton-fat KPs, iris nodules, vitreous haze; she had a cough 6 months ago.',
   f:[gx({cells:2,kp:'big',label:'Mutton-fat KPs: granulomatous'}),gx({cells:2,kp:'big',label:'Think TB, sarcoid, syphilis'}),gx({cells:2,kp:'big',label:'Rule out infection before systemic steroid'}),gx({cells:1,kp:'big',label:'Treat the cause; steroid under cover'})],
   steps:[{s:'Granulomatous',q:'Mutton-fat KPs and iris nodules mean?',o:['Granulomatous uveitis','Non-granulomatous HLA-B27 uveitis','Normal ageing','Endophthalmitis'],a:0,e:'Granulomatous: TB, sarcoidosis, syphilis, VKH, sympathetic ophthalmia.'},
    {s:'TB, sarcoid, syphilis tests',q:'Work-up?',o:['IGRA or Mantoux and a chest X-ray (or CT) for TB and sarcoid; syphilis serology (treponemal); ACE and calcium; refer to a physician','HLA-B27 only','ANA only','No tests'],a:0,e:'In India, TB is the key cause to exclude.'},
    {s:'Infection before steroid',q:'Before starting oral steroid?',o:['Exclude TB and syphilis: systemic steroid without treatment can make them much worse','Start high-dose steroid now and test later','Give an intravitreal steroid implant first','Steroids are never used'],a:0,e:'If TB is likely, anti-tubercular treatment with the physician, with steroid cover as needed.'},
    {s:'Physician and follow-up',q:'Then?',o:['Treat the cause with the physician; topical and, if needed, systemic steroid; watch for macular oedema and IOP','Discharge','Only cycloplegic','Yearly review'],a:0,e:'Posterior segment involvement needs close review.'}]},
  {t:'Child with JIA',h:'Girl, 4; oligoarticular juvenile idiopathic arthritis, ANA positive. No eye symptoms.',
   f:[gx({label:'White, quiet eye'}),gx({cells:1,label:'Silent anterior uveitis'}),gx({cells:1,label:'Screen every 3 months'}),gx({cells:1,label:'Steroid-sparing when needed'})],
   steps:[{s:'Silent uveitis',q:'Why screen her?',o:['JIA uveitis is usually painless and white: it is found only by slit-lamp screening','She has pain','Only for glasses','It is not needed'],a:0,e:'Complications (band keratopathy, cataract, glaucoma, amblyopia) appear before symptoms.'},
    {s:'Every 3 months',q:'How often (high-risk group: oligoarticular, ANA positive, under 7)?',o:['About every 3 months','Yearly','Only if the eye goes red','Once only'],a:0,e:'Follow your national JIA screening schedule (risk by subtype, ANA, age at onset, duration).'},
    {s:'Steroid-sparing early',q:'Uveitis found; needs drops more than twice a day for months. Next?',o:['Start a steroid-sparing drug with paediatric rheumatology (methotrexate first; adalimumab if not controlled)','Continue drops every hour for years','Oral steroid for years','Stop treatment'],a:0,e:'Long-term steroid drops cause cataract and glaucoma in children.'}]},
  {t:'Intermediate uveitis with macular oedema',h:'Woman, 30; floaters and blur; snowballs inferiorly; OCT shows cystoid macular oedema. She once had numbness in one leg.',
   f:[gx({k:'fundus',label:'Snowballs and snowbanking'}),gx({k:'oct',irf:1,label:'Cystoid macular oedema'}),gx({k:'oct',irf:1,label:'Ask about neurology: MS'}),gx({k:'oct',label:'Local steroid; monitor IOP'})],
   steps:[{s:'Intermediate uveitis',q:'Snowballs and snowbanks: where is the inflammation?',o:['Intermediate uveitis (vitreous and pars plana)','Anterior uveitis','Panuveitis always','Scleritis'],a:0,e:'Grade vitreous haze (NEI 0 to 4) as well as cells.'},
    {s:'Treat the oedema',q:'CMO reduces vision. Treatment?',o:['Periocular or intravitreal steroid (or oral steroid if both eyes), with IOP monitoring','Topical steroid alone','Laser to the macula','Nothing'],a:0,e:'Topical drops barely reach the vitreous.'},
    {s:'MRI if neurological symptoms',q:'Previous leg numbness. What else?',o:['MRI brain and refer to neurology: intermediate uveitis is linked to multiple sclerosis','Ignore it','Avoid MRI','Start interferon yourself'],a:0,e:'Anti-TNF drugs should be avoided in demyelinating disease.'}]}],
  root,'Original schematic drawings; not to scale. SUN = Standardization of Uveitis Nomenclature.')};

 /* 2. Ocular oncology */
 M.oncology=function(root){css();gcase([
  {t:'Pigmented choroidal lesion: naevus or melanoma?',h:'Man, 58; mild blur. Pigmented lesion 7 mm across, 3.1 mm thick on ultrasound, with orange pigment and a little subretinal fluid.',
   f:[gx({k:'fundus',naevus:'big',label:'Pigmented choroidal lesion'}),gx({k:'fundus',naevus:'big',orange:1,srf:1,label:'Orange pigment and subretinal fluid'}),gx({k:'fundus',naevus:'big',orange:1,srf:1,label:'Ultrasound: low internal reflectivity, hollow'}),gx({k:'fundus',naevus:'big',orange:1,srf:1,label:'Refer urgently to ocular oncology'})],
   steps:[{s:'Score the risk features',q:'Which features raise the risk that a lesion is melanoma?',o:['Thickness over 2 mm, subretinal fluid, symptoms, orange pigment, ultrasound hollowness, diameter over 5 mm, growth, mushroom shape','Drusen on the surface','Halo around the lesion','Being flat and grey'],a:0,e:'Mnemonics: TFSOM-DIM (Shields) and MOLES (mushroom, orange, large, enlarging, subretinal fluid; Damato).'},
    {s:'Several features: probable melanoma',q:'This lesion has 4 or more of these features. Meaning?',o:['High risk: probable melanoma','A common naevus','Certainly benign','Only cosmetic'],a:0,e:'MOLES total: 0 common naevus, 1 low-risk naevus, 2 high-risk naevus, 3 or more probable melanoma.'},
    {s:'B-scan',q:'Best first investigation in your clinic?',o:['B-scan (and A-scan) ultrasound: thickness, shape, low internal reflectivity, acoustic hollowness; plus photographs and OCT','Biopsy at once','CT orbit only','No imaging'],a:0,e:'Measure and photograph so growth can be judged.'},
    {s:'Refer, do not biopsy',q:'Next?',o:['Urgent referral to an ocular oncology service; they decide on treatment (plaque brachytherapy, proton beam, or enucleation for large tumours) and systemic staging','Watch for a year','Laser it yourself','Fine-needle biopsy in the clinic'],a:0,e:'In COMS, medium tumours had similar survival with brachytherapy or enucleation.'}]},
  {t:'Flat naevus with drusen',h:'Woman, 62; routine check. Flat grey lesion 3 mm across, under 1 mm thick, with drusen on its surface, no fluid, no orange pigment.',
   f:[gx({k:'fundus',naevus:1,drusen:1,label:'Flat lesion with surface drusen'}),gx({k:'fundus',naevus:1,drusen:1,label:'No risk features'}),gx({k:'fundus',naevus:1,drusen:1,label:'Photograph and review'})],
   steps:[{s:'Low risk',q:'Surface drusen on a flat naevus suggest?',o:['A long-standing, usually benign naevus','Melanoma','Metastasis','Infection'],a:0,e:'Drusen suggest chronicity; still check for the risk features.'},
    {s:'Baseline images',q:'Plan?',o:['Fundus photographs (and OCT, ultrasound if measurable) as a baseline; review in about 6 months, then yearly if stable','Urgent enucleation','Discharge with no record','Laser'],a:0,e:'Growth is the most important sign of transformation.'},
    {s:'When to refer',q:'At review it has grown and developed fluid. Now?',o:['Refer to ocular oncology','Keep watching yearly','Laser the fluid','Tell her it is normal'],a:0,e:'New fluid or growth changes the risk category.'}]},
  {t:'White pupil in a toddler',h:'Boy, 18 months; mother noticed a white reflex in photographs of the left eye; the eye now turns out.',
   f:[gx({k:'fundus',leuko:1,label:'Leukocoria in the left eye'}),gx({k:'fundus',mass:1,label:'White mass with calcification'}),gx({k:'fundus',mass:1,label:'Ultrasound: calcification; MRI, not CT'}),gx({k:'fundus',mass:1,label:'Retinoblastoma centre; genetics'})],
   steps:[{s:'Urgent',q:'How urgent?',o:['Same week: retinoblastoma until proven otherwise','Routine referral in 3 months','Glasses first','Wait for the squint to settle'],a:0,e:'Leukocoria and a new squint in a young child are the two classic presentations.'},
    {s:'Dilated exam, ultrasound',q:'Key test in your clinic?',o:['Dilated fundus examination and B-scan ultrasound looking for calcification','Vitreous biopsy','CT scan','Electrodiagnostic tests'],a:0,e:'Calcification on ultrasound strongly supports retinoblastoma (Coats disease usually has none).'},
    {s:'MRI, never needle biopsy',q:'Imaging and things to avoid?',o:['MRI of orbits and brain (not CT, to avoid radiation in possible germline disease); never needle the eye','CT is preferred','Vitrectomy for diagnosis','Fine-needle aspiration'],a:0,e:'Needling risks spreading tumour outside the eye.'},
    {s:'Specialist centre and genetics',q:'Treatment and family?',o:['Retinoblastoma centre: grouped (ICRB A to E) to choose focal therapy, chemotherapy or enucleation; RB1 genetic testing; screen siblings','Treat with laser in your clinic','No family implications','Wait and watch'],a:0,e:'Group E eyes usually need enucleation.'}]}],
  root,'Original schematic drawings; not to scale. Refer suspected malignancy to an ocular oncology service.')};

 /* 3. Chemical injury */
 M.chemical=function(root){css();gcase([
  {t:'Lime (chuna) splash',h:'Mason, 35; wet lime splashed in the right eye 20 minutes ago. Severe pain, cannot open the eye.',
   f:[gx({red:1,haze:1,label:'Alkali: treat before you examine'}),gx({red:1,haze:1,label:'Irrigate: litres, not drops'}),gx({red:1,haze:1,label:'Evert lids, sweep fornices'}),gx({red:1,haze:1,label:'pH 7.0–7.5 after 5 minutes'}),gx({red:1,haze:1,ischaemia:1,epi:70,label:'Grade: haze and limbal ischaemia'})],
   steps:[{s:'Irrigate first',q:'First thing?',o:['Topical anaesthetic and irrigate at once, before acuity or slit lamp','Check visual acuity first','Measure IOP','Take photographs'],a:0,e:'Every minute of alkali contact matters.'},
    {s:'Litres of fluid',q:'How much?',o:['Normal saline or Ringer lactate, at least 1–2 litres through a giving set with a speculum, until the pH is normal','A few drops of saline','One bottle of artificial tears','Water is dangerous'],a:0,e:'Any clean water is better than delay.'},
    {s:'Evert and sweep',q:'Lime is particulate. Also?',o:['Evert (double-evert) the upper lid and sweep the fornices with a moist swab to remove lime particles','Patch the eye','Avoid touching the lids','Use EDTA only'],a:0,e:'Retained particles keep releasing alkali.'},
    {s:'Check pH',q:'When to stop irrigating?',o:['When the pH is 7.0–7.5 measured about 5 minutes after stopping; recheck later','After 5 minutes regardless','When the pain stops','Never stop'],a:0,e:'pH often rises again from tissue reservoirs.'},
    {s:'Grade',q:'Now examine: stromal haze with iris details hazy, and about 40% of the limbus white. Roper-Hall grade?',o:['Grade III (total epithelial loss, iris details obscured, 1/3–1/2 limbal ischaemia): guarded prognosis','Grade I','Grade IV','Grade II'],a:0,e:'Roper-Hall: I no ischaemia; II haze with iris visible, under 1/3 ischaemia; III 1/3–1/2; IV opaque cornea, over 1/2. Dua grades by clock hours of limbal involvement and conjunctival percentage.'}]},
  {t:'The first two weeks',h:'Same patient, day 1: large epithelial defect, limbal ischaemia, IOP 30 mmHg.',
   f:[gx({red:1,haze:1,ischaemia:1,epi:70,label:'Large defect, limbal ischaemia'}),gx({red:1,haze:1,ischaemia:1,epi:70,label:'Steroid early, then taper'}),gx({red:1,haze:1,ischaemia:1,epi:70,amt:1,label:'Amniotic membrane'}),gx({red:1,haze:1,amt:1,label:'Glass rod for symblepharon'})],
   steps:[{s:'Medical package',q:'Medical treatment?',o:['Intensive topical steroid for the first 7–10 days, preservative-free antibiotic, cycloplegic, ascorbate (topical and oral) and citrate, oral doxycycline, lubricants, and IOP control','Antibiotic only','Topical anaesthetic to take home','Oral steroid alone'],a:0,e:'Steroid controls inflammation; ascorbate and citrate support collagen repair and reduce neutrophil activity; doxycycline inhibits collagenases.'},
    {s:'Taper steroid by day 10–14',q:'Why taper the steroid after about 10 days if the epithelium has not healed?',o:['The risk of corneal melting rises; switch to a weaker steroid or progestogen per protocol','Steroids stop working','To save money','It is not needed'],a:0,e:'Watch for thinning daily.'},
    {s:'Amniotic membrane early',q:'Moderate to severe injury (Dua grade III to IV). Surgery?',o:['Amniotic membrane transplantation in the first week, covering the cornea and limbus (and fornices if needed)','Penetrating keratoplasty now','No surgery ever','Conjunctival flap at once'],a:0,e:'It reduces inflammation and helps epithelial healing; it does not replace limbal stem cells.'},
    {s:'Prevent symblepharon',q:'And daily?',o:['Sweep the fornices (glass rod) or use a symblepharon ring; lubricate','Patch the eye for a month','Nothing','Steroid injection'],a:0,e:'Late limbal stem cell deficiency may need limbal transplantation (SLET, CLAU) once the eye is quiet.'}]}],
  root,'Original schematic drawings; not to scale. Doses and timings: follow your unit protocol.')};

 /* 4. Keratitis treatment */
 M.keratitis=function(root){css();gcase([
  {t:'Contact lens wearer, central ulcer',h:'Student, 21; soft lenses worn overnight; 2 days of pain. Central 4 mm infiltrate with an epithelial defect, a 1 mm hypopyon.',
   f:[gx({red:1,ulcer:1,hypopyon:1,label:'Central infiltrate, hypopyon'}),gx({red:1,ulcer:1,hypopyon:1,label:'Scrape before drops'}),gx({red:1,ulcer:1,hypopyon:1,label:'Fortified drops hourly'}),gx({red:1,ulcer:1,label:'Steroid? Only later, with care'})],
   steps:[{s:'Scrape and culture',q:'First?',o:['Corneal scraping: Gram stain, KOH, culture (and the lens and case)','Start steroid drops','Patch the eye','Wait 2 days'],a:0,e:'Practise scraping in the corneal scraping simulator.'},
    {s:'Broad cover',q:'Large central ulcer with hypopyon. Empirical treatment?',o:['Fortified cefazolin 5% and tobramycin 1.3% (or a fluoroquinolone alone for small peripheral ulcers), hourly day and night at first','Chloramphenicol four times a day','Antifungal only','Steroid alone'],a:0,e:'Pseudomonas is the usual organism in lens wearers. See the fortified drops guide.'},
    {s:'Review daily',q:'How do you judge response?',o:['Daily review: size of infiltrate and defect, hypopyon, pain; adjust to the culture result','Weekly review','Only the acuity','Only the pain'],a:0,e:'Stromal thinning or a growing infiltrate means change treatment or refer.'},
    {s:'Steroid only with care',q:'Can steroid drops be added?',o:['Only once the organism is known to be bacterial and improving on antibiotics, after about 48 hours, and never in fungal or Acanthamoeba keratitis','Yes, from day 1 for all ulcers','Never in any keratitis','Only orally'],a:0,e:'SCUT found no overall benefit; possible benefit in some severe bacterial ulcers.'}]},
  {t:'Farmer with a plant injury',h:'Farmer, 50; injured by a paddy leaf a week ago; used drops from a chemist. Grey infiltrate with feathery edges and satellite lesions.',
   f:[gx({red:1,ulcer:'fungal',hypopyon:1,label:'Feathery margins, satellites'}),gx({red:1,ulcer:'fungal',hypopyon:1,label:'KOH: fungal hyphae'}),gx({red:1,ulcer:'fungal',label:'Natamycin 5% hourly'}),gx({red:1,ulcer:'fungal',label:'No steroid; consider TPK if worsening'})],
   steps:[{s:'Fungal',q:'Most likely?',o:['Filamentous fungal keratitis (Fusarium, Aspergillus)','Herpes simplex','Pseudomonas','Allergy'],a:0,e:'Vegetative trauma in a warm, humid climate is the classic history.'},
    {s:'Natamycin first',q:'First-line drug for filamentous fungi?',o:['Natamycin 5% hourly (MUTT I: better than voriconazole, especially for Fusarium)','Voriconazole drops alone','Fluconazole drops','Steroid'],a:0,e:'Adding oral voriconazole gave no overall benefit in MUTT II.'},
    {s:'Stop steroids',q:'He was using steroid drops from the chemist. Now?',o:['Stop all steroids','Continue them','Double them','Switch to oral steroid'],a:0,e:'Steroids make fungal keratitis much worse.'},
    {s:'Escalate',q:'After a week, the infiltrate is spreading to the limbus with thinning. Next?',o:['Therapeutic keratoplasty (TPK) before perforation or scleral spread; continue antifungals','Continue drops unchanged','Add steroid','Discharge'],a:0,e:'Some centres also use intrastromal or intracameral antifungal injections.'}]},
  {t:'Small perforation',h:'Healing bacterial ulcer; now a 1.5 mm central perforation with a shallow chamber, iris not prolapsed.',
   f:[gx({red:1,perf:1,flat:1,label:'Small perforation, shallow AC'}),gx({red:1,perf:1,glue:1,label:'Dry the area; cyanoacrylate glue'}),gx({red:1,glue:1,label:'Bandage lens; AC reforms'})],
   steps:[{s:'Glue',q:'Under about 2–3 mm, first option?',o:['Cyanoacrylate tissue glue on a dried, de-epithelialised area, then a bandage contact lens','Penetrating keratoplasty today in all cases','Pressure patch for a week','Suture it with 6-0 silk'],a:0,e:'Larger perforations need a patch graft or therapeutic keratoplasty.'},
    {s:'Support',q:'Also?',o:['Aqueous suppressant, continue appropriate antimicrobials, shield, daily review of the chamber depth','Topical steroid hourly','Massage','Stop all drops'],a:0,e:'Check Seidel test until the leak has stopped.'}]},
  {t:'Pain out of proportion',h:'Lens wearer who rinses lenses in tap water; severe pain for 3 weeks; patchy epithelium and radial perineural infiltrates; not improving on antibiotics.',
   f:[gx({red:1,ring:1,label:'Radial keratoneuritis, ring infiltrate'}),gx({red:1,ring:1,label:'Acanthamoeba: confocal or culture'}),gx({red:1,ring:1,label:'Biguanide ± diamidine'})],
   steps:[{s:'Acanthamoeba',q:'Most likely?',o:['Acanthamoeba keratitis','Bacterial keratitis','Dry eye','Herpes zoster'],a:0,e:'Tap water exposure and pain out of proportion are the clues.'},
    {s:'Biguanide',q:'Treatment?',o:['A biguanide (PHMB or chlorhexidine 0.02%, or polihexanide 0.08% where licensed), often with a diamidine, for months','Natamycin','Chloramphenicol alone','Steroid first'],a:0,e:'Treatment is long; see the Acanthamoeba keratitis page.'}]}],
  root,'Original schematic drawings; not to scale. Drug strengths are common practice: follow your unit protocol.')};

 /* 5. Anti-VEGF clinic */
 M.antivegf=function(root){css();gcase([
  {t:'New wet AMD',h:'Man, 72; 2 weeks of distortion. OCT: subretinal fluid and a pigment epithelial detachment; OCTA shows a neovascular membrane. Vision 6/18.',
   f:[gx({k:'oct',srf:1,pedd:1,label:'Subretinal fluid over a PED'}),gx({k:'oct',srf:1,pedd:1,label:'Start promptly'}),gx({k:'oct',srf:1,pedd:1,label:'Loading doses'}),gx({k:'oct',label:'Dry: start treat-and-extend'})],
   steps:[{s:'Active nAMD',q:'Diagnosis?',o:['Active neovascular AMD','Dry AMD','Central serous chorioretinopathy','Normal ageing'],a:0,e:'Fresh symptoms with fluid and a neovascular membrane: treat within about 2 weeks.'},
    {s:'Before the first injection',q:'Check?',o:['Consent, the other eye, lids and blepharitis, IOP, and a baseline OCT and acuity','Nothing','Only blood pressure','Fluorescein in every case'],a:0,e:'Practise the technique in the intravitreal injection simulator.'},
    {s:'Load',q:'Start with?',o:['Monthly loading doses (3 for aflibercept 2 mg or ranibizumab; up to 4 for faricimab) then a treat-and-extend schedule','One injection then wait for symptoms','Photodynamic therapy alone','Laser'],a:0,e:'Use the anti-VEGF injection planner for a printable schedule.'},
    {s:'Dry after loading',q:'OCT dry after loading. Next interval?',o:['Extend: usually by 2 weeks (for example 8 to 10 weeks)','Stop treatment','Continue monthly forever','Jump to 6 months'],a:0,e:'Treat-and-extend: inject at every visit, change only the interval.'}]},
  {t:'At a treat-and-extend visit',h:'Same patient on a 12-week interval: new intraretinal cysts and acuity down 1 line.',
   f:[gx({k:'oct',irf:1,label:'New intraretinal fluid'}),gx({k:'oct',irf:1,label:'Inject and shorten'}),gx({k:'oct',srf:1,label:'Persistent fluid on monthly treatment'}),gx({k:'oct',heme:1,label:'Large submacular haemorrhage'})],
   steps:[{s:'Activity',q:'New intraretinal fluid means?',o:['Disease activity: inject and shorten the interval (usually by 2 weeks, or back to the last dry interval)','Normal: extend','Stop treatment','Switch to laser'],a:0,e:'Intraretinal fluid is the strongest predictor of vision loss.'},
    {s:'Shorten',q:'New interval?',o:['10 weeks (or the last interval at which he was dry)','16 weeks','4 weeks for ever','No change'],a:0,e:'Small, stable subretinal fluid is tolerated by some protocols (FLUID study); intraretinal fluid is not.'},
    {s:'Consider a switch',q:'Another patient: persistent fluid despite 4-weekly injections for 6 months. Options?',o:['Re-check the diagnosis (polypoidal vasculopathy, CSC), then consider switching agent (for example to aflibercept 8 mg or faricimab) or adding PDT for polyps','Stop treatment','Inject twice a week','Laser the fovea'],a:0,e:'ICGA helps find polyps, common in Indian patients.'},
    {s:'Submacular haemorrhage',q:'Sudden large submacular haemorrhage. Action?',o:['Urgent referral: consider pneumatic displacement (gas, with or without tPA) within days, and continue anti-VEGF','Wait 3 months','Laser','Stop anti-VEGF'],a:0,e:'Displacement works better within about a week of the bleed.'}]}],
  root,'Original OCT-style schematics; not to scale. Agents, intervals and maxima follow your protocol and the product labels.')};

 /* 6. After trabeculectomy and MIGS */
 M.trabpostop=function(root){css();gcase([
  {t:'Day 1: pressure high',h:'Day 1 after trabeculectomy with MMC: IOP 28 mmHg, deep chamber, flat bleb, no leak.',
   f:[gx({bleb:'flat',label:'Flat bleb, deep chamber'}),gx({bleb:'flat',label:'Gentle massage first'}),gx({bleb:1,label:'Laser suture lysis or releasable suture'})],
   steps:[{s:'Tight flap',q:'Likely cause?',o:['The scleral flap is too tight (or the ostium is blocked)','Aqueous misdirection','Choroidal effusion','Normal'],a:0,e:'Check the ostium with gonioscopy: blood, iris or fibrin can block it.'},
    {s:'Titrate',q:'How to lower the IOP?',o:['Ocular massage, then laser suture lysis or removal of a releasable suture, ideally in the first 2 weeks','Start oral acetazolamide for months','Redo surgery today','Nothing'],a:0,e:'With MMC, flap sutures can be released later than without it.'}]},
  {t:'Day 3: soft eye, shallow chamber',h:'Day 3: IOP 4 mmHg, peripheral iris touching the cornea, a fluorescein stream from the bleb.',
   f:[gx({bleb:1,seidel:1,flat:1,label:'Seidel positive bleb leak'}),gx({bleb:1,seidel:1,flat:1,label:'Grade the chamber'}),gx({bleb:1,label:'BCL, suppress, cycloplegic'}),gx({flat:1,label:'Lens–cornea touch: reform'})],
   steps:[{s:'Seidel',q:'The stream of dilute fluorescein means?',o:['Positive Seidel test: a bleb leak','Normal bleb','Infection','Dry eye'],a:0,e:'Over-filtration without a leak and choroidal effusion are the other causes of low IOP.'},
    {s:'Grade AC',q:'Peripheral iris–cornea touch only. Grade?',o:['Grade I shallow chamber','Grade II (iris–cornea touch up to the pupil)','Grade III (lens or IOL–cornea touch)','Normal'],a:0,e:'Grade III is an emergency: reform the chamber the same day.'},
    {s:'Conservative',q:'Grade I with a small leak. Management?',o:['Bandage contact lens, reduce steroid frequency, aqueous suppressant, cycloplegic (atropine); daily review','Immediate surgical revision','Increase steroid hourly','Massage the eye'],a:0,e:'Persistent leaks need a suture or conjunctival advancement.'},
    {s:'Kissing choroidals',q:'If large "kissing" choroidal effusions develop with a flat chamber?',o:['Drain the choroidals and reform the chamber','Leave them for months','Laser them','Massage'],a:0,e:'A painful, dark choroidal elevation with a hard eye suggests suprachoroidal haemorrhage instead.'}]},
  {t:'Shallow chamber, high pressure',h:'Day 2: IOP 38 mmHg, uniformly shallow chamber, patent iridectomy, no leak, no choroidal detachment on ultrasound.',
   f:[gx({flat:1,label:'Shallow AC with high IOP'}),gx({flat:1,label:'Think aqueous misdirection'}),gx({label:'Cycloplegia, suppressants, YAG or vitrectomy'})],
   steps:[{s:'Misdirection',q:'Likely diagnosis?',o:['Aqueous misdirection (malignant glaucoma)','Bleb leak','Over-filtration','Normal'],a:0,e:'Exclude pupil block (patent PI) and suprachoroidal haemorrhage (ultrasound).'},
    {s:'Treat',q:'Treatment?',o:['Atropine, aqueous suppressants and hyperosmotics; YAG hyaloidotomy in pseudophakes; vitrectomy with hyaloido-zonulectomy if it fails','Pilocarpine','More massage','Observe for a month'],a:0,e:'Pilocarpine makes misdirection worse.'}]},
  {t:'Week 3: encapsulated bleb',h:'Week 3: IOP 26 mmHg, a high dome-shaped bleb with thick walls and vessels.',
   f:[gx({bleb:'cyst',label:'Encapsulated bleb (Tenon cyst)'}),gx({bleb:'cyst',label:'Needling with antimetabolite'}),gx({bleb:1,label:'Diffuse bleb, lower IOP'})],
   steps:[{s:'Encapsulated',q:'This is?',o:['An encapsulated bleb (Tenon cyst)','A healthy diffuse bleb','Blebitis','Bleb leak'],a:0,e:'Usually appears 2–8 weeks after surgery.'},
    {s:'Needling',q:'Management?',o:['Aqueous suppressants and massage; needling with 5-FU or MMC if IOP stays high','Excise the bleb','Do nothing','Laser'],a:0,e:'Practise the 5-FU dose in the dilution drill.'}]},
  {t:'Late red eye with a bleb',h:'Two years after trabeculectomy: red eye, discharge, milky white bleb.',
   f:[gx({red:1,bleb:'infect',label:'Milky bleb: blebitis'}),gx({red:1,bleb:'infect',cells:2,hypopyon:1,label:'Cells or vitritis: endophthalmitis'})],
   steps:[{s:'Blebitis',q:'Bleb infection without vitreous involvement. Treatment?',o:['Intensive topical (fortified or fluoroquinolone) antibiotics with close review','Steroid alone','Massage','Routine follow-up in a month'],a:0,e:'Teach every bleb patient to come the same day with a red sticky eye.'},
    {s:'Endophthalmitis',q:'Hypopyon and vitreous cells?',o:['Bleb-related endophthalmitis: urgent tap and intravitreal antibiotics','Topical only','Observe','Needling'],a:0,e:'Practise this in the endophthalmitis tap and inject simulator.'}]},
  {t:'Which MIGS?',h:'Woman, 66; visually significant cataract; mild to moderate primary open-angle glaucoma controlled on 2 drops; open angle.',
   f:[gx({label:'Open angle, cataract, 2 drops'}),gx({label:'Phaco plus angle MIGS'}),gx({label:'Not for angle closure or NVG'})],
   steps:[{s:'Combined',q:'Reasonable choice?',o:['Phaco combined with an angle-based MIGS (trabecular bypass stent, Schlemm canal scaffold, or goniotomy such as KDB)','Trabeculectomy with MMC as the first choice','Cyclodiode','Tube'],a:0,e:'MIGS suits mild to moderate open-angle glaucoma; it lowers drop burden more than pressure.'},
    {s:'Limits',q:'Where is angle MIGS not suitable?',o:['Angle closure, neovascular glaucoma, very high target pressure needs (advanced disease): choose trabeculectomy or a tube','Mild POAG','With cataract','In pseudophakes'],a:0,e:'GATT (360° trabeculotomy) is an option for open-angle glaucoma including juvenile cases.'}]}],
  root,'Original schematic drawings; bleb at the top; not to scale.')};

 /* 7. Amblyopia and paediatric cataract */
 M.paeds2=function(root){css();gcase([
  {t:'Anisometropic amblyopia, age 5',h:'Girl, 5; failed school screening. Right +4.50 D, left +0.75 D; right 6/24, left 6/6; straight eyes.',
   f:[gx({k:'child',label:'Anisometropia, straight eyes'}),gx({k:'child',glasses:1,label:'Glasses first'}),gx({k:'child',glasses:1,label:'Re-check after about 16 weeks'}),gx({k:'child',glasses:1,patch:'L',label:'Patch the better eye'}),gx({k:'child',glasses:1,label:'Wean and watch'})],
   steps:[{s:'Cycloplegic refraction',q:'First?',o:['Cycloplegic refraction and a dilated fundus check','Patching at once','Atropine at once','Surgery'],a:0,e:'Exclude a structural cause before calling it amblyopia.'},
    {s:'Glasses alone first',q:'Initial treatment?',o:['Full-time glasses (optical treatment) alone, reviewing acuity every 6–8 weeks','Patching full time from day 1','No glasses','Contact lens surgery'],a:0,e:'PEDIG: glasses alone improve many children by several lines over about 16 weeks.'},
    {s:'Patch when it plateaus',q:'Plateau at 6/12 in the right eye. Next?',o:['Patch the better (left) eye about 2 hours a day (moderate amblyopia), or atropine 1% to the better eye at weekends','Patch the amblyopic eye','Stop treatment','6 hours of patching is always needed'],a:0,e:'PEDIG: 2 hours for moderate (6/12–6/24), about 6 hours for severe (6/30–6/120).'},
    {s:'Check compliance and the good eye',q:'At each visit?',o:['Ask about patch hours, check both eyes for reverse amblyopia, and re-check the refraction yearly','Only the bad eye','Nothing','Change glasses every visit'],a:0,e:'Use the patient page on patching to give parents a schedule.'},
    {s:'Wean',q:'Vision equal for 3 visits. Then?',o:['Reduce gradually and keep watching for recurrence','Stop suddenly and discharge','Double the patching','Remove the glasses'],a:0,e:'Recurrence is common in the first year after stopping.'}]},
  {t:'Older child',h:'Boy, 11; never treated; left 6/36 strabismic amblyopia; good glasses for a year.',
   f:[gx({k:'child',glasses:1,label:'Older child, never treated'}),gx({k:'child',glasses:1,patch:'R',label:'Still worth a trial'})],
   steps:[{s:'Treat',q:'Is treatment worthwhile?',o:['Yes: children 7–12 (and some teenagers) can improve, especially if never treated before','No: too old after 7','Only surgery','Only at night'],a:0,e:'PEDIG showed benefit in 7–12-year-olds; less after 13 unless never treated.'},
    {s:'Patch or atropine plus near work',q:'How?',o:['Patching 2–6 hours a day with near activities, or atropine, with honest counselling about the expected gain','Laser','No glasses','Full-time patching for 3 years'],a:0,e:'Binocular (dichoptic) treatments are an option where available.'}]},
  {t:'Bilateral dense congenital cataract',h:'Baby, 5 weeks; poor fixation; dense central cataracts in both eyes; no red reflex.',
   f:[gx({k:'child',cat:1,label:'No red reflex, both eyes'}),gx({k:'child',cat:1,label:'Operate early'}),gx({k:'child',cat:1,label:'Rhexis, aspirate, PPC + vitrectomy'}),gx({k:'child',glasses:1,label:'Aphakic correction, amblyopia care'})],
   steps:[{s:'Urgent',q:'Timing?',o:['Soon: bilateral dense cataracts before about 8–10 weeks of age, second eye within 1–2 weeks','At 2 years','When the child can cooperate','Never'],a:0,e:'Unilateral dense cataracts should be operated by about 4–6 weeks.'},
    {s:'Work-up',q:'Before surgery?',o:['Paediatric assessment (TORCH, metabolic such as galactosaemia, genetic syndromes), B-scan, biometry under anaesthesia','No tests','Only refraction','MRI brain in every case'],a:0,e:'Examine the parents too: many cases are inherited.'},
    {s:'Technique',q:'Surgery in an infant?',o:['Small incisions, anterior capsulorhexis (or vitrectorhexis), lens aspiration, primary posterior capsulotomy and anterior vitrectomy','Phaco with a large nucleus chop','ECCE with sutures and no vitrectomy','Leave the posterior capsule intact always'],a:0,e:'The posterior capsule opacifies quickly in young children.'},
    {s:'IOL or aphakia',q:'IOL in a 5-week-old?',o:['Usually left aphakic with contact lenses or glasses (Infant Aphakia Treatment Study: more problems with IOLs under 7 months); IOLs in older children aim for hyperopia to allow for the myopic shift','Always a full-power IOL for emmetropia','A multifocal IOL','No correction'],a:0,e:'See paediatric IOL power calculation for target refractions by age.'},
    {s:'Lifelong follow-up',q:'Afterwards?',o:['Optical correction at once, amblyopia treatment, and lifelong IOP checks (aphakic glaucoma)','Discharge after a month','Only yearly refraction','No follow-up'],a:0,e:'Glaucoma can develop years later.'}]}],
  root,'Original schematic drawings; not to scale. Treatment hours follow PEDIG studies.')};

 /* 8. Eyelid tumours and orbital fractures */
 M.oculoplasty2=function(root){css();gcase([
  {t:'Lower lid basal cell carcinoma',h:'Man, 68; pearly, rolled-edge lesion with telangiectasia, central lower lid, 8 mm.',
   f:[gx({k:'lid',bcc:1,label:'Nodular BCC, central lower lid'}),gx({k:'lid',bcc:1,label:'Clear margins'}),gx({k:'lid',defect:30,label:'Measure the defect'}),gx({k:'lid',defect:30,label:'Choose the closure'})],
   steps:[{s:'Biopsy or excise',q:'Plan?',o:['Excise with clear margins (about 3–4 mm for a well-defined nodular BCC) with frozen-section or Mohs control; Mohs for infiltrative or medial canthal tumours','Cryotherapy without biopsy','Observe','Radiotherapy first for all'],a:0,e:'Medial canthal and morphoeic BCCs spread silently.'},
    {s:'Defect size',q:'The full-thickness defect is 30% of the lid. Closure?',o:['Direct closure, with lateral canthotomy and cantholysis if tight','Hughes flap','Leave it open','Skin graft only'],a:0,e:'Direct closure suits defects up to about 25–30% (more in older lax lids).'},
    {s:'Bigger defects',q:'If the defect were 40–50%?',o:['Tenzel semicircular rotation flap','Direct closure under tension','Cutler-Beard flap','No repair'],a:0,e:'Over about 50%: lower lid Hughes tarsoconjunctival flap (two stages) or a free tarsal graft with a skin flap; upper lid: Cutler-Beard or a lid-sharing flap.'},
    {s:'Layers',q:'A full-thickness reconstruction needs?',o:['A posterior lamella (tarsus or substitute plus conjunctiva) and an anterior lamella (skin and muscle), with at least one layer carrying a blood supply','Only skin','Only conjunctiva','Two free grafts together'],a:0,e:'Two free grafts on top of each other will not survive.'}]},
  {t:'The chalazion that keeps coming back',h:'Woman, 70; third "chalazion" in the same lower lid spot in a year; loss of lashes; yellowish thickening.',
   f:[gx({k:'lid',bcc:'big',label:'Recurrent lesion, lash loss'}),gx({k:'lid',bcc:'big',label:'Full-thickness biopsy'}),gx({k:'lid',defect:50,label:'Wide excision; map biopsies'})],
   steps:[{s:'Suspect sebaceous carcinoma',q:'Concern?',o:['Sebaceous gland carcinoma masquerading as chalazion or blepharitis','Simple chalazion','Stye','Allergy'],a:0,e:'Send every recurrent chalazion in an older patient for histology.'},
    {s:'Biopsy',q:'Next?',o:['Full-thickness biopsy (and map conjunctival biopsies for pagetoid spread); check lymph nodes','Incision and curettage again','Steroid injection','Warm compresses'],a:0,e:'Treatment is wide excision with margin control; specialist oculoplastic care.'}]},
  {t:'Child hit by a ball',h:'Boy, 12; struck by a cricket ball; vomiting, painful restricted upgaze, little bruising ("white-eyed").',
   f:[gx({k:'ct',label:'Coronal CT orbits'}),gx({k:'ct',frac:1,trap:1,label:'Trapdoor fracture, trapped muscle'}),gx({k:'ct',label:'Urgent release'})],
   steps:[{s:'Trapdoor',q:'Concern?',o:['A trapdoor orbital floor fracture with an entrapped inferior rectus: oculocardiac reflex','Simple bruise','Concussion only','Gastroenteritis'],a:0,e:'Children have elastic bones that snap back and trap tissue.'},
    {s:'CT, then urgent repair',q:'Management?',o:['CT orbits (coronal), then urgent release within 24–48 hours','Observe 2 weeks','Oral steroid only','Repair after 3 months'],a:0,e:'Delay risks muscle ischaemia and permanent diplopia.'}]},
  {t:'Adult blow-out fracture',h:'Man, 35; punched 4 days ago; mild diplopia in upgaze that is improving; CT: floor fracture involving about 30% of the floor; no enophthalmos.',
   f:[gx({k:'ct',frac:1,label:'Floor fracture, no entrapment'}),gx({k:'ct',frac:1,label:'Observe; no nose blowing'}),gx({k:'ct',frac:1,label:'Repair if criteria met'})],
   steps:[{s:'Observe',q:'Plan now?',o:['Observe: no nose blowing, consider oral steroid for swelling and antibiotics per protocol; review in 1–2 weeks','Repair today','No follow-up','Patch the eye'],a:0,e:'Many adults recover as swelling settles.'},
    {s:'Repair criteria',q:'Which would make you repair (usually within about 2 weeks)?',o:['Persistent diplopia in primary or reading gaze, enophthalmos over about 2 mm, or a fracture over about half of the floor','Any fracture','Bruising','Mild numbness alone'],a:0,e:'Check the globe and retina first: blunt injuries cause hyphaema, angle recession and retinal tears.'}]}],
  root,'Original schematic drawings; not to scale.')};

 /* 9. Atypical keratitis: diagnosis by clue, stain, culture, confocal and PCR (2026-12-11). kx() draws the cornea close-up and the smear or confocal field. */
 function kx(o){o=o||{};var W=360,H=280,cx=180,cy=128,s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(o.label||'Schematic drawing')+'"><rect width="'+W+'" height="'+H+'" fill="#0c0f14"/>',i;
  function P(a,r){return [(cx+r*Math.cos(a)).toFixed(1),(cy+r*Math.sin(a)).toFixed(1)]}
  if(!o.k||o.k==='cornea'){
   s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="170" ry="114" fill="'+(o.quiet?'#f3e6e0':'#e9b3ab')+'"/><circle cx="'+cx+'" cy="'+cy+'" r="104" fill="#6b8fb3"/><circle cx="'+cx+'" cy="'+cy+'" r="30" fill="#111"/>';
   if(o.graft){s+='<circle cx="'+cx+'" cy="'+cy+'" r="64" fill="none" stroke="#dfe6ec" stroke-width="1.5"/>';for(i=0;i<16;i++){var a=i*Math.PI/8,p1=P(a,58),p2=P(a,70);s+='<line x1="'+p1[0]+'" y1="'+p1[1]+'" x2="'+p2[0]+'" y2="'+p2[1]+'" stroke="#111" stroke-width="1.5"/>'}}
   if(o.flap)s+='<circle cx="'+cx+'" cy="'+cy+'" r="82" fill="none" stroke="#dfe6ec" stroke-width="1.5" stroke-dasharray="5 4"/>';
   if(o.feathery){s+='<ellipse cx="'+(cx+8)+'" cy="'+(cy-6)+'" rx="30" ry="24" fill="#d9d4c7"/>';for(i=0;i<12;i++){var a2=i*0.52,q1=P(a2,30),q2=P(a2+.1,46);s+='<path d="M'+(cx+8+30*Math.cos(a2)).toFixed(1)+' '+(cy-6+24*Math.sin(a2)).toFixed(1)+' L'+(+q2[0]+8)+' '+(+q2[1]-6)+'" stroke="#d9d4c7" stroke-width="1.6"/>'}s+='<circle cx="'+(cx+66)+'" cy="'+(cy-30)+'" r="5" fill="#d9d4c7"/><circle cx="'+(cx-50)+'" cy="'+(cy+34)+'" r="4" fill="#d9d4c7"/>'}
   if(o.reticular){s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="44" ry="38" fill="#e6e1d3"/>';for(i=0;i<22;i++){var a3=i*0.2856,r1=44,r2=70+(i%3)*14,e1=P(a3,r1),e2=P(a3+.06,r2);s+='<path d="M'+e1[0]+' '+e1[1]+' Q'+P(a3+.2,(r1+r2)/2).join(' ')+' '+e2[0]+' '+e2[1]+'" stroke="#e6e1d3" stroke-width="1.3" fill="none"/>'}s+='<path d="M'+cx+' '+(cy-104)+' a104 104 0 0 1 90 52" stroke="#e6e1d3" stroke-width="6" fill="none" opacity=".8"/>'}
   if(o.wreath)for(i=0;i<14;i++){var w=P(i*0.449,40+(i%2)*6);s+='<circle cx="'+w[0]+'" cy="'+w[1]+'" r="4" fill="#f1ece0"/>'}
   if(o.cracked){s+='<circle cx="'+(cx+20)+'" cy="'+(cy-10)+'" r="9" fill="#f1ece0"/><circle cx="'+(cx-26)+'" cy="'+(cy+22)+'" r="7" fill="#f1ece0"/><circle cx="'+(cx-8)+'" cy="'+(cy-34)+'" r="6" fill="#f1ece0"/>';[[20,-10],[-26,22],[-8,-34]].forEach(function(c){for(var j=0;j<5;j++){var aa=j*1.26;s+='<line x1="'+(cx+c[0])+'" y1="'+(cy+c[1])+'" x2="'+(cx+c[0]+18*Math.cos(aa)).toFixed(1)+'" y2="'+(cy+c[1]+18*Math.sin(aa)).toFixed(1)+'" stroke="#f1ece0" stroke-width="1"/>'}})}
   if(o.punctate)for(i=0;i<26;i++){var pp=P(i*2.4,12+(i*31)%88);s+='<circle cx="'+pp[0]+'" cy="'+pp[1]+'" r="3.4" fill="#f4f1e6" stroke="#c9c2ae"/>'}
   if(o.crystal){var br=[[0,0,-30,-26],[-30,-26,-52,-18],[-30,-26,-34,-50],[0,0,24,-30],[24,-30,46,-36],[24,-30,20,-52],[0,0,10,30],[10,30,32,40],[10,30,-6,48]];br.forEach(function(b){s+='<line x1="'+(cx+b[0])+'" y1="'+(cy+b[1])+'" x2="'+(cx+b[2])+'" y2="'+(cy+b[3])+'" stroke="#fdfdf6" stroke-width="2.2"/>'})}
   if(o.pseudo)s+='<path d="M'+(cx-40)+' '+(cy-20)+' q15 -12 30 0 t30 0 t30 -6" stroke="#58d68d" stroke-width="4" fill="none" opacity=".75"/>';
   if(o.dendrite)s+='<path d="M'+(cx-46)+' '+(cy-18)+' l24 8 l18 -14 l22 10 M'+(cx-4)+' '+(cy-24)+' l6 -16" stroke="#58d68d" stroke-width="3" fill="none"/><circle cx="'+(cx+18)+'" cy="'+(cy-14)+'" r="4" fill="#58d68d"/><circle cx="'+(cx+2)+'" cy="'+(cy-40)+'" r="4" fill="#58d68d"/><circle cx="'+(cx-46)+'" cy="'+(cy-18)+'" r="4" fill="#58d68d"/>';
   if(o.radial)for(i=0;i<6;i++){var r0=P(i*1.05+.3,30),r9=P(i*1.05+.3,92);s+='<line x1="'+r0[0]+'" y1="'+r0[1]+'" x2="'+r9[0]+'" y2="'+r9[1]+'" stroke="#f1ece0" stroke-width="1.6" opacity=".85"/>'}
   if(o.ringinf)s+='<circle cx="'+cx+'" cy="'+cy+'" r="46" fill="none" stroke="#f1ece0" stroke-width="7"/>';
   if(o.disciform){s+='<circle cx="'+cx+'" cy="'+cy+'" r="46" fill="#cfd8de" opacity=".75"/>';for(i=0;i<7;i++)s+='<circle cx="'+(cx-24+i*8)+'" cy="'+(cy+16+(i%2)*6)+'" r="2.6" fill="#f4efe3"/>'}
   if(o.collar)s+='<ellipse cx="'+(cx+10)+'" cy="'+cy+'" rx="22" ry="17" fill="#f1ece0" stroke="#c9c2ae" stroke-width="2"/><ellipse cx="'+(cx+10)+'" cy="'+cy+'" rx="9" ry="7" fill="#d9d4c7"/>';
   if(o.hypopyon)s+='<path d="M'+(cx-60)+' '+(cy+84)+' L'+(cx+60)+' '+(cy+84)+' A104 104 0 0 1 '+(cx-60)+' '+(cy+84)+' Z" fill="#f4efe3"/>';
   if(o.plaque)s+='<ellipse cx="'+(cx-6)+'" cy="'+(cy+30)+'" rx="22" ry="10" fill="#efe8d8" opacity=".85"/>';
  }
  if(o.k==='smear'){var bg={koh:'#cfcfc4',cfw:'#05070c',gram:'#f2d7de',zn:'#c9dcf0',mzn:'#c9dcf0',iki:'#e9dcb0',tri:'#e8e3ef',confocal:'#1e2126',giemsa:'#e3d9ef'}[o.st]||'#cfcfc4';
   var fg={koh:'#555',cfw:'#7cf5d4',gram:'#4b2a7a',zn:'#c0392b',mzn:'#c0392b',iki:'#20253a',tri:'#d0306a',confocal:'#e8eef3',giemsa:'#5a2d82'}[o.st]||'#333';
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="116" fill="'+bg+'" stroke="#2a2f36" stroke-width="6"/>';
   if(o.st==='confocal')for(i=0;i<40;i++){var cf=P(i*2.39,(i*37)%110);s+='<circle cx="'+cf[0]+'" cy="'+cf[1]+'" r="1.2" fill="#555b63"/>'}
   if(o.org==='septate'){[[-80,-30,40,10],[0,-6,60,-60],[0,-6,70,30],[-60,50,30,70],[-10,62,-30,100]].forEach(function(l){s+='<line x1="'+(cx+l[0])+'" y1="'+(cy+l[1])+'" x2="'+(cx+l[2])+'" y2="'+(cy+l[3])+'" stroke="'+fg+'" stroke-width="3"/>';for(var t=0.2;t<1;t+=0.2){var mx=cx+l[0]+(l[2]-l[0])*t,my=cy+l[1]+(l[3]-l[1])*t;s+='<circle cx="'+mx.toFixed(1)+'" cy="'+my.toFixed(1)+'" r="1.6" fill="'+bg+'"/>'}})}
   if(o.org==='ribbon'){s+='<path d="M'+(cx-90)+' '+(cy-20)+' L'+(cx+30)+' '+(cy-20)+' L'+(cx+30)+' '+(cy+80)+' M'+(cx-30)+' '+(cy-20)+' L'+(cx-30)+' '+(cy-90)+' M'+(cx+30)+' '+(cy+30)+' L'+(cx+95)+' '+(cy+30)+'" stroke="'+fg+'" stroke-width="9" fill="none" opacity=".85"/><line x1="'+(cx-50)+'" y1="'+(cy-25)+'" x2="'+(cx-50)+'" y2="'+(cy-15)+'" stroke="'+bg+'" stroke-width="2"/>'}
   if(o.org==='beaded'){[[-70,-40,0,0],[0,0,60,-40],[0,0,30,60],[30,60,80,70],[-60,40,0,0]].forEach(function(l){for(var t=0;t<=1;t+=0.1){s+='<circle cx="'+(cx+l[0]+(l[2]-l[0])*t).toFixed(1)+'" cy="'+(cy+l[1]+(l[3]-l[1])*t).toFixed(1)+'" r="2.4" fill="'+fg+'"/>'}})}
   if(o.org==='afb')for(i=0;i<14;i++){var ab=P(i*0.9,20+(i*13)%60);s+='<rect x="'+ab[0]+'" y="'+ab[1]+'" width="12" height="3" rx="1.5" fill="'+fg+'" transform="rotate('+(i*37)%180+' '+ab[0]+' '+ab[1]+')"/>'}
   if(o.org==='spores')for(i=0;i<40;i++){var sp=P(i*2.4,8+(i*23)%90);s+='<ellipse cx="'+sp[0]+'" cy="'+sp[1]+'" rx="2.6" ry="1.7" fill="'+fg+'"/>'}
   if(o.org==='cysts')[[-40,-30],[-14,-30],[12,-30],[40,30],[-50,50],[60,-50]].forEach(function(c){s+='<circle cx="'+(cx+c[0])+'" cy="'+(cy+c[1])+'" r="11" fill="none" stroke="'+fg+'" stroke-width="2.4"/><polygon points="'+[0,1,2,3,4,5].map(function(k){return (cx+c[0]+6*Math.cos(k*1.047)).toFixed(1)+','+(cy+c[1]+6*Math.sin(k*1.047)).toFixed(1)}).join(' ')+'" fill="'+fg+'" opacity=".7"/>'});
   if(o.org==='yeast'){[[-40,-20],[10,30],[50,-40],[-20,60]].forEach(function(c){s+='<ellipse cx="'+(cx+c[0])+'" cy="'+(cy+c[1])+'" rx="9" ry="7" fill="'+fg+'"/><ellipse cx="'+(cx+c[0]+11)+'" cy="'+(cy+c[1]-6)+'" rx="5" ry="4" fill="'+fg+'"/>'});s+='<path d="M'+(cx-80)+' '+(cy+10)+' l30 6 l30 -4 l30 6" stroke="'+fg+'" stroke-width="5" fill="none"/>'}
   if(o.org==='cocci')for(i=0;i<5;i++){for(var j=0;j<6;j++)s+='<circle cx="'+(cx-70+i*30+j*5)+'" cy="'+(cy-40+i*18+j*3)+'" r="2.6" fill="'+fg+'"/>'}
   if(o.org==='none')for(i=0;i<8;i++){var nn=P(i*0.8,40+(i*17)%50);s+='<circle cx="'+nn[0]+'" cy="'+nn[1]+'" r="5" fill="#b9a7c8" opacity=".6"/>'}
  }
  if(o.label)s+='<text x="'+cx+'" y="'+(H-10)+'" fill="#e8edf3" font-size="14" text-anchor="middle">'+o.label+'</text>';
  return s+'</svg>'}
 M.atypker=function(root){css();gcase([
  {t:'Dry ulcer, not improving',h:'Farmer, 45; hit by a paddy leaf 9 days ago; started a fluoroquinolone at a pharmacy. Dry, raised grey-white infiltrate 4 mm with feathery margins and a satellite lesion; small hypopyon.',
   f:[kx({feathery:1,hypopyon:1,label:'Feathery margins, satellite lesion'}),kx({k:'smear',st:'koh',org:'septate',label:'KOH: thin septate hyphae, acute branching'}),kx({k:'smear',st:'koh',org:'septate',label:'Filamentous fungus'}),kx({feathery:1,label:'Natamycin; no steroid'})],
   steps:[{s:'Clues',q:'Which clues point away from bacteria?',o:['Vegetative trauma, dry raised surface, feathery edges, satellite lesions','Purulent discharge and a sharp edge','Contact lens wear','Bilateral involvement'],a:0,e:'These are classic for filamentous fungus, but a scrape must confirm it.'},
    {s:'Smear',q:'First quick test?',o:['KOH (or KOH with calcofluor white) wet mount and Gram, then Sabouraud and blood agar','Wait for culture only','PCR for HSV','Conjunctival swab'],a:0,e:'KOH takes minutes; culture takes days.'},
    {s:'Read it',q:'KOH shows thin septate hyphae branching at acute angles. Most likely?',o:['Filamentous fungus such as Fusarium or Aspergillus','Pythium','Nocardia','Acanthamoeba'],a:0,e:'Pythium filaments are broad, ribbon-like and sparsely septate with near right-angle branches.'},
    {s:'Start',q:'Treatment?',o:['Natamycin 5% hourly; stop any steroid; review daily','Steroid with antifungal','Fortified antibiotics only','Antiviral'],a:0,e:'MUTT I: natamycin did better than voriconazole for filamentous (especially Fusarium) keratitis.'}]},
  {t:'The "fungus" that will not respond',h:'Man, 38; swam in a village pond; treated with natamycin and voriconazole for 2 weeks. Dense infiltrate with reticular, tentacle-like extensions now reaching the limbus.',
   f:[kx({reticular:1,label:'Reticular, tentacle-like edges; limbal spread'}),kx({k:'smear',st:'koh',org:'ribbon',label:'Broad, sparsely septate, right-angle branches'}),kx({k:'smear',st:'iki',org:'ribbon',label:'IKI-H2SO4 positive'}),kx({reticular:1,label:'Antibacterials; early TPK, 1 mm margin'})],
   steps:[{s:'Suspect',q:'What should you suspect?',o:['Pythium insidiosum keratitis','Drug-resistant Fusarium only','HSV necrotising keratitis','Nocardia'],a:0,e:'Pond water, a fungal look and failure of antifungals are the clues. Pythium has no ergosterol.'},
    {s:'Smear',q:'KOH shows broad, ribbon-like, sparsely septate filaments with near right-angle branches. Which stain separates it from fungus?',o:['IKI-H2SO4 (iodine with sulphuric acid)','Gram','Ziehl-Neelsen','Giemsa'],a:0,e:'IKI-H2SO4 stains Pythium but not fungi. PCR, or zoospore induction from culture, confirms it.'},
    {s:'Confocal',q:'Can confocal microscopy tell Pythium from fungus?',o:['Not reliably: both show branching filaments','Yes, always','Yes, by colour','Only in children'],a:0,e:'Confocal is useful for depth and follow-up, not for species.'},
    {s:'Treat',q:'Management?',o:['Topical linezolid and azithromycin (with oral azithromycin in some protocols); early therapeutic keratoplasty with a 1 mm clear margin and limbal cryotherapy if spreading','Continue antifungals another month','Steroid to reduce inflammation','Bandage lens'],a:0,e:'Delay lets it reach the sclera. Recurrence after keratoplasty is common, so the margin matters.'}]},
  {t:'Wreath of pinhead infiltrates',h:'Woman, 50; dust in the eye while working in a field 3 weeks ago. Slowly worsening patchy anterior stromal pinhead infiltrates in a ring; mild pain.',
   f:[kx({wreath:1,label:'Wreath of pinhead infiltrates'}),kx({k:'smear',st:'gram',org:'beaded',label:'Gram: thin, beaded, branching filaments'}),kx({k:'smear',st:'mzn',org:'beaded',label:'Weakly acid-fast (1% H2SO4)'}),kx({wreath:1,quiet:1,label:'Amikacin; no steroid'})],
   steps:[{s:'Suspect',q:'Most likely organism?',o:['Nocardia','Pseudomonas','Adenovirus','Candida'],a:0,e:'A wreath pattern after soil trauma with a slow course is typical of Nocardia.'},
    {s:'Stain',q:'Which stains help?',o:['Gram (beaded branching Gram-positive filaments) and modified Ziehl-Neelsen with 1% sulphuric acid','IKI-H2SO4','Modified trichrome only','None: diagnose clinically'],a:0,e:'Nocardia is weakly acid-fast: standard Ziehl-Neelsen decolourises it.'},
    {s:'Culture',q:'What do you tell the lab?',o:['Suspected Nocardia: keep blood and chocolate agar plates several days; look for dry chalky colonies','Discard at 24 hours','Only Sabouraud','Only non-nutrient agar'],a:0,e:'Nocardia grows in 2–5 days and is rarely a contaminant.'},
    {s:'Treat',q:'First-line treatment?',o:['Topical amikacin (about 2–2.5%); no steroid early','Natamycin','Topical steroid with moxifloxacin','Acyclovir'],a:0,e:'SCUT: steroid was associated with worse outcomes in Nocardia ulcers.'}]},
  {t:'Late interface infiltrate after LASIK',h:'Woman, 29; LASIK 6 weeks ago. Several small interface infiltrates with fine radiating "cracked windshield" edges; quiet course; no response to moxifloxacin.',
   f:[kx({flap:1,cracked:1,label:'Interface infiltrates, cracked-windshield edges'}),kx({flap:1,cracked:1,label:'Lift the flap and scrape the interface'}),kx({k:'smear',st:'zn',org:'afb',label:'Ziehl-Neelsen: acid-fast rods'}),kx({flap:1,cracked:1,label:'Clarithromycin + amikacin; long course'})],
   steps:[{s:'Suspect',q:'Weeks after LASIK, indolent interface infiltrates. Think of:',o:['Non-tuberculous mycobacteria (and fungi)','Diffuse lamellar keratitis','Pressure-induced keratitis','Epithelial ingrowth'],a:0,e:'DLK appears in the first days and is diffuse; late multifocal infiltrates are infection until proven otherwise.'},
    {s:'Sample',q:'How do you sample?',o:['Lift the flap, scrape and irrigate the interface; send for Ziehl-Neelsen, fungal stains and mycobacterial culture','Surface swab only','Confocal only','Wait for spontaneous resolution'],a:0,e:'Organisms sit in the interface, beneath an intact flap.'},
    {s:'Read',q:'Smear: strongly acid-fast rods. Tell the lab to:',o:['Culture on Löwenstein-Jensen or mycobacterial media and keep it for weeks','Discard plates at 48 hours','Use non-nutrient agar','Do PCR for HSV'],a:0,e:'Rapid growers still take days; reports of "no growth" at 48 hours mislead.'},
    {s:'Treat',q:'Treatment?',o:['Topical clarithromycin with amikacin or a fourth-generation fluoroquinolone for weeks to months; flap amputation if it does not respond','Steroid alone','One week of moxifloxacin then stop','Natamycin'],a:0,e:'Treatment is long; resistance is common, so follow sensitivities.'}]},
  {t:'Mud splash in the monsoon',h:'Man, 22; football in the rain 5 days ago with mud in the right eye. Red, gritty eye; coarse, raised, multifocal punctate epithelial lesions; mild follicles; no preauricular node.',
   f:[kx({punctate:1,label:'Coarse, raised, multifocal epithelial lesions'}),kx({k:'smear',st:'tri',org:'spores',label:'Modified trichrome: tiny oval spores'}),kx({punctate:1,label:'Debridement; topical antibiotic or lubricant'})],
   steps:[{s:'Suspect',q:'Unilateral, after mud, coarse raised punctate lesions. Most likely?',o:['Microsporidial keratoconjunctivitis','Adenoviral keratoconjunctivitis','Thygeson keratitis','Dry eye'],a:0,e:'Adenovirus is usually bilateral with fine punctate lesions, a node and a contact history.'},
    {s:'Confirm',q:'How do you confirm it?',o:['Scrape the epithelium: modified trichrome, calcofluor white or Gram show tiny oval spores','KOH for hyphae','Ziehl-Neelsen for mycobacteria','Culture on blood agar'],a:0,e:'Microsporidia do not grow on routine media; PCR is available in some labs.'},
    {s:'Treat',q:'Management of the epithelial form?',o:['Epithelial debridement and a topical fluoroquinolone or lubricants; it usually settles in a few weeks','Oral acyclovir','Long-term steroid','Therapeutic keratoplasty'],a:0,e:'The stromal form in older patients is different: slow, deep and often needs keratoplasty.'}]},
  {t:'Herpes that is not herpes',h:'Woman, 24; soft lens wearer who swims with her lenses; 3 weeks of acyclovir for "dendritic keratitis". Severe pain, irregular epithelium with pseudodendrites and radial lines in the stroma.',
   f:[kx({pseudo:1,radial:1,label:'Pseudodendrite and radial keratoneuritis'}),kx({k:'smear',st:'confocal',org:'cysts',label:'Confocal: double-walled cysts'}),kx({k:'smear',st:'cfw',org:'cysts',label:'Calcofluor white: cysts'}),kx({ringinf:1,radial:1,label:'Later: ring infiltrate'})],
   steps:[{s:'Rethink',q:'Why is HSV unlikely here?',o:['Pain out of proportion, lens wear with water exposure, radial lines, no terminal bulbs and no response to antivirals','HSV never affects lens wearers','HSV is always bilateral','Pain rules out herpes'],a:0,e:'Radial keratoneuritis is close to diagnostic of Acanthamoeba.'},
    {s:'Confocal',q:'Confocal shows double-walled round structures about 15 µm across, some in chains. These are:',o:['Acanthamoeba cysts','Fungal spores','Leucocytes','Microsporidia'],a:0,e:'Confocal gives a same-day answer in experienced hands.'},
    {s:'Lab',q:'What do you send?',o:['Epithelial scrape for calcofluor or Giemsa, non-nutrient agar with E. coli overlay, PCR; and the lens case','Viral PCR only','Blood culture','Nothing until the next visit'],a:0,e:'The lens case is often positive. Then start a biguanide: see the treatment simulator and the Acanthamoeba page.'}]},
  {t:'White branches under a graft',h:'Man, 66; penetrating graft 2 years ago, on prednisolone once daily. New white, branching, needle-like stromal opacity inside the graft; quiet eye; intact epithelium.',
   f:[kx({graft:1,crystal:1,quiet:1,label:'Branching crystalline opacity, quiet eye'}),kx({k:'smear',st:'gram',org:'cocci',label:'Gram: chains of Gram-positive cocci'}),kx({graft:1,crystal:1,quiet:1,label:'Antibiotic by culture; slow steroid taper'})],
   steps:[{s:'Suspect',q:'Most likely?',o:['Infectious crystalline keratopathy','Graft rejection','Lipid deposit','Suture abscess only'],a:0,e:'Steroid suppresses inflammation; organisms grow in a biofilm between stromal lamellae.'},
    {s:'Sample',q:'The epithelium is intact. How do you sample?',o:['Deep stromal scrape or a small biopsy (through a partial-thickness flap if needed); Gram and culture','Surface swab','Confocal only','No sample needed'],a:0,e:'Viridans streptococci are the commonest cause.'},
    {s:'Treat',q:'Treatment?',o:['Intensive topical antibiotic guided by culture (often vancomycin or a fluoroquinolone), with a slow steroid taper to protect the graft','Stop steroid abruptly and observe','Antifungal only','Repeat keratoplasty today'],a:0,e:'Stopping steroid abruptly risks rejection; keratoplasty is for non-responders.'}]},
  {t:'Collar-stud ulcer on a dry eye',h:'Woman, 72; severe dry eye and rheumatoid arthritis, on topical steroid for months. Discrete oval ulcer with a raised edge, "collar-stud" profile, little discharge.',
   f:[kx({collar:1,label:'Discrete collar-stud ulcer'}),kx({k:'smear',st:'gram',org:'yeast',label:'Gram: budding yeast and pseudohyphae'}),kx({collar:1,quiet:1,label:'Antifungal; fix the surface'})],
   steps:[{s:'Smear',q:'Gram shows budding oval cells and pseudohyphae. Organism?',o:['Candida (yeast)','Fusarium','Nocardia','Staphylococcus'],a:0,e:'Yeast keratitis looks bacterial and occurs on a compromised surface.'},
    {s:'Treat',q:'Treatment?',o:['Topical amphotericin B or voriconazole; reduce steroid with care; treat the dry eye and lids','Natamycin is the only option','Steroid increase','Antiviral'],a:0,e:'The surface problem must be fixed or it recurs.'}]}],
  root,'Original schematic drawings; not to scale. Smears and confocal images are simplified.')};

 /* 10. Cataract grading trainer (LOCS III with WHO simplified equivalents), 2026-12-11.
    The learner compares a drawn slit-beam and retroillumination view with drawn standards and grades NO, NC, C and P in 0.1 steps. Original drawings. */
 function rnd1(a,b){return Math.round((a+Math.random()*(b-a))*10)/10}
 function ncCol(nc){var S=[[0.1,[226,228,214]],[2,[232,222,160]],[3.5,[214,170,70]],[5,[160,98,30]],[6.9,[92,48,14]]],i=0;nc=Math.min(6.9,Math.max(0.1,nc));while(i<S.length-2&&nc>S[i+1][0])i++;var a=S[i],b=S[i+1],t=(nc-a[0])/(b[0]-a[0]);return 'rgb('+[0,1,2].map(function(k){return Math.round(a[1][k]+(b[1][k]-a[1][k])*t)}).join(',')+')'}
 function slitSvg(no,nc,lab,small){var W=small?90:360,H=small?70:280,k=W/360,s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(lab||'Slit-beam view')+'"><rect width="'+W+'" height="'+H+'" fill="#05070c"/>';
  s+='<path d="M'+(70*k)+' '+(40*k)+' Q'+(40*k)+' '+(140*k)+' '+(70*k)+' '+(240*k)+'" stroke="#9fb3c8" stroke-width="'+(4*k)+'" fill="none"/>';
  s+='<path d="M'+(150*k)+' '+(40*k)+' Q'+(105*k)+' '+(140*k)+' '+(150*k)+' '+(240*k)+' Q'+(300*k)+' '+(140*k)+' '+(150*k)+' '+(40*k)+'Z" fill="#1c2430" stroke="#c9d4e0" stroke-width="'+(1.5*k)+'"/>';
  var op=Math.min(.97,.1+no*.13);s+='<ellipse cx="'+(172*k)+'" cy="'+(140*k)+'" rx="'+(34*k)+'" ry="'+(58*k)+'" fill="'+ncCol(nc)+'" opacity="'+op.toFixed(2)+'"/>';
  s+='<ellipse cx="'+(172*k)+'" cy="'+(140*k)+'" rx="'+(40*k)+'" ry="'+(64*k)+'" fill="#ffffff" opacity="'+Math.min(.18,no*.025).toFixed(2)+'"/>';
  if(lab)s+='<text x="'+(W/2)+'" y="'+(H-(small?4:10))+'" fill="#e8edf3" font-size="'+(small?10:14)+'" text-anchor="middle">'+lab+'</text>';return s+'</svg>'}
 function retroSvg(c,p,lab,small){var W=small?90:360,H=small?70:280,k=W/360,cx=180*k,cy=132*k,R=104*k,s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(lab||'Retroillumination view')+'"><rect width="'+W+'" height="'+H+'" fill="#05070c"/><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#d9662f"/>';
  var frac=Math.min(1,c/5.9),n=c<0.4?0:Math.max(1,Math.round(frac*16)),len=R*(0.25+0.55*frac);for(var i=0;i<n;i++){var a=i*(2*Math.PI/16)+0.3,w=0.12+0.06*(i%3);s+='<path d="M'+(cx+R*Math.cos(a-w)).toFixed(1)+' '+(cy+R*Math.sin(a-w)).toFixed(1)+' L'+(cx+(R-len)*Math.cos(a)).toFixed(1)+' '+(cy+(R-len)*Math.sin(a)).toFixed(1)+' L'+(cx+R*Math.cos(a+w)).toFixed(1)+' '+(cy+R*Math.sin(a+w)).toFixed(1)+' Z" fill="#2a120a" opacity=".85"/>'}
  if(p>0.3){var pr=R*Math.min(.6,p/5.9*.62);s+='<path d="M'+(cx-pr)+' '+cy+' Q'+(cx-pr*.8)+' '+(cy-pr*1.05)+' '+cx+' '+(cy-pr)+' Q'+(cx+pr*1.1)+' '+(cy-pr*.7)+' '+(cx+pr)+' '+(cy+pr*.1)+' Q'+(cx+pr*.7)+' '+(cy+pr*1.05)+' '+(cx-pr*.1)+' '+(cy+pr)+' Q'+(cx-pr*1.1)+' '+(cy+pr*.6)+' '+(cx-pr)+' '+cy+'Z" fill="#3a1a0e" opacity=".85"/>'}
  if(!small)s+='<line x1="'+(cx-R)+'" y1="'+(H-34)+'" x2="'+(cx-R+R/4)+'" y2="'+(H-34)+'" stroke="#e8edf3" stroke-width="3"/><text x="'+(cx-R)+'" y="'+(H-40)+'" fill="#e8edf3" font-size="11">1 mm (pupil 8 mm)</text>';
  if(lab)s+='<text x="'+(W/2)+'" y="'+(H-(small?4:10))+'" fill="#e8edf3" font-size="'+(small?10:14)+'" text-anchor="middle">'+lab+'</text>';return s+'</svg>'}
 function whoCor(c){var f=Math.min(1,c/5.9)*0.85;return f<1/8?0:f<1/4?1:f<1/2?2:3}
 function psmm(p){return p>0.3?Math.min(.6,p/5.9*.62)*8:0}
 function whoPsc(p){var d=psmm(p);return d<1?0:d<2?1:d<3?2:3}
 M.locs=function(root){css();var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  var std=el('div',{'class':'ss-panel'});var h='<p class="ss-h">Standards (drawn; for practice only)</p><p class="ss-meta">Nuclear standards 1 to 6 (slit beam):</p><div style="display:flex;flex-wrap:wrap;gap:4px">';
  for(var i=1;i<=6;i++)h+='<div style="width:90px">'+slitSvg(i,i,'NO/NC '+i,1)+'</div>';h+='</div><p class="ss-meta" style="margin-top:6px">Cortical and posterior subcapsular standards 1 to 5 (retroillumination):</p><div style="display:flex;flex-wrap:wrap;gap:4px">';
  for(i=1;i<=5;i++)h+='<div style="width:90px">'+retroSvg(i,0,'C '+i,1)+'</div>';h+='</div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">';for(i=1;i<=5;i++)h+='<div style="width:90px">'+retroSvg(0,i,'P '+i,1)+'</div>';std.innerHTML=h+'</div>';
  var main=el('div',{'class':'ss-wrap'});var figs=el('div');var pan=el('div',{'class':'ss-panel'});main.appendChild(figs);main.appendChild(pan);wrap.appendChild(main);wrap.appendChild(std);
  var cur,score={n:0,good:0};
  var F=[['NO','Nuclear opalescence',0.1,6.9],['NC','Nuclear colour',0.1,6.9],['C','Cortical',0.1,5.9],['P','Posterior subcapsular',0.1,5.9]];
  var TYPES=[function(){var n=rnd1(1,2.5);return {NO:n,NC:rnd1(Math.max(.1,n-.5),n+.3),C:rnd1(.1,1),P:rnd1(.1,.5),d:'Early nuclear change'}},
   function(){var n=rnd1(3,4.5);return {NO:n,NC:rnd1(n-.6,n+.4),C:rnd1(.1,1.5),P:rnd1(.1,.8),d:'Moderate nuclear cataract'}},
   function(){var n=rnd1(5,6.5);return {NO:n,NC:rnd1(n-.5,Math.min(6.9,n+.3)),C:rnd1(.1,2),P:rnd1(.1,1),d:'Dense (brunescent) nuclear cataract'}},
   function(){return {NO:rnd1(1,2.5),NC:rnd1(1,2.5),C:rnd1(2.5,5),P:rnd1(.1,1),d:'Cortical cataract'}},
   function(){return {NO:rnd1(.8,2),NC:rnd1(.8,2),C:rnd1(.1,1.2),P:rnd1(2,5),d:'Posterior subcapsular cataract'}},
   function(){var n=rnd1(2.5,4);return {NO:n,NC:rnd1(n-.5,n+.3),C:rnd1(1.5,3.5),P:rnd1(1,3),d:'Mixed cataract'}}];
  function fix(v,lo,hi){return Math.round(Math.min(hi,Math.max(lo,v))*10)/10}
  function next(){var t=TYPES[Math.floor(Math.random()*TYPES.length)]();F.forEach(function(f){t[f[0]]=fix(t[f[0]],f[2],f[3])});cur=t;
   figs.innerHTML='<div class="ss-panel" style="padding:6px">'+slitSvg(t.NO,t.NC,'Slit beam: grade NO and NC')+'</div><div class="ss-panel" style="padding:6px;margin-top:8px">'+retroSvg(t.C,t.P,'Retroillumination: grade C and P')+'</div>';
   var h='<p class="ss-h">Grade this lens (LOCS III, 0.1 steps)</p><p class="ss-meta">Compare with the standards below. Grades between two standards take a decimal, for example 3.4.</p>';
   F.forEach(function(f){h+='<div class="ss-row"><label for="lc-'+f[0]+'">'+f[0]+' – '+f[1]+'</label><input type="range" id="lc-'+f[0]+'" min="'+f[2]+'" max="'+f[3]+'" step="0.1" value="'+(f[0]==='C'||f[0]==='P'?1:2)+'"><span class="ss-val" id="lv-'+f[0]+'"></span></div>'});
   h+='<div class="ss-row"><button class="ss-b pri" id="lc-go">Check my grades</button><button class="ss-b" id="lc-nx">New lens</button></div><div id="lc-fb"></div><p class="ss-meta" id="lc-sc"></p>';pan.innerHTML=h;
   F.forEach(function(f){var r=pan.querySelector('#lc-'+f[0]),v=pan.querySelector('#lv-'+f[0]);function u(){v.textContent=(+r.value).toFixed(1)}r.oninput=u;u()});
   pan.querySelector('#lc-nx').onclick=next;pan.querySelector('#lc-go').onclick=check;sc()}
  function sc(){pan.querySelector('#lc-sc').textContent=score.n?('Lenses graded: '+score.n+'; all four grades within 0.5: '+score.good):''}
  function check(){var rows='',all=1;F.forEach(function(f){var u=+pan.querySelector('#lc-'+f[0]).value,k=cur[f[0]],d=Math.abs(u-k),c=d<=0.5?'ss-good':d<=1?'ss-mid':'ss-bad';if(d>0.5)all=0;rows+='<tr><td>'+f[0]+'</td><td>'+u.toFixed(1)+'</td><td>'+k.toFixed(1)+'</td><td class="'+c+'">'+(d<=0.5?'Close':d<=1?'Within 1':'Off by '+d.toFixed(1))+'</td></tr>'});
   score.n++;if(all)score.good++;var no=cur.NO;
   var surg=no>=5?'Dense nucleus: more phaco energy and a chop technique, a dispersive viscoelastic to protect the endothelium, or consider manual small-incision surgery; check endothelial count.':no>=3?'Medium nucleus: divide-and-conquer or chop; plan energy and fluidics.':'Soft nucleus: low energy; hydrodissection and aspiration may do much of the work.';
   if(cur.P>=2)surg+=' Posterior subcapsular opacity: glare and near vision suffer early; beware a thin or weak posterior capsule.';if(cur.C>=3)surg+=' Cortical spokes: watch for clinging cortex during irrigation and aspiration.';
   pan.querySelector('#lc-fb').innerHTML='<div class="ss-fb '+(all?'ok':'warn')+'"><strong>'+cur.d+'.</strong><table class="ss-t"><tr><th>Field</th><th>You</th><th>Key</th><th></th></tr>'+rows+'</table>WHO simplified equivalent: cortical COR-'+whoCor(cur.C)+', PSC-'+whoPsc(cur.P)+' (opacity about '+psmm(cur.P).toFixed(1)+' mm across).<br><strong>For the surgeon:</strong> '+surg+'</div>';sc()}
  next()};

 /* 11. Optic disc grading trainer: vertical cup-disc ratio, disc size, ISNT, notch, haemorrhage, PPA and DDLS (2026-12-11). Right eye; temporal is on the left. */
 M.disc=function(root){css();var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  var main=el('div',{'class':'ss-wrap'});var figs=el('div');var pan=el('div',{'class':'ss-panel'});main.appendChild(figs);main.appendChild(pan);wrap.appendChild(main);
  /* knots: rim width as a fraction of the vertical disc diameter at S, SN, N, IN, I, IT, T, ST (screen angles -90,-45,0,45,90,135,180,-135; right eye, nasal on the right) */
  var ANG=[-90,-45,0,45,90,135,180,225],SN=['superior','superonasal','nasal','inferonasal','inferior','inferotemporal','temporal','superotemporal'];
  function J(v){return Math.max(0,v+(Math.random()-.5)*0.016)}
  var TYPES=[
   {id:'normal',d:[1.6,1.9],r:[.31,.3,.28,.31,.33,.3,.22,.27],imp:0,tip:'Average disc, rims follow ISNT, healthy colour. Within normal limits.'},
   {id:'small',d:[1.2,1.45],r:[.4,.39,.36,.4,.42,.38,.3,.35],imp:0,tip:'Small disc with a small cup. Normal; but remember that in a small disc even a moderate cup can be glaucomatous.'},
   {id:'smallg',d:[1.25,1.45],r:[.3,.3,.32,.26,.2,.17,.28,.29],imp:2,tip:'Small disc with a cup-disc ratio of about 0.5 and an inferior rim thinner than the superior and temporal rims. In a small disc this is suspicious of glaucoma.'},
   {id:'large',d:[2.15,2.4],r:[.17,.17,.16,.18,.19,.17,.12,.15],imp:1,tip:'Large disc with a large cup but a healthy, even rim that follows ISNT. Likely a physiological cup: large discs have large cups.'},
   {id:'haem',d:[1.6,1.9],r:[.27,.28,.28,.26,.2,.13,.2,.24],imp:2,haem:1,tip:'A splinter haemorrhage at the inferotemporal margin with early rim thinning there. Treat as glaucoma suspect or early glaucoma: fields, OCT, and look for progression.'},
   {id:'notch',d:[1.65,1.9],r:[.28,.28,.27,.18,.1,.03,.19,.25],imp:3,notch:1,tip:'Focal inferotemporal notch with the rim nearly gone at that point. Glaucomatous; the field defect is expected superiorly.'},
   {id:'mod',d:[1.6,1.9],r:[.12,.16,.22,.12,.08,.05,.15,.08],imp:3,tip:'Concentric and vertical enlargement of the cup with thin superior and inferior rims; ISNT is broken. Glaucomatous.'},
   {id:'adv',d:[1.6,1.9],r:[.06,.1,.12,.06,.03,0,.05,.03],zero:[118,175],imp:3,tip:'Advanced cupping: the rim is absent over part of the inferotemporal disc. DDLS uses the angle of rim absence.'},
   {id:'myopic',d:[1.75,2],r:[.3,.31,.3,.31,.31,.28,.2,.26],imp:0,ppa:1,tip:'Tilted myopic disc with a wide temporal beta-zone peripapillary atrophy. The rim follows ISNT; OCT normative data are less reliable in high myopia.'}];
  var cur,score={n:0,good:0};
  function rimAt(t,a){var r=t.rk,x=((a+90)%360+360)%360/45,i=Math.floor(x)%8,f=x-Math.floor(x),v=r[i]*(1-f)+r[(i+1)%8]*f;if(t.zero){var aa=((a%360)+360)%360;if(aa>=t.zero[0]&&aa<=t.zero[1])v=0}return Math.max(0,v)}
  function analyse(t){var min=9,ma=0,zeroDeg=0;for(var a=0;a<360;a+=1){var v=rimAt(t,a);if(v<min){min=v;ma=a}if(v<0.005)zeroDeg++}
   var vc=1-(rimAt(t,-90)+rimAt(t,90));var size=t.dmm<1.5?'small':t.dmm>2?'large':'average';var rdr=min/1;
   var T={small:[.5,.4,.3,.2,.1],average:[.4,.3,.2,.1],large:[.3,.2,.1]}[size],st;
   if(zeroDeg>0){var zz=size==='small'?[45,90,180,999]:size==='average'?[45,90,180,270,999]:[45,90,180,270,999];var base=T.length+2;for(var k=0;k<zz.length;k++){if(zeroDeg<=zz[k]){st=base+k;break}}st=Math.min(10,st)}
   else{st=T.length+1;for(var j=0;j<T.length;j++){if(rdr>=T[j]){st=j+1;break}}}
   var I=rimAt(t,90),S=rimAt(t,-90),N=rimAt(t,0),Tt=rimAt(t,180);var isnt=I>=S-0.015&&S>=N-0.015&&N>=Tt-0.015;
   var sec=SN[Math.round((((ma+90)%360)+360)%360/45)%8];return {vc:vc,size:size,ddls:st,isnt:isnt,sec:sec,zero:zeroDeg,min:min}}
  function draw(t,overlay){var W=360,H=280,cx=180,cy=136,Rv=t.dmm*44,Rh=Rv*0.92,s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Optic disc, right eye"><rect width="'+W+'" height="'+H+'" fill="#b5532f"/>';
   s+='<circle cx="'+(cx-150)+'" cy="'+cy+'" r="40" fill="#8a3a1f" opacity=".5"/><text x="8" y="20" fill="#ffffff" font-size="12">Right eye · temporal ←  → nasal</text>';
   if(t.ppa)s+='<path d="M'+(cx-Rh*0.2)+' '+(cy-Rv*1.05)+' A'+(Rh*1.55)+' '+(Rv*1.15)+' 0 0 0 '+(cx-Rh*0.2)+' '+(cy+Rv*1.05)+' A'+Rh+' '+Rv+' 0 0 1 '+(cx-Rh*0.2)+' '+(cy-Rv*1.05)+'Z" fill="#e7d3b8"/><path d="M'+(cx-Rh*1.4)+' '+(cy-Rv*.4)+' q10 20 0 40" stroke="#9c4a2a" stroke-width="3" fill="none"/>';
   s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+Rh+'" ry="'+Rv+'" fill="#f0a07a"/>';
   var pts=[];for(var a=0;a<360;a+=6){var rad=a*Math.PI/180,rd=Rh*Rv/Math.sqrt(Math.pow(Rv*Math.cos(rad),2)+Math.pow(Rh*Math.sin(rad),2)),rr=Math.max(2,rd-rimAt(t,a)*2*Rv);pts.push((cx+rr*Math.cos(rad)).toFixed(1)+','+(cy+rr*Math.sin(rad)).toFixed(1))}
   s+='<polygon points="'+pts.join(' ')+'" fill="#f7e8cc"/>';
   var vx=cx+Rh*0.25;['M'+vx+' '+cy+' C'+(vx+10)+' '+(cy-Rv*.6)+' '+(cx-20)+' '+(cy-Rv*1.2)+' '+(cx-90)+' '+(cy-Rv*2.2),'M'+vx+' '+cy+' C'+(vx+10)+' '+(cy+Rv*.6)+' '+(cx-20)+' '+(cy+Rv*1.2)+' '+(cx-90)+' '+(cy+Rv*2.2),'M'+vx+' '+cy+' C'+(vx+20)+' '+(cy-Rv*.4)+' '+(cx+60)+' '+(cy-Rv*1)+' '+(cx+150)+' '+(cy-Rv*1.6),'M'+vx+' '+cy+' C'+(vx+20)+' '+(cy+Rv*.4)+' '+(cx+60)+' '+(cy+Rv*1)+' '+(cx+150)+' '+(cy+Rv*1.6)].forEach(function(d,i){s+='<path d="'+d+'" stroke="'+(i%2?'#8b1a10':'#a3241a')+'" stroke-width="'+(i<2?4:3)+'" fill="none"/>'});
   if(t.haem){var ha=128*Math.PI/180;s+='<path d="M'+(cx+Rh*Math.cos(ha)).toFixed(1)+' '+(cy+Rv*Math.sin(ha)).toFixed(1)+' l-10 14 l3 -12 l-9 10" stroke="#6a0a05" stroke-width="5" fill="none"/>'}
   if(overlay){s+='<line x1="'+(cx+Rh+14)+'" y1="'+(cy-Rv)+'" x2="'+(cx+Rh+14)+'" y2="'+(cy+Rv)+'" stroke="#ffffff" stroke-width="2"/><text x="'+(cx+Rh+20)+'" y="'+(cy+4)+'" fill="#ffffff" font-size="12">disc</text>';var cT=cy-Rv+rimAt(t,-90)*2*Rv,cB=cy+Rv-rimAt(t,90)*2*Rv;s+='<line x1="'+(cx-Rh-14)+'" y1="'+cT.toFixed(1)+'" x2="'+(cx-Rh-14)+'" y2="'+cB.toFixed(1)+'" stroke="#ffcf5a" stroke-width="2"/><text x="'+(cx-Rh-48)+'" y="'+(cy+4)+'" fill="#ffcf5a" font-size="12">cup</text>'}
   return s+'</svg>'}
  function next(){var T=TYPES[Math.floor(Math.random()*TYPES.length)],t={id:T.id,imp:T.imp,tip:T.tip,haem:T.haem,ppa:T.ppa,notch:T.notch,zero:T.zero,rk:T.r.map(J),dmm:Math.round((T.d[0]+Math.random()*(T.d[1]-T.d[0]))*100)/100};
   if(T.notch)t.rk[5]=Math.min(t.rk[5],0.04);cur=t;cur.A=analyse(t);
   figs.innerHTML='<div class="ss-panel" style="padding:6px" id="dc-fig">'+draw(t)+'</div><p class="ss-meta">Vertical disc diameter by slit-beam height, corrected for your lens: <strong>'+t.dmm.toFixed(2)+' mm</strong>. Original drawing; not to scale for colour.</p>';
   var h='<p class="ss-h">Grade this disc</p>';
   h+='<div class="ss-row"><label for="dc-v">Vertical cup-disc ratio</label><input type="range" id="dc-v" min="0.1" max="0.95" step="0.05" value="0.5"><span class="ss-val" id="dc-vv"></span></div>';
   h+='<div class="ss-row"><label for="dc-s">Disc size</label><select id="dc-s"><option value="">choose</option><option value="small">Small (under 1.5 mm)</option><option value="average">Average (1.5–2.0 mm)</option><option value="large">Large (over 2.0 mm)</option></select></div>';
   h+='<div class="ss-row"><label for="dc-n">Narrowest rim</label><select id="dc-n"><option value="">choose</option>'+SN.map(function(x){return '<option>'+x+'</option>'}).join('')+'</select></div>';
   h+='<div class="ss-row"><label for="dc-i">ISNT rule kept?</label><select id="dc-i"><option value="">choose</option><option value="1">Yes</option><option value="0">No</option></select></div>';
   h+='<div class="ss-row"><label>Signs seen</label><button class="ss-b" aria-pressed="false" data-k="notch">Notch</button><button class="ss-b" aria-pressed="false" data-k="haem">Disc haemorrhage</button><button class="ss-b" aria-pressed="false" data-k="ppa">Beta-zone PPA</button></div>';
   h+='<div class="ss-row"><label for="dc-d">DDLS stage</label><select id="dc-d"><option value="">choose</option>'+[1,2,3,4,5,6,7,8,9,10].map(function(x){return '<option>'+x+'</option>'}).join('')+'</select></div>';
   h+='<div class="ss-row"><label for="dc-m">Impression</label><select id="dc-m"><option value="">choose</option><option value="0">Within normal limits</option><option value="1">Large disc, physiological cup</option><option value="2">Glaucoma suspect (needs fields and OCT)</option><option value="3">Glaucomatous optic neuropathy</option></select></div>';
   h+='<div class="ss-row"><button class="ss-b pri" id="dc-go">Check</button><button class="ss-b" id="dc-nx">New disc</button></div><div id="dc-fb"></div><p class="ss-meta" id="dc-sc"></p>';pan.innerHTML=h;
   var r=pan.querySelector('#dc-v'),v=pan.querySelector('#dc-vv');r.oninput=function(){v.textContent=(+r.value).toFixed(2)};r.oninput();
   [].forEach.call(pan.querySelectorAll('[data-k]'),function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true')}});
   pan.querySelector('#dc-nx').onclick=next;pan.querySelector('#dc-go').onclick=check;sc()}
  function sc(){pan.querySelector('#dc-sc').textContent=score.n?('Discs graded: '+score.n+'; impression correct: '+score.good):''}
  function check(){var A=cur.A,q=function(id){return pan.querySelector(id).value},rows='',g=function(ok,mid){return ok?'<span class="ss-good">Right</span>':mid?'<span class="ss-mid">Close</span>':'<span class="ss-bad">Check</span>'};
   var uv=+q('#dc-v'),dv=Math.abs(uv-A.vc);rows+='<tr><td>Vertical CDR</td><td>'+uv.toFixed(2)+'</td><td>'+A.vc.toFixed(2)+'</td><td>'+g(dv<=0.1,dv<=0.2)+'</td></tr>';
   rows+='<tr><td>Disc size</td><td>'+(q('#dc-s')||'–')+'</td><td>'+A.size+'</td><td>'+g(q('#dc-s')===A.size)+'</td></tr>';
   var adj=function(a,b){var i=SN.indexOf(a),j=SN.indexOf(b);return i>=0&&(Math.abs(i-j)===1||Math.abs(i-j)===7)};
   rows+='<tr><td>Narrowest rim</td><td>'+(q('#dc-n')||'–')+'</td><td>'+A.sec+'</td><td>'+g(q('#dc-n')===A.sec,adj(q('#dc-n'),A.sec))+'</td></tr>';
   rows+='<tr><td>ISNT kept</td><td>'+(q('#dc-i')===''?'–':q('#dc-i')==='1'?'Yes':'No')+'</td><td>'+(A.isnt?'Yes':'No')+'</td><td>'+g(q('#dc-i')===(A.isnt?'1':'0'))+'</td></tr>';
   var sg=['notch','haem','ppa'],nm={notch:'Notch',haem:'Disc haemorrhage',ppa:'Beta-zone PPA'},us=[],ks=[];sg.forEach(function(k){if(pan.querySelector('[data-k='+k+']').getAttribute('aria-pressed')==='true')us.push(nm[k]);if(cur[k])ks.push(nm[k])});
   rows+='<tr><td>Signs</td><td>'+(us.join(', ')||'none')+'</td><td>'+(ks.join(', ')||'none')+'</td><td>'+g(us.join()===ks.join())+'</td></tr>';
   var ud=+q('#dc-d');rows+='<tr><td>DDLS</td><td>'+(ud||'–')+'</td><td>'+A.ddls+'</td><td>'+g(ud===A.ddls,Math.abs(ud-A.ddls)===1)+'</td></tr>';
   var IM=['Within normal limits','Large disc, physiological cup','Glaucoma suspect','Glaucomatous optic neuropathy'],um=q('#dc-m'),ok=um!==''&&+um===cur.imp;
   rows+='<tr><td>Impression</td><td>'+(um===''?'–':IM[+um])+'</td><td>'+IM[cur.imp]+'</td><td>'+g(ok)+'</td></tr>';score.n++;if(ok)score.good++;
   pan.querySelector('#dc-fb').innerHTML='<div class="ss-fb '+(ok?'ok':'warn')+'"><table class="ss-t"><tr><th></th><th>You</th><th>Key</th><th></th></tr>'+rows+'</table>'+cur.tip+' Narrowest rim-disc ratio about '+A.min.toFixed(2)+(A.zero?' (rim absent over about '+A.zero+'°)':'')+'.</div>';
   figs.querySelector('#dc-fig').innerHTML=draw(cur,1);sc()}
  next()};


 M.quiz=function(root,Q,t){css();var w=el('div',{'class':'ss'});root.appendChild(w);quiz(w,Q,t)};
 return M;
})();
