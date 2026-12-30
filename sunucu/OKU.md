# Düello sunucusu

Tek süreç, ek paket yok (Node 18+). Hem oyunun dosyalarını hem düelloyu verir: oyunu bu sunucunun adresinden açan herkes birbiriyle eşleşir.

    node sunucu/sunucu.js          # http://localhost:8080

Denemek için: aynı ağdaki iki telefondan `http://<bilgisayarın adresi>:8080` açılır, ikisinde de Düello → Rakip bul.

| Ortam | Anlamı |
| --- | --- |
| `PORT` | dinlenen port (8080) |
| `KM_SIR` | kimlik imza anahtarı. Boşsa `veri/sir.txt` içinde üretilir |
| `KM_VERI` | oyuncu kaydı klasörü. Barındırmada kalıcı disk gerekir |
| `KM_KAYNAK` | oyunun başka adresten açılmasına izin (virgülle, `https://...`) |
| `KM_VEKIL` | `1`: gerçek adres `X-Forwarded-For` başlığından okunur. Yalnız ters vekil arkasında açılır |
| `KM_IPSINIR` | bir adresten en çok bağlantı (40) |

## Render ile kurulum

Kökteki `render.yaml` hazırdır: Render'da New > Blueprint, bu depo, `kartmaster-v731` dalı. Ücretsiz plan 15 dakika boş kalınca uyur, ilk açılış yaklaşık bir dakika sürer ve düello dereceleri sıfırlanır. Kalıcı derece için ücretli plan, disk ve diski gösteren `KM_VERI` gerekir.

## Başka barındırma

Docker çalıştıran ve HTTPS veren herhangi bir barındırma, kökteki `Dockerfile` ile. Tek örnek çalıştırılır; maçlar ve sıra bellektedir.
Oyun başka adresteyse `index.html` içine `<meta name="km-sunucu" content="https://sunucu-adresi">` eklenir.

Testler: `node test/duello_sunucu.js` (kurallar, hile, kopma, yük) ve `python3 test/tarayici/duello.py` (iki tarayıcıyla uçtan uca).
