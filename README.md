# The Museum Wonder Flower

7–12 yaş çocuklar için hazırlanmış, modern ve canlı görünümlü iki dilli müze keşif aracı. Kapalı bir tomurcukla başlar; çocuk dokunduğunda yedi renkli taç yaprak açılır. Her yaprak farklı bir oyun alanıdır.

## İçerik

- 7 kategori: Fark Et, Renk, Hayal Et, Ses, Hikâye, Hareket ve Hisset
- Her kategoride 10, toplam 70 İngilizce–Türkçe görev
- Sürpriz görev düğmesi
- Başka görev, çiçeğe dön ve paylaş düğmeleri
- İsteğe bağlı, tarayıcı içinde üretilen neşeli sesler
- Telefon, tablet ve bilgisayar uyumu
- Harici görsel, yazı tipi veya ses dosyası gerektirmez

## Dosyalar

- `index.html` — Sayfanın yapısı
- `styles.css` — Çiçek tasarımı, renkler ve mobil görünüm
- `prompts.js` — 70 iki dilli görev
- `app.js` — Açılma, görev seçme, paylaşma ve ses davranışları
- `README.md` — Kullanım rehberi

## Açma ve yayımlama

Bilgisayarda denemek için `index.html` dosyasına çift tıklayın.

Netlify'da yeni bir site oluşturmak için ZIP'i açın ve içinde `index.html` bulunan `museum-flower-kids` klasörünü manuel yükleme alanına sürükleyin. Bu çocuk sürümünü yetişkin sürümünden ayrı bir Netlify sitesi olarak yayımlamanız önerilir; böylece iki ürünün bağlantıları birbirine karışmaz.

## Görevleri düzenleme

`prompts.js` dosyasında her görev şu biçimdedir:

```js
["English mission", "Türkçe görev"]
```

Her kategoride 10 görev korunursa 01–70 numaralandırması doğru kalır.

Museum Odyssey Kids · Wonder Object No. WK–001
