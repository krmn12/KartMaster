# v731 geliştirme planı

Temel: `kartmaster-v730` dalı (değiştirilmedi, yedek). Bütün işler `kartmaster-v731` dalında.

## Kod analizi

| Sistem | Dosyalar | Bulgu |
| --- | --- | --- |
| Kart uçuşu | physics.js, engel.js, tower.js, kule.js | Güçlü kaviste çözücü ıraksıyordu; önizleme ayrı formül kullanıyordu; zayıf atışta kavis kontrolsüz büyüyordu |
| Klasik modlar | game.js, saga.js | Aynı flightStep/solveThrow, kavis yok. Kule modunun uçuşu tower.js ve kule.js içinde |
| El | handgeo.js, elveri.js, anim.js, game.js | Klipler tek yöneticide. rig.js yalnızca hikâye karakterleridir, oyuncunun eli değildir |
| Bölümler | bolumler.js, zorluk.js, engel.js | Yerleşim düz çizgiye göre; kartın doğal sağa kayması hesaba katılınca hedeflerin yaklaşık %63'üne kavissiz ulaşılabiliyor |
| Çizim | render.js, shaders.js, scene.js, kuleler.js | Kalite otomatik düşüyor; gerçek telefonda ölçüm yok |
| Kayıt | save.js | Yedekli. Sürüm 3, v731'de değişmedi |

## Sıra

1. [x] Kart fiziği
2. [x] Bölümler ve engeller, parmakla yol çizerek atış
3. [ ] El ve parmak animasyonları
4. [ ] Grafik ve sinematik kalite
5. [ ] Telefonda performans ölçümü ve son denetim

## Aşama 1: kart fiziği

- `KAVIS.fal`: yanal ivme gerçek uçuş süresine göre. Kavis çubuğunun tamamı çalışır.
- `solveThrow`: falsoya göre ilk tahmin, 1,5 mm hassasiyette erken çıkış.
- `atisKur` ve `cikis` (tower.js): önizleme ile gerçek atış aynı hesap, aynı adım.
- `ucusDurus`: kavise yatış, güce bağlı yalpalama ve dönüş hızı.
- Kenar sıyırma (`siyir`), saplanma titreşimi, sekmede esneme, kare arası pürüzsüz çizim.
- Kavisli atışta kamera kartı izler.

Uçuş denetimi: `node test/ucus.js`, `node test/gecme.js`, `node test/oyna.js 1 300 12 1`.

## Aşama 2: engeller ve bölümler

- `KADEME`: 30 basamak. Mesafe 5 m'den yaklaşık 19 m'ye, hedef boyu 1'den 0,80'e, engel hızı ve nişan titremesi basamakla birlikte değişir.
- Engeller kartın gerçek yoluna göre yerleşir. Kavissiz ulaşılabilen hedef oranı %63'ten %21'e indi.
- Adalet kuralı: her hedefe geniş paylı açık yol, hedeflerin en az yarısına ikinci seçenek. Sağlanmazsa son engel kalkar.
- Yeni engel: açılıp kapanan kapı (`kepenk`). `HAF` ve `YUM`: otomatik oyuncunun zorlandığı bölümlerde kolaylaştırma.
- `yolucus.js`: çizilen yolu izleyen kart fiziği. `cizim.js`: ekran çizgisini dünya yoluna çevirir. Dokunma `ui.js` içinde.
- Kavis kaydırıcısı ve basılı tutarak nişan arayüzden kalktı.

Tarayıcı denetimleri (Playwright gerekir): `test/tarayici/`. `g300.py` 300 bölümü yol çizerek oynar, `dok.py` gerçek dokunma olaylarını dener.


## Çizim denetimi

Bulunan hatalar: çizgi ile önizleme arasında ortalama 45 piksel sapma, elden çıkışta 56 dereceye varan kırılma, sağa kavislerde yaklaşık 1 m derinlik hatası, uzak bölümlerde takip kamerasının kartı geçmesi.

Çözüm: `CIZIM.dunya` derinlik eşleştirmesi (dinamik programlama), `CIZIM.bol` ile çıkış noktası, `elYol` ile elin çizgiyi izlemesi, `YOL.kur` hız planı, bozuk veride null.

