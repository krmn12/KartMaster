/* ---------- ENGELLER: oyuncu ile düzenek arasındaki katı cisimler. 300 bölüme tohumla dağıtılır, çizimden bağımsızdır ----------
   Doğrudan atış engele çarpar; kart kavis verilerek yandan dolaştırılır ya da engelin hareketi beklenir. */
/* kavis: k -1..1 → yolun ortasındaki yana açılma (m). D uzaklık. İvme sabittir, çözücü hedefi yine tutturur */
const KAVIS={en:D=>clamp(.17*D,.78,1.5),
 /* istenen açılmayı tam veren yanal ivme. Yana giden hız ileri hızdan çalar, uçuş uzar: ivme gerçek süreye göre hesaplanır.
    Bu düzeltme olmadan güçlü kaviste kart hedefe varamadan yana savruluyordu */
 fal(D,v,k){const B=k*KAVIS.en(D),q=4*B/D,T=ucusSn(D,v)*Math.sqrt(1+q*q);return 8*B/(T*T)},
 /* kartın u (0..1) anındaki yaklaşık yeri: önizleme, bölüm doğrulaması ve otomatik oyuncu kullanır */
 yer(a,b,B,T,u){const k=4*u*(1-u),dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1,e=B/KAVIS.en(l);/* kartın kendi dönüşünden gelen doğal sağa açılma da eklenir (gerçek uçuştan ölçüldü) */B+=.0033*l*l*(1+.4*e*e);return[a[0]+dx*u+B*k*(-dz/l),a[1]+(b[1]-a[1])*u+Math.min(.55,.62*T*T)*k,a[2]+dz*u+B*k*(dx/l)]}};
