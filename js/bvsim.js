/* RPC Rounds binocular vision and refraction simulators: teaching models (not physical simulations).
   Original drawings and code. One file for seven modules; each page calls one BVSIM.<module>(root).
   Modules: maddox, worth, stereo, synopt, duochrome, jcc, prism. */
var BVSIM=(function(){
 var CSS='.ss{font-size:16px;color:#1b2a3a}.ss *{box-sizing:border-box}'
 +'.ss .ss-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.ss-wrap>*{min-width:0}.ss select{max-width:100%}@media(min-width:900px){.ss .ss-wrap{grid-template-columns:minmax(300px,480px) 1fr}}'
 +'.ss canvas{width:100%;height:auto;border-radius:12px;background:#0c0f14;display:block;touch-action:none}'
 +'.ss .ss-panel{border:1px solid #d5e3f3;border-radius:10px;padding:10px 12px;background:#fff}'
 +'.ss .ss-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}'
 +'.ss .ss-row>label{font-size:14px;font-weight:600;min-width:120px}'
 +'.ss .ss-b{border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:16px;padding:5px 12px;font-size:13.5px;cursor:pointer;line-height:1.3}'
 +'.ss .ss-b.pri{background:#1D4E89;color:#fff}.ss .ss-b:disabled{opacity:.45;cursor:default}'
 +'.ss .ss-b[aria-pressed=true]{background:#1D4E89;color:#fff}'
 +'.ss .ss-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.ss .ss-tabs .ss-b{font-size:14.5px;padding:7px 14px;font-weight:600}'
 +'.ss .ss-meta{font-size:13px;color:#5f6b7a}.ss .ss-h{font-weight:700;font-size:15px;margin:2px 0 6px}'
 +'.ss .ss-case{background:#f6f9fd;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:0 8px 8px 0;margin:0 0 8px;font-size:15px}'
 +'.ss .ss-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px;margin:0 0 12px}'
 +'.ss .ss-item{text-align:left;border:1px solid #d5e3f3;background:#fff;border-radius:8px;padding:7px 10px;font-size:13.5px;cursor:pointer;color:#1b2a3a}'
 +'.ss .ss-item[aria-current=true]{border-color:#1D4E89;background:#eef4fb;font-weight:600}'
 +'.ss .ss-fb{border-radius:8px;padding:8px 12px;margin:8px 0;font-size:14.5px}.ss .ss-fb.ok{background:#E8F5E9;border:1px solid #2E7D32}'
 +'.ss .ss-fb.no{background:#FDECEA;border:1px solid #C62828}.ss .ss-fb.warn{background:#FFF8E1;border:1px solid #F9A825}.ss .ss-fb.info{background:#f6f9fd;border:1px solid #c9d6e6}'
 +'.ss table.ss-t{border-collapse:collapse;font-size:14px;margin:6px 0;width:100%}.ss table.ss-t td,.ss table.ss-t th{border:1px solid #d5e3f3;padding:4px 8px;text-align:left}'
 +'.ss input[type=range]{flex:1;min-width:140px}.ss select,.ss input[type=number]{border:1px solid #c9d6e6;border-radius:6px;padding:4px 6px;font-size:14px;max-width:100%}.ss input[type=number]{width:80px}'
 +'.ss .ss-val{min-width:120px;font-weight:700;color:#1D4E89;font-variant-numeric:tabular-nums}'
 +'.ss .ss-say{background:#fffbe8;border:1px solid #e8d48a;border-radius:8px;padding:8px 12px;margin:8px 0;font-size:15px}'
 +'.ss .ss-say:before{content:"Patient: ";font-weight:700;color:#7a5b00}'
 +'.ss .ss-opts{display:grid;gap:6px;margin:6px 0}.ss .ss-opt{text-align:left;border:1px solid #c9d6e6;background:#fff;border-radius:8px;padding:8px 12px;font-size:15px;cursor:pointer;color:#1b2a3a}'
 +'.ss .ss-opt.ok{border-color:#2E7D32;background:#E8F5E9;color:#1B5E20;font-weight:600}.ss .ss-opt.no{border-color:#C62828;background:#FDECEA;color:#8E1B1B}'
 +'.ss .ss-hide{display:none}'
 +'[data-theme=dark] .ss{color:#e8edf3}[data-theme=dark] .ss .ss-panel,[data-theme=dark] .ss .ss-item,[data-theme=dark] .ss .ss-opt{background:#1d2430;color:#e8edf3;border-color:#3a4a5e}'
 +'[data-theme=dark] .ss .ss-case,[data-theme=dark] .ss .ss-fb.info{background:#1a2230;color:#e8edf3}[data-theme=dark] .ss .ss-say{background:#2a2614;color:#f3ead0}';
 function el(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
 function css(){if(document.getElementById('bv-css'))return;var s=document.createElement('style');s.id='bv-css';s.textContent=CSS;document.head.appendChild(s)}
 function canvas(root,w,h){var c=el('canvas');var r=Math.min(2,window.devicePixelRatio||1);c.width=w*r;c.height=h*r;c.style.aspectRatio=w+'/'+h;var x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);root.appendChild(c);return {c:c,x:x,w:w,h:h}}
 function clear(cv,col){var x=cv.x;x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=col||'#0c0f14';x.fillRect(0,0,cv.c.width,cv.c.height);x.restore()}
 function fb(box,cls,html){box.innerHTML='<div class="ss-fb '+cls+'">'+html+'</div>'}
 function clamp(v,a,b){return v<a?a:v>b?b:v}
 function btn(txt,cls){return el('button',{'class':'ss-b'+(cls?' '+cls:''),type:'button'},txt)}
 function row(parent,label){var r=el('div',{'class':'ss-row'});if(label!=null)r.appendChild(el('label',null,label));parent.appendChild(r);return r}
 /* slider: returns {inp,val,get,set} */
 function slider(parent,label,min,max,step,v,fmt,on){var r=row(parent,label);var i=el('input',{type:'range',min:min,max:max,step:step,value:v,'aria-label':label.replace(/<[^>]+>/g,'')});var o=el('span',{'class':'ss-val'});r.appendChild(i);r.appendChild(o);
  function upd(){o.innerHTML=fmt(+i.value)}i.addEventListener('input',function(){upd();on&&on()});upd();
  return {inp:i,row:r,get:function(){return +i.value},set:function(n){i.value=n;upd()},upd:upd}}
 /* segmented choice: returns {get,set} */
 function seg(parent,label,opts,v,on){var r=row(parent,label);var bs=[],cur=v;opts.forEach(function(o){var b=btn(o[1]);b.setAttribute('aria-pressed',o[0]===v?'true':'false');b.onclick=function(){set(o[0]);on&&on()};bs.push([o[0],b]);r.appendChild(b)});
  function set(n){cur=n;bs.forEach(function(p){p[1].setAttribute('aria-pressed',p[0]===n?'true':'false')})}
  return {get:function(){return cur},set:set,row:r}}
 function select(parent,label,opts,on){var r=row(parent,label);var s=el('select',{'aria-label':label});opts.forEach(function(o){s.appendChild(el('option',{value:o[0]},o[1]))});s.onchange=function(){on&&on()};r.appendChild(s);return s}
 function tabs(root,list){var bar=el('div',{'class':'ss-tabs',role:'tablist'});root.appendChild(bar);var panes=[];
  list.forEach(function(t,k){var b=btn(t[0]);b.setAttribute('role','tab');bar.appendChild(b);var p=el('div');root.appendChild(p);panes.push([b,p,t[1],false]);b.onclick=function(){show(k)}});
  function show(k){panes.forEach(function(p,j){p[0].setAttribute('aria-pressed',j===k?'true':'false');p[1].style.display=j===k?'':'none';if(j===k&&!p[3]){p[3]=true;p[2](p[1])}})}
  show(0);return show}
 /* list of cases: returns setter */
 function caseList(parent,cases,on){var l=el('div',{'class':'ss-list'});parent.appendChild(l);var items=[];
  cases.forEach(function(c,k){var b=el('button',{'class':'ss-item',type:'button'},(k+1)+'. '+c.t);b.onclick=function(){pick(k)};items.push(b);l.appendChild(b)});
  function pick(k){items.forEach(function(b,j){b.setAttribute('aria-current',j===k?'true':'false')});on(cases[k],k)}
  return pick}
 /* single-best-answer drill; q.draw(cv) optional picture */
 function quiz(root,Q,title,W,H){
  var i=0,score=0,box=el('div',{'class':'ss-panel'});root.appendChild(box);
  function show(){if(i>=Q.length){box.innerHTML='<div class="ss-h">'+title+': done</div><p>Score: <b>'+score+' / '+Q.length+'</b></p>';var r=btn('Start again','pri');r.onclick=function(){i=0;score=0;show()};box.appendChild(r);return}
   var q=Q[i];box.innerHTML='<div class="ss-meta">'+title+' · question '+(i+1)+' of '+Q.length+'</div>';
   if(q.draw){var w=el('div');w.style.maxWidth='480px';box.appendChild(w);var cv=canvas(w,W||480,H||300);q.draw(cv)}
   box.appendChild(el('p',{'class':'ss-h'},q.q));
   var o=el('div',{'class':'ss-opts'});box.appendChild(o);var f=el('div');box.appendChild(f);var done=false;
   var ord=q.o.map(function(_,k){return k});var rest=ord.filter(function(k){return k!==q.a});ord=rest.slice();ord.splice((i*3+1)%(q.o.length),0,q.a);var cb=null;
   ord.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},q.o[k]);if(k===q.a)cb=b;b.onclick=function(){if(done)return;done=true;if(k===q.a){score++;b.classList.add('ok')}else{b.classList.add('no');cb.classList.add('ok')}
     fb(f,k===q.a?'ok':'no',(k===q.a?'<b>Correct.</b> ':'<b>Not quite.</b> ')+q.e);var n=btn(i+1<Q.length?'Next question':'See score','pri');n.onclick=function(){i++;show()};f.appendChild(n)};o.appendChild(b)})}
  show()}
 /* text drawn with a soft blur made from shifted copies (works in every browser) */
 function blurText(x,t,cx,cy,r,col,ang,stretch){x.fillStyle=col;if(r<0.35){x.globalAlpha=1;x.fillText(t,cx,cy);return}
  var n=14,a0=ang||0,s=stretch==null?1:stretch;x.globalAlpha=0.22;x.fillText(t,cx,cy);
  for(var k=0;k<n;k++){var th=k*2*Math.PI/n;for(var q=1;q<=2;q++){var rr=r*q/2;var u=Math.cos(th)*rr,v=Math.sin(th)*rr*s;var dx=u*Math.cos(a0)-v*Math.sin(a0),dy=u*Math.sin(a0)+v*Math.cos(a0);x.globalAlpha=0.11/q*1.4;x.fillText(t,cx+dx,cy+dy)}}x.globalAlpha=1}
 function fmtD(v){return (v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(2)+' D'}
 function rnd(a){return a[Math.floor(Math.random()*a.length)]}
 var M={};

 /* ---------- NPA, NPC and accommodation ---------- */
 function recBox(pan,names){var o={},r=el('div',{'class':'ss-row'});pan.appendChild(r);var v=el('div',{'class':'ss-meta'});pan.appendChild(v);
  function show(){v.innerHTML='Recorded: '+names.map(function(n){return n[1]+' '+(o[n[0]]==null?'—':o[n[0]])}).join(' · ')}
  return {row:r,o:o,show:show,add:function(k,lab,get){var b=btn(lab);b.onclick=function(){o[k]=get();show()};r.appendChild(b)}}}
 M.accom=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function make(p,P,hidden,onCheck){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,260);
   l.appendChild(el('p',{'class':'ss-meta'},'Seen from above: the target on an RAF rule, moving towards the patient’s nose. Distances from the spectacle plane.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
   var mode=seg(pan,'Test',[['npa','NPA: one eye, small print'],['npc','NPC: both eyes, single target']],'npa',function(){broken=false;draw()});
   var d=slider(pan,'Target distance',4,50,0.5,40,function(v){return v.toFixed(1)+' cm'},draw);
   var say=el('div',{'class':'ss-say'});pan.appendChild(say);var broken=false;
   var R=recBox(pan,[['npa','NPA'],['brk','NPC break'],['rec','NPC recovery']]);R.add('npa','Record NPA here',function(){return d.get().toFixed(1)+' cm'});R.add('brk','Record NPC break here',function(){return d.get().toFixed(1)+' cm'});R.add('rec','Record NPC recovery here',function(){return d.get().toFixed(1)+' cm'});R.show();
   var ex=el('div');pan.appendChild(ex);
   function draw(){var x=cv.x,D=d.get(),m=mode.get(),npa=100/P.amp;if(m==='npc'){if(D<P.brk)broken=true;if(broken&&D>P.rec)broken=false}
    clear(cv,'#f4f6f9');var ey=210,ex1=200,ex2=280;x.fillStyle='#e8c39e';x.beginPath();x.ellipse(240,235,90,40,0,Math.PI,0);x.fill();
    var ty=ey-D*3.6;x.strokeStyle='#9aa7b6';x.beginPath();x.moveTo(240,ey);x.lineTo(240,20);x.stroke();for(var c=0;c<=50;c+=5){var yy=ey-c*3.6;x.beginPath();x.moveTo(234,yy);x.lineTo(246,yy);x.stroke();x.fillStyle='#5f6b7a';x.font='10px system-ui';x.textAlign='left';x.fillText(c,250,yy+3)}
    x.fillStyle='#1D4E89';x.fillRect(226,ty-6,28,12);
    [[ex1,'R'],[ex2,'L']].forEach(function(e){var cover=m==='npa'&&e[1]==='L';var aim=Math.atan2(240-e[0],ey-ty);if(m==='npc'&&broken&&e[1]==='L')aim=0.05;
     x.fillStyle='#fff';x.beginPath();x.arc(e[0],ey,16,0,7);x.fill();x.strokeStyle='#8a6a4f';x.stroke();x.fillStyle='#5a3b1f';x.beginPath();x.arc(e[0]+Math.sin(aim)*10,ey-Math.cos(aim)*10,6,0,7);x.fill();
     if(cover){x.fillStyle='#333';x.fillRect(e[0]-22,ey-34,44,10)}
     if(!cover&&!(m==='npc'&&broken&&e[1]==='L')){x.strokeStyle='rgba(29,78,137,.35)';x.setLineDash([3,4]);x.beginPath();x.moveTo(e[0],ey);x.lineTo(240,ty);x.stroke();x.setLineDash([])}});
    var t;if(m==='npa'){t=D<npa-0.8?'It’s blurred, I can’t make it clear.':D<npa+0.5?'It’s just starting to blur.':'The print is clear.'}
    else{t=broken?'I see two now.':D<P.brk+1.5?'Still one, but it’s an effort.':'One target, single.'}say.textContent=t;
    var a=P.age;ex.innerHTML='<p class="ss-meta" style="margin:6px 0 0">Amplitude (D) = 100 ÷ NPA (cm). Hofstetter for age '+a+': minimum '+Math.max(0,15-0.25*a).toFixed(1)+' D, average '+Math.max(0,18.5-0.3*a).toFixed(1)+' D, maximum '+Math.max(0,25-0.4*a).toFixed(1)+' D. NPC break further than about 6–10 cm is receded (5 cm or more counts as abnormal in concussion screening). Push-up usually overestimates the amplitude a little.</p>'+(hidden?'':'<p class="ss-meta" style="margin:4px 0 0">Hidden: amplitude '+P.amp+' D (NPA '+npa.toFixed(1)+' cm), NPC break '+P.brk+' cm, recovery '+P.rec+' cm.</p>')}
   draw();if(onCheck){var b=btn('Check my findings','pri');pan.appendChild(b);var r=el('div');pan.appendChild(r);b.onclick=function(){onCheck(R.o,r)}}}
  var C=[{t:'School check',h:'Girl, 10; no symptoms.',age:10,amp:14,brk:5,rec:7,a:0},
   {t:'Reading glasses?',h:'Accountant, 41; small print is hard in the evening.',age:41,amp:4,brk:7,rec:9,a:1},
   {t:'Headaches with study',h:'Student, 20; words float after 15 minutes of reading.',age:20,amp:10,brk:14,rec:19,a:2},
   {t:'Blur after near work',h:'Boy, 12; distance vision 6/6, blur when copying from the board after reading.',age:12,amp:6,brk:7,rec:9,a:3},
   {t:'After a concussion',h:'Rugby player, 16; head injury 3 weeks ago; headaches and dizziness reading.',age:16,amp:7,brk:9,rec:12,a:4}];
  var OPTS=['Normal for age','Presbyopia (amplitude low for age, normal NPC)','Convergence insufficiency (receded NPC, normal amplitude)','Accommodative insufficiency (amplitude below the minimum for age)','Convergence and accommodative problems after concussion'];
  tabs(W,[['Explore (answer shown)',function(p){p.appendChild(el('p',null,'Move the target in until the print blurs (NPA, one eye) or the target doubles (NPC, both eyes); then move it back out for the NPC recovery.'));make(p,{age:20,amp:10,brk:7,rec:9},false)}],
   ['Practise: 5 patients',function(p){p.appendChild(el('p',null,'Record the NPA, the NPC break and recovery, then choose the diagnosis.'));var area=el('div');
    caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));var q=el('div',{'class':'ss-opts'}),ch=-1;
     make(area,c,true,function(o,r){var npa=100/c.amp,got=parseFloat(o.npa),gb=parseFloat(o.brk),gr=parseFloat(o.rec);var ok1=Math.abs(got-npa)<=1.5,ok2=Math.abs(gb-c.brk)<=1.5,ok3=Math.abs(gr-c.rec)<=1.5,ok4=ch===c.a;
      fb(r,ok1&&ok2&&ok3&&ok4?'ok':'warn','NPA '+(ok1?'✔':'✘')+' (answer '+npa.toFixed(1)+' cm = '+c.amp+' D), NPC break '+(ok2?'✔':'✘')+' ('+c.brk+' cm), recovery '+(ok3?'✔':'✘')+' ('+c.rec+' cm), diagnosis '+(ok4?'✔':'✘ ('+OPTS[c.a]+')')+'. Hofstetter minimum for age '+c.age+': '+Math.max(0,15-0.25*c.age).toFixed(1)+' D.')});
     area.appendChild(el('div',{'class':'ss-h'},'Diagnosis'));area.appendChild(q);OPTS.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){ch=k;[].forEach.call(q.children,function(z){z.style.outline=''});b.style.outline='3px solid #1D4E89'};q.appendChild(b)})});p.appendChild(area)}],
   ['Minus lens method',function(p){p.appendChild(el('p',null,'Target at 40 cm (2.50 D of demand), one eye. Add minus in 0.25 D steps until the print stays blurred. Amplitude = total minus added + 2.50 D. This avoids the size cue of push-up and usually gives a value 1–2 D lower.'));
    var pan=el('div',{'class':'ss-panel'});p.appendChild(pan);var amp=9;var age=select(pan,'Patient',[['9','Age 25'],['3','Age 45'],['14','Age 8']],function(){amp=+age.value;go()});
    var m=slider(pan,'Minus added',-12,0,0.25,0,function(v){return fmtD(v)},go);var say=el('div',{'class':'ss-say'});pan.appendChild(say);var rs=el('div',{'class':'ss-meta'});pan.appendChild(rs);
    function go(){var dem=2.5-m.get();say.textContent=dem>amp+0.12?'It’s stayed blurred.':dem>amp-0.4?'It blurs, then clears with effort.':'Clear.';rs.textContent='Total demand now: '+dem.toFixed(2)+' D (2.50 D for 40 cm + '+(-m.get()).toFixed(2)+' D of minus).'}go()}]]);
 };
 /* ---------- Fusional reserves ---------- */
 M.fusion=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var NORM='<table class="ss-t"><tr><th>Morgan’s expected values (Δ)</th><th>Blur</th><th>Break</th><th>Recovery</th></tr><tr><td>Distance base in</td><td>none</td><td>7</td><td>4</td></tr><tr><td>Distance base out</td><td>9</td><td>19</td><td>10</td></tr><tr><td>Near base in</td><td>13</td><td>21</td><td>13</td></tr><tr><td>Near base out</td><td>17</td><td>21</td><td>11</td></tr></table><p class="ss-meta">Vertical reserves are only about 2–4Δ. Values vary with the method (prism bar or rotary prism, step or smooth) and the target.</p>';
  function make(p,P,hidden,onCheck){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,240);
   l.appendChild(el('p',{'class':'ss-meta'},'Patient’s view of a column of letters through the prism (one eye’s image shown in red when it breaks).'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var dir=seg(pan,'Prism base',[['BO','Out (convergence)'],['BI','In (divergence)']],'BO',function(){pr.set(0);broken=false;draw()});
   var pr=slider(pan,'Prism',0,45,1,0,function(v){return v+'Δ'},draw);var broken=false;var say=el('div',{'class':'ss-say'});pan.appendChild(say);
   var keys=[['BOb','BO blur'],['BOk','BO break'],['BOr','BO recovery'],['BIb','BI blur'],['BIk','BI break'],['BIr','BI recovery']];var R=recBox(pan,keys);
   R.add('b','Blur here',function(){var k=dir.get()+'b';R.o[k]=pr.get()+'Δ';return R.o.b=null});R.add('k','Break here',function(){R.o[dir.get()+'k']=pr.get()+'Δ';return null});R.add('r','Recovery here',function(){R.o[dir.get()+'r']=pr.get()+'Δ';return null});
   var nb=btn('No blur (record "none")');nb.onclick=function(){R.o[dir.get()+'b']='none';R.show()};R.row.appendChild(nb);R.show();
   var ex=el('div');pan.appendChild(ex);
   function draw(){var x=cv.x,D=dir.get(),v=pr.get(),T=P[D];if(v>=T[1])broken=true;if(broken&&v<=T[2])broken=false;var blur=T[0]&&v>=T[0]&&!broken;
    clear(cv,'#fff');x.textAlign='center';x.textBaseline='middle';x.font='bold 22px Georgia,serif';var col=['T','O','Z','L','P'];
    function column(cx,c,b){col.forEach(function(ch,i){blurText(x,ch,cx,40+i*40,b,c)})}
    if(broken){var sep=40+Math.min(80,(v-T[1])*4);column(240-sep,'#111',0);column(240+sep,'rgba(200,30,30,.9)',0)}else column(240,'#111',blur?4:0);
    say.textContent=broken?'Two columns of letters.':blur?'Single, but blurred.':'Single and clear.';
    ex.innerHTML=(hidden?'':'<p class="ss-meta" style="margin:6px 0 0">Hidden: BO '+(P.BO[0]||'x')+'/'+P.BO[1]+'/'+P.BO[2]+', BI '+(P.BI[0]||'x')+'/'+P.BI[1]+'/'+P.BI[2]+' (blur/break/recovery). Phoria: '+(P.ph>0?P.ph+'Δ eso':P.ph<0?(-P.ph)+'Δ exo':'ortho')+'.</p>')+'<p class="ss-meta" style="margin:4px 0 0">Increase the prism slowly (about 1–2Δ per second) until the patient reports blur, then doubling (break); then reduce until single again (recovery). Watch for one eye drifting: some patients suppress instead of reporting doubling.</p>'}
   draw();if(onCheck){var b=btn('Check and analyse','pri');pan.appendChild(b);var r=el('div');pan.appendChild(r);b.onclick=function(){onCheck(R.o,r)}}}
  var C=[{t:'Comfortable reader',h:'Student, 22, at near (40 cm); phoria 3Δ exo.',ph:-3,BO:[17,22,11],BI:[13,21,13],a:'pass'},
   {t:'Convergence insufficiency',h:'Student, 19, at near; phoria 12Δ exo; symptoms after 15 minutes of reading.',ph:-12,BO:[8,12,4],BI:[14,22,14],a:'fail'},
   {t:'Esophoria at near',h:'Clerk, 30, at near; phoria 8Δ eso; eye strain.',ph:8,BO:[18,24,12],BI:[0,8,4],a:'fail'},
   {t:'Distance, no symptoms',h:'Driver, 35, at 6 m; phoria 1Δ exo.',ph:-1,BO:[9,19,10],BI:[0,7,4],a:'pass'}];
  tabs(W,[['Explore (answer shown)',function(p){p.appendChild(el('p',null,'Measure base-out and base-in reserves. Normal values are below.'));make(p,{ph:-3,BO:[17,22,11],BI:[13,21,13]},false);p.appendChild(el('div',null,NORM))}],
   ['Practise: 4 patients',function(p){p.appendChild(el('p',null,'Measure blur, break and recovery in both directions, then check Sheard’s criterion: the reserve opposing the phoria (base out for exo, base in for eso; use the blur, or the break if there is no blur) should be at least twice the phoria.'));var area=el('div');
    caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     make(area,c,true,function(o,r){var out=[],ok=0;['BO','BI'].forEach(function(D){['b','k','r'].forEach(function(k,i){var want=c[D][i],g=o[D+k];var gv=g==='none'?0:parseFloat(g);var good=g!=null&&Math.abs(gv-want)<=2;if(good)ok++;out.push(D+' '+['blur','break','recovery'][i]+': '+(g||'—')+' (answer '+(want||'none')+') '+(good?'✔':'✘'))})});
      var ph=Math.abs(c.ph),res=c.ph<0?(c.BO[0]||c.BO[1]):(c.BI[0]||c.BI[1]),pass=c.ph===0||res>=2*ph;var pr=Math.max(0,(2*ph-res)/3);
      fb(r,ok===6?'ok':'warn','<b>'+ok+' of 6 measurements.</b><br>'+out.join('<br>')+'<br><b>Sheard:</b> phoria '+ph+'Δ, compensating reserve '+res+'Δ: '+(pass?'meets Sheard (reserve at least twice the phoria).':'fails Sheard. Prism to meet it: (2 × phoria − reserve) ÷ 3 = '+pr.toFixed(1)+'Δ base '+(c.ph<0?'in':'out')+'; vision therapy to build the reserve is often tried first.'))})});p.appendChild(area);p.appendChild(el('div',null,NORM))}]]);
 };
 /* ---------- Contrast sensitivity (Pelli-Robson style) ---------- */
 M.contrast=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var LV=[];for(var i=0;i<16;i++)LV.push(+(i*0.15).toFixed(2));
  function tri(cv,lv,seed,blur){var x=cv.x;clear(cv,'#fff');var C=Math.pow(10,-lv),g=Math.round(255*(1-C));x.textAlign='center';x.textBaseline='middle';x.font='bold 64px Arial,sans-serif';var t=letters(3,seed).split(' ');
   t.forEach(function(ch,k){blurText(x,ch,120+k*120,110,blur||0,'rgb('+g+','+g+','+g+')')});x.fillStyle='#9aa7b6';x.font='12px system-ui';x.fillText('Triplet at log contrast sensitivity '+lv.toFixed(2)+' (contrast '+(C*100).toFixed(C<0.1?1:0)+'%)',240,200);return t}
  tabs(W,[['Practise: 6 patients',function(p){p.appendChild(el('p',null,'Show the triplets in order, from high contrast down. The score is the faintest triplet with at least 2 of 3 letters right. A screen cannot show the faintest levels accurately: this teaches the method, not a real test.'));
   var C=[{t:'Healthy adult',h:'Woman, 35; vision 6/6.',cs:1.80,a:0},{t:'Early cataract',h:'Man, 66; vision 6/6, glare at night, "everything looks washed out".',cs:1.35,a:1},{t:'After optic neuritis',h:'Woman, 28; vision recovered to 6/6 after left optic neuritis; still "dim".',cs:1.20,a:1},
    {t:'Glaucoma',h:'Man, 70; advanced glaucoma, vision 6/9.',cs:0.95,a:2},{t:'Healthy older adult',h:'Man, 72; pseudophakic, vision 6/6.',cs:1.65,a:0},{t:'Diabetic macular oedema',h:'Woman, 58; vision 6/12.',cs:1.05,a:2}];
   var O=['Normal for age','Reduced contrast sensitivity despite good acuity','Markedly reduced: expect trouble with daily tasks (faces, steps, driving at dusk)'];
   var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));var w=el('div');w.style.maxWidth='520px';area.appendChild(w);var cv=canvas(w,480,220);
    var pan=el('div',{'class':'ss-panel'});area.appendChild(pan);var lv=slider(pan,'Triplet',0,2.25,0.15,0,function(v){return 'log CS '+v.toFixed(2)},show);var say=el('div',{'class':'ss-say'});pan.appendChild(say);
    function show(){var L=lv.get(),t=tri(cv,L,Math.round(L*100)+7);var n=L<=c.cs-0.08?3:L<=c.cs+0.02?2:L<=c.cs+0.1?(Math.random()<0.5?1:0):0;var out=t.map(function(ch,k){return k<n?ch:(n===0&&k>0?'?':LET[(LET.indexOf(ch)+3)%LET.length])});
     say.textContent=n===0?'I can’t see anything there.':'"'+out.join(' ')+'"'+' ('+n+' of 3 right)'}
    show();var rec=select(pan,'Score (faintest triplet with 2 of 3)',LV.map(function(v){return [v,v.toFixed(2)]}));var q=el('div',{'class':'ss-opts'});pan.appendChild(q);var ch=-1;
    O.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){ch=k;[].forEach.call(q.children,function(z){z.style.outline=''});b.style.outline='3px solid #1D4E89'};q.appendChild(b)});
    var r=el('div'),go=btn('Check','pri');pan.appendChild(go);pan.appendChild(r);go.onclick=function(){var want=LV.filter(function(v){return v<=c.cs+0.02}).pop();var ok1=Math.abs(+rec.value-want)<0.01,ok2=ch===c.a;
     fb(r,ok1&&ok2?'ok':'warn','Score '+(ok1?'✔':'✘ (answer '+want.toFixed(2)+')')+', interpretation '+(ok2?'✔':'✘ ('+O[c.a]+')')+'. As a guide: about 1.65–2.0 is normal in adults (a little lower over 60); below about 1.5 is reduced; below about 1.0 means a real handicap in daily life. Early cataract and recovered optic neuritis often keep 6/6 acuity but lose contrast.')}});p.appendChild(area)}]]);
 };
 /* ---------- Visual acuity charts ---------- */
 M.acuity=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var ROWS=[];for(var l=1.0;l>-0.31;l-=0.1)ROWS.push(Math.round(l*10)/10);
  function make(p,P,onCheck){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,420);
   l.appendChild(el('p',{'class':'ss-meta'},'A logMAR chart (5 letters a row, each row 0.1 log units smaller). Tap a row to point to it. Original layout; not to scale on screen.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var dist=seg(pan,'Test distance',[[4,'4 m (standard)'],[1,'1 m']],4,draw);var cur=0;var say=el('div',{'class':'ss-say'});pan.appendChild(say);var tally=el('div',{'class':'ss-meta'});pan.appendChild(tally);var read={};
   function rowRead(i){var lg=ROWS[i]+(dist.get()===1?0.6:0);var d=lg-P.va;if(d>=0.05)return 5;if(d>=-0.05)return P.part;return d>=-0.15?(P.part>2?1:0):0}
   function draw(){var x=cv.x;clear(cv,'#fff');x.textAlign='center';x.textBaseline='middle';var y=16;ROWS.forEach(function(lg,i){var fs=Math.max(6,56*Math.pow(10,lg-1));y+=fs/2+2;
     if(i===cur){x.fillStyle='rgba(29,78,137,.12)';x.fillRect(20,y-fs/2-3,440,fs+6)}x.fillStyle='#111';x.font='bold '+fs+'px Arial,sans-serif';x.fillText(letters(5,i*11+3),240,y);x.fillStyle='#9aa7b6';x.font='10px system-ui';x.fillText(lg.toFixed(1),455,y);y+=fs/2+6});}
   cv.c.addEventListener('click',function(e){var b=cv.c.getBoundingClientRect(),py=(e.clientY-b.top)*cv.h/b.height;var y=16,best=0;ROWS.forEach(function(lg,i){var fs=Math.max(6,56*Math.pow(10,lg-1));y+=fs/2+2;if(py>y-fs/2-4)best=i;y+=fs/2+6});cur=best;ask()});
   var nav=el('div',{'class':'ss-row'});pan.appendChild(nav);var up=btn('Row up'),dn=btn('Row down'),rd=btn('Read this row','pri');nav.appendChild(up);nav.appendChild(dn);nav.appendChild(rd);
   up.onclick=function(){cur=Math.max(0,cur-1);draw()};dn.onclick=function(){cur=Math.min(ROWS.length-1,cur+1);draw()};rd.onclick=ask;
   function ask(){draw();var n=rowRead(cur),t=letters(5,cur*11+3).split(' ');read[cur]=n;var said=t.map(function(c,k){return k<n?c:(k===n?'?':'')}).filter(function(z){return z!==''}).join(' ');
    say.textContent=n===5?'"'+t.join(' ')+'" (all 5 right)':n===0?'"I can’t read any of those."':'"'+said+'" ('+n+' of 5 right)';
    var tot=0,i;for(i=0;i<ROWS.length;i++){if(read[i]==null&&i<cur)tot+=5;else tot+=read[i]||0}tally.textContent='Letters counted so far (rows above the first one read count as all correct): '+tot}
   draw();if(onCheck){var f=el('div',{'class':'ss-panel'});p.appendChild(f);f.appendChild(el('div',{'class':'ss-h'},'Record the acuity'));
    var lr=row(f,'logMAR');var li=el('input',{type:'number',step:0.02,value:0.2,'aria-label':'logMAR'});lr.appendChild(li);
    var sn=select(f,'Snellen equivalent',['6/60','6/36','6/24','6/18','6/12','6/9','6/7.5','6/6','6/5'].map(function(s){return [s,s]}));var r=el('div'),b=btn('Check','pri');f.appendChild(b);f.appendChild(r);b.onclick=function(){onCheck(+li.value,sn.value,dist.get(),r)}}}
  function score(P){var n=0,off=P.va>1.05?0.6:0;ROWS.forEach(function(lg){var d=lg+off-P.va;n+=d>=0.05?5:d>=-0.05?P.part:0});return Math.round((1.1-0.02*n+off)*100)/100}
  var C=[{t:'Healthy adult',h:'Man, 30.',va:-0.1,part:3},{t:'Mild cataract',h:'Woman, 64.',va:0.2,part:2},{t:'Amblyopic eye',h:'Boy, 9, right eye.',va:0.5,part:4},{t:'Macular hole',h:'Woman, 70, left eye.',va:0.8,part:1},{t:'Very poor vision',h:'Man, 75, wet AMD. Try 1 m if he cannot read the top row at 4 m.',va:1.3,part:2}];
  tabs(W,[['Practise: score a logMAR chart',function(p){p.appendChild(el('p',null,'Ask the patient to read down the chart until they get most of a row wrong. Score letter by letter: each letter is worth 0.02 log units, so logMAR = 1.10 − 0.02 × letters read (for a chart that starts at 1.0). At 1 m the letters look 4 times larger: add 0.6 to the score.'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));make(area,c,function(v,s,dd,r){var want=score(c),sw=snellen(Math.round(want*10)/10);var ok1=Math.abs(v-want)<0.021,ok2=c.va>1?true:s===sw;
      fb(r,ok1&&ok2?'ok':'warn','logMAR '+(ok1?'✔':'✘')+' (answer '+want.toFixed(2)+(c.va>1?', measured at 1 m':'')+'); Snellen '+(c.va>1?'(worse than 6/60: record as logMAR, or as 1/60 to 3/60 at the distance used)':(ok2?'✔':'✘')+' (nearest line '+sw+')')+'. Letter scoring is more precise than "6/9 part": every letter counts, and a change of 0.1 logMAR (5 letters) or more is usually taken as a real change.')})});p.appendChild(area)}],
   ['Quick drill',function(p){quiz(p,[{q:'A patient reads all letters to the 0.3 row and 3 letters of the 0.2 row. logMAR?',o:['0.24','0.20','0.30','0.26'],a:0,e:'0.3 − 3 × 0.02 = 0.24.'},
    {q:'6/12 is about which logMAR?',o:['0.3','0.5','0.1','0.2'],a:0,e:'log10(12/6) = 0.30.'},{q:'Testing at 2 m instead of 4 m: what do you add to the logMAR?',o:['+0.3','+0.6','−0.3','Nothing'],a:0,e:'Halving the distance doubles the angle: log10(2) = 0.3 added.'},
    {q:'ETDRS letter score for logMAR 0.0?',o:['85','70','100','55'],a:0,e:'Letter score = 85 − 50 × logMAR, so 0.0 = 85 letters.'},{q:'Why is a logMAR chart better than Snellen for research?',o:['Equal steps and the same number of letters on every row','It uses smaller letters','It is quicker','It needs no lighting standard'],a:0,e:'Proportional spacing and 5 letters per row make each row an equal step, so scores can be averaged and compared.'}],'Acuity drill')}]]);
 };

 /* ---------- Maddox rod, double Maddox rod and Maddox wing ---------- */
 function glowDot(x,cx,cy,r,col){var g=x.createRadialGradient(cx,cy,0,cx,cy,r*4);g.addColorStop(0,col);g.addColorStop(0.25,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r*4,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,r*0.8,0,7);x.fill()}
 function glowLine(x,x1,y1,x2,y2,col,w){x.save();x.lineCap='round';x.strokeStyle=col;x.globalAlpha=0.25;x.lineWidth=w*4;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();x.globalAlpha=0.6;x.lineWidth=w*2;x.stroke();x.globalAlpha=1;x.lineWidth=w;x.strokeStyle='#ffd0d0';if(col!=='#ff2a2a')x.strokeStyle='#fff';x.stroke();x.restore()}
 function hName(h){return Math.abs(h)<0.5?'orthophoria (horizontal)':(h>0?'esophoria ':'exophoria ')+Math.abs(h)+'Δ'}
 function vName(v){return Math.abs(v)<0.5?'no vertical phoria':(v>0?'right hyperphoria ':'left hyperphoria ')+Math.abs(v)+'Δ'}
 function makeRod(parent,st,hidden){
  var wrap=el('div',{'class':'ss-wrap'});parent.appendChild(wrap);var left=el('div');wrap.appendChild(left);var cv=canvas(left,480,320);
  left.appendChild(el('p',{'class':'ss-meta'},'What the patient sees at 6 m: the spot light (seen by the eye without the rod) and the red line (seen through the rod).'));
  var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
  pan.appendChild(el('div',{'class':'ss-h'},'Set up the test'));
  var rods=seg(pan,'Rods',[['h','Horizontal (line vertical)'],['v','Vertical (line horizontal)']],'h',draw);
  var eye=seg(pan,'Rod over',[['R','Right eye'],['L','Left eye']],'R',draw);
  pan.appendChild(el('div',{'class':'ss-h'},'Prism in front of the rod eye'));
  var base=seg(pan,'Base',[['BO','Out'],['BI','In'],['BU','Up'],['BD','Down']],'BO',draw);
  var pr=slider(pan,'Strength',0,30,1,0,function(v){return v+'Δ'},draw);
  var dh,dv;if(!hidden){pan.appendChild(el('div',{'class':'ss-h'},'The patient (hidden in Practise)'));
   dh=slider(pan,'Horizontal',-25,25,1,st.H,function(v){return v===0?'ortho':(v>0?'eso ':'exo ')+Math.abs(v)+'Δ'},draw);
   dv=slider(pan,'Vertical',-10,10,1,st.V,function(v){return v===0?'none':(v>0?'R hyper ':'L hyper ')+Math.abs(v)+'Δ'},draw)}
  var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);
  function eff(){var H=dh?dh.get():st.H,V=dv?dv.get():st.V,P=pr.get(),b=base.get(),e=eye.get();
   var h=H-(b==='BO'?P:b==='BI'?-P:0);var c=0;if(b==='BD')c=e==='R'?P:-P;if(b==='BU')c=e==='L'?P:-P;return {H:H,V:V,h:h,v:V-c,side:e==='R'?1:-1}}
  function draw(){var x=cv.x,E=eff(),k=8;clear(cv,'#07090d');
   x.fillStyle='#1a1f28';x.fillRect(0,250,480,70);x.fillStyle='#5f6b7a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Patient’s view',10,18);
   var cx=240,cy=150;
   if(rods.get()==='h'){var lx=clamp(cx+E.h*E.side*k,6,474);glowLine(x,lx,10,lx,310,'#ff2a2a',3)}
   else{var ly=clamp(cy+E.v*E.side*k,6,314);glowLine(x,10,ly,470,ly,'#ff2a2a',3)}
   glowDot(x,cx,cy,5,'rgba(255,255,230,0.9)');
   var t,o=rods.get()==='h'?E.h*E.side:E.v*E.side;
   if(Math.abs(o)<0.5)t='The red line runs straight through the light.';
   else if(rods.get()==='h')t='The red line is to the '+(o>0?'right':'left')+' of the light'+(Math.abs(o)>12?', well away from it.':'.');
   else t='The red line is '+(o>0?'below':'above')+' the light'+(Math.abs(o)>6?', well away from it.':'.');
   say.textContent=t;
   var s='<p class="ss-meta" style="margin:6px 0 0">';
   if(rods.get()==='h')s+='Line on the same side as the rod eye = uncrossed = <b>eso</b>; on the other side = crossed = <b>exo</b>. Add base out for eso, base in for exo, until the line runs through the light.';
   else s+='The rod eye’s line appears <b>below</b> the light when the rod eye is the <b>higher</b> eye (an eye that turns up sees its image lower). Add base down over the higher eye (or base up over the lower eye) until the line runs through the light.';
   s+='</p>';if(!hidden)s+='<p class="ss-meta" style="margin:4px 0 0">Hidden answer: '+hName(E.H)+'; '+vName(E.V)+'. A Maddox rod dissociates the eyes, so it cannot tell a phoria from a tropia: do a cover test.</p>';
   ex.innerHTML=s}
  draw();return {draw:draw,get:eff}}
 function makeDmr(parent,st,hidden){
  var wrap=el('div',{'class':'ss-wrap'});parent.appendChild(wrap);var left=el('div');wrap.appendChild(left);var cv=canvas(left,480,320);
  left.appendChild(el('p',{'class':'ss-meta'},'Red rod over the right eye, white rod over the left, both with the rods vertical, so each eye sees a horizontal line. A small vertical prism keeps the lines apart.'));
  var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
  pan.appendChild(el('div',{'class':'ss-h'},'Turn each rod until its line looks level'));
  function f(v){return v===0?'0° (rod vertical)':Math.abs(v)+'° top '+(v>0?'out (towards the temple)':'in (towards the nose)')}
  var rr=slider(pan,'Right (red) rod',-20,20,1,0,f,draw),rl=slider(pan,'Left (white) rod',-20,20,1,0,f,draw);
  var tr,tl;if(!hidden){pan.appendChild(el('div',{'class':'ss-h'},'The patient (hidden in Practise)'));
   function g(v){return v===0?'none':Math.abs(v)+'° '+(v>0?'excyclotorsion':'incyclotorsion')}
   tr=slider(pan,'Right eye',-15,15,1,st.R||0,g,draw);tl=slider(pan,'Left eye',-15,15,1,st.L||0,g,draw)}
  var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);
  function draw(){var x=cv.x;clear(cv,'#07090d');var R=tr?tr.get():st.R||0,L=tl?tl.get():st.L||0;
   var aR=R-rr.get(),aL=rl.get()-L;// counter-clockwise tilt in the patient's view
   function line(y,a,col){var d=a*Math.PI/180,c=Math.cos(d)*200,s=Math.sin(d)*200;glowLine(x,240-c,y+s,240+c,y-s,col,3)}
   x.fillStyle='#5f6b7a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Patient’s view',10,18);
   x.setLineDash([4,6]);x.strokeStyle='#2c3542';x.lineWidth=1;x.beginPath();x.moveTo(20,120);x.lineTo(460,120);x.moveTo(20,200);x.lineTo(460,200);x.stroke();x.setLineDash([]);
   line(200,aR,'#ff2a2a');line(120,aL,'#ffffff');
   x.fillStyle='#8a96a6';x.textAlign='left';x.fillText('left eye (white)',20,108);x.fillText('right eye (red)',20,228);
   function tilt(a,eye){if(Math.abs(a)<0.5)return 'level';var up=(eye==='R')===(a>0);return 'tilted, '+(up?'higher at the temple end (outer end)':'higher at the nose end (inner end)')}
   say.textContent='Red line: '+tilt(aR,'R')+'. White line: '+tilt(aL,'L')+'.';
   var s='<p class="ss-meta" style="margin:6px 0 0">An excyclotorted eye sees a level line tilted the other way (higher at its outer end). Turn that eye’s rod in the same direction as the torsion, top outwards, until the line is level; the angle turned is the torsion.</p>';
   if(Math.abs(aR)<0.5&&Math.abs(aL)<0.5){var t=function(n,v){return v===0?n+' none':n+' '+Math.abs(v)+'° '+(v>0?'excyclotorsion':'incyclotorsion')};var tot=rr.get()+rl.get();
    s='<div class="ss-fb ok">Both lines level. Reading: '+t('right eye',rr.get())+', '+t('left eye',rl.get())+(tot>0?'; total '+tot+'° excyclotorsion'+(tot>10?' (more than about 10°: think of a bilateral fourth nerve palsy)':''):'')+'.</div>'+s}
   ex.innerHTML=s}
  draw();return {draw:draw}}
 function makeWing(parent,st,hidden){
  var wrap=el('div',{'class':'ss-wrap'});parent.appendChild(wrap);var left=el('div');wrap.appendChild(left);var cv=canvas(left,480,320);
  left.appendChild(el('p',{'class':'ss-meta'},'Maddox wing at 33 cm: the septum lets the right eye see only the arrows and the left eye only the scales. Readings in prism dioptres.'));
  var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
  var lab=seg(pan,'Teaching labels',[[1,'Show'],[0,'Hide']],1,draw);
  pan.appendChild(el('div',{'class':'ss-h'},'Cyclophoria: move the red arrow until it is parallel to the white scale'));
  var turn=slider(pan,'Red arrow',-10,10,1,0,function(v){return v===0?'level':Math.abs(v)+'° '+(v>0?'tail up':'tail down')},draw);
  var dh,dv,dc;if(!hidden){pan.appendChild(el('div',{'class':'ss-h'},'The patient at near (hidden in Practise)'));
   dh=slider(pan,'Horizontal',-20,20,1,st.H,function(v){return v===0?'ortho':(v>0?'eso ':'exo ')+Math.abs(v)+'Δ'},draw);
   dv=slider(pan,'Vertical',-8,8,1,st.V,function(v){return v===0?'none':(v>0?'R hyper ':'L hyper ')+Math.abs(v)+'Δ'},draw);
   dc=slider(pan,'Cyclophoria',-6,6,1,st.C||0,function(v){return v===0?'none':Math.abs(v)+'° '+(v>0?'excyclo':'incyclo')},draw)}
  var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);
  function draw(){var x=cv.x,H=dh?dh.get():st.H,V=dv?dv.get():st.V,C=dc?dc.get():(st.C||0),k=9;clear(cv,'#20252e');
   x.fillStyle='#2b313b';x.fillRect(14,14,452,292);
   var cx=240,sy=96;x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-21*k,sy);x.lineTo(cx+21*k,sy);x.stroke();
   x.font='11px system-ui,sans-serif';x.textAlign='center';
   for(var i=-20;i<=20;i++){var px=cx+i*k,big=i%4===0;x.beginPath();x.moveTo(px,sy);x.lineTo(px,sy-(big?10:5));x.stroke();if(big)x.fillText(Math.abs(i),px,sy-14)}
   var rx=96,ry=196;x.strokeStyle='#ff5050';x.fillStyle='#ff6a6a';x.beginPath();x.moveTo(rx,ry-10*k);x.lineTo(rx,ry+10*k);x.stroke();x.textAlign='right';
   for(var j=-10;j<=10;j++){var py=ry+j*k;var b2=j%2===0;x.beginPath();x.moveTo(rx,py);x.lineTo(rx-(b2?10:5),py);x.stroke();if(b2&&j!==0)x.fillText(Math.abs(j),rx-13,py+4)}x.fillText('0',rx-13,ry+4);
   if(lab.get()){x.font='bold 12px system-ui,sans-serif';x.fillStyle='#9fd3ff';x.textAlign='left';x.fillText('ESO →',cx+120,sy+22);x.textAlign='right';x.fillText('← EXO',cx-120,sy+22);
    x.fillStyle='#ffb0b0';x.textAlign='left';x.fillText('R hyper ↓',rx+8,ry+9*k);x.fillText('L hyper ↑',rx+8,ry-9*k+4)}
   // arrows seen by the right eye
   var ax=clamp(cx+H*k,cx-21*k,cx+21*k);x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(ax,sy+70);x.lineTo(ax,sy+8);x.stroke();x.beginPath();x.moveTo(ax,sy+4);x.lineTo(ax-7,sy+16);x.lineTo(ax+7,sy+16);x.fill();
   var ay=clamp(ry+V*k,ry-10*k,ry+10*k),a=(C-turn.get())*Math.PI/180,L=150;x.save();x.translate(rx+6,ay);x.rotate(-a);x.strokeStyle='#ff4040';x.fillStyle='#ff4040';x.beginPath();x.moveTo(6,0);x.lineTo(L,0);x.stroke();x.beginPath();x.moveTo(0,0);x.lineTo(12,-7);x.lineTo(12,7);x.fill();x.restore();x.lineWidth=1;
   var hv=Math.round(H),vv=Math.round(V);
   say.textContent='The white arrow points to '+(hv===0?'0':Math.abs(hv)+' on the '+(hv>0?'right':'left'))+'. The red arrow points to '+(vv===0?'0':Math.abs(vv)+(vv>0?' below':' above')+' zero')+(Math.abs(C-turn.get())<0.5?', and it looks parallel to the white scale.':', and it looks tilted.');
   var s='<p class="ss-meta" style="margin:6px 0 0">Right eye sees the arrows, so its movement shifts them: arrow to the right = eso, to the left = exo; red arrow below zero = right hyperphoria. Keep the numbers in focus (accommodation) for a fair near reading.</p>';
   if(Math.abs(C-turn.get())<0.5&&C!==0)s='<div class="ss-fb ok">Arrow level: cyclophoria '+Math.abs(C)+'° ('+(C>0?'excyclophoria':'incyclophoria')+').</div>'+s;
   if(!hidden)s+='<p class="ss-meta" style="margin:4px 0 0">Hidden answer: '+hName(H)+'; '+vName(V)+(C?'; '+Math.abs(C)+'° '+(C>0?'excyclophoria':'incyclophoria'):'')+'.</p>';
   ex.innerHTML=s}
  draw();return {draw:draw}}
 M.maddox=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var CASES=[
   {t:'Headaches after reading',h:'Age 21, engineering student. Eyes straight. Tired eyes and words swim after 20 minutes of reading.',d:{H:-2,V:0},n:{H:-13,V:0},
    o:['Convergence insufficiency: exophoria much larger at near','Divergence excess','Basic exophoria (equal at distance and near)','Convergence excess'],a:0,e:'Exophoria small at distance and much larger at near is the convergence insufficiency pattern. Check the near point of convergence and positive fusional reserves (Sheard: the base-out reserve should be at least twice the phoria).'},
   {t:'Eye strain with close work',h:'Age 9, hypermetrope, not wearing glasses. Rubs eyes when reading; eyes look straight at distance.',d:{H:2,V:0},n:{H:12,V:0},
    o:['Convergence excess: esophoria much larger at near','Divergence insufficiency','Basic esophoria','Convergence insufficiency'],a:0,e:'Esophoria larger at near points to convergence excess (often a high AC/A ratio). Do a cycloplegic refraction; full hyperopic correction and sometimes a near add help.'},
   {t:'Vertical double vision after a fall',h:'Age 45. Fell off a scooter; now sees one image above the other, worse reading; tilts the head to the left.',d:{H:0,V:6},n:{H:0,V:7},tor:{R:6,L:0},
    o:['Right fourth nerve palsy','Left fourth nerve palsy','Right sixth nerve palsy','Skew deviation with no torsion'],a:0,e:'Right hyperdeviation, more at near (down-gaze), with right excyclotorsion under 10° and a head tilt to the left: a right superior oblique (fourth nerve) palsy. Confirm with the Parks three-step test.'},
   {t:'Both eyes after a motorbike accident',h:'Age 30. Head injury. Says level lines look tilted and objects slope; little vertical double vision.',d:{H:0,V:1},n:{H:0,V:1},tor:{R:8,L:7},
    o:['Bilateral fourth nerve palsy','Right fourth nerve palsy only','Thyroid eye disease','Normal finding'],a:0,e:'Total excyclotorsion above about 10° with only a small vertical deviation suggests a bilateral fourth nerve palsy, common after closed head injury. Look for a V pattern and reversing hypertropia on head tilt.'},
   {t:'Left eye drifts out when tired',h:'Age 12. Parents notice the left eye drifting out when she looks into the distance.',d:{H:-18,V:0},n:{H:-5,V:0},
    o:['Exodeviation larger at distance (divergence excess type)','Convergence insufficiency','Basic exophoria','Convergence excess'],a:0,e:'Exodeviation clearly larger at distance than at near is the divergence excess pattern of intermittent exotropia. Repeat the near measurement after 30–60 minutes of patching or with +3.00 D lenses to rule out a simulated divergence excess.'},
   {t:'Mild symptoms at all distances',h:'Age 28. Vague eye strain at work and while driving; eyes look straight.',d:{H:8,V:0},n:{H:8,V:0},
    o:['Basic esophoria','Convergence excess','Divergence insufficiency','Exophoria'],a:0,e:'Equal esophoria at distance and near is basic esophoria. Check the refraction, then the base-in (divergence) reserves.'},
   {t:'Routine check',h:'Age 35. No symptoms; asked for a phoria check before a driving medical.',d:{H:0,V:0},n:{H:-3,V:0},
    o:['Normal: a small exophoria at near is physiological','Convergence insufficiency','Basic exophoria','Right hyperphoria'],a:0,e:'Orthophoria at distance with a small exophoria at near (up to about 6Δ) is normal.'},
   {t:'New double vision at distance only',h:'Age 68. Two images side by side when watching television; single for reading. Hypertensive.',d:{H:10,V:0},n:{H:2,V:0},
    o:['Esodeviation larger at distance: divergence insufficiency pattern, rule out a sixth nerve palsy','Convergence excess','Basic esophoria','Exophoria'],a:0,e:'Esodeviation larger at distance, with uncrossed diplopia at distance only, is the divergence insufficiency pattern. In an older patient it is often age-related (sagging eye), but always check abduction and rule out a sixth nerve palsy or raised intracranial pressure.'}];
  tabs(W,[
   ['Maddox rod (distance)',function(p){p.appendChild(el('p',null,'Explore: set the patient’s phoria, look at what they report, then neutralise it with the prism.'));makeRod(p,{H:6,V:0},false)}],
   ['Double Maddox rod (torsion)',function(p){p.appendChild(el('p',null,'Explore: give one or both eyes some torsion, then turn the rods until both lines look level.'));makeDmr(p,{R:6,L:0},false)}],
   ['Maddox wing (near)',function(p){p.appendChild(el('p',null,'Explore: set the near phoria and read the arrows.'));makeWing(p,{H:-6,V:2,C:0},false)}],
   ['Practise: 8 patients',function(p){
    p.appendChild(el('p',null,'Choose a patient. The deviation is hidden: measure it at distance with the Maddox rod (neutralise it with the prism), at near with the Maddox wing, and the torsion where it is offered. Then record your readings and the diagnosis.'));
    var area=el('div');caseList(p,CASES,function(c){area.innerHTML='';
     area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     area.appendChild(el('div',{'class':'ss-h'},'1. Maddox rod at 6 m'));makeRod(area,c.d,true);
     area.appendChild(el('div',{'class':'ss-h'},'2. Maddox wing at 33 cm'));makeWing(area,{H:c.n.H,V:c.n.V,C:0},true);
     if(c.tor){area.appendChild(el('div',{'class':'ss-h'},'3. Double Maddox rod'));makeDmr(area,c.tor,true)}
     var f=el('div',{'class':'ss-panel'});area.appendChild(f);f.appendChild(el('div',{'class':'ss-h'},'Record your findings'));
     function rec(lab,opts){var r=row(f,lab);var s=el('select',{'aria-label':lab});opts.forEach(function(o){s.appendChild(el('option',{value:o[0]},o[1]))});var n=el('input',{type:'number',min:0,max:40,step:1,value:0,'aria-label':lab+' size in prism dioptres'});r.appendChild(s);r.appendChild(n);r.appendChild(el('span',{'class':'ss-meta'},'Δ'));return function(){return (+s.value)*(+n.value||0)}}
     var HO=[[0,'Ortho'],[1,'Eso'],[-1,'Exo']],VO=[[0,'None'],[1,'Right hyper'],[-1,'Left hyper']];
     var gdh=rec('Distance, horizontal',HO),gdv=rec('Distance, vertical',VO),gnh=rec('Near, horizontal',HO);
     var q=el('div');f.appendChild(el('p',{'class':'ss-h'},'Diagnosis'));f.appendChild(q);var ch=-1;
     c.o.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){ch=k;[].forEach.call(q.children,function(z){z.style.outline=''});b.style.outline='3px solid #1D4E89'};q.appendChild(b)});
     var res=el('div'),go=btn('Check','pri');f.appendChild(go);f.appendChild(res);
     go.onclick=function(){var out=[],ok=0,tot=4;function cmp(lab,got,want){var g=Math.abs(got-want)<=2;if(g)ok++;out.push('<li>'+lab+': you recorded '+(got===0?'0':(got>0?'+':'−')+Math.abs(got))+'Δ, answer '+want+'Δ '+(g?'✔':'✘ (within 2Δ counts)')+'</li>')}
      cmp('Distance horizontal (+ eso, − exo)',gdh(),c.d.H);cmp('Distance vertical (+ right hyper)',gdv(),c.d.V);cmp('Near horizontal',gnh(),c.n.H);
      var dx=ch===c.a;if(dx)ok++;
      fb(res,ok===tot?'ok':ok>=2?'warn':'no','<b>'+ok+' of '+tot+' correct.</b><ul style="margin:6px 0">'+out.join('')+'<li>Diagnosis: '+(ch<0?'not chosen':dx?'✔':'✘')+'</li></ul>'+c.e+(c.tor?' Torsion: right '+c.tor.R+'°, left '+c.tor.L+'° excyclotorsion.':''))};
    });p.appendChild(area)}]]);
 };

 /* ---------- Parks (Parks–Bielschowsky) three-step test ---------- */
 var PMUS=[['RSO','Right superior oblique','fourth nerve','R','L','R','down'],['RIR','Right inferior rectus','third nerve (inferior division)','R','R','L','down'],
  ['LSR','Left superior rectus','third nerve (superior division)','R','L','L','up'],['LIO','Left inferior oblique','third nerve (inferior division)','R','R','R','up'],
  ['LSO','Left superior oblique','fourth nerve','L','R','L','down'],['LIR','Left inferior rectus','third nerve (inferior division)','L','L','R','down'],
  ['RSR','Right superior rectus','third nerve (superior division)','L','R','R','up'],['RIO','Right inferior oblique','third nerve (inferior division)','L','L','L','up']];
 function pVert(m,g,vg,tilt){var b=8;if(g){b+=g===m[4]?6:-4}if(vg){b+=vg===m[6]?4:-3}if(tilt){b+=tilt===m[5]?6:-4}b=Math.max(1,b);return (m[3]==='R'?1:-1)*b}
 M.parks=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function make(p,m,hidden,story){
   if(story)p.appendChild(el('div',{'class':'ss-case'},story));
   var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,320);
   l.appendChild(el('p',{'class':'ss-meta'},'You face the patient: the patient’s right eye is on your left. Each result is an alternate prism cover test in that position.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
   var gh=seg(pan,'Step 2: gaze',[['L','Looks left'],['','Straight'],['R','Looks right']],'',draw);
   var gv=seg(pan,'Extra: gaze',[['up','Up'],['','Level'],['down','Down']],'',draw);
   var ti=seg(pan,'Step 3: head tilt',[['L','To the left shoulder'],['','Upright'],['R','To the right shoulder']],'',draw);
   var say=el('div',{'class':'ss-say'});pan.appendChild(say);var log=el('table',{'class':'ss-t'});pan.appendChild(log);var seen={};
   pan.appendChild(el('div',{'class':'ss-h'},'Your shortlist: tap a muscle to rule it out'));
   var grid=el('div',{'class':'ss-list'});pan.appendChild(grid);var out={};
   PMUS.forEach(function(q){var b=el('button',{'class':'ss-item',type:'button'},q[1]);b.onclick=function(){out[q[0]]=!out[q[0]];b.style.textDecoration=out[q[0]]?'line-through':'';b.style.opacity=out[q[0]]?0.45:1};grid.appendChild(b)});
   var res=el('div'),ck=btn('Check my shortlist','pri');pan.appendChild(ck);pan.appendChild(res);
   ck.onclick=function(){var left=PMUS.filter(function(q){return !out[q[0]]});var hv=pVert(m,'','','');var hy=hv>0?'R':'L';
    var s1=PMUS.filter(function(q){return q[3]===hy}),s2=s1.filter(function(q){return q[4]===m[4]}),s3=s2.filter(function(q){return q[5]===m[5]});
    var names=function(a){return a.map(function(q){return q[1]}).join(', ')};var done=left.length===1&&left[0][0]===m[0];
    var tip='Step 1 ('+(hy==='R'?'right':'left')+' hyper) leaves 4: '+names(s1)+'. Step 2 (worse looking '+(m[4]==='R'?'right':'left')+') leaves 2: '+names(s2)+'. Step 3 (worse on '+(m[5]==='R'?'right':'left')+' tilt) leaves 1: '+names(s3)+'.';
    if(done)fb(res,'ok','<b>Correct: '+m[1]+' ('+m[2]+') palsy.</b> '+tip+' Check: it is worse looking '+m[6]+', as expected for a muscle that '+(m[6]==='down'?'depresses':'elevates')+'.');
    else fb(res,left.some(function(q){return q[0]===m[0]})?'warn':'no',(left.some(function(q){return q[0]===m[0]})?'<b>The answer is still on your list</b>, but narrow it down further. ':'<b>You have ruled out the paretic muscle.</b> ')+(hidden?'Re-check each step.':tip))};
   function draw(){var x=cv.x,v=pVert(m,gh.get(),gv.get(),ti.get());clear(cv,'#eef2f6');x.save();x.translate(240,170);var t=ti.get();x.rotate((t==='R'?-1:t==='L'?1:0)*0.32);
    x.fillStyle='#e8c39e';x.beginPath();x.ellipse(0,0,135,118,0,0,7);x.fill();x.fillStyle='#3b2a1d';x.beginPath();x.ellipse(0,-92,126,34,0,Math.PI,0);x.fill();
    var gx=gh.get()==='R'?-1:gh.get()==='L'?1:0,gy=gv.get()==='up'?-1:gv.get()==='down'?1:0;// patient's right gaze = to our left
    [[-62,'R'],[62,'L']].forEach(function(e){var ex=e[0],ey=-20;x.fillStyle='#fff';x.beginPath();x.ellipse(ex,ey,34,17,0,0,7);x.fill();x.strokeStyle='#8a6a4f';x.stroke();
     var dy=(v>0&&e[1]==='R')||(v<0&&e[1]==='L')?-Math.min(12,Math.abs(v)*0.9):0;
     x.save();x.beginPath();x.ellipse(ex,ey,34,17,0,0,7);x.clip();x.fillStyle='#5a3b1f';x.beginPath();x.arc(ex+gx*16,ey+gy*8+dy,12,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(ex+gx*16,ey+gy*8+dy,5,0,7);x.fill();x.restore();
     x.fillStyle='#6b5040';x.font='11px system-ui,sans-serif';x.textAlign='center';x.fillText(e[1]==='R'?'patient’s right':'patient’s left',ex,ey+34)});
    x.strokeStyle='#a0705a';x.lineWidth=3;x.beginPath();x.arc(0,60,30,0.2,Math.PI-0.2);x.stroke();x.lineWidth=1;x.restore();
    var pos=(gh.get()?'looking '+(gh.get()==='R'?'right':'left'):'straight ahead')+(gv.get()?' and '+gv.get():'')+(ti.get()?', head tilted to the '+(ti.get()==='R'?'right':'left'):'');
    var r=(v>0?'Right':'Left')+' hypertropia '+Math.abs(v)+'Δ';say.textContent='('+pos+') '+r+'.';
    if(!seen[pos]){seen[pos]=1;var tr=el('tr',null,'<td>'+pos+'</td><td>'+r+'</td>');log.appendChild(tr)}}
   draw()}
  var STORIES={RSO:'Man, 40, vertical double vision after a scooter fall; tilts his head to the left.',LSO:'Woman, 55, diabetic; new vertical diplopia, worse reading.',RSR:'Boy, 6; right eye seems lower in photographs.',LIO:'Child, 4; head tilt and the right eye looks higher.',
   RIR:'Woman, 62; new vertical diplopia, worse looking down and to the right.',LSR:'Man, 30; left upper lid slightly low; vertical diplopia.',LIR:'Man, 50; new vertical diplopia, worse looking down to the left.',RIO:'Child, 5; vertical deviation noticed by the teacher.'};
  tabs(W,[['Explore (answer shown)',function(p){var s=select(p,'Paretic muscle',PMUS.map(function(q){return [q[0],q[1]+' ('+q[2]+')']}),function(){a.innerHTML='';make(a,PMUS.filter(function(q){return q[0]===s.value})[0],false)});var a=el('div');p.appendChild(a);make(a,PMUS[0],false)}],
   ['Practise: hidden palsy',function(p){p.appendChild(el('p',null,'A patient with one paretic vertical muscle. Do the three steps (and up/down gaze as a check), rule muscles out as you go, then check your shortlist.'));
    var a=el('div'),nb=btn('New patient','pri');p.appendChild(nb);p.appendChild(a);
    function nw(){a.innerHTML='';var m=rnd(PMUS);make(a,m,true,'<b>New patient.</b> '+STORIES[m[0]])}nb.onclick=nw;nw()}]]);
 };

 /* ---------- Prisms: what they do, prescribing for diplopia, decentration ---------- */
 M.prism=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function baseTxt(h,v){var p=[];if(h)p.push(Math.abs(h)+'Δ base '+(h>0?'out':'in'));if(v)p.push(Math.abs(v)+'Δ base '+(v>0?'up':'down'));return p.length?p.join(', '):'no prism'}
  function oblique(h,v){if(!h&&!v)return '';var m=Math.hypot(h,v),a=Math.round(Math.atan2(Math.abs(v),Math.abs(h))*180/Math.PI);return ' (one prism of '+m.toFixed(1)+'Δ, base '+(v?(v>0?'up':'down'):'')+(h&&v?' and ':'')+(h?(h>0?'out':'in'):'')+(h&&v?', '+a+'° from horizontal':'')+')'}
  tabs(W,[['What a prism does',function(p){
    p.appendChild(el('p',null,'A prism bends light towards its base, so the object appears displaced towards the apex, and the eye turns towards the apex to look at it. 1Δ moves the image 1 cm at 1 m.'));
    var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,320);var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
    var b=seg(pan,'Base',[['up','Up'],['down','Down'],['in','In (to the nose)'],['out','Out (to the temple)']],'up',go);var pw=slider(pan,'Power',0,20,1,6,function(v){return v+'Δ'},go);var dd=slider(pan,'Object distance',0.5,6,0.5,1,function(v){return v+' m'},go);
    var say=el('div',{'class':'ss-fb info'});pan.appendChild(say);
    function go(){var x=cv.x,P=pw.get(),D=dd.get(),bs=b.get();clear(cv,'#f4f6f9');x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Patient’s right eye, seen from in front (nose to your right)',10,18);
     var ex=150,ey=170;x.fillStyle='#fff';x.beginPath();x.ellipse(ex,ey,52,26,0,0,7);x.fill();x.strokeStyle='#8a6a4f';x.stroke();
     var dir={up:[0,-1],down:[0,1],'in':[1,0],out:[-1,0]}[bs];// base direction on screen
     var mv=Math.min(16,P*1.2);x.fillStyle='#5a3b1f';x.beginPath();x.arc(ex-dir[0]*mv,ey-dir[1]*mv,14,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(ex-dir[0]*mv,ey-dir[1]*mv,6,0,7);x.fill();
     // prism symbol
     x.save();x.translate(ex,ey);x.rotate(Math.atan2(dir[1],dir[0])-Math.PI/2);x.fillStyle='rgba(120,170,220,.45)';x.strokeStyle='#1D4E89';x.lineWidth=2;x.beginPath();x.moveTo(-46,60);x.lineTo(46,60);x.lineTo(0,-60);x.closePath();x.fill();x.stroke();x.fillStyle='#1D4E89';x.font='bold 12px system-ui';x.textAlign='center';x.fillText('BASE',0,52);x.restore();
     // target and image
     var tx=340,ty=170,s=Math.min(100,P*D*3);x.strokeStyle='#1b2a3a';x.lineWidth=3;x.beginPath();x.moveTo(tx-14,ty);x.lineTo(tx+14,ty);x.moveTo(tx,ty-14);x.lineTo(tx,ty+14);x.stroke();
     x.strokeStyle='rgba(200,40,40,.85)';x.setLineDash([5,4]);var ix=tx-dir[0]*s,iy=ty-dir[1]*s;x.beginPath();x.moveTo(ix-14,iy);x.lineTo(ix+14,iy);x.moveTo(ix,iy-14);x.lineTo(ix,iy+14);x.stroke();x.setLineDash([]);x.lineWidth=1;
     x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.textAlign='center';x.fillText('object',tx,ty+30);x.fillStyle='#b02020';x.fillText('where it appears',ix,iy-22);
     var cm=(P*D).toFixed(1),apex={up:'down',down:'up','in':'out',out:'in'}[bs];
     say.innerHTML='Base '+bs+': the image moves <b>'+apex+'</b> (towards the apex) by '+cm+' cm at '+D+' m, and the eye turns '+apex+' to follow it. '+(bs==='out'?'Base out is used for an <b>esodeviation</b> (and for convergence reserves).':bs==='in'?'Base in is used for an <b>exodeviation</b> (and convergence insufficiency).':bs==='down'?'Base down over the <b>higher</b> eye corrects a hyperdeviation.':'Base up over the <b>lower</b> eye corrects a hyperdeviation.')}
    go()}],
   ['Join the double images',function(p){
    var C=[{t:'Sixth nerve palsy, recovering',h:'Man, 60; right sixth nerve palsy 4 months ago, improving; 10Δ esotropia at distance.',H:10,V:0},
     {t:'Convergence insufficiency',h:'Student, 20; exophoria 12Δ at near with symptoms despite exercises.',H:-8,V:0},
     {t:'Small vertical deviation',h:'Woman, 50; 3Δ right hypertropia from a congenital fourth nerve palsy that has decompensated.',H:0,V:3},
     {t:'Thyroid eye disease',h:'Woman, 45; stable 6Δ left hypertropia (right hypotropia from a tight right inferior rectus) and 4Δ esotropia.',H:4,V:-6},
     {t:'Explore (answer shown)',h:'Set any deviation here.',H:6,V:2,free:true}];
    p.appendChild(el('p',null,'The patient sees double. Add prisms in front of each eye until the images join, then read off the prescription. Splitting the prism equally between the eyes keeps the lenses thinner and lighter.'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     var wrap=el('div',{'class':'ss-wrap'});area.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,280);l.appendChild(el('p',{'class':'ss-meta'},'Patient’s view of a light at 6 m: white = left eye, red = right eye (red filter for the demonstration).'));
     var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var dh,dv;
     if(c.free){dh=slider(pan,'Deviation (horizontal)',-20,20,1,c.H,function(v){return v===0?'none':(v>0?'eso ':'exo ')+Math.abs(v)+'Δ'},go);dv=slider(pan,'Deviation (vertical)',-10,10,1,c.V,function(v){return v===0?'none':(v>0?'R hyper ':'L hyper ')+Math.abs(v)+'Δ'},go)}
     function eyeCtl(n){pan.appendChild(el('div',{'class':'ss-h'},n==='R'?'Right lens':'Left lens'));return {h:slider(pan,'Horizontal',-12,12,0.5,0,function(v){return v===0?'none':Math.abs(v)+'Δ base '+(v>0?'out':'in')},go),v:slider(pan,'Vertical',-8,8,0.5,0,function(v){return v===0?'none':Math.abs(v)+'Δ base '+(v>0?'up':'down')},go)}}
     var R=eyeCtl('R'),Lc=eyeCtl('L');var say=el('div',{'class':'ss-say'});pan.appendChild(say);var rx=el('div',{'class':'ss-fb info'});pan.appendChild(rx);
     function go(){var H=dh?dh.get():c.H,V=dv?dv.get():c.V;var ch=R.h.get()+Lc.h.get(),cv2=-R.v.get()+Lc.v.get();// base down on R (negative) or base up on L corrects R hyper
      var rh=H-ch,rv=V-cv2,x=cv.x;clear(cv,'#06080b');var cx=240,cy=140;var sx=clamp(rh*7,-200,200),sy=clamp(rv*9,-120,120);
      glowDot(x,cx,cy,6,'rgba(255,255,230,.9)');if(Math.abs(rh)>1||Math.abs(rv)>0.5)glowDot(x,cx+sx,cy+sy,6,'rgba(255,40,40,.9)');else{glowDot(x,cx,cy,7,'rgba(255,150,150,.6)')}
      var single=Math.abs(rh)<=1&&Math.abs(rv)<=0.5;
      say.textContent=single?'Now I see one light.':'Two lights: the red one is '+[Math.abs(rh)>1?(rh>0?'to the right':'to the left'):'',Math.abs(rv)>0.5?(rv>0?'below':'above'):''].filter(Boolean).join(' and ')+'.';
      var hR=R.h.get(),vR=R.v.get(),hL=Lc.h.get(),vL=Lc.v.get();var t='<b>Prescription:</b> R '+baseTxt(hR,vR)+oblique(hR,vR)+'; L '+baseTxt(hL,vL)+oblique(hL,vL)+'.';
      var tips=[];if(single){if((hR>0&&hL<0)||(hR<0&&hL>0)||(vR>0&&vL>0)||(vR<0&&vL<0))tips.push('Some prism cancels out between the eyes: base out on one eye and base in on the other (or base up on both) works against itself.');
       if(Math.abs(hR-hL)>1||Math.abs(Math.abs(vR)-Math.abs(vL))>1)tips.push('Consider splitting the prism equally between the eyes.');if(Math.max(Math.abs(hR),Math.abs(hL))>8)tips.push('More than about 8–10Δ per lens is heavy in glass: think of a Fresnel stick-on prism or surgery.');
       if(!tips.length)tips.push('Well balanced. For horizontal deviations, many prescribe the least prism that gives comfortable single vision rather than the full measured angle.')}
      rx.innerHTML=t+(single?'<br>'+tips.join(' '):'')}
     go()});p.appendChild(area)}],
   ['Decentration',function(p){
    p.appendChild(el('p',null,'Moving the optical centre away from the pupil creates prism (Prentice’s rule: prism = power × decentration in cm). A plus lens gives base towards the optical centre; a minus lens gives base away from it. For the numbers alone, use the <a href="refraction-calculators.html#prism" style="color:var(--brand-secondary,#1D4E89);text-decoration:underline">Prentice calculator</a>.'));
    var C=[{t:'Plus lens, base in wanted',F:4,want:[-2,0],e:'Right lens +4.00 D; 2Δ base in wanted.'},{t:'Minus lens, base in wanted',F:-5,want:[-2.5,0],e:'Right lens −5.00 D; 2.5Δ base in wanted.'},
     {t:'Base up from a minus lens',F:-4,want:[0,1],e:'Right lens −4.00 D; 1Δ base up wanted.'},{t:'Wrong PD in a high myope',F:-8,want:[0,0],e:'Right lens −8.00 D. The optician centred it 4 mm too far out. Where must the optical centre go to remove the unwanted prism?',start:[-4,0]},
     {t:'Plus lens, base down',F:6,want:[0,-1.5],e:'Right lens +6.00 D; 1.5Δ base down wanted.'}];
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.e));
     var wrap=el('div',{'class':'ss-wrap'});area.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,300);l.appendChild(el('p',{'class':'ss-meta'},'Right spectacle lens seen from in front: the nose is to your right. Cross = pupil; blue dot = optical centre.'));
     var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var st=c.start||[0,0];
     var hx=slider(pan,'Optical centre, sideways',-10,10,0.5,st[0],function(v){return v===0?'on the pupil':Math.abs(v)+' mm '+(v>0?'in (nasal)':'out (temporal)')},go);
     var vy=slider(pan,'Optical centre, up/down',-8,8,0.5,st[1],function(v){return v===0?'on the pupil':Math.abs(v)+' mm '+(v>0?'up':'down')},go);var out=el('div',{'class':'ss-fb info'});pan.appendChild(out);
     function go(){var x=cv.x,F=c.F;clear(cv,'#f4f6f9');var cx=240,cy=150;x.fillStyle='rgba(200,225,245,.8)';x.strokeStyle='#53657a';x.lineWidth=3;x.beginPath();x.ellipse(cx,cy,150,110,0,0,7);x.fill();x.stroke();x.lineWidth=1;
      x.strokeStyle='#1b2a3a';x.beginPath();x.moveTo(cx-12,cy);x.lineTo(cx+12,cy);x.moveTo(cx,cy-12);x.lineTo(cx,cy+12);x.stroke();
      var ox=cx+hx.get()*9,oy=cy-vy.get()*9;x.fillStyle='#1D4E89';x.beginPath();x.arc(ox,oy,6,0,7);x.fill();x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.textAlign='center';x.fillText('nasal →',cx+120,cy+130);x.fillText('← temporal',cx-120,cy+130);
      // prism at pupil: plus = base towards OC
      var s=F>0?1:-1,h=s*hx.get()/10*Math.abs(F),v=s*vy.get()/10*Math.abs(F);// h>0 = base in (nasal), v>0 = base up
      var hh=Math.round(h*100)/100,vv=Math.round(v*100)/100;var txt='Prism at the pupil: '+(hh===0&&vv===0?'none':[hh?Math.abs(hh).toFixed(2)+'Δ base '+(hh>0?'in':'out'):'',vv?Math.abs(vv).toFixed(2)+'Δ base '+(vv>0?'up':'down'):''].filter(Boolean).join(', '))+'.';
      var ok=Math.abs(-hh-c.want[0])<0.13&&Math.abs(vv-c.want[1])<0.13;// want[0]: negative = base in
      out.innerHTML=txt+(ok?' <b>✔ Target reached.</b> Decentration = prism ÷ power = '+(Math.hypot(c.want[0],c.want[1])/Math.abs(F)*10).toFixed(1)+' mm.':' Target: '+baseTxt(c.want[0],c.want[1])+'.')}
     go()});p.appendChild(area)}],
   ['Quick drill',function(p){quiz(p,[
    {q:'An esotropic patient needs prism glasses. Which base?',o:['Base out','Base in','Base up','Base down'],a:0,e:'Base out for eso, base in for exo: the apex points the same way as the eye.'},
    {q:'Right hypertropia of 4Δ. Which split is right?',o:['2Δ base down right, 2Δ base up left','2Δ base up right, 2Δ base down left','4Δ base up right','2Δ base down on both'],a:0,e:'Base down over the higher eye, base up over the lower eye.'},
    {q:'A +5.00 D lens is decentred 4 mm in (nasally) from the pupil. What prism does the pupil look through?',o:['2Δ base in','2Δ base out','0.2Δ base in','20Δ base in'],a:0,e:'Prentice: 5 × 0.4 = 2Δ. Plus lens: base towards the optical centre, so base in.'},
    {q:'A −6.00 D lens has its optical centre 3 mm out (temporal). Prism at the pupil?',o:['1.8Δ base in','1.8Δ base out','18Δ base in','0.5Δ base out'],a:0,e:'6 × 0.3 = 1.8Δ. Minus lens: base away from the optical centre, so base in.'},
    {q:'Above about how much prism per lens is a Fresnel prism usually considered?',o:['8–10Δ','1–2Δ','0.5Δ','25Δ'],a:0,e:'Ground-in prism gets thick and heavy beyond about 8–10Δ per lens; Fresnel prisms are thin but blur slightly.'},
    {q:'Which way do the eyes turn behind base-out prisms?',o:['Inwards (converge)','Outwards','Up','They do not move'],a:0,e:'The image moves towards the apex, which points to the nose, so each eye turns in to follow it: base-out prisms make the eyes converge.'},
    {q:'Reading through a point 10 mm below the optical centres of R +2.00 and L −2.00 D. Vertical imbalance?',o:['4Δ','2Δ','0Δ','0.4Δ'],a:0,e:'R: 2 × 1 = 2Δ base up; L: 2 × 1 = 2Δ base down. They add: 4Δ, enough for diplopia in anisometropia. Solutions: slab-off, dissimilar segments or contact lenses.'},
    {q:'1Δ moves the image how far at 6 m?',o:['6 cm','1 cm','0.6 cm','60 cm'],a:0,e:'1 cm per metre, so 6 cm at 6 m.'}],'Prism drill')}]]);
 };

 /* ---------- Refraction: duochrome, Jackson cross-cylinder, best sphere and binocular balance ---------- */
 var LET='EFPTOZLDCNHRKVSU'.split('');
 function letters(n,seed){var s=seed||7,o=[];for(var i=0;i<n;i++){s=(s*9301+49297)%233280;o.push(LET[s%LET.length])}return o.join(' ')}
 /* accommodation amplitude (D) by age, Hofstetter average */
 function ampAge(a){return Math.max(0,18.5-0.3*a)}
 /* residual: E = lens still needed (D). Positive = plus needed (hyperopic / over-minused). Accommodation clears plus need up to amp. */
 function effE(E,amp){return E>0?Math.max(0,E-amp):E}
 function vaFromBlur(b){return clamp(-0.1+0.5*b,-0.1,1.3)} // logMAR
 function snellen(l){var d=Math.round(6*Math.pow(10,l)*10)/10;var t=[[5,'6/5'],[6,'6/6'],[7.5,'6/7.5'],[9,'6/9'],[12,'6/12'],[18,'6/18'],[24,'6/24'],[36,'6/36'],[60,'6/60']];for(var i=0;i<t.length;i++)if(d<=t[i][0]+0.01)return t[i][1];return 'worse than 6/60'}
 M.duochrome=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function make(p,P,hidden,onEnd){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,300);
   l.appendChild(el('p',{'class':'ss-meta'},'Black letters on red and green halves, as on a projector or digital chart. Original drawing; colours on a screen are only an approximation.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
   var lens=slider(pan,'Trial lens (sphere)',-8,8,0.25,P.start,fmtD,draw);
   var age,need,poor;if(!hidden){need=slider(pan,'Patient needs',-6,4,0.25,P.N,fmtD,draw);age=slider(pan,'Age',8,75,1,P.age,function(v){return v+' years (amplitude ≈ '+ampAge(v).toFixed(1)+' D)'},draw);poor=seg(pan,'Best vision',[[0,'6/6'],[1,'6/24 (cataract)']],0,draw)}
   var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);
   function st(){var N=need?need.get():P.N,A=ampAge(age?age.get():P.age),E=N-lens.get(),e=effE(E,A),pv=poor?poor.get():P.poor;return {N:N,E:E,e:e,acc:E>0&&A>0?Math.min(E,A):0,poor:pv}}
   function draw(){var x=cv.x,s=st();clear(cv,'#000');x.fillStyle='#d01818';x.fillRect(0,0,240,300);x.fillStyle='#129a3c';x.fillRect(240,0,240,300);
    var dR=Math.abs(s.e+0.25),dG=Math.abs(s.e-0.25),bR=(s.poor?3:0)+1+dR*10,bG=(s.poor?3:0)+1+dG*10;x.textAlign='center';x.textBaseline='middle';
    [[120,bR],[360,bG]].forEach(function(c){x.font='bold 34px Georgia,serif';blurText(x,'E Z',c[0],70,c[1],'#000');x.font='bold 24px Georgia,serif';blurText(x,'H O',c[0],150,c[1],'#000');x.lineWidth=4;
     [[c[0],235]].forEach(function(q){for(var i=0;i<3;i++){x.globalAlpha=1/(1+c[1]/6);x.strokeStyle='#000';x.beginPath();x.arc(q[0],q[1],14+i*14,0,7);x.stroke()}x.globalAlpha=1})});
    var d=dR-dG,th=s.poor?0.75:0.12,txt;
    if(Math.abs(s.E)<=0.75&&s.poor&&Math.abs(d)<1.2)txt='They look about the same.';else if(Math.abs(d)<th)txt='Both sides look the same.';else txt=(d<0?(P.cvd?'The left side':'The red side'):(P.cvd?'The right side':'The green side'))+' is clearer'+(Math.abs(d)>0.45?', much clearer.':'.');
    say.textContent=txt;
    var h='<p class="ss-meta" style="margin:6px 0 0"><b>RAM GAP:</b> Red clearer, Add Minus; Green clearer, Add Plus. Start from the red side (slightly fogged) and stop at the first "same", or the last lens with red slightly clearer.</p>';
    if(!hidden)h+='<p class="ss-meta" style="margin:4px 0 0">Still needed: '+fmtD(s.E)+(s.acc?'. The patient is accommodating '+s.acc.toFixed(2)+' D to clear the over-minus, so the chart can look equal even though the lens is too strong.':'.')+'</p>';
    ex.innerHTML=h}
   draw();if(onEnd){var b=btn('This is my end point','pri');pan.appendChild(b);var r=el('div');pan.appendChild(r);b.onclick=function(){onEnd(st(),lens.get(),r)}}}
  var C=[{t:'Young myope',h:'Student, 22; autorefraction −2.75 D. You start fogged at −2.00 D.',N:-2.50,age:22,start:-2.00},
   {t:'Hyperope at 30',h:'Teacher, 30; headaches with reading. Fogged start at +2.25 D.',N:1.50,age:30,start:2.25},
   {t:'Presbyope',h:'Retired man, 64; old glasses −1.50 D. Start at −0.50 D.',N:-1.25,age:64,start:-0.50},
   {t:'Colour-deficient man',h:'Electrician, 35, red-green colour deficient. Start at −3.25 D.',N:-4.00,age:35,start:-3.25,cvd:true},
   {t:'Over-minused start',h:'Boy, 15; was given −3.00 D elsewhere, complains of eye strain. You start at −3.00 D.',N:-2.25,age:15,start:-3.00},
   {t:'Cataract',h:'Woman, 72; nuclear cataract, best vision 6/24. Start at −0.25 D.',N:-1.00,age:72,start:-0.25,poor:1}];
  tabs(W,[['Explore (answer shown)',function(p){p.appendChild(el('p',null,'Change the trial lens and watch which side sharpens. Then make the patient younger and over-minus them: accommodation hides the error.'));make(p,{N:-2.00,age:25,start:-1.25,poor:0},false)}],
   ['Practise: 6 patients',function(p){p.appendChild(el('p',null,'The correct sphere is hidden. Change the lens in 0.25 D steps using the patient’s answers, then press "This is my end point".'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     make(area,{N:c.N,age:c.age,start:c.start,poor:c.poor||0,cvd:c.cvd},true,function(s,L,r){var E=s.E;var ok=E<=0.001&&E>=-0.251,tx;
      if(c.poor)tx='With 6/24 vision the duochrome is blunt: steps of 0.50 D or more are hard to judge. Confirm with ±0.50 D lenses or a pinhole and do not chase small changes.';
      else if(E>0.001)tx='Over-minused by '+E.toFixed(2)+' D. '+(c.age<45?'At '+c.age+' the patient can accommodate it away, so "same" or even a sharp chart does not prove you are right. Approach from the plus side and stop at the first "same".':'');
      else if(E<-0.251)tx='Under-corrected: '+fmtD(E)+' still needed. Red should no longer be clearly better at the end point.';else tx='Good end point: equal, or red only just clearer.';
      if(c.cvd)tx+=' The duochrome works in colour deficiency because it depends on wavelength, not on naming colours: ask about "left" and "right".';
      fb(r,ok||(c.poor&&Math.abs(E)<=0.5)?'ok':'no','<b>Your lens '+fmtD(L)+'; correct '+fmtD(c.N)+'.</b> '+tx)})});p.appendChild(area)}]]);
 };
 /* ----- Jackson cross-cylinder ----- */
 function pvec(S,C,A){var a=A*Math.PI/90;return {M:S+C/2,J0:-C/2*Math.cos(a),J45:-C/2*Math.sin(a)}}
 function fromVec(M,J0,J45){var C=-2*Math.hypot(J0,J45),A=C===0?180:(Math.atan2(-J45*2/C*1,-J0*2/C)*90/Math.PI);A=Math.round(((A%180)+180)%180);if(A===0)A=180;return {S:M-C/2,C:C,A:A}}
 function rxTxt(S,C,A){return fmtD(S).replace(' D','')+(Math.abs(C)<0.01?' DS':' / '+fmtD(C).replace(' D','')+' × '+A)}
 M.jcc=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function make(p,P,hidden,onEnd){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,330);
   l.appendChild(el('p',{'class':'ss-meta'},'Left: the cross-cylinder over the trial lens, as you see it facing the patient (red dots = minus axis, white dots = plus axis). Right: the round target in position 1 and position 2.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
   var mode=seg(pan,'Check',[['axis','Axis (straddle)'],['power','Power (on axis)']],'axis',draw);
   var jp=seg(pan,'Cross-cylinder',[[0.25,'±0.25'],[0.5,'±0.50']],0.25,draw);
   var keep=seg(pan,'Keep the spherical equivalent',[[1,'Yes'],[0,'No']],1,null);
   var sph=slider(pan,'Sphere',-8,6,0.25,P.L[0],fmtD,draw);var lastC=P.L[1];
   var cyl=slider(pan,'Cylinder',-5,0,0.25,P.L[1],fmtD,function(){if(keep.get()){var d=cyl.get()-lastC;sph.set(Math.round((sph.get()-d/2)*4)/4)}lastC=cyl.get();draw()});
   var ax=slider(pan,'Axis',5,180,5,P.L[2],function(v){return v+'°'},draw);
   var ts;if(!hidden){pan.appendChild(el('div',{'class':'ss-meta'},'Patient’s true refraction: '+rxTxt(P.T[0],P.T[1],P.T[2])))}
   var say=el('div',{'class':'ss-say'});pan.appendChild(say);var cr=el('div',{'class':'ss-row'});var cb=btn('Coach');cb.setAttribute('aria-pressed','true');cr.appendChild(cb);pan.appendChild(cr);var co=el('div',{'class':'ss-fb info'});pan.appendChild(co);var coachOn=true;cb.onclick=function(){coachOn=!coachOn;cb.setAttribute('aria-pressed',coachOn?'true':'false');draw()};var ex=el('div');pan.appendChild(ex);
   function blurs(){var t=pvec(P.T[0],P.T[1],P.T[2]),L=pvec(sph.get(),cyl.get(),ax.get()),p2=jp.get(),A=ax.get(),m=mode.get();
    var th1=m==='axis'?A+45:A,th2=m==='axis'?A-45:A+90;function j(th){var a=th*Math.PI/90;return [p2*Math.cos(a),p2*Math.sin(a)]}
    var dM=t.M-L.M,d0=t.J0-L.J0,d45=t.J45-L.J45;function b(th){var q=j(th);return Math.hypot(dM*0.8,Math.hypot(d0-q[0],d45-q[1])*1.6)}
    return {b1:b(th1),b2:b(th2),th1:th1,th2:th2,res:Math.hypot(d0,d45)*2,dM:dM}}
   function draw(){var x=cv.x,B=blurs(),A=ax.get();clear(cv,'#f4f6f9');
    // trial lens with JCC
    var cx=120,cy=150;x.fillStyle='#dbe7f3';x.beginPath();x.arc(cx,cy,92,0,7);x.fill();x.strokeStyle='#53657a';x.lineWidth=3;x.stroke();x.lineWidth=1;
    x.font='10px system-ui,sans-serif';x.fillStyle='#53657a';x.textAlign='center';[0,30,60,90,120,150].forEach(function(d){var a=d*Math.PI/180;x.fillText(d===0?'180':d,cx+Math.cos(a)*104,cy-Math.sin(a)*104+3)});
    function axLine(d,col,w){var a=d*Math.PI/180;x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(cx-Math.cos(a)*88,cy+Math.sin(a)*88);x.lineTo(cx+Math.cos(a)*88,cy-Math.sin(a)*88);x.stroke();x.lineWidth=1}
    axLine(A,'#1D4E89',3);var th=B.th1;function dots(d,col){var a=d*Math.PI/180;[-1,1].forEach(function(s){[38,62].forEach(function(r){x.fillStyle=col;x.strokeStyle='#333';x.beginPath();x.arc(cx+s*Math.cos(a)*r,cy-s*Math.sin(a)*r,6,0,7);x.fill();x.stroke()})})}
    dots(th,'#e03030');dots(th+90,'#fff');var ha=(mode.get()==='axis'?A:A+45)*Math.PI/180;x.strokeStyle='#8a5a2b';x.lineWidth=5;x.beginPath();x.moveTo(cx+Math.cos(ha)*92,cy-Math.sin(ha)*92);x.lineTo(cx+Math.cos(ha)*130,cy-Math.sin(ha)*130);x.stroke();x.lineWidth=1;
    x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.fillText('Position 1 (red dots shown)',cx,22);x.fillText('cylinder axis: blue line; handle: brown',cx,316);
    // targets
    [[340,90,B.b1,'1'],[340,235,B.b2,'2']].forEach(function(t){x.fillStyle='#fff';x.fillRect(t[0]-75,t[1]-60,150,120);x.strokeStyle='#c9d6e6';x.strokeRect(t[0]-75,t[1]-60,150,120);x.textAlign='center';x.textBaseline='middle';
     x.font='bold 22px Georgia,serif';blurText(x,'O C D',t[0],t[1]-20,1+t[2]*9,'#111');x.font='bold 15px Georgia,serif';blurText(x,'Z H N',t[0],t[1]+16,1+t[2]*9,'#111');x.textBaseline='alphabetic';
     x.fillStyle='#1D4E89';x.font='bold 13px system-ui,sans-serif';x.fillText('Position '+t[3],t[0],t[1]+52)});
    var d=B.b1-B.b2,txt;if(Math.abs(d)<0.03)txt='One and two look the same.';else txt=(d<0?'One':'Two')+' is better'+(Math.abs(d)>0.25?', clearly.':', just.');say.textContent=txt;
    // coach: what this answer means and what to change next (it reads only the patient's answer, never the hidden prescription)
    [mode.row,ax.row,cyl.row,sph.row].forEach(function(r){r.style.boxShadow='';r.style.borderRadius=''});function hl(r){if(coachOn){r.style.boxShadow='0 0 0 3px #f9a825';r.style.borderRadius='8px'}}
    var ct='',eq=Math.abs(d)<0.03,p1=d<0,big=Math.abs(d)>0.25;
    if(mode.get()==='axis'){if(eq){ct='<b>Equal:</b> the axis is right. Now check the power: choose <b>Power (on axis)</b>.';hl(mode.row)}
     else{var red=p1?B.th1:B.th2,step=big?15:5,na=((A+(p1?step:-step))%180+180)%180||180;ct='<b>'+(p1?'One':'Two')+' is better:</b> its red dots (minus axis) sit at '+(((red%180)+180)%180||180)+'°. Turn the cylinder axis towards them by about '+step+'° (to '+na+'°), then ask again. '+(big?'A clear preference: take a bigger step.':'Only just better: small steps now.');hl(ax.row)}}
    else{var cv0=cyl.get();if(eq){ct='<b>Equal:</b> the cylinder power is right. Recheck the best sphere, then finish.';hl(sph.row)}
     else if(p1){ct='<b>One is better</b> (red dots, the minus axis, lie along the cylinder axis): add −0.25 D of cylinder'+(keep.get()?' (the sphere moves +0.25 D for each −0.50 D added, keeping the spherical equivalent).':'.');hl(cyl.row)}
     else{ct=cv0>-0.26?'<b>Two is better with almost no cylinder left:</b> take the cylinder out; this eye may need none.':'<b>Two is better</b> (white dots, the plus axis, lie along the cylinder axis): reduce the cylinder by 0.25 D.';hl(cyl.row)}}
    co.style.display=coachOn?'':'none';co.innerHTML='<span class="ss-meta" style="display:block">Coach: next step</span>'+ct;
    var h='<p class="ss-meta" style="margin:6px 0 0">';if(mode.get()==='axis')h+='Axis: turn the cylinder axis towards the red dots (minus axis) of the better position, 5–15° at a time, until the two look the same.';
    else h+='Power: red dots on the axis better = add −0.25 D cylinder; white dots better = reduce the cylinder. Keep the spherical equivalent: +0.25 D sphere for each −0.50 D of cylinder added.';
    h+=' Before each check, make sure the best sphere is right (the target should be clear and the round letters equally blurred in both positions when the lens is right).</p>';
    if(!hidden)h+='<p class="ss-meta" style="margin:4px 0 0">In position 1 the red dots sit at '+((B.th1%180+180)%180||180)+'°. Remaining cylinder error: '+B.res.toFixed(2)+' D.</p>';ex.innerHTML=h}
   draw();if(onEnd){var b=btn('This is my final prescription','pri');pan.appendChild(b);var r=el('div');pan.appendChild(r);b.onclick=function(){onEnd(sph.get(),cyl.get(),ax.get(),r)}}}
  var C=[{t:'Axis off by 15°',h:'Woman, 30; autorefractor axis is unreliable.',T:[0,-1.00,180],L:[0,-1.00,165]},
   {t:'Against-the-rule',h:'Man, 66, pseudophakic; old glasses.',T:[-1.25,-1.50,90],L:[-1.50,-1.00,75]},
   {t:'Too little cylinder',h:'Student, 19; oblique astigmatism.',T:[1.00,-1.50,45],L:[0.75,-1.00,45]},
   {t:'Axis near 180',h:'Man, 40; high with-the-rule astigmatism.',T:[-0.50,-2.50,10],L:[-0.75,-2.00,175]},
   {t:'Cylinder that is not there',h:'Boy, 12; autorefractor shows a small cylinder.',T:[-1.75,0,180],L:[-1.50,-0.50,90]},
   {t:'Hidden cylinder',h:'Clerk, 35; sees 6/9 with sphere alone. Search at 90/180 and 45/135 with the power check.',T:[-0.25,-0.75,135],L:[-0.50,0,90]}];
  tabs(W,[['Explore (answer shown)',function(p){p.appendChild(el('p',null,'Refine the axis first, then the power. The true prescription is shown so that you can see why each answer comes out as it does.'));make(p,{T:[-1.00,-1.25,30],L:[-1.25,-0.75,15]},false)}],
   ['Practise: 6 patients',function(p){p.appendChild(el('p',null,'The true cylinder is hidden. Start from the lens in the trial frame, refine axis then power, and submit.'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h+' Trial frame: '+rxTxt(c.L[0],c.L[1],c.L[2])+'.'));
     make(area,{T:c.T,L:c.L},true,function(S,Cy,A,r){var t=c.T,dC=Math.abs(Cy-t[1]),dA=Math.min(Math.abs(A-t[2]),180-Math.abs(A-t[2])),tol=Math.abs(t[1])>=1?5:10,se=Math.abs((S+Cy/2)-(t[0]+t[1]/2));
      var okC=dC<0.26,okA=t[1]===0?Math.abs(Cy)<0.26:(dA<=tol),okS=se<0.26;
      fb(r,okC&&okA&&okS?'ok':'no','<b>Yours: '+rxTxt(S,Cy,A)+'. True: '+rxTxt(t[0],t[1],t[2])+'.</b> Cylinder '+(okC?'✔':'✘')+', axis '+(okA?'✔':'✘ (allow ±'+tol+'° for this power)')+', spherical equivalent '+(okS?'✔':'✘ (keep the SE as you change the cylinder)')+'.'+(t[1]===0?' There was no cylinder: when the power check keeps saying "reduce", take the cylinder out.':''))})});p.appendChild(area)}]]);
 };
 /* ----- Best sphere and binocular balance (subjective refraction routine) ----- */
 M.subjective=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var C=[{t:'Young myope',h:'Engineer, 24.',T:[-2.50,-2.25],start:[-1.75,-1.50],age:24},{t:'Hyperope, latent part',h:'Teacher, 32; headaches.',T:[1.25,1.75],start:[2.25,2.50],age:32},
   {t:'Unequal monocular result',h:'Banker, 38. Your monocular findings: R −3.25, L −2.75. Balance them.',T:[-3.00,-2.75],start:[-3.25,-2.75],age:38,bal:true},
   {t:'Presbyope',h:'Shopkeeper, 58.',T:[0.75,0.50],start:[1.50,1.25],age:58}];
  function eyeBlur(E,amp){return Math.abs(effE(E,amp))}
  function chartDraw(cv,rows,dual){var x=cv.x;clear(cv,'#fff');x.textAlign='center';x.textBaseline='middle';var sizes=[[40,'6/60'],[30,'6/36'],[24,'6/24'],[20,'6/18'],[16,'6/12'],[13,'6/9'],[10,'6/6'],[8,'6/5']];
   rows.forEach(function(R,k){var y=R.y;sizes.forEach(function(s,i){if(i<R.from)return;var fs=s[0];y+=fs/2;if(y>R.max)return;x.font='bold '+fs+'px Georgia,serif';blurText(x,letters(Math.min(5,i+1),i*7+k),230,y,0.4+R.b*12,'#111');x.fillStyle='#9aa7b6';x.font='10px system-ui,sans-serif';x.globalAlpha=1;x.fillText(s[1],440,y);y+=fs/2+9})});
   if(dual){x.strokeStyle='#c9d6e6';x.beginPath();x.moveTo(20,160);x.lineTo(460,160);x.stroke();x.fillStyle='#5f6b7a';x.font='11px system-ui,sans-serif';x.textAlign='left';x.fillText('Upper chart: right eye (3Δ base down)',10,14);x.fillText('Lower chart: left eye (3Δ base up)',10,174)}}
  tabs(W,[['Practise the routine',function(p){
   p.appendChild(el('p',null,'Each eye: fog, then reduce plus in 0.25 D steps to the most plus (least minus) for best vision. Then balance the two eyes with prism dissociation and finish binocularly.'));
   var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h+' Age '+c.age+'.'));var amp=ampAge(c.age);
    var wrap=el('div',{'class':'ss-wrap'});area.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,320);var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
    var stage=seg(pan,'Stage',[['R','1. Right eye'],['L','2. Left eye'],['B','3. Balance'],['U','4. Binocular finish']],'R',draw);
    var lr=slider(pan,'Right lens',-8,6,0.25,c.start[0],fmtD,draw),ll=slider(pan,'Left lens',-8,6,0.25,c.start[1],fmtD,draw);
    var fog=seg(pan,'Fog (+0.75 D both, stage 3)',[[0,'Off'],[1,'On']],0,draw);
    var say=el('div',{'class':'ss-say'});pan.appendChild(say);var tip=el('div',{'class':'ss-meta'});pan.appendChild(tip);
    var fin=btn('Submit final prescription','pri');pan.appendChild(fin);var res=el('div');pan.appendChild(res);
    function E(eye){var t=eye==='R'?c.T[0]:c.T[1],lens=(eye==='R'?lr:ll).get()+(fog.get()&&stage.get()==='B'?0.75:0);return t-lens}
    function draw(){var s=stage.get(),bR,bL;
     if(s==='R'||s==='L'){var b=eyeBlur(E(s),amp);var va=vaFromBlur(b);chartDraw(cv,[{y:30,b:b,from:0,max:310}]);say.textContent='('+(s==='R'?'left':'right')+' eye covered) I can read down to '+snellen(va)+'.';
      tip.innerHTML='Fog first (add plus until vision is about 6/12), then reduce plus 0.25 D at a time. Stop at the most plus that gives the best line: if a step of minus only makes letters smaller and blacker, do not give it.'}
     else if(s==='B'){var amB=fog.get()?0:amp;bR=eyeBlur(E('R'),amB);bL=eyeBlur(E('L'),amB);chartDraw(cv,[{y:40,b:bR,from:3,max:150},{y:200,b:bL,from:3,max:310}],true);
      var d=bR-bL;say.textContent=!fog.get()?'Please fog both eyes first.':(Math.abs(d)<0.12?'Top and bottom look equally blurred.':(d<0?'The top one':'The bottom one')+' is clearer.');
      tip.innerHTML='With both eyes fogged by +0.75 D and dissociated by vertical prism, add +0.25 D to the eye that sees more clearly until both are equal. If they never become equal, leave the dominant eye slightly clearer.'}
     else{var b2=Math.min(eyeBlur(E('R'),amp),eyeBlur(E('L'),amp))*0.8+Math.max(eyeBlur(E('R'),amp),eyeBlur(E('L'),amp))*0.2;chartDraw(cv,[{y:30,b:b2,from:0,max:310}]);say.textContent='(both eyes open) I can read down to '+snellen(vaFromBlur(b2))+'.';
      tip.innerHTML='Remove the fog and reduce plus equally in both eyes, 0.25 D at a time, to the best binocular vision. Binocular vision usually allows a little more plus than each eye alone.'}}
    fin.onclick=function(){var eR=c.T[0]-lr.get(),eL=c.T[1]-ll.get();function j(e){return Math.abs(e)<0.13?'✔ correct':e>0?'✘ '+e.toFixed(2)+' D too much minus (or too little plus)':'✘ '+(-e).toFixed(2)+' D too little minus (or too much plus)'}
     fb(res,Math.abs(eR)<0.13&&Math.abs(eL)<0.13?'ok':'no','<b>Right '+fmtD(lr.get())+': '+j(eR)+'. Left '+fmtD(ll.get())+': '+j(eL)+'.</b> True: R '+fmtD(c.T[0])+', L '+fmtD(c.T[1])+'.'+(c.age<40?' Under 40, accommodation hides over-minus: the fog and the "most plus for best vision" rule protect you.':''))};
    draw()});p.appendChild(area)}]]);
 };

 /* ---------- Stereopsis tests: Titmus, TNO, Lang ---------- */
 var STESTS={
  titmus:{n:'Titmus (Stereo Fly), polarised glasses',p:[['Fly','3000',3000,'wing'],['Animal row A','400',400,4],['Animal row B','200',200,4],['Animal row C','100',100,4],
   ['Circle 1','800',800,4,1],['Circle 2','400',400,4,1],['Circle 3','200',200,4,1],['Circle 4','140',140,4],['Circle 5','100',100,4],['Circle 6','80',80,4],['Circle 7','60',60,4],['Circle 8','50',50,4],['Circle 9','40',40,4]]},
  tno:{n:'TNO, red-green glasses (random dot)',p:[['Plates I–III (screening)','large',1980,'shape'],['Plate V, larger','480',480,'q'],['Plate V, smaller','240',240,'q'],['Plate VI, larger','120',120,'q'],['Plate VI, smaller','60',60,'q'],['Plate VII, larger','30',30,'q'],['Plate VII, smaller','15',15,'q']]},
  lang1:{n:'Lang I, no glasses (random dot with cylinder gratings)',p:[['Cat','1200',1200,'pic'],['Star','960',960,'pic'],['Car','550',550,'pic']]},
  lang2:{n:'Lang II, no glasses',p:[['Star (seen with one eye too)','—',0,'mono'],['Elephant','600',600,'pic'],['Car','400',400,'pic'],['Moon','200',200,'pic']]}};
 M.stereo=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function plateTable(key,d){var T=STESTS[key];return '<table class="ss-t"><tr><th>Target</th><th>Disparity at 40 cm (″)</th><th>At '+d+' cm (″)</th></tr>'+T.p.map(function(p){return '<tr><td>'+p[0]+'</td><td>'+p[1]+'</td><td>'+(p[2]?Math.round(p[2]*40/d):'—')+'</td></tr>'}).join('')+'</table>'}
  function drawPlate(cv,key,hi){var x=cv.x;clear(cv,'#f3efe6');x.textAlign='center';x.font='12px system-ui,sans-serif';
   if(key==='titmus'){x.fillStyle='#d8d1c0';x.fillRect(16,16,210,288);x.fillStyle='#6b5d3f';x.fillText('Fly (gross stereo)',121,36);
    x.strokeStyle='#4a4031';x.lineWidth=2;x.beginPath();x.ellipse(121,150,16,46,0,0,7);x.stroke();x.beginPath();x.ellipse(80,120,38,18,-0.4,0,7);x.ellipse(162,120,38,18,0.4,0,7);x.stroke();
    x.fillStyle='#d8d1c0';x.fillRect(246,16,218,130);x.fillStyle='#6b5d3f';x.fillText('Animals: one in each row stands out',355,36);
    ['A','B','C'].forEach(function(r,k){x.fillText(r,262,66+k*28);for(var i=0;i<5;i++){x.beginPath();x.arc(290+i*36,62+k*28,9,0,7);x.stroke()}});
    x.fillStyle='#d8d1c0';x.fillRect(246,160,218,144);x.fillStyle='#6b5d3f';x.fillText('Circles 1–9: one of four floats',355,178);
    for(var c=0;c<9;c++){var cx=270+(c%3)*72,cy=204+Math.floor(c/3)*36;x.fillText(c+1,cx-16,cy+4);for(var q=0;q<4;q++){var a=q*Math.PI/2;x.beginPath();x.arc(cx+12+Math.cos(a)*10,cy+Math.sin(a)*10,5,0,7);x.stroke()}}}
   else if(key==='tno'){for(var k=0;k<5000;k++){x.fillStyle=Math.random()<0.5?'rgba(220,40,40,.7)':'rgba(40,160,90,.7)';x.fillRect(Math.random()*480,Math.random()*320,3,3)}
    x.fillStyle='rgba(255,255,255,.85)';x.fillRect(110,120,260,70);x.fillStyle='#333';x.font='14px system-ui,sans-serif';x.fillText('Random red and green dots: shapes and',240,148);x.fillText('a missing sector (V–VII) appear only in 3D',240,170)}
   else{x.fillStyle='#e9e4d8';x.fillRect(60,30,360,260);for(var k2=0;k2<7000;k2++){x.fillStyle='rgba(60,60,60,'+(0.25+Math.random()*0.5)+')';x.fillRect(60+Math.random()*357,30+Math.random()*257,2,2)}
    if(key==='lang2'){x.strokeStyle='#333';x.lineWidth=2;x.beginPath();for(var i=0;i<10;i++){var rr=i%2?12:28,aa=-Math.PI/2+i*Math.PI/5;x.lineTo(240+Math.cos(aa)*rr,160+Math.sin(aa)*rr)}x.closePath();x.stroke()}
    x.fillStyle='rgba(255,255,255,.85)';x.fillRect(110,250,260,30);x.fillStyle='#333';x.fillText(key==='lang2'?'Hidden pictures, plus a star visible with one eye':'Hidden pictures seen only in 3D, no glasses',240,270)}}
  tabs(W,[['Explore the tests',function(p){
    p.appendChild(el('p',null,'Each target has a fixed sideways shift printed on the plate. The angle it makes at the eye (the disparity, in seconds of arc) depends on the distance: hold the book twice as far away and every value halves.'));
    var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,320);
    l.appendChild(el('p',{'class':'ss-meta'},'Schematic plates (original drawings): they show the layout, not a working 3D image.'));
    var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var tsel=select(pan,'Test',Object.keys(STESTS).map(function(k){return [k,STESTS[k].n]}),go);
    var d=slider(pan,'Test distance',25,80,5,40,function(v){return v+' cm'},go);var tb=el('div');pan.appendChild(tb);
    var note=el('div',{'class':'ss-fb info'});pan.appendChild(note);
    var NOTE={titmus:'Fly: gross stereo; animals and circles: finer. The first three circles (800–200″) can be picked out with one eye from the sideways shift, so check: turn the book upside down and a true stereo response reverses (the circle sinks).',
     tno:'No monocular clues at all: a pass is strong evidence of binocular vision. Plate IV tests suppression; V–VII grade the threshold.',
     lang1:'No glasses, so good for toddlers. Watch the child’s eyes move from picture to picture, even if they cannot name them.',
     lang2:'The star is visible with one eye: if the child sees only the star, there is no proven stereopsis.'};
    function go(){drawPlate(cv,tsel.value);tb.innerHTML=plateTable(tsel.value,d.get());note.innerHTML=NOTE[tsel.value]+' Normal adult stereoacuity is about 40–60″; children reach adult levels at about 7–9 years.'}go()}],
   ['Random-dot demo',function(p){
    p.appendChild(el('p',null,'Each eye gets the same random dots, except that a square of dots is shifted sideways in one image. Either image alone shows nothing: only binocular vision reveals the square. If you can free-fuse (cross your eyes until the two images overlap) or have red-cyan glasses, try it.'));
    var wrap=el('div');wrap.style.maxWidth='520px';p.appendChild(wrap);var cv=canvas(wrap,480,240);var pan=el('div',{'class':'ss-panel'});p.appendChild(pan);
    var mode=seg(pan,'Show',[['one','One eye’s image'],['pair','Both images side by side'],['ana','Red-cyan (anaglyph)']],'pair',go);
    var sh=slider(pan,'Sideways shift',0,6,1,3,function(v){return v+' dots'},go);
    var shape=seg(pan,'Hidden shape',[['sq','Square'],['ring','Ring'],['T','Letter T']],'sq',go);
    var seed=12345;var nb=btn('New dots');nb.onclick=function(){seed=Math.floor(Math.random()*1e6)+1;go()};pan.appendChild(nb);
    function inShape(u,v){var s=shape.get();if(s==='sq')return u>0.3&&u<0.7&&v>0.3&&v<0.7;if(s==='ring'){var r=Math.hypot(u-0.5,v-0.5);return r>0.18&&r<0.32}return (v>0.25&&v<0.38&&u>0.25&&u<0.75)||(u>0.43&&u<0.57&&v>=0.38&&v<0.78)}
    function field(S,shift){var n=S,r=seed,a=[],i,j;function R(){r=(r*16807)%2147483647;return r/2147483647}for(i=0;i<n;i++){a[i]=[];for(j=0;j<n;j++)a[i][j]=R()>0.5}
     var b=a.map(function(c){return c.slice()});for(i=0;i<n;i++)for(j=0;j<n;j++){if(inShape(i/n,j/n)){var si=i+shift;b[i][j]=si<n?a[si][j]:R()>0.5}}
     for(i=0;i<n;i++)for(j=0;j<n;j++){if(!inShape(i/n,j/n)&&i>0&&inShape((i-shift)/n,j/n)&&!inShape(i/n,j/n))b[i][j]=R()>0.5}return [a,b]}
    function go(){var x=cv.x,n=72,px=3,F=field(n,sh.get());clear(cv,'#fff');var m=mode.get();
     function put(A,ox,col){x.fillStyle=col;for(var i=0;i<n;i++)for(var j=0;j<n;j++)if(A[i][j])x.fillRect(ox+i*px,12+j*px,px,px)}
     if(m==='one'){put(F[0],132,'#111')}else if(m==='pair'){put(F[1],20,'#111');put(F[0],244,'#111')}
     else{x.globalCompositeOperation='multiply';put(F[0],132,'rgb(255,0,0)');put(F[1],132,'rgb(0,255,255)');x.globalCompositeOperation='source-over'}}
    go()}],
   ['Practise: 7 patients',function(p){
    p.appendChild(el('p',null,'Show each target, listen to the answer, and record the finest level the patient gets right consistently. A patient who is guessing gets about one in four right by chance.'));
    var C=[{t:'Routine school check',h:'Girl, 8; vision 6/6 each eye; straight eyes.',test:['titmus'],th:40,a:0,o:['Normal stereoacuity for age','Reduced: suspect amblyopia','No stereopsis'],e:'40″ on the Titmus circles is normal adult-level stereoacuity.'},
     {t:'Unequal glasses power',h:'Boy, 6; right +0.50 D, left +4.00 D; vision 6/6 right, 6/18 left; eyes straight.',test:['titmus'],th:200,a:1,o:['Normal stereoacuity for age','Reduced stereoacuity, consistent with left anisometropic amblyopia','No stereopsis: must have a large squint'],e:'Reduced stereo (about 200″) with straight eyes and unequal refraction fits anisometropic amblyopia. Stereo often improves with glasses and treatment.'},
     {t:'Small squint suspected',h:'Boy, 7; left eye 6/12; tiny movement on cover test; fused 4 lights at near on Worth.',test:['titmus','tno'],th:400,a:1,o:['Normal stereoacuity','Gross stereopsis only: fits monofixation (microtropia)','No binocular vision at all'],e:'Gross stereopsis (here 400″) with peripheral fusion and a small squint is typical of monofixation syndrome.'},
     {t:'Long-standing inward squint',h:'Woman, 24; constant right esotropia since age 1; never treated.',test:['titmus'],th:0,a:2,o:['Normal stereoacuity','Reduced stereoacuity','No measurable stereopsis'],e:'Infantile-onset constant esotropia usually leaves no measurable stereopsis.'},
     {t:'Clever child',h:'Boy, 9; left eye 6/36 (dense amblyopia); keen to "pass the test". Titmus first, then TNO.',test:['titmus','tno'],th:0,cheat:true,a:2,o:['Stereoacuity 200″','Normal stereoacuity','No true stereopsis: circles 1–3 answered from monocular clues'],e:'He gets circles 1–3 (visible with one eye from the sideways shift) but nothing finer, the answer does not reverse with the book upside down, and he fails the random-dot TNO. Always confirm a Titmus result with a random-dot test or the upside-down check.'},
     {t:'Toddler screen',h:'Girl, 3; parents worried about a squint in photographs; eyes straight on testing.',test:['lang1'],th:550,a:0,o:['Pass: random-dot stereopsis present, which argues against a constant squint','Fail: refer for amblyopia','Test not valid at this age'],e:'Finding all three Lang I pictures (down to 550″) shows random-dot stereopsis: a constant squint is unlikely. Photographs with a wide nasal bridge often suggest a false squint (pseudo-esotropia).'},
     {t:'Pre-school check',h:'Boy, 5; vision 6/6 right, 6/24 left.',test:['lang2'],th:9999,mono:true,a:1,o:['Pass','Only the monocular star seen: no proven stereopsis; refer','Normal for age'],e:'Seeing only the star (visible with one eye) means no random-dot stereopsis was shown. With unequal vision, refer for amblyopia assessment.'}];
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     var log=el('div',{'class':'ss-panel'});
     c.test.forEach(function(k){var T=STESTS[k];var b=el('div',{'class':'ss-panel'});b.style.marginBottom='8px';b.appendChild(el('div',{'class':'ss-h'},T.n));var r=el('div',{'class':'ss-row'});b.appendChild(r);
      T.p.forEach(function(pl){var bt=btn(pl[0]);bt.onclick=function(){var ok,txt;
        if(pl[3]==='mono'){txt='"A star!" (points at it)';}
        else{var sees=c.th>0&&pl[2]>=c.th;var cheat=c.cheat&&pl[4]===1;ok=sees||cheat;
         if(pl[3]==='wing'){txt=ok?'Reaches up and pinches the air above the wing.':'Touches the flat page: "It’s a picture of a fly."'}
         else if(pl[3]==='pic'){txt=ok?'Names it: "'+pl[0].toLowerCase()+'!" and the eyes go straight to it.':'"I can’t see anything", eyes wander over the card.'}
         else if(pl[3]==='shape'){txt=ok?'Names the shapes correctly.':'Cannot see any shapes.'}
         else{var dirs=['top','bottom','left','right'];var right=dirs[(pl[0].length+(pl[2]|0))%4];var g=ok?right:(Math.random()<0.25?right:dirs[(dirs.indexOf(right)+1+Math.floor(Math.random()*3))%4]);
          txt=ok?'"The '+g+' one comes forward." (correct)':'"Maybe the '+g+' one?" ('+(g===right?'correct by chance':'wrong')+')'}}
        log.insertBefore(el('p',{style:'margin:2px 0;font-size:14px'},'<b>'+pl[0]+':</b> '+txt),log.firstChild.nextSibling)};r.appendChild(bt)});
      if(k==='titmus'){var up=btn('Turn the book upside down (circle 2)');up.onclick=function(){var real=c.th>0&&c.th<=400;log.insertBefore(el('p',{style:'margin:2px 0;font-size:14px'},'<b>Upside-down check:</b> '+(real?'"Now the circle goes back into the page."':c.cheat?'"Same one still pops out."':'"They all look flat."')),log.firstChild.nextSibling)};b.appendChild(up)}
      area.appendChild(b)});
     log.appendChild(el('div',{'class':'ss-h'},'Patient’s answers (newest first)'));area.appendChild(log);
     var f=el('div',{'class':'ss-panel'});area.appendChild(f);f.appendChild(el('div',{'class':'ss-h'},'Record and interpret'));
     var vals=[[0,'No stereopsis shown']];c.test.forEach(function(k){STESTS[k].p.forEach(function(pl){if(pl[2]&&!vals.some(function(v){return v[0]===pl[2]}))vals.push([pl[2],pl[2]+'″ ('+pl[0]+')'])})});
     var rs=select(f,'Finest level',vals.sort(function(a,b){return b[0]-a[0]}));var ch=-1,q=el('div',{'class':'ss-opts'});f.appendChild(q);
     c.o.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){ch=k;[].forEach.call(q.children,function(z){z.style.outline=''});b.style.outline='3px solid #1D4E89'};q.appendChild(b)});
     var res=el('div'),go=btn('Check','pri');f.appendChild(go);f.appendChild(res);
     go.onclick=function(){var want=c.th>2000?0:c.th;var lv=+rs.value===want,dx=ch===c.a;fb(res,lv&&dx?'ok':(lv||dx)?'warn':'no','<b>Level: '+(lv?'✔':'✘ the answer is '+(want?want+'″':'no stereopsis shown'))+'. Interpretation: '+(dx?'✔':'✘')+'.</b> '+c.e)}});
    p.appendChild(area)}]]);
 };

 /* ---------- Synoptophore ---------- */
 /* patient: obj (objective angle, degrees, + convergent), subj (subjective angle or null), supp (suppression near the fovea), fus [conv, div] range around subj or null, stereo bool */
 function synMake(parent,P,hidden){
  var wrap=el('div',{'class':'ss-wrap'});parent.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,320);
  l.appendChild(el('p',{'class':'ss-meta'},'Top: the instrument seen from above, with the right tube movable. Bottom: what the patient sees. Original drawings.'));
  var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
  var sl=seg(pan,'Slides',[['sp','Grade 1: lion and cage'],['fu','Grade 2: fusion pair'],['st','Grade 3: stereo pair']],'sp',draw);
  var arm=slider(pan,'Right tube',-30,40,1,0,function(v){return (v>0?'+':v<0?'−':'')+Math.abs(v)+'° '+(v>0?'convergent':v<0?'divergent':'')+' (≈'+Math.round(Math.abs(v)*1.75)+'Δ)'},draw);
  var fl=btn('Flash the lights alternately');pan.appendChild(fl);var mv=el('div',{'class':'ss-meta'});mv.style.margin='6px 0';pan.appendChild(mv);
  fl.onclick=function(){var d=arm.get()-P.obj;flashT=Date.now();mv.innerHTML=Math.abs(d)<1?'<b>No movement</b> of either eye: the tube is at the <b>objective angle</b>.':'The right eye moves <b>'+(d>0?'inwards':'outwards')+'</b> to take up fixation when its light comes on: move the tube '+(d>0?'out (less convergent)':'in (more convergent)')+'.';anim()};
  var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div');pan.appendChild(ex);var flashT=0;
  function anim(){var t=Date.now()-flashT;draw();if(t<1600)requestAnimationFrame(anim)}
  function state(){var a=arm.get(),s=sl.get(),off=P.subj==null?99:a-P.subj,hid=P.supp&&Math.abs(a-P.obj)<5;
   if(s==='sp'){if(hid)return {k:'gone',t:'The lion has disappeared. I can only see the cage.'};if(P.subj==null)return {k:'two',off:a-P.obj+6,t:'The lion jumps from one side of the cage to the other; I can never get it inside.'};
    if(Math.abs(off)<1.5)return {k:'in',t:'The lion is inside the cage.'};return {k:'two',off:off,t:'The lion is to the '+(off>0?'left':'right')+' of the cage.'}}
   if(!P.fus||P.subj==null||hid)return {k:hid?'gone':'two',off:hid?0:(P.subj==null?a-P.obj+6:off),t:hid?'I can only see one picture (one is suppressed).':'I see two separate pictures; they never join into one.'};
   if(off<=P.fus[0]&&off>=-P.fus[1]){if(s==='st')return {k:'one',t:P.stereo?'One picture, and the bucket stands out in front of the ring.':'One picture, but it looks completely flat.'};return {k:'one',t:Math.abs(off)<1.5?'One picture, with both the tail and the flowers.':'Still one clear picture ('+(off>0?'converging':'diverging')+').'}}
   return {k:'two',off:off,t:'It has broken into two pictures.'}}
  function draw(){var x=cv.x,a=arm.get(),S=state(),s=sl.get();clear(cv,'#eef2f6');
   // instrument from above
   x.fillStyle='#d9e1ea';x.fillRect(0,0,480,130);x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Synoptophore from above',8,16);
   var t=Date.now()-flashT,lit=t<1600?(Math.floor(t/400)%2?'L':'R'):'';
   function tube(cx,ang,lab,on){x.save();x.translate(cx,118);x.rotate(ang*Math.PI/180);x.fillStyle='#53657a';x.fillRect(-14,-92,28,92);x.fillStyle=on?'#ffe066':'#9fb3c8';x.fillRect(-12,-98,24,10);x.restore();x.fillStyle='#1b2a3a';x.textAlign='center';x.fillText(lab,cx,128)}
   tube(150,0,'Left tube (fixed)',lit==='L');tube(330,-a,'Right tube',lit==='R');
   x.strokeStyle='#1D4E89';x.beginPath();x.arc(330,118,40,-Math.PI/2,-Math.PI/2-a*Math.PI/180,a>0);x.stroke();
   // eye movement hint
   var mvx=0;if(lit==='R'&&Math.abs(a-P.obj)>=1)mvx=(a-P.obj>0?-1:1)*Math.min(5,Math.abs(a-P.obj)/3);
   [[150,0],[330,mvx]].forEach(function(e){x.fillStyle='#fff';x.beginPath();x.ellipse(e[0],118,13,6,0,0,7);x.fill();x.fillStyle='#5a3b1f';x.beginPath();x.arc(e[0]+e[1],118,3.5,0,7);x.fill()});
   // patient's view
   x.fillStyle='#fdfcf7';x.fillRect(80,140,320,170);x.strokeStyle='#c9d6e6';x.strokeRect(80,140,320,170);var cx=240,cy=225;
   function cage(px){x.strokeStyle='#333';x.lineWidth=2;x.strokeRect(px-40,cy-45,80,90);for(var i=1;i<5;i++){x.beginPath();x.moveTo(px-40+i*16,cy-45);x.lineTo(px-40+i*16,cy+45);x.stroke()}x.lineWidth=1}
   function lion(px){x.fillStyle='#d98c1f';x.beginPath();x.arc(px,cy-8,22,0,7);x.fill();x.fillStyle='#f2c46d';x.beginPath();x.arc(px,cy-8,13,0,7);x.fill();x.fillStyle='#333';x.fillRect(px-6,cy-12,3,3);x.fillRect(px+3,cy-12,3,3);x.fillStyle='#d98c1f';x.fillRect(px-14,cy+12,28,22)}
   function house(px,tail,flow){x.strokeStyle='#2e4a6b';x.lineWidth=2;x.strokeRect(px-34,cy-10,68,48);x.beginPath();x.moveTo(px-40,cy-10);x.lineTo(px,cy-46);x.lineTo(px+40,cy-10);x.stroke();if(tail){x.fillStyle='#8a5a2b';x.fillRect(px+14,cy-42,10,18)}if(flow){x.fillStyle='#d23b6a';for(var i=0;i<3;i++){x.beginPath();x.arc(px-24+i*10,cy+44,4,0,7);x.fill()}}x.lineWidth=1}
   function ring(px,raised){x.strokeStyle='#2e4a6b';x.lineWidth=3;x.beginPath();x.arc(px,cy,40,0,7);x.stroke();x.fillStyle=raised?'#1D4E89':'#8aa4c2';x.fillRect(px-14+(raised?-4:0),cy-14+(raised?-4:0),28,28);if(raised){x.strokeStyle='rgba(0,0,0,.25)';x.strokeRect(px-14,cy-14,28,28)}x.lineWidth=1}
   var o=clamp((S.off||0)*-6,-140,140);
   if(s==='sp'){if(S.k==='in'){cage(cx);lion(cx);cage(cx)}else if(S.k==='gone')cage(cx);else{cage(cx-o/2);lion(cx+o/2)}}
   else if(s==='fu'){if(S.k==='one')house(cx,true,true);else if(S.k==='gone')house(cx,true,false);else{house(cx-o/2-30,true,false);house(cx+o/2+30,false,true)}}
   else{if(S.k==='one')ring(cx,P.stereo);else if(S.k==='gone')ring(cx,false);else{ring(cx-o/2-30,false);ring(cx+o/2+30,false)}}
   say.textContent=S.t;
   ex.innerHTML='<p class="ss-meta" style="margin:6px 0 0">Objective angle: tube where flashing gives no eye movement. Subjective angle: tube where the patient puts the lion in the cage. Equal = normal retinal correspondence; subjective 0 with a squint = harmonious ARC; in between = unharmonious ARC. 1° ≈ 1.75Δ.</p>'+(hidden?'':'<p class="ss-meta" style="margin:4px 0 0">Hidden answer: objective '+P.obj+'°, subjective '+(P.subj==null?'not measurable':P.subj+'°')+(P.fus?'; fusion range +'+P.fus[0]+'° to −'+P.fus[1]+'° around the subjective angle':'')+'.</p>')}
  draw();return {draw:draw}}
 M.synopt=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var C=[{t:'Straight eyes, routine',h:'Optometry student, 21, volunteering. No squint.',P:{obj:0,subj:0,fus:[25,5],stereo:true},corr:'NRC',g:3},
   {t:'Esotropia in a young adult',h:'Man, 19, right esotropia since age 6 (after a fever), wants surgery; no diplopia.',P:{obj:15,subj:15,fus:[12,4],stereo:false},corr:'NRC',g:2},
   {t:'Esotropia since infancy',h:'Woman, 23, constant right esotropia since age 1.',P:{obj:12,subj:0,fus:null,stereo:false},corr:'HARC',g:1},
   {t:'Esotropia with an odd response',h:'Boy, 12, constant left esotropia since age 3.',P:{obj:18,subj:8,fus:null,stereo:false},corr:'UARC',g:1},
   {t:'Exotropia, amblyopic eye',h:'Man, 35, right exotropia since childhood; right eye 6/60.',P:{obj:-20,subj:null,supp:true,fus:null,stereo:false},corr:'none',g:0},
   {t:'Intermittent exotropia',h:'Girl, 10, right eye drifts out when tired; straight most of the day.',P:{obj:-14,subj:-14,fus:[18,10],stereo:true},corr:'NRC',g:3}];
  tabs(W,[['Explore',function(p){p.appendChild(el('p',null,'A patient with a right esotropia of 12° and normal correspondence. Flash the lights and move the tube to find the objective angle; then use each set of slides.'));synMake(p,{obj:12,subj:12,fus:[15,4],stereo:true},false)}],
   ['Practise: 6 patients',function(p){p.appendChild(el('p',null,'Measure the objective and subjective angles, work out the correspondence and the highest grade of binocular vision, and the fusion range where there is one.'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));synMake(area,c.P,true);
     var f=el('div',{'class':'ss-panel'});area.appendChild(f);f.appendChild(el('div',{'class':'ss-h'},'Record your findings (degrees; + convergent, − divergent)'));
     function num(lab){var r=row(f,lab);var n=el('input',{type:'number',step:1,value:0,'aria-label':lab});r.appendChild(n);r.appendChild(el('span',{'class':'ss-meta'},'°'));return n}
     var ob=num('Objective angle'),sb=num('Subjective angle');var nm=el('label',{style:'font-size:14px'},'<input type="checkbox"> subjective angle not measurable');f.appendChild(nm);
     var co=select(f,'Correspondence',[['NRC','Normal (NRC)'],['HARC','Harmonious ARC'],['UARC','Unharmonious ARC'],['none','Not testable (suppression)']]);
     var gr=select(f,'Highest grade',[['0','None'],['1','Grade 1: simultaneous perception'],['2','Grade 2: fusion'],['3','Grade 3: stereopsis']]);
     var res=el('div'),go=btn('Check','pri');f.appendChild(go);f.appendChild(res);
     go.onclick=function(){var P=c.P,out=[],ok=0;function m(l,b){if(b)ok++;out.push('<li>'+l+' '+(b?'✔':'✘')+'</li>')}
      m('Objective angle (answer '+P.obj+'°)',Math.abs(+ob.value-P.obj)<=1);
      var nmv=nm.querySelector('input').checked;m('Subjective angle (answer '+(P.subj==null?'not measurable':P.subj+'°')+')',P.subj==null?nmv:(!nmv&&Math.abs(+sb.value-P.subj)<=1));
      m('Correspondence (answer '+{NRC:'NRC',HARC:'harmonious ARC',UARC:'unharmonious ARC',none:'not testable'}[c.corr]+')',co.value===c.corr);m('Grade (answer '+c.g+')',+gr.value===c.g);
      var extra=P.subj!=null&&P.obj!==P.subj?' Angle of anomaly = objective − subjective = '+(P.obj-P.subj)+'°.':'';if(P.fus)extra+=' Fusion range: from '+(P.subj-P.fus[1])+'° to +'+(P.subj+P.fus[0])+'°.';
      if(c.corr==='NRC'&&P.obj!==0)extra+=' Normal correspondence with fusion: a good chance of binocular single vision after the squint is corrected.';
      if(c.corr==='HARC'||c.corr==='UARC')extra+=' Abnormal correspondence: check for postoperative diplopia with prisms before surgery.';
      fb(res,ok===4?'ok':ok>=2?'warn':'no','<b>'+ok+' of 4.</b><ul style="margin:6px 0">'+out.join('')+'</ul>'+extra)}});
    p.appendChild(area)}]]);
 };

 /* ---------- Worth four-dot and Bagolini striated glasses ---------- */
 var WCOND=[['bsv','Normal binocular single vision (straight eyes)'],['supL','Left eye suppressed'],['supR','Right eye suppressed'],['alt','Alternating suppression'],
  ['eso','Esotropia with diplopia (normal correspondence)'],['exo','Exotropia with diplopia (normal correspondence)'],['rhyp','Right hypertropia with diplopia'],
  ['harc','Esotropia with harmonious anomalous correspondence (HARC)'],['mono','Monofixation: small left central suppression scotoma']];
 /* state: test 'w'|'b', cond, dev (Δ), dist 'n'|'d', red 'R'|'L'; phase 0/1 for rivalry and alternation */
 function wPercept(st,phase){var c=st.cond,show={R:true,L:true},gapL=false,shift={x:0,y:0},tropia=false;
  if(c==='supL')show.L=false;if(c==='supR')show.R=false;if(c==='alt'){if(phase)show.R=false;else show.L=false}
  var s=Math.min(175,30+st.dev*4.5);if(c==='eso')shift.x=s;if(c==='exo')shift.x=-s;if(c==='rhyp')shift.y=Math.min(120,24+st.dev*5);
  if(c==='harc'||c==='mono')tropia=true;
  if(c==='mono'){if(st.test==='w'&&st.dist==='d')show.L=false;if(st.test==='b')gapL=true}
  return {show:show,shift:shift,gapL:gapL,tropia:tropia}}
 function wDraw(cv,st,phase){var x=cv.x,P=wPercept(st,phase);clear(cv,'#06080b');x.fillStyle='#5f6b7a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Patient’s view',10,18);
  var cx=240,cy=160;
  if(st.test==='w'){var R=st.dist==='n'?62:24,r=st.dist==='n'?14:7;
   x.fillStyle='#8a96a6';x.fillText(st.dist==='n'?'Torch at 33 cm':'Lights at 6 m',10,34);
   var lensR=st.red==='R'?'red':'green';
   function eyeDots(eye){var col=(eye==='R')===(lensR==='red')?'red':'green',o=eye==='R'?P.shift:{x:0,y:0},pts=col==='red'?[[0,-R]]:[[-R,0],[R,0]];pts.push([0,R]);return pts.map(function(p){return {x:cx+p[0]+o.x,y:cy+p[1]+o.y,col:col,white:p[1]===R}})}
   var both=P.show.R&&P.show.L&&!P.shift.x&&!P.shift.y,ds=[];
   if(P.show.R)ds=ds.concat(eyeDots('R'));if(P.show.L)ds=ds.concat(eyeDots('L'));
   ds.forEach(function(d){if(both&&d.white&&d.col!==(phase?'red':'green'))return;var col=d.col==='red'?'rgba(255,40,40,0.95)':'rgba(40,235,90,0.95)';glowDot(x,d.x,d.y,r*0.55,col);x.fillStyle=col;x.beginPath();x.arc(d.x,d.y,r*0.7,0,7);x.fill()})}
  else{x.fillStyle='#8a96a6';x.fillText('Spot light through Bagolini glasses',10,34);
   function streak(eye){var o=eye==='R'?P.shift:{x:0,y:0},a=eye==='R'?-Math.PI/4:Math.PI/4,c=Math.cos(a)*210,s=Math.sin(a)*210,px=cx+o.x,py=cy+o.y;
    x.save();x.strokeStyle='#ffe6b0';x.lineCap='round';
    function seg(t0,t1){x.globalAlpha=0.25;x.lineWidth=7;x.beginPath();x.moveTo(px+c*t0,py+s*t0);x.lineTo(px+c*t1,py+s*t1);x.stroke();x.globalAlpha=0.9;x.lineWidth=2;x.stroke()}
    if(eye==='L'&&P.gapL){seg(-1,-0.16);seg(0.16,1)}else seg(-1,1);x.restore();
    if(st.labels){x.fillStyle='#9fb3c8';x.font='12px system-ui,sans-serif';x.fillText(eye==='R'?'right eye':'left eye',px+c*0.8+(eye==='R'?8:-70),py+s*0.8)}
    glowDot(x,px,py,4,'rgba(255,250,225,0.9)')}
   if(P.show.L)streak('L');if(P.show.R)streak('R')}
  return P}
 function wSay(st,phase){var P=wPercept(st,phase);
  if(st.test==='w'){var redR=st.red==='R';
   if(!P.show.R||!P.show.L){var seen=P.show.R?'R':'L';var red=(seen==='R')===redR;
    if(st.cond==='alt')return 'Sometimes 2 red lights, sometimes 3 green lights: they keep switching.';return red?'I see 2 lights, both red.':'I see 3 lights, all green.'}
   if(P.shift.x||P.shift.y){var redEye=redR?'R':'L',rp=redEye==='R'?P.shift:{x:-P.shift.x,y:-P.shift.y};
    var where=P.shift.y?(rp.y>0?'below':'above'):(rp.x>0?'to the right of':'to the left of');return 'I see 5 lights: 2 red '+where+' 3 green.'}
   return 'I see 4 lights: one red, two green, and the bottom one keeps changing between red and green.'}
  if(!P.show.R||!P.show.L){if(st.cond==='alt')return 'One line, then the other: they keep swapping.';return 'I see one light with only one line through it, running from '+(P.show.R?'lower left to upper right.':'upper left to lower right.')}
  if(P.shift.x||P.shift.y)return 'I see two lights, each with its own line. The lines do not cross at a light.';
  if(P.gapL)return 'A cross, but one line has a small gap near the light.';return 'A perfect cross (X) with the light in the middle.'}
 function wExplain(st){var c=st.cond,redR=st.red==='R',t='';
  var map={bsv:'Fusion with normal binocular single vision.',supL:'Left eye suppression (typical of left amblyopia or a left squint).',supR:'Right eye suppression.',alt:'Alternating suppression: each eye takes its turn, usually with equal vision (alternating squint).',
   eso:'Uncrossed diplopia: each eye’s image appears on its own side. That means an esodeviation (for example a sixth nerve palsy).',exo:'Crossed diplopia: each eye’s image appears on the opposite side. That means an exodeviation.',
   rhyp:'Vertical diplopia: the higher eye sees its image lower. The right eye’s lights are lower, so this is a right hyperdeviation.',
   harc:'The patient fuses (4 lights, or a cross) although the cover test shows a manifest esotropia: harmonious anomalous retinal correspondence.',
   mono:'Monofixation (microtropia): the small left central scotoma swallows the distance dots (2 red at 6 m with red over the right eye) but not the larger near pattern (4 lights at 33 cm). With Bagolini, a gap in the left streak.'};
  t=map[c];if(st.test==='w'&&!redR)t+=' <b>Note:</b> the red lens is over the left eye here, so swap the usual rules (red lights now belong to the left eye).';
  if(st.test==='w')t+=' At 33 cm the four dots fall about 6° apart on the retina (peripheral fusion); at 6 m only about 1.25° (central fusion).';
  return t}
 M.worth=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  tabs(W,[['Explore Worth 4-dot and Bagolini',function(p){
    p.appendChild(el('p',null,'Choose the patient’s binocular state, then see what they report with each test. Red goggles go over the right eye by convention; try swapping them to see how the reading flips.'));
    var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var left=el('div');wrap.appendChild(left);var cv=canvas(left,480,320);
    var cap=left.appendChild(el('p',{'class':'ss-meta'},'Torch layout in this simulator: red at the top, green at the sides, white at the bottom (layouts vary between makers).'));
    var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var st={test:'w',cond:'bsv',dev:15,dist:'n',red:'R',labels:true};
    var t1=seg(pan,'Test',[['w','Worth 4-dot'],['b','Bagolini glasses']],'w',function(){st.test=t1.get();vis();go()});
    var d1=seg(pan,'Distance',[['n','Near 33 cm'],['d','Distance 6 m']],'n',function(){st.dist=d1.get();go()});
    var r1=seg(pan,'Red lens over',[['R','Right eye'],['L','Left eye']],'R',function(){st.red=r1.get();go()});
    var lb=seg(pan,'Label streaks',[[true,'Show'],[false,'Hide']],true,function(){st.labels=lb.get();go()});
    var cs=select(pan,'Patient',WCOND,function(){st.cond=cs.value;vis();go()});
    var dv=slider(pan,'Deviation',4,30,1,15,function(v){return v+'Δ'},function(){st.dev=dv.get();go()});
    var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div',{'class':'ss-fb info'});pan.appendChild(ex);
    function vis(){d1.row.style.display=r1.row.style.display=st.test==='w'?'':'none';lb.row.style.display=st.test==='b'?'':'none';cap.style.display=st.test==='w'?'':'none';if(dv)dv.row.style.display=/eso|exo|rhyp/.test(st.cond)?'':'none'}
    var ph=0;function go(){wDraw(cv,st,ph);say.textContent=wSay(st,ph);ex.innerHTML='<b>What it means:</b> '+wExplain(st)}
    vis();go();var iv=setInterval(function(){if(!document.body.contains(cv.c)){clearInterval(iv);return}if(cv.c.offsetParent===null)return;ph=1-ph;wDraw(cv,st,ph);if(st.cond==='alt')say.textContent=wSay(st,ph)},st.cond==='alt'?1400:900)}],
   ['Practise: read 12 results',function(p){
    p.appendChild(el('p',null,'Each picture is what the patient sees. Interpret it.'));
    function Q(st,h,q,o,a,e){st.dev=st.dev||14;st.labels=st.labels==null?true:st.labels;return {q:h+' '+q,o:o,a:a,e:e,draw:function(cv){wDraw(cv,st,1)}}}
    var WO=['Fusion (normal binocular single vision)','Left eye suppression','Right eye suppression','Uncrossed diplopia: esodeviation','Crossed diplopia: exodeviation','Right hyperdeviation'];
    quiz(p,[
     Q({test:'w',cond:'supL',dist:'n',red:'R'},'Boy, 6, with left amblyopia. Red goggle over the right eye, torch at 33 cm.','What does this mean?',WO,1,'Two red lights: only the right eye (red lens) is seeing. The left eye is suppressed.'),
     Q({test:'w',cond:'supR',dist:'n',red:'R'},'Woman, 40, right eye turned in since childhood. Red over the right eye.','What does this mean?',WO,2,'Three green lights: only the left eye (green lens) is seeing; the right eye is suppressed.'),
     Q({test:'w',cond:'eso',dist:'d',red:'R',dev:14},'Man, 58, diabetic, new horizontal double vision at distance. Red over the right eye, lights at 6 m.','What does this mean?',WO,3,'Red (right eye) lights on the right: each eye’s image is on its own side, uncrossed diplopia, so an esodeviation. Check abduction: sixth nerve palsy is likely.'),
     Q({test:'w',cond:'exo',dist:'n',red:'R',dev:16},'Girl, 14, intermittent exotropia that has become constant. Red over the right eye.','What does this mean?',WO,4,'Red lights on the left: crossed diplopia, exodeviation.'),
     Q({test:'w',cond:'exo',dist:'n',red:'L',dev:16},'The technician put the goggles on with the red lens over the LEFT eye. The red lights are on the right.','What does this mean?',WO,4,'Red now belongs to the left eye. The left eye’s image is on the right side: crossed diplopia, exodeviation. Always check which eye has the red lens.'),
     Q({test:'w',cond:'rhyp',dist:'n',red:'R',dev:8},'Man, 45, vertical double vision after a head injury. Red over the right eye.','What does this mean?',WO,5,'The red (right eye) lights are lower. The higher eye sees its image lower: right hyperdeviation.'),
     Q({test:'w',cond:'mono',dist:'d',red:'R'},'Boy, 7, eyes look straight; vision 6/6 right, 6/12 left. At 33 cm he saw 4 lights. This is at 6 m.','What is the most likely diagnosis?',['Monofixation syndrome (microtropia) with a left central suppression scotoma','Normal binocular single vision','Alternating suppression','Harmonious ARC with a large squint'],0,'Fusion at near but left suppression at distance means peripheral fusion with a central scotoma: monofixation. Confirm with the 4Δ base-out test.'),
     Q({test:'w',cond:'harc',dist:'n',red:'R'},'Woman, 25, constant right esotropia of 20Δ since age 2 on the cover test. Red over the right eye.','What does a 4-light response mean here?',['Harmonious anomalous retinal correspondence','Normal fusion: the squint must be latent','Right eye suppression','Uncrossed diplopia'],0,'Four lights with a manifest squint means the eyes have adapted their correspondence: harmonious ARC. Do not promise fusion after surgery; check for postoperative diplopia risk with prisms first.'),
     Q({test:'b',cond:'bsv'},'Adult, straight eyes, Bagolini glasses.','What does this mean?',['Fusion (normal binocular single vision)','Left eye suppression','Central suppression scotoma','Diplopia'],0,'A symmetrical cross through a single light means fusion. With straight eyes, this is normal binocular single vision.'),
     Q({test:'b',cond:'supL'},'Child with a left esotropia. Bagolini glasses (right eye sees the line from lower left to upper right).','What does this mean?',['Left eye suppression','Right eye suppression','Fusion','Crossed diplopia'],0,'The line from upper left to lower right (the left eye’s) is missing: left eye suppression. If unsure which line is which, cover one eye for a moment.'),
     Q({test:'b',cond:'mono',labels:true},'Boy, 7, small-angle squint suspected. Bagolini glasses.','What does this mean?',['Small central suppression scotoma in the left eye (monofixation)','Normal fusion','Total left suppression','Diplopia'],0,'A gap in one streak near the light means a small central suppression scotoma in that eye, with peripheral fusion: monofixation syndrome.'),
     Q({test:'b',cond:'eso',dev:12},'Man, 62, new double vision. Bagolini glasses.','The right eye’s light and line are to the right. What does this mean?',['Uncrossed diplopia: esodeviation','Crossed diplopia: exodeviation','Fusion','Left suppression'],0,'Each eye’s image on its own side is uncrossed diplopia: esodeviation.')],'Worth and Bagolini drill')}]]);
 };

 return M;
})();
