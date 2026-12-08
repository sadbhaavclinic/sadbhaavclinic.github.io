 /* ---------- Incision architecture ---------- */
 M.incision=function(root){css();
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);
  var P={loc:'cc',w:2.2,L:2.0,arch:'bi',blade:'sharp',entry:'parallel',site:'temporal'};
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);
  var left=el('div');g.appendChild(left);var fig=el('div',{'class':'ss-panel',style:'padding:6px'});left.appendChild(fig);
  left.appendChild(el('p',{'class':'ss-meta'},'Cross-section through the wound, from outside (left: sclera and limbus) to inside (right: clear cornea). Not to exact scale; thickness exaggerated for clarity.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var ctr=el('div');pan.appendChild(ctr);var out=el('div');pan.appendChild(out);
  function seg(lbl,key,opts){var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,lbl));opts.forEach(function(o){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':String(P[key])===String(o[0])?'true':'false'},o[1]);b.onclick=function(){P[key]=o[0];if(key==='loc'){if(o[0]==='scl'){P.w=6;P.L=3}else if(P.w>3.2){P.w=2.4;P.L=2}}ui()};r.appendChild(b)});ctr.appendChild(r)}
  function ui(){ctr.innerHTML='';
   seg('Location','loc',[['cc','Clear corneal'],['lim','Limbal (near clear)'],['scl','Scleral tunnel (SICS)']]);
   seg('Meridian','site',[['temporal','Temporal'],['superior','Superior']]);
   if(P.loc==='scl')seg('Width','w',[[5.5,'5.5 mm'],[6,'6.0 mm'],[6.5,'6.5 mm'],[7,'7.0 mm']]);
   else seg('Width','w',[[1.8,'1.8'],[2.2,'2.2'],[2.4,'2.4'],[2.8,'2.8'],[3.2,'3.2 mm']]);
   var r=el('div',{'class':'ss-row'});r.appendChild(el('label',null,'Tunnel length'));var i=el('input',{type:'range',min:0.5,max:P.loc==='scl'?4.5:3.5,step:0.25,value:P.L,'aria-label':'Tunnel length'});var v=el('span',{'class':'ss-val'},P.L.toFixed(2)+' mm');
   i.oninput=function(){P.L=+i.value;v.textContent=P.L.toFixed(2)+' mm';calc()};r.appendChild(i);r.appendChild(v);ctr.appendChild(r);
   if(P.loc!=='scl')seg('Architecture','arch',[['uni','Uniplanar'],['bi','Biplanar'],['tri','Triplanar']]);
   seg('Blade','blade',[['sharp','Sharp keratome'],['blunt','Blunt or reused']]);
   seg('Entry into the chamber','entry',[['parallel','Parallel to the iris'],['steep','Steeply downward']]);
   calc()}
  function sia(){var s=P.site==='superior'?1.5:1;var v;if(P.loc==='scl')v=P.site==='superior'?[0.8,1.5]:[0.4,0.9];else{var b={1.8:[0.1,0.3],2.2:[0.2,0.4],2.4:[0.25,0.5],2.8:[0.35,0.7],3.2:[0.5,0.9]}[P.w]||[0.3,0.6];if(P.loc==='lim')b=[b[0]*0.8,b[1]*0.8];v=[b[0]*s,b[1]*s]}return v}
  function badge(c,t){return '<span class="'+(c==='ok'?'ss-good':c==='mid'?'ss-mid':'ss-bad')+'">'+t+'</span>'}
  function calc(){var res=[],L=P.L,W=P.w,ratio=L/W,eff=ratio+(P.arch==='bi'?0.1:P.arch==='tri'?0.15:0);
   var seal,sealT;
   if(P.loc==='scl'){var intoClear=L-1.75;seal=intoClear>=1?'ok':intoClear>=0.5?'mid':'no';sealT=seal==='ok'?'Self-sealing: the internal lip reaches well into clear cornea (a funnel-shaped tunnel).':seal==='mid'?'Borderline: the internal lip barely reaches clear cornea; check at the end and suture if it leaks.':'Will leak: the tunnel does not reach clear cornea. Suture it, and make the tunnel longer next time.'}
   else{seal=(eff>=0.75&&L>=1.5)?'ok':eff>=0.55?'mid':'no';sealT=seal==='ok'?'Self-sealing: the tunnel is about as long as it is wide (a "square" wound), so eye pressure closes it like a valve. Still hydrate the stroma and check.':seal==='mid'?'Borderline: hydrate the stroma at the end and check with dry fluorescein (Seidel test); suture if it leaks.':'Will leak: the tunnel is too short for its width. Place a 10-0 nylon suture. Leaking wounds raise the risk of endophthalmitis.'}
   res.push(['Wound seal',badge(seal,{ok:'Good',mid:'Borderline',no:'Leaks'}[seal]),sealT]);
   var intX=(P.loc==='cc'?0.6:P.loc==='lim'?0:-1.75)+L;// internal opening relative to limbus (mm)
   var pro=P.loc==='scl'?(intX<0.5?'no':intX<1?'mid':'ok'):((intX<0.9||L<1.25||P.entry==='steep'&&L<1.75)?'no':(intX<1.3?'mid':'ok'));
   res.push(['Iris prolapse',badge(pro,{ok:'Low risk',mid:'Some risk',no:'High risk'}[pro]),pro==='ok'?'The internal opening sits well in front of the iris root.':'A short tunnel or an internal opening near the iris root lets the iris come out with every pressure rise. Lengthen the tunnel or make the internal entry more central.']);
   var oar=(P.loc!=='scl'&&L>2.5)||(P.loc==='scl'&&L>4)?'no':(P.loc!=='scl'&&L>2.25?'mid':'ok');
   res.push(['Oar-locking and striae',badge(oar,{ok:'None',mid:'Mild',no:'Likely'}[oar]),oar==='ok'?'Instruments pivot freely.':'A very long corneal tunnel restricts instrument movement and causes striae that spoil the view; it also stretches Descemet membrane.']);
   var dm=P.blade==='blunt'?'no':P.entry==='steep'?'mid':'ok';
   res.push(['Descemet detachment',badge(dm,{ok:'Low risk',mid:'Some risk',no:'High risk'}[dm]),dm==='ok'?'A sharp blade entering parallel to the iris cuts Descemet cleanly.':(P.blade==='blunt'?'A blunt blade pushes Descemet ahead of it instead of cutting it. ':'')+(P.entry==='steep'?'A steep final entry can strip Descemet; dimple down gently and keep the blade tip parallel to the iris. ':'')+'Small detachments: air or gas tamponade; avoid re-entering the same wound with blunt instruments.']);
   var s=sia();res.push(['Induced astigmatism (typical)','<b>'+s[0].toFixed(2)+' to '+s[1].toFixed(2)+' D</b>','Flattens the incised meridian: a '+P.site+' wound shifts towards '+(P.site==='temporal'?'with-the-rule':'against-the-rule')+'. Typical published ranges; measure your own SIA. Placing the wound on the steep meridian reduces existing astigmatism.']);
   out.innerHTML='<div class="ss-h" style="margin-top:6px">Assessment</div><table class="ss-t">'+res.map(function(r){return '<tr><td style="width:28%"><b>'+r[0]+'</b></td><td style="width:18%">'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</table>';
   draw(intX)}
  function draw(intX){var Wd=500,Hd=230,sx=P.loc==='scl'?62:88,x0=P.loc==='scl'?205:150,top=70,th=55;// px per mm, limbus at x0
   function X(mm){return x0+mm*sx}
   var ext=P.loc==='cc'?0.6:P.loc==='lim'?0:-1.75;
   var s='<svg viewBox="0 0 '+Wd+' '+Hd+'" role="img" aria-label="Wound cross-section"><rect width="'+Wd+'" height="'+Hd+'" fill="#0c0f14" rx="10"/>';
   s+='<rect x="0" y="'+top+'" width="'+X(0)+'" height="'+(th+25)+'" fill="#e9e4dc"/>';
   s+='<rect x="'+X(0)+'" y="'+top+'" width="'+(Wd-X(0))+'" height="'+th+'" fill="#9fd3ff" opacity=".35"/>';
   s+='<line x1="'+X(0)+'" y1="'+(top-12)+'" x2="'+X(0)+'" y2="'+(top+th+40)+'" stroke="#9aa7b6" stroke-dasharray="4 4"/><text x="'+(X(0)-24)+'" y="'+(top-16)+'" fill="#c9d4e0" font-size="12">limbus</text>';
   s+='<text x="10" y="'+(top-16)+'" fill="#c9d4e0" font-size="12">sclera</text><text x="'+(Wd-110)+'" y="'+(top-16)+'" fill="#c9d4e0" font-size="12">clear cornea</text>';
   s+='<rect x="'+(X(-0.3))+'" y="'+(top+th+48)+'" width="'+(X(1.2)-X(-0.3))+'" height="10" fill="#7a5536"/><text x="'+X(1.3)+'" y="'+(top+th+58)+'" fill="#c9d4e0" font-size="12">iris</text>';
   var pts=[];var d=th;
   if(P.loc==='scl'){pts=[[X(ext),top],[X(ext),top+d*0.45],[X(ext+P.L),top+d*0.45],[X(ext+P.L)+12,top+d]]}
   else if(P.arch==='uni'){pts=[[X(ext),top],[X(ext+P.L),top+d]]}
   else if(P.arch==='bi'){pts=[[X(ext),top],[X(ext),top+d*0.5],[X(ext+P.L),top+d]]}
   else{pts=[[X(ext),top],[X(ext),top+d*0.5],[X(ext+P.L*0.8),top+d*0.5],[X(ext+P.L),top+d]]}
   if(P.entry==='steep'){var lp=pts[pts.length-1],pp=pts[pts.length-2];pts[pts.length-1]=[pp[0]+(lp[0]-pp[0])*0.45,lp[1]]}
   s+='<polyline points="'+pts.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="#ffcf5a" stroke-width="4" stroke-linejoin="round"/>';
   var e=pts[pts.length-1];s+='<circle cx="'+e[0]+'" cy="'+e[1]+'" r="5" fill="#ff6b6b"/><text x="'+(e[0]+8)+'" y="'+(e[1]+16)+'" fill="#ffb0b0" font-size="12">internal opening</text>';
   s+='<circle cx="'+pts[0][0]+'" cy="'+pts[0][1]+'" r="5" fill="#7ee2a8"/><text x="'+Math.max(6,pts[0][0]-30)+'" y="'+(top-30)+'" fill="#a8f0c6" font-size="12">external entry</text>';
   s+='<text x="12" y="'+(Hd-12)+'" fill="#c9d4e0" font-size="12">Tunnel '+P.L.toFixed(2)+' mm × width '+P.w+' mm</text></svg>';fig.innerHTML=s}
  ui();
  var Q=[
   {q:'At the end of surgery the 2.8 mm clear corneal wound leaks when you press on the globe. Stromal hydration does not stop it. Next step?',o:['Leave it: it will seal by itself overnight','Place a 10-0 nylon suture','Inject air into the chamber','Increase the eye pressure with more fluid'],a:1,e:'A wound that still leaks after hydration needs a suture. Leaking wounds let surface fluid enter the eye and raise the endophthalmitis risk.'},
   {q:'Which tunnel is most likely to self-seal for a 2.2 mm wound?',o:['0.75 mm uniplanar','1.0 mm uniplanar','2.0 mm biplanar','3.5 mm triplanar'],a:2,e:'A tunnel roughly as long as it is wide (a "square" wound) seals best. 3.5 mm is too long: it causes oar-locking and striae.'},
   {q:'The iris keeps prolapsing through the main wound during phaco. The most likely wound fault is:',o:['A tunnel that is too long','An internal opening too close to the iris root','A side port that is too small','Too much OVD'],a:1,e:'A short tunnel or a posterior (peripheral) internal opening lets the iris escape with every pressure rise. Lower the bottle a little, reposit the iris, and consider a new, better-built wound.'},
   {q:'A patient has 1.25 D of with-the-rule corneal astigmatism (steep at 90°). Where should the main incision go to reduce it?',o:['Temporal','Superior','Inferior temporal','It makes no difference'],a:1,e:'An incision flattens its own meridian. A superior wound flattens the steep vertical meridian. For larger cylinders, use a toric IOL.'},
   {q:'A white membrane is seen hanging from the inner lip of the wound after entry with a reused keratome. What is it?',o:['Anterior capsule','Detached Descemet membrane','Fibrin','Vitreous'],a:1,e:'Blunt blades push Descemet ahead instead of cutting it. Avoid re-entering through it with blunt instruments; air or gas tamponade usually reattaches it.'},
   {q:'In MSICS, where should the internal lip of the scleral tunnel end for a self-sealing wound?',o:['At the limbus','1 to 1.5 mm into clear cornea','In the sclera, 1 mm behind the limbus','At the iris root'],a:1,e:'The tunnel runs from a groove about 1.5 to 2 mm behind the limbus to 1 to 1.5 mm into clear cornea, creating a funnel-shaped self-sealing valve.'}];
  var qd=el('div',{style:'margin-top:14px'});wrap.appendChild(qd);quiz(qd,Q,'Wound drill')};
