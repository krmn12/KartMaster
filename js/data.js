/* ---------- VERİ: kartlar, kostümler, hareketler, hikâye, etkinlikler ---------- */
const RARE=[['Sıradan','#b9c3d8'],['Nadir','#3fa9ff'],['Epik','#a855ff'],['Efsanevi','#ffb02e'],['Destansı','#ff3b45']];
/* fx: ates|buz|simsek|golge|altin|neon|sakura ; glow: kenar ışığı (HDR) */
const CARDS=[
 {id:'maca',tur:'kesici',ad:'Maça Ası',r:0,fiyat:600,em:'spade',ink:'#15120f',bg:'#f6f1e6',fx:null,glow:[0,0,0],foil:0},
 {id:'kupa',tur:'zaman',ad:'Kupa Ası',r:0,fiyat:1200,em:'heart',ink:'#b3151f',bg:'#f6f1e6',fx:null,glow:[0,0,0],foil:0},
 {id:'karo',tur:'darbe',ad:'Karo Ası',r:0,fiyat:1200,em:'diamond',ink:'#b3151f',bg:'#f6f1e6',fx:null,glow:[0,0,0],foil:0},
 {id:'sinek',tur:'ruzgar',ad:'Sinek Ası',r:0,fiyat:1200,em:'club',ink:'#15120f',bg:'#f6f1e6',fx:null,glow:[0,0,0],foil:0},
 {id:'siyahaltin',tur:'darbe',ad:'Siyah Altın',r:1,fiyat:4000,em:'spade',ink:'#e8b64a',bg:'#0d0c10',dark:1,fx:'altin',glow:[.5,.3,.06],foil:.5},
 {id:'sakura',tur:'ruzgar',ad:'Kiraz Çiçeği',r:1,fiyat:4500,em:'flower',ink:'#ff8fb8',bg:'#1c0d22',dark:1,fx:'sakura',glow:[.8,.2,.45],foil:.3},
 {id:'buz',tur:'buz',ad:'Buz Kristali',r:2,fiyat:9000,em:'snow',ink:'#a9e6ff',bg:'#071a33',dark:1,fx:'buz',glow:[.15,.7,1.5],foil:.4},
 {id:'ates',tur:'ates',ad:'Ateş Kartı',r:2,fiyat:9000,em:'flame',ink:'#ff8a2a',bg:'#240604',dark:1,fx:'ates',glow:[1.6,.4,.06],foil:.3},
 {id:'simsek',tur:'simsek',ad:'Şimşek Kartı',r:2,fiyat:10000,em:'bolt',ink:'#ffe45c',bg:'#0c1038',dark:1,fx:'simsek',glow:[.5,.6,1.7],foil:.3},
 {id:'golge',tur:'golge',ad:'Gölge Kartı',r:3,fiyat:16000,em:'moon',ink:'#c08bff',bg:'#0a0612',dark:1,fx:'golge',glow:[.7,.15,1.4],foil:.4},
 {id:'neon',tur:'patlama',ad:'Neon Kartı',r:3,fiyat:18000,em:'diamond',ink:'#2af5d2',bg:'#0b0420',dark:1,fx:'neon',glow:[1.4,.1,1.1],foil:.5},
 {id:'ejder',tur:'ates',ad:'Altın Ejderha',r:3,fiyat:20000,img:'assets/ejder-kart.webp',ink:'#e8a83a',bg:'#140605',dark:1,fx:'ates',glow:[2.0,.22,.08],foil:.35},
 {id:'kral',tur:'golge',ad:'Karanlık Kral',r:4,elmas:400,em:'crown',ink:'#ff4d5e',bg:'#060308',dark:1,fx:'golge',glow:[1.7,.06,.14],foil:.6}];
const SUITS=[
 {id:'ciplak',ad:'Çıplak El',r:0,fiyat:0,on:0,c:[.03,.03,.03],a:[0,0,0],fx:null,hex:'#d9a07a',not:'Eldivensiz, doğal el'},
 {id:'deri',ad:'Siyah Deri Eldiven',r:0,on:1,mdl:'deri',c:[.040,.038,.042],a:[.35,.33,.30],fx:'altin',hex:'#9a9488',not:'Sade deri, hafif altın parıltısı'},
 {id:'ninja',ad:'Ninja Eldiveni',r:1,on:1,mdl:'ninja',c:[.030,.030,.036],a:[.9,.06,.06],fx:null,hex:'#ff4a4a',not:'Çelik sırtlık, kırmızı bağlar'},
 {id:'gumus',ad:'Gümüş Eldiven',r:1,on:1,mdl:'gumus',c:[.055,.060,.072],a:[.5,.6,.8],fx:'altin',hex:'#dfe6f2',not:'Kat kat gümüş zırh'},
 {id:'kaya',ad:'Kaya Eldiveni',r:1,on:1,mdl:'kaya',c:[.055,.045,.036],a:[.9,.45,.1],fx:null,hex:'#c2a078',not:'Ağır taş plakalar'},
 {id:'ruzgar',ad:'Rüzgâr Eldiveni',r:1,on:1,mdl:'ruzgar',c:[.060,.095,.095],a:[.3,1.2,1.0],fx:'sakura',hex:'#a9fff0',not:'Beyaz tüyler, yeşim taş'},
 {id:'ates',ad:'Ateş Eldiveni',r:2,on:1,mdl:'ates',c:[.050,.020,.014],a:[2.6,.60,.06],fx:'ates',hex:'#ff7a2a',not:'Çatlak lav kabuğu, alev dilleri'},
 {id:'zehir',ad:'Zehir Eldiveni',r:2,on:1,mdl:'zehir',c:[.028,.045,.020],a:[.4,1.6,.15],fx:'neon',hex:'#8dff3a',not:'Zehir tüpleri ve dikenler'},
 {id:'kan',ad:'Kan Eldiveni',r:2,on:1,mdl:'kan',c:[.080,.012,.014],a:[1.6,.05,.07],fx:'golge',hex:'#ff2f45',not:'Yakut taş, çelik çiviler'},
 {id:'ejder',ad:'Ejderha Eldiveni',r:3,on:1,mdl:'ejder',c:[.045,.030,.032],a:[2.3,.10,.09],fx:'ates',hex:'#ffb02e',not:'Altın pullar ve ejderha başı'},
 {id:'buz',ad:'Buz Eldiveni',r:3,on:1,mdl:'buz',c:[.045,.085,.13],a:[.20,1.0,2.4],fx:'buz',hex:'#4cc3ff',not:'El sırtından fışkıran buz kristalleri'},
 {id:'simsek',ad:'Yıldırım Eldiveni',r:3,on:1,mdl:'simsek',c:[.040,.040,.080],a:[1.1,.95,2.6],fx:'simsek',hex:'#a6a0ff',not:'Bobinler ve elektrik yayları'},
 {id:'altin',ad:'Altın Eldiven',r:3,on:1,mdl:'altin',c:[.12,.075,.02],a:[1.8,1.0,.25],fx:'altin',hex:'#ffcf4a',not:'Baştan sona altın zırh, yakut taş'},
 {id:'golge',ad:'Gölge Eldiveni',r:4,on:1,mdl:'golge',c:[.030,.020,.045],a:[1.2,.16,2.2],fx:'golge',hex:'#a55bff',not:'Obsidyen dikenler, mor çatlak'},
 {id:'ruh',ad:'Ruh Eldiveni',r:4,on:1,mdl:'ruh',c:[.050,.035,.085],a:[1.3,.5,2.6],fx:'golge',hex:'#c08bff',not:'Taşın çevresinde dönen ruh halkaları'},
 {id:'destan',ad:'Destansı Eldiven',r:4,on:1,mdl:'destan',c:[.10,.012,.014],a:[2.2,.9,.2],fx:'altin',hex:'#ff3b45',not:'Beyaz ve kızıl zırh, altın taç'},
 {id:'muhafiz',ad:'Gölge Muhafızı Eli',r:4,odul:1,on:1,mdl:'muhafiz',c:[.055,.045,.075],a:[2.4,1.15,.25],fx:'golge',hex:'#ffb13a',not:'Yalnızca hikâyede Gölge Muhafızı yenilince kazanılır'}];
