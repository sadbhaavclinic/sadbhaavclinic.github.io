 /* ---------- Cyclodiode: transscleral diode cyclophotocoagulation with a G-probe ---------- */
 M.cyclo=function(root){
  var CX=240,CY=240,RL=140,PX=24;
  var Q_BLOCK={s:'Anaesthesia',q:'What anaesthesia does cyclodiode need?',o:['Topical drops only','A peribulbar, sub-Tenon’s or retrobulbar block (or general anaesthesia): the treatment is painful','None','Oral analgesia only'],a:1,e:'Each application heats the ciliary body and is painful, so a regional block (or general anaesthesia) is needed. Transillumination can show the ciliary body band when the anatomy is unusual.'};
  var Q_AFTER={s:'After care',q:'What do you give after treatment?',o:['Nothing','Topical steroid and a cycloplegic (for example atropine), continue glaucoma drops, check the pressure in 1 to 4 weeks; warn about pain, inflammation and possible repeat treatment','Pilocarpine to constrict the pupil','A pressure patch for a week'],a:1,e:'Inflammation is expected. The pressure falls over weeks; about a third of eyes need a repeat. Hypotony and phthisis are the serious risks, more so with high total energy.'};
  var CASES=[
   {t:'Blind painful eye with neovascular glaucoma',h:'Age 66; central retinal vein occlusion; no perception of light, IOP 48 mmHg on maximal drops, painful. Goal: comfort.',thr:2050,ext:[240,300],n:[16,22],pw:[1750,2250],
    stages:[Q_BLOCK,{hand:'laser',s:'Cyclodiode over about 270°'},Q_AFTER]},
   {t:'Seeing eye after failed trabeculectomy',h:'Age 59; POAG, VA 6/12, IOP 28 mmHg after a failed trabeculectomy; the patient is not fit for more surgery. Treat cautiously to protect vision.',thr:2000,ext:[150,210],n:[8,14],pw:[1250,1750],
    stages:[{s:'Choosing the treatment',q:'Why treat a seeing eye cautiously?',o:['It is less painful','Too much treatment can cause hypotony, macular oedema and loss of vision; start with a smaller dose and repeat if needed (micropulse cyclophotocoagulation is a gentler option)','Seeing eyes need more energy','There is no difference'],a:1,e:'Titrate: treat less (for example 180°, lower energy) and repeat later rather than overtreat. Micropulse transscleral laser sweeps the probe over each hemisphere with a lower, interrupted energy.'},
     {hand:'laser',s:'Cautious cyclodiode over about 180°'}]},
   {t:'Darkly pigmented brown eye',h:'Age 52, Indian patient with a dark brown iris and refractory secondary glaucoma after vitrectomy with silicone oil; poor vision. Pigmented eyes absorb more energy.',thr:1550,ext:[240,300],n:[16,22],pw:[1250,1750],
    stages:[{hand:'laser',s:'Cyclodiode in a pigmented eye'},{s:'Pops',q:'You hear repeated pops. What does a pop mean?',o:['The treatment is working best','Tissue has boiled and burst (ciliary body or scleral explosion): reduce the power by about 250 mW','The probe is broken','The pressure is now normal'],a:1,e:'A pop means too much energy for that tissue: more inflammation, haemorrhage and risk of scleral damage. Reduce the power until pops stop.'}]}];
  function rnd(S){S.st.seed=(S.st.seed*16807)%2147483647;return (S.st.seed%10000)/10000}
  function draw(S){var x=S.cv.x,st=S.st;pqBg(x,480,480);x.fillStyle='#f3eee6';x.beginPath();x.arc(CX,CY,232,0,2*Math.PI);x.fill();
   pqEye(x,CX,CY,RL,{rg:0,iris:S.c.thr<1600?'#2a170a':'#4e2f14',iris2:S.c.thr<1600?'#4a2a12':'#8a5a2b'});
   x.fillStyle='rgba(120,60,40,.15)';x.beginPath();x.arc(CX,CY,RL+3.5*PX,0,2*Math.PI);x.arc(CX,CY,RL+0.5*PX,0,2*Math.PI,true);x.fill();
   x.setLineDash([4,5]);x.strokeStyle='rgba(180,40,40,.7)';x.lineWidth=1.5;[0,Math.PI].forEach(function(a){x.beginPath();x.moveTo(CX+Math.cos(a)*(RL+6),CY);x.lineTo(CX+Math.cos(a)*230,CY);x.stroke()});x.setLineDash([]);
   pqTxt(x,'3 o’clock',406,232,'#8E1B1B');pqTxt(x,'9 o’clock',16,232,'#8E1B1B');pqTxt(x,'12',234,20,'#1b2a3a');pqTxt(x,'Shaded band: ciliary body, 0.5 to 3.5 mm behind the limbus',16,470,'#1b2a3a');
   (st.apps||[]).forEach(function(a){var r=a.r;x.save();x.translate(CX+Math.cos(a.a)*r,CY+Math.sin(a.a)*r);x.rotate(a.a);x.fillStyle=a.pop?'rgba(200,30,30,.9)':'rgba(40,90,160,.75)';x.fillRect(-10,-6,20,12);x.restore();
    if(a.pop){pqTxt(x,'pop',CX+Math.cos(a.a)*(r+26)-10,CY+Math.sin(a.a)*(r+26)+4,'#8E1B1B','bold 11px sans-serif')}})}
  function hand(S,s,box,done){var st=S.st,c=S.c;st.apps=[];st.pw=1750;st.dur=2000;st.seed=11;st.ign=0;st.lastPop=false;
   box.appendChild(el('p',{style:'font-size:14px'},'G-probe: its footplate edge sits at the limbus, so the fibre is about 1.2 mm behind it. Click around the limbus to place each application; set the power first.'));
   pqSlider(box,'Power',1000,2500,50,st.pw,function(v){return v+' mW'},function(v){st.pw=v});
   pqSeg(box,'Duration',[[1500,'1.5 s'],[2000,'2 s'],[4000,'4 s']],st.dur,function(v){st.dur=v});
   var log=el('p',{'class':'ss-meta'},'Applications: 0');box.appendChild(log);
   var un=el('button',{'class':'ss-b',type:'button'},'Undo last');un.onclick=function(){st.apps.pop();log.textContent='Applications: '+st.apps.length;S.redraw()};box.appendChild(un);
   S.cv.c.onclick=function(e){var p=ptr(S.cv,e),dx=p.x-CX,dy=p.y-CY,r=Math.hypot(dx,dy);if(r<RL*0.9||r>232)return;var a=Math.atan2(dy,dx);
    var E=st.pw*st.dur/2000,pp=Math.max(0,Math.min(0.92,(E-c.thr)/450+0.08*(E>c.thr-150)));var pop=rnd(S)<pp;
    var prev=st.apps[st.apps.length-1];if(prev&&prev.pop&&st.pw>=prev.pw)st.ign++;st.apps.push({a:a,r:r,pw:st.pw,dur:st.dur,pop:pop});
    log.innerHTML='Applications: '+st.apps.length+(pop?' · <b style="color:#8E1B1B">Pop!</b> Reduce the power by about 250 mW.':'');S.redraw()};
   pqGo(box,'Assess the treatment',function(){var A=st.apps,n=A.length;if(!n){log.innerHTML='<b>Place some applications first.</b>';return}
    var near=A.filter(function(a){var d=Math.abs(Math.sin(a.a));return d<Math.sin(12*Math.PI/180)}).length;
    var mm=A.map(function(a){return (a.r-RL)/PX});var ant=mm.filter(function(v){return v<0.6}).length,post=mm.filter(function(v){return v>2.2}).length;
    var sec={};A.forEach(function(a){sec[Math.floor(((a.a+2*Math.PI)%(2*Math.PI))/(Math.PI/12))]=1});var ext=Object.keys(sec).length*15;
    var pops=A.filter(function(a){return a.pop}).length,pwOk=A.filter(function(a){return a.pw>=c.pw[0]&&a.pw<=c.pw[1]}).length;
    var rows=[['Applications',pqG(n,n>=c.n[0]&&n<=c.n[1]?true:'warn')+' (aim '+c.n[0]+'–'+c.n[1]+')'],['Extent treated',pqG(ext+'°',ext>=c.ext[0]&&ext<=c.ext[1]?true:'warn')+' (aim '+c.ext[0]+'–'+c.ext[1]+'°)'],
     ['At 3 or 9 o’clock',pqG(near,near?false:true)],['Probe too far forward / too far back',pqG(ant+' / '+post,ant+post?'warn':true)],['Pops',pops+(st.ign?' ('+st.ign+' times the power was not reduced after a pop)':'')],['Applications in the suggested power range',pwOk+' of '+n+' ('+c.pw[0]+'–'+c.pw[1]+' mW)']];
    var m='';if(near)m+='Spare 3 and 9 o’clock, where the long posterior ciliary arteries and nerves run: burns there risk anterior segment ischaemia and pain. ';
    if(ant)m+='Applications placed too far forward burn the cornea and limbus; keep the footplate edge at the limbus. ';if(post)m+='Too far back misses the ciliary body (it lies 0.5 to 3.5 mm behind the limbus). ';
    if(ext>c.ext[1]||n>c.n[1])m+='Too much treatment raises the risk of hypotony and phthisis'+(c.t.indexOf('Seeing')===0?', and of losing vision in this seeing eye':'')+'. ';
    if(ext<c.ext[0]||n<c.n[0])m+='Too little treatment is unlikely to lower the pressure enough. ';if(st.ign)m+='After a pop, lower the power by about 250 mW before the next application. ';
    if(pwOk<n*0.7)m+='Most applications should be in the suggested power range for this eye. ';
    done(near?false:m?'warn':true,pqTable(rows)+(m||'Well judged: the right extent and energy, 3 and 9 o’clock spared, and power titrated to avoid pops.'))})}
  pqRun(root,{cap:'Limbus seen from the front. Each blue mark is one G-probe application; red ones popped.',cases:CASES,draw:draw,hands:{laser:hand}})};
