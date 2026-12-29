/* ---------- ZORLUK: 300 bölümün mesafe, hareket, engel, rüzgâr ve nişan hassasiyeti ----------
   Bölüm düzenekleri bolumler.js'de kalır; buradaki kurallar onlara eklenir. Çizimden bağımsızdır.
   mes: oyuncunun düzeneğe uzaklığı (m) · salla: nişan titremesi (radyan) · dag: hızlı atışın dağılması (radyan)
   ong: hareketli hedefte otomatik öngörü (1 tam, 0 hiç) · ruz: yatay rüzgâr ivmesi (m/s²) · kuc: hedef ve kule boyu çarpanı
   KADEME: her 10 bölüm bir basamaktır (0..29). Mesafe, titreme, hedef boyu ve engel hızı basamakla birlikte sürekli artar, hiç geri gitmez.
   Bandlar yalnızca yeni kuralların başladığı yerlerdir (uzak atış, hareketli hedef, rüzgâr, sütun). */
const BANT=[{a:1,b:10,ad:'Yakın'},{a:11,b:30,ad:'Orta'},{a:31,b:60,ad:'Uzak'},{a:61,b:100,ad:'Hareketli'},{a:101,b:200,ad:'Hassas'},{a:201,b:300,ad:'Çok uzak'}];
const KADEME=n=>(n-1)/10|0;
const bant=n=>BANT.find(b=>n>=b.a&&n<=b.b);
/* çok uzaktan atışta kartın hedefe varış süresi: sürükleme dahil */
const ucusSn=(D,v)=>(Math.exp(.012*D)-1)/(.012*v*.94);
(()=>{
 /* otomatik oyuncunun az kazandığı bölümler: 1 ek hedef sabit ve daha büyük, 2 ek ve rüzgâr yok, bandın en yakın mesafesi */
 const YUM={69:3,75:2,98:2,114:4,126:4,134:4,135:2,138:2,140:1,181:3,182:3,200:2,204:2,213:2,215:2,221:1,226:3,229:1,236:2,247:3,249:3,253:1,269:2,275:4,284:2,291:1,293:4,298:3};
 const HAREKETLI=/ [xyzord],/,TEK={h:'x',k:'c',p:'p'};
 for(const L of BOLUM){
  const n=L.n,B=bant(n),t=(n-B.a)/(B.b-B.a),R=rng(n*97+13),yon=R()<.5?-1:1;L.bant=BANT.indexOf(B);
  /* mesafe bant içinde artar, her bölümde biraz oynar: ardışık bölümler aynı uzaklıkta olmaz */
  const k=KADEME(n),q=k/29,i=(n-1)%10;L.kad=k;L.kuc=HAREKETLI.test(L.pad||'')?1:+mix(1,.80,q).toFixed(3);/* hareketli platformda boy değişmez: denge bozulmasın */
  L.mes=+(5+14.3*Math.pow(q,.92)+i*.045+(n%3-1)*.06*(k?1:0)).toFixed(2);L.salla=k?.0007+.0029*q:0;L.dag=k<3?0:.003+.006*q;L.ong=k<6?1:+mix(.8,.3,(k-6)/23).toFixed(2);L.ruz=0;L.ek=[];
  if(YUM[n]>1){if(YUM[n]>2)L.mes=+(L.mes*(YUM[n]>3?.82:.92)).toFixed(2);L.kuc=Math.min(1,L.kuc+.1);L.salla*=.6;L.dag*=.5;L.pad=L.pad&&L.pad.replace(/ r,([\d.]+),(-?[\d.]+)/g,(m,a,w)=>` r,${a},${(w*.55).toFixed(2)}`).replace(/ ([xyz]),([\d.]+),([\d.]+)/g,(m,k,a,T)=>` ${k},${a},${(T*1.35).toFixed(2)}`)}
  const yu=YUM[n]||0,har=HAREKETLI.test(L.pad||''),cok=(L.pad||'').split(';').length,dolu=/asili|gulle|miknatis|kopru|cark/.test(L.p);
  /* ek hedef: ana düzenekten ayrı kaide üstünde, yakın ya da uzak, sabit ya da hareketli ve küçük */
  const ek=(x,y,z,s,mv)=>{const c=TEK[L.g];if(!c||yu>1)return false;if(L.bant>3)s=Math.max(s,z<0?.22:.19);if(yu){mv='';s=+(s+.05).toFixed(2)}L.pad=(L.pad||'2,.8')+`;${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)},.36,.36${mv?' '+mv:''}`;L.p+=`;&${L.pad.split(';').length-1} %${s} ${c}`;L.ek.push(mv?'hareketli':z>0?'yakın':'uzak');return true};
  const kalkan=(x,y,w,h,amp,T)=>{if(yu>1)return;L.p+=`;!kalkan ${x} ${y} ${w} ${h} ${amp} ${T}`;L.ek.push('kalkan')};
  const sutun=(x,z,h)=>{if(yu>1)return;L.p+=`;!engel ${x} ${z} ${h}`;L.ek.push('sütun')};
  if(cok<3||!har)switch(L.bant){
   case 1:if(n%5==2)ek(yon*(.80+R()*.15),.06+R()*.25,-1.0-R()*.4,.20);break;                 /* ilk çapraz düzen: biri önde, biri arkada yanda */
   case 2:if(n%2)ek(yon*(.95+R()*.2),.10+R()*.5,-1.9-R()*.5,.16);break;                       /* uzakta küçük hedef */
   case 3:if(!har){if(!ek(yon*.25,.95+R()*.35,-1.5,.18,`x,${(.55+R()*.3).toFixed(2)},${(5.2-t*1.4).toFixed(1)}`)&&!dolu)kalkan(0,.42,.42,.5,.55,4)}break;
   case 4:if(n%3==0)ek(yon*1.15,.05+R()*.35,2.0,.17);else if(n%3==1)ek(-yon*(1.0+R()*.2),.25+R()*.6,-2.2,.16,n%2?`y,.30,${(4.6-t).toFixed(1)}`:'');if(n%4==2&&!dolu&&!/kalkan/.test(L.p))kalkan(yon*.2,.45,.36,.46,.5,4.2);break;
   case 5:if(n%2)ek(yon*(1.05+R()*.2),.15+R()*.6,n%4==1?-2.3:2.0,.15,n%4==1?`x,.45,${(4.2-t*.8).toFixed(1)}`:`y,.28,3.8`);if(n%3==0)sutun(-yon*(.20+R()*.12),2.4,1.75);else if(n%3==1&&!dolu&&!/kalkan/.test(L.p))kalkan(-yon*.15,.5,.38,.5,.55,3.6);break}
  /* rüzgâr: hedefte 12-38 cm kayma yapacak kadar */
  if(L.bant>3&&yu<2&&(n%5==1||n%5==3||L.bant==5&&n%5==4)){const T=ucusSn(L.mes,17),k=mix(.08,.22,(n-101)/199)*(.8+R()*.4);L.ruz=+(yon*2*k/(T*T)).toFixed(3);L.kay=yon*k}
  /* zorluk yazısı basamaktan gelir: hiçbir zaman geri düşmez */
  L.zor=k<3?0:k<9?1:k<16?2:k<23?3:4;
 }})();
