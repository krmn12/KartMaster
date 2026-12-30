#version 300 es
precision highp float;precision highp int;
/* Kurtarma ortamları: sekiz sahne, ışın yürütmeyle bir kez çizilir (yumuşak gölge, sis içi ışık, yansıma, odak). ORT derlemede verilir. */
//ORT
uniform vec2 uRes;uniform int uTur;uniform float uOrn,uTohum;out vec4 O;
#define PI 3.14159265
#define ss smoothstep
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.5+ns(p*2.03+3.1)*.27+ns(p*4.07+7.7)*.15+ns(p*8.3+1.3)*.08;}
float f2(vec3 p){return ns(p)*.65+ns(p*2.1+3.1)*.35;}
vec2 vor(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int z=-1;z<2;z++)for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec3 g=vec3(x,y,z),r=g+h33(i+g)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
mat2 R2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float b2(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float el(vec3 p,vec3 r){float k=length(p/r),q=length(p/(r*r));return k*(k-1.)/max(q,1e-4);}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float t=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*t)-mix(r1,r2,t);}
float cy(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
bool KABA=false;/* gölge ve huzme için ayrıntısız harita */
struct H{float d;float id;};void ek(inout H h,float d,float id){if(d<h.d)h=H(d,id);}
/* örgü: derz çukuru (0 derz, 1 taş yüzü), taş kimliği */
vec2 org(vec2 u,vec2 b,float dz){u/=b;float s=floor(u.y);u.x+=mod(s,2.)*.5+h1(s)*.18;vec2 i=vec2(floor(u.x),s),f=fract(u);vec2 e=min(f,1.-f)*b;return vec2(ss(0.,dz,min(e.x,e.y)),h2(i+7.));}
/* düzensiz moloz taş */
vec2 moloz(vec2 u,float s){vec2 v=vec2(0);u*=s;vec2 i=floor(u),f=fract(u);float a=9.,b=9.;vec2 id=vec2(0);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);vec2 c=i+g;vec2 r=g+vec2(h2(c),h2(c+19.))*.8+.1-f;float d=dot(r,r);if(d<a){b=a;a=d;id=c;}else if(d<b)b=d;}return vec2(ss(.02,.22,sqrt(b)-sqrt(a)),h2(id+3.));}
float duv(vec3 p,vec2 u,vec2 b,float d){if(d>.12||KABA)return d-.02;vec2 o=org(u,b,.045);return d-.045*o.x*(.65+.6*o.y)-.018*f2(vec3(u*7.,o.y*9.))+.02;}
float mlz(vec3 p,vec2 u,float s,float d){if(d>.12||KABA)return d-.03;vec2 o=moloz(u,s);return d-.055*o.x*(.6+.7*o.y)-.015*f2(vec3(u*8.,o.y*9.))+.02;}
/* yaprak kümesi: iri öbek + yaprak ölçeğinde kabartı */
float yap(vec3 p,vec3 c,vec3 r,float k){float d=el(p-c,r);if(d>.40)return d-.22;d-=(f2(p*2.3+c)-.5)*.55;if(KABA)return d*.8-.02;if(d<.16){vec2 v=vor(p*k);d-=(.62-v.x)*.16;}return d*.72;}
float tas(vec3 p,vec3 c,vec3 r,float t){float d=el(p-c,r);if(d>.25)return d-.12;if(KABA)return d;vec3 q=p*1.7+t;d-=(f2(q)-.5)*.40*min(r.x,.9);vec2 v=vor(q*1.3);d+=(.30-min(v.y-v.x,.30))*.26*min(r.x,.8);d-=(fb(p*7.+t)-.5)*.055;return d*.72;}
float agac(vec3 p,vec3 b,float r,float h,float e){vec3 q=p-b;q.x-=e*q.y*.10+.10*sin(q.y*1.1+b.x*3.);q.z-=.08*sin(q.y*.9+b.x);float l=length(q.xz);if(l>r*4.+.4)return l-r*3.;float a=atan(q.z,q.x),k=1.+1.9*exp(-max(q.y,0.)*2.6)*(.55+.45*sin(a*5.+b.x*7.))+.35*exp(-max(q.y,0.)*1.1);float rr=r*k*(1.-.38*clamp(q.y/h,0.,1.));float d=l-rr;if(d<.2&&!KABA){float g=ns(vec3(a*3.2+sin(q.y*2.)*.5,q.y*.9,b.x*5.));d-=.09*r*2.*(abs(sin(a*11.+g*7.+q.y*.8))-.5)+.05*(fb(vec3(q.xz*6.,q.y*2.2))-.5);}return max(d*.6,q.y-h);}
/* ot: iki katman hücre tekrarı */
float ot(vec3 p,float y0,float boy,float C){float d=p.y-y0-boy*1.25;if(d>.10)return d;if(KABA)return 9.;d=9.;for(int k=0;k<2;k++){vec2 u=p.xz;u=R2(float(k)*.9+.3)*u;u+=float(k)*3.7;vec2 i=floor(u/C),f=(fract(u/C)-.5)*C;float a=h2(i+float(k)*31.),b=h2(i+77.);vec2 o=(vec2(a,b)-.5)*C*.45;float h=boy*(.45+.75*a);float t=clamp((p.y-y0)/h,0.,1.);vec2 eg=(vec2(h2(i+5.),h2(i+9.))-.5)*h*.75;float w=.012*(1.-t)+.0015;d=min(d,max(length((f-o-eg*t*t)*vec2(1.,1.))-w,p.y-y0-h));}return d*.55;}
float mesale(vec3 p,vec3 c,inout H h){vec3 q=p-c;ek(h,cap(q,vec3(0,-.42,-.10),vec3(0,.0,.05),.028,.036),7.);ek(h,max(abs(length(q.xz-vec2(0,.05))-.075-.05*clamp(q.y,0.,.2))-.012,abs(q.y-.06)-.09),7.);ek(h,bx(q-vec3(0,-.38,-.12),vec3(.06,.10,.03),.01),7.);vec3 f=q-vec3(0,.13,.05);f.x+=.03*sin(f.y*14.+c.x*5.)*f.y*3.;ek(h,(length(vec3(f.x,(f.y-.12)*.42,f.z))-.085*(1.-ss(.0,.42,f.y)*.85))*.6,9.);return 0.;}
float zin(vec3 p,vec2 c,float z,float y0,float y1){vec3 q=vec3(p.x-c.x,p.y,p.z-z);float l=length(q.xz);if(l>.2||KABA)return l-.03;float s=.13,i=floor(q.y/s);float d=9.;for(int k=0;k<2;k++){float j=i+float(k);vec3 u=vec3(q.xz,q.y-(j)*s).xzy;if(mod(j,2.)>.5)u.xz=u.zx;u.y-=clamp(u.y,-.035,.035);d=min(d,length(vec2(length(u.xy)-.035,u.z))-.013);}return max(d,max(y0-p.y,p.y-y1));}
/* disli: n diş */
float disl(vec3 p,float r,float n,float kal){float l=length(p.xy);if(l>r*1.4||abs(p.z)>kal+.4)return max(l-r*1.25,abs(p.z)-kal);float a=atan(p.y,p.x);float t=r*(1.+.085*ss(-.35,.35,sin(a*n)));float d=l-t;float s=floor(r*4.+3.);float b=mod(a+PI/s,2.*PI/s)-PI/s;vec2 q=l*vec2(cos(b),sin(b));d=max(d,-max(l-r*.76,max(r*.30-l,-(abs(q.y)-r*.085))));d=max(d,abs(p.z)-kal);d=min(d,max(abs(l-r*.82)-r*.035,abs(p.z)-kal-.035));d=min(d,max(l-r*.20,abs(p.z)-kal-.09));return d-.012;}
float yer0(vec3 p){return (fb(vec3(p.xz*.55,1.))-.5)*.30;}
/* ---------------- sahneler: 1 kesme taş 2 kaya 3 kabuk 4 yaprak 5 toprak/çim 6 ahşap 7 demir 8 altın 9 ateş 10 su 11 kar 12 çatı 13 sıva 14 parlak mantar 15 kumaş 16 tuğla 17 beton 18 bakır 19 karanlık 20 sıcak pencere 21 ot 22 mantar sapı 23 köpük su 24 buz 25 yosunlu taş */
#if ORT==0
#define NL 4
const vec4 PL[4]=vec4[4](vec4(-1.55,.95,.9,1.),vec4(1.75,1.05,.6,1.),vec4(-.4,2.4,-7.,3.),vec4(2.4,.6,-3.,1.));const vec3 PC[4]=vec3[4](vec3(.55,.30,1.7)*.9,vec3(1.8,.34,1.25)*.9,vec3(.3,1.5,1.5)*1.6,vec3(.25,1.1,1.6)*.9);
const vec3 GD=vec3(-.30,.80,-.42),GC=vec3(1.5,3.4,3.7),GU=vec3(.10,.30,.36),GA=vec3(.30,.78,.80),SIS=vec3(.055,.20,.23),AY=vec3(.22,.42,.46);const float SY=.030,HUZ=.85,ISL=.25;
H map(vec3 p){float y=yer0(p)*1.2+.12*ss(1.,3.,abs(p.x));y-=.16*ss(.9,.2,abs(p.x+.35*sin(p.z*.5)));H h=H((p.y-y)*.8,5.);if(p.y<y+.1)h.d-=.05*(fb(p*5.)-.5);
 ek(h,agac(p,vec3(-2.35,0,-1.4),.42,9.,.4),3.);ek(h,agac(p,vec3(2.65,0,-2.3),.50,9.,-.3),3.);ek(h,agac(p,vec3(-3.3,0,-5.6),.50,9.,0.),3.);ek(h,agac(p,vec3(3.2,0,-7.2),.55,9.,.2),3.);ek(h,agac(p,vec3(-1.55,0,-9.6),.42,9.,.2),3.);ek(h,agac(p,vec3(1.45,0,-12.),.45,9.,-.2),3.);{vec3 q=p;q.z+=19.;q.x=mod(q.x+1.1,2.2)-1.1;ek(h,agac(q,vec3(0),.36,9.,0.),3.);}
 ek(h,cap(p,vec3(-2.2,3.5,-1.4),vec3(-.7,5.0,-1.9),.13,.05)-.03*fb(p*5.),3.);ek(h,cap(p,vec3(2.5,3.1,-2.3),vec3(1.1,4.5,-2.6),.15,.05)-.03*fb(p*5.),3.);ek(h,cap(p,vec3(-1.5,3.9,-9.6),vec3(.3,5.6,-9.8),.15,.05),3.);
 ek(h,yap(p,vec3(-1.5,5.7,-1.8),vec3(1.7,.95,1.2),9.),4.);ek(h,yap(p,vec3(1.8,5.4,-2.8),vec3(1.7,.95,1.2),9.),4.);ek(h,yap(p,vec3(.2,6.8,-6.5),vec3(3.6,1.2,1.6),7.),4.);ek(h,yap(p,vec3(-3.2,1.0,-7.5),vec3(1.2,.9,.9),8.),4.);ek(h,yap(p,vec3(3.1,.8,-9.5),vec3(1.5,1.1,.9),8.),4.);ek(h,yap(p,vec3(-2.3,.35,-3.6),vec3(.6,.5,.5),9.),4.);
 ek(h,tas(p,vec3(1.95,.05,.0),vec3(.42,.30,.36),1.),25.);ek(h,tas(p,vec3(-1.95,.0,.1),vec3(.38,.30,.34),5.),25.);ek(h,tas(p,vec3(1.1,.0,-3.6),vec3(.6,.35,.4),9.),25.);
 float ka=ss(.5,.95,abs(p.x+.35*sin(p.z*.5)));if(p.y<y+.7&&ka>0.)ek(h,ot(p,y,.34*ka*(.5+f2(p*1.3)),.085),21.);
 for(int i=0;i<8;i++){float f=float(i);vec3 c=i==0?vec3(-1.45,.0,.75):i==1?vec3(-1.80,.0,1.05):i==2?vec3(1.62,.0,.35):i==3?vec3(1.32,.0,.85):i==4?vec3(1.95,.0,.95):i==5?vec3(-1.15,.0,-3.3):i==6?vec3(.95,.0,-5.2):vec3(-2.15,.0,-.35);float H_=i==0?.62:i==1?.34:i==2?.72:i==3?.30:i==4?.24:.52,r=H_*.55;vec3 q=p-c;q.y-=yer0(c)*1.2;if(length(q)>1.3)continue;q.x-=.06*sin(q.y*4.+f);ek(h,cap(q,vec3(0,0,0),vec3(0,H_,0),H_*.13,H_*.075),22.);vec3 k=q-vec3(0,H_*.93,0);float s=el(k,vec3(r,r*.72,r));s=max(s,-(k.y+.04*sin(atan(k.z,k.x)*9.)*r));s=max(s,-el(k+vec3(0,r*.18,0),vec3(r*.88,r*.55,r*.88)));ek(h,s*.8,14.+f*.01);}
 return h;}
