 /* ---------- Manual focimeter (lensometer) ---------- */
 M.foci=function(root){css();
  // S, C (minus cyl), A; prism: [dioptres, direction 'in','out','up','down'] for the eye given
  var CASES=[
   {t:'Single vision, sphere',eye:'R',S:-2.00,C:0,A:180,h:'Right lens of a patient’s distance glasses.'},
   {t:'Spherocylinder',eye:'R',S:1.50,C:-1.00,A:90,h:'Right lens of reading glasses.'},
   {t:'Myopic astigmatism',eye:'L',S:-3.25,C:-1.50,A:180,h:'Left lens of a student’s glasses.'},
   {t:'Oblique cylinder',eye:'R',S:2.00,C:-0.75,A:45,h:'Right lens.'},
   {t:'With prism',eye:'L',S:-1.00,C:0,A:180,pr:[2,'out'],h:'Left lens; the prescription includes a prism.'},
   {t:'High cylinder with prism',eye:'R',S:0.50,C:-2.00,A:135,pr:[1,'up'],h:'Right lens from an old prescription.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,420,420);
  left.appendChild(el('p',{'class':'ss-meta'},'View through the eyepiece. Thin lines: the sphere lines; thick lines: the cylinder lines. Rings are 1Δ apart. Back surface of the lens against the lens stop, as for spectacles.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],p:0,ax:90,res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel();draw()}
  function n180(a){a=a%180;if(a<0)a+=180;return a}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   function ctl(lbl,key,steps,fmt){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));steps.forEach(function(d){var b=el('button',{'class':'ss-b',type:'button'},(d>0?'+':'')+d);b.onclick=function(){S[key]=key==='ax'?n180(S[key]+d):Math.round((S[key]+d)*4)/4;draw();v.textContent=fmt(S[key])};r.appendChild(b)});var v=el('span',{'class':'ss-val'},fmt(S[key]));r.appendChild(v);pan.appendChild(r)}
   ctl('Power wheel','p',[-1,-0.25,0.25,1],function(v){return (v>0?'+':'')+v.toFixed(2)+' D'});
   ctl('Axis wheel','ax',[-10,-1,1,10],function(v){return Math.round(v)+'°'});
   pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:8px'},'Record the lens'));
   var r=el('div',{'class':'ss-row'});r.innerHTML='<label>Prescription</label>Sph <input id="fS" type="number" step="0.25" style="width:80px"> Cyl <input id="fC" type="number" step="0.25" style="width:80px"> × <input id="fA" type="number" step="1" min="0" max="180" style="width:70px">';pan.appendChild(r);
   var r2=el('div',{'class':'ss-row'});r2.innerHTML='<label>Prism</label><input id="fP" type="number" step="0.5" min="0" style="width:70px"> Δ base <select id="fB"><option value="">none</option><option value="in">in</option><option value="out">out</option><option value="up">up</option><option value="down">down</option></select>';pan.appendChild(r2);
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check');ck.onclick=check;pan.appendChild(ck);
   if(S.res)pan.appendChild(el('div',null,S.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'Method: rotate the axis wheel until the lines are continuous (not broken). Focus the thin lines: that power is the sphere and the axis reading is the axis. Focus the thick lines: the difference is the cylinder (minus-cylinder form).'))}
  function check(){var c=S.c,q=function(id){return document.getElementById(id).value};var aS=+q('fS'),aC=+q('fC')||0,aA=+q('fA')||0;
   if(aC>0){aS=aS+aC;aC=-aC;aA=n180(aA+90)}
   var okS=Math.abs(aS-c.S)<=0.13,okC=Math.abs(aC-c.C)<=0.13,dA=Math.abs(((aA-c.A)%180+270)%180-90),okA=c.C===0||dA<=3;
   var pd=+q('fP')||0,pb=q('fB');var okP=c.pr?(Math.abs(pd-c.pr[0])<=0.5&&pb===c.pr[1]):(pd===0||!pb);
   var fmt=function(v){return (v>0?'+':'')+v.toFixed(2)};var truth=fmt(c.S)+(c.C?' / '+fmt(c.C)+' × '+c.A:' DS')+(c.pr?', '+c.pr[0]+'Δ base '+c.pr[1]:'');
   var ok=okS&&okC&&okA&&okP;var t=(ok?'<b>Correct.</b> ':'<b>Not quite.</b> ')+'The lens is '+truth+'.';
   if(!okS)t+=' Sphere: focus the thin lines.';if(!okC)t+=' Cylinder: the power at which the thick lines focus minus the sphere.';if(!okA)t+=' Axis: read it when the thin lines are clear and unbroken.';
   if(!okP)t+=' Prism: count the rings from the centre to the target centre; for this '+(c.eye==='R'?'right':'left')+' lens the target has moved towards the '+(c.pr?{'in':'nasal','out':'temporal','up':'top','down':'bottom'}[c.pr[1]]:'centre')+' side.';
   S.res='<div class="ss-fb '+(ok?'ok':'no')+'">'+t+'</div>';panel()}
  function draw(){var x=cv.x,W=420,cx=210,cy=210,c=S.c;x.clearRect(0,0,W,W);x.fillStyle='#020305';x.fillRect(0,0,W,W);
   x.fillStyle='#0d1a10';x.beginPath();x.arc(cx,cy,200,0,2*Math.PI);x.fill();
   // reticle: prism rings and protractor
   x.strokeStyle='rgba(160,200,170,.45)';x.lineWidth=1;for(var k=1;k<=5;k++){x.beginPath();x.arc(cx,cy,k*34,0,2*Math.PI);x.stroke()}
   x.beginPath();x.moveTo(cx-200,cy);x.lineTo(cx+200,cy);x.moveTo(cx,cy-200);x.lineTo(cx,cy+200);x.stroke();
   x.fillStyle='rgba(180,220,190,.8)';x.font='11px sans-serif';for(var k2=1;k2<=5;k2++)x.fillText(k2,cx+k2*34-4,cy-4);
   var nas=c.eye==='R'?'left':'right';x.fillStyle='#ffd27e';x.font='12px sans-serif';x.fillText('N',nas==='left'?12:400,cy+4);x.fillText('T',nas==='left'?400:12,cy+4);
   // target position (prism)
   var ox=0,oy=0;if(c.pr){var d=c.pr[0]*34;var dir=c.pr[1];var nasSign=nas==='left'?-1:1;if(dir==='in')ox=nasSign*d;if(dir==='out')ox=-nasSign*d;if(dir==='up')oy=-d;if(dir==='down')oy=d}
   // blur of each line set
   var axE=S.ax*Math.PI/180;var mis=Math.abs(((S.ax-c.A)%180+270)%180-90);var brk=c.C?Math.sin(2*mis*Math.PI/180)*Math.min(3,Math.abs(c.C))*6:0;
   var bSph=Math.abs(S.p-c.S),bCyl=Math.abs(S.p-(c.S+c.C));if(!c.C)bCyl=bSph;
   function lines(angle,widthBase,blur,n,gap,len,broken){var ux=Math.cos(angle),uy=-Math.sin(angle),vx=-uy,vy=ux;var spread=Math.min(14,blur*9);
    for(var i=-(n-1)/2;i<=(n-1)/2;i++){var mx=cx+ox+vx*i*gap,my=cy+oy+vy*i*gap;
     for(var s=0;s<=4;s++){var a=spread?(0.6/(1+s))*(1/(1+spread*0.15)):1;if(!spread&&s>0)break;x.strokeStyle='rgba(120,255,150,'+a+')';x.lineWidth=widthBase+s*spread*0.5;
      if(broken){[[-len,-6],[6,len]].forEach(function(seg,j){var off=j?broken:-broken;x.beginPath();x.moveTo(mx+ux*seg[0]+vx*off,my+uy*seg[0]+vy*off);x.lineTo(mx+ux*seg[1]+vx*off,my+uy*seg[1]+vy*off);x.stroke()})}
      else{x.beginPath();x.moveTo(mx-ux*len,my-uy*len);x.lineTo(mx+ux*len,my+uy*len);x.stroke()}}}}
   // thin sphere lines lie along the axis wheel angle; thick cylinder lines perpendicular
   lines(axE,1.6,bSph,3,9,70,brk>1.5?brk:0);lines(axE+Math.PI/2,5,bCyl,3,16,46,brk>1.5?brk:0);
   x.fillStyle='#cfe8d4';x.font='13px sans-serif';x.fillText('Power '+(S.p>0?'+':'')+S.p.toFixed(2)+' D   Axis '+Math.round(S.ax)+'°',14,412)}
  reset(0)};
