import { notFound } from "next/navigation";
import { EditorialImage } from "@/components/layout/editorial-image";
import { editorialImageUrl } from "@/config/editorial-images";
import { InnerHeading, TextLink } from "@/components/layout/ui";
import { JsonLd, pageMetadata } from "@/components/seo/metadata";
import { absoluteUrl, productPaths, site } from "@/config/site";
import { articles, formatArticleDate } from "@/content/articles";
import { products } from "@/content/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props) {
  const article = await getArticle(params);
  return pageMetadata(
    article.title,
    article.summary,
    `/blog/${article.slug}`,
    true,
  );
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const related = articles.filter(({ slug }) =>
    article.related?.includes(slug),
  );
  const path = `/blog/${article.slug}`;
  return (
    <article>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          inLanguage: "tr",
          url: absoluteUrl(path),
          image: absoluteUrl(editorialImageUrl(article.asset)),
          ...(article.reviewed ? { dateModified: article.reviewed } : {}),
          mainEntityOfPage: absoluteUrl(path),
          author: {
            "@type": "Organization",
            name: site.organization,
            url: site.url,
          },
          publisher: {
            "@type": "Organization",
            name: site.organization,
            logo: { "@type": "ImageObject", url: absoluteUrl(site.logo) },
          },
        }}
      />
      <InnerHeading
        title={article.title}
        intro={article.summary}
        trail={[
          ["Blog", "/blog"],
          [article.title, path],
        ]}
      />
      <div className="reading">
        <figure className="article-cover">
          <div className="editorial-frame">
            <EditorialImage
              asset={article.asset}
              sizes="(max-width: 760px) 91vw, 770px"
            />
          </div>
          <figcaption className="figure-caption">Temsili görsel</figcaption>
        </figure>
        {article.sourceDate && (
          <div className="article-meta">
            Duyuru tarihi{" "}
            <time dateTime={article.sourceDate}>
              {formatArticleDate(article.sourceDate)}
            </time>
          </div>
        )}
        {article.reviewed && (
          <div className="article-meta">
            Kaynakların son kontrolü{" "}
            <time dateTime={article.reviewed}>
              {formatArticleDate(article.reviewed)}
            </time>
          </div>
        )}
        {article.sections.length >= 4 && (
          <nav className="article-outline" aria-label="Yazı içeriği">
            <h2>Bu yazıda</h2>
            <ul>
              {article.sections.map(([title], index) => (
                <li key={title}>
                  <a href={"#bolum-" + (index + 1)}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {article.sections.map(([title, first, second], index) => (
          <section key={title} id={"bolum-" + (index + 1)}>
            <h2>{title}</h2>
            <p>{first}</p>
            <p>{second}</p>
          </section>
        ))}
        {article.sources && (
          <section>
            <h2>Kaynaklar</h2>
            <ul className="source-list">
              {article.sources.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {related.length > 0 && (
          <section>
            <h2>İlgili rehberler</h2>
            <ul className="guide-links">
              {related.map(({ slug, title, summary }) => (
                <li key={slug}>
                  <TextLink href={"/blog/" + slug}>{title}</TextLink>
                  <p>{summary}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="article-next">
          <TextLink href="/blog">Tüm yazılar</TextLink>
          {article.relatedProduct && (
            <TextLink href={productPaths[article.relatedProduct]}>
              {products[article.relatedProduct].name} ürün sayfası
            </TextLink>
          )}
        </div>
      </div>
    </article>
  );
}
