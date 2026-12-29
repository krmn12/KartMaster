# ilk 30 bölüm gerçek arayüzde, hikâye kilidi, geliştirme, sandık, geri tuşu, eski ve bozuk kayıt. g300.py de buradaki OYNA metnini okur
import sys,time,json,os;os.makedirs('/tmp/inc',exist_ok=True)
from ort import Oyun
o=Oyun(8137);J=o.J
def yaz(ad,ok,ek=''):print(('TAMAM ' if ok else 'HATA  ')+ad,ek)
o.ac()
D=lambda a:J(f"DO('{a}')")
yaz('yeni oyuncu',J("SAVE.d.surum==4&&JSON.stringify(SAVE.d.cards)=='{\"k061\":1}'&&SAVE.d.suit=='ciplak'&&!ESYA.some(e=>e.yuva=='eldiven'&&SAVE.d.esya[e.id])&&SAVE.d.sandik.gumus==0"))
yaz('hikaye kilitli',(D('story'),J("cur=typeof cur,document.querySelector('.hkk')!=null"))[1] if False else (D('story'),J("document.querySelector('.hkk')!=null"))[1])
D('back')
OYNA='''(n,deneme)=>{for(let k=0;k<deneme;k++){DO('kOyna:'+n);if(!CM.TOWER.on||CM.S.kule!=1)return 'girilemedi';const W=CM.TOWER;let g=0;while(!W.over&&g++<7200){CM.update(1/60);if(W.st=='ready'&&W.kart>0&&g%8==0){const G=W.G,L=G.hedefler.filter(b=>!b.gone&&!G.dustu(b)&&b.p[1]>.6);const b=L.sort((a,c)=>G.L.g=='y'?a.p[1]-c.p[1]+(Math.random()-.5)*.3:c.p[1]-a.p[1])[0];if(b){const m=CM.S.hand.cardM,a=[m[12],m[13],m[14]];let y=null,H=b;for(const h of [b,...L]){y=G.eng&&G.eng.length?(ENGEL.yol(G.eng,a,h.p,G.pt||0,0,.15)||ENGEL.yol(G.eng,a,h.p,G.pt||0,0,.10)):[0,0];if(y){H=h;break}}W.kavis=y?y[0]:(Math.random()*2-1);const q=CM.project(H.p);W.throwAt(q[0]+(Math.random()-.5)*6,q[1]+(Math.random()-.5)*6)}}}for(let i=0;i<140;i++)CM.update(1/60);const w=W.over&&W.over.win;const m=document.querySelector('#modal h2');if(w)return 'kazandi '+(k+1)+' '+(m?m.textContent:'');DO('close');DO('kCik')}return 'kaybetti'}'''
J("window.OYNA="+OYNA)
son=[]
for n in range(1,31):
    r=J(f"OYNA({n},6)")
    if r=='girilemedi':
        D(f'kSec:{n}');alt=J("[...document.querySelectorAll('.kap button,.kba')].map(b=>b.dataset.a+(b.disabled?' (kapali)':'')).join(' ')")
        son.append(f'{n}:kapi[{alt}]');
        if 'kAc' in alt:D(f'kAc:{n}')
        elif J("SAVE.d.coin")>=900 or J("Object.values(SAVE.d.sandik).some(x=>x)"):
            for _ in range(30):
                if J(f"ILER.hazir(ILER.oneri({n}).c)"):break
                if not J("SAVE.d.sandik.gumus"):D('sandik:gumus');D('saAl:gumus')
                p=J(f"ILER.par(ILER.oneri({n}).c)")
                if not J("!!ILER.ac('gumus')"):break
                yaz('sandik bolum kartinin parcasini verir',J(f"ILER.par(ILER.oneri({n}).c)")>p,n)
            D(f'kSec:{n}')
            if J(f"ILER.hazir(ILER.oneri({n}).c)"):D(f'kAc:{n}')
            else:D(f'kDene:{n}');J("DO('close');CM.TOWER.on&&DO('kCik')")
        else:D(f'kDene:{n}');J("DO('close');CM.TOWER.on&&DO('kCik')")
        r=J(f"OYNA({n},8)")
    if not r.startswith('kazandi'):son.append(f'{n}:{r}')
    if n==3:o.J("CM.render()");o.foto('/tmp/inc/f_sonuc.png')
    J("DO('close');DO('kCik')")
