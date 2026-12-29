/* ---------- ÇİZİM: parmağın ekrandaki çizgisini temizler ve dünya yoluna çevirir. Dokunma olaylarını ui.js, uçuşu yolucus.js yapar ---------- */
const CIZIM=(()=>{
 /* çizginin ucu parmağın biraz üstünde ilerler: parmak hedefi örtmez. Kaldırma, karttan uzaklaştıkça artar */
 const uc=(Y,H,dok)=>{const a=Y[0],k=dok?H*.050:0;return Y.map(q=>[q.x,q.y-k*Math.min(1,Math.hypot(q.x-a.x,q.y-a.y)/(H*.16))])};
 /* titreme temizliği: eşit aralıklı örnekle, uçları koruyarak yumuşat */
 function sade(Y,ad=7){const R=[Y[0].slice()];let a=Y[0],kal=ad;for(let i=1;i<Y.length;){const dx=Y[i][0]-a[0],dy=Y[i][1]-a[1],l=Math.hypot(dx,dy);if(l<kal){kal-=l;a=Y[i++]}else{a=[a[0]+dx/l*kal,a[1]+dy/l*kal];R.push(a);kal=ad}}
  const s=Y[Y.length-1];if(Math.hypot(s[0]-R[R.length-1][0],s[1]-R[R.length-1][1])>1)R.push(s.slice());let P=R;for(let it=0;it<4;it++)P=P.map((p,i)=>i&&i<P.length-1?[p[0]*.5+(P[i-1][0]+P[i+1][0])*.25,p[1]*.5+(P[i-1][1]+P[i+1][1])*.25]:p);return P}
 const boy=Y=>{let l=0;for(let i=1;i<Y.length;i++)l+=Math.hypot(Y[i][0]-Y[i-1][0],Y[i][1]-Y[i-1][1]);return l};
 /* Y: ekran çizgisi (karttan uca), p: kartın elden çıkacağı yer, q: varış, cam/fov/W/H: kamera, pr: dünya->ekran
    Kartın düz uçuşu ekranda referans bir çizgi bırakır. Çizilen çizginin ondan her derinlikteki sapması dünyaya taşınır:
    oyuncu yolu engelin neresinden geçirirse kart da ekranda oradan geçer. */
 function dunya({Y,p,q,cam,fov,H,pr}){
  /* örnekler ekranda da dünyada da eşit sıklıkta: ele yakın kısım ekranda uzun, dünyada kısadır */
  const T=V.len(V.sub(q,p))/15.5,R=[],S=[],ek=u=>{const w=KAVIS.yer(p,q,0,T,u);R.push(w);S.push(pr(w))};let u=0;ek(0);const top=Math.hypot(pr(q)[0]-S[0][0],pr(q)[1]-S[0][1])*.028+1;while(u<1){let d=.03,w;for(let i=0;i<7;i++){w=pr(KAVIS.yer(p,q,0,T,Math.min(1,u+d)));const c=S[S.length-1];if(Math.hypot(w[0]-c[0],w[1]-c[1])<=top)break;d*=.55}u=u+d>.995?1:u+d;ek(u)}
  const N=R.length-1;
  const a=S[0],b=S[N],cx=b[0]-a[0],cy=b[1]-a[1],cc=cx*cx+cy*cy||1,ug=Y[Y.length-1],kx=b[0]-ug[0],ky=b[1]-ug[1],bx=a[0]-Y[0][0],by=a[1]-Y[0][1],il=(x,y)=>((x-a[0])*cx+(y-a[1])*cy)/cc;
  /* uçları oturt: çizgi karttan çıkar, hedefe varır. Geri giden parçalar atlanır */
  const C=[],n=Y.length-1;let son=-1e9;Y.forEach((s,i)=>{const t=i/n,x=s[0]+bx*(1-t)*(1-t)+kx*t*t,y=s[1]+by*(1-t)*(1-t)+ky*t*t,h=il(x,y);if(h>son+.002){C.push([h,x,y]);son=h}});
  const al=h=>{if(h<=C[0][0])return C[0];for(let i=1;i<C.length;i++)if(h<=C[i][0]){const A=C[i-1],B=C[i],f=(h-A[0])/(B[0]-A[0]);return[h,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f]}return C[C.length-1]};
  const X=[cam[0],cam[1],cam[2]],U=[cam[4],cam[5],cam[6]],F=[-cam[8],-cam[9],-cam[10]],o=[cam[12],cam[13],cam[14]],tt=2*Math.tan(fov/2)/H;let h0=-1e9,O=S.map((s,i)=>{h0=Math.max(h0,il(s[0],s[1]));const c=al(h0),z=Math.max(.2,V.dot(V.sub(R[i],o),F))*tt;return[(c[1]-s[0])*z,-(c[2]-s[1])*z]});
  O[0]=O[N]=[0,0];for(let it=0;it<3;it++)O=O.map((v,i)=>i&&i<N?[0,1].map(j=>v[j]*.5+(O[i-1][j]+O[i+1][j])*.25):v);
  return R.map((w,i)=>{const[x,y]=O[i],r=V.mad(V.mad(w,X,clamp(x,-2.2,2.2)),U,clamp(y,-.9,1.4));r[1]=Math.max(.14,r[1]);return r})}
 /* çizginin düz çizgiden en büyük sapması (piksel, sağ artı): oyuncu hangi yandan geçmek istiyor */
 const yan=Y=>{const a=Y[0],b=Y[Y.length-1],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;let m=0;for(const q of Y){const d=((q[1]-a[1])*x-(q[0]-a[0])*y)/l;if(Math.abs(d)>Math.abs(m))m=d}return m};
 return{uc,sade,boy,yan,dunya}})();
