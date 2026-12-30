# Uzak manzara denetimi: python3 manzara.py [kapı]
import sys;from ort import Oyun
P=int(sys.argv[1]) if len(sys.argv)>1 else 8820;ok=n=0
def de(ad,k,ek=''):
    global ok,n;n+=1;ok+=bool(k);print(('GEÇTİ ' if k else 'KALDI ')+ad,ek,flush=True)
for gv in (0,1):
    o=Oyun(P+gv,w=390,h=844);
    if gv:o.pg.add_init_script("try{localStorage.setItem('km.guvenli','1')}catch(e){}")
    if gv:o.pg.reload()
    o.ac();J=o.J;pg=o.pg;yol='güvenli' if gv else 'tam'
    J("SAVE.reset();for(let i=1;i<=300;i++)SAVE.d.kule.s[i]=1;for(let i=1;i<40;i++)SAVE.d.stars[i]=2;SAVE.put();window.GT=0;window.GF=0;const a=R3D.hamTex,b=R3D.freeTex;0")
    de(f'{yol}: görüntü yolu',J("R3D.guvenli")==bool(gv))
    # her manzara: resim yüklenir, sahnede renk değiştirir, ekran kartı hatası vermez
    for ad,bol in((0,48),(1,175),(2,130),(3,28),(5,5)):
        J("DO('levels')");J(f"DO('kOyna:{bol}')");J("ADIM(60)")
        for _ in range(40):
            if J("MANZARA.son")==ad:break
            pg.wait_for_timeout(250);J("ADIM(1)")
        pg.wait_for_timeout(450)
        r=J("""(()=>{const g=gl,oku=()=>{ADIM(1);const a=new Uint8Array(4*300*60),w=g.drawingBufferWidth,h=g.drawingBufferHeight;CM.render();g.readPixels(w*.1|0,h*.60|0,300,60,g.RGBA,g.UNSIGNED_BYTE,a);return a};const a=oku(),al=MANZARA.al,s=MANZARA.son;MANZARA.al=()=>null;const b=oku();MANZARA.al=al;let f=0;for(let i=0;i<a.length;i++)f+=Math.abs(a[i]-b[i]);return[s,f/a.length,g.getError()]})()""")
        de(f'{yol}: bölüm {bol}, manzara {ad}',r[0]==ad and r[1]>3 and r[2]==0,r)
    J("DO('kCik')");J("DO('sise')")
    for ad,bol in((4,25),(3,33)):
        J(f"DO('start:level:{bol}')");J("ADIM(60)")
        for _ in range(40):
            if J("MANZARA.son")==ad:break
            pg.wait_for_timeout(250);J("ADIM(1)")
        de(f'{yol}: Şişe Atışı {bol}, manzara {ad}',J("MANZARA.son")==ad and J("gl.getError()")==0)
    de(f'{yol}: sayfa hatası yok',not o.hata,o.hata[:2]);o.kapat()
# resim gelmezse bölüm yine oynanır
o=Oyun(P+2,w=390,h=844);o.pg.route('**/assets/m/*',lambda r:r.abort());o.ac();J=o.J
J("SAVE.reset();for(let i=1;i<=300;i++)SAVE.d.kule.s[i]=1;SAVE.put();DO('levels')");J("DO('kOyna:175')");J("ADIM(120)");o.pg.wait_for_timeout(600);J("ADIM(5)")
de('resimler gelmeden bölüm açılır',J("gl.getError()")==0 and not [h for h in o.hata if 'assets/m' not in str(h) and 'ERR_FAILED' not in str(h)],o.hata[:2]);o.kapat()
print(f'{ok}/{n}');sys.exit(ok!=n)
