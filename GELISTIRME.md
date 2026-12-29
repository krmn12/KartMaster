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
2. [ ] Bölümler ve engeller: engeli gerçek uçuş yoluna göre yerleştirmek, açılıp kapanan engel, zorluk basamakları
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

Bilinen: 226 ve 269. bölümü basit tarayıcı botu geçemedi, `oyna.js` botu 12 denemede 12 ve 11 kez geçti.
