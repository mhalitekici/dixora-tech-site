export const industries = [
  {
    slug: "restoranlar",
    title: "Restoranlar",
    icon: "utensils",
    product: "pos",
    intro:
      "Yoğun serviste masaların, siparişlerin ve kasanın ortak bir kayda ihtiyacı var.",
    readiness: {
      title: "Bir akşam servisini baştan sona değerlendirin",
      intro:
        "Örnek bir masanın siparişini açıp mutfak fişini, ek siparişi ve ödemeyi aynı akışta ele alın. Bu örnek, salon, mutfak ve kasanın hangi bilgiyi ne zaman paylaşacağını görünür kılar.",
      checks: [
        "Bir ürün ve bir müşteri notunun doğru hazırlık noktasına iletilmesini kontrol edin.",
        "Hesap isteğinin servis ekranında nasıl göründüğünü ve masanın kapanışını izleyin.",
        "Vardiya sonunda nakit, kart ve açık hesapları kimin karşılaştıracağını belirleyin.",
      ],
      guide: [
        "restoranda-vardiya-kapanisi",
        "Vardiya kapanış rehberini okuyun",
      ],
    },
    details: [
      [
        "Servis akışı",
        "Garsonun açtığı sipariş masaya bağlandığında ekip, hangi masanın sipariş verdiğini veya hesap istediğini güncel durumdan görebilir.",
      ],
      [
        "Mutfak ve kasa",
        "Ürünlerin ilgili yazıcıya yönlendirilmesi, mutfak ekibinin sipariş notlarına erişmesini sağlar. Kasa, gün sonu kontrolünü vardiya ve tahsilat kayıtlarıyla yapabilir.",
      ],
      [
        "Başlangıç noktası",
        "Pilot kurulumda bir salonu seçin. Yoğun bir servise geçmeden önce ürün gruplarınızı, not akışını ve masa kapanışlarını örnek siparişlerle deneyin.",
      ],
    ],
  },
  {
    slug: "kafeler",
    title: "Kafeler",
    icon: "coffee",
    product: "pos",
    intro:
      "Sık değişen menü, ürün seçenekleri ve kasa işlemleri aynı gün içinde defalarca güncellenir.",
    readiness: {
      title: "Bir ürünün menüden kasaya yolunu izleyin",
      intro:
        "Örnek bir içeceği farklı boy ve süt seçenekleriyle ele alın. Servis akışında seçeneğin, fiyatın ve müşteri notunun aynı siparişte nasıl göründüğüne bakın.",
      checks: [
        "Sık kullanılan ürün seçenekleri, ek ücretli seçenekler ve müşteri notlarını örnekleyin.",
        "Bir fiyat değiştiğinde basılı menü, yayımlanan QR menü ve kasa fiyatını karşılaştırın.",
        "Kullanılan malzemeleri bir stok kartı ve ürün reçetesi üzerinden tanımlayın.",
      ],
      guide: ["restoranda-stok-ve-recete", "Stok ve reçete rehberini okuyun"],
    },
    details: [
      [
        "Ürün seçenekleri",
        "Boy, süt veya ek malzeme gibi seçenekleri ürün kartıyla ilişkilendirin. Servis ekibi, her siparişte aynı bilgiyi görür.",
      ],
      [
        "Masa ve kasa",
        "Adisyonları hangi masada başladığıyla takip edin. Vardiya değişiminde açık hesapları ve tahsilat kayıtlarını ekipçe kontrol edin.",
      ],
      [
        "Menüye erişim",
        "QR menüyle misafirlerin yayımlanan ürünlere ulaşmasını sağlayın. Menü güncellemelerini uygulamadan yayımlayacak bir rol belirleyin.",
      ],
    ],
  },
  {
    slug: "oteller",
    title: "Oteller ve pansiyonlar",
    icon: "hotel",
    product: "wifi",
    intro:
      "Resepsiyon, odalar ve ortak alanlarda misafirlerin ağa tutarlı biçimde erişmesi gerekir.",
    readiness: {
      title: "Misafir bağlantısını resepsiyondan odaya değerlendirin",
      intro:
        "Örnek bir giriş senaryosunda konuk ağı resepsiyonda görür, oda katında tekrar kullanır ve yoğun saatlerde ortak alana geçer. Her noktada ağ, giriş ekranı ve internet erişimini ayrı ayrı gözlemleyin.",
      checks: [
        "Kapsama ihtiyacı olan kat, oda ve ortak alanları planda işaretleyin.",
        "Resepsiyon, kasa ve tesis cihazlarının kullandığı ağı misafir ağından ayrı düşünün.",
        "Giriş koşullarını kimin belirleyeceğini ve bağlantı sorunlarını kimin takip edeceğini not edin.",
      ],
      guide: [
        "otel-misafir-wifi-kapsama",
        "Otel Wi-Fi kapsama rehberini okuyun",
      ],
    },
    details: [
      [
        "Karşılama deneyimi",
        "Tesisin adını taşıyan giriş ekranı ve doğrulama akışı Dixora WiFi planında yer alıyor.",
      ],
      [
        "Ağ ayrımı",
        "Misafir ağı, resepsiyon ve işletme cihazlarının kullandığı ağdan ayrı planlanmalı. Pilot çalışmada kapsama ve bağlantı sürekliliği ölçülmeli.",
      ],
      [
        "Lokasyon görünümü",
        "Birden fazla tesis veya modem noktası için merkezi durum takibi planlanıyor. Kullanılacak ağ geçidi tesis altyapısına göre belirlenir.",
      ],
    ],
  },
  {
    slug: "isletmeler",
    title: "Yurtlar, ofisler ve çok şubeli işletmeler",
    icon: "building",
    product: "wifi",
    intro:
      "Ortak ağ kullanan alanlarda kullanıcı grupları ve lokasyonlara göre farklı erişim ihtiyaçları ortaya çıkar.",
    readiness: {
      title: "Kullanıcı gruplarını ve lokasyonları ayrı ele alın",
      intro:
        "Yurt, ofis ve çok şubeli işletmelerde her lokasyonun cihazları ve yoğun saatleri farklı olabilir. Önce hangi alan ve kullanıcı grubunun öncelikli olduğunu belirleyin.",
      checks: [
        "Bir lokasyondaki misafir, ziyaretçi veya öğrenci bağlantısının yoğun saatlerini not edin.",
        "Her lokasyonda cihaz durumunu ve varsa erişim kayıtlarını takip edecek yetkili rolleri belirleyin.",
        "Pilot alanın sonucu ile diğer lokasyonların kurulum ihtiyacını ayrı ayrı değerlendirin.",
      ],
      guide: [
        "misafir-wifi-kurulum-hazirligi",
        "Misafir Wi-Fi hazırlık rehberini okuyun",
      ],
    },
    details: [
      [
        "Öğrenci yurtları",
        "Ortak internet altyapısında kapsama, eşzamanlı cihaz sayısı ve makul bant genişliği paylaşımı önem taşır.",
      ],
      [
        "Ofisler",
        "Ziyaretçi ağlarını kurumsal kaynaklardan ayrı tutun. Resepsiyon ekibinin uygulayabileceği sade bir erişim süreci tasarlayın.",
      ],
      [
        "Çok şubeli işletmeler",
        "Şube bazında ağ durumunu izleme Dixora WiFi yol haritasındadır. POS tarafında yetkili kullanıcıların şube bazında operasyonları takip etmesi desteklenir.",
      ],
    ],
  },
] as const;