#elif ORT==1
#define NL 3
const vec4 PL[3]=vec4[3](vec4(-1.7,1.35,-2.6,1.),vec4(1.75,1.5,-4.3,1.),vec4(1.55,1.55,-.7,.6));const vec3 PC[3]=vec3[3](vec3(2.6,1.15,.35),vec3(2.6,1.15,.35)*1.2,vec3(2.2,.95,.3)*.8);
const vec3 GD=vec3(.62,.36,.30),GC=vec3(7.4,3.7,1.9),GU=vec3(.20,.20,.48),GA=vec3(1.25,.50,.36),SIS=vec3(.62,.32,.30),AY=vec3(.40,.38,.60);const float SY=.011,HUZ=.45,ISL=0.;
float evi(vec3 q,vec3 b,inout H h){float bb=bx(q-vec3(0,b.y+.6,0),b+vec3(.9,1.6,.9),0.);if(bb>.4){ek(h,bb,13.);return 0.;}
 float t=length(max(abs(q.xz)-b.xz-.06,0.));ek(h,mlz(q,abs(q.z)>b.z?q.xy:q.zy,3.6,bx(q-vec3(0,.25,0),vec3(b.x+.05,.27,b.z+.05),.02)),1.);
 ek(h,bx(q-vec3(0,b.y,0),b,.02)-.018*f2(q*5.),13.);{/* üçgen alın */vec3 g=q-vec3(0,b.y*2.,0);ek(h,max(max((abs(g.x)*.80+g.y*.62)-b.x*.80,abs(g.z)-b.z),-g.y),13.);}
 vec3 w=q;float ay=.045;for(int i=0;i<2;i++){float s=i==0?-1.:1.;for(int j=0;j<2;j++){float r=j==0?-1.:1.;ek(h,bx(w-vec3(s*b.x,b.y,r*b.z),vec3(ay*1.3,b.y,ay*1.3),.01),6.);}ek(h,bx(w-vec3(0,s<0.?.56:b.y*2.-.03,b.z),vec3(b.x+.04,ay*1.2,ay),.01),6.);}ek(h,bx(w-vec3(0,b.y+.35,b.z),vec3(b.x,ay,ay),.01),6.);{vec3 g=w-vec3(-b.x*.62,b.y+.95,b.z);g.xy=R2(.62)*g.xy;ek(h,bx(g,vec3(ay,.55,ay*.8),.01),6.);g=w-vec3(b.x*.62,b.y+.95,b.z);g.xy=R2(-.62)*g.xy;ek(h,bx(g,vec3(ay,.55,ay*.8),.01),6.);}
 /* pencere ve kapı */vec3 z=w-vec3(-b.x*.45,1.08,b.z);ek(h,max(bx(z,vec3(.30,.30,.07),.02),-bx(z,vec3(.235,.235,.2),0.)),6.);ek(h,bx(z-vec3(0,0,.0),vec3(.24,.24,.02),0.),20.);ek(h,min(bx(z,vec3(.018,.24,.045),0.),bx(z,vec3(.24,.018,.045),0.)),6.);for(int i=0;i<2;i++){float s=i==0?-1.:1.;ek(h,bx(z-vec3(s*.42,0,.03),vec3(.11,.27,.022),.01)+.008*sin(z.y*60.),6.);}ek(h,bx(z-vec3(0,-.37,.10),vec3(.30,.07,.10),.02),6.);ek(h,yap(z,vec3(0,-.24,.12),vec3(.30,.10,.11),16.),4.);
 /* yan pencere */{vec3 e=vec3(w.z*sign(w.x),w.y-1.18,abs(w.x)-b.x);ek(h,max(bx(e,vec3(.34,.34,.07),.02),-bx(e,vec3(.27,.27,.2),0.)),6.);ek(h,bx(e,vec3(.28,.28,.02),0.),20.);ek(h,min(bx(e,vec3(.02,.28,.045),0.),bx(e,vec3(.28,.02,.045),0.)),6.);for(int i=0;i<2;i++){float s=i==0?-1.:1.;ek(h,bx(e-vec3(s*.48,0,.03),vec3(.13,.31,.022),.01)+.008*sin(e.y*60.),6.);}ek(h,bx(e-vec3(0,-.42,.10),vec3(.36,.07,.10),.02),6.);ek(h,yap(e,vec3(0,-.28,.12),vec3(.36,.11,.11),16.),4.);ek(h,bx(e-vec3(0,.62,0),vec3(b.z,.045,.045),.01),6.);}
 vec3 k=w-vec3(b.x*.45,.70,b.z);ek(h,max(bx(k,vec3(.34,.72,.08),.02),-bx(k,vec3(.27,.66,.2),0.)),6.);ek(h,bx(k,vec3(.27,.66,.03),0.)-.010*abs(sin(k.x*24.)),6.);
 /* saz çatı */vec3 c=q-vec3(0,b.y*2.,0);float e=.18,sx=abs(c.x),yk=b.x*1.29;float d=(sx*.79+c.y*.613)-b.x*.80-.15;float kat=fract((c.y)*2.6);d+=.055*kat-.03*f2(vec3(c.x*3.,c.y*5.,c.z*22.))-.02*f2(vec3(c.x*9.,c.y*3.,c.z*40.));d=max(d,-(d+.24));d=max(d,abs(c.z)-b.z-.30-.05*ns(c*8.));d=max(d,-(c.y+.34));ek(h,d*.7,12.);ek(h,cap(c,vec3(0,yk+.16,-b.z-.3),vec3(0,yk+.16,b.z+.3),.13,.13)-.03*f2(vec3(c.xy*9.,c.z*20.)),12.);
 ek(h,mlz(q,q.xy,4.5,bx(q-vec3(b.x*.5,b.y*2.+1.05,-.1),vec3(.2,.75,.2),.02)),1.);return 0.;}
H map(vec3 p){float y=yer0(p)*.7;H h=H((p.y-y)*.8,5.);if(p.y<y+.12){float yl=ss(.95,.75,abs(p.x-.35*sin(p.z*.35)));vec2 m=moloz(p.xz,2.6);h.d-=yl*.026*m.x*(.6+m.y)+.03*(fb(p*6.)-.5);if(yl*m.x>.35)h.id=25.;}
 {vec3 q=p-vec3(-2.95,0,-4.3);q.xz=R2(.38)*q.xz;evi(q,vec3(1.35,1.15,1.2),h);}{vec3 q=p-vec3(3.15,0,-6.3);q.xz=R2(-.42)*q.xz;evi(q,vec3(1.45,1.25,1.25),h);}{vec3 q=p-vec3(-4.4,0,-11.5);q.xz=R2(.2)*q.xz;evi(q,vec3(1.4,1.1,1.2),h);}
 /* yel değirmeni */{vec3 q=p-vec3(.95,0,-13.);float l=length(q.xz);if(l<3.2){float r=1.35-.095*q.y;ek(h,max(mlz(q,vec2(atan(q.x,q.z)*1.2,q.y),2.2,(l-r)),q.y-4.8)*.8,13.);ek(h,max((l*.80+(q.y-4.8)*.60)-.86,-(q.y-4.7))*.8-.02*f2(q*9.),12.);ek(h,bx(q-vec3(0,2.6,1.16),vec3(.16,.24,.08),.02),20.);ek(h,bx(q-vec3(0,.75,1.33),vec3(.34,.75,.1),.02),6.);}vec3 k=q-vec3(0,4.6,1.55);if(length(k)<3.3){ek(h,cap(k,vec3(0,0,-.8),vec3(0,0,.12),.10,.10),6.);k.xy=R2(.45)*k.xy;for(int i=0;i<2;i++){vec3 u=k;if(i==1)u.xy=vec2(-u.y,u.x);float s=sign(u.x);u.x=abs(u.x);u.y*=s;ek(h,bx(u-vec3(1.25,0,0),vec3(1.25,.045,.035),.01),6.);vec3 v=u-vec3(1.5,.27,.0);ek(h,max(b2(v.xy,vec2(1.0,.25)),abs(v.z-.03*sin(v.x*3.))-.008),15.);v.x-=clamp(floor(v.x/.25+.5),-4.,4.)*.25;ek(h,bx(v,vec3(.014,.27,.022),0.),6.);ek(h,bx(u-vec3(1.5,.53,0),vec3(1.0,.016,.02),0.),6.);}}else ek(h,length(k)-3.,6.);}
 /* çit, kuyu, çalılar */{vec3 q=p;for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 u=q-vec3(s*2.35,0,.1-s*.2);u.xz=R2(s*.25)*u.xz;ek(h,bx(u-vec3(0,.55,0),vec3(.95,.045,.025),.01)-.01*fb(u*9.),6.);ek(h,bx(u-vec3(0,.30,0),vec3(.95,.045,.025),.01),6.);u.x-=clamp(floor(u.x/.38+.5),-2.,2.)*.38;ek(h,bx(u-vec3(0,.36,.04),vec3(.055,.40,.025),.015),6.);}}
 ek(h,yap(p,vec3(2.0,.25,-3.4),vec3(.5,.4,.4),11.),4.);{vec3 q=p-vec3(2.25,.42,-2.2);float l=length(q.xz);if(l<.8){float R=.30+.05*cos(q.y*2.8);ek(h,max(l-R+.012*ss(.9,1.,cos(atan(q.z,q.x)*13.)),abs(q.y)-.42)*.8,6.);ek(h,max(abs(l-R)-.018,min(abs(q.y-.26),abs(q.y+.26))-.035),7.);}else ek(h,l-.45,6.);}
 ek(h,yap(p,vec3(-1.75,.25,-2.3),vec3(.42,.34,.34),11.),4.);ek(h,yap(p,vec3(-1.4,.5,-8.4),vec3(.9,.8,.7),8.),4.);ek(h,yap(p,vec3(4.2,3.6,-9.5),vec3(1.5,1.7,1.2),7.),4.);ek(h,agac(p,vec3(4.2,0,-9.5),.2,3.,0.),3.);
 float ka=ss(.95,1.35,abs(p.x-.35*sin(p.z*.35)));if(p.y<y+.5&&ka>0.)ek(h,ot(p,y,.24*ka*(.4+f2(p*1.7)),.08),21.);{float d=p.y-(1.2+1.9*fb(vec3(p.x*.13,0,p.z*.1)))*ss(-20.,-30.,p.z)*2.;ek(h,d*.6,2.);}return h;}
