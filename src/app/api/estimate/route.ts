import { estimateBody, estimateSubject, normalizeEstimate, validateEstimate } from "@/lib/estimate";
import { mailerConfig } from "@/lib/mailer";

const MAX_BODY_CHARS = 10_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best-effort throttle per server instance. Add a shared store if spam appears.
const recent = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    recent.set(key, hits);
    return true;
  }
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 1000) recent.clear();
  return false;
}

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  const config = mailerConfig();
  if (!config) return fail("not_configured", 503);

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return fail("unsupported_type", 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return fail("too_large", 413);

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(raw) ?? {};
  } catch {
    return fail("bad_json", 400);
  }

  // Hidden field that people never see. Reported as an error, never as success.
  if (payload.company_website) return fail("rejected", 400);

  const fields = normalizeEstimate(payload);
  const errors = validateEstimate(fields);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "invalid", errors }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return fail("rate_limited", 429);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        subject: estimateSubject(fields),
        text: estimateBody(fields),
        ...(fields.email ? { reply_to: fields.email } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Estimate email rejected by provider:", response.status, await response.text());
      return fail("send_failed", 502);
    }
  } catch (error) {
    console.error("Estimate email could not be sent:", error);
    return fail("send_failed", 502);
  }

  return Response.json({ ok: true });
}
