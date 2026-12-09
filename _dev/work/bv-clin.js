 /* ---------- NPA, NPC and accommodation ---------- */
 function recBox(pan,names){var o={},r=el('div',{'class':'ss-row'});pan.appendChild(r);var v=el('div',{'class':'ss-meta'});pan.appendChild(v);
  function show(){v.innerHTML='Recorded: '+names.map(function(n){return n[1]+' '+(o[n[0]]==null?'—':o[n[0]])}).join(' · ')}
  return {row:r,o:o,show:show,add:function(k,lab,get){var b=btn(lab);b.onclick=function(){o[k]=get();show()};r.appendChild(b)}}}
 M.accom=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function make(p,P,hidden,onCheck){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,260);
   l.appendChild(el('p',{'class':'ss-meta'},'Seen from above: the target on an RAF rule, moving towards the patient’s nose. Distances from the spectacle plane.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
   var mode=seg(pan,'Test',[['npa','NPA: one eye, small print'],['npc','NPC: both eyes, single target']],'npa',function(){broken=false;draw()});
   var d=slider(pan,'Target distance',4,50,0.5,40,function(v){return v.toFixed(1)+' cm'},draw);
   var say=el('div',{'class':'ss-say'});pan.appendChild(say);var broken=false;
   var R=recBox(pan,[['npa','NPA'],['brk','NPC break'],['rec','NPC recovery']]);R.add('npa','Record NPA here',function(){return d.get().toFixed(1)+' cm'});R.add('brk','Record NPC break here',function(){return d.get().toFixed(1)+' cm'});R.add('rec','Record NPC recovery here',function(){return d.get().toFixed(1)+' cm'});R.show();
   var ex=el('div');pan.appendChild(ex);
   function draw(){var x=cv.x,D=d.get(),m=mode.get(),npa=100/P.amp;if(m==='npc'){if(D<P.brk)broken=true;if(broken&&D>P.rec)broken=false}
    clear(cv,'#f4f6f9');var ey=210,ex1=200,ex2=280;x.fillStyle='#e8c39e';x.beginPath();x.ellipse(240,235,90,40,0,Math.PI,0);x.fill();
    var ty=ey-D*3.6;x.strokeStyle='#9aa7b6';x.beginPath();x.moveTo(240,ey);x.lineTo(240,20);x.stroke();for(var c=0;c<=50;c+=5){var yy=ey-c*3.6;x.beginPath();x.moveTo(234,yy);x.lineTo(246,yy);x.stroke();x.fillStyle='#5f6b7a';x.font='10px system-ui';x.textAlign='left';x.fillText(c,250,yy+3)}
    x.fillStyle='#1D4E89';x.fillRect(226,ty-6,28,12);
    [[ex1,'R'],[ex2,'L']].forEach(function(e){var cover=m==='npa'&&e[1]==='L';var aim=Math.atan2(240-e[0],ey-ty);if(m==='npc'&&broken&&e[1]==='L')aim=0.05;
     x.fillStyle='#fff';x.beginPath();x.arc(e[0],ey,16,0,7);x.fill();x.strokeStyle='#8a6a4f';x.stroke();x.fillStyle='#5a3b1f';x.beginPath();x.arc(e[0]+Math.sin(aim)*10,ey-Math.cos(aim)*10,6,0,7);x.fill();
     if(cover){x.fillStyle='#333';x.fillRect(e[0]-22,ey-34,44,10)}
     if(!cover&&!(m==='npc'&&broken&&e[1]==='L')){x.strokeStyle='rgba(29,78,137,.35)';x.setLineDash([3,4]);x.beginPath();x.moveTo(e[0],ey);x.lineTo(240,ty);x.stroke();x.setLineDash([])}});
    var t;if(m==='npa'){t=D<npa-0.8?'It’s blurred, I can’t make it clear.':D<npa+0.5?'It’s just starting to blur.':'The print is clear.'}
    else{t=broken?'I see two now.':D<P.brk+1.5?'Still one, but it’s an effort.':'One target, single.'}say.textContent=t;
    var a=P.age;ex.innerHTML='<p class="ss-meta" style="margin:6px 0 0">Amplitude (D) = 100 ÷ NPA (cm). Hofstetter for age '+a+': minimum '+Math.max(0,15-0.25*a).toFixed(1)+' D, average '+Math.max(0,18.5-0.3*a).toFixed(1)+' D, maximum '+Math.max(0,25-0.4*a).toFixed(1)+' D. NPC break further than about 6–10 cm is receded (5 cm or more counts as abnormal in concussion screening). Push-up usually overestimates the amplitude a little.</p>'+(hidden?'':'<p class="ss-meta" style="margin:4px 0 0">Hidden: amplitude '+P.amp+' D (NPA '+npa.toFixed(1)+' cm), NPC break '+P.brk+' cm, recovery '+P.rec+' cm.</p>')}
   draw();if(onCheck){var b=btn('Check my findings','pri');pan.appendChild(b);var r=el('div');pan.appendChild(r);b.onclick=function(){onCheck(R.o,r)}}}
  var C=[{t:'School check',h:'Girl, 10; no symptoms.',age:10,amp:14,brk:5,rec:7,a:0},
   {t:'Reading glasses?',h:'Accountant, 41; small print is hard in the evening.',age:41,amp:4,brk:7,rec:9,a:1},
   {t:'Headaches with study',h:'Student, 20; words float after 15 minutes of reading.',age:20,amp:10,brk:14,rec:19,a:2},
   {t:'Blur after near work',h:'Boy, 12; distance vision 6/6, blur when copying from the board after reading.',age:12,amp:6,brk:7,rec:9,a:3},
   {t:'After a concussion',h:'Rugby player, 16; head injury 3 weeks ago; headaches and dizziness reading.',age:16,amp:7,brk:9,rec:12,a:4}];
  var OPTS=['Normal for age','Presbyopia (amplitude low for age, normal NPC)','Convergence insufficiency (receded NPC, normal amplitude)','Accommodative insufficiency (amplitude below the minimum for age)','Convergence and accommodative problems after concussion'];
  tabs(W,[['Explore (answer shown)',function(p){p.appendChild(el('p',null,'Move the target in until the print blurs (NPA, one eye) or the target doubles (NPC, both eyes); then move it back out for the NPC recovery.'));make(p,{age:20,amp:10,brk:7,rec:9},false)}],
   ['Practise: 5 patients',function(p){p.appendChild(el('p',null,'Record the NPA, the NPC break and recovery, then choose the diagnosis.'));var area=el('div');
    caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));var q=el('div',{'class':'ss-opts'}),ch=-1;
     make(area,c,true,function(o,r){var npa=100/c.amp,got=parseFloat(o.npa),gb=parseFloat(o.brk),gr=parseFloat(o.rec);var ok1=Math.abs(got-npa)<=1.5,ok2=Math.abs(gb-c.brk)<=1.5,ok3=Math.abs(gr-c.rec)<=1.5,ok4=ch===c.a;
      fb(r,ok1&&ok2&&ok3&&ok4?'ok':'warn','NPA '+(ok1?'✔':'✘')+' (answer '+npa.toFixed(1)+' cm = '+c.amp+' D), NPC break '+(ok2?'✔':'✘')+' ('+c.brk+' cm), recovery '+(ok3?'✔':'✘')+' ('+c.rec+' cm), diagnosis '+(ok4?'✔':'✘ ('+OPTS[c.a]+')')+'. Hofstetter minimum for age '+c.age+': '+Math.max(0,15-0.25*c.age).toFixed(1)+' D.')});
     area.appendChild(el('div',{'class':'ss-h'},'Diagnosis'));area.appendChild(q);OPTS.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){ch=k;[].forEach.call(q.children,function(z){z.style.outline=''});b.style.outline='3px solid #1D4E89'};q.appendChild(b)})});p.appendChild(area)}],
   ['Minus lens method',function(p){p.appendChild(el('p',null,'Target at 40 cm (2.50 D of demand), one eye. Add minus in 0.25 D steps until the print stays blurred. Amplitude = total minus added + 2.50 D. This avoids the size cue of push-up and usually gives a value 1–2 D lower.'));
    var pan=el('div',{'class':'ss-panel'});p.appendChild(pan);var amp=9;var age=select(pan,'Patient',[['9','Age 25'],['3','Age 45'],['14','Age 8']],function(){amp=+age.value;go()});
    var m=slider(pan,'Minus added',-12,0,0.25,0,function(v){return fmtD(v)},go);var say=el('div',{'class':'ss-say'});pan.appendChild(say);var rs=el('div',{'class':'ss-meta'});pan.appendChild(rs);
    function go(){var dem=2.5-m.get();say.textContent=dem>amp+0.12?'It’s stayed blurred.':dem>amp-0.4?'It blurs, then clears with effort.':'Clear.';rs.textContent='Total demand now: '+dem.toFixed(2)+' D (2.50 D for 40 cm + '+(-m.get()).toFixed(2)+' D of minus).'}go()}]]);
 };
 /* ---------- Fusional reserves ---------- */
 M.fusion=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var NORM='<table class="ss-t"><tr><th>Morgan’s expected values (Δ)</th><th>Blur</th><th>Break</th><th>Recovery</th></tr><tr><td>Distance base in</td><td>none</td><td>7</td><td>4</td></tr><tr><td>Distance base out</td><td>9</td><td>19</td><td>10</td></tr><tr><td>Near base in</td><td>13</td><td>21</td><td>13</td></tr><tr><td>Near base out</td><td>17</td><td>21</td><td>11</td></tr></table><p class="ss-meta">Vertical reserves are only about 2–4Δ. Values vary with the method (prism bar or rotary prism, step or smooth) and the target.</p>';
  function make(p,P,hidden,onCheck){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,240);
   l.appendChild(el('p',{'class':'ss-meta'},'Patient’s view of a column of letters through the prism (one eye’s image shown in red when it breaks).'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var dir=seg(pan,'Prism base',[['BO','Out (convergence)'],['BI','In (divergence)']],'BO',function(){pr.set(0);broken=false;draw()});
   var pr=slider(pan,'Prism',0,45,1,0,function(v){return v+'Δ'},draw);var broken=false;var say=el('div',{'class':'ss-say'});pan.appendChild(say);
   var keys=[['BOb','BO blur'],['BOk','BO break'],['BOr','BO recovery'],['BIb','BI blur'],['BIk','BI break'],['BIr','BI recovery']];var R=recBox(pan,keys);
   R.add('b','Blur here',function(){var k=dir.get()+'b';R.o[k]=pr.get()+'Δ';return R.o.b=null});R.add('k','Break here',function(){R.o[dir.get()+'k']=pr.get()+'Δ';return null});R.add('r','Recovery here',function(){R.o[dir.get()+'r']=pr.get()+'Δ';return null});
   var nb=btn('No blur (record "none")');nb.onclick=function(){R.o[dir.get()+'b']='none';R.show()};R.row.appendChild(nb);R.show();
   var ex=el('div');pan.appendChild(ex);
   function draw(){var x=cv.x,D=dir.get(),v=pr.get(),T=P[D];if(v>=T[1])broken=true;if(broken&&v<=T[2])broken=false;var blur=T[0]&&v>=T[0]&&!broken;
    clear(cv,'#fff');x.textAlign='center';x.textBaseline='middle';x.font='bold 22px Georgia,serif';var col=['T','O','Z','L','P'];
    function column(cx,c,b){col.forEach(function(ch,i){blurText(x,ch,cx,40+i*40,b,c)})}
    if(broken){var sep=40+Math.min(80,(v-T[1])*4);column(240-sep,'#111',0);column(240+sep,'rgba(200,30,30,.9)',0)}else column(240,'#111',blur?4:0);
    say.textContent=broken?'Two columns of letters.':blur?'Single, but blurred.':'Single and clear.';
    ex.innerHTML=(hidden?'':'<p class="ss-meta" style="margin:6px 0 0">Hidden: BO '+(P.BO[0]||'x')+'/'+P.BO[1]+'/'+P.BO[2]+', BI '+(P.BI[0]||'x')+'/'+P.BI[1]+'/'+P.BI[2]+' (blur/break/recovery). Phoria: '+(P.ph>0?P.ph+'Δ eso':P.ph<0?(-P.ph)+'Δ exo':'ortho')+'.</p>')+'<p class="ss-meta" style="margin:4px 0 0">Increase the prism slowly (about 1–2Δ per second) until the patient reports blur, then doubling (break); then reduce until single again (recovery). Watch for one eye drifting: some patients suppress instead of reporting doubling.</p>'}
   draw();if(onCheck){var b=btn('Check and analyse','pri');pan.appendChild(b);var r=el('div');pan.appendChild(r);b.onclick=function(){onCheck(R.o,r)}}}
  var C=[{t:'Comfortable reader',h:'Student, 22, at near (40 cm); phoria 3Δ exo.',ph:-3,BO:[17,22,11],BI:[13,21,13],a:'pass'},
   {t:'Convergence insufficiency',h:'Student, 19, at near; phoria 12Δ exo; symptoms after 15 minutes of reading.',ph:-12,BO:[8,12,4],BI:[14,22,14],a:'fail'},
   {t:'Esophoria at near',h:'Clerk, 30, at near; phoria 8Δ eso; eye strain.',ph:8,BO:[18,24,12],BI:[0,8,4],a:'fail'},
   {t:'Distance, no symptoms',h:'Driver, 35, at 6 m; phoria 1Δ exo.',ph:-1,BO:[9,19,10],BI:[0,7,4],a:'pass'}];
  tabs(W,[['Explore (answer shown)',function(p){p.appendChild(el('p',null,'Measure base-out and base-in reserves. Normal values are below.'));make(p,{ph:-3,BO:[17,22,11],BI:[13,21,13]},false);p.appendChild(el('div',null,NORM))}],
   ['Practise: 4 patients',function(p){p.appendChild(el('p',null,'Measure blur, break and recovery in both directions, then check Sheard’s criterion: the reserve opposing the phoria (base out for exo, base in for eso; use the blur, or the break if there is no blur) should be at least twice the phoria.'));var area=el('div');
    caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     make(area,c,true,function(o,r){var out=[],ok=0;['BO','BI'].forEach(function(D){['b','k','r'].forEach(function(k,i){var want=c[D][i],g=o[D+k];var gv=g==='none'?0:parseFloat(g);var good=g!=null&&Math.abs(gv-want)<=2;if(good)ok++;out.push(D+' '+['blur','break','recovery'][i]+': '+(g||'—')+' (answer '+(want||'none')+') '+(good?'✔':'✘'))})});
      var ph=Math.abs(c.ph),res=c.ph<0?(c.BO[0]||c.BO[1]):(c.BI[0]||c.BI[1]),pass=c.ph===0||res>=2*ph;var pr=Math.max(0,(2*ph-res)/3);
      fb(r,ok===6?'ok':'warn','<b>'+ok+' of 6 measurements.</b><br>'+out.join('<br>')+'<br><b>Sheard:</b> phoria '+ph+'Δ, compensating reserve '+res+'Δ: '+(pass?'meets Sheard (reserve at least twice the phoria).':'fails Sheard. Prism to meet it: (2 × phoria − reserve) ÷ 3 = '+pr.toFixed(1)+'Δ base '+(c.ph<0?'in':'out')+'; vision therapy to build the reserve is often tried first.'))})});p.appendChild(area);p.appendChild(el('div',null,NORM))}]]);
 };
 /* ---------- Contrast sensitivity (Pelli-Robson style) ---------- */
 M.contrast=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var LV=[];for(var i=0;i<16;i++)LV.push(+(i*0.15).toFixed(2));
  function tri(cv,lv,seed,blur){var x=cv.x;clear(cv,'#fff');var C=Math.pow(10,-lv),g=Math.round(255*(1-C));x.textAlign='center';x.textBaseline='middle';x.font='bold 64px Arial,sans-serif';var t=letters(3,seed).split(' ');
   t.forEach(function(ch,k){blurText(x,ch,120+k*120,110,blur||0,'rgb('+g+','+g+','+g+')')});x.fillStyle='#9aa7b6';x.font='12px system-ui';x.fillText('Triplet at log contrast sensitivity '+lv.toFixed(2)+' (contrast '+(C*100).toFixed(C<0.1?1:0)+'%)',240,200);return t}
  tabs(W,[['Practise: 6 patients',function(p){p.appendChild(el('p',null,'Show the triplets in order, from high contrast down. The score is the faintest triplet with at least 2 of 3 letters right. A screen cannot show the faintest levels accurately: this teaches the method, not a real test.'));
   var C=[{t:'Healthy adult',h:'Woman, 35; vision 6/6.',cs:1.80,a:0},{t:'Early cataract',h:'Man, 66; vision 6/6, glare at night, "everything looks washed out".',cs:1.35,a:1},{t:'After optic neuritis',h:'Woman, 28; vision recovered to 6/6 after left optic neuritis; still "dim".',cs:1.20,a:1},
    {t:'Glaucoma',h:'Man, 70; advanced glaucoma, vision 6/9.',cs:0.95,a:2},{t:'Healthy older adult',h:'Man, 72; pseudophakic, vision 6/6.',cs:1.65,a:0},{t:'Diabetic macular oedema',h:'Woman, 58; vision 6/12.',cs:1.05,a:2}];
   var O=['Normal for age','Reduced contrast sensitivity despite good acuity','Markedly reduced: expect trouble with daily tasks (faces, steps, driving at dusk)'];
   var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));var w=el('div');w.style.maxWidth='520px';area.appendChild(w);var cv=canvas(w,480,220);
    var pan=el('div',{'class':'ss-panel'});area.appendChild(pan);var lv=slider(pan,'Triplet',0,2.25,0.15,0,function(v){return 'log CS '+v.toFixed(2)},show);var say=el('div',{'class':'ss-say'});pan.appendChild(say);
    function show(){var L=lv.get(),t=tri(cv,L,Math.round(L*100)+7);var n=L<=c.cs-0.08?3:L<=c.cs+0.02?2:L<=c.cs+0.1?(Math.random()<0.5?1:0):0;var out=t.map(function(ch,k){return k<n?ch:(n===0&&k>0?'?':LET[(LET.indexOf(ch)+3)%LET.length])});
     say.textContent=n===0?'I can’t see anything there.':'"'+out.join(' ')+'"'+' ('+n+' of 3 right)'}
    show();var rec=select(pan,'Score (faintest triplet with 2 of 3)',LV.map(function(v){return [v,v.toFixed(2)]}));var q=el('div',{'class':'ss-opts'});pan.appendChild(q);var ch=-1;
    O.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){ch=k;[].forEach.call(q.children,function(z){z.style.outline=''});b.style.outline='3px solid #1D4E89'};q.appendChild(b)});
    var r=el('div'),go=btn('Check','pri');pan.appendChild(go);pan.appendChild(r);go.onclick=function(){var want=LV.filter(function(v){return v<=c.cs+0.02}).pop();var ok1=Math.abs(+rec.value-want)<0.01,ok2=ch===c.a;
     fb(r,ok1&&ok2?'ok':'warn','Score '+(ok1?'✔':'✘ (answer '+want.toFixed(2)+')')+', interpretation '+(ok2?'✔':'✘ ('+O[c.a]+')')+'. As a guide: about 1.65–2.0 is normal in adults (a little lower over 60); below about 1.5 is reduced; below about 1.0 means a real handicap in daily life. Early cataract and recovered optic neuritis often keep 6/6 acuity but lose contrast.')}});p.appendChild(area)}]]);
 };
 /* ---------- Visual acuity charts ---------- */
 M.acuity=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  var ROWS=[];for(var l=1.0;l>-0.31;l-=0.1)ROWS.push(Math.round(l*10)/10);
  function make(p,P,onCheck){var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,420);
   l.appendChild(el('p',{'class':'ss-meta'},'A logMAR chart (5 letters a row, each row 0.1 log units smaller). Tap a row to point to it. Original layout; not to scale on screen.'));
   var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var dist=seg(pan,'Test distance',[[4,'4 m (standard)'],[1,'1 m']],4,draw);var cur=0;var say=el('div',{'class':'ss-say'});pan.appendChild(say);var tally=el('div',{'class':'ss-meta'});pan.appendChild(tally);var read={};
   function rowRead(i){var lg=ROWS[i]+(dist.get()===1?0.6:0);var d=lg-P.va;if(d>=0.05)return 5;if(d>=-0.05)return P.part;return d>=-0.15?(P.part>2?1:0):0}
   function draw(){var x=cv.x;clear(cv,'#fff');x.textAlign='center';x.textBaseline='middle';var y=16;ROWS.forEach(function(lg,i){var fs=Math.max(6,56*Math.pow(10,lg-1));y+=fs/2+2;
     if(i===cur){x.fillStyle='rgba(29,78,137,.12)';x.fillRect(20,y-fs/2-3,440,fs+6)}x.fillStyle='#111';x.font='bold '+fs+'px Arial,sans-serif';x.fillText(letters(5,i*11+3),240,y);x.fillStyle='#9aa7b6';x.font='10px system-ui';x.fillText(lg.toFixed(1),455,y);y+=fs/2+6});}
   cv.c.addEventListener('click',function(e){var b=cv.c.getBoundingClientRect(),py=(e.clientY-b.top)*cv.h/b.height;var y=16,best=0;ROWS.forEach(function(lg,i){var fs=Math.max(6,56*Math.pow(10,lg-1));y+=fs/2+2;if(py>y-fs/2-4)best=i;y+=fs/2+6});cur=best;ask()});
   var nav=el('div',{'class':'ss-row'});pan.appendChild(nav);var up=btn('Row up'),dn=btn('Row down'),rd=btn('Read this row','pri');nav.appendChild(up);nav.appendChild(dn);nav.appendChild(rd);
   up.onclick=function(){cur=Math.max(0,cur-1);draw()};dn.onclick=function(){cur=Math.min(ROWS.length-1,cur+1);draw()};rd.onclick=ask;
   function ask(){draw();var n=rowRead(cur),t=letters(5,cur*11+3).split(' ');read[cur]=n;var said=t.map(function(c,k){return k<n?c:(k===n?'?':'')}).filter(function(z){return z!==''}).join(' ');
    say.textContent=n===5?'"'+t.join(' ')+'" (all 5 right)':n===0?'"I can’t read any of those."':'"'+said+'" ('+n+' of 5 right)';
    var tot=0,i;for(i=0;i<ROWS.length;i++){if(read[i]==null&&i<cur)tot+=5;else tot+=read[i]||0}tally.textContent='Letters counted so far (rows above the first one read count as all correct): '+tot}
   draw();if(onCheck){var f=el('div',{'class':'ss-panel'});p.appendChild(f);f.appendChild(el('div',{'class':'ss-h'},'Record the acuity'));
    var lr=row(f,'logMAR');var li=el('input',{type:'number',step:0.02,value:0.2,'aria-label':'logMAR'});lr.appendChild(li);
    var sn=select(f,'Snellen equivalent',['6/60','6/36','6/24','6/18','6/12','6/9','6/7.5','6/6','6/5'].map(function(s){return [s,s]}));var r=el('div'),b=btn('Check','pri');f.appendChild(b);f.appendChild(r);b.onclick=function(){onCheck(+li.value,sn.value,dist.get(),r)}}}
  function score(P){var n=0,off=P.va>1.05?0.6:0;ROWS.forEach(function(lg){var d=lg+off-P.va;n+=d>=0.05?5:d>=-0.05?P.part:0});return Math.round((1.1-0.02*n+off)*100)/100}
  var C=[{t:'Healthy adult',h:'Man, 30.',va:-0.1,part:3},{t:'Mild cataract',h:'Woman, 64.',va:0.2,part:2},{t:'Amblyopic eye',h:'Boy, 9, right eye.',va:0.5,part:4},{t:'Macular hole',h:'Woman, 70, left eye.',va:0.8,part:1},{t:'Very poor vision',h:'Man, 75, wet AMD. Try 1 m if he cannot read the top row at 4 m.',va:1.3,part:2}];
  tabs(W,[['Practise: score a logMAR chart',function(p){p.appendChild(el('p',null,'Ask the patient to read down the chart until they get most of a row wrong. Score letter by letter: each letter is worth 0.02 log units, so logMAR = 1.10 − 0.02 × letters read (for a chart that starts at 1.0). At 1 m the letters look 4 times larger: add 0.6 to the score.'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));make(area,c,function(v,s,dd,r){var want=score(c),sw=snellen(Math.round(want*10)/10);var ok1=Math.abs(v-want)<0.021,ok2=c.va>1?true:s===sw;
      fb(r,ok1&&ok2?'ok':'warn','logMAR '+(ok1?'✔':'✘')+' (answer '+want.toFixed(2)+(c.va>1?', measured at 1 m':'')+'); Snellen '+(c.va>1?'(worse than 6/60: record as logMAR, or as 1/60 to 3/60 at the distance used)':(ok2?'✔':'✘')+' (nearest line '+sw+')')+'. Letter scoring is more precise than "6/9 part": every letter counts, and a change of 0.1 logMAR (5 letters) or more is usually taken as a real change.')})});p.appendChild(area)}],
   ['Quick drill',function(p){quiz(p,[{q:'A patient reads all letters to the 0.3 row and 3 letters of the 0.2 row. logMAR?',o:['0.24','0.20','0.30','0.26'],a:0,e:'0.3 − 3 × 0.02 = 0.24.'},
    {q:'6/12 is about which logMAR?',o:['0.3','0.5','0.1','0.2'],a:0,e:'log10(12/6) = 0.30.'},{q:'Testing at 2 m instead of 4 m: what do you add to the logMAR?',o:['+0.3','+0.6','−0.3','Nothing'],a:0,e:'Halving the distance doubles the angle: log10(2) = 0.3 added.'},
    {q:'ETDRS letter score for logMAR 0.0?',o:['85','70','100','55'],a:0,e:'Letter score = 85 − 50 × logMAR, so 0.0 = 85 letters.'},{q:'Why is a logMAR chart better than Snellen for research?',o:['Equal steps and the same number of letters on every row','It uses smaller letters','It is quicker','It needs no lighting standard'],a:0,e:'Proportional spacing and 5 letters per row make each row an equal step, so scores can be averaged and compared.'}],'Acuity drill')}]]);
 };