export const onboarding = [
  [
    "İşletmenizi tanıyalım.",
    "Ekibinizi, günlük iş akışınızı ve mevcut altyapınızı birlikte inceleyelim.",
  ],
  [
    "İhtiyaçlarınıza uygun çözümü belirleyelim.",
    "Ürünü, kapsamı ve işletmeniz için uygun başlangıç noktasını seçelim.",
  ],
  [
    "Kurulum ve yapılandırmayı gerçekleştirelim.",
    "Cihazları ve kullanıcı rollerini hazırlayıp örnek akışları birlikte deneyelim.",
  ],
  [
    "Sisteminizi birlikte geliştirelim.",
    "Ekibinizin geri bildirimleriyle günlük kullanımı gözden geçirelim.",
  ],
] as const;

export const principles = [
  [
    "Merkezi yönetim",
    "Ekiplerin aynı operasyon kaydından çalışmasını hedefliyoruz.",
  ],
  [
    "Modern web teknolojileri",
    "Yazılıma tarayıcıdan erişimi ve sürdürülebilir güncellemeleri önemsiyoruz.",
  ],
  [
    "Sade kullanıcı deneyimi",
    "Günlük işleri birkaç anlaşılır adımla tamamlanabilecek şekilde tasarlıyoruz.",
  ],
  [
    "Güvenlik odaklı geliştirme",
    "Kimin hangi bilgiye erişebildiğini tasarımın başında ele alıyoruz.",
  ],
  [
    "Ölçeklenebilir altyapı",
    "İşletmenin lokasyonları ve ekipleri büyüdüğünde yönetim biçimini göz önünde bulunduruyoruz.",
  ],
  [
    "İşletmeye uygun kurulum",
    "Rol, cihaz ve çalışma düzeni kararlarını işletmenin ihtiyaçlarına göre değerlendiriyoruz.",
  ],
] as const;

