# cizim gecikmesi ve kare suresi: gercek oyun dongusu, islemci 1x/4x/6x yavaslatilmis. EKRAN KARTI YOK: cizim yazilimla
from ort import Oyun
import time,json,sys
kok=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..')
o=Oyun(8433,390,844,kok=kok);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]))");cd=o.cx.new_cdp_session(o.pg)
for hz in(1,4,6):
    cd.send('Emulation.setCPUThrottlingRate',{'rate':hz})
    for n in(16,150,240):
        r=json.loads(o.J("""((n)=>{DO('kOyna:'+n);const W=CM.TOWER;for(let i=0;i<190;i++)CM.update(1/60);const k=W.kartYer,q=CM.project(W.G.hedefler[0].p),P=[];W.cizBas(1);const K=[],S=[];for(let i=0;i<=90;i++){const t=i/90;P.push({x:k[0]+(q[0]-k[0])*t+45*Math.sin(t*6.28),y:k[1]+(q[1]+42-k[1])*t,t:i*8});const a=performance.now();W.cizKay(P);CM.update(1/60);document.querySelector('.yolc')&&document.querySelector('.yolc').getBoundingClientRect();K.push(performance.now()-a)}W.cizIptal();for(let i=0;i<60;i++){const a=performance.now();CM.update(1/60);S.push(performance.now()-a)}const m=A=>{A=A.slice().sort((a,b)=>a-b);return [+A[A.length>>1].toFixed(2),+A[A.length*.95|0].toFixed(2)]};return JSON.stringify([m(K),m(S)])})(%d)"""%n))
        print(f'islemci {hz}x yavas, bolum {n}: cizim islemi ms orta/95% {r[0]}  cizmeden {r[1]}')
o.kapat()