Denetimler: `dogru.py` (çizgi, önizleme, uçuş), `olay.py` (dokunma olayları ve bozuk veri), `gec.py` (yavaşlatılmış işlemcide süre), `g300.py` (300 bölüm).

Gerçek iPhone ölçümü yapılmadı. Oyunda Ayarlar > Ölçüm göstergesi kare hızını ve çizim gecikmesini telefonda gösterir.

## Hikâye modu: görsel ve sinematik geliştirme

Yalnız hikâye modunda çalışır (`S.saga && env.ay`). Kule modu ve diğer modlar eski çizim yolunu kullanır.

- **shaders.js, render.js:** 8 katmanlı 512 px malzeme dizisi (sıva, tahta, zırh, ipek, taş, kiremit, toprak, metal), dağ ve ay çizen gökyüzü, yer sisi, sis katmanları, sahneye özel renk ayarı, kararma ve açılma. Sis katmanı kaliteye göre 20, 10 ya da 0.
- **worlds.js:** beş dünya yeniden kuruldu. Oyuncunun yürüdüğü alan, görev noktaları ve muhafız yolları aynı.
- **rig.js:** kat kat zırh, kıvrımlı pelerin, ayrı ayak ve bilek, yere oturan adım, yeni klipler `kalk`, `kukre`, `cek`, `kartgoster`.
- **saga.js:** çekim seçenekleri `bag` (yumuşak geçiş), `ac`/`kap` (açılma, kararma), `egik`, `unvan`, `isik`; silah izleri, ağır çekim, ara sahneden oyuna geçiş, `G.cekKart()`.
- **chapters.js:** her bölüme açılış, düşman tanıtımı ve kapanış çekimleri. Metinler, savaş ve bulmacalar değişmedi.
- **Düzeltme:** Bölüm 1'de ara sahneden sonra oyuncu ronine değil eve bakıyordu.

Üçgen sayısı (eski > yeni): köy 56 > 68 bin, kale 49 > 66, tapınak 11 > 26, bambu 111 > 176, arena 11 > 26. Karakterler 42-46 > 42-49 bin.

Denetim: `python3 test/tarayici/hikaye.py` beş bölümü çubuk, bakış, atış, kaçma ve yetenek girişleriyle baştan sona oynar.

## Hikâye modu, ikinci aşama

- **El (handgeo.js, game.js):** baş parmak kapanıp kartı destekler. Atıştan sonra el desteye süzülür ve yeni kartı orada alır; atış temposu aynı. `elveri.js` ve `anim.js` değişmedi.
- **Yüz (yuz.js, shaders.js):** badem göz, kapak kıvrımı, kirpik, sık kaş, saç dipleri, sivri uçlu saç tutamları. Kaş çatılınca deri göz küresine girmez.
- **Karakter (rig.js):** iki elle silah tutuşu (kol çözümü), ters yüz çizilen sol el düzeltildi, tek parça miğfer boynuzları, hilal ve kızıl ay alınlık, Muhafız için yarım yüz maskesi, Bekçi için güneş halkası ve yüz boyası, yönlü darbe tepkisi.
- **Kamera (saga.js, chapters.js):** gövdeye, duvara ve zemine girmeme; yüz kadrajında baktığı yönde boşluk; büyük düşman yenilince ağır çekim dolanma.
- **Savaş:** kesik izi, zırhta kıvılcım, 35-55 ms çarpma duraklaması, kart uçuş izi ve ara konum çizimi. Hasar, can ve kart fiziği değerleri değişmedi. Yenilen düşmanın turuncu parlayıp kalması düzeltildi.
- **Çevre (worlds.js):** bambuda sarkan yapraklı dallar; köy, kale ve arenada kuşlar; tapınakta ışıkta toz.
- **Hız (render.js, scene.js, shaders.js):** dünya 5 m'lik bölgelere ayrılır, görünmeyen çizilmez; gölge haritası iki karede bir; gölgede sade karakter; önceki bölümün ağları silinir.

## Hikâye modu, üçüncü aşama: kalite ve teknik denetim

