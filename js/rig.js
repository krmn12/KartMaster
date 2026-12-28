/* ---------- KARAKTERLER: eklemli gövde, zırh parçaları, anahtar kare animasyonları ---------- */
/* karakter +Z yönüne bakar; ölçü metre; boy yaklaşık 1,78 */
const RIG=(()=>{
 const sets={};
 const J={hip:.94,chest:.12,neck:.50,sh:[.205,.40],ua:.27,fa:.25,th:.43,leg:.095};
 function build(st){
  if(sets[st])return sets[st];const K=geoKit(st.length*13+5),{box,tube,lathe,poly,quad}=K,o={},take=n=>o[n]=K.take().m,W=2;
  const el=(p,r,c,l=5,seg=16)=>{const q=[];for(let i=0;i<=9;i++){const a=i/9*3.1416;q.push([-Math.cos(a)*r[1],Math.sin(a)*r[0]+1e-4,Math.sin(a)*(r[2]||r[0])+1e-4])}tube(p,q,l,.2,c,{seg})};
  const S={ronin:{cl:[.34,.36,.50],c2:[.20,.20,.28],sash:[1.2,.22,.18],skin:[1.9,1.25,.95],ar:0,eye:[1,.10,.06],hat:'kasa'},
   muhafiz:{cl:[.42,.34,.30],c2:[.22,.24,.26],sash:[1.3,1.0,.45],skin:[1.9,1.3,1],ar:[.24,.30,.28],trim:[1.2,.85,.35],eye:0,hat:'jingasa'},
   yuzbasi:{cl:[.55,.16,.14],c2:[.20,.16,.18],sash:[1.8,1.4,.6],skin:[1.8,1.2,.9],ar:[.62,.13,.10],trim:[1.5,1.1,.45],eye:0,hat:'kabuto',cape:[.9,.15,.12]},
   bekci:{cl:[1.7,1.65,1.55],c2:[1.0,.98,.95],sash:[1.5,1.1,.4],skin:[2,1.9,1.7],ar:[1.0,.80,.38],trim:[1.6,1.2,.5],eye:[.35,.9,1],hat:'maske'},
   ren:{cl:[1.25,.16,.20],c2:[.16,.15,.19],sash:[.25,.24,.30],skin:[2.1,1.55,1.25],ar:0,eye:[.25,.75,1],hat:'sac',coat:[1.35,.14,.18]},
   golge:{cl:[.20,.17,.28],c2:[.12,.10,.16],sash:[1.3,.75,.25],skin:[.25,.2,.32],ar:[.17,.14,.22],trim:[1.5,.95,.35],eye:[.80,.18,1],hat:'dev',cape:[.30,.10,.42],big:1}}[st];
  const ar=S.ar,tr=S.trim||[.5,.4,.3],B=S.big?1.12:1;
  /* kalça ve hakama */
  tube([0,0,0],[[-.36,.215*B,.18*B],[-.26,.205*B,.17*B],[-.12,.19*B,.155*B],[.02,.165*B,.13*B],[.14,.155*B,.115*B]],5,.32,S.cl,{seg:26,nf:9,fold:.07});tube([0,.03,0],[[0,.168*B,.135*B],[.02,.182*B,.148*B],[.10,.178*B,.143*B],[.12,.16*B,.125*B]],5,.25,S.sash,{seg:20});box([.05,-.10,.155*B],[.022,.13,.008],5,.2,S.sash,{rz:.08});box([.10,-.08,.150*B],[.020,.11,.008],5,.2,S.sash,{rz:-.10});
  if(ar)for(let i=0;i<7;i++){const a=(i-3)*.62;for(let k=0;k<3;k++)box([Math.sin(a)*(.195+k*.012)*B,-.05-k*.085,Math.cos(a)*(.165+k*.012)*B],[.054,.044,.009],3,.25,k%2?ar:ar.map(x=>x*1.25),{ry:a,rx:-.13});box([Math.sin(a)*.222*B,-.268,Math.cos(a)*.192*B],[.056,.008,.011],3,.2,tr,{ry:a})}
  take('hips');
  /* gövde */
  tube([0,0,0],[[-.06,.150*B,.115*B],[.08,.160*B,.122*B],[.22,.185*B,.135*B,.005],[.34,.200*B,.138*B,.008],[.43,.175*B,.115*B],[.49,.090,.080],[.53,.056,.058]],5,.32,S.cl,{seg:22,nf:7,fold:.025});
  for(const s of[-1,1])box([s*.052,.30,.128*B],[.028,.20,.010],5,.2,S.sash.map(x=>x*.55+.1),{rz:s*.27,rx:-.05});el([0,.36,.085],[.045,.07,.05],S.skin);
  if(ar){tube([0,0,.004],[[-.03,.168*B,.134*B],[-.02,.182*B,.148*B],[.16,.196*B,.158*B],[.34,.206*B,.160*B],[.40,.17*B,.13*B]],3,.35,ar,{seg:22});for(const y of[.04,.12,.20,.28])tube([0,y,.004],[[0,.190*B+y*.05,.153*B+y*.04],[.008,.197*B+y*.05,.160*B+y*.04],[.016,.190*B+y*.05,.153*B+y*.04]],3,.2,tr,{seg:22});poly([[-.05,.30],[0,.24],[.05,.30],[.035,.35],[-.035,.35]],.172*B,S.eye||[1,.7,.2],11,.35)}
  if(S.cape){for(let i=0;i<9;i++){const t=(i-4)/4,p=(y,w,z)=>[t*w,y,z-Math.cos(i*2.1)*.02];const q=(i+1-4)/4,r=(y,w,z)=>[q*w,y,z-Math.cos((i+1)*2.1)*.02];if(i==8)break;const H=[[.44,.17,-.10],[.05,.24,-.20],[-.40,.30,-.26],[-.78,.33,-.30]];for(let k=0;k<3;k++){const P=[p(...H[k]),r(...H[k]),r(...H[k+1]),p(...H[k+1])],U=[[0,0],[.1,0],[.1,.3],[0,.3]];quad(P,[0,.1,-1],U,S.cape,1,5);quad(P.slice().reverse(),[0,.1,1],U,S.cape.map(x=>x*.5),1,5)}}}
  if(S.coat)for(const s of[-1,1])for(let k=0;k<5;k++)box([s*(.07+k*.030),-.20-k*.004,.115-k*.055],[.022,.32,.010],5,.3,S.coat.map(x=>x*(.8+k*.08)),{ry:s*(.25+k*.38),rx:-.07});
  take('chest');
  /* baş */
  tube([0,0,0],[[-.03,.050,.050],[.05,.050,.050]],5,.2,S.skin,{seg:12});el([0,.125,.010],[.080,.112,.094],S.skin);
  if(S.hat=='kasa'){tube([0,.03,.004],[[0,.072,.080],[.03,.090,.106],[.075,.087,.105],[.085,.07,.09]],5,.15,S.c2,{seg:16});lathe([0,.165,0],[[.265,0],[.262,.012],[.14,.085],[.03,.145],[0,.15]],5,.10,[1.25,1.0,.62],26);lathe([0,.163,0],[[0,.10],[.12,.06],[.262,0]],5,.12,[.5,.4,.26],22)}
  if(S.hat=='jingasa'){lathe([0,.165,0],[[.215,0],[.213,.010],[.13,.06],[.03,.115],[0,.118]],3,.4,ar,24);lathe([0,.163,0],[[0,.08],[.10,.045],[.213,0]],3,.4,[.2,.14,.12],20);poly([[-.03,.20],[0,.17],[.03,.20],[0,.23]],.165,[1,.75,.3],11,.3);box([0,.045,.098],[.034,.006,.008],5,.1,S.c2)}
  if(S.hat=='kabuto'||S.hat=='dev'){const g=S.hat=='dev';lathe([0,.13,0],[[.112,0],[.118,.03],[.108,.09],[.065,.135],[0,.150]],3,.3,ar.map(x=>x*1.3),24);for(let i=0;i<9;i++){const a=(i-4)*.36+3.1416;for(let k=0;k<4;k++)box([Math.sin(a)*(.130+k*.022),.115-k*.036,Math.cos(a)*(.130+k*.022)],[.036,.024,.007],3,.2,k%2?ar:ar.map(x=>x*1.4),{ry:a,rx:-.35})}
   box([0,.150,.128],[.105,.012,.030],3,.2,tr,{rx:.25});el([0,.075,.045],[.074,.070,.062],g?[.30,.10,.34]:[.55,.14,.12],3);for(const s of[-1,1]){box([s*.026,.050,.102],[.007,.020,.006],5,.05,[2.4,2.3,2],{rz:s*.15});const n=g?7:5;for(let k=0;k<n;k++){const t=k/(n-1);box([s*(.055+t*(g?.24:.13)-(g?t*t*.07:0)),.225+t*(g?.33:.17),.075-t*.03],[.018*(1-t*.75),g?.034:.024,.012*(1-t*.5)],3,.1,g?[.9,.55,.2]:tr,{rz:s*(-.9+t*(g?1.15:.7))})}if(g)for(const[t,l]of[[.35,.07],[.62,.06]])box([s*(.055+t*.24+.045),.225+t*.33+.03,.055],[.010,l*.6,.008],3,.1,[.9,.55,.2],{rz:s*-1.0})}lathe([0,.215,.108],[[0,0],[.030,.004],[.026,.02],[0,.024]],3,.1,tr,14)}
  if(S.hat=='maske'){el([0,.118,.028],[.086,.118,.092],[2.5,2.4,2.2]);box([0,.045,.118],[.020,.004,.004],5,.05,[1.4,.2,.15]);lathe([0,.17,0],[[.10,0],[.106,.02],[.09,.07],[.045,.12],[.05,.17],[0,.18]],3,.2,tr,20);for(const s of[-1,1])box([s*.125,.16,0],[.034,.055,.010],3,.1,tr,{rz:s*-.3})}
  if(S.hat=='sac'){for(let i=0;i<46;i++){const a=(i/46-.5)*5.0+3.14159,q=i%3;box([Math.sin(a)*(.074+q*.007),.155-q*.028-(Math.cos(a)<-.2?.05:0),Math.cos(a)*(.082+q*.008)],[.013,.060+(Math.cos(a)<-.2?.05:0),.010],5,.08,[2.5,2.5,2.75],{ry:a,rx:-.22,rz:(q-1)*.18})}el([0,.18,-.008],[.088,.070,.098],[2.4,2.4,2.65]);tube([0,.030,.006],[[0,.066,.082],[.02,.082,.098],[.050,.080,.099],[.058,.06,.08]],5,.15,S.c2,{seg:16});for(let k=0;k<5;k++)box([.02+k*.006,.11-k*.07,-.115-k*.012],[.024-k*.003,.042,.014],5,.1,[2.5,2.5,2.75],{rx:.12})}
  for(const s of[-1,1])if(S.eye)box([s*.031,.130,.1],[S.big?.021:.016,S.big?.008:.0055,.010],11,1,S.eye,{rz:s*(S.hat=='sac'||S.hat=='maske'?.1:.32)});else{box([s*.030,.128,.094],[.013,.0045,.008],5,.05,[.1,.08,.08]);box([s*.031,.146,.095],[.017,.0045,.007],5,.05,[.15,.12,.1],{rz:s*.2})}
  take('head');
  /* kollar */
  tube([0,0,0],[[-.27,.046*B,.048*B],[-.16,.056*B,.060*B],[-.05,.064*B,.070*B],[.04,.050*B,.058*B],[.07,.01,.01]],5,.22,S.cl,{seg:14,nf:4,fold:.05});if(ar)for(let k=0;k<4;k++)box([0,.045-k*.052,.004],[.078*B-k*.002,.031,.080*B],3,.2,k%2?ar:ar.map(x=>x*1.25),{rz:0});if(ar)box([0,-.142,.004],[.079*B,.006,.081*B],3,.2,tr);take('uarm');
  tube([0,0,0],[[-.25,.031*B,.031*B],[-.20,.034*B,.036*B],[-.05,.047*B,.049*B],[.03,.046*B,.048*B],[.045,.01,.01]],5,.2,ar||S.coat?S.c2:S.cl,{seg:14});if(ar||st=='ronin')for(let k=0;k<5;k++)box([0,-.055-k*.036,.030*B],[.036*B-k*.002,.014,.022],3,.12,ar?tr.map(x=>x*.6):[.4,.36,.34]);
  if(!ar&&!S.coat)tube([0,0,0],[[-.17,.085,.075],[-.10,.075,.068],[.02,.055,.055]],5,.25,S.cl,{seg:16,nf:5,fold:.06});el([0,-.285,.004],[.030*B,.044*B,.036*B],S.big||S.coat?S.c2:S.skin,5,12);take('farm');
  /* bacaklar */
  tube([0,0,0],[[-.45,.062,.066],[-.30,.080,.086],[-.10,.092*B,.098*B],[.06,.088*B,.096*B]],5,.3,S.cl,{seg:16,nf:5,fold:.05});take('thigh');
  tube([0,0,0],[[-.40,.036,.040],[-.26,.047,.054,-.006],[-.10,.055,.060,-.006],[.02,.056,.060],[.05,.02,.02]],5,.25,S.c2,{seg:14});if(ar)for(let k=0;k<5;k++)box([(k-2)*.020,-.18,.050-Math.abs(k-2)*.007],[.009,.13,.008],3,.15,ar.map(x=>x*1.3));if(ar)el([0,.0,.035],[.05,.055,.034],ar,3,12);else for(let k=0;k<4;k++)tube([0,-.11-k*.07,-.002],[[0,.055-k*.003,.060-k*.003],[.012,.058-k*.003,.063-k*.003],[.024,.055-k*.003,.060-k*.003]],5,.1,S.c2.map(x=>x*2),{seg:12});
  box([0,-.425,.045],[.040,.022,.105],5,.15,S.c2);box([0,-.446,.045],[.044,.007,.112],W,.15,[.5,.4,.3]);take('shin');
  /* silah */
  const blade=(L,w,z0)=>{for(let k=0;k<10;k++){const t=k/9;box([0,Math.pow(t,2)*L*.10,z0+t*L],[.0045,w*(1-t*.35),L/18+.004],3,.4,[1.9,1.95,2.15],{rx:-t*.20})}};
  if(st=='ronin'){blade(.68,.016,.08);box([0,0,.045],[.034,.034,.007],3,.1,[.9,.65,.3]);box([0,0,-.08],[.013,.017,.12],5,.03,[.30,.28,.40])}
  if(st=='muhafiz'||st=='yuzbasi'){box([0,0,.10],[.013,.013,1.02],W,.3,[.75,.35,.25]);if(st=='yuzbasi')blade(.42,.026,1.14);else{box([0,0,1.24],[.005,.026,.13],3,.2,[1.9,1.95,2.1]);box([0,0,1.38],[.004,.012,.03],3,.2,[1.9,1.95,2.1])}for(let k=0;k<6;k++)box([(k-2.5)*.008,-.05,1.09],[.004,.06,.006],5,.04,[1.8,.25,.2])}
  if(st=='bekci'){box([0,0,.10],[.015,.015,.95],W,.3,[1.1,.8,.4]);for(let k=0;k<12;k++){const a=k/12*6.2832;box([Math.cos(a)*.10,Math.sin(a)*.10,1.10],[.030,.008,.010],3,.1,tr,{rz:a+1.57})}box([0,0,1.10],[.022,.022,.022],11,1,[.3,.85,1])}
  if(st=='golge'){box([0,0,.15],[.017,.017,1.20],W,.3,[.35,.22,.40]);blade(.86,.038,1.34);box([0,-.004,1.75],[.002,.010,.40],11,1,[.75,.15,1],{rx:-.1});for(const z of[1.30,1.20])box([0,0,z],[.026,.026,.012],3,.1,tr)}
  if(st=='ren')box([0,.02,.05],[.0315,.0012,.044],11,1,[.25,.70,1]);
  take('wpn');
  return sets[st]=o}

 /* poz kanalları */
 const N=23,I={y:0,rp:1,rr:2,sp:3,sy:4,hp:5,hy:6,rap:7,ras:8,re:9,lap:10,las:11,le:12,rlp:13,rls:14,rk:15,llp:16,lls:17,lk:18,wp:19,wy:20,rat:21,lat:22};
 const pose=o=>{const p=new Float32Array(N);for(const k in o)p[I[k]]=o[k];return p};
 /* duruşlar */
 const ST={
  kilic:pose({y:-.05,sp:.10,sy:-.25,hy:.22,rap:.75,ras:.12,re:1.15,lap:.95,las:-.32,le:1.05,rlp:-.15,rls:.12,rk:.30,llp:.42,lls:.10,lk:.42,wp:.75,wy:.12}),
  mizrak:pose({y:-.05,sp:.12,sy:-.55,hy:.50,rap:.10,ras:.25,re:1.45,lap:1.15,las:-.10,le:.45,rlp:-.32,rls:.12,rk:.35,llp:.45,lls:.10,lk:.45,wp:-.02,wy:.05}),
  dik:pose({rap:.12,ras:.16,re:.35,lap:.05,las:.10,le:.18,wp:1.35}),
  kart:pose({y:-.03,sp:.05,sy:-.40,hy:.36,rap:1.05,ras:.05,re:1.55,lap:.30,las:.30,le:1.0,rlp:-.2,rls:.12,rk:.25,llp:.35,lls:.08,lk:.35}),
  dev:pose({y:-.06,sp:.14,sy:-.30,hy:.28,rap:.60,ras:.35,re:.95,lap:.95,las:-.12,le:.85,rlp:-.22,rls:.2,rk:.35,llp:.42,lls:.18,lk:.45,wp:.55,wy:-.15})};
 /* saldırı ve tepki: [süre, kanallar]; vuruş anı 'v' */
 const A={
  kes:{v:.66,K:[[0,{}],[.42,{rap:2.75,re:1.0,lap:2.55,le:1.1,sy:-.55,sp:-.18,wp:1.2,y:0}],[.60,{rap:2.8,re:.9,lap:2.6,le:1.0,sy:-.6,sp:-.2,wp:1.3}],[.72,{rap:.75,re:.12,lap:.7,le:.35,sy:.45,sp:.5,wp:-.25,llp:.8,lk:.75,rlp:-.55,y:-.12}],[1.0,{rap:.55,re:.2,lap:.55,le:.4,sy:.5,sp:.5,wp:-.35,llp:.75,lk:.7,rlp:-.5,y:-.12}],[1.45,{}]]},
  yatay:{v:.60,K:[[0,{}],[.40,{rap:1.4,ras:1.15,re:1.2,lap:1.5,las:-.9,sy:-1.05,wp:.1,wy:-1.1}],[.54,{rap:1.4,ras:1.2,re:1.2,sy:-1.15,wp:.1,wy:-1.2}],[.68,{rap:1.4,ras:-.5,re:.25,lap:1.3,las:.2,le:.6,sy:.95,wp:0,wy:.9,llp:.7,lk:.6,y:-.10}],[.95,{rap:1.2,ras:-.4,re:.3,sy:.9,wy:.9,wp:0}],[1.4,{}]]},
  sapla:{v:.62,K:[[0,{}],[.40,{rap:-.35,re:1.9,lap:1.0,le:.9,sy:-.95,sp:.05,rlp:-.1,llp:.3,wp:0}],[.54,{rap:-.4,re:1.95,sy:-1.0,wp:0}],[.66,{rap:1.25,re:.2,lap:1.35,le:.15,sy:.25,sp:.35,llp:.95,lk:.85,rlp:-.65,rk:.1,y:-.17,wp:-.05}],[.92,{rap:1.2,re:.25,lap:1.3,sy:.2,sp:.35,llp:.9,lk:.8,rlp:-.6,y:-.16,wp:-.05}],[1.35,{}]]},
  at:{v:.42,K:[[0,{}],[.28,{rap:1.9,ras:.75,re:1.9,sy:-.85,sp:-.05}],[.38,{rap:2.0,ras:.8,re:1.9,sy:-.95}],[.48,{rap:1.45,ras:-.15,re:.12,sy:.45,sp:.18,llp:.6}],[.72,{rap:1.2,ras:-.35,re:.3,sy:.5}],[1.0,{}]]},
  yer:{v:.86,K:[[0,{}],[.55,{rap:2.9,re:.4,lap:2.9,le:.4,sp:-.35,wp:1.5,y:.05,hp:-.3}],[.76,{rap:3.0,re:.35,lap:3.0,le:.35,sp:-.4,wp:1.55,y:.06}],[.90,{rap:.95,re:.1,lap:.95,le:.1,sp:.75,wp:-.75,rlp:.7,rk:1.5,llp:.9,lk:1.2,y:-.34}],[1.5,{rap:.9,re:.15,lap:.9,le:.15,sp:.75,wp:-.75,rlp:.7,rk:1.5,llp:.9,lk:1.2,y:-.34}],[2.1,{}]]},
  buyu:{v:1.0,K:[[0,{}],[.6,{rap:2.5,ras:.7,re:.5,lap:2.5,las:.7,le:.5,sp:-.25,hp:-.35,wp:1.4,y:.04}],[1.5,{rap:2.6,ras:.8,re:.4,lap:2.6,las:.8,le:.4,sp:-.3,hp:-.4,wp:1.4,y:.05}],[2.0,{}]]},
  vurul:{v:9,K:[[0,{}],[.08,{sp:-.42,sy:.45,hp:-.35,rap:1.1,ras:.6,re:.7,lap:.8,las:.6,y:-.03}],[.40,{}]]},
  sersem:{v:9,K:[[0,{}],[.15,{sp:.55,hp:.5,rap:.3,lap:.2,re:.3,le:.3,rlp:.25,rk:.7,llp:.35,lk:.75,y:-.10,wp:-.5}],[1.0,{sp:.5,hp:.45,rap:.25,lap:.2,re:.3,le:.3,rlp:.25,rk:.7,llp:.35,lk:.75,y:-.10,wp:-.5}],[1.3,{}]]},
  blok:{v:9,K:[[0,{}],[.14,{rap:1.45,ras:-.35,re:1.25,lap:1.5,las:-.2,le:1.0,sy:.05,sp:.02,wp:1.15,wy:.9,y:-.10}],[9,{rap:1.45,ras:-.35,re:1.25,lap:1.5,las:-.2,le:1.0,sy:.05,sp:.02,wp:1.15,wy:.9,y:-.10}]]},
  ol:{v:9,K:[[0,{}],[.25,{sp:-.35,hp:-.5,rap:.9,ras:.9,re:.4,lap:.7,las:.9,le:.4,rlp:.2,rk:.8,llp:.1,lk:.9,y:-.14}],[.85,{rp:-1.50,y:-.80,sp:-.05,hp:-.15,rap:.4,ras:1.1,re:.3,lap:.3,las:1.0,le:.3,rlp:.1,rk:.25,llp:.25,lk:.45,wp:.2}],[9,{rp:-1.52,y:-.81,sp:-.03,hp:-.1,rap:.4,ras:1.15,re:.25,lap:.3,las:1.05,le:.25,rlp:.08,rk:.2,llp:.22,lk:.4,wp:.2}]]},
  diz:{v:9,K:[[0,{}],[.7,{y:-.46,rlp:-.05,rk:1.65,llp:1.45,lk:1.55,sp:.45,hp:.45,rap:.7,re:.5,lap:.3,le:.4,wp:-.75}],[99,{y:-.46,rlp:-.05,rk:1.65,llp:1.45,lk:1.55,sp:.45,hp:.45,rap:.7,re:.5,lap:.3,le:.4,wp:-.75}]]}};
 for(const k in A)for(const f of A[k].K)f[1]=Object.entries(f[1]).map(([n,v])=>[I[n],v]);
 const make=(st,stance,s=1)=>({m:build(st),stance:ST[stance],P:Float32Array.from(ST[stance]),s,a:null,at:0,ph:Math.random()*6,spd:0,side:0,look:0});
 const play=(r,a,sp=1)=>{r.a=a;r.at=0;r.asp=sp};
 const len=a=>{const K=A[a].K;return K[K.length-1][0]};
 function update(r,dt){
  const T=Float32Array.from(r.stance),t=r.at+=dt*(r.asp||1);r.ph+=dt*(1.2+r.spd*3.6);const mv=Math.min(1,r.spd/1.2);
  /* nefes ve yürüyüş */
  T[I.sp]+=Math.sin(r.ph*.9+1)*.02;T[I.rap]+=Math.sin(r.ph*.8)*.02;T[I.y]+=Math.sin(r.ph*.9)*.004;T[I.hy]+=r.look;
  if(mv>.05){const p=r.ph*1.0,sw=Math.min(.75,.32+r.spd*.13)*mv,d=r.back?-1:1;T[I.rlp]=mix(T[I.rlp],Math.sin(p)*sw*d,mv);T[I.llp]=mix(T[I.llp],-Math.sin(p)*sw*d,mv);T[I.rk]=mix(T[I.rk],.15+Math.max(0,Math.cos(p)*d)*sw*1.5,mv);T[I.lk]=mix(T[I.lk],.15+Math.max(0,-Math.cos(p)*d)*sw*1.5,mv);T[I.y]+=Math.abs(Math.cos(p))*.035*mv-.02;T[I.sy]+=Math.sin(p)*.10*mv;T[I.rr]+=Math.sin(p)*.025*mv-r.side*.10;T[I.sp]+=.06*r.spd*.5;if(r.arms){T[I.lap]+=Math.sin(p)*.35*mv;T[I.rap]-=Math.sin(p)*.2*mv}}
  if(r.a){const K=A[r.a].K;let i=1;while(i<K.length-1&&t>K[i][0])i++;const a=K[i-1],b=K[i],k=sstep(a[0],b[0],t),B=Float32Array.from(T),D=Float32Array.from(T);for(const[j,v]of a[1])B[j]=v;for(const[j,v]of b[1])D[j]=v;for(let j=0;j<N;j++)T[j]=mix(B[j],D[j],k);if(t>=K[K.length-1][0]&&r.a!='ol'&&r.a!='diz'&&r.a!='blok')r.a=null}
  const q=1-Math.exp(-dt*(r.a?26:11));for(let j=0;j<N;j++)r.P[j]+=(T[j]-r.P[j])*q}
 const X=a=>M.axis([1,0,0],a),Y=a=>M.axis([0,1,0],a),Z=a=>M.axis([0,0,1],a),mm=(...a)=>a.reduce((x,y)=>M.mul(x,y));
 /* parça matrisleri: çizim ve kemik konumları */
 function draw(r,pos,yaw,out,o={}){
  const P=r.P,g=k=>P[I[k]],m=r.m,s=r.s,put=(n,x)=>out.push({mesh:m[n],m:x,glow:o.glow??1.5,fx:o.fx,ns:o.ns});
  const root=mm(M.tr([pos[0],pos[1],pos[2]]),Y(yaw),M.scale(s),M.tr([0,J.hip+g('y'),0]),X(g('rp')),Z(g('rr')));put('hips',root);
  const ch=mm(root,M.tr([0,J.chest,0]),Y(g('sy')),X(g('sp')));put('chest',ch);const hd=mm(ch,M.tr([0,J.neck,0]),Y(g('hy')),X(g('hp')));put('head',hd);
  const arm=(sd,p,sp,e,t)=>{const u=mm(ch,M.tr([sd*J.sh[0]*(o.big||1),J.sh[1],0]),X(-p),Z(sd*sp),Y(t||0));put('uarm',u);const f=mm(u,M.tr([0,-J.ua,0]),X(-e));put('farm',f);return f};
  /* karakterin sağı -X */const fr=arm(-1,g('rap'),g('ras'),g('re'),g('rat'));arm(1,g('lap'),g('las'),g('le'),g('lat'));
  const w=mm(fr,M.tr([0,-J.fa-.035,.01]),X(-Math.PI/2*0+(-g('wp')+ (g('rap')+g('re'))-0)*1-0),Y(g('wy')));if(!o.nowpn)put('wpn',w);r.hand=[fr[12]-fr[4]*.3*0,fr[13],fr[14]];const h=M.pt(fr,[0,-J.fa-.04,.02]);r.hand=h;
  for(const[sd,p,sp,k]of[[-1,g('rlp'),g('rls'),g('rk')],[1,g('llp'),g('lls'),g('lk')]]){const u=mm(root,M.tr([sd*J.leg,-.05,0]),X(-p),Z(sd*sp));put('thigh',u);put('shin',mm(u,M.tr([0,-J.th,0]),X(k)))}
  r.head=M.pt(hd,[0,.12,0]);r.chest=M.pt(ch,[0,.25,0]);r.tip=M.pt(w,[0,0,.9])}
 return{make,play,update,draw,A,len,I,build};
})();
