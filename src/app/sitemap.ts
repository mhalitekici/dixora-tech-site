import type { MetadataRoute } from "next";
import { absoluteUrl, legalLinks, nav, productPaths } from "@/config/site";
import { articles } from "@/content/articles";
import { industries } from "@/content/company";
import { productIds } from "@/content/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    ...nav.map(([, path]) => path),
    ...legalLinks.map(([, path]) => path),
    ...productIds.map((id) => productPaths[id]),
    "/cozumler",
    ...industries.map(({ slug }) => `/cozumler/${slug}`),
  ];
  return [
    ...routes.map((path) => ({ url: absoluteUrl(path) })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/blog/${article.slug}`),
      lastModified: article.reviewed,
    })),
  ];
}
