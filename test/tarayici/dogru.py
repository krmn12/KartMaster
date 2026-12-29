# cizilen cizgi / onizleme / gercek ucus karsilastirmasi. Olculer: px = 390x844 ekranda
from ort import Oyun
import json,sys
kok=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..')
o=Oyun(8430,390,844,kok=kok);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]))")
o.J("""window.SEK={duz:t=>0,yay_sag:t=>70*Math.sin(t*3.1416),yay_sol:t=>-70*Math.sin(t*3.1416),S:t=>55*Math.sin(t*6.2832),tersS:t=>-55*Math.sin(t*6.2832),S_alt:t=>t<.6?55*Math.sin(t/.6*6.2832):0,viraj:t=>t<.55?t/.55*85:85*(1-(t-.55)/.45),zikzak:t=>40*Math.asin(Math.sin(t*15.708))/1.5708};
window.seg=(p,A)=>{let d=1e9;for(let i=1;i<A.length;i++){const a=A[i-1],b=A[i],x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1)));d=Math.min(d,Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t))}return d};
window.DT=(n,s)=>{DO('kOyna:'+n);const W=CM.TOWER;for(let i=0;i<190;i++)CM.update(1/60);const G=W.G;G.eng.forEach(b=>{b.gone=true;G.W.remove(b)});G.eng.length=0;const b=G.hedefler[G.hedefler.length>>1];W.cizBas(0);for(let i=0;i<30;i++)CM.update(1/60);
 const a=W.kartYer,q=CM.project(b.p),L=[];for(let i=0;i<=60;i++){const t=i/60;L.push({x:a[0]+(q[0]-a[0])*t+SEK[s](t),y:a[1]+(q[1]-a[1])*t,t:i*12})}W.cizKay(L);for(let i=0;i<4;i++)CM.update(1/60);if(!W.cizimde.W)return JSON.stringify([n,s,'CIZGI YOK']);
 const Y=G.onY.map(p=>p.slice()),A=G.onA,d=L.map(p=>seg([p.x,p.y],A)).slice(8,58),ort=d.reduce((x,y)=>x+y)/d.length,mx=Math.max(...d);
 /* kirilma: ilk bolumde ekrandaki en buyuk yon degisimi (derece) */const D=[A[0]];for(const p of A)if(Math.hypot(p[0]-D[D.length-1][0],p[1]-D[D.length-1][1])>9)D.push(p);let kir=0;for(let i=1;i<Math.min(D.length-1,9);i++){const u=[D[i][0]-D[i-1][0],D[i][1]-D[i-1][1]],v=[D[i+1][0]-D[i][0],D[i+1][1]-D[i][1]];kir=Math.max(kir,Math.abs(Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]))*57.3)}
 const EL=W.cizimde.el.slice();W.cizBirak();let elf=0,f=0,h=99,c=null,ilk=null;for(let i=0;i<150;i++){CM.update(1/60);c=G.cards[G.cards.length-1];if(!c){if(W.st=='windup'){const w=W.kartYer;if(w[1]<EL[0][1]-6&&w[1]>EL[EL.length-1][1])elf=Math.max(elf,seg(w,EL))}continue}if(c.loose||c.sap||c.rest)break;h=Math.min(h,V.len(c.v));if(c.rota&&c.ys<c.rota.L){let e=9;for(let g=1;g<Y.length;g++){const P=Y[g-1],B=V.sub(Y[g],P),l=V.dot(B,B);if(l<1e-9)continue;const t=Math.max(0,Math.min(1,V.dot(V.sub(c.p,P),B)/l));e=Math.min(e,V.len(V.sub(c.p,V.mad(P,B,t))))}if(ilk==null)ilk=e;f=Math.max(f,e)}}
 return JSON.stringify([n,s,+ort.toFixed(1),+mx.toFixed(1),+kir.toFixed(0),+((ilk||0)*100).toFixed(1),+(f*100).toFixed(1),G.isabet||0,+h.toFixed(1),+elf.toFixed(1)])}""")
T={}
for n in(1,8,16,30,41,55,69,77,90,102,118,134,150,166,181,200,218,251,275,299):
    for s in('duz','yay_sag','yay_sol','S','tersS','S_alt','viraj','zikzak'):
        r=json.loads(o.J(f"DT({n},'{s}')"));T.setdefault(s,[]).append(r)
print('sekil      cizgi-onizleme px ort/en | ilk kirilma derece en | onizleme-ucus cm ilk/en | isabet')
for s,L in T.items():
    K=[r for r in L if len(r)>4];print(s.ljust(9),round(sum(r[2] for r in K)/len(K),1),max(r[3] for r in K),'|',max(r[4] for r in K),'|',max(r[5] for r in K),max(r[6] for r in K),'|',sum(1 for r in K if r[7]),'/',len(L),'hiz en az',min(r[8] for r in K),'| el px en',max(r[9] for r in K))
print(o.hata[:3]);o.kapat()
