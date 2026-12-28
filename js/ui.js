/* ---------- ARAYÜZ: ana menü ve bütün ekranlar ---------- */
{
const d=()=>SAVE.d,home=$('home'),scr=$('screen'),pl=$('play'),mod=$('modal');
const fmt=n=>Math.round(n).toLocaleString('tr-TR'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const C='<img src="assets/altin.webp" alt="altın">',G='<img src="assets/elmas.webp" alt="elmas">';
const ev=()=>EVENTS[new Date().getDay()];
let cur='home',toastT;
const toast=t=>{const e=$('toast');e.textContent=t;e.className='on';clearTimeout(toastT);toastT=setTimeout(()=>e.className='',2400)};
const click=()=>{SFX.start();SFX.play('land',{gain:.35,dry:1})};
/* tıklamalar tek yerden: data-a="işlem:değer" */
const ACT={};
$('stage').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;click();const[k,...v]=b.dataset.a.split(':');ACT[k](v.join(':'),b)});

/* ---- para ve ödül ---- */
function pay(c,g=0){if(d().coin<c||d().gem<g){toast(d().coin<c?'Altının yetmiyor':'Elmasın yetmiyor');return false}d().coin-=c;d().gem-=g;SAVE.put();return true}
function gain(c,g=0,xp=0){const a=SAVE.level();d().coin+=c;d().gem+=g;d().xp+=xp;const b=SAVE.level();if(b>a){d().gem+=10*(b-a);setTimeout(()=>toast(`Seviye ${b}! +${10*(b-a)} elmas`),500)}SAVE.put();return b-a}
const loginDue=()=>d().login.day!=SAVE.day(),achDue=()=>ACH.filter(a=>d().st[a[3]]>=a[4]&&!d().ach[a[0]]).length+(d().sezon.ay==(SAVE.day()/100|0)&&SZ[d().sezon.al]&&d().sezon.p>=SZ[d().sezon.al][0]?1:0);
const wallet=()=>`<div class="wal"><button class="cur" data-a="shop:para" aria-label="Altın ${fmt(d().coin)}, daha fazla al">${C}<span>${fmt(d().coin)}</span><i>+</i></button><button class="cur" data-a="shop:para" aria-label="Elmas ${fmt(d().gem)}, nasıl kazanılır">${G}<span>${fmt(d().gem)}</span><i>+</i></button></div>`;
const equip=()=>CM.equip({card:d().card,lv:d().cards[d().card]||1,suit:d().suit,thr:d().thr});

/* ---- ana ekran ---- */
/* parça: ad, sol, alt (941x1672 tuvalde), genişlik, ekran, etiket */
const SP=[['hikaye',584,668,344,'story','Hikâye Görevleri'],['duello',562,872,379,'duel','Düello','duel'],['bolum',572,991,358,'levels','Bölümler'],['gunluk',572,1106,358,'daily','Günlük Mücadele'],['kurtar',572,1227,358,'rescue','Kurtarma Operasyonu'],
 ['eller',26,1448,264,'suits','El Kostümleri'],['kartlar',318,1441,304,'cards','Kartlarım'],['magaza',654,1448,262,'shop','Mağaza'],['etkin',10,1590,266,'events','Etkinlikler'],['sira',668,1590,264,'rank','Sıralama'],['basla',286,1660,370,'go','Oyuna Başla','go']];
function showHome(){
 cur='home';kuleKapat();scr.hidden=pl.hidden=true;home.hidden=false;const lv=SAVE.level(),a=SAVE.need(lv-1),b=SAVE.need(lv);
 home.innerHTML=`<div id="bar"><button id="me" data-a="profile" aria-label="Profil"><span class="av a${d().av}"><img src="assets/avatar.webp" alt=""></span><div><b>${esc(d().ad)}</b><span>Seviye ${lv}</span><span class="xp"><u style="width:${(d().xp-a)/(b-a)*100}%"></u></span></div></button>
 <button class="vip ${SAVE.isVip()?'on':''}" data-a="vip" aria-label="VIP üyelik"><img src="assets/vip.webp" alt=""></button>${wallet()}<button class="gear" data-a="settings" aria-label="Ayarlar"><img src="assets/ayar.webp" alt=""></button></div>
 <button class="side fr" style="top:19cqw" data-a="rewards"><img src="assets/hediye.webp" alt="">Ödüller${achDue()?`<i class="dot">${achDue()}</i>`:''}</button>
 <button class="side fr" style="top:35.4cqw" data-a="login"><img src="assets/tac.webp" alt="">Günlük Giriş${loginDue()?'<i class="dot">!</i>':''}</button>`+
 SP.map(([k,x,y,w,to,t,c],i)=>`<button class="sp ${c||''}" style="left:${x/9.41}cqw;bottom:${(1672-y)/9.41}cqw;width:${w/9.41}cqw;--g:${i*.45}s" data-a="${to}" aria-label="${t}"><img src="assets/${k}.webp" alt=""></button>`).join('');
 equip();CM.menu('home')}
/* ---- alt ekran iskeleti ---- */
function open(id,title,html,view='none',tabs=''){
 cur=id;home.hidden=pl.hidden=true;kuleKapat();scr.hidden=false;scr.className=view=='none'?'':'see';
 scr.innerHTML=`<div class="top"><button class="back fr" data-a="back" aria-label="Geri">‹</button><h1>${title}</h1>${wallet()}</div>${tabs}${html}`;
 if(CM.S.menu?.view!=view)CM.menu(view)}
const body=h=>`<div class="body">${h}</div>`;
let backTo=null;
ACT.back=()=>{const f=backTo;backTo=null;f?f():showHome()};

/* ---- bölümler ---- */
const nextLevel=()=>{for(let i=1;i<=LEVELS;i++)if(!d().stars[i])return i;return LEVELS};
ACT.sise=()=>{const n=nextLevel(),tot=Object.values(d().stars).reduce((a,b)=>a+b,0);
 backTo=()=>ACT.levels();open('sise','Şişe Atışı',body(`<p class="soft">Toplam yıldız ${tot} / ${LEVELS*3}</p><div class="lv">${Array.from({length:LEVELS},(_,i)=>{const k=i+1,s=d().stars[k]||0,o=k<=n;return`<button class="fr ${k==n?'cur0':''} ${o?'':'off'}" data-a="lvl:${k}" ${o?'':'disabled'} aria-label="Bölüm ${k}, ${o?s+' yıldız':'kilitli'}">${k}<small>${'★'.repeat(s)}</small></button>`}).join('')}</div>`));
 scr.querySelector('.cur0')?.scrollIntoView({block:'center'})};
ACT.go=()=>ACT.levels();
ACT.lvl=n=>brief('level',+n);
const goalText=c=>[c.bottles.length+' şişeyi kır',c.bulls?c.bulls+' kez tahtanın karanlık halkasını vur':'',c.plats.length?c.plats.length+' hedef hareketli':'',`${c.cards} kart${c.time?', '+c.time+' saniye':''}`].filter(Boolean);
function brief(kind,n){
 const c=kind=='level'?levelCfg(n):dailyCfg(SAVE.day());
 modal(`<h2>${c.ad}</h2><p class="soft">${goalText(c).join('<br>')}</p><button class="btn red fr" data-a="start:${kind}:${n}">Başla</button><button class="btn fr" data-a="close">Vazgeç</button>`)}
ACT.start=v=>{const[k,n]=v.split(':');close();run(k,+n)};


/* ---- KULE YIKIMI: bölümler menüsü ve oyun ---- */
let kD=0,kN=0;const KS=()=>d().kule.s,kAcik=n=>n==1||!!(KS()[n-1]&1),yil=m=>(m&1)+(m>>1&1)+(m>>2&1),TW=()=>CM.TOWER;
const kSira=()=>{for(let n=1;n<=300;n++)if(!(KS()[n]&1))return n;return 300};
const kYildiz=(a,b)=>{let s=0;for(let n=a;n<=b;n++)s+=yil(KS()[n]||0);return s};
const TURAD={kesici:'Kesici',darbe:'Darbe',ates:'Ateş',buz:'Buz',simsek:'Şimşek',manyetik:'Mıknatıs',zaman:'Zaman',patlama:'Patlama',golge:'Geçiş',ruzgar:'Rüzgâr'};
/* bölümün istediği tür için eldeki en iyi Sıradan/Nadir kart; yoksa ödünç kart. Güçlü kartlar bu yuvaya giremez, kendi hakkıyla destede durur */
const turKart=t=>{const L=CARDS.filter(c=>c.r<2&&d().cards[c.id]&&yetenekler(c).some(y=>TUR_YT[t].includes(y))).sort((a,b)=>b.r-a.r||d().cards[b.id]-d().cards[a.id]);return L[0]?{c:L[0],lv:d().cards[L[0].id]}:{c:KART[KULE.T10[t]-1],lv:1,od:1}};
function kDeste(L){const D=[],ek=(c,lv,o={})=>{if(D.length<5&&!D.some(x=>x.c.id==c.id))D.push({c,lv,hak:o.oner?99:HAK[c.r],...o})};for(const t of L.tur){const k=turKart(t);ek(k.c,k.lv,{oner:1,od:k.od,tur:t})}ek(CARDS.find(c=>c.id==d().card),d().cards[d().card]||1);for(const id of d().deste)if(d().cards[id])ek(CARDS.find(c=>c.id==id),d().cards[id]);
 for(const c of KART.filter(c=>c.r==0&&d().cards[c.id]))ek(c,d().cards[c.id],{});if(!D.some(x=>x.hak>98))D[D.length-1].hak=99;return D}
