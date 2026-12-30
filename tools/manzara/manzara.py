# Uzak manzara çizici (geliştirme aracı; oyun kullanmaz). kullanım: python3 manzara.py [sahne...] [--deneme] [--orn=6]
# Çıktı: assets/m/N-a.webp (renk + saydamlık), N-b.webp (yön x, örtülme+ışıma, yön y, saydamlık=boyanma), N-c.webp (sol ışık gölgesi, sağ ışık gölgesi, -, saydamlık=uzaklık)
import re,os,sys,subprocess,time
import numpy as np
from PIL import Image
B=os.path.dirname(os.path.abspath(__file__));KR=os.path.join(B,'..','kurtarma');HED=os.path.join(B,'..','..','assets','m');TMP='/tmp/mz';os.makedirs(TMP,exist_ok=True);os.makedirs(HED,exist_ok=True)
ANA='''}using namespace G;
#undef vec3
#undef vec2
int main(int c,char**v){int w=atoi(v[1]),h=atoi(v[2]),n=atoi(v[3]);std::vector<float>A(w*h*13);std::atomic<int>Y{0};
auto is=[&]{const vec3 LS=normalize(mk3(-.52f,.60f,.36f)),LG=normalize(mk3(.52f,.60f,.36f));for(int y;(y=Y++)<h;)for(int x=0;x<w;x++){float t[13]={0};for(int k=0;k<n;k++){vec2 q=mk2(x+.5f,y+.5f);float s=k*17.f+17;float a=(k+h2(q+s))/n,b=fract((k*.618034f)+h2(q+s+41)*.3f);
 float u=(x+a)/w*2-1,vv=(y+b)/h;float az=u*(.5f+.6f*u*u),yy=-.6f+YH*(.45f*vv+.55f*vv*vv);vec3 ro=mk3(0,1.6f,3.5f),rd=normalize(mk3(sin(az)*RD,yy-1.6f,-cos(az)*RD));
 float T=RD*(MZ==1?.45f:MZ==5?.30f:MZ==2?.6f:.70f),id=-1;for(int i=0;i<420;i++){H g=map(ro+rd*T);if(g.d<.0009f*T){id=g.id;break;}T+=g.d*.88f;if(T>MX)break;}if(id<0)continue;
 vec3 p=ro+rd*T,m=nor(p,.0012f*T);M z=mal(p,m,id);SU=0;if(z.is<0){SU=z.is<-1.5f?2.f:.5f;z.is=0;}if(z.kab>0){float e=.02f;float a0=fb(p*5.f);vec3 g=mk3(fb((p+mk3(e,0,0))*5.f)-a0,fb((p+mk3(0,e,0))*5.f)-a0,fb((p+mk3(0,0,e))*5.f)-a0)/e;m=normalize(m-(g-m*dot(g,m))*.09f*z.kab);}
 vec3 tx=mk3(cos(az),0,sin(az));float nx=dot(m,tx),ny=m.y;float ao=aoo(p,m),s1=golge(p+m*.05f,LS,40,7),s2=golge(p+m*.05f,LG,40,7);
 float o[13]={z.c.x,z.c.y,z.c.z,1,nx,ny,ao,z.is,z.s,s1,s2,T,yansi(p,m)*(MZ==1?ao:1.f)};for(int j=0;j<13;j++)t[j]+=o[j];}
 float*p=&A[((h-1-y)*w+x)*13];float k=t[3];for(int j=0;j<13;j++)p[j]=j==3?k/n:k>0?t[j]/k:0;}};
std::thread T(is);is();T.join();FILE*f=fopen(v[4],"wb");fwrite(A.data(),4,A.size(),f);fclose(f);}'''
def derle(i):
    k=open(os.path.join(KR,'ortam.glsl')).read();k=k[k.index('#define PI'):k.index('float yer0(')]
    k='\n'.join(l for l in k.split('\n') if not l.startswith('float mesale') and not l.startswith('float zin') and not l.startswith('float disl'))
    s=k+open(os.path.join(B,'manzara.glsl')).read()
    s=re.sub(r'\binout H h','H&h',s);s=s.replace('bool KABA=false;','thread_local bool KABA=false;').replace('mat2 R2(float','static mat2 R2(float')
    s=re.sub(r'(?m)^(float|vec2|vec3|H|M|void) (\w+)\(',r'static \1 \2(',s)
    cpp=f'{TMP}/m{i}.cpp';open(cpp,'w').write(f'#include "{KR}/glsl.h"\n#define MZ {i}\nnamespace G{{\n'+s+ANA)
    r=subprocess.run(['clang++','-std=c++20','-O3','-march=native','-ffast-math','-Xclang','-cl-single-precision-constant','-w',cpp,'-o',f'{TMP}/m{i}','-lpthread'],capture_output=True,text=True)
    if r.returncode:raise SystemExit(r.stderr[:3500])
    return f'{TMP}/m{i}'
