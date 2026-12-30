#version 300 es
precision highp float;precision highp int;
/* Kurtarma dostları: işaretli uzaklık alanıyla (SDF) çizilen dokuz karakter. Oyunda değil, burada bir kez çizilir; oyun hazır resimleri kullanır. */
uniform vec2 uRes;uniform int uTur;
uniform vec4 uBas;   /* baş: yaw, pitch, roll, yükseklik */
uniform vec4 uGoz;   /* açıklık, bakış x, bakış y, gülen kapalı göz */
uniform vec4 uYuz;   /* ağız açıklığı, gülüş (-1..1), kaş üzgün, kulak düşük */
uniform vec3 uElL,uElR,uAyL,uAyR;uniform vec4 uGov;/* gövde: yaw, eğim, y kayması, kuyruk */
out vec4 O;
#define PI 3.14159265
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+3.)*.28+ns(p*4.3+7.)*.17;}
mat2 R2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float el(vec3 p,vec3 r){float k=length(p/r),q=length(p/(r*r));return k*(k-1.)/max(q,1e-4);}
float ss0(float a,float b,float x){return smoothstep(a,b,x);}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float t=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*t)-mix(r1,r2,t);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sx(float a,float b,float k){return -sm(-a,-b,k);}
float tor(vec3 p,float R,float r){return length(vec2(length(p.xy)-R,p.z))-r;}
/* kimlik: 1 beden postu 2 baş postu 3 göz 4 kapak 5 burun 6 ağız içi 7 dil 8 kulak içi 9 pati/el 10 kuyruk 11 tasma 12 madalyon 13 diş 14 saç 15 gözlük çerçevesi 16 cam 17 atkı 18 gömlek 19 pantolon 20 bot 21 bıyık 22 kaş 23 tüy tutamı 24 kemer */
struct H{float d;float id;};
void ek(inout H h,float d,float id){if(d<h.d)h=H(d,id);}
void yu(inout H h,float d,float id,float k){float m=sm(h.d,d,k);if(d<h.d)h.id=id;h.d=m;}
/* tür ölçüleri */
vec3 basR(){return uTur==0?vec3(.46,.44,.42):uTur==1?vec3(.50,.43,.42):uTur==2?vec3(.44,.43,.41):uTur==3?vec3(.54,.47,.45):uTur==4?vec3(.50,.42,.42):uTur==5?vec3(.51,.45,.43):uTur==6?vec3(.44,.43,.41):uTur==7?vec3(.55,.36,.42):vec3(.43,.46,.42);}
vec3 govR(){return uTur==0?vec3(.33,.40,.29):uTur==1?vec3(.27,.37,.25):uTur==2?vec3(.29,.37,.27):uTur==3?vec3(.42,.43,.36):uTur==4?vec3(.27,.38,.25):uTur==5?vec3(.33,.38,.30):uTur==6?vec3(.27,.36,.25):uTur==7?vec3(.35,.35,.32):vec3(.27,.36,.22);}
float gozX(){return uTur==7?.27:uTur==5?.23:uTur==4?.205:uTur==6?.165:uTur==3?.195:uTur==8?.175:uTur==2?.205:.20;}
float gozY(){return uTur==7?.34:uTur==0?.07:uTur==8?.02:uTur==6?.06:.05;}
float gozRr(){return uTur==7?.150:uTur==5?.105:uTur==1?.138:uTur==2?.135:uTur==3?.112:uTur==8?.120:uTur==4?.122:uTur==6?.118:.125;}
vec3 bas(vec3 p){p-=vec3(0,uBas.w,.02);p.xy=R2(-uBas.z)*p.xy;p.yz=R2(uBas.y)*p.yz;p.xz=R2(uBas.x)*p.xz;return p;}
vec3 govde(vec3 p){p.y-=uGov.z;p.xy=R2(-uGov.y)*p.xy;return p;}
vec3 gozM(float s){float x=gozX();vec3 b=basR();float y=gozY();if(uTur==7)return vec3(s*x,y,.16);float z=b.z*sqrt(max(.05,1.-x*x/(b.x*b.x)-y*y/(b.y*b.y)));return vec3(s*x,y,z-gozRr()*.50);}
float kulak(vec3 q,out float ic){ic=9.;float d=9.;float s=sign(q.x);vec3 p=vec3(abs(q.x),q.yz);float dr=uYuz.w;
 if(uTur==0){p-=vec3(.38,.24,.03);p.xy=R2(-.20+.14*dr)*p.xy;d=el(p-vec3(.085,-.27,.05),vec3(.135,.36,.095));d=sm(d,el(p-vec3(.0,.02,0),vec3(.14,.10,.10)),.12);}
 else if(uTur==1||uTur==4){float h=uTur==4?.40:.33;p-=vec3(.27,.30,-.03);p.xy=R2(-.26-.80*dr)*p.xy;p.y-=h*.45;float w=mix(.20,-.012,pow(clamp((p.y+h*.5)/h,0.,1.),1.25));vec3 e=vec3(p.x,p.y,p.z*1.9);d=max(length(e.xz)-w,abs(p.y)-h*.5)*.62-.028;vec3 g=e-vec3(0,-.03,.115);float w2=w*.66;ic=max(length(g.xz)-w2,abs(p.y+.03)-h*.40)*.62;d=sx(d,-ic+.01,.03);}
 else if(uTur==2){p-=vec3(.15,.36,-.03);p.xy=R2(-.13-1.15*dr)*p.xy;float b=p.y*p.y*.12;p.z+=b;d=el(p-vec3(0,.34,0),vec3(.125,.42,.075));ic=el(p-vec3(0,.33,.062),vec3(.072,.34,.05));d=sx(d,-ic,.02);}
 else if(uTur==3){p-=vec3(.39,.36,-.04);d=el(p,vec3(.155,.155,.09));ic=9.;}
 else if(uTur==5){p-=vec3(.52,.19+.03*(1.-dr),-.04);p.xy=R2(.15*dr)*p.xy;d=el(p,vec3(.265,.255,.11));ic=el(p-vec3(-.02,-.02,.085),vec3(.165,.155,.06));d=sx(d,-ic,.04);}
 else if(uTur==6){p-=vec3(.46,.04,-.02);d=el(p,vec3(.165,.18,.075));ic=el(p-vec3(.0,0,.06),vec3(.105,.12,.05));d=sx(d,-ic,.03);}
 else if(uTur==8){p-=vec3(.425,-.02,-.02);d=el(p,vec3(.065,.105,.06));}
 return d;}
