import os;os.makedirs('/tmp/inc',exist_ok=True)
from ort import Oyun
from PIL import Image
o=Oyun(8361,390,844,dsf=2);o.ac();cd=o.cx.new_cdp_session(o.pg)
def T(t,*P):cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for i,(x,y) in enumerate(P)]})
F=[]
def f():o.foto('/tmp/inc/q.png');F.append(Image.open('/tmp/inc/q.png').convert('RGB').resize((390,844)))
def yol(n,S,hold=0):
    o.J(f"DO('kOyna:{n}');ADIM(190)")
    k=o.J("CM.TOWER.kartYer");return k
import math
o.J("SAVE.d.kule.s={1:7}");k=yol(2,0);f()
A=lambda:o.J("CM.TOWER.G.atis")
q=o.J("CM.project(CM.TOWER.G.hedefler[0].p)")
def ciz(k,q,bul,n=24,lift=42,geri=0):
    T('touchStart',(k[0],k[1]+20))
    for i in range(1,n+1):
        t=i/n;T('touchMove',(k[0]+(q[0]-k[0])*t+bul*math.sin(t*3.14),k[1]+20+(q[1]+lift-k[1]-20)*t));o.J("ADIM(1)")
ciz(k,q,-70);o.J("ADIM(8)");f();print('cizim',o.J("[!!CM.TOWER.cizimde,CM.TOWER.cizimde&&!!CM.TOWER.cizimde.kilit]"))
T('touchEnd');o.J("ADIM(24)");f();o.J("ADIM(60)");print('atis',A(),'isabet',o.J("CM.TOWER.G.isabet"))
# duz: engele carpar, kirmizi
o.J("ADIM(120)");k=o.J("CM.TOWER.kartYer");ciz(k,q,0);o.J("ADIM(6)");f()
# karta geri don: iptal
for i in range(12):t=1-i/11;T('touchMove',(k[0]+(q[0]-k[0])*t,k[1]+(q[1]+42-k[1])*t));o.J("ADIM(1)")
f();T('touchEnd');o.J("ADIM(30)");print('iptal sonrasi atis',A())
# ikinci parmak iptal
ciz(k,q,60);T('touchStart',(k[0],k[1]),(100,300));o.J("ADIM(4)");T('touchEnd');o.J("ADIM(30)");print('ikinci parmak sonrasi',A(),o.J("!!CM.TOWER.cizimde"))
# kamera
a=o.J("CM.TOWER.oa");T('touchStart',(100,250));[T('touchMove',(100+i*8,250)) for i in range(12)];T('touchEnd');o.J("ADIM(20)");print('kamera dondu',round(o.J("CM.TOWER.oa")-a,2),A())
# oneri + S, uzak bolum
o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:300},(_,i)=>[i+1,7]))")
k=yol(155,0);f();q=o.J("CM.project(CM.TOWER.G.hedefler[0].p)");T('touchStart',(k[0],k[1]))
for i in range(1,31):
    t=i/30;T('touchMove',(k[0]+(q[0]-k[0])*t+70*math.sin(t*6.28),k[1]+(q[1]+42-k[1])*t));o.J("ADIM(1)")
f();T('touchEnd');o.J("ADIM(30)");f()
S=Image.new('RGB',(len(F)*300,650))
for i,x in enumerate(F):S.paste(x.resize((300,649)),(i*300,0))
S.save('/tmp/inc/dok.png');print(o.hata[:3]);o.kapat()
