/* ---------- GÖLGELENDİRİCİLER ---------- */
const GL_HEAD='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;precision highp sampler2DArray;\nfloat kare(float x){return x*x;}\n';
const COMMON=`
uniform vec3 uEye,uSun;uniform mat4 uSunM;uniform sampler2DShadow uShadow;
/* uAyD: gökteki ay ya da güneşin yönü (w: yansıma göğün gerçek renklerinden). uGD: gölge haritasının ham derinliği, uYum: temas gölgesi açık */
uniform vec3 uSC,uPC[4],uSkA,uSkB;uniform vec4 uPL[4],uHz,uSis,uAyD;uniform highp sampler2D uGD;uniform float uYum;uniform float uNight,uDis;
float sh(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}float sn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh(i),sh(i+vec2(1,0)),f.x),mix(sh(i+vec2(0,1)),sh(i+vec2(1,1)),f.x),f.y);}
float sunVis(vec3 p,vec3 n){vec4 q=uSunM*vec4(p+n*.012,1.);vec3 s=q.xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return uDis;float kn=uDis*smoothstep(.90,1.,max(abs(s.x*2.-1.),abs(s.y*2.-1.)));
 float r=0.,a0=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),yr=1.9;
 if(uYum>.5){/* gölgeyi atan cisim yakınsa kenar keskin, uzaksa yumuşak */float t=0.,m=0.;for(int i=0;i<6;i++){float k=(float(i)+.5)/6.,a=float(i)*2.39996+a0,z=texture(uGD,s.xy+vec2(cos(a),sin(a))*sqrt(k)*(9./2048.)).r;if(z<s.z-.0016){t+=z;m+=1.;}}if(m<.5)return mix(1.,1.,kn);yr=clamp((s.z-t/m)*45.*5.5,1.1,9.);}
 for(int i=0;i<10;i++){/* hikâyede ilk dört örnek aynıysa piksel gölge kenarında değildir */if(i==4&&uSis.w>0.&&(r<.01||r>3.99))return mix(r*.25,1.,kn);float j=uSis.w>0.?mod(float(i)*3.,10.):float(i),k=(j+.5)/10.,a=j*2.39996+a0;r+=texture(uShadow,vec3(s.xy+vec2(cos(a),sin(a))*sqrt(k)*(yr/2048.),s.z-.0012-yr*.00006));}return mix(r/10.,1.,kn);}
/* ortam yansıması: loş salon, solda parlak pencereler */
vec3 env(vec3 d,float r){
 if(uAyD.w>.5){/* bölümler: zemin, ufuk ve gök renkleri sahnenin kendisinden */
  vec3 k=mix(uHz.rgb*.55+uSkB*.10,uSkB,smoothstep(-.10-r*.5,.05+r*.4,d.y));k=mix(k,uSkA,smoothstep(.04,.85,d.y));float m=max(dot(d,uAyD.xyz),0.),q=max(dot(d,uSun),0.),e=mix(320.,6.,sqrt(r));k+=uSC*(pow(m,e)*mix(.9,.10,sqrt(r))+pow(q,e)*mix(1.0,.12,sqrt(r)));return k*1.25+.012;}
 if(uNight>.5){ /* gece: lacivert gök, ay ve sıcak fener lekeleri */
  vec3 k=mix(vec3(.025,.028,.045),vec3(.07,.10,.21),smoothstep(-.3,.9,d.y));float m=max(dot(d,uSun),0.);k+=vec3(1.5,1.9,2.9)*smoothstep(1.-.02-r*.5,1.,m)*(1.-r*.6);
  float a=max(dot(d,normalize(vec3(-.55,.05,-.83))),0.),b=max(dot(d,normalize(vec3(.55,.05,-.83))),0.),e=mix(90.,5.,sqrt(r));k+=vec3(1.9,.85,.28)*(pow(a,e)+pow(b,e))*(1.-r*.5);return k;}
 if(uDis>.5){ /* açık hava: yerden ufka, ufuktan göğe; güneşin yumuşak yansıması */
  vec3 u=uHz.rgb,k=mix(u*vec3(.34,.30,.26),u*1.15,smoothstep(-.10-r*.5,.06+r*.4,d.y));k=mix(k,u*vec3(.62,.74,1.)+.03,smoothstep(.05,.9,d.y));float m=max(dot(d,uSun),0.);k+=uSC*(pow(m,mix(420.,6.,sqrt(r)))*mix(1.6,.10,sqrt(r)));return k;}
 vec3 c=mix(vec3(.10,.078,.058),vec3(.16,.15,.145),smoothstep(-.6,.8,d.y));
 float b=.04+r*.7;
 if(d.x<-.05){vec2 p=d.yz*(3.4/-d.x);float z=abs(mod(p.y+.8,3.4)-1.7);
  float w=smoothstep(-b,b,p.x+.05)*smoothstep(-b,b,2.-p.x)*smoothstep(1.05+b,1.05-b,z);
  float m=mix(smoothstep(.02,.05,abs(mod(p.y,.55)-.27)),1.,smoothstep(0.,.25,r));
  c+=vec3(3.4,2.9,2.2)*w*mix(m,.8,r);}
 c+=vec3(.55,.6,.68)*smoothstep(.8-r*.4,1.,d.y)*.8;
 return c;}
/* sallanan lamba: konum, yön, güç */
uniform vec3 uLP,uLD;uniform float uLI;const vec3 LAMPC=vec3(1.,.66,.34);
float lampAt(vec3 p,out vec3 l){vec3 d=uLP-p;float q=dot(d,d);l=d*inversesqrt(q);return uLI*smoothstep(.12,.62,dot(-l,uLD))/(q+.12);}
float ggx(float nh,float r){float a=r*r;a*=a;float d=nh*nh*(a-1.)+1.;return a/(3.1416*d*d+1e-5);}
vec3 spec(vec3 n,vec3 v,vec3 l,float r,vec3 f0){vec3 h=normalize(v+l);float nl=max(dot(n,l),0.),nv=max(dot(n,v),.05),k=(r+1.)*(r+1.)/8.;
 vec3 f=f0+(1.-f0)*pow(1.-max(dot(h,v),0.),5.);return f*ggx(max(dot(n,h),0.),r)*nl/(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k));}
/* hava: uzaklıkla ve yere yakın artan sis, güneş yönünde ışık saçılması */
vec3 haze(vec3 c,vec3 p){vec3 q=p-uEye;float d=length(q),m=max(dot(q/max(d,1e-4),uAyD.xyz),0.),y=exp(-max(p.y,0.)*.55);float f=1.-exp(-d*uHz.a*(.50+.42*y));
 if(uSis.x>0.){/* hikâye: yere yakın, yavaş akan sis kümeleri */float k=exp(-max(p.y,0.)*uSis.y),z=sn(p.xz*.23+vec2(uSis.w,uSis.w*.6))*.65+sn(p.xz*.71-vec2(uSis.w*1.3,0.))*.35;f=1.-(1.-f)*exp(-min(d,16.)*uSis.x*k*smoothstep(.22,.80,z));}
 return mix(c,uHz.rgb*(1.+.25*y)+uSC*(.030*pow(m,6.)+.012*pow(m,2.))*(uAyD.w>.5?.22:1.),f);}
/* sabit fener ışıkları */
vec3 pts(vec3 p,vec3 n,float w){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 d=uPL[i].xyz-p;float q=dot(d,d);c+=uPC[i]*uPL[i].w*max((dot(n,d)*inversesqrt(q)+w)/(1.+w),0.)/(q+.55);}return c;}
`;
const GLOVE=`uniform float uSuit;
/* eldivenin kenarına uzaklık (cm): artı = kaplı. Parmaklar ilk boğumda, başparmak eklemde biter */
float gEdge(vec3 q){float f=12.3-.17*(q.x+.9)*(q.x+.9)-q.y,t=1.25-dot(q.xy-vec2(-4.35,4.9),vec2(-.521,.853));return dot(q.xy-vec2(-3.15,6.6),vec2(.80,.60))>0.?f:t;}
float gBand(float y){return smoothstep(.62,.54,abs(y-.35));}
`;
const SH={
/* malzeme dokularını GPU'da pişir */
bakeV:`out vec2 uv;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`,
bakeF:`in vec2 uv;uniform int uMat;uniform float uE;layout(location=0)out vec4 oA;layout(location=1)out vec4 oB;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=mod(i,n),b=mod(i+1.,n);return mix(mix(h1(a),h1(vec2(b.x,a.y)),f.x),mix(h1(vec2(a.x,b.y)),h1(b),f.x),f.y);}
float fbm(vec2 p,float n){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p*n,n);n*=2.;a*=.5;}return s;}
float cell(vec2 p,float n){vec2 i=floor(p*n),f=fract(p*n);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 g=vec2(x,y),c=mod(i+g,n);float d=length(g+vec2(h1(c),h1(c+71.))-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void mt(vec2 p,out vec3 c,out float h,out float r){
 float n=fbm(p,4.),g=fbm(p+.37,32.),s=fbm(p+.71,3.);
 if(uMat==0){ /* çatlak beton */
  vec2 q=p+.03*(vec2(fbm(p,8.),fbm(p+.5,8.))-.5);float k=smoothstep(.0,.035,cell(q,3.))*.85+.15;k=mix(1.,k,smoothstep(.42,.62,s));
  float dl=smoothstep(.62,.80,fbm(p+.13,40.)),kt=fbm(vec2(p.x+.2*n,p.y*3.),6.);c=mix(vec3(.17,.160,.148),vec3(.375,.350,.312),n*.6+kt*.4)*(.70+.6*g)*mix(.30,1.,k);float st=smoothstep(.55,.72,s);c=mix(c,c*vec3(.62,.55,.47),st);
  float li=smoothstep(.60,.68,fbm(p+.61,9.))*smoothstep(.40,.6,g);c=mix(c,vec3(.33,.34,.235),li*.38);c*=1.-.20*dl;h=n*.42+kt*.18+g*.42+k*.8-dl*.16;r=mix(.90,.55,st)+.08*li;}
 else if(uMat==1){ /* dökülmüş boyalı tuğla */
  vec2 b=p*vec2(5.,16.);b.x+=mod(floor(b.y),2.)*.5;vec2 i=mod(floor(b),vec2(5.,16.)),f=fract(b);vec2 e=min(f,1.-f)*vec2(.24,.075)*1.;
  float m=smoothstep(.004,.013,min(e.x,e.y)+.006*(g-.5)),v=h1(i+3.);
  vec3 br=mix(vec3(.24,.095,.06),vec3(.40,.19,.125),v)*(.65+.7*g);c=mix(vec3(.30,.275,.24)*(.6+.6*g),br,m);
  float pa=smoothstep(.47,.53,n*.75+g*.12+s*.2);c=mix(c,vec3(.42,.43,.38)*(.72+.4*g),pa*(.45+.55*m));h=m*.9+g*.35+pa*.18;r=mix(.93,.72,pa);}
 else if(uMat==2){ /* eski ahşap, lifler v boyunca */
  vec2 q=vec2(p.x*1.,p.y);float w=fbm(vec2(p.x,p.y*.25+.1),4.);float l=vn(vec2(p.x*64.+w*9.,p.y*4.),64.)*.6+vn(vec2(p.x*160.,p.y*8.),160.)*.4;
  float kn=smoothstep(.10,.0,abs(cell(p*vec2(1.,1.),2.)-.02));c=mix(vec3(.17,.105,.062),vec3(.46,.33,.215),l*.75+n*.35);c=mix(c,vec3(.42,.385,.335)*(.6+.5*l),smoothstep(.45,.7,s)*.6);float yl=sin((p.x+.035*fbm(p,3.))*75.4+2.6*w)*.5+.5,ca=smoothstep(.80,.93,vn(vec2(p.x*42.,p.y*2.+w*2.),42.));c*=(.8+.4*g)*(.80+.30*yl);c=mix(c,vec3(.045,.028,.018),ca*.75);c*=1.-.5*kn;h=l*.62+yl*.25+g*.2-ca*.7;r=mix(.74,.92,l)-.12*yl;}
 else if(uMat==3){ /* boyası kalkmış paslı sac */
  float ru=smoothstep(.46,.56,n*.8+g*.22);c=mix(vec3(.46)*(.85+.25*g),mix(vec3(.16,.062,.03),vec3(.42,.18,.07),g),ru);float cz=0.;for(int i=0;i<3;i++){float a=float(i)*1.1+.4;vec2 q=vec2(floor(cos(a)*2.+.5)*p.x+floor(sin(a)*3.+.5)*p.y,p.x-p.y);cz=max(cz,smoothstep(.90,.97,vn(vec2(q.x*70.,q.y*4.),70.)));}c=mix(c,vec3(.62),cz*(1.-ru)*.5);c*=.9+.2*g;h=.5-ru*.4+g*.35*ru-cz*.12;r=mix(.34+.10*g,.95,ru)-.08*cz;}
 else if(uMat==4){ /* kağıt hedef */
  float d=length(p-.5)*2.;c=vec3(.66,.60,.48)*(.75+.4*n);float k=mod(d*6.,1.);float ln=smoothstep(.05,.02,abs(k-.5)*.5)*step(d,.95);float bl=step(d,.42);c=mix(c,vec3(.05),bl*.9);c=mix(c,mix(vec3(.05),vec3(.6),bl),ln*.8);c=mix(c,vec3(.5,.06,.04),step(d,.1));
  float ho=1.;for(int i=0;i<7;i++){vec2 q=vec2(h1(vec2(i,3)),h1(vec2(i,9)))*.7+.15;ho*=smoothstep(.012,.018,length(p-q));}c*=mix(.08,1.,ho);h=.5+.1*g;r=.9;}
 else{ /* dokuma kumaş: çözgü ve atkı iplikleri, hafif buruşuk, yıpranmış */
  float a=sin(p.x*402.12)*.5+.5,b=sin(p.y*402.12)*.5+.5,ust=step(.5,fract(p.x*32.+floor(p.y*64.)*.5)),ip=.85+.3*vn(vec2(p.x*64.,p.y*6.),64.)*vn(vec2(p.x*6.,p.y*64.),64.)*2.,bz=fbm(p+.2,5.);
  c=mix(vec3(.24,.19,.125),vec3(.44,.37,.26),mix(a,b,ust))*(.62+.62*n)*ip;c*=mix(.72,1.1,smoothstep(.35,.6,bz));h=a*.35+b*.35+bz*1.6+.1*g;r=.93-.10*mix(a,b,ust);}
}
void main(){vec3 c,t;float h,r,hx,hy,q;vec2 p=fract(uv);mt(p,c,h,r);float e=1./512.;mt(p+vec2(e,0.),t,hx,q);mt(p+vec2(0.,e),t,hy,q);
 vec2 n=vec2(h-hx,h-hy)*(uMat==1?3.:2.);oA=vec4(sqrt(clamp(c,0.,1.)),r);oB=vec4(n*.25+.5,h*.6,1.);}`,
/* sahne */
worldV:`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aU;layout(location=3)in vec4 aT;layout(location=4)in float aL;
uniform mat4 uVP,uM;uniform vec4 uYuz;uniform float uYuzA,uTime;out vec3 P,N,Q;out vec2 U;out vec4 T;flat out float L;
/* yüz kasları: çene menteşesi, dudak köşesi, göz kapağı, kaş (x çene, y gülüş, z kapak, w kaş) */
vec3 yuzV(vec3 p){float ax=abs(p.x),s=sign(p.x);if(p.z<-.03)return p;float r0=length(vec3(ax,p.y,p.z)-vec3(.0305,.1265,.0745));
 float dy=.0725,sw=.0011+smoothstep(.0135,.034,ax)*.030,on=smoothstep(-.005,.05,p.z);float w=smoothstep(dy+sw,dy-sw,p.y)*on*smoothstep(-.045,-.005,p.y);float a=uYuz.x*.112*w;vec2 h=vec2(.098,.002),q=vec2(p.y,p.z)-h;float c=cos(a),n=sin(a);p.yz=h+vec2(q.x*c-q.y*n,q.x*n+q.y*c);
 float ust=smoothstep(dy-.001,dy+.002,p.y)*exp(-kare((p.y-.078)/.007))*exp(-ax*ax/.0005)*step(.07,p.z);p.y+=uYuz.x*.0022*ust;
 vec3 k=vec3(ax-.0215,p.y-dy,p.z-.087);float g=exp(-dot(k,k)/.00030);p+=vec3(s*.0042,.0050,-.0022)*uYuz.y*g;k=vec3(ax-.034,p.y-.093,p.z-.076);p+=vec3(s*.0008,.0024,.0020)*max(uYuz.y,0.)*exp(-dot(k,k)/.00045);if(uYuz.y<0.&&p.z>.08){float o=-uYuz.y*uYuz.x;p.x*=1.-.22*o*exp(-dot(vec2(ax,p.y-dy),vec2(ax,p.y-dy))/.0007);p.z+=.0035*o*exp(-dot(vec2(ax,p.y-dy),vec2(ax,p.y-dy))/.0004);}
 vec3 e=vec3(.0305,.1265,.0745),d=vec3(ax,p.y,p.z)-e;float r=length(d),kw=smoothstep(.0250,.0192,r)*smoothstep(-.0012,.0012,d.y)*step(0.,d.z)*uYuz.z;if(abs(kw)>.001){float b=kw*.62,cb=cos(b),sb=sin(b);d.yz=vec2(d.y*cb-d.z*sb,d.y*sb+d.z*cb);p=vec3(s*(e.x+d.x),e.y+d.y,e.z+d.z);}
 k=vec3(ax-.027,p.y-.1465,(p.z-.086)*.7);g=exp(-dot(k,k)/.00034)*smoothstep(.0160,.0225,r0);p.y+=g*(uYuz.w*.0050-max(-uYuz.w,0.)*.0030*smoothstep(.034,.010,ax));p.x-=s*g*max(-uYuz.w,0.)*.0026;/* kaş çatılınca deri göz küresinin içine girmesin */d=vec3(abs(p.x),p.y,p.z)-e;r=length(d);if(r0>.0143&&r<.0152&&d.z>-.003){d*=.0152/r;p=vec3(s*(e.x+d.x),e.y+d.y,e.z+d.z);}return p;}
void main(){vec3 p=aP;vec3 n=aN;if(uYuzA>.5&&aL>16.5&&aL<19.5){p=yuzV(aP);if(aL<17.5){vec3 t=normalize(cross(aN,vec3(.31,.95,.11))),b=cross(aN,t);vec3 q=cross(yuzV(aP+t*.0012)-p,yuzV(aP+b*.0012)-p);if(dot(q,q)>1e-14){q=normalize(q);n=dot(q,aN)<0.?-q:q;n=normalize(mix(aN,n,.75));}}}if(uYuzA>.5){float t=uYuz.x;if(aL>18.5&&aL<19.5&&aP.y<.12){float k=(.12-aP.y)*step(aP.z,.05);p.x+=sin(uTime*1.7+aP.y*9.)*.05*k;p.z+=sin(uTime*1.3+aP.x*20.)*.04*k;}else if(uYuzA>1.5&&(aL>4.5&&aL<5.5||aL>22.5&&aL<23.5)){/* pelerin, etek ve kuşak rüzgârda dalgalanır */float k=uYuzA>2.5?smoothstep(-.02,-.36,aP.y)*.35:smoothstep(.42,-.78,aP.y)*step(aP.z,-.095-.12*smoothstep(.40,.0,aP.y));p.z-=k*(.07+uYuz.y*.16+.055*sin(uTime*2.3+aP.x*5.+aP.y*4.)+.03*sin(uTime*3.7-aP.y*7.));p.x+=k*.035*sin(uTime*1.9+aP.y*5.);n=normalize(n+vec3(.35*k*cos(uTime*2.3+aP.x*5.+aP.y*4.),0.,0.));}}Q=aP;P=(uM*vec4(p,1.)).xyz;N=mat3(uM)*n;U=aU;T=aT;L=aL;gl_Position=uVP*vec4(P,1.);if(aL>13.5&&aL<14.5)gl_Position.z=gl_Position.w*.99999;}`,
worldF:COMMON+`uniform vec4 uYuz,uDag;uniform float uYuzA;in vec3 P,N,Q;in vec2 U;in vec4 T;flat in float L;uniform sampler2DArray uA,uB,uA2,uB2;uniform vec4 uAy,uKen;uniform sampler2D uBd;uniform float uGlow,uTime,uKr;uniform vec4 uUst;uniform vec3 uAW;uniform vec4 uFx;uniform float uWet,uQ,uSim,uGok,uYag;out vec4 o;
float hw(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
float nw(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hw(i),hw(i+vec2(1,0)),f.x),mix(hw(i+vec2(0,1)),hw(i+vec2(1,1)),f.x),f.y);}
void main(){
 if(uFx.a>0.){float d=nw(P.xy*17.+P.z*9.)*.7+nw(P.zy*41.)*.3;if(d<uFx.a)discard;if(d<uFx.a+.07&&uFx.a>.02){o=vec4(uFx.rgb*2.5+.02,1.);return;}}
 bool sg=L>19.5&&uAy.x>0.;if(L>16.5&&!sg){ /* karakter: 17 deri, 18 göz, 19 saç */
  vec3 n=normalize(N),v=normalize(uEye-P);float s=sunVis(P+n*.012+normalize(uSun)*.022,n),nv=clamp(dot(n,v),0.,1.);vec3 lz=normalize(uSun);vec3 am=mix(vec3(.17,.135,.115),vec3(.33,.32,.33),n.y*.5+.5)*uAW*1.7*mix(.55,1.,T.a);
  if(L>18.5){ /* saç: iki katlı uzunlamasına parlama */vec3 t=normalize(cross(n,vec3(1.,.12,.2)));float a=dot(t,normalize(v+lz)),k=sqrt(max(0.,1.-a*a));float tx=.70+.6*nw(vec2(U.x*34.,U.y*5.));vec3 c=T.rgb*tx*(am+uSC*s*(.10+.22*max(dot(n,lz),0.))+pts(P,n,.5));c+=(T.rgb*.6+.05)*uSC*s*(pow(k,90.)*.22+pow(k,18.)*.07)*tx+env(reflect(-v,n),.5)*(.03+.12*pow(1.-nv,3.));c+=uFx.rgb*(uFx.a>0.?0.:1.)*.4;o=vec4(haze(c,P),1.);return;}
  if(L>17.5){ /* göz: iris telleri, göz bebeği, akta damar, ıslak parlama */float d=length(U),a=atan(U.y,U.x),ir=smoothstep(.485,.455,d),gb=smoothstep(.205,.175,d);vec3 ak=vec3(.50,.465,.435)*(1.-.5*smoothstep(.55,1.,d));ak=mix(ak,vec3(.55,.20,.17),.30*smoothstep(.62,.8,nw(vec2(a*5.,d*3.)))*smoothstep(.5,.95,d));float tl=.55+.75*nw(vec2(a*16.,d*4.))*nw(vec2(a*41.,1.));vec3 iR=T.rgb*tl*(.55+1.1*smoothstep(.2,.42,d))*(1.-.65*smoothstep(.40,.48,d));vec3 b=mix(ak,iR,ir);b=mix(b,vec3(.006),gb);
   vec3 c=b*(am*1.1+uSC*s*.22*max(dot(n,lz),0.)+pts(P,n,.4)*.9)*(.30+.70*smoothstep(.50,.05,U.y))*(.62+.38*smoothstep(1.,.45,length(U)));vec3 R=reflect(-v,n);c+=env(R,.05)*(.05+.7*pow(1.-nv,5.))+spec(n,v,lz,.10,vec3(.04))*uSC*s;vec3 kl=normalize(v+vec3(-.35,.55,0.));c+=vec3(1.5,1.55,1.65)*smoothstep(.9965,.9985,dot(R,kl))*.75;c+=T.rgb*T.rgb*T.a*uGlow*ir*(1.-gb)*1.4;o=vec4(haze(c,P),1.);return;}
  /* deri: gözenek, kan dolaşımı, yarı saydam ışık geçişi, yağlı parlama */float pr=nw(Q.xy*820.)*nw(Q.yz*790.+3.),lk=nw(Q.xy*95.+7.)*.5+nw(Q.zy*41.)*.5;vec3 b=T.rgb*(.86+.26*lk);if(uYuzA>.5&&Q.z>.082&&abs(Q.x)<.0235){/* ağız içi ve üst dişler */float yy=Q.y-.0725,ac=clamp(uYuz.x*1.4,0.,1.),g=.0003+.0016*ac,k=smoothstep(g+.0003,g-.0002,abs(yy))*smoothstep(.0235,.0200,abs(Q.x));b=mix(b,vec3(.030,.008,.008),k);float ds=smoothstep(.30,.62,ac)*smoothstep(.0002,.0005,yy)*smoothstep(g,g-.0004,yy)*smoothstep(.0150,.0125,abs(Q.x));b=mix(b,vec3(.50,.46,.40)*(.55+.45*smoothstep(.0,.18,abs(fract(Q.x*170.)-.5))),ds);}b*=1.-.22*smoothstep(.45,.8,pr);
  vec3 bn=normalize(n+(vec3(nw(Q.yz*640.),nw(Q.zx*640.+5.),nw(Q.xy*640.+9.))-.5)*.20*(1.-smoothstep(1.2,3.5,length(P-uEye))));float nl=dot(n,lz);vec3 wr=clamp((vec3(nl)+vec3(.45,.17,.08))/(1.+vec3(.45,.17,.08)),0.,1.);vec3 sh=pow(vec3(max(s,.001)),vec3(.78,.95,1.));
  vec3 c=b*(am*pow(vec3(clamp(T.a,.05,1.)),vec3(.7,1.,1.1))+uSC*wr*sh*.40+pts(P,n,.45)*.95);c+=vec3(.42,.09,.045)*uSC*s*pow(1.-nv,2.5)*max(0.,-nl+.35)*.16;
  c+=(spec(bn,v,lz,.44,vec3(.028))*.75+spec(bn,v,lz,.24,vec3(.028))*.16)*uSC*s+min(env(reflect(-v,n),.62),vec3(.9))*(.030+(uYuzA>.5?.12:.30)*pow(1.-nv,5.))*T.a;for(int i=0;i<4;i++){vec3 d=uPL[i].xyz-P;float q=dot(d,d);c+=spec(bn,v,d*inversesqrt(q),.46,vec3(.026))*uPC[i]*uPL[i].w/(q+.55)*.42;}
  c+=uFx.rgb*(uFx.a>0.?0.:1.)*(.25+kare(1.-nv));o=vec4(haze(c,P),1.);return;}
 if(L>14.5&&!sg){ /* buz ve kristal: içten ışıyan, yarı saydam görünüm */
  vec3 n=normalize(N),v=normalize(uEye-P);float e=clamp(dot(n,v),0.,1.),f=pow(1.-e,3.),w=nw(U*7.),cr=smoothstep(.035,.0,abs(nw(U*3.4+w*.6)-.5)),s=sunVis(P,n);vec3 b=T.rgb,R=reflect(-v,n);
  vec3 c=b*(uAW*(.34+.30*n.y)+uSC*s*(.10+.30*max(dot(n,uSun),0.))+pts(P,n,.35)*.8)*(.75+.5*w)+env(R,.10)*(.07+.80*f)+spec(n,v,uSun,.16,vec3(.05))*uSC*s*.8;
  c+=b*(b*.6+.12)*T.a*uGlow*(.30+1.25*f+.5*w*(1.-e))+(b+.25)*cr*(.10+.22*T.a);if(uAyD.w>.5){/* içerideki çatlak ve kabarcıklar bakışla kayar, kenarlarda kırağı */vec2 u2=U-v.xy*.10,u3=U-v.xy*.22;float ic=smoothstep(.028,.0,abs(nw(u2*5.2+7.)-.5))*.6+smoothstep(.022,.0,abs(nw(u3*3.1+2.)-.5))*.4,kb=smoothstep(.80,.90,nw(u3*24.)),bz=smoothstep(.45,.70,T.g/max(T.b,.01))*step(T.a,.6);c=mix(c,c*vec3(.62,.74,.84),(1.-w)*.45);c+=(b*.6+.4)*ic*.16*(uAW+uSC*.05)+kb*.06*(uAW+.2);float kg=bz*smoothstep(.52,.80,nw(U*13.)*.5+nw(U*37.)*.5+n.y*.22);c=mix(c,(uAW*.75+uSC*s*.14)*vec3(.82,.92,1.),kg*.55);c+=env(R,.05)*f*.35;}c+=uFx.rgb*(uFx.a>0.?0.:1.)*(.25+f);o=vec4(haze(c,P),1.);return;}
 if(L>13.5&&!sg&&uAy.x>0.){ /* hikâye göğü: kraterli büyük ay ya da güneş, katmanlı bulut, dört sıra sisli dağ. uAy: yarıçap, bulut, dağ boyu, tür (0 ay, 1 güneş) */
  vec3 d=normalize(P-uEye);float y=max(d.y,0.),az=atan(d.x,-d.z)+uDag.x,m=dot(d,uAyD.xyz),gn=uAy.w;vec3 c=mix(uSkB,uSkA,pow(smoothstep(-.04,.62,d.y),.62));
  vec3 tx=normalize(cross(vec3(0,1,0),uAyD.xyz)),ty=cross(uAyD.xyz,tx);vec2 e=vec2(dot(d,tx),dot(d,ty))/uAy.x;float r=length(e);c+=uSC*(uAyD.w>.5?.42:1.)*((gn>.5?.085:.050)*exp(-max(r-1.,0.)*mix(1.1,.45,step(uAy.x,.1)))+(gn>.5?.055:.020)*exp((m-1.)*9.));
  vec2 s=floor(d.xy*150.+d.z*61.);c+=vec3(.75,.82,1.)*step(.9972,hw(s))*smoothstep(.10,.5,d.y)*uNight*(.45+.55*sin(uTime*2.+s.x))*smoothstep(1.6,3.,r);
  if(m>0.&&r<1.04){float z=sqrt(max(0.,1.-r*r)),kr=nw(e*2.1+4.)*.55+nw(e*4.7+1.)*.30+nw(e*11.)*.15;vec3 ay=uSC*(uAyD.w>.5?(gn>.5?.42:.50):gn>.5?1.1:.62)*mix(1.,mix(.50,1.12,smoothstep(.34,.62,kr)),gn>.5?.12:1.)*(.72+.28*z);c=mix(c,ay,smoothstep(1.03,.985,r));}
  vec2 q=d.xz/(y+.16);float cl=0.,ag=.5;vec2 qq=q*vec2(.9,1.5)+vec2(uTime*.008,3.1);for(int i=0;i<5;i++){cl+=ag*nw(qq);qq=mat2(.78,.62,-.62,.78)*qq*2.07+vec2(1.7,-uTime*.006);ag*=.52;}
  float yg=smoothstep(.62-.30*uAy.y,.92-.22*uAy.y,cl),kn=smoothstep(.0,.35,yg)*(1.-smoothstep(.35,1.,yg));vec3 bc=mix(uSkB*1.10,uSkA*.55+uSkB*.22,yg)+uSC*(.014+.30*pow(max(m,0.),14.))*(.25+kn);c=mix(c,bc,yg*.88*smoothstep(.015,.22,d.y));
  if(uGok>.5&&uGok<1.5){/* kutup ışığı */float a=0.,z0=az-uDag.x;for(int i=0;i<3;i++){float f=float(i),x=z0*2.2+f*1.9+.5*sin(z0*3.1+uTime*.10+f),w=nw(vec2(x*2.4+uTime*.05,f*7.)),yy=d.y-(.16+.12*f+.09*sin(x*1.7+uTime*.12));a+=w*w*smoothstep(-.015,.02,yy)*exp(-max(yy,0.)*(4.5+f))*(.65+.6*nw(vec2(x*28.,uTime*.4)));}c+=a*mix(vec3(.06,.85,.50),vec3(.50,.16,1.0),smoothstep(.22,.6,d.y))*.62;}
  if(uGok>1.5&&uGok<2.5)c+=uSC*vec3(.16,.07,.05)*smoothstep(.35,.95,yg)*(1.-yg*.5)*(1.-smoothstep(.10,.55,d.y))*(.35+.9*pow(max(m,0.),3.));
  if(uGok>2.5){c=mix(c,c*.50,yg*.6);c+=vec3(.75,.8,1.2)*uSim*smoothstep(.10,.8,yg)*1.6;}
  float H=uAy.z;for(int i=0;i<4;i++){float f=float(i),k=1.6+f*.9,a=az+f*2.3;float rd=1.-abs(nw(vec2(a*k*1.7+f*7.,f+1.))*2.-1.),h=(.40-.085*f)*H*(.30+.70*nw(vec2(a*k*.8,f*3.)))*(.55+.45*rd)+.020*nw(vec2(a*k*9.,f))+.008*nw(vec2(a*k*31.,f));float by=smoothstep(h+.0035,h-.0035,d.y);if(by>0.){float ys=clamp(d.y/max(h,.01),0.,1.),kar=smoothstep(.72,.95,ys+.25*(nw(vec2(a*34.,d.y*60.))-.5))*(1.-f*.3)*step(f,1.5);vec3 dg=mix(uSkB*(.60-.13*f),uSkB*(1.05-.12*f),1.-ys);dg+=kar*(uSkB*.55+uSC*.016);c=mix(c,dg,by);}}
  o=vec4(mix(c,uHz.rgb*1.5,smoothstep(.07,-.03,d.y)*.75),1.);return;}
 if(L>13.5&&!sg){ /* gök kubbe: degrade, ay, yıldız, bulut, dağ silueti */
  vec3 d=normalize(P-uEye);float y=max(d.y,0.),az=atan(d.x,-d.z);vec3 c=mix(uSkB,uSkA,pow(smoothstep(-.02,.75,d.y),.7));float m=dot(d,uSun);c+=uSC*(.42*smoothstep(.9975,.9982,m)*(.75+.35*nw(d.xy*46.))+.05*exp((m-1.)*60.)+.018*exp((m-1.)*7.));
  vec2 q=d.xz/(y+.22);float cl=0.,ag=.5;vec2 qq=mat2(.8,.6,-.6,.8)*(q+vec2(3.7,1.3))*1.15+uTime*.010;for(int i=0;i<5;i++){cl+=ag*nw(qq);qq=mat2(.74,.67,-.67,.74)*qq*2.13+vec2(1.7,-uTime*.012);ag*=.5;}float cl2=cl+.06*nw(q*9.),ks=smoothstep(.44,.74,cl),ic=clamp((cl2-.52)*3.2,0.,1.);vec3 bc=mix(uSkB*1.55+uSC*(.035+.16*pow(max(m,0.),9.)),uSkB*.55+uSkA*.35,ic);c=mix(c,bc,ks*.80*smoothstep(.02,.28,d.y));
  if(uGok>.5&&uGok<1.5){/* kutup ışığı perdeleri */float a=0.;for(int i=0;i<3;i++){float f=float(i),x=az*2.2+f*1.9+.5*sin(az*3.1+uTime*.10+f),w=nw(vec2(x*2.4+uTime*.05,f*7.)),yy=d.y-(.20+.13*f+.10*sin(x*1.7+uTime*.12));a+=w*w*smoothstep(-.015,.02,yy)*exp(-max(yy,0.)*(4.5+f))*(.75+.5*nw(vec2(x*28.,uTime*.4)));}c+=a*mix(vec3(.10,1.1,.55),vec3(.55,.20,1.1),smoothstep(.25,.65,d.y))*.85;}
  if(uGok>1.5&&uGok<2.5)c+=vec3(1.1,.34,.22)*smoothstep(.42,.72,cl)*(1.-smoothstep(.10,.55,d.y))*(.35+.65*max(m,0.))*.6;
  if(uGok>2.5){c=mix(c,c*.45,smoothstep(.35,.7,cl)*.7);c+=vec3(.75,.8,1.2)*uSim*smoothstep(.30,.75,cl)*1.6;}
  vec2 s=floor(d.xy*130.+d.z*57.);c+=vec3(.7,.8,1.)*step(.9965,hw(s))*smoothstep(.15,.5,d.y)*uNight*(.5+.5*sin(uTime*2.+s.x));
  /* ufuk: x kayma, y yükseklik, z tür (0 tepeler, 1 sivri doruklar, 2 basamaklı kayalık) */float ax=az+uDag.x,h1=.10*nw(vec2(ax*2.3+9.,1.))+.05*nw(vec2(ax*7.,2.)),h2=.07*nw(vec2(ax*3.7+3.,5.))+.03*nw(vec2(ax*13.,7.));if(uDag.z>.5&&uDag.z<1.5){h1=.20*pow(1.-abs(fract(ax*.9)*2.-1.),1.2)*(.4+.8*nw(vec2(floor(ax*.9)*3.1,3.)))+.07*(1.-abs(fract(ax*2.7+.3)*2.-1.))+.02*nw(vec2(ax*22.,1.));h2=.06*(1.-abs(fract(ax*1.9+.6)*2.-1.))+.03*nw(vec2(ax*9.,4.));}if(uDag.z>1.5){h1=floor(h1*42.)/42.+.02*step(.5,fract(ax*5.))+.01*nw(vec2(ax*30.,2.));}h1=.05+h1*uDag.y;h2=.02+h2*mix(1.,uDag.y,.5);c=mix(c,uSkB*.62,smoothstep(h1+.004,h1-.004,d.y));c=mix(c,uSkB*.36,smoothstep(h2+.003,h2-.003,d.y));o=vec4(c,1.);return;}
 if(L>12.5&&!sg){ /* su: iki yönlü dalga, gök ve ışık yansıması, kıyıda köpük. T.a<.9 deniz, değilse dere */
  float de=step(T.a,.9);vec2 q=de>.5?P.xz*vec2(.85,1.5)+vec2(uTime*.22,uTime*.30):vec2(P.x*3.-uTime*.9,P.z*7.);float e=.05,hh=0.,hx=0.,hz=0.,am=1.;vec2 k=q,ak=vec2(uTime*.35,-uTime*.28);
  for(int i=0;i<4;i++){hh+=am*nw(k+ak);hx+=am*nw(k+ak+vec2(e,0.));hz+=am*nw(k+ak+vec2(0.,e));k=mat2(.8,.6,-.6,.8)*k*2.03;ak=-ak*1.2;am*=.48;}
  vec3 v=normalize(uEye-P);float uz=length(uEye-P),fy=1./(1.+uz*.055);vec3 n=normalize(vec3((hh-hx)*(de>.5?4.2:2.4)*fy,1.,(hh-hz)*(de>.5?4.2:2.4)*fy));float f=.03+.97*pow(1.-clamp(dot(n,v),0.,1.),5.);vec3 R=reflect(-v,n);R.y=abs(R.y);
  vec3 gk=mix(uSkB,uSkA,pow(smoothstep(0.,.75,R.y),.7)),dp=mix(T.rgb,T.rgb*vec3(.35,.55,.7),smoothstep(.9,1.5,hh));vec3 c=mix(dp*(.35+uAW*.5+uSC*.05),gk+env(R,.12)*(uAyD.w>.5?.10:uNight>.5?.8:.15),f)+pts(P,n,.2)*vec3(.05,.07,.10);
  float par=max(dot(R,uSun),0.);c+=uSC*(pow(par,260.)*2.4+pow(par,28.)*.10)*mix(1.,sunVis(P,vec3(0,1,0)),.6);c+=(uSkB*.5+.18)*smoothstep(1.16,1.36,hh)*(de>.5?.45:.8);if(uYag>.5)c+=.10*smoothstep(.93,1.,nw(P.xz*14.+floor(uTime*14.)*3.7));o=vec4(haze(c,P),1.);return;}
 if(L>11.5&&!sg){vec3 c=texture(uBd,clamp(U,.002,.998)).rgb;c*=c;o=vec4(c*.62*T.rgb,1.);return;}
 if(L>10.5&&!sg){vec3 n=normalize(N),v=normalize(uEye-P);float e=clamp(dot(n,v),0.,1.);vec3 em=T.rgb*uGlow*(.45+.95*e)*T.a*1.35;o=vec4(haze(em+em*em*.25+T.rgb*(uAW*.16+.02+pts(P,n,.3)*.35),P),1.);return;}
 if(L>9.5&&!sg){o=vec4(mix(vec3(.16,.15,.13),vec3(7.,4.4,2.),uGlow),1.);return;}
 if(L>8.5&&!sg){ /* pencere dışı gökyüzü */float y=smoothstep(.8,3.6,P.y);o=vec4(mix(vec3(1.5,1.15,.75),vec3(2.5,2.25,1.9),y)*(.85+.3*sin(P.z*2.1)*sin(P.y*3.+P.z)),1.);return;}
 float L2=L-20.;vec4 a=sg?texture(uA2,vec3(U,L2)):texture(uA,vec3(U,L)),b=sg?texture(uB2,vec3(U,L2)):texture(uB,vec3(U,L));vec3 n=normalize(N),alb=a.rgb*a.rgb*T.rgb;float r=a.a;bool cl=L>2.5&&L<3.5&&T.a>1.1||sg&&L>27.5;bool bo=L>3.3&&L<3.5;if(bo){cl=false;alb=T.rgb*(.52+.06*nw(U*30.));r=.30;}if(cl){alb=T.rgb*(.30+.16*b.z+.05*nw(U*60.));r=.34;}
 vec3 dp=dFdx(P),dq=dFdy(P);vec2 du=dFdx(U),dv=dFdy(U);vec3 t=normalize(dp*dv.y-dq*du.y+1e-9),bt=cross(n,t)*sign(du.x*dv.y-du.y*dv.x+1e-12);
 vec2 m=(b.xy-.5)*(bo?.5:4.);float yk=length(P-uEye),dt=bo||cl||uQ<.5?0.:1.-smoothstep(2.5,9.,yk);
 /* yakından bakınca ikinci, ince doku katmanı */if(dt>.01){vec2 u2=U*4.37+.31;vec4 a2=sg?texture(uA2,vec3(u2,L2)):texture(uA,vec3(u2,L)),b2=sg?texture(uB2,vec3(u2,L2)):texture(uB,vec3(u2,L));float l2=dot(a2.rgb,vec3(.3,.6,.1));alb*=mix(1.,.72+l2*.62,dt*.7);m+=(b2.xy-.5)*3.2*dt;}
 if(sg&&L2>1.5&&L2<2.5){/* zırh: b.a bağ iplikleri, kalan yüzey cilalı lake */alb=mix(T.rgb*(.10+.10*b.z),T.rgb*(.30+.25*b.z)+.012,b.a);r=mix(.27,.85,b.a);}
 if(cl&&sg){float cz=nw(vec2(U.x*90.,U.y*7.));alb=T.rgb*(.30+.10*cz);r=.24+.16*cz;}
 /* makro leke: tekrar eden dokuyu kırar; üst yüzlerde toz, diplerde nem */vec3 ng=normalize(N);float mk=nw(P.xz*.37+P.y*.21)*.6+nw(P.zx*1.3+P.y*.9+7.)*.4;if(!bo)alb*=.72+.56*mk;if(L<1.5&&!bo){float ns=smoothstep(.55,.0,P.y)*(1.-abs(ng.y));alb*=1.-.35*ns;}
 if(sg&&L2<.5){/* sıva: diplerden yükselen nem ve kir */alb*=mix(.55,1.,smoothstep(.1,1.5,P.y+.8*mk));}
 float met=0.;vec3 f0=vec3(.04);if(uAyD.w>.5&&!bo&&!cl){
  if(!sg&&L>2.5&&L<3.5){/* çıplak metal: kendi renginde yansıtır */met=1.-smoothstep(.50,.74,r);vec3 mk2=alb*2.1+.02;f0=mix(f0,mk2*min(1.,.90/max(mk2.r,max(mk2.g,mk2.b))),met);alb*=1.-.72*met;}
  else if(!sg&&L>1.5&&L<2.5||sg&&L2>.5&&L2<1.5){/* canlı renkli ahşap boyalı ve cilalıdır: lif örtülür, dökülen yerde ahşap görünür */float mx=max(T.r,max(T.g,T.b)),dy=(mx-min(T.r,min(T.g,T.b)))/max(mx,.01),lk=smoothstep(.50,.72,dy),dk=smoothstep(.60,.70,nw(U*vec2(9.,3.)+3.)*.6+nw(U*vec2(31.,9.))*.4)*.85;lk*=1.-dk;alb=mix(alb,T.rgb*(.20+.13*b.z+.05*mk),lk*.72);if(dy>.5)alb=mix(alb,a.rgb*a.rgb*vec3(.80,.72,.64),dk);r=mix(r,.30,lk);m*=1.-.55*lk;}
  if(uKr<.5&&uUst.a>0.&&P.y>.05&&(L<2.5||sg)){/* üst yüzde kar, yosun ya da kül; yosun duvar dibine de tutunur */float z=nw(P.xz*1.9+P.y)*.55+nw(P.xz*7.3+P.yx*3.)*.45,ka=step(.5,uUst.b),k=smoothstep(.50,.86,ng.y)*smoothstep(1.02-uUst.a,1.30-uUst.a,z+.38);k=max(k,(1.-ka)*uUst.a*smoothstep(.9,.05,P.y)*smoothstep(.46,.66,z)*.8*step(ng.y,.6));alb=mix(alb,uUst.rgb*(ka>.5?.62+.55*z:.35+.95*z*z),k*mix(.80,1.,ka));r=mix(r,.90,k);m*=1.-.6*k*ka;met*=1.-k;}}
 float is=0.;if(uWet>0.&&ng.y>.75){float su=nw(P.xz*.55+3.)*.65+nw(P.xz*1.9)*.35;is=uWet*smoothstep(.62-.30*uWet,.72-.18*uWet,su+.10*(1.-b.z));if(P.y>.12)is*=.45;r=mix(r,.10,is);alb*=1.-.55*is;m*=1.-.92*is;}
 if(uYag>.5&&ng.y>.7){vec2 g0=P.xz*4.2;for(int i=0;i<2;i++){vec2 gi=floor(g0),gf=fract(g0)-.5;float z=hw(gi+float(i)*17.),ph=fract(uTime*(.9+z*.6)+z*7.),l=length(gf-(vec2(z,hw(gi+3.))-.5)*.5),w=smoothstep(.05,.0,abs(l-ph*.42))*(1.-ph);m+=normalize(gf+1e-4)*w*3.4;is=max(is,w*.5);g0=g0*1.7+3.1;}alb*=.80;r=mix(r,r*.62,.8);}
 n=normalize(n+t*m.x*.55+bt*m.y*.55);
 vec3 v=normalize(uEye-P);float s=sunVis(P,normalize(N));
 /* oda köşelerinde kapanma */
 float ao=min(T.a,1.)*mix(.45,1.,smoothstep(0.,.55,P.y))*(uNight>.5?1.:mix(.5,1.,smoothstep(0.,.8,3.5-abs(P.x)))*mix(.55,1.,smoothstep(0.,.9,P.z+12.)))*(.7+.5*b.z);
 float side=.5+.5*dot(n,normalize(vec3(-1.,.25,-.15)));
 vec3 amb=mix(vec3(.15,.115,.08),vec3(.30,.29,.28),n.y*.5+.5)+vec3(.62,.55,.45)*side*side*.62;amb*=uAW;
 vec3 c=alb*(amb*ao*(uNight>.5?1.25:1.02)+uSC*s*max(dot(n,uSun),0.)*.70);c+=alb*pts(P,n,.15)*mix(.6,1.,ao);if(uAy.x<=0.){vec3 ll;float li=lampAt(P,ll);c+=alb*LAMPC*li*max(dot(n,ll),0.)*mix(.6,1.,ao)+spec(n,v,ll,max(r,.35),vec3(.04))*LAMPC*li*.8;}
 c+=spec(n,v,uSun,max(r,met>.01?.24:.3),f0)*uSC*s*mix(1.,.55,met);if(met>.01){for(int i=0;i<4;i++){vec3 d=uPL[i].xyz-P;float q=dot(d,d);c+=min(spec(n,v,d*inversesqrt(q),max(r,.36),f0)*uPC[i]*uPL[i].w/(q+.9),vec3(.32))*met;}c+=env(reflect(-v,n),r)*f0*ao*met*1.5;}vec3 R=reflect(-v,n);float f=.04+(.5+.5*is)*pow(1.-clamp(dot(n,v),0.,1.),5.)*(1.-r);if(is>.01)c+=(mix(uSkB,uSkA,clamp(R.y*1.4,0.,1.))*.8)*f*is*ao;c+=env(R,r)*(cl?alb*1.5+f*.5:vec3(f))*ao*(1.-r*.6);if(sg&&L2>1.5&&L2<2.5)c+=env(R,.22)*(.05+.35*pow(1.-clamp(dot(n,v),0.,1.),4.))*(1.-b.a)*ao;
 if(uKen.a>0.&&uYuzA>.5){/* arkadan gelen kenar ışığı: karakteri fondan ayırır */float kk=pow(1.-clamp(dot(n,v),0.,1.),3.);c+=uKen.rgb*uKen.a*kk*smoothstep(-.55,.5,dot(n,uSun)+n.y*.3)*(.25+.75*s);}

 if(uKr>.5)c+=alb*(uAW*.30+.05)*(.6+.4*ao);/* hedef ve engeller karanlık sahnede de okunur */
 if(uKr>0.&&uKen.a>0.){/* bölümler: ayın geldiği yandan kenar ışığı. Hedef ve engelde güçlü, yapılarda hafif */float nv=clamp(dot(n,v),0.,1.),ka=max(dot(ng,normalize(vec3(uAyD.x*1.6,uAyD.y*.8,uAyD.z*.35))),0.);c+=uKen.rgb*uKen.a*uKr*(ka*ka*(1.-nv)*.55+pow(1.-nv,4.)*.35)*(1.-.92*smoothstep(.7,.95,ng.y)*step(uKr,.5))*(.35+alb*1.6)*(.4+.6*ao);}
 if(L>4.5&&L<5.5||L>22.5&&L<23.5)c+=alb*(uAW*.55+uSC*s*.05)*pow(1.-clamp(dot(n,v),0.,1.),2.5)*.9;/* kumaş tüyü */
 c+=uFx.rgb*(uFx.a>0.?0.:1.)*(.25+kare(1.-clamp(dot(n,v),0.,1.)));o=vec4(haze(c,P),1.);}`,
/* gölge haritası */
shadV:`layout(location=0)in vec3 aP;uniform mat4 uVP,uM;void main(){gl_Position=uVP*uM*vec4(aP,1.);}`,
shadF:`uniform float uDither;out vec4 o;void main(){if(uDither>.5&&((int(gl_FragCoord.x)+int(gl_FragCoord.y))&1)==0)discard;o=vec4(1.);}`,
/* kart */
cardV:`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aU;uniform mat4 uVP,uM;uniform float uBend;out vec3 P,N,U;
void main(){vec3 p=aP;p.z+=uBend*(p.x*p.x*9.+p.y*p.y*3.);vec3 n=aN;if(abs(n.z)>.5)n=normalize(vec3(-uBend*18.*p.x*n.z,-uBend*6.*p.y*n.z,n.z));P=(uM*vec4(p,1.)).xyz;N=mat3(uM)*n;U=aU;gl_Position=uVP*vec4(P,1.);}`,
cardF:COMMON+`in vec3 P,N,U;uniform sampler2D uF,uK;uniform float uHeld,uAlpha,uFoil;uniform vec3 uKey,uKC,uAmbT,uGlow;uniform mat4 uHandM;uniform sampler2DShadow uHS;out vec4 o;
void main(){vec3 n=normalize(N),v=normalize(uEye-P);vec3 a=U.z<.5?texture(uF,U.xy).rgb:U.z<1.5?texture(uK,U.xy).rgb:vec3(.8);a*=a;
 vec2 w=U.xy*vec2(63.,88.)*6.2832;n=normalize(n+N.yzx*.012*sin(w.x)+N.zxy*.012*sin(w.y)); /* keten doku */
 vec3 l=uSun,lc=uSC;float s;if(uHeld>.5){l=uKey;lc=uKC;vec3 q=(uHandM*vec4(P+n*.001,1.)).xyz*.5+.5;s=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)s+=texture(uHS,vec3(q.xy+vec2(i,j)*.0016,q.z-.004));s/=9.;}else s=sunVis(P,n);
 float d=dot(n,l);vec3 c=a*(uAmbT*vec3(.34,.31,.28)+vec3(.45,.4,.33)*kare(.5+.5*dot(n,normalize(vec3(-1.,.3,-.1))))+lc*s*(max(d,0.)*.34+max(-d,0.)*.05));
 c+=a*pts(P,n,.6)*.7;vec3 ll;float li=lampAt(P,ll);c+=a*LAMPC*li*abs(dot(n,ll))*.8+spec(n,v,ll,.3,vec3(.05))*LAMPC*li;float f=.045+.95*pow(1.-clamp(dot(n,v),0.,1.),5.);c+=env(reflect(-v,n),.16)*f*1.1+spec(n,v,l,.26,vec3(.05))*lc*s;float lu=dot(a,vec3(.3,.6,.1));c+=uFoil*(env(reflect(-v,n),.22)*a*1.3+a*lu*.9);vec2 ed=min(U.xy,1.-U.xy)*vec2(63.,88.);c+=uGlow*(U.z>1.5?1.:exp(-min(ed.x,ed.y)*.55));o=vec4(c,uAlpha);}`,
/* el ve kol */
handV:`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aW;layout(location=3)in vec4 aB;layout(location=4)in float aO;uniform mat4 uVP,uM,uBone[17];uniform float uCloth;out vec3 P,N,Q,R;out float O;
`+GLOVE+`void main(){vec3 aQ=aP;if(uCloth<.5&&uSuit>.5){float e=gEdge(aP);aQ+=aN*(smoothstep(0.,.14,e)*.10+smoothstep(0.,.08,e)*smoothstep(.5,.4,e)*.035+gBand(aP.y)*.10);}
 mat4 b=uBone[int(aB.x)]*aW.x+uBone[int(aB.y)]*aW.y+uBone[int(aB.z)]*aW.z+uBone[int(aB.w)]*aW.w;P=(uM*b*vec4(aQ,1.)).xyz;N=mat3(uM)*mat3(b)*aN;Q=aP;R=aN;O=aO;gl_Position=uVP*vec4(P,1.);}`,
handF:COMMON+`in vec3 P,N,Q,R;in float O;uniform mat4 uNail[5];uniform vec2 uNS[5];uniform vec4 uVein[10];uniform vec4 uJ[14];uniform float uCloth,uPulse;uniform vec3 uKey,uKC,uAmbT,uRimC,uGC,uGA;uniform mat4 uHandM;uniform sampler2DShadow uHS;uniform sampler2D uDecal;uniform float uDk;out vec4 o;
`+GLOVE+`float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
uniform float uAz;/* düşük kalitede ince deri çizgileri çizilmez */
float cz(vec2 p,vec2 a,vec2 b,float g){vec2 e=b-a,q=p-a;float t=clamp(dot(q,e)/dot(e,e),0.,1.);q-=e*t;return exp(-dot(q,q)/(g*g))*smoothstep(0.,.12,t+.05)*smoothstep(1.05,.9,t);}
float bump(vec3 p){
 if(uCloth>.5&&uSuit>.5){ /* sargılı kol ve kayışlar */
  float s=abs(p.y+6.6)<.62||abs(p.y+10.4)<.62?1.:0.,q=fract((p.y+atan(p.x,p.z)*.55)*.42);return mix(.10*smoothstep(0.,.12,q)*smoothstep(1.,.75,q)+.02*vn(p*9.),.14+.01*vn(p*14.),s);}
 if(uCloth>.5){return .02*(sin(p.y*46.)*sin(atan(p.x,p.z)*110.))+.05*vn(p*3.);}
 float w=vn(p*vec3(3.,5.,3.))*.014+vn(p*vec3(5.,20.,5.))*.004;
 if(uAz>.5)return w;
 /* deri çizgileri: birbirini kesen ince oluklar, uzakta söner */
 vec3 q=p+.10*vec3(vn(p*5.),vn(p*5.+9.),vn(p*5.+17.));float fd=1.-smoothstep(.03,.10,length(fwidth(p)));
 float a=abs(sin(q.x*17.+q.y*11.+q.z*7.)),b=abs(sin(q.x*-15.+q.y*13.+q.z*6.)),c=abs(sin(q.y*21.+q.x*3.));
 w+=fd*.0042*(min(min(smoothstep(0.,.35,a),smoothstep(0.,.35,b)),smoothstep(0.,.3,c)));w-=fd*.0035*smoothstep(.80,.95,vn(p*13.));
 for(int i=0;i<14;i++){vec3 d=p-uJ[i].xyz;float r=uJ[i].w;if(dot(d,d)<r*r*5.){bool kok=i>1&&(i-2)%3==0;float gz=exp(-dot(d.xz,d.xz)/(r*r*1.5)),dal=.07*sin(d.x*5.+float(i)*2.)+.05*vn(p*6.);
  /* sırt: eklem üstünde oval kırışıklar */float k=smoothstep(.1,.6,R.z)*gz*(kok?.22:1.),y=d.y+dal,ov=1.+d.x*d.x*.9;w-=k*.030*(exp(-kare(y/.040))+.8*exp(-kare((y-.17*ov)/.034))+.8*exp(-kare((y+.18*ov)/.034))+.5*exp(-kare((y-.33*ov)/.030))+.5*exp(-kare((y+.34*ov)/.030)));
  /* iç yüz: bükülme çizgileri */float v=smoothstep(-.1,-.6,R.z)*exp(-dot(d.xz,d.xz)/(r*r*2.6)),z=d.y+(kok?1.15:.0)+.04*sin(d.x*4.)+.03*vn(p*5.);w-=v*.050*(exp(-kare(z/.040))+(kok?.0:.75)*exp(-kare((z-.15)/.035)));}}
 if(R.z<-.05){float m=smoothstep(-.05,-.5,R.z);vec2 q=p.xy+.75*vec2(vn(p*.55)-.5,vn(p*.55+5.)-.5)+.07*vec2(vn(p*4.),vn(p*4.+5.));float y=0.;y=max(y,.040*cz(q,vec2(-2.7,6.6),vec2(-1.5,5.6),.07));y=max(y,.042*cz(q,vec2(-1.7,5.8),vec2(-.75,4.2),.07));y=max(y,.040*cz(q,vec2(-.80,4.4),vec2(-.62,2.7),.065));y=max(y,.032*cz(q,vec2(-.62,2.9),vec2(-1.0,1.3),.06));y=max(y,.036*cz(q,vec2(-2.5,6.5),vec2(-.4,5.7),.06));y=max(y,.036*cz(q,vec2(-.6,5.8),vec2(1.3,5.0),.06));y=max(y,.026*cz(q,vec2(1.1,5.1),vec2(2.7,4.1),.055));y=max(y,.036*cz(q,vec2(3.4,6.0),vec2(1.8,6.5),.06));y=max(y,.036*cz(q,vec2(2.0,6.45),vec2(.3,7.1),.06));y=max(y,.028*cz(q,vec2(.5,7.0),vec2(-.9,8.1),.055));y=max(y,.022*cz(p.xy,vec2(-2.0,.15),vec2(2.0,.05),.05));y=max(y,.018*cz(p.xy,vec2(-2.0,-.35),vec2(2.0,-.45),.05));w-=m*y;w-=m*.010*vn(p*vec3(9.,3.,3.));}
 if(uSuit>.5){float e=gEdge(p);if(e>0.){ /* deri: ince gözenek, dikiş ve panel çizgileri */
  float l=.010*vn(p*11.)+.006*vn(p*23.)-.035*exp(-kare((e-.46)/.05));float k=p.y-(8.7-.10*(p.x+.9)*(p.x+.9));if(R.z>.1)l+=.045*smoothstep(.10,-.10,k)*smoothstep(-1.5,-1.2,k)-.03*exp(-kare((k+1.45)/.06));
  l+=.05*gBand(p.y);return l;}}
 return w;}
void main(){vec3 n=normalize(N),v=normalize(uEye-P);float nail=0.,rim=0.,tip=0.,lun=0.,ridge=0.;
 if(uCloth<.5)for(int i=0;i<5;i++){vec3 q=(uNail[i]*vec4(Q,1.)).xyz;if(q.z<-.42)continue;vec2 s=uNS[i],e=abs(q.xy)-s+.26;float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.26;nail=max(nail,smoothstep(.02,-.02,d));rim=max(rim,smoothstep(.09,.0,abs(d+.0))*step(q.y,s.y*.8));tip=max(tip,smoothstep(.02,-.02,d)*smoothstep(s.y*.72,s.y*.80,q.y+q.x*q.x*.35));
  float in1=smoothstep(.02,-.02,d);lun=max(lun,in1*smoothstep(.06,-.06,length(vec2(q.x*.8,q.y+s.y*1.02))-s.y*.42));ridge+=in1*sin(q.x*60.+sin(q.y*3.))*.0012;}
 /* kabartmayı ekran türevlerinden normale çevir */
 float h=bump(Q)*(1.-nail)-rim*.034+ridge;vec3 dx=dFdx(P),dy=dFdy(P);vec3 r1=cross(dy,n),r2=cross(n,dx);float det=dot(dx,r1);vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*.01;vec3 nn=abs(det)*n-g*(uCloth>.5?1.1:1.25);float nk=dot(nn,nn);if(nk>1e-22)n=nn*inversesqrt(nk);if(dot(n,v)<-.05)n=normalize(n-v*(dot(n,v)*1.02));
 vec3 q=(uHandM*vec4(P+normalize(N)*.0012,1.)).xyz*.5+.5;float s=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)s+=texture(uHS,vec3(q.xy+vec2(i,j)*.0022,q.z-.004));s/=9.;
 vec3 lc=uKC;float nl=dot(n,uKey),side=.5+.5*dot(n,normalize(vec3(-1.,.3,-.1)));
 vec3 amb=mix(vec3(.15,.115,.085),vec3(.31,.30,.30),n.y*.5+.5)+vec3(.5,.44,.36)*side*side*.75;amb*=uAmbT;vec3 rmC=uRimC*(pow(1.-clamp(dot(n,v),0.,1.),3.6)*1.5+.10*max(dot(n,normalize(vec3(.7,-.4,.1))),0.));vec3 c;float gE=uCloth<.5?gEdge(Q):1.,cov=uSuit*smoothstep(-.01,.03,gE);
 if(cov>.5){ /* kostüm: eldiven ve kol */
  vec3 a=uGC*(.75+.5*vn(Q*3.));float ro=.40+.18*vn(Q*5.),met=0.;vec3 em=vec3(0.);
  if(uCloth<.5){float k=Q.y-(8.7-.10*(Q.x+.9)*(Q.x+.9)),st=smoothstep(.035,.0,abs(gE-.30))*step(.45,fract((Q.x+Q.y*.6)*4.));a+=uGA*.10*st;
   em+=uGA*.35*exp(-kare((gE-.46)/.035));
   float d=0.;if(R.z>.05){vec2 q=vec2((Q.x+3.3)/6.0,(Q.y-3.1)/4.2);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)d=texture(uDecal,q).r*smoothstep(.05,.35,R.z)*uDk;}a=mix(a,uGA*.35,d);em+=uGA*vec3(1.,.55,.6)*d*(.20+.16*uPulse)*(.6+.8*vn(Q*2.2));
   float b=gBand(Q.y);a=mix(a,uGC*.5,b);vec2 z=abs(vec2(Q.x+.1,Q.y-.35));if(R.z>.2&&max(z.x-.75,z.y-.56)<0.&&max(z.x-.45,z.y-.28)>0.){met=1.;}}
  else{float y1=abs(Q.y+6.6),y2=abs(Q.y+10.4),y=min(y1,y2);if(y<.62){a=uGC*.55;float t=atan(Q.x,Q.z);if(y<.60&&abs(t)<.36&&(y>.34||abs(t)>.20))met=1.;if(abs(fract(t*2.2)-.5)<.07&&y<.12)met=1.;}else em+=uGA*.30*exp(-kare((y-.74)/.04));
   float q=fract((Q.y+atan(Q.x,Q.z)*.55)*.42);a*=.7+.5*smoothstep(0.,.3,q);if(y>.62)a=mix(a,uGA*.10,smoothstep(.55,.75,vn(vec3(Q.y*.35,atan(Q.x,Q.z)*1.4,2.)))*.8);}
  if(met>.5){a=vec3(.30,.29,.31);ro=.24;}
  c=a*(amb*O*1.1+lc*s*max(nl,0.)*.42);c+=spec(n,v,uKey,ro,mix(vec3(.035),vec3(.55),met))*lc*s*.8+env(reflect(-v,n),ro)*uAmbT*mix(.022+.12*pow(1.-clamp(dot(n,v),0.,1.),5.),.7,met)*O+em+rmC*.55;}
 else if(uCloth>.5){vec3 a=vec3(.035,.034,.036)*(.7+.6*vn(Q*2.));c=a*(amb*1.4*O+lc*s*max(nl,0.)*.6)+pow(1.-clamp(dot(n,v),0.,1.),3.)*vec3(.035)*O;}
 else{
  float m=vn(Q*1.3)*.6+vn(Q*4.)*.4,red=0.;for(int i=0;i<14;i++){vec3 d=Q-uJ[i].xyz;red+=exp(-dot(d,d)/(uJ[i].w*uJ[i].w*1.3));}
  vec3 a=mix(vec3(.330,.172,.108),vec3(.430,.250,.165),m);a=mix(a,vec3(.410,.150,.100),clamp(red*.40,0.,.42));a=mix(a,vec3(.500,.270,.200),smoothstep(.2,-.6,R.z)*.72);
  /* parmak uçları kanlı, kıvrımlar koyu */float uc=0.;for(int i=0;i<5;i++){vec3 q=(uNail[i]*vec4(Q,1.)).xyz;uc=max(uc,exp(-dot(q,q)*.55));}a=mix(a,vec3(.520,.205,.150),uc*.45);a*=1.-clamp(-h*7.,0.,.38);
  /* damar, çil, avuç ve kenar kızarıklığı */
  float ve=0.;if(R.z>0.)for(int i=0;i<10;i++){vec2 g=uVein[i].zw-uVein[i].xy,e=Q.xy-uVein[i].xy;float t=clamp(dot(e,g)/dot(g,g),0.,1.);e-=g*t;e.x+=.09*sin(Q.y*3.1);ve=max(ve,exp(-dot(e,e)/.045));}
  a=mix(a,a*vec3(.80,.93,1.02),ve*.55*smoothstep(.1,.6,R.z));a=mix(a,vec3(.50,.24,.19),smoothstep(.52,.75,vn(Q*.9+4.))*.28);
  a*=1.-.12*smoothstep(.80,.90,vn(Q*4.7+31.))*smoothstep(0.,.5,R.z);a*=.94+.12*vn(Q*19.);
  a=mix(a,mix(vec3(.53,.275,.215),vec3(.59,.36,.29),m),nail);a=mix(a,vec3(.68,.52,.45),lun*.6);a=mix(a,vec3(.74,.67,.57),tip*.8);a*=1.-rim*vec3(.20,.30,.32);
  vec3 wrap=clamp((vec3(nl)+vec3(.46,.17,.08))/(1.+vec3(.46,.17,.08)),0.,1.);wrap*=wrap*.35+.65;vec3 sh=pow(vec3(s),vec3(.55,.9,1.1));
  vec3 ao=pow(vec3(clamp(O,.02,1.)),vec3(.7,1.,1.15));
  c=a*(amb*ao*1.15+lc*wrap*sh*.40);/* ışık parmak kenarından deriye sızar */
  float th=kare(clamp(dot(v,-uKey)*.5+.5,0.,1.))*pow(1.-clamp(dot(n,v),0.,1.),2.5);c+=vec3(.42,.10,.05)*lc*th*.22*O;c+=a*vec3(.16,.11,.07)*max(-n.y,0.)*O;
  float ro=mix(.50+.14*m,.16,nail),pr=mix(.55+.75*vn(Q*31.)*vn(Q*17.),1.,nail);c+=(spec(n,v,uKey,ro,vec3(.028))*.62+spec(n,v,uKey,ro*.62,vec3(.028))*.10*(1.-nail))*pr*lc*s+env(reflect(-v,n),ro)*uAmbT*(.022+.26*pow(1.-clamp(dot(n,v),0.,1.),5.))*O*pr*.9+a*rmC*1.4;if(uSuit>.5&&uCloth<.5)c*=mix(1.,.45,smoothstep(-.35,.0,gE));}
 o=vec4(c,1.);}`,
handShadV:`layout(location=0)in vec3 aP;layout(location=2)in vec4 aW;layout(location=3)in vec4 aB;uniform mat4 uVP,uM,uBone[17];void main(){mat4 b=uBone[int(aB.x)]*aW.x+uBone[int(aB.y)]*aW.y+uBone[int(aB.z)]*aW.z+uBone[int(aB.w)]*aW.w;gl_Position=uVP*uM*b*vec4(aP,1.);}`,
/* el ekipmanı: kemiğe bağlı metal, taş, ışık ve kristal parçalar */
ekipV:`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in float aT;layout(location=4)in float aB;uniform mat4 uVP,uM,uBone[17];out vec3 P,N,C,Q;flat out float T;
void main(){mat4 b=uBone[int(aB+.5)];P=(uM*b*vec4(aP,1.)).xyz;N=mat3(uM)*mat3(b)*aN;C=aC;T=aT;Q=aP;gl_Position=uVP*vec4(P,1.);}`,
ekipF:COMMON+`in vec3 P,N,C,Q;flat in float T;uniform vec3 uKey,uKC,uAmbT,uRimC;uniform float uPulse,uKapali;uniform mat4 uHandM;uniform sampler2DShadow uHS;out vec4 o;
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 n=normalize(N),v=normalize(uEye-P);if(dot(n,v)<0.)n=-n;vec3 q=(uHandM*vec4(P+n*.0016,1.)).xyz*.5+.5;float s=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)s+=texture(uHS,vec3(q.xy+vec2(i,j)*.0022,q.z-.004));s/=9.;
 vec3 lc=uKC,R=reflect(-v,n);float nl=max(dot(n,uKey),0.),e=clamp(dot(n,v),0.,1.),side=.5+.5*dot(n,normalize(vec3(-1.,.3,-.1)));vec3 amb=(mix(vec3(.15,.12,.09),vec3(.32,.31,.31),n.y*.5+.5)+vec3(.5,.45,.38)*side*side*.75)*uAmbT,c;float g=vn(Q*6.)*.6+vn(Q*17.)*.4;
 if(T>4.5){ /* ahşap: damar, lif, budak, aşınmış kenar */vec3 u=abs(Q.x)>5.80&&abs(Q.z)<3.6?Q.zyx:Q;float yy=floor(u.y*.69+u.z*.21);u.x+=yy*7.3;float hl=vn(u*vec3(.16,.95,.95)),r1=fract(hl*7.+vn(u*vec3(.5,3.,3.))*.35),li=vn(u*vec3(.9,19.,19.)),bd=smoothstep(.80,.95,vn(u*vec3(.55,1.2,1.2)+9.));vec3 a=C*(.50+.55*smoothstep(0.,.75,r1)*(1.-smoothstep(.86,1.,r1))+.10)*(.70+.55*li)*(1.-.55*bd);a=mix(a,a*vec3(1.25,1.08,.9)+.012,smoothstep(.62,.9,g));c=a*(amb*1.25+lc*s*nl*.52)+spec(n,v,uKey,.34+.22*li,vec3(.045))*lc*s*.8+env(R,.45)*.035*(.5+pow(1.-e,3.)*3.)*(1.-.6*li);}
 else if(T>3.5){float f=pow(1.-e,3.),cr=smoothstep(.05,.0,abs(vn(Q*2.6)-.5));c=C*(amb*1.1+lc*s*nl*.35)+C*C*(.22+1.1*f+.25*uPulse)+env(R,.08)*(.16+.8*f)+spec(n,v,uKey,.13,vec3(.06))*lc*s+(C+.3)*cr*.16;}
 else if(T>2.5){c=C*(1.15+.55*uPulse)*(.75+.35*e)+C*C*.2;}
 else if(T>1.5){float f=pow(1.-e,4.);c=C*(.30+.9*pow(e,3.)+.22*uPulse)+C*(amb+lc*s*nl*.5)*.5+env(R,.06)*(.18+.9*f)+spec(n,v,uKey,.10,vec3(.10))*lc*s*1.4;}
 else if(T>.5){float r=.22+.08*g;vec3 f0=C*(.92+.12*g);c=f0*amb*.42+f0*lc*s*nl*.18+spec(n,v,uKey,r,f0)*lc*s*.62+env(R,r)*uAmbT*f0*1.7;c+=f0*(.05+.35*pow(1.-e,3.));c*=mix(.90,1.04,smoothstep(.2,.8,g));}
 else{vec3 a=C*(.62+.5*g);c=a*(amb*1.05+lc*s*nl*.42)+spec(n,v,uKey,.5,vec3(.035))*lc*s*.6+pow(1.-e,4.)*vec3(.05);}
 o=vec4(c+uRimC*pow(1.-e,3.)*.35,1.);if(uKapali>0.)o.rgb=mix(o.rgb*.05,vec3(dot(o.rgb,vec3(.3))),.02);}`,
ekipS:`layout(location=0)in vec3 aP;layout(location=4)in float aB;uniform mat4 uVP,uM,uBone[17];void main(){gl_Position=uVP*uM*uBone[int(aB+.5)]*vec4(aP,1.);}`,
/* cam: sahneyi kırarak gösterir */
glassV:`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;uniform mat4 uVP,uM;out vec3 P,N,Q;void main(){Q=aP;P=(uM*vec4(aP,1.)).xyz;N=mat3(uM)*aN;gl_Position=uVP*vec4(P,1.);}`,
glassF:COMMON+`in vec3 P,N,Q;uniform vec4 uCam;uniform mat4 uM;uniform vec3 uAW;uniform sampler2D uScene;uniform vec2 uRes;uniform vec3 uTint;uniform float uThick,uBack;uniform mat4 uV;out vec4 o;
void main(){vec3 n=normalize(N),v=normalize(uEye-P);
 /* uCam: x buzlu yüzey, y desen (1 yiv, 2 elmas kesim), z kristal */
 if(uCam.y>.5&&length(Q.xz)>.012){float a=atan(Q.z,Q.x);vec3 tg=normalize(mat3(uM)*vec3(-Q.z,0.,Q.x)),up=normalize(mat3(uM)[1]);float ks=smoothstep(.012,.03,Q.y)*smoothstep(.028,.034,length(Q.xz));if(uCam.y<1.5)n=normalize(n+tg*sin(a*18.)*.55*ks);else{float u=a*2.865,w=Q.y*44.;vec2 d=vec2(sin((u+w)*3.1416),sin((u-w)*3.1416));n=normalize(n+(tg*(d.x+d.y)+up*(d.x-d.y))*.30*ks);}}
 float e=dot(n,v);if(e<0.){n=-n;e=-e;}
 vec3 vn=mat3(uV)*n;float edge=pow(1.-e,2.2);vec2 uv=gl_FragCoord.xy/uRes-vn.xy*(.012+.05*edge)*uThick;vec3 bg;if(uCam.x>.5){/* buzlu: arkası dağılarak görünür */vec2 q=vec2(.010,.010*uRes.x/uRes.y);bg=vec3(0.);for(int i=0;i<6;i++){float a=float(i)*1.0472+.4,r=i<3?1.:.5;bg+=texture(uScene,clamp(uv+vec2(cos(a),sin(a))*q*r,.002,.998)).rgb;}bg/=6.;}else if(uCam.z>.5){vec2 k=vn.xy*(.004+.016*edge);bg=vec3(texture(uScene,clamp(uv-k,.002,.998)).r,texture(uScene,clamp(uv,.002,.998)).g,texture(uScene,clamp(uv+k,.002,.998)).b);}else bg=texture(uScene,clamp(uv,.002,.998)).rgb;
 vec3 ab=pow(uTint,vec3(uThick*(.35+2.6*edge)));float s=sunVis(P,vec3(0.));
 float f=.04+.96*pow(1.-e,5.);vec3 R=reflect(-v,n);vec3 c=bg*ab*(1.-f*.7);
 c+=uTint*uTint*(vec3(.05)+uSC*s*.05*kare(max(dot(-v,uSun),0.)))*edge*uThick*1.6; /* içten ışıma */
 c+=env(R,.03)*(f+.03)*(uBack>.5?.35:.95)+spec(n,v,uSun,.13,vec3(.05))*uSC*max(s,.12)*.8;vec3 ll;float li=lampAt(P,ll);c+=spec(n,v,ll,.16,vec3(.05))*LAMPC*li*3.+uTint*LAMPC*li*edge*.10*uThick;
 vec3 pp=pts(P,n,.4);c+=uTint*pp*edge*.35*uThick;
 if(uCam.x>.5)c=mix(c,uTint*(uAW*.55+uSC*s*(.05+.10*max(dot(n,uSun),0.))+pp*.45),.42);
 if(uCam.z>.5){/* her yüz ışığı başka yöne kırar */float fz=fract(dot(floor(n*7.),vec3(.37,.71,.53)));c=c*mix(.62,1.22,fz)+uTint*uTint*(.05+.16*fz*edge)*(uAW+uSC*s*.08);}
 if(uCam.z>.5)c+=env(R,.02)*(.10+.5*edge)+spec(n,v,uSun,.05,vec3(.08))*uSC*max(s,.2);
 o=vec4(c,1.);}`,
/* yerdeki ışık işaretleri, görüş alanı, dalga */
flatV:`layout(location=0)in vec3 aP;layout(location=1)in float aA;uniform mat4 uVP,uM;out float A;out vec3 P;void main(){A=aA;P=aP;gl_Position=uVP*uM*vec4(aP,1.);}`,
flatF:`in float A;in vec3 P;uniform vec4 uC;uniform float uTime;out vec4 o;void main(){o=vec4(uC.rgb*uC.a*A*(.85+.15*sin(length(P.xz)*9.-uTime*5.)),0.);}`,
/* parçacıklar: 0 toz bulutu, 1 kıymık/kağıt, 2 kıvılcım */
partV:`layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;layout(location=2)in vec3 aS;uniform mat4 uVP;uniform float uPx;out vec4 C;flat out vec2 S;void main(){gl_Position=uVP*vec4(aP,1.);gl_PointSize=clamp(aS.x*uPx/gl_Position.w,1.,220.);C=aC;S=aS.yz;}`,
partF:`in vec4 C;flat in vec2 S;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float c=cos(S.x),s=sin(S.x),k=S.y;vec2 p=mat2(c,s,-s,c)*q;float a;
 if(k<.5){float d=1.-dot(p,p);if(d<0.)discard;a=d*d;}
 else if(k<1.5){if(abs(p.x)>.85||abs(p.y)>.26+.12*p.x)discard;a=1.;}
 else if(k<2.5){a=max(0.,1.-abs(p.y)*5.)*max(0.,1.-abs(p.x));}
 else if(k<3.5){ /* alev dili */q.x+=.28*sin(q.y*4.+S.x*3.)*(1.-q.y)*.5;float w=.62*(.5+.5*q.y)+.05;a=max(0.,1.-abs(q.x)/w)*smoothstep(-1.,.1,q.y)*smoothstep(1.,.55,q.y);a*=a;}
 else if(k<4.5){ /* şimşek */float y=p.x*3.+S.x,z=.26*(abs(fract(y)-.5)*2.-.5)+.14*(abs(fract(y*2.7)-.5)*2.-.5);a=(.012/(abs(p.y-z)+.012)+.10*exp(-abs(p.y-z)*9.))*smoothstep(1.,.6,abs(p.x));}
 else if(k<5.5){ /* yıldız parıltısı */a=.03/(abs(p.x*p.y)*6.+.03)*pow(max(0.,1.-length(p)),1.6);}
 else{ /* kiraz yaprağı */vec2 z=vec2(p.x,p.y*1.7);float d=length(z)-.72+.18*smoothstep(.5,1.,z.x)*smoothstep(.22,.0,abs(z.y));if(d>0.)discard;a=.95-.35*z.x;}
 a*=C.a;float add=k>1.5&&k<5.5?0.:1.;o=vec4(C.rgb*a,a*add);}`,
/* ana menü arka planı: görsel + şelale, fener, sis, ay ve göz ışıltıları */
menuF:`in vec2 uv;uniform sampler2D uBg;uniform vec2 uCov;uniform float uTime,uDim;uniform vec3 uAc;uniform vec2 uAcP;out vec4 o;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=(uv-vec2(.5,1.))*uCov+vec2(.5,1.);p.x+=.003*sin(uTime*.25);if(uDim<.9)p=vec2(.5+(p.x-.5)*.74,p.y*.74);vec2 i=vec2(p.x*941.,(1.-p.y)*1672.);
 float w=smoothstep(8.,30.,i.x)*smoothstep(190.,150.,i.x)*smoothstep(625.,665.,i.y)*smoothstep(860.,790.,i.y);
 p.y+=w*.004*(n(vec2(i.x*.12,i.y*.03-uTime*7.))-.5);vec3 c=texture(uBg,p).rgb;c*=c;float l=dot(c,vec3(.3,.5,.2));
 c+=w*l*vec3(.7,.85,1.2)*(n(vec2(i.x*.16,i.y*.022-uTime*6.))-.35)*1.7;
 float warm=smoothstep(.10,.5,c.r-c.b)*step(380.,i.y);c*=1.+warm*(.75*n(floor(i/70.)+uTime*2.6)+.25);
 float m=length(i-vec2(248.,418.));c+=vec3(.09,.12,.22)*exp(-m/120.)*(.85+.15*sin(uTime*.6));
 vec2 e=i-vec2(860.,287.),g=i-vec2(894.,284.);c+=vec3(1.6,.08,.04)*(exp(-dot(e,e)/60.)+exp(-dot(g,g)/60.))*(.55+.45*sin(uTime*1.7));
 float f=n(i*.004+vec2(uTime*.05,0.))*.6+n(i*.010-vec2(uTime*.09,uTime*.02))*.4;c+=vec3(.022,.026,.065)*smoothstep(.35,.85,f)*smoothstep(560.,1100.,i.y);
 vec2 a=(uv-uAcP)*vec2(1.,1.8);c+=uAc*exp(-dot(a,a)*14.)*(.8+.2*sin(uTime*3.));
 c=c*c*.28+c*.74;o=vec4(c*uDim*1.12,1.);}`,
/* ışık huzmesinde yüzen toz: gölge haritasını köşede okur */
moteV:COMMON.replace(/gl_FragCoord/g,'vec4(0.)')+`uniform mat4 uVP;uniform float uTime,uPx;out float A;float h(float n){return fract(sin(n*91.345)*47453.5);}
void main(){float i=float(gl_VertexID);vec3 b=vec3(h(i),h(i+.3),h(i+.7)),p=vec3(b.x*5.6-3.2,b.y*2.9+.15,-b.z*8.5-.7);if(uNight>.5||uHz.a>.0221)p=uEye+(fract(b-uEye/vec3(9.,5.,9.))-.5)*vec3(9.,5.,9.);p+=.22*vec3(sin(uTime*.23+i),sin(uTime*.17+i*1.7)*.8,cos(uTime*.19+i*2.3));
 vec3 s=(uSunM*vec4(p,1.)).xyz*.5+.5,l;float v=texture(uShadow,vec3(s.xy,s.z-.001));float k=v*1.1+min(lampAt(p,l),1.5)*.25;gl_Position=uVP*vec4(p,1.);gl_PointSize=clamp((.0035+.005*h(i+.9))*uPx/gl_Position.w,1.,14.);A=k*smoothstep(.5,1.4,gl_Position.w)*(.5+.5*sin(uTime*1.3+i*4.));}`,
moteF:`in float A;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=max(0.,1.-dot(p,p));o=vec4(vec3(1.7,1.35,.9),A*d*.55);}`,
/* yağmur çizgileri (1) ve kar (2): kutu oyuncuyla birlikte taşınır, köşeler GPU'da üretilir */
havaV:COMMON.replace(/gl_FragCoord/g,'vec4(0.)')+`uniform mat4 uVP;uniform float uTime,uPx,uTur,uRuz;out float A;float h(float n){return fract(sin(n*91.345)*47453.5);}
void main(){bool y=uTur<1.5;float i=y?float(gl_VertexID/2):float(gl_VertexID),uc=y?float(gl_VertexID&1):0.;vec3 b=vec3(h(i),h(i+.31),h(i+.73)),K=y?vec3(11.,7.,15.):vec3(12.,6.,16.);float hz=y?9.5+3.*h(i+.5):.55+.5*h(i+.5);vec3 w=b*K;w.y-=uTime*hz;w.x+=uTime*uRuz*(y?1.:.5)+(y?0.:.35*sin(uTime*(.6+b.x)+i));w.z+=y?0.:.25*cos(uTime*(.5+b.z)+i);
 vec3 o0=uEye+vec3(0.,.6,-K.z*.42);vec3 p=o0+(fract((w-o0)/K)-.5)*K;p.y=max(p.y,.02);if(y)p+=vec3(uRuz*.035,-.34,0.)*uc*-1.;gl_Position=uVP*vec4(p,1.);gl_PointSize=y?1.:clamp((.010+.014*h(i+.9))*uPx/gl_Position.w,1.,9.);float d=gl_Position.w;A=(y?.20*(1.-uc*.85):.85)*smoothstep(.5,1.6,d)*(1.-smoothstep(9.,14.,d));}`,
havaF:COMMON+`in float A;uniform float uTur,uSim;uniform vec3 uAW;out vec4 o;void main(){float a=A;if(uTur>1.5){vec2 p=gl_PointCoord*2.-1.;a*=max(0.,1.-dot(p,p));}vec3 c=uTur<1.5?vec3(.62,.72,.86)*(.45+uAW*.5+uSim*2.):vec3(1.05,1.12,1.2)*(.5+uAW*.7);o=vec4(c,a);}`,
/* parlama + ışık huzmesi (çeyrek çözünürlük) */
fxF:COMMON+`in vec2 uv;uniform sampler2D uScene,uDepth;uniform float uShaft;uniform mat4 uInv;out vec4 o;
void main(){vec3 c=texture(uScene,uv).rgb;float l=max(c.r,max(c.g,c.b));c*=smoothstep(1.,2.6,l);c=min(c,vec3(6.));
 vec4 q=uInv*vec4(uv*2.-1.,texture(uDepth,uv).r*2.-1.,1.);vec3 p=q.xyz/q.w,d=p-uEye;float L=min(length(d),22.);d=normalize(d);
 float lm=0.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.;for(int i=0;i<16;i++){vec3 w=uEye+d*L*(float(i)+j)/16.;vec4 s=uSunM*vec4(w,1.);vec3 t=s.xyz*.5+.5;a+=texture(uShadow,vec3(t.xy,t.z-.001))*step(w.y,6.5);vec3 ll;lm+=min(lampAt(w,ll),6.);}
 float g=max(dot(d,uAyD.xyz),0.);o=vec4(c,a/16.*L*(uAyD.w>.5?.0022+.010*g*g*g*g:.0052+.040*g*g)+lm/16.*L*.0045);o.a*=uShaft;}`,
blurF:`in vec2 uv;uniform sampler2D uT;uniform vec2 uD;out vec4 o;void main(){vec4 s=texture(uT,uv)*.2;s+=(texture(uT,uv+uD*1.4)+texture(uT,uv-uD*1.4))*.2;s+=(texture(uT,uv+uD*3.4)+texture(uT,uv-uD*3.4))*.13;s+=(texture(uT,uv+uD*5.6)+texture(uT,uv-uD*5.6))*.07;o=s;}`,
/* yarım çözünürlük: rgb ıslak zeminde ekran uzayı yansıma (a ile çarpılı), a ortam kapanması */
ekF:COMMON+`in vec2 uv;uniform sampler2D uScene,uDepth;uniform mat4 uInv,uVPm;uniform vec2 uRes;uniform float uWet,uTime,uYk;out vec4 o;
float hw(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
float nw(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hw(i),hw(i+vec2(1,0)),f.x),mix(hw(i+vec2(0,1)),hw(i+vec2(1,1)),f.x),f.y);}
vec3 wp(vec2 u){vec4 q=uInv*vec4(u*2.-1.,texture(uDepth,u).r*2.-1.,1.);return q.xyz/q.w;}
void main(){float z=texture(uDepth,uv).r;o=vec4(0.,0.,0.,1.);if(z>.99995)return;vec3 p=wp(uv);float d=length(p-uEye);vec2 e=1./uRes;
 vec3 px=wp(uv+vec2(e.x,0.))-p,mx=p-wp(uv-vec2(e.x,0.)),py=wp(uv+vec2(0.,e.y))-p,my=p-wp(uv-vec2(0.,e.y));vec3 dx=dot(px,px)<dot(mx,mx)?px:mx,dy=dot(py,py)<dot(my,my)?py:my;vec3 n=normalize(cross(dx,dy));if(dot(n,uEye-p)<0.)n=-n;
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a0=j*6.2832,oc=0.,R=d<uYk?.035:.34;float rp=clamp(R/d*.9,.004,.16);
 for(int i=0;i<9;i++){float k=(float(i)+.5)/9.,a=float(i)*2.39996+a0;vec2 u=uv+vec2(cos(a)*uRes.y/uRes.x,sin(a))*rp*sqrt(k);vec3 q=wp(u)-p;float l=length(q);oc+=max(0.,dot(n,q)/(l+.002)-.10)*(1.-smoothstep(R*.6,R*1.8,l));}
 o.a=clamp(1.-oc/9.*1.9,0.,1.);
 if(uWet>0.&&p.y<.10&&n.y>.8&&d>uYk){float su=nw(p.xz*.55+3.)*.65+nw(p.xz*1.9)*.35,is=uWet*smoothstep(.55-.30*uWet,.74-.18*uWet,su);if(is>.02){vec3 v=normalize(p-uEye),nn=normalize(vec3((nw(p.xz*7.+uTime*.05)-.5)*.05,1.,(nw(p.zx*7.+9.)-.5)*.05)),r=reflect(v,nn);float f=.05+.95*pow(1.-clamp(-dot(v,nn),0.,1.),4.),s=.10+.05*j;
   for(int i=0;i<18;i++){vec3 q=p+r*s;vec4 c=uVPm*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;if(c.w<0.||u.x<0.||u.x>1.||u.y>1.)break;vec3 w=wp(u);float da=length(w-uEye),db=length(q-uEye);if(da<db-.02&&da>db-.35-s*.22&&da>uYk){vec3 k=min(texture(uScene,u).rgb,vec3(5.));o.rgb=k*f*is*(1.-smoothstep(.8,1.,abs(u.x*2.-1.)))*(1.-smoothstep(.85,1.,u.y));break;}s*=1.27;}}}}`,
postF:`in vec2 uv;uniform sampler2D uScene,uFx,uEk,uDepth;uniform vec2 uRes;uniform float uTime,uTone,uQ,uYk,uOdak,uDof,uCrom;uniform mat4 uInv,uPVP;uniform vec3 uGrade,uEye,uGlg,uIsk,uHuz;uniform float uKar,uSin;out vec4 o;
vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture(uScene,uv).rgb;vec2 q=uv-.5;float ao=1.;vec3 ya=vec3(0.);
 if(uQ>.5&&uTone<.5){vec4 w=uInv*vec4(uv*2.-1.,texture(uDepth,uv).r*2.-1.,1.);vec3 p=w.xyz/w.w;float d=length(p-uEye);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  /* hareket bulanıklığı: kameranın önceki karedeki görüşüne göre hız; el bölgesi net kalır */
  vec4 b=uPVP*vec4(p,1.);vec2 v=(uv-(b.xy/b.w*.5+.5))*.55;float vl=length(v);if(b.w>0.&&vl>.0012&&d>uYk){v*=min(1.,.030/vl);vec3 s=c;for(int i=1;i<7;i++)s+=texture(uScene,uv+v*((float(i)+j-.5)/6.-.5)).rgb;c=s/7.;}
  /* odak dışı bulanıklık: nişanda ve ağır çekimde */
  if(uDof>.02&&d>uYk){float k=clamp(abs(1./d-1./uOdak)*uOdak*1.5-.12,0.,1.)*uDof*.0095;if(k>.0006){vec3 s=c;float n=1.;for(int i=0;i<10;i++){float t=(float(i)+.5)/10.,a=float(i)*2.39996+j*6.2832;vec3 x=texture(uScene,uv+vec2(cos(a)*uRes.y/uRes.x,sin(a))*sqrt(t)*k).rgb;float g=1.+dot(x,vec3(.25));s+=x*g;n+=g;}c=s/n;}}
  vec2 e=vec2(2.2,3.4)/uRes;vec4 k=(texture(uEk,uv+e*vec2(1,1))+texture(uEk,uv+e*vec2(-1,1))+texture(uEk,uv+e*vec2(1,-1))+texture(uEk,uv+e*vec2(-1,-1)))*.25;ao=mix(1.,k.a,d<uYk?.55:.85);ya=k.rgb;c=c*ao+ya;}
 if(uCrom>.001){vec2 z=q*dot(q,q)*uCrom;vec3 s0=texture(uScene,uv).rgb;c.r+=(texture(uScene,uv+z).r-s0.r)*ao*.9;c.b+=(texture(uScene,uv-z).b-s0.b)*ao*.9;}
 vec4 f=texture(uFx,uv);c+=f.rgb*.55+uHuz*f.a;c*=1.-dot(q,q)*.85;
 if(uTone>.5)c=c*1.12/(1.+.18*c);else{float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l),.22*step(uGrade.r,.98))*uGrade;c=aces(c*1.16-.004);/* sinema rengi: gölgeler hafif mavi, ışıklar sıcak */float y=dot(c,vec3(.3,.59,.11));c=uSin>.5?mix(c*uGlg,c*uIsk,smoothstep(.03,.55,y)):mix(c*vec3(.94,1.,1.08),c*vec3(1.02,1.,.985),smoothstep(.08,.62,y));c=mix(c,c*c*(3.-2.*c),uSin>1.5?.62:uSin>.5?.34:.22);}c*=uKar;c=pow(max(c,0.),vec3(1./2.2));c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.08);
 c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.022;o=vec4(c,1.);}`
};
/* ---------- HİKÂYE SİNEMASI: yalnız hikâye modunda pişirilen malzemeler ve havada asılı sis tabakaları ----------
   20 sıva, 21 tahta kaplama, 22 zırh, 23 desenli ipek, 24 yığma taş, 25 kiremit, 26 kesme taş, 27 toprak; 28 parlak metal (dokusuz) */
