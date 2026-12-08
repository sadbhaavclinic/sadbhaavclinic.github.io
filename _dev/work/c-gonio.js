 /* ---------- Gonioscopy grading (original drawings) ---------- */
 M.gonio=function(root){css();
  var DEEP=['None (closed)','Schwalbe’s line','Trabecular meshwork','Scleral spur','Ciliary body band'];
  var CASES=[
   {t:'Routine check, myope',gr:4,pig:1,iris:'flat',h:'Age 35, myope, normal pressure.',dx:0,o:['Wide open angle, no abnormality','Angle recession','Primary angle closure','Neovascularisation of the angle'],e:'A wide open angle with all structures to the ciliary body band; light pigment.'},
   {t:'Hyperope, shallow chamber',gr:1,pig:2,iris:'convex',h:'Age 62, hyperope (+3.50 D), shallow peripheral chamber on van Herick.',dx:0,o:['Narrow, occludable angle (primary angle closure suspect): consider laser iridotomy','Wide open angle','Pigment dispersion','Angle recession'],e:'Only Schwalbe’s line is visible over a convex iris: an occludable angle. Indentation shows whether it opens (appositional) or not (synechial).'},
   {t:'Acute red eye, pressure 52',gr:0,pig:2,iris:'convex',pas:1,h:'Age 66, acute painful red eye, fixed mid-dilated pupil; the other eye is narrow.',dx:0,o:['Angle closure with peripheral anterior synechiae','Open angle with high pigment','Angle recession','Normal angle'],e:'No structures visible and tented peripheral anterior synechiae (PAS) over the meshwork: synechial angle closure.'},
   {t:'Moderately narrow',gr:2,pig:2,iris:'convex',h:'Age 55, routine examination.',dx:0,o:['Narrow angle: trabecular meshwork visible, spur hidden','Wide open angle','Closed angle with PAS','Angle neovascularisation'],e:'Shaffer grade 2 (about 20°): meshwork visible but not the scleral spur. Closure is possible; follow up or consider iridotomy depending on other findings.'},
   {t:'Glaucoma with flaky white material',gr:3,pig:3,iris:'flat',sam:1,patchy:1,h:'Age 72, white flaky deposits on the lens capsule; pressure 30.',dx:0,o:['Pseudoexfoliation: patchy heavy pigment and a Sampaolesi line','Pigment dispersion syndrome','Angle recession','Normal angle'],e:'Patchy, heavy meshwork pigment with a wavy pigment line in front of Schwalbe’s line (Sampaolesi line): typical of pseudoexfoliation.'},
   {t:'Young myope, pressure spikes after exercise',gr:4,pig:4,iris:'concave',h:'Age 28, myope; Krukenberg spindle on the cornea; spoke-like iris transillumination.',dx:0,o:['Pigment dispersion: dense, even pigment band and a concave iris','Pseudoexfoliation','Angle closure','Angle recession'],e:'A wide open angle, a concave (backward-bowing) iris and a dense, homogeneous pigmented meshwork: pigment dispersion syndrome.'},
   {t:'Old cricket ball injury',gr:4,pig:1,iris:'flat',rec:1,h:'Age 40, the right eye was hit by a cricket ball years ago; right pressure 28.',dx:0,o:['Angle recession: an abnormally wide ciliary body band','Wide normal angle','Pseudoexfoliation','Neovascularisation'],e:'Compared with the other eye, the ciliary body band is much wider and irregular, with torn iris processes: angle recession. It carries a lifelong glaucoma risk.'},
   {t:'Diabetic, recent vision loss',gr:3,pig:1,iris:'flat',nv:1,h:'Age 59, proliferative diabetic retinopathy; pressure 34.',dx:0,o:['Neovascularisation of the angle crossing the scleral spur','Normal iris processes','Angle recession','Pigment dispersion'],e:'Fine, branching vessels crossing the scleral spur onto the meshwork are new vessels (normal vessels do not cross the spur). Urgent anti-VEGF and panretinal photocoagulation.'},
   {t:'Open angle, normal pigment',gr:3,pig:2,iris:'flat',h:'Age 50, ocular hypertension, open angle on van Herick.',dx:0,o:['Open angle: scleral spur visible','Closed angle','Angle recession','Pigment dispersion'],e:'Shaffer grade 3 (about 20 to 35°): structures to the scleral spur.'}];
  var wrap=el('div',{'class':'ss'});root.appendChild(wrap);var list=el('div',{'class':'ss-list'});wrap.appendChild(list);
  var g=el('div',{'class':'ss-wrap'});wrap.appendChild(g);var left=el('div');g.appendChild(left);var fig=el('div',{'class':'ss-panel',style:'padding:6px'});left.appendChild(fig);
  left.appendChild(el('p',{'class':'ss-meta'},'Original drawings: a cross-section of the angle (top) and the view in a gonioscopy mirror (bottom), cornea at the top and iris at the bottom. Not to scale.'));
  var pan=el('div',{'class':'ss-panel'});g.appendChild(pan);var S;
  CASES.forEach(function(c,i){var b=el('button',{'class':'ss-item',type:'button'},'<b>'+(i+1)+'.</b> '+c.t);b.onclick=function(){reset(i)};list.appendChild(b)});
  function reset(i){S={i:i,c:CASES[i],gr:null,dp:null,dx:null,res:''};[].forEach.call(list.children,function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});fig.innerHTML=draw(S.c);panel()}
  function draw(c){var W=480,s='<svg viewBox="0 0 '+W+' 470" role="img" aria-label="Angle drawings"><rect width="'+W+'" height="470" rx="12" fill="#0c0f14"/>';
   // cross-section
   var ang={4:40,3:28,2:20,1:10,0:2}[c.gr];var ax=110,ay=160;s+='<text x="14" y="22" fill="#c9d4e0" font-size="12">Cross-section</text>';
   s+='<path d="M'+ax+' '+ay+' L470 30" stroke="#9fd3ff" stroke-width="16" opacity=".55"/><text x="360" y="40" fill="#9fd3ff" font-size="12">cornea</text>';
   var irisEnd=[ax+340*Math.cos(ang*Math.PI/180*0)+0,ay];var a2=(Math.atan2(130,360)*180/Math.PI)-ang;var r2=a2*Math.PI/180;
   var ix=ax+360*Math.cos(r2),iy=ay-360*Math.sin(r2);var bow=c.iris==='convex'?-26:c.iris==='concave'?22:0;
   s+='<path d="M'+ax+' '+ay+' Q'+((ax+ix)/2)+' '+((ay+iy)/2+bow)+' '+ix+' '+iy+'" stroke="#8a6240" stroke-width="14" fill="none"/><text x="'+(ix-30)+'" y="'+(iy+28)+'" fill="#d9b48c" font-size="12">iris</text>';
   s+='<text x="'+(ax+26)+'" y="'+(ay-8)+'" fill="#ffcf5a" font-size="13">~'+ang+'°</text><circle cx="'+ax+'" cy="'+ay+'" r="4" fill="#ffcf5a"/>';
   // gonioscopy strip
   var y0=220,H=230;s+='<text x="14" y="'+(y0-6)+'" fill="#c9d4e0" font-size="12">Gonioscopy mirror view</text><rect x="10" y="'+y0+'" width="460" height="'+H+'" rx="8" fill="#a9c7d9"/>';
   var y=y0+70;var bands=[];
   var tmCol=['#d8c2a0','#c9a57c','#9a6c45','#6b4426','#3b2414'][c.pig];
   if(c.sam)s+='<path d="M10 '+(y-8)+' q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#4a2c18" stroke-width="3" fill="none"/>';
   s+='<rect x="10" y="'+y+'" width="460" height="5" fill="#f8f8f2"/>';var ySL=y;y+=5;
   s+='<rect x="10" y="'+y+'" width="460" height="16" fill="#e7dccb"/><rect x="10" y="'+(y+16)+'" width="460" height="22" fill="'+tmCol+'"/>';
   if(c.patchy)for(var k=0;k<16;k++)s+='<ellipse cx="'+(28+k*28)+'" cy="'+(y+27)+'" rx="'+(6+(k*7)%9)+'" ry="5" fill="#2a170a" opacity=".85"/>';
   var yTM=y;y+=38;s+='<rect x="10" y="'+y+'" width="460" height="8" fill="#fbfbf6"/>';var ySS=y;y+=8;
   var cbb=c.rec?70:26;s+='<rect x="10" y="'+y+'" width="460" height="'+cbb+'" fill="#5d5552"/>';if(c.rec)for(var k2=0;k2<9;k2++)s+='<path d="M'+(30+k2*50)+' '+(y+cbb)+' l6 -'+(cbb-10)+'" stroke="#8a6240" stroke-width="3"/>';
   var yCB=y;y+=cbb;
   if(c.nv)[[60,0],[170,1],[300,0],[390,1]].forEach(function(p){var X=p[0];s+='<path d="M'+X+' '+(yCB+cbb)+' q'+(8+p[1]*6)+' -30 -4 -50 t10 -40 q-10 -10 4 -20" stroke="#d01e1e" stroke-width="1.6" fill="none"/>'});
   var irisTop={4:yCB+cbb,3:yCB,2:ySS,1:yTM,0:ySL-2}[c.gr];
   var hump=c.iris==='convex'?-14:c.iris==='concave'?12:0;
   s+='<path d="M10 '+(irisTop+8)+' Q240 '+(irisTop+8+hump)+' 470 '+(irisTop+8)+' L470 '+(y0+H)+' L10 '+(y0+H)+' Z" fill="#7a5536"/>';
   for(var k3=0;k3<24;k3++)s+='<line x1="'+(16+k3*19)+'" y1="'+(irisTop+16)+'" x2="'+(22+k3*19)+'" y2="'+(y0+H-6)+'" stroke="#5e3f27" stroke-width="2"/>';
   if(c.pas)[90,250,380].forEach(function(X){s+='<path d="M'+(X-26)+' '+(irisTop+10)+' L'+X+' '+(yTM+4)+' L'+(X+26)+' '+(irisTop+10)+' Z" fill="#7a5536"/>'});
   s+='<text x="14" y="'+(y0+16)+'" fill="#2f4a5e" font-size="12">cornea</text></svg>';return s}
  function panel(){var c=S.c;pan.innerHTML='<div class="ss-case"><b>'+c.t+'.</b> '+c.h+'</div>';
   function pick(lbl,key,opts,mix){pan.appendChild(el('div',{'class':'ss-h',style:'margin-top:6px'},lbl));var r=el('div',{'class':'ss-row'});var ord=opts.map(function(_,k){return k});if(mix){var rr=(S.i%3)+1;ord=ord.map(function(k){return (k+rr)%opts.length})}
    ord.forEach(function(k){var b=el('button',{'class':'ss-b',type:'button','aria-pressed':S[key]===k?'true':'false'},opts[k]);b.onclick=function(){S[key]=k;panel()};r.appendChild(b)});pan.appendChild(r)}
   pick('Shaffer grade','gr',['0','1','2','3','4']);pick('Deepest structure seen','dp',DEEP);pick('Main finding','dx',c.o,true);
   var ck=el('button',{'class':'ss-b pri',type:'button'},'Check');ck.onclick=check;pan.appendChild(ck);if(S.res)pan.appendChild(el('div',null,S.res));
   pan.appendChild(el('p',{'class':'ss-meta',style:'margin-top:8px'},'Shaffer: 4 = 35–45°, ciliary body band seen; 3 = 20–35°, scleral spur; 2 = about 20°, meshwork; 1 = 10° or less, Schwalbe’s line only; 0 = closed.'))}
  function check(){var c=S.c;if(S.gr===null||S.dp===null||S.dx===null){S.res='<div class="ss-fb warn">Answer all three.</div>';panel();return}
   var okG=S.gr===c.gr,okD=S.dp===c.gr,okX=S.dx===c.dx;var n=okG+okD+okX;
   var t='<b>'+n+' of 3 correct.</b> Shaffer grade '+c.gr+'; deepest structure: '+DEEP[c.gr].toLowerCase()+'. '+c.e;
   S.res='<div class="ss-fb '+(n===3?'ok':n===2?'warn':'no')+'">'+t+'</div>';panel()}
  reset(0)};
