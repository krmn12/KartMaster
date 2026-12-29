# kullanım: python3 gorunum.py <kök> <port> <ilk> <son>
# 300 bölümü açar, çizer; WebGL hatası, sayfa hatası ve kararan/patlayan görüntü arar. Üç kalite düzeyi sırayla denenir.
import sys,json
import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
kok,port,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
o=Oyun(port,w=195,h=422,kok=kok);o.ac()
o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:300},(_,i)=>[i+1,7]))")
o.J("(()=>{for(let n=1;n<=300;n++){const c=ILER.oneri(n);SAVE.d.cards[c.c.id]=Math.max(SAVE.d.cards[c.c.id]||0,c.lv||1)}})()")
R={}
for n in range(a,b+1):
    R[n]=o.J(f"""(()=>{{CM.opt({{q:{n}%3}});DO('kOyna:{n}');if(!CM.TOWER.on)return 'acilmadi';ADIM(100);const w=cv.width,h=cv.height,p=new Uint8Array(w*h*4);CM.render();gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);let s=0,b=0,k=0,N=0;for(let i=0;i<p.length;i+=28){{const l=p[i]*.3+p[i+1]*.59+p[i+2]*.11;s+=l;if(l>250)b++;if(l<4)k++;N++}}return [+(s/N).toFixed(0),+(b/N).toFixed(3),+(k/N).toFixed(3),gl.getError()]}})()""")
S=[r for r in R.values() if isinstance(r,list)]
print(kok.split('/')[-1],a,b,'acilan',len(S),'glhata',sum(r[3]!=0 for r in S),'ort isik',min(r[0] for r in S),max(r[0] for r in S),'beyaz>%6',[n for n,r in R.items() if r[1]>.06],'siyah>%15',[n for n,r in R.items() if r[2]>.15],'hata',o.hata[:2]);o.kapat()
