# Şişe Atışı denetimi. kullanım: python3 sise.py <port> [ilk son]  (bölüm aralığı verilirse yalnız o bölümler gerçek çizim girdisiyle oynanır)
import sys
from ort import Oyun
o=Oyun(int(sys.argv[1]) if len(sys.argv)>1 else 8150,w=393,h=740);ok=n=0
def b(ad,x,ek=''):
    global ok,n;n+=1;ok+=bool(x);print(' ok  ' if x else 'KALDI',ad,str(ek)[:300],flush=True)
o.ac();J=o.J
o.pg.evaluate("""window.U=k=>{for(let i=0;i<k;i++)CM.update(1/60)};window.BIT=b=>b.broken||b.vur;
window.YOLCIZ=(q,b,son=1)=>{const w=document.getElementById('gl').clientWidth,m=CM.S.hand.cardM,s=CM.project([m[12],m[13],m[14]]),Y=[],dx=q[0]-s[0],dy=q[1]-s[1],l=Math.hypot(dx,dy);for(let i=0;i<=24;i++){const t=i/24*son,k=4*t*(1-t)*b*w;Y.push({x:s[0]+dx*t-dy/l*k,y:s[1]+dy*t+dx/l*k,t:i*12})}return Y};
window.ATIS=(q,b)=>{if(!CM.cizAt(YOLCIZ(q,b),false))return 0;let g=0;do{U(6);g++}while(!['ready','done'].includes(CM.state.state)&&g<160);return 1};
window.BOT=n=>{DO('start:level:'+n);U(70);const S=()=>CM.state;S().L.cards=99;if(S().L.time)S().L.time=9999;const R={n,duz:0,dene:0,kal:[]};
 for(const b of CM.S.bottles){let i=0;for(const e of[0,.16,-.16,.28,-.28,.10,-.10,.40,-.40,0,.2,-.2,.3,-.3,.05,-.05]){if(BIT(b))break;i++;R.dene++;U(20*(i>9?i:1));ATIS(CM.project(V.add(b.com,[0,b.T.H*.08,0])),e)}if(!BIT(b))R.kal.push(b.h.t);else if(i==1)R.duz++}
 for(const g of CM.cfg.govde)if(g.board)for(const e of[0,.16,-.16,.28,-.28,0]){if(S().L.bulls>=CM.cfg.bulls||S().state=='done')break;ATIS(CM.project([g.c0[0],g.c0[1]+.03,g.c0[2]]),e)}
 R.st=S().state;R.modal=!document.getElementById('modal').hidden;return R};0""")
if len(sys.argv)>3:
    for k in range(int(sys.argv[2]),int(sys.argv[3])+1):
        J("CM.S.fxq=0");r=J(f"BOT({k})");b(f"{k}. bölüm bitirilebilir",not r['kal'] and r['st']=='done' and r['modal'],r);J("DO('quit')")
