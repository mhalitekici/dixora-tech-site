import Image from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink, FaqList, TextLink } from "@/components/layout/ui";
import { EditorialImage } from "@/components/layout/editorial-image";
import { Reveal } from "@/components/motion/reveal";
import { PosStory } from "@/components/products/pos-story";
import { WifiStory } from "@/components/products/wifi-story";
import { Breadcrumbs, JsonLd, pageMetadata } from "@/components/seo/metadata";
import {
  absoluteUrl,
  contactLinks,
  destinations,
  productPaths,
  site,
} from "@/config/site";
import { editorialImageUrl } from "@/config/editorial-images";
import { articles, productGuides } from "@/content/articles";
import { productDetails } from "@/content/product-details";
import {
  productIds,
  products,
  productScenarios,
  type ProductId,
} from "@/content/products";

type Props = { params: Promise<{ product: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  productIds.map((product) => ({ product }));

async function getProduct(params: Props["params"]): Promise<ProductId> {
  const { product } = await params;
  if (product === "pos" || product === "wifi") return product;
  notFound();
}

export async function generateMetadata({ params }: Props) {
  const id = await getProduct(params);
  const item = products[id];
  return pageMetadata(
    `${item.name} · ${item.category}`,
    item.intro,
    productPaths[id],
  );
}

export default async function ProductPage({ params }: Props) {
  const id = await getProduct(params);
  const item = products[id];
  const path = productPaths[id];
  const scenarios = productScenarios[id];
  const details = productDetails[id];
  const furtherReading = articles.filter(({ slug }) =>
    details.resources.some((resource) => resource === slug),
  );
  return (
    <>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": id === "pos" ? "SoftwareApplication" : "Product",
          name: item.name,
          description: item.intro,
          url: absoluteUrl(path),
          image: absoluteUrl(editorialImageUrl(id)),
          ...(id === "pos"
            ? {
                applicationCategory: "BusinessApplication",
                operatingSystem: "Web",
                publisher: {
                  "@id": absoluteUrl("/#organizasyon"),
                  name: site.organization,
                },
              }
            : { brand: { "@type": "Brand", name: site.name } }),
        }}
      />
      <section className="wrap product-intro">
        <Breadcrumbs
          trail={[
            ["Ürünler", "/urunler"],
            [item.name, path],
          ]}
        />
        <div className="product-intro-grid">
          <div className="product-intro-copy">
            <p className="status">{item.status}</p>
            <h1>{item.name}</h1>
            <p className="product-category">{item.category}</p>
            <p className="lede">{item.intro}</p>
            <div className="button-row">
              <ButtonLink href={contactLinks[id]}>{item.cta}</ButtonLink>
              {destinations[id] && (
                <a className="button button-secondary" href={destinations[id]}>
                  {item.name} sitesine gidin
                </a>
              )}
            </div>
            <nav className="product-jumps" aria-label="Bu sayfada">
              <a href="#ozellikler">Özellikler</a>
              <a href={id === "pos" ? "#akis" : "#wifi-akis"}>Örnek akış</a>
              <a href="#hazirlik">Hazırlık</a>
              <a href="#mevzuat">Mevzuat</a>
              <a href="#urun-sorulari">Sık sorulanlar</a>
            </nav>
          </div>
          <figure className="product-hero-media">
            <div className="editorial-frame">
              <EditorialImage
                asset={id}
                sizes="(max-width: 900px) 91vw, (max-width: 1300px) 50vw, 660px"
                priority
              />
            </div>
            <figcaption className="figure-caption">
              Temsili ürün görseli
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="section product-detail" id="ozellikler">
        <div className="wrap">
          <h2>
            {id === "pos"
              ? "Dixora POS özellikleri"
              : "Planlanan Dixora WiFi özellikleri"}
          </h2>
          <p className="product-section-intro">{details.featureIntro}</p>
          <dl className="feature-grid">
            {item.features.map(([label, desc]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {id === "pos" ? (
        <>
          <section
            className="wrap product-screen-section"
            aria-labelledby="pos-ekrani"
          >
            <div>
              <h2 id="pos-ekrani">Servis ekranı</h2>
              <p>
                Salon görünümünde masaları, açık siparişleri ve hesap isteyen
                masaları takip edin.
              </p>
            </div>
            <figure>
              <div className="editorial-frame">
                <Image
                  src={products.pos.screenshot.src}
                  alt={products.pos.screenshot.alt}
                  width={1440}
                  height={783}
                  sizes="(max-width: 760px) 91vw, (max-width: 1300px) 61vw, 780px"
                />
              </div>
              <figcaption className="figure-caption">
                Dixora POS test ortamından masa yönetimi ekranı
              </figcaption>
            </figure>
          </section>
          <PosStory />
        </>
      ) : (
        <WifiStory />
      )}
      <section
        className="section product-scenarios"
        aria-labelledby="senaryolar"
      >
        <div className="wrap">
          <div className="split-heading">
            <h2 id="senaryolar">{scenarios.title}</h2>
            <p>{scenarios.intro}</p>
          </div>
          <div className="scenario-grid">
            {scenarios.items.map(({ title, text }) => (
              <article key={title} data-reveal>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <TextLink href={"/blog/" + scenarios.guide}>
            {scenarios.guideLabel}
          </TextLink>
        </div>
      </section>
      <section className="section product-preparation" id="hazirlik">
        <div className="wrap">
          <div className="split-heading">
            <h2>{details.preparation.title}</h2>
            <p>{details.preparation.intro}</p>
          </div>
          <ol className="preparation-grid">
            {details.preparation.steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section product-guide" id="mevzuat">
        <div className="wrap about-row">
          <h2>{details.regulation.title}</h2>
          <div>
            {details.regulation.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <TextLink href={"/blog/" + productGuides[id]}>
              Mevzuat rehberini okuyun
            </TextLink>
          </div>
        </div>
      </section>
      <section className="section faq" id="urun-sorulari">
        <div className="wrap faq-grid">
          <div>
            <h2>{item.name} hakkında sık sorulanlar</h2>
            <p>
              {id === "pos"
                ? "Dixora POS’un kullanım ayrıntıları ve demo hazırlığı."
                : "Planlanan kurulum, erişim ve kayıt yönetimi."}
            </p>
          </div>
          <FaqList questions={details.questions} />
        </div>
      </section>
      <section className="wrap section product-resources">
        <h2>
          {id === "pos"
            ? "Restoran operasyonları rehberleri"
            : "Misafir bağlantısı rehberleri"}
        </h2>
        <ul className="guide-links">
          {furtherReading.map(({ slug, title, summary }) => (
            <li key={slug}>
              <TextLink href={"/blog/" + slug}>{title}</TextLink>
              <p>{summary}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="home-contact">
        <div className="wrap">
          <div>
            <h2>
              {id === "pos"
                ? "Kendi servis akışınızla bir demo planlayın"
                : "Misafir ağınız için ön talep paylaşın"}
            </h2>
            <p>{details.nextStep}</p>
          </div>
          <ButtonLink href={contactLinks[id]}>{item.cta}</ButtonLink>
        </div>
      </section>
      <Reveal key={id} />
    </>
  );
}