def doldur(a,m):# görünmeyen yerleri komşu renkle doldurur: kenarda saçak kalmaz
    a=a*m[...,None];o=[(a,m)];
    while min(o[-1][1].shape)>1:
        x,y=o[-1];h,w=y.shape;h2,w2=max(1,h//2),max(1,w//2);o.append((x[:h2*2,:w2*2].reshape(h2,2,w2,2,-1).sum((1,3)),y[:h2*2,:w2*2].reshape(h2,2,w2,2).sum((1,3))))
    r=o[-1][0]/np.maximum(o[-1][1],1e-6)[...,None]
    for x,y in reversed(o[:-1]):
        h,w=y.shape;u=r.repeat(2,0).repeat(2,1);u=np.pad(u,((0,max(0,h-u.shape[0])),(0,max(0,w-u.shape[1])),(0,0)),'edge')[:h,:w];k=np.clip(y,0,1)[...,None];r=x/np.maximum(y,1e-6)[...,None]*k+u*(1-k)
    return r
YAN=1
def isik(A,yon=-1,gun=(5.8,4.6,3.4),am=(.42,.5,.78),yp=(.95,.42,.62),ky=(.62,.60,.66),sis=(.30,.32,.45,.007),gok=((.05,.17,.5),(.6,.5,.5))):# önizleme: oyundaki ışığa benzer
    h,w,_=A.shape;c=A[...,:3];k=A[...,3:4];s=A[...,8:9];T=lambda x:np.array(x)[None,None];c=c*np.where(s>.75,T(yp),np.where(s>.25,T(ky)*1.6,1.));nx,ny=A[...,4],A[...,5];nz=np.sqrt(np.clip(1-nx**2-ny**2,0,1));L=np.array([yon*.52,.60,.36]);L/=np.linalg.norm(L);nl=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1)[...,None];sh=A[...,9:10] if yon<0 else A[...,10:11]
    r=c*(T(am)*(.55+.35*ny[...,None])*A[...,6:7]+T(gun)*nl*sh*.62)+c*c*A[...,7:8]*2.6+c*T((.7,.5,1.2))*A[...,12:13]*1.5*(A.shape[0]>0 and YAN);f=1-np.exp(-A[...,11:12]*sis[3]);r=r*(1-f)+T(sis[:3])*f;v=np.linspace(1,0,h)[:,None,None];g=T(gok[1])*(1-v)+T(gok[0])*v;r=r*k+g*(1-k);r=r*.9;r=(r*(2.51*r+.03))/(r*(2.43*r+.59)+.14);return Image.fromarray((np.clip(r,0,1)**(1/2.2)*255).astype('uint8'))
if __name__=='__main__':
    den='--deneme' in sys.argv;orn=next((int(x[6:]) for x in sys.argv if x.startswith('--orn=')),1 if den else 6);W,H=(768,384) if den else (2048,1024)
    for i in [int(x) for x in sys.argv[1:] if x.isdigit()] or range(6):
        t0=time.time();f=f'{TMP}/{i}.raw'
        if '--paket' not in sys.argv:subprocess.run([derle(i),str(W),str(H),str(orn),f],check=True)
        A=np.fromfile(f,'float32').reshape(H,W,13);globals().__setitem__('YAN',int(i==1));isik(A).save(f'{TMP}/{i}.png');print(i,round(time.time()-t0),flush=True)
        if den and '--yaz' not in sys.argv:continue
        m=A[...,3];D=doldur(np.delete(A,3,2),m);u=lambda x:(np.clip(x,0,1)*255+.5).astype('uint8');yk=lambda x:np.asarray(Image.fromarray(x).resize((W//2,H//2),Image.BOX))
        a=np.dstack([u(np.sqrt(D[...,:3])),u(.06+.94*m)]);Image.fromarray(a,'RGBA').save(f'{HED}/{i}-a.webp',quality=84,method=6,alpha_quality=70)
        em=D[...,6];ao=np.where(em>.2,.75+.25*np.clip(em,0,1),D[...,5]*.70);b=np.dstack([u(D[...,3]*.5+.5),u(ao),u(D[...,4]*.5+.5),u(.5+.5*D[...,7])]);Image.fromarray(yk(b),'RGBA').save(f'{HED}/{i}-b.webp',quality=86,method=6,alpha_quality=80)
        c=np.dstack([u(D[...,8]),u(np.sqrt(D[...,11]*.5)),u(D[...,9]),u(.5+.5*np.clip(D[...,10]/160,0,1))]);Image.fromarray(yk(c),'RGBA').save(f'{HED}/{i}-c.webp',quality=80,method=6,alpha_quality=80)
        print([os.path.getsize(f'{HED}/{i}-{k}.webp')//1024 for k in 'abc'],flush=True)
