import { InnerHeading, TextLink } from "@/components/layout/ui";
import { FinalCta, Industries } from "@/components/sections/marketing";
import { pageMetadata } from "@/components/seo/metadata";

const intro =
  "Restoran, kafe, konaklama tesisi, yurt, ofis ve çok şubeli işletmelerin günlük ihtiyaçlarına göre Dixora ürünlerini keşfedin.";
export const metadata = pageMetadata("Sektörel çözümler", intro, "/cozumler");

export default function SolutionsPage() {
  return (
    <>
      <InnerHeading
        title="İşletmenize uygun çözümler"
        intro={intro}
        trail={[["Çözümler", "/cozumler"]]}
      />
      <Industries heading={false} />
      <section className="wrap about-row">
        <h2>İlk değerlendirmeyi hangi alanda yapalım?</h2>
        <div className="about-products">
          <article>
            <h3>Servis operasyonları</h3>
            <p>
              Tek salonla başlayıp masadan mutfağa giden bir siparişi izleyin.
              Menü seçeneği, mutfak fişi ve vardiya kapanışına bakarak öncelikli
              adımı belirleyin.
            </p>
            <TextLink href="/cozumler/restoranlar">
              Restoran servis örneği
            </TextLink>
          </article>
          <article>
            <h3>Misafir bağlantısı</h3>
            <p>
              Bir katı veya ortak alanı seçip konuğun ağa bağlandığı adımları
              gözlemleyin. Daha sonra erişim noktalarını ve işletme cihazlarının
              kullandığı ağı değerlendirin.
            </p>
            <TextLink href="/cozumler/oteller">
              Konaklama tesisi örneği
            </TextLink>
          </article>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
