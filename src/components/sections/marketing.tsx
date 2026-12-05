import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Coffee,
  GitBranch,
  GraduationCap,
  Hotel,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { ProductScene } from "@/components/sections/product-scene";
import { ButtonLink, FaqList, TextLink } from "@/components/layout/ui";
import { EditorialImage } from "@/components/layout/editorial-image";
import { contactLinks, productPaths } from "@/config/site";
import { faq, principles, security } from "@/content/company";
import { productIds, products } from "@/content/products";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">Servis ve misafir ağı için teknoloji.</h1>
          <p>
            Restoranların masa ve sipariş akışını düzenleyen adisyon yazılımı ve
            işletmelere özel misafir Wi-Fi çözümleri geliştiriyoruz.
          </p>
          <div className="hero-actions">
            <ButtonLink href="#urun">Ürünleri keşfedin</ButtonLink>
            <TextLink href="/hakkimizda">Dixora’yı tanıyın</TextLink>
          </div>
        </div>
        <ProductScene />
      </div>
    </section>
  );
}

export function ProductShowcase({ heading = true }: { heading?: boolean }) {
  const ProductHeading = heading ? "h3" : "h2";
  return (
    <section
      className={`product-showcase${heading ? "" : " showcase-inner"}`}
      id="urun"
      aria-label="Dixora ürünleri"
    >
      <div className="wrap">
        {heading && (
          <div className="home-section-heading">
            <h2>Ürünler</h2>
            <p>Adisyon yönetimi ve misafir bağlantısı için iki ayrı çözüm.</p>
          </div>
        )}
        <div className="product-grid">
          {productIds.map((id) => {
            const item = products[id];
            return (
              <article
                className={"product-card product-card-" + id}
                key={id}
                data-reveal
              >
                <Link
                  href={productPaths[id]}
                  className="product-preview"
                  aria-label={
                    id === "pos"
                      ? "Dixora POS’u inceleyin"
                      : "Dixora WiFi’yi inceleyin"
                  }
                  prefetch={false}
                >
                  <div className="product-card-copy">
                    <div>
                      <span className="status">{item.status}</span>
                      <ProductHeading>{item.name}</ProductHeading>
                      <p>{item.cardIntro}</p>
                    </div>
                    <span className="product-card-arrow" aria-hidden="true">
                      <ArrowUpRight size={22} />
                    </span>
                  </div>
                  <figure>
                    <div className="product-image editorial-frame">
                      <EditorialImage
                        asset={id}
                        sizes="(max-width: 680px) 91vw, (max-width: 1300px) 44vw, 580px"
                        decorative
                      />
                    </div>
                    <figcaption className="figure-caption">
                      Temsili görsel
                    </figcaption>
                  </figure>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const sectors = [
  [
    "Restoranlar",
    "Masa, sipariş ve kasa arasındaki iş akışını düzenleyin.",
    "/cozumler/restoranlar",
    Utensils,
    "Dixora POS",
  ],
  [
    "Kafeler",
    "Menü seçeneklerini ve hızlı servis siparişlerini takip edin.",
    "/cozumler/kafeler",
    Coffee,
    "Dixora POS",
  ],
  [
    "Oteller ve pansiyonlar",
    "Odalar ve ortak alanlarda misafir bağlantısını planlayın.",
    "/cozumler/oteller",
    Hotel,
    "Dixora WiFi",
  ],
  [
    "Öğrenci yurtları",
    "Ortak alanlarda erişim ve kapasite ihtiyacını değerlendirin.",
    "/cozumler/isletmeler#yurtlar",
    GraduationCap,
    "Dixora WiFi",
  ],
  [
    "Ofisler",
    "Ziyaretçi bağlantısını işletme cihazlarından ayırın.",
    "/cozumler/isletmeler#ofisler",
    Building2,
    "Dixora WiFi",
  ],
  [
    "Çok şubeli işletmeler",
    "Şube operasyonlarına ve ağ durumuna merkezden bakın.",
    "/cozumler/isletmeler#subeler",
    GitBranch,
    "Dixora POS · Dixora WiFi",
  ],
] as const;

export function Industries({ heading = true }: { heading?: boolean }) {
  return (
    <section
      className={`section industries${heading ? "" : " industries-inner"}`}
      aria-label="Sektörel çözümler"
    >
      <div className="wrap industries-grid">
        {heading && (
          <div>
            <p className="section-label">Sektörel çözümler</p>
            <h2>Her işletmenin çalışma biçimi farklı.</h2>
            <p className="lede">
              Yoğun bir servisle misafir ağı aynı altyapıya ihtiyaç duymaz.
              İşletmenize uyan kullanım alanını bulun.
            </p>
            <TextLink href="/cozumler">Tüm çözümleri görün</TextLink>
          </div>
        )}
        <ul className="sector-list">
          {sectors.map(([title, detail, href, Icon, product]) => (
            <li key={title}>
              <Link prefetch={false} href={href}>
                <span className="sector-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{detail}</small>
                </span>
                <span className="sector-product">{product}</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Principles() {
  return (
    <section className="section principles">
      <div className="wrap">
        <h2>Ürün geliştirirken önceliklerimiz</h2>
        <dl className="principle-grid">
          {principles.map(([title, desc]) => (
            <div data-reveal key={title}>
              <dt>{title}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function SecurityBand() {
  return (
    <section className="section security-band">
      <div className="wrap security-grid">
        <div className="security-art" aria-hidden="true">
          <svg viewBox="0 0 360 260">
            <defs>
              <linearGradient id="security-gradient">
                <stop stopColor="#ff6b2c" />
                <stop offset="1" stopColor="#ac542d" />
              </linearGradient>
            </defs>
            <g fill="none" stroke="url(#security-gradient)">
              <path
                d="M180 14 330 87 330 171 180 247 30 171 30 87Z"
                opacity=".52"
              />
              <path
                d="M180 33 310 96 310 160 180 226 50 160 50 96Z"
                opacity=".7"
              />
              <path d="M180 54 290 108 290 151 180 204 70 151 70 108Z" />
              <path
                d="M30 87 180 162 330 87M180 162V247M50 160 180 96 310 160M180 33V96"
                opacity=".35"
              />
            </g>
            <g fill="#ff6b2c">
              <circle cx="30" cy="87" r="3" />
              <circle cx="330" cy="171" r="3" />
              <circle cx="180" cy="247" r="3" />
              <circle cx="180" cy="14" r="3" />
            </g>
          </svg>
          <ShieldCheck size={49} />
        </div>
        <div>
          <h2>Güvenliği tasarımın başında ele alıyoruz.</h2>
          <dl>
            {security.map(([title, desc]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section faq" id="fiyatlandirma">
      <div className="wrap faq-grid">
        <div>
          <h2>Sık sorulan sorular</h2>
          <p>Ürünler, hazırlık süreci ve ön talepler.</p>
        </div>
        <FaqList questions={faq} />
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="section final-cta" id="kayit">
      <div className="wrap">
        <div className="final-cta-panel">
          <h2>İşletmeniz için görüşelim.</h2>
          <div className="button-row">
            <ButtonLink href={contactLinks.pos}>Demo talep edin</ButtonLink>
            <ButtonLink href={contactLinks.wifi} secondary>
              Ön talep oluşturun
            </ButtonLink>
            <ButtonLink href={contactLinks.general} secondary>
              Bize ulaşın
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
