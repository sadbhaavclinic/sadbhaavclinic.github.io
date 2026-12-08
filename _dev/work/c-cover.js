 /* ---------- Cover tests and prism measurement ---------- */
 M.cover=function(root){css();
  // dev: total deviation in prism dioptres; type 'T' tropia (manifest) or 'P' phoria; eye: deviating eye for tropia; dir: 'eso','exo','hyperR','hyperL'; alt: alternating fixation
  var CASES=[
   {t:'Child with an inward turn',h:'Age 3; parents notice the right eye turning in.',type:'T',eye:'R',dir:'eso',dev:30,ans:'RET',dx:'Right esotropia, about 30Δ. Check refraction under cycloplegia (accommodative element) and amblyopia.'},
   {t:'Headaches with reading',h:'Age 19; eyes straight; headaches after long study.',type:'P',dir:'exo',dev:10,ans:'XP',dx:'Exophoria about 10Δ: no movement on cover–uncover of the fixing eye, but a recovery movement on uncovering, and movement on alternate cover.'},
   {t:'Left eye drifts out',h:'Age 8; left eye turns out when tired or day-dreaming; constant now at the clinic.',type:'T',eye:'L',dir:'exo',dev:25,ans:'LXT',dx:'Left exotropia, about 25Δ.'},
   {t:'Straight eyes',h:'Age 30; routine examination.',type:'P',dir:'eso',dev:0,ans:'ORTHO',dx:'Orthophoria: no movement on any cover test.'},
   {t:'Either eye turns in',h:'Age 4; each eye seems to turn in at different times.',type:'T',eye:'R',dir:'eso',dev:35,alt:true,ans:'AET',dx:'Alternating esotropia, about 35Δ: fixation stays with whichever eye last fixed. Equal vision in both eyes is likely.'},
   {t:'Mild inward pull',h:'Age 24; eyes straight; vague eye strain.',type:'P',dir:'eso',dev:6,ans:'EP',dx:'Esophoria about 6Δ: the covered eye drifts in and moves out on uncovering.'},
   {t:'Vertical double vision after a fall',h:'Age 42; vertical diplopia after a head injury; head tilted to the left.',type:'T',eye:'R',dir:'hyperR',dev:10,ans:'RHT',dx:'Right hypertropia about 10Δ. With a head tilt to the opposite side, think of a right fourth nerve palsy; do the Parks three-step test.'},
   {t:'Left eye turns in',h:'Age 6; left eye turns in; poor vision in the left eye.',type:'T',eye:'L',dir:'eso',dev:20,ans:'LET',dx:'Left esotropia about 20Δ; strong fixation preference for the right eye suggests left amblyopia.'},
   {t:'Exotropia that comes and goes',h:'Age 5; the left eye drifts out in bright sunlight; straight most of the time.',type:'P',dir:'exo',dev:20,ans:'XP',dx:'Here the deviation is controlled (latent) at near: it behaves like an exophoria of about 20Δ. Intermittent exotropia breaks down with fatigue or a long cover; record control as well as size.'}];
  var ANS=[['ORTHO','Orthophoria'],['EP','Esophoria'],['XP','Exophoria'],['RET','Right esotropia'],['LET','Left esotropia'],['RXT','Right exotropia'],['LXT','Left exotropia'],['AET','Alternating esotropia'],['RHT','Right hypertropia'],['LHT','Left hypertropia']];
  var MODE='explore',EX={t:'Explore',h:'',type:'T',eye:'R',dir:'eso',dev:20,alt:false,ans:'',dx:''};
  var tabs=el('div',{'class':'ss-row',style:'margin-bottom:8px'});root.appendChild(tabs);
  [['explore','1. Explore: set a deviation and watch'],['cases','2. Practise: 9 patients']].forEach(function(m){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':m[0]===MODE?'true':'false'},m[1]);b.onclick=function(){MODE=m[0];[].forEach.call(tabs.children,function(q){q.setAttribute('aria-pressed',q===b?'true':'false')});list.style.display=MODE==='cases'?'':'none';reset(MODE==='cases'?0:-1)};tabs.appendChild(b)});
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list',style:'display:none'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,500,240);
  left.appendChild(el('p',{'class':'ss-meta'},'You face the patient, who looks at a target in the distance. Watch the eye that is not covered the moment the cover goes on, and the covered eye the moment it comes off.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){var c=i<0?EX:CASES[i];S={i:i,c:c,spct:null,lastAct:'',cover:null,fix:c.type==='T'?(c.eye==='R'?'L':'R'):'R',pos:{R:[0,0],L:[0,0]},tgt:{R:[0,0],L:[0,0]},alt:null,altT:0,peek:false,prism:0,pbase:'BO',peye:'R',ans:null,res:'',meas:''};
   [].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});update();for(var e in S.tgt)S.pos[e]=S.tgt[e].slice();panel()}
  function devVec(eye,amt){// deviation of 'eye' by amt prism dioptres, in screen px (patient facing us: right eye on our left)
   var d=S.c.dir,px=amt*1.35;var nasal=eye==='R'?1:-1;
   if(d==='eso')return [nasal*px,0];if(d==='exo')return [-nasal*px,0];
   if(d==='hyperR')return eye==='R'?[0,-px]:[0,px];if(d==='hyperL')return eye==='L'?[0,-px]:[0,px];return [0,0]}
  function eff(){// residual deviation after the prism (prism over S.peye, correct base neutralises)
   var c=S.c,need={eso:'BO',exo:'BI',hyperR:S.peye==='R'?'BD':'BU',hyperL:S.peye==='L'?'BD':'BU'}[c.dir];
   var p=S.pbase===need?S.prism:-S.prism;if(S.spct)return (c.type==='T'?c.dev:0)-p;return c.dev-p}
  function update(){var c=S.c,e=eff();var fixing=S.fix;var other=fixing==='R'?'L':'R';
   // the non-fixing eye is deviated if tropia (manifest) or if it is covered (phoria shows under cover)
   S.tgt[fixing]=[0,0];var dev=(c.type==='T'||S.cover===other)?e:0;if(S.spct&&S.cover!==other)dev=e;if(S.spct&&S.cover===other)dev=c.dev;S.tgt[other]=devVec(other,Math.abs(dev)<0.5?0:dev)}
  function cover(eye){var c=S.c;S.alt=null;S.cover=eye;if(!S.spctRun)S.spct=null;S.lastAct=eye?'cover'+eye:'uncover';
   if(eye){if(S.fix===eye){S.fix=eye==='R'?'L':'R'}}// covered eye cannot fix: the other eye takes up fixation
   else{// uncover: fixation returns to the preferred eye unless alternating
    if(!(c.type==='T'&&c.alt)){S.fix=c.type==='T'?(c.eye==='R'?'L':'R'):'R'}}
   update();panel()}
  function spct(){var c=S.c,pref=c.type==='T'?(c.eye==='R'?'L':'R'):'R',dv=pref==='R'?'L':'R';S.alt=null;S.cover=null;S.fix=pref;S.peye=dv;S.spct={t:0};S.lastAct='spct';update();panel()}
  function explain(){var c=S.c,a=S.lastAct;if(!a)return 'Cover one eye and watch the other eye; then uncover and watch the eye that was covered.';
   var dirW={eso:'in',exo:'out',hyperR:'up or down',hyperL:'up or down'}[c.dir],mv={eso:'outwards',exo:'inwards',hyperR:'vertically',hyperL:'vertically'}[c.dir];
   if(c.dev===0)return 'Orthophoria: nothing moves on any cover test.';
   if(a==='spct')return 'Simultaneous prism and cover test: the prism goes over the deviating eye at the moment the fixing eye is covered. Any movement of the uncovered eye is the tropia left unneutralised by the prism. It measures the manifest deviation only (a phoria is not revealed), so it is the measurement to use in monofixation and before surgery for the tropia alone.';
   var pref=c.type==='T'?(c.eye==='R'?'L':'R'):null;
   if(a==='coverR'||a==='coverL'){var cov=a.slice(-1),oth=cov==='R'?'L':'R',nm={R:'right',L:'left'};
    if(c.type==='T'){if(cov===pref&&!c.alt)return 'Cover–uncover: you covered the fixing '+nm[cov]+' eye, so the deviated '+nm[oth]+' eye moved '+mv+' to take up fixation: a manifest deviation (tropia) of the '+nm[oth]+' eye.';
     if(c.alt)return 'Either eye can fix: the uncovered eye moved '+mv+' to take up fixation, and fixation stays with it when the cover comes off (alternating tropia).';
     return 'You covered the deviated '+nm[cov]+' eye: the fixing '+nm[oth]+' eye does not move. Now cover the other eye.'}
    return 'Phoria: the uncovered '+nm[oth]+' eye does not move. Behind the occluder the covered '+nm[cov]+' eye drifts '+dirW+' (switch on “Show the eye behind the occluder”). Watch it as you uncover.'}
   if(a==='uncover')return c.type==='P'?'On uncovering, the eye that was covered moves back '+mv+' to restore single vision: the recovery movement of a phoria.':(c.alt?'Fixation stays with the eye that fixed under the cover.':'The preferred eye takes up fixation again and the deviated eye returns to its deviated position.');
   if(a==='alt')return 'Alternate cover: the cover moves straight from eye to eye so the eyes never see together. This shows the whole deviation (tropia plus phoria). Add prism until the movement stops to measure it.';return ''}
  function alternate(){S.lastAct='alt';S.spct=null;S.alt=S.alt?null:'R';S.altT=0;if(S.alt){S.cover='R';S.fix='L';update()}else{cover(null)}panel()}
  function panel(){var c=S.c;pan.innerHTML=MODE==='cases'?'<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>':'';
   if(MODE==='explore'){var xr=el('div',{'class':'ss-row'});xr.appendChild(el('label',null,'Deviation'));
    function sel(opts,val,fn,lab){var s=el('select',{'aria-label':lab});opts.forEach(function(o){var q=el('option',{value:o[0]},o[1]);if(String(o[0])===String(val))q.selected=true;s.appendChild(q)});s.onchange=function(){fn(s.value);reset(-1)};xr.appendChild(s)}
    sel([['T','Tropia (manifest)'],['P','Phoria (latent)']],EX.type,function(v){EX.type=v},'Type');
    sel([['eso','eso'],['exo','exo'],['hyperR','right hyper'],['hyperL','left hyper']],EX.dir,function(v){EX.dir=v;if(v==='hyperL')EX.eye='L';if(v==='hyperR')EX.eye='R'},'Direction');
    sel([['R','right eye deviates'],['L','left eye deviates']],EX.eye,function(v){EX.eye=v},'Deviating eye');
    sel([[0,'0Δ'],[6,'6Δ'],[10,'10Δ'],[20,'20Δ'],[30,'30Δ'],[45,'45Δ']],EX.dev,function(v){EX.dev=+v},'Size');
    sel([['0','one eye fixes'],['1','alternating']],EX.alt?'1':'0',function(v){EX.alt=v==='1'},'Fixation');pan.appendChild(xr)}
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Occluder'));
   [['R','Cover right eye'],['L','Cover left eye'],[null,'Uncover']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.cover===o[0]&&!S.alt?'true':'false'},o[1]);b.onclick=function(){cover(o[0])};r.appendChild(b)});
   var al=el('button',{'class':'ss-b',type:'button','aria-pressed':S.alt?'true':'false'},'Alternate cover');al.onclick=alternate;r.appendChild(al);
   var sp=el('button',{'class':'ss-b',type:'button','aria-pressed':S.spct?'true':'false'},'Simultaneous prism cover');sp.onclick=spct;r.appendChild(sp);pan.appendChild(r);
   if(MODE==='explore')pan.appendChild(el('div',{'class':'ss-fb info','aria-live':'polite'},explain()));
   var pk=el('label',{style:'font-size:13.5px;display:block;margin:4px 0'},'<input type="checkbox" '+(S.peek?'checked':'')+'> Show the eye behind the occluder (learning aid)');pk.querySelector('input').onchange=function(e){S.peek=e.target.checked};pan.appendChild(pk);
   var pr=el('div',{'class':'ss-row'});pr.appendChild(el('label',null,'Prism bar'));
   var sel=el('select',{'aria-label':'Prism strength'});[0,2,4,6,8,10,12,14,16,18,20,25,30,35,40,45,50].forEach(function(v){var o=el('option',{value:v},v+'Δ');if(v===S.prism)o.selected=true;sel.appendChild(o)});sel.onchange=function(){S.prism=+sel.value;update()};pr.appendChild(sel);
   var bs=el('select',{'aria-label':'Base direction'});['BO','BI','BU','BD'].forEach(function(v){var o=el('option',{value:v},{BO:'base out',BI:'base in',BU:'base up',BD:'base down'}[v]);if(v===S.pbase)o.selected=true;bs.appendChild(o)});bs.onchange=function(){S.pbase=bs.value;update()};pr.appendChild(bs);
   var es=el('select',{'aria-label':'Prism over which eye'});['R','L'].forEach(function(v){var o=el('option',{value:v},'over '+(v==='R'?'right':'left')+' eye');if(v===S.peye)o.selected=true;es.appendChild(o)});es.onchange=function(){S.peye=es.value;update()};pr.appendChild(es);pan.appendChild(pr);
   pan.appendChild(el('p',{'class':'ss-meta'},'Measure with the alternate cover test: increase the prism until the eyes no longer move as the cover swaps.'));
   if(MODE==='explore')return;
   pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:6px'},'Your diagnosis'));
   var a=el('div',{'class':'ss-row'});ANS.forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.ans===o[0]?'true':'false'},o[1]);b.onclick=function(){S.ans=o[0];panel()};a.appendChild(b)});pan.appendChild(a);
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check diagnosis and measurement');ck.onclick=check;pan.appendChild(ck);
   if(S.res)pan.appendChild(el('div',null,S.res))}
  function check(){var c=S.c;if(!S.ans){S.res='<div class="ss-fb warn">Choose a diagnosis first.</div>';panel();return}
   var ok=S.ans===c.ans;var t=(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+c.dx;
   if(c.dev>0){var e=eff();if(Math.abs(e)<=2)t+=' <b>Measurement:</b> '+S.prism+'Δ '+{BO:'base out',BI:'base in',BU:'base up',BD:'base down'}[S.pbase]+' neutralises it: well measured.';else t+=' <b>Measurement:</b> with your prism there is still about '+Math.round(Math.abs(e))+'Δ of '+(e>0?'residual':'over-corrected')+' movement on alternate cover. '+(c.dir==='eso'?'Esodeviations are measured base out.':c.dir==='exo'?'Exodeviations are measured base in.':'A right hyperdeviation is measured base down over the right eye (or base up over the left).')}
   S.res='<div class="ss-fb '+(ok?'ok':'no')+'">'+t+'</div>';panel()}
  function draw(){var x=cv.x;x.clearRect(0,0,500,240);x.fillStyle='#14100c';x.fillRect(0,0,500,240);
   ['R','L'].forEach(function(e){var X=e==='R'?140:360,Y=115;var p=S.pos[e];
    x.fillStyle='#d8a98a';x.beginPath();x.ellipse(X,Y,100,60,0,0,2*Math.PI);x.fill();x.fillStyle='#f4efe8';x.beginPath();x.ellipse(X,Y,90,50,0,0,2*Math.PI);x.fill();
    x.save();x.beginPath();x.ellipse(X,Y,90,50,0,0,2*Math.PI);x.clip();x.fillStyle='#5b3a22';x.beginPath();x.arc(X+p[0],Y+p[1],36,0,2*Math.PI);x.fill();x.fillStyle='#070707';x.beginPath();x.arc(X+p[0],Y+p[1],13,0,2*Math.PI);x.fill();
    x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(X+3,Y-4,3.2,0,2*Math.PI);x.fill();x.restore();
    if(S.cover===e){x.fillStyle=S.peek?'rgba(30,40,55,.55)':'rgb(30,40,55)';x.beginPath();x.roundRect?x.roundRect(X-105,Y-70,210,140,18):x.rect(X-105,Y-70,210,140);x.fill();x.fillStyle='#9fb2c8';x.font='13px sans-serif';x.textAlign='center';x.fillText('occluder',X,Y+90);x.textAlign='left'}
    x.fillStyle='#e8edf3';x.font='13px sans-serif';x.textAlign='center';x.fillText(e==='R'?'Patient’s right eye':'Patient’s left eye',X,226);x.textAlign='left'});
   if(S.prism){var X=S.peye==='R'?140:360;x.fillStyle='rgba(180,220,255,.35)';x.beginPath();x.moveTo(X-40,20);x.lineTo(X+40,20);x.lineTo(X,58);x.fill();x.fillStyle='#cfe8ff';x.font='12px sans-serif';x.fillText(S.prism+'Δ '+S.pbase,X-22,16)}}
  var last=performance.now();function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;if(S){
    if(S.spct&&S.spct.t>=0){S.spct.t+=dt;if(S.spct.t>0.9&&!S.cover){S.spctRun=true;var pf=S.fix;cover(pf);S.lastAct='spct';S.spctRun=false;S.spct.t=-1;update();panel()}}
    if(S.alt){S.altT+=dt;if(S.altT>1.6){S.altT=0;S.cover=S.cover==='R'?'L':'R';S.fix=S.cover==='R'?'L':'R';update()}}
    ['R','L'].forEach(function(e){for(var k=0;k<2;k++)S.pos[e][k]+=(S.tgt[e][k]-S.pos[e][k])*(1-Math.exp(-dt/0.09))});draw()}requestAnimationFrame(loop)}
  reset(-1);requestAnimationFrame(loop)};