float agizY(){return uTur==7?-.10:uTur==8?-.235:uTur==5?-.23:uTur==6?-.16:-.185;}
H map(vec3 p0){
 vec3 p=govde(p0),q=bas(p0);H h=H(9.,0.);vec3 g=govR(),b=basR();float f;
 /* gövde */
 float ky=g.y+.10;yu(h,el(p-vec3(0,ky,0),g),uTur==8?18.:1.,.02);if(uTur!=8)yu(h,el(p-vec3(0,ky-.12,.03),g*vec3(1.04,.72,1.02)),1.,.12);else{ek(h,el(p-vec3(0,ky-.21,0),vec3(.265,.20,.215)),19.);ek(h,max(length(p.xz/vec2(1.,.84))-.268,abs(p.y-ky+.115)-.028),24.);ek(h,length((p-vec3(0,ky-.115,.235))/vec3(1.3,1.,.6))-.032,12.);}
 yu(h,cap(p,vec3(0,ky+g.y*.5,0),vec3(0,uBas.w-.25,0),.16,.15),uTur==8?18.:1.,.12);
 /* kollar ve bacaklar */
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 e=i==0?uElL:uElR,a=i==0?uAyL:uAyR,om=vec3(s*(g.x*.72),ky+g.y*.44,.02),dr=mix(om,e,.5)+vec3(s*.055,-.05,-.03);float r=uTur==7?.062:uTur==3||uTur==5?.105:uTur==8?.082:.088;
  float k=min(cap(p,om,dr,r*1.1,r),cap(p,dr,e,r,r*.92));if(uTur==8){ek(h,min(cap(p,om,dr,.098,.092),cap(p,dr,mix(dr,e,.45),.092,.094)),18.);ek(h,k,9.);ek(h,length(p-e)-.092,9.);for(int j=0;j<3;j++)yu(h,length(p-e-vec3((float(j)-1.)*.055,-.045,.045))-.040,9.,.03);yu(h,length(p-e+vec3(s*.075,-.02,-.03))-.036,9.,.03);}
  else{yu(h,k,(uTur==3||uTur==4)?9.:1.,uTur==3?.03:.06);yu(h,el(p-e,vec3(uTur==7?.085:.105,.095,.105)),9.,.05);for(int j=0;j<3;j++)yu(h,length(p-e-vec3((float(j)-1.)*.058,-.045,.062))-(uTur==7?.034:.038),9.,.028);if(uTur==7)for(int j=0;j<3;j++)yu(h,length(p-e-vec3((float(j)-1.)*.085,-.075,.085))-.036,9.,.03);}
  vec3 ka=vec3(s*g.x*.50,.27,0.);float lr=uTur==7?.085:uTur==3?.145:uTur==8?.108:.115;vec3 dz=mix(ka,a,.5)+vec3(s*.02,.02,.05);float l=min(cap(p,ka,dz,lr*1.12,lr),cap(p,dz,a+vec3(0,.05,0),lr,lr*.92));
  if(uTur==8){ek(h,l,19.);ek(h,min(el(p-a-vec3(0,.015,.055),vec3(.115,.085,.175)),cap(p,a+vec3(0,.02,-.01),a+vec3(0,.14,-.01),.112,.122)),20.);ek(h,max(length((p-a-vec3(0,-.055,.055)).xz/vec2(.70,1.))-.182,abs(p.y-a.y+.062)-.020),24.);}
  else{yu(h,l,(uTur==3||uTur==4)?9.:1.,uTur==3?.03:.07);yu(h,el(p-a-vec3(0,.0,.07),vec3(uTur==7?.13:.118,.078,uTur==2?.215:.175)),9.,.05);for(int j=0;j<3;j++)yu(h,length(p-a-vec3((float(j)-1.)*(uTur==7?.105:.07),-.005,uTur==2?.235:.205))-(uTur==7?.050:.046),9.,.03);}}
 /* kuyruk */
 {vec3 k=p-vec3(0,.24,-g.z*.85);float w=uGov.w;k.xz=R2(w*.6)*k.xz;if(uTur==0){k.yz=R2(0.)*k.yz;float t=cap(k,vec3(0),vec3(.10,.26,-.22),.07,.10);t=sm(t,cap(k,vec3(.10,.26,-.22),vec3(.20,.50,-.18),.11,.05),.08);yu(h,t,10.,.05);}
  else if(uTur==1){float t=cap(k,vec3(0),vec3(.28,.04,-.18),.062,.060);t=sm(t,cap(k,vec3(.28,.04,-.18),vec3(.46,.34,-.12),.060,.056),.06);t=sm(t,cap(k,vec3(.46,.34,-.12),vec3(.36,.60,-.08),.056,.050),.06);yu(h,t,10.,.04);}
  else if(uTur==2)yu(h,length(k-vec3(0,.02,-.07))-.12,10.,.03);
  else if(uTur==4){float t=cap(k,vec3(0),vec3(.30,.06,-.16),.07,.135);t=sm(t,cap(k,vec3(.30,.06,-.16),vec3(.52,.40,-.10),.145,.115),.10);t=sm(t,cap(k,vec3(.52,.40,-.10),vec3(.52,.66,-.08),.11,.02),.08);yu(h,t,10.,.04);}
  else if(uTur==6){float t=cap(k,vec3(0),vec3(.36,-.02,-.14),.040,.036);t=sm(t,cap(k,vec3(.36,-.02,-.14),vec3(.50,.32,-.10),.036,.033),.05);vec3 c=k-vec3(.40,.40,-.08);t=sm(t,max(tor(c,.105,.032),-(c.y+.11)),.05);yu(h,t,10.,.04);}
  else if(uTur==3)yu(h,length(k-vec3(0,.02,-.02))-.09,10.,.03);}
 /* baş */
 float d=el(q,b);
 if(uTur==0){d=sm(d,el(q-vec3(0,-.13,.33),vec3(.215,.165,.20)),.10);d=sm(d,el(q-vec3(0,.02,.34),vec3(.09,.10,.15)),.10);}
 else if(uTur==1){d=sm(d,el(q-vec3(.0,-.10,.06),vec3(.50,.25,.33)),.10);d=sm(d,min(length(q-vec3(.075,-.145,.40)),length(q-vec3(-.075,-.145,.40)))-.092,.05);}
 else if(uTur==2){d=sm(d,el(q-vec3(0,-.13,.08),vec3(.42,.25,.34)),.10);d=sm(d,min(length(q-vec3(.07,-.145,.38)),length(q-vec3(-.07,-.145,.38)))-.090,.05);}
 else if(uTur==3){d=sm(d,el(q-vec3(0,-.12,.06),vec3(.53,.30,.38)),.10);d=sm(d,el(q-vec3(0,-.13,.38),vec3(.17,.125,.12)),.06);}
 else if(uTur==4){d=sm(d,el(q-vec3(0,-.10,.02),vec3(.56,.22,.32)),.12);d=sm(d,cap(q,vec3(0,-.10,.30),vec3(0,-.13,.56),.150,.062),.10);}
 else if(uTur==5){d=sm(d,el(q-vec3(0,-.12,.05),vec3(.50,.28,.38)),.10);d=sm(d,el(q-vec3(0,-.21,.33),vec3(.16,.10,.12)),.06);}
 else if(uTur==6){d=sm(d,el(q-vec3(0,-.17,.22),vec3(.30,.20,.25)),.09);}
 else if(uTur==7){d=sm(d,el(q-vec3(0,-.10,.04),vec3(.58,.24,.40)),.10);for(int i=0;i<2;i++){float s=i==0?-1.:1.;d=sm(d,length(q-gozM(s)+vec3(0,.02,.05))-.165,.07);}}
 else{d=sm(d,el(q-vec3(0,-.17,.10),vec3(.36,.24,.30)),.10);d=sm(d,el(q-vec3(0,-.095,.43),vec3(.045,.042,.05)),.05);}
 /* ağız: yüzeyi oyan boşluk, dil ve gülüş çizgisi */
 float ay=agizY(),ac=uYuz.x;float zz=uTur==4?.50:uTur==0?.50:uTur==7?.40:uTur==6?.44:uTur==8?.40:uTur==3?.47:.44;float gw=uTur==7?.24:uTur==4?.085:uTur==8?.120:.115;
 if(ac>.02){vec3 m=q-vec3(0,ay-.055-.03*ac,zz-.02);float w=gw*(.70+.35*ac);float o=el(m,vec3(w,.035+.095*ac,.17));o=max(o,m.y-.035-uYuz.y*m.x*m.x*2.);if(-o>d-.0){}float d2=sx(d,-o,.02);if(-o>d-.004)h=H(min(h.d,9.),h.id);if(d2<h.d){h.id=(-o>d-.012)?6.:2.;}if(d2<h.d+0.)h.d=min(h.d,d2);ek(h,max(el(m-vec3(0,-.05*ac-.02,-.02),vec3(w*.62,.035+.02*ac,.13)),d+.012),7.);if(uTur==0&&ac>.4)ek(h,cap(q,vec3(0,ay-.08,zz-.03),vec3(.012,ay-.10-.09*ac,zz+.035),.050,.046),7.);if(uTur==8)ek(h,max(el(m-vec3(0,.055*ac+.018,.04),vec3(w*.72,.022,.09)),d+.008),13.);}
 else{float d2=d;yu(h,d2,2.,uTur==8?.01:.03);}
 if(uTur==2&&uYuz.y>0.){vec3 m=q-vec3(0,ay-.040,zz-.004);ek(h,max(abs(abs(m.x)-.019)-.013,max(abs(m.y)-.022,abs(m.z)-.012))-.006,13.);}
 {/* gülüş çizgisi */float s=uYuz.y,w=uTur==7?.30:uTur==4?.13:uTur==8?.10:.13;vec3 m=q-vec3(0,ay-.012,0);if(uTur!=7&&uTur!=8){/* w biçimli kedi ağzı */vec3 n=vec3(abs(m.x)-w*.48,m.y+s*.02,0);float L=abs(length(n.xy*vec2(1.,s>0.?1.:-1.)+vec2(0,-.004))-w*.46);L=max(L,s>0.?n.y:-n.y);if(abs(h.d)<.03&&h.id==2.&&L<.0085&&m.z>.2&&ac<.5)h.id=6.;if(abs(m.x)<.0065&&m.y>0.&&m.y<.055&&h.id==2.&&m.z>.2)h.id=6.;}
  else{float L=abs(m.y-s*m.x*m.x*(uTur==7?1.1:2.6)+s*.02);if(abs(m.x)<w&&L<(uTur==7?.0085:.009)&&h.id==2.&&m.z>.1&&ac<.3)h.id=6.;}}
 /* kulaklar */{float ic,k=kulak(q,ic);if(uTur!=7){yu(h,k,uTur==8?2.:(uTur==3||uTur==0?23.:2.),uTur==8?.03:.05);if(ic<.035&&h.d>-.05&&abs(h.d-k)<.03&&ic<9.)h.id=ic<.018?8.:h.id;}
  if(uTur==5){for(int i=0;i<2;i++){float s=i==0?-1.:1.;for(int j=0;j<5;j++){float a=(float(j)-2.)*.42;vec3 c=vec3(s*.60,.16,.05);ek(h,cap(q,c,c+vec3(s*cos(a)*.15,sin(a)*.17-.03,.05),.040,.008),23.);}}}}
 /* burun */
 if(uTur==0)ek(h,el(q-vec3(0,-.045,.515),vec3(.078,.055,.050)),5.);else if(uTur==1||uTur==2){vec3 m=q-vec3(0,-.085,.475);ek(h,el(m,vec3(.044+m.y*.35,.030,.026)),5.);}else if(uTur==3)ek(h,el(q-vec3(0,-.075,.485),vec3(.065,.042,.040)),5.);else if(uTur==4)ek(h,el(q-vec3(0,-.095,.615),vec3(.052,.042,.040)),5.);else if(uTur==5)ek(h,el(q-vec3(0,-.060,.440),vec3(.092,.140,.085)),5.);else if(uTur==6){ek(h,min(length(q-vec3(.026,-.075,.440)),length(q-vec3(-.026,-.075,.440)))-.0145,5.);}else if(uTur==7)ek(h,min(length(q-vec3(.035,.055,.415)),length(q-vec3(-.035,.055,.415)))-.010,5.);
 /* gözler ve kapaklar */
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 c=gozM(s);float r=gozRr();if(uTur!=7)c.z-=r*.16*(uGoz.w>.5?1.:1.-ss0(.05,.6,uGoz.x));vec3 e=q-c;float dg=length(e*vec3(1.,.92,1.))-r;
  float ka=uGoz.x,gu=uGoz.w;vec3 n=normalize(e+1e-5);
  if(gu>.5||ka<.1){/* gülen kapalı göz: yukarı kavis */ek(h,length(e)-r*1.03,4.);vec2 u=n.xy;float L=gu>.5?abs(u.y-.28+u.x*u.x*.95):abs(u.y+.42-u.x*u.x*.55);if(length(e)-r*1.03<.02&&L<.085&&abs(u.x)<.70&&n.z>.1&&h.id==4.)h.id=22.;}
  else{ek(h,dg,3.);/* üst kapak: gözün önünde dönen kabuk */float t=mix(-.95,.98,ka)-uYuz.z*.22*(-s*n.x*-1.)*1.;float kn=n.y-t+n.x*s*(-.30*uYuz.z);float kd=length(e*vec3(1.,.92,1.))-r*1.075;ek(h,max(kd,-(kn)*r),4.);if(h.id==4.&&kn<.085&&kn>-.02&&n.z>0.)h.id=22.;/* alt kapak */float t2=mix(-.80,-.93,ka);ek(h,max(length(e)-r*1.05,(n.y-t2)*r),4.);}
  /* kaş */if(uTur==8||uTur==0||uTur==6){float y=c.y+r*1.32+(1.-ka)*-.02;vec3 a=vec3(c.x-s*.070,y+.012+uYuz.z*.055,c.z+r*.50),z=vec3(c.x+s*.090,y-.012-uYuz.z*.040,c.z+r*.28),o=vec3(c.x+s*.012,y+.030,c.z+r*.46);float k=sm(cap(q,a,o,uTur==8?.018:.012,uTur==8?.021:.014),cap(q,o,z,uTur==8?.021:.014,uTur==8?.010:.006),.02);ek(h,k,22.);}}
 /* tasma */
 if(uTur==0){vec3 t=p-vec3(0,uBas.w-.375,.02);t.yz=R2(.22)*t.yz;ek(h,max(length(vec2(length(t.xz)-.225,t.y*.75))-.032,-1.),11.);ek(h,max(length((p-vec3(0,uBas.w-.475,.305)).xy)-.060,abs(p.z-.305)-.014)-.006,12.);}
 if(uTur==1||uTur==2)for(int i=0;i<2;i++){float s=i==0?-1.:1.;for(int j=0;j<3;j++){float y=(float(j)-1.)*.055;ek(h,cap(q,vec3(s*.12,-.135+y*.35,.42),vec3(s*.44,-.125+y*1.5,.36),.0045,.0018),21.);}}
 /* insan: saç, gözlük, atkı */
 if(uTur==8){float sa=el(q-vec3(0,.10,-.05),vec3(.475,.46,.455));sa=max(sa,-(q.y-.16+q.z*.10-.10*sin(q.x*5.+.6))*.8-max(0.,-(q.z+.12))*2.4);for(int j=0;j<9;j++){float a=(float(j)-4.)*.36;vec3 k=vec3(sin(a)*.40,.36+.09*cos(a*1.7),.20*cos(a)+.06);vec3 u=vec3(sin(a+.5)*.18,(mod(float(j),2.)*.12-.03),.14*cos(a)+.05);sa=sm(sa,cap(q,k,k+u*1.05,.105,.018),.06);}for(int j=0;j<5;j++){float a=(float(j)-2.)*.55;vec3 k=vec3(sin(a)*.30,.42,-.12);sa=sm(sa,cap(q,k,k+vec3(sin(a)*.24+.05,.20-.03*float(j),-.05),.10,.012),.06);}for(int i=0;i<2;i++){float s=i==0?-1.:1.;sa=sm(sa,cap(q,vec3(s*.40,.10,.08),vec3(s*.41,-.09,.12),.065,.015),.05);}ek(h,sa,14.);
  vec3 z=q-vec3(0,.27,0);z.yz=R2(-.18)*z.yz;ek(h,max(abs(length(z.xz/vec2(1.03,.98))-.468)-.018,abs(z.y)-.038),24.);for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 g2=q-vec3(s*.150,.300,.440);g2.xz=R2(s*.34)*g2.xz;g2.yz=R2(.30)*g2.yz;ek(h,max(length(g2.xy)-.128,abs(g2.z)-.045)-.010,15.);ek(h,el(g2-vec3(0,0,.045),vec3(.104,.104,.035)),16.);}
  vec3 t=p-vec3(0,uBas.w-.385,.01);t.yz=R2(.16)*t.yz;float at_=length(vec2(length(t.xz)-.215,t.y*.62))-.072;at_+=.012*sin(atan(t.z,t.x)*9.+t.y*30.);at_=sm(at_,cap(p,vec3(.12,uBas.w-.40,.24),vec3(.19,uBas.w-.66,.27),.060,.075),.04);ek(h,at_,17.);
  ek(h,min(cap(p,vec3(-.17,ky+g.y*.62,.12),vec3(-.15,ky-.10,.215),.030,.030),cap(p,vec3(.17,ky+g.y*.62,.12),vec3(.15,ky-.10,.215),.030,.030)),24.);ek(h,length(max(abs(p-vec3(0,ky+.05,-.30))-vec3(.19,.21,.09),0.))-.06,24.);}
 h.d-=0.;return h;}
