# Kurtarma denetimi: 50 bölüm gerçek sayfada çözülür, kayıt/altın/yıldız/envanter/kilit kuralları, dokunma, kurtuluş sahnesi, hız.
# kullanım: python3 kurtarma.py <port>   (çözümler: node test/kurtarma_coz.js --yaz test/kurtarma_cozum.json)
import sys,os,re,json
from ort import Oyun
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8171,w=393,h=739);pg=o.pg;W=pg.wait_for_timeout;KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');ok=n=0;TEK=o.url.replace('index','kurtarma')
def b(ad,x,ek=''):
    global ok,n;n+=1;ok+=bool(x);print(' ok  ' if x else 'KALDI',ad,str(ek)[:300],flush=True)
J=o.J
def kay(d):
    pg.goto(TEK);J(f"localStorage.setItem('kmk',JSON.stringify({json.dumps(d)}))");pg.goto(TEK);pg.wait_for_function("window.KM&&document.querySelectorAll('#grid button').length==50");W(300)
KY="JSON.parse(localStorage.kmk)"
# 1 kaynak
E=re.compile('[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF]')
b('hiç emoji yok',not any(E.search(open(os.path.join(KOK,f),encoding='utf8').read()) for f in('kurtarma.html','js/kurtarma-cekirdek.js','js/kurtarma-bolum.js')))
# 2 eski kayıt
kay(dict(coin=777,stars={'1':3,'2':1},inv=[0,2,0,1,0],open=3))
b('eski kayıt korunur (yeni alanlar olmadan)',J("[KM.save().coin,KM.save().stars[2],KM.save().inv[1],KM.save().open].join()")=='777,1,2,3')
b('bölüm kilitleri',J("[...document.querySelectorAll('#grid button')].map(b=>b.disabled?0:1).join('')")=='111'+'0'*47)
kay({});b('boş kayıtla açılır',J("[KM.save().coin,KM.save().open].join()")=='0,1')
# 3 gerçek dokunuşla ilk bölüm
pg.locator('#grid button').first.click();W(600);r=J("(()=>{const r=document.getElementById('c').getBoundingClientRect(),g=KM.G();return[r.left+g.ox/g.d,r.top+g.oy/g.d,g.s/g.d]})()");C=o.cx.new_cdp_session(pg);P=lambda x,y:dict(x=r[0]+x*r[2],y=r[1]+y*r[2])
def ciz(N,birak=True):
    C.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[P(*N[0])]))
    for a,c in zip(N,N[1:]):
        for i in range(1,9):C.send('Input.dispatchTouchEvent',dict(type='touchMove',touchPoints=[P(a[0]+(c[0]-a[0])*i/8,a[1]+(c[1]-a[1])*i/8)]))
    if birak:C.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
ciz([(200,600),(204,594)]);W(100);b('kısa dokunuş kart harcamaz',J("KM.used")==0)
S=json.load(open(os.path.join(KOK,'test','kurtarma_cozum.json')));k0=J("KM.left");ciz(S['1'][0]['P']);W(150);b('parmak çizgisi kartı uçurur',J("!!KM.W.kart||KM.used==1") and J("KM.left")==k0-1)
pg.wait_for_function("KM.mod=='sonuc'",timeout=40000);d=J(KY);b('ilk kazanç kuralı 20+2+15+25',d['coin']==62 and d['stars']=={'1':3} and d['open']==2,d)
W(1300);b('sonuçta 3 yıldız resmi ve sayılan altın',J("document.querySelectorAll('.yl i.a').length")==3 and J("document.getElementById('alt').textContent")=='+62')
pg.locator('#next').click();W(300);b('sonraki bölüme geçer',J("KM.L.n")==2 and J("document.getElementById('panel').style.display")=='none')
# 4 çizim yarıda kesilince kart gitmez
ciz([(200,600),(120,300)],False);C.send('Input.dispatchTouchEvent',dict(type='touchCancel',touchPoints=[]));W(80);b('iptal edilen çizim kart harcamaz',J("KM.used")==0)
# 5 50 bölüm gerçek sayfada, sırayla
kay({});J('KM.dur=true');K=[];TOP=0;INV=[0]*5
for i in range(1,51):
    J(f"KM.start({i})");J("for(let i=0;i<.4/KURT.DT;i++)KM.tek()")
    for q in S[str(i)]:
        J(f"for(let i=0;i<{q['bk']}/KURT.DT;i++)KM.tek()") if q['bk'] else 0
        J("(async()=>{const q=%s,R=[];for(let i=1;i<q.P.length;i++){const a=q.P[i-1],b=q.P[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6));for(let j=0;j<n;j++)R.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}R.push(q.P[q.P.length-1]);KM.sec(q.k);KM.firlat(KURT.yolYap(R));const ks=KM.L.E.some(e=>e.sure);for(let i=0;i<(ks?1.1:5)/KURT.DT;i++){KM.tek();if(!KM.W.kart&&i>30&&(ks||KURT.durgun(KM.W)))break}})()"%json.dumps(q))
    J("KM.ilerle(9)");d=J(KY);s=d['stars'].get(str(i),0);u=J("KM.used");g=20+i*2+s*5+(25 if u==1 else 0);TOP+=g
    if i%5==0:INV[4 if i==50 else 3 if i%20==0 else 2 if i%10==0 else 1]+=1
    if not(s and d['coin']==TOP and d['open']==min(50,i+1) and d['inv']==INV):K.append((i,s,u,J("KM.mod"),d['coin'],TOP,d['inv']));TOP=d['coin'];INV=d['inv']
