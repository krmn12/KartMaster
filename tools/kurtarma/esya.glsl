#version 300 es
precision highp float;precision highp int;
/* Kurtarma eşyaları: kafes, kilit, zincir, düğme, ağırlık, yiyecek... Bir kez çizilir, oyun hazır resmi kullanır. */
uniform vec2 uRes;uniform int uTur;uniform float uV,uBoy;out vec4 O;
#define PI 3.14159265
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.5+ns(p*2.03+3.)*.27+ns(p*4.1+7.)*.15+ns(p*8.3)*.08;}
mat2 R2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float el(vec3 p,vec3 r){float k=length(p/r),q=length(p/(r*r));return k*(k-1.)/max(q,1e-4);}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float t=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*t)-mix(r1,r2,t);}
float cy(vec3 p,float r,float h,float k){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+k;return min(max(d.x,d.y),0.)+length(max(d,0.))-k;}
float cz(vec3 p,float r,float h,float k){return cy(p.xzy,r,h,k);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float tor(vec3 p,float R,float r){return length(vec2(length(p.xy)-R,p.z))-r;}
struct H{float d;float id;};void ek(inout H h,float d,float id){if(d<h.d)h=H(d,id);}
/* 1 koyu demir 2 parlak çelik 3 altın/pirinç 4 ahşap 5 koyu ahşap 6 kırmızı parlak 7 siyah 8 elma 9 yaprak 10 kemik 11 havuç 12 muz 13 balık 14 cam ışık 15 taş 16 buz 17 kart 18 kart kenarı 19 yeşil ışık 20 parlak kırmızı ışık 21 kalp 22 varil 23 kauçuk 24 ip */
float yildiz(vec2 p,float r,float k){float a=atan(p.x,p.y),n=PI/5.;a=mod(a+n,2.*n)-n;vec2 q=length(p)*vec2(cos(a),abs(sin(a)));q-=r*vec2(1,0);vec2 e=vec2(k*cos(n),k*sin(n))*r-r*vec2(1,0);q-=e*clamp(dot(q,e)/dot(e,e),0.,1.);vec2 w=vec2(-e.y,e.x);return length(q)*sign(q.y*e.x*-1.+q.x*e.y);}
float maca(vec2 p,float s){p/=s;p.x=abs(p.x);vec2 q=vec2(p.x,-p.y+.12);float a=length(q-vec2(.27,.30))-.29;vec2 t=q;float u=max(dot(t-vec2(0,-.62),normalize(vec2(.80,-.62))),t.y-.13);float d=sm(a,u,.06);d=min(d,max(p.x-.05-.16*clamp(-(p.y+.28)*1.6,0.,1.)*clamp(-(p.y+.28)*1.6,0.,1.),abs(p.y+.45)-.22));return d*s;}
float cizik(vec3 p){return fb(p*vec3(6.,40.,6.));}
H map(vec3 p){H h=H(9.,0.);int t=uTur;
 if(t==0||t==1){/* kafes: arka / ön */float z=t==0?-.42:.42;vec3 q=p;for(int s=0;s<2;s++){float x=s==0?-.86:.86;ek(h,bx(q-vec3(x,0,z),vec3(.075,.92,.075),.02),1.);for(int j=0;j<4;j++)ek(h,length(q-vec3(x,-.72+float(j)*.48,z+.075))-.028,2.);}
  ek(h,bx(q-vec3(0,.90,z),vec3(.96,.085,.085),.02),1.);ek(h,bx(q-vec3(0,-.90,z),vec3(.96,.085,.085),.02),1.);
  if(t==0){for(int i=0;i<7;i++)ek(h,cy(q-vec3(-.63+float(i)*.21,0,z),.032,.88,.01),2.);ek(h,bx(q-vec3(0,.97,0),vec3(.98,.045,.52),.02),1.);ek(h,bx(q-vec3(0,-.96,0),vec3(.98,.05,.52),.02),5.);}
  else{for(int i=0;i<2;i++){float x=i==0?-.68:.68;ek(h,cy(q-vec3(x,0,z),.036,.88,.01),2.);ek(h,cy(q-vec3(x*.80,0,z),.040,.88,.01),1.);}for(int i=0;i<7;i++)ek(h,length(q-vec3(-.81+float(i)*.27,.90,z+.085))-.026,2.);ek(h,tor((q-vec3(0,1.07,.1)),.075,.026),2.);for(int i=0;i<2;i++){float y=i==0?.42:-.42;ek(h,cy(q-vec3(-.53,y,z+.05),.055,.09,.015),2.);}}}
 else if(t==2){/* kapı */vec3 q=p;for(int s=0;s<2;s++){float x=s==0?-.50:.50;ek(h,bx(q-vec3(x,0,0),vec3(.050,.80,.045),.015),1.);ek(h,bx(q-vec3(0,s==0?-.78:.78,0),vec3(.55,.050,.045),.015),1.);}for(int i=0;i<3;i++)ek(h,cy(q-vec3(-.29+float(i)*.29,0,0),.029,.78,.01),2.);ek(h,bx(q-vec3(0,-.30,0),vec3(.52,.038,.040),.015),1.);ek(h,bx(q-vec3(.44,.0,.05),vec3(.11,.15,.03),.02),1.);}
 else if(t==3||t==4){/* asma kilit */vec3 q=p-vec3(0,-.22,0);float g=bx(q,vec3(.56,.46,.20),.12);ek(h,g,3.);ek(h,bx(q-vec3(0,0,.03),vec3(.45,.35,.20),.09),3.);for(int i=0;i<4;i++){vec2 s=vec2(i%2==0?-1.:1.,i<2?-1.:1.);ek(h,length(q-vec3(s*vec2(.44,.34),.20))-.045,2.);}ek(h,max(min(length(q.xy-vec2(0,.07))-.095,bx(vec3(q.xy-vec2(0,-.09),0.),vec3(.042,.14,1.),.01)),abs(q.z-.235)-.012),7.);
  vec3 u=p-vec3(0,.24,0);if(t==4){u-=vec3(-.32,0.,0);u.xy=R2(.62)*u.xy;u+=vec3(-.32,0.,0);u.y-=.10;}float a=u.y>.18?length(vec2(length(u.xy-vec2(0,.18))-.32,u.z)):length(vec2(abs(u.x)-.32,u.z));a=max(a-.082,-(u.y+(t==4&&u.x>0.?.10:.32)));ek(h,a,2.);}
 else if(t==5){vec3 q=p;q.y-=clamp(q.y,-.34,.34);ek(h,tor(q,.36,.135),1.);}
 else if(t==6){ek(h,cap(p,vec3(0,-.70,0),vec3(0,.70,0),.140,.140),1.);ek(h,bx(p,vec3(.115,.62,.30),.11),1.);}
 else if(t==7){/* ağırlık */vec3 q=p-vec3(0,-.18,0);float w=mix(.74,.50,clamp((q.y+.6)/1.15,0.,1.));ek(h,(length(vec2(length(q.xz)))-w)*.85>abs(q.y)-.58?(length(q.xz)-w)*.9:abs(q.y)-.58,1.);h.d=max((length(q.xz)-w)*.92,abs(q.y)-.58)-.02;ek(h,tor(p-vec3(0,.62,0),.18,.062),2.);ek(h,cy(q-vec3(0,-.42,0),.745,.05,.02),2.);}
 else if(t==8){/* sandık */vec3 q=p;q.xz=R2(.30)*q.xz;ek(h,bx(q,vec3(.66),.03),4.);for(int i=0;i<2;i++){float s=i==0?-1.:1.;ek(h,bx(q-vec3(0,s*.60,0),vec3(.72,.10,.72),.02),5.);ek(h,bx(q-vec3(s*.60,0,0),vec3(.10,.72,.72),.02),5.);ek(h,bx(q-vec3(0,0,s*.60),vec3(.72,.72,.0),.02),5.);h.d=h.d;}vec3 e=q;e.xy=R2(.785)*e.xy;ek(h,max(bx(e-vec3(0,0,.67),vec3(.085,.86,.04),.01),bx(q,vec3(.62,.62,.8),.0)),5.);for(int i=0;i<4;i++){vec2 s=vec2(i%2==0?-1.:1.,i<2?-1.:1.);ek(h,length(q-vec3(s*.61,.73))-.036,2.);}}
 else if(t==9){/* elma */vec3 q=p;float r=length(q.xz);float d=length(vec2(r-.22,(q.y+.05)*.94))-.44;d=sm(d,el(q-vec3(0,-.1,0),vec3(.5,.45,.5)),.1);d+=.012*cos(atan(q.z,q.x)*5.)*clamp(-q.y,0.,1.);ek(h,d,8.);ek(h,cap(q,vec3(0,.25,0),vec3(.10,.66,0),.030,.042),5.);vec3 l=q-vec3(.32,.60,.05);l.xy=R2(-.45)*l.xy;ek(h,el(l,vec3(.25,.115,.03)),9.);}
 else if(t==10){vec3 q=p;q.xy=R2(.5)*q.xy;float d=cap(q,vec3(-.42,0,0),vec3(.42,0,0),.155,.155);for(int i=0;i<4;i++){vec2 s=vec2(i%2==0?-1.:1.,i<2?-1.:1.);d=sm(d,length(q-vec3(s*vec2(.52,.17),0))-.21,.08);}ek(h,d,10.);}
 else if(t==11){vec3 q=p;q.xy=R2(-.35)*q.xy;float d=cap(q,vec3(0,.32,0),vec3(0,-.80,0),.30,.03);d+=.012*sin(q.y*34.+sin(atan(q.z,q.x)*2.)*2.);ek(h,d*.9,11.);for(int i=0;i<5;i++){float a=(float(i)-2.)*.34;ek(h,cap(q,vec3(0,.52,0),vec3(sin(a)*.42,.62+cos(a)*.36,.1*sin(float(i)*2.)),.055,.085),9.);}}
 else if(t==12){vec3 q=p-vec3(0,.46,0);for(int i=0;i<2;i++){vec3 u=q;u.xz=R2(i==0?.25:-.35)*u.xz;u.z-=i==0?.10:-.10;float a=atan(u.x,-u.y);float A=clamp(a,-.95,.95);vec3 c=vec3(sin(A),-cos(A),0)*.80;float r=.185*(1.-pow(abs(A)/1.12,4.));ek(h,(length(u-c)-r)*.9,abs(A)>.93?7.:12.);}ek(h,cap(p,vec3(-.62,.02,0),vec3(-.80,.30,0),.075,.055),9.);}
 else if(t==13){vec3 q=p;q.xy=R2(.35)*q.xy;float d=el(q-vec3(.08,0,0),vec3(.62,.30,.17));ek(h,d,13.);ek(h,sm(cap(q,vec3(-.48,0,0),vec3(-.84,.26,0),.05,.085),cap(q,vec3(-.48,0,0),vec3(-.84,-.26,0),.05,.085),.06),13.);ek(h,cap(q,vec3(.02,.26,0),vec3(-.22,.40,0),.05,.04),13.);ek(h,length(q-vec3(.44,.07,.13))-.055,7.);ek(h,length(q-vec3(.455,.085,.178))-.020,10.);}
 else if(t==14||t==15){/* düğme: 15 basılı */float b=t==15?.10:.30;ek(h,cz(p,.92,.12,.05),1.);ek(h,tor(p-vec3(0,0,.12),.76,.10),3.);for(int i=0;i<8;i++){float a=float(i)*.785+.39;ek(h,length(p-vec3(cos(a)*.76,sin(a)*.76,.21))-.045,2.);}ek(h,el(p-vec3(0,0,b*.5),vec3(.60,.60,b+.12)),t==15?19.:20.);}
 else if(t==16){/* altın mekanizma */float a=atan(p.y,p.x);float r=.80+.075*smoothstep(-.3,.3,sin(a*12.));ek(h,max(length(p.xy)-r,abs(p.z)-.11)-.02,3.);ek(h,tor(p-vec3(0,0,.13),.60,.055),2.);ek(h,max(yildiz(p.xy,.50,.48),abs(p.z-.15)-.06)-.015,3.);ek(h,el(p-vec3(0,0,.22),vec3(.17,.17,.10)),14.);}
 else if(t==17){/* varil */float r=.56+.12*cos(p.y*1.35);float a=atan(p.z,p.x);float g=.010*smoothstep(.93,1.,cos(a*14.));ek(h,max((length(p.xz)-r+g)*.95,abs(p.y)-.86),22.);for(int i=0;i<4;i++){float y=(i<2?-1.:1.)*(i%2==0?.70:.32);ek(h,max(abs(length(p.xz)-(.565+.12*cos(y*1.35)))-.028,abs(p.y-y)-.055)-.006,1.);}ek(h,cap(p,vec3(.12,.84,.1),vec3(.20,1.08,.12),.035,.028),24.);ek(h,length(p-vec3(.21,1.12,.12))-.055,14.);}
 else if(t==18){/* fener */ek(h,cy(p-vec3(0,-.72,0),.40,.07,.02),1.);ek(h,cy(p-vec3(0,.52,0),.38,.06,.02),1.);ek(h,max(length(p.xz)-(.36-.7*max(p.y-.55,0.)),abs(p.y-.70)-.14),1.);ek(h,tor(p-vec3(0,.98,0),.13,.035),2.);for(int i=0;i<6;i++){float a=float(i)*1.047+.3;ek(h,cy(p-vec3(cos(a)*.35,-.10,sin(a)*.35),.028,.60,.005),1.);}ek(h,el(p-vec3(0,-.16,0),vec3(.17,.34,.17)),14.);}
 else if(t==19){/* yaylı tampon */ek(h,cz(p,.92,.16,.06),23.);ek(h,tor(p-vec3(0,0,.12),.80,.12),6.);ek(h,cz(p-vec3(0,0,.1),.60,.14,.05),2.);for(int i=0;i<3;i++)ek(h,tor(p-vec3(0,0,.24),.14+float(i)*.15,.035),3.);}
 else if(t==20){float a=atan(p.y,p.x);float r=.76+.12*smoothstep(-.25,.25,sin(a*10.));float d=max(length(p.xy)-r,abs(p.z)-.11);float b=mod(a+.628,1.2566)-.628;vec2 q=length(p.xy)*vec2(cos(b),sin(b));d=max(d,-(length(q-vec2(.46,0))-.155));d=max(d,-(length(p.xy)-.12));ek(h,d-.02,1.);ek(h,max(abs(length(p.xy)-.20)-.05,abs(p.z)-.18)-.01,3.);ek(h,tor(p-vec3(0,0,.12),.66,.025),2.);}
 else if(t==21){/* pervane */for(int i=0;i<4;i++){vec3 q=p;q.xy=R2(float(i)*1.5708)*q.xy;q-=vec3(0,.50,0);q.xz=R2(.45)*q.xz;ek(h,el(q,vec3(.24,.44,.045)),2.);}ek(h,el(p,vec3(.17,.17,.20)),3.);}
 else if(t==27){/* makara */ek(h,bx(p-vec3(0,.70,0),vec3(.62,.16,.22),.05),1.);ek(h,max(tor(p-vec3(0,-.05,0),.42,.10),0.*p.x),3.);ek(h,cz(p-vec3(0,-.05,0),.36,.07,.02),5.);for(int i=0;i<2;i++)ek(h,bx(p-vec3(i==0?-.46:.46,.25,0),vec3(.05,.42,.10),.02),1.);ek(h,bx(p-vec3(0,-.05,.13),vec3(.50,.05,.03),.01),1.);ek(h,length(p-vec3(0,-.05,.17))-.08,2.);for(int i=0;i<2;i++)ek(h,length(p-vec3(i==0?-.40:.40,.70,.22))-.05,2.);}
 else if(t==28){float a=yildiz(p.xy,.92,.50);ek(h,max(a-.02,abs(p.z)-.20+max(0.,.34+a)*0.-min(.16,-a*.35))*.8-.03,3.);}
 else if(t==29){ek(h,cz(p,.86,.12,.05),3.);ek(h,tor(p-vec3(0,0,.13),.72,.07),3.);ek(h,max(maca(p.xy,.95),abs(p.z-.13)-.05)-.012,3.);}
 else if(t==30){vec3 q=p;q.x=abs(q.x);float d=sm(length(q-vec3(.34,.22,0))-.43,el((q-vec3(.10,-.12,0)),vec3(.52,.60,.40)),.05);q.xy=R2(-.62)*q.xy;d=sm(length(p-vec3(sign(p.x)*.33,.24,0))-.42,cap(p,vec3(sign(p.x)*.26,.12,0),vec3(0,-.66,0),.40,.05),.10);ek(h,d,21.);}
 else if(t==31){/* sürgülü geçit: dikey */ek(h,bx(p,vec3(.36,.95,.10),.03),1.);for(int i=0;i<5;i++)ek(h,bx(p-vec3(0,-.76+float(i)*.38,.10),vec3(.40,.055,.05),.02),2.);for(int i=0;i<10;i++)ek(h,length(p-vec3(i%2==0?-.27:.27,-.76+float(i/2)*.38,.16))-.038,3.);}
 else if(t==33){/* kart */ek(h,bx(p,vec3(.62,.88,.035),.03),17.);h.d=max(h.d,length(max(abs(p.xy)-vec2(.52,.78),0.))-.10);ek(h,max(abs(max(length(max(abs(p.xy)-vec2(.52,.78),0.))-.10,-9.)+.035)-.022,abs(p.z)-.050),18.);ek(h,max(maca(p.xy-vec2(0,.0),.72),abs(p.z)-.052),18.);}
 else if(t>=22&&t<=26){/* yüzey dokuları */ek(h,p.z,t==22?15.:t==23?4.:t==24?1.:16.);}
 return h;}
float kab(vec3 p,float id){/* yüzey kabartması */
 if(id==4.||id==5.||id==22.){vec3 q=uTur==17?vec3(atan(p.z,p.x)*.7,p.y*.25,1.):uTur==23?vec3(p.y,p.x*.22,1.+floor(p.y*2.)):uTur==8?vec3(p.x,p.y*.22,p.z):vec3(p.x,p.y*.25,p.z);float k=fb(q*9.);float g=abs(fract(k*5.+q.x*3.)-.5);return g*.012+k*.010;}
 if(id==1.)return fb(p*7.)*.022+fb(p*24.)*.006;if(id==15.)return fb(p*3.5)*.06+fb(p*13.)*.022;if(id==16.)return fb(p*2.6)*.05;if(id==10.||id==12.)return fb(p*6.)*.01;if(id==2.||id==3.)return uTur>=28&&uTur<=29?0.:fb(p*9.)*.006;return 0.;}
float yuz(vec3 p){H h=map(p);float d=h.d;
 if(uTur==23){float y=fract(p.y*2.+.0),e=min(y,1.-y);d+=.05*smoothstep(.055,.0,e);float x=fract(p.x*.5+floor(p.y*2.)*.37);d+=.05*smoothstep(.018,.0,min(x,1.-x));}
 if(uTur==22){vec2 g=vec2(p.x*1.+mod(floor(p.y*2.),2.)*.5,p.y*2.);vec2 f=fract(g),e=min(f,1.-f);float m=min(e.x,e.y*.5);d+=.09*smoothstep(.07,.0,m)-.05*h3(vec3(mod(floor(g.x),2.),mod(floor(g.y),4.),3.));}
 if(uTur==24){vec2 f=fract(p.xy*1.),e=min(f,1.-f);d+=.05*smoothstep(.03,.0,min(e.x,e.y));d-=.05*smoothstep(.055,.03,length(e-.12));d-=.022*smoothstep(.02,.0,abs(min(e.x,e.y)-.22))*0.;}
 if(uTur==25){float c=abs(fb(p*2.2+4.)-.5);d+=.035*smoothstep(.02,.0,c);}
 if(d<.2)d-=kab(p,h.id);return d;}
vec3 nor(vec3 p){vec2 k=vec2(1,-1)*.0022;return normalize(k.xyy*yuz(p+k.xyy)+k.yyx*yuz(p+k.yyx)+k.yxy*yuz(p+k.yxy)+k.xxx*yuz(p+k.xxx));}
vec3 cevre(vec3 r,float ru){float y=r.y;vec3 c=mix(vec3(.10,.085,.08),vec3(.34,.44,.62),smoothstep(-.25,.7,y));c+=vec3(2.2,1.9,1.45)*smoothstep(mix(.94,.55,ru),1.,dot(r,normalize(vec3(-.5,.75,.55))))*(1.-ru*.55);c+=vec3(.5,.75,1.2)*smoothstep(.72,1.,dot(r,normalize(vec3(.9,.15,.25))))*.7;return c;}
vec4 ciz(vec2 uv){bool dk=uTur>=22&&uTur<=26;vec3 ro=vec3(uv,3.),rd=vec3(0,0,-1);if(!dk){float a=uTur<=2?.05:.16;ro.yz=R2(-a)*ro.yz;rd.yz=R2(-a)*rd.yz;}
 float t=0.,d=1.;for(int i=0;i<170;i++){d=yuz(ro+rd*t);if(d<.001||t>6.)break;t+=d*.7;}if(t>6.||d>.01)return vec4(0);
 vec3 p=ro+rd*t,n=nor(p),v=-rd;float id=map(p).id;vec3 c=vec3(.5);float me=0.,ru=.6,em=0.;float n1=fb(p*5.+2.),n2=fb(p*17.);
 if(id==1.){c=mix(vec3(.17,.18,.21),vec3(.30,.32,.36),n1);float pas=smoothstep(.54,.72,fb(p*3.3+9.)+.12*n2);c=mix(c,vec3(.36,.17,.08),pas*.75);me=.85*(1.-pas);ru=mix(.42,.85,pas);}
 if(id==2.){c=mix(vec3(.50,.53,.58),vec3(.74,.77,.82),n1);me=.95;ru=.30;}if(id==3.){c=mix(vec3(.85,.52,.13),vec3(1.,.74,.27),n1);me=1.;ru=.26;if(uTur==28||uTur==29){c=vec3(1.,.78,.22);em=.22;me=.7;ru=.2;}}
 if(id==4.||id==5.||id==22.){vec3 q=uTur==17?vec3(atan(p.z,p.x)*.7,p.y*.25,1.):uTur==23?vec3(p.y,p.x*.22,1.+floor(p.y*2.)):vec3(p.x,p.y*.25,p.z);float k=fb(q*9.),g=fract(k*5.+q.x*3.);c=mix(vec3(.36,.19,.09),vec3(.68,.43,.22),g*.7+k*.3);if(uTur==23)c*=.80+.4*h3(vec3(floor(p.y*2.),2.,1.));if(id==5.)c*=vec3(.66,.60,.56);if(id==22.){c=mix(vec3(.50,.07,.04),vec3(.78,.16,.08),g*.6+k*.4);if(abs(p.y)<.26&&p.z>0.){float m=yildiz(p.xy,.24,.45);c=mix(c,vec3(1.,.82,.30),smoothstep(.01,-.01,m));}}ru=.62;}
 if(id==6.){c=vec3(.85,.09,.07);ru=.25;}if(id==7.){c=vec3(.03);ru=.4;}if(id==8.){c=mix(vec3(.72,.03,.03),vec3(.95,.22,.08),smoothstep(.45,.75,fb(vec3(atan(p.z,p.x)*3.,p.y*1.2,1.))));c=mix(c,vec3(.95,.80,.25),smoothstep(.25,.42,p.y)*.55);ru=.18;}
 if(id==9.){c=mix(vec3(.10,.38,.07),vec3(.30,.62,.14),n1);ru=.45;}if(id==10.){c=mix(vec3(.90,.84,.70),vec3(1.,.97,.88),n1);ru=.5;}if(id==11.){c=mix(vec3(.92,.36,.03),vec3(1.,.55,.10),n1);ru=.4;}if(id==12.){c=mix(vec3(.95,.70,.08),vec3(1.,.86,.25),n1);ru=.4;}
 if(id==13.){vec2 g=vec2(p.x*9.+mod(floor(p.y*11.),2.)*.5,p.y*11.);float s=smoothstep(.55,.35,length(fract(g)-.5));c=mix(vec3(.18,.42,.62),vec3(.60,.80,.90),s*.6+smoothstep(.1,-.2,p.y)*.6);ru=.22;me=.4;}
 if(id==14.){c=vec3(1.,.72,.28);em=1.9;}if(id==15.){c=mix(vec3(.34,.35,.38),vec3(.60,.60,.62),n1);c=mix(c,vec3(.20,.34,.12),smoothstep(.60,.78,fb(p*2.+5.))*.7);ru=.9;}
 if(id==16.){c=mix(vec3(.42,.72,.92),vec3(.86,.96,1.),n1);ru=.12;}if(id==17.){c=vec3(.97,.96,.93)-.04*n2;ru=.3;}
 if(id==18.){c=uV<.5?vec3(.62,.70,.82):uV<1.5?vec3(.10,.48,1.):uV<2.5?vec3(.55,.16,.95):uV<3.5?vec3(1.,.60,.06):vec3(1.,.13,.22);me=.6;ru=.25;em=.25;}
 if(id==19.){c=vec3(.10,.85,.32);ru=.2;em=.55;}if(id==20.){c=vec3(.95,.10,.07);ru=.15;em=.18;}if(id==21.){c=vec3(1.,.13,.25);ru=.15;}if(id==23.){c=vec3(.07,.07,.09);ru=.6;}if(id==24.){c=vec3(.75,.58,.34);ru=.9;}
 c=pow(c,vec3(2.));vec3 L=normalize(vec3(-.5,.75,.55)),L2=normalize(vec3(.9,.15,.25));float sh=1.,s=.04;for(int i=0;i<24;i++){float q=map(p+n*.01+L*s).d;sh=min(sh,10.*q/s);s+=clamp(q,.02,.12);if(sh<.01||s>1.8)break;}sh=clamp(sh,0.,1.);if(dk)sh=1.;
 float ao=0.,w=1.;for(int i=1;i<6;i++){float g=.03*float(i);ao+=(g-(dk?yuz(p+n*g):map(p+n*g).d))*w;w*=.75;}ao=clamp(1.-ao*3.,0.,1.);
 float nl=max(dot(n,L),0.);vec3 o=c*(1.-me)*(vec3(2.5,2.25,1.9)*nl*mix(.2,1.,sh)+vec3(.42,.50,.66)*(.6+.4*n.y)*ao+vec3(.4,.6,.9)*max(dot(n,L2),0.)*.5*ao);
 vec3 r=reflect(-v,n);float fr=pow(1.-max(dot(n,v),0.),4.);vec3 f0=mix(vec3(.045),c,me);o+=cevre(r,ru)*(f0+(1.-f0)*fr*(1.-ru))*mix(.35,1.,sh)*ao*(me>.5?1.6:1.);vec3 hh=normalize(L+v);float a=max(ru*ru,.01),nh=max(dot(n,hh),0.);o+=(f0+.02)*min(a*a/(PI*pow(nh*nh*(a*a-1.)+1.,2.)),30.)*.55*nl*sh*vec3(1.,.95,.85);
 if(id==16.)o+=vec3(.05,.12,.18)+pow(max(0.,1.-abs(n.z)),2.)*vec3(.5,.7,.9);o+=c*em;if(id==14.)o=mix(o,vec3(3.2,2.3,1.0),.6);if(id==21.)o+=c*.25*fr;
 o=o*(1.+o*.12)/(1.+o*.62);o=pow(max(o,0.),vec3(1./2.1));float g=dot(o,vec3(.3,.59,.11));return vec4(clamp(mix(vec3(g),o,1.12),0.,1.),1.);}
void main(){vec4 s=vec4(0);for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec2 o=(vec2(i,j)+.5)/3.;vec4 c=ciz(((floor(gl_FragCoord.xy)+o)/uRes-.5)*vec2(uRes.x/uRes.y,1.)*uBoy);s.rgb+=c.rgb*c.a;s.a+=c.a;}O=vec4(s.rgb/max(s.a,1.),s.a/9.);}
