# Yeni oyuncu denetimi: sıfır kayıttan ilk oturum, tıkanma noktaları, anlaşılırlık.
# kullanım: python3 yeni_oyuncu.py <port> [madde...]
import sys
from ort import Oyun
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8142,w=393,h=739);IST=[int(x) for x in sys.argv[2:]];ok=n=0;J=o.J;W=o.pg.wait_for_timeout
def b(ad,x,ek=''):
    global ok,n;n+=1;ok+=bool(x);print(' ok  ' if x else 'KALDI',ad,str(ek)[:240],flush=True)
MOD="document.getElementById('modal').textContent";SON="for(let i=0;i<400&&document.getElementById('modal').hidden;i++)CM.update(1/60)"
def kay(k):J(f"SAVE.reset();SAVE.d.kule.s=Object.fromEntries(Array.from({{length:{k}}},(_,i)=>[i+1,3]))")
def m1():
    # yalnız görünen düğmelere basarak 5. bölümün kapısından geçilir
    kay(4);J("SAVE.d.coin=1500;DO('levels')");L=[]
    for i in range(14):
        if J("CM.S.kule==1&&CM.TOWER.on"):break
        t=J("""(()=>{const g=e=>!e.disabled&&e.offsetParent,m=document.getElementById('modal'),K=m.hidden?document.getElementById('screen'):m,B=[...K.querySelectorAll('button')].filter(g);const s=B.find(b=>/saBol|saBir|saHep|saNx/.test(b.dataset.a))||B.find(b=>b.dataset.a=='saAc')||B.find(b=>/^kSan|^kAc|^kOyna/.test(b.dataset.a))||B.find(b=>/^saAl:gumus/.test(b.dataset.a));if(!s)return null;const x=s.dataset.a;s.click();return x})()""");L.append(t)
        J("CM.sandikGec&&CM.sandikGec();for(let i=0;i<500&&document.getElementById('modal').hidden&&KMUI.cur=='sandik';i++)CM.update(1/60)");W(350)
    b('5. bölüme yalnız öne çıkan düğmelerle girilir',J("CM.S.kule==1&&CM.TOWER.on&&CM.TOWER.G.L.n==5"),L)
    J("DO('kpa');DO('kCik');SAVE.reset();SAVE.d.kule.s={1:3,2:3,3:3,4:3};SAVE.d.sandik.gumus=1;DO('levels');DO('kSan');DO('saAc');CM.sandikGec();ADIM(300)");W(500);J("ADIM(5)");W(300);J("DO('saHep')");b('kaç parça kaldığı yazar','parça daha gerekiyor' in J(MOD),J(MOD)[-120:]);J("DO('close');DO('back')");b('geri tuşu bölüme döner',J("KMUI.cur=='kule'"))
def m2():
    kay(188);J("for(const c of CARDS)SAVE.d.cards[c.id]=3;SAVE.d.yen={}");R=[]
    for i in range(4):
        J("DO('kOyna:189')");R.append(J("[+document.querySelector('.ksy big')?.textContent,CM.TOWER.kart-BOLUM[188].kart]")[1]);J("for(let i=0;i<90;i++)CM.update(1/60);CM.TOWER.throwAt(5,300);for(let i=0;i<200;i++)CM.update(1/60);CM.TOWER.G.bitti='kayip';"+SON);m=J(MOD);J("DO('kCik')")
    b('yardım 2. yenilgiden sonra başlar ve artar',R==[0,0,2,3],R);b('yardım önceden söylenir','+4 kart' in m,m[-160:]);o.ac();b('yardım kayıtta kalır',J("SAVE.d.yen[189]")==4)
    J("DO('kOyna:189');CM.TOWER.G.bitti='kazan';"+SON);b('kazanınca sıfırlanır',J("SAVE.d.yen[189]===undefined"));J("DO('kCik');SAVE.d.yen={7:2};DO('kOyna:7');ADIM(5)");b('süreli bölümde ek süre',J("+document.querySelector('.ksy').textContent.match(/(\\d+) sn/)[1]")==J("BOLUM[6].sure+10"),J("document.querySelector('.ksy').textContent"));J("DO('kpa');DO('kCik')")
def m3():
    kay(0);J("DO('kOyna:1')")
    def kos(k):# rehber gerçek karelerle çalışır
        for i in range(k):J("for(let i=0;i<4;i++)CM.update(1/60)");W(30)
    kos(30);J("window.PP=[];new MutationObserver(L=>L.forEach(m=>m.addedNodes.forEach(e=>PP.push(e.textContent)))).observe(document.getElementById('pops'),{childList:true,subtree:true})");J("CM.TOWER.throwAt(20,120)");kos(60);t=J("document.querySelector('.tut').textContent");b('ıskada övgü yok, ne yapılacağı yazar','Iskaladın' in t and 'Harika' not in t,t);b('ıska yazısı çıkar',J("PP.some(x=>x.includes('Iska'))"),J('PP'))
    J("(()=>{const h=CM.TOWER.kalan()[0],p=CM.project(h);CM.TOWER.throwAt(p[0],p[1])})()");t=''
    for _ in range(30):
        kos(1);t=J("document.querySelector('.tut')?.textContent||''")
        if 'Harika' in t:break
    print('     ',J("[CM.TOWER.st,CM.TOWER.G.atis,CM.TOWER.G.isabet]"));b('isabette övgü','Harika' in t,t);J(SON);J("DO('kCik')")
