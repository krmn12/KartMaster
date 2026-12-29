/* 60 yetenekli kartın hepsi: aynı düzeneğe atılır, sıradan kartla farkı ölçülür */
require('./sim.js');
const TEZ={k:'tttt/tttt/tttt',p:'-',m:'mmmm/mmmm/tmtm',c:'c.g.c/-TTTTT/t.t.t',s:'ssss/ssss',d:'!miknatis 1.1 hedef .12 3 .5;@0,-.35 tttt',a:'@-.5 a/t;@.3 tttt/tttt'};
const D={41:'k',45:'m',66:'m',58:'d',65:'c',46:'k',68:'k',70:'a',77:'a',80:'a',85:'a',91:'a',64:'c',94:'s',54:'k'};
function iz(yt,p,pad){const G=KULE.Sim({g:'y',y:99,p,pad},5),O={};for(const k of['don','zehir','yak','kes','kir','patla','simsek','esinti','alan','zaman','isik','isaret','koru','kartver','sis','duvar','delik','ejder','kement','sek','ses2','deprem','sok','su','kopuk','diken','isin','bozul','yapis','kaos','buzp','kul'])G.on[k]=()=>O[k]=(O[k]||0)+1;
 for(let i=0;i<20;i++)G.step(1/60);const p0=G.parca.map(b=>b.p.slice());const q=[.13,KULE.PY+.30,KULE.PZ+.12];const p1=[.05,1.36,-.45],n0=V.norm([-.2,.95,.24]);G.at(p1,solveThrow(p1,q,n0,46,yt.includes('hiz')?24:17),n0,yt,1.1);for(let i=0;i<60*5;i++)G.step(1/60);
 let h=0;G.parca.forEach((b,i)=>h+=b.yok?1:Math.min(1,V.len(V.sub(b.p,p0[i]))));return{h:+h.toFixed(2),d:G.say(),O,nan:G.W.bodies.some(b=>!isFinite(b.p[0]))}}
/* Etkisi sıradan üst üste blok düzeneğinde görünmeyen altı kart, kendi işine uygun düzenekte sıradan kartla karşılaştırılır.
   [düzenek, platform, vuruş yeri, ölçü, beklenen sonuç] */
const PY=KULE.PY,ip='!asili hedef 1.5 .6 .13 1',MK='!miknatis 1.1 hedef .12 3 .5;tttt/tttt';
const kos=([p,pad,q,olc],yt)=>{const G=KULE.Sim({g:'y',y:99,p,pad},3),O={ip:0,kes:0,patla:0,mak:0};for(const k of['ip','kes','patla'])G.on[k]=()=>O[k]++;for(let i=0;i<20;i++)G.step(1/60);const p0=G.parca.map(b=>b.p.slice()),n0=V.norm([-.2,.95,.24]),a=[.05,1.36,-.45];G.at(a,solveThrow(a,q,n0,46,yt.includes('hiz')?24:17),n0,yt,1);
 for(let i=0;i<220;i++){G.step(1/60);if(i>60)for(const b of G.W.bodies){if(b.k=='kanat')O.mak=Math.max(O.mak,Math.abs(b.w[2]));if(b==G.pads[0])O.mak=Math.max(O.mak,V.len(b.v))}}
 O.itme=G.parca.reduce((t,b,i)=>t+(b.yok?1:Math.min(1,V.len(V.sub(b.p,p0[i])))),0);O.mik=G.mag.filter(m=>m.acik).length;O.fr=Math.min(...G.parca.map(b=>b.fr));O.vur=G.parca.filter(b=>b.vur).length;return+(+O[olc]).toFixed(2)};
const OZEL={42:[[['sss/sss',,[.06,1.12,-4.38],'itme'],(a,b)=>b>a*3]],48:[[['ttt','0,0,0,.8,.7 x,.5,3',[.45,.97,-4.4],'mak'],(a,b)=>b<a*.5],[['!cark 1.2 .4;ttt',,[.1,.97,-4.4],'mak'],(a,b)=>b<a*.5]],51:[[['t.t/-TTT/t.t',,[0,PY+.31,-4.38],'kes'],(a,b)=>!a&&b>0],[[ip,,[0,PY+1.2,-4.5],'ip'],(a,b)=>!a&&b>0]],
 57:[[['tttt/tttt',,[.1,1.1,-4.38],'fr'],(a,b)=>b<=.05&&a>.3]],58:[[[MK,,[.1,1.1,-4.38],'mik'],(a,b)=>a==3&&!b],[['!cark 1.2 .4;ttt',,[.1,.97,-4.4],'mak'],(a,b)=>a>1&&!b],[['tpt/ttt',,[.22,.97,-4.38],'patla'],(a,b)=>!a&&b>0]],74:[[['*4 ttt/ttt',,[.02,1.1,-4.05],'vur'],(a,b)=>a==1&&b>=3]]};
const ozel=c=>{const L=OZEL[c.no];if(!L)return null;const r=L.map(([d,f])=>{const a=kos(d,[]),b=kos(d,c.yt);return[f(a,b),`${d[3]} ${a}>${b}`]});return{ok:r.every(x=>x[0]),yaz:r.map(x=>x[1]).join(', ')}};
const taban={};let kotu=0;for(const c of KART.filter(c=>c.r)){const p=TEZ[D[c.no]||'k'],b=taban[p]||(taban[p]=iz([],p)),r=iz(c.yt,p),fark=Math.abs(r.h-b.h)>.12||Object.keys(r.O).some(k=>!b.O[k]),o=ozel(c),iyi=o?o.ok:fark;if(!iyi||r.nan)kotu++;console.log(String(c.no).padStart(3),c.ad.padEnd(17),'hareket',String(b.h).padStart(5),'>',String(r.h).padStart(6),'dusen',r.d,JSON.stringify(r.O).replace(/["{}]/g,''),o?'özel düzenek: '+o.yaz:'',iyi?'':'  FARK YOK',r.nan?'NaN!':'')}
console.log('yetenekli kart',KART.filter(c=>c.r).length,'etkisiz',kotu);
const L=KART.flatMap(c=>c.yt),K=fs=>new Set(L);console.log('farkli yetenek',new Set(L).size);