SH.bake2F=SH.bakeF.slice(0,SH.bakeF.indexOf('void mt('))+`float iz=0.;
void mt(vec2 p,out vec3 c,out float h,out float r){iz=0.;float n=fbm(p,4.),g=fbm(p+.37,32.),s=fbm(p+.71,3.);
 if(uMat==0){vec2 q=p+.05*(vec2(fbm(p,6.),fbm(p+.5,6.))-.5);float k=1.-smoothstep(.0,.012,cell(q,3.));k*=smoothstep(.50,.62,s);float ak=fbm(vec2(p.x*3.,p.y)+.2,8.),dk=smoothstep(.60,.72,fbm(p+.9,5.));c=vec3(.60,.585,.55)*(.80+.30*n+.10*g);c*=1.-.30*smoothstep(.48,.70,ak);c=mix(c,vec3(.33,.27,.21)*(.7+.6*g),dk*.75);c*=1.-.7*k;h=.6+.25*n+.12*g-dk*.30-k*.5;r=.93;}
 else if(uMat==1){float x=p.x*5.,i=floor(x),f=fract(x),v=h1(vec2(i,3.));float ka=smoothstep(0.,.035,min(f,1.-f)),w=fbm(vec2(p.x,p.y)+v,4.);float l=vn(vec2(p.x*96.+w*6.,p.y*3.+i),96.)*.6+vn(vec2(p.x*224.,p.y*7.),224.)*.4,yr=sin((f+w*.7)*17.+v*9.)*.5+.5;c=mix(vec3(.20,.135,.085),vec3(.40,.29,.195),l*.65+yr*.25)*(.65+.55*v);c=mix(c,vec3(.36,.345,.32)*(.6+.5*l),smoothstep(.48,.72,s)*.55);float ci=0.;for(int j=0;j<2;j++){vec2 e=vec2((f-.5)*.2+(j==0?.045:-.045),fract(p.y*2.+v)-.5)*vec2(1.,.5);ci=max(ci,smoothstep(.0075,.0045,length(e)));}c=mix(c,vec3(.05),ci);c*=mix(.10,1.,ka)*(.85+.3*g);h=ka*.75+l*.35+yr*.12-ci*.3;r=.86-.1*yr;}
 else if(uMat==2){/* sıra sıra plakalar ve onları bağlayan iplikler */float y=p.y*8.,i=floor(y),f=fract(y),kv=1.-pow(abs(f*2.-1.),4.);float x=p.x*24.+mod(i,2.)*.5,u=fract(x),bg=smoothstep(.44,.34,abs(u-.5))*smoothstep(.30,.40,f)*smoothstep(.99,.92,f),bu=sin((f*7.+abs(u-.5)*3.)*6.283)*.5+.5;float cz=smoothstep(.90,.97,vn(vec2(p.x*60.,p.y*9.+p.x*5.),60.))*.4;iz=bg*(.75+.25*bu);c=vec3(.5);h=kv*.65+bg*(.35+.18*bu)-cz*.15;r=.3;}
 else if(uMat==3){/* ipek: ince dokuma, üst üste dalga deseni */float a=sin(p.x*804.)*.5+.5,b=sin(p.y*804.)*.5+.5;vec2 q=p*vec2(8.,16.);float de=0.;for(int j=1;j>=-1;j--){float rw=floor(q.y)+float(j);vec2 z=vec2(fract(q.x+mod(rw,2.)*.5)-.5,(q.y-rw)*.5);float d=length(z);if(d<.56){de=smoothstep(.05,.015,abs(fract(d*5.4)-.5)*.35);}}float bz=fbm(p+.2,5.);c=vec3(.33,.32,.31)*(.70+.5*n)*(.85+.2*mix(a,b,.5));c*=1.+.42*de;c*=mix(.78,1.08,smoothstep(.35,.6,bz));h=(a+b)*.10+bz*1.5+de*.22;r=.74-.22*de;}
 else if(uMat==4){vec2 q=p+.035*(vec2(fbm(p,5.),fbm(p+.5,5.))-.5);float k=cell(q,4.),e=smoothstep(.02,.20,k);float ys=smoothstep(.54,.68,fbm(p+.61,6.));c=mix(vec3(.26,.255,.25),vec3(.44,.425,.40),n)*(.70+.6*g);c=mix(c,vec3(.17,.20,.105)*(.7+.7*g),ys*.6*(1.-.5*e));c*=mix(.16,1.,smoothstep(0.,.07,k));h=e*1.1+g*.40+n*.3;r=.92;}
 else if(uMat==5){vec2 q=p*vec2(6.,6.);float i=floor(q.x),f=fract(q.x),sy=fract(q.y+mod(i,2.)*.0),yv=sqrt(max(0.,1.-pow(f*2.-1.,2.)));float v=h1(vec2(i,floor(q.y)));c=vec3(.40,.41,.43)*(.65+.35*v)*(.8+.35*g);c*=mix(.35,1.,smoothstep(0.,.10,sy))*mix(.35,1.,smoothstep(0.,.12,min(f,1.-f)));c=mix(c,vec3(.22,.26,.15),smoothstep(.60,.72,n)*.55);h=yv*.9+sy*.35+g*.12;r=.62;}
 else if(uMat==6){vec2 b=p*vec2(2.,4.);b.x+=mod(floor(b.y),2.)*.5;vec2 i=mod(floor(b),vec2(2.,4.)),f=fract(b);vec2 e=min(f,1.-f)*vec2(.5,.25);float m=smoothstep(.0,.014,min(e.x,e.y)+.010*(g-.45)),v=h1(i+3.),kl=vn(vec2(p.x*70.+p.y*30.,p.y*70.-p.x*30.),10.);c=mix(vec3(.36,.335,.30),vec3(.50,.47,.42),v*.5+n*.5)*(.68+.55*g);c*=mix(.22,1.,m);c=mix(c,vec3(.21,.23,.13),smoothstep(.62,.74,fbm(p+.3,7.))*.5);h=m*.9+g*.45+n*.3;r=.90;}
 else{float t=cell(p,22.),t2=cell(p+.4,11.);float ta=smoothstep(.30,.55,t2)*step(.62,h1(floor(p*11.)));c=mix(vec3(.13,.105,.075),vec3(.29,.235,.165),n*.7+g*.4);c=mix(c,vec3(.36,.34,.31)*(.6+.6*g),ta*.7);float yo=smoothstep(.50,.66,fbm(p+.17,5.)+.12*(g-.5));c=mix(c,vec3(.115,.150,.055)*(.6+1.1*g),yo*.8);h=n*.5+g*.55+ta*.55+yo*.25*g+smoothstep(0.,.3,t)*.15;r=.97;}
}
void main(){vec3 c,t;float h,r,hx,hy,q;vec2 p=fract(uv);mt(p,c,h,r);float z=iz;float e=1./512.;mt(p+vec2(e,0.),t,hx,q);mt(p+vec2(0.,e),t,hy,q);vec2 n=vec2(h-hx,h-hy)*(uMat==3?1.1:1.8);oA=vec4(sqrt(clamp(c,0.,1.)),r);oB=vec4(clamp(n*.25+.5,0.,1.),h*.6,z);}`;
/* havada asılı sis: kameranın çevresinde dolanan yumuşak tabakalar; derinlikle kesişmeleri yumuşatılır */
SH.sisV=COMMON.replace(/gl_FragCoord/g,'vec4(0.)')+`uniform mat4 uVP;uniform vec3 uSag,uYuk;uniform vec4 uSB;uniform float uTime;out vec3 P;out vec2 U;flat out float K;float hh(float n){return fract(sin(n*91.345)*47453.5);}
void main(){int i=gl_VertexID/6,j=gl_VertexID%6;vec2 q=vec2(j==1||j==2||j==4?1.:-1.,j==2||j==4||j==5?1.:-1.);float f=float(i);vec3 K3=vec3(26.,1.,26.),w=vec3(hh(f),hh(f+.3),hh(f+.7))*K3;w.x+=uTime*(.10+.12*hh(f+.5));w.z+=uTime*.05;vec3 e0=uEye-vec3(0.,0.,uSB.x),c=e0+(fract((w-e0)/K3)-.5)*K3;c.y=.35+hh(f+.3)*1.3;float b=2.6+2.2*hh(f+.9);U=q;K=f;P=c+uSag*q.x*b+vec3(0.,1.,0.)*q.y*b*.42;gl_Position=uVP*vec4(P,1.);}`;
SH.sisF=COMMON+`in vec3 P;in vec2 U;flat in float K;uniform sampler2D uDepth;uniform mat4 uInv;uniform vec2 uRes;uniform float uTime;uniform vec3 uAW;uniform vec4 uSB;out vec4 o;
void main(){float r=1.-dot(U,U);if(r<=0.)discard;vec2 u=gl_FragCoord.xy/uRes;vec4 w=uInv*vec4(u*2.-1.,texture(uDepth,u).r*2.-1.,1.);float zd=length(w.xyz/w.w-uEye),d=length(P-uEye);float n=sn(U*1.7+K*7.3+uTime*.05)*.6+sn(U*4.1-K*3.1-uTime*.07)*.4;
 float a=r*r*smoothstep(.22,.85,n)*smoothstep(0.,1.4,zd-d)*smoothstep(uSB.y,uSB.y+2.8,d)*smoothstep(uSB.z,uSB.z-5.,d)*smoothstep(-.1,.5,P.y)*min(uSis.x*7.,.55);if(a<.004)discard;vec3 v=(P-uEye)/d;float m=max(dot(v,uAyD.xyz),0.);vec3 c=uHz.rgb*1.7+uSC*(.020+.10*pow(m,5.))+pts(P,vec3(0,1,0),1.)*.16;o=vec4(c*a,a);}`;

