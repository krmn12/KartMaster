/* Uzak manzaralar: her sahne bir kez çizilir; renk, yön, örtülme, gölge ve uzaklık ayrı saklanır, oyundaki ışık bunları aydınlatır.
   Ölçü oyunun ölçüsüdür (metre, düzenek z=-4,5). Kimlikler: 1 kesme taş 2 kaya 3 kabuk 4 yaprak 5 toprak/çim 6 ahşap 12 çatı 13 sıva 15 kumaş/halat 20 ışıklı pencere 24 kristal 26 çam yaprağı 27 boyalı ahşap */
float uc(vec3 p,vec3 b){vec3 q=abs(p)-b;return max(q.x,max(q.y,q.z));}
float arazi(vec2 p,float s){return fb(vec3(p*.055+s,1.7))*.72+fb(vec3(p*.16+s,4.1))*.22+.06*f2(vec3(p*.6,s));}
/* çam: basamaklı dallar */
void cam(vec3 q,float H_,inout H h){float l=length(q.xz);if(l>H_*.34+.5){ek(h,l-H_*.34,26.);return;}ek(h,max(l-H_*.022*(1.05-clamp(q.y/H_,0.,1.)),max(q.y-H_,-q.y-.5)),3.);float d=9.,t=q.y/H_,a=atan(q.z,q.x);
 for(int i=0;i<2;i++){float n=11.,f=(t-.10)/.90*n,j=clamp(floor(f)+float(i),0.,n);float y0=(.10+.90*j/n)*H_,r=H_*.25*(1.-j/(n+.5));float yy=q.y-y0,rr=r*(.62+.38*abs(sin(a*(3.+mod(j,3.))+j*1.9)));float e=max((l*.50+yy*.86)-rr*.50,-(yy+.22*l+.05*r));if(e<.35&&!KABA)e-=.10*(fb(vec3(q.xz*4.,q.y*7.))-.3)+.08*(.5-vor(q*6.).x);d=min(d,e);}ek(h,d*.6,26.);}
/* geniş taçlı ağaç; YES: doğal yeşil kalanların payı */
const float YES=MZ==0||MZ==5?.62:MZ==1?0.:MZ==3?.72:.55;
void yapa(vec3 q,float H_,float s,inout H h){float l=length(q-vec3(0,H_*.7,0));if(l>H_*.55+.6){ek(h,l-H_*.55,4.);return;}ek(h,cap(q,vec3(0,-.5,0),vec3(.12*sin(s*9.),H_*.6,.1*cos(s*7.)),H_*.045,H_*.02),3.);
 for(int i=0;i<4;i++){float f=float(i),a=f*1.7+s*6.;vec3 c=vec3(cos(a)*H_*.20*min(f,1.),H_*(.80-.13*min(f,1.)+.04*sin(a*3.)),sin(a)*H_*.20*min(f,1.));float r=H_*(.24-.03*min(f,1.));float d=el(q-c,vec3(r,r*.72,r));if(d<.5){d-=(f2(q*1.7+c+s*7.)-.5)*.6;if(!KABA&&d<.25){vec2 v=vor(q*5.);d-=(.62-v.x)*.20;}}else d-=.28;ek(h,d*.66,4.+(fract(s*7.31)<YES?.5:0.)+.01*floor(h1(s+f)*9.));}}
/* çatılı uzak yapı */
void kosk(vec3 q,float w,float k,inout H h){float bb=bx(q-vec3(0,1.9*k,0),vec3(w*1.6,2.2*k,w*1.4),0.);if(bb>.6){ek(h,bb,13.);return;}
 ek(h,bx(q-vec3(0,.25,0),vec3(w*1.12,.35,w*.92),.03),1.);ek(h,bx(q-vec3(0,1.4*k,0),vec3(w,1.15*k,w*.78),.02),13.);for(int i=0;i<4;i++){float x=(float(i)-1.5)*w*.66;ek(h,bx(vec3(q.x-x,q.y-1.4*k,abs(q.z)-w*.78),vec3(.09,1.2*k,.09),.01),27.);}ek(h,bx(vec3(q.x,abs(q.y-1.4*k)-1.08*k,q.z),vec3(w*1.04,.09,w*.82),.01),27.);
 {vec3 u=vec3(mod(q.x+w*.33,w*.66)-w*.33,q.y-1.45*k,q.z-w*.785);float d=bx(u,vec3(w*.22,.62*k,.02),0.);d=max(d,abs(q.x)-w*.95);ek(h,d,20.);ek(h,max(max(d-.05,abs(mod(u.x+.09,.18)-.09)-.022),-9.),6.);}
 vec3 c=q-vec3(0,2.55*k,0);float ax=max(abs(c.z)-w*.05,0.),e=ax*.50+c.y*.86-w*.62-.16*ss(w*.8,w*1.4,ax)-.10*ss(w*.9,w*1.5,abs(c.x));e=max(max(e,-(e+.16)),max(abs(c.x)-w*1.42,-c.y-.35));if(!KABA)e-=.035*abs(sin(c.x*13.))+.012*sin(ax*22.);ek(h,e*.62,12.);ek(h,bx(c-vec3(0,w*.75,0),vec3(w*1.44,.13,.13),.03),12.);}
