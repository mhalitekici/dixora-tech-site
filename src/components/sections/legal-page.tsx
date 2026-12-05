import Link from "next/link";
import { InnerHeading } from "@/components/layout/ui";
import { leadMode, privacy } from "@/lib/lead-settings";
import { analyticsId } from "@/config/analytics";

export type LegalKind = "privacy" | "cookie" | "kvkk";

export const legal = {
  privacy: {
    title: "Gizlilik Politikası",
    path: "/gizlilik-politikasi",
    intro:
      "Dixora Tech kurumsal web sitesindeki ziyaret ve iletişim verilerinin nasıl ele alındığı.",
  },
  cookie: {
    title: "Çerez Politikası",
    path: "/cerez-politikasi",
    intro:
      "Dixora Tech kurumsal web sitesinde çerezler ve tarayıcı depolaması hakkında bilgi.",
  },
  kvkk: {
    title: "KVKK Aydınlatma Metni",
    path: "/kvkk-aydinlatma-metni",
    intro:
      "Dixora Tech kurumsal web sitesi üzerinden iletilen iletişim ve ön talep bilgilerinin işlenmesine ilişkin açıklamalar.",
  },
} as const;

export function LegalPage({ kind }: { kind: LegalKind }) {
  const { title, path, intro } = legal[kind];
  return (
    <>
      <InnerHeading title={title} intro={intro} trail={[[title, path]]} />
      <div className="reading">
        {kind === "cookie" ? (
          <>
            <section>
              <h2>Siteyi ziyaret ederken</h2>
              <p>
                Kurumsal sayfaları ve iletişim formunu kullanabilmek için bu
                uygulama oturum çerezi oluşturmaz. Barındırma ve erişim
                güvenliği için kullanılan altyapı, kendi teknik kontrollerini
                uygulayabilir.
              </p>
            </section>
            <section>
              <h2>Ölçüm ve tercihler</h2>
              {analyticsId ? (
                <p>
                  İzin verirseniz Google Analytics 4 ziyaret ölçümü için
                  yüklenir. Analitik tercihinizi sayfanın altındaki “Çerez
                  tercihleri” bağlantısından değiştirebilirsiniz. Tercih, bu
                  tarayıcıda yerel olarak saklanır.
                </p>
              ) : (
                <p>
                  Bu yapılandırmada ziyaret analitiği ve reklam çerezleri
                  kullanılmaz.
                </p>
              )}
            </section>
          </>
        ) : (
          <>
            {leadMode !== "resend" && (
              <p className="form-banner">
                Bu metin yayına hazırlık taslağıdır. Kurumsal form üzerinden
                gerçek talepler şu anda kabul edilmiyor.
              </p>
            )}
            {kind === "kvkk" && (
              <section>
                <h2>Veri sorumlusu</h2>
                <p>
                  {privacy.controller ||
                    "Veri sorumlusunun unvanı ve başvuru kanalı yayından önce tamamlanacaktır."}
                </p>
                {privacy.version && <p>Metin sürümü {privacy.version}</p>}
              </section>
            )}
            <section>
              <h2>İletişim formu</h2>
              <p>
                Form etkin olduğunda ad soyad, işletme adı, e-posta, varsa
                telefon, işletme türü, ilgilenilen ürün ve mesajı doğrudan
                sizden alırız. Bilgileri talebi değerlendirmek ve yanıtlamak
                için kullanırız.
              </p>
            </section>
            <section>
              <h2>Saklama ve aktarım</h2>
              <p>
                {privacy.retention ||
                  "Form kayıtlarının saklama ve silme koşulları, seçilen barındırma ve iletişim altyapısı doğrulandıktan sonra belirlenecektir."}
              </p>
              {privacy.recipients && <p>{privacy.recipients}</p>}
              {kind === "kvkk" && privacy.basis && <p>{privacy.basis}</p>}
              <p>Bu kurumsal form, misafir Wi-Fi erişim kaydı toplamaz.</p>
            </section>
            <section>
              <h2>
                {kind === "kvkk" ? "Haklarınız ve başvuru" : "Başvuru kanalı"}
              </h2>
              {kind === "kvkk" && (
                <p>
                  6698 sayılı Kanun’un 11. maddesi kapsamındaki haklarınız
                  arasında kişisel verilerinizin işlenip işlenmediğini öğrenme,
                  işlenmişse bilgi isteme ve koşulları oluştuğunda düzeltme veya
                  silme talep etme bulunur.
                </p>
              )}
              <p>
                {privacy.email ? (
                  <>
                    Başvurular için{" "}
                    <a href={`mailto:${privacy.email}`}>{privacy.email}</a>{" "}
                    adresini kullanabilirsiniz.
                  </>
                ) : (
                  "Doğrulanmış başvuru kanalı yayından önce bu sayfada yayımlanacaktır."
                )}
              </p>
            </section>
            {kind === "privacy" && (
              <Link href="/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</Link>
            )}
          </>
        )}
      </div>
    </>
  );
}
