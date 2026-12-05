import { ContactForm } from "@/components/forms/contact-form";
import { TextLink } from "@/components/layout/ui";
import { Breadcrumbs, pageMetadata } from "@/components/seo/metadata";
import { productPaths } from "@/config/site";
import { leadMode } from "@/lib/lead-settings";

const intro =
  "Dixora POS için demo talebinizi, Dixora WiFi için ön talebinizi veya iş birliği önerinizi paylaşın.";
export const metadata = pageMetadata(
  "İletişim ve ön talep",
  intro,
  "/iletisim",
);

type Props = { searchParams: Promise<{ urun?: string | string[] }> };

const contactContent = {
  pos: {
    title: "Dixora POS demo talebi",
    intro:
      "İşletmenizdeki bir servis akışını paylaşın. Demo kapsamını masadan mutfağa, kasadan gün sonu raporuna kadar görmek istediğiniz adımlara göre konuşalım.",
    points: [
      "İşletme türü, salon veya şube sayısı",
      "Servis tabletleri, kasa ve mutfak yazıcısı gibi mevcut cihazlar",
      "Demoda görmek istediğiniz bir işlem",
    ],
  },
  wifi: {
    title: "Dixora WiFi ön talebi",
    intro:
      "Geliştirme aşamasındaki Dixora WiFi için tesisinizin bağlantı ihtiyacını paylaşın. Ön değerlendirmede kullanım alanı, cihazlar ve kayıt yönetimi ele alınır.",
    points: [
      "Kat, oda veya şube sayısı ve misafir alanları",
      "Biliniyorsa mevcut ağ geçidi ve kablosuz erişim noktası modelleri",
      "Kapsama, doğrulama veya erişim kaydıyla ilgili önceliğiniz",
    ],
  },
  general: {
    title: "İşletmenizi konuşalım",
    intro,
    points: [
      "İşletmenizin türü ve iletişim amacınız",
      "İyileştirmek istediğiniz günlük iş veya bağlantı süreci",
      "Kullandığınız sistemler veya görüşmede ele almak istediğiniz konular",
    ],
  },
} as const;

export default async function ContactPage({ searchParams }: Props) {
  const { urun } = await searchParams;
  const product = urun === "pos" || urun === "wifi" ? urun : undefined;
  const content = contactContent[product ?? "general"];

  return (
    <div className="wrap contact-intro">
      <Breadcrumbs trail={[["İletişim", "/iletisim"]]} />
      <div className="section contact-grid">
        <section>
          <h1>{content.title}</h1>
          <p className="lede">{content.intro}</p>
          <div className="contact-prep">
            <h2>Talebinizde neleri paylaşabilirsiniz?</h2>
            <ul>
              {content.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p>
              Formda cihaz parolası, müşteri kaydı veya ödeme bilgisi
              paylaşmayın.
            </p>
          </div>
        </section>
        <ContactForm product={product} mode={leadMode} />
      </div>
      <section className="about-row contact-followup">
        <h2>Görüşmede ele alabileceğimiz konular</h2>
        <div className="about-products">
          <article>
            <h3>POS demosu</h3>
            <p>
              Örnek bir sipariş, ürün seçeneği ve mutfak fişiyle servis ekranını
              inceleyebilirsiniz. Vardiya veya şube raporları öncelikliyse
              bunları talebinize ekleyin.
            </p>
            <TextLink href={productPaths.pos + "#hazirlik"}>
              POS demo hazırlığı
            </TextLink>
          </article>
          <article>
            <h3>WiFi ön değerlendirmesi</h3>
            <p>
              Yerleşim, misafir cihazlarının yoğunluğu ve işletme ağından ayrım
              konuşulur. Geliştirme aşamasındaki özellikler ve mevcut donanım
              uyumu ayrı değerlendirilir.
            </p>
            <TextLink href={productPaths.wifi + "#hazirlik"}>
              WiFi kurulum hazırlığı
            </TextLink>
          </article>
        </div>
      </section>
    </div>
  );
}
