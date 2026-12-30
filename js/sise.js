/* ---------- ŞİŞE ATIŞI: hedef modelleri, beş ortam, hareketli düzenekler ve 40 bölüm ----------
   Fizik physics.js'de, kurallar ve kamera game.js'dedir. Burada yalnız veri ve model kurulur.
   Ölçü metre; oyuncu z=0'da durur, d hedefin uzaklığıdır (z=-d). */
const SISE=(()=>{
 const BOYA=3.4,k=(c,q)=>c.map(v=>v*q),I4=M.tr([0,0,0]);
 /* ---- HEDEFLER: profil [yarıçap, yükseklik]. buz: buzlu yüzey, ds: desen (1 yivli, 2 elmas kesim), kr: kristal ışık kırması ---- */
 const TIP={
  k:SISE0,
  u:hedefTip([[.026,0],[.029,.004],[.030,.06],[.030,.19],[.028,.215],[.020,.245],[.0135,.275],[.0125,.345],[.0125,.352],[.0155,.354],[.0155,.366],[.013,.370]],{m:.36}),
  s:hedefTip([[.036,0],[.040,.004],[.041,.03],[.041,.085],[.037,.103],[.024,.122],[.017,.132],[.017,.150],[.020,.152],[.020,.164],[.017,.167]],{m:.26}),
  i:hedefTip([[.019,0],[.0215,.004],[.022,.10],[.021,.19],[.016,.225],[.0105,.255],[.010,.305],[.013,.307],[.013,.316],[.0105,.319]],{m:.22,sert:2.4}),
  g:hedefTip([[.045,0],[.056,.006],[.066,.035],[.068,.062],[.060,.098],[.040,.130],[.024,.155],[.0195,.195],[.022,.222],[.031,.238]],{m:.48,iri:1.2}),
  r:hedefTip([[.042,0],[.047,.006],[.052,.05],[.052,.115],[.044,.142],[.024,.160],[.019,.178],[.024,.184],[.024,.190],[.016,.196],[.030,.222],[.026,.246],[.0,.256]],{m:.62,sert:3.4,et:.0062,iri:1.25,yuz:8,kr:1}),
  b:hedefTip([[.034,0],[.038,.005],[.038,.13],[.034,.158],[.021,.184],[.0155,.205],[.0150,.236],[.0185,.238],[.0185,.252],[.0155,.256]],{m:.36,buz:1,et:.0034}),
  d:hedefTip([[.033,0],[.040,.006],[.043,.05],[.036,.085],[.041,.125],[.038,.158],[.022,.186],[.0150,.21],[.0145,.25],[.019,.252],[.019,.264],[.015,.268]],{m:.40,ds:2,et:.0032}),
  y:hedefTip([[.036,0],[.041,.005],[.042,.09],[.038,.118],[.024,.146],[.017,.170],[.017,.205],[.021,.208],[.021,.219],[.017,.223]],{m:.38,ds:1,et:.0032}),
  j:hedefTip([[.040,0],[.045,.005],[.046,.10],[.043,.118],[.037,.126],[.037,.148],[0,.152]],{m:.42,et:.003,iri:1.1,kapak:1}),
  v:hedefTip([[.030,0],[.033,.006],[.029,.022],[.047,.075],[.056,.125],[.050,.168],[.028,.205],[.023,.228],[.036,.250]],{m:.44,mal:'porselen',sert:2.6,et:.0042,iri:1.35,toz:26}),
  p:hedefTip([[.024,0],[.026,.005],[.022,.016],[.045,.045],[.058,.075],[.060,.092],[.056,.094]],{m:.30,mal:'porselen',sert:2.4,et:.0040,iri:1.4,toz:24}),
  m:hedefTip([[.029,0],[.033,.004],[.0335,.012],[.0335,.108],[.032,.114],[.030,.118],[0,.1185]],{m:.12,mal:'metal',sert:1.4}),
  c:hedefTip([[.030,0],[.040,.045],[.038,.10],[0,.205]],{m:.50,sert:3.4,et:.011,iri:1.35,yuz:6,kr:1,dolu:1}),
  o:hedefTip([[.026,0],[.026,.010],[.014,.016],[.030,.028],[.046,.048],[.054,.078],[.046,.108],[.030,.126],[0,.134]],{m:.55,sert:3.4,et:.009,iri:1.3,yuz:10,kr:1,dolu:1})};
 const AD={k:'şişe',u:'uzun şişe',s:'kısa şişe',i:'ince şişe',g:'geniş sürahi',r:'kristal sürahi',b:'buzlu cam',d:'elmas kesim şişe',y:'yivli şişe',j:'cam kavanoz',v:'porselen vazo',p:'porselen kâse',m:'metal kutu',c:'kristal',o:'kristal küre'};
 for(const t in TIP)TIP[t].ad=t;
 const RENK={k:[[.20,.52,.22],[.70,.36,.09],[.22,.38,.75]],u:[[.20,.45,.30],[.62,.14,.16],[.60,.80,.78]],s:[[.74,.42,.10],[.24,.42,.20]],i:[[.50,.62,.86],[.84,.46,.62],[.36,.74,.72]],g:[[.46,.74,.72],[.80,.58,.34]],r:[[.70,.80,.94],[.95,.76,.50]],b:[[.62,.86,.94],[.90,.74,.80],[.72,.90,.74]],d:[[.30,.44,.86],[.80,.26,.24],[.30,.70,.52]],y:[[.85,.60,.22],[.42,.68,.80]],j:[[.62,.80,.78]],c:[[.34,.70,.98],[.80,.42,.96],[.98,.60,.34]],o:[[.62,.78,.98],[.90,.66,.98]]};
 /* cam ağı: [konum, normal]; yuz verilirse düz yüzlü kesim */
 const ag={};function camAg(t){if(ag[t])return ag[t];const T=TIP[t],p=T.P,A=[],f=T.yuz,S=f||32,nr=p.map((_,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/l,-(b[0]-a[0])/l]}),q=(i,j)=>{const a=-j/S*6.28319,r=p[i][0]*(f?1.03:1);return[Math.cos(a)*r,p[i][1],Math.sin(a)*r]};
  for(let i=1;i<p.length;i++)for(let j=0;j<S;j++){const P=[q(i-1,j),q(i-1,j+1),q(i,j+1),q(i,j)];let N;if(f){const m=-(j+.5)/S*6.28319,l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])||1,nn=V.norm([Math.cos(m)*(p[i][1]-p[i-1][1])/l,-(p[i][0]-p[i-1][0])/l,Math.sin(m)*(p[i][1]-p[i-1][1])/l]);N=[nn,nn,nn,nn]}else N=[[i-1,j],[i-1,j+1],[i,j+1],[i,j]].map(([a,b])=>{const t=-b/S*6.28319;return[Math.cos(t)*nr[a][0],nr[a][1],Math.sin(t)*nr[a][0]]});for(const z of[0,1,2,0,2,3])A.push(...P[z],...N[z])}
  if(p[0][0]>.005)for(let j=0;j<S;j++)for(const z of[j+1,j,-1]){const a=-z/S*6.28319;A.push(z<0?0:Math.cos(a)*p[0][0],z<0?.006:0,z<0?0:Math.sin(a)*p[0][0],0,-1,0)}
  T.ucg=new Float32Array(A);return ag[t]=R3D.mesh(T.ucg,[3,3])}
 const ucgen=t=>{if(!TIP[t].ucg)camAg(t);return TIP[t].ucg};
 /* opak hedefler: porselen, teneke; vr: renk çeşidi */
 let K=null;const kit=()=>K||(K=WORLDS.kit(311)),op={};
 function opak(t,vr=0,ezik=0){const key=t+vr+ezik;if(op[key])return op[key];const Q=kit(),P=TIP[t].P;
  if(t=='m'){const c=[[.92,.10,.07],[.08,.26,.72],[.92,.62,.08],[.10,.46,.20]][vr%4],q=ezik?.72:1;Q.lathe([0,0,0],[[0,0],[.029,0],[.033,.004],[.0335,.012]],3,.3,[1.1,1.1,1.15],24);
   if(ezik)Q.tube([0,0,0],[[.012,.0335,.0335,0],[.040,.026,.036,.004],[.060,.021,.038,.007],[.082,.028,.035,.003],[.106,.0335,.0335,0]],BOYA,.4,c,{seg:24});else Q.lathe([0,0,0],[[.0335,.012],[.0335,.106]],BOYA,.4,c,24);
   Q.lathe([0,0,0],[[.0335,.106],[.0325,.113],[.031,.118],[.029,.118],[.027,.114],[0,.114]],3,.3,[1.1,1.1,1.15],24);if(!ezik){for(const y of[.026,.094])Q.lathe([0,y,0],[[.0336,-.0025],[.0341,0],[.0336,.0025]],3,.3,[1.5,1.2,.6],24);for(let a=0;a<2;a++)Q.at(0,0,a*3.1416,()=>{Q.box([0,.060,.0330],[.013,.013,.0012],BOYA,.3,[1,.97,.90],{rz:.785});Q.box([0,.060,.0338],[.007,.007,.0012],BOYA,.3,k(c,.8),{rz:.785})})}Q.box([0,.1155,.008],[.006,.0012,.012],3,.3,[1.2,1.2,1.25])}
  else if(t=='j'){/* kavanozun metal kapağı */Q.lathe([0,0,0],[[.0385,.128],[.0395,.130],[.0395,.147],[.037,.150],[0,.150]],3,.3,[1.25,.95,.45],26)}
  else{const ic=[[1.0,.99,.95],[.88,.96,.93],[1.0,.93,.86]][vr%3],mv=[[.08,.20,.75],[.10,.45,.40],[.80,.16,.12]][vr%3];Q.lathe([0,0,0],[...P,[P[P.length-1][0]*.88,P[P.length-1][1]],[P[P.length-1][0]*.70,P[P.length-1][1]*.86]],BOYA,.4,ic,30);const r=TIP[t].r,H=TIP[t].H;
   for(const y of t=='v'?[.10,.42,.60,.94]:[.30,.62,.92]){const R=r(H*y)+.0004;Q.lathe([0,H*y,0],[[R,-.0022],[R+.0006,0],[R,.0022]],BOYA,.4,mv,30)}
   const y0=H*(t=='v'?.51:.76),n=t=='v'?7:9;for(let i=0;i<n;i++)Q.at(0,0,i/n*6.283,()=>{const R=r(y0);Q.box([0,y0,R],[.0062,.0062,.0010],BOYA,.4,mv,{rz:.785});Q.box([0,y0,R+.0008],[.0026,.0026,.0008],BOYA,.4,[1.0,.80,.35],{rz:.785})})}
  return op[key]=Q.take(0,0,t=='v'||t=='p').m}
 /* ---- ORTAMLAR ---- */
 const ds=[.36,.27,.23],DIR=d=>V.norm(d);
 const ORT=[
  {ad:'Terk edilmiş depo',tr:{raf:[2,[.95,.82,.66]],dir:[3,[.55,.46,.38]],pano:[2,[.70,.62,.55]],pan2:[3,[.75,.62,.5]],kol:[3,[.50,.44,.40]],kai:'varil'}},
  {ad:'Japon bahçesi',tr:{raf:[2,[.85,.30,.20]],dir:[2,[1.25,.26,.17]],pano:[2,[.72,.54,.42]],pan2:[4,[1,.95,.85]],kol:[2,[1.35,.28,.18]],kai:'tas'},muz:'koy'},
  {ad:'Endüstriyel fabrika',tr:{raf:[3,[.95,.95,1.0]],dir:[BOYA,[.92,.60,.06]],pano:[3,[.62,.68,.76]],pan2:[3,[.9,.55,.3]],kol:[BOYA,[.16,.30,.40]],kai:'celik'},muz:'kale'},
  {ad:'Su kenarı',tr:{raf:[2,[.95,.80,.64]],dir:[2,[.62,.50,.42]],pano:[2,[.80,.64,.50]],pan2:[5,[1.5,1.35,1.1]],kol:[2,[.55,.45,.38]],kai:'kazik'},muz:'tapinak'},
  {ad:'Gece poligonu',tr:{raf:[3,[.42,.46,.56]],dir:[3,[.40,.44,.54]],pano:[3,[.34,.38,.48]],pan2:[3,[.45,.40,.6]],kol:[0,[.62,.66,.78]],kai:'isik'},muz:'duello'}];
 const ENV=[null,
  {sun:[7.8,5.3,3.1],dir:[-.46,.60,.48],haze:[.150,.125,.110,.0085],amb:[.46,.46,.45],night:0,glow:1,shaft:.35,skA:[.13,.27,.52],skB:[.78,.60,.50],hand:[.86,.82,.78],kc:[2.5,2.1,1.7],ay:[.05,.45,.62,1],sis:[.026,1.0],glg:[.92,1.0,1.06],isk:[1.05,1.0,.92],ken:[.6,.45,.30,.25],wet:0},
  {sun:[8.6,6.4,4.0],dir:[-.42,.78,.30],haze:[.120,.110,.105,.016],amb:[.78,.78,.84],night:0,glow:1,shaft:.9,skA:[.30,.36,.44],skB:[.62,.60,.56],hand:[.80,.78,.78],kc:[2.4,2.0,1.6],ay:[.05,.6,.3,1],sis:[.040,1.6],glg:[.92,.98,1.08],isk:[1.08,1.0,.88],ken:[.9,.55,.25,.4],wet:.34},
  {sun:[8.6,4.4,2.0],dir:[.52,.40,.42],haze:[.190,.130,.100,.0070],amb:[.46,.44,.50],night:0,glow:1,shaft:.35,skA:[.12,.20,.42],skB:[.95,.52,.32],hand:[.92,.80,.72],kc:[2.7,2.0,1.5],ay:[.05,.55,.85,1],sis:[.030,.8],glg:[.92,.95,1.12],isk:[1.08,1.0,.88],ken:[1.1,.6,.3,.35],wet:0},
  {sun:[1.7,1.9,3.0],dir:[-.40,.66,.45],haze:[.020,.024,.046,.012],amb:[.42,.44,.58],night:1,glow:1,shaft:.22,skA:[.004,.008,.030],skB:[.050,.060,.125],hand:[.80,.82,.95],kc:[2.1,2.1,2.2],ay:[.060,.5,.5,0],sis:[.034,1.6],glg:[.86,.94,1.16],isk:[1.04,1.0,.94],ken:[.55,.75,1.5,.8],wet:.55}];
 const su=(Q,x0,x1,z0,z1,c,y)=>{const nx=8,nz=8;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=mix(x0,x1,i/nx),b=mix(x0,x1,(i+1)/nx),e=mix(z0,z1,j/nz),f=mix(z0,z1,(j+1)/nz);Q.quad([[a,y,e],[b,y,e],[b,y,f],[a,y,f]],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],c,.8,13)}};
 const boru=(Q,x,y,z,L,r,c,dik)=>{dik?Q.lathe([x,y,z],[[r,0],[r,L]],3,.6,c,14):Q.lathe([x,y,z],[[r,-L],[r,L]],3,.6,c,14,1);for(let i=-1;i<=1;i++)dik?Q.lathe([x,y+L*(i+1)/2,z],[[r,-.03],[r*1.28,-.03],[r*1.28,.03],[r,.03]],3,.4,k(c,.8),14):Q.lathe([x+i*L*.8,y,z],[[r,-.03],[r*1.28,-.03],[r*1.28,.03],[r,.03]],3,.4,k(c,.8),14,1)};
 const YAP=[
  /* 0 depo: ana salon scene.js'dedir; burada raflar, zincirler, kırık paletler ve örümcek ağı gibi terk edilmişlik eklenir */
  Q=>{const R=Q.R,pas=[.60,.40,.28];for(const s of[-1,1])for(let j=0;j<2;j++){const x=s*3.05,z=-5.9-j*3.6;for(const a of[-1,1])for(const b of[-1,1])Q.box([x+a*.30,1.35,z+b*.95],[.025,1.35,.025],3,.5,pas);for(let y=0;y<4;y++){Q.box([x,.35+y*.75,z],[.32,.02,.98],3,.6,k(pas,.85),{rz:y==2&&j?s*.10:0});for(let i=0;i<3;i++)if(R()<.72){const h=.08+R()*.14;R()<.55?Q.box([x+(R()-.5)*.2,.37+y*.75+h,z-.6+i*.6],[.13+R()*.05,h,.14+R()*.08],2,.6,[.62,.50,.38],{ry:R()-.5}):Q.lathe([x+(R()-.5)*.2,.37+y*.75,z-.6+i*.6],[[0,0],[.10,0],[.10,h*1.8],[.03,h*1.9],[0,h*1.9]],3,.5,[[.4,.16,.1],[.2,.3,.36],[.5,.42,.2]][R()*3|0],14)}}}
   for(const[x,z,l]of[[-1.9,-6.6,1.5],[2.0,-5.2,1.2],[1.6,-9.6,1.7],[-2.3,-9.9,1.1]])for(let i=0;i<l/.055;i++)Q.box([x,4.0-i*.055,z],[i%2?.005:.014,.030,i%2?.014:.005],3,.3,[.50,.42,.36]);
   for(let i=0;i<3;i++)Q.at(-1.9+i*1.9,-10.7+i%2*.3,i*.7,()=>{for(let a=0;a<6;a++)Q.box([-.45+a*.18,.10+R()*.02,0],[.075,.012,.5],2,.5,[.72,.62,.50],{rz:(R()-.5)*.12});for(const b of[-.4,0,.4])Q.box([0,.045,b],[.52,.04,.05],2,.5,[.6,.5,.42])});
   Q.box([-1.2,.62,-11.2],[1.5,.07,.10],2,.7,[.66,.56,.46],{rz:.34,ry:.1})},
  /* 1 Japon bahçesi */
  Q=>{const R=Q.R,ts=[.74,.76,.78],ah=[1.45,.28,.18];Q.ground(-30,30,8,-34,0,2.0,[.46,.56,.34]);
   /* taranmış kum bahçesi ve taş yol */Q.ground(-2.5,2.5,.8,-11.4,0,1.5,[1.35,1.28,1.12],.012);for(const s of[-1,1]){for(let i=0;i<20;i++)Q.box([s*2.62,.06,.6-i*.62],[.12,.08,.29],0,.7,k(ts,.75+R()*.4),{ry:(R()-.5)*.1})}
   for(const[x,z,r]of[[-2.0,-6.2,.42],[2.05,-8.4,.50],[-1.9,-10.2,.40],[1.95,-4.6,.30]]){Q.kayac(x,.10,z,r,r*.8,r*.8,[.66,.70,.68],0,8);for(const q of[1.5,1.85])Q.lathe([x,.016,z],[[r*q,0],[r*q+.03,.012],[r*q+.06,0]],0,.5,[1.15,1.08,.95],26);Q.bush(x+.3,z+.2,.22,40,[.26,.50,.20],.22)}
   /* gölet ve kızıl köprü */su(Q,-9.5,-3.1,-4.2,-11.5,[.06,.24,.24],.02);for(let i=0;i<26;i++){const a=i/26*6.283;Q.kayac(-6.3+Math.cos(a)*3.3,.04,-7.8+Math.sin(a)*3.8,.36,.22,.34,ts,0,7)}for(let i=0;i<14;i++)Q.lathe([-8.6+R()*5,.035,-5-R()*6],[[0,0],[.16+R()*.1,0],[0,.004]],5,.3,[.20,.55,.22],10);
   for(let i=0;i<=16;i++){const t=i/16,x=mix(-8.8,-3.6,t),y=.12+.85*Math.sin(Math.PI*t);Q.box([x,y,-8.4],[.18,.04,.62],2,.5,[.7,.5,.4],{rz:.5*Math.cos(Math.PI*t)});for(const s of[-1,1]){Q.box([x,y+.62,-8.4+s*.6],[.19,.035,.035],2,.4,ah,{rz:.5*Math.cos(Math.PI*t)});if(i%3==0)Q.box([x,y+.3,-8.4+s*.6],[.04,.36,.04],2,.4,ah)}}
   /* çay evi, torii, fenerler, bambu çit */Q.at(5.6,-9.2,-.75,()=>{Q.box([0,.3,0],[2.2,.10,1.5],2,.7,[.62,.48,.38]);Q.box([0,1.5,-.5],[1.9,1.2,.9],20,1.5,[.95,.88,.76]);for(const a of[-1,-.33,.33,1])Q.box([a*1.95,1.5,.95],[.06,1.2,.06],2,.5,[.5,.34,.26]);for(let i=0;i<3;i++)Q.shoji(-1.2+i*1.2,1.4,.42,.46,.80,.55,3,4);Q.cati(0,2.7,0,2.2,1.5,.6,1.1,[.42,.48,.58])});
   Q.torii(-14.6,2.1,4.4,ah);for(const s of[-1,1]){Q.stoneLamp(s*2.95,-3.4,.7);Q.stoneLamp(s*2.95,-9.6,.7)}for(const s of[-1,1])Q.fence(s*3.6,-12.4,s*13,-13.4,1.5,[.62,.60,.30]);
   for(const[x,z,h,c]of[[-4.4,-13.8,4.6,[1.0,.34,.55]],[4.2,-14.4,4.8,[1.0,.36,.56]],[8.4,-5.2,4.4,[1.0,.30,.10]],[-9.6,-3.2,4.6,[1.0,.34,.55]],[9.8,-15,5.0,[.9,.42,.10]],[-9.4,-16,5,[.35,.62,.24]]])Q.tree(x,z,h,900,{c,ao:.26,s:1.15});
   for(let i=0;i<22;i++)Q.bush((R()<.5?-1:1)*(3.2+R()*5),-2.6-R()*13,.3+R()*.3,60,[.24,.52,.20],.45);for(let i=0;i<14;i++)Q.kayac(-26+i*4,-.8,-32-R()*3,3.6+R()*2,3+R()*4,3,[.44,.54,.46],0,8);Q.pagoda(-7.5,-27,1.0,5,2.1)},
  /* 2 endüstriyel fabrika */
  Q=>{const R=Q.R,bet=[.66,.66,.66],cel=[.44,.48,.54],sar=[.95,.62,.05];Q.ground(-9,9,5,-16.5,0,2.2,bet);for(let i=0;i<18;i++)Q.box([-2.35,.004,.8-i*.7],[.07,.004,.27],BOYA,.5,i%2?sar:[.05,.05,.05]);for(let i=0;i<18;i++)Q.box([2.35,.004,.8-i*.7],[.07,.004,.27],BOYA,.5,i%2?sar:[.05,.05,.05]);
   /* duvarlar: oluklu sac, tuğla kuşak, camlı pencere sırası */Q.box([0,1.3,-16.3],[9,1.3,.2],1,1.2,[.80,.66,.60]);for(let i=0;i<60;i++)Q.box([-8.9+i*.30,4.5,-16.2],[.10,1.9,.05],3,.8,k(cel,.9+(i%2)*.25));for(const s of[-1,1]){Q.box([s*9.1,1.3,-5.8],[.2,1.3,11],1,1.2,[.80,.66,.60]);Q.box([s*9.1,5.9,-5.8],[.2,.6,11],3,1,cel);for(let i=0;i<8;i++){Q.box([s*9.05,3.95,3.8-i*2.7],[.12,1.4,.09],3,.6,k(cel,.6));for(let j=0;j<3;j++)Q.box([s*9.05,3.0+j*.9,2.4-i*2.7],[.04,.03,1.3],3,.5,k(cel,.6))}}
   /* çatı: makaslar ve ışık giren aralıklar */for(let i=0;i<7;i++){const z=3-i*2.9;Q.box([0,6.35,z],[9,.14,.10],3,.8,cel);Q.box([0,5.55,z],[9,.06,.07],3,.8,cel);for(let j=0;j<12;j++)Q.box([-8.2+j*1.5,5.95,z],[.05,.50,.04],3,.6,cel,{rz:j%2?.7:-.7})}for(let i=0;i<7;i++)Q.box([0,6.6,2.4-i*2.9],[9.2,.06,.95],3,1.2,k(cel,.7));
   for(const s of[-1,1])for(let i=0;i<4;i++){const z=-1.5-i*3.9,x=s*4.3;for(const a of[-1,1])Q.box([x+a*.16,3.2,z],[.02,3.2,.17],3,.8,[.30,.40,.48]);Q.box([x,3.2,z],[.16,3.2,.015],3,.8,[.30,.40,.48]);for(let j=0;j<5;j++)Q.box([x,.14+j*.24,z+.19],[.19,.06,.012],BOYA,.4,j%2?sar:[.05,.05,.05])}
   /* tanklar, kazan, borular, dişliler */for(const[x,z,r,h]of[[-6.6,-12.6,1.35,3.9],[-6.2,-8.4,1.05,3.0],[6.7,-12.8,1.4,4.2]]){Q.lathe([x,0,z],[[r*.92,0],[r,.2],[r,h],[r*.72,h+.34],[0,h+.46]],3,.9,[.78,.80,.84],26);for(const y of[.5,h*.5,h-.2])Q.lathe([x,y,z],[[r,-.05],[r*1.03,-.05],[r*1.03,.05],[r,.05]],3,.4,[.5,.52,.56],26);Q.box([x+r*.6,h*.62,z+r*.82],[.16,.16,.03],3,.3,[1.1,.9,.5])}
   Q.at(6.2,-8.2,-.6,()=>{Q.box([0,1.1,0],[1.5,1.1,1.1],3,.9,[.40,.30,.27]);Q.box([0,.95,1.12],[.62,.46,.03],3,.5,[.25,.2,.2]);Q.box([0,.95,1.15],[.50,.34,.02],11,1,[1,.36,.06],{ao:1.5});for(let i=0;i<5;i++)Q.box([-.4+i*.2,.95,1.18],[.018,.36,.012],3,.3,[.2,.16,.15]);Q.lathe([0,2.2,0],[[.4,0],[.34,.3],[.32,4.2]],3,.7,[.40,.34,.32],18)});Q.light(5.7,1.1,-6.8,3.4,[1,.42,.12]);
   for(const[y,z,r]of[[4.6,-15.6,.17],[4.1,-15.7,.10],[5.1,-15.6,.12]])boru(Q,0,y,z,8.6,r,[[.62,.40,.28],[.40,.52,.44],[.60,.60,.64]][Math.round((y-4.1)*2)]||cel);for(const s of[-1,1])boru(Q,s*3.6,0,-15.5,5.2,.13,[.60,.42,.30],1);
   for(const[x,y,z,r]of[[-2.6,2.3,-15.9,.85],[-1.15,2.9,-15.9,.55],[2.9,2.4,-15.9,.75]]){for(let i=0;i<18;i++){const a=i/18*6.283;Q.box([x+Math.cos(a)*r,y+Math.sin(a)*r,z],[r*.13,r*.10,.10],3,.4,[.66,.56,.44],{rz:a})}for(let i=0;i<5;i++)Q.box([x,y,z],[r*.93,r*.09,.06],3,.4,[.58,.50,.42],{rz:i*.628});for(let i=0;i<18;i++){const a=(i+.5)/18*6.283;Q.box([x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86,z],[r*.10,r*.17,.08],3,.4,[.62,.53,.42],{rz:a})}}
   /* yürüme yolu ve lambalar */Q.box([0,3.55,-15.2],[8.8,.04,.55],3,.4,[.5,.5,.54]);for(let i=0;i<24;i++)Q.box([-8.6+i*.75,4.05,-14.7],[.02,.48,.02],BOYA,.4,sar);for(const y of[4.05,4.5])Q.box([0,y,-14.7],[8.8,.022,.022],BOYA,.4,sar);for(const x of[-2.2,2.2])for(const z of[-3.4,-9]){Q.box([x,5.1,z],[.006,.45,.006],3,.3,[.1,.1,.1]);Q.lathe([x,4.45,z],[[.28,0],[.24,.06],[.07,.20],[0,.22]],3,.4,[.30,.36,.36],20);Q.lathe([x,4.44,z],[[0,0],[.20,0],[.18,.03]],11,1,[1,.80,.50],16)}Q.light(-1.6,3.9,-6.2,9,[1,.80,.54]);Q.light(1.8,3.9,-8.6,10,[1,.80,.54]);
   for(let i=0;i<8;i++){const s=i%2?1:-1;Q.box([s*(3.3+R()*.5),.30,-3-i*1.5],[.32,.30,.32],2,.6,[.62,.52,.42],{ry:R()});if(i%3==0)Q.lathe([s*3.4,0,-2.4-i*1.5],[[0,0],[.29,0],[.29,.9],[.27,.93],[0,.93]],3,.6,[.14,.32,.52],22)}},
  /* 3 su kenarı */
  Q=>{const R=Q.R,wd=[.78,.64,.52];su(Q,-44,44,-1.2,-52,[.05,.19,.24],-.10);Q.ground(-30,30,8,-1.1,0,2.0,[.72,.62,.46],-.02);for(let i=0;i<60;i++)Q.kayac((R()-.5)*18,-.06,-1.1-R()*.5,.14+R()*.22,.10+R()*.12,.16+R()*.1,[.62,.60,.58],0,6);
   /* iskele */for(let i=0;i<62;i++)Q.box([(R()-.5)*.02,-.030,.6-i*.205],[.62,.028,.094],21,.9,k([1.0,.84,.70],.80+R()*.38),{ry:(R()-.5)*.012});for(let i=0;i<8;i++)for(const s of[-1,1]){Q.lathe([s*.66,-.8,-.6-i*1.6],[[0,0],[.07,0],[.065,i%2?1.15:.86],[0,i%2?1.17:.88]],2,.5,[.52,.42,.34],12);if(i%2)for(let a=0;a<3;a++)Q.lathe([s*.66,.18+a*.028,-.6-i*1.6],[[.066,-.012],[.080,0],[.066,.012]],5,.2,[1.5,1.25,.85],12)}
   /* sazlar, nilüfer, sandal, balıkçı kulübesi */for(let i=0;i<34;i++){const s=i%2?1:-1;Q.bush(s*(2.8+R()*3.6),-2-R()*12,.30,34,[.40,.58,.22],1.0+R()*.5)}for(let i=0;i<24;i++)Q.lathe([(R()<.5?-1:1)*(1.5+R()*4),-.085,-2-R()*12],[[0,0],[.15+R()*.12,0],[0,.004]],5,.3,[.22,.52,.22],10);
   Q.at(-4.3,-8.2,.7,()=>{for(let i=0;i<9;i++){const t=(i-4)/4;Q.box([t*1.5,.10+t*t*.16,0],[.20,.20,.46*(1-t*t*.6)],2,.6,i%2?[.62,.26,.18]:[.80,.64,.48])}Q.box([-.2,.33,0],[.10,.02,.42],2,.4,wd);Q.box([.4,.42,.1],[.9,.02,.025],2,.4,wd,{ry:.3,rz:.1})});
   Q.at(5.2,-11.6,-.6,()=>{for(const a of[-1,1])for(const b of[-1,1])Q.box([a*1.4,.2,b*1.0],[.08,.9,.08],2,.5,ds);Q.box([0,.72,0],[1.7,.06,1.3],2,.6,wd);Q.box([0,1.75,-.1],[1.35,1.0,.95],2,1.0,[.62,.50,.42]);Q.shoji(-.5,1.7,.87,.34,.38,.9,2,2);Q.box([.55,1.45,.87],[.32,.68,.02],2,.5,ds);Q.cati(0,2.75,0,1.6,1.2,.45,.85,[.46,.42,.40])});Q.light(4.6,1.6,-10.2,1.6,[1,.62,.28]);
   for(const s of[-1,1])Q.lantern(s*.66,1.35,-11.8,[1,.60,.24],0);for(const s of[-1,1])Q.box([s*.66,.8,-11.8],[.03,.95,.03],2,.4,ds);
   for(let i=0;i<20;i++)Q.kayac(-38+i*4,-.8,-46-R()*5,3.6+R()*2,2.5+R()*5,3,[.36,.44,.42],0,8);for(let i=0;i<26;i++){const x=(R()-.5)*64;Q.lathe([x,1.2+R(),-42-R()*3],[[0,0],[1.1,0],[.8,1.4],[.9,1.45],[.5,2.7],[.55,2.75],[0,4.3]],5,.6,[.16,.32,.20],7)}
   for(const[x,z,h]of[[-7.6,-1.6,5],[7.4,-2.2,5.2]])Q.tree(x,z,h,900,{c:[.95,.50,.14],ao:.26,s:1.15});Q.at(-13,-30,.2,()=>Q.torii(0,2.4,5,[1.4,.28,.18]))},
  /* 4 gece poligonu */
  Q=>{const R=Q.R,bt=[.54,.57,.66],nm=[.15,.75,1],kz=[1,.25,.35];Q.ground(-24,24,6,-32,0,2.2,[.40,.43,.50]);for(const s of[-1,1]){Q.box([s*2.45,.012,-5.4],[.035,.010,6.2],11,1,nm,{ao:1.1});Q.box([s*2.75,.25,-5.4],[.14,.25,6.3],0,1.0,bt)}
   for(let i=0;i<5;i++)Q.box([0,.006,-2.4-i*2],[2.4,.003,.018],11,1,nm,{ao:.35});
   /* arka set: kum torbası duvarı ve ışıklı çerçeve */Q.box([0,1.6,-13.6],[5.2,1.6,.25],0,1.4,k(bt,.75));for(let r=0;r<4;r++)for(let i=0;i<18;i++){const q=[];for(let j=0;j<=8;j++){const a=j/8*3.1416;q.push([Math.sin(a)**.6*.15,-Math.cos(a)*.30])}Q.lathe([-5+i*.58+(r%2)*.29,.13+r*.22,-13.1],q,5,.3,[.62+R()*.2,.60+R()*.2,.56],12,1)}for(const s of[-1,1]){Q.box([s*4.9,2.2,-13.2],[.05,2.0,.05],11,1,kz,{ao:.9});Q.box([s*3.0,2.6,-13.3],[.9,.03,.03],11,1,nm,{ao:.9})}Q.box([0,3.9,-13.2],[4.9,.05,.05],11,1,kz,{ao:.9});
   /* projektör kuleleri */for(const[x,z]of[[-4.6,-3.4],[4.6,-3.4],[-4.9,-10.4],[4.9,-10.4]]){for(const a of[-1,1])for(const b of[-1,1])Q.box([x+a*.22,2.7,z+b*.22],[.025,2.7,.025],3,.5,[.42,.46,.54]);for(let i=0;i<7;i++)for(const b of[-1,1])Q.box([x,.4+i*.75,z+b*.22],[.32,.014,.014],3,.4,[.42,.46,.54],{rz:i%2?.9:-.9});const s=-Math.sign(x);Q.box([x+s*.1,5.45,z],[.5,.34,.10],3,.5,[.25,.27,.32],{ry:s*.7,rx:.45});for(let i=0;i<6;i++)Q.box([x+s*.18-.30+(i%3)*.30,5.28+(i/3|0)*.30,z+.12],[.11,.11,.03],11,1,[1,.95,.82],{ry:s*.7,rx:.45,ao:1.6})}
   Q.light(-2.6,4.6,-4.4,11,[1,.93,.80]);Q.light(2.6,4.6,-8.6,13,[.82,.90,1]);Q.light(0,2.2,-12.0,3.0,[.5,.55,1]);
   /* ip ışıklar, bariyer, konteyner, şehir silueti */for(const z of[-4,-8,-12])for(let i=0;i<=16;i++){const t=i/16;Q.lathe([-4.6+t*9.2,4.7-1.5*t*(1-t)*2,z],[[0,0],[.035,.02],[.035,.05],[0,.075]],11,1,[1,.72,.36],8)}for(const s of[-1,1]){Q.box([s*7.2,1.25,-7],[1.2,1.25,3.2],BOYA,.8,s>0?[.12,.26,.42]:[.46,.14,.10]);for(let i=0;i<22;i++)Q.box([s*5.98,1.25,-4-i*.28],[.02,1.15,.07],BOYA,.6,s>0?[.10,.22,.36]:[.40,.12,.09]);Q.box([s*6.8,3.3,-13],[2.0,.7,.1],3,.8,[.2,.22,.28])}
   for(let i=0;i<34;i++){const x=-32+i*2+R(),h=3+R()*8,w=.8+R()*.6;Q.box([x,h/2,-30],[w,h/2,.8],0,2,[.05,.06,.10]);for(let j=0;j<h*1.6;j++)if(R()<.55)Q.box([x+(R()-.5)*w*1.3,.6+j*.55,-29.15],[.10,.09,.02],11,1,R()<.7?[1,.70,.32]:nm,{ao:.55})}}];
 const kur_={};
 /* ortam modeli ilk girişte kurulur; bellekte yalnız son iki ortam kalır */
 const sira=[];function ortam(e){if(kur_[e])return kur_[e];const tut=COL.slice();COL.length=0;const Q=WORLDS.kit(e*97+13);Q.kat=1;if(e)R3D.hikaye();YAP[e](Q);const t=Q.take(e?4:0,e?1:0);const cs=COL.slice();COL.length=0;COL.push(...tut);const v=ENV[e];sira.push(e);while(sira.length>2){const s=sira.shift();R3D.sil(kur_[s].m);delete kur_[s]}
  let env=null;if(v){const pl=new Float32Array(16),pc=new Float32Array(12);Q.lights.slice(0,3).forEach((l,i)=>{pl.set([l[0],l[1],l[2],l[3]],i*4);pc.set(l.slice(4,7),i*3)});env={...v,dir:DIR(v.dir),pl,pc}}
  return kur_[e]={m:t.m,n:t.n,cg:t.cg,env,cols:e?[]:cs,ad:ORT[e].ad}}
 /* ---- DÜZENEK KURUCU: gövdeler (raf, kaide, engel) ve hedefler ---- */
 function kurucu(e,R){const G=[],H=[],tema=ORT[e].tr;let zn=0;
  const govde=o=>{o.c0=o.c.slice();G.push(o);return o},hedef=(g,t,dx=0,dz=0,ek)=>{const L=RENK[t]||[[1,1,1]];H.push({t,g:G.indexOf(g),dx,dz,tint:L[R()*L.length|0],vr:R()*12|0,...ek})};
  const fn=o=>o.mx||o.my?{k:'git',ax:o.mx||0,ay:o.my||0,T:o.T||4,ph:o.ph??R()*6.28}:null,yaz=(g,T,w,ek)=>{const L=T.replace(/ /g,'').split('');L.forEach((t,i)=>hedef(g,t,L.length<2?0:mix(-w,w,i/(L.length-1)),0,ek))};
  const b={R,G,H,tema,
   raf(x,y,d,w,T,o={}){const g=govde({k:'raf',c:[x,y-.02,-d],h:[w,.02,.10],ust:.02,mat:tema.raf[0]==3?'metal':'wood',fn:fn(o),as:o.as});yaz(g,T,w-Math.min(.085,w*.4),o.ek);return g},
   kaide(x,y,d,T,o={}){const r=o.r||(T.length>1?.20:.11);const g=govde({k:'kaide',c:[x,y/2,-d],r,hy:y/2,ust:y/2,mat:{varil:'metal',tas:'stone',celik:'metal',kazik:'wood',isik:'metal'}[tema.kai]});yaz(g,T,r*.62,o.ek);return g},
   doner(x,y,d,r,T,sn){const g=govde({k:'doner',c:[x,y-.025,-d],r:r+.05,hy:.025,ust:.025,mat:'metal',fn:{k:'don',T:sn,ph:R()*6.28}});const L=T.split('');L.forEach((t,i)=>{const a=i/L.length*6.283;hedef(g,t,Math.cos(a)*r*.82,Math.sin(a)*r*.82)});return g},
   /* zincirleme hedefler: biri kırılınca dalga zincir boyunca komşulara yürür */
   zincir(P){const id=++zn;P.forEach(([x,y,d,t],i)=>b.kaide(x,y,d,t,{ek:{zn:id,zi:i}}));govde({k:'zincir',c:[0,0,0],yok:1,P:P.map(([x,y,d])=>[x,y-.03,-d])})},
   pano(x,y,d,w,h,o={}){return govde({k:'pano',c:[x,y,-d],h:[w,h,.025],mat:o.m?'metal':tema.pano[0]==3?'metal':'wood',fn:fn(o),eng:1,ik:o.m})},
   kolon(x,d,r,h){return govde({k:'kolon',c:[x,h/2,-d],r,hy:h/2,mat:tema.kol[0]==0?'stone':tema.kol[0]==2?'wood':'metal',eng:1})},
   sarkac(x,y,d,L,a,T){return govde({k:'sarkac',c:[x,y-L,-d],r:.13,hy:.15,mat:'wood',fn:{k:'sal',p:[x,y,-d],L,a,T,ph:R()*6.28},eng:1})},
   pervane(x,y,d,r,n,T){const ph=R()*6.28;for(let i=0;i<n;i++)govde({k:'kol',c:[x,y,-d],h:[r,.05,.02],mat:'metal',fn:{k:'cev',T,ph:ph+i*Math.PI/n},eng:1,i,ay:y});},
   tahta(x,y,d,ry=0){govde({k:'tahta',c:[x,y,-d],h:[.42,.55,.02],ry,mat:'wood',board:1});b.bulls=(b.bulls||0)+1}};return b}
 /* ---- 40 BÖLÜM: [ad, kurulum, fazladan kart, süre, ipucu]. Ortam dörder bölümde bir değişir ---- */
 const B=[
  ['İlk Atış',b=>{b.masa('ksu',.34)},4,0,'Parmağını karttan şişeye sürükle, bırak'],
  ['İki Raf',b=>{b.raf(-.30,1.55,5.0,.26,'kg');b.raf(.34,1.05,4.6,.24,'sj')},3],
  ['Direğin Arkası',b=>{b.kaide(0,1.0,5.6,'u');b.kolon(0,4.4,.12,2.5);b.raf(.50,1.62,5.4,.16,'k');b.raf(-.50,1.62,5.4,.16,'s')},3,0,'Direğin yanından dolaştırarak çiz'],
  ['Asma Raf',b=>{b.raf(0,1.50,5.6,.20,'by',{mx:.42,T:5.2});b.kaide(-.45,.90,6.2,'m');b.kaide(.45,.90,6.2,'m')},3],
  ['Taş Bahçe',b=>{b.kaide(-.62,.85,6.4,'v');b.kaide(0,1.15,7.0,'p');b.kaide(.62,.85,6.4,'v');b.pano(0,1.0,4.2,.20,.50)},3,0,'Panonun yanından geç, arkadaki kâseye ulaş'],
  ['Üç Basamak',b=>{b.kaide(-.60,.70,5.6,'d');b.kaide(-.10,1.10,6.4,'i');b.kaide(.45,1.50,7.2,'v');b.tahta(.70,2.35,8.4,-.1)},3],
  ['Sallanan Kütük',b=>{b.raf(0,1.25,7.0,.42,'kdy');b.sarkac(0,2.9,4.2,1.55,.42,3.4)},3,0,'Kütük geçince bırak'],
  ['Zincirli Vazolar',b=>{b.zincir([[-.75,.95,7.0,'v'],[-.35,1.12,7.2,'p'],[.08,1.25,7.4,'v'],[.50,1.12,7.2,'p']]);b.pano(.38,1.20,4.6,.26,.45)},1,0,'Zincirin bir ucunu kır, gerisi gelir'],
  ['Montaj Hattı',b=>{b.raf(0,1.10,6.2,.30,'mmm',{mx:.40,T:6});b.raf(0,1.75,6.8,.30,'jj',{mx:.40,T:4.6,ph:2})},3],
  ['Döner Tabla',b=>{b.doner(0,1.05,6.4,.36,'kmkm',7);b.tahta(.72,2.15,8.2,-.1)},3],
  ['Pervane',b=>{b.raf(0,1.40,7.4,.34,'urb');b.pervane(0,1.45,4.4,.42,1,4.4);b.kaide(-.85,.80,7.0,'m')},3,0,'Kanatların arasından ya da yanından geçir'],
  ['Baskı Kapısı',b=>{b.kaide(-.40,1.10,7.6,'r');b.kaide(.40,1.10,7.6,'g');b.kaide(0,1.55,8.2,'m');b.pano(0,1.30,4.8,.24,.34,{mx:.26,T:4.2,m:1})},5,70],
  ['Göl Kıyısı',b=>{b.kaide(-.85,.75,7.4,'k');b.kaide(-.28,1.00,8.2,'u');b.kaide(.30,1.00,8.2,'i');b.kaide(.88,.75,7.4,'g')},3],
  ['Yelkenler',b=>{b.raf(-.55,1.35,7.8,.18,'bk');b.raf(.55,1.35,7.8,.18,'yk');b.pano(-.33,1.40,4.6,.17,.48,{m:1});b.pano(.33,1.40,4.6,.17,.48,{m:1});b.kaide(0,.70,7.2,'o')},5],
  ['Dalgadaki Raf',b=>{b.raf(0,1.20,7.8,.40,'sjs',{my:.30,T:4});b.kaide(-1.0,1.40,8.6,'v');b.kaide(1.0,1.40,8.6,'v');b.kolon(0,4.4,.09,2.4)},4],
  ['Uzak Kazıklar',b=>{b.zincir([[.95,.85,8.0,'k'],[.55,1.05,8.4,'k'],[.15,1.20,8.8,'k']]);b.kaide(-.70,1.15,9.2,'c');b.pano(-.30,1.15,5.0,.24,.42);b.tahta(-.95,2.3,9.6,.1)},2],
  ['Işıklar Açık',b=>{b.kaide(-.70,.95,7.6,'c');b.kaide(0,1.30,8.4,'o');b.kaide(.70,.95,7.6,'c');b.kolon(-.35,4.6,.08,2.4);b.kolon(.35,4.6,.08,2.4)},3],
  ['Neon Çark',b=>{b.doner(0,1.20,7.6,.42,'bcbc',6);b.pano(0,1.10,4.8,.17,.36,{my:.25,T:3.6})},3],
  ['Çapraz Kollar',b=>{b.raf(0,1.65,8.4,.40,'drd');b.raf(0,1.00,8.0,.30,'mm');b.pervane(0,1.35,5.0,.46,2,6)},4,0,'Kollar yavaş döner, boşluğu bekle'],
  ['Gece Nöbeti',b=>{b.raf(-.62,1.50,8.6,.16,'u',{mx:.22,T:3.6});b.raf(.62,1.50,8.6,.16,'i',{mx:.22,T:3.6,ph:3});b.kaide(0,.90,8.2,'o');b.pano(0,1.05,4.8,.22,.40);b.tahta(0,2.55,9.8)},3,80],
  /* ikinci tur: aynı ortamlar, daha uzak hedefler ve birlikte çalışan engeller */
  ['Raf Labirenti',b=>{b.raf(-.75,1.75,8.2,.18,'kj');b.raf(.75,1.15,8.4,.18,'yk');b.raf(0,1.45,8.8,.15,'r');b.pano(-.28,1.62,5.0,.16,.36);b.pano(.28,1.05,5.6,.20,.36)},4],
  ['Hurda Asansör',b=>{b.raf(-.50,1.40,8.0,.24,'mm',{my:.40,T:4.4});b.raf(.50,1.40,8.0,.24,'gg',{my:.40,T:4.4,ph:3.1});b.kolon(0,4.8,.12,2.6);b.kaide(0,1.05,8.6,'d')},2],
  ['Çift Sarkaç',b=>{b.raf(0,1.30,8.6,.55,'usbk');b.sarkac(-.22,3.0,4.6,1.65,.36,3.0);b.sarkac(.25,3.0,5.6,1.60,.40,3.8)},4],
  ['Devrilen Sıra',b=>{b.zincir([[-.95,1.0,8.2,'s'],[-.58,1.15,8.4,'s'],[-.20,1.30,8.6,'s'],[.20,1.30,8.6,'s'],[.58,1.15,8.4,'s']]);b.raf(.80,1.95,8.8,.14,'u');b.pano(-.62,1.15,5.2,.26,.44);b.tahta(-.3,2.4,9.6,.05)},1],
  ['Köprü Altı',b=>{b.pano(0,1.36,5.2,.50,.13);b.kaide(-.80,1.20,8.6,'p');b.kaide(0,1.72,9.0,'v');b.kaide(.80,1.20,8.6,'p');b.kaide(0,.75,7.8,'d')},4,0,'Kirişin altından, üstünden ya da yanından geçir'],
  ['Dönen Fenerlik',b=>{b.doner(-.55,1.40,8.4,.30,'vdv',5.4);b.doner(.62,1.00,8.8,.28,'iyi',6.6);b.kolon(0,4.8,.16,2.5)},2],
  ['Bambu Perde',b=>{for(let i=0;i<5;i++)b.kolon(-.68+i*.34,4.8+(i%2)*.5,.045,2.7);b.raf(-.55,1.30,9.0,.20,'pp');b.raf(.55,1.30,9.0,.20,'kk');b.kaide(0,1.65,9.4,'v')},4],
  ['Bahçe Sınavı',b=>{b.raf(0,1.80,9.0,.24,'bv',{mx:.60,T:5});b.zincir([[-.60,.85,8.4,'p'],[-.20,.95,8.6,'p'],[.20,.95,8.6,'p']]);b.sarkac(0,2.9,4.8,1.6,.50,3.4);b.kaide(.95,1.05,8.8,'d')},2,85],
  ['Pres Hattı',b=>{b.raf(0,1.35,9.0,.50,'mjmj',{mx:.35,T:6});b.pano(-.34,1.35,5.0,.13,.40,{my:.35,T:3.4,m:1});b.pano(.34,1.35,5.0,.13,.40,{my:.35,T:3.4,ph:3.1,m:1})},4],
  ['Çifte Pervane',b=>{b.kaide(-.75,1.30,9.0,'r');b.kaide(0,1.55,9.4,'c');b.kaide(.75,1.30,9.0,'r');b.pervane(-.38,1.40,5.0,.30,1,3.8);b.pervane(.38,1.40,5.6,.30,1,-4.6)},2],
  ['Çelik Kasnak',b=>{b.doner(0,1.70,9.0,.40,'mgmg',5);b.doner(0,.95,8.6,.40,'jsjs',-6);b.pano(0,1.35,5.2,.13,.42)},4],
  ['Vardiya Sonu',b=>{b.raf(-.70,1.90,9.4,.16,'c');b.raf(.70,1.90,9.4,.16,'c');b.zincir([[-.62,.95,8.8,'m'],[-.22,1.10,9.0,'r'],[.22,1.10,9.0,'r'],[.62,.95,8.8,'m']]);b.pervane(0,1.50,5.2,.40,2,7);b.tahta(0,2.6,10)},2,90],
  ['Karşı Kıyı',b=>{b.kaide(-1.05,.80,9.0,'u');b.kaide(-.40,1.25,9.8,'b');b.kaide(.40,1.25,9.8,'b');b.kaide(1.05,.80,9.0,'u');b.pano(-.38,1.10,5.4,.20,.50,{m:1});b.pano(.38,1.10,5.4,.20,.50,{m:1})},2],
  ['Salıncak Raflar',b=>{b.raf(-.60,1.70,9.4,.22,'ky',{mx:.30,T:3.8});b.raf(.60,1.15,9.0,.22,'yk',{mx:.30,T:3.8,ph:1.6});b.kolon(-.18,5.2,.09,2.6);b.kolon(.22,4.7,.09,2.6)},2],
  ['Fırtına Öncesi',b=>{b.raf(0,1.45,9.4,.55,'iiii',{my:.35,T:3.6});b.sarkac(-.30,3.0,5.0,1.6,.45,2.8);b.pano(.42,1.30,5.6,.16,.50,{m:1})},2],
  ['Yarım Daire',b=>{b.zincir([[-1.05,1.0,9.0,'o'],[-.62,1.2,9.4,'k'],[-.18,1.35,9.7,'k'],[.26,1.35,9.7,'k'],[.70,1.2,9.4,'k']]);b.kaide(1.08,1.05,9.0,'o');b.pano(-.45,1.25,5.2,.30,.40);b.pano(.52,1.20,5.8,.18,.55,{m:1});b.tahta(.1,2.6,10.2)},1],
  ['Siber Kapı',b=>{b.pano(-.36,1.35,5.4,.22,.55,{mx:.16,T:4});b.pano(.36,1.35,5.4,.22,.55,{mx:-.16,T:4,ph:0});b.kaide(-.55,1.20,9.4,'c');b.kaide(0,1.45,9.9,'r');b.kaide(.55,1.20,9.4,'c')},2],
  ['Işık Halkası',b=>{b.doner(0,1.40,9.6,.55,'ococo',7.5);b.pervane(0,1.45,5.4,.42,1,5);b.kaide(-1.10,1.70,10,'b');b.kaide(1.10,1.70,10,'b')},2],
  ['Hayalet Raf',b=>{b.raf(0,2.00,9.8,.30,'dbd',{mx:.70,T:4.4});b.raf(0,1.10,9.4,.30,'sms',{mx:.70,T:5.2,ph:2});b.sarkac(0,3.0,5.0,1.65,.55,3.2);b.kolon(-.62,5.8,.07,2.6)},2],
  ['Kart Ustası',b=>{b.doner(-.70,1.65,9.8,.28,'rcr',5);b.raf(.70,1.65,9.8,.20,'vv',{my:.35,T:4});b.zincir([[-.42,.90,9.2,'j'],[0,1.02,9.4,'j'],[.42,.90,9.2,'j']]);b.pano(0,1.45,5.2,.24,.50,{mx:.18,T:4.6,m:1});b.sarkac(0,3.1,6.4,1.5,.5,3);b.tahta(0,2.75,10.4)},2,110]];
 const ORTAM=n=>(((n-1)/4)|0)%5;
 function plan(e,seed,f,ek,ad,o){const b=kurucu(e,rng(seed*7919+17));b.masa=(T,w)=>{const g={k:'masa',c:[0,TABLE.y-.025,(TABLE.z0+TABLE.z1)/2],h:[.95,.025,.18],ust:.025,mat:'wood',yok:e==0,sbt:1};g.c0=g.c.slice();b.G.push(g);T.split('').forEach((t,i,L)=>b.H.push({t,g:b.G.indexOf(g),dx:mix(-w,w,L.length<2?.5:i/(L.length-1)),dz:(b.R()-.5)*.06,tint:RENK[t]?RENK[t][b.R()*RENK[t].length|0]:[1,1,1],vr:i}))};f(b);const mes=Math.max(...b.H.map(h=>-b.G[h.g].c[2])),bulls=b.bulls||0;
  return{ad,ortam:e,govde:b.G,hedef:b.H,bottles:b.H,plats:[...new Set(b.H.filter(h=>b.G[h.g].fn).map((h,i)=>i))],crates:[],bulls,mes,cards:b.H.length+bulls+ek,time:0,engel:b.G.filter(g=>g.eng).length,...o}}
 const bolum=n=>{const q=B[(n-1)%B.length];return plan(ORTAM(n),n,q[1],q[2],q[0],{n,time:q[3]||0,ipucu:q[4]})};
 /* günlük mücadele: günün tohumu bir bölümün kurulumunu, ortamını ve kart sayısını seçer */
 const gunluk=day=>{const R=rng(day%99991),i=8+(R()*30|0),e=R()*5|0,q=B[i];return plan(e,day%99991,q[1],2,'Günlük Mücadele',{n:16,time:80+(R()*3|0)*10})};
 const ikili=r=>plan(r%5,900+r,b=>{b.raf(-.45,1.35,6.2,.24,'ku');b.raf(.45,1.35,6.2,.24,'gb',{mx:.2,T:5});b.kaide(0,.95,6.6,'v');b.kaide(-.75,1.0,6.8,'m');b.kaide(.75,1.0,6.8,'m')},3,'Düello',{n:10,cards:10,duel:true});
 /* ---- gövdenin t anındaki yeri: {c, ry, rz} ---- */
 function yer(g,t){const f=g.fn,c=g.c0;if(!f)return{c,ry:g.ry0||0,rz:0};const u=t*6.28319/f.T+f.ph;
  if(f.k=='git')return{c:[c[0]+f.ax*Math.sin(u),c[1]+f.ay*Math.sin(u),c[2]],ry:0,rz:0};if(f.k=='don')return{c,ry:u%6.28319,rz:0};
  if(f.k=='sal'){const a=f.a*Math.sin(u);return{c:[f.p[0]+Math.sin(a)*f.L,f.p[1]-Math.cos(a)*f.L,f.p[2]],ry:0,rz:0,a}}return{c,ry:0,rz:u%6.28319}}
 /* hedefin taşıyıcı üstündeki yeri (kütle merkezi) */
 function hedefYer(h,g,T,t){const y=yer(g,t),s=Math.sin(y.ry),k=Math.cos(y.ry);return[y.c[0]+h.dx*k+h.dz*s,y.c[1]+g.ust+T.COM+.0003,y.c[2]-h.dx*s+h.dz*k]}
 /* ---- gövde modelleri: duranlar tek ağda, hareketliler ayrı ---- */
 function model(c){const Q=WORLDS.kit(c.n*13+5),e=c.ortam,tr=ORT[e].tr,hr=[],[rl,rc]=tr.raf,[dl,dc]=tr.dir,al=e==1||e==3?[.86,.60,.24]:[1.4,1.0,.4],su=e==3?-.7:0;
  const kup=(p,h,l,cl,o)=>Q.box(p,h,l,.5,cl,o);
  const rafC=(x,y,z,g)=>{kup([x,y,z],g.h,rl,rc);for(const s of[-1,1])kup([x+s*(g.h[0]-.012),y,z],[.014,.026,.104],3,k(al,e==4?.4:.8));if(e==4)kup([x,y,z+.102],[g.h[0]*.96,.006,.003],11,[.2,.8,1],{ao:1})};
  const say={};
  c.govde.forEach((g,gi)=>{const[x,y,z]=g.c0,ayri=f=>{hr.push([g,f])};
   if(g.k=='raf'){if(!g.fn){rafC(x,y,z,g);for(const s of[-1,1]){kup([x+s*(g.h[0]-.03),(y+su)/2,z-.05],[.018,(y-su)/2,.018],dl,dc);kup([x+s*(g.h[0]-.03),y-.07,z],[.010,.050,.09],dl,dc)}}
     else if(g.fn.ay){/* düşey ray */const a=Math.abs(g.fn.ay);for(const s of[-1,1]){kup([x+s*(g.h[0]+.03),(y+a+.35+su)/2,z-.03],[.016,(y+a+.35-su)/2,.016],dl,dc)}kup([x,y+a+.35,z-.03],[g.h[0]+.05,.022,.022],dl,dc);ayri(()=>{rafC(0,0,0,g);for(const s of[-1,1])kup([s*(g.h[0]+.03),0,-.03],[.026,.04,.026],3,al)})}
     else{/* üst ray: raf çubuklarla asılı kayar */const a=Math.abs(g.fn.ax)+g.h[0]+.12,yy=y+.72;kup([x,yy,z],[a,.022,.03],dl,dc);for(const s of[-1,1]){kup([x+s*a,(yy+su)/2,z],[.022,(yy-su)/2,.022],dl,dc);kup([x+s*(a-.08),yy-.08,z],[.012,.11,.012],dl,dc,{rz:s*.785})}ayri(()=>{rafC(0,0,0,g);for(const s of[-1,1]){kup([s*(g.h[0]-.02),.36,0],[.006,.36,.006],3,[.7,.66,.6]);Q.lathe([s*(g.h[0]-.02),.735,.0],[[0,-.012],[.022,-.012],[.022,.012],[0,.012]],3,.3,al,12)}})}}
   else if(g.k=='kaide'){const r=g.r,h=g.hy*2,A=tr.kai;if(A=='varil'){const n=Math.max(1,Math.round(h/.42)),q=h/n;for(let i=0;i<n;i++)Q.lathe([x,i*q,z],[[0,0],[r,0],[r*1.04,.012],[r,.03],[r,q*.32],[r*1.05,q*.35],[r,q*.38],[r,q*.63],[r*1.05,q*.66],[r,q*.69],[r,q-.02],[r*1.04,q-.008],[r,q],[0,q]],3,.6,[[.62,.20,.13],[.20,.34,.42],[.55,.46,.20]][(gi+i)%3],22)}
     else if(A=='tas')Q.lathe([x,0,z],[[0,0],[r*1.35,0],[r*1.35,.07],[r*1.0,.11],[r*.80,.16],[r*.74,h-.14],[r*.92,h-.07],[r*1.12,h-.05],[r*1.12,h],[0,h]],0,.7,[.82,.84,.86],16);
     else if(A=='celik'){Q.lathe([x,0,z],[[0,0],[r*1.3,0],[r*1.3,.03],[r*.42,.05],[r*.42,h-.06],[r*1.1,h-.035],[r*1.1,h],[0,h]],3,.5,[.78,.80,.86],20);Q.lathe([x,h-.02,z],[[r*1.1,-.012],[r*1.13,0],[r*1.1,.012]],BOYA,.3,[.95,.62,.05],20)}
     else if(A=='kazik'){Q.lathe([x,-.8,z],[[0,0],[r*.95,0],[r*.88,h+.74],[r,h+.76],[r,h+.80],[0,h+.80]],2,.5,[.60,.48,.38],14);for(let i=0;i<3;i++)Q.lathe([x,h-.16-i*.03,z],[[r*.89,-.013],[r*1.02,0],[r*.89,.013]],5,.2,[1.5,1.25,.85],14)}
     else{Q.lathe([x,0,z],[[0,0],[r*1.25,0],[r*1.25,.05],[r*.55,.09],[r*.55,h-.08],[r*1.08,h-.05],[r*1.08,h],[0,h]],3,.5,[.42,.46,.56],20);Q.lathe([x,h-.025,z],[[r*1.085,-.010],[r*1.10,0],[r*1.085,.010]],11,1,gi%2?[.2,.8,1]:[1,.3,.45],20);Q.lathe([x,.05,z],[[r*1.0,0],[r*.9,.012]],11,1,gi%2?[.2,.8,1]:[1,.3,.45],20)}}
   else if(g.k=='doner'){Q.lathe([x,su,z],[[g.r*.6,0],[g.r*.6,.05],[.035,.09],[.035,y-g.hy-su],[0,y-g.hy-su]],3,.5,[.55,.55,.60],16);ayri(()=>{const r=g.r;Q.lathe([0,0,0],[[0,-.025],[r*.94,-.025],[r,-.012],[r,.020],[r*.985,.025],[0,.025]],rl==2?2:3,.5,rc,30);Q.lathe([0,0,0],[[r,-.006],[r*1.012,.004],[r,.014]],e==4?11:3,.4,e==4?[.2,.8,1]:al,30);for(let i=0;i<8;i++){const a=i/8*6.283;kup([Math.cos(a)*r*.55,.0256,Math.sin(a)*r*.55],[r*.32,.0008,.006],3,al,{ry:-a})}Q.lathe([0,.025,0],[[.05,0],[.04,.02],[0,.026]],3,.3,al,14)})}
   else if(g.k=='masa'&&!g.yok){kup([0,y,z],[.95,.025,.18],2,[1,.86,.7]);for(const s of[-1,1])kup([s*.82,(y+su)/2,z],[.05,(y-su)/2,.12],2,[.8,.62,.5])}
   else if(g.k=='pano'){const[w,h]=g.h,ciz=(X,Y,Z)=>{const[pl,pc]=g.ik?tr.pan2:tr.pano;kup([X,Y,Z],[w-.012,h-.012,.012],pl,pc);for(const s of[-1,1]){kup([X+s*(w-.018),Y,Z],[.018,h,.024],dl,dc);kup([X,Y+s*(h-.018),Z],[w,.018,.024],dl,dc)}const n=Math.max(1,Math.round(h*2/.34));for(let i=1;i<n;i++)kup([X,Y-h+i*2*h/n,Z+.014],[w-.02,.010,.006],dl,k(dc,.8));if(e==4||e==2)for(const s of[-1,1])kup([X,Y+s*(h-.05),Z+.026],[w*.86,.010,.003],e==4?11:BOYA,e==4?[1,.28,.42]:[.95,.62,.05],{ao:.9});if(w>.14&&h>.25)kup([X,Y,Z+.016],[Math.min(w,h)*.30,Math.min(w,h)*.30,.004],3,al,{rz:.785})};
     if(!g.fn){ciz(x,y,z);const alt=y-h;if(alt>.05||su)for(const s of[-1,1])kup([x+s*(w-.04),(alt+su)/2,z],[.016,(alt-su)/2,.016],dl,dc)}else{if(g.fn.ay){const a=Math.abs(g.fn.ay);for(const s of[-1,1])kup([x+s*(w+.025),(y+h+a+su)/2,z],[.014,(y+h+a-su)/2,.014],dl,dc);kup([x,y+h+a+.02,z],[w+.04,.02,.02],dl,dc)}else{const a=Math.abs(g.fn.ax)+w+.05,yy=y+h+.10;kup([x,yy,z],[a,.018,.022],dl,dc);for(const s of[-1,1])kup([x+s*a,(yy+su)/2,z],[.018,(yy-su)/2,.018],dl,dc)}ayri(()=>{ciz(0,0,0);if(g.fn.ax)for(const s of[-1,1])kup([s*w*.6,h+.05,0],[.008,.06,.008],3,al)})}}
   else if(g.k=='kolon'){const r=g.r,h=g.hy*2,[l,cl]=tr.kol;if(r<.06&&e==1){for(let i=0;i<7;i++)Q.lathe([x,0,z],[[r,h*i/7],[r*.94,h*(i+1)/7-.02],[r*1.18,h*(i+1)/7]],5,.6,[.50,.82,.32],10)}else{Q.lathe([x,su,z],[[0,0],[r*1.3,0],[r*1.3,.10-su],[r,.15-su],[r,h-.12-su],[r*1.2,h-.08-su],[r*1.2,h-su],[0,h-su]],l,.7,cl,20);for(const q of[.34,h-.30])Q.lathe([x,q,z],[[r,0],[r*1.09,.01],[r*1.09,.05],[r,.06]],e==4?11:3,.3,e==4?[.2,.8,1]:al,20)}}
   else if(g.k=='sarkac'){const f=g.fn;kup([x,f.p[1]+.03,z],[.62,.03,.04],dl,dc);for(const s of[-1,1])kup([x+s*.62,(f.p[1]+su)/2,z],[.024,(f.p[1]-su)/2,.024],dl,dc);ayri(()=>{const r=.13,h=.15;Q.lathe([0,0,0],[[0,-h],[r*.92,-h],[r,-h*.8],[r,h*.8],[r*.92,h],[0,h]],2,.5,[.80,.60,.44],20);for(const q of[-.09,.09])Q.lathe([0,q,0],[[r,-.014],[r*1.07,0],[r,.014]],3,.3,[.6,.52,.44],20);const L=f.L-h;for(let i=0;i<L/.05;i++)kup([0,h+i*.05,0],[i%2?.004:.012,.028,i%2?.012:.004],3,[.62,.56,.50])})}
   else if(g.k=='kol'){const r=g.h[0];if(!g.i){kup([x,(y+su)/2,z-.10],[.03,(y-su)/2,.03],dl,dc);Q.lathe([x,y,z],[[0,0],[0,0]],3,1,al,4)}ayri(()=>{kup([0,0,0],[r,.028,.014],3,[.72,.76,.84]);for(const s of[-1,1]){kup([s*(r-.09),0,0],[.09,.05,.018],e==4?11:BOYA,e==4?[1,.28,.42]:[.86,.14,.08]);kup([s*(r-.20),0,.002],[.02,.05,.018],BOYA,[.95,.92,.86])}if(!g.i){for(let i=0;i<10;i++){const a=i/10*6.283;kup([Math.cos(a)*.045,Math.sin(a)*.045,0],[.018,.020,.034],3,al,{rz:a})}}})}
   else if(g.k=='tahta'){const ry=g.ry||0,c_=Math.cos(ry),s_=Math.sin(ry);Q.box([x,y,z],[.42,.55,.018],2,.9,[.9,.86,.8],{ry});Q.box([x+s_*.022,y+.03,z+c_*.022],[.31,.38,.002],4,1,[1,1,1],{ry,fit:1});for(const s of[-1,1])kup([x+s*.32*c_,(y+su)/2,z-.04-s*.32*s_],[.03,(y-su)/2,.022],dl,dc,{ry})}
   else if(g.k=='zincir')for(let i=1;i<g.P.length;i++){const a=g.P[i-1],b=g.P[i],L=V.len(V.sub(b,a)),n=Math.ceil(L/.045);for(let j=0;j<=n;j++){const t=j/n,p=V.mix(a,b,t);p[1]-=.10*4*t*(1-t);Q.box(p,[.024,j%2?.004:.011,j%2?.011:.004],3,.3,[1.35,1.0,.42],{ry:-Math.atan2(b[2]-a[2],b[0]-a[0]),rz:Math.atan2(b[1]-a[1],L)-.4*(1-2*t)})}}});
  const L=[{mesh:Q.take().m,m:I4}];for(const[g,f]of hr){f();L.push({mesh:Q.take().m,m:I4,g})}return L}
 const mat4=(g,y)=>{let m=M.tr(y.c);if(y.ry)m=M.mul(m,M.axis([0,1,0],y.ry));if(y.rz)m=M.mul(m,M.axis([0,0,1],y.rz));if(y.a)m=M.mul(m,M.axis([0,0,1],y.a));return m};
 return{TIP,AD,ORT,B,camAg,ucgen,opak,ortam,bolum,gunluk,ikili,yer,hedefYer,model,mat4,ORTAM,BOLUM_SAY:B.length}})();
