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

 /* ---------- 1. Scrubbing, gowning, gloving and draping ---------- */
 M.scrub=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;
   if(v==='sink'){lab(x,'Scrub sink: forearms seen from the side',14,22);x.fillStyle='#8fb3d9';rr(x,40,250,400,40,8);x.fill();lab(x,'sink',240,276,'#0c0f14',12,'center');
    var down=st.handsDown;[[150,0],[300,0]].forEach(function(p){var ex=p[0],ey=200,hx=ex+70,hy=down?240:120;x.strokeStyle='#e8c7a8';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(ex,ey);x.lineTo(hx,hy);x.stroke();
     lab(x,'elbow',ex,ey+28,'#c9d4e0',11,'center');lab(x,'hand',hx,hy-14,'#c9d4e0',11,'center');x.fillStyle='#7fc8ff';for(var k=0;k<3;k++){var tx=down?hx-8:ex+4,ty=(down?hy:ey)+14+k*9;x.beginPath();x.arc(tx,ty,2.5,0,7);x.fill()}});
    lab(x,down?'Water runs from the elbows to the hands':'Water runs off at the elbows',240,320-8,down?'#ff8a80':'#9fe3a0',13,'center');return}
   if(v==='gown'){lab(x,'Sterile zone of a gowned and gloved person',14,22);x.fillStyle='#4f7fb0';rr(x,170,60,140,230,20);x.fill();x.fillStyle='rgba(159,227,160,.45)';x.fillRect(170,90,140,110);
    x.strokeStyle='#4f7fb0';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(180,100);x.lineTo(240,175);x.moveTo(300,100);x.lineTo(240,175);x.stroke();x.fillStyle='#e6f0c8';x.beginPath();x.arc(240,175,15,0,7);x.fill();
    x.fillStyle='#e8c7a8';x.beginPath();x.arc(240,40,22,0,7);x.fill();lab(x,'sterile: chest to waist, sleeves to above the elbow',240,310,'#9fe3a0',13,'center');lab(x,'not sterile: back, below the waist, neck, shoulders',240,328-6,'#ffb3a7',12,'center');
    if(st.touch){x.strokeStyle='#ff6b5a';x.lineWidth=3;x.beginPath();x.arc(240,40,30,0,7);x.stroke();lab(x,'glove touched the mask',360,44,'#ff8a80',13,'center')}return}
   if(v==='drape'){lab(x,'Surgeon’s view after skin preparation and draping',14,22);x.fillStyle='#3d6f98';x.fillRect(20,40,440,280);x.fillStyle='rgba(220,235,250,.25)';rr(x,130,90,220,170,80);x.fill();
    eyeF(x,240,175,62,{pupil:0.33});x.strokeStyle='#c0c7cf';x.lineWidth=3;x.beginPath();x.moveTo(170,110);x.lineTo(180,160);x.moveTo(310,110);x.lineTo(300,160);x.moveTo(170,240);x.lineTo(180,190);x.moveTo(310,240);x.lineTo(300,190);x.stroke();lab(x,'speculum',350,105,'#c9d4e0',11);
    if(st.lashOut){x.strokeStyle='#2b1d12';x.lineWidth=2;for(var i=0;i<9;i++){x.beginPath();x.moveTo(195+i*11,118);x.lineTo(190+i*11,104);x.stroke()}lab(x,'lashes in the field',240,290,'#ff8a80',13,'center')}
    else lab(x,'lashes and lid margins under the drape',240,290,'#9fe3a0',13,'center');return}
   card(x,cv,st.cap||'Scrub, gown, glove, drape',[])}
  var C=[
   {t:'Scrub, gown and closed gloving',h:'You are the first assistant for a list of cataract operations. Cap and mask are on.',init:function(st){st.trap=rnd(['none','touch'])},steps:function(st){return [
    ch('Before you scrub','card','Before you start, what do you do?',[
     ['Remove rings, watch and bracelets; nails short and unpolished; cap covers all hair; mask over nose and mouth',2,'Jewellery and long or varnished nails hold bacteria that scrubbing does not remove.'],
     ['Keep a plain wedding ring on: it is smooth',0,'Rings, even plain ones, carry high bacterial counts underneath; remove them.'],
     ['Put the mask on after scrubbing',0,'Cap and mask go on before the scrub; touching them after would contaminate your hands.',{dirty:true}]],{cap:'Before scrubbing'}),
    ch('Scrub method','sink','Which hand antisepsis do you use for the first case of the day?',[
     ['A timed surgical scrub with chlorhexidine or povidone-iodine (or a surgical alcohol hand rub used as its label says), after a plain wash if hands are visibly dirty',2,'Both are accepted (WHO). Follow the product time; a nail pick or brush only for the first scrub of the day if your unit uses one.'],
     ['A 30-second social hand wash with soap',0,'Not enough for surgery: it does not reach the bacterial counts a surgical scrub does.',{dirty:true}],
     ['Alcohol rub on wet hands, straight after rinsing',1,'Alcohol rub needs clean, dry hands; wet skin dilutes it.']]),
    {s:'Scrub time',v:'sink',kind:'slider',t:'How long do you scrub with chlorhexidine or povidone-iodine soap?',lab:'Scrub time',min:0,max:10,step:0.5,val:1,go:'Scrub for this long',fmt:function(v){return v+' min'},
     grade:function(v){if(v<2)return {p:0,e:'Too short: most products need 2–5 minutes (follow the label).',set:{dirty:true}};if(v<=6)return {p:2,e:'Within the usual 2–5 minutes for antiseptic scrubs (follow the label).'};return {p:1,e:'Longer is not better: very long scrubs and hard brushing damage skin, which then carries more bacteria.'}}},
    ch('Hand position','sink','While scrubbing and rinsing, where are your hands?',[
     ['Above the elbows, so water runs off at the elbows',2,'Water flows from clean (hands) to less clean (elbows), never back.',{handsDown:false}],
     ['Below the elbows, relaxed',0,'Water from the upper arm runs down onto the scrubbed hands.',{handsDown:true,dirty:true}],
     ['It does not matter if you rinse well',0,'Direction of flow matters more than the amount of water.',{handsDown:true,dirty:true}]]),
    ch('Drying','card','How do you dry your hands?',[
     ['Sterile towel: one end for one hand and forearm, from hand to elbow; the other end for the other arm; never back towards the hand',2,'Dry from clean to less clean, with a separate part of the towel for each arm.'],
     ['Rub both hands together in the towel, then the forearms',1,'Not ideal: dry from fingers to elbow with separate ends so you do not bring the elbow back to the hand.'],
     ['Shake them dry, then put the gown on wet',0,'Wet hands soak through gown cuffs and gloves (strike-through) and are hard to glove.',{dirty:true}]],{cap:'Drying with a sterile towel'}),
    ch('Gown','gown','How do you put on the sterile gown?',[
     ['Pick it up by the inside, let it unfold away from you, slide your arms into the sleeves without your hands coming out of the cuffs; the nurse ties the back',2,'Keeps your hands inside the cuffs ready for closed gloving; you touch only the inside of the gown.'],
     ['Shake it open, pull it on and push your hands right through the cuffs',1,'Open gloving then becomes necessary; closed gloving is safer for the gown cuffs.'],
     ['Hold it against your body and tie the back yourself',0,'Your back is not sterile and you would touch the outside of the gown.',{dirty:true}]]),
    ch('Closed gloving','gown','How do you put on the gloves?',[
     ['Closed gloving: hands stay inside the sleeves; place each glove palm down on the cuff, fingers towards you, and pull it over the cuff',2,'Skin never touches the outside of the glove or gown.'],
     ['Open gloving with bare fingers, touching only the inside fold of the glove',1,'Acceptable when not gowned or when the scrub nurse is not available; closed gloving is preferred with a gown.'],
     ['Push your bare hand into the glove and adjust with the other bare hand',0,'Bare fingers touch the outside of the glove.',{dirty:true}]]),
    ch('After gloving','gown',function(st){return st.trap==='touch'?'While waiting, you adjust your mask with your gloved hand.':'You are gowned and gloved and the patient is not ready yet. What do you do with your hands?'},
     [['Change the glove (and gown sleeve if touched) before touching anything sterile',function(st){return st.trap==='touch'?2:1},function(st){return st.trap==='touch'?'Right: the mask is not sterile, so that glove is contaminated.':'Nothing was touched; only change gloves if contaminated.'},null,function(st){st.touch=false}],
      ['Keep your hands clasped in front of you, above the waist and below the shoulders',function(st){return st.trap==='touch'?0:2},function(st){return st.trap==='touch'?'You touched the mask: the glove is no longer sterile. Change it first.':'Right: hands in the sterile zone, never under the arms or below the table.'},null,function(st){if(st.trap==='touch')st.dirty=true}],
      ['Fold your arms with your hands in your armpits',0,'Armpits are not sterile.',{dirty:true}]],{pre:function(st){st.touch=st.trap==='touch'}})]}},
   {t:'Skin preparation and draping the eye',h:'Right eye, cataract surgery under topical anaesthesia. No allergy to iodine.',init:function(st){st.trap=rnd(['none','lash'])},steps:function(st){return [
    ch('Antiseptic','card','Which skin and eye antisepsis do you use?',[
     ['Povidone-iodine 5% into the conjunctival sac and 5–10% on the lids and periocular skin',2,'Povidone-iodine in the sac is the single most effective step against endophthalmitis.'],
     ['Chlorhexidine skin prep (2% in alcohol) on the lids and in the eye',0,'Alcoholic chlorhexidine is toxic to the cornea. If iodine cannot be used, aqueous chlorhexidine 0.05% is the alternative for the eye.',{tox:true}],
     ['Antibiotic drops only; no antiseptic',0,'Antibiotic drops do not replace povidone-iodine.',{nopi:true}]],{cap:'Skin and conjunctival antisepsis'}),
    {s:'Contact time',v:'card',cap:'Povidone-iodine 5% in the sac',kind:'slider',t:'How long do you leave povidone-iodine 5% in the conjunctival sac before starting?',lab:'Contact',min:0,max:5,step:0.5,val:0.5,go:'Wait this long',fmt:function(v){return v+' min'},
     grade:function(v){if(v<1)return {p:0,e:'Too short: povidone-iodine needs time to kill bacteria; most guidance says at least 2–3 minutes.',set:{nopi:true}};if(v<2.5)return {p:1,e:'Aim for about 3 minutes of contact.'};return {p:2,e:'About 3 minutes: enough contact for good bacterial kill.'}}},
    ch('Drape the lashes','drape','How do you apply the adhesive drape?',[
     ['Eye held open widely; drape applied to the open lids so the lashes and lid margins are folded under it; then cut and place the speculum',2,'Isolating the lashes and lid margins keeps their bacteria and meibum out of the wound.'],
     ['Drape over the closed eye, then cut a slit',0,'The lashes stay on the surface and end up in the field.',{lashOut:true}],
     ['No drape: the speculum holds the lashes back',0,'A speculum alone leaves lashes and margins exposed.',{lashOut:true}]]),
    ch('Check the field','drape',function(st){return st.lashOut||st.trap==='lash'?'Look at the field after the speculum is in.':'Look at the field after the speculum is in.'},[
     ['Lashes are in the field: re-tuck them under the drape (or add drape strips) before starting',function(st){return st.lashOut?2:0},function(st){return st.lashOut?'Right: never start with lashes in the field.':'The lashes were covered; nothing to fix.'},null,function(st){st.lashOut=false;st.fixed=true}],
     ['The field is clean: start',function(st){return st.lashOut?0:2},function(st){return st.lashOut?'Look again: lashes are touching the operating field.':'Clean field.'},null,function(st){if(st.lashOut)st.lashStart=true}]],{pre:function(st){if(st.trap==='lash')st.lashOut=true}}),
    ch('Breathing space','card','The patient is awake under the drapes. What about breathing?',[
     ['Lift the drape off the nose and mouth (drape bar or frame) and give air or a low oxygen flow under it; keep oxygen away from cautery',2,'Fresh air prevents carbon dioxide build-up and panic; oxygen near cautery is a fire risk.'],
     ['High-flow oxygen directly under a closed drape',0,'Oxygen collecting under drapes is a fire risk with cautery, and it is rarely needed.',{fire:true}],
     ['Nothing: the drape is thin',0,'Carbon dioxide builds up under drapes and patients become restless or claustrophobic.',{co2:true}]],{cap:'Air for the awake patient'})]}}];
  var FL={dirty:['no','Sterility was broken at least once: hands or gloves were contaminated.'],nopi:['no','Povidone-iodine antisepsis was missed or too short.'],tox:['no','A toxic antiseptic reached the eye.'],
   lashStart:['no','Surgery started with lashes in the field.'],fire:['warn','Oxygen under the drape near cautery is a fire risk.'],co2:['warn','The patient had no fresh air under the drape.']};
  var Q=[{q:'During the case, the scrub nurse sees a small tear in your glove.',o:['Step back, change the glove (add a second pair if needed), then continue','Continue: the operation is nearly over','Cover it with tape','Wipe it with alcohol'],a:0,e:'A torn glove is no longer a barrier. Change it at once.'},
   {q:'Your gowned arm brushes the unsterile microscope handle.',o:['Change that sleeve (sterile sleeve cover or new gown) or cover it, as your unit does','Carry on','Spray it with alcohol','Wipe it with the sterile towel'],a:0,e:'Anything that touches a non-sterile surface is no longer sterile.'},
   {q:'The patient reports iodine allergy (rash after an iodine scan).',o:['A true contrast reaction is not an allergy to povidone-iodine; most units still use it, but if avoided use aqueous chlorhexidine 0.05% in the sac','Use alcoholic chlorhexidine in the eye','Skip antisepsis','Cancel surgery'],a:0,e:'Contrast reactions and shellfish allergy do not predict povidone-iodine allergy. Alcoholic chlorhexidine is toxic to the cornea.'},
   {q:'A lash is seen inside the wound after the main incision.',o:['Stop, remove it, re-drape the lashes and continue with extra care','Carry on','Inject more antibiotic later','Close the wound and cancel'],a:0,e:'Prevent it with proper draping that folds lashes under the adhesive drape.'},
   {q:'Which part of a gowned scrub person is sterile?',o:['Front from chest to waist, and the sleeves from cuff to just above the elbow','The whole gown','The back and shoulders','Everything below the table'],a:0,e:'The back, neck, shoulders and below the waist are not sterile.'}];
  skill(root,C,draw,FL,'Sterile technique kept throughout; the field is clean and the patient comfortable.',Q,'Theatre sterility problems')};

 /* ---------- 2. Phaco machine and operating microscope set-up ---------- */
 M.setup=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;
   if(v==='tip'){lab(x,'Phaco tip and sleeve, top view',14,22);var e=st.tipExp==null?1:st.tipExp,px=40;x.fillStyle='#bfc8d2';x.fillRect(40,150,230,30);lab(x,'handpiece',120,200,'#c9d4e0',12,'center');
    x.fillStyle='#9fc5a8';x.beginPath();x.moveTo(270,145);x.lineTo(380,155);x.lineTo(380,175);x.lineTo(270,185);x.closePath();x.fill();lab(x,'silicone sleeve',320,210,'#9fe3a0',12,'center');
    x.fillStyle='#e0e6ee';x.fillRect(380,160,e*40,10);lab(x,'exposed tip '+e.toFixed(1)+' mm',380+e*20,140,'#ffcf5a',12,'center');
    x.fillStyle='#0c0f14';var py=st.ports==='bad'?[160,166]:[149,181];x.beginPath();x.arc(350,py[0],3.5,0,7);x.fill();x.beginPath();x.arc(350,py[1],3.5,0,7);x.fill();lab(x,'irrigation ports',350,240,'#c9d4e0',12,'center');return}
   if(v==='chamber'){lab(x,'Test chamber on the tip for priming and tuning',14,22);x.fillStyle='#bfc8d2';x.fillRect(40,150,240,30);x.strokeStyle='#c9d4e0';x.lineWidth=2;rr(x,280,120,150,90,30);x.stroke();
    if(st.filled){x.fillStyle='rgba(120,190,255,.45)';rr(x,282,122,146,86,28);x.fill()}x.fillStyle='#e0e6ee';x.fillRect(280,160,90,10);lab(x,st.filled?'chamber full of BSS':'chamber empty (air)',355,240,st.filled?'#9fe3a0':'#ff8a80',13,'center');return}
   if(v==='scope'){lab(x,'Operating microscope eyepieces',14,22);[[170,0],[310,1]].forEach(function(p){x.strokeStyle='#c9d4e0';x.lineWidth=3;x.beginPath();x.arc(p[0],140,44,0,7);x.stroke();for(var k=-4;k<=4;k++){x.fillStyle='#9fb3c8';x.fillRect(p[0]-2+k*8,196,2,k%2?6:10)}
     lab(x,['left','right'][p[1]]+' dioptre ring',p[0],230,'#c9d4e0',12,'center')});x.strokeStyle='#ffcf5a';x.beginPath();x.moveTo(170,90);x.lineTo(310,90);x.stroke();lab(x,'interpupillary distance',240,80,'#ffcf5a',12,'center');
    lab(x,st.parfocal?'Sharp at all zoom settings (parfocal)':'Image goes soft when you zoom out?',240,290,st.parfocal?'#9fe3a0':'#c9d4e0',13,'center');return}
   if(v==='pedal'){lab(x,'Phaco foot pedal: positions',14,22);var L=['0 idle','1 irrigation','2 irrigation + aspiration','3 + ultrasound'];L.forEach(function(t,i){x.fillStyle=['#5f6b7a','#5b8fc8','#3d9b70','#c9873d'][i];rr(x,60+i*95,120,88,80,8);x.fill();lab(x,t.split(' ')[0],104+i*95,155,'#fff',18,'center');lab(x,t.split(' ').slice(1).join(' '),104+i*95,182,'#fff',11,'center')});
    lab(x,'Right-handed surgeon: phaco pedal under the right foot, microscope pedal under the left',240,260,'#c9d4e0',12,'center');return}
   card(x,cv,st.cap||'Set-up',[])}
  var C=[
   {t:'Operating microscope',h:'First case of the day. The microscope was last used by a colleague with a different refraction.',steps:function(st){return [
    ch('Position','scope','Before scrubbing, how do you position yourself and the microscope?',[
     ['Chair height so thighs are level and feet reach both pedals; back straight; microscope balanced, XY centred, oculars at eye level with a slight forward tilt',2,'Good posture and a centred XY drive avoid neck strain and give room to move during the case.'],
     ['Lean forward to the eyepieces and adjust later',0,'Poor posture over a list causes neck and back pain and unsteady hands.',{posture:true}],
     ['Raise the patient’s trolley as high as it goes',1,'Trolley height is part of it, but set your chair, pedals and microscope together.']],{cap:'Posture and positioning'}),
    ch('Interpupillary distance','scope','How do you set the eyepiece spacing (IPD)?',[
     ['Look through both eyepieces and adjust until you see one round field with both eyes',2,'Correct IPD gives a single, comfortable binocular image and real depth perception.'],
     ['Use the widest setting for a bigger field',0,'Wrong IPD gives two images or monocular viewing and no stereopsis.',{stereo:true}],
     ['Close one eye and use the dominant eye only',0,'You lose depth perception, which you need in the anterior chamber.',{stereo:true}]]),
    ch('Dioptre setting','scope','How do you set each eyepiece’s dioptre ring?',[
     ['Focus on a flat target at the highest zoom with the main focus; zoom out to the lowest; then sharpen each eyepiece with its own ring (one eye at a time) without touching the main focus',2,'This makes the microscope parfocal: the image stays sharp when you zoom during surgery.',{parfocal:true}],
     ['Set both rings to zero and use the main focus only',1,'Works only if your refraction is plano and accommodation relaxed; otherwise the image drifts when you zoom.'],
     ['Adjust the rings at high zoom while looking at the eye',0,'Accommodation and the curved eye fool you; the image goes soft at other zooms.',{blurry:true}]]),
    ch('Light','scope','How bright should the illumination be?',[
     ['As low as gives a good red reflex and view; keep the light off the eye when not operating',2,'Operating microscope light can cause phototoxic macular damage in long cases.'],
     ['Maximum, for the best red reflex',0,'High light for long periods risks phototoxic retinopathy.',{photo:true}],
     ['Turn off the coaxial light and use side lights',0,'Coaxial light gives the red reflex you need for the rhexis.',{reflex:true}]]),
    ch('Pedals','pedal','Where do the foot pedals go for a right-handed surgeon?',[
     ['Phaco pedal under the dominant (right) foot; microscope pedal under the left; both within easy reach without looking',2,'You need fine, graded control of the phaco pedal with the dominant foot.'],
     ['Both pedals under the right foot',0,'You cannot use both at the same time and will hunt for pedals.',{pedal:true}],
     ['Wherever they were left',0,'Check every case: a misplaced pedal causes sudden, unintended actions.',{pedal:true}]])]}},
   {t:'Phaco machine: priming and tuning',h:'Torsional or longitudinal phaco with a new cassette and a 0.9 mm tip, 2.2 mm incision.',init:function(st){st.trap=rnd(['none','empty','ports'])},steps:function(st){return [
    ch('Bottle and tubing','card','First check?',[
     ['BSS bottle full and in date, drip chamber about half full, tubing connected without kinks, cassette seated',2,'An empty bottle or kinked tube during surgery means chamber collapse.'],
     ['Start straight away: the machine checks itself',0,'The machine cannot see a nearly empty bottle or a kink.',{collapse:true}],
     ['Use a half-used bottle from the last list',0,'Opened bottles are not used again: contamination risk.',{infect:true}]],{cap:'Fluid line check'}),
    ch('Assemble the tip','tip','How do you fit the tip and sleeve?',[
     ['Screw the tip on finger-tight, then tighten with the wrench; slide the sleeve on with its irrigation ports at 3 and 9 o’clock (to the sides)',2,'A loose tip wastes power and heats up; side ports keep flow away from the endothelium and nucleus.',{ports:'ok'}],
     ['Tip finger-tight only',0,'A loose tip vibrates poorly, heats and can come off in the eye.',{loose:true}],
     ['Sleeve ports facing up and down',0,'Flow aimed at the endothelium or the posterior capsule.',{ports:'bad',portsBad:true}]],{pre:function(st){if(st.trap==='ports')st.ports='bad'}}),
    {s:'Tip exposure',v:'tip',kind:'slider',t:'How much bare tip should stick out beyond the sleeve?',lab:'Exposed tip',min:0,max:3,step:0.25,val:2.5,go:'Set it here',fmt:function(v){return v.toFixed(2)+' mm'},live:function(st,v){st.tipExp=v},
     grade:function(v){if(v<0.5)return {p:0,e:'Too little: the sleeve gets in the way of sculpting and holds energy near the wound.',set:{tipShort:true}};if(v<=1.5)return {p:2,e:'About 1 mm: enough to sculpt and chop while the sleeve still protects the wound.'};return {p:0,e:'Too much bare tip: the sleeve sits outside the wound, flow is poor and the wound can burn.',set:{burn:true}}}},
    ch('Test chamber','chamber',function(st){return st.trap==='empty'?'You fit the test chamber and press Tune. The chamber looks like this.':'You fit the test chamber and press Prime and Tune. The chamber looks like this.'},[
     ['Fill the test chamber with BSS (prime first) before tuning; never tune in air',function(st){return st.filled?1:2},function(st){return st.filled?'It was already full; tuning was fine.':'Right: tuning in air overheats the tip and fails.'},{filled:true}],
     ['Tune now',function(st){return st.filled?2:0},function(st){return st.filled?'Full of BSS: tune.':'The chamber is empty: tuning in air damages the tip and gives a false result.'},null,function(st){if(!st.filled)st.tuneAir=true}]],{pre:function(st){st.filled=st.trap!=='empty'}}),
    ch('Irrigation check','chamber','After priming, you lift the handpiece out of the test chamber. What should you see?',[
     ['A steady stream of fluid from both sleeve ports, and the chamber collapsing on aspiration (pinch test)',2,'Confirms irrigation and aspiration both work before the tip enters the eye.'],
     ['A few drops, then nothing',0,'Poor flow: check the bottle, tubing and cassette before going into the eye.',{collapse:true}],
     ['Nothing: flow only starts in position 1 in the eye',1,'Flow starts in position 1, but you should check it outside the eye before entering.']]),
    ch('Pedal positions','pedal','You enter the eye with the phaco handpiece. Which pedal position?',[
     ['Position 1 (irrigation) before the tip goes in, so the chamber is formed before anything else',2,'Always enter with irrigation flowing.'],
     ['Position 3 straight away to save time',0,'Ultrasound in a shallow, unformed chamber burns the wound and damages the endothelium.',{burn:true}],
     ['Position 0 until the tip is at the nucleus',0,'Without irrigation the chamber collapses as you enter.',{collapse:true}]])]}}];
  var FL={posture:['warn','Poor posture: neck and back strain over a list.'],stereo:['no','Wrong eyepiece spacing: no depth perception.'],blurry:['warn','The microscope is not parfocal: the image goes soft when you zoom.'],photo:['no','Excess light: phototoxicity risk.'],reflex:['warn','Coaxial light off: poor red reflex.'],pedal:['no','Pedals in the wrong place.'],
   collapse:['no','Risk of chamber collapse from a poor fluid set-up.'],infect:['no','Contamination risk from reused fluid.'],loose:['no','Loose phaco tip.'],portsBad:['warn','Sleeve ports facing the wrong way.'],tipShort:['warn','Too little tip exposed.'],burn:['no','Wound burn risk.'],tuneAir:['no','The tip was tuned in air.']};
  var Q=[{q:'The machine fails to tune.',o:['Check the tip is tight, the sleeve fitted and the test chamber full of BSS; retighten and re-tune; change the tip or handpiece if it still fails','Use it anyway','Increase the power','Remove the sleeve'],a:0,e:'A loose tip, an empty test chamber or a faulty handpiece are the usual causes.'},
   {q:'The image goes blurred every time you zoom out during the rhexis.',o:['The eyepieces are not set parfocal: reset the dioptre rings (focus at high zoom, then adjust the rings at low zoom)','Clean the lens','Increase the light','Move the patient'],a:0,e:'A parfocal set-up keeps the eye in focus throughout the zoom range.'},
   {q:'You see two separate circles of light through the microscope.',o:['The interpupillary distance is wrong: adjust until one field is seen','The bulb is failing','The patient moved','Use one eye'],a:0,e:'Set the IPD before every case if others use the microscope.'},
   {q:'Early in sculpting, the wound turns white and the cornea around it puckers.',o:['Wound burn: stop ultrasound, check flow (sleeve position, tight wound, bottle, kinks), use OVD and lower energy','Increase power','Ignore it','Raise vacuum'],a:0,e:'Poor flow around the tip lets heat build up. A tight wound or too much bare tip are common causes.'},
   {q:'Which foot controls the phaco pedal in a right-handed surgeon?',o:['The right (dominant) foot','The left foot','Either; switch during the case','Both feet together'],a:0,e:'Fine control of positions 1–3 needs the dominant foot.'}];
  skill(root,C,draw,FL,'Microscope and phaco machine are set up safely and checked before the eye is entered.',Q,'Set-up problems')};

 /* ---------- 3. CTR, Malyugin ring and iris hooks ---------- */
 M.pupil=function(root){
  function draw(cv,st){var x=cv.x,cx=240,cy=170,R=150;lab(x,st.cap||'Surgeon’s view',14,22);
   x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.fillStyle='#6a4a32';x.beginPath();x.arc(cx,cy,118,0,7);x.fill();
   var p=st.pup||36;if(st.ring){p=Math.max(p,62)}if(st.hooks)p=Math.max(p,60);
   if(st.ring||st.hooks){x.fillStyle='#141414';x.beginPath();x.moveTo(cx,cy-p);x.lineTo(cx+p,cy);x.lineTo(cx,cy+p);x.lineTo(cx-p,cy);x.closePath();x.fill()}else{x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,p,0,7);x.fill()}
   if(st.ring){x.strokeStyle='#8fd3ff';x.lineWidth=2.5;x.beginPath();x.moveTo(cx,cy-p);x.lineTo(cx+p,cy);x.lineTo(cx,cy+p);x.lineTo(cx-p,cy);x.closePath();x.stroke();[[0,-1],[1,0],[0,1],[-1,0]].forEach(function(d,i){var on=!(st.miss&&i===2);x.fillStyle=on?'#8fd3ff':'#ff8a80';x.beginPath();x.arc(cx+d[0]*p,cy+d[1]*p,6,0,7);x.fill()});if(st.miss)lab(x,'scroll not engaged',cx,cy+p+28,'#ff8a80',12,'center')}
   if(st.hooks){x.strokeStyle='#ffd27e';x.lineWidth=2.5;[[0,-1],[1,0],[0,1],[-1,0]].forEach(function(d){x.beginPath();x.moveTo(cx+d[0]*(R-6),cy+d[1]*(R-6));x.lineTo(cx+d[0]*(p+4),cy+d[1]*(p+4));x.stroke()})}
   if(st.dial){x.strokeStyle='#ff8a80';x.lineWidth=4;x.setLineDash([5,5]);x.beginPath();x.arc(cx,cy,100,Math.PI*0.65,Math.PI*0.65+st.dial*Math.PI/6);x.stroke();x.setLineDash([]);lab(x,'zonular dialysis: '+st.dial+' clock hours',cx,cy+R+0,'#ff8a80',12,'center')}
   if(st.ctr){x.strokeStyle='#cfe8ff';x.lineWidth=2;x.beginPath();x.arc(cx,cy,104,0.3,Math.PI*2-0.3);x.stroke()}
   if(st.tear){x.strokeStyle='#ff6b5a';x.lineWidth=2;x.beginPath();x.moveTo(cx+40,cy-20);x.lineTo(cx+70,cy-48);x.stroke();lab(x,'radial tear',cx+80,cy-56,'#ff8a80',12)}}
  var C=[
   {t:'Small pupil: Malyugin ring',h:'Age 74, diabetic, pupil 3.5 mm after full dilation and intracameral mydriatic; moderately dense cataract.',init:function(st){st.pup=34;st.trap=rnd(['none','miss'])},steps:function(st){return [
    ch('Decide','pupil','The pupil stays 3.5 mm. What is your plan?',[
     ['Pupil expansion: a ring (Malyugin-type) or iris hooks, after viscomydriasis is not enough',2,'A rhexis and phaco through a 3.5 mm pupil risk a small rhexis, iris damage and capsule tears.'],
     ['Proceed through the small pupil; make a 3 mm rhexis',0,'A tiny rhexis traps the nucleus and risks capsular block and tears.',{small:true}],
     ['Multiple sphincterotomies with scissors as a first step',1,'An option, but it leaves a permanently irregular pupil; devices are reversible.']],{cap:'Pupil 3.5 mm'}),
    ch('Ring size','pupil','Which ring size?',[
     ['6.25 mm for most small pupils (7.0 mm for floppy iris or a larger rhexis)',2,'The 6.25 mm ring suits most cases and is easier to insert; 7.0 mm gives more room.'],
     ['The largest ring regardless of pupil',1,'Bigger stretches the sphincter more; choose by need.'],
     ['Any size: they are all the same',0,'Sizes differ: 6.25 and 7.0 mm.']]),
    ch('Prepare','pupil','Before inserting the ring:',[
     ['Fill the chamber with cohesive OVD, also under the iris edge, to deepen it and protect the endothelium and capsule',2,'A deep, OVD-filled chamber lets the scrolls slide onto the iris margin without catching the capsule.'],
     ['Insert into a shallow chamber filled with BSS',0,'The scrolls can catch the anterior capsule or the endothelium.',{capsule:true}]]),
    ch('Insert','pupil','How do you place the ring?',[
     ['Injector through the main incision, bevel down: engage the far (distal) scroll on the pupil edge first, release the side scrolls onto the edge, then place the near (proximal) scroll with a hook',2,'Distal first, then the sides, then the subincisional scroll: the usual sequence.',{ring:true}],
     ['Push the whole ring into the middle of the pupil and let it open',0,'Scrolls must be placed on the margin; a free ring can rotate onto the capsule.',{ring:true,capsule:true}],
     ['Place the near scroll first, then pull the ring across',1,'Possible, but the standard sequence is distal first.',{ring:true}]]),
    ch('Check','pupil',function(st){return st.miss?'Look at the ring after release.':'Look at the ring after release.'},[
     ['All four scrolls hold the iris edge: proceed',function(st){return st.miss?0:2},function(st){return st.miss?'Look again: one scroll is free; the iris can slip and the ring can drift onto the capsule.':'All four engaged.'},null,function(st){if(st.miss)st.loose=true}],
     ['One scroll is not engaged: re-engage it with a hook',function(st){return st.miss?2:0},function(st){return st.miss?'Right: fix it before the rhexis.':'All were engaged; no correction needed.'},null,function(st){st.miss=false}]],{pre:function(st){st.miss=st.trap==='miss'}}),
    ch('Removal','pupil','At the end, after the IOL is in and OVD under the iris, how is the ring removed?',[
     ['Disengage the scrolls with a hook, then pull the ring back into the injector (which folds it) and out through the main wound',2,'Remove it gently before the final OVD washout, with OVD protecting the IOL and endothelium.',{ring:false}],
     ['Pull it out with forceps while still engaged',0,'Tears the sphincter and the iris root.',{sphincter:true,ring:false}]])]}},
   {t:'Floppy iris: four iris hooks',h:'Age 68 on tamsulosin; iris billows and prolapses; pupil 4 mm after dilation.',init:function(st){st.pup=40},steps:function(st){return [
    ch('Plan','pupil','How do you place the hooks?',[
     ['Four hooks in a diamond: one directly under the main incision, one opposite and two at the sides, through small limbal stab wounds parallel to the iris',2,'The subincisional hook keeps the iris away from the phaco tip and stops prolapse.',{hooks:true}],
     ['Four hooks in a square, none under the main incision',1,'Works for the pupil, but the iris near the main incision stays floppy and can be caught.',{hooks:true}],
     ['Two hooks only',0,'Two hooks give a slit pupil, not enough room.',{small:true}]]),
    ch('Stab wounds','pupil','How are the stab wounds made?',[
     ['Peripheral clear cornea at the limbus, parallel to the iris plane, so the hooks pull the iris edge flat',2,'Wounds angled down make the hooks tent the iris towards the capsule.'],
     ['Steeply angled, aimed at the centre of the lens',0,'The hooks then tilt the iris and press on the capsule.',{capsule:true}]]),
    {s:'Stretch',v:'pupil',kind:'slider',t:'How far do you stretch the pupil with the hooks?',lab:'Pupil diagonal',min:4,max:9,step:0.5,val:9,go:'Set the hooks here',fmt:function(v){return v+' mm'},live:function(st,v){st.pup=v*8},
     grade:function(v){if(v<5)return {p:0,e:'Still too small for a safe rhexis.',set:{small:true}};if(v<=7)return {p:2,e:'About 5–6.5 mm: enough room without tearing the sphincter.'};return {p:0,e:'Over-stretched: sphincter tears, bleeding and a permanently dilated, atonic pupil.',set:{sphincter:true}}}},
    ch('Removal','pupil','At the end of surgery:',[
     ['Release tension, unhook each one from the iris edge and withdraw it through its own stab wound',2,'Gentle release avoids iris tears.',{hooks:false}],
     ['Pull them all out still hooked',0,'Tears the iris edge.',{sphincter:true,hooks:false}]])]}},
   {t:'Weak zonules: capsular tension ring',h:'Age 71, pseudoexfoliation; phacodonesis; complete 5 mm rhexis; nucleus removed; zonular dialysis found inferiorly.',init:function(st){st.pup=70;st.dial=rnd([2,3,5])},steps:function(st){return [
    ch('Check the capsule','pupil','Before a CTR, what must you confirm?',[
     ['The rhexis is complete and continuous and the posterior capsule intact',2,'A CTR in a torn bag can extend the tear or fall into the vitreous.'],
     ['Nothing: a CTR always helps',0,'A torn rhexis or posterior capsule is a contraindication.',{tear:true}]]),
    ch('Which device','pupil',function(st){return 'The dialysis spans '+st.dial+' clock hours. Which support?'},[
     ['Up to about 4 clock hours: standard CTR; more: a sutured ring (Cionni) or capsular tension segment',function(st){return 2},function(st){return st.dial>4?'Right: '+st.dial+' hours needs scleral fixation (Cionni ring or segment).':'Right: '+st.dial+' hours is within what a standard CTR supports.'},null,function(st){st.ctr=true}],
     ['Always a standard CTR',function(st){return st.dial>4?0:1},function(st){return st.dial>4?'Over about 4 clock hours a free ring cannot hold the bag; it needs fixation to the sclera.':'Fine here, but the device depends on the extent.'},null,function(st){st.ctr=true;if(st.dial>4)st.unstable=true}],
     ['No device: put the IOL in the sulcus',0,'A three-piece IOL in the sulcus is a fallback; supporting the bag is better when possible.']]),
    ch('Size','pupil','Which ring size for an average eye (axial length 23.5 mm)?',[
     ['13 mm open (11 mm compressed), e.g. Morcher 14C',2,'The ring should be larger than the bag: 14C suits average eyes; 14A for long eyes.'],
     ['12.3 mm open in every eye',1,'The smallest size suits small eyes.'],
     ['14.5 mm in every eye',1,'For large or highly myopic eyes.']]),
    ch('Insert','pupil','How do you insert it?',[
     ['Fill the bag with OVD (viscodissect cortex if any is left); inject or guide the leading eyelet along the equator, tangentially, towards the dialysis; dial in the trailing eyelet',2,'Directed tangentially, the ring stays in the bag; aiming at the dialysis lets it support the weak area last.',{ctr:true}],
     ['Push it straight at the equator opposite the incision',0,'Straight-on pressure stresses the zonules and can pass through the dialysis.',{dialysisExt:true,ctr:true}],
     ['Insert into a BSS-filled, collapsed bag',0,'The ring catches folds of capsule and cortex.',{tear:true,ctr:true}]])]}}];
  var FL={small:['no','Operating through too small a pupil or rhexis.'],capsule:['no','The device was close to catching the capsule.'],loose:['no','A scroll was left free: the ring can drift.'],sphincter:['warn','The sphincter was torn: irregular or atonic pupil.'],tear:['no','A CTR in a torn bag can extend the tear.'],unstable:['no','The bag remains unstable: a sutured ring or segment was needed.'],dialysisExt:['no','The dialysis was extended.']};
  var Q=[{q:'After a CTR in a pseudoexfoliation eye, the bag is still decentred towards the opposite side of a 6 clock-hour dialysis.',o:['Fix it to the sclera: Cionni ring or capsular tension segment sutured with 9-0 polypropylene (or similar)','Add a second CTR','Leave it','Remove the bag'],a:0,e:'Beyond about 4 clock hours a free ring cannot hold the bag centred.'},
   {q:'A ring scroll has caught the anterior capsule edge.',o:['Stop, add OVD, gently disengage it with a hook before any phaco','Pull the ring out','Continue phaco','Inject BSS'],a:0,e:'A capsule caught by a scroll tears when the ring or the nucleus moves.'},
   {q:'When is a CTR contraindicated?',o:['A torn rhexis or a posterior capsule tear','Pseudoexfoliation','High myopia','Trauma with mild phacodonesis'],a:0,e:'The ring can extend the tear or drop into the vitreous.'},
   {q:'Iris keeps prolapsing through the main incision in floppy iris syndrome even with hooks.',o:['Add a hook under the main incision (diamond pattern), lower the bottle and flow, check wound construction','Raise the bottle','Use more ultrasound','Ignore it'],a:0,e:'A subincisional hook and lower flow stop prolapse.'},
   {q:'Malyugin ring sizes are:',o:['6.25 mm and 7.0 mm','5.0 and 5.5 mm','8 and 9 mm','Only one size'],a:0,e:'6.25 mm for most small pupils; 7.0 mm for more room.'}];
  skill(root,C,draw,FL,'Pupil and bag supported safely; nothing torn.',Q,'Pupil and zonule device problems')};

 /* ---------- 4. Glued and flanged intrascleral (Yamane) IOL ---------- */
 M.sfiol=function(root){
  function draw(cv,st){var x=cv.x,cx=240,cy=170;lab(x,st.cap||'Surgeon’s view, aphakic eye, no capsule support',14,22);
   x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,150,0,7);x.fill();x.fillStyle='#6a4a32';x.beginPath();x.arc(cx,cy,104,0,7);x.fill();x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,58,0,7);x.fill();
   var a1=st.a1==null?0:st.a1,a2=st.a2==null?180:st.a2;function pt(a,r){var t=a*Math.PI/180;return [cx+Math.cos(t)*r,cy-Math.sin(t)*r]}
   if(st.marks){[a1,a2].forEach(function(a){var p=pt(a,128);x.fillStyle='#4aa3ff';x.beginPath();x.arc(p[0],p[1],5,0,7);x.fill();if(st.flaps){x.strokeStyle='#ffd27e';x.lineWidth=2;x.strokeRect(p[0]-10,p[1]-10,20,20)}})}
   if(st.iol){var tilt=Math.abs(((a2-a1)%360+360)%360-180);var dx=st.dec?14:0;x.save();x.translate(cx+dx,cy);x.rotate(-(a1)*Math.PI/180);x.strokeStyle='#bfe3ff';x.lineWidth=2.5;x.beginPath();x.ellipse(0,0,46-Math.min(14,tilt/2),46,0,0,7);x.stroke();
    x.strokeStyle='#6fb6ff';x.lineWidth=2;x.beginPath();x.moveTo(46,0);x.lineTo(124,0);x.moveTo(-46,0);x.lineTo(-124+(tilt?tilt:0),0);x.stroke();x.restore();if(tilt>5)lab(x,'tilted, decentred IOL',cx,cy+170-6,'#ff8a80',13,'center')}
   if(st.flange){[a1,a2].forEach(function(a){var p=pt(a,140);x.fillStyle=st.bigFlange?'#ff8a80':'#cfe8ff';x.beginPath();x.arc(p[0],p[1],st.bigFlange?7:4,0,7);x.fill()})}}
  var C=[
   {t:'Flanged intrascleral haptics (Yamane)',h:'Age 66, aphakic after complicated surgery, no capsule or sulcus support; vitreous already cleared. Plan: three-piece IOL, flanged intrascleral haptic fixation.',init:function(st){st.trap=rnd(['none','offset'])},steps:function(st){return [
    ch('Which IOL','sfiol','Which lens suits flanged fixation?',[
     ['A three-piece IOL whose haptics flange well when heated (e.g. PVDF haptics), with a large optic',2,'Haptics must be long, thin and able to form a flange; single-piece acrylic lenses cannot be fixed this way.'],
     ['Single-piece hydrophobic acrylic',0,'Thick, short haptics: cannot be externalised or flanged.',{wrongIol:true}],
     ['Anterior chamber IOL through the same needles',0,'A different operation altogether.']],{cap:'Choosing the IOL'}),
    ch('Vitreous','sfiol','Before any scleral work, what about the vitreous?',[
     ['A complete vitrectomy (pars plana, by a vitreoretinal surgeon or yourself) so no vitreous is caught on the haptics',2,'Vitreous traction during haptic externalisation causes retinal tears and detachment.'],
     ['A small anterior vitrectomy through the pupil is always enough',1,'Often done, but posterior vitreous can still be pulled; many surgeons do a fuller pars plana vitrectomy.'],
     ['Not needed',0,'Retinal tears and detachment risk.',{rd:true}]]),
    ch('Mark','sfiol',function(st){return st.trap==='offset'?'The marks were made with the patient lying down. Look at where they sit.':'Where do you mark the two sclerotomy sites?'},[
     ['Exactly 180° apart (a marker with degree marks), the same distance from the limbus (about 2 mm)',function(st){return st.trap==='offset'?0:2},function(st){return st.trap==='offset'?'Look again: the marks are not opposite each other. Unequal sites tilt and decentre the lens. Re-mark first.':'Opposite sites at equal distance keep the optic centred and untilted.'},null,function(st){if(st.trap==='offset')st.a2=160;st.marks=true}],
     ['The marks are not opposite: re-mark at exactly 180°',function(st){return st.trap==='offset'?2:0},function(st){return st.trap==='offset'?'Right: even 10–20° off gives tilt and induced astigmatism.':'They were already opposite.'},null,function(st){st.a2=180;st.marks=true}]],{pre:function(st){st.marks=true;st.a1=0;st.a2=st.trap==='offset'?160:180}}),
    ch('Needles','sfiol','How are the needle tunnels made?',[
     ['Thin-wall 30G needles through the conjunctiva and sclera about 2 mm behind the limbus, angled (about 20–30°) to make a long intrascleral tunnel, parallel to the iris',2,'An angled, long tunnel holds the flange and stops the IOL tilting.'],
     ['A short, straight perpendicular stab',0,'A short tunnel lets the flange slip through and the lens tilt.',{tilt:true}],
     ['5 mm behind the limbus',0,'Too far back: haptics behind the ciliary body and near the retina; bleeding.',{rd:true}]]),
    ch('Dock the haptics','sfiol','How are the haptics externalised?',[
     ['Inject the IOL into the chamber, dock the leading haptic into the lumen of the first needle with forceps, withdraw the needle to bring the haptic out; repeat for the trailing haptic with the second needle',2,'Docking each haptic in its needle and withdrawing it is the core of the technique.',{iol:true}],
     ['Pull the haptics out with toothed forceps through a large sclerotomy',0,'Crushes the haptic and leaves a leaking wound.',{iol:true,leak:true}]]),
    {s:'Make the flange',v:'sfiol',kind:'slider',t:'How much haptic do you cauterise to make each flange?',lab:'Haptic end melted',min:0,max:2.5,step:0.25,val:2,go:'Cauterise',fmt:function(v){return v.toFixed(2)+' mm'},
     grade:function(v){if(v<0.5)return {p:0,e:'Too small a flange: it slips back through the tunnel and the IOL decentres.',set:{slip:true}};if(v<=1.25)return {p:2,e:'About 1 mm of haptic melted into a small mushroom flange, then trimmed and pushed into the sclera under the conjunctiva.'};return {p:0,e:'Too much melted: shortens the haptic and pulls the optic off centre, and a big flange can erode through the conjunctiva.',set:{bigFlange:true,dec:true}}},post:function(st){st.flange=true}},
    ch('Bury the flange','sfiol','What do you do with each flange?',[
     ['Push it back into the scleral tunnel opening so it lies under the conjunctiva, not exposed',2,'An exposed flange is a route for endophthalmitis.'],
     ['Leave it on the surface; the conjunctiva will grow over it',0,'Exposed haptics cause irritation and infection.',{exposed:true}]])]}},
   {t:'Glued IOL with scleral flaps',h:'Age 58, aphakic after dropped nucleus surgery, vitreous already removed. Plan: three-piece IOL with fibrin glue fixation.',steps:function(st){return [
    ch('Flaps','sfiol','How do you prepare the sites?',[
     ['Two partial-thickness scleral flaps (about 2.5 × 2.5 mm) exactly 180° apart, then a sclerotomy under each flap about 1–1.5 mm from the limbus',2,'The flaps cover the haptic tips; opposite sites keep the lens centred.',{marks:true,flaps:true}],
     ['Full-thickness sclerotomies without flaps',0,'Haptics exposed through the sclera.',{marks:true,exposed:true}]]),
    ch('Chamber','sfiol','How is the eye kept formed while you work?',[
     ['An infusion (anterior chamber maintainer or pars plana trocar) running throughout',2,'Keeps the eye formed and the IOP steady while the haptics are brought out.'],
     ['OVD only',1,'Possible but the eye softens as OVD escapes.'],
     ['Nothing',0,'The eye collapses; haemorrhage risk.',{collapse:true}]]),
    ch('Haptics out','sfiol','How are the haptics brought out?',[
     ['Grasp the leading haptic tip with end-gripping forceps through the sclerotomy and externalise it; pass the trailing haptic from hand to hand (handshake) and externalise it at the opposite site',2,'The handshake technique avoids pulling on vitreous or dropping the lens.',{iol:true}],
     ['Pull the trailing haptic straight out with toothed forceps',0,'Kinks or breaks the haptic.',{iol:true,leak:true}]]),
    ch('Tuck and glue','sfiol','What next?',[
     ['Tuck each haptic into an intrascleral tunnel made with a 26G needle at the flap edge (Scharioth), check centration, then close flaps and conjunctiva with fibrin glue',2,'The tunnel stabilises the haptic; the glue seals the flaps and conjunctiva.'],
     ['Glue the haptics directly onto the sclera surface',0,'They move and erode.',{exposed:true}]])]}}];
  var FL={wrongIol:['no','The wrong type of IOL was chosen for scleral fixation.'],rd:['no','Risk of retinal tear or detachment from vitreous traction or posterior sclerotomies.'],tilt:['no','Tilt risk from short or unequal tunnels.'],slip:['no','The flange slipped: the IOL decentres.'],bigFlange:['warn','Over-sized flange: decentration and erosion risk.'],exposed:['no','Exposed haptic: infection risk.'],leak:['warn','Leaking or damaged sclerotomy.'],collapse:['no','The eye collapsed during surgery.']};
  var Q=[{q:'On day 1 after a Yamane IOL, the optic is tilted and there is new oblique astigmatism.',o:['Unequal or not-opposite needle sites, or unequal haptic lengths: if marked, adjust or reposition the haptics','Normal; leave it','Start drops for astigmatism','Give glasses only'],a:0,e:'Exactly opposite, equidistant sites with equal flanges prevent tilt.'},
   {q:'A month later the conjunctiva over one flange is thin and the flange is visible.',o:['Cover it (conjunctival or Tenon’s patch) or bury it deeper: exposed haptics are a route to endophthalmitis','Ignore it','Antibiotic drops for life','Remove the IOL at once'],a:0,e:'Bury the flange in the sclera at surgery to prevent exposure.'},
   {q:'Which IOL is unsuitable for flanged intrascleral fixation?',o:['Single-piece hydrophobic acrylic','Three-piece IOL with PVDF haptics','Three-piece with PMMA haptics designed for scleral fixation','A large-optic three-piece IOL'],a:0,e:'Single-piece acrylic haptics are too thick and short.'},
   {q:'During haptic externalisation, the retina is seen to tent inferiorly.',o:['Vitreous traction: stop, release the haptic, complete the vitrectomy and check the retina','Pull harder','Inject air','Carry on'],a:0,e:'Clear vitreous fully before working on the haptics.'},
   {q:'Where are the needle entries for a Yamane technique?',o:['About 2 mm behind the limbus, exactly 180° apart, angled tunnels','At the limbus','6 mm behind the limbus','Anywhere convenient'],a:0,e:'Sulcus level is about 2 mm back; equal and opposite positions keep the lens centred.'}];
  skill(root,C,draw,FL,'The IOL is centred, untilted, with haptics buried in the sclera.',Q,'Scleral-fixated IOL problems')};

 /* ---------- 5. Dilution drill: intracameral antibiotics, MMC and 5-FU ---------- */
 M.dilute=function(root){
  function draw(cv,st){var x=cv.x;lab(x,st.cap||'Preparation tray',14,22);
   (st.vials||[]).forEach(function(v,i){var X=40+i*150;x.fillStyle='#dfe7ef';rr(x,X,80,90,130,10);x.fill();x.fillStyle='#9fb3c8';x.fillRect(X+25,62,40,22);x.fillStyle=v[2]||'#1D4E89';x.fillRect(X,130,90,40);
    lab(x,v[0],X+45,155,'#fff',12,'center');lab(x,v[1],X+45,230,'#c9d4e0',12,'center')});
   if(st.syr){x.fillStyle='#e9eef5';x.fillRect(60,270,250,18);x.fillStyle='#8f9aa8';x.fillRect(310,274,80,10);x.fillStyle=st.syrLab?'#fff3c4':'#e9eef5';x.fillRect(120,268,120,22);lab(x,st.syrLab||'(no label)',180,284,st.syrLab?'#1b2a3a':'#C62828',11,'center')}
   if(st.timer!=null){lab(x,'Sponge on tissue: '+st.timer+' min',360,290,'#ffcf5a',14,'center')}}
  function near(v,t,tol){return Math.abs(v-t)<=tol}
  var C=[
   {t:'Cefuroxime 1 mg in 0.1 ml (from a 750 mg vial)',h:'No ready-made intracameral product today. Pharmacy has cefuroxime 750 mg vials for injection. Target: 1 mg in 0.1 ml, two-step dilution, as your unit protocol describes.',
    init:function(st){st.vials=[['Cefuroxime','750 mg powder'],['Saline 0.9%','preservative-free','#3d9b70']];st.trap=rnd(['none','label'])},steps:function(st){return [
    {s:'Step 1 strength',v:'tray',cap:'Step 1: dissolve the vial',kind:'num',t:'You dissolve 750 mg in 7.5 ml of preservative-free saline. What is the concentration?',lab:'Concentration',unit:'mg/ml',
     grade:function(v){return near(v,100,0.5)?{p:2,e:'750 mg ÷ 7.5 ml = 100 mg/ml.'}:{p:0,e:'750 mg ÷ 7.5 ml = 100 mg/ml. Write each step down.',set:{calc:true}}}},
    {s:'Step 2 dilution',v:'tray',cap:'Step 2: dilute to 10 mg/ml',kind:'num',t:'You draw 0.1 ml of the 100 mg/ml solution. To what total volume do you make it up for 10 mg/ml?',lab:'Total volume',unit:'ml',
     grade:function(v){return near(v,1,0.02)?{p:2,e:'0.1 ml of 100 mg/ml contains 10 mg; made up to 1 ml gives 10 mg/ml.'}:{p:0,e:'0.1 ml contains 10 mg; made up to 1.0 ml it is 10 mg/ml. A wrong step here is how tenfold overdoses happen.',set:{calc:true,overdose:true}}}},
    {s:'Dose volume',v:'tray',cap:'Draw up the dose',kind:'num',t:'How much of the 10 mg/ml solution do you inject for 1 mg?',lab:'Volume',unit:'ml',
     grade:function(v){return near(v,0.1,0.005)?{p:2,e:'0.1 ml of 10 mg/ml = 1 mg.',set:{syr:true,syrLab:'Cefuroxime 1 mg/0.1 ml IC'}}:{p:0,e:'0.1 ml of 10 mg/ml = 1 mg.',set:{calc:true,syr:true}}}},
    ch('Label and check','tray',function(st){return st.trap==='label'?'Another syringe on the tray has no label. Your syringe is labelled.':'Before handing it to the surgeon:'},[
     ['Label immediately (drug, dose, route); a second person checks the calculation; discard any unlabelled syringe and left-over solution',2,'Two-person checks and immediate labels prevent wrong-drug and wrong-dose injections.'],
     ['The unlabelled one is probably the same drug: use it',0,'Never use an unlabelled syringe.',{wrongDrug:true}],
     ['Keep the leftover 100 mg/ml vial on the tray for the next case',0,'Leftover concentrated solution next to the dose syringe is the classic tenfold error.',{overdose:true}]],{pre:function(st){st.syr=true}})]}},
   {t:'Moxifloxacin, diluted',h:'Preservative-free moxifloxacin 0.5% is used, diluted 1:1 with BSS for routine cases, as your unit does.',init:function(st){st.vials=[['Moxifloxacin','0.5%, preservative-free'],['BSS','irrigating solution','#3d9b70']]},steps:function(st){return [
    {s:'Percent to mg/ml',v:'tray',cap:'Convert the percentage',kind:'num',t:'0.5% moxifloxacin is how many mg/ml?',lab:'Strength',unit:'mg/ml',grade:function(v){return near(v,5,0.05)?{p:2,e:'1% = 10 mg/ml, so 0.5% = 5 mg/ml.'}:{p:0,e:'1% = 1 g per 100 ml = 10 mg/ml, so 0.5% = 5 mg/ml.',set:{calc:true}}}},
    {s:'Dilute 1:1',v:'tray',cap:'0.5 ml moxifloxacin + 0.5 ml BSS',kind:'num',t:'You mix 0.5 ml of it with 0.5 ml BSS. Concentration?',lab:'Strength',unit:'mg/ml',grade:function(v){return near(v,2.5,0.05)?{p:2,e:'Halved: 2.5 mg/ml.'}:{p:0,e:'Equal volumes halve the strength: 2.5 mg/ml.',set:{calc:true}}}},
    {s:'Dose',v:'tray',cap:'Dose in 0.1 ml',kind:'num',t:'How many micrograms are in 0.1 ml of the diluted solution?',lab:'Dose',unit:'µg',grade:function(v){return near(v,250,1)?{p:2,e:'2.5 mg/ml × 0.1 ml = 0.25 mg = 250 µg.',set:{syr:true,syrLab:'Moxifloxacin 250 µg/0.1 ml IC'}}:{p:0,e:'2.5 mg/ml × 0.1 ml = 0.25 mg = 250 µg.',set:{calc:true,syr:true}}}},
    ch('Which product','tray','Which moxifloxacin may go into the eye?',[
     ['Only a preservative-free formulation (an intracameral product or a preservative-free solution your unit has approved)',2,'Preservatives such as benzalkonium chloride damage the endothelium (TASS).'],
     ['Any moxifloxacin eye drop bottle',0,'Multi-dose bottles may contain preservatives and are not sterile once opened.',{tass:true}]])]}},
   {t:'Mitomycin C for trabeculectomy',h:'Trabeculectomy with MMC on sponges. Pharmacy has a 2 mg MMC vial. Target strength 0.4 mg/ml, and 0.2 mg/ml for the second case.',init:function(st){st.vials=[['Mitomycin C','2 mg powder','#6b3fa0'],['Water for injection','diluent','#3d9b70']]},steps:function(st){return [
    {s:'0.4 mg/ml',v:'tray',cap:'Reconstitute the 2 mg vial',kind:'num',t:'How much diluent do you add to the 2 mg vial to make 0.4 mg/ml?',lab:'Diluent',unit:'ml',grade:function(v){return near(v,5,0.05)?{p:2,e:'2 mg ÷ 5 ml = 0.4 mg/ml (0.04%).'}:{p:0,e:'2 mg ÷ 0.4 mg/ml = 5 ml.',set:{calc:true}}}},
    {s:'0.2 mg/ml',v:'tray',cap:'Make the weaker strength',kind:'num',t:'From 0.4 mg/ml, you take 1 ml. How much diluent do you add for 0.2 mg/ml?',lab:'Diluent',unit:'ml',grade:function(v){return near(v,1,0.02)?{p:2,e:'1 ml + 1 ml halves it to 0.2 mg/ml (0.02%).'}:{p:0,e:'Halving the strength needs an equal volume: 1 ml.',set:{calc:true}}}},
    {s:'Exposure time',v:'tray',cap:'Sponges under the conjunctiva and Tenon',kind:'slider',t:'How long do the soaked sponges stay on?',lab:'Time',min:0.5,max:6,step:0.5,val:5,go:'Remove the sponges now',fmt:function(v){return v+' min'},live:function(st,v){st.timer=v},
     grade:function(v){if(v<1)return {p:1,e:'Very short; the usual exposure is 1–3 minutes, chosen by scarring risk.'};if(v<=3)return {p:2,e:'1–3 minutes: the usual range, longer for higher scarring risk.'};return {p:0,e:'Too long: thin, avascular, leaking blebs and hypotony.',set:{overdose:true}}}},
    ch('After the sponges','tray','After removing the sponges:',[
     ['Count every sponge out, irrigate the area with at least 20–30 ml BSS, and discard sponges, syringes and gloves as cytotoxic waste',2,'A retained sponge keeps releasing MMC; irrigation removes the residue.'],
     ['Irrigate briefly with 2 ml',0,'Too little to wash off MMC.',{overdose:true}],
     ['Leave one small sponge in for a longer effect',0,'Never: retained sponges cause severe toxicity.',{retained:true}]],{pre:function(st){st.timer=null}})]}},
   {t:'5-FU injection after trabeculectomy',h:'Day 7 after trabeculectomy; bleb looks injected. Plan: subconjunctival 5-FU 5 mg, away from the bleb.',init:function(st){st.vials=[['5-Fluorouracil','50 mg/ml','#c9873d']]},steps:function(st){return [
    {s:'Volume',v:'tray',cap:'5-FU 50 mg/ml, undiluted',kind:'num',t:'What volume of 50 mg/ml 5-FU gives 5 mg?',lab:'Volume',unit:'ml',grade:function(v){return near(v,0.1,0.005)?{p:2,e:'5 mg ÷ 50 mg/ml = 0.1 ml.',set:{syr:true,syrLab:'5-FU 5 mg/0.1 ml subconj'}}:{p:0,e:'5 ÷ 50 = 0.1 ml.',set:{calc:true,syr:true}}}},
    ch('Where','tray','Where is it injected?',[
     ['Subconjunctivally, 90–180° away from the bleb, with a fine needle; wipe away any reflux so it does not reach the cornea',2,'Keeps the drug off the cornea and out of the bleb itself.'],
     ['Directly into the bleb',0,'Can leak into the eye or through the bleb; toxic.',{tass:true}],
     ['On the cornea as drops',0,'5-FU damages the corneal epithelium.',{cornea:true}]])]}}];
  var FL={calc:['no','A calculation was wrong: the dose given would not be what was intended.'],overdose:['no','Risk of overdose or excess exposure (toxic to retina or ocular surface).'],wrongDrug:['no','An unlabelled syringe was used.'],tass:['no','Risk of toxic anterior segment syndrome or intraocular toxicity.'],retained:['no','A sponge was left in.'],cornea:['warn','5-FU reached the cornea.']};
  var Q=[{q:'A colleague dissolved 750 mg cefuroxime in 7.5 ml and drew 0.1 ml for intracameral use without further dilution.',o:['Do not inject: that is 10 mg, a tenfold overdose; dilute 0.1 ml to 1 ml first','Inject half','It is the right dose','Inject and warn the patient'],a:0,e:'Tenfold overdoses cause macular oedema and retinal toxicity.'},
   {q:'What does 0.02% MMC equal?',o:['0.2 mg/ml','2 mg/ml','0.02 mg/ml','20 mg/ml'],a:0,e:'1% = 10 mg/ml, so 0.02% = 0.2 mg/ml.'},
   {q:'Diffuse corneal oedema limbus to limbus on day 1, with a sterile anterior chamber reaction, after an uncomplicated case.',o:['Toxic anterior segment syndrome: check what was injected and how instruments were cleaned; intensive topical steroids','Endophthalmitis: vitreous tap','Normal','Retained lens fragment'],a:0,e:'TASS appears within 12–24 hours and is sterile.'},
   {q:'Which intracameral antibiotic is not recommended because of HORV?',o:['Vancomycin','Cefuroxime','Moxifloxacin','None'],a:0,e:'Haemorrhagic occlusive retinal vasculitis follows intracameral vancomycin.'},
   {q:'How many µg of moxifloxacin are in 0.1 ml of the 0.5% solution undiluted?',o:['500 µg','50 µg','5 µg','5000 µg'],a:0,e:'5 mg/ml × 0.1 ml = 0.5 mg = 500 µg.'}];
  skill(root,C,draw,FL,'Every dose was right, labelled and checked.',Q,'Dilution and drug safety problems')};

 /* ---------- 6. Punctal plugs and bandage contact lenses ---------- */
 M.plugs=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='lid'){x.fillStyle='#e8c7a8';x.fillRect(20,140,440,140);x.fillStyle='#d9a58a';x.fillRect(20,140,440,14);lab(x,'lower lid margin (magnified)',240,300,'#c9d4e0',12,'center');
    var r=(st.punct||0.6)*30;x.fillStyle='#5a2e1f';x.beginPath();x.ellipse(150,147,r,r*0.7,0,0,7);x.fill();lab(x,'punctum '+(st.punct||0.6)+' mm',150,190,'#c9d4e0',12,'center');
    if(st.plug){var pr=st.plug*30;x.fillStyle=st.plug<st.punct-0.05?'#ffb3a7':'#bfe3ff';x.beginPath();x.ellipse(150,144,pr+5,(pr+5)*0.5,0,0,7);x.fill();lab(x,'plug cap '+st.plug.toFixed(1)+' mm',150,120,'#bfe3ff',12,'center')}
    lab(x,'Gauge sizes: 0.4  0.5  0.6  0.7  0.8 mm',330,220,'#9fb3c8',12,'center');return}
   if(v==='lens'){var inv=st.flip;lab(x,'Lens on the fingertip, side view',14,40,'#c9d4e0',12);x.strokeStyle='#bfe3ff';x.lineWidth=3;x.beginPath();
    if(!inv){x.moveTo(140,200);x.quadraticCurveTo(240,80,340,200)}else{x.moveTo(130,190);x.quadraticCurveTo(150,205,165,185);x.quadraticCurveTo(240,80,315,185);x.quadraticCurveTo(330,205,350,190)}x.stroke();
    x.fillStyle='#e8c7a8';x.beginPath();x.ellipse(240,240,70,30,0,0,7);x.fill();lab(x,'fingertip',240,290,'#c9d4e0',12,'center');return}
   if(v==='eye'){eyeF(x,240,170,130,{pupil:0.22});x.strokeStyle=st.tight?'#ff8a80':'rgba(191,227,255,.8)';x.lineWidth=2;x.beginPath();x.arc(240+(st.dec?14:0),170,98,0,7);x.stroke();
    if(st.tight){x.strokeStyle='rgba(255,138,128,.6)';x.lineWidth=5;x.beginPath();x.arc(240,170,104,0,7);x.stroke();lab(x,'conjunctival indentation; no movement on blinking',240,320,'#ff8a80',12,'center')}else lab(x,st.dec?'lens edge decentred':'lens edge, moves about 0.5 mm on blinking',240,320,'#c9d4e0',12,'center');return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Punctal plug for dry eye',h:'Age 55, aqueous-deficient dry eye (Schirmer 4 mm) despite preservative-free lubricants and treated lid disease; no active infection.',init:function(st){st.punct=rnd([0.5,0.6,0.7])},steps:function(st){return [
    ch('Is a plug right?','card','Before plugging, what must be true?',[
     ['Aqueous deficiency confirmed, lid and surface inflammation controlled, no infection, the patient has tried preservative-free drops; consider a temporary collagen trial first',2,'Plugs keep tears (and any inflammatory mediators) on the eye; treat inflammation first.'],
     ['Plug anyone with watery, gritty eyes',0,'Epiphora or reflex tearing gets worse with plugs.',{epiphora:true}],
     ['Plug during an active conjunctivitis to keep the drops in',0,'Plugs trap infection and inflammation.',{infect:true}]],{cap:'Choosing the patient'}),
    ch('Which punctum','lid','Which punctum do you plug first?',[
     ['The lower punctum (it drains most tears)',2,'Lower first; add the upper if needed at review.'],['Both upper and lower at once in every patient',1,'Possible in severe cases, but start with the lower to avoid epiphora.'],['Upper only',0,'The lower drains most tears.']],{cap:'Which punctum first'}),
    {s:'Plug size',v:'lid',cap:'Gauge the punctum, then choose the plug',kind:'slider',t:function(st){return 'The punctal gauge passes snugly at '+st.punct+' mm. Which plug size?'},lab:'Plug size',min:0.4,max:0.9,step:0.1,val:0.4,go:'Insert this size',fmt:function(v){return v.toFixed(1)+' mm'},live:function(st,v){st.plug=v},
     grade:function(v,st){var d=Math.round((v-st.punct)*10)/10;if(d===0)return {p:2,e:'The size that the gauge passes snugly: secure without stretching.'};if(d<0)return {p:0,e:'Too small: it falls out or migrates into the canaliculus.',set:{extrude:true}};return {p:0,e:'Too large: hard to insert, can tear the punctum and is uncomfortable.',set:{punctTear:true}}}},
    ch('Insert','lid','How do you insert it?',[
     ['Topical anaesthetic; dilate the punctum gently if needed; insert the plug with its inserter vertically into the punctum, then release so the cap sits flat on the punctal opening',2,'The cap on the opening keeps it in place and easy to remove.'],
     ['Push it horizontally deep into the canaliculus',0,'An intracanalicular position is for specific plug designs only; pushing a cap plug in loses it.',{extrude:true}]]),
    ch('Advice and review','card','What do you tell the patient?',[
     ['Plugs can fall out; watering, irritation, discharge or swelling need review; review in about 4–6 weeks',2,'Plug loss, epiphora and canaliculitis are the common problems.'],['Nothing: plugs never cause trouble',0,'Canaliculitis and pyogenic granuloma can occur.',{infect:true}]],{cap:'Follow-up'})]}},
   {t:'Bandage contact lens for a corneal abrasion',h:'Age 34, large traumatic epithelial defect, very painful; no infiltrate; not a vegetable-matter or contact lens injury.',init:function(st){st.trap=rnd(['none','tight'])},steps:function(st){return [
    ch('Which lens','card','Which lens do you choose?',[
     ['Silicone hydrogel approved for therapeutic or extended wear, 14–14.5 mm, base curve 8.4–8.8 mm, plano',2,'High oxygen transmissibility under closed eyes and full corneal cover.'],
     ['A low-oxygen hydrogel daily lens from the optical shop',0,'Hypoxia under extended wear slows healing and raises infection risk.',{hypoxia:true}],
     ['A rigid gas-permeable lens',0,'RGP lenses rub an open epithelium.',{hypoxia:true}]],{cap:'Bandage lens choice'}),
    {s:'Right side out',v:'lens',kind:'flip',t:'Check the lens on your fingertip. Is it the right way out?',flipLab:'Turn it inside out',okLab:'Right way out: insert it',pre:function(st){st.flip=Math.random()<0.5;st.flip0=st.flip},
     grade:function(st){if(!st.flip)return {p:2,e:'A smooth bowl with edges pointing straight up.'+(st.flip0?' Good: it started inside out.':'')};return {p:0,e:'Inside out: the edges flare outwards like a saucer. It moves too much and is uncomfortable.',set:{dec:true}}}},
    ch('Insert','eye','How do you put it on?',[
     ['Clean hands, lens on the dry tip of the index finger; pull the lower lid down and hold the upper lid; place the lens on the cornea (or on the lower sclera and slide it up); release slowly',2,'Holding both lids stops the patient blinking it off.'],['Drop it from above onto the open eye',0,'It folds or falls off.',{dec:true}]],{cap:'Insertion'}),
    ch('Check the fit','eye',function(st){return 'Look at the lens after a few blinks.'},[
     ['Centred, covers the whole cornea, moves about 0.5 mm on blinking: good fit',function(st){return st.tight?0:2},function(st){return st.tight?'Look again: no movement and a ring of conjunctival indentation means a tight lens. It can cause hypoxia and a red, painful eye.':'Good fit.'},null,function(st){if(st.tight)st.tightLeft=true}],
     ['Tight (no movement, indentation): change to a flatter base curve or larger lens',function(st){return st.tight?2:0},function(st){return st.tight?'Right: a tight bandage lens can cause hypoxia and infection.':'The fit was fine.'},null,function(st){st.tight=false}]],{pre:function(st){st.tight=st.trap==='tight'}}),
    ch('Cover and review','card','What goes with the lens?',[
     ['Broad-spectrum antibiotic drops (preservative-free if possible) while the epithelium is open; review in 1–3 days; teach warning signs; no steroid-only drops',2,'Bandage lenses on an open epithelium are a recognised cause of microbial keratitis.'],
     ['Steroid drops for comfort and review in a month',0,'Steroid without antibiotic cover over an open epithelium invites infection.',{infect:true}],
     ['No drops; lens stays for 3 months',0,'Review and antibiotic cover are essential.',{infect:true}]],{cap:'Prophylaxis and review'})]}}];
  var FL={epiphora:['warn','Plugging the wrong patient makes watering worse.'],infect:['no','Infection risk.'],extrude:['warn','The plug is likely to fall out or migrate.'],punctTear:['warn','The punctum may tear.'],hypoxia:['no','The wrong lens type: hypoxia and infection risk.'],dec:['warn','The lens sits poorly.'],tightLeft:['no','A tight bandage lens was left in.']};
  var Q=[{q:'Two weeks after a lower punctal plug, the lid is red and tender with discharge from the punctum.',o:['Canaliculitis: remove the plug (flush if intracanalicular), culture, and treat','Add the upper plug','Ignore it','Steroid drops only'],a:0,e:'Infection around plugs needs removal of the plug.'},
   {q:'A patient with a bandage lens for 2 days now has increasing pain and a white spot under the lens.',o:['Suspect microbial keratitis: remove the lens, scrape and culture (send the lens too), start intensive antibiotics','Replace the lens','Continue and review in a week','Add steroid'],a:0,e:'Pain, redness and an infiltrate under a bandage lens are keratitis until proven otherwise.'},
   {q:'Which tells you a soft lens is inside out?',o:['The edges flare outward like a saucer','The lens is blue','It sticks to the finger','It feels thick'],a:0,e:'Right way out, the edges point straight up like a bowl.'},
   {q:'A trial dissolvable plug is made of:',o:['Collagen','Silicone','PMMA','Acrylic hydrogel'],a:0,e:'Collagen plugs dissolve over days and test whether occlusion helps.'},
   {q:'Usual bandage lens diameter:',o:['14–14.5 mm','9–10 mm','11–12 mm','18–20 mm'],a:0,e:'Covers the cornea and limbus; larger for big defects.'}];
  skill(root,C,draw,FL,'Device fitted safely, with the right cover and review.',Q,'Plug and bandage lens problems')};

 /* ---------- 7. Corneal scraping and culture plating ---------- */
 M.scrape=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='ulcer'){eyeF(x,240,175,135,{pupil:0.2,iris:'#5a4633'});x.fillStyle='rgba(240,240,225,.92)';x.beginPath();x.ellipse(205,190,42,34,0.2,0,7);x.fill();x.fillStyle='rgba(255,255,240,1)';x.beginPath();x.ellipse(205,190,18,14,0.2,0,7);x.fill();
    x.strokeStyle='#ffcf5a';x.setLineDash([4,4]);x.lineWidth=1.5;x.beginPath();x.ellipse(205,190,44,36,0.2,0,7);x.stroke();x.setLineDash([]);lab(x,'leading edge',270,140,'#ffcf5a',12);
    if(st.thin){lab(x,'Central thinning: about 30% of normal thickness',240,320,'#ff8a80',13,'center')}
    if(st.mark){x.strokeStyle='#9fe3a0';x.lineWidth=2;x.beginPath();x.arc(st.mark.x,st.mark.y,8,0,7);x.stroke()}return}
   if(v==='plates'){var P=[['Blood agar','#a83232'],['Chocolate agar','#6b3a1f'],['Sabouraud','#c9b26a']];P.forEach(function(p,i){var cx=90+i*150,cy=170;x.fillStyle=p[1];x.beginPath();x.arc(cx,cy,62,0,7);x.fill();lab(x,p[0],cx,260,'#c9d4e0',12,'center');
     x.strokeStyle='#fff';x.lineWidth=2;if(st.streak==='c'){for(var k=0;k<3;k++){x.beginPath();x.arc(cx,cy-30+k*28,10,-0.3,Math.PI+0.3,true);x.stroke()}}else if(st.streak==='cut'){x.beginPath();x.moveTo(cx-40,cy-30);x.lineTo(cx+40,cy+30);x.moveTo(cx+40,cy-30);x.lineTo(cx-40,cy+30);x.stroke()}});
    lab(x,st.streak==='c'?'Rows of small C-shaped streaks on the surface':st.streak==='cut'?'Agar cut by the blade':'Plates ready',240,300,st.streak==='cut'?'#ff8a80':'#c9d4e0',13,'center');return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Bacterial-looking ulcer',h:'Age 45, farmer, painful red eye for 3 days, 4 mm stromal infiltrate with an epithelial defect, no prior treatment.',init:function(st){st.trap=rnd(['none','thin'])},steps:function(st){return [
    ch('Anaesthetic','card','Which anaesthetic drop before scraping?',[
     ['Preservative-free (single-use) proparacaine or similar',2,'Preservatives in multi-dose drops can inhibit bacterial growth in culture.'],['Any anaesthetic bottle on the trolley',1,'Works for comfort but preservatives can reduce culture yield.'],['None: scrape quickly',0,'Painful; the patient moves, risking injury.',{injury:true}]],{cap:'Before scraping'}),
    ch('Instrument','card','What do you scrape with?',[
     ['A sterile No. 15 blade, a 26G needle bevel up, or a Kimura spatula, at the slit lamp',2,'Fine, sterile instruments give good material with control.'],['A cotton bud',0,'Picks up little material and sheds fibres.',{poor:true}],['A toothed forceps',0,'Not a scraping instrument.',{poor:true}]],{cap:'Instruments'}),
    {s:'Where to scrape',v:'ulcer',kind:'pick',t:'Click where you scrape first.',cap:'Infiltrate with an epithelial defect',pre:function(st){st.thin=st.trap==='thin'},
     zones:[{x:150,y:150,w:30,h:80,p:2,e:'The leading edge and base of the ulcer hold the most living organisms.'},{x:230,y:150,w:30,h:80,p:2,e:'The leading edge and base of the ulcer hold the most living organisms.'},{x:180,y:145,w:50,h:20,p:2,e:'Edge of the ulcer: good.'},
      {x:185,y:175,w:40,h:30,p:function(st){return st.thin?0:1},e:function(st){return st.thin?'Not over the thin centre: deep scraping there can perforate.':'The necrotic centre yields less; scrape the edge and base.'},after:function(st){if(st.thin)st.perf=true}},
      {x:0,y:0,w:480,h:145,p:0,e:'That is clear cornea or conjunctiva: scrape the ulcer itself.',set:{poor:true}},{x:290,y:145,w:190,h:190,p:0,e:'That is clear cornea: scrape the ulcer itself.',set:{poor:true}},{x:0,y:230,w:290,h:110,p:0,e:'That is clear cornea or conjunctiva: scrape the ulcer itself.',set:{poor:true}}]},
    ch('Plating','plates','How do you put the material onto the agar?',[
     ['Rows of small C-shaped streaks on the surface of each plate without cutting the agar; a fresh scrape for each medium',2,'C-streaks show that growth along them came from your sample, not contamination.',{streak:'c'}],
     ['One big smear across each plate',1,'Harder to tell true growth from contaminants.',{streak:'c'}],
     ['Stab the agar with the blade',0,'Cut agar gives poor, hard-to-read growth.',{streak:'cut',poor:true}]]),
    ch('Media and slides','plates','Which set do you send?',[
     ['Blood agar, chocolate agar, Sabouraud agar (and a broth such as brain-heart infusion); slides for Gram stain and KOH (or calcofluor)',2,'Covers bacteria, fastidious organisms and fungi; slides give a same-day answer.'],
     ['Blood agar only',0,'Misses fungi and fastidious bacteria.',{poor:true}],['A swab in a dry tube',0,'Corneal organisms die on dry swabs.',{poor:true}]]),
    ch('Label and incubate','card','Then?',[
     ['Label each plate and slide; send at once; blood and chocolate at 35–37 °C (chocolate in CO₂), Sabouraud at 25–30 °C; start empirical treatment straight after',2,'Do not delay treatment waiting for results.'],
     ['Wait for culture results before starting antibiotics',0,'Treatment must start immediately after scraping.',{delay:true}]],{cap:'Labelling and transport'})]}},
   {t:'Contact lens wearer: think Acanthamoeba',h:'Age 24, soft lens wearer who swims in lenses; pain out of proportion, patchy epithelium and a ring-shaped infiltrate.',steps:function(st){return [
    ch('Extra media','plates','What do you add for this patient?',[
     ['Non-nutrient agar with an E. coli overlay (or as your lab supplies) for Acanthamoeba, plus the usual plates; send the lenses and case too',2,'Acanthamoeba needs bacteria to feed on; the lens case often grows it.',{streak:'c'}],
     ['The usual plates are enough',0,'Acanthamoeba does not grow on routine media.',{poor:true}],['Only a viral swab',0,'Misses the likely organism.',{poor:true}]]),
    ch('Depth','ulcer','How deep do you scrape?',[
     ['Firmly enough to collect epithelium and anterior stroma; consider a corneal biopsy or confocal microscopy if scrapes are negative',2,'Cysts sit in epithelium and stroma; deeper sampling raises yield.'],['Only a light touch to the surface',1,'Low yield.',{poor:true}]],{pre:function(st){st.thin=false}}),
    ch('Lens solution','card','The patient asks about the lens solution.',[
     ['Stop wearing lenses; bring lenses, case and solution for culture; never rinse lenses in tap water or swim in them',2,'Water exposure is the main risk factor.'],['Switch solution brand and continue',0,'Lenses must stop during infection.',{delay:true}]],{cap:'Advice'})]}}];
  var FL={injury:['no','Risk of injury from a moving patient.'],poor:['no','The sample or media are poor: culture may be falsely negative.'],perf:['no','Deep scraping over a thin area risks perforation.'],delay:['no','Treatment was delayed.']};
  var Q=[{q:'Gram stain is negative and cultures show nothing at 48 hours, but the ulcer is worsening.',o:['Re-scrape (consider stopping antibiotics 12–24 h first), add fungal and Acanthamoeba media, or do a corneal biopsy','Stop treatment','Add steroid','Wait another week'],a:0,e:'Negative cultures with a worsening ulcer call for more sampling.'},
   {q:'Why streak in C-shapes?',o:['Growth on the streaks confirms it came from the sample, not airborne contamination','It looks neat','It uses less material','It is faster'],a:0,e:'Colonies off the C-streaks are probably contaminants.'},
   {q:'Which agar is for fungi?',o:['Sabouraud dextrose agar','MacConkey','Blood agar only','Non-nutrient agar'],a:0,e:'Sabouraud (without cycloheximide) grows most fungi; keep it at 25–30 °C.'},
   {q:'A deep ulcer with a descemetocele needs sampling.',o:['Sample gently from the edge, avoid the thin centre, and plan tectonic support (glue or graft)','Scrape the centre firmly','Do not sample at all','Use a cotton bud on the centre'],a:0,e:'Firm scraping over a descemetocele can perforate.'},
   {q:'Which slide preparations give a same-day answer?',o:['Gram stain and KOH (or calcofluor white)','Culture plates','PCR only','Blood test'],a:0,e:'Smears show bacteria and fungal hyphae within an hour.'}];
  skill(root,C,draw,FL,'Good material on the right media, safely taken, with treatment started at once.',Q,'Scraping and culture problems')};

 /* ---------- 8. Manual keratometry and A-scan technique ---------- */
 M.kerat=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='mires'){var cx=240,cy=170;x.strokeStyle='#9fe3a0';x.lineWidth=2;var sep=st.focus?0:10;[[cx,cy],[cx+70,cy],[cx,cy+70]].forEach(function(p,i){x.beginPath();x.arc(p[0],p[1],40,0,7);x.stroke();if(sep&&i===0){x.beginPath();x.arc(p[0]+sep,p[1]+sep,40,0,7);x.stroke()}});
    x.strokeStyle='#ffcf5a';x.lineWidth=3;var hx=st.hAligned?0:12;x.beginPath();x.moveTo(cx+40+hx,cy-8);x.lineTo(cx+40+hx,cy+8);x.moveTo(cx+32+hx,cy);x.lineTo(cx+48+hx,cy);x.stroke();x.beginPath();x.moveTo(cx+30,cy-8);x.lineTo(cx+30,cy+8);x.moveTo(cx+22,cy);x.lineTo(cx+38,cy);x.stroke();
    lab(x,st.focus?'single, sharp circle':'doubled circle: not in focus',cx,cy-60,st.focus?'#9fe3a0':'#ffcf5a',12,'center');lab(x,st.hAligned?'plus signs superimposed':'plus signs apart: turn the horizontal drum',cx+60,cy+130,'#ffcf5a',12,'center');return}
   if(v==='scan'){var T=st.traces||[];T.forEach(function(tr,i){var Y=70+i*90;x.strokeStyle='#5f6b7a';x.beginPath();x.moveTo(30,Y+60);x.lineTo(450,Y+60);x.stroke();x.strokeStyle='#9fe3a0';x.lineWidth=1.6;x.beginPath();x.moveTo(30,Y+60);
     tr.forEach(function(s){x.lineTo(s[0]-(s[2]||2),Y+60);x.lineTo(s[0],Y+60-s[1]);x.lineTo(s[0]+(s[3]||3),Y+60)});x.lineTo(450,Y+60);x.stroke();lab(x,String.fromCharCode(65+i),16,Y+40,'#fff',14)});
    if(T.length)lab(x,'spikes: cornea, front of lens, back of lens, retina, sclera',240,330-6,'#9fb3c8',11,'center');return}
   card(x,cv,st.cap||'',[])}
  var good=[[50,55],[110,55],[170,50],[360,58,1,3],[372,45]],tilt=[[50,55],[110,40],[170,15],[360,30,14,6],[378,20]],comp=[[50,55],[98,55],[158,50],[340,58,1,3],[352,45]];
  var C=[
   {t:'One-position (Bausch and Lomb type) keratometer',h:'Age 62, cataract work-up; you are checking the autokeratometer by manual keratometry.',init:function(st){st.trap=rnd(['none','focus'])},steps:function(st){return [
    ch('Eyepiece','mires','First, focus the eyepiece. How?',[
     ['Turn the eyepiece fully anticlockwise (out), then clockwise until the cross-hair is just sharp; this keeps your accommodation relaxed',2,'An unfocused eyepiece makes every reading wrong.'],['Skip it: the main focus handles it',0,'Your accommodation then changes the readings.',{err:true}]],{cap:'Eyepiece focus'}),
    ch('Patient','mires','Position the patient:',[
     ['Chin on the rest, forehead against the band, other eye covered; ask the patient to look at the reflection of their own eye in the instrument and to blink just before the reading',2,'Steady fixation and a fresh tear film give clean mires.'],['Patient looks wherever is comfortable',0,'Off-axis readings are wrong.',{err:true}]]),
    ch('Focus the mires','mires',function(st){return 'Centre the cross in the lower-right circle. The mires look like this.'},[
     ['Focus until the doubled circle becomes single and sharp, then read',function(st){return st.focus?1:2},function(st){return st.focus?'They were already single and sharp.':'Right: a doubled circle means out of focus.'},{focus:true}],
     ['Read now',function(st){return st.focus?2:0},function(st){return st.focus?'In focus: read.':'Not in focus: the readings are wrong until the circle is single.'},null,function(st){if(!st.focus)st.err=true}]],{pre:function(st){st.focus=st.trap!=='focus'}}),
    ch('Axis and drums','mires','How do you take the two readings?',[
     ['Rotate the instrument until the plus signs line up (that is the axis); horizontal drum to superimpose the pluses, vertical drum to superimpose the minuses',2,'In a two-meridian instrument the pluses give one meridian and the minuses the other.',{hAligned:true}],['Use only the horizontal drum',0,'You miss the other meridian.',{err:true}]]),
    {s:'Astigmatism',v:'card',cap:'Horizontal 43.25 D at 180°; vertical 44.50 D at 90°',kind:'num',t:'Readings: 43.25 D at 180° and 44.50 D at 90°. How much corneal astigmatism?',lab:'Astigmatism',unit:'D',grade:function(v){return Math.abs(v-1.25)<0.01?{p:2,e:'44.50 − 43.25 = 1.25 D, steeper vertically: with-the-rule.'}:{p:0,e:'44.50 − 43.25 = 1.25 D, with-the-rule (steeper at 90°).',set:{err:true}}}},
    {s:'Radius to dioptres',v:'card',cap:'K (D) = 337.5 ÷ r (mm)',kind:'num',t:'A radius of 7.50 mm is how many dioptres? (keratometric index 1.3375)',lab:'Power',unit:'D',grade:function(v){return Math.abs(v-45)<0.05?{p:2,e:'337.5 ÷ 7.5 = 45.00 D.'}:{p:0,e:'337.5 ÷ 7.5 = 45.00 D.',set:{err:true}}}}]}},
   {t:'A-scan biometry: contact and immersion',h:'Age 70, dense cataract; optical biometry failed. Ultrasound A-scan needed.',steps:function(st){return [
    ch('Method','card','Which technique gives the more accurate axial length?',[
     ['Immersion (a scleral shell filled with fluid), because the probe does not touch or press the cornea',2,'Contact scans compress the cornea and usually read about 0.1–0.3 mm short: a myopic surprise.'],['Contact, pressing firmly for stability',0,'Corneal compression shortens the reading.',{short:true}],['Either: they always agree',1,'Contact can be accurate with a light touch, but immersion avoids compression.']],{cap:'Contact or immersion'}),
    {s:'Read the scan',v:'scan',kind:'pick',t:'Which trace would you accept?',cap:'Three scans of the same eye',pre:function(st){var o=[good,tilt,comp];var r=Math.floor(Math.random()*3);st.traces=[o[r],o[(r+1)%3],o[(r+2)%3]];st.goodRow=(3-r)%3},
     zones:[0,1,2].map(function(k){return {x:0,y:60+k*90,w:480,h:88,p:function(st){return k===st.goodRow?2:0},e:function(st){var t=st.traces[k];return k===st.goodRow?'Tall, steep corneal, lens and retinal spikes, then the scleral and orbital echoes: the beam is along the visual axis.':t===tilt?'Short, sloping retinal spike and low lens spikes: the probe is off axis. Re-align.':'Spikes are fine but the eye is shorter than the other scans: corneal compression from pressing.'},after:function(st){if(k!==st.goodRow)st.short=true}}})},
    ch('Compare eyes','card','Right eye 23.10 mm, left eye 23.62 mm, similar refraction both sides. What next?',[
     ['Repeat both eyes: a difference over about 0.3 mm with similar refraction suggests a measurement error',2,'Check against keratometry and refraction before ordering lenses.'],['Accept both',0,'An unexplained 0.5 mm difference is about 1.5 D of IOL power.',{short:true}]],{cap:'Check between eyes'}),
    ch('Silicone oil','card','The other patient has silicone oil in the vitreous. What changes?',[
     ['Set the vitreous velocity for silicone oil (about 980 m/s, much slower than vitreous), or measure optically; otherwise the eye reads falsely long',2,'Sound travels more slowly in oil, so the default setting overstates length.'],['Nothing changes',0,'The axial length will be badly wrong.',{short:true}]],{cap:'Special cases'})]}}];
  var FL={err:['no','A keratometry reading or calculation was wrong.'],short:['no','The axial length is unreliable: risk of a refractive surprise.']};
  var Q=[{q:'The keratometer mires are distorted and the meridians are not 90° apart.',o:['Irregular astigmatism (e.g. keratoconus, scar): refer for corneal topography or tomography','Normal with-the-rule astigmatism','Instrument fault only','Dry eye never does this'],a:0,e:'Distorted mires mean the cornea is irregular; keratometry is unreliable there.'},
   {q:'A contact A-scan reads 0.3 mm shorter than immersion.',o:['Corneal compression in the contact scan','The immersion scan is wrong','Normal variation of 1 mm','Silicone oil'],a:0,e:'0.3 mm is about 1 D of IOL power.'},
   {q:'What is the keratometric index?',o:['1.3375','1.376','1.336','1.5'],a:0,e:'K (D) = 337.5 ÷ r (mm).'},
   {q:'An A-scan retinal spike rises slowly with a slope instead of steeply.',o:['The beam is not perpendicular to the macula: re-align','Retinal detachment','Normal','Gain too low only'],a:0,e:'A steep retinal spike shows perpendicular alignment.'},
   {q:'Why ask the patient to blink just before keratometry?',o:['A dry tear film distorts the mires','To dilate the pupil','To reduce glare for the examiner','No reason'],a:0,e:'Fresh tears give sharp, regular mires.'}];
  skill(root,C,draw,FL,'Clean, reliable keratometry and axial length.',Q,'Keratometry and biometry problems')};

 /* ---------- 9. Schiotz and rebound (iCare-type) tonometry ---------- */
 var SCH55=[41.4,34.5,29.0,24.4,20.6,17.3,14.6,12.2,10.2,8.5,7.1];/* Friedenwald 1955, 5.5 g weight, scale 0–10 */
 M.tono=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='schiotz'){var cx=240,cy=230;x.strokeStyle='#c9d4e0';x.lineWidth=2;x.beginPath();x.arc(cx,cy,150,Math.PI*1.15,Math.PI*1.85);x.stroke();
    for(var k=0;k<=10;k++){var a=Math.PI*1.15+k*(Math.PI*0.7/10);x.beginPath();x.moveTo(cx+Math.cos(a)*140,cy+Math.sin(a)*140);x.lineTo(cx+Math.cos(a)*152,cy+Math.sin(a)*152);x.stroke();lab(x,String(k),cx+Math.cos(a)*166,cy+Math.sin(a)*166+4,'#c9d4e0',12,'center')}
    if(st.read!=null){var a2=Math.PI*1.15+st.read*(Math.PI*0.7/10);x.strokeStyle='#ffcf5a';x.lineWidth=3;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a2)*138,cy+Math.sin(a2)*138);x.stroke()}
    lab(x,'Schiøtz scale; weight on the plunger: '+(st.wt||5.5)+' g',240,300,'#c9d4e0',13,'center');return}
   if(v==='rebound'){eyeF(x,120,170,90,{pupil:0.3});var d=st.dist==null?5:st.dist;var px=220+d*14;x.fillStyle='#cfd8e3';x.fillRect(px,155,180,30);x.fillStyle='#8f9aa8';x.fillRect(px-26,166,26,8);
    lab(x,'probe tip to cornea: '+d+' mm',px+60,140,(d>=4&&d<=8)?'#9fe3a0':'#ff8a80',13,'center');x.strokeStyle='#ffcf5a';x.setLineDash([3,3]);x.beginPath();x.moveTo(210,170);x.lineTo(px-26,170);x.stroke();x.setLineDash([]);return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Schiøtz indentation tonometry',h:'Rural outreach camp: no slit lamp. Age 60, suspected glaucoma; Schiøtz tonometer with 5.5, 7.5 and 10 g weights.',init:function(st){st.trap=rnd(['none','low']);st.read=st.trap==='low'?2:rnd([3,4,5,6])},steps:function(st){return [
    ch('Check the instrument','schiotz','Before use:',[
     ['Place it on its test block: the needle must read 0; clean the footplate (alcohol wipe, then let it dry fully); check the plunger moves freely',2,'A wrong zero or sticky plunger gives wrong readings; wet alcohol damages the epithelium.'],['Use it as it comes from the box',0,'Uncalibrated and possibly unclean.',{err:true,infect:true}]],{pre:function(st){st.read0=st.read;st.read=0}}),
    ch('Position','schiotz','How is the patient positioned?',[
     ['Lying flat, topical anaesthetic, looking straight up at a target (or their own raised thumb), so the cornea is horizontal',2,'The instrument must rest vertically on a horizontal cornea.'],['Sitting up, looking ahead',0,'The tonometer cannot sit vertically on the eye.',{err:true}]],{pre:function(st){st.read=null}}),
    ch('Apply','schiotz','How do you place it?',[
     ['Hold the lids apart against the orbital rims without pressing on the globe, lower the footplate gently onto the central cornea, keep the instrument vertical and read the scale',2,'Pressing on the globe raises the pressure and gives a false low scale reading.',{read:null}],['Press the lids against the eye to hold it open',0,'Pressure on the globe changes the reading.',{err:true}]],{post:function(st){st.read=st.read0}}),
    ch('Weight','schiotz',function(st){return 'With the 5.5 g weight the needle reads '+st.read0+'. What now?'},[
     ['Reading is 3 or more: use it',function(st){return st.read0<3?0:2},function(st){return st.read0<3?'Under 3 on the scale is inaccurate: add weight (7.5 g) and repeat.':'Readings of 3 to 7 are in the reliable part of the scale.'},null,function(st){if(st.read0<3)st.err=true}],
     ['Reading under 3: add the 7.5 g weight and repeat',function(st){return st.read0<3?2:0},function(st){return st.read0<3?'Right: low scale readings mean high pressure; a heavier weight brings the reading into range.':'The reading was already in range.'},null,function(st){if(st.read0<3){st.wt=7.5;st.lowFixed=true}}]],{pre:function(st){st.read=st.read0}}),
    {s:'Convert',v:'schiotz',kind:'num',t:function(st){return st.lowFixed?'With 7.5 g the scale reads 4. Using the conversion table for 7.5 g (scale 4 = 30.4 mmHg), what is the pressure?':'Using the 5.5 g table (scale 2 = 29.0, 3 = 24.4, 4 = 20.6, 5 = 17.3, 6 = 14.6 mmHg), what pressure does a reading of '+st.read0+' give?'},lab:'IOP',unit:'mmHg',
     pre:function(st){if(st.lowFixed)st.read=4},grade:function(v,st){var t=st.lowFixed?30.4:SCH55[st.read0];return Math.abs(v-t)<0.3?{p:2,e:'Correct: '+t+' mmHg from the Friedenwald table.'}:{p:0,e:'The table gives '+t+' mmHg.',set:{err:true}}}},
    ch('Limits','card','Which eye gives a falsely LOW Schiøtz reading?',[
     ['High myopia or after vitreoretinal surgery with gas (low ocular rigidity)',2,'Indentation depends on scleral rigidity; low rigidity under-reads.'],['A hypermetropic eye',0,'Small, rigid eyes tend to read high, not low.']],{cap:'Ocular rigidity'})]}},
   {t:'Rebound tonometry (iCare-type)',h:'Age 4, follow-up for congenital glaucoma; will not sit at the slit lamp.',steps:function(st){return [
    ch('Anaesthetic','card','Do you need anaesthetic drops?',[
     ['No: the probe touches the cornea too lightly to need them, which suits children',2,'One reason rebound tonometry is used in children and at the bedside.'],['Yes, always',0,'Not needed; drops upset a child.',{err:true}]],{cap:'Preparation'}),
    ch('Probe','card','Before measuring:',[
     ['Fit a new single-use probe; switch on; hold the device steady with the forehead rest adjusted',2,'Probes are single use; reusing them risks infection and bad readings.'],['Reuse the last patient’s probe after a wipe',0,'Single use only.',{infect:true}]],{cap:'Probe'}),
    {s:'Distance',v:'rebound',kind:'slider',t:'How far from the cornea should the probe tip be?',lab:'Distance',min:1,max:12,step:1,val:11,go:'Measure from here',fmt:function(v){return v+' mm'},live:function(st,v){st.dist=v},
     grade:function(v){if(v>=4&&v<=8)return {p:2,e:'About 4–8 mm (follow the device guide), perpendicular to the central cornea.'};return {p:0,e:v<4?'Too close: readings are falsely high or the probe hits the lids.':'Too far: the probe slows before it reaches the cornea and readings are wrong.',set:{err:true}}}},
    ch('Readings','rebound','How many measurements make one reading?',[
     ['A series of six quick measurements, aimed at the central cornea, accepted only if the quality indicator is good',2,'The device averages them and flags variation.'],['One quick measurement',0,'A single bounce is unreliable.',{err:true}]]),
    ch('Interpret','card','Central corneal thickness is 640 µm. What does that mean for the reading?',[
     ['Thick corneas make rebound (and Goldmann) readings read high; interpret with the thickness and the disc',2,'Rebound tonometry is also affected by corneal properties.'],['No effect',0,'Thickness matters.',{err:true}]],{cap:'Corneal thickness'})]}}];
  var FL={err:['no','A reading or technique error: the pressure recorded is unreliable.'],infect:['no','Infection-control step missed.']};
  var Q=[{q:'Schiøtz reads 2 on the scale with 5.5 g.',o:['Add the 7.5 g (or 10 g) weight and repeat','Record 2','Press harder','Use 3 g'],a:0,e:'Low scale readings are in the inaccurate, high-pressure part of the scale.'},
   {q:'Why can Schiøtz under-read in high myopia?',o:['Low scleral rigidity: the eye wall stretches rather than resisting indentation','The cornea is thicker','Myopes have low IOP','Accommodation'],a:0,e:'Indentation tonometry depends on ocular rigidity.'},
   {q:'Rebound tonometer readings in a child vary widely and the device shows a poor-quality flag.',o:['Re-position (perpendicular, central, right distance) and repeat until good quality; consider examination under anaesthesia','Record the highest','Record the lowest','Average with a guess'],a:0,e:'Only accept quality-checked readings.'},
   {q:'A Schiøtz footplate is used right after an alcohol wipe while still wet.',o:['Epithelial damage: let it dry fully','No problem','It improves accuracy','It anaesthetises'],a:0,e:'Residual alcohol injures the cornea.'},
   {q:'Which tonometer needs no topical anaesthetic?',o:['Rebound (iCare-type)','Goldmann','Schiøtz','Perkins'],a:0,e:'The light probe contact is tolerated without drops.'}];
  skill(root,C,draw,FL,'Clean technique and a reliable pressure reading.',Q,'Tonometry problems')};

 /* ---------- 10. Spectacle measurements: PD, fitting height and frame adjustment ---------- */
 M.specs=function(root){
  var K=4.4,X0=86;function mmx(m){return X0+m*K}
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='face'||v==='frame'){var pd=st.pd||64,ry=150;x.fillStyle='#e8c7a8';x.beginPath();x.ellipse(240,170,190,150,0,0,7);x.fill();
    [mmx(0),mmx(pd)].forEach(function(px){x.fillStyle='#fff';x.beginPath();x.ellipse(px,ry,32,16,0,0,7);x.fill();x.fillStyle='#6a4a32';x.beginPath();x.arc(px,ry,13,0,7);x.fill();x.fillStyle='#141414';x.beginPath();x.arc(px,ry,5,0,7);x.fill()});
    if(v==='frame'){x.strokeStyle='#2b2b2b';x.lineWidth=4;var fy=st.fh||22;[mmx(0),mmx(pd)].forEach(function(px){rr(x,px-48,ry-34,96,34+fy*K*0.62,10);x.stroke()});x.beginPath();x.moveTo(mmx(0)+48,ry-20);x.lineTo(mmx(pd)-48,ry-20);x.stroke();
     x.strokeStyle='#ffcf5a';x.lineWidth=2;x.beginPath();x.moveTo(mmx(pd)+60,ry);x.lineTo(mmx(pd)+60,ry+fy*K*0.62);x.stroke();lab(x,'fitting height',mmx(pd)+64,ry+30,'#ffcf5a',11)}
    if(v==='face'){x.fillStyle='#f4f0d8';x.fillRect(40,200,400,34);for(var m=-10;m<=80;m++){var X=mmx(m);if(X<40||X>440)continue;x.fillStyle='#333';x.fillRect(X,200,1,m%5?6:12);if(m%10===0)lab(x,String(m),X,228,'#333',10,'center')}lab(x,'PD rule held on the bridge of the nose',240,256,'#3a2a1e',12,'center')}
    if(st.mark){x.strokeStyle='#9fe3a0';x.lineWidth=2;x.beginPath();x.arc(st.mark.x,st.mark.y,9,0,7);x.stroke()}return}
   if(v==='side'){var t=st.tilt==null?0:st.tilt;x.fillStyle='#e8c7a8';x.beginPath();x.ellipse(140,170,90,130,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(205,150,14,10,0,0,7);x.fill();
    x.save();x.translate(250,150);x.rotate(t*Math.PI/180);x.strokeStyle='#2b2b2b';x.lineWidth=5;x.beginPath();x.moveTo(0,-40);x.lineTo(0,40);x.stroke();x.restore();x.strokeStyle='#2b2b2b';x.lineWidth=3;x.beginPath();x.moveTo(250,130);x.lineTo(120,120);x.stroke();
    lab(x,'pantoscopic tilt '+t+'°',330,110,'#ffcf5a',13,'center');lab(x,'vertex distance ≈ '+(st.vd||12)+' mm',330,230,'#c9d4e0',13,'center');return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Pupillary distance with a PD rule',h:'Age 30, single-vision distance glasses. You have a millimetre PD rule.',init:function(st){st.pd=rnd([60,62,63,65,66])},steps:function(st){return [
    ch('Set up','face','How do you position yourself?',[
     ['Sit at the patient’s eye level about 40 cm away; rest the rule on the bridge of the nose; your eyes about the same distance apart as the patient’s',2,'Same height and a fixed distance avoid parallax errors.'],['Stand and look down at the patient',0,'Parallax: the reading will be wrong.',{err:true}]]),
    {s:'Zero the rule',v:'face',kind:'pick',t:'Close your right eye; the patient looks at your open left eye. Click where you set the zero of the rule.',
     zones:[{x:mmx(0)-14,y:136,w:28,h:28,p:2,e:'Zero on the centre of the patient’s right pupil (or its temporal limbus).'},{x:mmx(0)-40,y:130,w:26,h:40,p:1,e:'That is the temporal edge of the iris: use the limbus method consistently for both eyes, or the pupil centre.'},{x:0,y:0,w:480,h:340,p:0,e:'The zero goes on the centre of the patient’s right pupil, which is on your left.',set:{err:true}}],pre:function(st){st.mark=null}},
    {s:'Read the PD',v:'face',kind:'num',t:'Now close your left eye and open your right; the patient looks at your right eye. Read the rule at the centre of the patient’s left pupil.',lab:'Distance PD',unit:'mm',pre:function(st){st.mark=null},
     grade:function(v,st){return Math.abs(v-st.pd)<=0.5?{p:2,e:'Correct: '+st.pd+' mm.'}:{p:Math.abs(v-st.pd)<=1.5?1:0,e:'The rule shows '+st.pd+' mm at the left pupil centre.',set:Math.abs(v-st.pd)>1.5?{err:true}:null}}},
    {s:'Near PD',v:'face',kind:'num',t:function(st){return 'Distance PD is '+st.pd+' mm. About what is the near PD for reading at 40 cm?'},lab:'Near PD',unit:'mm',
     grade:function(v,st){var t=st.pd-3.5;return Math.abs(v-t)<=1?{p:2,e:'About 3–4 mm less than the distance PD ('+(st.pd-4)+'–'+(st.pd-3)+' mm), because the eyes converge.'}:{p:0,e:'Near PD is about 3–4 mm less than distance PD: about '+t+' mm.',set:{err:true}}}},
    ch('Monocular PDs','card','When do you need monocular PDs (each eye from the nose bridge)?',[
     ['Progressives and high powers, and whenever the face is asymmetric: measure each eye separately (pupillometer or rule)',2,'A binocular PD split in half puts one centre off when the nose is not central.'],['Never: halve the PD',0,'Faces are often asymmetric by 1–2 mm.',{err:true}]],{cap:'Monocular PD'})]}},
   {t:'Progressive lenses: fitting height and frame adjustment',h:'Age 52, first progressive lenses; frame chosen (52□18 140); PD 64 mm (monocular 32/32).',init:function(st){st.pd=64;st.fh=22},steps:function(st){return [
    ch('Adjust first','frame','When do you measure the fitting height?',[
     ['After adjusting the frame to sit as it will be worn (pads, temples, tilt), with the patient in natural head posture, looking straight ahead at your eye level',2,'Heights taken in an unadjusted frame are wrong once it is adjusted.'],['Before adjusting, so the frame is “as delivered”',0,'The frame will move after adjustment and the height changes.',{err:true}]]),
    {s:'Fitting height',v:'frame',kind:'num',t:'Measure from the centre of the pupil down to the lowest inside edge of the lens in the frame. The scale bar reads 22 mm. Enter the fitting height.',lab:'Height',unit:'mm',grade:function(v){return Math.abs(v-22)<=0.5?{p:2,e:'22 mm. Most progressives need a minimum fitting height (often 14–18 mm, check the design); this frame is deep enough.'}:{p:0,e:'It reads 22 mm.',set:{err:true}}}},
    {s:'Decentration',v:'frame',kind:'num',t:'Frame 52□18. Frame PD = 52 + 18 = 70 mm. Patient PD 64 mm. Decentration per lens?',lab:'Decentration',unit:'mm in',grade:function(v){return Math.abs(v-3)<0.05?{p:2,e:'(70 − 64) ÷ 2 = 3 mm inwards per lens.'}:{p:0,e:'(70 − 64) ÷ 2 = 3 mm per lens.',set:{err:true}}}},
    {s:'Pantoscopic tilt',v:'side',kind:'slider',t:'Set the pantoscopic tilt.',lab:'Tilt',min:0,max:20,step:1,val:0,go:'Set',fmt:function(v){return v+'°'},live:function(st,v){st.tilt=v},
     grade:function(v){if(v>=8&&v<=12)return {p:2,e:'8–12° is typical: the lens follows the eye as it looks down.'};return {p:v<5||v>16?0:1,e:'Typical tilt is 8–12°; too little or too much narrows the reading area and changes effective power.',set:v<5||v>16?{err:true}:null}}},
    ch('Vertex and temples','side','Final adjustment:',[
     ['Vertex distance about 12 mm and lashes clear; temples bent just behind the ear without pressure; frame level on the face',2,'Vertex affects effective power in higher prescriptions; level frames keep both heights equal.',{vd:12}],['Leave the frame loose so it is comfortable',0,'A slipping frame drops the near zone and blurs reading.',{err:true}]])]}}];
  var FL={err:['no','A measurement or adjustment error: the lenses would be centred or fitted wrongly.']};
  var Q=[{q:'A new progressive wearer must tip their head back to read.',o:['Fitting height too low (or the frame has slipped): check the height and the frame adjustment','Add too strong','Normal for a week','PD too wide'],a:0,e:'A low fitting height moves the near zone too far down.'},
   {q:'Frame PD (boxing) is:',o:['Eye size (A) + bridge (DBL)','Eye size only','Bridge × 2','Temple length − bridge'],a:0,e:'52□18 gives 70 mm.'},
   {q:'Why measure at the patient’s eye level about 40 cm away?',o:['To avoid parallax error','For comfort only','To measure near PD','It does not matter'],a:0,e:'Looking from above or at an angle shifts the reading.'},
   {q:'Monocular PDs of 30.5 and 33.5 mm are measured. What do you order for progressives?',o:['The monocular values, each lens centred on its own eye','Halve 64 into 32 and 32','The larger value for both','Average the near PD'],a:0,e:'Asymmetric faces need monocular centration.'},
   {q:'Typical pantoscopic tilt is:',o:['8–12°','0°','20–25°','30°'],a:0,e:'Enough for the lens to follow the eye in downgaze.'}];
  skill(root,C,draw,FL,'Measurements right and the frame fitted to the face.',Q,'Spectacle measurement problems')};

 /* ---------- 11. Corneal cross-linking (epi-off Dresden and accelerated) ---------- */
 M.cxl=function(root){
  function draw(cv,st){var x=cv.x,v=st.view;lab(x,st.cap||'',14,22);
   if(v==='cornea'){var th=st.th||450;x.strokeStyle='#bfe3ff';x.lineWidth=2;x.beginPath();x.arc(240,560,420,Math.PI*1.32,Math.PI*1.68);x.stroke();var d=th/450*42;x.beginPath();x.arc(240,560+d,420,Math.PI*1.33,Math.PI*1.67);x.stroke();
    x.fillStyle=st.ribo?'rgba(255,215,60,.35)':'rgba(191,227,255,.15)';x.beginPath();x.arc(240,560,420,Math.PI*1.32,Math.PI*1.68);x.arc(240,560+d,420,Math.PI*1.67,Math.PI*1.33,true);x.closePath();x.fill();
    if(st.epi!==false){x.strokeStyle='#f3e7c8';x.lineWidth=5;x.beginPath();x.arc(240,556,420,Math.PI*1.32,Math.PI*1.68);x.stroke()}else{x.strokeStyle='#f3e7c8';x.lineWidth=5;x.beginPath();x.arc(240,556,420,Math.PI*1.32,Math.PI*1.43);x.stroke();x.beginPath();x.arc(240,556,420,Math.PI*1.57,Math.PI*1.68);x.stroke();lab(x,'epithelium removed centrally',240,120,'#f3e7c8',12,'center')}
    lab(x,'thinnest stroma: '+th+' µm',240,250,th<400?'#ff8a80':'#9fe3a0',14,'center');if(st.uv){x.fillStyle='rgba(170,120,255,.25)';x.beginPath();x.moveTo(200,30);x.lineTo(280,30);x.lineTo(320,140);x.lineTo(160,140);x.closePath();x.fill();lab(x,'UVA 365–370 nm',240,46,'#d7c2ff',12,'center')}
    if(st.flare)lab(x,'Slit lamp, blue light: yellow flare in the anterior chamber',240,290,'#ffe36b',13,'center');return}
   card(x,cv,st.cap||'',[])}
  var C=[
   {t:'Progressive keratoconus: epi-off cross-linking',h:'Age 19, keratoconus; Kmax rose 1.4 D in 9 months on repeat tomography; thinnest point 450 µm with epithelium; clear cornea.',init:function(st){st.trap=rnd(['none','thin']);st.th=450},steps:function(st){return [
    ch('Indication','card','Why treat now?',[
     ['Documented progression on repeat tomography (for example a rise in Kmax of about 1 D or more, or thinning), in a young patient',2,'Cross-linking aims to stop progression; it is not for stable or advanced scarred corneas.'],['Every keratoconus at diagnosis, whatever the age or progression',1,'Many treat young patients early because progression is likely; but documented progression is the usual indication.'],['To improve vision without glasses',0,'Cross-linking stabilises; it does not restore vision.',{wrong:true}]],{cap:'Indication'}),
    ch('Epithelium','cornea','How is the epithelium removed?',[
     ['Topical anaesthetic; lid speculum; remove a central 8–9 mm zone with a blunt spatula (with or without 20% alcohol briefly), leaving the limbus untouched',2,'Riboflavin penetrates poorly through intact epithelium in the standard protocol; the limbal stem cells must be spared.',{epi:false}],['Scrape the whole cornea to the limbus',0,'Damages limbal stem cells and slows healing.',{limbus:true,epi:false}]]),
    {s:'Riboflavin soak',v:'cornea',kind:'slider',t:'Riboflavin 0.1% drops every 2 minutes. How long before UV?',lab:'Soak',min:5,max:40,step:5,val:10,go:'Start checking',fmt:function(v){return v+' min'},
     grade:function(v){if(v>=25&&v<=35)return {p:2,e:'About 30 minutes saturates the stroma.',set:{ribo:true}};if(v<25)return {p:0,e:'Too short: the stroma is not saturated and the endothelium is not shielded from UV.',set:{ribo:true,unsafe:true}};return {p:1,e:'Longer than needed, and the cornea may thin from drying; 30 minutes is standard.',set:{ribo:true}}}},
    ch('Check','cornea','Before switching on the UV:',[
     ['Check yellow riboflavin flare in the anterior chamber at the slit lamp with blue light, and measure thickness again',2,'Flare confirms saturation; thickness confirms the endothelium is protected.',{flare:true}],['Start the UV straight away',0,'Without saturation and a thickness check, the endothelium may be damaged.',{unsafe:true}]]),
    ch('Thickness','cornea',function(st){return 'After soaking, the thinnest point measures '+st.th+' µm.'},[
     ['400 µm or more: proceed',function(st){return st.th<400?0:2},function(st){return st.th<400?'Under 400 µm: UV at the standard setting risks the endothelium.':'Enough stroma to protect the endothelium.'},null,function(st){if(st.th<400)st.unsafe=true}],
     ['Under 400 µm: swell the stroma with hypo-osmolar riboflavin until it reaches 400 µm, or choose a modified protocol',function(st){return st.th<400?2:0},function(st){return st.th<400?'Right: never irradiate a stroma under 400 µm with the standard protocol.':'It was already thick enough.'},null,function(st){if(st.th<400)st.th=405}]],{pre:function(st){st.th=st.trap==='thin'?370:440}}),
    {s:'Fluence',v:'cornea',kind:'num',t:'Standard (Dresden) UV: 3 mW/cm² for 30 minutes. What is the total energy (fluence)?',lab:'Fluence',unit:'J/cm²',pre:function(st){st.uv=true},grade:function(v){return Math.abs(v-5.4)<0.05?{p:2,e:'3 mW × 1800 s = 5400 mJ = 5.4 J/cm².'}:{p:0,e:'3 mW/cm² × 1800 s = 5.4 J/cm².',set:{dose:true}}}},
    {s:'Accelerated',v:'cornea',kind:'num',t:'An accelerated protocol uses 9 mW/cm² for the same fluence. How many minutes?',lab:'Time',unit:'min',grade:function(v){return Math.abs(v-10)<0.1?{p:2,e:'5.4 J/cm² ÷ 9 mW/cm² = 600 s = 10 minutes.'}:{p:0,e:'5.4 J ÷ 0.009 W = 600 s = 10 minutes.',set:{dose:true}}}},
    ch('During and after UV','cornea','What happens during and after the UV?',[
     ['Riboflavin drops continue every few minutes during UV; afterwards a bandage contact lens, antibiotic drops and review until the epithelium heals; steroid usually after healing',2,'Keeps saturation; prevents infection while the epithelium is open.'],['Nothing during UV; steroid drops only afterwards',0,'Riboflavin washes out and infection risk rises without antibiotic cover.',{infect:true}]],{post:function(st){st.uv=false}})]}}];
  var FL={wrong:['warn','The indication was not right.'],limbus:['no','Limbal stem cells were damaged.'],unsafe:['no','The endothelium was put at risk (not saturated, or stroma too thin).'],dose:['no','The UV dose calculation was wrong.'],infect:['no','Infection risk after epithelium removal.']};
  var Q=[{q:'Day 3 after epi-off cross-linking: pain, a white infiltrate under the bandage lens.',o:['Microbial keratitis until proven otherwise: remove the lens, scrape and culture, intensive antibiotics','Normal haze','Steroid drops','Replace the lens'],a:0,e:'Infection is the most serious early complication.'},
   {q:'Why must the stroma be at least 400 µm?',o:['To keep UV energy at the endothelium below its damage threshold','To hold the bandage lens','For riboflavin colour','To reduce pain'],a:0,e:'Riboflavin-soaked stroma absorbs most of the UV; thin corneas let too much reach the endothelium.'},
   {q:'What does a fine stromal haze at 1 month usually represent?',o:['Expected post-cross-linking haze, which usually fades over months','Infection','Graft rejection','Endothelial failure'],a:0,e:'Haze is common and usually clears.'},
   {q:'Standard Dresden settings are:',o:['3 mW/cm² for 30 minutes (5.4 J/cm²)','30 mW/cm² for 30 minutes','1 mW/cm² for 5 minutes','9 mW/cm² for 30 minutes'],a:0,e:'Accelerated protocols keep the same fluence at higher irradiance.'},
   {q:'Which finding shows riboflavin saturation before UV?',o:['Yellow flare in the anterior chamber at the slit lamp with blue light','Corneal oedema','Fluorescein staining','A dilated pupil'],a:0,e:'Check before switching the UV on.'}];
  skill(root,C,draw,FL,'Safe cross-linking: right indication, thick enough stroma, saturated, correct dose and cover.',Q,'Cross-linking problems')};

 return M;
})();
