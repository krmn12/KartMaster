/* ---------- DÜELLO HAKEMİ: turlar, atış hesabı, puan ve maç akışı ----------
   Aynı dosyayı sunucu (sunucu/sunucu.js) ve oyun yükler. Çevrimiçi maçta puanı yalnız sunucu verir: oyuncu sonuç göndermez,
   parmağının çizdiği yolu ve bıraktığı anı gönderir; uçuş burada, oyunun kendi kart fiziğiyle (physics.js) hesaplanır.
   Tarayıcıya özel hiçbir şey kullanılmaz. */
const DUEL=(()=>{
 const SURUM=1,ATIS=5,SURE=9000,BIRAK=.16,UZK=7.5,GOZ=[0,1.56,0],BAK=[0,1.62,-7.5],EL=[.10,1.34,-.62],HIZ=15.5,TANY=.30;
 const HALKA=[[.09,100],[.19,70],[.30,45],[.42,25]],CAN=120;
 /* ekran oranına göre görüş açısı: her telefonda yanlarda aynı genişlik görünür, kimse daha geniş görmez */
 const oran=a=>clamp(+a||.46,.40,.80),fov=a=>2*Math.atan(TANY/oran(a));
 const kam=()=>M.look(GOZ,BAK);
 /* ---- tur: tohumdan üretilir, iki oyuncu birebir aynı düzeni görür ---- */
 function tur(tohum,no){
  const R=rng((tohum^Math.imul(no+1,2654435761))|0),yy=R()<.5?-1:1,a=(x,y)=>x+(y-x)*R(),T={no,uz:no>=ATIS,h:[],e:[],ruz:0};
  const tahta=(x,y,o={})=>T.h.push({k:'t',x,y,r:.42,ax:0,ay:0,w:0,f:0,...o}),can=(x,y,o={})=>T.h.push({k:'c',x,y,r:.11,ax:0,ay:0,w:0,f:0,...o}),ruz=(p,q)=>{T.ruz=+(a(p,q)*(R()<.5?-1:1)).toFixed(2)};
  const direk=(x,o={})=>T.e.push({x,y:1.15,z:-4.4,hx:.15,hy:1.15,hz:.11,ax:0,w:0,f:0,...o});
  if(no==0)tahta(a(-.6,.6),a(1.5,2.0));
  else if(no==1){tahta(0,a(1.5,2.0),{ax:a(.6,.85),w:6.283/a(3.6,4.4),f:a(0,6.28)});ruz(.5,1.0)}
  else if(no==2){const x=a(-.25,.25);tahta(x,a(1.45,1.8));direk(x*.57+.05,{});can(yy*a(1.05,1.35),a(2.0,2.5))}
  else if(no==3){tahta(yy*.35,a(1.5,1.9),{ax:a(.5,.7),ay:a(.12,.25),w:6.283/a(2.8,3.4),f:a(0,6.28)});can(-yy*a(1.1,1.4),a(1.1,1.5));ruz(.8,1.6)}
  else if(no==4){tahta(-.72,a(1.4,2.0),{ay:a(.2,.32),w:6.283/a(2.8,3.6),f:a(0,6.28)});can(.75,a(1.5,2.1),{ax:a(.25,.45),w:6.283/a(2.6,3.4),f:a(0,6.28)});direk(0,{ax:.62,w:6.283/a(3.4,4.2),f:a(0,6.28)});ruz(.9,1.8)}
  else{tahta(0,a(1.4,2.1),{r:.42,ax:a(.6,1.0),ay:a(.1,.25),w:6.283/a(2.2,3.0),f:a(0,6.28)});ruz(1.0,2.0)}
  return T}
 const yer=(h,t)=>[h.x+h.ax*Math.sin(h.w*t+h.f),h.y+(h.ay||0)*Math.sin(h.w*t*1.3+h.f)];
 /* ---- parmak yolu -> atış. Y: [[x,y,ms]..] ekranın 0-1 aralığında, y aşağı. Geçersizse null ---- */
 function yolTamam(Y){if(!Array.isArray(Y)||Y.length<3||Y.length>48)return false;let s=-1;for(const q of Y){if(!Array.isArray(q)||q.length!=3||!q.every(Number.isFinite)||q[0]<-.2||q[0]>1.2||q[1]<-.2||q[1]>1.2||q[2]<s)return false;s=q[2]}return s-Y[0][2]>=40&&s-Y[0][2]<=2e4}
 function atis(Y,asp){
  if(!yolTamam(Y))return null;const a=Y[0],b=Y[Y.length-1],as=oran(asp);if(a[1]-b[1]<.085)return null;
  const ty=TANY/as,c=kam(),d=V.norm(M.dir(c,[(b[0]*2-1)*TANY,(1-b[1]*2)*ty,-1]));if(d[2]>-.2)return null;const k=(-UZK-GOZ[2])/d[2],q=V.mad(GOZ,d,k);q[0]=clamp(q[0],-3.2,3.2);q[1]=clamp(q[1],.15,4.2);
  /* yayın yanı ve büyüklüğü: çizginin düz çizgiden en büyük sapması */
  const X=(b[0]-a[0])*as,Z=b[1]-a[1],l=Math.hypot(X,Z)||1;let m=0;for(const p of Y){const e=((p[1]-a[1])*X-(p[0]-a[0])*as*Z)/l;if(Math.abs(e)>Math.abs(m))m=e}
  let B=m/as*2*TANY*4.0;B=Math.abs(B)<.05?0:clamp(B,-1.25,1.25);
  const D=V.len(V.sub(q,EL)),T=D/(HIZ*.94),fal=-8*B/(T*T),n0=V.norm([-.16,.96,.22]),spin=47,v=solveThrow(EL,q,n0,spin,HIZ,fal,[1,0,0]);return{p:EL.slice(),v,n0,spin,fal,q,B}}
 const adim=(s,r,dt)=>{const w=WIND;WIND=r;flightStep(s,dt);WIND=w};
 const engelde=(e,t,p)=>Math.abs(p[0]-(e.x+e.ax*Math.sin(e.w*t+e.f)))<e.hx+.034&&Math.abs(p[1]-e.y)<e.hy+.01&&Math.abs(p[2]-e.z)<e.hz+.012;
 /* ---- uçuş: t0 = bırakma anı (sn, tur başından). İlk değdiği şey sonucu belirler ---- */
 function uc(T,A,t0){const s={p:A.p.slice(),v:A.v.slice(),n0:A.n0,spin:A.spin,fal:A.fal,fy:[1,0,0]},H=1/480;let o=s.p;t0+=BIRAK;
  for(let i=1;i<1200;i++){o=s.p;adim(s,T.ruz,H);const t=t0+i*H;for(let j=0;j<T.e.length;j++)if(engelde(T.e[j],t,s.p))return{tip:'engel',j,t,p:s.p,v:s.v,puan:0};
   if(o[2]>-UZK&&s.p[2]<=-UZK){const f=(o[2]+UZK)/(o[2]-s.p[2]),p=V.mix(o,s.p,f);let en=null;T.h.forEach((h,j)=>{const c=yer(h,t),d=Math.hypot(p[0]-c[0],p[1]-c[1]);if(d<=h.r+.012){const x=h.k=='c'?CAN:(HALKA.find(q=>d<=q[0])||HALKA[3])[1];if(!en||x>en.puan)en={tip:h.k=='c'?'can':'hedef',j,t,p,v:s.v,puan:x,d}}});if(en)return en}
   if(s.p[1]<.01||s.p[2]<-UZK-1.6)return{tip:'bos',t,p:s.p,v:s.v,puan:0}}
  return{tip:'bos',t:t0+2.5,p:s.p,v:s.v,puan:0}}
 /* ---- maç: taşıyıcıdan bağımsız. o: {tohum, simdi():ms, zamanla(ms,f)->iptal, yolla(i,msg), bitti(r), gecikme(i):ms} ---- */
 function Mac(o){
  const K=[0,1].map(()=>({skor:0,atis:[],bag:true,sab:20000,d:0,uz:0,ptr:0}));let no=-1,T=null,bas=0,faz='hazir',ip=null,bek=null,son=null;const t0=o.simdi();
  const her=m=>{o.yolla(0,m);o.yolla(1,m)},kur=(ms,f)=>{ip&&ip();ip=o.zamanla(ms,()=>{ip=null;f()})};
  const durum=i=>({k:'durum',sen:i,no,T:faz=='atis'?T:null,bas,sure:SURE,faz,skor:K.map(p=>p.skor),atis:K.map(p=>p.atis.map(a=>a.puan)),attim:!!K[i].atis[no],simdi:o.simdi(),macBas:t0});
  function basla(){kur(600,()=>sonraki())}
  function sonraki(){if(faz=='bitti')return;/* kopan oyuncu varsa yeni tur başlamaz: süresi dolana dek beklenir */const yok=K.findIndex(p=>!p.bag);if(yok>=0){faz='bekle';return}
   no++;T=tur(o.tohum,no);faz='atis';bas=o.simdi()+(no?1900:3200);her({k:'tur',no,T,bas,sure:SURE,uz:no>=ATIS,simdi:o.simdi()});kur(bas-o.simdi()+SURE+450,turSon)}
  function atisAl(i,m){const p=K[i];if(faz!='atis'||!m||m.no!==no||p.atis[no])return'yok';const g=o.simdi()-bas;if(g<0)return'erken';
   /* geriye tarih atılamaz: bildirilen an, sunucunun ölçtüğü ağ gecikmesinin izin verdiği aralığa sıkıştırılır */const gec=Math.min(400,Math.max(0,o.gecikme?o.gecikme(i):0)),tt=+m.t;if(!Number.isFinite(tt))return'bozuk';const t=clamp(tt,Math.max(0,g-gec-120),Math.min(SURE,g+30));
   const A=atis(m.Y,m.asp);if(!A)return'bozuk';const r=uc(T,A,t/1000);p.skor+=r.puan;p.atis[no]={puan:r.puan,t,tip:r.tip,d:r.d};if(no>=ATIS)p.uz+=r.puan?r.d||0:9;
   her({k:'atis',no,kim:i,puan:r.puan,tip:r.tip,j:r.j??-1,t:Math.round(t),vur:Math.round((r.t-t/1000)*1000),skor:K.map(q=>q.skor),yer:r.p.map(v=>+v.toFixed(4))});
   if(K[0].atis[no]&&K[1].atis[no])kur(Math.max(900,(r.t-t/1000)*1000+900),turSon);return'tamam'}
  function turSon(){if(faz!='atis')return;faz='ara';for(const p of K)if(!p.atis[no]){p.atis[no]={puan:0,tip:'sure'};if(no>=ATIS)p.uz+=9}
   her({k:'turson',no,skor:K.map(p=>p.skor),puan:K.map(p=>p.atis[no].puan)});const fark=K[0].skor-K[1].skor;
   if(no>=ATIS-1&&(fark||no>=ATIS+4)){let kz=fark>0?0:fark<0?1:-1;/* beş ek atış da eşitse merkeze daha yakın atan kazanır */if(kz<0&&Math.abs(K[0].uz-K[1].uz)>1e-4)kz=K[0].uz<K[1].uz?0:1;kur(1300,()=>bitir(kz,'puan'))}else kur(1500,sonraki)}
  function bitir(kz,neden){if(faz=='bitti')return;faz='bitti';ip&&ip();bek&&bek();son={k:'bitti',kazanan:kz,neden,skor:K.map(p=>p.skor),atis:K.map(p=>p.atis.map(a=>a?a.puan:0)),sure:o.simdi()-t0};o.bitti&&o.bitti(son,K)}
  function koptu(i){const p=K[i];if(faz=='bitti'||!p.bag)return;p.bag=false;p.kop=o.simdi();o.yolla(1-i,{k:'rakip',bag:false,kalan:p.sab});if(!K[1-i].bag){/* ikisi de koptuysa kısa sürede maç iptal */}p.ipt=o.zamanla(p.sab,()=>{if(!p.bag)bitir(K[1-i].bag?1-i:-1,'baglanti')})}
  function dondu(i){const p=K[i];if(faz=='bitti')return;if(!p.bag){p.bag=true;p.sab=Math.max(3000,p.sab-(o.simdi()-p.kop));p.ipt&&p.ipt();o.yolla(1-i,{k:'rakip',bag:true})}o.yolla(i,durum(i));if(faz=='bekle'&&K[0].bag&&K[1].bag){faz='ara';kur(1200,sonraki)}}
  return{basla,atisAl,koptu,dondu,birak:i=>bitir(1-i,'cekildi'),durum,K,kapat(){ip&&ip();K.forEach(p=>p.ipt&&p.ipt());faz='bitti'},get no(){return no},get T(){return T},get bas(){return bas},get faz(){return faz}}}
 /* ---- antrenman rakibi: oyuncuyla aynı girişi üretir (parmak yolu), aynı hesaptan geçer ---- */
 function botYol(T,t,ust,R=Math.random){const h=T.h[R()<.8?0:T.h.length-1],vs=t+BIRAK+.52,c=yer(h,vs),g=()=>(R()+R()+R()-1.5)*2/3,q=[c[0]+g()*ust-T.ruz*.11*(.5+R()*.6),c[1]+g()*ust*.8,-UZK],asp=.46,m=M.inv(kam()),e=M.pt(m,q),x=(e[0]/-e[2]/TANY+1)/2,y=(1-e[1]/-e[2]/(TANY/asp))/2,yan=T.e.length&&R()<.75?(R()<.5?-1:1)*.20:(R()-.5)*.02,Y=[];for(let i=0;i<=12;i++){const u=i/12;Y.push([mix(.56,x,u)+yan*Math.sin(Math.PI*u),mix(.80,y,u),Math.round(u*260)])}return{Y,asp}}
 return{SURUM,ATIS,SURE,BIRAK,UZK,GOZ,BAK,EL,TANY,HALKA,CAN,oran,fov,kam,tur,yer,atis,uc,adim,engelde,Mac,botYol,yolTamam}})();
if(typeof module!='undefined')module.exports=DUEL;
