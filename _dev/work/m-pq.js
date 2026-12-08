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
