from ort import Oyun
import re,sys,json
A,B,port,T=map(int,sys.argv[1:5]);L=list(range(A,B+1)) if len(sys.argv)<6 else [int(x) for x in sys.argv[5].split(',')]
o=Oyun(port);o.ac();src=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'akis.py')).read();OY=re.search(r"OYNA='''(.*?)'''",src,re.S).group(1).replace("g%8==0","g%6==0");OY="""(n,d)=>{for(let k=0;k<d;k++){DO('kOyna:'+n);if(!CM.TOWER.on||CM.S.kule!=1)return 'girilemedi';const W=CM.TOWER;let g=0,bk=0;while(!W.over&&g++<7200){CM.update(1/60);if(W.st=='ready'&&W.kart>0&&g%6==0){const G=W.G;/* patlat ve kır bölümlerinde yere düşen sağlam hedef hâlâ hedeftir */let L=G.hedefler.filter(b=>!b.gone&&!b.yok&&(G.L.g=='p'||G.L.g=='k'||!G.dustu(b)));
 const ip=G.rope.filter(j=>!(j.b&&j.b.ask));if(Math.random()<.4)L.sort(()=>Math.random()-.5);else L.sort((a,c)=>G.L.g=='y'?a.p[1]-c.p[1]+(Math.random()-.5)*.3:c.p[1]-a.p[1]);if(!L.length)continue;const m=CM.S.hand.cardM,a=[m[12],m[13],m[14]];let y=null,ipe=0,q=L[0].p;if(ip.length&&Math.random()<.45){const j=ip[Math.random()*ip.length|0];q=V.mix(G.W.wp(j.a,j.la),G.W.wp(j.b,j.lb),.5);y=ENGEL.yol(G.eng,a,q,(G.pt||0)+.3,0,.12);ipe=!!y}
 const mk=G.mag.filter(m=>m.acik);if(!y&&mk.length&&Math.random()<.6){q=mk[Math.random()*mk.length|0].p;y=ENGEL.yol(G.eng,a,q,(G.pt||0)+.3,0,.12)}
 if(!y)for(const h of L){y=ENGEL.yol(G.eng,a,h.p,(G.pt||0)+.3,0,.13)||ENGEL.yol(G.eng,a,h.p,(G.pt||0)+.3,0,.09);if(y){q=V.add(h.p,[0,(Math.random()-.35)*h.sh.R*.5,0]);break}}
 if(!y&&G.eng.some(e=>e.mv||e.fn)&&bk++<40)continue;if(!y)y=[Math.random()*2-1];
 const dk=[...document.querySelectorAll('.kdk [data-a^=kKart]:not(:disabled)')];/* zincire nişan alırken insan gibi kesen ya da yakan kartı seçer */const kes=ipe?dk.find(b=>/kesici|ates/.test(G.L.tur[+b.dataset.a.split(':')[1]]||'')):null;if(kes)kes.click();else if(dk.length>1&&Math.random()<.45)dk[Math.random()*dk.length|0].click();
 const D=V.len(V.sub(q,a)),B=y[0]*KAVIS.en(D),P=[],J=()=>(Math.random()-.5)*5;for(let i=0;i<=30;i++){const e=CM.project(KAVIS.yer(a,q,B,D/15.5,i/30));if(isFinite(e[0]))P.push({x:e[0]+J(),y:e[1]+J(),t:i*14})}
 if(!W.cizBas(0))continue;W.cizKay(P);CM.update(1/60);CM.update(1/60);const c=W.cizimde;if(c&&c.vur&&c.vur.mat!='c'&&bk++<60){window.KIR=(window.KIR||0)+1;W.cizIptal();continue}bk=0;window.ATS=(window.ATS||0)+1;if(!W.cizBirak())window.IPT=(window.IPT||0)+1}}
 for(let i=0;i<140;i++)CM.update(1/60);const w=W.over&&W.over.win;const m=document.querySelector('#modal h2');if(w)return 'kazandi '+(k+1);window.SON=W.G.say()+'/'+W.G.hedefler.length+' '+W.G.hedefler.map(b=>W.G.dustu(b)||b.gone?1:0)+' '+W.kart+' '+(W.over&&W.over.neden);DO('close');DO('kCik')}return 'kaybetti '+window.SON}"""
if 'YOK' in sys.argv:o.J("window.KK=ENGEL.kur;ENGEL.kur=(G)=>{G.eng=[]}")
OY=OY.replace("const q=CM.project(H.p);","const dk=document.querySelectorAll('.kdk [data-a^=kKart]:not(:disabled)');if(dk.length>1&&Math.random()<.45){dk[Math.random()*dk.length|0].click()}const q=CM.project(H.p);",1).replace("return 'kaybetti'","return 'kaybetti '+window.SON+' '+(CM.TOWER.over&&JSON.stringify(CM.TOWER.over))",1)
o.J("window.OY="+OY)
o.J("(()=>{for(let n=1;n<=300;n++){const c=ILER.oneri(n);SAVE.d.cards[c.c.id]=Math.max(SAVE.d.cards[c.c.id]||0,c.lv||1)}})()")
o.J("SAVE.d.kule.s=Object.fromEntries(Array.from({length:300},(_,i)=>[i+1,7]))")
R={}
for n in L:
    r=None
    for t in range(T):
        r=o.J(f"OY({n},1)")
        if r.startswith('kaz'):R[n]=t+1;break
    else:R[n]=0;print('KAYIP',n,r,o.J(f"ENGEL.PL[{n-1}].tur.join()+' '+BOLUM[{n-1}].g+' tur'+BOLUM[{n-1}].tur+' kart'+BOLUM[{n-1}].kart+' '+document.querySelectorAll('.kdk [data-a]').length+' sure'+BOLUM[{n-1}].sure"),flush=True)
print(json.dumps(R),o.hata[:2],o.J('[window.ATS,window.KIR,window.IPT]'));o.kapat()
