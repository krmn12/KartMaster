/* ---------- SES: bütün sesler hesaplanarak üretilir, dosya indirilmez ---------- */
const SFX=(()=>{
 const R=rng(99);
 /* yapı taşları: titreşim kipleri ve süzülmüş gürültü */
 const make=(sr,dur,f)=>{const b=new Float32Array(Math.ceil(sr*dur));f(b,sr);const n=b.length,e=Math.min(n,sr*.01|0);for(let i=0;i<e;i++)b[n-1-i]*=i/e;let m=1e-6;for(const v of b)m=Math.max(m,Math.abs(v));for(let i=0;i<n;i++)b[i]*=.9/m;return b};
 const modes=(b,sr,t0,list)=>{for(const[f,a,d]of list){if(f>sr*.45)continue;const s=t0*sr|0,n=Math.min(b.length,s+d*7*sr|0),c=2*Math.cos(6.28319*f/sr),k=Math.exp(-1/(d*sr));let y1=0,y2=-Math.sin(6.28319*f/sr),e=a;for(let i=s;i<n;i++){const y=c*y1-y2;y2=y1;y1=y;b[i]+=y*e;e*=k}}};
 const noise=(b,sr,t0,dur,lo,hi,a,env)=>{let l=0,h=0;const s=t0*sr|0,n=dur*sr|0,kl=1-Math.exp(-6.283*hi/sr),kh=1-Math.exp(-6.283*lo/sr);for(let i=0;i<n&&s+i<b.length;i++){l+=((R()*2-1)-l)*kl;h+=(l-h)*kh;b[s+i]+=(l-h)*a*env(i/n)}};
 const dec=k=>t=>Math.exp(-t*k),bell=(p,q)=>t=>Math.pow(t,p)*Math.pow(1-t,q)*8;
 const DEF={
  glass:[3,1.0,(b,sr)=>{noise(b,sr,0,.03,2500,14000,1.6,dec(5));modes(b,sr,0,[[1240+R()*300,.35,.03],[2150+R()*400,.35,.045],[3380+R()*500,.3,.05]]);for(let i=0;i<85;i++){const t=Math.pow(R(),2.4)*.62,f=2300+R()*9000,a=.30*Math.exp(-t*4)*(.3+R());modes(b,sr,t,[[f,a,.006+R()*.035],[f*1.53,a*.5,.005+R()*.02],[f*2.31,a*.3,.004+R()*.01]])}noise(b,sr,.01,.35,3500,12000,.35,dec(6))}],
  tink:[6,.28,(b,sr)=>{const f=2800+R()*5200;modes(b,sr,0,[[f,1,.02+R()*.04],[f*1.47,.6,.02+R()*.02],[f*2.09,.4,.012],[f*2.9,.2,.008]])}],
  bottle:[3,.4,(b,sr)=>{const f=1500+R()*400;modes(b,sr,0,[[f,1,.05],[f*1.9,.6,.04],[f*2.8,.4,.025],[210,.9,.03],[340,.5,.02]]);noise(b,sr,0,.01,500,5000,.6,dec(4))}],
  metal:[3,1.6,(b,sr)=>{const k=.94+R()*.12;modes(b,sr,0,[[88,.7,.30],[143,.8,.36],[211,.7,.33],[322,.6,.28],[455,.5,.22],[701,.45,.17],[1120,.4,.10],[1710,.35,.07],[2630,.3,.045],[3900,.25,.025]].map(([f,a,d])=>[f*k*(1+(R()-.5)*.02),a,d]));noise(b,sr,0,.012,1500,9000,1,dec(5))}],
  lamp:[2,1.4,(b,sr)=>modes(b,sr,0,[[610,.7,.28],[985,.7,.32],[1630,.6,.24],[2480,.5,.16],[3720,.4,.09],[5300,.3,.05]])],
  wood:[3,.5,(b,sr)=>{const k=.9+R()*.2;modes(b,sr,0,[[128*k,1,.035],[205*k,.9,.03],[390*k,.6,.02],[720*k,.45,.013],[1350*k,.3,.008]]);noise(b,sr,0,.03,400,4500,.9,dec(6));for(let i=0;i<16;i++)noise(b,sr,.02+i*.0145,.007,700,4200,.32*Math.exp(-i*.24),bell(1,1))}],
  stone:[3,.2,(b,sr)=>{noise(b,sr,0,.016,1400,9000,1,dec(4));modes(b,sr,0,[[980+R()*300,.4,.008],[2100+R()*600,.3,.006]]);noise(b,sr,.03+R()*.02,.012,2000,8000,.35,dec(4))}],
  rubber:[1,.3,(b,sr)=>{modes(b,sr,0,[[78,1,.05],[131,.7,.035]]);noise(b,sr,0,.02,200,1600,.7,dec(4))}],
  soft:[2,.3,(b,sr)=>noise(b,sr,0,.13,90,900,1,dec(6))],
  land:[3,.25,(b,sr)=>{noise(b,sr,0,.018,900,6000,1,dec(4));noise(b,sr,.035+R()*.03,.014,1200,7000,.5,dec(4));noise(b,sr,.06,.12,1800,6000,.14,dec(4))}],
  throw:[3,.42,(b,sr)=>{let l=0,h=0;for(let i=0;i<b.length;i++){const t=i/b.length,f=500+2600*Math.exp(-Math.pow((t-.33)/.16,2));l+=((R()*2-1)-l)*(1-Math.exp(-6.283*f/sr));h+=(l-h)*(1-Math.exp(-6.283*f*.35/sr));b[i]+=(l-h)*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.02)),2.2)}noise(b,sr,.115,.008,1500,9000,.55,dec(4))}],
  slide:[2,.4,(b,sr)=>{noise(b,sr,0,.13,2200,8000,.5,bell(1,1));noise(b,sr,.16,.07,2600,9000,.45,bell(.6,1.4));noise(b,sr,.25,.01,1200,9000,1,dec(4));modes(b,sr,.25,[[1450,.25,.008]])}],
  good:[1,1.6,(b,sr)=>modes(b,sr,0,[[1318.5,.6,.30],[2637,.25,.18],[3990,.12,.08]])],
  /* isabet: kısa, tok ve parlak bir çınlama; art arda isabette perdesi yükselir. ıska: alçalan hava sesi ve sönük bir tok */
  isabet:[1,.75,(b,sr)=>{modes(b,sr,0,[[1046.5,.55,.16],[1568,.42,.13],[2093,.30,.10],[3136,.16,.06],[132,.9,.045]]);noise(b,sr,0,.010,2500,11000,.55,dec(5))}],
  iska:[2,.5,(b,sr)=>{let l=0,h=0;for(let i=0;i<b.length;i++){const t=i/b.length,f=1500*Math.exp(-t*3.2)+130;l+=((R()*2-1)-l)*(1-Math.exp(-6.283*f/sr));h+=(l-h)*(1-Math.exp(-6.283*f*.35/sr));b[i]+=(l-h)*Math.pow(1-t,1.6)*Math.min(1,t*30)*1.5}modes(b,sr,.03,[[92,.5,.05],[139,.3,.035]])}],
  win:[1,3.2,(b,sr)=>[[0,659.3],[.13,987.8],[.26,1318.5],[.42,1975.5]].forEach(([t,f])=>modes(b,sr,t,[[f,.6,.55],[f*2.003,.28,.32],[f*3.01,.14,.16],[f*4.17,.07,.07]]))],
  koto:[1,1.9,(b,sr)=>{ /* çekilmiş tel (Karplus-Strong), 220 Hz */const N=Math.round(sr/220),d=new Float32Array(N);for(let i=0;i<N;i++)d[i]=(R()*2-1)*(i<N*.5?1:.6);let k=0,p=0;for(let i=0;i<b.length;i++){const v=d[k],w=(v+p)*.5*.9965;p=v;d[k]=w;b[i]=v*Math.exp(-i/sr*1.1);k=(k+1)%N}}],
  flut:[1,2.2,(b,sr)=>{let ph=0,l=0;for(let i=0;i<b.length;i++){const t=i/sr,f=440*(1+.006*Math.sin(t*31)*Math.min(1,t*2)),e=Math.min(1,t*9)*Math.min(1,(2.2-t)*2);ph+=6.28319*f/sr;l+=((R()*2-1)-l)*.3;b[i]=(Math.sin(ph)+.28*Math.sin(ph*2)+.08*Math.sin(ph*3)+l*.16)*e}}],
  davul:[2,.9,(b,sr)=>{let ph=0;for(let i=0;i<b.length;i++){const t=i/sr;ph+=6.28319*(58+70*Math.exp(-t*26))/sr;b[i]+=Math.sin(ph)*Math.exp(-t*5.5)}noise(b,sr,0,.03,200,2600,.8,dec(5))}],
  simsek:[2,.9,(b,sr)=>{noise(b,sr,0,.05,900,12000,1.6,dec(3));for(let i=0;i<26;i++)noise(b,sr,.02+R()*R()*.5,.004+R()*.012,1200,11000,.9*R(),dec(3));let p=0;for(let i=0;i<b.length;i++){const s=i/sr;p+=(110+30*Math.sin(s*210))/sr;b[i]+=((p%1)*2-1)*.35*Math.exp(-s*9)*(R()<.7?1:.2)}noise(b,sr,.05,.6,60,500,.5,bell(.3,2.2))}],
  gong:[1,1.3,(b,sr)=>modes(b,sr,0,[[523,.7,.26],[1052,.4,.2],[1587,.28,.14],[2790,.2,.08],[4100,.12,.04]])],
  /* sinema katmanları: derin vuruş, kart geçişi, gerilim */
  derin:[1,1.9,(b,sr)=>{let ph=0;for(let i=0;i<b.length;i++){const t=i/sr;ph+=6.28319*(34+62*Math.exp(-t*9))/sr;b[i]+=Math.tanh(Math.sin(ph)*1.7)*Math.exp(-t*2.5)}noise(b,sr,0,.05,60,1500,.7,dec(4));noise(b,sr,.03,1.4,40,260,.5,dec(3))}],
  gecis:[2,.7,(b,sr)=>{let l=0,h=0;for(let i=0;i<b.length;i++){const t=i/b.length,f=260+2400*Math.exp(-Math.pow((t-.42)/.17,2));l+=((R()*2-1)-l)*(1-Math.exp(-6.283*f/sr));h+=(l-h)*(1-Math.exp(-6.283*f*.3/sr));b[i]=(l-h)*Math.pow(Math.sin(Math.PI*t),2.4)}}],
  ip:[2,.3,(b,sr)=>{noise(b,sr,0,.03,900,7000,1,dec(5));modes(b,sr,0,[[310,.7,.03],[520,.4,.02]]);noise(b,sr,.05,.14,500,3000,.25,dec(4))}],
  fici:[2,.8,(b,sr)=>{modes(b,sr,0,[[74,1,.09],[118,.9,.07],[196,.7,.05],[330,.4,.03]]);noise(b,sr,0,.05,150,2500,1,dec(5));for(let i=0;i<7;i++)noise(b,sr,.06+R()*.3,.015,500,3500,.3*R(),dec(4))}],
  puf:[2,.7,(b,sr)=>{noise(b,sr,0,.5,120,1400,1,bell(.4,2));noise(b,sr,0,.12,900,5000,.35,bell(.5,2))}],
  alev:[2,.8,(b,sr)=>{noise(b,sr,0,.7,90,900,1,bell(.5,1.6));for(let i=0;i<14;i++)noise(b,sr,R()*.6,.006,1200,6000,.5,dec(4))}],
  hata:[1,.5,(b,sr)=>modes(b,sr,0,[[196,.7,.12],[207,.7,.12],[392,.2,.06]])],
  can:[1,.8,(b,sr)=>{modes(b,sr,0,[[62,1,.12],[93,.8,.1]]);noise(b,sr,0,.06,100,900,.8,dec(4))}],
  su:[2,.8,(b,sr)=>{noise(b,sr,0,.35,400,5200,.9,bell(.35,2.4));for(let i=0;i<9;i++)modes(b,sr,.05+R()*.4,[[500+R()*900,.25,.018]])}],
  cark:[1,2.4,(b,sr)=>{for(let i=0;i<9;i++){const t=i*.25;modes(b,sr,t,[[96+R()*20,.8,.05],[170+R()*40,.5,.04]]);noise(b,sr,t,.05,200,1800,.5,dec(4))}noise(b,sr,0,2.3,300,2600,.18,bell(1,.6))}],
  kukre:[2,1.6,(b,sr)=>{let p1=0,p2=0,l=0;for(let i=0;i<b.length;i++){const t=i/sr,e=Math.min(1,t*8)*Math.pow(Math.max(0,1-t/1.6),1.3),f=(78+34*Math.sin(t*3))*(1+.06*Math.sin(t*170));p1+=f/sr;p2+=f*1.51/sr;l+=((R()*2-1)-l)*.12;b[i]=Math.tanh(((p1%1)*2-1)*.9+((p2%1)*2-1)*.6+l*2.4)*e}let q=0;for(let i=0;i<b.length;i++){q+=(b[i]-q)*.13;b[i]=q}}],
  dere:[1,5,(b,sr)=>{let a=0,c=0;for(let i=0;i<b.length;i++){a+=((R()*2-1)-a)*.22;c+=(a-c)*.03;b[i]=(a-c)*(1+.3*Math.sin(i/b.length*12.566))}const n=sr*.4|0,L=b.length-n;for(let i=0;i<n;i++)b[i]=b[i]*(i/n)+b[L+i]*(1-i/n);b.fill(0,L)}],
  adim:[4,.22,(b,sr)=>{noise(b,sr,0,.05,120,1100,1,dec(5));noise(b,sr,.03,.06,900,4200,.35,dec(4));modes(b,sr,0,[[88+R()*20,.5,.02]])}],
  adimT:[4,.22,(b,sr)=>{modes(b,sr,0,[[118+R()*30,1,.03],[196+R()*40,.6,.02],[420,.25,.01]]);noise(b,sr,0,.03,300,2600,.5,dec(5));if(R()<.5)noise(b,sr,.05,.08,500,1500,.10,bell(1,1))}],
  vurus:[3,.35,(b,sr)=>{noise(b,sr,0,.02,1500,9000,1,dec(4));modes(b,sr,0,[[132,1,.035],[210,.6,.025]]);noise(b,sr,.01,.09,250,1800,.8,dec(5))}],
  kilic:[3,.55,(b,sr)=>{let l=0,h=0;for(let i=0;i<b.length;i++){const t=i/b.length,f=900+4200*Math.exp(-Math.pow((t-.35)/.14,2));l+=((R()*2-1)-l)*(1-Math.exp(-6.283*f/sr));h+=(l-h)*(1-Math.exp(-6.283*f*.4/sr));b[i]+=(l-h)*Math.pow(Math.sin(Math.PI*t),3)*1.6}modes(b,sr,.12,[[2350,.10,.12],[3870,.07,.10],[5400,.04,.07]])}],
  surgu:[1,1.0,(b,sr)=>{noise(b,sr,0,.8,180,1500,.9,bell(.4,.7));for(let i=0;i<16;i++)modes(b,sr,i*.048,[[150+R()*60,.35,.015]]);modes(b,sr,.80,[[110,1,.05],[190,.6,.04]])}],
  alarm:[1,1.2,(b,sr)=>{for(const t of[0,.16,.32])modes(b,sr,t,[[880,.7,.10],[1320,.5,.08],[2210,.3,.05]])}],
  tas:[2,1.5,(b,sr)=>{noise(b,sr,0,1.3,50,420,1,bell(.4,1));noise(b,sr,0,1.2,500,2200,.16,bell(.5,1));for(let i=0;i<20;i++)modes(b,sr,R()*1.1,[[60+R()*70,.35,.03]]);modes(b,sr,1.25,[[52,1,.08]])}],
  ah:[3,.55,(b,sr)=>{let p=0,l1=0,l2=0;const f0=105+R()*30;for(let i=0;i<b.length;i++){const t=i/sr,e=Math.min(1,t*30)*Math.exp(-t*6.5);p+=f0*(1+.35*Math.exp(-t*9)-.4*t)/sr;const g=((p%1)*2-1)*.7+(R()*2-1)*.35;l1+=(g-l1)*.16;l2+=(l1-l2)*.22;b[i]=(l1-l2*.4)*e}}],
  air:[1,7,(b,sr)=>{let a=0,c=0;for(let i=0;i<b.length;i++){const t=i/b.length*6.28319;a+=((R()*2-1)-a)*.012;c+=(a-c)*.0016;b[i]=(a-c)*(1+.45*Math.sin(t)+.25*Math.sin(t*3+1))}const n=sr*.5|0,L=b.length-n;for(let i=0;i<n;i++)b[i]=b[i]*(i/n)+b[L+i]*(1-i/n);b.fill(0,L)}]
 };
 let ctx,master,lp,rev,spinG,spinF,spinO,hum,on=true;const bank={},last={},log=[];
 try{on=localStorage.getItem('cm.ses')!=='0'}catch(e){}
 const raw=(k,sr)=>{const[n,d,f]=DEF[k];return Array.from({length:n},()=>make(sr,d,f))};
 const ready={};let sr0=48000;
 /* örnekler yüklemeden sonra parça parça hazırlanır, atışta takılma olmaz */
 function prep(){const q=Object.keys(DEF);const go=()=>{const k=q.shift();if(!k)return;if(!ready[k])ready[k]=raw(k,sr0);setTimeout(go,10)};setTimeout(go,60)}
 function start(){
  if(ctx){if(on&&ctx.state!='running')ctx.resume();return}
  const C=self.AudioContext||self.webkitAudioContext;if(!C)return;try{ctx=new C()}catch(e){return}
  for(const k in DEF)bank[k]=(ready[k]||(ready[k]=raw(k,sr0))).map(d=>{const b=ctx.createBuffer(1,d.length,sr0);b.getChannelData(0).set(d);return b});
  master=ctx.createGain();master.gain.value=on?.9:0;const cp=ctx.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=5;cp.attack.value=.002;
  lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=18000;lp.connect(cp);cp.connect(master);master.connect(ctx.destination);
  /* boş salon yankısı */
  const n=ctx.sampleRate*1.3|0,ir=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<n;i++){const t=i/n;l+=((Math.random()*2-1)-l)*mix(.75,.12,t);d[i]=l*Math.exp(-t*6.5)*(i<ctx.sampleRate*.012?0:1)}}
  const cv=ctx.createConvolver();cv.buffer=ir;rev=ctx.createGain();rev.gain.value=.55;rev.connect(cv);cv.connect(lp);
  const loop=(b,g)=>{const s=ctx.createBufferSource(),v=ctx.createGain();s.buffer=b;s.loop=true;v.gain.value=g;s.connect(v);v.connect(lp);s.start();return[s,v]};
  const air=loop(bank.air[0],.10)[0];air.loopEnd=6.5;
  /* dönen kartın pırpırı: gürültü, dönüş hızında açılıp kapanır */
  const nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const s=ctx.createBufferSource();s.buffer=nb;s.loop=true;spinF=ctx.createBiquadFilter();spinF.type='bandpass';spinF.frequency.value=1100;spinF.Q.value=.9;const am=ctx.createGain();am.gain.value=.5;spinO=ctx.createOscillator();const od=ctx.createGain();od.gain.value=.5;spinO.connect(od);od.connect(am.gain);spinG=ctx.createGain();spinG.gain.value=0;s.connect(spinF);spinF.connect(am);am.connect(spinG);spinG.connect(lp);spinG.connect(rev);s.start();spinO.start();
  const ho=ctx.createOscillator();ho.type='sawtooth';ho.frequency.value=100;const hf=ctx.createBiquadFilter();hf.type='bandpass';hf.frequency.value=400;hum=ctx.createGain();hum.gain.value=0;ho.connect(hf);hf.connect(hum);hum.connect(lp);ho.start();
  if(ctx.state!='running'&&on)ctx.resume();if(mus)remusic();
 }
 /* cam: dinleyici matrisi; uzaklık ve yön duyulur */
 function play(k,o={}){log.push(k);if(log.length>400)log.shift();if(!ctx||!on)return;const t=ctx.currentTime,gap={tink:.022,stone:.05,land:.09,metal:.06,bottle:.05,soft:.08,rubber:.08}[k]||0;if(t-(last[k]??-9)<gap)return;last[k]=t;
  const L=bank[k];if(!L||!L.length)return;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=L[Math.random()*L.length|0];s.playbackRate.value=(o.rate||1)*(o.flat?1:.95+Math.random()*.1);let a=o.gain??1,pan=0;
  if(o.at&&o.cam){const d=V.sub(o.at,[o.cam[12],o.cam[13],o.cam[14]]),l=V.len(d);a/=1+l*.16;pan=clamp(V.dot(d,[o.cam[0],o.cam[1],o.cam[2]])/(l+.4),-.8,.8)}
  if(!isFinite(a+pan)){a=0;pan=0}
  g.gain.value=a;s.connect(g);let out=g;if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=pan;g.connect(p);out=p}out.connect(lp);if(!o.dry)out.connect(rev);s.start()}
 function frame(ts,spin,near,lamp){if(!ctx)return;const t=ctx.currentTime;lp.frequency.setTargetAtTime(ts<.35?mix(1400,9000,ts/.35):18000,t,.04);spinG.gain.setTargetAtTime(spin>3?clamp(spin/46,0,1)*.34*near:0,t,.03);spinO.frequency.setTargetAtTime(Math.max(.5,spin/Math.PI*mix(.5,1,ts)),t,.03);spinF.frequency.setTargetAtTime(700+spin*14*mix(.6,1,ts),t,.04);hum.gain.setTargetAtTime(lamp*.010,t,.02)}
 /* ---- müzik: beş sesli Japon dizisi üzerinde canlı üretilen ezgi ---- */
 let mus=null,mG=null,mOn=true,mT=0,mN=0,riv=null;try{mOn=localStorage.getItem('cm.muzik')!=='0'}catch(e){}
 const SCALE=[0,1,5,7,8],TUNE={koy:{k:-3,bpm:66},boss:{k:-5,bpm:112,boss:1},duello:{k:-2,bpm:100,boss:1},kale:{k:-7,bpm:58},tapinak:{k:2,bpm:50}};
 function note(k,semi,base,t,g,out){const s=ctx.createBufferSource(),v=ctx.createGain();s.buffer=bank[k][Math.random()*bank[k].length|0];s.playbackRate.value=Math.pow(2,semi/12)*base;v.gain.value=g;s.connect(v);v.connect(out);s.start(t)}
 function tickM(){if(!ctx||!mus||!on||!mOn||ctx.state!='running')return;const m=TUNE[mus],st=60/m.bpm/2;if(mT<ctx.currentTime)mT=ctx.currentTime+.08;
  while(mT<ctx.currentTime+.5){const b=mN%32,bar=mN>>3,r=(i)=>{const x=Math.sin((bar%8)*37.7+i*91.3+(bar%4>1?5:0))*43758.5;return x-Math.floor(x)},deg=i=>{const n=Math.floor(i);return SCALE[((n%5)+5)%5]+12*Math.floor(n/5)};
   if(m.boss){if(b%8==0||b%8==3||b%8==6)note('davul',0,b%8?1.2:1,mT,b%8?.5:.85,mG);if(b%4==2)note('davul',0,1.9,mT,.22,mG);if(r(b)<.62)note('koto',m.k+deg(Math.floor(r(b+9)*6)),b%16<8?1:.5,mT,.34,mG);if(b==0)note('flut',m.k+deg(Math.floor(r(3)*4)),1,mT,.12,mG)}
   else{if(b%8==0)note('koto',m.k-12+(bar%4==3?-4:bar%4==2?5:0),1,mT,.34,mG);if(r(b)<(b%2?.20:.50))note('koto',m.k+deg(Math.floor(r(b+17)*7)),1,mT+(Math.random()*.012),.17+.12*r(b+5),mG);if(b==0&&bar%8==0)note('davul',0,.8,mT,.20,mG);if(b%16==4&&r(77)<.55)note('flut',m.k+deg(2+Math.floor(r(b+31)*4)),1,mT,.055,mG)}
   mT+=st;mN++}}
 setInterval(tickM,180);
 function music(k){if(k==mus)return;mus=k;mN=0;mT=0;if(!ctx)return;if(!mG){mG=ctx.createGain();mG.connect(master);const sd=ctx.createGain();sd.gain.value=.5;mG.connect(sd);sd.connect(rev)}mG.gain.cancelScheduledValues(ctx.currentTime);mG.gain.setTargetAtTime(k&&mOn?.75:0,ctx.currentTime,.3);
  if(k&&!riv){const s=ctx.createBufferSource();riv=ctx.createGain();s.buffer=bank.dere[0];s.loop=true;s.loopEnd=4.6;riv.gain.value=0;s.connect(riv);riv.connect(lp);s.start()}if(riv)riv.gain.setTargetAtTime(k=='koy'?.05:0,ctx.currentTime,.5)}
 const remusic=()=>{const k=mus;mus=null;music(k)};
 function toggleM(){mOn=!mOn;try{localStorage.setItem('cm.muzik',mOn?'1':'0')}catch(e){}start();if(mG)mG.gain.setTargetAtTime(mOn&&mus?.75:0,ctx.currentTime,.1);return mOn}
 function toggle(){on=!on;try{localStorage.setItem('cm.ses',on?'1':'0')}catch(e){}start();if(master)master.gain.setTargetAtTime(on?.9:0,ctx.currentTime,.02);if(ctx&&on)ctx.resume();return on}
 document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():on&&ctx.resume()});
 return{prep,start,play,frame,toggle,music,toggleM,get mOn(){return mOn},get mus(){return mus},log,DEF,raw,get on(){return on},get ctx(){return ctx},get tap(){return lp}};
})();
