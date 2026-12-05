# Görsel doğrulama

Üretim derlemesi Playwright ile 1536 × 1024 ve 390 × 844 boyutlarında açıldı ve ekran görüntüleri incelendi. Düzen testinde ana sayfa 320, 375, 390, 768, 1024, 1440 ve 1920 piksel genişliklerinde kontrol edildi. Ürün detayları, Blog ve iletişim formu 320 pikselde de sınandı.

| Alan | Tarayıcıda gözlenen sonuç |
|---|---|
| Üst menü | Masaüstünde bağlantılar sağda. Mobil menü ve ürün alt menüsü klavye ile açılıp Escape ile kapanıyor. |
| Sekme simgesi | HTML, özgün Dixora işaretinden hazırlanan şeffaf PNG’yi kullanıyor. |
| Ana sayfa | POS ve WiFi sahnesi ile iki ürün bağlantısı, çalışma yaklaşımı, rehberler ve iletişim bölümü görülebiliyor. |
| Ürün detayları | POS test ekranı ve temsili arayüzler altyazılarla belirtiliyor. WiFi’nin geliştirme aşaması başlıkla birlikte görünüyor. |
| Blog | Mevzuat haberleri duyuru tarihleriyle, rehberler konu etiketleriyle listeleniyor. |
| Hareket | POS ve WiFi geçişleri iki yönde, normal ve azaltılmış hareket tercihiyle kaydedildi. Sahne seçimi klavyeyle ve JavaScript kapalıyken de çalışıyor. |

## Sahne geçişi

Fotoğraf maskesi her iki yönde 520 ms sürüyor. Gerçek zamanlı masaüstü ve mobil ölçümlerinde eski ve yeni altyazının aynı karede görünmediği, yeni altyazının yaklaşık 330–341 ms’de tam opaklığa ulaştığı doğrulandı. Azaltılmış hareket tercihinde yeni altyazı ilk karede görünür.

- [Tarayıcıdan kaydedilen geçiş](evidence/motion/urun-gecisi.mp4) ve [gerçek zamanlı ölçüm](evidence/motion/gercek-zaman.json)
- POS → WiFi [normal hareket](evidence/motion/pos-wifi/filmstrip.png) ve [azaltılmış hareket](evidence/motion/pos-wifi-reduced/filmstrip.png)
- WiFi → POS [normal hareket](evidence/motion/wifi-pos/filmstrip.png) ve [azaltılmış hareket](evidence/motion/wifi-pos-reduced/filmstrip.png)

## Ekran görüntüleri

- Ana sayfa [masaüstü](evidence/screenshots/desktop-home.png) ve [mobil](evidence/screenshots/mobile-home.png)
- Dixora POS [masaüstü](evidence/screenshots/desktop-pos.png) ve [mobil](evidence/screenshots/mobile-pos.png)
- Dixora WiFi [masaüstü](evidence/screenshots/desktop-wifi.png) ve [mobil](evidence/screenshots/mobile-wifi.png)
- Hakkımızda [masaüstü](evidence/screenshots/desktop-about.png) ve [mobil](evidence/screenshots/mobile-about.png)
- Blog [masaüstü](evidence/screenshots/desktop-blog.png) ve [mobil](evidence/screenshots/mobile-blog.png)