/* ---------- BÖLÜM MALZEMELERİ: yalnız 300 bölümde, aynı altı katmanın yerine pişirilir (render.js: malzeme) ----------
   0 yontma taş, 1 tuğla, 2 ahşap (budak, halka, lif), 3 dövme metal, 4 hedef kâğıdı, 5 keten kumaş. Pürüz .55 altı çıplak metal demektir */
SH.bakeKF=(()=>{const b=SH.bakeF,i=b.indexOf('void mt('),j=b.indexOf('void main()'),e=b.indexOf('else if(uMat==1)'),f=b.indexOf('else if(uMat==2)'),g=b.indexOf('else if(uMat==4)'),h=b.indexOf('else{ /* dokuma');return b.slice(0,i)+`void mt(vec2 p,out vec3 c,out float h,out float r){
 float n=fbm(p,4.),g=fbm(p+.37,32.),s=fbm(p+.71,3.);
 if(uMat==0){ /* yontma taş: mineral damarı, keski izi, oyuk, seyrek kılcal çatlak, liken */
  vec2 q=p+.06*(vec2(fbm(p,5.),fbm(p+.5,5.))-.5);float k=1.-smoothstep(0.,.011,cell(q,2.));k*=smoothstep(.60,.70,fbm(p+.23,4.));
  float dm=fbm(vec2(p.x*2.+.5*n,p.y*5.),4.),mi=vn(p*170.,170.),oy=smoothstep(.70,.84,vn(p*46.,46.)*.6+vn(p*92.,92.)*.4),ks=sin((p.x*3.+p.y*2.)*50.265+n*9.)*.5+.5;ks*=smoothstep(.45,.65,fbm(p+.83,6.));
  c=mix(vec3(.205,.200,.195),vec3(.385,.368,.340),n*.55+dm*.45)*(.74+.42*g)*(.90+.20*mi);c=mix(c,c*vec3(.80,.70,.58),smoothstep(.54,.72,s)*.55);
  float li=smoothstep(.61,.67,fbm(p+.61,11.))*smoothstep(.42,.55,g);c=mix(c,vec3(.36,.37,.27),li*.30);c*=1.-.38*oy;c*=1.-.72*k;h=n*.55+g*.55+ks*.20-oy*.45-k*.9+mi*.06;r=.86-.10*n+.06*li;}
 `+b.slice(e,f)+`else if(uMat==2){ /* ahşap: lifler budakların çevresinden dolanır */
  vec2 q=p;float bd=0.,hl=0.;for(int i=0;i<3;i++){float f=float(i);vec2 m=vec2(.18+.31*f+.06*h1(vec2(f,2.)),h1(vec2(f,7.))),d=p-m;d-=floor(d+.5);d.y*=.42;float l=length(d);q.x+=d.x*exp(-l*l*420.)*-.55;float z=smoothstep(.030,.016,l);bd=max(bd,z);hl+=z*(sin(l*900.)*.5+.5);}
  float w=fbm(vec2(q.x*1.,p.y*1.),3.),l=vn(vec2(q.x*110.+w*7.,p.y*5.),110.)*.55+vn(vec2(q.x*256.,p.y*11.),256.)*.45,yl=q.x*13.+w*2.0+.12*sin(p.y*6.2832),yh=fract(yl);yh=smoothstep(0.,.62,yh)*smoothstep(1.,.80,yh);
  float ca=smoothstep(.83,.93,vn(vec2(q.x*52.,p.y*2.+w),52.))*smoothstep(.45,.62,s);
  c=mix(vec3(.215,.132,.074),vec3(.455,.315,.195),yh*.62+l*.38);c*=.84+.30*n;c=mix(c,vec3(.40,.365,.315)*(.62+.5*l),smoothstep(.52,.74,s)*.42);c=mix(c,vec3(.115,.062,.034)*(.75+.5*hl),bd*.88);c=mix(c,vec3(.040,.026,.018),ca*.85);
  h=l*.55+yh*.38+g*.10-ca*1.0-bd*.18;r=mix(.60,.86,l*.5+(1.-yh)*.5);}
 else if(uMat==3){ /* dövme metal: çekiç yüzü, ince fırça izi, çizik; pas yalnız çukur ve lekelerde */
  float ck=smoothstep(.0,.75,cell(p+.02*vec2(n,s),7.)),fr=vn(vec2(p.x*230.,p.y*9.),230.)*.6+vn(vec2(p.x*120.,p.y*4.),120.)*.4,cz=0.;for(int i=0;i<4;i++){float a=float(i)*.9+.3;vec2 q=vec2(floor(cos(a)*2.+.5)*p.x+floor(sin(a)*3.+.5)*p.y,p.x-p.y);cz=max(cz,smoothstep(.93,.98,vn(vec2(q.x*84.,q.y*4.),84.)));}
  float ru=smoothstep(.60,.72,n*.70+g*.24+(1.-ck)*.07),pt=smoothstep(.50,.66,s);c=vec3(.47,.465,.455)*(.90+.08*ck+.12*fr);c=mix(c,c*vec3(.62,.64,.66),pt*.55);c=mix(c,mix(vec3(.13,.055,.028),vec3(.36,.155,.060),g),ru);c=mix(c,vec3(.70),cz*(1.-ru)*.45);
  h=ck*.09+n*.55+fr*.05-cz*.08-ru*.16+g*.30*ru;r=mix(.27+.12*fr+.10*pt,.92,ru)-.05*cz;}
 `+b.slice(g,h)+`else{ /* keten kumaş: düzgün atkı çözgü, geniş ve yumuşak kırışık */
  float a=sin(p.x*603.186)*.5+.5,b=sin(p.y*603.186)*.5+.5,ust=step(.5,fract(p.x*48.+floor(p.y*96.)*.5)),ip=.90+.20*vn(vec2(p.x*96.,p.y*5.),96.),iq=.90+.20*vn(vec2(p.x*5.,p.y*96.),96.),kr=fbm(vec2(p.x*2.+.3*n,p.y),2.);
  c=vec3(.355,.315,.245)*mix(ip,iq,ust)*(.80+.20*mix(a,b,ust))*(.80+.40*kr);c=mix(c,c*vec3(.84,.74,.60),smoothstep(.58,.76,s)*.35);h=a*.16+b*.16+kr*2.6;r=.90;}
}
`+b.slice(j)})();