/* ödüller: her bölüm için sabit */
const WKART=[61,52,62,57,67,83,74,66,73,76,82,80,97,96,100];
function kOdul(n){const b=BOLUM[n-1],o={c:120+n*8+b.zor*40,x:20+n/4|0};if(n%5==0)o.g=5+(n/50|0)*2;if(n%10==5)o.t=[15,30,60,120,220][b.zor];if(n%10==0)o.p=1+(b.zor>2);if(n%20==0)o.k=WKART[b.d];return o}
const kHedef=L=>[KULE.HEDEF[L.g].replace('#',L.y||80),`En çok ${L.yk} kart`,`En çok ${L.yt} sn`];
const kuleKapat=()=>{if(cur=='kule'||scr.classList.contains('kl')){const v=$('gl');v.removeAttribute('style');$('stage').classList.remove('ks');if(CM.S.kule==2){CM.leave();CM.layout()}}};
ACT.levels=()=>{if(!kN){kN=kSira();kD=(kN-1)/20|0}kEkran()};
function kEkran(){
 const L=BOLUM[kN-1],W=DUNYA[kD],a=kD*20+1,s=KS()[kN]||0,ok=kAcik(kN),y=kYildiz(a,a+19),od=kOdul(kN),dst=kDeste(L);home.hidden=pl.hidden=true;scr.hidden=false;
 const ay=cur=='kule'&&scr.classList.contains('kl');cur='kule';scr.className='kl';$('stage').classList.add('ks');
 const tile=n=>{const b=BOLUM[n-1],o=kAcik(n),q=KS()[n]||0,i=(n-1)%20;return`<button class="kt fr ${n==kN?'sec':''} ${o?'':'kl2'}" data-a="kSec:${n}" aria-label="Bölüm ${n} ${b.ad}, ${o?yil(q)+' yıldız':'kilitli'}"><i class="rs" style="background-image:url(assets/k${kD}.webp);background-position:${i%5*25}% ${(i/5|0)*33.333}%"></i><b>${n}</b>${o?`<span class="ys">${[1,2,3].map(k=>`<i class="${k<=yil(q)?'on':''}">★</i>`).join('')}</span>`:'<img src="assets/i-kilit.webp" alt="">'}</button>`};
 const kaydir=ay?scr.querySelector('.kg')?.scrollTop:0,ayni=ay&&+scr.dataset.d==kD;scr.dataset.d=kD;
 scr.innerHTML=`<div class="hkt"><button class="back fr" data-a="back" aria-label="Geri">‹</button><img class="lg" src="assets/logo.webp" alt="KartMaster">${wallet()}</div>
 <div class="kb"><h1 class="fr">Bölümler</h1><div class="kw"><button data-a="kDn:-1" aria-label="Önceki dünya" ${kD?'':'disabled'}>‹</button><div class="fr">Dünya ${kD+1}: ${W[0]}</div><button data-a="kDn:1" aria-label="Sonraki dünya" ${kD<14?'':'disabled'}>›</button></div><div class="kp"><b>★ ${y} / 60</b><u><i style="width:${y/.6}%"></i></u><span>Bölüm <b>${kN}</b> / 300</span></div></div>
 <div class="kh fr"><div class="kr"><b>Bölüm ${kN}</b><em>${L.ad}</em><small class="z${L.zor}">${ZOR[L.zor]}</small></div>
  <div class="ksa"><div class="fr"><b>Hedefler</b><ul>${kHedef(L).map((h,i)=>`<li class="${s>>i&1?'on':''}">${h}</li>`).join('')}</ul></div>
  <div class="fr kk"><b>Önerilen kartlar</b><div>${dst.filter(x=>x.oner).map(x=>`<button data-a="card:${x.c.id}" aria-label="${x.c.ad}"><span data-t="${x.c.id}"></span><small class="${x.od?'od':''}">${x.od?'Ödünç':'✓ Sende'}</small></button>`).join('')}</div></div>
  <button class="kba" data-a="kOyna:${kN}" ${ok?'':'disabled'}><i></i>${ok?'Bölüme Başla':'Kilitli'}</button></div></div>
 <div class="ko"><span>${s&1?'Alındı:':'Ödül:'}</span><span>${C}${fmt(od.c)}</span>${od.g?`<span>${G}${od.g}</span>`:''}${od.t?`<span>${od.t} parça</span>`:''}${od.p?`<span>${od.p} paket</span>`:''}${od.k?`<span class="ozl">${KART[od.k-1].ad}</span>`:''}<button class="lnk" data-a="sise">Şişe Atışı</button></div>
 <div class="kg">${Array.from({length:20},(_,i)=>tile(a+i)).join('')}</div>
 <div class="kf"><button class="fr" data-a="kDn:-1" aria-label="Önceki" ${kD?'':'disabled'}>‹</button><div class="fr">${a} – ${a+19}</div><button class="fr" data-a="kDn:1" aria-label="Sonraki" ${kD<14?'':'disabled'}>›</button></div>
 <div class="kn">${DUNYA.map((w,i)=>`<button class="${i==kD?'on':''} ${kAcik(i*20+1)?'':'k'}" data-a="kDt:${i}" aria-label="Dünya ${i+1} ${w[0]}"></button>`).join('')}</div>`;
 thumbs();const g=scr.querySelector('.kg');if(ayni)g.scrollTop=kaydir;else{const e=g.querySelector('.sec');if(e)g.scrollTop=Math.max(0,e.offsetTop-g.offsetTop-60)}
 /* canlı sahne: tuval büyük resim çerçevesine oturur */
 const q=scr.querySelector('.kh').getBoundingClientRect(),z=$('stage').getBoundingClientRect(),v=$('gl');v.style.cssText=`left:${q.left-z.left+3}px;top:${q.top-z.top+3}px;width:${q.width-6}px;height:${q.height-6}px;right:auto;bottom:auto`;equip();CM.kule(kN,{},{bak:1})}
ACT.kSec=n=>{kN=+n;kEkran()};ACT.kDt=v=>{kD=+v;const a=kD*20+1;kN=a;for(let n=a;n<a+20;n++)if(kAcik(n))kN=n;if(!kAcik(a))kN=a;kEkran()};ACT.kDn=v=>ACT.kDt(clamp(kD+ +v,0,14));
/* oyun */
let kDst=[],kI=0,kSon='';
const IPUCU={1:'Hedefli kutuya dokun. Kart dokunduğun yere uçar.',2:'Ekranı yana sürükle, kuleye başka açıdan bak.',3:'Kesici kart tahtayı ikiye böler.',4:'Alttan başka bir karta dokunup değiştirebilirsin.',10:'Kesici kart zinciri de koparır.',13:'Bir ucu boşalınca diğer uç devrilir.',21:'Ateş kartı fitili yakar, varil patlar.',23:'Patlama yakındaki varilleri de ateşler.',37:'Altın aslanı düşürürsen bölüm biter.',41:'Taş ağırdır. Sarsıntı kartı taşı çatlatır.',61:'Ateş buzu eritir. Buzun üstündekiler kolay kayar.',81:'Yavaşlatan kart hareketli platformu durma noktasına getirir.',89:'Kalkan geçince atış yap.',101:'Zincire dokun: kesici kart onu koparır.',103:'Gülleyi tutan halatı kes, gerisini gülle yapsın.',121:'Cam kolay kırılır ama hepsini kırman gerekir.',141:'Mıknatıs metal parçaları sana doğru çeker.',146:'Şimşek, tavandaki mıknatısı kapatır.',161:'Alev dokunduğu tahtaya sıçrar.',181:'Mıknatıs kapanınca tuttuğu her şey düşer.',201:'Kule dönüyor. Zamanı yavaşlat, açık yüzü bekle.',221:'Birden çok tuzak var. Kartlarını karıştır.',241:'Kristal ışıldar ama kırılgandır.',261:'Obsidyen iki ağır vuruşta çatlar.',281:'Son dünya. Öğrendiğin her şey burada.'};
ACT.kOyna=n=>{kN=+n;kD=(kN-1)/20|0;kOyun()};
function kOyun(){
 const L=BOLUM[kN-1];kDst=kDeste(L);kI=0;kSon='';kuleKapat();cur='koyun';close();scr.hidden=home.hidden=true;scr.className='';pl.hidden=false;pl.className='sg kly';equip();CM.equip({card:kDst[0].c.id,lv:kDst[0].lv});$('toast').className='';
 pl.innerHTML=`<div id="sgp"></div><div class="tp"><button class="btn2 fr" data-a="kpa" aria-label="Duraklat"><i></i></button><div class="kbs"><b>${kN}. ${L.ad}</b><span class="khd"></span></div><div class="ksy"></div></div><div class="tut" ${IPUCU[kN]?'':'hidden'}>${IPUCU[kN]||''}</div><div class="kdk"></div>`;
 kDk();CM.kule(kN,KUI,{});TW().setKart(kDst[0].c,kDst[0].lv);kBag()}
