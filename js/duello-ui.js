/* ---------- DÜELLO ARAYÜZÜ: giriş ekranı, rakip arama, maç göstergeleri, sonuç ve ödül ---------- */
{
const{ACT,modal,close,open,body,toast,unbind,gain,d,fmt,esc,equip,home,scr,pl,mod,C,G}=KMUI,D=()=>CM.DUELLO;
let ag=null,mac=null,tur=null,benim=null,aranan=0,zam=null,durum=undefined,ozet=null;
const q=s=>pl.querySelector(s),kim=()=>({ad:d().ad,av:+d().av||0,sv:SAVE.level()}),av=p=>`<span class="av a${p.av|0}"><img src="assets/avatar.webp" alt=""></span>`,sn=ms=>`${Math.floor(ms/6e4)}:${String(Math.floor(ms/1e3)%60).padStart(2,'0')}`;
/* ---- giriş ekranı ---- */
ACT.duel=()=>{birakAg();KMUI.geri=null;const dd=d().duello||{};
 open('duel','Düello',body(`<div class="dlk fr">${av(kim())}<div><b>${esc(d().ad)}</b><span>Seviye ${SAVE.level()}</span></div><div class="dlp"><b>${dd.puan||1000}</b><span>Derece</span></div></div>
 <div class="row fr dlr" style="--b:#ffcf4a"><div><b>Çevrimiçi düello</b><span id="dldr">Bakılıyor…</span></div><button class="btn red fr" data-a="dlAra" ${durum?'':'disabled'}>Rakip bul</button></div>
 <div class="row fr" style="--b:#3a8bff"><div><b>Antrenman</b><span>Rakip bottur. Derece ve ödül vermez.</span></div><button class="btn fr" data-a="dlAnt">Başla</button></div>
 <div class="row fr"><div><b>Aynı telefonda iki oyuncu</b><span>Sırayla beşer kart atarsınız.</span></div><button class="btn fr" data-a="start:duel:0">Başla</button></div>
 <div class="dlh fr"><b>Nasıl oynanır</b><p>İki oyuncu aynı hedeflere aynı anda atar. 5 atış, çok puan alan kazanır; eşitlikte ek atış yapılır. Kendi elinden başkasını görmezsin.</p><p>${DUEL.HALKA.map(h=>h[1]).join(', ')} puan halkalar, ${DUEL.CAN} puan altın çan. Rüzgâr kartı iter; direğin yanından yay çizerek dolaş.</p></div>`));
 DAG.yokla().then(r=>{durum=r;if(KMUI.cur!='duel')return;const e=document.getElementById('dldr'),b=scr.querySelector('[data-a=dlAra]');if(!e)return;e.textContent=r?`Sunucu açık. Şu an ${r.cevrim} oyuncu bağlı.`:'Gerçek rakiple maç şu an kapalı. O zamana kadar antrenmanla çalışabilirsin.';if(b){b.disabled=!r;b.hidden=!r;const s=b.closest('.row');if(!r&&s)s.parentNode.insertBefore(s,s.parentNode.querySelector('.dlh'))}})};
const birakAg=()=>{clearInterval(zam);zam=null;if(ag){ag.kapat();ag=null}mac=tur=null};
/* ---- rakip arama ---- */
ACT.dlAra=()=>{birakAg();aranan=performance.now();modal(`<h2>Rakip aranıyor</h2><div class="dlara"><i></i><i></i><i></i></div><p id="dlsn">0:00</p><p class="soft">Derecesi sana yakın bir oyuncu bekleniyor.</p><button class="btn fr" data-a="dlVaz">Vazgeç</button>`);ag=DAG.Uzak(kim(),al);zam=setInterval(()=>{const e=document.getElementById('dlsn');if(e)e.textContent=sn(performance.now()-aranan)},500)};
ACT.dlVaz=()=>{ag&&ag.yolla({k:'sirasil'});birakAg();close();ACT.duel()};
ACT.dlAnt=()=>{birakAg();ag=DAG.Yerel(kim(),al)};
/* ---- maç ekranı ---- */
function sahne(m){clearInterval(zam);close();mac={sen:m.sen,oy:m.oy,ant:m.antrenman,skor:[0,0],at:[[],[]],bas:ag.simdi(),no:-1};KMUI.cur='dmac';home.hidden=scr.hidden=true;pl.hidden=false;pl.className='sg dl';document.getElementById('toast').className='';equip();
 const o=m.oy[1-m.sen],b=m.oy[m.sen],kut=(p,s,y)=>`<div class="dly ${s}">${av(p)}<div><b>${esc(p.ad)}</b><small>${p.bot?'Bot':p.puan?p.puan+' derece':'Sv. '+p.sv}</small><span class="dln">${'<i></i>'.repeat(DUEL.ATIS)}</span></div><big>0</big></div>`;
 pl.innerHTML=`<div id="sgp"></div><div class="dlu">${kut(b,'ben')}<div class="dlo"><b class="dlt">-</b><small class="dls">0:00</small></div>${kut(o,'rak')}</div><div class="dlb"></div><div class="dlrz" hidden></div><div class="dlm"></div><div class="dly2"></div><div class="czy" aria-hidden="true"><span>Parmağını karttan hedefe sürükle ve bırak.</span></div><button class="btn2 fr dlx" data-a="dlDur" aria-label="Maçtan çekil">✕</button>`;
 CM.duello({vur:(r,p)=>vurus(r,p)},{});bag();zam=setInterval(tik,100);orta(`<small>Rakibin</small><b>${esc(o.ad)}</b>`,1900);puanYaz()}
const orta=(h,ms=1200,s='')=>{const e=q('.dlm');if(!e)return;e.innerHTML=`<div class="${s}">${h}</div>`;clearTimeout(orta.z);if(ms)orta.z=setTimeout(()=>{if(e.isConnected)e.innerHTML=''},ms)},yan=(t)=>{const e=q('.dly2');if(e)e.textContent=t||''};
/* canlı puan: sayı yumuşak artar */
function puanYaz(){if(!mac)return;for(const[i,s]of[[mac.sen,'.ben'],[1-mac.sen,'.rak']]){const e=q('.dly'+s);if(!e)continue;const b=e.querySelector('big'),v=mac.skor[i],e0=+b.dataset.v||0;if(e0!=v){b.dataset.v=v;const t0=performance.now(),f=()=>{if(!b.isConnected||+b.dataset.v!=v)return;const k=Math.min(1,(performance.now()-t0)/450);b.textContent=Math.round(e0+(v-e0)*k);if(k<1)requestAnimationFrame(f)};f();b.classList.remove('zip');void b.offsetWidth;b.classList.add('zip')}
  const A=mac.at[i],n=Math.max(DUEL.ATIS,mac.no+1);e.querySelector('.dln').innerHTML=Array.from({length:n},(_,k)=>{const a=A[k];return`<i class="${a==null?k==mac.no?'su':'':a>=100?'al':a>0?'is':'bo'} ${k>=DUEL.ATIS?'ek':''}"></i>`}).join('')}}
function tik(){if(!mac||!ag)return;const n=ag.simdi(),e=q('.dlt');if(!e)return;q('.dls').textContent=sn(Math.max(0,n-mac.bas));if(!tur){e.textContent='-';return}const g=n-tur.bas;if(g<0){const s=Math.ceil(-g/1000);if(s<=3&&s!=tur.sy){tur.sy=s;orta(`<b class="say">${s}</b>`,900);SFX.play('tink',{gain:.4,flat:1})}e.textContent=Math.ceil(tur.sure/1000);return}
 if(!tur.git){tur.git=1;orta('<b class="say at">At!</b>',650);SFX.play('good',{gain:.28,flat:1})}const k=Math.max(0,Math.ceil((tur.sure-g)/1000));e.textContent=tur.bitti?'✓':k;e.classList.toggle('az',!tur.bitti&&k<4)}
function turBas(m){tur={...m,git:0,sy:9};mac.no=m.no;/* saat, hakemin başlangıç anına göre işler */const b=m.bas;D().sefer(Math.max(1,DUEL.ATIS-m.no));D().turBasla(m.T,()=>ag?(ag.simdi()-b)/1000:0);const r=q('.dlrz'),w=m.T.ruz;r.hidden=!w;if(w)r.innerHTML=`<i style="${w<0?'transform:scaleX(-1)':''}">➜</i>Rüzgâr ${w>0?'sağa':'sola'}, ${Math.round(Math.abs(w)*.135*100)} cm`;q('.dlb').textContent=m.uz?`Ek atış ${m.no-DUEL.ATIS+1}`:`Atış ${m.no+1} / ${DUEL.ATIS}`;yan('');puanYaz();if(m.uz&&m.no==DUEL.ATIS)orta('<b>Berabere!</b><small>Ek atış</small>',1500)}
const VAD={hedef:p=>p>=100?'Tam isabet':'İsabet',can:()=>'Altın çan',engel:()=>'Direğe çarptı',bos:()=>'Iskaladın'};
/* kart hedefe varınca yalnız "nereye vurduğu" söylenir; puan hakemden gelince yazılır */
function vurus(r,p){if(!mac)return;mac.vur={r,p,no:mac.no};goster()}
function goster(){const v=mac&&mac.vur,s=mac&&mac.son;if(!v||!s||v.no!=s.no||v.ok)return;v.ok=1;mac.skor=s.skor.slice();mac.at[mac.sen][s.no]=s.puan;puanYaz();const e=document.createElement('div'),x=CM.project(v.p),W=pl.clientWidth;e.className='dlv '+(s.puan>=100?'al':s.puan?'is':'bo');e.innerHTML=`${VAD[s.tip](s.puan)}<big>${s.puan?'+'+s.puan:'0'}</big>`;e.style.left=Math.max(80,Math.min(W-80,x[0]))+'px';e.style.top=Math.max(170,x[1]-50)+'px';pl.append(e);setTimeout(()=>e.remove(),1300);D().anim(s.puan>=100?'zafer':s.puan?'iyi':'kotu')}
/* ---- hakemden gelen iletiler ---- */
function al(m){if(!ag)return;switch(m.k){
 case'hosgeldin':if(m.ben&&m.ben.puan){d().duello={...(d().duello||{}),puan:m.ben.puan,g:m.ben.g,m:m.ben.m};SAVE.put()}if(!mac)ag.yolla({k:'sira'});break;
 case'mac':if(!mac||m.devam&&KMUI.cur!='dmac')sahne(m);break;
 case'tur':if(mac)turBas(m);break;
 case'atis':if(!mac)break;if(m.kim==mac.sen){mac.son=m;D().sonuc(m);if(tur)tur.bitti=1;goster()}else{mac.at[m.kim][m.no]=m.puan;setTimeout(()=>{if(!mac)return;mac.skor[m.kim]=m.skor[m.kim];puanYaz();yan(m.puan?`Rakip ${m.puan} puan aldı`:'Rakip ıskaladı')},ag.tur=='yerel'?m.vur:Math.max(0,m.vur-60))}break;
 case'turson':if(!mac)break;mac.skor=m.skor.slice();for(const i of[0,1])mac.at[i][m.no]=m.puan[i];if(tur){if(!tur.bitti)orta('<b>Süre bitti</b>',900);tur.bitti=1}D().dur();puanYaz();break;
 case'red':if(tur&&m.no==tur.no&&m.neden!='yok')toast('Atış sayılmadı');break;
 case'rakip':if(!mac)break;if(m.bag){orta('<b>Rakip döndü</b>',1200);mac.kop=0}else{mac.kop=1;orta(`<b>Rakibin bağlantısı koptu</b><small>${Math.round(m.kalan/1000)} saniye bekleniyor</small>`,0)}break;
 case'koptu':if(m.son){if(mac){birakAg();modal('<h2>Bağlantı kurulamadı</h2><p>Maça zamanında dönülemedi. İnternetini kontrol et.</p><button class="btn red fr" data-a="dlCik">Düelloya dön</button>')}else{birakAg();modal(`<h2>Bağlantı kurulamadı</h2><p>${m.neden=='baska'?'Düello başka bir ekranda açık.':m.neden=='surum'?'Oyunun yeni sürümü var. Sayfayı yenile.':'Sunucuya ulaşılamadı. Biraz sonra yeniden dene.'}</p><button class="btn red fr" data-a="dlCik">Tamam</button>`)}}else if(mac)orta('<b>Bağlantın koptu</b><small>Yeniden bağlanılıyor…</small>',0);break;
 case'baglandi':if(mac)orta('<b>Yeniden bağlandın</b>',1000);else ag.yolla({k:'sira'});break;
 case'durum':if(!mac)break;mac.skor=m.skor.slice();mac.at=m.atis.map(a=>a.slice());mac.bas=m.macBas;mac.no=m.no;if(m.T&&!m.attim&&(!tur||tur.no!=m.no||!tur.bitti))turBas({no:m.no,T:m.T,bas:m.bas,sure:m.sure,uz:m.no>=DUEL.ATIS});puanYaz();break;
 case'bitti':son(m)}}
/* ---- sonuç ---- */
function son(m){const ben=m.sen,kz=m.kazanan==ben,be=m.kazanan<0,oy=m.oy||(mac&&mac.oy)||[],ant=!!m.antrenman,rk=oy[1-ben]||{ad:'Rakip'};const gec=!mac;unbind();
 if(!ant){d().st.duels++;const o=m.odul;d().duello={...(d().duello||{}),puan:m.puan};if(o)gain(o.c,0,o.x);else SAVE.put()}ozet=m;
 const satir=i=>m.atis[i].map((p,k)=>`<i class="${p>=100?'al':p?'is':'bo'} ${k>=DUEL.ATIS?'ek':''}">${p}</i>`).join('');
 setTimeout(()=>{const ek=m.neden=='cekildi'?kz?'Rakip çekildi.':'Maçtan çekildin.':m.neden=='baglanti'?kz?'Rakip bağlantıya dönmedi.':'Bağlantın zamanında dönmedi.':'';
  modal(`<div class="dle ${kz?'kz1':be?'be':'ky'}"><div class="isn"></div><h2>${kz?'Kazandın!':be?'Berabere':'Kaybettin'}</h2>${ant?'<p class="soft">Antrenman maçı, rakip bottu</p>':gec?'<p class="soft">Önceki maçının sonucu</p>':''}${ek?`<p>${ek}</p>`:''}
  <div class="dlsn"><div><small>${esc(d().ad)}</small><b>${m.skor[ben]}</b><span class="dlat">${satir(ben)}</span></div><em>–</em><div><small>${esc(rk.ad)}</small><b>${m.skor[1-ben]}</b><span class="dlat">${satir(1-ben)}</span></div></div><p class="soft">İsabet ${m.atis[ben].filter(p=>p>0).length} / ${m.atis[ben].length} · En iyi atışın ${Math.max(0,...m.atis[ben])} puan</p>
  ${ant?'':`<div class="dlod"><span class="${m.derece>=0?'ar':'az'}">Derece <b data-sy="${m.puan-m.derece}:${m.puan}">${m.puan-m.derece}</b> <i>${m.derece>0?'+':''}${m.derece}</i></span>${m.odul?`<span>${C}<b data-sy="0:${m.odul.c}">0</b></span><span class="xpt">+${m.odul.x} DP</span>`:'<span class="soft">Bu maç için ödül yok</span>'}</div>`}</div>
  <button class="btn red fr" data-a="${ant?'dlAnt':'dlAra'}">${ant?'Yeniden oyna':'Yeni rakip'}</button><button class="btn fr" data-a="dlCik">Düelloya dön</button>`,kz?null:be?'#6a7a9a':'#a03030');mod.classList.add(kz?'kzn':'kyb');SFX.play(kz?'win':'koto',{gain:kz?.34:.3,flat:1});
  mod.querySelectorAll('[data-sy]').forEach(b=>{const[a,z]=b.dataset.sy.split(':').map(Number),t0=performance.now()+350,f=()=>{if(!b.isConnected)return;const k=Math.max(0,Math.min(1,(performance.now()-t0)/900));b.textContent=fmt(a+(z-a)*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};f()});
  if(kz&&m.odul){const u=mod.querySelector('.dle');for(let i=0;i<14;i++){const p=document.createElement('img');p.src='assets/altin.webp';p.alt='';p.className='uc';p.style.cssText=`left:${10+Math.random()*80}%;animation-delay:${.2+Math.random()*.7}s;--k:${Math.random()*60-30}px`;u.append(p)}}},gec?0:500);clearInterval(zam);if(mac)mac.bitti=1}
ACT.dlCik=()=>{close();unbind();birakAg();if(CM.S.duel)CM.leave();KMUI.cur='x';ACT.duel()};
ACT.dlDur=()=>{if(!mac||mac.bitti||!mod.hidden)return;modal(`<h2>Maçtan çekilsin mi?</h2><p>${mac.ant?'Antrenman biter.':'Çekilirsen maçı kaybedersin ve derecen düşer.'} Maç bu sırada sürüyor.</p><button class="btn red fr" data-a="close">Maça dön</button><button class="btn fr" data-a="dlBrk">Çekil</button>`)};
ACT.dlBrk=()=>{close();if(!ag||!ag.yolla({k:'birak'}))ACT.dlCik();else if(mac&&mac.ant)ACT.dlCik()};
/* ---- dokunma: karttan hedefe sürükle, bırak ---- */
function bag(){unbind();const a=document.getElementById('sgp');let p=null,B=a.getBoundingClientRect();const kis=(v,a,b)=>v<a?a:v>b?b:v,X=e=>kis(e.clientX-B.left,2,B.width-2),Yk=e=>kis(e.clientY-B.top,2,B.height-2),vaz=()=>{if(p){D().cizIptal();p=null}};
 const dn=e=>{SFX.start();if(p){vaz();return}if(!tur||tur.bitti)return;if(ag.simdi()<tur.bas-1200)return;B=a.getBoundingClientRect();if(!D().cizBas())return;try{a.setPointerCapture(e.pointerId)}catch(_){}p={id:e.pointerId,dok:e.pointerType!='mouse',Y:[{x:X(e),y:Yk(e),t:e.timeStamp}]}},
 mv=e=>{if(!p||e.pointerId!=p.id)return;const L=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const c of L.length?L:[e])p.Y.push({x:X(c),y:Yk(c),t:c.timeStamp});if(p.Y.length>700)p.Y=p.Y.filter((q,i)=>i%2==0||i==p.Y.length-1);D().cizKay(p.Y)},
 up=e=>{if(!p||e.pointerId!=p.id)return;const s=p;p=null;if(e.type!='pointerup'){D().cizIptal();return}D().cizKay(s.Y);const r=D().cizBirak(s.dok);if(!r){if(ag.simdi()<tur.bas)toast('Başlama işaretini bekle');return}q('.czy')?.classList.add('git');d().st.throws++;tur.bitti=1;mac.vur=null;mac.son=null;if(!ag.yolla({k:'atis',no:tur.no,...r}))orta('<b>Bağlantın koptu</b><small>Bu atış ulaşmadı</small>',1600)};
 a.addEventListener('pointerdown',dn);a.addEventListener('pointermove',mv);a.addEventListener('pointerup',up);a.addEventListener('pointercancel',up);const kd=e=>{if(e.code=='Escape')p?vaz():ACT.dlDur()};addEventListener('keydown',kd);addEventListener('blur',vaz);KMUI.unb=()=>{removeEventListener('keydown',kd);removeEventListener('blur',vaz);vaz()}}
window.DLT={get ag(){return ag},get mac(){return mac},get tur(){return tur}}
}