/* atış hareketleri. sütunlar: t, bilekBük, bilekYan, x, y, z, ön kol, açıklık ; dön: kartın dönüş hızı */
const REL=.235;
const THROWS=[
 {id:'klasik',ad:'Klasik Fiske',fiyat:0,don:46,not:'Hızlı bilek hareketi',K:[[0,0,0,0,0,0,0,0],[.16,.62,-.10,.018,-.012,.055,.16,0],[REL,-.30,.06,-.035,.03,-.085,-.16,.15],[.33,-.58,.08,-.05,.012,-.11,-.26,1],[.60,-.35,.03,-.01,-.05,-.04,-.1,.8],[.85,0,0,.05,-.26,.03,.1,.35]]},
 {id:'savurma',ad:'Kılıç Savurma',fiyat:15000,don:54,not:'Yandan geniş savuruş',K:[[0,0,0,0,0,0,0,0],[.15,.75,-.22,.075,-.030,.075,.10,0],[REL,-.35,.16,-.055,.035,-.075,-.10,.15],[.36,-.70,.26,-.130,.030,-.085,-.18,1],[.62,-.35,.08,-.090,-.06,-.02,-.05,.8],[.85,0,0,.05,-.26,.03,.1,.35]]},
 {id:'ejder',ad:'Ejder Dalışı',fiyat:25000,don:62,not:'Yukarıdan güçlü vuruş',K:[[0,0,0,0,0,0,0,0],[.15,.95,.05,.030,.060,.085,.42,0],[REL,-.45,0,-.030,.012,-.100,-.30,.15],[.34,-.80,0,-.040,-.045,-.130,-.46,1],[.60,-.40,0,-.01,-.09,-.05,-.2,.9],[.85,0,0,.05,-.26,.03,.1,.35]]}];
/* haftanın günü -> gerçek ödül çarpanı */
const EVENTS=[['Pazar Şöleni','Bütün bölümlerde altın 2 kat','coin',2],['Keskin Pazartesi','Şişe Atışı ve Günlük Mücadele: tam isabet altını 3 kat','bull',3],['Hareketli Salı','Şişe Atışı ve Günlük Mücadele: hareketli hedef altını 3 kat','move',3],['Zincir Çarşambası','Şişe Atışı ve Günlük Mücadele: zincirleme isabet altını 3 kat','chain',3],['Bilgelik Perşembesi','Deneyim puanı 2 kat','xp',2],['Kusursuz Cuma','Şişe Atışı ve Günlük Mücadele: hiç ıskalamadan bitirme ödülü 2 kat','perfect',2],['Altın Cumartesi','Bütün bölümlerde altın 2 kat','coin',2]];
const DAILY=[[500,0],[750,0],[1000,5],[1250,0],[1500,10],[2000,0],[3000,30]];
const ACH=[['ilk','İlk Kan','İlk şişeni kır','broken',1,300,0],['s50','Cam Ustası','50 şişe kır','broken',50,1500,10],['s250','Cam Fırtınası','250 şişe kır','broken',250,5000,30],['b10','Keskin Göz','10 kez tam isabet yap','bulls',10,1000,10],['h15','Avcı','15 hareketli hedef vur','moving',15,1500,10],['z5','Zincirleme','5 kez tek kartla iki hedef vur','chains',5,2000,15],['l10','Yolun Başı','Şişe Atışı\'nda 10 bölüm tamamla','levels',10,2000,20],['k5','Kusursuz','Şişe Atışı\'nda 5 kez hiç ıskalamadan bitir','perfects',5,3000,25],['s1','Mektubun İzinde','Hikâyenin 1. bölümünü bitir','saga',1,1000,10],['s5','Gölge Avcısı','Hikâyenin ilk 5 bölümünü bitir','saga',5,8000,60],['k1','Yıkım Başlasın','İlk kuleyi devir','kule',1,500,5],['k20','Tahta Ustası','20 kule bölümü bitir','kule',20,3000,20],['k100','Kule Yıkan','100 kule bölümü bitir','kule',100,10000,60],['k300','Efsanevi Yıkım','300 kule bölümünü de bitir','kule',300,50000,300],['y150','Yıldız Avcısı','Kulelerden 150 yıldız topla','yildiz',150,8000,50],['e30','Usta Savaşçı','Hikâyede 30 düşman yen','foes',30,3000,20]];
const PAY={hit:50,bull:100,move:150,chain:250,level:500,perfect:1000};
const TINTS=[[.20,.52,.22],[.70,.36,.09],[.60,.80,.78],[.22,.38,.75],[.68,.20,.24]];