function kDk(){pl.querySelector('.kdk').innerHTML=kDst.map((x,i)=>{const y=yetenekler(x.c);return`<button class="fr ${i==kI?'sel':''} ${x.hak<1?'bit':''}" style="--b:${RARE[x.c.r][1]}" data-a="kKart:${i}" aria-label="${x.c.ad}, ${y.length?y.map(k=>YETENEK[k][0]).join(', '):'özel yetenek yok'}"><span data-t="${x.c.id}"></span>${x.hak<99?`<i class="hk">${x.hak}</i>`:''}</button>`}).join('')+`<p><b>${kDst[kI].c.ad}</b>${yetenekler(kDst[kI].c).map(k=>YETENEK[k][0]).join(', ')||'Standart atış'}</p>`;thumbs(pl)}
ACT.kKart=i=>{i=+i;if(kDst[i].hak<1){toast('Bu kartın hakkı bitti');return}kI=i;const x=kDst[i];CM.equip({card:x.c.id,lv:x.lv});TW().setKart(x.c,x.lv);SFX.play('slide',{gain:.3});kDk()};
const KUI={pop:(t,v,xy,k)=>pop(t,v,xy,k),stat:k=>{if(k!='throw')return;d().st.throws++;const e=pl.querySelector('.tut');if(e)e.hidden=true;const x=kDst[kI];if(x.hak<99&&--x.hak<1){/* hakkı biten karttan ilk uygun karta geç: atılan kart elden çıktıktan sonra */setTimeout(()=>{const j=kDst.findIndex(q=>q.hak>0);if(cur=='koyun'&&j>=0&&TW().on)ACT.kKart(j)},420)}kDk()},
 hud:h=>{const L=BOLUM[kN-1],a=`${h.k} / ${h.ger}`,b=`<big class="${h.kart<2?'az':''}">${h.kart}</big>kart<br><span class="${h.az?'az':''}">${h.sure?Math.max(0,Math.ceil(h.sure-h.t)):Math.floor(h.t)} sn</span>`,z=`${L.g=='k'?'Kırılan':L.g=='p'?'Patlayan':'Düşen'} ${a}`;if(z+b+h.yavas.toFixed(0)==kSon)return;kSon=z+b+h.yavas.toFixed(0);const e=pl.querySelector('.khd');if(!e)return;e.innerHTML=`${z}<u><i style="width:${Math.min(100,h.k/h.ger*100)}%"></i></u>`;pl.querySelector('.ksy').innerHTML=b},
 end:r=>{unbind();const L=BOLUM[r.n-1],K=d().kule,e0=K.s[r.n]||0;let X='',m=0;d().st.hits+=r.isabet;
  if(r.win){m=r.y[0]|r.y[1]<<1|r.y[2]<<2;const ilk=!(e0&1),o=kOdul(r.n),yeni=yil(e0|m)-yil(e0);K.s[r.n]=e0|m;K.son=r.n;if(ilk)d().st.kule++;d().st.yildiz+=yeni;sezon(yeni);const cx=Math.round((ilk?o.c:o.c*.2)*multK())+yeni*40;gain(cx,ilk?o.g||0:0,ilk?o.x:o.x/4);const S=[`${C}+${fmt(cx)}`];if(ilk){if(o.g)S.push(`${G}+${o.g}`);if(o.t){d().toz+=o.t;S.push(`+${o.t} parça`)}if(o.p){d().paket+=o.p;S.push(`+${o.p} paket`)}if(o.k)X=kartVer(KART[o.k-1],'Dünya ödülü')}SAVE.put();SFX.play('win',{gain:.32,flat:1});X=`<div class="kz">${S.map(q=>`<span>${q}</span>`).join('')}</div>`+X}else SAVE.put();
  const H=kHedef(L);modal(`<h2>${r.win?'Kule yıkıldı!':'Olmadı'}</h2><p class="soft">${r.n}. ${L.ad}</p>${r.win?`<div class="yil" aria-label="${yil(m)} yıldız">${[1,2,3].map(i=>i<=yil(m)?'★':'<i>★</i>').join('')}</div><ul class="yl">${H.map((h,i)=>`<li class="${m>>i&1?'on':''}">${h}${i==1?` (${r.atis})`:i==2?` (${Math.round(r.t)} sn)`:''}</li>`).join('')}</ul>`:`<p>${{koru:'Altın aslanı düşürdün.',sure:'Süre bitti.',kart:'Kartların bitti.'}[r.neden]} ${r.k} / ${r.ger} tamamlandı.</p>`}${X}
  ${r.win&&r.n<300?'<button class="btn red fr" data-a="kSonr">Sonraki bölüm</button>':''}<button class="btn ${r.win?'':'red'} fr" data-a="kTek">Tekrar oyna</button><button class="btn fr" data-a="kCik">Bölümlere dön</button>`,r.win?null:'#7a6a8a');thumbs(mod)}};
const multK=()=>{let x=1;if(SAVE.isVip())x*=1.25;if(ev()[2]=='coin')x*=ev()[3];return x};
ACT.kSonr=()=>{kN=Math.min(300,kN+1);kD=(kN-1)/20|0;close();kOyun()};ACT.kTek=()=>{close();kOyun()};ACT.kCik=()=>{close();unbind();CM.leave();cur='x';kEkran()};
ACT.kpa=()=>{if(!TW().on||TW().over||TW().paused||CM.S.kule!=1)return;TW().pause(true);const L=BOLUM[kN-1];modal(`<h2>Duraklatıldı</h2><ul class="yl">${kHedef(L).map(h=>`<li>${h}</li>`).join('')}</ul><button class="btn red fr" data-a="kDev">Devam et</button><button class="btn fr" data-a="kTek">Baştan başla</button><button class="btn fr" data-a="kSes">${SFX.on?'Sesi kapat':'Sesi aç'}</button><button class="btn fr" data-a="kCik">Bölümlere dön</button>`)};
ACT.kDev=()=>{close();TW().pause(false)};ACT.kSes=()=>{SFX.toggle();TW().pause(false);ACT.kpa()};
/* dokun: at · sürükle: çevresinde dolaş */
function kBag(){unbind();const a=$('sgp');let p=null;const bx=()=>a.getBoundingClientRect(),dn=e=>{SFX.start();if(p)return;a.setPointerCapture(e.pointerId);const b=bx();p={id:e.pointerId,x:e.clientX-b.left,y:e.clientY-b.top,m:0};p.x0=p.x;p.y0=p.y},mv=e=>{if(!p||e.pointerId!=p.id)return;const b=bx(),x=e.clientX-b.left,y=e.clientY-b.top;p.m=Math.max(p.m,Math.hypot(x-p.x0,y-p.y0));if(p.m>10)TW().bak((x-p.x)/b.width*1.7,(y-p.y)/b.height*1.6);p.x=x;p.y=y},up=e=>{if(!p||e.pointerId!=p.id)return;const q=p;p=null;if(q.m<=10&&e.type=='pointerup')TW().throwAt(q.x,q.y)};
 a.addEventListener('pointerdown',dn);a.addEventListener('pointermove',mv);a.addEventListener('pointerup',up);a.addEventListener('pointercancel',up);const kd=e=>{if(/^Digit[1-5]$/.test(e.code)&&kDst[e.code[5]-1])ACT.kKart(e.code[5]-1);if(e.code=='Escape')ACT.kpa();if(e.code=='ArrowLeft')TW().bak(.12,0);if(e.code=='ArrowRight')TW().bak(-.12,0)};addEventListener('keydown',kd);unb=()=>removeEventListener('keydown',kd)}

/* ---- sezon: her ay sıfırlanır, puan toplandıkça paket verir ---- */
const SZ=[[10,1],[30,1],[60,2],[100,2],[160,3],[240,4]];
const sezAy=()=>SAVE.day()/100|0;
function sezon(p){const z=d().sezon;if(z.ay!=sezAy())Object.assign(z,{ay:sezAy(),p:0,al:0});z.p+=p}
/* ---- kart kazanma: yeni kart koleksiyona girer, mükerrer kart parçaya dönüşür ---- */
function kartVer(c,b=''){const h=d().cards[c.id];d().adet[c.id]=(d().adet[c.id]||0)+1;let n;if(!h){d().cards[c.id]=1;n='Yeni kart!'}else{const p=PARCA[c.r];d().toz+=p;n=`Sende vardı: +${p} parça`}SAVE.put();return`<div class="kaz"><span data-t="${c.id}"></span><span>${b?b+'<br>':''}<b style="color:${RARE[c.r][1]}">${RARE[c.r][0]}</b><br><b>${c.ad}</b><br>${n}</span></div>`}
/* ---- hikâye: diğer modlardan bağımsız birinci şahıs macera ---- */
let sgN=0;
ACT.story=()=>{const S=d().saga;if(!sgN)sgN=Math.min(CHAPTERS.length,S.done+1);const c=CHAPTERS[sgN-1],o=sgN<=S.done+1,b=S.best[sgN],cp=S.cp&&S.cp[0]==sgN?S.cp[1]:0;cur='story';kuleKapat();home.hidden=pl.hidden=true;scr.hidden=false;scr.className='hk';
 const K=CARDS.find(x=>x.id==d().card),y=SKILL[K.fx]||SKILL.null,r=c.odul;
 scr.innerHTML=`<div class="hkb"><div class="hkt"><button class="back fr" data-a="back" aria-label="Geri">‹</button><img class="lg" src="assets/logo.webp" alt="KartMaster">${wallet()}</div><h1><img src="assets/h-baslik.webp" alt="Hikâye Görevleri"></h1><div class="hkr fr">Kırmızı Ayın Mührü</div>
 <div class="hkc"><button data-a="sgx:-1" aria-label="Önceki bölüm" ${sgN>1?'':'disabled'}>‹</button><div><b>Bölüm ${sgN}</b><em>${c.ad}</em></div><button data-a="sgx:1" aria-label="Sonraki bölüm" ${sgN<CHAPTERS.length?'':'disabled'}>›</button></div>
 <div class="yol">${CHAPTERS.map((k,i)=>{const n=i+1,ok=n<=S.done+1;return`<button class="nd fr ${ok?n<=S.done?'ok':'yeni':'kl'} ${n==sgN?'sec':''}" style="left:${10+i*20}cqw;top:${i%2?11:4}cqw" data-a="sg:${n}" aria-label="Bölüm ${n}, ${n<=S.done?'tamamlandı':ok?'açık':'kilitli'}">${n}${ok?`<small>${n<=S.done?'✓':'Yeni'}</small>`:'<img src="assets/i-kilit.webp" alt="">'}</button>`}).join('')}</div></div>
 <div class="hkd fr"><img class="sahne" src="assets/s${sgN}.webp" alt="${c.yer}"><div class="ust"><span class="tr">${c.yer}</span>${b?`<span class="soft">En iyi süre ${Math.floor(b/60)}:${String(Math.floor(b%60)).padStart(2,'0')}</span>`:''}</div><p style="text-align:left">${o?c.oz:'Kilitli. Önce önceki bölümü tamamla.'}</p>
 <div class="odl"><b>${b?'Ödüller (alındı)':'İlk bitirme ödülü'}</b><div>${[['i-altin',fmt(r.coin)],['elmas',r.gem],['i-exp',fmt(r.xp)],r.kart?['k:'+r.kart,'Buz Kristali']:0,r.suit?['eller','Muhafız Eli']:0].filter(Boolean).map(([i,t])=>`<span class="fr">${i[1]==':'?`<span data-t="${i.slice(2)}"></span>`:`<img src="assets/${i}.webp" alt="">`}${t}</span>`).join('')}</div></div>
 <button class="gb" data-a="sgo:${cp}" ${o?'':'disabled'} aria-label="Bölüme başla"><img src="assets/h-basla.webp" alt=""></button>${cp&&o?`<button class="btn fr" data-a="sgo:0">Baştan başla</button><p class="soft">Göreve Başla, son kayıt noktasından devam eder.</p>`:''}<p class="soft">Elindeki kart: <b>${K.ad}</b>. Yeteneği ${y[0]}: ${y[1].toLocaleLowerCase('tr')}. <button class="lnk" data-a="cards">Kartı değiştir</button></p></div>`;
 thumbs();if(CM.S.menu?.view!='none')CM.menu('none')};
