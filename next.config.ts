import type { NextConfig } from "next";

const development = process.env.NODE_ENV === "development";
const indexable =
  process.env.SITE_INDEXABLE === "true" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
const analytics =
  process.env.SITE_ANALYTICS_APPROVED === "true" &&
  /^G-[A-Z0-9]{6,16}$/.test(process.env.SITE_GA4_ID ?? "");
const analyticsHosts = analytics
  ? " https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com"
  : "";
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "form-action 'self'",
  `img-src 'self' data:${analyticsHosts}`,
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}${analytics ? " https://www.googletagmanager.com" : ""}`,
  "font-src 'self'",
  `connect-src 'self'${development ? " ws:" : ""}${analyticsHosts}`,
].join("; ");

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  output: process.env.DOCKER_STANDALONE === "true" ? "standalone" : undefined,
  poweredByHeader: false,
  devIndicators: false,
  images: { formats: ["image/webp"], qualities: [75, 85] },
  async headers() {
    return [
      {
        source: "/images/editorial/v2/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          ...(!indexable
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
            : []),
          ...(process.env.SITE_HSTS === "true" && !development
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
            : []),
        ],
      },
    ];
  },
  async redirects() {
    if (!indexable) return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dixoratech.com" }],
        destination: "https://dixoratech.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default config;