/* ---------- BÖLÜM ÜRETİCİ: her numara hep aynı bölümü verir ---------- */
function makeLevel(n,seed,q,extra={}){
 const R=rng(seed*7919+17),B=[],crates=[],plats=[],ang=[];
 /* gözden bakınca üst üste binmeyen yerler seç */
 const free=(x,y,z,w=0,box=0)=>{const ax=x/-z,ay=(y-1.52)/-z,hw=w/-z;return ang.every(a=>Math.abs(a[0]-ax)>.045+hw+a[2]||(Math.abs(a[1]-ay)>.092&&!(box&&a[3])))&&(ang.push([ax,ay,hw,box]),1)};
 if(q.b){ang.push([.0147,-.0137,.035,0]);q={...q,t:Math.min(3,q.t+q.k),k:0}} /* orta tahtanın önü açık kalsın */
 const tint=()=>TINTS[R()*TINTS.length|0];
 for(let i=0;i<q.t;i++)for(let k=0;k<60;k++){const x=(q.t==1?0:mix(-.45,.45,i/(q.t-1)))+(R()-.5)*(n<3?.03:.22),z=-3.6+(R()-.5)*.14;if(Math.abs(x)<.72&&free(x,1.12,z)){B.push({x,y:1,z,tint:tint()});break}}
 for(let i=0;i<q.k;i++)for(let k=0;k<90;k++){const z=-4.7-R()*(2.2+Math.min(1.2,n*.05)),x=(R()*2-1)*.165*-z,top=1.22+R()*.34;if(crates.some(c=>Math.hypot(c.x-x,c.z-z)<.85)||COL_STATIC_HIT(x,z,top)||!free(x,top+.12,z,top/4*1.3,1))continue;crates.push({x,z,s:top/4,ry:R()*1.2-.6});B.push({x,y:top,z,tint:tint()});break}
 for(let i=0;i<q.p;i++)for(let k=0;k<90;k++){const z=-4.6-R()*2.2,a=Math.min(.62,.26+n*.010+R()*.1)*(i>1?.5:1),x=(R()*2-1)*Math.max(.02,.17*-z-a),y=1.40+(.074+(i%2)*.097+R()*.006)*-z;if(plats.some(c=>Math.abs(c.z-z)<.45)||!free(x,y+.12,z,a))continue;plats.push({x,y,z,a,t:Math.max(3,5.6-n*.05-R()*.6),ph:R()*6.28});B.push({x,y,z,tint:tint(),plat:plats.length-1});break}
 return{n,bottles:B,crates,plats,bulls:q.b||0,cards:q.card,time:q.s||0,...extra};
}
const COL_STATIC_HIT=(x,z,top)=>[[-1.7,-9.2],[.15,-10.2],[1.9,-9],[1.9,-8.7],[2.6,-8]].some(c=>Math.hypot(c[0]-x,c[1]-z)<.9);
const LEVELS=40;
function levelCfg(n){const f=n<4?3:n<9?4:n<18?5:n<30?6:7,b=n%5==0?1+(n>20):0,p=n<6?0:n<16?1+(n%3==0):2,k=n<3?0:n<6?1:2,t=Math.max(1,f-p-k-(b?1:0)),tot=t+k+p+b;
 return makeLevel(n,n,{t,k,p,b,card:tot+(n<10?3:n<25?2:1),s:n%6==0?25+tot*7:0},{ad:'Bölüm '+n})}
function dailyCfg(day){const R=rng(day),p=1+(R()*2|0);return makeLevel(16,day%99991,{t:2,k:2,p,b:1,card:7+p,s:70},{ad:'Günlük Mücadele',grade:[1.25,.92,.66]})}
const duelCfg=r=>makeLevel(10,900+r,{t:3,k:2,p:2,b:0,card:10},{ad:'Düello',duel:true,grade:[.98,.86,1.18]});

