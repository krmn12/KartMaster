# yol cizme: onizleme=ucus mu, varis sapmasi, S, keskin zikzak, iptal
from ort import Oyun
import json
o=Oyun(8360,390,844,dsf=2);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:300},(_,i)=>[i+1,7]))")
o.J("""window.CIZ=(n,bic,eng)=>{DO('kOyna:'+n);const W=CM.TOWER;for(let i=0;i<190;i++)CM.update(1/60);const G=W.G;if(!eng){G.eng.forEach(b=>{b.gone=true;G.W.remove(b)});G.eng.length=0}
 const b=G.hedefler[G.hedefler.length>>1],a=W.kartYer,q=CM.project(b.p),L=[];const f={duz:t=>0,sag:t=>60*Math.sin(t*3.14),sol:t=>-60*Math.sin(t*3.14),s:t=>45*Math.sin(t*6.28),zik:t=>55*(Math.floor(t*6)%2?1:-1)*(t>.05&&t<.95)}[bic];
 W.cizBas(0);for(let i=0;i<=40;i++){const t=i/40;L.push({x:a[0]+(q[0]-a[0])*t+f(t),y:a[1]+(q[1]-a[1])*t,t:i*12});W.cizKay(L.slice());if(i%3==0)CM.update(1/60)}for(let i=0;i<20;i++)CM.update(1/60);
 const c=W.cizimde,Y=G.onY.map(p=>p.slice()),k=!!c.kilit;const W0=c.W.length;return [b,Y,k]};
window.AT=(n,bic,eng)=>{const W=CM.TOWER,[b,Y,k]=CIZ(n,bic,eng),G=W.G;W.cizBirak();let mx=0,vmn=99,am=0,c=null;for(let i=0;i<120;i++){CM.update(1/60);c=G.cards[G.cards.length-1];if(!c)continue;if(c.loose||c.sap||c.rest)break;vmn=Math.min(vmn,V.len(c.v));let d=9;for(let g=1;g<Y.length;g++){const A=Y[g-1],B=V.sub(Y[g],A),l=V.dot(B,B);if(l<1e-9)continue;const t=Math.max(0,Math.min(1,V.dot(V.sub(c.p,A),B)/l));d=Math.min(d,V.len(V.sub(c.p,V.mad(A,B,t))))}if(c.rota&&c.ys<c.rota.L)mx=Math.max(mx,d)}return JSON.stringify([n,bic,k?'kilit':'-','fark cm',+(mx*100).toFixed(1),'vurdu',G.isabet||0,'en dusuk hiz',+vmn.toFixed(1)])}""")
for n in(1,16,41,102,181,251,299):
    for b in('duz','sag','sol','s','zik'):print(o.J(f"AT({n},'{b}',0)"))
print(o.hata[:3]);o.kapat()
