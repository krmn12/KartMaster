/* ---------- SAHNE: terk edilmiş atış alanı ---------- */
function buildStatic(){
 let A=[];const R=rng(7);
 const v=(p,n,u,c,ao,l)=>A.push(...p,...n,...u,...c,ao,l);
 const quad=(P,n,U,c,ao,l)=>{for(const i of[0,1,2,0,2,3])v(P[i],n,U[i],c,ao,l)};
 /* kutu: merkez, yarı boy, malzeme, ölçek(m), renk, y dönüşü, eğim */
 function box(c,h,l,sc,col=[1,1,1],o={}){
  const m=M.mul(M.tr(c),M.mul(M.axis([0,1,0],o.ry||0),M.mul(M.axis([1,0,0],o.rx||0),M.axis([0,0,1],o.rz||0)))),of=[R(),R()];
  for(let a=0;a<3;a++)for(const s of[1,-1]){const b=(a+1)%3,d=(a+2)%3,P=[],U=[];for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[a]=s*h[a];p[b]=i*h[b]*s;p[d]=j*h[d];P.push(M.pt(m,p));
    /* ahşapta lif, en uzun eksen boyunca */
    let uu=p[b],vv=p[d];const long=h.indexOf(Math.max(...h));if(l==2){if(b==long)[uu,vv]=[vv,uu]}else if(a==0)[uu,vv]=[vv,uu];
    U.push(o.fit?[(i*s*(a==2?1:0)+1)/2,(j+1)/2]:[uu/sc+of[0],vv/sc+of[1]])}
   if(o.fit&&a==2)P.forEach((_,k)=>{const[i,j]=[[-1,-1],[1,-1],[1,1],[-1,1]][k];U[k]=[(i*s+1)/2,(j+1)/2]});
   const n=[0,0,0];n[a]=s;quad(P,M.dir(m,n),U,col,o.ao??1,l)}}
 /* dönel cisim */
 function lathe(c,prof,l,sc,col,seg=28,lie){const P=(r,y,t)=>lie?[c[0]+y,c[1]+Math.cos(t)*r,c[2]+Math.sin(t)*r]:[c[0]+Math.cos(t)*r,c[1]+y,c[2]-Math.sin(t)*r];
  let acc=0;for(let i=1;i<prof.length;i++){const[a,b]=[prof[i-1],prof[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-6)continue;const nr=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L;
   for(let k=0;k<seg;k++){const t=k/seg*6.2832,u=(k+1)/seg*6.2832,n=x=>lie?[ny,Math.cos(x)*nr,Math.sin(x)*nr]:[Math.cos(x)*nr,ny,-Math.sin(x)*nr],q=[[P(a[0],a[1],t),n(t),[t*.3/sc,acc/sc]],[P(a[0],a[1],u),n(u),[u*.3/sc,acc/sc]],[P(b[0],b[1],u),n(u),[u*.3/sc,(acc+L)/sc]],[P(b[0],b[1],t),n(t),[t*.3/sc,(acc+L)/sc]]];
    for(const i of[0,1,2,0,2,3])v(q[i][0],q[i][1],q[i][2],col,1,l)}acc+=L}}
 const X=ROOM.x,H=ROOM.h,Z=ROOM.back;
 box([0,-.1,-4],[X+.2,.1,8.2],0,2.2,[1.05,1,.94]);
 box([X+.15,H/2,-4],[.15,H/2,8.2],1,1.3);box([0,H/2,Z-.15],[X+.2,H/2,.15],1,1.3,[.9,.88,.86]);
 /* sol duvar ve pencereler */
 const wz=[-.9,-4.3,-7.7,-11.1].map(z=>z+.55),y0=1.35,y1=3.35;
 box([-X-.15,y0/2,-4],[.15,y0/2,8.2],1,1.3);box([-X-.15,(y1+H)/2,-4],[.15,(H-y1)/2,8.2],1,1.3);
 [[4.2,wz[0]+1.1],...[0,1,2].map(i=>[wz[i]-1.1,wz[i+1]+1.1]),[wz[3]-1.1,-12.2]].forEach(([a,b])=>a>b&&box([-X-.15,(y0+y1)/2,(a+b)/2],[.15,(y1-y0)/2,(a-b)/2],1,1.3));
 for(const z of wz){box([-X-.05,y0+.02,z],[.22,.03,1.12],0,1,[.9,.9,.85]);
  for(let i=-2;i<=2;i++)if(!(z==wz[1]&&i==1))box([-X-.12,(y0+y1)/2,z+i*.55],[.02,(y1-y0)/2,.016],3,.5,[.35,.33,.3]);
  for(let i=1;i<4;i++)box([-X-.12,y0+(y1-y0)*i/4,z],[.018,.014,1.1],3,.5,[.35,.33,.3])}
 /* çatı, makaslar, borular */
 box([0,H+.06,-4],[X+.3,.06,8.2],2,1.4,[.42,.40,.38]);
 for(let z=1;z>Z;z-=2.4){box([0,H-.14,z],[X,.11,.06],3,.8,[.5,.44,.4]);box([0,H-.42,z],[X,.03,.04],3,.8,[.5,.44,.4]);for(let i=-3;i<3;i++)box([i+.5,H-.3,z],[.32,.016,.02],3,.8,[.5,.44,.4],{rz:i%2?.45:-.45})}
 lathe([X-.18,3.5,-12],[[.05,0],[.05,0]],3,1,[1,1,1]);
 for(const y of[3.55,3.72])box([X-.12,y,-4],[.045,.045,8],3,.7,[.75,.62,.5]);
 /* masa: variller üstünde kalas */
 const T=TABLE,cz=(T.z0+T.z1)/2;box([0,T.y-T.t/2,cz-.093],[.95,T.t/2,.085],2,.36,[1.05,1,.95]);box([.01,T.y-T.t/2,cz+.09],[.94,T.t/2,.088],2,.36,[.92,.9,.88]);
 addCol({c:[0,T.y-T.t/2,cz],h:[.95,T.t/2,.18],mat:'wood'});
 const drum=(x,y,z,c)=>{addCol({c:[x,y+.4725,z],r:.292,hy:.4725,mat:'metal'});const p=[[0,0],[.285,0],[.292,.01]];for(let i=0;i<=24;i++){const h=.02+i/24*.89;p.push([.283+.011*Math.max(Math.exp(-(((h-.31)/.016)**2)),Math.exp(-(((h-.62)/.016)**2))),h])}p.push([.292,.92],[.292,.945],[.278,.945],[.274,.925],[0,.925]);lathe([x,y,z],p,3,1.1,c,36)};
 drum(-.62,0,cz,[.62,.20,.13]);drum(.62,0,cz,[.20,.34,.42]);drum(2.75,0,-5.2,[.55,.46,.2]);drum(2.95,0,-6.1,[.2,.34,.42]);
 /* atış hedefleri */
 [[-1.7,-9.2,.12],[.15,-10.2,-.04],[1.9,-9.0,-.15]].forEach(([x,z,r],bi)=>{addCol({c:[x,1.35,z],h:[.42,.55,.02],ry:r,mat:'wood',board:bi+1});box([x,1.35,z],[.42,.55,.018],2,.9,[.9,.86,.8],{ry:r});box([x,1.38,z+.022],[.31,.38,.002],4,1,[1,1,1],{ry:r,fit:1});for(const s of[-1,1])box([x+s*.32*Math.cos(r),.8,z-.04-s*.32*Math.sin(r)],[.035,.8,.025],2,.6,[.75,.7,.65],{ry:r})});
 /* lastikler, kum torbaları, sandıklar */
 const tire=(x,y,z)=>{addCol({c:[x,y+.1,z],r:.325,hy:.1,mat:'rubber'});const p=[];for(let i=0;i<=14;i++){const a=i/14*6.2832-1.57;p.push([.24+Math.cos(a)*.085*(Math.cos(a)>.5?1.05:1),.1+Math.sin(a)*.1])}lathe([x,y,z],p,0,.7,[.16,.16,.17],30)};
 tire(-2.7,0,-4.9);tire(-2.66,.2,-4.93);tire(-2.72,.4,-4.88);tire(2.6,0,-3.3);tire(2.63,.2,-3.32);
 addCol({c:[0,.43,-11.4],h:[3.4,.43,.24],mat:'soft'});
 for(let r=0;r<4;r++)for(let i=0;i<12;i++){const x=-3.1+i*.56+(r%2)*.28,q=[];if(x>3.3)continue;for(let k=0;k<=10;k++){const a=k/10*3.1416;q.push([Math.sin(a)**.6*.135,-Math.cos(a)*.29])}lathe([x,.12+r*.2,-11.4+R()*.08],q,5,.3,[.85+R()*.25,.85+R()*.2,.82],14,1)}
 const crateGeo=(x,y,z,s,ry)=>{box([x,y+s,z],[s*.94,s*.94,s*.94],2,.7,[.62,.58,.54],{ry});const c=Math.cos(ry),n=Math.sin(ry);for(const a of[-1,1])for(const b of[-1,1]){const px=a*s*.9,pz=b*s*.9;box([x+px*c+pz*n,y+s,z-px*n+pz*c],[s*.11,s,s*.11],2,.6,[.9,.86,.8],{ry});box([x+pz*n,y+s+a*s*.9,z+pz*c],[s,s*.1,s*.11],2,.6,[.95,.9,.84],{ry})}};
 const crate=(x,y,z,s,ry)=>{addCol({c:[x,y+s,z],h:[s,s,s],ry,mat:'wood'});crateGeo(x,y,z,s,ry)};
 crate(2.55,0,-8,.36,.3);crate(2.7,.72,-8.05,.27,-.2);crate(-2.75,0,-7.2,.33,-.25);crate(1.9,0,-8.7,.28,.6);
 /* asılı lambalar */
 const main=A;A=[];
 box([0,-.58,0],[.005,.58,.005],3,1,[.1,.1,.1]);lathe([0,-1.34,0],[[.20,0],[.185,.03],[.11,.11],[.04,.15],[.035,.2],[0,.2]],3,.5,[.28,.40,.34],26);lathe([0,-1.335,0],[[0,.2],[.03,.15],[.105,.11],[.18,.03],[.196,0]],3,.5,[.6,.6,.55],26);
 const bulb=[];for(let i=0;i<=8;i++){const a=i/8*3.1416;bulb.push([Math.sin(a)*.036,-Math.cos(a)*.044])}lathe([0,-1.262,0],bulb,10,1,[1,1,1],16);
 const lampMesh=R3D.mesh(new Float32Array(A),[3,3,2,4,1]);A=[];
 /* bölüm eşyaları: birim sandık ve tavandan asılı platform */
 crateGeo(0,-1,0,1,0);for(let i=0;i<A.length;i+=13){A[i+6]*=.35;A[i+7]*=.35}const crateMesh=R3D.mesh(new Float32Array(A),[3,3,2,4,1]);A=[];
 box([0,-.02,0],[.17,.02,.11],2,.4,[.95,.85,.7]);for(const x of[-.15,.15]){box([x,1.7,0],[.005,1.7,.005],3,.4,[.35,.33,.32]);box([x,-.02,0],[.012,.026,.115],3,.4,[.5,.5,.5])}const platMesh=R3D.mesh(new Float32Array(A),[3,3,2,4,1]);A=main;
 const lamps=[[.56,-6.3],[-1.0,-7.4],[1.2,-7.6]].map(([x,z])=>{const l={o:[x,4.2,z],th:[0,0],om:[0,0],col:{c:[x,2.95,z],r:.15,hy:.09,mat:'metal'}};l.col.lamp=l;addCol(l.col);return l});
 /* moloz */
 for(let i=0;i<150;i++){const e=R()<.6,s=.008+R()*R()*.05,x=e?(R()<.5?-1:1)*(2+R()*1.4):R()*6-3,z=1-R()*12.5;box([x,s*.5,z],[s*(1+R()),s*.6,s],R()<.6?0:1,.6,[.8,.75,.7],{ry:R()*6,rx:R()*.5,rz:R()*.5})}
 for(let i=0;i<9;i++)box([R()*5-2.5,.015,-1.5-R()*9],[.045,.011,.3+R()*.45],2,.6,[.75,.7,.62],{ry:R()*6});
 const shadowN=A.length/13;
 quad([[-X-1.6,-.5,-14],[-X-1.6,-.5,5],[-X-1.6,6,5],[-X-1.6,6,-14]].reverse(),[1,0,0],[[0,0],[0,0],[0,0],[0,0]],[1,1,1],1,9);
 quad([[-X-1.6,-.5,-14],[-X-1.6,-.5,5],[-X-1.6,6,5],[-X-1.6,6,-14]],[1,0,0],[[0,0],[0,0],[0,0],[0,0]],[1,1,1],1,9);
 return{m:R3D.mesh(new Float32Array(A),[3,3,2,4,1]),shadowN,lampMesh,lamps,crateMesh,platMesh};
}
function buildBottle(){const A=[],S=44,p=PROFILE,nr=p.map((_,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[1]-a[1])/l,-(b[0]-a[0])/l]});
 const v=(i,k)=>{const t=-k/S*6.28319;A.push(Math.cos(t)*p[i][0],p[i][1],Math.sin(t)*p[i][0],Math.cos(t)*nr[i][0],nr[i][1],Math.sin(t)*nr[i][0])};
 for(let i=1;i<p.length;i++)for(let k=0;k<S;k++){v(i-1,k);v(i-1,k+1);v(i,k+1);v(i-1,k);v(i,k+1);v(i,k)}
 for(let k=0;k<S;k++){for(const q of[k+1,k,-1]){const t=-q/S*6.28319;A.push(q<0?0:Math.cos(t)*.034,q<0?.008:.0,q<0?0:Math.sin(t)*.034,0,-1,0)}}
 return R3D.mesh(new Float32Array(A),[3,3])}
