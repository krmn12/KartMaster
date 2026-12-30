# Kurtarma arka planlarını oyunun 3B motoruyla çizer (geliştirme aracı). kullanım: python3 arka.py [sıra...] [--deneme]
import sys,os,io,base64
B=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(B,'..','..','test','tarayici'))
from ort import Oyun
from PIL import Image,ImageFilter
def duzen(im):
    # oyun nesneleri öne çıksın diye arka plan biraz koyulaşır, kenarlar kararır
    import numpy as np
    a=np.asarray(im).astype(float)/255;h,w,_=a.shape;y,x=np.mgrid[0:h,0:w];v=1-.42*np.clip(((x/w-.5)*1.5)**2+((y/h-.5)*1.15)**2,0,1);g=a.mean(2,keepdims=True)
    return Image.fromarray((np.clip((g+(a-g)*1.08)**1.18*v[...,None]*.90,0,1)*255).astype('uint8'))
den='--deneme' in sys.argv;W,H=(270,480) if den else (720,1280);o=Oyun(8700+os.getpid()%250,w=W,h=H);o.ac();J=o.J;o.pg.evaluate(open(os.path.join(B,'arka.js')).read()+';0');HED=os.path.join(B,'..','..','assets','k')
J("CM.S.fxq=2;document.querySelectorAll('#stage>*:not(#gl)').forEach(e=>e.style.visibility='hidden')")
for i in [int(x) for x in sys.argv[1:] if x.isdigit()] or range(8):
    ad=J(f"ARKA.kur({i})");J("for(let i=0;i<4;i++)CM.render();gl.finish()");f=f'/tmp/arka_{ad}.png';o.foto(f);im=Image.open(f).convert('RGB')
    if not den:duzen(im.filter(ImageFilter.GaussianBlur(1.1))).save(os.path.join(HED,f'o{i}.webp'),quality=80,method=6)
    print(i,ad,im.size,flush=True)
print(o.hata[:3]);o.kapat()
