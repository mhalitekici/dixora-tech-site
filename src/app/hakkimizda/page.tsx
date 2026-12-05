import { EditorialImage } from "@/components/layout/editorial-image";
import { InnerHeading, TextLink } from "@/components/layout/ui";
import {
  Faq,
  FinalCta,
  Principles,
  SecurityBand,
} from "@/components/sections/marketing";
import { pageMetadata } from "@/components/seo/metadata";
import { productPaths } from "@/config/site";

const intro =
  "Dixora, Türkiye’deki işletmelerin restoran operasyonlarını ve misafir bağlantısını yönetmesi için yazılım geliştirir.";
export const metadata = pageMetadata("Hakkımızda", intro, "/hakkimizda");

export default function AboutPage() {
  return (
    <>
      <InnerHeading
        title="Dixora hakkında"
        intro={intro}
        trail={[["Hakkımızda", "/hakkimizda"]]}
      />
      <div className="wrap about-content">
        <section className="about-row about-opening">
          <figure>
            <div className="editorial-frame">
              <EditorialImage asset="service" priority />
            </div>
            <figcaption className="figure-caption">
              Temsili iş ortamı
            </figcaption>
          </figure>
          <div>
            <h2>Günlük iş akışlarından yola çıkıyoruz</h2>
            <p>
              Restoran servisinde aynı sipariş masadan mutfağa, mutfaktan kasaya
              ilerler. Misafir internetinde ise bağlantı deneyimiyle birlikte
              ağın günlük takibi gerekir. Dixora’nın ürün geliştirme çalışmaları
              bu iki iş akışına odaklanır.
            </p>
            <p>
              Amacımız, işletme ekiplerinin sık tekrarladığı işleri kolay
              öğrenilen araçlarla düzenlemek. Ürün kapsamını, servisteki ekipten
              şube yöneticisine kadar farklı görevleri düşünerek belirliyoruz.
            </p>
          </div>
        </section>
        <section className="about-row">
          <h2>Ürünlerimiz hangi aşamada?</h2>
          <div className="about-products">
            <article>
              <h3>Dixora POS</h3>
              <p>
                Masa ve adisyon takibi, mutfak fişleri, tahsilat, raporlar ve QR
                menü içeren web uygulamamız lansmana hazırlanıyor. Servis ve
                kasa ekiplerinin görevlerini aynı sipariş üzerinde buluşturuyor.
              </p>
              <TextLink href={productPaths.pos}>
                Dixora POS’u inceleyin
              </TextLink>
            </article>
            <article>
              <h3>Dixora WiFi</h3>
              <p>
                Misafir ağı için bağlantı doğrulaması, cihaz takibi ve yetkili
                erişim kaydı arşivi geliştirme aşamasında. İşletmelere özel
                giriş ekranı ve farklı lokasyonların tek noktadan yönetimi
                planlanıyor.
              </p>
              <TextLink href={productPaths.wifi}>
                Dixora WiFi’yi inceleyin
              </TextLink>
            </article>
          </div>
        </section>
        <section className="about-row">
          <h2>Nasıl geliştiriyoruz?</h2>
          <div>
            <p>
              Bir özelliği tasarlarken işlemi kimin başlattığını, kimin
              devraldığını ve nerede takip ettiğini ele alıyoruz. Sipariş ve
              ödeme örneklerini test ortamında, misafir ağı arayüzlerini ise
              planlanan bağlantı senaryolarıyla değerlendiriyoruz.
            </p>
            <dl className="about-process">
              <div>
                <dt>İş akışını tanımlarız</dt>
                <dd>
                  Masayı açan servis çalışanını, fişi alan mutfağı ve tahsilatı
                  kaydeden kasayı ayrı görevler olarak ele alırız.
                </dd>
              </div>
              <div>
                <dt>Senaryoyu birlikte değerlendiririz</dt>
                <dd>
                  Demo ve ön talep görüşmelerinde işletmenin cihazlarını, şube
                  yapısını ve servis düzenini öğreniriz.
                </dd>
              </div>
              <div>
                <dt>Ürün aşamasını açıkça paylaşırız</dt>
                <dd>
                  POS’un test ortamındaki ekranlarını ve WiFi için tasarlanan
                  örnek arayüzleri statüleriyle birlikte gösteririz.
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="about-row">
          <h2>İşletmelerle neyi birlikte değerlendiriyoruz?</h2>
          <div className="about-process">
            <div>
              <h3>İlk kullanım alanı</h3>
              <p>
                Restoran için tek bir salon veya vardiyayı, misafir ağı için ise
                belirli bir katı ya da şubeyi örnek alırız. İhtiyaç o alanda
                netleştiğinde yaygınlaştırma kararları daha somut hale gelir.
              </p>
            </div>
            <div>
              <h3>İşi devralan ekip</h3>
              <p>
                İşlem kimin ekranında başlıyor, hangi bilginin diğer ekibe
                geçmesi gerekiyor ve işlemi kim kapatıyor? Demo veya ön talep
                görüşmesinde kullandığımız sorular bunlardır.
              </p>
            </div>
            <div>
              <h3>Kurulum ve sorumluluklar</h3>
              <p>
                Yazıcı, ağ cihazı ve kullanıcı yetkisi gibi konular ürünün
                kullanılacağı mekâna göre ele alınır. Menü fiyat listelerinin
                güncellenmesi ve erişim kayıtlarının yönetimi için işletme
                içindeki sorumlular ayrı ayrı belirlenir.
              </p>
            </div>
            <TextLink href="/cozumler">
              İşletme türlerine göre örnekleri görün
            </TextLink>
          </div>
        </section>
      </div>
      <Principles />
      <SecurityBand />
      <Faq />
      <FinalCta />
    </>
  );
}
