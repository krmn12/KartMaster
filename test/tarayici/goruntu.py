# Görüntü güvenliği: iPhone kimliğiyle güvenli program, bozuk sahne programında kendi kendine geri dönüş, görüntü testi.
# kullanım: python3 goruntu.py [port] [görüntü klasörü]
import sys
from ort import Oyun
P=int(sys.argv[1]) if len(sys.argv)>1 else 8260;KL=sys.argv[2] if len(sys.argv)>2 else None;ok=n=0
def b(a,x,e=''):
    global ok,n;n+=1;ok+=bool(x);print(' ok  ' if x else 'KALDI',a,str(e)[:260],flush=True)
IPH='Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148'
OLC="(()=>{CM.render();const a=new Uint8Array(4);let c=0,s=0,t=0;for(let y=1;y<12;y++)for(let x=1;x<8;x++){gl.readPixels(gl.drawingBufferWidth*x/8|0,gl.drawingBufferHeight*y/12|0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,a);t++;if(Math.min(a[0],a[1],a[2])>225)c++;if(a[0]+a[1]+a[2]<4)s++}return[c/t,s/t]})()"
def tur(ad,o,k):
    J=o.J;J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:300},(_,i)=>[i+1,7]))")
    for no in(1,46,121,162,250):
        J(f"DO('levels');DO('kOyna:{no}');ADIM(40)");r=J(OLC);b(f'{ad} bölüm {no} çizildi',r[0]<.15 and r[1]<.4,r)
        if KL:o.foto(f'{KL}/{k}_{no}.png')
        J("DO('kpa');DO('kCik');DO('back')")
    J("window.TT=1;document.getElementById('home').hidden=true;CM.duello({},{});CM.DUELLO.turBasla(DUEL.tur(1234,3),()=>TT);ADIM(70)");r=J(OLC);b(f'{ad} düello çizildi',r[0]<.15 and r[1]<.4,r)
    if KL:o.foto(f'{KL}/{k}_d.png')
    J("CM.leave();SAVE.d.hikAcik=1;DO('story');DO('sgo:0');for(let i=0;i<8;i++)CM.SAGA.skip();ADIM(40)");r=J(OLC);b(f'{ad} hikâye çizildi',r[0]<.15 and r[1]<.6,r);J("DO('sgd');DO('sgq')")
def ac(i,ua=None,boz=''):
    o=Oyun(P+i)
    if ua or boz:
        o.cx.close();o.cx=o.b.new_context(viewport={'width':390,'height':739},has_touch=True,**({'user_agent':ua} if ua else {}));o.pg=o.cx.new_page();o.pg.on('pageerror',lambda e:o.hata.append(str(e)[:200]));o.pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
        if boz:o.pg.add_init_script(boz)
    o.ac();return o
o=ac(1,IPH);b('iPhone güvenli programla açılır',o.J('R3D.guvenli'));tur('iPhone',o,'i');J=o.J;J("DO('settings');DO('tGor')");o.pg.wait_for_timeout(9000);t=J("document.getElementById('modal').textContent");b('görüntü testi sonuç yazar','G:0/0/0' in t and 'Y:0/0/0' in t,t);b('hata yok',not o.hata,o.hata[:2]);o.kapat()
# sahnesi hiç çizilemeyen cihaz: yeni program her pikseli atar; oyun kendisi güvenliye geçmeli
B="(()=>{const s=WebGL2RenderingContext.prototype.shaderSource;WebGL2RenderingContext.prototype.shaderSource=function(o,k){s.call(this,o,k.includes('uUst;uniform vec3 uAW')?k.replace(/void main\\(\\)\\{(?![\\s\\S]*void main)/,'void main(){if(uTime>-1.)discard;'):k)}})()"
o=ac(2,None,B);b('bozuk cihaz fark edildi',o.J("(()=>{DO('levels');ADIM(1);for(let i=0;i<5;i++)ADIM(1);return R3D.guvenli})()"));tur('bozuk cihaz',o,'b');o.ac();b('sonraki açılışta güvenli başlar',o.J('R3D.guvenli'));o.kapat()
o=ac(3);J=o.J;J("DO('levels');DO('kOyna:1');for(let i=0;i<6;i++)ADIM(1)");b('sağlam cihaz tam görüntüde kalır',not J('R3D.guvenli'));o.kapat()
print(f'görüntü {ok}/{n}');sys.exit(ok<n)
