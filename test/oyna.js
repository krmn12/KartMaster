/* otomatik oyuncu: her bölümü birçok kez, yalnızca dokunuşla (nişan + kart türü) oynar */
require('./sim.js');const fs=require('fs');
const [a,b,N,sk]=[+process.argv[2]||1,+process.argv[3]||300,+process.argv[4]||14,+(process.argv[5]||1)];
function oyna(L,seed,max,sap){
 const G=KULE.Sim(L,seed),R=rng(seed*77+L.n);const turler=L.tur;let atis=0,t=0;const O=ENGEL.EL(L);G.O=O;
 for(let i=0;i<30;i++)G.step(1/60),t+=1/60;
 while(!G.bitti&&atis<max){
  /* hedef seç */
  let L2=G.hedefler.filter(b=>!G.dustu(b)&&!b.gone);let tur=turler[R()<.68?0:R()*turler.length|0],q=null;
  const ipler=G.rope.filter(j=>!(j.b&&j.b.asil&&G.dustu(j.b)));const mik=G.mag.filter(m=>m.acik);
  if(ipler.length&&turler.some(x=>x=='kesici'||x=='ates')&&R()<.8){tur=turler.includes('kesici')?'kesici':'ates';const H=ipler.filter(j=>j.tip=='halat'),j=H.length?H[0]:ipler[R()*ipler.length|0];q=V.mix(G.W.wp(j.a,j.la),G.W.wp(j.b,j.lb),.35+R()*.3)}
  else if(mik.length&&turler.includes('simsek')&&R()<.75){tur='simsek';q=mik[R()*mik.length|0].p.slice()}
  else{if(!L2.length)L2=G.parca.filter(b=>!b.gone);const kor=G.korunan;let b=L2[R()*L2.length|0];if(!b)break;
   /* bazen altındaki desteğe nişan al */
   if(R()<.4){const alt=G.parca.filter(x=>!x.gone&&!x.kor&&x.p[1]<b.p[1]-.05&&Math.hypot(x.p[0]-b.p[0],x.p[2]-b.p[2])<.35);if(alt.length)b=alt[R()*alt.length|0]}
   q=b.p.slice();const T=ucusSn(V.len(V.sub(q,O)),17);q=V.mad(q,b.v,T*(1+(R()-.5)*.35));q[1]+=(R()-.35)*b.sh.R*.5}
  {const D=V.len(V.sub(q,O)),e=sap*.5+D*(.0018+L.salla*.6);q=V.add(q,[(R()-.5)*2*e+(L.kay||0)*(R()-.5)*.8,(R()-.5)*2*e,0])}
  if(turler.includes('zaman')&&!atis&&R()<.4)tur='zaman';
  /* engel varsa kavis ara, hareketli engelin açılmasını bekle; insan gibi küçük hata */
  const D0=V.len(V.sub(q,O)),en=KAVIS.en(D0);let kv=0;if(G.eng.length){let y=null,w=0;while(w<5&&!(y=ENGEL.yol(G.eng.filter(b=>!b.gone&&!(b.ask&&b.p[1]<b.p0[1]-.25)),O,q,G.pt||0,0,.085))){for(let i=0;i<6;i++){G.step(1/60);t+=1/60}w+=.1}if(y)kv=y[0];else{const j=G.rope.find(j=>j.tip=='halat'&&j.b&&j.b.ask);if(j)q=V.mix(G.W.wp(j.a,j.la),G.W.wp(j.b,j.lb),.5)}kv+=(R()-.5)*.08}
  {const n0=V.norm([-.20,.95,.24]),T=ucusSn(D0,17),fal=-8*kv*en/(T*T),yt=KART[KULE.T10[tur]-1].yt;G.at(O,solveThrow(O,q,n0,46,17,fal,[1,0,0]),n0,yt,1,{fal,fy:[1,0,0]})}atis++;let k=0;while(k++<60*7&&!G.bitti){G.step(1/60);t+=1/60;if(k>25&&G.durgun())break;if(k>75&&L.pad&&/ [xyzord],/.test(L.pad))break}}
 for(let i=0;i<60*5&&!G.bitti;i++)G.step(1/60);
 return{ok:G.bitti=='kazan',n:G.atis,t:G.t,kal:G.ger-G.say(),kay:G.bitti=='kayip'}}
if(require.main===module){const O=[];for(const L of BOLUM.slice(a-1,b)){const r=[];for(let s=1;s<=N;s++)r.push(oyna(L,s,16,.05/sk));const w=r.filter(x=>x.ok),n=w.map(x=>x.n).sort((p,q)=>p-q);O.push({n:L.n,ok:w.length,min:n[0]||0,med:n[n.length>>1]||0,t:w.length?+(w.map(x=>x.t).sort((p,q)=>p-q)[w.length>>1]).toFixed(1):0,kay:r.filter(x=>x.kay).length,kal:Math.min(...r.map(x=>x.kal))});if(process.argv[6])console.log(JSON.stringify(O[O.length-1]))}fs.writeFileSync(require("path").join(__dirname,`sonuc_${a}.json`),JSON.stringify(O))}
module.exports={oyna};
