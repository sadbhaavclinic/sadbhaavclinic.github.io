/* RPC Rounds Diagnostics Lab: simulated Hess (Lees screen) charts from a simple muscle model. Teaching simulation only.
   c.u: underaction 0..1 per muscle, keys like 'R_LR', 'L_SO'; c.o: primary overaction; c.mag: degrees per unit (default 12). */
var DXH=(function(){
 var S2=Math.SQRT1_2,M={LR:{a:[1,0],f:[1,0]},MR:{a:[-1,0],f:[-1,0]},SR:{a:[0,1],f:[S2,S2]},IR:{a:[0,-1],f:[S2,-S2]},SO:{a:[0,-1],f:[-S2,-S2]},IO:{a:[0,1],f:[-S2,S2]}},
  Y={LR:'MR',MR:'LR',SR:'IO',IO:'SR',IR:'SO',SO:'IR'};
 function act(eye,m){var d=M[m],s=eye==='L'?-1:1;return{a:[d.a[0]*s,d.a[1]],f:[d.f[0]*s,d.f[1]]}}
 function w(g,f){return Math.max(0,0.35+0.55*(g[0]*f[0]+g[1]*f[1]))}
 function pos(c,eye,g){var mag=c.mag||12,dx=0,dy=0,oth=eye==='R'?'L':'R',U=c.u||{},O=c.o||{};
  Object.keys(M).forEach(function(m){var k=eye+'_'+m,A=act(eye,m),ww=w(g,A.f);if(U[k]){dx-=U[k]*ww*A.a[0]*mag;dy-=U[k]*ww*A.a[1]*mag}if(O[k]){dx+=O[k]*ww*A.a[0]*mag;dy+=O[k]*ww*A.a[1]*mag}
   var k2=oth+'_'+m;if(U[k2]){var ym=Y[m],B=act(eye,ym),w2=w(g,B.f);dx+=U[k2]*w2*B.a[0]*mag*(c.hering||0.5);dy+=U[k2]*w2*B.a[1]*mag*(c.hering||0.5)}});
  var mm=Math.hypot(dx,dy),cap=c.cap||12;if(mm>cap){dx*=cap/mm;dy*=cap/mm}
  if(c.dev&&c.dev[eye]){dx+=c.dev[eye][0];dy+=c.dev[eye][1]}
  return[g[0]*15+dx,g[1]*15+dy]}
 function chart(x,X,Y0,S,c,eye,teach){var sc=S/80,cx=X+S/2,cy=Y0+S/2,P=function(p){return[cx+p[0]*sc,cy-p[1]*sc]};
  x.fillStyle='#fff';x.fillRect(X,Y0,S,S);x.strokeStyle='#e3e9f1';x.lineWidth=1;for(var v=-40;v<=40;v+=5){x.beginPath();x.moveTo(cx+v*sc,Y0);x.lineTo(cx+v*sc,Y0+S);x.stroke();x.beginPath();x.moveTo(X,cy-v*sc);x.lineTo(X+S,cy-v*sc);x.stroke()}
  x.strokeStyle='#9fb3c8';x.beginPath();x.moveTo(cx,Y0);x.lineTo(cx,Y0+S);x.moveTo(X,cy);x.lineTo(X+S,cy);x.stroke();x.strokeStyle='#1b2a3a';x.strokeRect(X,Y0,S,S);
  /* expected squares */
  x.setLineDash([5,4]);x.strokeStyle='#8a96a3';[15,30].forEach(function(q){x.strokeRect(cx-q*sc,cy-q*sc,2*q*sc,2*q*sc)});x.setLineDash([]);
  var ring=function(k){var G=[[-k,k],[0,k],[k,k],[k,0],[k,-k],[0,-k],[-k,-k],[-k,0]];return G.map(function(g){return pos(c,eye,g)})};
  x.save();x.beginPath();x.rect(X,Y0,S,S);x.clip();var col=teach?'#37474f':(eye==='R'?'#b3261e':'#1D4E89');x.strokeStyle=col;x.fillStyle=col;x.lineWidth=2;
  [1,2].forEach(function(k){var R=ring(k);x.beginPath();R.forEach(function(p,i){var q=P(p);if(i)x.lineTo(q[0],q[1]);else x.moveTo(q[0],q[1])});x.closePath();x.stroke();R.forEach(function(p){var q=P(p);x.beginPath();x.arc(q[0],q[1],3.2,0,7);x.fill()})});
  var c0=P(pos(c,eye,[0,0]));x.beginPath();x.arc(c0[0],c0[1],4,0,7);x.fill();x.restore();
  if(teach){/* teaching colours: each muscle's own field (outer ring), arrow from where the eye should be to where it is */
   Object.keys(M).forEach(function(m){var r=role(c,eye,m),f=act(eye,m).f,g=[Math.abs(f[0])>0.1?(f[0]>0?2:-2):0,Math.abs(f[1])>0.1?(f[1]>0?2:-2):0],e=P([g[0]*15,g[1]*15]),a=P(pos(c,eye,g)),col=RC[r];
    if(r!=='ok'&&Math.hypot(a[0]-e[0],a[1]-e[1])>3){x.strokeStyle=col;x.fillStyle=col;x.lineWidth=3;x.beginPath();x.moveTo(e[0],e[1]);x.lineTo(a[0],a[1]);x.stroke();var an=Math.atan2(a[1]-e[1],a[0]-e[0]);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(a[0]-9*Math.cos(an-0.45),a[1]-9*Math.sin(an-0.45));x.lineTo(a[0]-9*Math.cos(an+0.45),a[1]-9*Math.sin(an+0.45));x.closePath();x.fill()}
    var n=Math.hypot(g[0],g[1])||1,lx=e[0]+g[0]/n*30,ly=e[1]-g[1]/n*30+(g[1]===0?22:0);lx=Math.max(X+20,Math.min(X+S-20,lx));ly=Math.max(Y0+12,Math.min(Y0+S-12,ly));
    x.font='bold 12px Arial,sans-serif';var tw=x.measureText(m).width+10;x.fillStyle=r==='ok'?'#eef2f6':col;x.strokeStyle=r==='ok'?'#9fb3c8':col;x.beginPath();x.rect(lx-tw/2,ly-9,tw,18);x.fill();x.stroke();x.fillStyle=r==='ok'?'#5f6b7a':'#fff';x.textAlign='center';x.fillText(m,lx,ly+4);x.textAlign='left'})}
  x.fillStyle='#1b2a3a';x.font='bold 14px Arial,sans-serif';x.fillText(eye==='R'?'Right eye (left eye fixing)':'Left eye (right eye fixing)',X,Y0-10);
  x.font='11px Arial,sans-serif';x.fillStyle='#5f6b7a';x.fillText('Patient\'s left',X+4,cy-4);x.fillText('Patient\'s right',X+S-82,cy-4);x.fillText('Up',cx+4,Y0+14);x.fillText('Down',cx+4,Y0+S-6)}
 /* roles for the teaching colours: under = underacting (weak or restricted), yoke = overacting yoke of an underacting muscle (Hering), over = primary overaction */
 var RC={under:'#d32f2f',yoke:'#ef6c00',over:'#f9a825',ok:'#9fb3c8'};
 function role(c,eye,m){var U=c.u||{},O=c.o||{},oth=eye==='R'?'L':'R';if(U[eye+'_'+m])return'under';if(O[eye+'_'+m])return'over';var ym=Y[m];if(U[oth+'_'+ym]&&(c.hering==null||c.hering>0))return'yoke';return'ok'}
 var N={LR:'lateral rectus',MR:'medial rectus',SR:'superior rectus',IR:'inferior rectus',SO:'superior oblique',IO:'inferior oblique'};
 function legend(c){var L={under:[],yoke:[],over:[]};['R','L'].forEach(function(e){Object.keys(M).forEach(function(m){var r=role(c,e,m);if(L[r])L[r].push((e==='R'?'right ':'left ')+N[m])})});
  var h='';if(L.under.length)h+='<span style="color:'+RC.under+'">■</span> <b>Underacting:</b> '+L.under.join(', ')+'. The field is pulled in where this muscle should move the eye (weak or restricted).<br>';
  if(L.yoke.length)h+='<span style="color:'+RC.yoke+'">■</span> <b>Overacting yoke:</b> '+L.yoke.join(', ')+'. The other eye’s field spreads out in the same direction (Hering’s law).<br>';
  if(L.over.length)h+='<span style="color:'+RC.over+'">■</span> <b>Overacting:</b> '+L.over.join(', ')+'.<br>';
  if(!h)h='All six muscles of each eye are in their expected places: no underaction or overaction.<br>';
  return h+'<span style="color:#5f6b7a">Each label sits in that muscle’s own field of action (as the patient sees it); the arrow runs from where the eye should point to where it does.</span>'}
 var REG=[];
 function toggle(b){var w=b.parentNode,i=+w.getAttribute('data-k'),img=w.querySelector('img'),lg=w.querySelector('.dxh-lg'),on=b.getAttribute('aria-pressed')!=='true';
  if(on&&!img.getAttribute('data-t'))img.setAttribute('data-t',draw(REG[i],true));if(!img.getAttribute('data-p'))img.setAttribute('data-p',img.src);
  img.src=img.getAttribute(on?'data-t':'data-p');b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'Hide teaching colours':'Show teaching colours';lg.style.display=on?'':'none';if(on)lg.innerHTML=legend(REG[i])}
 function render(c){var i=REG.push(c)-1;return'<div data-k="'+i+'"><button type="button" class="dxl-chip" aria-pressed="false" onclick="DXH.toggle(this)" style="margin:8px 8px 0;border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:16px;padding:4px 12px;font-size:13.5px;cursor:pointer">Show teaching colours</button><div class="dxh-lg" style="display:none;font-size:14px;margin:6px 10px;line-height:1.45"></div><img src="'+draw(c,false)+'" alt="Simulated Hess chart" style="display:block;width:100%;min-width:640px;height:auto"></div>'}
 function draw(c,teach){var W=1000,H=560,cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;var x=cv.getContext('2d');x.scale(2,2);x.fillStyle='#fff';x.fillRect(0,0,W,H);
  x.fillStyle='#1b2a3a';x.font='bold 15px Arial,sans-serif';x.fillText('Hess chart (Lees screen) · SIMULATED TEACHING REPORT',16,22);x.font='13px Arial,sans-serif';x.fillStyle='#33414f';x.fillText('Age: '+(c.age||'')+'   Inner field 15°, outer field 30°; dashed squares = expected positions   '+(c.note||''),16,42);
  chart(x,40,84,430,c,'L',teach);chart(x,530,84,430,c,'R',teach);
  x.fillStyle='#8a96a3';x.font='11px Arial,sans-serif';x.fillText('Charts are drawn as the patient sees them. RPC Rounds Diagnostics Lab · simulation for teaching',16,H-10);
  if(teach){x.fillStyle='#1b2a3a';x.font='bold 12px Arial,sans-serif';x.fillText('Teaching colours:',604,H-28);var lx0=712;[['under','underacting'],['yoke','overacting yoke'],['over','overacting']].forEach(function(q){x.fillStyle=RC[q[0]];x.fillRect(lx0,H-38,12,12);x.fillStyle='#33414f';x.font='12px Arial,sans-serif';x.fillText(q[1],lx0+16,H-28);lx0+=26+x.measureText(q[1]).width})}
  return cv.toDataURL('image/png')}
 return{render:render,pos:pos,toggle:toggle,role:role}
})();
if(typeof module!=='undefined')module.exports=DXH;
