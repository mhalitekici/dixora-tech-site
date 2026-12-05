import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialImage } from "@/components/layout/editorial-image";
import { InnerHeading } from "@/components/layout/ui";
import { pageMetadata } from "@/components/seo/metadata";
import {
  articles,
  formatArticleDate,
  productGuides,
  qrMenuNews,
} from "@/content/articles";

const intro =
  "Menü ve fiyat listesi düzenlemeleri, misafir interneti ve restoran işletmeciliği üzerine haberler ve rehberler.";
export const metadata = pageMetadata("Haberler ve rehberler", intro, "/blog");

export default function BlogPage() {
  const featured = qrMenuNews;
  const news = articles.filter(
    ({ slug, sourceDate }) => slug !== featured.slug && sourceDate,
  );
  const guides = articles.filter(({ sourceDate }) => !sourceDate);
  const connectionGuides = guides.filter(
    ({ category, slug }) =>
      category === "Misafir bağlantısı" || slug === productGuides.wifi,
  );
  const restaurantGuides = guides.filter(
    (article) => !connectionGuides.includes(article),
  );
  return (
    <>
      <InnerHeading
        title="Haberler ve rehberler"
        intro={intro}
        trail={[["Blog", "/blog"]]}
      />
      <div className="wrap blog-index">
        <section aria-labelledby="mevzuat-haberleri">
          <h2 className="listing-heading" id="mevzuat-haberleri">
            Sektör ve mevzuat haberleri
          </h2>
          <article>
            <Link
              prefetch={false}
              href={"/blog/" + featured.slug}
              className="featured-article"
            >
              <figure>
                <div className="editorial-frame">
                  <EditorialImage asset={featured.asset} decorative />
                </div>
                <figcaption className="figure-caption">
                  Temsili görsel
                </figcaption>
              </figure>
              <div className="featured-article-copy">
                <p className="article-date">
                  Duyuru tarihi{" "}
                  <time dateTime={featured.sourceDate}>
                    {formatArticleDate(featured.sourceDate)}
                  </time>
                </p>
                <h3>{featured.title}</h3>
                <p>{featured.summary}</p>
                <span className="text-link">
                  Haberi okuyun <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </article>
          <div className="article-list">
            {news.map((item) => (
              <article key={item.slug}>
                <Link
                  prefetch={false}
                  href={"/blog/" + item.slug}
                  className="article-row"
                >
                  {item.sourceDate && (
                    <time dateTime={item.sourceDate}>
                      {formatArticleDate(item.sourceDate)}
                    </time>
                  )}
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
        {[
          {
            id: "restoran-rehberleri",
            title: "Restoran ve işletme rehberleri",
            items: restaurantGuides,
          },
          {
            id: "baglanti-rehberleri",
            title: "Misafir bağlantısı rehberleri",
            items: connectionGuides,
          },
        ].map((group) => (
          <section
            className="blog-guides"
            key={group.id}
            aria-labelledby={group.id}
          >
            <h2 className="listing-heading" id={group.id}>
              {group.title}
            </h2>
            <div className="article-list">
              {group.items.map((item) => (
                <article key={item.slug}>
                  <Link
                    prefetch={false}
                    href={"/blog/" + item.slug}
                    className="article-row"
                  >
                    <span>{item.category}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </div>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