#elif ORT==2
#define NL 2
const vec4 PL[2]=vec4[2](vec4(0,1.2,-7.6,2.),vec4(0,4.,-8.,3.));const vec3 PC[2]=vec3[2](vec3(.5,.9,1.)*1.2,vec3(.6,.85,.9)*1.2);
const vec3 GD=vec3(-.50,.70,.34),GC=vec3(6.6,5.2,3.4),GU=vec3(.20,.44,.80),GA=vec3(.78,.90,.92),SIS=vec3(.42,.58,.62),AY=vec3(.50,.66,.80);const float SY=.008,HUZ=.45,ISL=0.;
H map(vec3 p){float kiy=-1.35+.18*sin(p.x*1.7);float y=mix(-.75,yer0(p)*.6,ss(kiy-.5,kiy+.25,p.z))+.6*ss(2.6,4.,abs(p.x))*ss(-12.,-2.,p.z);H h=H((p.y-y)*.8,5.);if(p.y<y+.1)h.d-=.05*(fb(p*5.)-.5);
 {float d=p.y+.16;if(d<.1)d-=.018*sin(length(p.xz-vec2(0,-9.6))*9.)*exp(-length(p.xz-vec2(0,-9.6))*.25)+.030*(f2(vec3(p.xz*vec2(1.6,3.2),2.))-.5);if(p.z<kiy+.4)ek(h,d*.8,10.);}
 /* uçurum */{float x=abs(p.x),oy=ss(.95,1.7,x+.25*sin(p.y*1.3+sign(p.x)));float z=-11.2+1.8*oy-p.y*.12;float d=p.z-z;if(d<1.6){vec3 q=p*vec3(.8,.62,.8);d-=(fb(q*.9+4.)-.5)*1.8;vec2 v=vor(q*1.15);d+=(.35-min(v.y-v.x,.35))*.55;d-=(fb(p*5.)-.5)*.10;}ek(h,max(d*.5,p.y-6.2-.8*fb(vec3(p.x,0,2.))),2.);}
 /* şelale perdesi */{vec3 q=p-vec3(0,0,-10.5);float w=.95+.12*sin(p.y*1.7)+.10*(5.8-p.y)*.18;float a=ns(vec3(p.x*7.,p.y*.55,1.))*.6+ns(vec3(p.x*17.,p.y*1.2,4.))*.4;float zz=.42+.10*cos(p.x*2.)-.16*max(p.y-5.2,0.)*3.;ek(h,max(max(q.z-zz-a*.26,-(q.z+.6)),max(abs(p.x)-w-a*.10,p.y-6.05))*.55,23.);}
 {vec3 q=p-vec3(0,-.05,-9.75);float d=el(q,vec3(1.35,.30,.5));if(d<.5)d-=(fb(p*4.)-.4)*.5+(.5-vor(p*6.).x)*.12;ek(h,d*.6,23.5);}
 ek(h,tas(p,vec3(-1.65,.15,-8.9),vec3(.75,.65,.6),1.),25.);ek(h,tas(p,vec3(1.8,.1,-8.7),vec3(.85,.55,.6),2.),25.);ek(h,tas(p,vec3(-2.2,.1,-5.),vec3(.8,.5,.6),3.),25.);ek(h,tas(p,vec3(2.5,.15,-5.6),vec3(.9,.6,.7),4.),25.);ek(h,tas(p,vec3(.75,-.15,-5.4),vec3(.42,.25,.35),5.),25.);
 {/* kıyı taşları */vec3 q=p;q.z-=kiy;float c=.52,i=floor(q.x/c+.5);if(abs(q.z)<1.2){for(int k=-1;k<2;k++){float j=i+float(k);vec3 o=vec3(j*c+(h1(j)-.5)*.2,-.10,.12*(h1(j+9.)-.5)*3.);ek(h,tas(q,o,vec3(.20+.16*h1(j+3.),.14+.12*h1(j+4.),.20+.1*h1(j+7.)),j),25.);}}else ek(h,abs(q.z)-.9,25.);}
 ek(h,agac(p,vec3(-3.0,0,-2.6),.30,7.,.5),3.);ek(h,agac(p,vec3(3.1,0,-3.4),.32,7.,-.5),3.);ek(h,cap(p,vec3(-2.6,3.2,-2.6),vec3(-1.3,4.5,-2.8),.09,.03),3.);ek(h,cap(p,vec3(2.7,3.2,-3.4),vec3(1.3,4.7,-3.6),.09,.03),3.);
 ek(h,yap(p,vec3(-2.0,5.3,-2.6),vec3(1.5,1.0,1.1),9.),4.);ek(h,yap(p,vec3(2.2,5.5,-3.4),vec3(1.6,1.0,1.1),9.),4.);ek(h,yap(p,vec3(-2.9,.55,-3.6),vec3(.7,.6,.6),10.),4.);ek(h,yap(p,vec3(3.0,.6,-4.2),vec3(.8,.7,.6),10.),4.);ek(h,yap(p,vec3(-2.6,6.6,-11.2),vec3(1.9,.9,1.),7.),4.);ek(h,yap(p,vec3(2.7,6.7,-11.2),vec3(2.0,.9,1.),7.),4.);ek(h,yap(p,vec3(-2.3,3.3,-9.6),vec3(.7,.35,.4),9.),4.);ek(h,yap(p,vec3(2.2,4.2,-9.8),vec3(.6,.30,.4),9.),4.);
 /* nilüfer */if(abs(p.y+.12)<.3&&p.z<kiy-.2){vec2 c=vec2(1.05,1.0);vec2 i=floor(p.xz/c),f=(fract(p.xz/c)-.5)*c;float a=h2(i);if(a>.55&&abs(p.x)<2.6&&p.z>-7.5){vec2 o=(vec2(h2(i+3.),h2(i+5.))-.5)*.4;vec2 u=f-o;float r=.13+.10*h2(i+8.),an=atan(u.y,u.x);float d=max(length(u)-r,abs(p.y+.128)-.008);d=max(d,-(abs(an-a*5.)-.22)*length(u));ek(h,d*.6,4.5);if(a>.82){vec3 k=vec3(u.x,p.y+.06,u.y);ek(h,(el(k,vec3(.075,.055,.075))-.022*cos(atan(k.z,k.x)*8.))*.6,14.9);}}else ek(h,max(abs(p.y+.12),.10),4.5);}
 float ka=ss(kiy+.25,kiy+.6,p.z)*ss(.7,1.2,abs(p.x));if(p.y<y+.5&&ka>0.)ek(h,ot(p,y,.26*ka*(.5+f2(p*1.7)),.08),21.);return h;}
#elif ORT==3
#define NL 4
const vec4 PL[4]=vec4[4](vec4(-1.95,2.75,-5.2,.6),vec4(1.95,2.75,-5.2,.6),vec4(-2.35,2.9,-.2,.6),vec4(2.35,2.9,-.2,.6));const vec3 PC[4]=vec3[4](vec3(5.2,2.1,.60),vec3(5.2,2.1,.60),vec3(4.6,1.8,.5),vec3(4.6,1.8,.5));
const vec3 GD=vec3(.18,.92,.34),GC=vec3(.30,.42,.70),GU=vec3(.01),GA=vec3(.02),SIS=vec3(.045,.036,.045),AY=vec3(.17,.17,.24);const float SY=.011,HUZ=1.6,ISL=.55;
H map(vec3 p){H h=H(9.,0.);{vec2 o=org(p.xz+vec2(.3,0),vec2(.95,.70),.04);ek(h,(p.y+.035-.035*o.x*(.7+.5*o.y)-.02*f2(p*3.))*.8,17.);}
 vec3 q=p-vec3(0,0,-6.4);vec2 a=vec2(p.x,max(p.y-2.25,0.));float ke=length(a)-1.45;float oy=max(ke,-9.);float d=q.z;d=max(d,-max(ke,-(q.z+1.3)));if(d<.5)d=max(duv(p,p.xy,vec2(.78,.42),q.z),-max(ke,-(q.z+1.3)));ek(h,d*.7,1.);ek(h,q.z+1.2,19.);
 {/* kemer taşları */float l=length(a),an=p.y>2.25?atan(p.y-2.25,p.x):0.;float yy=p.y>2.25?an*1.62:(p.y-2.25);float s=.36,f=fract(yy/s),i=floor(yy/s);float e=min(f,1.-f)*s;float k=max(abs(l-1.62)-.19,abs(q.z-.02)-.17);if(p.y<2.25)k=bx(vec3(abs(p.x)-1.62,p.y-1.1,q.z-.02),vec3(.19,1.16,.17),0.);ek(h,(k+.035*(1.-ss(0.,.04,e))-.03*h1(i+3.)-.02*f2(p*8.))*.75,1.5);}
 {/* demir kapı */vec3 g=p-vec3(0,0,-6.35);if(ke<.1){float x=g.x-clamp(floor(g.x/.27+.5),-5.,5.)*.27;float r=.034;ek(h,max(length(vec2(x,g.z))-r-.006*f2(p*20.),ke),7.);for(int i=0;i<4;i++){float y=.45+.85*float(i);ek(h,max(bx(vec3(0,g.y-y,g.z),vec3(3.,.045,.024),.005),ke),7.);ek(h,max(length(vec3(x,g.y-y,g.z-.03))-.030,ke),7.);}ek(h,bx(g-vec3(.14,1.55,.05),vec3(.16,.20,.05),.02),7.);}}
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;ek(h,duv(p,vec2(p.z,p.y),vec2(.85,.42),(3.05-s*p.x))*.75,1.);
  for(int j=0;j<2;j++){vec3 k=p-vec3(s*(j==0?2.5:2.85),0,j==0?-4.6:-.75);float l=length(k.xz);if(l>1.)ek(h,l-.6,1.);else{float an=atan(k.x,k.z);ek(h,duv(k,vec2(an*.36,k.y),vec2(.40,.52),l-.36)*.75,1.);ek(h,cy(k-vec3(0,.16,0),.50,.16)-.02-.01*f2(k*9.),1.5);ek(h,cy(k-vec3(0,.38,0),.43,.05)-.02,1.5);ek(h,cy(k-vec3(0,4.7,0),.50,.14)-.03,1.5);}}
  ek(h,zin(p,vec2(s*1.05,0),-3.3,s<0.?3.9:4.4,8.),7.);ek(h,zin(p,vec2(s*1.9,0),-6.05,1.0,2.0),7.);}
 {/* kaburga kemer */float l=length(vec2(p.x,(p.y-4.6)*1.45));ek(h,max(max(abs(l-2.62)-.17,abs(p.z+4.6)-.26),4.5-p.y)*.7-.02*f2(p*6.),1.5);float yy=5.9;ek(h,(yy+.9-.25*p.x*p.x*.3-p.y)*.7-.03*f2(p*4.),1.);}
 mesale(p,vec3(-1.95,2.45,-5.95),h);mesale(p,vec3(1.95,2.45,-5.95),h);mesale(p,vec3(-2.42,2.6,-.60),h);mesale(p,vec3(2.42,2.6,-.60),h);
 {vec3 k=p-vec3(-1.95,0,-2.9);float l=length(k.xz);float r=.34+.06*cos((k.y-.45)*2.6);if(l<1.2){ek(h,max(l-r+.012*ss(.9,1.,cos(atan(k.z,k.x)*13.)),abs(k.y-.45)-.45)*.8,6.);ek(h,max(abs(l-r)-.018,min(abs(k.y-.18),abs(k.y-.72))-.035),7.);}k-=vec3(.62,-.0,.55);ek(h,bx(k-vec3(0,.27,0),vec3(.28,.27,.28),.02)-.012*ss(.02,.0,abs(fract(k.y*5.)-.5)-.44),6.);}
 ek(h,tas(p,vec3(1.75,.02,-3.3),vec3(.34,.24,.30),4.),2.);ek(h,tas(p,vec3(2.1,.0,-2.8),vec3(.24,.18,.22),7.),2.);ek(h,tas(p,vec3(1.5,.0,-5.5),vec3(.22,.14,.2),9.),2.);
 {vec3 k=p-vec3(1.55,0,-3.9);ek(h,el(k-vec3(.1,.12,.9),vec3(.12,.115,.13)),13.);}return h;}
