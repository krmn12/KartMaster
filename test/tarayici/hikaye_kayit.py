# hikâye kayıt noktaları ve grafik ayarı: her bölüm her kayıt noktasından açılır, kalite üç basamakta çizilir
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
o=Oyun(8441);o.ac();o.J("SAVE.d.saga.done=5;window.G=()=>CM.SAGA");ok=n0=0
for n,m in ((1,1),(2,2),(3,2),(4,1),(5,3)):
    for cp in range(m+1):
        o.J("DO('story')");o.J(f"DO('sg:{n}')");o.J(f"DO('sgo:{cp}')")
        r=o.J("""(()=>{const e=gl.getError();for(let i=0;i<20;i++)G().update(1/60);let c=0;while(G().cine&&c++<40)G().skip();for(let i=0;i<120;i++)G().update(1/60);const P=G().pl.p,iyi=P.every(isFinite)&&G().on;const q=[];for(const k of[0,1,2]){CM.opt({q:k});G().update(1/60);R3D.render(CM.S);q.push(gl.getError())}return[iyi,q.every(x=>!x)&&!e]})()""")
        n0+=1;t=all(r) and not o.hata;ok+=t;print('TAMAM' if t else 'HATA',n,cp,r,o.hata[:2]);o.J("DO('sgd')");o.J("DO('sgq')")
print(ok,'/',n0);o.kapat()