bool postlu(float id){return (uTur<7)&&(id==1.||id==2.||id==4.||id==9.||id==10.||id==23.);}
/* post: aşağı doğru taranmış tutamlar */
float post(vec3 p,float id){vec3 q=id==1.||id==9.||id==10.?p:bas(p);float a=atan(q.x,q.z+.15);vec3 u=vec3(q.x*30.,q.y*11.+ns(q*6.)*3.,q.z*30.);float k=fb(u)*.62+fb(u*vec3(2.6,1.7,2.6))*.38;return k;}
float mapd(vec3 p){H h=map(p);if(h.d<.06&&postlu(h.id)){float k=uTur==5||uTur==4?.030:uTur==6||uTur==1?.018:.024;if(h.id==4.)k*=.25;if(h.id==9.)k*=.6;h.d-=(post(p,h.id)-.42)*k;}return h.d;}
vec3 nor(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*mapd(p+k.xyy*e)+k.yyx*mapd(p+k.yyx*e)+k.yxy*mapd(p+k.yxy*e)+k.xxx*mapd(p+k.xxx*e));}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
vec3 renk(vec3 p,float id,out float ru,out float sp,out float ss_){
 vec3 q=bas(p),g=govde(p);ru=.75;sp=.05;ss_=.0;vec3 b=basR();float n=fb(q*7.);vec3 c=vec3(.5);
 float kar=ss(-.05,.0,g.z)*(1.-ss(.60,1.0,length((g.xy-vec2(0,govR().y+.04))/(govR().xy*vec2(.92,1.0)))));/* karın */
 float bu=0.;
 if(uTur==0){c=mix(vec3(.74,.40,.13),vec3(.90,.58,.26),n);vec3 a=vec3(.98,.86,.62);float m=ss(.34,.16,length((q.xy-vec2(0,-.16))/vec2(1.,.85)))*ss(.1,.3,q.z);if(id==2.||id==4.)c=mix(c,a,m*.85);if(id==1.)c=mix(c,a,kar*.8);if(id==23.)c=mix(vec3(.60,.30,.09),vec3(.74,.42,.16),n);if(id==9.)c=mix(c,a,.55);if(id==10.)c=mix(c,a,.35);}
 else if(uTur==1){vec3 k=mix(vec3(.38,.40,.45),vec3(.52,.55,.60),n);c=k;float se=ss(.35,.65,sin(q.y*0.+atan(q.x,q.y+.2)*13.)*.5+.5)*ss(.10,.30,q.y)*ss(-.3,.1,q.z);if(id==2.)c=mix(c,vec3(.20,.21,.25),se*.75);float m=max(ss(.27,.17,length((q.xy-vec2(0,-.19))/vec2(1.35,.95))),ss(.075,.03,abs(q.x)-.02*(1.-q.y))*ss(.32,.1,q.y))*ss(.05,.25,q.z);if(id==2.||id==4.)c=mix(c,vec3(.97,.96,.95),m);if(id==1.){c=mix(c,vec3(.97,.96,.95),kar);c=mix(c,vec3(.24,.25,.30),(1.-kar)*ss(.5,.8,sin(g.y*32.)*.5+.5)*.7);}if(id==9.)c=vec3(.96,.95,.94);if(id==10.)c=mix(c,vec3(.22,.23,.27),ss(.4,.7,sin(g.y*30.+g.x*12.)*.5+.5)*.8);}
 else if(uTur==2){c=mix(vec3(.90,.88,.88),vec3(1.,.99,.98),n);if(id==1.)c=mix(c,vec3(1.),kar);}
 else if(uTur==3){vec3 w=mix(vec3(.90,.89,.87),vec3(1.,.99,.97),n),k=mix(vec3(.045,.045,.055),vec3(.10,.10,.12),n);c=w;if(id==23.||id==9.)c=k;if(id==1.)c=mix(w,k,ss(.02,.10,g.y-(govR().y*1.42+.05))*(1.-ss(.0,.1,g.y-(uBas.w-.30)))*.98);if(id==2.||id==4.||id==22.){float m=9.;for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 u=q.xy-vec2(s*(gozX()+.02),gozY()-.03);u=R2(s*.55)*u;m=min(m,length(u/vec2(.135,.180)));}c=mix(k,w,ss(.93,1.05,m+(n-.5)*.1+(q.z<0.?2.:0.)));}}
 else if(uTur==4){c=mix(vec3(.82,.30,.06),vec3(.96,.46,.12),n);float m=ss(.0,.10,-(q.y+.02)-abs(abs(q.x)-.30)*.35+.12*ss(.1,.3,abs(q.x)))*ss(-.05,.2,q.z);if(id==2.||id==4.)c=mix(c,vec3(1.,.95,.88),m);if(id==2.&&q.y>.62)c=mix(c,vec3(.10,.06,.05),ss(.62,.72,q.y));if(id==1.)c=mix(c,vec3(1.,.95,.88),kar);if(id==9.)c=mix(vec3(.10,.06,.05),vec3(.20,.12,.09),n);if(id==10.)c=mix(c,vec3(1.,.96,.90),ss(.66,.78,g.y+g.x*.12+(n-.5)*.15));}
 else if(uTur==5){c=mix(vec3(.46,.49,.55),vec3(.64,.67,.72),n);if(id==1.)c=mix(c,vec3(.95,.95,.95),kar);if(id==23.)c=vec3(.97);if(id==2.)c=mix(c,vec3(.92),ss(-.20,-.30,q.y)*.8*ss(0.,.2,q.z));if(id==9.)c*=.85;}
 else if(uTur==6){c=mix(vec3(.28,.14,.07),vec3(.42,.23,.12),n);float m=9.;for(int i=0;i<2;i++){float s=i==0?-1.:1.;m=min(m,length((q.xy-vec2(s*.145,.055))/vec2(.185,.195)));}m=min(m,length((q.xy-vec2(0,-.19))/vec2(.32,.215)));float y=ss(1.06,.94,m+(n-.5)*.10)*ss(0.,.15,q.z);if(id==2.||id==4.){c=mix(c,vec3(.95,.72,.52),y);bu=y;}if(id==1.)c=mix(c,vec3(.93,.70,.50),kar);if(id==9.)c=vec3(.88,.64,.46);}
 else if(uTur==7){c=mix(vec3(.24,.60,.10),vec3(.42,.78,.16),n);c=mix(c,vec3(.12,.40,.07),ss(.60,.72,fb(q*5.5+4.))*.8*ss(.0,.2,q.y+.1));float m=ss(-.06,-.16,q.y)*ss(-.1,.2,q.z);if(id==2.)c=mix(c,vec3(.88,.94,.58),m);if(id==1.)c=mix(c,vec3(.90,.95,.62),kar);if(id==9.)c=mix(c,vec3(.62,.86,.26),.5);ru=.28;sp=.5;ss_=.35;}
 else{c=vec3(.96,.70,.54);c=mix(c,vec3(.95,.45,.36),(ss(.13,.02,length((q.xy-vec2(.235,-.135))/vec2(1.2,.9)))+ss(.13,.02,length((q.xy-vec2(-.235,-.135))/vec2(1.2,.9))))*.42*ss(0.,.2,q.z));ru=.5;sp=.22;ss_=.55;if(id==22.)c=vec3(.16,.08,.05);}
 if(uTur<6&&(id==2.)){float yk=ss(.12,.03,length((q.xy-vec2(sign(q.x)*.27,-.13))/vec2(1.2,.85)))*ss(.1,.2,q.z);c=mix(c,vec3(1.,.52,.48),yk*(uTur==3||uTur==2?.45:uTur==5?.35:.20));}
 if(id==3.){float s=sign(q.x);vec3 e=q-gozM(s);vec3 n2=normalize(e);vec3 bk=normalize(vec3(uGoz.y*.45-s*.06,uGoz.z*.40,1.));float a=acos(clamp(dot(n2,bk),-1.,1.));float ir=uTur==7?.72:uTur==1?.80:.78;vec3 iris=uTur==1?vec3(.22,.62,.20):uTur==4?vec3(.62,.32,.06):uTur==7?vec3(.95,.62,.06):uTur==8?vec3(.36,.19,.08):uTur==2?vec3(.36,.20,.13):uTur==5?vec3(.25,.15,.10):vec3(.30,.15,.06);c=vec3(.97,.97,.98);float az=atan(dot(n2,vec3(0,1,0)),n2.x);iris*=.75+.5*ns(vec3(az*7.,a*5.,1.));iris=mix(iris*1.7,iris*.55,ss(.25,.72,a/ir));iris+=iris*ss(.2,-.6,n2.y)*.9;float pu=uTur==7?length((n2.xy-bk.xy)*vec2(.62,1.25)):a;c=mix(iris,c,ss(ir-.05,ir+.05,a));c=mix(c,c*.25,ss(.12,.0,abs(a-ir))*.9);c=mix(vec3(.012,.010,.012),c,ss(uTur==1?.40:.44,uTur==1?.46:.50,pu));ru=.05;sp=1.;}
 if(id==22.&&uTur!=8)c=uTur==3?vec3(.02):vec3(.10,.06,.05);
 if(id==5.){c=uTur==1||uTur==2?vec3(.95,.45,.48):uTur==6?vec3(.25,.12,.08):uTur==7?vec3(.10,.25,.05):vec3(.035,.030,.035);ru=.18;sp=.9;}
 if(id==6.){c=vec3(.22,.035,.045);if(uYuz.x<.05)c=vec3(.12,.06,.05);ru=.5;}
 if(id==7.){c=vec3(.93,.34,.38);ru=.28;sp=.5;}if(id==8.){c=uTur==5?vec3(.90,.74,.76):uTur==6?vec3(.93,.70,.52):vec3(.97,.62,.62);if(uTur==4)c=vec3(.98,.88,.78);ss_=.5;}
 if(id==11.){c=vec3(.72,.08,.08);ru=.4;sp=.3;}if(id==12.){c=vec3(1.,.70,.18);ru=.22;sp=2.2;}if(id==13.){c=vec3(1.,.99,.95);ru=.2;sp=.6;}
 if(id==14.){vec3 u=q*vec3(18.,6.,18.);c=mix(vec3(.13,.065,.03),vec3(.36,.19,.085),fb(u));ru=.42;sp=.5;}if(id==15.){c=vec3(.72,.44,.16);ru=.28;sp=1.6;}if(id==16.){c=vec3(.06,.12,.20);ru=.06;sp=2.4;}
 if(id==17.){c=mix(vec3(.62,.05,.05),vec3(.86,.12,.09),fb(p*vec3(26.,40.,26.)));ru=.85;}if(id==18.){c=mix(vec3(.80,.73,.60),vec3(.95,.90,.78),fb(p*30.));ru=.85;}if(id==19.){c=mix(vec3(.10,.17,.32),vec3(.17,.27,.46),fb(p*34.));ru=.85;}if(id==20.||id==24.){c=mix(vec3(.24,.12,.06),vec3(.42,.23,.11),fb(p*13.));ru=.48;sp=.3;}
 if(id==21.){c=vec3(1.);ru=.4;}
 return c;}
