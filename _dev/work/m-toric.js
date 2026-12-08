 /* ---------- Toric IOL alignment and cyclotorsion ---------- */
 M.toric=function(root){css();
  var CASES=[
   {t:'No torsion',tg:90,cyl:1.5,tau:0,h:'Target axis 90°. Cylinder at the corneal plane 1.50 D. Reference marks were made at 0° and 180° with the patient sitting up.'},
   {t:'Excyclotorsion when lying down',tg:90,cyl:1.5,tau:8,h:'Target axis 90°. Cylinder at the corneal plane 1.50 D. Under the microscope the reference marks no longer sit on the 0–180 line of the microscope.'},
   {t:'Large torsion, oblique target',tg:25,cyl:2.25,tau:-12,h:'Target axis 25°. Cylinder at the corneal plane 2.25 D. Look carefully at where the reference marks are.'},
   {t:'Low cylinder',tg:170,cyl:1.0,tau:5,h:'Target axis 170°. Cylinder at the corneal plane 1.00 D.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,480,440);
  left.appendChild(el('p',{'class':'ss-meta'},'Surgeon’s view. Degrees run anticlockwise from 3 o’clock, as on the planning printout. Blue marks: reference marks made with the patient sitting up. Drag on the image to rotate the IOL.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function n180(a){a=a%180;if(a<0)a+=180;return a}
  function reset(i){S={i:i,c:CASES[i],gauge:0,iol:0,res:null};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel();draw()}
  function reading(){return n180(S.iol-S.gauge)}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   pan.appendChild(el('p',{style:'font-size:14.5px'},'1. Rotate the <b>degree gauge</b> so its 0–180 line passes through the blue reference marks. 2. Rotate the <b>IOL</b> until its axis dots read the target on the gauge. 3. Check.'));
   function ctl(lbl,key,steps){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));steps.forEach(function(d){var b=el('button',{'class':'ss-b',type:'button'},(d>0?'+':'')+d+'°');b.onclick=function(){S[key]=key==='iol'?n180(S[key]+d):S[key]+d;S.res=null;panel();draw()};r.appendChild(b)});pan.appendChild(r)}
   ctl('Degree gauge',"gauge",[-5,-1,1,5]);ctl('IOL',"iol",[-10,-1,1,10]);
   pan.appendChild(el('p',{style:'font-size:15px'},'IOL axis reads <b class="tr-read">'+Math.round(reading())+'°</b> on the gauge · target <b>'+c.tg+'°</b>'));
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check alignment');ck.onclick=check;pan.appendChild(ck);
   if(S.res)pan.appendChild(S.res)}
  function check(){var c=S.c;var trueAxis=n180(S.iol-c.tau);var err=n180(trueAxis-c.tg);if(err>90)err-=180;var ae=Math.abs(err);
   var resid=2*c.cyl*Math.sin(ae*Math.PI/180);var lost=Math.min(100,ae*100/30);
   var gErr=n180(S.gauge-c.tau);if(gErr>90)gErr-=180;
   var cls=ae<=3?'ok':ae<=7?'warn':'no';
   var t='<b>True IOL axis: '+Math.round(trueAxis)+'°</b> (target '+c.tg+'°): off by <b>'+ae.toFixed(0)+'°</b>. Residual cylinder about <b>'+resid.toFixed(2)+' D</b> of the '+c.cyl.toFixed(2)+' D you meant to correct; about '+Math.round(lost)+'% of the toric effect lost.';
   if(Math.abs(gErr)>2)t+=' <br>Your gauge was '+Math.abs(Math.round(gErr))+'° away from the reference marks: the eye had rotated '+Math.abs(c.tau)+'° '+(c.tau>0?'anticlockwise':'clockwise')+' when the patient lay down (cyclotorsion), so aligning to the microscope instead of the marks puts the lens off axis.';
   else if(ae>3)t+=' The gauge was right; the IOL itself was not turned far enough.';
   t+=' Rule of thumb: each degree off axis loses about 3.3% of the effect; at 30° off there is no net correction.';
   S.res=el('div',{'class':'ss-fb '+cls},t);panel();draw(true)}
  function P(r,a){return [240+r*Math.cos(a*Math.PI/180),220-r*Math.sin(a*Math.PI/180)]}
  function draw(showTrue){var x=cv.x,c=S.c;x.clearRect(0,0,480,440);x.fillStyle='#0c0f14';x.fillRect(0,0,480,440);
   x.fillStyle='#e9e4dc';x.beginPath();x.arc(240,220,205,0,2*Math.PI);x.fill();x.fillStyle='#8a6240';x.beginPath();x.arc(240,220,165,0,2*Math.PI);x.fill();
   var gr=x.createRadialGradient(210,190,10,240,220,135);gr.addColorStop(0,'#f08a3c');gr.addColorStop(.75,'#c2461b');gr.addColorStop(1,'#7a2410');x.fillStyle=gr;x.beginPath();x.arc(240,220,135,0,2*Math.PI);x.fill();
   // reference marks (on the eye, rotated by torsion)
   [c.tau,c.tau+180].forEach(function(a){var p1=P(178,a),p2=P(198,a);x.strokeStyle='#2f6bff';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(p1[0],p1[1]);x.lineTo(p2[0],p2[1]);x.stroke()});
   // gauge ticks (rotated by user)
   x.font='11px sans-serif';x.textAlign='center';x.textBaseline='middle';
   for(var a=0;a<360;a+=10){var A=a+S.gauge;var r1=208,r2=a%30===0?222:216;var p1=P(r1,A),p2=P(r2,A);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=a%90===0?2.5:1.2;x.beginPath();x.moveTo(p1[0],p1[1]);x.lineTo(p2[0],p2[1]);x.stroke();
    if(a%30===0&&a<180){var pl=P(232,A);x.fillStyle='#fff';x.fillText(String(a),pl[0],pl[1])}if(a%30===0&&a>=180){var pm=P(232,A);x.fillStyle='rgba(255,255,255,.55)';x.fillText(String(a-180),pm[0],pm[1])}}
   var g0=P(200,S.gauge),g1=P(200,S.gauge+180);x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([5,6]);x.lineWidth=1.2;x.beginPath();x.moveTo(g0[0],g0[1]);x.lineTo(g1[0],g1[1]);x.stroke();x.setLineDash([]);
   // IOL
   x.save();x.translate(240,220);x.rotate(-S.iol*Math.PI/180);x.strokeStyle='#bfe3ff';x.lineWidth=5;x.lineCap='round';
   x.beginPath();x.moveTo(20,-58);x.bezierCurveTo(-40,-120,-120,-80,-118,-12);x.stroke();x.beginPath();x.moveTo(-20,58);x.bezierCurveTo(40,120,120,80,118,12);x.stroke();
   x.fillStyle='rgba(200,235,255,.28)';x.beginPath();x.arc(0,0,62,0,2*Math.PI);x.fill();x.lineWidth=3;x.stroke();
   x.fillStyle='#fff';[-52,-44,-36,36,44,52].forEach(function(d){x.beginPath();x.arc(d,0,3,0,2*Math.PI);x.fill()});x.restore();
   if(showTrue){var t0=P(150,c.tg+c.tau),t1=P(150,c.tg+c.tau+180);x.strokeStyle='#7ee2a8';x.setLineDash([8,6]);x.lineWidth=2;x.beginPath();x.moveTo(t0[0],t0[1]);x.lineTo(t1[0],t1[1]);x.stroke();x.setLineDash([]);x.fillStyle='#7ee2a8';x.textAlign='left';x.fillText('true target axis',14,430)}
   x.textAlign='left'}
  var drag=false;function ang(e){var p=ptr(cv,e);return n180(Math.atan2(220-p.y,p.x-240)*180/Math.PI)}
  cv.c.addEventListener('mousedown',function(e){drag=true;S.iol=Math.round(ang(e));S.res=null;draw();panel()});
  cv.c.addEventListener('touchstart',function(e){drag=true;S.iol=Math.round(ang(e));S.res=null;draw();e.preventDefault()},{passive:false});
  window.addEventListener('mousemove',function(e){if(!drag)return;S.iol=Math.round(ang(e));draw();var b=pan.querySelector('.tr-read');if(b)b.textContent=Math.round(reading())+'°'});
  cv.c.addEventListener('touchmove',function(e){if(!drag)return;S.iol=Math.round(ang(e));draw();var b=pan.querySelector('.tr-read');if(b)b.textContent=Math.round(reading())+'°';e.preventDefault()},{passive:false});
  window.addEventListener('mouseup',function(){if(drag){drag=false;panel()}});window.addEventListener('touchend',function(){if(drag){drag=false;panel()}});
  reset(0)};
