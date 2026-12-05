# Dixora Tech deployment

## Cloudflare Workers

The corporate application has its own Worker configuration in `wrangler.jsonc`. Build from the GitHub `main` branch with Node.js 24 and run the local Workers preview before publishing.

\`\`\`powershell
npm ci
$env:SITE_INDEXABLE = "true"
npm run build:workers
npx wrangler deploy --dry-run
npm run preview:workers
\`\`\`

Authenticate Wrangler using the Cloudflare account that owns `dixoratech.com`. Publish the corporate Worker and verify the release before attaching the apex and `www` custom domains. Record the previous DNS targets and check whether any POS routes are active before replacing a target. Preserve unrelated DNS records.

`LEADS_MODE=off` is configured for the initial Worker release. Configure production credentials as runtime secrets only after verifying the lead settings and approved notice below. Use the existing corporate URL as the canonical address and check the apex certificate, `www` redirect, sitemap, and product pages after cutover.


## Vercel preview

1. Import this folder as its own Next.js project with Node.js 24 and `npm ci`. Alternatively, link this directory to a **separate** Vercel project with the authenticated CLI and run `vercel deploy`. Keep the POS project and its domains assigned to the existing application.
2. Leave `SITE_INDEXABLE=false`, `LEADS_MODE=off` and analytics disabled for previews. Vercel Preview deployments also force noindex in the app. Use Vercel Deployment Protection when the preview requires access control.
3. Verify the preview’s mobile menu, product links, sample workflows, page metadata, and form availability message. Validate mail in a separate approved environment with a test inbox before enabling the live form.

## Lead intake

The site requires a configured Resend sender/recipient and a shared Upstash Redis REST rate limiter for live intake. Set `LEADS_MODE=resend`, `LEADS_ORIGIN`, `RESEND_API_KEY`, `LEADS_FROM`, `LEADS_TO`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` and a random `LEADS_RATE_SECRET` of at least 32 characters. Keep these out of the browser and repository. Use a sender/domain verified in Resend and confirm actual mailbox reception with a synthetic request. A successful response means Resend accepted the message for delivery.

Set the reviewed KVKK configuration from `.env.example` and `PRIVACY_APPROVED=true` only after review. Confirm the responsible person or entity, basis, data processors and any transfers, retention, and rights request address. Test provider timeouts and verify operability of the receiving mailbox. Establish an operational deletion schedule for lead emails. Redis retains expiring rate counters keyed by a secret-derived network address hash, without storing lead content.

Vercel uses `x-vercel-forwarded-for` from its ingress. On a self-hosted site, use a reverse proxy that overwrites `X-Dixora-Client-IP` with the visitor address and blocks direct public access to the application port. Then set `LEADS_TRUST_PROXY=true`. Set environment values before the release build and runtime. In particular, statically rendered legal pages and security headers are built from their configuration.

The CSP locks most resource types to the site and blocks framing and plugins. It permits inline bootstrap code and styles to support statically rendered Next.js routes and image layout. It permits GA hosts only when analytics is enabled. Confirm the GA4 property disables enhanced history-change page views and advertising features to match the explicit, consent-gated page views.

## Docker and HTTPS

```sh
docker build -t dixora-tech:preview .
docker run --rm -p 127.0.0.1:3000:3000 dixora-tech:preview
```

Terminate TLS at the public reverse proxy and enforce HTTP-to-HTTPS redirection there. Supply public build arguments such as `SITE_INDEXABLE` and `SITE_HSTS` during the approved live build. Supply mail and Redis secrets and reviewed lead notice configuration at runtime. The privacy and KVKK routes resolve the notice configuration at request time.

## Cutover and rollback

Before any apex change, inventory existing ingress and indexed routes. Preserve POS login, QR menu, API paths and POS policies at approved destinations with their application and auth dependencies intact. Record original DNS and routing. Establish HTTPS before enabling HSTS. Verify the permanent www-to-apex redirect, TLS, forms, canonical links and existing POS paths through the public host.

On Vercel, keep the previous production deployment available for instant rollback. If DNS changed, restore the previous records and ingress configuration. For Docker, retain the previous image and proxy config, replace the service at the previous tag, and re-run the smoke tests. Roll back the website independently of the POS service and database.