void pagoda(vec3 q,float w,int n,inout H h){float bb=bx(q-vec3(0,float(n)*w*.62,0),vec3(w*2.,float(n)*w*.62+w*1.6,w*2.),0.);if(bb>.8){ek(h,bb,13.);return;}ek(h,bx(q-vec3(0,.2,0),vec3(w*1.35,.45,w*1.35),.04),1.);
 for(int i=0;i<n;i++){float f=float(i),k=w*(1.-f*.12),y=.6+f*w*1.12;vec3 u=q-vec3(0,y,0);if(abs(u.y-w*.5)>w*1.3)continue;ek(h,bx(u-vec3(0,w*.34,0),vec3(k,w*.36,k),.02),13.);ek(h,bx(vec3(abs(u.x)-k,u.y-w*.34,abs(u.z)-k),vec3(.10,w*.36,.10),.01),27.);{vec3 z=vec3(abs(u.x)-k*.45,u.y-w*.34,abs(u.z)-k);ek(h,bx(z,vec3(k*.22,w*.20,.03),0.),20.);}
  vec3 c=u-vec3(0,w*.68,0);float a=max(abs(c.x),abs(c.z)),g=abs(abs(c.x)-abs(c.z));float e=a*.42+c.y*.90-k*.62-.10*k*ss(k*1.0,k*1.75,a)*ss(k*.9,0.,g);e=max(max(e,-(e+.12)),max(a-k*1.62,-c.y-.4));if(!KABA)e-=.03*abs(sin((abs(c.x)>abs(c.z)?c.z:c.x)*12.));ek(h,e*.60,12.);}
 ek(h,cap(q,vec3(0,float(n)*w*1.12,0),vec3(0,float(n)*w*1.12+w*1.3,0),.12,.03),8.);}
void uzakdag(vec3 p,float z0,inout H h){if(p.z<z0+14.){float d=p.y-(4.+30.*pow(fb(vec3(p.x*.045+3.,2.,p.z*.03)),1.7)+3.*abs(ns(vec3(p.x*.2,1.,p.z*.2))-.5))*ss(z0,z0-22.,p.z);if(!KABA)d-=.8*(vor(p*vec3(.5,.22,.5)).x-.5);ek(h,d*.42,2.5);}}
#if MZ==0
/* vadi: ormanlı yamaçlar, kayalıklar, uzakta tapınak */
const float RD=36.,YH=26.,MX=150.;
float yer(vec2 p){float u=max(-p.y-31.,0.),k=abs(p.x+3.);return -.25+ss(0.,30.,u)*(3.+13.*arazi(p,2.))*(.55+.45*ss(4.,26.,k))+ss(16.,40.,k)*5.*ss(0.,14.,u);}
H map(vec3 p){float y=yer(p.xz);H h=H((p.y-y)*.62-(KABA?0.:.10*(fb(p*1.6)-.5)),5.);if(p.y-y>13.)return H((p.y-y)*.6-7.,5.);
 /* kaya çıkıntıları */{float k=ss(.55,.72,f2(vec3(p.xz*.085+9.,1.)))*ss(31.,37.,length(p.xz-vec2(0,3.5)));if(k>0.){float d=(p.y-y-k*(2.4+.05*max(-p.z-34.,0.))*(.5+1.1*f2(vec3(p.xz*.30,3.))));vec3 q=p*vec3(.42,.20,.42);vec2 v=vor(q);d+=(.4-min(v.y-v.x,.4))*1.5-.5*(fb(p*.9)-.5);ek(h,d*.42,2.);}}
 /* orman */for(int k=0;k<2;k++){float C=k==0?4.6:3.7;vec2 o=p.xz+(k==0?vec2(0):vec2(1.9,1.3));vec2 i=floor(o/C);for(int m=0;m<2;m++)for(int n=0;n<2;n++){vec2 f=fract(o/C),g=i+vec2(m==0?0.:(f.x>.5?1.:-1.),n==0?0.:(f.y>.5?1.:-1.));float a=h2(g+float(k)*31.),b=h2(g+77.);vec2 c=(g+.5+(vec2(a,b)-.5)*.5)*C-(k==0?vec2(0):vec2(1.9,1.3));if(c.y>-33.||h2(g+5.)<.18||abs(c.x+6.)<3.2&&c.y>-54.&&c.y<-44.)continue;float yy=yer(c);vec3 q=p-vec3(c.x,yy-.2,c.y);if(f2(vec3(c*.07,8.))+.25*(a-.5)>.52)cam(q,4.2+3.6*b,h);else yapa(q,3.6+2.4*b,a,h);}}
 {vec2 c=vec2(-6.,-49.);pagoda(p-vec3(c.x,yer(c)+.1,c.y),1.55,4,h);}uzakdag(p,-92.,h);return h;}
