# Denetim: kayıt sağlamlığı, saat, iki sekme, bellek, boşa çizim, geri bildirim. Her madde kendi kaydıyla başlar.
# kullanım: python3 denetim.py <port> [madde...]
import sys
from ort import Oyun
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8141);IST=[int(x) for x in sys.argv[2:]];ok=n=0;J=o.J
def b(ad,x,ek=''):
    global ok,n;n+=1;ok+=bool(x);print(' ok  ' if x else 'KALDI',ad,ek,flush=True)
def sil():J("SAVE.reset();SAVE.put()")
def m1():
    for ad,js in(('olmayan kart','SAVE.d.card="yok"'),('olmayan atış stili','SAVE.d.thr="q"'),('altın metin','SAVE.d.coin="abc"'),('altın eksi','SAVE.d.coin=-5'),('olmayan takı','SAVE.d.takili={iz:"q",tarz:"q",har:"q",bilek:"q"}'),('olmayan el','SAVE.d.suit="q"'),('bozuk deste','SAVE.d.deste=["q",null]'),('bozuk bölüm yıldızı','SAVE.d.kule.s={1:"x",2:7}'),('kart seviyesi 99','SAVE.d.cards.k061=99'),('hikâye 77','SAVE.d.saga.done=77')):
        sil();J(js+";SAVE.put()");o.hata.clear()
        try:
            o.ac();J("DO('cards');DO('story');DO('levels');DO('kOyna:1');ADIM(5);DO('kpa');DO('kCik');DO('ekipman');DO('back')")
            b('bozuk kayıt açılıyor: '+ad,not o.hata and J("Number.isFinite(SAVE.d.coin)&&SAVE.d.coin>=0&&!!SAVE.d.cards[SAVE.d.card]&&SAVE.d.cards.k061<6&&SAVE.d.saga.done<6&&!(SAVE.d.kule.s[1]>7)"),o.hata[:1])
        except Exception as e:b('bozuk kayıt açılıyor: '+ad,0,str(e)[:90]);o.hata.clear();o.pg.goto(o.url);J("localStorage.clear()");o.ac()
def m2():
    sil();o.ac();p=o.cx.new_page();p.goto(o.url);p.wait_for_function('document.body.dataset.ok==1',timeout=30000)
    p.evaluate("SAVE.d.coin=99999;SAVE.d.kule.s[1]=7;SAVE.put()");o.pg.wait_for_timeout(300);J("SAVE.d.coin=600;SAVE.put()")
    b('eski sekme yeni sekmenin kaydını ezmiyor',J("JSON.parse(localStorage['km.kayit1']).coin")==99999);b('oyuncuya söyleniyor',J("!document.getElementById('modal').hidden&&document.getElementById('modal').textContent.includes('sekme')"))
    J("SAVE.d.coin=1");p.close();o.pg.click('[data-a=sekme]');o.pg.wait_for_timeout(500);o.ac();b('buradan devam edince güncel kayıt',J("SAVE.d.coin")==99999)
def m3():
    sil();J("window.SI=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw 1};SAVE.put()");b('kayıt yazılamayınca bildirim',J("document.getElementById('toast').textContent.includes('kaydedilemedi')"));J("window.TT=0;Storage.prototype.setItem=SI;SAVE.put()")
def m4():
    J("window.KS=0;{const P=WebGL2RenderingContext.prototype,c=P.createVertexArray,d=P.deleteVertexArray;P.createVertexArray=function(){KS++;return c.call(this)};P.deleteVertexArray=function(x){if(x)KS--;return d.call(this,x)}}")
    J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:300},(_,i)=>[i+1,7]));for(const c of CARDS)SAVE.d.cards[c.id]=1");R=[]
    for t in range(5):
        for k in range(1+t*60,1+t*60+10):J(f"DO('kSec:{k}');DO('kOyna:{k}');ADIM(4);DO('kpa');DO('kCik')")
        R.append(J('KS'))
    b('50 bölümde model sayısı birikmiyor',R[4]<=R[1]+45,R)