function buildCard(){ /* yuvarlak köşeli, kalınlıklı kart */
 const A=[],w=CARD.w/2,h=CARD.h/2,r=.0034,t=.00022,O=[];
 for(const[cx,cy,a0]of[[w-r,h-r,0],[-w+r,h-r,1],[-w+r,-h+r,2],[w-r,-h+r,3]])for(let k=0;k<=6;k++){const a=(a0+k/6)*Math.PI/2;O.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
 const E=[];O.forEach((a,i)=>{const b=O[(i+1)%O.length],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.009));for(let k=0;k<n;k++)E.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)])});
 const K=6,v=(p,s)=>A.push(p[0],p[1],s*t,0,0,s,s>0?p[0]/(2*w)+.5:.5-p[0]/(2*w),p[1]/(2*h)+.5,s>0?0:1);
 for(let i=0;i<E.length;i++){const a=E[i],b=E[(i+1)%E.length],m=(p,k)=>[p[0]*k/K,p[1]*k/K];
  for(let k=0;k<K;k++)for(const s of[1,-1]){v(m(a,k),s);v(m(a,k+1),s);v(m(b,k+1),s);v(m(a,k),s);v(m(b,k+1),s);v(m(b,k),s)}
  const n=V.norm([b[1]-a[1],a[0]-b[0],0]);for(const[p,s]of[[a,-1],[b,-1],[b,1],[a,-1],[b,1],[a,1]])A.push(p[0],p[1],s*t,...n,0,0,2)}
 return R3D.mesh(new Float32Array(A),[3,3,3])}
