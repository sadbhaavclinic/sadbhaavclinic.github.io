require(require('path').resolve(process.argv[2]||'.','js/home-exercise-figure.js'));const H=globalThis.HXF,D=H.D;let bad=0;
for(const id in H.moves){const m=H.moves[id],T=H.track(id).T;let over=0,low=9,wall=0,jump=0,prev=null,maxf=0;
for(let i=0;i<=200;i++){const a=H.at(id,T*i/200),s=H.solve(a.p);over=Math.max(over,s.over);
const pts=[];s.leg.forEach(l=>{pts.push([l.j,.05],[l.e,.03]);const d=Math.acos(Math.max(-1,Math.min(1,((l.j[0]-l.a[0])*(l.e[0]-l.j[0])+(l.j[1]-l.a[1])*(l.e[1]-l.j[1])+(l.j[2]-l.a[2])*(l.e[2]-l.j[2]))/(D.thigh*D.shin))))*57.3;maxf=Math.max(maxf,d)});s.arm.forEach(x=>pts.push([x.j,.038],[x.e,.026]));pts.push([s.pel,.09],[s.che,.08],[s.head,.09]);
pts.forEach(p=>{low=Math.min(low,p[0][1]-p[1]);if(m.wall){const w=m.wall;if(w[0]=='f')wall=Math.max(wall,p[0][0]+p[1]-w[1]);if(w[0]=='b')wall=Math.max(wall,w[1]-(p[0][0]-p[1]));if(w[0]=='l')wall=Math.max(wall,w[1]-(p[0][2]-p[1]))}});
if(prev)pts.forEach((p,k)=>{jump=Math.max(jump,Math.hypot(p[0][0]-prev[k][0][0],p[0][1]-prev[k][0][1],p[0][2]-prev[k][0][2])/(T/200))});prev=pts}
const f=[];if(over>.03)f.push('over '+over.toFixed(3));if(low<-.045)f.push('floor '+low.toFixed(3));if(wall>.02)f.push('wall '+wall.toFixed(3));if(jump>4.5)f.push('fast '+jump.toFixed(1));if(maxf>150)f.push('knee '+maxf.toFixed(0));if(f.length){bad++;console.log(id,f.join(' | '))}}
console.log(Object.keys(H.moves).length,'moves,',bad,'flagged');
