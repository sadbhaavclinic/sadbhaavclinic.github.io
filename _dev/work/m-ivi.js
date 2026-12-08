 /* ---------- Intravitreal injection: site and technique ---------- */
 M.ivi=function(root){css();
  var CASES=[{t:'Pseudophakic right eye',eye:'R',phakic:0,h:'Age 72, wet AMD, right eye, previous cataract surgery.'},{t:'Phakic left eye',eye:'L',phakic:1,h:'Age 56, diabetic macular oedema, left eye, own lens.'},{t:'Pseudophakic left eye',eye:'L',phakic:0,h:'Age 81, retinal vein occlusion, left eye, previous cataract surgery.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,440);
  left.appendChild(el('p',{'class':'ss-meta'},'You are facing the patient. Click where the needle should enter. Scale: the cornea is 11.5 mm across; rings mark 3.5 and 4.0 mm behind the limbus.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S,K=18,cx=240,cy=220,LR=5.75;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],pt:null,fb:'',cls:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel();draw()}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div><p style="font-size:14.5px">Click the injection site on the eye. Think about the distance from the limbus for '+(c.phakic?'a phakic':'a pseudophakic')+' eye, and which quadrant is safest and easiest.</p>';
   if(S.fb)pan.appendChild(el('div',{'class':'ss-fb '+S.cls},S.fb))}
  function clock(ax,ay){var a=Math.atan2(ax,-ay)*180/Math.PI;if(a<0)a+=360;var h=Math.round(a/30)%12;return h===0?12:h}
  function quad(ax,ay){var temporal=S.c.eye==='R'?ax<0:ax>0;return (ay<0?'supero':'infero')+(temporal?'temporal':'nasal')}
  function judge(p){var dx=(p.x-cx)/K,dy=(p.y-cy)/K;var r=Math.sqrt(dx*dx+dy*dy)-LR;var h=clock(dx,dy);var q=quad(dx,dy);var c=S.c;
   var lo=c.phakic?3.75:3.5,hi=c.phakic?4.25:4.0;var dOk=r>=lo-0.05&&r<=hi+0.05;
   var horiz=Math.abs(Math.atan2(dy,Math.abs(dx))*180/Math.PI)<20;var t=[];var cls='ok';
   t.push('Entry <b>'+r.toFixed(1)+' mm</b> behind the limbus at about <b>'+h+' o’clock</b> ('+q+' quadrant).');
   if(r<0){cls='no';t.push('That is on the cornea.')}
   else if(r<lo-0.05){cls='no';t.push(r<3?'Too anterior: through the ciliary body (pars plicata) it can bleed'+(c.phakic?' and the needle can hit the lens.':'.'):'A little too anterior'+(c.phakic?': in a phakic eye use 4.0 mm to keep clear of the lens.':'.'))}
   else if(r>hi+0.05){cls=r>5?'no':'warn';t.push(r>5?'Too posterior: beyond the pars plana you risk a retinal break.':'A little further back than needed. '+(c.phakic?'Use 4.0 mm in phakic eyes.':'3.5 to 4.0 mm is enough in a pseudophakic eye.'))}
   else t.push('Good distance: '+(c.phakic?'4.0 mm in a phakic eye clears the lens.':'3.5 to 4.0 mm is right for a pseudophakic eye.'));
   if(r>=0){if(horiz){if(cls==='ok')cls='warn';t.push('Avoid the 3 and 9 o’clock meridians: the long posterior ciliary arteries and nerves run there.')}
    else if(q==='inferotemporal')t.push('Inferotemporal is the usual choice: easy access, away from the lid, and any vitreous reflux or bubble stays out of the visual axis.');
    else if(q==='superotemporal')t.push('Superotemporal is acceptable; most injectors prefer inferotemporal.');
    else{if(cls==='ok')cls='warn';t.push('Nasal quadrants are harder to reach past the nose; temporal is preferred.')}}
   t.push('Then aim the 30 or 32 gauge needle at the centre of the globe, inject slowly, withdraw and press with a sterile cotton bud.');
   S.fb=t.join(' ');S.cls=cls;S.pt=p;panel();draw()}
  function draw(){var x=cv.x;x.clearRect(0,0,480,440);x.fillStyle='#0c0f14';x.fillRect(0,0,480,440);
   // lids (opened with a speculum)
   x.fillStyle='#d8a98a';x.beginPath();x.ellipse(cx,cy,232,178,0,0,2*Math.PI);x.fill();
   x.fillStyle='#f2eee8';x.beginPath();x.ellipse(cx,cy,220,165,0,0,2*Math.PI);x.fill();
   // rings at 3.5 and 4.0 mm
   x.setLineDash([4,5]);x.strokeStyle='rgba(30,100,200,.55)';x.lineWidth=1.3;[3.5,4.0].forEach(function(d){x.beginPath();x.arc(cx,cy,(LR+d)*K,0,2*Math.PI);x.stroke()});x.setLineDash([]);
   // iris and cornea
   x.fillStyle='#6b4a2e';x.beginPath();x.arc(cx,cy,LR*K,0,2*Math.PI);x.fill();x.fillStyle='#111';x.beginPath();x.arc(cx,cy,2*K,0,2*Math.PI);x.fill();
   x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.beginPath();x.arc(cx,cy,LR*K,0,2*Math.PI);x.stroke();
   // labels
   x.fillStyle='#e8edf3';x.font='13px sans-serif';x.textAlign='center';[['12',cx,22],['6',cx,432],['3',466,cy+4],['9',14,cy+4]].forEach(function(l){x.fillStyle='rgba(12,15,20,.8)';x.beginPath();x.arc(l[1],l[2]-4,11,0,2*Math.PI);x.fill();x.fillStyle='#e8edf3';x.fillText(l[0],l[1],l[2])});
   var tl=S.c.eye==='R'?'temporal':'nasal',tr=S.c.eye==='R'?'nasal':'temporal';x.fillStyle='#c9d4e0';x.fillText(tl,60,40);x.fillText(tr,420,40);
   x.fillStyle='#3a4656';x.font='bold 14px sans-serif';x.fillText((S.c.eye==='R'?'Right':'Left')+' eye',cx,cy+LR*K+30);x.font='13px sans-serif';x.textAlign='left';
   if(S.pt){x.fillStyle=S.cls==='ok'?'#2E7D32':S.cls==='warn'?'#F9A825':'#C62828';x.beginPath();x.arc(S.pt.x,S.pt.y,7,0,2*Math.PI);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke()}
   x.fillStyle='rgba(255,255,255,.85)';x.fillRect(16,420,K*2,3);x.fillStyle='#e8edf3';x.font='12px sans-serif';x.fillText('2 mm',16,414)}
  cv.c.addEventListener('click',function(e){judge(ptr(cv,e))});
  reset(0);
  var Q=[{q:'Which single step most reduces the risk of endophthalmitis after an intravitreal injection?',o:['Povidone-iodine 5% on the conjunctiva and lid margins, allowed time to act','Topical antibiotics for a week afterwards','Sterile gloves','Dilating the pupil'],a:0,e:'Povidone-iodine is the most important step. Topical antibiotics before or after do not reduce endophthalmitis and promote resistance.'},
   {q:'Why should the injector and the patient wear masks or not talk?',o:['Streptococcal endophthalmitis after injections is linked to oral flora','Masks keep the room cool','They reduce lid squeezing','There is no reason'],a:0,e:'Droplets from the mouth carry streptococci, which cause the most severe infections.'},
   {q:'After the injection the patient cannot see hand movements. What do you check first?',o:['Perfusion of the optic disc (central retinal artery) and the eye pressure','Nothing: vision returns in a week','Refraction','Colour vision'],a:0,e:'A sudden pressure rise can stop retinal perfusion. Check the disc and pressure; paracentesis may be needed.'},
   {q:'A patient on warfarin needs an injection. What do you do?',o:['Continue the warfarin and inject','Stop warfarin for 5 days','Switch to heparin','Refuse to inject'],a:0,e:'Antiplatelets and anticoagulants are continued; the bleeding risk from an injection is minimal.'}];
  var qd=el('div',{style:'margin-top:14px'});wrap.appendChild(qd);quiz(qd,Q,'Asepsis and aftercare')};
