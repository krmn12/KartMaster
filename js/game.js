/* ---------- OYUN ---------- */
const CM=(()=>{
 if(!gl){$('msg').textContent='Bu cihazın tarayıcısı WebGL2 desteklemiyor.';return null}
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const S={time:0,cards:[],bottles:[],shards:[]};
 S.static=buildStatic();S.lampMesh=S.static.lampMesh;S.lamps=S.static.lamps;S.light={p:[0,0,0],d:[0,-1,0],i:0,on:0};S.bottleMesh=buildBottle();S.cardMesh=buildCard();S.front=R3D.blank();S.back=R3D.blank();S.bg=R3D.blank();S.decal=R3D.blank();S.props=[];S.menu=null;S.grade=[1,1,1];S.kc=[2.7,2.35,1.92];S.amb=[1,1,1];S.rim=[0,0,0];S.glow=[0,0,0];S.foil=0;S.suit=SUITS[0];S.backdrop=R3D.blank();S.flats=[];S.saga=false;S.static0=S.static;
 const PC=[[1,.52,.20],[1,.52,.20],[1,.52,.20],[1,.52,.20]].flat(),SALON={sun:[8.5,6.545,4.25],haze:[.30,.245,.185,.022],amb:[1,1,1],night:0,pl:new Float32Array(16),pc:new Float32Array(PC),glow:0,shaft:1};S.env=SALON;S.sleeveMesh=buildSleeve();
 const hg=HAND.build();S.handMesh=R3D.mesh(hg.D,[3,3,4,4,1],hg.I);
 const J=[];HAND.F.forEach((f,i)=>{for(let k=i?0:1;k<3;k++)J.push(...V.mad(f.j[k],f.n[k],f.r[k]*.75),f.r[k])});
 S.hand={show:true,key:V.norm([-.62,.62,.22]),nailM:new Float32Array(80),nailS:new Float32Array(10),joints:new Float32Array(J),veins:new Float32Array(HAND.VEIN.flat(2))};
 const PMAX=700,PD=new Float32Array(PMAX*10),parts=[];S.partMesh=R3D.mesh(PD,[3,4,3],null,true);S.partN=0;
 HAND.nails.forEach((n,i)=>{S.hand.nailM.set(n.inv,i*16);S.hand.nailS.set(n.s,i*2)});

 const EYE=[0,1.52,0],LOOK=[0,1.02,-3.6];
 const TINT=[[.20,.52,.22],[.70,.36,.09],[.60,.80,.78]];
 let seed=1,state='ready',tm=0,shots=0,slow=0,after=0,fly=null,target=null,held=true,camBlend=0,camPos=EYE,camLook=LOOK,hitPoint=null;
 const old=[],SCOL=COL.slice(),SROOM={...ROOM,wet:null},W=()=>cv.clientWidth||innerWidth,HH=()=>cv.clientHeight||innerHeight;
 let cfg=null,L=null,cb={},paused=true,follow=true,card=CARDS[0],thr=THROWS[0],simT=0;
 /* ---- donanım: kart, kostüm, hareket ---- */
 const loadTex=(src,k)=>{const i=new Image();i.onload=()=>{S[k]=R3D.canvasTex(i);cb.asset&&cb.asset(k)};i.onerror=()=>cb.asset&&cb.asset(k);i.src=src};
 loadTex('assets/arka.webp','bg');loadTex('assets/ejder.webp','decal');
 let texZ=0,oyT=0,oyV=null;const texs={};
 /* Destansı ve Efsane kartların yüzü canlıdır: doku saniyede on kez yenilenir */
 const canli=t=>{if(!card.no||card.r<3||calm||t-oyT<(S.menu&&S.menu.view=='card'?70:120))return;oyT=t;oyV=oyV||document.createElement('canvas');const q=texs[card.id];if(q)R3D.guncel(q.f,KART100.oynat(card,t/1000,oyV))};
 function equip(o){
  if(o.card){card=CARDS.find(c=>c.id==o.card);const t=texs[card.id]||(texs[card.id]={f:R3D.canvasTex(CARDART.get(card.id,'f')),b:R3D.canvasTex(CARDART.get(card.id,'b'))});S.front=t.f;S.back=t.b;t.z=++texZ;const kl=Object.keys(texs);if(kl.length>9){const e=kl.filter(q=>q!=card.id).sort((a,b)=>texs[a].z-texs[b].z)[0];R3D.freeTex(texs[e].f);R3D.freeTex(texs[e].b);delete texs[e]}const k=1+.16*((o.lv||1)-1);S.glow=card.glow.map(x=>x*k);S.foil=card.foil*k}
  if(o.suit)S.suit=SUITS.find(c=>c.id==o.suit);
  if(o.thr)thr=THROWS.find(c=>c.id==o.thr)}
 /* ---- bölüm ---- */
 function reset(){
  parts.length=0;S.shards.forEach(s=>R3D.free(s.mesh));S.shards=[];old.length=0;COL.length=SCOL.length;S.props=[];simT=0;
  S.bottles=[];plats.length=0;
  if(cfg){
   for(const c of cfg.crates)for(let i=0;i<2;i++){const y=c.s*(1+2*i),ry=c.ry+i*.35;S.props.push({mesh:S.static.crateMesh,m:M.mul(M.tr([c.x,y,c.z]),M.mul(M.axis([0,1,0],ry),M.scale(c.s)))});addCol({c:[c.x,y,c.z],h:[c.s*1.01,c.s,c.s*1.01],ry,mat:'wood'})}
   for(const p of cfg.plats){const o={c:[p.x,p.y-.02,p.z],h:[.17,.02,.11],mat:'metal',plat:p,v:[0,0,0]};addCol(o);const q={mesh:S.static.platMesh,m:null,o,p};S.props.push(q);plats.push(q)}
   fillBottles();stepPlats(0)}
  shots=0;state='ready';tm=0;held=true;fly=null;slow=0;gest=null;nextG=S.time+3;
  L={cards:cfg?cfg.cards:0,time:cfg&&cfg.time||0,bulls:0,coins:0,score:0,xp:0,hits:0,miss:0,ended:false,turn:0,duel:[0,0],left:[5,5],log:[]};hud()}
 const plats=[];
 function fillBottles(){S.bottles=cfg.bottles.map(b=>{const o=newBottle(b.x,b.z,b.tint,b.y);if(b.plat!=null)o.plat=plats[b.plat];return o})}
 const platX=(p,t)=>p.x+p.a*Math.sin(p.ph+t*6.28319/p.t);
 function stepPlats(dt){simT+=dt;for(const q of plats){const x=platX(q.p,simT),dx=x-q.o.c[0];q.o.c[0]=x;if(dt)q.o.v[0]=dx/dt;q.m=M.tr([x,q.p.y,q.p.z])}
  for(const b of S.bottles)if(b.plat&&!b.awake&&!b.broken){b.com[0]=b.plat.o.c[0];b.v[0]=b.plat.o.v[0];pose(b)}}
 const leftB=()=>S.bottles.filter(b=>!b.broken).length;
 function hud(){cb.hud&&cb.hud({cards:L.cards,time:L.time,left:leftB(),total:S.bottles.length,bulls:L.bulls,need:cfg?cfg.bulls:0,score:L.score,coins:L.coins,duel:L.duel,turn:L.turn,leftD:L.left,isDuel:!!(cfg&&cfg.duel)})}
 const say=t=>cb.say&&cb.say(t);
 function award(kind,at,txt){
  const x=cb.mult?cb.mult(kind):1,c=Math.round(PAY[kind]*x);L.coins+=c;L.score+=PAY[kind];L.xp+=PAY[kind]/10;
  if(cfg.duel)L.duel[L.turn]+=PAY[kind];cb.pop&&cb.pop(txt,cfg.duel?'+'+PAY[kind]:'+'+c,at?project(at):null,kind);cb.stat&&cb.stat(kind)}
 function play(c,o){cfg=c;leave();cb={...cb,...o};S.menu=null;S.grade=c.grade||[1,1,1];S.kc=[2.7,2.35,1.92];S.amb=[1,1,1];S.hand.key=V.norm([-.62,.62,.22]);S.hand.mirror=false;paused=false;layout();reset();update(0)}
 function finish(win){if(L.ended)return;L.ended=true;state='done';
  if(cfg.duel){cb.end&&cb.end({duel:L.duel});return}
  const min=cfg.bottles.length+cfg.bulls;let stars=0;
  if(win){stars=shots<=min?3:shots<=min+1?2:1;const pay=(k)=>{const c=Math.round(PAY[k]*(cb.mult?cb.mult(k):1));L.coins+=c;L.score+=PAY[k];L.xp+=PAY[k]/10;return c};pay('level');if(!L.miss)pay('perfect');SFX.play('win',{gain:.32,flat:1})}
  cb.end&&cb.end({win,stars,coins:L.coins,score:L.score+(win?Math.max(0,L.cards)*100+Math.floor(L.time)*10:0),xp:Math.round(L.xp),perfect:win&&!L.miss,shots})}

 /* el hareketi: zaman çizelgesi (saniye) -> bilek, konum, parmak açıklığı */
 const THR=()=>thr.K;
 const DRAW=[[0,.30,0,.05,-.26,.03,.25,0],[.30,.16,.05,.010,-.035,.004,.09,0],[.46,-.05,-.02,-.003,.004,-.004,-.02,0],[.66,0,0,0,0,0,0,0]],DRAWT=.68;
 /* beklerken arada yapılan küçük hareketler */
 let gest=null,nextG=3.2;
 /* hikâyeden çıkınca ortak sahne eski haline döner */
 function leave(){if(!S.saga)return;MOD.stop();S.kule=false;S.mir=false;S.camlar=null;COL.length=0;COL.push(...SCOL);Object.assign(ROOM,SROOM);S.env=SALON;S.static=S.static0;SFX.music(null);parts.length=0}
 function gesture(dt){
  if(mA)return;
  if(state!='ready'||calm){gest=null;nextG=Math.max(nextG,S.time+2.5);return}
  if(gest){gest.t+=dt/gest.d;if(gest.t>=1){gest=null;nextG=S.time+2.8+Math.random()*3.5}}
  else if(S.time>nextG)gest={k:Math.random()*3|0,t:0,d:1.7};
 }
 const track=(K,t)=>{let i=1;while(i<K.length-1&&t>K[i][0])i++;const a=K[i-1],b=K[i],k=sstep(a[0],b[0],t);return a.map((x,j)=>mix(x,b[j],k))};
 let shape;
 function camHome(){if(S.saga)return MOD.view();const t=S.time,b=(calm||!follow)?0:1;return M.look(V.add(EYE,[Math.sin(t*.7)*.0025*b,Math.sin(t*1.3)*.003*b,0]),V.add(LOOK,[Math.sin(t*.45)*.006*b,0,0]))}
 const I4=M.tr([0,0,0]),MIR=new Float32Array([-1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
 function poseHand(){
  let k=[0,0,0,0,0,0,0,0];if(state=='windup'||state=='fly'||state=='return')k=track(THR(),tm);if(state=='draw')k=track(DRAW,tm);
  const t=S.time,b=(calm||!follow)?0:1,op=k[7],br=Math.sin(t*1.3)*b,tw=Math.sin(t*.9+1)*b;
  /* parmaklar sırayla açılır: önce işaret ve orta, sonra diğerleri */
  const thw=state=='windup'||state=='fly'||state=='return',lag=[.03,0,.012,.05,.075],opn=i=>thw?track(THR(),Math.max(0,tm-lag[i]))[7]:op;
  const sq=state=='windup'?sstep(0,.12,tm)*(1-sstep(.17,REL,tm)):0;
  const g=gest,e=g?Math.sin(Math.PI*sstep(0,1,g.t)):0,drum=(i,ph)=>g&&g.k==1?Math.max(0,Math.sin((g.t*2.6-ph)*Math.PI*2))*sstep(0,.12,g.t)*(1-sstep(.85,1,g.t)):0;
  let twist=0,slip=0,roll=0,pitch=0;
  if(g&&g.k==0){roll=e*.34;pitch=e*-.10}                    /* karta ışıkta bak */
  if(g&&g.k==2){twist=e*.20*Math.sin(g.t*Math.PI*4);slip=e*.12} /* kartı parmak arasında oynat */
  if(state=='draw'){const q=clamp((tm-.16)/.34,0,1),o=1-Math.pow(1-q,3);twist=-1.15*(1-o)+.10*Math.sin(q*Math.PI)*o;slip=2.1*(1-sstep(.05,.36,tm))}
  const slow1=i=>Math.sin(t*(.8+i*.13)+i*1.9)*.014*b;
  const pose={wr:[mix(HAND.GRIP.wr[0],HAND.OPEN.wr[0],op)+k[1]+br*.012+pitch,HAND.GRIP.wr[1]+k[2]+tw*.01+(g&&g.k==2?e*.05:0)],f:HAND.GRIP.f.map((f,i)=>{const oi=opn(i);return f.map((x,j)=>{
   let v=mix(x,HAND.OPEN.f[i][j],oi);
   if(j&&(i>2||!i))v+=slow1(i)*(j==1?1:1.4);
   if(i>2&&j)v+=sq*.12-drum(i,i==3?.12:0)*[0,.26,.34,.16][j];
   if(!i){if(j)v+=sq*.10+(g&&g.k==2?e*.16*Math.sin(g.t*Math.PI*4+.6):0);if(state=='draw')v+=[0,.14,.30,.22][j]*Math.sin(Math.PI*clamp((tm-.12)/.42,0,1))}
   if((i==1||i==2)&&j>1)v+=sq*-.05;
   return v})})};
  const B=HAND.bones(pose),bones=new Float32Array(17*16);B.forEach((m,i)=>bones.set(m,i*16));
  /* el eksenleri kamera uzayında */
  const y=V.norm(shape.y),z0=shape.z,z=V.norm(V.mad(z0,y,-V.dot(z0,y))),x=V.cross(y,z);
  let m=M.basis(x,y,z,V.add(shape.p,[k[3]+tw*.0012,k[4]+br*.0022,k[5]]));m=M.mul(m,M.mul(M.axis([1,0,0],k[6]),M.mul(M.axis([0,1,0],roll),M.scale(.01))));
  /* atarken el hedefe doğru hafifçe döner */
  if(thw&&target&&!S.menu&&!S.saga){const c=shape.p,a=clamp(-target[0]*.10,-.22,.22)*sstep(0,.2,tm)*(1-sstep(.55,.85,tm));m=M.mul(M.about(c,[0,1,0],a),m)}
  const H=S.hand;H.m=M.mul(S.menu?I4:camHome(),S.menu||S.mir?M.mul(MIR,m):m);H.bones=bones;H.center=M.pt(H.m,M.pt(B[1],[-1.5,10,0]));
  H.cardM=M.mul(H.m,M.mul(B[1],M.mul(HAND.cardAt(twist,slip),M.scale(100))));if(S.menu||S.mir)H.cardM=M.mul(H.cardM,MIR);
 }
 /* menü görünümünde el, görseldeki piksel konumuna oturur (941x1672 tuval, alttan ölçülür) */
 const MW=.33;
 function menuPlace(px,py,k=1){const w=W(),h=HH(),asp=w/h,wd=MW*k,d=wd/(2*Math.tan(S.fov/2)*asp);return{x:(px/941-.5)*wd,y:(1672-py)/941*wd-wd/asp/2,d,wd,asp}}
 function layout(){const w=W(),h=HH(),p=w/h;S.fov=S.menu?.6:S.kule?(S.kule==2?.62:.98):S.saga?1.14:p<1?.80:.66;
  shape=S.kule==2?{p:[.172,-.150,-.52],y:[-.20,.93,-.20],z:[.80,.10,.58]}:S.kule?{p:[.066,-.196,-.30],y:[-.14,.62,-.78],z:[.80,.10,.60]}:S.saga?{p:[.078,-.232,-.30],y:[-.14,.62,-.78],z:[.80,.10,.60]}:{p:[.062,-.205,-.40],y:[-.16,.66,-.74],z:[.80,.10,.60]};
  if(S.menu){const v=S.menu.view,q=v=='hand'?menuPlace(400,960,1.15):menuPlace(196,1085,.94);shape={p:[-q.x,q.y,-q.d],y:v=='hand'?[-.22,.95,-.12]:[-.30,.90,-.24],z:v=='hand'?[.62,.10,.76]:[.80,.10,.58]};
   const a=menuPlace(300,860);S.menu.acP=[.32,((1672-860)/941*a.asp)]}
  const cap=[1,1.5,2][quality]??2;dpr=Math.min(cap,devicePixelRatio||1);
  const X=Math.max(2,Math.round(w*dpr*scale)),Y=Math.max(2,Math.round(h*dpr*scale));R3D.resize(X,Y);cv.width=X;cv.height=Y}
 let quality=2;
 let dpr=Math.min(2,devicePixelRatio||1),scale=1;

 /* dokunulan noktanın sahnedeki karşılığı */
 let aimB=null,aimX=0;
 function pick(cx,cy){
  const c=camHome(),t=Math.tan(S.fov/2),nx=(cx/W()*2-1)*t*W()/HH(),ny=(1-cy/HH()*2)*t,o=[c[12],c[13],c[14]],d=V.norm(M.dir(c,[nx,ny,-1]));
  /* şişeler: ışın boyunca, parmak payı 2,2 cm */
  let best=null;for(const b of S.bottles){if(b.broken)continue;for(let y=.012;y<BOTTLE_H;y+=.008){const a=toWorld(b,[0,y,0]),k=V.dot(V.sub(a,o),d),q=V.mad(o,d,k),off=V.sub(q,a),l=V.len(off),R=bottleR(y);if(l<R+.022&&(!best||l-R<best.s))best={b,s:l-R,q:V.mad(a,off,l>R*.8?R*.8/l:1)}}}
  aimB=best&&best.b.plat&&!best.b.awake?best.b:null;if(best)return best.q;
  let k=.4;for(let i=0;i<160;i++){const e=worldDist(V.mad(o,d,k));if(e<.002)break;k+=e}
  return V.mad(o,d,k)}
 function tap(x,y){SFX.start();if(S.menu||paused||state!='ready'||L.ended)return false;const n0=S.bottles.filter(b=>b.broken).length;target=pick(x,y);if(aimB)aimX=target[0]-aimB.com[0];L.cards--;L.br=n0;L.got=0;state='windup';tm=0;shots++;SFX.play('throw',{gain:.75});cb.stat&&cb.stat('throw');say('');hud();return true}
 cv.addEventListener('pointerdown',e=>{const q=cv.getBoundingClientRect();if(!e.isPrimary&&!S.saga)return;if(S.saga)return;if(S.menu){drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);SFX.start()}else tap(e.clientX-q.left,e.clientY-q.top)});
 let drag=null,rot=[.35,-.12],rv=.5;
 cv.addEventListener('pointermove',e=>{if(!drag)return;rot[0]+=(e.clientX-drag[0])*.011;rot[1]=clamp(rot[1]+(e.clientY-drag[1])*.007,-.9,.9);drag=[e.clientX,e.clientY];rv=0});
 for(const k of['pointerup','pointercancel'])cv.addEventListener(k,()=>drag=null);
 SFX.prep();

 function release(){
  poseHand();const m=S.hand.cardM,p=[m[12],m[13],m[14]],n0=V.norm([-.20,.95,.24]),spin=thr.don;
  /* hareketli hedefte platformun varış anındaki yeri hesaplanır */
  if(aimB&&!aimB.broken&&!aimB.awake){const t=V.len(V.sub(target,p))/10.7;target=[platX(aimB.plat.p,simT+t)+aimX,target[1],target[2]]}
  fly={p,n:n0,n0,dist:V.len(V.sub(target,p)),v:solveThrow(p,target,n0,spin),spin,a:2.2,t:0,loose:false,rate:0,rest:false,from:m,age:0};held=false;hitPoint=null;stuckAt=false}
 function breakBottle(e){
  e.b.broken=true;const list=shatter(e.b,e.hit,e.v,rng(seed++*97+13)),n=list.reduce((s,x)=>s+x.geo.length,0);
  const g={sup:supportsNear(e.b.p),list,data:new Float32Array(n),n:n/6,tint:e.b.tint,awake:true};g.mesh=R3D.mesh(g.data,[3,3],null,true);upload(g);S.shards.push(g);hud()}
 function upload(g){let o=0;const d=g.data;for(const s of g.list){const[x,y,z,w]=s.q,a=1-2*(y*y+z*z),b=2*(x*y-z*w),c=2*(x*z+y*w),e=2*(x*y+z*w),f=1-2*(x*x+z*z),h=2*(y*z-x*w),i=2*(x*z-y*w),j=2*(y*z+x*w),k=1-2*(x*x+y*y),G=s.geo;
   for(let q=0;q<G.length;q+=6){const u=G[q],v=G[q+1],t=G[q+2],l=G[q+3],m=G[q+4],n=G[q+5];d[o]=a*u+b*v+c*t+s.p[0];d[o+1]=e*u+f*v+h*t+s.p[1];d[o+2]=i*u+j*v+k*t+s.p[2];d[o+3]=a*l+b*m+c*n;d[o+4]=e*l+f*m+h*n;d[o+5]=i*l+j*m+k*n;o+=6}}
  R3D.sub(g.mesh,d,d.length)}

 let shake=0;
 /* kamera engellerin içine girmesin */
 function clear(p){for(let i=0;i<5;i++){const d=worldDist(p);if(d>.12)break;const e=.004,g=[0,1,2].map(k=>{const a=p.slice(),b=p.slice();a[k]+=e;b[k]-=e;return worldDist(a)-worldDist(b)});if(V.len(g)<1e-6)break;p=V.mad(p,V.norm(g),.125-d)}return p}
 let tsNow=1;
 /* çarpma parçacıkları: ahşap kıymığı, kıvılcım, toz, cam pırıltısı */
 function emit(kind,at,n,sp){
  const C={wood:[14,1,[.36,.25,.15],.013,1.6],metal:[13,2,[6,3.6,1.3],.030,2.6],stone:[7,1,[.30,.24,.19],.007,1.3],soft:[0,1,[0,0,0],0,0],rubber:[0,1,[0,0,0],0,0],paper:[9,1,[.62,.57,.46],.012,1.1]}[kind];
  const f=clamp(sp/9,.25,1),rv=()=>V.norm([Math.random()-.5,Math.random()-.5,Math.random()-.5]);
  for(let i=0;i<C[0]*f;i++){const sh=.65+Math.random()*.6;parts.push({p:V.mad(at,n,.004),v:V.mul(V.add(V.mul(n,.7),V.add(V.mul(rv(),.8),[0,.35,0])),C[4]*(.4+Math.random())),c:C[2].map(x=>x*sh),s:C[3]*(.6+Math.random()*.9),k:C[1],r:Math.random()*6,w:(Math.random()-.5)*30,l:0,L:C[1]==2?.18+Math.random()*.25:1.1+Math.random()*.6})}
  if(kind!='metal')for(let i=0;i<6;i++)parts.push({p:V.mad(at,n,.01),v:V.add(V.mul(n,.25+Math.random()*.3),V.mul(rv(),.22)),c:kind=='wood'?[.34,.27,.19]:[.36,.32,.26],s:.05+Math.random()*.07,k:0,r:0,w:0,l:0,L:.7+Math.random()*.6});
  if(parts.length>PMAX)parts.splice(0,parts.length-PMAX)}
 function stepParts(dt){
  for(const q of parts){q.l+=dt;
   if(q.g!=null){q.v[1]-=q.g*dt;q.v=V.mul(q.v,1-(q.d||0)*dt);if(q.gr)q.s=Math.max(.0005,q.s+q.gr*dt);if(q.sw){q.v[0]+=Math.sin(q.l*2.1+q.sw)*dt*.05;q.v[2]+=Math.cos(q.l*1.7+q.sw)*dt*.04}}
   else if(q.k){q.v[1]-=9.81*dt*(q.k==2?.6:1);q.v=V.mul(q.v,1-(q.k==1?1.6:.6)*dt)}else{q.v=V.mul(q.v,1-3.2*dt);q.s+=dt*.10}
   q.p=V.mad(q.p,q.v,dt);q.r+=q.w*dt;
   if(!S.menu){const fl=S.saga?0:q.p[0]>TABLE.x0&&q.p[0]<TABLE.x1&&q.p[2]>TABLE.z0&&q.p[2]<TABLE.z1&&q.p[1]>TABLE.y-.04?TABLE.y:0;if(q.p[1]<fl+.003){q.p[1]=fl+.003;q.v=[q.v[0]*.5,0,q.v[2]*.5];q.w=0}}
   if(q.k==2)q.r=Math.atan2(-q.v[1],q.v[0])}
  for(let i=parts.length;i--;)if(parts[i].l>parts[i].L)parts.splice(i,1);
  if(parts.length>PMAX)parts.splice(0,parts.length-PMAX);
  S.partN=parts.length;parts.forEach((q,i)=>{const u=1-q.l/q.L,a=q.a!=null?q.a*Math.min(1,q.l*12)*(q.k==4?(Math.random()<.75?1:.2):Math.min(1,u*1.8)):q.k==0?.085*u*u:q.k==2?u:Math.min(1,u*3);PD.set([...q.p,...q.c,a,q.s,q.r,q.k],i*10)});if(S.partN)R3D.sub(S.partMesh,PD,S.partN*10)}
 /* element efektleri: hem kartın izi hem kostümün aurası. z: boyut çarpanı */
 const rnd=()=>Math.random()-.5,add=o=>parts.push({r:Math.random()*6.28,w:0,l:0,...o});
 function fx(el,p,z,v=[0,0,0],up=[0,1,0]){const j=k=>[rnd()*k*z,rnd()*k*z,rnd()*k*z],q=V.add(p,j(.02));
  if(el=='ates'){const h=Math.random();add({k:3,p:q,v:V.add(V.mad(v,up,(.07+Math.random()*.10)*z),j(.04)),c:h<.3?[3.4,1.5,.35]:h<.7?[2.8,.55,.10]:[1.9,.10,.05],s:(.022+Math.random()*.03)*z,r:rnd()*.5,L:.35+Math.random()*.35,a:.55,g:0,d:.8,gr:-.02*z});if(Math.random()<.25)add({k:2,p:q,v:V.add(V.mad(v,up,.16*z),j(.16)),c:[6,2.2,.5],s:.007*z,L:.6+Math.random()*.6,a:1,g:-.05*z,d:.4})}
  else if(el=='buz'){if(Math.random()<.45)add({k:0,p:q,v:V.add(V.mad(v,up,-.03*z),j(.03)),c:[.30,.55,.95],s:(.03+Math.random()*.03)*z,L:1,a:.13,g:0,d:1,gr:.03*z});add({k:5,p:q,v:V.add(V.mul(v,.6),j(.05)),c:[1.2,2.6,4.6],s:(.008+Math.random()*.013)*z,w:rnd()*2,L:.5+Math.random()*.8,a:.9,g:.03*z,d:.6})}
  else if(el=='simsek'){if(Math.random()<.55)add({k:4,p:q,v,c:Math.random()<.5?[1.8,1.9,5]:[3.4,3,2.2],s:(.045+Math.random()*.06)*z,L:.07+Math.random()*.08,a:1,g:0});if(Math.random()<.4)add({k:2,p:q,v:V.add(v,j(.5)),c:[3,3,6],s:.008*z,L:.25,a:1,g:.4*z,d:1})}
  else if(el=='golge'){add({k:0,p:q,v:V.add(V.mad(v,up,.05*z),j(.04)),c:Math.random()<.5?[.012,.004,.03]:[.10,.02,.22],s:(.03+Math.random()*.035)*z,L:.7+Math.random()*.5,a:.42,g:0,d:.8,gr:.035*z});if(Math.random()<.4)add({k:3,p:q,v:V.add(V.mad(v,up,.09*z),j(.04)),c:[1.3,.14,2.6],s:(.022+Math.random()*.02)*z,r:rnd()*.6,L:.5,a:.5,g:0,d:.8})}
  else if(el=='altin'){add({k:5,p:q,v:V.add(V.mul(v,.5),j(.04)),c:[4,2.5,.8],s:(.006+Math.random()*.012)*z,w:rnd(),L:.5+Math.random()*.7,a:.9,g:.03*z,d:.5})}
  else if(el=='neon'){add({k:0,p:q,v:V.mul(v,.3),c:Math.random()<.5?[3,.2,2.4]:[.2,2.8,2.4],s:.016*z,L:.5,a:.35,g:0,d:.5});if(Math.random()<.4)add({k:5,p:q,v:j(.05),c:[3.4,.4,3],s:.014*z,L:.5,a:1,g:0})}
  else if(el=='sakura')petal(q,z,V.add(V.mul(v,.35),j(.12)))}
 const petal=(p,z,v)=>add({k:6,p,v,c:[.95,.16+Math.random()*.12,.34],s:(.010+Math.random()*.009)*z,w:rnd()*4,L:2+Math.random()*2.5,a:.95,g:.035*z,d:.7,sw:1+Math.random()*6});
 function burst(el,at,z){for(let i=0;i<26;i++)fx(el||'altin',at,z,V.mul(V.norm([rnd(),rnd(),rnd()]),(.25+Math.random()*.5)*z))}
 /* kostüm aurası: boğumlar, parmak kökleri ve bilek */
 const AURA=[[4,[-3.2,10,1.1]],[7,[-1,10.6,1.2]],[10,[1.2,10,1.1]],[13,[3,8.8,.9]],[1,[-2.6,5,1.4]],[1,[2.6,4,1.2]],[1,[0,.4,1.5]],[0,[-1.8,-6.6,2.6]],[0,[1.8,-6.6,2.4]],[0,[-2.4,-10.4,2.6]],[0,[2,-14,3]],[2,[-4.6,5.5,-.3]]];
 let auraAcc=0;
 function aura(dt,rate,z){const el=S.suit.fx;if(!el||!S.hand.show||calm)return;auraAcc+=dt*rate*(el=='altin'?.25:el=='golge'?.8:1);while(auraAcc>1){auraAcc--;const[b,p]=AURA[Math.random()*AURA.length|0],m=S.hand.bones.subarray(b*16,b*16+16);fx(el,M.pt(S.hand.m,M.pt(m,p)),z)}}
 /* lambalar: sarkaç. Kart çarpınca salınır, yanan lambanın ışığı da birlikte oynar */
 function stepLamps(dt){for(const l of S.lamps){for(let i=0;i<2;i++){l.om[i]+=(-9.81/1.27*Math.sin(l.th[i])-.32*l.om[i])*dt;l.th[i]+=l.om[i]*dt}}}
 function poseLamps(){S.lamps.forEach((l,i)=>{const b=(calm||!follow)?0:.006,x=l.th[0]+b*Math.sin(S.time*.9+i*2),z=l.th[1]+b*Math.cos(S.time*.7+i),a=Math.hypot(x,z);l.m=M.mul(M.tr(l.o),a>1e-6?M.axis([-z/a,0,x/a],a):M.tr([0,0,0]));l.col.c=M.pt(l.m,[0,-1.25,0]);
   if(!i){const t=S.time,n=Math.sin(t*1.7)+Math.sin(t*2.9+1)+Math.sin(t*.53+2),f=calm?1:n<-1.9?(Math.sin(t*61)>.1?1:.25):1-.04*Math.max(0,Math.sin(t*37));S.light={p:M.pt(l.m,[0,-1.27,0]),d:M.dir(l.m,[0,-1,0]),i:6.5*f,on:f}}})}
 poseLamps();
 function onHit(e){
  const rate=mix(.72,1,sstep(.05,.6,tsNow)),o=(at,gain,x={})=>({at,cam:S.cam,gain,rate,...x});
  if(e.type=='glass'){SFX.play('glass',o(e.hit,1.5));SFX.play('good',{gain:.16,rate:[.75,.84,.89,1,1.12][Math.min(4,S.bottles.filter(b=>b.broken).length)],flat:1});if(!S.menu){const moving=e.b.plat&&!e.b.awake,axis=qrot(e.b.q,[0,1,0]),o1=V.sub(e.hit,e.b.p),dir=e.card?V.norm([e.v[0],0,e.v[2]]):null,lat=dir?Math.abs(V.dot(V.sub(o1,V.mul(axis,V.dot(o1,axis))),V.norm(V.cross(dir,[0,1,0])))):9;
   L.got++;L.hits++;cb.stat&&cb.stat('broken');award(moving?'move':lat<.010?'bull':'hit',e.hit,moving?'Hareketli hedef':lat<.010?'Tam isabet':'İsabet');if(L.got==2)award('chain',V.add(e.hit,[0,.12,0]),'Zincirleme');if(e.card&&card.fx)burst(card.fx,e.hit,2.2)}for(let i=0;i<5;i++)parts.push({p:e.hit.slice(),v:[Math.random()-.5,Math.random()*.4,Math.random()-.5].map(x=>x*.6),c:[.5,.47,.42],s:.03+Math.random()*.05,k:0,r:0,w:0,l:0,L:.6+Math.random()*.4})}
  else if(e.type=='graze')SFX.play('bottle',o(e.hit,.7));
  else if(e.type=='knock')SFX.play('bottle',o(e.at,clamp(e.speed*.35,.1,.8)));
  else if(e.type=='stick'){SFX.play('wood',o(e.at,1.25));emit('wood',e.at,e.n,e.speed);if(e.at[2]<-8.8)emit('paper',e.at,e.n,e.speed);
   if(e.obj&&e.obj.board){const o=e.obj,x=((e.at[0]-o.c[0])*o.cs-(e.at[2]-o.c[2])*o.sn)/.31,y=(e.at[1]-1.38)/.38,d=Math.hypot(x,y);if(d<.47){L.got++;L.hits++;L.bulls++;award(d<.17?'bull':'hit',e.at,d<.17?'Tam isabet':'Karanlık halka');if(L.got==2)award('chain',V.add(e.at,[0,.12,0]),'Zincirleme')}}
   if(card.fx)burst(card.fx,e.at,1.8)}
  else if(e.type=='surface'){const g=clamp(e.speed/7,.08,1);
   if(e.lamp){SFX.play('lamp',o(e.at,g));e.lamp.om[0]+=e.v[0]*.12;e.lamp.om[1]+=e.v[2]*.12;emit('metal',e.at,e.n,e.speed*.6)}
   else{SFX.play(e.n[1]>.7&&e.speed<3?'land':e.mat,o(e.at,e.mat=='metal'?g*1.1:g*.8));if(e.speed>2.5)emit(e.mat,e.at,e.n,e.speed)}}
  hud();
  const mine=e.card&&e.card==fly&&state=='fly';
  if(e.type=='glass'){breakBottle(e);if(state=='fly'){if(mine||!hitPoint)hitPoint=e.hit;after=0;slow=(calm||!follow)?0:mine?.8:.45;shake=.006}}
  else if(mine&&!hitPoint&&(e.type=='stick'||e.type=='graze')){hitPoint=e.type=='stick'?e.at:e.hit;after=0;slow=(calm||!follow)?0:.35;shake=.004;stuckAt=e.type=='stick'}
 }
 let stuckAt=false;
 let acc=0,fxA=0;const H=1/480;
 /* ---- menü sahnesi ---- */
 let mA=null,mCard=null,petT=0;
 const SAGA=makeSaga({S,W,H:HH,add,fx,burst,emit,aura,project:p=>project(p),mat:c=>cardMat(c),pose:()=>poseHand(),parts:dt=>stepParts(dt),clear(){parts.length=0;gest=null},card:()=>card,
  hand(s,t,h){state=s;tm=t;held=h;if(s!='ready')gest=null},petal(p,z,v,c){petal(p,z,v);const q=parts[parts.length-1];q.L=3.2;if(c)q.c=c.map(x=>x*(.7+Math.random()*.5))}});
 const EK={S,W,H:HH,add,fx,burst,emit,aura,project:p=>project(p),mat:c=>cardMat(c),pose:()=>poseHand(),parts:dt=>stepParts(dt),clear(){parts.length=0;gest=null},card:()=>card,
  hand(s,t,h){state=s;tm=t;held=h;if(s!='ready')gest=null},gest:dt=>gesture(dt),petal(p,z,v,c){petal(p,z,v);const q=parts[parts.length-1];q.L=3.2;if(c)q.c=c.map(x=>x*(.7+Math.random()*.5))}};
 const TOWER=makeTower(EK);let MOD=SAGA;
 function menu(view,o={}){leave();S.menu={view,dim:view=='home'?1:.34,ac:[0,0,0],acP:[.3,.5]};if(o.keep!==true)parts.length=0;mA=null;mCard=null;state='ready';tm=0;held=true;fly=null;old.length=0;S.ghosts=[];gest=null;nextG=S.time+2;rv=.5;rot=[.35,-.12];
  S.hand.mirror=true;S.hand.key=V.norm([-.30,.62,.66]);S.grade=[1,1,1];S.kc=[1.9,2.05,2.6];S.amb=[.62,.66,.95];layout();
  if(view=='home'&&!calm)for(let i=0;i<14;i++){const q=menuPlace(Math.random()*941,Math.random()*1672);petal([q.x,q.y+q.wd*.2,-q.d*(.6+Math.random()*.8)],1,[.02,-.03,0]);parts[parts.length-1].l=Math.random()*2}}
 function preview(k){if(!S.menu)return;if(k=='throw'&&!mA){mA='t';tm=0;state='windup';SFX.play('throw',{gain:.6})}
  if(k=='fly'&&!mCard){mCard={t:0,k:'fly'};SFX.play('throw',{gain:.6})}
  if(k=='hit'){burst(card.fx||'altin',[0,menuPlace(0,470).y,-menuPlace(0,470).d*.95],.9);SFX.play('glass',{gain:.6});SFX.play('wood',{gain:.4})}}
 function updateMenu(dt){
  S.cam=I4;S.light.i=0;const v=S.menu.view,ac=S.suit.fx?S.suit.a:[.25,.22,.3];S.menu.ac=v=='home'?ac.map(x=>x*.035):[0,0,0];S.rim=ac.map(x=>x*.42);S.cards=[];S.ghosts=[];S.hand.show=v=='home'||v=='hand';
  if(mA){if(state=='windup'&&tm>=REL){state='fly';held=false;const c=S.hand.cardM;mCard={t:0,k:'out',m:c,p:[c[12],c[13],c[14]]}}else if(state=='fly'&&tm>.95){state='draw';tm=0;held=true;SFX.play('slide',{gain:.2})}else if(state=='draw'&&tm>DRAWT){state='ready';tm=0;mA=null}}
  gesture(dt);
  if(S.hand.show){poseHand();if(held)S.cards.push({m:S.hand.cardM,held:true,bend:.25});aura(dt,v=='hand'?85:70,1);
   if(held&&card.fx&&!calm&&Math.random()<dt*34){const c=S.hand.cardM,e=Math.random()*4|0,t=rnd()*2,x=e<2?(e?1:-1):t,y=e<2?t:(e==2?1:-1);fx(card.fx,M.pt(c,[x*CARD.w/2,y*CARD.h/2,0]),.8)}}
  if(v=='card'){ /* büyük kart: parmakla çevrilir */
   if(!drag&&rv)rot[0]+=dt*rv;const q=menuPlace(470,455),z=1.62;let m=M.mul(M.tr([0,q.y,-q.d]),M.mul(M.axis([1,0,0],-rot[1]),M.mul(M.axis([0,1,0],rot[0]),M.scale(z))));
   if(mCard){const t=mCard.t+=dt,k=t/1.25;if(k>=1)mCard=null;else{const u=sstep(0,1,k<.5?k*2:2-k*2),p=[Math.sin(k*6.28)*.10*u,q.y+.05*u,-q.d-.9*u];m=M.mul(M.tr(p),M.mul(M.axis([1,0,0],-1.05*u-rot[1]*(1-u)),M.mul(M.axis([0,0,1],k*44*Math.min(1,u*2)),M.mul(M.axis([0,1,0],rot[0]*(1-u)),M.scale(z)))));if(card.fx)for(let i=0;i<3;i++)fx(card.fx,p,1.8)}}
   S.cards.push({m,held:true,bend:.08});if(card.fx&&!calm&&Math.random()<dt*40){const e=Math.random()*4|0,t=rnd()*2,x=e<2?(e?1:-1):t,y=e<2?t:(e==2?1:-1);fx(card.fx,M.pt(m,[x*CARD.w/2,y*CARD.h/2,0]),1.1)}}
  else if(mCard){const t=mCard.t+=dt;if(t>1.1)mCard=null;else{const p=V.add(mCard.p,[t*.16,t*.13-t*t*.05,-t*1.7]),y=M.axis([1,0,0],-.9);S.cards.push({m:M.mul(M.tr(p),M.mul(y,M.axis([0,0,1],t*42))),held:true,bend:.1});for(let i=0;i<5;i++)S.ghosts.push({m:M.mul(M.tr(p),M.mul(y,M.axis([0,0,1],t*42-i*.08))),a:.2});if(card.fx)for(let i=0;i<2;i++)fx(card.fx,p,1.2)}}
  if(v=='home'&&!calm&&(petT+=dt)>.22){petT=0;const q=menuPlace(Math.random()*1100-160,-60-Math.random()*200),d=q.d*(.55+Math.random()*.9);petal([q.x*d/q.d,(HH()/W()*q.wd/2+.01)*d/q.d,-d],1,[.03+Math.random()*.03,-.05,0]);parts[parts.length-1].L=5+Math.random()*3}
  stepParts(dt);SFX.frame(1,0,0,0)}
 function update(dt){
  if(S.saga){MOD.update(dt);return}S.time+=dt;if(S.menu){tm+=dt;updateMenu(dt);return}
  if(paused||!cfg)return;tm+=dt;
  if(cfg.time&&!L.ended&&state!='done'){const a=Math.ceil(L.time);L.time=Math.max(0,L.time-dt);if(Math.ceil(L.time)!=a)hud()}
  if(state=='windup'&&tm>=REL){release();state='fly'}
  /* zaman ölçeği: uçuş yavaş, isabet anı çok yavaş */
  let ts=1;if(state=='fly'&&fly){if(slow>0){slow-=dt;ts=mix(.07,.5,sstep(.75,0,slow))}else if(!fly.loose)ts=mix(1,clamp(.30+fly.dist*.045,.42,.8),sstep(0,.12,fly.age))}
  acc+=dt*ts;let n=0;
  while(acc>=H&&n++<60){acc-=H;
   for(const c of fly?[...old,fly]:old)if(!c.rest)for(const e of stepCard(c,S.bottles,H))onHit(e);
   for(const b of S.bottles)if(b.awake&&!b.broken)for(const e of stepBottle(b,S.bottles,H))onHit(e);
   for(const g of S.shards)if(g.awake)for(const s of g.list){const k=stepShard(s,H,g.sup);if(k)SFX.play('tink',{at:s.p,cam:S.cam,gain:clamp(k*.16*Math.min(1,s.ext/.014),.02,.4),rate:mix(.72,1,sstep(.05,.6,ts))})}
   stepLamps(H);if(plats.length)stepPlats(H)}
  tsNow=ts;stepParts(dt*ts);gesture(dt);poseLamps();
  for(const g of S.shards)if(g.awake){upload(g);if(g.list.every(s=>s.sleep))g.awake=false}
  if(state=='fly'){fly.age+=dt;if(fly.loose&&slow<=0)after+=dt;
   if((after>(hitPoint?1.15:.9)&&!S.bottles.some(b=>b.awake&&!b.broken&&fly.age<5))||fly.rest||fly.age>6){state='return';tm=Math.max(tm,.85);after=0;camBlend=1}}
  else if(state=='return'){camBlend=Math.max(0,camBlend-dt/.55);if(camBlend<=0){old.push(fly);if(old.length>8)old.shift();fly=null;state='draw';tm=0;held=true;SFX.play('slide',{gain:.28})}}
  else if(state=='draw'&&tm>DRAWT){tm=0;state='ready';if(!L.got)L.miss++;
   if(cfg.duel){L.left[L.turn]--;if(!leftB()){fillBottles();S.shards.forEach(s=>R3D.free(s.mesh));S.shards=[]}
    L.turn^=1;if(L.left[0]+L.left[1]<=0)finish(true);else{say((L.turn?'Mavi':'Kırmızı')+' oyuncunun sırası');cb.turn&&cb.turn(L.turn)}}
   else if(!leftB()&&L.bulls>=cfg.bulls)finish(true);
   else if(L.cards<=0||cfg.time&&L.time<=0)finish(false);
   else say(L.got?(!leftB()?'Şimdi hedef tahtasının karanlık halkasına':''):stuckAt?'Kart saplandı, hedefi ıskaladın':S.bottles.some(b=>!b.broken&&qrot(b.q,[0,1,0])[1]<.5)?'Devrilen şişeyi de kır':'Iskaladın');
   hud()}
  if(state=='ready'&&cfg.time&&L.time<=0&&!L.ended)finish(false);
  const cp=S.cam||[],sd=fly&&S.cam?V.len(V.sub(fly.p,[cp[12],cp[13],cp[14]])):9;SFX.frame(ts,fly&&!fly.rest&&!fly.stuck&&state=='fly'?fly.spin:0,1/(1+sd*1.2),S.light.on);
  /* kamera */
  const home=camHome();
  if(state=='fly'&&!calm&&follow){
   const f=V.norm([fly.v[0],0,fly.v[2]]),k=sstep(0,.32,fly.age);let wantP,wantL;
   if(!fly.loose){ /* kartın arkasından yayla takip; uzun atışta biraz geri çekilir */
    const back=.40+Math.min(.16,fly.dist*.015);wantP=clear(V.add(V.mad(fly.p,f,-back),[.05,.15,0]));wantL=V.mad(fly.p,f,.6);camPos=V.mix(EYE,wantP,k);camLook=V.mix(LOOK,wantL,k)}
   else{ /* isabet kamerası: çarpma noktasının önünde, duvardan uzak yanda */
    const a=hitPoint||fly.p,sd=a[0]>1.2?-1:1,r=1-Math.exp(-dt*(hitPoint?2.4:6)),far=stuckAt?.42:.62;
    wantP=V.add(a,[.16*sd,.13,far]);
    if(!hitPoint){const h=V.sub(EYE,a),l=V.len(h);wantP=V.add(a,V.mul(h,Math.min(1,1.15/l)));wantP[1]=Math.max(wantP[1],a[1]+.45)} /* sekmede kartı oyuncu tarafından izle */
wantP[1]=Math.max(wantP[1],.35);camPos=clear(V.mix(camPos,clear(wantP),r));camLook=V.mix(camLook,V.add(a,[0,hitPoint&&!stuckAt?-.05:0,0]),r)}
   shake*=Math.exp(-dt*7);const u=S.time*70;camPos=V.add(camPos,[Math.sin(u)*shake*.3,Math.cos(u*1.3)*shake*.3,0]);
   S.cam=M.look(camPos,camLook)}
  else if(state=='return'&&!calm&&follow){const k=sstep(0,1,camBlend);S.cam=M.look(V.mix([home[12],home[13],home[14]],camPos,k),V.mix(LOOK,camLook,k))}
  else S.cam=home;
  S.rim=S.suit.a.map(x=>x*.10);poseHand();aura(dt*ts,state=='ready'?26:14,.85);
  if(fly&&card.fx&&state=='fly'&&!fly.rest&&!fly.stuck&&!calm){fxA+=dt*ts*150;while(fxA>1){fxA--;fx(card.fx,fly.p,1.1,V.mul(fly.v,.10))}}
  S.hand.show=!(state=='return'||state=='fly'&&tm>.8);
  S.cards=old.map(c=>({m:cardMat(c),bend:c.stuck?c.buzz||0:.2}));S.ghosts=[];
  if(held)S.cards.push({m:S.hand.cardM,held:true,bend:.35});
  if(fly){let m=cardMat(fly);const k=sstep(0,.10,fly.age);if(k<1){ /* parmaktan uçuşa yumuşak geçiş */const a=fly.from,x=V.norm(V.mix([a[0],a[1],a[2]],[m[0],m[1],m[2]],k)),z=V.norm(V.mix([a[8],a[9],a[10]],[m[8],m[9],m[10]],k)),y=V.norm(V.cross(z,x));m=M.basis(V.cross(y,z),y,z,fly.p)}S.cards.push({m,bend:fly.stuck?fly.buzz||0:fly.loose?.5:.15});
   if(k>=1&&!fly.stuck&&!fly.rest){const sw=clamp(fly.spin*ts*.011,0,.42);if(sw>.03)for(let i=1;i<=5;i++){const g={...fly,a:fly.a-sw*i/5};S.ghosts.push({m:cardMat(g),a:.34*(1-i/6.5)})}}}
 }
 const cardMat=c=>{const[x,y,z]=cardAxes(c);return M.basis(x,y,z,c.p)};
 layout();addEventListener('resize',layout);if(self.ResizeObserver)new ResizeObserver(layout).observe(cv);
 /* döngü ve otomatik çözünürlük */
 let last=0,avg=16,cnt=0,manual=false;
 function loop(t){if(manual)return;const ms=Math.min(100,t-last);last=t;if(!hidden){canli(t);update(Math.min(.05,ms/1000));if(S.cam)R3D.render(S);
  avg=mix(avg,ms,.05);if(++cnt>70&&ms<100){if(avg>21&&scale>.5){scale=Math.max(.5,scale*.85);layout();cnt=0;avg=16}}}requestAnimationFrame(loop)}
 let hidden=false;
 function project(p){const v=M.mul(M.persp(S.fov,W()/HH(),.05,40),M.inv(S.cam)),q=[0,1,3].map(i=>v[i]*p[0]+v[4+i]*p[1]+v[8+i]*p[2]+v[12+i]);return[(q[0]/q[2]+1)/2*W(),(1-q[1]/q[2])/2*HH()]}
 return{canli,S,SAGA,TOWER,kule(n,u,o){paused=true;cfg=null;if(S.saga&&MOD==SAGA)leave();MOD=TOWER;S.saga=true;S.kule=o&&o.bak?2:1;S.mir=S.kule==2;layout();TOWER.start(n,u,o||{});layout()},story(n,cp,u,lv){paused=true;cfg=null;if(S.saga&&MOD!=SAGA)leave();MOD=SAGA;SAGA.setCard(lv);S.saga=true;layout();SAGA.start(n,cp,u);layout()},leave,update,tap,layout,equip,play,menu,preview,project,run(){requestAnimationFrame(t=>{last=t;loop(t)})},render:()=>R3D.render(S),stop(){manual=true},on(o){cb={...cb,...o}},
  pause(v){paused=v},hide(v){hidden=v},retry(){reset();paused=false;update(0)},opt(o){if(o.follow!=null)follow=o.follow;if(o.q!=null){quality=o.q;scale=1;layout()}},
  get cfg(){return cfg},get state(){return{state,shots,broken:S.bottles.filter(b=>b.broken).length,fly,scale,avg,L,parts:parts.length}}};
})();
