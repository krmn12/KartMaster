# sahne denetimi: bot beş bölümü oynarken her karede kamera, zemin ve karakter çakışmaları ölçülür
# kullanım: sahne_denetim.py [kök] [port] [bölümler]
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
bu=os.path.dirname(os.path.abspath(__file__));kok=sys.argv[1] if len(sys.argv)>1 else os.path.join(bu,'..','..')
BOT=re.search(r"BOT=r'''(.*?)'''",open(os.path.join(bu,'hikaye.py')).read(),re.S).group(1)
o=Oyun(int(sys.argv[2]) if len(sys.argv)>2 else 8471,kok=kok);o.ac();o.J(BOT);o.J("window.FW=1;SAVE.d.saga.done=5;window.CM_ANS=WORLDS.get('tapinak').answer;window.GONG=WORLDS.get('tapinak').gongs")
o.J(r"""window.DEN={};(()=>{const G=CM.SAGA,u0=G.update;const kc=(p,c)=>{if(c.inv)return false;if(c.h){const q=c.iM?M.pt(c.iM,p):null,a=-(c.ry||0),x=p[0]-c.c[0],z=p[2]-c.c[2],X=Math.cos(a)*x+Math.sin(a)*z,Z=-Math.sin(a)*x+Math.cos(a)*z;return Math.abs(X)<c.h[0]&&Math.abs(p[1]-c.c[1])<c.h[1]&&Math.abs(Z)<c.h[2]}return Math.hypot(p[0]-c.c[0],p[2]-c.c[2])<c.r&&Math.abs(p[1]-c.c[1])<c.hy},kati=p=>{const c=COL.find(c=>kc(p,c));window.KCS=c;return !!c};
const ek=(k,v,a)=>{const D=DEN,q=D[k]||(D[k]={n:0,en:0,yer:''});q.n++;if(v>q.en){q.en=+v.toFixed(3);q.yer=a}};
G.update=dt=>{u0(dt);if(!G.on||!G.foes)return;const S=CM.S,c=G.view(),e=[c[12],c[13],c[14]],cn=G.cine,ad=cn?'sinema':'oyun',et='b'+(window.BNO)+(cn?' çekim '+cn.i+' t'+cn.t.toFixed(1):' t'+G.T.toFixed(0));DEN.kare=(DEN.kare||0)+1;
 if(cn){if(kati(e))ek('kamera katı cismin içinde',1,et+' '+JSON.stringify([KCS.c,KCS.h||KCS.r,KCS.ry,KCS.mat])+' '+e.map(x=>x.toFixed(2)));const s=cn.S[cn.i];}
 for(const f of G.foes){if(f.dis>.5||f.dead)continue;const s=f.s,d=Math.hypot(e[0]-f.p[0],e[2]-f.p[2]);if(d<.36*s&&e[1]<1.9*s)ek(ad+': kamera '+f.k+' içinde',.36*s-d,et);
  const fl=WORLDS.get(CHAPTERS[BNO-1].world).floor(f.p[0],f.p[2]);const A=S.props.filter(p=>p.mesh==f.r.m.ayak||p.mesh==f.r.m2.ayak).map(p=>({m:p.m,u:Math.hypot(p.m[12]-f.p[0],p.m[14]-f.p[2])})).filter(p=>p.u<1.2*s&&!G.foes.some(g=>g!=f&&!g.dead&&Math.hypot(p.m[12]-g.p[0],p.m[14]-g.p[2])<p.u)).sort((x,y)=>x.u-y.u);if(A.length>=2){let lo=9;for(const p of A.slice(0,2))for(const z of[-.06,.05,.15])lo=Math.min(lo,M.pt(p.m,[0,-.052,z])[1]-fl);if(lo<-.045*s)ek(ad+': ayak zemine giriyor',-lo,et+' '+f.k+' '+f.r.a+' '+f.r.spd.toFixed(1));if(lo>.05*s&&!['ol','diz'].includes(f.r.a))ek(ad+': ayak havada',lo,et+' '+f.k+' '+f.r.a+' '+f.r.spd.toFixed(1))}
  if(f.r.wm&&!f.r.gz){const L={ronin:.76,muhafiz:1.40,yuzbasi:1.56,bekci:1.22,golge:2.2}[f.k];if(L){const t=M.pt(f.r.wm,[0,0,L]);if(t[1]<fl-.06)ek(ad+': silah zemine giriyor',fl-t[1],et+' '+f.k+' '+f.r.a)}}
  if(kati([f.p[0],1,f.p[2]]))ek(ad+': karakter katı cismin içinde',1,et+' '+f.k);for(const g of G.foes)if(g!=f&&!g.dead&&!(g.dis>.5)){const q=Math.hypot(g.p[0]-f.p[0],g.p[2]-f.p[2]);if(q<.5)ek(ad+': iki karakter iç içe',.5-q,et)}}}})()""")
for n in [int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '1,2,3,4,5').split(',')]:
    o.J("CM.SAGA.on?DO('sgq'):0");o.J("DO('story')");o.J(f"DO('sg:{n}')");o.J("DO('sgo:0')");o.J(f"window.DEN={{}};window.BNO={n};0");r=o.J(f"BOT({n},700)")
    d=o.J("DEN");print(f"== {n} {r['son']} {r['t']:.0f}s kare {d.pop('kare',0)}")
    for k,v in d.items():print('   ',k,'kare',v['n'],'en',v['en'],v['yer'])
print(o.hata);o.kapat()
