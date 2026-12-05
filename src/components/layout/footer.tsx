import { Brand } from "@/components/layout/brand";
import Link from "next/link";
import { destinations, legalLinks, productPaths } from "@/config/site";
import { analyticsId } from "@/config/analytics";
import { AnalyticsConsent } from "@/components/layout/analytics-consent";

const groups = [
  {
    heading: "Ürünler",
    links: [
      ["Dixora POS", productPaths.pos],
      ["Dixora WiFi", productPaths.wifi],
    ],
  },
  {
    heading: "Dixora",
    links: [
      ["Hakkımızda", "/hakkimizda"],
      ["Blog", "/blog"],
      ["İletişim", "/iletisim"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              İşletmeler için adisyon, restoran yönetimi ve misafir Wi-Fi
              teknolojileri geliştiriyoruz.
            </p>
            {destinations.app && (
              <a className="footer-app" href={destinations.app}>
                Dixora POS uygulama girişi
              </a>
            )}
          </div>
          {groups.map(({ heading, links }) => (
            <nav key={heading} aria-label={heading}>
              <h2>{heading}</h2>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link prefetch={false} href={href}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© Dixora Tech</span>
          <nav aria-label="Yasal metinler">
            {legalLinks.map(([label, href]) => (
              <Link key={href} href={href} prefetch={false}>
                {label}
              </Link>
            ))}
            {analyticsId && <AnalyticsConsent id={analyticsId} />}
          </nav>
        </div>
      </div>
    </footer>
  );
}
