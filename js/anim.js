/* ---------- ANİMASYON YÖNETİCİSİ: el, parmak, bilek ve kart hareketlerinin tek merkezi ----------
   Oyun modları yalnızca ister (iste); hangi klibin oynayacağına öncelik karar verir. Bütün kanallar (bilek 2, parmak 20, el 7,
   kart 7) tek bir dizide toplanır; klip değişince aradaki fark sönümlenir, böylece hiçbir geçişte sıçrama olmaz. */
const KLIP={ /* öncelik, süre (sn), ad */
 bosta:[0,0,'Kartı tutma'],bak:[10,1.7,'Karta ışıkta bakma'],ritim:[10,1.7,'Parmak ritmi'],oyna:[10,1.7,'Kartı parmakta oynatma'],parmak:[12,1.5,'Parmak arasında çevirme'],tart:[10,1.35,'Kartı elinde tartma'],esne:[10,2.1,'Bileği esnetme'],sil:[10,1.6,'Kartın yüzünü baş parmakla yoklama'],
 ozel:[18,1.7,'Karta özel hareket'],gosteri:[20,0,'Satın alınan el animasyonu'],iyi:[34,1.05,'Başarılı atış'],kotu:[34,1.15,'Başarısız atış'],uzan:[35,.85,'Uzanma'],yakala:[36,1.05,'Havada yakalama'],zafer:[40,1.7,'Zafer'],
 nisan:[60,0,'Atışa hazırlama'],cek:[70,0,'Desteden çekme'],at:[100,0,'Fırlatma']};
