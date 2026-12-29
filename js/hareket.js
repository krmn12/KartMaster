/* ---------- KART HAREKETLERİ, İZLER, KART TARZLARI (hepsi görünüş; güç vermez) ---------- */
/* Animasyon mağazası: hepsi elmasla bir kez alınır, seviyesi ve oyuna etkisi yoktur. elmas 0: baştan herkeste */
const HAREKET=[
 {id:'h_ust',ad:'El Üstünde Döndürme',r:0,elmas:0,sn:4.2,hex:'#ffcf4a',not:'Kart avucunun üstünde düz döner'},
 {id:'h_klasik',ad:'Klasik Kart Çevirme',r:0,elmas:30,sn:4.4,hex:'#dfe6f2',not:'Kart iki parmak ucu arasında ön ve arka yüzünü gösterir'},
 {id:'h_hizli',ad:'Tek Elle Hızlı Döndürme',r:1,elmas:60,sn:4.2,hex:'#5fc8ff',not:'Parmak ucunda hizlanıp yavaşlayan pervane'},
 {id:'h_parmak',ad:'Parmak Arasında Çevirme',r:1,elmas:90,sn:3.8,hex:'#c9d2e0',not:'Kart parmaktan parmağa yuvarlanır'},
 {id:'h_hava',ad:'Havaya Atıp Yakalama',r:1,elmas:120,sn:3.9,hex:'#4aa8ff',not:'Üç kez, her seferinde daha yükseğe'},
 {id:'h_iki',ad:'İki Kartı Birden Çevirme',r:2,elmas:150,sn:4.8,hex:'#ff6ab0',not:'İki kart ters yönde döner ve yer değiştirir'},
 {id:'h_efsane',ad:'Efsanevi Kart Sunumu',r:3,elmas:250,sn:5.6,hex:'#ffd24a',not:'Girdap, patlama ve altın hale'},
 {id:'h_destan',ad:'Destansı Kart Gösterisi',r:4,elmas:400,sn:7.4,hex:'#ff5a3a',not:'Ateş sarmalı, üçe bölünme, şimşek ve dev kart'},
 {id:'h_cevre',ad:'El Etrafında Döndürme',r:1,elmas:80,sn:4.0,hex:'#5fc8ff',not:'Kart elin çevresinde tur atar'},
 {id:'h_uc',ad:'Parmak Ucunda Döndürme',r:1,elmas:80,sn:3.8,hex:'#8dff7a',not:'İşaret parmağının ucunda topaç gibi'},
 {id:'h_geri',ad:'Bumerang Dönüşü',r:2,elmas:110,sn:3.4,hex:'#ff9a4a',not:'İleri uçar, kavis çizip ele döner'},
 {id:'h_yagmur',ad:'Kart Yağmuru',r:2,elmas:140,sn:4.6,hex:'#b46bff',not:'Kartlar yağar, sonuncusu eline düşer'},
 {id:'h_coklu',ad:'Çoklu Kart Gösterisi',r:2,elmas:140,sn:4.4,hex:'#ff6ab0',not:'Beş kart yelpaze açar'},
 {id:'h_spiral',ad:'Spiral Yükseliş',r:3,elmas:180,sn:4.2,hex:'#3affd0',not:'Kolun çevresinden sarılarak çıkar'},
 {id:'h_isin',ad:'Işınlanma',r:3,elmas:200,sn:3.8,hex:'#a04dff',not:'Kart kaybolur, başka yerde belirir'},
 {id:'h_kalkan',ad:'Kart Kalkanı',r:4,elmas:300,sn:4.8,hex:'#4a9dff',not:'On kart önünde dönen bir duvar örer'}];
