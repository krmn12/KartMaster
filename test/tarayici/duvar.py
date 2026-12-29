# Beş hikâye bölümünde duvar denetimi: rastgele yerden rastgele yöne kart atar, kartın her fizik adımında
# (1/480 sn) görünen bir üçgenin ya da katının öbür tarafına geçip geçmediğine bakar.
# kullanım: python3 duvar.py <kök> <port> <bölüm başına atış> [hız çarpanı]
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
kok,port,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);HK=float(sys.argv[4]) if len(sys.argv)>4 else 1
o=Oyun(port,kok=kok);o.ac()
# denetçi oyunun kendi çarpışmasından bağımsız çalışsın diye ağ, ekran kartına giden veriden ayrıca kurulur
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','js','carpisma.js'),encoding='utf8').read().split('/* elle tanımlı')[0].replace('const AG=','window.DN=')
o.J("(()=>{const s=document.createElement('script');s.textContent="+json.dumps(src)+";document.head.append(s);window.AGIR=null;const m=R3D.mesh;R3D.mesh=(d,l,i,y)=>{if(l.length==5&&d.length>3e5)AGIR=d;return m(d,l,i,y)}})()")
T=[0,0]
for b in range(1,6):
    r=o.J(r"""((b,N,HK)=>{AGIR=null;CM.leave();WORLDS.bosalt('');let s=b*97;const R=()=>(s=(s*16807)%%2147483647)/2147483647;CM.story(b,0,{},1);const G=CM.SAGA;let k=0;while(k++<400)G.update(1/30),G.skip&&G.skip();
     DN.tak(DN.kur(AGIR));let gec=0,dur=0,cik=0,gk=0,ok=0,ilk=[];const st=stepCard;window.stepCard=(c,B,H)=>{const a=c.p.slice(),e=st(c,B,H);if(c._ln){const d=V.sub(c.p,a),l=V.len(d);if(l>1e-6&&l<.4&&c.p[1]>-1){const h=DN.isin(a,V.mul(d,1/l),l);if(h&&h.t>1e-4&&h.t<l-1e-4&&!c.stuck){if(!c.gec){gec++;if(ilk.length<4)ilk.push([a.map(x=>+x.toFixed(2)),h.mat,+V.len(c.v).toFixed(1)])}c.gec=1}}if(c.loose&&!c.dg){c.dg=1;dur++}}return e};
     const W=G.W||0,P=G.pl;for(let i=0;i<N;i++){/* oyuncu haritada gerçekten durabileceği yerlerde */const f=(CM.SAGA.foes||[]);for(const q of f)q.p=[0,0,60];let p=null;for(let t=0;t<60;t++){const q=[(R()-.5)*16,0,4-R()*34];let y=1;for(const c of COL)if(!c.inv&&Math.min(colDist(c,[q[0],.5,q[2]]),colDist(c,[q[0],1.2,q[2]]))<.28){y=0;break}if(y){p=q;break}}if(!p)continue;const e=[p[0],1.5,p[2]],a=R()*6.283,v=(R()-.5)*.8,u=[Math.sin(a)*Math.cos(v),Math.sin(v),-Math.cos(a)*Math.cos(v)],o=V.mad(e,u,.35);if(DN.isin(e,u,.42)||COL.some(c=>rayYok(c,e,u,.42)))continue;ok++;
       const c={p:o,n:[0,1,0],n0:V.norm([-.2,.95,.24]),v:V.mul(u,17*HK),spin:46,a:0,t:0,loose:false,rate:0,rest:false,_ln:1};for(let k=0;k<1300&&!c.rest;k++){if(k%%8==0)c.near=COL.filter(o=>!o.inv&&V.len(V.sub(o.c,c.p))<o.R+1.2);stepCard(c,[],1/480)}}
     window.stepCard=st;return {atis:ok,carpan:dur,duvardan_gecen:gec,ilk,ucgen:DN.say}})(%d,%d,%g)""".replace('rayYok(c,e,u,.42)','colDist(c,o)<.06')%(b,N,HK))
    print('bölüm',b,json.dumps(r,ensure_ascii=False),flush=True);T[0]+=r['atis'];T[1]+=r['duvardan_gecen']
print('TOPLAM atış',T[0],'duvardan geçen',T[1],'sayfa hatası',o.hata[:2]);o.kapat()
