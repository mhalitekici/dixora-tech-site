import type { EditorialAsset } from "@/config/editorial-images";
import type { ProductId } from "@/content/products";

type Article = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  asset: EditorialAsset;
  relatedProduct?: ProductId;
  related?: readonly string[];
  sourceDate?: string;
  sections: readonly (readonly [string, string, string])[];
  reviewed?: string;
  sources?: readonly (readonly [string, string])[];
};

export const productGuides = {
  pos: "restoranlarda-qr-menu-ve-fiyat-listesi",
  wifi: "5651-erisim-kayitlari",
} as const;

export const qrMenuNews = {
  slug: productGuides.pos,
  category: "Mevzuat",
  title: "Restoranlarda QR menü zorunlu mu?",
  summary:
    "Ticaret Bakanlığı, masada karekod kullanımına izin verildiğini ve işletmelerin basılı fiyat listesi bulundurma yükümlülüğünün sürdüğünü hatırlattı.",
  asset: "menu",
  relatedProduct: "pos",
  related: [
    "restoranda-menu-fiyati-guncelleme",
    "restoranlarda-servis-ve-kuver-ucreti",
  ],
  sourceDate: "2026-07-28",
  reviewed: "2026-12-05",
  sources: [
    [
      "Ticaret Bakanlığı · 28 Temmuz 2026 tarihli tüketici hakları duyurusu",
      "https://www.ticaret.gov.tr/haberler/tuketici-haklarini-bilmek-guvenli-ve-adil-ticaretin-en-onemli-guvencesidir",
    ],
    [
      "Ticaret Bakanlığı · 11 Ekim 2025 Fiyat Etiketi Yönetmeliği değişikliği",
      "https://www.ticaret.gov.tr/haberler/fiyat-etiketinde-yeni-donem-basliyor",
    ],
  ],
  sections: [
    [
      "Fiyat listesi nerede gösterilmeli?",
      "Fiyat Etiketi Yönetmeliği’nin 8. maddesi, restoran, kafe ve benzeri işletmelerde fiyat listesinin giriş kapılarının önünde ve masalarda tüketicinin kolayca görebileceği ve okuyabileceği şekilde sunulmasını düzenler.",
      "İşletme, masada listeye erişim için karekod kullanabilir. Bakanlığın Temmuz 2026 açıklamasına göre yalnızca karekodla sunum yeterli olmaz. Basılı fiyat listesi bulundurulur ve müşteri istediğinde kendisine gösterilir.",
    ],
    [
      "Dijital ve basılı listeleri birlikte güncellemek",
      "Fiyat veya ürün değiştiğinde girişteki listeyi, masada sunulan basılı nüshayı ve karekodun açtığı menüyü aynı güncelleme kapsamında kontrol edin.",
      "Dixora POS’un QR menüsü, yayımladığınız menüyü misafirin telefonundan erişilebilir kılar. Mekânda gösterilecek listelerin hazırlanması, güncellenmesi ve sunulması işletmenin sorumluluğundadır.",
    ],
  ],
} satisfies Article;

export const priceInspectionNews = {
  slug: "kayseri-havalimani-fiyat-listesi-denetimi",
  category: "Sektör haberi",
  title: "Kayseri Havalimanı’nda fiyat listeleri ve kasa fiyatları denetlendi",
  summary:
    "24 Kasım 2026 tarihli duyuruda, terminaldeki yeme içme işletmelerinde fiyat listelerinin görünürlüğü ve etiketle kasa fiyatının uyumu öne çıktı.",
  asset: "menu",
  sourceDate: "2026-11-24",
  reviewed: "2026-12-05",
  relatedProduct: "pos",
  related: [
    "restoranlarda-qr-menu-ve-fiyat-listesi",
    "restoranda-menu-fiyati-guncelleme",
  ],
  sources: [
    [
      "Kayseri Ticaret İl Müdürlüğü · 24 Kasım 2026 tarihli denetim duyurusu",
      "https://kayseri.ticaret.gov.tr/haberler/kayseri-havalimanindaki-isletmelere-yonelik-denetimler-gerceklestirildi",
    ],
  ],
  sections: [
    [
      "Duyuruda hangi kontroller yer aldı?",
      "Kayseri Ticaret İl Müdürlüğü, terminal binasındaki kafe, restoran, büfe ve perakende satış noktalarına yönelik denetim yapıldığını duyurdu.",
      "Açıklamaya göre ekipler ürün etiketleriyle kasa fiyatlarını karşılaştırdı. Yeme içme işletmelerinde giriş ve masalardaki tarife listelerinin görünürlüğünü de inceledi.",
    ],
    [
      "İşletmeler kendi fiyat akışını nasıl kontrol edebilir?",
      "Fiyat değiştiğinde bir ürünü girişteki liste, masadaki menü ve kasa kaydı üzerinden karşılaştırın. QR menü kullanıyorsanız aynı ürünü müşteri gibi telefonunuzdan da açın.",
      "Denetim duyurusu Kayseri Havalimanı’ndaki uygulamaları anlatır. Menü ve kasa güncellemelerini işletme içinde planlamak için adım adım rehbere bakabilirsiniz.",
    ],
  ],
} satisfies Article;

