/* ---------- SANDIKLAR: beş ayrı 3D model, açılış sahnesi, ışık huzmesi, duman, enerji ----------
   Kemikler: 0 gövde, 1 kapak, 2 kilit (kırılıp düşer), 3 çevrede dönen parçalar, 5 kaide (sarsılmaz) */
const SANDIKTUR={
 gumus:{r:0,odun:[[.23,.125,.055],[.185,.098,.043]],metal:[.30,.31,.34],sus:[.42,.43,.47],tas:null,isik:[2.2,1.5,.7],el:'altin',sure:1.35},
 altin:{r:1,odun:[[.050,.085,.20],[.038,.066,.165]],metal:[.80,.84,.92],sus:[.92,.95,1],tas:[.12,.42,1.7],isik:[.5,1.4,3.2],el:'buz',sure:1.55},
 epik:{r:2,odun:[[.135,.035,.20],[.105,.026,.165]],metal:[1,.62,.17],sus:[1,.72,.28],tas:[.85,.20,1.9],isik:[1.7,.5,3.4],el:'golge',sure:1.9},
 efsane:{r:3,odun:[[.30,.055,.022],[.24,.042,.018]],metal:[1.05,.66,.18],sus:[1.12,.80,.34],tas:[1.7,.55,.06],isik:[3.6,2,.45],el:'altin',sure:4.0,sinema:1},
 destan:{r:4,odun:[[.040,.034,.046],[.030,.026,.036]],metal:[.95,.52,.13],sus:[1.1,.70,.24],tas:[2.1,.10,.06],isik:[4,.75,.22],el:'ates',sure:5.2,sinema:2}};
{const{K,MDL,cok,ol,TAC}=EKIPMAN,W=6.2,D=4,H=2.9,PI=Math.PI,KEM=[.075,.045,.05];
 const percin=(p,r=.22)=>K.kure(p,[r,r,r*.75],7);
 const sarmal=(c,s,b,z,r=.11)=>{const P=[];for(let i=0;i<=16;i++){const t=i/16,a=t*PI*2.6,q=b*(1-.78*t);P.push([c[0]+s*Math.sin(a)*q,c[1]+Math.cos(a)*q,z])}K.boru(P,t=>r*(1.25-.7*t),6);K.kure([P[16][0],P[16][1],z],r*1.7,7)};
 /* gövde: ayrı tahtalar, içi boş; içinde altın yığını ve ışık */
 function govde(o){const[A,B]=o.odun,L=o.r;K.kemik(0);const n=4,h=H/n;
  for(let i=0;i<n;i++){const y=-H+h+i*2*h,e=(i%2?.05:0);K.renk(i%2?A:B,5);for(const s of[1,-1]){K.kutu(M.tr([0,y,s*(D-.30+e)]),[W,h*.965,.30],.35);K.kutu(M.tr([s*(W-.30+e),y,0]),[.30,h*.965,D-.55],.35)}}
  K.renk(A,5);K.kutu(M.tr([0,-H+.15,0]),[W-.3,.2,D-.3],.2);
  /* hazine */K.renk(o.isik.map(v=>v*.55),3);K.kutu(M.tr([0,.55,0]),[W-.7,.06,D-.7],.1);
  const R=rng(17+L);for(let i=0;i<34;i++){const x=(R()-.5)*10.2,z=(R()-.5)*6.0,y=.72+1.5*Math.exp(-(x*x/14+z*z/6))+R()*.2;K.renk([1.05,.66+R()*.1,.18],1);K.levha([x,y,z],V.norm([R()-.5,1.1,R()-.2]),[1,0,.2],cok(9,.62+R()*.12),.12,.05)}
  for(let i=0;i<3+L*2;i++){const x=(R()-.5)*8,z=(R()-.5)*4.6;K.renk([[1.6,.12,.10],[.12,.5,1.7],[.15,1.4,.35],[1,.25,1.8]][i%4],2);K.kris([x,1.0+1.2*Math.exp(-(x*x+z*z)/14),z],V.norm([R()-.5,1,R()-.3]),.30,.95)}
  /* metal kuşaklar */K.renk(o.metal,1);const bx=[-.60,.60];
  for(const y of[-H+.18,H-.16])for(const s of[1,-1]){K.kutu(M.tr([0,y,s*(D+.05)]),[W+.14,.26,.13],.35);K.kutu(M.tr([s*(W+.05),y,0]),[.13,.26,D+.10],.35)}
  for(const x of bx)for(const s of[1,-1]){K.kutu(M.tr([x*W,0,s*(D+.08)]),[.50,H-.35,.12],.35);K.renk(o.sus,1);for(const y of L?[-1.75,1.75]:[-1.9,-.65,.65,1.9])percin([x*W,y,s*(D+.18)]);K.renk(o.metal,1)}
  /* köşebentler */for(const sx of[1,-1])for(const sz of[1,-1]){K.renk(o.metal,1);K.kutu(M.tr([sx*(W-.42),0,sz*(D+.09)]),[.52,H-.02,.12],.35);K.kutu(M.tr([sx*(W+.09),0,sz*(D-.42)]),[.12,H-.02,.52],.35);K.renk(o.sus,1);for(const y of[-2.2,0,2.2]){percin([sx*(W-.42),y,sz*(D+.20)],.18);percin([sx*(W+.20),y,sz*(D-.42)],.18)}}
  /* yan halkalar */for(const s of[1,-1]){K.renk(o.metal,1);K.kutu(M.tr([s*(W+.12),.75,0]),[.16,.42,.95],.3);K.renk(o.sus,1);K.halka([s*(W+.42),-.15,0],[0,0,1],V.norm([s*.18,1,0]),1.0,.95,.17,.17,{n:22,s:7})}
  /* ayaklar */for(const sx of[1,-1])for(const sz of[1,-1]){K.renk(o.metal,1);const p=[sx*(W-.7),-H-.30,sz*(D-.6)];if(L<2)K.kutu(M.tr(p),[.75,.38,.75],.3);else{K.kure([p[0],p[1]+.1,p[2]],[.75,.62,.75],10);for(let i=-1;i<2;i++)K.diken([p[0]+i*.38,p[1]-.05,p[2]+sz*.45],V.norm([i*.25+sx*.15,-.45,sz]),.24,.85,[0,-.18,0],7)}}
  if(L)for(const x of bx)K.tas([x*W,0,D+.22],[0,0,1],L>2?.50:.40,o.tas,o.sus);
  if(L>1){K.renk(o.sus,1);for(const s of[1,-1]){sarmal([s*1.95,-.95],s,.80,D+.10);sarmal([s*1.95,1.0],-s,.72,D+.10);for(const e of[1,-1])K.boru([[s*(W+.1),-1.9,e*2.1],[s*(W+.2),-2.2,e*1.3],[s*(W+.1),-1.6,e*.6]],.10,6)}}
  if(L==3){/* altın kabartma panolar ve kanatlar */K.renk(o.metal,1);for(const s of[1,-1]){for(let i=0;i<6;i++){const t=i/5,d=V.norm([s*(1.1-.15*t),1.25-1.35*t,-.15]),p=[s*(W+.15),.9-.5*t,-.6+.25*i];K.renk(i%2?o.sus:o.metal,1);K.levha(V.mad(p,d,1.5-.35*t),[s*.25,.1,1],d,[[-.30,-1.7],[-.40,.1],[0,1.9-.6*t],[.40,.1],[.30,-1.7]],.16,.6)}}}
  if(L==4){/* obsidyen gövdede lav damarları, köşelerde pençe boynuzlar */K.renk([2.3,.30,.05],3);const Z=(P,z)=>K.boru(P.map(p=>[p[0],p[1],z]),t=>.075*(1-.45*t)+.02,5);for(const s of[1,-1]){Z([[s*.95,-2.4],[s*1.5,-1.7],[s*1.2,-1.1],[s*2.1,-.4]],D+.06);Z([[s*4.4,-2.3],[s*4.9,-1.2],[s*4.5,-.4],[s*5.1,.8],[s*4.7,2.0]],D+.06);Z([[s*1.0,2.3],[s*1.7,1.6],[s*2.4,2.0],[s*2.9,1.1]],D+.06)}
   K.renk([.10,.085,.11],1);for(const sx of[1,-1])for(const sz of[1,-1])K.diken([sx*(W-.1),H-.9,sz*(D-.1)],V.norm([sx,.25,sz*.8]),.50,2.0,[0,1.2,0])}}
 /* kapak: çıtalardan kemerli */
 function kapak(o){const[A,B]=o.odun,L=o.r,n=9,RY=L>2?3.5:3.05;K.kemik(1);const q=(a,k=0)=>[H+.08+Math.sin(a)*(RY+k),Math.cos(a)*(D+k)],cita=(a0,a1,x,w,k,kl)=>{const[y0,z0]=q(a0,k),[y1,z1]=q(a1,k),l=Math.hypot(y1-y0,z1-z0);K.kutu(M.mul(M.tr([x,(y0+y1)/2,(z0+z1)/2]),M.axis([1,0,0],-Math.atan2(y1-y0,z1-z0))),[w,kl,l*.5+.02],.3)};
  for(let i=0;i<n;i++){K.renk(i%2?A:B,5);cita(i/n*PI,(i+1)/n*PI,0,W-.05,-.22,.22)}
  /* yan aynalar */for(const s of[1,-1]){K.renk(B,5);const P=[];for(let i=0;i<=12;i++){const a=i/12*PI;P.push([Math.cos(a)*(D-.35)*-s,Math.sin(a)*(RY-.35)])}K.levha([s*(W-.35),H+.08,0],[s,0,0],[0,1,0],P,.22,.02);K.levha([s*(W-.35),H+.08,0],[-s,0,0],[0,1,0],P.map(p=>[-p[0],p[1]]).reverse(),.10,.02);
   K.renk(o.metal,1);for(let i=0;i<12;i++)cita(i/12*PI,(i+1)/12*PI,s*(W-.16),.26,.02,.14)}
  K.renk(o.metal,1);for(const x of[-.60,.60]){for(let i=0;i<12;i++)cita(i/12*PI,(i+1)/12*PI,x*W,.50,.04,.13);K.renk(o.sus,1);for(const a of[.35,.95,1.57,2.2,2.8]){const[y,z]=q(a,.18);percin([x*W,y,z])}K.renk(o.metal,1)}
  for(const s of[1,-1]){K.kutu(M.tr([0,H+.26,s*(D+.05)]),[W+.14,.24,.15],.35);K.kutu(M.tr([s*(W+.05),H+.26,0]),[.13,.24,D+.10],.35)}
  /* menteşeler ve dil */for(const x of[-.60,.60])K.boru([[x*W-.6,H+.05,-D-.15],[x*W+.6,H+.05,-D-.15]],.24,8);
  K.renk(o.sus,1);K.levha([0,H+.55,D+.20],[0,-.08,1],[0,1,0],ol([[-.55,.6],[-.62,-.2],[0,-.75],[.62,-.2],[.55,.6],[0,.85]],L>2?1.75:1.35),.20,.15);
  if(L)K.tas([0,H+.80,D+.42],[0,0,1],L>2?.52:.36,o.tas,o.sus);
  if(L==1||L==2){const[y]=q(1.5708,.2);K.renk(o.sus,1);K.levha([0,y-1.0,D-.55],V.norm([0,.8,1]),[0,1,-.6],ol(TAC,.9),.26,.3)}
  if(L==2){K.renk([.95,.28,1.9],4);for(const s of[1,-1]){K.kris([s*(W-.9),H+2.2,.6],V.norm([s*.7,1,.15]),.42,2.0);K.kris([s*(W-1.5),H+2.8,-.2],V.norm([s*.3,1,0]),.30,1.4)}}
  if(L==3){/* güneş tacı */const c=[0,H+RY+.35,.2];K.renk(o.sus,1);K.halka(c,[1,0,0],[0,1,0],1.25,1.25,.20,.22,{n:30,s:8});for(let i=0;i<11;i++){const a=i/10*PI,d=[Math.cos(a),Math.sin(a),0];K.diken(V.mad(c,d,1.3),d,.20,i%2?.75:1.35,[0,0,0],6)}K.tas(V.add(c,[0,0,.1]),[0,0,1],.80,o.tas,o.sus);for(const s of[1,-1])sarmal([s*2.45,H+RY-.55],s,.62,1.9,.13)}
  if(L==4){/* ejderha başı */const y=H+RY-.1;K.renk(o.metal,1);K.kure([0,y+.25,1.0],[1.25,.95,1.35],14);K.kure([0,y-.10,2.35],[.78,.52,1.05],12);K.kure([0,y+.18,2.0],[.40,.36,1.0],10);K.renk(o.sus,1);for(const s of[1,-1]){K.diken([s*.75,y+.85,.5],V.norm([s*.55,.75,-.55]),.36,2.8,[s*.5,.9,-.4]);K.diken([s*1.05,y+.35,.6],V.norm([s,.25,-.4]),.26,1.7,[0,.6,-.2]);K.diken([s*.55,y-.45,2.6],[s*.12,-1,.15],.15,.75);K.diken([s*.25,y-.45,3.1],[0,-1,.2],.11,.5);K.kure([s*.30,y+.12,3.25],[.13,.11,.11],7)}for(let i=0;i<4;i++)K.diken([0,y+1.0-.12*i,.5-i*.85],V.norm([0,1,-.4]),.28,1.15-.12*i);
   K.renk([3,.55,.06],3);for(const s of[1,-1])K.kure([s*.56,y+.48,1.98],[.20,.14,.18],8);K.renk([2.3,.30,.05],3);for(const s of[1,-1])for(let k=0;k<2;k++){const P=[];for(let i=0;i<=5;i++){const[a,b]=q(.35+i*.28,.03);P.push([s*(1.7+k*2.8+.28*(i%2)),a,b])}K.boru(P,.07,5)}}}
 /* asma kilit */
 function kilit(o){const L=o.r,z=D+.55,y=H-1.05,b=L>2?1.25:1;K.kemik(2).renk(o.sus,1);K.halka([0,y+.62*b,z],[1,0,0],[0,1,0],.52*b,.68*b,.13*b,.13*b,{n:18,s:7,a0:-.1,a1:3.24});K.renk(o.metal,1);L<2?K.kutu(M.tr([0,y,z]),[.82,.72,.30],.35):K.levha([0,y,z-.22],[0,0,1],[0,1,0],ol([[-.7,.72],[-.85,0],[-.45,-.75],[0,-1.0],[.45,-.75],[.85,0],[.7,.72]],b),.48,.12);
  K.renk([.02,.018,.016],0);K.kure([0,y+.10,z+.33*b],[.17,.17,.08],8);K.kutu(M.tr([0,y-.18,z+.33*b]),[.07,.24,.05],.2);if(L>2){K.renk(o.tas,3);K.halka([0,y,z+.32],[1,0,0],[0,1,0],.62,.62,.05,.05,{n:26,s:6})}}
 function donen(o){if(o.r<3)return;K.kemik(3);const n=o.r==4?8:6,r=9.2;for(let i=0;i<n;i++){const a=i/n*PI*2,p=[Math.cos(a)*r,.6+Math.sin(a*2)*.7,Math.sin(a)*r*.80];if(o.r==4){K.renk(i%2?[2.2,.22,.10]:[.16,.13,.18],i%2?4:1);K.kris([p[0],p[1]-.7,p[2]],[0,1,0],.34,1.6)}else{K.renk(o.sus,1);K.levha(p,[Math.cos(a),0,Math.sin(a)],[0,1,0],ol(TAC,.55),.16,.4)}}K.renk(o.tas,3);K.halka([0,.6,0],[1,0,0],[0,0,1],r,r*.80,.045,.045,{n:70,s:5,dal:a=>.7*Math.sin(a*2)})}
 function kaide(o){K.kemik(5);const y=-H-.72;K.renk(KEM.map(v=>v*(o.r>2?.9:1.25)),0);K.levha([0,y-1.5,0],[0,1,0],[0,0,-1],cok(44,9.6,.74),.62,.01);K.levha([0,y-.62,0],[0,1,0],[0,0,-1],cok(44,8.6,.72),.60,.01);K.renk(o.metal,1);K.halka([0,y-.95,0],[1,0,0],[0,0,1],9.1,6.75,.16,.20,{n:64,s:7});K.renk(o.isik.map(v=>v*.5),3);K.halka([0,y-.42,0],[1,0,0],[0,0,1],8.15,5.85,.08,.05,{n:64,s:5})}
 for(const k in SANDIKTUR){const o=SANDIKTUR[k];MDL['sandik_'+k]=()=>{govde(o);kapak(o);kilit(o);donen(o)};MDL['kaide_'+k]=()=>kaide(o)}}