ACT.sg=n=>{sgN=+n;ACT.story()};ACT.sgx=v=>{sgN=clamp(sgN+ +v,1,CHAPTERS.length);ACT.story()};
/* savaşta kullanılacak dört kart: eldeki kart ve sahip olunan en güçlüler */
let deck=[],SGc=0;const SG=()=>CM.SAGA;
const mkDeck=()=>{const own=CARDS.filter(c=>d().cards[c.id]&&c.id!=d().card).sort((a,b)=>b.r-a.r||d().cards[b.id]-d().cards[a.id]),D=[CARDS.find(c=>c.id==d().card)];for(const c of own)if(D.length<4&&!D.some(x=>x.fx==c.fx))D.push(c);for(const c of own)if(D.length<4&&!D.includes(c))D.push(c);return D};
ACT.sgo=c=>saga(sgN,+c);
function saga(n,cp){
 deck=mkDeck();SGc=0;close();home.hidden=scr.hidden=true;pl.hidden=false;pl.className='sg';hudH='';equip();$('toast').className='';
 pl.innerHTML=`<div id="sgp"></div><div class="mk"></div><div class="kan"></div><div class="tp"><button class="btn2 fr" data-a="sgd" aria-label="Duraklat"><i></i></button><div class="ob"><b></b><span></span></div><div class="pus"><i></i><span></span></div></div><div class="bs"></div><div class="tut" hidden></div>
 <div class="can"><u class="hp"><i></i></u><u class="en"><i></i></u></div><div class="dk">${deck.map((c,i)=>`<button class="fr ${i?'':'sel'}" style="--b:${RARE[c.r][1]}" data-a="sgk:${i}" aria-label="${c.ad} kartını seç"><span data-t="${c.id}"></span></button>`).join('')}</div>
 <div class="stk"><i></i></div><button class="rb kc fr" data-a="sgdash">Kaç</button><button class="rb eg fr" data-a="sgcr">Eğil</button><button class="rb yt fr" data-a="sgarm"></button><button class="et fr" data-a="sgact" hidden></button><div class="alt"></div><div class="bant"></div><button class="gec fr" data-a="sgskip" hidden>Geç</button>`;
 thumbs(pl);yt();CM.story(n,cp,UIS,d().cards[deck[0].id]);bindP()}
const q1=s=>pl.querySelector(s),yt=()=>{const c=deck[SGc],y=SKILL[c.fx]||SKILL.null,e=q1('.yt');if(e)e.innerHTML=`<b>${y[0]}</b><u><i></i></u>`};
ACT.sgk=i=>{if(SGc==i)return;SGc=+i;const c=deck[SGc];CM.equip({card:c.id,lv:d().cards[c.id]});SG().setCard(d().cards[c.id]);pl.querySelectorAll('.dk button').forEach((b,k)=>b.classList.toggle('sel',k==SGc));yt();SFX.play('slide',{gain:.3})};
ACT.sgdash=()=>SG().dash();ACT.sgcr=()=>SG().crouch();ACT.sgarm=()=>SG().arm();ACT.sgact=()=>SG().act();ACT.sgskip=()=>SG().skip();
ACT.sgd=()=>{if(SG().over||SG().paused)return;SG().pause(true);modal(`<h2>Duraklatıldı</h2><button class="btn red fr" data-a="sgres">Devam et</button><button class="btn fr" data-a="sgre">Kayıt noktasından başla</button><button class="btn fr" data-a="sgmute">${SFX.on?'Sesi kapat':'Sesi aç'}</button><button class="btn fr" data-a="sgq">Bölümden çık</button>`)};
ACT.sgres=()=>{close();SG().pause(false)};ACT.sgmute=()=>{SFX.toggle();SG().pause(false);ACT.sgd()};ACT.sgre=()=>saga(sgN,SG().cp);ACT.sgq=()=>{close();unbind();CM.leave();cur='x';ACT.story()};ACT.sgn=()=>{sgN=Math.min(CHAPTERS.length,sgN+1);unbind();CM.leave();close();cur='x';ACT.story()};
/* parmak: sol alt yürüme çubuğu, diğer yer sürükle bak / dokun at */
let P0={},unb=null;const unbind=()=>{unb&&unb();unb=null};
function bindP(){unbind();const a=$('sgp'),k=q1('.stk'),kn=k.firstElementChild;P0={};const box=()=>a.getBoundingClientRect();
 const dn=e=>{SFX.start();if(!SG().on)return;a.setPointerCapture(e.pointerId);const b=box(),x=e.clientX-b.left,y=e.clientY-b.top;const st=x<b.width*.46&&y>b.height*.52&&!Object.values(P0).some(p=>p.s);P0[e.pointerId]={x,y,x0:x,y0:y,t:performance.now(),s:st,m:0};if(st){k.style.left=x+'px';k.style.top=y+'px';k.classList.add('on')}};
 const mv=e=>{const p=P0[e.pointerId];if(!p)return;const b=box(),x=e.clientX-b.left,y=e.clientY-b.top;if(p.s){let dx=(x-p.x0)/46,dy=(y-p.y0)/46;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}p.m=Math.max(p.m,l);kn.style.transform=`translate(${dx*34}px,${dy*34}px)`;SG().stick(l<.12?0:dx,l<.12?0:-dy)}else{p.m=Math.max(p.m,Math.hypot(x-p.x0,y-p.y0));if(p.m>9)SG().look((x-p.x)*.0058*400/b.width,(y-p.y)*.0046*400/b.width)}p.x=x;p.y=y};
 const up=e=>{const p=P0[e.pointerId];if(!p)return;delete P0[e.pointerId];if(p.s){k.classList.remove('on');k.style.left=k.style.top='';kn.style.transform='';SG().stick(0,0);if(p.m<.15&&performance.now()-p.t<260)SG().throwAt(p.x0,p.y0)}else if(p.m<=9&&performance.now()-p.t<420)SG().throwAt(p.x,p.y)};
 a.addEventListener('pointerdown',dn);a.addEventListener('pointermove',mv);a.addEventListener('pointerup',up);a.addEventListener('pointercancel',up);
 const kd=e=>{if(!SG().on||e.repeat)return;const c=e.code;SG().key(c,true);if(c=='Space'||c=='ShiftLeft'){e.preventDefault();SG().dash()}if(c=='KeyC')SG().crouch();if(c=='KeyQ')SG().arm();if(c=='KeyE'||c=='Enter')SG().act();if(/^Digit[1-4]$/.test(c)&&deck[c[5]-1])ACT.sgk(c[5]-1);if(c=='Escape')ACT.sgd()},ku=e=>SG().key(e.code,false);addEventListener('keydown',kd);addEventListener('keyup',ku);unb=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku)}}
