/* ---------- KURTARMA ÇEKİRDEĞİ: bölüm dünyası, ip ve cisim fiziği, kart uçuşu ----------
   Çizim, ses ve kayıt kurtarma.html'dedir. Buradaki her şey sabit adımlı ve tekrarlanabilirdir (Node'da da çalışır).
   Ölçü: 400 x 640 oyun birimi, y aşağı büyür. Zemin y=ZEMIN. */
const KURT=(()=>{
 const ZEMIN=548,EL=[200,600],DT=1/120,G=900,HIZ=860,KR=7,IPN=7,MUR=1100;
 const clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot;
 /* yük: yarıçap, kütle, sekme */
 const YUK={yem:[13,.5,.35],agirlik:[17,3,.12],sandik:[17,1.6,.18],varil:[17,1.8,.15],fener:[12,.7,.15]};
 /* kart türü: 0 Normal, 1 Nadir (zincir keser), 2 Epik (düğme, buz ve kilitten geçer), 3 Efsanevi (altın mekanizma), 4 Destansı (hepsi) */
 const gerek=e=>e.t=='altin'?3:e.t=='ip'&&e.s==2?1:0;
 const yapar=(k,e)=>k==4||(e.t=='altin'?k==3:e.t=='ip'&&e.s==2?k>=1:true),delen=k=>k==2||k==4;
 /* ---- kurulum ---- */
 function kur(L){const W={n:L.n,t:0,kart:null,E:[],B:[],sig:{},ev:[],bekle:[],acik:false,cx:L.cx||200,yemli:L.tur==0,vurulan:0};
  L.E.forEach((o,i)=>{const e={...o,i,done:false,ac:0};
   if(e.t=='ip'){const N=[];for(let j=0;j<=IPN;j++){const q=[e.x,e.y+e.L*j/IPN];N.push([...q,...q])}e.N=N;e.r=e.yuk?YUK[e.yuk][0]:4;e.w=e.yuk?YUK[e.yuk][1]:.2;e.kes=-1;e.ang=0}
   if(e.t=='varil'){W.B.push({yuk:'varil',x:e.x,y:e.y,vx:0,vy:0,r:17,m:1.8,a:0,va:0,e:i,uyku:0});}
   W.E.push(e)});konum(W);for(let i=0;i<60;i++){W.t=0;ipler(W)}return W}
 /* hareketli ve açılan parçaların anlık yeri */
 function konum(W){for(const e of W.E){if(e.t=='duvar'||e.t=='buz'||e.t=='kasa'||e.t=='gecit'){let x=e.x,y=e.y;if(e.T){const u=Math.sin(W.t*6.28318/e.T+(e.ph||0));x+=(e.mx||0)*u;y+=(e.my||0)*u}
    if(e.t=='gecit'){const f=e.ac*e.ac*(3-2*e.ac);x+=(e.dx||0)*f;y+=(e.dy||0)*f}e.vx=e.X==null?0:(x-e.X)/DT;e.vy=e.Y==null?0:(y-e.Y)/DT;e.X=x;e.Y=y}
   else if(e.t=='cark')e.A=(e.ph||0)+W.t*6.28318/e.T;else if(e.T&&(e.t=='dugme'||e.t=='kilit')){const u=Math.sin(W.t*6.28318/e.T+(e.ph||0));e.X=e.x+(e.mx||0)*u;e.Y=e.y+(e.my||0)*u}else if(e.t!='ip'){e.X=e.x;e.Y=e.y}}}
 const kati=e=>!e.yok&&(e.t=='duvar'||e.t=='gecit'||e.t=='buz'||e.t=='kasa');
 const isar=(W,s)=>s==null?false:(Array.isArray(s)?s:[s]).every(q=>W.sig[q]);
 /* ---- ipler: Verlet; yük son düğümdedir ---- */
 function ipler(W){for(const e of W.E){if(e.t!='ip')continue;const N=e.N,n=N.length;if(!n)continue;const ruz=Math.sin(W.t*1.3+e.x*.05)*6;
   for(let j=e.bag?0:1;j<n;j++){const p=N[j],vx=(p[0]-p[2])*.996,vy=(p[1]-p[3])*.996;p[2]=p[0];p[3]=p[1];p[0]+=vx+ruz*DT*DT;p[1]+=vy+G*DT*DT}
   const l=e.L/IPN;for(let it=0;it<10;it++){N[0][0]=e.x;N[0][1]=e.y;for(let j=1;j<n;j++){const a=N[j-1],b=N[j],dx=b[0]-a[0],dy=b[1]-a[1],d=hyp(dx,dy)||1e-6,f=(d-l)/d,wa=j==1?0:1,wb=e.kes<0&&j==n-1&&e.yuk?.18:1,s=wa+wb;a[0]+=dx*f*wa/s;a[1]+=dy*f*wa/s;b[0]-=dx*f*wb/s;b[1]-=dy*f*wb/s}}
   if(e.kes<0&&e.yuk){const a=N[n-2],b=N[n-1];e.ang=Math.atan2(a[0]-b[0],b[1]-a[1])}}
  /* kopan ipin yükte kalan ucu */
  for(const b of W.B)if(b.K&&b.K.length>1){const N=b.K,l=b.kl;for(let j=1;j<N.length;j++){const p=N[j],vx=(p[0]-p[2])*.985,vy=(p[1]-p[3])*.985;p[2]=p[0];p[3]=p[1];p[0]+=vx;p[1]+=vy+G*DT*DT;if(p[1]>ZEMIN-1)p[1]=ZEMIN-1}for(let it=0;it<5;it++){N[0][0]=b.x+Math.sin(b.a)*b.r;N[0][1]=b.y-Math.cos(b.a)*b.r;for(let j=1;j<N.length;j++){const a=N[j-1],q=N[j],dx=q[0]-a[0],dy=q[1]-a[1],d=hyp(dx,dy)||1e-6,f=(d-l)/d*(j==1?1:.5);q[0]-=dx*f;q[1]-=dy*f;if(j>1){a[0]+=dx*f;a[1]+=dy*f}}}}}
 function kopar(W,e,j,vx=0,vy=0){if(e.kes>=0)return;e.kes=j;const N=e.N,l=e.L/IPN,p=N[Math.min(j,N.length-1)],son=N[N.length-1],alt=N.slice(j+1);
  W.ev.push({k:'kes',x:p[0],y:p[1],e,zincir:e.s==2});N.forEach((q,i)=>{if(i<N.length-1)q[2]-=vx*DT*.30});
  if(e.yuk){const Y=YUK[e.yuk],b={yuk:e.yuk,x:son[0]-Math.sin(e.ang)*Y[0],y:son[1]+Math.cos(e.ang)*Y[0],vx:(son[0]-son[2])/DT+vx*.018,vy:(son[1]-son[3])/DT,r:Y[0],m:Y[1],a:e.ang,va:vx*.004,e:e.i,uyku:0};b.K=alt.reverse().map(q=>q.slice());b.kl=l;W.B.push(b);e.cisim=b}
  e.N=N.slice(0,j+1);tamam(W,e)}
 /* ---- görev, işaret ve zincirleme ---- */
 function tamam(W,e){if(e.done)return;e.done=true;e.dt=W.t;const X=e.X??e.x,Y=e.Y??e.y;
  if(e.t=='dugme'||e.t=='plaka'||e.t=='altin'||e.t=='kilit')W.ev.push({k:e.t=='kilit'?'kilit':e.t=='altin'?'altin':'bas',x:X,y:Y,e});
  if(e.sg!=null){W.sig[e.sg]=true;W.ev.push({k:'isaret',x:X,y:Y,e,s:e.sg})}
  if(e.gor)W.ev.push({k:'gorev',x:X,y:Y,e})}
 function patla(W,x,y){W.ev.push({k:'patla',x,y});const R=92;for(const e of W.E){if(e.t=='ip'&&e.kes<0){for(let j=0;j<e.N.length;j++)if(hyp(e.N[j][0]-x,e.N[j][1]-y)<R){kopar(W,e,Math.max(1,Math.min(j,IPN-1)),(e.N[j][0]-x)*2);break}}
    else if((e.t=='kasa'||e.t=='buz')&&!e.yok){const px=clamp(x,e.X,e.X+e.w),py=clamp(y,e.Y,e.Y+e.h);if(hyp(px-x,py-y)<R)kir(W,e)}else if((e.t=='dugme'||e.t=='kilit')&&!e.done&&hyp(e.X-x,e.Y-y)<R)tamam(W,e)}
  for(const b of W.B){const d=hyp(b.x-x,b.y-y);if(d<R*1.3&&d>.1){const f=(1-d/(R*1.4))*560/Math.sqrt(b.m);b.vx+=(b.x-x)/d*f;b.vy+=(b.y-y)/d*f-120;b.uyku=0;if(b.yuk=='varil'&&!b.fit&&!b.sil)b.fit=.18}}}
 const kir=(W,e)=>{e.yok=true;W.ev.push({k:e.t=='buz'?'buz':'kasa',x:e.X+e.w/2,y:e.Y+e.h/2,e});if(e.gor)tamam(W,e)};
 /* ---- cisimler: daire; duvar, zemin ve birbirleriyle çarpışır ---- */
 function cisimler(W){for(const b of W.B){if(b.sil)continue;if(b.fit){b.fit-=DT;if(b.fit<=0){b.sil=true;patla(W,b.x,b.y);continue}}
   b.vy+=G*DT;b.x+=b.vx*DT;b.y+=b.vy*DT;b.a+=b.va*DT;let yer=false,sert=0;
   const carp=(nx,ny,d,vx=0,vy=0)=>{b.x+=nx*d;b.y+=ny*d;const rx=b.vx-vx,ry=b.vy-vy,vn=rx*nx+ry*ny;if(vn<0){sert=Math.max(sert,-vn);const e=-vn>60?YUK[b.yuk][2]:0;b.vx-=nx*vn*(1+e);b.vy-=ny*vn*(1+e);const tx=-ny,ty=nx,vt=(b.vx-vx)*tx+(b.vy-vy)*ty,mu=Math.min(Math.abs(vt),Math.max(6,-vn*.35))*Math.sign(vt);b.vx-=tx*mu*.5;b.vy-=ty*mu*.5;b.va+=((vt/b.r)-b.va)*.18}if(ny<-.6)yer=true};
   if(b.y+b.r>ZEMIN){carp(0,-1,b.y+b.r-ZEMIN);if(b.yuk=='yem'&&W.yemli&&!b.yer){b.yer=true;W.ev.push({k:'yem',x:b.x,y:b.y,b})}}if(b.x-b.r<6)carp(1,0,6-b.x+b.r);if(b.x+b.r>394)carp(-1,0,b.x+b.r-394);
   for(const e of W.E){if(!kati(e))continue;const px=clamp(b.x,e.X,e.X+e.w),py=clamp(b.y,e.Y,e.Y+e.h);let dx=b.x-px,dy=b.y-py,d=hyp(dx,dy);if(d>=b.r)continue;const s0=sert;if(d<1e-4){const o=[b.y-e.Y,e.Y+e.h-b.y,b.x-e.X,e.X+e.w-b.x],m=Math.min(...o),i=o.indexOf(m);carp(i==2?-1:i==3?1:0,i==0?-1:i==1?1:0,m+b.r,e.vx,e.vy)}else carp(dx/d,dy/d,b.r-d,e.vx,e.vy);
    if(e.t=='kasa'&&b.m>=1.6&&sert>190||e.t=='buz'&&b.m>=1.6&&sert>150){kir(W,e);b.vy*=.6}}
   for(const e of W.E)if(e.t=='tampon'){const dx=b.x-e.x,dy=b.y-e.y,d=hyp(dx,dy);if(d<e.r+b.r){carp(dx/d,dy/d,e.r+b.r-d);const v=Math.max(320,hyp(b.vx,b.vy));b.vx=dx/d*v;b.vy=dy/d*v;W.ev.push({k:'yay',x:e.x+dx/d*e.r,y:e.y+dy/d*e.r,e})}}else if(e.t=='plaka'&&!e.done&&b.m>=.6&&Math.abs(b.x-e.x)<e.w/2+b.r*.4&&Math.abs(b.y+b.r-e.y)<9)tamam(W,e);else if(e.t=='dugme'&&!e.done&&hyp(b.x-e.X,b.y-e.Y)<b.r+15)tamam(W,e);
    else if(e.t=='cark')for(let i=0;i<e.k;i++){const q=kolYak(e,i,b.x,b.y),d=hyp(b.x-q[0],b.y-q[1]);if(d<b.r+5&&d>.01)carp((b.x-q[0])/d,(b.y-q[1])/d,b.r+5-d)}
   for(const o of W.B)if(o!=b&&!o.sil&&o.e>b.e){const dx=b.x-o.x,dy=b.y-o.y,d=hyp(dx,dy),R=b.r+o.r;if(d<R&&d>.01){const nx=dx/d,ny=dy/d,M=b.m+o.m,vn=(b.vx-o.vx)*nx+(b.vy-o.vy)*ny;b.x+=nx*(R-d)*o.m/M;b.y+=ny*(R-d)*o.m/M;o.x-=nx*(R-d)*b.m/M;o.y-=ny*(R-d)*b.m/M;if(vn<0){const j=-vn*1.25/M;b.vx+=nx*j*o.m;b.vy+=ny*j*o.m;o.vx-=nx*j*b.m;o.vy-=ny*j*b.m;o.uyku=0;if(-vn>120)for(const[q,z]of[[b,o],[o,b]])if(q.yuk=='varil'&&!q.fit&&z.m>=1.6||q.yuk=='varil'&&!q.fit&&z.yuk=='fener')q.fit=.55;}}
     if(d<R+3&&(b.yuk=='varil'&&o.yuk=='fener'||b.yuk=='fener'&&o.yuk=='varil')){const q=b.yuk=='varil'?b:o;if(!q.fit){q.fit=.55;W.ev.push({k:'fitil',x:q.x,y:q.y})}}}
   if(sert>110)W.ev.push({k:'carp',x:b.x,y:b.y+b.r*.8,g:Math.min(1,sert/500),yuk:b.yuk});if(b.yuk=='varil'&&!b.fit&&sert>430)b.fit=.4;
   if(yer){b.vx*=1-1.6*DT;b.va*=1-2.2*DT}b.uyku=hyp(b.vx,b.vy)<16?b.uyku+DT:0}
  W.B=W.B.filter(b=>!b.sil)}
 const kolYak=(e,i,x,y)=>{const a=e.A+i*Math.PI/e.k,c=Math.cos(a),s=Math.sin(a),u=clamp((x-e.x)*c+(y-e.y)*s,-e.R,e.R);return[e.x+c*u,e.y+s*u]};
 /* ---- kart ---- */
 function yolYap(Y){/* parmak çizgisi: karta bağlanır, eşit aralığa indirilir, titremesi alınır */
  Y=(Y||[]).filter(q=>q&&isFinite(q[0])&&isFinite(q[1]));if(Y.length<2)return null;const a=Y[0],dx=EL[0]-a[0],dy=EL[1]-a[1];let l=0;Y=Y.map((q,i)=>{if(i)l+=hyp(q[0]-Y[i-1][0],q[1]-Y[i-1][1]);const t=Math.min(1,l/90),w=1-t*t*(3-2*t);return[clamp(q[0]+dx*w,4,396),q[1]+dy*w]});
  const R=[Y[0].slice()];let p=Y[0],kal=5,top=0;for(let i=1;i<Y.length;){const ux=Y[i][0]-p[0],uy=Y[i][1]-p[1],d=hyp(ux,uy);if(d<kal){kal-=d;p=Y[i++]}else{p=[p[0]+ux/d*kal,p[1]+uy/d*kal];R.push(p);top+=5;kal=5;if(top>=MUR)break}}
  let P=R;for(let it=0;it<3;it++)P=P.map((q,i)=>i&&i<P.length-1?[q[0]*.5+(P[i-1][0]+P[i+1][0])*.25,q[1]*.5+(P[i-1][1]+P[i+1][1])*.25]:q);
  const u=P[P.length-1];return P.length<9||hyp(u[0]-EL[0],u[1]-EL[1])<42?null:P}
 function at(W,P,k){if(W.kart||!P)return false;W.kart={k,P,s:0,x:P[0][0],y:P[0][1],ox:0,oy:0,wx:0,wy:0,vx:0,vy:0,a:0,t:0,yol:true,v:HIZ*.72,vur:0};W.ev.push({k:'at',x:EL[0],y:EL[1]});return true}
 const kesis=(ax,ay,bx,by,cx,cy,dx,dy)=>{const d=(bx-ax)*(dy-cy)-(by-ay)*(dx-cx);if(!d)return false;const u=((cx-ax)*(dy-cy)-(cy-ay)*(dx-cx))/d,v=((cx-ax)*(by-ay)-(cy-ay)*(bx-ax))/d;return u>=0&&u<=1&&v>=0&&v<=1};
 function kartAdim(W){const c=W.kart;if(!c)return;const px=c.x,py=c.y;c.t+=DT;
  for(const e of W.E)if(e.t=='pervane'&&!isar(W,e.kap)&&c.x>e.x&&c.x<e.x+e.w&&c.y>e.y&&c.y<e.y+e.h){if(c.yol){c.wx+=e.fx*DT;c.wy+=e.fy*DT}else{c.vx+=e.fx*DT;c.vy+=e.fy*DT}}
  if(c.yol){c.v+=(HIZ-c.v)*Math.min(1,DT*9);c.s+=c.v*DT/5;c.ox+=c.wx*DT;c.oy+=c.wy*DT;c.wx*=1-1.2*DT;c.wy*=1-1.2*DT;const n=c.P.length-1,i=Math.min(n-1,c.s|0),f=Math.min(1,c.s-i),a=c.P[i],b=c.P[i+1];c.x=a[0]+(b[0]-a[0])*f+c.ox;c.y=a[1]+(b[1]-a[1])*f+c.oy;const d=hyp(b[0]-a[0],b[1]-a[1])||1;c.vx=(b[0]-a[0])/d*c.v+c.wx;c.vy=(b[1]-a[1])/d*c.v+c.wy;if(c.s>=n)c.yol=false}
  else{c.vy+=G*.75*DT;c.vx*=1-.5*DT;c.vy*=1-.3*DT;c.x+=c.vx*DT;c.y+=c.vy*DT}
  const hz=hyp(c.vx,c.vy);c.a+=(14+hz*.012)*DT;
  const sek=(nx,ny,d,e,res=.5)=>{c.x+=nx*d;c.y+=ny*d;const vn=c.vx*nx+c.vy*ny;if(vn<0){c.vx-=nx*vn*(1+res);c.vy-=ny*vn*(1+res);c.vx*=.86;c.vy*=.86}c.yol=false;c.vur++;W.ev.push({k:'sek',x:c.x-nx*KR,y:c.y-ny*KR,m:e.m||e.t,nx,ny,g:Math.min(1,Math.abs(vn)/700),e})};
  /* hedefler: aynı adımda önce ip, sonra düğme */
  for(const e of W.E){if(e.done&&e.t!='ip')continue;
   if(e.t=='ip'&&e.kes<0){let j=-1;for(let q=1;q<e.N.length;q++)if(kesis(px,py,c.x,c.y,e.N[q-1][0],e.N[q-1][1],e.N[q][0],e.N[q][1])){j=q;break}
     if(j>0){if(yapar(c.k,e)){kopar(W,e,Math.min(j,IPN-1),c.vx,c.vy);W.vurulan++}else{const s=Math.sign(px-e.N[j][0])||1;W.ev.push({k:'olmaz',x:c.x,y:c.y,e,g:1});sek(s,0,KR,{m:'metal'},.5)}continue}
     if(e.yuk){const b=e.N[e.N.length-1],bx=b[0]-Math.sin(e.ang)*e.r,by=b[1]+Math.cos(e.ang)*e.r,d=hyp(c.x-bx,c.y-by);if(d<e.r+KR&&d>.01){b[2]-=c.vx*DT*.10;sek((c.x-bx)/d,(c.y-by)/d,e.r+KR-d,{m:e.yuk=='agirlik'?'metal':'ahsap'},.4)}}}
   else if(e.t=='dugme'||e.t=='altin'||e.t=='kilit'){const R=e.t=='altin'?20:e.t=='kilit'?17:17,d=hyp(c.x-e.X,c.y-e.Y);if(d<R+KR*.6){if(e.kap&&!isar(W,e.kap))continue;if(yapar(c.k,e)){tamam(W,e);W.vurulan++;if(!delen(c.k)){sek((c.x-e.X)/(d||1),(c.y-e.Y)/(d||1),0,{m:'metal'},.3);c.vx*=.4;c.vy*=.4}}else{W.ev.push({k:'olmaz',x:c.x,y:c.y,e,g:3});sek((c.x-e.X)/(d||1),(c.y-e.Y)/(d||1),R+KR-d,{m:'metal'},.5)}}}
   else if(e.t=='tampon'){const dx=c.x-e.x,dy=c.y-e.y,d=hyp(dx,dy);if(d<e.r+KR&&d>.01){sek(dx/d,dy/d,e.r+KR-d,{m:'yay'},1);const v=Math.max(620,hyp(c.vx,c.vy));const q=hyp(c.vx,c.vy)||1;c.vx*=v/q;c.vy*=v/q;W.ev.push({k:'yay',x:c.x,y:c.y,e})}}
   else if(e.t=='cark')for(let i=0;i<e.k;i++){const q=kolYak(e,i,c.x,c.y),d=hyp(c.x-q[0],c.y-q[1]);if(d<KR+5&&d>.01){sek((c.x-q[0])/d,(c.y-q[1])/d,KR+5-d,{m:'metal'},.7);break}}}
  for(const b of W.B){const dx=c.x-b.x,dy=c.y-b.y,d=hyp(dx,dy);if(d<b.r+KR&&d>.01){if(b.yuk=='varil'&&!b.fit){b.fit=.6;W.ev.push({k:'fitil',x:b.x,y:b.y})}b.vx+=c.vx*.10/b.m;b.vy+=c.vy*.05/b.m;b.uyku=0;sek(dx/d,dy/d,b.r+KR-d,{m:b.yuk=='agirlik'?'metal':'ahsap'},.35)}}
  for(const e of W.E){if(!kati(e))continue;const qx=clamp(c.x,e.X,e.X+e.w),qy=clamp(c.y,e.Y,e.Y+e.h);let dx=c.x-qx,dy=c.y-qy,d=hyp(dx,dy);if(d>=KR)continue;if(e.t=='buz'){kir(W,e);W.vurulan++;if(delen(c.k))continue}if(d<1e-3){dx=px-qx;dy=py-qy;d=hyp(dx,dy)||1}sek(dx/d,dy/d,Math.max(0,KR-Math.min(d,KR)),e,.45)}
  if(c.x<KR+2)sek(1,0,KR+2-c.x,{m:'tas'},.6);if(c.x>398-KR)sek(-1,0,c.x-398+KR,{m:'tas'},.6);
  if(!c.yol&&c.y>ZEMIN+6&&c.vy>0||c.y<-60||c.y>680||c.t>4||c.vur>7){W.ev.push({k:'bitti',x:c.x,y:c.y});W.kart=null}}
 function adim(W){W.t+=DT;for(const e of W.E){if(e.t=='gecit'){const h=isar(W,e.kap)?1:0;if(h&&!e.ac)W.ev.push({k:'gecit',x:e.X+e.w/2,y:e.Y+e.h/2,e});e.ac+=clamp(h-e.ac,-DT/.55,DT/.55)}if((e.t=='dugme')&&e.done&&e.sure&&W.t-e.dt>e.sure){e.done=false;W.sig[e.sg]=false;W.ev.push({k:'geri',x:e.X,y:e.Y,e})}}
  konum(W);ipler(W);kartAdim(W);cisimler(W)}
 /* bütün görevler: gor işaretliler ve (doyurma görevinde) yemin yere inmesi */
 const kalan=W=>W.E.filter(e=>e.gor&&!e.done).length+(W.yemli&&!W.B.some(b=>b.yer)?1:0),toplam=L=>L.E.filter(e=>e.gor).length+(L.tur==0?1:0);
 const durgun=W=>!W.kart&&!W.B.some(b=>b.fit||b.uyku<.35)&&!W.E.some(e=>e.t=='gecit'&&e.ac>0&&e.ac<1&&isar(W,e.kap));
 return{ZEMIN,EL,DT,G,HIZ,KR,YUK,MUR,gerek,yapar,delen,kur,adim,yolYap,at,kalan,toplam,durgun,kolYak,isar,kati}})();
if(typeof module!='undefined')module.exports=KURT;
