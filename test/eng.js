require('./sim.js');
const S={},Y=[];let bos=0,dog=0,top=0,ms=0;for(const L of BOLUM){const t=performance.now(),G=KULE.Sim(L,3);ms=Math.max(ms,performance.now()-t);const a=ENGEL.EL(L);if(!G.eng.length&&L.n>1)bos++,Y.push(L.n);const k=[...new Set(G.eng.map(b=>b.k))].join();S[ENGEL.PL[L.n-1].tur.join('+')]=(S[ENGEL.PL[L.n-1].tur.join('+')]||0)+1;
 /* kaç hedefe doğrudan (kavissiz) gidilebiliyor */let d=0,n=0;for(const b of G.hedefler){n++;if(ENGEL.acik(G.eng,a,b.p,0,0))d++}dog+=d/n;top++;if(process.argv[2])console.log(L.n,L.g,ENGEL.PL[L.n-1].tur.join('+'),G.eng.length,'dogrudan',d+'/'+n)}
console.log(S,'engelsiz',bos,Y.join(),'dogrudan ort',(dog/top).toFixed(2),'kurulum ms',ms|0);
const K={};for(const L of BOLUM){if(L.n<2)continue;const G=KULE.Sim(L,3),a=ENGEL.EL(L),t=ENGEL.PL[L.n-1].tur.join('+');let d=0,n=0;for(const b of G.hedefler){n++;if(ENGEL.acik(G.eng,a,b.p,0,0))d++}const k=K[t]||(K[t]={n:0,d:0,tek:0,e:0});k.n++;k.d+=d/n;k.e+=G.eng.length;if(G.eng.length==1&&G.eng[0].k=='e_direk')k.tek++}
for(const t in K)console.log(t.padEnd(18),K[t].n,'dogrudan',(K[t].d/K[t].n).toFixed(2),'cisim',(K[t].e/K[t].n).toFixed(1),'yedege dusen',K[t].tek);
