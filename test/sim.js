const fs=require('fs'),vm=require('vm'),D=require('path').join(__dirname,'../js/');
const L=['math','carpisma','physics','rigid','kule'].concat([]).concat(fs.existsSync(D+'bolumler.js')?['sekiller','bolumler','zorluk','engel']:[]);
vm.runInThisContext(L.map(f=>fs.readFileSync(D+f+'.js','utf8')).join('\n')+'\nconst CARDS=[];'+fs.readFileSync(D+'kartlar.js','utf8').split('/* ---------- 100 KART ÇİZİMİ')[0]+';Object.assign(globalThis,{V,M,RB,KULE,KART,KART_YETENEK,YETENEK,qrot,rng,clamp,mix,solveThrow'+(L.length>4?',BOLUM,BANT,ENGEL,KAVIS,ucusSn,flightStep,setW:v=>{WIND=v}':'')+'})',{filename:'oyun.js'});
/* bekleyince kendiliğinden bozulmuyor mu */
global.durgun=(b,sn=6)=>{const G=KULE.Sim(b);for(const x of G.W.bodies)if(x.im)x.sl=false;const p0=G.parca.map(x=>x.p.slice());const n=sn*60;for(let i=0;i<n;i++)G.step(1/60);let mx=0;if(!G.pads.some(p=>p.mv))G.parca.forEach((x,i)=>{if(!x.asi&&!x.yok)mx=Math.max(mx,V.len(V.sub(x.p,p0[i])))});return{say:G.say(),bitti:G.bitti,mx:+mx.toFixed(3),uy:G.parca.filter(x=>!x.sl).length,n:G.parca.length,yok:G.parca.filter(x=>x.yok).length}};
const EYE=[0,1.56,0];
global.at=(G,q,tur,pow=1)=>{const p=G.O||[.05,1.36,-.45],n0=V.norm([-.20,.95,.24]);return G.at(p,solveThrow(p,q,n0,46,17),n0,tur,pow)};
