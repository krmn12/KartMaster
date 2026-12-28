# KartMaster

Dikey ekranlı, birinci şahıs 3D kart fırlatma oyunu. Kütüphane ve derleme adımı yoktur: düz HTML, CSS, JavaScript ve WebGL2.

## Çalıştırma

Dosyalar bir web sunucusundan açılmalıdır:

    python3 -m http.server 8000

Sonra tarayıcıda `http://localhost:8000` adresini aç.

## Dosyalar

| Yol | İçerik |
| --- | --- |
| `index.html` | Ana oyun; betikler bu dosyadaki sırayla yüklenir |
| `kurtarma.html` | Kurtarma Operasyonu modu |
| `css/ui.css` | Arayüz stilleri |
| `js/math.js`, `physics.js`, `rigid.js` | Matematik, kart uçuşu, katı cisim fiziği |
| `js/shaders.js`, `render.js`, `scene.js`, `handgeo.js`, `rig.js` | Çizim, sahne, el ve karakter modelleri |
| `js/kule.js`, `bolumler.js`, `kuleler.js`, `tower.js` | Kule Yıkımı: kurallar, 300 bölüm, 15 dünya, oynanış |
| `js/saga.js`, `chapters.js`, `worlds.js` | Hikâye modu ve ilk 5 bölüm |
| `js/data.js`, `kartlar.js` | Klasik deste, el kostümleri, 100 kartlık koleksiyon |
| `js/save.js`, `sound.js`, `game.js`, `ui.js` | Kayıt, ses, oyun akışı, ekranlar |
| `assets/` | Görseller |
| `test/` | Node ile çalışan denetimler |

## Denetimler

    node test/duzen.js            # 300 düzenek kendiliğinden bozuluyor mu, tekrar var mı
    node test/kartlar.js          # yetenekli 60 kartın fizik etkisi
    node test/kartlar-ozel.js     # hareketli zemin, mıknatıs, kalkan gibi özel düzenek isteyen kartlar
    node test/oyna.js 1 20 8 1 v  # 1-20 arasını otomatik oynat

## Bilinen sınırlar

- İlerleme tarayıcıda (localStorage) saklanır, hesapla eşitlenmez.
- Düello aynı cihazda iki kişiliktir; çevrim içi değildir.
