const fs=require('fs'),vm=require('vm'),D=__dirname+'/../js/';const st={};globalThis.localStorage={getItem:k=>st[k]??null,setItem:(k,v)=>{st[k]=v},removeItem:k=>{delete st[k]}};
const rd=f=>fs.readFileSync(D+f+'.js','utf8');
vm.runInThisContext(['math','handgeo','physics','rigid','kule'].map(rd).join('\n')+'\n'+rd('data').split('/* ---------- KART ÇİZİMLERİ')[0]+'\n'+rd('ekipman').split('const EKIPMAN=')[0]+rd('hareket')+'\n'+rd('kartlar').split('/* ---------- 100 KART ÇİZİMİ')[0]+'\n'+rd('sekiller')+rd('bolumler')+rd('save')+rd('ilerleme')+';Object.assign(globalThis,{ILER,SAVE,BOLUM,KART,ESYA,TUR_YT,SANDIK,CARDS,GOREVLER})');
let k=0;for(let n=1;n<=300;n++){const o=ILER.oneri(n);if(!TUR_YT[BOLUM[n-1].tur[0]].some(y=>o.c.yt.includes(y))){k++;console.log('tur uymuyor',n,o.c.ad,BOLUM[n-1].tur[0])}}
/* oyuncu: her bolumu bir kez kazanir, eksik karti sandiktan cikarir, parasi biterse eski bolumu tekrar oynar */
const d=SAVE.d;let kilit=0,tekrar=0,ac=0;for(let n=1;n<=300;n++){const o=ILER.oneri(n);let q=0;if(!ILER.kartTamam(n))kilit++;while(!ILER.kartTamam(n)&&q++<500){if(ILER.hazir(o.c)&&ILER.yukselt(o.c))continue;const t=d.coin>=2400?'altin':'gumus';if(d.coin<SANDIK[t].altin){tekrar++;d.coin+=Math.round((120+n*8)*.2);continue}d.coin-=SANDIK[t].altin;d.sandik[t]++;ILER.ac(t);ac++}if(!ILER.kartTamam(n)){console.log('OLMADI',n);break}d.kule.s[n]=1;d.coin+=120+n*8+BOLUM[n-1].zor*40}
console.log('uyumsuz',k,'| kart sarti duragi',kilit,'| acilan sandik',ac,'| gereken tekrar oyun',tekrar,'| son altin',d.coin);
/* sandik oranlari */
const say=[0,0,0,0,0];d.sandik.gumus=20000;for(let i=0;i<20000;i++)for(const x of ILER.ac('gumus').L)say[x.o.r]++;const T=say.reduce((a,b)=>a+b);console.log('gumus oran %',say.map(x=>(x/T*100).toFixed(1)).join(' '));
console.log('gorev',ILER.gorevler().map(g=>g.ad).join(', '));console.log('esya',ESYA.length);