yaz('ilk 30 bolum gercek arayuzde',J("ILER.kacBitti()")==30,son)
yaz('hikaye acildi',J("ILER.hikaye()"))
print('  altin',J('SAVE.d.coin'),'elmas',J('SAVE.d.gem'),'sandik',J('JSON.stringify(SAVE.d.sandik)'),'kart',J("JSON.stringify(SAVE.d.cards)"),'joker',J('SAVE.d.toz'))
D('story');J("ADIM(20)");time.sleep(.5);yaz('hikaye ekrani',J("document.querySelector('.hkd')!=null&&document.elementFromPoint(195,600).closest('#screen')!=null"));o.foto('/tmp/inc/f_hik.png')
D('sgo:0');J("for(let i=0;i<8;i++)CM.SAGA.skip()");J("ADIM(60)");yaz('hikaye bolumu basladi',J("CM.SAGA.on"));o.foto('/tmp/inc/f_hik2.png');J("CM.SAGA.pause(false)");D('sgd');D('sgq')
# yukseltme, takma
J("SAVE.d.coin=90000;SAVE.d.gem=900;SAVE.d.parcaE.ejder=12;SAVE.d.parcaE.b_ejder=11;SAVE.d.parcaE.y_ejder=10;SAVE.d.parcaE.a_yildiz=10")
D('es:@ejder');D('yuk:@ejder');a=J('SAVE.d.esya.ejder');D('close');D('tak:@ejder');yaz('eldiven ac ve tak',a==1 and J("SAVE.d.suit")=='ejder',J('SAVE.d.parcaE.ejder'))
for y in('b_ejder','y_ejder','a_yildiz'):D('es:@'+y);D('yuk:@'+y);D('close');D('tak:@'+y)
yaz('bileklik yuzuk aksesuar',J("SAVE.d.takili.bilek+SAVE.d.takili.yuzuk+SAVE.d.takili.aks")=='b_ejdery_ejdera_yildiz')
J("SAVE.d.toz=2000;for(let i=0;i<40&&!ILER.dolu(ILER.bul('@ejder'));i++)DO('jok:@ejder')");D('yuk:@ejder');D('close');yaz('jokerle tamamla sv2',J('SAVE.d.esya.ejder')==2);yaz('etki',J("ILER.etki('eldiven')")>0,J("[ILER.etki('eldiven'),ILER.etki('bilek'),ILER.etki('yuzuk')]"))
for t,k in(('i_ejder','iz'),('t_ejder','tarz'),('h_kalkan','har')):J("SAVE.d.gem+=300;SAVE.d.coin+=200000");D('es:@'+t);D('anOk:'+t);D('close');J(f"SAVE.d.takili.{k}=='{t}'||DO('tak:@{t}')")
yaz('iz tarz hareket',J("SAVE.d.takili.iz+SAVE.d.takili.tarz+SAVE.d.takili.har")=='i_ejdert_ejderh_kalkan')
D('back');D('levels');D('kOyna:5');J("ADIM(50)");J("CM.hareket('h_kalkan')");J("ADIM(100)");o.foto('/tmp/inc/f_o1.png');J("ADIM(400)");J("(()=>{const G=CM.TOWER.G,q=CM.project(G.hedefler[6].p);CM.TOWER.throwAt(q[0],q[1])})()");J("ADIM(22)");o.foto('/tmp/inc/f_o2.png');J("ADIM(30)");o.foto('/tmp/inc/f_o3.png');J("DO('kpa');DO('kCik');DO('back')")
J("ADIM(100)");o.foto('/tmp/inc/f_menu.png')
J("SAVE.d.sandik.gumus+=1");s0=J("SAVE.d.sandik.gumus");D('sandik:gumus');D('saAc');J('ADIM(200)');time.sleep(.5);D('saHep');yaz('sandik',J("SAVE.d.sandik.gumus")==s0-1 and J("document.querySelectorAll('.sai').length")>=2);D('close')
D('gorev');yaz('gorevler',J("document.querySelectorAll('.gv').length")==5)
D('card:k062');yaz('kart gelistirme',J("document.querySelector('.kd')!=null"))
# geri tusu
D('back');D('back');D('cards');time.sleep(.3);o.pg.go_back();time.sleep(.5);yaz('geri tusu menuye doner',J("!document.getElementById('home').hidden") and 'index' in o.pg.url)
J("CM.S&&0");o.pg.evaluate("location.href='#'") if False else None
# eski kayit gecisi
J("localStorage.setItem('km.kayit1',JSON.stringify({v:1,coin:777,gem:5,xp:900,cards:{maca:3,ejder:2,k012:1},suits:['ciplak','ejder','buz'],card:'ejder',suit:'buz',paket:4,toz:120,kule:{s:{1:7,2:3},son:2},saga:{done:2,best:{}},st:{throws:9}}))");o.ac()
yaz('eski kayit korunur',J("SAVE.d.coin==777&&SAVE.d.cards.maca==3&&SAVE.d.esya.buz==1&&SAVE.d.suit=='buz'&&SAVE.d.sandik.gumus==4&&SAVE.d.kule.s[1]==7&&ILER.hikaye()"))
J("SAVE.put();localStorage.setItem('km.kayit1','{bozuk')");o.ac();yaz('bozuk kayitta yedek',J("SAVE.d.coin==777&&SAVE.kurtar"))
J("localStorage.setItem('kmk','{\"coin\":900,\"open\":9}');DO('wipe2')");yaz('silme kurtarmayi da siler',J("localStorage.getItem('kmk')==null"))
o.ac();
with o.pg.expect_navigation(timeout=60000):J("gl.getExtension('WEBGL_lose_context').loseContext(),0")
o.pg.wait_for_function('document.body.dataset.ok==1',timeout=60000);yaz('grafik kaybinda kendini yeniler',J("!gl.isContextLost()"))
print('js hatalari',o.hata[:5]);o.kapat()