#elif ORT==4
#define NL 4
const vec4 PL[4]=vec4[4](vec4(-1.75,1.25,-3.1,.6),vec4(0,4.55,-2.2,.8),vec4(2.2,3.9,-5.6,.6),vec4(-.4,.6,-6.,1.));const vec3 PC[4]=vec3[4](vec3(6.5,2.1,.5),vec3(5.,3.6,2.1)*1.5,vec3(1.0,1.9,2.3)*1.1,vec3(2.2,.8,.25)*.9);
const vec3 GD=vec3(-.42,.78,.40),GC=vec3(3.6,2.9,2.1),GU=vec3(.12,.15,.19),GA=vec3(.30,.28,.26),SIS=vec3(.12,.105,.10),AY=vec3(.28,.31,.38);const float SY=.010,HUZ=1.5,ISL=.50;
H map(vec3 p){H h=H(9.,0.);{vec2 u=p.xz/vec2(1.3,1.3),f=fract(u);vec2 e=min(f,1.-f)*1.3;float m=min(e.x,e.y);float d=p.y+.012-.012*ss(0.,.02,m);vec2 w=fract(p.xz*7.)-.5;w=R2(.785)*w;d-=.006*ss(.5,.3,length(w*vec2(1.,3.)));ek(h,d*.9,7.2);}
 {float z=p.z+7.;float d=z;if(d<.4){vec2 o=org(p.xy,vec2(.42,.19),.028);d-=.030*o.x*(.7+.5*o.y)+.012*f2(p*9.);}ek(h,d*.8,16.);}
 /* pencere bandı */{vec3 q=p-vec3(0,5.1,-7.);ek(h,max(bx(q,vec3(3.6,.78,.12),.02),-bx(vec3(mod(q.x+.6,1.2)-.6,q.y,q.z),vec3(.50,.62,.4),0.)),7.);ek(h,bx(q,vec3(3.5,.7,.05),0.),20.5);vec3 k=q;k.x=mod(k.x+.2,.4)-.2;ek(h,max(bx(k,vec3(.02,.7,.08),0.),abs(q.x)-3.5),7.);ek(h,bx(vec3(q.x,abs(q.y)-.22,q.z),vec3(3.5,.02,.08),0.),7.);}
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;for(int j=0;j<2;j++){vec3 q=p-vec3(s*2.95,0,j==0?-1.4:-5.6);float d=min(bx(q-vec3(0,4,0),vec3(.17,4.,.035),0.),min(bx(q-vec3(-.17,4,0),vec3(.03,4.,.15),0.),bx(q-vec3(.17,4,0),vec3(.03,4.,.15),0.)));ek(h,d-.006,7.);vec3 r=vec3(q.x,mod(q.y,.5)-.25,abs(q.z)-.05);ek(h,length(vec3(abs(r.x)-.09,r.yz))-.024,7.);ek(h,bx(q-vec3(0,.08,0),vec3(.3,.08,.25),.01),7.);}}
 for(int j=0;j<2;j++){float z=j==0?-1.4:-5.6;vec3 q=p-vec3(0,6.55,z);ek(h,min(bx(vec3(q.x,abs(q.y)-.22,q.z),vec3(4,.035,.14),0.),bx(q,vec3(4,.22,.03),0.)),7.);}
 /* kazan */{vec3 q=p-vec3(-2.25,0,-4.9);float l=length(q.xz);if(l<1.9){float d=l-1.05;d=max(d,q.y-3.1);d=min(d,el(q-vec3(0,3.1,0),vec3(1.05,.55,1.05)));ek(h,d*.9-.006*f2(q*6.),18.);for(int i=0;i<4;i++){float y=.35+float(i)*.88;ek(h,max(abs(l-1.07)-.045,abs(q.y-y)-.07),7.);float a=atan(q.z,q.x),n=22.;a=(fract(a/(2.*PI)*n)-.5)*2.*PI/n;ek(h,length(vec3(l-1.115,q.y-y,a*1.1))-.027,7.);}
   vec3 k=q-vec3(.42,1.15,.98);k.xz=R2(.38)*k.xz;ek(h,bx(k,vec3(.44,.36,.09),.04),7.);ek(h,bx(k-vec3(0,0,.07),vec3(.32,.24,.04),.02),9.5);vec3 g=k-vec3(0,0,.13);g.x-=clamp(floor(g.x/.105+.5),-3.,3.)*.105;ek(h,bx(g,vec3(.018,.26,.016),.004),7.);vec3 m=q-vec3(.35,2.2,1.02);ek(h,max(length(m.xy)-.19,abs(m.z)-.06)-.01,8.);ek(h,max(length(m.xy)-.15,abs(m.z-.055)-.01),13.);ek(h,cap(m,vec3(0,0,.075),vec3(.07,.09,.075),.01,.006),7.);}else ek(h,l-1.5,18.);ek(h,cap(q,vec3(.25,3.4,0),vec3(.25,8,0),.24,.24),18.);}
 /* çarklar */ek(h,disl(p-vec3(1.55,3.15,-6.55),1.08,20.,.10)*.7,7.6);{vec3 q=p-vec3(.10,3.98,-6.50);q.xy=R2(.2)*q.xy;ek(h,disl(q,.60,12.,.09)*.7,8.2);}{vec3 q=p-vec3(2.35,1.62,-6.45);q.xy=R2(.1)*q.xy;ek(h,disl(q,.66,13.,.09)*.7,18.);}{vec3 q=p-vec3(.72,1.75,-6.5);ek(h,disl(q,.42,9.,.08)*.7,8.2);}
 /* borular */for(int i=0;i<3;i++){float y=6.05-.34*float(i),r=i==1?.15:.10;vec3 q=p-vec3(0,y,-6.55+.1*float(i));ek(h,length(q.yz)-r,i==1?18.:i==0?7.:18.3);q.x=mod(q.x+.9,1.8)-.9;ek(h,max(length(q.yz)-r-.04,abs(q.x)-.05),7.);}ek(h,length(p.xz-vec2(2.72,-6.3))-.12,18.);{vec3 q=p-vec3(2.72,1.1,-6.1);ek(h,length(vec2(length(q.xy)-.20,q.z))-.026,14.7);ek(h,min(cap(q,vec3(-.2,0,0),vec3(.2,0,0),.016,.016),cap(q,vec3(0,-.2,0),vec3(0,.2,0),.016,.016)),14.7);ek(h,cap(q,vec3(0),vec3(0,0,-.2),.03,.03),7.);}
 /* lamba, sandık, varil, zincir */{vec3 q=p-vec3(0,4.75,-2.4);float l=length(q.xz);ek(h,max(abs(l-.38+q.y*.95)-.018,abs(q.y-.14)-.16)*.7,7.7);ek(h,length(q-vec3(0,.02,0))-.12,20.8);ek(h,cap(q,vec3(0,.28,0),vec3(0,4,0),.012,.012),7.);}
 {vec3 q=p-vec3(1.95,.38,-3.2);q.xz=R2(.3)*q.xz;ek(h,bx(q,vec3(.40,.38,.38),.02)-.012*ss(.02,.05,abs(fract(q.y*4.)-.5)),6.);vec3 b=abs(q)-vec3(.37,.35,.35);ek(h,max(min(min(bx(b,vec3(.05,.5,.05),.0),bx(b,vec3(.5,.05,.05),.0)),bx(b,vec3(.05,.05,.5),0.)),bx(q,vec3(.42,.40,.40),.0)),6.3);q=p-vec3(2.35,.45,-1.9);float l=length(q.xz);ek(h,max(l-.31,abs(q.y)-.45)-.01-.012*cos(clamp(abs(q.y)-.15,-.05,.05)*60.),14.75);}
 ek(h,zin(p,vec2(.95,0),-4.2,4.3,8.),7.);{vec3 q=p-vec3(.95,4.1,-4.2);ek(h,max(length(vec2(length(q.xy)-.12,q.z))-.03,-(q.x+q.y*.3+.05)*1.),7.);}return h;}
