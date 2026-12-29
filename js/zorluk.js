/* ---------- ZORLUK: 300 bölümün mesafe, hareket, engel, rüzgâr ve nişan hassasiyeti ----------
   Bölüm düzenekleri bolumler.js'de kalır; buradaki kurallar onlara eklenir. Çizimden bağımsızdır.
   mes: oyuncunun düzeneğe uzaklığı (m) · salla: nişan titremesi (radyan) · dag: hızlı atışın dağılması (radyan)
   ong: hareketli hedefte otomatik öngörü (1 tam, 0 hiç) · ruz: yatay rüzgâr ivmesi (m/s²), nişan hesabına katılmaz */
const BANT=[
 {a:1,b:10,ad:'Yakın',mes:[5.0,5.9],salla:0,dag:0,ong:1,not:'Yakın ve büyük hedefler'},
 {a:11,b:30,ad:'Orta',mes:[6.2,8.3],salla:.0010,dag:0,ong:1,not:'Orta mesafe'},
 {a:31,b:60,ad:'Uzak',mes:[8.7,11.5],salla:.0018,dag:.004,ong:1,not:'Uzak ve küçük hedefler. Basılı tut, yakınlaş, bırak.'},
 {a:61,b:100,ad:'Hareketli',mes:[9.6,12.5],salla:.0024,dag:.005,ong:.6,not:'Hareketli hedefin biraz önüne at'},
 {a:101,b:200,ad:'Hassas',mes:[12.4,15.8],salla:.0030,dag:.007,ong:.4,not:'Uzun mesafe. Rüzgârı da hesaba kat.'},
 {a:201,b:300,ad:'Çok uzak',mes:[15.2,19.4],salla:.0036,dag:.009,ong:.3,not:'Çok uzak hedef, engel ve rüzgâr birlikte'}];
