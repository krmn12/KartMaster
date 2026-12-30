/* ---------- İLERLEME: parçalar, seviyeler, sandıklar, kart şartı, görevler. Çizimden ve ekranlardan bağımsızdır ---------- */
const GEREK=[10,15,20,25,30],YUKALTIN=[[0,500,1000,1500,2000],[0,1250,2500,3750,5000],[0,2000,4000,6000,8000],[0,2500,5000,7500,10000],[0,4000,8000,12000,16000]];
const PARCAFIYAT=[60,150,400,1200,3000],PARCAELMAS=[1,3,8,15,30],JOKER=[1,2,5,15,40];
const YUVA={eldiven:['Eldiven','Eldivenler'],bilek:['Bileklik','Bileklikler'],yuzuk:['Yüzük','Yüzükler'],aks:['Aksesuar','Aksesuarlar'],tarz:['Kart tarzı','Kart Tarzları'],iz:['İz efekti','Kart Efektleri'],har:['El animasyonu','El Animasyonları']};
/* yuva -> gerçek oyun etkisi (kat: nadirlik+1 başına yüzde). Görünüş yuvalarının etkisi yoktur */
const ETKI={eldiven:['Vuruş gücü',1.2],bilek:['Kart hızı',1],yuzuk:['Altın kazancı',1],aks:['Deneyim kazancı',2]};
const ESYA=[...SUITS.filter(s=>s.id!='ciplak').map(s=>Object.assign(s,{yuva:'eldiven'})),...EKIP,...TARZ.filter(t=>t.id!='oz').map(t=>Object.assign(t,{yuva:'tarz'})),...IZLER.filter(t=>t.id!='oz').map(t=>Object.assign(t,{yuva:'iz'})),...HAREKET.map(t=>Object.assign(t,{yuva:'har'}))];
/* sandık: ilk eşya sandığın kendi nadirliğinde (g) garantidir, kalanlar w oranlarıyla çekilir. Kayıt anahtarları eski sürümle aynıdır (gumus: Sıradan, altin: Nadir) */
const SANDIK={gumus:{ad:'Sıradan Sandık',r:0,g:0,altin:900,elmas:0,satir:1,w:[55,33,10,1.7,.3],para:[300,600]},altin:{ad:'Nadir Sandık',r:1,g:1,altin:2400,elmas:0,satir:2,w:[45,38,14,2.5,.5],para:[700,1400]},epik:{ad:'Epik Sandık',r:2,g:1,altin:0,elmas:60,satir:2,w:[0,50,38,10,2],para:[1200,2400]},efsane:{ad:'Efsanevi Sandık',r:3,g:1,altin:0,elmas:120,satir:3,w:[0,30,45,21,4],para:[2000,4000]},destan:{ad:'Destansı Sandık',r:4,g:1,altin:0,elmas:200,satir:3,w:[0,0,50,38,12],para:[3000,6000]}};
/* bir eşyadan çıkan parça. Tek sandık bir kartı baştan açmaz: kart 10 parça ister */
const ADET=[[5,8],[4,6],[3,5],[2,3],[1,2]];
/* görev havuzu: [kimlik, yazı, sayaç, hedef, ödül{c altın, g elmas, s sandık}] */
const GOREVLER=[['at','40 kart fırlat','throws',40,{c:600}],['isabet','25 isabet yap','hits',25,{c:700}],['kule','3 kule bölümü kazan','kulew',3,{c:900}],['kule2','6 kule bölümü kazan','kulew',6,{g:12}],['yildiz','5 yeni yıldız topla','yildiz',5,{g:8}],['sandik','2 sandık aç','sandik',2,{c:900}],['yuk','1 kart ya da ekipman yükselt','yuksel',1,{c:1200}],['sise','15 şişe kır','broken',15,{c:800}],['tam','3 tam isabet yap','bulls',3,{g:6}],['duel','1 düello oyna','duels',1,{s:'gumus'}],['gunluk','Günlük mücadeleyi oyna','gunluk',1,{g:10}]];
/* görünüm ürünlerinin altın bedeli, nadirliğe göre. Güç vermezler; el animasyonlarının bedeli elmastır (hareket.js) */
const KOZFIYAT=[6000,15000,35000,75000,150000];for(const e of ESYA)if(e.yuva=='tarz'||e.yuva=='iz')e.altin=KOZFIYAT[e.r];
/* sandıktan tam kart çıkma olasılığı (yüzde) ve sıradaki bölüm kartına garantili parça [Sıradan..Destansı kart] */
Object.entries({gumus:4,altin:8,epik:12,efsane:16,destan:22}).forEach(([k,v])=>SANDIK[k].tam=v);
const HEDEFP={gumus:[8,6,3,1,1],altin:[16,14,6,2,1],epik:[16,14,8,3,1],efsane:[24,20,14,6,2],destan:[30,30,20,10,4]};
const ILER=(()=>{const koz=o=>o.yuva=='har'||o.yuva=='tarz'||o.yuva=='iz';const D=()=>SAVE.d,kart=o=>!o.yuva,lv=o=>kart(o)?D().cards[o.id]||0:D().esya[o.id]||0,par=o=>(kart(o)?D().parcaK:D().parcaE)[o.id]||0,/* eşya kimliği '@' ile başlar: kart ve eldiven adları çakışmasın */bul=id=>id[0]=='@'?ESYA.find(e=>e.id==id.slice(1)):CARDS.find(c=>c.id==id),kim=o=>(o.yuva?'@':'')+o.id;
 const gerek=o=>lv(o)>4?0:GEREK[lv(o)],ucret=o=>lv(o)>4?0:YUKALTIN[o.r][lv(o)],hazir=o=>!koz(o)&&lv(o)<5&&par(o)>=gerek(o);
 /* parça ekle; en üst seviyedeki eşyanın parçası altına döner */
 function ekle(o,n){if(o.odul)return{altin:0};if(lv(o)>4){const a=n*PARCAFIYAT[o.r]/4|0;D().coin+=a;return{altin:a}}const k=kart(o)?'parcaK':'parcaE';D()[k][o.id]=(D()[k][o.id]||0)+n;return{n}}
 function yukselt(o){if(!hazir(o)||D().coin<ucret(o))return false;const u=ucret(o),g=gerek(o),k=kart(o)?'parcaK':'parcaE',l=lv(o);D().coin-=u;D()[k][o.id]-=g;if(kart(o))D().cards[o.id]=l+1;else D().esya[o.id]=l+1;D().st.yuksel++;SAVE.put();return true}
 const dolu=o=>lv(o)>4||par(o)>=gerek(o);
 /* eldeki joker, bir eksik parçanın yerine geçer. Kart ve parça parayla satılmaz */
 function jokerKul(o){if(o.odul||koz(o)||dolu(o)||D().toz<JOKER[o.r])return false;D().toz-=JOKER[o.r];ekle(o,1);SAVE.put();return true}
 /* ---- önerilen kart: bölümün istediği tür ve dünyaya göre belirlenir ---- */
 const TK={kesici:[61],darbe:[62,62,90],ates:[43,52,73],buz:[41,41,72],simsek:[50,50,76],manyetik:[45,45,83],zaman:[67,67,82],patlama:[84],golge:[74],ruzgar:[71,78]},ON=[];
 const oneri=n=>ON[n]||(ON[n]=(()=>{const L=BOLUM[n-1],T=TK[L.tur[0]],k=L.d<6?0:L.d<11?1:2;return{c:KART[(n==293?62:T[Math.min(k,T.length-1)])-1],lv:1+k}})());
 const bitti=n=>!!(D().kule.s[n]&1),once=n=>n==1||bitti(n-1),deneGun=()=>{if(D().dene.gun!=SAVE.day())D().dene={gun:SAVE.day(),n:0};return 3-D().dene.n};
 /* bölüme girilebilir mi: kart şartı bitirilmiş bölümde aranmaz */
 const kartTamam=n=>bitti(n)||lv(oneri(n).c)>=oneri(n).lv||D().izin==n;
 function dene(n){if(deneGun()<=0)return false;D().dene.n++;D().izin=n;SAVE.put();return true}
 /* bölüm ödülü olan ekipman parçası: her 10. bölümde, sırayla farklı bir eşya. Kart asla verilmez */
 const EKO=ESYA.filter(e=>ETKI[e.yuva]&&!e.odul),bolumEsya=n=>{if(n%10)return null;const k=n<60?[0,1]:n<140?[1,2]:n<220?[2,3]:[3,4],L=EKO.filter(e=>k.includes(e.r));return{o:L[(n/10*7)%L.length],n:n%50?6:10}};
 /* ---- sandık ---- */
 const hedef=()=>{let n=1;while(n<300&&bitti(n))n++;for(;n<=300;n++){if(bitti(n))continue;const o=oneri(n);if(lv(o.c)<o.lv&&!dolu(o.c))return o}return null},hedefAdet=t=>{const h=hedef();return h?HEDEFP[t][h.c.r]:0};
 const R=()=>Math.random();
 function ac(tur){const s=SANDIK[tur];if(!D().sandik[tur])return null;D().sandik[tur]--;D().st.sandik++;const L=[],var_=new Set(),hd=hedef(),a=s.para[0]+R()*(s.para[1]-s.para[0])|0;D().coin+=a;
  /* sıradaki bölümün kartı: ilerleme şansa kalmasın diye parçası garantilidir */if(hd){var_.add(hd.c.id);const n=hedefAdet(tur),e=ekle(hd.c,n);L.push({o:hd.c,n,hd:1,yeni:!lv(hd.c),altin:e.altin||0})}
  for(let i=0;i<s.satir;i++){let r=s.r;if(i||!s.g){let x=R()*s.w.reduce((p,q)=>p+q,0);r=0;while(r<4&&(x-=s.w[r])>0)r++}
   /* önce son seviyeye ulaşmamış eşyalar */const T=(R()<.75?CARDS.filter(c=>!c.odul):ESYA.filter(e=>!e.odul&&!koz(e))).filter(o=>o.r==r&&!var_.has(kim(o))),A=T.filter(o=>lv(o)<5),havuz=A.length?A:T,o=havuz[R()*havuz.length|0];var_.add(kim(o));const[p,q]=ADET[r],on=lv(o),tam=kart(o)&&!on&&R()*100<s.tam,n=tam?Math.max(1,GEREK[0]-par(o)):p+(R()*(q-p+1)|0),e=ekle(o,n);L.push({o,n,tam,yeni:!on,altin:e.altin||0})}
  /* en değerlisi en sona */L.sort((a,b)=>a.o.r-b.o.r);
  SAVE.put();return{altin:a,L}}
 const ucretsiz=()=>{const u=D().ucretsiz||0,t=Date.now();/* saat geri alınmışsa bekleme dört saati aşmaz */if(u-t>4*36e5)D().ucretsiz=t+4*36e5;return Math.max(0,(D().ucretsiz||0)-t)};
 function ucretsizAl(){if(ucretsiz()>0)return false;D().ucretsiz=Date.now()+4*36e5;D().sandik.gumus++;SAVE.put();return true}
 /* ---- görevler: her gün beş görev ---- */
 function gunSifir(){const G=D().gorev;if(G.gun!=SAVE.day()){D().gorev={gun:SAVE.day(),bas:{...D().st},al:{}};SAVE.put()}return D().gorev}
 function gorevler(){const G=gunSifir(),A=rng(G.gun*7+3),P=GOREVLER.slice();const L=[P.splice(2+(A()*2|0),1)[0]];while(L.length<5)L.push(P.splice(A()*P.length|0,1)[0]);if(L.some(g=>g[0]=='kule')&&L.some(g=>g[0]=='kule2'))L.splice(L.findIndex(g=>g[0]=='kule2'),1,GOREVLER[0]);return[...new Set(L)].map(g=>({id:g[0],ad:g[1],v:Math.min(g[3],(D().st[g[2]]||0)-(G.bas[g[2]]||0)),h:g[3],od:g[4],al:!!G.al[g[0]]}))}
 function odulVer(o){if(o.c)D().coin+=o.c;if(o.g)D().gem+=o.g;if(o.s)D().sandik[o.s]++}
 function gorevAl(id){const g=gorevler().find(x=>x.id==id);if(!g||g.al||g.v<g.h)return false;D().gorev.al[id]=1;odulVer(g.od);SAVE.put();return g.od}
 function gorevHepsi(){const L=gorevler();if(D().gorev.al.hepsi||L.some(g=>!g.al))return false;D().gorev.al.hepsi=1;D().sandik.altin++;SAVE.put();return true}
 /* ---- dükkân: görünüm ürünü bir kez alınır, kalıcıdır ---- */
 function kozAl(id){const o=ESYA.find(x=>x.id==id&&koz(x));if(!o||D().esya[id])return false;const k=o.elmas?'gem':'coin',f=o.elmas||o.altin;if(!(f>0)||D()[k]<f)return false;D()[k]-=f;D().esya[id]=1;SAVE.put();return true}
 /* kayıt onarımı: bozuk ya da eksik tek bir alan oyunun açılmasını engellemez; yalnız o alan varsayılana döner */
 (()=>{const d=D(),say=(o,k,v=0,ust=1e12)=>{const x=typeof o[k]=='number'?o[k]:parseFloat(o[k]);o[k]=Number.isFinite(x)&&x>=0?Math.min(x,ust):v},hep=(o,ust)=>{for(const k in o)say(o,k,0,ust)};say(d,'coin',500);say(d,'gem',40);for(const k of['xp','toz','vip','kmk','izin','duelG','ucretsiz','av'])say(d,k,0,k=='ucretsiz'||k=='vip'?1e14:1e12);
  if(!d.yen||typeof d.yen!='object')d.yen={};hep(d.yen,99);hep(d.st);hep(d.parcaK);hep(d.parcaE);hep(d.sandik);hep(d.stars,3);for(const o of[d.cards,d.esya])for(const k in o){say(o,k,0,5);o[k]=Math.ceil(o[k]);if(!o[k])delete o[k]}for(const k in d.kule.s){const v=d.kule.s[k]|0;if(v>0&&v<8)d.kule.s[k]=v;else delete d.kule.s[k]}say(d.saga,'done',0,CHAPTERS.length);d.saga.done|=0;
  d.cards.k061=d.cards.k061||1;d.esya.h_ust=d.esya.h_ust||1;if(!d.cards[d.card]||!CARDS.some(c=>c.id==d.card))d.card='k061';if(d.suit!='ciplak'&&!(d.esya[d.suit]&&SUITS.some(s=>s.id==d.suit)))d.suit='ciplak';
  d.throws=(Array.isArray(d.throws)?d.throws:[]).filter(t=>THROWS.some(q=>q.id==t));if(!d.throws.includes('klasik'))d.throws.unshift('klasik');if(!d.throws.includes(d.thr))d.thr='klasik';d.deste=(Array.isArray(d.deste)?d.deste:[]).filter(k=>d.cards[k]&&CARDS.some(c=>c.id==k)).slice(0,3);
  for(const[y,v]of Object.entries({bilek:'',yuzuk:'',aks:'',iz:'oz',har:'h_ust',tarz:'oz'})){const t=d.takili[y];if(t!=v&&!(d.esya[t]&&ESYA.some(e=>e.id==t&&e.yuva==y)))d.takili[y]=v}})();
 /* önceki sürümden geçiş (bir kez): kart hareketine yatırılan parça ve yükseltme bedeli altın olarak geri verilir, açılmış olanlar oyuncuda kalır */
 if(D().surum<3){const r0={h_hava:1,h_cevre:1,h_uc:1,h_geri:2,h_yagmur:2,h_coklu:2,h_isin:3,h_spiral:3,h_kalkan:4,h_efsane:4};let g=0;for(const h of HAREKET){const r=r0[h.id]||0;g+=(D().parcaE[h.id]||0)*PARCAFIYAT[r];delete D().parcaE[h.id];const l=D().esya[h.id]||0;for(let i=1;i<l;i++)g+=GEREK[i]*PARCAFIYAT[r]+YUKALTIN[r][i];if(l>1)D().esya[h.id]=1}D().coin+=g;D().surum=3;D().iade=g;SAVE.put()}
 /* sürüm 4 (bir kez): kart tarzı ve iz efekti artık dükkânda tek seferde alınır. Birikmiş parçalar ve yükseltme bedelleri altın olarak döner, açılmış olanlar kalır */
 if(D().surum<4){let g=0;for(const e of ESYA)if(e.yuva=='tarz'||e.yuva=='iz'){g+=(D().parcaE[e.id]||0)*PARCAFIYAT[e.r];delete D().parcaE[e.id];const l=D().esya[e.id]||0;for(let i=1;i<l;i++)g+=GEREK[i]*PARCAFIYAT[e.r]+YUKALTIN[e.r][i];if(l>1)D().esya[e.id]=1}D().coin+=g;D().iade=g;D().surum=4;SAVE.put()}
 /* ---- etkiler ve hikâye kilidi ---- */
 const bonus=(o,l=lv(o))=>!ETKI[o.yuva]||!l?0:+((o.r+1)*(1+.5*(l-1))*ETKI[o.yuva][1]).toFixed(1);
 const takili=y=>y=='eldiven'?ESYA.find(e=>e.id==D().suit):ESYA.find(e=>e.id==D().takili[y]),etki=y=>{const o=takili(y);return o?bonus(o)/100:0};
 const HK=30,hikaye=()=>D().saga.done>0||D().hikAcik||[...Array(HK)].every((_,i)=>bitti(i+1)),kacBitti=()=>{let n=0;for(let i=1;i<=HK;i++)n+=bitti(i)?1:0;return n};
 const hazirSay=()=>[...CARDS,...ESYA].filter(o=>hazir(o)&&D().coin>=ucret(o)).length;
 return{lv,par,bul,kim,gerek,ucret,hazir,ekle,yukselt,koz,jokerKul,hedef,hedefAdet,dolu,oneri,bitti,once,deneGun,kartTamam,dene,bolumEsya,kozAl,ac,ucretsiz,ucretsizAl,gorevler,gorevAl,gorevHepsi,odulVer,bonus,takili,etki,hikaye,kacBitti,HK,hazirSay,kart}})();