#elif ORT==5
#define NL 3
const vec4 PL[3]=vec4[3](vec4(-1.1,1.25,-4.9,.7),vec4(-.2,1.2,-4.7,.7),vec4(1.55,1.5,-1.2,.4));const vec3 PC[3]=vec3[3](vec3(4.6,1.9,.5)*.9,vec3(4.6,1.9,.5)*.5,vec3(3.,1.3,.4)*.8);
const vec3 GD=vec3(-.46,.52,.44),GC=vec3(1.9,2.8,4.6),GU=vec3(.012,.035,.13),GA=vec3(.16,.34,.62),SIS=vec3(.10,.19,.34),AY=vec3(.26,.38,.66);const float SY=.010,HUZ=.4,ISL=0.;
float cam(vec3 p,vec3 b,float H_,inout H h){vec3 q=p-b;float l=length(q.xz);if(l>H_*.42+.4){ek(h,l-H_*.42,4.2);return 0.;}ek(h,max(l-H_*.034*(1.05-clamp(q.y/H_,0.,1.)),q.y-H_*1.02)*.9,3.);float d=9.,k=9.;float t=q.y/H_;float n=7.;float a=atan(q.z,q.x);for(int i=0;i<2;i++){float f=(t-.12)/.88*n,j=clamp(floor(f)+float(i),0.,n);float y0=(.12+.88*j/n)*H_;float r=H_*.31*(1.-j/(n+.35));float yy=q.y-y0;float dal=.72+.28*abs(sin(a*(3.+mod(j,3.))+j*1.9));float rr=r*dal;float e=(l*.55+yy*.83)-rr*.55;e=max(e,-(yy+.18*l+.06*r));if(e<.25)e-=.07*(fb(vec3(q.xz*6.,q.y*9.))-.3)+.05*(.5-vor(q*9.).x);d=min(d,e);}d*=.62;ek(h,d,4.2);return 0.;}
H map(vec3 p){float y=yer0(p*.8)*1.5+.35*ss(1.2,3.6,abs(p.x))+.12*sin(p.x*1.1+p.z*.6)-.10*ss(.9,.3,abs(p.x-.3*sin(p.z*.6)));if(p.y<y+.2)y+=.018*fb(p*9.)+.05*f2(p*2.3);H h=H((p.y-y)*.75,11.);
 cam(p,vec3(-2.75,.2,-1.6),4.8,h);cam(p,vec3(2.85,.2,-2.4),5.4,h);cam(p,vec3(-3.9,.2,-6.),6.2,h);cam(p,vec3(1.95,.1,-8.4),5.4,h);cam(p,vec3(3.9,.2,-7.4),6.4,h);cam(p,vec3(-1.9,.1,-11.5),5.6,h);{vec3 q=p;q.x=mod(q.x+1.5,3.)-1.5;cam(q,vec3(0,0,-16.+sin(floor((p.x+1.5)/3.)*2.)),6.2,h);}
 /* kulübe */{vec3 q=p-vec3(-.75,.05,-6.7);q.xz=R2(.30)*q.xz;float bb=bx(q-vec3(0,1.4,0),vec3(1.9,1.8,1.6),0.);if(bb>.3)ek(h,bb,6.);else{vec3 b=vec3(1.15,.80,.95);float yy=mod(q.y,.20)-.10;float g=.11;float dz=length(vec2(yy,abs(q.z)-b.z))-g,dx=length(vec2(yy,abs(q.x)-b.x))-g;dz=max(dz,abs(q.x)-b.x-.18);dx=max(dx,abs(q.z)-b.z-.18);float t=max(min(dz,dx),q.y-1.6);t=min(t,bx(q-vec3(0,.8,0),b,0.));t-=.012*fb(q*vec3(4.,14.,4.));vec3 a=q-vec3(0,1.6,0);t=min(t,max(max(abs(a.x)*.62+a.y*.78-b.x*.62,abs(a.z)-b.z),-a.y));ek(h,t*.85,6.);
   for(int i=0;i<2;i++){vec3 z=q-vec3(i==0?-.52:.10,.98,b.z+.08);float w=i==0?.24:.0;if(i==1)break;ek(h,max(bx(z,vec3(.30,.30,.07),.02),-bx(z,vec3(.24,.24,.3),0.)),6.4);ek(h,bx(z,vec3(.25,.25,.03),0.),20.);ek(h,min(bx(z,vec3(.02,.25,.05),0.),bx(z,vec3(.25,.02,.05),0.)),6.4);ek(h,el(z-vec3(0,-.27,.07),vec3(.32,.06,.09)),11.);}
   vec3 k=q-vec3(.48,.72,b.z+.08);ek(h,max(bx(k,vec3(.33,.70,.07),.02),-bx(k,vec3(.26,.63,.3),0.)),6.4);ek(h,bx(k,vec3(.26,.63,.03),0.)-.01*abs(sin(k.x*25.)),6.4);ek(h,length(k-vec3(.17,-.02,.06))-.03,8.);ek(h,bx(k-vec3(0,.36,.03),vec3(.11,.12,.01),0.),20.);
   float d=abs(a.x)*.62+a.y*.78-b.x*.62-.13;float r=max(max(d,-(d+.10)),abs(a.z)-b.z-.34);ek(h,r,6.4);float kr=d-.10-.10*f2(vec3(q.x*2.,1.,q.z*2.))+.05;kr=max(max(kr,-(kr+.26)),abs(a.z)-b.z-.37-.05*sin(a.x*9.));kr=max(kr,-(a.y+.30));ek(h,(kr-.03)*.7,11.);
   if(a.y<.1){float i=floor(q.x/.13+.5);}ek(h,mlz(q,q.xy,5.,bx(q-vec3(.62,2.2,-.1),vec3(.18,.62,.18),.02)),1.);ek(h,el(q-vec3(.62,2.84,-.1),vec3(.25,.11,.25)),11.);
   vec3 b3=q-vec3(1.15,.0,1.35);}}
 /* fener direği, kaya, buz */{vec3 q=p-vec3(1.62,0,-1.35);ek(h,cap(q,vec3(0,0,0),vec3(0,1.75,0),.05,.04)-.012*f2(q*vec3(8,3,8)),6.);ek(h,cap(q,vec3(0,1.7,0),vec3(-.30,1.78,0),.03,.025),6.);ek(h,el(q-vec3(0,1.80,0),vec3(.10,.06,.10)),11.);vec3 k=q-vec3(-.27,1.50,0);ek(h,bx(k,vec3(.065,.09,.065),.01),20.);ek(h,min(bx(k-vec3(0,.11,0),vec3(.09,.02,.09),.01),bx(k-vec3(0,-.10,0),vec3(.08,.015,.08),.0)),7.);vec3 e=abs(k);ek(h,bx(vec3(e.x-.068,k.y,e.z-.068),vec3(.009,.1,.009),0.),7.);ek(h,cap(k,vec3(0,.12,0),vec3(-.0,.25,0),.008,.008),7.);}
 for(int i=0;i<3;i++){vec3 c=i==0?vec3(-1.85,.1,-.1):i==1?vec3(2.1,.15,.0):vec3(-1.35,.05,-3.4);vec3 r=i==0?vec3(.46,.34,.4):i==1?vec3(.4,.30,.36):vec3(.4,.3,.35);float d=tas(p,c,r,float(i)*3.);ek(h,d,2.);ek(h,(max(d-.045,-(p.y-c.y-r.y*.35-.06*sin(p.x*9.)))-.01)*.8,11.);}
 for(int i=0;i<5;i++){float f=float(i);vec3 q=p-vec3(-2.05+.17*f-.02*f*f,.1,.65+.12*sin(f*4.));q.xy=R2((h1(f+2.)-.5)*.7)*q.xy;q.yz=R2((h1(f+5.)-.5)*.5)*q.yz;float H_=.28+.38*h1(f+1.);float a=atan(q.z,q.x);float an=mod(a+.52,1.047)-.52;float l=length(q.xz)*cos(an);ek(h,max(l-.075*(1.-.0*q.y),(l*1.6+q.y)-H_)*.8,24.);}
 {float d=p.y-(2.2+5.5*fb(vec3(p.x*.12,2.,p.z*.08)))*ss(-22.,-33.,p.z);ek(h,d*.5,2.5);}return h;}
#elif ORT==6
#define NL 4
const vec4 PL[4]=vec4[4](vec4(0,3.6,-6.6,.8),vec4(-1.9,1.45,-2.2,.5),vec4(1.9,1.45,-2.2,.5),vec4(0,2.4,-6.,1.));const vec3 PC[4]=vec3[4](vec3(4.6,2.5,.6)*1.1,vec3(4.6,1.9,.45),vec3(4.6,1.9,.45),vec3(2.4,1.5,.5));
const vec3 GD=vec3(-.52,.70,.36),GC=vec3(5.8,4.5,2.7),GU=vec3(.16,.40,.50),GA=vec3(.80,.86,.62),SIS=vec3(.26,.36,.27),AY=vec3(.34,.48,.46);const float SY=.011,HUZ=1.0,ISL=0.;
float bitki(vec3 p){return 0.;}
H map(vec3 p){float y=yer0(p)*.5;H h=H((p.y-y)*.8,5.);if(p.y<y+.12){float yl=ss(1.3,1.1,abs(p.x));vec2 o=org(p.xz,vec2(.72,.62),.07);h.d-=yl*.026*o.x*(.6+.6*o.y)+.03*(fb(p*6.)-.5);if(yl*o.x>.25)h.id=25.4;}
 /* basamaklar */{float z=-(p.z+3.0);float s=.42,b=.235;float i=clamp(floor(z/s),0.,6.);float d=9.;for(int k=0;k<2;k++){float j=clamp(i+float(k),0.,6.);vec3 q=p-vec3(0,(j+.5)*b,-3.0-(j)*s-2.5);float w=2.15-.02*j;float e=bx(q-vec3(0,-b*j*.5,0),vec3(w,b*.5+b*j*.5,2.5),.02);vec2 o=org(vec2(p.x+j*.37,.1),vec2(.85,9.),.03);d=min(d,e+.02*(1.-o.x)-.015*f2(p*6.)+.03*ss(.45,.75,ns(p*3.+j)));}ek(h,d*.8,25.);}
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;ek(h,duv(p,p.xy+p.zz,vec2(.62,.40),bx(p-vec3(s*2.45,.75,-4.5),vec3(.32,.95,1.8),.03))*.75,25.);/* kaplan başlıklı kaide */vec3 q=p-vec3(s*1.95,0,-2.35);ek(h,bx(q-vec3(0,.40,0),vec3(.27,.40,.27),.03)-.015*f2(q*7.)+.018*ss(.02,.0,abs(b2(q.xy-vec2(0,.42),vec2(.17,.24)))),25.);ek(h,bx(q-vec3(0,.84,0),vec3(.33,.05,.33),.02),25.);float l=length(q.xz);ek(h,max(abs(l-.20-.10*(q.y-.9))-.03,abs(q.y-1.02)-.13),8.);vec3 f=q-vec3(0,1.12,0);f.x+=.05*sin(f.y*11.+s)*f.y*2.;ek(h,(length(vec3(f.x,(f.y-.17)*.45,f.z))-.17*(1.-ss(0.,.62,f.y)*.85))*.6,9.);}
 /* gövde */vec3 q=p-vec3(0,1.65,-7.6);{float d=bx(q-vec3(0,2.3,-1.4),vec3(2.85,2.35,1.6),.02);float k=bx(q-vec3(0,1.40,.2),vec3(.94,1.45,.55),0.);ek(h,max(duv(p,p.xy,vec2(.74,.46),d),-k)*.75,25.);}
 for(int i=0;i<4;i++){float f=float(i);ek(h,duv(p,p.xy+f*.3,vec2(.8,.6),bx(q-vec3(0,4.75+f*.52,-1.5),vec3(3.05-.55*f,.27,1.75-.3*f),.03))*.75,25.);ek(h,bx(q-vec3(0,5.02+f*.52,-1.5),vec3(3.12-.55*f,.05,1.82-.3*f),.02)-.015*f2(p*5.),25.);}
 {/* friz */vec3 u=q-vec3(0,3.55,.22);ek(h,bx(u,vec3(1.75,.30,.12),.02),25.);float x=mod(u.x+.29,.58)-.29;float r=length(vec2(x,u.y));if(abs(u.x)<1.7)ek(h,max(min(abs(r-.19)-.028,min(abs(r-.10)-.022,.2)),abs(u.z-.13)-.035)*.8,8.);}
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 k=q-vec3(s*1.55,0,.55);float l=length(k.xz);if(l<1.){float a=atan(k.z,k.x);float r=.29+.012*cos(a*14.);ek(h,max(l-r+.02*ss(.05,.0,abs(fract(k.y/.78)-.5)*.78-.0)*1.-.015*f2(p*6.),abs(k.y-1.95)-1.95)*.75,25.);ek(h,bx(k-vec3(0,.14,0),vec3(.42,.14,.42),.03)-.012*f2(p*7.),25.);ek(h,bx(k-vec3(0,3.80,0),vec3(.43,.15,.43),.03),25.);ek(h,max(abs(l-.31)-.03,min(abs(k.y-.42),abs(k.y-3.45))-.05),8.);}else ek(h,l-.6,25.);
  ek(h,bx(q-vec3(s*1.04,1.45,.26),vec3(.12,1.52,.13),.02)-.012*f2(p*7.),25.);}ek(h,bx(q-vec3(0,3.02,.26),vec3(1.22,.14,.15),.02),25.);
 {/* altın kapı */vec3 k=q-vec3(0,1.42,-.10);float d=bx(k,vec3(.92,1.45,.06),.01);float x=abs(k.x)-.46;vec2 g=vec2(x,mod(k.y+.36,.72)-.36);float r=length(g);float kb=max(max(-(abs(abs(b2(g,vec2(.34,.27)))-.015)-.012),0.)*.0,0.);d-=.022*ss(.03,.0,abs(b2(g,vec2(.36,.28))))+.030*ss(.03,.0,abs(r-.17))+.05*ss(.10,.02,r);d+=.05*ss(.02,.0,abs(k.x));ek(h,d*.7,8.);vec3 u=k-vec3(0,.25,.10);float R=length(u.xy);float a=atan(u.y,u.x);float gn=max(R-.30-.10*ss(0.,1.,cos(a*12.)),abs(u.z)-.05)-.01;ek(h,gn*.7,8.);ek(h,el(u-vec3(0,0,.05),vec3(.17,.17,.06)),20.6);}
 /* sarmaşık ve orman */for(int i=0;i<2;i++){float s=i==0?-1.:1.;float dl=9.;vec3 k=p-vec3(s*2.55,0,-6.75);float x=k.x+.10*sin(p.y*1.5+s);float a=ns(vec3(p.x*3.,1.,s))*2.5;if(abs(x)<.8&&p.y>1.8+a*.6){dl=max(abs(x)-.46-.16*sin(p.y*2.3),abs(k.z)-.05);if(dl<.4)dl-=(.55-vor(p*vec3(8.,6.,8.)).x)*.22;ek(h,dl*.55,4.);}}
 ek(h,agac(p,vec3(-3.05,0,-1.6),.36,8.,.35),3.);ek(h,agac(p,vec3(3.15,0,-2.0),.40,8.,-.35),3.);ek(h,cap(p,vec3(-2.6,3.3,-1.6),vec3(-1.2,4.7,-1.9),.11,.03),3.);ek(h,cap(p,vec3(2.7,3.3,-2.),vec3(1.3,4.9,-2.3),.11,.03),3.);ek(h,yap(p,vec3(-1.95,5.5,-1.9),vec3(1.55,.90,1.),9.),4.);ek(h,yap(p,vec3(2.1,5.6,-2.4),vec3(1.6,.95,1.1),9.),4.);
 ek(h,yap(p,vec3(-3.4,1.6,-5.6),vec3(.9,1.5,.8),8.),4.);ek(h,yap(p,vec3(3.4,1.7,-6.),vec3(.9,1.6,.8),8.),4.);ek(h,yap(p,vec3(0,5.5,-14.),vec3(8.,3.,1.6),5.),4.);ek(h,yap(p,vec3(-2.3,.25,-1.1),vec3(.45,.36,.4),10.),4.);ek(h,yap(p,vec3(2.35,.25,-1.2),vec3(.5,.4,.4),10.),4.);
 ek(h,tas(p,vec3(1.75,.0,.1),vec3(.34,.22,.3),2.),25.);ek(h,tas(p,vec3(-1.7,.0,.25),vec3(.30,.20,.28),6.),25.);
 float ka=ss(1.15,1.5,abs(p.x));if(p.y<y+.5&&ka>0.&&p.z>-3.4)ek(h,ot(p,y,.30*ka*(.5+f2(p*1.7)),.08),21.);return h;}
