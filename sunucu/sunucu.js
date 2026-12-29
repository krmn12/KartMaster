'use strict';
/* ---------- KARTMASTER DÜELLO SUNUCUSU ----------
   Çalıştırma: node sunucu/sunucu.js   (Node 18+, ek paket yok)
   Ortam: PORT (8080), KM_SIR (kimlik imza anahtarı), KM_VERI (kayıt klasörü), KM_KAYNAK (izinli adresler, virgülle; boşsa yalnız kendi adresi)
   Aynı sunucu oyunun dosyalarını da verir: oyunu bu adresten açan herkes çevrimiçi oynar. */
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm'),WS=require('./ws.js');
const KOK=path.join(__dirname,'..'),ORT=process.env,PORT=+(ORT.PORT||8080),IPSINIR=+(ORT.KM_IPSINIR||40),VERI=ORT.KM_VERI||path.join(__dirname,'veri');fs.mkdirSync(VERI,{recursive:true});
/* oyunun kendi fiziği ve hakemi yüklenir: istemci ile sunucu aynı hesabı yapar */
const baglam=vm.createContext({console,module:{}});vm.runInContext(['math','physics','duello-hakem'].map(f=>fs.readFileSync(path.join(KOK,'js',f+'.js'),'utf8')).join('\n')+'\n;globalThis.DUEL=DUEL',baglam);const DUEL=baglam.DUEL;
const sirYol=path.join(VERI,'sir.txt');let SIR=ORT.KM_SIR;if(!SIR){try{SIR=fs.readFileSync(sirYol,'utf8')}catch(e){SIR=crypto.randomBytes(32).toString('hex');fs.writeFileSync(sirYol,SIR,{mode:0o600})}}
/* ---- oyuncu kaydı ---- */
const DB=path.join(VERI,'oyuncular.json');let OY={};try{OY=JSON.parse(fs.readFileSync(DB,'utf8'))}catch(e){}let kirli=false;
const yazDB=()=>{if(!kirli)return;kirli=false;const g=DB+'.gecici';fs.writeFileSync(g,JSON.stringify(OY));fs.renameSync(g,DB)};setInterval(()=>{try{yazDB()}catch(e){console.error('kayıt yazılamadı',e.message);kirli=true}},4000).unref();
const imza=id=>crypto.createHmac('sha256',SIR).update(id).digest('base64url').slice(0,32),jetonAc=j=>{if(typeof j!='string'||j.length>80)return null;const[id,m]=j.split('.');if(!id||!m)return null;const a=Buffer.from(imza(id)),b=Buffer.from(m);return a.length==b.length&&crypto.timingSafeEqual(a,b)?id:null};
const gun=()=>new Date().toISOString().slice(0,10);
const temizAd=s=>String(s||'').normalize('NFC').replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,14)||'Oyuncu',tam=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):a;
/* ---- bağlantılar ---- */
const CANLI=new Map(),SIRA=[],MACLAR=new Map(),IPS=new Map();let say={mac:0,red:0};
const yolla=(id,m)=>{const b=CANLI.get(id);if(b)b.w.yolla(m)};
const profil=id=>{const o=OY[id];return{ad:o.ad,av:o.av,sv:o.sv,puan:o.puan,g:o.g,m:o.m}};
function baglandi(w,ip){
 const b={w,id:null,ip,hak:40,hz:Date.now(),rtt:80,pg:0};let kim=setTimeout(()=>w.kapat(4001),6000);
 w.olay.ileti=s=>{/* hız sınırı: saniyede en çok 20 ileti, 40'lık birikim */const t=Date.now();b.hak=Math.min(40,b.hak+(t-b.hz)*.02);b.hz=t;if(--b.hak<0){say.red++;return w.kapat(4008)}
  let m;try{m=JSON.parse(s)}catch(e){say.red++;return w.kapat(4002)}if(!m||typeof m!='object')return w.kapat(4002);
  if(!b.id){if(m.k!='merhaba')return w.kapat(4003);if(m.surum!==DUEL.SURUM){w.yolla({k:'hata',kod:'surum'});return w.kapat(4004)}clearTimeout(kim);let id=jetonAc(m.jeton);if(!id||!OY[id]){id=crypto.randomBytes(9).toString('base64url');OY[id]={puan:1000,m:0,g:0}}const o=OY[id];o.ad=temizAd(m.ad);o.av=tam(m.av,0,3);o.sv=tam(m.sv,1,999);o.son=t;kirli=true;b.id=id;
   /* aynı kimlik ikinci kez bağlanırsa eskisi kapanır */const e=CANLI.get(id);CANLI.set(id,b);if(e){e.dev=1;e.w.kapat(4005)}w.yolla({k:'hosgeldin',jeton:id+'.'+imza(id),ben:profil(id),simdi:t,cevrim:CANLI.size});const M=MACLAR.get(id);if(M)M.dondu(id);else if(o.bek)w.yolla({...o.bek,gec:1});return}
  const M=MACLAR.get(b.id);
  switch(m.k){
   case'ping':w.yolla({k:'pong',c:m.c,s:t});break;
   case'yanki':if(m.n===b.pn&&b.pg){b.rtt=b.rtt*.6+Math.min(1000,t-b.pg)*.4;b.pg=0}break;
   case'sira':if(!M&&!SIRA.some(x=>x.id==b.id)){SIRA.push({id:b.id,t});w.yolla({k:'bekle',sirada:SIRA.length})}break;
   case'sirasil':sirasil(b.id);w.yolla({k:'sirada',v:0});break;
   case'atis':{const s=M?M.atis(b.id,m):'yok';if(s!='tamam'){say.red++;w.yolla({k:'red',no:m.no,neden:s})}break}
   case'aldim':if(OY[b.id].bek&&OY[b.id].bek.mid===m.mid){delete OY[b.id].bek;kirli=true}break;
   case'birak':M&&M.birak(b.id);break;
   default:say.red++}};
 w.olay.kapandi=()=>{clearTimeout(kim);const n=(IPS.get(ip)||1)-1;n?IPS.set(ip,n):IPS.delete(ip);if(b.dev||!b.id||CANLI.get(b.id)!=b)return;CANLI.delete(b.id);sirasil(b.id);const M=MACLAR.get(b.id);M&&M.koptu(b.id)};BAG.add(b)}
