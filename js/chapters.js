/* ---------- BÖLÜM SENARYOLARI ---------- */
const CHAPTERS=(()=>{
 const F=(x,z)=>[x,0,z];
 /* sık kullanılan kamera kalıbı */
 const sh=(d,a,b,t,w,f,u,o)=>({d,a,b,t,w,f,u,...o});
 /* yeri savaşın bittiği noktaya bağlı çekim: duvara girmemesi için kamera engeli açık */const iz=(...a)=>({...sh(...a),izle:1});
 /* bölüm ve düşman tanıtım yazıları */const BA=(n,ad,alt)=>({unvan:{ust:'Bölüm '+n,ad,alt}}),DU=(ad,alt)=>({unvan:{tur:'boss',ust:alt,ad}});
 /* yüz yakın çekimi: kamera karakterin önünde, yüzüne bakar; yan: hangi omuzdan, y: göz hizasına göre yükseklik */
 const dik=f=>{f.r.a=null;f.r.gz=1;if(!f.r.st0){f.r.st0=f.r.stance;f.r.stance=RIG.make(f.k,'dik').stance}},G0={wrap(a){while(a>Math.PI)a-=6.28319;while(a<-Math.PI)a+=6.28319;return a}};
 const yk=(kim,d,t,w,o={})=>{let kd=null;const g=(u,s,y)=>()=>{const f=kim(),k=f.s||1,h=f.r.head||[f.p[0],1.6*k,f.p[2]],q=f.r.on||[Math.sin(f.yaw),0,Math.cos(f.yaw)],y0=Math.atan2(q[0],q[2]);kd=kd==null?y0:kd+G0.wrap(y0-kd)*.08;const c=Math.cos(kd),n=Math.sin(kd);return[[h[0]+(n*u+c*s)*k,h[1]+(y+(o.y||0))*k,h[2]+(c*u-n*s)*k],[h[0]-c*s*.16*k,h[1]+(o.hy??-.035)*k,h[2]+n*s*.16*k]]},s=o.yan??1,u=o.u||.92;return{d,a:g(u*1.16,.34*s,-.02),b:g(u*.92,.20*s,.01),t,w,yk:1,yan:s,isik:o.isik,bag:o.bag,unvan:o.unvan,titre:.7,fov:o.fov||[.60,.54],dof:o.dof??1,f(){dik(kim());kim().r.ifade=o.ifade||null;o.f&&o.f(kim())},u:o.adim}};
 /* bedenin bir yerine yakın: el, ayak, silah */
 const ayr=(kim,d,y,t,w,o={})=>{const g=(u,s,q)=>()=>{const f=kim(),k=f.s||1,c=Math.cos(f.yaw),n=Math.sin(f.yaw),p=o.el&&f.r[o.el]?f.r[o.el].slice():[f.p[0]+(c*(o.x||0)+n*(o.z||0))*k,f.p[1]+y*k,f.p[2]+(-n*(o.x||0)+c*(o.z||0))*k];return[[p[0]+(n*u+c*s)*k,p[1]+q*k,p[2]+(c*u-n*s)*k],p]};return{d,izle:1,a:g(o.u||1.1,.5*(o.yan||1),.10),b:g((o.u||1.1)*.85,.22*(o.yan||1),.04),t,w,bag:o.bag,unvan:o.unvan,fov:o.fov||[.62,.56],dof:1,f:o.f&&(()=>o.f(kim())),u:o.adim&&((t,dt)=>o.adim(kim(),t,dt))}};
 /* sahnede düz yürüyüş: kare hızından bağımsız */const yuru=(G,f,hiz,son,yon=-1)=>(t,dt)=>{const z=f.p[2]+yon*hiz*dt;f.p[2]=yon<0?Math.max(son,z):Math.min(son,z);f.cv=Math.abs(f.p[2]-son)>.02?[0,0,yon*hiz]:[0,0,0];f.p[1]=G.W.floor(f.p[0],f.p[2])};
 return[
 /* 1 ------------------------------------------------------------------ */
 {ad:'Gizemli Mektup',world:'koy',yer:'Terk edilmiş köy',oz:'Boş bir köy, kapısı aralık eski bir ev ve sana yazılmış bir mektup.',kare:[[1.5,1.5,5.4],[-.5,1.9,-9]],bocek:true,kus:[-2,10,-26,4,8,1.2],odul:{coin:1500,gem:20,xp:300},
  start(G,cp){const P=G.spots;G.st.enR=6;
   const door=G.prop('kapi',M.tr([0,0,-17.95])),dc=G.col({c:[0,1.05,-18],h:[.76,1.05,.08],mat:'wood'}),let_=G.prop('mektup',M.mul(M.tr(P.mektup),M.axis([0,1,0],.3)),{off:true});G.st.door=door;
   const open=()=>{if(G.st.op)return;G.st.op=1;G.uncol(dc);G.sfx('surgu',[0,1,-18],1);G.st.dt=0};G.st.open=open;
   const kapi=()=>G.int({id:'kapi',p:[0,1.2,-17.9],r:2.1,label:'Kapıyı aç',fn(){open();G.obj('Evi araştır, ipucu bul',null);G.say('Sen','İçeride biri mum yakmış. Daha yeni.',4);ara()}});
   const ara=()=>{G.int({id:'sandik',p:P.sandik,label:'Sandığı aç',fn(){G.say('Sen','Eski kimonolar. Altında ay işaretli küçük bir anahtar var.',4.5);G.sfx('wood',P.sandik,.6);G.st.an=1;G.obj('Anahtarın açtığı yeri bul',null)}});G.int({id:'masa',p:P.masa,label:'Masaya bak',fn(){G.say('Sen','Çay hâlâ sıcak. Kâğıtta tek satır: "Ayın altındaki çekmece."',5)}});
    const cek=()=>G.int({id:'mektup',p:P.mektup,r:2.0,label:'Ay resminin altındaki çekmece',fn(){if(!G.st.an){G.say('Sen','Kilitli. Anahtar deliğinin üstünde ay işareti var.',4);G.obj('Çekmecenin anahtarını bul',P.sandik);G.sfx('hata',null,.35);G.after(.5,cek);return}if(!G.st.ac){G.st.ac=1;let_.off=false;G.sfx('surgu',P.mektup,.6,1.5);G.say('Sen','Açıldı.',2);G.obj('Mektubu al',P.mektup);G.after(.4,al);}}});cek();const al=()=>G.int({id:'mektup',p:P.mektup,r:2.0,label:'Mektubu al',fn(){let_.off=true;G.sfx('slide',null,.6);G.read('Mührü kırılmış mektup',['Kartların varisi,','Kutsal mühür üç parçaya bölündü. Kırmızı ay yükselmeden parçalar bulunmazsa Gölge Muhafızı uyanacak.','İlk iz, kalenin gizli odasında. Kimseye güvenme. Seni izliyorlar.','Usta Kaen'],()=>savas())}})};
   const savas=()=>{G.check(1);G.music('duello');G.st.ph=1;G.unint('sandik');G.unint('masa');G.unint('kuyu');G.obj('Dışarıdan ses geldi. Avluya çık',P.avlu);G.say('Sen','Dışarıda biri var.',3)};
   const pus=()=>{G.st.ph=2;const f=G.spawn('ronin',0,-9.6,{ai:null,hp:80,blk:0});f.yaw=Math.PI;f.p=[0,0,-9.9];G.st.f=f;G.cine([
     ayr(()=>f,2.1,.16,'','',{z:.1,u:1.15,yan:1.5,adim:yuru(G,f,1.05,-12.5),f(){G.sfx('adimT',f.p,.6)}}),
     sh(2.8,[[1.5,.45,-14.3],[.15,1.15,-12.2]],[[1.0,.70,-14.9],[.10,1.32,-12.6]],'Mektubu bana ver.','Ronin',null,yuru(G,f,1.05,-12.5),{dof:.3}),
     yk(()=>f,3.0,'Üç yıldır bekliyorum. Beklemekten sıkıldım.','Ronin',{ifade:'kizgin',yan:-1,f(){f.cv=null}}),
     sh(2.4,[[-1.0,.85,-15.3],[.25,1.30,-12.5]],[[-.6,1.0,-15.0],[.30,1.38,-12.5]],'','',()=>{f.r.stance=f.r.st0||f.r.stance;G.rig.play(f.r,'cek');G.sfx('kilic',f.p,.8,.8)},null,{...DU('Kılıçlı Ronin','Köyün gözcüsü'),dof:.4}),
     yk(()=>f,2.4,'Yoksa ellerinle birlikte alırım.','Ronin',{ifade:'kizgin',u:.70})],()=>{f.cv=null;f.p=[0,0,-12.4];G.place(0,-16.6,Math.PI);ogret(f)})};
   const ogret=f=>{G.st.ph=3;G.obj('Roninle savaş',null);G.tut('Düşmana dokun: kart o noktaya uçar');f.ai=(f,dt)=>{G.turn(f,G.yawTo(f.p,G.pl.p),dt,5);f.v=[0,0,0]};f.aware=true;
    f.onHit=()=>{if(G.st.ph==3){G.st.ph=4;G.tut('Kılıcı parladığında saldıracak. Kaç düğmesiyle sıyrıl');f.ai=G.ai.melee;f.cd=.4}else if(G.st.ph==4&&G.st.dashed&&!G.st.t5){G.st.t5=1;G.tut('Yetenek düğmesine bas, sonra kartı fırlat')}};
    f.onDie=()=>{G.tut('');G.st.ph=5;G.after(1.4,()=>{G.say('Sen','Bir tane daha!',2);const a=G.spawn('ronin',-2.6,-12.6,{ai:G.ai.melee});a.cd=1.5;G.after(2.6,()=>{const b=G.spawn('ronin',2.6,-12.6,{ai:G.ai.melee,hp:78});b.cd=2});G.st.ph=6;G.obj('Kalan roninleri yen',null)})}};
   G.st.pus=pus;if(cp>=1){G.place(0,-21.4,Math.PI);open();let_.off=true;savas();return}
   G.obj('Köyün içinden ilerle ve köprüyü geç',P.kopru);
   G.cine([
    sh(5.4,[[-2.2,7.6,12.5],[-1.5,3.6,-22]],[[-.6,4.6,10.2],[-1.0,3.0,-18]],'','',null,null,{...BA(1,'Gizemli Mektup','Terk edilmiş köy'),ac:1.8,fov:[.86,.80],dof:.05}),
    sh(3.8,[[-3.55,.42,-9.0],[.6,.7,-11.2]],[[-2.6,.50,-8.9],[1.2,1.0,-11.6]],'Üç yıldır kimse bu köyden dönmedi.','Anlatıcı',null,null,{dof:.35}),
    sh(3.8,[[1.5,1.95,5.2],[-.2,2.30,6.6]],[[.9,2.0,5.0],[-.5,2.28,6.6]],'Oysa dün gece adıma yazılmış bir not aldım.','Sen',null,null,{dof:.9,fov:[.62,.56]}),
    sh(3.6,[[.5,1.0,-6.8],[0,1.5,-18]],[[.1,1.45,-13.0],[0,1.35,-18]],'"Eski eve gel."','Sen',null,null,{dof:.15})],()=>{G.tut('Sol taraftaki çubukla yürü, sağ tarafı sürükleyerek etrafa bak')});
   G.st.kapi=kapi;
   G.int({id:'kuyu',p:[-2.7,.7,-.6],r:1.9,label:'Kuyuya bak',fn(){G.say('Sen','Suyun yüzünde kırmızı bir ay yansıyor. Gökteki ay ise beyaz.',4.5)}})},
  upd(G,dt){const s=G.st,p=G.pl.p,P=G.spots;
   if(s.op&&s.dt<1){s.dt=Math.min(1,s.dt+dt*1.6);s.door.m=M.tr([1.42*sstep(0,1,s.dt),0,-17.93])}
   if(!s.ph){if(!s.k1&&p[2]<3.4){s.k1=1;G.tut('')}if(!s.k2&&p[2]<-11.6){s.k2=1;G.obj('Işığı yanan eski evi bul',P.kapi);s.kapi();G.sfx('ah',[-6,1,-14],.25,.5)}}
   if(s.ph==1&&p[2]>-18.9&&!s.k3){s.k3=1;s.pus()}
   if(s.ph==6&&!s.k4&&G.foes.filter(f=>f.dead).length>=1&&!G.foes.some(f=>!f.dead)&&(s.k5=(s.k5||0)+dt)>3.2){s.k4=1;s.ph=7;G.obj('',null);
    const d=[p[0],G.pl.h,p[2]];G.cine([sh(3.6,[[.9,.55,-12.4],[0,.1,-14]],[[.4,.9,-13.2],[0,.05,-14.2]],'Roninin kuşağından bir kale mührü düştü.','Anlatıcı',()=>G.prop('muhur',M.mul(M.tr([0,.06,-14.2]),M.mul(M.axis([1,0,0],-1.5),M.scale(.8))))),sh(3.6,[[.4,1.3,-16.6],[0,2.4,-6]],[[.2,1.9,-16.9],[0,3.6,-6]],'Mektup doğruyu söylüyor. Cevap kalede.','Sen'),sh(4.4,[[0,3.2,-12.5],[-2.2,5.2,-40]],[[0,6.4,-10.5],[-2.6,7.4,-40]],'','',null,null,{kap:1.6,dof:.05})],()=>G.win())}}},
 /* 2 ------------------------------------------------------------------ */
 {ad:'Sessiz Adımlar',world:'kale',yer:'Eski Japon kalesi',oz:'Muhafızlar uyanık. Eğil, otların içine saklan, kartınla dikkatlerini başka yere çek.',kare:[[5.4,5.2,10.6],[1.6,7.6,-41]],kus:[1,15,-36,5,9,1.5],odul:{coin:2000,gem:25,xp:420},petal:true,
  start(G,cp){const P=G.spots,s=G.st;s.enR=6;const res=G.prop('resim',M.tr(P.resim)),rc=G.col({c:[0,1.3,-29],h:[1.0,1.3,.14],mat:'wood'}),dur=G.prop('kapi',M.mul(M.tr([0,.0,-28.95]),new Float32Array([1.35,0,0,0,0,1.25,0,0,0,0,1,0,0,0,0,1]))),plan=G.prop('plan',M.tr(P.plan));
   const K=(i,x,z)=>{const f=G.spawn('muhafiz',x,z,{ai:G.ai.guard,aware:false,cone:true,path:G.W.guards[i],mode:'dev',sus:0});f.r.stance=G.rig.make('muhafiz','dik').stance;return f};
   const oda=()=>{s.ph=2;G.check(2);G.unint('resim');G.obj('Gizli odadaki planı al',P.plan);G.int({id:'plan',p:P.plan,r:2.0,label:'Planı al',fn(){plan.off=true;pusu()}})};
   const ac=()=>{G.uncol(rc);s.ac=0;s.res=res;s.dur=dur;G.sfx('surgu',P.resim,1,.7);oda()};
   const pusu=()=>{s.ph=3;G.music('duello');const f=G.spawn('yuzbasi',0,-25,{ai:null});s.f=f;f.yaw=Math.PI;G.cine([
     sh(2.2,()=>[[-1.5,.30,f.p[2]-1.5],[0,.32,f.p[2]]],()=>[[-1.2,.22,f.p[2]-1.7],[0,.30,f.p[2]]],'','',()=>G.sfx('adimT',f.p,.6),yuru(G,f,1.15,-30.4),{dof:.8,fov:[.62,.58]}),
     sh(2.8,[[1.7,.55,-32.9],[0,1.3,-28.6]],[[1.2,.75,-33.3],[0,1.5,-30.2]],'Bu odayı gören kimse dışarı çıkmadı.','Yüzbaşı Goro',null,yuru(G,f,1.15,-30.4),{dof:.3}),
     yk(()=>f,3.2,'Yirmi yıl bu kapıyı bekledim. Bir hırsız için açmadım.','Yüzbaşı Goro',{ifade:'kizgin',y:-.09,f(){f.cv=null}}),
     sh(2.5,[[-1.3,.45,-32.8],[0,1.35,-30.4]],[[-1.7,.60,-33.2],[0,1.4,-30.4]],'','',()=>{f.r.stance=f.r.st0||f.r.stance;G.rig.play(f.r,'yatay',.9);G.after(.5,()=>G.sfx('kilic',f.p,1,.8))},null,{...DU('Yüzbaşı Goro','Kalenin son nöbetçisi'),dof:.35}),
     yk(()=>f,2.2,'Sen de çıkmayacaksın.','Yüzbaşı Goro',{ifade:'gulus',y:-.08,u:.70,yan:-1})],()=>{f.cv=null;f.ai=G.ai.melee;f.big=true;f.combo=.35;G.cekKart();f.cd=1.2;G.place(0,-34.6,Math.PI);G.boss(f,'Yüzbaşı Goro');G.obj('Yüzbaşıyı yen',null);G.tut('Mızrağını çapraz tutunca savunuyor. Saldırdıktan hemen sonra ya da yetenekle vur');
     f.onDie=()=>{G.tut('');G.boss(null);G.after(2.4,()=>G.cine([sh(3.8,[[1.0,1.7,-35.2],[0,.9,-36.1]],[[.5,1.4,-35.6],[0,.85,-36.1]],'Planda bir dağ tapınağı işaretli. Yanında üç simge: dağ, ay, dalga.','Sen',()=>{plan.off=false}),sh(4.8,[[-4.7,1.6,-10.5],[.5,9,-41]],[[-5.4,6.2,-6.5],[.8,11,-41]],'Mührün ilk parçası orada olmalı.','Sen',null,null,{kap:1.5,dof:.05})],()=>G.win()))}})};
   if(cp<2){K(0,-7,.2);K(1,-5.1,-7.2);K(2,3,-17.6);K(3,1.5,-18.4);
    G.int({id:'resim',p:[0,1.5,-28.7],r:2.1,label:'Resmi incele',fn(){G.say('Sen','Dağ resminin arkasında hava akımı var. Gizli bir geçit!',4);ac()}});G.int({id:'pano',p:[5.6,1,-26],r:2.0,label:'Paravana bak',fn(){G.say('Sen','"Dağın ardını yalnızca kaptan görür." Dağ resmini bulmalıyım.',5)}})}
   if(cp==2){G.place(0,-31,0);ac();G.uncol(rc);return}
   if(cp==1){G.place(0,-21.2,0);s.ph=1;G.obj('Salondaki gizli geçidi bul',[0,-28]);return}
   s.ph=0;G.obj('Muhafızlara görünmeden ana binaya gir',P.kapi);
   const g0=()=>G.foes[0];G.cine([
     sh(5.6,[[7.6,2.0,9.5],[1.5,11.5,-41]],[[5.4,5.2,10.6],[.8,10.2,-41]],'','',null,null,{...BA(2,'Sessiz Adımlar','Ay ışığında Kara Kartal Kalesi'),ac:1.6,fov:[.80,.72],dof:.05}),
     sh(4.2,[[-7,5.2,8.2],[1.5,.8,-4]],[[-4.2,4.0,4.6],[2.6,1,-9]],'Üç avlu, bir sır. Işığa girersem hepsi üstüme gelir.','Sen',null,null,{dof:.1}),
     yk(g0,3.2,'','',{yan:-1,u:.95,isik:.16})],()=>{G.tut('Eğil düğmesiyle sessiz yürü. Uzun otların içinde görünmez olursun');G.after(9,()=>{if(G.st.ph==0)G.tut('Duvara ya da ağaca kart at: muhafız sesin geldiği yere gider')});G.after(18,()=>{if(G.st.ph==0)G.tut('Seni görmeyen muhafıza atılan kart üç kat vurur');G.after(7,()=>G.st.ph==0&&G.tut(''))})})},
  upd(G,dt){const s=G.st,p=G.pl.p,P=G.spots;if(s.ac!=null&&s.ac<1){s.ac=Math.min(1,s.ac+dt*.9);const k=sstep(0,1,s.ac);s.res.m=M.tr([1.55*k,1.6,-28.8]);s.dur.m=M.mul(M.tr([1.7*k,0,-28.95]),new Float32Array([1.35,0,0,0,0,1.25,0,0,0,0,1,0,0,0,0,1]))}
   if(s.ph==0&&p[2]<-20.8&&Math.abs(p[0])<7){s.ph=1;G.tut('');G.check(1);G.obj('Salondaki gizli geçidi bul',[0,-28]);G.say('Sen',s.alarm?'Gürültü oldu ama içerideyim.':'Kimse görmedi. Güzel.',3)}
   if(s.ph==0&&G.pl.p[2]<-8.4&&!s.k){s.k=1;G.say('Sen','Ana bina karşıda. Kapıda bir muhafız var.',4)}}},
 /* 3 ------------------------------------------------------------------ */
 {ad:'Kayıp Sembol',world:'tapinak',yer:'Antik tapınak',oz:'Taş kapılar simgelerle kilitli. İpuçlarını bul, mekanizmaları kartlarınla çalıştır.',kare:[[1.9,1.7,-1.6],[-.4,1.35,-9]],toz:true,odul:{coin:2200,gem:30,xp:480},petal:false,woody:false,
  start(G,cp){const P=G.spots,s=G.st,W=G.W;s.enR=7;const AD=['güneş','ay','dağ','dalga'];
   s.rot=[0,0,0];s.ang=[0,0,0];s.pil=[0,1,2].map(i=>{const x=(i-1)*1.75,q=G.prop('sutun',M.tr([x,.56,-7.1]));const c=G.col({c:[x,1.2,-7.1],h:[.36,.68,.36],mat:'stone',hit(){if(s.k1)return;s.rot[i]=(s.rot[i]+1)%4;G.sfx('tas',[x,1,-7.1],1);G.E.emit('stone',[x,1.2,-6.7],[0,0,1],6);if(s.rot.every((r,j)=>r==W.answer[j])){s.k1=1;G.after(1.0,()=>kapi(1))}}});return q});
   const k1=G.prop('tas',M.tr([0,0,-9])),c1=G.col({c:[0,1.6,-9],h:[1.25,1.6,.14],mat:'stone'}),k2=G.prop('tas',M.tr([0,0,-21])),c2=G.col({c:[0,1.6,-21],h:[1.25,1.6,.14],mat:'stone'});s.kp=[k1,k2];s.ku=[0,0];
   s.gong=W.gongs.map(([x,z,ry,k],i)=>{const q=G.prop('gong',M.mul(M.tr([x,1.35,z]),M.axis([0,1,0],ry)));q.x=[x,z,ry];q.sw=0;G.col({c:[x,1.35,z],h:[.37,.37,.07],ry,mat:'metal',hit(at){q.sw=1;G.sfx('gong',[x,1.4,z],1.1,.75+k*.14);if(s.k2)return;const sira=[3,2,1,0];if(sira[s.gi||0]==k){s.gi=(s.gi||0)+1;G.E.burst('altin',at,2);G.say('',s.gi+' / 4',1.6);if(s.gi==4){s.k2=1;G.unint('siir');G.after(1.2,()=>kapi(2))}}else{s.gi=sira[0]==k?1:0;G.say('','Yanlış sıra. Şiiri yeniden düşün.',2.5);G.sfx('hata',null,.5)}}});return q});
   const kapi=n=>{s.ku[n-1]=.001;G.uncol(n==1?c1:c2);G.sfx('tas',[0,1,n==1?-9:-21],1.4,.6);G.shake(.03);G.tut('');G.check(n);if(n==1){G.unint('sutun');salon()}else ic()};
   const salon=()=>{s.ph=1;G.obj('İkinci kapının bilmecesini çöz',P.siir);G.int({id:'siir',p:[0,.9,-15.0],r:2.2,once:false,label:'Şiiri oku',fn(){G.read('Taştaki şiir',['Önce dalga kıyıyı öper,','sonra dağ uykusundan uyanır.','Ay, gölgesini toplayıp gider;','en son güneş doğar.'],()=>{G.obj('Gongları şiirin sırasıyla çal',null);G.tut('Gonglara kart at. Üstlerindeki simgelere bak')})}})};
   const ic=()=>{s.ph=2;G.obj('Mührün ilk parçasını al',[0,-29.9]);s.muh=G.prop('muhur',M.tr([0,1.45,-31]));G.int({id:'muhur',p:P.muhur,r:2.0,label:'Mühür parçasını al',fn(){savas()}})};
   const savas=()=>{G.music('duello');s.ph=3;const f=G.spawn('bekci',0,-25.2,{ai:null,wc:[.35,.9,1]});f.yaw=Math.PI;f.dis=1;G.cine([
     sh(3.2,[[0,4.3,-28.6],[0,.6,-25.2]],[[.8,2.6,-28.4],[0,1.2,-25.2]],'','',()=>{G.sfx('tas',[0,1,-25],1,.5);G.shake(.03)},t=>{f.dis=Math.max(0,1-t/2.6);if(Math.random()<.7)G.E.fx('buz',[G.rnd()*1.4,Math.random()*2.4,-25.2+G.rnd()],2.4)},{dof:.2}),
     yk(()=>f,3.0,'Mührü hak eden, bekçisini de yener.','Tapınak Bekçisi',{yan:-1,f(){f.dis=0}}),
     yk(()=>f,3.2,'Senden önce yedi varis geldi. Adlarını yalnızca ben hatırlıyorum.','Tapınak Bekçisi',{ifade:'uzgun',u:.80}),
     sh(2.6,[[-1.5,.4,-28.3],[0,1.4,-25.2]],[[-1.9,.6,-28.6],[0,1.5,-25.2]],'','',()=>{f.r.stance=f.r.st0||f.r.stance;G.rig.play(f.r,'yer',1);G.after(.85,()=>{G.shake(.06);G.sfx('fici',f.p,1.1);G.puff([0,.2,-26],[.30,.26,.20],16,.25)})},null,{...DU('Tapınak Bekçisi','Yedi varisin tanığı'),dof:.35}),
     yk(()=>f,1.9,'Göster kendini.','Tapınak Bekçisi',{ifade:'kizgin',u:.66,yan:-1})],()=>{f.dis=0;f.big=true;f.cd=1;G.cekKart();G.place(0,-29.2,Math.PI);G.boss(f,'Tapınak Bekçisi');G.obj('Bekçiyi yen',null);G.tut('Yere vurduğunda yayılan halkadan kaçarak geç, ışık kürelerini kartla vur');let t=3;
     f.ai=(f,dt)=>{G.ai.melee(f,dt);t-=dt;if(t<0&&f.st=='savas'&&G.d2(f.p,G.pl.p)>3){t=3.4;G.rig.play(f.r,'at');for(const a of f.hp<f.max/2?[-.22,0,.22]:[0]){const o=[f.p[0],1.7,f.p[2]];G.shoot('mavi',o,M.dir(M.axis([0,1,0],a),G.aimV(o,5.2)),{sc:1.6,dmg:11,fx:'buz',lc:[.3,.8,1],r:.12})}G.sfx('alev',f.p,.7,1.4)}};
     f.onDie=()=>{G.tut('');G.boss(null);G.clearPrj();G.after(2.4,()=>G.cine([sh(3.6,[[.8,1.5,-29.8],[0,1.45,-31]],[[.35,1.5,-30.3],[0,1.47,-31]],'Mührün ilk parçası. Avucumda titriyor.','Sen',()=>s.muh.big=1),sh(4.6,[[0,1.8,-28],[0,2.6,-33]],[[0,3.4,-22.4],[0,2.0,-33]],'Tapınağın dışında biri beni bekliyor. Kart sesi duyuyorum.','Sen',()=>s.muh.off=true,null,{kap:1.5,dof:.1})],()=>G.win()))}})};
   if(cp>=2){G.place(0,-20,0);s.k1=s.k2=1;s.ku=[1,1];G.uncol(c1);G.uncol(c2);ic();return}
   if(cp==1){G.place(0,-10.4,0);s.k1=1;s.ku=[1,0];s.rot=W.answer.slice();G.uncol(c1);salon();return}
   s.ph=0;G.obj('Simge kapısını aç',P.sutun);G.int({id:'sutun',p:[0,1.0,-6.6],r:2.4,once:false,label:'Sütunları incele',fn(){G.say('Sen','Üç sütun; altlarında bir, iki ve üç nokta. Aynı noktalar duvarlarda da olmalı.',5.5);G.obj('Duvarlardaki noktalı simgeleri bul, sütunları eşleştir',null);G.tut('Sütuna kart at: her isabette bir yüz döner')}});
   G.W.answer.forEach((k,i)=>{const q=[[-3.7,1.45,-3.7],[5.4,1.5,4.6],[-5.4,1.5,-6.2]][i];G.int({id:'ip'+i,p:q,r:2.2,once:false,label:'Oymayı incele',fn(){G.say('Sen',`${['Bir','İki','Üç'][i]} nokta ve ${AD[k]} simgesi.`,4)}})});
   G.cine([
     sh(5.6,[[2.6,4.4,4.6],[-.6,1.2,-7]],[[.6,2.0,3.4],[0,1.7,-9]],'','',null,null,{...BA(3,'Kayıp Sembol','Dağın içindeki tapınak'),ac:1.8,fov:[.88,.80],dof:.1}),
     sh(3.4,[[3.0,1.05,2.6],[5.6,1.6,4.5]],[[3.7,1.35,3.7],[5.6,1.52,4.6]],'Dağ, ay, dalga. Plan beni buraya getirdi.','Sen',null,null,{dof:.6,fov:[.74,.66]}),
     sh(3.4,[[2.6,1.0,-4.6],[-.6,1.2,-7.2]],[[1.4,1.2,-4.9],[-.6,1.2,-7.2]],'Kapıyı bu sütunlar tutuyor.','Sen',null,null,{dof:.5})],()=>{})},
  upd(G,dt){const s=G.st;s.pil.forEach((q,i)=>{const t=s.rot[i];let d=t*Math.PI/2-s.ang[i];if(d<-.1)d+=6.28319;s.ang[i]=(s.ang[i]+Math.min(d,dt*3.4))%6.28319;q.m=M.mul(M.tr([(i-1)*1.75,.56,-7.1]),M.axis([0,1,0],-s.ang[i]))});s.kp.forEach((q,i)=>{if(s.ku[i]>0&&s.ku[i]<1){s.ku[i]=Math.min(1,s.ku[i]+dt*.35)}q.m=M.tr([0,-3.3*sstep(0,1,s.ku[i]),i?-21:-9])});
   for(const q of s.gong){q.sw=Math.max(0,q.sw-dt*.5);q.m=M.mul(M.tr([q.x[0],1.85,q.x[1]]),M.mul(M.axis([0,1,0],q.x[2]),M.mul(M.axis([1,0,0],Math.sin(G.T*13)*.28*q.sw),M.tr([0,-.5,0]))))}
   if(s.muh&&!s.muh.off){s.muh.m=M.mul(M.tr([0,1.45+Math.sin(G.T*1.6)*.04,-31]),M.axis([0,1,0],G.T*.9));if(Math.random()<dt*8)G.E.fx('buz',[0,1.45,-31],1.6)}
   if(s.ph==1&&!s.g&&G.pl.p[2]<-11.5){s.g=1;G.say('Sen','Dört gong ve ortada yazılı bir taş.',3.5)}}},
 /* 4 ------------------------------------------------------------------ */
 {ad:'İlk Karşılaşma',world:'bambu',yer:'Bambu ormanı',oz:'Kızıl gün batımında bir kartçı yolunu kesiyor. Onun da özel kartları var.',kare:[[-.4,1.6,1.6],[2.4,3.0,-14]],odul:{coin:2600,gem:35,xp:560,esya:['@b_buz',10]},leaf:[.55,.62,.12],
  start(G,cp){const P=G.spots,s=G.st;s.enR=6;
   const duello=()=>{G.check(1);G.music('duello');s.ph=1;const f=G.spawn('ren',0,-9.5,{ai:null,kneel:true,keep:true});f.yaw=0;s.f=f;G.cine([
     sh(3.0,[[-2.6,.35,-3.6],[.2,1.2,-9.5]],[[-1.6,.45,-5.0],[0,1.35,-9.5]],'Mührün parçasını buraya kadar taşıdığın için teşekkürler.','Ren',null,null,{dof:.3}),
     yk(()=>f,3.2,'Herkes o kartları taşır. Kartlar ise yalnızca birini taşır.','Ren',{ifade:'gulus',yan:-1}),
     ayr(()=>f,2.0,1.45,'','',{el:'elR',u:.62,f(f){f.r.stance=f.r.st0||f.r.stance;G.rig.play(f.r,'kartgoster');G.sfx('slide',null,.4)}}),
     sh(2.6,[[1.7,.5,-6.4],[0,1.25,-9.5]],[[2.1,.7,-6.1],[0,1.3,-9.5]],'','',()=>{f.r.ifade=null},null,{...DU('Ren','Kızıl Kartçı'),dof:.35}),
     yk(()=>f,2.4,'Bakalım kartların seni seçmiş mi.','Ren',{ifade:'gulus',u:.72}),
     sh(1.5,[[1.0,1.3,-6.6],[0,1.3,-9.5]],[[.7,1.3,-6.9],[0,1.3,-9.5]],'','',()=>{f.r.ifade=null;f.r.stance=f.r.st0||f.r.stance;G.rig.play(f.r,'at')},null,{dof:.3})],()=>{G.place(0,-2.6,0);f.big=true;G.cekKart();G.boss(f,'Ren, Kızıl Kartçı');G.obj('Ren\'i yen',null);G.tut('Mavi kartlarını kaçarak atlat ya da kendi kartınla karşıla');G.after(9,()=>G.tut('Kalkan kaldırdığında yalnızca yetenekli kart işler'));G.after(18,()=>G.tut(''));ai(f)})};
   const ai=f=>{f.act='gez';f.at0=1.2;f.last2=0;
    const at=(a,sp,o={})=>{const h=[f.p[0],1.35,f.p[2]];G.shoot('mavi',h,M.dir(M.axis([0,1,0],a),G.aimV(h,sp,.5)),{sc:1.7,dmg:12,fx:'buz',lc:[.3,.6,1],r:.12,...o})};
    const isin=()=>{f.tel=.0001;f.act='isin';G.sfx('puf',f.p,.8,1.4);G.puff([f.p[0],1,f.p[2]],[.10,.25,.5],10,.2)};
    f.onHit=(f,d)=>{if(f.hp<f.max*.5&&!s.half){s.half=1;f.shield=2;f.act='kalkan';f.at0=3.2;G.say('Ren','Fena değilsin. Şimdi ciddiyim.',3)}};
    f.onDie=()=>{G.boss(null);G.tut('');G.clearPrj();s.ph=2;G.after(1.6,()=>{const q=f.p.slice(),v=V.norm(V.sub(G.pl.p,q));v[1]=0;const e=[q[0]+v[0]*1.7,.95,q[2]+v[2]*1.7],e2=[q[0]+v[0]*2.6+.6,1.4,q[2]+v[2]*2.6];G.cine([iz(3.8,[e,[q[0],1.0,q[2]]],[V.add(e,[.2,.1,0]),[q[0],1.0,q[2]]],'Dur. Ben düşmanın değilim. Seni sınamam gerekiyordu.','Ren',()=>{f.r.ifade='aci'}),yk(()=>f,3.6,'Kardeşimi o dağda kaybettim. Seni de kaybedemezdik.','Ren',{ifade:'uzgun',u:1.0}),iz(4.4,[e2,[q[0],1.0,q[2]]],[V.add(e2,[0,.3,0]),[q[0],1.1,q[2]]],'Gölge Muhafızı dağın tepesinde. Kalkanını yalnızca kartların yeteneği kırar. Bunu al: Buz Kristali.','Ren'),sh(5.0,[[-.6,1.4,.4],[3.2,3.0,-16]],[[-.8,5.2,3.0],[3.6,4.2,-16]],'Kırmızı ay yükseliyor.','Sen',null,null,{kap:1.8,dof:.05})],()=>G.win())})};
    f.ai=(f,dt)=>{const p=G.pl.p,d=G.d2(f.p,p),y=G.yawTo(f.p,p),hard=f.hp<f.max*.5;f.at0-=dt;if(f.st=='sars'){f.t-=dt;f.v=V.mul(f.v,.85);if(f.t<0)f.st='savas';return}
     if(f.act!='isin')G.turn(f,y,dt,7);
     /* gelen kartı gör, yana çekil */if(f.act=='gez'&&G.T-f.last2>1.5)for(const c of G.cardAt())if(c.live&&!c.loose&&V.len(V.sub(c.p,f.r.chest))<4.2&&V.dot(V.norm(c.v),V.norm(V.sub(f.r.chest,c.p)))>.96){f.last2=G.T;if(Math.random()<(hard?.5:.34)){f.kac=.30;f.sd=Math.random()<.5?1:-1}}
     if(f.kac>0){f.kac-=dt;const n=V.norm(V.sub(p,f.p));G.step(f,V.mul([n[2]*f.sd,0,-n[0]*f.sd],6.5),dt);f.r.side=f.sd;return}f.r.side*=.9;
     if(f.act=='gez'){const n=V.norm(V.sub(p,f.p));f.sw=(f.sw||0)-dt;if(f.sw<0){f.sw=1+Math.random();f.sd=Math.random()<.5?1:-1}G.step(f,V.add(V.mul([n[2]*f.sd,0,-n[0]*f.sd],1.5),V.mul(n,d>7?1.7:d<4.2?-1.9:0)),dt);
      if(f.at0<0){const r=Math.random();f.act=r<.30?'tek':r<.58?'uclu':r<.76?'bumerang':r<.88&&!f.shield?'kalkan':'isin';if(hard&&r>.93)f.act='yagmur';f.at0=0;f.n=0;if(f.act=='kalkan'){f.shield=1;f.at0=2.6}else if(f.act=='isin')isin();else if(f.act=='yagmur')f.at0=2.2}}
     else if(f.act=='tek'||f.act=='uclu'||f.act=='bumerang'){f.v=V.mul(f.v,.8);if(f.r.a!='at'&&!f.fr){G.rig.play(f.r,'at',hard?1.25:1);f.glint=.35;f.fr=1}if(f.fr==1&&f.r.at>=.42){f.fr=2;G.sfx('throw',f.p,.8,1.2);if(f.act=='tek')at(0,9);if(f.act=='uclu')for(const a of[-.20,0,.20])at(a,7.4);if(f.act=='bumerang')for(const q of[-1,1])at(q*.55,7,{cv:-q*7.5})}if(f.fr==2&&f.r.at>.72){f.fr=0;f.r.a=null;f.n++;if(f.n>=(f.act=='tek'?(hard?3:2):hard?2:1)){f.act='gez';f.at0=hard?.7+Math.random()*.5:1.1+Math.random()*.7}}}
     else if(f.act=='kalkan'){f.v=V.mul(f.v,.8);if(f.r.a!='blok')G.rig.play(f.r,'blok');if(f.at0<0||!f.shield){f.act='gez';f.at0=.4;f.shield=0;f.r.a=null}}
     else if(f.act=='yagmur'){f.v=[0,0,0];if(f.r.a!='buyu'&&f.at0>1.9)G.rig.play(f.r,'buyu');f.rt=(f.rt||0)-dt;if(f.rt<0&&f.at0<1.5){f.rt=.20;const o=[f.p[0]+G.rnd()*3.4,3.0+Math.random(),f.p[2]+G.rnd()*1.5];G.shoot('mavi',o,G.aimV(o,7.5,.3),{sc:1.5,dmg:9,fx:'buz',lc:[.3,.6,1],r:.11});G.sfx('tink',o,.5)}if(f.at0<0){f.act='gez';f.at0=1.3}}
     else if(f.act=='isin'){f.tel+=dt;f.dis=f.tel<.3?f.tel/.3:Math.max(0,1-(f.tel-.3)/.3);if(f.tel>.3&&!f.tp){f.tp=1;const a=Math.random()*6.28,r=4+Math.random()*2.5,c=G.W.center;f.p=[clamp(c[0]+Math.cos(a)*r,-6,6),0,c[1]+Math.sin(a)*r];if(G.d2(f.p,p)<3)f.p=[-f.p[0],0,2*c[1]-f.p[2]];f.yaw=G.yawTo(f.p,p)}if(f.tel>.62){f.tp=0;f.dis=0;f.act='uclu';f.fr=0;f.n=hard?0:0}}}};
   if(cp>=1){G.place(0,-1.5,0);duello();return}s.duello=duello;
   s.ph=0;G.obj('Patikayı izle',P.alan);G.cine([
     sh(5.6,[[-1.15,1.0,7.2],[1.4,8.5,-6]],[[-.6,1.6,4.6],[1.8,2.6,-14]],'','',null,null,{...BA(4,'İlk Karşılaşma','Kızıl bambu ormanı'),ac:1.6,egik:.05,fov:[.92,.80],dof:.1}),
     sh(3.8,[[-2.6,.22,2.6],[2.2,1.6,-14]],[[-1.6,.30,.8],[2.4,1.9,-14]],'Bambular rüzgârsız sallanıyor.','Sen',null,null,{dof:.4}),
     sh(3.4,[[0,3.6,6.4],[0,1.4,-8]],[[0,1.9,8.2],[0,1.5,-4]],'Yalnız değilim.','Sen',null,null,{dof:.1})],()=>{})},
  upd(G,dt){const s=G.st;if(s.ph==0&&G.pl.p[2]<-.6){s.ph=.5;s.duello()}}},
 /* 5 ------------------------------------------------------------------ */
 {ad:'Gölge Muhafızı',world:'arena',yer:'Dağın tepesindeki avlu',oz:'Üç aşamalı son savaş. Kopyaları ayırt et, kalkanı yeteneklerinle kır.',kare:[[2.4,.9,-6.4],[-.2,2.7,-14]],kul:true,kus:[-3,13,-30,7,9,1.7],odul:{coin:5000,gem:80,xp:1200,suit:'muhafiz'},petal:false,
  start(G,cp){const P=G.spots,s=G.st,C=G.W.center;s.enR=8;let f;
   const boss=()=>{f=G.spawn('golge',0,-13,{ai:null,wc:[.75,.2,1],combo:.3,lunge:2.6,keep:true,gore:[2,.4,4]});f.yaw=0;s.f=f;return f};
   const kopya=()=>{s.kp=(s.kp||[]).filter(k=>!k.dead);const n=3,a0=Math.random()*6.28,ps=[0,1,2].map(i=>[clamp(G.pl.p[0]+Math.cos(a0+i*2.09)*4.6,-8,8),0,clamp(G.pl.p[2]+Math.sin(a0+i*2.09)*4.6,-16.5,.5)]);const r=Math.random()*3|0;G.puff([f.p[0],1.6,f.p[2]],[.10,.02,.2],24,.4);G.sfx('puf',f.p,1.2,.8);f.p=ps[r];f.dis=.9;f.act='savas';f.st='savas';f.cd=1.6;ps.forEach((q,i)=>{if(i==r)return;G.puff([q[0],1.4,q[2]],[.10,.02,.2],14,.35);const k=G.spawn('golge',q[0],q[2],{clone:true,boss:false,hp:30,ai:G.ai.melee,atk:[['yatay',10,4.0],['kes',10,4.0]],lunge:2.4,cool:[1.6,3.0]});k.cd=1.2+Math.random()*2;k.yaw=G.yawTo(q,G.pl.p);s.kp.push(k)});s.kt=0;s.kd=0;G.say('Gölge Muhafızı','Hangisi benim?',2.2)};
   const faz=n=>{if(s.faz==n)return;s.faz=n;s.kt=0;s.kd=0;f.dis=0;G.check(n);f.stun=0;f.frz=0;f.r.a=null;f.st='savas';
     if(n==2){(s.kp=[]);G.after(.1,()=>{G.cine([sh(2.4,()=>[[f.p[0]+2.4,1.2,f.p[2]+2.6],[f.p[0],2.2,f.p[2]]],()=>[[f.p[0]+1.8,1.6,f.p[2]+3.2],[f.p[0],2.4,f.p[2]]],'','',()=>{G.rig.play(f.r,'kukre');G.sfx('kukre',f.p,1);G.shake(.04)}),yk(()=>f,2.4,'Bir gölgeyi vurdun. Binlercesi var.','Gölge Muhafızı',{ifade:'gulus',u:.9})],()=>{kopya();G.obj('Gerçek muhafızı bul: yalnızca onun gölgesi yere düşer',null);G.tut('Kopyalar tek vuruşta dağılır, ama vurulana kadar saldırır')})})}
     if(n==3){(s.kp||[]).forEach(k=>!k.dead&&G.dmg(k,99,k.r.chest||k.p));G.after(.1,()=>{G.cine([sh(2.6,()=>[[f.p[0]-2.2,.8,f.p[2]+2.8],[f.p[0],2.3,f.p[2]]],()=>[[f.p[0]-1.4,1.0,f.p[2]+3.4],[f.p[0],2.7,f.p[2]]],'','',()=>{G.rig.play(f.r,'kukre');G.sfx('kukre',f.p,1.2,.8);G.shake(.07)}),yk(()=>f,2.6,'Kırmızı ayın altında hepiniz aynısınız!','Gölge Muhafızı',{ifade:'kizgin',u:.85,yan:-1})],()=>{f.shield=2;f.sp=2.4;f.cool=[.5,1.1];s.oz=1.5;G.obj('Kalkanını yetenekli kartlarla kır, sonra bitir',null);G.tut('Yerdeki mor dairelerden çık. Küreleri havada vurabilirsin');G.after(10,()=>G.tut(''))})})}};
   const beyin=(f,dt)=>{const p=G.pl.p,d=G.d2(f.p,p);if(f.dis>0)f.dis=Math.max(0,f.dis-dt*1.6);
     if(s.faz==1){s.oz=(s.oz??6)-dt;if(s.oz<0&&f.st=='savas'&&d>4.2){s.oz=6.5;hamle(f)}else G.ai.melee(f,dt);if(s.cz)hamleAdim(f,dt)}
     if(s.faz==2){G.ai.melee(f,dt);s.kt+=dt;const n=s.kp.filter(k=>!k.dead).length;if((n==0&&s.kt>4)||s.kt>15||s.kd>70){if(f.st!='sal'){kopya()}}if(Math.random()<dt*10)G.E.fx('golge',V.add(f.p,[G.rnd()*.8,2.6,G.rnd()*.4]),2)}
     if(s.faz==3){if(s.cz){hamleAdim(f,dt);return}if(s.yg>0){s.yg-=dt;f.v=[0,0,0];return}s.oz-=dt;if(!f.shield){s.sk=(s.sk||0)+dt;if(s.sk>16){s.sk=0;f.shield=1;G.say('Gölge Muhafızı','Gölge beni korur.',2)}}
      if(s.oz<0&&f.st=='savas'){const r=(s.oi=(s.oi||0)+1)%3;s.oz=4.6;if(r==1){G.rig.play(f.r,'buyu');s.yg=1.9;G.sfx('kukre',f.p,.8,1.1);for(let i=0;i<7;i++){const a=i?Math.random()*6.28:0,q=i?1.2+Math.random()*3.2:0;G.addWave({k:'alan',p:[clamp(p[0]+Math.cos(a)*q+G.pl.v[0]*.3,-9,9),0,clamp(p[2]+Math.sin(a)*q+G.pl.v[2]*.3,-17,1)],r:1.15,d:1.25+i*.13,dmg:16,c:[.75,.15,1]})}}else if(r==2){G.rig.play(f.r,'buyu',1.3);s.yg=1.6;for(let i=0;i<4;i++)G.after(.7+i*.28,()=>{if(f.dead)return;const o=[f.p[0]+(i-1.5)*.9,3.1,f.p[2]];G.shoot('kure',o,G.aimV(o,4.6,.2),{sc:1.15,dmg:13,fx:'golge',lc:[.7,.2,1],r:.17,home:1.1,L:6});G.sfx('alev',o,.7,.8)})}else hamle(f)}else G.ai.melee(f,dt)}};
   /* çizgi üzerinde ileri atılma */
   const hamle=f=>{const y=G.yawTo(f.p,G.pl.p);s.cz={t:0,y,h:false};G.addWave({k:'cizgi',p:f.p.slice(),y,l:9,d:.75});f.glint=.7;f.st='ozel';G.sfx('kukre',f.p,.5,1.3)};
   const hamleAdim=(f,dt)=>{const c=s.cz;c.t+=dt;f.yaw=c.y;if(c.t<.75){f.v=[0,0,0];if(f.r.a!='sapla')G.rig.play(f.r,'sapla',.75)}else if(c.t<1.25){G.step(f,[Math.sin(c.y)*15,0,Math.cos(c.y)*15],dt);G.E.fx('golge',[f.p[0],1.4,f.p[2]],4);if(!c.h&&G.d2(f.p,G.pl.p)<1.5){c.h=true;G.hurt(22,f.p,1.5)}}else if(c.t>1.9){s.cz=null;f.st='savas';f.cd=.7}else f.v=[0,0,0]};
   const kavga=n=>{G.music('boss');G.boss(f,'Gölge Muhafızı');f.big=true;s.faz=0;f.ai=beyin;f.onHit=(f,d)=>{s.kd=(s.kd||0)+d;const q=f.hp/f.max;if(s.faz==1&&q<.66){f.hp=Math.max(f.hp,f.max*.6);faz(2)}else if(s.faz==2&&q<.33){f.hp=Math.max(f.hp,f.max*.3);faz(3)}};
     f.onDie=()=>{G.boss(null);G.tut('');G.clearPrj();G.waves.length=0;G.obj('',null);(s.kp||[]).forEach(k=>{if(!k.dead)G.dmg(k,99,k.p)});G.after(2.2,son)};
     if(n<=1){s.faz=1;G.obj('Gölge Muhafızı\'nı yen',null);G.tut('Saldırı sonrası açık verir. Yerdeki kırmızı çizgi hamlesinin yönü');G.after(9,()=>s.faz==1&&G.tut(''))}else{f.hp=f.max*(n==2?.66:.33);faz(n)}};
   const son=()=>{s.bit=1;G.music('koy');const q=f.p.slice();f.fade=0;s.ay=0;const m=G.prop('muhur',M.tr([q[0],1.6,q[2]]),{glow:1.6});s.mm=m;s.mq=q;const e=(x,y,z)=>[q[0]+x,y,q[2]+z];
     G.cine([iz(4.0,[e(2.6,1.0,2.6),e(0,.6,0)],[e(2.0,1.2,2.0),e(0,1.2,0)],'Gölgem dağılıyor. Ama ben yalnızca kapıyı bekliyordum.','Gölge Muhafızı',()=>{G.sfx('kukre',q,.5,.6)}),
      iz(4.2,[e(.9,1.6,1.5),e(0,1.6,0)],[e(.4,1.6,1.0),e(0,1.62,0)],'Mührün ikinci parçası.','Sen',()=>{G.sfx('good',null,.5);f.fade=1.4;f.keep=false}),
      sh(4.6,[[0,2.0,-1],[0,3.6,-19]],[[0,3.4,-6],[0,5.0,-24]],'Büyük kapının ardında bir ışık yandı. Usta Kaen orada, zincirler içinde.','Anlatıcı',()=>G.sfx('tas',[0,3,-19],1,.5)),
      sh(4.4,[[0,3.0,2],[0,9,-26]],[[0,6.5,5],[0,13,-26]],'Son parça onda. Ve kırmızı ay artık tam tepede.','Anlatıcı'),sh(4.2,[[0,6.5,5],[0,13,-26]],[[0,8.0,6.4],[-2,14,-30]],'','',null,null,{unvan:{ust:'Kırmızı Ayın Mührü',ad:'Devam edecek'},kap:1.4,bag:.6,dof:.05})],()=>G.win())};
   if(cp>=1){boss();f.p=[0,0,-11];G.place(0,-2,0);kavga(cp);return}
   s.ph=0;boss();G.place(0,9.6,0);f.p=[0,0,-14];s.gir=()=>{s.ph=1;G.cine([
     sh(3.6,[[1.5,.35,-9.8],[0,1.2,-14]],[[1.9,.45,-9.2],[0,2.6,-14]],'Mührü bana getirdin, küçük kartçı.','Gölge Muhafızı',()=>{G.rig.play(f.r,'kalk',.9);G.sfx('kukre',f.p,.5,.6)},null,{dof:.25,sus:0}),
     yk(()=>f,3.2,'Ren sana kardeşinden söz etti mi? Hâlâ burada, gölgemde.','Gölge Muhafızı',{ifade:'gulus',u:.95}),
     yk(()=>f,2.6,'Şimdi sen de bir parçası olacaksın.','Gölge Muhafızı',{ifade:'kizgin',u:.72,yan:-1}),
     sh(3.2,[[-1.7,.35,-9.6],[0,2.2,-14]],[[-2.4,.55,-8.6],[0,2.7,-14]],'','',()=>{f.r.stance=f.r.st0=G.rig.make('golge','dev').stance;G.rig.play(f.r,'kukre');G.after(.75,()=>{G.sfx('kukre',f.p,1.2,.8);G.shake(.07);G.puff([0,.3,-13.4],[.30,.05,.05],20,.35)})},null,{...DU('Gölge Muhafızı','Kırmızı ayın bekçisi'),dof:.2})],()=>{f.p=[0,0,-11.5];G.place(0,-3,0);G.check(1);kavga(1)})};
   G.obj('Avluya gir',[0,-1.5]);f.r.stance=G.rig.make('golge','dik').stance;G.rig.play(f.r,'diz');f.kneel=false;G.cine([
     sh(6.0,[[1.6,3.2,8.6],[-3.4,12,-44]],[[.6,5.4,3.2],[-2.2,8.5,-44]],'','',null,null,{...BA(5,'Gölge Muhafızı','Kırmızı ayın altında'),ac:2.0,fov:[.86,.78],dof:.05}),
     sh(4.0,[[6.4,.40,-3.2],[1.2,.7,-11]],[[5.0,.55,-5.6],[.4,.9,-13]],'Bu kılıçlar benden önce gelenlerin.','Sen',null,null,{dof:.4}),
     sh(4.0,[[0,1.0,-7.2],[0,1.4,-14]],[[0,1.2,-9.4],[0,1.5,-14]],'Ren haklıydı: gölgesi kendisinden büyük.','Sen',null,null,{dof:.3})],()=>{})},
  upd(G,dt){const s=G.st;if(s.ph==0&&G.pl.p[2]<.6){s.gir()}if(s.mm){s.ay+=dt;s.mm.m=M.mul(M.tr([s.mq[0],1.6+Math.sin(s.ay*1.4)*.05,s.mq[2]]),M.axis([0,1,0],s.ay));if(Math.random()<dt*20)G.E.fx('altin',[s.mq[0],1.6,s.mq[2]],2.4)}}}];
})();
