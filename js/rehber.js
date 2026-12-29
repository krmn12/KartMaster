/* ---------- OYUNCU REHBERİ: uygulamalı ilk bölüm, hedef işareti, duruma göre ipucu. Kart atışını hiçbir zaman engellemez ---------- */
const makeRehber=c=>{ /* c: {pl, TW, project, kI, acik} */
 const EL='<svg viewBox="0 0 64 78" aria-hidden="true"><path d="M22 6c4 0 7 3 7 7v20l3-1c3-1 6 0 7 3 3-2 7-1 8 2 4-1 8 1 9 6 2 8 1 14-1 20-2 7-7 12-15 12H31c-6 0-9-3-12-8L6 48c-2-4-1-7 2-9 3-1 6 0 8 2l-1-28c0-4 3-7 7-7z" fill="#fff6e6" stroke="#2a1408" stroke-width="3" stroke-linejoin="round"/><path d="M31 34v11M40 36v9M48 39v7" stroke="#2a1408" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>';
 let n=0,ad='',t=0,tB=0,bos=0,raf=0,kat=null,son=0,yaz='',oa0=0,k0=0,at0=0,yk=0,on=false;
 const ekran=()=>{const T=c.TW();return T.on?T.kalan().map(p=>c.project(p)).filter(q=>isFinite(q[0])):[]};
 const de=(h,s)=>{const e=c.pl.querySelector('.tut');if(!e)return;if(!h){e.hidden=true;yaz='';return}if(yaz==h)return;yaz=h;e.innerHTML=h;e.hidden=false;e.classList.remove('gir');void e.offsetWidth;e.classList.add('gir');e.classList.toggle('iyi',!!s)};
 const el=(x,y,b,a=1)=>{const e=kat.firstElementChild;e.style.opacity=a;if(!a)return;e.style.transform=`translate(${x}px,${y}px) scale(${b?.86:1})`;e.classList.toggle('bas',!!b)};
 const hal=(L)=>{const H=[...kat.querySelectorAll('.hl')];H.forEach((h,i)=>{const p=L[i];h.style.opacity=p?1:0;if(p)h.style.transform=`translate(${p[0]}px,${p[1]}px)`})};
 /* yeşil kesikli iz: açık yol önerisi */let on1=null,gv='';const gost=A=>{let e=c.pl.querySelector('.yolg');if(!A){if(e)e.classList.remove('ac');return}if(!e){e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('class','yolg');e.setAttribute('aria-hidden','true');c.pl.append(e)}const d='M'+A.filter(q=>isFinite(q[0])).map(q=>q[0].toFixed(0)+' '+q[1].toFixed(0)).join('L');if(d!=gv||!e.firstChild){gv=d;e.innerHTML=`<path d="${d}"/>`}e.classList.add('ac')};
 const bit=(m)=>{gost(null);ad='son';tB=0;if(m)de(m,1);el(0,0,0,0);hal([])};
 function kare(z){if(!on)return;raf=requestAnimationFrame(kare);const dt=Math.min(.1,(z-son)/1000||0);son=z;const T=c.TW();if(!T.on||T.over||T.paused||!kat.isConnected){if(kat.isConnected){el(0,0,0,0);hal([])}return}
  t+=dt;tB+=dt;const w=c.pl.clientWidth,h=c.pl.clientHeight,atti=T.G.atis>at0,ni=!!T.cizimde;
  const k=T.kartYer,iz=(A,v)=>{const q=A[Math.min(A.length-1,Math.max(0,Math.round(v*(A.length-1))))];return q},ciz=(A,m,ta)=>{/* el, gösterilen yolu karttan hedefe çizer */const u=(t%2.6)/2.6,v=Math.min(1,Math.max(0,(u-.16)/.56)),q=iz(A,v);gost(A);el(q[0],q[1],u>.12&&u<.76,u<.88?1:0);de(m)};
  if(ad=='at'){/* düz çizgi */if(atti){bit('<b>Harika atış!</b> Kart çizdiğin yoldan gider.');return}
   if(!ni){if(T.st!='ready')return;const p=ekran()[0]||[w/2,h*.4];hal([p]);ciz([k,[(k[0]+p[0])/2,(k[1]+p[1])/2],p].flatMap((a,i,L)=>i<2?[0,1,2,3,4,5].map(j=>[a[0]+(L[i+1][0]-a[0])*j/6,a[1]+(L[i+1][1]-a[1])*j/6]):[a]),'Parmağını karta koy, hedefe kadar <b>çiz</b> ve <b>bırak</b>.')}
   else{gost(null);el(0,0,0,0);hal([]);de(T.cizimde.kilit?'Çizgi hedefe oturdu. Şimdi <b>bırak!</b>':'Çizgiyi <b>hedefe kadar</b> götür.')}}
  else if(ad=='bak'){if(Math.abs(T.oa-oa0)>.14){bit('<b>Güzel.</b> Kuleye her yandan bakabilirsin.');return}if(atti||ni){bit();return}de('Üstte boş yere dokunup <b>yana sürükle</b>, kuleye başka açıdan bak.');const u=(t%2.6)/2.6,s=Math.sin(Math.min(1,u/.8)*Math.PI*2);el(w*(.5+.24*s),h*.30,u<.8,u<.8?1:0)}
  else if(ad=='degis'){if(c.kI()!=k0){c.degisti();bit('<b>Tamam.</b> Her kartın işi farklı: kesen, yakan, sarsan.');return}if(atti||ni){bit();return}const e=c.pl.querySelectorAll('.kdk button')[1];if(!e){bit();return}const q=e.getBoundingClientRect(),s=c.pl.getBoundingClientRect(),u=(t%1.6)/1.6;de('Alttan <b>başka bir karta dokun</b>, elindeki kart değişsin.');el(q.left-s.left+q.width*.5,q.top-s.top+q.height*.35+(u<.4?18*(1-u/.4):0),u>.4&&u<.75,1)}
  else if(ad=='yan'){/* direğin arkasındaki hedef: yolu yandan dolaştır */if(atti){bit('<b>Güzel.</b> Yolu her engele göre kendin çizersin.');return}
   if(!ni){if(T.st!='ready')return;if(!on1||t-on1.t>.5)on1={t,o:T.oneriYol(1)};if(on1.o)ciz(on1.o.A,'Hedefin önünde <b>engel</b> var. Yolu engelin <b>yanından dolaştırarak</b> çiz.');else de('Yolu engelin <b>yanından dolaştırarak</b> çiz.')}
   else{gost(null);el(0,0,0,0);const c=T.cizimde;de(c.vur?'Çizgi <b>kırmızıysa</b> kart engele çarpar. Biraz daha yandan geç.':c.kilit?'Yol açık. Şimdi <b>bırak!</b>':'Çizginin ucunu <b>hedefe</b> götür.')}}
  else{ /* rehber bitti: oyuncu duraklarsa kalan hedefler ışıldar. İlerledikçe daha geç belirir */
   if(ad=='son'&&tB>2.6&&yaz)de('');if(ni||T.st!='ready'||T.G.atis!=at0){bos=0;if(T.G.atis!=at0){at0=T.G.atis;if(ad=='yazi')de('')}}else bos+=dt;hal(n<=80&&bos>5+n*.22&&(bos%7)<4.5?ekran().slice(0,3):[]);
   /* yol önerisi: ilk 30 bölümde kısa bekleyişten, 100'e kadar bir engel çarpmasından, sonrasında iki çarpmadan sonra. İleride yalnız yolun başı görünür */
   const E=T.G.eng.length?T.engelVur:0,ac=!ni&&T.st=='ready'&&T.G.eng.length&&c.acik()&&(n<=30&&bos>2.5||n<=100&&E>=1&&bos>1||E>=2&&bos>1.5)&&(bos%8)<5.5;if(ac){if(!on1||t-on1.t>.4)on1={t,o:T.oneriYol(n<=30?1:n<=100?.7:.5)};gost(on1.o&&on1.o.A)}else gost(null)}}
 return{basla(no,metin,yeni){this.dur();n=no;t=tB=bos=0;yaz='';yk=0;son=performance.now();kat=document.createElement('div');kat.className='rhb';kat.innerHTML=`<div class="elr">${EL}</div><i class="hl"></i><i class="hl"></i><i class="hl"></i>`;c.pl.append(kat);kat.firstElementChild.style.opacity=0;oa0=c.TW().oa;k0=c.kI();at0=0;
   ad=!c.acik()?'yok':yeni&&({1:'at',2:'yan',3:'bak'}[no]||(no>3&&c.kart2()?'degis':''))||'yazi';if(ad=='yazi'&&metin)de(metin);if(ad=='yok'){de('');return}on=true;raf=requestAnimationFrame(kare)},
  dur(){on=false;cancelAnimationFrame(raf);gost(null);on1=null;kat&&kat.remove();kat=null},get ad(){return ad},
  /* neden kaybettin, bir dahakine ne yapmalı */
  neden(r,L,kez){const o=r.atis?r.isabet/r.atis:0,az=r.ger-r.k;
   if(r.neden=='koru')return'Altın aslan ayakta kalmalı. Onun durduğu tarafa değil, karşı köşeye nişan al.';
   if(r.neden=='sure')return kez>1?'Hızlı dokunuşla daha seri atarsın. Önce en alttaki taşıyıcıyı devir, üsttekiler birlikte düşer.':'Zaman yetmedi. En çok parçayı taşıyan alt köşeden başla.';
   if((r.engel||0)>=Math.max(2,r.atis*.4))return kez>1?'Kart engele takılıyor. Yolu öteki yandan ya da daha geniş çiz; hareketli engelde çizgi kırmızıyken bekle.':'Kartların engele çarptı. Çizgi kırmızıysa kart engele değer; yolu engelin yanından dolaştırarak çiz.';
   if(L.ruz&&o<.6)return`Rüzgâr kartı ${L.ruz>0?'sağa':'sola'} itiyor. Çizginin ucunu hedefin biraz ${L.ruz>0?'soluna':'sağına'} götür.`;
   if(o<.45)return L.mes>8?'Hedef uzakta, hızlı dokunuş dağılır. Yolu çiz, ucu halkaya dönünce bırak.':'Kartların çoğu boşa gitti. Çizginin ucunu parçanın ortasına getir, halka büyüyünce bırak.';
   if(/x,|y,|z,|r,/.test(L.pad||''))return'Platform hareketli. Durduğu uçta ya da biraz önüne at.';
   if(az<=2)return`Çok yaklaştın, ${az} parça kaldı. Son kartlarda ağır vuran bir kart dene.`;
   return kez>1?'Ekranı yana sürükle, kulenin yan yüzünü bul. Köşeden vurunca tamamı devrilir.':'Tek tek vurmak yerine alttaki taşıyıcıyı hedefle, üstündekiler kendiliğinden düşer.'}}};
