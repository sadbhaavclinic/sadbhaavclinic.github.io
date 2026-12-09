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
