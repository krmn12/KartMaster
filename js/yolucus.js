/* ---------- YOL UÇUŞU: elle çizilmiş dünya yolunu izleyen kartın fiziği. Çizimden ve ekrandan bağımsızdır ----------
   Kart yola ışınlanmaz: yön değiştirmek için sınırlı bir yanal kuvveti vardır. Hız yola göre planlanır: kart virajdan önce
   yavaşlar, düzlükte toparlar. Böylece S ve zikzak çizgide savrulmaz. Dönemeyeceği köşeyi kendi yarıçapıyla yuvarlar.
   Önizleme de havadaki kart da aynı tabloyu ve aynı adımı kullanır. */
const YOL=(()=>{
 const DS=.04,KUVVET=300,KP=900,KD=60,EN_EGRI=6,EN_AZ=7,FREN=150,GAZ=80,SUR=.012;
 const sayi=p=>p&&isFinite(p[0])&&isFinite(p[1])&&isFinite(p[2]);
 const ornek=(P,ds)=>{const R=[P[0]];let i=1,a=P[0],kal=ds;while(i<P.length&&R.length<1200){const d=V.sub(P[i],a),l=V.len(d);if(l<kal){kal-=l;a=P[i++]}else{a=V.mad(a,d,kal/l);R.push(a);kal=ds}}return R};
 /* W: dünya noktaları (elden hedefe), v0: çıkış hızı. Geçersiz veride null döner, çağıran atışı iptal eder */
 function kur(W,v0=17){
  if(!Array.isArray(W)||!(v0>0))return null;const T0=[];for(const p of W)if(sayi(p)&&(!T0.length||V.len(V.sub(p,T0[T0.length-1]))>1e-4))T0.push(p);if(T0.length<2)return null;
  const h=.05,u0=T0[T0.length-1];let P=ornek(T0,h);if(P.length<4)return null;if(V.len(V.sub(P[P.length-1],u0))>h*.3)P.push(u0);else P[P.length-1]=u0;
  /* kartın hiç dönemeyeceği kadar keskin yerler yuvarlanır */
  for(let it=0;it<26;it++){let kes=0;const Q=P.slice();for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i+1],p=P[i],x=(a[0]+b[0])/2-p[0],y=(a[1]+b[1])/2-p[1],z=(a[2]+b[2])/2-p[2];if(it&&2*Math.sqrt(x*x+y*y+z*z)<=EN_EGRI*h*h)continue;const f=it?.8:.5;if(it)kes=1;Q[i]=[p[0]+x*f,p[1]+y*f,p[2]+z*f]}P=Q;if(it&&!kes)break}
  const N=P.length,son=V.norm(V.sub(P[N-1],P[Math.max(0,N-4)]));P.push(V.mad(P[N-1],son,.9));/* hedefin içine doğru biraz uzar */
  const R=ornek(P,DS),n=R.length;if(n<30)return null;const al=(A,i)=>A[i<0?0:i>n-1?n-1:i];
  const T=R.map((p,i)=>V.norm(V.sub(al(R,i+1),al(R,i-1)))),K0=T.map((t,i)=>{const a=Math.max(0,i-2),b=Math.min(n-1,i+2);return V.mul(V.sub(T[b],T[a]),1/((b-a)*DS))}),K=K0.map((k,i)=>V.mul(V.add(V.add(al(K0,i-1),k),al(K0,i+1)),1/3));
  const S=new Float64Array(n);for(let i=0;i<n;i++)S[i]=Math.max(EN_AZ,Math.min(v0*Math.exp(-SUR*i*DS),Math.sqrt(KUVVET*.8/Math.max(.01,V.len(K[i])))));
  for(let i=n-2;i>=0;i--)S[i]=Math.min(S[i],Math.sqrt(S[i+1]*S[i+1]+2*FREN*DS));for(let i=1;i<n;i++)S[i]=Math.min(S[i],Math.sqrt(S[i-1]*S[i-1]+2*GAZ*DS));
  const L=(n-1)*DS-.9;let sn=0;const Z=new Float64Array(n);for(let i=1;i<n;i++){Z[i]=sn+=2*DS/(S[i]+S[i-1])}const x=Math.max(0,Math.min(n-1,L/DS|0));
  return{P:R,T,K,S,Z,n,L,sure:Z[x]}}
 /* tek adım; c: {p, v, rota, ys (yolda alınan mesafe), of (sıyırma sonrası kayma)} */
 function adim(c,dt){const Y=c.rota,x=Math.min(Y.n-1.001,Math.max(0,c.ys/DS)),i=x|0,f=x-i,P=V.mix(Y.P[i],Y.P[i+1],f),T=V.norm(V.mix(Y.T[i],Y.T[i+1],f)),K=V.mix(Y.K[i],Y.K[i+1],f),h=Y.S[i]+(Y.S[i+1]-Y.S[i])*f;let sp=V.len(c.v);
  if(c.of){for(let j=0;j<3;j++)P[j]+=c.of[j];c.of=V.mul(c.of,1-2.5*dt)}
  const e=V.sub(P,c.p),et=V.dot(e,T),vt=V.dot(c.v,T);let a=V.add(V.mul(K,sp*sp),V.add(V.mul(V.mad(e,T,-et),KP),V.mul(V.mad(c.v,T,-vt),-KD)));const m=V.len(a);if(m>KUVVET)a=V.mul(a,KUVVET/m);
  sp+=clamp(h-sp,-FREN*1.2*dt,GAZ*1.2*dt);const v=V.mad(c.v,a,dt),l=V.len(v)||1,p=V.mad(c.p,V.mul(v,Math.max(3,sp)/l),dt);
  /* bozuk sayı hiçbir zaman fiziğe geçmez: kart son sağlam yerinden serbest uçar */if(!sayi(p)){c.rota=null;c.fal=0;if(!sayi(c.v))c.v=[0,0,-8];return}
  c.v=V.mul(v,Math.max(3,sp)/l);c.p=p;c.ys+=(vt-et*9)*dt;c.spin*=1-.10*dt;
  /* duruş için yanal ivme: kart döndüğü yana yatar */const g=Math.hypot(T[0],T[2])||1;c.fy=[-T[2]/g,0,T[0]/g];c.fal=V.dot(a,c.fy);
  if(c.ys>=Y.L+.75){c.rota=null;c.fal=0}}
 return{kur,adim}})();