/* motorun arayüz çağrıları */
const UIS={
 obj:t=>{const e=q1('.ob b');if(e){e.textContent=t;e.parentNode.hidden=!t}},tut:t=>{const e=q1('.tut');if(e){e.textContent=t;e.hidden=!t}},
 sub:(t,w)=>{const e=q1('.alt');if(e)e.innerHTML=t?`${w?`<b>${esc(w)}</b>`:''}${esc(t)}`:''},cine:v=>{pl.classList.toggle('cine',v);const g=q1('.gec');if(g)g.hidden=!v},
 near:t=>{const e=q1('.et');if(e){e.hidden=!t;e.textContent=t||''}},hurt:a=>{const e=q1('.kan');if(e){e.style.setProperty('--a',-a+'rad');e.className='kan';void e.offsetWidth;e.className='kan on'}},pop:(t,v,at,k)=>{if(at){const s=CM.project(at),c=SG().view(),f=V.dot(V.sub(at,[c[12],c[13],c[14]]),M.dir(c,[0,0,-1]));if(f<0)return;pop(t,v,s,k)}else pop(t,v,null,k)},
 read:(t,b,f)=>{modal(`<h2>${t}</h2><div class="mek">${b.map(x=>`<p>${x}</p>`).join('')}</div><button class="btn red fr" data-a="okudum">Devam et</button>`,'#e8c98a');ACT.okudum=()=>{close();f()}},
 check:(n,c)=>{d().saga.cp=[n,c];SAVE.put();toast('Kayıt noktası')},stat:k=>{if(k=='foe')d().st.foes++},boss:(f,n)=>{bossF=f;const e=q1('.bs');if(e)e.innerHTML=f?`<b>${n}</b><u><i></i></u>`:''},
 hud:h=>{const e=q1('.hp i');if(!e)return;e.style.width=h.hp*100+'%';q1('.en i').style.width=h.en*100+'%';const y=q1('.yt');y.classList.toggle('on',h.armed);y.classList.toggle('off',h.en<.4&&!h.armed);const yi=y.querySelector('i');if(yi)yi.style.width=Math.min(1,h.en/.4)*100+'%';const g=q1('.eg');g.classList.toggle('on',h.cr);g.textContent=h.hid?'Gizli':h.cr?'Kalk':'Eğil';q1('.kc').classList.toggle('off',h.cd>0);
  const p=q1('.pus');p.hidden=!h.cmp||h.cmp.d<1.4;if(h.cmp){p.firstElementChild.style.transform=`rotate(${-h.cmp.a}rad)`;p.lastElementChild.textContent=Math.round(h.cmp.d)+' m'}
  if(bossF){const b=q1('.bs i');if(b)b.style.width=bossF.hp/bossF.max*100+'%';const bb=q1('.bs');bb.classList.toggle('kl',bossF.shield>0)}
  const W=$('stage').clientWidth,H=$('stage').clientHeight;q1('.mk').innerHTML=h.marks.map(m=>{if(!m.f||m.x<0||m.x>W)return m.al&&(m.atk||!m.f)?`<i class="yon ${m.atk?'at':''}" style="transform:rotate(${-m.a}rad)"></i>`:'';if(m.boss)return'';if(m.sus!=null)return m.sus>.02?`<i class="goz" style="left:${m.x}px;top:${m.y}px;--s:${m.sus}">${m.sus>.6?'!':'?'}</i>`:'';return m.hp<1&&!m.clone?`<u class="cb" style="left:${m.x}px;top:${Math.max(60,m.y)}px"><i style="width:${m.hp*100}%"></i></u>`:''}).join('')},
 end:r=>{unbind();const c=CHAPTERS[r.no-1],S=d().saga,o=c.odul;let X='',coin=0,gem=0,xp=0;
  if(r.win){const ilk=r.no>S.done;S.cp=null;if(r.tam)S.best[r.no]=Math.min(S.best[r.no]||1e9,Math.round(r.t));if(ilk){S.done=r.no;d().st.saga=S.done;d().paket+=2;sezon(8);X+='<p><b>2 kart paketi</b> kazandın. Mağazada aç.</p>';coin=o.coin;gem=o.gem;xp=o.xp;if(o.kart){const k=CARDS.find(x=>x.id==o.kart),h=d().cards[k.id];d().cards[k.id]=h?Math.min(5,h+1):1;X+=`<div class="kaz"><span data-t="${k.id}"></span><span>${h?'Seviye atladı':'Yeni kart'}<br><b>${k.ad}</b></span></div>`}if(o.suit&&!d().suits.includes(o.suit)){d().suits.push(o.suit);X+='<p><b>Gölge Muhafızı Eli</b> kostümü kazanıldı. El Kostümleri bölümünden takabilirsin.</p>'}}else{coin=Math.round(o.coin*.2);xp=Math.round(o.xp*.2)}gain(coin,gem,xp);SFX.play('win',{gain:.32,flat:1})}else SAVE.put();
  const is=r.thr?Math.min(100,Math.round(r.hit/r.thr*100)):0;
  modal(`<h2>${r.win?'Bölüm tamamlandı':'Yenildin'}</h2>${r.win?`<p class="soft">Bölüm ${r.no}: ${c.ad}</p>`:'<p>Son kayıt noktasından yeniden deneyebilirsin.</p>'}<div class="stat fr"><span>Süre</span><b>${Math.floor(r.t/60)}:${String(Math.floor(r.t%60)).padStart(2,'0')}</b><span>Yenilen düşman</span><b>${r.kill}</b><span>İsabet</span><b>%${is}</b>${r.win?`<span>Kalan can</span><b>${r.hp}</b>`:''}</div>${r.win?`<div class="kz"><span>${C}+${fmt(coin)}</span>${gem?`<span>${G}+${gem}</span>`:''}</div>`:''}${X}${r.win?r.no<CHAPTERS.length?'<button class="btn red fr" data-a="sgn">Sonraki bölüm</button>':'<p>Yeni bölümler hazırlanıyor.</p>':`<button class="btn red fr" data-a="sgre">Tekrar dene</button>`}<button class="btn fr" data-a="sgq">Bölüm ekranına dön</button>`,r.win?null:'#a03030');thumbs(mod)}};
let bossF=null;
/* ---- günlük mücadele ---- */
ACT.daily=()=>{const D=d().daily,ok=D.day==SAVE.day();open('daily','Günlük Mücadele',body(`<div class="row fr"><div><b>Bugünün mücadelesi</b><span>${goalText(dailyCfg(SAVE.day())).join(' · ')}</span></div></div>
 <div class="stat fr"><span>Seri</span><b>${D.streak} gün</b><span>Bugünkü en iyi puan</span><b>${ok?fmt(D.score):'Oynanmadı'}</b><span>Rekor puan</span><b>${fmt(D.best)}</b></div>
 <p class="soft">Mücadele her gün değişir. İlk kez bitirince 1.500 altın ve 15 elmas alırsın; sonra puanını yükseltmek için tekrar oynayabilirsin.</p><button class="btn red fr" data-a="start:daily:0">Mücadeleye başla</button>`))};
/* ---- düello ---- */
ACT.duel=()=>open('duel','Düello',body(`<div class="row fr" style="--b:#ff3a30"><div><b>Aynı telefonda iki oyuncu</b><span>Sırayla beşer kart atarsınız. Telefonu elden ele verin; en çok puanı toplayan kazanır.</span></div></div>
 <div class="stat fr" style="--b:#3a8bff"><span>İsabet</span><b>${PAY.hit}</b><span>Tam isabet</span><b>${PAY.bull}</b><span>Hareketli hedef</span><b>${PAY.move}</b><span>Tek kartla iki hedef</span><b>${PAY.chain}</b></div>
 <button class="btn red fr" data-a="start:duel:0">Düelloyu başlat</button>
 <p class="soft">Uzaktaki oyunculara karşı çevrimiçi eşleşme henüz yok. Bunun için oyuna bir sunucu eklenmesi gerekiyor.</p>`));
/* ---- kurtarma ---- */
ACT.rescue=()=>{const f=$('rescue');f.hidden=false;if(!f.src)f.src='kurtarma.html';CM.hide(true)};
addEventListener('message',e=>{if(e.source!=$('rescue').contentWindow||!e.data)return;const m=e.data;
 if(m.km=='coin'&&isFinite(m.v)){const x=m.v-d().kmk;d().kmk=m.v;if(x>0&&x<2000)gain(x,0,x/10);else SAVE.put()}
 if(m.km=='out'){$('rescue').hidden=true;CM.hide(false);showHome()}});

/* ---- kartlar ---- */
const lvCost=c=>Math.round((c.no?[900,2600,7000,16000,40000][c.r]:c.fiyat||20000)*.22+400)*(d().cards[c.id]||1);
const price=c=>c.odul?'':c.elmas?`${G}${c.elmas}`:`${C}${fmt(c.fiyat)}`;
const kart=(c,a)=>{const o=d().cards[c.id];return`<button class="kart fr ${o?'':'no'} ${d().card==c.id?'sel':''}" style="--b:${RARE[c.r][1]}" data-a="${a}:${c.id}"><span data-t="${c.id}"></span><b>${c.ad}</b><small>${d().card==c.id?'Elinde':o?'Seviye '+o:c.no?'Kilitli':RARE[c.r][0]}</small>${d().adet[c.id]>1?`<i class="ad">x${d().adet[c.id]}</i>`:''}</button>`};
/* küçük resimler görünür oldukça çizilir */
const tq=[];let tqOn=0;const tCiz=()=>{tqOn=0;const t0=performance.now();while(tq.length&&performance.now()-t0<14){const e=tq.shift();if(e.isConnected)e.replaceWith(CARDART.thumb(e.dataset.t))}if(tq.length&&!tqOn){tqOn=1;requestAnimationFrame(tCiz)}};
const tG='IntersectionObserver'in window?new IntersectionObserver(E=>{for(const e of E)if(e.isIntersecting){tG.unobserve(e.target);tq.push(e.target)}if(tq.length&&!tqOn){tqOn=1;requestAnimationFrame(tCiz)}},{rootMargin:'200px'}):null;
const thumbs=(r=scr)=>{const L=[...r.querySelectorAll('[data-t]')];if(L.length>14&&tG)L.forEach(e=>tG.observe(e));else L.forEach(e=>e.replaceWith(CARDART.thumb(e.dataset.t)))};
let kF='hep';ACT.kF=v=>{kF=v;ACT.cards()};
ACT.cards=()=>{equip();const S=KART.filter(c=>d().cards[c.id]).length,F=[['hep','Hepsi'],...RARE.map((q,i)=>[''+i,q[0]]),['sen','Sende'],['kls','Klasik']],L=kF=='kls'?CARDS.filter(c=>!c.no):KART.filter(c=>kF=='hep'||(kF=='sen'?d().cards[c.id]:c.r==+kF));
 open('cards','Kartlarım',body(`<div class="kst">${RARE.map((q,i)=>`<div class="fr" style="--b:${q[1]}"><b>${q[0]}</b><span>${KART.filter(c=>c.r==i&&d().cards[c.id]).length} / ${KART.filter(c=>c.r==i).length}</span></div>`).join('')}</div><div class="row fr"><div><b>${S} / 100 kart</b><span>${fmt(d().toz)} parça · ${d().paket} açılmamış paket</span></div><button class="btn red fr" data-a="shop:paket">Paket aç</button></div>
 <div class="grid">${L.map(c=>kart(c,'card')).join('')||'<p>Burada henüz kart yok.</p>'}</div>`),'none',`<div class="tabs">${F.map(([k,n])=>`<button class="fr ${k==kF?'on':''}" ${k>='0'&&k<='4'?`style="--b:${RARE[k][1]}"`:''} data-a="kF:${k}">${n}</button>`).join('')}</div>`);scr.querySelector('.tabs .on')?.scrollIntoView({inline:'center',block:'nearest'});thumbs()};
