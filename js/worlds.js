/* ---------- HİKÂYE HARİTALARI: beş ayrı dünya. Ölçü metre, oyuncu -Z yönünde ilerler ---------- */
const WORLDS=(()=>{
 const wood=[.62,.46,.36],dark=[.36,.27,.23],red=[1.5,.30,.20],stone=[.62,.64,.70],W=2,PL=[1,1,1];
 /* ortak yapı parçaları */
 function kit(seed){
  const K=geoKit(seed),{box,lathe,quad,tube,poly,at,col,R}=K,Q={...K,lights:[],flames:[],spots:{}};
  Q.ground=(x0,x1,z0,z1,l,sc,c,y=0)=>{if(z0>z1)[z0,z1]=[z1,z0];const n=6;for(let i=0;i<n;i++)for(let k=0;k<n;k++){const a=mix(x0,x1,i/n),b=mix(x0,x1,(i+1)/n),e=mix(z0,z1,k/n),f=mix(z0,z1,(k+1)/n);quad([[a,y,f],[b,y,f],[b,y,e],[a,y,e]],[0,1,0],[[a/sc,f/sc],[b/sc,f/sc],[b/sc,e/sc],[a/sc,e/sc]],c,1,l)}};
  Q.solid=(c,h,l,sc,cl,mat='wood',o)=>{box(c,h,l,sc,cl,o);col({c,h,mat,ry:o&&o.ry||0})};
  Q.light=(x,y,z,i,c=[1,.52,.20])=>Q.lights.push([x,y,z,i,...c]);
  Q.slabs=(x0,x1,z0,z1,s=.62,c=[.85,.9,.98])=>{let i=0;for(let z=z0;z<z1;z+=s,i++)for(let x=x0+(i%2)*s*.5;x<x1;x+=s)box([x,-.028+R()*.012,z],[s*.455,.04,s*.44],0,1.1,c.map(v=>v*(.85+R()*.3)),{ry:(R()-.5)*.07})};
  /* kâğıt pencere */
  Q.shoji=(x,y,z,w,h,ao=.8,nx=3,ny=3)=>{box([x,y,z],[w,h,.012],11,1,[1,.48,.13],{ao});for(let i=0;i<=nx;i++)box([x-w+i*2*w/nx,y,z+.016],[i%nx?.008:.022,h+.02,.01],W,.5,dark);for(let i=0;i<=ny;i++)box([x,y-h+i*2*h/ny,z+.016],[w+.02,i%ny?.008:.022,.01],W,.5,dark)};
  Q.roof=(x,y,z,w,d,o=.4,h=.62,c=[.20,.24,.36])=>{const a=Math.atan2(h,d+o),L=Math.hypot(h,d+o)/2;for(const s of[1,-1]){const cy=y+h/2,cz=z+s*(d+o)/2;box([x,cy,cz],[w+o,.04,L],3,.6,c,{rx:s*a});for(let i=0;i<=(w+o)*2/.22;i++)box([x-w-o+i*.22,cy+.05,cz],[.022,.024,L],3,.6,c.map(v=>v*.75),{rx:s*a})}box([x,y+h+.03,z],[w+o+.05,.07,.09],3,.6,c.map(v=>v*.75));for(const s of[-1,1])box([x+s*(w+o),y+h*.35,z],[.03,h*.3,d*.5],W,.6,dark)};
  /* köy evi: yönü +Z */
  Q.house=(w,h,d,f,ao=.75)=>{box([0,h/2,0],[w,h/2,d],W,.8,[.50,.36,.29]);col({c:[0,h/2,0],h:[w,h/2,d],mat:'wood'});for(const s of[-1,1])box([s*w,h/2,d],[.06,h/2,.06],W,.6,dark);box([0,.16,d+.22],[w+.1,.05,.28],W,.6,wood);box([0,h*.52,d+.02],[w,.04,.04],W,.6,dark);
   for(let i=0;i<f;i++){const px=-w+(i+.5)*2*w/f,pw=w/f*.64;Q.shoji(px,h*.29,d+.006,pw,h*.17,ao*(.6+R()*.5));Q.shoji(px,h*.75,d+.006,pw,h*.13,ao*(.6+R()*.5))}
   Q.roof(0,h*.50,d*.62,w,d*.55,.35,.36);Q.roof(0,h,0,w,d,.5,.8);Q.light(0,1.3,d+1.0,1.0)};
  Q.stoneLamp=(x,z,i=1.1)=>{lathe([x,0,z],[[.17,0],[.17,.08],[.07,.13],[.065,.72],[.15,.78],[.15,.84],[0,.84]],0,.6,stone,8);box([x,.94,z],[.085,.095,.085],11,1,[1,.50,.14],{ao:.95});for(const a of[-1,1])for(const b of[-1,1])box([x+a*.09,.94,z+b*.09],[.016,.10,.016],0,.5,stone);lathe([x,1.03,z],[[.23,0],[.20,.04],[.06,.15],[.035,.23],[0,.24]],0,.6,stone,8);col({c:[x,.6,z],r:.16,hy:.6,mat:'stone'});Q.light(x,1.0,z,i)};
  Q.lantern=(x,y,z,c=[1,.34,.10],i=.9)=>{lathe([x,y-.27,z],[[.045,0],[.10,.04],[.125,.13],[.10,.22],[.045,.27]],11,1,c,16);for(const k of[-.275,0])lathe([x,y+k,z],[[0,0],[.052,0],[.052,.02],[0,.02]],3,.4,[.1,.1,.1],12);box([x,y+.16,z],[.004,.15,.004],3,1,[.1,.1,.1]);if(i)Q.light(x,y-.15,z,i,[1,.42,.16])};
  Q.torii=(z,w=1.7,h=3.3,c=red)=>{for(const x of[-w,w]){lathe([x,0,z],[[.14,0],[.13,.02],[.105,h-.1],[0,h-.09]],W,.6,c,16);lathe([x,0,z],[[.20,0],[.20,.2],[0,.21]],0,.5,[.35,.35,.38],16);col({c:[x,h/2,z],r:.14,hy:h/2,mat:'wood'})}box([0,h*.80,z],[w+.25,.07,.06],W,.7,c);box([0,h,z],[w+.55,.09,.09],W,.7,c);box([0,h+.13,z],[w+.72,.04,.14],W,.7,[.28,.26,.30]);box([0,h*.9,z],[.13,h*.055,.035],W,.6,[.9,.6,.3])};
  Q.tree=(x,z,h,n,o={})=>{const tips=[],bc=o.bark||[.30,.20,.20],seg=(p,q,r)=>{const d=V.sub(q,p),l=V.len(d);box(V.mul(V.add(p,q),.5),[r,l/2*1.06,r],W,.5,bc,{rz:-Math.atan2(d[0],Math.hypot(d[1],d[2])),rx:Math.atan2(d[2],d[1])})};
   const go=(p,d,l,r,k)=>{const q=V.mad(p,V.norm(d),l);seg(p,q,r);if(k<=2)tips.push(q);if(k)for(let i=0;i<3;i++)go(q,V.add(d,[(R()-.5)*1.7,(R()-.35)*.9,(R()-.5)*1.7]),l*.74,r*.6,k-1)};go([x,0,z],[(R()-.5)*.3,1,(R()-.5)*.3],h*.42,.12,3);col({c:[x,1,z],r:.17,hy:1,mat:'wood'});
   const cl=o.c||[1.0,.27,.52];for(let i=0;i<n;i++){const c=tips[R()*tips.length|0],q=[c[0]+(R()+R()-1)*.55,c[1]+(R()+R()-1)*.42,c[2]+(R()+R()-1)*.55],s=(.024+R()*.026)*(o.s||1),u=V.norm([R()-.5,R()-.5,R()-.5]),w=V.norm(V.cross(u,[.3,1,.2])),e=V.cross(u,w),sh=.6+R()*.8,P=[[-1,-.6],[.2,-1],[1,.3],[-.3,1]].map(([a,b])=>V.add(q,V.add(V.mul(w,a*s),V.mul(e,b*s)))),U=[[0,0],[.1,0],[.1,.1],[0,.1]],cc=cl.map(v=>v*sh),up=V.norm(V.add(u,[0,.8,.2]));quad(P,up,U,cc,o.ao||.16,11);quad(P.slice().reverse(),up,U,cc,o.ao||.16,11)}};
  Q.bush=(x,z,r,n=130,c=[.30,.55,.24],h=.8)=>{for(let i=0;i<n;i++){const a=R()*6.283,d=Math.sqrt(R())*r,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,l=h*(.6+R()*.5),b=R()*6.283,w=.020+R()*.014,k=(R()-.5)*.35,P=[[px-Math.cos(b)*w,0,pz-Math.sin(b)*w],[px+Math.cos(b)*w,0,pz+Math.sin(b)*w],[px+k,l,pz+k*.6]],cc=c.map(v=>v*(.6+R()*.8));for(const t of[P,[P[1],P[0],P[2]]])for(const p of t)K.v(p,[0,.9,.4],[p[0],p[1]],cc,1,5)}};
  Q.fence=(x0,z0,x1,z1,h=1.5,c=[.75,.62,.38])=>{const L=Math.hypot(x1-x0,z1-z0),ry=-Math.atan2(z1-z0,x1-x0);at((x0+x1)/2,(z0+z1)/2,ry,()=>{for(let i=0;i<L/.11;i++)box([-L/2+i*.11,h/2,0],[.036,h/2*(1+(R()-.5)*.05),.03],W,.4,c.map(v=>v*(.75+R()*.4)));for(const y of[.3,h-.25])box([0,y,.045],[L/2,.03,.02],W,.4,c);col({c:[0,h/2+.6,0],h:[L/2,h/2+.6,.07],mat:'wood'})})};
  Q.cole=(x,z,r,h,c,l=0)=>{lathe([x,0,z],[[r*1.45,0],[r*1.45,.18],[r*1.15,.28],[r,.34],[r*.94,h-.4],[r*1.2,h-.25],[r*1.45,h-.2],[r*1.45,h],[0,h]],l,1.1,c,18);col({c:[x,h/2,z],r:r*1.1,hy:h/2,mat:'stone'})};
  Q.brazier=(x,z,c=[1,.45,.12],i=1.7,h=.9)=>{lathe([x,0,z],[[.20,0],[.19,.05],[.05,.10],[.045,h-.2],[.12,h-.15],[.25,h],[.23,h],[.10,h-.08],[0,h-.08]],3,.5,[.55,.48,.42],16);col({c:[x,h/2,z],r:.18,hy:h/2,mat:'metal'});Q.light(x,h+.35,z,i,c);Q.flames.push([x,h-.02,z,c[2]>c[0]*.8?'golge':'ates'])};
  Q.wall=(x0,z0,x1,z1,h=3,o={})=>{const L=Math.hypot(x1-x0,z1-z0),ry=-Math.atan2(z1-z0,x1-x0);at((x0+x1)/2,(z0+z1)/2,ry,()=>{box([0,.45,0],[L/2,.45,.24],0,1.2,o.base||[.72,.74,.80]);box([0,h/2+.45,0],[L/2,h/2-.45,.15],5,.5,o.c||[2.5,2.4,2.2]);for(let i=0;i<=L/2.2;i++)box([-L/2+i*2.2,h/2+.45,0],[.06,h/2-.45,.17],W,.6,dark);box([0,h*.62,0],[L/2,.05,.165],W,.6,dark);if(!o.noroof)Q.roof(0,h,0,L/2,.22,.18,.26);col({c:[0,h/2+.3,0],h:[L/2,h/2+.6,.24],mat:'stone'})})};
  /* simgeler: 0 güneş, 1 ay, 2 dağ, 3 dalga */
  Q.symbol=(k,s,z,c,ao=1,kk=K)=>{const p=(a,r)=>[Math.cos(a)*r*s,Math.sin(a)*r*s],P=(pts)=>kk.poly(pts,z,c,11,ao);
   if(k==0){P(Array.from({length:20},(_,i)=>p(i/20*6.283,.42)));for(let i=0;i<8;i++){const a=i/8*6.283;P([p(a-.13,.55),p(a,.95),p(a+.13,.55)].reverse().reverse())}}
   if(k==1)for(let i=0;i<14;i++){const a=.7+i/14*4.9,b=.7+(i+1)/14*4.9,f=q=>[Math.cos(q)*.85*s,Math.sin(q)*.85*s],g=q=>{const t=(q-.7)/4.9;const w=Math.sin(t*3.1416)*.55;return[Math.cos(q)*(.85-w)*s,Math.sin(q)*(.85-w)*s]};P([f(a),f(b),g(b)]);P([f(a),g(b),g(a)])}
   if(k==2){P([[-.95*s,-.6*s],[.35*s,-.6*s],[-.3*s,.75*s]]);P([[.15*s,-.6*s],[.95*s,-.6*s],[.55*s,.25*s]])}
   if(k==3)for(let r=0;r<3;r++)for(let i=0;i<12;i++){const x0=-.9+i*.15,x1=x0+.15,y=x=>.5-r*.5+Math.sin(x*7)*.16;P([[x0*s,(y(x0)-.07)*s],[x1*s,(y(x1)-.07)*s],[x1*s,(y(x1)+.09)*s],[x0*s,(y(x0)+.09)*s]])}};
  return Q}
 const done={},EN={
  koy:{sun:[1.0,1.35,2.5],dir:[-.42,.62,-.66],haze:[.030,.045,.105,.034],amb:[.36,.42,.74],night:1,glow:1,shaft:.16,skA:[.010,.022,.075],skB:[.055,.085,.20],hand:[.62,.66,.95],kc:[2.0,1.75,1.75],music:'koy',ses:'dere'},
  kale:{sun:[1.15,1.35,2.0],dir:[.50,.60,-.62],haze:[.040,.045,.085,.030],amb:[.38,.40,.62],night:1,glow:1,shaft:.14,skA:[.012,.016,.055],skB:[.075,.075,.15],hand:[.62,.64,.88],kc:[2.1,1.8,1.7],music:'kale'},
  tapinak:{sun:[7.5,5.4,3.0],dir:[-.34,.88,.33],haze:[.20,.15,.095,.030],amb:[.50,.44,.38],night:0,glow:1,shaft:1.1,skA:[.30,.42,.62],skB:[1.1,.80,.50],hand:[.85,.78,.70],kc:[2.4,2.0,1.6],music:'tapinak'},
  bambu:{sun:[6.6,3.0,1.35],dir:[.42,.38,-.82],haze:[.17,.075,.075,.022],amb:[.62,.50,.56],night:0,glow:1,shaft:.42,skA:[.09,.06,.20],skB:[.78,.25,.15],hand:[.95,.78,.78],kc:[2.6,1.7,1.35],music:'duello'},
  arena:{sun:[1.3,.75,2.3],dir:[-.25,.55,-.80],haze:[.036,.016,.066,.017],amb:[.42,.32,.66],night:1,glow:1,shaft:.20,skA:[.018,.008,.045],skB:[.11,.030,.15],hand:[.66,.58,.92],kc:[1.9,1.5,2.1],music:'boss'}};
 const B={
  /* 1. Terk edilmiş köy ve eski ev */
  koy(Q){const{box,lathe,quad,at,col,R}=Q;
   Q.ground(-14,14,12,-9.6,0,1.8,[.30,.34,.27]);Q.ground(-14,14,-11.6,-32,0,1.8,[.30,.34,.27]);Q.slabs(-1.1,1.2,-8.9,8);Q.slabs(-1.1,1.2,-17.6,-11.9);
   /* dere ve köprü */for(let i=0;i<7;i++)quad([[-14+i*4,-.10,-9.4],[-10+i*4,-.10,-9.4],[-10+i*4,-.10,-11.8],[-14+i*4,-.10,-11.8]],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],PL,1,13);
   for(let i=0;i<90;i++){const s=.08+R()*.17,x=-9+i*.2+R()*.1,z=i%2?-9.35-R()*.15:-11.85+R()*.15;if(Math.abs(x)<1.1)continue;box([x,s*.25,z],[s,s*.6,s*.8],0,.8,stone,{ry:R()*3,rx:R()*.5,rz:R()*.4})}
   for(const s of[-1,1])col({c:[s*7.5,.5,-10.6],h:[6.45,1.2,1.0],mat:'stone',low:1});
   for(let i=0;i<=20;i++){const t=i/20,z=mix(-9.1,-12.1,t),y=.05+.34*Math.sin(Math.PI*t);box([0,y,z],[.98,.025,.078],W,.4,[.9,.62,.45],{rx:.34*Math.cos(Math.PI*t)});if(i%4==0)for(const s of[-1,1])box([s*.95,y+.38,z],[.035,.40,.035],W,.4,red)}for(const s of[-1,1])for(let i=0;i<20;i++){const t=(i+.5)/20,z=mix(-9.1,-12.1,t),y=.05+.34*Math.sin(Math.PI*t);box([s*.95,y+.72,z],[.03,.03,.085],W,.4,red,{rx:.34*Math.cos(Math.PI*t)})}
   /* evler */at(-5.4,3,Math.PI/2,()=>Q.house(2.2,2.9,1.5,3));at(-5.6,-4,Math.PI/2,()=>Q.house(2.0,2.6,1.5,2,.10));at(5.5,1.0,-Math.PI/2,()=>Q.house(2.3,2.8,1.5,3,.12));at(5.6,-6.0,-Math.PI/2,()=>Q.house(1.8,3.0,1.5,2));at(-6.4,-15.2,Math.PI/2,()=>Q.house(2.0,2.7,1.5,3,.10));
   Q.fence(-3.9,-6.2,-3.9,-9.2);Q.fence(-3.9,-1.9,-3.9,.7);Q.fence(-3.9,5.3,-3.9,9);Q.fence(3.95,3.4,3.95,9);Q.fence(3.95,-1.4,3.95,-4.1);Q.fence(3.95,-7.9,3.95,-9.2);Q.fence(-3.9,8.9,3.95,8.9);Q.fence(-4.6,-11.9,-4.6,-13.0);Q.fence(4.8,-11.9,4.8,-24);Q.fence(-4.6,-17.4,-4.6,-24);
   for(const[x,z]of[[-1.7,5.6],[1.8,2.4],[-1.7,-2.0],[1.7,-7.6],[-1.7,-13.0],[1.8,-15.4]])Q.stoneLamp(x,z,z>4||z<-12?1.2:.75);
   Q.torii(6.6,1.9,3.3);Q.tree(-2.9,-7.4,3.6,2600);Q.tree(3.0,-13.4,3.5,2400);Q.tree(-3.0,7.4,3.4,1500);Q.tree(3.2,5.0,3.2,700,{c:[.18,.12,.13],ao:.3});Q.bush(-3.2,1.6,.6);Q.bush(3.2,-3,.7);Q.bush(-3.6,-14.5,.8);
   /* kuyu, el arabası, devrik eşya */lathe([-2.7,0,-.6],[[.52,0],[.52,.62],[.42,.62],[.42,.05],[0,.05]],0,.7,stone,18);col({c:[-2.7,.35,-.6],r:.55,hy:.35,mat:'stone'});for(const s of[-1,1])box([-2.7+s*.46,1.0,-.6],[.04,1.0,.04],W,.4,dark);Q.roof(-2.7,1.95,-.6,.55,.30,.12,.22);box([-2.7,1.55,-.6],[.44,.035,.035],W,.3,wood);
   at(2.6,.2,.5,()=>{box([0,.62,0],[.75,.04,.42],W,.5,wood);for(const s of[-1,1]){lathe([.1,.42,s*.52],[[0,0]],0,1,PL);for(let i=0;i<12;i++){const a=i/12*6.283;box([.1+Math.cos(a)*.36,.42+Math.sin(a)*.36,s*.5],[.10,.028,.025],W,.3,dark,{rz:a+1.57})}for(let i=0;i<4;i++)box([.1,.42,s*.5],[.36,.015,.015],W,.3,wood,{rz:i*.785})}box([-1.1,.60,.3],[.5,.025,.025],W,.3,wood,{rz:.12});box([-1.1,.60,-.3],[.5,.025,.025],W,.3,wood,{rz:.12});col({c:[0,.5,0],h:[.85,.5,.55],mat:'wood'})});
   for(let i=0;i<260;i++){const x=(R()-.5)*7,z=8-R()*26,s=.018+R()*.016,a=R()*6;if(z<-9.2&&z>-12)continue;quad([[-1,0,-.6],[-.6,0,.8],[1,0,.5],[.5,0,-.9]].map(q=>[x+(q[0]*Math.cos(a)-q[2]*Math.sin(a))*s,.026,z+(q[0]*Math.sin(a)+q[2]*Math.cos(a))*s]),[0,1,0],[[0,0],[.1,0],[.1,.1],[0,.1]],[1,.28,.5],.10,11)}
   /* ESKİ EV: içine girilir. iç x[-3.4,3.4] z[-23.6,-18] */
   const X0=-3.4,X1=3.4,Z0=-23.6,Z1=-18,H=2.7,wc=[.55,.40,.32];
   Q.ground(X0,X1,Z1,Z0,W,.9,[.66,.50,.38],.012);
   const wl=(x0,x1,z0,z1,y0=0,y1=H,c=wc)=>Q.solid([(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],[Math.max(.06,Math.abs(x1-x0)/2),(y1-y0)/2,Math.max(.06,Math.abs(z1-z0)/2)],W,.8,c);
   wl(X0,X0,Z0,Z1);wl(X1,X1,Z0,Z1);wl(X0,X1,Z0,Z0);wl(X0,-.75,Z1,Z1);wl(.75,X1,Z1,Z1);wl(-.75,.75,Z1,Z1,2.15,H);
   for(const x of[-.79,.79])box([x,1.08,Z1],[.05,1.08,.10],W,.5,dark);box([0,2.18,Z1],[.86,.05,.10],W,.5,dark);
   for(const s of[-1,1]){Q.shoji(s*2.05,1.35,Z1+.07,.75,.55,.22);at(s*2.05,Z1-.07,Math.PI,()=>Q.shoji(0,1.35,0,.75,.55,.16))}
   box([0,H+.03,(Z0+Z1)/2],[3.5,.04,2.9],W,1,[.36,.27,.22]);for(let i=0;i<5;i++)box([0,H-.10,Z1-.6-i*1.1],[3.4,.08,.07],W,.6,dark);for(const x of[-1.7,1.7])for(const z of[-19.6,-22]){box([x,H/2,z],[.08,H/2,.08],W,.6,dark);col({c:[x,H/2,z],h:[.08,H/2,.08],mat:'wood'})}
   Q.roof(0,H+.05,(Z0+Z1)/2,3.5,2.9,.7,1.35);
   /* eşyalar */box([-2.3,.34,-20.2],[.62,.03,.40],W,.5,[.8,.5,.35]);for(const a of[-1,1])for(const b of[-1,1])box([-2.3+a*.52,.16,-20.2+b*.32],[.035,.16,.035],W,.3,dark);col({c:[-2.3,.2,-20.2],h:[.62,.2,.40],mat:'wood'});lathe([-2.55,.37,-20.3],[[0,0],[.05,0],[.045,.02],[.018,.03],[.016,.12],[0,.12]],5,.1,[2.2,2.0,1.6],10);Q.light(-2.5,.72,-20.25,.75);Q.flames.push([-2.55,.50,-20.3,'mum']);lathe([-2.1,.37,-20.05],[[0,.005],[.05,.005],[.06,.05],[.054,.05],[.045,.012],[0,.012]],0,.2,[.8,.9,1],14);
   Q.solid([2.65,.36,-19.3],[.50,.36,.32],W,.5,[.75,.45,.30]);for(const x of[-.3,.3])box([2.65+x,.36,-18.97],[.03,.37,.01],3,.2,[.7,.6,.4]);box([2.65,.74,-19.3],[.53,.03,.35],W,.4,dark);
   Q.solid([0,.40,-23.2],[1.0,.40,.28],W,.5,[.62,.30,.20]);box([0,.82,-23.2],[1.08,.025,.33],W,.4,[1.0,.45,.30]);for(const s of[-1,1]){lathe([s*.75,.845,-23.2],[[0,0],[.045,0],[.04,.02],[.014,.03],[.013,.16],[0,.16]],3,.1,[1.2,.9,.4],10);Q.flames.push([s*.75,1.02,-23.2,'mum'])}Q.light(0,1.25,-22.8,.9);
   box([0,1.72,-23.52],[.34,.62,.008],5,.4,[2.6,2.4,1.9]);box([0,2.36,-23.50],[.40,.022,.022],W,.2,dark);box([0,1.08,-23.50],[.40,.022,.022],W,.2,dark);at(0,-23.505,0,()=>Q.symbol(1,.20,.004,[.65,.06,.05],.5),1.78);
   box([2.55,.06,-22.3],[.55,.05,.95],5,.4,[1.3,1.1,1.0]);box([2.55,.13,-22.95],[.35,.05,.14],5,.3,[1.8,1.7,1.6]);for(let i=0;i<5;i++)box([-3+R()*1.6,.03,-22.4+R()*1.1],[.16,.010,.10],5,.2,[2.2,2.0,1.6],{ry:R()*3});
   box([-3.25,1.0,-21.9],[.10,1.0,.55],W,.5,[.6,.42,.32]);col({c:[-3.2,1,-21.9],h:[.15,1,.55],mat:'wood'});for(let i=0;i<9;i++)lathe([-3.08,.55+(i/3|0)*.5,-22.25+(i%3)*.34],[[0,0],[.05,0],[.065,.06],[.05,.13],[.03,.15],[0,.15]],0,.2,[[1.1,.6,.4],[.7,.9,1],[.9,.9,.6]][i%3],10);
   Q.spots={spawn:[0,5.6,0],kopru:[0,-13.2],ev:[0,-17.2],kapi:[0,-18],mektup:[0,.87,-23.15],sandik:[2.65,.7,-19.3],masa:[-2.1,.45,-20.1],avlu:[0,-14.6],cik:[0,-19.2]};Q.floor=(x,z)=>Math.abs(x)<1&&z<-9.1&&z>-12.1?.05+.34*Math.sin(Math.PI*(z+9.1)/-3):0;Q.inside=(x,z)=>Math.abs(x)<3.4&&z<-18&&z>-23.6?1:0},
  /* 2. Eski Japon kalesi: avlular, büyük salon, gizli oda */
  kale(Q){const{box,lathe,quad,at,col,R}=Q;
   Q.ground(-13,13,13,-24,0,2.0,[.42,.43,.45]);Q.slabs(-1.2,1.3,2,12,.7);
   Q.wall(-10,12,10,12,3.2);Q.wall(-10,12,-10,-24,3.4);Q.wall(10,12,10,-24,3.4);Q.wall(-10,2,2.6,2,2.8);Q.wall(5.2,2,10,2,2.8);Q.wall(-10,-9,-6.4,-9,2.8);Q.wall(-3.8,-9,10,-9,2.8);
   for(const[x,z]of[[2.6,2],[5.2,2],[-6.4,-9],[-3.8,-9]]){box([x,1.6,z],[.14,1.6,.30],W,.6,dark);col({c:[x,1.6,z],h:[.14,1.6,.30],mat:'wood'})}box([3.9,3.1,2],[1.6,.12,.20],W,.6,dark);box([-5.1,3.1,-9],[1.6,.12,.20],W,.6,dark);
   /* ana yapı cephesi z=-20, kapı ortada */
   const F=-20;for(const s of[-1,1]){Q.solid([s*4.4,1.9,F],[3.4,1.9,.18],5,.6,[2.4,2.3,2.1],'stone');box([s*4.4,.45,F+.03],[3.45,.45,.22],0,1.1,[.6,.62,.68]);for(let i=0;i<3;i++)Q.shoji(s*(2.0+i*2.1),2.0,F+.20,.62,.55,.75);box([s*4.4,3.0,F+.02],[3.4,.07,.22],W,.6,dark)}box([0,3.2,F],[1.05,.6,.18],5,.6,[2.4,2.3,2.1]);for(const x of[-1.02,1.02])box([x,1.3,F],[.09,1.3,.26],W,.6,red);box([0,2.62,F],[1.2,.10,.28],W,.6,red);
   Q.roof(0,3.8,-25,7.9,5.2,.9,1.7);for(let k=0;k<3;k++){const w=5.4-k*1.4,y=5.4+k*2.6;box([0,y+.9,-26],[w,1.0,3.6-k*.8],5,.6,[2.4,2.3,2.1]);for(let i=0;i<4;i++)Q.shoji(-w+(i+.5)*w/2,y+.95,-26+3.6-k*.8+.02,w*.16,.35,.55+R()*.4);Q.roof(0,y+1.8,-26,w,3.6-k*.8,.7,.9)}
   /* salon z[-29,-20], gizli oda z[-36,-29] */
   Q.ground(-7.8,7.8,F,-29,W,1.0,[.70,.46,.34],.012);Q.ground(-4,4,-29,-37,W,1.0,[.50,.34,.28],.012);const wc=[1.25,1.18,1.05];
   for(const s of[-1,1]){Q.solid([s*7.8,1.9,-24.5],[.12,1.9,4.6],0,2.2,wc,'stone');Q.solid([s*4.45,1.9,-29],[3.45,1.9,.12],0,2.2,wc,'stone');Q.solid([s*4,1.9,-33],[.12,1.9,4],0,2,[.8,.76,.72],'stone')}Q.solid([0,1.9,-37],[4,1.9,.12],0,2,[.8,.76,.72],'stone');box([0,3.2,-29],[1,.6,.12],0,2.2,wc);
   box([0,3.84,-28.5],[7.9,.05,8.6],W,1,[.34,.25,.21]);for(let i=0;i<8;i++)box([0,3.65,-21-i*2.1],[i<4?7.8:4,.12,.10],W,.6,dark);
   for(const x of[-3.4,3.4])for(const z of[-22,-26.6]){box([x,1.9,z],[.16,1.9,.16],W,.6,red);col({c:[x,1.9,z],h:[.17,1.9,.17],mat:'wood'})}
   for(const[x,z]of[[-5.6,-23],[5.6,-26]]){for(let k=0;k<4;k++)box([x+(k-1.5)*.62,.95,z+(k%2?.10:-.10)],[.33,.95,.02],5,.6,[2.4,2.1,1.5],{ry:k%2?.35:-.35});col({c:[x,.95,z],h:[1.3,.95,.18],mat:'wood'});for(let k=0;k<4;k++)box([x+(k-1.5)*.62,.95,z+(k%2?.10:-.10)],[.345,.965,.012],W,.4,dark,{ry:k%2?.35:-.35})}
   for(const s of[-1,1]){Q.lantern(s*2.2,2.9,-23,[1,.42,.14],0);Q.lantern(s*2.2,2.9,-27.4,[1,.42,.14],0)}Q.light(0,2.6,-23,1.7);Q.light(0,2.6,-27.4,1.6);Q.brazier(-3,-35.8,[1,.45,.12],1.4);Q.brazier(3,-35.8,[1,.45,.12],1.4);
   box([0,.42,-36.2],[.9,.42,.32],W,.5,[.62,.26,.18]);col({c:[0,.42,-36.2],h:[.9,.42,.32],mat:'wood'});
   /* avlu eşyaları ve saklanma çalıları */
   for(const[x,z,i]of[[-3,9.5,1],[3,9.5,1],[-8.2,4,1.1],[7.6,-2,1.2],[-2.4,-3.6,1.1],[-8.4,-11,1.1],[2.2,-15.6,1.2],[-2.2,-15.6,1.2]])Q.stoneLamp(x,z,i);
   const G=[[-6,7,1.2],[6.6,6.6,1.1],[7.6,.2,1.1],[1.0,-.6,1.2],[-5.2,-1.2,1.2],[4.6,-6.4,1.2],[-8.2,-6.6,1.1],[-7.2,-13.6,1.2],[4.8,-13.2,1.3],[-.2,-12.0,1.0],[7.6,-17.4,1.2],[-5.6,-18.2,1.1]];for(const[x,z,r]of G)Q.bush(x,z,r,300,[.34,.58,.26],1.05);Q.grass=G;
   for(const[x,z]of[[-8,9],[8.2,-5],[-8.4,-17],[8.4,-12]])Q.tree(x,z,3.6,700,{c:[.20,.42,.18],ao:.10,s:1.2});
   for(const[x,z,r]of[[3.6,6.0,.3],[-3.2,3.2,0],[-1.6,-6.8,.2],[6.0,-3.9,.1],[1.4,-17.2,0]])at(x,z,r,()=>{Q.solid([0,.55,0],[.75,.55,.35],0,.8,stone,'stone');box([0,1.14,0],[.82,.05,.42],0,.8,stone.map(v=>v*1.1))});
   for(const x of[-9.7,9.7])for(let i=0;i<4;i++){const z=9-i*8.5;box([x*.985,2.1,z],[.02,.75,.24],5,.4,[1.3,.18,.14]);at(x*.97,z,x<0?Math.PI/2:-Math.PI/2,()=>Q.symbol(1,.15,.03,[1.2,.9,.4],.25),2.2)}
   Q.spots={spawn:[0,10.4,0],kapi:[0,-22.6],salon:[0,-22],resim:[0,1.6,-28.8],oda:[0,-31.5],plan:[0,.9,-36.1]};
   Q.guards=[[[-7,.2],[1.6,.2],[4,-3.2],[4,.2]],[[-5.1,-7.2],[2.6,-5],[8,-7.2],[2.6,-3]],[[-5,-11.5],[3,-17.6],[6.6,-15],[0,-13.6]],[[-1.5,-18.4],[1.5,-18.4]]]},
  /* 3. Antik tapınak: iki bilmece kapısı ve mühür odası */
  tapinak(Q){const{box,lathe,quad,at,col,R}=Q,st=[1.02,.96,.84],H=5.2;
   Q.ground(-6.2,6.2,6,-34,0,1.9,[.42,.39,.34]);for(let z=4;z>-33;z-=1.3)for(let x=-5.4;x<=5.4;x+=1.35)if(R()<.8)box([x,-.02,z],[.63,.03,.61],0,1.0,st.map(v=>v*(.8+R()*.3)));
   const wall=(x0,x1,z,h=H)=>Q.solid([(x0+x1)/2,h/2,z],[(x1-x0)/2,h/2,.3],0,1.7,[1.25,1.16,1.0],'stone');
   for(const s of[-1,1]){Q.solid([s*6.2,H/2,-14],[.3,H/2,20],0,1.7,[1.25,1.16,1.0],'stone');for(let i=0;i<12;i++){const z=4-i*3.2;box([s*5.85,H/2,z],[.12,H/2,.30],0,1.2,st)}box([s*5.82,.35,-14],[.14,.35,20],0,1.1,st);box([s*5.80,3.9,-14],[.16,.12,20],0,1.1,st)}
   wall(-6.2,6.2,6);wall(-6.2,6.2,-34);for(const z of[-9,-21]){wall(-6.2,-1.25,z);wall(1.25,6.2,z);box([0,4.2,z],[1.3,1.0,.3],0,1.7,[1.25,1.16,1.0]);for(const x of[-1.32,1.32])box([x,1.65,z],[.16,1.65,.42],0,1,st);box([0,3.32,z],[1.6,.20,.46],0,1,st)}
   /* çatı: ışık giren yarıklar */for(let i=0;i<13;i++){const z=5-i*3.1;box([0,H+.1,z],[6.4,.14,1.05],0,1.8,st.map(v=>v*.7))}for(const x of[-3.6,3.6])box([x,H-.15,-14],[.18,.15,20],W,.8,[.45,.34,.28]);
   for(const z of[2.4,-3.2,-11.9,-16.1,-24.6,-30])for(const x of[-3.7,3.7])Q.cole(x,z,.30,H,st);
   for(const[x,z]of[[-4.9,-7.8],[4.9,-7.8],[-1.9,-10.3],[1.9,-10.3],[-4.8,-22.4],[4.8,-22.4]])Q.brazier(x,z,[1,.45,.12],1.5);
   /* Buda benzeri değil: adsız koruyucu heykeli */const idol=(x,z,s,ry)=>at(x,z,ry,()=>{Q.solid([0,.4*s,0],[.75*s,.4*s,.6*s],0,.9,st,'stone');Q.tube([0,.8*s,0],[[0,.52*s,.42*s],[.25*s,.50*s,.40*s],[.6*s,.33*s,.27*s],[1.0*s,.36*s,.25*s],[1.25*s,.20*s,.17*s],[1.32*s,.10*s,.10*s]],0,.9,[.85,.92,.86],{seg:20,nf:8,fold:.03});Q.tube([0,2.1*s,.02],[[0,.09*s,.09*s],[.10*s,.16*s,.17*s],[.26*s,.17*s,.18*s],[.40*s,.10*s,.11*s],[.44*s,.02,.02]],0,.6,[.85,.92,.86],{seg:16});for(const q of[-1,1])box([q*.36*s,1.35*s,.16*s],[.09*s,.30*s,.10*s],0,.6,[.85,.92,.86],{rz:q*.25,rx:-.5});for(const q of[-1,1])box([q*.06*s,2.28*s,.185*s],[.03*s,.007*s,.01],11,1,[.4,.9,1],{ao:.6})});
   idol(-5.0,-1.2,.85,Math.PI/2);idol(5.0,.6,.85,-Math.PI/2);idol(0,-32.6,1.35,0);
   /* 1. bilmece ipuçları: sütun arkası, heykel arkası, duvar */
   const clue=(x,y,z,ry,k,n)=>at(x,z,ry,()=>{box([0,0,-.02],[.36,.48,.03],0,.7,st.map(v=>v*.55));Q.symbol(k,.24,.02,[1,.62,.22],.8);for(let i=0;i<n;i++)Q.poly(Array.from({length:10},(_,j)=>[(i-(n-1)/2)*.12+Math.cos(j*.628)*.035,-.36+Math.sin(j*.628)*.035]),.02,[1,.62,.22],11,1)},y);
   Q.answer=[2,1,3];clue(-3.7,1.45,-3.58,Math.PI,2,1);clue(5.62,1.5,4.6,-Math.PI/2,1,2);clue(-5.62,1.5,-6.2,Math.PI/2,3,3);
   /* döner sütun kaideleri */for(let i=0;i<3;i++){const x=(i-1)*1.75;lathe([x,0,-7.1],[[.46,0],[.46,.22],[.36,.30],[.36,.55],[0,.56]],0,.8,st,16);col({c:[x,.3,-7.1],r:.46,hy:.3,mat:'stone'});for(let k=0;k<=i;k++)box([x+(k-i/2)*.12,.43,-6.735],[.032,.032,.01],11,1,[1,.62,.22])}
   /* 2. bilmece: şiir taşı ve gonglar */at(0,-15.2,0,()=>{Q.solid([0,.55,0],[.55,.55,.16],0,.8,st,'stone');box([0,.72,.165],[.42,.26,.006],0,.5,st.map(v=>v*.5));for(let k=0;k<4;k++)box([-.05+k*.02,.88-k*.10,.175],[.30-k*.03,.010,.004],11,1,[1,.62,.22],{ao:.7})});
   Q.gongs=[[-4.9,-13.6,Math.PI/2,0],[-4.9,-18.6,Math.PI/2,3],[4.9,-13.6,-Math.PI/2,2],[4.9,-18.6,-Math.PI/2,1]];for(const[x,z,ry,k]of Q.gongs)at(x,z,ry,()=>{for(const s of[-1,1])box([s*.52,1.1,0],[.05,1.1,.06],W,.5,red);box([0,2.2,0],[.68,.06,.07],W,.5,red);at(0,.02,0,()=>Q.symbol(k,.17,.05,[1,.62,.22],.9),2.55);box([0,2.55,0],[.24,.24,.03],0,.5,st.map(v=>v*.5))});
   Q.solid([0,.5,-31.0],[.55,.5,.4],0,.8,st,'stone');Q.light(0,1.7,-30.4,1.0,[.4,.85,1]);Q.light(0,2.6,-15,.5,[1,.7,.4]);Q.light(0,2.4,0,.4,[1,.7,.4]);
   Q.spots={spawn:[0,4.2,0],sutun:[0,-5.2],kapi1:[0,-9],siir:[0,-14.6],kapi2:[0,-21],muhur:[0,1.12,-31],bekci:[0,-27.5]}},
  /* 4. Bambu ormanındaki düello alanı */
  bambu(Q){const{box,lathe,quad,at,col,R}=Q;
   Q.ground(-22,22,14,-30,0,2.0,[.46,.42,.26]);Q.slabs(-1,1.1,2.5,12,.66,[1.1,.95,.85]);for(let i=0;i<26;i++){const a=i/26*6.283;box([Math.cos(a)*7.4,.06,-6+Math.sin(a)*7.4],[.30+R()*.2,.10+R()*.08,.24+R()*.12],0,.8,[.8,.72,.66],{ry:R()*3})}
   for(let i=0;i<300;i++){const a=R()*6.283,d=8.4+Math.pow(R(),.8)*9,x=Math.cos(a)*d,z=-6+Math.sin(a)*d;if(Math.abs(x)<1.7&&z>0)continue;const h=6+R()*3.5,r=.040+R()*.030,l=(R()-.5)*.10,g=.7+R()*.6;for(let k=0;k<7;k++){const y0=h*k/7,y1=h*(k+1)/7;lathe([x+l*y0,0,z],[[r,y0],[r*.96,y1-.03],[r*1.18,y1-.015],[r*1.0,y1]],5,.6,[.62*g,.86*g,.32*g],7)}if(d<10)col({c:[x,1.5,z],r:.10,hy:1.5,mat:'wood'});
    for(let k=0;k<30;k++){const y=h*(.34+R()*.66),b=R()*6.283,L=.34+R()*.40,q=[x+l*y+Math.cos(b)*.12,y,z+Math.sin(b)*.12],e=[q[0]+Math.cos(b)*L*.8,y-.18-R()*.25,q[2]+Math.sin(b)*L*.8],w=[-Math.sin(b)*.030,.034,Math.cos(b)*.030],c=[.62*g,1.05*g,.26*g];for(const s of[1,-1])for(const p of[V.sub(q,V.mul(w,s)),V.add(q,V.mul(w,s)),e])Q.v(p,[0,.8,.5],[p[0],p[2]],c,1,5)}}
   for(let i=0;i<28;i++){const a=i/28*6.283;const x=Math.cos(a)*8.1,z=-6+Math.sin(a)*8.1;if(Math.abs(x)<1.4&&z>0)continue;col({c:[x,1.5,z],h:[.95,1.5,.12],ry:-a+Math.PI/2,mat:'wood',inv:1})}for(const s of[-1,1])Q.fence(s*1.5,1.8,s*1.5,11,1.3);Q.fence(-1.5,11,1.5,11,1.3);
   Q.torii(2.1,1.4,3.0);for(const[x,z]of[[-3.0,-.6],[3.0,-.6],[-6.3,-6],[6.3,-6],[-3.4,-11.6],[3.4,-11.6]])Q.stoneLamp(x,z,1.0);
   for(const[x,z,s]of[[-3.6,-4.0,.62],[3.8,-8.2,.7],[2.7,-3.4,.45],[-2.7,-8.8,.5]]){for(let k=0;k<4;k++)box([x+(R()-.5)*s*.5,s*.5,z+(R()-.5)*s*.5],[s*(.6+R()*.3),s*(.5+R()*.35),s*(.6+R()*.3)],0,.9,[.72,.66,.62],{ry:R()*3,rx:(R()-.5)*.5,rz:(R()-.5)*.5});col({c:[x,s*.6,z],r:s*.95,hy:s*.7,mat:'stone'})}
   for(let i=0;i<500;i++){const x=(R()-.5)*18,z=-6+(R()-.5)*18,s=.03+R()*.03,a=R()*6,c=[.9,.5+R()*.3,.18].map(v=>v*(.5+R()*.6));quad([[-1,0,-.18],[-.9,0,.18],[1,0,.1],[1,0,-.1]].map(q=>[x+(q[0]*Math.cos(a)-q[2]*Math.sin(a))*s,.012,z+(q[0]*Math.sin(a)+q[2]*Math.cos(a))*s]),[0,1,0],[[0,0],[.1,0],[.1,.1],[0,.1]],c,1,5)}for(let i=0;i<30;i++){const a=R()*6.28,d=7.6+R()*1.5;Q.bush(Math.cos(a)*d,-6+Math.sin(a)*d,.6,40,[.5,.52,.2],.5)}
   Q.spots={spawn:[0,8.6,0],alan:[0,-2.8],ren:[0,-10]};Q.center=[0,-6];Q.rad=7.6},
  /* 5. Gölge Muhafızı'nın dağ tepesindeki avlusu */
  arena(Q){const{box,lathe,quad,at,col,R}=Q,st=[.66,.62,.76];
   for(let r=0;r<9;r++){const n=6+r*6,d=.75+r*1.25;for(let i=0;i<n;i++){const a=(i+(r%2)*.5)/n*6.283;box([Math.cos(a)*d,-.05+R()*.016,-8+Math.sin(a)*d],[.60,.07,Math.PI*d/n*.95],0,1.2,st.map(v=>v*(.75+R()*.35)),{ry:-a})}}lathe([0,-3.2,-8],[[12.4,0],[11.4,3.12],[0,3.13]],0,1.8,[.4,.36,.46],48);Q.ground(-1.6,1.6,14,2.6,0,1.6,[.7,.64,.8],-.01);
   for(let i=0;i<14;i++){const a=i/14*6.283+.22,x=Math.cos(a)*10,z=-8+Math.sin(a)*10;if(z>0&&Math.abs(x)<2.6)continue;const h=i%3==1?1.2+R():3.6;Q.cole(x,z,.36,h,[.58,.52,.70]);if(h<3)for(let k=0;k<3;k++)box([x+(R()-.5)*1.4,.16,z+(R()-.5)*1.4],[.30,.16,.24],0,.8,st,{ry:R()*3,rx:R()*.6})}
   for(let i=0;i<44;i++){const a=i/44*6.283,x=Math.cos(a)*10.9,z=-8+Math.sin(a)*10.9;if(z>0&&Math.abs(x)<1.9)continue;col({c:[x,1.5,z],h:[.85,1.5,.15],ry:-a+Math.PI/2,mat:'stone'});box([x,.28,z],[.75,.30,.16],0,.9,st,{ry:-a+Math.PI/2});box([x,.66,z],[.80,.07,.22],0,.9,st.map(v=>v*1.2),{ry:-a+Math.PI/2})}
   for(const[a,i]of[[.6,2.0],[2.54,2.0],[3.74,1.9],[5.68,1.9]])Q.brazier(Math.cos(a)*8.6,-8+Math.sin(a)*8.6,[.72,.22,1],i,1.2);
   for(const s of[-1,1])Q.wall(s*1.9,3,s*1.9,14,1.0,{noroof:1,c:st,base:st});Q.solid([0,1.5,14],[2,1.5,.2],0,1,st,'stone');at(0,2.4,0,()=>Q.torii(0,1.7,3.8,[.55,.12,.14]));at(0,-19.5,0,()=>{Q.torii(0,4.2,7.2,[.42,.10,.14])});
   /* kırık büyük mühür zeminde */at(0,-8,0,()=>{for(let i=0;i<40;i++){const a=i/40*6.283,b=(i+.8)/40*6.283;for(const[r0,r1]of[[3.0,3.12],[5.2,5.28]])quad([[Math.cos(a)*r0,.035,Math.sin(a)*r0],[Math.cos(b)*r0,.035,Math.sin(b)*r0],[Math.cos(b)*r1,.035,Math.sin(b)*r1],[Math.cos(a)*r1,.035,Math.sin(a)*r1]].reverse(),[0,1,0],[[0,0],[0,0],[0,0],[0,0]],[.7,.16,1],.55,11)}});
   for(let i=0;i<30;i++){const a=R()*6.28,d=16+R()*12,s=1.5+R()*3;box([Math.cos(a)*d,-4+R()*3,-8+Math.sin(a)*d],[s,s*1.6,s],0,2.4,[.34,.30,.42],{ry:R()*3,rx:R()*.5,rz:R()*.5})}
   Q.spots={spawn:[0,9.6,0],orta:[0,-4],boss:[0,-13]};Q.center=[0,-8];Q.rad=9.9}};
 function get(k){if(done[k])return done[k];const keep=COL.slice();COL.length=0;const Q=kit(k.length*17+3);B[k](Q);const cols=COL.slice();COL.length=0;COL.push(...keep);const t=Q.take();
  return done[k]={mesh:{m:t.m,shadowN:t.n},cols,lights:Q.lights,flames:Q.flames,spots:Q.spots,floor:Q.floor||(()=>0),inside:Q.inside||(()=>0),grass:Q.grass||[],guards:Q.guards,gongs:Q.gongs,answer:Q.answer,center:Q.center,rad:Q.rad,env:{...EN[k],dir:V.norm(EN[k].dir),pl:new Float32Array(16),pc:new Float32Array(12)}}}
 /* hareketli parçalar */
 let P=null;function props(){if(P)return P;const Q=kit(91),{box,lathe}=Q,o={},t=n=>o[n]=Q.take().m,st=[1.02,.96,.84];
  /* sürgülü ev kapısı */box([0,1.05,0],[.74,1.05,.02],W,.5,[.55,.40,.32]);Q.shoji(0,1.25,.02,.62,.72,.10,4,5);t('kapi');
  /* resim parşömeni */box([0,0,0],[.62,.95,.02],5,.5,[2.4,2.1,1.6]);for(const y of[-.97,.97])box([0,y,.01],[.68,.035,.035],W,.2,dark);Q.symbol(2,.34,.03,[.55,.10,.08],.5);t('resim');
  /* mektup */box([0,0,0],[.11,.004,.075],5,.2,[2.8,2.6,2.1]);box([0,.005,0],[.018,.003,.018],11,1,[1,.12,.08]);t('mektup');box([0,0,0],[.2,.006,.15],5,.2,[2.6,2.3,1.7]);box([0,.007,0],[.14,.001,.004],11,1,[.7,.2,.1]);t('plan');
  /* dört yüzlü döner sütun */box([0,.62,0],[.33,.62,.33],0,.8,st);box([0,1.28,0],[.37,.05,.37],0,.6,st);for(let k=0;k<4;k++)Q.at(0,0,k*Math.PI/2,()=>{box([0,0,.33],[.25,.30,.006],0,.5,st.map(v=>v*.5));Q.symbol(k,.20,.342,[1,.62,.22],1)},.68);t('sutun');
  /* taş kapı */box([0,1.62,0],[1.22,1.62,.12],0,1.1,st.map(v=>v*.85));for(const s of[-1,1])box([s*.62,1.7,.125],[.42,1.1,.02],0,.7,st.map(v=>v*.6));lathe([0,1.7,.1],[[0,0]],0,1,PL);Q.at(0,0,0,()=>Q.symbol(0,.34,.16,[1,.62,.22],1),1.75);t('tas');
  /* gong */{const S=26;for(let i=0;i<S;i++){const a=i/S*6.283,b=(i+1)/S*6.283;for(const[r0,r1,z0,z1,c]of[[0,.10,.05,.05,[1.5,1.1,.5]],[.10,.30,.045,.03,[1.2,.85,.38]],[.30,.37,.03,-.02,[.9,.6,.28]]])Q.quad([[Math.cos(a)*r0,Math.sin(a)*r0,z0],[Math.cos(a)*r1,Math.sin(a)*r1,z1],[Math.cos(b)*r1,Math.sin(b)*r1,z1],[Math.cos(b)*r0,Math.sin(b)*r0,z0]],[0,.1,1],[[0,0],[.2,0],[.2,.1],[0,.1]],c,1,3)}box([-.2,.50,0],[.006,.17,.006],5,.1,[.7,.5,.3]);box([.2,.50,0],[.006,.17,.006],5,.1,[.7,.5,.3])}t('gong');
  /* mühür parçası */Q.at(0,0,0,()=>{for(let i=0;i<9;i++){const a=.3+i*.22,b=a+.22;for(const[r0,r1,c]of[[.05,.13,[.35,.95,1]],[.13,.16,[1,.72,.25]]])for(const f of[1,-1]){const q=[[Math.cos(a)*r0,Math.sin(a)*r0,f*.012],[Math.cos(a)*r1,Math.sin(a)*r1,f*.012],[Math.cos(b)*r1,Math.sin(b)*r1,f*.012],[Math.cos(b)*r0,Math.sin(b)*r0,f*.012]];Q.quad(f>0?q:q.reverse(),[0,0,f],[[0,0],[0,0],[0,0],[0,0]],c,1,11)}}});t('muhur');
  /* düşman mermileri */{const p=[];for(let i=0;i<=8;i++){const a=i/8*3.1416;p.push([Math.sin(a)*.13,-Math.cos(a)*.13])}lathe([0,0,0],p,11,1,[.62,.14,1],14)}t('kure');box([0,0,0],[.045,.063,.002],11,1,[.25,.70,1]);t('mavi');box([0,0,0],[.045,.063,.002],11,1,[1,.25,.10]);t('kizil');box([0,0,0],[.42,.62,.010],11,1,[.22,.62,1],{ao:.5});for(const s of[-1,1]){box([s*.42,0,.012],[.02,.64,.01],11,1,[.6,.9,1]);box([0,s*.62,.012],[.44,.02,.01],11,1,[.6,.9,1])}Q.symbol(1,.24,.02,[.7,.95,1],1);t('kalkan');
  /* gök */{const S=30,F=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]];for(const n of F){const u=n[1]?[1,0,0]:[0,1,0],w=V.cross(n,u),c=V.mul(n,S);Q.quad([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>V.add(c,V.add(V.mul(u,a*S),V.mul(w,b*S)))),V.mul(n,-1),[[0,0],[0,0],[0,0],[0,0]],PL,1,14)}}t('gok');
  /* yerdeki ışıklar: konum3 + saydamlık */
  const flat=a=>R3D.mesh(new Float32Array(a),[3,1]),ring=(r0,r1,a0,a1)=>{const A=[];for(let i=0;i<40;i++){const a=i/40*6.283,b=(i+1)/40*6.283,q=(t,r,al)=>A.push(Math.cos(t)*r,0,Math.sin(t)*r,al);q(a,r0,a0);q(a,r1,a1);q(b,r1,a1);q(a,r0,a0);q(b,r1,a1);q(b,r0,a0)}return A};
  o.halka=flat([...ring(.82,1,.0,1),...ring(1,1.04,1,0)]);o.daire=flat([...ring(0,.9,.35,.5),...ring(.9,1,.9,1)]);
  {const A=[];for(let i=0;i<14;i++){const a=-.72+i*.103,b=a+.103,q=(t,r,al)=>A.push(Math.sin(t)*r,0,Math.cos(t)*r,al);q(a,.3,.9);q(a,1,.05);q(b,1,.05);q(a,.3,.9);q(b,1,.05);q(b,.3,.9)}o.koni=flat(A)}
  {const A=[];for(let i=0;i<12;i++){const a=i/12*6.283,b=(i+1)/12*6.283,q=(t,y,al)=>A.push(Math.cos(t),y,Math.sin(t),al);q(a,0,.8);q(b,0,.8);q(b,1,0);q(a,0,.8);q(b,1,0);q(a,1,0)}o.sutunisik=flat(A)}
  return P=o}
 return{get,props,EN,kit};
})();
