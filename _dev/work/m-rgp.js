 /* ---------- RGP contact lens fitting: fluorescein patterns ---------- */
 M.rgp=function(root){
  var CX=240,CY=240,PXM=44;// px per mm
  var CASES=[
   {t:'Spherical cornea',h:'Age 24, myope; keratometry 7.80 mm along 180 and 7.80 mm along 90 (43.25 D); spectacles −3.00 DS. First RGP fit with a 9.60 mm lens.',kf:7.8,ks:7.8,td:9.6,ok:[7.75,7.9],
    stages:[{hand:'fit',s:'Choosing the back optic zone radius'},
     {s:'Lens power',q:'You order BOZR 7.70 mm (0.10 mm steeper than K). Spectacles −3.00 DS. What lens power?',o:['−3.00 D','−3.50 D: a lens 0.10 mm steeper than K makes a +0.50 D tear lens, which you cancel','−2.50 D','−4.00 D'],a:1,e:'Each 0.05 mm steeper than K adds about +0.25 D of tear lens power. Vertex distance is negligible below 4 D.'}]},
   {t:'With-the-rule astigmatism',h:'Age 30; keratometry 7.80 mm along 180 and 7.50 mm along 90 (43.25 D and 45.00 D: 1.75 D with-the-rule); spectacles −2.00 / −1.75 × 180. 9.60 mm lens.',kf:7.8,ks:7.5,td:9.6,ok:[7.65,7.85],
    stages:[{hand:'fit',s:'Fitting an astigmatic cornea'},
     {s:'Residual astigmatism',q:'Why does a spherical RGP correct most of this astigmatism?',o:['It does not','The tear lens fills the space between the spherical lens back and the toric cornea, neutralising almost all corneal astigmatism','The lens bends to the cornea','The lens rotates'],a:1,e:'When the spectacle astigmatism comes from the cornea, a spherical RGP corrects it. Residual (lenticular) astigmatism remains if spectacle and corneal astigmatism differ. Above about 2.50 to 3.00 D of corneal astigmatism, a back-toric lens rocks less.'}]},
   {t:'Keratoconus',h:'Age 21; moderate keratoconus, cone below the centre; simulated K 7.00 mm and 6.60 mm; spectacles give 6/18. A 9.20 mm keratoconus lens (this model draws a simplified cone).',kf:7.1,ks:7.1,kc:1,td:9.2,ok:[6.9,7.15],
    stages:[{s:'The aim',q:'What fluorescein pattern do you aim for in keratoconus?',o:['Heavy central pooling with no touch','Three-point touch: light feather touch at the cone apex, with light bearing in the mid-periphery and some edge clearance','Heavy apical touch','Edge touch only'],a:1,e:'Heavy apical bearing can scar the cone; a vaulting lens with a large central pool traps bubbles and decentres. Three-point touch spreads the load.'},
     {hand:'fit',s:'Fitting the cone'}]}];
  function sagC(c,x,y){var h2=x*x+y*y,th=Math.atan2(y,x);var cs=Math.cos(th),sn=Math.sin(th);var r=1/(cs*cs/c.kf+sn*sn/c.ks);var p=c.kc?0.5:0.8;var s=(h2/r)/(1+Math.sqrt(Math.max(0.01,1-p*h2/(r*r))));
   if(c.kc){var dx=x-0.2,dy=y-1.0;s-=0.085*Math.exp(-(dx*dx+dy*dy)/(2*1.5*1.5))}return s}
  function sagL(rb,td,h){var z=(td-1.6)/2,h2=h*h;var s=(h2/rb)/(1+Math.sqrt(Math.max(0.01,1-h2/(rb*rb))));if(h>z){var u=(h-z)/(td/2-z);s-=0.11*u*u}return s}
  function field(c,rb){var td=c.td,R=td/2,N=96,g=[],mn=9;for(var j=0;j<=N;j++)for(var i=0;i<=N;i++){var x=-R+2*R*i/N,y=-R+2*R*j/N,h=Math.hypot(x,y);if(h>R)continue;var t=sagC(c,x,y)-sagL(rb,td,h);g.push([x,y,t,h]);if(t<mn)mn=t}
   g.forEach(function(p){p[2]=p[2]-mn+0.002});return g}
  function classify(c,g){var R=c.td/2,ctr=[],mid=[],edge=[];var apex=c.kc?[0.2,1.0]:[0,0];g.forEach(function(p){var da=Math.hypot(p[0]-apex[0],p[1]-apex[1]);if(da<0.9)ctr.push(p[2]);else if(p[3]>R*0.45&&p[3]<R*0.7)mid.push(p[2]);else if(p[3]>R-0.4)edge.push(p[2])});
   function avg(a){return a.reduce(function(s,v){return s+v},0)/a.length}function mn(a){return Math.min.apply(null,a)}
   var tc=avg(ctr),tm=avg(mid),tmin=mn(mid),te=avg(edge);var k;if(c.kc){k=tc>0.03?'steep':te>0.08?'flat':'align'}else if(tc>tm+0.010&&tc>0.025)k='steep';else if(tc<0.006&&tm>tc+0.005)k='flat';else k='align';return {tc:tc,tm:tm,tmin:tmin,te:te,k:k}}
  function draw(S){var x=S.cv.x,c=S.c,st=S.st;pqBg(x,480,480);x.fillStyle='#0a1430';x.fillRect(0,0,480,480);
   x.fillStyle='rgba(40,60,120,.6)';x.beginPath();x.arc(CX,CY,5.9*PXM,0,2*Math.PI);x.fill();
   if(st.rb){var g=st.g||(st.g=field(c,st.rb)),N=96,cell=c.td*PXM/N+1;g.forEach(function(p){var v=Math.min(1,p[2]/0.045);x.fillStyle='rgba('+Math.round(40+90*v)+','+Math.round(60+195*v)+','+Math.round(40+60*v)+','+(0.25+0.75*v)+')';x.fillRect(CX+p[0]*PXM-cell/2,CY+p[1]*PXM-cell/2,cell,cell)});
    x.strokeStyle='rgba(220,240,255,.7)';x.lineWidth=1.5;x.beginPath();x.arc(CX,CY,c.td/2*PXM,0,2*Math.PI);x.stroke();x.setLineDash([3,4]);x.beginPath();x.arc(CX,CY,(c.td-1.6)/2*PXM,0,2*Math.PI);x.stroke();x.setLineDash([])}
   pqTxt(x,'Cobalt blue light with a yellow filter: bright green = thick tear layer, dark = touch',10,20);pqTxt(x,'Dashed circle: back optic zone. 1 mm:',10,470);x.fillStyle='#fff';x.fillRect(250,465,PXM,3)}
  function hand(S,s,box,done){var st=S.st,c=S.c;st.rb=+(c.kf).toFixed(2);if(c.kc)st.rb=7.0;st.g=null;
   box.appendChild(el('p',{style:'font-size:14px'},'Change the back optic zone radius (BOZR) and watch the fluorescein pattern. Choose the fit you would order.'));
   var info=el('p',{'class':'ss-meta'});box.appendChild(info);
   function upd(){st.g=field(c,st.rb);var k=classify(c,st.g);info.innerHTML='BOZR '+st.rb.toFixed(2)+' mm ('+(337.5/st.rb).toFixed(2)+' D) · '+(Math.abs(st.rb-c.kf)<0.001?'on flat K':(st.rb<c.kf?'steeper':'flatter')+' than flat K by '+Math.abs(st.rb-c.kf).toFixed(2)+' mm');S.redraw();return k}
   pqSlider(box,'BOZR',6.0,8.4,0.05,st.rb,function(v){return v.toFixed(2)+' mm'},function(v){st.rb=v;upd()});upd();
   pqGo(box,'Order this lens',function(){var k=classify(c,st.g),ok=st.rb>=c.ok[0]-1e-6&&st.rb<=c.ok[1]+1e-6;var name={steep:c.kc?'steep (vaulting the cone, central pool)':'steep (central pooling, peripheral bearing)',flat:c.kc?'flat (heavy apical bearing, wide edge lift)':'flat (central touch, wide edge clearance)',align:c.kc?'three-point touch / near alignment':'alignment'}[k.k];
    var rows=[['BOZR',st.rb.toFixed(2)+' mm'],['Pattern',pqG(name,ok?true:'warn')],['Central tear layer',Math.round(k.tc*1000)+' µm'],['Mid-peripheral tear layer',Math.round(k.tm*1000)+' µm'],['Edge clearance',Math.round(k.te*1000)+' µm']];
    var m=ok?'':(st.rb<c.ok[0]?'Too steep: a central pool with peripheral bearing traps bubbles, can seal off tear exchange and gives fluctuating vision. Flatten the BOZR. ':'Too flat: central touch with a wide edge clearance makes the lens decentre (often high) and rock, and can mark the cornea. Steepen the BOZR. ');
    var good=c.kc?'Good: light apical feather touch with light mid-peripheral bearing, a narrow pool between, and edge clearance. Check the lens centres and moves 1 to 2 mm with each blink.':c.ks<c.kf?'Good: on or just steeper than flat K. On a with-the-rule cornea you see a band of light touch along the flat (horizontal) meridian and pooling above and below. Check the lens centres and moves 1 to 2 mm with each blink.':'Good: a thin, even tear layer (alignment) with a 0.4 to 0.6 mm band of edge clearance. Check the lens centres and moves 1 to 2 mm with each blink.';
    done(ok?true:'warn',pqTable(rows)+(m||good))})}
  pqRun(root,{cap:'Simulated fluorescein pattern of the lens on the eye.',cases:CASES,draw:draw,hands:{fit:hand},retry:function(S){S.st.g=null}})};
