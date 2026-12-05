# ENDER deneme sitesi

ENDER Çarşaf Sabitleyici için Shopify'dan bağımsız, statik deneme sitesi.
Yapı RoaSell "Tek Ürün Mağaza Kurulumu" rehberindeki anasayfa ve ürün sayfası bölümlerini izler;
yazı boyutları ENDER mağazasında onaylanan büyük ölçeği kullanır.

## Sayfalar

| Dosya | İçerik |
|---|---|
| `index.html` | Anasayfa: hero, güven şeridi, sorun → çözüm, nasıl takılır, ürün vitrini, kapanış çağrısı |
| `urun.html` | Ürün sayfası: galeri + satın alma, güvence, ürün detayları, sorun → çözüm, 3 görsel + metin, nasıl takılır, SSS, yapışkan sepet çubuğu |
| `assets/site.css`, `assets/site.js` | Stil ve davranış (paket/adet seçimi, galeri, yapışkan çubuk) |
| `assets/ender-logo.svg`, `assets/ender-favicon.svg` | Elmas logo ve favicon |

## Nasıl çalışır

- Görseller enderonline.com'un Shopify CDN'inden yüklenir.
- "Sepete Ekle", seçilen paketi ve adedi enderonline.com sepetine ekler (`/cart/add?id=…&quantity=…`); ödeme Shopify'da tamamlanır.
- Fiyatlar ve paket kimlikleri `assets/site.js` içindeki `VARIANTS` listesinde. Shopify'da fiyat değişirse burayı da güncelleyin.
- Sayfalarda `noindex` var: deneme sitesi arama motorlarında görünmez, enderonline.com ile yarışmaz.
- Gerçek müşteri yorumu ve doğrulanmış karşılaştırma bilgisi olmadığı için bu iki bölüm gizli.

## Yerelde açma

Derleme adımı yok. `index.html` dosyasını tarayıcıda açmanız yeterli.