ACT.card=(id,b,ret)=>{const c=CARDS.find(x=>x.id==id),o=d().cards[id],bk=ret||(cur=='shop'?()=>ACT.shop('kart'):cur=='card'?backTo:cur=='kule'?()=>kEkran():ACT.cards),y=yetenekler(c),n=(d().adet[id]||0)+(o&&!d().adet[id]?1:0),ds=d().deste.includes(id);
 CM.equip({card:id,lv:o||1});open('card','',`<div class="det kd fr" style="--b:${RARE[c.r][1]}"><div class="kb2"><span class="nad">${RARE[c.r][0]}${c.no?` · No ${c.no}`:' · Klasik deste'}</span><span class="soft">${o?`${n} adet`:'Kilitli'}</span><h2>${c.ad}</h2></div>
 <ul class="yt2">${y.length?y.map(k=>`<li><b>${YETENEK[k][0]}</b> ${y.length==1&&c.not?c.not:YETENEK[k][1]}</li>`).join(''):'<li>Özel yeteneği yok, standart atış yapar.</li>'}</ul>${y.length&&c.r?`<p class="soft">Kulede bölüm başına ${HAK[c.r]} kez${c.r<2?', önerildiği bölümde sınırsız':''}. Hikâyede ${(SKILL[c.fx]||SKILL.null)[0]}.</p>`:''}
 ${o?`<div class="lvl" aria-label="Seviye ${o} / 5">${[1,2,3,4,5].map(i=>`<i class="${i<=o?'on':''}"></i>`).join('')}</div>`:''}
 <div class="bts"><button class="btn fr" data-a="pre:fly">Fırlatmayı izle</button><button class="btn fr" data-a="pre:hit">Çarpmayı gör</button>
 ${o?`<button class="btn red fr" data-a="hold:${id}" ${d().card==id?'disabled':''}>${d().card==id?'Elinde':'Eline al'}</button><button class="btn fr" data-a="dst:${id}">${ds?'Desteden çıkar':'Desteye ekle'}</button><button class="btn fr" data-a="up:${id}" ${o>=5?'disabled':''}>${o>=5?'En üst seviye':`Geliştir ${C}${fmt(lvCost(c))}`}</button>`:c.no?`<button class="btn red fr" data-a="uret:${id}" ${d().toz<URET[c.r]?'disabled':''}>Üret: ${fmt(URET[c.r])} parça</button>`:`<button class="btn red fr" data-a="buy:${id}">Satın al ${price(c)}</button>`}</div></div>`,'card');backTo=bk};
ACT.dst=id=>{const D=d().deste,i=D.indexOf(id);if(i>=0)D.splice(i,1);else{if(D.length>=3)D.shift();D.push(id)}SAVE.put();toast(i>=0?'Desteden çıktı':'Kule destene eklendi');again(id)};
ACT.uret=id=>{const c=CARDS.find(x=>x.id==id);if(d().cards[id]||d().toz<URET[c.r])return;d().toz-=URET[c.r];d().cards[id]=1;d().adet[id]=1;SAVE.put();SFX.play('win',{gain:.28,flat:1});toast(c.ad+' üretildi');again(id);CM.preview('hit')};
ACT.pre=k=>CM.preview(k);
const again=id=>{const b=backTo;ACT.card(id,null,b)};
ACT.hold=id=>{d().card=id;SAVE.put();toast('Kart eline alındı');again(id)};
ACT.buy=id=>{const c=CARDS.find(x=>x.id==id);if(!pay(c.elmas?0:c.fiyat,c.elmas||0))return;d().cards[id]=1;d().card=id;SAVE.put();SFX.play('win',{gain:.25,flat:1});toast(c.ad+' koleksiyonunda ve elinde');again(id)};
ACT.up=id=>{const c=CARDS.find(x=>x.id==id);if(!pay(lvCost(c)))return;d().cards[id]++;SAVE.put();CM.equip({card:id,lv:d().cards[id]});again(id);CM.preview('hit');toast('Seviye '+d().cards[id])};

/* ---- el kostümleri ---- */
let pickS=null,tabS='kostum';
ACT.suits=()=>{pickS=null;tabS='kostum';suits()};
ACT.st=v=>{tabS=v;pickS=null;suits()};
ACT.sel=id=>{pickS=id;suits();if(tabS=='atis')CM.preview('throw')};
function suits(){
 const A=tabS=='kostum'?SUITS:THROWS,own=tabS=='kostum'?d().suits:d().throws,key=tabS=='kostum'?'suit':'thr',id=pickS||d()[key],c=A.find(x=>x.id==id),o=own.includes(id);
 equip();CM.equip({[key]:id});
 open('suits','El Kostümleri',`<div class="det fr" style="--b:${c.hex||'#f0b94a'}"><div class="suits">${A.map(s=>`<button class="fr ${s.id==id?'sel':''} ${own.includes(s.id)?'':'off'}" style="--b:${s.hex||'#f0b94a'}" data-a="sel:${s.id}"><i></i>${s.ad}</button>`).join('')}</div>
 <div><h2>${c.ad}</h2><p class="soft">${c.not}</p></div><div class="bts"><button class="btn fr" data-a="pre:throw">Atışı izle</button>${o?`<button class="btn red fr" data-a="wear" ${d()[key]==id?'disabled':''}>${d()[key]==id?'Kullanılıyor':'Kullan'}</button>`:`<button class="btn red fr" data-a="buyS" ${c.odul?'disabled':''}>${c.odul?'Hikâyede kazanılır':'Satın al '+price(c)}</button>`}</div></div>`,'hand',
 `<div class="tabs"><button class="fr ${tabS=='kostum'?'on':''}" data-a="st:kostum">Kostümler</button><button class="fr ${tabS=='atis'?'on':''}" data-a="st:atis">Atış hareketleri</button></div>`)}
ACT.wear=()=>{const k=tabS=='kostum'?'suit':'thr';if(pickS)d()[k]=pickS;SAVE.put();toast('Kullanılıyor');suits()};
ACT.buyS=()=>{const K=tabS=='kostum',c=(K?SUITS:THROWS).find(x=>x.id==pickS);if(c.odul||!pay(c.elmas?0:c.fiyat,c.elmas||0))return;(K?d().suits:d().throws).push(c.id);d()[K?'suit':'thr']=c.id;SAVE.put();SFX.play('win',{gain:.25,flat:1});toast(c.ad+' artık senin');suits()};

/* ---- mağaza ---- */
const PACKS=[{id:'bronz',ad:'Savaşçı Paketi',c:3000,g:0,w:[60,27,10,2.5,.5]},{id:'altin',ad:'Ejderha Paketi',c:0,g:120,w:[0,62,29,7.5,1.5]}];
const cek=w=>{let r=Math.random()*w.reduce((a,b)=>a+b,0),k=0;while(k<4&&(r-=w[k])>0)k++;const L=KART.filter(c=>c.r==k);return L[Math.random()*L.length|0]};
ACT.shop=t=>{t=t||'paket';t=t=='kaz'?'paket':t;equip();const T=[['paket','Paketler'],['kart','Kartlar'],['el','El'],['para','Para']];
 const H={
 paket:()=>`<div class="row pk fr" style="--b:#ffd35c"><img src="assets/magaza.webp" alt=""><div><b>Kazandığın paketler: ${d().paket}</b><span>Hikâye, kule, düello, günlük mücadele ve sezon ödüllerinden gelir. Şanslar Savaşçı Paketi ile aynıdır.</span></div><button class="btn red fr" data-a="pack:kaz" ${d().paket?'':'disabled'}>${d().paket?'Paketi aç':'Paketin yok'}</button></div>`+PACKS.map(p=>`<div class="row pk fr" style="--b:${p.g?'#ff4d5e':'#b56cff'}"><img src="assets/magaza.webp" alt=""><div><b>${p.ad}</b><span>1 rastgele kart. Şanslar: ${p.w.map((w,i)=>w?`${RARE[i][0]} %${String(w).replace('.',',')}`:'').filter(Boolean).join(', ')}. Sende olan çıkarsa parçaya dönüşür.</span></div><button class="btn red fr" data-a="pack:${p.id}">${p.g?G+p.g:C+fmt(p.c)}</button></div>`).join(''),
 kart:()=>{const L=CARDS.filter(c=>!c.no&&!d().cards[c.id]);return L.length?`<div class="grid">${L.map(c=>kart(c,'card').replace(`<small>${RARE[c.r][0]}</small>`,`<small>${c.elmas?c.elmas+' elmas':fmt(c.fiyat)+' altın'}</small>`).replace(' no ',' ')).join('')}</div>`:'<p>Klasik destenin hepsi sende. Koleksiyon kartları paketten çıkar.</p>'},
 el:()=>[...SUITS.map(s=>['kostum',s,d().suits]),...THROWS.map(s=>['atis',s,d().throws])].filter(([,s,o])=>!o.includes(s.id)&&!s.odul).map(([k,s])=>`<button class="row fr" style="--b:${s.hex||'#f0b94a'}" data-a="goS:${k}:${s.id}"><div><b>${s.ad}</b><span>${k=='atis'?'Atış hareketi. ':'El kostümü. '}${s.not}</span></div><b class="kz">${s.elmas?s.elmas+' elmas':fmt(s.fiyat)+' altın'}</b></button>`).join('')||'<p>Bütün kostümler ve hareketler sende.</p>',
 para:()=>[[20,1500],[60,5000],[150,14000]].map(([g,c])=>`<div class="row fr"><div><b>${fmt(c)} altın</b><span>Elmasını altına çevir</span></div><button class="btn red fr" data-a="exch:${g}:${c}">${G}${g}</button></div>`).join('')+`<div class="row fr" style="--b:#b56cff"><div><b>Elmas nasıl kazanılır?</b><span>Seviye atla, hikâye bölümlerini bitir, günlük giriş ve ödülleri topla. Oyunda gerçek parayla satış yok.</span></div></div>`};
 open('shop','Mağaza',body(H[t]()),'none',`<div class="tabs">${T.map(([k,n])=>`<button class="fr ${k==t?'on':''}" data-a="shop:${k}">${n}</button>`).join('')}</div>`);thumbs()};
