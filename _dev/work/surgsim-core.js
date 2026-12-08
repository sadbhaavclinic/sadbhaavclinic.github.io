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
 /*__MODULES__*/
 M.quiz=function(root,Q,t){css();var w=el('div',{'class':'ss'});root.appendChild(w);quiz(w,Q,t)};
 return M;
})();