#elif MZ==1
/* kristal mağara: tepesi açık büyük oyuk */
const float RD=15.,YH=19.,MX=60.;
float kristal(vec3 p,vec3 b,vec3 e,float r,float H_){vec3 q=p-b;float t=dot(q,e);if(t<-1.||length(q)>H_+1.)return length(q)-H_*.8;vec3 u=normalize(cross(e,vec3(.3,.1,1))),w=cross(u,e);vec2 k=vec2(dot(q,u),dot(q,w));float a=mod(atan(k.y,k.x)+.5236,1.0472)-.5236,l=length(k)*cos(a);return max(l-r*(.86+.14*t/H_),l*.80+(t-H_)*.60);}
vec3 kume(float f){float s=mod(f,2.)<.5?-1.:1.;return vec3(s*(2.9+.62*f+.6*sin(f*3.)),-.2,f<7.5?-12.9-1.3*sin(f*2.3):-10.6+.30*f-1.*sin(f));}
H map(vec3 p){vec3 q=p-vec3(0,2.5,-1.);float d=-el(q,vec3(12.5+1.5*sin(p.y*.7),10.8,16.));/* derine giden geçit */{vec3 g=p-vec3(1.6,1.2,-20.);d=max(d,-(length(vec2(g.x+.15*g.z*.4,g.y*.82))-3.3-.3*sin(g.z)));}/* tepe açıklığı */{vec3 g=p-vec3(-1.2,7.0,-13.6);g.z+=max(g.y,0.)*3.6;g.y=min(g.y,0.);d=max(d,-(el(g,vec3(4.4+.5*sin(p.y),2.4,6.))));}
 if(d<2.4){d-=1.9*(f2(p*.36+3.)-.5);if(!KABA||d<.6){vec2 v=vor(p*vec3(.55,.36,.55)+2.);d+=(.42-min(v.y-v.x,.42))*1.15;vec2 w=vor(p*vec3(1.5,1.0,1.5));d+=(.34-min(w.y-w.x,.34))*.36;if(!KABA)d-=.20*(fb(p*2.6)-.5)+.05*sin(p.y*9.+4.*f2(p*.8));}}
 H h=H(d*.62,2.);
 /* sarkıt ve dikit */{vec2 C=vec2(1.5,1.5),i=floor(p.xz/C);for(int m=0;m<2;m++)for(int n=0;n<2;n++){vec2 f=fract(p.xz/C),g=i+vec2(m==0?0.:(f.x>.5?1.:-1.),n==0?0.:(f.y>.5?1.:-1.));float a=h2(g+3.),b=h2(g+61.);vec2 c=(g+.5+(vec2(a,b)-.5)*.6)*C;if(c.y>-7.)continue;vec2 e=vec2(c.x/12.5,(c.y+1.)/16.);float k=1.-dot(e,e);if(k<=.0)continue;float ty=2.5+10.8*sqrt(k);float L=1.2+3.2*b*b;vec3 u=p-vec3(c.x,ty+.5,c.y);if(a>.35&&length(c-vec2(-1.2,-14.))>5.4){float l=length(u.xz),R=.42*(.6+a)*(1.+u.y/L);ek(h,max(l-max(R,0.)-.05*sin(u.y*7.+a*9.)*(R>0.?1.:0.),-u.y-L)*.55,2.);}if(b>.55&&c.y<-10.5){vec3 z=p-vec3(c.x,-.3,c.y);float hh=.7+2.1*a,o=clamp(1.-z.y/hh,0.,1.);ek(h,max((length(z.xz)-.52*(.35+.5*a)*o*sqrt(o+.05)-.22*exp(-max(z.y,0.)*3.5)-.09*(fb(p*3.)-.5))*.6,z.y-hh),2.);}}}
 /* kristal kümeleri */for(int i=0;i<14;i++){float f=float(i);float s=mod(f,2.)<.5?-1.:1.;vec3 b=kume(f);vec3 dq=p-b;if(dot(dq,dq)>25.){ek(h,length(dq)-4.4,24.);continue;}for(int j=0;j<6;j++){float g=float(j),a=g*1.05+f,r=j==0?0.:.36+.1*sin(g*4.+f);vec3 e=normalize(vec3(cos(a)*r*1.25-s*.10,1.,sin(a)*r+.12));float H_=(j==0?3.3:1.1+1.5*h1(g+f*7.))*(.50+.75*h1(f+2.));ek(h,kristal(p,b+vec3(cos(a),0,sin(a))*r*.5,e,H_*.115+.05,H_)*.75,24.+.1*mod(f+floor(g*.5),3.));}}
 /* yer */{float y=-.05+.5*ss(-9.,-14.,p.z)*f2(p*.6);ek(h,(p.y-y)*.8-.05*(fb(p*3.)-.5),5.);}return h;}
