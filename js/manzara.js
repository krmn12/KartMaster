/* ---------- UZAK MANZARA ----------
   Bölümün arkasındaki vadi, mağara, ulu ağaç, göl kıyısı ve bahçe hazır çizilmiş resimlerdir (tools/manzara ile üretilir).
   Resimde ışık yoktur: renk, yüzey yönü, örtülme, gölge ve uzaklık ayrı saklanır; o bölümün güneşi, gecesi, sisi ve dünyanın renkleri oyunda uygulanır.
   Kavisli bir duvara giydirilir; önündeki düzenek, engeller ve yakın zemin 3B kalır. Bellekte yalnız bir manzara durur. */
SH.uzakV=`layout(location=0)in vec3 aP;layout(location=1)in vec2 aU;uniform mat4 uVP;out vec3 P;out vec2 U;void main(){P=aP;U=aU;gl_Position=uVP*vec4(aP,1.);gl_Position.z=min(gl_Position.z,gl_Position.w*.9998);}`;
SH.uzakF=`in vec3 P;in vec2 U;uniform sampler2D uMa,uMb,uMc;uniform vec3 uEye,uSun,uSC,uAW,uYap,uKay,uGen,uIsi,uKarR,uYan;uniform vec4 uHz;uniform vec4 uYn;uniform float uSisK,uNight,uAl,uKar,uTime,uSim,uMag;out vec4 o;
float nw(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(12.99,78.23)),dot(i+vec2(1,0),vec2(12.99,78.23)),dot(i+vec2(0,1),vec2(12.99,78.23)),dot(i+vec2(1,1),vec2(12.99,78.23))))*4375.85);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
void main(){vec2 T=U;vec4 a,b,c;float ys=1.;
 if(uYn.x>0.){/* karşı kıyının sudaki yansıması: dalgalı su yüzünden seken bakış, manzara duvarını keser */vec3 v=normalize(P-uEye);float ds=length(P-uEye),dl=(nw(P.xz*vec2(.7,2.2)+uTime*vec2(.2,.5))-.5)*.10+(nw(P.xz*vec2(2.,6.)-uTime*vec2(.3,.4))-.5)*.05;vec3 r=normalize(vec3(v.x+dl*.35,-v.y+abs(dl)*.5+dl*.5,v.z));vec2 q=vec2(P.x,P.z-3.5);float B=dot(q,r.xz),A=dot(r.xz,r.xz),C=dot(q,q)-uYn.y*uYn.y,D=B*B-A*C;if(D<0.)discard;float t=(-B+sqrt(D))/A;vec3 h=P+r*t;float az=atan(h.x,3.5-h.z),u=az;for(int i=0;i<4;i++)u-=(u*(.5+.6*u*u)-az)/(.5+1.8*u*u);float g=(h.y+.6)/uYn.z;if(g<0.||g>1.||abs(u)>1.)discard;T=vec2(u*.5+.5,(-.45+sqrt(.2025+2.2*g))/1.1);a=textureLod(uMa,T,2.);b=textureLod(uMb,T,1.);c=textureLod(uMc,T,1.);ys=(.16+.60*pow(1.-clamp(-v.y,0.,1.),4.))*smoothstep(uYn.y+1.,uYn.y-3.,length(q));}
 else{a=texture(uMa,T);b=texture(uMb,T);c=texture(uMc,T);}
 float k=clamp((a.a-.07)/.90,0.,1.)*uAl*ys*smoothstep(0.,uYn.x>0.?.01:.035,T.y)*smoothstep(0.,.02,min(T.x,1.-T.x));if(k<.01)discard;
 float bo=b.a*2.-1.,d=max((c.a*2.-1.)*160.,8.),em=smoothstep(.76,1.,b.g),ao=min(b.g/.70,1.);vec3 al=a.rgb*a.rgb,h=al;al*=mix(mix(uGen,uKay,smoothstep(.12,.38,bo)),uYap,smoothstep(.62,.88,bo));
 vec2 q=b.rb*2.-1.;float az=atan(P.x,3.5-P.z);vec3 n=vec3(q.x,q.y,sqrt(max(0.,1.-dot(q,q))));n=vec3(n.x*cos(az)-n.z*sin(az),n.y,n.x*sin(az)+n.z*cos(az));
 float kr=uKar*smoothstep(.12,.55,n.y+(al.g-.1)*.5)*(1.-em);al=mix(al,uKarR,kr*.9);
 float side=.5+.5*dot(n,normalize(vec3(-1.,.25,-.15)));vec3 am=(mix(vec3(.15,.115,.08),vec3(.30,.29,.28),n.y*.5+.5)+vec3(.62,.55,.45)*side*side*.62)*uAW*uMag;
 float s=mix(c.r,c.b,smoothstep(-.25,.25,uSun.x)),nl=max(dot(n,uSun),0.);float yp=smoothstep(.62,.88,bo);vec3 r=al*(am*ao*(uNight>.5?1.15:1.02)+uSC*s*(nl*.70+yp*.10));
 r+=h*(h*.5+.35)*em*uIsi*(uNight>.5?1.25:.70);r+=uSim*al*.5+al*uYan*c.g*c.g*2.*ao;if(uYn.w>0.&&c.g>.35){/* akan su */float su=smoothstep(.75,.95,c.g),w=nw(vec2(T.x*520.,T.y*34.+uTime*3.2))*.6+nw(vec2(T.x*1100.,T.y*70.+uTime*5.))*.4;r*=mix(.9+.35*nw(vec2(T.x*160.,T.y*420.)+uTime*.8),.45+1.15*w,su);}
 float f=min(1.-exp(-d*uHz.a*.62*uSisK),.80),m=max(dot(normalize(P-uEye),uSun),0.);r=mix(r,uHz.rgb*1.12+uSC*.030*pow(m,6.),f);o=vec4(r,k);}`;
