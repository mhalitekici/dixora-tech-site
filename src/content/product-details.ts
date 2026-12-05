import type { ProductId } from "@/content/products";

type ProductDetails = {
  featureIntro: string;
  preparation: {
    title: string;
    intro: string;
    steps: readonly (readonly [string, string])[];
  };
  regulation: {
    title: string;
    paragraphs: readonly string[];
  };
  questions: readonly (readonly [string, string])[];
  resources: readonly string[];
  nextStep: string;
};

export const productDetails = {
  pos: {
    featureIntro:
      "Dixora POS’un servis, kasa ve yönetim ekranları aynı işletme akışına hizmet eder. Her rol, yetkili olduğu işlemleri ve şubenin kayıtlarını görür.",
    preparation: {
      title: "Dixora POS demosuna nasıl hazırlanılır?",
      intro:
        "Kendi servis düzeninizden bir örnek, hangi ekranların ve ayarların öncelikli olduğunu belirlemeye yardımcı olur.",
      steps: [
        [
          "Günlük bir işlemi seçin",
          "Açık adisyona ek sipariş girme, ürüne müşteri notu ekleme veya hesap kapanışını izleme gibi işletmenizde sık geçen bir işlemi birlikte ele alın.",
        ],
        [
          "Ekip ve cihazları tarif edin",
          "Masaları kimin açtığını, hangi fişin hangi mutfak bölümüne gittiğini ve kasayı kimin kapattığını belirtin. Cihaz ve yazıcı tiplerini hazır bulundurun.",
        ],
        [
          "Rapor ve menü ihtiyaçlarını belirleyin",
          "Hangi tarih aralığı ve ödeme özetine baktığınızı, şube menülerinin nasıl değiştiğini ve QR menüyü kimin yayımladığını paylaşın.",
        ],
      ],
    },
    regulation: {
      title: "QR menü ve fiyat listesi",
      paragraphs: [
        "Dixora POS’ta yayımlanan menü masadaki karekoddan açılabilir. İşletme QR sipariş alımını açarsa masaya özel koddan gönderilen talepler ekip tarafından onaylanabilir veya reddedilebilir.",
        "Fiyat Etiketi Yönetmeliği kapsamında işletmelerin giriş ve masa düzeyindeki fiyat sunumu yükümlülükleri sürer. Karekod, masada fiyat listesine erişim yollarından biridir. Ticaret Bakanlığı ayrıca basılı fiyat listesi bulundurulması gerektiğini belirtir.",
        "Yayımladığınız menüde fiyat değiştiğinde, girişteki listeyi, masada sunulan basılı nüshayı ve kasada görünen tutarı aynı servis öncesinde kontrol edin.",
      ],
    },
    questions: [
      [
        "Mutfak fişinin doğru yazıcıya gitmesi için ne gerekir?",
        "Mutfaktaki hazırlık noktalarının ve yazıcıların tanımlanması gerekir. Demo sırasında kullandığınız yazıcı modeli ve bağlantı biçimiyle birlikte örnek bir fiş akışı üzerinden geçilebilir.",
      ],
      [
        "Vardiya kapanışında hangi bilgiler görünür?",
        "Açılış tutarı, nakit satış ve iadeler üzerinden beklenen nakit görünür. İşletme ekibi saydığı nakdi ve kart terminali kapanış toplamını sisteme girip farkları inceleyebilir.",
      ],
      [
        "Bir ürünün reçetesi ile stok kartı arasındaki fark nedir?",
        "Stok kartı tek bir malzemeyi ve onun hareketlerini izlemek için kullanılır. Reçete, bir menü ürününün hazırlanmasında kullanılan stok kartlarını ve miktarlarını bir araya getirir.",
      ],
      [
        "Dixora POS’ta tahsilat kaydı neyi ifade eder?",
        "Tahsilat kaydı, adisyona alınan ödeme tutarının ve yönteminin işlenmesidir. Mevcut ödeme terminaliniz, yazıcı ve mali cihaz kullanımınız demo görüşmesinde ayrı ayrı ele alınır.",
      ],
      [
        "Yetkili çalışan diğer şubeye geçebilir mi?",
        "Birden fazla şubeye yetki verilen kullanıcı şube seçebilir. Yönetim ekranları, işlemleri ve raporları seçilen şube kapsamında gösterir.",
      ],
    ],
    resources: [
      "restoranda-vardiya-kapanisi",
      "restoranda-stok-ve-recete",
      "restoranda-menu-fiyati-guncelleme",
    ],
    nextStep:
      "Demo talebinizde servis biçiminizi, şube sayınızı ve görmek istediğiniz bir işlemi paylaşabilirsiniz.",
  },
  wifi: {
    featureIntro:
      "Dixora WiFi planı üç aşamayı kapsıyor. Misafir cihazı ağa katılır, yetkili işletme ekibi bağlantıyı izler ve erişim kayıtları belirlenen süreçle yönetilir.",
    preparation: {
      title: "Misafir Wi-Fi kurulumu için neleri değerlendirelim?",
      intro:
        "Ön talepte mekânın bağlantı koşullarını öğrenmek, kapsama ve kayıt ihtiyaçlarını ayrı ayrı değerlendirmeye yardımcı olur.",
      steps: [
        [
          "Bağlantı alanlarını belirleyin",
          "Katları, salonları, odaları ve dış mekânları listeleyin. Kapsamanın yetersiz kaldığı alanları ve aynı anda çok sayıda cihazın bağlandığı saatleri not edin.",
        ],
        [
          "Mevcut ağı tarif edin",
          "İnternet hattınızı, biliniyorsa mevcut ağ geçidi ve erişim noktası modellerini, kasa veya yazıcıların kullandığı ağı genel hatlarıyla paylaşın.",
        ],
        [
          "Erişim ve sorumluluğu planlayın",
          "Misafirin hangi giriş adımlarından geçeceğini, lokasyonları kimin izleyeceğini ve erişim kayıtlarını yönetmekle kimin görevlendirileceğini belirleyin.",
        ],
      ],
    },
    regulation: {
      title: "5651 sayılı Kanun ve misafir interneti",
      paragraphs: [
        "5651 sayılı Kanun’un 7. maddesi, internet toplu kullanım sağlayıcılarının erişim kayıtları ve içerik filtreleme konusunda yönetmelikte belirlenen tedbirleri almasını düzenler. Uygulanacak yükümlülükler işletmenin sunduğu hizmete ve rolüne göre değerlendirilir.",
        "İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik’in 4. maddesi erişim kayıtlarının elektronik ortamda tutulmasını ve iki yıl saklanmasını öngörür. 5. madde, ticari amaçla internet toplu kullanım sağlayıcılarının ek yükümlülüklerini düzenler.",
        "Dixora WiFi, erişim kayıtlarının yönetimini desteklemek üzere geliştiriliyor. Kayıt toplama, saklama ve yetkili erişim süreçleri teknik ve hukuki değerlendirmeye tabidir.",
      ],
    },
    questions: [
      [
        "Mevcut internet hattı ve kablosuz cihazlar kullanılabilir mi?",
        "Ürün mevcut bir internet bağlantısıyla çalışacak şekilde planlanıyor. Uyumlu MikroTik ağ geçidi ve erişim noktalarının yeniden kullanımı, cihaz modelleri ve tesisin ağ yapısı üzerinden değerlendirilecek.",
      ],
      [
        "Misafir ile işletme cihazlarının ağı nasıl ayrılır?",
        "Plan, misafir cihazlarının bağımsız bir ağ üzerinden internete çıkmasıdır. Kasa, yazıcı ve personel cihazlarına ait trafik, işletme ağı içinde ayrı tutulacak şekilde değerlendirilir.",
      ],
      [
        "Misafir telefonuna SMS gönderilmesi kesin mi?",
        "SMS doğrulama bir geliştirme planıdır. Doğrulama biçimi, kullanılacak altyapı ve kişisel veri işleme koşulları kurulum kapsamında değerlendirilir.",
      ],
      [
        "İşletme sorumlusu erişim kayıtlarını indirebilecek mi?",
        "İşletme bazında ayrılmış arşivde yetkili kullanıcıların kayıtları görüntülemesi ve indirmesi planlanıyor. Yetki sınırları, çıktı biçimi ve saklama koşulları ürün doğrulamasının parçasıdır.",
      ],
      [
        "Birden fazla tesis ayrı ayrı izlenebilir mi?",
        "Lokasyon bazında ağ durumunu takip eden merkezi bir görünüm tasarlanıyor. Hangi çalışanların hangi tesislere erişeceği kurulum değerlendirmesindeki kararlardan biridir.",
      ],
    ],
    resources: [
      "misafir-wifi-kurulum-hazirligi",
      "misafir-wifi-ag-bilesenleri",
      "5651-erisim-kayitlari",
    ],
    nextStep:
      "Ön talebinizde tesis türünü, lokasyon sayısını ve mevcut misafir ağıyla ilgili önceliğinizi paylaşabilirsiniz.",
  },
} satisfies Record<ProductId, ProductDetails>;
