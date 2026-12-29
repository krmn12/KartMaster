# çizim yükü: her bölümde üç kalite ayarında karedeki çizim çağrısı, üçgen ve oyun hesabı süresi (telefon ölçümü değildir)
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
kok=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
o=Oyun(int(sys.argv[2]) if len(sys.argv)>2 else 8481,kok=kok)
o.pg.add_init_script("""const G=WebGL2RenderingContext.prototype;window.YUK={c:0,u:0};for(const n of['drawArrays','drawElements']){const f=G[n];G[n]=function(...a){YUK.c++;YUK.u+=(n=='drawArrays'?a[2]:a[1])/3;return f.apply(this,a)}}""")
o.ac();o.J("SAVE.d.saga.done=5;window.G=()=>CM.SAGA")
Z={1:(0,-14.6,3.14,"ronin",0,-11.5),2:(0,-31,3.14,"yuzbasi",0,-27.5),3:(0,-29,3.14,"bekci",0,-25.6),4:(0,-2,0,"ren",0,-6),5:(0,-3,0,"golge",0,-9)}
for n in range(1,6):
    R=[]
    for q in (0,1,2):
        o.J("G().on?DO('sgq'):0");o.J("DO('story')");o.J(f"DO('sg:{n}')");o.J("DO('sgo:0')");x,z,y,k,fx,fz=Z[n]
        R.append(o.J(f"""(()=>{{CM.opt({{q:{q}}});for(let i=0;i<6;i++)G().update(1/60);while(G().cine)G().skip();G().st.ph=9;G().pl.p=[{x},0,{z}];G().pl.yaw={y};const r=RIG.make('{k}','dik',1);r.az=1;for(let i=0;i<30;i++)G().update(1/60);let js=0;YUK.c=YUK.u=0;const N=20;for(let i=0;i<N;i++){{const t=performance.now();G().update(1/60);RIG.update(r,1/60);RIG.draw(r,[{fx},0,{fz}],0,CM.S.props,{{}});js+=performance.now()-t;R3D.render(CM.S)}}return[YUK.c/N|0,YUK.u/N/1000|0,(js/N).toFixed(1)]}})()"""))
    print(n,' | '.join(f"{a}: çağrı {r[0]} üçgen {r[1]}k js {r[2]}ms" for a,r in zip(('düşük','orta','yüksek'),R)),flush=True)
print(o.hata);o.kapat()
