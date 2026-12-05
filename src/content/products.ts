export const products = {
  pos: {
    name: "Dixora POS",
    category: "Web tabanlı adisyon ve restoran yönetimi",
    cardIntro: "Masa, sipariş, mutfak ve kasayı tarayıcıdan takip edin.",
    intro:
      "Masaları, siparişleri, mutfağa iletilen fişleri ve satış raporlarını tek bir web uygulamasından takip edin.",
    status: "Lansmana hazırlanıyor",
    screenshot: {
      src: "/products/pos-table-management.webp",
      alt: "Dixora POS test ortamında masalar ve sipariş durumları",
    },
    cta: "Demo talep edin",
    features: [
      [
        "Salon ve masa yönetimi",
        "Salonları ve masaları düzenleyin. Açık siparişleri, masadaki ürünleri ve hesap isteyen masaları servis ekranından görün.",
      ],
      [
        "Sipariş ve mutfak fişleri",
        "Ürün seçeneklerini ve müşteri notunu adisyona ekleyin. Sipariş kalemlerini hazırlayan ekibe, tanımlı mutfak yazıcısından fiş iletin.",
      ],
      [
        "Tahsilat ve vardiya devri",
        "Tahsilat ve iadeleri kaydedin. Vardiya kapanışında beklenen nakdi sayımla, kart toplamını da terminalden alınan tutarla karşılaştırın.",
      ],
      [
        "Menü ve ürün seçenekleri",
        "Ürünleri kategorilere ayırın. Boy veya ilave malzeme gibi seçenekleri ürünle ilişkilendirin ve seçim kurallarını tanımlayın.",
      ],
      [
        "Stok ve reçeteler",
        "Şube bazında stok girişlerini, fireyi ve sayım farkını kaydedin. Ürün reçetelerini malzeme kartlarıyla ilişkilendirin.",
      ],
      [
        "QR menü ve masa talepleri",
        "Yayımlanan menüyü karekodla açın. İşletme sipariş alımını açtığında, masaya özel karekoddan gönderilen talepleri ekip değerlendirebilir.",
      ],
      [
        "Satış raporları",
        "Seçilen dönemin satış, tahsilat ve iade kayıtlarını inceleyin. Ödeme yöntemi dağılımını görün ve yetkiniz varsa raporu PDF olarak indirin.",
      ],
      [
        "Çalışanlar ve şubeler",
        "Ekip görevlerini kullanıcı rolleriyle tanımlayın. Yetki verilen şubeye geçerek o şubenin iş akışını yönetin.",
      ],
    ],
  },
  wifi: {
    name: "Dixora WiFi",
    category: "Misafir Wi-Fi ve erişim kaydı yönetimi",
    cardIntro:
      "Misafir bağlantısı ve erişim kayıtları için geliştirilen çözüm.",
    intro:
      "İşletmelerin misafir ağını yönetmesi için geliştirilen Dixora WiFi, bağlantı doğrulamasını, ağ durumunu ve erişim kaydı yönetimini tek noktada buluşturmayı hedefliyor.",
    status: "Geliştirme aşamasında",
    cta: "Ön talep oluşturun",
    features: [
      [
        "Misafir giriş ekranı",
        "İşletmenin adı ve görsel kimliğiyle açılan bir giriş ekranı tasarlanıyor. SMS ile bağlantı doğrulama planlanan yöntemlerden biri.",
      ],
      [
        "Misafir ve işletme ağlarının ayrımı",
        "Misafir cihazlarının, kasa, yazıcı veya personel cihazlarının kullandığı ağdan ayrı bir ağda çalışması hedefleniyor.",
      ],
      [
        "MikroTik ağ geçidi",
        "Mevcut internet hattıyla çalışabilen uyumlu bir ağ geçidi değerlendiriliyor. Ağ geçidi ve kablosuz erişim noktalarının seçimi tesis altyapısına bağlı.",
      ],
      [
        "Bağlantı ve kapasite takibi",
        "Yetkili ekibin cihaz durumunu, bağlantı yoğunluğunu ve bant genişliği kullanımını merkezi panelden takip edebilmesi planlanıyor.",
      ],
      [
        "Erişim kaydı arşivi",
        "5651 kapsamındaki erişim kayıtlarının yönetimini desteklemek üzere geliştiriliyor. İşletme bazında ayrılmış arşiv ve yetkili indirme planlanıyor.",
      ],
      [
        "Yetkili yönetim",
        "Ağ yapılandırması ve arşiv erişimi için ayrı kullanıcı yetkileri tasarlanıyor. Uyumlu cihazlarda uzaktan yapılandırma planlanıyor.",
      ],
      [
        "Birden fazla lokasyon",
        "Şube veya tesis bazında ağ durumunun görülebildiği merkezi bir görünüm planlanıyor. Kullanıcı yetkileri ve abonelik yönetimi de bu kapsamda ele alınıyor.",
      ],
      [
        "Merkezi barındırma",
        "Merkezi altyapının Türkiye’de barındırılması planlanıyor. Kayıtların nerede tutulacağı teknik ve hukuki doğrulama kapsamında değerlendiriliyor.",
      ],
    ],
  },
} as const;

