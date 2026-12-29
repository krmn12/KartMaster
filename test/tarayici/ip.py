import os;os.makedirs('/tmp/inc',exist_ok=True)
from ort import Oyun
from PIL import Image
import math
L=[(375,667,4),(390,844,95),(430,932,220),(320,568,28)];F=[]
for i,(w,h,n) in enumerate(L):
    o=Oyun(8400+i,w,h,dsf=2);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]));for(const k of ['k062','k043','k001'])SAVE.d.cards[k]=1;SAVE.d.deste=['k062','k043','k001']")
    cd=o.cx.new_cdp_session(o.pg);T=lambda t,*P:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':j} for j,(x,y) in enumerate(P)]})
    o.J(f"DO('kOyna:{n}');ADIM(190)");o.foto('/tmp/inc/q.png');F.append(Image.open('/tmp/inc/q.png').convert('RGB').resize((int(w*800/h),800)))
    k=o.J("CM.TOWER.kartYer")
    r=o.J("(()=>{const W=CM.TOWER,m=CM.S.hand.cardM,a=[m[12],m[13],m[14]];for(const b of W.G.hedefler){const y=ENGEL.yol(W.G.eng,a,b.p,(W.G.pt||0)+.6,0,.12);if(y&&y[0])return Array.from({length:25},(_,i)=>CM.project(KAVIS.yer(a,b.p,y[0]*KAVIS.en(V.len(V.sub(b.p,a))),.6,i/24)));}const b=W.G.hedefler[0],q=CM.project(b.p),k=W.kartYer;return Array.from({length:25},(_,i)=>[k[0]+(q[0]-k[0])*i/24,k[1]+(q[1]-k[1])*i/24])})()")
    T('touchStart',tuple(r[0]))
    for j,(x,y) in enumerate(r[1:]):T('touchMove',(max(2,min(w-2,x)),y+h*.05*min(1,j/8)));o.J("ADIM(1)")
    o.J("ADIM(3)");o.foto('/tmp/inc/q.png');F.append(Image.open('/tmp/inc/q.png').convert('RGB').resize((int(w*800/h),800)));T('touchEnd');o.J("ADIM(100)");print(w,h,n,o.J("[CM.TOWER.G.atis,CM.TOWER.G.isabet]"),o.hata[:2]);o.kapat()
S=Image.new('RGB',(sum(x.width+6 for x in F),800));x=0
for f in F:S.paste(f,(x,0));x+=f.width+6
S.save('/tmp/inc/ip.png')
