 /* ---------- Stereopsis tests: Titmus, TNO, Lang ---------- */
 var STESTS={
  titmus:{n:'Titmus (Stereo Fly), polarised glasses',p:[['Fly','3000',3000,'wing'],['Animal row A','400',400,4],['Animal row B','200',200,4],['Animal row C','100',100,4],
   ['Circle 1','800',800,4,1],['Circle 2','400',400,4,1],['Circle 3','200',200,4,1],['Circle 4','140',140,4],['Circle 5','100',100,4],['Circle 6','80',80,4],['Circle 7','60',60,4],['Circle 8','50',50,4],['Circle 9','40',40,4]]},
  tno:{n:'TNO, red-green glasses (random dot)',p:[['Plates I–III (screening)','large',1980,'shape'],['Plate V, larger','480',480,'q'],['Plate V, smaller','240',240,'q'],['Plate VI, larger','120',120,'q'],['Plate VI, smaller','60',60,'q'],['Plate VII, larger','30',30,'q'],['Plate VII, smaller','15',15,'q']]},
  lang1:{n:'Lang I, no glasses (random dot with cylinder gratings)',p:[['Cat','1200',1200,'pic'],['Star','960',960,'pic'],['Car','550',550,'pic']]},
  lang2:{n:'Lang II, no glasses',p:[['Star (seen with one eye too)','—',0,'mono'],['Elephant','600',600,'pic'],['Car','400',400,'pic'],['Moon','200',200,'pic']]}};
 M.stereo=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function plateTable(key,d){var T=STESTS[key];return '<table class="ss-t"><tr><th>Target</th><th>Disparity at 40 cm (″)</th><th>At '+d+' cm (″)</th></tr>'+T.p.map(function(p){return '<tr><td>'+p[0]+'</td><td>'+p[1]+'</td><td>'+(p[2]?Math.round(p[2]*40/d):'—')+'</td></tr>'}).join('')+'</table>'}
  function drawPlate(cv,key,hi){var x=cv.x;clear(cv,'#f3efe6');x.textAlign='center';x.font='12px system-ui,sans-serif';
   if(key==='titmus'){x.fillStyle='#d8d1c0';x.fillRect(16,16,210,288);x.fillStyle='#6b5d3f';x.fillText('Fly (gross stereo)',121,36);
    x.strokeStyle='#4a4031';x.lineWidth=2;x.beginPath();x.ellipse(121,150,16,46,0,0,7);x.stroke();x.beginPath();x.ellipse(80,120,38,18,-0.4,0,7);x.ellipse(162,120,38,18,0.4,0,7);x.stroke();
    x.fillStyle='#d8d1c0';x.fillRect(246,16,218,130);x.fillStyle='#6b5d3f';x.fillText('Animals: one in each row stands out',355,36);
    ['A','B','C'].forEach(function(r,k){x.fillText(r,262,66+k*28);for(var i=0;i<5;i++){x.beginPath();x.arc(290+i*36,62+k*28,9,0,7);x.stroke()}});
    x.fillStyle='#d8d1c0';x.fillRect(246,160,218,144);x.fillStyle='#6b5d3f';x.fillText('Circles 1–9: one of four floats',355,178);
    for(var c=0;c<9;c++){var cx=270+(c%3)*72,cy=204+Math.floor(c/3)*36;x.fillText(c+1,cx-16,cy+4);for(var q=0;q<4;q++){var a=q*Math.PI/2;x.beginPath();x.arc(cx+12+Math.cos(a)*10,cy+Math.sin(a)*10,5,0,7);x.stroke()}}}
   else if(key==='tno'){for(var k=0;k<5000;k++){x.fillStyle=Math.random()<0.5?'rgba(220,40,40,.7)':'rgba(40,160,90,.7)';x.fillRect(Math.random()*480,Math.random()*320,3,3)}
    x.fillStyle='rgba(255,255,255,.85)';x.fillRect(110,120,260,70);x.fillStyle='#333';x.font='14px system-ui,sans-serif';x.fillText('Random red and green dots: shapes and',240,148);x.fillText('a missing sector (V–VII) appear only in 3D',240,170)}
   else{x.fillStyle='#e9e4d8';x.fillRect(60,30,360,260);for(var k2=0;k2<7000;k2++){x.fillStyle='rgba(60,60,60,'+(0.25+Math.random()*0.5)+')';x.fillRect(60+Math.random()*357,30+Math.random()*257,2,2)}
    if(key==='lang2'){x.strokeStyle='#333';x.lineWidth=2;x.beginPath();for(var i=0;i<10;i++){var rr=i%2?12:28,aa=-Math.PI/2+i*Math.PI/5;x.lineTo(240+Math.cos(aa)*rr,160+Math.sin(aa)*rr)}x.closePath();x.stroke()}
    x.fillStyle='rgba(255,255,255,.85)';x.fillRect(110,250,260,30);x.fillStyle='#333';x.fillText(key==='lang2'?'Hidden pictures, plus a star visible with one eye':'Hidden pictures seen only in 3D, no glasses',240,270)}}
  tabs(W,[['Explore the tests',function(p){
    p.appendChild(el('p',null,'Each target has a fixed sideways shift printed on the plate. The angle it makes at the eye (the disparity, in seconds of arc) depends on the distance: hold the book twice as far away and every value halves.'));
    var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,320);
    l.appendChild(el('p',{'class':'ss-meta'},'Schematic plates (original drawings): they show the layout, not a working 3D image.'));
    var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var tsel=select(pan,'Test',Object.keys(STESTS).map(function(k){return [k,STESTS[k].n]}),go);
    var d=slider(pan,'Test distance',25,80,5,40,function(v){return v+' cm'},go);var tb=el('div');pan.appendChild(tb);
    var note=el('div',{'class':'ss-fb info'});pan.appendChild(note);
    var NOTE={titmus:'Fly: gross stereo; animals and circles: finer. The first three circles (800–200″) can be picked out with one eye from the sideways shift, so check: turn the book upside down and a true stereo response reverses (the circle sinks).',
     tno:'No monocular clues at all: a pass is strong evidence of binocular vision. Plate IV tests suppression; V–VII grade the threshold.',
     lang1:'No glasses, so good for toddlers. Watch the child’s eyes move from picture to picture, even if they cannot name them.',
     lang2:'The star is visible with one eye: if the child sees only the star, there is no proven stereopsis.'};
    function go(){drawPlate(cv,tsel.value);tb.innerHTML=plateTable(tsel.value,d.get());note.innerHTML=NOTE[tsel.value]+' Normal adult stereoacuity is about 40–60″; children reach adult levels at about 7–9 years.'}go()}],
   ['Random-dot demo',function(p){
    p.appendChild(el('p',null,'Each eye gets the same random dots, except that a square of dots is shifted sideways in one image. Either image alone shows nothing: only binocular vision reveals the square. If you can free-fuse (cross your eyes until the two images overlap) or have red-cyan glasses, try it.'));
    var wrap=el('div');wrap.style.maxWidth='520px';p.appendChild(wrap);var cv=canvas(wrap,480,240);var pan=el('div',{'class':'ss-panel'});p.appendChild(pan);
    var mode=seg(pan,'Show',[['one','One eye’s image'],['pair','Both images side by side'],['ana','Red-cyan (anaglyph)']],'pair',go);
    var sh=slider(pan,'Sideways shift',0,6,1,3,function(v){return v+' dots'},go);
    var shape=seg(pan,'Hidden shape',[['sq','Square'],['ring','Ring'],['T','Letter T']],'sq',go);
    var seed=12345;var nb=btn('New dots');nb.onclick=function(){seed=Math.floor(Math.random()*1e6)+1;go()};pan.appendChild(nb);
    function inShape(u,v){var s=shape.get();if(s==='sq')return u>0.3&&u<0.7&&v>0.3&&v<0.7;if(s==='ring'){var r=Math.hypot(u-0.5,v-0.5);return r>0.18&&r<0.32}return (v>0.25&&v<0.38&&u>0.25&&u<0.75)||(u>0.43&&u<0.57&&v>=0.38&&v<0.78)}
    function field(S,shift){var n=S,r=seed,a=[],i,j;function R(){r=(r*16807)%2147483647;return r/2147483647}for(i=0;i<n;i++){a[i]=[];for(j=0;j<n;j++)a[i][j]=R()>0.5}
     var b=a.map(function(c){return c.slice()});for(i=0;i<n;i++)for(j=0;j<n;j++){if(inShape(i/n,j/n)){var si=i+shift;b[i][j]=si<n?a[si][j]:R()>0.5}}
     for(i=0;i<n;i++)for(j=0;j<n;j++){if(!inShape(i/n,j/n)&&i>0&&inShape((i-shift)/n,j/n)&&!inShape(i/n,j/n))b[i][j]=R()>0.5}return [a,b]}
    function go(){var x=cv.x,n=72,px=3,F=field(n,sh.get());clear(cv,'#fff');var m=mode.get();
     function put(A,ox,col){x.fillStyle=col;for(var i=0;i<n;i++)for(var j=0;j<n;j++)if(A[i][j])x.fillRect(ox+i*px,12+j*px,px,px)}
     if(m==='one'){put(F[0],132,'#111')}else if(m==='pair'){put(F[1],20,'#111');put(F[0],244,'#111')}
     else{x.globalCompositeOperation='multiply';put(F[0],132,'rgb(255,0,0)');put(F[1],132,'rgb(0,255,255)');x.globalCompositeOperation='source-over'}}
    go()}],
   ['Practise: 7 patients',function(p){
    p.appendChild(el('p',null,'Show each target, listen to the answer, and record the finest level the patient gets right consistently. A patient who is guessing gets about one in four right by chance.'));
    var C=[{t:'Routine school check',h:'Girl, 8; vision 6/6 each eye; straight eyes.',test:['titmus'],th:40,a:0,o:['Normal stereoacuity for age','Reduced: suspect amblyopia','No stereopsis'],e:'40″ on the Titmus circles is normal adult-level stereoacuity.'},
     {t:'Unequal glasses power',h:'Boy, 6; right +0.50 D, left +4.00 D; vision 6/6 right, 6/18 left; eyes straight.',test:['titmus'],th:200,a:1,o:['Normal stereoacuity for age','Reduced stereoacuity, consistent with left anisometropic amblyopia','No stereopsis: must have a large squint'],e:'Reduced stereo (about 200″) with straight eyes and unequal refraction fits anisometropic amblyopia. Stereo often improves with glasses and treatment.'},
     {t:'Small squint suspected',h:'Boy, 7; left eye 6/12; tiny movement on cover test; fused 4 lights at near on Worth.',test:['titmus','tno'],th:400,a:1,o:['Normal stereoacuity','Gross stereopsis only: fits monofixation (microtropia)','No binocular vision at all'],e:'Gross stereopsis (here 400″) with peripheral fusion and a small squint is typical of monofixation syndrome.'},
     {t:'Long-standing inward squint',h:'Woman, 24; constant right esotropia since age 1; never treated.',test:['titmus'],th:0,a:2,o:['Normal stereoacuity','Reduced stereoacuity','No measurable stereopsis'],e:'Infantile-onset constant esotropia usually leaves no measurable stereopsis.'},
     {t:'Clever child',h:'Boy, 9; left eye 6/36 (dense amblyopia); keen to "pass the test". Titmus first, then TNO.',test:['titmus','tno'],th:0,cheat:true,a:2,o:['Stereoacuity 200″','Normal stereoacuity','No true stereopsis: circles 1–3 answered from monocular clues'],e:'He gets circles 1–3 (visible with one eye from the sideways shift) but nothing finer, the answer does not reverse with the book upside down, and he fails the random-dot TNO. Always confirm a Titmus result with a random-dot test or the upside-down check.'},
     {t:'Toddler screen',h:'Girl, 3; parents worried about a squint in photographs; eyes straight on testing.',test:['lang1'],th:550,a:0,o:['Pass: random-dot stereopsis present, which argues against a constant squint','Fail: refer for amblyopia','Test not valid at this age'],e:'Finding all three Lang I pictures (down to 550″) shows random-dot stereopsis: a constant squint is unlikely. Photographs with a wide nasal bridge often suggest a false squint (pseudo-esotropia).'},
     {t:'Pre-school check',h:'Boy, 5; vision 6/6 right, 6/24 left.',test:['lang2'],th:9999,mono:true,a:1,o:['Pass','Only the monocular star seen: no proven stereopsis; refer','Normal for age'],e:'Seeing only the star (visible with one eye) means no random-dot stereopsis was shown. With unequal vision, refer for amblyopia assessment.'}];
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     var log=el('div',{'class':'ss-panel'});
     c.test.forEach(function(k){var T=STESTS[k];var b=el('div',{'class':'ss-panel'});b.style.marginBottom='8px';b.appendChild(el('div',{'class':'ss-h'},T.n));var r=el('div',{'class':'ss-row'});b.appendChild(r);
      T.p.forEach(function(pl){var bt=btn(pl[0]);bt.onclick=function(){var ok,txt;
        if(pl[3]==='mono'){txt='"A star!" (points at it)';}
        else{var sees=c.th>0&&pl[2]>=c.th;var cheat=c.cheat&&pl[4]===1;ok=sees||cheat;
         if(pl[3]==='wing'){txt=ok?'Reaches up and pinches the air above the wing.':'Touches the flat page: "It’s a picture of a fly."'}
         else if(pl[3]==='pic'){txt=ok?'Names it: "'+pl[0].toLowerCase()+'!" and the eyes go straight to it.':'"I can’t see anything", eyes wander over the card.'}
         else if(pl[3]==='shape'){txt=ok?'Names the shapes correctly.':'Cannot see any shapes.'}
         else{var dirs=['top','bottom','left','right'];var right=dirs[(pl[0].length+(pl[2]|0))%4];var g=ok?right:(Math.random()<0.25?right:dirs[(dirs.indexOf(right)+1+Math.floor(Math.random()*3))%4]);
          txt=ok?'"The '+g+' one comes forward." (correct)':'"Maybe the '+g+' one?" ('+(g===right?'correct by chance':'wrong')+')'}}
        log.insertBefore(el('p',{style:'margin:2px 0;font-size:14px'},'<b>'+pl[0]+':</b> '+txt),log.firstChild.nextSibling)};r.appendChild(bt)});
      if(k==='titmus'){var up=btn('Turn the book upside down (circle 2)');up.onclick=function(){var real=c.th>0&&c.th<=400;log.insertBefore(el('p',{style:'margin:2px 0;font-size:14px'},'<b>Upside-down check:</b> '+(real?'"Now the circle goes back into the page."':c.cheat?'"Same one still pops out."':'"They all look flat."')),log.firstChild.nextSibling)};b.appendChild(up)}
      area.appendChild(b)});
     log.appendChild(el('div',{'class':'ss-h'},'Patient’s answers (newest first)'));area.appendChild(log);
     var f=el('div',{'class':'ss-panel'});area.appendChild(f);f.appendChild(el('div',{'class':'ss-h'},'Record and interpret'));
     var vals=[[0,'No stereopsis shown']];c.test.forEach(function(k){STESTS[k].p.forEach(function(pl){if(pl[2]&&!vals.some(function(v){return v[0]===pl[2]}))vals.push([pl[2],pl[2]+'″ ('+pl[0]+')'])})});
     var rs=select(f,'Finest level',vals.sort(function(a,b){return b[0]-a[0]}));var ch=-1,q=el('div',{'class':'ss-opts'});f.appendChild(q);
     c.o.forEach(function(t,k){var b=el('button',{'class':'ss-opt',type:'button'},t);b.onclick=function(){ch=k;[].forEach.call(q.children,function(z){z.style.outline=''});b.style.outline='3px solid #1D4E89'};q.appendChild(b)});
     var res=el('div'),go=btn('Check','pri');f.appendChild(go);f.appendChild(res);
     go.onclick=function(){var want=c.th>2000?0:c.th;var lv=+rs.value===want,dx=ch===c.a;fb(res,lv&&dx?'ok':(lv||dx)?'warn':'no','<b>Level: '+(lv?'✔':'✘ the answer is '+(want?want+'″':'no stereopsis shown'))+'. Interpretation: '+(dx?'✔':'✘')+'.</b> '+c.e)}});
    p.appendChild(area)}]]);
 };
