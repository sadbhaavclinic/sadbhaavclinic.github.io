/* RPC Rounds IOL formulas (SRK/T, Holladay 1, Hoffer Q, Haigis, SRK II): shared by the IOL tools. Same code as the IOL power calculator. */
var IOLF=(function(){
 var V=12;
 function consts(A){var acd=0.62467*A-68.747, sf=0.5663*A-65.6, pacd=(sf+3.595)/0.9704;var c={A:A,acd:acd,sf:sf,pacd:pacd,a1:0.4,a2:0.1,a0:0};
  // Haigis a0 estimated so that Haigis equals SRK/T for an average eye (AL 23.39 mm, K 43.86 D, ACD 3.37 mm)
  var target=srkt(23.39,43.86,c,0),lo=-3,hi=4;for(var i=0;i<60;i++){c.a0=(lo+hi)/2;var p=haigis(23.39,43.86,c,0,3.37);if(p>target)hi=c.a0;else lo=c.a0;}c.a0=(lo+hi)/2;c.a0est=true;return c;}
 // each P(R) returns IOL power for spectacle-plane target R (D)
 function srkt(L,K,c,R){var na=1.336,nc1=0.333,r=337.5/K;var LC=L<=24.2?L:(-3.446+1.716*L-0.0237*L*L);var Cw=-5.41+0.58412*LC+0.098*K;
  var q=r*r-Cw*Cw/4;if(q<0)return NaN;var H=r-Math.sqrt(q);var A=H+(c.acd-3.336);var LO=L+0.65696-0.02029*L;
  var num=1000*na*(na*r-nc1*LO-0.001*R*(V*(na*r-nc1*LO)+LO*r));var den=(LO-A)*(na*r-nc1*A-0.001*R*(V*(na*r-nc1*A)+A*r));return num/den;}
 function hol1(L,K,c,R){var na=1.336,nc1=1/3,r=337.5/K;var Rag=r<7?7:r;var AG=12.5*L/23.45;if(AG>13.5)AG=13.5;var q=Rag*Rag-AG*AG/4;if(q<0)return NaN;
  var ACD=0.56+Rag-Math.sqrt(q);var d=ACD+c.sf;var Al=L+0.2;
  var num=1000*na*(na*r-nc1*Al-0.001*R*(V*(na*r-nc1*Al)+Al*r));var den=(Al-d)*(na*r-nc1*d-0.001*R*(V*(na*r-nc1*d)+d*r));return num/den;}
 function hq(L,K,c,R){var La=Math.min(31,Math.max(18.5,L));var M=La<=23?1:-1,G=La<=23?28:23.5;var deg=Math.PI/180;
  var ACD=c.pacd+0.3*(La-23.5)+Math.pow(Math.tan(K*deg),2)+(0.1*M*Math.pow(23.5-La,2)*Math.tan(0.1*Math.pow(G-La,2)*deg))-0.99166;
  ACD=Math.min(6.5,Math.max(2.5,ACD));var Rc=R/(1-0.012*R);var d=ACD+0.05;return 1336/(L-d)-1.336/(1.336/(K+Rc)-d/1000);}
 function haigis(L,K,c,R,acdm){if(!(acdm>0))return NaN;var n=1.336,nc=1.3315,dx=0.012;var d=(c.a0+c.a1*acdm+c.a2*L)/1000;var r=337.5/K/1000;var Dc=(nc-1)/r;
  var z=Dc+R/(1-R*dx);return n/(L/1000-d)-n/(n/z-d);}
 function srk2(L,K,c,R){var A=c.A,a=A;if(L<20)a=A+3;else if(L<21)a=A+2;else if(L<22)a=A+1;else if(L<24.5)a=A;else a=A-0.5;var Pe=a-2.5*L-0.9*K;var CR=Pe>14?1.25:1.0;return Pe-R*CR;}
 var F={srkt:{n:"SRK/T",f:srkt},hol1:{n:"Holladay 1",f:hol1},hq:{n:"Hoffer Q",f:hq},haigis:{n:"Haigis",f:haigis},srk2:{n:"SRK II",f:srk2}};
 function refFor(fn,L,K,c,I,acd){ // predicted spectacle refraction for IOL power I, by bisection on R
  var lo=-20,hi=20,plo=fn(L,K,c,lo,acd)-I,phi=fn(L,K,c,hi,acd)-I;if(isNaN(plo)||isNaN(phi)||plo*phi>0)return NaN;
  for(var i=0;i<80;i++){var m=(lo+hi)/2,pm=fn(L,K,c,m,acd)-I;if(pm*plo>0){lo=m;plo=pm}else{hi=m}}return (lo+hi)/2;}
 // Wang-Koch (2011) axial length adjustment for long eyes, optical biometry
 var WK={srkt:[0.8981,2.5637],hol1:[0.8814,2.8701],hq:[0.8776,2.9269],haigis:[0.9621,0.6763]};
 return {consts:consts,F:F,refFor:refFor,WK:WK};
})();
if(typeof module!=='undefined')module.exports=IOLF;