ACT.goS=v=>{const[k,id]=v.split(':');tabS=k;pickS=id;suits();backTo=()=>ACT.shop('el')};
ACT.exch=v=>{const[g,c]=v.split(':').map(Number);if(!pay(0,g))return;gain(c);toast('+'+fmt(c)+' altın');ACT.shop('para')};
/* paket açılışı: önce nadirlik ışığı, sonra kart döner */
ACT.pack=id=>{const kz=id=='kaz',p=kz?PACKS[0]:PACKS.find(x=>x.id==id);if(kz){if(!d().paket)return;d().paket--}else if(!pay(p.c,p.g))return;const c=cek(p.w),v=kartVer(c),q=RARE[c.r];ACT.shop('paket');SFX.play('slide',{gain:.4});setTimeout(()=>SFX.play(c.r>3?'kukre':c.r>1?'gong':'good',{gain:.4,flat:1}),650);
 modal(`<div class="ac r${c.r}" style="--b:${q[1]}"><i></i><div><span data-t="${c.id}"></span></div></div><div class="acy"><h2 style="color:${q[1]}">${q[0]}</h2>${v.replace(/<span data-t[^>]*><\/span>/,'')}</div>${kz&&d().paket?'<button class="btn red fr" data-a="pack2">Sonraki paket</button>':''}<button class="btn ${kz&&d().paket?'':'red'} fr" data-a="close">Tamam</button>`,q[1]);thumbs(mod)};ACT.pack2=()=>{close();ACT.pack('kaz')};

/* ---- giriş, ödül, etkinlik, sıralama ---- */
ACT.login=()=>{const L=d().login,due=loginDue(),n=L.n%7;open('login','Günlük Giriş',body(`<p class="soft">Her gün gir, ödülün büyüsün.${SAVE.isVip()?' VIP olduğun için ödüller 2 kat.':''}</p><div class="days">${DAILY.map(([c,g],i)=>{const al=due?i<n:i<(L.n%7||7);return`<div class="fr ${al?'al':due&&i==n?'bu':''}">${i+1}. gün<img src="assets/${g?'elmas':'altin'}.webp" alt="">${fmt(c)}${g?`<br>+${g} elmas`:''}</div>`}).join('')}</div><button class="btn red fr" data-a="claimL" ${due?'':'disabled'}>${due?'Bugünün ödülünü al':'Bugün alındı, yarın gel'}</button>`))};
ACT.claimL=()=>{if(!loginDue())return;const L=d().login,[c,g]=DAILY[L.n%7],k=SAVE.isVip()?2:1;L.n++;L.day=SAVE.day();gain(c*k,g*k);SFX.play('win',{gain:.25,flat:1});toast(`+${fmt(c*k)} altın${g?`, +${g*k} elmas`:''}`);ACT.login()};
ACT.sezAl=()=>{const z=d().sezon;if(z.al>=SZ.length||z.p<SZ[z.al][0])return;const n=SZ[z.al++][1];d().paket+=n;SAVE.put();toast(`+${n} kart paketi`);ACT.rewards()};
ACT.rewards=()=>{sezon(0);const z=d().sezon,k=SZ[z.al];open('rewards','Ödüller',body(`<div class="row fr" style="--b:#b56cff"><div><b>Sezon ödülleri</b><span>${k?`${z.p} / ${k[0]} sezon puanı. Kule yıldızı 1, düello 1, günlük mücadele 4, hikâye bölümü 8 puan. Her ay sıfırlanır.`:'Bu ayın bütün ödüllerini aldın.'}</span></div><button class="btn ${k&&z.p>=k[0]?'red':''} fr" data-a="sezAl" ${k&&z.p>=k[0]?'':'disabled'}>${k?k[1]+' paket':'Bitti'}</button></div>`+ACH.map(([id,t,s,k,n,c,g])=>{const v=Math.min(n,d().st[k]),ok=v>=n,al=d().ach[id];return`<div class="row fr ${al?'off':''}" ${ok&&!al?'style="--b:#ff4a2a"':''}><div><b>${t}</b><span>${s}. ${fmt(v)} / ${fmt(n)}</span></div><button class="btn ${ok&&!al?'red':''} fr" data-a="claim:${id}" ${ok&&!al?'':'disabled'}>${al?'Alındı':`${C}${fmt(c)}${g?G+g:''}`}</button></div>`}).join('')))};
ACT.claim=id=>{const a=ACH.find(x=>x[0]==id);if(d().ach[id]||d().st[a[3]]<a[4])return;d().ach[id]=1;gain(a[5],a[6]);SFX.play('win',{gain:.25,flat:1});toast(`+${fmt(a[5])} altın${a[6]?`, +${a[6]} elmas`:''}`);ACT.rewards()};
ACT.events=()=>{const t=new Date().getDay();open('events','Etkinlikler',body(`<p class="soft">Bugünün etkinliği kendiliğinden etkin. Her gün gece yarısı değişir.</p>`+[0,1,2,3,4,5,6].map(i=>{const k=(t+i)%7,e=EVENTS[k];return`<div class="row fr ${i?'off':''}" ${i?'':'style="--b:#ff4a2a"'}><div><b>${e[0]}</b><span>${e[1]}</span></div><b>${i?i==1?'Yarın':i+' gün sonra':'Bugün'}</b></div>`}).join('')+`<button class="btn red fr" data-a="levels">Etkinlikte oyna</button>`))};
ACT.rank=()=>{const s=d().st;open('rank','Sıralama',body(`<p class="soft">Bunlar senin rekorların. Başka oyuncularla sıralama, çevrimiçi sistemle birlikte gelecek.</p><div class="stat fr">${[['Tek bölüm puan rekoru',fmt(s.best)],['Günlük mücadele rekoru',fmt(d().daily.best)],['Kule bölümü',s.kule+' / 300'],['Kule yıldızı',s.yildiz+' / 900'],['Kart koleksiyonu',KART.filter(c=>d().cards[c.id]).length+' / 100'],['Şişe atışı yıldızı',Object.values(d().stars).reduce((a,b)=>a+b,0)],['Bitirilen bölüm',Object.keys(d().stars).length+' / '+LEVELS],['Hikâye bölümü',d().saga.done+' / '+CHAPTERS.length],['Hikâyede yenilen düşman',fmt(s.foes)],['Atılan kart',fmt(s.throws)],['İsabet oranı',s.throws?'%'+Math.min(100,Math.round(s.hits/s.throws*100)):'Henüz yok'],['Kırılan şişe',fmt(s.broken)],['Tam isabet',fmt(s.bulls)],['Kusursuz bölüm',fmt(s.perfects)],['Oynanan düello',fmt(s.duels)]].map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join('')}</div>`))};
/* ---- VIP, profil, ayarlar ---- */
ACT.vip=()=>open('vip','VIP Üyelik',body(`<div style="text-align:center"><img src="assets/vip.webp" alt="" style="width:30cqw"></div><div class="stat fr"><span>Bütün bölümlerde altın</span><b>+%25</b><span>Günlük giriş ödülü</span><b>2 kat</b><span>Süre</span><b>7 gün</b></div><p>${SAVE.isVip()?`VIP etkin. Bitiş: ${new Date(d().vip).toLocaleDateString('tr-TR')}`:'VIP oyunda kazandığın elmasla açılır, gerçek para gerekmez.'}</p><button class="btn red fr" data-a="buyV">${SAVE.isVip()?'7 gün uzat':'7 gün aç'} ${G}100</button>`));
ACT.buyV=()=>{if(!pay(0,100))return;d().vip=Math.max(Date.now(),d().vip)+7*864e5;SAVE.put();toast('VIP etkin');ACT.vip()};
ACT.profile=()=>{const lv=SAVE.level();open('profile','Profil',body(`<div class="row fr"><div><label for="ad">Oyuncu adı</label><input id="ad" maxlength="14" value="${esc(d().ad)}" autocomplete="off"></div></div><p>Profil resmi</p><div class="days">${[0,1,2,3].map(i=>`<button data-a="av:${i}" aria-label="Profil resmi ${i+1}"><span class="av a${i}" style="display:block;width:100%;height:auto;aspect-ratio:1;${d().av==i?'box-shadow:0 0 0 .8cqw #ff4a2a':''}"><img src="assets/avatar.webp" alt=""></span></button>`).join('')}</div><div class="stat fr"><span>Seviye</span><b>${lv}</b><span>Sonraki seviyeye</span><b>${fmt(SAVE.need(lv)-d().xp)} puan</b></div><button class="btn red fr" data-a="saveP">Kaydet</button>`))};
const keepName=()=>{const v=$('ad')?.value.trim();if(v)d().ad=v.slice(0,14);SAVE.put()};
ACT.av=i=>{d().av=+i;keepName();ACT.profile()};ACT.saveP=()=>{keepName();toast('Kaydedildi');showHome()};
ACT.settings=()=>open('settings','Ayarlar',body(`<div class="row fr"><div><b>Ses</b><span>Atış, kırılma ve ortam sesleri</span></div><button class="sw" role="switch" aria-checked="${SFX.on}" aria-label="Ses" data-a="tSes"></button></div>
 <div class="row fr"><div><b>Müzik</b><span>Hikâye bölümlerinin ezgileri</span></div><button class="sw" role="switch" aria-checked="${SFX.mOn}" aria-label="Müzik" data-a="tMuz"></button></div>
 <div class="row fr"><div><b>Kart kamerası</b><span>Atıştan sonra kartı takip et, ağır çekim göster</span></div><button class="sw" role="switch" aria-checked="${d().set.follow}" aria-label="Kart kamerası" data-a="tKam"></button></div>
 <div class="row fr" style="flex-wrap:wrap"><div><b>Grafik</b><span>Oyun yavaşsa düşür</span></div><div class="seg" style="flex:none">${['Düşük','Orta','Yüksek'].map((t,i)=>`<button class="${d().set.q==i?'on':''}" data-a="tQ:${i}">${t}</button>`).join('')}</div></div>
 <div class="row fr"><div><b>İlerlemeyi sil</b><span>Kartlar, altın ve bölümler sıfırlanır</span></div><button class="btn fr" data-a="wipe">Sil</button></div><p class="soft">${SAVE.ok?'İlerlemen bu cihazda saklanıyor.':'Bu tarayıcı kayda izin vermiyor; ilerlemen kapatınca silinir.'}</p>`));
