 /* ---------- Worth four-dot and Bagolini striated glasses ---------- */
 var WCOND=[['bsv','Normal binocular single vision (straight eyes)'],['supL','Left eye suppressed'],['supR','Right eye suppressed'],['alt','Alternating suppression'],
  ['eso','Esotropia with diplopia (normal correspondence)'],['exo','Exotropia with diplopia (normal correspondence)'],['rhyp','Right hypertropia with diplopia'],
  ['harc','Esotropia with harmonious anomalous correspondence (HARC)'],['mono','Monofixation: small left central suppression scotoma']];
 /* state: test 'w'|'b', cond, dev (Δ), dist 'n'|'d', red 'R'|'L'; phase 0/1 for rivalry and alternation */
 function wPercept(st,phase){var c=st.cond,show={R:true,L:true},gapL=false,shift={x:0,y:0},tropia=false;
  if(c==='supL')show.L=false;if(c==='supR')show.R=false;if(c==='alt'){if(phase)show.R=false;else show.L=false}
  var s=Math.min(175,30+st.dev*4.5);if(c==='eso')shift.x=s;if(c==='exo')shift.x=-s;if(c==='rhyp')shift.y=Math.min(120,24+st.dev*5);
  if(c==='harc'||c==='mono')tropia=true;
  if(c==='mono'){if(st.test==='w'&&st.dist==='d')show.L=false;if(st.test==='b')gapL=true}
  return {show:show,shift:shift,gapL:gapL,tropia:tropia}}
 function wDraw(cv,st,phase){var x=cv.x,P=wPercept(st,phase);clear(cv,'#06080b');x.fillStyle='#5f6b7a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Patient’s view',10,18);
  var cx=240,cy=160;
  if(st.test==='w'){var R=st.dist==='n'?62:24,r=st.dist==='n'?14:7;
   x.fillStyle='#8a96a6';x.fillText(st.dist==='n'?'Torch at 33 cm':'Lights at 6 m',10,34);
   var lensR=st.red==='R'?'red':'green';
   function eyeDots(eye){var col=(eye==='R')===(lensR==='red')?'red':'green',o=eye==='R'?P.shift:{x:0,y:0},pts=col==='red'?[[0,-R]]:[[-R,0],[R,0]];pts.push([0,R]);return pts.map(function(p){return {x:cx+p[0]+o.x,y:cy+p[1]+o.y,col:col,white:p[1]===R}})}
   var both=P.show.R&&P.show.L&&!P.shift.x&&!P.shift.y,ds=[];
   if(P.show.R)ds=ds.concat(eyeDots('R'));if(P.show.L)ds=ds.concat(eyeDots('L'));
   ds.forEach(function(d){if(both&&d.white&&d.col!==(phase?'red':'green'))return;var col=d.col==='red'?'rgba(255,40,40,0.95)':'rgba(40,235,90,0.95)';glowDot(x,d.x,d.y,r*0.55,col);x.fillStyle=col;x.beginPath();x.arc(d.x,d.y,r*0.7,0,7);x.fill()})}
  else{x.fillStyle='#8a96a6';x.fillText('Spot light through Bagolini glasses',10,34);
   function streak(eye){var o=eye==='R'?P.shift:{x:0,y:0},a=eye==='R'?-Math.PI/4:Math.PI/4,c=Math.cos(a)*210,s=Math.sin(a)*210,px=cx+o.x,py=cy+o.y;
    x.save();x.strokeStyle='#ffe6b0';x.lineCap='round';
    function seg(t0,t1){x.globalAlpha=0.25;x.lineWidth=7;x.beginPath();x.moveTo(px+c*t0,py+s*t0);x.lineTo(px+c*t1,py+s*t1);x.stroke();x.globalAlpha=0.9;x.lineWidth=2;x.stroke()}
    if(eye==='L'&&P.gapL){seg(-1,-0.16);seg(0.16,1)}else seg(-1,1);x.restore();
    if(st.labels){x.fillStyle='#9fb3c8';x.font='12px system-ui,sans-serif';x.fillText(eye==='R'?'right eye':'left eye',px+c*0.8+(eye==='R'?8:-70),py+s*0.8)}
    glowDot(x,px,py,4,'rgba(255,250,225,0.9)')}
   if(P.show.L)streak('L');if(P.show.R)streak('R')}
  return P}
 function wSay(st,phase){var P=wPercept(st,phase);
  if(st.test==='w'){var redR=st.red==='R';
   if(!P.show.R||!P.show.L){var seen=P.show.R?'R':'L';var red=(seen==='R')===redR;
    if(st.cond==='alt')return 'Sometimes 2 red lights, sometimes 3 green lights: they keep switching.';return red?'I see 2 lights, both red.':'I see 3 lights, all green.'}
   if(P.shift.x||P.shift.y){var redEye=redR?'R':'L',rp=redEye==='R'?P.shift:{x:-P.shift.x,y:-P.shift.y};
    var where=P.shift.y?(rp.y>0?'below':'above'):(rp.x>0?'to the right of':'to the left of');return 'I see 5 lights: 2 red '+where+' 3 green.'}
   return 'I see 4 lights: one red, two green, and the bottom one keeps changing between red and green.'}
  if(!P.show.R||!P.show.L){if(st.cond==='alt')return 'One line, then the other: they keep swapping.';return 'I see one light with only one line through it, running from '+(P.show.R?'lower left to upper right.':'upper left to lower right.')}
  if(P.shift.x||P.shift.y)return 'I see two lights, each with its own line. The lines do not cross at a light.';
  if(P.gapL)return 'A cross, but one line has a small gap near the light.';return 'A perfect cross (X) with the light in the middle.'}
 function wExplain(st){var c=st.cond,redR=st.red==='R',t='';
  var map={bsv:'Fusion with normal binocular single vision.',supL:'Left eye suppression (typical of left amblyopia or a left squint).',supR:'Right eye suppression.',alt:'Alternating suppression: each eye takes its turn, usually with equal vision (alternating squint).',
   eso:'Uncrossed diplopia: each eye’s image appears on its own side. That means an esodeviation (for example a sixth nerve palsy).',exo:'Crossed diplopia: each eye’s image appears on the opposite side. That means an exodeviation.',
   rhyp:'Vertical diplopia: the higher eye sees its image lower. The right eye’s lights are lower, so this is a right hyperdeviation.',
   harc:'The patient fuses (4 lights, or a cross) although the cover test shows a manifest esotropia: harmonious anomalous retinal correspondence.',
   mono:'Monofixation (microtropia): the small left central scotoma swallows the distance dots (2 red at 6 m with red over the right eye) but not the larger near pattern (4 lights at 33 cm). With Bagolini, a gap in the left streak.'};
  t=map[c];if(st.test==='w'&&!redR)t+=' <b>Note:</b> the red lens is over the left eye here, so swap the usual rules (red lights now belong to the left eye).';
  if(st.test==='w')t+=' At 33 cm the four dots fall about 6° apart on the retina (peripheral fusion); at 6 m only about 1.25° (central fusion).';
  return t}
 M.worth=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  tabs(W,[['Explore Worth 4-dot and Bagolini',function(p){
    p.appendChild(el('p',null,'Choose the patient’s binocular state, then see what they report with each test. Red goggles go over the right eye by convention; try swapping them to see how the reading flips.'));
    var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var left=el('div');wrap.appendChild(left);var cv=canvas(left,480,320);
    var cap=left.appendChild(el('p',{'class':'ss-meta'},'Torch layout in this simulator: red at the top, green at the sides, white at the bottom (layouts vary between makers).'));
    var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var st={test:'w',cond:'bsv',dev:15,dist:'n',red:'R',labels:true};
    var t1=seg(pan,'Test',[['w','Worth 4-dot'],['b','Bagolini glasses']],'w',function(){st.test=t1.get();vis();go()});
    var d1=seg(pan,'Distance',[['n','Near 33 cm'],['d','Distance 6 m']],'n',function(){st.dist=d1.get();go()});
    var r1=seg(pan,'Red lens over',[['R','Right eye'],['L','Left eye']],'R',function(){st.red=r1.get();go()});
    var lb=seg(pan,'Label streaks',[[true,'Show'],[false,'Hide']],true,function(){st.labels=lb.get();go()});
    var cs=select(pan,'Patient',WCOND,function(){st.cond=cs.value;vis();go()});
    var dv=slider(pan,'Deviation',4,30,1,15,function(v){return v+'Δ'},function(){st.dev=dv.get();go()});
    var say=el('div',{'class':'ss-say'});pan.appendChild(say);var ex=el('div',{'class':'ss-fb info'});pan.appendChild(ex);
    function vis(){d1.row.style.display=r1.row.style.display=st.test==='w'?'':'none';lb.row.style.display=st.test==='b'?'':'none';cap.style.display=st.test==='w'?'':'none';if(dv)dv.row.style.display=/eso|exo|rhyp/.test(st.cond)?'':'none'}
    var ph=0;function go(){wDraw(cv,st,ph);say.textContent=wSay(st,ph);ex.innerHTML='<b>What it means:</b> '+wExplain(st)}
    vis();go();var iv=setInterval(function(){if(!document.body.contains(cv.c)){clearInterval(iv);return}if(cv.c.offsetParent===null)return;ph=1-ph;wDraw(cv,st,ph);if(st.cond==='alt')say.textContent=wSay(st,ph)},st.cond==='alt'?1400:900)}],
   ['Practise: read 12 results',function(p){
    p.appendChild(el('p',null,'Each picture is what the patient sees. Interpret it.'));
    function Q(st,h,q,o,a,e){st.dev=st.dev||14;st.labels=st.labels==null?true:st.labels;return {q:h+' '+q,o:o,a:a,e:e,draw:function(cv){wDraw(cv,st,1)}}}
    var WO=['Fusion (normal binocular single vision)','Left eye suppression','Right eye suppression','Uncrossed diplopia: esodeviation','Crossed diplopia: exodeviation','Right hyperdeviation'];
    quiz(p,[
     Q({test:'w',cond:'supL',dist:'n',red:'R'},'Boy, 6, with left amblyopia. Red goggle over the right eye, torch at 33 cm.','What does this mean?',WO,1,'Two red lights: only the right eye (red lens) is seeing. The left eye is suppressed.'),
     Q({test:'w',cond:'supR',dist:'n',red:'R'},'Woman, 40, right eye turned in since childhood. Red over the right eye.','What does this mean?',WO,2,'Three green lights: only the left eye (green lens) is seeing; the right eye is suppressed.'),
     Q({test:'w',cond:'eso',dist:'d',red:'R',dev:14},'Man, 58, diabetic, new horizontal double vision at distance. Red over the right eye, lights at 6 m.','What does this mean?',WO,3,'Red (right eye) lights on the right: each eye’s image is on its own side, uncrossed diplopia, so an esodeviation. Check abduction: sixth nerve palsy is likely.'),
     Q({test:'w',cond:'exo',dist:'n',red:'R',dev:16},'Girl, 14, intermittent exotropia that has become constant. Red over the right eye.','What does this mean?',WO,4,'Red lights on the left: crossed diplopia, exodeviation.'),
     Q({test:'w',cond:'exo',dist:'n',red:'L',dev:16},'The technician put the goggles on with the red lens over the LEFT eye. The red lights are on the right.','What does this mean?',WO,4,'Red now belongs to the left eye. The left eye’s image is on the right side: crossed diplopia, exodeviation. Always check which eye has the red lens.'),
     Q({test:'w',cond:'rhyp',dist:'n',red:'R',dev:8},'Man, 45, vertical double vision after a head injury. Red over the right eye.','What does this mean?',WO,5,'The red (right eye) lights are lower. The higher eye sees its image lower: right hyperdeviation.'),
     Q({test:'w',cond:'mono',dist:'d',red:'R'},'Boy, 7, eyes look straight; vision 6/6 right, 6/12 left. At 33 cm he saw 4 lights. This is at 6 m.','What is the most likely diagnosis?',['Monofixation syndrome (microtropia) with a left central suppression scotoma','Normal binocular single vision','Alternating suppression','Harmonious ARC with a large squint'],0,'Fusion at near but left suppression at distance means peripheral fusion with a central scotoma: monofixation. Confirm with the 4Δ base-out test.'),
     Q({test:'w',cond:'harc',dist:'n',red:'R'},'Woman, 25, constant right esotropia of 20Δ since age 2 on the cover test. Red over the right eye.','What does a 4-light response mean here?',['Harmonious anomalous retinal correspondence','Normal fusion: the squint must be latent','Right eye suppression','Uncrossed diplopia'],0,'Four lights with a manifest squint means the eyes have adapted their correspondence: harmonious ARC. Do not promise fusion after surgery; check for postoperative diplopia risk with prisms first.'),
     Q({test:'b',cond:'bsv'},'Adult, straight eyes, Bagolini glasses.','What does this mean?',['Fusion (normal binocular single vision)','Left eye suppression','Central suppression scotoma','Diplopia'],0,'A symmetrical cross through a single light means fusion. With straight eyes, this is normal binocular single vision.'),
     Q({test:'b',cond:'supL'},'Child with a left esotropia. Bagolini glasses (right eye sees the line from lower left to upper right).','What does this mean?',['Left eye suppression','Right eye suppression','Fusion','Crossed diplopia'],0,'The line from upper left to lower right (the left eye’s) is missing: left eye suppression. If unsure which line is which, cover one eye for a moment.'),
     Q({test:'b',cond:'mono',labels:true},'Boy, 7, small-angle squint suspected. Bagolini glasses.','What does this mean?',['Small central suppression scotoma in the left eye (monofixation)','Normal fusion','Total left suppression','Diplopia'],0,'A gap in one streak near the light means a small central suppression scotoma in that eye, with peripheral fusion: monofixation syndrome.'),
     Q({test:'b',cond:'eso',dev:12},'Man, 62, new double vision. Bagolini glasses.','The right eye’s light and line are to the right. What does this mean?',['Uncrossed diplopia: esodeviation','Crossed diplopia: exodeviation','Fusion','Left suppression'],0,'Each eye’s image on its own side is uncrossed diplopia: esodeviation.')],'Worth and Bagolini drill')}]]);
 };
