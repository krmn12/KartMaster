/* ---------- YÜZ VE EL: hikâye karakterlerinin yontulmuş yüzü, göz küreleri, saç telleri, sakal ve gerçek parmaklı elleri ----------
   Yüz bir uzaklık alanından (kafatası, elmacık, burun, dudak, göz kapağı, kulak) ağa çevrilir. Çene, dudak kenarı, göz kapağı ve kaş
   köşe gölgelendiricisinde (yuzV) canlı oynar. Ölçü metre, köken boyun eklemi, +Z ön. */
const YUZ=(()=>{
 const GX=.0305,GY=.1265,GZ=.0745,GR=.0132,DY=.0725; /* göz merkezi ve yarıçapı, dudak çizgisi */
 const L3=(x,y,z)=>Math.sqrt(x*x+y*y+z*z),smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
 const elp=(x,y,z,a,b,c)=>{const k0=L3(x/a,y/b,z/c),k1=L3(x/(a*a),y/(b*b),z/(c*c));return k1<1e-9?-Math.min(a,b,c):k0*(k0-1)/k1};
 const kap=(x,y,z,ax,ay,az,bx,by,bz,r0,r1)=>{const ux=bx-ax,uy=by-ay,uz=bz-az,px=x-ax,py=y-ay,pz=z-az,t=clamp((px*ux+py*uy+pz*uz)/(ux*ux+uy*uy+uz*uz),0,1);return L3(px-ux*t,py-uy*t,pz-uz*t)-r0-(r1-r0)*t};
 const alan=o=>(x0,y,z)=>{const x=Math.abs(x0),c=o.cene||1,yb=o.yas||0;
  let d=elp(x,y-.158,z+.012,.076,.086,.095);d=smin(d,elp(x,y-.108,z-.016,.0625,.084,.070),.030);
  d=smin(d,elp(x,y-.062,z-.034,.0455*c,.034,.044),.026);d=smin(d,L3(x-.004,y-.0385,z-.070)-.0135*c,.020);
  d=smin(d,kap(x,y,z,.046,.106,.054,.060,.112,.022,.0125,.010),.022);           /* elmacık */
  d=smin(d,kap(x,y,z,.006,.1445,.088,.036,.149,.071,.0072+.002*yb,.0075),.012);  /* kaş kemeri */
  d=smax(d,-elp(x-GX,y-GY,z-.0935,.0175,.0118,.0130),.012);                      /* göz çukuru */
  d=smin(d,elp(x-.026,y-.088,z-.074,.017,.016,.010),.016);                       /* yanak dolgunluğu */
  d=smin(d,kap(x,y,z,0,.139,.0865,0,.1045,.1065,.0062,.0082*(o.burun||1)),.010);d=smin(d,elp(x,y-.1005,z-.1085,.0086,.0082,.0094),.007);d=smin(d,elp(x-.0102,y-.0980,z-.0975,.0066,.0062,.0088),.006);
  d=smax(d,-elp(x-.0062,y-.0922,z-.1045,.0030,.0030,.0052),.0025);               /* burun deliği */
  d=smin(d,kap(x,y,z,0,.0772,.0985,.0215,.0738,.0862,.0050,.0022),.0050);d=smin(d,kap(x,y,z,0,.0672,.0968,.0185,.0712,.0858,.0060,.0024),.0050);
  d=smax(d,-kap(x,y,z,0,DY,.1048,.0235,DY+.0004,.0905,.0012,.0008),.0022);       /* dudak arası */
  d+=.0010*Math.exp(-((x/.0026)**2))*Math.exp(-(((y-.0845)/.0048)**2))*(z>.07?1:0);/* burun altı oluğu */
  /* göz kapağı kabuğu ve badem açıklık */let k=L3(x-GX,y-GY,z-GZ)-(GR+.0017);d=smin(d,k,.0045);const ax=x-GX,ay=y-GY-.0004+ax*(o.goz||.10),yk=(ay>0?.0047:.0043)*(o.acik||1)*Math.pow(1-Math.min(1,(ax/.0152)**2),.72);if(z>GZ)d=smax(d,-Math.max(Math.abs(ay)-yk,L3(x-GX,y-GY,z-GZ)-(GR+.012),-(L3(x-GX,y-GY,z-GZ)-GR+.0008)),.0010);
  /* üst kapak kıvrımı, göz altı torbası, burundan ağza inen çizgi, şakak çöküğü */if(z>.05){const r=L3(ax,y-GY,z-GZ);d+=.0011*Math.exp(-(((y-GY-.0098-ax*.05)/.0016)**2))*Math.exp(-((ax/.0145)**4))*(r<.030?1:0);d-=(.0006+.0011*yb)*Math.exp(-(((y-GY+.0125+ax*ax*14)/.0030)**2))*Math.exp(-((ax/.012)**4));
   const t=clamp((.0985-y)/.030,0,1);d+=(.0006+.0015*yb)*Math.exp(-(((x-.0165-t*.0125)/.0022)**2))*(y>.066&&y<.100?Math.sin(Math.PI*clamp((.100-y)/.034,0,1)):0)}
  d=smax(d,-elp(x-.084,y-.150,z-.040,.0130,.026,.026),.016);
  if(yb)d+=.0011*yb*Math.max(0,Math.sin((y-.150)*520))*Math.max(0,1-Math.abs(y-.176)/.026)*(z>.04?1:0);
  /* kulak */const ku=smax(elp(x-.0785,y-.121,z+.012,.0085,.0315,.0195),-elp(x-.0870,y-.124,z+.006,.0065,.0200,.0110),.004);d=smin(d,ku,.007);
  return smin(d,kap(x,y,z,0,-.075,-.012,0,.052,-.006,.0545*(o.boyun||1),.0480),.022)};
 /* yüzey ağı (surface nets): kaba elek boş bölgeleri atlar */
 function ag(f,h=.0036){const X0=-.097,Y0=-.060,Z0=-.120,nx=Math.ceil(.194/h),ny=Math.ceil(.315/h),nz=Math.ceil(.240/h),D=new Float32Array((nx+1)*(ny+1)*(nz+1)).fill(1),id=(i,j,k)=>i+(nx+1)*(j+(ny+1)*k),q=4;
  for(let k=0;k<=nz;k+=q)for(let j=0;j<=ny;j+=q)for(let i=0;i<=nx;i+=q){const c=f(X0+(i+q/2)*h,Y0+(j+q/2)*h,Z0+(k+q/2)*h),y=Math.abs(c)<h*q*1.05;for(let c0=0;c0<q&&k+c0<=nz;c0++)for(let b=0;b<q&&j+b<=ny;b++)for(let a=0;a<q&&i+a<=nx;a++)D[id(i+a,j+b,k+c0)]=y?f(X0+(i+a)*h,Y0+(j+b)*h,Z0+(k+c0)*h):c}
  const P=[],vi=new Int32Array(D.length).fill(-1),F=[];
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let m=0,sx=0,sy=0,sz=0,n=0;const v=[];for(let c=0;c<8;c++)v.push(D[id(i+(c&1),j+(c>>1&1),k+(c>>2))]);for(let c=0;c<8;c++)if(v[c]<0)m|=1<<c;if(!m||m==255)continue;
   for(const[a,b]of ED)if((m>>a&1)!=(m>>b&1)){const t=v[a]/(v[a]-v[b]);sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2)+((b>>2)-(a>>2))*t;n++}vi[id(i,j,k)]=P.length;P.push([X0+(i+sx/n)*h,Y0+(j+sy/n)*h,Z0+(k+sz/n)*h])}
  for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const a=D[id(i,j,k)]<0;if(i<nx&&a!=(D[id(i+1,j,k)]<0)){const Q=[vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)]];F.push(a?Q:Q.reverse())}if(a!=(D[id(i,j+1,k)]<0)){const Q=[vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)]];F.push(a?Q:Q.reverse())}if(a!=(D[id(i,j,k+1)]<0)){const Q=[vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)]];F.push(a?Q:Q.reverse())}}
  const e=.0011,N=P.map(([x,y,z])=>V.norm([f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)]));return{P,N,F}}
 const ED=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 const g=(d,s)=>Math.exp(-d*d/(s*s)),nz=(x,y,z)=>{const s=Math.sin(x*917.1+y*631.7+z*1273.3)*43758.5;return s-Math.floor(s)};
 /* yüzü çizim ağına ekle: boya köşe rengindedir (dudak, yanak, sakal gölgesi, yara) */
 const cache={};
 let sade=0;function yuz(K,o){const key=[sade,o.cene,o.yas,o.burun,o.goz,o.acik,o.boyun].join(),A=cache[key]||(cache[key]=ag(alan(o),sade?.0074:.0037)),{P,N,F}=A,c0=o.ten;
  const R=P.map(([x,y,z],i)=>{const ax=Math.abs(x),n=N[i];let c=c0.map(v=>v*(.94+.10*nz(x*31,y*31,z*31)));const kz=(m,q)=>{c=c.map((v,j)=>mix(v,q[j],m))};
   kz(.34*(g(L3(ax-.044,y-.100,z-.066),.022)+g(L3(x,y-.100,z-.110),.012)+.8*g(L3(ax-.080,y-.12,z+.01),.02)),[c0[0]*1.10,c0[1]*.66,c0[2]*.60]);
   if(z>.06){const du=Math.max(g(kapL(ax,y,.0765),.0036),g(kapL(ax,y,.0676),.0044))*(ax<.0225?1:0);kz(.82*du,o.dudak||[c0[0]*.86,c0[1]*.44,c0[2]*.42]);const ar=ax<.0215?g(y-DY-.0002,.0011):0;kz(ar*.92,[.030,.008,.008]);kz(.45*g(L3(ax-GX,(y-GY)*1.3,z-.088),.0150),[c0[0]*.62,c0[1]*.46,c0[2]*.44])}
   const sk=(o.sakal||0)*sstep(.094,.070,y+ax*.18-(z<.03?.03:0))*sstep(-.01,.03,z)*sstep(.012,.030,y)*(1-(z>.08&&ax<.022&&Math.abs(y-DY)<.0085?1:0));if(sk>0)kz(sk*(.42+.3*nz(x*77,y*77,z*77)),[.10,.085,.08]);
   if(o.sac){/* saç dipleri: alın çizgisi, favori, ense */const h=y>.150?mix(.050,.100,sstep(.150,.222,y)):y>.100?mix(.022,.046,sstep(.100,.150,y)):-.022,kl=ax>.0765&&y<.156&&z>-.034,m=kl||y<.045?0:sstep(-.004,.007,h-z-(nz(x*210,y*50,z*210)-.5)*.011);if(m>0)kz(.94*m,o.sac.map(v=>v*(.55+.35*nz(x*400,y*30,z*400))))}
   if(o.kumadori&&z>.02){/* boyalı yüz: göz ucundan şakağa ve yanağa kıvrılan kızıl çizgiler */const e=(px,py,q)=>g(L3(ax-px,y-py,0),q);let m=0;for(let t=0;t<=1;t+=.08){m=Math.max(m,e(.046+t*.020,.1300+t*.030+t*t*.006,.0032*(1-t*.6)),e(.040+t*.016,.1130-t*.034,.0034*(1-t*.65)),e(.013+t*.003,.160+t*.030,.0024*(1-t*.6)))}kz(Math.min(1,m*1.25),o.kumadori);kz(.9*g(L3(ax,(y-.0595)*.8,0),.0045),o.kumadori)}
   if(o.yara){const t=(y-.10)/.052,yx=.030+.010*t;if(x>0&&t>-.5&&t<1.1)kz(.75*g(x-yx,.0016)*(z>.03?1:0),[c0[0]*1.25,c0[1]*.92,c0[2]*.86])}
   const ao=clamp(1-.45*g(L3(ax-GX,y-.136,z-.086),.010)-.35*g(L3(ax-.011,y-.094,z-.094),.007)-.35*g(L3(x,y-.026,z-.045),.022),.3,1);return[c,ao,n]});
  for(const q of F)for(const i of[0,1,2,0,2,3]){const v=q[i],p=P[v],r=R[v];K.v(p,r[2],[p[0]*9,p[1]*9],r[0],r[1],17)}}
 const kapL=(ax,y,yy)=>y-yy+ax*ax*(yy>DY?6.2:-6.6);
 /* göz küresi: uv iris düzlemi; ayrı parça olarak bakışa göre döner */
 function goz(K,renk,parlak=0){const n=14,m=20,Q=(i,k)=>{const a=i/n*1.75,b=k/m*6.2832,s=Math.sin(a),p=[Math.cos(b)*s*GR,Math.sin(b)*s*GR,Math.cos(a)*GR];return[p,V.norm(p),[p[0]/GR,p[1]/GR]]};for(let i=0;i<n;i++)for(let k=0;k<m;k++){const q=[Q(i,k),Q(i+1,k),Q(i+1,k+1),Q(i,k+1)];for(const j of[0,1,2,0,2,3])K.v(q[j][0],q[j][1],q[j][2],renk,parlak,18)}}
 /* saç tutamı: noktalar boyunca incelen yassı şerit */
 function tel(K,P,w,c,l=19){const n=P.length-1;let a=null;for(let i=0;i<=n;i++){const d=V.norm(V.sub(P[Math.min(n,i+1)],P[Math.max(0,i-1)])),o=V.norm([P[i][0],P[i][1]-.13,P[i][2]]),s=V.norm(V.cross(d,o)),t=i/n,q=w*(1-.95*Math.pow(t,1.9))*(i?1:.8),e=V.mul(s,q),m=V.mad(P[i],o,q*.42),b=[V.sub(P[i],e),m,V.add(P[i],e)],u=[[0,t*.6],[.5,t*.6],[1,t*.6]],N=[V.norm(V.sub(o,V.mul(s,.8))),o,V.norm(V.add(o,V.mul(s,.8)))],cc=c.map(v=>v*(.55+.6*t));if(a)for(const[x,y]of[[0,1],[1,2]]){for(const[h,j]of[[a,x],[b,y],[b,x],[a,x],[a,y],[b,y]])K.v(h.p?h.p[j]:h[j],N[j],u[j],cc,.9,l)}a=b}}
 const kas=(K,c,k=1)=>{for(const s of[-1,1])for(let i=0;i<(sade?12:26);i++){const t=i/(sade?11:25),x=s*(.0120+t*.0325),y=.1455+Math.sin(t*2.4+.25)*.0052*k-t*.0016,z=.0935-t*t*.0215-(1-t)*.0010;tel(K,[[x,y-.0022,z],[x+s*.0036,y+.0012,z+.0010-t*.0016],[x+s*.0074,y+.0021-t*.0010,z-.0006-t*.0034]],.0021*(1-t*.35),c)}};
 /* kirpikler: üst kapağın kenarında; göz kırpınca kapakla iner */
 const kirpik=(K,o,c)=>{const n=sade?7:13,r=GR+.0020;for(const s of[-1,1])for(let i=0;i<=n;i++){const ax=mix(-.0138,.0142,i/n),up=.0047*(o.acik||1)*Math.pow(1-Math.min(1,(ax/.0152)**2),.72),y=.0004-ax*(o.goz||.10)+up,q=Math.sqrt(Math.max(1e-6,r*r-ax*ax-y*y)),P=(k,u)=>[s*(GX+ax*(1+k*.16)+k*.0004),GY+y+u,GZ+q+k*.0016];tel(K,[P(0,-.0003),P(.55,-.0002),P(1.05,.0006+Math.max(0,ax)*.03)],.0013,c)}};
 /* yüz yüzeyinin dışında, verilen kalınlıkta duran nokta (maske için) */
 const disi=(o,O,d,k)=>{const f=alan(o);let t=.20;for(let i=0;i<14;i++){const e=f(O[0]+d[0]*t,O[1]+d[1]*t,O[2]+d[2]*t)-k;t-=e*.92;if(Math.abs(e)<.0002)break}return V.mad(O,d,t)};
 /* ---- eller: oyuncunun el ağından seyreltilmiş, parmakları poza göre bükülmüş ---- */
 const hams=[];const hamEl=()=>{if(hams[sade])return hams[sade];const G=typeof EL_VERI!='undefined'?HAND.coz(EL_VERI):HAND.build(.32),D=G.D,n=D.length/15,s=sade?.95:.46,mp={},yer=new Int32Array(n),H=[];
  for(let i=0;i<n;i++){const k=i*15;let bk=D[k+10];const key=Math.floor(D[k]/s)+','+Math.floor(D[k+1]/s)+','+Math.floor(D[k+2]/s)+','+((bk-2)/3|0);let h=mp[key];if(h==null){h=mp[key]=H.length;H.push({p:[0,0,0],n:[0,0,0],w:[...D.slice(k+6,k+10)],b:[...D.slice(k+10,k+14)],c:0,ao:0})}const q=H[h];for(let j=0;j<3;j++){q.p[j]+=D[k+j];q.n[j]+=D[k+3+j]}q.ao+=D[k+14];q.c++;yer[i]=h}
  for(const q of H){q.p=q.p.map(v=>v/q.c);q.n=V.norm(q.n);q.ao/=q.c}const I=[];for(let i=0;i<G.I.length;i+=3){const a=yer[G.I[i]],b=yer[G.I[i+1]],c=yer[G.I[i+2]];if(a!=b&&b!=c&&a!=c&&H[a].p[1]>-2.6)I.push(a,b,c)}return hams[sade]={H,I}};
 const POZ={yumruk:{wr:[0,0],f:[[.55,.55,.75,.55],[.04,1.35,1.45,.75],[0,1.40,1.50,.78],[-.02,1.42,1.50,.78],[-.05,1.40,1.45,.75]]},gevsek:{wr:[0,0],f:[[.42,.30,.30,.22],[.06,.38,.48,.28],[.01,.48,.56,.32],[-.03,.56,.60,.34],[-.08,.62,.62,.34]]},acik:{wr:[-.12,0],f:[[.10,.06,.10,.08],[.13,.06,.14,.08],[.02,.05,.14,.08],[-.09,.08,.16,.10],[-.20,.12,.18,.12]]},isaret:{wr:[0,0],f:[[.50,.52,.62,.45],[.04,.06,.10,.06],[0,1.32,1.42,.74],[-.02,1.38,1.46,.76],[-.05,1.38,1.42,.74]]},kart:{wr:[-.05,0],f:HAND.GRIP.f}};
 const ara=(a,b,t)=>({wr:a.wr.map((v,i)=>mix(v,b.wr[i],t)),f:a.f.map((f,i)=>f.map((v,j)=>mix(v,b.f[i][j],t)))});
 const EL_AD=['yumruk','g0','g1','g2','g3','isaret','kart'];
 function el(K,ad,c,l,tirnak){const poz=ad[0]=='g'&&ad.length==2?ara(POZ.gevsek,POZ.acik,+ad[1]/3):POZ[ad],{H,I}=hamEl(),B=HAND.bones(poz),q=H.map(h=>{let p=[0,0,0],n=[0,0,0];for(let j=0;j<4;j++)if(h.w[j]>.001){p=V.add(p,V.mul(M.pt(B[h.b[j]],h.p),h.w[j]));n=V.add(n,V.mul(M.dir(B[h.b[j]],h.n),h.w[j]))}let cc=c;if(tirnak){const F=HAND.nails;for(let i=0;i<5;i++){const u=M.pt(F[i].inv,h.p);if(u[2]>-.42&&Math.abs(u[0])<F[i].s[0]&&Math.abs(u[1])<F[i].s[1])cc=[c[0]*1.16,c[1]*1.02,c[2]*1.0]}const eg=g(h.p[1]-9.6,.9)*(h.p[2]>.3?1:0)*.25;cc=cc.map((v,i)=>v*(1-eg*[.05,.35,.4][i]))}return[V.mul(p,.0092),V.norm(n),cc,h.ao]});
  for(const i of I){const v=q[i];K.v(v[0],v[1],[v[0][0]*9,v[0][1]*9],v[2],v[3],l)}}
 return{set sade(v){sade=v},yuz,goz,tel,kas,kirpik,disi,el,EL_AD,GX,GY,GZ,DY}})();
