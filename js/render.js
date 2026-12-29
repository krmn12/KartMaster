/* ---------- ÇİZİM MOTORU (WebGL2, dış kütüphane yok) ---------- */
const cv=document.getElementById('gl'),$=i=>document.getElementById(i);
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const R3D=gl&&(()=>{
 const hdr=!!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,GL_HEAD+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  const u={};let n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);while(n--){const i=gl.getActiveUniform(p,n);u[i.name.replace('[0]','')]=[gl.getUniformLocation(p,i.name),i.type]}return{p,u}};
 let cur;const use=(P,o)=>{gl.useProgram(P.p);cur=P;set(o)};
 const set=o=>{for(const k in o){const u=cur.u[k],x=o[k];if(!u)continue;switch(u[1]){case gl.FLOAT:gl.uniform1f(u[0],x);break;case gl.FLOAT_VEC2:gl.uniform2fv(u[0],x);break;case gl.FLOAT_VEC3:gl.uniform3fv(u[0],x);break;case gl.FLOAT_VEC4:gl.uniform4fv(u[0],x);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(u[0],false,x);break;default:gl.uniform1i(u[0],x)}}};
 const mesh=(data,layout,idx,dyn)=>{const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
  const st=layout.reduce((s,x)=>s+x,0);let o=0;layout.forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,st*4,o*4);o+=n});
  if(idx){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW)}gl.bindVertexArray(null);let kur=null;if(st==13&&!dyn&&data.length){/* görünmeyeni atlamak için çevreleyen küre */const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<data.length;i+=13)for(let k=0;k<3;k++){const x=data[i+k];if(x<lo[k])lo[k]=x;if(x>hi[k])hi[k]=x}const c=lo.map((x,k)=>(x+hi[k])/2);kur=[c[0],c[1],c[2],Math.hypot(hi[0]-c[0],hi[1]-c[1],hi[2]-c[2])]}return{kur,a,b,n:idx?idx.length:(data.length||data/4)/st,i:!!idx}};
 const sil=m=>{if(!m||m.yok)return;m.yok=1;gl.deleteVertexArray(m.a);if(m.b)gl.deleteBuffer(m.b);if(m.ib)gl.deleteBuffer(m.ib)};
 /* bölgeli çizim: bakış dışındaki bölgeler atlanır, kalanlar yakından uzağa */const duzlem=v=>[[3,0,1],[3,0,-1],[3,1,1],[3,1,-1],[3,2,1],[3,2,-1]].map(([w,a,s])=>{const p=[v[w]+s*v[a],v[4+w]+s*v[4+a],v[8+w]+s*v[8+a],v[12+w]+s*v[12+a]],l=Math.hypot(p[0],p[1],p[2])||1;return p.map(x=>x/l)});
 const bolge=(m,n,vp,goz)=>{if(!m.par)return draw(m,n||undefined);const D=duzlem(vp),L=[];for(const p of m.par){let ok=1;for(const d of D)if(d[0]*p.c[0]+d[1]*p.c[1]+d[2]*p.c[2]+d[3]<-p.r){ok=0;break}if(ok){if(goz)p.z=Math.hypot(p.c[0]-goz[0],p.c[2]-goz[2])-p.r;L.push(p)}}if(goz)L.sort((a,b)=>a.z-b.z);gl.bindVertexArray(m.a);for(let i=0;i<L.length;i++){let{i0,n:k}=L[i];while(i+1<L.length&&L[i+1].i0==i0+k)k+=L[++i].n;gl.drawArrays(gl.TRIANGLES,i0,k)}};
 /* hareketli parça bu bakışta görünür mü (rüzgâr ve yüz oynaması için pay bırakılır) */const gorunur=(D,p)=>{const k=p.mesh.kur;if(!k)return true;const m=p.m,x=m[0]*k[0]+m[4]*k[1]+m[8]*k[2]+m[12],y=m[1]*k[0]+m[5]*k[1]+m[9]*k[2]+m[13],z=m[2]*k[0]+m[6]*k[1]+m[10]*k[2]+m[14],r=k[3]*Math.max(Math.hypot(m[0],m[1],m[2]),Math.hypot(m[4],m[5],m[6]),Math.hypot(m[8],m[9],m[10]))+.25;for(const d of D)if(d[0]*x+d[1]*y+d[2]*z+d[3]<-r)return false;return true};
 const draw=(m,n)=>{gl.bindVertexArray(m.a);m.i?gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0):gl.drawArrays(gl.TRIANGLES,0,n??m.n)};
 const P={};for(const[k,v,f]of[['bake','bakeV','bakeF'],['world','worldV','worldF'],['shad','shadV','shadF'],['card','cardV','cardF'],['hand','handV','handF'],['hshad','handShadV','shadF'],['ekip','ekipV','ekipF'],['eshad','ekipS','shadF'],['glass','glassV','glassF'],['part','partV','partF'],['menu','bakeV','menuF'],['flat','flatV','flatF'],['mote','moteV','moteF'],['hava','havaV','havaF'],['fx','bakeV','fxF'],['blur','bakeV','blurF'],['ek','bakeV','ekF'],['post','bakeV','postF']])P[k]=prog(SH[v],SH[f]);
 /* hikâye malzemeleri ve sis: ilk hikâye açılışında bir kez hazırlanır */let tA2=null,tB2=null;const hikaye=()=>{if(tA2)return;const M2=512,mk=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,10,gl.RGBA8,M2,M2,8);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D_ARRAY,e.TEXTURE_MAX_ANISOTROPY_EXT,4);return t},a=mk(),b=mk(),f=gl.createFramebuffer(),B=prog(SH.bakeV,SH.bake2F);P.sis=prog(SH.sisV,SH.sisF);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,M2,M2);for(let i=0;i<8;i++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,a,0,i);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,b,0,i);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);use(B,{uMat:i,uE:1/M2});full()}for(const t of[a,b]){gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)}gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);gl.deleteProgram(B.p);tA2=a;tB2=b};
 const quad=gl.createVertexArray(),full=()=>{gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLES,0,3)};
 const tex=(i,t,k=gl.TEXTURE_2D)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(k,t)};
 /* dokular */
 /* güçlü cihazda 1024'lük malzeme dokusu (altı katman, mipmap); zayıf cihazda 512 */const gucl=!(navigator.deviceMemory&&navigator.deviceMemory<4)&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096,N=gucl?1024:512,mk=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,Math.log2(N)+1,gl.RGBA8,N,N,6);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D_ARRAY,e.TEXTURE_MAX_ANISOTROPY_EXT,4);return t};
 const tA=mk(),tB=mk(),bf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,bf);gl.viewport(0,0,N,N);
 for(let i=0;i<6;i++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,tA,0,i);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,tB,0,i);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);use(P.bake,{uMat:i,uE:1/N});full()}
 for(const t of[tA,tB]){gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)}
 /* bölümlere girince altı katman bölüm malzemesiyle, çıkınca eskisiyle yeniden pişirilir; ek bellek kullanılmaz */let mal=0;const malzeme=k=>{if(mal==k)return;mal=k;if(k&&!P.bakeK)P.bakeK=prog(SH.bakeV,SH.bakeKF);for(const x of[gl.DEPTH_TEST,gl.BLEND,gl.CULL_FACE])gl.disable(x);for(let i=0;i<16;i++)tex(i,null,gl.TEXTURE_2D_ARRAY);gl.bindFramebuffer(gl.FRAMEBUFFER,bf);gl.viewport(0,0,N,N);for(let i=0;i<6;i++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,tA,0,i);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,tB,0,i);use(k?P.bakeK:P.bake,{uMat:i,uE:1/N});full()}for(const t of[tA,tB]){gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)}gl.bindTexture(gl.TEXTURE_2D_ARRAY,null)};
 const canvasTex=c=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);return t};
 const blank=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([10,8,18,255]));return t};
 /* gölge haritaları */
 const shadow=n=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,n,n);for(const[k,v]of[['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE'],['COMPARE_MODE','COMPARE_REF_TO_TEXTURE'],['COMPARE_FUNC','LEQUAL']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[v]);
  const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);return{t,f,n}};
 const sunB=shadow(2048),handS=shadow(1024);const ham=gl.createSampler();/* gölge haritasını karşılaştırmasız okumak için */gl.samplerParameteri(ham,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.samplerParameteri(ham,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.samplerParameteri(ham,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.samplerParameteri(ham,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.samplerParameteri(ham,gl.TEXTURE_COMPARE_MODE,gl.NONE);gl.bindSampler(15,ham);
 let sunS=sunB,sunK=null;/* düşük kalitede hikâye gölgesi 1024 */
 /* çizim hedefleri */
 const CF=hdr?gl.RGBA16F:gl.RGBA8;let T=null;
 const samples=Math.min(4,...[gl.getInternalformatParameter(gl.RENDERBUFFER,CF,gl.SAMPLES)[0]||0,gl.getInternalformatParameter(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,gl.SAMPLES)[0]||0]);
 const target=(w,h,fmt,depth)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,fmt,w,h);const q=depth?gl.NEAREST:gl.LINEAR;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,q);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,q);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
 function resize(w,h){
  if(T&&T.w==w&&T.h==h)return;if(T){T.tx.forEach(t=>gl.deleteTexture(t));T.rb.forEach(t=>gl.deleteRenderbuffer(t));T.fb.forEach(t=>gl.deleteFramebuffer(t))}
  const qw=Math.max(1,w>>2),qh=Math.max(1,h>>2);T={w,h,qw,qh,rb:[gl.createRenderbuffer(),gl.createRenderbuffer()],fb:[0,1,2,3,4].map(()=>gl.createFramebuffer()),tx:[target(w,h,CF),target(w,h,gl.DEPTH_COMPONENT24,1),target(qw,qh,CF),target(qw,qh,CF),target(Math.max(1,w>>1),Math.max(1,h>>1),CF)]};
  gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb[0]);[[CF,gl.COLOR_ATTACHMENT0],[gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]].forEach(([f,a],i)=>{gl.bindRenderbuffer(gl.RENDERBUFFER,T.rb[i]);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,f,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,T.rb[i])});
  gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb[1]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,T.tx[0],0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,T.tx[1],0);
  for(let i=2;i<5;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb[i]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,T.tx[i],0)}
 }
 const resolve=m=>{gl.bindFramebuffer(gl.READ_FRAMEBUFFER,T.fb[0]);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,T.fb[1]);gl.blitFramebuffer(0,0,T.w,T.h,0,0,T.w,T.h,m,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb[0])};
 const I4=M.tr([0,0,0]),Z3=[0,0,0],Z4=[0,0,0,0];
 let SUN=V.norm([-.72,.44,-.5]);const SUN0=SUN,sc=[-.2,1,-5],SUNM0=M.mul(M.ortho(6.2,4.6,1,20),M.inv(M.look(V.mad(sc,SUN,10),sc)));
 const gs={s:false,e:null,c:null,m:null};
 /* S: {cam,fov,static,cards,bottles,shards,hand,time} */
 function render(S){
  if(!S.menu)malzeme(S.saga&&S.kule&&S.env.ayD?1:0);
  const w=T.w,h=T.h,VPm=M.persp(S.fov,w/h,.05,64),view=M.inv(S.cam),VP=M.mul(VPm,view),eye=[S.cam[12],S.cam[13],S.cam[14]];
  /* güneş/ay yönü ve gölge alanı ortama göre; hikâyede oyuncuyu izler */
  const SG=S.saga&&S.env.ay&&(S.fxq??2)<1?sunK||(sunK=shadow(1024)):sunB;if(SG!=sunS){sunS=SG;gs.e=null}
  let SUNM=SUNM0;SUN=S.env.dir||SUN0;/* hikâyede gölge haritası iki karede bir çizilir; arada son harita kendi matrisiyle kullanılır */const gEs=S.saga&&S.env.ay&&!S.kule&&S.pvp&&gs.e==S.env?(gs.s=!gs.s)&&S.sunC&&gs.c&&Math.hypot(S.sunC[0]-gs.c[0],S.sunC[2]-gs.c[2])<.5:false;if(gEs)SUNM=gs.m;else if(S.sunC){const v=M.look(V.mad([0,0,0],SUN,1),[0,0,0]),iv=M.inv(v),g=22/sunS.n,q=M.pt(iv,S.sunC),c=M.pt(v,[Math.round(q[0]/g)*g,Math.round(q[1]/g)*g,q[2]]);SUNM=M.mul(M.ortho(11,11,1,46),M.inv(M.look(V.mad(c,SUN,22),c)))}
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE);gl.depthMask(true);
  /* güneş gölgesi */if(!gEs){gs.e=S.env;gs.c=S.sunC&&S.sunC.slice();gs.m=SUNM;
  gl.bindFramebuffer(gl.FRAMEBUFFER,sunS.f);gl.viewport(0,0,sunS.n,sunS.n);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.CULL_FACE);
  if(!S.menu){
  use(P.shad,{uVP:SUNM,uM:I4,uDither:0});bolge(S.static.m,S.static.shadowN,SUNM);const DG=duzlem(SUNM);for(const p of S.props||[])if(!p.ns&&(!S.saga||gorunur(DG,p))){set({uM:p.m});draw(p.sm||p.mesh)}
  if(!S.saga)for(const l of S.lamps){set({uM:l.m});draw(S.lampMesh)}
  for(const c of S.cards)if(!c.held){set({uM:c.m});draw(S.cardMesh)}
  set({uDither:1});for(const b of S.bottles)if(!b.broken){set({uM:b.m});draw(S.bottleMesh)}set({uM:I4});for(const s of S.shards)draw(s.mesh,s.n);}}
  /* el gölgesi */
  const H=S.hand;let HM=I4,key=H.key;
  if(H.show){const c=H.center;HM=M.mul(M.ortho(.17,.17,.05,.9),M.inv(M.look(V.mad(c,key,.45),c)));
   gl.bindFramebuffer(gl.FRAMEBUFFER,handS.f);gl.viewport(0,0,handS.n,handS.n);gl.clear(gl.DEPTH_BUFFER_BIT);
   use(P.hshad,{uVP:HM,uM:H.m,uBone:H.bones,uDither:0});if(!S.yalniz){draw(S.saga&&!S.kule||(S.fxq??2)<1?S.handLod:S.handMesh);if(!S.kolsuz)draw(S.sleeveMesh)}const EK=S.ekip||[];if(EK.length){use(P.eshad,{uVP:HM,uM:H.m,uBone:H.bones,uDither:0});for(const m of EK)draw(m)}
   use(P.shad,{uVP:HM,uDither:0});for(const c of S.cards)if(c.held){set({uM:c.m});draw(S.cardMesh)}}
  /* opak sahne */
  gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb[0]);gl.viewport(0,0,w,h);gl.clearColor(1.9,1.6,1.2,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.CULL_FACE);
  tex(0,sunS.t);tex(15,sunS.t);tex(1,handS.t);tex(2,tA,gl.TEXTURE_2D_ARRAY);tex(3,tB,gl.TEXTURE_2D_ARRAY);tex(4,S.front);tex(5,S.back);tex(9,S.decal);tex(11,S.backdrop);if(tA2){tex(13,tA2,gl.TEXTURE_2D_ARRAY);tex(14,tB2,gl.TEXTURE_2D_ARRAY)}const SN=S.saga&&S.env.ay,KU=SN&&S.kule&&S.env.ayD;
  const G={uVP:VP,uEye:eye,uSun:SUN,uSunM:SUNM,uShadow:0,uHS:1,uKey:key,uHandM:HM,uLP:S.light.p,uLD:S.light.d,uLI:S.light.i,uKC:S.kc,uAmbT:S.amb,uRimC:S.rim,uSuit:S.suit.on,uDk:S.suit.dk?1:0,uGC:S.suit.c,uGA:S.suit.a,uDecal:9,uPulse:.5+.5*Math.sin(S.time*3.2),uSC:S.sim?S.env.sun.map(v=>v+6*S.sim):S.env.sun,uSim:S.sim||0,uGok:S.env.gok||0,uDag:S.env.dag||[0,1,0,0],uYag:S.env.hava&&S.env.hava.k==1?1:0,uHz:S.env.haze,uNight:S.env.night,uPL:S.env.pl,uPC:S.env.pc,uAW:S.env.amb,uTime:S.time,uBd:11,uSkA:S.env.skA||Z3,uSkB:S.env.skB||Z3,uFx:Z4,uWet:S.menu?0:S.env.wet||0,uYk:S.yakin||1.4,uDis:S.saga?1:0,uQ:S.menu?0:S.fxq??2,uSis:SN?[S.env.sis[0],S.env.sis[1],0,S.time*.05]:Z4,uAy:SN||Z4,uKen:SN&&S.env.ken||Z4,uAyD:KU?[...S.env.ayD,1]:[SUN[0],SUN[1],SUN[2],0],uGD:15,uYum:KU&&(S.fxq??2)>1?1:0,uKr:0,uUst:KU&&S.env.ust||Z4,uSB:KU?[S.uzak+9,S.uzak+.6,S.uzak+17,0]:[0,1.2,13,0]};
  if(S.duz){gl.clearColor(...S.duz,1);gl.clear(gl.COLOR_BUFFER_BIT)}else if(S.menu){gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);tex(10,S.bg);const as=w/h,ia=941/1672;use(P.menu,{uBg:10,uCov:as<ia?[as/ia,1]:[1,ia/as],uTime:S.time,uDim:S.menu.dim,uAc:S.menu.ac,uAcP:S.menu.acP});full();gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE)}
  if(H.show){gl.frontFace(H.mirror?gl.CW:gl.CCW);if(!S.yalniz){use(P.hand,{...G,uAz:SN&&(S.fxq??2)<1?1:0,uM:H.m,uBone:H.bones,uNail:H.nailM,uNS:H.nailS,uJ:H.joints,uVein:H.veins,uCloth:0});draw((S.fxq??2)<1?S.handLod:S.handMesh);set({uCloth:1});gl.disable(gl.CULL_FACE);if(!S.kolsuz)draw(S.sleeveMesh);}gl.disable(gl.CULL_FACE);if(S.ekip&&S.ekip.length){use(P.ekip,{...G,uM:H.m,uBone:H.bones,uKapali:0});for(const m of S.ekip)draw(m)}gl.frontFace(gl.CCW)}
  gl.disable(gl.CULL_FACE);use(P.card,{...G,uF:4,uK:5,uAlpha:1,uGlow:S.glow,uFoil:S.foil});for(const c of S.cards){set({uM:c.m,uHeld:c.held?1:0,uBend:c.bend||0});draw(S.cardMesh)}
  gl.enable(gl.CULL_FACE);if(!S.menu){use(P.world,{...G,uA:2,uB:3,uA2:13,uB2:14,uM:I4,uGlow:S.env.glow,uYuzA:0,uKr:KU?.30:0});bolge(S.static.m,0,VP,eye);if(KU)set({uKr:1});if(!S.saga)S.lamps.forEach((l,i)=>{set({uM:l.m,uGlow:i?0:S.light.on});draw(S.lampMesh)});const DV=duzlem(VP);for(const p of S.props||[]){if(S.saga&&!gorunur(DV,p))continue;set({uM:p.m,uGlow:p.glow||0,uFx:p.fx||Z4,uYuz:p.yuz||Z4,uYuzA:p.yuz?p.yuzA||1:0});if(p.ters)gl.frontFace(gl.CW);draw(p.mesh);if(p.ters)gl.frontFace(gl.CCW)}if(S.sky){gl.disable(gl.CULL_FACE);set({uM:M.tr(eye),uFx:Z4,uKr:0});draw(S.sky)}}
  /* hızlı dönüşün izi: kartın önceki açıları saydam olarak */
  if(S.ghosts&&S.ghosts.length){gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.depthMask(false);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,4);
   use(P.card,{...G,uF:4,uK:5,uHeld:S.menu?1:0,uBend:.15,uGlow:S.glow,uFoil:S.foil});for(const c of S.ghosts){set({uM:c.m,uAlpha:c.a});draw(S.cardMesh)}
   gl.disable(gl.POLYGON_OFFSET_FILL);gl.disable(gl.BLEND);gl.depthMask(true);gl.enable(gl.CULL_FACE)}
  /* cam */
  resolve(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);tex(6,T.tx[0]);use(P.glass,{...G,uScene:6,uRes:[w,h],uV:view,uM:I4});
  const bs=S.menu?[]:S.bottles.filter(b=>!b.broken),gp=!S.menu&&S.camlar||[];
  for(const back of[1,0]){gl.cullFace(back?gl.FRONT:gl.BACK);gl.depthMask(!back);for(const b of bs){set({uM:b.m,uTint:b.tint,uThick:back?.75:1,uBack:back});draw(S.bottleMesh)}for(const g of gp){set({uM:g.m,uTint:g.tint,uThick:back?1.1:1.7,uBack:back});draw(g.mesh)}if(back&&(bs.length||gp.length)){resolve(gl.COLOR_BUFFER_BIT);set({uScene:6})}}
  gl.cullFace(gl.BACK);gl.disable(gl.CULL_FACE);set({uM:I4,uThick:.55,uBack:0});if(!S.menu)for(const s of S.shards){set({uTint:s.tint});draw(s.mesh,s.n)}gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK)
  /* parçacıklar ve havadaki toz */
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.depthMask(false);const px=h/(2*Math.tan(S.fov/2));
  if(S.flats&&S.flats.length){gl.disable(gl.CULL_FACE);use(P.flat,{uVP:VP,uTime:S.time});for(const f of S.flats){set({uM:f.m,uC:f.c});draw(f.mesh)}}
  if(S.partN){use(P.part,{uVP:VP,uPx:px});gl.bindVertexArray(S.partMesh.a);gl.drawArrays(gl.POINTS,0,S.partN)}
  if(SN&&(S.fxq??2)>0&&P.sis){gl.disable(gl.CULL_FACE);tex(7,T.tx[1]);use(P.sis,{...G,uDepth:7,uInv:M.inv(VP),uRes:[w,h],uSag:M.dir(S.cam,[1,0,0])});gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLES,0,6*(KU?((S.fxq??2)>1?14:8):(S.fxq??2)>1?20:10))}
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ZERO,gl.ONE);if(!S.menu){use(P.mote,{...G,uTime:S.time,uPx:px});gl.bindVertexArray(quad);gl.drawArrays(gl.POINTS,0,170)}
  if(!S.menu&&S.env.hava&&S.env.hava.k){const H=S.env.hava,n=(S.fxq??2)>1?H.n:H.n*.5|0;use(P.hava,{...G,uTime:S.time,uPx:px,uTur:H.k,uRuz:H.r||0});gl.bindVertexArray(quad);H.k==1?gl.drawArrays(gl.LINES,0,n*2):gl.drawArrays(gl.POINTS,0,n)}
  gl.disable(gl.BLEND);gl.depthMask(true);
  resolve(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  /* son işlemler */
  gl.disable(gl.DEPTH_TEST);gl.viewport(0,0,T.qw,T.qh);tex(7,T.tx[1]);
  gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb[2]);use(P.fx,{...G,uScene:6,uDepth:7,uInv:M.inv(VP),uShaft:S.menu?0:S.env.shaft});full();
  for(const[a,b,d]of[[2,3,[1,0]],[3,2,[0,1]],[2,3,[2.2,0]],[3,2,[0,2.2]]]){gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb[b]);tex(8,T.tx[a]);use(P.blur,{uT:8,uD:[d[0]/T.qw,d[1]/T.qh]});full()}
  const fq=S.menu||!hdr?0:S.fxq??2,iv=M.inv(VP),hw=Math.max(1,w>>1),hh=Math.max(1,h>>1);if(fq){gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb[4]);gl.viewport(0,0,hw,hh);use(P.ek,{...G,uScene:6,uDepth:7,uInv:iv,uVPm:VP,uRes:[hw,hh],uWet:fq>1?S.env.wet||0:0});full()}
  /* önceki karenin görüşü: sahne değişince sıfırlanır */const pv=S.pvp&&S.pvT==S.static&&S.pvF==S.fovK?S.pvp:VP;S.pvp=VP;S.pvT=S.static;S.pvF=S.fovK;
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);tex(8,T.tx[2]);tex(12,T.tx[4]);use(P.post,{uScene:6,uFx:8,uEk:12,uDepth:7,uInv:iv,uPVP:pv,uEye:eye,uYk:S.yakin||1.4,uQ:fq,uOdak:S.odak||6,uDof:fq>1?S.dof||0:0,uCrom:S.menu?0:(S.crom||0)+(SN?.016:.02),uRes:[w,h],uTime:S.time,uTone:S.menu?1:0,uGrade:S.grade,uKar:S.kar??1,uSin:KU?2:SN?1:0,uHuz:SN?V.mul(S.env.sun,1/Math.max(...S.env.sun)):[1,.8,.55],uGlg:SN?S.env.glg:Z3,uIsk:SN?S.env.isk:Z3});full();
  for(let i=0;i<16;i++){tex(i,null)}
 }
 return{hikaye,sil,mesh,guncel(t,c){gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D)},canvasTex,blank,freeTex:t=>gl.deleteTexture(t),resize,render,SUN:SUN0,hdr,samples,sub:(m,d,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,d,0,n)},free:m=>{gl.deleteBuffer(m.b);gl.deleteVertexArray(m.a)}};
})();
