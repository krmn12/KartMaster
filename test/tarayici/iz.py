from ort import Oyun
import json
o=Oyun(8431,390,844);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]))")
src=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'dogru.py')).read();i=src.index('o.J("""window.SEK=')+7;j=src.index('""")',i);o.J(src[i:j])
for n,s in((41,'duz'),(41,'S'),(41,'S_alt'),(251,'tersS'),(41,'zikzak')):
    r=json.loads(o.J("""((n,s)=>{DO('kOyna:'+n);const W=CM.TOWER;for(let i=0;i<190;i++)CM.update(1/60);const G=W.G;G.eng.forEach(b=>{b.gone=true;G.W.remove(b)});G.eng.length=0;const b=G.hedefler[0];W.cizBas(0);for(let i=0;i<30;i++)CM.update(1/60);const a=W.kartYer,q=CM.project(b.p),L=[];for(let i=0;i<=60;i++){const t=i/60;L.push({x:a[0]+(q[0]-a[0])*t+SEK[s](t),y:a[1]+(q[1]-a[1])*t,t:i*12})}W.cizKay(L);for(let i=0;i<4;i++)CM.update(1/60);const A=G.onA;W.cizBirak();const R=[];for(let i=0;i<34;i++){CM.update(1/120);const c=G.cards[G.cards.length-1],m=CM.S.cards.length&&c?CM.S.cards.find(x=>!x.held)||CM.S.cards[0]:null;const p=c?(m?[m.m[12],m.m[13],m.m[14]]:c.p):null;const e=c?CM.project(p):W.kartYer;R.push([c?'u':'e',Math.round(e[0]),Math.round(e[1]),Math.round(seg(e,A)),c?+V.dot(V.sub(p,[CM.S.cam[12],CM.S.cam[13],CM.S.cam[14]]),[-CM.S.cam[8],-CM.S.cam[9],-CM.S.cam[10]]).toFixed(1):0]);if(c&&(c.sap||c.loose))break}return JSON.stringify(R)})(%d,'%s')"""%(n,s)))
    print(n,s,' '.join(f"{a}{x},{y}({d};{z}m)" for a,x,y,d,z in r[14:]))
print(o.hata[:2]);o.kapat()