const bant=n=>BANT.find(b=>n>=b.a&&n<=b.b);
/* çok uzaktan atışta kartın hedefe varış süresi: sürükleme dahil */
const ucusSn=(D,v)=>(Math.exp(.012*D)-1)/(.012*v*.94);
(()=>{
 /* otomatik oyuncunun az kazandığı bölümler: 1 ek hedef sabit ve daha büyük, 2 ek ve rüzgâr yok, bandın en yakın mesafesi */
 const YUM={98:2,284:2,61:1,62:1,71:1,74:1,77:1,78:1,79:1,80:1,91:3,109:1,114:4,121:1,126:3,134:4,135:2,181:1,182:2,195:2,213:2,229:1,233:1,241:1,249:3,253:1,255:1,257:1,269:1,273:1,274:2,275:4,277:1,279:2,293:4,298:2};
 const HAREKETLI=/ [xyzord],/,TEK={h:'x',k:'c',p:'p'};
 for(const L of BOLUM){
  const n=L.n,B=bant(n),t=(n-B.a)/(B.b-B.a),R=rng(n*97+13),yon=R()<.5?-1:1;L.bant=BANT.indexOf(B);
  /* mesafe bant içinde artar, her bölümde biraz oynar: ardışık bölümler aynı uzaklıkta olmaz */
  L.mes=+(mix(B.mes[0],B.mes[1],t)+(n%3-1)*.22*(L.bant?1:.4)).toFixed(2);L.salla=B.salla;L.dag=B.dag;L.ong=B.ong;L.ruz=0;L.ek=[];if(YUM[n]>1){L.mes=YUM[n]>3?B.mes[0]*.62:YUM[n]>2?B.mes[0]*.8:B.mes[0];L.salla*=.6;L.dag*=.5;L.pad=L.pad&&L.pad.replace(/ r,([\d.]+),(-?[\d.]+)/g,(m,a,w)=>` r,${a},${(w*.55).toFixed(2)}`).replace(/ ([xyz]),([\d.]+),([\d.]+)/g,(m,k,a,T)=>` ${k},${a},${(T*1.35).toFixed(2)}`)}
  const yu=YUM[n]||0,har=HAREKETLI.test(L.pad||''),cok=(L.pad||'').split(';').length,dolu=/asili|gulle|miknatis|kopru|cark/.test(L.p);
  /* ek hedef: ana düzenekten ayrı kaide üstünde, yakın ya da uzak, sabit ya da hareketli ve küçük */
  const ek=(x,y,z,s,mv)=>{const c=TEK[L.g];if(!c||yu>1)return false;if(L.bant>3)s=Math.max(s,z<0?.22:.19);if(yu){mv='';s=+(s+.05).toFixed(2)}L.pad=(L.pad||'2,.8')+`;${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)},.36,.36${mv?' '+mv:''}`;L.p+=`;&${L.pad.split(';').length-1} %${s} ${c}`;L.ek.push(mv?'hareketli':z>0?'yakın':'uzak');return true};
  const kalkan=(x,y,w,h,amp,T)=>{if(yu>1)return;L.p+=`;!kalkan ${x} ${y} ${w} ${h} ${amp} ${T}`;L.ek.push('kalkan')};
  const sutun=(x,z,h)=>{if(yu>1)return;L.p+=`;!engel ${x} ${z} ${h}`;L.ek.push('sütun')};
  if(cok<3||!har)switch(L.bant){
   case 2:if(n%2)ek(yon*(.95+R()*.2),.10+R()*.5,-1.9-R()*.5,.16);break;                       /* uzakta küçük hedef */
   case 3:if(!har){if(!ek(yon*.25,.95+R()*.35,-1.5,.18,`x,${(.55+R()*.3).toFixed(2)},${(5.2-t*1.4).toFixed(1)}`)&&!dolu)kalkan(0,.42,.42,.5,.55,4)}break;
   case 4:if(n%3==0)ek(yon*1.15,.05+R()*.35,2.0,.17);else if(n%3==1)ek(-yon*(1.0+R()*.2),.25+R()*.6,-2.2,.16,n%2?`y,.30,${(4.6-t).toFixed(1)}`:'');if(n%4==2&&!dolu&&!/kalkan/.test(L.p))kalkan(yon*.2,.45,.36,.46,.5,4.2);break;
   case 5:if(n%2)ek(yon*(1.05+R()*.2),.15+R()*.6,n%4==1?-2.3:2.0,.15,n%4==1?`x,.45,${(4.2-t*.8).toFixed(1)}`:`y,.28,3.8`);if(n%3==0)sutun(-yon*(.20+R()*.12),2.4,1.75);else if(n%3==1&&!dolu&&!/kalkan/.test(L.p))kalkan(-yon*.15,.5,.38,.5,.55,3.6);break}
  /* rüzgâr: hedefte 12-38 cm kayma yapacak kadar */
  if(L.bant>3&&yu<2&&(n%5==1||n%5==3||L.bant==5&&n%5==4)){const T=ucusSn(L.mes,17),k=mix(.08,.22,(n-101)/199)*(.8+R()*.4);L.ruz=+(yon*2*k/(T*T)).toFixed(3);L.kay=yon*k}
  /* zorluk yazısı artık mesafeyi, titremeyi, hareketi ve engeli birlikte ölçer */
  const p=L.mes/19.4*.42+L.salla/.0036*.2+(har||L.ek.includes('hareketli')?.14:0)+(L.ek.some(e=>e=='kalkan'||e=='sütun')?.09:0)+(L.ruz?.08:0)+L.d/14*.07;L.zor=p<.18?0:p<.40?1:p<.62?2:p<.80?3:4;
 }})();