const makeAnim=calm=>{
 const PI2=6.283185,dar=(a,b,q)=>Math.sin(Math.PI*clamp((q-a)/(b-a),0,1)),E=sstep,N=36;
 let yan=0,kl=null,son=null,hz=null,fark=null,ft=0,fd=.2,anh='',sT=-1,sahne=null,nis=0,nisH=0,guc=0,kay=[];
 /* ---- istek: düşük öncelik yükseği kesemez ---- */
 const iste=(ad,o={})=>{const k=KLIP[ad];if(!k||calm&&k[0]<50&&ad!='bosta')return false;if(kl&&KLIP[kl.ad][0]>k[0]&&kl.t<1)return false;kl={ad,t:0,d:o.sn||k[1]||1,el:o.el||null,ses:0};kay.push(ad);if(kay.length>40)kay.shift();return true};
 const birak=(enaz=99)=>{if(kl&&KLIP[kl.ad][0]<=enaz)kl=null};
 const adim=dt=>{nis+=(nisH-nis)*(1-Math.exp(-dt*(nisH>nis?9:14)));if(Math.abs(nisH-nis)<.002)nis=nisH;if(kl&&(kl.t+=dt/kl.d)>=1)kl=null};
 /* ---- kliplerin kare değerleri: u 0..1. el(i,j) parmak açısı eki; k bilek/konum eki; kart kartın kendi hareketi ---- */
 const BOS={el:()=>0,k:[0,0,0,0,0,0,0],kart:null};
 function kare(){if(!kl)return BOS;const u=kl.t,e=dar(0,1,E(0,1,u));switch(kl.ad){
  case'bak':return{el:()=>0,k:[-e*.10,0,0,0,0,0,e*.34],kart:null};
  case'ritim':{const d=(i,ph)=>Math.max(0,Math.sin((u*2.6-ph)*PI2))*E(0,.12,u)*(1-E(.85,1,u));return{el:(i,j)=>i>2?-d(i,i==3?.12:0)*[0,.26,.34,.16][j]:0,k:BOS.k,kart:null}}
  case'oyna':{const s=Math.sin(u*Math.PI*4);return{el:(i,j)=>!i&&j?e*.16*Math.sin(u*Math.PI*4+.6):0,k:[0,e*.05,0,0,0,0,0],kart:{twist:e*.20*s,slip:e*.12}}}
  /* kart uzun ekseninde bir tur atar; işaret ve orta parmak sırayla iter, baş parmak yakalar */
  case'parmak':{const q=E(.16,.74,u),h=Math.sin(Math.PI*q);return{el:(i,j)=>i==1?[0,-.16,.30,.22][j]*dar(.10,.46,u):i==2?[0,.24,.26,.18][j]*dar(.34,.76,u):!i?[.06,.14,.10,.06][j]*dar(.46,.92,u):j?.07*h:0,k:[-.10*h,.05*Math.sin(u*PI2),0,.004*h,0,0,.12*h],kart:{cevir:q*PI2,yuksel:.10*h}}}
  /* el iki kez hafifçe çöker ve kalkar, kart parmaklardan bir parmak boyu ayrılıp geri oturur */
  case'tart':{const h=(a,b)=>dar(a,b,u),y=h(.20,.50)+.7*h(.56,.82),d=h(.06,.24)+.7*h(.46,.62);return{el:(i,j)=>i==1||i==2?[0,-.05,-.09,-.05][j]*y:!i&&j?.07*y:0,k:[.10*d-.09*y,0,0,0,-.012*d+.010*y,0,0],kart:{hop:.024*y}}}
  /* bilek geniş bir çember çizer, boştaki parmaklar sırayla açılıp kapanır */
  case'esne':{const a=u*PI2,w=E(0,.22,u)*(1-E(.76,1,u));return{el:(i,j)=>i>2?-[0,.24,.30,.16][j]*dar(i==3?.12:.22,i==3?.62:.74,u):0,k:[.17*Math.sin(a)*w,.10*Math.sin(a+1.57)*w-.10*w*.2,.10*Math.cos(a)*w,.006*Math.sin(a)*w,.006*w,0,.14*w],kart:null}}
  /* baş parmak kartın yüzünde kayar, kart ışığa doğru yavaşça yatar */
  case'sil':{const s=Math.sin(E(.16,.80,u)*PI2)*e;return{el:(i,j)=>!i?[.05,.13,.12,.07][j]*(.5+.5*s)*e:i==1&&j?.03*e:0,k:[-.08*e,.03*s,0,0,.004*e,0,.22*e],kart:{slip:.10*s,twist:.05*s}}}
  case'yakala':{ /* bilek kurar, kart fırlar, döner, iki parmağın arasına düşer */
   const at=dar(0,.24,u),tut=dar(.78,1,u),q=clamp((u-.17)/.64,0,1),h=4*q*(1-q);return{el:(i,j)=>(i==1||i==2)?[(i==1?-.10:.06),-.12,-.20,-.10][j]*E(.12,.20,u)*(1-E(.74,.82,u))+(j?.10*tut:0):j?.16*(at+tut):0,k:[.24*at-.16*dar(.16,.40,u)+.16*tut,0,0,0,-.016*at+.014*dar(.14,.42,u)-.016*tut,0,0],kart:{hop:h*.115,takla:-q*PI2*2,yuksel:0,serbest:E(.12,.17,u)*(1-E(.80,.84,u))}}}
  /* etkileşim: el nesneye uzanır, boştaki parmaklar açılıp nesneyi kavrar */
  case'uzan':{const a=E(0,.42,u)*(1-E(.62,1,u)),t=dar(.34,.80,u);return{el:(i,j)=>i>2?(j?-[0,.34,.46,.26][j]*a+[0,.55,.70,.40][j]*t:0):0,k:[-.42*a,.10*a,.10*a,-.045*a,.030*a,-.115*a,.16*a],kart:null}}
  case'iyi':{const q=E(.08,.52,u),h=dar(.05,.60,u);return{el:(i,j)=>i>2?[0,.20,.24,.14][j]*dar(.02,.40,u):i==1?[0,.20,.26,.16][j]*dar(.10,.44,u):0,k:[-.22*h,0,-.08*h,0,.012*h,.012*h,.10*h],kart:{twist:q*PI2}}}
  case'kotu':{const h=E(0,.22,u)*(1-E(.72,1,u)),s=Math.sin(u*PI2*2.5)*h;return{el:(i,j)=>i>2?-[0,.30,.40,.22][j]*dar(.10,.62,u):!i?[.05,.16,.14,.10][j]*dar(.30,.80,u):0,k:[.24*h,.03*s,.07*s,0,-.020*h,.006*h,-.14*h],kart:{slip:.10*h}}}
  case'zafer':{const q=E(.10,.62,u),h=dar(0,1,u),y=E(.62,.80,u)*(1-E(.88,1,u));return{el:(i,j)=>i>2?[0,.24,.30,.18][j]*(dar(.02,.5,u)+y):!i?[0,.10,.10,.06][j]*y:[0,.12,.14,.10][j]*dar(.14,.5,u),k:[-.34*h,.06*h,-.10*h,-.012*h,.034*h,.02*h,.30*h],kart:{twist:q*PI2*2,yuksel:.08*h}}}
  case'ozel':switch(kl.el){
   case'ates':return{el:(i,j)=>!i?[.10,.26,.24,.18][j]*dar(.10,.42,u):0,k:[-.12*e,0,-.06*e,0,.008*e,0,.10*e],kart:{twist:.25*Math.sin(u*PI2)*e},fx:u>.18&&u<.86?3:0};
   case'buz':return{el:(i,j)=>j?.05*e*Math.sin(i+u*4):0,k:[.05*e,0,.10*e,0,.006*e,0,-.38*e],kart:{slip:.05*e},fx:u>.1&&u<.9?2:0};
   case'simsek':{const t=e*Math.sin(u*170)*.05;return{el:(i,j)=>i>2&&j?-.20*e+t:t*.4,k:[t*.7,t*.5,0,0,0,0,t],kart:{twist:t},fx:u>.12&&u<.88?2:0}}
   case'golge':{const y=E(.18,.30,u)*(1-E(.58,.70,u));return{el:(i,j)=>i>2?-[0,.36,.44,.24][j]*dar(.14,.74,u):i&&j?-.10*y:0,k:[-.10*e,0,0,0,.006*e,0,.16*e],kart:{boy:1-y,twist:u>.5?0:0},fx:u>.12&&u<.76?3:0}}
   default:{const q=E(.12,.70,u);return{el:(i,j)=>i==1?[0,.16,.24,.14][j]*dar(.10,.44,u):i>2&&j?.10*e:0,k:[-.14*e,0,0,0,.010*e,0,.12*e],kart:{twist:q*PI2,yuksel:.04*e},fx:u>.12&&u<.82?1:0}}}}
  return BOS}
 /* atışa hazırlık: bilek geriye kurulur, kart yüze yaklaşır, kullanılmayan parmaklar kapanır */
 const nisanK=[.36,-.07,-.05,.012,.016,.040,.12],nisanEl=(i,j)=>i>2?[0,.10,.12,.08][j]:!i?[.02,.12,.12,.08][j]:j>1?-.04:0;
 /* ---- birleştirme: bütün kanallar tek dizi; ad değişince fark sönümlenir ---- */
 function yumusat(v,ad,T,yer){if(yer!==sahne||T<sT-.001||T-sT>.4){sahne=yer;son=v.slice();hz=null;fark=null;anh=ad;sT=T;return v}
  if(ad!=anh){anh=ad;/* geçiş karesinde el donmaz: son hızıyla bir kare daha sürer */fark=son.map((x,i)=>{let d=x+(hz&&i<N-7?clamp(hz[i],-.25,.25):0)-v[i];if(i==N-4||i==N-5||i==N-6)d-=Math.round(d/PI2)*PI2;return d});ft=0;fd=ad=='at'?.075:ad=='cek'?.13:ad=='nisan'?.20:.26}
  ft+=Math.max(0,T-sT);sT=T;if(fark){const q=clamp(ft/fd,0,1);if(q>=1)fark=null;else{const w=1-q*q*q*(q*(q*6-15)+10);v=v.map((x,i)=>x+fark[i]*w)}}
  hz=T-sT>.05||!son?null:v.map((x,i)=>x-son[i]);son=v.slice();return v}
 return{iste,birak,adim,kare,yumusat,nisanK,nisanEl,N,get klip(){return kl&&kl.ad},get u(){return kl?kl.t:0},get el(){return kl&&kl.el},kay,get nis(){return nis},get yan(){return yan},set yan(v){yan=v},nisan(v){nisH=v},nisKes(){nisH=0},get guc(){return guc},set guc(v){guc=v},sifir(){kl=null;nis=nisH=0;guc=0;sahne=null}}};