/* ---- açılış sahnesi ---- E: motor araçları (add, fx, burst, S, yer, calm) */
const makeSandik=E=>{const{S,add,fx,burst}=E,I=M.tr([0,0,0]),rnd=()=>Math.random()-.5,R2=[[2,2.2,2.6],[.5,1.5,4],[2,.5,4],[4.4,2.4,.5],[4.6,.6,.25]];
 let T=null,tur='gumus',o=SANDIKTUR.gumus,pat=[],vur=0,vR=0,yak=0,sar=0,huz=null,olay=0,ses=()=>{};
 /* ışık huzmesi ağı: ağızdan yelpaze gibi açılan yumuşak üçgenler */
 const huzme=()=>huz||(huz=(()=>{const A=[],r=rng(5);for(let i=0;i<15;i++){const a=(i/14-.5)*2.5+(r()-.5)*.12,w=.05+r()*.09,l=.75+r()*.5,k=(a,l)=>[Math.sin(a)*l,Math.cos(a)*l,0],b=.05;const c0=k(a,b),c1=k(a,l),s0=k(a-w,b),s1=k(a-w*1.6,l),e0=k(a+w,b),e1=k(a+w*1.6,l),v=(p,q)=>A.push(...p,q);for(const[x,y]of[[s0,s1],[e0,e1]]){v(c0,1);v(x,0);v(c1,.0);v(x,0);v(y,0);v(c1,.0)}}return R3D.mesh(new Float32Array(A),[3,1])})());
 const kur=(t,ac)=>{tur=t;o=SANDIKTUR[t]||SANDIKTUR.gumus;pat=[];vur=0;sar=0;olay=0;if(ac){T=0;SFX.play('surgu',{gain:.4,rate:o.sinema?.75:1})}else{T=null;yak=0}return o.sure};
 const odul=r=>{vur=1;vR=r;const c=agiz();if(!E.calm()){burst(['altin','buz','golge','altin','ates'][r],c,.9+r*.22);if(r>2)halka(c,R2[r],1.5)}sar=Math.max(sar,r>2?.7:.25)};
 const halka=(p,c,k=1)=>pat.push({p,c,k,t:0});
 let C=[0,0,-1],asp=1;const agiz=()=>V.add(C,[0,.050,.01]);
 function ciz(dt){const q=E.yer(),cal=E.calm(),t=S.time,sn=o.sinema&&!cal;C=[q.x,q.y,-q.d];
  /* zaman çizgisi: t1 kilit kırılır, t2 kapak açılır */
  const t2=o.sure-.45,t1=t2-(sn?.55:.30),once=(n,x)=>{if(T!=null&&T>=x&&olay<n){olay=n;return true}return false};
  if(T!=null)T+=dt;vur=Math.max(0,vur-dt*1.7);sar=Math.max(0,sar-dt*2.2);
  let ac=0,dus=0,yk=0,tit=0,br=0,dim=.34;
  if(T!=null){ac=sstep(t2,t2+.42,T);const k=clamp((T-t2)/.75,0,1);ac+=k>0&&k<1?Math.sin(k*9.4)*.07*(1-k):0;br=clamp(T-t1,0,2);
   if(sn){dim=mix(.34,.07,sstep(0,.5,T))+.20*sstep(t2,t2+.5,T);yk=sstep(.95,t1,T)*.022*(1-sstep(t2-.12,t2+.02,T));
    if(o.sinema>1){/* gökten düşer */const d=clamp(T/.62,0,1);dus=(1-d*d)*.55;if(once(1,.62)){sar=1.3;SFX.play('tas',{gain:.7});SFX.play('davul',{gain:.9,rate:.7,flat:1});toz(1.6);halka(V.add(C,[0,-.055,0]),[2.4,.7,.2],1.7)}}
    else if(once(1,.15))SFX.play('koto',{gain:.4,rate:.5,flat:1})
    for(let i=0;i<(o.sinema>1?3:2);i++)if(once(2+i,1.15+i*(t1-1.25)/(o.sinema>1?3:2))){simsek();sar=Math.max(sar,.8)}
    if(once(6,o.sinema>1?1.0:.8))SFX.play('kukre',{gain:o.sinema>1?.55:.22,rate:o.sinema>1?.8:1.3,flat:1});
    if(T>.7&&T<t2)topla(dt,sstep(.7,t1,T))}
   tit=T<t1?sstep(sn?.9:.05,t1,T):T<t2?.35:0;
   if(once(8,t1)){SFX.play('metal',{gain:.55,rate:1.4});SFX.play('kilic',{gain:.35});const p=V.add(C,[0,.008,.075]);for(let i=0;i<22;i++)add({k:2,p:p.slice(),v:[rnd()*.9,rnd()*.7+.15,.15+Math.random()*.4],c:[6,3.4,1],s:.012,L:.35+Math.random()*.4,a:1,g:1.1})}
   if(once(9,t2)){yak=1;sar=sn?1.5:.6;const c=agiz();SFX.play('gong',{gain:.42,rate:[1.3,1.15,1,.75,.6][o.r],flat:1});SFX.play('puf',{gain:.5});if(o.r>1)SFX.play('win',{gain:.26,flat:1});if(o.r>2)SFX.play('simsek',{gain:.4});if(!cal){burst(o.el,c,1.1+o.r*.25);burst('altin',c,1.2);halka(c,V.mul(o.isik,.9),1+o.r*.22);if(sn){halka(c,[3,2.4,1.4],2.1);burst(o.el,c,2)}toz(1+o.r*.2);sikke(8+o.r*4)}E.parla&&E.parla(o.r,sn)}
   if(ac>.3&&!cal){if(Math.random()<dt*(10+o.r*7))fx(o.el,V.add(agiz(),[rnd()*.12,0,rnd()*.04]),1.1,[rnd()*.12,.18,.02]);if(Math.random()<dt*9)duman(agiz(),.10)}}
  else if(!cal){if(Math.random()<dt*(2+o.r*4))fx(o.r?o.el:'altin',V.add(C,[rnd()*.24,rnd()*.14-.01,.04]),.7);if(o.r>2&&Math.random()<dt*3)duman(V.add(C,[rnd()*.2,-.07,.03]),.05)}
  yak=Math.max(ac>.5?.42+.06*Math.sin(t*3):0,yak-dt*.8);
  S.menu.dim=dim;S.amb=V.mul(V.mix([.62,.66,.95],[1,.92,.85],ac*.6),1-.35*(sn&&T<t2?sstep(0,.6,T):0));S.kc=V.mul([2.1,2.05,2.25],sn&&T<t2?mix(1,.55,sstep(0,.6,T)):1);
  /* kemikler */
  const H=S.hand,B=H.bones=new Float32Array(17*16),sh=cal?0:tit*.045,hop=Math.abs(Math.sin(t*31))*tit*.22+vur*vur*.35,kok=M.mul(M.tr([0,hop+(yk+dus)/.0125,0]),M.mul(M.axis([0,0,1],Math.sin(t*43)*sh),M.axis([1,0,0],Math.sin(t*37+1)*sh*.6)));
  for(let i=0;i<17;i++)B.set(I,i*16);B.set(kok,0);
  const nab=T==null?.012+.012*Math.sin(t*2.2):T<t2?tit*.05*Math.abs(Math.sin(t*26)):0;B.set(M.mul(kok,M.about([0,2.95,-4.1],[1,0,0],-1.92*ac-(cal?0:nab))),16);
  B.set(br>0?M.mul(kok,M.mul(M.tr([br*3.2,br*3-br*br*24,br*6]),M.about([0,1.85,4.55],V.norm([1,.4,.8]),br*9))):kok,32);
  B.set(M.mul(M.tr([0,(yk+dus)/.0125+.5*Math.sin(t*1.1),0]),M.axis([0,1,0],t*(T!=null?.6+2.6*sstep(.4,t2,T)*(1-.7*ac):.35))),48);
  const j=cal?0:sar*sar*.006,sc=.0125*(1+(sn&&T<t2?.10*sstep(.4,t1,T):0));H.m=M.mul(M.tr([q.x+Math.sin(t*61)*j,q.y+Math.sin(t*53+2)*j+(T==null?.0016*Math.sin(t*1.6)*0:0),-q.d]),M.mul(M.axis([1,0,0],.36),M.mul(M.axis([0,1,0],-.40+(T==null?.13*Math.sin(t*.6):.40*sstep(0,t2,T)*.55)),M.scale(sc))));H.center=C;
  S.ekip=[EKIPMAN.get('kaide_'+tur),EKIPMAN.get('sandik_'+tur)];
  /* ışık katmanı */
  const F=S.isikEk=[],c=agiz(),ic=V.mix(o.isik,R2[vR],vur),g=yak+vur*.55;
  if(g>.02&&!cal)for(const[a,k,s]of[[Math.sin(t*.5)*.10,.34,.34],[-Math.sin(t*.37)*.14+.05,.22,.44]])F.push({mesh:huzme(),m:M.mul(M.tr(c),M.mul(M.axis([0,0,1],a),M.scale(s*(.75+.35*Math.min(1,g))))),c:[...V.mul(ic,.22*k/.3),Math.min(1.5,g*1.5)]});
  const P=WORLDS.props();if(g>.02)F.push({mesh:P.daire,m:M.mul(M.tr(c),M.mul(M.axis([1,0,0],.55),M.scale(.085+.02*g))),c:[...V.mul(ic,.30),Math.min(1.4,g)]});
  for(let i=pat.length;i--;){const h=pat[i];h.t+=dt/.65;if(h.t>=1){pat.splice(i,1);continue}const u=1-Math.pow(1-h.t,2.4);F.push({mesh:P.halka,m:M.mul(M.tr(h.p),M.mul(M.axis([1,0,0],.42),M.scale(.03+.17*h.k*u))),c:[...h.c,.9*(1-h.t)]})}}
 const duman=(p,v)=>add({k:0,p:V.add(p,[rnd()*.12,0,rnd()*.03]),v:[rnd()*.05,v+Math.random()*.05,.01],c:V.mix([.10,.10,.13],V.mul(o.isik,.10),.5),s:.05+Math.random()*.05,L:1.2+Math.random()*.9,a:.22,g:-.01,d:.7,gr:.06});
 const toz=k=>{for(let i=0;i<26;i++){const a=Math.random()*6.28;add({k:0,p:V.add(C,[Math.cos(a)*.07,-.058,Math.sin(a)*.05]),v:[Math.cos(a)*.34*k,.03+Math.random()*.06,Math.sin(a)*.2*k],c:[.13,.12,.13],s:.04+Math.random()*.05,L:.8+Math.random()*.7,a:.34,g:0,d:2.4,gr:.07})}};
 const sikke=n=>{for(let i=0;i<n;i++)add({k:1,p:V.add(agiz(),[rnd()*.08,0,0]),v:[rnd()*.7,.45+Math.random()*.55,.05+Math.random()*.2],c:[1.6,.95,.22],s:.010+Math.random()*.006,w:rnd()*22,L:1.1+Math.random()*.6,a:1,g:1.5})};
 const simsek=()=>{const x=C[0]+rnd()*.22;for(let i=0;i<9;i++)add({k:4,p:[x+rnd()*.03,C[1]+.03+i*.035,C[2]+.02],v:[0,0,0],c:o.sinema>1?[5,1.4,1]:[4.4,3.4,1.6],s:.10+Math.random()*.05,r:1.5708+rnd()*.5,L:.16+Math.random()*.12,a:1,g:0});SFX.play('simsek',{gain:.5,rate:.9+Math.random()*.3});burst('simsek',V.add(C,[x-C[0],.03,.05]),1);E.parla&&E.parla(-1)};
 /* enerji toplanır: kıvılcımlar sarmal çizerek kilide akar */
 const topla=(dt,k)=>{let n=dt*(40+130*k);while(n>0){if(Math.random()<n){const a=Math.random()*6.28,r=.16+Math.random()*.12,p=[C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r*.8,C[2]+.05],h=V.sub([C[0],C[1]+.01,C[2]+.06],p),L=.42;add({k:Math.random()<.35?5:2,p,v:[h[0]/L-Math.sin(a)*.28,h[1]/L+Math.cos(a)*.28,h[2]/L],c:o.isik,s:.008+Math.random()*.008,L,a:1,g:0})}n--}};
 return{kur,ciz,odul,get T(){return T},git:()=>{if(T!=null)T=Math.max(T,o.sure-.5),olay=Math.max(olay,8)}}};
