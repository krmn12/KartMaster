require('./sim.js');let bad=0;const sig={};
for(const b of BOLUM){let r;try{r=durgun(b,5)}catch(e){console.log(b.n,b.ad,'HATA',e.message);bad++;continue}
 const G=KULE.Sim(b),k=G.W.bodies.map(x=>[x.k,[...x.p,...x.q].map(v=>v.toFixed(2)).join()].join()).sort().join(';');if(sig[k])console.log(b.n,'AYNI DUZEN',sig[k]);sig[k]=b.n;
 const kork=b.p.includes('kopru')?.35:.05;if(r.say>0||r.bitti||r.yok||r.mx>kork||(r.uy&&r.mx>.03&&!(b.pad||'').match(/ [xyzord],/)&&!b.p.includes('miknatis'))||!G.hedefler.length||r.n>70){bad++;console.log(b.n,b.ad,JSON.stringify(r),'hedef',G.hedefler.length,b.p,b.pad||'')}}
console.log('bolum',BOLUM.length,'sorunlu',bad,'farkli duzen',Object.keys(sig).length,'zorluk',ZOR.map((z,i)=>z+':'+BOLUM.filter(b=>b.zor==i).length).join(' '));
