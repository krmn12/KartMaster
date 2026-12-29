/* ---------- ÇİZİM: parmağın ekrandaki çizgisini temizler ve dünya yoluna çevirir. Dokunma olaylarını ui.js, uçuşu yolucus.js yapar ----------
   Buradaki her işlev bozuk ya da eksik veride null döner; NaN üretmez. */
const CIZIM=(()=>{
 const iyi=q=>q&&isFinite(q[0])&&isFinite(q[1]);
 /* çizginin ucu parmağın biraz üstünde ilerler: parmak hedefi örtmez. Kaldırma, karttan uzaklaştıkça artar */
 const uc=(Y,H,dok)=>{const Z=(Y||[]).filter(q=>q&&isFinite(q.x)&&isFinite(q.y));if(Z.length<2)return null;const a=Z[0],k=dok?H*.050:0;return Z.map(q=>[q.x,q.y-k*Math.min(1,Math.hypot(q.x-a.x,q.y-a.y)/(H*.16))])};
 /* çizgiyi görünen karta bağlar: başlangıç farkı ilk parçada yumuşakça erir */
 function bagla(Y,k,H){const a=Y[0],dx=k[0]-a[0],dy=k[1]-a[1];if(Math.hypot(dx,dy)>H*.17)return[k.slice(0,2),...Y];const M=H*.15;let l=0;return Y.map((q,i)=>{if(i)l+=Math.hypot(q[0]-Y[i-1][0],q[1]-Y[i-1][1]);const t=Math.min(1,l/M),w=1-t*t*(3-2*t);return[q[0]+dx*w,q[1]+dy*w]})}
 /* titreme temizliği: eşit aralıklı örnekle, uçları koruyarak hafif yumuşat. Köşeler belirgin kalır */
 function sade(Y,ad=6){Y=(Y||[]).filter(iyi);if(Y.length<2)return null;const R=[Y[0].slice()];let a=Y[0],kal=ad;for(let i=1;i<Y.length&&R.length<900;){const dx=Y[i][0]-a[0],dy=Y[i][1]-a[1],l=Math.hypot(dx,dy);if(l<kal){kal-=l;a=Y[i++]}else{a=[a[0]+dx/l*kal,a[1]+dy/l*kal];R.push(a);kal=ad}}
  const s=Y[Y.length-1];if(Math.hypot(s[0]-R[R.length-1][0],s[1]-R[R.length-1][1])>1)R.push(s.slice());let P=R;for(let it=0;it<2;it++)P=P.map((p,i)=>i&&i<P.length-1?[p[0]*.5+(P[i-1][0]+P[i+1][0])*.25,p[1]*.5+(P[i-1][1]+P[i+1][1])*.25]:p);return P}
 /* çizginin düz çizgiden en büyük sapması (piksel, sağ artı): oyuncu hangi yandan geçmek istiyor */
 const yan=Y=>{const a=Y[0],b=Y[Y.length-1],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;let m=0;for(const q of Y){const d=((q[1]-a[1])*x-(q[0]-a[0])*y)/l;if(Math.abs(d)>Math.abs(m))m=d}return m};
 /* çizginin y yüksekliğini ilk kestiği yer: kart elden orada çıkar. Çizgiyi ikiye böler: [el ile gidilen kısım, uçulan kısım] */
 function bol(Y,y){for(let i=1;i<Y.length;i++)if(Y[i][1]<=y){const a=Y[i-1],b=Y[i],f=a[1]==b[1]?1:Math.max(0,Math.min(1,(a[1]-y)/(a[1]-b[1]))),q=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];return[[...Y.slice(0,i),q],[q,...Y.slice(i)]]}return null}
 /* Y: uçulan ekran çizgisi (çıkıştan uca), p: çıkış (ekranda Y[0]'a düşer), q: varış, cam/fov/H: kamera, pr: dünya->ekran
    Kartın düz uçuşu ekranda referans bir çizgi bırakır. Çizilen çizginin ondan her derinlikteki sapması dünyaya taşınır:
    oyuncu yolu engelin neresinden geçirirse kart da ekranda oradan geçer. */
 function dunya({Y,p,q,cam,fov,H,pr}){
  if(!Y||Y.length<2||![...p,...q,fov,H].every(isFinite)||!Y.every(iyi)||V.len(V.sub(q,p))<.4)return null;
  /* örnekler ekranda da dünyada da eşit sıklıkta: ele yakın kısım ekranda uzun, dünyada kısadır */
  const T=V.len(V.sub(q,p))/15.5,R=[],S=[],ek=u=>{const w=KAVIS.yer(p,q,0,T,u),s=pr(w);if(!iyi(s))return 0;R.push(w);S.push(s);return 1},s0=pr(p),s1=pr(q);if(!iyi(s0)||!iyi(s1))return null;let u=0;ek(0);const top=Math.hypot(s1[0]-s0[0],s1[1]-s0[1])*.018+1;while(u<1&&R.length<200){let d=.025;for(let i=0;i<8;i++){const w=pr(KAVIS.yer(p,q,0,T,Math.min(1,u+d))),c=S[S.length-1];if(iyi(w)&&Math.hypot(w[0]-c[0],w[1]-c[1])<=top)break;d*=.6}u=u+d>.995?1:u+d;ek(u)}
  const N=R.length-1;if(N<3)return null;
  const a=S[0],b=S[N];if(Math.hypot(b[0]-a[0],b[1]-a[1])<20)return null;const ug=Y[Y.length-1],kx=b[0]-ug[0],ky=b[1]-ug[1],bx=a[0]-Y[0][0],by=a[1]-Y[0][1];
  /* çizgiyi eşit aralıklı M noktaya indir ve uçlarını oturt */
  let l=0;const A=[0];for(let i=1;i<Y.length;i++)A.push(l+=Math.hypot(Y[i][0]-Y[i-1][0],Y[i][1]-Y[i-1][1]));const M=Math.max(12,Math.min(110,Math.round(l/5))),C=[];let k=1;for(let m=0;m<=M;m++){const h=l*m/M;while(k<Y.length-1&&A[k]<h)k++;const f=(h-A[k-1])/((A[k]-A[k-1])||1),t=m/M,w=(1-t)*(1-t);C.push([Y[k-1][0]+(Y[k][0]-Y[k-1][0])*f+bx*w+kx*t*t,Y[k-1][1]+(Y[k][1]-Y[k-1][1])*f+by*w+ky*t*t])}
  /* DERİNLİK EŞLEŞTİRME: aynı derinlikte yana kayan kart ekranda yatay kayar. Her uçuş örneği, sırası bozulmadan, kendi yüksekliğindeki
     çizgi noktasıyla eşlenir; yüksekliğin değişmediği yerde (hedefe yandan dönüş) çizgi uçuşa eşit dağıtılır. En ucuz eşleme dinamik programla bulunur */
  const ad=l/M,G=Math.min(M,Math.max(6,Math.ceil(M/N*5))),I=new Int16Array((N+1)*(M+1)),D0=new Float64Array(M+1).fill(1e12);let P0=D0;P0[0]=0;const us=[0];for(let i=1;i<=N;i++)us.push(us[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][2]-R[i-1][2]));const du=us[N]/N;
  for(let i=1;i<=N;i++){const Q=new Float64Array(M+1).fill(1e12),pn=.016*ad*ad*Math.min(4,Math.max(.25,du/((us[i]-us[i-1])||du)));for(let m=0;m<=M;m++){const dy=(C[m][1]-S[i][1])/4,mal=Math.min(400,dy*dy);let e=1e12,n=0;for(let g=0;g<=G&&g<=m;g++){const v=P0[m-g]+pn*g*g;if(v<e){e=v;n=g}}Q[m]=e+mal;I[i*(M+1)+m]=n}P0=Q}
  if(!(P0[M]<1e11))return null;const J=new Float64Array(N+1);let m=M;for(let i=N;i>0;i--){J[i]=m;m-=I[i*(M+1)+m]}for(let it=0;it<3;it++)for(let i=1;i<N;i++)J[i]=J[i]*.5+(J[i-1]+J[i+1])*.25;
  const al=x=>{const i=Math.min(M-1,x|0),f=x-i;return[C[i][0]+(C[i+1][0]-C[i][0])*f,C[i][1]+(C[i+1][1]-C[i][1])*f]};
  const X=[cam[0],cam[1],cam[2]],U=[cam[4],cam[5],cam[6]],F=[-cam[8],-cam[9],-cam[10]],o=[cam[12],cam[13],cam[14]],tt=2*Math.tan(fov/2)/H;let O=S.map((s,i)=>{const c=al(J[i]),z=Math.max(.2,V.dot(V.sub(R[i],o),F))*tt;return[(c[0]-s[0])*z,-(c[1]-s[1])*z]});
  O[0]=O[N]=[0,0];O=O.map((v,i)=>i&&i<N?[0,1].map(j=>v[j]*.5+(O[i-1][j]+O[i+1][j])*.25):v);
  const W=R.map((w,i)=>{const[x,y]=O[i],r=V.mad(V.mad(w,X,clamp(x,-2.2,2.2)),U,clamp(y,-.9,1.4));r[1]=Math.max(.14,r[1]);return r});return W.every(w=>w.every(isFinite))?W:null}
 return{uc,bagla,sade,yan,bol,dunya}})();
