/* 300 düzenek, üç ayrı soru:
   1 HATA  oyundaki gibi dokunulmadan beklerken (15 sn, hareketli platformda 60 sn) bozuluyor mu (düzenek ilk vuruşa kadar uyur)
   2 HATA  bir kez uyandıktan sonra 30 sn içinde kendi kendine kazandırıyor mu
   3 BİLGİ uyanınca bir kısmı yer çekimiyle dökülüyor mu: dengesiz şekillerde beklenen davranış, tek başına hata değildir */
require('./sim.js');const sig={},H1=[],H2=[],B=[],AYNI=[],UY=[];const canli=b=>!b.yok&&!b.gone;
for(const L of BOLUM){try{
 let G=KULE.Sim(L);const har=G.pads.some(p=>p.mv),k=G.W.bodies.map(x=>[x.k,[...x.p,...x.q].map(v=>v.toFixed(2)).join()].join()).sort().join(';');if(sig[k])AYNI.push([L.n,sig[k]]);sig[k]=L.n;
 const p0=G.parca.map(b=>b.p.slice());for(let i=0;i<(har?3600:900);i++)G.step(1/60);let mx=0;if(!har)G.parca.forEach((b,i)=>{if(!b.asi)mx=Math.max(mx,V.len(V.sub(b.p,p0[i])))});if(G.say()||G.bitti||mx>.05||!G.hedefler.length||G.parca.length>70||G.parca.some(b=>b.yok))H1.push([L.n,L.ad,G.say(),+mx.toFixed(3)]);
 G=KULE.Sim(L);for(const b of G.W.bodies)if(b.im)b.sl=false;let d5=0;for(let i=1;i<=1800;i++){G.step(1/60);if(i==300)d5=G.say()}
 if(G.bitti)H2.push([L.n,L.ad,G.bitti]);else if(G.say())B.push([L.n,L.ad,`${G.say()}/${G.hedefler.length}`,'gereken '+G.ger]);if(!har&&G.parca.some(b=>canli(b)&&!b.sl&&!b.asi))UY.push([L.n,L.ad])}catch(e){H1.push([L.n,L.ad,'HATA '+e.message])}}
const yaz=(ad,L)=>console.log(ad,L.length,L.map(x=>'\n   '+x.join(' ')).join(''));
yaz('1 beklerken bozulan:',H1);yaz('2 kendi kendine biten:',H2);yaz('aynı düzenek:',AYNI);yaz('3 bilgi, uyanınca bir kısmı dökülen:',B);yaz('bilgi, 30 sn sonra hâlâ titreyen:',UY);
console.log('bolum',BOLUM.length,'hata',H1.length+H2.length+AYNI.length);