#elif MZ==2
/* ulu ağaç: halatlı dev gövde, kökler, geniş taç, arkada orman */
const float RD=16.,YH=21.,MX=130.;
float yer(vec2 p){float u=max(-p.y-26.,0.);float g=length(p-vec2(0,-15.));return .62*ss(5.4,.8,g)*(.8+.3*f2(vec3(p*.6,1.)))-.02+ss(0.,40.,u)*(3.+11.*arazi(p,6.));}
void ulu(vec3 p,inout H h){{vec3 q=p-vec3(0,.5,-15.);float l=length(q.xz);if(l<9.5&&q.y<16.){float a=atan(q.z,q.x),w=q.x+.30*sin(q.y*.55);l=length(vec2(w,q.z));float k=1.50*(1.+1.55*exp(-max(q.y,0.)*1.05)*(.40+.60*abs(sin(a*3.+.6)))-.36*ss(.0,6.2,q.y));float d=l-k;if(d<.6&&!KABA)d-=.20*(abs(sin(a*7.+ns(vec3(a*3.,q.y*.5,1.))*6.+q.y*.5))-.5)+.13*(fb(vec3(q.xz*2.4,q.y*1.0))-.5)+.05*(fb(vec3(q.xz*8.,q.y*3.))-.5);d=max(d,q.y-6.4);
   d=sm(d,cap(q,vec3(-.1,5.0,.1),vec3(-2.9,7.6,1.0),.78,.40),.8);d=sm(d,cap(q,vec3(-2.9,7.6,1.),vec3(-6.0,8.7,1.6),.40,.12),.3);d=sm(d,cap(q,vec3(.1,5.1,0),vec3(3.0,7.9,.8),.76,.36),.8);d=sm(d,cap(q,vec3(3.0,7.9,.8),vec3(6.1,8.8,1.5),.36,.11),.3);d=sm(d,cap(q,vec3(0,5.6,0),vec3(.4,10.2,-.6),.72,.26),.7);d=sm(d,cap(q,vec3(-1.6,6.4,.6),vec3(-1.9,9.8,1.3),.32,.10),.3);d=sm(d,cap(q,vec3(1.7,6.7,.5),vec3(2.0,10.0,1.1),.30,.09),.3);d=sm(d,cap(q,vec3(-3.4,7.8,1.),vec3(-4.6,9.8,1.8),.24,.08),.2);d=sm(d,cap(q,vec3(3.5,8.0,.9),vec3(4.7,9.9,1.7),.22,.08),.2);
   if(!KABA&&d<.3)d-=.05*(fb(p*vec3(5.,2.5,5.))-.5);ek(h,d*.55,3.);
   float ip=length(vec2(l-k-.06,q.y-2.35-.07*sin(a*2.)))-.13;ek(h,(ip+.022*sin(a*46.+q.y*40.))*.6,15.);{float b=.42,g=mod(a+b*.5,b)-b*.5;vec3 z=vec3(l*sin(g),q.y-1.86,l*cos(g)-k-.16);if(q.z>-.5)ek(h,bx(z+vec3(.05*sin(q.y*16.),0,0),vec3(.10,.34,.012),0.)*.8,15.5);}}else ek(h,max(l-9.,q.y-15.5)>0.?max(l-9.,q.y-15.5):.3,3.);}
 /* taç */for(int i=0;i<13;i++){float f=float(i);vec3 c=i==0?vec3(.2,13.6,-15.8):i<7?vec3((f-3.5)*2.55,9.5+.9*sin(f*2.7)-.22*abs(f-3.5),-13.7+.8*sin(f*4.)):vec3((f-9.5)*2.2,12.0+.5*sin(f*5.)-.24*abs(f-9.5)*abs(f-9.5)*.5,-15.2+.9*cos(f*3.));vec3 r=i==0?vec3(3.4,1.9,2.4):i<7?vec3(1.70,1.15,1.5):vec3(1.75,1.45,1.6);float d=el(p-c,r);if(d>1.){ek(h,d-.5,4.);continue;}d-=(f2(p*.95+c)-.5)*1.5;if(!KABA&&d<.35){vec2 v=vor(p*4.2);d-=(.62-v.x)*.24;vec2 w=vor(p*9.);d-=(.6-w.x)*.10;}ek(h,d*.60,4.+.01*floor(h1(f)*9.));}
 /* sarkan çiçekli dallar */for(int i=0;i<9;i++){float f=float(i);vec3 q=p-vec3((f-4.)*1.75+.4*sin(f*5.),9.2-.12*abs(f-4.)*abs(f-4.),-12.7+.5*sin(f*3.));float L=1.6+1.5*h1(f+3.);if(abs(q.x)>1.||q.y>.6||q.y<-L-.6)continue;q.x-=.12*sin(q.y*1.7+f);float d=length(q.xz)-.20*(1.+q.y/L)-.10;d-=(.6-vor(p*6.).x)*.22;ek(h,max(d,-q.y-L)*.6,4.05);}}
