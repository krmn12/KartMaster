# KartMaster v731 test raporu: çarpışma, atış çizgisi, boss önerisi, ekonomi

- Tarih: 29 Aralık 2026 · Dal: `kartmaster-v731`. `kartmaster-v730` ve `main` dallarına dokunulmadı.
- Ortam: Linux, Chrome, ekran kartı yok (görüntü yazılımla çiziliyor).

> **Gerçek iPhone testi ve gerçek oyuncu testi YAPILMADI.** Aşağıdakilerin hepsi otomatik testtir.

| Test | Önce | Sonra |
| --- | --- | --- |
| `duvar.py`: 5 hikâye bölümü, 1.448 atış, katı yüzeyden geçen | 579 | 0 |
| `duvar.py` 3 kat hızda | ölçülmedi | 0 |
| `duvar_bolum.py`: 43 bölümde 1.720 atış, sahneden geçen | ölçülmedi | 0 |
| `gecme.js`: engelden geçen, 2.990 atış | 0 | 0 |
| `duzen.js`: 300 düzenek | 0 hata | 0 hata |
| `g300.py`: 300 bölüm | | 300 kazanıldı, 298'i ilk denemede |
| `hikaye.py`: 5 bölüm baştan sona | | 5/5 |
| `olay.py` / `akis.py` / `magaza.py` / `ekonomi.py` / `hikaye_dokunma.py` | | 14/14, 23/23, 21/21, 19/19, 10/10 |

## Boss simülasyonu (aynı otomatik oyuncu, aynı kart seviyesi)

| Boss | Can | Önerilen kart | Sıradan kart |
| --- | --- | --- | --- |
| Kılıçlı Ronin | 60 | 20/20 | 20/20 |
| Yüzbaşı Goro | 60 | 20/20 | 20/20 |
| Yüzbaşı Goro | 25 | 22/24 | 3/24 |
| Tapınak Bekçisi | 60 | 20/20 | 20/20 |
| Ren | 60 | 20/20 | 19/20 |
| Gölge Muhafızı | 60 | 22/24 | 19/24 |

Goro 25 can ve Gölge Muhafızı satırları son ayarla, ötekiler yetenek çarpanı eklenmeden önce ölçüldü. Kazanma oranı duruma çok bağlı olduğu için oyunda yüzde yazılmaz; yalnız kodda geçerli olan 1,5 kat hasar gösterilir.

## Kalan sorunlar

- Bir bölüme ilk girişte malzemeler ve çarpışma ızgarası hazırlanır; bekleme uzadı. Gerçek telefonda ölçülmedi.
- Çizgi kalktığı için yol çizmek zorlaştı. Bölüm zorluğu gerçek oyuncuyla denenmeli.
- Aşağıdaki önceki rapor, çizgi ve satın alma bölümleri dışında geçerlidir.

---

# KartMaster v731 test raporu: hata düzeltme aşaması

- Tarih: 29 Aralık 2026
- Dal: `kartmaster-v731`. Önceki sürüm: `3a57238`. `kartmaster-v730` ve `main` dallarına dokunulmadı.
- Ortam: Linux, Chrome 159, ekran kartı yok (görüntü yazılımla çiziliyor)

> **Gerçek iPhone testi YAPILMADI.** iPhone ve Safari bu ortamda yok. Buradaki süreler iPhone sonucu değildir.

## Sonuç

