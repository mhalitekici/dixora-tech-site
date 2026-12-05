import { canSubmit, deliverLead } from "@/lib/lead-delivery";
import { submittedLead } from "@/lib/lead-schema";
import { leadMode, leadOrigin } from "@/lib/lead-settings";

export const runtime = "nodejs";
const limit = 12_288;

function json(code: string, status: number, retry = false) {
  return Response.json(
    { code },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(retry ? { "Retry-After": "600" } : {}),
      },
    },
  );
}

async function readJson(request: Request) {
  if (Number(request.headers.get("content-length")) > limit || !request.body)
    return;
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode()) as unknown;
  } catch {
    return undefined;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (leadMode === "off") return json("unavailable", 503);
  const origin = request.headers.get("origin");
  const localOrigin = /^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/;
  const host = request.headers.get("host");
  const permitted =
    leadMode === "local"
      ? origin && localOrigin.test(origin) && origin === `http://${host}`
      : origin === leadOrigin;
  if (!permitted || request.headers.get("sec-fetch-site") === "cross-site")
    return json("origin", 403);
  if (
    request.headers.get("content-type")?.split(";")[0]?.trim() !==
    "application/json"
  )
    return json("format", 415);

  const parsed = submittedLead.safeParse(await readJson(request));
  if (!parsed.success) return json("invalid", 422);
  const { requestId, website, ...lead } = parsed.data;
  if (website) return json("invalid", 422);

  try {
    if (!(await canSubmit(request.headers))) return json("rate", 429, true);
    await deliverLead(lead, requestId);
    return json(
      leadMode === "local" ? "stored" : "accepted",
      leadMode === "local" ? 201 : 202,
    );
  } catch {
    return json("delivery", 503);
  }
}