**Düzeltilen hatalar**
- Hikâyede el klipleri ve atışa hazır duruş hiç ilerlemiyordu: `ANIM.adim` yalnız diğer modlarda çağrılıyordu. Önceki iki aşamanın notlarında çalışıyor yazması yanlıştı. Artık `E.adim` ile bağlı.
- Bölüm 4 sonunda Ren konuşurken eriyip kayboluyordu; üç çekim boş görünüyordu.
- Bölüm 5'in ikinci aşama sahnesinde Muhafız sahneden önce ışınlanıp yarı görünmez kalıyordu.
- Uzun silahlar diz çökme ve vuruşlarda zemine giriyordu (en çok 2,5 m).

**El:** atıştan desteye dönüş kısaldı ve çekişle aynı hızda birleşiyor. Durum değişiminde el bir kare donmuyor (`yumusat` son hızı taşır).
**Karakter:** taban tam hesapla zemine oturur; silah ucu ve dibi zeminde durur; burun altı oluğu düzeltildi.
**Kamera:** oynanıştan sahneye oyuncunun gözünden kayarak ya da kısa karartıyla geçer; çekim başında duvar ve başka karakter olmayan yön seçilir.
**Hız:** görünmeyen hareketli parçalar çizilmez; gölgede ve düşük kalitede sade el ağı (66 bin > 18 bin üçgen); düşük kalitede 1024 gölge haritası ve daha az ortam parçacığı.

Yeni denetimler (`test/tarayici/`): `el_akis.py`, `sahne_denetim.py`, `yuk.py`, `magaza.py`, `hikaye_zincir.py`, `hikaye_dokunma.py`.

## Aşama 4, adım 1: bölümlerde ışık ve atmosfer

Yalnız kule modunun 300 bölümünde çalışır (`KU = S.saga && env.ay && S.kule`). Hikâye ve menü görüntüsü aynı kaldı.

- **kuleler.js:** `SINE`, 15 hava durumunun her biri için ay/güneş, yer sisi, gölge ve ışık rengi, kenar ışığı. Ana ışık yandan gelir. Elin ışığı sahnenin ışığından renk alır. Kar zemini koyulaştırıldı.
- **shaders.js:** katmanlı dağ, bulut, ay/güneş, kutup ışığı, kızıl bulut ve şimşek aynı gökte. Cisme yakınken keskin, uzaklaşınca yumuşak gölge (`uYum`). Yansıma sahnenin gök ve ufuk renginden (`uAyD.w`). Hedef ve engellerde kenar ışığı (`uKr`).
- **render.js:** gölge haritasını ham okuyan örnekleyici (birim 15), sis tabakaları yalnız düzeneğin arkasında (`uSB`).
- **tower.js:** ay/güneş ekranda her mesafede göstergelerin altında kalır.

Fizik, hedef yerleri, engeller, zorluk ve kayıt değişmedi. Denetim: `test/tarayici/gorunum.py`.
Sıradaki adım: malzemeler.

## Aşama 4, adım 2: malzemeler

- **shaders.js `bakeKF`, render.js `malzeme`:** altı temel katman bölümlere girince yeni tariflerle yeniden pişer, çıkınca eskisine döner. Ek doku belleği yok; hikâye ve menü aynı.
- Ahşapta ağ gibi görünen çatlak hatası giderildi: budak, halka ve lif. Boyalı ahşapta dökülme. Metal kendi renginde yansıtır. Buz ve kristalde içte kayan çatlak.
- Çatılar kiremit, evler tahta kaplama ya da sıva. Üst yüzlerde ortama göre kar, yosun ya da kül (`env.ust`).

## Acil düzeltme: çarpışma, atış çizgisi, boss önerisi, ekonomi

- **carpisma.js (yeni):** `AG`, sahnenin çizilen üçgenlerini ızgaraya dizer; kartın her fizik adımındaki yolu bunlarla kesiştirilir. `ilkYuzey` elle tanımlı katıları da süpürerek bulur. `stepCard`, hikâyede bırakış anı, düşman mermileri ve kule modu (`G.sabit`: sahne, kaide, askı ayağı) bunu kullanır.
- **Atış çizgisi:** arayüzden ve rehberden kalktı. `CM.TOWER.denet(true)` yalnız testler için uçuş yolunu hesaplar, ekrana çizmez.
- **Boss önerisi (saga.js `BOSS`, `ZAYIF_KAT`):** eşleşen kart 1,5 kat, yetenekle 2,4 kat hasar verir. Bölüm ekranında kart ve nedeni görünür.
- **Ekonomi:** kart ve parça yalnız sandıktan. Sandık, sıradaki bölümün istediği kartın parçasını garantiler (`HEDEFP`). Mağazada yalnız görünüm ürünleri; sandık ayrı ekranda; para bilgisi Cüzdan'da. Kayıt sürümü 4: kart tarzı ve iz parçaları altına döner.