const HRK=(()=>{
 const AVUC=[[.42,-.02,.05,.05],[.14,.14,.24,.14],[.01,.12,.24,.14],[-.10,.18,.28,.16],[-.20,.24,.32,.18]],ACIK=[[.30,.05,.08,.06],[.12,.02,.06,.04],[.01,0,.05,.04],[-.11,.02,.07,.05],[-.24,.05,.09,.06]],TEK=[[.10,.55,.55,.35],[.02,.02,.05,.04],[0,1.15,1.45,.8],[0,1.2,1.5,.8],[0,1.2,1.45,.75]];
 const TUT=[[.66,.86,.03,.16],[.06,.42,.42,.26],[0,.87,.41,.24],[-.04,.62,.60,.36],[-.12,.55,.66,.40]];
 const YON={tut:{y:[-.30,.86,-.36],z:[-.10,-.44,-.90]},avuc:{y:[-.16,.80,-.56],z:[.10,-.56,-.80]},sirt:{y:[-.14,.93,-.32],z:[.34,.24,.90]},goster:{y:[-.10,.98,-.10],z:[.24,.10,.96]},tek:{y:[-.10,.90,-.40],z:[.55,.30,.72]}};
 const ax=(u,a)=>M.axis(u,a),X=[1,0,0],Y=[0,1,0],Z=[0,0,1],T=6.283185;
 const E=(a,b,t)=>sstep(a,b,t);
 /* her hareket: t (0..1), s (saniye), k: araçlar -> {poz, kart:{p,r,s}, ek:[...], iz, patla} */
 const F={
  h_ust:(t,s,k)=>({poz:'avuc',kart:{p:k.A(-.3,7.5,-6.5-.7*Math.sin(s*2.4)),r:M.mul(ax(X,-1.12+.08*Math.sin(s*2)),ax(Z,s*7.5))},hale:[[k.A(-.3,7.5,-6.5),.085,[1.6,.9,.2]]]}),
  h_parmak:(t,s,k)=>{const u=(1-Math.cos(clamp((t-.08)/.84,0,1)*T*1))*1.5,i=Math.min(2,u|0),q=u-i,a=k.B(1+i),b=k.B(2+i),c=V.add(V.mix(a.p,b.p,q),V.mul(a.n,.010+.014*Math.sin(q*3.1416))),d=V.norm(V.mix(a.d,b.d,q)),g=V.norm(V.sub(b.p,a.p)),th=u*3.1416+.5,x=V.norm(V.add(V.mul(g,Math.cos(th)),V.mul(a.n,Math.sin(th)))),z=V.norm(V.cross(x,d));return{poz:'sirt',dal:u,kart:{m:M.basis(x,V.cross(z,x),z,c)}}},
/* parmak uçları arasında tutulan kart: eksen baş parmaktan orta parmağa, a kadar döner */
  h_klasik:(t,s,k)=>{const n=4,u=t*n,q=u%1,f=(u|0)+E(.18,.62,q),e=Math.sin(Math.PI*E(.18,.62,q));return{poz:'tut',kart:k.uclar(f*Math.PI+.10*Math.sin(s*2),.004*e,.16*e)}},
  h_hizli:(t,s,k)=>{/* açı, hizın toplamıdır: yavaş başlar, iki kez hizlanır */const w=T*(5.2*t-.40*Math.sin(t*T*2)-.30*Math.sin(t*T))*2;return{poz:'tut',kart:k.uclar(w,.006*Math.sin(t*T*2),.10*Math.sin(s*3.1)),hale:[[V.mix(k.U(0),k.U(2),.5),.062+.012*Math.sin(t*T*2),[.3,1.1,2.4]]]}},
  h_hava:(t,s,k)=>{const n=3,j=Math.min(2,t*n|0),q=t*n-j,u=clamp((q-.14)/.72,0,1),h=4*u*(1-u)*(.085+.045*j),don=E(0,1,u)*T*(1+j);return{poz:'avuc',kart:{p:V.add(k.A(-.3,7.4,-2.4),k.D([.012*Math.sin(u*T),h,0])),r:M.mul(ax(X,-1.05-don),ax(Z,.25*Math.sin(u*T)))},iz:u>.05&&u<.95&&j==2}},
  h_iki:(t,s,k)=>{const n=3,u=t*n,j=u|0,q=E(.30,.86,u%1),f=(j+q)*Math.PI,o=E(.02,.12,t)*(1-E(.92,1,t)),c=k.A(-.2,9.5,-7),y=Math.sin(Math.PI*q),k1=i=>{const a=f+i*Math.PI;return{p:V.add(c,k.D([Math.cos(a)*.052*o,.018*o+(i?-1:1)*.048*Math.sin(f)*(j%2?-1:1)*o,(i?-1:1)*.022*y])),r:M.mul(ax(Y,(i?-1:1)*(f*2+s*.6)),M.mul(ax(X,-.18),ax(Z,(i?1:-1)*(.16+f))))}};return{poz:'avuc',kart:k1(0),ek:[{...k1(1),s:o}],hale:[[c,.055+.02*y,[2.2,.5,1.3]]]}},
  h_destan:(t,s,k)=>{/* 0 yükseliş, .16 sarmal, .46 üçe bölünme, .66 çarpışma ve şimşek, .72 dev kart, .92 ele iniş */
   const c=V.add(k.A(-.3,8,-6),k.D([0,.075*E(.02,.16,t)*(1-E(.90,1,t)),0])),sr=E(.12,.24,t)*(1-E(.42,.52,t)),uc=E(.44,.52,t)*(1-E(.60,.665,t)),dv=E(.655,.72,t)*(1-E(.90,.985,t)),ek=[],hiz=s*(3.2+3*sr);
   for(let i=0;i<10;i++){const q=(i/10+s*.22)%1,a=hiz+i*1.9,r=(.055+.085*Math.sin(q*3.1416))*sr;ek.push({p:V.add(c,k.D([Math.cos(a)*r,(q-.5)*.24*sr,Math.sin(a)*r])),r:M.mul(ax(Y,-a+1.57),ax(X,.5-q)),s:.62*sr*Math.min(1,6*q*(1-q)*1.5)})}
   for(const i of[-1,1]){const a=s*3.4+i*2.094;ek.push({p:V.add(c,k.D([Math.sin(a)*.115*uc,.03*Math.sin(a*2)*uc,Math.cos(a)*.07*uc])),r:M.mul(ax(Y,a),ax(Z,i*.12)),s:uc})}
   const a0=s*3.4,p=V.add(c,k.D([Math.sin(a0)*.115*uc,0,Math.cos(a0)*.07*uc+.03*dv]));
   return{poz:t>.10&&t<.95?'avuc':'avuc',kart:{p,r:M.mul(ax(Y,mix(s*2.2*(1-dv),T*2*E(.66,.90,t),dv>0?1:uc?1:0)+(uc>0?a0*uc:0)),ax(X,-.10*(1-dv))),s:1+.62*dv},ek,iz:sr>.2,ates:sr>.15,hale:[[V.add(c,k.D([0,-.055,0])),.10*sr+.02*uc,[3,.7,.2]],...(dv>.02?[[c,.10+.03*Math.sin(s*5)+.10*(1-E(.66,.76,t)),[4,1.5,.3],1],[V.add(c,k.D([0,-.07,0])),.13*dv,[3.4,.9,.2]]]:[])],an:t<.16?0:t<.45?1:t<.655?2:t<.93?3:4}},
  h_cevre:(t,s,k)=>{const a=s*5.2,c=k.A(-.3,6,0);return{poz:'sirt',kart:{p:V.add(c,k.D([Math.cos(a)*.125,.025*Math.sin(a*2),Math.sin(a)*.115])),r:M.mul(ax(Y,-a+1.57),ax(X,.25))},hale:[[c,.125,[.3,1,2]]]}},
  h_uc:(t,s,k)=>({poz:'tek',kart:{p:V.add(k.U(1),k.D([0,.012,0])),r:M.mul(ax(X,-1.25+.10*Math.sin(s*3)),M.mul(ax(Y,.10*Math.cos(s*3)),ax(Z,s*16)))}}),
  h_geri:(t,s,k)=>{const q=clamp((t-.12)/.72,0,1),a=q*T;return{poz:'avuc',kart:{p:V.add(k.A(-.3,8,-3),k.D([-.24*Math.sin(a),.10*Math.sin(q*3.14),-.75*(1-Math.cos(a))*.5])),r:M.mul(ax(X,-1.1),M.mul(ax(Y,.5*Math.sin(a)),ax(Z,s*26)))},iz:1}},
  h_yagmur:(t,s,k)=>({poz:'avuc',kart:{p:V.add(k.A(-.3,8,-3),k.D([0,.42*(1-E(.62,.84,t))*E(.09,.12,t),0])),r:M.mul(ax(X,-1.0),ax(Z,s*6*(1-E(.7,.9,t)))),s:Math.max(E(.55,.62,t),1-E(.02,.09,t))},ek:Array.from({length:14},(_,i)=>{const h=(i*.618)%1,q=(t*2.2+h*1.4)%1;return{p:V.add(k.A(-.3,8,-3),k.D([(h-.5)*.30,.34-q*.62,-.10*((i*.37)%1)])),r:M.mul(ax(Y,s*3+i),ax(X,s*4+i*2)),s:.72*E(0,.12,q)*(1-E(.82,1,q))*(1-E(.78,.9,t))*E(.06,.16,t)}})}),
  h_coklu:(t,s,k)=>{const o=E(.10,.30,t)*(1-E(.78,.92,t)),c=k.A(-.3,5,-6),f=i=>{const a=(i-2)*.42*o+.16*Math.sin(s*2.2)*o;return{p:V.add(c,k.D([Math.sin(a)*.125,Math.cos(a)*.125-.03,.004*i])),r:M.mul(ax(Z,-a),ax(Y,.35*Math.sin(s*3+i)*o))}};return{poz:'avuc',kart:f(2),ek:[0,1,3,4].map(i=>({...f(i),s:o}))}},
  h_isin:(t,s,k)=>{const L=[[.10,.30,[0,.02,0]],[.34,.50,[-.13,.13,-.05]],[.54,.70,[.11,.17,-.03]],[.74,1.1,[0,.04,0]]];let q=null,j=0;L.forEach((l,i)=>{if(t>=l[0]&&t<l[1]){q=l;j=i}});const c=k.A(-.3,7.5,-5);if(!q)return t<.1?{poz:'avuc',kart:{p:c,r:ax(X,-.3)}}:{poz:'avuc',kart:{p:c,r:ax(X,0),s:0},an:-1};const u=(t-q[0])/(q[1]-q[0]);return{poz:'avuc',kart:{p:V.add(c,k.D(q[2])),r:M.mul(ax(Y,u*5+j),ax(X,-.2)),s:Math.min(1,u*6)*(j<3?Math.min(1,(1-u)*8):1)},an:j}},
  h_spiral:(t,s,k)=>{const q=E(.08,.70,t),a=q*T*3,r=.065*(1-.35*q)+.01,y=mix(-13,11,q);return{poz:'avuc',kart:{p:V.add(k.A(-.2,y,0),k.D([Math.cos(a)*r,0,Math.sin(a)*r])),r:M.mul(ax(Y,-a),ax(X,-.6))},iz:1}},
  h_kalkan:(t,s,k)=>{const o=E(.08,.28,t)*(1-E(.80,.93,t)),c=V.add(k.A(-.3,7,-3),k.D([0,.03,0])),f=(i,n,r,w)=>{const a=i/n*T+s*w;return{p:V.add(c,k.D([Math.cos(a)*r*o,Math.sin(a)*r*o,.02])),r:M.mul(ax(Z,a-1.57),ax(Y,.3*Math.sin(s*3+i)))}};return{poz:'avuc',kart:{p:c,r:ax(Z,-s*1.5)},ek:[...Array.from({length:7},(_,i)=>({...f(i,7,.115,1.3),s:o*.86}))],hale:[[c,.135,[.25,.8,2],1]]}},
  h_efsane:(t,s,k)=>{const c=k.A(-.3,7.5,-7),q=E(.06,.62,t),m=E(.60,.68,t),ek=[];for(let i=0;i<8;i++){const a=i/8*T+s*4.5,r=(.13-.115*E(.45,.64,t))*E(.04,.18,t);ek.push({p:V.add(c,k.D([Math.cos(a)*r,-.08+.16*((i/8+t*2)%1),Math.sin(a)*r])),r:M.mul(ax(Y,-a),ax(X,.3)),s:.8*(1-m)*E(.05,.15,t)})}return{poz:'avuc',kart:{p:V.add(c,k.D([0,.02+.012*Math.sin(s*2),0])),r:M.mul(ax(Y,s*1.8*(1-.5*m)),ax(X,-.05)),s:mix(.75,1.35,m)},ek,hale:m>.01?[[c,.10*m+.02,[2,1.2,.3]],[c,.15*m,[1.4,.5,.1],1]]:[],an:m>.5?1:0}}};
 /* el hareketi: kartı iten, yakalayan parmaklar ve bilek. f(t,s) -> {el(i,j) açı ekle, kay: el yer değiştirme} */
 const dar=(a,b,q)=>Math.sin(Math.PI*clamp((q-a)/(b-a),0,1));
 const EL={
  h_klasik:(t,s)=>{const q=(t*4)%1,e=dar(.06,.40,q),g=dar(.30,.75,q);return{el:(i,j)=>i==1?[0,.42,.50,.30][j]*e:i==0?[.03,.06,.05,.05][j]*g:i==2?[0,-.05,.08,.06][j]*g:[0,.05,.10,.08][j]*g,kay:[.002*g,.004*g,0],wr:[-.05*g,.05*Math.sin(s*1.4)]}},
  h_hizli:(t,s)=>{const w=T*(5.2*t-.40*Math.sin(t*T*2)-.30*Math.sin(t*T))*2,e=Math.pow(Math.max(0,Math.sin(w)),3);return{el:(i,j)=>i==1?[0,.36,.40,.25][j]*e:i>2?[0,.10,.14,.10][j]*Math.sin(s*2+i):0,kay:[0,.004*Math.sin(t*T*2),0],wr:[.06*Math.sin(t*T*2),.07*Math.sin(s*1.5)]}},
  h_hava:t=>{const q=(t*3)%1,at=dar(0,.24,q),tut=dar(.80,1,q);return{el:(i,j)=>(i?[0,.10,.20,.14][j]:[0,.10,.12,.08][j])*(tut*1.3+Math.max(0,at*.8))-(i&&j?.10*dar(.16,.5,q):0),kay:[0,-.014*dar(0,.14,q)+.020*dar(.10,.30,q)-.013*tut,0],wr:[.10*dar(0,.14,q)-.16*dar(.10,.32,q)+.08*tut,0]}},
  h_iki:(t,s)=>{const q=(t*3)%1;return{el:(i,j)=>[0,.22,.24,.14][j]*dar(.12+i*.07,.52+i*.07,q),kay:[.004*Math.sin(s*2),.005*dar(.2,.8,q),0],wr:[-.06*dar(.2,.8,q),.10*Math.sin(t*T*1.5)]}},
  h_efsane:(t,s)=>({el:(i,j)=>[0,.10,.12,.08][j]*Math.sin(s*3-i*.8)-(j?.10*dar(.56,.80,t):0),kay:[0,-.010*dar(.50,.62,t)+.016*dar(.58,.80,t),0],wr:[-.12*dar(.56,.82,t),0]}),
  h_destan:(t,s)=>{const s1=dar(.10,.50,t),yk=dar(.58,.68,t),ac=dar(.66,.92,t);return{el:(i,j)=>(i?[0,.55,.75,.45][j]:[.1,.35,.35,.2][j])*yk+[0,.16,.16,.10][j]*Math.sin(s*4-i*.9)*s1-(j?.12*ac:0),kay:[.010*Math.sin(s*1.8)*s1,-.018*yk+.012*ac,.01*yk],wr:[.16*yk-.14*ac,.16*Math.sin(s*2)*s1]}}};
 const POZ={h_parmak:'sirt',h_cevre:'sirt',h_uc:'tek',h_klasik:'tut',h_hizli:'tut'},PARMAK={avuc:AVUC,sirt:ACIK,tek:TEK,tut:TUT};
 return{F,EL,POZ,PARMAK,AVUC,ACIK,TEK,YON}})();

