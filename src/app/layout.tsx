import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { absoluteUrl, site } from "@/config/site";
import "@/styles/site.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: {
    icon: [{ url: "/brand/dixora-tab.png", type: "image/png", sizes: "64x64" }],
    apple: "/brand/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { themeColor: "#f4e8d9" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.primaryLocale}>
      <head>
        <link
          rel="preload"
          href="/fonts/hedvig-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <meta property="og:logo" content={absoluteUrl(site.logo)} />
      </head>
      <body>
        <a className="skip-link" href="#icerik" tabIndex={0}>
          İçeriğe geç
        </a>
        <Header />
        <main id="icerik" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
