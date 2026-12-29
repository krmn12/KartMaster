# beş bölüm arka arkaya, hikâye ilerlemesi sıfırdan: kilitler, ödüller ve kayıt her bölümden sonra denetlenir
# ön koşul: hikâyeyi açan ilk 30 kule bölümü kayda hazır yazılır; bot bulmaca cevaplarını bilir ve tam nişan alır
import sys,os,re,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ort import Oyun
bu=os.path.dirname(os.path.abspath(__file__));BOT=re.search(r"BOT=r'''(.*?)'''",open(os.path.join(bu,'hikaye.py')).read(),re.S).group(1)
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8498);o.ac();J=o.J;ok=0
def hazir():J(BOT);J("window.FW=1;window.CM_ANS=WORLDS.get('tapinak').answer;window.GONG=WORLDS.get('tapinak').gongs")
J("(()=>{SAVE.d.kule.s=Object.fromEntries(Array.from({length:30},(_,i)=>[i+1,7]));SAVE.put()})()");o.ac();hazir()
for n in range(1,6):
    J("DO('story')");J(f"DO('sg:{min(5,n+1)}')");kilit=n==5 or J("[...document.querySelectorAll('[data-a^=\"sgo:\"]')].every(b=>b.disabled)")
    J(f"DO('sg:{n}')");a=J(f"[SAVE.d.coin,SAVE.d.gem,SAVE.d.saga.done,CHAPTERS[{n-1}].odul.coin,CHAPTERS[{n-1}].odul.gem]");J("document.querySelector('[data-a^=\"sgo:\"]:not(:disabled)').click()")
    r=J(f"BOT({n},700)");J("(()=>{for(let i=0;i<360;i++)CM.update(1/60)})()");o.pg.wait_for_timeout(1500);b=J("[SAVE.d.coin,SAVE.d.gem,SAVE.d.saga.done]")
    J("DO('close')");J("CM.SAGA.on?DO('sgq'):0");o.ac();hazir();c=J("[SAVE.d.coin,SAVE.d.gem,SAVE.d.saga.done]")
    iyi=r['son']=='bitti' and b[2]==n and b[0]-a[0]>=a[3] and b[1]-a[1]>=a[4] and c==b and kilit;ok+=iyi
    print('TAMAM' if iyi else 'HATA',n,r['son'],'sonraki kilitli' if kilit else 'KİLİT YOK','altın',a[0],'>',b[0],'elmas',a[1],'>',b[1],'bitmiş',b[2],'yeniden açılış',c==b,'yenilgi',r['olum'],o.hata[:2],flush=True)
print(ok,'/ 5');o.kapat()