def m5():
    b('saat ileri geri: en çok 2 ödül',J("""(()=>{SAVE.reset();const O=Date;let n=0;for(let i=0;i<10;i++){const k=i%2;window.Date=class extends O{constructor(...a){a.length?super(...a):super(O.now()+k*864e5)}static now(){return O.now()+k*864e5}};const a=SAVE.d.login.n;DO('login');DO('claimL');n+=SAVE.d.login.n-a}window.Date=O;return n})()""")<=2)
    b('ileri kalmış saat düzelince ertesi gün oynanır',J("""(()=>{SAVE.reset();const O=Date,ay=k=>{window.Date=class extends O{constructor(...a){a.length?super(...a):super(O.now()+k*864e5)}static now(){return O.now()+k*864e5}}};const al=()=>{const a=SAVE.d.login.n;DO('login');DO('claimL');return SAVE.d.login.n-a};ay(400);const a=al();ay(0);const b=al();ay(1);const c=al();window.Date=O;return [a,b,c].join()})()""")=='1,0,1')
    b('bedava sandık en çok 4 saat bekletir',J("(()=>{SAVE.reset();SAVE.d.ucretsiz=Date.now()+40*864e5;return ILER.ucretsiz()<=4*36e5})()"));sil()
def m6():
    J("SAVE.reset();DO('kOyna:1');CM.TOWER.G.bitti='kazan';CM.update(1/60)");b('kazanınca hemen gizlenirse kayıt var',J("(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden;return !!(JSON.parse(localStorage['km.kayit1']).kule.s[1]&1)})()"))
    c=J("SAVE.d.coin");J("for(let i=0;i<200;i++)CM.update(1/60)");b('ödül bir kez verildi',J("SAVE.d.coin")==c);J("DO('kCik')")
def m7():
    s=J("""(()=>{SAVE.reset();const D=SAVE.d;let n=1;while(ILER.kartTamam(n)||!ILER.ucret(ILER.oneri(n).c)){D.kule.s[n]=1;const q=ILER.oneri(n);if(!ILER.lv(q.c))D.cards[q.c.id]=1;n++}D.parcaK[ILER.oneri(n).c.id]=99;D.coin=0;DO('levels');DO('kSec:'+n);return document.querySelector('.kh').textContent.replace(/\\s+/g,' ')})()""");b('altın yetmeyince çıkış yolu var','Ücretsiz Dene' in s and 'altın eksik' in s,s[-90:])
def m8():
    sil();o.ac();t=J("(()=>{const t=performance.now();DO('levels');CM.update(1/60);CM.render();const px=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return Math.round(performance.now()-t)})()");b('ilk Bölümler açılışı kısa',t<1300,f'{t} ms')
def m9():
    J("SAVE.reset();SAVE.d.sezon.ay=SAVE.day()/100|0;window.DU=()=>{DO('start:duel:0');for(let i=0;i<14;i++){CM.tap(195,300+i*9);for(let k=0;k<420&&CM.state.state!='ready'&&document.getElementById('modal').hidden;k++)CM.update(1/60);if(!document.getElementById('modal').hidden)break}const r=SAVE.d.st.duels;DO('quit');return r};0")
    a=J('DU()');J('DU()');b('ikinci düello sezon puanı vermiyor',J("SAVE.d.st.duels")==2 and J("SAVE.d.sezon.p")==1,(J("SAVE.d.st.duels"),J("SAVE.d.sezon.p")))
def m10():
    R=J("""(()=>{const g=Date.prototype.getDay,R=[];for(const k of[1,4,6]){SAVE.reset();Date.prototype.getDay=()=>k;DO('kOyna:1');const x=SAVE.d.xp,c=SAVE.d.coin;CM.TOWER.G.bitti='kazan';for(let i=0;i<400&&document.getElementById('modal').hidden;i++)CM.update(1/30);R.push(SAVE.d.xp-x,SAVE.d.coin-c);DO('kCik')}Date.prototype.getDay=g;return R})()""");b('perşembe deneyim 2 kat, cumartesi altın 2 kat',R[2]==2*R[0] and R[5]>R[1]*1.4,R)
