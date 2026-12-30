# Uzun oturum: aynı sayfada art arda 60 bölüm, menüler, şişe, sandık ve kurtarma. Bellek, ekran kartı nesneleri ve kare hesabı büyüyor mu?
# kullanım: python3 uzun_oturum.py <port>
import sys
from ort import Oyun
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8580)
o.pg.add_init_script("""(()=>{const P=WebGL2RenderingContext.prototype,N=window.NES={b:0,t:0,v:0,f:0};for(const[k,a,s]of[['b','createBuffer','deleteBuffer'],['t','createTexture','deleteTexture'],['v','createVertexArray','deleteVertexArray'],['f','createFramebuffer','deleteFramebuffer']]){const c=P[a],d=P[s];P[a]=function(){N[k]++;return c.call(this)};P[s]=function(x){if(x)N[k]--;return d.call(this,x)}}})()""")
o.ac();J=o.J;C=o.cx.new_cdp_session(o.pg);C.send('HeapProfiler.enable')
def olc():
    C.send('HeapProfiler.collectGarbage');h=J("performance.memory.usedJSHeapSize/1e6");n=J("({...NES})");d=J("document.querySelectorAll('*').length")
    s=J("(()=>{const t=performance.now();for(let i=0;i<60;i++)CM.update(1/60);return(performance.now()-t)/60})()");return h,n,d,s
J("SAVE.reset();for(let i=1;i<300;i++)SAVE.d.kule.s[i]=1;SAVE.put();0")
def tur(n):
    J(f"DO('levels')");J(f"DO('kOyna:{n}')");J("ADIM(70)")
    for k in range(3):J("(()=>{const W=CM.TOWER,L=W.G.hedefler.filter(b=>!b.gone),b=L[Math.random()*L.length|0];if(b){const s=CM.project(b.p);W.throwAt(s[0],s[1])}})()");J("for(let i=0;i<110;i++)CM.update(1/60)")
    J("DO('kCik')")
    if n%6==0:
        for a in('cards','kolek','ekipman','sandik','shop','settings'):J(f"DO('{a}')");J("ADIM(2)")
    if n%10==0:J("DO('start:level:1')");J("ADIM(20)");J("DO('quit')")
A=[]
for i in range(60):
    tur(1+(i%20)*13)
    if i in(19,39,59):A.append(olc());print(i+1,'bölüm: bellek %.1f MB, nesne %s, öğe %d, hesap %.2f ms'%(A[-1][0],A[-1][1],A[-1][2],A[-1][3]),flush=True)
a,b=A[0],A[2];ok=0;n=0
def t(ad,x):
    global ok,n;n+=1;ok+=bool(x);print(' ok  ' if x else 'KALDI',ad)
t('bellek 20. ve 60. bölüm arasında 12 MB\'den az büyür',b[0]-a[0]<12);t('ekran kartı nesneleri artmaz',all(b[1][k]-a[1][k]<=8 for k in b[1]));t('sayfa öğesi artmaz',b[2]-a[2]<60);t('kare hesabı ağırlaşmaz',b[3]<a[3]*1.6+.5);t('hata yok',not o.hata);print(f'uzun oturum {ok}/{n}',o.hata[:2]);o.kapat();sys.exit(ok!=n)