Denetimler: `duvar.py`, `duvar_bolum.py`, `boss.py`, `ekonomi.py`, `gorunum.py`.

## Oyun denetimi (30 Aralık 2026)

On beş bulgu düzeltildi: kayıt onarımı (`ilerleme.js`), iki sekme kilidi ve yazılamayan kayıt bildirimi (`save.js` olayları), geri gitmeyen oyun günü (`SAVE.day`, `SAVE.dun`), sınırlı model önbelleği (`kuleler.js` `ayikla`), oyun gizlenince sonucun hemen işlenmesi (`sonuc`), kart kapısında çıkış yolu, yükleme sırasında ilk sahnenin hazırlanması, düello puan çiftçiliği, etkinliklerin ana modda işlemesi, menü arkasında seyrek çizim, elmas harcamasında onay (`sor`), sandıkta geri tuşu, kilit açıklamaları, gece yarısı.
Denetim: `denetim.py` (madde numarasıyla tek tek de çalışır), `tur.py` (her değişiklikten sonra kısa tur).

## Düello

| Dosya | İş |
| --- | --- |
| `js/duello-hakem.js` | Turlar, atış hesabı, puan, maç akışı. Sunucu ve oyun aynı dosyayı çalıştırır |
| `sunucu/` | Bağlantı, kimlik, eşleştirme, derece, dosyalar. Kurulum: `sunucu/OKU.md` |
| `js/duello.js` | Arena, el, uçuş ve çarpma görüntüsü (`CM.DUELLO`) |
| `js/duello-ag.js` | Sunucu bağlantısı ve antrenman (aynı hakem, bot rakip) |
| `js/duello-ui.js` | Giriş, arama, maç göstergeleri, sonuç |

- Oyuncu puan göndermez: parmağın yolunu, ekran oranını ve bırakma anını gönderir. Hakem uçuşu `physics.js` ile kendisi hesaplar.
- Bırakma anı, sunucunun ölçtüğü gecikmeyle sınırlanır. İki oyuncu aynı tohumdan aynı düzeni görür; tur verisi tur başlamadan gönderilmez.
- Kartların gücü, eldiven ve bileklik düelloyu etkilemez; herkes eşit atar.
- Kopan oyuncu toplam 20 saniye içinde dönebilir. Sonuç, oyuncu aldığını bildirene kadar sunucuda saklanır.
- Yapılamayan: çizim verisini taklit eden bir bot tamamen engellenemez; insan elinin yapamayacağı isabet işaretlenip ayrı eşleştirilir. Oyundaki altın telefonda saklandığı için kayıt dosyasını değiştiren biri altınını değiştirebilir; derece sunucudadır.

## Güvenli görüntü (30 Aralık 2026)

Gerçek iPhone'da bölümler beyaz, düello bozuk çizildi: el ve kart doğru, 4. aşamada büyüyen sahne programının (`SH.worldF`) çizdiği her şey eksik ya da bozuk. Yazılım çizicide üretilemedi; kesin neden bilinmiyor.
- `js/shaders-guvenli.js` `SH.worldF0`: 4b176ca sürümündeki sahne programı. iPhone ve iPad'de `R3D.guvenli` açık başlar; yeni malzemeler ve bölüm ışığı kapalıdır.
- Diğer cihazlarda her sahnenin üçüncü karesi okunur (`sinav`); çizilmemişse güvenli programa geçilir ve kaydedilir (`km.guvenli`).
- Ayarlar > Görüntü testi: G güvenli, Y yeni, M yeni program eski malzeme, K yeni program eski ışık. Değerler boş %/geçersiz %/WebGL hatası.
Denetim: `test/tarayici/goruntu.py`.


## Şişe Atışı yenilemesi (30 Aralık 2026)

