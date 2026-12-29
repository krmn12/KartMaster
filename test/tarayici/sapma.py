from ort import Oyun
import json
o=Oyun(8440,390,844);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]))")
for n in(130,153,211,217,181,95,220):
    r=o.J("""((n)=>{DO('kOyna:'+n);const W=CM.TOWER;for(let i=0;i<190;i++)CM.update(1/60);const G=W.G,R=[];for(const h of G.hedefler.slice(0,5)){const m=CM.S.hand.cardM,a=[m[12],m[13],m[14]],t=(G.pt||0)+.3,y=ENGEL.yol(G.eng,a,h.p,t,0,.13)||ENGEL.yol(G.eng,a,h.p,t,0,.09);if(!y){R.push('yolyok');continue}const D=V.len(V.sub(h.p,a)),B=y[0]*KAVIS.en(D),P=[];for(let i=0;i<=30;i++){const e=CM.project(KAVIS.yer(a,h.p,B,D/15.5,i/30));P.push({x:e[0],y:e[1],t:i*14})}W.cizBas(0);W.cizKay(P);CM.update(1/60);CM.update(1/60);const c=W.cizimde;
 /* cizilen dunya yolu ile istenen yol arasindaki yatay fark, engel hizasinda */let f=[];if(c.W)for(const e of G.eng){const z=e.p0[2],w=c.W.reduce((p,q)=>Math.abs(q[2]-z)<Math.abs(p[2]-z)?q:p),u=(z-a[2])/(h.p[2]-a[2]);if(u<0||u>1)continue;const g=KAVIS.yer(a,h.p,B,D/15.5,u);f.push([+(w[0]-g[0]).toFixed(2),+(w[1]-g[1]).toFixed(2)])}
 R.push([y[0],c.vur?'VUR '+c.vur.k+(c.vur.mv?' hareketli':''):c.W?'acik':'gecersiz',JSON.stringify(f.slice(0,3)),c.kilit?(c.kilit==h?'dogru':'baska'):'-']);W.cizIptal();for(let i=0;i<20;i++)CM.update(1/60)}return JSON.stringify(R)})(%d)"""%n);print(n,r)
o.kapat()
