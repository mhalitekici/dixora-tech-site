import { InnerHeading, TextLink } from "@/components/layout/ui";
import { FinalCta, ProductShowcase } from "@/components/sections/marketing";
import { pageMetadata } from "@/components/seo/metadata";
import { productPaths } from "@/config/site";

const intro =
  "Dixora POS, restoran ve kafe operasyonları için geliştirildi. Dixora WiFi, misafir ağı ve erişim kaydı yönetimi için geliştirme aşamasında.";
export const metadata = pageMetadata("Ürünler", intro, "/urunler");

export default function ProductsPage() {
  return (
    <>
      <InnerHeading
        title="Dixora ürünleri"
        intro={intro}
        trail={[["Ürünler", "/urunler"]]}
      />
      <ProductShowcase heading={false} />
      <section className="wrap about-row">
        <h2>İşletmenizin hangi işini ele almak istiyorsunuz?</h2>
        <div className="about-products">
          <article>
            <h3>Restoran servisi ve kasa</h3>
            <p>
              Masa açılışı, mutfak fişi, vardiya kapanışı, ürün ve stok takibi
              gibi adımlar için POS’u inceleyin. Demo görüşmesinde kullandığınız
              cihazları ve örnek bir servis akışını paylaşabilirsiniz.
            </p>
            <TextLink href={productPaths.pos + "#hazirlik"}>
              POS demosuna hazırlık
            </TextLink>
          </article>
          <article>
            <h3>Misafir interneti ve ağ yönetimi</h3>
            <p>
              Misafir ağı, tesisin giriş ekranı ve erişim kayıtlarının yönetimi
              için WiFi planını inceleyin. Ön talepte kapsama alanlarını ve
              mevcut altyapınızı belirtmeniz değerlendirmeye yardımcı olur.
            </p>
            <TextLink href={productPaths.wifi + "#hazirlik"}>
              WiFi kurulumuna hazırlık
            </TextLink>
          </article>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