- `js/sise.js` (yeni): 15 hedef tipi, 5 ortam (depo, Japon bahçesi, fabrika, su kenarı, gece poligonu), raf/tabla/sarkaç/pervane/pano/zincir kurucusu ve elle düzenlenmiş 40 bölüm. Renk ve başlangıç açıları seeded RNG ile seçilir, aynı numara hep aynı bölümü verir.
- `js/physics.js`: hedefler tipe göre kütle, eylemsizlik, temas noktası ve kırılma yüzeyi alır; iri/orta/ince kırık dağılımı, kaideye inen parçalar, dönen kol çarpışması, suya düşme.
- `js/game.js`: çizerek kavisli atış (CIZIM + YOL), kısa dokunuşla düz atış, hareketli hedefte varış hesabı, uzaklığa göre görüş açısı, kırılma ışığı/halkası, zincir dalgası.
- `js/render.js`, `js/shaders.js`: dış ortam ışığı (`S.dis`), buzlu cam, yiv/elmas kesim, kristal kırılması, porselen kırıkları.
- Yıldız kaydı (`stars`) ve 40 bölüm numarası değişmedi. Üst üste kaybedene ek kart: `yen['s'+n]`.
- Denetim: `python3 test/tarayici/sise.py <port>` ve `... <port> 1 40` (bütün bölümleri gerçek çizim girdisiyle oynar).
- iPhone'da ışık, güvenli görüntü programıyla çizilir. Gerçek iPhone'da denenmedi.

### Şişe Atışı kontrolü ve kesme (30 Aralık 2026)

- Bölümlerin dokunma dinleyicisi (`ui.js` `kBag`) ortaklaştırıldı; Şişe Atışı aynı dinleyiciyi `CM.CIZ` üzerinden kullanır. Hikâye Modu'nda çizim yoktur (yürüme çubuğu ve dokunuş), örnek alınan sistem Bölümler'dir.
- Kesme açısı: çizginin son bölümünün doğrultusu (en çok 75 derece). Kart uçuşta bu düzleme yatar.
- `physics.js` `kesIki`: cam ve porselen kart düzleminden iki katı parçaya ayrılır; sert çarpan yarı ufalanır. Teneke ezilir.

## Kurtarma modu yenilemesi (30 Aralık 2026)

- Karakterler: 8 hayvan ve kâşif, her biri 24 kare (göz kırpma, bakma, korku, bekleme, yürüme, sevinme, teşekkür). `tools/kurtarma` ile bir kez üretilir, oyunda hazır resim çizilir. Oyun sırasında 3B model yoktur.
- Sekiz ortam, kafes, kapı, kilit, zincir, ip, makara, düğme ve engeller aynı yolla üretildi; ışık, gölge ve parçacıklar oyun sırasında eklenir.
- Kart parmağın çizdiği yolu izler (`KURT.yolYap`). Kısa veya yarıda kesilen çizim kart harcamaz.
- Mekanizmalar: ip, zincir, düğme, süreli düğme, basınç plakası, kapak, buz, sandık, fıçı, tampon, pervane, çark, altın mekanizma, asma kilit.
- 50 bölümün sayısı, amaç sırası ve ödül kuralları aynıdır; yerleşimler yeniden tasarlandı. 3 yıldız sınırı çözücünün bulduğu en az kart sayısıdır.
- Kayıt anahtarı `kmk` ve alanları aynıdır; yalnız `yen` (yenilgi sayısı) ve `ses` eklendi.
- Düzeltilen hata: tuval, alttaki kart şeridi dolmadan ölçülüyordu; dokunma noktası kayıyordu.

### Kurtarma: ikinci tur (30 Aralık 2026, akşam)

- Sekiz ortam baştan çizildi (`tools/kurtarma/ortam.glsl`): yumuşak gölge, sis içi ışık, su yansıması, ıslak zemin. Karakterlere gerçek tüy tabakası eklendi. Resimler 1,5 kat büyük.
- Çizim çözünürlüğü telefona göre ayarlanır (en çok 2,6 kat); kare hızı düşerse kendiliğinden azalır.
- Parmağın çizdiği yol ekranda gösterilmez. İlk bölümdeki hareketli parmak izi de kaldırıldı.
- Mod kart vermez. Kart listesi ve resimleri ana oyundan gelir (`kurKart`, ui.js). Bir bölümdeki atış hakkı Bölümler'deki `HAK` kuralıdır; oyuncunun en düşük nadirlikteki kartı sınırsızdır.
- Zincir Nadir veya üstünü, altın mekanizma Efsanevi veya Destansı kartı ister. Oyuncuda yoksa bölüm başlamaz, ekran sandıklara yönlendirir. Kart isteyen bölümler: 9, 14, 19, 22, 28, 29, 32, 33, 41, 46, 47 (Nadir) ve 27, 38, 43, 50 (Efsanevi).
- Bölüm ödülü olarak daha önce kazanılan tek kullanımlık kartlar (`inv`) korunur ve kullanılabilir.

