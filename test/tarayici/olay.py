# dokunma olaylari: iptal, ikinci parmak, ekran disi, pointercancel, kopan yakalama, arka plan, bozuk veri
from ort import Oyun
o=Oyun(8432,390,844);o.ac();o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]))");cd=o.cx.new_cdp_session(o.pg)
def T(t,*P):cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for i,(x,y) in enumerate(P)]})
H=[]
def yaz(ad,ok,ek=''):H.append(ok);print('TAMAM' if ok else 'HATA ',ad,ek)
o.J("DO('kOyna:16');ADIM(190)");A=lambda:o.J("CM.TOWER.G.atis");C=lambda:o.J("!!CM.TOWER.cizimde")
def hazir():
    o.J("(()=>{for(let i=0;i<400&&(CM.TOWER.st!='ready');i++)CM.update(1/60);CM.render()})()");return o.J("CM.TOWER.kartYer"),o.J("CM.project(CM.TOWER.G.hedefler.find(b=>!CM.TOWER.G.dustu(b)&&!b.gone).p)")
def ciz(k,q,n=16,son=1):
    T('touchStart',(k[0],k[1]))
    for i in range(1,n+1):t=i/n*son;T('touchMove',(k[0]+(q[0]-k[0])*t,k[1]+(q[1]+42-k[1])*t));o.J("ADIM(1)")
k,q=hazir();ciz(k,q);T('touchEnd');o.J("ADIM(30)");a=A();yaz('normal cizim atar',a==1)
k,q=hazir();ciz(k,q)
for i in range(12):t=1-i/11;T('touchMove',(k[0]+(q[0]-k[0])*t,k[1]+(q[1]+42-k[1])*t));o.J("ADIM(1)")
T('touchEnd');o.J("ADIM(30)");yaz('karta geri donup birakinca iptal',A()==a and not C())
k,q=hazir();ciz(k,q);T('touchStart',(k[0],k[1]),(80,200));o.J("ADIM(3)");y=C();T('touchEnd');o.J("ADIM(30)");yaz('ikinci parmak iptal eder',A()==a and not y)
k,q=hazir();ciz(k,q);T('touchEnd');o.J("ADIM(30)");a+=1;yaz('iptalden sonra yeniden cizilir',A()==a)
k,q=hazir();ciz(k,q);T('touchCancel');o.J("ADIM(30)");yaz('pointercancel atis yapmaz',A()==a and not C())
k,q=hazir();ciz(k,q,10,.7)
for x,y in((420,400),(700,300),(-60,250),(200,-80),(q[0],q[1]+42)):T('touchMove',(x,y));o.J("ADIM(2)")
s=o.J("(()=>{const c=CM.TOWER.cizimde;return !!c&&c.Y.every(p=>p.x>=0&&p.x<=390&&p.y>=0&&p.y<=844)})()");T('touchEnd');o.J("ADIM(40)");n=A();yaz('ekran disina tasip donen cizgi gecerli kalir',s and n==a+1,n-a);a=n
k,q=hazir();ciz(k,q,10,.7);T('touchMove',(900,-300));o.J("ADIM(3)");T('touchEnd');o.J("ADIM(60)");n=A();yaz('ekran disinda birakma hata vermez',not C() and n-a in(0,1),f'atis {n-a}');a=n
k,q=hazir();ciz(k,q);o.J("dispatchEvent(new Event('blur'));Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden");o.J("ADIM(3)");y=C();T('touchEnd');o.J("ADIM(30)");yaz('uygulama arka plana gidince iptal',not y and A()==a)
yaz('arka planda oyun kendini duraklatir',o.J('CM.TOWER.paused'));o.J("DO('kDev');ADIM(5)");k,q=hazir();ciz(k,q);o.J("document.getElementById('sgp').dispatchEvent(new PointerEvent('lostpointercapture',{pointerId:-1}))");y=C();T('touchEnd');o.J("ADIM(30)");a+=1;yaz('baska parmagin olayi cizimi bozmaz',y and A()==a)
k,q=hazir();ciz(k,q);o.J("DO('kpa')");T('touchEnd');o.J("DO('kDev')");o.J("ADIM(40)");n=A();yaz('duraklatma sirasinda birakma',not C() and not o.hata,f'atis {n-a}');a=n
o.J("DO('kTek');ADIM(190)");k,q=hazir();ciz(k,q);o.J("DO('kpa');DO('kCik')");T('touchEnd');yaz('cizerken bolumden cikis',not o.hata)
# bozuk veri
r=o.J("""(()=>{DO('kOyna:16');for(let i=0;i<190;i++)CM.update(1/60);const W=CM.TOWER,G=W.G,R={null_:0,yol:0,nan:0,hata:0};let sd=5;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,B=[NaN,Infinity,-Infinity,0,-1e6,1e6,undefined];
 for(let i=0;i<1500;i++){const n=rn()*30|0,Y=[];for(let j=0;j<n;j++)Y.push(rn()<.12?{x:B[rn()*7|0],y:B[rn()*7|0],t:0}:rn()<.05?null:{x:rn()*390,y:rn()<.3?400:rn()*844,t:j});if(i%7==0)Y.forEach(p=>{if(p){p.x=200;p.y=300}});
  try{const a=CIZIM.uc(Y,844,i%2),b=a&&CIZIM.sade(a);if(!b){R.null_++;continue}const w=CIZIM.dunya({Y:b,p:i%5?[.1,1.3,1]:[NaN,1,1],q:i%3?[0,1.2,-4.5]:[rn()-.5,rn()*2,-rn()*20],cam:CM.S.cam,fov:CM.S.fov,H:844,pr:p=>CM.project(p)});if(!w){R.null_++;continue}const y=YOL.kur(w);if(!y){R.null_++;continue}const c={p:y.P[0],v:V.mul(y.T[0],y.S[0]),rota:y,ys:0,spin:40};for(let k=0;k<900&&c.rota;k++)YOL.adim(c,1/480);if(![...c.p,...c.v].every(isFinite))R.nan++;R.yol++}catch(e){R.hata++;R.m=String(e)}}
 for(const W2 of [null,[],[[0,1,2]],[[0,1,2],[0,1,2]],[[NaN,0,0],[1,1,1]],[[0,0,0],[0,0,-.05]]])try{if(YOL.kur(W2))R.hata++}catch(e){R.hata++;R.m=String(e)}
 /* oyunun icinden: bozuk noktalarla atis */let atis=G.atis;for(const Y of [[],[{x:NaN,y:NaN}],[{x:200,y:500},{x:NaN,y:200}],Array.from({length:20},()=>({x:200,y:500,t:0})),Array.from({length:20},(_,i)=>({x:Infinity,y:i}))]){W.cizBas(1);W.cizKay(Y);CM.update(1/60);W.cizBirak();for(let i=0;i<20;i++)CM.update(1/60)}R.oyunAtis=G.atis-atis;R.kam=[...CM.S.cam].every(isFinite);return R})()""");yaz('bozuk veri: NaN ve hata yok',r['nan']==0 and r['hata']==0 and r['oyunAtis']==0 and r['kam'],r)
yaz('sayfa hatasi yok',not o.hata,o.hata[:2]);print(sum(H),'/',len(H));o.kapat()
