# gerçek dokunma olaylarıyla, engeller yerindeyken: çizgi, önizleme, uçuş ve bırakma anı
from ort import Oyun
import json,math
o=Oyun(8482);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]))");cd=o.cx.new_cdp_session(o.pg)
def T(t,*P):cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':0} for x,y in P]})
o.J("""window.seg=(p,A)=>{let d=1e9;for(let i=1;i<A.length;i++){const a=A[i-1],b=A[i],l=a.length,D=b.map((x,k)=>x-a[k]);let n=0,m=0;for(let k=0;k<l;k++){n+=(p[k]-a[k])*D[k];m+=D[k]*D[k]}const t=Math.max(0,Math.min(1,n/(m||1)));let e=0;for(let k=0;k<l;k++)e+=(p[k]-a[k]-D[k]*t)**2;d=Math.min(d,Math.sqrt(e))}return d}""")
S={'duz':lambda t:0,'S':lambda t:55*math.sin(t*6.2832),'tersS':lambda t:-55*math.sin(t*6.2832),'zikzak':lambda t:40*math.asin(math.sin(t*15.708))/1.5708}
for s,f in S.items():
  R=[]
  for n in (1,16,41,77,95,118,134,153,200,211,240,275):
    o.J(f"DO('kOyna:{n}');ADIM(190)");k=o.J("CM.TOWER.kartYer");q=o.J("CM.project(CM.TOWER.G.hedefler[CM.TOWER.G.hedefler.length>>1].p)")
    L=[[k[0]+(q[0]-k[0])*i/45+f(i/45),k[1]+(q[1]+42-k[1])*i/45] for i in range(46)]
    T('touchStart',L[0])
    for p in L[1:]:T('touchMove',p);o.J("CM.update(1/60)")
    o.pg.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(0))))");o.J("ADIM(3)");n0=o.J("CM.TOWER.cizimde.Y.length");assert n0>=46,n0;L2=[[p[0],p[1]-42*min(1,i/8)] for i,p in enumerate(L)]
    r=json.loads(o.J("""(L=>{const W=CM.TOWER,G=W.G;if(!W.cizimde||!W.cizimde.W)return '"CIZGI YOK"';window.YY=G.onY.map(p=>p.slice());const Y=(W.cizimde.ham||W.cizimde.Y).map(p=>Array.isArray(p)?[p[0],p[1]]:[p.x,p.y]);window.P0=W.cizimde.yol.P.map(p=>[...p]);const AA=G.onA.filter(p=>isFinite(p[0])&&isFinite(p[1]));window.BOZ=G.onA.length-AA.length;const d=Y.map(p=>seg(p.slice(0,2),AA.map(p=>p.slice(0,2)))).slice(4,-3);const v=W.cizimde.vur;return JSON.stringify([d.reduce((a,b)=>a+b,0)/d.length,Math.max(...d),v?(v.mat||'?'):'-',BOZ,Y.length])})(0)"""))
    T('touchEnd')
    u=json.loads(o.J("""(()=>{const G=CM.TOWER.G;let P1=null,ort=0,f=0,c,say=0,f2=0,Y2=G.onY.map(p=>p.slice()),yf=0;for(const p of Y2)yf=Math.max(yf,seg(p,YY));for(let i=0;i<170;i++){CM.update(1/60);c=G.cards[G.cards.length-1];if(!c)continue;if(c.loose||c.sap||c.rest)break;if(c.rota&&c.ys<c.rota.L){const e=seg([...c.p],YY);if(!P1)P1=c.rota.P.map(p=>[...p]);if(c.ys<c.rota.L-.35)ort=Math.max(ort,seg([...c.p],P1));f2=Math.max(f2,seg([...c.p],Y2));if(e>f){f=e;window.EN=[+c.ys.toFixed(2),+c.rota.L.toFixed(2),G.cards.length,c.p.map(x=>+x.toFixed(2)),YY[0].map(x=>+x.toFixed(2)),YY[YY.length-1].map(x=>+x.toFixed(2)),YY.length,G.eng.length]}say++}}let dg=0;if(P1)for(const p of P1)dg=Math.max(dg,seg(p,P0));return JSON.stringify([f*100,G.isabet||0,G.atis,+(yf*100).toFixed(1),+(f2*100).toFixed(1),+(dg*100).toFixed(1),+(ort*100).toFixed(1)])})()"""))
    R.append((n,r,u))
  print(s,[(x[0],[round(a,1) if isinstance(a,float) else a for a in x[1]],round(x[2][0],1),x[2][1:]) for x in R]);print('  sayisal olmayan',[x for x in R if isinstance(x[1],list) and x[1][0] is None]);K=[x for x in R if isinstance(x[1],list) and x[1][0] is not None]
  print(s,'cizgi-onizleme px ort',round(sum(x[1][0] for x in K)/len(K),1),'en',round(max(x[1][1] for x in K),1),'| onizleme-ucus cm en',round(max(x[2][0] for x in K),1),'| atilan',sum(x[2][2] for x in R),'/',len(R),'isabet',sum(1 for x in R if x[2][1]),'| onizlemede engel',[x[0] for x in K if x[1][2] not in('-','c')],'| isabetsiz',[(x[0],x[1] if isinstance(x[1],str) else x[1][2]) for x in R if not x[2][1]],flush=True)
print('sayfa hatasi',o.hata[:3]);o.kapat()
