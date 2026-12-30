# el ve kart sürekliliği: her karede bilek, beş parmak ucu ve eldeki kartın kameraya göre yeri ölçülür.
# ani ivme (cm/kare²), açı sıçraması ve kartın elden çıkış anındaki kopma raporlanır. kullanım: el_akis.py [kök] [port]
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
kok=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
o=Oyun(int(sys.argv[2]) if len(sys.argv)>2 else 8461,kok=kok);o.ac()
o.J("SAVE.d.saga.done=5;SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]));0")
o.J(r"""window.ORN=()=>{const S=CM.S,c=M.inv(S.cam),h=M.mul(c,S.hand.m),b=S.hand.bones,uc=k=>M.pt(h,M.pt(b.subarray((4+k*3)*16,(4+k*3)*16+16),HAND.F[k].j[3])),k=S.cards.find(x=>x.held),km=M.mul(c,S.hand.cardM);return{p:[[h[12],h[13],h[14]],...[0,1,2,3,4].map(uc)],x:[km[12],km[13],km[14]],n:V.norm([km[8],km[9],km[10]]),y:V.norm([km[4],km[5],km[6]]),t:!!k,g:S.hand.show,w:M.dir(h,[0,1,0])}};
window.ANLZ=(A,ad)=>{const L=['bilek','bas','isaret','orta','yuzuk','serce'],R={};L.forEach((n,j)=>{let m=0,t=0;for(let i=2;i<A.length;i++){if(!A[i].g||!A[i-1].g||!A[i-2].g)continue;const a=V.len(V.add(V.sub(A[i].p[j],V.mul(A[i-1].p[j],2)),A[i-2].p[j]))*100;if(a>m){m=a;t=i}}R[n]=m.toFixed(1)+'@'+(t/60).toFixed(2)});let km=0,kt=0,am=0,at=0;for(let i=1;i<A.length;i++)if(A[i].t&&A[i-1].t){const d=V.len(V.sub(A[i].x,A[i-1].x))*100,q=Math.max(Math.acos(clamp(V.dot(A[i].n,A[i-1].n),-1,1)),Math.acos(clamp(V.dot(A[i].y,A[i-1].y),-1,1)))*57.3;if(d>km){km=d;kt=i}if(q>am){am=q;at=i}}R.kart=km.toFixed(1)+'cm@'+(kt/60).toFixed(2);R.kartAci=am.toFixed(0)+'°@'+(at/60).toFixed(2);return R}""")
# hikâye
o.J("DO('story')");o.J("DO('sg:4')");o.J("DO('sgo:0')")
print('hikaye atis+cekis',o.J(r"""(()=>{const G=CM.SAGA;for(let i=0;i<20;i++)G.update(1/60);while(G.cine)G.skip();for(let i=0;i<150;i++)G.update(1/60);const A=[];for(let i=0;i<5;i++){G.update(1/60);A.push(ORN())}G.throwAt(195,330);let cik=null;for(let i=0;i<110;i++){const n0=G.cards.length,c0=CM.S.hand.cardM.slice();G.update(1/60);A.push(ORN());if(G.cards.length>n0){const k=CM.S.cards.find(x=>!x.held),m=k.m,h=CM.S.hand.cardM;cik={yer_cm:+(V.len(V.sub([m[12],m[13],m[14]],[c0[12],c0[13],c0[14]]))*100).toFixed(1),aci:+(Math.acos(clamp(V.dot(V.norm([m[8],m[9],m[10]]),V.norm([c0[8],c0[9],c0[10]])),-1,1))*57.3).toFixed(1)}}}return JSON.stringify([ANLZ(A),{cikis:cik}])})()"""))
for ad in ('bak','ritim','oyna','parmak','tart','esne','sil','yakala','iyi','kotu','zafer','uzan'):
    print('  klip',ad,o.J(f"(()=>{{const G=CM.SAGA,A=[];for(let i=0;i<60;i++)G.update(1/60);CM.ANIM.iste('{ad}');for(let i=0;i<125;i++){{G.update(1/60);A.push(ORN())}}return JSON.stringify(ANLZ(A))}})()"))
o.J("DO('sgd')");o.J("DO('sgq')")
# kule
for n in (5,120):
    o.J(f"DO('kOyna:{n}')")
    print('kule',n,o.J(r"""(()=>{const W=CM.TOWER;for(let i=0;i<150;i++)CM.update(1/60);const A=[];const m=CM.S.hand.cardM,a=[m[12],m[13],m[14]],q=W.G.hedefler[0].p,P=[];for(let i=0;i<=30;i++){const e=CM.project(KAVIS.yer(a,q,0,V.len(V.sub(q,a))/15.5,i/30));if(isFinite(e[0]))P.push({x:e[0],y:e[1],t:i*14})}W.cizBas(0);for(let k=1;k<=P.length;k+=3){W.cizKay(P.slice(0,k+1));CM.update(1/60);A.push(ORN())}W.cizKay(P);CM.update(1/60);A.push(ORN());W.cizBirak();for(let i=0;i<190;i++){CM.update(1/60);A.push(ORN())}return JSON.stringify(ANLZ(A))})()"""));o.J("DO('kCik')")
print(o.hata);o.kapat()
