/* ---------- DÜELLO BAĞLANTISI ----------
   Çevrimiçi: oyunun sunucusuna WebSocket. Adres: <meta name="km-sunucu" content="https://..."> varsa o, yoksa oyunun açıldığı adres.
   Antrenman: aynı hakem tarayıcının içinde çalışır; rakip bottur ve ekranda böyle yazar. İki yol da aynı iletileri üretir. */
const DAG=(()=>{
 const meta=document.querySelector('meta[name="km-sunucu"]'),kok=()=>{const a=(meta&&meta.content||'').replace(/\/$/,'');return a||(/^https?:/.test(location.protocol)?location.origin:'')};
 let jeton=null,sonMid=null;try{const k=JSON.parse(localStorage.getItem('km.duello')||'{}');jeton=k.jeton||null;sonMid=k.mid||null}catch(e){}
 const yaz=()=>{try{localStorage.setItem('km.duello',JSON.stringify({jeton,mid:sonMid}))}catch(e){}};
 /* sunucu var mı: yoksa oyuncuya açıkça söylenir */
 async function yokla(){const k=kok();if(!k)return null;const c=new AbortController(),z=setTimeout(()=>c.abort(),4000);try{const r=await fetch(k+'/duello/durum',{signal:c.signal,cache:'no-store'});if(!r.ok)return null;const j=await r.json();return j&&j.surum===DUEL.SURUM?j:null}catch(e){return null}finally{clearTimeout(z)}}
 function Uzak(kim,on){let ws=null,bitti=false,off=0,rtt=1e9,den=0,pz=null,macta=false,ilk=true,son=0,acik=false;
  const yolla=m=>{if(ws&&ws.readyState==1){ws.send(JSON.stringify(m));return true}return false};
  const ping=()=>yolla({k:'ping',c:performance.now()});
  function bagla(){if(bitti)return;acik=false;const w=ws=new WebSocket(kok().replace(/^http/,'ws')+'/duello/ws');const zz=setTimeout(()=>{if(w.readyState!=1)w.close()},5000);
   w.onopen=()=>{clearTimeout(zz);w.send(JSON.stringify({k:'merhaba',surum:DUEL.SURUM,jeton,...kim}))};
   w.onmessage=e=>{if(w!=ws)return;son=performance.now();let m;try{m=JSON.parse(e.data)}catch(x){return}
    if(m.k=='pong'){const n=performance.now(),r=n-m.c;/* en kısa gidiş dönüş en doğru saat farkını verir */if(r<rtt+8){rtt=Math.min(rtt,r);off=m.s+r/2-n}rtt+=.5;return}
    if(m.k=='yokla'){yolla({k:'yanki',n:m.n});return}
    if(m.k=='hosgeldin'){jeton=m.jeton;yaz();acik=true;den=0;if(rtt>1e8)off=m.simdi-performance.now();rtt=1e9;for(let i=0;i<5;i++)setTimeout(ping,i*120);clearInterval(pz);pz=setInterval(()=>{ping();if(performance.now()-son>9000)w.close()},2500);if(ilk){ilk=false}else on({k:'baglandi'})}
    if(m.k=='mac')macta=true;if(m.k=='bitti'){macta=false;yolla({k:'aldim',mid:m.mid});if(m.mid==sonMid)return;sonMid=m.mid;yaz()}
    on(m)};
   w.onclose=e=>{clearTimeout(zz);if(w!=ws||bitti)return;clearInterval(pz);if(e.code==4005||e.code==4004){bitti=true;on({k:'koptu',son:1,neden:e.code==4005?'baska':'surum'});return}/* yeniden bağlanma: hızlı başlar, seyrekleşir; maç 20 saniye bekler */den++;const ust=macta?26:4;if(den>ust){bitti=true;on({k:'koptu',son:1,neden:'ag'});return}on({k:'koptu',macta});setTimeout(bagla,Math.min(2000,250*den))};w.onerror=()=>{}}
  const gor=()=>{if(!document.hidden&&!bitti&&ws&&ws.readyState>1){den=0}};document.addEventListener('visibilitychange',gor);bagla();
  return{tur:'uzak',yolla,simdi:()=>performance.now()+off,get rtt(){return rtt>1e8?null:Math.round(rtt)},get acik(){return acik},_ws:()=>ws,kapat(){bitti=true;clearInterval(pz);document.removeEventListener('visibilitychange',gor);if(ws)ws.close()}}}
 /* antrenman: hakem burada çalışır */
 function Yerel(kim,on,ust=.34){let M=null,kapali=false;const Z=new Set(),zam=(ms,f)=>{const z=setTimeout(()=>{Z.delete(z);kapali||f()},ms);Z.add(z);return()=>{clearTimeout(z);Z.delete(z)}},simdi=()=>performance.now();
  const bot=m=>{if(m.k!='tur')return;const t=1400+Math.random()*3600;zam(m.bas-simdi()+t,()=>{const b=DUEL.botYol(m.T,t/1000,ust);M.atisAl(1,{no:m.no,t,...b})})};
  zam(300,()=>{on({k:'mac',mid:'a',sen:0,antrenman:1,oy:[{...kim},{ad:'Antrenman botu',av:2,sv:1,bot:1}]});M=DUEL.Mac({tohum:Math.random()*2**31|0,simdi,zamanla:zam,yolla:(i,m)=>i?bot(m):zam(0,()=>on(m)),bitti:r=>zam(0,()=>on({...r,sen:0,antrenman:1}))});M.basla()});
  return{tur:'yerel',yolla(m){if(!M)return false;if(m.k=='atis'){const s=M.atisAl(0,m);if(s!='tamam')on({k:'red',no:m.no,neden:s})}if(m.k=='birak')M.birak(0);return true},simdi,rtt:0,acik:true,kapat(){kapali=true;for(const z of Z)clearTimeout(z);M&&M.kapat()}}}
 return{yokla,Uzak,Yerel,kok}})();