/* SINIR2: otomatik oyuncunun yeni mesafelerdeki denemelerinden: kart hakkı, az kart yıldızı, süre yıldızı (sn), süre sınırı (0: yok) */
'5,1,10,0 8,3,20,0 8,3,20,0 9,3,20,0 6,2,15,0 6,2,15,0 5,1,10,40 9,3,20,0 6,2,15,0 10,4,25,0 8,3,20,0 6,2,15,0 6,2,15,0 5,1,10,0 8,3,20,0 16,7,35,0 10,4,25,50 6,2,15,0 5,1,10,0 6,2,15,0 5,1,10,0 5,1,15,0 9,3,20,0 9,3,20,0 9,3,25,0 8,3,20,0 6,2,20,40 8,3,20,0 5,1,10,0 5,1,10,0 10,4,30,0 13,5,40,0 7,2,20,0 13,5,35,0 6,1,15,0 13,5,35,0 9,3,25,50 11,4,35,0 7,2,20,0 10,3,25,0 7,2,20,0 10,3,25,0 7,2,20,0 7,2,20,0 7,2,20,0 9,3,25,0 9,3,25,50 7,2,20,0 11,4,30,0 10,3,25,0 9,3,25,0 13,5,40,0 9,3,20,0 10,3,25,0 7,2,20,0 7,2,20,0 9,3,25,50 7,2,20,0 15,6,40,0 7,2,25,0 13,5,30,0 14,5,30,0 15,6,35,0 10,3,25,0 13,5,35,0 15,6,40,0 11,4,30,60 9,3,25,0 10,3,25,0 6,1,15,0 17,7,40,0 15,6,45,0 14,5,35,0 18,8,45,0 13,5,30,0 10,3,25,0 11,4,25,50 13,5,30,0 17,7,40,0 15,6,35,0 7,2,15,0 13,5,30,0 15,6,35,0 20,10,50,0 15,6,40,0 18,7,40,0 15,6,35,70 11,4,30,0 14,5,30,0 13,5,30,0 20,10,50,0 17,7,40,0 13,5,30,0 15,6,35,0 18,7,40,0 11,4,30,0 13,5,30,60 14,5,30,0 15,6,35,0 20,9,45,0 10,3,25,0 10,4,25,0 20,10,100,0 17,7,60,0 14,6,40,0 13,5,35,0 11,4,30,60 13,5,35,0 15,6,35,0 7,2,15,0 13,5,35,0 7,2,20,0 7,2,20,0 20,9,50,0 19,8,60,0 11,4,30,0 19,8,85,170 18,7,45,0 11,4,30,0 13,5,35,0 11,4,25,0 14,5,30,0 10,3,25,0 13,5,30,0 10,3,20,0 20,8,50,0 15,6,35,70 15,6,45,0 9,3,20,0 11,4,25,0 7,2,15,0 6,1,15,0 20,10,55,0 20,15,70,0 17,7,45,0 6,1,15,0 9,3,20,40 9,3,20,0 14,5,30,0 7,2,20,0 9,3,25,0 6,1,15,0 7,2,20,0 10,4,30,0 17,7,50,0 9,3,25,0 7,2,25,50 9,3,25,0 6,1,15,0 11,4,35,0 14,5,35,0 7,2,20,0 13,5,35,0 10,3,25,0 6,1,15,0 9,3,25,0 18,7,50,100 9,3,25,0 9,3,20,0 7,2,20,0 14,5,35,0 20,10,60,0 20,7,50,0 10,3,30,0 13,5,40,0 9,3,35,0 7,2,20,40 14,5,45,0 7,2,25,0 11,4,30,0 9,3,30,0 9,3,25,0 9,3,35,0 7,2,20,40 13,5,30,0 9,3,25,0 9,3,30,60 13,5,40,0 20,10,65,0 9,3,30,0 17,7,45,0 20,10,60,0 9,3,25,0 13,4,30,0 13,5,35,0 9,3,25,0 15,6,40,80 7,2,25,0 11,4,30,0 7,2,20,0 11,4,25,0 9,3,25,0 11,4,35,0 7,2,20,40 18,7,45,0 9,3,25,0 13,5,30,60 15,7,45,0 7,2,20,0 14,5,45,0 14,5,30,0 20,10,50,0 14,5,30,0 20,7,40,0 10,3,25,0 15,6,35,0 18,7,40,80 19,8,55,0 13,5,30,0 15,6,40,0 20,10,50,0 9,3,25,0 20,10,50,0 11,4,25,50 20,11,55,0 15,6,40,0 14,5,30,60 10,3,25,0 20,9,50,0 13,5,30,0 14,5,35,0 11,4,35,0 13,5,30,0 9,3,25,50 14,5,45,0 14,5,35,0 17,7,45,90 14,5,35,0 13,5,45,0 19,8,45,0 11,4,30,0 17,7,50,0 20,9,50,0 7,2,20,40 13,5,40,0 14,5,40,0 15,5,35,70 7,2,15,0 18,7,45,0 7,2,20,0 20,9,50,0 11,4,30,0 9,3,20,0 7,2,15,40 9,3,25,0 14,5,35,0 7,2,20,40 7,2,20,0 9,3,25,0 9,3,25,0 20,9,50,0 6,1,15,0 13,5,30,0 11,4,30,60 20,7,45,0 17,7,45,0 20,9,50,100 9,3,25,0 15,6,40,0 7,2,15,0 18,7,45,0 6,1,15,0 17,7,40,0 9,3,25,50 15,6,45,0 6,1,15,0 13,5,35,70 18,7,75,0 14,5,40,0 15,6,45,0 15,6,40,0 10,3,35,0 14,5,35,0 20,10,50,100 11,3,25,0 7,2,20,0 20,10,60,120 11,4,30,0 17,7,40,0 6,1,15,0 20,10,60,0 14,5,40,0 6,1,15,0 20,9,45,90 6,1,15,0 10,3,25,0 20,7,45,90 6,1,15,0 9,3,25,0 13,5,40,0 11,4,30,0 6,1,15,0 9,3,25,0 10,3,30,60 13,5,30,0 10,3,30,0 20,9,55,110 20,12,60,0 18,7,70,0 9,3,25,0'.split(' ').forEach((a,i)=>{const[k,y,t,s]=a.split(',').map(Number);/* yol çizmek dokunmaktan uzun sürer: süreler ona göre geniş */Object.assign(BOLUM[i],{kart:k,yk:y,yt:Math.round(t*1.25/5)*5,sure:s&&Math.round(s*1.5/10)*10})});
