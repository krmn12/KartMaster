/* ---------- FİZİK: kart uçuşu, şişe, kırılma (çizimden bağımsız) ---------- */
const ROOM={x:3.5,h:4.2,back:-12},TABLE={x0:-.95,x1:.95,z0:-3.78,z1:-3.42,y:1.0,t:.05};
const CARD={w:.063,h:.088,speed:11};
/* şişe profili: [yarıçap, yükseklik] metre */
const PROFILE=[[.034,0],[.0365,.004],[.0365,.03],[.0365,.08],[.0365,.135],[.0355,.15],[.031,.166],[.0235,.181],[.0175,.197],[.0148,.215],[.0138,.245],[.0138,.258],[.0165,.260],[.0168,.270],[.0145,.274]];
const BOTTLE_H=.274;
/* HEDEF TİPİ: profilden kütle merkezi, eylemsizlik, temas noktaları ve kırılma yüzeyi çıkarılır.
   mal: cam | porselen | metal; m kütle (kg), sert: kıran en küçük hız, et: cam kalınlığı, iri: kırık boyu çarpanı */
function hedefTip(P,o={}){const H=P[P.length-1][1],R=Math.max(...P.map(p=>p[0])),m=o.m||.34,ARC=[0];for(let i=1;i<P.length;i++)ARC.push(ARC[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
 const T={P,H,R,mal:'cam',sert:3,et:.0024,iri:1,...o,m,COM:o.COM||H*.42,IT:o.IT||m*(3*R*R+H*H)/12,IA:o.IA||m*R*R*.5,ARC,SMAX:ARC[ARC.length-1],RU:o.RU||R*.945,uz:Math.hypot(H,R)};
 T.r=y=>{if(y<0||y>H)return -1;for(let i=1;i<P.length;i++)if(y<=P[i][1]){const a=P[i-1],b=P[i];return mix(a[0],b[0],(y-a[1])/((b[1]-a[1])||1e-6))}return -1};
 T.RING=[];const iR=P.reduce((a,p)=>p[0]>=R-.0006?p[1]:a,H*.5);for(const[y,n]of[[P[0][1],12],[Math.min(.02,H*.1),8],[iR,12],[H*.98,8]]){const r=Math.max(.002,y==P[0][1]?P[0][0]:T.r(y));for(let i=0;i<n;i++)T.RING.push([Math.cos(i/n*6.2832)*r,y,Math.sin(i/n*6.2832)*r])}return T}
const SISE0=hedefTip(PROFILE,{COM:.105,IT:.0024,IA:.00040,RU:.0345});
const bottleR=(y,T=SISE0)=>T.r(y);
/* KATI ENGELLER: sahne kurulurken doldurulur. tür: box {c,h,ry} | cyl {c,r,hy}; mat: wood, metal, rubber, soft */
const COL=[];
function addCol(o){o.R=o.r?Math.hypot(o.r,o.hy):V.len(o.h);o.cs=Math.cos(o.ry||0);o.sn=Math.sin(o.ry||0);COL.push(o)}
function colDist(o,p){let x=p[0]-o.c[0],y=p[1]-o.c[1];const z=p[2]-o.c[2];let a,b,c;if(o.rz){/* dikey düzlemde dönen kol */const k=Math.cos(o.rz),s=Math.sin(o.rz),u=x*k+y*s;y=y*k-x*s;x=u}
 if(o.r){a=Math.hypot(x,z)-o.r;b=Math.abs(y)-o.hy;return Math.min(Math.max(a,b),0)+Math.hypot(Math.max(a,0),Math.max(b,0))}
 a=Math.abs(x*o.cs-z*o.sn)-o.h[0];b=Math.abs(y)-o.h[1];c=Math.abs(x*o.sn+z*o.cs)-o.h[2];
 return Math.min(Math.max(a,b,c),0)+Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(c,0))}
function colNormal(o,p){const e=.0005,g=[0,1,2].map(i=>{const a=p.slice(),b=p.slice();a[i]+=e;b[i]-=e;return colDist(o,a)-colDist(o,b)});return V.norm(g)}
/* odanın ve engellerin en yakın yüzeyine uzaklık (kamera ve nişan için) */
function worldDist(p){let d=Math.min(p[1],ROOM.h-p[1],p[0]+ROOM.x,ROOM.x-p[0],p[2]-ROOM.back);for(const o of COL)d=Math.min(d,colDist(o,p));return d}
/* UÇUŞ: yerçekimi, hıza bağlı kaldırma, sürükleme, dönüşten yanal kavis ve jiroskopik yatış.
   Nişan hesabı da gerçek uçuş da aynı fonksiyonu kullanır. s:{p,v,n0,spin} */
let WIND=0; /* yatay rüzgâr ivmesi: nişan hesabına katılmaz, oyuncu dengeler */
function flightStep(s,dt){
 const v=s.v,n=s.n0,sp=V.len(v),vn=V.dot(v,n),lift=Math.min(5.6,.046*sp*sp)-vn*sp*.05,side=V.cross(n,v),k=.0042*s.spin,dr=.012*sp;
 const F=s.fal||0;s.v=[v[0]+(WIND+n[0]*lift-v[0]*dr+side[0]*k+F*(s.fy?s.fy[0]:1))*dt,v[1]+(-9.81+n[1]*lift-v[1]*dr+side[1]*k)*dt,v[2]+(n[2]*lift-v[2]*dr+side[2]*k+F*(s.fy?s.fy[2]:0))*dt];
 s.p=V.mad(s.p,s.v,dt);
 const roll=.30*(sp/11)*(sp/11)*46/Math.max(12,s.spin);s.n0=V.norm(V.mad(n,V.cross(V.mul(v,1/(sp||1)),n),-roll*dt));
 s.spin*=1-.10*dt;
}
/* hedef noktasına ulaşan ilk hızı deneme atışlarıyla bul */
/* fal, fy: falso (yanal ivme) ve yönü; çözüm falsoyu hesaba katar, kart kavis çizip yine hedefe varır */
function solveThrow(p0,q,n,spin,spd=CARD.speed,fal=0,fy=null){
 const w0=WIND;WIND=0;const d=V.norm(V.sub(q,p0)),D=V.len(V.sub(q,p0));let v0;
 /* ilk tahmin falsonun kaydıracağı kadar ters yana: hesap birkaç turda oturur, güçlü kaviste dağılmaz */
 const T0=D/(spd*.92),k0=-fal*T0*T0/2;let aim=fal?V.add(q,[k0*(fy?fy[0]:1),0,k0*(fy?fy[2]:0)]):q.slice();
 for(let it=0;it<12;it++){
  v0=V.mul(V.norm(V.sub(aim,p0)),spd);const s={p:p0,v:v0,n0:n,spin,fal,fy};let prev=p0;
  for(let i=0;i<1600;i++){prev=s.p;flightStep(s,1/480);if(V.dot(V.sub(s.p,p0),d)>=D)break}
  const a=V.dot(V.sub(prev,p0),d),b=V.dot(V.sub(s.p,p0),d),h=V.mix(prev,s.p,b>a?clamp((D-a)/(b-a),0,1):1);
  const e=V.sub(q,h);if(V.len(e)<.0015)break;aim=V.add(aim,V.mul(e,.9));
 }
 WIND=w0;return v0;
}
/* uçuş duruşu: kart kavise doğru yatar (uçak kanadı gibi), zayıf atış daha çok yalpalar, güçlü atış hemen kilitlenir */
function ucusDurus(c,dt){const F=c.fal||0,fy=c.fy||[1,0,0],g=c.guc??1;c.yat=(c.yat||0)+(clamp(F*.013*(1-(c.kk||0)),-.48,.48)-(c.yat||0))*(1-Math.exp(-dt*16));
 const w=mix(.17,.055,g)*Math.exp(-c.t*mix(1.8,3.6,g)),a=c.t*c.spin*.82,n=c.n0;c.n=V.norm([n[0]+w*Math.sin(a)+fy[0]*c.yat,n[1],n[2]+w*Math.cos(a)+fy[2]*c.yat])}
function cardAxes(c){const r=V.norm(V.cross([0,0,-1],c.n)),f=V.cross(c.n,r),k=Math.cos(c.a),s=Math.sin(c.a);
 return[V.add(V.mul(r,k),V.mul(f,s)),V.add(V.mul(r,-s),V.mul(f,k)),c.n]}
const SAMPLES=[[0,0],[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
function cardPoints(c){const[x,y]=cardAxes(c);return SAMPLES.map(([a,b])=>V.mad(V.mad(c.p,x,a*CARD.w/2),y,b*CARD.h/2))}
/* tek fizik adımı; olayları döndürür */
function stepCard(c,bottles,dt){
 const ev=[];
 if(c.rest)return ev;
 c.t+=dt;const p0=c.p;
 if(c.stuck){c.stuck+=dt;c.buzz=.9*Math.exp(-c.stuck*5)*Math.sin(c.stuck*95);if(c.stuck>1.6){c.rest=true;c.buzz=0}return ev}
 if(c.loose){ /* düz levha: yüzüne gelen hava frenler, kenarına gelen kayar -> süzülme */
  const vn=V.dot(c.v,c.n),sp=V.len(c.v),k=Math.min(4.2*sp,150);
  c.v=[c.v[0]-c.n[0]*vn*k*dt-c.v[0]*.25*dt,c.v[1]+(-9.81-c.n[1]*vn*k-c.v[1]*.25)*dt,c.v[2]-c.n[2]*vn*k*dt-c.v[2]*.25*dt];
  c.p=V.mad(c.p,c.v,dt);c.rate*=1-.9*dt;c.n=V.norm(M.dir(M.axis(c.tumble,c.rate*dt),c.n));c.spin*=1-.6*dt}
 else{if(c.rota)YOL.adim(c,dt);else flightStep(c,dt);ucusDurus(c,dt)}
 c.a+=c.spin*dt;
 const yakin=(c.near||COL).filter(o=>V.len(V.sub(o.c,c.p))<o.R+.12);
 /* süpürme: bu adımda alınan yolun üstünde katı yüzey varsa kart tam orada durur, hız ne olursa olsun içinden geçemez */
 let sup=null;{const s=V.sub(c.p,p0),l=V.len(s);if(l>1e-7){const u=V.mul(s,1/l);sup=ilkYuzey(p0,u,l,c.loose?.008:.030,yakin);if(sup)c.p=V.mad(p0,u,Math.min(l,sup.t))}}
 const pts=cardPoints(c);
 for(const b of bottles){if(b.broken||V.len(V.sub(b.com,c.p))>b.T.uz*.62+.07)continue;
  /* ince boyun örnek noktaların arasından kaçmasın: şişe ekseninin kart düzlemini kestiği yer */
  const ax=qrot(b.q,[0,1,0]),dn=V.dot(ax,c.n),list=pts.slice();
  if(Math.abs(dn)>.05){const h=V.sub(V.mad(b.p,ax,V.dot(V.sub(c.p,b.p),c.n)/dn),c.p),[X,Y]=cardAxes(c);list.push(V.mad(V.mad(c.p,X,clamp(V.dot(h,X),-CARD.w/2,CARD.w/2)),Y,clamp(V.dot(h,Y),-CARD.h/2,CARD.h/2)))}
  for(const q of list){const L=toLocal(b,q),r=b.T.r(L[1]),d=Math.hypot(L[0],L[2]);
   if(r>0&&d<r){const u=d>.002?[L[0]/d,L[2]/d]:(()=>{const w=qrot([-b.q[0],-b.q[1],-b.q[2],b.q[3]],c.v),l=Math.hypot(w[0],w[2])||1;return[-w[0]/l,-w[2]/l]})(),nl=[u[0],0,u[1]],N=qrot(b.q,nl),hit=toWorld(b,[nl[0]*r,L[1],nl[2]*r]);
    /* köşenin gerçek hızı: ilerleme + dönüş */
    const pv=V.add(c.v,V.cross(V.mul(c.n,c.spin),V.sub(q,c.p))),vn=V.dot(V.sub(pv,velAt(b,hit)),N);
    if(vn>=0)continue;
    if(-vn>b.T.sert){ev.push({type:'glass',b,hit,v:c.v.slice(),n:N,card:c});const cn=Math.min(0,V.dot(c.v,N)),mt=b.T.mal=='metal';c.v=V.mul(V.mad(c.v,N,-cn*(mt?.9:.2)),mt?.55:.76);c.spin*=.78;if(mt)impulse(b,hit,V.add(V.mul(N,Math.max(vn,-12)*b.T.m*.42),[0,b.T.m*.9,0]));loosen(c,2.5)}
    else{impulse(b,hit,V.mul(N,vn*.13*b.T.m));ev.push({type:'graze',b,hit,card:c});const cn=Math.min(0,V.dot(c.v,N));c.v=V.mul(V.mad(c.v,N,-cn*1.3),.8);c.spin*=.7;loosen(c,4)}
    break}}}
 /* yüzeyler ve engeller */
 let hit=null,depth=0,mat='stone',at=null,obj=null;if(sup){hit=sup.n;mat=sup.mat;at=sup.at;obj=sup.obj||null}
 const test=(n,d,m,q,o)=>{if(d>depth){depth=d;hit=n;mat=m;at=q;obj=o}};
 const near=yakin,W=ROOM.wet,wet=W&&c.p[2]<W[0]&&c.p[2]>W[1]&&Math.abs(c.p[0])>.62;
 if(wet&&c.p[1]<.0){ev.push({type:'splash',at:c.p.slice(),card:c});c.rest=true;c.p=[0,-5,0];return ev}
 for(const q of pts){
  if(!wet)test([0,1,0],-q[1],'stone',q);test([1,0,0],-ROOM.x-q[0],'stone',q);test([-1,0,0],q[0]-ROOM.x,'stone',q);test([0,0,1],ROOM.back-q[2],'stone',q);test([0,-1,0],q[1]-ROOM.h,'wood',q);
  for(const o of near){const d=colDist(o,q);if(d<-depth)test(colNormal(o,colDist(o,c.p)>0?c.p:q),-d,o.mat,q,o)}}
 if(hit){
  const vn=V.dot(c.v,hit),flat=hit[1]>.7;
  /* ahşaba yeterince dik ve hızlı gelen kart kenarıyla saplanır */
  if(mat=='wood'&&-vn>3.6&&Math.abs(V.dot(c.n,hit))<.75){c.p=V.mad(c.p,hit,depth-Math.min(.017,.0014*-vn));ev.push({type:'stick',at,n:hit,speed:-vn,card:c,obj});loosen(c,0,hit);c.stuck=1e-4;c.v=[0,0,0];c.spin=0;return ev}
  /* dışarı itme de başka bir yüzeyin içinden geçemez */if(depth>0){const z=AG.isin(c.p,hit,depth+.004);c.p=V.mad(c.p,hit,z?Math.max(0,z.t-.004):depth)}
  if(vn<0){const e={metal:.42,rubber:.5,soft:.04,stone:.26,wood:.24}[mat],fr={metal:.8,rubber:.6,soft:.25,stone:.66,wood:.7}[mat],t=V.mad(c.v,hit,-vn);
   if(-vn>.6)ev.push({type:'surface',mat,at,n:hit,speed:-vn,card:c,obj,lamp:obj&&obj.lamp,v:c.v.slice()});
   /* dönen kenar yüzeye tutunur, kartı yana atar */
   const kick=flat?0:Math.min(1.6,Math.abs(c.spin)*.03),sd=V.cross(c.n,hit);
   c.v=V.add(V.mad(V.mul(t,flat?mix(1,fr,Math.min(1,-vn)):fr),hit,-vn*e),V.mul(sd,kick));c.spin*=flat?.9:mat=='soft'?.2:.5}
  loosen(c,flat?0:mat=='soft'?1.5:7,hit);
  if(flat){const up=c.n[1]>=0?[0,1,0]:[0,-1,0];c.n=V.norm(V.mix(c.n,up,.14));c.rate*=.75;c.v[0]*=1-3*dt;c.v[2]*=1-3*dt;
   if(V.len(c.v)<.25&&Math.abs(c.n[1])>.995){c.rest=true;c.n=up;c.p[1]+=.0008}}
 }
 return ev;
}
function loosen(c,rate,n){c.rota=null;if(!c.loose){c.loose=true;c.rate=0;c.tumble=V.norm(V.add(V.cross(c.v,[.2,1,.1]),n?V.mul(V.cross(n,[0,1,0]),2):[0,0,0]))}if(rate>c.rate)c.rate=rate}

/* ŞİŞE: vurulana kadar uyuyan katı cisim. Sıyırınca devrilir, yuvarlanır; sert düşerse kırılır */
const Z3=[0,0,0];
function newBottle(x,z,tint=[.6,.8,.78],y=TABLE.y,T=SISE0){const b={T,com:[x,y+T.COM+.0003,z],q:[0,0,0,1],v:[0,0,0],w:[0,0,0],tint,broken:false,awake:false,still:0};pose(b);return b}
function pose(b){b.p=V.sub(b.com,qrot(b.q,b.T.C0||[0,b.T.COM,0]));b.m=M.basis(qrot(b.q,[1,0,0]),qrot(b.q,[0,1,0]),qrot(b.q,[0,0,1]),b.p)}
const toLocal=(b,p)=>qrot([-b.q[0],-b.q[1],-b.q[2],b.q[3]],V.sub(p,b.p)),toWorld=(b,p)=>V.add(b.p,qrot(b.q,p)),velAt=(b,p)=>V.add(b.v,V.cross(b.w,V.sub(p,b.com)));
function invI(b,t){const a=qrot(b.q,[0,1,0]),k=V.dot(t,a);return V.add(V.mul(V.mad(t,a,-k),1/b.T.IT),V.mul(a,k/b.T.IA))}
function impulse(b,at,j){b.awake=true;b.still=0;b.v=V.mad(b.v,j,1/b.T.m);b.w=V.add(b.w,invI(b,V.cross(V.sub(at,b.com),j)))}
function spinQ(q,w,dt){const h=dt/2,n=[q[0]+h*(w[0]*q[3]+w[1]*q[2]-w[2]*q[1]),q[1]+h*(w[1]*q[3]+w[2]*q[0]-w[0]*q[2]),q[2]+h*(w[2]*q[3]+w[0]*q[1]-w[1]*q[0]),q[3]-h*(w[0]*q[0]+w[1]*q[1]+w[2]*q[2])],l=Math.hypot(...n);return n.map(x=>x/l)}
function stepBottle(b,all,dt){
 const ev=[],BM=b.T.m,RING=b.T.RING,met=b.T.mal=='metal';if(b.broken||!b.awake)return ev;
 b.v[1]-=9.81*dt;b.w=V.mul(b.w,1-.5*dt);b.com=V.mad(b.com,b.v,dt);b.q=spinQ(b.q,b.w,dt);pose(b);
 let push=0,N=null;const touch=[],near=COL.filter(o=>!o.ent&&V.len(V.sub(o.c,b.com))<o.R+b.T.uz*.62+.03);
 const ws=ROOM.wet;for(const l of RING){const p=toWorld(b,l);let n=[0,1,0],d=ws&&p[2]<ws[0]&&p[2]>ws[1]&&Math.abs(p[0])>.62?-1:-p[1];
  let ov=Z3;
  if(p[2]<ROOM.back){d=ROOM.back-p[2];n=[0,0,1]}else if(Math.abs(p[0])>ROOM.x){d=Math.abs(p[0])-ROOM.x;n=[-Math.sign(p[0]),0,0]}
  for(const o of near){const e=-colDist(o,p);if(e>-.0004&&e>d&&e<.05){d=e;n=colNormal(o,p);ov=o.v||Z3}}
  if(d>-.0004)touch.push([p,n,d,ov]);if(d>push){push=d;N=n}}
 for(let it=0;it<4;it++)for(const[p,n,,ov]of touch){const v=V.sub(velAt(b,p),ov),vn=V.dot(v,n);if(vn>=0)continue;
  if(it==0&&-vn>(b.T.dus||3.3)&&!met){ev.push({type:'glass',b,hit:p,v:V.mul(b.v,.4)});return ev}
  if(it==0&&-vn>.3&&!ev.length)ev.push({type:'knock',at:p,speed:-vn});
  const rr=V.sub(p,b.com),k=1/BM+V.dot(V.cross(invI(b,V.cross(rr,n)),rr),n),j=-(1+(vn<-.4?met?.34:.18:0))*vn/k,t=V.mad(v,n,-vn),tl=V.len(t);
  let J=V.mul(n,j);if(tl>1e-5){const u=V.mul(t,1/tl),kt=1/BM+V.dot(V.cross(invI(b,V.cross(rr,u)),rr),u);J=V.mad(J,u,-Math.min(.42*j,tl/kt))}
  b.v=V.mad(b.v,J,1/BM);b.w=V.add(b.w,invI(b,V.cross(rr,J)))}
 /* yuvarlanma direnci */if(touch.length)b.w=V.mul(b.w,1-(met?2.6:.5)*dt);
 if(push>.0003){b.com=V.mad(b.com,N,(push-.0003)*.4);pose(b)}
 /* komşu şişeye çarpma */
 for(const o of all)if(o!=b&&!o.broken&&V.len(V.sub(o.com,b.com))<.3)for(const l of RING){const p=toWorld(b,l),q=toLocal(o,p),r=o.T.r(q[1]),d=Math.hypot(q[0],q[2]);
  if(r>0&&d<r){const n=qrot(o.q,[q[0]/(d||1),0,q[2]/(d||1)]),vn=V.dot(V.sub(velAt(b,p),velAt(o,p)),n);if(vn<0){const J=V.mul(n,-vn*BM*.35);impulse(b,p,J);impulse(o,p,V.mul(J,-1))}b.com=V.mad(b.com,n,(r-d)*.5);pose(b)}}
 if(V.len(b.v)<.03&&V.len(b.w)<.25){b.still+=dt;if(b.still>.35){b.awake=false;b.v=[0,0,0];b.w=[0,0,0]}}else b.still=0;
 return ev;
}

/* ŞİŞE KIRILMASI: yüzeyi çarpma noktasında sıklaşan Voronoi parçalarına böl */
function surf(u,s,TP=SISE0){const{ARC,SMAX,RU,P:PROFILE}=TP;s=clamp(s,0,SMAX);let i=1;while(i<ARC.length-1&&s>ARC[i])i++;const a=PROFILE[i-1],b=PROFILE[i],k=(s-ARC[i-1])/(ARC[i]-ARC[i-1]),r=mix(a[0],b[0],k),y=mix(a[1],b[1],k),th=u/RU,l=ARC[i]-ARC[i-1],ny=-(b[0]-a[0])/l,nr=(b[1]-a[1])/l;
 return{p:[Math.cos(th)*r,y,Math.sin(th)*r],n:[Math.cos(th)*nr,ny,Math.sin(th)*nr]}}
function clipPoly(P,mx,my,nx,ny){const o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],da=(a[0]-mx)*nx+(a[1]-my)*ny,db=(b[0]-mx)*nx+(b[1]-my)*ny;
 if(da<=0)o.push(a);if(da*db<0){const t=da/(da-db);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return o}
function shatter(B,hitW,vW,R){ /* şişenin kendi uzayında kırılır, sonra dünyaya taşınır */
 const TP=B.T,{SMAX,RU}=TP,BF=(u,s)=>surf(u,s,TP),iq=[-B.q[0],-B.q[1],-B.q[2],B.q[3]],b={p:[0,0,0]},hit=toLocal(B,hitW),v=qrot(iq,vW),upright=qrot(B.q,[0,1,0])[1]>.95;
 const C=2*Math.PI*RU,lh=V.sub(hit,b.p),hu=Math.atan2(lh[2],lh[0])*RU;let hs=0;for(let s=0;s<SMAX;s+=.002)if(BF(0,s).p[1]<=lh[1])hs=s;
 const seeds=[];
 /* çarpma noktasında ince kıymık, çevresinde halka halka orta boy, uzakta iri parça */const iri=TP.iri,n1=Math.round(26/iri),n2=Math.round(14/iri),n3=Math.max(6,Math.round(11/iri));
 for(let i=0;i<n1;i++){const a=R()*6.283,r=(.004+.030*Math.pow(R(),1.2))*iri;seeds.push([hu+Math.cos(a)*r,clamp(hs+Math.sin(a)*r,.002,SMAX-.002)])}
 for(let i=0;i<n2;i++){const a=(i+R()*.7)/n2*6.283,r=(.044+.022*R())*iri;seeds.push([hu+Math.cos(a)*r,clamp(hs+Math.sin(a)*r,.002,SMAX-.002)])}
 for(let i=0;i<n3;i++)seeds.push([R()*C,R()*SMAX]);
 for(const s of seeds)s[0]=((s[0]%C)+C)%C;
 const out=[],T=TP.et;
 const make=(ring,cen,small)=>{ /* ring: [{p,n}] dış yüz */
  let o=[0,0,0];for(const q of ring)o=V.add(o,q.p);o=V.mul(o,1/ring.length);
  const F=[];const push=(p,n)=>F.push(...V.sub(p,o),...n);const inn=q=>V.mad(q.p,q.n,-T);let ext=0;
  for(let i=0;i<ring.length;i++){const a=ring[i],c=ring[(i+1)%ring.length];ext=Math.max(ext,V.len(V.sub(a.p,o)));
   push(cen.p,cen.n);push(a.p,a.n);push(c.p,c.n);
   push(inn(cen),V.mul(cen.n,-1));push(inn(c),V.mul(c.n,-1));push(inn(a),V.mul(a.n,-1));
   const e=V.norm(V.cross(V.sub(c.p,a.p),cen.n));push(a.p,e);push(inn(a),e);push(c.p,e);push(c.p,e);push(inn(a),e);push(inn(c),e)}
  const w=V.add(b.p,o),d=V.len(V.sub(w,hit)),f=Math.exp(-d/.06),away=V.norm(V.sub(w,V.mad(hit,V.norm(v),-.02)));
  let vel=V.add(V.mul(v,.38*f),V.mul(away,(1.5*f+.14)*(.5+R())));if(upright)vel[1]+=f*.7*R();
  const low=upright?mix(.10,1,sstep(.03,.075,o[1])):1;vel=V.mul(vel,low);
  out.push({geo:new Float32Array(F),p:w,v:vel,q:[0,0,0,1],w:[0,0,0].map(()=>(R()-.5)*(6+34*f)*low),n:cen.n,ext,sleep:false,still:0});
 };
 seeds.forEach((s,i)=>{
  let P=[[s[0]-C/2,0],[s[0]+C/2,0],[s[0]+C/2,SMAX],[s[0]-C/2,SMAX]];
  for(let j=0;j<seeds.length&&P.length>2;j++)for(const w of[-C,0,C]){if(i==j&&!w)continue;const x=seeds[j][0]+w,y=seeds[j][1];P=clipPoly(P,(s[0]+x)/2,(s[1]+y)/2,x-s[0],y-s[1])}
  if(P.length<3)return;
  const ring=[];P.forEach((a,k)=>{const c=P[(k+1)%P.length],n=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/.012));for(let j=0;j<n;j++)ring.push(BF(mix(a[0],c[0],j/n),mix(a[1],c[1],j/n)))});
  let cu=0,cs=0;P.forEach(a=>{cu+=a[0]/P.length;cs+=a[1]/P.length});make(ring,BF(cu,cs));
 });
 const base=[],br=TP.P[0][0];if(br>.012){for(let i=0;i<16;i++){const t=-i/16*6.283;base.push({p:[Math.cos(t)*br,.002,Math.sin(t)*br],n:[0,-1,0]})}make(base,{p:[0,.006,0],n:[0,-1,0]})}
 for(let i=0;i<(TP.toz??56);i++){ /* cam tozu */
  const s=.0012+R()*.0032,g=[],n=V.norm([R()-.5,R()-.5,R()-.5]);for(let k=0;k<3;k++)g.push((R()-.5)*2*s,(R()-.5)*2*s,(R()-.5)*2*s,...n);
  const d=V.norm([R()-.5+v[0]*.05,R()*.9-.2,R()-.5+v[2]*.05]);
  out.push({geo:new Float32Array(g),p:V.mad(hit,d,.006),v:V.add(V.mul(v,.3*R()),V.mul(d,.6+R()*2.4)),q:[0,0,0,1],w:[R()*40-20,R()*40-20,R()*40-20],n,ext:s,sleep:false,still:0});
 }

 for(const s of out){s.p=toWorld(B,s.p);s.v=V.add(qrot(B.q,s.v),V.mul(B.v,.5));s.w=qrot(B.q,s.w);s.q=B.q.slice()}
 return out;
}
/* KESME: hedefin yüzeyi kartın düzlemiyle ikiye ayrılır. A: hedefin [konum, normal] üçgenleri; at, n: dünyada düzlem.
   Her yarı kendi kütle merkezi, eylemsizliği ve temas noktalarıyla katı cisimdir; ağı şişenin kendi uzayında kalır */
function kesIki(B,A,at,n){const iq=[-B.q[0],-B.q[1],-B.q[2],B.q[3]],T=B.T,p0=toLocal(B,at),N=V.norm(qrot(iq,n)),et=T.et,out=[];
 for(const s of[1,-1]){const G=[],kn=[],P=[],pu=(p,m)=>G.push(...p,...m),ic=q=>V.mad(q.p,q.n,-et),Nk=V.mul(N,-s);let alan=0,C=[0,0,0];
  for(let i=0;i<A.length;i+=18){const V3=[0,6,12].map(k=>{const p=[A[i+k],A[i+k+1],A[i+k+2]];return{p,n:[A[i+k+3],A[i+k+4],A[i+k+5]],d:s*V.dot(V.sub(p,p0),N)}}),R=[],K=[];
   for(let k=0;k<3;k++){const a=V3[k],b=V3[(k+1)%3];if(a.d>=0)R.push(a);if(a.d*b.d<0){const t=a.d/(a.d-b.d),q={p:V.mix(a.p,b.p,t),n:V.norm(V.mix(a.n,b.n,t)),d:0};R.push(q);K.push(q)}}
   if(R.length<3)continue;for(let k=1;k<R.length-1;k++){const a=R[0],b=R[k],c=R[k+1],r=V.len(V.cross(V.sub(b.p,a.p),V.sub(c.p,a.p)))/2,o=V.mul(V.add(V.add(a.p,b.p),c.p),1/3);alan+=r;C=V.mad(C,o,r);for(const q of[a,b,c])pu(q.p,q.n);if(!T.dolu)for(const q of[a,c,b])pu(ic(q),V.mul(q.n,-1))}
   for(const q of R)P.push(q.p);if(K.length==2)kn.push(K)}
  if(alan<1e-5)return null;C=V.mul(C,1/alan);
  /* kesik yüz: içi boş camda et kalınlığı kadar kenar, dolu kristalde tam yüz */if(T.dolu&&kn.length){let o=[0,0,0];for(const[a]of kn)o=V.add(o,a.p);o=V.mul(o,1/kn.length);for(const[a,b]of kn){pu(o,Nk);pu(a.p,Nk);pu(b.p,Nk)}}else for(const[a,b]of kn){const x=ic(a),z=ic(b);for(const q of[a.p,x,b.p,b.p,x,z])pu(q,Nk)}
  /* temas noktaları: 26 yönde en uçtaki köşeler */const RG=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)if(x||y||z){let e=-1e9,b=null;for(const p of P){const v=p[0]*x+p[1]*y+p[2]*z;if(v>e){e=v;b=p}}if(b&&!RG.some(q=>V.len(V.sub(q,b))<.002))RG.push(b)}
  const uz=Math.max(...RG.map(p=>V.len(V.sub(p,C)))),oran=Math.max(.12,Math.min(.88,alan/(T.alan||(T.alan=A.length/18&&(()=>{let t=0;for(let i=0;i<A.length;i+=18)t+=V.len(V.cross([A[i+6]-A[i],A[i+7]-A[i+1],A[i+8]-A[i+2]],[A[i+12]-A[i],A[i+13]-A[i+1],A[i+14]-A[i+2]]))/2;return t})())))),m=T.m*oran,I=m*uz*uz*.30;
  out.push({s,p0,N,geo:new Float32Array(G),T:{...T,C0:C,RING:RG,m,IT:I,IA:I,uz:uz*1.5,dus:2.3},com:toWorld(B,C),q:B.q.slice(),v:[0,0,0],w:[0,0,0],awake:true,still:0,broken:false})}
 return out}
