# Kısa tur: her değişiklikten sonra çalışır. Açılış, menüler, bir bölüm (atış, kazanma, kaybetme), hikâye, şişe, sandık, mağaza, kayıt.
# kullanım: python3 tur.py [port]
import sys
from ort import Oyun
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8140,w=195,h=422);o.ac();J=o.J;ok=n=0
def b(ad,x):
    global ok,n;n+=1;ok+=bool(x)
    if not x:print('  BOZUK:',ad)
b('açılış',J("!document.getElementById('home').hidden"))
for e in('levels','story','cards','ekipman','kolek','sandik','shop','gorev','settings','duel','daily','sise','profile','login','events','vip','cuzdan','rank'):
    J(f"DO('{e}');ADIM(2)");b('ekran '+e,J("!document.getElementById('screen').hidden&&document.getElementById('screen').textContent.length>30"));J("DO('back')")
J("DO('levels');DO('kOyna:1');ADIM(90)");b('bölüm hazır',J("CM.TOWER.st")=='ready')
J("(()=>{const h=CM.TOWER.kalan()[0],p=CM.project(h);CM.TOWER.throwAt(p[0],p[1]);ADIM(150)})()");b('atış',J("SAVE.d.st.throws")>=1)
J("CM.TOWER.G.bitti='kazan';for(let i=0;i<300&&document.getElementById('modal').hidden;i++)CM.update(1/30)")
b('kazanma penceresi',J("document.getElementById('modal').textContent.includes('Kule yıkıldı')"));b('kazanma kaydı',J("!!(JSON.parse(localStorage['km.kayit1']).kule.s[1]&1)"));c=J("SAVE.d.coin");b('ödül',c>500)
J("DO('kSonr');DO('kCik');DO('kOyna:1');ADIM(60);CM.TOWER.G.bitti='kayip';for(let i=0;i<300&&document.getElementById('modal').hidden;i++)CM.update(1/30)");b('kaybetme penceresi',J("document.getElementById('modal').textContent.includes('Olmadı')"))
J("DO('kCik');DO('back');SAVE.d.hikAcik=1;DO('story');DO('sgo:0');for(let i=0;i<8;i++)CM.SAGA.skip();ADIM(40)");b('hikâye açık',J("CM.SAGA.on"));J("CM.SAGA.throwAt(97,190);ADIM(40);DO('sgd');DO('sgq');DO('back')")
J("DO('sise');DO('lvl:1');DO('start:level:1');ADIM(30);CM.tap(97,200);ADIM(60);DO('pause');DO('quit');DO('back')");b('şişe atışı',J("SAVE.d.st.throws")>=2)
J("SAVE.d.sandik.gumus=1;DO('sandik:gumus');DO('saAc');for(let i=0;i<900&&document.getElementById('modal').hidden;i++)CM.update(1/60)");o.pg.wait_for_timeout(300)
if J("document.getElementById('modal').hidden"):J("ADIM(5)");o.pg.wait_for_timeout(400)
J("DO('saHep')");b('sandık ödülü',J("!document.getElementById('modal').hidden&&SAVE.d.sandik.gumus==0"));J("DO('close');DO('back')")
J("SAVE.d.gem=9999;DO('shop:anim');DO('anAl:h_hava');DO('anOk:h_hava');DO('close');DO('back')");b('mağaza',J("SAVE.d.esya.h_hava==1"))
o.ac();b('yeniden açılış, kayıt',J("SAVE.d.esya.h_hava==1&&!!SAVE.d.kule.s[1]"))
b('sayfa hatası yok '+str(o.hata[:1]),not o.hata);print(f'kısa tur {ok}/{n}');o.kapat();sys.exit(ok<n)
