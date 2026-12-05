import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl, indexable, site } from "@/config/site";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  article = false,
): Metadata {
  const fullTitle = path === "/" ? title : `${title} | Dixora Tech`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    robots: { index: indexable, follow: indexable },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "tr_TR",
      type: article ? "article" : "website",
      images: [
        { url: site.shareImage, width: 1200, height: 630, alt: "Dixora Tech" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [site.shareImage],
    },
  };
}

export function JsonLd({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export type Crumb = readonly [name: string, path: string];

export function Breadcrumbs({ trail }: { trail: readonly Crumb[] }) {
  const crumbs: readonly Crumb[] = [["Ana sayfa", "/"], ...trail];
  return (
    <>
      <nav aria-label="Sayfa yolu" className="breadcrumbs">
        <ol>
          {crumbs.map(([name, path], index) => (
            <li key={path}>
              {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
              {index === crumbs.length - 1 ? (
                <span aria-current="page">{name}</span>
              ) : (
                <Link prefetch={false} href={path}>
                  {name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([name, path], index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: absoluteUrl(path),
          })),
        }}
      />
    </>
  );
}
