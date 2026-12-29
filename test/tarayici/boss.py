# Boss savaşı simülasyonu: aynı otomatik oyuncu, aynı can ve aynı kart seviyesiyle her bossa önerilen kartla ve sıradan bir kartla girer.
# kullanım: python3 boss.py <kök> <port> <deneme> [bosslar] [başlangıç canı]
import sys,os,re,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
kok,port,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);L=[int(x) for x in (sys.argv[4] if len(sys.argv)>4 else '1,2,3,4,5').split(',')]
o=Oyun(port,kok=kok);o.ac()
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'hikaye.py'),encoding='utf8').read();BOT=re.search(r"BOT=r'''(.*?)'''",s,re.S).group(1)
# bot yenilince baştan denemesin, sonucu dönsün; insan gibi gecikmeli kaçsın
BOT=BOT.replace("if(++L.olum>12)return","if(++L.olum>0)return")
o.J("(()=>{"+BOT.replace('window.BOT=','window.BOT=',1)+"})()")
o.J("window.CM_ANS=WORLDS.get('tapinak').answer;window.GONG=WORLDS.get('tapinak').gongs;window.FW=1")
CAN=int(sys.argv[5]) if len(sys.argv)>5 else 100
CP={1:1,2:2,3:2,4:1,5:1}
SI={'onerilen':None,'siradan':'k001'}
KS={1:'k061',2:'k050',3:'k043',4:'k041',5:'k044'}
o.J("SAVE.d.saga.done=5;for(const c of KART)SAVE.d.cards[c.id]=1")
for b in L:
    R={}
    for ad,k in SI.items():
        k=k or KS[b];w=0;t=[];h=[]
        for i in range(N):
            r=o.J("""(([b,cp,k,i])=>{let s=i*7919+b;Math.random=()=>(s=(s*16807)%%2147483647)/2147483647;SAVE.d.card=k;for(const c of KART)delete SAVE.d.cards[c.id];SAVE.d.cards[k]=1;for(const c of CARDS)if(!c.no)delete SAVE.d.cards[c.id];DO('close');DO('sg:'+b);DO('sgo:'+cp);CM.SAGA.pl.hp=%d;const r=BOT(b,420);const v=[r.son,r.t,Math.round(r.hasar)];DO('sgq');return v})(%s)"""%(CAN,json.dumps([b,CP[b],k,i+1])))
            w+=r[0]=='bitti';t.append(r[1]);h.append(r[2])
        R[ad]={'kart':k,'kazanma':f'{w}/{N}','sure':round(sum(t)/N),'hasar':round(sum(h)/N)}
    print('boss',b,json.dumps(R,ensure_ascii=False),flush=True)
print('hata',o.hata[:2]);o.kapat()
