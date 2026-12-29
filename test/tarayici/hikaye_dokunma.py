# hikâyede gerçek dokunma olayları, canlı döngüde: Geç düğmesi, çubuk, bakış, atış, Kaç, Eğil, duraklat
import sys,os,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
o=Oyun(8499,390,844);o.ac(dur=False);J=o.J;pg=o.pg;cd=o.cx.new_cdp_session(pg);say=[0,0];J("CM.opt({q:0})")
def yaz(a,k,e=''):say[0]+=bool(k);say[1]+=1;print('TAMAM' if k else 'HATA ',a,e)
def dok(t,P):cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for x,y,i in P]})
def vur(sec):
    r=J(f"(()=>{{const b=[...document.querySelectorAll('{sec}')].find(b=>b.getBoundingClientRect().width>0);if(!b)return null;const r=b.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}})()");pg.touchscreen.tap(*r) if r else print('düğme yok',sec)
J("SAVE.d.saga.done=5");J("DO('story')");pg.wait_for_timeout(600);J("DO('sg:4')");pg.wait_for_timeout(400);vur('[data-a^="sgo:"]');pg.wait_for_timeout(2500)
yaz('bölüm dokunmayla açılır',J("CM.SAGA.on&&!!CM.SAGA.cine"))
for _ in range(12):
    if not J("!!CM.SAGA.cine"):break
    vur('.gec');pg.wait_for_timeout(500)
yaz('Geç düğmesi sahneyi atlar',not J("!!CM.SAGA.cine"));pg.wait_for_timeout(1500)
q=pg.locator('.stick,.cub,#stick').first;bx=q.bounding_box() if q.count() else {'x':40,'y':640,'width':100,'height':100};x,y=bx['x']+bx['width']/2,bx['y']+bx['height']/2
p0=J("CM.SAGA.pl.p.slice()");dok('touchStart',[(x,y,1)]);dok('touchMove',[(x,y-45,1)]);pg.wait_for_timeout(1500);dok('touchEnd',[]);p1=J("CM.SAGA.pl.p.slice()");yaz('çubukla yürür',abs(p1[2]-p0[2])>.3,(round(p0[2],2),round(p1[2],2)))
y0=J("CM.SAGA.pl.yaw");dok('touchStart',[(250,330,2)])
for i in range(8):dok('touchMove',[(250-i*12,330,2)]);pg.wait_for_timeout(60)
dok('touchEnd',[]);pg.wait_for_timeout(300);yaz('sürükleyince bakar',abs(J("CM.SAGA.pl.yaw")-y0)>.1);pg.wait_for_timeout(1500)
n=J("CM.SAGA.cards.length");pg.touchscreen.tap(200,330);pg.wait_for_timeout(2500);yaz('dokununca kart atar',J("CM.SAGA.cards.length")>n)
vur('[data-a="sgcr"]');pg.wait_for_timeout(500);yaz('Eğil',J("CM.SAGA.pl.cr"));vur('[data-a="sgcr"]');pg.wait_for_timeout(400)
vur('[data-a="sgdash"]');pg.wait_for_timeout(200);yaz('Kaç',J("CM.SAGA.pl.cd>0||CM.SAGA.pl.dash>0||!!CM.SAGA.st.dashed"))
vur('[data-a="sgd"]');pg.wait_for_timeout(500);yaz('duraklatır',J("CM.SAGA.paused"));vur('[data-a="sgres"]');pg.wait_for_timeout(500);yaz('devam eder',not J("CM.SAGA.paused"))
yaz('sayfa hatası yok',not o.hata,o.hata[:2]);print(say[0],'/',say[1]);o.kapat()
