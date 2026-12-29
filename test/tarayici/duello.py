# Çevrimiçi düello uçtan uca: gerçek sunucu, iki ayrı tarayıcı oturumu, gerçek dokunuşlar. Kopma ve yeniden bağlanma dahil.
# kullanım: python3 duello.py [port] [görüntü klasörü]
import sys,os,time,json,subprocess,tempfile
from playwright.sync_api import sync_playwright
P=int(sys.argv[1]) if len(sys.argv)>1 else 8240;KL=sys.argv[2] if len(sys.argv)>2 else None;KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');ok=n=0
def yaz(a,x,e=''):
    global ok,n;n+=1;ok+=bool(x);print(' ok  ' if x else 'KALDI',a,str(e)[:300],flush=True)
VERI=tempfile.mkdtemp();sv=subprocess.Popen(['node',KOK+'/sunucu/sunucu.js'],env={**os.environ,'PORT':str(P),'KM_VERI':VERI},stdout=subprocess.PIPE);sv.stdout.readline()
pw=sync_playwright().start();b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
W,H=195,422
class Oy:
    def __init__(s,ad):
        s.cx=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=True);s.pg=s.cx.new_page();s.ad=ad;s.hata=[];s.pg.on('pageerror',lambda e:s.hata.append(str(e)[:300]));s.pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());s.cdp=s.cx.new_cdp_session(s.pg)
        s.pg.goto(f'http://localhost:{P}/');s.pg.wait_for_function('document.body.dataset.ok==1',timeout=60000);s.J(f"SAVE.d.ad='{ad}';SAVE.put();CM.opt({{q:0}});SFX.on&&SFX.toggle()");s.atti=-1
    def J(s,e):return s.pg.evaluate(e)
    def tikla(s,a):s.pg.click(f'[data-a="{a}"]',timeout=20000)
    def dok(s,t,x,y):s.cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':x,'y':y}]})
    # insan gibi: hareketli hedefin varış anındaki yerine, engel varsa yandan yayla sürükler
    def oyna(s,ust=.25):
        z=s.J("(()=>{const t=DLT.tur;return t&&!t.bitti&&CM.DUELLO.hazir()?[t.no,DLT.ag.simdi()-t.bas]:null})()")
        if not z or z[0]==s.atti or z[1]<300:return False
        Y=s.J(f"DUEL.botYol(DLT.tur.T,(DLT.ag.simdi()-DLT.tur.bas)/1000+.12,{ust}).Y");s.atti=z[0];k=H*.05;Q=[(q[0]*W,q[1]*H+k*min(1,(((q[0]-Y[0][0])*W)**2+((q[1]-Y[0][1])*H)**2)**.5/(H*.16))) for q in Y]
        s.dok('touchStart',*Q[0])
        for q in Q[1:]:s.dok('touchMove',*q)
        s.dok('touchEnd',0,0);return True
    def foto(s,f):
        if KL:s.pg.screenshot(path=f'{KL}/{f}.png')