else:
    c=J("Array.from({length:40},(_,i)=>{const c=levelCfg(i+1);return[JSON.stringify([c.govde.map(g=>[g.k,g.c0,g.h,g.r,g.fn]),c.hedef]),c.ortam,c.hedef.map(h=>h.t).join(''),c.mes,c.engel]})")
    b('40 bölümün hepsi farklı düzende',len(set(x[0] for x in c))==40);b('aynı numara hep aynı bölüm',J("[1,17,40].every(n=>JSON.stringify(levelCfg(n))==JSON.stringify(levelCfg(n)))"))
    b('beş ortam da kullanılır',set(x[1] for x in c)=={0,1,2,3,4});t=set(''.join(x[2] for x in c));b('bütün hedef tipleri kullanılır',t==set(J("Object.keys(SISE.TIP)")),len(t));b('hedefler uzaklaşır',c[-1][3]>9 and c[0][3]<4,[c[0][3],c[-1][3]]);b('engelli bölüm sayısı',sum(x[4]>0 for x in c)>=25,sum(x[4]>0 for x in c))
    # kayıt korunur
    J("SAVE.d.stars={1:3,2:2,3:1};SAVE.put()");o.ac();o.pg.evaluate("window.U=k=>{for(let i=0;i<k;i++)CM.update(1/60)};0");b('eski yıldızlar korunur',J("JSON.stringify(SAVE.d.stars)=='{\"1\":3,\"2\":2,\"3\":1}'"))
    J("DO('sise')");b('4. bölüm açık, 5. kilitli',J("(()=>{const B=[...document.querySelectorAll('.lv button')];return !B[3].disabled&&B[4].disabled&&B.length==40})()"))
    # parmakla gerçek dokunuş: çiz, iptal, kısa dokunuş
    J("DO('start:level:1');U(70)");pg=o.pg;R=J("(()=>{const r=document.getElementById('gl').getBoundingClientRect(),m=CM.S.hand.cardM,s=CM.project([m[12],m[13],m[14]]),q=CM.project(CM.S.bottles[1].com);return[r.left+s[0],r.top+s[1],r.left+q[0],r.top+q[1]]})()")
    pg.mouse.move(R[0],R[1]);pg.mouse.down();pg.mouse.move(R[0]+5,R[1]-30,steps=10);yz=J("document.querySelector('.say').textContent");pg.mouse.up();b('kısa çizim atışı iptal eder',J("CM.state.shots")==0 and 'iptal' in yz,yz)
    pg.mouse.move(R[0],R[1]);pg.mouse.down();pg.mouse.move(R[2],R[3],steps=14);pg.mouse.up();J("U(140)");b('parmakla çizilen atış vurur',J("CM.state.broken")==1,J("[CM.state.shots,CM.state.broken]"))
    J("U(200)");R=J("(()=>{const r=document.getElementById('gl').getBoundingClientRect(),q=CM.project(CM.S.bottles[0].com);return[r.left+q[0],r.top+q[1]]})()");pg.mouse.click(*R);J("U(140)");b('kısa dokunuş düz atar ve vurur',J("CM.state.broken")==2)
    J("DO('quit')")
    # her tip: kırılma davranışı
    r=J("""(()=>{const R={};for(const t in SISE.TIP){const T=SISE.TIP[t],B=newBottle(0,-3,[.5,.7,.6],1,T);if(T.mal=='metal'){R[t]='metal';continue}const L=shatter(B,V.add(B.com,[0,0,T.R]),[0,0,-11],rng(5)),e=L.filter(s=>s.ext>.004).map(s=>s.ext).sort((a,b)=>a-b);R[t]=[L.length,+(e[e.length-1]/e[0]).toFixed(1),L.every(s=>[...s.p,...s.v,...s.w].every(isFinite))]}return R})()""")
    b('her cam ve porselen farklı boyda parçalara ayrılır',all(v=='metal' or v[0]>30 and v[1]>4 and v[2] for v in r.values()),r)
    # parçalar yere iner ve durur; teneke kırılmaz, savrulur
    r=J("(()=>{DO('start:level:4');U(70);const b=CM.S.bottles.find(b=>b.h.t=='m');CM.tap(...CM.project(b.com));U(40);const v=V.len(b.v);U(300);return[b.vur,b.broken,b.v.length,b.com[1]<1,b.awake]})()");b('teneke kırılmaz, savrulup durur',r[0] and not r[1] and not r[4],r);J("DO('quit')")
    r=J("(()=>{DO('start:level:2');U(70);CM.tap(...CM.project(CM.S.bottles[0].com));U(700);const g=CM.S.shards[0];return[CM.S.shards.length,g&&g.list.every(s=>s.sleep),g&&Math.min(...g.list.map(s=>s.p[1]))]})()");b('cam parçaları yere inip durur',r[0]>=1 and r[1] and r[2]>-.01,r);J("DO('quit')")
    # zincir
    r=J("(()=>{DO('start:level:8');U(70);const b=CM.S.bottles[0];CM.tap(...CM.project(b.com));U(200);return[CM.S.bottles.filter(b=>b.broken).length,CM.state.shots]})()");b('zincirde tek kart bütün diziyi kırar',r==[4,1],r);J("DO('quit')")
    # kart engelin içinden geçmez: direk arkasındaki hedefe düz atış
    r=J("(()=>{DO('start:level:3');U(70);const b=CM.S.bottles[0];CM.tap(...CM.project(b.com));let en=9;const k=CM.cfg.govde.find(g=>g.eng).o;for(let i=0;i<120;i++){CM.update(1/60);const f=CM.state.fly;if(f)en=Math.min(en,colDist(k,f.p))}return[b.broken,en]})()");b('kart direğin içinden geçmez',not r[0] and r[1]>-.012,r);J("DO('quit')")
    # suya düşen
    r=J("(()=>{DO('start:level:13');U(70);const b=CM.S.bottles[0];b.awake=true;b.v=[-1.2,1.2,0];U(150);return[b.broken,CM.state.broken]})()");b('suya düşen hedef sayılır',r==[True,1],r);J("DO('quit')")
    # bellek: bölümlere girip çıkınca ekran kartı nesnesi birikmez
    J("(()=>{const p=WebGL2RenderingContext.prototype,c=p.createBuffer,d=p.deleteBuffer;window.BF=0;p.createBuffer=function(){BF++;return c.call(this)};p.deleteBuffer=function(x){if(x)BF--;return d.call(this,x)}})()")
    tr="for(const n of[2,6,10,14,18]){DO('start:level:'+n);U(70);CM.tap(...CM.project(CM.S.bottles[0].com));U(90);DO('quit')}";J("(()=>{%s})()"%tr);a=J("BF");J("(()=>{%s%s%s})()"%(tr,tr,tr));z=J("BF");b('tekrar tekrar girince bellek büyümez',z-a<=6,[a,z])
    # çıkınca öteki modlar etkilenmez
    J("DO('start:level:14');U(20);DO('quit');SAVE.d.kule.s={1:1};DO('kOyna:1');U(30)");b('çıkınca bölümler doğru kurulur',J("!CM.S.dis&&CM.S.kule==1&&CM.TOWER.on&&CM.S.bottles.length==0"));J("DO('kpa');DO('kCik');DO('start:level:3');U(10)");b('depoya dönünce salon ışığı geri gelir',J("!CM.S.dis&&!CM.S.sky&&ROOM.x==3.5"));J("DO('quit')")
    J("DO('daily');DO('start:daily:0');U(60)");b('günlük mücadele açılır',J("CM.cfg.ad=='Günlük Mücadele'&&CM.S.bottles.length>2"));J("DO('quit')")
    # tıkanma: üst üste kaybedene ek kart
    r=J("(()=>{const R=[];SAVE.d.yen={};for(let i=0;i<4;i++){DO('start:level:14');R.push(CM.state.L.cards);U(70);CM.state.L.cards=1;CM.tap(200,60);U(500);if(CM.state.state!='done')return'bitmedi';DO('quit')}R.push(SAVE.d.yen.s14);return R})()");b('üst üste kaybedene ek kart',isinstance(r,list) and r[0]==r[1] and r[2]==r[0]+1 and r[3]==r[0]+2 and r[4]==4,r)
    # kesme: açı parmağın son doğrultusudur, hedef iki yarıya ayrılır
    o.pg.evaluate("window.KESAT=(n,i,ac)=>{DO('start:level:'+n);U(80);const H=CM.S,b=H.bottles[i],m=H.hand.cardM,s=CM.project([m[12],m[13],m[14]]),q=CM.project(b.com),f=ac*Math.PI/180,Y=[],g=[q[0]-Math.cos(f)*90,q[1]+Math.sin(f)*90];for(let i=0;i<=20;i++){const t=i/20;Y.push({x:s[0]+(g[0]-s[0])*t,y:s[1]+(g[1]-s[1])*t,t:i*12})}for(let i=1;i<=14;i++)Y.push({x:g[0]+(q[0]-g[0])*i/14,y:g[1]+(q[1]-g[1])*i/14,t:250+i*12});H.kesN=null;CM.cizAt(Y,false);let z=0;while(!H.kesN&&z++<220)CM.update(1/60);const c=H.kesN;const Z=H.yarim.map(y=>[y.s,y.T.m,y.geo,V.dot(V.sub(y.com,b.com),c||[0,1,0])]);U(700);return[c?Math.round(Math.atan2(-c[0],c[1])*57.3):null,Z.length,Z.length==2&&Z[0][1]+Z[1][1],b.T.m,H.yarim.every(y=>!y.awake),Z.length==2&&Z[0][3]>Z[1][3]]};0")
    R=[(n,a,J(f"KESAT({n},{i},{a})")) for n,i,a in((2,0,0),(2,0,30),(2,0,-45),(5,0,15),(5,1,60),(13,1,-20),(17,0,40),(13,2,0))];J("DO('quit')")
    b('kesme açısı parmağın doğrultusunu izler (en çok 8 derece fark)',all(r[0] is not None and abs(r[0]-a)<=8 for _,a,r in R),[(a,r[0]) for _,a,r in R])
    b('hedef iki parçaya ayrılır, kütle korunur',all(r[1]==2 and abs(r[2]-r[3])<.02 and r[5] for _,_,r in R),[r[1:4] for _,_,r in R]);b('yarımlar düşüp durur ya da kırılır',all(r[4] for _,_,r in R))
    # gerçek dokunma olayları: bölümler ile aynı dinleyici, aynı çizgi
    cd=o.cx.new_cdp_session(pg);T=lambda t,*P:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':k} for k,(x,y) in enumerate(P)]})
    def cizgi(K,Q,bit=True):
        T('touchStart',K)
        for i in range(1,31):T('touchMove',(K[0]+(Q[0]-K[0])*i/30+30*(1-abs(i/15-1)),K[1]+(Q[1]-K[1])*i/30));J("CM.update(1/60)")
        r=J(f"(()=>{{const c={{t:CM.TOWER.on?CM.TOWER.cizimde:CM.CIZ.cizimde}}.t;return c&&[c.Y.length,c.Y[c.Y.length-1].x,c.Y[c.Y.length-1].y,CM.ANIM.nis,CM.ANIM.yan]}})()")
        if bit:T('touchEnd')
        return r
    J("SAVE.d.kule.s={1:1};DO('kOyna:1');U(120)");k1=cizgi((200,560),(230,250));J("DO('kpa');DO('kCik')");J("DO('sise');DO('start:level:1');U(120)");k2=cizgi((200,560),(230,250));b('aynı parmak hareketi iki modda aynı çizgiyi ve aynı el duruşunu verir',k1 and k2 and k1[0]==k2[0] and abs(k1[1]-k2[1])<.1 and abs(k1[3]-k2[3])<.02 and abs(k1[4]-k2[4])<.08,[k1,k2]);b('dokunmayla atış yapılır',J("CM.state.shots")==1)
    J("U(300)");n0=J("CM.state.shots");cizgi((200,560),(230,250),False);T('touchStart',(230,250),(100,400));T('touchEnd');b('ikinci parmak çizimi iptal eder',J("CM.state.shots")==n0 and J("!CM.CIZ.cizimde"))
    J("U(60)");cizgi((200,560),(120,330));J("U(26)");s0=J("CM.state.state");cizgi((200,560),(290,320));J("U(90)");b('kart uçarken sonraki atış çizilebilir',J("CM.state.shots")==n0+2,[s0,n0,J("CM.state.shots")])
    J("U(200)");T('touchStart',(200,150));
    for i in range(1,12):T('touchMove',(200+i*8,150))
    T('touchEnd');J("U(3)");b('boş yeri sürüklemek atış yapmaz, bakışı çevirir',J("Math.abs(CM.S.cam[12])>.05"),J("CM.S.cam[12]"));J("DO('quit')")
    # güvenli görüntüde (iPhone) beş ortam da çizilir
    J("localStorage.setItem('km.guvenli','1')");o.ac();J("window.U=k=>{for(let i=0;i<k;i++)CM.update(1/60)}");V=[]
    for k in(1,5,9,13,17):
        J(f"DO('start:level:{k}');ADIM(40)");o.foto(f'/tmp/guv{k}.png');from PIL import Image,ImageStat;s=ImageStat.Stat(Image.open(f'/tmp/guv{k}.png').convert('L').crop((40,120,350,480)));V.append((round(s.mean[0]),round(s.stddev[0])));J("DO('quit')")
    b('güvenli görüntüde beş ortam da çizilir',J("R3D.guvenli") and all(20<m<235 and d>12 for m,d in V),V)
if o.hata:print('sayfa hatası',o.hata[:3])
print(f'şişe atışı {ok}/{n}, sayfa hatası {len(o.hata)}');o.kapat();sys.exit(ok<n)
