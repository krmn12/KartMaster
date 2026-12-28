/* ---------- GÖLGELENDİRİCİLER ---------- */
const GL_HEAD='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;precision highp sampler2DArray;\n';
const COMMON=`
uniform vec3 uEye,uSun;uniform mat4 uSunM;uniform sampler2DShadow uShadow;
uniform vec3 uSC,uPC[4];uniform vec4 uPL[4],uHz;uniform float uNight;
float sunVis(vec3 p,vec3 n){vec4 q=uSunM*vec4(p+n*.012,1.);vec3 s=q.xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 0.;
 float o=1.1/2048.,r=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)r+=texture(uShadow,vec3(s.xy+vec2(i,j)*o,s.z-.0011));return r/9.;}
/* ortam yansıması: loş salon, solda parlak pencereler */
vec3 env(vec3 d,float r){
 if(uNight>.5){ /* gece: lacivert gök, ay ve sıcak fener lekeleri */
  vec3 k=mix(vec3(.025,.028,.045),vec3(.07,.10,.21),smoothstep(-.3,.9,d.y));float m=max(dot(d,uSun),0.);k+=vec3(1.5,1.9,2.9)*smoothstep(1.-.02-r*.5,1.,m)*(1.-r*.6);
  float a=max(dot(d,normalize(vec3(-.55,.05,-.83))),0.),b=max(dot(d,normalize(vec3(.55,.05,-.83))),0.),e=mix(90.,5.,sqrt(r));k+=vec3(1.9,.85,.28)*(pow(a,e)+pow(b,e))*(1.-r*.5);return k;}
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
vec3 haze(vec3 c,vec3 p){float d=length(p-uEye);return mix(c,uHz.rgb,1.-exp(-d*uHz.a));}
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
bakeF:`in vec2 uv;uniform int uMat;layout(location=0)out vec4 oA;layout(location=1)out vec4 oB;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=mod(i,n),b=mod(i+1.,n);return mix(mix(h1(a),h1(vec2(b.x,a.y)),f.x),mix(h1(vec2(a.x,b.y)),h1(b),f.x),f.y);}
float fbm(vec2 p,float n){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p*n,n);n*=2.;a*=.5;}return s;}
float cell(vec2 p,float n){vec2 i=floor(p*n),f=fract(p*n);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 g=vec2(x,y),c=mod(i+g,n);float d=length(g+vec2(h1(c),h1(c+71.))-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void mt(vec2 p,out vec3 c,out float h,out float r){
 float n=fbm(p,4.),g=fbm(p+.37,32.),s=fbm(p+.71,3.);
 if(uMat==0){ /* çatlak beton */
  vec2 q=p+.03*(vec2(fbm(p,8.),fbm(p+.5,8.))-.5);float k=smoothstep(.0,.035,cell(q,3.))*.85+.15;k=mix(1.,k,smoothstep(.42,.62,s));
  c=mix(vec3(.19,.175,.155),vec3(.36,.335,.295),n)*(.75+.5*g)*mix(.35,1.,k);float st=smoothstep(.55,.72,s);c=mix(c,c*vec3(.62,.55,.47),st);h=n*.35+g*.4+k*.8;r=mix(.92,.58,st);}
 else if(uMat==1){ /* dökülmüş boyalı tuğla */
  vec2 b=p*vec2(5.,16.);b.x+=mod(floor(b.y),2.)*.5;vec2 i=mod(floor(b),vec2(5.,16.)),f=fract(b);vec2 e=min(f,1.-f)*vec2(.24,.075)*1.;
  float m=smoothstep(.004,.013,min(e.x,e.y)+.006*(g-.5)),v=h1(i+3.);
  vec3 br=mix(vec3(.24,.095,.06),vec3(.40,.19,.125),v)*(.65+.7*g);c=mix(vec3(.30,.275,.24)*(.6+.6*g),br,m);
  float pa=smoothstep(.47,.53,n*.75+g*.12+s*.2);c=mix(c,vec3(.42,.43,.38)*(.72+.4*g),pa*(.45+.55*m));h=m*.9+g*.35+pa*.18;r=mix(.93,.72,pa);}
 else if(uMat==2){ /* eski ahşap, lifler v boyunca */
  vec2 q=vec2(p.x*1.,p.y);float w=fbm(vec2(p.x,p.y*.25+.1),4.);float l=vn(vec2(p.x*64.+w*9.,p.y*4.),64.)*.6+vn(vec2(p.x*160.,p.y*8.),160.)*.4;
  float kn=smoothstep(.10,.0,abs(cell(p*vec2(1.,1.),2.)-.02));c=mix(vec3(.17,.105,.062),vec3(.46,.33,.215),l*.75+n*.35);c=mix(c,vec3(.42,.385,.335)*(.6+.5*l),smoothstep(.45,.7,s)*.6);c*=.8+.4*g;h=l*.8+g*.2;r=.82;}
 else if(uMat==3){ /* boyası kalkmış paslı sac */
  float ru=smoothstep(.46,.56,n*.8+g*.22);c=mix(vec3(.46)*(.85+.25*g),mix(vec3(.16,.062,.03),vec3(.42,.18,.07),g),ru);h=.5-ru*.4+g*.35*ru;r=mix(.42,.95,ru);}
 else if(uMat==4){ /* kağıt hedef */
  float d=length(p-.5)*2.;c=vec3(.66,.60,.48)*(.75+.4*n);float k=mod(d*6.,1.);float ln=smoothstep(.05,.02,abs(k-.5)*.5)*step(d,.95);float bl=step(d,.42);c=mix(c,vec3(.05),bl*.9);c=mix(c,mix(vec3(.05),vec3(.6),bl),ln*.8);c=mix(c,vec3(.5,.06,.04),step(d,.1));
  float ho=1.;for(int i=0;i<7;i++){vec2 q=vec2(h1(vec2(i,3)),h1(vec2(i,9)))*.7+.15;ho*=smoothstep(.012,.018,length(p-q));}c*=mix(.08,1.,ho);h=.5+.1*g;r=.9;}
 else{ /* çuval bezi */
  float a=sin(p.x*402.12)*.5+.5,b=sin(p.y*402.12)*.5+.5;c=mix(vec3(.24,.19,.125),vec3(.44,.37,.26),mix(a,b,step(.5,fract(p.x*32.+floor(p.y*64.)*.5))))*(.6+.7*n);h=a*.4+b*.4;r=.95;}
}
void main(){vec3 c,t;float h,r,hx,hy,q;vec2 p=fract(uv);mt(p,c,h,r);float e=1./512.;mt(p+vec2(e,0.),t,hx,q);mt(p+vec2(0.,e),t,hy,q);
 vec2 n=vec2(h-hx,h-hy)*(uMat==1?3.:2.);oA=vec4(sqrt(clamp(c,0.,1.)),r);oB=vec4(n*.25+.5,h*.6,1.);}`,
/* sahne */
worldV:`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aU;layout(location=3)in vec4 aT;layout(location=4)in float aL;
uniform mat4 uVP,uM;out vec3 P,N;out vec2 U;out vec4 T;flat out float L;void main(){P=(uM*vec4(aP,1.)).xyz;N=mat3(uM)*aN;U=aU;T=aT;L=aL;gl_Position=uVP*vec4(P,1.);if(aL>13.5&&aL<14.5)gl_Position.z=gl_Position.w*.99999;}`,
worldF:COMMON+`in vec3 P,N;in vec2 U;in vec4 T;flat in float L;uniform sampler2DArray uA,uB;uniform sampler2D uBd;uniform float uGlow,uTime;uniform vec3 uAW,uSkA,uSkB;uniform vec4 uFx;out vec4 o;
float hw(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
float nw(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hw(i),hw(i+vec2(1,0)),f.x),mix(hw(i+vec2(0,1)),hw(i+vec2(1,1)),f.x),f.y);}
void main(){
 if(uFx.a>0.){float d=nw(P.xy*17.+P.z*9.)*.7+nw(P.zy*41.)*.3;if(d<uFx.a)discard;if(d<uFx.a+.07&&uFx.a>.02){o=vec4(uFx.rgb*2.5+.02,1.);return;}}
 if(L>14.5){ /* buz ve kristal: içten ışıyan, yarı saydam görünüm */
  vec3 n=normalize(N),v=normalize(uEye-P);float e=max(dot(n,v),0.),f=pow(1.-e,3.),w=nw(U*7.),cr=smoothstep(.035,.0,abs(nw(U*3.4+w*.6)-.5)),s=sunVis(P,n);vec3 b=T.rgb,R=reflect(-v,n);
  vec3 c=b*(uAW*(.34+.30*n.y)+uSC*s*(.10+.30*max(dot(n,uSun),0.))+pts(P,n,.35)*.8)*(.75+.5*w)+env(R,.10)*(.07+.80*f)+spec(n,v,uSun,.16,vec3(.05))*uSC*s*.8;
  c+=b*(b*.6+.12)*T.a*uGlow*(.30+1.25*f+.5*w*(1.-e))+(b+.25)*cr*(.10+.22*T.a);c+=uFx.rgb*(uFx.a>0.?0.:1.)*(.25+f);o=vec4(haze(c,P),1.);return;}
 if(L>13.5){ /* gök kubbe: degrade, ay, yıldız, bulut, dağ silueti */
  vec3 d=normalize(P-uEye);float y=max(d.y,0.),az=atan(d.x,-d.z);vec3 c=mix(uSkB,uSkA,pow(smoothstep(-.02,.75,d.y),.7));float m=dot(d,uSun);c+=uSC*(.42*smoothstep(.9975,.9982,m)*(.75+.35*nw(d.xy*46.))+.05*exp((m-1.)*60.)+.018*exp((m-1.)*7.));
  vec2 q=d.xz/(y+.22);float cl=nw(q*1.7+uTime*.012)*.6+nw(q*4.1-uTime*.02)*.4;c=mix(c,uSkB*1.5+uSC*.02,smoothstep(.50,.85,cl)*.55*smoothstep(0.,.25,d.y));
  vec2 s=floor(d.xy*130.+d.z*57.);c+=vec3(.7,.8,1.)*step(.9965,hw(s))*smoothstep(.15,.5,d.y)*uNight*(.5+.5*sin(uTime*2.+s.x));
  float h1=.05+.10*nw(vec2(az*2.3+9.,1.))+.05*nw(vec2(az*7.,2.)),h2=.02+.07*nw(vec2(az*3.7+3.,5.))+.03*nw(vec2(az*13.,7.));c=mix(c,uSkB*.62,smoothstep(h1+.004,h1-.004,d.y));c=mix(c,uSkB*.36,smoothstep(h2+.003,h2-.003,d.y));o=vec4(c,1.);return;}
 if(L>12.5){ /* dere */
  vec2 q=vec2(P.x*3.-uTime*.9,P.z*7.);float e=.06,h=nw(q)+.5*nw(q*2.3-uTime*.5),hx=nw(q+vec2(e,0.))+.5*nw((q+vec2(e,0.))*2.3-uTime*.5),hz=nw(q+vec2(0.,e))+.5*nw((q+vec2(0.,e))*2.3-uTime*.5);
  vec3 n=normalize(vec3((h-hx)*2.4,1.,(h-hz)*2.4)),v=normalize(uEye-P);float f=.05+.95*pow(1.-max(dot(n,v),0.),4.);vec3 c=mix(vec3(.010,.035,.085),env(reflect(-v,n),.12),f)+pts(P,n,.2)*vec3(.03,.05,.09)+spec(n,v,uSun,.16,vec3(.04))*uSC*sunVis(P,vec3(0,1,0));c+=vec3(.22,.32,.5)*smoothstep(1.12,1.3,h);o=vec4(haze(c,P),1.);return;}
 if(L>11.5){vec3 c=texture(uBd,clamp(U,.002,.998)).rgb;c*=c;o=vec4(c*.62*T.rgb,1.);return;}
 if(L>10.5){vec3 n=normalize(N),v=normalize(uEye-P);float e=max(dot(n,v),0.);vec3 em=T.rgb*uGlow*(.45+.95*e)*T.a*1.35;o=vec4(haze(em+em*em*.25+T.rgb*(uAW*.16+.02+pts(P,n,.3)*.35),P),1.);return;}
 if(L>9.5){o=vec4(mix(vec3(.16,.15,.13),vec3(7.,4.4,2.),uGlow),1.);return;}
 if(L>8.5){ /* pencere dışı gökyüzü */float y=smoothstep(.8,3.6,P.y);o=vec4(mix(vec3(1.5,1.15,.75),vec3(2.5,2.25,1.9),y)*(.85+.3*sin(P.z*2.1)*sin(P.y*3.+P.z)),1.);return;}
 vec4 a=texture(uA,vec3(U,L)),b=texture(uB,vec3(U,L));vec3 n=normalize(N),alb=a.rgb*a.rgb*T.rgb;float r=a.a;bool cl=L>2.5&&L<3.5&&T.a>1.1;if(cl){alb=T.rgb*(.30+.16*b.z+.05*nw(U*60.));r=.34;}
 vec3 dp=dFdx(P),dq=dFdy(P);vec2 du=dFdx(U),dv=dFdy(U);vec3 t=normalize(dp*dv.y-dq*du.y+1e-9),bt=cross(n,t)*sign(du.x*dv.y-du.y*dv.x+1e-12);
 vec2 m=(b.xy-.5)*4.;n=normalize(n+t*m.x*.55+bt*m.y*.55);
 vec3 v=normalize(uEye-P);float s=sunVis(P,normalize(N));
 /* oda köşelerinde kapanma */
 float ao=min(T.a,1.)*mix(.45,1.,smoothstep(0.,.55,P.y))*(uNight>.5?1.:mix(.5,1.,smoothstep(0.,.8,3.5-abs(P.x)))*mix(.55,1.,smoothstep(0.,.9,P.z+12.)))*(.7+.5*b.z);
 float side=.5+.5*dot(n,normalize(vec3(-1.,.25,-.15)));
 vec3 amb=mix(vec3(.15,.115,.08),vec3(.30,.29,.28),n.y*.5+.5)+vec3(.62,.55,.45)*side*side*.62;amb*=uAW;
 vec3 c=alb*(amb*ao*1.25+uSC*s*max(dot(n,uSun),0.)*.55);c+=alb*pts(P,n,.15)*mix(.6,1.,ao);vec3 ll;float li=lampAt(P,ll);c+=alb*LAMPC*li*max(dot(n,ll),0.)*mix(.6,1.,ao)+spec(n,v,ll,max(r,.35),vec3(.04))*LAMPC*li*.8;
 c+=spec(n,v,uSun,max(r,.3),vec3(.04))*uSC*s;vec3 R=reflect(-v,n);float f=.04+.5*pow(1.-max(dot(n,v),0.),5.)*(1.-r);c+=env(R,r)*(cl?alb*1.5+f*.5:vec3(f))*ao*(1.-r*.6);
 c+=uFx.rgb*(uFx.a>0.?0.:1.)*(.25+pow(1.-max(dot(n,v),0.),2.));o=vec4(haze(c,P),1.);}`,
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
 float d=dot(n,l);vec3 c=a*(uAmbT*vec3(.34,.31,.28)+vec3(.45,.4,.33)*pow(.5+.5*dot(n,normalize(vec3(-1.,.3,-.1))),2.)+lc*s*(max(d,0.)*.34+max(-d,0.)*.05));
 c+=a*pts(P,n,.6)*.7;vec3 ll;float li=lampAt(P,ll);c+=a*LAMPC*li*abs(dot(n,ll))*.8+spec(n,v,ll,.3,vec3(.05))*LAMPC*li;float f=.045+.95*pow(1.-max(dot(n,v),0.),5.);c+=env(reflect(-v,n),.16)*f*1.1+spec(n,v,l,.26,vec3(.05))*lc*s;float lu=dot(a,vec3(.3,.6,.1));c+=uFoil*(env(reflect(-v,n),.22)*a*1.3+a*lu*.9);vec2 ed=min(U.xy,1.-U.xy)*vec2(63.,88.);c+=uGlow*(U.z>1.5?1.:exp(-min(ed.x,ed.y)*.55));o=vec4(c,uAlpha);}`,
/* el ve kol */
handV:`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aW;layout(location=3)in vec4 aB;layout(location=4)in float aO;uniform mat4 uVP,uM,uBone[17];uniform float uCloth;out vec3 P,N,Q,R;out float O;
`+GLOVE+`void main(){vec3 aQ=aP;if(uCloth<.5&&uSuit>.5){float e=gEdge(aP);aQ+=aN*(smoothstep(0.,.14,e)*.10+smoothstep(0.,.08,e)*smoothstep(.5,.4,e)*.035+gBand(aP.y)*.10);}
 mat4 b=uBone[int(aB.x)]*aW.x+uBone[int(aB.y)]*aW.y+uBone[int(aB.z)]*aW.z+uBone[int(aB.w)]*aW.w;P=(uM*b*vec4(aQ,1.)).xyz;N=mat3(uM)*mat3(b)*aN;Q=aP;R=aN;O=aO;gl_Position=uVP*vec4(P,1.);}`,
handF:COMMON+`in vec3 P,N,Q,R;in float O;uniform mat4 uNail[5];uniform vec2 uNS[5];uniform vec4 uVein[10];uniform vec4 uJ[14];uniform float uCloth,uPulse;uniform vec3 uKey,uKC,uAmbT,uRimC,uGC,uGA;uniform mat4 uHandM;uniform sampler2DShadow uHS;uniform sampler2D uDecal;out vec4 o;
`+GLOVE+`float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bump(vec3 p){
 if(uCloth>.5&&uSuit>.5){ /* sargılı kol ve kayışlar */
  float s=abs(p.y+6.6)<.62||abs(p.y+10.4)<.62?1.:0.,q=fract((p.y+atan(p.x,p.z)*.55)*.42);return mix(.10*smoothstep(0.,.12,q)*smoothstep(1.,.75,q)+.02*vn(p*9.),.14+.01*vn(p*14.),s);}
 if(uCloth>.5){return .02*(sin(p.y*46.)*sin(atan(p.x,p.z)*110.))+.05*vn(p*3.);}
 float w=vn(p*vec3(3.,5.,3.))*.014+vn(p*vec3(5.,20.,5.))*.004;
 /* deri çizgileri: birbirini kesen ince oluklar, uzakta söner */
 vec3 q=p+.10*vec3(vn(p*5.),vn(p*5.+9.),vn(p*5.+17.));float fd=1.-smoothstep(.03,.10,length(fwidth(p)));
 float a=abs(sin(q.x*17.+q.y*11.+q.z*7.)),b=abs(sin(q.x*-15.+q.y*13.+q.z*6.)),c=abs(sin(q.y*21.+q.x*3.));
 w+=fd*.0042*(min(min(smoothstep(0.,.35,a),smoothstep(0.,.35,b)),smoothstep(0.,.3,c)));w-=fd*.0035*smoothstep(.80,.95,vn(p*13.));
 for(int i=0;i<14;i++){vec3 d=p-uJ[i].xyz;float r=uJ[i].w;if(dot(d,d)<r*r*5.){float k=smoothstep(0.,.5,R.z)*exp(-dot(d.xz,d.xz)/(r*r*1.6));float y=d.y+.10*sin(d.x*4.+float(i));w-=k*.055*(exp(-pow(y/.045,2.))+.7*exp(-pow((y-.21)/.04,2.))+.7*exp(-pow((y+.22)/.04,2.))+.4*exp(-pow((y-.38)/.035,2.)));}}
 if(uSuit>.5){float e=gEdge(p);if(e>0.){ /* deri: ince gözenek, dikiş ve panel çizgileri */
  float l=.010*vn(p*11.)+.006*vn(p*23.)-.035*exp(-pow((e-.46)/.05,2.));float k=p.y-(8.7-.10*(p.x+.9)*(p.x+.9));if(R.z>.1)l+=.045*smoothstep(.10,-.10,k)*smoothstep(-1.5,-1.2,k)-.03*exp(-pow((k+1.45)/.06,2.));
  l+=.05*gBand(p.y);return l;}}
 return w;}
void main(){vec3 n=normalize(N),v=normalize(uEye-P);float nail=0.,rim=0.,tip=0.,lun=0.,ridge=0.;
 if(uCloth<.5)for(int i=0;i<5;i++){vec3 q=(uNail[i]*vec4(Q,1.)).xyz;if(q.z<-.42)continue;vec2 s=uNS[i],e=abs(q.xy)-s+.26;float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.26;nail=max(nail,smoothstep(.02,-.02,d));rim=max(rim,smoothstep(.09,.0,abs(d+.0))*step(q.y,s.y*.8));tip=max(tip,smoothstep(.02,-.02,d)*smoothstep(s.y*.72,s.y*.80,q.y+q.x*q.x*.35));
  float in1=smoothstep(.02,-.02,d);lun=max(lun,in1*smoothstep(.06,-.06,length(vec2(q.x*.8,q.y+s.y*1.02))-s.y*.42));ridge+=in1*sin(q.x*60.+sin(q.y*3.))*.0012;}
 /* kabartmayı ekran türevlerinden normale çevir */
 float h=bump(Q)*(1.-nail)-rim*.034+ridge;vec3 dx=dFdx(P),dy=dFdy(P);vec3 r1=cross(dy,n),r2=cross(n,dx);float det=dot(dx,r1);vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*.01;n=normalize(abs(det)*n-g*(uCloth>.5?1.1:1.25));
 vec3 q=(uHandM*vec4(P+normalize(N)*.0012,1.)).xyz*.5+.5;float s=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)s+=texture(uHS,vec3(q.xy+vec2(i,j)*.0022,q.z-.004));s/=9.;
 vec3 lc=uKC;float nl=dot(n,uKey),side=.5+.5*dot(n,normalize(vec3(-1.,.3,-.1)));
 vec3 amb=mix(vec3(.15,.115,.085),vec3(.31,.30,.30),n.y*.5+.5)+vec3(.5,.44,.36)*side*side*.75;amb*=uAmbT;vec3 rmC=uRimC*(pow(1.-max(dot(n,v),0.),3.6)*1.5+.10*max(dot(n,normalize(vec3(.7,-.4,.1))),0.));vec3 c;float gE=uCloth<.5?gEdge(Q):1.,cov=uSuit*smoothstep(-.01,.03,gE);
 if(cov>.5){ /* kostüm: eldiven ve kol */
  vec3 a=uGC*(.75+.5*vn(Q*3.));float ro=.40+.18*vn(Q*5.),met=0.;vec3 em=vec3(0.);
  if(uCloth<.5){float k=Q.y-(8.7-.10*(Q.x+.9)*(Q.x+.9)),st=smoothstep(.035,.0,abs(gE-.30))*step(.45,fract((Q.x+Q.y*.6)*4.));a+=uGA*.10*st;
   em+=uGA*.35*exp(-pow((gE-.46)/.035,2.));
   float d=0.;if(R.z>.05){vec2 q=vec2((Q.x+3.3)/6.0,(Q.y-3.1)/4.2);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)d=texture(uDecal,q).r*smoothstep(.05,.35,R.z);}a=mix(a,uGA*.35,d);em+=uGA*vec3(1.,.55,.6)*d*(.20+.16*uPulse)*(.6+.8*vn(Q*2.2));
   float b=gBand(Q.y);a=mix(a,uGC*.5,b);vec2 z=abs(vec2(Q.x+.1,Q.y-.35));if(R.z>.2&&max(z.x-.75,z.y-.56)<0.&&max(z.x-.45,z.y-.28)>0.){met=1.;}}
  else{float y1=abs(Q.y+6.6),y2=abs(Q.y+10.4),y=min(y1,y2);if(y<.62){a=uGC*.55;float t=atan(Q.x,Q.z);if(y<.60&&abs(t)<.36&&(y>.34||abs(t)>.20))met=1.;if(abs(fract(t*2.2)-.5)<.07&&y<.12)met=1.;}else em+=uGA*.30*exp(-pow((y-.74)/.04,2.));
   float q=fract((Q.y+atan(Q.x,Q.z)*.55)*.42);a*=.7+.5*smoothstep(0.,.3,q);if(y>.62)a=mix(a,uGA*.10,smoothstep(.55,.75,vn(vec3(Q.y*.35,atan(Q.x,Q.z)*1.4,2.)))*.8);}
  if(met>.5){a=vec3(.30,.29,.31);ro=.24;}
  c=a*(amb*O*1.1+lc*s*max(nl,0.)*.42);c+=spec(n,v,uKey,ro,mix(vec3(.035),vec3(.55),met))*lc*s*.8+env(reflect(-v,n),ro)*uAmbT*mix(.022+.12*pow(1.-max(dot(n,v),0.),5.),.7,met)*O+em+rmC*.55;}
 else if(uCloth>.5){vec3 a=vec3(.035,.034,.036)*(.7+.6*vn(Q*2.));c=a*(amb*1.4*O+lc*s*max(nl,0.)*.6)+pow(1.-max(dot(n,v),0.),3.)*vec3(.035)*O;}
 else{
  float m=vn(Q*1.3)*.6+vn(Q*4.)*.4,red=0.;for(int i=0;i<14;i++){vec3 d=Q-uJ[i].xyz;red+=exp(-dot(d,d)/(uJ[i].w*uJ[i].w*1.3));}
  vec3 a=mix(vec3(.43,.262,.185),vec3(.53,.345,.255),m);a=mix(a,vec3(.50,.215,.16),clamp(red*.42,0.,.5));a=mix(a,vec3(.60,.33,.25),smoothstep(.2,-.6,R.z)*.6);
  /* damar, çil, avuç ve kenar kızarıklığı */
  float ve=0.;if(R.z>0.)for(int i=0;i<10;i++){vec2 g=uVein[i].zw-uVein[i].xy,e=Q.xy-uVein[i].xy;float t=clamp(dot(e,g)/dot(g,g),0.,1.);e-=g*t;e.x+=.09*sin(Q.y*3.1);ve=max(ve,exp(-dot(e,e)/.045));}
  a=mix(a,a*vec3(.80,.93,1.02),ve*.55*smoothstep(.1,.6,R.z));a=mix(a,vec3(.50,.24,.19),smoothstep(.52,.75,vn(Q*.9+4.))*.28);
  a*=1.-.12*smoothstep(.80,.90,vn(Q*4.7+31.))*smoothstep(0.,.5,R.z);a*=.94+.12*vn(Q*19.);
  a=mix(a,mix(vec3(.60,.335,.27),vec3(.66,.43,.36),m),nail);a=mix(a,vec3(.72,.56,.49),lun*.6);a=mix(a,vec3(.76,.69,.59),tip*.8);a*=1.-rim*vec3(.20,.30,.32);
  vec3 wrap=clamp((vec3(nl)+vec3(.38,.16,.08))/(1.+vec3(.38,.16,.08)),0.,1.);vec3 sh=pow(vec3(s),vec3(.55,.9,1.1));
  vec3 ao=pow(vec3(O),vec3(.7,1.,1.15));
  c=a*(amb*ao*1.15+lc*wrap*sh*.40);/* ışık parmak kenarından deriye sızar */
  float th=pow(clamp(dot(v,-uKey)*.5+.5,0.,1.),2.)*pow(1.-max(dot(n,v),0.),2.5);c+=vec3(.42,.10,.05)*lc*th*.22*O;c+=a*vec3(.16,.11,.07)*max(-n.y,0.)*O;
  float ro=mix(.40+.16*m,.17,nail);c+=(spec(n,v,uKey,ro,vec3(.030))*.75+spec(n,v,uKey,ro*.55,vec3(.030))*.22*(1.-nail))*lc*s+env(reflect(-v,n),ro)*uAmbT*(.028+.35*pow(1.-max(dot(n,v),0.),5.))*O*.9+a*rmC*1.6;if(uSuit>.5&&uCloth<.5)c*=mix(1.,.45,smoothstep(-.35,.0,gE));}
 o=vec4(c,1.);}`,
handShadV:`layout(location=0)in vec3 aP;layout(location=2)in vec4 aW;layout(location=3)in vec4 aB;uniform mat4 uVP,uM,uBone[17];void main(){mat4 b=uBone[int(aB.x)]*aW.x+uBone[int(aB.y)]*aW.y+uBone[int(aB.z)]*aW.z+uBone[int(aB.w)]*aW.w;gl_Position=uVP*uM*b*vec4(aP,1.);}`,
/* cam: sahneyi kırarak gösterir */
glassV:`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;uniform mat4 uVP,uM;out vec3 P,N;void main(){P=(uM*vec4(aP,1.)).xyz;N=mat3(uM)*aN;gl_Position=uVP*vec4(P,1.);}`,
glassF:COMMON+`in vec3 P,N;uniform sampler2D uScene;uniform vec2 uRes;uniform vec3 uTint;uniform float uThick,uBack;uniform mat4 uV;out vec4 o;
void main(){vec3 n=normalize(N),v=normalize(uEye-P);float e=dot(n,v);if(e<0.){n=-n;e=-e;}
 vec3 vn=mat3(uV)*n;float edge=pow(1.-e,2.2);vec2 uv=gl_FragCoord.xy/uRes-vn.xy*(.012+.05*edge)*uThick;vec3 bg=texture(uScene,clamp(uv,.002,.998)).rgb;
 vec3 ab=pow(uTint,vec3(uThick*(.35+2.6*edge)));float s=sunVis(P,vec3(0.));
 float f=.04+.96*pow(1.-e,5.);vec3 R=reflect(-v,n);vec3 c=bg*ab*(1.-f*.7);
 c+=uTint*uTint*(vec3(.05)+uSC*s*.05*pow(max(dot(-v,uSun),0.),2.))*edge*uThick*1.6; /* içten ışıma */
 c+=env(R,.03)*(f+.03)*(uBack>.5?.35:.95)+spec(n,v,uSun,.13,vec3(.05))*uSC*max(s,.12)*.8;vec3 ll;float li=lampAt(P,ll);c+=spec(n,v,ll,.16,vec3(.05))*LAMPC*li*3.+uTint*LAMPC*li*edge*.10*uThick;
 vec3 pp=pts(P,n,.4);c+=uTint*pp*edge*.35*uThick;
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
moteV:COMMON+`uniform mat4 uVP;uniform float uTime,uPx;out float A;float h(float n){return fract(sin(n*91.345)*47453.5);}
void main(){float i=float(gl_VertexID);vec3 b=vec3(h(i),h(i+.3),h(i+.7)),p=vec3(b.x*5.6-3.2,b.y*2.9+.15,-b.z*8.5-.7);if(uNight>.5||uHz.a>.0221)p=uEye+(fract(b-uEye/vec3(9.,5.,9.))-.5)*vec3(9.,5.,9.);p+=.22*vec3(sin(uTime*.23+i),sin(uTime*.17+i*1.7)*.8,cos(uTime*.19+i*2.3));
 vec3 s=(uSunM*vec4(p,1.)).xyz*.5+.5,l;float v=texture(uShadow,vec3(s.xy,s.z-.001));float k=v*1.1+min(lampAt(p,l),1.5)*.25;gl_Position=uVP*vec4(p,1.);gl_PointSize=clamp((.0035+.005*h(i+.9))*uPx/gl_Position.w,1.,14.);A=k*smoothstep(.5,1.4,gl_Position.w)*(.5+.5*sin(uTime*1.3+i*4.));}`,
moteF:`in float A;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=max(0.,1.-dot(p,p));o=vec4(vec3(1.7,1.35,.9),A*d*.55);}`,
/* parlama + ışık huzmesi (çeyrek çözünürlük) */
fxF:COMMON+`in vec2 uv;uniform sampler2D uScene,uDepth;uniform float uShaft;uniform mat4 uInv;out vec4 o;
void main(){vec3 c=texture(uScene,uv).rgb;float l=max(c.r,max(c.g,c.b));c*=smoothstep(1.,2.6,l);c=min(c,vec3(6.));
 vec4 q=uInv*vec4(uv*2.-1.,texture(uDepth,uv).r*2.-1.,1.);vec3 p=q.xyz/q.w,d=p-uEye;float L=min(length(d),13.);d=normalize(d);
 float lm=0.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.;for(int i=0;i<16;i++){vec3 w=uEye+d*L*(float(i)+j)/16.;vec4 s=uSunM*vec4(w,1.);vec3 t=s.xyz*.5+.5;a+=texture(uShadow,vec3(t.xy,t.z-.001))*step(w.y,4.2)*step(-3.5-uNight*3.,w.x);vec3 ll;lm+=min(lampAt(w,ll),6.);}
 float g=max(dot(d,uSun),0.);o=vec4(c,a/16.*L*(.012+.045*g*g)+lm/16.*L*.0045);o.a*=uShaft;}`,
blurF:`in vec2 uv;uniform sampler2D uT;uniform vec2 uD;out vec4 o;void main(){vec4 s=texture(uT,uv)*.2;s+=(texture(uT,uv+uD*1.4)+texture(uT,uv-uD*1.4))*.2;s+=(texture(uT,uv+uD*3.4)+texture(uT,uv-uD*3.4))*.13;s+=(texture(uT,uv+uD*5.6)+texture(uT,uv-uD*5.6))*.07;o=s;}`,
postF:`in vec2 uv;uniform sampler2D uScene,uFx;uniform vec2 uRes;uniform float uTime,uTone;uniform vec3 uGrade;out vec4 o;
vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture(uScene,uv).rgb;vec4 f=texture(uFx,uv);c+=f.rgb*.55+vec3(1.,.80,.55)*f.a;vec2 q=uv-.5;c*=1.-dot(q,q)*.75;
 if(uTone>.5)c=c*1.12/(1.+.18*c);else{float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l),.22*step(uGrade.r,.98))*uGrade;c=aces(c*1.2-.006);}c=pow(c,vec3(1./2.2));c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06);
 c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.022;o=vec4(c,1.);}`
};
