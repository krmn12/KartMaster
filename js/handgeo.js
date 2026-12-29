/* ---------- EL: işaretli uzaklık alanından üretilen, 17 kemikli deri ağı (cm) ---------- */
const HAND=(()=>{
 /* sağ el: parmaklar +Y, el sırtı +Z, başparmak -X */
 const F=[ /* eklemler, yarıçaplar, sırt yönü */
  {j:[[-2.0,2.0,-.7],[-4.35,4.9,-1.1],[-5.88,7.45,-1.25],[-6.92,9.40,-1.3]],r:[1.35,1.10,1.0,.84],up:[-.62,-.25,.74]},
  {j:[[-3.05,9.2,0.05],[-3.682,13.17,0.05],[-3.997,15.508,0.005],[-4.219,17.192,-0.066]],r:[1.04,0.9,0.81,0.68],up:[0,0,1]},
  {j:[[-0.95,9.7,0.2],[-1.085,14.198,0.2],[-1.157,16.916,0.128],[-1.192,18.714,0.04]],r:[1.06,0.92,0.83,0.7],up:[0,0,1]},
  {j:[[1.1,9.25,0.1],[1.505,13.35,0.1],[1.731,15.879,0.028],[1.862,17.632,-0.06]],r:[1.0,0.87,0.78,0.66],up:[0,0,1]},
  {j:[[2.95,8.3,-0.15],[3.84,11.415,-0.15],[4.333,13.208,-0.195],[4.722,14.676,-0.264]],r:[0.9,0.76,0.68,0.57],up:[0,0,1]}];
 for(const f of F){f.d=[0,1,2].map(i=>V.norm(V.sub(f.j[i+1],f.j[i])));f.ax=f.d.map(d=>V.norm(V.cross(d,f.up)));f.n=f.d.map((d,i)=>V.cross(f.ax[i],d))}
 const cone=(p,a,b,r1,r2)=>{const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=p[0]-a[0],v=p[1]-a[1],w=p[2]-a[2],t=clamp((u*x+v*y+w*z)/(x*x+y*y+z*z),0,1);return Math.hypot(u-x*t,v-y*t,w-z*t)-(r1+(r2-r1)*t)};
 /* ortası ince parmak kemiği kesiti */
 const bone=(p,a,b,r1,r2,wst)=>{const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=p[0]-a[0],v=p[1]-a[1],w=p[2]-a[2],t=clamp((u*x+v*y+w*z)/(x*x+y*y+z*z),0,1);return Math.hypot(u-x*t,v-y*t,w-z*t)-(r1+(r2-r1)*t)*(1-wst*4*t*(1-t))};
 /* el sırtı damarları: [a,b,yarıçap] */
 const VEIN=[[[1.9,1.0],[1.55,3.2]],[[1.55,3.2],[2.05,5.6]],[[2.05,5.6],[1.95,7.6]],[[1.55,3.2],[.25,4.9]],[[.25,4.9],[.15,7.3]],[[.25,4.9],[-1.0,5.7]],[[-1.0,5.7],[-1.95,7.7]],[[-2.0,1.6],[-1.75,3.7]],[[-1.75,3.7],[-1.0,5.7]],[[1.9,1.0],[1.3,-2.6]]];
 const ell=(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=Math.hypot(x,y,z);return(k-1)*Math.min(r[0],r[1],r[2])};
 const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
 function palm(p){
  /* bilek ve ön kol: yassı kesit */
  const q=[p[0]*.70,p[1],p[2]];let d=cone(q,[0,-14,0],[0,.6,-.1],2.35,1.85);
  d=smin(d,cone(p,[-1.0,1.2,-.25],[-2.75,8.7,-.15],1.55,1.12),1.5);
  d=smin(d,cone(p,[-.4,1.2,-.1],[-.95,9.0,-.05],1.6,1.18),1.2);
  d=smin(d,cone(p,[.5,1.2,-.15],[1.05,8.6,-.12],1.6,1.12),1.2);
  d=smin(d,cone(p,[1.2,1.2,-.3],[2.75,7.6,-.3],1.55,1.02),1.2);
  d=smin(d,ell(p,[-2.4,4.0,-1.25],[1.7,2.7,1.25]),1.2);      /* başparmak yastığı */
  d=smin(d,ell(p,[2.3,3.6,-1.0],[1.35,2.9,1.15]),1.2);       /* serçe yastığı */
  for(let i=1;i<5;i++){const f=F[i],m=f.j[0];                 /* boğumlar ve kirişler */
   d=smin(d,Math.hypot(p[0]-m[0],p[1]-m[1]+.1,p[2]-m[2]-.42)-.80*f.r[0],.7);
   d=smin(d,cone(p,[m[0]*.28,2.2,1.02],[m[0],m[1]-.7,m[2]+.92],.12,.17),.62)}
  if(p[2]>.2&&p[1]>-4&&p[1]<9)for(const[a,b]of VEIN){ /* damar yüzeyi izler: kabartı derinlikten bağımsız */
   const x=b[0]-a[0],y=b[1]-a[1],t=clamp(((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y),0,1),e=Math.hypot(p[0]-a[0]-x*t+.09*Math.sin(p[1]*3.1),p[1]-a[1]-y*t);d-=.040*Math.exp(-e*e/.034)*sstep(.2,.8,p[2])}
  d=smin(d,Math.hypot(p[0]-2.0,p[1]+1.1,p[2]-1.0)-.46,1.6);
  /* başparmak ile işaret arasındaki perde ve başparmak kası */d=smin(d,cone(p,[-3.75,4.7,-.95],[-3.05,7.0,-.35],.46,.52),1.2);d=smin(d,cone(p,[-1.5,1.6,-1.2],[-3.5,4.4,-1.35],1.05,1.10),1.4);
  /* avuç ortası çukuru */{const e=Math.hypot((p[0]-.1)/1.9,(p[1]-5.2)/2.3,(p[2]+2.1)/1.0);if(e<1)d+=.22*(1-e)*(1-e)}  /* ulna çıkıntısı */
  return d;
 }
 const smax=(a,b,k)=>-smin(-a,-b,k);
 /* parmak: düz inen kemik, hafif eklem genişliği, dolgun parmak ucu, düzleşen tırnak yatağı */
 function finger(p,f){const bas=f==F[0];
  let d=bone(p,f.j[0],f.j[1],f.r[0]*1.0,f.r[1]*.985,.004);
  d=smin(d,bone(p,f.j[1],f.j[2],f.r[1]*.985,f.r[2]*.985,.012),.35);d=smin(d,bone(p,f.j[2],f.j[3],f.r[2]*.985,f.r[3]*.90,-.02),.30);
  for(let i=1;i<3;i++){const c=V.mad(f.j[i],f.n[i],.07);d=smin(d,Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])-f.r[i]*.935,.7)} /* eklem */
  /* boğum araları: avuç tarafında etli yastıklar */
  const a=V.mad(V.mix(f.j[0],f.j[1],.50),f.n[0],-.24),b=V.mad(V.mix(f.j[1],f.j[2],.50),f.n[1],-.20);
  d=smin(d,cone(p,V.mad(a,f.d[0],-.55),V.mad(a,f.d[0],.55),f.r[0]*.84,f.r[1]*.84),.6);d=smin(d,cone(p,V.mad(b,f.d[1],-.42),V.mad(b,f.d[1],.42),f.r[1]*.85,f.r[2]*.87),.5);
  /* parmak ucu yastığı ve yuvarlak uç */
  const t0=V.mad(V.mix(f.j[2],f.j[3],.42),f.n[2],-.17),t1=V.mad(V.mix(f.j[2],f.j[3],.88),f.n[2],-.13);d=smin(d,cone(p,t0,t1,f.r[3]*1.12,f.r[3]*1.0),.4);
  /* tırnak yatağı: üst yüz hafif düzleşir */
  const q=V.sub(p,V.mix(f.j[2],f.j[3],.86)),u=V.dot(q,f.n[2]),w=V.dot(q,f.d[2]);if(u>0&&w>-.7){const k=sstep(-.65,-.1,w);d=mix(d,smax(d,u-f.r[3]*(bas?.86:.88)-.03*w,.30),k)}
  return d;
 }
 function sdf(p){const P=palm(p);let d=P;for(let i=0;i<5;i++){const f=F[i];
   /* uzak parmakları atla */
   const c=V.mix(f.j[0],f.j[3],.5),R=V.len(V.sub(f.j[3],f.j[0]))/2+2;const far=V.len(V.sub(p,c))-R;if(far>d+.3)continue;
   d=Math.min(d,smin(P,finger(p,f),i?.75:1.6))}return d}
 const grad=(p,e)=>V.norm([sdf([p[0]+e,p[1],p[2]])-sdf([p[0]-e,p[1],p[2]]),sdf([p[0],p[1]+e,p[2]])-sdf([p[0],p[1]-e,p[2]]),sdf([p[0],p[1],p[2]+e])-sdf([p[0],p[1],p[2]-e])]);
 function build(h=.19){
  const o=[-9,-11,-3.6],nx=Math.ceil(15.2/h),ny=Math.ceil(32.7/h),nz=Math.ceil(6.9/h),G=new Float32Array(nx*ny*nz),id=(x,y,z)=>x+nx*(y+ny*z),B=4;
  for(let z=0;z<nz;z+=B)for(let y=0;y<ny;y+=B)for(let x=0;x<nx;x+=B){
   const c=sdf([o[0]+(x+1.5)*h,o[1]+(y+1.5)*h,o[2]+(z+1.5)*h]),skip=Math.abs(c)>h*2.6*1.9;
   for(let k=z;k<Math.min(nz,z+B);k++)for(let j=y;j<Math.min(ny,y+B);j++)for(let i=x;i<Math.min(nx,x+B);i++)G[id(i,j,k)]=skip?c:sdf([o[0]+i*h,o[1]+j*h,o[2]+k*h])}
  const vid=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[];
  for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){
   let m=0;const v=[];for(let c=0;c<8;c++){const g=G[id(x+(c&1),y+(c>>1&1),z+(c>>2))];v.push(g);if(g<0)m|=1<<c}
   if(!m||m==255)continue;let s=[0,0,0],n=0;
   for(let a=0;a<8;a++)for(const e of[1,2,4]){const b=a|e;if(a&e||((m>>a&1)==(m>>b&1)))continue;const t=v[a]/(v[a]-v[b]);
    s[0]+=(a&1)+(e==1?t:0);s[1]+=(a>>1&1)+(e==2?t:0);s[2]+=(a>>2)+(e==4?t:0);n++}
   vid[id(x,y,z)]=P.length;P.push([o[0]+(x+s[0]/n)*h,o[1]+(y+s[1]/n)*h,o[2]+(z+s[2]/n)*h]);
  }
  for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const a=G[id(x,y,z)]<0;
   const q=(b,A,B,C,D)=>{if(a==b||A<0||B<0||C<0||D<0)return;a?I.push(A,B,C,A,C,D):I.push(A,C,B,A,D,C)};
   q(G[id(x+1,y,z)]<0,vid[id(x,y-1,z-1)],vid[id(x,y,z-1)],vid[id(x,y,z)],vid[id(x,y-1,z)]);
   q(G[id(x,y+1,z)]<0,vid[id(x-1,y,z-1)],vid[id(x-1,y,z)],vid[id(x,y,z)],vid[id(x,y,z-1)]);
   q(G[id(x,y,z+1)]<0,vid[id(x-1,y-1,z)],vid[id(x,y-1,z)],vid[id(x,y,z)],vid[id(x-1,y,z)]);}
  /* köşe: konum3 normal3 ağırlık4 kemik4 ao1 = 15 */
  const D=new Float32Array(P.length*15);
  P.forEach((p,i)=>{
   for(let k=0;k<2;k++)p=V.mad(p,grad(p,.04),-sdf(p)*.9);
   const n=grad(p,.05);let ao=1;{const u=V.norm(V.cross(n,Math.abs(n[1])>.8?[1,0,0]:[0,1,0])),w=V.cross(n,u);for(const s of[.35,.8,1.6])for(const[a,b]of h<.17?[[0,0],[.8,0],[-.4,.7],[-.4,-.7]]:[[0,0]]){const q=V.norm(V.add(n,V.add(V.mul(u,a),V.mul(w,b))));ao-=Math.max(0,s-sdf(V.mad(p,q,s)))/s*(h<.17?.068:.24)}}
   const w=skin(p);D.set([...p,...n,...w.w,...w.b,clamp(ao,.2,1)],i*15);
  });
  return{D,I:new Uint32Array(I)};
 }
 /* önceden pişirilmiş ağı aç: konum u16x3, normal i8x3, ağırlık u8x3 (4. kalan), kemik u8x4, ao u8; üçgenler u16 */
 function coz(t){const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const v=new DataView(u.buffer),n=v.getUint32(0,true),m=v.getUint32(4,true),D=new Float32Array(n*15);let o=8;for(let i=0;i<n;i++){const k=i*15;for(let j=0;j<3;j++)D[k+j]=v.getUint16(o+j*2,true)/65535*36-14;o+=6;for(let j=0;j<3;j++)D[k+3+j]=v.getInt8(o+j)/127;o+=3;let w=1;for(let j=0;j<3;j++){D[k+6+j]=u[o+j]/255;w-=D[k+6+j]}if(w<0){D[k+6]+=w;w=0}D[k+9]=w;o+=3;for(let j=0;j<4;j++)D[k+10+j]=u[o+j];o+=4;D[k+14]=u[o++]/255}if(o&1)o++;return{D,I:new Uint32Array(new Uint16Array(u.buffer,o,m))}}
 /* kemikler: 0 ön kol, 1 avuç, 2+3i.. parmaklar */
 function skin(p){
  const W=new Float32Array(17),fd=F.map(f=>finger(p,f)),e=fd.map((d,i)=>Math.exp(-Math.max(0,d)/.22)),es=e.reduce((a,b)=>a+b,1e-9);
  let left=1;
  F.forEach((f,i)=>{
   const t=k=>V.dot(V.sub(p,f.j[k]),f.d[k]),near=e[i]/es*(i?1:Math.exp(-Math.max(0,fd[0]-.05)*3.4));
   const a=near*(i?sstep(-.7,1.1,t(0)):sstep(-.6,2.6,t(0))),b=sstep(-.75,.75,t(1)),c=sstep(-.62,.62,t(2));
   W[2+i*3]+=a*(1-b);W[3+i*3]+=a*b*(1-c);W[4+i*3]+=a*b*c;left-=a});
  const pw=sstep(-1.9,1.5,p[1]);W[1]=Math.max(0,left)*pw;W[0]=Math.max(0,left)*(1-pw);
  const ix=[...W.keys()].sort((a,b)=>W[b]-W[a]).slice(0,4),s=ix.reduce((a,k)=>a+W[k],0);return{w:ix.map(k=>W[k]/s),b:ix};
 }
 /* poz: {wr:[bükme,yan], f:[[yan,mcp,pip,dip]...]} radyan */
 function bones(P){
  const B=[M.tr([0,0,0])];B[1]=M.mul(M.about([0,0,0],[1,0,0],-P.wr[0]),M.about([0,0,0],[0,0,1],P.wr[1]));
  F.forEach((f,i)=>{const a=P.f[i];let m=M.mul(B[1],M.mul(M.about(f.j[0],f.n[0],a[0]),M.about(f.j[0],f.ax[0],-a[1])));B[2+i*3]=m;
   m=M.mul(m,M.about(f.j[1],f.ax[1],-a[2]));B[3+i*3]=m;B[4+i*3]=M.mul(m,M.about(f.j[2],f.ax[2],-a[3]))});
  return B;
 }
 /* baş parmak açıkta kalmaz: işaret parmağına doğru kapanıp kartın alt köşesini destekler */const G0=[[-.20,.40,.16,.10],[0,.42,.34,.22],[0,.42,.36,.22],[.02,1.05,1.45,.75],[.06,1.10,1.40,.70]];
 /* işaret parmağını kart, iki parmağın arasında sıkışana kadar yaklaştır */
 const seg=(B,i,t)=>{const f=F[i];return t<1?{p:M.pt(B[3+i*3],V.mix(f.j[1],f.j[2],t)),r:mix(f.r[1],f.r[2],t)}:{p:M.pt(B[4+i*3],V.mix(f.j[2],f.j[3],t-1)),r:mix(f.r[2],f.r[3],t-1)}};
 function gap(P){const B=bones(P);let g=9,A,C;for(let a=.3;a<=2;a+=.1)for(let c=.3;c<=2;c+=.1){const x=seg(B,1,a),y=seg(B,2,c),d=V.len(V.sub(x.p,y.p))-x.r-y.r;if(d<g){g=d;A=x;C=y}}return{g,A,C,B}}
 const GRIP={wr:[-.12,-.05],f:G0};let lo=-.6,hi=.1;
 for(let i=0;i<22;i++){const m=(lo+hi)/2;GRIP.f[1][0]=m;gap(GRIP).g>.36?hi=m:lo=m}
 const g=gap(GRIP),pinch=V.mad(g.A.p,V.norm(V.sub(g.C.p,g.A.p)),g.A.r+.155);
 /* kart çerçevesi avuç kemiği uzayında: z = ön yüz (işaret parmağı tarafı) */
 const zc=V.norm(V.sub(g.A.p,g.C.p)),fd=V.norm(V.sub(seg(g.B,2,2).p,seg(g.B,2,.4).p));
 let yc=V.norm(V.mad(fd,zc,-V.dot(fd,zc)));yc=M.dir(M.axis(zc,.30),yc);const xc=V.cross(yc,zc);
 const pinchM=M.mul(M.inv(g.B[1]),M.basis(xc,yc,zc,pinch));
 /* kartı parmak arasında a kadar döndür, s kadar kaydır */
 const cardAt=(a,s)=>M.mul(pinchM,M.mul(M.axis([0,0,1],a),M.tr([.75,3.45-s,0])));
 const OPEN={wr:[-.12,-.05],f:[[.32,.05,.10,.08],[.10,.10,.16,.12],[0,.14,.18,.12],[-.03,.35,.45,.28],[-.08,.42,.5,.3]]};
 const nails=F.map((f,i)=>{const d=f.d[2],n=f.n[2],c=V.mad(V.mad(f.j[3],n,f.r[3]*.8),d,-.12);return{inv:M.inv(M.basis(f.ax[2],d,n,c)),s:[f.r[3]*(i?.80:.86),f.r[3]*(i?1.02:1.05)]}});
 /* sade el ağı: yakın köşeler birleşir; gölge ve düşük kalite için */function seyrek(G,s){const D=G.D,n=D.length/15,mp=new Map(),yer=new Uint32Array(n),H=[];for(let i=0;i<n;i++){const k=i*15,key=Math.floor(D[k]/s)+','+Math.floor(D[k+1]/s)+','+Math.floor(D[k+2]/s)+','+((D[k+10]-2)/3|0)+(D[k+5]>0?'a':'b');let h=mp.get(key);if(h==null){mp.set(key,h=H.length);H.push([...D.slice(k,k+15),1])}else{const q=H[h];for(let j=0;j<6;j++)q[j]+=D[k+j];q[14]+=D[k+14];q[15]++}yer[i]=h}
  const O=new Float32Array(H.length*15);H.forEach((q,i)=>{const c=q[15],l=Math.hypot(q[3],q[4],q[5])||1;for(let j=0;j<15;j++)O[i*15+j]=j<3||j==14?q[j]/c:j<6?q[j]/l:q[j]});const I=[];for(let i=0;i<G.I.length;i+=3){const a=yer[G.I[i]],b=yer[G.I[i+1]],c=yer[G.I[i+2]];if(a!=b&&b!=c&&a!=c)I.push(a,b,c)}return{D:O,I:new Uint32Array(I)}}
 return{seyrek,F,VEIN,build,coz,bones,GRIP,OPEN,cardAt,nails,sdf,grad};
})();