#else
#define NL 4
const vec4 PL[4]=vec4[4](vec4(-1.62,2.05,-3.0,.5),vec4(1.62,2.05,-3.0,.5),vec4(0,2.6,-9.6,.9),vec4(-.9,5.5,-9.,2.));const vec3 PC[4]=vec3[4](vec3(4.6,1.8,.45),vec3(4.6,1.8,.45),vec3(4.4,2.0,.6)*1.1,vec3(.5,.6,1.3)*.9);
const vec3 GD=vec3(-.42,.60,.38),GC=vec3(1.35,1.75,3.6),GU=vec3(.012,.018,.075),GA=vec3(.18,.18,.42),SIS=vec3(.085,.095,.22),AY=vec3(.19,.23,.48);const float SY=.013,HUZ=.5,ISL=.30;
float kul(vec3 p,vec3 b,float r,float H_,inout H h){vec3 q=p-b;float l=length(q.xz);if(l>r*1.6+.4){ek(h,max(l-r*1.4,q.y-H_-r*4.6),1.);return 0.;}float a=atan(q.x,q.z);vec2 u=vec2(a*r,q.y);float rr=r*(1.+.10*exp(-q.y*1.6));float d=max(duv(q,u,vec2(.52,.30),l-rr),q.y-H_);ek(h,d*.75,1.);
 float y=q.y-H_;float t=max(l-r*1.20,abs(y-.32)-.32);t=min(t,max(l-r-(y+.45)*r*.45,abs(y+.22)-.23));ek(h,duv(q,u,vec2(.34,.22),t)*.75,1.);float n=10.,an=(fract(a/(2.*PI)*n)-.5)*2.*PI/n;ek(h,bx(vec3(l*sin(an),y-.82,l*cos(an)-r*1.10),vec3(r*.20,.20,r*.12),.02),1.);
 float c=(l*.955+(y-.62)*.29)-r*1.0;float kat=fract((y)*4.2);if(c<.2)c+=.028*kat-.012*ss(.04,.0,abs(fract(a/(2.*PI)*26.+floor(y*4.2)*.5)-.5)*.5)*0.-.01*f2(q*9.);c=max(c,-(y-.62));ek(h,c*.8,12.5);ek(h,cap(q,vec3(0,H_+.62+r*3.3,0),vec3(0,H_+.62+r*3.3+.7,0),.025,.015),8.);{vec3 f=q-vec3(.30,H_+.62+r*3.3+.55,0);f.z+=.05*sin(f.x*9.);ek(h,max(b2(f.xy,vec2(.28,.13*(1.-.5*ss(-.28,.28,f.x)))),abs(f.z)-.006)*.7,15.);}
 for(int i=0;i<3;i++){float f=float(i);float wa=(f-1.)*.55-atan(b.x,-b.z+7.)*.0;float wy=H_*(.36+.20*f);vec3 w=vec3((a-wa)*r,q.y-wy,l-r);float o=max(b2(w.xy-vec2(0,-.05),vec2(.075,.15)),-9.);o=min(o,length(w.xy-vec2(0,.10))-.075);ek(h,max(abs(o)-.035,abs(w.z)-.07),1.5);ek(h,max(o,abs(w.z)-.035),20.);}return 0.;}
H map(vec3 p){float y=yer0(p)*.5+.25*ss(1.8,4.,abs(p.x));H h=H((p.y-y)*.8,5.);if(p.y<y+.12){float yl=ss(1.35,1.15,abs(p.x));vec2 m=moloz(p.xz*vec2(1.,.8),2.3);h.d-=yl*.028*m.x*(.6+m.y)+.03*(fb(p*6.)-.5);if(yl*m.x>.3)h.id=17.;}
 kul(p,vec3(-2.45,0,-10.8),.92,5.1,h);kul(p,vec3(2.55,0,-11.2),.96,5.9,h);kul(p,vec3(.15,0,-15.),1.25,7.9,h);kul(p,vec3(-4.9,0,-14.),.9,5.2,h);kul(p,vec3(5.0,0,-14.5),.9,5.6,h);
 {vec3 q=p-vec3(0,0,-11.4);vec2 a=vec2(p.x,max(p.y-1.55,0.));float ke=length(a)-.92;float d=bx(q-vec3(0,2.1,0),vec3(2.3,2.15,.5),.02);ek(h,max(duv(p,p.xy,vec2(.62,.34),d),-max(ke,-(q.z-.1)))*.75,1.);ek(h,bx(vec3(mod(p.x+.27,.54)-.27,p.y-4.42,q.z-.36),vec3(.16,.20,.13),.02)+max(0.,abs(p.x)-2.),1.);ek(h,bx(q-vec3(0,4.05,.5),vec3(2.2,.07,.10),.02),1.5);
  float l=length(a);float yy=p.y>1.55?atan(p.y-1.55,p.x)*1.05:p.y;float f=fract(yy/.28),e=min(f,1.-f)*.28;float k=max(abs((p.y>1.55?l:abs(p.x))-1.05)-.15,max(abs(q.z-.52)-.12,-p.y));ek(h,(k+.03*(1.-ss(0.,.03,e))-.012*f2(p*8.))*.75,1.5);
  ek(h,max(bx(q-vec3(0,1.2,.22),vec3(.95,1.4,.05),.0),ke)-.010*abs(sin(p.x*17.)),6.);for(int i=0;i<3;i++)ek(h,max(bx(q-vec3(0,.45+.72*float(i),.30),vec3(.95,.05,.02),.0),ke),7.);ek(h,max(bx(vec3(abs(p.x)-.0,p.y-1.2,q.z-.29),vec3(.02,1.4,.03),0.),ke),19.);for(int i=0;i<2;i++){vec3 g=q-vec3(i==0?-.18:.18,1.05,.33);ek(h,length(vec2(length(g.xy)-.09,g.z))-.018,8.);}
  for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 b=q-vec3(s*1.55,2.65,.56);b.z-=.04*sin(b.x*9.)+.03*sin(b.y*2.);float w=.24;ek(h,max(max(abs(b.x)-w,abs(b.y)-.85),abs(b.z)-.012)*.7+max(0.,-(b.y+.60)-.25+abs(b.x)*1.)*.6,15.);ek(h,cap(b,vec3(-.32,.86,.02),vec3(.32,.86,.02),.025,.025),8.);}}
 /* ön duvarlar */for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 q=p-vec3(s*2.75,0,-3.5);ek(h,duv(p,p.xy+p.zz,vec2(.50,.28),bx(q-vec3(0,.55,0),vec3(1.05,.55,.24),.03))*.75,1.);vec3 k=q-vec3(0,1.24,0);k.x=mod(k.x+.24,.48)-.24;ek(h,max(bx(k,vec3(.14,.17,.24),.03),abs(q.x)-1.)-.01*f2(p*8.),1.);vec3 z=p-vec3(s*1.62,0,-3.45);ek(h,duv(p,p.xy+p.zz,vec2(.36,.28),bx(z-vec3(0,.78,0),vec3(.27,.80,.27),.03))*.75,1.);ek(h,bx(z-vec3(0,1.60,0),vec3(.34,.06,.34),.02),1.5);float l=length(z.xz);ek(h,max(abs(l-.17-.15*(z.y-1.7))-.025,abs(z.y-1.75)-.12),7.);vec3 f=z-vec3(0,1.82,0);f.x+=.04*sin(f.y*12.+s)*f.y*2.;ek(h,(length(vec3(f.x,(f.y-.15)*.45,f.z))-.14*(1.-ss(0.,.52,f.y)*.85))*.6,9.);}
 /* kuru ağaç, kayalar */for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 b=vec3(s*2.85,0,-1.0-s*.3);ek(h,agac(p,b,.22,4.6,-s*.8),3.);vec3 q=p-b;q.x*=s;if(length(q-vec3(-.6,3.6,0))<2.4){float d=cap(q,vec3(-.25,2.4,0),vec3(-1.15,3.6,.1),.10,.045);d=min(d,cap(q,vec3(-.35,3.2,0),vec3(-.9,4.7,.1),.08,.03));d=min(d,cap(q,vec3(-1.15,3.6,.1),vec3(-1.45,4.5,.0),.045,.012));d=min(d,cap(q,vec3(-1.0,3.4,.1),vec3(-1.75,3.7,.2),.040,.010));d=min(d,cap(q,vec3(-.9,4.7,.1),vec3(-1.3,5.3,.1),.03,.008));d=min(d,cap(q,vec3(-.6,3.9,.05),vec3(-.2,5.1,.0),.05,.012));ek(h,d-.02*fb(p*8.),3.);}}
 ek(h,tas(p,vec3(-1.8,.0,.1),vec3(.36,.26,.3),2.),2.);ek(h,tas(p,vec3(1.85,.05,.2),vec3(.40,.28,.34),5.),2.);ek(h,tas(p,vec3(-2.2,.1,-7.),vec3(.7,.4,.5),7.),2.);ek(h,yap(p,vec3(2.1,.2,-7.2),vec3(.7,.45,.5),9.),4.);ek(h,yap(p,vec3(-1.75,.2,-8.8),vec3(.5,.35,.4),9.),4.);
 float ka=ss(1.2,1.6,abs(p.x));if(p.y<y+.5&&ka>0.&&p.z>-7.)ek(h,ot(p,y,.24*ka*(.4+f2(p*1.7)),.08),21.);{float d=p.y-(1.5+5.*fb(vec3(p.x*.12,5.,p.z*.08)))*ss(-22.,-33.,p.z);ek(h,d*.5,2.5);}return h;}
