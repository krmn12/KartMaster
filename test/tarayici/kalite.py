# Kalite turu denetimi: isabet ve ıska ayrımı, isabet sayımı, bekleme hareketleri, yeni engel tanıtımı, altın köprüsü, pil tasarrufu, ekran yenileme.
# kullanım: python3 kalite.py <port>
import sys
from ort import Oyun
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8590);o.ac();J=o.J;pg=o.pg;ok=n=0
def b(ad,x,ek=''):
    global ok,n;n+=1;ok+=bool(x);print(' ok  ' if x else 'KALDI',ad,str(ek)[:240],flush=True)
J("SAVE.reset();for(let i=1;i<300;i++)SAVE.d.kule.s[i]=1;SAVE.put();window.PP=[];new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>PP.push(n.textContent)))).observe(document.getElementById('pops'),{childList:true})")
def at(no,dx,dy=0,ad=170,yeni=1):
    if yeni:J(f"DO('levels')");J(f"DO('kOyna:{no}')");J("ADIM(200)")
    J("PP.length=0;SFX.log.length=0;0");J(f"(()=>{{const W=CM.TOWER,L=W.G.hedefler.filter(b=>!b.gone&&!W.G.dustu(b)),b=L[0]||W.G.parca[0],s=CM.project(b.p);return W.throwAt(s[0]+{dx},s[1]+{dy})}})()");J(f"ADIM({ad})")
    return J("({p:PP.join('|'),s:SFX.log.slice(),i:CM.TOWER.G.isabet||0,k:CM.TOWER.G.say()})")
r=at(1,0);b('isabette çınlama var, ıska sesi yok','isabet' in r['s'] and 'iska' not in r['s'] and r['i']==1 and r['k']==1,r)
r=at(1,120);b('ıskada sönük ses ve yazı, çınlama yok','iska' in r['s'] and 'isabet' not in r['s'] and 'Iska' in r['p'] and r['i']==0,r)
r=at(15,90,-30);b('direğe giden kart isabet sayılmaz','isabet' not in r['s'] and r['i']==0,r)
J("DO('levels')");J("DO('kOyna:5')");J("ADIM(200)");J("SFX.log.length=0;0");J("(()=>{const p=CM.TOWER.G.pads[0],s=CM.project([p.p[0],p.p[1]-.25,p.p[2]+p.dim[2]]);return CM.TOWER.throwAt(s[0],s[1]+30)})()");J("ADIM(170)");b('kaideye çarpan kart isabet sayılmaz',J("CM.TOWER.G.isabet||0")==0,J("SFX.log.join(' ')"))
r=at(9,0,0,300);b('çoklu düşüş söylenir','parça' in r['p'] or 'birden' in r['p'],r['p'])
# bekleme hareketleri: yedi çeşit, üst üste aynısı yok
J("DO('levels')");J("SAVE.d.takili.har='h_ust';DO('kOyna:1')");K=J("(()=>{const A=[];let son='';CM.S.har=null;for(let i=0;i<60*240;i++){CM.update(1/60);const k=CM.ANIM.klip||'';if(k&&k!=son)A.push(k);son=k}return A})()");Z=[k for k in K if k!='ozel']
b('bekleme hareketleri çeşitli',len(set(Z))>=6,sorted(set(K)));b('aynı hareket üst üste gelmez',all(x!=y for x,y in zip(Z,Z[1:])))
# yeni engel
J("DO('kCik')");T=J("[11,21,31,41,51,61,88,101,104,107].map(n=>{DO('kSec:'+n);SAVE.d.kule.s[n]=0;DO('kSec:'+n);const e=document.querySelector('.kr .yen');return e?e.textContent:''})");b('on yeni engel ilk göründüğü bölümde tanıtılır',all(t.startswith('Yeni:') for t in T) and len(set(T))==10,T)
# ekran yenilenince kaydırma korunur, giriş animasyonu tekrar oynamaz
J("DO('settings')");J("(document.querySelector('#screen .body').scrollTop=120,0)");y0=J("document.querySelector('#screen .body').scrollTop");J("DO('tPil')");b('ayar değişince ekran yerinde kalır',J("document.querySelector('#screen .body').scrollTop")==y0 and J("document.getElementById('screen').classList.contains('ayni')"),y0)
b('pil tasarrufu kayda geçer',J("SAVE.d.set.pil===true&&CM.S.pil===true"))
J("DO('tPil')");b('pil tasarrufu kapanır',J("CM.S.pil===false"))
for w,h in((320,568),(390,844),(430,932)):
    pg.set_viewport_size(dict(width=w,height=h));pg.wait_for_timeout(150);J("DO('card:k001')");J("ADIM(3)");q=J("(()=>{const p=document.querySelector('.det').getBoundingClientRect(),t=document.querySelector('.top').getBoundingClientRect(),c=CM.S.cards[0].m,g=document.getElementById('stage').getBoundingClientRect(),Y=[-1,1].map(s=>CM.project(M.pt(c,[0,s*CARD.h/2,0]))[1]+g.top);return[Math.min(...Y),Math.max(...Y),t.bottom,p.top]})()");b(f'büyük kart {w}×{h} boşluğa sığar',q[0]>q[2]-8 and q[1]<q[3]+4 and q[1]-q[0]>(q[3]-q[2])*.45,[round(x) for x in q])
pg.set_viewport_size(dict(width=390,height=844))
# altın köprüsü
o.ac(False);J("SAVE.reset();SAVE.put();localStorage.setItem('kmk',JSON.stringify({coin:1900,stars:{},inv:[0,0,0,0,0],open:30}));0");c=J("SAVE.d.coin");J("DO('rescue')");pg.wait_for_function("document.getElementById('rescue').contentWindow.KM");pg.wait_for_timeout(900)
b('kurtarma açılınca karşılıksız altın gelmez',J("SAVE.d.coin")==c);R="document.getElementById('rescue').contentWindow"
b('kurtarmada gerçek altın yazar',J(f"{R}.document.getElementById('coin').textContent.trim()")==str(c),J(f"{R}.document.getElementById('coin').textContent"))
J(f"{R}.KM.save().coin+=40;{R}.document.getElementById('ses').onclick()");pg.wait_for_timeout(300);b('kazanılan altın bir kez ana kayda geçer',J("SAVE.d.coin")==c+40,J("SAVE.d.coin"))
b('hata yok',not o.hata,o.hata[:2]);print(f'kalite {ok}/{n}');o.kapat();sys.exit(ok!=n)
