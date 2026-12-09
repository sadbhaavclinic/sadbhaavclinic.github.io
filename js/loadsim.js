/* RPC Rounds lens loading and delivery simulators: teaching models (not physical simulations).
   Original drawings and code. One file for two modules; each page calls LDSIM.<module>(root).
   Modules: iol (IOL loading and delivery, manual cartridges and preloaded injectors), icl (ICL loading and delivery).
   Sources: _dev/work/ld-*.js, assembled by _dev/tools/build_loadsims.py. */
var LDSIM=(function(){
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
 +'.ss input[type=range]{flex:1;min-width:140px}'
 +'.ss .ss-val{min-width:120px;font-weight:700;color:#1D4E89;font-variant-numeric:tabular-nums}'
 +'.ss .ss-opts{display:grid;gap:6px;margin:6px 0}.ss .ss-opt{text-align:left;border:1px solid #c9d6e6;background:#fff;border-radius:8px;padding:8px 12px;font-size:15px;cursor:pointer;color:#1b2a3a}'
 +'.ss .ss-opt.ok{border-color:#2E7D32;background:#E8F5E9;color:#1B5E20;font-weight:600}.ss .ss-opt.no{border-color:#C62828;background:#FDECEA;color:#8E1B1B}.ss .ss-opt.warn{border-color:#F9A825;background:#FFF8E1;color:#6b4e00}'
 +'.ss .ld-steps{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 8px}.ss .ld-dot{font-size:12px;border-radius:10px;padding:2px 8px;background:#eef2f7;color:#5f6b7a}'
 +'.ss .ld-dot.cur{background:#1D4E89;color:#fff}.ss .ld-dot.p2{background:#E8F5E9;color:#1B5E20}.ss .ld-dot.p1{background:#FFF8E1;color:#6b4e00}.ss .ld-dot.p0{background:#FDECEA;color:#8E1B1B}'
 +'.ss .ld-score{font-size:28px;font-weight:800;color:#1D4E89}'
 +'[data-theme=dark] .ss{color:#e8edf3}[data-theme=dark] .ss .ss-panel,[data-theme=dark] .ss .ss-item,[data-theme=dark] .ss .ss-opt{background:#1d2430;color:#e8edf3;border-color:#3a4a5e}'
 +'[data-theme=dark] .ss .ss-case,[data-theme=dark] .ss .ss-fb.info{background:#1a2230;color:#e8edf3}[data-theme=dark] .ss .ld-dot{background:#2a3444;color:#c9d4e0}';
 function el(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
 function css(){if(document.getElementById('ld-css'))return;var s=document.createElement('style');s.id='ld-css';s.textContent=CSS;document.head.appendChild(s)}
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
   var s=S.steps[S.i];S.st.view=s.v;if(s.pre)s.pre(S.st);redraw();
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
 var M={};

 /* ---------- IOL loading and delivery (manual cartridge, three-piece, high power, preloaded) ---------- */
 var HAP='#bfe3ff',HAP3='#6fb6ff';
 /* single-piece or three-piece C-loop IOL; flip=true draws the upside-down (S) form; same geometry as the IOL insertion simulator */
 function iolShape(x,cx,cy,r,flip,rot,o){o=o||{};var k=flip?1:-1,col=o.col||HAP;x.save();x.translate(cx,cy);x.rotate((rot||0)*Math.PI/180);x.translate(-cx,-cy);
  x.lineCap='round';x.strokeStyle=o.three?HAP3:col;x.lineWidth=o.three?2.5:Math.max(3,r*0.09);
  if(!o.noLead){x.beginPath();x.moveTo(cx-k*r*0.35,cy-r*0.92);x.bezierCurveTo(cx+k*r*0.6,cy-r*2.0,cx+k*r*1.9,cy-r*1.3,cx+k*r*1.85,cy-r*0.2);x.stroke()}
  if(o.trailFold){x.beginPath();x.moveTo(cx+k*r*0.35,cy+r*0.92);x.bezierCurveTo(cx-k*r*0.1,cy+r*0.4,cx-k*r*0.3,cy,cx-k*r*0.1,cy-r*0.3);x.stroke()}
  else{x.beginPath();x.moveTo(cx+k*r*0.35,cy+r*0.92);x.bezierCurveTo(cx-k*r*0.6,cy+r*2.0,cx-k*r*1.9,cy+r*1.3,cx-k*r*1.85,cy+r*0.2);x.stroke()}
  x.fillStyle='rgba(200,235,255,.25)';x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();x.restore()}
 function boxesView(x,st){lab(x,'Lens boxes on the trolley. Plan: '+st.plan,14,26,'#ffcf5a',13);
  st.boxes.forEach(function(b,k){var X=18+k*152,Y=70;x.fillStyle='#e9eef5';rr(x,X,Y,140,170,8);x.fill();x.fillStyle='#1D4E89';x.fillRect(X,Y,140,26);
   lab(x,'Box '+String.fromCharCode(65+k),X+70,Y+18,'#fff',13,'center');
   b.forEach(function(l,j){lab(x,l,X+70,Y+52+j*24,/EXPIRED|OPENED|OTHER/.test(l)?'#C62828':'#1b2a3a',12.5,'center')});
   if(st.mark&&st.mark.x>X&&st.mark.x<X+140){x.strokeStyle='#ffcf5a';x.lineWidth=3;rr(x,X-3,Y-3,146,176,10);x.stroke()}})}
 function cartView(x,st){var open=!st.closed;lab(x,'Cartridge, top view (open)'.replace('(open)',open?'(open)':'(wings closed)'),14,22);
  if(open){x.fillStyle='#cfd8e3';x.beginPath();x.moveTo(80,120);x.lineTo(270,120);x.lineTo(250,62);x.lineTo(100,62);x.closePath();x.fill();
   x.beginPath();x.moveTo(80,200);x.lineTo(270,200);x.lineTo(250,258);x.lineTo(100,258);x.closePath();x.fill();lab(x,'wing',165,95,'#5f6b7a',12,'center');lab(x,'wing',165,235,'#5f6b7a',12,'center')}
  x.fillStyle='#aebccc';rr(x,70,open?120:138,210,open?80:44,10);x.fill();
  x.fillStyle='#aebccc';x.beginPath();x.moveTo(280,146);x.lineTo(420,153);x.lineTo(450,156);x.lineTo(440,166);x.lineTo(420,167);x.lineTo(280,174);x.closePath();x.fill();
  lab(x,'tip',440,190,'#c9d4e0',12,'center');lab(x,open?'loading bay':'',175,open?214:0,'#5f6b7a',12,'center');
  if(st.fluid){var f=st.ovdAmt==null?0.8:st.ovdAmt;x.fillStyle=st.fluid==='ovd'?'rgba(120,220,255,.45)':'rgba(220,240,255,.22)';
   var tubeLen=170,bay=210,fillLen=(tubeLen+bay)*f;var tl=Math.min(tubeLen,fillLen);x.fillRect(450-tl,153,tl,14);
   if(fillLen>tubeLen){var bl=Math.min(bay,fillLen-tubeLen);rr(x,280-bl,open?126:142,bl,open?68:36,6);x.fill()}
   if(f>0.97){x.fillStyle='rgba(120,220,255,.35)';x.fillRect(90,open?110:128,170,12);lab(x,'overflow onto the wings',175,open?108:126,'#9fe3ff',11,'center')}}
  if(st.lens){iolShape(x,175,160,open?24:18,st.flip,90,{three:st.three,trailFold:st.trail==='fold',col:open?HAP:'#9fd0f5'})}}
 function zoomView(x,st){lab(x,st.zoomLab||'Looking down on the lens through the microscope',14,22);iolShape(x,240,165,55,st.flip,0,{three:st.three});
  if(st.mark){x.strokeStyle='#ffcf5a';x.lineWidth=3;x.beginPath();x.arc(st.mark.x,st.mark.y,10,0,7);x.stroke();
   x.strokeStyle='#d8dde4';x.lineWidth=4;x.beginPath();x.moveTo(st.mark.x+6,st.mark.y-4);x.lineTo(st.mark.x+120,st.mark.y-90);x.moveTo(st.mark.x+6,st.mark.y+4);x.lineTo(st.mark.x+130,st.mark.y-78);x.stroke()}}
 function sideView(x,st){lab(x,'Side view of the closed cartridge, through the microscope',14,22);
  x.fillStyle='#aebccc';rr(x,60,140,300,50,10);x.fill();x.beginPath();x.moveTo(360,148);x.lineTo(440,156);x.lineTo(450,160);x.lineTo(440,174);x.lineTo(360,182);x.closePath();x.fill();
  x.strokeStyle='#7d8da0';x.lineWidth=1.5;x.beginPath();x.moveTo(70,140);x.lineTo(355,140);x.stroke();lab(x,'seam where the wings meet (top edge)',200,214,'#9fb3c8',12,'center');
  x.fillStyle='rgba(160,210,250,.55)';rr(x,150,150,120,30,12);x.fill();
  if(st.caught){x.strokeStyle=HAP;x.lineWidth=3;x.beginPath();x.moveTo(228,141);x.bezierCurveTo(232,118,252,116,256,138);x.stroke()}
  if(st.view2==='fixed'){lab(x,'Re-seated: nothing outside the seam',200,230,'#9fe3a0',13,'center')}}
 function plungerView(x,st){lab(x,'Cut-away of the loaded cartridge in the handpiece',14,22);
  x.strokeStyle='#aebccc';x.lineWidth=2;rr(x,40,135,360,60,10);x.stroke();x.beginPath();x.moveTo(400,140);x.lineTo(450,155);x.lineTo(450,175);x.lineTo(400,190);x.stroke();
  x.fillStyle='rgba(160,210,250,.6)';rr(x,260,145,90,40,14);x.fill();lab(x,'folded optic',305,215,'#9fd0f5',12,'center');
  var tipX=st.override?300:256,tipY=st.override?150:165;x.fillStyle='#8f9aa8';x.fillRect(40,158,tipX-50,14);x.fillStyle='#e6c28a';x.beginPath();x.ellipse(tipX-4,tipY,10,st.override?6:9,0,0,7);x.fill();
  lab(x,'plunger',90,152,'#c9d4e0',12,'left');if(st.override)lab(x,'',0,0)}
 function preView(x,st){lab(x,'Preloaded injector, side view',14,22);
  x.fillStyle='#e3e8ef';rr(x,60,140,330,50,12);x.fill();x.fillStyle='#aebccc';x.beginPath();x.moveTo(390,148);x.lineTo(445,157);x.lineTo(452,162);x.lineTo(445,172);x.lineTo(390,182);x.closePath();x.fill();
  x.fillStyle='#8f9aa8';var pl=st.adv==null?0:st.adv;x.fillRect(10,158,60+pl*2.4,14);lab(x,'plunger',30,150,'#c9d4e0',12);
  x.fillStyle='#5f6b7a';rr(x,300,122,22,20,4);x.fill();lab(x,'OVD port',311,114,'#c9d4e0',12,'center');
  if(st.stopper){x.fillStyle='#ff9f43';rr(x,110,128,26,74,5);x.fill();lab(x,'shipping stop',123,220,'#ffb36b',12,'center')}
  x.strokeStyle='#5f6b7a';x.lineWidth=2;rr(x,200,146,90,38,8);x.stroke();lab(x,'window',245,206,'#9fb3c8',12,'center');
  var lx=245+(pl>60?Math.min(120,(pl-60)*3):0);if(lx<300){x.save();x.beginPath();rr(x,200,146,90,38,8);x.clip();iolShape(x,lx,165,13,false,90,{trailFold:pl>40});x.restore()}
  if(st.fluid==='ovd'){x.fillStyle='rgba(120,220,255,.35)';x.fillRect(200,150,250,30)}
  if(pl>100)lab(x,'Lens pushed out of the tip in the air',240,262,'#ff8a80',13,'center')}
 function eyeView(x,st){var cx=230,cy=170;x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,150,0,7);x.fill();
  x.fillStyle='#6a4a32';x.beginPath();x.arc(cx,cy,118,0,7);x.fill();x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,78,0,7);x.fill();
  x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([4,5]);x.beginPath();x.arc(cx,cy,56,0,7);x.stroke();x.setLineDash([]);
  lab(x,'Surgeon’s view; temporal clear corneal wound on the right',14,22);
  var done=st.res==='done';if(!done){x.fillStyle='#cfd8e3';x.save();x.translate(372,cy);x.rotate(0.02);x.fillRect(0,-8,110,16);x.restore();
   lab(x,st.bevel==='up'?'bevel up':'bevel down',420,cy+30,'#c9d4e0',12,'center')}
  if(done){var fl=st.upside;iolShape(x,cx,cy,52,fl,0,{three:st.three,col:st.crushed?'#ffb3a7':HAP});
   if(st.crushed){x.strokeStyle='#ff6b5a';x.lineWidth=3;x.beginPath();x.arc(cx+92,cy+12,10,0,7);x.stroke()}
   if(st.cracked){x.strokeStyle='#ff6b5a';x.lineWidth=2;x.beginPath();x.moveTo(380,cy-10);x.lineTo(392,cy-2);x.lineTo(386,cy+6);x.lineTo(398,cy+12);x.stroke();lab(x,'cracked tip',395,cy-18,'#ff8a80',12,'center')}
   if(st.dm){x.strokeStyle='#ffd27e';x.lineWidth=3;x.beginPath();x.arc(cx,cy,140,-0.25,0.25);x.stroke();lab(x,'Descemet stripped at the wound',330,60,'#ffd27e',12,'center')}
   if(st.scratch){x.strokeStyle='#ffd27e';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-20,cy-10);x.lineTo(cx+18,cy+6);x.moveTo(cx-12,cy+12);x.lineTo(cx+20,cy-14);x.stroke()}}}
 function iolDraw(cv,st){var x=cv.x,v=st.view;
  if(v==='boxes')boxesView(x,st);else if(v==='cart')cartView(x,st);else if(v==='zoom')zoomView(x,st);else if(v==='side')sideView(x,st);
  else if(v==='plunger')plungerView(x,st);else if(v==='pre')preView(x,st);else eyeView(x,st)}
 /* common step makers */
 function stBoxes(right,wrongs){return function(st){var b=[right].concat(wrongs);st.right=0;var r=Math.floor(Math.random()*3);var t=b[0];b[0]=b[r];b[r]=t;st.boxes=b;st.right=r}}
 function pickBox(note){return {s:'Check the lens',v:'boxes',kind:'pick',t:'Which box do you open?',
   zones:[0,1,2].map(function(k){return {x:18+k*152,y:70,w:140,h:170,p:function(st){return k===st.right?2:0},after:function(st){if(k!==st.right)st.wrongLens=true},e:function(st){return k===st.right?'Model, power and expiry match the plan, and the seal is intact. Read it aloud with the circulating nurse.':'Look again: '+note}}})}}
 function stOVD(){return {s:'Lubricate the cartridge',v:'cart',kind:'choice',t:'The cartridge is open on the tray. What goes in first?',pre:function(st){st.closed=false;st.lens=false},
   o:[{t:'Viscoelastic (OVD) into the tube and loading bay, as the cartridge instructions say',p:2,e:'OVD lubricates the tube so the folded lens glides through without scratching, sticking or cracking the tip.',set:{fluid:'ovd'}},
      {t:'Balanced salt solution only',p:0,e:'Most cartridges need OVD; BSS alone lets the lens drag and the tip can crack or the optic mark. Only use BSS where the insert asks for it.',set:{fluid:'bss',dry:true}},
      {t:'Nothing: a dry cartridge holds the lens still',p:0,e:'A dry cartridge is the commonest cause of a jammed lens, a cracked tip and optic damage.',set:{fluid:null,dry:true}},
      {t:'OVD only on top of the lens after it is loaded',p:0,e:'The tube must be lubricated before the lens is folded into it; OVD on top does not reach the tube.',set:{fluid:null,dry:true}}]}}
 function stAmount(){return {s:'OVD amount',v:'cart',kind:'slider',t:'Fill the cartridge: how much OVD?',lab:'OVD fill',min:0,max:100,step:5,val:20,go:'Fill to this level',
   fmt:function(v){return v+'% of tube and bay'},live:function(st,v){st.ovdAmt=v/100;if(!st.fluid)st.fluid='ovd'},
   pre:function(st){if(!st.fluid)st.fluid='ovd'},
   grade:function(v){if(v<40)return {p:0,e:'Too little: the front of the tube stays dry and the lens drags. Fill the tube to the tip and the floor of the bay.',set:{dry:true}};
    if(v<60)return {p:1,e:'Borderline: make sure the tube is filled right to the tip.'};if(v>95)return {p:1,e:'Too much: OVD spills onto the wings, the lens floats and slips while you close. Fill the tube and the floor of the bay, no more.'};
    return {p:2,e:'Tube filled to the tip and a bed of OVD in the bay.'}}}}
 function stGrasp(){return {s:'Grasp the lens',v:'zoom',kind:'pick',t:'Lift the lens out of its case with smooth (non-toothed) forceps. Where do you hold it?',pre:function(st){st.flip=false;st.zoomLab='The lens in its case, seen from above'},
   zones:[{x:213,y:138,w:54,h:54,p:0,e:'Not on the centre of the optic: forceps marks there are in the visual axis and cause glare.',set:{scratch:true}},
    {x:180,y:118,w:34,h:96,p:2,e:'Optic edge, gently: the safest place to hold a lens.'},{x:266,y:118,w:34,h:96,p:2,e:'Optic edge, gently: the safest place to hold a lens.'},
    {x:205,y:104,w:70,h:30,p:2,e:'Optic edge: good.'},{x:205,y:196,w:70,h:30,p:2,e:'Optic edge: good.'},
    {x:120,y:40,w:130,h:66,p:0,e:'Never by a haptic: haptics bend, kink or snap, especially the trailing one.',set:{crushed:true}},{x:120,y:104,w:58,h:66,p:0,e:'That is a haptic: hold the optic edge instead.',set:{crushed:true}},
    {x:236,y:222,w:130,h:66,p:0,e:'Never by a haptic: haptics bend, kink or snap, especially the trailing one.',set:{crushed:true}},{x:300,y:160,w:60,h:64,p:0,e:'That is a haptic: hold the optic edge instead.',set:{crushed:true}}]}}
 function stFlip(){return {s:'Anterior side up',v:'zoom',kind:'flip',t:'Before it goes into the cartridge, is it the right way up (anterior side up)? Turn it over if needed.',flipLab:'Turn the lens over',okLab:'Anterior side up: place it',
   pre:function(st){st.flip=Math.random()<0.5;st.flip0=st.flip;st.mark=null;st.zoomLab='Lens held over the cartridge, seen from above'},
   grade:function(st){if(!st.flip)return {p:2,e:'Right way up: seen from above, the haptics form a Z (reverse S). Loaded this way, it unfolds anterior side up in the eye.'+(st.flip0?' Good catch: it started upside down.':'')};
    return {p:0,e:'Upside down: the haptics form an S. Loaded like this, it unfolds upside down, and the angulated haptics push the optic forward (myopic shift).',set:{upside:true}}}}}
 function stTime(){return {s:'Timing',v:'cart',kind:'slider',t:'The lens is loaded. How long before you inject?',lab:'Wait',min:0,max:10,step:1,val:5,go:'Inject after this wait',fmt:function(v){return v===0?'straight away':v+' min'},
   grade:function(v){if(v<=2)return {p:2,e:'Load at the last moment and inject promptly: a lens left folded can take a set (crease), stick, or stay folded in the eye.'};
    if(v<=5)return {p:1,e:'Within some manufacturers’ limits (one says within 5 minutes), but load at the last moment, when the eye is ready.'};return {p:0,e:'Too long folded: the lens may not unfold properly, and OVD in the cartridge dries. Reload if in doubt.',set:{stiff:true}}}}}
 function stBevel(){return {s:'Bevel and wound',v:'inject',kind:'choice',t:'The chamber and bag are full of cohesive OVD. How do you enter the wound?',pre:function(st){st.res=''},
   o:[{t:'Bevel down, tip just through the inner lip of the wound, in the plane of the tunnel',p:2,e:'Bevel down directs the leading haptic into the bag and keeps the tip off Descemet membrane.',set:{bevel:'down'}},
      {t:'Wound-assisted: tip held at the mouth of the wound, pushing the lens through the tunnel',p:1,e:'Used with small incisions and some lenses, but it stretches the wound; it needs a well-built tunnel and practice.',set:{bevel:'down'}},
      {t:'Bevel up, tilted towards the cornea',p:0,e:'The tip can slip under and strip Descemet membrane, and the lens unfolds towards the endothelium.',set:{bevel:'up',dm:true}},
      {t:'Push the tip deep across the chamber to the far angle',p:0,e:'Deep entry risks the iris, the capsule and the angle; the tip only needs to be through the wound.',set:{bevel:'down'}}]}}
 function stInject(){return {s:'Inject',v:'inject',kind:'slider',t:'Advance the plunger. How fast?',lab:'Speed',min:1,max:10,step:1,val:8,go:'Inject',
   fmt:function(v){return v<=1?'very slow, stop-start':v<=4?'slow and steady':v<=6?'brisk':'fast'},
   grade:function(v,st){if(v>=7)return {p:0,e:'Too fast: the lens can shoot across the chamber, tear the capsule or crack the tip, especially in a dry cartridge.',set:{shoot:true}};
    if(v>=5)return {p:1,e:'A little brisk: slow down as the optic leaves the tip so it unfolds gently in the bag.'};
    if(v<=1)return {p:1,e:'Very slow, stop-start pushing can let the lens catch; aim for slow and steady.'};
    return {p:2,e:'Slow and steady, slowing further as the optic leaves the tip, with the leading haptic directed into the bag.'}},
   post:function(st){st.res='done';if(st.shoot&&st.dry)st.cracked=true;if(st.wrongCart&&!st.dry&&st.shoot)st.cracked=true;if(st.wrongCart&&(st.dry||st.highPower))st.cracked=true}}}
 function stClose(){return {s:'Close the wings',v:'cart',kind:'choice',t:'The lens sits in the bay. How do you close the wings?',
   o:[{t:'Slowly and evenly, keeping the lens centred in the bay and the haptics inside',p:2,e:'Slow, even closure folds the optic symmetrically and keeps the haptics clear of the seam.',set:{closed:true}},
      {t:'Snap them shut quickly so the lens cannot slip',p:0,e:'Snapping catches haptics or the optic edge in the seam.',set:{closed:true,caught:true}},
      {t:'Close one wing hard, then the other',p:0,e:'Uneven closure rolls the lens to one side and can trap the optic edge.',set:{closed:true,caught:true}}]}}
 function stSide(){return {s:'Side check',v:'side',kind:'choice',t:'Look at the closed cartridge from the side. What now?',pre:function(st){if(st.trap==='caught')st.caught=true;st.view2=''},
   o:[{t:'Nothing caught: seat it in the handpiece',p:function(st){return st.caught?0:2},e:function(st){return st.caught?'Look again: a haptic loop is sticking out of the seam. Injecting now crushes or snaps it.':'Clean closure: nothing outside the seam.'},
       after:function(st){if(st.caught)st.crushed=true}},
      {t:'Something is caught: re-open slowly, re-seat it and close again',p:function(st){return st.caught?2:1},e:function(st){return st.caught?'Right: the haptic was trapped in the seam. Re-open, tuck it in and close slowly.':'Nothing was caught. Re-opening when unsure is safer than injecting, but every extra handling risks damage.'},
       after:function(st){if(st.caught){st.caught=false;st.view2='fixed'}}},
      {t:'Push the plunger hard: it will free anything caught',p:0,e:'Force crushes a caught haptic and can crack the cartridge.',after:function(st){if(st.caught)st.crushed=true}}]}}
 function stPlunger(){return {s:'Plunger check',v:'plunger',kind:'choice',t:'The cartridge is in the handpiece and you advance the plunger until it meets the lens. Look at the cut-away.',
   pre:function(st){st.override=st.trap==='override'||!!st.dry},
   o:[{t:'Plunger squarely behind the optic: advance until the lens is just inside the tip, then stop',p:function(st){return st.override?0:2},e:function(st){return st.override?'Look again: the plunger tip has ridden up over the optic. Pushing on tears or scars the optic.':'Plunger behind the optic edge; the lens waits just inside the tip.'},after:function(st){if(st.override)st.scratch=true}},
      {t:'Plunger riding over the optic: back it off, re-advance, or reload with fresh OVD',p:function(st){return st.override?2:0},e:function(st){return st.override?'Right: an overriding plunger damages the optic. Withdraw and re-advance; if it rides over again, reload a fresh lens with more OVD.':'The plunger was in the right place; there was nothing to correct.'},after:function(st){st.override=false}},
      {t:'Advance it to the very tip now, so the lens is ready',p:0,set:{early:true},e:'Pushing the lens to the end of the tip outside the eye can expel it or let it start unfolding in the air.'}]}}
 function stPlace(three){return {s:'Place in the bay',v:'cart',kind:'choice',t:three?'Three-piece lens: how does it sit in the cartridge?':'Single-piece lens: how does it sit in the cartridge?',pre:function(st){st.lens=true;st.closed=false},
   o:three?[{t:'Optic centred in the bay, leading haptic into the tube, trailing haptic outside behind the optic (or on the peg), as the cartridge diagram shows',p:2,e:'Three-piece haptics are thin and springy; the trailing haptic usually stays out and is placed in the bag with forceps or a dialler after injection.',set:{trail:'out'}},
     {t:'Both haptics folded over the optic like a single-piece lens',p:0,e:'Thin PMMA or PVDF haptics kink when folded over the optic and the plunger can catch them.',set:{crushed:true}},
     {t:'Trailing haptic pointing towards the tip',p:0,e:'Backwards: the trailing haptic would enter first and the lens would come out the wrong way round.',set:{upsideRisk:true}}]
    :[{t:'Optic centred in the bay, leading haptic towards the tip, trailing haptic folded over the optic as the diagram shows',p:2,e:'Single-piece haptics fold over the optic so the plunger pushes on the optic edge, not the haptic.',set:{trail:'fold'}},
     {t:'Trailing haptic left lying free behind the optic',p:0,e:'A loose trailing haptic of a single-piece lens is caught by the plunger and crushed or torn.',set:{trail:'out',crushed:true}},
     {t:'Leading haptic pointing back towards the plunger',p:0,e:'The lens would be delivered back to front; follow the diagram on the cartridge.',set:{trail:'fold'}}]}}
 M.iol=function(root){css();
  var common=function(three,wrongCart){return function(st){return [
   pickBox(three?'one box is a single-piece lens, and the third has the wrong power.':'one box is the wrong power and the other is expired.'),
   {s:'Choose the cartridge',v:'cart',kind:'choice',t:'Which cartridge and injector do you use?',pre:function(st){st.closed=false;st.lens=false},
    o:[{t:wrongCart?'The larger cartridge that the lens insert lists for this power':'The cartridge and injector the lens insert lists for this model and power',p:2,e:wrongCart?'High-power lenses are thicker: a smaller tip cracks or the lens jams. The insert is the authority, not habit.':'Lens, cartridge and injector are a qualified system: the insert lists which cartridge suits which lens and power range.'},
     {t:'The smallest-tip cartridge on the shelf, for the smallest wound',p:0,e:'A tip too small for the lens cracks or splits, or the lens is damaged on the way through.',set:{wrongCart:true}},
     {t:'Any cartridge that clicks into the handpiece',p:0,e:'Fitting the handpiece does not make it right for the lens.',set:{wrongCart:true}}]},
   stOVD(),stAmount(),stGrasp(),stFlip(),stPlace(three),stClose(),stSide(),stPlunger(),stTime(),stBevel(),stInject()]}};
  var C=[
   {t:'Single-piece acrylic, manual cartridge',h:'Uneventful phaco, intact capsule. Plan: single-piece hydrophobic acrylic IOL, +21.5 D, in the bag.',init:function(st){st.plan='single-piece acrylic +21.5 D';st.trap=rnd(['none','caught','override']);stBoxes(['Single-piece acrylic','+21.5 D','In date','Seal intact'],[['Single-piece acrylic','+12.5 D','In date','Seal intact'],['Single-piece acrylic','+21.5 D','EXPIRED','Seal intact']])(st)},steps:common(false,false)},
   {t:'Three-piece lens for the sulcus',h:'Posterior capsule tear, anterior vitrectomy done, rhexis intact. Plan: three-piece acrylic IOL +20.5 D for the sulcus with optic capture.',init:function(st){st.three=true;st.plan='three-piece +20.5 D';st.trap=rnd(['none','caught']);stBoxes(['Three-piece acrylic','+20.5 D','In date','Seal intact'],[['Single-piece acrylic','+20.5 D','In date','Seal intact'],['Three-piece acrylic','+25.5 D','In date','Seal intact']])(st)},steps:common(true,false)},
   {t:'High-power lens (+30 D) in a short eye',h:'Short eye, axial length 20.6 mm. Plan: single-piece acrylic +30.0 D in the bag.',init:function(st){st.highPower=true;st.plan='single-piece acrylic +30.0 D';st.trap=rnd(['none','override']);stBoxes(['Single-piece acrylic','+30.0 D','In date','Seal intact'],[['Single-piece acrylic','+13.0 D','In date','Seal intact'],['Single-piece acrylic','+30.0 D','In date','SEAL OPENED']])(st)},steps:common(false,true)},
   {t:'Preloaded injector',h:'Uneventful phaco. Plan: a preloaded single-piece acrylic IOL, +22.0 D. The lens comes already inside the injector.',
    init:function(st){st.plan='preloaded single-piece +22.0 D';st.stopper=true;st.adv=0;st.trap=rnd(['none','window']);stBoxes(['Preloaded injector','+22.0 D','In date','Seal intact'],[['Preloaded injector','+12.0 D','In date','Seal intact'],['Preloaded injector','+22.0 D','EXPIRED','Seal intact']])(st)},
    steps:function(st){return [pickBox('one box is the wrong power and the other is expired.'),
     {s:'OVD through the port',v:'pre',kind:'choice',t:'The preloaded injector is out of its tray. First step?',
      o:[{t:'Fill OVD through the port until it reaches the tip, as the instructions say',p:2,e:'The port lubricates the lens chamber and nozzle; the instructions say which OVD and how much.',set:{fluid:'ovd'}},
       {t:'Take the lens out and load it into a cartridge you prefer',p:0,e:'A preloaded lens is not meant to be unloaded; doing so loses the advantages (less handling, sterility) and may damage it.'},
       {t:'Skip the OVD: preloaded lenses are already lubricated',p:0,e:'Most preloaded systems need OVD through the port before advancing.',set:{dry:true}}]},
     {s:'Shipping stop',v:'pre',kind:'choice',t:'There is an orange part across the body of the injector. What is it for?',
      o:[{t:'A shipping stop that holds the lens: remove it only when you are ready, as the instructions say',p:2,e:'It stops the plunger moving in transit. Remove it at the step the instructions give, not earlier.',set:{stopper:false}},
       {t:'A grip: leave it on and push harder',p:0,e:'Pushing against the stop damages the lens or the plunger.'},
       {t:'A spare part: throw away the injector',p:0,e:'It is a normal part of the device.',set:{stopper:false}}]},
     {s:'Advance to fold',v:'pre',kind:'slider',t:'Advance the plunger to fold the lens and move it forward. Where do you stop?',lab:'Plunger travel',min:0,max:120,step:5,val:0,go:'Stop here',
      fmt:function(v){return v<35?'not yet folded':v<=75?'folded, waiting near the nozzle':v<=100?'at the end of the nozzle':'past the tip'},live:function(st,v){st.adv=v},
      grade:function(v){if(v<35)return {p:0,e:'Not advanced enough: the lens is not folded and the haptic is not tucked. Advance to the point the instructions mark.'};if(v<=75)return {p:2,e:'Folded and waiting near the nozzle, ready for the eye.'};
       if(v<=100)return {p:1,e:'A little far: the lens should not reach the very end of the nozzle outside the eye.'};return {p:0,e:'Too far: the lens has come out of the tip in the air. It is no longer sterile-safe to use; open a new lens.',set:{lost:true}}}},
     {s:'Check the window',v:'pre',kind:'choice',t:function(st){return st.trap==='window'?'Through the window, the lens looks tilted and one haptic is not tucked behind the optic.':'Through the window, the folded lens sits straight with the haptic tucked.'},
      o:[{t:'It looks right: go to the eye',p:function(st){return st.trap==='window'?0:2},e:function(st){return st.trap==='window'?'A tilted lens with an untucked haptic in a preloaded device can jam or crush the haptic. Do not use it: open a new device and report the fault.':'Straight and tucked: ready to inject.'},after:function(st){if(st.trap==='window')st.crushed=true}},
       {t:'Something is wrong: do not inject; open a new device and keep this one for the company',p:function(st){return st.trap==='window'?2:0},e:function(st){return st.trap==='window'?'Right: a preloaded device that looks wrong is not fixed at the table. Keep it and report it.':'Nothing was wrong; a good lens has been wasted.'}}]},
     stTime(),stBevel(),stInject()]}}];
  var Q=[
   {q:'While injecting, you feel firm resistance and the plunger will not move.',o:['Stop; take the injector out; check for a dry or wrong cartridge or a jammed lens; reload a new lens if needed','Push harder in one firm movement','Rotate the injector while pushing','Enlarge the wound and keep pushing'],a:0,e:'Forcing a jammed lens cracks the cartridge, tears the optic or makes the lens shoot into the eye. Most jams come from too little OVD, the wrong cartridge or a caught haptic.'},
   {q:'The lens unfolds in the bag and the haptics form an S.',o:['It is upside down: rotate or flip it carefully in the OVD-filled bag, or explant and reload','Leave it: the power is the same','Push it into the sulcus','Add a second lens'],a:0,e:'Upside down, angulated haptics push the optic forward, causing a myopic shift and sometimes iris chafe. Fill the bag and chamber with OVD before any manoeuvre.'},
   {q:'The cartridge tip splits as the optic comes out.',o:['Stop, withdraw, check the lens and the wound for fragments; reload with the right cartridge and enough OVD','Carry on: the lens is already in','Inject faster to finish','Cut the tip off and reuse it'],a:0,e:'Look for plastic fragments in the chamber. Cracks come from too small a cartridge for the power, too little OVD, a cold lens or fast injection.'},
   {q:'After injection, the trailing haptic of a single-piece lens is bent and kinked.',o:['If it will not sit in the bag or the lens decentres, exchange it; prevent it by folding the trailing haptic over the optic and checking from the side before injecting','It always straightens by itself','Cut the haptic off','Suture the haptic to the iris'],a:0,e:'Crushed trailing haptics come from the plunger or the wings catching them. The side check before injecting prevents most.'},
   {q:'The leading haptic goes above the anterior capsule instead of into the bag.',o:['Stop advancing, refill the bag with OVD, and direct the haptic under the rhexis edge (or dial it in after the optic is in)','Keep injecting fast','Leave it in the sulcus without thinking about the lens type','Remove the lens immediately'],a:0,e:'Bevel down and tip just inside the wound direct the leading haptic down into the bag. A single-piece acrylic must not stay in the sulcus.'},
   {q:'Shortly after injection, a clear membrane is seen hanging at the inner lip of the wound.',o:['Descemet membrane detachment from the cartridge tip: recognise early, avoid further entry trauma, and tamponade with air if it does not settle','OVD strand: ignore it','Iris prolapse','Normal fibrin'],a:0,e:'A tip entered bevel up or under Descemet strips it. Keep the bevel in the plane of the tunnel.'},
   {q:'A three-piece lens comes out with its optic marked by the plunger.',o:['The plunger rode over the optic: check plunger position after advancing; withdraw and re-advance if it overrides','Normal with three-piece lenses','Caused by too much OVD','Caused by the microscope light'],a:0,e:'Look at the cut-away (or through a clear cartridge) after the first advance. An overriding plunger damages the optic.'},
   {q:'The preloaded injector has been advanced too far and the lens pops out onto the drape.',o:['Do not use it; open a new lens and report it','Rinse it in BSS and reload','Put it back with forceps','Inject it anyway'],a:0,e:'A lens that has touched the drape is not used. Advance preloaded systems only to the point the instructions mark.'}];
  var w=el('div',{'class':'ss'});root.appendChild(w);
  tabs(w,[['Load and deliver',function(p){bench(p,{cases:C,draw:iolDraw,outcome:function(st){var o=[];
     if(st.wrongLens)o.push(['no','The wrong lens box was opened: wrong power, out of date or not sealed. Check model, power, expiry and seal aloud before opening.']);
     if(st.lost)o.push(['no','The lens was lost before it reached the eye: a new lens had to be opened.']);
     if(st.cracked)o.push(['no','The cartridge tip cracked: wrong cartridge or too little OVD, with too much force.']);
     if(st.crushed)o.push(['no','A haptic was crushed or kinked: check how the trailing haptic sits and look from the side before injecting.']);
     if(st.upside)o.push(['no','The lens unfolded upside down (S shape): it must be flipped or exchanged.']);
     if(st.scratch)o.push(['warn','The optic was marked by forceps or the plunger.']);
     if(st.dm)o.push(['warn','Descemet membrane was stripped at the wound by a bevel-up tip.']);
     if(st.shoot)o.push(['warn','The lens came out too fast: risk to the capsule and endothelium.']);
     if(st.stiff)o.push(['warn','The lens sat folded too long and opened slowly.']);
     if(st.early)o.push(['warn','The lens was pushed to the end of the tip outside the eye and began to open.']);
     if(!o.length)o.push(['ok','The lens is in the bag, the right way up, undamaged, with a clean wound.']);return o}})}],
   ['Fix the problem',function(p){quiz(p,Q,'IOL loading problems')}]])};

 /* ---------- ICL (posterior chamber phakic lens) loading and delivery ---------- */
 /* plate lens seen from above, long axis horizontal, leading end on the right (towards the cartridge tip).
    Right way up (convex/vault up): marks on the leading RIGHT footplate (lower right on screen) and trailing LEFT footplate (upper left). */
 function iclShape(x,cx,cy,s,flip,o){o=o||{};var L=130*s,Wd=36*s,R=30*s;x.save();x.translate(cx,cy);if(o.rot)x.rotate(o.rot*Math.PI/180);
  x.fillStyle='rgba(235,215,170,.35)';x.strokeStyle='#e8d6a8';x.lineWidth=2;
  x.beginPath();x.moveTo(-L,-Wd+8*s);x.quadraticCurveTo(-L,-Wd,-L+12*s,-Wd);x.lineTo(-R-10*s,-Wd+4*s);x.quadraticCurveTo(0,-R-8*s,R+10*s,-Wd+4*s);x.lineTo(L-12*s,-Wd);x.quadraticCurveTo(L,-Wd,L,-Wd+8*s);
  x.lineTo(L,Wd-8*s);x.quadraticCurveTo(L,Wd,L-12*s,Wd);x.lineTo(R+10*s,Wd-4*s);x.quadraticCurveTo(0,R+8*s,-R-10*s,Wd-4*s);x.lineTo(-L+12*s,Wd);x.quadraticCurveTo(-L,Wd,-L,Wd-8*s);x.closePath();x.fill();x.stroke();
  x.strokeStyle='#e8d6a8';x.lineWidth=1.5;x.beginPath();x.moveTo(L-22*s,-Wd+2);x.lineTo(L-22*s,-6*s);x.moveTo(L-22*s,6*s);x.lineTo(L-22*s,Wd-2);x.moveTo(-L+22*s,-Wd+2);x.lineTo(-L+22*s,-6*s);x.moveTo(-L+22*s,6*s);x.lineTo(-L+22*s,Wd-2);x.stroke();
  x.fillStyle='rgba(200,235,255,.25)';x.strokeStyle='#d9ecff';x.lineWidth=2;x.beginPath();x.arc(0,0,R,0,7);x.fill();x.stroke();
  x.fillStyle='#0c0f14';x.beginPath();x.arc(0,0,2.2*s+0.8,0,7);x.fill();
  x.fillStyle='#ffcf5a';var my=flip?-1:1;x.beginPath();x.arc(L-11*s,my*(Wd-10*s),3.2*s+1,0,7);x.fill();x.beginPath();x.arc(-L+11*s,-my*(Wd-10*s),3.2*s+1,0,7);x.fill();
  x.fillStyle='#ffcf5a';x.fillRect(R+16*s,-2,6*s,4);x.fillRect(-R-22*s,-2,6*s,4);
  x.restore()}
 function iclDraw(cv,st){var x=cv.x,v=st.view;
  if(v==='boxes'){boxesView(x,st);return}
  if(v==='prep'){lab(x,'Preparation tray',14,22);x.fillStyle='rgba(120,180,255,.25)';rr(x,40,190,170,90,10);x.fill();x.strokeStyle='#9fb3c8';x.lineWidth=2;rr(x,40,190,170,90,10);x.stroke();lab(x,'BSS cup',125,300,'#9fb3c8',12,'center');
   x.save();x.translate(70,120);x.rotate(0.55);x.fillStyle='#cfd8e3';x.fillRect(0,-9,150,18);x.fillStyle=st.soaked?'#7fb3e8':'#f3efe6';x.fillRect(150,-7,22,14);x.restore();
   lab(x,st.soaked?'foam tip soaking, submerged':'foam tip (dry)',150,110,'#c9d4e0',12,'center');
   x.fillStyle='#aebccc';rr(x,250,130,130,60,8);x.fill();x.beginPath();x.moveTo(380,152);x.lineTo(450,157);x.lineTo(455,161);x.lineTo(450,165);x.lineTo(380,170);x.closePath();x.fill();lab(x,'cartridge in its tray',350,215,'#c9d4e0',12,'center');
   if(st.cfill){x.fillStyle=st.cfill==='dry'?'rgba(0,0,0,0)':'rgba(170,215,255,.35)';x.fillRect(255,138,120,44);x.fillRect(380,155,70,8);if(st.cfill==='bss+ovd'){x.fillStyle='rgba(120,220,255,.5)';x.fillRect(300,148,80,24);lab(x,'OVD trail',320,128,'#9fe3ff',11,'center')}}
   return}
  if(v==='lens'){lab(x,'The lens held over the cartridge, seen from above. The cartridge tip is to the right.',14,22);iclShape(x,240,165,1.25,st.flip);
   lab(x,'leading end →',420,120,'#9fb3c8',12,'center');lab(x,'trailing end',60,120,'#9fb3c8',12,'center');lab(x,'yellow dots: orientation marks',240,290,'#ffcf5a',12,'center');return}
  if(v==='chamber'||v==='pull'||v==='check'||v==='plunger'){lab(x,{chamber:'Loading bay of the cartridge, top view',pull:'Pulling the lens into the barrel',check:'Loaded lens in the barrel, under the microscope',plunger:'Cut-away: foam-tipped plunger meets the lens'}[v],14,22);
   x.fillStyle='#aebccc';rr(x,40,120,250,90,10);x.fill();x.beginPath();x.moveTo(290,148);x.lineTo(430,156);x.lineTo(455,160);x.lineTo(430,172);x.lineTo(290,182);x.closePath();x.fill();
   x.strokeStyle='#6f7e90';x.lineWidth=3;x.beginPath();x.moveTo(50,132);x.lineTo(285,132);x.moveTo(50,198);x.lineTo(285,198);x.stroke();if(v==='chamber')lab(x,'side rails',165,226,'#9fb3c8',12,'center');
   x.fillStyle='rgba(170,215,255,.3)';x.fillRect(44,126,242,78);
   if(v==='chamber'){x.save();x.beginPath();rr(x,40,110,250,110,10);x.clip();iclShape(x,165,165+(st.railBad?-10:0),0.82,st.flip,{rot:st.railBad?-3:0});x.restore();
    if(st.railBad){x.strokeStyle='#e8d6a8';x.lineWidth=2;x.beginPath();x.moveTo(70,127);x.lineTo(260,124);x.stroke()}return}
   if(v==='pull'){x.save();x.beginPath();x.rect(40,110,420,110);x.clip();iclShape(x,200,165,0.7,st.flip);x.restore();x.strokeStyle='#d8dde4';x.lineWidth=3;x.beginPath();x.moveTo(470,158);x.lineTo(285,163);x.moveTo(470,172);x.lineTo(285,167);x.stroke();lab(x,'loading forceps through the barrel',380,250,'#c9d4e0',12,'center');return}
   /* check / plunger: rolled lens in the barrel */
   x.fillStyle='rgba(235,215,170,.45)';rr(x,300,152,110,16,7);x.fill();
   if(v==='check'){var tw=st.twist;x.fillStyle='#ffcf5a';x.fillRect(330,tw?166:156,6,3);x.fillRect(380,tw?150:156,6,3);x.strokeStyle='rgba(255,207,90,.5)';x.setLineDash([3,4]);x.beginPath();x.moveTo(310,157.5);x.lineTo(420,157.5);x.stroke();x.setLineDash([]);
    lab(x,'Centre marks (yellow) should lie on the dashed line, at 12 o’clock',240,250,'#ffcf5a',12,'center');
    if(st.bubble){x.strokeStyle='#fff';x.lineWidth=1.5;[[425,160,4],[438,161,3],[316,160,3]].forEach(function(b){x.beginPath();x.arc(b[0],b[1],b[2],0,7);x.stroke()})}return}
   x.fillStyle='#8f9aa8';var tip=st.override?330:290;x.fillRect(10,156,tip-22,10);x.fillStyle=st.soaked?'#7fb3e8':'#f3efe6';rr(x,tip-24,st.override?147:152,24,st.override?12:18,4);x.fill();lab(x,'foam tip',tip-12,232,'#c9d4e0',12,'center');return}
  /* eye views */
  var cx=230,cy=170;x.fillStyle='#e9e1d6';x.beginPath();x.arc(cx,cy,150,0,7);x.fill();x.fillStyle='#6a4a32';x.beginPath();x.arc(cx,cy,118,0,7);x.fill();x.fillStyle='#141414';x.beginPath();x.arc(cx,cy,82,0,7);x.fill();
  lab(x,'Surgeon’s view; dilated pupil; temporal wound on the right',14,22);
  if(st.res!=='done'){x.fillStyle='#cfd8e3';x.fillRect(372,cy-7,110,14)}
  if(st.unfold||st.res==='done'){x.save();x.globalAlpha=st.res==='done'?1:0.9;iclShape(x,cx,cy,0.92,!!(st.res==='done'?st.upside:st.flipping));x.restore();if(st.unfold&&st.res!=='done')lab(x,'the lens unfolding in the chamber',cx,316,'#c9d4e0',12,'center')}
  if(st.res==='done'){if(st.scratch){x.strokeStyle='#ff8a80';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-14,cy-10);x.lineTo(cx+14,cy+8);x.stroke()}
   if(st.upside)lab(x,'Marks on leading left and trailing right: upside down',cx,316,'#ff8a80',13,'center')}}
 M.icl=function(root){css();
  function steps(toric){return function(st){var a=[
   pickBox('check the power and the size (from the sizing calculation) on every box.'),
   {s:'Foam tip',v:'prep',kind:'choice',t:'How do you prepare the injector’s foam tip?',
    o:[{t:'Fit it and soak it in BSS with the tip submerged, so it is fully hydrated',p:2,e:'A dry foam tip grips poorly and can ride over the lens or trap it between plunger and cartridge.',set:{soaked:true}},
     {t:'Use it dry: it grips the lens better',p:0,e:'Under-hydration is a recognised cause of the lens being trapped or overridden.',set:{soaked:false,dryTip:true}},
     {t:'Dip it in OVD',p:1,e:'Follow the instructions: the foam tip is soaked in BSS.',set:{soaked:true}}]},
   {s:'Fill the cartridge',v:'prep',kind:'choice',t:'How is the cartridge filled before the lens goes in?',
    o:[{t:'BSS first, then a little methylcellulose-type OVD (about 0.3 ml) with a trail out of the back of the loading area, as the instructions say',p:2,e:'This is the manufacturer’s method for its cartridge: fluid in the barrel and a lubricating OVD trail for the lens to slide on.',set:{cfill:'bss+ovd'}},
     {t:'BSS only',p:1,e:'Some surgeons load in BSS, but the instructions add a methylcellulose-type OVD to lubricate. Follow the instructions for your system.',set:{cfill:'bss'}},
     {t:'Nothing: the lens is already wet from the vial',p:0,e:'A dry cartridge lets the lens stick, twist or tear.',set:{cfill:'dry',dryCart:true}}]},
   {s:'Lens out of the vial',v:'lens',kind:'choice',t:'How do you take the lens out and handle it?',pre:function(st){st.flip=false},
    o:[{t:'Gently with smooth forceps, by the edge of a footplate, away from the optic; keep it wet and look at it under the microscope',p:2,e:'Collamer is soft and thin. Smooth instruments only, never on the optic, and never let it dry.'},
     {t:'Tip it out of the vial onto the drape',p:0,e:'The lens can stick to the drape, pick up fibres or dry out.',set:{scratch:true}},
     {t:'Hold it across the optic with toothed forceps for a firm grip',p:0,e:'Forceps marks on the optic are permanent; toothed forceps tear Collamer.',set:{scratch:true}}]},
   {s:'Right way up',v:'lens',kind:'flip',t:'Is the lens the right way up (convex, vault side up)? Turn it over if needed.',flipLab:'Turn the lens over',okLab:'Right way up: load it',
    pre:function(st){st.flip=Math.random()<0.5;st.flip0=st.flip},
    grade:function(st){if(!st.flip)return {p:2,e:'Marks on the leading right and trailing left footplates: convex side up.'+(st.flip0?' Good: it started upside down.':'')};
     return {p:0,e:'Upside down: the marks are on the leading left and trailing right. Loaded like this, it unfolds upside down in the eye.',set:{upside:true}}}},
   {s:'Seat in the bay',v:'chamber',kind:'choice',t:'How does the lens sit in the loading bay?',pre:function(st){st.railBad=false},
    o:[{t:'Each long edge tucked into the groove under a side rail, lens convex, centred: start one edge under one rail, then roll the wrist to seat the other',p:2,e:'Both edges under the rails keep the lens rolling evenly and stop it twisting as it enters the barrel.'},
     {t:'One edge under a rail and the other resting on top: it will settle as you pull',p:0,e:'An edge on top of a rail makes the lens roll unevenly and twist in the barrel.',set:{railBad:true,twistRisk:true}},
     {t:'Lens pressed flat into the bay, concave side up, so it folds more easily',p:0,e:'The lens must be convex in the cartridge; concave up means it was turned over.',set:{upside:true}}]},
   {s:'Pull it in',v:'pull',kind:'choice',t:'How do you bring the lens into the barrel?',
    o:[{t:'Closed loading forceps in from the front of the barrel; grasp the leading footplate at its mark; pull slowly while moving the cartridge the other way, watching the marks',p:2,e:'Move the cartridge more than the lens: the lens is drawn in evenly with little pull on it. Stop when the leading edge is near the end of the cartridge.'},
     {t:'Push it in from behind with a sponge, sliding it back and forth to check it moves freely',p:1,e:'A published alternative used by some surgeons. Learn one method well from your trainer and the training course.'},
     {t:'Grasp the optic and pull quickly',p:0,e:'Never on the optic; fast pulling twists or tears the lens.',set:{scratch:true,twistRisk:true}}]},
   {s:'Check the marks',v:'check',kind:'choice',t:'Look down the barrel under the microscope.',pre:function(st){st.twist=!!st.twistRisk||st.trap==='twist';st.bubble=st.trap==='bubble'},
    o:[{t:'Centre marks at 12 o’clock in a straight line down the shaft: go on',p:function(st){return st.twist?0:2},e:function(st){return st.twist?'Look again: the marks are not in line, so the lens is twisted. A twisted lens can come out sideways or upside down.':'Straight and centred.'},after:function(st){if(st.twist)st.flipRisk=true}},
     {t:'Marks out of line: the lens is twisted; put it back in the bay and load again',p:function(st){return st.twist?2:0},e:function(st){return st.twist?'Right: a twisted load is the commonest set-up for a flip. Reload.':'The marks were in line; reloading added handling for no reason.'},after:function(st){st.twist=false;st.twistRisk=false}}]},
   {s:'Air bubbles',v:'check',kind:'choice',t:function(st){return st.bubble?'There are small air bubbles at the tip and in the barrel.':'Any air in the barrel?'},
    o:[{t:'Backfill BSS into the cartridge tip with a cannula to push the air out',p:function(st){return st.bubble?2:1},e:function(st){return st.bubble?'Right: air in the chamber blurs your view and can push the lens about.':'There was no air; harmless but not needed.'},after:function(st){st.bubble=false}},
     {t:'No air: go on',p:function(st){return st.bubble?0:2},e:function(st){return st.bubble?'Air goes into the eye with the lens and spoils the view of the footplates.':'No air: go on.'}}]},
   {s:'Foam tip to the lens',v:'plunger',kind:'choice',t:'The cartridge is snapped into the injector. Advance the plunger. What do you see and do?',pre:function(st){st.override=!!st.dryTip||st.trap==='override'},
    o:[{t:'Advance until the foam tip meets the lens, back off slightly, advance again; the lens waits about 2 mm from the end',p:function(st){return st.override?0:2},e:function(st){return st.override?'Look again: the foam tip has ridden over the lens. Pushing on would crush it.':'Backing off and re-advancing prevents the plunger riding over the lens.'},after:function(st){if(st.override)st.scratch=true}},
     {t:'The foam tip is riding over the lens: withdraw and re-advance; if it happens again, reload with a fresh, soaked tip',p:function(st){return st.override?2:0},e:function(st){return st.override?'Right: an overriding tip traps and damages the lens.':'The tip was in the right place; nothing to correct.'},after:function(st){st.override=false}},
     {t:'Push the lens to the very end of the tip so it is ready',p:0,e:'A lens pushed to the end outside the eye can start to open or drop out.'}]},
   {s:'Timing',v:'check',kind:'slider',t:'How long can the loaded lens wait before injection?',lab:'Wait',min:0,max:8,step:1,val:4,go:'Inject after this wait',fmt:function(v){return v===0?'straight away':v+' min'},pre:function(st){st.twist=false;st.bubble=false},
    grade:function(v){if(v<=2)return {p:2,e:'Load just before injection, keep the tip down in BSS, and inject within 1–2 minutes.'};if(v<=3)return {p:1,e:'Slightly long: the instructions allow only 1–2 minutes folded.'};return {p:0,e:'Too long folded: the lens may not unfold, and OVD loses its slipperiness in air.',set:{stiff:true}}}}];
   if(toric)a.splice(5,0,{s:'Toric: orientation diagram',v:'lens',kind:'choice',t:'Toric ICL. What else do you check before loading?',pre:function(st){st.flip=false},
    o:[{t:'The patient’s implantation orientation diagram: which way and how many degrees to rotate the lens from horizontal after it is in, and the axis marks on the eye',p:2,e:'The toric lens is loaded like any ICL, but the diagram tells you the final rotation (within the range the manufacturer allows) and must match this eye and this lens serial number.'},
     {t:'Nothing: toric lenses always sit horizontal',p:0,e:'Many toric ICLs are rotated from horizontal according to the diagram.',set:{axisMiss:true}},
     {t:'Load it rotated in the cartridge so it comes out on axis',p:0,e:'It is loaded straight; rotation is done in the eye, gently, with the footplates under the iris.',set:{twistRisk:true}}]});
   a.push({s:'Enter and inject',v:'inject',kind:'choice',t:'Chamber filled with cohesive OVD; pupil dilated. How do you inject?',pre:function(st){st.res='';st.unfold=false},
    o:[{t:'Tip through the wound, inject slowly, rotating the injector to keep the centre marks up so the leading footplates unfold in the chamber',p:2,e:'Slow injection with the marks up lets the lens open the right way in front of the iris.',after:function(st){st.unfold=true}},
     {t:'Inject quickly in one push so the lens goes straight behind the iris',p:0,e:'Fast injection is the usual cause of an upside-down ICL; the lens should open in the chamber first.',set:{flipRisk:true},after:function(st){st.unfold=true}},
     {t:'Turn the injector on its side for a better view',p:0,e:'With the marks sideways, the footplates open sideways and the lens can turn over.',set:{flipRisk:true},after:function(st){st.unfold=true}}]});
   a.push({s:'Watch it open',v:'inject',kind:'choice',pre:function(st){st.unfold=true;st.flipping=!!st.upside||!!st.flipRisk&&Math.random()<0.8},
    t:function(st){return st.flipping?'As the lens opens, the leading mark is on the LEFT footplate and the trailing mark on the right.':'As the lens opens, the leading mark is on the right footplate and the trailing mark on the left.'},
    o:[{t:'It is opening the right way: let it unfold in the chamber, then tuck the footplates under the iris one by one with a non-touch manipulator',p:function(st){return st.flipping?0:2},e:function(st){return st.flipping?'Look at the marks: leading left means it is upside down. Never put an upside-down ICL behind the iris.':'Marks leading right and trailing left: convex up. Tuck the footplates without touching the optic or the natural lens.'},after:function(st){st.res='done';if(st.flipping)st.upside=true}},
     {t:'It is upside down: stop; do not tuck it; turn it carefully in an OVD-filled chamber if you are trained to, or take it out and replace it',p:function(st){return st.flipping?2:0},e:function(st){return st.flipping?'Right: an upside-down lens must be turned or removed before it goes behind the iris; turning risks the endothelium and the natural lens, so many surgeons explant and reload.':'It was opening the right way; there was nothing to correct.'},after:function(st){st.res='done';st.upside=false}},
     {t:'Push the plunger faster to get it in before it turns',p:0,e:'Speed makes flipping more likely and risks the endothelium.',after:function(st){st.res='done';if(st.flipping)st.upside=true}}]});
   return a}}
  var C=[
   {t:'EVO ICL (spherical)',h:'Age 26, stable −9.00 D, ACD 3.2 mm, endothelium healthy. Plan: spherical ICL with a central port, size 12.6 mm (from the sizing calculation). Temporal 3 mm wound.',
    init:function(st){st.plan='ICL −9.00 D, 12.6 mm';st.trap=rnd(['none','twist','bubble','override']);stBoxes(['ICL spherical','−9.00 D','12.6 mm','In date'],[['ICL spherical','−9.00 D','13.2 mm','In date'],['ICL spherical','−6.50 D','12.6 mm','In date']])(st)},steps:steps(false)},
   {t:'Toric ICL',h:'Age 29, −7.50 / −2.50 × 10°, ACD 3.1 mm. Plan: toric ICL, size 12.6 mm, with an implantation orientation diagram for this eye.',
    init:function(st){st.plan='toric ICL, 12.6 mm';st.trap=rnd(['none','twist','bubble']);stBoxes(['ICL toric','12.6 mm','Diagram matches','In date'],[['ICL toric','12.1 mm','Diagram matches','In date'],['ICL toric','12.6 mm','OTHER PATIENT','In date']])(st)},steps:steps(true)}];
  var Q=[
   {q:'The ICL opens in the chamber with marks on the leading left and trailing right footplates.',o:['It is upside down: do not tuck it; turn it in an OVD-filled chamber if trained, or remove and replace it','Tuck it: it will right itself','Rotate it 90°','Leave it in front of the iris'],a:0,e:'An upside-down ICL vaults abnormally and touches the natural lens. Prevent it with careful orientation, straight loading and slow injection.'},
   {q:'Under the microscope, the centre marks in the loaded barrel lie diagonally across the shaft.',o:['The lens is twisted: return it to the bay and reload','Proceed: it straightens in the eye','Rotate the injector 90° while injecting','Add more OVD and inject'],a:0,e:'Marks at 12 o’clock in a straight line show an even load. A twisted lens can come out sideways or flip.'},
   {q:'The foam tip slides over the lens when you first advance the plunger.',o:['Withdraw and re-advance; if it rides over again, reload with a fresh, fully soaked foam tip','Push harder','Inject anyway','Use a dry foam tip next time'],a:0,e:'Soak the foam tip; advance to contact, back off slightly and advance again.'},
   {q:'Six hours after an uneventful ICL, the pressure is 40 mmHg with a deep chamber and a central-port lens.',o:['Retained viscoelastic: release aqueous from the side port and give pressure-lowering treatment; wash out OVD fully next time','Pupil block: urgent iridotomy','Steroid response','Malignant glaucoma'],a:0,e:'Remove all OVD, including behind the lens. Pupil block is rare with a central port.'},
   {q:'The lens was loaded 6 minutes ago while the team set up the microscope.',o:['Unload and check it; reload just before injection, as the instructions allow only 1–2 minutes folded','Inject it now quickly','Warm the injector in your hand','Add OVD to the tip and wait'],a:0,e:'Load at the last moment, when the eye is ready.'},
   {q:'While loading, you notice a small nick at the edge of one footplate.',o:['Do not implant it: open a new lens of the same model, power and size','Implant it: the footplate is outside the optic','Trim the nick','Implant it upside down'],a:0,e:'Damaged lenses are not implanted. Order a backup lens for each case if you can.'},
   {q:'The box shows size 13.2 mm, but the plan from the sizing calculation says 12.6 mm.',o:['Stop and use the planned size; check the plan and the calculation against the eye before going on','Use it: a bigger lens is safer','Use it and plan to rotate it vertically','Use it if the power is right'],a:0,e:'Oversizing gives a high vault, angle crowding and pressure rise; undersizing gives low vault and cataract risk.'}];
  var w=el('div',{'class':'ss'});root.appendChild(w);
  tabs(w,[['Load and deliver',function(p){bench(p,{cases:C,draw:iclDraw,outcome:function(st){var o=[];
     if(st.wrongLens)o.push(['no','The wrong lens box was opened: check power, size and (for toric lenses) the diagram for this patient before opening.']);
     if(st.upside)o.push(['no','The lens ended up upside down: it must be turned or removed before it goes behind the iris.']);
     if(st.scratch)o.push(['no','The lens was damaged by forceps or the plunger.']);
     if(st.axisMiss)o.push(['warn','The toric orientation diagram was not checked: the lens may end up off axis.']);
     if(st.stiff)o.push(['warn','The lens sat folded too long and may open slowly or unevenly.']);
     if(st.dryCart)o.push(['warn','The cartridge was dry: the lens can stick and tear.']);
     if(!o.length)o.push(['ok','The ICL opened the right way up and is ready to tuck behind the iris, undamaged.']);return o}})}],
   ['Fix the problem',function(p){quiz(p,Q,'ICL loading problems')}]])};

 return M;
})();