#endif
vec3 nor(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*map(p+k.xyy*e).d+k.yyx*map(p+k.yyx*e).d+k.yxy*map(p+k.yxy*e).d+k.xxx*map(p+k.xxx*e).d+vec3(0,1e-6,0));}
/* malzeme: renk, pürüz, metal, geçirgenlik, ışıma */
struct M{vec3 c;float ru;float me;float ge;vec3 is;float kab;};
M mal(vec3 p,vec3 n,float id){M m=M(vec3(.5),.85,0.,0.,vec3(0),0.);float f=fb(p*2.3),g=fb(p*11.);float yos=ss(.35,.75,n.y*.6+f*.75);
 #if ORT==0
 const vec3 Y1=vec3(.045,.17,.10),Y2=vec3(.16,.42,.20),T=vec3(.10,.115,.06),KB=vec3(.21,.16,.115);const float YS=.95;
 #elif ORT==1
 const vec3 Y1=vec3(.13,.17,.04),Y2=vec3(.48,.40,.10),T=vec3(.27,.17,.09),KB=vec3(.28,.18,.11);const float YS=.25;
 #elif ORT==2
 const vec3 Y1=vec3(.045,.16,.03),Y2=vec3(.34,.52,.09),T=vec3(.17,.20,.075),KB=vec3(.30,.21,.14);const float YS=.95;
 #elif ORT==6
 const vec3 Y1=vec3(.045,.15,.03),Y2=vec3(.36,.52,.10),T=vec3(.17,.18,.075),KB=vec3(.30,.22,.14);const float YS=1.;
 #elif ORT==5
 const vec3 Y1=vec3(.03,.10,.075),Y2=vec3(.10,.24,.17),T=vec3(.2),KB=vec3(.20,.14,.11);const float YS=0.;
 #else
 const vec3 Y1=vec3(.05,.085,.05),Y2=vec3(.15,.20,.10),T=vec3(.13,.125,.12),KB=vec3(.16,.13,.13);const float YS=.35;
 #endif
 int i=int(floor(id+.001));float fr=id-floor(id+.001);
 if(i==1){vec3 a=ORT==3?vec3(.34,.30,.27):ORT==7?vec3(.32,.33,.39):vec3(.44,.38,.32);float r=h3(floor(p*vec3(1.35,2.4,1.35)+.5));m.c=a*(.62+.55*g)*(.80+.40*r);if(fr>.3)m.c*=1.22;m.c=mix(m.c,a*vec3(.55,.60,.50),ss(.52,.72,f)*.6);m.c=mix(m.c,Y1*1.5,yos*YS*.8);m.ru=.80;m.kab=.35;}
 else if(i==2){m.c=(ORT==5?vec3(.24,.27,.33):ORT==2?vec3(.40,.36,.30):vec3(.30,.29,.30))*(.55+.75*g);m.c=mix(m.c,m.c*vec3(.55,.52,.50),ss(.4,.7,fb(p*vec3(1.4,4.,1.4)))*.7);m.c=mix(m.c,mix(Y1,Y2,g*.6),yos*YS);if(fr>.3){m.c=ORT==5?mix(vec3(.30,.38,.52),vec3(.88,.93,1.),ss(.35,.55,n.y+f*.4)):vec3(.10,.11,.17);}m.ru=.85;m.kab=.6;}
 else if(i==25){m.c=(ORT==6?vec3(.50,.46,.34):ORT==1?vec3(.42,.35,.29):vec3(.34,.35,.32))*(.55+.70*g);float r=h3(floor(p*vec3(1.4,2.2,1.4)));m.c*=.82+.36*r;m.c=mix(m.c,m.c*vec3(.45,.50,.40),ss(.5,.7,f)*.65);float y2=ss(.42,.72,n.y*.42+fb(p*3.1+4.)*.85);m.c=mix(m.c,mix(Y1,Y2,g*.7),y2*YS*(fr>.3?.38:.85));m.ru=.85;m.kab=.5;}
 else if(i==3){float s=fb(vec3(p.x*9.,p.y*2.,p.z*9.));m.c=KB*(.35+1.35*s);m.c=mix(m.c,mix(Y1,Y2,g*.5),ss(.55,.80,fb(p*1.7+2.)+.18*n.y+.12*ss(2.,0.,p.y))*YS*.9);m.ru=.9;m.kab=.8;}
 else if(i==4){float k=vor(p*(fr>.15&&fr<.3?9.:8.)).x;m.c=mix(Y2,Y1,ss(.15,.75,k))*(.75+.6*f2(p*1.1));if(ORT==1)m.c=mix(m.c,vec3(.58,.20,.05),ss(.5,.7,f2(p*2.))*.7);m.ge=.65;m.ru=.55;if(fr>.4){m.c=mix(vec3(.10,.30,.06),vec3(.25,.48,.12),g);m.ge=.3;m.ru=.35;}
   if(ORT==5){float kr=ss(.05,.42,n.y+(f2(p*3.)-.5)*.7);m.c=mix(m.c,vec3(.84,.90,.98),kr);m.ge=.3*(1.-kr)+.15;m.ru=.7;}}
 else if(i==5){m.c=T*(.55+1.*g);m.c=mix(m.c,T*vec3(1.5,1.35,1.15),ss(.5,.7,f)*.5);if(ORT==0||ORT==2||ORT==6)m.c=mix(m.c,mix(Y1,Y2,g*.6),ss(.35,.65,fb(p*1.3+6.))*.85);m.ru=.92;m.kab=.7;if(ORT==0)m.ru=.6;}
 else if(i==21){m.c=mix(Y1*1.0,Y2*1.15,ss(.0,.32,p.y))*(.7+.7*h2(floor(p.xz*9.)));m.ge=.6;m.ru=.5;if(ORT==1)m.c=mix(m.c,vec3(.55,.42,.16),.55*h2(floor(p.xz*7.)+3.));}
 else if(i==6){vec3 q=p*vec3(5.,5.,5.);float s=fb(vec3(p.x*3.,p.y*(ORT==5?22.:4.),p.z*3.)+fb(p*3.)*1.5);m.c=mix(vec3(.13,.068,.035),vec3(.40,.235,.12),s);if(fr>.3)m.c*=.65;m.c*=.75+.5*g;m.ru=.65;m.kab=.35;}
 else if(i==7){float pas=ss(.48,.66,fb(p*3.7+2.));m.c=mix(vec3(.20,.20,.215),vec3(.30,.125,.045)*(.6+.8*g),pas*(ORT==4?.55:.45));m.me=1.-pas*.8;m.ru=mix(.38,.85,pas)+.12*g;m.kab=.25;if(fr>.15&&fr<.3){m.c=mix(vec3(.17,.175,.19),vec3(.26,.14,.07),pas*.7);m.ru=.34+.25*g+.3*pas;m.me=.6;}if(fr>.5&&fr<.65)m.c*=1.35;}
 else if(i==8){m.c=vec3(1.,.66,.22)*(.62+.45*g);if(fr>.1)m.c=vec3(.85,.52,.22)*(.6+.5*g);m.c=mix(m.c,vec3(.16,.22,.14),ss(.60,.78,f)*.45);m.me=1.;m.ru=.30+.18*g;m.kab=.15;}
 else if(i==9){float t=clamp((p.y-(ORT==3?2.5:ORT==6?1.1:1.8))*2.2,0.,1.);m.c=vec3(0);m.is=mix(vec3(9.,5.4,1.7),vec3(5.,1.3,.15),t);if(fr>.3)m.is=mix(vec3(6.,1.5,.15),vec3(10.,5.,1.2),fb(p*9.));}
 else if(i==10){m.c=vec3(.02,.13,.15);m.ru=.05;}
 else if(i==11){m.c=vec3(.86,.91,.99)*(.90+.14*g);m.ge=.35;m.ru=.55;m.kab=.18;float k=h3(floor(p*70.));if(k>.985)m.is=vec3(.5,.6,.8)*.9;}
 else if(i==12){if(fr>.3){m.c=mix(vec3(.075,.085,.20),vec3(.17,.18,.34),fb(p*5.));m.ru=.5;m.kab=.2;}else{float s=fb(vec3(p.x*7.,p.y*3.,p.z*30.));m.c=mix(vec3(.20,.115,.050),vec3(.60,.40,.18),s);m.c=mix(m.c,vec3(.20,.24,.08),ss(.58,.76,f)*.6);m.ru=.95;m.kab=.5;}}
 else if(i==13){m.c=vec3(.74,.62,.46)*(.72+.35*g);m.c=mix(m.c,vec3(.42,.30,.20),ss(.52,.72,fb(p*1.9))*.6+.35*ss(1.0,.4,p.y));m.ru=.95;m.kab=.25;}
 else if(i==14){int k=int(floor(fr*100.+.5));if(k==90){m.c=vec3(.95,.55,.72);m.ge=.6;}else if(k==70){m.c=vec3(.55,.05,.035);m.ru=.35;}else if(k==75){m.c=mix(vec3(.06,.20,.28),vec3(.28,.13,.05),ss(.5,.65,fb(p*4.)));m.ru=.45;m.me=.3;}else{vec3 a=k==0||k==5?vec3(.42,.20,.95):k==2||k==6?vec3(.95,.18,.62):k==3?vec3(.55,.25,.95):vec3(.10,.62,.95);float s=ss(.42,.30,vor(p*11.).x);m.c=mix(a*.55,vec3(.9,.95,1.),s*.7);m.is=a*(n.y<-.1?1.9:.42)+s*a*.5;m.ge=.6;m.ru=.3;}}
 else if(i==22){m.c=vec3(.80,.76,.66)*(.7+.4*g);m.ge=.5;m.is=vec3(.06,.10,.12);}
 else if(i==15){m.c=ORT==1?vec3(.80,.70,.54)*(.75+.35*g):mix(vec3(.45,.035,.05),vec3(.60,.07,.08),g);m.ge=.55;m.ru=.9;}
 else if(i==16){float r=h2(floor(p.xy*vec2(2.38,5.26)));m.c=mix(vec3(.27,.095,.055),vec3(.45,.20,.12),r)*(.6+.7*g);m.c=mix(m.c,vec3(.16,.13,.12),ss(.5,.72,f)*.75);m.c=mix(m.c,vec3(.10),ss(1.4,.0,p.y)*.35);m.ru=.88;m.kab=.35;}
 else if(i==17){m.c=(ORT==7?vec3(.30,.31,.37):vec3(.30,.27,.255))*(.55+.7*g);m.c*=.78+.4*h2(floor(p.xz*1.6));m.ru=mix(.28,.85,ss(.35,.55,f));m.kab=.3;}
 else if(i==18){float ye=ss(.56,.74,fb(p*2.9+5.));m.c=mix(vec3(.72,.33,.17)*(.55+.6*g),vec3(.17,.36,.30),ye*.55);m.me=1.-ye*.8;m.ru=.34+.4*ye+.1*g;m.kab=.12;}
 else if(i==19){m.c=vec3(.004);m.ru=1.;}
 else if(i==20){if(fr>.7)m.is=vec3(16.,11.,6.);else if(fr>.55)m.is=vec3(7.,4.2,1.3);else if(fr>.3){m.is=vec3(1.7,1.75,1.8)*(.55+.6*fb(p*2.));}else m.is=mix(vec3(5.2,2.5,.70),vec3(3.0,1.1,.25),f2(p*6.));m.c=vec3(.1);}
 else if(i==23){m.c=vec3(.80,.90,.94)*(.75+.35*ns(vec3(p.x*13.,p.y*.8,2.)));m.is=vec3(.05,.08,.10);m.ge=.6;m.ru=.35;if(fr>.3)m.c=vec3(.92,.97,1.);else m.c=mix(m.c,vec3(.25,.52,.60),ss(.50,.30,ns(vec3(p.x*7.,p.y*.55,1.)))*.8);}
 else if(i==24){m.c=vec3(.28,.55,.80);m.ge=.9;m.ru=.08;m.is=vec3(.02,.09,.16);}
 return m;}
