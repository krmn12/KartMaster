/* ---------- KATI CİSİM FİZİĞİ: dışbükey cisimler, yığın, sürtünme, ip, menteşe, kesme. Çizimden bağımsızdır ---------- */
const RB=(()=>{
 /* ŞEKİL: köşeler + dışa bakan yüzler. Kütle merkezine taşınır, eylemsizlik tam tensördür */
 function shape(V0,F0){
  let vol=0,C=[0,0,0];const c=[0,0,0,0,0,0,0,0,0];
  const tri=(f,fn)=>{for(let i=1;i<f.length-1;i++)fn(V0[f[0]],V0[f[i]],V0[f[i+1]])};
  for(const f of F0)tri(f,(a,b,d)=>{const t=V.dot(a,V.cross(b,d));vol+=t/6;for(let k=0;k<3;k++)C[k]+=t/24*(a[k]+b[k]+d[k])});
  C=V.mul(C,1/vol);const Q=V0.map(p=>V.sub(p,C));
  for(const f of F0)for(let i=1;i<f.length-1;i++){const a=Q[f[0]],b=Q[f[i]],d=Q[f[i+1]],t=V.dot(a,V.cross(b,d)),s=[0,1,2].map(k=>a[k]+b[k]+d[k]);for(let r=0;r<3;r++)for(let k=0;k<3;k++)c[r*3+k]+=t/120*(s[r]*s[k]+a[r]*a[k]+b[r]*b[k]+d[r]*d[k])}
  const T=c[0]+c[4]+c[8],I=[T-c[0],-c[1],-c[2],-c[3],T-c[4],-c[5],-c[6],-c[7],T-c[8]].map(x=>x/vol); /* birim kütle */
  const n=Q.length,W=new Float64Array(n*3);Q.forEach((p,i)=>W.set(p,i*3));let R=0;for(const p of Q)R=Math.max(R,V.len(p));
  const N=[],D=[],E=[],ED=[],seen={};
  for(const f of F0){let m=[0,0,0];for(let i=0;i<f.length;i++)m=V.add(m,V.cross(Q[f[i]],Q[f[(i+1)%f.length]]));m=V.norm(m);N.push(m);D.push(V.dot(m,Q[f[0]]));
   for(let i=0;i<f.length;i++){const a=f[i],b=f[(i+1)%f.length],k=a<b?a+'_'+b:b+'_'+a;if(seen[k])continue;seen[k]=1;const e=V.norm(V.sub(Q[b],Q[a]));let j=ED.findIndex(q=>Math.abs(V.dot(q,e))>.9995);if(j<0){j=ED.length;ED.push(e)}E.push([a,b,j])}}
  const inv=inv3(I);
  return{n,V:W,F:F0,N:new Float64Array(N.flat()),nf:N.length,D:new Float64Array(D),E,ED:new Float64Array(ED.flat()),ne:ED.length,R,vol,Ii:inv,com:C,Q}}
 function inv3(m){const[a,b,c,d,e,f,g,h,i]=m,A=e*i-f*h,B=f*g-d*i,C=d*h-e*g,k=1/(a*A+b*B+c*C);return[A*k,(c*h-b*i)*k,(b*f-c*e)*k,B*k,(a*i-c*g)*k,(c*d-a*f)*k,C*k,(b*g-a*h)*k,(a*e-b*d)*k]}
 const cache={},memo=(k,f)=>cache[k]||(cache[k]=f());
 const box=(x,y,z)=>memo(`b${x},${y},${z}`,()=>shape([[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]],[[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[1,2,6,5],[0,4,7,3]]));
 /* prizma: rs=[[yarıçap,y],...] alttan üste; yarıçap 0 ise tepe */
 const lathe=(n,rs)=>memo('l'+n+rs,()=>{const P=[],F=[],id=[];for(const[r,y]of rs){if(r<1e-6){id.push([P.length]);P.push([0,y,0]);continue}const q=[];for(let i=0;i<n;i++){const a=(i+.5)/n*6.283185;q.push(P.length);P.push([Math.cos(a)*r,y,-Math.sin(a)*r])}id.push(q)}
  if(id[0].length>1)F.push(id[0].slice().reverse());if(id[id.length-1].length>1)F.push(id[id.length-1].slice());
  for(let k=1;k<id.length;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=id[k-1],b=id[k];if(a.length<2)F.push([a[0],b[j],b[i]]);else if(b.length<2)F.push([a[i],a[j],b[0]]);else F.push([a[i],a[j],b[j],b[i]])}return shape(P,F)});
 const prism=(n,r,h)=>lathe(n,[[r,-h],[r,h]]);

 /* DÜNYA */
 const SLOP=.0012,MARG=.004;
 function World(){
  const W={bodies:[],joints:[],g:-9.81,iter:8,onHit:null,pre:null,t:0};let man=new Map(),id=1;
  const add=(sh,o)=>{const m=o.st?0:sh.vol*(o.den||200);const b={id:id++,sh,p:o.p.slice(),q:(o.q||[0,0,0,1]).slice(),v:[0,0,0],w:[0,0,0],m,im:m?1/m:0,fr:o.fr??.55,re:o.re??0,sl:!m?false:o.sl!==false,still:0,kin:!!o.kin,st:!!o.st,
    R:new Float64Array(9),W:new Float64Array(sh.n*3),WN:new Float64Array(sh.nf*3),WD:new Float64Array(sh.nf),WE:new Float64Array(sh.ne*3),Iw:new Float64Array(9),lo:[0,0,0],hi:[0,0,0],...(o.u||{})};pose(b);W.bodies.push(b);return b};
  function pose(b){const[x,y,z,w]=b.q,R=b.R,s=b.sh,p=b.p;
   R[0]=1-2*(y*y+z*z);R[1]=2*(x*y-z*w);R[2]=2*(x*z+y*w);R[3]=2*(x*y+z*w);R[4]=1-2*(x*x+z*z);R[5]=2*(y*z-x*w);R[6]=2*(x*z-y*w);R[7]=2*(y*z+x*w);R[8]=1-2*(x*x+y*y);
   let ax=1e9,ay=1e9,az=1e9,bx=-1e9,by=-1e9,bz=-1e9;
   for(let i=0,n=s.n*3;i<n;i+=3){const a=s.V[i],c=s.V[i+1],d=s.V[i+2],X=R[0]*a+R[1]*c+R[2]*d+p[0],Y=R[3]*a+R[4]*c+R[5]*d+p[1],Z=R[6]*a+R[7]*c+R[8]*d+p[2];b.W[i]=X;b.W[i+1]=Y;b.W[i+2]=Z;if(X<ax)ax=X;if(X>bx)bx=X;if(Y<ay)ay=Y;if(Y>by)by=Y;if(Z<az)az=Z;if(Z>bz)bz=Z}
   b.lo[0]=ax-MARG;b.lo[1]=ay-MARG;b.lo[2]=az-MARG;b.hi[0]=bx+MARG;b.hi[1]=by+MARG;b.hi[2]=bz+MARG;
   for(let i=0,f=0;f<s.nf;f++,i+=3){const a=s.N[i],c=s.N[i+1],d=s.N[i+2],X=R[0]*a+R[1]*c+R[2]*d,Y=R[3]*a+R[4]*c+R[5]*d,Z=R[6]*a+R[7]*c+R[8]*d;b.WN[i]=X;b.WN[i+1]=Y;b.WN[i+2]=Z;b.WD[f]=s.D[f]+X*p[0]+Y*p[1]+Z*p[2]}
   for(let i=0,n=s.ne*3;i<n;i+=3){const a=s.ED[i],c=s.ED[i+1],d=s.ED[i+2];b.WE[i]=R[0]*a+R[1]*c+R[2]*d;b.WE[i+1]=R[3]*a+R[4]*c+R[5]*d;b.WE[i+2]=R[6]*a+R[7]*c+R[8]*d}
   if(b.im){const I=s.Ii,k=b.im,T=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)T[r*3+c]=R[r*3]*I[c]+R[r*3+1]*I[3+c]+R[r*3+2]*I[6+c];for(let r=0;r<3;r++)for(let c=0;c<3;c++)b.Iw[r*3+c]=k*(T[r*3]*R[c*3]+T[r*3+1]*R[c*3+1]+T[r*3+2]*R[c*3+2])}}
  /* ---- çarpışma: ayıran eksen + yüz kırpma ---- */
  const out={n:[0,0,0],k:0,P:Array.from({length:24},()=>[0,0,0,0])};
  const minDot=(w,x,y,z)=>{let m=1e9;for(let i=0;i<w.length;i+=3){const d=w[i]*x+w[i+1]*y+w[i+2]*z;if(d<m)m=d}return m},maxDot=(w,x,y,z)=>{let m=-1e9;for(let i=0;i<w.length;i+=3){const d=w[i]*x+w[i+1]*y+w[i+2]*z;if(d>m)m=d}return m};
  const cA=[],cB=[];for(let i=0;i<48;i++){cA.push([0,0,0]);cB.push([0,0,0])}
  function collide(A,B,ax){
   /* bir önceki ayıran eksen hâlâ ayırıyorsa bitti */
   if(ax){const s=minDot(B.W,ax[0],ax[1],ax[2])-maxDot(A.W,ax[0],ax[1],ax[2]);if(s>MARG)return 0}
   let bs=-1e9,ty=0,fi=0;const sa=A.sh,sb=B.sh;
   for(let f=0,i=0;f<sa.nf;f++,i+=3){const s=minDot(B.W,A.WN[i],A.WN[i+1],A.WN[i+2])-A.WD[f];if(s>MARG){out.ax=[A.WN[i],A.WN[i+1],A.WN[i+2]];return 0}if(s>bs){bs=s;fi=f}}
   for(let f=0,i=0;f<sb.nf;f++,i+=3){const s=minDot(A.W,B.WN[i],B.WN[i+1],B.WN[i+2])-B.WD[f];if(s>MARG){out.ax=[-B.WN[i],-B.WN[i+1],-B.WN[i+2]];return 0}if(s>bs+.0008){bs=s;ty=1;fi=f}}
   let ex=0,ey=0,ez=0,es=-1e9;const dx=B.p[0]-A.p[0],dy=B.p[1]-A.p[1],dz=B.p[2]-A.p[2];
   for(let i=0;i<sa.ne*3;i+=3)for(let j=0;j<sb.ne*3;j+=3){let x=A.WE[i+1]*B.WE[j+2]-A.WE[i+2]*B.WE[j+1],y=A.WE[i+2]*B.WE[j]-A.WE[i]*B.WE[j+2],z=A.WE[i]*B.WE[j+1]-A.WE[i+1]*B.WE[j];let l=x*x+y*y+z*z;if(l<.0025)continue;l=1/Math.sqrt(l);if(x*dx+y*dy+z*dz<0)l=-l;x*=l;y*=l;z*=l;
     const s=minDot(B.W,x,y,z)-maxDot(A.W,x,y,z);if(s>MARG){out.ax=[x,y,z];return 0}if(s>es){es=s;ex=x;ey=y;ez=z}}
   out.k=0;
   if(es>bs+.004+Math.abs(bs)*.05){ /* kenar-kenar */
    let a=null,ma=-1e9,b=null,mb=1e9;for(const e of sa.E){const i=e[0]*3,j=e[1]*3,D=e[2]*3;if(Math.abs(A.WE[D]*ex+A.WE[D+1]*ey+A.WE[D+2]*ez)>.02)continue;const d=(A.W[i]+A.W[j])*ex+(A.W[i+1]+A.W[j+1])*ey+(A.W[i+2]+A.W[j+2])*ez;if(d>ma){ma=d;a=e}}
    for(const e of sb.E){const i=e[0]*3,j=e[1]*3,D=e[2]*3;if(Math.abs(B.WE[D]*ex+B.WE[D+1]*ey+B.WE[D+2]*ez)>.02)continue;const d=(B.W[i]+B.W[j])*ex+(B.W[i+1]+B.W[j+1])*ey+(B.W[i+2]+B.W[j+2])*ez;if(d<mb){mb=d;b=e}}
    if(a&&b){const p=[A.W[a[0]*3],A.W[a[0]*3+1],A.W[a[0]*3+2]],q=[B.W[b[0]*3],B.W[b[0]*3+1],B.W[b[0]*3+2]],u=[A.W[a[1]*3]-p[0],A.W[a[1]*3+1]-p[1],A.W[a[1]*3+2]-p[2]],v=[B.W[b[1]*3]-q[0],B.W[b[1]*3+1]-q[1],B.W[b[1]*3+2]-q[2]],r=V.sub(p,q),aa=V.dot(u,u),e=V.dot(v,v),f=V.dot(v,r),c=V.dot(u,r),bb=V.dot(u,v),dn=aa*e-bb*bb;
     const s=dn>1e-12?clamp((bb*f-c*e)/dn,0,1):.5,t=clamp((bb*s+f)/e,0,1),x=out.P[0];for(let k=0;k<3;k++)x[k]=(p[k]+u[k]*s+q[k]+v[k]*t)/2;x[3]=es;out.n[0]=ex;out.n[1]=ey;out.n[2]=ez;out.k=1;return 1}}
   const Rf=ty?B:A,In=ty?A:B,i0=fi*3,nx=Rf.WN[i0],ny=Rf.WN[i0+1],nz=Rf.WN[i0+2];let bi=0,bd=1e9;for(let f=0,i=0;f<In.sh.nf;f++,i+=3){const d=In.WN[i]*nx+In.WN[i+1]*ny+In.WN[i+2]*nz;if(d<bd){bd=d;bi=f}}
   let P=cA,Q=cB,n=0;for(const v of In.sh.F[bi]){const p=P[n++];p[0]=In.W[v*3];p[1]=In.W[v*3+1];p[2]=In.W[v*3+2]}
   const rf=Rf.sh.F[fi];for(let k=0;k<rf.length&&n;k++){const a=rf[k]*3,b=rf[(k+1)%rf.length]*3,X=Rf.W,ux=X[b]-X[a],uy=X[b+1]-X[a+1],uz=X[b+2]-X[a+2],sx=uy*nz-uz*ny,sy=uz*nx-ux*nz,sz=ux*ny-uy*nx,sd=sx*X[a]+sy*X[a+1]+sz*X[a+2];let m=0;
    for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],dp=sx*p[0]+sy*p[1]+sz*p[2]-sd,dq=sx*q[0]+sy*q[1]+sz*q[2]-sd;if(dp<=0){const o=Q[m++];o[0]=p[0];o[1]=p[1];o[2]=p[2]}if(dp*dq<0){const t=dp/(dp-dq),o=Q[m++];o[0]=p[0]+(q[0]-p[0])*t;o[1]=p[1]+(q[1]-p[1])*t;o[2]=p[2]+(q[2]-p[2])*t}}
    n=m;const t=P;P=Q;Q=t}
   let c=0;for(let i=0;i<n&&c<24;i++){const p=P[i],s=p[0]*nx+p[1]*ny+p[2]*nz-Rf.WD[fi];if(s<=MARG){const o=out.P[c++];o[0]=p[0]-nx*s*.5;o[1]=p[1]-ny*s*.5;o[2]=p[2]-nz*s*.5;o[3]=s}}
   if(c>8){ /* en geniş dört nokta */const S=out.P,sw=(i,j)=>{const t=S[i];S[i]=S[j];S[j]=t},d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;let b=0;for(let i=1;i<c;i++)if(S[i][3]<S[b][3])b=i;sw(0,b);b=1;for(let i=2;i<c;i++)if(d2(S[i],S[0])>d2(S[b],S[0]))b=i;sw(1,b);
     const ar=(p,q,r)=>{const a=V.sub(q,p),e=V.sub(r,p);return nx*(a[1]*e[2]-a[2]*e[1])+ny*(a[2]*e[0]-a[0]*e[2])+nz*(a[0]*e[1]-a[1]*e[0])};b=2;let m=-1e9;for(let i=2;i<c;i++){const v=ar(S[0],S[1],S[i]);if(v>m){m=v;b=i}}sw(2,b);b=3;m=1e9;for(let i=3;i<c;i++){const v=ar(S[0],S[1],S[i]);if(v<m){m=v;b=i}}sw(3,b);c=4}
   const sg=ty?-1:1;out.n[0]=nx*sg;out.n[1]=ny*sg;out.n[2]=nz*sg;out.k=c;return c}
  /* ---- temas çözücü ---- */
  const kf=(b,rx,ry,rz,x,y,z)=>{const a=ry*z-rz*y,c=rz*x-rx*z,d=rx*y-ry*x,I=b.Iw;return b.im+a*(I[0]*a+I[1]*c+I[2]*d)+c*(I[3]*a+I[4]*c+I[5]*d)+d*(I[6]*a+I[7]*c+I[8]*d)};
  const app=(b,rx,ry,rz,x,y,z,s)=>{const v=b.v,w=b.w,I=b.Iw,m=b.im*s;v[0]+=x*m;v[1]+=y*m;v[2]+=z*m;const a=(ry*z-rz*y)*s,c=(rz*x-rx*z)*s,d=(rx*y-ry*x)*s;w[0]+=I[0]*a+I[1]*c+I[2]*d;w[1]+=I[3]*a+I[4]*c+I[5]*d;w[2]+=I[6]*a+I[7]*c+I[8]*d};
  const act=b=>b.im&&!b.sl;
  function wake(b){if(b.im&&b.sl){b.sl=false;b.still=0}else b.still=0}
  function wakeNear(b,r=.03){for(const o of W.bodies)if(o!=b&&o.sl&&o.lo[0]<b.hi[0]+r&&o.hi[0]>b.lo[0]-r&&o.lo[1]<b.hi[1]+r&&o.hi[1]>b.lo[1]-r&&o.lo[2]<b.hi[2]+r&&o.hi[2]>b.lo[2]-r)wake(o)}
  function impulse(b,at,j){if(!b.im)return;wake(b);app(b,at[0]-b.p[0],at[1]-b.p[1],at[2]-b.p[2],j[0],j[1],j[2],1)}
  function remove(b){const i=W.bodies.indexOf(b);if(i<0)return;wakeNear(b);W.bodies.splice(i,1);W.joints=W.joints.filter(j=>j.a!=b&&j.b!=b||(j.dead=true,false));b.gone=true}
  let CC=[];
  function step(dt){
   const B=W.bodies,n=B.length;W.t+=dt;W.pre&&W.pre(dt);
   for(const b of B)if(act(b)){if(!b.ng)b.v[1]+=W.g*(b.gs??1)*dt;const k=1-(b.da??.12)*dt,l=1-.02*dt;b.w[0]*=k;b.w[1]*=k;b.w[2]*=k;b.v[0]*=l;b.v[1]*=l;b.v[2]*=l}
   /* temaslar */
   const nm=new Map();CC=[];
   for(let i=0;i<n;i++){const A=B[i],aa=A.im&&!A.sl;for(let j=i+1;j<n;j++){const C=B[j],ca=C.im&&!C.sl;if(!aa&&!ca)if(!(A.kin&&A.mv&&C.sl||C.kin&&C.mv&&A.sl))continue;if(A.lo[0]>C.hi[0]||C.lo[0]>A.hi[0]||A.lo[1]>C.hi[1]||C.lo[1]>A.hi[1]||A.lo[2]>C.hi[2]||C.lo[2]>A.hi[2])continue;if(!A.im&&!C.im||A.deb&&C.im||C.deb&&A.im||A.nc&&A.nc==C.nc)continue;
     const key=A.id*65536+C.id,old=man.get(key);const k=collide(A,C,old&&old.ax);if(!k){nm.set(key,{ax:out.ax||(old&&old.ax),C:null});continue}
     /* uyuyan komşuyu uyandır */
     for(const[p,q]of[[A,C],[C,A]])if(q.sl&&(p.kin?p.mv:act(p)&&(p.v[0]*p.v[0]+p.v[1]*p.v[1]+p.v[2]*p.v[2]+.03*(p.w[0]*p.w[0]+p.w[1]*p.w[1]+p.w[2]*p.w[2])>.012)))wake(q);
     const fr=Math.sqrt(A.fr*C.fr),re=Math.max(A.re,C.re),N=out.n,L=[];
     for(let c=0;c<k;c++){const p=out.P[c],o={A,B:C,x:p[0],y:p[1],z:p[2],nx:N[0],ny:N[1],nz:N[2],s:p[3],fr,re,jn:0,j1:0,j2:0,ra:0,rb:0,mn:0,vn:0};if(old&&old.C)for(const q of old.C)if(!q.u&&(q.x-o.x)**2+(q.y-o.y)**2+(q.z-o.z)**2<.0006&&q.nx*o.nx+q.ny*o.ny+q.nz*o.nz>.9){o.jn=q.jn;o.j1=q.j1;o.j2=q.j2;q.u=1;break}L.push(o);CC.push(o)}
     nm.set(key,{ax:null,C:L,A,B:C})}}
   man=nm;
   for(const c of CC){const{A,B:C}=c,x=c.nx,y=c.ny,z=c.nz;c.ax=c.x-A.p[0];c.ay=c.y-A.p[1];c.az=c.z-A.p[2];c.bx=c.x-C.p[0];c.by=c.y-C.p[1];c.bz=c.z-C.p[2];
    const ia=act(A),ib=act(C);c.ia=ia;c.ib=ib;const K=(X,Y,Z)=>(ia?kf(A,c.ax,c.ay,c.az,X,Y,Z):0)+(ib?kf(C,c.bx,c.by,c.bz,X,Y,Z):0);
    if(Math.abs(x)>.6){const l=Math.hypot(x,y);c.tx=y/l;c.ty=-x/l;c.tz=0}else{const l=Math.hypot(y,z);c.tx=0;c.ty=z/l;c.tz=-y/l}c.ux=y*c.tz-z*c.ty;c.uy=z*c.tx-x*c.tz;c.uz=x*c.ty-y*c.tx;
    c.mn=1/(K(x,y,z)||1e9);c.m1=1/(K(c.tx,c.ty,c.tz)||1e9);c.m2=1/(K(c.ux,c.uy,c.uz)||1e9);c.vn=rel(c,x,y,z);
    if(W.onHit&&c.vn<-.5)W.onHit(A,C,c,-c.vn);
    const X=x*c.jn+c.tx*c.j1+c.ux*c.j2,Y=y*c.jn+c.ty*c.j1+c.uy*c.j2,Z=z*c.jn+c.tz*c.j1+c.uz*c.j2;if(ia)app(A,c.ax,c.ay,c.az,X,Y,Z,-1);if(ib)app(C,c.bx,c.by,c.bz,X,Y,Z,1)}
   for(const j of W.joints)prepJ(j,dt);
   for(let i=0;i<W.iter;i++){for(const j of W.joints)solveJ(j,true);for(const c of CC)solveC(c,dt,true,i&1)}
   for(const b of B){if(!(act(b)||b.kin))continue;const v=b.v,w=b.w;let s=Math.hypot(v[0],v[1],v[2]);if(s>22){const k=22/s;v[0]*=k;v[1]*=k;v[2]*=k}s=Math.hypot(w[0],w[1],w[2]);if(s>28){const k=28/s;w[0]*=k;w[1]*=k;w[2]*=k}
    if(b.kin&&!b.mv)continue;b.p[0]+=v[0]*dt;b.p[1]+=v[1]*dt;b.p[2]+=v[2]*dt;if(w[0]||w[1]||w[2])b.q=spinQ(b.q,w,dt);pose(b)}
   for(let i=0;i<2;i++){for(const j of W.joints)solveJ(j,false);for(const c of CC)solveC(c,dt,false,i)}
   for(const c of CC)if(c.re>0&&c.vn<-1&&c.jn>0){const v=rel(c,c.nx,c.ny,c.nz),d=-c.mn*(v+c.re*c.vn),o=c.jn;c.jn=Math.max(0,o+d);push(c,c.nx,c.ny,c.nz,c.jn-o)}
   sleep(dt)}
  function rel(c,x,y,z){const a=c.A,b=c.B,va=a.v,wa=a.w,vb=b.v,wb=b.w;return(vb[0]+wb[1]*c.bz-wb[2]*c.by-va[0]-wa[1]*c.az+wa[2]*c.ay)*x+(vb[1]+wb[2]*c.bx-wb[0]*c.bz-va[1]-wa[2]*c.ax+wa[0]*c.az)*y+(vb[2]+wb[0]*c.by-wb[1]*c.bx-va[2]-wa[0]*c.ay+wa[1]*c.ax)*z}
  function push(c,x,y,z,j){if(c.ia)app(c.A,c.ax,c.ay,c.az,x,y,z,-j);if(c.ib)app(c.B,c.bx,c.by,c.bz,x,y,z,j)}
  function solveC(c,dt,bi,f){
   let v,o;if(f){const mx=c.fr*c.jn;v=rel(c,c.tx,c.ty,c.tz);o=c.j1;c.j1=clamp(o-v*c.m1,-mx,mx);if(c.j1!=o)push(c,c.tx,c.ty,c.tz,c.j1-o);v=rel(c,c.ux,c.uy,c.uz);o=c.j2;c.j2=clamp(o-v*c.m2,-mx,mx);if(c.j2!=o)push(c,c.ux,c.uy,c.uz,c.j2-o)}
   v=rel(c,c.nx,c.ny,c.nz);const b=c.s>0?c.s/dt:bi?Math.max(.14*Math.min(0,c.s+SLOP)/dt,-1.6):0;o=c.jn;c.jn=Math.max(0,o-c.mn*(v+b));if(c.jn!=o)push(c,c.nx,c.ny,c.nz,c.jn-o)}
  /* ---- bağlar: ip (en çok L) ve nokta (menteşe iki noktayla) ---- */
  const wp=(b,l)=>b?[b.R[0]*l[0]+b.R[1]*l[1]+b.R[2]*l[2]+b.p[0],b.R[3]*l[0]+b.R[4]*l[1]+b.R[5]*l[2]+b.p[1],b.R[6]*l[0]+b.R[7]*l[1]+b.R[8]*l[2]+b.p[2]]:l;
  function prepJ(j,dt){
   j.P=wp(j.a,j.la);j.Q=wp(j.b,j.lb);const d=V.sub(j.Q,j.P);j.on=true;const aw=j.a&&act(j.a)||j.b&&act(j.b)||j.a&&j.a.kin&&j.a.mv;if(!aw){j.on=false;return}
   for(const b of[j.a,j.b])if(b&&b.sl&&(j.a&&j.a.kin&&j.a.mv||[j.a,j.b].some(o=>o&&act(o)&&V.len(o.v)>.08)))wake(b);
   j.ia=j.a&&act(j.a);j.ib=j.b&&act(j.b);j.ra=j.a?V.sub(j.P,j.a.p):Z3;j.rb=j.b?V.sub(j.Q,j.b.p):Z3;
   if(j.k=='ip'){const l=V.len(d)||1e-6;j.n=V.mul(d,1/l);j.d=l;if(l<j.L-.02){j.on=false;j.j=0;return}j.bi=l>j.L?Math.min(.2*(l-j.L)/dt,2):(l-j.L)/dt;j.mn=1/((j.ia?kf(j.a,...j.ra,...j.n):0)+(j.ib?kf(j.b,...j.rb,...j.n):0)||1e9);j.j=(j.j||0);const J=j.j;if(j.ia)app(j.a,...j.ra,...j.n,J);if(j.ib)app(j.b,...j.rb,...j.n,-J)}
   else{j.bv=V.mul(d,.2/dt);j.mm=[0,1,2].map(k=>{const e=[0,0,0];e[k]=1;return 1/((j.ia?kf(j.a,...j.ra,...e):0)+(j.ib?kf(j.b,...j.rb,...e):0)||1e9)})}}
  const vp=(b,r)=>b?[b.v[0]+b.w[1]*r[2]-b.w[2]*r[1],b.v[1]+b.w[2]*r[0]-b.w[0]*r[2],b.v[2]+b.w[0]*r[1]-b.w[1]*r[0]]:Z3;
  function solveJ(j,bi){if(!j.on)return;
   if(j.k=='ip'){const v=V.dot(V.sub(vp(j.b,j.rb),vp(j.a,j.ra)),j.n),o=j.j;j.j=Math.max(0,o+j.mn*(v+(bi||j.bi<0?j.bi:0)));const d=j.j-o;if(j.ia)app(j.a,...j.ra,...j.n,d);if(j.ib)app(j.b,...j.rb,...j.n,-d);return}
   for(let k=0;k<3;k++){const v=V.sub(vp(j.b,j.rb),vp(j.a,j.ra))[k],e=[0,0,0];e[k]=1;const d=j.mm[k]*(v+(bi?j.bv[k]:0));if(j.ia)app(j.a,...j.ra,...e,d);if(j.ib)app(j.b,...j.rb,...e,-d)}}
  /* ---- uyku: dokunan cisimler birlikte uyur ---- */
  function sleep(dt){
   const P=new Map(),f=b=>{while(P.get(b)!=b){P.set(b,P.get(P.get(b)));b=P.get(b)}return b};
   for(const b of W.bodies)if(act(b)){P.set(b,b);const v=b.v,w=b.w,e=v[0]*v[0]+v[1]*v[1]+v[2]*v[2]+.03*(w[0]*w[0]+w[1]*w[1]+w[2]*w[2]);b.still=e<.004?b.still+dt:e<.015?Math.max(0,b.still-dt):0}
   const bad=new Set();for(const m of man.values())if(m.C){const a=P.has(m.A),b=P.has(m.B);if(a&&b)P.set(f(m.A),f(m.B));else if(a&&m.B.kin&&m.B.mv)bad.add(m.A);else if(b&&m.A.kin&&m.A.mv)bad.add(m.B)}
   for(const j of W.joints){const a=j.a&&P.has(j.a),b=j.b&&P.has(j.b);if(a&&b)P.set(f(j.a),f(j.b));if(j.a&&j.a.kin&&j.a.mv&&b)bad.add(j.b)}
   const mn=new Map();for(const b of P.keys()){const r=f(b),t=bad.has(b)||b.ns?0:b.still;mn.set(r,Math.min(mn.get(r)??9,t))}
   for(const b of P.keys())if(mn.get(f(b))>.45){b.sl=true;b.v=[0,0,0];b.w=[0,0,0]}}
  /* ---- yardımcılar ---- */
  /* ışın: ilk cisim */
  function ray(o,d,mx=40,flt){let best=null,t=mx;for(const b of W.bodies){if(b.deb||flt&&!flt(b))continue;const l=V.sub(b.p,o),k=V.dot(l,d);if(k<-b.sh.R||V.dot(l,l)-k*k>b.sh.R*b.sh.R)continue;let a=0,e=t,ok=true,nf=0;for(let f=0,i=0;f<b.sh.nf;f++,i+=3){const N=b.WN,dn=N[i]*d[0]+N[i+1]*d[1]+N[i+2]*d[2],s=b.WD[f]-(N[i]*o[0]+N[i+1]*o[1]+N[i+2]*o[2]);if(Math.abs(dn)<1e-9){if(s<0){ok=false;break}}else{const u=s/dn;if(dn<0){if(u>a){a=u;nf=f}}else if(u<e)e=u;if(a>e){ok=false;break}}}if(ok&&a>0&&a<t){t=a;best={b,t:a,p:V.mad(o,d,a),n:[b.WN[nf*3],b.WN[nf*3+1],b.WN[nf*3+2]]}}}return best}
  /* nokta cismin içinde mi: [derinlik, yüz] */
  function inside(b,x,y,z){let m=-1e9,k=0;for(let f=0,i=0;f<b.sh.nf;f++,i+=3){const s=b.WN[i]*x+b.WN[i+1]*y+b.WN[i+2]*z-b.WD[f];if(s>0)return null;if(s>m){m=s;k=f}}return[m,k]}
  return Object.assign(W,{add,step,pose,wake,wakeNear,impulse,remove,ray,inside,wp,near(p,r){return W.bodies.filter(b=>b.im&&V.len(V.sub(b.p,p))<r+b.sh.R*.5)}});
 }
 /* DÜZLEMLE KESME: dışbükey şekil iki dışbükey parçaya ayrılır. n,d şeklin kendi uzayında */
 function cut(sh,n,d){
  const side=s=>{const P=[],F=[],key={},id=p=>{const k=p.map(v=>Math.round(v*5e3)).join();if(key[k]==null){key[k]=P.length;P.push(p)}return key[k]},cap=[];
   for(const f of sh.F){const o=[];for(let i=0;i<f.length;i++){const a=sh.Q[f[i]],b=sh.Q[f[(i+1)%f.length]],da=s*(V.dot(a,n)-d),db=s*(V.dot(b,n)-d);if(da<=1e-7)o.push(a);if(da*db<-1e-14){const q=V.mix(a,b,da/(da-db));o.push(q);cap.push(q)}else if(Math.abs(da)<=1e-7)cap.push(a)}
    const g=o.map(id).filter((v,i,a)=>v!=a[(i+1)%a.length]);if(new Set(g).size>2)F.push(g)}
   const u=[...new Set(cap.map(id))];if(u.length<3||F.length<3)return null;const c=V.mul(u.reduce((a,i)=>V.add(a,P[i]),[0,0,0]),1/u.length),m=V.mul(n,s),x=V.norm(V.sub(P[u[0]],c)),y=V.cross(m,x);u.sort((a,b)=>{const f=i=>{const q=V.sub(P[i],c);return Math.atan2(V.dot(q,y),V.dot(q,x))};return f(a)-f(b)});F.push(u);
   const r=shape(P,F);return r.vol>1e-6&&isFinite(r.Ii[0])?r:null};
  const a=side(1),b=side(-1);return a&&b?[a,b]:null}
 return{shape,box,lathe,prism,World,cut};
})();
