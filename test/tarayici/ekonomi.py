# Ekonomi denetimi: yeni oyuncu 300 bölümü yalnız bölüm ödülü, ücretsiz deneme olmadan ve sandıkla geçebiliyor mu?
# Kart parayla alınmaz; kart şartı sandıktan çıkan parçayla karşılanır. Ayrıca satın alma ve kayıt kuralları denenir.
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
kok=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'));o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8490,kok=kok);o.ac();J=o.J;say=[0,0]
def yaz(ad,ok,ek=''):say[0]+=bool(ok);say[1]+=1;print('TAMAM' if ok else 'HATA ',ad,ek)
r=J("""(()=>{const K=[];for(let z=0;z<20;z++){SAVE.reset();const d=SAVE.d;let sb=0,bek=0,enb=0,ac=0,tak=[];d.sandik.gumus=0;for(let n=1;n<=300;n++){let g=0;while(!ILER.kartTamam(n)&&g++<400){const c=ILER.oneri(n).c;if(ILER.hazir(c)&&ILER.yukselt(c))continue;let t=null;for(const k of['destan','efsane','epik','altin','gumus']){const s=SANDIK[k];if(s.elmas?d.gem>=s.elmas:d.coin>=s.altin){t=k;break}}
   if(!t){/* parası bitti: bitirdiği bölümü yeniden oynar */const o=120+(n-1)*8;d.coin+=Math.round(o*.2)+0;bek++;enb=Math.max(enb,g);continue}const s=SANDIK[t];d.coin-=s.altin;d.gem-=s.elmas;d.sandik[t]++;ILER.ac(t);ac++}
   if(!ILER.kartTamam(n)){tak.push(n);break}d.kule.s[n]=1;const b=BOLUM[n-1];d.coin+=120+n*8+b.zor*40;if(n%5==0)d.gem+=5+(n/50|0)*2;}
  K.push([Object.keys(d.kule.s).length,ac,bek,CARDS.filter(c=>d.cards[c.id]).length,d.coin,tak])}SAVE.reset();return K})()""")
yaz('300 bölüm sandıkla geçilir (20 oyuncu)',all(x[0]==300 for x in r),'tekrar oynama en çok %d, ortalama %.0f; açılan sandık ort. %.0f; açık kart ort. %.0f / 113; kalan altın ort. %d'%(max(x[2] for x in r),sum(x[2] for x in r)/20,sum(x[1] for x in r)/20,sum(x[3] for x in r)/20,sum(x[4] for x in r)/20))
D=lambda a:J(f"DO('{a}')");B=lambda:tuple(J("[SAVE.d.coin,SAVE.d.gem]"));ay=lambda c,g:J(f"(()=>{{SAVE.d.coin={c};SAVE.d.gem={g};SAVE.put()}})()")
# hiçbir ekranda parayla kart ya da kart parçası düğmesi yok
J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:60},(_,i)=>[i+1,7]))");ay(999999,99999);kot=[]
for a in ['levels','kSec:53','kSec:61','cards','card:k074','card:maca','card:k100','sandik','shop:anim','shop:tarz','shop:iz','shop:atis','cuzdan','kolek','ekipman']:
    D(a);kot+=[(a,x) for x in J("[...document.querySelectorAll('#screen [data-a],#modal [data-a]')].map(b=>b.dataset.a).filter(a=>/^(kAl|buy|fAl|pAl|eks|saSh)/.test(a))")]
yaz('kart ya da parça satan düğme yok',not kot,kot[:3])
yaz('kart satan işlev kalmadı',J("typeof ILER.parcaAl+typeof ILER.tamamla+typeof ILER.firsat")=='undefined'*3)
yaz('mağazada sandık ve kart yok',J("(()=>{let k=0;for(const t of['anim','tarz','iz','atis']){DO('shop:'+t);k+=document.querySelectorAll('#screen .body [data-t],#screen .body [data-a^=sandik],#screen .body [data-a^=saAl]').length}return k})()")==0)
# sandık satın alma
for k in J("Object.keys(SANDIK)"):
    a,g=J(f"[SANDIK['{k}'].altin||0,SANDIK['{k}'].elmas||0]");ay(a,g);n=J(f"SAVE.d.sandik['{k}']||0");D('sandik:'+k);D('saAl:'+k);D('sorE');x=B()==(0,0) and J(f"SAVE.d.sandik['{k}']")==n+1;D('saAl:'+k);D('sorE');yaz('sandık '+k+' alınır, para yetmeyince alınmaz',x and B()==(0,0) and J(f"SAVE.d.sandik['{k}']")==n+1)