function buildSleeve(){const A=[],S=48,K=34,P=(i,k)=>{const y=mix(-3.6,-24,i/K),t=k/S*6.28319,f=Math.sin(y*1.5+Math.sin(t*2+1)*1.4)*.16+Math.sin(y*3.1+t*3)*.06,cuff=i<2?-.35+.2*i:0,r=2.75+(-3.6-y)*.085+(Math.abs(y+6.6)<.7||Math.abs(y+10.4)<.7?.10:0)+f*sstep(0,3,-3.6-y)+cuff;return[Math.cos(t)*r*1.22,y,Math.sin(t)*r]};
 const N=(i,k)=>{const a=V.sub(P(i+.3,k),P(i-.3,k)),b=V.sub(P(i,k+.3),P(i,k-.3));return V.norm(V.cross(a,b))};
 const v=(i,k)=>{let n=N(i,k);if(n[0]*P(i,k)[0]+n[2]*P(i,k)[2]<0)n=V.mul(n,-1);A.push(...P(i,k),...n,1,0,0,0,0,0,0,0,mix(.6,1,sstep(0,4,i)))};
 for(let i=0;i<K;i++)for(let k=0;k<S;k++){v(i,k);v(i,k+1);v(i+1,k+1);v(i,k);v(i+1,k+1);v(i+1,k)}
 return R3D.mesh(new Float32Array(A),[3,3,4,4,1])}

