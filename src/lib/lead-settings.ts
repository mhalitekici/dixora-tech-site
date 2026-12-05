import "server-only";
import { z } from "zod";

const local =
  process.env.LEADS_MODE === "local" &&
  process.env.SITE_INDEXABLE !== "true" &&
  !process.env.VERCEL_ENV &&
  Boolean(process.env.LEADS_LOCAL_DIRECTORY);

function httpsOrigin(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && value.replace(/\/$/, "") === url.origin)
      return url.origin;
  } catch {
    return undefined;
  }
}

export const leadOrigin = httpsOrigin(process.env.LEADS_ORIGIN);
const email = (value: string | undefined) =>
  z.email().safeParse(value).success ? value : undefined;

export const privacy = {
  controller: process.env.PRIVACY_CONTROLLER?.trim(),
  email: email(process.env.PRIVACY_EMAIL),
  basis: process.env.PRIVACY_LEGAL_BASIS?.trim(),
  recipients: process.env.PRIVACY_RECIPIENTS?.trim(),
  retention: process.env.PRIVACY_RETENTION?.trim(),
  version: process.env.PRIVACY_NOTICE_VERSION?.trim(),
};

const requiredSecrets = [
  process.env.RESEND_API_KEY,
  email(process.env.LEADS_FROM),
  email(process.env.LEADS_TO),
  process.env.UPSTASH_REDIS_REST_TOKEN,
  process.env.LEADS_RATE_SECRET?.length &&
    process.env.LEADS_RATE_SECRET.length >= 32,
  leadOrigin,
  process.env.VERCEL === "1" || process.env.LEADS_TRUST_PROXY === "true",
];

const limiterUrl = httpsOrigin(process.env.UPSTASH_REDIS_REST_URL);
export const leadRateUrl =
  limiterUrl && new URL(limiterUrl).hostname.endsWith(".upstash.io")
    ? limiterUrl
    : undefined;

export const leadMode = local
  ? "local"
  : process.env.LEADS_MODE === "resend" &&
      process.env.PRIVACY_APPROVED === "true" &&
      Object.values(privacy).every(Boolean) &&
      requiredSecrets.every(Boolean) &&
      leadRateUrl
    ? "resend"
    : "off";