H map(vec3 p){float y=yer(p.xz);H h=H((p.y-y)*.65-(KABA?0.:.06*(fb(p*2.2)-.5)),5.);
 {const float K_=.66;vec3 m=vec3(0,.35,-15.);H g=H(1e3,0.);ulu((p-m)/K_+m,g);ek(h,g.d*K_,g.id);}
 /* arka orman */if(p.z<-24.){float C=4.4;vec2 i=floor(p.xz/C);for(int m=0;m<2;m++)for(int n=0;n<2;n++){vec2 f=fract(p.xz/C),g=i+vec2(m==0?0.:(f.x>.5?1.:-1.),n==0?0.:(f.y>.5?1.:-1.));float a=h2(g),b=h2(g+77.);vec2 c=(g+.5+(vec2(a,b)-.5)*.5)*C;if(c.y>-29.||a<.12)continue;vec3 q=p-vec3(c.x,yer(c)-.2,c.y);if(b>.45)cam(q,4.4+3.*a,h);else yapa(q,3.8+2.*a,b,h);}}else ek(h,p.z+25.,4.);
 for(int i=0;i<7;i++){float f=float(i);vec3 c=vec3((f-3.)*1.7+.5*sin(f*7.),.15,-12.9-.8*sin(f*3.));ek(h,tas(p,c,vec3(.75,.5,.6)*(.6+.6*h1(f)),f),2.);}uzakdag(p,-90.,h);return h;}
#elif MZ==3
/* göl: karşı kıyı, çamlar, göl evi, dağlar */
const float RD=44.,YH=30.,MX=190.;
float yer(vec2 p){float ky=-47.+2.6*sin(p.x*.13+1.)+1.2*sin(p.x*.41);float u=ky-p.y;return mix(-.9,.25+1.1*ss(0.,5.,u)+ss(5.,46.,u)*(1.+13.*arazi(p,4.)*(.35+.65*ss(6.,30.,abs(p.x+4.)))),ss(-1.6,.8,u));}
H map(vec3 p){float y=yer(p.xz);H h=H((p.y-y)*.62-(KABA?0.:.10*(fb(p*1.6)-.5)),5.);if(p.y-y>13.)return H((p.y-y)*.6-7.,5.);
 {float k=ss(.55,.70,f2(vec3(p.xz*.09+4.,1.)))*ss(.5,2.2,y);if(k>0.){float d=(p.y-y-k*3.4*(.5+1.1*f2(vec3(p.xz*.30,3.))));vec2 v=vor(p*vec3(.42,.20,.42));d+=(.4-min(v.y-v.x,.4))*1.5-.5*(fb(p*.9)-.5);ek(h,d*.42,2.);}}
 for(int k=0;k<2;k++){float C=k==0?4.4:3.5;vec2 s=k==0?vec2(0):vec2(1.7,1.2),o=p.xz+s;vec2 i=floor(o/C);for(int m=0;m<2;m++)for(int n=0;n<2;n++){vec2 f=fract(o/C),g=i+vec2(m==0?0.:(f.x>.5?1.:-1.),n==0?0.:(f.y>.5?1.:-1.));float a=h2(g+float(k)*31.),b=h2(g+77.);vec2 c=(g+.5+(vec2(a,b)-.5)*.5)*C-s;float yy=yer(c);if(yy<.6||h2(g+5.)<.12||length(c-vec2(-5.5,-50.))<5.)continue;vec3 q=p-vec3(c.x,yy-.2,c.y);if(b+.3*f2(vec3(c*.08,8.))>.38)cam(q,3.6+3.6*a,h);else yapa(q,3.2+1.8*b,a,h);}}
 {vec3 q=p-vec3(-5.5,1.0,-51.);q.xz=R2(.30)*q.xz;kosk(q,2.0,1.05,h);}
 for(int i=0;i<12;i++){float f=float(i);vec3 c=vec3((f-5.5)*4.6+2.*sin(f*7.),-.1,-46.5+2.6*sin(((f-5.5)*4.6)*.13+1.)*-1.+1.2*sin(f*3.));float d=length(p-c)-2.;if(d>1.5){ek(h,d,2.);continue;}ek(h,tas(p,c,vec3(1.5,.95,1.1)*(.5+.7*h1(f)),f),2.);}uzakdag(p,-100.,h);return h;}
