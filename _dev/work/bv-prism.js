 /* ---------- Prisms: what they do, prescribing for diplopia, decentration ---------- */
 M.prism=function(root){css();var W=el('div',{'class':'ss'});root.appendChild(W);
  function baseTxt(h,v){var p=[];if(h)p.push(Math.abs(h)+'Δ base '+(h>0?'out':'in'));if(v)p.push(Math.abs(v)+'Δ base '+(v>0?'up':'down'));return p.length?p.join(', '):'no prism'}
  function oblique(h,v){if(!h&&!v)return '';var m=Math.hypot(h,v),a=Math.round(Math.atan2(Math.abs(v),Math.abs(h))*180/Math.PI);return ' (one prism of '+m.toFixed(1)+'Δ, base '+(v?(v>0?'up':'down'):'')+(h&&v?' and ':'')+(h?(h>0?'out':'in'):'')+(h&&v?', '+a+'° from horizontal':'')+')'}
  tabs(W,[['What a prism does',function(p){
    p.appendChild(el('p',null,'A prism bends light towards its base, so the object appears displaced towards the apex, and the eye turns towards the apex to look at it. 1Δ moves the image 1 cm at 1 m.'));
    var wrap=el('div',{'class':'ss-wrap'});p.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,320);var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);
    var b=seg(pan,'Base',[['up','Up'],['down','Down'],['in','In (to the nose)'],['out','Out (to the temple)']],'up',go);var pw=slider(pan,'Power',0,20,1,6,function(v){return v+'Δ'},go);var dd=slider(pan,'Object distance',0.5,6,0.5,1,function(v){return v+' m'},go);
    var say=el('div',{'class':'ss-fb info'});pan.appendChild(say);
    function go(){var x=cv.x,P=pw.get(),D=dd.get(),bs=b.get();clear(cv,'#f4f6f9');x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText('Patient’s right eye, seen from in front (nose to your right)',10,18);
     var ex=150,ey=170;x.fillStyle='#fff';x.beginPath();x.ellipse(ex,ey,52,26,0,0,7);x.fill();x.strokeStyle='#8a6a4f';x.stroke();
     var dir={up:[0,-1],down:[0,1],'in':[1,0],out:[-1,0]}[bs];// base direction on screen
     var mv=Math.min(16,P*1.2);x.fillStyle='#5a3b1f';x.beginPath();x.arc(ex-dir[0]*mv,ey-dir[1]*mv,14,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(ex-dir[0]*mv,ey-dir[1]*mv,6,0,7);x.fill();
     // prism symbol
     x.save();x.translate(ex,ey);x.rotate(Math.atan2(dir[1],dir[0])-Math.PI/2);x.fillStyle='rgba(120,170,220,.45)';x.strokeStyle='#1D4E89';x.lineWidth=2;x.beginPath();x.moveTo(-46,60);x.lineTo(46,60);x.lineTo(0,-60);x.closePath();x.fill();x.stroke();x.fillStyle='#1D4E89';x.font='bold 12px system-ui';x.textAlign='center';x.fillText('BASE',0,52);x.restore();
     // target and image
     var tx=340,ty=170,s=Math.min(100,P*D*3);x.strokeStyle='#1b2a3a';x.lineWidth=3;x.beginPath();x.moveTo(tx-14,ty);x.lineTo(tx+14,ty);x.moveTo(tx,ty-14);x.lineTo(tx,ty+14);x.stroke();
     x.strokeStyle='rgba(200,40,40,.85)';x.setLineDash([5,4]);var ix=tx-dir[0]*s,iy=ty-dir[1]*s;x.beginPath();x.moveTo(ix-14,iy);x.lineTo(ix+14,iy);x.moveTo(ix,iy-14);x.lineTo(ix,iy+14);x.stroke();x.setLineDash([]);x.lineWidth=1;
     x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.textAlign='center';x.fillText('object',tx,ty+30);x.fillStyle='#b02020';x.fillText('where it appears',ix,iy-22);
     var cm=(P*D).toFixed(1),apex={up:'down',down:'up','in':'out',out:'in'}[bs];
     say.innerHTML='Base '+bs+': the image moves <b>'+apex+'</b> (towards the apex) by '+cm+' cm at '+D+' m, and the eye turns '+apex+' to follow it. '+(bs==='out'?'Base out is used for an <b>esodeviation</b> (and for convergence reserves).':bs==='in'?'Base in is used for an <b>exodeviation</b> (and convergence insufficiency).':bs==='down'?'Base down over the <b>higher</b> eye corrects a hyperdeviation.':'Base up over the <b>lower</b> eye corrects a hyperdeviation.')}
    go()}],
   ['Join the double images',function(p){
    var C=[{t:'Sixth nerve palsy, recovering',h:'Man, 60; right sixth nerve palsy 4 months ago, improving; 10Δ esotropia at distance.',H:10,V:0},
     {t:'Convergence insufficiency',h:'Student, 20; exophoria 12Δ at near with symptoms despite exercises.',H:-8,V:0},
     {t:'Small vertical deviation',h:'Woman, 50; 3Δ right hypertropia from a congenital fourth nerve palsy that has decompensated.',H:0,V:3},
     {t:'Thyroid eye disease',h:'Woman, 45; stable 6Δ left hypertropia (right hypotropia from a tight right inferior rectus) and 4Δ esotropia.',H:4,V:-6},
     {t:'Explore (answer shown)',h:'Set any deviation here.',H:6,V:2,free:true}];
    p.appendChild(el('p',null,'The patient sees double. Add prisms in front of each eye until the images join, then read off the prescription. Splitting the prism equally between the eyes keeps the lenses thinner and lighter.'));
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.h));
     var wrap=el('div',{'class':'ss-wrap'});area.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,280);l.appendChild(el('p',{'class':'ss-meta'},'Patient’s view of a light at 6 m: white = left eye, red = right eye (red filter for the demonstration).'));
     var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var dh,dv;
     if(c.free){dh=slider(pan,'Deviation (horizontal)',-20,20,1,c.H,function(v){return v===0?'none':(v>0?'eso ':'exo ')+Math.abs(v)+'Δ'},go);dv=slider(pan,'Deviation (vertical)',-10,10,1,c.V,function(v){return v===0?'none':(v>0?'R hyper ':'L hyper ')+Math.abs(v)+'Δ'},go)}
     function eyeCtl(n){pan.appendChild(el('div',{'class':'ss-h'},n==='R'?'Right lens':'Left lens'));return {h:slider(pan,'Horizontal',-12,12,0.5,0,function(v){return v===0?'none':Math.abs(v)+'Δ base '+(v>0?'out':'in')},go),v:slider(pan,'Vertical',-8,8,0.5,0,function(v){return v===0?'none':Math.abs(v)+'Δ base '+(v>0?'up':'down')},go)}}
     var R=eyeCtl('R'),Lc=eyeCtl('L');var say=el('div',{'class':'ss-say'});pan.appendChild(say);var rx=el('div',{'class':'ss-fb info'});pan.appendChild(rx);
     function go(){var H=dh?dh.get():c.H,V=dv?dv.get():c.V;var ch=R.h.get()+Lc.h.get(),cv2=-R.v.get()+Lc.v.get();// base down on R (negative) or base up on L corrects R hyper
      var rh=H-ch,rv=V-cv2,x=cv.x;clear(cv,'#06080b');var cx=240,cy=140;var sx=clamp(rh*7,-200,200),sy=clamp(rv*9,-120,120);
      glowDot(x,cx,cy,6,'rgba(255,255,230,.9)');if(Math.abs(rh)>1||Math.abs(rv)>0.5)glowDot(x,cx+sx,cy+sy,6,'rgba(255,40,40,.9)');else{glowDot(x,cx,cy,7,'rgba(255,150,150,.6)')}
      var single=Math.abs(rh)<=1&&Math.abs(rv)<=0.5;
      say.textContent=single?'Now I see one light.':'Two lights: the red one is '+[Math.abs(rh)>1?(rh>0?'to the right':'to the left'):'',Math.abs(rv)>0.5?(rv>0?'below':'above'):''].filter(Boolean).join(' and ')+'.';
      var hR=R.h.get(),vR=R.v.get(),hL=Lc.h.get(),vL=Lc.v.get();var t='<b>Prescription:</b> R '+baseTxt(hR,vR)+oblique(hR,vR)+'; L '+baseTxt(hL,vL)+oblique(hL,vL)+'.';
      var tips=[];if(single){if((hR>0&&hL<0)||(hR<0&&hL>0)||(vR>0&&vL>0)||(vR<0&&vL<0))tips.push('Some prism cancels out between the eyes: base out on one eye and base in on the other (or base up on both) works against itself.');
       if(Math.abs(hR-hL)>1||Math.abs(Math.abs(vR)-Math.abs(vL))>1)tips.push('Consider splitting the prism equally between the eyes.');if(Math.max(Math.abs(hR),Math.abs(hL))>8)tips.push('More than about 8–10Δ per lens is heavy in glass: think of a Fresnel stick-on prism or surgery.');
       if(!tips.length)tips.push('Well balanced. For horizontal deviations, many prescribe the least prism that gives comfortable single vision rather than the full measured angle.')}
      rx.innerHTML=t+(single?'<br>'+tips.join(' '):'')}
     go()});p.appendChild(area)}],
   ['Decentration',function(p){
    p.appendChild(el('p',null,'Moving the optical centre away from the pupil creates prism (Prentice’s rule: prism = power × decentration in cm). A plus lens gives base towards the optical centre; a minus lens gives base away from it. For the numbers alone, use the <a href="refraction-calculators.html#prism" style="color:var(--brand-secondary,#1D4E89);text-decoration:underline">Prentice calculator</a>.'));
    var C=[{t:'Plus lens, base in wanted',F:4,want:[-2,0],e:'Right lens +4.00 D; 2Δ base in wanted.'},{t:'Minus lens, base in wanted',F:-5,want:[-2.5,0],e:'Right lens −5.00 D; 2.5Δ base in wanted.'},
     {t:'Base up from a minus lens',F:-4,want:[0,1],e:'Right lens −4.00 D; 1Δ base up wanted.'},{t:'Wrong PD in a high myope',F:-8,want:[0,0],e:'Right lens −8.00 D. The optician centred it 4 mm too far out. Where must the optical centre go to remove the unwanted prism?',start:[-4,0]},
     {t:'Plus lens, base down',F:6,want:[0,-1.5],e:'Right lens +6.00 D; 1.5Δ base down wanted.'}];
    var area=el('div');caseList(p,C,function(c){area.innerHTML='';area.appendChild(el('div',{'class':'ss-case'},'<b>'+c.t+'.</b> '+c.e));
     var wrap=el('div',{'class':'ss-wrap'});area.appendChild(wrap);var l=el('div');wrap.appendChild(l);var cv=canvas(l,480,300);l.appendChild(el('p',{'class':'ss-meta'},'Right spectacle lens seen from in front: the nose is to your right. Cross = pupil; blue dot = optical centre.'));
     var pan=el('div',{'class':'ss-panel'});wrap.appendChild(pan);var st=c.start||[0,0];
     var hx=slider(pan,'Optical centre, sideways',-10,10,0.5,st[0],function(v){return v===0?'on the pupil':Math.abs(v)+' mm '+(v>0?'in (nasal)':'out (temporal)')},go);
     var vy=slider(pan,'Optical centre, up/down',-8,8,0.5,st[1],function(v){return v===0?'on the pupil':Math.abs(v)+' mm '+(v>0?'up':'down')},go);var out=el('div',{'class':'ss-fb info'});pan.appendChild(out);
     function go(){var x=cv.x,F=c.F;clear(cv,'#f4f6f9');var cx=240,cy=150;x.fillStyle='rgba(200,225,245,.8)';x.strokeStyle='#53657a';x.lineWidth=3;x.beginPath();x.ellipse(cx,cy,150,110,0,0,7);x.fill();x.stroke();x.lineWidth=1;
      x.strokeStyle='#1b2a3a';x.beginPath();x.moveTo(cx-12,cy);x.lineTo(cx+12,cy);x.moveTo(cx,cy-12);x.lineTo(cx,cy+12);x.stroke();
      var ox=cx+hx.get()*9,oy=cy-vy.get()*9;x.fillStyle='#1D4E89';x.beginPath();x.arc(ox,oy,6,0,7);x.fill();x.fillStyle='#1b2a3a';x.font='12px system-ui,sans-serif';x.textAlign='center';x.fillText('nasal →',cx+120,cy+130);x.fillText('← temporal',cx-120,cy+130);
      // prism at pupil: plus = base towards OC
      var s=F>0?1:-1,h=s*hx.get()/10*Math.abs(F),v=s*vy.get()/10*Math.abs(F);// h>0 = base in (nasal), v>0 = base up
      var hh=Math.round(h*100)/100,vv=Math.round(v*100)/100;var txt='Prism at the pupil: '+(hh===0&&vv===0?'none':[hh?Math.abs(hh).toFixed(2)+'Δ base '+(hh>0?'in':'out'):'',vv?Math.abs(vv).toFixed(2)+'Δ base '+(vv>0?'up':'down'):''].filter(Boolean).join(', '))+'.';
      var ok=Math.abs(-hh-c.want[0])<0.13&&Math.abs(vv-c.want[1])<0.13;// want[0]: negative = base in
      out.innerHTML=txt+(ok?' <b>✔ Target reached.</b> Decentration = prism ÷ power = '+(Math.hypot(c.want[0],c.want[1])/Math.abs(F)*10).toFixed(1)+' mm.':' Target: '+baseTxt(c.want[0],c.want[1])+'.')}
     go()});p.appendChild(area)}],
   ['Quick drill',function(p){quiz(p,[
    {q:'An esotropic patient needs prism glasses. Which base?',o:['Base out','Base in','Base up','Base down'],a:0,e:'Base out for eso, base in for exo: the apex points the same way as the eye.'},
    {q:'Right hypertropia of 4Δ. Which split is right?',o:['2Δ base down right, 2Δ base up left','2Δ base up right, 2Δ base down left','4Δ base up right','2Δ base down on both'],a:0,e:'Base down over the higher eye, base up over the lower eye.'},
    {q:'A +5.00 D lens is decentred 4 mm in (nasally) from the pupil. What prism does the pupil look through?',o:['2Δ base in','2Δ base out','0.2Δ base in','20Δ base in'],a:0,e:'Prentice: 5 × 0.4 = 2Δ. Plus lens: base towards the optical centre, so base in.'},
    {q:'A −6.00 D lens has its optical centre 3 mm out (temporal). Prism at the pupil?',o:['1.8Δ base in','1.8Δ base out','18Δ base in','0.5Δ base out'],a:0,e:'6 × 0.3 = 1.8Δ. Minus lens: base away from the optical centre, so base in.'},
    {q:'Above about how much prism per lens is a Fresnel prism usually considered?',o:['8–10Δ','1–2Δ','0.5Δ','25Δ'],a:0,e:'Ground-in prism gets thick and heavy beyond about 8–10Δ per lens; Fresnel prisms are thin but blur slightly.'},
    {q:'Which way do the eyes turn behind base-out prisms?',o:['Inwards (converge)','Outwards','Up','They do not move'],a:0,e:'The image moves towards the apex, which points to the nose, so each eye turns in to follow it: base-out prisms make the eyes converge.'},
    {q:'Reading through a point 10 mm below the optical centres of R +2.00 and L −2.00 D. Vertical imbalance?',o:['4Δ','2Δ','0Δ','0.4Δ'],a:0,e:'R: 2 × 1 = 2Δ base up; L: 2 × 1 = 2Δ base down. They add: 4Δ, enough for diplopia in anisometropia. Solutions: slab-off, dissimilar segments or contact lenses.'},
    {q:'1Δ moves the image how far at 6 m?',o:['6 cm','1 cm','0.6 cm','60 cm'],a:0,e:'1 cm per metre, so 6 cm at 6 m.'}],'Prism drill')}]]);
 };