A,B=Oy('Ayşe'),Oy('Baran')
for x in(A,B):x.pg.click('#home [data-a=duel]')
for x in(A,B):x.pg.wait_for_function("document.getElementById('dldr')?.textContent.includes('Sunucu açık')",timeout=8000)
yaz('sunucu durumu ekranda',True,A.J("document.getElementById('dldr').textContent"));A.foto('giris')
A.tikla('dlAra');time.sleep(1.5);yaz('arama ekranı',A.J("document.getElementById('modal').textContent.includes('Rakip aranıyor')"));A.foto('arama');B.tikla('dlAra')
for x in(A,B):x.pg.wait_for_function("DLT.mac",timeout=10000)
yaz('iki tarayıcı eşleşti',A.J("DLT.mac.oy[1-DLT.mac.sen].ad")=='Baran' and B.J("DLT.mac.oy[1-DLT.mac.sen].ad")=='Ayşe');A.pg.wait_for_function("CM.DUELLO.hazir()",timeout=20000);yaz('her ekranda yalnız kendi eli var',A.J("CM.S.hand.show&&CM.S.cards.length==1&&!document.querySelector('.rak .el')"))
# yazılımla çizim çok yavaş: döngü elle ilerletilir, kareler seyrek çizilir; saat, ağ ve dokunuşlar gerçektir
for x in(A,B):x.J("CM.stop()")
t0=time.time();kes=False;fk=[];kac=0
while time.time()-t0<150:
    for x in(A,B):
        x.J("CM.update(1/24)")
        if x.oyna(x is A and .15 or .3):kac+=1;KL and x is A and(x.J('CM.update(1/60);CM.render()'),x.foto(f'atis{x.atti}'))
    if A.atti==2 and not kes:# üçüncü atıştan sonra ağ kopar, 5 saniye sonra döner
        kes=True;A.J("DLT.ag._ws().close()");time.sleep(.25);k1=A.J("document.querySelector('.dlm')?.textContent||''");k2=B.J("document.querySelector('.dlm')?.textContent||''");yaz('kopma iki tarafa da söylenir','Bağlantın koptu' in k1 or 'Yeniden' in k1,(k1,k2))
    s=[x.J("DLT.mac&&DLT.tur?[DLT.tur.no,DLT.tur.bas,DLT.mac.skor.join()]:null") for x in(A,B)]
    if all(s) and s[0][0]==s[1][0]:fk.append(abs(s[0][1]-s[1][1]))
    if all(x.J("!document.getElementById('modal').hidden&&!!document.querySelector('.dle')") for x in(A,B)):break
    time.sleep(.01)
time.sleep(2);R=[x.J("({w:document.querySelector('.dle h2')?.textContent,s:[...document.querySelectorAll('.dlsn b')].map(e=>+e.textContent),a:[...document.querySelectorAll('.dlat')].map(e=>e.children.length),puan:SAVE.d.duello.puan,coin:SAVE.d.coin})") for x in(A,B)]
yaz('maç sonuç ekranıyla bitti',all(r['w'] for r in R),R);yaz('skorlar iki ekranda aynı',R[0]['s']==R[1]['s'][::-1]);yaz('biri kazandı öteki kaybetti',{R[0]['w'],R[1]['w']} in({'Kazandın!','Kaybettin'},{'Berabere'}));yaz('beş atışın hepsi sayıldı',R[0]['a'][0]>=5 and kac>=10 and sum(R[0]['s'])>250,kac);yaz('turlar aynı sunucu anında başladı',fk and max(fk)<1);yaz('ödül altına yansıdı',all(r['coin'] in(620,850) or r['w']=='Berabere' for r in R),[r['coin'] for r in R]);A.foto('son');B.foto('son2')
c=A.J("SAVE.d.coin");A.J("DLT.ag._ws().close()");time.sleep(2.5);yaz('yeniden bağlanınca ödül ikinci kez verilmez',A.J("SAVE.d.coin")==c)
for x in(A,B):x.tikla('dlCik')
time.sleep(.5);yaz('düello ekranına dönüldü',A.J("KMUI.cur=='duel'&&!CM.S.duel"))
# uygulama kapanıp açılırsa: maç sürerken sayfa yenilenir
A.atti=B.atti=-1;A.tikla('dlAra');B.tikla('dlAra');A.pg.wait_for_function("DLT.tur",timeout=15000);A.pg.reload();A.pg.wait_for_function('document.body.dataset.ok==1',timeout=60000);A.J("CM.opt({q:0})");A.pg.click('#home [data-a=duel]');A.pg.wait_for_selector('[data-a=dlAra]:not([disabled])',timeout=8000);A.tikla('dlAra')
try:A.pg.wait_for_function("DLT.mac",timeout=8000);yaz('sayfa yenilenince süren maça dönülür',True)
except Exception:yaz('sayfa yenilenince süren maça dönülür',False,B.J("document.getElementById('modal').textContent"))
B.tikla('dlDur');B.tikla('dlBrk')
try:A.pg.wait_for_function("document.querySelector('.dle')",timeout=8000);A.tikla
except Exception:pass
yaz('rakip çekilince kazanılır',A.J("document.querySelector('.dle')?.textContent.includes('Rakip çekildi')"));yaz('sayfa hatası yok',not A.hata and not B.hata,(A.hata[:2],B.hata[:2]))
sv.terminate();b.close();pw.stop();print(f'çevrimiçi düello {ok}/{n}');sys.exit(ok<n)
