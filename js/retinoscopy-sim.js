/* RPC Rounds Diagnostics Lab: streak retinoscopy simulator (teaching model, not a physical ray trace). */
var RETSIM=(function(){
 var css='.rs{font-size:16px}.rs *{box-sizing:border-box}.rs .rs-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.rs .rs-tabs button{border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:18px;padding:6px 14px;font-size:14px;cursor:pointer}.rs .rs-tabs button[aria-pressed=true]{background:#1D4E89;color:#fff}'
 +'.rs .rs-wrap{display:grid;grid-template-columns:1fr;gap:14px}@media(min-width:900px){.rs .rs-wrap{grid-template-columns:minmax(320px,470px) 1fr}}'
 +'.rs canvas{width:100%;height:auto;border-radius:10px;background:#111;display:block;touch-action:none;cursor:ew-resize}'
 +'.rs .rs-panel{border:1px solid #d5e3f3;border-radius:10px;padding:10px 12px;background:#fff;color:#1b2a3a}.rs .rs-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.rs .rs-row label{font-size:14px;font-weight:600;min-width:118px}.rs-rx{margin:10px 0 6px;padding:10px 12px;border:1px solid #d6e0ec;border-radius:10px;background:#f7faff}.rs-rx-h{font-size:14px;font-weight:700;margin-bottom:6px}.rs-rx-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.rs-rx-f{display:flex;flex-direction:column;gap:3px;margin:0;font-weight:400}.rs-rx-f span{font-size:12.5px;color:#4a5668;font-weight:600}.rs-rx-f input{width:100%;min-width:0;padding:6px 8px;font-size:16px;border:1px solid #b9c6d6;border-radius:6px;background:#fff}.rs-rx-out{margin-top:8px;font-size:15px}.rs-rx-out b{font-size:16px}.rs-rx-note{font-size:12.5px;color:#6b7785;margin-top:2px}'
 +'.rs select,.rs input[type=number]{border:1px solid #c9d6e6;border-radius:6px;padding:4px 6px;font-size:14px;max-width:110px}.rs input[type=range]{flex:1;min-width:140px}'
 +'.rs .rs-b{border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:16px;padding:4px 11px;font-size:13px;cursor:pointer}.rs .rs-b.pri{background:#1D4E89;color:#fff}.rs .rs-b:disabled{opacity:.5;cursor:default}'
 +'.rs .rs-lens{font-size:22px;font-weight:700;color:#1D4E89;min-width:90px;text-align:center}.rs .rs-meta{font-size:13px;color:#5f6b7a}.rs .rs-case{background:#f6f9fd;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:0 8px 8px 0;margin:0 0 8px;font-size:15px}'
 +'.rs .rs-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px;margin:0 0 12px}.rs .rs-item{text-align:left;border:1px solid #d5e3f3;background:#fff;border-radius:8px;padding:7px 10px;font-size:13.5px;cursor:pointer;color:#1b2a3a}.rs .rs-item[aria-current=true]{border-color:#1D4E89;background:#eef4fb}.rs .rs-item small{display:block;color:#5f6b7a;font-size:12px}.rs .rs-item.done{border-color:#1e7a3a}'
 +'.rs table.rs-ws{border-collapse:collapse;font-size:13.5px;margin:6px 0}.rs table.rs-ws td,.rs table.rs-ws th{border:1px solid #d5e3f3;padding:3px 8px}'
 +'.rs .rs-fb{border-radius:8px;padding:8px 12px;margin:8px 0;font-size:14.5px}.rs .rs-fb.ok{background:#eaf6ee;border:1px solid #1e7a3a}.rs .rs-fb.no{background:#fbeceb;border:1px solid #b3261e}.rs .rs-fb.info{background:#f6f9fd;border:1px solid #c9d6e6}'
 +'.rs .rs-opts{display:grid;gap:6px;margin:6px 0}.rs .rs-opt{text-align:left;border:1px solid #c9d6e6;background:#fff;border-radius:8px;padding:7px 12px;font-size:15px;cursor:pointer;color:#1b2a3a}.rs .rs-opt.ok{border-color:#1e7a3a;background:#eaf6ee}.rs .rs-opt.no{border-color:#b3261e;background:#fbeceb}.rs .rs-score{font-size:20px;font-weight:700;color:#1D4E89}'
 +'[data-theme=dark] .rs .rs-panel,[data-theme=dark] .rs .rs-item,[data-theme=dark] .rs .rs-opt{background:#1d2430;color:#e8edf3;border-color:#3a4a5e}[data-theme=dark] .rs .rs-case,[data-theme=dark] .rs .rs-fb.info{background:#1a2230;color:#e8edf3}';
 var WD=[[50,2],[66.7,1.5],[75,1.33],[100,1]];
 // Cases: S, C (minus cylinder), A = true cycloplegic refraction; acc = accommodation exerted without cycloplegia (D)
 var CASES=[
 {t:'Young adult myope',age:24,h:'Distance blur for a year.',S:-2,C:0,A:180,acc:0.25,p:'Against movement without a lens: the far point lies between you and the patient.'},
 {t:'Low myope',age:19,h:'Squints at the board.',S:-0.75,C:0,A:180,acc:0.25,p:'At 66.7 cm a −0.75 D myope still shows with movement: the far point is beyond you.'},
 {t:'High myope',age:28,h:'Thick glasses since school.',S:-8,C:0,A:180,acc:0,p:'Very high errors give a dull, slow, narrow reflex. Start with a strong minus lens to find the reflex.'},
 {t:'Adult hyperope',age:32,h:'Headache after reading.',S:1.5,C:0,A:180,acc:0.75,p:'Without cycloplegia a young hyperope hides part of the error by accommodating (latent hyperopia).'},
 {t:'Child with hyperopia',age:5,h:'Failed school screening.',S:4.5,C:0,A:180,acc:3,cy:1,p:'Without cycloplegia you may find only about +1.5 D. Cycloplegia reveals the full hyperopia.'},
 {t:'Accommodative esotropia',age:4,h:'Inward squint for 6 months, worse for near.',S:5,C:0,A:180,acc:3.5,cy:1,p:'Full cycloplegic hyperopic correction is the treatment. Use atropine or repeated cyclopentolate if needed.'},
 {t:'School myope',age:9,h:'Distance blur; parents myopic.',S:-3,C:0,A:180,acc:1,cy:1,p:'Accommodation during non-cycloplegic retinoscopy makes a child look more myopic, leading to over-minus glasses.'},
 {t:'With-the-rule astigmatism',age:26,h:'Blurred and tired eyes.',S:-0.5,C:-1.5,A:180,acc:0.25,p:'Neutralise each principal meridian with the streak aligned to it, then combine.'},
 {t:'Against-the-rule astigmatism',age:63,h:'Gradual blur, older glasses no longer clear.',S:0.5,C:-1.25,A:90,acc:0,p:'Against-the-rule astigmatism increases with age.'},
 {t:'Oblique astigmatism',age:30,h:'Tilted letters on the chart.',S:-1,C:-1,A:45,acc:0.25,p:'Rotate the streak until the reflex band lines up with it (no break): that is a principal meridian.'},
 {t:'Oblique compound',age:35,h:'Night driving blur.',S:1,C:-2,A:135,acc:0.5,p:'In oblique astigmatism the break and skew are your guides to the axis.'},
 {t:'Mixed astigmatism',age:22,h:'Never seen clearly.',S:1,C:-2.5,A:180,acc:0.5,p:'One meridian shows with movement and the other against at the same lens.'},
 {t:'Child with hyperopic astigmatism',age:6,h:'Rubs eyes, holds books close.',S:3,C:-1.5,A:180,acc:2,cy:1,p:'Treat significant astigmatism and hyperopia early to prevent amblyopia.'},
 {t:'High astigmatism',age:27,h:'Glasses never comfortable.',S:-1,C:-4,A:10,acc:0.25,p:'High astigmatism: check keratometry and topography for keratoconus.'},
 {t:'Aphakia',age:70,h:'Old intracapsular cataract surgery.',S:10,C:-1,A:180,acc:0,p:'Aphakia shows a dull with movement; start with +10 D.'},
 {t:'Pseudophakia, small residual',age:68,h:'Cataract surgery 3 months ago.',S:-0.25,C:-0.75,A:90,acc:0,sp:1,p:'A small pupil narrows the reflex; dilate if the reflex is hard to judge.'},
 {t:'Presbyopic emmetrope',age:55,h:'Needs reading glasses only.',S:0,C:0,A:180,acc:0,p:'An emmetrope is neutral with the working lens alone (+1.50 D at 66.7 cm).'},
 {t:'Anisometropic eye',age:7,h:'Right eye amblyopia found at screening.',S:4,C:0,A:180,acc:2.5,cy:1,p:'Anisometropic amblyopia: full cycloplegic correction, then patching if needed.'},
 {t:'Keratoconus',age:21,h:'Rapidly changing glasses.',S:-3,C:-4,A:40,acc:0.25,sc:1,p:'Scissors reflex: two bands moving apart and together. Refer for topography and consider cross-linking.'},
 {t:'Dense nuclear cataract',age:72,h:'Distance worse, reading without glasses again.',S:-1.5,C:0,A:180,acc:0,du:0.45,p:'Index myopia from nuclear sclerosis; the media opacity dulls the reflex.'},
 {t:'Corneal scar',age:45,h:'Old corneal ulcer.',S:-1,C:-2,A:160,acc:0,du:0.5,sc:1,p:'Irregular reflex from a scar: retinoscopy is only a guide; try a rigid contact lens over-refraction.'},
 {t:'Infant',age:1,h:'Routine check, family history of squint.',S:2,C:0,A:180,acc:2,cy:1,p:'Up to about +2 to +3 D is normal at this age.'},
 {t:'After keratoplasty',age:40,h:'Graft 18 months ago.',S:-2,C:-5,A:70,acc:0,p:'High, often oblique astigmatism after a graft; selective suture removal may help.'},
 {t:'Young emmetrope',age:20,h:'Pre-employment check.',S:0,C:0,A:180,acc:0.5,p:'Neutral with the working lens only: net refraction plano.'},
 {t:'Latent hyperopia',age:22,h:'Asthenopia with computer work.',S:1.75,C:0,A:180,acc:1.25,p:'Fogging or cycloplegia reveals latent hyperopia.'},
 {t:'Elderly myope with against-the-rule',age:66,h:'Old glasses not clear.',S:-1.5,C:-1,A:90,acc:0,p:'Combine the two meridians into sphere and cylinder.'},
 {t:'Anisohyperopic amblyope',age:6,h:'Poor vision one eye.',S:6,C:-1,A:180,acc:2.5,cy:1,p:'High hyperopia with low-grade astigmatism; prescribe the full cycloplegic finding minus a small tonus allowance.'},
 {t:'Low with-the-rule astigmatism',age:18,h:'Mild blur.',S:0,C:-0.75,A:180,acc:0.5,p:'Small cylinders: confirm the axis with the Jackson cross-cylinder.'},
 {t:'Pathological myopia',age:42,h:'Long-standing very high myopia.',S:-14,C:0,A:180,acc:0,du:0.5,p:'Very dull reflex; use a high minus lens. Examine the fundus for myopic maculopathy.'},
 {t:'Hyperope with small pupil',age:74,h:'Pilocarpine user in the past.',S:2,C:-0.5,A:90,acc:0,sp:1,p:'Small pupils make the reflex narrow and hard to judge; move closer or dilate if safe.'},
 {t:'Child myope with astigmatism',age:10,h:'Distance blur.',S:-2.25,C:-1.25,A:180,acc:0.75,cy:1,p:'Cycloplegic refraction prevents over-minus in children.'},
 {t:'Oblique mixed astigmatism',age:29,h:'Ghosting of letters.',S:0.75,C:-1.75,A:30,acc:0.25,p:'Mixed oblique astigmatism: find both principal meridians by aligning the band.'},
 {t:'After LASIK, small regression',age:34,h:'LASIK 6 years ago, slight blur.',S:-0.75,C:-0.5,A:160,acc:0.25,p:'Refraction after refractive surgery may also show irregular reflexes.'},
 {t:'Pseudomyopia (accommodative spasm)',age:16,h:'Myopic glasses from a shop, headaches.',S:0.5,C:0,A:180,acc:2.25,cy:1,p:'Non-cycloplegic retinoscopy suggests myopia; cycloplegia shows mild hyperopia. Do not prescribe minus.'},
 {t:'Diabetic with fluctuating vision',age:51,h:'Sugar recently very high.',S:-1,C:0,A:180,acc:0,p:'Hyperglycaemia can cause a temporary myopic shift; repeat the refraction when glucose is controlled.'},
 {t:'High hyperope adult',age:38,h:'Blur at all distances.',S:6.5,C:-0.75,A:180,acc:1,p:'High hyperopia gives a dull, slow with reflex; start with a strong plus lens.'}
 ];
 function f2(x){var s=(Math.round(x*4)/4).toFixed(2);return x>0.001?'+'+s:(Math.abs(x)<0.001?'0.00':s)}
 function an(x){x=Math.round(x)%180;if(x<=0)x+=180;return x}
 function mer(S,C,A,m){var d=(m-A)*Math.PI/180;return S+C*Math.pow(Math.sin(d),2)}
 function el(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
 function init(root){
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  root.className='rs';
  var tabs=el('div',{'class':'rs-tabs'});var modes=[['case','Neutralise a case'],['judge','Judge the reflex (quick drill)']];
  var body=el('div');root.appendChild(tabs);root.appendChild(body);
  var S={mode:'case',ci:0,wd:1,cyc:'none',th:90,L:0,s:0,auto:false,t:0,rec:[],judge:null,score:{ok:0,n:0}};
  var done={};try{done=JSON.parse(localStorage.getItem('rpc-retsim')||'{}')}catch(e){}
  modes.forEach(function(m){var b=el('button',{type:'button','aria-pressed':m[0]===S.mode},m[1]);b.onclick=function(){S.mode=m[0];[].forEach.call(tabs.children,function(x){x.setAttribute('aria-pressed',x===b)});build()};tabs.appendChild(b)});
  var cv,ctx,raf;
  function cur(){return S.mode==='case'?CASES[S.ci]:S.judge}
  function W(){return WD[S.wd][1]}
  function accNow(k){if(S.cyc!=='none'||!k.acc)return 0;if(k.age>=16&&k.acc<0.75)return 0;var fl=k.age<16?0.25*Math.sin(S.t*1.7):0;return Math.max(0,k.acc*(1+fl))}
  function pupilR(k){var r=k.age>65?0.42:0.55;if(S.cyc!=='none')r=k.sp?0.6:0.82;return r}
  function effE(k){var m=S.th+90;var R=mer(k.S,k.C,k.A,m)-accNow(k);return R-S.L+W()}
  function skew(k){if(Math.abs(k.C)<0.5)return 0;var m=an(S.th+90);var d1=((m-k.A)%180+180)%180;if(d1>90)d1-=180;var d2=d1>0?d1-90:d1+90;var d=Math.abs(d1)<Math.abs(d2)?d1:d2;if(Math.abs(d)<4)return 0;return -Math.sign(d)*Math.min(Math.abs(d)*0.7,28)*Math.min(1,Math.abs(k.C)/1.5)}
  function draw(){
   if(!cv)return;var k=cur();var w=cv.width,h=cv.height,cx=w/2,cy=h/2,R0=h*0.36,Rp=R0*pupilR(k);
   ctx.clearRect(0,0,w,h);ctx.fillStyle='#141414';ctx.fillRect(0,0,w,h);
   // eye: sclera and iris
   ctx.fillStyle='#d9cfc4';ctx.beginPath();ctx.ellipse(cx,cy,R0*2.1,R0*1.15,0,0,7);ctx.fill();
   ctx.fillStyle='#5b3b22';ctx.beginPath();ctx.arc(cx,cy,R0*1.05,0,7);ctx.fill();
   ctx.fillStyle='#000';ctx.beginPath();ctx.arc(cx,cy,Rp,0,7);ctx.fill();
   var th=S.th*Math.PI/180,m=th+Math.PI/2;var nx=Math.cos(m),ny=-Math.sin(m);
   // streak on the face (intercept)
   var so=S.s*R0*1.05;ctx.save();ctx.translate(cx+nx*so,cy+ny*so);ctx.rotate(-th);var g=ctx.createLinearGradient(0,-R0*0.22,0,R0*0.22);g.addColorStop(0,'rgba(255,245,200,0)');g.addColorStop(0.5,'rgba(255,245,200,0.55)');g.addColorStop(1,'rgba(255,245,200,0)');ctx.fillStyle=g;ctx.fillRect(-w,-R0*0.22,2*w,R0*0.44);ctx.restore();
   // reflex in pupil
   var E=effE(k),aE=Math.abs(E),dull=k.du||1,b=Math.max(0.22,1/(1+0.33*aE))*dull;
   ctx.save();ctx.beginPath();ctx.arc(cx,cy,Rp,0,7);ctx.clip();
   ctx.fillStyle='rgba(120,25,10,'+(0.35*dull)+')';ctx.fillRect(0,0,w,h);
   var on=Math.abs(S.s)<1.25;
   if(aE<0.13){if(on){ctx.fillStyle='rgba(255,'+Math.round(120+80*dull)+',60,'+(0.95*dull)+')';ctx.fillRect(0,0,w,h)}}
   else{var v=Math.max(0.35,Math.min(4,1.15/(aE*0.55+0.12)));var hw=Math.max(0.1,Math.min(0.75,0.1+0.6/(1+aE*1.1)));var sk=skew(k)*Math.PI/180;
    var bands=k.sc?[1,-1]:[E>0?1:-1];
    bands.forEach(function(sg,i){var o=sg*S.s*v*(k.sc?0.9:1);if(k.sc)o=(i?1:-1)*Math.abs(S.s)*v*0.6-(i?0.15:-0.15);ctx.save();ctx.translate(cx,cy);ctx.rotate(-(th+sk));var y=-o*Rp;var gg=ctx.createLinearGradient(0,y-hw*Rp,0,y+hw*Rp);var c='255,'+Math.round(110+90*dull)+',50';gg.addColorStop(0,'rgba('+c+',0)');gg.addColorStop(0.5,'rgba('+c+','+b+')');gg.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=gg;ctx.fillRect(-w,y-hw*Rp,2*w,2*hw*Rp);ctx.restore()})}
   ctx.restore();
   ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,Rp,0,7);ctx.stroke();
   ctx.fillStyle='#cfd8e3';ctx.font=(h*0.045)+'px sans-serif';ctx.fillText('Streak '+an(S.th)+'°  ·  testing the '+an(S.th+90)+'° meridian',10,h*0.07);
   if(S.mode==='case'){ctx.fillText('Lens '+f2(S.L)+' D  ·  '+WD[S.wd][0]+' cm',10,h*0.96)}
  }
  function loop(){S.t+=0.03;if(S.auto)S.s=1.5*Math.sin(S.t*1.4);var sl=root.querySelector('#rsS');if(sl&&S.auto)sl.value=S.s;draw();raf=requestAnimationFrame(loop)}
  function canvas(){var c=el('canvas',{width:640,height:420,'aria-label':'Simulated retinoscopy reflex. Move the pointer left and right across the image to sweep the streak.'});
   function mv(ev){var r=c.getBoundingClientRect();var x=(ev.touches?ev.touches[0].clientX:ev.clientX)-r.left;S.auto=false;var ab=root.querySelector('#rsAuto');if(ab)ab.textContent='Auto sweep';S.s=Math.max(-1.8,Math.min(1.8,(x/r.width-0.5)*3.6));var sl=root.querySelector('#rsS');if(sl)sl.value=S.s}
   c.addEventListener('mousemove',mv);c.addEventListener('touchmove',function(e){mv(e);e.preventDefault()},{passive:false});
   cv=c;ctx=c.getContext('2d');return c}
  function ctrl(lbl,html){var r=el('div',{'class':'rs-row'});r.appendChild(el('label',null,lbl));var d=el('span',null,html);while(d.firstChild)r.appendChild(d.firstChild);return r}
  function common(p,withLens){
   p.appendChild(ctrl('Working distance','<select id="rsWD">'+WD.map(function(x,i){return '<option value="'+i+'"'+(i===S.wd?' selected':'')+'>'+x[0]+' cm (working lens +'+x[1].toFixed(2)+' D)</option>'}).join('')+'</select>'));
   if(withLens){
   p.appendChild(ctrl('Cycloplegia','<select id="rsCy"><option value="none">None (undilated)</option><option value="cyc">Cyclopentolate 1%</option><option value="atr">Atropine 1%</option></select>'));
   }
   p.appendChild(ctrl('Streak axis','<input type="range" id="rsTh" min="0" max="180" step="5" value="'+S.th+'" aria-label="Streak orientation"><button type="button" class="rs-b" data-th="90">90°</button><button type="button" class="rs-b" data-th="180">180°</button><span id="rsThV" class="rs-meta">'+an(S.th)+'°</span>'));
   p.appendChild(ctrl('Sweep','<input type="range" id="rsS" min="-1.8" max="1.8" step="0.02" value="0" aria-label="Sweep position"><button type="button" class="rs-b" id="rsAuto">Auto sweep</button>'));
   if(withLens){p.appendChild(ctrl('Trial lens','<button type="button" class="rs-b" data-l="-1">−1.00</button><button type="button" class="rs-b" data-l="-0.25">−0.25</button><span class="rs-lens" id="rsL">'+f2(S.L)+'</span><button type="button" class="rs-b" data-l="0.25">+0.25</button><button type="button" class="rs-b" data-l="1">+1.00</button><button type="button" class="rs-b" data-l="0">0</button>'))}
   p.querySelector('#rsWD').onchange=function(){S.wd=+this.value;if(S.mode==='judge')newJudge()};
   var cy=p.querySelector('#rsCy');if(cy){cy.value=S.cyc;cy.onchange=function(){S.cyc=this.value;info()}}
   var thr=p.querySelector('#rsTh');thr.oninput=function(){S.th=+this.value;p.querySelector('#rsThV').textContent=an(S.th)+'°'};
   [].forEach.call(p.querySelectorAll('[data-th]'),function(b){b.onclick=function(){S.th=+b.getAttribute('data-th');thr.value=S.th%181;p.querySelector('#rsThV').textContent=an(S.th)+'°'}});
   p.querySelector('#rsS').oninput=function(){S.auto=false;S.s=+this.value};
   p.querySelector('#rsAuto').onclick=function(){S.auto=!S.auto;this.textContent=S.auto?'Stop':'Auto sweep'};
   [].forEach.call(p.querySelectorAll('[data-l]'),function(b){b.onclick=function(){var d=+b.getAttribute('data-l');S.L=d===0?0:Math.max(-20,Math.min(20,S.L+d));p.querySelector('#rsL').textContent=f2(S.L)}});
  }
  var infoEl;
  function info(){if(!infoEl)return;var k=cur();var t='';if(S.cyc==='none'&&k.age<40&&k.acc>=0.75)t='Undilated: the pupil is small'+(k.age<16?' and the reflex keeps changing as the child accommodates':'')+'. Results may hide hyperopia or exaggerate myopia.';else if(S.cyc==='none')t='Undilated pupil.';else t=(S.cyc==='atr'?'Atropine':'Cyclopentolate')+': pupil dilated, accommodation relaxed. Enter the full cycloplegic finding; the tonus allowance is a prescribing decision.';infoEl.textContent=t}
  function build(){cancelAnimationFrame(raf);body.innerHTML='';if(S.mode==='case')buildCase();else buildJudge();loop()}
  function buildCase(){
   var list=el('div',{'class':'rs-list'});CASES.forEach(function(k,i){var b=el('button',{type:'button','class':'rs-item'+(done[i]?' done':''),'aria-current':i===S.ci},(i+1)+'. '+k.t+'<small>Age '+k.age+(done[i]?' · solved':'')+'</small>');b.onclick=function(){S.ci=i;S.L=0;S.rec=[];S.th=90;S.cyc='none';build()};list.appendChild(b)});
   body.appendChild(el('p',{'class':'rs-meta'},CASES.length+' cases. Choose one, then neutralise each principal meridian, record the gross findings and enter the prescription.'));body.appendChild(list);
   var k=CASES[S.ci];body.appendChild(el('div',{'class':'rs-case'},'<b>Case '+(S.ci+1)+': '+k.t+'.</b> Age '+k.age+'. '+k.h));
   var wrap=el('div',{'class':'rs-wrap'});var left=el('div');left.appendChild(canvas());left.appendChild(el('p',{'class':'rs-meta'},'Move the pointer (or your finger) left and right across the image to sweep the streak. Watch the reflex inside the pupil against the streak on the face.'));infoEl=el('p',{'class':'rs-meta'});left.appendChild(infoEl);
   var p=el('div',{'class':'rs-panel'});common(p,true);
   var rb=el('div',{'class':'rs-row'},'<button type="button" class="rs-b pri" id="rsRec">Record neutral for this meridian</button>');p.appendChild(rb);
   var ws=el('div');p.appendChild(ws);
   function wsDraw(){ws.innerHTML=S.rec.length?'<table class="rs-ws"><tr><th>Meridian</th><th>Gross</th><th>Net (gross − working lens)</th></tr>'+S.rec.map(function(r){return '<tr><td>'+r.m+'°</td><td>'+f2(r.g)+'</td><td>'+f2(r.g-r.w)+'</td></tr>'}).join('')+'</table>':'<p class="rs-meta">No meridians recorded yet.</p>'}
   wsDraw();
   rb.querySelector('#rsRec').onclick=function(){var m=an(S.th+90);S.rec=S.rec.filter(function(r){return r.m!==m});S.rec.push({m:m,g:S.L,w:W()});if(S.rec.length>2)S.rec.shift();wsDraw()};
   var rx=el('div',{'class':'rs-rx'},'<div class="rs-rx-h">Your prescription</div><div class="rs-rx-g">'+
    '<label class="rs-rx-f"><span>Sphere (D)</span><input type="number" id="rsAS" step="0.25" value="0" inputmode="decimal"></label>'+
    '<label class="rs-rx-f"><span>Cylinder (D)</span><input type="number" id="rsAC" step="0.25" value="0" inputmode="decimal"></label>'+
    '<label class="rs-rx-f"><span>Axis (°)</span><input type="number" id="rsAA" step="5" min="0" max="180" value="180" inputmode="numeric"></label></div>'+
    '<div class="rs-rx-out" aria-live="polite"></div><div class="rs-rx-note">Minus or plus cylinder: both are accepted.</div>');p.appendChild(rx);
   (function(){function sg(v){v=+v||0;return (v>0?'+':v<0?'\u2212':'')+Math.abs(v).toFixed(2)}function up(){var s=rx.querySelector('#rsAS').value,c=+rx.querySelector('#rsAC').value||0,a=rx.querySelector('#rsAA').value||180;
    rx.querySelector('.rs-rx-out').innerHTML='Reads as: <b>'+(Math.abs(c)<0.125?sg(s)+' DS':sg(s)+' / '+sg(c)+' \u00d7 '+Math.round(+a)+'\u00b0')+'</b>'}
    rx.querySelectorAll('input').forEach(function(i){i.addEventListener('input',up)});up()})();
   var ab=el('div',{'class':'rs-row'},'<button type="button" class="rs-b pri" id="rsChk">Check</button><button type="button" class="rs-b" id="rsShow">Show answer</button><button type="button" class="rs-b" id="rsNext">Next case</button>');p.appendChild(ab);
   var fb=el('div');p.appendChild(fb);
   ab.querySelector('#rsChk').onclick=function(){var aS=+p.querySelector('#rsAS').value||0,aC=+p.querySelector('#rsAC').value||0,aA=+p.querySelector('#rsAA').value||180;if(aC>0){aS=aS+aC;aC=-aC;aA=an(aA+90)}
    var tS=k.S,tC=k.C,tA=k.A;var okS=Math.abs(aS-tS)<=0.26,okC=Math.abs(aC-tC)<=(Math.abs(tC)>=3?0.51:0.26);var dA=Math.abs(((aA-tA)%180+270)%180-90);var tol=Math.abs(tC)>=1?10:15;var okA=Math.abs(tC)<0.5?true:(dA<=tol);
    if(Math.abs(tC)<0.25&&Math.abs(aC)<0.25)okA=true;
    var good=okS&&okC&&okA;var msg=good?'Correct. ':'Not yet. ';
    if(!okS)msg+='Check the sphere. ';if(!okC)msg+='Check the cylinder. ';if(!okA)msg+='Check the axis. ';
    if(!good&&S.cyc==='none'&&k.acc>=0.75)msg+='This patient accommodates during retinoscopy: consider cycloplegia. ';
    if(!good&&S.rec.length&&S.rec.some(function(r){return Math.abs(r.g-tS-W())<0.26||Math.abs(r.g-tS-tC-W())<0.26}))msg+='Your gross readings look right: did you subtract the working lens (+'+W().toFixed(2)+' D)? ';
    if(good){done[S.ci]=1;try{localStorage.setItem('rpc-retsim',JSON.stringify(done))}catch(e){}}
    fb.className='rs-fb '+(good?'ok':'no');fb.innerHTML=msg+(good?'<br>'+k.p:'')};
   ab.querySelector('#rsShow').onclick=function(){var g1=k.S+W(),g2=k.S+k.C+W();fb.className='rs-fb info';fb.innerHTML='<b>Answer: '+f2(k.S)+(Math.abs(k.C)>0?' / '+f2(k.C)+' × '+k.A:' DS')+'</b>'+(Math.abs(k.C)>0?' (gross at '+WD[S.wd][0]+' cm: '+f2(g1)+' along '+k.A+'°, '+f2(g2)+' along '+an(k.A+90)+'°)':' (gross at '+WD[S.wd][0]+' cm: '+f2(g1)+')')+(k.cy?'. Cycloplegia is needed for this patient.':'')+'<br>'+k.p+(k.cy?'<br><span class="rs-meta">Before prescribing, many clinicians reduce the plus by about 1.00 D after atropine and 0.50–0.75 D after cyclopentolate (tonus allowance). Practice varies; in accommodative esotropia the full hyperopia is often given.</span>':'')};
   ab.querySelector('#rsNext').onclick=function(){S.ci=(S.ci+1)%CASES.length;S.L=0;S.rec=[];S.th=90;S.cyc='none';build()};
   wrap.appendChild(left);wrap.appendChild(p);body.appendChild(wrap);info();
  }
  // Judge drill
  var JT=['motion','lens','net','pattern'];
  function newJudge(){var r=Math.random;var type=JT[Math.floor(r()*JT.length)];var wd=W();var k={age:30,acc:0,S:0,C:0,A:180};
   if(type==='pattern'){var pk=Math.floor(r()*3);k.S=pk===0?-3:(pk===1?-1:-0.5);k.C=pk===0?-3:0;k.sc=pk===0?1:0;k.du=pk===1?0.4:(pk===2?1:1);k.dx=pk;k.E=null}
   else if(type==='net'){var g=Math.round((r()*10-3)*4)/4;k.S=g-wd;k.Lh=g}
   else{var E=[-4,-2.5,-1.5,-0.75,-0.5,0,0,0.5,0.75,1.5,2.5,4][Math.floor(r()*12)];k.S=E-wd;}
   k.type=type;S.judge=k;S.L=type==='net'?k.Lh:0;S.th=90;S.auto=true;S.cyc='cyc';draw();showQ()}
  function showQ(){var k=S.judge,q,o,a,ex;var E=k.type==='net'?0:effE(k);
   if(k.type==='motion'){q='What movement do you see at '+WD[S.wd][0]+' cm?';o=['With movement','Against movement','Neutral (pupil fills and flashes)'];a=Math.abs(E)<0.13?2:(E>0?0:1);ex=a===2?'Neutral: the pupil fills completely and the reflex does not move.':(a===0?'With movement: the reflex moves the same way as the streak. Add plus lenses.':'Against movement: the reflex moves opposite to the streak. Add minus lenses.')+' A fast, wide, bright reflex means you are close to neutral; slow, narrow and dull means you are far away.'}
   else if(k.type==='lens'){q='Which lens should you add next?';o=['Add plus','Add minus','Nothing: this is neutral'];a=Math.abs(E)<0.13?2:(E>0?0:1);ex=a===0?'"With" movement: add plus until neutral.':(a===1?'"Against" movement: add minus until neutral (or move in towards the patient for a check).':'The pupil fills with light and does not move: you have reached neutral.')}
   else if(k.type==='net'){q='This meridian is neutral with a '+f2(k.Lh)+' lens at '+WD[S.wd][0]+' cm. What is the net refraction in this meridian?';var c=k.Lh-W();o=[f2(c),f2(k.Lh+W()),f2(k.Lh),f2(c-0.5)];var seen={};o=o.filter(function(x){if(seen[x])return false;seen[x]=1;return true});o.sort(function(){return Math.random()-0.5});a=o.indexOf(f2(c));ex='Net = gross − working lens = '+f2(k.Lh)+' − '+W().toFixed(2)+' = '+f2(c)+' D.'}
   else{q='What does this reflex suggest?';o=['Irregular astigmatism such as keratoconus (scissors reflex)','Media opacity such as dense cataract (dull reflex)','A regular low refractive error'];a=k.dx;ex=['Two bands moving in opposite directions, like the blades of scissors, suggest keratoconus or another irregular cornea. Refer for topography.','A dull, dim reflex at modest error suggests a media opacity: check the lens and cornea.','A bright band moving clearly suggests a regular, low refractive error.'][a]}
   var box=body.querySelector('#rsQ');box.innerHTML='<p><b>'+q+'</b></p>';var opts=el('div',{'class':'rs-opts'});o.forEach(function(t,i){var b=el('button',{type:'button','class':'rs-opt'},t);b.onclick=function(){if(opts.getAttribute('data-done'))return;opts.setAttribute('data-done',1);S.score.n++;if(i===a)S.score.ok++;b.classList.add(i===a?'ok':'no');opts.children[a].classList.add('ok');var f=el('div',{'class':'rs-fb '+(i===a?'ok':'no')},(i===a?'Correct. ':'Not quite. ')+ex);box.appendChild(f);body.querySelector('#rsSc').textContent=S.score.ok+' / '+S.score.n};opts.appendChild(b)});box.appendChild(opts)}
  function buildJudge(){body.appendChild(el('p',{'class':'rs-meta'},'Unlimited random reflexes. Watch the automatic sweep (or sweep yourself), then answer. You can rotate the streak, but the lens is hidden.'));
   var wrap=el('div',{'class':'rs-wrap'});var left=el('div');left.appendChild(canvas());var p=el('div',{'class':'rs-panel'});common(p,false);
   p.appendChild(el('div',{id:'rsQ'}));p.appendChild(el('div',{'class':'rs-row'},'<button type="button" class="rs-b pri" id="rsNew">Next reflex</button><span class="rs-meta">Score</span> <span class="rs-score" id="rsSc">'+S.score.ok+' / '+S.score.n+'</span>'));
   wrap.appendChild(left);wrap.appendChild(p);body.appendChild(wrap);p.querySelector('#rsNew').onclick=newJudge;newJudge();var ab=p.querySelector('#rsAuto');if(ab)ab.textContent='Stop'}
  build();
 }
 return {init:init,cases:CASES};
})();
