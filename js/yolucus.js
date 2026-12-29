/* ---------- YOL UÇUŞU: elle çizilmiş dünya yolunu izleyen kartın fiziği. Çizimden ve ekrandan bağımsızdır ----------
   Kart yola ışınlanmaz: yön değiştirmek için sınırlı bir yanal kuvveti vardır. Keskin köşeyi kendi yarıçapıyla
   yuvarlar, her dönüş hızından yer, çok yavaşlarsa yolu bırakıp düşer. Önizleme de havadaki kart da aynı adımı kullanır. */
const YOL=(()=>{
 const DS=.06,EN_KUVVET=260,KP=260,KD=30,EN_EGRI=.80;/* 1/m: yaklaşık 1,2 m yarıçap */
 /* W: dünya noktaları (elden hedefe). Eşit aralıklı, yumuşatılmış nokta, yön ve eğrilik tablosu */
 function kur(W){
  const ornek=(P,ds)=>{const R=[P[0]];let i=1,a=P[0],kal=ds;while(i<P.length){const d=V.sub(P[i],a),l=V.len(d);if(l<kal){kal-=l;a=P[i++]}else{a=V.mad(a,d,kal/l);R.push(a);kal=ds}}return R};
  /* kartın dönemeyeceği kadar keskin yerler, dönebileceği yaya kadar yumuşatılır: kart yoldan savrulmaz */
  const h=.16,u0=W[W.length-1];let P=ornek(W,h);if(V.len(V.sub(P[P.length-1],u0))>h*.3)P.push(u0);else P[P.length-1]=u0;
  for(let it=0;it<70;it++){let kes=0;const Q=P.map((p,i)=>{if(!i||i==P.length-1)return p;const o=V.mul(V.add(P[i-1],P[i+1]),.5),d=V.sub(o,p),k=2*V.len(d)/(h*h);if(k<=EN_EGRI)return it?p:V.mad(p,d,.5);kes=1;return V.mad(p,d,.9)});P=Q;if(!kes&&it)break}
  const n0=P.length,son=V.norm(V.sub(P[n0-1],P[n0-3]||P[0]));P=[...P,V.mad(P[n0-1],son,.9)];/* hedefin içine doğru biraz uzar */
  P=P.concat();for(let it=0;it<2;it++){const Q=[P[0]];for(let i=0;i<P.length-1;i++)Q.push(V.mix(P[i],P[i+1],.25),V.mix(P[i],P[i+1],.75));Q.push(P[P.length-1]);P=Q}const R=ornek(P,DS);
  const n=R.length,T=R.map((p,i)=>V.norm(V.sub(R[Math.min(n-1,i+1)],R[Math.max(0,i-1)]))),K0=T.map((t,i)=>V.mul(V.sub(T[Math.min(n-1,i+2)],T[Math.max(0,i-2)]),1/((Math.min(n-1,i+2)-Math.max(0,i-2))*DS))),K=K0.map((k,i)=>V.mul(V.add(V.add(K0[Math.max(0,i-1)],k),K0[Math.min(n-1,i+1)]),1/3));
  return{P:R,T,K,n,L:(n-1)*DS-.9}}
 /* tek adım; c: {p, v, yol, ys (yolda alınan mesafe), of (sıyırma sonrası kayma)} */
 function adim(c,dt){const Y=c.rota,x=Math.min(Y.n-1.001,Math.max(0,c.ys/DS)),i=x|0,f=x-i,P=V.mix(Y.P[i],Y.P[i+1],f),T=V.norm(V.mix(Y.T[i],Y.T[i+1],f)),K=V.mix(Y.K[i],Y.K[i+1],f);let sp=V.len(c.v);
  if(c.of){for(let j=0;j<3;j++)P[j]+=c.of[j];c.of=V.mul(c.of,1-2.5*dt)}
  const e=V.sub(P,c.p),et=V.dot(e,T),vt=V.dot(c.v,T);let a=V.add(V.mul(K,sp*sp),V.add(V.mul(V.mad(e,T,-et),KP),V.mul(V.mad(c.v,T,-vt),-KD)));const m=V.len(a);/* ilk yarım metrede bilek hâlâ yönlendirir */const B=EN_KUVVET*(c.ys<.6?1.8:1);if(m>B)a=V.mul(a,B/m);
  const g=Math.min(m,170);sp-=(.012*sp*sp+.040*g+3.4*T[1])*dt;const v=V.mad(c.v,a,dt),l=V.len(v)||1;c.v=V.mul(v,Math.max(3,sp)/l);c.p=V.mad(c.p,c.v,dt);c.ys+=(vt-et*9)*dt;c.spin*=1-.10*dt;
  /* duruş için yanal ivme: kart döndüğü yana yatar */const h=Math.hypot(T[0],T[2])||1;c.fy=[-T[2]/h,0,T[0]/h];c.fal=V.dot(a,c.fy);
  if(sp<6.5||c.ys>=Y.L+.75){c.rota=null;c.fal=0}}
 return{kur,adim}})();
