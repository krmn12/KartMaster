# KartMaster

Sürüm 731, geliştirme sürüyor (plan: GELISTIRME.md). Önceki sürüm `kartmaster-v730` dalındadır.

Dikey ekranlı, birinci şahıs 3D kart fırlatma oyunu. Kütüphane ve derleme adımı yoktur: düz HTML, CSS, JavaScript ve WebGL2.

## Çalıştırma

Dosyalar bir web sunucusundan açılmalıdır:

    python3 -m http.server 8000

Sonra tarayıcıda `http://localhost:8000` adresini aç.

## Dosyalar

| Yol | İçerik |
| --- | --- |
| `index.html` | Ana oyun; betikler bu dosyadaki sırayla yüklenir |
| `kurtarma.html` | Kurtarma Operasyonu modu: çizim, dokunma, ses, kayıt |
| `js/kurtarma-cekirdek.js`, `kurtarma-bolum.js` | Kurtarma fiziği ve kuralları, 50 bölüm |
| `assets/k/` | Kurtarma karakterleri, ortamları ve eşyaları (hazır resim) |
| `js/manzara.js`, `assets/m/` | Bölümlerin ve Şişe Atışı'nın hazır çizilmiş uzak manzaraları (altı sahne) |
| `tools/manzara/` | Bu manzaraları üreten araç (`manzara.py`; clang gerekir); oyun sırasında kullanılmaz |
| `tools/kurtarma/` | Bu resimleri üreten araçlar (`ortam.py` sahneler, `ciz.py` karakterler ve eşyalar; clang gerekir); oyun sırasında kullanılmaz |
| `css/ui.css`, `css/yeni.css` | Arayüz ve ana ekran stilleri |
| `css/yazi.woff` | Roboto Condensed yazı tipi (SIL OFL), Türkçe harflerle küçültülmüş |
| `js/math.js`, `physics.js`, `rigid.js` | Matematik, kart uçuşu, katı cisim fiziği |
| `js/shaders.js`, `render.js`, `scene.js`, `handgeo.js`, `rig.js` | Çizim, sahne, el ve karakter modelleri |
| `js/kule.js`, `bolumler.js`, `kuleler.js`, `tower.js` | Kule Yıkımı: kurallar, 300 bölüm, 15 dünya, oynanış |
| `js/zorluk.js`, `engel.js`, `sekiller.js`, `sahneler.js` | Zorluk sınırları, engeller ve kavis, yapı şekilleri, bölüm arka planları |
| `js/cizim.js`, `yolucus.js` | Parmakla yol çizme ve çizilen yolu izleyen uçuş |
| `js/anim.js`, `hareket.js`, `elveri.js` | El animasyonları ve hazır el modeli |
| `js/ekipman.js`, `sandik.js`, `ilerleme.js` | Ekipman, sandıklar, parça ve yükseltme ekonomisi |
| `js/rehber.js`, `yuz.js` | Oyuncu rehberi, karakter yüzleri |
| `js/saga.js`, `chapters.js`, `worlds.js` | Hikâye modu ve ilk 5 bölüm |
| `js/data.js`, `kartlar.js` | Klasik deste, el kostümleri, 100 kartlık koleksiyon |
| `js/save.js`, `sound.js`, `game.js`, `ui.js` | Kayıt, ses, oyun akışı, ekranlar |
| `assets/` | Görseller |
| `test/` | Node ile çalışan denetimler |

## Denetimler

    node test/kurtarma_coz.js     # kurtarma: 50 bölümün çözümü ve en az kart sayısı
    python3 test/tarayici/kalite.py 8590          # isabet/ıska ayrımı, altın köprüsü, ekran davranışı
    python3 test/tarayici/uzun_oturum.py 8580     # 60 bölümlük oturumda bellek ve kare hesabı
    python3 test/tarayici/manzara.py 8820         # uzak manzaralar, tam ve güvenli görüntü
    node test/duzen.js            # 300 düzenek kendiliğinden bozuluyor mu, tekrar var mı
    node test/kartlar.js          # yetenekli 60 kartın fizik etkisi
    node test/kartlar-ozel.js     # hareketli zemin, mıknatıs, kalkan gibi özel düzenek isteyen kartlar
    node test/oyna.js 1 20 8 1 v  # 1-20 arasını otomatik oynat
    node test/eng.js              # engeller kuruluyor mu
    node test/gecme.js            # kart engelin içinden geçiyor mu

## Bilinen sınırlar

- İlerleme tarayıcıda (localStorage) saklanır, hesapla eşitlenmez.
- Çevrimiçi düellonun sunucusu `sunucu/` klasöründedir ama bir yere kurulmadı. Kurulana kadar oyunda yalnız antrenman botu ve aynı telefonda iki oyuncu vardır; oyun bunu oyuncuya söyler.
