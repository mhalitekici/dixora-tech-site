import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dixora Tech",
    short_name: "Dixora",
    lang: "tr",
    start_url: "/",
    display: "browser",
    background_color: "#f4e8d9",
    theme_color: "#f4e8d9",
    icons: [192, 512].map((size) => ({
      src: `/brand/app-icon-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
  };
}
