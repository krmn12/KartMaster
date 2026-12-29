/* her bölümde rastgele nişan+kavis: kart hiçbir adımda engel gövdesinin içinden geçmemeli */
require('./sim.js');const R=rng(77);let at=0,vur=0,gec=[],kay=0,nan=0;
const ic=(b,p,m)=>{const q=b.q,l=qrot([-q[0],-q[1],-q[2],q[3]],V.sub(p,b.p)),h=b.yh;return Math.abs(l[0])<h[0]-m&&Math.abs(l[1])<h[1]-m&&Math.abs(l[2])<h[2]-m};
for(const L of BOLUM){for(let r=0;r<10;r++){const G=KULE.Sim(L,r+1);if(!G.eng.length)break;for(let i=0;i<R()*40;i++)G.step(1/60);
 const a=ENGEL.EL(L),H=G.hedefler,q0=(R()<.5?H[R()*H.length|0]:G.eng[R()*G.eng.length|0]).p,q=[q0[0]+(R()-.5)*.3,q0[1]+(R()-.5)*.3,q0[2]],k=R()*2-1,D=V.len(V.sub(q,a)),hz=[17,24][R()*2|0],T=ucusSn(D,hz),fal=k*8*KAVIS.en(D)/(T*T),n0=V.norm([-.2,.95,.24]);
 const tur=1+(R()*10|0),c=G.at(a,V.mul(solveThrow(a,q,n0,46,hz,-fal,[1,0,0]),.6+R()*.4),n0,tur,1,{fal:-fal,fy:[1,0,0]});at++;const gol=c.yt.includes('golge');let ev=0;const o=c.p.slice();let pp=o,iceri=0;
 for(let s=0;s<150;s++){const pr=c.p.slice(),pos=G.eng.map(b=>[b.p.slice(),b.q.slice()]);G.step(1/60);if(!c.p.every(isFinite)){nan++;break}
  if(c.sap||c.rest){if(c.rest&&c.p[1]>-.2){}}
  if(!gol)for(const b of G.eng){if(b.gone)continue;for(let u=0;u<=8;u++){const p=V.mix(pr,c.p,u/8);if(ic(b,p,.02)&&!c.sap){iceri++;if(iceri<6)(c.iz=c.iz||[]).push([s,b.k,b.yh.map(x=>+x.toFixed(2)).join("x"),V.sub(c.p,b.p).map(x=>x.toFixed(3)).join(),c.loose,c.rest].join(" "));break}}}
 }
 if(iceri>1)gec.push([L.n,tur,G.eng.map(b=>b.k).join(),iceri,c.iz.join(" | ")])}}
console.log('atis',at,'engel icinden gecen',gec.length,'NaN',nan);console.log(gec.slice(0,25).join('\n'));
