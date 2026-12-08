 /* ---------- Fundus grading: diabetic retinopathy and ROP (original drawings) ---------- */
 M.fundus=function(root){css();
  var DRL=['No retinopathy','Mild non-proliferative','Moderate non-proliferative','Severe non-proliferative','Proliferative','Proliferative with high-risk features'];
  var DME=['No macular oedema','Macular oedema not involving the centre','Centre-involving macular oedema'];
  var ZN=['Zone I','Zone II','Zone III'],ST=['Stage 1','Stage 2','Stage 3','Stage 4A','Stage 4B','Stage 5'],PL=['No plus','Pre-plus','Plus'],TX=['Treat within 48–72 hours (type 1 ROP)','Review weekly (type 2 ROP)','Continue routine screening (every 1–2 weeks as per stage)'];
  var CASES=[
   {k:'dr',t:'Type 2 diabetes, 6 years',h:'Annual screening; vision 6/6.',L:{},dr:0,dme:0,e:'No lesions: no retinopathy. Annual screening.'},
   {k:'dr',t:'Type 2 diabetes, 9 years',h:'Annual screening; vision 6/6.',L:{ma:[3,2,1,2]},dr:1,dme:0,e:'Microaneurysms only: mild non-proliferative retinopathy. Review in about 12 months; optimise glucose and blood pressure.'},
   {k:'dr',t:'Type 1 diabetes, 15 years',h:'Vision 6/9.',L:{ma:[6,5,4,5],hem:[5,6,3,4],cws:2,ex:'ring'},dr:2,dme:1,e:'Microaneurysms, haemorrhages and cotton-wool spots, but fewer than 20 haemorrhages per quadrant and no venous beading or IRMA: moderate non-proliferative. The exudate ring lies outside the centre: oedema not involving the centre. Review in 3 to 6 months; OCT the macula.'},
   {k:'dr',t:'Poorly controlled diabetes',h:'HbA1c 11%; vision 6/12.',L:{ma:[8,8,7,8],hem:[24,23,22,25]},dr:3,dme:0,e:'More than 20 haemorrhages in each of the four quadrants: severe non-proliferative retinopathy by the 4-2-1 rule. Close review (2 to 4 months) or early panretinal photocoagulation, especially if follow-up is unreliable.'},
   {k:'dr',t:'Long-standing diabetes, kidney disease',h:'Vision 6/9.',L:{ma:[6,6,5,5],hem:[8,7,6,6],vb:[1,1,0,0]},dr:3,dme:0,e:'Venous beading in two quadrants: severe non-proliferative retinopathy (the "2" of the 4-2-1 rule).'},
   {k:'dr',t:'New floaters',h:'Vision 6/9; occasional floaters.',L:{ma:[6,6,5,5],hem:[8,8,6,6],nve:1},dr:4,dme:0,e:'New vessels elsewhere without haemorrhage and without large disc vessels: proliferative retinopathy. Panretinal photocoagulation (or anti-VEGF) soon.'},
   {k:'dr',t:'Disc new vessels',h:'Vision 6/12.',L:{ma:[6,6,5,5],hem:[10,9,8,8],nvd:1},dr:5,dme:0,e:'New vessels at the disc of a third of a disc area or more: high-risk proliferative retinopathy (Diabetic Retinopathy Study). Treat promptly with PRP, anti-VEGF or both.'},
   {k:'dr',t:'Sudden shower of floaters',h:'Vision 6/24.',L:{ma:[6,6,5,5],hem:[10,8,8,8],nve:1,pre:1},dr:5,dme:0,e:'New vessels with a preretinal (boat-shaped) haemorrhage: high-risk proliferative retinopathy. Treat promptly.'},
   {k:'dr',t:'Blurred central vision',h:'Vision 6/24; metamorphopsia.',L:{ma:[7,6,6,6],hem:[7,7,5,5],ex:'centre'},dr:2,dme:2,e:'Hard exudates and thickening at the centre of the macula: centre-involving macular oedema, with moderate non-proliferative retinopathy. Anti-VEGF injections are first-line when vision is reduced.'},
   {k:'rop',t:'Born at 27 weeks, 960 g',h:'Postmenstrual age 34 weeks; first screen.',z:1,s:0,p:0,tx:2,e:'A flat white demarcation line in zone II, no plus: stage 1, zone II. Continue screening (every 1 to 2 weeks).'},
   {k:'rop',t:'Born at 26 weeks, 820 g',h:'Postmenstrual age 35 weeks.',z:1,s:1,p:0,tx:2,e:'A raised ridge in zone II without plus: stage 2, zone II. Continue screening closely.'},
   {k:'rop',t:'Born at 25 weeks, 700 g',h:'Postmenstrual age 36 weeks; ridge with tufts.',z:1,s:2,p:2,tx:0,e:'Stage 3 in zone II with plus disease: type 1 ROP (ETROP). Treat within 48 to 72 hours: laser or anti-VEGF.'},
   {k:'rop',t:'Born at 24 weeks, 640 g',h:'Postmenstrual age 33 weeks.',z:0,s:0,p:0,tx:1,e:'Stage 1 in zone I without plus: type 2 ROP. Review at least weekly; it can progress fast.'},
   {k:'rop',t:'Born at 24 weeks, 600 g, unwell',h:'Postmenstrual age 34 weeks; on oxygen.',z:0,s:1,p:2,tx:0,e:'Zone I, any stage, with plus: type 1 ROP. Treat within 48 to 72 hours.'},
   {k:'rop',t:'Born at 26 weeks, 900 g',h:'Postmenstrual age 37 weeks.',z:1,s:2,p:0,tx:1,e:'Stage 3 in zone II without plus: type 2 ROP. Weekly review; treat if plus appears.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var fig=el('div',{'class':'ss-panel',style:'padding:6px'});left.appendChild(fig);
  var cap=el('p',{'class':'ss-meta'});left.appendChild(cap);var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+(c.k==='dr'?'DR: ':'ROP: ')+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function rnd(seed){var s=seed;return function(){s=(s*9301+49297)%233280;return s/233280}}
  function drFig(c,i){var L=c.L,R=rnd(1000+i*17),W=480,H=400,cx=240,cy=200,dx=110;// disc at cx-dx (right eye: disc on the left of the macula as drawn)
   var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Fundus drawing"><rect width="'+W+'" height="'+H+'" rx="12" fill="#050505"/><defs><radialGradient id="fd'+i+'" cx="55%" cy="50%" r="60%"><stop offset="0" stop-color="#e2783e"/><stop offset=".8" stop-color="#b44a22"/><stop offset="1" stop-color="#6e2410"/></radialGradient></defs>';
   s+='<clipPath id="fc'+i+'"><circle cx="'+cx+'" cy="'+cy+'" r="190"/></clipPath><circle cx="'+cx+'" cy="'+cy+'" r="190" fill="url(#fd'+i+')"/><g clip-path="url(#fc'+i+')">';var Dx=cx-dx,Dy=cy;
   // macula
   s+='<circle cx="'+(cx+40)+'" cy="'+cy+'" r="34" fill="#8e2f14" opacity=".55"/><circle cx="'+(cx+40)+'" cy="'+cy+'" r="4" fill="#5c1c0a"/>';
   // vessels: veins thick dark, arteries thin lighter
   function ves(col,w,arr){arr.forEach(function(p){s+='<path d="M'+Dx+' '+Dy+' '+p+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>'})}
   ves('#7d1508',4.5,['C 40 -70, 160 -110, 300 -60'.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)}),'C 40 70, 160 110, 300 60'.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)}),'C -20 -60, -40 -120, -70 -160'.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)}),'C -20 60, -40 120, -70 160'.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)})]);
   ves('#c9361c',2.5,['C 50 -55, 170 -90, 310 -40','C 50 55, 170 90, 310 40','C -30 -50, -60 -100, -90 -140','C -30 50, -60 100, -90 140'].map(function(p){return p.replace(/(-?\d+) (-?\d+)/g,function(m,a,b){return (Dx+ +a)+' '+(Dy+ +b)})}));
   if(L.vb){var BZ=function(p0,p1,p2,p3,u){var m=1-u;return [m*m*m*p0[0]+3*m*m*u*p1[0]+3*m*u*u*p2[0]+u*u*u*p3[0],m*m*m*p0[1]+3*m*m*u*p1[1]+3*m*u*u*p2[1]+u*u*u*p3[1]]};
    var V=[[[40,-70],[160,-110],[300,-60]],[[40,70],[160,110],[300,60]],[[-20,-60],[-40,-120],[-70,-160]],[[-20,60],[-40,120],[-70,160]]];
    [0,1,2,3].forEach(function(q){if(!L.vb[q])return;var v=V[q];for(var k=0;k<7;k++){var u=0.35+k*0.08;var P=BZ([Dx,Dy],[Dx+v[0][0],Dy+v[0][1]],[Dx+v[1][0],Dy+v[1][1]],[Dx+v[2][0],Dy+v[2][1]],u);s+='<ellipse cx="'+P[0]+'" cy="'+P[1]+'" rx="6.5" ry="5" fill="#6a1006"/>'}})}
   // disc
   s+='<circle cx="'+Dx+'" cy="'+Dy+'" r="26" fill="#f3c99a"/><circle cx="'+Dx+'" cy="'+Dy+'" r="10" fill="#fbe7cf"/>';
   if(L.nvd)for(var k=0;k<14;k++){var a=R()*6.28,r1=6+R()*18;s+='<path d="M'+(Dx+Math.cos(a)*r1)+' '+(Dy+Math.sin(a)*r1)+' q'+(R()*14-7)+' '+(R()*14-7)+' '+(R()*20-10)+' '+(R()*20-10)+'" stroke="#e0281a" stroke-width="1.3" fill="none"/>'}
   // quadrant lesions: quadrants ST, IT, SN, IN
   var QC=[[cx+60,cy-100],[cx+60,cy+100],[cx-150,cy-95],[cx-150,cy+95]];
   function scatter(n,q,fn){for(var k=0;k<n;k++){var X=QC[q][0]+(R()-0.5)*150,Y=QC[q][1]+(R()-0.5)*110;var d=Math.hypot(X-cx,Y-cy);if(d>180)continue;if(Math.hypot(X-Dx,Y-Dy)<34)continue;fn(X,Y)}}
   [0,1,2,3].forEach(function(q){if(L.ma)scatter(L.ma[q],q,function(X,Y){s+='<circle cx="'+X+'" cy="'+Y+'" r="1.8" fill="#5a0a02"/>'});
    if(L.hem)scatter(L.hem[q],q,function(X,Y){var r=2.5+R()*4;s+='<circle cx="'+X+'" cy="'+Y+'" r="'+r+'" fill="#6c0c04" opacity=".9"/>'})});
   if(L.cws)for(var k2=0;k2<L.cws;k2++){var X=cx-60+k2*90,Y=cy-70+k2*120;s+='<ellipse cx="'+X+'" cy="'+Y+'" rx="11" ry="7" fill="#f6efe2" opacity=".85"/>'}
   if(L.ex==='ring')for(var k3=0;k3<18;k3++){var a3=-1.2+k3*0.14;s+='<circle cx="'+(cx+40+Math.cos(a3)*70)+'" cy="'+(cy+Math.sin(a3)*70)+'" r="2.6" fill="#f2df7a"/>'}
   if(L.ex==='centre')for(var k4=0;k4<26;k4++){var a4=R()*6.28,r4=4+R()*30;s+='<circle cx="'+(cx+40+Math.cos(a4)*r4)+'" cy="'+(cy+Math.sin(a4)*r4)+'" r="2.6" fill="#f2df7a"/>'}
   if(L.nve)for(var k5=0;k5<12;k5++){var a5=R()*6.28,r5=R()*16;s+='<path d="M'+(cx+120+Math.cos(a5)*r5)+' '+(cy-95+Math.sin(a5)*r5)+' q'+(R()*12-6)+' '+(R()*12-6)+' '+(R()*16-8)+' '+(R()*16-8)+'" stroke="#e0281a" stroke-width="1.3" fill="none"/>'}
   if(L.pre)s+='<path d="M'+(cx+70)+' '+(cy+80)+' q50 -26 100 0 l0 14 q-50 18 -100 0 z" fill="#6c0c04"/>';
   s+='</g><text x="14" y="'+(H-12)+'" fill="#c9d4e0" font-size="12">Left eye (original drawing; not to scale)</text></svg>';return s}
  function ropFig(c,i){var W=480,H=420,cx=240,cy=210,R=190,Dx=cx-40,Dy=cy;var zI=70,zII=150;// radii centred on the disc
   var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="ROP zone diagram"><rect width="'+W+'" height="'+H+'" rx="12" fill="#0c0f14"/>';
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#d88a5a"/>';
   s+='<circle cx="'+Dx+'" cy="'+Dy+'" r="'+zII+'" fill="none" stroke="#fff" stroke-dasharray="6 6" opacity=".7"/><circle cx="'+Dx+'" cy="'+Dy+'" r="'+zI+'" fill="none" stroke="#fff" stroke-dasharray="6 6" opacity=".7"/>';
   s+='<text x="'+(Dx-14)+'" y="'+(Dy-zI+18)+'" fill="#fff" font-size="13" font-weight="700">I</text><text x="'+(Dx-10)+'" y="'+(Dy-zII+20)+'" fill="#fff" font-size="13" font-weight="700">II</text><text x="'+(cx+R-40)+'" y="'+(cy+6)+'" fill="#fff" font-size="13" font-weight="700">III</text>';
   for(var h=1;h<=12;h++){var a=(h*30-90)*Math.PI/180;s+='<text x="'+(cx+Math.cos(a)*(R+12)-5)+'" y="'+(cy+Math.sin(a)*(R+12)+4)+'" fill="#c9d4e0" font-size="11">'+h+'</text>'}
   // vessels (plus = dilated tortuous)
   for(var k=0;k<6;k++){var a2=(k*60+15)*Math.PI/180,len=c.z===0?zI-6:zII*0.85;var w=c.p===2?4:c.p===1?3:2;var amp=c.p===2?10:c.p===1?5:1.5;var d='M'+Dx+' '+Dy;for(var t=1;t<=6;t++){var r=len*t/6;var px=Dx+Math.cos(a2)*r+Math.cos(a2+1.57)*Math.sin(t*2.2)*amp,py=Dy+Math.sin(a2)*r+Math.sin(a2+1.57)*Math.sin(t*2.2)*amp;d+=' L'+px+' '+py}s+='<path d="'+d+'" stroke="#9a1e0e" stroke-width="'+w+'" fill="none"/>'}
   s+='<circle cx="'+Dx+'" cy="'+Dy+'" r="13" fill="#f3d9b5"/>';
   // the ridge at the vascular/avascular junction, temporal clock hours 2–5
   var rr=c.z===0?zI-12:c.z===1?zII-30:zII+20;var a0=-50*Math.PI/180,a1=40*Math.PI/180;
   var sw=[3,7,9,10,10,10][c.s];var col=c.s===0?'#f8f4ee':'#f6d2cf';
   s+='<path d="M'+(Dx+Math.cos(a0)*rr)+' '+(Dy+Math.sin(a0)*rr)+' A'+rr+' '+rr+' 0 0 1 '+(Dx+Math.cos(a1)*rr)+' '+(Dy+Math.sin(a1)*rr)+'" stroke="'+col+'" stroke-width="'+sw+'" fill="none" stroke-linecap="round"/>';
   if(c.s>=2)for(var k2=0;k2<14;k2++){var a3=a0+(a1-a0)*k2/13;s+='<circle cx="'+(Dx+Math.cos(a3)*(rr-9))+'" cy="'+(Dy+Math.sin(a3)*(rr-9))+'" r="4" fill="#e45a5a" opacity=".85"/>'}
   s+='<rect x="'+(Dx+Math.cos(a0)*rr)+'" y="10" width="1" height="1" fill="none"/>';
   s+='<text x="14" y="'+(H-12)+'" fill="#c9d4e0" font-size="12">Left eye, ICROP-style zone diagram (original drawing; not to scale)</text></svg>';return s}
  function reset(i){var c=CASES[i];S={i:i,c:c,a:{},res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});
   fig.innerHTML=c.k==='dr'?drFig(c,i):ropFig(c,i);cap.textContent=c.k==='dr'?'Lesions are drawn larger than life so you can see them. In this left eye the macula is to the right of the disc (temporal).':'Zone I: a circle centred on the disc, radius twice the disc–fovea distance. Zone II: out to the nasal ora serrata. Zone III: the remaining temporal crescent.';panel()}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   function pick(lbl,key,opts){pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:6px'},lbl));var r=el('div',{'class':'ss-row'});opts.forEach(function(o,k){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S.a[key]===k?'true':'false'},o);b.onclick=function(){S.a[key]=k;panel()};r.appendChild(b)});pan.appendChild(r)}
   var Q=c.k==='dr'?[['Retinopathy level','dr',DRL],['Macular oedema','dme',DME]]:[['Zone','z',ZN],['Stage','s',ST],['Plus disease','p',PL],['Decision','tx',TX]];
   Q.forEach(function(q){pick(q[0],q[1],q[2])});
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check');ck.onclick=function(){var miss=Q.filter(function(q){return S.a[q[1]]===undefined});if(miss.length){S.res='<div class="ss-fb warn">Answer every question.</div>';panel();return}
    var n=Q.filter(function(q){return S.a[q[1]]===c[q[1]]}).length;var t='<b>'+n+' of '+Q.length+' correct.</b> '+Q.map(function(q){return q[0]+': '+q[2][c[q[1]]]}).join(' · ')+'. '+c.e;
    S.res='<div class="ss-fb '+(n===Q.length?'ok':n>=Q.length-1?'warn':'no')+'">'+t+'</div>';panel()};pan.appendChild(ck);
   if(S.res)pan.appendChild(el('div',null,S.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},c.k==='dr'?'4-2-1 rule for severe non-proliferative: more than 20 haemorrhages in each of 4 quadrants, or venous beading in 2 or more, or prominent IRMA in 1 or more.':'Type 1 (treat): zone I any stage with plus; zone I stage 3 without plus; zone II stage 2 or 3 with plus. Type 2 (watch weekly): zone I stage 1 or 2 without plus; zone II stage 3 without plus.'))}
  reset(0)};
