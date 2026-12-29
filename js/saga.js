/* ---------- HİKÂYE MOTORU: birinci şahıs, gerçek zamanlı kart savaşı. Diğer modlardan bağımsızdır ---------- */
/* kartın savaş yeteneği (enerji ister) */
const SKILL={null:['Keskin Vuruş','Hasar iki katına çıkar'],ates:['Alev','Düşmanı 5 saniye yakar'],buz:['Don','Düşmanı dondurur'],simsek:['Şimşek','Sersemletir ve yakındakilere sıçrar'],golge:['Hayalet','Savunmayı deler, canını yeniler'],altin:['Yelpaze','Üç kart birden fırlatır'],neon:['Patlama','Çevredeki herkesi vurur'],sakura:['Çiçek Yağmuru','Canını yeniler, düşmanları yavaşlatır']};
function makeSaga(E){
 const S=E.S,H=1/480,EYE=1.56,rnd=()=>Math.random()-.5,I=M.tr([0,0,0]);
 let fovC=0,on=false,Wd=null,ch=null,no=0,pl=null,foes=[],prj=[],cards=[],ints=[],props=[],waves=[],marks=[],timers=[],cine=null,obj=null,ui={},T=0,tut='',G=null,over=false,paused=false,cp=0,st={},dyn=[],flAcc=0,navG=null,navC={},noise=[],inp={mx:0,my:0},keys={},shake=0,hidden=false,cam=I,slowT=0,agir=0,dur=0,kesik=[],don=null,trM=null,trA=null,deck=[],lvl=1,camC=null,stat={hit:0,thr:0,kill:0,t:0},say=null;
 const P=()=>WORLDS.props(),yawTo=(a,b)=>Math.atan2(b[0]-a[0],b[2]-a[2]),fwd=y=>[-Math.sin(y),0,-Math.cos(y)],wrap=a=>{while(a>Math.PI)a-=6.28319;while(a<-Math.PI)a+=6.28319;return a},d2=(a,b)=>Math.hypot(a[0]-b[0],a[2]-b[2]);
 const sfx=(k,at,g=1,r=1)=>SFX.play(k,{at:at||undefined,cam,gain:g,rate:r,flat:r!=1});
 /* ---- geometri: ışın, çarpışma, yol bulma ---- */
 function rayCol(o,a,d){ /* a+d*t, engelle ilk kesişim */
  const x=a[0]-o.c[0],y=a[1]-o.c[1],z=a[2]-o.c[2];
  if(o.r){const A=d[0]*d[0]+d[2]*d[2],B=x*d[0]+z*d[2],C=x*x+z*z-o.r*o.r,D=B*B-A*C;if(D<0||A<1e-9)return 1e9;const t=(-B-Math.sqrt(D))/A;return t>0&&Math.abs(y+d[1]*t)<o.hy?t:1e9}
  const p=[x*o.cs-z*o.sn,y,x*o.sn+z*o.cs],q=[d[0]*o.cs-d[2]*o.sn,d[1],d[0]*o.sn+d[2]*o.cs];let t0=0,t1=1e9;for(let i=0;i<3;i++){if(Math.abs(q[i])<1e-9){if(Math.abs(p[i])>o.h[i])return 1e9;continue}let a=(-o.h[i]-p[i])/q[i],b=(o.h[i]-p[i])/q[i];if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1)return 1e9}return t0}
 const cast=(a,d,mx=60)=>{let t=mx;for(const o of COL){if(o.inv)continue;const k=rayCol(o,a,d);if(k<t)t=k}if(d[1]<0)t=Math.min(t,-a[1]/d[1]);return t};
 const los=(a,b)=>{const d=V.sub(b,a),l=V.len(d);return cast(a,V.mul(d,1/l),l)>=l-.05};
 function push(p,r,tall=1){for(let k=0;k<3;k++)for(const o of COL){if(Math.abs(o.c[0]-p[0])>o.R+r||Math.abs(o.c[2]-p[2])>o.R+r)continue;for(const y of tall?[.35,1.2]:[.35]){const q=[p[0],y,p[2]],d=colDist(o,q);if(d<r){const n=colNormal(o,q),l=Math.hypot(n[0],n[2]);if(l<.2)continue;p[0]+=n[0]/l*(r-d);p[2]+=n[2]/l*(r-d)}}}return p}
 const GX=-14,GZ=-39,GS=.4,GW=70,GH=136;
 function nav(){if(navG)return navG;navG=new Uint8Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const p=[GX+(i+.5)*GS,.5,GZ+(j+.5)*GS];for(const o of COL){if(Math.abs(o.c[0]-p[0])>o.R+.3||Math.abs(o.c[2]-p[2])>o.R+.3)continue;if(colDist(o,p)<.30||colDist(o,[p[0],1.2,p[2]])<.30){navG[j*GW+i]=1;break}}}navC={};return navG}
 const cell=p=>[clamp((p[0]-GX)/GS|0,0,GW-1),clamp((p[2]-GZ)/GS|0,0,GH-1)];
 function field(to){const g=nav(),[a,b]=cell(to),key=a+','+b;if(navC[key])return navC[key];const D=new Int16Array(GW*GH).fill(-1),Q=[b*GW+a];D[Q[0]]=0;for(let h=0;h<Q.length;h++){const c=Q[h],x=c%GW,y=c/GW|0;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+i,v=y+j;if(u<0||v<0||u>=GW||v>=GH)continue;const k=v*GW+u;if(D[k]<0&&!g[k]){D[k]=D[c]+1;Q.push(k)}}}if(Object.keys(navC).length>24)navC={};return navC[key]=D}
 /* hedefe giden yönde bir sonraki nokta */
 function route(p,to){const d=V.sub(to,p);d[1]=0;const l=V.len(d),n=V.mul([-d[2],0,d[0]],.30/(l||1)),gor=q=>los([p[0],.5,p[2]],[q[0],.5,q[2]])&&[1,-1].every(s=>los([p[0]+n[0]*s,.5,p[2]+n[2]*s],[q[0]+n[0]*s,.5,q[2]+n[2]*s]));if(l<.5||gor(to))return to;const D=field(to);let[a,b]=cell(p),best=null;for(let k=0;k<9;k++){let m=null;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const u=a+i,v=b+j;if(u<0||v<0||u>=GW||v>=GH)continue;const q=D[v*GW+u];if(q<0||(i&&j&&(navG[b*GW+u]||navG[v*GW+a])))continue;if(!m||q<m[0])m=[q,u,v]}if(!m)break;a=m[1];b=m[2];const q=[GX+(a+.5)*GS,0,GZ+(b+.5)*GS];if(k>1&&!gor(q))break;best=q}return best||to}

 /* ---- oyuncu ---- */
 const newPl=()=>({p:[...Wd.spots.spawn.slice(0,1),0,Wd.spots.spawn[1]],yaw:Wd.spots.spawn[2]||0,pitch:-.04,h:1.58,hp:100,max:100,en:60,cr:false,dash:0,cd:0,inv:0,bob:0,st:'ready',tm:0,armed:false,q:null,sp:0,seen:0,hurtA:0});
 /* yenildikçe aynı kayıt noktasında alınan hasar %8 azalır, en çok %40 */
 let yd=0,ydK='';
 function hurt(d,from,w=1){if(!on||over||cine||pl.inv>0)return false;d*=1-yd;pl.hp-=d;pl.inv=.55;shake=.05*w;sfx('can',null,1);ui.hurt&&ui.hurt(from?wrap(yawTo(pl.p,from)-Math.PI-pl.yaw):0);if(pl.hp<=0){pl.hp=0;end(false)}return true}
 function dash(){if(!on||cine||pl.cd>0||over)return;const m=dir();pl.dv=V.len(m)>.1?V.norm(m):V.mul(fwd(pl.yaw),-1);pl.dash=.24;pl.cd=.85;pl.inv=Math.max(pl.inv,.36);sfx('throw',null,.35,.7);st.dashed=1;noise.push({p:pl.p.slice(),r:6})}
 const dir=()=>{let x=inp.mx+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),y=inp.my+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}const f=fwd(pl.yaw);return[f[0]*y-f[2]*x,0,f[2]*y+f[0]*x]};
 function move(dt){
  const m=dir();let v=V.mul(m,pl.cr?1.35:2.9);pl.cd-=dt;pl.inv-=dt;if(pl.dash>0){pl.dash-=dt;v=V.mul(pl.dv,8.2)}
  const o=pl.p.slice();pl.p=V.mad(pl.p,v,dt);push(pl.p,.27);for(const f of foes)if(!f.dead&&d2(f.p,pl.p)<.55*f.s){const n=V.norm(V.sub(pl.p,f.p));n[1]=0;pl.p=V.mad(f.p,n,.55*f.s)}
  if(Wd.rad&&Math.hypot(pl.p[0]-Wd.center[0],pl.p[2]-Wd.center[1])>Wd.rad&&pl.p[2]<Wd.center[1]+Wd.rad-.8){const n=V.norm([pl.p[0]-Wd.center[0],0,pl.p[2]-Wd.center[1]]);pl.p=[Wd.center[0]+n[0]*Wd.rad,0,Wd.center[1]+n[2]*Wd.rad]}
  pl.v=V.mul(V.sub(pl.p,o),1/Math.max(dt,1e-4));pl.sp=mix(pl.sp,V.len(pl.v),Math.min(1,dt*10));const b0=pl.bob;pl.bob+=pl.sp*dt*2.3;if(Math.floor(b0/Math.PI)!=Math.floor(pl.bob/Math.PI)&&pl.sp>.5){sfx(Wd.inside(pl.p[0],pl.p[2])||Wd.floor(pl.p[0],pl.p[2])>.03||Wd.woody?'adimT':'adim',null,pl.cr?.10:.30,.92+Math.random()*.16);if(!pl.cr)noise.push({p:pl.p.slice(),r:3.6})}
  pl.h=mix(pl.h??EYE,(pl.cr?.98:EYE)+Wd.floor(pl.p[0],pl.p[2]),Math.min(1,dt*9));pl.hid=pl.cr&&Wd.grass.some(([x,z,r])=>Math.hypot(pl.p[0]-x,pl.p[2]-z)<r+.1);
  pl.en=Math.min(100,pl.en+dt*(st.enR||5));pl.hurtA=Math.max(0,pl.hurtA-dt)}
 const view=()=>{shake*=.90;const b=Math.min(1,pl.sp/2.9),e=[pl.p[0]+Math.cos(pl.yaw)*Math.sin(pl.bob)*.020*b+rnd()*shake,pl.h+Math.abs(Math.sin(pl.bob))*.030*b+Math.sin(T*1.4)*.004+rnd()*shake,pl.p[2]-Math.sin(pl.yaw)*Math.sin(pl.bob)*.020*b];return M.mul(M.mul(M.tr(e),M.axis([0,1,0],pl.yaw)),M.axis([1,0,0],pl.pitch+Math.sin(T*1.1)*.002))};
 /* ---- kart atışı ---- */
 function throwAt(sx,sy){
  if(!on||cine||over||paused)return false;if(pl.st!='ready'){pl.q=[sx,sy,.32];return false}
  const w=E.W(),h=E.H(),t=Math.tan(S.fov/2),nx=(sx/w*2-1)*t*w/h,ny=(1-sy/h*2)*t,o=[cam[12],cam[13],cam[14]],d=V.norm(M.dir(cam,[nx,ny,-1]));let b=null;
  for(const f of foes){if(f.dead||!f.r.head)continue;for(const[p,r,hd]of[[f.r.head,.15,1],[f.r.chest,.26,0],[[f.p[0],.75*f.s,f.p[2]],.26,0]]){const k=V.dot(V.sub(p,o),d);if(k<.3)continue;const l=V.len(V.sub(V.mad(o,d,k),p)),s=l-r*f.s;if(s<.10+k*.030&&(!b||s/k<b.s))b={s:s/k,f,off:V.sub(p,f.p)}}}
  for(const q of prj){const k=V.dot(V.sub(q.p,o),d);if(k<.4)continue;const l=V.len(V.sub(V.mad(o,d,k),q.p));if(l<.34&&(!b||(l-.3)/k<b.s))b={s:(l-.3)/k,q,off:[0,0,0]}}
  pl.tgt=b&&(b.q||los(o,V.add(b.f.p,b.off)))?b:{p:V.mad(o,d,Math.max(1,cast(o,d,34)-.01))};pl.st='windup';pl.tm=0;stat.thr++;sfx('throw',null,.6);return true}
 function release(){
  const m=S.hand.cardM,p=[m[12],m[13],m[14]],c=E.card(),pw=pl.armed;let el=c.fx||'yok';const mk=(q,spread=0)=>{const n0=M.dir(M.axis([0,1,0],pl.yaw),V.norm([-.20,.95,.24]));let v=solveThrow(p,q,n0,46,17);if(spread)v=M.dir(M.axis([0,1,0],spread),v);cards.push({p:p.slice(),n:n0,n0,v,spin:46,a:2.2,t:0,loose:false,rate:0,rest:false,from:m,age:0,el:pw?el:null,fx:c.fx,live:true,dmg:18+c.r*1.5+lvl})};
  let q=pl.tgt.p;for(let i=0;i<3&&!pl.tgt.p;i++){const b=pl.tgt.f||pl.tgt.q,t=q?V.len(V.sub(q,p))/15.8:.3;q=V.add(V.add(b.p,pl.tgt.off),V.mul(b.v||[0,0,0],t))}
  mk(q);if(pw){pl.armed=false;pl.en-=40;sfx('alev',null,.7);if(el=='altin'){mk(q,.13);mk(q,-.13)}if(el=='sakura'){heal(28);slowT=3.5;for(let i=0;i<40;i++)E.fx('sakura',V.add(pl.p,[rnd()*5,1.5+Math.random(),rnd()*5]),2)}}
  noise.push({p:pl.p.slice(),r:2.2});pl.thr=T;while(cards.length>12)cards.shift()}
 const heal=n=>{pl.hp=Math.min(pl.max,pl.hp+n);ui.pop&&ui.pop('+'+n+' can','',null,'can')};
 function hand(dt){pl.tm+=dt*(pl.st=="draw"?2.2:1.25);if(pl.st=='windup'&&pl.tm>=REL){E.hand('windup',REL,true);E.pose();release();pl.st='fly'}else if(pl.st=='fly'&&pl.tm>.52){pl.st='draw';pl.tm=.10;sfx('slide',null,.16)}else if(pl.st=='draw'&&pl.tm>.62){pl.st='ready';pl.tm=0}
  if(pl.q&&(pl.q[2]-=dt)<=0)pl.q=null;if(pl.st=='ready'&&pl.q){const q=pl.q;pl.q=null;throwAt(q[0],q[1])}E.hand(pl.st,pl.tm,pl.st!='fly')}
 /* kart düşmana değdi */
 function cardHit(f,c,at,hd){
  c.live=false;const el=c.el;f.last=T;stat.hit++;const front=Math.abs(wrap(yawTo(f.p,pl.p)-f.yaw))<1.15;
  if(f.st=='blok'&&front&&!el){sfx('metal',at,.9);E.emit('metal',at,V.norm(V.sub(pl.p,f.p)),7);ui.pop&&ui.pop('Savundu','',at);f.blk=(f.blk||0)+1;return}
  if(f.shield>0){if(el){f.shield--;sfx('glass',at,1);E.burst(el=='yok'?'altin':el,at,3);ui.pop&&ui.pop(f.shield?'Kalkan çatladı':'Kalkan kırıldı!','',at,'move');if(!f.shield){f.stun=1.6;RIG.play(f.r,'sersem')}}else{sfx('metal',at,.8,1.5);ui.pop&&ui.pop('Yetenek gerek','',at)}return}
  let d=c.dmg*(hd?1.7:1)*(f.vul||1)*(f.aware===false?3:1);if(el=='yok')d*=2;if(el=='golge'){d*=1.7;heal(12)}
  if(el=='ates'){f.burn=5;d+=6}if(el=='buz'){f.frz=f.boss?1.3:2.8;d+=6;sfx('glass',at,.5,1.4)}if(el=='simsek'){f.stun=f.boss?.7:1.3;d+=8;for(const g of foes)if(g!=f&&!g.dead&&d2(g.p,f.p)<5.5){bolt(at,g.r.chest);dmg(g,16,g.r.chest);g.stun=.8}}if(el=='neon')for(const g of foes)if(g!=f&&!g.dead&&d2(g.p,f.p)<2.8)dmg(g,24,g.r.chest);
  if(el)E.burst(el=='yok'?'altin':el,at,3.2);else if(c.fx)E.burst(c.fx,at,1.3);
  pl.en=Math.min(100,pl.en+(hd?16:11));sfx('vurus',at,1,hd?1.15:1);if(hd)sfx('good',null,.14);
  {const v=V.norm(c.v),ya=Math.atan2(-v[0],-v[2])-f.yaw;RIG.darbe(f.r,ya,clamp(.55+d/60,.6,1.25)/Math.sqrt(f.s),hd);dur=Math.max(dur,hd||el?.055:.035);const x=V.norm(V.cross(v,[0,1,0])),e=V.norm(V.add(x,[0,(Math.random()-.5)*1.1,0])),b=(hd?.30:.24)*Math.sqrt(f.s);kesik.push([V.mad(at,e,-b),V.mad(at,e,b),V.mad(at,v,-.05),T]);const zr=f.k!='ronin'&&f.k!='ren'&&!hd;E.emit(zr?'metal':'wood',at,V.mul(v,-1),zr?8:3);if(!zr)for(let i=0;i<5;i++)E.add({k:2,p:at,v:[v[0]*1.4+rnd()*1.3,.8+Math.random(),v[2]*1.4+rnd()*1.3],c:f.k=='ren'?[.55,.05,.07]:[.12,.14,.25],s:.012+Math.random()*.010,L:.7,a:.95,g:3,d:1.5})}
  dmg(f,d,at,f.aware===false?'Sessiz vuruş':hd?'Kafa vuruşu':'',true)}
 function dmg(f,d,at,txt,poise){if(f.dead)return;if(f.clone){puff(at,[.12,.03,.24],10,.16);die(f);return}d=Math.round(d);f.hp-=d;f.flash=.16;ui.pop&&ui.pop(txt||'',d,at,txt?'bull':'hit');for(let i=0;i<5;i++)E.add({k:2,p:at,v:[rnd()*2,rnd()*2+.6,rnd()*2],c:f.gore||[4,1.2,.6],s:.012,L:.25,a:1,g:5,d:1});
  if(f.onHit)f.onHit(f,d);if(f.hp<=0){die(f);return}
  if(f.aware===false)alert(f);if(poise){f.poise=(f.poise||0)+d;if(f.poise>=(f.pz||24)&&f.st!='sal'){f.poise=0;RIG.play(f.r,'vurul');f.st='sars';f.t=.38}else if(f.poise>=(f.pz||24)*2.2){f.poise=0;RIG.play(f.r,'sersem');f.st='sars';f.t=1.0;ui.pop&&ui.pop('Sersemledi','',at)}}}
 function die(f){f.dead=true;f.fade=0;f.hp=0;f.v=[0,0,0];if(f.clone){f.fade=1.9;return}stat.kill++;ui.stat&&ui.stat('foe');RIG.play(f.r,f.kneel?'diz':'ol');sfx('puf',f.p,.8);sfx('ah',f.p,.9,f.boss?.6:1);if((f.big||f.boss)&&!cine)sonVurus(f);E.anim.iste(f.big||f.boss?'zafer':'iyi');if(!f.boss&&!f.kneel)heal(12);f.onDie&&f.onDie(f)}
 /* büyük düşman yenilince: ağır çekimde çevresinden dolanan kısa çekim */const sonVurus=f=>{const y=yawTo(f.p,pl.p),s=f.s,g=(a,u,h,b)=>()=>{const m=[f.p[0]+Math.sin(y+a)*u*s,h*s,f.p[2]+Math.cos(y+a)*u*s];return[m,[f.p[0],b*s,f.p[2]]]};playCine([{d:1.55,a:g(-.75,2.5,.75,1.25),b:g(-.10,2.1,.55,f.kneel?.95:.45),t:'',w:'',fov:[.80,.68],dof:.35,yavas:.38,titre:.6}],()=>{})};
 const puff=(p,c,n,s)=>{for(let i=0;i<n;i++)E.add({k:0,p:V.add(p,[rnd()*s*2.4,rnd()*s*3.4,rnd()*s*2.4]),v:[rnd()*.7,rnd()*.4+.2,rnd()*.7],c,s:s*(.6+Math.random()*.8),L:.6+Math.random()*.6,a:.5,g:0,d:1.6,gr:s*.5})};
 const bolt=(a,b)=>{for(let i=0;i<=9;i++)E.fx('simsek',V.mix(a,b,i/9),2.4)};
 function stepCards(dt){
  for(const c of cards){c.age+=dt;const L=c.yol||(c.yol=[]);if(!c.rest&&!c.loose&&c.live)L.push(c.p.slice());if(L.length>9||L.length&&(c.rest||c.loose||!c.live))L.shift();if(c.rest)continue;c.near=COL.filter(o=>!o.inv&&V.len(V.sub(o.c,c.p))<o.R+1.2);c.ar=Math.min(20*H,(c.ar||0)+dt);let n=Math.floor(c.ar/H+1e-4);c.ar=Math.max(0,c.ar-n*H);
   while(n--&&!c.rest){for(const e of stepCard(c,[],H)){const at=e.at;if(e.type=='stick'){sfx('wood',at,.9);E.emit('wood',at,e.n,e.speed*.6);noise.push({p:at.slice(),r:8.5});if(c.el||c.fx)E.burst(c.fx||'altin',at,c.el?2.4:1)}else if(e.type=='surface'){if(e.speed>1.2){sfx(e.n[1]>.7&&e.speed<3?'land':e.mat,at,clamp(e.speed/9,.1,.8));if(e.speed>4){E.emit(e.mat,at,e.n,e.speed*.7);noise.push({p:at.slice(),r:8.5})}}}if(e.obj&&e.obj.hit&&c.live){c.live=false;e.obj.hit(at,c)}}
    if(!c.live)continue;
    for(const f of foes){if(f.dead||!f.r.head||Math.hypot(f.p[0]-c.p[0],f.p[2]-c.p[2])>.75*f.s)continue;const hd=V.len(V.sub(c.p,f.r.head))<.165*f.s+.03,cy=clamp(c.p[1],.25,1.42*f.s),ax=mix(f.p[0],f.r.chest[0],cy/(1.42*f.s)),az=mix(f.p[2],f.r.chest[2],cy/(1.42*f.s));if(hd||(c.p[1]<1.5*f.s&&Math.hypot(c.p[0]-ax,c.p[2]-az)<.24*f.s+.05)){cardHit(f,c,c.p.slice(),hd);c.v=V.add(V.mul(c.v,-.10),[rnd(),1,rnd()]);loosen(c,6);break}}
    if(c.live)for(const q of prj)if(!q.dead&&V.len(V.sub(q.p,c.p))<.20+q.r){q.dead=true;c.live=false;pl.en=Math.min(100,pl.en+9);sfx('gong',q.p,.5,1.3);E.burst(q.fx||'altin',q.p,2.4);ui.pop&&ui.pop('Karşıladın','',q.p,'chain');c.v=V.mul(c.v,-.15);loosen(c,8);st.clash=(st.clash||0)+1}}
   if(c.fx&&!c.rest&&!c.loose&&Math.random()<dt*(c.el?140:60))E.fx(c.fx,c.p,c.el?2:1.1,V.mul(c.v,.05));else if(c.el&&!c.rest&&!c.loose&&Math.random()<dt*90)E.fx('altin',c.p,2)}}
 /* ---- mermiler, dalgalar ---- */
 function shoot(k,p,v,o={}){prj.push({k,p:p.slice(),v,r:.09,dmg:12,a:0,L:5,...o})}
 const aimV=(p,sp,lead=.35)=>{const q=[pl.p[0]+pl.v[0]*lead*V.len(V.sub(pl.p,p))/sp,pl.h-.28,pl.p[2]+pl.v[2]*lead*V.len(V.sub(pl.p,p))/sp];return V.mul(V.norm(V.sub(q,p)),sp)};
 function stepPrj(dt){for(const q of prj){if(q.dead)continue;q.L-=dt;q.a+=dt*14;const s=foeRate();if(q.home){const w=V.norm(V.sub([pl.p[0],pl.h-.25,pl.p[2]],q.p)),l=V.len(q.v);q.v=V.mul(V.norm(V.mad(q.v,w,dt*q.home*l)),l)}if(q.cv)q.v=V.mad(q.v,V.norm(V.cross([0,1,0],q.v)),q.cv*dt);const o=q.p;q.p=V.mad(q.p,q.v,dt*s);
   const c=[pl.p[0],clamp(q.p[1],.2,pl.h+.08),pl.p[2]];if(V.len(V.sub(q.p,c))<.27+q.r*.6){q.dead=true;if(hurt(q.dmg,o)&&q.fx=='buz')pl.sl=1.2;E.burst(q.fx||'altin',q.p,1.6);continue}
   if(q.L<0||q.p[1]<.03||cast(o,V.norm(q.v),1)<V.len(V.sub(q.p,o))){q.dead=true;E.burst(q.fx||'altin',o,1.6);sfx('stone',o,.4);continue}if(Math.random()<dt*55)E.fx(q.fx||'altin',q.p,1.5);dyn.push([q.p[0],q.p[1],q.p[2],.7,...(q.lc||[.3,.6,1])])}prj=prj.filter(q=>!q.dead);
  for(const w of waves){w.t+=dt;if(w.k=='dalga'){const o=w.r;w.r+=w.v*dt;const d=d2(w.p,pl.p);if(!w.hit&&d>o-.35&&d<w.r+.35){w.hit=true;hurt(w.dmg,w.p,1.4)}if(w.r>w.mx)w.dead=true}if(w.k=='alan'&&w.t>w.d&&!w.dead){w.dead=true;puff([w.p[0],.5,w.p[2]],w.c2||[.14,.03,.28],14,.3);E.burst(w.fx||'golge',[w.p[0],.4,w.p[2]],4);sfx('fici',w.p,.9);if(d2(w.p,pl.p)<w.r)hurt(w.dmg,w.p,1.4)}if(w.k=='cizgi'&&w.t>w.d)w.dead=true}waves=waves.filter(w=>!w.dead)}
 const foeRate=()=>slowT>0?.4:1;
 /* ---- düşmanlar ---- */
 const TYPE={ronin:{hp:96,s:1,sp:2.7,range:1.9,st:'kilic',atk:[['kes',15,2.5],['yatay',13,2.5]],cool:[.7,1.6],blk:.24,pz:50,lunge:2.3},
  muhafiz:{hp:88,s:1,sp:2.7,range:2.5,st:'mizrak',atk:[['sapla',16,3.3]],cool:[.9,1.8],blk:.18,pz:50,lunge:2.2},
  yuzbasi:{hp:310,s:1.10,sp:3.0,range:2.6,st:'mizrak',atk:[['sapla',19,3.5],['yatay',17,3.1],['sapla',19,3.5]],cool:[.45,1.1],blk:.45,pz:85,lunge:2.6},
  bekci:{hp:350,s:1.18,sp:2.7,range:2.6,st:'mizrak',atk:[['yatay',17,3.2],['yer',20,2.8]],cool:[.6,1.3],blk:.22,pz:95,lunge:2.2},
  ren:{hp:470,s:1,sp:2.7,range:6,st:'kart',atk:[],cool:[.6,1.2],blk:0,pz:100},
  golge:{hp:1450,s:1.72,sp:3.0,range:3.5,st:'dev',atk:[['yatay',20,4.6],['kes',23,4.5],['yer',21,3.6]],cool:[.5,1.2],blk:0,pz:230,boss:true}};
 function spawn(k,x,z,o={}){const t=TYPE[k],f={k,...t,max:t.hp,p:[x,0,z],yaw:Math.PI,v:[0,0,0],state:0,st:'savas',t:0,cd:1+Math.random(),r:RIG.make(k,t.st,t.s),dis:0,sd:Math.random()<.5?1:-1,...o};if(o.hp)f.max=o.hp;if(f.aware==null)f.aware=true;foes.push(f);return f}
 /* konuşan kişi: dudakları altyazıyı söyler, elleriyle anlatır */
 const KIM={'Ronin':'ronin','Yüzbaşı Goro':'yuzbasi','Ren':'ren','Gölge Muhafızı':'golge','Tapınak Bekçisi':'bekci'};
 function konustur(w,t,d,ys){for(const f of foes)f.r.konus=null;const k=KIM[w];if(!k||!t)return;const f=foes.find(f=>f.k==k&&!f.clone);if(f)RIG.konus(f.r,t,{hz:clamp(t.length/Math.max(.8,d*.80),9,19),sus:ys||!cine||f.st=='sal'||f.kneel&&f.dead})}
 const near=f=>foes.some(g=>g!=f&&!g.dead&&g.st=='sal'&&g.r.at<1);
 function walk(f,to,sp,dt,face){const q=route(f.p,to),d=V.sub(q,f.p);d[1]=0;const l=V.len(d);if(l<.06)return;const n=V.mul(d,1/l);step(f,V.mul(n,sp),dt);if(face!==false)turn(f,Math.atan2(n[0],n[2]),dt,6)}
 function step(f,v,dt){const o=f.p.slice();f.p=V.mad(f.p,v,dt);push(f.p,.27*f.s);for(const g of foes)if(g!=f&&!g.dead){const d=d2(f.p,g.p);if(d<.7&&d>.01){const n=V.mul(V.sub(f.p,g.p),1/d);f.p[0]+=n[0]*(.7-d)*.5;f.p[2]+=n[2]*(.7-d)*.5}}if(Wd.rad){const q=[f.p[0]-Wd.center[0],0,f.p[2]-Wd.center[1]],l=V.len(q),m=Wd.rad-.3;if(l>m){f.p[0]=Wd.center[0]+q[0]/l*m;f.p[2]=Wd.center[1]+q[2]/l*m}}f.p[1]=Wd.floor(f.p[0],f.p[2]);const w=V.mul(V.sub(f.p,o),1/Math.max(dt,1e-4));f.v=V.mix(f.v,w,Math.min(1,dt*8))}
 const turn=(f,y,dt,k=5)=>{const d=wrap(y-f.yaw);f.yaw+=clamp(d,-k*dt,k*dt)};
 function attack(f,a){f.st='sal';f.at=a;f.done=false;RIG.play(f.r,a[0],f.fast||1);sfx('kilic',f.p,.5,f.boss?.7:1);f.glint=.35}
 function melee(f,dt){
  const d=d2(f.p,pl.p),y=yawTo(f.p,pl.p),vis=los([f.p[0],1,f.p[2]],[pl.p[0],1,pl.p[2]]);f.cd-=dt;
  if(f.st=='savas'){turn(f,y,dt,5.5);
   if(f.blk0==null||T>f.blk0){if(vis&&pl.thr>f.sawT&&d>1.6&&Math.random()<f.blk){f.st='blok';f.t=.55+Math.random()*.5;RIG.play(f.r,'blok');f.sawT=pl.thr;f.v=[0,0,0];return}f.sawT=pl.thr||0}
   if(d<f.range+.25&&f.cd<=0&&(!near(f)||f.boss)&&vis){attack(f,f.atk[Math.random()*f.atk.length|0]);return}
   if(d>f.range+.1||!vis)walk(f,pl.p,f.sp*(d>5?1.3:1),dt,false);else{f.sw=(f.sw||0)-dt;if(f.sw<0){f.sw=.8+Math.random();f.sd*=Math.random()<.5?-1:1}const n=V.norm(V.sub(pl.p,f.p)),s=[n[2]*f.sd,0,-n[0]*f.sd];step(f,V.add(V.mul(s,f.sp*.42),V.mul(n,d<f.range*.75?-f.sp*.5:0)),dt);f.r.side=f.sd*.5}}
  else if(f.st=='sal'){const a=RIG.A[f.at[0]],t=f.r.at;if(t<a.v*.8)turn(f,y,dt,3.2);if(t>a.v*.72&&t<a.v+.05&&d>1.1)step(f,V.mul([Math.sin(f.yaw),0,Math.cos(f.yaw)],f.sp*(f.lunge||1.7)),dt);else f.v=V.mul(f.v,.85);
   if(!f.done&&t>=a.v){f.done=true;sfx('kilic',f.p,.8,f.boss?.6:1.2);if(f.at[0]=='yer'){sfx('fici',f.p,1.2);shake=.05;const q=V.mad(f.p,[Math.sin(f.yaw),0,Math.cos(f.yaw)],1.3*f.s);waves.push({k:'dalga',p:q,r:.3,v:6.2,mx:f.boss?9:5.5,dmg:f.at[1]*.8,t:0,c:f.wc||[1,.6,.2]});puff([q[0],.2,q[2]],[.3,.26,.24],14,.25)}
    if(d<f.at[2]&&Math.abs(wrap(y-f.yaw))<(f.at[0]=='yatay'?1.25:.62))hurt(f.at[1],f.p)}
   if(!f.r.a){f.st='savas';f.cd=mix(f.cool[0],f.cool[1],Math.random());if(f.combo&&Math.random()<f.combo&&d<f.range+1)f.cd=.05}}
  else if(f.st=='blok'){turn(f,y,dt,4);f.v=V.mul(f.v,.8);if((f.t-=dt)<0){f.r.a=null;f.st='savas';f.blk0=T+1.2;f.cd=Math.min(f.cd,.3)}}
  else if(f.st=='sars'){f.v=V.mul(f.v,.9);if((f.t-=dt)<0)f.st='savas'}}
 /* muhafız: görüş alanı, ses algısı, şüphe, arama */
 function alert(f){if(f.aware)return;f.aware=true;f.sus=1;f.st='savas';f.cd=.5;f.mode='savas';f.lost=0;f.r.stance=RIG.make('muhafiz',TYPE[f.k].st).stance;sfx('alarm',f.p,.9);ui.pop&&ui.pop('Seni gördü!','',f.r.head,'hurt');for(const g of foes)if(g!=f&&!g.dead&&g.aware===false&&d2(g.p,f.p)<7.5){g.sus=.7;g.mode='sup';g.goal=pl.p.slice()}st.alarm=(st.alarm||0)+1}
 function guard(f,dt){
  if(f.aware){const see=los([f.p[0],1.45,f.p[2]],[pl.p[0],pl.h,pl.p[2]])&&!pl.hid;f.lost=see?0:f.lost+dt;if(f.lost>6&&f.st=='savas'){f.aware=false;f.mode='sup';f.goal=pl.p.slice();f.sus=.6;f.t=5;return}melee(f,dt);return}
  const h=[f.p[0],1.45,f.p[2]],e=[pl.p[0],pl.h-.05,pl.p[2]],d=d2(f.p,pl.p),a=Math.abs(wrap(yawTo(f.p,pl.p)-f.yaw-(f.r.look||0)));
  const seen=!pl.hid&&!cine&&d<9&&a<.72&&los(h,e)||d<1.0&&!pl.hid;f.sus=clamp((f.sus||0)+(seen?dt*(d<2.6?3.2:1.5*(1-d/12))*(pl.cr?.6:1):-dt*.16),0,1);if(seen&&f.sus>.35&&f.mode!='sup'){f.mode='sup';f.goal=pl.p.slice();f.t=3.5}if(seen&&f.mode=='sup')f.goal=pl.p.slice();
  for(const n of noise)if(d2(n.p,f.p)<n.r&&f.mode!='savas'){f.mode='sup';f.goal=n.p.slice();f.t=4;f.sus=Math.max(f.sus,.28);f.wait=.5;if(!f.hm||T-f.hm>3){f.hm=T;ui.pop&&ui.pop('?','',f.r.head)}}
  if(f.sus>=1){alert(f);return}
  if(f.mode=='sup'){f.wait=(f.wait||0)-dt;if(f.wait>0){turn(f,yawTo(f.p,f.goal),dt,4);f.v=V.mul(f.v,.7)}else if(d2(f.p,f.goal)>.9)walk(f,f.goal,1.5,dt);else{f.v=V.mul(f.v,.7);f.r.look=Math.sin(T*1.7)*.8;if((f.t-=dt)<0){f.mode='dev';f.r.look=0}}}
  else{const p=f.path[f.pi=(f.pi||0)%f.path.length],q=[p[0],0,p[1]];if(d2(f.p,q)<.45){f.v=V.mul(f.v,.7);f.pt=(f.pt||0)+dt;f.r.look=Math.sin(f.pt*2)*.5;if(f.pt>1.8){f.pt=0;f.pi++;f.r.look=0}}else walk(f,q,1.05,dt)}}
 function stepFoes(dt0){
  const run=!cine;const dt=dt0*foeRate();
  for(const f of foes){f.r.back=false;
   if(f.dead){f.fade+=dt0;f.flash=Math.max(0,(f.flash||0)-dt0);RIG.update(f.r,dt0);continue}
   f.flash=Math.max(0,(f.flash||0)-dt0);f.glint=Math.max(0,(f.glint||0)-dt0);
   if(f.burn>0){f.burn-=dt0;f.bt=(f.bt||0)+dt0;if(Math.random()<dt0*50)E.fx('ates',V.add(f.p,[rnd()*.4,.4+Math.random()*1.1*f.s,rnd()*.3]),2.2);if(f.bt>.5){f.bt=0;f.hp-=3.4;if(f.onHit)f.onHit(f,3);if(f.hp<=0){die(f);continue}}}
   if(f.frz>0){f.frz-=dt0;f.v=[0,0,0];if(Math.random()<dt0*20)E.fx('buz',V.add(f.p,[rnd()*.5,Math.random()*1.6*f.s,rnd()*.5]),1.4);continue}
   if(f.stun>0){f.stun-=dt0;f.v=V.mul(f.v,.8);RIG.update(f.r,dt);continue}
   if(run&&f.ai)f.ai(f,dt);else if(!run)f.v=f.cv||[0,0,0];
   f.r.spd=V.len(f.v);const fw=[Math.sin(f.yaw),0,Math.cos(f.yaw)];f.r.back=V.dot(f.v,fw)<-.2;const p0=Math.floor(f.r.ph/3.1416);RIG.update(f.r,dt);
   /* ağır düşman yürürken yer sarsılır, ayağının altından toz kalkar */if(f.r.spd>.6&&Math.floor(f.r.ph/3.1416)!=p0&&!f.clone&&d2(f.p,[cam[12],0,cam[14]])<12){sfx(f.s>1.05?'fici':'adim',f.p,f.s>1.3?.34:f.s>1.05?.12:.14,f.s>1.3?.7:.9);if(f.s>1.3)shake=Math.max(shake,.012);puff([f.p[0],.07,f.p[2]],Wd.env.haze.slice(0,3).map(v=>v*2.2),f.s>1.3?4:1,.07*f.s)}}
  foes=foes.filter(f=>!(f.dead&&f.fade>(f.keep?1e9:3.2)))}
 /* silahın havada bıraktığı iz: son konumlar arasında ince, sönen bir kurdele */
 const SIL={ronin:[.16,.76],muhafiz:[1.05,1.40],yuzbasi:[1.10,1.56],bekci:[.95,1.22],golge:[1.32,2.20]};
 function izler(F){if(!trA)trA=new Float32Array(8*18*6*4);let k=0,rk=[1,.75,.5,.5];for(const f of foes){const q=SIL[f.k];if(!q||!f.r.wm)continue;const v=(f.st=='sal'||f.st=='ozel')&&f.r.a&&f.r.at>(RIG.A[f.r.a].v||0)*.72&&!f.dead,L=f.iz||(f.iz=[]);if(v)L.push([M.pt(f.r.wm,[0,0,q[0]]),M.pt(f.r.wm,[0,0,q[1]]),T]);while(L.length&&(L.length>17||T-L[0][2]>.16))L.shift();if(f.boss||f.clone)rk=[1.3,.22,.35,.6];if(f.k=='bekci')rk=[.4,.95,1.1,.5];for(let i=1;i<L.length&&k<trA.length-24;i++){const a=L[i-1],b=L[i],p=(1-(T-a[2])/.16)*(i-1)/L.length,u=(1-(T-b[2])/.16)*i/L.length,w=(x,al)=>{trA[k++]=x[0];trA[k++]=x[1];trA[k++]=x[2];trA[k++]=al};w(a[0],0);w(a[1],p);w(b[1],u);w(a[0],0);w(b[1],u);w(b[0],0)}}
  /* kesik izi: kartın düşmanda bıraktığı ince ışık çizgisi; kart izi: uçuş yolunda sönen dar şerit */const kos=(x,al)=>{trA[k++]=x[0];trA[k++]=x[1];trA[k++]=x[2];trA[k++]=al};kesik=kesik.filter(q=>T-q[3]<.16);for(const[a,b,m,t0]of kesik){if(k>trA.length-60)break;const u=(T-t0)/.16,al=1.6*(1-u),e=V.norm(V.sub(b,a)),n=V.norm(V.cross(e,V.sub(m,[cam[12],cam[13],cam[14]]))),w=.014*(1-u),A=V.mix(a,b,u*.55),o=V.mad(m,n,w),p=V.mad(m,n,-w);kos(A,0);kos(o,al);kos(b,0);kos(A,0);kos(p,al);kos(b,0)}
  for(const c of cards){const L=c.yol;if(!L||L.length<3)continue;for(let i=1;i<L.length&&k<trA.length-30;i++){const a=L[i-1],b=L[i],y=V.norm(V.cross(V.sub(b,a),V.sub(b,[cam[12],cam[13],cam[14]]))),n=L.length,w0=.020*(i-1)/n,w1=.020*i/n,p=.55*(i-1)/n,q=.55*i/n,A0=V.mad(a,y,w0),B0=V.mad(b,y,w1),A1=V.mad(a,y,-w0),B1=V.mad(b,y,-w1);kos(A0,0);kos(a,p);kos(b,q);kos(A0,0);kos(b,q);kos(B0,0);kos(A1,0);kos(b,q);kos(a,p);kos(A1,0);kos(B1,0);kos(b,q)}}
  if(!k)return;if(!trM)trM=R3D.mesh(trA,[3,1],null,true);R3D.sub(trM,trA,k);trM.n=k/4;F.push({mesh:trM,m:I,c:rk})}
 /* ---- çizim ---- */
 function draw(){
  const o=S.props=[],F=S.flats=[],pr=P();for(const p of props)if(!p.off)o.push({mesh:pr[p.k],m:p.m,glow:p.glow??1,ns:p.ns});
  /* uzakta dönen kuşlar */if(Wd.kus)for(let i=0;i<Wd.kus[3];i++){const a=T*(.16+.02*(i%3))+i*1.7,R0=Wd.kus[4]*(.7+.12*(i%4)),x=Wd.kus[0]+Math.cos(a)*R0,z=Wd.kus[2]+Math.sin(a)*R0*.5,y=Wd.kus[1]+Math.sin(T*.3+i)*.8+(i%3)*.9,cr=Math.sin(T*(5.2+i*.3)+i*2)*.55*(Math.sin(T*.5+i)>-.2?1:.15)+.12,m=M.mul(M.mul(M.tr([x,y,z]),M.axis([0,1,0],-a)),M.scale(Wd.kus[5]));for(const s of[1,-1])o.push({mesh:pr.kanat,m:M.mul(m,M.mul(M.axis([0,1,0],s>0?0:Math.PI),M.axis([0,0,1],cr))),glow:0,ns:true})}
  izler(F);for(const f of foes){const fd=f.dead?sstep(1.3,3.1,f.fade):f.dis;const fx=fd>.01?[...(f.k=='golge'||f.clone?[.9,.2,1.6]:[1.5,.5,.2]),Math.min(1.01,fd*1.05)]:f.flash>0?[.42*f.flash*6,.15*f.flash*6,.09*f.flash*6,0]:f.frz>0?[.10,.45,.95,0]:f.clone?[.12,.02,.22,.28]:null;if(fd>=1)continue;RIG.draw(f.r,f.p,f.yaw,o,{fx,glow:(f.clone?1.0:1.6)+f.glint*6,ns:f.clone||fd>.6});
   if(f.cone&&!f.dead&&!f.aware)F.push({mesh:pr.koni,m:M.mul(M.mul(M.tr([f.p[0],.05,f.p[2]]),M.axis([0,1,0],f.yaw+(f.r.look||0))),M.scale(7)),c:f.sus>.3?[1,.35,.05,.42]:[.9,.75,.35,.20]});
   if(f.shield>0&&!f.dead)o.push({mesh:pr.kalkan,m:M.mul(M.mul(M.tr(V.add(f.p,[Math.sin(f.yaw)*.62*f.s,1.0*f.s,Math.cos(f.yaw)*.62*f.s])),M.axis([0,1,0],f.yaw)),M.scale(f.s>1.3?1.7:1.05)),glow:.7+.3*Math.sin(T*7),ns:true,fx:f.boss?[1.5,.2,2,.12]:null});
   if(f.glint>0&&Math.random()<.5)E.add({k:5,p:f.r.tip,v:[0,0,0],c:f.boss?[3,1,6]:[6,3,1.5],s:.10*f.s,L:.10,a:1,g:0})}
  for(const q of prj)o.push({mesh:pr[q.k],m:M.mul(M.mul(M.tr(q.p),M.axis([0,1,0],Math.atan2(q.v[0],q.v[2]))),M.mul(M.axis([1,0,0],q.k=='kure'?0:1.25),M.mul(M.axis([0,0,1],q.a*1.6),M.scale(q.sc||1)))),glow:1.5,ns:true});
  for(const w of waves){if(w.k=='dalga')F.push({mesh:pr.halka,m:M.mul(M.tr([w.p[0],.07,w.p[2]]),M.scale(w.r)),c:[...w.c,1.1]});if(w.k=='alan')F.push({mesh:pr.daire,m:M.mul(M.tr([w.p[0],.06,w.p[2]]),M.scale(w.r)),c:[...(w.c||[1,.15,.5]),.25+.75*w.t/w.d]})
   if(w.k=='cizgi')F.push({mesh:pr.koni,m:M.mul(M.mul(M.tr([w.p[0],.06,w.p[2]]),M.axis([0,1,0],w.y)),new Float32Array([.12,0,0,0,0,1,0,0,0,0,w.l,0,0,0,0,1])),c:[1,.1,.4,.9]})}
  if(obj&&obj.p&&!cine&&d2(pl.p,[obj.p[0],0,obj.p[obj.p.length-1]])>2.2)F.push({mesh:pr.sutunisik,m:new Float32Array([.32,0,0,0,0,2.6,0,0,0,0,.32,0,obj.p[0],.03,obj.p[obj.p.length-1],1]),c:[1,.62,.18,.045]});
  /* kartlar */
  S.cards=[];S.ghosts=[];for(const c of cards){if(c.rest&&c.age>9)continue;const ar=!c.rest&&!c.stuck&&c.ar||0;let m=E.mat(ar?{...c,p:V.mad(c.p,c.v,ar),a:c.a+(c.spin||0)*ar*.0}:c);const k=sstep(0,.05,c.age);if(k<1){const a=c.from,x=V.norm(V.mix([a[0],a[1],a[2]],[m[0],m[1],m[2]],k)),z=V.norm(V.mix([a[8],a[9],a[10]],[m[8],m[9],m[10]],k)),y=V.norm(V.cross(z,x));m=M.basis(V.cross(y,z),y,z,c.p)}S.cards.push({m,bend:c.stuck?c.buzz||0:.2});if(!c.loose&&!c.rest)for(let i=1;i<=4;i++)S.ghosts.push({m:E.mat({...c,a:c.a-i*.10}),a:.3*(1-i/5)})}
  if(!cine&&pl.st!='fly'&&!hidden)S.cards.push({m:S.hand.cardM,held:true,bend:.35});
  /* en yakın dört ışık */
  const e=[cam[12],0,cam[14]],L=[...Wd.lights,...dyn].map(l=>{const d=Math.hypot(l[0]-e[0],l[2]-e[2]);return[l[3]*sstep(15,8,d)/(d*d+5),l,sstep(15,8,d)]}).sort((a,b)=>b[0]-a[0]).slice(0,5),th=L[4]?L[4][0]:0,V4=S.env;for(let i=0;i<4;i++){const l=L[i];if(!l||!l[0]){V4.pl[i*4+3]=0;continue}const k=l[2]*Math.min(1,(l[0]-th)/(l[0]*.35+1e-9)),fl=.92+.08*Math.sin(T*9+l[1][0]*7)*Math.sin(T*5.3+l[1][2]);V4.pl.set([l[1][0],l[1][1],l[1][2],l[1][3]*k*fl],i*4);V4.pc.set(l[1].slice(4,7),i*3)}dyn=[]}
 function ambient(dt){flAcc+=dt;if(flAcc>.045){flAcc=0;for(const[x,y,z,k]of Wd.flames){if(Math.hypot(x-cam[12],z-cam[14])>16)continue;if(k=='mum'){E.add({k:3,p:[x,y+.012,z],v:[0,.03,0],c:[3.2,1.5,.35],s:.055,L:.14,a:.8,g:0,d:1,r:rnd()*.2});continue}for(let i=0;i<2;i++)E.add({k:3,p:[x+rnd()*.26,y+.05,z+rnd()*.26],v:[rnd()*.1,.35+Math.random()*.4,rnd()*.1],c:k=='golge'?[1.1,.18,2.4]:Math.random()<.4?[3,1.2,.25]:[2.4,.5,.08],s:.16+Math.random()*.14,L:.4+Math.random()*.35,a:.5,g:0,d:.6,gr:-.12,r:rnd()*.5})}
   if(Wd.kul&&Math.random()<.75){const a=Math.random()*6.283,d=1.5+Math.random()*8;E.add({k:2,p:[cam[12]+Math.cos(a)*d,Math.random()*2.2,cam[14]+Math.sin(a)*d],v:[.35+rnd()*.5,.45+Math.random()*.7,rnd()*.5],c:[5,1.3,.35],s:.006+Math.random()*.008,L:2.4,a:1,g:-.12,d:.3})}
   if(Wd.toz&&Math.random()<.45){/* ışık huzmesinde yüzen toz */const a=Math.random()*6.283,d=.8+Math.random()*4.5;E.add({k:5,p:[cam[12]+Math.cos(a)*d,.5+Math.random()*2.6,cam[14]+Math.sin(a)*d],v:[rnd()*.10,.02+rnd()*.05,rnd()*.10],c:[.95,.78,.46],s:.007+Math.random()*.006,L:3.4,a:.55,g:0,d:.1})}
   if(Wd.bocek&&Math.random()<.10){const a=Math.random()*6.283,d=2+Math.random()*6;E.add({k:5,p:[cam[12]+Math.cos(a)*d,.35+Math.random()*1.3,cam[14]+Math.sin(a)*d],v:[rnd()*.3,rnd()*.2+.05,rnd()*.3],c:[1.1,1.9,.5],s:.020,L:2.2,a:.8,g:0,d:.2})}
   if(Wd.petal!==false&&Math.random()<.35){const f=fwd(pl.yaw);E.petal([cam[12]+f[0]*(1+Math.random()*5)+rnd()*5,cam[13]+.8+Math.random()*1.2,cam[14]+f[2]*(1+Math.random()*5)+rnd()*5],1.9,[.18+rnd()*.2,-.10,rnd()*.3],Wd.leaf)}}}
 /* ---- sinematik ---- */
 /* çekim alanları: d süre, a/b başlangıç ve bitiş [göz, bakılan], bag: önceki çekimden kayarak geçiş (sn), ac/kap: karanlıktan açılma ve kararma (sn), egik: yatıklık, unvan: ekran yazısı, titre: el kamerası */
 function playCine(shots,done,o={}){cine={S:shots,i:-1,t:0,done,...o};nextShot();ui.cine&&ui.cine(true)}
 function nextShot(){S.pvp=null;for(const f of foes)f.r.gz=0;const c=cine;c.i++;c.t=0;const s=c.S[c.i];if(!s){cine=null;S.kar=1;ui.unvan&&ui.unvan(null);don=c.onc&&!over?{...c.onc,t:0}:null;for(const f of foes){f.r.ifade=null;if(f.r.st0){f.r.stance=f.r.st0;f.r.st0=null}}ui.cine&&ui.cine(false);ui.sub&&ui.sub('');c.done&&c.done();return}s.f&&s.f();ui.unvan&&ui.unvan(s.unvan||null);ui.sub&&ui.sub(s.t||'',s.w||'');if(!s.sus)konustur(s.w,s.t,s.d,s.yk)}
 function skip(){if(!cine)return;while(cine){const s=cine;cine.t=0;nextShot();if(cine&&cine!=s)break}}
 function stepCine(dt){const s=cine.S[cine.i];cine.t+=dt;s.u&&s.u(cine.t,dt);const k=mix(cine.t/s.d,sstep(0,1,cine.t/s.d),.6),v=x=>typeof x=='function'?x():x,a=v(s.a),b=v(s.b||s.a);let q=V.mix(a[1],b[1],k),e=V.mix(a[0],b[0],k);let fv=mix(s.fov?s.fov[0]:.92,s.fov?s.fov[1]:.86,k);const o=cine.o0!=cine.i?(cine.o0=cine.i,cine.bas=cine.onc):cine.bas;if(s.bag&&o&&cine.t<s.bag){const m=sstep(0,1,cine.t/s.bag);e=V.mix(o.e,e,m);q=V.mix(o.q,q,m);fv=mix(o.fv,fv,m)}cine.onc={e:e.slice(),q:q.slice(),fv};S.kar=(s.ac?sstep(0,s.ac,cine.t):1)*(s.kap?sstep(s.d,s.d-s.kap,cine.t):1);
  /* yakın çekimde yüz ışığı: yandan yumuşak ana ışık */if(s.yk){const z=V.norm(V.sub(e,q)),x=V.norm(V.cross([0,1,0],z)),y=s.yan>0?-1:1;dyn.push([...V.add(q,V.add(V.mul(z,.75),V.add(V.mul(x,.75*y),[0,.42,0]))),s.isik??(Wd.env.night?.62:.42),...(s.renk||(Wd.env.night?[.95,.80,.66]:[1,.86,.70]))])}
  const l=V.len(V.sub(q,e));
  /* el kamerası titremesi, mercek ve netlik */const tt=T*.9,sl=.0035*(s.titre??1)*Math.min(3,l)+shake*.6;shake*=.92;e[0]+=Math.sin(tt*1.3)*sl*.7;e[1]+=Math.sin(tt*1.7+1)*sl*.6;q[0]+=Math.sin(tt*1.1+2)*sl;q[1]+=Math.cos(tt*1.5)*sl*.8;/* kamera engeli: karakterlerin gövdesine girmez, duvarın arkasında kalmaz, yere batmaz */for(const f of foes){if(f.dis>.9||f.dead&&f.fade>.8)continue;const h=1.95*f.s,R0=(s.yk?.40:.52)*f.s;if(e[1]>h+.1)continue;const x=e[0]-f.p[0],z=e[2]-f.p[2],d=Math.hypot(x,z);if(d<R0){const k=R0/(d||1);if(d>.01){e[0]=f.p[0]+x*k;e[2]=f.p[2]+z*k}else e[2]+=R0}}
  {const D=V.sub(e,q),L=V.len(D);let k=1;if(L<7&&(s.yk||s.izle||s.yavas)){const n=V.mul(D,1/L),u=cast(q,n,L+.25);if(u<L+.2)k=Math.max(.38/L,(u-.2)/L)}cine.ck=cine.ci===cine.i?cine.ck+(k-cine.ck)*(k<cine.ck?.35:.06):k;cine.ci=cine.i;if(cine.ck<.999)e=V.mad(q,D,cine.ck);const y0=Wd.floor(e[0],e[2])+.12;if(e[1]<y0)e[1]=y0}
  camC=M.look(e,q);if(s.egik)camC=M.mul(camC,M.axis([0,0,1],s.egik*(1-.5*k)));fovC=fv;S.odak=mix(S.odak||l,l,s.t0==cine.i?.2:1);s.t0=cine.i;S.dof=s.dof??(l<2.6?.9:l<5?.45:.12);if(cine.t>=s.d)nextShot()}
 /* ---- bölüm arayüzü ---- */
 function api(){return{V,get pl(){return pl},get foes(){return foes},W:Wd,st,spots:Wd.spots,spawn,ai:{melee,guard},walk,step,turn,attack,dmg,heal,hurt,shoot,aimV,waves,puff,sfx,E,alert,props,get T(){return T},near,los,yawTo,d2,wrap,rnd,get slow(){return slowT},
  addWave:w=>waves.push({t:0,...w}),clearPrj(){prj=[]},prj:()=>prj,
  obj(t,p){obj={t,p};ui.obj&&ui.obj(t)},say(w,t,d=4){say={t:d};konustur(w,t,d);ui.sub&&ui.sub(t,w)},tut(t){tut=t;ui.tut&&ui.tut(t)},cine:playCine,after(t,f){timers.push({t,f})},
  int(o){ints.push({r:1.7,...o});return o},unint(id){ints=ints.filter(i=>i.id!=id)},prop(k,m,o={}){const p={k,m,...o};props.push(p);return p},col(o){addCol(o);navG=null;return o},uncol(o){const i=COL.indexOf(o);if(i>=0)COL.splice(i,1);navG=null},renav(){navG=null},
  read(t,b,f){paused=true;ui.read&&ui.read(t,b,()=>{paused=false;f&&f()})},check(n){cp=n;ui.check&&ui.check(no,n)},win(){end(true)},boss(f,n){ui.boss&&ui.boss(f,n)},music:k=>SFX.music(k),shake:v=>{shake=v},clearFoes(){foes=[]},face(p){pl.yaw=Math.atan2(-(p[0]-pl.p[0]),-(p[2]-pl.p[2]))},place(x,z,y){pl.p=[x,0,z];if(y!=null)pl.yaw=y},cekKart(k='parmak'){pl.st='draw';pl.tm=.10;timers.push({t:.9,f(){E.anim.iste(k)}})},hide(v){hidden=v},dyn:l=>dyn.push(l),rig:RIG,cardAt:()=>cards}}
 function start(n,c,u){const KD=[['ronin'],['muhafiz','yuzbasi'],['bekci'],['ren'],['golge']][n-1]||[];RIG.bosalt(KD);WORLDS.bosalt(CHAPTERS[n-1].world);for(const k of KD){RIG.build(k);RIG.build(k,1)}/* sahne ortasında duraksama olmasın */
  const sur=c&&n==no?stat:null;no=n;cp=c||0;if(ydK!=no+':'+cp)yd=0;ui=u;ch=CHAPTERS[n-1];R3D.hikaye();Wd=WORLDS.get(ch.world);COL.length=0;COL.push(...Wd.cols);Object.assign(ROOM,{x:70,h:60,back:-90,wet:null});WIND=0;
  S.saga=true;S.menu=null;S.env=Wd.env;S.static={...S.static0,m:Wd.mesh.m,shadowN:Wd.mesh.shadowN};S.sky=P().gok;S.kc=Wd.env.kc;S.amb=Wd.env.hand;S.grade=[1,1,1];S.hand.mirror=false;S.hand.key=V.norm([-.55,.62,.35]);S.bottles=[];S.shards=[];S.light.i=0;
  foes=[];prj=[];cards=[];ints=[];props=[];waves=[];timers=[];cine=null;obj=null;noise=[];navG=null;over=false;paused=false;hidden=false;tut='';st={};slowT=0;stat=sur||{hit:0,thr:0,kill:0,t:0,tam:!c};keys={};inp={mx:0,my:0};E.clear();pl=newPl();Wd.petal=ch.petal;Wd.leaf=ch.leaf;Wd.woody=ch.woody;Wd.kul=ch.kul;Wd.bocek=ch.bocek;Wd.toz=ch.toz;Wd.kus=ch.kus;agir=dur=0;kesik=[];don=null;S.kar=1;on=true;cam=view();SFX.music(Wd.env.music);G=api();ui.obj&&ui.obj('');ui.tut&&ui.tut('');ui.boss&&ui.boss(null);ch.start(G,cp)}
 function end(win){if(over)return;over=true;pl.armed=false;if(win)yd=0;else{const k=no+':'+cp;yd=k==ydK?Math.min(.4,yd+.08):.08;ydK=k}setTimeout(()=>{},0);timers.push({t:win?.4:1.2,f(){on=win?on:on;ui.end&&ui.end({win,no,cp,...stat,hp:Math.round(pl.hp)})},force:1})}
 function stop(){on=false;S.kar=1;S.dof=0;S.crom=0;S.saga=false;S.sky=null;S.sunC=null;S.flats=[];S.props=[];foes=[];prj=[];cards=[];cine=null}
 function update(dt){
  if(!on)return;T+=dt;if(paused)dt=0;S.time+=dt;agir=Math.max(0,agir-dt);dur=Math.max(0,dur-dt);const slowMo=over&&pl.hp<=0?.25:cine?(cine.S[cine.i].yavas||1):dur>0?.10:agir>0?.32:1;dt*=slowMo;stat.t+=cine||over?0:dt;slowT=Math.max(0,slowT-dt);
  for(const t of timers.slice())if((t.t-=dt/(t.force?slowMo:1))<=0){timers.splice(timers.indexOf(t),1);t.f()}
  if(!on)return;if(say&&!cine&&(say.t-=dt)<=0){say=null;ui.sub&&ui.sub('')}
  if(cine){stepCine(dt/slowMo);pl.v=[0,0,0];pl.sp=0}
  else if(!over){move(dt*(pl.sl>0?.55:1));pl.sl=Math.max(0,(pl.sl||0)-dt)}
  if(!cine||!on)camC=null;ch.upd&&!over&&ch.upd(G,dt);stepFoes(dt);noise.length=0;stepCards(dt);stepPrj(dt);
  if(over&&pl.hp<=0){S.kar=mix(S.kar??1,.45,Math.min(1,dt*2));pl.h=mix(pl.h,.35,Math.min(1,dt*3));pl.pitch=mix(pl.pitch,.25,Math.min(1,dt*2))}
  cam=camC||view();if(don&&!cine){don.t+=dt;const g=[cam[12],cam[13],cam[14]],bk=V.add(g,V.mul(M.dir(cam,[0,0,-1]),4)),uz=V.len(V.sub(don.e,g)),k=sstep(0,1,don.t/.85);if(uz<5.5&&don.ok!==false){if(don.ok==null){don.ok=los(don.e,g);if(!don.ok)don.t=0}if(don.ok&&k<1)cam=M.look(V.mix(don.e,g,k),V.mix(don.q,bk,k))}else don.ok=false;if(don.ok===false)S.kar=sstep(0,.45,don.t);if(don.t>=.85){don=null;S.kar=1}}if(camC){S.fov=fovC;S.yakin=.05;S.crom=-.012}else{S.dof=0;S.crom=0;S.yakin=1.4;S.fov=mix(1.18,1.26,clamp((pl.sp-2.9)/4,0,1))-(pl.armed?.05:0)-(agir>0?.10*sstep(0,.4,agir):0)}if(don&&don.ok)S.fov=mix(don.fv,S.fov,sstep(0,1,don.t/.85));S.cam=cam;
  /* karakterler baktıkları kişiye göz ucuyla döner */for(const f of foes)f.r.az=Math.hypot(cam[12]-f.p[0],cam[14]-f.p[2])>(S.fxq<1&&!camC?2.6:4.4)*(f.s||1);for(const f of foes)f.r.bakis=f.dead&&!f.kneel?null:camC?[cam[12],cam[13],cam[14]]:f.aware!==false&&d2(f.p,pl.p)<11?[pl.p[0],pl.h-.02,pl.p[2]]:null;S.sunC=[cam[12],0,cam[14]];S.hand.show=!cine&&!over&&!hidden&&!(don&&don.ok);/* düşman varken el atışa hazır durur; boşta kartla oynar */const dv=foes.some(f=>!f.dead&&f.aware!==false&&!f.kneel);E.anim.nisan(dv&&!cine&&pl.st=='ready'?.55:0);if(!cine&&!dv&&pl.st=='ready'&&!paused&&(pl.bos=(pl.bos||0)+dt)>7.5){pl.bos=0;E.anim.iste(['parmak','bak','oyna','ritim'][Math.random()*4|0])}if(dv||cine)pl.bos=0;if(!cine)hand(dt);E.pose();if(S.hand.show)E.aura(dt,14,.8);S.rim=S.suit.a.map(x=>x*.10);
  for(const f of foes)if(!f.r.head)RIG.draw(f.r,f.p,f.yaw,[]);draw();ambient(dt);E.parts(dt);
  /* etkileşim */
  let n=null;if(!cine&&!over){const f=M.dir(cam,[0,0,-1]);for(const i of ints){if(i.off)continue;const q=V.sub(i.p,[cam[12],cam[13],cam[14]]),d=Math.hypot(q[0],q[2]);if(d<i.r&&V.dot(V.norm(q),f)>.45&&(!n||d<n.d))n={i,d}}}if((n&&n.i)!=pl.near){pl.near=n&&n.i;ui.near&&ui.near(pl.near?pl.near.label:null)}
  SFX.frame(1,cards.some(c=>!c.loose&&!c.rest)?46:0,.5,0);hud()}
 let hT=0;function hud(){if(!ui.hud)return;const mk=[];if(!cine)for(const f of foes)if(!f.dead&&f.r.head){const s=E.project(V.add(f.r.head,[0,.34*f.s,0])),fr=V.dot(V.sub(f.r.head,[cam[12],cam[13],cam[14]]),M.dir(cam,[0,0,-1]))>0;mk.push({x:s[0],y:s[1],f:fr,hp:f.hp/f.max,sus:f.aware===false?f.sus:null,al:f.aware,boss:f.boss||f.big,clone:f.clone,a:fr?0:wrap(yawTo(pl.p,f.p)-Math.PI-pl.yaw),atk:f.st=='sal'&&!f.done})}
  let cmp=null;if(obj&&obj.p&&!cine){const q=[obj.p[0],0,obj.p[obj.p.length-1]];cmp={a:wrap(Math.atan2(-(q[0]-pl.p[0]),-(q[2]-pl.p[2]))-pl.yaw),d:d2(pl.p,q)}}
  ui.hud({hp:pl.hp/pl.max,en:pl.en/100,armed:pl.armed,cr:pl.cr,hid:pl.hid,cd:pl.cd,marks:mk,cmp,cine:!!cine,fire:!cine&&foes.some(f=>!f.dead&&f.aware!==false)})}
 const setCard=(l)=>{lvl=l||1};
 return{start,stop,update,throwAt,skip,dash,view:()=>cam,setCard,crouch(){if(pl){pl.cr=!pl.cr}},arm(){if(!on||over||cine)return;if(!pl.armed&&pl.en<40){ui.pop&&ui.pop('Enerji yetersiz','',null);return}pl.armed=!pl.armed;if(pl.armed){sfx('good',null,.18);st.armed=1}},
  act(){if(pl&&pl.near&&!cine&&!over&&!paused){const i=pl.near;if(i.once!==false){ints=ints.filter(x=>x!=i);pl.near=null;ui.near&&ui.near(null)}sfx('land',null,.5);if(pl.st=='ready')E.anim.iste('uzan');i.fn(i)}},stick(x,y){inp.mx=x;inp.my=y},look(dx,dy){if(!pl||cine||over)return;pl.yaw=wrap(pl.yaw-dx);pl.pitch=clamp(pl.pitch-dy,-1.15,1.1)},key(c,v){keys[c]=v},pause(v){paused=v},
  get on(){return on},get T(){return T},get pl(){return pl},get foes(){return foes},get obj(){return obj},get ints(){return ints},get cine(){return cine},get prj(){return prj},get waves(){return waves},get st(){return st},get over(){return over},get paused(){return paused},route,get cp(){return cp},get cards(){return cards},P}}