/* ---------- KART ÇİZİMLERİ ---------- */
const CARDART=(()=>{
 const W=630,H=880,cache={};
 const E={
  spade(x){x.beginPath();x.moveTo(0,-1);x.bezierCurveTo(.22,-.55,.95,-.2,.92,.28);x.bezierCurveTo(.9,.72,.32,.8,.08,.42);x.bezierCurveTo(.1,.72,.2,.88,.36,.98);x.lineTo(-.36,.98);x.bezierCurveTo(-.2,.88,-.1,.72,-.08,.42);x.bezierCurveTo(-.32,.8,-.9,.72,-.92,.28);x.bezierCurveTo(-.95,-.2,-.22,-.55,0,-1);x.fill()},
  heart(x){x.beginPath();x.moveTo(0,.95);x.bezierCurveTo(-.3,.5,-1,.15,-.95,-.4);x.bezierCurveTo(-.9,-.95,-.2,-1,0,-.45);x.bezierCurveTo(.2,-1,.9,-.95,.95,-.4);x.bezierCurveTo(1,.15,.3,.5,0,.95);x.fill()},
  diamond(x){x.beginPath();x.moveTo(0,-1);x.quadraticCurveTo(.25,-.4,.75,0);x.quadraticCurveTo(.25,.4,0,1);x.quadraticCurveTo(-.25,.4,-.75,0);x.quadraticCurveTo(-.25,-.4,0,-1);x.fill()},
  club(x){for(const[a,b]of[[0,-.5],[-.48,.18],[.48,.18]]){x.beginPath();x.arc(a,b,.43,0,7);x.fill()}x.beginPath();x.moveTo(-.08,0);x.quadraticCurveTo(-.05,.7,-.36,.98);x.lineTo(.36,.98);x.quadraticCurveTo(.05,.7,.08,0);x.fill()},
  flower(x){for(let i=0;i<5;i++){x.save();x.rotate(i*1.2566);x.beginPath();x.moveTo(0,-.1);x.bezierCurveTo(-.55,-.4,-.4,-.95,-.10,-.95);x.lineTo(0,-.82);x.lineTo(.10,-.95);x.bezierCurveTo(.4,-.95,.55,-.4,0,-.1);x.fill();x.restore()}x.fillStyle='#ffe9a8';for(let i=0;i<10;i++){x.beginPath();x.arc(Math.cos(i*.628)*.2,Math.sin(i*.628)*.2,.035,0,7);x.fill()}},
  snow(x){x.lineWidth=.07;x.lineCap='round';for(let i=0;i<6;i++){x.save();x.rotate(i*Math.PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-.95);for(const k of[.4,.65]){x.moveTo(0,-k);x.lineTo(-.22,-k-.2);x.moveTo(0,-k);x.lineTo(.22,-k-.2)}x.stroke();x.restore()}},
  flame(x){x.beginPath();x.moveTo(.05,-1);x.bezierCurveTo(.2,-.5,.75,-.25,.7,.35);x.bezierCurveTo(.65,.85,.25,1,0,1);x.bezierCurveTo(-.4,1,-.75,.75,-.7,.25);x.bezierCurveTo(-.66,-.1,-.4,-.2,-.38,-.5);x.bezierCurveTo(-.15,-.35,-.12,-.1,-.1,0);x.bezierCurveTo(.1,-.3,.1,-.7,.05,-1);x.fill();x.fillStyle='#ffe08a';x.beginPath();x.moveTo(.05,.1);x.bezierCurveTo(.4,.4,.35,.95,0,.95);x.bezierCurveTo(-.35,.95,-.35,.55,-.1,.35);x.bezierCurveTo(0,.3,.05,.2,.05,.1);x.fill()},
  bolt(x){x.beginPath();x.moveTo(.25,-1);x.lineTo(-.55,.12);x.lineTo(-.05,.12);x.lineTo(-.3,1);x.lineTo(.55,-.2);x.lineTo(.06,-.2);x.closePath();x.fill()},
  moon(x){x.beginPath();x.arc(0,0,.85,.9,5.4);x.arc(.35,-.1,.68,5.05,1.15,true);x.fill();for(const[a,b,r]of[[.45,-.3,.07],[.62,.2,.05],[.3,.15,.04]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}},
  crown(x){x.beginPath();x.moveTo(-.85,.6);x.lineTo(-.95,-.4);x.lineTo(-.45,.05);x.lineTo(0,-.8);x.lineTo(.45,.05);x.lineTo(.95,-.4);x.lineTo(.85,.6);x.closePath();x.fill();x.fillRect(-.85,.68,1.7,.16);for(const[a,b]of[[-.95,-.5],[0,-.92],[.95,-.5]]){x.beginPath();x.arc(a,b,.09,0,7);x.fill()}},
  claw(x){for(const a of[-.55,0,.55]){x.beginPath();x.moveTo(a-.1,-.9);x.quadraticCurveTo(a+.32,0,a-.18,.95);x.quadraticCurveTo(a+.02,0,a-.1,-.9);x.fill()}},
  sickle(x){x.beginPath();x.arc(0,-.1,.8,2.6,6.6);x.arc(.12,.12,.72,6.2,2.9,true);x.fill();x.fillRect(-.82,.2,.16,.75)},
  fan(x){for(let i=0;i<7;i++){x.save();x.translate(0,.75);x.rotate((i-3)*.33);x.beginPath();x.moveTo(-.03,0);x.lineTo(-.2,-1.45);x.quadraticCurveTo(0,-1.62,.2,-1.45);x.lineTo(.03,0);x.fill();x.restore()}x.beginPath();x.arc(0,.78,.12,0,7);x.fill()},
  feather(x){x.save();x.rotate(.6);x.beginPath();x.moveTo(0,1);x.quadraticCurveTo(-.62,.1,0,-1);x.quadraticCurveTo(.5,-.1,.06,.55);x.lineTo(0,1);x.fill();x.globalCompositeOperation='destination-out';x.lineWidth=.045;for(const k of[-.3,.05,.35]){x.beginPath();x.moveTo(0,k+.12);x.lineTo(-.4,k-.14);x.stroke()}x.restore()},
  shuriken(x){for(let i=0;i<4;i++){x.save();x.rotate(i*1.5708);x.beginPath();x.moveTo(0,-1);x.lineTo(.26,-.26);x.lineTo(0,0);x.lineTo(-.16,-.2);x.closePath();x.fill();x.restore()}x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(0,0,.12,0,7);x.fill();x.restore()},
  sword(x){x.save();x.rotate(.62);x.beginPath();x.moveTo(-.09,.45);x.lineTo(-.09,-.8);x.lineTo(.09,-1.05);x.lineTo(.09,.45);x.fill();x.fillRect(-.3,.45,.6,.1);x.fillRect(-.07,.58,.14,.45);x.restore()},
  blades(x){for(const s of[-1,1]){x.save();x.rotate(s*.7);x.beginPath();x.moveTo(-.08,.5);x.lineTo(-.08,-.8);x.lineTo(.08,-1);x.lineTo(.08,.5);x.fill();x.fillRect(-.24,.5,.48,.09);x.fillRect(-.06,.62,.12,.36);x.restore()}},
  hammer(x){x.save();x.rotate(.5);x.fillRect(-.09,-.35,.18,1.35);x.beginPath();x.moveTo(-.62,-.85);x.lineTo(.62,-.85);x.lineTo(.7,-.6);x.lineTo(.62,-.35);x.lineTo(-.62,-.35);x.lineTo(-.7,-.6);x.closePath();x.fill();x.restore()},
  mount(x){x.beginPath();x.moveTo(-1,.8);x.lineTo(-.35,-.35);x.lineTo(-.15,-.08);x.lineTo(.25,-.9);x.lineTo(1,.8);x.closePath();x.fill()},
  fist(x){x.beginPath();x.roundRect(-.6,-.55,1.2,.95,.2);x.fill();x.beginPath();x.roundRect(-.42,.44,.84,.5,.08);x.fill();x.save();x.globalCompositeOperation='destination-out';x.lineWidth=.06;for(const k of[-.3,0,.3]){x.beginPath();x.moveTo(k,-.55);x.lineTo(k,-.05);x.stroke()}x.beginPath();x.moveTo(-.6,0);x.lineTo(.2,0);x.stroke();x.restore()},
  drum(x){x.lineWidth=.14;x.beginPath();x.arc(0,0,.8,0,7);x.stroke();for(let i=0;i<3;i++){x.save();x.rotate(i*2.094);x.beginPath();x.arc(0,-.28,.24,0,7);x.fill();x.beginPath();x.moveTo(-.22,-.3);x.quadraticCurveTo(-.3,.12,.18,.2);x.quadraticCurveTo(-.02,0,.1,-.2);x.fill();x.restore()}},
  lantern(x){x.beginPath();x.ellipse(0,0,.62,.68,0,0,7);x.fill();x.fillRect(-.3,-.86,.6,.12);x.fillRect(-.3,.74,.6,.12);x.fillRect(-.03,-1,.06,.2);x.save();x.globalCompositeOperation='destination-out';x.lineWidth=.045;for(const k of[-.35,0,.35]){x.beginPath();x.moveTo(-.62,k);x.quadraticCurveTo(0,k+.12,.62,k);x.stroke()}x.restore()},
  sun(x){x.beginPath();x.arc(0,0,.46,0,7);x.fill();for(let i=0;i<12;i++){x.save();x.rotate(i*.5236);x.beginPath();x.moveTo(-.1,-.56);x.lineTo(0,i%2?-.8:-1);x.lineTo(.1,-.56);x.fill();x.restore()}},
  phoenix(x){for(const s of[-1,1]){x.save();x.scale(s,1);for(let i=0;i<4;i++){x.beginPath();x.moveTo(.05,.1);x.quadraticCurveTo(.5+i*.13,-.95+i*.28,1-i*.06,-.75+i*.36);x.quadraticCurveTo(.6,-.2+i*.16,.05,.3);x.fill()}x.beginPath();x.moveTo(0,.2);x.quadraticCurveTo(.3,.6,.34,1);x.quadraticCurveTo(.05,.8,0,.5);x.fill();x.restore()}x.beginPath();x.ellipse(0,.05,.13,.42,0,0,7);x.fill();x.beginPath();x.arc(0,-.48,.14,0,7);x.fill()},
  gem(x){x.beginPath();x.moveTo(0,-1);x.lineTo(.6,-.35);x.lineTo(.42,.6);x.lineTo(0,1);x.lineTo(-.42,.6);x.lineTo(-.6,-.35);x.closePath();x.fill();x.save();x.globalCompositeOperation='destination-out';x.lineWidth=.045;x.beginPath();x.moveTo(-.6,-.35);x.lineTo(0,-.15);x.lineTo(.6,-.35);x.moveTo(0,-.15);x.lineTo(0,1);x.stroke();x.restore()},
  wave(x){for(const k of[-.45,.05,.55]){x.beginPath();x.moveTo(-1,k+.2);for(let i=0;i<4;i++)x.quadraticCurveTo(-1+i*.5+.12,k-.38,-1+i*.5+.5,k+.2);for(let i=3;i>=0;i--)x.quadraticCurveTo(-1+i*.5+.18,k-.12,-1+i*.5,k+.32);x.fill()}},
  star(x){x.beginPath();for(let i=0;i<16;i++){const a=i*.3927,r=i%2?.26:i%4?.6:1;x.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}x.closePath();x.fill()},
  fang(x){for(const s of[-1,1]){x.save();x.scale(s,1);x.beginPath();x.moveTo(.06,-.6);x.quadraticCurveTo(.7,-1,.95,-.5);x.quadraticCurveTo(.8,.5,.35,1);x.quadraticCurveTo(.5,.1,.06,-.05);x.fill();x.restore()}},
  cloud(x){x.beginPath();x.arc(-.45,.1,.38,0,7);x.arc(.0,-.2,.5,0,7);x.arc(.5,.12,.36,0,7);x.rect(-.45,.1,.95,.38);x.fill();for(const k of[-.4,0,.4])x.fillRect(k-.04,.6,.08,.3)},
  eye(x){x.beginPath();x.moveTo(-1,0);x.quadraticCurveTo(0,-.95,1,0);x.quadraticCurveTo(0,.95,-1,0);x.fill();x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(0,0,.36,0,7);x.fill();x.restore();x.beginPath();x.ellipse(0,0,.1,.32,0,0,7);x.fill()},
  spear(x){x.save();x.rotate(.7);x.fillRect(-.05,-.4,.1,1.4);x.beginPath();x.moveTo(0,-1.1);x.lineTo(.24,-.55);x.lineTo(0,-.36);x.lineTo(-.24,-.55);x.closePath();x.fill();x.restore()},
  dots(x){for(let i=0;i<34;i++){const a=i*2.4,r=.16*Math.sqrt(i);x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r,.075-i*.0012,0,7);x.fill()}},
  compass(x){x.lineWidth=.1;x.beginPath();x.arc(0,0,.86,0,7);x.stroke();x.save();x.rotate(.5);for(const s of[0,3.1416]){x.save();x.rotate(s);x.beginPath();x.moveTo(0,-.74);x.lineTo(.18,0);x.lineTo(-.18,0);x.closePath();s?x.stroke():x.fill();x.restore()}x.restore()},
  magnet(x){x.lineWidth=.38;x.beginPath();x.arc(0,-.12,.56,Math.PI,0);x.stroke();for(const s of[-1,1]){x.fillRect(s*.56-.19,-.12,.38,.55);x.fillRect(s*.56-.19,.52,.38,.26)}},
  gear(x){x.beginPath();for(let i=0;i<40;i++){const a=i/40*6.2832,r=i%5<3?.95:.72;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(0,0,.34,0,7);x.fill();x.restore()},
  atom(x){x.lineWidth=.07;for(let i=0;i<3;i++){x.beginPath();x.ellipse(0,0,.95,.36,i*1.0472,0,7);x.stroke()}x.beginPath();x.arc(0,0,.2,0,7);x.fill()},
  hour(x){x.fillRect(-.6,-.98,1.2,.14);x.fillRect(-.6,.84,1.2,.14);x.beginPath();x.moveTo(-.5,-.8);x.lineTo(.5,-.8);x.quadraticCurveTo(.46,-.25,.06,0);x.quadraticCurveTo(.46,.25,.5,.8);x.lineTo(-.5,.8);x.quadraticCurveTo(-.46,.25,-.06,0);x.quadraticCurveTo(-.46,-.25,-.5,-.8);x.fill()},
  clock(x){x.lineWidth=.11;x.beginPath();x.arc(0,0,.84,0,7);x.stroke();x.lineCap='round';x.beginPath();x.moveTo(0,-.52);x.lineTo(0,0);x.lineTo(.36,.22);x.stroke();for(let i=0;i<12;i++){x.beginPath();x.arc(Math.sin(i*.5236)*.66,Math.cos(i*.5236)*.66,.035,0,7);x.fill()}},
  inf(x){x.lineWidth=.2;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(.35,-.7,1,-.55,.92,0);x.bezierCurveTo(1,.55,.35,.7,0,0);x.bezierCurveTo(-.35,-.7,-1,-.55,-.92,0);x.bezierCurveTo(-1,.55,-.35,.7,0,0);x.stroke()},
  bomb(x){x.beginPath();x.arc(-.08,.2,.68,0,7);x.fill();x.save();x.rotate(.6);x.fillRect(-.16,-.72,.32,.22);x.restore();x.lineWidth=.08;x.beginPath();x.moveTo(.42,-.5);x.quadraticCurveTo(.6,-.85,.85,-.7);x.stroke();x.beginPath();x.arc(.88,-.74,.12,0,7);x.fill()},
  bat(x){for(const s of[-1,1]){x.save();x.scale(s,1);x.beginPath();x.moveTo(0,-.1);x.quadraticCurveTo(.4,-.7,1,-.45);x.quadraticCurveTo(.92,.1,.8,.35);x.quadraticCurveTo(.66,.05,.5,.3);x.quadraticCurveTo(.34,.12,.2,.42);x.lineTo(0,.3);x.fill();x.beginPath();x.moveTo(.02,-.2);x.lineTo(.16,-.5);x.lineTo(.2,-.1);x.fill();x.restore()}},
  mask(x){x.beginPath();x.moveTo(-.7,-.7);x.quadraticCurveTo(0,-1,.7,-.7);x.quadraticCurveTo(.75,.4,0,1);x.quadraticCurveTo(-.75,.4,-.7,-.7);x.fill();for(const s of[-1,1]){x.beginPath();x.moveTo(s*.5,-.72);x.lineTo(s*.82,-1.05);x.lineTo(s*.7,-.5);x.fill()}x.save();x.globalCompositeOperation='destination-out';for(const s of[-1,1]){x.beginPath();x.ellipse(s*.3,-.18,.2,.09,s*.35,0,7);x.fill()}x.fillRect(-.24,.36,.48,.08);x.restore()},
  leaf(x){x.save();x.rotate(.7);x.beginPath();x.moveTo(0,-1);x.quadraticCurveTo(.8,-.1,0,.75);x.quadraticCurveTo(-.8,-.1,0,-1);x.fill();x.fillRect(-.035,.6,.07,.42);x.globalCompositeOperation='destination-out';x.lineWidth=.045;x.beginPath();x.moveTo(0,-.7);x.lineTo(0,.6);for(const k of[-.25,.1])for(const s of[-1,1]){x.moveTo(0,k+.18);x.lineTo(s*.32,k-.08)}x.stroke();x.restore()},
  kite(x){x.beginPath();x.moveTo(.1,-1);x.lineTo(.7,-.3);x.lineTo(-.05,.5);x.lineTo(-.6,-.45);x.closePath();x.fill();x.lineWidth=.06;x.beginPath();x.moveTo(-.05,.5);x.quadraticCurveTo(.3,.7,0,.85);x.quadraticCurveTo(-.2,.95,.05,1.05);x.stroke()},
  spiral(x){x.lineWidth=.13;x.lineCap='round';x.beginPath();for(let i=0;i<90;i++){const a=i*.17,r=.06+i*.0104;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.stroke()}};
 const em=(x,k,cx,cy,s,ink)=>{const n=Math.ceil(s*2.4),v=document.createElement('canvas'),m=x.getTransform().a||1;v.width=v.height=Math.max(8,Math.ceil(n*m));const y=v.getContext('2d');y.scale(m,m);y.translate(n/2,n/2);y.scale(s,s);y.fillStyle=y.strokeStyle=ink;E[k](y);x.drawImage(v,cx-n/2,cy-n/2,n,n)};
 const load=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
 const imgs={};
 const ready=Promise.all(CARDS.filter(c=>c.img).map(c=>load(c.img).then(i=>imgs[c.id]=i)));
 function frame(x,ink){x.strokeStyle=ink;x.lineWidth=5;x.strokeRect(24,24,W-48,H-48);x.lineWidth=2;x.strokeRect(38,38,W-76,H-76);for(const[a,b,p,q]of[[24,24,1,1],[W-24,24,-1,1],[24,H-24,1,-1],[W-24,H-24,-1,-1]]){x.save();x.translate(a,b);x.scale(p,q);x.lineWidth=4;x.beginPath();x.moveTo(14,92);x.quadraticCurveTo(24,24,92,14);x.stroke();x.beginPath();x.arc(46,46,13,0,7);x.stroke();x.beginPath();x.arc(46,46,4,0,7);x.fillStyle=ink;x.fill();x.restore()}}
 /* zemin deseni: ışın, altıgen, dalga, bulut kemeri, çapraz kafes */
 function zemin(x,k,ink){if(!k){for(let i=0;i<40;i++){x.beginPath();x.moveTo(W/2,H/2);const a=i/40*6.2832;x.lineTo(W/2+Math.cos(a)*600,H/2+Math.sin(a)*600);x.stroke()}return}
  if(k==1)for(let r=0;r<16;r++)for(let i=0;i<10;i++){const a=i*66+(r%2)*33,b=r*57;x.beginPath();for(let j=0;j<7;j++)x.lineTo(a+Math.cos(j*1.0472+.5236)*36,b+Math.sin(j*1.0472+.5236)*36);x.stroke()}
  if(k==2)for(let r=0;r<17;r++)for(let i=-1;i<9;i++)for(const q of[44,30,16]){x.beginPath();x.arc(i*88+(r%2)*44,r*56+30,q,Math.PI,0);x.stroke()}
  if(k==3)for(let i=0;i<22;i++){x.beginPath();x.arc(W/2,H/2,230+i*22,0,7);x.setLineDash([26+i*3,14]);x.stroke()}
  if(k==4)for(let i=-14;i<26;i++){x.beginPath();x.moveTo(i*46,0);x.lineTo(i*46+500,H);x.moveTo(i*46+W-500,0);x.lineTo(i*46-500+W-500,H);x.stroke()}x.setLineDash([])}
 function front(c,q=1){if(c.no)return KART100.ciz(c,q);const v=document.createElement('canvas');v.width=W*q;v.height=H*q;const x=v.getContext('2d');x.scale(q,q);const R=rng(c.id.length*31+c.r);
  x.fillStyle=c.bg;x.fillRect(0,0,W,H);
  if(c.img){if(imgs[c.id])x.drawImage(imgs[c.id],0,0,W,H);return v}
  if(c.dark){const g=x.createRadialGradient(W/2,H/2,20,W/2,H/2,430);g.addColorStop(0,c.ink+'66');g.addColorStop(.45,c.ink+'1c');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,W,H);
   x.strokeStyle=c.ink+'30';x.lineWidth=2;zemin(x,c.ds||0,c.ink);
   x.fillStyle=c.bg;x.beginPath();x.arc(W/2,H/2,205,0,7);x.fill();const g2=x.createRadialGradient(W/2,H/2,20,W/2,H/2,205);g2.addColorStop(0,c.ink+'55');g2.addColorStop(1,'#0000');x.fillStyle=g2;x.beginPath();x.arc(W/2,H/2,205,0,7);x.fill();
   x.strokeStyle=c.ink;x.lineWidth=4;x.beginPath();x.arc(W/2,H/2,205,0,7);x.stroke();x.lineWidth=1.5;x.beginPath();x.arc(W/2,H/2,220,0,7);x.stroke();
   for(let i=0;i<70;i++){x.fillStyle=c.ink+'88';x.beginPath();x.arc(50+R()*(W-100),50+R()*(H-100),R()*2.6,0,7);x.fill()}
   x.shadowColor=c.ink;x.shadowBlur=36;em(x,c.em,W/2,H/2,138,c.ink);x.shadowBlur=0;frame(x,c.ink);
   for(const[a,b,s]of[[W/2,130,30],[W/2,H-130,30]])em(x,c.em,a,b,s,c.ink)}
  else{for(let i=0;i<500;i++){x.fillStyle=`rgba(120,95,60,${R()*.035})`;x.beginPath();x.arc(R()*W,R()*H,R()*22,0,7);x.fill()}
   em(x,c.em,W/2,440,168,c.ink);x.save();x.translate(W/2,c.em=='heart'?420:c.em=='club'?455:450);x.strokeStyle=c.bg;x.lineWidth=3;for(let i=0;i<12;i++){x.rotate(Math.PI/6);x.beginPath();x.ellipse(0,-34,11,30,0,0,7);x.stroke()}x.beginPath();x.arc(0,0,72,0,7);x.stroke();x.fillStyle=c.bg;x.beginPath();x.arc(0,0,9,0,7);x.fill();x.restore();
   for(let k=0;k<2;k++){x.save();if(k){x.translate(W,H);x.rotate(Math.PI)}x.fillStyle=c.ink;x.font='700 104px Georgia,"Times New Roman",serif';x.textAlign='center';x.fillText('A',68,112);em(x,c.em,68,168,34,c.ink);x.restore()}}
  return v}
 function back(c){if(c.no)c={...c,dark:1,ink:RARE[c.r][1],bg:['#15171d','#07172e','#160828','#241304','#260407'][c.r]};const v=document.createElement('canvas');v.width=W;v.height=H;const x=v.getContext('2d'),ink=c.dark?c.ink:'#f3ede0',bg=c.dark?c.bg:'#8e1420';
  x.fillStyle=c.dark?c.bg:'#f3ede0';x.fillRect(0,0,W,H);x.fillStyle=bg;x.fillRect(34,34,562,812);x.save();x.beginPath();x.rect(50,50,530,780);x.clip();x.strokeStyle=ink;x.globalAlpha=c.dark?.55:1;x.lineWidth=2.4;
  for(let i=-24;i<48;i++){x.beginPath();x.moveTo(i*30,0);x.lineTo(i*30+880,880);x.stroke();x.beginPath();x.moveTo(i*30+100,0);x.lineTo(i*30-780,880);x.stroke()}
  x.globalAlpha=1;x.fillStyle=bg;x.beginPath();x.arc(315,440,190,0,7);x.fill();for(let r=86;r<190;r+=26)for(let i=0;i<24;i++){x.save();x.translate(315,440);x.rotate(i*Math.PI/12+(r%52?0:.13));x.beginPath();x.ellipse(0,-r,7,20,0,0,7);x.stroke();x.restore()}
  if(c.no)em(x,'spade',315,440,46,ink);else if(c.em)em(x,c.em,315,440,46,ink);else{x.beginPath();x.arc(315,440,40,0,7);x.fillStyle=ink;x.fill()}x.beginPath();x.arc(315,440,190,0,7);x.lineWidth=6;x.stroke();x.restore();x.strokeStyle=ink;x.lineWidth=5;x.strokeRect(50,50,530,780);return v}
 const get=(id,s)=>cache[id+s]||(Object.keys(cache).length>12&&delete cache[Object.keys(cache)[0]],cache[id+s]=(s=='b'?back:front)(CARDS.find(c=>c.id==id)));
 const kc={};const thumb=(id,w=100)=>{const c=CARDS.find(k=>k.id==id),s=kc[id]||(kc[id]=front(c,w*2/W)),v=document.createElement('canvas');v.width=s.width;v.height=s.height;v.getContext('2d').drawImage(s,0,0);return v};
 /* kart tarzı: ön yüz (arka=1 ise arka yüz) */
 const tk={};let ejImg=null;load('assets/ejder.webp').then(i=>ejImg=i);
 function tarz(id,arka=0,parca){const key=id+arka+(parca||'');if(tk[key])return tk[key];const t=TARZ.find(q=>q.id==id),v=document.createElement('canvas');v.width=W;v.height=H;const x=v.getContext('2d'),R=rng(id.length*97+id.charCodeAt(2)),hep=!parca;
  const rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
  if(hep){x.save();rr(0,0,W,H,34);x.clip();let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,t.bg);g.addColorStop(.5,'#050409');g.addColorStop(1,t.bg);x.fillStyle=g;x.fillRect(0,0,W,H);g=x.createRadialGradient(W/2,H*.46,10,W/2,H*.46,460);g.addColorStop(0,t.ink+'88');g.addColorStop(.35,t.ink2+'77');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,W,H);
   x.globalCompositeOperation='lighter';if(arka){x.strokeStyle=t.ink+'3a';x.lineWidth=2.5;for(let i=-14;i<26;i++){x.beginPath();x.moveTo(i*46,0);x.lineTo(i*46+520,H);x.moveTo(i*46+W-520,0);x.lineTo(i*46-520+W-520,H);x.stroke()}}
   else for(let i=0;i<46;i++){const a=R()*6.28,r0=120+R()*120,r1=r0+90+R()*330;x.strokeStyle=t.ink+(i%3?'20':'44');x.lineWidth=1+R()*5;x.beginPath();x.arc(W/2,H*.46,r0+i*6,a,a+.3+R()*1.1);x.stroke();if(i%2){x.beginPath();x.moveTo(W/2+Math.cos(a)*r0,H*.46+Math.sin(a)*r0);x.lineTo(W/2+Math.cos(a+.06)*r1,H*.46+Math.sin(a+.06)*r1);x.stroke()}}
   for(let i=0;i<120;i++){x.fillStyle=t.ink+['55','99','ee'][i%3];x.beginPath();x.arc(R()*W,R()*H,R()*R()*4.5,0,7);x.fill()}x.globalCompositeOperation='source-over';x.restore()}
  if(hep||parca=='ikon'){x.save();x.shadowColor=t.ink;x.shadowBlur=50;const cy=H*.46;if(t.img&&ejImg&&!arka){const c=document.createElement('canvas');c.width=ejImg.width;c.height=ejImg.height;const y=c.getContext('2d');y.drawImage(ejImg,0,0);const p=y.getImageData(0,0,c.width,c.height);for(let i=0;i<p.data.length;i+=4){const l=p.data[i];p.data[i]=255;p.data[i+1]=150+l*.36;p.data[i+2]=40+l*.3;p.data[i+3]=l}y.putImageData(p,0,0);x.translate(W/2,cy);x.rotate(-1.5708*0);const s=1.42;x.drawImage(c,-c.width*s/2,-c.height*s/2,c.width*s,c.height*s);x.drawImage(c,-c.width*s/2,-c.height*s/2,c.width*s,c.height*s)}
   else{const g=x.createLinearGradient(0,cy-190,0,cy+190);const k=t.em||'crown';em(x,k,W/2,cy+7,arka?92:178,t.ink2);x.shadowBlur=0;const c=document.createElement('canvas');c.width=c.height=480;const y=c.getContext('2d');em(y,k,240,240,arka?92:178,t.ink);y.globalCompositeOperation='source-atop';const q=y.createLinearGradient(120,60,340,430);q.addColorStop(0,'#ffffffcc');q.addColorStop(.32,t.ink+'00');q.addColorStop(.62,t.ink2+'55');q.addColorStop(1,t.ink2+'ee');y.fillStyle=q;y.fillRect(0,0,480,480);x.drawImage(c,W/2-240,cy-240)}x.restore();
   if(arka){x.strokeStyle=t.ink;x.lineWidth=6;x.beginPath();x.arc(W/2,cy,158,0,7);x.stroke();x.lineWidth=2;x.beginPath();x.arc(W/2,cy,176,0,7);x.stroke()}}
  if(hep||parca=='cerceve')cerceve(x,t.ink,t.ink2,t.r);
  return tk[key]=v}
 /* nadirlik çerçevesi: köşe süsleri nadirlikle artar */
 function cerceve(x,ink,ink2,r){x.save();x.shadowColor=ink;x.shadowBlur=26;const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fff');g.addColorStop(.18,ink);g.addColorStop(.5,ink2);g.addColorStop(.82,ink);g.addColorStop(1,'#fff');x.strokeStyle=g;x.lineWidth=15;x.beginPath();x.roundRect(16,16,W-32,H-32,26);x.stroke();x.shadowBlur=0;x.lineWidth=3;x.beginPath();x.roundRect(36,36,W-72,H-72,14);x.stroke();if(r>1){x.lineWidth=2;x.beginPath();x.roundRect(46,46,W-92,H-92,10);x.stroke()}
  x.fillStyle=g;for(const[a,b,p,q]of[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]]){x.save();x.translate(a,b);x.scale(p,q);x.beginPath();x.moveTo(12,12);x.lineTo(118+r*8,12);x.quadraticCurveTo(60,30,54,54);x.quadraticCurveTo(30,60,12,118+r*8);x.closePath();x.fill();if(r>0){x.lineWidth=5;x.beginPath();x.moveTo(60,128+r*12);x.quadraticCurveTo(62,62,128+r*12,60);x.stroke()}if(r>2){x.beginPath();x.arc(82,82,11,0,7);x.fill();x.lineWidth=4;x.beginPath();x.arc(82,82,20,0,7);x.stroke()}x.restore()}
  if(r>1)for(const y of[18,H-18]){x.save();x.translate(W/2,y);x.scale(1,y<99?1:-1);x.beginPath();x.moveTo(-70,-8);x.lineTo(-30,22);x.lineTo(0,r>3?52:36);x.lineTo(30,22);x.lineTo(70,-8);x.closePath();x.fill();x.fillStyle=ink2;x.beginPath();x.moveTo(0,4);x.lineTo(11,17);x.lineTo(0,30);x.lineTo(-11,17);x.closePath();x.fill();x.restore();x.fillStyle=g}x.restore()}
 return{ready,get,thumb,E,imgs,tarz,cerceve,em};
})();
