/* RPC Rounds hands-on skill simulators: teaching models (not physical simulations).
   Original drawings and code. One file for eleven modules; each page calls SKSIM.<module>(root).
   The scored step runner is the same as in js/loadsim.js (IOL and ICL loading), plus number entry and caption cards.
   Modules: scrub, setup, pupil, sfiol, dilute, plugs, scrape, kerat, tono, specs, cxl.
   Sources: _dev/work/sk-*.js, assembled by _dev/tools/build_skillsims.py. */
var SKSIM=(function(){
 var CSS='.ss{font-size:16px;color:#1b2a3a}.ss *{box-sizing:border-box}'
 +'.ss .ss-wrap{display:grid;grid-template-columns:1fr;gap:14px}@media(min-width:900px){.ss .ss-wrap{grid-template-columns:minmax(300px,480px) 1fr}}'
 +'.ss canvas{width:100%;height:auto;border-radius:12px;background:#0c0f14;display:block;touch-action:manipulation}'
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
 +'.ss table.ss-t{border-collapse:collapse;font-size:14px;margin:6px 0;width:100%}.ss table.ss-t td,.ss table.ss-t th{border:1px solid #d5e3f3;padding:4px 8px;text-align:left;vertical-align:top}'
 +'.ss input[type=range]{flex:1;min-width:140px}.ss input[type=number]{border:1px solid #c9d6e6;border-radius:6px;padding:5px 8px;font-size:15px;width:120px}'
 +'.ss .ss-val{min-width:120px;font-weight:700;color:#1D4E89;font-variant-numeric:tabular-nums}'
 +'.ss .ss-opts{display:grid;gap:6px;margin:6px 0}.ss .ss-opt{text-align:left;border:1px solid #c9d6e6;background:#fff;border-radius:8px;padding:8px 12px;font-size:15px;cursor:pointer;color:#1b2a3a}'
 +'.ss .ss-opt.ok{border-color:#2E7D32;background:#E8F5E9;color:#1B5E20;font-weight:600}.ss .ss-opt.no{border-color:#C62828;background:#FDECEA;color:#8E1B1B}.ss .ss-opt.warn{border-color:#F9A825;background:#FFF8E1;color:#6b4e00}'
 +'.ss .ld-steps{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 8px}.ss .ld-dot{font-size:12px;border-radius:10px;padding:2px 8px;background:#eef2f7;color:#5f6b7a}'
 +'.ss .ld-dot.cur{background:#1D4E89;color:#fff}.ss .ld-dot.p2{background:#E8F5E9;color:#1B5E20}.ss .ld-dot.p1{background:#FFF8E1;color:#6b4e00}.ss .ld-dot.p0{background:#FDECEA;color:#8E1B1B}'
 +'.ss .ld-score{font-size:28px;font-weight:800;color:#1D4E89}'
 +'[data-theme=dark] .ss{color:#e8edf3}[data-theme=dark] .ss .ss-panel,[data-theme=dark] .ss .ss-item,[data-theme=dark] .ss .ss-opt{background:#1d2430;color:#e8edf3;border-color:#3a4a5e}'
 +'[data-theme=dark] .ss .ss-case,[data-theme=dark] .ss .ss-fb.info{background:#1a2230;color:#e8edf3}[data-theme=dark] .ss .ld-dot{background:#2a3444;color:#c9d4e0}';
 function el(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
 function css(){if(document.getElementById('sk-css'))return;var s=document.createElement('style');s.id='sk-css';s.textContent=CSS;document.head.appendChild(s)}
 function canvas(root,w,h){var c=el('canvas');var r=Math.min(2,window.devicePixelRatio||1);c.width=w*r;c.height=h*r;c.style.aspectRatio=w+'/'+h;var x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);root.appendChild(c);return {c:c,x:x,w:w,h:h}}
 function clear(cv,col){var x=cv.x;x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=col||'#0c0f14';x.fillRect(0,0,cv.c.width,cv.c.height);x.restore()}
 function fb(box,cls,html){box.innerHTML='<div class="ss-fb '+cls+'">'+html+'</div>'}
 function btn(txt,cls){return el('button',{'class':'ss-b'+(cls?' '+cls:''),type:'button'},txt)}
 function row(parent,label){var r=el('div',{'class':'ss-row'});if(label!=null)r.appendChild(el('label',null,label));parent.appendChild(r);return r}
 function rnd(a){return a[Math.floor(Math.random()*a.length)]}
 function tabs(root,list){var bar=el('div',{'class':'ss-tabs',role:'tablist'});root.appendChild(bar);var panes=[];
  list.forEach(function(t,k){var b=btn(t[0]);b.setAttribute('role','tab');bar.appendChild(b);var p=el('div');root.appendChild(p);panes.push([b,p,t[1],false]);b.onclick=function(){show(k)}});
  function show(k){panes.forEach(function(p,j){p[0].setAttribute('aria-pressed',j===k?'true':'false');p[1].style.display=j===k?'':'none';if(j===k&&!p[3]){p[3]=true;p[2](p[1])}})}
  show(0);return show}
 function caseList(parent,cases,on){var l=el('div',{'class':'ss-list'});parent.appendChild(l);var items=[];
  cases.forEach(function(c,k){var b=el('button',{'class':'ss-item',type:'button'},(k+1)+'. '+c.t);b.onclick=function(){pick(k)};items.push(b);l.appendChild(b)});
  function pick(k){items.forEach(function(b,j){b.setAttribute('aria-current',j===k?'true':'false')});on(cases[k],k)}
  return pick}
 /* text helpers for drawings */
 function lab(x,t,X,Y,col,sz,al){x.fillStyle=col||'#c9d4e0';x.font=(sz||12)+'px system-ui,sans-serif';x.textAlign=al||'left';x.fillText(t,X,Y);x.textAlign='left'}
 function rr(x,X,Y,W,H,R){x.beginPath();x.moveTo(X+R,Y);x.lineTo(X+W-R,Y);x.quadraticCurveTo(X+W,Y,X+W,Y+R);x.lineTo(X+W,Y+H-R);x.quadraticCurveTo(X+W,Y+H,X+W-R,Y+H);x.lineTo(X+R,Y+H);x.quadraticCurveTo(X,Y+H,X,Y+H-R);x.lineTo(X,Y+R);x.quadraticCurveTo(X,Y,X+R,Y);x.closePath()}
 /* single-best-answer drill with optional picture */
 function quiz(root,Q,title,W,H){
  var i=0,score=0,box=el('div',{'class':'ss-panel'});root.appendChild(box);
  function show(){if(i>=Q.length){box.innerHTML='<div class="ss-h">'+title+': done</div><p>Score: <b>'+score+' / '+Q.length+'</b></p>';var r=btn('Start again','pri');r.onclick=function(){i=0;score=0;show()};box.appendChild(r);return}
   var q=Q[i];box.innerHTML='<div class="ss-meta">'+title+' · problem '+(i+1)+' of '+Q.length+'</div>';
   if(q.draw){var w=el('div');w.style.maxWidth='480px';box.appendChild(w);var cv=canvas(w,W||480,H||300);q.draw(cv)}
   box.appendChild(el('p',{'class':'ss-h'},q.q));
   var o=el('div',{'class':'ss-opts'});box.appendChild(o);var f=el('div');box.appendChild(f);var done=false;
   var ord=q.o.map(function(_,k){return k});var rest=ord.filter(function(k){return k!==q.a});ord=rest.slice();ord.splice((i*3+1)%(q.o.length),0,q.a);var cb=null;
   ord.forEach(function(k){var b=el('button',{'class':'ss-opt',type:'button'},q.o[k]);if(k===q.a)cb=b;b.onclick=function(){if(done)return;done=true;if(k===q.a){score++;b.classList.add('ok')}else{b.classList.add('no');cb.classList.add('ok')}
     fb(f,k===q.a?'ok':'no',(k===q.a?'<b>Correct.</b> ':'<b>Not quite.</b> ')+q.e);var n=btn(i+1<Q.length?'Next problem':'See score','pri');n.onclick=function(){i++;show()};f.appendChild(n)};o.appendChild(b)})}
  show()}
 /* Scored bench runner.
    cfg: {cases:[{t,h,steps:function(st)->[step...],init:function(st)}], draw:function(cv,st), outcome:function(st)->[[cls,html]...], W,H}
    step: {s:'short name', t:'prompt', v:'view', kind:'choice'|'pick'|'slider'|'flip',
      choice: o:[{t,p,e,set}] (p and e may be functions of st)
      pick:   zones:[{x,y,w,h,p,e,set,n}] on the canvas (n names the zone)
      slider: min,max,step,val,fmt(v),grade(v,st)->{p,e,set}, plus optional live(st,v) to redraw
      flip:   lens drawn with st.flip; buttons to turn it over or accept; grade(st)->{p,e,set} }
    Points: 2 = right, 1 = acceptable or partly right, 0 = wrong. */
 function bench(root,cfg){
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  wrap.appendChild(el('p',{'class':'ss-meta'},'Choose a case. Each step scores 2 (right), 1 (acceptable) or 0 (wrong). Some runs hide a problem for you to spot, so look at every picture.'));
  var pick=caseList(wrap,cfg.cases,start);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,cfg.W||480,cfg.H||330);
  var cap=el('p',{'class':'ss-meta'},'Original drawings, not to scale.');left.appendChild(cap);
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);
  var S=null,zones=null;
  function redraw(){clear(cv);cfg.draw(cv,S.st)}
  cv.c.addEventListener('click',function(ev){if(!zones||!S||S.answered)return;var r=cv.c.getBoundingClientRect();var X=(ev.clientX-r.left)*cv.w/r.width,Y=(ev.clientY-r.top)*cv.h/r.height;
   for(var k=0;k<zones.length;k++){var z=zones[k];if(X>=z.x&&X<=z.x+z.w&&Y>=z.y&&Y<=z.y+z.h){S.st.mark={x:X,y:Y};answer(z);return}}});
  function val(v){return typeof v==='function'?v(S.st):v}
  function start(c){var st={};if(c.init)c.init(st);S={c:c,st:st,i:0,pts:[],answered:false};S.steps=c.steps(st);show()}
  function dots(){var d=el('div',{'class':'ld-steps'});S.steps.forEach(function(s,k){var cls='ld-dot'+(k===S.i?' cur':k<S.pts.length?' p'+S.pts[k].p:'');d.appendChild(el('span',{'class':cls},(k+1)+'. '+s.s))});return d}
  function show(){zones=null;S.answered=false;S.st.mark=null;
   if(S.i>=S.steps.length)return finish();
   var s=S.steps[S.i];S.st.view=s.v;S.st.cap=s.cap?val(s.cap):'';if(s.pre)s.pre(S.st);redraw();
   pan.innerHTML='';pan.appendChild(el('div',{'class':'ss-case'},'<b>'+S.c.t+'.</b> '+S.c.h));pan.appendChild(dots());
   pan.appendChild(el('p',{'class':'ss-h'},'Step '+(S.i+1)+' of '+S.steps.length+': '+val(s.t)));
   var body=el('div');pan.appendChild(body);S.fbox=el('div');pan.appendChild(S.fbox);
   if(s.kind==='choice'){var o=el('div',{'class':'ss-opts'});body.appendChild(o);var ord=s.o.map(function(_,k){return k});
     var sh=(S.i*5+2)%ord.length;ord=ord.slice(sh).concat(ord.slice(0,sh));
     ord.forEach(function(k){var it=s.o[k];var b=el('button',{'class':'ss-opt',type:'button'},val(it.t));it._b=b;b.onclick=function(){if(S.answered)return;answer(it)};o.appendChild(b)})}
   else if(s.kind==='pick'){zones=s.zones;body.appendChild(el('p',{'class':'ss-meta'},'Click or tap the picture.'))}
   else if(s.kind==='slider'){var r=row(body,s.lab||'');var inp=el('input',{type:'range',min:s.min,max:s.max,step:s.step,value:s.val,'aria-label':s.lab||'value'});var out=el('span',{'class':'ss-val'});r.appendChild(inp);r.appendChild(out);
     function upd(){out.innerHTML=s.fmt(+inp.value);if(s.live){s.live(S.st,+inp.value);redraw()}}inp.oninput=upd;upd();
     var go=btn(s.go||'Do it','pri');body.appendChild(go);go.onclick=function(){if(S.answered)return;inp.disabled=true;answer(s.grade(+inp.value,S.st))}}
   else if(s.kind==='num'){var r3=row(body,s.lab||'');var ni=el('input',{type:'number',step:'any','aria-label':s.lab||'value'});r3.appendChild(ni);if(s.unit)r3.appendChild(el('span',{'class':'ss-meta'},s.unit));
     var go3=btn('Check','pri');r3.appendChild(go3);go3.onclick=function(){if(S.answered)return;var v=parseFloat(ni.value);if(isNaN(v)){ni.focus();return}ni.disabled=true;answer(s.grade(v,S.st))}}
   else if(s.kind==='flip'){var r2=row(body);var f=btn(s.flipLab||'Turn it over');f.onclick=function(){if(S.answered)return;S.st.flip=!S.st.flip;S.st.flips=(S.st.flips||0)+1;redraw()};
     var ok=btn(s.okLab||'It is the right way up: use it','pri');ok.onclick=function(){if(S.answered)return;answer(s.grade(S.st))};r2.appendChild(f);r2.appendChild(ok)}}
  function answer(it){S.answered=true;var s=S.steps[S.i];var p=val(it.p),e=val(it.e);if(it.set)for(var k in it.set)S.st[k]=it.set[k];if(it.after)it.after(S.st);
   if(s.kind==='choice')s.o.forEach(function(o){var pp=val(o.p);if(o===it)o._b.classList.add(pp===2?'ok':pp===1?'warn':'no');else if(pp===2&&p<2)o._b.classList.add('ok')});
   S.pts.push({s:s.s,p:p,e:e});if(s.post)s.post(S.st);redraw();
   fb(S.fbox,p===2?'ok':p===1?'warn':'no',(p===2?'<b>Right.</b> ':p===1?'<b>Acceptable, but not best.</b> ':'<b>Not this.</b> ')+e);
   var n=btn(S.i+1<S.steps.length?'Next step':'See the result','pri');n.onclick=function(){S.i++;show()};S.fbox.appendChild(n)}
  function finish(){S.st.view='result';redraw();var tot=0,max=S.steps.length*2;S.pts.forEach(function(q){tot+=q.p});var pc=Math.round(100*tot/max);
   pan.innerHTML='';pan.appendChild(el('div',{'class':'ss-case'},'<b>'+S.c.t+'.</b> '+S.c.h));pan.appendChild(dots());
   pan.appendChild(el('div',{'class':'ld-score'},tot+' / '+max+' <span style="font-size:16px;font-weight:600">('+pc+'%)</span>'));
   pan.appendChild(el('p',{'class':'ss-h'},pc>=90?'Safe, clean loading and delivery.':pc>=70?'Mostly sound: review the amber and red steps.':'Not safe yet: go through the red steps and try again.'));
   (cfg.outcome(S.st)||[]).forEach(function(o){pan.appendChild(el('div',{'class':'ss-fb '+o[0]},o[1]))});
   var t='<table class="ss-t"><tr><th>Step</th><th>Score</th></tr>'+S.pts.map(function(q,k){return '<tr><td>'+(k+1)+'. '+q.s+'</td><td>'+(q.p===2?'2 ✓':q.p===1?'1 (acceptable)':'0 ✗')+'</td></tr>'}).join('')+'</table>';
   pan.appendChild(el('div',null,t));var a=btn('Try this case again','pri');a.onclick=function(){start(S.c)};pan.appendChild(a);
   var b=btn('Next case');b.style.marginLeft='6px';b.onclick=function(){var k=(cfg.cases.indexOf(S.c)+1)%cfg.cases.length;pick(k)};pan.appendChild(b)}
  pick(0)}
 /* caption card: a simple scene title with lines of text, for steps without a drawing */
 function card(x,cv,title,lines,col){lab(x,title,cv.w/2,40,col||'#ffcf5a',16,'center');(lines||[]).forEach(function(l,i){lab(x,l,cv.w/2,80+i*24,'#c9d4e0',14,'center')})}

 /* helpers for module files */
 function ch(s,v,tx,o,extra){var r={s:s,v:v,kind:'choice',t:tx,o:o.map(function(a){return {t:a[0],p:a[1],e:a[2],set:a[3],after:a[4]}})};if(extra)for(var k in extra)r[k]=extra[k];return r}
 function mkOut(FL,ok){return function(st){var o=[];for(var k in FL)if(st[k])o.push(FL[k]);if(!o.length)o.push(['ok',ok]);return o}}
 function skill(root,C,draw,FL,ok,Q,qt){css();var w=el('div',{'class':'ss'});root.appendChild(w);
  tabs(w,[['Practise the steps',function(p){bench(p,{cases:C,draw:draw,outcome:mkOut(FL,ok)})}],['Fix the problem',function(p){quiz(p,Q,qt)}]])}
 function eyeF(x,cx,cy,R,o){o=o||{};x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.fillStyle=o.iris||'#6a4a32';x.beginPath();x.arc(cx,cy,R*0.62,0,7);x.fill();
  x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,R*(o.pupil||0.3),0,7);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(cx-R*0.18,cy-R*0.2,R*0.05,0,7);x.fill()}
 var M={};
