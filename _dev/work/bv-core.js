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
