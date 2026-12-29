# mağaza, ödül ve dosya denetimi: satın alma tutarları, yetersiz bakiye, yeniden açılışta koruma, boş düğme ve eksik dosya
# ön koşul: test kaydına altın ve elmas elle yazılır (raporda belirtilir)
import sys,os,time,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
kok=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
o=Oyun(8491,kok=kok);eksik=[]
o.pg.on('response',lambda r:eksik.append(r.url) if r.status>=400 and 'localhost' in r.url else None)
o.ac();J=o.J;say=[0,0]
def yaz(ad,ok,ek=''):say[0]+=bool(ok);say[1]+=1;print('TAMAM' if ok else 'HATA ',ad,ek)
D=lambda a:J(f"DO('{a}')")
B=lambda:tuple(J("[SAVE.d.coin,SAVE.d.gem]"))
def ayarla(c,g):J(f"(()=>{{SAVE.d.coin={c};SAVE.d.gem={g};SAVE.put()}})()")
# her sandık
for k in J("Object.keys(SANDIK)"):
    s=J(f"[SANDIK['{k}'].altin||0,SANDIK['{k}'].elmas||0]")
    if not any(s):continue
    ayarla(s[0],s[1]);n=J(f"SAVE.d.sandik['{k}']||0");D('shop:sandik');D('saSh:'+k);yaz('sandık '+k,B()==(0,0) and J(f"SAVE.d.sandik['{k}']")==n+1,s)
    D('saSh:'+k);yaz('  bakiye yokken alınmaz',B()==(0,0) and J(f"SAVE.d.sandik['{k}']")==n+1);D('close')
# fırlatma stili
ayarla(20000,500);t=J("THROWS.filter(x=>x.fiyat).map(x=>[x.id,x.fiyat])");c=20000
for i,f in t:D('atA:'+i);c-=f;yaz('fırlatma '+i,B()[0]==c and J(f"SAVE.d.throws.includes('{i}')"))
# klasik kart
k=J("(()=>{const c=CARDS.find(c=>!SAVE.d.cards[c.id]&&c.fiyat>0&&!c.elmas);return c&&[c.id,c.fiyat]})()")
if k:ayarla(k[1]+5,0);D('shop:kart');D('buy:'+k[0]);yaz('klasik kart',B()==(5,0) and J(f"SAVE.d.cards['{k[0]}']")==1,k)
# elmas bozdurma
ayarla(0,1000);D('shop:altin');v=J("(document.querySelector('[data-a^=\"exch:\"]')||{dataset:{a:''}}).dataset.a")
if v:g,c=map(int,v.split(':')[1:]);D(v);yaz('elmas altına çevrilir',B()==(c,1000-g),v)
# el animasyonu
ayarla(0,5000);a=J("(()=>{const h=HAREKET.find(h=>h.elmas||h.fiyat);return h&&[h.id,h.elmas||h.fiyat]})()")
if a:b=B();D('shop:anim');D('anAl:'+a[0]);D('anOk:'+a[0]);yaz('el animasyonu',B()[1]==b[1]-a[1],(a,B()));D('close')
# günün fırsatı
ayarla(50000,0);f=J("ILER.firsat()[0].altin");D('shop:firsat');D('fAl:0');yaz('günün fırsatı',B()[0]==50000-f,f)
# günlük giriş yalnız bir kez
b=B();D('claimL');b1=B();D('claimL');yaz('günlük ödül bir kez',b1!=b and B()==b1,(b,b1))
kayit=J("JSON.stringify([SAVE.d.coin,SAVE.d.gem,SAVE.d.throws,SAVE.d.cards,SAVE.d.sandik])");o.ac();yaz('yeniden açılışta aynı',J("JSON.stringify([SAVE.d.coin,SAVE.d.gem,SAVE.d.throws,SAVE.d.cards,SAVE.d.sandik])")==kayit)
# bütün ekranlar: boş düğme
J("SAVE.d.saga.done=5;SAVE.d.kule.s=Object.fromEntries(Array.from({length:299},(_,i)=>[i+1,7]))");bos=set();n=0;UI=open(os.path.join(kok,'js','ui.js'),encoding='utf8').read();AD=set(re.findall(r"ACT\.(\w+)\s*=",UI))|set(re.findall(r"(?:ACT=\{|[,{])(\w+)(?=\(|:)",UI[UI.index('ACT={'):UI.index('ACT={')+6000] if 'ACT={' in UI else ''))
for a in ['shop:firsat','shop:sandik','shop:anim','shop:kart','shop:altin','shop:elmas','cards','ekipman','kolek','hareketler','sandik:gumus','login','gorev','rewards','events','rank','vip','daily','duel','rescue','levels','story','sg:1','sg:5','sise','kSec:5','eks:@ejder','card:k062']:
    try:D(a);time.sleep(.12);L=J("[...document.querySelectorAll('[data-a]')].map(b=>b.dataset.a.split(':')[0])");n+=len(L);bos|=set(x for x in L if x and x not in AD);D('close')
    except Exception as e:yaz('ekran '+a,False,str(e)[:150])
yaz(f'{n} düğmenin hepsinin işlevi var',not bos,bos or '')
R=set()
for d,_,fs in os.walk(kok):
    if '/.git' in d or d.startswith(os.path.join(kok,'test')):continue
    for f in fs:
        if f.endswith(('.js','.css','.html')) and f!='elveri.js':R|=set(re.findall(r"assets/[\w./-]+\.(?:webp|png|jpg|mp3|woff2?)",open(os.path.join(d,f),encoding='utf8').read()))
yok=[r for r in R if not os.path.exists(os.path.join(kok,r))];yaz(f'{len(R)} sabit dosya yolu yerinde',not yok,yok or '');yaz('sunucudan eksik dosya dönmedi',not [e for e in eksik if 'favicon' not in e],eksik[:3])
yaz('sayfa hatası yok',not [h for h in o.hata if 'favicon' not in h],o.hata[:3]);print(say[0],'/',say[1]);o.kapat()