/* SINIR2: otomatik oyuncunun yeni mesafelerdeki denemelerinden: kart hakkı, az kart yıldızı, süre yıldızı (sn), süre sınırı (0: yok) */
'5,1,10,0 8,3,20,0 9,3,20,0 9,3,20,0 6,2,15,0 6,2,15,0 5,1,10,40 9,3,20,0 8,3,20,0 10,4,25,0 8,3,20,0 8,3,20,0 6,2,15,0 5,1,10,0 8,3,20,0 17,7,35,0 10,4,25,50 8,3,20,0 5,1,10,0 8,3,20,0 5,1,10,0 6,2,15,0 9,3,20,0 10,4,25,0 13,5,30,0 6,2,20,0 16,7,35,70 10,4,25,0 8,3,20,0 5,1,10,0 9,3,20,0 15,6,40,0 7,2,25,0 11,4,30,0 7,2,15,0 13,4,30,0 9,3,25,50 14,5,35,0 15,6,35,0 13,5,35,0 7,2,20,0 13,5,30,0 11,4,30,0 9,3,20,0 7,2,20,0 11,4,30,0 9,3,25,50 9,3,25,0 17,7,45,0 15,6,35,0 19,8,45,0 17,6,45,0 15,5,30,0 14,5,30,0 10,3,25,0 15,5,30,0 9,3,25,50 19,7,40,0 20,10,55,0 9,3,20,0 9,3,20,0 17,7,40,0 17,7,40,0 13,5,30,0 17,7,40,0 17,7,40,0 17,7,40,80 10,3,25,0 15,6,40,0 20,9,45,0 15,6,35,0 19,7,45,0 20,11,55,0 13,4,30,0 20,9,50,0 9,3,25,0 13,5,30,60 20,12,130,0 11,4,30,0 13,5,30,0 7,2,15,0 9,3,20,0 19,8,40,0 17,7,40,0 19,7,40,0 19,8,45,0 20,9,45,90 20,7,45,0 17,7,40,0 15,6,35,0 20,10,50,0 20,11,50,0 15,6,35,0 19,8,45,0 20,9,50,0 13,5,35,0 13,5,30,60 14,5,30,0 20,11,55,0 20,9,45,0 10,3,25,0 15,6,35,0 20,11,60,0 17,7,65,0 20,7,40,0 9,3,25,0 9,3,25,50 14,5,35,0 13,5,50,0 9,3,20,0 20,9,50,0 7,2,20,0 7,2,20,0 20,13,65,0 20,8,55,0 15,6,40,0 19,8,80,160 17,7,50,0 9,3,25,0 20,9,50,0 10,3,25,0 14,5,35,0 9,3,20,0 11,3,20,0 9,3,20,0 20,12,65,0 14,5,30,60 17,7,50,0 9,3,20,0 11,3,20,0 9,3,20,0 11,4,25,0 20,10,55,0 20,12,55,0 17,7,45,0 6,1,15,0 10,3,20,40 11,4,30,0 11,4,25,0 7,2,20,0 9,3,25,0 9,3,25,0 7,2,20,0 17,7,45,0 13,5,40,0 11,4,30,0 10,3,35,70 16,5,35,0 9,3,20,0 15,6,40,0 15,5,30,0 7,2,20,0 17,7,45,0 13,5,40,0 10,3,25,0 7,2,20,0 20,8,50,100 9,3,25,0 9,3,25,0 13,5,30,0 17,7,45,0 19,8,50,0 10,3,30,0 11,4,35,0 15,6,45,0 10,3,30,0 6,1,15,40 13,5,40,0 7,2,25,0 11,4,30,0 10,3,30,0 9,3,25,0 10,3,35,0 9,3,25,50 17,7,40,0 11,4,30,0 11,4,35,70 14,5,40,0 20,8,50,0 7,2,20,0 20,10,65,0 20,12,65,0 9,3,25,0 20,7,40,0 11,4,35,0 9,3,25,0 14,5,35,70 10,3,35,0 10,3,25,0 7,2,20,0 13,5,30,0 15,6,40,0 11,4,35,0 7,2,20,40 19,8,50,0 11,4,30,0 13,5,30,60 15,6,40,0 7,2,15,0 17,6,50,0 14,5,30,0 20,10,50,0 14,5,30,0 20,10,50,0 10,3,25,0 15,6,35,0 18,7,40,80 17,7,50,0 13,5,30,0 20,9,50,0 20,10,50,0 13,5,40,0 20,9,45,0 11,4,25,50 20,12,60,0 13,5,40,0 20,12,60,120 10,3,25,0 18,7,40,0 15,6,35,0 14,5,30,0 9,3,30,0 19,8,45,0 7,2,20,40 14,5,50,0 19,8,45,0 19,8,45,90 14,5,35,0 15,5,45,0 17,7,40,0 9,3,20,0 13,5,40,0 11,4,30,0 7,2,20,40 10,3,30,0 13,5,40,0 20,10,55,110 7,2,15,0 20,11,60,0 9,3,25,0 13,5,35,0 14,5,35,0 14,5,35,0 7,2,15,40 6,1,15,0 13,5,35,0 11,4,30,60 7,2,20,0 10,3,25,0 13,5,30,0 20,8,45,0 6,1,15,0 19,7,40,0 9,3,25,50 14,5,35,0 14,5,35,0 14,5,35,70 7,2,20,0 15,6,40,0 7,2,20,0 18,7,45,0 9,3,25,0 17,7,40,0 15,6,40,80 15,6,45,0 6,1,15,0 13,5,35,70 19,8,80,0 15,6,50,0 10,3,30,0 15,6,40,0 9,3,35,0 10,3,25,0 19,8,45,90 20,8,50,0 7,2,25,0 13,5,35,70 11,4,35,0 11,4,25,0 9,3,25,0 20,10,55,0 18,7,50,0 6,1,15,0 18,8,40,80 6,1,15,0 14,5,60,0 13,5,30,60 6,1,15,0 9,3,30,0 20,7,50,0 20,9,50,0 7,2,20,0 13,4,25,0 17,7,45,90 17,7,45,0 11,4,35,0 20,9,55,110 20,11,55,0 17,7,70,0 10,3,25,0'.split(' ').forEach((a,i)=>{const[k,y,t,s]=a.split(',').map(Number);Object.assign(BOLUM[i],{kart:k,yk:y,yt:t,sure:s})});