ACT.tSes=()=>{SFX.toggle();ACT.settings()};ACT.tMuz=()=>{SFX.toggleM();ACT.settings()};ACT.tKam=()=>{d().set.follow=!d().set.follow;SAVE.put();CM.opt(d().set);ACT.settings()};ACT.tQ=i=>{d().set.q=+i;SAVE.put();CM.opt(d().set);ACT.settings()};
ACT.wipe=()=>modal('<h2>Her şey silinsin mi?</h2><p>Bu geri alınamaz.</p><button class="btn red fr" data-a="wipe2">Evet, sil</button><button class="btn fr" data-a="close">Vazgeç</button>');
ACT.wipe2=()=>{SAVE.reset();close();CM.opt(d().set);showHome();toast('İlerleme silindi')};

/* ---- pencere ---- */
function modal(h,b){mod.innerHTML=`<div class="fr" role="dialog" aria-modal="true" ${b?`style="--b:${b}"`:''}>${h}</div>`;mod.hidden=false}
const close=()=>{mod.hidden=true;mod.innerHTML=''};ACT.close=close;

/* ---- oyun içi ---- */
let runK,runN,hudH='';
const mult=k=>{const e=ev(),cl=d().cards[d().card]||1;let x=1+(cl-1)*.03;if(SAVE.isVip())x*=1.25;if(e[2]=='coin')x*=e[3];if(e[2]==k)x*=e[3];return x};
function run(k,n){
 clearTimeout(toastT);$('toast').className='';
 runK=k;runN=n;home.hidden=scr.hidden=true;pl.hidden=false;pl.className='';hudH='';equip();
 const c=k=='level'?levelCfg(n):k=='daily'?dailyCfg(SAVE.day()):duelCfg(Math.random()*999|0);
 if(k=='duel')CM.equip({suit:'ejder',card:'ejder'});
 pl.innerHTML=`<div class="tp"><button class="btn2 fr" data-a="pause" aria-label="Duraklat"><i></i></button><div class="gl"></div><div class="rt"></div></div><div class="say"></div>`;
 CM.play(c,{hud,say:t=>{const e=pl.querySelector('.say');if(e){e.textContent=t;e.style.opacity=t?1:0}},pop,mult,end,stat,turn:i=>CM.equip({suit:i?'buz':'ejder',card:i?'buz':'ejder'})});
 const s=pl.querySelector('.say');s.textContent=k=='duel'?'Kırmızı oyuncu başlıyor':n==1&&k=='level'?'Şişeye dokun, kartı fırlat':c.ad}
function hud(h){const q=pl.querySelector('.gl');if(!q)return;const html=h.isDuel?`<div class="vs">${[0,1].map(i=>`<div class="fr ${h.turn==i?'on':''}">${i?'Mavi':'Kırmızı'}<big>${h.duel[i]}</big>${h.leftD[i]} kart</div>`).join('')}</div>`:`<div aria-label="Kalan şişe ${h.left}">${Array.from({length:h.total},(_,i)=>`<i class="s ${i<h.total-h.left?'x':''}"></i>`).join('')}</div>${h.need?`<div aria-label="Hedef tahtası ${h.bulls} / ${h.need}">${Array.from({length:h.need},(_,i)=>`<i class="t ${i<h.bulls?'x':''}"></i>`).join('')}</div>`:''}`,r=h.isDuel?'':`<big class="${h.cards<2?'az':''}">${h.cards}</big>kart${h.time||CM.cfg?.time?`<br><span class="${h.time<10?'az':''}">${Math.ceil(h.time)} sn</span>`:''}`;
 if(html+r==hudH)return;hudH=html+r;q.innerHTML=html;pl.querySelector('.rt').innerHTML=r}
function pop(t,v,xy,k){const e=document.createElement('div'),w=$('stage').clientWidth,h=$('stage').clientHeight;const n=$('pops').children.length;e.innerHTML=`${t}<big>${v}</big>`;e.style.left=clamp(xy?xy[0]:w/2,80,w-80)+'px';e.style.top=clamp((xy?xy[1]:h*.4)-n*58,110,h-120)+'px';if(k=='chain')e.style.color='#8fe0ff';if(k=='hurt')e.style.color='#ff6a5a';if(k=='can')e.style.color='#8dff9a';if(!v)e.innerHTML=t;if(k=='hit')e.style.fontSize='16px';$('pops').append(e);setTimeout(()=>e.remove(),1250)}
function stat(k){const s=d().st;if(k=='throw')s.throws++;if(k=='broken')s.broken++;if(k=='bull')s.bulls++;if(k=='move')s.moving++;if(k=='chain')s.chains++;if(k=='hit'||k=='bull'||k=='move')s.hits++}
function end(r){
 const s=d().st;
 if(r.duel){s.duels++;sezon(1);if(d().duelG!=SAVE.day()){d().duelG=SAVE.day();d().paket++;setTimeout(()=>toast('Günün ilk düellosu: 1 kart paketi'),700)}SAVE.put();const[a,b]=r.duel;SFX.play('win',{gain:.32,flat:1});modal(`<h2>${a==b?'Berabere!':(a>b?'Kırmızı':'Mavi')+' kazandı!'}</h2><p class="kz"><span style="color:#ff6a5a">${a}</span><span style="color:#6ab0ff">${b}</span></p><button class="btn red fr" data-a="again">Rövanş</button><button class="btn fr" data-a="quit">Menüye dön</button>`,a==b?null:a>b?'#ff3a30':'#3a8bff');return}
 let c=r.coins,g=0,note='';
 if(r.win){s.best=Math.max(s.best,r.score);if(r.perfect){s.perfects++;note='Hiç ıskalamadın! '}
  if(runK=='level'){const old=d().stars[runN]||0;if(!old){s.levels++}else c=Math.round(c*.5);if(old)note+='Tekrar oynanan bölümde altın yarıya iner.';d().stars[runN]=Math.max(old,r.stars)}
  if(runK=='daily'){const D=d().daily,t=SAVE.day();if(D.day!=t){const y=new Date();y.setDate(y.getDate()-1);D.streak=D.day==SAVE.day(y)?D.streak+1:1;D.day=t;D.score=0;c+=1500;g=15;d().paket++;sezon(4);note+='Bir kart paketi kazandın. '}else c=Math.round(c*.3);D.score=Math.max(D.score,r.score);D.best=Math.max(D.best,r.score)}}
 gain(c,g,ev()[2]=='xp'?r.xp*ev()[3]:r.xp);
 const last=runK=='level'&&runN>=LEVELS;
 modal(`<h2>${r.win?'Tamamlandı!':'Olmadı'}</h2>${r.win?`<div class="yil" aria-label="${r.stars} yıldız">${[1,2,3].map(i=>i<=r.stars?'★':'<i>★</i>').join('')}</div>`:'<p>Kartların ya da süren bitti.</p>'}<div class="kz"><span>${C}+${fmt(c)}</span>${g?`<span>${G}+${g}</span>`:''}</div>${r.win?`<p>Puan ${fmt(r.score)}</p>`:''}${note?`<p class="soft">${note}</p>`:''}
 ${r.win&&runK!='daily'&&!last?'<button class="btn red fr" data-a="nextL">Sonraki</button>':''}<button class="btn ${r.win?'':'red'} fr" data-a="again">Tekrar oyna</button><button class="btn fr" data-a="quit">Menüye dön</button>`,r.win?null:'#7a6a8a')}
ACT.nextL=()=>{close();brief(runK,runN+1);backTo=null};
ACT.again=()=>{close();run(runK,runN)};
ACT.quit=()=>{close();SAVE.put();CM.pause(true);runK=='level'?ACT.sise():ACT[runK]()};
ACT.pause=()=>{if(CM.state.state=='done')return;CM.pause(true);modal(`<h2>Duraklatıldı</h2><button class="btn red fr" data-a="resume">Devam et</button><button class="btn fr" data-a="again">Baştan başla</button><button class="btn fr" data-a="mute">${SFX.on?'Sesi kapat':'Sesi aç'}</button><button class="btn fr" data-a="quit">Menüye dön</button>`)};
ACT.resume=()=>{close();CM.pause(false)};ACT.mute=()=>{SFX.toggle();ACT.pause()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!pl.hidden&&mod.hidden&&CM)CM.S.kule?CM.S.kule==1&&ACT.kpa():CM.S.saga?ACT.sgd():ACT.pause()});

/* ---- açılış ---- */
if(CM){let n=0;const bar=document.querySelector('#load u'),step=()=>{n++;bar.style.width=n*33+'%'};
 const wait=k=>new Promise(r=>{CM.on({asset:()=>{step();if(++k.n>=2)r()}});setTimeout(r,9000)});
 Promise.all([wait({n:0}),CARDART.ready.then(step)]).then(()=>{CM.opt(d().set);showHome();CM.run();document.body.dataset.ok=1;const l=$('load');l.className='bye';setTimeout(()=>l.remove(),600)})}
}