#elif MZ==5
/* şelale kanyonu: yosunlu uçurumlar, iki basamaklı şelale */
const float RD=17.,YH=21.,MX=90.;
float yer(vec2 p){float x=abs(p.x)-.5*sin(p.y*.4),g=f2(vec3(p*.5,3.));float a=ss(-14.6,-16.0,p.y+.9*sin(p.x*.8)+1.2*g)*(4.2+.8*g)+ss(-18.2,-19.6,p.y+1.2*g+.5*x*0.)*(4.6+1.6*g);float b=ss(3.4,5.6,x+1.4*g)*(4.6+2.4*g)+ss(6.4,9.,x+1.6*g)*(4.+3.*g);return -.15+max(a,b)+ss(0.,40.,-p.y-24.)*(4.+9.*arazi(p,3.));}
H map(vec3 p){float y=yer(p.xz);if(p.y-y>6.)return H((p.y-y)*.34,2.);float d=(p.y-y)*.36;if(!KABA||d<.6){vec2 v=vor(p*vec3(.62,.34,.62)+3.);d+=(.42-min(v.y-v.x,.42))*.62;vec2 w=vor(p*vec3(1.6,.9,1.6));d+=(.34-min(w.y-w.x,.34))*.22;if(!KABA)d-=.12*(fb(p*2.6)-.5)+.035*sin(p.y*7.+4.*f2(p*.8));}H h=H(d*.72,2.);
 /* su perdeleri */for(int i=0;i<2;i++){float z0=i==0?-15.2:-18.9,t=i==0?4.35:9.6,b=i==0?-.4:4.2;vec3 q=p-vec3(.15*float(i),0,z0);float w=(i==0?1.15:.90)+.10*sin(p.y*.9+2.)+.40*pow(1.-clamp((p.y-b)/(t-b),0.,1.),2.)+.30*(ns(vec3(p.y*.8,sign(p.x)*3.,4.))-.5)+.12*(ns(vec3(p.y*4.,sign(p.x)*3.,1.))-.5);float e=max(abs(q.x)-w,max(p.y-t,b-p.y));float s=q.z-.30*(1.-pow(clamp((p.y-b)/(t-b),0.,1.),2.))*1.6+.10*ns(vec3(p.x*5.,p.y*.5,1.));ek(h,max(e,abs(s)-.10)*.6,23.);}
 /* su birikintisi ve köpük */ek(h,max(p.y-.03,length((p.xz-vec2(0,-12.6))*vec2(1.,1.5))-4.6)*.8,23.4);for(int i=0;i<6;i++){float f=float(i);ek(h,length(p-vec3((f-2.5)*.46,-.02,-14.5+.12*sin(f*4.)))-.34-.08*fb(p*6.),23.2);}
 for(int i=0;i<14;i++){float f=float(i);vec3 c=vec3((f-6.5)*1.05+.5*sin(f*7.),0,-13.4+1.6*sin(f*2.6));if(abs(c.x)<1.5&&c.z<-12.5)continue;ek(h,tas(p,c,vec3(.75,.5,.6)*(.5+.8*h1(f)),f),2.);}
 /* sırtlarda ağaçlar, sarkan çalılar */for(int i=0;i<16;i++){float f=float(i);float s=mod(f,2.)<.5?-1.:1.;vec2 c=i<8?vec2(s*(6.0+.9*f*.5),-13.4-1.5*h1(f)-.3*f):vec2((f-11.5)*2.4,-21.5-2.*h1(f));float yy=yer(c);vec3 q=p-vec3(c.x,yy-.3,c.y);if(length(q-vec3(0,2.,0))>5.5){ek(h,length(q-vec3(0,2.,0))-4.4,4.);continue;}if(h1(f+3.)>.5)cam(q,3.8+2.2*h1(f),h);else yapa(q,3.2+1.6*h1(f+1.),h1(f),h);}
 for(int i=0;i<10;i++){float f=float(i);float s=mod(f,2.)<.5?-1.:1.;vec2 c=vec2(s*(1.9+.42*f),-15.6-.5*sin(f*3.));ek(h,yap(p,vec3(c.x,yer(c)+.15,c.y+.4),vec3(.75,.5,.6),6.),4.2);}return h;}
