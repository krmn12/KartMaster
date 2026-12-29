# Hikâye botu: beş bölümü baştan sona, oyuncunun kullandığı girişlerle oynar
# (çubuk, bakış, dokunarak atış, kaçma, yetenek, etkileşim). Ara sahneler atlanmaz.
# kullanım: python3 hikaye.py [kök] [port] [bölümler]
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
kok=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
o=Oyun(int(sys.argv[2]) if len(sys.argv)>2 else 8877,kok=kok);o.ac()
L=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '1,2,3,4,5').split(',')]
BOT=r'''window.BOT=(N,sinir)=>{const G=CM.SAGA,L={olum:0,cekim:0,atis:0,hasar:0,izler:[]};let kac=0,arm=0,t=0,dur=0,sonP=null,cs=null,yan=1,yt=0,oldu=0,ph=null;
 const bas=a=>DO(a),q=s=>document.querySelector(s);
 const aim=p=>{const c=G.view(),W=E_W(),H=E_H(),d=[p[0]-c[12],p[1]-c[13],p[2]-c[14]],k=[0,1,2].map(i=>d[0]*c[i*4]+d[1]*c[i*4+1]+d[2]*c[i*4+2]);if(k[2]>-.2)return null;const T=Math.tan(CM.S.fov/2);return[(k[0]/-k[2]/(T*W/H)+1)/2*W,(1-k[1]/-k[2]/T)/2*H]};
 const cv=document.getElementById('gl');const E_W=()=>innerWidth,E_H=()=>innerHeight;
 const don=(p,h=1.2)=>{const P=G.pl,y=Math.atan2(-(p[0]-P.p[0]),-(p[2]-P.p[2])),dy=Math.atan2(h-(P.h||1.6),Math.hypot(p[0]-P.p[0],p[2]-P.p[2]));let e=((P.yaw-y+Math.PI)%6.28319+6.28319)%6.28319-Math.PI;G.look(Math.max(-.12,Math.min(.12,e)),Math.max(-.08,Math.min(.08,(P.pitch||0)-dy)));return Math.abs(e)};
 const at=p=>{const s=aim(p);if(s&&G.pl.st=='ready'&&G.throwAt(s[0],s[1])){L.atis++;return 1}return 0};
 const git=p=>{const r=G.route(G.pl.p,[p[0],0,p[2]]);const e=don(r,1.5);G.stick(0,e<.6?FW:0)};
 while(t<sinir*60){t++;const c0=G.pl.hp;G.update(1/60);const s=G.st,P=G.pl;if(P.hp<c0)L.hasar+=Math.round(c0-P.hp);
  if(s.ph!==ph){ph=s.ph;L.izler.push([Math.round(t/60),ph])}
  if(G.over){if(q('[data-a="sgt"]')&&!q('.son .basari')){} if(P.hp<=0){if(++L.olum>12)return{...L,son:'olum',t:t/60};DO('sgre');continue}return{...L,son:'bitti',t:t/60,cp:G.cp}}
  if(G.paused){if(q('[data-a="okudum"]'))bas('okudum');else G.pause(false);continue}
  if(G.cine){const c=G.cine.S[G.cine.i];if(c!==cs){cs=c;L.cekim++}G.stick(0,0);continue}
  const F=G.foes.filter(f=>!f.dead&&f.aware!==false&&f.r.head);
  if(F.length){const f=F.sort((a,b)=>(a.shield?1:0)-(b.shield?1:0)||Math.hypot(a.p[0]-P.p[0],a.p[2]-P.p[2])-Math.hypot(b.p[0]-P.p[0],b.p[2]-P.p[2]))[0],d=Math.hypot(f.p[0]-P.p[0],f.p[2]-P.p[2]),e=don(f.p,1.3);
   if((yt-=1/60)<0){yt=1.2+Math.random();yan=-yan}G.stick(yan*.8,d<4.5?-FW:d>8?FW*.8:0);
   const tehlike=F.some(g=>g.st=='sal'&&Math.hypot(g.p[0]-P.p[0],g.p[2]-P.p[2])<3.6)||G.prj.some(r=>!r.dead&&Math.hypot(r.p[0]-P.p[0],r.p[2]-P.p[2])<1.5)||G.waves.some(w=>w.k=='alan'&&Math.hypot(w.p[0]-P.p[0],w.p[2]-P.p[2])<1.5);
   if(tehlike&&(kac-=1/60)<0){kac=.8;G.stick(yan,0);G.dash()}
   if(P.en>45&&!P.armed&&(f.shield||f.boss||f.big||Math.random()<.01))G.arm();
   if(e<.35&&f.st!='blok'||P.armed&&e<.35){if(Math.random()<.35)at(Math.random()<.4?f.r.head:f.r.chest)}continue}
  if(N==3&&s.ph==0&&!s.k1){const i=[0,1,2].find(i=>s.rot[i]!=CM_ANS[i]);if(i!=null){const p=[(i-1)*1.75,1.2,-7.1],m=[p[0],0,-3.9];if(Math.hypot(P.p[0]-m[0],P.p[2]-m[2])>.7)git(m);else{G.stick(0,0);if(don(p,1.2)<.05&&P.st=='ready'&&(s.bk=(s.bk||0)-1)<0){at(p);s.bk=70}}}continue}
  if(N==3&&s.ph==1&&s.k1&&!s.k2){const si=G.ints.find(i=>i.id=='siir');if(!s.okudu){git(si.p);if(P.near&&P.near.id=='siir'){s.okudu=1;G.act()}continue}const k=[3,2,1,0][s.gi||0],g=s.gong.find((_,i)=>GONG[i][3]==k),p=[g.x[0],1.35,g.x[1]],m=[p[0]*.2,0,p[2]];if(Math.hypot(P.p[0]-m[0],P.p[2]-m[2])>.8)git(m);else{G.stick(0,0);if(don(p,1.35)<.05&&P.st=='ready'&&(s.bk=(s.bk||0)-1)<0){at(p);s.bk=80}}continue}
  const I=G.ints.filter(i=>['resim','plan','muhur','kapi','ev','not','mektup'].includes(i.id)||i.once!==false&&!['kuyu','pano'].includes(i.id));
  if(P.near&&I.includes(P.near)){G.act();continue}
  const ob=G.obj;let h=ob&&(ob.p||ob.at||(Array.isArray(ob)?ob:null));if(h&&h.length==2)h=[h[0],0,h[1]];
  const hi=I[0];const to=hi&&h&&Math.hypot(hi.p[0]-h[0],hi.p[2]-(h[2]))<4?hi.p:h||(hi&&hi.p);
  if(to)git(to);else G.stick(0,0)}
 return{...L,son:'sure',t:t/60,ph:G.st.ph,p:G.pl.p.map(x=>+x.toFixed(1)),obj:JSON.stringify(G.obj),ints:G.ints.map(i=>i.id),foes:G.foes.map(f=>[f.kind||f.k,Math.round(f.hp),f.st,f.aware,f.p.map(x=>+x.toFixed(1))])}}'''
o.J(BOT);o.J("window.FW=1");o.J("SAVE.d.saga.done=5;window.CM_ANS=WORLDS.get('tapinak').answer;window.GONG=WORLDS.get('tapinak').gongs")
ok=0
for n in L:
    o.J("DO('sgq')") if n!=L[0] else None;o.J("DO('story')");o.J(f"DO('sg:{n}')");o.J("DO('sgo:0')");r=o.J(f"BOT({n},700)");ok+=r['son']=='bitti'
    print(n,r['son'],'sure %.0fs'%r['t'],{k:v for k,v in r.items() if k not in('son','t')},o.hata[:3],flush=True)
print('BITEN',ok,'/',len(L),'hata',len(o.hata));o.kapat()