/* boyalı yüzey (13'lü köşe) aynı düzlemle kesilir: porselenin deseni yarılarda da kalır */
function kesBoya(D,Y){const o=[],d=i=>Y.s*V.dot(V.sub([D[i],D[i+1],D[i+2]],Y.p0),Y.N);for(let i=0;i<D.length;i+=39){const I=[i,i+13,i+26],d3=I.map(d),R=[];for(let k=0;k<3;k++){const a=I[k],b=I[(k+1)%3],x=d3[k],z=d3[(k+1)%3];if(x>=0)R.push(D.subarray(a,a+13));if(x*z<0){const t=x/(x-z),q=new Float32Array(13);for(let j=0;j<13;j++)q[j]=j==12?D[a+j]:mix(D[a+j],D[b+j],t);R.push(q)}}for(let k=1;k<R.length-1;k++)o.push(...R[0],...R[k],...R[k+1])}return new Float32Array(o)}
/* yarım parça sert çarpınca ufalanır: tam şişenin kırıklarından bu yarıda kalanlar */
function yariKir(b,hit,v,R){const L=shatter({T:{...b.T,C0:null},p:b.p,q:b.q,v:b.v},hit,v,R),iq=[-b.q[0],-b.q[1],-b.q[2],b.q[3]];return L.filter((s,i)=>b.s*V.dot(V.sub(qrot(iq,V.sub(s.p,b.p)),b.p0),b.N)>0)}
/* kırılan şişenin yakınındaki düz üst yüzeyler */
const yanNear=p=>COL.filter(o=>!o.ent&&V.len(V.sub(o.c,p))<o.R+.7).slice(0,5);
function supportsNear(p){return COL.filter(o=>!o.plat&&!o.ent&&!o.eng&&!o.rz&&(o.r||o.h[1]*2<1.6)&&Math.hypot(o.c[0]-p[0],o.c[2]-p[2])<1.3).map(o=>{if(o.r){const q=o.r*.78;return{x0:o.c[0]-q,x1:o.c[0]+q,z0:o.c[2]-q,z1:o.c[2]+q,y:o.c[1]+o.hy}}const x=Math.abs(o.h[0]*o.cs)+Math.abs(o.h[2]*o.sn),z=Math.abs(o.h[2]*o.cs)+Math.abs(o.h[0]*o.sn);return{x0:o.c[0]-x,x1:o.c[0]+x,z0:o.c[2]-z,z1:o.c[2]+z,y:o.c[1]+o.h[1]}})}
const qrot=(q,v)=>{const u=[q[0],q[1],q[2]],t=V.mul(V.cross(u,v),2);return V.add(V.add(v,V.mul(t,q[3])),V.cross(u,t))};
function stepShard(s,dt,tops){
 if(s.sleep)return;
 s.v[1]-=9.81*dt;s.v=V.mul(s.v,1-.25*dt);s.p=V.mad(s.p,s.v,dt);
 s.q=spinQ(s.q,s.w,dt);
 const n=qrot(s.q,s.n),q0=0;let fl=0;const ws=ROOM.wet;if(ws&&s.p[2]<ws[0]&&s.p[2]>ws[1]&&Math.abs(s.p[0])>.62){fl=-9;if(s.p[1]<-.35){s.sleep=true;return}}for(const T of tops)if(s.p[0]>T.x0&&s.p[0]<T.x1&&s.p[2]>T.z0&&s.p[2]<T.z1&&s.p[1]>T.y-.03&&T.y>fl)fl=T.y;
 const sup=s.ext*Math.sqrt(Math.max(0,1-n[1]*n[1]))*.8+.002;
 if(s.p[2]<ROOM.back+.02){s.p[2]=ROOM.back+.02;s.v[2]*=-.3}
 /* iri kırık yan yüzeylere çarpıp seker */if(s.ext>.012&&s.yan)for(const o of s.yan){const d=colDist(o,s.p);if(d<.004){const nn=colNormal(o,s.p);if(Math.abs(nn[1])<.6){const vn=V.dot(s.v,nn);if(vn<0)s.v=V.mad(s.v,nn,-vn*1.32);s.p=V.mad(s.p,nn,.004-d)}}}
 if(s.p[1]-sup<fl){
  s.p[1]=fl+sup;let tick=0;if(s.v[1]<0){if(s.v[1]<-.7&&s.ext>.005)tick=-s.v[1];s.v[1]=s.v[1]<-.35?-s.v[1]*.28:0}
  const fr=Math.exp(-dt*9);s.v[0]*=fr;s.v[2]*=fr;s.w=V.mul(s.w,Math.exp(-dt*12));
  const sg=n[1]>=0?1:-1,ax=V.cross(n,[0,sg,0]);s.w=V.mad(s.w,ax,dt*160);
  if(V.len(s.v)<.06&&Math.abs(n[1])>.97){s.still+=dt;if(s.still>.12)s.sleep=true}else s.still=0;return tick}
}