b('50 bölüm sayfada bitirildi; altın, yıldız, kilit, envanter kuralları',not K,K[:5]);d=J(KY);b('50 yıldızlı bölüm',len(d['stars'])==50,sum(d['stars'].values()))
J("KM.dur=false");J("KM.start(1)");J("KM.ilerle(.4)")
c0=d['coin'];q=S['1'][0]['P'];ciz(q);J("KM.ilerle(14)");d2=J(KY);b('tekrar oynanışta 5+5 altın, yıldız düşmez',d2['coin']==c0+10 and d2['stars']['1']==3,d2['coin']-c0)
# 6 envanter kartı harcanır, yenilgi ve yardım
kay(dict(coin=5,stars={'1':3},inv=[0,1,0,0,0],open=5));J("KM.start(1)");J("KM.sec(1)");J("KM.firlat(KURT.yolYap(Array.from({length:40},(_,i)=>[200-i*4,600-i*5])))");d=J(KY);b('özel kart envanterden düşer',d['inv'][1]==0)
for t in range(2):
    J("KM.start(1)")
    for _ in range(9):J("KM.sec(0)");J("KM.firlat(KURT.yolYap(Array.from({length:40},(_,i)=>[200-i*4,600-i*2])))");J("KM.ilerle(3)")
    b(f'kart bitince yenilgi ekranı {t+1}',J("KM.mod")=='sonuc' and J("!!document.getElementById('again')&&!document.getElementById('next')"))
d=J(KY);b('yenilgi altın ve ilerlemeyi bozmaz',d['coin']==5 and d['open']==5 and d['stars']=={'1':3});pg.locator('#again').click();b('iki yenilgiden sonra +1 kart',J("KM.left")==5,J("KM.left"))
# 7 kurtuluş sahnesi kare kare
J("KM.start(2)");J("KM.ilerle(.4)");J("KM.firlat(KURT.yolYap(%s.flatMap((p,i,a)=>i?Array.from({length:20},(_,j)=>[a[i-1][0]+(p[0]-a[i-1][0])*(j+1)/20,a[i-1][1]+(p[1]-a[i-1][1])*(j+1)/20]):[p])))"%json.dumps(S['2'][0]['P']));KR=set()
for _ in range(160):J("KM.ilerle(.05)");J("KM.ciz()");KR.add(J("KM.sahne?KM.kare:-1"))
b('sahne: korku, eğilme, yürüme, sevinme, teşekkür kareleri',{5,18,23}<=KR and len(KR&set(range(10,18)))>=6 and KR&{20,21,22},sorted(KR))
# 8 çizim: her ortam ve bölüm hatasız, süre
J("KM.start(1)");SU=[]
for i in range(1,51):
    J(f"KM.start({i})");W(25);SU.append(J("(()=>{KM.ciz();const t=performance.now();for(let i=0;i<10;i++)KM.ciz();return(performance.now()-t)/10})()"))
b('çizim komutları kare başına kısa',max(SU)<16,f'en çok {max(SU):.1f} ms, ort {sum(SU)/50:.1f} ms (işlemcide, bu bilgisayar)')
YK=sum(os.path.getsize(os.path.join(KOK,'assets/k',f)) for f in os.listdir(os.path.join(KOK,'assets/k')));b('görsellerin toplamı 2,5 MB altında',YK<2.5e6,f'{YK/1e6:.2f} MB')
# 9 oyun içinden: açılış, altın bağı, kapanış
for e,(w,h) in enumerate(((320,568),(393,739),(430,932),(844,390))):
    pg.set_viewport_size(dict(width=w,height=h));W(250);T=J("(()=>{const g=KM.G(),r=document.getElementById('cards').getBoundingClientRect();return[g.ox>=-1,g.oy+g.s*60>=-1,g.oy+640*g.s<=g.h+1,r.bottom<=innerHeight+1,document.documentElement.scrollWidth<=innerWidth]})()");b(f'ekran {w}×{h}',all(T),T)
pg.set_viewport_size(dict(width=393,height=739));o.ac(False);J("SAVE.reset();localStorage.removeItem('kmk');DO('rescue')");W(1800);J("(()=>{const w=document.getElementById('rescue').contentWindow;w.KM.save().coin=33;w.document.getElementById('ses').onclick()})()");W(200)
J("document.getElementById('rescue').contentWindow.document.getElementById('out').onclick()");W(300);b('çıkış ana menüye döner',J("document.getElementById('rescue').hidden"))
b('hata yok',not o.hata,o.hata[:3]);print(f'{ok}/{n}');o.kapat();sys.exit(ok!=n)
