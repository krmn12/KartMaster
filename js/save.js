/* ---------- KAYIT: ilerleme bu cihazda saklanır ---------- */
const SAVE=(()=>{
 /* yeni oyuncu tek kartla (Kesici Disk) ve çıplak elle başlar; gerisini kazanır ya da oyun altınıyla alır */
 const KEY='km.kayit1',def=()=>({v:1,ad:'KartMaster',av:0,coin:500,gem:40,xp:0,vip:0,cards:{k061:1},suits:['ciplak'],throws:['klasik'],card:'k061',suit:'ciplak',thr:'klasik',stars:{},story:0,daily:{day:0,streak:0,best:0,score:0},login:{day:0,n:0},ach:{},st:{throws:0,hits:0,broken:0,bulls:0,moving:0,chains:0,levels:0,perfects:0,story:0,best:0,duels:0,foes:0,saga:0,kule:0,yildiz:0,sandik:0,yuksel:0,kulew:0,gunluk:0},set:{follow:true,q:2,oto:true,ipucu:true},kmk:0,saga:{done:0,best:{}},kule:{s:{},son:1},adet:{},toz:0,paket:2,deste:[],sezon:{ay:0,p:0,al:0},duelG:0,
  parcaK:{},parcaE:{},esya:{h_ust:1,i_altin:1,t_klasik:1},takili:{bilek:'',yuzuk:'',aks:'',iz:'oz',har:'h_ust',tarz:'oz'},sandik:{gumus:0,altin:0,epik:0,efsane:0,destan:0},ucretsiz:Date.now()+4*36e5,dene:{gun:0,n:0},izin:0,gorev:{gun:0,bas:{},al:{}},hikAcik:0,firsatA:[],surum:4,iade:0,sonGun:0,yen:{},duello:{puan:1000,g:0,m:0}});
 let d=def(),ok=true,kurtar=false;
 const YEDEK='km.yedek';
 /* bozuk kayıt sessizce silinmez: son sağlam yedek denenir */
 try{let r=null;const ham=localStorage.getItem(KEY);try{r=JSON.parse(ham||'null')}catch(e){localStorage.setItem('km.bozuk',ham);r=JSON.parse(localStorage.getItem(YEDEK)||'null');kurtar=r?1:2}if(r&&r.v==1){const eski=!r.surum;const b=def();for(const k in b)d[k]=r[k]&&typeof b[k]=='object'&&!Array.isArray(b[k])?{...(k=='cards'?{}:b[k]),...r[k]}:r[k]??b[k];
  /* önceki sürümden geçiş: hiçbir kart, eldiven ya da paket kaybolmaz */
  if(eski){d.esya.deri=d.esya.ninja=1;for(const k of['maca','ejder','k001','k003','k010'])d.cards[k]=d.cards[k]||1;for(const s of r.suits||[])if(s!='ciplak')d.esya[s]=Math.max(1,d.esya[s]||0);d.suit=r.suit||'ninja';d.sandik.gumus=(r.paket||0);d.hikAcik=(r.saga&&r.saga.done)?1:0;d.cards.k061=d.cards.k061||1;d.surum=2}else d.surum=r.surum;localStorage.setItem(YEDEK,JSON.stringify(d))}}catch(e){ok=false}
 /* oyun başka sekmede sürüyorsa bu sekme artık yazmaz: eski kayıt yeniyi ezemez */let kapali=false,olay=null,uyar=0;
 addEventListener('storage',e=>{if((e.key==KEY||e.key===null)&&!kapali){kapali=true;olay&&olay('sekme')}});
 const put=()=>{if(kapali)return;try{localStorage.setItem(KEY,JSON.stringify(d));ok=true}catch(e){ok=false;const t=Date.now();if(t-(uyar||0)>6e4){uyar=t;olay&&olay('dolu')}}};
 const bic=t=>t.getFullYear()*10000+(t.getMonth()+1)*100+t.getDate(),ac=g=>new Date(g/1e4|0,(g/100|0)%100-1,g%100,12),dun=g=>{const t=ac(g||day());t.setDate(t.getDate()-1);return bic(t)};
 /* oyun günü geri gitmez: saati ileri geri almak aynı günün ödülünü yeniden açmaz. Saat çok ileride kalmışsa düzelince bugün alınmış sayılır, yarın normal sürer; oyuncu kilitlenmez */
 function day(){const g=bic(new Date()),s=d.sonGun||0;if(g>=s){d.sonGun=g;return g}if(ac(s)-ac(g)<1.5*864e5)return s;d.sonGun=g;for(const[o,k]of[[d.login,'day'],[d.daily,'day'],[d.gorev,'gun'],[d.dene,'gun'],[d,'duelG']])if(o[k]>g)o[k]=g;const ay=g/100|0;if(d.sezon.ay>ay)d.sezon.ay=ay;return g}
 /* seviye n için gereken toplam deneyim */
 const need=n=>150*n*(n+1)/2,level=()=>{let n=1;while(d.xp>=need(n))n++;return n};
 return{get kurtar(){return kurtar},get d(){return d},get ok(){return ok},on(f){olay=f},put,day,dun,level,need,isVip:()=>d.vip>Date.now(),reset(){d=def();put();try{localStorage.removeItem('kmk');localStorage.removeItem(YEDEK)}catch(e){}}};
})();