export type ProductId = keyof typeof products;
export const productIds = [
  "pos",
  "wifi",
] as const satisfies readonly ProductId[];

export const workflow = [
  {
    title: "Müşteri siparişi",
    text: "Servis ekibi siparişi masaya açar, ürünleri ve müşteri notunu kaydeder.",
    view: "Masa 12",
    rows: [
      ["Izgara köfte", "2 porsiyon"],
      ["Mevsim salatası", "1 porsiyon"],
      ["Soda", "2 adet"],
    ],
    footer: "Sipariş kalemleri",
  },
  {
    title: "Dijital adisyon",
    text: "Açık adisyon, masanın kalemlerini ve servis süresini tek yerde gösterir.",
    view: "Açık adisyon",
    rows: [
      ["Salon · Masa 12", "Açık"],
      ["Sipariş kalemleri", "5 adet"],
      ["Hesap isteği", "Bekleniyor"],
    ],
    footer: "Masa adisyonu",
  },
  {
    title: "Mutfak operasyonu",
    text: "Sipariş, tanımlı mutfak yazıcısına fiş olarak iletilir. Ürün ve müşteri notu aynı fişte yer alır.",
    view: "Mutfak fişi",
    rows: [
      ["Masa 12", "Salon"],
      ["Izgara köfte", "2 porsiyon"],
      ["Müşteri notu", "Az tuzlu"],
    ],
    footer: "Yazıcıya yönlendirildi",
  },
  {
    title: "Ödeme süreci",
    text: "Kasa ekibi tahsilatı kaydeder ve adisyonu kapatır.",
    view: "Kasa işlemi",
    rows: [
      ["Adisyon", "Masa 12"],
      ["Tahsilat", "Kaydedildi"],
      ["Masa durumu", "Boş"],
    ],
    footer: "Hesap kapandı",
  },
  {
    title: "Yönetim ve raporlama",
    text: "Yöneticiler satışları, tahsilatları ve vardiya kapanışlarını dönem bazında karşılaştırır.",
    view: "Satış özeti",
    rows: [
      ["Şube", "Merkez"],
      ["Dönem", "Bugün"],
      ["Vardiya", "Akşam"],
    ],
    footer: "Vardiya görünümü",
  },
] as const;

export const productScenarios = {
  pos: {
    title: "Dixora POS’u kim, hangi işte kullanır?",
    intro:
      "Aynı siparişin servis, mutfak ve kasadaki adımları farklıdır. Aşağıdaki örneklerde her ekibin hangi bilgiyi takip ettiğini görebilirsiniz.",
    items: [
      {
        title: "Servis ekibi",
        text: "Örnek bir akşam servisinde salon ekibi masayı seçer, ürünleri ve müşteri notunu kaydeder. Ek sipariş geldiğinde aynı adisyon üzerinden ilerler ve masanın hesap istediğini servis ekranında görür.",
      },
      {
        title: "Mutfak ve kasa",
        text: "Mutfak ekibi, ilgili yazıcıya iletilen fişten ürünleri ve notları okur. Servis tamamlandığında kasa ekibi tahsilatı kaydeder, adisyonu kapatır ve vardiya kapanışında hareketleri kontrol eder.",
      },
      {
        title: "İşletme ve şube yöneticileri",
        text: "Yönetici menüyü, ürün seçeneklerini ve stok hareketlerini ilgili işletme veya şubede inceler. Belirli bir dönemin satışlarını karşılaştırır ve çalışanların görevlerine göre erişim rollerini düzenler.",
      },
    ],
    guide: "restoranda-menu-fiyati-guncelleme",
    guideLabel: "Menü fiyatı kontrol planını okuyun",
  },
  wifi: {
    title: "Dixora WiFi için planlanan kullanım alanları",
    intro:
      "Misafir bağlantısının nerede kullanıldığı, hangi cihazların ayrı tutulacağı ve erişim kayıtlarını kimin yöneteceği kurulumun kapsamını belirler.",
    items: [
      {
        title: "Restoran ve kafeler",
        text: "Konukları işletmeye özel bir giriş ekranına yönlendiren bir misafir ağı planlanıyor. Servis tabletleri, kasa ve yazıcılar için ayrı ağ yapısı, kurulumda değerlendirilecek başlıklardan biri.",
      },
      {
        title: "Oteller ve pansiyonlar",
        text: "Odalar ile ortak alanların bağlantı yoğunluğu farklı olabilir. Lokasyon bazlı ağ görünümü, ağ geçidi durumunun izlenmesi ve bağlantı doğrulaması geliştirilen kapsamda yer alıyor.",
      },
      {
        title: "Birden fazla lokasyonu olan işletmeler",
        text: "Şube bazında ağ durumunu takip eden bir merkezi görünüm ve erişim kayıtlarını işletme bazında ayıran bir arşiv planlanıyor. Yönetim ve arşiv erişimi için yetkili kullanıcı rolleri tasarlanıyor.",
      },
    ],
    guide: "misafir-wifi-kurulum-hazirligi",
    guideLabel: "Kurulum öncesi hazırlık rehberini okuyun",
  },
} satisfies Record<
  ProductId,
  {
    title: string;
    intro: string;
    items: readonly { title: string; text: string }[];
    guide: string;
    guideLabel: string;
  }
>;
