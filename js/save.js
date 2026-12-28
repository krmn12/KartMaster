/* ---------- KAYIT: ilerleme bu cihazda saklanır ---------- */
const SAVE=(()=>{
 const KEY='km.kayit1',def=()=>({v:1,ad:'KartMaster',av:0,coin:500,gem:40,xp:0,vip:0,cards:{maca:1,ejder:1,k001:1,k003:1,k010:1},suits:['ciplak','ejder'],throws:['klasik'],card:'ejder',suit:'ejder',thr:'klasik',stars:{},story:0,daily:{day:0,streak:0,best:0,score:0},login:{day:0,n:0},ach:{},st:{throws:0,hits:0,broken:0,bulls:0,moving:0,chains:0,levels:0,perfects:0,story:0,best:0,duels:0,foes:0,saga:0,kule:0,yildiz:0},set:{follow:true,q:2},kmk:0,saga:{done:0,best:{}},kule:{s:{},son:1},adet:{},toz:0,paket:2,deste:[],sezon:{ay:0,p:0,al:0},duelG:0});
 let d=def(),ok=true;
 try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r&&r.v==1){const b=def();for(const k in b)d[k]=r[k]&&typeof b[k]=='object'&&!Array.isArray(b[k])?{...(k=='cards'?{}:b[k]),...r[k]}:r[k]??b[k]}}catch(e){ok=false}
 const put=()=>{try{localStorage.setItem(KEY,JSON.stringify(d));ok=true}catch(e){ok=false}};
 const day=(t=new Date())=>t.getFullYear()*10000+(t.getMonth()+1)*100+t.getDate();
 /* seviye n için gereken toplam deneyim */
 const need=n=>150*n*(n+1)/2,level=()=>{let n=1;while(d.xp>=need(n))n++;return n};
 return{get d(){return d},get ok(){return ok},put,day,level,need,isVip:()=>d.vip>Date.now(),reset(){d=def();put()}};
})();
