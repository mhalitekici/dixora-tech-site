import Link from "next/link";
import { ArrowUpRight, BookOpenText, ScrollText, Wifi } from "lucide-react";
import { EditorialImage } from "@/components/layout/editorial-image";
import { ButtonLink, TextLink } from "@/components/layout/ui";
import { contactLinks } from "@/config/site";
import {
  articles,
  priceInspectionNews,
  productGuides,
  qrMenuNews,
} from "@/content/articles";

const journal = [
  { article: qrMenuNews, icon: BookOpenText },
  {
    article: articles.find(({ slug }) => slug === productGuides.wifi),
    icon: Wifi,
  },
  { article: priceInspectionNews, icon: ScrollText },
];

export function HomeEditorial() {
  return (
    <>
      <section
        className="home-about section"
        aria-labelledby="home-about-title"
      >
        <div className="wrap about-preview" data-reveal>
          <figure>
            <div className="editorial-frame">
              <EditorialImage asset="apertura" />
            </div>
            <figcaption className="figure-caption">
              Temsili ürün görseli
            </figcaption>
          </figure>
          <div className="about-preview-copy">
            <h2 id="home-about-title">
              Dixora işletmeler için nasıl ürün geliştiriyor?
            </h2>
            <p>
              Bir siparişin masadan mutfağa nasıl geçtiği veya bir misafirin ağa
              nasıl bağlandığı, yazılımın hangi adımları kolaylaştırması
              gerektiğini gösterir. Ürünlerimizi bu gündelik işlerden yola
              çıkarak geliştiriyoruz.
            </p>
            <TextLink href="/hakkimizda">Geliştirme yaklaşımımız</TextLink>
          </div>
        </div>
      </section>
      <section
        className="wrap home-journal section"
        aria-labelledby="home-journal-title"
      >
        <div className="home-section-heading">
          <div>
            <h2 id="home-journal-title">
              İşletmeler için haberler ve rehberler
            </h2>
          </div>
          <TextLink href="/blog">Tüm yazılar</TextLink>
        </div>
        <div className="home-journal-grid">
          {journal.map(
            ({ article, icon: Icon }) =>
              article && (
                <article
                  key={article.slug}
                  className="home-story-card"
                  data-reveal
                >
                  <Link prefetch={false} href={"/blog/" + article.slug}>
                    <Icon
                      className="home-story-icon"
                      size={22}
                      aria-hidden="true"
                    />
                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                    <ArrowUpRight
                      className="home-story-arrow"
                      size={20}
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              ),
          )}
        </div>
      </section>
      <section className="home-contact" aria-labelledby="home-contact-title">
        <div className="wrap">
          <div>
            <h2 id="home-contact-title">İşletmenizin ihtiyacını konuşalım.</h2>
            <p>POS demosu veya WiFi ön talebi için ekibimize ulaşın.</p>
          </div>
          <ButtonLink href={contactLinks.general}>Bize ulaşın</ButtonLink>
        </div>
      </section>
    </>
  );
}