/* aynı kutu ve dönel cisim araçları, başka haritalar ve nesneler için */
function geoKit(seed=1){
 let A=[];const R=rng(seed);
 let X=null,XR=0;const v=(p,n,u,c,ao,l)=>{if(X){p=M.pt(X,p);n=M.dir(X,n)}A.push(...p,...n,...u,...c,ao,l)};
 const quad=(P,n,U,c,ao,l)=>{for(const i of[0,1,2,0,2,3])v(P[i],n,U[i],c,ao,l)};
 /* kutu: merkez, yarı boy, malzeme, ölçek(m), renk, y dönüşü, eğim */
 function box(c,h,l,sc,col=[1,1,1],o={}){
  const m=M.mul(M.tr(c),M.mul(M.axis([0,1,0],o.ry||0),M.mul(M.axis([1,0,0],o.rx||0),M.axis([0,0,1],o.rz||0)))),of=[R(),R()];
  for(let a=0;a<3;a++)for(const s of[1,-1]){const b=(a+1)%3,d=(a+2)%3,P=[],U=[];for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[a]=s*h[a];p[b]=i*h[b]*s;p[d]=j*h[d];P.push(M.pt(m,p));
    /* ahşapta lif, en uzun eksen boyunca */
    let uu=p[b],vv=p[d];const long=h.indexOf(Math.max(...h));if(l==2||l==21){if(b==long)[uu,vv]=[vv,uu]}else if(a==0)[uu,vv]=[vv,uu];
    U.push(o.fit?[(i*s*(a==2?1:0)+1)/2,(j+1)/2]:[uu/sc+of[0],vv/sc+of[1]])}
   if(o.fit&&a==2)P.forEach((_,k)=>{const[i,j]=[[-1,-1],[1,-1],[1,1],[-1,1]][k];U[k]=[(i*s+1)/2,(j+1)/2]});
   const n=[0,0,0];n[a]=s;quad(P,M.dir(m,n),U,col,o.ao??1,l)}}
 /* dönel cisim */
 function lathe(c,prof,l,sc,col,seg=28,lie){const P=(r,y,t)=>lie?[c[0]+y,c[1]+Math.cos(t)*r,c[2]+Math.sin(t)*r]:[c[0]+Math.cos(t)*r,c[1]+y,c[2]-Math.sin(t)*r];
  let acc=0;for(let i=1;i<prof.length;i++){const[a,b]=[prof[i-1],prof[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-6)continue;const nr=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L;
   for(let k=0;k<seg;k++){const t=k/seg*6.2832,u=(k+1)/seg*6.2832,n=x=>lie?[ny,Math.cos(x)*nr,Math.sin(x)*nr]:[Math.cos(x)*nr,ny,-Math.sin(x)*nr],q=[[P(a[0],a[1],t),n(t),[t*.3/sc,acc/sc]],[P(a[0],a[1],u),n(u),[u*.3/sc,acc/sc]],[P(b[0],b[1],u),n(u),[u*.3/sc,(acc+L)/sc]],[P(b[0],b[1],t),n(t),[t*.3/sc,(acc+L)/sc]]];
    for(const i of[0,1,2,0,2,3])v(q[i][0],q[i][1],q[i][2],col,1,l)}acc+=L}}
 /* grup dönüşümü: at(x,z,açı,fn) içindeki her şey ve engeller birlikte taşınır */
 const at=(x,z,ry,fn,y=0)=>{const o=X,r=XR,m=M.mul(M.tr([x,y,z]),M.axis([0,1,0],ry));X=o?M.mul(o,m):m;XR=r+ry;fn();X=o;XR=r};
 const col=o=>addCol(X?{...o,c:M.pt(X,o.c),ry:(o.ry||0)+XR}:o);
 /* elips kesitli tüp: rings=[y,rx,rz,z kayması], kıvrımlı kumaş için fold */
 function tube(c,rings,l,sc,cl,o={}){const S=o.seg||18,nf=o.nf||0,am=o.fold||0,P=(i,k)=>{const q=rings[i],t=k/S*6.28319,w=1+am*Math.sin(t*nf+i*.7)*(q[4]??i/(rings.length-1));return[c[0]+Math.cos(t)*q[1]*w,c[1]+q[0],c[2]+(q[3]||0)+Math.sin(t)*q[2]*w]};
  const N=(i,k)=>{const a=V.sub(P(Math.min(i+1,rings.length-1),k),P(Math.max(0,i-1),k)),b=V.sub(P(i,k+.4),P(i,k-.4));let n=V.norm(V.cross(a,b));const q=P(i,k);if((q[0]-c[0])*n[0]+(q[2]-c[2]-(rings[i][3]||0))*n[2]<0)n=V.mul(n,-1);return n};
  const up=rings[1][0]>rings[0][0];for(let i=1;i<rings.length;i++)for(let k=0;k<S;k++){const q=[[i-1,k],[i-1,k+1],[i,k+1],[i,k]].map(([a,b])=>[P(a,b),N(a,b),[b/S*3*rings[a][1]/sc*2,rings[a][0]/sc]]);for(const j of up?[0,2,1,0,3,2]:[0,1,2,0,2,3])v(q[j][0],q[j][1],q[j][2],cl,o.ao??1,l)}}
 const poly=(pts,z,cl,l=11,ao=1)=>{for(let i=1;i<pts.length-1;i++)for(const q of[pts[0],pts[i],pts[i+1]])v([q[0],q[1],z],[0,0,1],[0,0],cl,ao,l)};
 return{box,lathe,quad,tube,poly,at,col,v,R,take(hucre,ag,tut){const V0=tut?new Float32Array(A):null;let par=null;const cg=ag?AG.kur(A):null;if(hucre){/* büyük dünya ağı küçük bölgelere ayrılır: görünmeyen bölge çizilmez, yakındakiler önce çizilir */const G=new Map(),T=39;for(let i=0;i<A.length;i+=T){const k=Math.floor((A[i]+A[i+13]+A[i+26])/3/hucre)+','+Math.floor((A[i+2]+A[i+15]+A[i+28])/3/hucre);let g=G.get(k);if(!g)G.set(k,g=[]);g.push(i)}const D=new Float32Array(A.length);let o=0;par=[];for(const g of G.values()){const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],i0=o/13;for(const i of g){for(let j=0;j<T;j++)D[o+j]=A[i+j];for(let v=0;v<T;v+=13)for(let a=0;a<3;a++){const x=A[i+v+a];if(x<lo[a])lo[a]=x;if(x>hi[a])hi[a]=x}o+=T}const c=lo.map((x,a)=>(x+hi[a])/2);par.push({i0,n:o/13-i0,c,r:Math.hypot(hi[0]-c[0],hi[1]-c[1],hi[2]-c[2])+.35,z:0})}A=D}
  const m=R3D.mesh(A instanceof Float32Array?A:new Float32Array(A),[3,3,2,4,1]);m.par=par;if(V0)m.veri=V0;const n=A.length/13;A=[];return{m,n,cg}},count:()=>A.length/13};
}
