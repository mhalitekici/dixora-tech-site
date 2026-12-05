const id = process.env.SITE_GA4_ID;
export const analyticsId =
  process.env.SITE_ANALYTICS_APPROVED === "true" &&
  /^G-[A-Z0-9]{6,16}$/.test(id ?? "")
    ? id
    : undefined;