#else
/* bahçe: kiraz ve akçaağaçlar, köşk, pagoda, budanmış çalılar, tepeler */
const float RD=23.,YH=24.,MX=150.;
float yer(vec2 p){float u=max(-p.y-20.,0.);return -.1+.45*ss(0.,7.,u)+(u>10.?ss(10.,42.,u)*(3.+14.*arazi(p,9.)):0.);}
H map(vec3 p){float y=yer(p.xz);H h=H((p.y-y)*.65-(KABA?0.:.10*(fb(p*1.1)-.5)),5.);
 {vec3 q=p-vec3(-8.6,yer(vec2(-8.6,-32.))+.1,-32.);pagoda(q,1.75,5,h);}{vec3 q=p-vec3(7.6,yer(vec2(7.6,-26.5)),-26.5);q.xz=R2(.42)*q.xz;kosk(q,2.5,1.15,h);}
 /* kiraz ve akçaağaçlar */for(int i=0;i<9;i++){float f=float(i);vec2 c=i==0?vec2(-3.6,-23.5):i==1?vec2(3.2,-24.5):i==2?vec2(-13.,-24.):i==3?vec2(12.6,-22.8):i==4?vec2(.2,-29.5):i==5?vec2(-4.4,-31.):i==6?vec2(3.6,-33.):i==7?vec2(-18.,-28.):vec2(17.5,-28.);yapa(p-vec3(c.x,yer(c)-.2,c.y),4.4+2.2*h1(f+4.),h1(f),h);}
 /* budanmış yuvarlak çalılar ve kayalar */for(int i=0;i<16;i++){float f=float(i);vec2 c=vec2((f-7.5)*2.1+.8*sin(f*5.),-20.6-1.5*h1(f+9.));float r=.55+.55*h1(f);vec3 q=p-vec3(c.x,yer(c)+r*.35,c.y);float d=length(q)-r;if(d>1.){ek(h,d-.3,4.2);continue;}if(mod(f,4.)<.5){ek(h,tas(p,vec3(c.x,yer(c)+.2,c.y),vec3(r*1.1,r*.8,r*.9),f),2.);}else{d=el(q,vec3(r*1.15,r*.8,r));if(!KABA)d-=(.55-vor(p*9.).x)*.10;ek(h,d*.7,4.2);}}
 /* bahçe duvarı */{vec3 q=p-vec3(0,yer(vec2(p.x,-25.6))*.3+.75,-25.6);if(abs(p.x)>1.8){ek(h,bx(q,vec3(60.,.85,.18),.02),13.);vec3 c=q-vec3(0,.95,0);float e=max(abs(c.z)*.55+c.y*.83-.22,-c.y-.02);if(!KABA)e-=.02*abs(sin(p.x*12.));ek(h,e*.7,12.);}}
 /* orman */if(p.z<-34.){float C=4.4;vec2 i=floor(p.xz/C);for(int m=0;m<2;m++)for(int n=0;n<2;n++){vec2 f=fract(p.xz/C),g=i+vec2(m==0?0.:(f.x>.5?1.:-1.),n==0?0.:(f.y>.5?1.:-1.));float a=h2(g),b=h2(g+77.);vec2 c=(g+.5+(vec2(a,b)-.5)*.5)*C;if(c.y>-40.||a<.12)continue;vec3 q=p-vec3(c.x,yer(c)-.2,c.y);if(b>.40)cam(q,4.6+3.4*a,h);else yapa(q,4.+2.*a,b,h);}}else ek(h,p.z+35.,4.);
 uzakdag(p,-92.,h);return h;}
