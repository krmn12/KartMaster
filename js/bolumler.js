/* ---------- 300 BÖLÜM: her satır  Ad | amaç | önerilen kart türleri | düzenek | platformlar ----------
   amaç: h hedefleri düşür, yNN parçaların %NN'ini düşür, k kırılabilirleri kır, p varilleri patlat; sonuna tNN = süre sınırı
   Desen dili ve kurucular kule.js içindedir. Yeni bölüm eklemek için dünyaya satır eklemek yeter. */
const DUNYA=[
['Tahta Kuleler','tahta','Tahtayı kes, devir, dengesini boz',`
İlk Kule|h|kesici|x/t/t
İki Kardeş|h|kesici|@-.5 x/t/t;@.5 x/t
Küçük Kapı|y80|kesici|-TTT/l.l
Basamaklar|y70|kesici darbe|!merdiven t 3
Kutu Piramidi|y75|darbe|x/tt/ttt
İnce Direkler|h|kesici|x.x/-TTT/l.l
Yonga Kulesi|y70|darbe|!jenga t 6
Köprü Ayağı|h|kesici darbe|x/-TTTTT/t...t/t...t
Domino Dizisi|y85|darbe|!domino t 8
Sallanan Kütük|h|kesici|!asili kutuk 1.35 .45 .11;xx/tt
Dört Direkli Kat|y75|kesici darbe|!kat t 3
Fıçı Yığını|y75|darbe|!yatik t 3
Tahterevalli|h|darbe kesici|!terazi .75;@-.55,0 ^.42 x;@.55,0 ^.42 x
Burgu Merdiven|y70|darbe|!spiral t 12
Halka Kule|y70|darbe kesici|!halka t 8 4
Asma Köprü|h|kesici darbe|!kopru 6 1.2 .4;@-.25,0 ^.45 x;@.25,0 ^.45 x
Küçük Pagoda|y75|kesici darbe|!pagoda t 4
Denge Kuleleri|h|darbe kesici|x...x/-TTTTT/.t./ttt
Kafesteki Fener|h|kesici|!kafes
Tahta Kale|y75|darbe kesici|t.t.t/-TTTTT/t.x.t/-TTTTT/t.l.t`],
['Patlayıcı Variller','barut','Fitili ateşle, patlamayı zincirle',`
İlk Fitil|p|ates|p/t
Saklı Varil|y80|ates|tt/tp/tt
Zincirleme|p|ates simsek|@-.75 p;@-.25 p;@.25 p;@.75 p
Varil Masası|y80|ates|t.t.t/-TTTTT/l.p.l
Tepedeki Bomba|h|ates|p/xx/tt/tt
Karışık Fıçılar|y80|ates|o/oo/pop
İki Kule Bir Varil|y80|ates patlama|@-.42 t/t/t/t;@.42 t/t/t/t;p
Asılı Bomba|h|ates kesici|!asili varil 1.5 .35 .12;xxx/ttt
Cephanelik|p|ates simsek|-TTTTT/l.l.l/-TTTTT/lplpl
Barut Köprüsü|h|ates|!kopru 7 1.3 .5;p;^.55 x
Taş Siper|p|ates darbe|p/sss/sps
Domino Fitili|y85|ates darbe|!domino t 7;@.75 p;@-.75 p
Halka Cephane|y80|ates|!halka t 8 3;p
Üç Katlı Barut|y80|ates|!kat t 3;@-.6 p;@.6 p
Barut Mahzeni|y85|ates simsek|@-.5 !yatik p 2 .11;@.5 !yatik p 2 .11
Yüksek Raf|h|ates darbe|x.p.x/-TTTTT/t...t/t...t/t...t
Aslanı Koru|h|ates|@-.82 a;@.45 x/p/t
Barut Pagodası|y80|ates|!pagoda t 4 .44;@-.8 p;@.8 p
Zincir Tepki|p|ates simsek|p...p/-T...T/p...p/-TTTTT/p.p.p
Cephane Kulesi|y80|ates patlama|p/-TTT/t.t/-TTTTT/tp.pt/-TTTTT/t.o.t`],
['Taş Kaleler','tas','Ağır taşlar güçlü darbe ister',`
Taş Sütun|h|darbe|y/s/s/s
Sur Parçası|y70|darbe|s.s.s/-SSSSS/sssss
Kale Kapısı|y70|darbe|s.s/-SSS/s.s/s.s
Taş Basamaklar|y70|darbe patlama|!merdiven s 4
Kemer|y80|darbe|!kemer s
Küçük Burç|y70|darbe patlama|!halka s 8 4 .36
Sütunlu Avlu|h|darbe|!sut s 4;@-.54 ^.74 h;@.54 ^.74 h
Taş Masa|h|darbe|y..y/-SSSS/s..s/s..s
Kuşatma Güllesi|y75|kesici darbe|!gulle 1.7 .95 -1;ss/ss/ss
Taş Piramit|y65|darbe patlama|!pir3 s 3 .24
Çift Burç|h|darbe|@-.55 !halka s 6 3 .24;@.55 !halka s 6 3 .24;@-.55 ^.66 y/-SSS;@.55 ^.66 y/-SSS
Asma Kaya|h|kesici darbe|!asili tas 1.6 .4 .16;yyy/sss
Dar Geçit|h|golge darbe|@-.3 s/s/s;@.3 s/s/s;@0,-.28 y/s
Harabe|y70|darbe|@-.7 s/s;@-.05 s./ss/ss;@.65 L/L
Saat Kulesi|h|darbe|y/-SSS/L.L/-SSS/L.L
Taş Köprü|y75|darbe patlama|sssss/-SSSSS/s...s/s...s
Mezar Odası|h|darbe golge|-SSSSS/s.y.s/-SSSSS/s.y.s
Aslanlı Kapı|h|darbe|y.y/-SSS/s.s;@-.85 a;@.85 a
İç Kale|y70|darbe patlama|!halka s 9 3 .5;ss/ss|2,1.25
Taş Hisar|y70|darbe patlama|s.y.s/-SSSSS/ss.ss/-SSSSS/L.s.L`],
['Buz Blokları','buz','Buz kaygandır, ateş eritir',`
İlk Buz|k|ates|b/b
Buz Duvarı|k|ates darbe|bbb/bbb
Buzdaki Hedef|h|ates|x.x/bbb/bbb
Kaygan Basamak|y80|ates darbe|!merdiven b 3 .28
Buz Köprüsü|h|ates|x/-BBBBB/j...j
İglo|h|ates darbe|!halka b 8 3 .34;h
Donmuş Fıçılar|y80|ates darbe|o/oo/bob
Buz Penceresi|k|ates patlama|-BBBB/b..b/b..b
Sarkıtlar|h|ates darbe|!asili buz 1.5 .4 .12 2 .44;@-.22 x/t;@.22 x/t
Kutup Kulesi|y80|ates darbe|!jenga b 7
Buz ve Barut|k|ates|bpb/bbb
Buz Kafes|h|ates|@-.45 -BBB/bhb/bbb;@.45 -BBB/bhb/bbb
İnce Buz|h|ates darbe|x.x.x/-BBBBB/j.j.j/-BBBBB/j.j.j
Buz Pagodası|k|ates patlama|!pagoda b 3 .5 b
Kayan Taş|h|ates darbe|y.y/-BBBB/bssb
Buz Burgusu|k|ates patlama|!spiral b 9
Buzdağı|k|patlama ates|@0,.2 b/bb;@0,-.12 b/bb/bbb/bbbb
Buz Güllesi|k|kesici ates|!gulle 1.7 .95 1;b/bb/bb/bb
Donmuş Aslan|k|ates|@-.7 a;@.3 bb/bb/bb
Buz Sarayı|k|ates patlama|b.b.b/-BBBBB/j.b.j/-BBBBB/b.j.b`],
['Hareketli Platformlar','ray','Zamanı yavaşlat, doğru anı bekle',`
Kayan Kule|h|zaman darbe|x/-TT/tt|0,0,0,.8,.7 x,.5,6
Asansör|h|zaman darbe|x/t|0,.2,0,.8,.7 y,.28,5
Çift Ray|h|zaman darbe|x/t;&1 x/t|-.5,0,0,.7,.7 x,.25,4;.5,.55,-.5,.7,.7 x,.25,4,.5
Dönen Tabla|y80|zaman darbe|tt/tt|0,0,0,0,0 r,.6,.7
İleri Geri|y80|zaman darbe|-TTT/t.t/-TTT/t.t|0,0,0,1,.8 z,.25,6
Karşılıklı|h|zaman darbe|@-.0 xx/tt;&1 x.x/-TTT|0,0,.1,.8,.6 x,.45,5;0,.8,-.6,.9,.5 x,.45,5,.5
Dönme Dolap|h|zaman|x;&1 x;&2 x|.6,.6,0,.44,.44 d,.6,.55,9;-.3,.6,0,.44,.44 d,.6,.55,9,.333;-.3,.6,0,.44,.44 d,.6,.55,9,.667
Taşıyıcı Raf|h|zaman darbe|x;&1 x;&2 x|0,0,0,.6,.5 x,.7,6;0,.55,-.2,.6,.5 x,.7,6,.33;0,1.1,-.4,.6,.5 x,.7,6,.66
Gezen Kalkan|h|zaman darbe|x/oo|1.4,.8
Üç Asansör|h|zaman darbe|x;&1 x;&2 x|-.7,.4,0,.45,.5 y,.35,4;0,.4,0,.45,.5 y,.35,4,.33;.7,.4,0,.45,.5 y,.35,4,.66
Gezgin Burç|y75|zaman darbe|!halka s 7 3 .30|0,0,0,1,.9 x,.4,7
Zıt Yönler|y80|zaman darbe|tt/tt;&1 oo/tt|0,0,.2,.8,.5 x,.5,4;0,.75,-.5,.8,.5 x,.5,4,.5
Hızlı Vagon|h|zaman|x/o|0,0,0,.55,.6 x,.7,4.4
Cam Yolcu|k|zaman darbe|g.g/-TTT/t.t|0,0,0,1,.6 x,.45,5
Barut Vagonu|y85|zaman ates|tt/ptp/-TTTT|0,0,0,1,.7 x,.5,4.5
Çapraz Asansör|h|zaman darbe|x/t/-TT;&1 x/t/-TT|-.45,.35,0,.6,.6 y,.3,5;.45,.35,0,.6,.6 y,.3,5,.5
Gezgin Pagoda|y75|zaman darbe|!pagoda t 4 .40|0,0,0,1.2,.8 x,.35,6
Kalkan Perdesi|h|zaman golge|x.x/-TTT/t.t;!kalkan -.3 .4 .4 .7 .3 3;!kalkan .3 .4 .4 .7 -.3 3|1.4,.8
Uçan Ada|y80|zaman darbe|tt/oo/tt|0,.2,0,.8,.8 o,.45,.3,7
Raylı Kale|y75|zaman darbe|x/tt/-TTT/t.t;&1 x/t;&2 x/t|.9,.7;-.85,.5,-.2,.4,.5 y,.3,4;.85,.5,-.2,.4,.5 y,.3,4,.5`],
['Zincirli Tuzaklar','zincir','Zinciri kes, ağırlığı bırak',`
İlk Zincir|h|kesici|!asili hedef 1.2 .5;@-.75 x/t;@.75 x/t
Üç Sarkaç|h|kesici|!asili hedef 1.4 .5 .11 3 .42
Gülleyi Bırak|y75|kesici|!gulle 1.7 .95 -1;t/t/tt/tt
Kütük Salıncak|y75|kesici darbe|!asili kutuk 1.7 .5 .12;ttt/ttt
Fener Zinciri|h|kesici ates|!asili fener 1.5 .6 .1 4 .36
Asılı Kaya|y75|kesici|!asili tas 1.9 .3 .17;-TTTT/l..l/-TTTT/l..l/-TTTT/t..t
Zincir Köprü|h|kesici darbe|!kopru 8 1.4 .6;^.65 xx;x
Çifte Gülle|y70|kesici|!gulle 1.7 .95 -1 .11;@0,-.45 !gulle 1.7 .95 1 .11;t/tt/tt;@0,-.45 t/tt/tt|1.8,1.5
Buz Sarkacı|k|kesici ates|!asili buz 1.5 .5 .11 3 .42
Kristal Avize|k|simsek golge|!asili kristal 1.6 .4 .12 3 .4
Asılı Cephane|p|ates simsek|!asili varil 1.5 .5 .11 3 .42;ttt
Koçbaşı|h|darbe kesici|!asili kutuk 1.2 .6 .12;@0,-.38 x.x/t.t/t.t|2,1.2
Kafes ve Kaya|h|kesici|!kafes;!asili tas 1.6 .45 .15
Ağır Perde|h|kesici darbe|!asili metal 1.3 .5 .14 4 .33;@0,-.42 x.x.x|2,1.3
Halatın Ucu|y75|kesici|!gulle 1.7 .95 1;x/-TT/oo/tt
Aslanın Başında|h|kesici|!asili hedef 1.5 .5 .12 2 .8;a
Domino Güllesi|y75|kesici darbe|!domino t 8 .16;!gulle 1.55 1.0 -1 .1
Üç Boy Sarkaç|h|kesici|@-.62 !asili hedef 1.2 .3;!asili hedef 1.6 .9;@.62 !asili hedef 1.0 .4
Avize Salonu|y75|kesici darbe|!asili gulle 1.9 .35 .13;-TTTTT/l.l.l/-TTTTT/l.l.l
Zincir Kalesi|h|kesici darbe|t.x.t/-TTTTT/t.x.t/-TTTTT/t.t.t;!gulle 1.9 1.0 -1 .13`],
['Cam Kuleler','cam','Kırılgan ama sayıca çok',`
İlk Cam|k|golge|@-.4 g/c;@.4 g/c
Vazo Rafı|k|golge ruzgar|g.g.g/-TTTTT/t...t
Cam Sütunlar|k|golge|-TTTTT/Q.Q.Q
Kırılgan Piramit|k|patlama golge|c/ccc/ccccc
Cam Kat|k|patlama golge|@-.45 !kat c 2 .26 .14 c;@.45 !kat c 3 .26 .14 c
Vazolu Merdiven|k|golge|!merdiven s 4;@.3 ^.8 %.18 g;@.1 ^.6 %.18 g;@-.1 ^.4 %.18 g;@-.3 ^.2 %.18 g
Camdan Köprü|h|golge darbe|x...x/-CCCCC/c...c
Arkadaki Vazo|k|golge|@0,.27 mmm/mmm;@0,-.27 ggg/ttt|1.6,1
Cam Halka|k|patlama golge|!halka c 7 3 .36
Kristal Takım|k|golge patlama|g/-CCC/Q.Q/-CCC/Q.Q
Aynalı Duvar|k|patlama golge|@-.6 cc/cc/cc/cc;@.6 cc/cc/cc/cc|2.2,.8
Cam Yonga|k|patlama golge|@-.5 !jenga c 6 2;@.5 !jenga c 6 2;^.0 g
Camdaki Fener|h|golge|h/-CCC/Q.Q/-CCCC/cQQc;@-.8 h/s;@.8 h/s
Vazo Atlıkarıncası|k|zaman golge|@.35,.35 g;@-.35,.35 g;@.35,-.35 g;@-.35,-.35 g;g/t|0,0,0,0,0 r,.62,.8
Aslan ve Vazolar|k|golge kesici|g.a.g/-SSSSS/s.s.s
Cam Burgu|k|patlama|@-.5 !spiral c 8 .5 .26;@.5 !spiral c 9 .5 .24
Cam Domino|k|darbe golge|!domino c 6 .2 .26
Cam Pagoda|k|patlama golge|!kat c 3 .3 .13 c;@-.75 g/Q;@.75 g/Q
Asılı Camlar|k|simsek golge|!asili cam 1.5 .5 .11 4 .36
Cam Saray|k|patlama golge|g.z.g/-CCCCC/Q.c.Q/-CCCCC/c.Q.c`],
['Metal Düzenekler','metal','Mıknatısla çek, akımla sars',`
Çelik Kutu|h|manyetik|@-.5 uu/q.q;@.5 u/m
Varil Deposu|y80|manyetik|q.q/-MMMM/qqq/-MMMM/qqqq
Perçinli Duvar|y80|manyetik darbe|mmmm/mmmm/mmmm
Tahtadaki Metal|h|manyetik|utu/-TTT/t.t;@-.8 u/t;@.8 u/t
Çelik Çark|y75|manyetik darbe|!cark 1.15 .4 1.1 4;@0,-.35 ttt/ttt|1.8,1.1
Tavan Mıknatısı|h|simsek manyetik|!miknatis 1.1 hedef .12 3 .5;@0,-.35 u.u.u
Metal Raylar|y80|manyetik|!capraz m 9 .3
Mıknatıslı Gülle|y75|simsek|!miknatis 1.6 gulle .15;-TTT/l.l/-TTT/l.l
Çelik Köprü|h|manyetik|u.u.u/-MMMMM/m...m/i...i
Dişli Kulesi|y75|manyetik patlama|!halka m 6 5 .28;@-.75 q/q;@.75 q/q
Elektrik Hattı|h|manyetik simsek|u...u/i...i/-MMMMM/i.i.i/-MMMMM/m.m.m
Çift Çark|y75|darbe zaman|@-.45 !cark .8 .3 1.4 4;@.45 !cark .8 .3 -1.4 4;@0,-.35 tttt/tttt|1.8,1.1
Karışık Hurda|h|manyetik|ut/-TTT/mtm;@-.8 u/m;@.8 u/m
Manyetik Vinç|h|simsek darbe|!miknatis 1.5 metal .18 1;xx/tt
Zırhlı Kapı|h|darbe manyetik|!kalkan 0 .13 .9 .26 0 1 m;@0,-.1 u.u/-MMM/m.m
Çelik Pagoda|y75|manyetik|!pagoda m 4 .46 m
Hurda Fıçıları|y75|manyetik darbe|!yatik m 4;@0,-.34 mm.mm
Aslan Kasası|h|manyetik darbe|a;@-.62 u/m/m;@.62 u/m/m
Elektromıknatıs|h|simsek manyetik|!miknatis 1.5 hedef .11 4 .4;@0,-.35 mm/mm|1.9,1.1
Çelik Kale|y85|manyetik darbe|mum/-MMMMM/m.m.m/-MMMMM/m.q.m/-MMMMM/mm.mm`],
['Ateş Kuleleri','ates','Alev dokunduğuna sıçrar',`
Kibrit Kulesi|y85|ates|!kat t 3 .26 .14
Ateş Hattı|y85|ates|!domino t 9 .10 .16
Köz Yığını|y85|ates|@-.5 t/tt/ttt;@.5 t/tt/ttt;o
Buz Arası Ateş|y85|ates|ttt/bbbb/ttttt
Fener Ağacı|h|ates|h.h.h/-TTTTT/t.t/t.t
Yanan Köprü|h|ates|x.x/-TTTTT/l...l/-T...T/l...l
Fitil Duvarı|p|ates|tpt/tpt/tpt
Ateşten Uzak|h|ates|@-.6 x/t/t;@.6 x/t/t;a/s/s
Odun Deposu|y85|ates|!capraz t 7
Kül ve Taş|h|ates darbe|y..y/-TTTT/l..l
Saman Pagoda|y85|ates|!pagoda t 5 .5
Eriyen Ayaklar|h|darbe ates|y.y.y/-SSSSS/b.b.b
Alev Halkası|y85|ates|!halka t 9 4
Ateş ve Barut|y85|ates|t.p.t/-TTTTT/t.t.t/-TTTTT/p.t.p
Yanan Fenerler|h|ates|!asili fener 1.5 .5 .1 3 .42;ttt/ttt
Taş Ocak|h|ates golge|-SSSS/shhs/-SSSS/stts
Kundak|y85|ates|@-.45 !spiral t 12 .22 .28;@.45 !spiral t 12 .3 .28
Kızgın Raf|h|ates|xx.xx/-TTTTT/l.t.l/-TTTTT/l.t.l
Çift Ocak|y80|ates|@-.5 !kat t 3 .22;@.5 !kat t 3 .22;p
Ateş Tapınağı|y80|ates patlama|h.h/-TTT/t.t/-TTTTT/tt.tt/-TTTTT/l.l.l`],
['Manyetik Odalar','kutup','Akımı kes, tavan insin',`
Tek Kutup|h|simsek darbe|!miknatis 1.2 hedef .13;@-.7 u/t;@.7 u/t
Dörtlü Kutup|h|simsek darbe|!miknatis 1.2 hedef .11 4 .42;u.u.u
Düşen Ağırlık|y70|simsek|!miknatis 1.75 gulle .17;t/tt/ttt
Çift Kat Kutup|h|simsek|!miknatis 1.7 hedef .11 2 .9;!miknatis 1.1 hedef .11 1
Mıknatıs ve Cam|k|simsek|!miknatis 1.6 metal .14 3 .45;g.g.g/-TTTTT/t.t.t
Çeken Duvar|y85|manyetik|qqqq/mmmm/-MMMM/qqqq
Kutuplar Arası|h|simsek manyetik|@-.6 !miknatis 1.2 hedef .12;@.6 !miknatis 1.5 hedef .12;u/t/t
Kutup ve Barut|y80|simsek ates|!miknatis 1.6 gulle .13;tpt/ttt
Demir Yağmuru|h|simsek darbe|!miknatis 1.8 metal .13 4 .4;x.x.x/-TTTTT/l.l.l
Kalkanlı Kutup|h|simsek zaman|!kalkan 0 1.05 .5 .5 .5 3;!miknatis 1.3 hedef .13 2 .6
Demir Asansör|h|manyetik zaman|u.u/-MMM/i.i|0,.25,0,1,.7 y,.28,5
Buzlu Kutup|h|simsek ates|!miknatis 1.5 metal .13 2 .5;w.w/bbb
Demir Domino|y80|manyetik|@0,.2 !domino m 9 .2;@0,-.2 !domino m 8 .2|2,1
Akım Köprüsü|h|manyetik simsek|u.u.u/-MMMMM/q...q/m...m;u/m
Aslanın Kutbu|h|simsek manyetik|!miknatis 1.6 hedef .12 2 1.0;@-.5 u;@.5 u;a
Demir Kemer|y80|manyetik darbe|!kemer m .34 5;@-.8 m/m/m;@.8 m/m/m
Dönen Demir|h|manyetik zaman|@.35 u/m;@-.35 u/m|0,0,0,0,0 r,.62,.7
Kutup ve Zincir|h|simsek kesici|!miknatis 1.9 hedef .1 2 .6;@0,-.45 !asili hedef 1.1 .4 .11 3 .42|1.9,1.3
Ağır Tavan|y70|simsek|!miknatis 1.9 gulle .17 2 .6;-TTTTT/l.l.l/-TTTTT/l.l.l
Kutup Odası|h|simsek manyetik|!miknatis 1.9 hedef .11 3 .5;u.q.u/-MMMMM/i.m.i`],
['Dönen Kuleler','girdap','Dönen kulede açık yüzü yakala',`
Yavaş Dönüş|h|zaman darbe|x/tt|0,0,0,0,0 r,.5,.5
Dönen Duvar|y80|zaman darbe|tttt/tttt|0,0,0,0,0 r,.5,.7
Dönen Kapı|h|zaman darbe|x/-TTT/t.t/t.t|0,0,0,0,0 r,.52,.6
İki Tabla|y80|zaman darbe|t/tt/tt;&1 o/oo/tt|-.55,0,0,0,0 r,.42,.8;.55,.35,-.3,0,0 r,.42,-.8
Dönen Halka|y75|zaman darbe|!halka t 8 4 .34|0,0,0,0,0 r,.58,-.7
Fırıl Domino|y80|zaman darbe|!daire t 10 .42|0,0,0,0,0 r,.62,.6
Arkada Kalan|h|golge zaman|@0,.26 ss/ss;@0,-.26 x/t|0,0,0,0,0 r,.6,.55
Dönen Cam|k|golge zaman|@.36 g/t;@-.36 g/t;@0,.36 g/t;@0,-.36 g/t|0,0,0,0,0 r,.62,.9
Burgu Fırtınası|y75|zaman darbe|!spiral t 12 .45 .3|0,0,0,0,0 r,.5,.8
Dönen Burç|y70|darbe patlama|!halka s 7 4 .34|0,0,0,0,0 r,.56,.6
Üst Üste Tabla|h|zaman darbe|x..x/t..t;&1 x/t|0,0,0,0,0 r,.62,.6;0,.95,0,0,0 r,.36,-.9
Dönen Barut|y80|ates zaman|@.34 p/t;@-.34 p/t;t/t|0,0,0,0,0 r,.56,.7
Kristal Atlıkarınca|k|zaman golge|@.38 z;@-.38 z;@0,.38 z;@0,-.38 z;c/c|0,0,0,0,0 r,.62,.9
Dönen Masa|h|zaman darbe|x.x/-SSS/L/L|0,0,0,0,0 r,.5,.7
Çark ve Tabla|y75|zaman golge|@0,.3 !cark 1.0 .36 1.2 4;-TTT/tt/ttt|0,0,0,0,0 r,.5,.6
Dönen Kafes|h|kesici zaman|!kafes .22 .6|0,0,0,0,0 r,.52,.6
Üç Küçük Girdap|h|zaman darbe|x/t;&1 x/t;&2 x/t|-.7,0,0,0,0 r,.28,1;0,.6,-.3,0,0 r,.28,-1;.7,0,0,0,0 r,.28,1
Fırtına Pagodası|y70|darbe patlama|!pagoda s 3 .42 t|0,0,0,0,0 r,.62,.6
Dönen Sütunlar|h|darbe zaman|@.36 x/L/L;@-.36 x/L/L;@0,.36 x/L|0,0,0,0,0 r,.62,.6
Girdap Kulesi|y70|darbe patlama|!capraz t 10 .3;^1.1 x/-TTT|0,0,0,0,0 r,.6,.8`],
['Karma Tuzaklar','tuzak','Öğrendiklerini birlikte kullan',`
Sarkaç ve Kalkan|h|kesici zaman|!asili hedef 1.4 .5 .12 2 .6;!kalkan 0 .62 .5 .5 .5 3
Buz, Barut, Tahta|y80|ates|ttt/bpb/ttt
Kutup ve Fener|h|simsek ates|!miknatis 1.7 gulle .13;h.h/-TTT/l.l
Çark Arkası|h|darbe zaman|!cark .7 .55 1 6;@0,-.4 x.x/-TTT/t.t|1.8,1.2
Gülle ve Cam|k|kesici golge|!gulle 1.7 .95 -1;c/cc/ccc/ccc
Dönen Zincir|h|kesici zaman|x/t/t;@0,-.7 !asili hedef 1.6 .4 .11 3 .6|0,0,0,0,0 r,.45,.7
Taş, Buz, Ateş|h|ates darbe|y.y/-SSS/j.j/-TTT/t.t
Barutlu Sarkaç|y80|ates kesici|!asili varil 1.6 .4 .12 2 .5;tttt/oooo
Aslan ve Gülle|h|kesici|!gulle 1.75 .95 1 .12;@-.05 x/t/t;@0,-.45 a|1.9,1.3
Hareketli Mıknatıs|h|manyetik zaman|u/m;&1 u/q|-.4,0,0,.6,.6 x,.32,5.5;.4,.75,-.4,.6,.6 x,.32,5.5,.5
Kristal ve Kutup|k|simsek golge|!miknatis 1.6 metal .13 3 .45;z.z.z/-SSSSS/s.k.s
Köprü Altı|h|kesici ates|!kopru 7 1.3 .7;^.75 y;x.p.x
Kalkanlı Cephane|p|ates zaman|p.p.p/-TTTTT/t.p.t;!kalkan -.25 .4 .5 .6 .4 3;!kalkan .4 .8 .4 .4 -.4 4
Tahterevalli Tuzağı|h|darbe kesici|!terazi .75;@-.55 ^.42 x/t;@.55 ^.42 t/x
Buzda Pagoda|y75|ates darbe|!pagoda t 3 .42;@-.75 b/b/b;@.75 b/b/b
Demir Perde|h|golge manyetik|@0,.3 mmmm/mmmm;@0,-.25 x.x/-TTT/t.t|1.7,1.1
Asılı Domino|y75|kesici darbe|!domino t 7 .19;!asili tas 1.4 .35 .13 2 .7
Dönen Cephane|p|simsek zaman|@.36 p;@-.36 p;@0,.36 p;@0,-.36 p;s/s|0,0,0,0,0 r,.62,1
Üç Tuzaklı Kule|h|ates kesici|x/-TTT/bpb/-TTT/q.q;!asili kutu 1.9 .3 .11 2 .9
Tuzak Kalesi|h|darbe patlama|x.p.x/-TTTTT/s.u.s/-SSSSS/b.L.b`],
['Kristal Saray','kristal','Işıldayan her şeyi parçala',`
İlk Kristal|k|golge|@-.5 z/s;@.5 z/s;@0,-.2 z/s/s/s
Kristal Üçlü|k|golge simsek|z.z.z/-SSSSS/s.s.s
Kristal Küpler|k|patlama golge|k.k/-KKK/kkk;@-.8 z/s;@.8 z/s
Kristal Taç|k|patlama zaman|@.36 z;@-.36 z;@.18,.31 z;@-.18,.31 z;@.18,-.31 z;@-.18,-.31 z
Kristal Kemer|k|patlama darbe|!kemer k .46 9
Kristal Avlu|k|golge|!sut s 4;@-.54 ^.74 z;@-.18 ^.74 z;@.18 ^.74 z;@.54 ^.74 z
Asılı Kristaller|k|simsek golge|!asili kristal 1.5 .3 .12 4 .36
Kristal Halka|k|patlama|!halka k 8 3 .38
Taşın Kalbi|k|golge darbe|@0,.26 sss/sss;@0,-.05 zzz|1.5,1
Kristal Burgu|k|patlama golge|@-.5 !spiral k 7 .7 .3;@.5 !spiral k 9 -.5 .3
Prizma Köprüsü|h|golge darbe|x.x.x/-KKKKK/k...k/-KKKKK/k...k
Kristal Yonga|k|patlama|!capraz k 8 .26;@-.75 k/k/k;@.75 k/k/k
Işık Kulesi|k|golge patlama|z/-KKK/k.k/-KKK/k.k
Kristal Pagoda|k|patlama golge|@-.5 !kat k 3 .24 .13 k;@.5 !kat k 3 .24 .13 k
Aslanın Kristali|k|golge|z.a.z/-SSSSS/k.s.k
Kristal Rayı|k|zaman golge|z.z/-SSS/k.k|0,0,0,1,.6 x,.45,5
Kristal Domino|k|darbe golge|!daire k 9 .4
Çatlak Ayna|k|patlama golge|@-.55 k.k/-CCC/ckc;@.55 kck/-KKK/c.c
Kristal Sarkaç|k|simsek kesici|!asili kristal 1.7 .5 .13 3 .42;z.z/kkk
Kristal Taht|k|patlama golge|z.z.z/-KKKKK/k.k.k/-SSSSS/s.k.s/-SSSSS/k.s.k`],
['Ejderha Yuvası','ejder','Obsidyen serttir, zayıf yerini bul',`
Yuvanın Girişi|h|darbe|@-.4 y/-EEE/eee;@.5 y/e
Obsidyen Kapı|h|darbe patlama|y.y/-EEEE/e..e/e..e
Ejder Yumurtaları|h|darbe ruzgar|h.h.h/-EEEEE/e.t.e
Pullu Duvar|y65|darbe patlama|ee/eee/eee
Ateş Kesesi|p|ates simsek|epe/pep/eee;@-.7 p/e/e;@.7 p/e/e
Ejder Omurgası|y70|darbe patlama|!spiral e 14 .25 .34
Diş Sırası|y75|darbe|!domino e 7 .2
Kemik Köprü|h|kesici darbe|!kopru 8 1.4 .55;^.6 y;y
Ejder Pençesi|h|kesici simsek|!asili hedef 1.6 .3 .11 4 .36;e.e.e
Kızgın Yuva|h|ates golge|!halka e 8 2 .4;hh/tt
Obsidyen Kule|h|darbe patlama|y/-EEE/e.e/-EEE/e.e;@-.75 y/e/e;@.75 y/e/e
Alevli Mağara|h|ates darbe|-EEEEE/e.h.e/-TTTTT/ththt/-EEEEE/e.e.e
Ejder Kalbi|k|golge darbe|@0,.25 e.e/eee;@0,-.1 z/k|1.5,1
Kanat Çırpışı|h|zaman darbe|y/e;&1 y/e|-.5,.3,0,.6,.6 y,.3,3.6;.5,.3,0,.6,.6 y,.3,3.6
Kuyruk Darbesi|y60|kesici darbe|!gulle 1.75 .95 -1 .16;e/ee/ee
Obsidyen Sütunlar|h|darbe ates|h.h/-EEE/e.e/-TTT/t.t;@-.75 y/e/e;@.75 y/e/e
Ejder Hazinesi|h|darbe manyetik|a;@-.6 u/e;@.6 u/e;@0,-.42 y/s/s|1.9,1.4
Lav Rafı|h|ates patlama|y.p.y/-TTTTT/e.e.e
Ejder Gözü|k|zaman golge|@0,.3 ee/ee;@0,-.25 z/e|0,0,0,0,0 r,.62,.6
Ejderhanın Tahtı|h|patlama darbe|y.h.y/-EEEEE/e.p.e/-EEEEE/e.t.e`],
['Efsanevi Kuleler','efsane','Ustalığın son sınavı',`
Efsane Kapısı|h|darbe kesici|h.h/-SSS/s.s/-TTT/t.t/-SSS/s.s
Dört Element|h|ates darbe|w.x.y.u/-SSSSSSS/s..s..s
Yedi Katlı Yonga|y75|patlama darbe|!jenga t 14
Gökyüzü Rafı|h|zaman darbe|x/t;&1 y/s;&2 h/t|-.6,0,0,.5,.5 x,.25,4;0,.75,-.3,.5,.5 y,.3,5;.6,0,0,.5,.5 x,.25,4,.5
Büyük Pagoda|y65|patlama ates|!pagoda t 5 .48;@-.8 x/L/L;@.8 x/L/L
Fırtına Kulesi|h|kesici zaman|x/-TTT/o.o/t.t;@0,-.6 !gulle 1.8 .95 1 .13;!kalkan 0 .5 .5 .7 .5 3|1.4,.8
Kutupların Savaşı|h|simsek manyetik|!miknatis 1.9 hedef .11 4 .42;u.u/-MMM/i.i/-MMM/i.i
Kristal Fırtına|k|patlama golge|z.k.z/-KKKKK/c.c.c/-KKKKK/k.c.k|0,0,0,0,0 r,.72,.5
Barut Efsanesi|y75|ates simsek|tpt/-TTT/oto/-TTTT/tppt/-TTTT/toot/-SSSSS/s.s.s
Zincirli Dev|h|kesici darbe|!asili gulle 1.95 .3 .16 2 .7;y.y/-SSSS/s..s/-SSSS/s..s
Donmuş Kale|h|ates darbe|w.y.w/-BBBBB/b.s.b/-BBBBB/b.j.b/-BBBBB/b.b.b
Dönen Hisar|y65|patlama darbe|!halka s 9 4 .46;x/tt/tt|0,0,0,0,0 r,.72,.5
Aslanların Tapınağı|h|darbe golge|y/-SSSSS/shyhs/-SSSSS/s.y.s;@-.86 a;@.86 a
Çark Tapınağı|h|zaman golge|@-.4 !cark .85 .3 1.2 4;@.4 !cark .85 .3 -1.2 4;@0,-.35 x.y.x/-TTTTT/t.t.t/t.t.t|1.8,1.1
Üç Kule Birliği|h|patlama darbe|@-.68 x/t/t/t;@0,-.2 y/s/s/s;@.68 u/m/m/m
Gölge Köprüsü|h|golge kesici|!kopru 8 1.4 1.0;^1.05 xx;@0,.2 sss/sss;@0,-.25 h.h/t.t|1.8,1.1
Ejder Merdiveni|h|darbe patlama|!merdiven e 5;@.4 ^1.0 %.18 x;@.2 ^.8 %.18 x;@0 ^.6 %.18 x;@-.2 ^.4 %.18 x;@-.4 ^.2 %.18 x
Zamanın Kulesi|h|zaman golge|x/t/t;&1 y/s;&2 h/t|0,0,0,0,0 r,.4,1;-.75,.6,-.3,.4,.4 y,.4,3;.75,.6,-.3,.4,.4 y,.4,3,.5
Son Sarkaç|y70|kesici patlama|!gulle 1.9 1.0 1 .15;x/ss/-SSS/s.s/-SSS/LtL
KartMaster Kulesi|h|patlama darbe|h/-TTT/u.w/-SSSS/ypys/-SSSSS/x.k.x/-EEEEE/e.L.e`]];
const BOLUM=(()=>{const A=[];DUNYA.forEach(([ad,k,oz,t],d)=>{const S=t.trim().split('\n');if(S.length!=20)throw Error(ad+' '+S.length);S.forEach((l,i)=>{const[a,g,tur,p,pad]=l.split('|'),m=g.match(/^([hykp])(\d*)(?:t(\d+))?$/);A.push({n:A.length+1,d,i,ad:a,g:m[1],y:+m[2]||0,sure:+m[3]||0,tur:tur.split(' '),p,pad})})});
 /* zorluk: dünya ve dünya içindeki sıra birlikte belirler */
 for(const b of A){const z=b.d/14*.72+b.i/19*.28;b.zor=z<.16?0:z<.36?1:z<.60?2:z<.84?3:4}
 /* şekilli yapılar: ilgili sıradaki bölümün yerine geçer */
 SEKIL.forEach((s,j)=>{const b=A[SEKIL_YER(j)-1],m=s.g.match(/^([hykp])(\d*)$/),w=Math.max(...s.p.split('/').map(r=>r.length));Object.assign(b,{ad:s.ad,g:m[1],y:+m[2]||0,sure:0,p:'!sekil '+j,pad:`${Math.max(.62,w*.19+.10).toFixed(2)},.40`,sekil:j,...(s.tur?{tur:s.tur.split(' ')}:{})})});
 return A})();