/* ---- FIRLATMA İZLERİ ---- c: iki ana renk (HDR) · tip: hangi parçacık karışımı */
const IZLER=[
 {id:'oz',ad:'Kartın Kendi İzi',r:0,hex:'#b9c3d8',tip:0,not:'Kartın türüne göre değişir'},
 {id:'i_altin',ad:'Altın Işık İzi',r:0,hex:'#ffcf4a',tip:'isik',c:[[4,2.4,.7],[2.4,1.1,.2]],not:'Altın tozu ve ince ışık'},
 {id:'i_mavi',ad:'Mavi Enerji İzi',r:0,hex:'#4aa8ff',tip:'isik',c:[[.6,2,5],[.2,.7,2.6]],not:'Temiz mavi enerji şeridi'},
 {id:'i_yesil',ad:'Yeşil Rüzgâr İzi',r:0,hex:'#6dff8a',tip:'yaprak',c:[[.6,3,1],[.2,1.2,.4]],not:'Savrulan yapraklar'},
 {id:'i_mor',ad:'Mor Işın',r:1,hex:'#b46bff',tip:'isik',c:[[2.4,.6,5],[1.1,.15,2.6]],not:'Yoğun mor ışın'},
 {id:'i_buz',ad:'Buz Parçacıkları',r:1,hex:'#8fe6ff',tip:'buz',c:[[1.2,2.6,4.6],[.3,.55,.95]],not:'Dönen kristal ve soğuk sis'},
 {id:'i_sakura',ad:'Kiraz Çiçeği İzi',r:1,hex:'#ff9ac4',tip:'yaprak',c:[[1.4,.3,.6],[2,.7,1.1]],not:'Pembe yapraklar uçuşur'},
 {id:'i_su',ad:'Su Akıntısı',r:1,hex:'#4ad0ff',tip:'su',c:[[.4,1.5,3],[.2,.7,1.6]],not:'Damla ve köpük'},
 {id:'i_alev',ad:'Ateş İzi',r:2,hex:'#ff7a2a',tip:'alev',c:[[3.4,1.3,.25],[2.2,.3,.05]],not:'Arkasında alev bırakır'},
 {id:'i_simsek',ad:'Yıldırım İzi',r:2,hex:'#a6a0ff',tip:'simsek',c:[[2,2,6],[3.4,3,2.2]],not:'Kırık elektrik kolları'},
 {id:'i_golge',ad:'Gölge Dumanı',r:2,hex:'#8a4dff',tip:'duman',c:[[.02,.006,.05],[1.3,.14,2.6]],not:'Koyu duman, mor kor'},
 {id:'i_zehir',ad:'Zehir Bulutu',r:2,hex:'#8dff3a',tip:'duman',c:[[.10,.30,.03],[.6,2.4,.2]],not:'Yeşil kabarcıklı duman'},
 {id:'i_halka',ad:'Enerji Halkası',r:2,hex:'#ffb84a',tip:'halka',c:[[3,1.6,.4],[1.4,.6,.1]],not:'Kart geçtikçe açılan halkalar'},
 {id:'i_spiral',ad:'Spiral Enerji',r:3,hex:'#3affd0',tip:'spiral',c:[[.5,3.4,2.6],[2.6,.6,4]],not:'İki renkli sarmal'},
 {id:'i_ruh',ad:'Ruh İzi',r:3,hex:'#c9a0ff',tip:'ruh',c:[[1.8,1,3.6],[.5,.2,1.4]],not:'Süzülen ruh dilleri'},
 {id:'i_tele',ad:'Işınlanma İzi',r:3,hex:'#ff4de0',tip:'tele',c:[[3.4,.3,3],[.6,.3,3.4]],not:'Kart aralıklı parlamalarla ilerler'},
 {id:'i_gokkusagi',ad:'Renk Değişimi',r:3,hex:'#ff6a9a',tip:'renk',c:[[2,2,2],[2,2,2]],not:'Gökkuşağı gibi akar'},
 {id:'i_ejder',ad:'Ejderha Alevi',r:4,hex:'#ffb02e',tip:'ejder',c:[[6,2.8,.6],[4,.8,.1]],not:'Kıvrılan ejderha biçiminde ateş'},
 {id:'i_patla',ad:'Kart Patlaması',r:4,hex:'#ff5a4a',tip:'patla',c:[[5,1.8,.5],[3,.4,.1]],not:'Ardı ardına küçük patlamalar'},
 {id:'i_galaksi',ad:'Galaksi İzi',r:4,hex:'#7a8aff',tip:'galaksi',c:[[1.2,1.4,5],[4,1,3]],not:'Yıldız tozu ve nebula'},
 {id:'i_tac',ad:'Kral Hâlesi',r:4,hex:'#ffe07a',tip:'tac',c:[[5,3.2,.9],[2,.3,.1]],not:'Taç biçiminde dönen altın kıvılcım'}];
