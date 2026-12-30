# ortam.glsl -> C++ (clang uzantılı vektörler) ve derleme
import re,os,subprocess
B=os.path.dirname(os.path.abspath(__file__))
def derle(i):
    s=open(os.path.join(B,'ortam.glsl')).read();s=s[s.index('//ORT'):]
    s=re.sub(r'uniform[^;]*;','',s);s=re.sub(r'out vec4 O;','',s,count=1);s=re.sub(r'vec([34])\[(\d)\]\(',r'VK(',s)
    def vk(m):# dizi kurucusu
        k=m.end();d=1
        while d:d+={'(':1,')':-1}.get(s[k],0);k+=1
        return m.end(),k-1
    while (m:=re.search(r'VK\(',s)):a,b=vk(m);s=s[:m.start()]+'{'+s[a:b]+'}'+s[b+1:]
    s=re.sub(r'\binout H h','H&h',s);s=re.sub(r'\bout float ','float&',s);s=s.replace('bool KABA=false;','thread_local bool KABA=false;').replace('mat2 R2(float','static mat2 R2(float')
    s=re.sub(r'mat2 R2\(float a\)\{(.*?)return mat2\(c,-s,s,c\);',r'mat2 R2(float a){\1return mat2(c,-s,s,c);',s)
    a=s.index('void main()');s=s[:a]
    s=re.sub(r'(?m)^(float|vec2|vec3|H|M) (\w+)\(',r'static \1 \2(',s);s=re.sub(r'(?m)^(#if ORT==\d|#elif ORT==\d|#else|const )',r'\1',s)
    m='''}using namespace G;
int main(int c,char**v){int w=atoi(v[1]),h=atoi(v[2]),n=atoi(v[3]);uRes=mk2(w,h);std::vector<float>A(w*h*3);std::atomic<int>Y{0};auto is=[&]{for(int y;(y=Y++)<h;)for(int x=0;x<w;x++){vec3 t=mk3(0);for(int k=0;k<n;k++){vec2 q=mk2(x+.5f,y+.5f);float s=k*17.f+17;float a=(k%4+h2(q+s))/4,b=((k*5/4)%n+h2(q+s+41))/n;b=fract(b);float r=sqrt(h2(q+s+7)),u=6.2832f*h2(q+s+13);vec2 uv=((floor(q)+mk2(a,b))/uRes*2.f-1.f);vec3 e=renk(uv,mk2(cos(u),sin(u))*r,h2(q+s+23));if(!(e.x+e.y+e.z<1e6f))continue;t+=min(e,6.f);}t/=(float)n;float*p=&A[((h-1-y)*w+x)*3];p[0]=t.x;p[1]=t.y;p[2]=t.z;}};std::thread T(is);is();T.join();FILE*f=fopen(v[4],"wb");fwrite(A.data(),4,A.size(),f);fclose(f);}'''
    cpp=f'/tmp/oc/o{i}.cpp';open(cpp,'w').write(f'#include "{B}/glsl.h"\n#define ORT {i}\nnamespace G{{static vec2 uRes;\n'+s+m)
    r=subprocess.run(['clang++','-std=c++20','-O3','-march=native','-ffast-math','-Xclang','-cl-single-precision-constant','-w',cpp,'-o',f'/tmp/oc/o{i}','-lpthread'],capture_output=True,text=True)
    if r.returncode:raise SystemExit(r.stderr[:3500])
    return f'/tmp/oc/o{i}'
def derle_dost():
    s=open(os.path.join(B,'dost.glsl')).read();s=s[s.index('#define PI'):]
    s=re.sub(r'\binout H h','H&h',s);s=re.sub(r'\bout float ','float&',s);s=s[:s.index('void main()')].replace('mat2 R2(float','static mat2 R2(float');s=re.sub(r'(?m)^(float|vec2|vec3|vec4|H|bool|void) (\w+)\(',r'static \1 \2(',s)
    m='''}using namespace G;
int main(int c,char**v){int w=atoi(v[1]),h=atoi(v[2]);FILE*g=fopen(v[3],"r");FILE*f=fopen(v[4],"wb");uRes=mk2(w,h);float P[28];const int N=2;while(fscanf(g,"%d",&uTur)==1){for(int i=0;i<28;i++)if(fscanf(g,"%f",P+i)!=1)return 1;auto q=[&](int i){return mk4(P[i],P[i+1],P[i+2],P[i+3]);};auto u=[&](int i){return mk3(P[i],P[i+1],P[i+2]);};uBas=q(0);uGoz=q(4);uYuz=q(8);uGov=q(12);uElL=u(16);uElR=u(19);uAyL=u(22);uAyR=u(25);
std::vector<unsigned char>A(w*h*4);std::atomic<int>Y{0};auto is=[&]{for(int y;(y=Y++)<h;)for(int x=0;x<w;x++){vec3 s=mk3(0);float a=0;for(int i=0;i<N;i++)for(int j=0;j<N;j++){vec2 uv=((mk2(x,y)+(mk2(i,j)+.5f)/(float)N)/uRes-.5f)*mk2(uRes.x/uRes.y,1)*2.08f;vec4 k=ciz(uv);if(!(k.w>=0&&k.x+k.y+k.z<1e5f))continue;s+=k.xyz*k.w;a+=k.w;}unsigned char*p=&A[((h-1-y)*w+x)*4];if(a>0)s/=a;for(int e=0;e<3;e++)p[e]=clamp(s[e],0,1)*255+.5f;p[3]=a/(N*N)*255+.5f;}};std::thread T(is);is();T.join();fwrite(A.data(),1,A.size(),f);}fclose(f);}'''
    cpp='/tmp/oc/dost.cpp';open(cpp,'w').write(f'#include "{B}/glsl.h"\nnamespace G{{static vec2 uRes;static int uTur;static vec4 uBas,uGoz,uYuz,uGov;static vec3 uElL,uElR,uAyL,uAyR;\n'+s+m)
    r=subprocess.run(['clang++','-std=c++20','-O3','-march=native','-ffast-math','-Xclang','-cl-single-precision-constant','-w',cpp,'-o','/tmp/oc/dost','-lpthread'],capture_output=True,text=True)
    if r.returncode:raise SystemExit(r.stderr[:3500])
    return '/tmp/oc/dost'
if __name__=='__main__':
    import sys;derle(int(sys.argv[1]))