export const articles: readonly Article[] = [
  priceInspectionNews,
  qrMenuNews,
  {
    slug: "restoranda-vardiya-kapanisi",
    category: "Restoran operasyonları",
    title: "Restoranda kasa vardiyası nasıl kapatılır?",
    summary:
      "Açık adisyonların kontrolü, nakit sayımı, kart toplamı ve vardiya devri için örnek bir kapanış akışı.",
    asset: "pos",
    relatedProduct: "pos",
    related: ["web-tabanli-adisyon-sistemi-nedir", "restoranda-stok-ve-recete"],
    sections: [
      [
        "Açık adisyonları kontrol edin",
        "Kapanıştan önce servis sorumlusuyla açık masaları gözden geçirin. Müşteri hâlâ masadaysa hesabın hangi vardiyada takip edileceğini netleştirin. Tahsilatı alınmış hesaplarda ödeme kaydını kontrol edin.",
        "Açık sipariş, kaydedilmiş tahsilat ve iade ayrı olaylardır. Kasa kontrolünde önce hangi kayıtların tamamlandığına bakmak, toplamların neden farklı göründüğünü anlamayı kolaylaştırır.",
      ],
      [
        "Beklenen nakdi fiilî sayımla karşılaştırın",
        "Örnek bir vardiya 1.000 TL açılış nakdiyle başladıysa, 2.350 TL nakit satış ve 150 TL nakit iade sonunda beklenen nakit 3.200 TL olur. Kasada 3.180 TL sayılırsa örnek fark 20 TL eksidir.",
        "Tutarları doğrularken ödeme yöntemini ve iadelerin hangi vardiyada kaydedildiğini kontrol edin. Düzeltme veya açıklama gerekiyorsa işletmenin yetki ve onay düzenine göre ilerleyin.",
      ],
      [
        "Kart toplamlarını ayrı inceleyin",
        "Kartla kaydedilmiş tahsilat ve kart iadelerinin net tutarını aynı dönem için terminal raporuyla karşılaştırın. Fark varsa bir ödemenin yanlış yöntemle kaydedilip kaydedilmediğini ve iadenin işlem zamanını inceleyin.",
        "Dixora POS’un vardiya ekranı, kasa sayımı ve girilen kart toplamı ile sistemde beklenen tutarlar arasındaki farkı ayrı ayrı gösterir.",
      ],
      [
        "Vardiyayı kapatın veya devredin",
        "Devralan kasiyere açık adisyonları ve incelemesi süren farkları aktarın. Kasada kalacak açılış tutarını devreden ve devralan ekip birlikte doğrulasın.",
        "İşletme sorumlusu seçili vardiya ile günün işletme özeti arasındaki farkı göz önünde bulundurmalıdır. POS’ta vardiya kayıtlarıyla dönem satış raporları farklı sorulara yanıt verir.",
      ],
    ],
  },
  {
    slug: "restoranda-stok-ve-recete",
    category: "Restoran operasyonları",
    title: "Restoranda stok kartı ve ürün reçetesi nasıl hazırlanır?",
    summary:
      "Malzeme birimlerini seçmek, menü ürünlerini reçeteyle bağlamak ve sayım farkını yorumlamak için uygulamalı örnek.",
    asset: "service",
    relatedProduct: "pos",
    related: [
      "restoranda-menu-fiyati-guncelleme",
      "restoranda-vardiya-kapanisi",
    ],
    sections: [
      [
        "Stok kartını sayabildiğiniz birimle açın",
        "Limon suyu, süt veya kahve gibi malzemeleri ekibin düzenli saydığı birimle tanımlayın. Ölçü birimi alım paketinden farklıysa paketin kaç litre, kilogram veya adet içerdiğini ekipçe belirleyin.",
        "Örneğin limon suyu depoda litreyle izlenirken tarifte mililitreyle ölçülebilir. Kullanılan birimleri açıkça belirtmek, alım kaydı ile mutfak tüketimi arasındaki farkları incelerken aynı ölçüyle çalışmanızı sağlar.",
      ],
      [
        "Menüdeki porsiyonu reçeteyle eşleştirin",
        "Örnek bir limonata porsiyonunda 30 mL limon suyu kullanılıyorsa 20 porsiyonluk teorik ihtiyaç 600 mL olur. Porsiyon veya seçenek değiştiğinde hazırlık miktarının da değişip değişmediğini gözden geçirin.",
        "Dixora POS’ta reçete bir menü ürünüyle stok kartlarını ilişkilendirir. Ürün veya malzeme değiştiğinde reçeteyi güncelleyecek ekibi ve geçerli şubeyi belirleyin.",
      ],
      [
        "Stok hareketlerine neden yazın",
        "Alım, fire ve sayım farkı aynı stok sonucuna yol açsa da farklı iş olaylarıdır. Örneğin kırılan ürün veya üretimde boşa çıkan malzeme fire, fiziksel sayımda ortaya çıkan fark ise sayım düzeltmesi olarak ele alınabilir.",
        "Bir fark gördüğünüzde önce birimi ve sayım zamanını doğrulayın. Ardından son alım veya fire kayıtlarına bakın. Bu sıra, bir kayıt eksikliğini gerçek stok kaybından ayırmanıza yardımcı olur.",
      ],
      [
        "Şube ve menü değişikliklerini aynı anda planlayın",
        "Aynı isimle satılan ürün farklı şubede farklı malzeme veya porsiyon içeriyorsa ilgili şubenin reçetesini kullanın. Yeni menüye geçmeden önce ürün, porsiyon, stok birimi ve sayım sorumlusunu kontrol edin.",
        "Örnekler iş akışını göstermek için hazırlanmıştır. Kullanılan miktarlar işletmenizin reçetesine ve çalışma düzenine göre değişir.",
      ],
    ],
  },
  {
    slug: "misafir-wifi-ag-bilesenleri",
    category: "Misafir bağlantısı",
    title:
      "Misafir Wi-Fi ağında erişim noktası, ağ geçidi ve giriş ekranı ne yapar?",
    summary:
      "Bağlantı alanı, internet çıkışı ve misafir doğrulamasının birbirinden farklı görevlerini örnek bir tesis üzerinden inceleyin.",
    asset: "wifi",
    relatedProduct: "wifi",
    related: ["misafir-wifi-kurulum-hazirligi", "5651-erisim-kayitlari"],
    sources: [
      [
        "Cisco · Kablosuz erişim noktası nedir?",
        "https://www.cisco.com/site/us/en/learn/topics/small-business/what-is-an-access-point.html",
      ],
      [
        "MikroTik · RouterOS misafir giriş ekranı",
        "https://manual.mikrotik.com/docs/authentication-authorization-accounting/hotspot-captive-portal/",
      ],
    ],
    sections: [
      [
        "Erişim noktası cihazı kablosuz ağa bağlar",
        "Konuk telefonunun lobi veya salonda gördüğü ağ adı kablosuz erişim noktaları üzerinden yayınlanır. Katlar, duvarlar ve farklı yoğunlukta kullanılan alanlar kapsama ihtiyacını etkiler.",
        "Örnek bir pansiyonda lobi ile üst kattaki odaları ayrı kontrol edin. Bağlantının kesildiği konumu ve yoğun zamanı not edin. Böylece kapsama ihtiyacı ile internet hattının kapasitesi ayrı değerlendirilebilir.",
      ],
      [
        "Ağ geçidi internet çıkışını yönetir",
        "Ağ geçidi, işletmenin yerel ağları ile internet arasındaki trafiğin yönünü belirleyen bileşendir. Planlamada misafir bağlantısı, personel cihazlarının kullandığı ağdan ayrı bir ağ olarak ele alınır.",
        "Dixora WiFi planında uyumlu MikroTik ağ geçidiyle cihaz durumu ve bağlantı yönetimi değerlendiriliyor. Mevcut cihazların kullanımı tesis altyapısına bağlıdır.",
      ],
      [
        "Giriş ekranı misafirin bağlantı adımlarını gösterir",
        "Misafir ağına bağlandıktan sonra açılabilen giriş ekranı, tesisin bağlantı koşullarını ve gerekiyorsa doğrulama adımını gösterir. Telefon ağı görüyor fakat giriş ekranı açılmıyorsa kapsama ve giriş akışı ayrı ayrı incelenir.",
        "Dixora WiFi için işletmeye özel giriş ekranı ve SMS doğrulama geliştirme planında yer alıyor. Giriş ekranından beklenen bilgi ve doğrulama gereksinimi işletme türüne göre belirlenir.",
      ],
      [
        "Yönetim ve arşiv sorumluluğunu belirleyin",
        "Ağ durumunu izleyecek ekip ile erişim kayıtlarını yönetme yetkisi verilen kişiler farklı olabilir. Bir tesiste sorun çıktığında sorunu kimin gördüğü, kime ilettiği ve hangi bilginin yeterli olduğu belirlenmelidir.",
        "Birden fazla lokasyonun görünümü ve işletme bazında ayrılmış kayıt arşivi Dixora WiFi’nin planlanan kapsamındadır.",
      ],
    ],
  },
  {
    slug: "otel-misafir-wifi-kapsama",
    category: "Misafir bağlantısı",
    title: "Otellerde misafir Wi-Fi kapsaması nasıl değerlendirilir?",
    summary:
      "Odalar, resepsiyon ve ortak alanlarda farklı zaman ve cihazlarla bağlantı deneyimini ölçmek için örnek kontrol planı.",
    asset: "wifi",
    relatedProduct: "wifi",
    related: ["misafir-wifi-ag-bilesenleri", "misafir-wifi-kurulum-hazirligi"],
    sections: [
      [
        "Misafirin kullandığı alanları haritalayın",
        "Oda katlarını, koridorları, resepsiyonu, kahvaltı alanını ve varsa açık oturma alanlarını plana ekleyin. Giriş, oda ve ortak alanda misafirin interneti hangi amaçla kullandığını belirtin.",
        "Kat planında uzak köşeleri, kalın duvarları ve yüksek yoğunluk oluşan alanları işaretleyin. Bağlantı testini yalnızca erişim noktasına yakın bir noktada yapmak tesisin genel deneyimini göstermez.",
      ],
      [
        "Aynı kontrolü farklı cihaz ve saatlerde tekrarlayın",
        "En az iki farklı telefonla ağı görme, giriş ekranına ulaşma ve internete çıkma adımlarını ayrı ayrı gözlemleyin. Aynı kontrolü yoğun giriş saatleri ile daha sakin saatlerde karşılaştırın.",
        "Bir sorun için testin yeri, saati ve hangi adımda durduğu yararlı bilgilerdir. Örneğin «ikinci kat, akşam, ağ görünüyor ama giriş ekranı açılmıyor» bilgisi, bağlantı sorununun hangi aşamada olduğunu tarif eder.",
      ],
      [
        "Resepsiyon için basit bir kontrol akışı oluşturun",
        "Resepsiyonun misafire hangi ağ adını ve hangi giriş adımlarını söyleyeceğini belirleyin. Sorun sürüyorsa ortak alan ve oda arasındaki farkı not edip ağdan sorumlu ekibe aktarın.",
        "Dixora WiFi için birden çok alan veya tesisin durumunu merkezi olarak izleme planlanıyor. Kullanılacak ağ geçidi ve erişim noktaları, saha değerlendirmesiyle belirlenir.",
      ],
    ],
  },
  {
    slug: "restoranda-menu-fiyati-guncelleme",
    category: "Restoran operasyonları",
    title: "Restoranlarda menü fiyatı nasıl güncellenir?",
    summary:
      "Girişteki fiyat listesi, basılı menü, karekod ve kasadaki fiyatı aynı değişiklikte kontrol etmek için bir servis planı.",
    asset: "menu",
    relatedProduct: "pos",
    reviewed: "2026-12-05",
    sources: [
      [
        "Ticaret Bakanlığı · Fiyat Etiketi Yönetmeliği değişikliği",
        "https://www.ticaret.gov.tr/haberler/fiyat-etiketinde-yeni-donem-basliyor",
      ],
      [
        "Ticaret Bakanlığı · Fiyat listesi ve kasa fiyatı hakkında tüketici duyurusu",
        "https://www.ticaret.gov.tr/haberler/tuketici-haklarini-bilmek-guvenli-ve-adil-ticaretin-en-onemli-guvencesidir",
      ],
    ],
    sections: [
      [
        "Değişecek ürünleri listeleyin",
        "Ürün adı, porsiyon veya gramaj seçeneği ve yeni fiyat için ortak bir liste hazırlayın. Aynı ürünü farklı şubelerde farklı biçimde sunuyorsanız hangi değişikliğin nerede geçerli olduğunu işaretleyin.",
        "Güncellemenin hangi vardiyada başlayacağını belirleyin. Girişteki listeyi, masada kullanılan basılı menüleri, dijital menüyü ve kasa ekranını güncelleyecek kişileri belirleyin.",
      ],
      [
        "Müşterinin gördüğü fiyatı kontrol edin",
        "Bir misafir gibi karekodu telefonunuzdan okutun ve güncellenen ürünü basılı nüshayla karşılaştırın. Ardından aynı kalemi bir test siparişine ekleyip kasada görünen tutarı kontrol edin.",
        "Fiyat listesi ile kasa fiyatı arasında fark varsa tüketici lehine fiyat uygulanır. Farkı gördüğünüzde doğru tutarı uygulayın ve uyuşmazlığın hangi listede kaldığını ekibe bildirin.",
      ],
      [
        "Vardiya devrinde değişikliği paylaşın",
        "Bir önceki vardiyadan açık kalan siparişleri ve menüsü değişen masaları kasayla birlikte değerlendirin. Basılı menülerin eski nüshalarını servis alanından toplayın.",
        "Dixora POS’ta yer alan yayımlanmış QR menü ve ürün kayıtları işletmenin dijital akışının parçasıdır. Basılı nüshaların ve giriş fiyat listesinin yenilenmesi de işletmenin güncelleme planında yer alır.",
      ],
    ],
  },
  {
    slug: "misafir-wifi-kurulum-hazirligi",
    category: "Misafir bağlantısı",
    title: "Misafir Wi-Fi kurulumu öncesi neleri belirlemelisiniz?",
    summary:
      "Kat planı, misafir cihazları, ağ ayrımı ve erişim kayıtlarının sorumluluğu için kurulumdan önce yanıtlanacak sorular.",
    asset: "wifi",
    relatedProduct: "wifi",
    reviewed: "2026-12-05",
    sources: [
      [
        "Adalet Bakanlığı · 5651 sayılı Kanun, madde 7",
        "https://mevzuat.adalet.gov.tr/mevzuat/103224?query=5651",
      ],
      [
        "Resmî Gazete · İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik",
        "https://resmigazete.gov.tr/eskiler/2017/04/20170411-3.htm",
      ],
    ],
    sections: [
      [
        "Bağlantının nerede kullanılacağını işaretleyin",
        "Salonları, katları ve dış oturma alanlarını plana ekleyin. Telefonun rahat bağlandığı bir konumdaki sonucu bütün mekân için geçerli saymadan, yoğun kullanılan köşelerde ve farklı saatlerde kapsama kontrolü yapın.",
        "En yoğun zaman dilimlerinde beklenen cihaz sayısını ve mevcut internet hattını ağ kurulumunu yapan ekiple paylaşın. Ağ geçidini ve kablosuz erişim noktalarını ayrı ayrı değerlendirin.",
      ],
      [
        "İşletme cihazları için ayrı ağ planlayın",
        "Kasa, yazıcı ve personel cihazlarını listeleyin. Konuk bağlantısı ile bu cihazların iletişim ihtiyacını ayrı planlayın. Ağa giriş, oturum süresi ve destek gerekirse kime ulaşılacağı konularını belirleyin.",
        "Dixora WiFi için işletmeye özel giriş ekranı, bağlantı doğrulaması ve farklı lokasyonların tek noktadan görünümü planlanıyor. Kullanılacak ağ geçidi ve kurulum kapsamı işletmenin altyapısıyla birlikte değerlendirilecek.",
      ],
      [
        "Kayıt sorumluluğunu belirleyin",
        "Hizmet modelinizin 5651 sayılı Kanun ve ilgili yönetmelik kapsamındaki durumunu değerlendirin. Erişim kayıtlarının nerede tutulacağını, kimlerin erişebileceğini ve gerektiğinde nasıl çıkarılacağını yazılı hale getirin.",
        "Bir deneme oturumunun kaydını baştan sona izlemek, ağ cihazının kayıt ürettiği yerle işletme arşivinde görünen kaydın ilişkisini anlamaya yardımcı olur. Dixora WiFi’de bu arşiv ve yetkili erişim özellikleri geliştirme aşamasındadır.",
      ],
    ],
  },
  {
    slug: "restoranlarda-servis-ve-kuver-ucreti",
    category: "Mevzuat",
    title: "Restoranlarda servis ve kuver ücretlerinde ne değişti?",
    summary:
      "30 Ocak 2026 değişikliği, yeme içme işletmelerinde zorunlu servis, masa ve kuver ücretlerini düzenliyor.",
    asset: "service",
    sourceDate: "2026-01-30",
    reviewed: "2026-12-05",
    sources: [
      [
        "Ticaret Bakanlığı · Fiyat Etiketi Yönetmeliği değişikliği duyurusu",
        "https://www.ticaret.gov.tr/haberler/ticaret-bakanligi-tarafindan-fiyat-etiketi-yonetmeliginde-degisiklik-yapildi",
      ],
    ],
    sections: [
      [
        "Zorunlu ek ücretlere ilişkin değişiklik",
        "Restoran, lokanta, kafe, pastane ve benzeri yiyecek içecek işletmeleri servis, masa, kuver veya benzeri adlarla tüketiciden zorunlu ek ödeme isteyemez.",
        "Müşterinin kendi isteğiyle bıraktığı bahşiş, Bakanlık duyurusunda gönüllülük kapsamında ele alınır.",
      ],
      [
        "Adisyon akışında kontrol edilecekler",
        "Menüde, kasa yapılandırmasında ve adisyon şablonlarında otomatik eklenen ücretleri gözden geçirin. Aynı masa senaryosunu sipariş açılışından tahsilata kadar deneyin.",
        "Birden fazla şubeniz varsa kullandığınız menü sürümlerini ve ödeme adımlarını birlikte kontrol edin. Ekiplerin müşteri sorularına aynı bilgiyi verebilmesi için değişikliği servis ve kasa personeliyle paylaşın.",
      ],
    ],
  },
  {
    slug: "web-tabanli-adisyon-sistemi-nedir",
    category: "Restoran operasyonları",
    title: "Web tabanlı adisyon sistemi nedir?",
    summary:
      "Bir siparişin masada açılmasından kasada kapanmasına kadar hangi kayıtlar oluşur?",
    asset: "pos",
    sections: [
      [
        "Adisyon masaya bağlandığında",
        "Dijital adisyon, açık bir satışın ürün, miktar ve notlarını aynı kayıtta tutar. Masaya yeni bir ürün eklendiğinde servis ekibi hangi siparişin güncelleneceğini görür.",
        "Web tabanlı bir sistemde servis, kasa ve yönetim ekranları tarayıcı üzerinden çalışabilir. Aynı işlem için hangi ekranların kullanılabildiğini ve hangi cihazların desteklendiğini ürün demosunda doğrulayın.",
      ],
      [
        "Fiş, tahsilat ve gün sonu",
        "Mutfak fişi üretim ekibine hazırlanacak kalemleri iletir. Adisyon satış kaydını, tahsilat ise ödemenin nasıl kaydedildiğini gösterir. Kurulumda bu adımların hangi cihaz veya yazılımdan gerçekleştiği açık olmalıdır.",
        "Bir masa birden çok kalem sipariş edebilir veya hesap bölünebilir. Değerlendirmede bu örnekleri çalıştırın ve satış raporuyla kasa hareketinin nasıl eşleştiğine bakın.",
      ],
      [
        "İşletmenizde nasıl deneyebilirsiniz?",
        "Yoğunluk ihtimali düşük bir zaman seçin. Bir masa açma, ürün notu ekleme, tahsilat kaydetme ve vardiya kapanışı senaryosu hazırlayın.",
        "Ardından bağlantı kesintisindeki davranışı ve yazıcı ayarlarını inceleyin. Bir sorunda hangi kaydın tutulduğunu ve kimin müdahale edeceğini ekipçe belirleyin.",
      ],
    ],
  },
  {
    slug: "restoranlarda-dijital-donusum",
    category: "İşletme rehberi",
    title: "Restoranlarda dijital dönüşüm nasıl sağlanır?",
    summary:
      "Günlük servisteki en sık tekrar eden aksaklıktan başlayarak küçük bir pilot kurun.",
    asset: "service",
    sections: [
      [
        "İlk sorunu doğru tanımlayın",
        "Bir vardiyayı gözlemleyin. Siparişler ne zaman yeniden yazılıyor, ilave ürün kime bildiriliyor ve hesap kapatırken hangi kayıt karşılaştırılıyor? Ekipten en sık yaşanan iki aksaklığı örneklemesini isteyin.",
        "Çözüm kapsamını gözlenen soruna göre seçin. Ürün notu mutfağa ulaşmıyorsa önce sipariş notu ve fiş akışını düzeltmek, yeni bir rapor ekranı hazırlamaktan daha doğrudan bir başlangıç olabilir.",
      ],
      [
        "Pilotu tek bir vardiyada yürütün",
        "Salonlardan birini ve bir vardiya ekibini seçin. Menüde en sık kullanılan ürünlerle örnek siparişler açın. İptal, masa değişikliği ve hesap isteği gibi olağan dışı ama sık karşılaşılan durumları da deneyin.",
        "Pilot boyunca sipariş düzeltme sayısını, kapanış süresini ve kime destek gerektiğini kaydedin. Sonuçları aynı gün ekiple karşılaştırın.",
      ],
      [
        "Görevleri ve devri belirleyin",
        "Kimin menü değiştireceğini, kimin kasa açacağını ve bir cihaz aksadığında ilk kontrolü kimin yapacağını yazıya dökün.",
        "Kısa bir işbaşı kaydı hazırlayın. Yeni çalışan, ilk vardiyada masa açma ve sipariş notu ekleme işlemlerini tek başına tamamlayabiliyorsa eğitim yeterli bir başlangıç sunuyor demektir.",
      ],
    ],
  },
  {
    slug: "misafir-wifi-sistemi-nedir",
    category: "Misafir bağlantısı",
    title: "Misafir Wi-Fi sistemi nedir?",
    summary:
      "Konuk bağlantısının işletme cihazlarından nasıl ayrıldığını ve giriş ekranının ne yaptığını öğrenin.",
    asset: "wifi",
    sections: [
      [
        "Misafir ağına bağlanmak",
        "Bir misafir ağı, ziyaretçilerin internete erişmesi için kullanılan ayrı bir bağlantıdır. Yayın adı konuk tarafından görülebilir. Arka plandaki ağ ayrımı, işletme cihazlarına erişimin kısıtlanmasını sağlar.",
        "Ayrı bir kablosuz ağ adı tek başına ağ izolasyonu anlamına gelmez. Cihazların birbirlerine ve işletme kaynaklarına hangi kurallarla erişebildiğini ağ altyapısında doğrulayın.",
      ],
      [
        "Giriş ekranı ve doğrulama",
        "Bir giriş portalı, kullanıcı tarayıcıda internete çıkmadan önce işletmenin bağlantı adımlarını gösterir. Kullanılan erişim yöntemi işletmenin ihtiyacına ve ağ kurulumuna göre değişir.",
        "Karşılama ekranını farklı telefonlarla deneyin. Portala ulaşamayan bir misafir için resepsiyonun uygulayabileceği kısa ve açık bir yardım adımı hazırlayın.",
      ],
      [
        "Altyapıyı yerinde ölçün",
        "Kapsama ve eşzamanlı cihaz sayısı, tesisin büyüklüğü kadar duvarlar ve kalabalık gibi koşullara da bağlıdır. Yoğun saatlerde ortak alanları ve uç noktaları ölçün.",
        "İnternet bağlantısı kesildiğinde cihazların nasıl toparlandığını ve işletmenin misafirlere hangi bilgiyi vereceğini birlikte test edin.",
      ],
    ],
  },
  {
    slug: productGuides.wifi,
    category: "Mevzuat",
    title: "5651 sayılı Kanun kapsamında işletmelerin erişim kayıtları",
    relatedProduct: "wifi",
    summary:
      "Misafir interneti sunan işletmeler için 5651 sayılı Kanun’un 7. maddesi ve erişim kayıtlarına ilişkin yönetmelik.",
    asset: "wifi",
    reviewed: "2026-12-05",
    sources: [
      [
        "Adalet Bakanlığı · 5651 sayılı Kanun, madde 7",
        "https://mevzuat.adalet.gov.tr/mevzuat/103224?query=5651",
      ],
      [
        "Resmî Gazete · İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik",
        "https://resmigazete.gov.tr/eskiler/2017/04/20170411-3.htm",
      ],
    ],
    sections: [
      [
        "Resmî metinler ve kapsam",
        "5651 sayılı Kanun’un 7. maddesi, toplu internet kullanımı sağlayanların erişim kayıtlarını tutma ve suç oluşturan içeriklere erişimi önleme konusunda yönetmelikte belirlenen tedbirleri almasını öngörür.",
        "Yönetmeliğin 4. maddesi, internet toplu kullanım sağlayıcıları için kayıtların elektronik ortamda tutulmasını ve iki yıl saklanmasını düzenler. Kamuya açık alanlarda kullanıcıyı tanımlayacak sistemler öngörür. 5. madde, ticari amaçla internet toplu kullanım sağlayıcılarının ek yükümlülüklerini düzenler.",
      ],
      [
        "Erişim kaydı kavramı",
        "Yönetmelikteki erişim kaydı tanımı, bağlantının başlangıç ve bitiş zamanı ile yerel IP ve cihaz adresi gibi ağ bilgilerini kapsar. Kullanılan bağlantı biçimine göre hedef IP ile tahsis edilen dış IP ve port bilgileri de kapsamda değerlendirilir.",
        "Kayıtların hangi cihazda üretildiğini, nerede tutulduğunu ve kimlerin kayıtlara erişebildiğini belirleyin. Uygulanacak yükümlülükleri hizmet modeliniz ve güncel mevzuat üzerinden değerlendirin.",
      ],
      [
        "Teknik planı değerlendirirken",
        "Yerel ağ ile merkezi hizmetin sorumluluk sınırlarını yazın. Bir bağlantı kaydının kaynağını ve arşive hangi aşamalardan geçerek ulaştığını ekipçe izleyin.",
        "Dixora WiFi, 5651 kapsamındaki erişim kayıtlarının yönetimini desteklemek üzere geliştirilmektedir. Ürün ve arşiv planı teknik ve hukuki doğrulamaya tabidir.",
      ],
    ],
  },
  {
    slug: "kafe-restoran-guvenli-wifi",
    category: "Misafir bağlantısı",
    title: "Kafe ve restoranlarda güvenli Wi-Fi altyapısı",
    summary:
      "Misafir interneti ile kasa, yazıcı ve personel cihazlarının kullandığı ağları planlayın.",
    asset: "wifi",
    sections: [
      [
        "Kullanım gruplarınızı belirleyin",
        "Kasa terminali, ağ yazıcısı, çalışan telefonu ve misafir cihazı aynı ihtiyaçlara sahip değildir. Hangi cihazın hangi hizmete erişmesi gerektiğini listeleyin.",
        "Erişim kuralları tasarlanırken servis ekibiyle birlikte masa, mutfak ve kasayı dolaşın. Altyapıdaki değişikliğin operasyonu kesmeden nasıl devreye alınacağını belirleyin.",
      ],
      [
        "Yönetim erişimini koruyun",
        "Ağ yönetiminde kişisel yetkiler ve güvenli kimlik doğrulama kullanın. Cihazı yöneten erişimleri düzenli olarak gözden geçirin ve ayrılan çalışanların yetkilerini kaldırın.",
        "Cihaz yazılımı güncellemelerini sakin saatlerde planlayın. Yapılandırmanın son doğrulanmış kopyasının nerede tutulduğunu ve kimin geri yükleyebildiğini kayıt altına alın.",
      ],
      [
        "Ağı servis sırasında ölçün",
        "Boş salonda yapılan hız testi yoğun servisi temsil etmeyebilir. Bağlantı sürekliliğini ve kapsama alanını doluluk arttığında da gözlemleyin.",
        "Misafir bağlantısı ile POS işlemleri aynı internet hattını kullanıyorsa yoğunluk senaryosunu test edin. Tesisin koşullarına uygun erişim ve bant genişliği paylaşımını altyapı ekibiyle belirleyin.",
      ],
    ],
  },
  {
    slug: "merkezi-yonetim-sistemleri",
    category: "İşletme rehberi",
    title: "İşletmelerde merkezi yönetim sistemlerinin avantajları",
    summary:
      "Çok şubeli işletmelerde ortak görünümün yararları ve yerel ekiplerin karar alanı.",
    asset: "service",
    sections: [
      [
        "Ortak tanımlarla başlayın",
        "Farklı şubelerin raporları ancak aynı kavramları aynı şekilde kaydettiklerinde karşılaştırılabilir. Vardiya, iptal ve gün sonu gibi olayların ne zaman gerçekleştiğini belirleyin.",
        "Herkesin görmesi gereken bilgiyi şube içinde kalması gereken bilgilerden ayırın. Rol ve yetki matrisi hazırlayın.",
      ],
      [
        "Merkez ve şube iş bölümünü kurun",
        "Merkez menü veya kategori standardını belirlerken şube, günlük ürün durumunu güncelleyebilir. Hangi değişikliğin tüm şubelere yayılacağı açıkça tanımlanmalı.",
        "Sorumlulukları ekrana göre değil, iş adımına göre yazın. Bir iptal talebinde aktaran, onaylayan ve kaydı inceleyen roller belirli olsun.",
      ],
      [
        "Raporun kaynağını test edin",
        "Bir şubenin dijital raporundan örnek bir satış seçip adisyon, tahsilat ve kapanış bilgisine kadar izleyin.",
        "Aynı kontrolü ikinci şubede tekrarlayın. Fark varsa önce kayıt kurallarını inceleyin. Böylece rapor değişikliğinin saha davranışından mı, veri farkından mı kaynaklandığı anlaşılır.",
      ],
    ],
  },
];

const turkishDate = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatArticleDate(date: string) {
  return turkishDate.format(new Date(date));
}