| Konu | Önce | Sonra |
| --- | --- | --- |
| Bölüm 198, doğru kart seçen otomatik oyuncu | 15/24 | 42/48 (%88) |
| Bölüm 95, S / ters S / zikzakta çizgi-önizleme farkı, ortalama | 22,9 / 11,1 / 15,8 px | 7,3 / 3,4 / 7,2 px |
| `akis.py` | Depoda yok | Eklendi, 21/21 geçti |
| Etkisiz görünen kart | 6 | 0 (6'sı da çalışıyordu, test yetersizdi) |
| Kendiliğinden bozulan ya da kazandıran düzenek | 3 (149, 214, 252) | 0 |
| 300 bölüm (`g300.py`, en çok 5 deneme) | 299 kazanıldı | 300 kazanıldı, 295'i ilk denemede |

## 1. Bölüm 198: Kutup ve Zincir

**Sebep:** 15 metreden, rüzgârda ve açılıp kapanan kapının arkasında iki mıknatıs, üç zincir ve ayrıca ek bir hedef vardı.

**Düzeltme:** `js/zorluk.js` içindeki mevcut kolaylaştırma kuralı uygulandı. Mesafe yaklaşık %8 kısaldı, rüzgâr ve ek hedef kalktı, hedefler biraz büyüdü. Kapı ve zincirler duruyor. Kart hakkı 17 olarak kaldı.

**Ölçüm:**
- Eski otomatik oyuncu zincire çoğu zaman yanlış kart atıyordu. O hâliyle önceki ayar 4/24, yeni ayar 64/96 kazandı.
- Oyuncu doğru kartı seçince eski ayar 15/24, yeni ayar 42/48.
- Kesici kartla zincire atılan 36 atışın 36'sı zinciri kesti.
- 3 ek kart hakkı denendi, fark yaratmadı (46/72) ve geri alındı.

## 2. Bölüm 95: çizimde sapma

Gerçek uçuş önizlemeyi zaten 1 cm içinde izliyordu. Sapma, **çizilen çizgi ile önizleme** arasındaydı.

**Sebep:** `js/tower.js` içindeki engel yan yardımı, yolun tamamını yana 48-72 cm kaydırıyordu.

**Düzeltme:** Yardım artık yalnız engelin yanında çalışıyor ve sınırlı (en çok 0,75 m ve ekran boyunun %5,5'i).

**Yan etki kontrolü:** İlk, daha sıkı sınır 95, 118 ve 153'te denenen S çizgilerini tamamen engelledi, bu yüzden kullanılmadı. Seçilen ayarda 7 engelli bölümde denenen 546 çizgiden hedefi vuranlar 305'ten 458'e çıktı.

**Kalan fark:** 95'te düz çizgide de 6 px fark var. Hedef hareketli olduğu için oyun, çizginin ucunu hedefin varacağı yere taşıyor.

**Bu sırada bulunan ikinci hata:** Dönen platformda nişan, kutunun yan kenarına kayıyordu ve kart uyarısız ıskalıyordu (211). Artık hedefin varış anındaki merkezi alınıyor. 23 bölümde 477 atışta isabet 466'dan 468'e çıktı.

### Gerçek dokunma olayıyla son ölçüm (12 bölüm, engeller yerinde)

| Çizgi | Çizgi-önizleme ort. | Uçuşta yoldan en çok sapma | İsabet |
| --- | --- | --- | --- |
| Düz | 0,9 px | 0,2 cm | 6/12 |
| S | 2,6 px | 0,7 cm | 10/12 |
| Ters S | 2,3 px | 0,7 cm | 10/12 |
| Zikzak | 4,9 px | 1,0 cm | 9/12 |

13 ıskanın hepsinde önizleme çarpılacak engeli önceden gösterdi. Önceki sürümde uyarısız ıskalar vardı.

## 3. Eksik `akis.py`

**Sebep:** Dosya yalnızca çalışma klasöründeydi, GitHub'a eklenmesi unutulmuştu. Ayrıca eski ana menünün düğmesini arıyordu ve klasör yolları tek bilgisayara bağlıydı.

**Düzeltme:** Eklendi, yeni menüye uyarlandı. `g300.py` artık temiz bir kopyada da açılıyor.

## 4. Altı kart yeteneği

Altısı da çalışıyor, oyun kodu değişmedi. Eski test hepsini aynı tahta duvara atıyordu; bu yeteneklerin etkisi orada görünmüyor. `test/kartlar.js` artık her birini uygun düzenekte deniyor.

| Kart | Ölçülen etki, sıradan kart > bu kart |
| --- | --- |
| 42 Rüzgâr | Taş duvarda itme 0,09 > 1,04 |
| 48 Toprak | Platform hızı 1,05 > 0,37; çark 1,2 > 0,42 |
| 51 Keskin Rüzgâr | İnce tahta kesme 0 > 1; ip kesme 0 > 1 |
| 57 Buz Parçası | Sürtünme 0,55 > 0,05 |
| 58 Kıvılcım | Açık mıknatıs 3 > 0; çark 1,2 > 0; patlayan varil 0 > 1 |
| 74 Gölge Bıçağı | Arka arkaya vurulan parça 1 > 4 |

## 5. 50 düzenek

Eski test yapıları zorla uyandırıyordu. Oyunda düzenek ilk vuruşa kadar uyur. Her düzenek üç durumda denendi: dokunulmadan bekleme, uyanma, tek sıradan kart.

**Gerçek hata, düzeltildi (4):**

| Bölüm | Hata | Düzeltme |
| --- | --- | --- |
| 252 Cam Şelale | Şişeler üstteki tahtanın içine giriyordu; bir dokunuşta hepsi kırılıyordu. Tek sıradan kart 12/24 kazandırıyordu | Parçalar tabanından oturtuldu (`kule.js`), alt sıraya destek eklendi. Şimdi 0/24 |
| 149 Çelik Köprü | Bir kez dokunulunca titreyip 28 saniyede kendi kendine kazandırıyordu | İnce ayaklar kalın ayakla değişti |
| 256 Kristal Tapınak | 15 parçanın 10'u uyanınca kırılıyordu | Buz kiriş tek parça oldu. Şimdi 13'te 1 |
| 116 Karma Yapı | 5 vazo uyanınca kırılıyordu | Aynı oturtma düzeltmesi. Şimdi 1 |

**Hata değil, dengesiz şekil (25):** Yalnız dokunulduktan sonra bir kısmı yer çekimiyle dökülüyor. Hiçbiri tek sıradan kartla kazandırmadı.
25, 28, 32, 45, 48, 56, 65, 68, 125, 152, 156, 165, 172, 176, 196, 205, 208, 212, 225, 228, 232, 236, 248, 268, 285

**Hata değil, hedef kaybı yok (21):** Parçalar uyanınca birkaç santim yerleşiyor ya da kayıyor.
8, 12, 16, 36, 52, 76, 85, 96, 128, 132, 136, 145, 168, 185, 188, 216, 245, 265, 272, 276, 292

**Listede olmayan iki hata da bulundu ve düzeltildi:**
- **214 Dönen Masa:** Hiç dokunulmadan 8 saniyede kendi kendine kazandırıyordu. Yuvarlak sütunlar taş blokla değişti.
- **87 Dönme Dolap:** Üç platform birbirine çarpıp 31 saniyede iki hedefi düşürüyordu. Daireler aynı merkeze alındı.

`test/duzen.js` bu üç soruyu soracak şekilde yeniden yazıldı. Sonuç: 300 düzenekte 0 hata.

## 6. Son kodla tekrar

| Test | Sonuç |
| --- | --- |
| `g300.py` | 300/300, 295'i ilk denemede. Tekrar isteyenler: 101, 147, 175, 243, 247 |
| `dogru.py` | 160/160 isabet, önizleme-uçuş en çok 1,8 cm |
| `olay.py` | 14/14 |
| `akis.py` | 21/21, eski ve bozuk kayıt dahil |
| `ip.py` | 4/4 ekran boyutu (önce 3/4) |
| `gecme.js` | 2.990 atışta engelden geçen 0 |
| `per.py` | Yenileyince kayıt korundu |
| `gec.py`, normal işlemci | Kare başına 0,7-1,1 ms |
| `gec.py`, 6 kat yavaş | Kare başına 1,9-5,6 ms |
| Sayfa hatası | 0 (`gec.py` hata yazdırmaz) |

`g300.py` oyuncusu bu aşamada iki yerde düzeltildi: yere düşen patlamamış varili artık hedef sayıyor ve zincire kesici ya da ateş kartı atıyor. Bu yüzden önceki koşularla birebir karşılaştırılamaz. Yalnız ilk düzeltmeyle yapılan koşularda da 300/300 kazanıldı.

## 7. Kalan sorunlar

- **111 Asılı Cephane** hâlâ zor: 11/16. Bu aşamada değiştirilmedi.
- **147, 200, 268** dokunulduktan 30 saniye sonra bile hafifçe titriyor. Hedef düşürüp kazandırmıyor, ama telefonda gereksiz işlem demek.
- **149 ve 252** önerilen kartla tek atışta bitebiliyor. Önceden de öyleydi.
- Otomatik oyuncu engelleri bilir. Sonuçlar bir insanın aynı oranda kazanacağını göstermez.
- Gerçek iPhone, Safari, ses, ısınma ve pil denenmedi.

## Hikâye modu geliştirmesi sonrası (29 Aralık 2026)

| Denetim | Sonuç |
| --- | --- |
| `hikaye.py` (yeni): beş bölüm baştan sona | 5/5 bitti, ölüm 0, sayfa hatası 0. Bot tam isabetli atar, zorluk ölçmez |
| Yeni kayıtla Bölüm 1, ödül ve yeniden açılış | done 1, altın 500'den 2000'e, açılışta korundu |
| `g300.py` | 300/300, 295'i ilk denemede. Tekrar isteyenler: 54, 110 (5. denemede), 147, 247, 288 |
| `gecme.js` / `kartlar.js` / `duzen.js` | 2.990 atışta 0 geçme / 60 kartta 0 etkisiz / 300 bölümde 0 hata |
| `dogru.py` | 160/160 isabet |
| `olay.py` / `akis.py` / `ip.py` / `per.py` | 14/14 / 21/21 / 4 ekranda ip bir atışta koptu / kayıt korundu |
| Kule modu piksel karşılaştırması, 9 bölüm | Eski ile yeni farkı, eskinin kendi tekrarları arasındaki fark düzeyinde |
| Yazılım çizicide hikâye karesi, q2 | Eski 334-423 ms, yeni 275-499 ms; açık alanlarda genelde yaklaşık %10-20 ağır |

Gerçek iPhone ve Safari'de denenmedi. Yazılım çizici süreleri telefon hızı değildir.

## Hikâye modu, ikinci aşama (29 Aralık 2026)

| Denetim | Sonuç |
| --- | --- |
| `hikaye.py`, beş bölüm | 5/5 bitti, sayfa hatası 0 |
| Bölüm 5 tekrarları, otomatik oyuncu | Yeni 9 denemede 3, eski 19 denemede 4 kez en az bir yenilgi. Fark bu sayıyla kanıtlanamaz |
| `hikaye_kayit.py` (yeni): her kayıt noktası, üç kalite | 14/14 |
| Yeni kayıtla Bölüm 1 ödülü | Yeniden açılışta korundu |
| `g300.py` | 300/300, 295'i ilk denemede. Tekrar: 85, 147, 160, 277, 299 |
| `gecme.js` / `kartlar.js` / `duzen.js` | 0 geçme / 0 etkisiz / 0 hata |
| `dogru.py` / `olay.py` / `akis.py` / `ip.py` / `per.py` | 160/160 / 14/14 / 21/21 / 4 ekran / kayıt korundu |
| Yazılım çizicide hikâye karesi (önceki sürüm > yeni) | Yüksek 423-540 > 338-453 ms, Düşük 390-488 > 290-379 ms |
| Ekran kartı ağ belleği, beş bölüm gezilince | 192 MB > 30 MB, turlar arasında artmıyor |
| Çöp toplama sonrası JS belleği, dört tur | 24,8 > 25,2 MB |

`g300.py` ve benzeri testler son göz kapağı düzeltmesinden (yalnız çizim) önce koştu; hikâye kayıt noktaları ve hız ondan sonra ölçüldü.
Gerçek iPhone ve Safari'de denenmedi. Yazılım çizici süreleri telefon hızı değildir.

## Üçüncü aşama denetimi (29 Aralık 2026)

Bütün testler otomatiktir. Gerçek oyuncu testi ve gerçek iPhone/Safari testi yapılmadı; iPhone performansı doğrulanmadı.

**Otomatik oyuncunun önceden bildikleri:** Bölüm 3 sütun cevapları ve gong sırası; düşmanın yeri (tam nişan); hikâye testlerinin çoğunda beş bölüm açık kayıt; zincir testinde ilk 30 kule bölümü bitmiş kayıt; mağaza testinde elle yazılmış altın ve elmas; kule testinde önerilen kartlar kayıtta ve geometrik açık yol hesabı.

| Denetim | Sonuç |
| --- | --- |
| `hikaye_zincir.py`: sıfır hikâye ilerlemesinden 1-5 | 5/5; kilit, ödül ve kayıt her bölümde doğru |
| `sahne_denetim.py`: kamera, zemin, çakışma | Kamera, silah ve karakter çakışması 0; Bölüm 5'te Muhafız'ın ayağı 6.180 karenin 9'unda en çok 16 cm havada. Bir tekrarda iki kopya 6 kare iç içe |
| `hikaye_kayit.py`: kayıt noktaları, üç kalite | 14/14 |
| `hikaye_dokunma.py`: gerçek dokunma olayları | 10/10 |
| Bölüm 5, on deneme | Yenilgi 0 |
| `el_akis.py`: dönüşteki ivme sıçraması | Giderildi (tepe yalnız fırlatma anında); kart çıkışında kopma 0,6 cm |
| `magaza.py` | 22/22; 1.176 düğme işlevli, eksik dosya 0 |
| `g300.py` | 300/300, 296'sı ilk denemede. Tekrar: 57, 146, 155, 186 |
| `gecme` / `kartlar` / `duzen` | 0 geçme / 0 etkisiz / 0 hata |
| `dogru` / `olay` / `akis` / `ip` / `per` | 160/160 / 14/14 / 21/21 / 4 ekran / kayıt korundu |
| Hikâye karesi, yazılım çizici (önceki > yeni) | Düşük 292-379 > 229-312 ms; yüksek 341-450 > 331-444 ms |
| Kare başına üçgen, yüksek (önceki > yeni) | 215-393 bin > 165-321 bin |
| Bellek | JS dört turda 24,8 > 25,2 MB; ağ belleği 31 MB, artmıyor |

## Oyun denetimi ve düello (30 Aralık 2026)

Bütün testler otomatiktir. Gerçek iPhone/Safari, gerçek oyuncu ve internete açık sunucu testi yapılmadı.

| Denetim | Sonuç |
| --- | --- |
| `denetim.py` | 38/38 |
| `tur.py`, on beş düzeltmenin her birinden sonra | 31/31 |
| `g300.py` | 300/300 kazanıldı |
| `hikaye.py` | 5/5, hata 0 |
| `magaza` / `ekonomi` / `olay` / `hikaye_dokunma` | 21/21 / 19/19 / 14/14 / 10/10 |
| `duello_sunucu.js`: kurallar, hile, kopma, 9 eş zamanlı maç, yeniden başlatma | 29/29 |
| `duello.py`: iki tarayıcı, gerçek dokunuş, kopma, sayfa yenileme | 16/16 |
| Düello karesi, yazılım çizici (bölümler 373-441 ms) | 411-430 ms |
| Düello kare güncellemesi, 6 kat yavaşlatılmış işlemci | ortalama 0,7 ms, en çok 12,3 ms |
| Arenaya altı giriş çıkış | model sayısı artmıyor |

`g300.py` ve `hikaye.py` denetim düzeltmelerinden sonra, düello modülünden önce koştu.

**Gerçek iPhone sonucu (kullanıcı, 30 Aralık):** bölümlerde sahne çizilmedi, düelloda bozuk çizildi. Güvenli görüntü eklendi; `goruntu.py` 20/20 (iPhone kimliği taklit edildi, gerçek Safari değil). Düzeltmenin gerçek iPhone sonucu bekleniyor.


## 30 Aralık 2026: yeni oyuncu düzeltmeleri ve Şişe Atışı

- `yeni_oyuncu.py` 23/23, `sise.py` 23/23, `sise.py 1 40`: 40/40 bölüm bitirilebilir.
- `tur.py` 31/31, `denetim.py` 38/38, `olay.py` 14/14, `magaza.py` 21/21, `ekonomi.py` 19/19, `goruntu.py` 20/20, `duello.py` 16/16, `hikaye_dokunma.py` 10/10, `duello_sunucu.js` 29/29.
- Yazılımsal çizimde koşuldu; gerçek iPhone testi yapılmadı.

- Kontrol ve kesme: `sise.py` 31/31 (gerçek dokunma olayları, kesme açısı en çok 8 derece fark), 40/40 bölüm bitirilebilir. Gerçek iPhone testi yapılmadı.

# Kurtarma modu testleri (30 Aralık 2026)

> **Gerçek iPhone testi YAPILMADI.** Sonuçlar bilgisayardaki Chrome'dandır (yazılımla çizim).

| Test | Sonuç |
| --- | --- |
| `kurtarma_coz.js`: oyunun kendi fiziğiyle çözülen bölüm | 50/50 |
| `kurtarma.py`: 50 bölüm sayfada bitirildi, altın, yıldız, envanter, kilit, dokunma, yenilgi, kurtuluş sahnesi, 4 ekran boyutu, oyuncunun kendi kartları, görünmeyen çizgi | 36/36 |
| `tur.py`, `denetim.py`, `yeni_oyuncu.py`, `goruntu.py` | 31/31, 38/38, 23/23, 20/20 |

Bilinen sınırlar: karakterler kare kare resimdir, her açıdan dönmez. 47, 48 ve 50. bölümlerde zamanlama önemlidir; zorluk gerçek oyuncuyla ölçülmedi. iPhone'daki kare hızı ve ses ölçülmedi.

# Kalite turu testleri (30 Aralık 2026, gece)

> **Gerçek iPhone testi YAPILMADI.** Sonuçlar bilgisayardaki Chrome'dandır.

| Test | Sonuç |
| --- | --- |
| kalite 18/18, uzun_oturum 5/5 (60 bölümde bellek 42,7 → 43,5 MB, ekran kartı nesnesi artmadı) | geçti |
| tur 31/31, denetim 38/38, yeni_oyuncu 23/23, magaza 21/21, goruntu 20/20, hikaye_dokunma 10/10 | geçti |
| kurtarma 36/36, şişe 31/31, ekonomi 19/19, düello 16/16, düello sunucusu 29/29, akis 23/23 | geçti |
| g300: 26 bölüm otomatik oyuncuyla kazanıldı (25'i ilk, 277. bölüm ikinci denemede) | geçti |
| kart (60 yetenek), engel geçirgenliği (2990 atış, 0 geçiş), 300 düzenek | geçti |
| el sürekliliği: 12 klip, atış ve çekme | ölçüldü, sıçrama yok |

Bu turda 300 bölümün tamamı yeniden oynatılmadı. iPhone'da kare hızı, ses ve ısınma ölçülmedi.

# Uzak manzara testleri (31 Aralık 2026)

Bilgisayardaki tarayıcıda, yazılımla çizimle. Gerçek iPhone'da denenmedi.

| Denetim | Sonuç |
|---|---|
| `manzara.py` (altı manzara, tam ve güvenli görüntü, resim gelmezse) | 19/19 |
| `sise.py`, `tur.py`, `denetim.py` | 31/31, 31/31, 38/38 |
| `goruntu.py`, `kalite.py`, `uzun_oturum.py` | 20/20, 18/18, 5/5 |
| `yeni_oyuncu.py`, `magaza.py`, `ekonomi.py`, `hikaye_dokunma.py` | 23/23, 21/21, 19/19, 10/10 |
| `duello.py`, `duello_sunucu.js` | 16/16, 29/29 |
| `duzen.js`, `gecme.js`, `kartlar.js`, `akis.py`, `el_akis.py` | hata yok |
| Sahnesi değişen 8 bölüm otomatik oyuncuyla (5, 17, 48, 77, 97, 130, 175, 232) | hepsi kazanıldı |
| Kare süresi, manzaralı / manzarasız (ms) | 495/508, 423/408, 514/511, 456/432: en çok %6 artış |

300 bölümün tamamı yeniden oynanmadı.