float golge(vec3 p,vec3 l){float r=1.,t=.03;for(int i=0;i<26;i++){float d=map(p+l*t).d;r=min(r,9.*d/t);t+=clamp(d,.02,.12);if(r<.01||t>2.2)break;}return clamp(r,0.,1.);}
float aoo(vec3 p,vec3 n){float a=0.,w=1.;for(int i=1;i<6;i++){float h=.035*float(i);a+=(h-map(p+n*h).d)*w;w*=.75;}return clamp(1.-a*2.6,0.,1.);}
/* tek ışık hesabı: yüzey ve tüy aynı yerden alır */
struct IS{vec3 L,L2,L3;};
vec3 isikla(vec3 p,vec3 n,vec3 al,vec3 v,float id,bool po,float ru,float sp,float se,float ao,float sh,IS q){float nl=dot(n,q.L),wr=po?.42:se*.5;float df=clamp((nl+wr)/(1.+wr),0.,1.);
 vec3 c=al*(vec3(2.05,1.74,1.38)*df*mix(.22,1.,sh)+vec3(.30,.40,.62)*(.55+.45*n.y)*ao+vec3(.40,.30,.22)*(.5-.5*n.y)*ao+vec3(.22,.20,.20)*clamp(dot(n,q.L3),0.,1.)*ao);
 c+=al*vec3(.9,.25,.12)*se*.25*(1.-abs(nl))*ao;float fr=pow(1.-clamp(dot(n,v),0.,1.),3.);
 c+=(po?al*.9+.07:vec3(.35))*vec3(.55,.85,1.35)*(clamp(dot(n,q.L2)+.15,0.,1.))*(.35+2.2*fr)*(po?1.:.45)*ao;if(po)c+=al*vec3(1.25,1.05,.8)*fr*.55*sh;
 vec3 hh=normalize(q.L+v);float a=max(ru*ru,.002);float nh=max(dot(n,hh),0.),D=a*a/(PI*pow(nh*nh*(a*a-1.)+1.,2.));c+=vec3(1.,.95,.86)*min(D,60.)*sp*.10*sh*max(nl,0.);
 if(sp>.4){vec3 rf=reflect(-v,n);float e=ss(.1,.9,rf.y);c+=mix(vec3(.10,.09,.10),vec3(.65,.80,1.),e)*sp*.12*(.3+fr)*ao;}return c;}