## Kalite turu (30 Aralık 2026, gece)

- İsabet ve ıska ayrıldı (bölümler, Şişe Atışı, düello): isabette perdesi yükselen çınlama, halka ve kısa duraksama; ıskada sönük ses, gri toz, solan görüntü ve anında "Iska" yazısı. Her düşen hedef kısa bir notayla sayılır; çoklu düşüş ve seri yazıyla söylenir.
- Üç yeni bekleme hareketi: tartma, bileği esnetme, kartı yoklama. Aynı hareket üst üste gelmez.
- On engel, ilk göründüğü bölümde adı ve kısa açıklamasıyla tanıtılır (`ENGOGR`, ui.js).
- Sandıkta tam kart çıkma olasılığı ve üst nadirlik oranları düşürüldü. Bölüm kartının garantili parçası değişmedi.
- Kart ekranında kart boşluğa sığan en büyük boyda; Koleksiyon'da her grubun kendi simgesi var. Düğmeler yaylanır, geri dönüşte ekran ters yönden gelir, ayar değişince ekran yerinde kalır.
- Ayarlar'a Pil tasarrufu (30 kare) eklendi.

Düzeltilen hatalar:
- Kurtarma açılırken iki kaydın altın sayacı farklıysa ana kayda karşılıksız altın ekleniyordu.
- Kurtarma'nın üst çubuğu gerçek altın yerine yalnız o modda kazanılanı yazıyordu.
- Kaideye ya da kalkana çarpan kart isabet sayılıyordu (isabet oranı ve seri yanlış çıkıyordu).
- Kullanılmayan ikinci düello ekranı silindi.

## Uzak manzaralar (30-31 Aralık 2026)

- **Yöntem:** `tools/manzara/manzara.glsl` altı sahneyi ışın yürütmeyle çizer: 0 orman vadisi, 1 kristal mağara, 2 ulu ağaç, 3 göl kıyısı, 4 bahçe, 5 şelale kanyonu. Resimde ışık yoktur; renk, yüzey yönü, örtülme, sağ ve sol ışığın gölgesi, ışıyan yerler ve uzaklık üç dosyada saklanır (`N-a/b/c.webp`). `js/manzara.js` bunları bölümün güneşi, gecesi, sisi ve dünyanın renkleriyle aydınlatır. Bu yüzden altı sahne 15 dünyanın renklerine uyar; kar dünyasında ağaçlar karlıdır.
- **Yerleşim:** Kavisli bir duvara giydirilir, düzeneğin 8-40 m arkasındadır. Kaide, hedefler, engeller, yol ve yakın eşyalar 3B kalır. Hangi mekânın hangi manzarayı aldığı `kuleler.js` içindeki `MZ_` tablosundadır.
- **Su:** Göl ve liman bölümlerinde karşı kıyı suya yansır, şelale akar.
- **Yakın kayalar:** `kaya` ve `dagK` artık kutu değil, çatlaklı ve basamaklı kaya (`yumru`). Rastgele sayı sırası değişmedi, düzenekler aynı kaldı.
- **Yeşil dünya:** pus yoğunluğu .015'ten .0095'e indi, rengi daha az doygun. Şişe Atışı'nda bahçe ve göl güneşi kısıldı.
- **Bellek:** Aynı anda yalnız bir manzara durur, değişince eskisi silinir. Tek program her iki görüntü yolunda (tam ve iPhone'daki güvenli yol) çalışır. Resim gelmezse bölüm manzarasız oynanır.
- **Sınır:** Manzara düz bir duvardır; kamera çok yana dönerse ağaçlar arasında derinlik kayması olmaz.