const MANZARA=(()=>{
 const RD=[36,15,16,44,23,17],YH=[26,19,21,30,24,21],hz={};let son=-1,istek=-1;
 /* duvar: tools/manzara/manzara.py ile aynı açılım */
 const duvar=i=>{const nx=56,ny=20,D=[],p=(a,b)=>{const u=a/nx*2-1,v=b/ny,az=u*(.5+.6*u*u);return[Math.sin(az)*RD[i],-.6+YH[i]*(.45*v+.55*v*v),3.5-Math.cos(az)*RD[i],a/nx,v]};for(let a=0;a<nx;a++)for(let b=0;b<ny;b++)for(const q of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])D.push(...p(a+q[0],b+q[1]));return R3D.mesh(new Float32Array(D),[3,2])};
 /* yansımanın düştüğü su yüzü */const suYuzu=(i,y)=>{const D=[],R=RD[i],n=40;for(let a=0;a<n;a++){const f=k=>{const t=(k/n-.5)*2.2;return[Math.sin(t)*R,y,3.5-Math.cos(t)*R,0,0]},g=k=>{const q=f(k);return[q[0]*.05,y,1+(q[2]-1)*.05,0,0]};D.push(...f(a),...f(a+1),...g(a),...g(a),...f(a+1),...g(a+1))}return R3D.mesh(new Float32Array(D),[3,2])};
 const resim=u=>new Promise((ok,ol)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ol;i.src=u});
 function iste(i){if(i==null||i<0||istek==i)return;istek=i;Promise.all(['a','b','c'].map(k=>resim(`assets/m/${i}-${k}.webp`))).then(L=>{if(istek!=i)return;if(son>=0&&hz[son]){hz[son].t.forEach(R3D.freeTex);R3D.free(hz[son].m);if(hz[son].su)R3D.free(hz[son].su);delete hz[son]}hz[i]={m:duvar(i),t:L.map(x=>R3D.hamTex(x)),t0:performance.now()};son=i}).catch(()=>{istek=-1/* resim gelmezse bölüm gök ve yakın sahneyle oynanır */})}
 return{iste,RD,YH,suYuzu,al(i){const h=hz[i];if(!h){iste(i);return null}h.al=Math.min(1,(performance.now()-h.t0)/350);return h},get son(){return son}}})();
