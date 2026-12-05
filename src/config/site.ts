export const site = {
  name: "Dixora",
  organization: "Dixora Tech",
  url: "https://dixoratech.com",
  description:
    "Dixora; işletmeler için web tabanlı adisyon, restoran yönetimi, misafir WiFi ve erişim kaydı yönetimi çözümleri geliştiren teknoloji markasıdır.",
  logo: "/brand/dixora-lockup.webp",
  shareImage: "/images/dixora-social.webp",
  primaryLocale: "tr",
  supportedLocales: ["tr", "en"],
  publishedLocales: ["tr"],
} as const;

export type PublishedLocale = (typeof site.publishedLocales)[number];

export function absoluteUrl(path: string) {
  return new URL(path, site.url).href;
}

function httpsUrl(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password)
      return url.href;
  } catch {
    return undefined;
  }
}

export const destinations = {
  pos: httpsUrl(process.env.DIXORA_POS_URL),
  wifi: httpsUrl(process.env.DIXORA_WIFI_URL),
  app: httpsUrl(process.env.DIXORA_APP_URL),
};

export const indexable =
  process.env.SITE_INDEXABLE === "true" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

export const nav = [
  ["Ürünler", "/urunler"],
  ["Hakkımızda", "/hakkimizda"],
  ["Blog", "/blog"],
  ["İletişim", "/iletisim"],
] as const;

export const productPaths = {
  pos: "/urunler/pos",
  wifi: "/urunler/wifi",
} as const;

export const legalLinks = [
  ["Gizlilik Politikası", "/gizlilik-politikasi"],
  ["Çerez Politikası", "/cerez-politikasi"],
  ["KVKK Aydınlatma Metni", "/kvkk-aydinlatma-metni"],
] as const;

export const contactLinks = {
  general: "/iletisim",
  pos: "/iletisim?urun=pos",
  wifi: "/iletisim?urun=wifi",
} as const;
