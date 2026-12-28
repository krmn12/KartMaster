/* 60 yetenekli kartın hepsi: aynı düzeneğe atılır, sıradan kartla farkı ölçülür */
require('./sim.js');
const TEZ={k:'tttt/tttt/tttt',p:'-',m:'mmmm/mmmm/tmtm',c:'c.g.c/-TTTTT/t.t.t',s:'ssss/ssss',d:'!miknatis 1.1 hedef .12 3 .5;@0,-.35 tttt',a:'@-.5 a/t;@.3 tttt/tttt'};
const D={41:'k',45:'m',66:'m',58:'d',65:'c',46:'k',68:'k',70:'a',77:'a',80:'a',85:'a',91:'a',64:'c',94:'s',54:'k'};
function iz(yt,p,pad){const G=KULE.Sim({g:'y',y:99,p,pad},5),O={};for(const k of['don','zehir','yak','kes','kir','patla','simsek','esinti','alan','zaman','isik','isaret','koru','kartver','sis','duvar','delik','ejder','kement','sek','ses2','deprem','sok','su','kopuk','diken','isin','bozul','yapis','kaos','buzp','kul'])G.on[k]=()=>O[k]=(O[k]||0)+1;
 for(let i=0;i<20;i++)G.step(1/60);const p0=G.parca.map(b=>b.p.slice());const q=[.13,KULE.PY+.30,KULE.PZ+.12];const p1=[.05,1.36,-.45],n0=V.norm([-.2,.95,.24]);G.at(p1,solveThrow(p1,q,n0,46,yt.includes('hiz')?24:17),n0,yt,1.1);for(let i=0;i<60*5;i++)G.step(1/60);
 let h=0;G.parca.forEach((b,i)=>h+=b.yok?1:Math.min(1,V.len(V.sub(b.p,p0[i]))));return{h:+h.toFixed(2),d:G.say(),O,nan:G.W.bodies.some(b=>!isFinite(b.p[0]))}}
const taban={};let kotu=0;for(const c of KART.filter(c=>c.r)){const p=TEZ[D[c.no]||'k'],b=taban[p]||(taban[p]=iz([],p)),r=iz(c.yt,p),fark=Math.abs(r.h-b.h)>.12||Object.keys(r.O).some(k=>!b.O[k]);if(!fark||r.nan)kotu++;console.log(String(c.no).padStart(3),c.ad.padEnd(17),'hareket',String(b.h).padStart(5),'>',String(r.h).padStart(6),'dusen',r.d,JSON.stringify(r.O).replace(/["{}]/g,''),fark?'':'  FARK YOK',r.nan?'NaN!':'')}
console.log('yetenekli kart',KART.filter(c=>c.r).length,'etkisiz',kotu);
const L=KART.flatMap(c=>c.yt),K=fs=>new Set(L);console.log('farkli yetenek',new Set(L).size);