float golge(vec3 p,vec3 l,float mx,float k){KABA=true;float r=1.,t=.03;for(int i=0;i<30;i++){float d=map(p+l*t).d;r=min(r,k*d/t);t+=clamp(d,.05,.9);if(r<.01||t>mx)break;}KABA=false;r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
float aoo(vec3 p,vec3 n){float a=0.,w=1.;for(int i=1;i<6;i++){float h=.05*float(i)*float(i)*.6+.02;a+=max(h-map(p+n*h).d,0.)*w/h;w*=.72;}return clamp(1.-a*.36,0.,1.);}
vec3 gok(vec3 rd){float t=clamp(rd.y*1.7+.05,0.,1.);vec3 c=mix(GA,GU,pow(t,.55));vec3 s=normalize(GD);
 #if ORT==1
 float b=ss(.45,.75,fb(vec3(rd.x*3.2,rd.y*11.,2.)));c=mix(c,vec3(1.7,.62,.42),b*ss(.0,.25,rd.y)*.75);c=mix(c,vec3(.34,.20,.42),ss(.55,.8,fb(vec3(rd.x*2.,rd.y*7.,9.)))*.5);
 #elif ORT==2
 float b=ss(.45,.72,fb(vec3(rd.x*3.,rd.y*6.,3.)));c=mix(c,vec3(1.15,1.12,1.06),b*.8);
 #elif ORT==5||ORT==7
 vec2 u=rd.xy/max(-rd.z,.1);vec2 g=u*60.;float a=h2(floor(g));vec2 o=fract(g)-.5;c+=vec3(.8,.9,1.2)*ss(.982,1.,a)*ss(.22,.0,length(o))*1.6*ss(.1,.3,rd.y);
 float b=ss(.42,.75,fb(vec3(u*vec2(1.6,4.5),4.)));c=mix(c,(ORT==5?vec3(.12,.24,.42):vec3(.11,.12,.27)),b*.6);
 vec2 mo=ORT==5?vec2(.13,.425):vec2(-.145,.44);float R=ORT==5?.032:.050;float d=length(u-mo);float kr=fb(vec3(u*70.,3.));c+=vec3(2.6,2.7,2.7)*ss(R,R*.93,d)*(.55+.6*kr);c+=vec3(.35,.45,.80)*exp(-max(d-R,0.)*13.)*.8;
 #if ORT==5
 float k=.36+.05*sin(u.x*9.)+.03*sin(u.x*21.);float e=exp(-pow(max(u.y-k,0.)*9.,1.2))*ss(k-.03,k+.02,u.y);c+=mix(vec3(.05,.75,.45),vec3(.30,.20,.75),ss(.0,.16,u.y-k))*e*(.35+.45*ns(vec3(u.x*38.,1.,1.)))*.75;
 #endif
 #elif ORT==0
 c+=vec3(.5,1.1,1.1)*pow(max(dot(rd,normalize(vec3(.02,.30,-1.))),0.),40.)*.7;
 #elif ORT==6
 float b=ss(.4,.75,fb(vec3(rd.x*3.,rd.y*6.,3.)));c=mix(c,vec3(1.1,1.05,.85),b*.6);
 #endif
 return c;}
/* ışınım: yüzey boyama */
vec3 boya(vec3 p,vec3 rd,float id,bool dip){vec3 n=nor(p,.0022);M m=mal(p,n,id);if(m.kab>0.){vec2 k=vec2(.006,0);float a=fb(p*14.);vec3 g=vec3(fb((p+k.xyy)*14.)-a,fb((p+k.yxy)*14.)-a,fb((p+k.yyx)*14.)-a)/k.x;n=normalize(n-(g-n*dot(g,n))*.022*m.kab);}
 vec3 L=normalize(GD),v=-rd;float ao=aoo(p,n);float nl=dot(n,L),sh=nl>-m.ge?golge(p+n*.02,L,14.,9.):0.;vec3 al=m.c*(1.-m.me);vec3 F0=mix(vec3(.04),m.c,m.me);
 vec3 c=al*GC*(clamp((nl+m.ge*.4)/(1.+m.ge*.4),0.,1.)*sh);c+=al*GC*m.ge*.30*pow(clamp(dot(-v,L)*.5+.5,0.,1.),3.)*mix(.2,1.,sh);
 vec3 am=AY*(.55+.45*n.y);c+=al*am*ao;c+=al*GC*.085*clamp(.6-.6*n.y,0.,1.)*ao;
 float a2=max(m.ru*m.ru,.004),nv=max(dot(n,v),.03);
 {vec3 hh=normalize(L+v);float nh=max(dot(n,hh),0.),D=a2*a2/(PI*pow(nh*nh*(a2*a2-1.)+1.,2.));c+=GC*(F0+(1.-F0)*pow(1.-max(dot(hh,v),0.),5.))*min(D,40.)*.25*max(nl,0.)*sh;}
 for(int i=0;i<NL;i++){vec3 d=PL[i].xyz-p;float r=length(d);vec3 l=d/r;float at=1./(1.+r*r*.9);float k=dot(n,l);float g=k>-m.ge&&at*max(PC[i].x,PC[i].z)>.03?golge(p+n*.03,l,max(r-.25,.05),5.):0.;c+=al*PC[i]*at*(clamp((k+m.ge*.4)/(1.+m.ge*.4),0.,1.)*mix(.10,1.,g)+.06*ao);vec3 hh=normalize(l+v);float nh=max(dot(n,hh),0.),D=a2*a2/(PI*pow(nh*nh*(a2*a2-1.)+1.,2.));c+=PC[i]*at*F0*min(D,30.)*.25*max(k,0.)*g;}
 /* çevre yansıması */vec3 rf=reflect(rd,n);vec3 ce=mix(SIS*1.6+AY*.35,ORT==3||ORT==4?AY*.8:gok(normalize(vec3(rf.x,abs(rf.y),rf.z))),ss(-.1,.5,rf.y)*(1.-m.ru*.5));for(int i=0;i<NL;i++){vec3 d=normalize(PL[i].xyz-p);ce+=PC[i]*pow(max(dot(rf,d),0.),mix(40.,5.,m.ru))*.35/(1.+.12*dot(PL[i].xyz-p,PL[i].xyz-p));}c+=ce*(F0+(1.-F0)*pow(1.-nv,5.)*(1.-m.ru)*.8)*ao*(m.me>.3?1.1:.7);
 c+=al*AY*pow(1.-nv,3.)*.35*ao;return c+m.is;}
float iz(vec3 ro,vec3 rd,float mx,int N,out float id){float t=.05;id=-1.;for(int i=0;i<N;i++){H h=map(ro+rd*t);if(h.d<.0007*t){id=h.id;return t;}t+=h.d*.9;if(t>mx)return mx;}id=map(ro+rd*t).id;return t;}
vec3 sis(vec3 c,vec3 ro,vec3 rd,float t,float j){float T=min(t,34.);float y=ro.y+rd.y*T*.5;float od=SY*T*(.55+1.2*exp(-max(y,0.)*.55));float f=1.-exp(-od*(.55+.05*T));vec3 L=normalize(GD);float g=pow(max(dot(rd,L),0.),6.);
 /* huzme */float s=0.;float U=min(t,15.);const int K=4;for(int i=0;i<K;i++){float u=(float(i)+j)/float(K)*U;vec3 p=ro+rd*u;s+=golge(p,L,9.,14.);}s/=float(K);
 vec3 r=mix(c,SIS+ (ORT==3||ORT==4?vec3(0):GA*.10*ss(0.,30.,T)),f);r+=GC*s*U*SY*HUZ*.17*(.35+g);
 for(int i=0;i<NL;i++){vec3 q=ro-PL[i].xyz;float b=dot(rd,q),cc=dot(q,q)+PL[i].w*.10;float s2=1./sqrt(max(cc-b*b,.004));float yg=s2*(atan((t+b)*s2)-atan(b*s2));r+=PC[i]*yg*SY*.62;}return r;}
vec3 renk(vec2 uv,vec2 mr,float j){vec3 ro=vec3(0,1.55,7.2),ta=vec3(0,2.35,-4.),f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);vec3 rd=normalize(f+(r*uv.x*uRes.x/uRes.y+u*uv.y)*.4228);vec3 od=ro+rd*7.4/dot(rd,f);ro+=(r*mr.x+u*mr.y)*.012;rd=normalize(od-ro);
 float id;float t=iz(ro+rd*3.6,rd,42.,230,id);vec3 c;if(t>=42.)c=gok(rd);else{t+=0.;vec3 p=ro+rd*(3.6+t);int i=int(floor(id+.001));bool su=i==10;float isl=0.;vec3 n=vec3(0,1,0);if(ISL>0.&&(i==17||i==7||i==5)&&p.y<.12){n=nor(p,.004);isl=ISL*ss(.44,.60,fb(vec3(p.xz*.9,3.)))*ss(.80,.97,n.y);}
  if(su){n=nor(p,.006);vec3 rf=reflect(rd,n);rf.y=abs(rf.y);float i2;float t2=iz(p+n*.03,rf,30.,90,i2);vec3 k=t2>=30.?gok(rf):boya(p+n*.03+rf*t2,rf,i2,true);float fr=.05+.95*pow(1.-max(dot(n,-rd),0.),5.);vec3 al=vec3(.02,.17,.17)*(1.1+GC*.22);float kp=ss(.62,.80,fb(vec3(p.xz*vec2(2.2,4.4),1.))+.42*exp(-length(p.xz-vec2(0,-9.4))*.42));vec3 hh=normalize(normalize(GD)-rd);c=mix(al,k,clamp(fr*1.25,0.,1.))+vec3(.75,.85,.88)*kp*.8+GC*pow(max(dot(n,hh),0.),300.)*1.5*golge(p+n*.03,normalize(GD),12.,9.);}
  else{c=boya(p,rd,id,false);if(isl>.01){vec3 nn=normalize(mix(n,vec3(0,1,0),.85));vec3 rf=reflect(rd,nn);float i2;float t2=iz(p+vec3(0,.03,0),rf,20.,80,i2);vec3 k=t2>=20.?gok(rf):boya(p+vec3(0,.03,0)+rf*t2,rf,i2,true);float fr=.12+.88*pow(1.-max(dot(nn,-rd),0.),4.);c=mix(c*(1.-.35*isl),k,clamp(isl*fr*1.7,0.,1.));}}}
 return sis(c,ro,rd,t>=42.?60.:t+3.6,j);}
void main(){vec2 q=gl_FragCoord.xy;float s=uTohum*17.;vec2 a=vec2(h2(q+s),h2(q+s+41.));float r=sqrt(h2(q+s+7.)),t=6.2832*h2(q+s+13.);vec2 uv=((floor(q)+a)/uRes*2.-1.);vec3 c=renk(uv,r*vec2(cos(t),sin(t)),h2(q+s+23.));c=min(c,vec3(14.));O=vec4(c,1.);}