const BAG=new Set(),sirasil=id=>{const i=SIRA.findIndex(x=>x.id==id);if(i>=0)SIRA.splice(i,1)};
/* canlılık: 3 saniyede bir yoklama; 9 saniye sessiz kalan bağlantı kopmuş sayılır. Gecikmeyi sunucu kendisi ölçer */
setInterval(()=>{const t=Date.now();for(const b of BAG){if(!b.id||CANLI.get(b.id)!=b){if(t-b.hz>15000)BAG.delete(b);continue}if(t-b.w.son>9000){b.w.kapat(4006);continue}if(!b.pg||t-b.pg>6000){b.pg=t;b.pn=(b.pn||0)+1;b.w.yolla({k:'yokla',n:b.pn})}}},3000).unref();
/* ---- eşleştirme: puanı yakın olanlar önce; bekledikçe aralık genişler. Şüpheli hesaplar yalnız birbiriyle eşleşir ---- */
setInterval(()=>{const t=Date.now();for(let i=0;i<SIRA.length;i++){const a=SIRA[i],A=OY[a.id];let j=-1,en=1e9;for(let k=i+1;k<SIRA.length;k++){const b=SIRA[k],B=OY[b.id];if(!!A.sup!=!!B.sup)continue;const f=Math.abs(A.puan-B.puan),izin=120+Math.max(t-a.t,t-b.t)*.06;if(f<=izin&&f<en){en=f;j=k}}if(j>=0){const b=SIRA[j];SIRA.splice(j,1);SIRA.splice(i,1);i--;macKur(a.id,b.id)}}},400).unref();
function macKur(a,b){const id=crypto.randomBytes(6).toString('base64url'),P=[a,b],kim=x=>P.indexOf(x);say.mac++;
 const M=DUEL.Mac({tohum:crypto.randomBytes(4).readInt32LE(0),simdi:Date.now,zamanla:(ms,f)=>{const z=setTimeout(f,ms);return()=>clearTimeout(z)},yolla:(i,m)=>yolla(P[i],m),gecikme:i=>{const c=CANLI.get(P[i]);return c?c.rtt:200},bitti:(r,K)=>bitti(P,r,K,id)});
 const S={atis:(x,m)=>M.atisAl(kim(x),m),koptu:x=>M.koptu(kim(x)),dondu:x=>{const i=kim(x);yolla(x,{k:'mac',mid:id,sen:i,oy:P.map(profil),devam:1});M.dondu(i)},birak:x=>M.birak(kim(x))};MACLAR.set(a,S);MACLAR.set(b,S);
 P.forEach((x,i)=>yolla(x,{k:'mac',mid:id,sen:i,oy:P.map(profil)}));M.basla();P.forEach((x,i)=>{if(!CANLI.has(x))M.koptu(i)})}
