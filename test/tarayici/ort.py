import subprocess,time
from playwright.sync_api import sync_playwright
class Oyun:
    def __init__(s,port=8130,w=390,h=844,kok=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..'),dsf=1):
        s.sv=subprocess.Popen(['python3','-m','http.server',str(port),'-d',kok],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
        s.p=sync_playwright().start();s.b=s.p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        s.cx=s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=dsf,has_touch=True);s.pg=s.cx.new_page();s.hata=[]
        s.pg.on('pageerror',lambda e:s.hata.append((getattr(e,'stack','') or str(e))[:600]));s.pg.on('console',lambda m:s.hata.append(m.text[:400]) if m.type=='error' and 'ERR_FAILED' not in m.text and 'duello/durum' not in str(m.location) else None)
        s.pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());s.url=f'http://localhost:{port}/index.html'
    def ac(s,dur=True):
        s.pg.goto(s.url)
        try:s.pg.wait_for_function('document.body.dataset.ok==1',timeout=30000)
        except Exception:print('ACILMADI',s.hata);raise
        s.J("window.DO=a=>{const b=document.createElement('button');b.dataset.a=a;document.getElementById('stage').append(b);b.click();b.remove()};window.ADIM=n=>{for(let i=0;i<n;i++)CM.update(1/60);CM.render();gl.finish()}")
        s.oto=s.J('CM.kalite');s.J('CM.opt({q:2})')
        s.J("CM.TOWER.denet&&CM.TOWER.denet(true)")  # uçuş yolu hesabı yalnız denetim için açılır; ekrana çizilmez
        if dur:s.J("CM.stop()");time.sleep(.3)
    def J(s,e):
        return s.pg.evaluate(e+';0' if e.startswith('window.') else e)
    def foto(s,f):s.pg.screenshot(path=f)
    def kapat(s):s.b.close();s.p.stop();s.sv.kill()