# açılış: ödül envantere ve kayda işlenir
for k in J("Object.keys(SANDIK)"):
    q=J("""((k)=>{const d=SAVE.d;d.sandik[k]=1;const t=o=>{const l=ILER.lv(o);let s=ILER.par(o);for(let i=0;i<l;i++)s+=GEREK[i];return s},A=[...CARDS,...ESYA],b=new Map(A.map(o=>[o,t(o)])),c=d.coin,r=ILER.ac(k);let y=1;for(const x of r.L)if(!x.altin&&t(x.o)-b.get(x.o)!=r.L.filter(q=>q.o==x.o).reduce((p,q)=>p+q.n,0))y=0;const ek=r.L.reduce((p,x)=>p+(x.altin||0),0),z=JSON.parse(localStorage.getItem('km.kayit1'));return [y,d.coin-c==r.altin+ek,d.sandik[k]==0,z.coin==d.coin&&JSON.stringify(z.parcaK)==JSON.stringify(d.parcaK),r.L.map(x=>x.o.ad+' '+x.n)]})('%s')"""%k)
    yaz('sandık '+k+' açılışı envantere ve kayda işlenir',all(q[:4]),q[4])
q=J("(()=>{const S={},T={};for(const k in SANDIK){S[k]=[0,0,0,0,0];T[k]=0;for(let i=0;i<4000;i++){SAVE.d.sandik[k]=1;SAVE.d.cards={k061:1};SAVE.d.parcaK={};SAVE.d.parcaE={};const r=ILER.ac(k);for(const x of r.L){if(!x.hd)S[k][x.o.r]++;if(x.tam)T[k]++}}}SAVE.reset();return [S,T]})()")
for k in q[0]:t=sum(q[0][k]);print('   ',k,'nadirlik %',[round(x/t*100,1) for x in q[0][k]],'tam kart',round(q[1][k]/40,1),'%')
yaz('beş nadirlikten de ödül çıkar',all(sum(q[0][k][i] for k in q[0])>0 for i in range(5)))
# görünüm ürünü
for i in ['t_alev','i_ejder','h_cevre']:
    f=J(f"(()=>{{const e=ESYA.find(x=>x.id=='{i}');return [e.elmas?0:e.altin,e.elmas||0]}})()");ay(*f);D('anAl:'+i);D('anOk:'+i);x=B()==(0,0) and J(f"SAVE.d.esya['{i}']")==1;b=J("[ILER.etki('eldiven'),ILER.etki('bilek')]");D('anKul:'+i);D('anOk:'+i);yaz('görünüm '+i+' bir kez alınır, güç vermez',x and J("[ILER.etki('eldiven'),ILER.etki('bilek')]")==b,f)
# sürüm 3 kaydından geçiş
J("(()=>{SAVE.reset();const d=SAVE.d;d.surum=3;d.coin=100;d.parcaE={t_alev:4,b_buz:3};d.esya.t_golge=2;d.cards.k050=2;d.parcaK={k050:7};d.kule.s={1:7,2:7};SAVE.put()})()");o.ac()
yaz('eski kayıt: kartlar, parçalar, ilerleme korunur; eski tarz parçaları altına döner',J("[SAVE.d.surum,SAVE.d.cards.k050,SAVE.d.parcaK.k050,SAVE.d.parcaE.b_buz,SAVE.d.parcaE.t_alev||0,SAVE.d.esya.t_golge,Object.keys(SAVE.d.kule.s).length,SAVE.d.coin]")==[4,2,7,3,0,1,2,100+4*400+15*150+J("YUKALTIN[1][1]")],J("SAVE.d.coin"))
print(say[0],'/',say[1],'sayfa hatası',o.hata[:3]);o.kapat()
