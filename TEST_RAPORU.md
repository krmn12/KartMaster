# KartMaster v731 test raporu

- Tarih: 29 Aralık 2026
- Test edilen sürüm: `kartmaster-v731` dalı, commit `d692e94` (GitHub'dan yeni indirilen temiz kopya)
- Ortam: Linux, Chrome for Testing 159, 2 çekirdek, **ekran kartı yok** (görüntü yazılımla çiziliyor)
- Oyun dosyaları bu denetimde değiştirilmedi. `main` dalına birleştirme yapılmadı.

> **Gerçek iPhone testi YAPILMADI.** iPhone, Safari ve WebKit bu ortamda yok. Aşağıdaki süre ve FPS değerleri iPhone sonucu değildir.

## Özet

| Test | Sonuç | Durum |
| --- | --- | --- |
| `dogru.py` çizgi takibi | 160/160 atış isabetli, sayfa hatası yok | Geçti |
| `olay.py` dokunma olayları | 14/14 | Geçti |
| `gec.py` çizim süresi | Çalıştı, ölçüm aşağıda | Ölçüm (geçme sınırı yok) |
| `g300.py` depodaki hâliyle | Açılmadı: `akis.py` depoda yok | **Başarısız** |
| `g300.py`, eksik dosya geçici eklenerek | 299/300 kazanıldı, 292'si ilk denemede | **1 bölüm başarısız (198)** |
| `gecme.js` engelden geçme | 2.990 atışta 0 geçiş, 0 NaN | Geçti |
| `ip.py` dört ekran boyutu | 3/4 isabet, 95. bölüm ıska | **1 başarısız** |
| `duzen.js` | 300 düzenekten 50'si "sorunlu" | **Başarısız satırlar var** |
| `kartlar.js` | 60 yetenekli karttan 6'sı "etkisiz" | **Başarısız satırlar var** |
| Ek test: gerçek dokunma olayı, engeller yerinde | Yoldan sapma en çok 1,0 cm | Takip geçti, 95'te sorun var |

## 1. Çizilen yolun takibi

### `dogru.py`: 20 bölüm, engeller kaldırılmış
390x844 ekranda piksel. "İlk kırılma", yolun ilk bölümündeki en büyük yön değişimidir. Zikzakta köşe çizgide zaten vardır.

| Çizgi | Çizgi-önizleme ort. / en çok | İlk kırılma | Önizleme-uçuş en çok | İsabet |
| --- | --- | --- | --- | --- |
| Düz | 0,4 / 22,6 px | 0° | 0,2 cm | 20/20 |
| Sağ yay | 2,2 / 20,2 px | 4° | 0,2 cm | 20/20 |
| Sol yay | 2,3 / 18,6 px | 5° | 1,5 cm | 20/20 |
| S | 4,2 / 18,7 px | 18° | 1,1 cm | 20/20 |
| Ters S | 4,2 / 20,5 px | 18° | 0,8 cm | 20/20 |
| Altta sıkışık S | 3,4 / 27,2 px | 40° | 1,3 cm | 20/20 |
| Viraj | 2,7 / 21,1 px | 1° | 1,2 cm | 20/20 |
| Zikzak | 3,9 / 33,4 px | 84° | 1,8 cm | 20/20 |

Sınırı: Bu test engelleri kaldırır ve çizgiyi oyuna doğrudan verir, dokunma olayı kullanmaz.

### Ek test: dokunma olayı ile, engeller yerinde
Bölümler: 1, 16, 41, 77, 95, 118, 134, 153, 200, 211, 240, 275. Çizgi doğrudan ortadaki hedefe çekilir, engelden kaçınmaya çalışmaz. Bu geçici betik depoda değildir.

| Çizgi | Çizgi-önizleme ort. / en çok | Bırakınca yol değişimi | Uçuşta yoldan sapma, son 35 cm hariç | Hedefe isabet |
| --- | --- | --- | --- | --- |
| Düz | 0,9 / 31,8 px | 0 | 0,2 cm | 6/12 |
| S | 4,2 / 74,6 px | 0 | 0,9 cm | 7/12 |
| Ters S | 3,5 / 43,8 px | 0 | 0,7 cm | 9/12 |
| Zikzak | 6,0 / 59,7 px | 0 | 1,0 cm | 8/12 |

- 18 ıskanın 16'sında önizleme önceden bir engel gösteriyordu.
- **95. bölümde S ve zikzak hedefi engel uyarısı olmadan ıskaladı.** Bu iki çizgide önizleme, çizilen çizgiden ortalama 23 ve 16 piksel uzaktaydı. Muhtemel yer `js/tower.js` içindeki engel yan yardımı; kesin sebep doğrulanmadı.
- Bu testin ilk sürümünde 5 metreye varan farklar çıktı. Sebep test hatasıydı: son dokunma noktası, parmak kalkana kadar tarayıcıda bekliyordu. Düzeltince fark kayboldu.

## 2. Dokunma durumları (`olay.py`, 14/14)

| Durum | Sonuç |
| --- | --- |
| Normal çizim atar | Geçti |
| Karta geri dönüp bırakınca iptal | Geçti |
| İkinci parmak iptal eder | Geçti |
| İptalden sonra yeniden çizilir | Geçti |
| `pointercancel` atış yapmaz | Geçti |
| Ekran dışına taşıp dönen çizgi geçerli kalır | Geçti |
| Ekran dışında bırakma hata vermez | Geçti (kart atılıyor) |
| Arka plana geçince iptal | Geçti |
| Arka planda oyun kendini duraklatır | Geçti |
| Başka parmağın olayı çizimi bozmaz | Geçti |
| Duraklatma sırasında bırakma | Geçti (atış yok) |
| Çizerken bölümden çıkış | Geçti |
| 1.500 bozuk çizgi | Geçti: 0 NaN, 0 hata |
| Sayfa hatası | Yok |

Arka plana geçiş, tarayıcı olayları taklit edilerek denendi. Gerçek telefonda ana ekrana çıkma denenmedi.

## 3. 300 bölüm (`g300.py`)

- Her bölüm oyunun kendi motorunda, en çok 5 denemeyle oynandı. Süre 150 saniye.
- **Kazanılan 299, ilk denemede kazanılan 292, kaybedilen 1 (bölüm 198).** Sayfa hatası yok.
- Birden çok deneme isteyenler: 109 (2), 110 (2), 111 (4), 139 (2), 221 (2), 269 (2), 277 (2).

Zayıf iki bölüm ayrıca tekrarlandı:

| Bölüm | Kazanma |
| --- | --- |
| 198 Kutup ve Zincir | **4/24 (%17)** |
| 111 Asılı Cephane | 8/16 (%50) |

Önceki raporlardaki 300/300 doğruydu ama şansa da bağlıydı: 198 gibi bir bölüm 5 denemede bazen kazanılıyor.

Sınırı: Otomatik oyuncu engelleri bilir ve yolu hesaplar. Her bölüm için önerilen kartlar açılmıştır. Çizgiyi doğrudan oyuna verir. Sonuç, bir insanın aynı oranda kazanacağını göstermez.

## 4. Performans

`gec.py`, çizim işlemi, kare başına milisaniye (orta / %95). Görüntü çizme süresi dahil değildir.

| İşlemci | Bölüm 16 | Bölüm 150 | Bölüm 240 |
| --- | --- | --- | --- |
| Normal | 0,6 / 3,1 | 0,8 / 4,8 | 1,0 / 5,3 |
| 4 kat yavaş | 1,2 / 4,3 | 1,7 / 5,6 | 3,8 / 6,1 |
| 6 kat yavaş | 1,9 / 5,2 | 2,3 / 6,8 | 4,3 / 10,6 |

Oyunun kendi ölçüm göstergesi, en düşük kalite, **ekran kartı olmadan**:

| Bölüm | Kare/sn | En uzun kare | Çizim gecikmesi / en çok | Bellek |
| --- | --- | --- | --- | --- |
| 41 | 6 | 183 ms | 653 / 699 ms | 46 MB |
| 150 | 5 | 200 ms | 679 / 761 ms | 39 MB |
| 240 | 6 | 167 ms | 653 / 731 ms | 39 MB |

Bu düşük FPS yazılımla çizimden etkilenir; telefondaki hız hakkında sonuç çıkarılamaz.

## 5. Başarısız testler ve sebepleri

| Test dosyası | Başarısızlık | Sebep | İlgili dosya |
| --- | --- | --- | --- |
| `test/tarayici/g300.py` | `FileNotFoundError: akis.py` | Test, depoya yüklenmemiş bir dosyayı okuyor | Eksik: `test/tarayici/akis.py` |
| `test/tarayici/g300.py` | Bölüm 198 kaybedildi | Kaybedilen 20 tekrarın hepsinde 17 kart bitti, 6 hedefin 2-5'i düştü. Kart sayısı ve kepenk engeli bu oyuncuya dar geliyor | `js/bolumler.js`, `js/zorluk.js` |
| `test/tarayici/ip.py` | 390x844, bölüm 95: isabet yok, tekrarlarda da aynı | Testin çizdiği yol engele gidiyor, önizleme de çarpma gösteriyor. Oyun hatası kanıtı değil, ama test başarısız | `test/tarayici/ip.py` |
| `test/duzen.js` | 50 düzenek "sorunlu" | Önceki incelemeye göre çoğunda test, oyunda sabit duran yapıları uyandırıyor. 50'si bu turda tek tek incelenmedi | `js/bolumler.js` |
| `test/kartlar.js` | 42 Rüzgâr, 48 Toprak, 51 Keskin Rüzgâr, 57 Buz Parçası, 58 Kıvılcım, 74 Gölge Bıçağı "FARK YOK" | Test düzeneğinde ölçülen hareket farkı 0,12 eşiğini geçmiyor. Yeteneğin mi testin mi yetersiz olduğu belirlenmedi | `js/kartlar.js`, `js/kule.js` |

## 6. Hata kayıtları

- `dogru`, `olay`, `g300`, `ip`, `per` ve ek testlerde oyundan gelen JavaScript hatası: **0**.
- `gec.py` sayfa hatalarını yazdırmaz; bu test için hata kaydı yok.
- `per.py`: sayfa yenilenince para ve 299 bölümlük ilerleme korundu.

## 7. Çalıştırılmayan veya yapılamayan testler

- Gerçek iPhone, Safari, gerçek FPS, ısınma ve pil
- Seslerin dinlenmesi
- `ciz.py`, `dok.py`, `iz.py`, `sapma.py`: istenen listede yoktu, bu turda çalıştırılmadı
- Hikâye, mağaza, sandık ve menüler bu turda denetlenmedi
- `eng.js`, `ucus.js`, `ilersim.js`, `uzun.js`, `kartlar-ozel.js` hatasız çalıştı; yalnızca sayı yazdıkları için "geçti" sayılmadı

## 8. Onay bekleyen öneriler

1. 198'i dengelemek, ardından 111'e bakmak
2. 95. bölümde S ve zikzak çizgisinin kaymasını incelemek
3. Eksik `akis.py` dosyasını depoya eklemek
4. Gerçek iPhone ölçümü: Ayarlar > Ölçüm göstergesi; bölüm 41, 150 ve 240
