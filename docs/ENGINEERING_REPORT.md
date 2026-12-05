# Dixora Tech engineering report

## Implementation

- A separate Turkish corporate Next.js site with 21 public content URLs, 14 homepage sections, a custom 404 and user-facing error states.
- Dixora POS and WiFi pages, four industry detail pages, six original articles, a contact page, and three corporate policy drafts.
- The original logo, app icons and favicon, plus an authentic POS capture from the test environment. ImageGen supplied the visual references and labeled editorial illustrations.
- Scroll-selected POS workflow, reduced-motion and mobile alternatives, WiFi portal and archive previews, keyboard-accessible navigation, accessible form validation and FAQ.
- Zod-validated lead intake with a honeypot, bounded request body, same-origin checks, rate limits, idempotency, and a Resend delivery adapter. The local form persists synthetic submissions so the browser receives a success state only after storage succeeds.
- Per-page metadata, canonical URLs, site and organization markup, breadcrumbs, article and product markup, a sitemap, preview noindex, social image, and consent-gated GA4 configuration. The locale configuration reserves English while publishing Turkish.

## Implementation files

| Area | Paths |
|---|---|
| Routes and public metadata | `src/app/` |
| Layout, disclosure controls, product stories, forms and SEO components | `src/components/` |
| Product, industry, onboarding, FAQ and article content | `src/content/` |
| Brand, future URLs, locale, analytics, lead validation and delivery | `src/config/`, `src/lib/` |
| Visual assets, fonts, licenses and styles | `public/`, `src/styles/site.css` |
| QA and tooling | `tests/site.spec.ts`, `playwright.config.ts`, `scripts/lighthouse.mjs`, `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.mjs` |
| Packaging and setup | `next.config.ts`, `Dockerfile`, `.github/workflows/ci.yml`, `.env.example`, `README.md`, `AGENTS.md` |
| Design and operational evidence | `.agents/skills/`, `docs/` |

## Verification

Lint, TypeScript strict checking, and the Next.js production build passed. Playwright recorded 12 enabled checks passing across Chromium, Firefox, and WebKit. Eighteen duplicate Chromium-only checks were skipped by design. The checks exercised 21 URLs, internal links, metadata and staging controls, mobile menu, keyboard navigation, scroll behavior, reduced motion, initial rendering without JavaScript, form validation, lead storage, idempotency, and the rate limit.

The viewport matrix covered 320, 375, 390, 768, 1024, 1440 and 1920px. Axe found no violations in the configured WCAG A/AA rule set across seven representative routes. A separate mobile-browser check found no console errors or failed image decodes across eight routes. The viewport and asset comparison is documented in [Visual QA](VISUAL_QA.md). The final full npm dependency audit reported zero vulnerabilities after upgrading the Lighthouse and lint toolchains. The Turbopack bundle analyzer completed and its local output can be regenerated with `npm run analyze -- --output`.

## Performance and SEO

Six [Lighthouse reports](evidence/lighthouse/README.md) cover the homepage and both product routes. All desktop categories measured 100. Mobile performance measured 89, 94 and 98 on the homepage, POS and WiFi, respectively. All mobile accessibility, best-practices and SEO scores were 100. The mobile homepage and POS remain above the 2.5-second LCP goal. The run measured CLS and TBT. Field INP requires deployed traffic.

The local release build returned an HTTP 308 from the www host to the corresponding apex URL. Playwright verified that the default build instead carries the staging noindex header and that the sitemap contains the routes documented above.

## Launch dependencies

- Vercel Preview requires access to the intended team. The local preview runs on loopback. The Docker packaging is included. This environment’s Docker daemon was unavailable for a container smoke run.
- Live lead delivery requires a verified Resend sender and recipient, shared Redis settings and an approved KVKK notice with the real controller, legal basis, recipients, retention and rights request channel. The local submission path was exercised with synthetic records.
- Counsel and the operator should review the site policies, any optional analytics, and the product-specific WiFi archive and access-record plan before activation.
- The original site’s HTTPS endpoint could not be retrieved during the audit. Before an apex cutover, verify live ingress, Search Console ownership and legacy POS URLs. The corporate site and legacy app need independent deployment targets.

The [README](../README.md) lists local commands. [Deployment](DEPLOYMENT.md) covers preview and rollback, [the SEO checklist](SEO_LAUNCH_CHECKLIST.md) covers indexing and Search Console, and [the skill inventory](SKILLS_INVENTORY.md) identifies source paths and revisions.