def m4():
    kay(0);J("DO('duel')");W(1500);t=J("document.getElementById('screen').textContent");b('düelloda geliştirici yazısı yok','sunucu' not in t.lower() and 'antrenmanla' in t);b('basılamayan düğme yok, antrenman üstte',J("(()=>{const B=[...document.querySelectorAll('#screen .body button')].filter(b=>b.offsetParent);return B[0].dataset.a=='dlAnt'&&B.every(b=>!b.disabled)})()"));J("DO('back')")
def m5():
    kay(4);J("DO('levels');DO('kSec:5')");b('zorunlu karta gereken denir',J("document.querySelector('.kk').textContent.startsWith('Gereken kart')"));J("DO('kSec:2')");b('bitmiş bölümde önerilen denir',J("document.querySelector('.kk').textContent.startsWith('Önerilen kart')"))
def m6():
    kay(9);J("for(const c of CARDS)SAVE.d.cards[c.id]=1");R=[]
    for k in(3,10):J(f"delete SAVE.d.kule.s[{k}];DO('kOyna:{k}')");R.append(J("document.querySelector('.czy').classList.contains('git')"));J("DO('kpa');DO('kCik')")
    J("SAVE.d.kule.s={};DO('kOyna:1')");R.append(J("document.querySelector('.czy').classList.contains('git')"));b('talimat yalnız ilk bölümlerde',R==[False,True,True],R);J("DO('kpa');DO('kCik')")
def m7():
    J("DO('back');DO('rescue')");W(1500);r=J("(()=>{const w=document.getElementById('rescue').contentWindow.document,h=w.querySelector('#panel h2'),p=w.getElementById('panel');return[h.getBoundingClientRect().top-p.getBoundingClientRect().top,p.scrollTop]})()");b('Kurtarma başlığı görünür',r[0]>=0,r)
    J("document.getElementById('rescue').contentWindow.document.querySelectorAll('#grid button')[0].click()");W(900);b('Kurtarma talimatı okunur',J("(()=>{const c=document.getElementById('rescue').contentWindow.document.querySelector('canvas'),g=document.getElementById('rescue').contentWindow.KM.G(),k=g.s,d=c.getContext('2d').getImageData(g.ox+60*k,g.oy+622*k,280*k,20*k).data;let a=0;for(let i=0;i<d.length;i+=4)if(d[i]>200&&d[i+1]>180)a++;return a})()")>80);J("document.getElementById('rescue').contentWindow.document.getElementById('out').onclick()");W(300)
def m8():
    kay(30);J("DO('story');DO('sg:1')");W(500);b('Göreve Başla arkasındaki yazıyı örter',J("getComputedStyle(document.querySelector('.hkd .gb')).backgroundImage.includes('gradient')"));o.foto('/tmp/m8.png');J("DO('back')")
def m9():
    kay(299);J("for(const c of CARDS)SAVE.d.cards[c.id]=5;DO('kOyna:300');CM.TOWER.G.bitti='kazan';"+SON);b('oyunu bitiren kutlanır','300 bölümün hepsini' in J(MOD),J(MOD)[-90:]);J("DO('kCik')");kay(19);J("DO('kOyna:20');CM.TOWER.G.bitti='kazan';"+SON) if J("ILER.kartTamam(20)") else J("for(const c of CARDS)SAVE.d.cards[c.id]=1;DO('kOyna:20');CM.TOWER.G.bitti='kazan';"+SON);b('dünya bitince söylenir','dünyası bitti' in J(MOD),J(MOD)[:200]);J("DO('kCik')")
def m10():
    kay(29);J("for(const c of CARDS)SAVE.d.cards[c.id]=1;DO('kOyna:30');CM.TOWER.G.bitti='kazan';"+SON);J("DO('kHik')");b('hikâyeye tek dokunuş',J("KMUI.cur=='story'&&document.getElementById('modal').hidden"));J("DO('back')")
def m11():
    J("DO('rank')");b('rekor adı açık',J("document.getElementById('screen').textContent.includes('Şişe atışı bölümü')"));J("DO('back')")
o.ac()
for i in range(1,12):
    if not IST or i in IST:globals()['m%d'%i]()
if o.hata:print('sayfa hatası',o.hata[:2])
print(f'yeni oyuncu {ok}/{n}, sayfa hatası {len(o.hata)}');o.kapat();sys.exit(ok<n)
