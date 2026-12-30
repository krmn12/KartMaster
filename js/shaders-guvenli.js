/* ---------- GÜVENLİ SAHNE PROGRAMI ----------
   4. aşamadan önceki, iPhone ekran kartında sorunsuz çalışan sahne gölgelendiricisi. render.js `guvenli` açıkken bunu kullanır. */
SH.worldF0=`
uniform vec3 uEye,uSun;uniform mat4 uSunM;uniform sampler2DShadow uShadow;
uniform vec3 uSC,uPC[4];uniform vec4 uPL[4],uHz,uSis;uniform float uNight,uDis;
float sh(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}float sn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh(i),sh(i+vec2(1,0)),f.x),mix(sh(i+vec2(0,1)),sh(i+vec2(1,1)),f.x),f.y);}
float sunVis(vec3 p,vec3 n){vec4 q=uSunM*vec4(p+n*.012,1.);vec3 s=q.xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return uDis;float kn=uDis*smoothstep(.90,1.,max(abs(s.x*2.-1.),abs(s.y*2.-1.)));
 float r=0.,a0=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=0;i<10;i++){/* hikâyede ilk dört örnek aynıysa piksel gölge kenarında değildir */if(i==4&&uSis.w>0.&&(r<.01||r>3.99))return mix(r*.25,1.,kn);float j=uSis.w>0.?mod(float(i)*3.,10.):float(i),k=(j+.5)/10.,a=j*2.39996+a0;r+=texture(uShadow,vec3(s.xy+vec2(cos(a),sin(a))*sqrt(k)*(1.9/2048.),s.z-.0012));}return mix(r/10.,1.,kn);}
/* ortam yansıması: loş salon, solda parlak pencereler */
vec3 env(vec3 d,float r){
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
vec3 haze(vec3 c,vec3 p){vec3 q=p-uEye;float d=length(q),m=max(dot(q/max(d,1e-4),uSun),0.),y=exp(-max(p.y,0.)*.55);float f=1.-exp(-d*uHz.a*(.50+.42*y));
 if(uSis.x>0.){/* hikâye: yere yakın, yavaş akan sis kümeleri */float k=exp(-max(p.y,0.)*uSis.y),z=sn(p.xz*.23+vec2(uSis.w,uSis.w*.6))*.65+sn(p.xz*.71-vec2(uSis.w*1.3,0.))*.35;f=1.-(1.-f)*exp(-min(d,16.)*uSis.x*k*smoothstep(.22,.80,z));}
 return mix(c,uHz.rgb*(1.+.25*y)+uSC*(.030*pow(m,6.)+.012*pow(m,2.)),f);}
/* sabit fener ışıkları */
vec3 pts(vec3 p,vec3 n,float w){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 d=uPL[i].xyz-p;float q=dot(d,d);c+=uPC[i]*uPL[i].w*max((dot(n,d)*inversesqrt(q)+w)/(1.+w),0.)/(q+.55);}return c;}
uniform vec4 uYuz,uDag;uniform float uYuzA;in vec3 P,N,Q;in vec2 U;in vec4 T;flat in float L;uniform sampler2DArray uA,uB,uA2,uB2;uniform vec4 uAy,uKen;uniform sampler2D uBd;uniform float uGlow,uTime;uniform vec3 uAW,uSkA,uSkB;uniform vec4 uFx;uniform float uWet,uQ,uSim,uGok,uYag;out vec4 o;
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
  c+=b*(b*.6+.12)*T.a*uGlow*(.30+1.25*f+.5*w*(1.-e))+(b+.25)*cr*(.10+.22*T.a);c+=uFx.rgb*(uFx.a>0.?0.:1.)*(.25+f);o=vec4(haze(c,P),1.);return;}
 if(L>13.5&&!sg&&uAy.x>0.){ /* hikâye göğü: kraterli büyük ay ya da güneş, katmanlı bulut, dört sıra sisli dağ. uAy: yarıçap, bulut, dağ boyu, tür (0 ay, 1 güneş) */
  vec3 d=normalize(P-uEye);float y=max(d.y,0.),az=atan(d.x,-d.z),m=dot(d,uSun),gn=uAy.w;vec3 c=mix(uSkB,uSkA,pow(smoothstep(-.04,.62,d.y),.62));
  vec3 tx=normalize(cross(vec3(0,1,0),uSun)),ty=cross(uSun,tx);vec2 e=vec2(dot(d,tx),dot(d,ty))/uAy.x;float r=length(e);c+=uSC*((gn>.5?.085:.050)*exp(-max(r-1.,0.)*mix(1.1,.45,step(uAy.x,.1)))+(gn>.5?.055:.020)*exp((m-1.)*9.));
  vec2 s=floor(d.xy*150.+d.z*61.);c+=vec3(.75,.82,1.)*step(.9972,hw(s))*smoothstep(.10,.5,d.y)*uNight*(.45+.55*sin(uTime*2.+s.x))*smoothstep(1.6,3.,r);
  if(m>0.&&r<1.04){float z=sqrt(max(0.,1.-r*r)),kr=nw(e*2.1+4.)*.55+nw(e*4.7+1.)*.30+nw(e*11.)*.15;vec3 ay=uSC*(gn>.5?1.1:.62)*mix(1.,mix(.50,1.12,smoothstep(.34,.62,kr)),gn>.5?.12:1.)*(.72+.28*z);c=mix(c,ay,smoothstep(1.03,.985,r));}
  vec2 q=d.xz/(y+.16);float cl=0.,ag=.5;vec2 qq=q*vec2(.9,1.5)+vec2(uTime*.008,3.1);for(int i=0;i<5;i++){cl+=ag*nw(qq);qq=mat2(.78,.62,-.62,.78)*qq*2.07+vec2(1.7,-uTime*.006);ag*=.52;}
  float yg=smoothstep(.62-.30*uAy.y,.92-.22*uAy.y,cl),kn=smoothstep(.0,.35,yg)*(1.-smoothstep(.35,1.,yg));vec3 bc=mix(uSkB*1.10,uSkA*.55+uSkB*.22,yg)+uSC*(.014+.30*pow(max(m,0.),14.))*(.25+kn);c=mix(c,bc,yg*.88*smoothstep(.015,.22,d.y));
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
  vec3 gk=mix(uSkB,uSkA,pow(smoothstep(0.,.75,R.y),.7)),dp=mix(T.rgb,T.rgb*vec3(.35,.55,.7),smoothstep(.9,1.5,hh));vec3 c=mix(dp*(.35+uAW*.5+uSC*.05),gk+env(R,.12)*(uNight>.5?.8:.15),f)+pts(P,n,.2)*vec3(.05,.07,.10);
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
 float is=0.;if(uWet>0.&&ng.y>.75){float su=nw(P.xz*.55+3.)*.65+nw(P.xz*1.9)*.35;is=uWet*smoothstep(.62-.30*uWet,.72-.18*uWet,su+.10*(1.-b.z));if(P.y>.12)is*=.45;r=mix(r,.10,is);alb*=1.-.55*is;m*=1.-.92*is;}
 if(uYag>.5&&ng.y>.7){vec2 g0=P.xz*4.2;for(int i=0;i<2;i++){vec2 gi=floor(g0),gf=fract(g0)-.5;float z=hw(gi+float(i)*17.),ph=fract(uTime*(.9+z*.6)+z*7.),l=length(gf-(vec2(z,hw(gi+3.))-.5)*.5),w=smoothstep(.05,.0,abs(l-ph*.42))*(1.-ph);m+=normalize(gf+1e-4)*w*3.4;is=max(is,w*.5);g0=g0*1.7+3.1;}alb*=.80;r=mix(r,r*.62,.8);}
 n=normalize(n+t*m.x*.55+bt*m.y*.55);
 vec3 v=normalize(uEye-P);float s=sunVis(P,normalize(N));
 /* oda köşelerinde kapanma */
 float ao=min(T.a,1.)*mix(.45,1.,smoothstep(0.,.55,P.y))*(uNight>.5?1.:mix(.5,1.,smoothstep(0.,.8,3.5-abs(P.x)))*mix(.55,1.,smoothstep(0.,.9,P.z+12.)))*(.7+.5*b.z);
 float side=.5+.5*dot(n,normalize(vec3(-1.,.25,-.15)));
 vec3 amb=mix(vec3(.15,.115,.08),vec3(.30,.29,.28),n.y*.5+.5)+vec3(.62,.55,.45)*side*side*.62;amb*=uAW;
 vec3 c=alb*(amb*ao*(uNight>.5?1.25:1.02)+uSC*s*max(dot(n,uSun),0.)*.70);c+=alb*pts(P,n,.15)*mix(.6,1.,ao);if(uAy.x<=0.){vec3 ll;float li=lampAt(P,ll);c+=alb*LAMPC*li*max(dot(n,ll),0.)*mix(.6,1.,ao)+spec(n,v,ll,max(r,.35),vec3(.04))*LAMPC*li*.8;}
 c+=spec(n,v,uSun,max(r,.3),vec3(.04))*uSC*s;vec3 R=reflect(-v,n);float f=.04+(.5+.5*is)*pow(1.-clamp(dot(n,v),0.,1.),5.)*(1.-r);if(is>.01)c+=(mix(uSkB,uSkA,clamp(R.y*1.4,0.,1.))*.8)*f*is*ao;c+=env(R,r)*(cl?alb*1.5+f*.5:vec3(f))*ao*(1.-r*.6);if(sg&&L2>1.5&&L2<2.5)c+=env(R,.22)*(.05+.35*pow(1.-clamp(dot(n,v),0.,1.),4.))*(1.-b.a)*ao;
 if(uKen.a>0.&&uYuzA>.5){/* arkadan gelen kenar ışığı: karakteri fondan ayırır */float kk=pow(1.-clamp(dot(n,v),0.,1.),3.);c+=uKen.rgb*uKen.a*kk*smoothstep(-.55,.5,dot(n,uSun)+n.y*.3)*(.25+.75*s);}
 if(L>4.5&&L<5.5||L>22.5&&L<23.5)c+=alb*(uAW*.55+uSC*s*.05)*pow(1.-clamp(dot(n,v),0.,1.),2.5)*.9;/* kumaş tüyü */
 c+=uFx.rgb*(uFx.a>0.?0.:1.)*(.25+kare(1.-clamp(dot(n,v),0.,1.)));o=vec4(haze(c,P),1.);}`;
