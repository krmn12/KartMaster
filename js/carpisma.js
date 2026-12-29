/* ---------- GÖRÜNEN YÜZEYLERLE ÇARPIŞMA ----------
   Sahnenin çizilen üçgenleri uzay ızgarasına dizilir; kartın her adımda aldığı yol bu üçgenlerle kesiştirilir.
   Böylece ekranda duvar, taş, çatı ya da korkuluk olarak görünen hiçbir şeyin içinden kart geçmez.
   Çim, yaprak, su, gök ve yer işaretleri çarpışmaya girmez. */
const AG=(()=>{const HC=.6,MAT_=l=>l==2||l==21||l==11?'wood':l==3||l==28?'metal':l==5||l==23?'soft':'stone';let A=null;
 const anah=(x,y,z)=>(x+400)*640000+(y+400)*800+(z+400);
 /* D: 13'lü köşe dizisi (konum 3, normal 3, doku 2, renk 4, katman 1) */
 function kur(D){const P=[],N=[],L=[],G=new Map();
  for(let i=0;i<D.length;i+=39){const l=Math.round(D[i+12]);if(l>=12&&l<=14||D[i+12]>16.5&&l<20)continue;const a=[D[i],D[i+1],D[i+2]],b=[D[i+13],D[i+14],D[i+15]],c=[D[i+26],D[i+27],D[i+28]];
   if(Math.max(a[1],b[1],c[1])<.05||Math.min(a[1],b[1],c[1])>14||Math.abs(a[0])>32||a[2]<-60||a[2]>32)continue;
   const e=V.sub(b,a),f=V.sub(c,a),m=V.cross(e,f),s=V.len(m);if(s<1e-7)continue;const n=V.mul(m,1/s),u=Math.max(V.len(e),V.len(f),V.len(V.sub(c,b))),dn=Math.abs(n[0]*D[i+3]+n[1]*D[i+4]+n[2]*D[i+5]);
   /* yaprak ve çim: küçük, ışığı yüzeyine uymayan tek üçgenler */if((l==5||l==11)&&(u<.13||dn<.72&&u<1.7))continue;
   const j=L.length;P.push(...a,...e,...f);N.push(...n);L.push(l);const lo=[0,1,2].map(k=>Math.floor(Math.min(a[k],b[k],c[k])/HC-1e-6)),hi=[0,1,2].map(k=>Math.floor(Math.max(a[k],b[k],c[k])/HC+1e-6)),d0=V.dot(n,a),cok=(hi[0]-lo[0])*(hi[1]-lo[1]+1)*(hi[2]-lo[2]+1)>3;
   for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++)for(let z=lo[2];z<=hi[2];z++){if(cok&&Math.abs(n[0]*(x+.5)*HC+n[1]*(y+.5)*HC+n[2]*(z+.5)*HC-d0)>HC*.88)continue;const k=anah(x,y,z),g=G.get(k);g?g.push(j):G.set(k,[j])}}
  return{P:new Float32Array(P),N:new Float32Array(N),L:new Uint8Array(L),G}}
 /* o noktasından u yönünde en çok mx kadar ilk yüzey: {t, n (gelen tarafa bakar), mat} */
 function isin(o,u,mx){if(!A)return null;let x=Math.floor(o[0]/HC),y=Math.floor(o[1]/HC),z=Math.floor(o[2]/HC),en=mx,bj=-1;const sx=u[0]>0?1:-1,sy=u[1]>0?1:-1,sz=u[2]>0?1:-1,ix=1/Math.abs(u[0]||1e-12),iy=1/Math.abs(u[1]||1e-12),iz=1/Math.abs(u[2]||1e-12);
  let tx=(sx>0?(x+1)*HC-o[0]:o[0]-x*HC)*ix,ty=(sy>0?(y+1)*HC-o[1]:o[1]-y*HC)*iy,tz=(sz>0?(z+1)*HC-o[2]:o[2]-z*HC)*iz;const P=A.P;
  for(let ad=0;ad<200;ad++){const g=A.G.get(anah(x,y,z));if(g)for(const j of g){const q=j*9,ex=P[q+3],ey=P[q+4],ez=P[q+5],fx=P[q+6],fy=P[q+7],fz=P[q+8],px=u[1]*fz-u[2]*fy,py=u[2]*fx-u[0]*fz,pz=u[0]*fy-u[1]*fx,dt=ex*px+ey*py+ez*pz;if(dt>-1e-9&&dt<1e-9)continue;
     const iv=1/dt,rx=o[0]-P[q],ry=o[1]-P[q+1],rz=o[2]-P[q+2],a=(rx*px+ry*py+rz*pz)*iv;if(a<-1e-4||a>1.0001)continue;const wx=ry*ez-rz*ey,wy=rz*ex-rx*ez,wz=rx*ey-ry*ex,b=(u[0]*wx+u[1]*wy+u[2]*wz)*iv;if(b<-1e-4||a+b>1.0001)continue;const t=(fx*wx+fy*wy+fz*wz)*iv;if(t>=0&&t<en){en=t;bj=j}}
   const tn=Math.min(tx,ty,tz);if(tn>en||tn>mx)break;if(tn==tx){x+=sx;tx+=HC*ix}else if(tn==ty){y+=sy;ty+=HC*iy}else{z+=sz;tz+=HC*iz}}
  if(bj<0)return null;const N=A.N,q=bj*3,n=[N[q],N[q+1],N[q+2]],ters=V.dot(n,u)>0;return{t:en,n:ters?V.mul(n,-1):n,mat:MAT_(A.L[bj])}}
 return{kur,isin,tak(a){A=a||null},get acik(){return!!A},get say(){return A?A.L.length:0}}})();
/* elle tanımlı katıya (kutu, silindir) ilk değme: uzaklık kadar ilerleyerek bulunur, ince cisim atlanamaz */
function colSup(o,p,u,l,pay){let t=0;for(let i=0;i<24;i++){const q=V.mad(p,u,t),d=colDist(o,q)-pay;if(d<.0015){const n=colNormal(o,q);return i==0&&V.dot(n,u)>=0?null:{t,n}}t+=d;if(t>l)return null}return null}
/* bir adımda alınan yolda ilk katı yüzey */
function ilkYuzey(p,u,l,pay,L){let h=AG.isin(p,u,l+pay);if(h)h={t:Math.max(0,h.t-pay),n:h.n,mat:h.mat,at:V.mad(p,u,h.t)};for(const o of L){const q=colSup(o,p,u,l,pay);if(q&&(!h||q.t<h.t))h={t:q.t,n:q.n,mat:o.mat,at:V.mad(p,u,q.t+pay),obj:o}}return h}
