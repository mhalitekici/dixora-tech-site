# Existing site and migration

On 5 December 2026, apex and www HTTPS requests from the workspace failed the TLS handshake. The apex HTTP request returned 404. Apex DNS resolved. A separate web fetch also could not retrieve the site. Live content and indexing could therefore only be assessed from the checked-out application, pending an owner-side Search Console and ingress review.

The sibling repository has a tracked marketing homepage, registration links, login paths and app-specific policy pages. Its sitemap lists the homepage, privacy, cookie, KVKK, membership agreement and cancellation/refund pages. Its robots configuration allows the public QR menu under `/m/` and excludes authenticated operational areas. Local uncommitted changes were observed and left in place.

Keep the corporate and application deployments separate. Before assigning the apex to the corporate site, identify which public and authenticated URLs it currently serves, including login, POS legal policies, QR links and API routes. Preserve or proxy them at the ingress and test session and cookie behavior. The corporate privacy, cookie and KVKK pages describe this website and have their own drafts. The product-specific policy versions remain in the application.

The corporate homepage retains legacy `#urun`, `#akis`, `#fiyatlandirma` and `#kayit` fragment targets where meaningful. URL fragments stay client-side, so HTTP redirects cannot preserve them. No unverified URL is redirected. A configurable application access link can be published after its destination is verified.