/* ağız ve göz çevresinde tüy kısalır */
float kisa(vec3 p){vec3 q=bas(p);if(q.z<.05)return 1.;float m=ss(.09,.36,length((q.xy-vec2(0,agizY()+.03))*vec2(1.,.95)));for(int i=0;i<2;i++){vec3 g=gozM(i==0?-1.:1.);m=min(m,ss(gozRr()*.95,gozRr()*1.7,length(q.xy-g.xy)));}return mix(.16,1.,m);}
float tuyB(float id){float l=uTur==1||uTur==6?.040:uTur==5||uTur==4?.062:uTur==3?.050:.054;return id==4.?.004:id==9.?l*.42:id==23.?l*.8:l;}
vec3 ton(vec3 c){c=c*(1.+c*.10)/(1.+c*.66);c=pow(max(c,0.),vec3(1./2.05));float g_=dot(c,vec3(.3,.59,.11));return clamp(mix(vec3(g_),c,1.20),0.,1.);}
vec4 ciz(vec2 uv){vec3 ro=vec3(0,1.32,7.5),ta=vec3(0,1.12,0),f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);vec3 rd=normalize(f*6.1+r*uv.x+u*uv.y);
 float gy=uGov.x;mat2 T=R2(gy);ro.xz=T*ro.xz;rd.xz=T*rd.xz;IS q;q.L=normalize(vec3(-.52,.74,.62));q.L2=normalize(vec3(.95,.35,-.42));q.L3=normalize(vec3(.35,.05,.95));q.L.xz=T*q.L.xz;q.L2.xz=T*q.L2.xz;q.L3.xz=T*q.L3.xz;vec3 v=-rd;
 float t=5.6;vec3 col=vec3(0);float alp=0.;bool isi=false;vec3 n=vec3(0,0,1),al=vec3(0);float ao=1.,sh=1.,ru=.7,sp=0.,se=0.,oid=-1.;int say=0;
 for(int i=0;i<420;i++){vec3 p=ro+rd*t;H h=map(p);bool po=postlu(h.id);float L=po?tuyB(h.id):0.;if(po&&h.d<.08&&(h.id==2.||h.id==23.))L*=kisa(p);
  if(h.d<.0012){/* deri ya da sert yüzey */float id=h.id;n=nor(p,.0022);vec3 a2=renk(p,id,ru,sp,se);if(po)a2*=h.id==2.||h.id==4.||h.id==23.?mix(.97,.50,h.id==4.?0.:kisa(p)):.5;a2=pow(max(a2,0.),vec3(1.9));ao=aoo(p,nor(p,.02));sh=golge(p+n*.02,q.L);vec3 c=isikla(p,n,a2,v,id,po,ru,po?0.:sp,se,ao,sh,q);
   if(id==3.){vec3 b=bas(p);vec3 e=normalize(b-gozM(sign(b.x)));float h1=ss(.24,.17,length(e.xy-vec2(-.26,.36))),h2=ss(.12,.07,length(e.xy-vec2(.24,-.26)));c=mix(c,vec3(1.9),max(h1,h2*.75));c*=mix(.45,1.,ss(.95,.35,e.y));}
   col+=(1.-alp)*ton(c);alp=1.;break;}
  if(po&&h.d<L){float y=h.d/L;if(!isi||(say%7)==0||oid!=h.id){n=nor(p,.020);al=pow(max(renk(p,h.id,ru,sp,se),0.),vec3(1.9));if(!isi){ao=aoo(p,n);sh=golge(p+n*.045,q.L);}isi=true;oid=h.id;}say++;
   /* tutam: kök yönüne taranmış ince teller */vec3 k=p-n*h.d*.75;k.y+=h.d*.9;vec3 b=h.id==2.||h.id==4.||h.id==23.?bas(k):k;float ince=ns(b*vec3(112.,26.,112.)+ns(b*9.)*3.),orta=ns(b*vec3(26.,9.,26.)+7.);float g=ince*.62+orta*.38;float de=ss(y*.62+.16,y*.62+.36,g);
   if(de>.02){vec3 tn=normalize(n+vec3(ince-.5,orta-.62,ince-.5)*.75);vec3 c=isikla(p,tn,al*(.80+.55*orta)*(.86+.34*ince),v,h.id,true,.6,.0,0.,ao*mix(.42,1.,y),sh*mix(.55,1.,y),q);float a=de*.42;col+=(1.-alp)*a*ton(c);alp+=(1.-alp)*a;if(alp>.985){col/=alp;alp=1.;break;}}
   t+=.0042;}
  else t+=max((h.d-(h.d<.09?tuyB(1.)*0.+(po?L:0.):0.))*.62,.0025);
  if(t>9.6)break;}
 return vec4(alp>0.?col/alp:col,alp);}
void main(){vec4 s=vec4(0);for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec2 o=(vec2(i,j)+.5)/3.;vec2 uv=((floor(gl_FragCoord.xy)+o)/uRes-.5)*vec2(uRes.x/uRes.y,1.)*2.08;vec4 c=ciz(uv);s.rgb+=c.rgb*c.a;s.a+=c.a;}O=vec4(s.rgb/max(s.a,1e-3),s.a/9.);}
