 /* ---------- Goldmann applanation tonometry mires ---------- */
 M.applan=function(root){css();
  var CASES=[
   {t:'Routine reading',iop:16,h:'Age 52, routine glaucoma check. Fluorescein and anaesthetic drops in; cobalt blue filter on.'},
   {t:'Thick mires',iop:19,thick:1,h:'Age 61. A generous drop of fluorescein was just instilled.'},
   {t:'Thin mires',iop:22,thin:1,h:'Age 47, dry eye. The fluorescein has nearly gone.'},
   {t:'Uneven semicircles',iop:14,vert:1,h:'Age 38. The two semicircles do not look the same size.'},
   {t:'Pulsating mires',iop:24,pulse:2.2,h:'Age 66, on treatment for glaucoma. The mires move rhythmically with the pulse.'},
   {t:'High astigmatism',iop:18,astig:1,h:'Age 40, keratoconus; corneal astigmatism 4.5 D with the steep meridian at 90°.'},
   {t:'After LASIK',iop:12,cct:470,h:'Age 34, myopic LASIK 5 years ago; central corneal thickness 470 µm.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var cv=canvas(left,420,420);
  left.appendChild(el('p',{'class':'ss-meta'},'The view through the slit lamp eyepiece with the cobalt blue filter. Turn the dial until the inner edges of the two semicircles just touch.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S,t0=performance.now();
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],dial:6,blot:false,add:false,cent:false,rot:false,res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});panel()}
  function err(){var c=S.c;return (c.thick&&!S.blot?3:0)+(c.thin&&!S.add?-2:0)+(c.vert&&!S.cent?2:0)+(c.astig&&!S.rot?-1.5:0)}
  function eff(now){var c=S.c;return c.iop+err()+(c.pulse?c.pulse*Math.sin(2*Math.PI*1.15*(now-t0)/1000):0)}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+(c.cct?' ':'')+'</div>';
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Dial'));var i=el('input',{type:'range',min:0,max:60,step:0.5,value:S.dial,'aria-label':'Tonometer dial'});var v=el('span',{'class':'ss-val'},(S.dial/10).toFixed(2)+' g = '+S.dial+' mmHg');
   i.oninput=function(){S.dial=+i.value;v.textContent=(S.dial/10).toFixed(2)+' g = '+S.dial+' mmHg'};r.appendChild(i);r.appendChild(v);pan.appendChild(r);
   var f=el('div',{'class':'ss-row'});
   [['blot','Blot excess fluorescein'],['add','Add a little fluorescein'],['cent','Re-centre the probe vertically'],['rot','Rotate the prism: red 43° mark to the minus-cylinder axis']].forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S[o[0]]?'true':'false'},o[1]);b.onclick=function(){S[o[0]]=!S[o[0]];S.res='';panel()};f.appendChild(b)});pan.appendChild(f);
   var rr=el('div',{'class':'ss-row'});rr.appendChild(el('label',null,'Your reading'));var n=el('input',{type:'number',min:0,max:60,step:1,id:'apR','aria-label':'Your reading in mmHg',style:'width:90px'});rr.appendChild(n);rr.appendChild(el('span',null,'mmHg'));
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Record');ck.onclick=function(){check(+n.value)};rr.appendChild(ck);pan.appendChild(rr);
   if(S.res)pan.appendChild(el('div',null,S.res))}
  function check(rd){var c=S.c,p=[];if(!rd&&rd!==0){return}
   var probs=[];if(c.thick&&!S.blot)probs.push('the mires were too thick (excess fluorescein makes the reading too high: blot or wait)');
   if(c.thin&&!S.add)probs.push('the mires were too thin (too little fluorescein makes the reading too low)');
   if(c.vert&&!S.cent)probs.push('the semicircles were unequal (the probe was not centred vertically)');
   if(c.astig&&!S.rot)probs.push('with more than 3 D of corneal astigmatism, rotate the prism so the minus-cylinder axis lies at the red 43° mark');
   if(!c.thick&&S.blot||!c.thin&&S.add||!c.vert&&S.cent||!c.astig&&S.rot)p.push('(Some corrections you made were not needed here.)');
   var d=rd-c.iop;var ok=Math.abs(d)<=1&&!probs.length;var t;
   if(ok)t='<b>Accurate.</b> True pressure '+c.iop+' mmHg; you recorded '+rd+'.';
   else t='<b>'+(Math.abs(d)<=1?'Right number, but':'Off by '+Math.abs(d)+' mmHg')+(probs.length?':</b> '+probs.join('; ')+'.':'.</b> Turn the dial until the inner edges just touch'+(c.pulse?', and read at the midpoint of the pulsation.':'.'));
   if(c.pulse&&ok)t+=' Reading at the midpoint of the pulsation is right.';
   if(c.cct)t+=' <br><b>Note:</b> after LASIK the cornea is thinner and weaker, so applanation <b>underestimates</b> the true pressure. No correction formula is reliable enough to adjust the number; record the thickness and consider a less corneal-dependent tonometer.';
   S.res='<div class="ss-fb '+(ok?'ok':'no')+'">'+t+' '+p.join(' ')+'</div>';panel()}
  function draw(now){var x=cv.x,W=420,cx=210,cy=210;x.clearRect(0,0,W,W);x.fillStyle='#03050c';x.fillRect(0,0,W,W);
   var gr=x.createRadialGradient(cx,cy,20,cx,cy,200);gr.addColorStop(0,'#16247a');gr.addColorStop(1,'#050a2a');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,200,0,2*Math.PI);x.fill();
   var c=S.c,D=150,e=Math.max(1,eff(now));var ri=(D/2)*Math.sqrt(Math.max(0,S.dial)/e);
   var k=(c.thick&&!S.blot)?0.32:(c.thin&&!S.add)?0.05:0.13;var th=Math.max(2,ri*k+2);
   var up=(c.vert&&!S.cent)?1.15:1,dn=(c.vert&&!S.cent)?0.86:1,dy=(c.vert&&!S.cent)?14:0;
   x.strokeStyle='#9bff6a';x.shadowColor='#9bff6a';x.shadowBlur=8;
   x.lineWidth=th;x.beginPath();x.arc(cx-D/2,cy-dy,ri*up+th/2,Math.PI,2*Math.PI);x.stroke();
   x.beginPath();x.arc(cx+D/2,cy+dy,ri*dn+th/2,0,Math.PI);x.stroke();x.shadowBlur=0;
   x.strokeStyle='rgba(200,220,255,.25)';x.lineWidth=1;x.beginPath();x.moveTo(cx-190,cy);x.lineTo(cx+190,cy);x.stroke();
   x.fillStyle='#cfe0ff';x.font='13px sans-serif';x.fillText('Dial: '+S.dial+' mmHg',14,410);
   if(c.cct){x.fillText('CCT '+c.cct+' µm',320,410)}}
  function loop(now){if(S)draw(now);requestAnimationFrame(loop)}
  reset(0);requestAnimationFrame(loop)};
