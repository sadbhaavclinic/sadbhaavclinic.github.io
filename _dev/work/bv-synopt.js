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
