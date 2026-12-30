/* ---------- KULE YIKIMI: kurallar, malzemeler, kart etkileri, düzenek kurucular. Çizimden bağımsızdır ---------- */
const KULE=(()=>{
 const PX=0,PY=.85,PZ=-4.5,S0=.24;
 /* den: kg/m3, fr: sürtünme, kir: bu çarpma hızında kırılır (m/s) */
 const MAT={
  t:{ad:'tahta',den:150,fr:.55,yan:1,kes:1},s:{ad:'taş',den:420,fr:.68},b:{ad:'buz',den:230,fr:.07,kir:3.4,gev:1,eri:1},c:{ad:'cam',den:190,fr:.38,kir:1.9,gev:1},
  m:{ad:'metal',den:520,fr:.36,met:1},k:{ad:'kristal',den:260,fr:.42,kir:2.9,gev:1},e:{ad:'obsidyen',den:560,fr:.6},p:{ad:'patlayıcı',den:170,fr:.5,pat:1},a:{ad:'altın',den:420,fr:.62,kor:1}};
 const HEDEF={h:'Hedefleri düşür',y:'Kulenin %#\'ini düşür',k:'Kırılganların hepsini kır',p:'Bütün varilleri patlat'};
 /* kart türleri: hepsi fizik motoruna gerçekten etki eder */
 const TUR={kesici:['Kesici','Tahtayı ve zinciri keser, arkadakine geçer'],darbe:['Darbe','Çok ağır vurur, taşı çatlatır'],ates:['Ateş','Tahtayı yakar, buzu eritir, varili ateşler'],buz:['Buz','Dokunduğunu dondurur: kaygan ve kırılgan olur'],simsek:['Şimşek','Yakındaki parçalara sıçrar, metalde uzağa gider, mıknatısı bozar'],
  manyetik:['Manyetik','Metal parçaları öne çeker'],zaman:['Zaman','Dört saniye her şeyi yavaşlatır'],patlama:['Patlama','Çarptığı yerde patlar'],golge:['Gölge','Dört parçanın içinden geçerek vurur'],ruzgar:['Rüzgâr','Hafif parçaları topluca savurur']};
 const q90=[0,0,Math.SQRT1_2,Math.SQRT1_2],qx90=[Math.SQRT1_2,0,0,Math.SQRT1_2],qy=a=>[0,Math.sin(a/2),0,Math.cos(a/2)];

 function Sim(L,seed=1){
  const W=RB.World(),R=rng(seed*31+7),pads=[],parca=[],G={W,L,pads,parca,cards:[],rope:[],stat:[],mag:[],alan:[],lav:[],t:0,real:0,yavas:0,atis:0,son:0,bitti:null,kayip:null,deb:[],ev:[],on:{},shield:[]};
  const ev=(k,o)=>{if(G.on[k])G.on[k](o||{});};
  /* ---- parça ekle ---- */
  const MESH=(o)=>o;
  function koy(sh,mat,p,q,o={}){const m=MAT[mat],pad=o.pad||pads[0];const b=W.add(sh,{p,q,den:o.den||m.den,fr:o.fr??m.fr,re:mat=='m'?.05:0,u:{mat,k:o.k||'blok',dim:o.dim,sup:pad?pad.top:PY,pad,hd:!!o.hd,kor:!!m.kor||!!o.kor,kir:o.kir||m.kir||0,hp:mat=='b'?2:1,da:o.da,ince:o.ince,kopya:o.kopya,ren:o.ren,sek:o.sek}});if(!o.yan)parca.push(b);if(pad&&pad.mv)b.sl=false;return b}
  function pad(x,y,z,w,d,o={}){const h=o.h||.09,b=W.add(o.r?RB.prism(16,o.r,h):RB.box(w/2,h,d/2),{p:[PX+x,PY+y-h,PZ+z],st:true,kin:!!o.mv,fr:.62,u:{k:'pad',dim:[w/2,h,d/2,o.r||0],mat:o.mat||'s',mv:!!o.mv,fn:o.mv,p0:[PX+x,PY+y-h,PZ+z],no:pads.length}});b.top=PY+y;b.ox=x;b.oz=z;pads.push(b);return b}
  /* yerel düzlem: x,z,açı -> dünya */
  const yer=(P,x,y,z,f)=>{const c=Math.cos(f.r),s=Math.sin(f.r);return[P.p0[0]+f.x+x*c+z*s,P.top+f.y+y,P.p0[2]+f.z-x*s+z*c]};
  const FR=o=>({x:0,y:0,z:0,r:0,...o});
  /* DESEN: üst satırdan alta. küçük harf küp; '-' ile başlayan satır ince kalas/levha */
  function desen(txt,f,s=S0,dep=1){
   const P=pads[f.pad||0],rows=txt.split('/'),qq=qy(f.r);let y=0;
   for(const r0 of rows.slice().reverse()){const ince=r0[0]=='-',kisa=r0[0]=='=',r=ince||kisa?r0.slice(1):r0,n=r.length,h=ince?s*.17:kisa?s*.25:s*.5,off=(n-1)/2;
    for(let d=0;d<dep;d++){const z=(d-(dep-1)/2)*s*1.01;
     for(let i=0;i<r.length;i++){const c=r[i];if(c=='.'||c==' ')continue;let e=i;if(ince||kisa)while(e+1<r.length&&r[e+1]==c)e++;const cx=((i+e)/2-off)*s*1.004,w=(e-i+1)*s/2-.002,at=(yy=h)=>yer(P,cx,y+yy,z,f);
      const o={pad:P};let m=c.toLowerCase();
      if(ince||kisa){const M=m=='x'?'t':m;koy(RB.box(w,h-.0004,s*.46),M,at(),qq,{...o,k:'levha',dim:[w,h,s*.46],ince:1,hd:m=='x'})}
      else if(c=='l'||c=='i'||c=='j'){const M=c=='l'?'t':c=='i'?'m':'b';koy(RB.box(s*.15,h,s*.3),M,at(),qq,{...o,k:'direk',dim:[s*.15,h,s*.3],ince:1})}
      else if(c=='L'||c=='Q'){koy(RB.prism(10,s*.27,h),c=='L'?'s':'c',at(),qq,{...o,k:'sutun',dim:[s*.27,h]})}
      else if(c=='o'||c=='p'||c=='q')koy(RB.lathe(12,[[s*.40,-h],[s*.47,0],[s*.40,h]]),c=='o'?'t':c=='p'?'p':'m',at(),qq,{...o,k:'varil',dim:[s*.47,h],den:c=='q'?330:0})
      else if(c=='g')koy(RB.lathe(10,[[s*.20,-h],[s*.42,-h*.1],[s*.17,h*.72],[s*.22,h]]),'c',at(),qq,{...o,k:'vazo',dim:[s*.42,h],kir:1.7,den:150})
      else if(c=='z')koy(RB.lathe(6,[[s*.30,-h],[s*.36,h*.2],[0,h*1.35]]),'k',yer(P,cx,y+h,z,f),qq,{...o,k:'kristal',dim:[s*.36,h]})
      else if(c=='a')koy(RB.lathe(8,[[s*.40,-h],[s*.40,-h*.6],[s*.26,h*.3],[s*.12,h]]),'a',at(),qq,{...o,k:'aslan',dim:[s*.4,h]})
      else if(c=='x'||c=='u'||c=='w'||c=='y'){const M={x:'t',u:'m',w:'b',y:'s'}[c];koy(RB.box(s/2-.001,h-.0004,s/2-.001),M,at(),qq,{...o,dim:[s/2,h,s/2],hd:true})}
      else if(c=='h')koy(RB.lathe(8,[[s*.26,-h],[s*.40,-h*.2],[s*.40,h*.3],[s*.2,h]]),'t',at(),qq,{...o,k:'fener',dim:[s*.4,h],den:90,hd:true})
      else if(MAT[m])koy(RB.box(s/2-.001,h-.0004,s/2-.001),m,at(),qq,{...o,dim:[s/2,h,s/2]});
      else throw Error('bilinmeyen harf '+c+' '+txt);
      i=e}}
    y+=h*2}return y}
  /* KURUCULAR */
  const kut=(P,f,m,x,y,z,a,b,c,r=0,o={})=>koy(RB.box(a,b,c),m,yer(P,x,y,z,f),qy(f.r+r),{pad:P,dim:[a,b,c],k:o.k||(b<.05||a<.05?'levha':'blok'),ince:b<.05||a<.05?1:0,...o});
  const KUR={
   jenga(f,P,m,n,k=3){const w=.08,h=.045;for(let r=0;r<n;r++)for(let i=0;i<k;i++){const s=(i-(k-1)/2)*w*2*1.01;kut(P,f,m,r%2?s:0,h+r*h*2,r%2?0:s,r%2?w-.002:w*k,h-.0004,r%2?w*k:w-.002,0,{k:'levha',ince:1})}},
   halka(f,P,m,n,kat,r=.42,h=.11){for(let k=0;k<kat;k++)for(let i=0;i<n;i++){const a=(i+(k%2)*.5)/n*6.283185,w=Math.PI*r/n*.93;kut(P,f,m,Math.cos(a)*r,h+k*h*2,Math.sin(a)*r,.07,h-.0004,w,-a)}},
   spiral(f,P,m,n,a=.22,w=.34){for(let i=0;i<n;i++)kut(P,f,m,0,.045+i*.09,0,w,.0446,.10,i*a,{k:'levha',ince:1})},
   pir3(f,P,m,n,s=.22){for(let k=0;k<n;k++)for(let i=0;i<n-k;i++)for(let j=0;j<n-k;j++)kut(P,f,m,(i-(n-k-1)/2)*s*1.004,s/2+k*s,(j-(n-k-1)/2)*s*1.004,s/2-.001,s/2-.0004,s/2-.001)},
   /* dört direkli katlar */
   kat(f,P,m,n,w=.34,h=.15,L='t'){let y=0;for(let k=0;k<n;k++){for(const a of[-1,1])for(const b of[-1,1])kut(P,f,m,a*(w-.05),y+h,b*(w*.62-.05),.045,h-.0004,.045,0,{k:'direk',ince:1});y+=h*2;kut(P,f,L,0,y+.03,0,w,.0296,w*.62,0,{k:'levha',ince:1});y+=.06}return y},
   pagoda(f,P,m,n,w=.50,L='t'){let y=0;for(let k=0;k<n;k++){const q=w*(1-k*.17),h=.11-.008*k;for(const a of[-1,1])for(const b of[-1,1])kut(P,f,m,a*q*.62,y+h,b*q*.42,.05,h-.0004,.05,0,{k:'direk',ince:1});y+=h*2;koy(RB.lathe(4,[[q*1.30,-.035],[q*.90,.035]]),L,yer(P,0,y+.035,0,f),qy(f.r),{pad:P,k:'cati',dim:[q*1.30,.035,q*.90],ince:1});y+=.07}return y},
   kemer(f,P,m,r=.42,n=7){const w=.09,d=.13;for(const s of[-1,1])for(let k=0;k<2;k++)kut(P,f,m,s*r,.12+k*.24,0,w,.1196,d);for(let i=0;i<n;i++){const a0=Math.PI*i/n+.003,a1=Math.PI*(i+1)/n-.003,q=(a,R,z)=>[Math.cos(a)*R,Math.sin(a)*R,z],Vv=[];for(const z of[-d,d])for(const[a,R]of[[a0,r-w],[a0,r+w],[a1,r+w],[a1,r-w]])Vv.push(q(a,R,z));const sh=RB.shape(Vv,[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]);const c=sh.com;koy(sh,m,yer(P,c[0],.48+c[1],0,f),qy(f.r),{pad:P,k:'ozel'})}},
   domino(f,P,m,n,g=.17,h=.20){for(let i=0;i<n;i++)kut(P,f,m,(i-(n-1)/2)*g,h,0,.028,h-.0004,.12,0,{k:'levha',ince:1})},
   daire(f,P,m,n,r=.36,h=.20){for(let i=0;i<n;i++){const a=i/n*6.283185;kut(P,f,m,Math.cos(a)*r,h,Math.sin(a)*r,.028,h-.0004,.10,-a+Math.PI/2,{k:'levha',ince:1})}},
   /* yatık varil piramidi, iki takozla */
   yatik(f,P,m,n,r=.125){const c=r*Math.cos(Math.PI/12),sh=RB.prism(12,r,.17);let q=[Math.SQRT1_2,0,0,Math.SQRT1_2];const a=qy(f.r);q=[a[3]*q[0],a[1]*q[3],-a[1]*q[0],a[3]*q[3]];for(let k=0;k<n;k++)for(let i=0;i<n-k;i++)koy(sh,m,yer(P,(i-(n-k-1)/2)*r*2*1.0,c+k*r*1.70,0,f),q,{pad:P,k:'varily',dim:[r,.17]});for(const s of[-1,1])kut(P,f,'t',s*(n*r+.035),.04,0,.03,.0396,.15,0,{ince:1})},
   merdiven(f,P,m,n,s=.2){for(let i=0;i<n;i++)for(let k=0;k<=i;k++)kut(P,f,m,(i-(n-1)/2)*s*1.004,s/2+k*s,0,s/2-.001,s/2-.0004,s*.6)},
   sut(f,P,m,n,h=.34,r=.075){for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.36;koy(RB.prism(10,r,h),m,yer(P,x,h,0,f),qy(f.r),{pad:P,k:'sutun',dim:[r,h]});kut(P,f,m,x,h*2+.03,0,.12,.0296,.12,0,{k:'levha'})}},
   capraz(f,P,m,n,w=.36){for(let i=0;i<n;i++)for(const s of[-1,1]){const v=i%2;kut(P,f,m,v?s*w*.75:0,.055+i*.11,v?0:s*w*.75,v?.05:w,.0546,v?w:.05,0,{k:'levha',ince:1})}},
   /* tahterevalli: ortadan menteşeli kalas */
   terazi(f,P,l=.7,h=.34,m='t'){const c=yer(P,0,h+.05,0,f);const ay=W.add(RB.prism(3,.16,.14),{p:yer(P,0,.09,0,f),q:qx90,st:true,u:{k:'ayak',dim:[.10,h],h}});G.stat.push({k:'ayak',p:yer(P,0,0,0,f),h});W.bodies.splice(W.bodies.indexOf(ay),1);const b=koy(RB.box(l,.03,.15),m,c,qy(f.r),{pad:P,k:'levha',dim:[l,.03,.15],yan:1,da:.8});for(const z of[-.14,.14])W.joints.push({k:'nokta',a:null,la:V.add(c,[Math.sin(f.r)*z,-.03,Math.cos(f.r)*z]),b,lb:[0,-.03,z]});b.bag=1;return b},
   /* sehpa ve asılı ağırlık */
   sehpa(f,P,w,h,y=0){const o={k:'sehpa',p:yer(P,0,y,0,f),w,h,r:f.r+0};G.stat.push(o);for(const s of[-1,1])W.add(RB.box(.035,h/2,.035),{p:yer(P,s*w,y+h/2,-.0,f),q:qy(f.r),st:true,u:{k:'gizli',mat:'t'}});W.add(RB.box(w+.08,.035,.035),{p:yer(P,0,y+h,0,f),q:qy(f.r),st:true,u:{k:'gizli',mat:'t'}})},
   ip(a,la,b,lb,L,z='zincir'){const j={k:'ip',a,la,b,lb,L,tip:z};W.joints.push(j);G.rope.push(j);return j}};
  G.KUR=KUR;
  /* asılı parça: tür x y(ip uzunluğu) */
  const SEK={gulle:s=>[RB.lathe(8,[[s*.5,-s],[s,-s*.42],[s,s*.42],[s*.5,s]]),'m','gulle',[s,s]],kutu:s=>[RB.box(s,s,s),'t','blok',[s,s,s]],hedef:s=>[RB.box(s,s,s),'t','blok',[s,s,s]],tas:s=>[RB.box(s,s*.8,s),'s','blok',[s,s*.8,s]],varil:s=>[RB.lathe(12,[[s*.85,-s],[s,0],[s*.85,s]]),'p','varil',[s,s]],buz:s=>[RB.box(s,s,s),'b','blok',[s,s,s]],kristal:s=>[RB.lathe(6,[[0,-s*1.4],[s*.7,0],[0,s*1.4]]),'k','gem',[s*.7,s*1.4]],kutuk:s=>[RB.prism(10,s*.55,s*2.4),'t','kutuk',[s*.55,s*2.4]],metal:s=>[RB.box(s,s,s),'m','blok',[s,s,s]],cam:s=>[RB.box(s,s,s),'c','blok',[s,s,s]],fener:s=>[RB.lathe(8,[[s*.6,-s],[s,-s*.2],[s,s*.3],[s*.5,s]]),'t','fener',[s,s]]};
  const genis=(P,f,w)=>f.x||P.dim[3]?w:Math.max(w,P.dim[0]-.07);
  const DIZ={
   /* sehpadan sarkan: asili tur x boy s [adet] [aralik] */
   asili(f,P,tur,h,L,s=.13,n=1,g=.4){const w=genis(P,f,Math.max(.28,(n-1)*g/2+.26));KUR.sehpa(f,P,w,h);for(let i=0;i<n;i++){const[sh,m,k,dim]=SEK[tur](s),x=(i-(n-1)/2)*g,top=yer(P,x,h-.035,0,f);const q=tur=='kutuk'?q90:qy(f.r),hs=tur=='kutuk'?s*.55:k=='gem'?s*1.4:k=='blok'&&m=='s'?s*.8:s,b=koy(sh,m,V.sub(top,[0,L+hs,0]),q,{pad:P,k,dim,hd:tur=='hedef'||tur=='fener',da:.25,den:tur=='gulle'?620:0});if(tur=='kutuk'){for(const e of[-1,1])KUR.ip(null,V.add(top,[e*s*1.5,0,0]),b,[hs,-e*s*1.5,0],L)}else KUR.ip(null,top,b,[0,hs,0],L);b.asi=1;b.sup=Math.max(P.top,b.p[1]-.30)}},
   /* yana çekilmiş bekleyen gülle: ipi kesilince kuleye savrulur */
   gulle(f,P,h,L,yon=-1,s=.13){const w=1.17;KUR.sehpa(f,P,w,h+PY,-PY);const top=yer(P,0,h-.035,0,f),a=.86*yon,c=V.add(top,[Math.sin(a)*(L+s),-Math.cos(a)*(L+s),0]);const[sh,m,k,dim]=SEK.gulle(s);const b=koy(sh,m,c,qy(0),{pad:P,k,dim,den:900,yan:1,da:.1});b.sup=-9;KUR.ip(null,top,b,[-Math.sin(a)*s,Math.cos(a)*s,0],L);const y0=yer(P,yon*w,c[1]-P.top+.05,0,f);KUR.ip(null,y0,b,[yon*s,0,0],Math.max(.02,Math.abs(y0[0]-c[0])-s+.01),'halat');b.ns=0},
   kopru(f,P,n,w,y,m='t',ust=''){const s=w/n;for(const e of[-1,1]){const p=W.add(RB.box(.06,y/2+.02,.16),{p:yer(P,e*(w/2+.07),y/2+.02,0,f),q:qy(f.r),st:true,u:{k:'kutup',dim:[.06,y/2+.02,.16],mat:'s'}});}let pr=null;const B=[];for(let i=0;i<n;i++){const b=kut(P,f,m,(i+.5-n/2)*s,y+.02,0,s/2-.006,.02,.15,0,{k:'levha',yan:1,da:.6});b.sup=-9;B.push(b);for(const z of[-.12,.12]){const c=Math.cos(f.r),q=Math.sin(f.r);if(i==0)W.joints.push({k:'nokta',a:null,la:yer(P,-w/2,y+.02,z,f),b,lb:[-s/2,0,z]});else W.joints.push({k:'nokta',a:pr,la:[s/2,0,z],b,lb:[-s/2,0,z]});if(i==n-1)W.joints.push({k:'nokta',a:b,la:[s/2,0,z],b:null,lb:yer(P,w/2,y+.02,z,f)})}pr=b;b.nc='kopru'+f.x}
    return B},
   /* tavan mıknatısı: metali tutar, şimşek ya da darbe bozar */
   miknatis(f,P,y,tur='metal',s=.13,n=1,g=.42){KUR.sehpa(f,P,genis(P,f,Math.max(.28,(n-1)*g/2+.26)),y+.12);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*g,c=yer(P,x,y,0,f);const b=W.add(RB.prism(12,.11,.05),{p:c,st:true,u:{k:'mik',dim:[.11,.05],mat:'m',acik:true}});G.mag.push(b);const[sh,m,k,dim]=tur=='hedef'?[RB.box(s,s,s),'m','blok',[s,s,s]]:SEK[tur](s);const q=koy(sh,m,V.sub(c,[0,.05+s+.001,0]),qy(0),{pad:P,k,dim,hd:tur=='hedef'});q.tut=b;q.ng=true;q.asi=1;q.sup=Math.max(P.top,q.p[1]-.30)}},
   cark(f,P,y,r,hz=1.2,n=4,m='m'){const c=yer(P,0,y,0,f);G.stat.push({k:'mil',p:c});for(let i=0;i<n/2;i++){const a=i/n*6.283185*1;const b=W.add(RB.box(r,.028,.05),{p:c,q:[0,0,Math.sin(a/2),Math.cos(a/2)],st:true,kin:true,fr:.4,u:{k:'kanat',dim:[r,.028,.05],mat:m,mv:true,don:hz,p0:c}})}},
   /* oyuncu ile düzenek arasında duran taş sütun: ekranı yana çevirip açık yer bulmak gerekir */
   engel(f,P,x,z,h){const p=[PX+x,h/2,PZ+z];W.add(RB.prism(10,.12,h/2),{p,st:true,fr:.6,u:{k:'sutun',dim:[.12,h/2],mat:'s'}})},
   kalkan(f,P,x,y,w,h,amp,per,m='m'){const p=yer(P,x,y,.62,f);const b=W.add(RB.box(w/2,h/2,.02),{p,st:true,kin:true,u:{k:'kalkan',dim:[w/2,h/2,.02],mat:m,mv:amp?true:false,p0:p,fn:amp?{ax:amp,T:per}:null}});G.shield.push(b)},
   kafes(f,P,w=.26,h=.5,ic='h',m='t'){const n=4;for(let i=0;i<n;i++)for(const s of[-1,1]){kut(P,f,m,(i-(n-1)/2)*(w*2/(n-1)),h/2,s*w,.022,h/2-.0004,.022,0,{k:'direk',ince:1,yan:1});if(i%3)kut(P,f,m,s*w,h/2,(i-(n-1)/2)*(w*2/(n-1)),.022,h/2-.0004,.022,0,{k:'direk',ince:1,yan:1})}kut(P,f,m,0,h+.025,0,w+.05,.0246,w+.05,0,{k:'levha',ince:1,yan:1});desen(ic,f,.22)}};
  /* ŞEKİL: SEKIL tablosundaki yapı. Her hücre bir nesne; bloklar tuğla gibi ikişer birleşir. Dokunulana kadar uyur */
  const RNK={r:[1.05,.10,.07],u:[.10,.26,.85],g:[1.25,.74,.12],w:[1.0,.96,.88],k:[.10,.10,.13],y:[.16,.62,.16],o:[1.2,.42,.06],q:[1.15,.36,.62],p:[.46,.14,.95],l:[1,.72,.25],a:[1,.36,.10]};
  KUR.sekil=(f,P,no,s=.19*(L.kuc||1))=>{const rows=SEKIL[no].p.split('/'),n=rows.length,qq=qy(f.r),ilk=parca.length;
   rows.slice().reverse().forEach((r,ri)=>{const y=ri*s+s/2,off=(r.length-1)/2,X=i=>(i-off)*s*1.002;for(let i=0;i<r.length;i++){const c=r[i];if(c=='.')continue;const at=(dx=0)=>yer(P,X(i)+dx,y,0,f),o={pad:P,sek:1},h=s/2-.0004,R=s/2-.001;/* vazo, tabak ve kristalin ağırlık merkezi ortada değildir: tabanı hücreye oturtulur, yoksa üstteki parçanın içine girer */const otur=(sh,...a)=>{a[1]=V.add(a[1],[0,sh.com[1],0]);return koy(sh,...a)};
     if('RUGW'.includes(c))koy(RB.prism(12,R*1.02,h),'m',at(),qq,{...o,k:'teneke',dim:[R,h],den:150,ren:c});
     else if('AEDK'.includes(c))koy(RB.lathe(10,[[R*.42,-h],[R*.86,-h*.62],[R*1.0,0],[R*.86,h*.62],[R*.42,h]]),'t',at(),qq,{...o,k:'meyve',dim:[R,h],den:190,ren:c});
     else if(c=='P'||c=='F')koy(RB.lathe(12,[[R*.85,-h],[R,0],[R*.85,h]]),c=='P'?'p':'t',at(),qq,{...o,k:'varil',dim:[R,h]});
     else if(c=='H')koy(RB.box(R,h,R),'t',at(),qq,{...o,k:'hediye',dim:[R,h,R],den:90,ren:'H'});
     else if(c=='V')otur(RB.lathe(12,[[R*.45,-h],[R*.96,h*.5],[R*.98,h]]),'c',at(),qq,{...o,k:'cini',dim:[R,h],kir:2.1,den:150,ren:'V'});
     else if(c=='C')otur(RB.lathe(10,[[R*.62,-h],[R*.66,h*.15],[R*.26,h]]),'c',at(),qq,{...o,k:'vazo',dim:[R*.66,h],kir:1.7,den:150});
     else if(c=='N')otur(RB.lathe(6,[[R*.72,-h],[R*.86,h*.2],[R*.2,h]]),'k',at(),qq,{...o,k:'kristal',dim:[R*.86,h*.74]});
     else if(c=='B'){/* yan yana B: tek parça buz kiriş, boşluğun üstünden destekler arasına oturur */let e=i;while(r[e+1]==c)e++;const w=(e-i+1)*s/2-.001;koy(RB.box(w,h,R),'b',at((e-i)*s*.501),qq,{...o,k:'blok',dim:[w,h,R]});i=e}
     else{const m='tsbm'.includes(c)?c:'t',cift=c!='t'&&c!='l'&&c!='a'&&r[i+1]==c&&(i+ri)%2==0;const w=cift?s*1.002-.001:R;koy(RB.box(w,h,R),m,at(cift?s*.501:0),qq,{...o,k:RNK[c]?'renk':'blok',dim:[w,h,R],ren:RNK[c]?c:0,den:m=='m'?300:0});if(cift)i++}}});
   for(let i=ilk;i<parca.length;i++)parca[i].sl=true;G.sek={P:parca.slice(ilk),t:0}};
  Object.assign(KUR,DIZ);
  /* ---- bölümü kur ----  parça: '[@x,z,açı][^y][&platform][*derinlik][%boy] desen' ya da '!kurucu a b c' */
  const PDS=L.pad||'2,.8';
  for(const t of PDS.split(';')){const[k,...v]=t.trim().split(' '),a=k.split(',').map(Number);
   if(a.length==2)pad(0,0,0,a[0],a[1]);else{const o={};const e=v[0]&&v[0].split(',');if(e){const n=e.slice(1).map(Number);if(e[0]=='x')o.mv={ax:n[0],T:n[1],f:n[2]||0};if(e[0]=='y')o.mv={ay:n[0],T:n[1],f:n[2]||0};if(e[0]=='z')o.mv={az:n[0],T:n[1],f:n[2]||0};if(e[0]=='d')o.mv={ax:n[0],ay:n[1],T:n[2],f:n[3]||0,orb:2};if(e[0]=='o'){o.mv={ax:n[0],az:n[1],T:n[2],f:n[3]||0,orb:1}}if(e[0]=='r'){o.r=n[0];o.mv=n[1]?{w:n[1]}:null}if(e[0]=='m')o.mat=e[1]}if(!o.mv)delete o.mv;pad(a[0],a[1],a[2],a[3],a[4],o)}}
  for(const t0 of L.p.split(';')){let t=t0.trim();if(!t)continue;const f=FR();let dep=1,s=S0*(L.kuc||1),m;
   while(m=t.match(/^([@^&*%])(\S*)\s+/)){t=t.slice(m[0].length);const v=m[2];if(m[1]=='@'){const a=v.split(',').map(Number);f.x=a[0]||0;f.z=a[1]||0;f.r=a[2]||0}if(m[1]=='^')f.y=+v;if(m[1]=='&')f.pad=+v;if(m[1]=='*')dep=+v;if(m[1]=='%')s=+v}
   if(t[0]=='!'){const a=t.slice(1).split(' '),k=a.shift(),P=pads[f.pad||0];if(!KUR[k])throw Error('kurucu yok '+k);KUR[k](f,P,...a.map(x=>x!==''&&!isNaN(x)?+x:x))}else desen(t,f,s,dep)}
  /* platform dışında başlayan ya da havada duran parça yok; hedef sayıları */
  G.top0=parca.length;G.hedefler=L.g=='h'?parca.filter(b=>b.hd):L.g=='k'?parca.filter(b=>MAT[b.mat].gev):L.g=='p'?parca.filter(b=>b.mat=='p'):parca.filter(b=>!b.kor);G.ger=L.g=='y'?Math.ceil(G.hedefler.length*(L.y||80)/100):G.hedefler.length;G.korunan=parca.filter(b=>b.kor);
  if(typeof ENGEL!='undefined')ENGEL.kur(G,L);else G.eng=[];
  for(const b of parca)b.asil=1;
  /* hareketli platformdaki parçalar platformla aynı hızla başlar */
  for(const b of parca){const f=b.pad&&b.pad.fn;if(!f||b.asi)continue;if(f.w){const d=V.sub(b.p,b.pad.p);b.v=[f.w*d[2],0,-f.w*d[0]];b.w=[0,f.w,0]}else{const k=6.283185/f.T,a=6.283185*(f.f||0);b.v=f.orb==2?[-Math.sin(a)*k*f.ax,Math.cos(a)*k*f.ay,0]:f.orb?[-Math.sin(a)*k*f.ax,0,Math.cos(a)*k*f.az]:[f.ax||0,f.ay||0,f.az||0].map(v=>v*k*Math.cos(a))}}

  /* ---- kırılma ---- */
  function kirildi(b,at){if(b.gone||b.kr)return;b.kr=1;const g=MAT[b.mat].gev;ev('kir',{b,at:at||b.p,mat:b.mat});W.remove(b);b.yok=1;
   const n=G.deb.length<30?(g?3:2):0;let L=[b.sh];const o=b;for(let k=0;k<n;k++){const M=[];for(const s of L){const c=RB.cut(s,V.norm([R()-.5,R()-.5,R()-.5]),(R()-.5)*s.R*.35);if(c)M.push(...c.filter(x=>x.vol>2e-6));else M.push(s)}L=M}
   if(n)for(const s of L){/* parça kendi uzayında kaydırılmış: com */const p=V.add(o.p,qrot(o.q,yerl(s,o.sh)));const d=W.add(s,{p,q:o.q,den:200,fr:.4,sl:false,u:{mat:b.mat,k:'kirik',deb:true,ttl:1.7+R()*.9,yas:0,frz:b.frz,ren:b.ren}});const r=V.sub(p,at||b.p);d.v=V.add(V.mul(o.v,.7),V.mul(V.norm(V.add(r,[0,.05,0])),.5+R()*1.5));d.w=[(R()-.5)*12,(R()-.5)*12,(R()-.5)*12];G.deb.push(d)}}
  /* kesilen parçanın kök şekle göre merkezi */
  function yerl(s,kok){let c=[0,0,0],x=s;while(x&&x!=kok){c=V.add(c,x.com);x=x.ana}return c}
  function kes(b,n,at,it=1){ /* düzlemle ikiye ayır: iki parça da gerçek cisim olarak kalır */
   if(b.gone||!b.im||(b.nes||0)>1)return false;const iq=[-b.q[0],-b.q[1],-b.q[2],b.q[3]],ln=qrot(iq,n),d=clamp(V.dot(n,V.sub(at,b.p)),-b.sh.R*.55,b.sh.R*.55);const c=RB.cut(b.sh,ln,d);if(!c||c.some(s=>s.vol<b.sh.vol*.06))return false;
   const L=c.map((s,i)=>{const x=W.add(s,{p:V.add(b.p,qrot(b.q,s.com)),q:b.q,den:b.m/b.sh.vol,fr:Math.min(b.fr,.22),sl:false,u:{mat:b.mat,k:'kesik',nes:(b.nes||0)+1,sup:b.sup,pad:b.pad,kir:b.kir,hd:false,hp:1,kor:0,burn:0,k0:b.k0||b.k,ren:b.ren,renk:b.hd}});x.v=V.add(b.v,V.mul(n,(i?1:-1)*.0));x.w=b.w.slice();return x});
   for(const j of W.joints)for(const[e,l]of[['a','la'],['b','lb']])if(j[e]==b){const w=W.wp(b,j[l]);let bi=0,bd=1e9;L.forEach((x,i)=>{const q=W.inside(x,...w),k=q?-1:V.len(V.sub(x.p,w));if(k<bd){bd=k;bi=i}});const x=L[bi],iqx=[-x.q[0],-x.q[1],-x.q[2],x.q[3]];j[e]=x;j[l]=qrot(iqx,V.sub(w,x.p))}
   ev('kes',{b,at,n});W.remove(b);b.yok=1;for(const j of W.joints)if(j.dead)j.dead=false;L[1].v=V.mad(L[1].v,V.norm([-n[0],0,-n[2]||.01]),.0);const up=L[0].p[1]>L[1].p[1]?L[0]:L[1];up.v=V.add(up.v,[n[0]*it*.55,.05,-.25*it]);return L}
  RB.cut0=RB.cut;
  /* ---- patlama ---- */
  function patla(p,r,J,kay){ev('patla',{at:p,r});for(const b of W.bodies.slice()){if(!b.im||b.deb||b==kay)continue;const d=V.sub(b.p,p),l=V.len(d);if(l>r+b.sh.R*.4)continue;const k=clamp(1.15-l/r,0,1);if(MAT[b.mat].pat&&!b.fit){b.fit=.10+l*.12;W.wake(b);continue}
    if(b.kir&&k>.12){kirildi(b,p);continue}if(b.mat=='t'&&b.ince&&k>.55&&!b.nes){const n=V.norm([R()-.5,R()*.6+.2,R()-.5]);const q=kes(b,n,b.p,2);if(q)for(const x of q)W.impulse(x,x.p,V.mul(V.norm(V.add(V.sub(x.p,p),[0,.12,0])),J*k*.4*Math.min(1,x.m/1.2)));continue}
    const u=V.norm(V.add(V.mul(d,1/(l||1)),[0,.35,0]));W.impulse(b,V.add(b.p,[(R()-.5)*.04,(R()-.5)*.04,(R()-.5)*.04]),V.mul(u,J*k*Math.min(1,.35+b.m/3)))}
   for(const j of W.joints.slice())if(j.k=='ip'&&V.len(V.sub(V.mix(j.P||W.wp(j.a,j.la),j.Q||W.wp(j.b,j.lb),.5),p))<r*.5)kopar(j,p)
   for(const m of G.mag)if(m.acik&&V.len(V.sub(m.p,p))<r)m.acik=false}
  function kopar(j,at){const i=W.joints.indexOf(j);if(i<0)return;W.joints.splice(i,1);G.rope.splice(G.rope.indexOf(j),1);for(const b of[j.a,j.b])if(b&&b.im)W.wake(b);ev('ip',{at,j})}
  function varilPat(b){if(b.yok)return;b.yok=1;b.kr=1;W.remove(b);patla(b.p.slice(),.85,b.mat=='p'?8.5:6,b)}
  const yak=(b,t,ne=0)=>{if(b.yok||b.burn||!b.im||b.deb)return;const m=MAT[b.mat];if(m.pat){b.fit=b.fit||.35;W.wake(b)}else if(m.eri||b.frz){b.burn=.55;b.er=1}else if(m.yan){b.burn=t;b.ne=ne;ev('yak',{b})}};
  /* ---- kart çarptı ---- her yetenek burada gerçek bir fizik etkisidir */
  const T10={kesici:['kes'],darbe:['darbe'],ates:['yak'],buz:['don'],simsek:['elek'],manyetik:['cek'],zaman:['zaman'],patlama:['patlama'],golge:['golge'],ruzgar:['savur']};
  const yakin=(p,r)=>W.bodies.filter(x=>x.im&&!x.deb&&!x.kor&&V.len(V.sub(x.p,p))<r+x.sh.R*.4);
  const dondur=(x)=>{if(x.frz||x.kor||!x.im||x.deb)return;x.frz=1;x.fr=.035;if(!MAT[x.mat].met)x.kir=x.kir?x.kir*.6:2.6;if(x.burn)x.burn=0;W.wake(x);ev('don',{b:x})};
  const zehirle=(x,t)=>{if(x.zeh||x.kor||!x.im||x.deb||x.yok)return;x.zeh=t;W.wake(x);ev('zehir',{b:x})};
  const mekDur=(sn)=>{G.mekT=Math.max(G.mekT||0,sn)};
  const mikKapat=(p,r)=>{for(const m of G.mag)if(m.acik&&V.len(V.sub(m.p,p))<r){m.acik=false;ev('bozul',{at:m.p,b:m})}};
  const sars=(p,r,g,s=1)=>{for(const x of yakin(p,r)){const k=1-V.len(V.sub(x.p,p))/(r+x.sh.R*.4);W.impulse(x,V.add(x.p,[(R()-.5)*.1,.03,(R()-.5)*.1]),V.mul([(R()-.5)*2,.25,(R()-.5)*2-.35],x.m*g*Math.max(.25,k)*s))}};
  const yukTas=(at,m,n)=>{let y=PY;for(const b of W.bodies)if(b.im&&!b.deb&&Math.hypot(b.p[0]-at[0],b.p[2]-at[2])<.5)y=Math.max(y,b.hi[1]);for(let i=0;i<n;i++){const s=.115,b=W.add(RB.box(s,s*1.3,s),{p:[at[0]+(i-(n-1)/2)*.26,y+.75+i*.16,at[2]-.04],q:qy(R()*.5),den:m=='s'?640:420,fr:.5,sl:false,u:{mat:m,k:'blok',dim:[s,s*1.3,s],sup:-9,ek:1,kir:m=='b'?6:0,hp:9}});b.v=[0,-3.2,0]}ev('duvar',{at:[at[0],y+.7,at[2]],m})};
  function carp(c,b,at,n){if(c.rota&&!c.yt.some(k=>k=='kes'||k=='kesH'||k=='golge')){c.rota=null;c.fal=0}
   if(b.eng){/* engel: kart sekerek döner, ahşaba dik ve hızlı gelirse saplanır, camı kırar */c.hit=(c.hit||0)+1;c.engel=1;const d=V.norm(c.v),hz=V.len(c.v),dik=-V.dot(d,n);b.vur=1;ev('engel',{b,at,n,c,mat:b.mat});if(b.im)W.impulse(b,at,V.mul(d,.9*Math.min(1,hz/14)));if(c.yt.includes('patlama')||c.yt.includes('alevp')){patla(V.mad(at,n,.05),.85,6*c.pow);if(b.mat=='c')kirildi(b,at);return'yok'}if(b.mat=='c'){kirildi(b,at);c.v=V.mul(c.v,.35);return'sek'}
    if(b.mat=='t'&&dik>.72&&hz>8){c.sap={hz,d,b,p:qrot([-b.q[0],-b.q[1],-b.q[2],b.q[3]],V.sub(V.mad(at,d,.012),b.p)),q0:b.q.slice()};return'sap'}
    const vn=V.dot(c.v,n),t=V.mad(c.v,n,-vn),e=b.mat=='m'?.42:.30;c.v=V.add(V.add(V.mul(t,.62),V.mul(n,-vn*e)),V.mul(V.cross(c.n,n),Math.min(1.4,Math.abs(c.spin)*.026)));if(b.fn)c.v=V.mad(c.v,b.v,.6);return'sek'}
   const d=V.norm(c.v),pw=c.pow,yt=c.yt,v=k=>yt.includes(k);const hz=V.len(c.v),dik=-V.dot(d,n),kenar=Math.abs(V.dot(c.n,n));/* kesik: yeterli hız, yüzeye dik geliş ve kartın keskin kenarı önde olmalı */const keser=hz>6.5&&dik>.42&&kenar<.62;let J=5.6*pw*(v('hiz')?1.45:1)*clamp(hz/13,.25,1.25);c.hit=(c.hit||0)+1;b.vur=1;if(!c.isb&&!((b.kin||b.st)&&b.k!='mik')){/* kaideye ya da kalkana çarpmak isabet değildir */c.isb=1;G.isabet=(G.isabet||0)+1;G.isK=c;G.isP=at}const m=MAT[b.mat]||{},ilk=c.hit==1;
   const it=(x,j,p)=>x.im&&W.impulse(x,p||at,V.add(V.mul(d,j),[0,j*.10,0]));const sekme=()=>{c.v=V.mul(V.mad(c.v,n,-1.35*V.dot(c.v,n)),.45);return'sek'};
   if(v('kaos')&&ilk){const L=[['patlama'],['savur'],['donA'],['yakA'],['zincirE'],['deprem'],['duvarS']];const s=L[R()*L.length|0];yt.push(...s);ev('kaos',{at,ad:s[0]})}
   /* yalnız ilk çarpmada çalışan alan yetenekleri */
   if(ilk){
    if(v('zaman'))G.yavas=yt.includes('dur')?6:4,ev('zaman',{at});if(v('dur')){G.dur=1.3;ev('zaman',{at})}
    if(v('agirzemin'))mekYav(5);if(v('sis')){G.sisT=6;ev('sis',{at})}if(v('isik')){G.isikT=8;ev('isik',{at})}if(v('isaret')){G.isaretT=9;ev('isaret',{at})}
    if(v('koru')){G.koruT=8;ev('koru',{at})}if(v('kartver')&&!G.verdi){G.verdi=1;ev('kartver',{n:1})}if(v('yeniden')&&(G.yenN||0)<2&&R()<.5){G.yenN=(G.yenN||0)+1;ev('kartver',{n:1,yen:1})}
    if(v('yercek')){W.g=-3.6;G.yerT=3;for(const x of W.bodies)if(x.im)W.wake(x)}
    if(v('titret')){G.titre={p:at,t:1.3};ev('ses2',{at})}if(v('deprem')){sars([at[0],PY+.5,PZ],2.2,2.1*pw);ev('deprem',{at})}
    if(v('sok')){ev('sok',{at});for(const x of yakin(at,.75)){const u=V.sub(x.p,at),l=V.len(u)||1;W.impulse(x,x.p,V.mul(V.norm(V.add(V.mul(u,1/l),[0,.15,-.35])),x.m*2.6*pw*(1-l/1.3)*Math.min(1,3/x.m)))}}
    if(v('yakA'))for(const x of yakin(at,.42).slice(0,8))yak(x,2.1);if(v('lav'))G.lav.push({p:at.slice(),t:4,r:.34});
    if(v('donA'))for(const x of yakin(at,.75))dondur(x);if(v('kaygan')||v('kopuk')||v('su')||v('suP')||v('sekY'))for(const x of yakin(at,v('suP')?.8:.55)){x.fr=Math.min(x.fr,.05);x.isl=1;if(x.burn&&!x.er){x.burn=0;x.sac=0}if(x.fit!=null&&x.mat=='p')x.fit=null;W.wake(x)}
    if(v('kopuk'))ev('kopuk',{at});if(v('su')||v('suP'))ev('su',{at});if(v('suP')){for(const x of yakin(at,.85)){const u=V.sub(x.p,at),l=V.len(u);W.impulse(x,x.p,V.mul(V.norm(V.add(u,[0,.25,-.2])),8*pw*clamp(1.1-l/.85,0,1)*Math.min(1,.35+x.m/3)))}}
    if(v('zehirA'))for(const x of yakin(at,.55).slice(0,9))zehirle(x,2.6+R()*1.2);
    if(v('duvarB'))yukTas(at,'b',2);if(v('duvarS'))yukTas(at,'s',2);
    if(v('kivilcim')){mekDur(6);mikKapat(at,1.6);for(const x of yakin(at,.7))if(MAT[x.mat].pat){x.fit=x.fit||.3;W.wake(x)}ev('simsek',{at,P:[]})}
    if(v('yanki')){mikKapat(at,2.6);for(const x of yakin(at,1.0))if(x.mat=='c'||x.mat=='k')G.ev.push(()=>kirildi(x,x.p));ev('ses2',{at})}
    if(v('elek'))zincir(b.im?b:null,at,pw);if(v('zincirE'))zincir(b.im?b:null,at,pw,9,1.05);
    if(v('cek')){G.alan.push({p:V.add(at,[0,.2,.75]),t:1.6,J:pw});ev('alan',{at})}if(v('savur'))esinti(at,d,pw);
    if(v('delik')){G.kara={p:V.add(at,[0,.10,.10]),t:2.4,ez:v('ezici')};ev('delik',{at})}
    if(v('diken')){for(const x of yakin(at,.45))if(x.kir)G.ev.push(()=>kirildi(x,at));else if(x.ince&&x.mat=='t'&&x!=b)G.ev.push(()=>kes(x,V.norm([1,.4,.2]),x.p,.4));ev('diken',{at})}
    if(v('ejder')){ev('ejder',{at,d});let k=0;for(const x of W.bodies)if(x.im&&!x.deb&&!x.kor){const r=V.sub(x.p,at),l=V.dot(r,d),q=V.len(V.mad(r,d,-l));if(l>-.4&&l<1.4&&q<.7){W.impulse(x,V.add(x.p,[0,.04,0]),V.mul(V.norm(V.add(d,[(r[0])*.8,.3,0])),6.5*pw*(1-q)*Math.min(1,x.m/1.6)));if(k++<6)yak(x,1.8)}}}
    if(v('patlama')||v('alevp')){const g=v('alevp')?.62:1;patla(V.mad(at,n,.05),.85*Math.sqrt(pw)*(g<1?.75:1),7*pw*g);if(v('alevp')&&!b.gone)yak(b,2);if(v('parcala'))for(const x of yakin(at,.6))if((x.mat=='s'||x.mat=='e')&&!x.nes)G.ev.push(()=>{const L=kes(x,V.norm([R()-.5,.3,R()-.5]),x.p,1);if(L)for(const y of L)y.fr=.5});if(v('buzP')){}else return'yok'}
    if(v('buzP')){G.buzP={p:at.slice(),t:.9}}
    if(v('yansit')){const L=G.hedefler.filter(x=>x!=b&&!dustu(x)&&!x.gone).sort((p,q)=>V.len(V.sub(p.p,at))-V.len(V.sub(q.p,at))).slice(0,2);for(const x of L){W.impulse(x,x.p,V.mul(V.norm(V.add(V.sub(x.p,at),[0,.1,-.25])),4.6*pw));if(x.kir&&x.mat!='b')G.ev.push(()=>kirildi(x,x.p))}ev('isin',{at,P:L.map(x=>x.p.slice())})}}
   if(b.kin||b.st){if(b.k=='mik'&&(v('darbe')||v('elek')||v('zincirE'))&&b.acik){b.acik=false;ev('bozul',{at,b})}ev('carp',{b,at,n,c,mat:b.mat||'s',st:1});if(v('sek')||v('sekY'))return sekSec(c,at,n);return sekme()}
   if((v('kes')||v('kesH'))&&m.kes&&!keser){/* yavaş ya da yandan sıyıran kart kesmez, iter */ev('kesmez',{at,yavas:hz<=6.5});it(b,J*.5);ev('carp',{b,at,n,c,mat:b.mat,guc:1});return sekme()}
   if(v('kes')&&m.kes&&(b.nes||0)<2){const a=(G.atis%2?1:-1)*.42;if(kes(b,V.norm([a,.86,.26]),at,1.6*pw)){c.gec=(c.gec||0)+1;c.v=V.mul(c.v,.82);return c.gec<3?'gec':'sek'}}
   if(v('kesH')&&b.mat=='t'&&(b.ince||b.nes)&&(b.nes||0)<2&&kes(b,V.norm([.3,.9,.2]),at,1)){c.gec=(c.gec||0)+1;return c.gec<5?'gec':'sek'}
   if(v('cekT')&&m.met){if(b.tut){b.tut=null;b.ng=false}W.impulse(b,b.p,V.mul([-d[0],.5,1.1],Math.min(b.m,10)*4*pw));ev('kement',{at});J=0}
   if(v('civi')&&b.mat=='t'){J*=1.7;if(!b.nes&&kes(b,V.norm([1,.05,.12]),at,.2)){for(const x of yakin(at,.2))it(x,J*.4,x.p);ev('carp',{b,at,n,c,mat:'t',guc:2});return'sek'}}
   if(v('darbe')){J*=b.mat=='t'?2.3:3;for(const x of W.near(at,.42))if(x!=b&&x.im&&!x.deb&&V.dot(V.sub(x.p,at),d)>-.05)it(x,J*.38,x.p);if(b.mat=='s'||b.mat=='e'){b.cat=(b.cat||0)+1;if(b.cat>=(b.mat=='e'?2:1)&&!b.nes){it(b,J*.5);const L=kes(b,V.norm([R()-.5,.25,R()-.5]),b.p,1);if(L)for(const x of L){x.fr=.5;it(x,J*.42,x.p)}ev('carp',{b,at,n,c,mat:b.mat,guc:2});return'sek'}}}
   if(v('erit')&&!b.kor){J*=.6;b.burn=1.3;b.er=1;ev('yak',{b})}else if(v('yak')){J*=.75;yak(b,2.1)}
   if(v('don')){J*=.8;for(const x of[b,...W.near(at,.34)])dondur(x)}if(v('zehir'))zehirle(b,2.6);
   if(v('hafif'))for(const x of yakin(at,.38))if(!x.haf&&x.m<7){x.haf=1;x.m*=.35;x.im/=.35;W.wake(x)}if(v('agir')&&!b.ag){b.ag=1;b.m*=3;b.im/=3;b.gs=1.6;W.wake(b);for(const x of W.bodies.slice())if(x.im&&x.ince&&!x.nes&&x.mat!='m'&&x!=b&&x.hi[1]>b.lo[1]-.12&&x.p[1]<b.p[1]&&Math.abs(x.p[0]-b.p[0])<.3)G.ev.push(()=>x.kir?kirildi(x,x.p):kes(x,V.norm([1,.3,.1]),x.p,.3))}
   if(v('yapis')){let y=null,l0=.6;for(const x of W.bodies)if(x.im&&x!=b&&!x.deb&&!x.kor){const l=V.len(V.sub(x.p,b.p));if(l<l0){l0=l;y=x}}if(y){const q=V.mix(b.p,y.p,.5),L=(x)=>qrot([-x.q[0],-x.q[1],-x.q[2],x.q[3]],V.sub(q,x.p));for(const o of[-.05,.05]){const e=[0,o,0];W.joints.push({k:'nokta',a:b,la:V.add(L(b),e),b:y,lb:V.add(L(y),e)})}b.bag=y.bag=1;ev('yapis',{at:q})}J*=1.25}
   if(v('kement')){W.wake(b);if(b.tut){b.tut=null;b.ng=false}W.impulse(b,b.p,V.mul([-d[0]*.9,.42,1.0],Math.min(b.m,9)*3.6*pw));for(const x of W.near(at,.4))if(x!=b&&x.im)W.impulse(x,x.p,V.mul([-d[0],.2,.8],Math.min(x.m,6)*1.3));ev('kement',{at});J=0}
   if(v('golge')){it(b,J*.95);if(b.kir)kirildi(b,at);c.gec=(c.gec||0)+1;ev('carp',{b,at,n,c,mat:b.mat});return c.gec<4?'gec':'sek'}
   if(v('cek'))J*=.55;if(v('savur'))J*=.6;if(v('elek'))J*=.95;
   it(b,J);ev('carp',{b,at,n,c,mat:b.mat,guc:v('darbe')||v('deprem')?2:1});
   if(!b.gone&&b.kir&&!v('savur')&&!v('cek')){if(b.mat=='b'&&!b.frz&&!v('darbe')&&!v('yak')&&--b.hp>0)ev('catla',{b,at});else if(!(b.mat=='b'&&v('yak')))kirildi(b,at)}
   if(v('sek')||v('sekY'))return sekSec(c,at,n);
   if(!b.gone&&b.mat=='t'&&!b.burn&&!v('savur')||v('yapis')&&!b.gone){c.sap={hz,d,b,p:qrot([-b.q[0],-b.q[1],-b.q[2],b.q[3]],V.sub(V.mad(at,d,.012),b.p)),q0:b.q.slice()};return'sap'}
   return sekme()}
  /* seken kart: sıradaki açık hedefe yönelir */
  function sekSec(c,at,n){c.rota=null;c.fal=0;c.sekN=(c.sekN||0)+1;if(c.sekN>(c.yt.includes('sekY')?2:4)){c.v=V.mul(c.v,-.2);return'sek'}const L=G.hedefler.filter(x=>x!=c.gb&&!x.gone&&!dustu(x)&&V.len(V.sub(x.p,at))>.12).sort((a,b)=>V.len(V.sub(a.p,at))-V.len(V.sub(b.p,at)));const x=L[0];if(!x){c.v=V.mul(c.v,-.2);return'sek'}const p=V.mad(at,n,.05);c.v=V.mul(V.norm(V.add(V.sub(x.p,p),[0,.06*V.len(V.sub(x.p,p)),0])),12.5);c.p=p;c.n0=V.norm([c.n0[0],1,.1]);ev('sek',{at});return'devam'}
  function mekYav(s){G.mekY=Math.max(G.mekY||0,s)}
  function zincir(b,at,pw,ad=5,uz=.62){const L=W.bodies.filter(x=>x.im&&!x.deb&&x!=b&&!x.kor).map(x=>[V.len(V.sub(x.p,at)),x]).filter(([l,x])=>l<(MAT[x.mat].met||x.isl?1.5:uz)).sort((a,c)=>a[0]-c[0]).slice(0,ad),P=[];for(const[l,x]of L){P.push(x.p.slice());if(MAT[x.mat].pat){x.fit=x.fit||.15;W.wake(x)}else{const u=V.norm(V.add(V.sub(x.p,at),[0,.12,-.10]));W.impulse(x,V.add(x.p,[0,.03,0]),V.mul(u,3.6*pw));if(x.kir&&x.mat!='b')kirildi(x,x.p)}}for(const m of G.mag)if(m.acik&&V.len(V.sub(m.p,at))<1.2){m.acik=false;P.push(m.p.slice());ev('bozul',{at:m.p,b:m})}ev('simsek',{at,P})}
  function esinti(at,d,pw){ev('esinti',{at,d});for(const x of W.bodies)if(x.im&&!x.deb){const r=V.sub(x.p,at),l=V.dot(r,d),q=V.len(V.mad(r,d,-l));if(q<.62&&l>-.3&&l<1.6)W.impulse(x,V.add(x.p,[0,x.sh.R*.25,0]),V.mul(V.norm(V.add(d,[0,.18,0])),4.3*pw*(1-q*.8)*Math.min(1,x.m/1.4)*Math.min(1,2.6/x.m)))}}

  /* ---- olaylar: çarpınca kırılma ---- */
  W.onHit=(A,B,c,vn)=>{const q=[c.x,c.y,c.z];if(vn>.9&&!(A.deb||B.deb&&vn<2))ev('ses',{at:q,a:A,b:B,v:vn});for(const[a,b]of[[A,B],[B,A]])if(a.im&&!a.deb&&!a.gone){if(a.kir&&vn>a.kir&&(b.m>.4||!b.im))G.ev.push(()=>kirildi(a,q));else if(MAT[a.mat]&&MAT[a.mat].pat&&vn>4.6)a.fit=a.fit||.05;else if(a.mat=='t'&&a.ince&&!a.nes&&!a.bag&&vn>3.6&&(b.m>2.2||!b.im&&vn>5.2))G.ev.push(()=>{const u=qrot(a.q,a.dim&&a.dim[0]>a.dim[1]?[1,0,0]:[0,1,0]);kes(a,V.norm(V.add(u,[(R()-.5)*.4,(R()-.5)*.4,(R()-.5)*.4])),q,.3)&&ev('kirtahta',{at:q})})}};
  W.pre=dt=>{
   const hk=G.dur>0?0:G.mekY>0?.35:1;G.pt=(G.pt||0)+dt*hk;
   for(const b of W.bodies)if(b.kin&&b.mv){const dk=b.k=='kalkan'&&G.sisT>0?0:b.k=='kanat'&&G.mekT>0?0:hk;if(b.don){b.w=[0,0,b.don*dk];continue}const f=b.fn;if(!f)continue;if(f.w){b.w=[0,f.w*dk,0];continue}if(f.kp){b.v=V.mul(V.sub(ENGEL.konum(b,G.pt).p,b.p),1/dt);continue}if(f.sar){const k=ENGEL.konum(b,G.pt),h=k.z/2;b.v=V.mul(V.sub(k.p,b.p),1/dt);b.q=[0,0,Math.sin(h),Math.cos(h)];continue}if(b.k=='kalkan'){b.kt=(b.kt||0)+dt*dk}const a=6.283185*((b.k=='kalkan'?b.kt:G.pt)/f.T+(f.f||0)),a0=6.283185*(f.f||0),g=f.orb==2?[(Math.cos(a)-Math.cos(a0))*f.ax,(Math.sin(a)-Math.sin(a0))*f.ay,0]:f.orb?[(Math.cos(a)-Math.cos(a0))*f.ax,0,(Math.sin(a)-Math.sin(a0))*f.az]:[(f.ax||0)*(Math.sin(a)-Math.sin(a0)),(f.ay||0)*(Math.sin(a)-Math.sin(a0)),(f.az||0)*(Math.sin(a)-Math.sin(a0))],q=V.add(b.p0,g);b.v=V.mul(V.sub(q,b.p),1/dt)}
   for(const b of W.bodies){if(b.tut){if(!b.tut.acik||b.nes){b.tut=null;b.ng=false;W.wake(b);continue}if(b.sl)continue;const d=V.sub(V.sub(b.tut.p,[0,.05+(b.dim?b.dim[1]:.13)+.001,0]),b.p),l=V.len(d);if(l>.30){b.tut=null;b.ng=false;continue}b.v=V.add(V.mul(b.v,.90),V.mul(d,60*dt*2.2));b.w=V.mul(b.w,.93)}}
   if(G.titre){const q=G.titre;if((q.t-=dt)<=0)G.titre=null;else if(R()<.35)sars(q.p,.8,.19)}
   if(G.kara){const k=G.kara;k.t-=dt;for(const b of W.bodies)if(b.im&&!b.deb&&!b.kor){const d=V.sub(k.p,b.p),l=V.len(d);if(l>1.35)continue;if(b.sl)W.wake(b);if(b.tut){b.tut=null;b.ng=false}const a=30*(1-l/1.5);b.v=V.mad(V.mul(b.v,1-2.2*dt),V.mul(d,1/(l||1)),a*dt);b.v[1]+=8.5*(1-l/1.5)*dt;b.w[1]+=5*dt}if(k.t<=0){G.kara=null;let n=0;for(const b of yakin(k.p,.62)){if(k.ez&&n++<7&&b.mat!='m')G.ev.push(()=>b.kir||b.mat!='t'?kirildi(b,k.p):kes(b,V.norm([R()-.5,.5,R()-.5]),b.p,1));const d=V.sub(b.p,k.p);W.impulse(b,b.p,V.mul(V.norm(V.add(d,[0,.1,-.3])),Math.min(b.m,6)*3.2))}ev('delikson',{at:k.p})}}
   if(G.koruT>0)for(const b of G.korunan)if(!b.gone){b.v=[0,0,0];b.w=[0,0,0]}
   for(const f of G.alan)for(const b of W.bodies)if(b.im&&!b.deb){const met=MAT[b.mat].met;const d=V.sub(f.p,b.p),l=V.len(d);if(!met||l>1.25)continue;if(b.sl)W.wake(b);if(b.tut)b.tut=null,b.ng=false;const a=13*f.J/(1+l*l*2.4);b.v=V.mad(b.v,V.mul(d,1/(l||1)),a*dt)}};

  /* ---- dışarıya: at ---- */
  G.at=(p,v,n0,tur,pow,ek={})=>{G.atis++;G.son=0;const c={p:p.slice(),v,n:n0,n0,spin:46,a:2.2,t:0,loose:false,rate:0,rest:false,tur,yt:Array.isArray(tur)?tur.slice():(T10[tur]||[]).slice(),pow,age:0,...ek};if(c.yt.includes('hiz')&&!ek.hz)c.v=V.mul(c.v,1);G.cards.push(c);return c};
  const HH=1/480;let acc=0,ca=0;
  /* seken kart da katıdır: engelin, kaidenin ve parçaların içinden geçemez */
  /* düşen kart hiçbir engelin içinde kalamaz: hareketli engel üstüne gelirse ya da köşeden girerse en yakın yüzden dışarı itilir */
  function disari(c){for(const b of G.eng){if(b.gone||!b.yh)continue;const q=b.q,Q=[-q[0],-q[1],-q[2],q[3]],l=qrot(Q,V.sub(c.p,b.p)),h=b.yh,d=[0,1,2].map(i=>h[i]-Math.abs(l[i]));if(d[0]<=0||d[1]<=0||d[2]<=0)continue;const i=d[0]<d[1]?(d[0]<d[2]?0:2):d[1]<d[2]?1:2,y=l[i]<0?-1:1;l[i]=y*(h[i]+.012);c.p=V.add(b.p,qrot(q,l));const n=qrot(q,[0,1,2].map(j=>j==i?y:0)),vn=V.dot(c.v,n);if(vn<0)c.v=V.mad(c.v,n,-vn*1.2)}}
  /* sabit katılar: düzenekle birlikte bir kez kurulur. kutu {c orta, h yarım boy, r dönüş} */
  let SB=null;const sabitKur=()=>{SB=[];const ek=(c,h,mat,r=0)=>SB.push({c,h,mat,ry:r,cs:Math.cos(r),sn:Math.sin(r)});for(const s of G.stat)if(s.k=='sehpa'){const r=s.r||0,cs=Math.cos(r),sn=Math.sin(r);for(const y of[-1,1])ek([s.p[0]+cs*y*s.w,s.p[1]+s.h/2,s.p[2]-sn*y*s.w],[.035,s.h/2,.035],'wood',r);ek([s.p[0],s.p[1]+s.h,s.p[2]],[s.w+.14,.035,.045],'wood',r)}for(const p of G.pads)if(!p.fn||p.fn.w){const h=p.p[1]-p.dim[1];if(h>.05){const R=p.dim[3];ek([p.p[0],h/2,p.p[2]],R?[R*.36,h/2,R*.36]:[p.dim[0]*.94,h/2,p.dim[2]*.92],'stone')}}};
  function sabit(o,u,mx){if(!SB)sabitKur();let en=typeof AG!='undefined'&&AG.acik?AG.isin(o,u,mx):null;for(const b of SB){const x=o[0]-b.c[0],y=o[1]-b.c[1],z=o[2]-b.c[2],p=[x*b.cs-z*b.sn,y,x*b.sn+z*b.cs],q=[u[0]*b.cs-u[2]*b.sn,u[1],u[0]*b.sn+u[2]*b.cs];let t0=0,t1=en?en.t:mx,ek=-1;for(let i=0;i<3&&t0<=t1;i++){if(Math.abs(q[i])<1e-9){if(Math.abs(p[i])>b.h[i])t1=-1;continue}let a=(-b.h[i]-p[i])/q[i],e=(b.h[i]-p[i])/q[i];if(a>e)[a,e]=[e,a];if(a>t0){t0=a;ek=i}t1=Math.min(t1,e)}if(t0>t1||ek<0)continue;const n=[0,0,0];n[ek]=q[ek]>0?-1:1;en={t:t0,n:[n[0]*b.cs+n[2]*b.sn,n[1],-n[0]*b.sn+n[2]*b.cs],mat:b.mat}}return en}
  G.sabit=sabit;
  function gevsek(c,o){if(c.rest)return;{const s=V.sub(c.p,o),l=V.len(s);if(l>1e-6){const u=V.mul(s,1/l),z=sabit(o,u,l+.010);if(z){c.p=V.mad(o,u,Math.max(0,z.t-.010));const vn=V.dot(c.v,z.n);if(vn<0)c.v=V.mul(V.mad(c.v,z.n,-vn*1.25),.82)}}}const s=V.sub(c.p,o),l=V.len(s);if(l<1e-6)return;const u=V.mul(s,1/l),h=W.ray(o,u,l+.014,b=>b.k!='gizli');if(!h)return;const n=h.n,b=h.b,vb=b.im||b.mv?b.v:[0,0,0],r=V.sub(c.v,vb),vn=V.dot(r,n);c.p=V.mad(h.p,n,.015);if(vn>=0)return;const e=b.mat=='m'?.38:b.mat=='c'?.30:.22,t=V.mad(r,n,-vn),fr=n[1]>.7?.80:.86;c.v=V.add(vb,V.mad(V.mul(t,fr),n,-vn*e));c.spin*=.7;if(-vn>.9){ev('tik',{at:h.p,v:-vn,mat:b.mat});loosen(c,Math.min(9,2+-vn*1.6),n)}
   if(n[1]>.7){const up=c.n[1]>=0?[0,1,0]:[0,-1,0];c.n=V.norm(V.mix(c.n,up,.16));c.rate*=.7;if(V.len(r)<.35&&!b.mv&&!b.im){c.rest=true;c.n=up}}}
  /* kartın eni: engelin kenarından geçerken yarım kart genişliği de sayılır */
  function enli(o,u,l){let h=null;const x=V.norm(V.cross(u,[0,1,0]));for(const k of[-.036,.036]){const q=W.ray(V.mad(o,x,k),u,l+.02,b=>b.eng);if(q&&(!h||q.t<h.t)){/* yalnızca kartın ucu değiyorsa sıyırmadır: tam çarpma sayılmaz */const ic=W.ray(V.mad(o,x,k*.55),u,l+.05,b=>b==q.b);h={...q,p:V.mad(q.p,x,-k*.5),siy:!ic&&q.b.mat!='c'?V.mul(x,k>0?-1:1):null}}}return h}
  /* kenarı sıyıran kart hafifçe dışa itilir, biraz hız ve dönüş kaybeder, yoluna devam eder */
  function siyir(c,h){const x=h.siy;c.p=V.mad(c.p,x,.020);const vn=V.dot(c.v,x);c.v=V.mul(V.mad(c.v,x,Math.max(0,-vn)*.9+.55),.94);c.spin*=.86;c.siy=(c.siy||0)+1;if(c.rota)c.of=V.mad(c.of||[0,0,0],x,.055);/* çizilen yoldaki kart sıyırınca yolu biraz dışarıdan sürdürür */ev('siyir',{at:V.mad(h.p,x,-.02),b:h.b,c,mat:h.b.mat})}
  G.step=dt=>{
   G.real+=dt;G.son+=dt;if(G.yavas>0)G.yavas=Math.max(0,G.yavas-dt);const ts=G.yavas>0?.28:1;if(G.dur>0){G.dur-=dt}for(const k of['sisT','isikT','isaretT','koruT','mekY','mekT'])if(G[k]>0)G[k]-=dt;if(G.yerT>0&&(G.yerT-=dt)<=0){W.g=-9.81}G.ts=ts;if(!G.bitti)G.t+=dt*(G.yavas>0?.5:1);
   ca+=dt;while(ca>=HH){ca-=HH;for(const c of G.cards){if(c.rest||c.sap)continue;c.age+=HH;
     if(c.loose){const o=c.p.slice();stepCard(c,[],HH);gevsek(c,o);if(G.eng.length)disari(c);if(c.age>4.2)c.rest=true;continue}
     const o=c.p.slice();if(c.yt.includes('hassas')&&!c.gb){let x=null,l0=9;for(const b of G.hedefler)if(!b.gone&&!dustu(b)){const e=V.sub(b.p,c.p),l=V.len(e);if(V.dot(e,c.v)>0&&l<l0){l0=l;x=e}}if(x&&l0<3.2){const s=V.len(c.v);c.rota=null;c.fal=0;c.v=V.mul(V.norm(V.mad(c.v,V.norm(x),s*9*HH)),s)}}if(c.rota)YOL.adim(c,HH);else flightStep(c,HH);c.t+=HH;c.a+=c.spin*HH;ucusDurus(c,HH);
     const s=V.sub(c.p,o),l=V.len(s),u=V.mul(s,1/l);
     for(const j of G.rope.slice()){const P=W.wp(j.a,j.la),Q=W.wp(j.b,j.lb),k=segd(o,c.p,P,Q);if(k<.05){if(c.yt.some(k=>k=='kes'||k=='kesH'||k=='yak'||k=='yakA'||k=='alevp'||k=='erit'||k=='parcala'||k=='lav')||j.tip=='halat'){kopar(j,c.p.slice())}else if(!c.cz){c.cz=1;for(const b of[j.a,j.b])if(b&&b.im)W.impulse(b,b.p,V.mul(u,2.2));ev('zincirv',{at:c.p.slice()})}}}
     {/* görünen sahne, kaideler ve askı ayakları: kart içinden geçemez */const z=sabit(o,u,l+.03);if(z&&!W.ray(o,u,z.t,b=>b!=c.gb&&b.k!='gizli')&&!(G.eng.length&&enli(o,u,z.t))){c.p=V.mad(o,u,Math.max(0,z.t-.03));const vn=V.dot(c.v,z.n);ev('tik',{c,at:V.mad(o,u,z.t),v:-vn,mat:z.mat=='wood'?'t':z.mat=='metal'?'m':'s'});c.rota=null;c.fal=0;c.v=V.mul(V.mad(c.v,z.n,-vn*1.26),.62);c.near=[];loosen(c,7,z.n);c.age=1.4;c.carpan=1;continue}}
     let h=W.ray(o,u,l+.02,b=>b!=c.gb&&b.k!='gizli');if(G.eng.length){const q=enli(o,u,l);if(q&&q.b!=c.gb&&(!h||q.t<h.t)){if(q.siy&&(c.siy||0)<3&&!h){siyir(c,q);continue}h=q}}if(h){const r=carp(c,h.b,h.p,h.n);if(r=='devam'){c.gb=h.b}else if(r=='gec'){c.gb=h.b;c.p=V.mad(h.p,u,.03)}else if(r=='sap'){c.p=h.p;c.v=[0,0,0]}else if(r=='yok')c.rest=true,c.yit=1;else{c.p=V.mad(h.p,h.n,.03);c.near=[];loosen(c,7,h.n);c.age=1.4}}
     else if(c.p[2]<-16||c.p[1]<-.5||c.age>4)c.rest=true;
     if(c.p[1]<.004&&!c.loose&&c.yt.some(k=>k=='sek'||k=='sekY')){c.p[1]=.02;sekSec(c,c.p.slice(),[0,1,0])}else if(c.p[1]<.004&&!c.loose){c.p[1]=.01;c.near=[];loosen(c,5,[0,1,0]);c.v=[c.v[0]*.4,1,c.v[2]*.4];if(c.yt.includes('patlama'))patla(c.p,.85,6),c.rest=true}}}
   G.kal=ca;acc+=dt*ts;let n=0;const H=1/120;while(acc>=H&&n++<4){acc-=H;W.step(H);
    while(G.ev.length)G.ev.shift()();
    for(const b of W.bodies.slice()){if(b.fit!=null&&!b.yok&&(b.fit-=H)<=0)varilPat(b);
     if(b.burn){b.burn-=H;if(!b.er&&!b.sac&&b.burn<1.05){b.sac=1;if((b.ne||0)<2)for(const x of W.bodies)if(x!=b&&x.im&&!x.burn&&!x.deb&&(MAT[x.mat].yan||MAT[x.mat].eri||MAT[x.mat].pat)&&x.lo[0]<b.hi[0]+.02&&x.hi[0]>b.lo[0]-.02&&x.lo[1]<b.hi[1]+.03&&x.hi[1]>b.lo[1]-.03&&x.lo[2]<b.hi[2]+.02&&x.hi[2]>b.lo[2]-.02)yak(x,2.1,(b.ne||0)+1)}if(b.burn<=0&&!b.yok){b.yok=1;b.kr=1;ev('kul',{b,er:b.er});W.remove(b)}}
     if(b.zeh&&!b.yok&&(b.zeh-=H)<=0){if(MAT[b.mat].met){b.zeh=0;b.fr=.12}else{kirildi(b,b.p)}}
     if(b.deb&&(b.yas+=H)>b.ttl){W.remove(b);G.deb.splice(G.deb.indexOf(b),1)}
     if(b.im&&b.p[1]<-3)W.remove(b),b.yok=1}
    for(const l of G.lav){l.t-=H;for(const b of W.bodies)if(b.im&&!b.deb&&!b.burn&&V.len(V.sub(b.p,l.p))<l.r+b.sh.R*.4)yak(b,1.8)}G.lav=G.lav.filter(l=>l.t>0);
    if(G.buzP&&(G.buzP.t-=H)<=0){const q=G.buzP;G.buzP=null;ev('buzp',{at:q.p});for(const b of W.bodies.slice())if(b.im&&b.frz&&!b.deb&&!b.kor&&V.len(V.sub(b.p,q.p))<.95&&!MAT[b.mat].met)kirildi(b,q.p)}
    for(const a of G.alan)a.t-=H;G.alan=G.alan.filter(a=>a.t>0)}
   if(n>4)acc=0;
   for(const c of G.cards)if(c.sap&&(c.sap.b.gone)){c.sap=null;c.near=[];c.v=[0,.4,.3];c.loose=false;loosen(c,5);c.age=1.4}
   if(G.sek&&!G.sek.b){if(G.sek.t||G.sek.P.some(b=>!b.sl||b.gone)){G.sek.t+=dt*ts;if(G.sek.t>.28){G.sek.b=1;for(const b of G.sek.P)if(!b.gone)W.wake(b)}}}
   durum()};
  function segd(p1,q1,p2,q2){const d1=V.sub(q1,p1),d2=V.sub(q2,p2),r=V.sub(p1,p2),a=V.dot(d1,d1),e=V.dot(d2,d2),f=V.dot(d2,r),c=V.dot(d1,r),b=V.dot(d1,d2),dn=a*e-b*b;let s=dn>1e-10?clamp((b*f-c*e)/dn,0,1):0,t=clamp((b*s+f)/(e||1),0,1);s=clamp((b*t-c)/(a||1),0,1);return V.len(V.sub(V.mad(p1,d1,s),V.mad(p2,d2,t)))}
  const dustu=b=>b.yok||b.gone||b.p[1]<(b.pad&&b.pad.mv&&b.pad.fn&&b.pad.fn.ay?b.pad.p[1]:b.sup-.04);G.dustu=dustu;
  G.say=()=>L.g=='k'||L.g=='p'?G.hedefler.filter(b=>b.yok||(L.g=='k'&&0)).length:G.hedefler.filter(dustu).length;
  function durum(){const k=G.say();G.k=k;if(G.bitti)return;if(G.korunan.some(dustu)){G.bitti='kayip';G.neden='koru';return}if(k>=G.ger){G.bt=(G.bt||0)+1;G.bitti='kazan'}}
  /* hareket bitti mi: kart kalmadıysa sonucu beklemek için */
  G.durgun=()=>!G.cards.some(c=>!c.rest&&!c.sap&&!c.loose)&&!G.alan.length&&!G.kara&&!G.buzP&&!G.lav.length&&!W.bodies.some(b=>b.im&&!b.deb&&!b.ek&&(b.zeh>0||b.fit!=null||b.burn>0||(!b.sl&&b.p[1]>.05&&!dustu(b)&&(!(b.pad&&b.pad.mv)?1:V.len(V.sub(b.v,b.pad.v))>.25))))||G.son>7;
  return G}
 /* kesme sonucu parçalar ana şekli hatırlasın */
 const c0=RB.cut;RB.cut=(s,n,d)=>{const r=c0(s,n,d);if(r)for(const x of r)x.ana=s;return r};
 return{Sim,MAT,TUR,T10:{kesici:61,darbe:62,ates:43,buz:41,simsek:50,manyetik:45,zaman:67,patlama:84,golge:74,ruzgar:71},HEDEF,PX,PY,PZ,S0};
})();
