# Kurtarma görsellerini çizer (geliştirme aracı; oyun kullanmaz). kullanım: python3 ciz.py dost [tür...] [--deneme]
import sys,os,io,math,base64,json
from PIL import Image
from playwright.sync_api import sync_playwright
B=os.path.dirname(os.path.abspath(__file__));HED=os.path.join(B,'..','..','assets','k')
HTML="""<canvas id=c></canvas><script>const gl=c.getContext('webgl2',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true});let P,U;
function kur(f){const s=(t,x)=>{const h=gl.createShader(t);gl.shaderSource(h,x);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);return h};P=gl.createProgram();gl.attachShader(P,s(gl.VERTEX_SHADER,'#version 300 es\\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'));gl.attachShader(P,s(gl.FRAGMENT_SHADER,f));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw gl.getProgramInfoLog(P);gl.useProgram(P);gl.bindVertexArray(gl.createVertexArray())}
function ciz(w,h,o){c.width=w;c.height=h;gl.viewport(0,0,w,h);for(const k in o){const v=o[k],l=gl.getUniformLocation(P,k);if(k=='uTur')gl.uniform1i(l,v);else gl['uniform'+v.length+'fv'](l,v)}gl.uniform2f(gl.getUniformLocation(P,'uRes'),w,h);gl.enable(gl.SCISSOR_TEST);for(let y=0;y<h;y+=64){gl.scissor(0,y,w,64);gl.drawArrays(gl.TRIANGLES,0,3);gl.finish()}const a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)}</script>"""
class Ciz:
    def __init__(s,f):
        s.p=sync_playwright().start();s.b=s.p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);s.g=s.b.new_page();s.g.set_default_timeout(0);s.g.set_content(HTML);s.g.evaluate('f=>kur(f)',open(os.path.join(B,f)).read())
    def al(s,w,h,o):return Image.frombytes('RGBA',(w,h),base64.b64decode(s.g.evaluate('([w,h,o])=>ciz(w,h,o)',[w,h,o]))).transpose(Image.FLIP_TOP_BOTTOM)
    def son(s):s.b.close();s.p.stop()
def poz(t,**k):
    o=dict(bas=[0,0,0,1.02],goz=[1,0,0,0],yuz=[0,.7,0,0],elL=[-.33,.40,.16],elR=[.33,.40,.16],ayL=[-.17,.06,.03],ayR=[.17,.06,.03],gov=[0,0,0,0]);o.update(k)
    if t==3:o['bas'][3]+=.05
    if t==7:o['bas'][3]-=.09
    if t==8:o['bas'][3]+=.03
    g={0:.33,1:.27,2:.29,3:.42,4:.27,5:.33,6:.27,7:.35,8:.27}[t]-.29
    for e,s in(('elL',-1),('elR',1)):o[e]=[o[e][0]+s*g*.8,*o[e][1:]]
    return dict(uTur=t,uBas=o['bas'],uGoz=o['goz'],uYuz=o['yuz'],uElL=o['elL'],uElR=o['elR'],uAyL=o['ayL'],uAyR=o['ayR'],uGov=o['gov'])
# 24 kare: 0 açık 1 yarım 2 kapalı 3 sola 4 sağa | 5-7 korku | 8-9 bekleme (parmaklık tutar) | 10-17 yürüme | 18-22 sevinme 23 minnet
def kareler(t):
    K=[];b=lambda y=0,p=0,r=0,h=1.02:[y,p,r,h]
    K+=[dict(),dict(goz=[.45,0,0,0]),dict(goz=[.03,0,0,0]),dict(goz=[1,-1,0,0],bas=b(-.22)),dict(goz=[1,1,0,0],bas=b(.22))]
    kk=dict(elL=[-.13,.62,.36],elR=[.13,.62,.36],yuz=[.25,-1,1,.75],goz=[1,0,-.2,0],bas=b(0,.10,0,.95),gov=[0,0,-.03,.2])
    K+=[kk,{**kk,'bas':b(.12,.08,.06,.94),'goz':[1,.8,0,0]},{**kk,'goz':[.03,0,0,0],'bas':b(-.06,.18,-.04,.93)}]
    be=dict(elL=[-.27,.74,.42],elR=[.27,.74,.42],yuz=[0,-.7,.8,.35],goz=[1,0,.55,0],bas=b(0,-.10,.07,1.0));K+=[be,{**be,'goz':[.03,0,0,0]}]
    for i in range(8):
        a=i/8*6.28319;s=math.sin(a);c=math.cos(a);l=lambda q:[max(0,math.cos(q))*.14,math.sin(q)*.24]
        A=l(a);Z=l(a+3.14159);K.append(dict(gov=[-.95,0,abs(c)*.05,s*.5],bas=b(.35,-.02,s*.05,1.02+abs(c)*.05),ayL=[-.15,.06+A[0],.03+A[1]],ayR=[.15,.06+Z[0],.03+Z[1]],elL=[-.34,.46,.10-s*.26],elR=[.34,.46,.10+s*.26],yuz=[.55,1,0,0]))
    K+=[dict(elL=[-.36,.36,.10],elR=[.36,.36,.10],yuz=[.2,1,0,.2],gov=[0,0,-.07,0],bas=b(0,.12,0,.92)),dict(elL=[-.52,.80,.12],elR=[.52,.80,.12],yuz=[.7,1,0,0],gov=[0,0,.02,.3],bas=b(0,-.08,0,1.04)),
        dict(elL=[-.50,1.22,.10],elR=[.50,1.22,.10],yuz=[1,1,0,0],goz=[1,0,.2,1],bas=b(0,-.14,0,1.05),gov=[0,0,.02,.5]),dict(elL=[-.56,1.12,.12],elR=[.44,1.28,.10],yuz=[1,1,0,0],goz=[1,0,.2,1],bas=b(-.12,-.12,.14,1.05),gov=[0,.05,.02,-.5]),
        dict(elL=[-.44,1.28,.10],elR=[.56,1.12,.12],yuz=[1,1,0,0],goz=[1,0,0,1],bas=b(.12,-.12,-.14,1.05),gov=[0,-.05,.02,.5]),dict(elL=[-.09,.66,.36],elR=[.09,.66,.36],yuz=[.35,1,.25,0],goz=[1,0,.1,0],bas=b(0,-.04,.10,1.0))]
    if t==8:
        for k in K:
            for e in('elL','elR'):
                if e in k and k[e][1]>1.0:k[e]=[k[e][0]*1.12,k[e][1],k[e][2]+.05]
    return K