/* add: motorun parçacık ekleyicisi. p konum, v hiz, z ölçek, s kartın yaşı */
const IZCIZ=(()=>{const R=()=>Math.random()-.5,H=h=>{const f=n=>{const k=(n+h*6)%6;return .15+2.6*Math.max(0,Math.min(1,Math.min(k,4-k)))};return[f(5),f(3),f(1)]};
 const daire=(p,v,a,r)=>{const d=V.norm(v),u=V.norm(V.cross(d,[0,1,.01])),w=V.cross(d,u);return V.add(p,V.add(V.mul(u,Math.cos(a)*r),V.mul(w,Math.sin(a)*r)))};
 return(i,add,p,v,z,s,n=1)=>{const[a,b]=i.c||[],j=k=>[R()*k*z,R()*k*z,R()*k*z],q=()=>V.add(p,j(.03)),A=o=>add({r:Math.random()*6.28,w:0,l:0,g:0,d:.6,...o}),sr=(c,g,L,al=.45)=>A({k:0,p:V.add(p,j(.008)),v:V.mul(v,.02),c,s:g*z,L,a:al,gr:-g*z/L*.7});
 switch(i.tip){
  case'isik':sr(b,.055,.38);sr(a,.026,.30,.7);if(Math.random()<.7*n)A({k:2,p:q(),v:V.add(V.mul(v,.05),j(.35)),c:a,s:.012*z,L:.3+Math.random()*.3,a:1});break;
  case'yaprak':sr(b,.030,.22,.3);if(Math.random()<.6*n)A({k:6,p:q(),v:V.add(V.mul(v,.06),j(.5)),c:Math.random()<.5?a:b,s:.020*z,w:R()*14,L:.7+Math.random()*.6,a:.95,sw:1+Math.random()*6});break;
  case'buz':A({k:5,p:q(),v:V.add(V.mul(v,.05),j(.25)),c:a,s:(.014+Math.random()*.018)*z,w:R()*6,L:.5+Math.random()*.4,a:.95});sr(b,.05,.5,.16);break;
  case'su':for(let k=0;k<2;k++)A({k:2,p:q(),v:V.add(V.mul(v,.08),j(.6)),c:a,s:.014*z,L:.4,a:1,g:3});sr(b,.04,.3,.35);break;
  case'alev':for(let k=0;k<2;k++)A({k:3,p:q(),v:V.add(V.mul(v,.05),[R()*.3,.25,R()*.3]),c:Math.random()<.4?a:b,s:(.05+Math.random()*.05)*z,r:R()*.6,L:.28+Math.random()*.2,a:.7,gr:-.05});if(Math.random()<.5)A({k:2,p:q(),v:j(.9),c:[6,2.4,.5],s:.010*z,L:.5,a:1,g:-.4});break;
  case'simsek':A({k:4,p:q(),v:V.mul(v,.02),c:Math.random()<.6?a:b,s:(.07+Math.random()*.08)*z,L:.12,a:1});sr([.3,.3,1.6],.035,.25,.5);if(Math.random()<.5)A({k:2,p:q(),v:j(2.2),c:a,s:.011*z,L:.2,a:1});break;
  case'duman':A({k:0,p:q(),v:V.add(V.mul(v,.03),[0,.10,0]),c:b[0]>1?a:a,s:.045*z,L:.8,a:.5,gr:.06});if(Math.random()<.7)A({k:3,p:q(),v:[R()*.2,.2,R()*.2],c:b,s:.035*z,r:R(),L:.35,a:.6});break;
  case'halka':if((s*18|0)!=((s-.017)*18|0))for(let k=0;k<18;k++){const t=k/18*6.28,c=daire(p,v,t,.02*z);A({k:2,p:c,v:V.mul(V.norm(V.sub(c,p)),.55*z),c:a,s:.013*z,L:.32,a:1,d:2.5})}sr(b,.03,.25);break;
  case'spiral':for(const h of[0,3.1416])for(let k=0;k<2;k++)A({k:0,p:daire(V.mad(p,v,-k*.008),v,s*24+h-k*.2,.055*z),v:[0,0,0],c:h?a:b,s:.022*z,L:.45,a:.75,gr:-.03});break;
  case'ruh':A({k:3,p:daire(p,v,s*11,.035*z),v:V.add(V.mul(v,.06),[0,.12,0]),c:a,s:.055*z,r:R()*.8,L:.5,a:.6});sr(b,.06,.5,.3);break;
  case'tele':if(Math.sin(s*46)>.2)for(let k=0;k<3;k++)A({k:5,p:q(),v:j(.2),c:Math.random()<.5?a:b,s:.03*z,L:.25,a:1});if(Math.sin(s*46)>.9)A({k:0,p,v:[0,0,0],c:a,s:.06*z,L:.16,a:.5});break;
  case'renk':{const c=H((s*1.6)%1);sr(c,.06,.5,.6);sr(H((s*1.6+.15)%1),.03,.4,.8);break}
  case'ejder':for(let k=0;k<3;k++){const o=V.add(V.mad(p,v,-k*.006),[Math.sin(s*20-k*.4)*.05*z,Math.cos(s*17-k*.4)*.045*z,0]);A({k:3,p:o,v:V.mul(v,.03),c:k?b:a,s:(.09-.015*k)*z,L:.38,a:.8,r:R()*.4,gr:-.10})}if(Math.random()<.6)A({k:2,p:q(),v:j(1.2),c:a,s:.012*z,L:.5,a:1});break;
  case'patla':sr(b,.03,.2);if((s*9|0)!=((s-.017)*9|0)){for(let k=0;k<12;k++)A({k:k%2?2:3,p:q(),v:j(2.4),c:k%3?a:b,s:(k%2?.012:.07)*z,L:.28,a:.9,d:2});A({k:0,p,v:[0,0,0],c:a,s:.10*z,L:.12,a:.7,gr:.5})}break;
  case'galaksi':A({k:0,p:q(),v:V.mul(v,.02),c:Math.random()<.5?[.25,.08,.9]:[.8,.10,.5],s:.07*z,L:.8,a:.30,gr:.05});for(let k=0;k<2;k++)A({k:5,p:V.add(p,j(.09)),v:j(.12),c:Math.random()<.4?[5,5,5]:Math.random()<.5?a:b,s:(.006+Math.random()*.012)*z,L:.7+Math.random()*.5,a:1});break;
  case'tac':for(let k=0;k<5;k++){const t=s*9+k*1.2566;A({k:2,p:daire(p,v,t,.06*z),v:V.mul(v,.02),c:a,s:.017*z,L:.35,a:1})}sr(b,.04,.3,.4);if(Math.random()<.4)A({k:5,p:q(),v:j(.2),c:a,s:.018*z,L:.5,a:1});break}}})();