const ENGEL=(()=>{
 const EL=L=>[.12,1.32,KULE.PZ+L.mes-.62];
 /* engelin t anındaki merkezi ve dönüşü */
 const kepA=(f,t)=>{const g=clamp(Math.sin(6.283185*(t/f.T+f.f))*2.4,-1,1);return(g*(1.5-.5*g*g)+1)/2};
 function konum(b,t){const f=b.fn;if(!f)return{p:b.p0,a:0};if(f.w)return{p:b.p0,a:f.w*t+(f.a0||0)};/* kepenk: açık ve kapalı uçlarda bekler */if(f.kp)return{p:[b.p0[0]+f.ax*kepA(f,t),b.p0[1],b.p0[2]],a:0};if(f.sar){const q=f.sar*Math.sin(6.283185*(t/f.T+f.f));return{p:[f.px+Math.sin(q)*f.l,f.py-Math.cos(q)*f.l,b.p0[2]],z:q,a:0}}const g=Math.sin(6.283185*(t/f.T+(f.f||0)))-Math.sin(6.283185*(f.f||0));return{p:[b.p0[0]+(f.ax||0)*g,b.p0[1]+(f.ay||0)*g,b.p0[2]],a:0}}
 const ic=(b,k,q,m)=>{let x=q[0]-k.p[0],y=q[1]-k.p[1],z=q[2]-k.p[2];if(k.z){const c=Math.cos(k.z),s=Math.sin(k.z);[x,y]=[x*c+y*s,-x*s+y*c]}if(k.a){const c=Math.cos(k.a),s=Math.sin(k.a);[x,z]=[x*c-z*s,x*s+z*c]}const h=b.yh;return Math.abs(x)<h[0]+m&&Math.abs(y)<h[1]+m*.5&&Math.abs(z)<h[2]+m};
 /* a'dan q'ya B açıklığıyla giden kart t0 anında atılırsa yol açık mı */
 function acik(E,a,q,B,t0,m=.075){const T=V.len(V.sub(q,a))/15.5;for(let i=2;i<30;i++){const u=i/30,p=KAVIS.yer(a,q,B,T,u);for(const b of E)if(!b.gone&&Math.abs(p[2]-b.p0[2])<b.yh[2]+(b.fn&&b.fn.w?b.yh[0]:0)+.12&&ic(b,konum(b,t0+u*T),p,m))return false}return true}
 const KS=[0,.2,-.2,.35,-.35,.5,-.5,.65,-.65,.8,-.8,.95,-.95];
 /* hedefe açık bir yol: [k, t0] ya da null */
 function yol(E,a,q,t0=0,sure=0,m){const en=KAVIS.en(V.len(V.sub(q,a)));for(let t=0;t<=sure;t+=.12)for(const k of KS)if(acik(E,a,q,k*en,t0+t,m))return[k,t];return null}
 /* hedefe giden birbirinden farklı (ayrı yandan ya da belirgin farklı kavisle) açık yol sayısı, en çok 2 */
 function yolSay(E,a,q,sure,m){const en=KAVIS.en(V.len(V.sub(q,a)));let i0=null;for(let t=0;t<=sure;t+=.45)for(const k of KS)if((i0==null||Math.abs(k-i0)>=.3)&&acik(E,a,q,k*en,t,m)){if(i0!=null)return 2;i0=k}return i0==null?0:1}
 /* kart p noktasında, t anında engele değiyor mu: atış önizlemesi hareketli engelin o andaki yerini de bilir */
 const deger=(E,p,t,m=.034)=>E.find(b=>!b.gone&&Math.abs(p[2]-b.p0[2])<b.yh[2]+(b.fn&&b.fn.w?b.yh[0]:0)+.06&&ic(b,b.ask?{p:b.p}:konum(b,t),p,m));
 /* ---- bölüm planı ---- */
 const AD={direk:'Direk',pano:'Pano',cift:'İki direk',yarik:'Yarık',kayan:'Kayan direk',asansor:'İnip çıkan pano',kol:'Dönen kol',sarkac:'Sarkaç',cam:'Cam ve direk',halat:'Askıdaki kapı',capraz:'Çapraz sıra',alcak:'Alçak duvar',kepenk:'Açılıp kapanan kapı'};
 /* her basamağın yeni ya da öne çıkan engeli: önce tek tek öğretilir (0-10), sonra birleşir */
 const TEMA=[['direk'],['cift'],['cam'],['halat'],['kayan'],['capraz'],['yarik'],['asansor'],['sarkac'],['kepenk'],['kol'],['kayan','direk'],['pano','direk'],['yarik'],['sarkac','direk'],['kepenk'],['cift'],['kol','direk'],['asansor','direk'],['cam','pano'],['capraz'],['kayan','kayan'],['kepenk','direk'],['sarkac','pano'],['yarik'],['kol','pano'],['halat'],['asansor','kayan'],['kepenk','direk'],['kol','kayan']];
 const HRK=['kayan','asansor','kol','sarkac','kepenk'],TEKK=['yarik','capraz','cift','halat'];
 /* otomatik oyuncunun takıldığı bölümler: 1 yalnız ince direk, 2 engelsiz */
 const HAF={37:1,69:1,75:1,114:1,126:1,134:1,135:1,138:1,140:1,181:1,182:1,187:1,200:1,204:1,215:1,226:1,236:1,247:1,269:1,275:1,298:1};
 /* oyun motorunda zor çıkan bölümlerde ek deneme kartı */
 const PAY=new Set([]);
 const PL=[];(()=>{let son='';for(const L of BOLUM){const n=L.n,k=L.kad,i=(n-1)%10,R=rng(n*193+71);for(let j=0;j<5;j++)R();const har=/ [xyzord],/.test(L.pad||''),P=[];
  if(HAF[n]==1)P.push('direk');else if(n>1&&!HAF[n]){let a;
   if(n==2)a='direk';else if(n==3)a='alcak';else{
    /* basamağın 1., 4., 7. ve 10. bölümü kendi engelini öne çıkarır; aradakiler daha önce öğrenilenlerden gelir */
    let H=k?[...new Set(TEMA.slice(0,Math.min(k,11)).map(t=>t[0]))].concat('pano','alcak'):['direk','pano','alcak'];if(k>6)H=H.filter(x=>x!='alcak'&&x!='direk');if(k>9)H=H.concat(HRK);/* ileride hareketli engeller ağır basar */
    if(har)H=H.filter(x=>!HRK.includes(x));H=H.filter(x=>x!=son);const T=TEMA[k];a=i%3==0&&k&&!(har&&HRK.includes(T[0]))&&T[0]!=son?T[0]:H[R()*H.length|0]}
   P.push(a);son=a;const T=TEMA[k],p2=k<3?0:mix(.10,.62,(k-3)/26);
   if(!TEKK.includes(a)&&(i%3==0&&T[1]&&a==T[0]||R()<p2)){const I=['direk','pano','kayan','sarkac'].filter(x=>x!=a&&(!har||!HRK.includes(x))&&(k>8||x!='sarkac'));const c=T[1]&&i%3==0&&!(har&&HRK.includes(T[1]))?T[1]:I[R()*I.length|0];P.push(c)}}
  PL.push({tur:P,yon:R()<.5?-1:1,t:R(),f:R(),R0:n*389+17});L.engel=P;if(P.length&&n>3)L.kart+=PAY.has(n)?5:2}})();
 const MT=['t','t','s','s','t','s','s','m','s','m','s','t','m','s','t'];
 function kur(G,L){G.eng=[];const P=PL[L.n-1];if(!P||!P.tur.length)return;const W=G.W,PZ=KULE.PZ,PY=KULE.PY,R=rng(P.R0),a=EL(L),D=L.mes-.62,en=KAVIS.en(D),mat=MT[L.d];
  /* hedefler: kapatılacak doğrultu */const H=(G.hedefler.length?G.hedefler:G.parca).filter(b=>!b.pad||!b.pad.oz||b.pad.oz<.5),T=H.length?H:G.hedefler;let x0=1e9,x1=-1e9,y1=PY;for(const b of T){x0=Math.min(x0,b.p[0]-b.sh.R*.6);x1=Math.max(x1,b.p[0]+b.sh.R*.6);y1=Math.max(y1,b.p[1]+b.sh.R*.7)}const orta=L.g=='h'?T[R()*T.length|0].p.slice():[(x0+x1)/2,(PY+y1)/2,PZ];
  const E=G.eng,cz=(s,q=orta)=>{const u=1-s/Math.max(1,a[2]-q[2]);/* engel, kavissiz atılan kartın gerçekten geçtiği yere konur (kartın doğal kayması dahil) */return KAVIS.yer(a,q,0,V.len(V.sub(q,a))/15.5,u)};
  const ek=(k,sh,p,yh,dim,o={})=>{if(o.fn&&!o.fn.w){/* salınım merkezi istenen yerde kalsın */const g=o.fn.kp?0:Math.sin(6.283185*o.fn.f);p=[p[0]+(o.fn.ax||0)*g,p[1]+(o.fn.ay||0)*g,p[2]]}const b=W.add(sh,{p,q:o.q,st:true,kin:!!o.fn,fr:.5,u:{k:'e_'+k,eng:1,mat:o.mat||mat,dim,yh,p0:p.slice(),mv:!!o.fn,fn:o.fn,d:L.d,kir:0,ek:1}});E.push(b);if(o.fn&&o.fn.sar)b.p=konum(b,0).p;return b};
  const boy=y=>Math.max(1.25,y+.30);
  const direk=(x,z,r,h,o={})=>ek('direk',RB.prism(12,r,h/2),[x,h/2,z],[r,h/2,r],[r,h/2],o),pano=(x,z,w,h,o={},y=h/2)=>ek('pano',RB.box(w/2,h/2,.035),[x,y,z],[w/2,h/2,.035],[w/2,h/2,.035],o);
  /* s: hedefe uzaklık; ek kaidelere değmesin */
  const yakP=(x,z,w)=>G.pads.some(p=>Math.abs(p.p[0]-x)<p.dim[0]+w+.06&&Math.abs(p.p[2]-z)<p.dim[2]+.16);
  const zor=L.kad/29,yn=P.yon,mak=f=>en*4*f*(1-f)*.80-.085; /* bu orandaki en geniş yarım engel */
  const yerles=(tur,f,yn,q)=>{const s=Math.max(.95,f*D),[x,,z]=cz(s,q),m=Math.max(.12,mak(s/D)),gen=Math.min(m,mix(.55,.95,zor)*m),h=boy(y1);
   if(yakP(x,z,.25))return false;
   switch(tur){
    case'direk':direk(x+yn*.02,z,HAF[L.n]?.09:Math.min(.17,mix(.11,.15,zor)),h);break;
    case'pano':pano(x+yn*gen*.25,z,Math.min(gen*1.5,1.1),h);break;
    case'alcak':{const w=clamp((x1-x0)*.62,.36,Math.min(1.1,gen*1.6)),hh=L.g=='h'?h:mix(PY+.10,y1,.42);pano(x,z,w,Math.max(1.0,hh));break}
    case'cift':{const g=.32,r=.08;direk(x-yn*.02,z,r+.05,h);direk(x+yn*g*1.45,z-.12,r,h);direk(x-yn*(g*1.6+.04),z+.10,r,h);break}
    case'yarik':{const w=mix(.42,.30,zor),gx=yn*clamp(m*.62,.24,.58),ww=.62;pano(x+gx-yn*(w/2+ww/2),z,ww,h);pano(x+gx+yn*(w/2+.22),z,.44,h);break}
    case'kayan':{const A=mix(.32,.55,zor)*Math.min(1.2,m+.2);direk(x,z,.12,h,{fn:{ax:A,T:mix(3.6,2.5,zor)*(1+P.t*.2),f:P.f}});break}
    case'asansor':{const w=Math.min(1.25,x1-x0+.5),hh=.62,y=(orta[1]+PY+.2)/2;pano(x,z,w,hh,{fn:{ay:.62,T:mix(4.0,2.9,zor),f:P.f}},y);for(const s of[-1,1])direk(x+s*(w/2+.05),z,.035,h+.7);break}
    case'kol':{const l=Math.min(.75,m+.15),y=cz(s,q)[1]-.02;ek('kol',RB.box(l,.16,.045),[x,y,z],[l,.16,.045],[l,.16,.045],{fn:{w:yn*mix(1.5,2.3,zor)}});direk(x,z,.045,y-.17);break}
    case'sarkac':{const A=.62,py=y1+1.35,l=py-cz(s,q)[1],T=mix(3.0,2.3,zor),fn={sar:A,T,f:P.f,px:x,py,l};ek('tokmak',RB.lathe(10,[[.13,-.17],[.19,-.08],[.19,.08],[.13,.17]]),[x,py-l,z],[.18,.17,.18],[.19,.17],{fn,mat:'m'});ek('cubuk',RB.box(.018,l/2-.09,.018),[x,py-l/2+.08,z],[.018,l/2-.09,.018],[.018,l/2-.09,.018],{fn:{...fn,l:l/2-.08},mat:'m'});for(const s of[-1,1])direk(x+s*(1.05),z,.04,py);ek('kiris',RB.box(1.12,.05,.05),[x,py+.05,z],[1.12,.05,.05],[1.12,.05,.05]);break}
    case'cam':{const w=Math.min(1.3,Math.max(.7,gen*1.7));ek('cam',RB.box(w/2,h/2-.04,.02),[x,h/2,z],[w/2,h/2,.02],[w/2,h/2-.04,.02],{mat:'c'});for(const s of[-1,1])direk(x+s*(w/2+.03),z,.028,h+.03);direk(x+yn*.03,z-.42,.10,h);break}
    case'halat':{const w=Math.min(1.15,x1-x0+.45),hh=.78,y=orta[1]+.03,top=y+hh/2+.42;for(const s of[-1,1])direk(x+s*(w/2+.10),z,.04,top);ek('kiris',RB.box(w/2+.18,.045,.045),[x,top,z],[w/2+.18,.045,.045],[w/2+.18,.045,.045]);const b=W.add(RB.box(w/2-.02,hh/2,.03),{p:[x,y,z],den:120,fr:.5,sl:false,u:{k:'e_pano',eng:1,ask:1,mat:'t',dim:[w/2-.02,hh/2,.03],yh:[w/2,hh/2,.03],p0:[x,y,z],d:L.d,kir:0,ek:1,da:1.2,hp:9}});E.push(b);for(const s of[-1,1])G.KUR.ip(null,[x+s*(w/2-.12),top-.045,z],b,[s*(w/2-.12),hh/2,0],.375,'halat');break}
    case'kepenk':{/* ortadan ayrılan iki kanat: kapalıyken yandan, açıkken ortadan geçilir */const pw=clamp(m*.5,.17,.32),T=mix(4.4,3.2,zor);for(const s of[-1,1]){pano(x+s*pw/2,z+s*.05,pw,h,{fn:{kp:1,ax:s*pw*.96,T,f:P.f}});direk(x+s*(pw*2+.04),z,.030,h+.12)}ek('kiris',RB.box(pw*2+.08,.045,.05),[x,h+.14,z],[pw*2+.08,.045,.05],[pw*2+.08,.045,.05]);break}
    case'capraz':for(let i=0;i<3;i++)direk(x+yn*(i*.30-.03),z+(i-1)*.30,.095,h);break}
   return true};
  const q2=L.g=='h'&&T.length>1?T.find(b=>Math.abs(b.p[0]-orta[0])>.3):null;
  P.tur.forEach((t,i)=>{for(const f of i?[.52,.58,.46,.40]:[mix(.30,.38,P.t),.42,.26,.48])if(yerles(t,Math.max(f,1.0/D+(i?.22:0)),i?-yn:yn,i&&q2?q2.p:orta))break});
  /* adalet: her hedefe geniş paylı en az bir açık yol, hedeflerin çoğuna da ikinci bir seçenek kalmalı; yoksa son engel kalkar.
     Pay (kart yolunun çevresindeki boşluk) ilk basamakta 16 cm, son basamakta 10 cm */
  const payi=mix(.16,.10,zor),say=()=>{const X=G.hedefler,S=X.length>10?X.filter((_,i)=>i%Math.ceil(X.length/10)==0):X,ge=E.filter(b=>!b.ask&&b.mat!='c'),sr=E.some(e=>e.fn)?4.5:0;let ok=0,alt=0;for(const b of S){const c=yolSay(ge,a,b.p,sr,payi);if(c)ok++;if(c>1)alt++}return{ok,alt,n:S.length}};
  const lazim=q=>(L.g=='y'?q.ok>=q.n*.75:q.ok==q.n)&&q.alt>=q.n*.5;let it=0;while(E.length&&!lazim(say())&&it++<12){const b=E.pop();W.remove(b);if(b.k=='e_pano'&&b.ask)for(const j of G.rope.filter(j=>j.b==b)){G.rope.splice(G.rope.indexOf(j),1);W.joints.splice(W.joints.indexOf(j),1)}}
  /* doğrudan yol hâlâ genişse, açık hedeflerin önüne ince direkler eklenir (çözüm yolu kapanmadan) */
  const L0=G.hedefler;for(let i=0;i<4&&E.length&&L.kad+1>i&&!HAF[L.n];i++){const A=L0.filter(b=>acik(E,a,b.p,0,0,.05));if(A.length<=L0.length*.34)break;const q=A[R()*A.length|0].p,f=[.36,.50,.44,.30][(i+P.R0)%4],s=Math.max(1,f*(a[2]-q[2])),[x,,z]=cz(s,q);if(yakP(x,z,.12)||E.some(e=>Math.abs(e.p0[0]-x)<e.yh[0]+.16&&Math.abs(e.p0[2]-z)<.16+(e.fn&&e.fn.w?e.yh[0]:0)))continue;const b=direk(x,z,mix(.09,.13,R()),boy(y1));if(!lazim(say())){E.pop();W.remove(b)}}
  /* hiç engel kalmadıysa her zaman çözülebilen ince direk */
  if(!E.length&&!yakP(...[0,2].map(i=>cz(.34*D)[i]),.15)){const[x,,z]=cz(.34*D);direk(x+yn*.03,z,.09,boy(y1));if(!lazim(say()))W.remove(E.pop())}}
 return{kur,yol,yolSay,acik,deger,konum,EL,PL,AD,KS}})();