export const security = [
  ["Güvenli iletişim", "HTTPS ve güvenli bağlantı yapılandırması."],
  ["Rol bazlı erişim", "POS'ta çalışan rollerine dayalı yetkilendirme."],
  ["Veri ayrımı", "İşletme verileri için ayrılmış erişim sınırları."],
  [
    "İzleme ve yedekleme",
    "Ürün altyapısı için doğrulanacak izleme, erişim ve geri yükleme süreçleri.",
  ],
] as const;

export const faq = [
  [
    "Dixora POS nedir?",
    "Restoran ve kafelerin masa, sipariş, adisyon, kasa ve rapor süreçlerini tarayıcıdan yönetmesi için geliştirilmiş yazılımdır. Ürün lansmana hazırlanıyor.",
  ],
  [
    "Dixora WiFi nedir?",
    "Misafir ağı, kullanıcı doğrulama ve erişim kaydı yönetimini merkezi bir panelde buluşturmak üzere geliştirilen bir üründür.",
  ],
  [
    "Dixora POS hangi cihazlarda çalışır?",
    "POS web tabanlıdır. Servis ve yönetim ekranlarına güncel bir tarayıcıyla masaüstü, tablet veya telefondan erişilir. Yazıcı ve çevre birimi kurulumu ayrıca değerlendirilir.",
  ],
  [
    "Dixora WiFi için hangi donanımlar gerekir?",
    "Mevcut internet bağlantısına ek olarak uyumlu bir MikroTik ağ geçidi planlanıyor. Erişim noktaları ve cihaz modeli tesisin büyüklüğüne ve mevcut altyapısına göre değerlendirilir.",
  ],
  [
    "5651 loglama ne anlama gelir?",
    "Buradaki kullanım, ilgili işletmenin misafir internetine ilişkin erişim kayıtlarını yönetmesini ifade eder. Yükümlülükler işletmenin rolüne ve güncel mevzuata göre değerlendirilir.",
  ],
  [
    "İşletmeler kendi kayıtlarına erişebilecek mi?",
    "Dixora WiFi için işletme bazında ayrılmış arşiv ve yetkili kullanıcıların kayıt indirmesi planlanıyor.",
  ],
  [
    "Dixora ürünleri ne zaman kullanıma sunulacak?",
    "Dixora POS lansmana hazırlanıyor. Dixora WiFi geliştirme aşamasında. Kesin kullanım tarihleri açıklanmadı.",
  ],
  [
    "Demo veya ön talep nasıl oluşturulur?",
    "İletişim formunda ilgilendiğiniz ürünü seçebilirsiniz. POS için demo, WiFi için ön talep başlığıyla ilerleyebilirsiniz.",
  ],
] as const;