def m11():
    o.ac(False);J("window.CZ=0;{const r=R3D.render;R3D.render=function(...a){CZ++;return r.apply(this,a)}}");J("DO('gorev')");o.pg.wait_for_timeout(400);J("CZ=0");o.pg.wait_for_timeout(2000);z=J('CZ');b('menü arkası seyrek çiziliyor',2<z<=22,z)
    J("DO('rescue')");o.pg.wait_for_timeout(1200);J("window.RW=document.getElementById('rescue').contentWindow;RW.RF=0;{const r=RW.requestAnimationFrame;RW.requestAnimationFrame=f=>r.call(RW,t=>{RW.RF++;f(t)})}");o.pg.wait_for_timeout(600);a=J('RW.RF');J("RW.document.getElementById('out').onclick()");o.pg.wait_for_timeout(700);J("RW.RF=0");o.pg.wait_for_timeout(1500);k=J('RW.RF');J("DO('rescue');RW.RF=0");o.pg.wait_for_timeout(1500);b('kapalı Kurtarma çizmiyor, açılınca sürüyor',a>5 and k<=5 and J('RW.RF')>5,(a,k,J('RW.RF')));o.ac()
def m12():
    J("SAVE.reset();SAVE.d.gem=5000;SAVE.d.coin=90000")
    for a in('saAl:destan','buyV','atA:cift','exch:150:14000'):
        if a[:3]=='atA':a='atA:'+J("THROWS.find(t=>t.fiyat).id")
        J("DO('sandik')");g=J("SAVE.d.gem+SAVE.d.coin*7");J(f"DO('{a}')");x=J("SAVE.d.gem+SAVE.d.coin*7");J("DO('sorE')");b('önce soruyor, sonra alıyor: '+a,g==x and J("SAVE.d.gem+SAVE.d.coin*7")!=g);y=J("SAVE.d.gem+SAVE.d.coin*7");J("DO('sorE')");b('  ikinci onay para düşürmez',y==J("SAVE.d.gem+SAVE.d.coin*7"));J("DO('close')")
def m13():
    sil();o.ac();J("SAVE.d.sandik.gumus=1");o.pg.click('#home [data-a=sandik]');J("DO('sandik:gumus');DO('saAc');ADIM(5)");J("history.back()");o.pg.wait_for_timeout(300);J("ADIM(400)");o.pg.wait_for_timeout(400);b('sandıkta geri tuşu ödülü gösterir',J("!document.getElementById('modal').hidden&&!!document.querySelector('.ods')"));J("DO('saHep');DO('close')")
def m14():
    s=J("(()=>{SAVE.reset();DO('levels');DO('kSec:7');return document.querySelector('.kh').textContent})()");b('kilitli bölüm nedenini söyler','Önce 1. bölümü bitir' in s)
    s=J("(()=>{SAVE.d.dene={gun:SAVE.day(),n:3};let n=1;while(ILER.kartTamam(n)){SAVE.d.kule.s[n]=1;n++}DO('kSec:'+n);return document.querySelector('.kh').textContent})()");b('deneme hakkı bitince ne zaman geleceği yazar','Yarın' in s,s[-70:])
def m15():
    r=J("""(()=>{SAVE.reset();const O=Date,g=SAVE.day(),p=CM.play;let U;CM.play=(c,u)=>{U=u;return p(c,u)};DO('start:daily:0');CM.play=p;window.Date=class extends O{constructor(...a){a.length?super(...a):super(O.now()+864e5)}static now(){return O.now()+864e5}};U.end({win:true,stars:3,coins:100,score:500,xp:10,perfect:false,shots:3});const y=SAVE.d.daily.day,k=SAVE.day();window.Date=O;return[y,g,k]})()""")
    b('gece yarısını aşan mücadele başladığı günün sayılır',r[0]==r[1] and r[1]!=r[2],r);J("DO('quit')")
o.ac()
for i in range(1,16):
    if not IST or i in IST:globals()['m%d'%i]()
if 'hata' and o.hata:print('sayfa hatası',o.hata[:2])
print(f'denetim {ok}/{n}, sayfa hatası {len(o.hata)}');o.kapat();sys.exit(ok<n)
