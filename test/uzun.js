const fs=require('fs'),vm=require('vm'),D=__dirname+'/../js/';const st={};globalThis.localStorage={getItem:k=>st[k]??null,setItem:(k,v)=>{st[k]=v},removeItem:k=>{delete st[k]}};
const rd=f=>fs.readFileSync(D+f+'.js','utf8');
vm.runInThisContext(['math','handgeo','physics','rigid','kule'].map(rd).join('\n')+'\n'+rd('data').split('/* ---------- KART ÇİZİMLERİ')[0]+'\n'+rd('ekipman').split('const EKIPMAN=')[0]+rd('hareket')+'\n'+rd('kartlar').split('/* ---------- 100 KART ÇİZİMİ')[0]+'\n'+rd('sekiller')+rd('bolumler')+rd('save')+rd('ilerleme')+';Object.assign(globalThis,{ILER,SAVE,BOLUM,KART,ESYA,TUR_YT,SANDIK,CARDS,GOREVLER})');
const A=[ESYA,KART];console.log('kart nadirlik',[0,1,2,3,4].map(r=>KART.filter(c=>c.r==r).length),'baslangicta esya',ESYA.length);
const topGold=[0,1,2,3,4].map(r=>KART.filter(c=>c.r==r).length*10*[60,150,400,1200,3000][r]);console.log('hepsini altinla acma',topGold,topGold.reduce((a,b)=>a+b));
const max=[0,1,2,3,4].map(r=>100*[60,150,400,1200,3000][r]+[[0,500,1000,1500,2000],[0,1250,2500,3750,5000],[0,2000,4000,6000,8000],[0,2500,5000,7500,10000],[0,4000,8000,12000,16000]][r].reduce((a,b)=>a+b));console.log('tek karti en ust seviyeye',max);
/* yalniz sandik: kac sandikta ilk N kart */
const bas=JSON.stringify(SAVE.d);const dene=(tur,N)=>{let R=[];for(let q=0;q<60;q++){Object.assign(SAVE.d,JSON.parse(bas));const d=SAVE.d;d.sandik[tur]=1e6;d.coin=1e9;let i=0;const hedef=KART.filter(c=>c.r>=0);for(;i<6000;i++){ILER.ac(tur);for(const c of hedef)if(!ILER.lv(c)&&ILER.hazir(c))ILER.yukselt(c);if(KART.filter(c=>ILER.lv(c)).length>=N)break}R.push(i+1)}R.sort((a,b)=>a-b);return R[30]};
for(const t of['gumus','altin','epik','efsane','destan'])console.log(t,'ilk yeni kart',dene(t,2),'10 kart',dene(t,10),'50 kart',dene(t,50));


const DAILY=[[500,0],[750,0],[1000,5],[1250,0],[1500,10],[2000,0],[3000,30]],GS={2:'gumus',6:'altin'};
function gun(P,G,tek){Object.assign(SAVE.d,JSON.parse(bas));const d=SAVE.d;let n=1,out={},ilk=0,dur=[],acilan=0;const odul=n=>{const b=BOLUM[n-1];let c=120+n*8+b.zor*40+(n<10?60:0),g=0;if(n%5==0)g=5+(n/50|0)*2;if(n%10==5)c=Math.round(c*1.5/10)*10;if(n%20==0)g+=10+b.d;return[c,g]};
 for(let t=1;t<=G;t++){const[lc,lg]=DAILY[(t-1)%7];d.coin+=lc;d.gem+=lg;if(GS[(t-1)%7])d.sandik[GS[(t-1)%7]]++;d.sandik.gumus+=P.u;
  /* gorevler */const L=[...GOREVLER].sort(()=>Math.random()-.5).slice(0,P.g);for(const g of L)ILER.odulVer(g[4]);if(P.g>=5)d.sandik.altin++;
  for(let i=0;i<P.b&&n<=300;){const o=ILER.oneri(n);if(ILER.lv(o.c)<o.lv){const e=ILER.eksik(o.c,o.lv);if(d.coin>=e.altin)ILER.tamamla(o.c,o.lv,'altin');else{if(!dur.length||dur[dur.length-1]!=n)dur.push(n);const r=n>1?odul(n-1)[0]*.2:50;d.coin+=r;i++;continue}}const[c,g]=odul(n);d.coin+=c;d.gem+=g;const be=ILER.bolumEsya(n);if(be)ILER.ekle(be.o,be.n);n++;i++}
  while(d.gem>=60){d.gem-=60;d.sandik.epik++}
  const oo=n<=300?ILER.oneri(n):0,pay=oo&&ILER.lv(oo.c)<oo.lv?ILER.eksik(oo.c,oo.lv).altin:0;if(P.al)while(d.coin>6000+pay){d.coin-=2400;d.sandik.altin++}
  for(const k in d.sandik)while(d.sandik[k]>0){ILER.ac(k);acilan++}
  for(const c of KART)if(!ILER.lv(c)&&ILER.hazir(c))ILER.yukselt(c);
  if([1,3,7,14,30,60,90].includes(t))out[t]={kart:KART.filter(c=>ILER.lv(c)).length,nad:[0,1,2,3,4].map(r=>KART.filter(c=>c.r==r&&ILER.lv(c)).length).join('/'),bolum:n-1,altin:Math.round(d.coin),sandik:acilan}}
 return{out,dur}}
for(const[a,P]of[['rahat',{b:4,u:1,g:2,al:1}],['duzenli',{b:10,u:3,g:5,al:1}]]){const R=[];for(let i=0;i<25;i++)R.push(gun(P,90));console.log(a,'bekleyen bolumler',R[0].dur.join());for(const t of[1,3,7,14,30,60,90]){const m=k=>R.map(r=>r.out[t][k]).sort((a,b)=>a-b)[12];console.log(' gun',t,'kart',m('kart'),R[5].out[t].nad,'bolum',m('bolum'),'altin',m('altin'),'sandik',m('sandik'))}}
let tg=0,tc=0;for(let n=1;n<=300;n++){const b=BOLUM[n-1];tc+=120+n*8+b.zor*40;if(n%5==0)tg+=5+(n/50|0)*2;if(n%20==0)tg+=10+b.d}console.log('300 bolum toplam altin',tc,'elmas',tg,'zor',[1,50,100,200,300].map(n=>BOLUM[n-1].zor));

Object.assign(SAVE.d,JSON.parse(bas));for(const n of[5,21,53,77,121,216,221,222,223,224,230,260]){const o=ILER.oneri(n);console.log(n,o.c.ad,'r'+o.c.r,'sv',o.lv,'sifirdan',ILER.eksik(o.c,o.lv).altin)}