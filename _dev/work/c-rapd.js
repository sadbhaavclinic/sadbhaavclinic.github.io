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
