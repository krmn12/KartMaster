# 300 bölümün sahnesinde duvar denetimi: her 7. bölümde rastgele yönlere 40 atış; kart görünen yüzeyin, kaidenin ya da askı ayağının içinden geçmemeli
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8480,w=195,h=422);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]));for(let n=1;n<=300;n++){const c=ILER.oneri(n);SAVE.d.cards[c.c.id]=5}")
T=[0,0,0];K=[]
for n in range(1,301,7):
    r=o.J("""((n)=>{let s=n*31+5;const R=()=>(s=(s*16807)%%2147483647)/2147483647;DO('kOyna:'+n);if(!CM.TOWER.on)return null;const G=CM.TOWER.G;let gec=0,car=0,at=0,iz=[];for(let i=0;i<40;i++){const a=(R()-.5)*2.4,v=(R()-.4)*.7,u=[Math.sin(a)*Math.cos(v),Math.sin(v),-Math.cos(a)*Math.cos(v)],p=[.05,1.36,KULE.PZ+CM.TOWER.rad-.45],c=G.at(p,V.mul(u,20),V.norm([-.2,.95,.24]),1+(R()*10|0),1,{});at++;let g=0,o_=c.p.slice(),ca=0;for(let k=0;k<1100&&!c.rest&&!c.sap;k++){G.step(1/480);const d=V.sub(c.p,o_),l=V.len(d);if(l>1e-6&&l<.3&&c.p[1]>.03){const h=G.sabit(o_,V.mul(d,1/l),l);if(h&&h.t>1e-4&&h.t<l-1e-4&&!g){g=1;gec++;iz.push([o_.map(x=>+x.toFixed(2)),h.mat,c.loose])}}o_=c.p.slice();if(c.loose||c.carpan)ca=1}car+=ca}DO('kpa');DO('kCik');return[at,car,gec,iz.slice(0,2)]})(%d)"""%n)
    if r:T=[a+b for a,b in zip(T,r)];
    if r and r[2]:K.append((n,r[2],r[3]))
print('atış',T[0],'yüzeye çarpan',T[1],'içinden geçen',T[2],K[:5],'hata',o.hata[:2]);o.kapat()