function bitti(P,r,K,mid){P.forEach(x=>MACLAR.delete(x));const g=gun(),A=P.map(x=>OY[x]);
 /* aynı iki kişinin danışıklı maçları: günde üçten sonrası puan ve ödül vermez */const cift=[...P].sort().join('|');if(CIFT.gun!=g){CIFT={gun:g,n:{}}}const kac=CIFT.n[cift]=(CIFT.n[cift]||0)+1,say_=kac<=3&&r.kazanan>=0,bek=1/(1+10**((A[1].puan-A[0].puan)/400)),s=r.kazanan==0?1:0,dg=say_?Math.round(24*(s-bek)):0;
 P.forEach((x,i)=>{const o=A[i],kz=r.kazanan==i;o.m++;if(kz)o.g++;const d=i?-dg:dg;o.puan=Math.max(100,o.puan+d);if(o.og!=g){o.og=g;o.on=0}let od=null;if(say_&&o.on<10&&K[i].atis.some(a=>a&&a.tip!='sure')){o.on++;od=kz?{c:350,x:40}:{c:120,x:15}}
  /* insan elinin yapamayacağı isabet: son 12 isabetin ortalama sapması 6 mm altındaysa hesap işaretlenir */o.sp=(o.sp||[]).concat(K[i].atis.filter(a=>a&&a.tip=='hedef').map(a=>+a.d.toFixed(4))).slice(-12);if(o.sp.length>=12&&o.sp.reduce((p,q)=>p+q,0)/12<.006&&!o.sup){o.sup=g;console.log('şüpheli',x)}
  /* sonuç, oyuncu aldığını bildirene kadar saklanır: maç sonunda kopan oyuncu ödülünü yitirmez */o.bek={...r,mid,sen:i,oy:P.map(profil),derece:d,puan:o.puan,odul:od};yolla(x,o.bek)});kirli=true}
let CIFT={gun:'',n:{}};
/* ---- dosyalar ve durum ---- */
const TUR={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',png:'image/png',jpg:'image/jpeg',woff:'font/woff',woff2:'font/woff2',json:'application/json',mp3:'audio/mpeg',svg:'image/svg+xml'},ACIK=/^(index\.html|kurtarma\.html|(js|css|assets)\/[\w./-]+)$/;
const sv=http.createServer((q,r)=>{const u=decodeURI((q.url||'/').split('?')[0].replace(/%(?![0-9a-f]{2})/gi,''));if(u=='/duello/durum'){r.writeHead(200,{'content-type':'application/json','cache-control':'no-store'});return r.end(JSON.stringify({surum:DUEL.SURUM,cevrim:CANLI.size,sira:SIRA.length,mac:MACLAR.size/2}))}
 const f=u=='/'?'index.html':u.slice(1),t=path.normalize(path.join(KOK,f));if(q.method!='GET'||f.includes('..')||!ACIK.test(f)||!t.startsWith(KOK+path.sep)){r.writeHead(404);return r.end()}fs.stat(t,(e,s)=>{if(e||!s.isFile()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TUR[t.split('.').pop()]||'application/octet-stream','content-length':s.size,'cache-control':'public, max-age=300','x-content-type-options':'nosniff'});fs.createReadStream(t).pipe(r)})});
sv.on('clientError',(e,s)=>s.destroy());
sv.on('upgrade',(q,s,h)=>{s.on('error',()=>s.destroy());const ip=ORT.KM_VEKIL?String(q.headers['x-forwarded-for']||'').split(',')[0].trim()||s.remoteAddress:s.remoteAddress,kay=q.headers.origin,izin=(ORT.KM_KAYNAK||'').split(',').filter(Boolean);let ok=!kay;try{ok=ok||new URL(kay).host==q.headers.host||izin.includes(kay)}catch(e){}
 if((q.url||'').split('?')[0]!='/duello/ws'||!ok||(IPS.get(ip)||0)>=IPSINIR){say.red++;return s.end('HTTP/1.1 403 Forbidden\r\n\r\n')}const w=WS.kabul(q,s,h);if(w){IPS.set(ip,(IPS.get(ip)||0)+1);baglandi(w,ip)}});
const kapan=()=>{try{kirli=true;yazDB()}catch(e){}process.exit(0)};process.on('SIGTERM',kapan);process.on('SIGINT',kapan);process.on('uncaughtException',e=>console.error('beklenmeyen',e));
sv.listen(PORT,()=>console.log('KartMaster düello sunucusu hazır, port '+PORT));