#endif
vec3 nor(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*map(p+k.xyy*e).d+k.yyx*map(p+k.yyx*e).d+k.yxy*map(p+k.yxy*e).d+k.xxx*map(p+k.xxx*e).d+vec3(0,1e-6,0));}
thread_local float SU=0.;struct M{vec3 c;float s;float is;float kab;};/* renk, boyanma (0 kendi rengi, .5 kaya, 1 yaprak), ışıma, pürüz */
M mal(vec3 p,vec3 n,float id){M m=M(vec3(.4),0.,0.,.4);int i=int(floor(id+.001));float fr=id-floor(id+.001),f=fb(p*.9),g=fb(p*5.);
 if(i==1){float r=h3(floor(p*vec3(1.35,2.4,1.35)+.5));m.c=vec3(.40,.38,.36)*(.6+.55*g)*(.8+.4*r);m.s=.5;}
 else if(i==2){m.c=vec3(.46)*(.42+.80*g);m.c*=mix(1.,.55,ss(.45,.7,fb(p*vec3(.5,1.6,.5))));m.c*=.80+.4*h3(floor(p*vec3(.5,1.3,.5)));float y=ss(.45,.75,n.y*.6+f*.7);if(MZ==1){m.c*=mix(vec3(1.,.96,.94),vec3(.70,.74,.86),ss(.35,.65,fb(vec3(p.x*.2,p.y*.9,p.z*.2))));m.s=.5;}else{m.c=mix(m.c,vec3(.17,.24,.09)*(.6+.7*g),y*(fr>.3?.55:.8));m.s=.5*(1.-y);}m.kab=.8;}
 else if(i==3){float s=fb(vec3(p.x*4.,p.y*1.2,p.z*4.));m.c=vec3(.25,.17,.12)*(.35+1.35*s);m.c=mix(m.c,vec3(.12,.17,.06),ss(.55,.80,fb(p*1.2+2.)+.18*n.y)*.6);m.kab=1.;}
 else if(i==4){float k=vor(p*(MZ==2?6.:5.)).x;m.c=vec3(mix(.92,.30,ss(.12,.75,k)))*(.62+.76*f2(p*.7+fr*31.));m.s=1.;m.kab=.3;if(fr>.45){float r=fract(fr*100.*.37);m.c*=mix(vec3(.24,.40,.13),vec3(.42,.44,.12),r);m.s=0.;}else if(fr>.15){m.c*=vec3(.24,.42,.14);m.s=0.;}}
 else if(i==26){float k=vor(p*5.).x;m.c=mix(vec3(.17,.27,.13),vec3(.035,.085,.055),ss(.1,.7,k))*(.7+.7*f2(p*.35));m.kab=.4;}
 else if(i==5){m.c=mix(vec3(.13,.20,.07),vec3(.28,.30,.12),f)*(.6+.8*g);m.c=mix(m.c,vec3(.24,.19,.13)*(.6+.8*g),ss(.5,.68,fb(p*.45+5.)));if(MZ==1){m.c=vec3(.42)*(.45+.8*g);m.s=.5;}m.kab=.7;}
 else if(i==6||i==27){float s=fb(vec3(p.x*3.,p.y*4.,p.z*3.));m.c=i==6?mix(vec3(.13,.07,.04),vec3(.38,.23,.13),s):vec3(.62,.10,.06)*(.6+.6*s);}
 else if(i==8){m.c=vec3(.75,.52,.20)*(.6+.5*g);}
 else if(i==12){m.c=vec3(.15,.17,.21)*(.6+.9*fb(p*3.));m.c=mix(m.c,vec3(.13,.18,.08),ss(.6,.8,f)*.5);m.kab=.3;}
 else if(i==13){m.c=vec3(.70,.64,.54)*(.7+.35*g);m.c=mix(m.c,vec3(.36,.28,.20),ss(.52,.75,fb(p*1.3))*.5);}
 else if(i==15){m.c=vec3(.80,.70,.50)*(.75+.35*g);if(fr>.3)m.c=vec3(.95,.93,.88);}
 else if(i==20){m.c=vec3(1.,.62,.26);m.is=.75;}
 else if(i==23){m.c=fr>.3?vec3(.05,.17,.18)*(.7+.6*f2(p*vec3(1.,1.,3.))):vec3(.66,.80,.88)*(.55+.6*ns(vec3(p.x*9.,p.y*.7,2.)));m.is=fr>.3?-1.:-2.;m.kab=.0;}
 else if(i==24){int k=int(floor(fr*10.+.5));m.c=k==0?vec3(.62,.28,1.):k==1?vec3(.24,.66,1.):vec3(1.,.36,.82);float w=ss(.05,.0,abs(f2(p*vec3(1.7,.6,1.7)+n*.6)-.5)),t=ss(-.2,3.2,p.y);m.c=mix(m.c*(.35+.45*g+.55*t),vec3(.92,.94,1.),.10+.38*w*t+.25*ss(.55,.95,n.y));m.is=.22+.45*t+.25*w;m.kab=0.;}
 return m;}
float golge(vec3 p,vec3 l,float mx,float k){KABA=true;float r=1.,t=.10;for(int i=0;i<34;i++){float d=map(p+l*t).d;r=min(r,k*d/t);t+=clamp(d,.12,2.2);if(r<.01||t>mx)break;}KABA=false;r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
float aoo(vec3 p,vec3 n){float a=0.,w=1.,o=MZ==1||MZ==2?.8:1.2;for(int i=1;i<7;i++){float h=o*(.06*float(i)*float(i)*.6+.03);a+=max(h-map(p+n*h).d*1.3,0.)*w/h;w*=.80;}return clamp(1.-a*.27,0.,1.);}
/* kristallerin kayaya vuran ışığı */
#if MZ==1
float yansi(vec3 p,vec3 n){float r=0.;for(int i=0;i<14;i++){float f=float(i);vec3 d=MZ==1?kume(f)+vec3(0,1.3,.4)-p:vec3(1);float q=dot(d,d);r+=(.55+.75*h1(f+2.))*max(dot(n,d)/sqrt(q)*.75+.25,0.)/(q*.35+.8);}return r;}
#else
float yansi(vec3 p,vec3 n){return SU;}
#endif