/* ---- KART TARZLARI: kartın görünüşü (ön yüz, arka yüz, kenar ışığı) ---- */
const TARZ=[
 {id:'oz',ad:'Kartın Kendi Yüzü',r:0,ink:'#c9d2e0',hex:'#b9c3d8',not:'Seçtiğin kart kendi resmiyle görünür'},
 {id:'t_klasik',ad:'Klasik',r:0,em:'crown',ink:'#f5b93a',ink2:'#7a4a10',bg:'#14100a',glow:[1.3,.75,.15],hex:'#ffcf4a',not:'Siyah zemin, altın taç'},
 {id:'t_celik',ad:'Çelik',r:0,em:'shuriken',ink:'#d2dcea',ink2:'#4d596b',bg:'#0f1319',glow:[.5,.6,.8],hex:'#dfe6f2',not:'Fırçalanmış çelik, shuriken'},
 {id:'t_golge',ad:'Gölge',r:1,em:'mask',ink:'#ff3b4d',ink2:'#5a0a18',bg:'#12060a',glow:[1.8,.10,.16],hex:'#ff3b4d',not:'Kızıl oni maskesi'},
 {id:'t_buz',ad:'Buz',r:1,em:'snow',ink:'#8fe0ff',ink2:'#1c5a9a',bg:'#06182e',glow:[.2,1.0,2.2],hex:'#6fd0ff',not:'Kar tanesi ve kırağı'},
 {id:'t_zehir',ad:'Zehir',r:1,em:'leaf',ink:'#9dff4a',ink2:'#2a6a14',bg:'#08160a',glow:[.6,1.7,.2],hex:'#8dff3a',not:'Zehirli yaprak'},
 {id:'t_alev',ad:'Alev',r:2,em:'flame',ink:'#ff8a2a',ink2:'#a01c06',bg:'#1e0704',glow:[2.4,.6,.08],hex:'#ff7a2a',not:'Köz ve alev'},
 {id:'t_simsek',ad:'Yıldırım',r:2,em:'bolt',ink:'#c79bff',ink2:'#4a22b0',bg:'#0e0826',glow:[1.2,.5,2.6],hex:'#a970ff',not:'Mor yıldırım'},
 {id:'t_ruzgar',ad:'Rüzgâr',r:2,em:'spiral',ink:'#8affc4',ink2:'#157a5a',bg:'#04170f',glow:[.2,1.5,.8],hex:'#5dffb0',not:'Yeşim girdap'},
 {id:'t_ejder',ad:'Ejderha',r:3,img:1,ink:'#ffbe3c',ink2:'#8a3a08',bg:'#170806',glow:[2.4,1.2,.2],hex:'#ffb02e',not:'Kabartma altın ejderha'},
 {id:'t_ruh',ad:'Ruh',r:3,em:'eye',ink:'#b88bff',ink2:'#4a1fb8',bg:'#0f0626',glow:[1.3,.4,2.8],hex:'#b46bff',not:'Her şeyi gören göz'},
 {id:'t_delik',ad:'Kara Delik',r:4,em:'atom',ink:'#e07aff',ink2:'#5a0fa8',bg:'#06020e',glow:[1.7,.25,2.6],hex:'#c050ff',not:'Işığı yutan merkez'},
 {id:'t_destan',ad:'Destansı',r:4,em:'phoenix',ink:'#ff5a4a',ink2:'#ffc23a',bg:'#1c0508',glow:[2.8,.35,.15],hex:'#ff3b45',not:'Kızıl anka, çift altın çerçeve'}];
