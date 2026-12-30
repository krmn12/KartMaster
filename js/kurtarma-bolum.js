/* ---------- KURTARMA BÖLÜMLERİ: 50 elle düzenlenmiş bulmaca ----------
   Görev sırası değişmedi: 1 doyur, 2 insanı kurtar, 3 düğme ve kapı, 4 hayvanı kurtar, 5 zincirleme (beşte bir döner).
   par: çözücünün (test/kurtarma_coz.js) bulduğu en az kart; üç yıldız bu sayıdır. */
const KURTB=(()=>{const g=1,ip=(x,y,L,yuk,o)=>({t:'ip',x,y,L,yuk,...o}),zn=(x,y,L,yuk,o)=>ip(x,y,L,yuk,{s:2,...o}),dg=(x,y,sg,o)=>({t:'dugme',x,y,sg,...o}),pl=(x,y,sg,o)=>({t:'plaka',x,y,w:44,sg,...o}),al=(x,y,sg,o)=>({t:'altin',x,y,sg,...o}),kl=(x,y,o)=>({t:'kilit',x,y,gor:1,...o}),
 dv=(x,y,w,h,m,o)=>({t:'duvar',x,y,w,h,m,...o}),gc=(x,y,w,h,kap,dx,dy)=>({t:'gecit',x,y,w,h,kap,dx,dy}),bz=(x,y,w,h,o)=>({t:'buz',x,y,w,h,m:'buz',...o}),kz=(x,y,w,h,o)=>({t:'kasa',x,y,w,h,m:'ahsap',...o}),vr=(x,y,o)=>({t:'varil',x,y,...o}),tp=(x,y,r=22)=>({t:'tampon',x,y,r}),pv=(x,y,w,h,fx,fy,kap)=>({t:'pervane',x,y,w,h,fx,fy,kap}),ck=(x,y,R,k,T,ph)=>({t:'cark',x,y,R,k,T,ph});
 const A='ahsap',T='tas',M='metal',agi='agirlik',san='sandik',yem='yem',fen='fener',var_='varil',G={gor:1};
 const ORT=[[6,'Gizemli Orman'],[12,'Terk Edilmiş Köy'],[18,'Nehir Kenarı'],[24,'Taş Zindan'],[30,'Eski Fabrika'],[37,'Karlı Bölge'],[43,'Gizemli Tapınak'],[50,'Karanlık Kale']];
 const B=[
 /* ---- orman ---- */
 ['İlk Lokma','Parmağını karttan ipe doğru sürükle, bırak',ip(200,90,120,yem)],
 ['İki Halat','İki ipi tek çizgiyle kesebilirsin',ip(120,110,110,agi,G),ip(280,110,110,agi,G)],
 ['Kütük Köprü','Kütüğün yanından dolaştırarak çiz',dg(200,170,null,G),dv(120,270,160,18,A)],
 ['Ağaç Ev','',ip(90,80,120,san,G),dg(310,170,null,G),dv(230,230,150,16,A),dv(150,80,16,130,A)],
 ['Düşen Ağırlık','Ağırlık plakaya düşünce kilit açılır',ip(200,70,90,agi),pl(200,320,null,G),dv(140,320,120,18,A)],
 ['Kapalı Kapak','Önce kapağı aç, sonra ipi kes',ip(130,80,90,yem),gc(80,300,100,14,'a',-100,0),dv(180,300,16,60,A),dg(320,150,'a'),dv(270,200,110,14,A)],
 /* ---- köy ---- */
 ['Kuyu Halatları','',ip(80,90,90,san,G),ip(200,60,150,agi,G),ip(320,90,90,san,G),dv(120,60,14,110,A),dv(266,60,14,110,A)],
 ['Değirmen','Pervanenin arasından geçir',dg(200,110,null,G),ck(200,240,62,1,4.2),dv(60,165,70,14,A),dv(270,165,70,14,A),dv(116,60,14,119,A),dv(270,60,14,119,A)],
 ['Demir Zincir','Zinciri Nadir kart keser',zn(110,80,130,agi,G),dg(310,130,null,G),dv(215,175,165,14,A)],
 ['Ahır Kapısı','Ağırlık plakaya, plaka kapağa',ip(90,70,100,agi),pl(90,330,'a'),dv(50,330,90,16,A),gc(230,140,14,110,'a',0,-115),dv(230,250,160,14,A),dv(230,126,160,14,A),dg(320,195,null,G)],
 ['Saman Balyası','Ağırlık sandığı kırar, yem düşer',ip(200,150,60,yem),kz(150,290,100,34),ip(300,60,60,agi),dv(60,290,90,16,A),dv(250,290,90,16,A),ip(200,60,50,agi)],
 ['Gözcü Kulesi','',ip(70,70,170,san,G),dg(330,110,null,G,),dv(110,130,120,14,A,{mx:55,T:4}),dv(230,215,120,14,A,{mx:-55,T:4}),ip(200,60,60,san,G)],
 /* ---- nehir ---- */
 ['Sal','Hareketli sal geçince at',dg(110,120,null,G),dg(290,120,null,G),dv(140,220,120,16,A,{mx:110,T:4.4})],
 ['Balıkçı İskelesi','',ip(110,70,100,agi,G),zn(290,70,100,san,G),dv(192,60,16,190,A),dv(60,240,80,14,A),dv(260,240,80,14,A)],
 ['Şelale Mekanizması','Ağırlık seker, plakaya iner',ip(130,70,110,agi),tp(108,310,30),dv(195,345,165,14,T),pl(270,345,null,{gor:1,w:110}),dv(346,200,14,145,T)],
 ['Sürüklenen Yem','',ip(320,80,80,yem),gc(270,290,100,14,'a',100,0),dv(150,250,120,14,A),dg(90,140,'a'),dv(130,90,14,160,A)],
 ['Rüzgârlı Geçit','Rüzgâr kartı yana iter, payını bırak',ip(120,90,100,san,G),ip(290,90,100,san,G),pv(40,230,320,110,520,0),dv(190,60,14,130,A),kl(238,486)],
 ['Üçlü Kapı','',dg(80,120,'a'),gc(170,150,14,110,'a',0,-110),dv(170,136,220,14,T),dv(170,260,220,14,T),dg(270,205,null,G),dv(40,190,90,14,A)],
 /* ---- zindan ---- */
 ['Gardiyanın Zinciri','',zn(100,70,150,agi,G),zn(300,70,150,agi,G),ck(200,190,70,2,5),kl(238,486)],
 ['Barut Fıçısı','Fıçıya vur: patlama ipleri koparır',vr(200,263),dv(150,280,100,14,T),ip(140,90,130,agi,G),ip(260,90,130,agi,G),dv(90,90,14,150,T),dv(296,90,14,150,T)],
 ['Aç Tutsak','',ip(90,80,90,yem),gc(40,280,100,14,'a',-110,0),dv(140,190,14,150,T),gc(154,230,90,14,'b',100,0),dg(200,150,'a'),dg(330,150,'b'),dv(270,200,120,14,T)],
 ['İki Hücre','',zn(80,70,110,agi,G),dg(200,110,null,G),ip(320,70,110,san,G),dv(130,60,14,170,T),dv(256,60,14,170,T),dv(150,200,100,14,T,{mx:0,my:40,T:3.4})],
 ['Süreli Kapı','Kapı kısa süre açık kalır',dg(70,150,'a',{sure:3.2}),gc(230,140,14,120,'a',0,-120),dv(230,126,160,14,T),dv(230,260,160,14,T),dg(320,200,null,G)],
 ['Zindan Kilidi','',kl(238,486,{kap:'a'}),gc(150,410,100,14,'a',-120,0),dg(320,140,'a'),dv(260,190,130,14,T),ip(80,80,130,agi,G),dv(120,120,14,110,T,{my:50,T:3})],
 /* ---- fabrika ---- */
 ['Montaj Bandı','',ip(80,70,100,agi),pl(80,300,'a'),dv(40,300,90,14,M),gc(170,250,14,95,'a',0,95),gc(214,245,92,14,'a',88,0),ip(260,80,80,agi),pl(260,330,null,G),dv(184,330,170,14,M),dv(340,180,14,150,M),dv(184,236,60,14,M)],
 ['Yem Bandı','',ip(200,60,60,yem),dv(150,430,100,14,M,{mx:95,T:4.6}),gc(134,300,132,14,'a',150,0),dg(60,130,'a'),dv(120,180,14,134,M),dv(266,180,14,120,M),dv(30,190,60,14,M)],
 ['Altın Çark','Altın mekanizmayı Efsanevi kart açar',al(200,120,null,G),ck(200,290,50,1,4),dv(120,70,14,110,M),dv(266,70,14,110,M),ip(70,80,130,san,G),ip(330,80,130,san,G)],
 ['Fan Tüneli','Düğme fanı durdurur',pv(230,90,150,250,0,900,'a'),dg(80,130,'a'),dg(310,120,null,G),dv(215,80,14,150,M),zn(130,60,100,agi,G)],
 ['Presin Altı','',dg(200,130,'a'),kl(238,486,{kap:'a'}),dv(100,240,90,16,M,{my:70,T:2.8}),dv(210,240,90,16,M,{my:-70,T:2.8}),dv(140,170,120,14,M,{mx:50,T:3.6}),ip(60,70,140,san,G),zn(340,70,140,san,G)],
 ['Zincirleme Hat','Bir ağırlık bütün hattı başlatır',ip(70,60,70,agi),pl(70,230,'a'),dv(30,230,80,14,M),gc(130,290,100,14,'a',-110,0),ip(180,120,90,agi),pl(180,400,'b'),dv(130,400,100,14,M),dv(236,300,14,110,M),gc(270,130,14,120,'b',0,-120),dv(270,250,120,14,M),dv(270,116,120,14,M),dg(335,190,null,G)],
 /* ---- kar ---- */
 ['Buz Duvarı','Buzu bir kart kırar',ip(200,80,90,yem),bz(150,290,100,26),dv(60,290,90,26,T),dv(250,290,90,26,T)],
 ['Donmuş Halat','',ip(100,70,140,san,G),bz(50,240,110,20),zn(290,70,140,agi,G),dv(180,80,14,190,T),bz(240,280,110,20),kl(238,486)],
 ['Çığ','Ağırlık buzları sırayla kırar',ip(200,60,60,agi),bz(140,220,120,18),bz(150,300,100,18),pl(200,395,null,G),dv(140,395,120,14,T),dv(126,200,14,200,T),dv(260,200,14,200,T),zn(60,80,120,san,G)],
 ['Tipi','',pv(0,140,400,90,-620,0),pv(0,270,400,90,620,0),dg(90,90,null,G),dg(310,90,null,G),dv(170,60,60,14,T)],
 ['Buz Sarkıtı','',ip(90,60,80,agi),bz(40,220,100,18),pl(90,330,'a'),dv(40,330,100,14,T),gc(240,150,14,110,'a',0,110),dv(240,136,150,14,T),dv(254,260,136,14,T),dg(330,200,null,G),dv(150,120,14,150,T,{my:40,T:3})],
 ['Kızak Yolu','',ip(110,70,80,yem),dv(60,250,100,14,A,{mx:60,T:3.6}),bz(240,330,110,20),dv(170,330,70,20,T),dv(30,330,70,20,T),dg(320,130,null,G),dv(270,180,100,14,T)],
 ['Fener Işığı','Fener düşünce fıçıyı ateşler',ip(200,60,100,fen),vr(200,323),dv(150,340,100,14,T),zn(120,170,110,agi,G),zn(280,170,110,agi,G),dv(60,120,90,14,T),dv(250,120,90,14,T),kl(238,486)],
 /* ---- tapınak ---- */
 ['Güneş Kapısı','',al(200,110,'a'),gc(120,260,160,16,'c',-200,0),dg(60,170,'c'),dv(104,96,14,180,T),dv(282,96,14,180,T),dg(340,170,'b'),gc(118,170,164,14,'b',200,0),kl(238,486,{kap:'a'})],
 ['Taş Terazi','',ip(80,60,90,agi),pl(80,310,'a'),dv(40,310,80,14,T),ip(320,60,90,agi),pl(320,310,'b'),dv(280,310,80,14,T),gc(140,200,120,16,['a','b'],0,-150),dv(126,120,14,150,T),dv(260,120,14,150,T),dv(126,106,148,14,T),dg(200,160,null,G)],
 ['Sessiz Heykel','',dg(60,120,'a',{sure:3.4}),dg(340,120,'b',{sure:3.4}),gc(150,220,100,14,['a','b'],-140,0),dv(136,110,14,124,T),dv(250,110,14,124,T),dg(200,150,null,G),dv(150,96,100,14,T)],
 ['Kutsal Meyve','',zn(200,60,70,yem),gc(150,210,100,14,'a',-120,0),gc(150,320,100,14,'b',120,0),dg(60,170,'a'),dg(340,170,'b'),dv(100,120,14,130,T,{my:45,T:3.2}),dv(286,120,14,130,T,{my:-45,T:3.2})],
 ['Yankı Odası','Tampona sektirerek dene',tp(60,120,26),tp(340,120,26),dg(200,90,null,G),dv(110,150,180,16,T),dv(94,60,14,60,T),dv(292,60,14,60,T),ip(200,166,80,san,G),kl(238,486)],
 ['Tapınak Muhafızı','',ck(200,235,72,2,6),dv(118,70,14,100,T),dv(268,70,14,100,T),al(200,110,null,G),zn(60,60,150,agi,G),zn(340,60,150,agi,G)],
 /* ---- kale ---- */
 ['Sur Kapısı','',ip(100,60,100,agi),pl(100,300,'a'),dv(60,300,80,14,T),gc(200,150,14,130,'a',0,-130),dv(200,136,190,14,T),dv(200,280,190,14,T),dg(270,210,'b',{}),gc(310,150,14,130,'b',0,130),dg(355,210,null,G),dv(40,190,40,14,T,{mx:0,my:30,T:3})],
 ['Mancınık Barutu','',vr(80,253),dv(40,270,80,14,T),kz(130,200,40,80),dv(130,186,140,14,T),dv(130,280,140,14,T),dg(210,235,'a'),kl(238,486,{kap:'a'}),gc(270,200,14,80,'a',0,80),ip(330,70,120,agi,G),dv(286,150,14,60,T),ip(80,60,120,san,G)],
 ['Son Yem','',zn(80,60,70,yem),gc(6,190,124,14,'a',-126,0),bz(6,280,124,18),dv(130,150,14,170,T),dg(330,100,'a'),ck(250,200,75,2,4.4),dv(290,140,90,14,T)],
 ['Kraliyet Zindanı','',kl(238,462),kl(238,508,{kap:'a'}),dg(200,110,'a'),dv(120,170,160,14,T,{mx:60,T:3.2}),zn(60,60,170,agi,G),zn(340,60,170,agi,G),ck(200,280,60,1,2.6),dv(96,60,14,130,T),dv(290,60,14,130,T)],
 ['Gece Saati','Düğmeler kısa süre çalışır',dg(50,120,'a',{sure:5}),gc(110,60,14,200,'a',0,215),dg(180,120,'b',{sure:5}),gc(240,60,14,200,'b',0,215),dg(330,120,null,G),dv(110,260,280,14,T),dv(110,46,280,14,T)],
 ['Yıkım Zinciri','Tek kıvılcım yeter',ip(200,50,60,fen),vr(200,203),dv(160,220,80,14,T),ip(120,70,120,agi),pl(120,330,'a'),dv(80,330,80,14,T),ip(280,70,120,agi),pl(280,330,'b'),dv(240,330,80,14,T),kl(238,462,{kap:'a'}),kl(238,508,{kap:'b'}),dv(80,60,14,130,T),dv(306,60,14,130,T)],
 ['Kartmaster','Bütün öğrendiklerini kullan',al(200,90,'a'),gc(130,140,140,14,'a',-150,0),dv(116,70,14,150,T),dv(270,70,14,150,T),dg(200,190,'b'),ck(200,300,85,2,5),zn(50,60,150,agi,G),zn(350,60,150,agi,G),kl(238,486,{kap:'b'})]];
 const PAR=[1,1,1,2,1,2,1,1,1,2,1,1,2,1,1,2,2,2,1,1,1,2,2,2,1,2,2,2,2,2,2,2,1,2,2,2,2,2,2,3,2,2,2,3,2,2,3,3,3,4];
 function bolum(n){const q=B[n-1],o=ORT.findIndex(a=>n<=a[0]),tur=(n-1)%5;return{n,ad:q[0],ipucu:q[1],E:q.slice(2),ort:o,yer:ORT[o][1],tur,dost:tur==1?8:n%8,par:PAR[n-1]||1}}
 return{bolum,PAR,ORT,SAY:B.length,ayar(p){PAR.length=0;PAR.push(...p)}}})();
if(typeof module!='undefined')module.exports=KURTB;
