import "server-only";
import { createHmac, randomUUID } from "node:crypto";
import { link, mkdir, unlink, writeFile } from "node:fs/promises";
import { isIP } from "node:net";
import { isAbsolute, join } from "node:path";
import { businessTypes, interests, type Lead } from "@/lib/lead-schema";
import { leadMode, leadRateUrl, privacy } from "@/lib/lead-settings";

const windowSeconds = 600;
const localHits = new Map<string, { started: number; count: number }>();
const rateScript =
  "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]); end; return n";

export async function canSubmit(headers: Headers) {
  if (leadMode === "local") {
    const key = "local";
    const now = Date.now();
    const record = localHits.get(key);
    if (!record || now - record.started >= windowSeconds * 1000) {
      localHits.set(key, { started: now, count: 1 });
      return true;
    }
    return ++record.count <= 12;
  }
  const place =
    process.env.VERCEL === "1"
      ? "x-vercel-forwarded-for"
      : "x-dixora-client-ip";
  const ip = headers.get(place)?.split(",").at(0)?.trim();
  if (!ip || !isIP(ip)) throw new Error("Missing trusted client address");
  const fingerprint = createHmac("sha256", process.env.LEADS_RATE_SECRET!)
    .update(ip)
    .digest("hex");
  const response = await fetch(`${leadRateUrl}/pipeline`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
      "content-type": "application/json",
    },
    body: JSON.stringify([
      ["EVAL", rateScript, 1, `dixora:leads:ip:${fingerprint}`, windowSeconds],
      ["EVAL", rateScript, 1, "dixora:leads:global", windowSeconds],
    ]),
    cache: "no-store",
    signal: AbortSignal.timeout(3500),
  });
  if (!response.ok) throw new Error("Rate service unavailable");
  const result: unknown = await response.json();
  if (
    !Array.isArray(result) ||
    result.length !== 2 ||
    result.some((item) => typeof item?.result !== "number")
  ) {
    throw new Error("Unexpected rate result");
  }
  return result[0].result <= 5 && result[1].result <= 60;
}

export async function deliverLead(lead: Omit<Lead, "website">, id: string) {
  if (leadMode === "local") {
    const dir = process.env.LEADS_LOCAL_DIRECTORY!;
    if (!isAbsolute(dir))
      throw new Error("Local storage requires an absolute path");
    await mkdir(dir, { recursive: true, mode: 0o700 });
    const draft = join(dir, `.${randomUUID()}.tmp`);
    try {
      await writeFile(
        draft,
        JSON.stringify({ ...lead, created: new Date().toISOString() }),
        { flag: "wx", mode: 0o600 },
      );
      await link(draft, join(dir, `${id}.json`));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    } finally {
      await unlink(draft).catch(() => undefined);
    }
    return;
  }
  const text = [
    `Ad soyad: ${lead.name}`,
    `İşletme: ${lead.business}`,
    `E-posta: ${lead.email}`,
    `Telefon: ${lead.phone || "Verilmedi"}`,
    `İşletme türü: ${businessTypes[lead.businessType]}`,
    `İlgilenilen ürün: ${interests[lead.interest]}`,
    `Aydınlatma metni sürümü: ${privacy.version}`,
    "",
    lead.message,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "content-type": "application/json",
      "idempotency-key": `dixora-lead-${id}`,
    },
    body: JSON.stringify({
      from: process.env.LEADS_FROM,
      to: [process.env.LEADS_TO],
      reply_to: lead.email,
      subject: `Dixora web talebi · ${interests[lead.interest]}`,
      text,
    }),
    signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) throw new Error("Lead provider rejected submission");
  const receipt: unknown = await response.json();
  if (
    !receipt ||
    typeof receipt !== "object" ||
    !("id" in receipt) ||
    typeof receipt.id !== "string"
  ) {
    throw new Error("Missing lead provider handoff receipt");
  }
}
