# SEO launch checklist

- [x] Turkish metadata, canonical URLs, crawlable links, distinct titles, page descriptions and breadcrumbs.
- [x] Organization, WebSite, BreadcrumbList, Article and product-related JSON-LD without prices, ratings or release claims.
- [x] Sitemap, robots policy, original favicon, app icons and social image.
- [x] Preview `noindex` header and meta controls. Preview robots leaves public HTML crawlable so the header can be read.
- [ ] Confirm the apex and www DNS/TLS configuration, redirect direction, and ownership of existing routes.
- [ ] Enable `SITE_INDEXABLE=true` in the approved production build only. View the deployed HTTP headers and HTML to confirm preview restrictions are absent.
- [ ] Add a **Domain** property for `dixoratech.com` in Search Console. Copy the Google DNS TXT value into the authoritative apex DNS zone and complete verification after propagation. If using a URL-prefix property instead, use the configured verification meta tag or another supported method.
- [ ] Submit `https://dixoratech.com/sitemap.xml` in Sitemaps. Review success and URL coverage.
- [ ] Inspect the homepage and both product URLs in URL Inspection. Run a live test, review selected/declared canonicals and request indexing for the most important pages after the site is reachable.
- [ ] Monitor Search performance, Page indexing and Core Web Vitals with available field data after launch. Validate important pages with Rich Results Test and Schema Markup Validator. SoftwareApplication markup omits offers and ratings until real, eligible facts exist.
- [ ] Verify remaining legacy links and requests. Add permanent migration rules only when their original and destination contents match.

References: [Google Search Central SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [Google guide for web developers](https://developers.google.com/search/docs/fundamentals/get-started-developers), [Search Console ownership verification](https://support.google.com/webmasters/answer/9008080).