const ZOR=['Kolay','Normal','Zor','Çok zor','Efsane'];
/* SINIR: otomatik oyuncunun 24'er denemesinden: kart hakkı, az kart yıldızı, süre yıldızı (sn), süre sınırı (0: yok) */
'6,1,15,0 7,2,25,0 9,3,25,0 9,3,25,0 6,2,15,0 9,3,25,0 6,1,15,30 8,2,20,0 7,2,20,0 12,5,35,0 9,3,30,0 6,2,15,0 6,2,20,0 5,1,15,0 8,3,30,0 12,6,25,0 8,3,30,60 6,2,20,0 5,1,15,0 6,2,20,0 6,1,15,0 6,1,20,0 10,4,25,0 10,4,30,0 8,2,30,0 6,1,20,0 10,4,40,80 7,2,15,0 5,1,15,0 5,1,15,0 5,1,15,0 10,4,25,0 6,2,30,0 9,4,35,0 5,1,15,0 12,4,30,0 5,1,15,30 9,4,35,0 5,1,15,0 6,2,25,0 6,1,15,0 10,4,30,0 7,2,20,0 7,2,20,0 6,2,15,0 8,3,30,0 6,2,20,40 6,2,15,0 14,8,50,0 9,4,30,0 6,2,20,0 10,4,25,0 5,1,15,0 9,4,30,0 5,1,15,0 7,2,25,0 6,2,20,40 6,2,20,0 14,8,55,0 6,2,25,0 7,2,20,0 13,6,35,0 8,3,25,0 8,3,25,0 8,3,25,0 6,2,25,0 8,3,30,60 7,2,20,0 9,4,35,0 6,2,20,0 11,5,35,0 10,5,35,0 9,4,30,0 9,4,30,0 14,8,45,0 6,2,20,0 5,1,15,30 13,6,50,0 9,4,30,0 8,3,25,0 6,2,20,0 8,3,25,0 9,4,25,0 14,8,40,0 15,8,45,0 14,8,40,0 11,5,30,60 9,2,20,0 5,1,15,0 11,5,30,0 14,11,55,0 8,2,15,0 6,2,20,0 13,6,35,0 14,9,45,0 9,4,25,0 11,5,30,60 13,6,35,0 14,7,40,0 14,8,45,0 9,4,30,0 8,3,25,0 14,7,50,0 14,7,55,0 7,2,20,0 6,2,25,0 8,3,30,60 10,6,20,0 9,4,40,0 6,2,20,0 14,7,45,0 6,2,15,0 6,2,25,0 14,7,45,0 14,7,50,0 10,4,20,0 14,8,75,150 9,4,40,0 8,3,30,0 11,5,35,0 8,3,25,0 9,4,30,0 6,2,20,0 6,2,20,0 6,1,15,0 14,11,60,0 8,3,25,50 14,8,35,0 5,1,15,0 8,3,25,0 6,2,20,0 6,1,15,0 9,4,30,0 14,10,55,0 14,7,40,0 6,1,15,0 8,3,25,50 8,3,25,0 6,2,20,0 6,2,20,0 6,2,20,0 5,1,15,0 6,2,20,0 8,3,30,0 12,2,20,0 8,3,25,0 8,3,35,70 7,2,25,0 5,1,15,0 9,4,40,0 6,2,20,0 6,2,15,0 8,3,30,0 8,3,25,0 6,2,20,0 7,2,15,0 14,7,55,110 5,2,20,0 5,2,20,0 5,2,30,0 11,5,40,0 14,8,50,0 8,3,35,0 9,4,40,0 11,5,30,0 6,2,30,0 6,2,20,40 10,4,35,0 6,2,30,0 8,3,30,0 9,4,40,0 7,2,20,0 8,3,40,0 4,1,20,40 8,4,30,0 8,2,20,0 7,3,35,70 8,4,35,0 8,4,50,0 5,2,25,0 14,10,60,0 14,12,65,0 8,3,25,0 6,2,20,0 10,4,35,0 5,1,15,0 8,3,30,60 7,2,30,0 6,2,20,0 6,2,20,0 7,3,25,0 8,4,25,0 12,6,55,0 4,1,15,30 14,8,50,0 7,2,20,0 7,3,25,50 8,4,30,0 5,2,20,0 12,6,65,0 8,3,20,0 14,9,50,0 6,2,20,0 14,9,45,0 7,2,20,0 13,6,35,0 5,2,20,40 13,8,35,0 10,5,35,0 7,3,30,0 10,5,35,0 6,2,25,0 10,5,35,0 7,3,25,50 14,8,45,0 12,6,30,0 10,5,35,70 5,2,20,0 7,3,25,0 5,2,20,0 8,3,30,0 8,3,30,0 6,2,20,0 5,2,20,40 10,4,35,0 10,5,35,0 5,2,20,40 6,2,20,0 7,3,50,0 8,4,30,0 5,2,20,0 8,3,25,0 7,3,30,0 4,1,20,40 7,3,35,0 12,6,30,0 7,3,25,50 5,2,25,0 5,2,25,0 5,2,20,0 8,4,30,0 7,3,30,0 5,2,20,0 5,2,20,40 6,1,15,0 8,4,30,0 5,2,20,40 6,1,15,0 5,2,25,0 5,2,20,0 7,3,30,0 6,1,12,0 5,2,20,0 5,2,20,40 8,4,30,0 14,6,20,0 10,5,30,60 5,2,20,0 8,4,30,0 5,2,20,0 5,2,20,0 5,2,20,0 5,2,20,0 7,3,30,60 8,3,25,0 4,1,15,0 5,2,20,40 13,6,65,0 8,4,30,0 13,7,45,0 7,3,25,0 8,3,30,0 5,2,20,0 8,4,30,60 8,4,35,0 7,2,20,0 8,4,30,60 7,3,30,0 7,3,25,0 5,2,20,0 4,1,15,0 13,7,45,0 4,1,15,0 10,5,35,70 6,1,15,0 10,5,85,0 5,2,30,60 6,2,15,0 8,4,35,0 12,6,50,0 7,3,30,0 6,2,15,0 5,2,20,0 8,4,35,70 5,2,30,0 14,7,30,0 5,2,25,50 14,8,45,0 8,4,75,0 7,3,25,0'.split(' ').forEach((a,i)=>{const[k,y,t,s]=a.split(',').map(Number);Object.assign(BOLUM[i],{kart:k,yk:y,yt:t,sure:s})});
