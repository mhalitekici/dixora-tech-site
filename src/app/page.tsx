import { HomeEditorial } from "@/components/sections/home-editorial";
import { Reveal } from "@/components/motion/reveal";
import { Hero, ProductShowcase } from "@/components/sections/marketing";
import { JsonLd, pageMetadata } from "@/components/seo/metadata";
import { absoluteUrl, site } from "@/config/site";

export const metadata = pageMetadata(
  "Dixora Tech | Adisyon, POS ve İşletme WiFi Çözümleri",
  site.description,
  "/",
);

export default function Home() {
  const organizationId = absoluteUrl("/#organizasyon");
  return (
    <>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": organizationId,
              name: site.organization,
              alternateName: site.name,
              url: site.url,
              logo: absoluteUrl(site.logo),
            },
            {
              "@type": "WebSite",
              "@id": absoluteUrl("/#site"),
              name: site.name,
              alternateName: site.organization,
              url: site.url,
              inLanguage: "tr",
              publisher: { "@id": organizationId },
            },
          ],
        }}
      />
      <Hero />
      <ProductShowcase />
      <HomeEditorial />
      <Reveal />
    </>
  );
}
