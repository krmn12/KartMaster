/* ---------- OYUN ---------- */
const CM=(()=>{
 if(!gl){$('msg').textContent='Bu cihazın tarayıcısı WebGL2 desteklemiyor.';return null}
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const S={time:0,cards:[],bottles:[],shards:[]};
 S.static=buildStatic();S.lampMesh=S.static.lampMesh;S.lamps=S.static.lamps;S.light={p:[0,0,0],d:[0,-1,0],i:0,on:0};S.cardMesh=buildCard();S.front=R3D.blank();S.back=R3D.blank();S.bg=R3D.blank();S.decal=R3D.blank();S.props=[];S.menu=null;S.grade=[1,1,1];S.kc=[2.7,2.35,1.92];S.amb=[1,1,1];S.rim=[0,0,0];S.glow=[0,0,0];S.foil=0;S.suit=SUITS[0];S.backdrop=R3D.blank();S.flats=[];S.saga=false;S.static0=S.static;
 const PC=[[1,.52,.20],[1,.52,.20],[1,.52,.20],[1,.52,.20]].flat(),SALON={sun:[8.5,6.545,4.25],haze:[.30,.245,.185,.022],amb:[1,1,1],night:0,pl:new Float32Array(16),pc:new Float32Array(PC),glow:0,shaft:1};S.env=SALON;S.sleeveMesh=buildSleeve();
 const hg=typeof EL_VERI!='undefined'?HAND.coz(EL_VERI):HAND.build();S.handMesh=R3D.mesh(hg.D,[3,3,4,4,1],hg.I);{const a=HAND.seyrek(hg,.29);S.handLod=R3D.mesh(a.D,[3,3,4,4,1],a.I)}
 const J=[];HAND.F.forEach((f,i)=>{for(let k=i?0:1;k<3;k++)J.push(...V.mad(f.j[k],f.n[k],f.r[k]*.75),f.r[k])});
 S.hand={show:true,key:V.norm([-.62,.62,.22]),nailM:new Float32Array(80),nailS:new Float32Array(10),joints:new Float32Array(J),veins:new Float32Array(HAND.VEIN.flat(2))};
 const PMAX=700,PD=new Float32Array(PMAX*10),parts=[];S.partMesh=R3D.mesh(PD,[3,4,3],null,true);S.partN=0;
 HAND.nails.forEach((n,i)=>{S.hand.nailM.set(n.inv,i*16);S.hand.nailS.set(n.s,i*2)});

 const EYE=[0,1.52,0];let LOOK=[0,1.02,-3.6];/* bakış yüksekliği ve görüş açısı bölümün en uzak hedefine göre ayarlanır */const bakis=()=>{const m=cfg&&cfg.mes||3.6;LOOK=[0,1.52-m*.8*mix(.150,.075,clamp((m-3.6)/6,0,1)),-m*.8]},siseAci=()=>{const m=cfg&&cfg.mes||3.6;return clamp(.80-.028*(m-4),.60,.80)-(W()/HH()<1?0:.14)};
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
  if(o.card){card=CARDS.find(c=>c.id==o.card);const t=texs[card.id]||(texs[card.id]={f:R3D.canvasTex(CARDART.get(card.id,'f')),b:R3D.canvasTex(CARDART.get(card.id,'b'))});S.front=t.f;S.back=t.b;t.z=++texZ;const kl=Object.keys(texs);if(kl.filter(q=>q[0]!='~').length>9){const e=kl.filter(q=>q!=card.id&&q[0]!='~').sort((a,b)=>texs[a].z-texs[b].z)[0];R3D.freeTex(texs[e].f);R3D.freeTex(texs[e].b);delete texs[e]}const k=1+.16*((o.lv||1)-1);S.glow=card.glow.map(x=>x*k);S.foil=card.foil*k}
  if(o.suit)S.suit=SUITS.find(c=>c.id==o.suit)||SUITS[0];if(o.ekip)S.takili=o.ekip;if(o.suit||o.ekip){const L=[];if(S.suit.mdl)L.push(EKIPMAN.get(S.suit.mdl));const T=S.takili||{};for(const k of['bilek','yuzuk','aks'])if(T[k]&&EKIPMAN.var(T[k]))L.push(EKIPMAN.get(T[k]));S.ekip=L}
  if('tarz' in o){S.tarz=o.tarz&&o.tarz!='oz'?TARZ.find(t=>t.id==o.tarz):null}if('iz' in o)S.iz=o.iz&&o.iz!='oz'?IZLER.find(t=>t.id==o.iz):null;if('har' in o)S.har=o.har||null;
  if((o.card||'tarz' in o)&&S.tarz){const k='~'+S.tarz.id,t=texs[k]||(texs[k]={f:R3D.canvasTex(CARDART.tarz(S.tarz.id)),b:R3D.canvasTex(CARDART.tarz(S.tarz.id,1))});t.z=++texZ;S.front=t.f;S.back=t.b;S.glow=S.tarz.glow;S.foil=.45}else if('tarz' in o&&!o.card)equip({card:card.id});
  if(o.card||o.tarz)ozEl=card.fx&&(card.r||0)>=2?({ates:'ates',buz:'buz',simsek:'simsek',golge:'golge'}[card.fx]||'altin'):null;
  if(o.thr)thr=THROWS.find(c=>c.id==o.thr)}
 /* ---- bölüm ---- */
 function reset(){
  parts.length=0;S.shards.forEach(s=>R3D.free(s.mesh));S.shards=[];yarimSil();old.length=0;S.props=[];simT=0;S.crom=S.dof=0;parmak=null;bek=null;oa=ob=pvx=elX=elK=0;hizli=false;flas=0;hal.length=0;
  S.bottles=[];
  if(cfg){kurSise();fillBottles();stepPlats(0)}
  shots=0;state='ready';tm=0;held=true;fly=null;slow=0;ANIM.sifir();nextG=S.time+3;
  L={zin:[],cards:cfg?cfg.cards:0,time:cfg&&cfg.time||0,bulls:0,coins:0,score:0,xp:0,hits:0,miss:0,ended:false,turn:0,duel:[0,0],left:[5,5],log:[]};hud()}
 /* ---- Şişe Atışı sahnesi: ortam, gövdeler (raf, tabla, engel) ve hedefler sise.js'den gelir ---- */
 let taban=SCOL,ORTM=null,modl=[],govK=null,kopan=[],flas=0,flasC=[1,1,1];const hal=[];
 function siseBit(){/* çıkarken ortak sahne eski haline döner, bölüm modelleri bellekten silinir */if(!ORTM)return;for(const q of modl)R3D.free(q.mesh);modl=[];govK=null;ORTM=null;kopan=[];S.bottles=[];S.props=[];S.flats=[];S.shards.forEach(q=>R3D.free(q.mesh));S.shards=[];yarimSil();SALON.pl.fill(0);S.crom=0;S.dof=0;AG.tak(null);COL.length=0;COL.push(...SCOL);Object.assign(ROOM,SROOM);if(S.dis){S.dis=false;S.env=SALON;S.static=S.static0;S.sky=null;S.sunC=null;SFX.music(null)}}
 function kurSise(){const o=SISE.ortam(cfg.ortam),yeni=o!=ORTM;ORTM=o;COL.length=0;
  if(cfg.ortam){Object.assign(ROOM,{x:70,h:60,back:-90,wet:cfg.ortam==3?[-1.2,-60]:null});if(yeni){S.dis=true;AG.tak(o.cg);S.env=o.env;S.static={...S.static0,m:o.m,shadowN:o.n};S.sky=WORLDS.props().gok;S.sunC=[0,0,-6];S.kc=o.env.kc;S.amb=o.env.hand;S.hand.key=V.norm([-.55,.62,.35]);SFX.music(SISE.ORT[cfg.ortam].muz)}taban=[]}
  else{if(S.dis){S.dis=false;S.env=SALON;S.static=S.static0;S.sky=null;S.sunC=null;AG.tak(null);SFX.music(null)}Object.assign(ROOM,SROOM);taban=SCOL.concat(o.cols)}
  COL.push(...taban);
  if(govK!=cfg){for(const q of modl)R3D.free(q.mesh);modl=SISE.model(cfg);govK=cfg}
  cfg.govde.forEach(g=>{g.o=null;if(g.yok)return;const q={c:g.c0.slice(),mat:g.mat,ry:g.ry||0,v:[0,0,0],g,eng:g.eng,board:g.board};if(g.r){q.r=g.r;q.hy=g.hy}else q.h=g.h;if(g.fn)q.plat=g;addCol(q);g.o=q});kopan=[]}
 function fillBottles(){S.bottles=cfg.hedef.map(h=>{const g=cfg.govde[h.g],T=SISE.TIP[h.t],o=newBottle(0,0,h.tint,0,T);Object.assign(o,{h,g,cam:T.mal=='cam',cm:[T.buz||0,T.ds||0,T.kr||0,0],mesh:T.mal=='cam'?SISE.camAg(h.t):null,om:T.mal=='cam'?T.kapak?SISE.opak(h.t):null:SISE.opak(h.t,h.vr)});o.com=SISE.hedefYer(h,g,T,simT);pose(o);return o});propKur()}
 const propKur=()=>{S.props=[...(cfg.ortam?[]:[{mesh:ORTM.m,m:I4_}]),...modl,...S.bottles.filter(b=>b.om&&!b.broken).map(b=>({get mesh(){return b.om},get m(){return b.m}})),...kopan]},I4_=M.tr([0,0,0]);
 function stepPlats(dt){simT+=dt;for(const g of cfg.govde)if(g.fn&&g.o){const y=SISE.yer(g,simT),o=g.o;o.v=dt?V.mul(V.sub(y.c,o.c),1/dt):[0,0,0];o.c=y.c;o.ry=y.ry;o.rz=y.rz;o.cs=Math.cos(y.ry);o.sn=Math.sin(y.ry);g.y=y}
  for(const b of S.bottles)if(b.g.fn&&!b.awake&&!b.broken){const c=SISE.hedefYer(b.h,b.g,b.T,simT);if(dt)b.v=V.mul(V.sub(c,b.com),1/dt);b.com=c;const r=b.g.y.ry/2;b.q=[0,Math.sin(r),0,Math.cos(r)];pose(b)}
  for(const c of fly?[...old,fly]:old)if(c.bag&&(c.stuck||c.rest))c.p=V.mad(c.p,c.bag.v,dt)}
 const matPlats=()=>{for(const q of modl)if(q.g)q.m=SISE.mat4(q.g,q.g.y||SISE.yer(q.g,simT))};
 const bitik=b=>b.broken||b.vur;
 const leftB=()=>S.bottles.filter(b=>!bitik(b)).length;
 function hud(){cb.hud&&cb.hud({cards:L.cards,time:L.time,left:leftB(),total:S.bottles.length,bulls:L.bulls,need:cfg?cfg.bulls:0,score:L.score,coins:L.coins,duel:L.duel,turn:L.turn,leftD:L.left,isDuel:!!(cfg&&cfg.duel)})}
 const say=t=>cb.say&&cb.say(t);
 function award(kind,at,txt){
  const x=cb.mult?cb.mult(kind):1,c=Math.round(PAY[kind]*x);L.coins+=c;L.score+=PAY[kind];L.xp+=PAY[kind]/10;
  if(cfg.duel)L.duel[L.turn]+=PAY[kind];cb.pop&&cb.pop(txt,cfg.duel?'+'+PAY[kind]:'+'+c,at?project(at):null,kind);cb.stat&&cb.stat(kind)}
 function play(c,o){anDur();S.yalniz=false;S.halo=[];cfg=null;leave();cfg=c;bakis();cb={...cb,...o};S.menu=null;S.grade=[1,1,1];S.kc=[2.7,2.35,1.92];S.amb=[1,1,1];S.hand.key=V.norm([-.62,.62,.22]);S.hand.mirror=false;paused=false;S.pvp=null;layout();reset();update(0)}
 function finish(win){if(L.ended)return;L.ended=true;state='done';
  if(cfg.duel){cb.end&&cb.end({duel:L.duel});return}
  const min=cfg.hedef.length+cfg.bulls;let stars=0;
  if(win){stars=shots<=min?3:shots<=min+1?2:1;const pay=(k)=>{const c=Math.round(PAY[k]*(cb.mult?cb.mult(k):1));L.coins+=c;L.score+=PAY[k];L.xp+=PAY[k]/10;return c};pay('level');if(!L.miss)pay('perfect');SFX.play('win',{gain:.32,flat:1})}
  cb.end&&cb.end({win,stars,coins:L.coins,score:L.score+(win?Math.max(0,L.cards)*100+Math.floor(L.time)*10:0),xp:Math.round(L.xp),perfect:win&&!L.miss,shots})}

 /* el hareketi: zaman çizelgesi (saniye) -> bilek, konum, parmak açıklığı */
 const THR=()=>thr.K;
 /* çekiş: el desteye iner (.20'de kartı kavrar), kartı sıyırıp kaldırır, tutuşa oturtur */
 const KZ=f=>S.kule==1?Math.tan(.535)/Math.tan(f/2):S.saga||S.menu||!S.fov0?1:Math.tan(S.fov0/2)/Math.tan(f/2),DRAW=[[0,.34,.05,.045,-.23,.03,.26,0],[.16,.36,.07,-.026,-.088,.014,.24,.18],[.28,.19,.04,-.042,-.074,.007,.14,.02],[.37,.09,.05,-.040,-.060,.002,.09,0],[.55,-.11,-.03,-.007,.012,-.009,-.045,0],[.71,.035,.006,.001,-.003,.002,.013,0],[.88,0,0,0,0,0,0,0]],DRAWT=.90,KAVRA=.28,
  /* hikâyede el atıştan dönüp geldiği için ekranın altına kadar inmez, desteye yandan ve kısa yoldan yaklaşır */DRAWH=[[0,.36,.06,.004,-.118,.020,.25,.10],...DRAW.slice(1)],cekis=()=>S.saga&&!S.kule?DRAWH:DRAW;
 const ANIM=makeAnim(calm);let ozEl=null,desteL=null,desteK='',desteZ=1,kutuMesh=null;
 /* beklerken arada yapılan küçük hareketler */
 let nextG=3.2,sonB='';const BEKLE=['bak','ritim','oyna','parmak','tart','esne','sil'];
 /* hikâyeden çıkınca ortak sahne eski haline döner */
 function leave(){siseBit();if(!S.saga)return;MOD.stop();S.kule=false;S.mir=false;S.camlar=null;COL.length=0;COL.push(...SCOL);Object.assign(ROOM,SROOM);S.env=SALON;S.static=S.static0;SFX.music(null);parts.length=0}
 function gesture(dt){
  ANIM.adim(dt);
  if(!S.menu)anAdim(dt);if(AN){if(ANIM.klip)ANIM.birak(19);if(ANIM.klip||ANIM.nis>.05)if(!S.menu)anBit();return}
  if(mA)return;
  if(state!='ready'||calm){nextG=Math.max(nextG,S.time+2.5);return}
  if(ANIM.nis>.02||ANIM.klip){nextG=Math.max(nextG,S.time+2.6);return}
  if(S.time>nextG&&!S.menu){const q=Math.random();if(S.har&&S.kule==1&&q<.34){hareket(S.har);nextG=S.time+9}else{if(ozEl&&q<.62)ANIM.iste('ozel',{el:ozEl});else{/* aynı hareket üst üste gelmez */let k;do k=BEKLE[Math.random()*BEKLE.length|0];while(k==sonB);sonB=k;ANIM.iste(k)}nextG=S.time+4.2+Math.random()*3.5}}
 }
 /* ---- kart hareketi: elin pozunu ve kartların yerini geçici olarak devralır ---- */
 let AN=null;S.ekstra=[];
 function hareket(id,dongu){const h=HAREKET.find(x=>x.id==id);if(!h){AN=null;return}if(AN&&AN.h==h&&dongu&&!AN.sonme)return;if(!dongu&&(state!='ready'||ANIM.nis>.05||AN))return;ANIM.birak(59);AN={h,t:0,s:0,w:0,dongu:!!dongu,an:null};if(!dongu)SFX.play('slide',{gain:.35})}
 const anDur=()=>{AN=null;S.ekstra=[]},anBit=(sn=.2)=>{/* gösteri kesilince birden değil, bulunduğu ağırlıktan sönerek biter */if(AN&&!AN.sonme)AN.sonme=[1,sn,AN.w]};
 function anAdim(dt){if(!AN)return;if(AN.sonme){const q=AN.sonme;q[0]-=dt/q[1];AN.s+=dt*.4;if(q[0]<=0)anDur();else AN.w=q[2]*sstep(0,1,q[0]);return}AN.s+=dt;AN.t+=dt/AN.h.sn;if(AN.t>=1){if(AN.dongu)AN.t-=1,AN.tur=1;else anDur()}if(AN)AN.w=(AN.tur?1:sstep(0,.13,AN.t))*(AN.dongu?1:1-sstep(.88,1,AN.t))}
 const mixM=(a,b,w)=>{const c=i=>V.mix([a[i],a[i+1],a[i+2]],[b[i],b[i+1],b[i+2]],w),x=c(0),y=c(4),sc=mix(V.len([b[0],b[1],b[2]]),V.len([a[0],a[1],a[2]]),1-w),X=V.norm(x),Z=V.norm(V.cross(X,V.norm(y))),Y=V.cross(Z,X);return M.basis(V.mul(X,sc),V.mul(Y,sc),V.mul(Z,sc),c(12))};
 /* anahtar kareler arasında sürekli hız (Hermite): her karede durup kalkma olmaz, uçta aşma sınırlıdır */
 const track=(K,t)=>{const n=K.length;if(t<=K[0][0])return K[0].slice();if(t>=K[n-1][0])return K[n-1].slice();let i=1;while(t>K[i][0])i++;const a=K[i-1],b=K[i],h=b[0]-a[0],u=(t-a[0])/h,u2=u*u,u3=u2*u,z=K[i-2],q=K[i+1];return a.map((x,j)=>{const s=(b[j]-x)/h,m=(o,p)=>{if(o*p<=0)return 0;const r=(o+p)/2;return Math.sign(r)*Math.min(Math.abs(r),3*Math.abs(o),3*Math.abs(p))},m0=z?m((x-z[j])/(a[0]-z[0]),s):0,m1=q?m(s,(q[j]-b[j])/(q[0]-b[0])):0;return x*(2*u3-3*u2+1)+h*m0*(u3-2*u2+u)+b[j]*(3*u2-2*u3)+h*m1*(u3-u2)})};
 let shape;
 /* boş yeri sürükleyince çevreye bakma: göz, hedeflerin çevresinde biraz döner */let oa=0,ob=0;const goz=()=>{const r=LOOK[2],s=Math.sin(oa),c=Math.cos(oa);return[-r*s+EYE[0],EYE[1]+ob*.9,r-r*c]};
 function camHome(){if(S.saga)return MOD.view();const t=S.time,b=(calm||!follow)?0:1;return M.look(V.add(goz(),[Math.sin(t*.7)*.0025*b,Math.sin(t*1.3)*.003*b,0]),V.add(LOOK,[Math.sin(t*.45)*.006*b,0,0]))}
 const I4=M.tr([0,0,0]),MIR=new Float32Array([-1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
 /* elin tek hesap yeri: durum + klip + nişan + gösteri -> ANIM.yumusat -> kemikler ve kart */
 function poseHand(olc){
  if(!olc){S.deste=null;S.kutuM=null}
  let k=[0,0,0,0,0,0,0,0];const thw=state=='windup'||state=='fly'||state=='return';if(thw)k=track(THR(),tm);if(state=='draw')k=track(cekis(),tm);
  /* hikâyede atıştan sonra kol boşta kalmaz: takip hareketi biter bitmez desteye doğru süzülür, yeni kartı orada karşılar */if(S.saga&&!S.kule&&thw&&tm>REL){const g=sstep(.27,.50,tm);if(g>0){/* çekişin başıyla aynı hızda ilerler; durum değişirken el duraksamaz */const d=track(DRAWH,Math.max(0,.10-(.52-tm)*1.76));k=k.map((v,i)=>i==7?v:mix(v,d[i],g))}}
  if(thw){const g=1+.22*ANIM.guc;for(let i=1;i<7;i++)k[i]*=g}
  const t=S.time,b=(calm||!follow)?0:1,op=k[7],na=olc?0:ANIM.nis,sak=1-.75*na,br=Math.sin(t*1.3)*b*sak,tw=Math.sin(t*.9+1)*b*sak,J=olc?{el:()=>0,k:[0,0,0,0,0,0,0]}:ANIM.kare(),c=J.kart||{};
  /* parmaklar sırayla açılır: önce işaret ve orta, sonra diğerleri */
  const lag=[.03,0,.012,.05,.075],opn=i=>thw?track(THR(),Math.max(0,tm-lag[i]))[7]:op;
  const sq=state=='windup'?sstep(0,.12,tm)*(1-sstep(.17,REL,tm)):0,NK=ANIM.nisanK,nw=na*(thw?1-sstep(.02,.18,tm):1);
  let twist=(c.twist||0)-ANIM.yan*.42*na,slip=c.slip||0;
  /* atıştan önce bilekle birlikte kart da kurulur, bırakırken parmaklardan kayar */if(state=='windup'){twist-=.20*sstep(.02,.15,tm)*(1-sstep(.16,REL,tm));slip+=.55*sstep(.17,REL,tm)}
  if(state=='draw'){const o=sstep(KAVRA+.02,.66,tm);twist+=.55*(1-o)*sstep(.12,KAVRA,tm)-.13*Math.sin(o*Math.PI);slip+=1.25*(1-sstep(KAVRA,.52,tm))}
  const slow1=i=>Math.sin(t*(.8+i*.13)+i*1.9)*.014*b;
  const pose={wr:[mix(HAND.GRIP.wr[0],HAND.OPEN.wr[0],op)+k[1]+J.k[0]+NK[0]*nw+br*.012,HAND.GRIP.wr[1]+k[2]+J.k[1]+NK[1]*nw+tw*.01-ANIM.yan*.16*na],f:HAND.GRIP.f.map((f,i)=>{const oi=opn(i);return f.map((x,j)=>{
   let v=mix(x,HAND.OPEN.f[i][j],oi)+J.el(i,j)+ANIM.nisanEl(i,j)*nw;
   if(j&&(i>2||!i))v+=slow1(i)*(j==1?1:1.4);
   if(i>2&&j)v+=sq*.12;
   if(!i){if(j)v+=sq*.10;if(state=='draw'){/* baş parmak önce açılır, sonra kartın kenarına bastırır */const a=sstep(0,.12,tm)*(1-sstep(.16,KAVRA,tm)),t2=sstep(.18,KAVRA,tm)*(1-sstep(.48,.80,tm));v+=[.05,.18,.30,.22][j]*t2-[.10,.14,.16,.10][j]*a}}
   if(state=='draw'&&i){/* işaret ve orta parmak aralanır, kartın kenarını arasına alır; yüzük ve serçe uzanırken açılır, kart gelince sırayla kapanır */const a=sstep(0,.10,tm)*(1-sstep(.15,KAVRA,tm));if(i<3)v+=j?(i==1?-[0,.30,.16,.10][j]:[0,.10,.06,.04][j])*a:(i==1?-.05:.03)*a;else if(j)v+=-[0,.34,.40,.22][j]*sstep(0,.14,tm)*(1-sstep(.20+i*.035,.42+i*.035,tm))+.05*Math.sin(Math.PI*clamp((tm-.40)/.35,0,1))}
   if((i==1||i==2)&&j>1)v+=sq*-.05;
   /* bıraktıktan sonra parmaklar açılıp hafifçe geri yaylanır */if(thw&&j&&tm>REL)v-=[0,.10,.14,.10][j]*Math.exp(-(tm-REL)*7)*Math.sin((tm-REL)*16-i*.25);
   return v})})};
  if(!olc){/* bütün kanallar tek dizide yumuşatılır */const ad=thw?'at':state=='draw'?'cek':na>.02?'nisan':ANIM.klip||'bosta',el7=[1,2,3,4,5,6,0].map((_,q)=>q==0?k[3]+J.k[3]+NK[3]*nw:q==1?k[4]+J.k[4]+NK[4]*nw:q==2?k[5]+J.k[5]+NK[5]*nw:q==3?k[6]+NK[6]*nw:q==4?J.k[6]:q==5?J.k[2]+NK[2]*nw:0),
    V0=[...pose.wr,...pose.f.flat(),...el7,slip,twist,c.cevir||0,c.takla||0,c.hop||0,c.yuksel||0,c.boy??1],Y=ANIM.yumusat(V0,ad,S.time,(S.menu?S.menu.view:S.kule||(S.saga?'h':'s'))+'|'+shape.p[0]);
   pose.wr=[Y[0],Y[1]];pose.f=pose.f.map((_,i)=>Y.slice(2+i*4,6+i*4));k=[0,0,0,Y[22],Y[23],Y[24],Y[25]];var roll=Y[26],yaw=Y[27];slip=Y[29];twist=Y[30];var KH={cevir:Y[31],takla:Y[32],hop:Y[33],yuksel:Y[34],boy:Y[35],serbest:c.serbest||0}}else{var roll=0,yaw=0,KH=null}
  if(AN&&state!='ready'&&!S.menu){if(state=='windup'||state=='draw')anBit(.10);else anDur()}
  let AR=null;if(AN){const w=AN.w,id=AN.h.id,pz=HRK.POZ[id]||'avuc',FP=HRK.PARMAK[pz],dl=id=='h_parmak'?(1-Math.cos(clamp((AN.t-.08)/.84,0,1)*6.283))*1.5+1:-9,EL=calm?null:HRK.EL[id]&&HRK.EL[id](AN.t,AN.s),ns=pz=='tut'?.012:.05;pose.f=pose.f.map((f,i)=>f.map((x,j)=>mix(x,FP[i][j]+(j?ns*Math.sin(AN.s*2.2+i*.8):0)+(EL?EL.el(i,j):0)+(j==1?.34*Math.exp(-Math.pow(i-dl,2)*1.4):0),w)));const bw=EL&&EL.wr||[0,0];pose.wr=[mix(pose.wr[0],(pz=='avuc'?-.10+.05*Math.sin(AN.s*1.7):-.05)+bw[0],w),mix(pose.wr[1],.04*Math.sin(AN.s*1.3)+bw[1],w)];AR={w,kay:EL?V.mul(EL.kay,w):[0,0,0],o:HRK.YON[S.menu&&S.menu.yon&&S.menu.yon[pz]||pz]||HRK.YON[pz]}}
  const B=HAND.bones(pose),bones=new Float32Array(17*16);B.forEach((m,i)=>bones.set(m,i*16));
  /* el eksenleri kamera uzayında */
  const sy=AR?V.mix(V.norm(shape.y),AR.o.y,AR.w):shape.y,y=V.norm(sy),z0=AR?V.mix(V.norm(shape.z),AR.o.z,AR.w):shape.z,z=V.norm(V.mad(z0,y,-V.dot(z0,y))),x=V.cross(y,z);
  const P0=V.add(AR&&!S.menu?V.add(shape.p,V.add(V.mul([-.012,.030,-.075],AR.w),AR.kay)):AR?V.add(shape.p,AR.kay):shape.p,[k[3]+tw*.0012,k[4]+br*.0022,k[5]]);
  /* kamera yakınlaşınca (dar açı) elin ekrandaki yeri ve boyu değişmez */S.yakin=1.4;if(!S.saga&&!S.menu)P0[2]*=KZ(S.fov);if(S.kule==1){const kz=KZ(S.fov);P0[2]*=kz;S.yakin=S.hand.show?Math.max(1.2,.34*kz+.45):.25}
  let m=M.basis(x,y,z,P0);m=M.mul(m,M.mul(M.axis([1,0,0],k[6]),M.mul(M.axis([0,1,0],roll),M.mul(M.axis([0,0,1],yaw),M.scale(.01)))));
  /* atarken el hedefe doğru hafifçe döner */
  if(thw&&target&&!S.menu&&!S.saga){const c=shape.p,a=clamp(-target[0]*.10,-.22,.22)*sstep(0,.2,tm)*(1-sstep(.55,.85,tm));m=M.mul(M.about(c,[0,1,0],a),m)}
  const H=S.hand;H.m=M.mul(S.menu?I4:camHome(),S.menu||S.mir?M.mul(MIR,m):m);H.bones=bones;H.center=M.pt(H.m,M.pt(B[1],[-1.5,10,0]));
  H.cardM=M.mul(H.m,M.mul(B[1],M.mul(HAND.cardAt(twist,slip),M.scale(100))));
  if(olc)return M.mul(M.inv(camHome()),H.cardM);
  if(KH){/* kartın kendi hareketi: kendi ekseninde çevrilme, havaya çıkıp takla atma, kaybolma */
   if(KH.cevir||KH.takla||KH.yuksel)H.cardM=M.mul(H.cardM,M.mul(M.tr([0,KH.yuksel*.05,0]),M.mul(M.axis([1,0,0],KH.takla),M.axis([0,1,0],KH.cevir))));if(KH.hop){const u=M.dir(S.menu?I4:camHome(),[0,1,0]);for(let i=0;i<3;i++)H.cardM[12+i]+=u[i]*KH.hop}if(KH.boy<.999)H.cardM=M.mul(H.cardM,M.scale(Math.max(.001,KH.boy)))}
  if(S.menu||S.mir)H.cardM=M.mul(H.cardM,MIR);
  if(state=='draw'&&!S.menu)desteCiz();
  if(J.fx&&!calm&&ozEl&&Math.random()<.8)for(let i=0;i<J.fx;i++){const e=Math.random()*4|0,t=rnd()*2,x=e<2?(e?1:-1):t,y=e<2?t:(e==2?1:-1);fx(card.fx||'altin',M.pt(H.cardM,[x*CARD.w/2,y*CARD.h/2,0]),.8)}
  S.ekstra=[];S.halo=[];if(AN)anKart(B);
 }
 /* deste: çekiş sırasında alttan çıkan kutu. En üstteki kart, elin kavradığı andaki tutuşla aynı yerdedir; temas bu yüzden kusursuzdur */
 /* kartın elden çıktığı yer (kamera uzayı): bırakma anının pozu bir kez hesaplanır, görüş açısına göre düzeltilir */
 let ckL=null,ckK='';function cikis(fov){const key=shape.p.join()+thr.id+Math.round(ANIM.guc*8)+S.suit.id,kz=KZ(fov);if(ckK!=key||!ckL){const q=[state,tm];state='windup';tm=REL;const L=poseHand(1),z=KZ(S.fov);[state,tm]=q;ckL=[L[12],L[13],L[14],z];ckK=key;poseHand()}return[ckL[0],ckL[1],ckL[2]+(shape.p[2]+THR().find(k=>k[0]>=REL)[5])*(kz-ckL[3])]}
 function desteCiz(){const key=shape.p.join()+thr.id;if(desteK!=key||!desteL){const t0=tm;tm=KAVRA;desteL=poseHand(1);tm=t0;desteK=key;desteZ=KZ(S.fov);poseHand();return}
  const cm=camHome(),kz=KZ(S.fov),gir=sstep(-.02,.13,tm)*(1-sstep(.44,.74,tm)),L=new Float32Array(desteL);L[14]+=(shape.p[2]+.012)*(kz-desteZ);const D=M.mul(cm,M.mul(M.tr([0,-.16*(1-gir),0]),L)),w=sstep(KAVRA-.02,KAVRA+.09,tm);
  if(w<1)S.hand.cardM=w<=0?D:mixM(D,S.hand.cardM,w);if(gir<.02)return;
  S.deste=[];for(let i=1;i<7;i++)S.deste.push({m:M.mul(D,M.mul(M.tr([.0004*(i%3-1),-.0006*i,-.0011*i]),M.axis([0,0,1],.006*(i%2?1:-1)))),held:true,bend:.05});S.kutuM=M.mul(D,M.tr([0,-.020,-.0045]))}
 function anKart(B){const H=S.hand,ay=S.menu||S.mir?-1:1,cm=S.menu?I4:camHome(),D=v=>M.dir(cm,[v[0]*ay,v[1],v[2]]),Hp=(b,p)=>M.pt(H.m,M.pt(B[b],p)),Hd=(b,v)=>V.norm(M.dir(H.m,M.dir(B[b],v)));
  const K={uclar:(a,yk,yat)=>{const u=K.U(0),v=K.U(2),x=V.norm(V.sub(v,u)),b=D([yat,.12,1]),z0=V.norm(V.mad(b,x,-V.dot(b,x))),y0=V.cross(z0,x),z=V.add(V.mul(z0,Math.cos(a)),V.mul(y0,Math.sin(a)));return{m:M.basis(x,V.cross(z,x),z,V.add(V.mix(u,v,.5),D([0,yk,0])))}},A:(x,y,z)=>Hp(1,[x,y,z]),D,U:i=>{const f=HAND.F[i];return Hp(4+i*3,V.mad(f.j[3],f.d[2],f.r[3]))},B:i=>{const f=HAND.F[i],b=2+i*3;return{p:Hp(b,V.mad(V.mix(f.j[0],f.j[1],.55),f.n[0],f.r[0]*1.15)),n:Hd(b,f.n[0]),d:Hd(b,f.d[0])}}};
  const r=HRK.F[AN.h.id](AN.t,AN.s,K),mk=c=>{if(c.m)return c.m;const s=c.s??1,q=M.mul(cm,c.r);return M.basis(V.mul([q[0],q[1],q[2]],s),V.mul([q[4],q[5],q[6]],s),V.mul([q[8],q[9],q[10]],s),c.p)};
  const w=AN.dongu&&AN.tur&&!AN.sonme?1:sstep(0,1,AN.w),G=H.cardM,k=mk(r.kart);H.cardM=(r.kart.s??1)<.02?AN.sonme?G:M.scale(0):w<1?mixM(G,k,w):k;S.ekstra=(r.ek||[]).filter(c=>(c.s??1)>.03).map(c=>({m:mk(c),held:true,bend:.12}));
  const el=S.iz||null,c=[H.cardM[12],H.cardM[13],H.cardM[14]];if(r.hale)S.halo=r.hale.map(h=>({p:h[0],r:h[1]*w,c:V.mul(h[2],.42*w),dik:h[3]}));
  if(r.an!=null&&r.an!==AN.an){if(AN.an!=null||r.an>0){const ds=AN.h.id=='h_destan',ef=AN.h.id=='h_efsane';burst(ds?r.an==3?'altin':'ates':ef?'altin':'golge',c,ds&&r.an==3?1.3:.55);if(ds&&r.an==3){burst('simsek',c,1.2);SFX.play('simsek',{gain:.3})}SFX.play(ef||ds&&r.an==3?'gong':ds?'alev':'puf',{gain:.25,rate:ds?.8:1.3,flat:1})}AN.an=r.an}
  if(r.ates&&!calm&&w>.6)for(let i=0;i<S.ekstra.length;i+=3){const q=S.ekstra[i].m;fx('ates',[q[12],q[13],q[14]],.55)}
  if(r.iz&&!calm&&w>.6&&(r.kart.s??1)>.1){if(el)IZCIZ(el,add,c,D([.01,.02,.5]),.7,AN.s);else fx(card.fx||'altin',c,.7)}}
 /* menü görünümünde el, görseldeki piksel konumuna oturur (941x1672 tuval, alttan ölçülür) */
 const MW=.33;
 function menuPlace(px,py,k=1){const w=W(),h=HH(),asp=w/h,wd=MW*k,d=wd/(2*Math.tan(S.fov/2)*asp);return{x:(px/941-.5)*wd,y:(1672-py)/941*wd-wd/asp/2,d,wd,asp}}
 function layout(){const w=W(),h=HH(),p=w/h;S.fov0=p<1?.80:.66;S.fov=S.menu?.6:S.kule?(S.kule==2?.62:.98):S.saga?1.14:siseAci();
  shape=S.kule==2?{p:[.172,-.150,-.52],y:[-.20,.93,-.20],z:[.80,.10,.58]}:S.kule?{p:[.066,-.196,-.30],y:[-.14,.62,-.78],z:[.80,.10,.60]}:S.saga?{p:[.078,-.232,-.30],y:[-.14,.62,-.78],z:[.80,.10,.60]}:{p:[.062,-.205,-.40],y:[-.16,.66,-.74],z:[.80,.10,.60]};
  if(S.menu){const v=S.menu.view,gen=W()/HH(),kis=clamp((gen-.47)/.10,0,1),yf=f=>1672-941/gen*(1-f),q=v=='home'?menuPlace(705,yf(.735),1.10):v=='hand'?menuPlace(480,yf(mix(.49,.40,kis)),mix(1.0,1.22,kis)):v=='bilek'?menuPlace(490,yf(mix(.35,.28,kis)),mix(.78,.92,kis)):v=='parmak'?menuPlace(560,yf(mix(.56,.45,kis)),mix(.72,.86,kis)):v=='har'?menuPlace(500,yf(mix(.535,.43,kis)),mix(1.08,1.3,kis)):v=='elde'?menuPlace(420,yf(.52),1.05):menuPlace(196,1085,.94);shape={p:[-q.x,q.y,-q.d],y:v=='home'||v=='har'?HRK.YON.avuc.y:[.02,.98,-.12],z:v=='home'||v=='har'?HRK.YON.avuc.z:[.22,.10,.97]};
   if(v=='hand'||v=='bilek'||v=='parmak'){const m=M.axis([0,1,0],rot[0]-.35);shape.y=M.dir(m,shape.y);shape.z=M.dir(m,shape.z)}const a=menuPlace(300,860);S.menu.acP=[.32,((1672-860)/941*a.asp)]}
  const cap=[1,1.5,2][quality]??2;dpr=Math.min(cap,devicePixelRatio||1);
  const X=Math.max(2,Math.round(w*dpr*scale)),Y=Math.max(2,Math.round(h*dpr*scale));R3D.resize(X,Y);cv.width=X;cv.height=Y}
 function layoutEl(){const s=rot[0]-.35,m=M.axis([0,1,0],s);shape.y=M.dir(m,V.norm([.02,.98,-.12]));shape.z=M.dir(m,V.norm([.22,.10,.97]))}
 let quality=2;
 let dpr=Math.min(2,devicePixelRatio||1),scale=1;

 /* dokunulan noktanın sahnedeki karşılığı */
 let aimB=null,aimX=null,parmak=null,bek=null,yol=null;const HIZ=16.5;
 function pick(cx,cy){
  const c=camHome(),t=Math.tan(S.fov/2),nx=(cx/W()*2-1)*t*W()/HH(),ny=(1-cy/HH()*2)*t,o=[c[12],c[13],c[14]],d=V.norm(M.dir(c,[nx,ny,-1]));
  /* hedefler: ışın boyunca, parmak payı uzaklıkla artar */
  let best=null;for(const b of S.bottles){if(bitik(b))continue;const H=b.T.H;for(let y=H*.05;y<H;y+=.010){const a=toWorld(b,[0,y,0]),k=V.dot(V.sub(a,o),d),q=V.mad(o,d,k),off=V.sub(q,a),l=V.len(off),R=b.T.r(y),pay=.016+.0062*k;if(l<R+pay&&(!best||l-R<best.s))best={b,s:l-R,q:V.mad(a,off,l>R*.8?R*.8/l:1)}}}
  aimB=best?best.b:null;aimX=best?V.sub(best.q,best.b.com):null;if(best)return best.q;
  let k=.4;const z=AG.isin(o,d,40),en=z?z.t:Math.max(12,(cfg.mes||4)+3);for(let i=0;i<220&&k<en;i++){const e=worldDist(V.mad(o,d,k));if(e<.002)break;k+=e}
  return V.mad(o,d,Math.min(k,en))}
 /* hareketli hedefin sn saniye sonraki yeri; aynı noktasına nişan alınır */
 const ileri=(b,sn)=>b.g.fn&&!b.awake?V.add(SISE.hedefYer(b.h,b.g,b.T,simT+sn),aimX):V.add(b.com,aimX);
 const hazir=()=>!S.menu&&!paused&&!L.ended&&!S.saga&&L.cards>0;
 function basla_(){L.cards--;L.br=S.bottles.filter(bitik).length;L.got=0;state='windup';tm=0;shots++;SFX.play('throw',{gain:.75});cb.stat&&cb.stat('throw');say('');hud()}
 function tap(x,y){SFX.start();if(!hazir()||state!='ready')return false;target=pick(x,y);yol=null;ANIM.guc=.3;basla_();return true}
 /* ---- çizerek atış: parmağın yolu dünya yoluna çevrilir, kart o yoldan engellerin çevresinden dolaşır. Ekrana çizgi çizilmez ---- */
 function cizCoz(Y0,dok){const H=HH(),h=S.hand.cardM,s0=project([h[12],h[13],h[14]]);let Y=CIZIM.uc(Y0,H,dok);if(!Y||!isFinite(s0[0]+s0[1]))return null;Y=CIZIM.sade(CIZIM.bagla(Y,s0,H),Math.max(5,H*.007));if(!Y||Y.length<4)return null;const u=Y[Y.length-1];if(s0[1]-u[1]<H*.085)return null;
  const cam=camHome(),pr=izd(),hd=pick(u[0],u[1]),b=aimB;let p=M.pt(cam,cikis(S.fov));const ps=pr(p),B=CIZIM.bol(Y,Math.min(s0[1]-6,ps[1]));if(!B||B[1].length<3)return null;
  const y0=B[1][0],zz=Math.max(.3,V.dot(V.sub(p,[cam[12],cam[13],cam[14]]),[-cam[8],-cam[9],-cam[10]]))*2*Math.tan(S.fov/2)/H;p=V.mad(V.mad(p,[cam[0],cam[1],cam[2]],(y0[0]-ps[0])*zz),[cam[4],cam[5],cam[6]],-(y0[1]-ps[1])*zz);
  const kur=sn=>CIZIM.dunya({Y:B[1],p,q:b?ileri(b,sn+REL/1.25):hd,cam,fov:S.fov,H,pr});let w=kur(V.len(V.sub(hd,p))/HIZ*1.05);if(!w)return null;if(b&&b.g.fn&&!b.awake){const k=YOL.kur(w,HIZ);if(k)w=kur(k.sure)||w}
  /* yan yardımı: çizgi engele az farkla değiyorsa yol o engelin yanında biraz açılır. Düz çizgiye yardım yok */
  const yn=CIZIM.yan(Y);if(cfg.engel&&Math.abs(yn)>H*.016){const n=w.length-1,X=V.norm([cam[0],0,cam[2]]),Z=[0];for(let i=1;i<=n;i++)Z.push(Z[i-1]+V.len(V.sub(w[i],w[i-1])));const E=COL.filter(o=>o.eng),vur=q=>{for(let i=1;i<=n;i++){const t=simT+REL+Z[i]/15;for(const o of E){const g=o.g,k=g.fn?SISE.yer(g,t):null,oc=k?{...o,c:k.c,rz:k.rz}:o;if(Math.abs(q[i][2]-oc.c[2])<.5&&colDist(oc,q[i])<.055)return i}}return 0};
   for(let tr=0,k=vur(w);k&&tr<2;tr++){let iyi=null;const f0=Z[k]/Z[n],g=Math.max(.10,.9/Z[n]);for(let d=.04;d<.42&&!iyi;d+=.04)for(const y of[Math.sign(yn),-Math.sign(yn)]){const q=w.map((v,i)=>{const f=Z[i]/Z[n],z=(f-f0)/g;return V.mad(v,X,y*d*Math.exp(-z*z)*sstep(0,.1,f)*(1-sstep(.86,.99,f)))}),a=vur(q);if(!a||a>k+n*.12){iyi=[q,a];break}}if(!iyi)break;[w,k]=iyi}}
  const R=YOL.kur(w,HIZ);if(!R)return null;const f=kesAci(Y),X=[cam[0],cam[1],cam[2]],U=[cam[4],cam[5],cam[6]];return{R,el:B[0],kes:V.norm(V.add(V.mul(X,-Math.sin(f)),V.mul(U,Math.cos(f)))),hd:b?ileri(b,R.sure+REL/1.25):hd}}
 function cizAt(Y,dok){if(!hazir())return false;if(state!='ready'){/* kart henüz ele gelmediyse çizim kısa süre bekletilir */bek={Y,dok,t:1.1};return true}const c=cizCoz(Y,dok);if(!c)return false;yol=c.R;yol.kes=c.kes;yol.el=c.el;target=c.hd;ANIM.guc=.6;SFX.play('kilic',{gain:.14,rate:.95,flat:1});basla_();return true}
 /* ---- çizim denetimi: bölümlerle (tower.js) aynı arayüz. Dokunuşları ui.js'deki ortak dinleyici yollar ---- */
 let pvx=0,elX=0,elK=0,hizli=false;
 const cizBit=()=>{parmak=null;ANIM.nisan(0);cb.iptal&&cb.iptal(false)};
 const CIZ={get on(){return!!cfg&&!S.saga&&!S.menu&&!!L&&!L.ended},get over(){return!L||L.ended},get paused(){return paused},get kartYer(){const m=S.hand.cardM;return project([m[12],m[13],m[14]])},get cizimde(){return parmak},
  cizBas(dok){if(!hazir()||bek)return false;parmak={Y:null,dok};ANIM.nisan(1);anBit();/* uçuş izlenirken çizime başlanırsa kamera hemen eve döner */if(state=='fly'&&fly.age>.12){state='return';tm=Math.max(tm,.85);after=0;camBlend=1;hizli=true}else if(state=='return')hizli=true;return true},
  cizKay(Y){if(!parmak)return;parmak.Y=Y;const n=Y.length;if(n>1){const m=S.hand.cardM;if(state=='ready'&&cb.iptal)cb.iptal(n>6&&project([m[12],m[13],m[14]])[1]-Y[n-1].y<HH()*.085);pvx=mix(pvx,(Y[n-1].x-Y[n-2].x)/W()/Math.max(8,Y[n-1].t-Y[n-2].t)*1000,.4)}},
  cizBirak(){if(!parmak)return false;const c=parmak;cizBit();return!!(c.Y&&c.Y.length>1)&&cizAt(c.Y,c.dok)},cizIptal(){if(parmak)cizBit()},throwAt:(x,y)=>tap(x,y),bak(dx,dy){oa=clamp(oa-dx*.36,-.17,.17);ob=clamp(ob+dy,-.35,.60)}};
 /* parmağın hızı kartı elde yatırır; kart elden çıkana kadar el, çizginin ilk parçasını izler */
 const parmakAdim=dt=>{pvx*=Math.exp(-dt*7);elX+=((parmak?clamp(pvx*.9,-1,1):0)-elX)*(1-Math.exp(-dt*14));if(!S.menu)ANIM.yan=elX};
 function elYol(dt){const H=S.hand,m=H.cardM;if(state=='windup'&&yol&&yol.el){const s=project([m[12],m[13],m[14]]),Y=yol.el;let x=Y[0][0];if(s[1]<Y[0][1]){x=Y[Y.length-1][0];for(let i=1;i<Y.length;i++)if(Y[i][1]<=s[1]){const a=Y[i-1],b=Y[i],f=a[1]==b[1]?1:clamp((a[1]-s[1])/(a[1]-b[1]),0,1);x=a[0]+(b[0]-a[0])*f;break}}
   const c=S.cam,z=Math.max(.2,V.dot(V.sub([m[12],m[13],m[14]],[c[12],c[13],c[14]]),[-c[8],-c[9],-c[10]]))*2*Math.tan(S.fov/2)/HH();elK=clamp((x-s[0])*z,-.14,.14)*sstep(.04,.17,tm)}else elK*=Math.exp(-dt*13);
  if(Math.abs(elK)<1e-4){elK=0;return}const c=S.cam;H.m=Float32Array.from(H.m);H.cardM=Float32Array.from(H.cardM);for(let j=0;j<3;j++){H.m[12+j]+=c[j]*elK;H.cardM[12+j]+=c[j]*elK}}
 /* kesme açısı: parmağın hedefe girerken gittiği doğrultu. Kart uçuşun ortasından sonra bu düzleme yatar, hedefi o çizgiden keser */
 const kesAci=Y=>{const u=Y[Y.length-1],en=HH()*.10;let a=Y[0];for(let i=Y.length-2;i>=0;i--)if(Math.hypot(u[0]-Y[i][0],u[1]-Y[i][1])>=en){a=Y[i];break}let x=u[0]-a[0],y=a[1]-u[1];if(Math.hypot(x,y)<4)return 0;if(x<0){x=-x;y=-y}return clamp(Math.atan2(y,x),-1.31,1.31)},
  kesDon=c=>{if(!c.kes||!c.rota)return;const k=c.kk=sstep(.22,.72,c.ys/c.rota.L),v=V.norm(c.v),n=V.norm(V.mad(c.kes,v,-V.dot(c.kes,v)));c.n0=V.norm(V.mix(c.nn,n,k))};
 cv.addEventListener('pointerdown',e=>{if(S.saga||!S.menu||!e.isPrimary)return;SFX.start();drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});
 let drag=null,rot=[.35,-.12],rv=.5;
 cv.addEventListener('pointermove',e=>{if(!drag)return;rot[0]+=(e.clientX-drag[0])*.011;rot[1]=clamp(rot[1]+(e.clientY-drag[1])*.007,-.9,.9);drag=[e.clientX,e.clientY];rv=0});
 for(const k of['pointerup','pointercancel'])cv.addEventListener(k,()=>drag=null);
 SFX.prep();

 function release(){
  poseHand();const m=S.hand.cardM,p=[m[12],m[13],m[14]],n0=V.norm([-.20,.95,.24]),spin=thr.don;
  const ort={n:n0,n0,spin,a:2.2,t:0,loose:false,rate:0,rest:false,from:m,age:0};
  if(yol){const y=yol;yol=null;const nn=V.norm([-.08,.97,.20]);fly={...ort,p:y.P[0].slice(),n:nn,n0:nn,spin:48,dist:y.L,v:V.mul(y.T[0],y.S[0]),rota:y,ys:0,guc:1,nn,kes:y.kes,kay:V.sub(p,y.P[0])}}
  else{/* kısa dokunuş: düz atış. Hareketli hedefte varış anındaki yere gider */if(aimB&&!bitik(aimB)&&aimX){target=ileri(aimB,V.len(V.sub(target,p))/(HIZ*.93));target=ileri(aimB,V.len(V.sub(target,p))/(HIZ*.93))}fly={...ort,p,dist:V.len(V.sub(target,p)),v:solveThrow(p,target,n0,spin,HIZ)}}
  if(fly.dist>5)SFX.play('gecis',{gain:.26,flat:1});held=false;hitPoint=null;stuckAt=false}
 S.yarim=[];const OPAK=[[1.0,.99,.95],[.88,.96,.93],[1.0,.93,.86]],yarimSil=()=>{for(const y of S.yarim)yarimFree(y);S.yarim=[]},yarimFree=y=>{R3D.free(y.mesh);if(y.boya)R3D.free(y.boya)};
 /* kart keserek geçer: kartın düzlemi hedefi iki yarıya böler. Yarılar ayrılıp düşer, sert çarpan ufalanır. Kesik boyunca ince kıymık dökülür */
 function kes(e){const b=e.b,c=e.card;if(!c)return false;const n=V.dot(c.n,qrot(b.q,[0,1,0]))<0?V.mul(c.n,-1):c.n,Y=kesIki(b,SISE.ucgen(b.h.t),V.mad(c.p,n,V.dot(V.sub(e.hit,c.p),n)),n);if(!Y)return false;
  const yon=V.norm(e.v),hz=Math.min(16,V.len(e.v)),yan=V.norm(V.cross(yon,n));
  for(const y of Y){const ust=y.s>0,g=ust?1:.30;y.mesh=R3D.mesh(y.geo,[3,3]);y.geo=null;y.b0=b;y.tint=b.tint;y.cm=b.cm;y.kr=b.T.kr;y.opak=b.cam?null:OPAK[b.h.vr%3];
   y.v=V.add(V.add(V.mul(yon,hz*(ust?.125:.030)),V.mul(n,y.s*(ust?.75:.32))),V.mul(b.v,.6));y.w=V.add(V.mul(yan,-y.s*(2.6+Math.random()*2.2)*g),V.mul(n,(1.5+Math.random()*2)*g));if(b.om&&b.om.veri){const D=kesBoya(b.om.veri,y);if(D.length)y.boya=R3D.mesh(D,[3,3,2,4,1])}pose(y);S.yarim.push(y)}
  S.kesN=n;SFX.play('kilic',{at:e.hit,cam:S.cam,gain:.55,rate:1.15});if(!calm){for(let i=-7;i<=7;i++)add({k:2,p:V.mad(e.hit,yan,i*.016),v:V.add(V.mul(yan,i*.16),V.mul(yon,.5)),c:[5,4.4,3.2],s:.020,L:.18,a:1,g:0,d:1,r:0})}
  return n}
 function breakBottle(e){
  e.b.broken=true;const o=e.b;if(o.om&&o.cam){/* kavanozun kapağı fırlar */const k={mesh:o.om,m:o.m,p:o.p.slice(),v:V.add(V.mul(e.v,.16),[rnd()*.8,1.6,rnd()*.5]),q:o.q.slice(),w:[rnd()*14,rnd()*9,rnd()*14]};kopan.push(k)}if(o.om)propKur();let list=shatter(e.b,e.hit,e.v,rng(seed++*97+13));const kn=kes(e);if(kn)list=list.filter(s=>s.ext<.013&&Math.abs(V.dot(V.sub(s.p,e.hit),kn))<.016);kirikEkle(e.b,list);hud()}
 function kirikEkle(b,list){const n=list.reduce((s,x)=>s+x.geo.length,0);if(!n)return;
  const yan=yanNear(b.com);for(const s of list)if(s.ext>.012)s.yan=yan;const g={sup:supportsNear(b.p),opak:b.cam?null:OPAK[b.h.vr%3],cm:b.cam?b.cm.map((x,i)=>i==1?0:x):null,kal:b.T.kr?1.1:.55,list,data:new Float32Array(n),n:n/6,tint:b.tint,awake:true};g.mesh=R3D.mesh(g.data,[3,3],null,true);upload(g);S.shards.push(g)}
 /* yarım parçaların fiziği: düşer, yuvarlanır; sert çarpınca kırıklara ayrılır */
 function yarimAdim(){for(const y of S.yarim){if(y.broken||!y.awake)continue;for(const e of stepBottle(y,[],H)){if(e.type=='knock')SFX.play('bottle',{at:e.at,cam:S.cam,gain:clamp(e.speed*.3,.08,.6)});
    if(e.type=='glass'){y.broken=true;const p=y.b0,b={...p,com:y.com,p:y.p};kirikEkle(b,yariKir(y,e.hit,V.mul(y.v,.5),rng(seed++*97+13)));SFX.play('glass',{at:e.hit,cam:S.cam,gain:.8,rate:p.T.mal=='porselen'?.8:1.12});for(let i=0;i<8&&!calm;i++)add({k:p.cam?5:1,p:e.hit.slice(),v:[rnd()*1.8,Math.random()*1.4,rnd()*1.8],c:p.cam?p.tint.map(x=>1+x*2.6):[.9,.87,.82],s:.010,L:.5,a:1,g:5,d:.6,w:rnd()*9})}}
   if(y.com[1]<-.6)y.broken=true;/* uzun süre sallanan parça yavaşlatılıp durdurulur */if((y.yas=(y.yas||0)+H)>2.2){y.w=V.mul(y.w,1-4*H);if(y.yas>4&&V.len(y.v)<.25&&V.len(y.w)<1.5)y.awake=false}}
  if(S.yarim.some(y=>y.broken))S.yarim=S.yarim.filter(y=>!y.broken||(yarimFree(y),false))}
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
   if(!S.menu){const fl=S.saga||S.dis?0:q.p[0]>TABLE.x0&&q.p[0]<TABLE.x1&&q.p[2]>TABLE.z0&&q.p[2]<TABLE.z1&&q.p[1]>TABLE.y-.04?TABLE.y:0;if(q.p[1]<fl+.003){q.p[1]=fl+.003;q.v=[q.v[0]*.5,0,q.v[2]*.5];q.w=0}}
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
  if(e.type=='glass'&&e.b.vur){SFX.play('metal',o(e.hit,.7,{rate:1.5}));return}
  if(e.type=='glass'){const T=e.b.T,mt=T.mal=='metal',po=T.mal=='porselen';SFX.play(mt?'metal':'glass',o(e.hit,1.5,{rate:rate*(mt?1.35:po?.70:T.kr?1.22:T.buz?.9:T.H>.3?.95:1)}));if(po)SFX.play('stone',o(e.hit,.5,{rate:1.7}));SFX.play('good',{gain:.16,rate:[.75,.84,.89,1,1.12][Math.min(4,S.bottles.filter(bitik).length)],flat:1});const moving=e.b.g.fn&&!e.b.awake,axis=qrot(e.b.q,[0,1,0]),o1=V.sub(e.hit,e.b.p),dir=e.card?V.norm([e.v[0],0,e.v[2]]):null,lat=dir?Math.abs(V.dot(V.sub(o1,V.mul(axis,V.dot(o1,axis))),V.norm(V.cross(dir,[0,1,0])))):9;
   L.got++;L.hits++;SFX.play('isabet',{gain:.22,rate:[1,1.122,1.26,1.335,1.498,1.682][Math.min(5,L.got+(L.sr||0)-1)],flat:1});cb.stat&&cb.stat('broken');award(e.zin?'chain':moving?'move':lat<.010?'bull':'hit',e.hit,e.zin?'Zincirleme':moving?'Hareketli hedef':lat<.010?'Tam isabet':'İsabet');if(L.got==2&&!e.zin)award('chain',V.add(e.hit,[0,.12,0]),'Zincirleme');if(e.card&&card.fx)burst(card.fx,e.hit,2.2);
   if(e.b.h.zn)for(const q of S.bottles)if(q!=e.b&&q.h.zn==e.b.h.zn&&!bitik(q)&&!L.zin.some(z=>z.b==q)&&!e.zin)L.zin.push({b:q,t:.11*Math.abs(q.h.zi-e.b.h.zi),d:Math.sign(q.com[0]-e.b.com[0])});
   kirIsik(e,T,mt,po)}
  else if(e.type=='graze')SFX.play('bottle',o(e.hit,.7));
  else if(e.type=='knock')SFX.play('bottle',o(e.at,clamp(e.speed*.35,.1,.8)));
  else if(e.type=='splash'){SFX.play('su',o(e.at,.9));for(let i=0;i<20;i++)add({k:2,p:e.at.slice(),v:[rnd()*2.4,1+Math.random()*1.8,rnd()*2.4],c:[.9,1.3,1.8],s:.016,L:.55,a:1,g:8,d:.4});halka_(e.at,[.7,1,1.3],1)}
  else if(e.type=='stick'){SFX.play('wood',o(e.at,1.25));emit('wood',e.at,e.n,e.speed);if(e.obj&&e.obj.plat)e.card.bag=e.obj;if(e.obj&&e.obj.board)emit('paper',e.at,e.n,e.speed);engelDe(e);
   if(e.obj&&e.obj.board){const o=e.obj,x=((e.at[0]-o.c[0])*o.cs-(e.at[2]-o.c[2])*o.sn)/.31,y=(e.at[1]-o.c[1]-.03)/.38,d=Math.hypot(x,y);if(d<.47){L.got++;L.hits++;L.bulls++;award(d<.17?'bull':'hit',e.at,d<.17?'Tam isabet':'Karanlık halka');if(L.got==2)award('chain',V.add(e.at,[0,.12,0]),'Zincirleme')}}
   if(card.fx)burst(card.fx,e.at,1.8)}
  else if(e.type=='surface'){const g=clamp(e.speed/7,.08,1);engelDe(e);
   if(e.lamp){SFX.play('lamp',o(e.at,g));e.lamp.om[0]+=e.v[0]*.12;e.lamp.om[1]+=e.v[2]*.12;emit('metal',e.at,e.n,e.speed*.6)}
   else{SFX.play(e.n[1]>.7&&e.speed<3?'land':e.mat,o(e.at,e.mat=='metal'?g*1.1:g*.8));if(e.speed>2.5)emit(e.mat,e.at,e.n,e.speed)}}
  hud();
  const mine=e.card&&e.card==fly&&state=='fly';
  if(e.type=='glass'){if(e.b.T.mal=='metal'){/* teneke kırılmaz: ezilir ve savrulur */e.b.vur=true;e.b.om=SISE.opak(e.b.h.t,e.b.h.vr,1);emit('metal',e.hit,e.n||[0,0,1],7)}else breakBottle(e);if(state=='fly'){const son=!leftB()&&L.bulls>=cfg.bulls;if(mine||!hitPoint)hitPoint=e.hit;after=0;slow=(calm||!follow)?0:son?1.25:mine?.8:.45;shake=.008;S.crom=.045}}
  else if(mine&&!hitPoint&&(e.type=='stick'||e.type=='graze')){hitPoint=e.type=='stick'?e.at:e.hit;after=0;slow=(calm||!follow)?0:.35;shake=.004;stuckAt=e.type=='stick'}
 }
 /* kırılma anı: kısa ışık, genişleyen halka, cam pırıltısı ya da porselen tozu */
 const halka_=(p,c,yat)=>hal.push({p:p.slice(),c,t:0,yat});
 function kirIsik(e,T,mt,po){const c=mt?[1,.75,.35]:po?[1,.95,.88]:e.b.tint;flas=1;flasC=c;flasP=V.add(e.hit,[0,.08,.22]);halka_(e.hit,c.map(x=>.35+x*.9));if(calm)return;const n=(S.fxq??2)>0?1:.5,yon=e.v?V.mul(e.v,.10):[0,0,0];
  if(!mt)for(let i=0;i<20*n;i++)add({k:po?1:5,p:V.add(e.hit,[rnd()*.05,rnd()*.12,rnd()*.05]),v:V.add(yon,[rnd()*2.6,Math.random()*1.7+.1,rnd()*2.2]),c:po?[.9,.87,.82]:c.map(x=>1.1+x*3.2),s:po?.005+Math.random()*.008:.008+Math.random()*.016,w:rnd()*(po?26:5),L:.45+Math.random()*.7,a:1,g:po?7:3.6,d:.7});
  for(let i=0;i<5*n;i++)add({k:0,p:e.hit.slice(),v:[rnd()*.6,Math.random()*.4,rnd()*.6],c:po?[.55,.53,.50]:mt?[.3,.28,.25]:[.42,.46,.50],s:.03+Math.random()*.05,L:.6+Math.random()*.5,a:.10,g:0,d:3,gr:.10})}
 const engelDe=e=>{if(e.obj&&e.obj.eng&&e.card==fly&&!e.card.engel){e.card.engel=1;cb.pop&&cb.pop('Engel','',project(e.at),'hurt')}};
 /* zincir dalgası, suya düşen hedef */
 function zincirAdim(dt){for(let i=L.zin.length;i--;){const z=L.zin[i];z.t-=dt;if(z.t>0)continue;L.zin.splice(i,1);if(!bitik(z.b)){for(let j=0;j<6;j++)fx('altin',z.b.com,1.2);onHit({type:'glass',b:z.b,hit:V.add(z.b.com,[-z.d*z.b.T.R*.6,.02,0]),v:[z.d*3,.6,-.5],zin:1})}}
  if(ROOM.wet)for(const b of S.bottles)if(b.awake&&!b.broken&&b.com[1]<-.3){const v=bitik(b);b.broken=true;propKur();onHit({type:'splash',at:[b.com[0],0,b.com[2]]});if(!v){L.got++;L.hits++;award('hit',[b.com[0],.1,b.com[2]],'Suya düştü')}}}
 const kopAdim=dt=>{for(const k of kopan){if(k.son)continue;k.v[1]-=9.81*dt;k.p=V.mad(k.p,k.v,dt);k.q=spinQ(k.q,k.w,dt);if(k.p[1]<-.10){k.p[1]=-.10;k.v=[k.v[0]*.5,-k.v[1]*.3,k.v[2]*.5];k.w=V.mul(k.w,.5);if(Math.abs(k.v[1])<.3){k.son=1;k.q=[0,0,0,1]}}k.m=M.basis(qrot(k.q,[1,0,0]),qrot(k.q,[0,1,0]),qrot(k.q,[0,0,1]),k.p)}};
 let stuckAt=false,sk=0,flasP=[0,0,0],yakK=0;
 let acc=0,fxA=0;const H=1/480;
 /* ---- menü sahnesi ---- */
 let mA=null,mCard=null,petT=0,izT=0;
 const SAGA=makeSaga({anim:ANIM,adim:dt=>{ANIM.adim(dt);nextG=S.time+3},S,W,H:HH,add,fx,burst,emit,aura,project:p=>project(p),mat:c=>cardMat(c),pose:()=>poseHand(),parts:dt=>stepParts(dt),clear(){parts.length=0;ANIM.sifir()},card:()=>card,
  hand(s,t,h){state=s;tm=t;held=h;if(s!='ready')ANIM.birak(s=='windup'?99:59)},petal(p,z,v,c){petal(p,z,v);const q=parts[parts.length-1];q.L=3.2;if(c)q.c=c.map(x=>x*(.7+Math.random()*.5))}});
 const EK={calm,cikis,izd,anim:ANIM,anBit:()=>anBit(),halo:()=>haloCiz(),hareket:(i)=>hareket(i),iz:(p,v,z,s)=>S.iz?(IZCIZ(S.iz,add,p,v,z,s),1):0,S,W,H:HH,add,fx,burst,emit,aura,project:p=>project(p),mat:c=>cardMat(c),pose:()=>poseHand(),parts:dt=>stepParts(dt),clear(){parts.length=0;ANIM.sifir()},card:()=>card,
  hand(s,t,h){state=s;tm=t;held=h;if(s!='ready')ANIM.birak(s=='windup'?99:59)},gest:dt=>gesture(dt),petal(p,z,v,c){petal(p,z,v);const q=parts[parts.length-1];q.L=3.2;if(c)q.c=c.map(x=>x*(.7+Math.random()*.5))}};
 const TOWER=makeTower(EK),DUELLO=makeDuello(EK);let MOD=SAGA;
 function menu(view,o={}){leave();if(S.yalniz){S.yalniz=false;equip({suit:S.suit.id})}S.halo=[];S.menu={view,dim:view=='home'?1:.34,ac:[0,0,0],acP:[.3,.5]};if(o.keep!==true)parts.length=0;if(S.menu.view!='home'&&S.menu.view!='har')anDur();S.flats=[];mA=null;mCard=null;state='ready';tm=0;held=true;fly=null;old.length=0;S.ghosts=[];ANIM.sifir();nextG=S.time+2;rv=.5;rot=[.35,-.12];
  S.hand.mirror=true;S.hand.key=V.norm([-.30,.62,.66]);S.grade=[1,1,1];S.kc=[1.9,2.05,2.6];S.amb=[.62,.66,.95];layout();
  if(view=='home'&&!calm)for(let i=0;i<14;i++){const q=menuPlace(Math.random()*941,Math.random()*1672);petal([q.x,q.y+q.wd*.2,-q.d*(.6+Math.random()*.8)],1,[.02,-.03,0]);parts[parts.length-1].l=Math.random()*2}}
 /* 3D sandık sahnesi: js/sandik.js */
 const SND=makeSandik({S,add,fx,burst,calm:()=>calm,parla:(r,s)=>cb.parla&&cb.parla(r,s),yer:()=>menuPlace(470,1672-941/(W()/HH())*(1-mix(.40,.31,clamp((W()/HH()-.47)/.10,0,1))))});
 const sandik=(tur,ac)=>SND.kur(tur,ac),sandikCiz=dt=>SND.ciz(dt);
 function haloCiz(){const P=WORLDS.props(),cm=S.menu?I4:camHome();const L=(S.halo||[]).filter(h=>h.r>.005).map(h=>({mesh:P.halka,m:(()=>{const q=M.mul(cm,h.dik?M.axis([1,0,0],1.5708):M.axis([1,0,0],.42));return M.basis(V.mul([q[0],q[1],q[2]],h.r),V.mul([q[4],q[5],q[6]],h.r),V.mul([q[8],q[9],q[10]],h.r),h.p)})(),c:[...h.c,1]}));if(S.menu)S.flats=S.yalniz&&S.isikEk?S.isikEk.concat(L):L;else S.flats=S.flats.concat(L)}
 function preview(k){if(!S.menu)return;if(k=='throw'&&!mA){mA='t';tm=0;state='windup';SFX.play('throw',{gain:.6})}
  if(k=='fly'&&!mCard){mCard={t:0,k:'fly'};SFX.play('throw',{gain:.6})}
  if(k=='hit'){burst(card.fx||'altin',[0,menuPlace(0,470).y,-menuPlace(0,470).d*.95],.9);SFX.play('glass',{gain:.6});SFX.play('wood',{gain:.4})}}
 function updateMenu(dt){
  S.cam=I4;S.light.i=0;const v=S.menu.view,ac=S.suit.fx?S.suit.a:[.25,.22,.3];S.menu.ac=v=='home'?ac.map(x=>x*.035):[0,0,0];S.rim=ac.map(x=>x*.42);S.cards=[];S.ghosts=[];S.yalniz=v=='sandik';S.hand.show=v!='card'&&v!='none'&&v!='izle';if(v=='hand'||v=='bilek'||v=='parmak'){if(!drag&&rv)rot[0]=.35+Math.sin(S.time*.8)*.45;layoutEl()}anAdim(dt);
  if(mA){if(state=='windup'&&tm>=REL){state='fly';held=false;const c=S.hand.cardM;mCard={t:0,k:'out',m:c,p:[c[12],c[13],c[14]]}}else if(state=='fly'&&tm>.95){state='draw';tm=0;held=true;SFX.play('slide',{gain:.2})}else if(state=='draw'&&tm>DRAWT){state='ready';tm=0;mA=null}}
  gesture(dt);
  if(S.yalniz)sandikCiz(dt);else if(S.hand.show){poseHand();if(held&&v!='hand'&&v!='bilek'&&v!='parmak')S.cards.push({m:S.hand.cardM,held:true,bend:AN?.06:.25});aura(dt,v=='home'||v=='har'?55:45,.8);
   if(held&&card.fx&&!AN&&(v=='home'||v=='har')&&!calm&&Math.random()<dt*34){const c=S.hand.cardM,e=Math.random()*4|0,t=rnd()*2,x=e<2?(e?1:-1):t,y=e<2?t:(e==2?1:-1);fx(card.fx,M.pt(c,[x*CARD.w/2,y*CARD.h/2,0]),.8)}}
  if(v=='card'){ /* büyük kart: parmakla çevrilir */
   if(!drag&&rv)rot[0]+=dt*rv;const q=menuPlace(470,S.menu.cf?1672-941/(W()/HH())*(1-S.menu.cf):455),z=S.menu.cz||1.62;let m=M.mul(M.tr([0,q.y,-q.d]),M.mul(M.axis([1,0,0],-rot[1]),M.mul(M.axis([0,1,0],rot[0]),M.scale(z))));
   if(mCard){const t=mCard.t+=dt,k=t/1.25;if(k>=1)mCard=null;else{const u=sstep(0,1,k<.5?k*2:2-k*2),p=[Math.sin(k*6.28)*.10*u,q.y+.05*u,-q.d-.9*u];m=M.mul(M.tr(p),M.mul(M.axis([1,0,0],-1.05*u-rot[1]*(1-u)),M.mul(M.axis([0,0,1],k*44*Math.min(1,u*2)),M.mul(M.axis([0,1,0],rot[0]*(1-u)),M.scale(z)))));if(card.fx)for(let i=0;i<3;i++)fx(card.fx,p,1.8)}}
   S.cards.push({m,held:true,bend:.08});if(card.fx&&!calm&&Math.random()<dt*40){const e=Math.random()*4|0,t=rnd()*2,x=e<2?(e?1:-1):t,y=e<2?t:(e==2?1:-1);fx(card.fx,M.pt(m,[x*CARD.w/2,y*CARD.h/2,0]),1.1)}}
  else if(v=='izle'){ /* iz önizlemesi: kart sekiz çizerek uçar */izT+=dt;const q=menuPlace(470,1672-941/(W()/HH())*(1-.34)),f=t=>[Math.sin(t*1.5)*.105,q.y+Math.sin(t*3)*.040,-q.d-.10+Math.cos(t*1.5)*.10],p=f(izT),v0=V.mul(V.sub(p,f(izT-.016)),62);S.cards.push({m:M.mul(M.tr(p),M.mul(M.axis([1,0,0],-.95),M.axis([0,0,1],izT*30))),held:true,bend:.08});for(let i=1;i<4;i++)S.ghosts.push({m:M.mul(M.tr(p),M.mul(M.axis([1,0,0],-.95),M.axis([0,0,1],izT*30-i*.12))),a:.22});if(!calm)for(let i=0;i<2;i++)if(S.iz)IZCIZ(S.iz,add,f(izT-i*.008),V.mul(v0,1),1.15,izT);else if(card.fx)fx(card.fx,p,1.1);else if(Math.random()<.3)fx('altin',p,.6)}
  else if(mCard){const t=mCard.t+=dt;if(t>1.1)mCard=null;else{const p=V.add(mCard.p,[t*.16,t*.13-t*t*.05,-t*1.7]),y=M.axis([1,0,0],-.9);S.cards.push({m:M.mul(M.tr(p),M.mul(y,M.axis([0,0,1],t*42))),held:true,bend:.1});for(let i=0;i<5;i++)S.ghosts.push({m:M.mul(M.tr(p),M.mul(y,M.axis([0,0,1],t*42-i*.08))),a:.2});if(card.fx)for(let i=0;i<2;i++)fx(card.fx,p,1.2)}}
  if(v=='home'&&!calm&&(petT+=dt)>.22){petT=0;const q=menuPlace(Math.random()*1100-160,-60-Math.random()*200),d=q.d*(.55+Math.random()*.9);petal([q.x*d/q.d,(HH()/W()*q.wd/2+.01)*d/q.d,-d],1,[.03+Math.random()*.03,-.05,0]);parts[parts.length-1].L=5+Math.random()*3}
  haloCiz();stepParts(dt);SFX.frame(1,0,0,0)}
 function update(dt){
  if(S.saga){MOD.update(dt);return}S.time+=dt;if(S.menu){tm+=dt;updateMenu(dt);return}
  if(paused||!cfg)return;tm+=dt*(state=='draw'?1.22:1.25);parmakAdim(dt);if(parmak&&L.cards<=0)cizBit();
  if(cfg.time&&!L.ended&&state!='done'){const a=Math.ceil(L.time);L.time=Math.max(0,L.time-dt);if(Math.ceil(L.time)!=a)hud()}
  if(state=='windup'&&tm>=REL){release();state='fly'}
  /* zaman ölçeği: uçuş yavaş, isabet anı çok yavaş */
  let ts=1;if(state=='fly'&&fly){if(slow>0){slow-=dt;ts=mix(.07,.5,sstep(.75,0,slow))}else if(!fly.loose)ts=mix(1,clamp(.30+fly.dist*.045,.42,.8),sstep(0,.12,fly.age))}
  acc+=dt*ts;let n=0;
  while(acc>=H&&n++<60){acc-=H;
   if(fly)kesDon(fly);for(const c of fly?[...old,fly]:old)if(!c.rest)for(const e of stepCard(c,S.bottles,H))onHit(e);
   for(const b of S.bottles)if(b.awake&&!b.broken)for(const e of stepBottle(b,S.bottles,H))onHit(e);
   if(S.yarim.length)yarimAdim();if(L.zin.length||ROOM.wet)zincirAdim(H);if(kopan.length)kopAdim(H);
   if(++sk%4==0)for(const g of S.shards)if(g.awake)for(const s of g.list){const k=stepShard(s,H*4,g.sup);if(k)SFX.play('tink',{at:s.p,cam:S.cam,gain:clamp(k*.16*Math.min(1,s.ext/.014),.02,.4),rate:mix(.72,1,sstep(.05,.6,ts))})}
   if(!S.dis)stepLamps(H);stepPlats(H)}
  matPlats();
  tsNow=ts;stepParts(dt*ts);gesture(dt);if(!S.dis)poseLamps();else{S.light.i=0;S.light.on=0}
  S.crom*=Math.exp(-dt*5);/* çarpma ışığı: dördüncü ışık kaynağı */{const E=S.env;flas*=Math.exp(-dt*ts*9);if(flas<.01)flas=0;E.pl.set([...flasP,flas*1.6],12);E.pc.set(flasC,9)}
  S.flats=[];const HL=WORLDS.props().halka;for(let i=hal.length;i--;){const h=hal[i];h.t+=dt*Math.max(ts,.25);if(h.t>.42){hal.splice(i,1);continue}const u=h.t/.42,q=.05+.42*sstep(0,1,u),Q=h.yat?M.scale(q):M.mul(M.axis([1,0,0],1.5708),M.scale(q));Q[12]=h.p[0];Q[13]=h.p[1]+(h.yat?.02:0);Q[14]=h.p[2];S.flats.push({mesh:HL,m:Q,c:[...h.c,.34*(1-u)*(1-u)]})}
  if(bek&&((bek.t-=dt)<0||state=='ready')){const z=bek;bek=null;if(z.t>0)cizAt(z.Y,z.dok)}
  for(const g of S.shards)if(g.awake){upload(g);if(g.list.every(s=>s.sleep))g.awake=false}
  if(state=='fly'){fly.age+=dt;if(fly.loose&&slow<=0)after+=dt;
   if((after>(hitPoint?1.15:.9)&&!L.zin.length&&!S.bottles.some(b=>b.awake&&!bitik(b)&&fly.age<5))||fly.rest||fly.age>6){state='return';tm=Math.max(tm,.85);after=0;camBlend=1;/* ıska sönük bir sesle söylenir, art arda isabet sayılır */if(L.got)L.sr=(L.sr||0)+1;else{L.sr=0;SFX.play('iska',{gain:.40,flat:1})}}}
  else if(state=='return'){camBlend=Math.max(0,camBlend-dt/(hizli?.14:.55));if(camBlend<=0){hizli=false;old.push(fly);if(old.length>8)old.shift();fly=null;state='draw';tm=0;held=true;SFX.play('slide',{gain:.28})}}
  else if(state=='draw'&&tm>DRAWT){tm=0;state='ready';if(!L.got)L.miss++;
   if(cfg.duel){L.left[L.turn]--;if(!leftB()){fillBottles();stepPlats(0);S.shards.forEach(s=>R3D.free(s.mesh));S.shards=[]}
    L.turn^=1;if(L.left[0]+L.left[1]<=0)finish(true);else{say((L.turn?'Mavi':'Kırmızı')+' oyuncunun sırası');cb.turn&&cb.turn(L.turn)}}
   else if(!leftB()&&L.bulls>=cfg.bulls)finish(true);
   else if(L.cards<=0||cfg.time&&L.time<=0)finish(false);
   else say(L.got?(!leftB()?'Şimdi hedef tahtasının karanlık halkasına':''):stuckAt?'Kart saplandı, hedefi ıskaladın':S.bottles.some(b=>!bitik(b)&&qrot(b.q,[0,1,0])[1]<.5)?'Devrilen şişeyi de kır':'Iskaladın');
   hud()}
  if(state=='ready'&&cfg.time&&L.time<=0&&!L.ended)finish(false);
  const cp=S.cam||[],sd=fly&&S.cam?V.len(V.sub(fly.p,[cp[12],cp[13],cp[14]])):9;SFX.frame(ts,fly&&!fly.rest&&!fly.stuck&&state=='fly'?fly.spin:0,1/(1+sd*1.2),S.light.on);
  /* kamera */
  {/* takipte görüş açısı normale açılır, dönüşte bölümün açısına iner */const h=state=='fly'&&!calm&&follow?sstep(.05,.45,fly.age):state=='return'?sstep(0,1,camBlend):0;S.fov=mix(siseAci(),.80,h)}const home=camHome();
  if(state=='fly'&&!calm&&follow){
   const f=V.norm([fly.v[0],0,fly.v[2]]),k=sstep(0,.32,fly.age);let wantP,wantL;
   if(!fly.loose){ /* kartın arkasından yayla takip; uzun atışta biraz geri çekilir */
    const back=.40+Math.min(.16,fly.dist*.015);wantP=clear(V.add(V.mad(fly.p,f,-back),[.05,.15,0]));wantL=V.mad(fly.p,f,.6);camPos=V.mix(goz(),wantP,k);camLook=V.mix(LOOK,wantL,k)}
   else{ /* isabet kamerası: çarpma noktasının önünde, duvardan uzak yanda */
    const a=hitPoint||fly.p,sd=a[0]>1.2?-1:1,r=1-Math.exp(-dt*(hitPoint?2.4:6)),far=stuckAt?.42:.62;
    wantP=V.add(a,[.16*sd,.13,far]);
    if(!hitPoint){const h=V.sub(goz(),a),l=V.len(h);wantP=V.add(a,V.mul(h,Math.min(1,1.15/l)));wantP[1]=Math.max(wantP[1],a[1]+.45)} /* sekmede kartı oyuncu tarafından izle */
wantP[1]=Math.max(wantP[1],.35);camPos=clear(V.mix(camPos,clear(wantP),r));camLook=V.mix(camLook,V.add(a,[0,hitPoint&&!stuckAt?-.05:0,0]),r)}
   shake*=Math.exp(-dt*7);const u=S.time*70;camPos=V.add(camPos,[Math.sin(u)*shake*.3,Math.cos(u*1.3)*shake*.3,0]);
   S.cam=M.look(camPos,camLook)}
  else if(state=='return'&&!calm&&follow){const k=sstep(0,1,camBlend);S.cam=M.look(V.mix([home[12],home[13],home[14]],camPos,k),V.mix(LOOK,camLook,k))}
  else S.cam=home;
  S.rim=S.suit.a.map(x=>x*.10);poseHand();elYol(dt);aura(dt*ts,state=='ready'?26:14,.85);
  if(fly&&(card.fx||S.iz)&&state=='fly'&&!fly.rest&&!fly.stuck&&!calm){fxA+=dt*ts*150;while(fxA>1){fxA-=S.iz?2.4:1;S.iz?IZCIZ(S.iz,add,fly.p,fly.v,.9,fly.age):fx(card.fx,fly.p,1.1,V.mul(fly.v,.10))}}
  S.hand.show=!(state=='return'||state=='fly'&&tm>.8);
  if(fly&&fly.kay){const k=Math.exp(-fly.age*14);fly.gp=k>.02?V.mul(fly.kay,k):null}
  S.cards=old.map(c=>({m:cardMat(c),bend:c.stuck?c.buzz||0:.2}));S.ghosts=[];
  if(held)S.cards.push({m:S.hand.cardM,held:true,bend:.35});
  if(fly){let m=cardMat(fly);if(fly.gp&&fly.age<.4)for(let i=0;i<3;i++)m[12+i]+=fly.gp[i];const k=sstep(0,.10,fly.age);if(k<1){ /* parmaktan uçuşa yumuşak geçiş */const a=fly.from,x=V.norm(V.mix([a[0],a[1],a[2]],[m[0],m[1],m[2]],k)),z=V.norm(V.mix([a[8],a[9],a[10]],[m[8],m[9],m[10]],k)),y=V.norm(V.cross(z,x));m=M.basis(V.cross(y,z),y,z,[m[12],m[13],m[14]])}S.cards.push({m,bend:fly.stuck?fly.buzz||0:fly.loose?.5:.15});
   if(k>=1&&!fly.stuck&&!fly.rest){const sw=clamp(fly.spin*ts*.011,0,.42);if(sw>.03)for(let i=1;i<=5;i++){const g={...fly,a:fly.a-sw*i/5};S.ghosts.push({m:cardMat(g),a:.34*(1-i/6.5)})}}}
 }
 const cardMat=c=>{const[x,y,z]=cardAxes(c);return M.basis(x,y,z,c.p)};
 layout();addEventListener('resize',layout);if(self.ResizeObserver)new ResizeObserver(layout).observe(cv);
 /* döngü ve otomatik çözünürlük */
 let last=0,avg=16,cnt=0,manual=false,oto=false,iyi=0,cik=0;
 function loop(t){if(manual)return;/* pil tasarrufu: saniyede otuz kare */if(S.pil&&t-last<30){requestAnimationFrame(loop);return}/* yazı ekranlarının arkasında ve duraklatınca saniyede yaklaşık on kare yeter: telefon ısınmaz */const sey=S.menu&&S.menu.view=='none'||S.saga&&MOD&&MOD.paused;if(sey&&t-last<95){requestAnimationFrame(loop);return}const ms=Math.min(100,t-last);last=t;if(!hidden&&!(S.menu&&S.menu.view=='home')){/* ana ekran çizim üstünde: 3B sahne orada boşuna çizilmez */canli(t);update(sey?Math.min(.1,ms/1000):Math.min(.05,ms/1000));ciz();if(!sey){
  avg=mix(avg,ms,.05);if(++cnt>(ms>=100?12:70)){const ust=S.pil?46:quality==2?24:36;if(avg>ust){/* yavaş telefonda önce yansıma, sonra ek efektler, en son çözünürlük düşer */if(S.fxq>0)S.fxq--;else if(scale>.5){scale=Math.max(.5,scale*.85);layout()}cnt=0;avg=16;iyi=-600}
   /* otomatik ayarda uzun süre akıcı giderse kalite bir basamak geri yükselir; en çok iki deneme */else if(oto&&avg<18.5){if(++iyi>900&&cik<2&&(scale<1||S.fxq<quality)){cik++;iyi=0;cnt=0;if(scale<1){scale=Math.min(1,scale/.85);layout()}else S.fxq++}}else iyi=Math.max(iyi-2,-600)}}}requestAnimationFrame(loop)}
 /* ilk açılışta kısa ölçüm: aynı kare birkaç kez çizilir, süresi kaliteyi seçer */
 function otoSec(){oto=true;iyi=cik=0;quality=2;scale=1;S.fxq=2;layout();const px=new Uint8Array(4),R=[];try{for(let i=0;i<5;i++){const a=performance.now();update(.016);ciz();gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);R.push(performance.now()-a);if(R[i]>160&&i)break}}catch(e){}const m=R.slice(1).sort((a,b)=>a-b)[(R.length-1)>>1]||16,az=navigator.deviceMemory&&navigator.deviceMemory<3||(navigator.hardwareConcurrency||8)<4;
  quality=m>42?0:m>19||az?1:2;S.fxq=quality;layout();return{ms:m,quality}}
 const ciz=()=>{if(!S.cam)return;const c=S.cards;const p0=S.props;if(S.kutuM&&S.hand.show){if(!kutuMesh){const Q=WORLDS.kit(5),c=[.62,.24,.14],g=[1.5,1.0,.36];Q.box([0,0,-.0062],[.0365,.0275,.0011],2,.05,c);for(const s of[-1,1]){Q.box([s*.0358,0,-.0005],[.0011,.0275,.0066],2,.05,c);Q.box([s*.0362,0,.0062],[.0013,.0278,.0011],3,.05,g,{ao:1.2});Q.box([s*.0365,.0265,-.0005],[.0014,.0016,.0070],3,.05,g,{ao:1.2});Q.box([s*.0365,-.0265,-.0005],[.0014,.0016,.0070],3,.05,g,{ao:1.2})}Q.box([0,-.0275,-.0005],[.0365,.0012,.0068],2,.05,c);Q.box([0,-.0278,.0062],[.0370,.0014,.0011],3,.05,g,{ao:1.2});kutuMesh=Q.take().m}S.props=[...p0,{mesh:kutuMesh,m:S.kutuM,ns:1,glow:0}]}const ek=[...(S.hand.show?S.ekstra:[]),...(S.deste||[])];if(ek.length)S.cards=c.concat(ek);R3D.render(S);S.cards=c;S.props=p0};
 let hidden=false;
 /* çok noktayı aynı karede izdüşürmek için: matris ve ekran boyu bir kez okunur */
 function izd(){const w=W(),h=HH(),v=M.mul(M.persp(S.fov,w/h,.05,64),M.inv(S.cam));return p=>{const x=v[0]*p[0]+v[4]*p[1]+v[8]*p[2]+v[12],y=v[1]*p[0]+v[5]*p[1]+v[9]*p[2]+v[13],q=v[3]*p[0]+v[7]*p[1]+v[11]*p[2]+v[15];return[(x/q+1)/2*w,(1-y/q)/2*h]}}
 function project(p){const v=M.mul(M.persp(S.fov,W()/HH(),.05,64),M.inv(S.cam)),q=[0,1,3].map(i=>v[i]*p[0]+v[4+i]*p[1]+v[8+i]*p[2]+v[12+i]);return[(q[0]/q[2]+1)/2*W(),(1-q[1]/q[2])/2*HH()]}
 return{sandik,sandikVur:r=>SND.odul(r),sandikGec:()=>SND.git(),get sandikT(){return SND.T},hareket,anDur,get AN(){return AN},ANIM,fotoKart:()=>S.ekstra,canli,S,SAGA,TOWER,DUELLO,duello(u,o){anDur();siseBit();S.yalniz=false;paused=true;cfg=null;if(S.saga)leave();MOD=DUELLO;S.saga=true;S.kule=1;S.mir=false;layout();DUELLO.start(u,o||{});layout()},kule(n,u,o){anDur();siseBit();S.yalniz=false;paused=true;cfg=null;if(S.saga&&MOD==SAGA)leave();MOD=TOWER;S.saga=true;S.kule=o&&o.bak?2:1;S.mir=S.kule==2;layout();TOWER.start(n,u,o||{});layout()},story(n,cp,u,lv){anDur();siseBit();S.yalniz=false;paused=true;cfg=null;if(S.saga&&MOD!=SAGA)leave();MOD=SAGA;SAGA.setCard(lv);S.saga=true;layout();SAGA.start(n,cp,u);layout()},leave,update,tap,layout,equip,play,menu,preview,project,run(){requestAnimationFrame(t=>{last=t;loop(t)})},render:()=>ciz(),stop(){manual=true},on(o){cb={...cb,...o}},
  pause(v){paused=v},hide(v){hidden=v},retry(){reset();paused=false;update(0)},opt(o){if(o.pil!=null)S.pil=!!o.pil;if(o.follow!=null){follow=o.follow;S.izle=follow}if(o.q!=null){oto=false;quality=o.q;scale=1;S.fxq=o.q;layout()}},oto:otoSec,get kalite(){return quality},
  get cfg(){return cfg},cizAt,pick,CIZ,get simT(){return simT},get state(){return{state,shots,broken:S.bottles.filter(bitik).length,fly,scale,avg,L,parts:parts.length}}};
})();
