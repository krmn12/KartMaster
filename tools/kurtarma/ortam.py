# Kurtarma arka planları (geliştirme aracı; oyun kullanmaz). kullanım: python3 ortam.py [sıra...] [--deneme] [--orn=8]
import sys,os,time
import numpy as np
from PIL import Image
B=os.path.dirname(os.path.abspath(__file__));HED=os.path.join(B,'..','..','assets','k')
def bul(a,r):# geniş yumuşatma: küçültüp bulanıklaştır
    h,w,_=a.shape;k=max(1,int(r/6));s=[np.asarray(Image.fromarray(np.ascontiguousarray(a[...,c]).astype('float32'),'F').resize((w//k,h//k),Image.BOX)) for c in range(3)]
    e=r/k;n=max(1,int(e*3));q=np.exp(-.5*(np.arange(-n,n+1)/e)**2);q/=q.sum();f=lambda m,ax:np.apply_along_axis(lambda v:np.convolve(np.pad(v,n,mode='edge'),q,'valid'),ax,m)
    return np.stack([np.asarray(Image.fromarray(f(f(m,0),1).astype('float32'),'F').resize((w,h),Image.BICUBIC)) for m in s],2)
TON={0:(.80,1.22,(1,1,1.02)),1:(.50,1.22,(1.02,1,.98)),2:(.50,1.20,(1,1,1)),3:(.95,1.12,(1.0,1,1.0)),4:(.75,1.15,(1.02,1,.98)),5:(.55,1.18,(1,1,1.02)),6:(.52,1.18,(1.02,1,.98)),7:(.70,1.16,(1,1,1.03))}
def benek(a):# tek tek kalan örnek beneklerini siler, dokuya dokunmaz
    l=a@np.array([.3,.59,.11]);P=np.pad(a,((1,1),(1,1),(0,0)),'edge');N=np.stack([P[1+y:P.shape[0]-1+y,1+x:P.shape[1]-1+x] for y in(-1,0,1) for x in(-1,0,1) if x or y]);n=N@np.array([.3,.59,.11]);s=np.sort(n,0);k=(l<s[1])|(l>s[-2]);o=np.argsort(n,0)[4];m=np.take_along_axis(N,o[None,...,None].repeat(3,3),0)[0];return np.where(k[...,None],m,a)
def ton(a,i):
    p,d,rk=TON[i];h,w,_=a.shape;o=h/1920
    a=np.maximum(a,0).astype('float32');a=benek(benek(benek(a)));par=np.maximum(a-2.2,0);a=a+bul(np.minimum(par,5),10*o)*.22+bul(np.minimum(par,5),42*o)*.13
    a=a*p*np.array(rk);a=(a*(2.51*a+.03))/(a*(2.43*a+.59)+.14);a=np.clip(a,0,1)**(1/2.2);a=a+(a*a*(3-2*a)-a)*.45;g=(a@np.array([.3,.59,.11]))[...,None];a=np.clip(g+(a-g)*d,0,1)
    y,x=np.mgrid[0:h,0:w];v=1-.34*np.clip(((x/w-.5)*1.35)**2+((y/h-.52)*1.2)**2,0,1);a=a*v[...,None]*.95
    b=bul(a,1.6*o+.4);a=np.clip(a+(a-b)*.35,0,1);return Image.fromarray((a*255+.5).astype('uint8'))
if __name__=='__main__':
    import subprocess;from cevir import derle
    den='--deneme' in sys.argv;orn=next((int(x[6:]) for x in sys.argv if x.startswith('--orn=')),2 if den else 5);W,H=(270,480) if den else (810,1440)
    for i in [int(x) for x in sys.argv[1:] if x.isdigit()] or range(8):
        t0=time.time();f=f'/tmp/oc/o{i}.raw'
        if '--ton' not in sys.argv:subprocess.run([derle(i),str(W),str(H),str(orn),f],check=True)
        a=np.fromfile(f,'float32').reshape(H,W,3);im=ton(a,i);im.save(f'/tmp/or{i}.png');print(i,round(time.time()-t0),flush=True)
        if not den:im.save(os.path.join(HED,f'o{i}.webp'),quality=82,method=6)
