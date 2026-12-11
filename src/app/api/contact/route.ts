import { NextResponse, type NextRequest } from "next/server";
import { leadSchema } from "@/lib/validation";
import { rateLimit } from "@/server/rate-limit";
import { deliverLead } from "@/server/services/leads";

export const runtime = "nodejs";

const err = (status: number, code: string, message: string, fields?: Record<string, string>) =>
  NextResponse.json({ error: { code, message, ...(fields ? { fields } : {}) } }, { status });

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";

  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) {
    const res = err(429, "rate_limited", "Too many requests");
    res.headers.set("Retry-After", String(limit.retryAfter));
    return res;
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > 20_000) return err(413, "too_large", "Payload too large");

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return err(400, "bad_json", "Invalid JSON body");
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fields[key] ??= issue.message;
    }
    // Honeypot filled → pretend success so bots learn nothing
    if (fields.website) return NextResponse.json({ ok: true }, { status: 201 });
    return err(422, "validation_failed", "Some fields are invalid", fields);
  }

  const { website: _hp, startedAt, ...data } = parsed.data;
  if (startedAt && Date.now() - startedAt < 2500) return NextResponse.json({ ok: true }, { status: 201 }); // too fast = bot

  try {
    await deliverLead({ ...data, receivedAt: new Date().toISOString(), ip, userAgent: req.headers.get("user-agent") ?? undefined });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error("[contact] delivery failed", e);
    return err(503, "delivery_failed", "Could not deliver your message right now");
  }
}
