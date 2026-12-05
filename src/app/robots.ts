import type { MetadataRoute } from "next";
import { absoluteUrl, indexable } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return indexable
    ? {
        rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
        sitemap: absoluteUrl("/sitemap.xml"),
      }
    : { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }] };
}