if __name__=='__main__':
    a=sys.argv[1:];den='--deneme' in a;T=[int(x) for x in a[1:] if x.isdigit()] or list(range(9));os.makedirs(HED,exist_ok=True)
    if a[0]=='dost':
        import subprocess;from cevir import derle_dost
        os.makedirs('/tmp/oc',exist_ok=True);prg=derle_dost();W,H=(192,240) if den else (384,480)
        for t in T:
            K=kareler(t);K=[K[i] for i in(0,6,12,20)] if den else K;f=f'/tmp/oc/d{t}'
            with open(f+'.txt','w') as g:
                for k in K:q=poz(t,**json.loads(json.dumps(k)));g.write(' '.join(map(str,[t,*q['uBas'],*q['uGoz'],*q['uYuz'],*q['uGov'],*q['uElL'],*q['uElR'],*q['uAyL'],*q['uAyR']]))+'\n')
            subprocess.run([prg,str(W),str(H),f+'.txt',f+'.raw'],check=True);D=open(f+'.raw','rb').read();n=W*H*4;S=Image.new('RGBA',(W*(len(K) if den else 6),H*(1 if den else 4)))
            for i in range(len(K)):S.paste(Image.frombytes('RGBA',(W,H),D[i*n:i*n+n]),((i if den else i%6)*W,0 if den else i//6*H))
            S.save(f'/tmp/dost{t}.png' if den else os.path.join(HED,f'd{t}.webp'),**({} if den else dict(quality=82,method=6)));print(t,flush=True)
    if a[0]=='esya':
        # ad: tür, genişlik, yükseklik, dünya yüksekliği, renk türü
        L=dict(kafesA=(0,300,320,2.3,0),kafesO=(1,300,320,2.3,0),kapi=(2,180,256,1.76,0),kilit=(3,96,120,2.0,0),kilitA=(4,112,128,2.3,0),halka=(5,48,80,1.74,0),halkaY=(6,36,80,1.74,0),agirlik=(7,96,96,1.95,0),sandik=(8,112,112,2.05,0),
          elma=(9,80,80,1.75,0),kemik=(10,96,80,1.5,0),havuc=(11,80,112,2.15,0),muz=(12,96,72,1.55,0),balik=(13,104,72,1.25,0),dugme=(14,96,96,2.0,0),dugmeB=(15,96,96,2.0,0),altin=(16,112,112,2.0,0),varil=(17,88,120,2.3,0),fener=(18,64,112,2.3,0),tampon=(19,112,112,2.0,0),disli=(20,120,120,2.0,0),
          pervane=(21,128,128,2.0,0),makara=(27,80,80,2.0,0),yildiz=(28,128,128,2.0,0),para=(29,72,72,2.0,0),kalp=(30,72,72,2.0,0),gecit=(31,60,128,2.05,0),kart0=(33,84,116,1.9,0),kart1=(33,84,116,1.9,1),kart2=(33,84,116,1.9,2),kart3=(33,84,116,1.9,3),kart4=(33,84,116,1.9,4),tas=(22,128,128,4.,0),ahsap=(23,128,128,4.,0),metal=(24,128,128,4.,0),buz=(25,128,128,4.,0))
        c=Ciz('esya.glsl');W=1024;Q=1.5;x=y=sat=0;Y={};R=[]
        for ad,(t,w,h,b,v) in sorted(L.items(),key=lambda q:-q[1][2]):
            if x+w+2>W:x=0;y+=sat+2;sat=0
            R.append((c.al(int(w*Q),int(h*Q),dict(uTur=t,uBoy=[b],uV=[v])),x,y));Y[ad]=[x,y,w,h];x+=w+2;sat=max(sat,h)
        S=Image.new('RGBA',(int(W*Q),int((y+sat)*Q)))
        for i,X,Z in R:S.paste(i,(int(X*Q),int(Z*Q)))
        S.save(os.path.join(HED,'esya.webp'),quality=88,method=6);json.dump(Y,open('/tmp/esya.json','w'));G=Image.new('RGBA',S.size,(70,90,110,255));G.alpha_composite(S);G.convert('RGB').save('/tmp/esya.png');print(S.size,json.dumps(Y));c.son()
